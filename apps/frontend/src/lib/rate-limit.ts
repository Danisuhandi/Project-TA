interface RateLimitEntry {
  count: number;
  resetAt: number;
}

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSec: number;
}

const buckets = new Map<string, RateLimitEntry>();
const MAX_ENTRIES = 2000;

function cleanupExpired(now: number): void {
  if (buckets.size < MAX_ENTRIES) return;
  for (const [key, entry] of buckets.entries()) {
    if (entry.resetAt <= now) {
      buckets.delete(key);
    }
  }
}

export function getClientIpFromHeaders(headerList: {
  get(name: string): string | null;
}): string {
  const forwarded = headerList.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return headerList.get("x-real-ip")?.trim() || "unknown";
}

export function getClientIp(request: Request): string {
  return getClientIpFromHeaders(request.headers);
}

export function checkRateLimit(
  namespace: string,
  identifier: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  cleanupExpired(now);

  const key = `${namespace}:${identifier}`;
  const current = buckets.get(key);

  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (current.count >= limit) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

/**
 * Distributed rate limiter: uses Upstash Redis REST pipeline when
 * UPSTASH_REDIS_REST_URL & UPSTASH_REDIS_REST_TOKEN are configured,
 * falling back cleanly to the in-memory limiter otherwise.
 */
export async function checkRateLimitAsync(
  namespace: string,
  identifier: string,
  limit: number,
  windowMs: number
): Promise<RateLimitResult> {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (!url || !token) {
    return checkRateLimit(namespace, identifier, limit, windowMs);
  }

  const key = `rl:${namespace}:${identifier}`;
  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["PEXPIRE", key, String(windowMs), "NX"],
        ["PTTL", key],
      ]),
      signal: AbortSignal.timeout(2_000),
    });

    if (!res.ok) {
      return checkRateLimit(namespace, identifier, limit, windowMs);
    }

    const payload = (await res.json()) as Array<{ result?: number }>;
    const count = Number(payload?.[0]?.result ?? 1);
    const pttl = Number(payload?.[2]?.result ?? windowMs);

    if (count > limit) {
      return {
        allowed: false,
        retryAfterSec: Math.max(1, Math.ceil(pttl / 1000)),
      };
    }
    return { allowed: true, retryAfterSec: 0 };
  } catch {
    return checkRateLimit(namespace, identifier, limit, windowMs);
  }
}

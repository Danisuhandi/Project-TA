import { NextResponse } from "next/server";
import { getApiBaseUrl, getBackendAuthHeaders } from "@/lib/api-client";
import { checkRateLimitAsync, getClientIp } from "@/lib/rate-limit";

function enforcePublicRateLimit(request: Request, pathname: string) {
  const ip = getClientIp(request);
  const method = request.method.toUpperCase();

  if (pathname.startsWith("/api/uploads")) {
    return checkRateLimitAsync("uploads", ip, 25, 10 * 60_000);
  }
  if (pathname.startsWith("/api/registrations") && method === "POST") {
    return checkRateLimitAsync("reg-submit", ip, 10, 10 * 60_000);
  }
  if (pathname.startsWith("/api/registrations") && method === "GET") {
    return checkRateLimitAsync("reg-lookup", ip, 30, 60_000);
  }
  return Promise.resolve({ allowed: true, retryAfterSec: 0 });
}

async function forwardToBackend(request: Request): Promise<Response> {
  const incomingUrl = new URL(request.url);
  const rate = await enforcePublicRateLimit(request, incomingUrl.pathname);

  if (!rate.allowed) {
    return NextResponse.json(
      {
        error:
          "Terlalu banyak permintaan dalam waktu singkat. Silakan coba lagi nanti.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      }
    );
  }

  const targetUrl = `${getApiBaseUrl()}${incomingUrl.pathname}${incomingUrl.search}`;

  const headers = new Headers(getBackendAuthHeaders());
  const contentType = request.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType);
  const authorization = request.headers.get("authorization");
  if (authorization) headers.set("authorization", authorization);

  const method = request.method.toUpperCase();
  const hasBody = method !== "GET" && method !== "HEAD";
  const body = hasBody ? await request.arrayBuffer() : undefined;

  try {
    const upstream = await fetch(targetUrl, {
      method,
      headers,
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });

    const responseHeaders = new Headers();
    const upstreamContentType = upstream.headers.get("content-type");
    if (upstreamContentType) {
      responseHeaders.set("content-type", upstreamContentType);
    }

    const isCacheablePublicGet =
      method === "GET" &&
      upstream.ok &&
      (incomingUrl.pathname === "/api/academic-documents" ||
        incomingUrl.pathname === "/api/registrations/stats" ||
        incomingUrl.pathname === "/api/settings");

    responseHeaders.set(
      "cache-control",
      incomingUrl.pathname === "/api/settings" && isCacheablePublicGet
        ? "public, s-maxage=15, stale-while-revalidate=30"
        : isCacheablePublicGet
          ? "public, s-maxage=30, stale-while-revalidate=60"
          : "no-store, max-age=0"
    );

    return new Response(await upstream.arrayBuffer(), {
      status: upstream.status,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error(`Backend API proxy failed for ${targetUrl}:`, error);
    return NextResponse.json(
      { error: "Tidak dapat terhubung ke layanan backend API." },
      { status: 502 }
    );
  }
}

export const GET = forwardToBackend;
export const POST = forwardToBackend;
export const PUT = forwardToBackend;
export const PATCH = forwardToBackend;
export const DELETE = forwardToBackend;

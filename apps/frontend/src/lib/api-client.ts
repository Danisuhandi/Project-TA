import type { AuthenticatedStaffUser } from "@spmb/shared";

export function getApiBaseUrl(): string {
  return (
    process.env.API_BASE_URL ??
    process.env.NEXT_PUBLIC_API_URL ??
    "http://127.0.0.1:4000"
  ).replace(/\/$/, "");
}

export function getBackendAuthHeaders(): Record<string, string> {
  const bypassSecret = process.env.API_PROTECTION_BYPASS_SECRET?.trim();
  if (!bypassSecret) return {};
  return { "x-vercel-protection-bypass": bypassSecret };
}

export async function verifyStaffCredentialsWithError(
  email: string,
  password: string
): Promise<{ user: AuthenticatedStaffUser | null; error?: string }> {
  const response = await fetch(`${getApiBaseUrl()}/api/auth/verify`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...getBackendAuthHeaders(),
    },
    body: JSON.stringify({ email, password }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });

  const data = (await response.json().catch(() => ({}))) as {
    user?: AuthenticatedStaffUser;
    error?: string;
  };

  if (!response.ok) {
    return { user: null, error: data.error };
  }

  return { user: data.user ?? null };
}

export async function verifyStaffCredentials(
  email: string,
  password: string
): Promise<AuthenticatedStaffUser | null> {
  const result = await verifyStaffCredentialsWithError(email, password);
  return result.user;
}

export async function fetchRegistrationStats(): Promise<number> {
  try {
    const response = await fetch(`${getApiBaseUrl()}/api/registrations/stats`, {
      headers: getBackendAuthHeaders(),
      cache: "no-store",
      signal: AbortSignal.timeout(6_000),
    });
    if (!response.ok) return 0;
    const data = (await response.json()) as { totalRegistrations?: number };
    return data.totalRegistrations ?? 0;
  } catch {
    return 0;
  }
}

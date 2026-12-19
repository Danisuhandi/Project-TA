import type { AuthenticatedStaffUser } from "@spmb/shared";

export function getApiBaseUrl(): string {
  return (
    process.env.API_BASE_URL ??
    process.env.NEXT_PUBLIC_API_URL ??
    "http://127.0.0.1:4000"
  ).replace(/\/$/, "");
}

export async function verifyStaffCredentials(
  email: string,
  password: string
): Promise<AuthenticatedStaffUser | null> {
  const response = await fetch(`${getApiBaseUrl()}/api/auth/verify`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, password }),
    cache: "no-store",
  });

  if (!response.ok) {
    return null;
  }

  const data = (await response.json()) as { user?: AuthenticatedStaffUser };
  return data.user ?? null;
}

export async function fetchRegistrationStats(): Promise<number> {
  try {
    const response = await fetch(`${getApiBaseUrl()}/api/registrations/stats`, {
      cache: "no-store",
    });
    if (!response.ok) return 0;
    const data = (await response.json()) as { totalRegistrations?: number };
    return data.totalRegistrations ?? 0;
  } catch {
    return 0;
  }
}

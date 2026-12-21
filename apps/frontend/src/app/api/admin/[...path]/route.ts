import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getApiBaseUrl, getBackendAuthHeaders } from "@/lib/api-client";

async function handleAdminProxy(
  request: Request,
  context: { params: Promise<{ path: string[] }> }
): Promise<Response> {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json(
      { error: "Sesi login diperlukan." },
      { status: 401 }
    );
  }

  const role = session.user.role;
  if (role !== "ADMIN") {
    return NextResponse.json(
      { error: "Akses ditolak. Diperlukan akun Admin." },
      { status: 403 }
    );
  }

  const { path: pathSegments } = await context.params;
  const subPath = pathSegments.join("/");
  const method = request.method.toUpperCase();

  const incomingUrl = new URL(request.url);
  const targetUrl = `${getApiBaseUrl()}/api/admin/${subPath}${incomingUrl.search}`;

  const headers = new Headers(getBackendAuthHeaders());
  headers.set("x-staff-id", session.user.id);
  headers.set("x-staff-role", role);
  if (session.user.email) {
    headers.set("x-staff-email", session.user.email);
  }

  const contentType = request.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType);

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
    const upstreamType = upstream.headers.get("content-type");
    if (upstreamType) responseHeaders.set("content-type", upstreamType);
    responseHeaders.set("cache-control", "no-store, max-age=0");

    return new Response(await upstream.arrayBuffer(), {
      status: upstream.status,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error(`Admin API proxy failed for ${targetUrl}:`, error);
    return NextResponse.json(
      { error: "Tidak dapat terhubung ke layanan backend." },
      { status: 502 }
    );
  }
}

export const GET = handleAdminProxy;
export const POST = handleAdminProxy;
export const PUT = handleAdminProxy;
export const PATCH = handleAdminProxy;
export const DELETE = handleAdminProxy;

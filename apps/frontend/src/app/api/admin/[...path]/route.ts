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

  const { path: pathSegments } = await context.params;
  const subPath = pathSegments.join("/");
  const method = request.method.toUpperCase();
  const role = session.user.role;

  // Enforce RBAC di Next.js sebelum diteruskan ke backend privat
  if (subPath.startsWith("users") && role !== "SUPERADMIN") {
    return NextResponse.json(
      { error: "Akses ditolak. Fitur ini khusus Superadmin." },
      { status: 403 }
    );
  }

  if (
    method === "DELETE" &&
    subPath.startsWith("registrations/") &&
    role !== "SUPERADMIN"
  ) {
    return NextResponse.json(
      { error: "Hanya Superadmin yang dapat menghapus pendaftar." },
      { status: 403 }
    );
  }

  const incomingUrl = new URL(request.url);
  const targetUrl = `${getApiBaseUrl()}/api/admin/${subPath}${incomingUrl.search}`;

  const headers = new Headers(getBackendAuthHeaders());
  headers.set("x-staff-id", session.user.id);
  headers.set("x-staff-role", role);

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
    });

    const responseHeaders = new Headers();
    const upstreamType = upstream.headers.get("content-type");
    if (upstreamType) responseHeaders.set("content-type", upstreamType);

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

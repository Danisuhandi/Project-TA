import { NextResponse, type NextRequest } from "next/server";
import { handlers } from "@/lib/auth";
import { checkRateLimitAsync, getClientIp } from "@/lib/rate-limit";

export const { GET } = handlers;

export async function POST(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  if (pathname.includes("/callback/credentials")) {
    const ip = getClientIp(request);
    const rate = await checkRateLimitAsync("auth-credentials", ip, 12, 10 * 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error:
            "Terlalu banyak percobaan autentikasi. Silakan coba lagi nanti.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSec) },
        }
      );
    }
  }

  return handlers.POST(request);
}

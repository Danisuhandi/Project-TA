import NextAuth from "next-auth";
import { NextResponse } from "next/server";

const { auth } = NextAuth({
  trustHost: true,
  providers: [],
  pages: {
    signIn: "/login-staf",
  },
  session: {
    strategy: "jwt",
    maxAge: 8 * 60 * 60,
    updateAge: 60 * 60,
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id as string;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role;
      }
      return session;
    },
  },
});

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const session = req.auth;
  const hasValidRole = session?.user?.role === "ADMIN";

  const isAdminRoute = pathname.startsWith("/admin");
  const isLegacyKepsekRoute = pathname.startsWith("/kepala-sekolah");

  if (!hasValidRole && (isAdminRoute || isLegacyKepsekRoute)) {
    const loginUrl = new URL("/login-staf", req.nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", "/admin");
    return NextResponse.redirect(loginUrl);
  }

  if (hasValidRole && (pathname === "/login-staf" || isLegacyKepsekRoute)) {
    return NextResponse.redirect(new URL("/admin", req.nextUrl.origin));
  }

  const res = NextResponse.next();
  if (isAdminRoute || pathname === "/login-staf") {
    res.headers.set("Cache-Control", "no-store, max-age=0");
  }
  return res;
});

export const config = {
  matcher: ["/admin/:path*", "/kepala-sekolah/:path*", "/login-staf"],
};

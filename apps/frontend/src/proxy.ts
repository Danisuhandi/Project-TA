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

  const isAdminRoute = pathname.startsWith("/admin");
  const isLegacyKepsekRoute = pathname.startsWith("/kepala-sekolah");

  if (!session && (isAdminRoute || isLegacyKepsekRoute)) {
    const loginUrl = new URL("/login-staf", req.nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", "/admin");
    return NextResponse.redirect(loginUrl);
  }

  if (session && (pathname === "/login-staf" || isLegacyKepsekRoute)) {
    return NextResponse.redirect(new URL("/admin", req.nextUrl.origin));
  }

  if (
    session &&
    isAdminRoute &&
    session.user.role !== "ADMIN" &&
    session.user.role !== "SUPERADMIN"
  ) {
    return NextResponse.redirect(new URL("/login-staf", req.nextUrl.origin));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/admin/:path*", "/kepala-sekolah/:path*", "/login-staf"],
};

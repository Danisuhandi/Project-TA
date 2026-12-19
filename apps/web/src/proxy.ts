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
  const isKepsekRoute = pathname.startsWith("/kepala-sekolah");

  if (!session && (isAdminRoute || isKepsekRoute)) {
    const loginUrl = new URL("/login-staf", req.nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (session && pathname === "/login-staf") {
    const redirectPath =
      session.user.role === "KEPALA_SEKOLAH" ? "/kepala-sekolah" : "/admin";
    return NextResponse.redirect(new URL(redirectPath, req.nextUrl.origin));
  }

  if (session && isAdminRoute && session.user.role !== "ADMIN") {
    return NextResponse.redirect(
      new URL("/kepala-sekolah", req.nextUrl.origin)
    );
  }

  if (session && isKepsekRoute && session.user.role !== "KEPALA_SEKOLAH") {
    return NextResponse.redirect(new URL("/admin", req.nextUrl.origin));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/admin/:path*", "/kepala-sekolah/:path*", "/login-staf"],
};

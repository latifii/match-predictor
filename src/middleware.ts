import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const token =
    req.cookies.get("accessToken")?.value ||
    req.headers.get("authorization")?.split(" ")[1];

  const isAuth = !!token;
  const { pathname } = req.nextUrl;
  const publicPaths = ["/login", "/register"];

  if (!isAuth && !publicPaths.includes(pathname)) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (isAuth && publicPaths.includes(pathname)) {
    return NextResponse.redirect(new URL("/", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login", "/register"],
};

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/environmental-risk-assessment") {
    return NextResponse.redirect(
      new URL("/services/environmental-risk-assessment", request.url),
      301,
    );
  }
  if (pathname === "/environmental-compliance-solutions") {
    return NextResponse.redirect(
      new URL("/services/environmental-compliance-solutions", request.url),
      301,
    );
  }
  if (pathname === "/canopy-imaging-solutions") {
    return NextResponse.redirect(
      new URL("/services/canopy-imaging-solutions", request.url),
      301,
    );
  }
  if (pathname === "/blog") {
    return NextResponse.redirect(new URL("/blogs", request.url), 301);
  }
  if (pathname === "/home") {
    return NextResponse.redirect(new URL("/", request.url), 301);
  }

  const goneUrls = [
    "/missing-page",
    "/sample-page",
    "/hello-world",
    "/category/uncategorized",
    "/feed",
  ];

  if (goneUrls.includes(pathname)) {
    return new NextResponse(
      `<!DOCTYPE html>
      <html lang="en">
        <head><meta charset="utf-8" /><title>410 Gone</title></head>
        <body style="font-family:sans-serif;text-align:center;margin-top:80px;">
          <h1>410 - Page Permanently Removed</h1>
          <p>The page you are looking for has been permanently removed.</p>
          <a href="/">Go back home</a>
        </body>
      </html>`,
      {
        status: 410,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
        },
      },
    );
  }

  return NextResponse.next();
}

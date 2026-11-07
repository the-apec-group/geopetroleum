import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const GONE_HTML = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex, follow" />
    <title>410 — Page Permanently Removed | Geo Petroleum</title>
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        background-color: #f5f4f0;
        background-image:
          linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px);
        background-size: 40px 40px;
        color: #1a1a1a;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      }
      .card {
        position: relative;
        max-width: 580px;
        width: 100%;
        background: #ffffff;
        border: 1px solid #d8d8d8;
        border-top: 4px solid #00a651;
        padding: 44px 36px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.05);
      }
      .eyebrow {
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: #00a651;
        margin-bottom: 12px;
      }
      h1 {
        font-size: 32px;
        font-weight: 900;
        line-height: 1.15;
        margin-bottom: 14px;
        color: #141414;
      }
      p {
        font-size: 15px;
        line-height: 1.65;
        color: #555555;
        margin-bottom: 28px;
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
      }
      .btn-primary {
        display: inline-block;
        background: #00a651;
        color: #ffffff;
        text-decoration: none;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        padding: 14px 22px;
      }
      .btn-primary:hover { background: #008f45; }
      .btn-secondary {
        display: inline-block;
        border: 1px solid #d0d0d0;
        color: #1a1a1a;
        text-decoration: none;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        padding: 14px 22px;
      }
      .btn-secondary:hover { border-color: #00a651; color: #00a651; }
      .meta {
        margin-top: 28px;
        padding-top: 18px;
        border-top: 1px solid #ececec;
        font-size: 12px;
        color: #595959;
      }
      .meta a { color: #00a651; font-weight: 700; text-decoration: none; }
    </style>
  </head>
  <body>
    <main class="card">
      <div class="eyebrow">HTTP 410 • Resource Decommissioned</div>
      <h1>Page Permanently Removed</h1>
      <p>
        This legacy URL has been permanently retired as part of Geo Petroleum’s site modernization.
        Explore our current environmental compliance, risk assessment, tank manufacturing, and canopy imaging resources below.
      </p>
      <div class="actions">
        <a class="btn-primary" href="/">Return to Homepage</a>
        <a class="btn-secondary" href="/services">Explore Services</a>
        <a class="btn-secondary" href="/contact">Contact Team</a>
      </div>
      <div class="meta">
        Need immediate assistance? Call Houston HQ at <a href="tel:+18444364040">844-GEO-4040</a>.
      </div>
    </main>
  </body>
</html>`;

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
    return new NextResponse(GONE_HTML, {
      status: 410,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "X-Robots-Tag": "noindex",
      },
    });
  }

  return NextResponse.next();
}

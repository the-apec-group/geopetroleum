import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const { allowed, retryAfterSeconds } = checkRateLimit(`contact:${ip}`, 3, 60_000);

  if (!allowed) {
    return NextResponse.json(
      {
        error: `Too many messages sent recently. Please wait ${retryAfterSeconds}s and try again.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfterSeconds) },
      },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }

  // Silently drop automated honeypot submissions without consuming downstream quota
  if (typeof body._gotcha === "string" && body._gotcha.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const companyName =
    typeof body.companyName === "string" ? body.companyName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const serviceNeeded =
    typeof body.serviceNeeded === "string" ? body.serviceNeeded.trim() : "";
  const siteScope =
    typeof body.siteScope === "string" ? body.siteScope.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!fullName || fullName.length > 100) {
    return NextResponse.json(
      { error: "Please provide your full name (max 100 characters)." },
      { status: 400 },
    );
  }

  if (!companyName || companyName.length > 100) {
    return NextResponse.json(
      { error: "Please provide your company name (max 100 characters)." },
      { status: 400 },
    );
  }

  if (!email || email.length > 150 || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Please provide a valid business email address." },
      { status: 400 },
    );
  }

  if (phone.length > 30) {
    return NextResponse.json(
      { error: "Phone number must be 30 characters or fewer." },
      { status: 400 },
    );
  }

  if (!serviceNeeded || serviceNeeded.length > 120) {
    return NextResponse.json(
      { error: "Please select the service needed for your inquiry." },
      { status: 400 },
    );
  }

  if (siteScope.length > 120) {
    return NextResponse.json(
      { error: "Facility location / site count must be 120 characters or fewer." },
      { status: 400 },
    );
  }

  if (!message || message.length > 2000) {
    return NextResponse.json(
      { error: "Please include project details (max 2,000 characters)." },
      { status: 400 },
    );
  }

  const formspreeId = process.env.FORMSPREE_CONTACT_ID || "xvgwjjke";

  try {
    const upstream = await fetch(`https://formspree.io/f/${formspreeId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        fullName,
        companyName,
        email,
        phone,
        serviceNeeded,
        siteScope,
        message,
      }),
    });

    if (!upstream.ok) {
      const upstreamErr = (await upstream.json().catch(() => ({}))) as {
        error?: string;
      };
      return NextResponse.json(
        {
          error:
            upstreamErr.error ||
            "Unable to submit your inquiry right now. Please call 844-GEO-4040.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        error:
          "Network error while forwarding inquiry. Please try again or call 844-GEO-4040.",
      },
      { status: 502 },
    );
  }
}


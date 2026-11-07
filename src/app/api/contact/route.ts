import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function jsonError(
  status: number,
  code: string,
  message: string,
  resolution: string,
  extraHeaders?: Record<string, string>,
) {
  return NextResponse.json(
    {
      code,
      message,
      error: message,
      resolution,
    },
    {
      status,
      headers: extraHeaders,
    },
  );
}

export async function GET() {
  return jsonError(
    405,
    "method_not_allowed",
    "GET is not supported on /api/contact.",
    "Send a POST request with JSON fields (fullName, companyName, email, serviceNeeded, message). See https://www.geopetroleum.com/openapi.json",
    { Allow: "POST" },
  );
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const { allowed, retryAfterSeconds } = checkRateLimit(`contact:${ip}`, 3, 60_000);

  if (!allowed) {
    return jsonError(
      429,
      "rate_limit_exceeded",
      `Too many messages sent recently. Please wait ${retryAfterSeconds}s and try again.`,
      `Honor the Retry-After header (${retryAfterSeconds}s) before retrying.`,
      { "Retry-After": String(retryAfterSeconds) },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonError(
      400,
      "invalid_json_body",
      "Invalid request payload.",
      "Send a valid JSON object matching ContactInquiryRequest in https://www.geopetroleum.com/openapi.json",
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
    return jsonError(
      400,
      "invalid_full_name",
      "Please provide your full name (max 100 characters).",
      "Provide a non-empty fullName string of 100 characters or fewer.",
    );
  }

  if (!companyName || companyName.length > 100) {
    return jsonError(
      400,
      "invalid_company_name",
      "Please provide your company name (max 100 characters).",
      "Provide a non-empty companyName string of 100 characters or fewer.",
    );
  }

  if (!email || email.length > 150 || !EMAIL_REGEX.test(email)) {
    return jsonError(
      400,
      "invalid_email",
      "Please provide a valid business email address.",
      "Supply a valid email address up to 150 characters.",
    );
  }

  if (phone.length > 30) {
    return jsonError(
      400,
      "invalid_phone",
      "Phone number must be 30 characters or fewer.",
      "Shorten the phone field to 30 characters or fewer.",
    );
  }

  if (!serviceNeeded || serviceNeeded.length > 120) {
    return jsonError(
      400,
      "invalid_service_needed",
      "Please select the service needed for your inquiry.",
      "Provide a non-empty serviceNeeded string (max 120 characters).",
    );
  }

  if (siteScope.length > 120) {
    return jsonError(
      400,
      "invalid_site_scope",
      "Facility location / site count must be 120 characters or fewer.",
      "Shorten siteScope to 120 characters or fewer.",
    );
  }

  if (!message || message.length > 2000) {
    return jsonError(
      400,
      "invalid_message",
      "Please include project details (max 2,000 characters).",
      "Provide a non-empty message string of 2,000 characters or fewer.",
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
      return jsonError(
        502,
        "upstream_delivery_failed",
        upstreamErr.error ||
          "Unable to submit your inquiry right now. Please call 844-GEO-4040.",
        "Retry shortly or contact Geo Petroleum directly at 844-GEO-4040 / info@geopetroleum.com.",
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return jsonError(
      502,
      "upstream_network_error",
      "Network error while forwarding inquiry. Please try again or call 844-GEO-4040.",
      "Retry shortly or contact Geo Petroleum directly at 844-GEO-4040 / info@geopetroleum.com.",
    );
  }
}

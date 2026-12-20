import { NextResponse } from "next/server";
import { reportToEnterpriseIntake } from "@/lib/enterpriseIntake";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import {
  ALLOWED_CONTACT_SERVICES,
  CLIENT_JS_TOKEN,
  MIN_FORM_FILL_MS,
  containsGibberish,
  isSuspiciousEmail,
} from "@/lib/spamFilter";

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
    "Submit inquiries through the contact form at https://www.geopetroleum.com/contact.",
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
      "Submit a valid JSON payload from the contact form.",
    );
  }

  const formspreeUrl =
    process.env.FORMSPREE_MAIN_CONTACT_URL ||
    (process.env.FORMSPREE_CONTACT_ID
      ? `https://formspree.io/f/${process.env.FORMSPREE_CONTACT_ID}`
      : "");
  const userAgent = request.headers.get("user-agent") || null;

  const cleanStr = (v: unknown) => (typeof v === "string" ? v.trim() : "");

  // 1. Honeypot trap (_gotcha or decoy website field)
  const gotcha = cleanStr(body._gotcha);
  const website = cleanStr(body.website);
  if (gotcha.length > 0 || website.length > 0) {
    await reportToEnterpriseIntake({
      site: "geopetroleum.com",
      formName: "contact",
      formspreeUrl: formspreeUrl || null,
      status: "spam",
      spamReason: "honeypot",
      forwardedToFormspree: false,
      senderName: cleanStr(body.fullName) || null,
      senderEmail: cleanStr(body.email) || null,
      senderPhone: cleanStr(body.phone) || null,
      company: cleanStr(body.companyName) || null,
      subject: cleanStr(body.serviceNeeded) || null,
      message: cleanStr(body.message) || null,
      payload: body,
      ipAddress: ip,
      userAgent,
    });
    return NextResponse.json({ ok: true });
  }

  // 2. Client JS interaction token & minimum human form-fill time trap
  const jsToken = typeof body._jsToken === "string" ? body._jsToken : "";
  const elapsedMs =
    typeof body._elapsedMs === "number" ? body._elapsedMs : Number(body._elapsedMs);
  if (
    jsToken !== CLIENT_JS_TOKEN ||
    !Number.isFinite(elapsedMs) ||
    elapsedMs < MIN_FORM_FILL_MS
  ) {
    await reportToEnterpriseIntake({
      site: "geopetroleum.com",
      formName: "contact",
      formspreeUrl: formspreeUrl || null,
      status: "spam",
      spamReason: "fast_submit_or_missing_js_token",
      forwardedToFormspree: false,
      senderName: cleanStr(body.fullName) || null,
      senderEmail: cleanStr(body.email) || null,
      senderPhone: cleanStr(body.phone) || null,
      company: cleanStr(body.companyName) || null,
      subject: cleanStr(body.serviceNeeded) || null,
      message: cleanStr(body.message) || null,
      payload: body,
      ipAddress: ip,
      userAgent,
    });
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

  if (!fullName || fullName.length < 2 || fullName.length > 100) {
    return jsonError(
      400,
      "invalid_full_name",
      "Please provide your full name (2–100 characters).",
      "Provide a non-empty fullName string of 100 characters or fewer.",
    );
  }

  if (!companyName || companyName.length < 2 || companyName.length > 100) {
    return jsonError(
      400,
      "invalid_company_name",
      "Please provide your company name (2–100 characters).",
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

  if (
    !serviceNeeded ||
    serviceNeeded.length > 120 ||
    !ALLOWED_CONTACT_SERVICES.has(serviceNeeded)
  ) {
    return jsonError(
      400,
      "invalid_service_needed",
      "Please select a valid service from the dropdown.",
      "Choose one of the listed Geo Petroleum services.",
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

  // 3. Anti-spam payload heuristics: dot-stuffed Gmail / disposable email & high-entropy gibberish
  const suspiciousEmail = isSuspiciousEmail(email);
  const gibberishPayload =
    containsGibberish(fullName) ||
    containsGibberish(companyName) ||
    containsGibberish(siteScope) ||
    containsGibberish(message);
  if (suspiciousEmail || gibberishPayload) {
    await reportToEnterpriseIntake({
      site: "geopetroleum.com",
      formName: "contact",
      formspreeUrl: formspreeUrl || null,
      status: "spam",
      spamReason: suspiciousEmail ? "suspicious_email" : "gibberish_payload",
      forwardedToFormspree: false,
      senderName: fullName,
      senderEmail: email,
      senderPhone: phone || null,
      company: companyName,
      subject: serviceNeeded,
      message,
      payload: {
        fullName,
        companyName,
        email,
        phone,
        serviceNeeded,
        siteScope,
        message,
      },
      ipAddress: ip,
      userAgent,
    });
    // Silently drop bot spam so Formspree quota isn't consumed and bots don't adapt
    return NextResponse.json({ ok: true });
  }

  // 4. Require multi-word human message (blocks single-word random strings)
  const messageWords = message.split(/\s+/).filter(Boolean);
  if (messageWords.length < 2 || message.length < 10) {
    return jsonError(
      400,
      "message_too_short",
      "Please include a brief description of your project or inquiry (at least a few words).",
      "Write a short multi-word description of your project needs.",
    );
  }

  if (!formspreeUrl) {
    return jsonError(
      503,
      "contact_service_unconfigured",
      "Contact submission service is temporarily unavailable. Please call 844-GEO-4040.",
      "Configure FORMSPREE_MAIN_CONTACT_URL in server environment variables.",
    );
  }

  try {
    const upstream = await fetch(formspreeUrl, {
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

    await reportToEnterpriseIntake({
      site: "geopetroleum.com",
      formName: "contact",
      formspreeUrl,
      status: "clean",
      forwardedToFormspree: true,
      senderName: fullName,
      senderEmail: email,
      senderPhone: phone || null,
      company: companyName,
      subject: serviceNeeded,
      message,
      payload: {
        fullName,
        companyName,
        email,
        phone,
        serviceNeeded,
        siteScope,
        message,
      },
      ipAddress: ip,
      userAgent,
    });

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

import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);
const ALLOWED_EXTENSIONS = /\.(pdf|doc|docx)$/i;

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

function hasValidDocumentSignature(bytes: Uint8Array, fileName: string): boolean {
  if (bytes.length < 4) return false;
  const lower = fileName.toLowerCase();

  // PDF: %PDF (0x25 0x50 0x44 0x46)
  if (lower.endsWith(".pdf")) {
    return (
      bytes[0] === 0x25 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x44 &&
      bytes[3] === 0x46
    );
  }

  // Legacy DOC (OLE2 Compound Document): D0 CF 11 E0
  if (lower.endsWith(".doc")) {
    return (
      bytes[0] === 0xd0 &&
      bytes[1] === 0xcf &&
      bytes[2] === 0x11 &&
      bytes[3] === 0xe0
    );
  }

  // DOCX (ZIP container): PK\x03\x04 (50 4B 03 04)
  if (lower.endsWith(".docx")) {
    return (
      bytes[0] === 0x50 &&
      bytes[1] === 0x4b &&
      bytes[2] === 0x03 &&
      bytes[3] === 0x04
    );
  }

  return false;
}

export async function GET() {
  return jsonError(
    405,
    "method_not_allowed",
    "GET is not supported on /api/careers.",
    "Send a multipart/form-data POST request with fullName, email, message, and optional resume (PDF/DOC/DOCX up to 5 MB).",
    { Allow: "POST" },
  );
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const { allowed, retryAfterSeconds } = checkRateLimit(`careers:${ip}`, 3, 60_000);

  if (!allowed) {
    return jsonError(
      429,
      "rate_limit_exceeded",
      `Too many applications submitted recently. Please wait ${retryAfterSeconds}s and try again.`,
      `Honor the Retry-After header (${retryAfterSeconds}s) before retrying.`,
      { "Retry-After": String(retryAfterSeconds) },
    );
  }

  let incoming: FormData;
  try {
    incoming = await request.formData();
  } catch {
    return jsonError(
      400,
      "invalid_multipart_payload",
      "Invalid multipart form submission.",
      "Submit fields encoded as multipart/form-data.",
    );
  }

  const gotcha = incoming.get("_gotcha");
  if (typeof gotcha === "string" && gotcha.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const fullName = String(incoming.get("fullName") ?? "").trim();
  const email = String(incoming.get("email") ?? "").trim();
  const phone = String(incoming.get("phone") ?? "").trim();
  const positionInterest = String(incoming.get("positionInterest") ?? "").trim();
  const message = String(incoming.get("message") ?? "").trim();
  const resumeEntry = incoming.get("resume");

  if (!fullName || fullName.length > 100) {
    return jsonError(
      400,
      "invalid_full_name",
      "Please provide your full name (max 100 characters).",
      "Provide a non-empty fullName field of 100 characters or fewer.",
    );
  }

  if (!email || email.length > 150 || !EMAIL_REGEX.test(email)) {
    return jsonError(
      400,
      "invalid_email",
      "Please provide a valid email address.",
      "Supply a valid email address up to 150 characters.",
    );
  }

  if (phone.length > 30) {
    return jsonError(
      400,
      "invalid_phone",
      "Phone number must be 30 characters or fewer.",
      "Shorten phone to 30 characters or fewer.",
    );
  }

  if (positionInterest.length > 120) {
    return jsonError(
      400,
      "invalid_position",
      "Selected position must be 120 characters or fewer.",
      "Shorten positionInterest to 120 characters or fewer.",
    );
  }

  if (!message || message.length > 2000) {
    return jsonError(
      400,
      "invalid_message",
      "Please tell us why you would like to join (max 2,000 characters).",
      "Provide a non-empty message field of 2,000 characters or fewer.",
    );
  }

  const outbound = new FormData();
  outbound.append("fullName", fullName);
  outbound.append("email", email);
  if (phone) outbound.append("phone", phone);
  if (positionInterest) outbound.append("positionInterest", positionInterest);
  outbound.append("message", message);

  if (resumeEntry instanceof File && resumeEntry.size > 0) {
    if (resumeEntry.size > MAX_FILE_SIZE_BYTES) {
      return jsonError(
        400,
        "file_too_large",
        "Resume file size must be 5 MB or less.",
        "Upload a PDF, DOC, or DOCX file no larger than 5 MB.",
      );
    }

    const validExt = ALLOWED_EXTENSIONS.test(resumeEntry.name);
    const validMime =
      !resumeEntry.type ||
      resumeEntry.type === "application/octet-stream" ||
      ALLOWED_MIME_TYPES.has(resumeEntry.type);

    if (!validExt || !validMime) {
      return jsonError(
        400,
        "invalid_file_type",
        "Invalid file format. Please upload a PDF, DOC, or DOCX file.",
        "Attach a valid .pdf, .doc, or .docx document.",
      );
    }

    const headerBytes = new Uint8Array(
      await resumeEntry.slice(0, 8).arrayBuffer(),
    );
    if (!hasValidDocumentSignature(headerBytes, resumeEntry.name)) {
      return jsonError(
        400,
        "invalid_file_signature",
        "Uploaded file contents do not match a valid PDF, DOC, or DOCX document.",
        "Upload an uncorrupted PDF, DOC, or DOCX file.",
      );
    }

    outbound.append("resume", resumeEntry, resumeEntry.name);
  }

  const formspreeId = process.env.FORMSPREE_CAREERS_ID || "xeopjgpz";

  try {
    const upstream = await fetch(
      `https://formspree.io/f/${formspreeId}?ajax=true`,
      {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: outbound,
      },
    );

    if (!upstream.ok) {
      const upstreamErr = (await upstream.json().catch(() => ({}))) as {
        error?: string;
      };
      return jsonError(
        502,
        "upstream_delivery_failed",
        upstreamErr.error ||
          "Submission failed. Please verify your inputs or email info@geopetroleum.com.",
        "Retry shortly or email your resume to info@geopetroleum.com.",
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return jsonError(
      502,
      "upstream_network_error",
      "Network error while submitting application. Please try again later.",
      "Retry shortly or email info@geopetroleum.com.",
    );
  }
}

export interface EnterpriseIntakeInput {
  site: string;
  formName: string;
  formspreeUrl?: string | null;
  status: "clean" | "spam";
  spamReason?: string | null;
  forwardedToFormspree: boolean;
  senderName?: string | null;
  senderEmail?: string | null;
  senderPhone?: string | null;
  company?: string | null;
  subject?: string | null;
  message?: string | null;
  payload: Record<string, unknown>;
  ipAddress?: string | null;
  userAgent?: string | null;
}

export async function reportToEnterpriseIntake(
  input: EnterpriseIntakeInput,
): Promise<void> {
  const secret = process.env.FORM_INTAKE_SECRET?.trim();
  if (!secret) return;

  const url =
    process.env.ENTERPRISE_INTAKE_URL?.trim() ||
    "https://enterprise-two-chi.vercel.app/api/intake";

  try {
    await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-intake-secret": secret,
      },
      body: JSON.stringify(input),
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    // Never block user-facing form responses if Enterprise logging fails
  }
}

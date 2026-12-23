"use server";

/**
 * Where enquiries go.
 *
 * Right now a submission is validated and logged on the server, and nothing else.
 * TODO(client): tell us where leads should land and we will wire exactly one of:
 *   - an email to the admissions desk (needs a sending domain, e.g. Resend)
 *   - a CRM record (needs the CRM name and API access)
 *   - a Google Sheet row (needs a service account)
 *   - a WhatsApp Business message (needs an approved template)
 * Until then do not run paid traffic at this form: the leads are not being stored.
 */

export type EnquiryState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors?: Record<string, string> }
  | { status: "sent"; reference: string };

const LEVELS = ["ug", "pg", "other"] as const;
/** Which admission year the student is aiming at. */
const INTAKES = ["current", "next", "undecided"] as const;

function str(data: FormData, key: string) {
  const v = data.get(key);
  return typeof v === "string" ? v.trim() : "";
}

export async function submitEnquiry(
  _prev: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  const payload = {
    name: str(formData, "name"),
    phone: str(formData, "phone"),
    email: str(formData, "email"),
    level: str(formData, "level"),
    intake: str(formData, "intake"),
    stream: str(formData, "stream"),
    target: str(formData, "target"),
    message: str(formData, "message"),
    consent: formData.get("consent") === "on",
    // Honeypot: real people leave this empty.
    trap: str(formData, "company"),
  };

  if (payload.trap) {
    // Silently accept and drop.
    return { status: "sent", reference: "ok" };
  }

  const fieldErrors: Record<string, string> = {};
  if (payload.name.length < 2) fieldErrors.name = "Enter the student's full name.";
  if (!/^[+\d][\d\s-]{7,16}$/.test(payload.phone))
    fieldErrors.phone = "Enter a phone number we can call back on.";
  if (payload.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(payload.email))
    fieldErrors.email = "Check the email address.";
  if (!LEVELS.includes(payload.level as (typeof LEVELS)[number]))
    fieldErrors.level = "Choose what you are applying for.";
  if (!INTAKES.includes(payload.intake as (typeof INTAKES)[number]))
    fieldErrors.intake = "Tell us which admission year you are aiming at.";
  if (!payload.consent) fieldErrors.consent = "We need your permission to call you back.";

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Some details need fixing before we can send this.",
      fieldErrors,
    };
  }

  const reference = `ENQ-${Date.now().toString(36).toUpperCase()}`;

  // Deliberately logs without the phone number or email in full, so dev logs are
  // not a personal-data store. Replace this whole block with the real delivery.
  console.info("[enquiry] received", {
    reference,
    level: payload.level,
    intake: payload.intake,
    stream: payload.stream,
    target: payload.target,
    hasMessage: payload.message.length > 0,
  });

  return { status: "sent", reference };
}

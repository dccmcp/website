import { NextResponse } from "next/server";
import { buildEnquiryEmail } from "@/lib/enquiry-email";
import { MailConfigError, sendMail } from "@/lib/mailer";
import { site } from "@/lib/site";
import { verifyTurnstileRequest } from "@/lib/turnstile-server";

type Payload = {
  name?: string;
  email?: string;
  company?: string;
  teamSize?: string;
  software?: string[];
  message?: string;
  honey?: string;
  turnstileToken?: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Transport resolution order:
 *   1. ZEPTOMAIL_API_KEY + CONTACT_TO_EMAIL  → send the enquiry via ZeptoMail
 *   2. RESEND_API_KEY + CONTACT_TO_EMAIL     → send the enquiry via Resend
 *   3. CONTACT_WEBHOOK_URL                   → POST the payload as JSON
 *   4. neither                               → 503 so the form can fall back to mailto
 *
 * We never report a success we did not actually achieve.
 */
export async function POST(request: Request) {
  let body: Payload;

  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "Malformed request body." }, { status: 400 });
  }

  // Honeypot: real users never fill a hidden field.
  if (body.honey) {
    return NextResponse.json({ ok: true, delivered: false });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  const company = body.company?.trim() ?? "";
  const teamSize = body.teamSize?.trim() ?? "";
  const software = body.software ?? [];

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL.test(email)) errors.email = "Please enter a valid work email address.";
  if (message.length < 12) errors.message = "Please describe what you are trying to deploy.";

  if (Object.keys(errors).length) {
    return NextResponse.json({ error: "Validation failed.", fields: errors }, { status: 422 });
  }

  // Cloudflare Turnstile. Enforced only when a secret is configured, so local
  // development and previews keep working without Cloudflare keys.
  const token = body.turnstileToken?.trim() ?? "";
  const verdict = await verifyTurnstileRequest(request, token);

  if (!verdict.ok) {
    return NextResponse.json(
      {
        error: "captcha-failed",
        message: "We could not verify that you are human. Reload the page and try again.",
      },
      { status: 403 },
    );
  }

  const enquiry = {
    source: `${site.url}/enterprise`,
    receivedAt: new Date().toISOString(),
    name,
    email,
    company,
    teamSize,
    software,
    message,
  };

  const { subject, text, html } = buildEnquiryEmail(enquiry);
  const fromEmail = process.env.CONTACT_FROM_EMAIL ?? `${site.name} <support@${site.domain}>`;
  const delivery = await sendMail({
    toEmail: process.env.CONTACT_TO_EMAIL ?? "",
    fromEmail,
    replyTo: { address: email, name },
    subject,
    text,
    html,
    webhookBody: enquiry,
  }).catch((error: unknown) => {
    if (error instanceof MailConfigError) {
      return NextResponse.json(
        {
          error: "no-transport",
          message: `The contact endpoint is not configured on this deployment. Please email ${site.email} and we will reply within one business day.`,
        },
        { status: 503 },
      );
    }

    console.error("Contact form: transport failed", error);
    return NextResponse.json(
      {
        error: "transport-failed",
        message: `We could not deliver that just now. Email ${site.email} and we will pick it up.`,
      },
      { status: 502 },
    );
  });

  if (delivery instanceof NextResponse) return delivery;

  return NextResponse.json({ ok: true, delivered: true, via: delivery.via });
}

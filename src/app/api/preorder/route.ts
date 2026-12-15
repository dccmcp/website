import { NextResponse } from "next/server";
import { integrations } from "@/lib/integrations";
import { MailConfigError, sendMail } from "@/lib/mailer";
import { validatePreorder, type PreorderRequest } from "@/lib/preorder";
import { buildPreorderEmail } from "@/lib/preorder-email";
import { site } from "@/lib/site";
import { verifyTurnstileRequest } from "@/lib/turnstile-server";

export async function POST(request: Request) {
  let parsed: unknown;

  try {
    parsed = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed request body." }, { status: 400 });
  }

  if (!parsed || typeof parsed !== "object") {
    return NextResponse.json({ error: "Malformed request body." }, { status: 400 });
  }

  const body = parsed as PreorderRequest;

  // Honeypot: real users never fill a hidden field.
  if (typeof body.honey === "string" && body.honey.trim()) {
    return NextResponse.json({ ok: true, delivered: false });
  }

  const allowedHosts = integrations.map((item) => item.software);
  const { errors, value } = validatePreorder(body, allowedHosts);

  if (Object.keys(errors).length) {
    return NextResponse.json(
      { error: "Validation failed.", fields: errors },
      { status: 422 },
    );
  }

  const token = typeof body.turnstileToken === "string" ? body.turnstileToken.trim() : "";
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

  const receivedAt = new Date().toISOString();
  const record = {
    ...value,
    source: value.source || `${site.url}/`,
    receivedAt,
  };
  const { subject, text, html } = buildPreorderEmail(record);
  const fromEmail = process.env.CONTACT_FROM_EMAIL ?? `${site.name} <support@${site.domain}>`;

  try {
    const delivery = await sendMail({
      toEmail: process.env.CONTACT_TO_EMAIL ?? "",
      fromEmail,
      replyTo: { address: record.email },
      subject,
      text,
      html,
    });

    return NextResponse.json({
      ok: true,
      delivered: true,
      via: delivery.via,
    });
  } catch (error) {
    if (error instanceof MailConfigError) {
      return NextResponse.json(
        {
          error: "no-transport",
          message: `Reservations are not configured on this deployment. Please email ${site.email} and we will pick it up.`,
          detail: error.message,
        },
        { status: 503 },
      );
    }

    console.error("Preorder: transport failed", error);
    return NextResponse.json(
      {
        error: "transport-failed",
        message: `We could not send your reservation just now. Email ${site.email} and we will pick it up.`,
        detail: error instanceof Error ? error.message : "Unknown transport error",
      },
      { status: 502 },
    );
  }
}

export type MailMessage = {
  toEmail: string;
  fromEmail: string;
  replyTo: { address: string; name?: string };
  subject: string;
  text: string;
  html: string;
  webhookBody?: unknown;
};

export type MailDelivery = { via: "zeptomail" | "resend" | "webhook" };

export class MailConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MailConfigError";
  }
}

/**
 * Transport resolution order:
 *   1. ZEPTOMAIL_API_KEY + recipient  → ZeptoMail
 *   2. RESEND_API_KEY + recipient     → Resend
 *   3. CONTACT_WEBHOOK_URL            → POST JSON to the webhook
 *   4. neither                        → MailConfigError so the route can return 503
 *
 * A configured provider that errors does not fall through to the next one:
 * callers return a real failure instead of pretending the message was sent.
 */
export async function sendMail(message: MailMessage): Promise<MailDelivery> {
  const toEmail = message.toEmail.trim();
  if (!toEmail) throw new MailConfigError("CONTACT_TO_EMAIL is not configured.");

  const zeptoKey = process.env.ZEPTOMAIL_API_KEY;

  if (zeptoKey) {
    const from = parseAddress(message.fromEmail);

    try {
      const response = await fetch(zeptoEndpoint(), {
        method: "POST",
        headers: {
          accept: "application/json",
          "content-type": "application/json",
          authorization: `Zoho-enczapikey ${zeptoKey}`,
        },
        body: JSON.stringify({
          from,
          to: [{ email_address: { address: toEmail } }],
          // ZeptoMail is inconsistent here: `to` nests under email_address,
          // `reply_to` takes the address at the top level.
          reply_to: [
            {
              address: message.replyTo.address,
              ...(message.replyTo.name ? { name: message.replyTo.name } : {}),
            },
          ],
          subject: message.subject,
          textbody: message.text,
          htmlbody: message.html,
        }),
        cache: "no-store",
      });

      if (!response.ok) {
        const detail = await response.text();
        console.error("ZeptoMail rejected the email:", response.status, detail);
        throw new Error(`ZeptoMail responded ${response.status}`);
      }

      return { via: "zeptomail" };
    } catch (error) {
      console.error("Email transport: ZeptoMail failed", error);
      throw error;
    }
  }

  const resendKey = process.env.RESEND_API_KEY;

  if (resendKey) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          authorization: `Bearer ${resendKey}`,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          from: message.fromEmail,
          to: [toEmail],
          reply_to: message.replyTo.address,
          subject: message.subject,
          text: message.text,
          html: message.html,
        }),
        cache: "no-store",
      });

      if (!response.ok) {
        const detail = await response.text();
        console.error("Resend rejected the email:", response.status, detail);
        throw new Error(`Resend responded ${response.status}`);
      }

      return { via: "resend" };
    } catch (error) {
      console.error("Email transport: Resend failed", error);
      throw error;
    }
  }

  const endpoint = process.env.CONTACT_WEBHOOK_URL;
  if (!endpoint) throw new MailConfigError("No email transport is configured.");

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(
        message.webhookBody ?? {
          subject: message.subject,
          text: message.text,
          html: message.html,
          replyTo: message.replyTo,
        },
      ),
      cache: "no-store",
    });

    if (!response.ok) throw new Error(`Webhook responded ${response.status}`);
    return { via: "webhook" };
  } catch (error) {
    console.error("Email transport: webhook failed", error);
    throw error;
  }
}

/** ZeptoMail runs regional API hosts; the default is the global one. */
function zeptoEndpoint() {
  return process.env.ZEPTOMAIL_API_URL ?? "https://api.zeptomail.com/v1.1/email";
}

/** Split `Display Name <addr@example.com>` into ZeptoMail's address shape. */
function parseAddress(value: string) {
  const match = value.match(/^\s*(.*?)\s*<([^>]+)>\s*$/);

  if (!match) return { address: value.trim() };

  const [, name, address] = match;
  return name ? { address, name } : { address };
}

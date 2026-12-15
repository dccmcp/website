const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

type SiteverifyResponse = {
  success?: boolean;
  "error-codes"?: string[];
};

export type TurnstileVerdict = {
  ok: boolean;
  codes?: string[];
};

/**
 * Enforced only when a secret is configured, so local development and previews
 * keep working without Cloudflare keys. When enforced, a missing or rejected
 * token is a failure — never an implicit pass.
 */
export async function verifyTurnstileRequest(
  request: Request,
  token: string,
): Promise<TurnstileVerdict> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: true };

  if (!token) return { ok: false, codes: ["missing-token"] };

  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();

  try {
    const response = await fetch(SITEVERIFY_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        secret,
        response: token,
        ...(forwarded ? { remoteip: forwarded } : {}),
      }),
      cache: "no-store",
    });
    const verdict = (await response.json()) as SiteverifyResponse;

    if (!verdict.success) {
      console.warn("Turnstile rejected a submission:", verdict["error-codes"]);
    }

    return { ok: Boolean(verdict.success), codes: verdict["error-codes"] };
  } catch (error) {
    console.error("Turnstile verification failed", error);
    return { ok: false };
  }
}

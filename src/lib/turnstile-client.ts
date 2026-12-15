export type TurnstileWidget = {
  render: (target: HTMLElement, options: Record<string, unknown>) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
  getResponse: (widgetId?: string) => string | undefined;
};

declare global {
  interface Window {
    turnstile?: TurnstileWidget;
  }
}

const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const TURNSTILE_SCRIPT_ID = "cf-turnstile-script";

let turnstilePromise: Promise<TurnstileWidget> | null = null;

/**
 * Cloudflare's explicit-render script, loaded once per document no matter how
 * many forms are on the page. Every widget is then rendered and reset by hand
 * so tokens are never reused.
 */
export function loadTurnstile(): Promise<TurnstileWidget> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Turnstile needs a browser"));
  }

  if (turnstilePromise) return turnstilePromise;

  turnstilePromise = new Promise<TurnstileWidget>((resolve, reject) => {
    if (window.turnstile) {
      resolve(window.turnstile);
      return;
    }

    if (!document.getElementById(TURNSTILE_SCRIPT_ID)) {
      const script = document.createElement("script");
      script.id = TURNSTILE_SCRIPT_ID;
      script.src = TURNSTILE_SRC;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      if (window.turnstile) {
        window.clearInterval(timer);
        resolve(window.turnstile);
      } else if (Date.now() - startedAt > 8000) {
        window.clearInterval(timer);
        turnstilePromise = null;
        reject(new Error("Turnstile did not load"));
      }
    }, 150);
  });

  return turnstilePromise;
}

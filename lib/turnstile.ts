/**
 * Cloudflare Turnstile for the platform's own forms (sign-up, login, forgot
 * password, demo access, contact). Verified server-side by app/captcha.py.
 *
 * Invisible in the normal case: the widget is "interaction-only", so a visitor
 * Cloudflare trusts never sees anything. When it does want a challenge, the
 * widget is shown in a centred overlay just long enough to complete it, so the
 * form's own layout never needs room for a checkbox.
 *
 * Same file in landing/lib and dashboard/lib; keep the two identical.
 */
declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, params: Record<string, unknown>) => string;
      remove: (widgetId: string) => void;
    };
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export const hasTurnstile = !!SITE_KEY;

// One script tag however many forms ask for a token.
let scriptLoad: Promise<void> | null = null;

function loadScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  if (scriptLoad) return scriptLoad;
  scriptLoad = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptLoad = null; // let the next attempt retry
      reject(new Error("turnstile script failed to load"));
    };
    document.head.appendChild(script);
  });
  return scriptLoad;
}

/** A fresh token for one submission, or "" if it could not be had (script
 * blocked, timeout). A blank token is rejected by the backend with a normal
 * "try again" message, so this never throws into a form's submit handler. */
export async function getTurnstileToken(action: string): Promise<string> {
  if (!SITE_KEY || typeof window === "undefined") return "";
  try {
    await loadScript();
  } catch {
    return "";
  }
  return new Promise<string>((resolve) => {
    // Hidden until Cloudflare asks for interaction.
    const overlay = document.createElement("div");
    overlay.style.cssText =
      "position:fixed;inset:0;z-index:2147483000;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.45)";
    const host = document.createElement("div");
    overlay.appendChild(host);
    document.body.appendChild(overlay);

    let widgetId: string | undefined;
    let done = false;
    const finish = (token: string) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      if (widgetId) window.turnstile?.remove(widgetId);
      overlay.remove();
      resolve(token);
    };
    // Long enough for a person to finish a challenge, short enough that a
    // blocked widget doesn't leave the form spinning forever.
    const timer = setTimeout(() => finish(""), 60_000);

    widgetId = window.turnstile!.render(host, {
      sitekey: SITE_KEY,
      action,
      appearance: "interaction-only",
      callback: (token: string) => finish(token),
      "error-callback": () => finish(""),
      "before-interactive-callback": () => {
        overlay.style.display = "flex";
      },
      "after-interactive-callback": () => {
        overlay.style.display = "none";
      },
    });
  });
}

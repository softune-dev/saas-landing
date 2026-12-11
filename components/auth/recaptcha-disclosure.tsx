import { hasTurnstile } from "@/lib/turnstile";

/** Required by Google's reCAPTCHA terms when the floating badge is hidden. */
export function RecaptchaDisclosure() {
  // Turnstile needs no notice; this is only Google's reCAPTCHA terms.
  if (hasTurnstile) return null;
  return (
    <p className="text-center text-[11px] leading-relaxed text-muted-soft">
      This site is protected by reCAPTCHA and the Google{" "}
      <a
        href="https://policies.google.com/privacy"
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:text-muted"
      >
        Privacy Policy
      </a>{" "}
      and{" "}
      <a
        href="https://policies.google.com/terms"
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:text-muted"
      >
        Terms of Service
      </a>{" "}
      apply.
    </p>
  );
}

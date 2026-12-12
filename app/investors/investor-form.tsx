"use client";

import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { RecaptchaDisclosure } from "@/components/auth/recaptcha-disclosure";
import { RecaptchaV2Fallback, type RecaptchaV2FallbackHandle } from "@/components/auth/recaptcha-v2-fallback";
import { Button } from "@/components/ui/button";
import { RecaptchaChallengeRequiredError, submitInvestorInquiry } from "@/lib/api";
import { getRecaptchaToken, hasV2Fallback } from "@/lib/recaptcha";

const COPY = {
  en: {
    heading: "Get in touch",
    name: "Your name",
    email: "Email",
    phone: "Phone (optional)",
    organization: "Company or fund (optional)",
    message: "What would you like to talk about?",
    send: "Send message",
    sending: "Sending…",
    failed: "Couldn't send your message",
    done: "Message received",
    doneText: "Thank you. We'll reply by email.",
    privacy: "We use these details only to reply to you.",
  },
  bn: {
    heading: "যোগাযোগ করুন",
    name: "আপনার নাম",
    email: "ইমেইল",
    phone: "ফোন (ঐচ্ছিক)",
    organization: "কোম্পানি বা ফান্ড (ঐচ্ছিক)",
    message: "কী নিয়ে কথা বলতে চান?",
    send: "মেসেজ পাঠান",
    sending: "পাঠানো হচ্ছে…",
    failed: "মেসেজ পাঠানো যায়নি",
    done: "মেসেজ পেয়েছি",
    doneText: "ধন্যবাদ। আমরা ইমেইলে উত্তর দেব।",
    privacy: "এই তথ্য শুধু আপনাকে উত্তর দিতে ব্যবহার করব।",
  },
};

const field =
  "w-full rounded-2xl border border-[var(--color-line)] bg-transparent px-4 py-3 text-[15px] font-medium text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-brand)]";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5 text-[13px] font-bold text-[var(--color-ink)]">
      {label}
      {children}
    </label>
  );
}

export function InvestorForm({ locale }: { locale: "en" | "bn" }) {
  const c = COPY[locale];
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [needsChallenge, setNeedsChallenge] = useState(false);
  const [v2Token, setV2Token] = useState<string | null>(null);
  const v2Ref = useRef<RecaptchaV2FallbackHandle>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (needsChallenge && !v2Token) return;
    const fd = new FormData(e.currentTarget);
    const value = (name: string) => String(fd.get(name) ?? "").trim();
    setError(null);
    setBusy(true);
    try {
      await submitInvestorInquiry({
        name: value("name"),
        email: value("email"),
        phone: value("phone") || undefined,
        organization: value("organization") || undefined,
        message: value("message"),
        recaptcha_token: await getRecaptchaToken("investor_inquiry"),
        recaptcha_v2_token: v2Token ?? "",
      });
      setSent(true);
    } catch (err) {
      if (err instanceof RecaptchaChallengeRequiredError) {
        setNeedsChallenge(true);
        setError(hasV2Fallback ? null : err.message);
      } else {
        setError(err instanceof Error ? err.message : c.failed);
        v2Ref.current?.reset();
      }
    } finally {
      setBusy(false);
    }
  }

  const card =
    "w-full min-w-0 rounded-[1.75rem] border border-[var(--color-line)] bg-[var(--color-surface)] p-5 shadow-xl shadow-[var(--color-brand)]/5 sm:p-8";

  if (sent) {
    return (
      <div className={`${card} flex flex-col items-center gap-3 py-16 text-center`} role="status">
        <CheckCircle2 className="size-12 text-emerald-500" />
        <h2 className="text-xl font-extrabold text-[var(--color-ink)]">{c.done}</h2>
        <p className="max-w-sm text-[15px] text-[var(--color-muted)]">{c.doneText}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`${card} flex flex-col gap-4`}>
      <h2 className="text-xl font-extrabold tracking-tight text-[var(--color-ink)]">{c.heading}</h2>
      <Field label={c.name}>
        <input name="name" required minLength={2} maxLength={80} autoComplete="name" className={field} />
      </Field>
      <Field label={c.email}>
        <input name="email" type="email" required autoComplete="email" className={field} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={c.phone}>
          <input name="phone" type="tel" maxLength={32} autoComplete="tel" className={field} />
        </Field>
        <Field label={c.organization}>
          <input name="organization" maxLength={120} autoComplete="organization" className={field} />
        </Field>
      </div>
      <Field label={c.message}>
        <textarea name="message" rows={5} required minLength={10} maxLength={1500} className={field} />
      </Field>

      {needsChallenge && hasV2Fallback ? <RecaptchaV2Fallback ref={v2Ref} onVerify={setV2Token} /> : null}
      {error ? <p role="alert" className="text-sm font-semibold text-red-500">{error}</p> : null}

      <Button
        type="submit"
        disabled={busy || (needsChallenge && !v2Token)}
        className="min-h-12 w-full rounded-2xl bg-[var(--color-brand)] text-[15px] font-extrabold text-white hover:opacity-90 disabled:opacity-50"
      >
        {busy ? c.sending : c.send}
      </Button>
      <p className="text-center text-xs text-[var(--color-muted)]">{c.privacy}</p>
      <RecaptchaDisclosure />
    </form>
  );
}

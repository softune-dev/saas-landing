"use client";

import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { BD_DISTRICTS } from "@/components/auth/signup/bd-map";
import { CATEGORIES } from "@/components/auth/signup/signup-copy";
import { RecaptchaDisclosure } from "@/components/auth/recaptcha-disclosure";
import { RecaptchaV2Fallback, type RecaptchaV2FallbackHandle } from "@/components/auth/recaptcha-v2-fallback";
import { Button } from "@/components/ui/button";
import { RecaptchaChallengeRequiredError, submitSupplierApplication } from "@/lib/api";
import { getRecaptchaToken, hasV2Fallback } from "@/lib/recaptcha";

const COPY = {
  en: {
    heading: "Apply as an early supplier",
    business: "Business name",
    name: "Your name",
    phone: "Mobile number",
    email: "Email (optional)",
    district: "District",
    category: "What do you supply?",
    choose: "Choose one",
    message: "Tell us about your products (optional)",
    send: "Send application",
    sending: "Sending…",
    failed: "Couldn't send your application",
    done: "Application received",
    doneText: "Thank you. We'll call you on the number you gave when supplier onboarding opens.",
    privacy: "We use these details only to contact you about supplying.",
  },
  bn: {
    heading: "প্রথম দিকের সাপ্লায়ার হিসেবে আবেদন করুন",
    business: "ব্যবসার নাম",
    name: "আপনার নাম",
    phone: "মোবাইল নম্বর",
    email: "ইমেইল (ঐচ্ছিক)",
    district: "জেলা",
    category: "কী ধরনের পণ্য সরবরাহ করেন?",
    choose: "একটি বেছে নিন",
    message: "আপনার পণ্য সম্পর্কে লিখুন (ঐচ্ছিক)",
    send: "আবেদন পাঠান",
    sending: "পাঠানো হচ্ছে…",
    failed: "আবেদন পাঠানো যায়নি",
    done: "আবেদন পেয়েছি",
    doneText: "ধন্যবাদ। সাপ্লায়ার নেওয়া শুরু হলে আপনার দেওয়া নম্বরে ফোন করব।",
    privacy: "এই তথ্য শুধু সরবরাহ নিয়ে আপনার সাথে যোগাযোগের জন্য ব্যবহার করব।",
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

export function SupplierForm({ locale }: { locale: "en" | "bn" }) {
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
      await submitSupplierApplication({
        business_name: value("business_name"),
        contact_name: value("contact_name"),
        phone: value("phone"),
        email: value("email") || undefined,
        district: value("district"),
        category: value("category"),
        message: value("message"),
        recaptcha_token: await getRecaptchaToken("supplier_apply"),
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
      <Field label={c.business}>
        <input name="business_name" required minLength={2} maxLength={120} autoComplete="organization" className={field} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={c.name}>
          <input name="contact_name" required minLength={2} maxLength={80} autoComplete="name" className={field} />
        </Field>
        <Field label={c.phone}>
          <input name="phone" type="tel" required maxLength={20} placeholder="01XXXXXXXXX" autoComplete="tel" className={field} />
        </Field>
      </div>
      <Field label={c.email}>
        <input name="email" type="email" autoComplete="email" className={field} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={c.district}>
          <select name="district" required defaultValue="" className={field}>
            <option value="" disabled>{c.choose}</option>
            {BD_DISTRICTS.map((d) => (
              <option key={d.name} value={d.name}>{locale === "bn" ? d.bn : d.name}</option>
            ))}
          </select>
        </Field>
        <Field label={c.category}>
          <select name="category" required defaultValue="" className={field}>
            <option value="" disabled>{c.choose}</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>{cat.label[locale]}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label={c.message}>
        <textarea name="message" rows={3} maxLength={1000} className={field} />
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

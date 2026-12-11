"use client";

import { ChevronDown, Eye, EyeOff } from "lucide-react";
import { useState, type FormEvent, type RefObject } from "react";
import { PasswordStrength } from "../password-strength";
import { RecaptchaDisclosure } from "../recaptcha-disclosure";
import { RecaptchaV2Fallback, type RecaptchaV2FallbackHandle } from "../recaptcha-v2-fallback";
import type { Account } from "./account-steps";
import { BD_DISTRICTS } from "./bd-districts";
import { CATEGORIES, slugPreview, t, type Business, type Locale } from "./signup-copy";
import { ErrorBox, Heading, LabeledInput, PrimaryButton, SelectInput } from "./signup-ui";

const SOCIALS = [
  { key: "facebook", name: "Facebook" },
  { key: "instagram", name: "Instagram" },
  { key: "tiktok", name: "TikTok" },
  { key: "youtube", name: "YouTube" },
] as const;

/** Everything about the person and the shop, on one screen, right after the
 * email. Submitting creates the pending account (which sends the email code).
 * The mobile number stays on its own screen after the code: it is verified by
 * SMS, which needs the account to exist first. */
export function DetailsStep({
  locale,
  account,
  business,
  busy,
  error,
  showPassword,
  needsChallenge,
  hasV2Fallback,
  v2Token,
  v2Ref,
  onAccount,
  onBusiness,
  onTogglePassword,
  onV2Verify,
  onSubmit,
}: {
  locale: Locale;
  account: Account;
  business: Business;
  busy: boolean;
  error: string | null;
  showPassword: boolean;
  needsChallenge: boolean;
  hasV2Fallback: boolean;
  v2Token: string | null;
  v2Ref: RefObject<RecaptchaV2FallbackHandle | null>;
  onAccount: (patch: Partial<Account>) => void;
  onBusiness: (patch: Partial<Business>) => void;
  onTogglePassword: () => void;
  onV2Verify: (token: string | null) => void;
  onSubmit: (e: FormEvent) => void;
}) {
  const L = (en: string, bn: string) => t(locale, en, bn);
  const slug = slugPreview(business.shopName);
  // Open from the start only if a returning visitor already filled one in.
  const [socialsOpen, setSocialsOpen] = useState(() => SOCIALS.some((s) => business[s.key].trim()));

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="mb-1">
        <Heading title={L("Set up your store", "আপনার স্টোর সেট আপ করুন")} sub={<span className="break-all">{account.email}</span>} />
      </div>

      <LabeledInput
        label={L("Your name", "আপনার নাম")}
        required
        autoFocus
        autoComplete="name"
        value={account.fullName}
        onChange={(e) => onAccount({ fullName: e.target.value })}
      />

      <div className="flex flex-col gap-2">
        <LabeledInput
          label={L("Password", "পাসওয়ার্ড")}
          type={showPassword ? "text" : "password"}
          required
          minLength={8}
          autoComplete="new-password"
          value={account.password}
          onChange={(e) => onAccount({ password: e.target.value })}
          trailing={
            <button
              type="button"
              onClick={onTogglePassword}
              aria-label={showPassword ? L("Hide password", "পাসওয়ার্ড লুকান") : L("Show password", "পাসওয়ার্ড দেখান")}
              className="-mr-2 shrink-0 rounded-lg p-2 text-muted transition-colors hover:text-ink"
            >
              {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
            </button>
          }
        />
        <PasswordStrength password={account.password} locale={locale} />
      </div>

      <div className="flex flex-col gap-2">
        <LabeledInput
          label={L("Shop name", "দোকানের নাম")}
          required
          maxLength={120}
          autoComplete="organization"
          value={business.shopName}
          onChange={(e) => onBusiness({ shopName: e.target.value })}
        />
        {slug ? (
          <p className="truncate text-sm text-muted">
            <strong className="font-semibold text-ink">{slug}</strong>.softunebd.com
          </p>
        ) : null}
      </div>

      <SelectInput label={L("What do you sell?", "আপনি কী বিক্রি করেন?")} required value={business.category} onChange={(e) => onBusiness({ category: e.target.value })}>
        <option value="" disabled />
        {CATEGORIES.map((c) => (
          <option key={c.value} value={c.value}>
            {c.label[locale]}
          </option>
        ))}
      </SelectInput>

      <SelectInput label={L("District", "জেলা")} optional={L("Optional", "ঐচ্ছিক")} value={business.district} onChange={(e) => onBusiness({ district: e.target.value })}>
        <option value="" />
        {BD_DISTRICTS.map((d) => (
          <option key={d.name} value={d.name}>
            {locale === "bn" ? d.bn : d.name}
          </option>
        ))}
      </SelectInput>

      <div className="flex flex-col gap-4">
        <button
          type="button"
          aria-expanded={socialsOpen}
          onClick={() => setSocialsOpen((v) => !v)}
          className="flex items-center gap-1.5 self-start text-[13px] font-semibold text-ink hover:underline"
        >
          {L("Social links", "সোশ্যাল লিংক")}
          <span className="font-normal text-muted">{L("Optional", "ঐচ্ছিক")}</span>
          <ChevronDown aria-hidden className={`size-4 text-muted transition-transform ${socialsOpen ? "rotate-180" : ""}`} />
        </button>
        {socialsOpen
          ? SOCIALS.map((s) => (
              <LabeledInput
                key={s.key}
                label={s.name}
                maxLength={200}
                autoCapitalize="none"
                spellCheck={false}
                value={business[s.key]}
                onChange={(e) => onBusiness({ [s.key]: e.target.value })}
              />
            ))
          : null}
      </div>

      {needsChallenge && hasV2Fallback ? <RecaptchaV2Fallback ref={v2Ref} onVerify={onV2Verify} /> : null}
      <ErrorBox message={error} />
      <PrimaryButton busy={busy} disabled={needsChallenge && !v2Token}>
        {L("Create account", "একাউন্ট তৈরি করুন")}
      </PrimaryButton>
      <RecaptchaDisclosure />
    </form>
  );
}

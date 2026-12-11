"use client";

import { ChevronDown, Eye, EyeOff } from "lucide-react";
import { useState, type FormEvent, type RefObject } from "react";
import { PasswordStrength } from "../password-strength";
import { RecaptchaDisclosure } from "../recaptcha-disclosure";
import { RecaptchaV2Fallback, type RecaptchaV2FallbackHandle } from "../recaptcha-v2-fallback";
import type { Account } from "./account-steps";
import { OptionPicker } from "./signup-controls";
import { CATEGORIES, slugPreview, t, type Business, type Locale } from "./signup-copy";
import { ErrorBox, Heading, LabeledInput, PrimaryButton, bareInputClass, boxClass } from "./signup-ui";
import { SOCIAL_NETWORKS } from "./social-logos";

const SOCIAL_HINT = { facebook: "facebook.com/yourpage", instagram: "@yourhandle", tiktok: "@yourhandle", youtube: "youtube.com/@yourchannel" } as const;

/** Small caption that groups the fields below it. */
function Group({ children }: { children: string }) {
  return <p className="mt-1 border-b border-line pb-1.5 text-[11px] font-semibold tracking-[0.08em] text-muted-soft uppercase">{children}</p>;
}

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
  accountReady = false,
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
  /** The account already exists (Google sign-up, or a returning visit), so
   * only the shop is asked for here and nothing is created. */
  accountReady?: boolean;
}) {
  const L = (en: string, bn: string) => t(locale, en, bn);
  const slug = slugPreview(business.shopName);
  // Open from the start only if a returning visitor already filled one in.
  const [socialsOpen, setSocialsOpen] = useState(() => SOCIAL_NETWORKS.some((s) => business[s.key].trim()));

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3.5">
      <div className="mb-1">
        <Heading title={L("Set up your store", "আপনার স্টোর সেট আপ করুন")} sub={<span className="break-all">{account.email}</span>} />
      </div>

      {accountReady ? null : <Group>{L("Account", "একাউন্ট")}</Group>}
      {accountReady ? null : <LabeledInput
        label={L("Your name", "আপনার নাম")}
        placeholder={L("Rahim Uddin", "রহিম উদ্দিন")}
        required
        autoFocus
        autoComplete="name"
        value={account.fullName}
        onChange={(e) => onAccount({ fullName: e.target.value })}
      />}

      {accountReady ? null : <div className="flex flex-col gap-2">
        <LabeledInput
          label={L("Password", "পাসওয়ার্ড")}
          placeholder={L("At least 8 characters", "কমপক্ষে ৮ অক্ষর")}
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
      </div>}

      <Group>{L("Your shop", "আপনার দোকান")}</Group>
      <div className="flex flex-col gap-2">
        <LabeledInput
          label={L("Shop name", "দোকানের নাম")}
          placeholder={L("Elara Fashion House", "এলারা ফ্যাশন হাউস")}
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

      <OptionPicker
        id="signup-category"
        label={L("What do you sell?", "আপনি কী বিক্রি করেন?")}
        placeholder={L("Choose a category", "ক্যাটাগরি বাছুন")}
        value={business.category}
        options={CATEGORIES.map((c) => ({ value: c.value, label: c.label[locale] }))}
        onChange={(category) => onBusiness({ category })}
      />

      <div className="flex flex-col gap-3">
        <button
          type="button"
          aria-expanded={socialsOpen}
          onClick={() => setSocialsOpen((v) => !v)}
          className="flex w-full items-center gap-2 rounded-lg py-1 text-left text-[13px] font-medium text-ink"
        >
          {L("Social links", "সোশ্যাল লিংক")}
          <span className="font-normal text-muted">{L("Optional", "ঐচ্ছিক")}</span>
          <span aria-hidden className="ml-auto flex items-center gap-1.5">
            {SOCIAL_NETWORKS.map(({ key, Logo }) => (
              <span key={key} className="relative size-4">
                <Logo />
              </span>
            ))}
          </span>
          <ChevronDown aria-hidden className={`size-4 text-muted transition-transform ${socialsOpen ? "rotate-180" : ""}`} />
        </button>
        {socialsOpen
          ? SOCIAL_NETWORKS.map(({ key, name, Logo }) => (
              <div key={key} className={boxClass}>
                <span aria-hidden className="relative size-5 shrink-0">
                  <Logo />
                </span>
                <input
                  aria-label={name}
                  maxLength={200}
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder={SOCIAL_HINT[key]}
                  value={business[key]}
                  onChange={(e) => onBusiness({ [key]: e.target.value })}
                  className={bareInputClass}
                />
              </div>
            ))
          : null}
      </div>

      {needsChallenge && hasV2Fallback ? <RecaptchaV2Fallback ref={v2Ref} onVerify={onV2Verify} /> : null}
      <ErrorBox message={error} />
      <PrimaryButton busy={busy} disabled={!business.category || (needsChallenge && !v2Token)}>
        {accountReady ? L("Continue", "চালিয়ে যান") : L("Create account", "একাউন্ট তৈরি করুন")}
      </PrimaryButton>
      {accountReady ? null : <RecaptchaDisclosure />}
    </form>
  );
}

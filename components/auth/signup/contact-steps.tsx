"use client";

import type { FormEvent } from "react";
import { BD_PHONE_RE } from "../trial-steps";
import { t, type Business, type Locale } from "./signup-copy";
import { PhoneInput, Switch } from "./signup-controls";
import { ErrorBox, Heading, PrimaryButton } from "./signup-ui";

type StepProps = {
  locale: Locale;
  value: Business;
  onChange: (patch: Partial<Business>) => void;
  onNext: () => void;
};

export function ContactStep({ locale, value, busy, error, onChange, onNext }: StepProps & { busy: boolean; error: string | null }) {
  const L = (en: string, bn: string) => t(locale, en, bn);
  const bad = (v: string) => v.length >= 11 && !BD_PHONE_RE.test(v);
  const ready = BD_PHONE_RE.test(value.phone) && (value.whatsappSame || BD_PHONE_RE.test(value.whatsapp));

  function submit(e: FormEvent) {
    e.preventDefault();
    if (ready) onNext();
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <div className="mb-3">
        <Heading title={L("Your mobile number", "আপনার মোবাইল নম্বর")} />
      </div>
      <PhoneInput id="signup-phone" label={L("Mobile number", "মোবাইল নম্বর")} required value={value.phone} onChange={(phone) => onChange({ phone })} />
      <Switch checked={value.whatsappSame} label={L("Same number on WhatsApp", "একই নম্বরে WhatsApp")} onChange={(whatsappSame) => onChange({ whatsappSame })} />
      {!value.whatsappSame ? (
        <PhoneInput id="signup-whatsapp" label={L("WhatsApp number", "WhatsApp নম্বর")} required value={value.whatsapp} onChange={(whatsapp) => onChange({ whatsapp })} />
      ) : null}
      <ErrorBox message={error ?? (bad(value.phone) || (!value.whatsappSame && bad(value.whatsapp)) ? L("Check the number, like 01XXXXXXXXX", "নম্বরটি দেখুন, যেমন 01XXXXXXXXX") : null)} />
      <PrimaryButton busy={busy} disabled={!ready}>
        {L("Continue", "চালিয়ে যান")}
      </PrimaryButton>
      <p className="text-center text-xs text-muted">{L("We may call or message you about your store.", "আপনার স্টোর নিয়ে আমরা কল বা মেসেজ করতে পারি।")}</p>
    </form>
  );
}

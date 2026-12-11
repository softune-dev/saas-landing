"use client";

import { motion } from "framer-motion";
import { bareInputClass, boxClass } from "./signup-ui";

const pad = (v: string) => v.replace(/\D/g, "").slice(0, 11);

export function PhoneInput({ id, label, value, required, onChange }: { id: string; label: string; value: string; required?: boolean; onChange: (v: string) => void }) {
  return (
    <div className={boxClass}>
      <span aria-hidden className="flex shrink-0 items-center gap-2 border-r border-line pr-3">
        {/* Drawn, not an emoji: Windows shows flag emojis as two letters. */}
        <span className="relative h-4 w-6 overflow-hidden rounded-[3px] bg-[#006a4e]">
          <span className="absolute top-1/2 left-[45%] size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f42a41]" />
        </span>
        <span className="text-[14px] font-semibold text-muted">+88</span>
      </span>
      <input
        id={id}
        aria-label={label}
        type="tel"
        required={required}
        inputMode="numeric"
        autoComplete="tel-national"
        placeholder="01XXXXXXXXX"
        value={value}
        onChange={(e) => onChange(pad(e.target.value))}
        className={`${bareInputClass} tracking-wide tabular-nums`}
      />
    </div>
  );
}

export function Switch({ checked, label, onChange }: { checked: boolean; label: string; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-3 rounded-lg bg-search-bg px-4 py-3 text-left text-sm font-semibold text-ink focus-visible:ring-4 focus-visible:ring-brand/30 focus-visible:outline-none"
    >
      {label}
      <span className={`flex h-6 w-11 shrink-0 rounded-full p-0.5 transition-colors ${checked ? "justify-end bg-brand" : "justify-start bg-ink/15"}`}>
        <motion.span layout transition={{ type: "spring", stiffness: 600, damping: 34 }} className="size-5 rounded-full bg-white shadow" />
      </span>
    </button>
  );
}

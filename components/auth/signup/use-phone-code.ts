"use client";

import { useRef, useState } from "react";
import { sendPhoneCode, verifyPhoneCode } from "@/lib/trial";
import { OTP_LENGTH, emptyOtpDigits } from "../otp-boxes";

/** The SMS code step of sign-up: state and calls, kept out of signup-flow.tsx.
 * The mobile number itself is saved by /trial/details first; the server texts
 * that saved number, so nothing here can send a code to a different one. */
export function usePhoneCode(signupToken: string, onError: (err: unknown, fallback: string) => void) {
  const [digits, setDigits] = useState<string[]>(emptyOtpDigits);
  const [busy, setBusy] = useState(false);
  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);
  const submitting = useRef(false);

  function reset() {
    setDigits(emptyOtpDigits());
    setResent(false);
    submitting.current = false;
  }

  /** Throws on failure (too many codes, provider down) so the caller can stay on its own screen. */
  async function send() {
    reset();
    await sendPhoneCode(signupToken);
  }

  async function resend(fallback: string) {
    setResending(true);
    try {
      await send();
      setResent(true);
    } catch (err) {
      onError(err, fallback);
    } finally {
      setResending(false);
    }
  }

  async function submit(code: string, onDone: () => void, fallback: string) {
    if (code.length !== OTP_LENGTH || submitting.current) return;
    submitting.current = true;
    setBusy(true);
    try {
      await verifyPhoneCode(signupToken, code);
      onDone();
    } catch (err) {
      setDigits(emptyOtpDigits());
      submitting.current = false;
      onError(err, fallback);
    } finally {
      setBusy(false);
    }
  }

  return { digits, setDigits, busy, resending, resent, send, resend, submit, reset };
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { AuthSplit } from "@/components/auth/AuthSplit";
import { Button } from "@/components/ui/Button";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      setError("Enter a valid email address");
      return;
    }
    setSent(true);
  };

  return (
    <AuthSplit photo="/images/banners/warehouse-worker-inspecting-headlight.png" slogan="We'll get you back in, in no time.">
      {sent ? (
        <div className="text-center">
          <span className="w-16 h-16 bg-tint text-action flex items-center justify-center mx-auto mb-5">
            <EnvelopeSimple size={30} weight="fill" />
          </span>
          <h1 className="ds-heading text-[22px] mb-1">Check your email</h1>
          <p className="text-muted mb-6">
            If an account exists for {email}, a reset link is on its way. In this demo, nothing is actually sent.
          </p>
          <Button href="/login" variant="secondary" fullWidth>Back to log in</Button>
        </div>
      ) : (
        <form onSubmit={submit}>
          <h1 className="ds-heading text-[26px] mb-1">Forgot your password?</h1>
          <p className="text-muted mb-6">Enter your email and we&apos;ll send a reset link.</p>
          <label className="block text-[15px] font-bold text-ink mb-1.5">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError("");
            }}
            className={`w-full h-[46px] border px-3 text-base outline-none mb-1.5 ${error ? "border-error" : "border-field"}`}
          />
          {error && <p className="text-[13px] text-error mb-4">✕ {error}</p>}
          {!error && <div className="mb-4" />}
          <Button type="submit" fullWidth>Send reset link</Button>
          <p className="text-center text-[15px] mt-6">
            <Link href="/login" className="text-action font-bold">Back to log in</Link>
          </p>
        </form>
      )}
    </AuthSplit>
  );
}

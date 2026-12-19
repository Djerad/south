"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";

export function VerifyCodeForm({
  destination,
  onVerified,
}: {
  destination: string;
  onVerified: () => void;
}) {
  const [digits, setDigits] = useState<string[]>(Array(6).fill(""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const setDigit = (i: number, value: string) => {
    const v = value.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[i] = v;
    setDigits(next);
    if (error) setError("");
    if (v && i < 5) refs.current[i + 1]?.focus();
  };

  const onKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) refs.current[i - 1]?.focus();
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = digits.join("");
    if (code.length !== 6) {
      setError("Enter all 6 digits");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onVerified();
    }, 500);
  };

  return (
    <form onSubmit={submit}>
      <h1 className="ds-heading text-[26px] mb-1">Enter the code</h1>
      <p className="text-muted mb-6">We sent a 6-digit code to {destination}. Any 6 digits work in this demo.</p>
      <div className="flex gap-2 mb-2 justify-between">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            value={d}
            onChange={(e) => setDigit(i, e.target.value)}
            onKeyDown={(e) => onKeyDown(i, e)}
            inputMode="numeric"
            maxLength={1}
            className={`w-11 h-14 lg:w-12 lg:h-14 border text-center text-[22px] font-bold outline-none ${
              error ? "border-error" : "border-field focus:border-ink"
            }`}
          />
        ))}
      </div>
      {error && <p className="text-[13px] text-error mb-4">✕ {error}</p>}
      {!error && <div className="mb-4" />}
      <Button type="submit" fullWidth disabled={loading}>
        {loading ? "Checking…" : "Verify"}
      </Button>
      <button type="button" className="w-full text-center text-action font-bold text-[14px] mt-4">
        Resend the code
      </button>
    </form>
  );
}

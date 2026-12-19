"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { AuthSplit } from "@/components/auth/AuthSplit";
import { VerifyCodeForm } from "@/components/auth/VerifyCodeForm";
import { Button } from "@/components/ui/Button";
import { useDemoStore } from "@/store/useDemoStore";
import { PORTS } from "@/data/ports";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STEPS = ["Type", "Details", "Code"];

const stepVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 28 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -28 }),
};

function passwordStrength(pw: string): { score: number; label: string } {
  let score = 0;
  if (pw.length >= 6) score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const labels = ["Too short", "Weak", "Fair", "Good", "Strong"];
  return { score, label: labels[score] };
}

function SignupForm() {
  const router = useRouter();
  const params = useSearchParams();
  const from = params.get("from");
  const setSignedIn = useDemoStore((s) => s.setSignedIn);
  const setRole = useDemoStore((s) => s.setRole);

  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const goToStep = (next: number) => {
    setDirection(next >= step ? 1 : -1);
    setStep(next);
  };
  const [accountType, setAccountType] = useState<"buyer" | "seller">("buyer");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [countryId, setCountryId] = useState(PORTS[0].id);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const country = PORTS.find((p) => p.id === countryId) ?? PORTS[0];
  const strength = passwordStrength(password);

  const submitDetails = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Enter your name";
    if (!EMAIL_RE.test(email)) next.email = "Enter a valid email address";
    if (password.length < 6) next.password = "At least 6 characters";
    if (!phone.trim()) next.phone = "Enter your phone number";
    setErrors(next);
    if (Object.keys(next).length === 0) goToStep(2);
  };

  const onVerified = () => {
    setSignedIn(true);
    setRole(accountType);
    setDone(true);
    setTimeout(() => {
      if (from) return router.push(from);
      router.push(accountType === "seller" ? "/seller/apply" : "/");
    }, 600);
  };

  if (done) {
    return (
      <div className="text-center">
        <span className="w-16 h-16 bg-status-green-text text-white flex items-center justify-center mx-auto mb-5">
          <CheckCircle size={30} weight="fill" />
        </span>
        <h1 className="ds-heading text-[22px] mb-1">Account created</h1>
        <p className="text-muted">Taking you there now…</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="ds-heading text-[26px]">Sign up</h1>
        <span className="text-muted text-[13px]">Step {step + 1} of 3</span>
      </div>
      <div className="flex gap-1 mb-6">
        {STEPS.map((s, i) => (
          <div key={s} className="flex-1 h-1 bg-line overflow-hidden">
            <motion.div
              className="h-full bg-orange"
              initial={false}
              animate={{ width: i <= step ? "100%" : "0%" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.div
          key={step}
          custom={direction}
          variants={reduced ? undefined : stepVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          {step === 0 && (
            <>
              <p className="text-muted mb-4">What brings you to SAFE TRADING?</p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button
                  onClick={() => setAccountType("buyer")}
                  className={`relative aspect-[4/3] overflow-hidden border-2 ${accountType === "buyer" ? "border-ink" : "border-line"}`}
                >
                  <Image src="/images/banners/sunset-suv-wet-car-lot.png" alt="" fill sizes="200px" className="object-cover" />
                  <div className="absolute inset-0 bg-ink/40 flex items-end p-3">
                    <span className="text-white font-bold">Buy from Korea</span>
                  </div>
                </button>
                <button
                  onClick={() => setAccountType("seller")}
                  className={`relative aspect-[4/3] overflow-hidden border-2 ${accountType === "seller" ? "border-ink" : "border-line"}`}
                >
                  <Image src="/images/banners/cosmetics-packing-modern-warehouse.png" alt="" fill sizes="200px" className="object-cover" />
                  <div className="absolute inset-0 bg-ink/40 flex items-end p-3">
                    <span className="text-white font-bold">Sell from Korea</span>
                  </div>
                </button>
              </div>
              <Button fullWidth onClick={() => goToStep(1)}>Continue</Button>
            </>
          )}

          {step === 1 && (
            <form onSubmit={submitDetails} className="space-y-4">
          <Row label="Name" value={name} onChange={setName} error={errors.name} />
          <Row label="Company" value={company} onChange={setCompany} optional />
          <div>
            <label className="block text-[15px] font-bold text-ink mb-1.5">Country</label>
            <div className="relative h-[46px] border border-field flex items-center">
              <span
                className={`fi fi-${country.iso2} w-5 h-3.5 z-10`}
                style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }}
                aria-hidden
              />
              <select
                value={countryId}
                onChange={(e) => setCountryId(e.target.value)}
                className="w-full h-full flex items-center pl-10 pr-3 text-base outline-none appearance-none bg-transparent"
              >
                {PORTS.map((p) => (
                  <option key={p.id} value={p.id}>{p.country}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-[15px] font-bold text-ink mb-1.5">Phone</label>
            <div className={`flex items-center h-[46px] border ${errors.phone ? "border-error" : "border-field"}`}>
              <span className={`fi fi-${country.iso2} w-5 h-3.5 ml-3 shrink-0`} aria-hidden />
              <span className="pl-2 text-muted">{country.phoneCode}</span>
              <input
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((er) => ({ ...er, phone: "" }));
                }}
                inputMode="tel"
                className="flex-1 min-w-0 h-full px-3 text-base outline-none"
              />
            </div>
            {errors.phone && <p className="text-[13px] text-error mt-1.5">✕ {errors.phone}</p>}
          </div>
          <Row label="Email" type="email" value={email} onChange={setEmail} error={errors.email} />
          <div>
            <label className="block text-[15px] font-bold text-ink mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full h-[46px] border px-3 text-base outline-none ${errors.password ? "border-error" : "border-field"}`}
            />
            {errors.password ? (
              <p className="text-[13px] text-error mt-1.5">✕ {errors.password}</p>
            ) : (
              password.length > 0 && (
                <div className="mt-1.5">
                  <div className="flex gap-1 mb-1">
                    {[0, 1, 2, 3].map((i) => (
                      <span key={i} className={`flex-1 h-1 ${i < strength.score ? "bg-action" : "bg-line"}`} />
                    ))}
                  </div>
                  <p className="text-[12px] text-muted">{strength.label}</p>
                </div>
              )
            )}
          </div>
          <div className="flex gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={() => goToStep(0)}>Back</Button>
            <Button type="submit" fullWidth>Continue</Button>
          </div>
            </form>
          )}

          {step === 2 && <VerifyCodeForm destination={email || "your email"} onVerified={onVerified} />}
        </motion.div>
      </AnimatePresence>

      {step < 2 && (
        <p className="text-center text-[15px] mt-6">
          Already have an account? <Link href={`/login${from ? `?from=${encodeURIComponent(from)}` : ""}`} className="text-action font-bold">Log in</Link>
        </p>
      )}
    </div>
  );
}

function Row({
  label,
  value,
  onChange,
  error,
  optional,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  optional?: boolean;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-[15px] font-bold text-ink mb-1.5">
        {label} {optional && <span className="font-normal text-muted">optional</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full h-[46px] border px-3 text-base outline-none ${error ? "border-error" : "border-field"}`}
      />
      {error && <p className="text-[13px] text-error mt-1.5">✕ {error}</p>}
    </div>
  );
}

export default function SignupPage() {
  return (
    <AuthSplit photo="/images/banners/sunrise-car-carrier-harbor.png" slogan="Join the marketplace built for Korea's export trade.">
      <Suspense fallback={null}>
        <SignupForm />
      </Suspense>
    </AuthSplit>
  );
}

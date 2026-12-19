"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Field } from "@/components/ui/Field";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { IconClose, IconCheck } from "@/components/icons/Icons";
import { useHideBottomBar } from "@/store/useUiStore";
import blurMap from "@/data/blur-placeholders.json";

const HERO_PHOTO = "/images/banners/suv-wheel-inspection-garage.png";

const STEPS = ["Company", "Contact", "Selling", "Review"];

interface FormState {
  accountType: "Company" | "Person";
  companyName: string;
  registrationNumber: string;
  city: string;
  postcode: string;
  address: string;
  contactName: string;
  email: string;
  phone: string;
  categories: string[];
}

const INITIAL: FormState = {
  accountType: "Company",
  companyName: "",
  registrationNumber: "",
  city: "Incheon",
  postcode: "",
  address: "",
  contactName: "",
  email: "",
  phone: "",
  categories: ["Cars"],
};

export default function ApplyToSellPage() {
  useHideBottomBar();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(INITIAL);
  const [submitted, setSubmitted] = useState(false);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((f) => ({ ...f, [key]: value }));

  if (submitted) {
    return (
      <div className="max-w-[480px] mx-auto px-4 py-16 text-center">
        <span className="w-16 h-16 bg-status-green-text text-white flex items-center justify-center mx-auto mb-6">
          <IconCheck className="w-8 h-8" />
        </span>
        <h1 className="text-[22px] font-extrabold mb-2">Application sent</h1>
        <p className="text-muted mb-8">
          We check every company by hand. {form.companyName || "Your company"} will hear back within two business days.
        </p>
        <Button href="/" fullWidth>Back to home</Button>
      </div>
    );
  }

  const next = () => setStep((s) => Math.min(STEPS.length - 1, s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));

  return (
    <div>
      <div className="flex items-center justify-between h-14 px-4 border-b border-line lg:hidden">
        <h1 className="text-lg font-bold">Apply to sell</h1>
        <button onClick={() => router.push("/")} aria-label="Close">
          <IconClose className="w-5 h-5" />
        </button>
      </div>

      <div className="relative h-36 lg:h-48 overflow-hidden">
        <Image
          src={HERO_PHOTO}
          alt=""
          fill
          sizes="100vw"
          priority
          placeholder={(blurMap as Record<string, string>)[HERO_PHOTO] ? "blur" : "empty"}
          blurDataURL={(blurMap as Record<string, string>)[HERO_PHOTO]}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 px-4 lg:px-6 pb-4 max-w-[1000px] mx-auto">
          <p className="ds-heading text-white text-[20px] lg:text-[26px]">SAFE TRADING checks every company by hand.</p>
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-4 lg:px-6 py-6 lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10 items-start">
        <div>
          <div className="lg:hidden mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold">{STEPS[step]}</span>
              <span className="text-muted text-[13px]">Step {step + 1} of {STEPS.length}</span>
            </div>
            <div className="flex gap-1">
              {STEPS.map((s, i) => (
                <div key={s} className={`flex-1 h-1 ${i <= step ? "bg-orange" : "bg-line"}`} />
              ))}
            </div>
          </div>

          <div className="hidden lg:block mb-6">
            <h1 className="text-[28px] font-extrabold">Apply to sell</h1>
            <p className="text-muted">Four short steps. You can stop and finish later.</p>
          </div>

          <div className="space-y-8 lg:space-y-10">
            <StepSection visibleOn={step} index={0} title="Tell us who you are" subtitle="Four short steps. You can stop and finish later.">
              <div className="flex border border-ink mb-5">
                {(["Company", "Person"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => set("accountType", t)}
                    className={`flex-1 h-12 font-bold ${form.accountType === t ? "bg-ink text-white" : "bg-white text-ink"}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <Field label="Company name" value={form.companyName} onChange={(e) => set("companyName", e.target.value)} containerClassName="mb-4" />
              <Field
                label="Registration number"
                hint="10 digits, on your business certificate."
                value={form.registrationNumber}
                onChange={(e) => set("registrationNumber", e.target.value)}
                containerClassName="mb-4"
              />
              <div className="grid grid-cols-2 gap-4 mb-4">
                <Select label="City" value={form.city} onChange={(e) => set("city", e.target.value)}>
                  <option>Incheon</option>
                  <option>Seoul</option>
                  <option>Busan</option>
                </Select>
                <Field label="Postcode" value={form.postcode} onChange={(e) => set("postcode", e.target.value)} />
              </div>
              <Field label="Address" value={form.address} onChange={(e) => set("address", e.target.value)} containerClassName="mb-4" />
              <p className="bg-page px-4 py-3 text-[13px] text-muted">
                SAFE TRADING checks every company by hand. Buyers then see the &quot;Verified&quot; badge on your products.
              </p>
            </StepSection>

            <StepSection visibleOn={step} index={1} title="How can buyers reach you?">
              <Field label="Contact name" value={form.contactName} onChange={(e) => set("contactName", e.target.value)} containerClassName="mb-4" />
              <Field label="Email" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} containerClassName="mb-4" />
              <Field label="Phone" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
            </StepSection>

            <StepSection visibleOn={step} index={2} title="What do you sell?">
              <div className="grid grid-cols-2 gap-3">
                {["Cars", "Parts", "Cosmetics", "Other products"].map((c) => (
                  <label key={c} className={`flex items-center gap-2 border px-3 h-12 font-bold ${form.categories.includes(c) ? "border-ink" : "border-field text-muted"}`}>
                    <input
                      type="checkbox"
                      checked={form.categories.includes(c)}
                      onChange={() =>
                        set(
                          "categories",
                          form.categories.includes(c) ? form.categories.filter((x) => x !== c) : [...form.categories, c]
                        )
                      }
                      className="w-4 h-4"
                    />
                    {c}
                  </label>
                ))}
              </div>
            </StepSection>

            <StepSection visibleOn={step} index={3} title="Review your application">
              <div className="border border-line divide-y divide-line">
                <SummaryRow label="Type" value={form.accountType} />
                <SummaryRow label="Company name" value={form.companyName || "—"} />
                <SummaryRow label="City" value={form.city} />
                <SummaryRow label="Contact" value={form.contactName || "—"} />
                <SummaryRow label="Email" value={form.email || "—"} />
                <SummaryRow label="Sells" value={form.categories.join(", ") || "—"} />
              </div>
            </StepSection>
          </div>

          <div className="flex gap-3 mt-8">
            {step > 0 && (
              <Button variant="secondary" onClick={back} className="lg:hidden">
                Back
              </Button>
            )}
            {step < STEPS.length - 1 ? (
              <Button onClick={next} fullWidth>
                Continue to {STEPS[step + 1].toLowerCase()}
              </Button>
            ) : (
              <Button onClick={() => setSubmitted(true)} fullWidth>
                Submit application
              </Button>
            )}
          </div>
        </div>

        <aside className="hidden lg:block border border-line p-5 sticky top-6">
          <h3 className="font-bold mb-3">Summary</h3>
          <div className="space-y-2 text-[15px]">
            <SummaryRow label="Type" value={form.accountType} />
            <SummaryRow label="Company" value={form.companyName || "—"} />
            <SummaryRow label="City" value={form.city} />
            <SummaryRow label="Sells" value={form.categories.join(", ") || "—"} />
          </div>
        </aside>
      </div>
    </div>
  );
}

function StepSection({
  visibleOn,
  index,
  title,
  subtitle,
  children,
}: {
  visibleOn: number;
  index: number;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={visibleOn === index ? "block lg:block" : "hidden lg:block"}>
      <h2 className="text-lg font-extrabold mb-1">{title}</h2>
      {subtitle && <p className="text-muted mb-4">{subtitle}</p>}
      {children}
    </section>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between px-4 py-2.5 first:pt-0">
      <span className="text-muted">{label}</span>
      <span className="font-bold text-right">{value}</span>
    </div>
  );
}

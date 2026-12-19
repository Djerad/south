"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { IconClose } from "@/components/icons/Icons";
import { useDemoStore } from "@/store/useDemoStore";
import { useHideBottomBar, useUiStore } from "@/store/useUiStore";

export default function CreateAccountPage() {
  useHideBottomBar();
  const router = useRouter();
  const draft = useUiStore((s) => s.draftRequest);
  const setDraftRequest = useUiStore((s) => s.setDraftRequest);
  const setLastQuoteId = useUiStore((s) => s.setLastQuoteId);
  const submitQuoteRequest = useDemoStore((s) => s.submitQuoteRequest);
  const setSignedIn = useDemoStore((s) => s.setSignedIn);

  const [mode, setMode] = useState<"create" | "signin">("create");
  const [password, setPassword] = useState("safetrading");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!draft) {
      const t = setTimeout(() => {
        if (!useUiStore.getState().draftRequest) router.replace("/");
      }, 50);
      return () => clearTimeout(t);
    }
  }, [draft, router]);

  if (!draft) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSignedIn(true);
    const id = submitQuoteRequest({
      productId: draft.productId,
      quantity: draft.quantity,
      portId: draft.portId,
      shippingMethod: draft.shippingMethod,
      buyer: {
        name: draft.name,
        company: draft.company,
        email: draft.email,
        phone: draft.phone,
        city: "Dubai",
        country: "UAE",
      },
      message: draft.message || undefined,
    });
    setLastQuoteId(id);
    router.push("/request/sent");
    setDraftRequest(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between h-14 px-4 border-b border-line">
        <h1 className="text-lg font-bold">Your account</h1>
        <button onClick={() => router.back()} aria-label="Close">
          <IconClose className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-[480px] mx-auto px-4 py-8">
        <h2 className="text-[22px] font-extrabold mb-2">Where should we send the price?</h2>
        <p className="text-muted mb-6">Your request is saved. Create an account now.</p>

        <div className="flex border border-ink mb-6">
          <button
            onClick={() => setMode("create")}
            className={`flex-1 h-12 font-bold ${mode === "create" ? "bg-ink text-white" : "bg-white text-ink"}`}
          >
            Create account
          </button>
          <button
            onClick={() => setMode("signin")}
            className={`flex-1 h-12 font-bold border-l border-ink ${mode === "signin" ? "bg-ink text-white" : "bg-white text-ink"}`}
          >
            Sign in
          </button>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <p className="font-bold text-[15px] mb-1.5">I want to</p>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex items-center gap-2 border border-ink px-3 h-12 font-bold">
                <input type="checkbox" checked readOnly className="w-4 h-4 accent-ink" />
                Buy from Korea
              </label>
              <label className="flex items-center gap-2 border border-field px-3 h-12 text-muted">
                <input type="checkbox" className="w-4 h-4" />
                Sell from Korea
              </label>
            </div>
          </div>

          <Field label="Email" type="email" defaultValue={draft.email} />

          <div>
            <label className="block text-[15px] font-bold text-ink mb-1.5">Password</label>
            <div className="flex items-center h-[46px] border border-ink">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="flex-1 h-full px-3 text-base outline-none"
              />
              <button type="button" onClick={() => setShowPassword((v) => !v)} className="px-3 font-bold text-[15px]">
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {password.length >= 10 && (
              <p className="text-[13px] text-status-green-text mt-1.5 flex items-center gap-1">✓ 10 characters or more</p>
            )}
          </div>

          <div className="pt-4">
            <Button type="submit" fullWidth>
              Create account and send
            </Button>
            <p className="text-center text-[13px] text-muted mt-2">
              You accept the terms and the privacy policy.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

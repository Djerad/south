"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AuthSplit } from "@/components/auth/AuthSplit";
import { VerifyCodeForm } from "@/components/auth/VerifyCodeForm";
import { useDemoStore } from "@/store/useDemoStore";

function VerifyForm() {
  const router = useRouter();
  const params = useSearchParams();
  const email = params.get("email") ?? "your email";
  const from = params.get("from");
  const setSignedIn = useDemoStore((s) => s.setSignedIn);

  return (
    <VerifyCodeForm
      destination={email}
      onVerified={() => {
        setSignedIn(true);
        router.push(from || "/");
      }}
    />
  );
}

export default function VerifyPage() {
  return (
    <AuthSplit photo="/images/cars/hyundai-grandeur-2019-black-1.jpg" slogan="One more step and you're in.">
      <Suspense fallback={null}>
        <VerifyForm />
      </Suspense>
    </AuthSplit>
  );
}

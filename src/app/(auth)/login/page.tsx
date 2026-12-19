"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Eye, EyeSlash, GoogleLogo, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { AuthSplit } from "@/components/auth/AuthSplit";
import { Button } from "@/components/ui/Button";
import { useDemoStore, type Role } from "@/store/useDemoStore";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const from = params.get("from");
  const setSignedIn = useDemoStore((s) => s.setSignedIn);
  const setRole = useDemoStore((s) => s.setRole);

  const [email, setEmail] = useState("omar@example.com");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const goHome = (role: Role) => {
    if (from) return router.push(from);
    router.push(role === "seller" ? "/seller" : role === "admin" ? "/admin" : "/");
  };

  const signIn = (role: Role = "buyer") => {
    setLoading(true);
    setTimeout(() => {
      setSignedIn(true);
      setRole(role);
      setLoading(false);
      setSuccess(true);
      setTimeout(() => goHome(role), 500);
    }, 550);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!EMAIL_RE.test(email)) next.email = "Enter a valid email address";
    if (!password) next.password = "Enter your password";
    setErrors(next);
    if (Object.keys(next).length === 0) signIn("buyer");
  };

  if (success) {
    return (
      <div className="text-center">
        <span className="w-16 h-16 bg-status-green-text text-white flex items-center justify-center mx-auto mb-5">
          <CheckCircle size={30} weight="fill" />
        </span>
        <h1 className="ds-heading text-[22px] mb-1">Signed in</h1>
        <p className="text-muted">Taking you back now…</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="ds-heading text-[26px] mb-1">Log in</h1>
      <p className="text-muted mb-6">Welcome back to SAFE TRADING.</p>

      <form onSubmit={submit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-[15px] font-bold text-ink mb-1.5">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
            }}
            className={`w-full h-[46px] border px-3 text-base outline-none ${errors.email ? "border-error" : "border-field"}`}
          />
          {errors.email && <p className="text-[13px] text-error mt-1.5">✕ {errors.email}</p>}
        </div>

        <div>
          <label htmlFor="password" className="block text-[15px] font-bold text-ink mb-1.5">Password</label>
          <div className={`flex items-center h-[46px] border ${errors.password ? "border-error" : "border-field"}`}>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((er) => ({ ...er, password: undefined }));
              }}
              className="flex-1 min-w-0 h-full px-3 text-base outline-none"
            />
            <button type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? "Hide password" : "Show password"} className="px-3 text-muted">
              {showPassword ? <EyeSlash size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password && <p className="text-[13px] text-error mt-1.5">✕ {errors.password}</p>}
        </div>

        <div className="flex items-center justify-between text-[13px]">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="w-4 h-4" />
            Remember me
          </label>
          <Link href="/forgot-password" className="text-action font-bold">Forgot password?</Link>
        </div>

        <Button type="submit" fullWidth disabled={loading}>
          {loading ? "Signing in…" : "Log in"}
        </Button>
      </form>

      <div className="flex items-center gap-3 my-5 text-muted text-[13px]">
        <span className="flex-1 h-px bg-line" /> or <span className="flex-1 h-px bg-line" />
      </div>

      <button
        onClick={() => signIn("buyer")}
        disabled={loading}
        className="w-full h-12 border border-ink font-bold flex items-center justify-center gap-2 mb-6"
      >
        <GoogleLogo size={18} /> Continue with Google
      </button>

      <p className="text-center text-[15px] mb-6">
        New to SAFE TRADING? <Link href={`/signup${from ? `?from=${encodeURIComponent(from)}` : ""}`} className="text-action font-bold">Sign up</Link>
      </p>

      <div className="border-t border-line pt-5">
        <p className="text-muted text-[13px] font-bold mb-2">Just exploring the demo?</p>
        <div className="grid grid-cols-3 gap-2">
          <button onClick={() => signIn("buyer")} disabled={loading} className="h-11 border border-field font-bold text-[13px]">Demo buyer</button>
          <button onClick={() => signIn("seller")} disabled={loading} className="h-11 border border-field font-bold text-[13px]">Demo seller</button>
          <button onClick={() => signIn("admin")} disabled={loading} className="h-11 border border-field font-bold text-[13px]">Demo admin</button>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <AuthSplit photo="/images/banners/rainy-port-terminal-car-carrier-ship.png" slogan="Cars, parts and cosmetics, direct from Korea.">
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </AuthSplit>
  );
}

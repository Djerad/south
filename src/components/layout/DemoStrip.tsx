"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useDemoStore, type Role } from "@/store/useDemoStore";

const ROLES: { id: Role; label: string; href: string }[] = [
  { id: "buyer", label: "Buyer", href: "/" },
  { id: "seller", label: "Seller", href: "/seller" },
  { id: "admin", label: "Admin", href: "/admin" },
];

export function DemoStrip() {
  const role = useDemoStore((s) => s.role);
  const setRole = useDemoStore((s) => s.setRole);
  const resetDemo = useDemoStore((s) => s.resetDemo);
  const router = useRouter();

  return (
    <div className="h-7 lg:h-[30px] bg-ink text-white flex items-center justify-between px-4 lg:px-6 text-[13px] shrink-0">
      <div className="flex items-center gap-4 lg:gap-6">
        <span className="text-white/60 hidden sm:inline">Demo, sample data</span>
        <span className="text-white/60 sm:hidden">Demo</span>
        <nav className="flex items-center gap-4 lg:gap-5" aria-label="Demo role">
          {ROLES.map((r) => (
            <Link
              key={r.id}
              href={r.href}
              onClick={() => setRole(r.id)}
              aria-current={role === r.id ? "page" : undefined}
              className={`relative py-1 ${role === r.id ? "text-white font-bold" : "text-white/60 hover:text-white"}`}
            >
              {r.label}
              {role === r.id && (
                <motion.span
                  layoutId="demo-role-underline"
                  className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-orange"
                  transition={{ duration: 0.2, ease: "easeOut" }}
                />
              )}
            </Link>
          ))}
        </nav>
      </div>
      <button
        onClick={() => {
          resetDemo();
          setRole("buyer");
          router.push("/");
        }}
        className="text-white/60 hover:text-white"
      >
        Reset demo
      </button>
    </div>
  );
}

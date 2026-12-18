"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconChevronLeft } from "@/components/icons/Icons";
import type { ReactNode } from "react";

interface Crumb {
  label: string;
  href?: string;
}

export function InnerHeader({
  title,
  backHref,
  right,
  breadcrumb,
}: {
  title: string;
  backHref?: string;
  right?: ReactNode;
  breadcrumb?: Crumb[];
}) {
  const router = useRouter();
  return (
    <div className="border-b border-line">
      <div className="lg:hidden flex items-center justify-between h-14 px-4">
        <button
          onClick={() => (backHref ? router.push(backHref) : router.back())}
          aria-label="Back"
          className="p-1 -ml-1"
        >
          <IconChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="font-bold text-lg truncate">{title}</h1>
        <div className="flex items-center gap-3 w-6">{right}</div>
      </div>
      <div className="hidden lg:block max-w-[1280px] mx-auto px-6 py-4">
        {breadcrumb && (
          <nav className="text-[13px] text-muted mb-2">
            {breadcrumb.map((c, i) => (
              <span key={c.label}>
                {i > 0 && " / "}
                {c.href ? (
                  <Link href={c.href} className="hover:text-ink">
                    {c.label}
                  </Link>
                ) : (
                  c.label
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="text-[22px] font-extrabold text-ink">{title}</h1>
      </div>
    </div>
  );
}

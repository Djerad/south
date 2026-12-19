"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bell, CaretRight } from "@phosphor-icons/react/dist/ssr";
import { DeliverToSheet } from "./DeliverToSheet";
import { PORTS } from "@/data/ports";
import { useDemoStore } from "@/store/useDemoStore";

/** Shared mobile app bar for the buyer top-level pages: real logo, bell,
 * and a one-line "Deliver to" row with the visitor's flag. */
export function MobileTopBar() {
  const [open, setOpen] = useState(false);
  const portId = useDemoStore((s) => s.portId);
  const port = PORTS.find((p) => p.id === portId) ?? PORTS[0];

  return (
    <div className="lg:hidden">
      <div className="flex items-center justify-between h-14 px-4 border-b border-line">
        <Link href="/">
          <Image
            src="/images/logo/safe-trading-logo-trimmed.png"
            alt="SAFE TRADING"
            width={1655}
            height={468}
            className="h-7 w-auto"
            priority
          />
        </Link>
        <Bell size={22} />
      </div>
      <button
        onClick={() => setOpen(true)}
        className="w-full flex items-center justify-between px-4 h-11 border-b border-line text-[14px]"
      >
        <span className="flex items-center gap-2">
          <span className={`fi fi-${port.iso2} w-5 h-3.5 shrink-0`} aria-hidden />
          Deliver to <span className="font-bold">{port.country}, {port.city}</span>
        </span>
        <CaretRight size={14} className="text-muted" />
      </button>
      <DeliverToSheet open={open} onClose={() => setOpen(false)} />
    </div>
  );
}

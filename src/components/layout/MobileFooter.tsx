"use client";

import { useState } from "react";
import Link from "next/link";
import { IconPlus } from "@/components/icons/Icons";

const SECTIONS = [
  {
    title: "Shop",
    items: [
      { label: "Cars", href: "/c/cars" },
      { label: "Parts", href: "/c/parts" },
      { label: "Cosmetics", href: "/c/cosmetics" },
      { label: "Other products", href: "/c/other" },
    ],
  },
  {
    title: "Help",
    items: [
      { label: "How it works", href: "/how-it-works" },
      { label: "Questions", href: "/contact" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/sellers-and-buyers" },
      { label: "Terms", href: "/terms" },
      { label: "Commission", href: "/commission" },
    ],
  },
];

export function MobileFooter() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="lg:hidden bg-ink text-white">
      <div className="divide-y divide-white/15 px-4">
        {SECTIONS.map((s) => (
          <div key={s.title}>
            <button
              onClick={() => setOpen(open === s.title ? null : s.title)}
              className="w-full flex items-center justify-between py-4 font-bold"
              aria-expanded={open === s.title}
            >
              {s.title}
              <IconPlus className={`w-4 h-4 transition-transform ${open === s.title ? "rotate-45" : ""}`} />
            </button>
            {open === s.title && (
              <ul className="pb-3 space-y-2 text-white/70">
                {s.items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
      <p className="px-4 pb-4 pt-2 text-[13px] text-white/50 border-t border-white/15">
        SAFE TRADING runs the marketplace. Each product is sold by the seller named on its page.
      </p>
    </div>
  );
}

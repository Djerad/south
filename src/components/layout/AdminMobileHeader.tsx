"use client";

import { IconMenu, IconBell } from "@/components/icons/Icons";
import { useUiStore } from "@/store/useUiStore";

export function AdminMobileHeader({ title, right }: { title: string; right?: React.ReactNode }) {
  const setAdminMenuOpen = useUiStore((s) => s.setAdminMenuOpen);
  return (
    <div className="flex items-center justify-between h-14 px-4 border-b border-line lg:hidden">
      <button onClick={() => setAdminMenuOpen(true)} aria-label="Open menu" className="p-1 -ml-1">
        <IconMenu className="w-6 h-6" />
      </button>
      <h1 className="text-lg font-bold truncate">{title}</h1>
      <div className="w-6 flex justify-end">{right ?? <IconBell className="w-5 h-5" />}</div>
    </div>
  );
}

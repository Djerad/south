"use client";

import { useEffect } from "react";
import { AdminSidebar } from "@/components/layout/AdminSidebar";
import { AdminMobileMenu } from "@/components/layout/AdminMobileMenu";
import { QuickSearch } from "@/components/admin/QuickSearch";
import { useDemoStore } from "@/store/useDemoStore";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const setRole = useDemoStore((s) => s.setRole);
  useEffect(() => {
    setRole("admin");
  }, [setRole]);

  return (
    <div className="flex flex-1 lg:flex-row flex-col bg-page">
      <AdminSidebar />
      <main className="flex-1 min-w-0">{children}</main>
      <AdminMobileMenu />
      <QuickSearch />
    </div>
  );
}

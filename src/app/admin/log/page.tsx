"use client";

import { useState } from "react";
import { AdminMobileHeader } from "@/components/layout/AdminMobileHeader";
import { IconSearch } from "@/components/icons/Icons";
import { useDemoStore } from "@/store/useDemoStore";
import { formatDate } from "@/data/today";
import type { LogCategory } from "@/data/log";

const TABS: { id: LogCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "payments", label: "Payments" },
  { id: "prices", label: "Prices" },
  { id: "approvals", label: "Approvals" },
  { id: "commission", label: "Commission" },
];

export default function AdminLogPage() {
  const log = useDemoStore((s) => s.log);
  const [tab, setTab] = useState<LogCategory | "all">("all");

  const visible = tab === "all" ? log : log.filter((l) => l.category === tab);
  const today = visible.filter((l) => l.offsetDays === 0);
  const before = visible.filter((l) => l.offsetDays !== 0);

  return (
    <div>
      <AdminMobileHeader title="Audit log" right={<IconSearch className="w-5 h-5" />} />
      <div className="px-4 lg:px-10 py-6 lg:py-8">
        <h1 className="hidden lg:block text-[28px] font-extrabold mb-4">Audit log</h1>
        <div className="flex gap-2 mb-4 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`h-11 px-4 font-bold border whitespace-nowrap ${
                tab === t.id ? "bg-ink text-white border-ink" : "border-field"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {today.length > 0 && (
          <>
            <p className="text-muted font-bold bg-page px-4 py-2">Today</p>
            <div className="divide-y divide-line border-b border-line mb-2">
              {today.map((entry) => (
                <LogRow key={entry.id} entry={entry} />
              ))}
            </div>
          </>
        )}
        {before.length > 0 && (
          <>
            <p className="text-muted font-bold bg-page px-4 py-2">Before</p>
            <div className="divide-y divide-line border-b border-line mb-4">
              {before.map((entry) => (
                <LogRow key={entry.id} entry={entry} />
              ))}
            </div>
          </>
        )}

        <p className="text-muted text-[13px] bg-ink text-white px-4 py-3 flex items-center gap-2 mt-4">
          🛡 Nobody can edit or delete these lines.
        </p>
      </div>
    </div>
  );
}

function LogRow({ entry }: { entry: import("@/data/log").LogEntry }) {
  return (
    <div className="flex items-start justify-between py-3 px-4">
      <div>
        <p className="font-bold text-ink">{entry.title}</p>
        <p className="text-muted text-[13px] mb-2">{entry.actor}, {entry.reference}</p>
        {(entry.from || entry.to) && (
          <div className="flex items-center gap-2 text-[13px]">
            {entry.from && <span className="bg-page px-2 py-1 line-through text-muted">{entry.from}</span>}
            {entry.from && entry.to && <span>→</span>}
            {entry.to && <span className="border border-field px-2 py-1 font-bold">{entry.to}</span>}
          </div>
        )}
      </div>
      <span className="text-muted text-[13px] shrink-0 ml-4">{entry.time ?? formatDate(entry.offsetDays)}</span>
    </div>
  );
}

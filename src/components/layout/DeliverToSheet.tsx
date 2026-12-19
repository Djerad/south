"use client";

import { useState } from "react";
import { Sheet } from "@/components/ui/Sheet";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { PORTS } from "@/data/ports";
import { formatUSD } from "@/lib/pricing";
import { useDemoStore } from "@/store/useDemoStore";

export function DeliverToSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const portId = useDemoStore((s) => s.portId);
  const setPort = useDemoStore((s) => s.setPort);
  const shippingMethod = useDemoStore((s) => s.shippingMethod);
  const setShippingMethod = useDemoStore((s) => s.setShippingMethod);
  const [query, setQuery] = useState("");
  const port = PORTS.find((p) => p.id === portId) ?? PORTS[0];
  const filtered = PORTS.filter(
    (p) =>
      p.city.toLowerCase().includes(query.toLowerCase()) ||
      p.country.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Deliver to"
      footer={
        <Button fullWidth onClick={onClose}>
          Show prices to {port.city}
        </Button>
      }
    >
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Country or port"
        className="w-full h-[46px] border border-field px-3 text-base mb-4 outline-none"
      />
      <div className="flex items-center justify-between text-[13px] text-muted mb-2 px-0.5">
        <span>Port</span>
        <span>Shipping, one car</span>
      </div>
      <div className="border border-line divide-y divide-line mb-6">
        {filtered.map((p) => {
          const active = p.id === portId;
          return (
            <button
              key={p.id}
              onClick={() => setPort(p.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 text-left ${
                active ? "bg-tint border-l-2 border-l-orange" : ""
              }`}
            >
              <span className={`fi fi-${p.iso2} w-6 h-4.5 shrink-0`} aria-hidden />
              <span className="flex-1">
                <span className="block font-bold text-ink">{p.city}</span>
                <span className="block text-[13px] text-muted">{p.country}</span>
              </span>
              <span className="flex items-center gap-2 font-bold tabular-nums">
                USD {formatUSD(p.roro)}
                {active && <span className="text-action">✓</span>}
              </span>
            </button>
          );
        })}
        {filtered.length === 0 && <p className="px-3 py-6 text-muted text-center">No port matches.</p>}
      </div>
      <h3 className="font-bold text-ink mb-2">Shipping method</h3>
      <div className="flex border border-ink mb-6">
        <button
          onClick={() => setShippingMethod("roro")}
          className={`flex-1 h-12 font-bold ${shippingMethod === "roro" ? "bg-ink text-white" : "bg-white text-ink"}`}
        >
          RoRo ship
        </button>
        <button
          onClick={() => setShippingMethod("container")}
          className={`flex-1 h-12 font-bold border-l border-ink ${
            shippingMethod === "container" ? "bg-ink text-white" : "bg-white text-ink"
          }`}
        >
          Container
        </button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Select label="Currency" defaultValue="USD">
          <option value="USD">USD</option>
        </Select>
        <Select label="Language" defaultValue="English">
          <option value="English">English</option>
        </Select>
      </div>
    </Sheet>
  );
}

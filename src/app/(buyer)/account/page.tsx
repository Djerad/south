"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sheet } from "@/components/ui/Sheet";
import { Field } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { DeliverToSheet } from "@/components/layout/DeliverToSheet";
import {
  IconBell,
  IconHeart,
  IconClock,
  IconDocument,
  IconShield,
  IconGrid,
  IconCard,
  IconChevronRight,
  IconInfo,
  IconBox,
  IconSignOut,
} from "@/components/icons/Icons";
import { useDemoStore } from "@/store/useDemoStore";

export default function AccountPage() {
  const account = useDemoStore((s) => s.buyerAccount);
  const updateBuyerAccount = useDemoStore((s) => s.updateBuyerAccount);
  const portId = useDemoStore((s) => s.portId);
  const [editOpen, setEditOpen] = useState(false);
  const [deliverOpen, setDeliverOpen] = useState(false);
  const router = useRouter();
  const initials = account.name.split(" ").map((p) => p[0]).join("").slice(0, 2);

  return (
    <div>
      <div className="flex items-center justify-between h-14 px-4 border-b border-line lg:hidden">
        <h1 className="text-[22px] font-extrabold">Account</h1>
        <IconBell className="w-6 h-6" />
      </div>

      <div className="max-w-[720px] mx-auto px-4 lg:px-6 py-4 lg:py-8">
        <div className="flex items-center justify-between bg-page px-4 py-4 mb-2">
          <div className="flex items-center gap-3">
            <span className="w-14 h-14 bg-ink text-white font-bold flex items-center justify-center text-lg shrink-0">
              {initials}
            </span>
            <div>
              <p className="font-bold text-lg text-ink">{account.name}</p>
              <p className="text-muted text-[13px]">{account.company}, {account.city}</p>
            </div>
          </div>
          <button onClick={() => setEditOpen(true)} className="text-action font-bold">Edit</button>
        </div>

        <Section>
          <Row icon={IconHeart} label="Saved products" value="4" href="/account" />
          <Row icon={IconClock} label="Recently viewed" value="12" href="/account" />
          <Row icon={IconDocument} label="Invoices and documents" value="3" href="/orders" />
        </Section>

        <p className="text-muted text-[13px] font-bold px-1 mt-6 mb-2">Settings</p>
        <Section>
          <button onClick={() => setDeliverOpen(true)} className="w-full flex items-center gap-3 px-4 py-4 text-left">
            <IconShield className="w-5 h-5 shrink-0" />
            <span className="flex-1 font-bold text-ink">Deliver to</span>
            <span className="text-muted">{portId === "jebel-ali" ? "UAE, Jebel Ali" : portId}</span>
            <IconChevronRight className="w-4 h-4 text-muted" />
          </button>
          <Row icon={IconGrid} label="Language" value="English" href="/account" />
          <Row icon={IconCard} label="Currency" value="USD" href="/account" />
          <Row icon={IconBell} label="Messages" value="Email" href="/account" />
        </Section>

        <p className="text-muted text-[13px] font-bold px-1 mt-6 mb-2">Help</p>
        <Section>
          <Row icon={IconInfo} label="How it works" href="/how-it-works" />
          <Row icon={IconDocument} label="Questions and contact" href="/contact" />
          <Row icon={IconBox} label="Sell on SAFE TRADING" href="/seller/apply" />
          <button onClick={() => router.push("/")} className="w-full flex items-center gap-3 px-4 py-4 text-left">
            <IconSignOut className="w-5 h-5 shrink-0" />
            <span className="flex-1 font-bold text-ink">Sign out</span>
          </button>
        </Section>
      </div>

      <Sheet open={editOpen} onClose={() => setEditOpen(false)} title="Edit account" desktopVariant="dialog">
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const form = new FormData(e.currentTarget);
            updateBuyerAccount({
              name: String(form.get("name")),
              company: String(form.get("company")),
              email: String(form.get("email")),
              phone: String(form.get("phone")),
              city: String(form.get("city")),
            });
            setEditOpen(false);
          }}
        >
          <Field label="Name" name="name" defaultValue={account.name} />
          <Field label="Company" name="company" defaultValue={account.company} />
          <Field label="Email" name="email" type="email" defaultValue={account.email} />
          <Field label="Phone" name="phone" defaultValue={account.phone} />
          <Field label="City" name="city" defaultValue={account.city} />
          <Button type="submit" fullWidth>Save</Button>
        </form>
      </Sheet>
      <DeliverToSheet open={deliverOpen} onClose={() => setDeliverOpen(false)} />
    </div>
  );
}

function Section({ children }: { children: React.ReactNode }) {
  return <div className="border border-line divide-y divide-line">{children}</div>;
}

function Row({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value?: string;
  href: string;
}) {
  return (
    <Link href={href} className="flex items-center gap-3 px-4 py-4">
      <Icon className="w-5 h-5 shrink-0" />
      <span className="flex-1 font-bold text-ink">{label}</span>
      {value && <span className="text-muted">{value}</span>}
      <IconChevronRight className="w-4 h-4 text-muted" />
    </Link>
  );
}

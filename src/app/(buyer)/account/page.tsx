"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  Heart,
  ClockCounterClockwise,
  FileText,
  Globe,
  CreditCard,
  CaretRight,
  Info,
  Package,
  SignOut,
  BookmarkSimple,
  UserCircle,
} from "@phosphor-icons/react/dist/ssr";
import { Sheet } from "@/components/ui/Sheet";
import { Field } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { ProductPhoto } from "@/components/media/ProductPhoto";
import { DeliverToSheet } from "@/components/layout/DeliverToSheet";
import { useDemoStore } from "@/store/useDemoStore";
import { useAllProducts } from "@/store/selectors";
import { getPort } from "@/data/ports";
import blurMap from "@/data/blur-placeholders.json";

const SIGNED_OUT_PHOTO = "/images/banners/modern-office-focus-skyline.png";

export default function AccountPage() {
  const account = useDemoStore((s) => s.buyerAccount);
  const updateBuyerAccount = useDemoStore((s) => s.updateBuyerAccount);
  const portId = useDemoStore((s) => s.portId);
  const savedIds = useDemoStore((s) => s.savedProductIds);
  const signedIn = useDemoStore((s) => s.signedIn);
  const setSignedIn = useDemoStore((s) => s.setSignedIn);
  const products = useAllProducts();
  const [editOpen, setEditOpen] = useState(false);
  const [deliverOpen, setDeliverOpen] = useState(false);
  const router = useRouter();
  const initials = account.name.split(" ").map((p) => p[0]).join("").slice(0, 2);
  const port = getPort(portId);
  const savedProducts = savedIds.map((id) => products.find((p) => p.id === id)).filter((p) => !!p);

  if (!signedIn) {
    return (
      <div>
        <div className="flex items-center justify-between h-14 px-4 border-b border-line lg:hidden">
          <h1 className="ds-heading text-[20px]">Account</h1>
        </div>
        <div className="relative h-40 lg:h-56 overflow-hidden">
          <Image
            src={SIGNED_OUT_PHOTO}
            alt=""
            fill
            sizes="100vw"
            placeholder={(blurMap as Record<string, string>)[SIGNED_OUT_PHOTO] ? "blur" : "empty"}
            blurDataURL={(blurMap as Record<string, string>)[SIGNED_OUT_PHOTO]}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-ink/55" />
        </div>
        <div className="max-w-[400px] mx-auto px-4 py-16 text-center">
          <UserCircle size={56} className="text-muted mx-auto mb-4" />
          <h2 className="ds-heading text-[22px] mb-2">You&apos;re signed out</h2>
          <p className="text-muted mb-6">Log in to see your account, quotes and orders.</p>
          <Button href={`/login?from=${encodeURIComponent("/account")}`} fullWidth>Log in</Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between h-14 px-4 border-b border-line lg:hidden">
        <h1 className="ds-heading text-[20px]">Account</h1>
        <Bell size={22} />
      </div>

      <div className="max-w-[720px] mx-auto px-4 lg:px-6 py-4 lg:py-8">
        <div className="flex items-center justify-between bg-page px-4 py-4 mb-2">
          <div className="flex items-center gap-3">
            <span className="w-14 h-14 bg-ink text-white font-bold flex items-center justify-center text-lg shrink-0">
              {initials}
            </span>
            <div>
              <p className="font-bold text-lg text-ink">{account.name}</p>
              <p className="text-muted text-[13px] flex items-center gap-1.5">
                <span className={`fi fi-${port.iso2} w-4 h-3 shrink-0`} aria-hidden />
                {account.company}, {account.city}
              </p>
            </div>
          </div>
          <button onClick={() => setEditOpen(true)} className="text-action font-bold">Edit</button>
        </div>

        {savedProducts.length > 0 && (
          <div className="border border-line mt-2 mb-2 p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="ds-heading text-[15px] flex items-center gap-2">
                <Heart size={16} weight="fill" className="text-action" /> Saved
              </h2>
              <span className="text-muted text-[13px]">{savedProducts.length}</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {savedProducts.map((p) => (
                <Link key={p!.id} href={`/p/${p!.id}`} className="relative aspect-square bg-page overflow-hidden">
                  <ProductPhoto product={p!} sizes="80px" />
                </Link>
              ))}
            </div>
          </div>
        )}

        <Section>
          <Row icon={ClockCounterClockwise} label="Recently viewed" value="12" href="/account" />
          <Row icon={BookmarkSimple} label="Saved searches" value="1" href="/c/cars" />
          <Row icon={FileText} label="Invoices and documents" value="3" href="/orders" />
        </Section>

        <p className="text-muted text-[13px] font-bold px-1 mt-6 mb-2">Settings</p>
        <Section>
          <button onClick={() => setDeliverOpen(true)} className="w-full flex items-center gap-3 px-4 py-4 text-left">
            <span className={`fi fi-${port.iso2} w-5 h-3.5 shrink-0`} aria-hidden />
            <span className="flex-1 font-bold text-ink">Deliver to</span>
            <span className="text-muted">{port.country}, {port.city}</span>
            <CaretRight size={16} className="text-muted" />
          </button>
          <Row icon={Globe} label="Language" value="English" href="/account" />
          <Row icon={CreditCard} label="Currency" value="USD" href="/account" />
          <Row icon={Bell} label="Messages" value="Email" href="/account" />
        </Section>

        <p className="text-muted text-[13px] font-bold px-1 mt-6 mb-2">Help</p>
        <Section>
          <Row icon={Info} label="How it works" href="/how-it-works" />
          <Row icon={FileText} label="Questions and contact" href="/contact" />
          <Row icon={Package} label="Sell on SAFE TRADING" href="/seller/apply" />
          <button
            onClick={() => {
              setSignedIn(false);
              router.push(`/login?from=${encodeURIComponent("/account")}`);
            }}
            className="w-full flex items-center gap-3 px-4 py-4 text-left"
          >
            <SignOut size={20} className="shrink-0" />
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
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value?: string;
  href: string;
}) {
  return (
    <Link href={href} className="flex items-center gap-3 px-4 py-4">
      <Icon size={20} className="shrink-0" />
      <span className="flex-1 font-bold text-ink">{label}</span>
      {value && <span className="text-muted">{value}</span>}
      <CaretRight size={16} className="text-muted" />
    </Link>
  );
}

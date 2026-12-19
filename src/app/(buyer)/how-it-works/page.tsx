import Image from "next/image";
import Link from "next/link";
import { IconShieldCheck, IconDocument, IconShip } from "@/components/icons/Icons";
import blurMap from "@/data/blur-placeholders.json";

const HERO_PHOTO = "/images/banners/rainy-harbor-vehicle-export-terminal.png";

export default function HowItWorksPage() {
  return (
    <div>
      <div className="relative h-[200px] lg:h-[280px] overflow-hidden">
        <Image
          src={HERO_PHOTO}
          alt=""
          fill
          sizes="100vw"
          priority
          placeholder={(blurMap as Record<string, string>)[HERO_PHOTO] ? "blur" : "empty"}
          blurDataURL={(blurMap as Record<string, string>)[HERO_PHOTO]}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/50" />
      </div>
      <div className="max-w-[760px] mx-auto px-4 lg:px-6 py-8 lg:py-12">
      <h1 className="text-[22px] lg:text-[28px] font-extrabold text-ink mb-6">How it works</h1>

      <ol className="space-y-6 mb-10">
        {[
          { n: 1, title: "Request a quotation", desc: "Choose a product and your port. No payment is needed to ask for a price." },
          { n: 2, title: "Approve the full price", desc: "The seller confirms the item is available, then SAFE TRADING sends you product, shipping and fees together." },
          { n: 3, title: "Track the shipment", desc: "Pay by bank transfer, then follow your order from Incheon to your own port." },
        ].map((s) => (
          <li key={s.n} className="flex gap-4">
            <span className="w-8 h-8 bg-orange text-ink font-bold flex items-center justify-center shrink-0">{s.n}</span>
            <div>
              <h2 className="font-bold text-ink mb-1">{s.title}</h2>
              <p className="text-muted">{s.desc}</p>
            </div>
          </li>
        ))}
      </ol>

      <h2 className="text-lg font-extrabold mb-4">Why it is safe</h2>
      <div className="grid lg:grid-cols-3 gap-6 mb-10">
        {[
          { icon: IconShieldCheck, title: "Verified sellers", desc: "SAFE TRADING checks every company before it can sell." },
          { icon: IconDocument, title: "Full price first", desc: "You see the product, shipping and fees before you pay." },
          { icon: IconShip, title: "Tracked orders", desc: "Follow your order from Incheon to your own port." },
        ].map((s) => (
          <div key={s.title} className="border border-line p-5">
            <s.icon className="w-7 h-7 text-orange mb-3" />
            <h3 className="font-bold mb-1">{s.title}</h3>
            <p className="text-muted">{s.desc}</p>
          </div>
        ))}
      </div>

      <p className="text-muted">
        Questions? <Link href="/contact" className="text-action font-bold">Contact us</Link>.
      </p>
      </div>
    </div>
  );
}

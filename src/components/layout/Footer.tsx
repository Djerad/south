import Image from "next/image";
import Link from "next/link";

const SHOP = [
  { label: "Cars", href: "/c/cars" },
  { label: "Parts", href: "/c/parts" },
  { label: "Cosmetics", href: "/c/cosmetics" },
  { label: "Other products", href: "/c/other" },
];

const HELP = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Questions", href: "/contact" },
  { label: "Contact", href: "/contact" },
  { label: "Shipping and returns", href: "/how-it-works" },
];

const COMPANY = [
  { label: "About", href: "/sellers-and-buyers" },
  { label: "Terms", href: "/terms" },
  { label: "Seller terms", href: "/commission" },
  { label: "Privacy", href: "/terms" },
];

export function Footer() {
  return (
    <footer className="hidden lg:block bg-ink text-white">
      <div className="max-w-[1280px] mx-auto px-6 py-10 grid grid-cols-4 gap-8">
        <div>
          <div className="bg-white inline-block p-2 mb-3">
            <Image
              src="/images/logo/safe-trading-logo-trimmed.png"
              alt="SAFE TRADING"
              width={1655}
              height={468}
              className="h-8 w-auto"
            />
          </div>
          <p className="text-white/70">Your Trusted Partner in Korea</p>
          <p className="text-white/50 mt-1">Incheon, South Korea</p>
        </div>
        <FooterColumn title="Shop" items={SHOP} />
        <FooterColumn title="Help" items={HELP} />
        <FooterColumn title="Company" items={COMPANY} />
      </div>
      <div className="border-t border-white/15">
        <div className="max-w-[1280px] mx-auto px-6 py-4 flex items-center justify-between text-white/60 text-[13px]">
          <span>SAFE TRADING runs the marketplace. Each product is sold by the seller named on its page.</span>
          <span>Demo with sample data</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="font-bold mb-3">{title}</h3>
      <ul className="space-y-2 text-white/70">
        {items.map((item) => (
          <li key={item.label}>
            <Link href={item.href} className="hover:text-white">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

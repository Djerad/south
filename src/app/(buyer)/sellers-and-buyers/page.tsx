import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import blurMap from "@/data/blur-placeholders.json";

const HERO_PHOTO = "/images/banners/portside-paperwork-discussion.png";

export default function SellersAndBuyersPage() {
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
        <h1 className="text-[22px] lg:text-[28px] font-extrabold text-ink mb-6">Sellers and buyers</h1>
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="border border-line p-5">
            <h2 className="font-bold text-lg mb-2">For buyers</h2>
            <p className="text-muted mb-4">
              Browse cars, parts and cosmetics from verified sellers in Korea. See the full price to your own port
              before you pay anything.
            </p>
            <Button href="/browse" variant="secondary">Browse products</Button>
          </div>
          <div className="border border-line p-5">
            <h2 className="font-bold text-lg mb-2">For sellers</h2>
            <p className="text-muted mb-4">
              Reach buyers overseas. SAFE TRADING checks every company, builds the quotation and handles the buyer.
            </p>
            <Button href="/seller/apply">Apply to sell</Button>
          </div>
        </div>
        <p className="text-muted">
          Read <Link href="/commission" className="text-action font-bold">how commission works</Link>, or
          {" "}<Link href="/how-it-works" className="text-action font-bold">how it works</Link>.
        </p>
      </div>
    </div>
  );
}

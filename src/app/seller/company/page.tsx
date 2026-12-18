import { getSeller } from "@/data/sellers";

export default function SellerCompanyPage() {
  const seller = getSeller("demo-motors");
  return (
    <div className="px-4 lg:px-10 py-6 lg:py-8 max-w-[640px]">
      <h1 className="text-[22px] lg:text-[28px] font-extrabold text-ink mb-6">Company</h1>
      <div className="border border-line divide-y divide-line">
        <Row label="Company name" value={seller.name} />
        <Row label="City" value={seller.city} />
        <Row label="Registration number" value="118-55-00231" />
        <Row label="Status" value={seller.verified ? "Verified" : "Waiting for approval"} />
      </div>
      <p className="text-muted text-[13px] mt-4">
        SAFE TRADING checks every company by hand. Contact support to update these details.
      </p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <span className="text-muted">{label}</span>
      <span className="font-bold text-ink">{value}</span>
    </div>
  );
}

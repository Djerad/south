export default function CommissionPage() {
  return (
    <div className="max-w-[760px] mx-auto px-4 lg:px-6 py-8 lg:py-12">
      <h1 className="text-[22px] lg:text-[28px] font-extrabold text-ink mb-6">Commission</h1>
      <p className="text-muted mb-6">
        Sellers keep their price. SAFE TRADING takes a commission only once an order is paid, and a separate
        service fee is added to what the buyer pays.
      </p>
      <div className="border border-line divide-y divide-line mb-6">
        <Row label="Seller commission" value="5% of the product price" />
        <Row label="Buyer service fee" value="2% of the product price" />
        <Row label="Port handling" value="USD 350 for a car, USD 15 for parts, cosmetics and other goods" />
      </div>
      <p className="text-muted">
        Example: a car priced at USD 14,500 pays a 5% commission, USD 725, to SAFE TRADING once the order is paid.
        The buyer separately pays a 2% service fee on top of the product price and shipping.
      </p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-6 px-4 py-3">
      <span className="text-ink">{label}</span>
      <span className="font-bold text-right">{value}</span>
    </div>
  );
}

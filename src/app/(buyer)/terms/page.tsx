export default function TermsPage() {
  return (
    <div className="max-w-[760px] mx-auto px-4 lg:px-6 py-8 lg:py-12">
      <h1 className="text-[22px] lg:text-[28px] font-extrabold text-ink mb-6">Terms</h1>
      <div className="space-y-6 text-[15px] text-muted">
        <section>
          <h2 className="font-bold text-ink mb-2">1. The marketplace</h2>
          <p>SAFE TRADING runs the marketplace. Each product is sold by the seller named on its page, not by SAFE TRADING.</p>
        </section>
        <section>
          <h2 className="font-bold text-ink mb-2">2. Quotations</h2>
          <p>A quotation is valid for the number of days shown on it. Prices include the product, port handling, shipping and the service fee.</p>
        </section>
        <section>
          <h2 className="font-bold text-ink mb-2">3. Payment</h2>
          <p>Payment is by bank transfer to SAFE TRADING. An order changes to &quot;Paid&quot; only after SAFE TRADING confirms the transfer.</p>
        </section>
        <section>
          <h2 className="font-bold text-ink mb-2">4. This is a demo</h2>
          <p>This website uses sample data only. No real payment, listing or account is created.</p>
        </section>
      </div>
    </div>
  );
}

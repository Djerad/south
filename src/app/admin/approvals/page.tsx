"use client";

import { useMemo, useState } from "react";
import { AdminMobileHeader } from "@/components/layout/AdminMobileHeader";
import { ProductPhoto } from "@/components/media/ProductPhoto";
import { useDemoStore } from "@/store/useDemoStore";
import { getSeller } from "@/data/sellers";
import { formatUSD } from "@/lib/pricing";

const REASONS = ["Photo missing", "Price unclear", "Wrong category", "Details do not match"];
const CAR_PHOTOS = ["Side", "Front corner", "Rear corner", "Wheel", "Engine", "Interior", "Known damage"];

export default function AdminApprovalsPage() {
  const cars = useDemoStore((s) => s.cars);
  const parts = useDemoStore((s) => s.parts);
  const cosmetics = useDemoStore((s) => s.cosmetics);
  const other = useDemoStore((s) => s.otherProducts);
  const sellerApplications = useDemoStore((s) => s.sellerApplications);
  const adminApproveListing = useDemoStore((s) => s.adminApproveListing);
  const adminRejectListing = useDemoStore((s) => s.adminRejectListing);
  const adminApproveSeller = useDemoStore((s) => s.adminApproveSeller);
  const adminRejectSeller = useDemoStore((s) => s.adminRejectSeller);

  const listings = useMemo(() => {
    const withKind = [
      ...cars.map((p) => ({ ...p, _kind: "cars" as const })),
      ...parts.map((p) => ({ ...p, _kind: "parts" as const })),
      ...cosmetics.map((p) => ({ ...p, _kind: "cosmetics" as const })),
      ...other.map((p) => ({ ...p, _kind: "otherProducts" as const })),
    ];
    return withKind.filter((p) => p.status === "Waiting for approval");
  }, [cars, parts, cosmetics, other]);

  const pendingSellers = sellerApplications.filter((a) => a.status === "Waiting for approval");

  const [tab, setTab] = useState<"sellers" | "listings">(listings.length > 0 ? "listings" : "sellers");
  const [selectedListing, setSelectedListing] = useState<string | null>(listings[0]?.id ?? null);
  const [selectedSeller, setSelectedSeller] = useState<string | null>(pendingSellers[0]?.id ?? null);
  const [reason, setReason] = useState(REASONS[0]);
  const [note, setNote] = useState("");

  const listing = listings.find((p) => p.id === selectedListing) ?? listings[0];
  const seller = pendingSellers.find((a) => a.id === selectedSeller) ?? pendingSellers[0];

  return (
    <div>
      <AdminMobileHeader title="Listing to approve" />
      <div className="lg:flex">
        <div className="lg:w-[320px] shrink-0 border-r border-line lg:min-h-[calc(100dvh-30px)]">
          <div className="flex border-b border-line">
            <button
              onClick={() => setTab("sellers")}
              className={`flex-1 h-12 font-bold ${tab === "sellers" ? "text-ink border-b-2 border-ink" : "text-muted"}`}
            >
              Sellers {pendingSellers.length}
            </button>
            <button
              onClick={() => setTab("listings")}
              className={`flex-1 h-12 font-bold ${tab === "listings" ? "text-ink border-b-2 border-ink" : "text-muted"}`}
            >
              Listings {listings.length}
            </button>
          </div>
          {tab === "listings" ? (
            <div>
              {listings.length === 0 && <p className="p-4 text-muted">Nothing waiting.</p>}
              {listings.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedListing(p.id)}
                  className={`w-full flex items-center gap-3 p-4 text-left border-b border-line ${
                    listing?.id === p.id ? "bg-tint border-l-2 border-l-orange" : ""
                  }`}
                >
                  <div className="relative w-14 h-14 bg-page shrink-0 overflow-hidden"><ProductPhoto product={p} sizes="56px" /></div>
                  <div>
                    <p className="font-bold">{p.title}</p>
                    <p className="text-muted text-[13px]">{getSeller(p.sellerId).name}</p>
                    <p className="text-muted text-[13px]">{p.submittedAgo ?? "Sent recently"}</p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div>
              {pendingSellers.length === 0 && <p className="p-4 text-muted">Nothing waiting.</p>}
              {pendingSellers.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setSelectedSeller(a.id)}
                  className={`w-full p-4 text-left border-b border-line ${
                    seller?.id === a.id ? "bg-tint border-l-2 border-l-orange" : ""
                  }`}
                >
                  <p className="font-bold">{a.companyName}</p>
                  <p className="text-muted text-[13px]">{a.city}</p>
                  <p className="text-muted text-[13px]">{a.submittedAgo}</p>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0 p-4 lg:p-8">
          {tab === "listings" && listing && (
            <>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-[22px] lg:text-[28px] font-extrabold">{listing.title}</h1>
                  <p className="text-muted">
                    USD {formatUSD(listing.price)} · {getSeller(listing.sellerId).name}, {getSeller(listing.sellerId).city}
                  </p>
                </div>
                <span className="bg-status-yellow-bg text-status-yellow-text font-bold px-3 py-1.5 text-[13px] shrink-0">
                  Waiting for approval
                </span>
              </div>

              {listing._kind === "cars" && (
                <>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="font-extrabold">Photos</h2>
                    {listing.missingPhoto && (
                      <span className="text-status-red-text font-bold text-[13px]">7 of 8, one is missing</span>
                    )}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                    {CAR_PHOTOS.map((label) => {
                      const missing = listing.missingPhoto === label;
                      return (
                        <div
                          key={label}
                          className={`relative aspect-square bg-page overflow-hidden ${
                            missing ? "border-2 border-status-red-text" : ""
                          }`}
                        >
                          {missing ? (
                            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-status-red-bg p-2">
                              <span className="text-status-red-text text-2xl">📷</span>
                              <span className="text-status-red-text text-[12px] font-bold text-center">No {label.toLowerCase()} photo</span>
                            </div>
                          ) : (
                            <>
                              <ProductPhoto product={listing} sizes="(min-width: 1024px) 160px, 45vw" />
                              <span className="absolute bottom-0 inset-x-0 bg-ink/70 text-white text-[12px] font-bold text-center py-1.5">
                                {label}
                              </span>
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <div className="grid grid-cols-3 gap-4 border border-line mb-6">
                    <Spec label="Year" value={String(listing.year)} />
                    <Spec label="Mileage" value={`${listing.mileageKm.toLocaleString("en-US")} km`} />
                    <Spec label="Fuel" value={listing.fuel === "diesel" ? "Diesel" : "Petrol"} />
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-line">
                    <span>Accident</span>
                    <span className="font-bold text-status-green-text">✓ {listing.condition.accident}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-line mb-6">
                    <span>Known faults</span>
                    <span className="font-bold text-status-yellow-text">⚠ {listing.condition.knownFaults}</span>
                  </div>
                </>
              )}

              <h2 className="font-bold mb-3">If you reject it, the seller reads this reason</h2>
              <div className="flex flex-wrap gap-2 mb-3">
                {REASONS.map((r) => (
                  <button
                    key={r}
                    onClick={() => setReason(r)}
                    className={`h-11 px-4 font-bold border ${reason === r ? "bg-ink text-white border-ink" : "border-field"}`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Please add a photo of the part number."
                className="w-full border border-field p-3 text-base mb-4 h-20 outline-none"
              />
              <div className="flex gap-3">
                <button
                  onClick={() => adminRejectListing(listing.id, listing._kind, note || reason)}
                  className="h-12 px-6 border border-ink font-bold"
                >
                  Reject
                </button>
                <button
                  onClick={() => adminApproveListing(listing.id, listing._kind)}
                  className="h-12 px-6 bg-action text-white font-bold"
                >
                  Approve
                </button>
              </div>
            </>
          )}

          {tab === "sellers" && seller && (
            <>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-[22px] lg:text-[28px] font-extrabold">{seller.companyName}</h1>
                  <p className="text-muted">{seller.registrationNumber} · {seller.city}</p>
                </div>
                <span className="bg-status-yellow-bg text-status-yellow-text font-bold px-3 py-1.5 text-[13px] shrink-0">
                  Waiting for approval
                </span>
              </div>
              <div className="border border-line divide-y divide-line mb-6">
                <Row label="Address" value={seller.address} />
                <Row label="Contact" value={seller.contactName} />
                <Row label="Email" value={seller.email} />
                <Row label="Phone" value={seller.phone} />
              </div>
              <div className="flex gap-3">
                <button onClick={() => adminRejectSeller(seller.id, "Details do not match")} className="h-12 px-6 border border-ink font-bold">
                  Reject
                </button>
                <button onClick={() => adminApproveSeller(seller.id)} className="h-12 px-6 bg-action text-white font-bold">
                  Approve
                </button>
              </div>
            </>
          )}

          {((tab === "listings" && !listing) || (tab === "sellers" && !seller)) && (
            <p className="text-muted">Nothing is waiting for approval.</p>
          )}
        </div>
      </div>
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3">
      <p className="text-[13px] text-muted">{label}</p>
      <p className="font-bold">{value}</p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <span className="text-muted">{label}</span>
      <span className="font-bold">{value}</span>
    </div>
  );
}

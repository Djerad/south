"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Package } from "@phosphor-icons/react/dist/ssr";
import { Field } from "@/components/ui/Field";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { IconCamera, IconClose, IconCheck } from "@/components/icons/Icons";
import { useDemoStore, type ProductArrayKey } from "@/store/useDemoStore";
import { useHideBottomBar } from "@/store/useUiStore";
import { sellerCommission, formatUSD } from "@/lib/pricing";

const CATEGORIES: { id: ProductArrayKey; label: string; desc: string; photo: string | null; photos: number }[] = [
  { id: "cars", label: "Car", desc: "8 photos, condition report", photo: "/images/cars/hyundai-tucson-2021-grey-1.jpg", photos: 8 },
  { id: "parts", label: "Part", desc: "Part number, cars it fits", photo: "/images/parts/headlight-1.jpg", photos: 4 },
  { id: "cosmetics", label: "Cosmetic", desc: "Expiry date, minimum order", photo: "/images/cosmetics/cosrx-peptide-collagen-pad-1.webp", photos: 4 },
  { id: "otherProducts", label: "Other", desc: "Description, quantity", photo: null, photos: 3 },
];

const CAR_PHOTOS = ["Side", "Front corner", "Rear corner", "Wheel close-up", "Dashboard, mileage", "Engine", "Interior", "Known damage"];

export default function AddProductPage() {
  useHideBottomBar();
  const router = useRouter();
  const sellerAddProduct = useDemoStore((s) => s.sellerAddProduct);
  const [step, setStep] = useState(0);
  const [kind, setKind] = useState<ProductArrayKey>("cars");
  const [photosTaken, setPhotosTaken] = useState(0);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [done, setDone] = useState(false);

  const category = CATEGORIES.find((c) => c.id === kind)!;
  const priceNum = Number(price) || 0;
  const commission = sellerCommission(priceNum);

  if (done) {
    return (
      <div className="max-w-[480px] mx-auto px-4 py-16 text-center">
        <span className="w-16 h-16 bg-status-green-text text-white flex items-center justify-center mx-auto mb-6">
          <IconCheck className="w-8 h-8" />
        </span>
        <h1 className="text-[22px] font-extrabold mb-2">Sent for approval</h1>
        <p className="text-muted mb-8">SAFE TRADING checks it before it goes online.</p>
        <Button href="/seller/listings" fullWidth>Go to listings</Button>
      </div>
    );
  }

  const submit = () => {
    const common = {
      title: title || "New listing",
      price: priceNum,
      sellerId: "demo-motors",
      photoCount: category.photos,
      photos: category.photo ? [category.photo] : [],
      verified: true,
      unitsPerBox: 10,
      minQty: 1,
      description: "",
    };
    if (kind === "cars") {
      sellerAddProduct("cars", {
        ...common,
        kind: "car",
        category: "cars",
        itemCode: "ST-NEW",
        year: 2021,
        make: "Hyundai",
        model: title || "Model",
        engine: "2.0",
        steering: "Left",
        fuel: "petrol",
        mileageKm: 10000,
        transmission: "automatic",
        body: "sedan",
        colour: "white",
        condition: { accident: "None reported", floodDamage: "No", taxiOrRentalUse: "No", odometer: "Matches the records", knownFaults: "None" },
      });
    } else if (kind === "parts") {
      sellerAddProduct("parts", { ...common, kind: "part", category: "parts", sku: "DEMO-NEW", fitsCars: [] });
    } else if (kind === "cosmetics") {
      sellerAddProduct("cosmetics", { ...common, kind: "cosmetic", category: "cosmetics", size: "", tiers: [{ minQty: 100, price: priceNum }] });
    } else {
      sellerAddProduct("otherProducts", { ...common, kind: "other", category: "other", size: "", tiers: [{ minQty: 1, price: priceNum }] });
    }
    setDone(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between h-14 px-4 border-b border-line lg:hidden">
        <h1 className="text-lg font-bold">Add a product</h1>
        <button onClick={() => router.push("/seller/listings")} aria-label="Close">
          <IconClose className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-[640px] mx-auto px-4 lg:px-0 py-6">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold">{["Category", "Photos", "Details", "Price"][step]}</span>
            <span className="text-muted text-[13px]">Step {step + 1} of 4</span>
          </div>
          <div className="flex gap-1">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={`flex-1 h-1 ${i <= step ? "bg-orange" : "bg-line"}`} />
            ))}
          </div>
        </div>

        {step === 0 && (
          <>
            <h2 className="text-[22px] font-extrabold mb-1">What do you want to sell?</h2>
            <p className="text-muted mb-5">The next steps change with your choice.</p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setKind(c.id)}
                  className={`border p-4 text-left ${kind === c.id ? "border-ink" : "border-line"}`}
                >
                  <div className="relative h-16 mb-2 bg-page overflow-hidden flex items-center justify-center">
                    {c.photo ? (
                      <Image src={c.photo} alt="" fill sizes="160px" className="object-cover" />
                    ) : (
                      <Package size={28} className="text-muted" />
                    )}
                  </div>
                  <p className="font-bold">{c.label}</p>
                  <p className="text-muted text-[13px]">{c.desc}</p>
                </button>
              ))}
            </div>
            <Button fullWidth onClick={() => setStep(1)}>Continue to photos</Button>
          </>
        )}

        {step === 1 && (
          <>
            <h2 className="text-[22px] font-extrabold mb-1">
              Take these {kind === "cars" ? 8 : category.photos} photos
            </h2>
            <p className="text-muted mb-5">Same place, empty background, daylight.</p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {(kind === "cars" ? CAR_PHOTOS : CAR_PHOTOS.slice(0, category.photos)).map((label, i) => (
                <button
                  key={label}
                  onClick={() => setPhotosTaken((n) => Math.max(n, i + 1))}
                  className={`border p-4 flex flex-col items-center justify-center gap-2 h-28 ${
                    i < photosTaken ? "border-line" : "border-dashed border-field"
                  }`}
                >
                  <IconCamera className="w-6 h-6 text-ink" />
                  <span className={`text-[13px] font-bold ${i < photosTaken ? "text-status-green-text" : "text-ink"}`}>
                    {i < photosTaken ? `✓ ${label}` : label}
                  </span>
                </button>
              ))}
            </div>
            <Button fullWidth onClick={() => setStep(2)}>
              {photosTaken >= category.photos ? "Continue to details" : "Take next photo"}
            </Button>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="text-[22px] font-extrabold mb-5">Details</h2>
            <Field label="Title" value={title} onChange={(e) => setTitle(e.target.value)} containerClassName="mb-4" />
            {kind === "cars" && (
              <div className="grid grid-cols-2 gap-4 mb-4">
                <Select label="Make" defaultValue="Hyundai"><option>Hyundai</option><option>Kia</option></Select>
                <Select label="Year" defaultValue="2021">{[2018, 2019, 2020, 2021, 2022].map((y) => <option key={y}>{y}</option>)}</Select>
              </div>
            )}
            <Button fullWidth onClick={() => setStep(3)}>Continue to price</Button>
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="text-[22px] font-extrabold mb-5">Price</h2>
            <Field
              label="Your price"
              prefix="USD"
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              containerClassName="mb-4"
            />
            <div className="bg-ink text-white px-4 py-4 mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/70">Commission, 5%</span>
                <span className="font-bold">− USD {formatUSD(commission)}</span>
              </div>
              <p className="text-white/70 text-[13px]">You receive</p>
              <p className="text-[26px] font-extrabold tabular-nums">USD {formatUSD(priceNum - commission)}</p>
            </div>
            <Button fullWidth onClick={submit}>Send for approval</Button>
            <p className="text-center text-[13px] text-muted mt-2">SAFE TRADING checks it before it goes online.</p>
          </>
        )}
      </div>
    </div>
  );
}

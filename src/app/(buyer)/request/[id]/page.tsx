"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { Field } from "@/components/ui/Field";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { ProductPhoto } from "@/components/media/ProductPhoto";
import { IconClose } from "@/components/icons/Icons";
import { useProduct } from "@/store/selectors";
import { useDemoStore } from "@/store/useDemoStore";
import { useHideBottomBar, useUiStore } from "@/store/useUiStore";
import { PORTS, getPort } from "@/data/ports";
import { formatUSD } from "@/lib/pricing";
import { productMinQty, totalToPort } from "@/data/products";
import { CURRENT_BUYER } from "@/data/buyer";

export default function RequestQuotationPage({ params }: { params: Promise<{ id: string }> }) {
  useHideBottomBar();
  const { id } = use(params);
  const product = useProduct(id);
  const router = useRouter();
  const globalPort = useDemoStore((s) => s.portId);
  const globalShipping = useDemoStore((s) => s.shippingMethod);
  const signedIn = useDemoStore((s) => s.signedIn);
  const submitQuoteRequest = useDemoStore((s) => s.submitQuoteRequest);
  const setDraftRequest = useUiStore((s) => s.setDraftRequest);
  const setLastQuoteId = useUiStore((s) => s.setLastQuoteId);

  const [portId, setPortId] = useState(globalPort);
  const [shippingMethod, setShippingMethod] = useState<"roro" | "container">(
    globalShipping === "container" ? "container" : "roro"
  );
  const [name, setName] = useState(CURRENT_BUYER.name);
  const [company, setCompany] = useState(CURRENT_BUYER.company);
  const [email, setEmail] = useState(CURRENT_BUYER.email);
  const [phone, setPhone] = useState("050 555 0142");
  const [message, setMessage] = useState("");
  const [phoneError, setPhoneError] = useState("");

  if (!product) return null;

  const qty = productMinQty(product);
  const total = totalToPort(product, portId, shippingMethod, qty);
  const port = getPort(portId);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim().startsWith("+")) {
      setPhoneError("Add the country code, for example +971");
      return;
    }

    if (signedIn) {
      const quoteId = submitQuoteRequest({
        productId: product.id,
        quantity: qty,
        portId,
        shippingMethod,
        buyer: { name, company, email, phone, city: "Dubai", country: "UAE" },
        message: message || undefined,
      });
      setLastQuoteId(quoteId);
      router.push("/request/sent");
      return;
    }

    setDraftRequest({
      productId: product.id,
      quantity: qty,
      portId,
      shippingMethod,
      name,
      company,
      email,
      phone,
      message,
    });
    router.push("/account/create");
  };

  return (
    <div>
      <div className="flex items-center justify-between h-14 px-4 border-b border-line">
        <h1 className="text-lg font-bold">Request a quotation</h1>
        <button onClick={() => router.push(`/p/${product.id}`)} aria-label="Close">
          <IconClose className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-[1000px] mx-auto px-4 lg:px-6 py-6 lg:grid lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10 items-start">
        <form onSubmit={submit} className="space-y-6 pb-28 lg:pb-0">
          <div className="flex items-center gap-3 bg-page p-3 lg:hidden">
            <div className="relative w-16 h-16 overflow-hidden"><ProductPhoto product={product} sizes="64px" /></div>
            <div>
              <p className="font-bold text-ink">{product.title}</p>
              <p className="text-[13px] text-muted">
                Estimated total <span className="font-bold text-ink">USD {formatUSD(total.total)}</span>
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-extrabold mb-3">Delivery</h2>
            <div className="grid grid-cols-2 gap-4">
              <Select label="Country" value={port.country} onChange={() => {}}>
                <option>{port.country}</option>
              </Select>
              <Select label="Port" value={portId} onChange={(e) => setPortId(e.target.value)}>
                {PORTS.map((p) => (
                  <option key={p.id} value={p.id}>{p.city}</option>
                ))}
              </Select>
            </div>
            {product.kind === "car" && (
              <div className="mt-4">
                <p className="font-bold text-[15px] mb-1.5">Shipping</p>
                <div className="flex border border-ink">
                  <button
                    type="button"
                    onClick={() => setShippingMethod("roro")}
                    className={`flex-1 h-12 font-bold ${shippingMethod === "roro" ? "bg-ink text-white" : "bg-white text-ink"}`}
                  >
                    RoRo ship
                  </button>
                  <button
                    type="button"
                    onClick={() => setShippingMethod("container")}
                    className={`flex-1 h-12 font-bold border-l border-ink ${shippingMethod === "container" ? "bg-ink text-white" : "bg-white text-ink"}`}
                  >
                    Container
                  </button>
                </div>
              </div>
            )}
          </div>

          <div>
            <h2 className="text-lg font-extrabold mb-3">Your details</h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <Field label="Name" value={name} onChange={(e) => setName(e.target.value)} />
              <Field label="Company" optional value={company} onChange={(e) => setCompany(e.target.value)} />
            </div>
            <Field
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              containerClassName="mb-4"
            />
            <Field
              label="Phone"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (phoneError) setPhoneError("");
              }}
              error={phoneError}
              containerClassName="mb-4"
            />
            <Field
              label="Message"
              optional
              placeholder="For example: more photos of the door"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <Button type="submit" fullWidth className="hidden lg:flex">
            Send request
          </Button>
          <p className="text-center text-[13px] text-muted hidden lg:block">No payment now. You approve the price first.</p>

          <div className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-line px-4 py-3 pb-[calc(env(safe-area-inset-bottom)+12px)]">
            <Button type="submit" fullWidth>
              Send request
            </Button>
            <p className="text-center text-[13px] text-muted mt-2">No payment now. You approve the price first.</p>
          </div>
        </form>

        <aside className="hidden lg:block sticky top-6 border border-line p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="relative w-16 h-16 bg-page overflow-hidden"><ProductPhoto product={product} sizes="64px" /></div>
            <div>
              <p className="font-bold text-ink">{product.title}</p>
              <p className="text-[13px] text-muted">
                Estimated total <span className="font-bold text-ink">USD {formatUSD(total.total)}</span>
              </p>
            </div>
          </div>
          <div className="text-[13px] text-muted">
            The seller confirms availability, then SAFE TRADING sends the full quotation for your approval.
          </div>
        </aside>
      </div>
    </div>
  );
}

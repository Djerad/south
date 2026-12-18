import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Select } from "@/components/ui/Select";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { StepDots, StepBar } from "@/components/ui/StepProgress";
import { ProductCard } from "@/components/product/ProductCard";
import { CARS } from "@/data/cars";

const COLOURS = [
  { name: "Orange", hint: "Lines, icons, hero", cls: "bg-orange" },
  { name: "Deep orange", hint: "Main buttons, links", cls: "bg-action" },
  { name: "Pressed", hint: "Hover and press", cls: "bg-pressed" },
  { name: "Tint", hint: "Price to port", cls: "bg-tint" },
  { name: "Ink", hint: "Text, sidebar", cls: "bg-ink" },
  { name: "Grey text", hint: "Specs, dates", cls: "bg-muted" },
  { name: "Page grey", hint: "Photo background", cls: "bg-page border border-line" },
  { name: "Trust blue", hint: "Verified only", cls: "bg-trust" },
];

const STATUSES = [
  "Draft",
  "Waiting for payment",
  "Quotation sent",
  "Shipped",
  "Available",
  "Rejected",
];

export default function KitPage() {
  const car = CARS[1];
  return (
    <div className="max-w-[1120px] mx-auto px-6 py-10 space-y-12">
      <section>
        <h1 className="text-[28px] font-extrabold mb-6">Colours</h1>
        <div className="grid grid-cols-4 lg:grid-cols-8 gap-4">
          {COLOURS.map((c) => (
            <div key={c.name}>
              <div className={`h-20 mb-2 ${c.cls}`} />
              <p className="font-bold text-[15px]">{c.name}</p>
              <p className="text-muted text-[13px]">{c.hint}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid lg:grid-cols-3 gap-10">
        <section>
          <h2 className="text-[22px] font-extrabold mb-4">Buttons and fields</h2>
          <div className="space-y-3 mb-6">
            <Button>Request quotation</Button>
            <Button variant="secondary">Ask a question</Button>
            <Button variant="dark">Pressed</Button>
            <Button disabled>Not available</Button>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <Select label="Port" defaultValue="Jebel Ali"><option>Jebel Ali</option></Select>
            <Field label="Name, selected" defaultValue="Omar" />
          </div>
          <Field label="Phone" defaultValue="050 555 0142" error="Add the country code, for example +971" />
        </section>

        <section>
          <h2 className="text-[22px] font-extrabold mb-4">Statuses</h2>
          <div className="flex flex-col gap-3">
            {STATUSES.map((s) => (
              <StatusLabel key={s} status={s} className="w-fit" />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-[22px] font-extrabold mb-4">Product card</h2>
          <ProductCard product={car} />
        </section>
      </div>

      <section>
        <h2 className="text-[22px] font-extrabold mb-6">Progress line</h2>
        <div className="hidden lg:block">
          <StepDots currentIndex={3} />
        </div>
        <div className="lg:hidden">
          <StepBar currentIndex={3} label="Paid" />
        </div>
      </section>
    </div>
  );
}

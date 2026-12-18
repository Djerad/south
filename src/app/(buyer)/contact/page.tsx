"use client";

import { useState } from "react";
import { Field } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { IconCheck } from "@/components/icons/Icons";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="max-w-[480px] mx-auto px-4 py-16 text-center">
        <span className="w-16 h-16 bg-status-green-text text-white flex items-center justify-center mx-auto mb-6">
          <IconCheck className="w-8 h-8" />
        </span>
        <h1 className="text-[22px] font-extrabold mb-2">Message sent</h1>
        <p className="text-muted">Our team in Incheon will get back to you within one business day.</p>
      </div>
    );
  }

  return (
    <div className="max-w-[560px] mx-auto px-4 lg:px-6 py-8 lg:py-12">
      <h1 className="text-[22px] lg:text-[28px] font-extrabold text-ink mb-2">Contact</h1>
      <p className="text-muted mb-6">Can&apos;t find a product, or have a question? Tell us what you need.</p>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <Field label="Name" required />
        <Field label="Email" type="email" required />
        <div>
          <label className="block text-[15px] font-bold text-ink mb-1.5">Message</label>
          <textarea required className="w-full h-32 border border-field p-3 text-base outline-none" />
        </div>
        <Button type="submit" fullWidth>Send message</Button>
      </form>
    </div>
  );
}

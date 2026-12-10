"use client";

import Image from "next/image";
import { useState } from "react";
import { Factory, FlaskConical, Globe, Handshake, Leaf, Package } from "@/components/ui/icons";
import { EnquiryForm, INQUIRY_TYPES } from "@/components/sections/EnquiryForm";

const TOPICS = [
  { icon: Leaf, label: INQUIRY_TYPES[0] },
  { icon: Handshake, label: INQUIRY_TYPES[1] },
  { icon: Globe, label: INQUIRY_TYPES[2] },
  { icon: FlaskConical, label: INQUIRY_TYPES[3] },
  { icon: Package, label: INQUIRY_TYPES[4] },
  { icon: Factory, label: INQUIRY_TYPES[5] },
];

export function ContactHero() {
  const [selectedType, setSelectedType] = useState<string>("");

  return (
    <section className="relative isolate overflow-hidden border-b border-line bg-brand-50 text-ink">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-contact.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-10"
        />
      </div>

      <div className="container-page relative grid items-start gap-10 py-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-16">
        <div className="relative animate-fade-up">

          <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-brand-600">Contact Us</p>
          <h1 className="mt-2.5 text-[36px] font-semibold leading-[1.1] sm:text-[42px] lg:text-[46px]">
            Let’s Connect
          </h1>
          <p className="mt-4 max-w-[440px] text-[15px] leading-[1.65] text-ink">
            We welcome enquiries from fertilizer distributors, dealers, agricultural companies, importers, institutional buyers and business partners interested in our products and manufacturing capabilities.
          </p>

          <p className="mt-7 text-[12px] font-medium uppercase tracking-wider text-ink">
            Business Enquiries
          </p>
          <ul className="mt-3 grid max-w-[520px] grid-cols-2 gap-3 animate-fade-up-2">
            {TOPICS.map(({ icon: Icon, label }) => {
              const active = selectedType === label;
              return (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedType(label);
                      document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                    }}
                    aria-pressed={active}
                    className={`flex min-h-[52px] w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-[13px] font-medium leading-tight transition-colors ${
                      active
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-line bg-white text-ink hover:border-brand-600"
                    }`}
                  >
                    <Icon aria-hidden play={active} className={`size-4 shrink-0 ${active ? "text-white" : "text-brand-600"}`} strokeWidth={1.6} />
                    <span>{label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div id="enquiry" className="scroll-mt-28 animate-fade-up-delay">
          <EnquiryForm selectedType={selectedType} onTypeChange={setSelectedType} />
        </div>
      </div>
    </section>
  );
}


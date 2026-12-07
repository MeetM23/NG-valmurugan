import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ShapeOrbitalRings, ShapeArchGateway, ShapeDualQuadrant } from "@/components/ui/ShapesGallery";

export const metadata: Metadata = {
  title: "Domestic & International Business",
  description:
    "Velmurugan Fertilizer Company Firm serves agricultural markets in India and abroad with fertilizer, specialty nutrient and biostimulant products.",
};

const DOMESTIC = [
  "Fertilizer and specialty nutrient products.",
  "Liquid fertilizer products.",
  "Biostimulant products.",
  "Dealer and distributor business opportunities.",
  "Institutional and bulk supply.",
  "Customized products based on market requirements.",
];

const INTERNATIONAL = [
  "Liquid Fertilizers.",
  "Specialty Nutrient Formulations.",
  "Biostimulant Products.",
  "Customized Agricultural Formulations.",
  "Customer-Specific Product Development.",
];

const OPPORTUNITIES = [
  "Distribution and dealership opportunities.",
  "Institutional and bulk supply.",
  "Customized fertilizer formulations.",
  "Specialty nutrient and biostimulant products.",
  "Customer-specific product development.",
  "Private label manufacturing.",
  "Contract manufacturing.",
];

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="stagger-grid mt-5 grid gap-2.5 sm:grid-cols-2">
      {items.map((i) => (
        <li key={i} className="card-soft flex items-start gap-3 p-4 text-[14px] leading-snug text-ink">
          <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-brand-600" strokeWidth={1.6} />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export default function InternationalBusinessPage() {
  return (
    <>
      <PageHero
        crumb="Domestic & International Business"
        title="Domestic & International Business"
        subtitle="Serving Agricultural Markets in India and Abroad"
        description="Building on more than five decades of fertilizer industry experience, we serve agricultural markets through our product portfolio, manufacturing capabilities, distribution network and customer-focused business approach."
        cta={{ label: "Domestic Business", href: "#domestic" }}
        image={{
          src: "/images/world-map.jpg",
          alt: "World shipping and export connectivity map",
          position: "center",
        }}
      />

      {/* Intro + Domestic */}
      <section id="domestic" className="section-padding bg-white">
        <Reveal>
          <div className="container-page grid items-start gap-10 lg:grid-cols-2">
          <div>
            <p className="text-[15px] leading-[1.7] text-muted">
              Velmurugan Fertilizer Company Firm builds on more than five decades of fertilizer industry experience,
              serving agricultural markets through its product portfolio, manufacturing capabilities, distribution
              network and customer-focused business approach.
            </p>
            <p className="mt-3 text-[15px] leading-[1.7] text-muted">
              We aim to strengthen our presence across India while expanding our business opportunities in
              international markets.
            </p>

            <h2 className="mt-8 text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
              Domestic Business – India
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-muted">
              We serve the Indian fertilizer and agricultural input markets through our product offerings, dealer and
              distributor relationships, institutional business opportunities and customer requirements. Our domestic
              business focus includes:
            </p>
            <CheckList items={DOMESTIC} />
            <p className="mt-5 text-[15px] leading-[1.7] text-muted">
              We continue to explore opportunities to expand our market reach across India and develop long-term
              relationships with dealers, distributors, agricultural companies and institutional customers.
            </p>
          </div>

          <div className="relative">
            <ShapeOrbitalRings className="absolute -bottom-10 -right-10 -z-10 text-brand-600/[0.20]" size={280} />
            <ShapeArchGateway className="absolute -left-6 -top-6 -z-10 hidden text-brand-600/[0.16] sm:block" size={150} />
            <div className="relative z-10 aspect-[16/10] overflow-hidden rounded-md border border-line shadow-sm">
              <Image
                src="/images/hand-plant.jpg"
                alt="Hands holding a young plant"
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
        </Reveal>
      </section>

      {/* International */}
      <section id="international" className="relative isolate overflow-hidden section-padding border-t border-line bg-brand-50/40">
        <ShapeDualQuadrant className="absolute right-4 top-2 -z-10 hidden text-brand-600/[0.12] lg:block" size={280} />
        <Reveal>
          <div className="container-page max-w-[960px]">
          <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
            International Business – Global Markets
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-muted">
            We are developing our international business by offering fertilizer, specialty nutrient and biostimulant
            products to overseas customers. Our international product portfolio includes:
          </p>
          <CheckList items={INTERNATIONAL} />
          <p className="mt-6 text-[15px] leading-[1.7] text-muted">
            Our international business and export activities are supported through our associate export partner,{" "}
            <strong className="font-semibold text-ink">RTV Exports Pvt Ltd</strong>.
          </p>
        </div>
        </Reveal>
      </section>

      {/* Sourcing & Packaging */}
      <section id="sourcing" className="section-padding border-t border-line bg-white">
        <Reveal>
          <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-[24px] font-semibold leading-tight text-brand-800 sm:text-[28px]">
              Product Sourcing &amp; Manufacturing
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-muted">
              We source selected raw materials, intermediates and semi-finished materials from reliable suppliers in
              India and international markets, as required.
            </p>
            <p className="mt-3 text-[15px] leading-[1.7] text-muted">
              These materials undergo further processing, formulation, blending and other manufacturing operations to
              develop finished products according to product specifications and customer requirements.
            </p>
          </div>
          <div>
            <h2 className="text-[24px] font-semibold leading-tight text-brand-800 sm:text-[28px]">
              Packaging &amp; Supply Solutions
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-muted">
              We work towards meeting customer requirements for packaging, packing sizes, labeling and supply
              arrangements, subject to product nature, destination market regulations and order requirements.
            </p>
          </div>
        </div>
        </Reveal>
      </section>

      {/* Opportunities */}
      <section id="opportunities" className="relative isolate overflow-hidden section-padding border-t border-line bg-brand-50/40">
        <Reveal>
          <div className="container-page max-w-[960px]">
          <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
            Business &amp; Manufacturing Opportunities
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-muted">We welcome enquiries for:</p>
          <CheckList items={OPPORTUNITIES} />
          <div className="mt-7">
            <Button href="/contact#enquiry">Send an Enquiry</Button>
          </div>
        </div>
        </Reveal>
      </section>

      <CtaBand
        title="Building Long-Term Business Partnerships"
        text="We welcome enquiries from dealers, distributors, agricultural companies, institutional buyers, importers and business partners in India and overseas. Our objective is to build lasting business relationships through manufacturing experience, product development, flexible sourcing and customer-focused service."
        primary={{ label: "Send an Enquiry", href: "/contact#enquiry" }}
        image="/images/market-africa.jpg"
      />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  FileText,
  Globe,
} from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/Button";
import { CertMark, type CertKind } from "@/components/ui/CertMark";
import { ShapeOrbitalRings, ShapeArchGateway, ShapeDualQuadrant, ShapeSquircleWindow } from "@/components/ui/ShapesGallery";

export const metadata: Metadata = {
  title: "International Business",
  description:
    "Velmurugan Fertiliser Company supplies high-quality fertilisers and specialty nutrients to importers, distributors and agribusiness partners worldwide.",
};

const MARKETS = [
  { name: "Asia", places: "Sri Lanka · Bangladesh · Nepal · Myanmar" },
  { name: "Africa", places: "Kenya · Tanzania · Uganda · South Africa" },
  { name: "Middle East", places: "UAE · Saudi Arabia · Qatar · Oman" },
  { name: "Europe", places: "Selected European agricultural markets" },
  { name: "Americas", places: "Latin America · Caribbean markets" },
  { name: "Other Regions", places: "Expanding supply to emerging corridors" },
];

const CERTS: { kind: CertKind | "docs"; label: string }[] = [
  { kind: "iso", label: "ISO 9001:2015" },
  { kind: "fco", label: "FCO Compliant" },
  { kind: "reach", label: "REACH Compliant" },
  { kind: "docs", label: "Customised Documentation" },
];

export default function InternationalBusinessPage() {
  return (
    <>
      <PageHero
        crumb="International Business"
        title="International Business"
        subtitle="Global Supply & Partnerships"
        description="Delivering certified granulated, water-soluble, and specialty fertilizers to importers, distributors, and agribusiness partners worldwide."
        cta={{ label: "View Export Markets", href: "#markets" }}
        image={{
          src: "/images/world-map.jpg",
          alt: "World shipping and export connectivity map",
          position: "center",
        }}
      />

      {/* Global Supply Capabilities */}
      <section id="capabilities" className="section-padding bg-white">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
              Global Supply Capabilities
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-muted">
              We supply international agricultural markets with customized nutrient formulations, secure export packaging, and complete compliance documentation.
            </p>
            <div className="mt-6">
              <Button href="/contact#enquiry">Partner with Us</Button>
            </div>
          </div>

          <div className="relative">
            {/* Shapes Gallery orbital and gateway pair framing product photography */}
            <ShapeOrbitalRings className="absolute -bottom-10 -right-10 -z-10 text-brand-600/[0.20]" size={280} />
            <ShapeArchGateway className="absolute -left-6 -top-6 -z-10 hidden text-brand-600/[0.16] sm:block" size={150} />
            <div className="relative z-10 aspect-[16/10] overflow-hidden rounded-md border border-line shadow-sm">
              <Image
                src="/images/prod-hand-granules.jpg"
                alt="High quality fertilizer granules engineered for international supply"
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Export Markets */}
      <section id="markets" className="relative isolate overflow-hidden section-padding border-t border-line bg-brand-50/40">
        <ShapeDualQuadrant className="absolute right-4 top-2 -z-10 hidden text-brand-600/[0.12] lg:block" size={280} />
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
                Key Export Regions
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Active supply corridors across Asia, the Middle East, Africa, Europe, and the Americas.
              </p>
            </div>
            <Button href="/contact#enquiry" variant="outline" size="sm" className="shrink-0">
              Export Enquiry
            </Button>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {MARKETS.map((m) => (
              <li key={m.name} className="card-soft p-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-8 items-center justify-center rounded-md bg-brand-50 text-brand-700">
                      <Globe aria-hidden="true" className="size-4" strokeWidth={1.6} />
                    </span>
                    <h3 className="text-[16px] font-semibold text-ink">{m.name}</h3>
                  </div>
                  <Link
                    href="/contact#enquiry"
                    aria-label={`Enquire about ${m.name}`}
                    className="flex size-7 shrink-0 items-center justify-center rounded-full border border-brand-600 text-brand-600 transition-colors hover:bg-brand-600 hover:text-white"
                  >
                    <ArrowRight aria-hidden="true" className="size-3.5" />
                  </Link>
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">{m.places}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Compliance & Documentation */}
      <section id="compliance" className="relative isolate overflow-hidden section-padding border-t border-line bg-white">
        <ShapeSquircleWindow className="absolute right-8 top-4 -z-10 hidden text-brand-600/[0.14] sm:block" size={200} />
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
                Compliance &amp; Export Documentation
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Every consignment is accompanied by verified documentation including COA, TDS, SDS, and country-specific certificates.
              </p>
            </div>
            <Button href="/downloads" variant="outline" size="sm" className="shrink-0">
              View Certificates
            </Button>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {CERTS.map((c) => (
              <li key={c.label} className="card-soft flex flex-col items-center p-6 text-center">
                <div className="flex h-11 items-center">
                  {c.kind === "docs" ? (
                    <FileText aria-hidden="true" className="size-8 text-brand-600" strokeWidth={1.5} />
                  ) : (
                    <CertMark kind={c.kind} />
                  )}
                </div>
                <p className="mt-3 text-[13.5px] font-semibold text-ink">{c.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Let’s Build Stronger Global Partnerships"
        text="Partner with Velmurugan Fertiliser Company for reliable international trade, certified quality, and dedicated export support."
        primary={{ label: "Enquire for Export Opportunities", href: "/contact#enquiry" }}
        image="/images/market-africa.jpg"
      />
    </>
  );
}

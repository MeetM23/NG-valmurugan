import type { Metadata } from "next";
import {
  FileText,
  FlaskConical,
  Microscope,
  Package,
  ShieldCheck,
  Truck,
  Leaf,
} from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/Button";
import { CertMark, type CertKind } from "@/components/ui/CertMark";
import { ShapeOrbitalRings, ShapeLabCompass, ShapeCrystalOctagon } from "@/components/ui/ShapesGallery";

export const metadata: Metadata = {
  title: "Quality & Certification",
  description:
    "Stringent quality control, certified testing facilities and international standards behind every Velmurugan fertiliser product.",
};

const QUALITY_STEPS = [
  { icon: Leaf, label: "Raw Material Inspection", note: "Incoming purity & moisture assays" },
  { icon: FlaskConical, label: "In-Process Monitoring", note: "Continuous reaction control" },
  { icon: Microscope, label: "Analytical Testing", note: "Batch-level nutrient assay" },
  { icon: Package, label: "Product Approval", note: "Specification release sign-off" },
  { icon: Truck, label: "Protected Dispatch", note: "Secure packing & transport" },
];

const CERTIFICATIONS: { kind?: CertKind; title: string; sub: string }[] = [
  { kind: "iso", title: "ISO 9001:2015", sub: "Quality Management System" },
  { kind: "fco", title: "FCO Compliant", sub: "Government of India Order" },
  { kind: "reach", title: "REACH Compliant", sub: "EU Chemical Safety Standards" },
];

const CERTIFIED_SCOPE = [
  "Granulated NPK Fertilizers",
  "PROM (Phosphate Rich Organic Manure)",
  "CMS Soil Conditioner",
  "Potash Derived from Molasses (PDM)",
  "Water-Soluble Fertilizers",
];

const LAB_CAPABILITIES = [
  {
    icon: ShieldCheck,
    title: "Raw Material Assay",
    text: "Purity and moisture verification on all incoming raw chemicals before processing.",
  },
  {
    icon: FlaskConical,
    title: "Reaction Monitoring",
    text: "Continuous parameter verification of pH, density, and solubility at each production stage.",
  },
  {
    icon: Microscope,
    title: "Nutrient Quantification",
    text: "Precise assay of N, P, K, and secondary nutrients using calibrated analytical instruments.",
  },
  {
    icon: FileText,
    title: "Technical Documentation",
    text: "Issuance of Certificate of Analysis (COA), TDS, and SDS for domestic and export consignments.",
  },
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        crumb="Quality"
        title="Quality & Certification"
        subtitle="Standardized Process Controls"
        description="From raw material qualification to final packaging, we apply certified quality management systems to ensure compliance with global agronomic standards."
        cta={{ label: "View Certifications", href: "#certifications" }}
        image={{
          src: "/images/hero-plant-quality.jpg",
          alt: "Quality control technician analysing samples in laboratory",
          position: "center 40%",
        }}
      />

      {/* Quality Process Progression */}
      <section id="process" className="relative isolate overflow-hidden section-padding bg-white">
        <ShapeOrbitalRings className="absolute right-4 top-4 -z-10 text-brand-600/[0.14]" size={270} />
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
                Quality at Every Stage
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Our multi-point quality assurance protocol enforces rigorous specification checks across each production phase.
              </p>
            </div>
            <Button href="/manufacturing#process" variant="outline" size="sm" className="shrink-0">
              Manufacturing Process
            </Button>
          </div>

          <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {QUALITY_STEPS.map(({ icon: Icon, label, note }, i) => (
              <li key={label} className="card-soft flex flex-col items-start p-5">
                <span className="flex size-10 items-center justify-center rounded-md bg-brand-50 text-brand-600">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.5} />
                </span>
                <p className="mt-3 text-[14.5px] font-semibold text-ink">
                  <span className="mr-1 text-brand-600">{i + 1}.</span>
                  {label}
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Certifications and Certified Scope List */}
      <section id="certifications" className="relative isolate overflow-hidden section-padding border-t border-line bg-brand-50/40">
        <ShapeLabCompass className="absolute right-10 top-6 -z-10 hidden text-brand-600/[0.16] sm:block" size={260} />
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
                Standards &amp; Certified Scope
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Our facilities operate under recognized certifications with full traceability across approved product lines.
              </p>
            </div>
            <Button href="/downloads" variant="outline" size="sm" className="shrink-0">
              Download Certificates
            </Button>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {CERTIFICATIONS.map((c) => (
                <div key={c.title} className="card-soft flex flex-col items-center justify-center p-6 text-center">
                  <div className="flex h-12 items-center justify-center">
                    {c.kind && <CertMark kind={c.kind} />}
                  </div>
                  <h3 className="mt-3 text-[15px] font-semibold text-ink">{c.title}</h3>
                  <p className="mt-1 text-[12px] text-muted">{c.sub}</p>
                </div>
              ))}
            </div>

            <div className="rounded-md border border-line bg-white p-6 shadow-sm">
              <h3 className="text-[16px] font-semibold text-brand-800">
                ISO 9001:2015 Certified Scope
              </h3>
              <p className="mt-1 text-[13px] text-muted">
                Quality Management System certified for the following product categories:
              </p>
              <ul className="mt-4 space-y-2.5">
                {CERTIFIED_SCOPE.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[14px] font-medium text-ink">
                    <span aria-hidden="true" className="size-2 rounded-full bg-brand-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Laboratory & Testing Capabilities */}
      <section id="laboratory" className="relative isolate overflow-hidden section-padding border-t border-line bg-white">
        <ShapeCrystalOctagon className="absolute -left-8 -bottom-8 -z-10 hidden text-brand-600/[0.15] md:block" size={240} />
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
                Analytical Laboratory Capabilities
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                In-house testing facility equipped with precision analytical instruments operated by qualified chemists.
              </p>
            </div>
            <Button href="/contact#enquiry" size="sm" className="shrink-0">
              Request Sample Analysis
            </Button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LAB_CAPABILITIES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card-soft flex flex-col p-5">
                <span className="flex size-10 items-center justify-center rounded-md bg-brand-50 text-brand-600">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.5} />
                </span>
                <h3 className="mt-3 text-[15px] font-semibold text-ink">{title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Quality Nutrition for Global Agriculture"
        text="Experience consistent nutrient purity, batch reliability, and complete regulatory compliance."
        primary={{ label: "Partner with Us", href: "/contact#enquiry" }}
        image="/images/cta-field-quality.jpg"
      />
    </>
  );
}

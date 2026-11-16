import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { DownloadsGrid } from "@/components/sections/DownloadsGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { ShapeSquircleWindow, ShapePortalFrame } from "@/components/ui/ShapesGallery";
import { DOWNLOADS } from "@/constants/site";

export const metadata: Metadata = {
  title: "Downloads",
  description:
    "Company profile, product catalogue, technical documents, certifications and export documentation.",
};

export default function DownloadsPage() {
  return (
    <>
      <PageHero
        crumb="Downloads"
        title="Downloads"
        subtitle="Technical Resources & Documentation"
        description="Access our company profile, product information brochures, technical data sheets, and regulatory compliance documents."
        cta={{ label: "Browse Documents", href: "#documents" }}
        image={{
          src: "/images/research-hand.jpg",
          alt: "Agricultural scientist hands holding young seedling",
          position: "center",
        }}
      />

      <section id="documents" className="relative isolate overflow-hidden section-padding bg-white">
        <ShapeSquircleWindow className="absolute right-8 top-6 -z-10 hidden text-brand-600/[0.16] sm:block" size={260} />
        <ShapePortalFrame className="absolute -left-8 -bottom-8 -z-10 text-brand-600/[0.12]" size={220} />
        <div className="container-page">
          <div className="mb-8 max-w-[680px]">
            <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
              Document Library
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              Download official company profiles, safety data sheets, and product catalogues.
            </p>
          </div>
          <DownloadsGrid docs={DOWNLOADS} />
        </div>
      </section>

      <CtaBand
        title="Need a Specific Document?"
        text="Contact our technical team for custom Certificate of Analysis (COA), TDS, SDS, or specialized regulatory paperwork."
        primary={{ label: "Contact Us", href: "/contact#enquiry" }}
        image="/images/market-me.jpg"
      />
    </>
  );
}

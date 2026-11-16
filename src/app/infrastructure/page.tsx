import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { DownloadsGrid } from "@/components/sections/DownloadsGrid";
import { Button } from "@/components/ui/Button";
import { ShapeLabCompass, ShapeArchGateway, ShapePortalFrame, ShapeCrystalOctagon } from "@/components/ui/ShapesGallery";
import { DOWNLOADS } from "@/constants/site";

export const metadata: Metadata = {
  title: "Infrastructure & Process Facilities",
  description:
    "Manufacturing infrastructure, analytical testing facilities, process utilities, and downloadable resources at Velmurugan Fertiliser Company.",
};

const INFRA_GRID = [
  {
    src: "/images/eq-utility.jpg",
    alt: "Industrial utility systems and steam boilers",
    caption: "Process Utility Systems",
  },
  {
    src: "/images/eq-control.jpg",
    alt: "Centralized industrial process control panels",
    caption: "Automated Process Controls",
  },
  {
    src: "/images/eq-lab.jpg",
    alt: "Analytical laboratory and testing instruments",
    caption: "Analytical Testing Laboratory",
  },
];

const PROCESS_LIST = [
  "1. Reaction",
  "2. Filtration",
  "3. Drying",
  "4. Formulation",
  "5. Storage",
  "6. Utilities",
];

export default function InfrastructurePage() {
  return (
    <>
      <PageHero
        crumb="Infrastructure"
        title="Infrastructure & Facilities"
        subtitle="Built for Scalable Manufacturing"
        description="Our manufacturing complex combines dedicated process units, high-capacity utility networks, and quality testing systems for reliable output."
        cta={{ label: "View Facilities", href: "#facilities" }}
        image={{
          src: "/images/facility-unit2.jpg",
          alt: "Aerial view of manufacturing units and storage infrastructure",
          position: "center 40%",
        }}
      />

      {/* Facilities Grid with 3 eq-* images in clean 3-column grid */}
      <section id="facilities" className="relative isolate overflow-hidden section-padding bg-white">
        <ShapeLabCompass className="absolute right-6 top-4 -z-10 hidden text-brand-600/[0.18] sm:block" size={260} />
        <ShapeArchGateway className="absolute -left-10 -bottom-10 -z-10 text-brand-500/[0.14]" size={230} />
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
                Support &amp; Utility Facilities
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Essential utility infrastructure, automated instrumentation, and laboratory systems powering continuous manufacturing.
              </p>
            </div>
            <Button href="/manufacturing" variant="outline" size="sm" className="shrink-0">
              Explore Manufacturing
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INFRA_GRID.map((item) => (
              <figure key={item.src} className="overflow-hidden rounded-md border border-line bg-white shadow-sm">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-50/30">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-3.5 text-center text-[13.5px] font-semibold text-ink">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Process Sequence as plain text list */}
      <section id="process-flow" className="relative isolate overflow-hidden section-padding border-t border-line bg-brand-50/40">
        <ShapePortalFrame className="absolute right-8 top-1/2 -translate-y-1/2 -z-10 text-brand-600/[0.14]" size={270} />
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
                Integrated Process Capabilities
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Our plant utilities support the complete fertilizer manufacturing lifecycle through a synchronized sequence.
              </p>
            </div>
            <Button href="/quality" size="sm" className="shrink-0">
              Quality Assurance
            </Button>
          </div>

          <div className="mt-8 rounded-md border border-line bg-white p-6 shadow-sm">
            <ol className="grid grid-cols-2 gap-4 text-[15px] font-medium text-ink sm:grid-cols-3 lg:grid-cols-6">
              {PROCESS_LIST.map((step) => (
                <li key={step} className="flex items-center gap-2 border-l-2 border-brand-600 pl-3">
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Downloads Section */}
      <section id="downloads" className="relative isolate overflow-hidden section-padding border-t border-line bg-white">
        <ShapeCrystalOctagon className="absolute right-8 top-6 -z-10 hidden text-brand-600/[0.15] md:block" size={230} />
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
                Facility Documentation
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Access technical specification sheets, product brochures, and company profile documents.
              </p>
            </div>
            <Button href="/downloads" variant="outline" size="sm" className="shrink-0">
              All Downloads
            </Button>
          </div>

          <div className="mt-8">
            <DownloadsGrid docs={DOWNLOADS} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Tour Our Infrastructure"
        text="Connect with our technical team to schedule a plant visit or discuss custom manufacturing opportunities."
        primary={{ label: "Contact Us", href: "/contact" }}
        image="/images/cta-infrastructure.jpg"
      />
    </>
  );
}

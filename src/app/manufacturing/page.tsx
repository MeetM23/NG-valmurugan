import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/Button";
import { ShapeLabCompass, ShapeCrystalOctagon, ShapeArchGateway, ShapeOrbitalRings } from "@/components/ui/ShapesGallery";

export const metadata: Metadata = {
  title: "Manufacturing & Unit II",
  description:
    "Unit II in Villupuram, Tamil Nadu: reactors, filtration, drying, steam, DM water and storage utilities for granulated, water-soluble and liquid fertilisers.",
};

const EQUIPMENT_GRID = [
  {
    src: "/images/eq-glr.jpg",
    alt: "Glass-lined reactor vessel",
    caption: "Glass-Lined Reaction System",
  },
  {
    src: "/images/eq-filterpress.jpg",
    alt: "Plate and frame filter press",
    caption: "Plate Filter Press",
  },
  {
    src: "/images/eq-rvpd.jpg",
    alt: "Rotary vacuum paddle dryer",
    caption: "Rotary Vacuum Paddle Dryer",
  },
];

const PROCESS_STEPS = [
  "1. Reaction",
  "2. Filtration",
  "3. Drying",
  "4. Formulation",
  "5. Storage",
  "6. Utilities",
];

const MAJOR_EQUIPMENT = [
  ["Filter Press (Teflon Plate & Frame)", "500 GPM", "40"],
  ["Glass-Lined Reactor (GLR)", "5 KL", "1"],
  ["Stainless Steel Reactor (SSR)", "4.5 KL", "1"],
  ["Agitated Nutsche Filter Dryer (ANFD)", "3 KL", "1"],
  ["Rotary Vacuum Paddle Dryer (RVPD)", "1000 kg", "1"],
  ["Steam Boiler", "1.5 Ton", "1"],
  ["DM Water Unit", "1,000 L/hr", "1"],
  ["Acid Storage Tank (SS)", "10 KL", "1"],
] as const;

export default function ManufacturingPage() {
  return (
    <>
      <PageHero
        crumb="Manufacturing"
        title="Manufacturing Capabilities"
        subtitle="Technology & Process Consistency"
        description="Our Unit II facility houses integrated reaction, filtration, drying, formulation, and utility systems engineered for precision fertilizer production."
        cta={{ label: "View Equipment", href: "#equipment" }}
        image={{
          src: "/images/about-factory.jpg",
          alt: "Clean fertilizer production line and equipment",
          position: "center 40%",
        }}
      />

      {/* Equipment Section with 3 eq-* images in clean 3-column grid */}
      <section id="equipment" className="relative isolate overflow-hidden section-padding bg-white">
        <ShapeLabCompass className="absolute right-6 top-4 -z-10 hidden text-brand-600/[0.18] sm:block" size={260} />
        <ShapeCrystalOctagon className="absolute -left-10 -bottom-10 -z-10 text-brand-500/[0.14]" size={220} />
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
                Key Process Equipment
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Precision chemical process equipment supporting batch synthesis, solid-liquid separation, and thermal drying.
              </p>
            </div>
            <Button href="/downloads" variant="outline" size="sm" className="shrink-0">
              Technical Documentation
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {EQUIPMENT_GRID.map((item) => (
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

      {/* Process Flow: short plain text list, not cards */}
      <section id="process" className="relative isolate overflow-hidden section-padding border-t border-line bg-brand-50/40">
        <ShapeOrbitalRings className="absolute -left-12 -bottom-12 -z-10 text-brand-600/[0.12]" size={260} />
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
                Manufacturing Process Flow
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Our production sequence follows an integrated flow from raw synthesis to final packaging under continuous monitoring.
              </p>
            </div>
            <Button href="/quality" size="sm" className="shrink-0">
              Quality Assurance
            </Button>
          </div>

          <div className="mt-8 rounded-md border border-line bg-white p-6 shadow-sm">
            <ol className="grid grid-cols-2 gap-4 text-[15px] font-medium text-ink sm:grid-cols-3 lg:grid-cols-6">
              {PROCESS_STEPS.map((step) => (
                <li key={step} className="flex items-center gap-2 border-l-2 border-brand-600 pl-3">
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Installed Capacity Table */}
      <section id="capacity" className="relative isolate overflow-hidden section-padding border-t border-line bg-white">
        <ShapeArchGateway className="absolute right-8 top-1/2 -translate-y-1/2 -z-10 hidden text-brand-600/[0.12] md:block" size={260} />
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
                Installed Equipment Capacity
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Summary of major reactor, filtration, and drying capacities operating under established process controls.
              </p>
            </div>
            <Button href="/contact#enquiry" size="sm" className="shrink-0">
              Capacity Enquiry
            </Button>
          </div>

          <div className="mt-8 overflow-x-auto rounded-md border border-line shadow-sm">
            <table className="w-full min-w-[500px] border-collapse text-left text-[13.5px]">
              <caption className="sr-only">Major equipment and installed capacity</caption>
              <thead>
                <tr className="bg-brand-50 text-ink">
                  <th scope="col" className="w-16 border-b border-line px-4 py-3 font-semibold">S.No</th>
                  <th scope="col" className="border-b border-line px-4 py-3 font-semibold">Equipment / System</th>
                  <th scope="col" className="border-b border-line px-4 py-3 font-semibold">Specification</th>
                  <th scope="col" className="w-20 border-b border-line px-4 py-3 text-center font-semibold">Units</th>
                </tr>
              </thead>
              <tbody>
                {MAJOR_EQUIPMENT.map(([name, capacity, nos], i) => (
                  <tr key={`${name}-${capacity}`} className="odd:bg-white even:bg-brand-50/30">
                    <td className="border-b border-line/60 px-4 py-2.5 text-muted">{i + 1}</td>
                    <td className="border-b border-line/60 px-4 py-2.5 font-medium text-ink">{name}</td>
                    <td className="border-b border-line/60 px-4 py-2.5 text-muted">{capacity}</td>
                    <td className="border-b border-line/60 px-4 py-2.5 text-center font-medium text-ink">{nos}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBand
        title="Scale Your Production With Us"
        text="Discuss contract manufacturing, custom formulations, or bulk fertilizer supply with our technical team."
        primary={{ label: "Contact Manufacturing Team", href: "/contact#enquiry" }}
        image="/images/cta-manufacturing.jpg"
      />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ShapeLabCompass, ShapeCrystalOctagon, ShapeOrbitalRings } from "@/components/ui/ShapesGallery";

export const metadata: Metadata = {
  title: "Manufacturing",
  description:
    "Unit II manufacturing facility in Villupuram, Tamil Nadu: reaction, mixing, filtration, separation, drying, liquid formulation and biostimulant manufacturing.",
};

const EQUIPMENT_GRID = [
  {
    src: "/images/eq-glr.jpg",
    alt: "Reaction vessel",
    caption: "Reaction & Mixing",
  },
  {
    src: "/images/eq-filterpress.jpg",
    alt: "Filtration and separation equipment",
    caption: "Filtration & Separation",
  },
  {
    src: "/images/eq-rvpd.jpg",
    alt: "Drying equipment",
    caption: "Drying & Moisture Control",
  },
];

const CAPABILITIES = [
  "Controlled reaction and mixing operations.",
  "Filtration and separation.",
  "Drying and moisture control.",
  "Liquid fertilizer formulation and blending.",
  "Biostimulant product formulation and manufacturing.",
  "Batch processing and product development.",
  "Product-specific manufacturing processes.",
  "Quality control and product documentation support.",
];

const PRODUCT_CATEGORIES = [
  "Humic & Fulvic Acid and Their Derivatives",
  "Seaweed Extract",
  "Botanical Extract",
  "Mixed Formulations of Biostimulants",
  "Protein Hydrolysates & Amino Acids",
  "Cell-Free Microbial Products",
  "Live Microorganisms",
  "Biochemicals",
  "Vitamins",
  "Antioxidants",
  "Anti-Transpirants",
];

export default function ManufacturingPage() {
  return (
    <>
      <PageHero
        crumb="Manufacturing"
        title="Manufacturing"
        subtitle="Unit II – Manufacturing Facility"
        description="Our manufacturing facility is equipped with process infrastructure for reaction, mixing, filtration, separation, drying, liquid formulation and related manufacturing operations."
        cta={{ label: "Manufacturing Capabilities", href: "#capabilities" }}
        image={{
          src: "/images/about-factory.jpg",
          alt: "Clean fertilizer production line and equipment",
          position: "center 40%",
        }}
      />

      {/* Manufacturing Capabilities */}
      <section id="capabilities" className="relative isolate overflow-hidden section-padding bg-white">
        <ShapeLabCompass className="absolute right-6 top-4 -z-10 hidden text-brand-600/[0.18] sm:block" size={260} />
        <ShapeCrystalOctagon className="absolute -left-10 -bottom-10 -z-10 text-brand-500/[0.14]" size={220} />
        <Reveal>
          <div className="container-page">
          <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
            Manufacturing Capabilities
          </h2>

          <ul className="stagger-grid mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map((c) => (
              <li key={c} className="card-soft flex items-start gap-3 p-5">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-600" strokeWidth={1.6} />
                <span className="text-[14px] leading-relaxed text-ink">{c}</span>
              </li>
            ))}
          </ul>

          <div className="stagger-grid mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {EQUIPMENT_GRID.map((item) => (
              <figure key={item.src} className="card-soft group overflow-hidden">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-50/30">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-3.5 text-center text-[13.5px] font-semibold text-ink">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        </Reveal>
      </section>

      {/* Raw Materials & Intermediate Sourcing */}
      <section id="sourcing" className="relative isolate overflow-hidden section-padding border-t border-line bg-brand-50/40">
        <ShapeOrbitalRings className="absolute -left-12 -bottom-12 -z-10 text-brand-600/[0.12]" size={260} />
        <Reveal>
          <div className="container-page max-w-[860px]">
          <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
            Raw Materials &amp; Intermediate Sourcing
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-muted">
            We source selected raw materials, intermediates and semi-finished materials from reliable suppliers in
            India and international markets, as required.
          </p>
          <p className="mt-3 text-[15px] leading-[1.7] text-muted">
            These materials undergo further processing, formulation, blending, reaction or other manufacturing
            operations at our facility to develop finished products in accordance with applicable product
            specifications and customer requirements.
          </p>
        </div>
        </Reveal>
      </section>

      {/* Product Categories */}
      <section id="categories" className="relative isolate overflow-hidden section-padding border-t border-line bg-white">
        <Reveal>
          <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
                Product Categories
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Our biostimulant product portfolio includes the following categories:
              </p>
            </div>
            <Button href="/products" variant="outline" size="sm" className="shrink-0">
              View Products
            </Button>
          </div>

          <ul className="stagger-grid mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_CATEGORIES.map((c) => (
              <li key={c} className="card-soft flex items-center gap-3 p-4 text-[14.5px] font-medium text-ink">
                <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-brand-600" />
                {c}
              </li>
            ))}
          </ul>
        </div>
        </Reveal>
      </section>

      {/* Our Manufacturing Approach */}
      <section id="approach" className="relative isolate overflow-hidden section-padding border-t border-line bg-brand-50/40">
        <Reveal>
          <div className="container-page max-w-[860px]">
          <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
            Our Manufacturing Approach
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-muted">
            Our manufacturing infrastructure and sourcing capabilities enable us to develop and manufacture
            fertilizer, specialty nutrient and biostimulant products based on technical feasibility, product
            specifications, sourcing requirements and customer needs.
          </p>
          <p className="mt-3 text-[15px] leading-[1.7] text-muted">
            We focus on appropriate manufacturing processes, material selection, product consistency and
            customer-specific requirements to support our domestic and international business.
          </p>
        </div>
        </Reveal>
      </section>

      <CtaBand
        title="Discuss Your Manufacturing Requirement"
        text="Contact us for customized formulations, private label manufacturing or contract manufacturing."
        primary={{ label: "Contact Us", href: "/contact#enquiry" }}
        image="/images/cta-manufacturing.jpg"
      />
    </>
  );
}

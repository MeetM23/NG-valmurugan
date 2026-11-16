import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/Button";
import { ShapeFieldWave, ShapeDualQuadrant } from "@/components/ui/ShapesGallery";

export const metadata: Metadata = {
  title: "Markets We Serve",
  description:
    "Velmurugan Fertiliser Company serves Domestic, Pan-India and International markets, including distributors, dealers, importers and OEM / private label partners.",
};

const MARKETS = [
  {
    src: "/images/hand-plant.jpg",
    title: "Domestic",
    text: "Supplying regional farming communities and agricultural dealers across Tamil Nadu and neighbouring states.",
    href: "/contact#enquiry",
    cta: "Domestic Enquiry",
  },
  {
    src: "/images/market-americas.jpg",
    title: "Pan-India",
    text: "Expanding distribution partnerships with institutional agribusinesses and fertilizer distributors across India.",
    href: "/contact#enquiry",
    cta: "Distributor Enquiry",
  },
  {
    src: "/images/market-europe.jpg",
    title: "International",
    text: "Delivering export-grade fertilizers and custom private-label solutions to overseas importers and commercial growers.",
    href: "/international-business",
    cta: "International Business",
  },
];

export default function MarketsPage() {
  return (
    <>
      <PageHero
        crumb="Markets"
        title="Markets We Serve"
        subtitle="From Farms to Global Agriculture"
        description="We serve commercial distributors, institutional growers, and international importers with consistent nutrient grades and timely logistics."
        cta={{ label: "Explore Markets", href: "#markets" }}
        image={{
          src: "/images/market-asia.jpg",
          alt: "Cultivated agricultural paddy field",
          position: "center",
        }}
      />

      <section id="markets" className="relative isolate overflow-hidden section-padding bg-white">
        <ShapeFieldWave className="absolute right-4 top-2 -z-10 hidden text-brand-600/[0.14] lg:block" size={290} />
        <ShapeDualQuadrant className="absolute -left-10 -bottom-10 -z-10 text-brand-600/[0.12]" size={260} />
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
                Market Segments
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Tailored fertilizer supply programs structured for local distributors, national networks, and overseas buyers.
              </p>
            </div>
            <Button href="/contact#enquiry" variant="outline" size="sm" className="shrink-0">
              General Enquiry
            </Button>
          </div>

          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {MARKETS.map((m) => (
              <li key={m.title} className="card-soft overflow-hidden">
                <div className="relative aspect-[16/10] bg-brand-50/40">
                  <Image
                    src={m.src}
                    alt={m.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-[20px] font-semibold text-ink">{m.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{m.text}</p>
                  <Button href={m.href} variant="outline" size="sm" className="mt-5">
                    {m.cta}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Let’s Grow Together"
        text="Whether you are a distributor, dealer, importer, or OEM partner, we invite you to discuss mutual growth."
        primary={{ label: "Enquire Now", href: "/contact#enquiry" }}
        image="/images/intl-plant.jpg"
      />
    </>
  );
}

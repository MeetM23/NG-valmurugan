import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Factory,
  Globe,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CertMark } from "@/components/ui/CertMark";
import {
  ShapeFieldWave,
  ShapeBotanicalBloom,
  ShapeLeafBlade,
  ShapeBioClover,
  ShapeLabCompass,
  ShapeCrystalOctagon,
  ShapeDualQuadrant,
} from "@/components/ui/ShapesGallery";
import { DOWNLOADS, downloadHref } from "@/constants/site";

const PRODUCT_CATEGORIES = [
  {
    src: "/images/home-granulated.jpg",
    name: "Granulated",
    href: "/products#granulated",
  },
  {
    src: "/images/home-water-soluble.jpg",
    name: "Water-Soluble",
    href: "/products#water-soluble",
  },
  {
    src: "/images/home-liquid.jpg",
    name: "Specialty Liquid",
    href: "/products#liquids",
  },
  {
    src: "/images/home-organic.jpg",
    name: "Organic & Bio-Stimulants",
    href: "/products#organic",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero — Editorial Collage Layout (Reference Inspired) */}
      <section className="relative isolate overflow-hidden border-b border-line/80 bg-[#fbfdfb] pt-10 pb-8 sm:pt-14 sm:pb-10 lg:pt-16 lg:pb-12">
        <div className="container-page">
          <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Content Column (Below images on mobile, left on desktop) */}
            <div className="order-2 sm:order-1 lg:col-span-6">
              <h1 className="text-[26px] font-bold tracking-tight text-brand-950 sm:text-[42px] lg:text-[48px] xl:text-[52px] leading-[1.15] sm:leading-[1.12]">
                Advancing Agricultural Nutrition Through Precision Manufacturing
              </h1>
              <p className="mt-3.5 sm:mt-5 max-w-[500px] text-[14.5px] sm:text-[16px] leading-[1.6] sm:leading-[1.65] text-muted">
                Delivering high-quality granular, water-soluble and specialty liquid fertilizers through advanced manufacturing and agricultural expertise.
              </p>
              <div className="mt-5 sm:mt-7 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-4">
                <Button href="/products" className="bg-brand-950 hover:bg-brand-900 text-white border-brand-950 px-6 h-11 sm:h-12 text-[13.5px] sm:text-[14px] w-full sm:w-auto">
                  Explore Our Products
                </Button>
                <Button href="/international-business" variant="outline" className="border-line hover:border-brand-600 px-6 h-11 sm:h-12 text-[13.5px] sm:text-[14px] w-full sm:w-auto">
                  International Enquiry
                </Button>
              </div>
            </div>

            {/* Collage Column (First on mobile, right on desktop) */}
            <div className="order-1 sm:order-2 relative mx-auto w-full max-w-[380px] sm:max-w-[480px] lg:col-span-6 lg:max-w-none">
              <div className="relative mx-auto h-[290px] w-full max-w-[340px] sm:h-[480px] sm:max-w-[460px]">
                {/* Image 1 — Primary Visual: Modern Manufacturing Facility */}
                <div className="absolute left-0 top-3 sm:top-0 z-10 w-[66%] sm:w-[58%] rounded-xl bg-[#d5e2d6] p-2 sm:p-3 shadow-md">
                  <div className="relative aspect-[4/3] sm:aspect-[4/5] w-full overflow-hidden rounded-lg bg-white">
                    <Image
                      src="/images/hero-factory-mfg.jpg"
                      alt="Modern chemical synthesis and fertilizer manufacturing complex"
                      fill
                      priority
                      sizes="(min-width: 1024px) 30vw, 65vw"
                      className="object-cover object-center"
                    />
                  </div>
                </div>

                {/* Image 2 — Supporting Visual: Agricultural Field & Thriving Crops */}
                <div className="absolute right-0 bottom-3 sm:bottom-auto sm:top-16 z-0 w-[46%] sm:w-[62%] rounded-xl bg-[#e2ebe3] p-1.5 sm:p-3 shadow-lg border border-white/70 sm:border-0 shadow-xl">
                  <div className="relative aspect-[4/3] sm:aspect-[4/5] w-full overflow-hidden rounded-lg bg-white">
                    <Image
                      src="/images/cta-field.jpg"
                      alt="Agricultural crop field with healthy, thriving green rows"
                      fill
                      sizes="(min-width: 1024px) 35vw, 50vw"
                      className="object-cover object-center"
                    />
                  </div>
                </div>

                {/* Floating Element 1: Dark Information Card (Top-Right) */}
                <div className="absolute top-0 right-0 sm:top-2 sm:right-3 z-20 rounded-lg bg-brand-950 p-2 sm:p-4 text-white shadow-xl border border-white/10 min-w-[100px] sm:min-w-[150px]">
                  <div className="text-[7.5px] sm:text-[11px] font-medium uppercase tracking-wider text-white/60">
                    Industry Legacy
                  </div>
                  <div className="mt-0.5 text-[15px] sm:text-[22px] font-bold tracking-tight text-white leading-tight">
                    50+ Years
                  </div>
                  <div className="mt-0.5 sm:mt-1 flex items-center gap-1.5 text-[7.5px] sm:text-[11px] font-medium text-emerald-400">
                    <span className="size-1 sm:size-1.5 rounded-full bg-emerald-400" />
                    <span>Est. 1970s • Tamil Nadu</span>
                  </div>
                </div>

                {/* Floating Element 2: Horizontal Process Capabilities Badge (Bottom-Left) */}
                <div className="absolute bottom-0 left-0 sm:top-[50%] sm:left-4 sm:bottom-auto z-20 flex items-center gap-1.5 sm:gap-3 rounded-lg border border-line bg-white/95 px-2 sm:px-3.5 py-1.5 sm:py-2.5 shadow-lg backdrop-blur-sm">
                  <div className="flex size-5.5 sm:size-8 shrink-0 items-center justify-center rounded-md bg-brand-50 border border-brand-100 text-brand-700 shadow-xs">
                    <Layers className="size-3 sm:size-4" strokeWidth={2} />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-[7.5px] sm:text-[10px] font-bold uppercase tracking-wider text-brand-700 leading-tight">
                      Process Capabilities
                    </span>
                    <span className="text-[9px] sm:text-[12px] font-semibold text-brand-950 whitespace-nowrap leading-tight mt-0.5">
                      Reaction • Filtration • Drying
                    </span>
                  </div>
                </div>

                {/* Floating Element 3: Circular Seal (Bottom-Right) */}
                <div className="absolute bottom-0 right-0 sm:right-4 sm:-bottom-2 z-20 flex size-12.5 sm:size-22 flex-col items-center justify-center rounded-full border-2 sm:border-4 border-white bg-brand-800 p-0.5 sm:p-2 text-center text-white shadow-xl">
                  <span className="text-[7.5px] sm:text-[11px] font-bold leading-tight">Domestic</span>
                  <span className="text-[7.5px] sm:text-[11px] font-bold leading-tight">&amp; Global</span>
                  <span className="mt-0.5 text-[6px] sm:text-[8.5px] font-semibold uppercase tracking-wider text-emerald-300">Markets</span>
                </div>

                {/* Floating Element 4: Angled Brand Green Graphic (Desktop only) */}
                <svg
                  className="absolute left-6 sm:left-8 top-[68%] z-10 hidden sm:block h-8 sm:h-11 w-20 sm:w-24 text-brand-600/90"
                  viewBox="0 0 100 48"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M6 10 H94 L10 38 H94"
                    stroke="currentColor"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Horizontal Credibility Strip */}
          <div className="mt-8 sm:mt-12 lg:mt-14 border-t border-line/80 pt-5 sm:pt-7">
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4 items-center justify-items-start pl-2 sm:justify-items-center sm:pl-0">
              <div className="flex items-center gap-2 sm:gap-2.5 text-muted">
                <Award className="size-4 sm:size-5 text-brand-700/70 shrink-0" strokeWidth={1.75} />
                <span className="text-[11.5px] sm:text-[13px] font-semibold tracking-tight">50+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-2.5 text-muted">
                <Factory className="size-4 sm:size-5 text-brand-700/70 shrink-0" strokeWidth={1.75} />
                <span className="text-[11.5px] sm:text-[13px] font-semibold tracking-tight">Manufacturing Infrastructure</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-2.5 text-muted">
                <ShieldCheck className="size-4 sm:size-5 text-brand-700/70 shrink-0" strokeWidth={1.75} />
                <span className="text-[11.5px] sm:text-[13px] font-semibold tracking-tight">Quality Focused</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-2.5 text-muted">
                <Globe className="size-4 sm:size-5 text-brand-700/70 shrink-0" strokeWidth={1.75} />
                <span className="text-[11.5px] sm:text-[13px] font-semibold tracking-tight">Domestic &amp; International</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About */}
      <section className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-20 bg-white">
        <div className="container-page grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
              A Strong Legacy. A Healthier Tomorrow.
            </h2>
            <p className="mt-3.5 sm:mt-4 text-[15px] leading-[1.7] text-muted">
              Based in Villupuram, Tamil Nadu, we combine agronomic expertise with modern manufacturing to supply
              standard nutrient grades and custom formulations tailored to regional crop requirements.
            </p>
            <div className="mt-5 sm:mt-6">
              <Button href="/about">Our Story</Button>
            </div>
          </div>
          <div className="relative">
            {/* Visual shape composition extending beyond photo corners */}
            <ShapeBotanicalBloom className="absolute -bottom-10 -right-10 -z-10 text-brand-500/[0.22] sm:text-brand-600/[0.18]" size={270} />
            <ShapeLeafBlade className="absolute -left-7 -top-7 -z-10 hidden text-brand-600/[0.20] sm:block" size={150} />
            <div className="relative z-10 aspect-[16/10] overflow-hidden rounded-md border border-line shadow-sm">
              <Image
                src="/images/about-soil.jpg"
                alt="Young crop seedling growing in enriched soil"
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Product Range */}
      <section className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-20 border-t border-line bg-[#fbfdfb]">
        <ShapeFieldWave className="absolute right-4 top-2 -z-10 hidden text-brand-600/[0.14] lg:block" size={290} />
        <ShapeBioClover className="absolute -left-10 -bottom-10 -z-10 hidden text-brand-600/[0.10] sm:block" size={220} />
        <div className="container-page">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
                Our Product Range
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Essential primary, secondary, and specialty nutrients formulated for sustainable agricultural yields.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-600 hover:text-brand-700"
            >
              View All Products <span aria-hidden="true">→</span>
            </Link>
          </div>

          <ul className="mt-7 sm:mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
            {PRODUCT_CATEGORIES.map((cat) => (
              <li key={cat.name} className="card-soft group overflow-hidden transition-shadow hover:shadow-md">
                <Link href={cat.href} className="flex h-full flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden bg-brand-50/40">
                    <Image
                      src={cat.src}
                      alt={cat.name}
                      fill
                      sizes="(min-width: 1024px) 24vw, 48vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-3.5 sm:p-4 text-center">
                    <h3 className="text-[15px] font-semibold text-ink group-hover:text-brand-700">
                      {cat.name}
                    </h3>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Manufacturing & Unit II */}
      <section className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-20 border-t border-line bg-brand-50/50">
        <div className="container-page grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
              Manufacturing &amp; Unit II
            </h2>
            <p className="mt-3.5 sm:mt-4 text-[15px] leading-[1.7] text-muted">
              Our Unit II facility integrates reaction, filtration, drying, and utility systems under strict process
              controls to deliver dependable batch quality.
            </p>
            <div className="mt-5 sm:mt-6">
              <Button href="/manufacturing">Explore Manufacturing</Button>
            </div>
          </div>
          <div className="relative">
            {/* Shapes Gallery technical precision pair framing equipment */}
            <ShapeLabCompass className="absolute -left-8 -top-8 -z-10 hidden text-brand-600/[0.22] sm:block" size={190} />
            <ShapeCrystalOctagon className="absolute -bottom-8 -right-8 -z-10 text-brand-500/[0.18]" size={210} />
            <div className="relative z-10 aspect-[16/10] overflow-hidden rounded-md border border-line shadow-sm">
              <Image
                src="/images/hero-tank.jpg"
                alt="Process reactors and utilities inside the Unit II facility"
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Quality Management & Certification */}
      <section className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-18 border-t border-line bg-white">
        <ShapeCrystalOctagon className="absolute right-12 top-1/2 -z-10 hidden -translate-y-1/2 text-brand-600/[0.18] md:block" size={240} />
        <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-[680px]">
            <div className="flex items-center gap-3">
              <CertMark kind="iso" />
              <h2 className="text-[22px] font-semibold text-brand-800 sm:text-[26px] lg:text-[28px]">
                Quality Management &amp; Certification
              </h2>
            </div>
            <p className="mt-2.5 text-[15px] leading-[1.65] text-muted">
              Certified ISO 9001:2015 quality systems ensuring rigorous batch testing, raw material traceability, and international regulatory compliance.
            </p>
          </div>
          <Button href="/quality" variant="outline" className="shrink-0">
            Our Quality Process
          </Button>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="relative isolate overflow-hidden bg-brand-900 py-12 sm:py-16 lg:py-18 text-white border-b border-white/10">
        <ShapeDualQuadrant className="absolute -bottom-16 -left-16 -z-10 text-white/[0.07]" size={340} />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 -z-10 w-full opacity-70 lg:w-[65%]"
          style={{
            maskImage: "linear-gradient(to right, transparent 0%, #000 50%)",
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, #000 50%)",
          }}
        >
          <Image
            src="/images/cta-field.jpg"
            alt="Agricultural crop field at sunset"
            fill
            sizes="(min-width: 1024px) 65vw, 100vw"
            className="object-cover object-center"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-brand-950/40" />

        <div className="container-page flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[620px]">
            <h2 className="text-[26px] font-semibold leading-tight sm:text-[32px] lg:text-[34px]">
              Let’s Grow Agriculture Together
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-white/90">
              Delivering dependable fertilizer and specialty nutrient solutions that create lasting value for your business.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact#enquiry">Send an Enquiry</Button>
            <Button href={downloadHref(DOWNLOADS[0])} variant="outline-light">
              Download Company Profile
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

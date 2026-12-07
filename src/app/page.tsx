import Image from "next/image";
import Link from "next/link";
import {
  Award,
  Factory,
  FlaskConical,
  Handshake,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import {
  ShapeFieldWave,
  ShapeBotanicalBloom,
  ShapeLeafBlade,
  ShapeBioClover,
  ShapeLabCompass,
  ShapeCrystalOctagon,
  ShapeDualQuadrant,
} from "@/components/ui/ShapesGallery";

const PRODUCT_CATEGORIES = [
  {
    src: "/images/home-liquid.jpg",
    name: "Liquid Fertilizers",
    href: "/products#liquid-fertilizers",
  },
  {
    src: "/images/home-bio.jpg",
    name: "Biostimulant Products",
    href: "/products#biostimulants",
  },
  {
    src: "/images/home-custom.jpg",
    name: "Specialty & Customized Products",
    href: "/products#specialty",
  },
];

const KEY_HIGHLIGHTS = [
  "50+ Years of Fertilizer Industry Experience",
  "Established Granulated Fertilizer Manufacturing Experience",
  "Expansion into Liquid Fertilizer Manufacturing",
  "Biostimulant Products Manufacturing",
  "Specialty Fertilizer & Nutrient Products",
  "Product Development & Customer-Specific Requirements",
  "Domestic, Pan-India & International Markets",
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
              <p className="mb-3 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-brand-700 sm:text-[12.5px] animate-fade-up">
                Velmurugan Fertilizer Company Firm – Unit II
              </p>
              <h1 className="text-[26px] font-bold tracking-tight text-brand-950 sm:text-[42px] lg:text-[48px] xl:text-[52px] leading-[1.15] sm:leading-[1.12] animate-fade-up-1">
                Over 50 Years of Fertilizer Industry Experience
              </h1>
              <p className="mt-3.5 sm:mt-5 max-w-[500px] text-[14.5px] sm:text-[16px] leading-[1.6] sm:leading-[1.65] text-muted animate-fade-up-2">
                Liquid Fertilizer &amp; Biostimulant Products Manufacturing. Building upon our established experience in
                granulated fertilizer manufacturing, Velmurugan Fertilizer Company Firm – Unit II is expanding its
                manufacturing capabilities into liquid fertilizers and biostimulant products for domestic, Pan-India
                and international markets.
              </p>
              <div className="mt-5 sm:mt-7 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-4 animate-fade-up-3">
                <Button href="/products" className="bg-brand-950 hover:bg-brand-900 text-white border-brand-950 px-6 h-11 sm:h-12 text-[13.5px] sm:text-[14px] w-full sm:w-auto">
                  Explore Our Products
                </Button>
                <Button href="/international-business" variant="outline" className="border-line hover:border-brand-600 px-6 h-11 sm:h-12 text-[13.5px] sm:text-[14px] w-full sm:w-auto">
                  Domestic &amp; International Business
                </Button>
              </div>
            </div>

            {/* Collage Column (First on mobile, right on desktop) */}
            <div className="order-1 sm:order-2 relative mx-auto w-full max-w-[380px] sm:max-w-[480px] lg:col-span-6 lg:max-w-none animate-fade-up-delay">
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
                <div className="animate-float-slow absolute top-0 right-0 sm:top-2 sm:right-3 z-20 rounded-lg bg-brand-950 p-2 sm:p-4 text-white shadow-xl border border-white/10 min-w-[100px] sm:min-w-[150px]">
                  <div className="text-[7.5px] sm:text-[11px] font-medium uppercase tracking-wider text-white/60">
                    Industry Legacy
                  </div>
                  <div className="mt-0.5 text-[15px] sm:text-[22px] font-bold tracking-tight text-white leading-tight">
                    50+ Years
                  </div>
                  <div className="mt-0.5 sm:mt-1 flex items-center gap-1.5 text-[7.5px] sm:text-[11px] font-medium text-emerald-400">
                    <span className="size-1 sm:size-1.5 rounded-full bg-emerald-400" />
                    <span>Since 1975 • Villupuram</span>
                  </div>
                </div>

                {/* Floating Element 2: Horizontal Process Capabilities Badge (Bottom-Left) */}
                <div className="animate-float-delayed absolute bottom-0 left-0 sm:top-[50%] sm:left-4 sm:bottom-auto z-20 flex items-center gap-1.5 sm:gap-3 rounded-lg border border-line bg-white/95 px-2 sm:px-3.5 py-1.5 sm:py-2.5 shadow-lg backdrop-blur-sm">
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
                <div className="animate-float-slow absolute bottom-0 right-0 sm:right-4 sm:-bottom-2 z-20 flex size-12.5 sm:size-22 flex-col items-center justify-center rounded-full border-2 sm:border-4 border-white bg-brand-800 p-0.5 sm:p-2 text-center text-white shadow-xl">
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
                <span className="text-[11.5px] sm:text-[13px] font-semibold tracking-tight">Established Experience</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-2.5 text-muted">
                <Factory className="size-4 sm:size-5 text-brand-700/70 shrink-0" strokeWidth={1.75} />
                <span className="text-[11.5px] sm:text-[13px] font-semibold tracking-tight">Manufacturing Infrastructure</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-2.5 text-muted">
                <FlaskConical className="size-4 sm:size-5 text-brand-700/70 shrink-0" strokeWidth={1.75} />
                <span className="text-[11.5px] sm:text-[13px] font-semibold tracking-tight">Product Development</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-2.5 text-muted">
                <Handshake className="size-4 sm:size-5 text-brand-700/70 shrink-0" strokeWidth={1.75} />
                <span className="text-[11.5px] sm:text-[13px] font-semibold tracking-tight">Customer-Focused Approach</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust band */}
      <section aria-label="Company at a glance" className="bg-brand-900 text-white">
        <Reveal>
          <div className="container-page grid grid-cols-1 divide-y divide-white/15 py-2 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="px-4 py-5 text-center sm:py-6">
              <p className="text-[20px] font-bold tracking-tight sm:text-[22px]">
                Since <CountUp start={1950} end={1975} duration={1000} />
              </p>
              <p className="mt-1 text-[12.5px] text-white/75">Built on fertilizer manufacturing experience</p>
            </div>
            <div className="px-4 py-5 text-center sm:py-6">
              <p className="text-[20px] font-bold tracking-tight sm:text-[22px]">
                <CountUp start={0} end={50} duration={1000} suffix="+ Years" />
              </p>
              <p className="mt-1 text-[12.5px] text-white/75">Of fertilizer industry experience</p>
            </div>
            <div className="px-4 py-5 text-center sm:py-6">
              <p className="text-[20px] font-bold tracking-tight sm:text-[22px]">Domestic · Pan-India · International</p>
              <p className="mt-1 text-[12.5px] text-white/75">Markets we serve</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* About */}
      <section className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-20 bg-white">
        <Reveal>
          <div className="container-page grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
              About Our Company
            </h2>
            <p className="mt-3.5 sm:mt-4 text-[15px] leading-[1.7] text-muted">
              Velmurugan Fertilizer Company Firm – Unit II, based in Villupuram, Tamil Nadu, India, builds upon our
              long-standing experience in the fertilizer industry and represents our expanding manufacturing
              capabilities and product portfolio.
            </p>
            <p className="mt-3 text-[15px] leading-[1.7] text-muted">
              With an established foundation in granulated fertilizer manufacturing, we are expanding into liquid
              fertilizer manufacturing and biostimulant products, focusing on specialty products, manufacturing
              capabilities and evolving customer requirements.
            </p>
            <p className="mt-3 text-[15px] leading-[1.7] text-muted">
              Our objective is to combine our industry experience, manufacturing infrastructure and product
              development capabilities to serve agricultural and fertilizer markets in India and internationally.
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
        </Reveal>
      </section>

      {/* Key Highlights */}
      <section className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-18 border-t border-line bg-brand-50/50">
        <Reveal>
          <div className="container-page">
          <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">Key Highlights</h2>
          <ul className="stagger-grid mt-7 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {KEY_HIGHLIGHTS.map((item) => (
              <li key={item} className="card-soft flex items-start gap-3 p-4 text-[14.5px] font-medium leading-snug text-ink">
                <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full bg-brand-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        </Reveal>
      </section>

      {/* Product Range */}
      <section className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-20 border-t border-line bg-[#fbfdfb]">
        <ShapeFieldWave className="absolute right-4 top-2 -z-10 hidden text-brand-600/[0.14] lg:block" size={290} />
        <ShapeBioClover className="absolute -left-10 -bottom-10 -z-10 hidden text-brand-600/[0.10] sm:block" size={220} />
        <Reveal>
          <div className="container-page">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
                Our Products
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Liquid fertilizers, biostimulants and specialty products for agricultural applications and evolving market requirements.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-600 hover:text-brand-700"
            >
              View All Products <span aria-hidden="true">→</span>
            </Link>
          </div>

          <ul className="stagger-grid mt-7 sm:mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-5">
            {PRODUCT_CATEGORIES.map((cat) => (
              <li key={cat.name} className="card-soft group overflow-hidden">
                <Link href={cat.href} className="flex h-full flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden bg-brand-50/40">
                    <Image
                      src={cat.src}
                      alt={cat.name}
                      fill
                      sizes="(min-width: 1024px) 32vw, (min-width: 640px) 32vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3.5 sm:p-4 text-center">
                    <h3 className="text-[15px] font-semibold text-ink transition-colors group-hover:text-brand-700">
                      {cat.name}
                    </h3>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        </Reveal>
      </section>

      {/* Manufacturing */}
      <section className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-20 border-t border-line bg-brand-50/50">
        <Reveal>
          <div className="container-page grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
              Manufacturing &amp; Unit II
            </h2>
            <p className="mt-3.5 sm:mt-4 text-[15px] leading-[1.7] text-muted">
              Our manufacturing facility is equipped with process infrastructure for reaction, mixing, filtration,
              separation, drying, liquid formulation and related manufacturing operations.
            </p>
            <div className="mt-5 sm:mt-6">
              <Button href="/manufacturing">Explore Manufacturing</Button>
            </div>
          </div>
          <div className="relative">
            {/* Shapes Gallery technical precision pair framing equipment */}
            <ShapeLabCompass className="animate-drift-slow absolute -left-8 -top-8 -z-10 hidden text-brand-600/[0.22] sm:block" size={190} />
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
        </Reveal>
      </section>

      {/* Domestic & International Business */}
      <section className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-18 border-t border-line bg-white">
        <ShapeCrystalOctagon className="absolute right-12 top-1/2 -z-10 hidden -translate-y-1/2 text-brand-600/[0.18] md:block" size={240} />
        <Reveal>
          <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-[680px]">
            <h2 className="text-[22px] font-semibold text-brand-800 sm:text-[26px] lg:text-[28px]">
              Serving Agricultural Markets in India and Abroad
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.65] text-muted">
              We aim to strengthen our presence across India while expanding our business opportunities in
              international markets.
            </p>
          </div>
          <Button href="/international-business" variant="outline" className="shrink-0">
            Domestic &amp; International Business
          </Button>
        </div>
        </Reveal>
      </section>

      {/* Final CTA */}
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

        <Reveal>
          <div className="container-page flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-[620px]">
              <h2 className="text-[26px] font-semibold leading-tight sm:text-[32px] lg:text-[34px]">
                Building Long-Term Business Partnerships
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-white/90">
                We welcome enquiries from distributors, dealers, agricultural companies, importers and business partners.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact#enquiry">Send an Enquiry</Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

import { InViewIcon } from "@/components/ui/InViewIcon";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { CtaBand } from "@/components/sections/CtaBand";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";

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
      {/* 1. Hero */}
      <HeroCarousel />

      <section className="border-b border-line/80 bg-white py-8 sm:py-10">
        <div className="container-page">
          <p className="mx-auto max-w-[760px] text-center text-[15px] leading-[1.7] text-muted sm:text-[16px]">
            Liquid Fertilizer &amp; Biostimulant Products Manufacturing. Building upon our established experience in
            granulated fertilizer manufacturing, Velmurugan Fertilizer Company Firm – Unit II is expanding its
            manufacturing capabilities into liquid fertilizers and biostimulant products for domestic, Pan-India
            and international markets.
          </p>

          {/* Horizontal Credibility Strip */}
          <div className="mt-7 border-t border-line/80 pt-5 sm:pt-7">
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4 items-center justify-items-start pl-2 sm:justify-items-center sm:pl-0">
              <div data-icon-trigger className="flex items-center gap-2 sm:gap-2.5 text-muted">
                <InViewIcon name="award" className="size-4 sm:size-5 text-brand-700/70 shrink-0" strokeWidth={1.75} />
                <span className="text-[11.5px] sm:text-[13px] font-semibold tracking-tight">Established Experience</span>
              </div>
              <div data-icon-trigger className="flex items-center gap-2 sm:gap-2.5 text-muted">
                <InViewIcon name="factory" className="size-4 sm:size-5 text-brand-700/70 shrink-0" strokeWidth={1.75} />
                <span className="text-[11.5px] sm:text-[13px] font-semibold tracking-tight">Manufacturing Infrastructure</span>
              </div>
              <div data-icon-trigger className="flex items-center gap-2 sm:gap-2.5 text-muted">
                <InViewIcon name="flask" className="size-4 sm:size-5 text-brand-700/70 shrink-0" strokeWidth={1.75} />
                <span className="text-[11.5px] sm:text-[13px] font-semibold tracking-tight">Product Development</span>
              </div>
              <div data-icon-trigger className="flex items-center gap-2 sm:gap-2.5 text-muted">
                <InViewIcon name="handshake" className="size-4 sm:size-5 text-brand-700/70 shrink-0" strokeWidth={1.75} />
                <span className="text-[11.5px] sm:text-[13px] font-semibold tracking-tight">Customer-Focused Approach</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust band */}
      <section aria-label="Company at a glance" className="border-y border-line bg-brand-50 text-ink">
        <Reveal>
          <div className="container-page grid grid-cols-1 divide-y divide-line py-2 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="px-4 py-5 text-center sm:py-6">
              <p className="text-[20px] font-bold tracking-tight text-brand-600 sm:text-[22px]">
                Since <CountUp start={1950} end={1975} duration={1000} />
              </p>
              <p className="mt-1 text-[12.5px] text-ink">Built on fertilizer manufacturing experience</p>
            </div>
            <div className="px-4 py-5 text-center sm:py-6">
              <p className="text-[20px] font-bold tracking-tight text-brand-600 sm:text-[22px]">
                <CountUp start={0} end={50} duration={1000} suffix="+ Years" />
              </p>
              <p className="mt-1 text-[12.5px] text-ink">Of fertilizer industry experience</p>
            </div>
            <div className="px-4 py-5 text-center sm:py-6">
              <p className="text-[20px] font-bold tracking-tight text-brand-600 sm:text-[22px]">Domestic · Pan-India · International</p>
              <p className="mt-1 text-[12.5px] text-ink">Markets we serve</p>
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
            <div className="art-frame aspect-[16/10]">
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
      <section className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-18 border-t border-line bg-brand-50">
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
      <section className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-20 border-t border-line bg-white">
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
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand-600 hover:underline"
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
      <section className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-20 border-t border-line bg-brand-50">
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
            <div className="art-frame aspect-[16/10]">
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

      <CtaBand
        title="Building Long-Term Business Partnerships"
        text="We welcome enquiries from distributors, dealers, agricultural companies, importers and business partners."
      />
    </>
  );
}

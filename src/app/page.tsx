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
    name: "Specific Fertilizer & Specialty Products",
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

      {/* Positioning statement */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-[800px] text-center">
            <p className="t-eyebrow">Liquid Fertilizer &amp; Biostimulant Products Manufacturing</p>
            <p className="mt-5 text-[19px] font-medium leading-[1.5] tracking-[-0.014em] text-brand-800 sm:text-[24px]">
              Building upon our established experience in granulated fertilizer manufacturing, Velmurugan Fertilizer
              Company Firm – Unit II is expanding its manufacturing capabilities into liquid fertilizers and
              biostimulant products for domestic, Pan-India and international markets.
            </p>
          </div>

          <ul className="mx-auto mt-12 grid max-w-[1000px] grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 lg:grid-cols-4 lg:gap-x-4">
            {[
              { icon: "award", label: "Established Experience" },
              { icon: "factory", label: "Manufacturing Infrastructure" },
              { icon: "flask", label: "Product Development" },
              { icon: "handshake", label: "Customer-Focused Approach" },
            ].map((item) => (
              <li
                key={item.label}
                data-icon-trigger
                className="flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-center sm:text-left"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-50">
                  <InViewIcon
                    name={item.icon as "award" | "factory" | "flask" | "handshake"}
                    className="size-5 text-brand-600"
                    strokeWidth={1.6}
                  />
                </span>
                <span className="text-[13.5px] font-medium leading-snug text-ink">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* At a glance */}
      <section aria-label="Company at a glance" className="border-y border-line bg-brand-50">
        <Reveal>
          <div className="container-page grid grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="px-4 py-8 text-center sm:py-12">
              <p className="text-[38px] font-semibold leading-none tracking-[-0.035em] text-brand-800 sm:text-[48px]">
                <span className="mr-2 text-[15px] font-medium tracking-normal text-muted sm:text-[16px]">Since</span>
                <CountUp start={1950} end={1975} duration={1000} />
              </p>
              <p className="mt-3 text-[13.5px] text-muted">Built on fertilizer manufacturing experience</p>
            </div>
            <div className="px-4 py-8 text-center sm:py-12">
              <p className="text-[38px] font-semibold leading-none tracking-[-0.035em] text-brand-800 sm:text-[48px]">
                <CountUp start={0} end={50} duration={1000} suffix="+ Years" />
              </p>
              <p className="mt-3 text-[13.5px] text-muted">Of fertilizer industry experience</p>
            </div>
            <div className="flex flex-col justify-center px-4 py-8 text-center sm:py-12">
              <p className="text-[20px] font-semibold leading-snug tracking-[-0.02em] text-brand-800 sm:text-[22px]">
                Domestic · Pan-India · International
              </p>
              <p className="mt-3 text-[13.5px] text-muted">Markets we serve</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* About */}
      <section className="section-padding bg-white">
        <Reveal>
          <div className="container-page grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div>
              <h2 className="t-h2">About Our Company</h2>
              <p className="t-body mt-5">
                Velmurugan Fertilizer Company Firm – Unit II, based in Villupuram, Tamil Nadu, India, builds upon our
                long-standing experience in the fertilizer industry and represents our expanding manufacturing
                capabilities and product portfolio.
              </p>
              <p className="t-body mt-4">
                With an established foundation in granulated fertilizer manufacturing, we are expanding into liquid
                fertilizer manufacturing and biostimulant products, focusing on specialty products, manufacturing
                capabilities and evolving customer requirements.
              </p>
              <p className="t-body mt-4">
                Our objective is to combine our industry experience, manufacturing infrastructure and product
                development capabilities to serve agricultural and fertilizer markets in India and internationally.
              </p>
              <div className="mt-8">
                <Button href="/about">Our Story</Button>
              </div>
            </div>
            <div className="art-frame aspect-[4/3] sm:aspect-[16/10]">
              <Image
                src="/images/about-soil.jpg"
                alt="Young crop seedling growing in enriched soil"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Key Highlights */}
      <section className="section-padding border-t border-line bg-brand-50">
        <Reveal>
          <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <h2 className="t-h2 lg:sticky lg:top-28 lg:self-start">Key Highlights</h2>
            <ol className="grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
              {KEY_HIGHLIGHTS.map((item, i) => (
                <li key={item} className="flex items-baseline gap-4 border-b border-line py-5">
                  <span aria-hidden="true" className="w-6 shrink-0 text-[12px] font-semibold tabular-nums text-brand-600">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15.5px] font-medium leading-snug tracking-[-0.005em] text-ink">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      {/* Product Range */}
      <section className="section-padding bg-white">
        <Reveal>
          <div className="container-page">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-[640px]">
                <h2 className="t-h2">Our Products</h2>
                <p className="t-lead mt-4">
                  Liquid fertilizers, biostimulants and specialty products for agricultural applications and evolving
                  market requirements.
                </p>
              </div>
              <Link
                href="/products"
                className="group inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap text-[14.5px] font-medium text-brand-600 hover:text-brand-800"
              >
                View All Products
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </div>

            <ul className="stagger-grid mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6 lg:mt-12">
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.name} className="card-soft group overflow-hidden">
                  <Link href={cat.href} className="flex h-full flex-row items-stretch sm:flex-col">
                    <div className="relative aspect-square w-[38%] shrink-0 overflow-hidden bg-brand-50 sm:aspect-[4/3] sm:w-full">
                      <Image
                        src={cat.src}
                        alt={cat.name}
                        fill
                        sizes="(min-width: 640px) 33vw, 38vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-1 items-center justify-between gap-3 px-4 py-4 sm:px-5">
                      <h3 className="text-[15.5px] font-semibold tracking-[-0.01em] text-ink">{cat.name}</h3>
                      <span
                        aria-hidden="true"
                        className="text-brand-600 transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Manufacturing */}
      <section className="section-padding border-t border-line bg-brand-50">
        <Reveal>
          <div className="container-page grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div className="art-frame order-last aspect-[4/3] sm:aspect-[16/10] lg:order-first">
              <Image
                src="/images/hero-tank.jpg"
                alt="Process reactors and utilities inside the Unit II facility"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="t-h2">Manufacturing &amp; Unit II</h2>
              <p className="t-body mt-5">
                Our manufacturing facility is equipped with process infrastructure for reaction, mixing, filtration,
                separation, drying, liquid formulation and related manufacturing operations.
              </p>
              <div className="mt-8">
                <Button href="/manufacturing">Explore Manufacturing</Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Domestic & International Business */}
      <section className="bg-white py-14 sm:py-20">
        <Reveal>
          <div className="container-page">
            <div className="flex flex-col items-start justify-between gap-7 rounded-[20px] border border-line bg-white p-7 sm:p-10 md:flex-row md:items-center">
              <div className="max-w-[640px]">
                <h2 className="text-[24px] font-semibold leading-[1.15] tracking-[-0.022em] text-brand-800 sm:text-[30px]">
                  Serving Agricultural Markets in India and Abroad
                </h2>
                <p className="t-body mt-3">
                  We aim to strengthen our presence across India while expanding our business opportunities in
                  international markets.
                </p>
              </div>
              <Button href="/international-business" variant="outline" className="shrink-0">
                Domestic &amp; International Business
              </Button>
            </div>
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

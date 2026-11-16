import type { Metadata } from "next";
import Image from "next/image";
import {
  ChartNoAxesColumn,
  Eye,
  Factory,
  Globe,
  Leaf,
  Settings,
  Target,
} from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/Button";
import {
  ShapeBotanicalBloom,
  ShapeLeafBlade,
  ShapeFieldWave,
  ShapeOrganicPebble,
  ShapeRosetteBloom,
} from "@/components/ui/ShapesGallery";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Velmurugan Fertiliser Company is an established fertiliser manufacturer in Villupuram, Tamil Nadu with more than 50 years of industry experience.",
};

const JOURNEY = [
  { icon: Leaf, years: "1970+", text: "Foundations in Fertilizer Trading" },
  { icon: Factory, years: "1980-1990", text: "Manufacturing Plant Commissioning" },
  { icon: Settings, years: "2000-2010", text: "Product Portfolio Expansion" },
  { icon: Globe, years: "2010-2020", text: "Pan-India Distribution Network" },
  { icon: ChartNoAxesColumn, years: "2020+", text: "Unit II & Specialty Formulations" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About Us"
        title="About Us"
        subtitle="A Strong Legacy. A Healthier Tomorrow."
        description="Velmurugan Fertiliser Company combines 50+ years of agronomic expertise with modern manufacturing to supply high-performance crop nutrition."
        cta={{ label: "Our Journey", href: "#journey" }}
        image={{
          src: "/images/hero-plant-about.jpg",
          alt: "Aerial view of manufacturing complex and farmland",
          position: "center",
        }}
      />

      {/* Company Overview */}
      <section id="overview" className="section-padding bg-white">
        <div className="container-page grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative">
            <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
              Company Overview
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-muted">
              Headquartered in Villupuram, Tamil Nadu, we engineer crop nutrition solutions supporting domestic agricultural growth alongside emerging international markets.
            </p>
            <div className="mt-6">
              <Button href="/infrastructure">Explore Infrastructure</Button>
            </div>
          </div>

          <div className="relative">
            {/* Shapes Gallery botanical pair framing team photography */}
            <ShapeBotanicalBloom className="absolute -bottom-10 -right-10 -z-10 text-brand-500/[0.22] sm:text-brand-600/[0.18]" size={270} />
            <ShapeLeafBlade className="absolute -left-7 -top-7 -z-10 hidden text-brand-600/[0.20] sm:block" size={150} />
            <div className="relative z-10 aspect-[16/10] overflow-hidden rounded-md border border-line shadow-sm">
              <Image
                src="/images/about-team.jpg"
                alt="Velmurugan technical and management team in discussions"
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section id="journey" className="relative isolate overflow-hidden section-padding border-t border-line bg-brand-50/40">
        <ShapeFieldWave className="absolute right-4 top-2 -z-10 hidden text-brand-600/[0.14] lg:block" size={290} />
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
                Our Journey
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Five decades of continuous agronomic research, plant modernization, and dedicated partnership with growers.
              </p>
            </div>
            <Button href="/manufacturing" variant="outline" size="sm" className="shrink-0">
              Explore Manufacturing
            </Button>
          </div>

          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {JOURNEY.map(({ icon: Icon, years, text }) => (
              <li key={years} className="card-soft flex flex-col p-5">
                <span className="flex size-10 items-center justify-center rounded-md bg-brand-50 text-brand-600">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.5} />
                </span>
                <p className="mt-3 text-[16px] font-semibold text-brand-800">{years}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="values" className="relative isolate overflow-hidden section-padding border-t border-line bg-white">
        <ShapeOrganicPebble className="absolute right-12 top-6 -z-10 hidden text-brand-600/[0.18] md:block" size={240} />
        <ShapeRosetteBloom className="absolute -left-10 -bottom-10 -z-10 hidden text-brand-600/[0.12] sm:block" size={210} />
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
                Vision &amp; Mission
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Dedicated to sustainable farming through scientifically balanced nutrient formulations and dependable corporate governance.
              </p>
            </div>
            <Button href="/contact" size="sm" className="shrink-0">
              Get in Touch
            </Button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article className="card-soft p-6">
              <h3 className="flex items-center gap-3 text-[18px] font-semibold text-brand-800">
                <Eye aria-hidden="true" className="size-5 text-brand-600" strokeWidth={1.6} />
                Our Vision
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.65] text-muted">
                To be a reliable and technically capable fertilizer manufacturing partner, known for quality products and customer-focused solutions.
              </p>
            </article>

            <article className="card-soft p-6">
              <h3 className="flex items-center gap-3 text-[18px] font-semibold text-brand-800">
                <Target aria-hidden="true" className="size-5 text-brand-600" strokeWidth={1.6} />
                Our Mission
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.65] text-muted">
                To manufacture and supply quality nutrient products with clear specifications, reliable delivery, and a commitment to farmer success.
              </p>
            </article>
          </div>
        </div>
      </section>

      <CtaBand
        title="Let’s Grow a Healthier Tomorrow"
        text="Partner with us for proven fertilizer solutions and long-term agricultural sustainability."
        primary={{ label: "Enquire Now", href: "/contact#enquiry" }}
        image="/images/cta-field-about.jpg"
      />
    </>
  );
}

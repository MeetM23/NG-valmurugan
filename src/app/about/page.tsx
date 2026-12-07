import type { Metadata } from "next";
import Image from "next/image";
import { Eye, Leaf, Target } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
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
    "Velmurugan Fertilizer Company Firm is a fertilizer manufacturing company based in Villupuram, Tamil Nadu, India, with more than 50 years of experience in the fertilizer industry.",
};

const EXPERIENCE = [
  "More than 50 years in the fertilizer industry.",
  "Established experience in granulated fertilizer manufacturing.",
  "Knowledge of fertilizer raw materials and manufacturing processes.",
  "Product development based on market and customer requirements.",
  "Expansion into liquid fertilizer manufacturing.",
  "Biostimulant product formulation and manufacturing.",
  "Serving domestic and international market requirements.",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About Us"
        title="About Us"
        subtitle="Who We Are"
        description="A fertilizer manufacturing company based in Villupuram, Tamil Nadu, India, with more than 50 years of experience in the fertilizer industry."
        cta={{ label: "Our Experience", href: "#journey" }}
        image={{
          src: "/images/hero-plant-about.jpg",
          alt: "Aerial view of manufacturing complex and farmland",
          position: "center",
        }}
      />

      {/* Who We Are */}
      <section id="overview" className="section-padding bg-white">
        <Reveal>
          <div className="container-page grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative">
            <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
              Who We Are
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-muted">
              Velmurugan Fertilizer Company Firm is a fertilizer manufacturing company based in Villupuram, Tamil Nadu,
              India, with more than 50 years of experience in the fertilizer industry.
            </p>
            <p className="mt-3 text-[15px] leading-[1.7] text-muted">
              Since 1975, we have built our foundation through our experience in fertilizer manufacturing,
              understanding agricultural requirements, product development and serving the fertilizer market.
            </p>
            <p className="mt-3 text-[15px] leading-[1.7] text-muted">
              Building on our established experience, we continue to expand our product portfolio in fertilizers,
              specialty nutrient products, liquid fertilizers and biostimulant products to meet the evolving
              requirements of agriculture and our customers.
            </p>
            <div className="mt-6">
              <Button href="/manufacturing">Explore Manufacturing</Button>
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
        </Reveal>
      </section>

      {/* Our Experience */}
      <section id="journey" className="relative isolate overflow-hidden section-padding border-t border-line bg-brand-50/40">
        <ShapeFieldWave className="absolute right-4 top-2 -z-10 hidden text-brand-600/[0.14] lg:block" size={290} />
        <Reveal>
          <div className="container-page">
          <div className="max-w-[760px]">
            <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
              Our Experience
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              Our long-standing experience in the fertilizer industry has given us practical knowledge of
              manufacturing processes, raw materials, product quality and market requirements. Our experience includes:
            </p>
          </div>

          <ul className="stagger-grid mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {EXPERIENCE.map((text) => (
              <li key={text} className="card-soft flex items-start gap-3 p-5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-brand-50 text-brand-600">
                  <Leaf aria-hidden="true" className="size-4" strokeWidth={1.6} />
                </span>
                <p className="text-[14px] leading-relaxed text-ink">{text}</p>
              </li>
            ))}
          </ul>
        </div>
        </Reveal>
      </section>

      {/* Vision & Mission */}
      <section id="values" className="relative isolate overflow-hidden section-padding border-t border-line bg-white">
        <ShapeOrganicPebble className="absolute right-12 top-6 -z-10 hidden text-brand-600/[0.18] md:block" size={240} />
        <ShapeRosetteBloom className="absolute -left-10 -bottom-10 -z-10 hidden text-brand-600/[0.12] sm:block" size={210} />
        <Reveal>
          <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-[28px] font-semibold leading-tight text-brand-800 sm:text-[34px]">
              Vision &amp; Mission
            </h2>
            <Button href="/contact" size="sm" className="shrink-0">
              Get in Touch
            </Button>
          </div>

          <div className="stagger-grid mt-8 grid gap-6 md:grid-cols-2">
            <article className="card-soft p-6">
              <h3 className="flex items-center gap-3 text-[18px] font-semibold text-brand-800">
                <Eye aria-hidden="true" className="size-5 text-brand-600" strokeWidth={1.6} />
                Our Vision
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.65] text-muted">
                To become a trusted fertilizer manufacturing company recognized for our industry experience,
                manufacturing capabilities, quality products, biostimulant solutions and long-term business relationships.
              </p>
            </article>

            <article className="card-soft p-6">
              <h3 className="flex items-center gap-3 text-[18px] font-semibold text-brand-800">
                <Target aria-hidden="true" className="size-5 text-brand-600" strokeWidth={1.6} />
                Our Mission
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.65] text-muted">
                To develop and manufacture reliable fertilizer and biostimulant products by combining our industry
                experience, manufacturing capabilities and customer-focused approach, while continuously adapting to
                the evolving needs of agriculture and fertilizer markets.
              </p>
            </article>
          </div>
        </div>
        </Reveal>
      </section>

      <CtaBand
        title="Let’s Connect"
        text="We welcome enquiries from distributors, dealers, agricultural companies, importers and business partners."
        primary={{ label: "Enquire Now", href: "/contact#enquiry" }}
        image="/images/cta-field-about.jpg"
      />
    </>
  );
}

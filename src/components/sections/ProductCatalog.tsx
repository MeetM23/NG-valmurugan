"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Blend,
  CheckCircle2,
  Droplets,
  FlaskConical,
  Package,
  Sprout,
  TrendingUp,
} from "lucide-react";
import { BotanicalLeafArc } from "@/components/ui/DecorativeShapes";

const TABS = [
  { id: "all", label: "All Products" },
  { id: "granulated", label: "Granulated NPK" },
  { id: "organic", label: "Organic & Soil Conditioners" },
  { id: "potash", label: "Potash & Value Added" },
  { id: "water-soluble", label: "Water-Soluble" },
  { id: "liquids", label: "Specialty Liquids" },
  { id: "bio-stimulants", label: "Bio-Stimulants" },
  { id: "custom", label: "Custom Formulations" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const SECTION_IDS = TABS.filter((t) => t.id !== "all").map((t) => t.id);

function CategorySection({
  id,
  shaded = false,
  title,
  description,
  benefit,
  cta,
  children,
}: {
  id: string;
  shaded?: boolean;
  title: string;
  description: string;
  benefit: string;
  cta: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`relative isolate overflow-hidden scroll-mt-[132px] border-t border-line py-12 lg:py-14 ${shaded ? "bg-[#f7f9f7]" : "bg-white"}`}
    >
      <div className="container-page grid gap-8 lg:grid-cols-[290px_1fr] lg:items-start">
        <div className="relative lg:sticky lg:top-[140px]">
          <BotanicalLeafArc className="absolute -left-8 -top-8 -z-10 hidden text-brand-600/[0.14] lg:block" size={160} />
          <span aria-hidden className="block h-[2px] w-8 bg-brand-600" />
          <h2 className="mt-3 text-[22px] font-semibold leading-snug text-ink">{title}</h2>
          <p className="mt-2.5 text-[14px] leading-[1.65] text-muted">{description}</p>
          <p className="mt-3.5 flex items-start gap-2 text-[13px] font-medium leading-snug text-brand-800">
            <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600" />
            <span>{benefit}</span>
          </p>
          <Link
            href="/contact#enquiry"
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-[4px] bg-brand-600 px-4 text-[13px] font-medium text-white transition-colors hover:bg-brand-700"
          >
            {cta}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

function ProductCard({
  img,
  title,
  text,
  pack,
  cover = false,
}: {
  img: string;
  title: string;
  text: string;
  pack?: string;
  cover?: boolean;
}) {
  return (
    <li className="card-soft group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md">
      <div className={`relative w-full overflow-hidden ${cover ? "aspect-[16/10] bg-brand-50/40" : "h-[140px] bg-white p-3"}`}>
        <Image
          src={img}
          alt={title}
          fill
          sizes="(min-width: 1280px) 18vw, (min-width: 640px) 45vw, 90vw"
          className={cover ? "object-cover transition-transform duration-300 group-hover:scale-[1.03]" : "object-contain p-2"}
        />
      </div>
      <div className="flex flex-1 flex-col border-t border-line/70 p-4">
        <h3 className="text-[14.5px] font-semibold leading-snug text-ink">{title}</h3>
        <p className="mt-1.5 flex-1 text-[13px] leading-snug text-muted">{text}</p>
        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-line/60 pt-2.5">
          <span className="text-[12px] font-medium text-ink/80">{pack ?? "Standard Packaging"}</span>
          <Link
            href="/contact#enquiry"
            aria-label={`Enquire about ${title}`}
            className="inline-flex items-center gap-1 text-[12px] font-medium text-brand-600 transition-colors hover:text-brand-800"
          >
            Enquire
            <ArrowRight aria-hidden className="size-3.5" />
          </Link>
        </div>
      </div>
    </li>
  );
}

const NPK = [
  { img: "/images/npk-1.jpg", title: "NPK 17:17:17", text: "Balanced nutrition for better yield." },
  { img: "/images/npk-2.jpg", title: "NPK 12:12:12", text: "Essential nutrients for all crops." },
  { img: "/images/npk-3.jpg", title: "NPK 20:20:0", text: "High nitrogen & phosphorous for vigorous growth." },
  { img: "/images/npk-4.jpg", title: "NPK 20:0:10", text: "High nitrogen & potassium for enhanced crop quality." },
];

const ORGANIC = [
  { img: "/images/org-prom.jpg", title: "PROM", text: "Phosphate Rich Organic Manure" },
  { img: "/images/org-cms.jpg", title: "CMS", text: "Calcium Magnesium Soil Conditioner" },
  { img: "/images/org-manure.jpg", title: "Organic Manure", text: "For healthier soil and sustainable growth." },
  { img: "/images/org-neem.jpg", title: "Neem Cake", text: "Natural soil enhancer and pest deterrent." },
  { img: "/images/org-npk-natural.jpg", title: "NPK Natural Fertilizer", text: "Organic enriched fertilizer for improved soil health." },
];

const LIQUIDS = [
  { img: "/images/liq-primary.jpg", title: "Primary Nutrient Liquids", text: "Balanced N, P, K liquid formulations for rapid uptake." },
  { img: "/images/liq-secondary.jpg", title: "Secondary Nutrient Liquids", text: "Calcium, Magnesium, and Sulphur (Ca, Mg, S) nutrition." },
  { img: "/images/liq-micro.jpg", title: "Micronutrient Liquids", text: "Essential Fe, Zn, Mn, Cu, B, and Mo trace elements." },
  { img: "/images/liq-specialty.jpg", title: "Specialty NPK Liquids", text: "Crop-stage custom liquid formulations." },
];

const BIO = [
  { img: "/images/bio-humic.jpg", title: "Humic-Based Products", text: "Enhances root development and nutrient availability." },
  { img: "/images/bio-seaweed.jpg", title: "Seaweed Products", text: "Natural marine extracts for plant vitality and resilience." },
  { img: "/images/bio-amino.jpg", title: "Amino Acid / Protein Hydrolysates", text: "Supports stress recovery and active crop growth." },
  { img: "/images/bio-other.jpg", title: "Other Plant Support Solutions", text: "Targeted bio-support for improved crop quality." },
];

const CUSTOM = [
  {
    icon: FlaskConical,
    title: "Custom Nutrient Formulations",
    text: "Tailor-made nutrient ratios developed to your exact specification.",
  },
  {
    icon: Package,
    title: "OEM / Private Label Manufacturing",
    text: "Confidential contract manufacturing under your own brand.",
  },
  {
    icon: Sprout,
    title: "Crop & Soil Specific Solutions",
    text: "Formulations adapted to regional soil profiles and crop stages.",
  },
  {
    icon: Blend,
    title: "Flexible Packaging Options",
    text: "Bulk, commercial, and retail pack sizes for domestic or export.",
  },
];

export function ProductCatalog() {
  const [active, setActive] = useState<TabId>("all");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target.id) {
          setActive(visible.target.id as TabId);
        }
      },
      { rootMargin: "-150px 0px -65% 0px", threshold: 0 }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const handleSelect = (id: TabId) => {
    setActive(id);
    if (id === "all") {
      document.getElementById("catalog-top")?.scrollIntoView({ behavior: "smooth" });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="catalog-top" className="scroll-mt-[72px]">
      {/* Sticky single-row category navigation */}
      <nav
        aria-label="Product categories"
        className="sticky top-[72px] z-30 border-b border-line bg-white/95 backdrop-blur-sm"
      >
        <div className="container-page">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto py-3">
            {TABS.map((t) => {
              const isCurrent = active === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleSelect(t.id)}
                  aria-current={isCurrent ? "true" : undefined}
                  className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                    isCurrent
                      ? "border-brand-600 bg-brand-600 text-white"
                      : "border-line bg-white text-ink hover:border-brand-600 hover:text-brand-600"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <CategorySection
        id="granulated"
        title="Granulated NPK Fertilizers"
        description="Balanced granulated NPK fertilisers designed to enhance soil fertility, promote healthy growth, and deliver consistent yields."
        benefit="Uniform granule size for even field application."
        cta="Enquire NPK Products"
      >
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {NPK.map((p) => (
            <ProductCard key={p.title} {...p} pack="50 kg (HDPE Bag)" />
          ))}
        </ul>
      </CategorySection>

      <CategorySection
        id="organic"
        shaded
        title="Organic Fertilizers & Soil Conditioners"
        description="Organic fertilisers and soil conditioners that improve soil structure, enhance nutrient availability, and support long-term soil health."
        benefit="Improves organic matter and soil microbial activity."
        cta="Enquire Organic Products"
      >
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ORGANIC.map((p) => (
            <ProductCard key={p.title} {...p} />
          ))}
        </ul>
      </CategorySection>

      <CategorySection
        id="potash"
        title="Potash & Value-Added Fertilizers"
        description="Value-added potash products to strengthen crop structure, improve produce quality, and increase stress tolerance."
        benefit="Supports higher yields under varying field conditions."
        cta="Enquire Potash Products"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <ul className="contents">
            <ProductCard
              img="/images/pdm.jpg"
              title="Potash Derived from Molasses (PDM)"
              text="Potassium 14.5% (Min) — enhances plant strength and crop quality."
              pack="50 kg (Woven Bag)"
            />
          </ul>
          <div className="card-soft flex flex-col justify-center p-5">
            <div className="flex items-center gap-2.5 text-[14px] font-semibold text-ink">
              <TrendingUp aria-hidden className="size-5 text-brand-600" />
              Key Agronomic Benefits
            </div>
            <ul className="mt-4 space-y-2.5 text-[13px] text-muted">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 aria-hidden className="size-4 shrink-0 text-brand-600" />
                Improves plant strength and root vigour
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 aria-hidden className="size-4 shrink-0 text-brand-600" />
                Enhances produce quality and weight
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 aria-hidden className="size-4 shrink-0 text-brand-600" />
                Better tolerance to drought and weather stress
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 aria-hidden className="size-4 shrink-0 text-brand-600" />
                Derived from natural molasses resources
              </li>
            </ul>
          </div>
        </div>
      </CategorySection>

      <CategorySection
        id="water-soluble"
        shaded
        title="Water-Soluble Fertilizers"
        description="High-purity water-soluble fertilisers engineered for drip fertigation and foliar application in high-value crops."
        benefit="100% water-soluble for rapid nutrient uptake."
        cta="Enquire Water-Soluble"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <ul className="contents">
            <ProductCard
              img="/images/potassium-nitrate.jpg"
              title="Potassium Nitrate 13:0:45"
              text="High-purity water-soluble fertilizer for fertigation and foliar spray."
              pack="1 kg & 25 kg Bags"
            />
          </ul>
          <div className="card-soft flex flex-col justify-center p-5">
            <div className="flex items-center gap-2.5 text-[14px] font-semibold text-ink">
              <Droplets aria-hidden className="size-5 text-brand-600" />
              Specifications &amp; Highlights
            </div>
            <ul className="mt-4 space-y-2.5 text-[13px] text-muted">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 aria-hidden className="size-4 shrink-0 text-brand-600" />
                100% water soluble — zero clogging in drip systems
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 aria-hidden className="size-4 shrink-0 text-brand-600" />
                High purity grade for fertigation and foliar use
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 aria-hidden className="size-4 shrink-0 text-brand-600" />
                Ideal for horticulture, fruits, and greenhouse crops
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 aria-hidden className="size-4 shrink-0 text-brand-600" />
                Available in 1 kg and 25 kg moisture-barrier packs
              </li>
            </ul>
          </div>
        </div>
      </CategorySection>

      <CategorySection
        id="liquids"
        title="Specialty Liquid Fertilizers"
        description="Targeted liquid nutrient formulations designed to meet specific crop-stage requirements and improve nutrient efficiency."
        benefit="Fast absorption for foliar and fertigation programmes."
        cta="Explore Liquid Products"
      >
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {LIQUIDS.map((p) => (
            <ProductCard key={p.title} {...p} pack="Liquid Formulation" cover />
          ))}
        </ul>
      </CategorySection>

      <CategorySection
        id="bio-stimulants"
        shaded
        title="Bio-Stimulants & Plant Support"
        description="Natural bio-stimulant and plant support solutions that improve nutrient uptake, boost stress tolerance, and enhance yield."
        benefit="Supports stronger root growth and abiotic stress resilience."
        cta="Explore Bio-Stimulants"
      >
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {BIO.map((p) => (
            <ProductCard key={p.title} {...p} pack="Bio-Support Range" cover />
          ))}
        </ul>
      </CategorySection>

      <CategorySection
        id="custom"
        title="Custom Formulations / OEM & Private Label"
        description="We develop tailor-made fertiliser and nutrient solutions as per your crop, soil, and market requirements, with OEM and private label support."
        benefit="Confidential formulation, testing, and flexible packaging."
        cta="Discuss Your Requirement"
      >
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {CUSTOM.map(({ icon: Icon, title, text }) => (
            <li key={title} className="card-soft flex h-full flex-col p-5">
              <span className="flex size-11 items-center justify-center rounded-md bg-brand-50 text-brand-600">
                <Icon aria-hidden className="size-5" strokeWidth={1.6} />
              </span>
              <h3 className="mt-4 text-[14.5px] font-semibold leading-snug text-ink">{title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </CategorySection>
    </div>
  );
}

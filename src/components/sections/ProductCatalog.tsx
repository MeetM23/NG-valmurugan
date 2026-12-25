"use client";

import { InViewIcon } from "@/components/ui/InViewIcon";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

const TABS = [
  { id: "all", label: "All Products" },
  { id: "liquid-fertilizers", label: "Liquid Fertilizers" },
  { id: "biostimulants", label: "Biostimulant Products" },
  { id: "specialty", label: "Specific Fertilizer & Specialty" },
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
  benefit?: string;
  cta: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`relative isolate overflow-hidden scroll-mt-[132px] border-t border-line py-14 sm:py-16 lg:py-20 ${shaded ? "bg-brand-50" : "bg-white"}`}
    >
      <div className="container-page grid gap-8 lg:grid-cols-[300px_1fr] lg:items-start lg:gap-14">
        <div className="relative lg:sticky lg:top-[140px]">
          <h2 className="text-[24px] font-semibold leading-[1.15] tracking-[-0.022em] text-brand-800 sm:text-[28px]">{title}</h2>
          <p className="mt-3 text-[14.5px] leading-[1.7] text-muted">{description}</p>
          {benefit && (
            <p data-icon-trigger className="mt-3.5 flex items-start gap-2 text-[13px] font-medium leading-snug text-brand-800">
              <InViewIcon name="check" aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600" />
              <span>{benefit}</span>
            </p>
          )}
          <Link
            href="/contact#enquiry"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-brand-600 px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-brand-800"
          >
            {cta}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
        <div className="min-w-0">
          <Reveal>{children}</Reveal>
        </div>
      </div>
    </section>
  );
}

/** A plain item, or an item with a short description shown beneath it. */
type GroupItem = string | { name: string; text: string };

interface Group {
  title: string;
  note?: string;
  items: GroupItem[];
  img?: string;
  /** Spans two columns on wider screens; used for cards whose items carry descriptions. */
  wide?: boolean;
}

function GroupCard({ title, note, items, img, wide }: Group) {
  const detailed = items.some((i) => typeof i !== "string");
  return (
    <li className={`card-soft group flex h-full flex-col overflow-hidden ${wide ? "sm:col-span-2 xl:col-span-3" : ""}`}>
      {img && (
        <div className={`relative w-full overflow-hidden bg-brand-50/40 ${wide ? "aspect-[16/9]" : "aspect-[16/8]"}`}>
          <Image
            src={img}
            alt={title}
            fill
            sizes={wide ? "(min-width: 1024px) 60vw, 95vw" : "(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 90vw"}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>
      )}
      <div className={`flex flex-1 flex-col ${wide ? "p-5 sm:p-6" : "p-5"}`}>
        <h3 className="text-[16px] font-semibold leading-snug tracking-[-0.01em] text-ink">{title}</h3>
        {note && <p className="mt-1 text-[12.5px] leading-snug text-muted">{note}</p>}
        <ul
          className={
            detailed
              ? `mt-5 grid gap-x-8 gap-y-5 text-[13.5px] leading-snug text-muted ${wide ? "sm:grid-cols-2" : ""}`
              : "mt-4 space-y-2 text-[13.5px] leading-snug text-muted"
          }
        >
          {items.map((i) => {
            const name = typeof i === "string" ? i : i.name;
            return (
              <li key={name} data-icon-trigger className="flex items-start gap-2">
                <InViewIcon name="check" aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
                {typeof i === "string" ? (
                  <span>{i}</span>
                ) : (
                  <span>
                    <span className="block text-[14px] font-semibold leading-snug text-ink">{i.name}</span>
                    <span className="mt-1 block leading-[1.6]">{i.text}</span>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}

const LIQUID_FERTILIZERS: Group[] = [
  {
    title: "Product Categories",
    img: "/images/liquid-fertilizers.jpg",
    items: [
      "Primary Nutrient Fertilizers",
      "Secondary Nutrient Fertilizers",
      "Micronutrient Fertilizers",
      "Specialty Nutrient Formulations",
      "NPK Liquid Fertilizer Formulations",
      "Customized Liquid Fertilizer Products",
    ],
  },
];

const BIOSTIMULANTS: Group[] = [
  {
    title: "Humic & Fulvic Acid and Their Derivatives",
    img: "/images/bio-humic.jpg",
    wide: true,
    items: [
      {
        name: "Liquid Humic Acid Products",
        text: "Liquid Humic Acid formulations developed for agricultural applications and crop management programmes. These products provide humic substances in liquid form and are designed to support soil properties, nutrient utilisation and root-zone management.",
      },
      {
        name: "Liquid Humic & Fulvic Acid Products",
        text: "Combined Humic and Fulvic Acid liquid formulations developed to support agricultural nutrient management and crop development. These formulations bring together humic and fulvic fractions in liquid form for different agricultural applications.",
      },
      {
        name: "Liquid Humates & Humic Substance Products",
        text: "Specialised liquid humate and humic substance formulations designed for different crop and soil management requirements. These products offer formulation options for agricultural applications based on their composition and concentration.",
      },
      {
        name: "Powder & Humalite Products",
        text: "Powder-form humic acid, combined humic and fulvic acid, and Humalite formulations developed for agricultural applications. These products provide different concentration options and physical characteristics to meet varied formulation and application requirements.",
      },
      {
        name: "Granular & Granular Powder Products",
        text: "Granular humic acid and humic substance formulations developed for convenient soil application. The range also includes Humalite-based granular powder products for agricultural use.",
      },
      {
        name: "Humic & Fulvic Acid Crystal Products",
        text: "Crystal-form Humic and Fulvic Acid formulations developed for specialised agricultural applications. Product solubility and application suitability are determined by the individual formulation specifications.",
      },
    ],
  },
  {
    title: "Seaweed Extract Products",
    img: "/images/bio-seaweed.jpg",
    wide: true,
    items: [
      {
        name: "Liquid Seaweed Extract",
        text: "Liquid seaweed formulations derived from different seaweed species, developed for agricultural applications and crop-specific nutrient management programmes.",
      },
      {
        name: "Powder Seaweed Extract",
        text: "Powder-form seaweed extracts designed for agricultural use, offering convenient handling and formulation flexibility.",
      },
      {
        name: "Granular Seaweed Extract",
        text: "Granular seaweed formulations developed for soil application and agricultural crop management programmes.",
      },
      {
        name: "Seaweed Extract Flakes",
        text: "Flake-form seaweed extract products intended for further agricultural formulation and application, subject to their solubility and product specifications.",
      },
    ],
  },
  {
    title: "Botanical Extract Products",
    img: "/images/bio-botanical.jpg",
    items: ["Plant Extract Formulations", "Botanical-Based Agricultural Products", "Selected Plant-Derived Extracts"],
  },
  {
    title: "Amino Acids & Protein Hydrolysates",
    img: "/images/bio-amino.jpg",
    items: [
      "Plant-Based Protein Hydrolysates",
      "Animal-Based Protein Hydrolysates",
      "Microbial-Origin Amino Acid Products",
      "Amino Acid Formulations",
      "Specialty Protein Hydrolysate Products",
    ],
  },
  {
    title: "Combined Biostimulant Formulations",
    img: "/images/bio-combined.jpg",
    items: [
      "Humic Acid & Seaweed Extract Combinations",
      "Humic Acid & Protein Hydrolysate Combinations",
      "Seaweed & Protein Hydrolysate Combinations",
      "Humic, Fulvic & Seaweed Combinations",
      "Botanical & Seaweed Combinations",
      "Multi-Component Biostimulant Formulations",
    ],
  },
  {
    title: "Cell-Free Microbial & Enzyme Products",
    img: "/images/bio-cellfree.jpg",
    items: ["Cell-Free Microbial Extracts", "Microbial-Derived Products", "Enzyme-Based Formulations", "Specialty Biochemical Products"],
  },
  {
    title: "Live Microbial Products",
    img: "/images/bio-microbial.jpg",
    items: ["Microbial-Based Products", "Microbial Consortia", "Beneficial Microorganism Formulations", "Yeast-Based Products"],
  },
  {
    title: "Specialty Biochemical Products",
    img: "/images/bio-biochemical.jpg",
    items: ["Specialty Biochemicals", "Plant-Related Biochemical Formulations", "Selected Agricultural Biochemical Products"],
  },
  {
    title: "Vitamin Products",
    img: "/images/bio-vitamin.jpg",
    items: ["Vitamin-Based Formulations", "Specialty Vitamin Products for Agricultural Applications"],
  },
  {
    title: "Antioxidant Products",
    img: "/images/bio-antioxidant.jpg",
    items: ["Antioxidant-Based Formulations", "Specialty Antioxidant Products"],
  },
  {
    title: "Anti-Transpirant Products",
    img: "/images/bio-antitranspirant.jpg",
    items: ["Anti-Transpirant Formulations", "Specialty Plant Care Products"],
  },
];

interface ManufacturedProduct {
  title: string;
  img: string;
  imgAlt: string;
  subtitle?: string;
  description: string;
  features: string[];
  applicationsLabel: string;
  applications: string[];
}

const SPECIFIC_PRODUCTS: ManufacturedProduct[] = [
  {
    title: "Potassium Nitrate",
    img: "/images/potassium-nitrate.jpg",
    imgAlt: "White crystalline fertilizer granules in a bowl beside a beaker of water and a young plant, with crop rows behind",
    description:
      "Potassium Nitrate is a water-soluble fertilizer that supplies two essential plant nutrients, nitrogen and potassium. It is suitable for agricultural nutrient management and specialty fertilizer applications.",
    features: [
      "Supplies nitrogen and potassium.",
      "Water-soluble fertilizer product.",
      "Suitable for specialty fertilizer formulations.",
      "Provides two essential nutrients in a single product.",
      "Suitable for agricultural nutrient management.",
    ],
    applicationsLabel: "Applications",
    applications: [
      "Agricultural fertilizer formulations.",
      "Fertigation applications",
    ],
  },
  {
    title: "Dicalcium Phosphate (DCP)",
    img: "/images/dicalcium-phosphate.jpg",
    imgAlt: "A bowl of fine mineral feed powder beside a dish of grain, with a farm shed and pasture behind",
    subtitle: "Feed Grade – Animal Nutrition",
    description:
      "Dicalcium Phosphate (DCP) is a phosphorus- and calcium-containing mineral feed ingredient manufactured for the animal feed industry. It is used in feed formulations to contribute essential minerals required for animal nutrition.",
    features: [
      "Source of calcium and phosphorus.",
      "Manufactured for animal feed applications.",
      "Suitable for incorporation into animal feed formulations.",
      "Mineral ingredient for animal nutrition.",
      "Product quality based on applicable feed-grade specifications.",
    ],
    applicationsLabel: "Application",
    applications: ["Poultry feed formulations."],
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
        className="sticky top-16 z-30 border-b border-line bg-white/90 backdrop-blur-xl sm:top-[72px]"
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
                  className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
                    isCurrent
                      ? "border-brand-800 bg-brand-800 text-white"
                      : "border-line bg-white text-ink hover:border-brand-800/40 hover:text-brand-800"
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
        id="liquid-fertilizers"
        title="1. Liquid Fertilizers"
        description="We offer liquid fertilizer formulations designed to meet different crop nutrient requirements and agricultural applications. Our range includes nutrient-based formulations, specialty nutrient products and customized liquid fertilizer solutions developed according to product specifications and customer requirements."
        cta="Enquire Liquid Fertilizers"
      >
        <ul className="stagger-grid grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
          {LIQUID_FERTILIZERS.map((g) => (
            <GroupCard key={g.title} {...g} />
          ))}
        </ul>
      </CategorySection>

      <CategorySection
        id="biostimulants"
        shaded
        title="2. Biostimulant Products"
        description="Our biostimulant portfolio covers a broad range of product categories, sources and formulations for agricultural applications."
        cta="Enquire Biostimulants"
      >
        <ul className="stagger-grid grid grid-cols-1 items-start gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {BIOSTIMULANTS.map((g) => (
            <GroupCard key={g.title} {...g} />
          ))}
        </ul>
      </CategorySection>

      <CategorySection
        id="specialty"
        title="3. Specific Fertilizer & Specialty Products"
        description="Velmurugan Fertilizer Company Firm – Unit II manufactures selected fertilizer and specialty products for agricultural and animal nutrition applications."
        cta="Discuss Your Requirement"
      >
        <div>
          <h3 className="mb-4 text-[16px] font-semibold tracking-[-0.01em] text-ink">
            Our Manufactured Products
          </h3>
          <ul className="stagger-grid grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
            {SPECIFIC_PRODUCTS.map((product) => (
              <li key={product.title} className="card-soft flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[16/8] w-full overflow-hidden bg-brand-50/40">
                  <Image
                    src={product.img}
                    alt={product.imgAlt}
                    fill
                    sizes="(min-width: 1280px) 30vw, (min-width: 1024px) 28vw, 95vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                <h4 className="text-[16px] font-semibold leading-snug tracking-[-0.01em] text-ink">
                  {product.title}
                </h4>
                {product.subtitle && (
                  <p className="mt-1 text-[12.5px] font-medium text-brand-700">{product.subtitle}</p>
                )}
                <p className="mt-2.5 text-[13.5px] leading-[1.65] text-muted">{product.description}</p>

                <h5 className="mt-4 text-[12.5px] font-semibold uppercase tracking-wide text-ink">Features</h5>
                <ul className="mt-2.5 space-y-2 text-[13.5px] leading-snug text-muted">
                  {product.features.map((item) => (
                    <li key={item} data-icon-trigger className="flex items-start gap-2">
                      <InViewIcon name="check" aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h5 className="mt-4 text-[12.5px] font-semibold uppercase tracking-wide text-ink">
                  {product.applicationsLabel}
                </h5>
                <ul className="mt-2.5 space-y-2 text-[13.5px] leading-snug text-muted">
                  {product.applications.map((item) => (
                    <li key={item} data-icon-trigger className="flex items-start gap-2">
                      <InViewIcon name="check" aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </CategorySection>
    </div>
  );
}

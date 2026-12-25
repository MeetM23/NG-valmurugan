"use client";

import { InViewIcon } from "@/components/ui/InViewIcon";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ChevronRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

const TABS = [
  { id: "all", label: "All Products" },
  { id: "liquid-fertilizers", label: "Liquid Fertilizers" },
  { id: "humic-fulvic", label: "Humic & Fulvic Acid" },
  { id: "seaweed", label: "Seaweed Extract" },
  { id: "other-biostimulants", label: "Other Biostimulants" },
  { id: "specialty", label: "Specific Fertilizer & Specialty" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const SECTION_IDS = TABS.filter((t) => t.id !== "all").map((t) => t.id);

interface Group {
  title: string;
  note?: string;
  items: string[];
  img?: string;
}

interface SliderItem {
  name: string;
  text: string;
  img: string;
}

/** One card in a slider: artwork, a title, and either a description or a short checklist. */
interface SlideCard {
  key: string;
  title: string;
  img: string;
  text?: string;
  list?: string[];
}

const CTA_BUTTON =
  "inline-flex h-11 items-center gap-2 rounded-full bg-brand-600 px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-brand-800";

/** Section title: green bar, title, and a hairline that fills the row. */
function Heading({ level, children }: { level: 2 | 3; children: string }) {
  const Tag = level === 2 ? "h2" : "h3";
  return (
    <div className="flex min-w-0 flex-1 items-center gap-3">
      <span aria-hidden className="h-6 w-1 shrink-0 rounded-full bg-brand-600 sm:h-7" />
      <Tag
        className={`font-semibold leading-snug tracking-[-0.02em] text-brand-800 ${
          level === 2 ? "text-[24px] sm:text-[30px]" : "text-[18px] sm:text-[21px]"
        }`}
      >
        {children}
      </Tag>
      <span aria-hidden className="hidden h-px min-w-6 flex-1 bg-brand-800/15 sm:block" />
    </div>
  );
}

/** Swipeable, scroll-snapping slider: three cards across on desktop, two on tablet, one on phones. */
function ProductSlider({ id, title, cards }: { id: string; title: string; cards: SlideCard[] }) {
  const scroller = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [last, setLast] = useState(Math.max(0, cards.length - 1));

  const stepOf = (el: HTMLUListElement) =>
    (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;

  const measure = useCallback(() => {
    const el = scroller.current;
    if (!el || el.children.length < 2) return;
    const step = stepOf(el);
    const max = Math.max(0, Math.round((el.scrollWidth - el.clientWidth) / step));
    setLast(max);
    setIndex(Math.min(max, Math.max(0, Math.round(el.scrollLeft / step))));
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  const goTo = (i: number) => {
    const el = scroller.current;
    if (!el || el.children.length < 2) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: Math.max(0, Math.min(last, i)) * stepOf(el), behavior: reduce ? "auto" : "smooth" });
  };

  const arrow =
    "grid size-10 place-items-center rounded-full border border-line bg-white text-brand-800 transition-colors hover:border-brand-800 hover:bg-brand-800 hover:text-white disabled:pointer-events-none disabled:opacity-35";

  return (
    <div id={id} className="scroll-mt-11" role="region" aria-roledescription="carousel" aria-label={title}>
      <div className="mb-5 flex items-center gap-4">
        <Heading level={3}>{title}</Heading>
        {last > 0 && (
          <div className="flex shrink-0 gap-2">
            <button type="button" aria-label={`Previous: ${title}`} disabled={index <= 0} onClick={() => goTo(index - 1)} className={arrow}>
              <ChevronRight aria-hidden className="size-4 rotate-180" />
            </button>
            <button type="button" aria-label={`Next: ${title}`} disabled={index >= last} onClick={() => goTo(index + 1)} className={arrow}>
              <ChevronRight aria-hidden className="size-4" />
            </button>
          </div>
        )}
      </div>

      <ul
        ref={scroller}
        tabIndex={0}
        aria-label={`${title} products`}
        onScroll={measure}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto scroll-smooth px-5 pb-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600 sm:mx-0 sm:scroll-pl-0 sm:px-0"
      >
        {cards.map((card, n) => (
          <li
            key={card.key}
            aria-roledescription="slide"
            aria-label={`${n + 1} of ${cards.length}`}
            className="flex basis-[86%] shrink-0 snap-start sm:basis-[calc((100%-16px)/2)] lg:basis-[calc((100%-32px)/3)]"
          >
            <article className="card-soft group flex w-full flex-col overflow-hidden">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-50/40">
                <Image
                  src={card.img}
                  alt={card.title}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 85vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h4 className="text-[16px] font-semibold leading-snug tracking-[-0.01em] text-ink">{card.title}</h4>
                {card.text && <p className="mt-2 text-[13.5px] leading-[1.65] text-muted">{card.text}</p>}
                {card.list && (
                  <ul className="mt-3 space-y-2 text-[13.5px] leading-snug text-muted">
                    {card.list.map((i) => (
                      <li key={i} data-icon-trigger className="flex items-start gap-2">
                        <InViewIcon name="check" aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <Link
                  href="/contact#enquiry"
                  className="mt-auto inline-flex min-h-[44px] items-center gap-1.5 pt-3 text-[13.5px] font-medium text-brand-700 transition-colors hover:text-brand-800"
                >
                  Enquire about this
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
            </article>
          </li>
        ))}
      </ul>

      {last > 0 && (
        <div className="mt-4 flex justify-center gap-1.5" role="group" aria-label="Choose position">
          {Array.from({ length: last + 1 }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to position ${i + 1}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
              className="grid h-6 place-items-center px-0.5"
            >
              <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-brand-600" : "w-1.5 bg-brand-800/25"}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Section({
  id,
  shaded = false,
  title,
  description,
  children,
}: {
  id: string;
  shaded?: boolean;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-10 border-t border-line py-12 sm:py-14 lg:py-16 ${shaded ? "bg-brand-50" : "bg-white"}`}
    >
      <div className="container-page">
        <div className="flex items-center gap-4">
          <Heading level={2}>{title}</Heading>
        </div>
        <p className="mt-3 max-w-[760px] text-[14.5px] leading-[1.7] text-muted sm:text-[15px]">{description}</p>
        <div className="mt-8">
          <Reveal>{children}</Reveal>
        </div>
      </div>
    </section>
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

const HUMIC_FULVIC: SliderItem[] = [
  {
    name: "Liquid Humic Acid Products",
    img: "/images/products/humic-liquid.jpg",
    text: "Liquid Humic Acid formulations developed for agricultural applications and crop management programmes. These products provide humic substances in liquid form and are designed to support soil properties, nutrient utilisation and root-zone management.",
  },
  {
    name: "Liquid Humic & Fulvic Acid Products",
    img: "/images/products/humic-liquid-fulvic.jpg",
    text: "Combined Humic and Fulvic Acid liquid formulations developed to support agricultural nutrient management and crop development. These formulations bring together humic and fulvic fractions in liquid form for different agricultural applications.",
  },
  {
    name: "Liquid Humates & Humic Substance Products",
    img: "/images/products/humic-humates.jpg",
    text: "Specialised liquid humate and humic substance formulations designed for different crop and soil management requirements. These products offer formulation options for agricultural applications based on their composition and concentration.",
  },
  {
    name: "Powder & Humalite Products",
    img: "/images/products/humic-powder-humalite.jpg",
    text: "Powder-form humic acid, combined humic and fulvic acid, and Humalite formulations developed for agricultural applications. These products provide different concentration options and physical characteristics to meet varied formulation and application requirements.",
  },
  {
    name: "Granular & Granular Powder Products",
    img: "/images/products/humic-granular.jpg",
    text: "Granular humic acid and humic substance formulations developed for convenient soil application. The range also includes Humalite-based granular powder products for agricultural use.",
  },
  {
    name: "Humic & Fulvic Acid Crystal Products",
    img: "/images/products/humic-crystal.jpg",
    text: "Crystal-form Humic and Fulvic Acid formulations developed for specialised agricultural applications. Product solubility and application suitability are determined by the individual formulation specifications.",
  },
];

const SEAWEED: SliderItem[] = [
  {
    name: "Liquid Seaweed Extract",
    img: "/images/products/seaweed-liquid.jpg",
    text: "Liquid seaweed formulations derived from different seaweed species, developed for agricultural applications and crop-specific nutrient management programmes.",
  },
  {
    name: "Powder Seaweed Extract",
    img: "/images/products/seaweed-powder.jpg",
    text: "Powder-form seaweed extracts designed for agricultural use, offering convenient handling and formulation flexibility.",
  },
  {
    name: "Granular Seaweed Extract",
    img: "/images/products/seaweed-granular.jpg",
    text: "Granular seaweed formulations developed for soil application and agricultural crop management programmes.",
  },
  {
    name: "Seaweed Extract Flakes",
    img: "/images/products/seaweed-flakes.jpg",
    text: "Flake-form seaweed extract products intended for further agricultural formulation and application, subject to their solubility and product specifications.",
  },
];

const BIOSTIMULANTS: Group[] = [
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

  // Highlight the last category whose top has passed beneath the sticky bars.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        let current: TabId = "all";
        for (const id of SECTION_IDS) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 190) current = id;
        }
        setActive(current);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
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

      <Section
        id="liquid-fertilizers"
        title="1. Liquid Fertilizers"
        description="We offer liquid fertilizer formulations designed to meet different crop nutrient requirements and agricultural applications. Our range includes nutrient-based formulations, specialty nutrient products and customized liquid fertilizer solutions developed according to product specifications and customer requirements."
      >
        <div className="card-soft grid overflow-hidden lg:grid-cols-[1fr_1fr]">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-50/40 lg:aspect-auto lg:min-h-[320px]">
            <Image
              src={LIQUID_FERTILIZERS[0].img!}
              alt="Bottles of liquid fertilizer in blue, green, amber and clear on a wooden table, with crop rows behind"
              fill
              sizes="(min-width: 1024px) 560px, 95vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-ink">{LIQUID_FERTILIZERS[0].title}</h3>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 text-[14px] leading-snug text-muted sm:grid-cols-2">
              {LIQUID_FERTILIZERS[0].items.map((i) => (
                <li key={i} data-icon-trigger className="flex items-start gap-2">
                  <InViewIcon name="check" aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link href="/contact#enquiry" className={CTA_BUTTON}>
                Enquire Liquid Fertilizers
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <Section
        id="biostimulants"
        shaded
        title="2. Biostimulant Products"
        description="Our biostimulant portfolio covers a broad range of product categories, sources and formulations for agricultural applications."
      >
        <div className="space-y-12 lg:space-y-14">
          <ProductSlider
            id="humic-fulvic"
            title="Humic & Fulvic Acid and Their Derivatives"
            cards={HUMIC_FULVIC.map((i) => ({ key: i.name, title: i.name, text: i.text, img: i.img }))}
          />
          <ProductSlider
            id="seaweed"
            title="Seaweed Extract Products"
            cards={SEAWEED.map((i) => ({ key: i.name, title: i.name, text: i.text, img: i.img }))}
          />
          <ProductSlider
            id="other-biostimulants"
            title="Other Biostimulant Categories"
            cards={BIOSTIMULANTS.map((g) => ({ key: g.title, title: g.title, list: g.items, img: g.img! }))}
          />
          <Link href="/contact#enquiry" className={CTA_BUTTON}>
            Enquire Biostimulants
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </Section>

      <Section
        id="specialty"
        title="3. Specific Fertilizer & Specialty Products"
        description="Velmurugan Fertilizer Company Firm – Unit II manufactures selected fertilizer and specialty products for agricultural and animal nutrition applications."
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
        <div className="mt-8">
          <Link href="/contact#enquiry" className={CTA_BUTTON}>
            Discuss Your Requirement
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </Section>
    </div>
  );
}

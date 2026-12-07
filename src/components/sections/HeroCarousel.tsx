"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Button";

/** To change a slide's artwork, overwrite the file in public/images/hero with the same name. */
const SLIDES = [
  {
    image: "/images/hero/slide-1.jpg",
    badge: "Since 1975 • Villupuram",
    title: "50+ Years of Fertilizer Experience",
    text: "Velmurugan Fertilizer Company Firm – Unit II",
    cta: { label: "Our Story", href: "/about" },
  },
  {
    image: "/images/hero/slide-2.jpg",
    badge: "Our Products",
    title: "Liquid Fertilizers & Biostimulants",
    text: "Nutrition for today’s agriculture.",
    cta: { label: "Explore Our Products", href: "/products" },
  },
  {
    image: "/images/hero/slide-3.jpg",
    badge: "Unit II Manufacturing",
    title: "Built to Manufacture",
    text: "Reaction, filtration, drying and liquid formulation.",
    cta: { label: "Explore Manufacturing", href: "/manufacturing" },
  },
  {
    image: "/images/hero/slide-4.jpg",
    badge: "Domestic • Pan-India • International",
    title: "Rooted in India, Open to the World",
    text: "Let’s build long-term business partnerships.",
    cta: { label: "Send an Enquiry", href: "/contact#enquiry" },
  },
];

const INTERVAL_MS = 6000;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );

  const autoplay = !keyboardFocus && !reducedMotion;
  const go = (next: number) => setIndex((next + SLIDES.length) % SLIDES.length);

  // Restarts whenever the slide changes, so a manual change gets a full interval.
  useEffect(() => {
    if (!autoplay) return;
    const timer = setTimeout(() => setIndex((index + 1) % SLIDES.length), INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [autoplay, index]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative isolate h-[calc(100svh-110px)] max-h-[760px] min-h-[540px] overflow-hidden bg-white"
      onFocus={(e) => setKeyboardFocus(e.target.matches(":focus-visible"))}
      onBlur={() => setKeyboardFocus(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(delta) > 50) go(index + (delta < 0 ? 1 : -1));
      }}
    >
      {SLIDES.map((slide, i) => {
        const active = i === index;
        const Heading = i === 0 ? "h1" : "h2";
        return (
          <div
            key={slide.image}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${SLIDES.length}`}
            inert={!active}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out motion-reduce:transition-none ${
              active ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt=""
              fill
              preload={i === 0}
              sizes="100vw"
              className="object-cover"
            />
            <div className="container-page relative flex h-full flex-col items-center justify-center py-8 text-center">
              {/* Solid panel keeps the text readable on any artwork. */}
              <div className="flex max-w-[780px] flex-col items-center rounded-md bg-white px-5 py-8 sm:px-12 sm:py-10">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-brand-600 sm:text-[13px]">
                {slide.badge}
              </p>
              <Heading className="mt-4 text-balance text-[32px] font-semibold leading-[1.12] tracking-tight text-ink sm:text-[46px] lg:text-[54px]">
                {slide.title}
              </Heading>
              <p className="mt-4 max-w-[560px] text-balance text-[15.5px] font-medium text-ink sm:text-[18px]">
                {slide.text}
              </p>
              <Button
                href={slide.cta.href}
                className="mt-7 !h-12 !px-7"
              >
                {slide.cta.label}
              </Button>
              </div>
            </div>
          </div>
        );
      })}

    </section>
  );
}

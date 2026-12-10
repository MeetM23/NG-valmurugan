"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Button";

/** To change a slide's artwork, overwrite the file in public/images/hero with the same name. */
const SLIDES = [
  {
    image: "/images/hero/slide-1.jpg",
    title: "50+ Years of Fertilizer Experience",
    text: "Velmurugan Fertilizer Company Firm – Unit II",
    highlights: ["Granulated Legacy", "Liquid Fertilizers", "Biostimulants"],
    cta: { label: "Our Story", href: "/about" },
  },
  {
    image: "/images/hero/slide-2.jpg",
    title: "Liquid Fertilizers & Biostimulants",
    text: "Nutrition engineered for today’s agriculture.",
    highlights: ["NPK Formulations", "Humic & Seaweed", "Custom Blends"],
    cta: { label: "View Products", href: "/products" },
  },
  {
    image: "/images/hero/slide-3.jpg",
    title: "Built to Manufacture",
    text: "Reaction, filtration, drying and liquid formulation.",
    highlights: ["Reaction & Mixing", "Filtration", "Drying & Control"],
    cta: { label: "Explore Manufacturing", href: "/manufacturing" },
  },
  {
    image: "/images/hero/slide-4.jpg",
    title: "Rooted in India, Open to the World",
    text: "Let’s build long-term business partnerships.",
    highlights: ["Pan-India Supply", "RTV Exports Pvt Ltd", "Private Label"],
    cta: { label: "Business Enquiries", href: "/international-business" },
  },
];

// Append a clone of the first slide so advancing past the last slide still swipes left seamlessly.
const TRACK_SLIDES = [...SLIDES, SLIDES[0]];

const INTERVAL_MS = 6000;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function HeroCarousel() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [hovering, setHovering] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );

  const autoplay = !keyboardFocus && !hovering && !reducedMotion;

  const goNext = () => {
    setAnimate(true);
    setTrackIndex((prev) => (prev >= SLIDES.length ? 1 : prev + 1));
  };

  const goTo = (index: number) => {
    setAnimate(true);
    setTrackIndex(index);
  };

  const goPrev = () => {
    setAnimate(true);
    setTrackIndex((prev) => (prev <= 0 ? SLIDES.length - 1 : prev - 1));
  };

  // Restarts whenever the slide changes, so a manual change gets a full interval.
  useEffect(() => {
    if (!autoplay) return;
    const timer = setTimeout(() => {
      setAnimate(true);
      setTrackIndex((prev) => (prev >= SLIDES.length ? 1 : prev + 1));
    }, INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [autoplay, trackIndex]);

  const handleTransitionEnd = () => {
    if (trackIndex === SLIDES.length) {
      setAnimate(false);
      setTrackIndex(0);
    }
  };

  const activeDot = trackIndex % SLIDES.length;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative isolate h-[min(720px,calc(100svh-64px))] min-h-[560px] overflow-hidden bg-brand-950 sm:h-[min(720px,calc(100svh-112px))] sm:min-h-[540px] sm:bg-white"
      onFocus={(e) => setKeyboardFocus(e.target.matches(":focus-visible"))}
      onBlur={() => setKeyboardFocus(false)}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(delta) > 50) {
          if (delta < 0) goNext();
          else goPrev();
        }
      }}
    >
      <div
        onTransitionEnd={handleTransitionEnd}
        style={{ transform: `translate3d(-${trackIndex * 100}%, 0, 0)` }}
        className={`flex h-full w-full items-stretch ${
          animate ? "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none" : ""
        }`}
      >
        {TRACK_SLIDES.map((slide, i) => {
          const isClone = i === SLIDES.length;
          const active = i === trackIndex;
          const Heading = i === 0 ? "h1" : "h2";

          return (
            <div
              key={`${slide.image}-${i}`}
              role={isClone ? undefined : "group"}
              aria-roledescription={isClone ? undefined : "slide"}
              aria-label={isClone ? undefined : `${i + 1} of ${SLIDES.length}`}
              aria-hidden={isClone || !active ? true : undefined}
              inert={!active}
              className="relative h-full w-full shrink-0"
            >
              {/* Full-bleed artwork. Mobile: deep scrim from the bottom with light copy. Desktop: white fade from the left. */}
              <div className="absolute inset-0 overflow-hidden">
                <Image
                  src={slide.image}
                  alt=""
                  fill
                  preload={i === 0}
                  sizes="100vw"
                  className={`object-cover object-[60%_40%] sm:object-center ${active ? "max-sm:animate-ken-burns" : ""}`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-brand-950 from-[8%] via-brand-950/70 via-[42%] to-brand-950/0 to-[72%] sm:hidden"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 hidden bg-gradient-to-r from-white/90 via-white/55 via-45% to-transparent sm:block"
                />
              </div>

              <div className="container-page relative flex h-full flex-col justify-end pb-[76px] sm:justify-center sm:py-10">
                <div
                  className={`max-w-[560px] transition-[opacity,transform] duration-700 ease-out ${
                    active ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                  }`}
                >
                  <p aria-hidden="true" className="mb-3 text-[12px] font-semibold tabular-nums tracking-[0.16em] text-white/70 sm:hidden">
                    {String((i % SLIDES.length) + 1).padStart(2, "0")}
                    <span className="mx-2 inline-block h-px w-6 translate-y-[-3px] bg-white/40" />
                    {String(SLIDES.length).padStart(2, "0")}
                  </p>
                  <Heading className="text-balance text-[34px] font-semibold leading-[1.06] tracking-[-0.03em] text-white min-[400px]:text-[38px] sm:text-[48px] sm:text-brand-800 lg:text-[58px]">
                    {slide.title}
                  </Heading>
                  <p className="mt-3 max-w-[460px] text-balance text-[16px] leading-relaxed text-white/85 sm:mt-4 sm:text-[19px] sm:text-ink/80">
                    {slide.text}
                  </p>

                  <ul className="mt-5 flex flex-wrap items-center gap-2 sm:mt-6 sm:gap-x-6 sm:gap-y-1.5 sm:text-[12px] sm:font-semibold sm:uppercase sm:tracking-[0.1em] sm:text-brand-700">
                    {slide.highlights.map((item, idx) => (
                      <li key={item} className="flex items-center sm:gap-6">
                        {idx > 0 && <span aria-hidden="true" className="hidden h-3 w-px bg-brand-800/25 sm:block" />}
                        <span className="rounded-full bg-white/12 px-3 py-1.5 text-[12.5px] font-medium text-white ring-1 ring-inset ring-white/20 backdrop-blur-md sm:rounded-none sm:bg-transparent sm:p-0 sm:text-[12px] sm:font-semibold sm:text-brand-700 sm:ring-0 sm:backdrop-blur-none">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 sm:mt-8">
                    <Button
                      href={slide.cta.href}
                      className="max-sm:w-full max-sm:border-white max-sm:bg-white max-sm:text-brand-800 max-sm:hover:bg-brand-50"
                    >
                      {slide.cta.label}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-5 z-10 sm:bottom-8">
        <div className="container-page">
          <div role="group" aria-label="Choose slide" className="pointer-events-auto flex w-fit items-center gap-1">
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.title}
                type="button"
                aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                aria-current={idx === activeDot}
                onClick={() => goTo(idx)}
                className="group flex h-9 items-center px-1"
              >
                <span
                  className={`block h-[3px] rounded-full transition-all duration-500 ease-out ${
                    idx === activeDot
                      ? "w-10 bg-white sm:bg-brand-600"
                      : "w-6 bg-white/35 group-hover:bg-white/60 sm:bg-brand-800/25 sm:group-hover:bg-brand-800/45"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

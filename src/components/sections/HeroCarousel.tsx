"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/** To change a slide's artwork, overwrite the file in public/images/hero with the same name. */
const SLIDES = [
  {
    image: "/images/hero/slide-1.jpg",
    title: "50+ Years of Fertilizer Experience",
    text: "Velmurugan Fertilizer Company Firm – Unit II",
    highlights: ["Granulated Legacy", "Liquid Fertilizers", "Biostimulants"],
  },
  {
    image: "/images/hero/slide-2.jpg",
    title: "Liquid Fertilizers & Biostimulants",
    text: "Nutrition engineered for today’s agriculture.",
    highlights: ["NPK Formulations", "Humic & Seaweed", "Custom Blends"],
  },
  {
    image: "/images/hero/slide-3.jpg",
    title: "Built to Manufacture",
    text: "Reaction, filtration, drying and liquid formulation.",
    highlights: ["Reaction & Mixing", "Filtration", "Drying & Control"],
  },
  {
    image: "/images/hero/slide-4.jpg",
    title: "Rooted in India, Open to the World",
    text: "Let’s build long-term business partnerships.",
    highlights: ["Pan-India Supply", "RTV Exports Pvt Ltd", "Private Label"],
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
  const touchStartX = useRef<number | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );

  const autoplay = !keyboardFocus && !reducedMotion;

  const goNext = () => {
    setAnimate(true);
    setTrackIndex((prev) => (prev >= SLIDES.length ? 1 : prev + 1));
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

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative isolate h-[25svh] min-h-[190px] max-h-[240px] sm:h-[calc(100svh-110px)] sm:max-h-[760px] sm:min-h-[560px] overflow-hidden bg-white"
      onFocus={(e) => setKeyboardFocus(e.target.matches(":focus-visible"))}
      onBlur={() => setKeyboardFocus(false)}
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
        className={`flex h-full w-full ${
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
              <Image
                src={slide.image}
                alt=""
                fill
                preload={i === 0}
                sizes="100vw"
                className="object-cover"
              />
              {/* Soft seamless gradient scrim on the left keeps typography crisp directly over the artwork */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/60 to-transparent sm:from-white/75 sm:via-white/30 sm:to-transparent"
              />

              <div className="container-page relative flex h-full flex-col items-start justify-center py-3 text-left sm:py-10">
                <div
                  className={`max-w-[340px] transition-all duration-700 ease-out sm:max-w-[600px] ${
                    active ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                  }`}
                >
                  <div className="flex gap-2.5 sm:gap-4">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 w-[3px] shrink-0 rounded-full bg-gradient-to-b from-brand-500 to-brand-800 sm:mt-1 sm:w-1"
                    />
                    <div>
                      <Heading className="text-balance text-[20px] font-bold leading-[1.14] tracking-tight text-brand-950 drop-shadow-[0_1px_1px_rgba(255,255,255,0.6)] sm:text-[44px] lg:text-[52px]">
                        {slide.title}
                      </Heading>
                      <p className="mt-1 max-w-[300px] text-balance text-[12px] font-medium leading-snug text-ink sm:mt-3.5 sm:max-w-[500px] sm:text-[18px] sm:leading-relaxed">
                        {slide.text}
                      </p>
                    </div>
                  </div>

                  {/* Clean architectural hairline specification row */}
                  <ul className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-brand-950/20 pt-2 pl-3 text-[9.5px] font-semibold uppercase tracking-[0.07em] text-brand-950 sm:mt-6 sm:gap-x-5 sm:gap-y-2 sm:pt-4 sm:pl-5 sm:text-[12.5px] sm:tracking-[0.11em]">
                    {slide.highlights.map((item, idx) => (
                      <li key={item} className="flex items-center gap-2.5 sm:gap-5">
                        {idx > 0 && (
                          <span aria-hidden="true" className="h-2.5 w-px bg-brand-950/30 sm:h-3" />
                        )}
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

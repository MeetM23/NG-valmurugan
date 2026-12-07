import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "@/components/ui/icons";
import { Button } from "@/components/ui/Button";
import { Crushed } from "next/font/google";

export interface HeroImage {
  src: string;
  alt: string;
  /** CSS object-position, e.g. "center 40%". */
  position?: string; 
}
interface PageHeroProps {
  /** Current page name shown in the breadcrumb. */
  crumb: string;
  title: ReactNode;
  subtitle?: string;
  description: string;
  cta?: { label: string; href: string };
  image: HeroImage;
  /** @deprecated Kept for backwards compatibility; no longer rendered. */
  script?: string[];
  /** Extra content rendered inside the hero's text column, below the CTA. */
  extra?: ReactNode;
  /** Extra content rendered in the right-hand area (cards, etc.). */
  aside?: ReactNode;
  className?: string;
}

export function PageHero({
  crumb,
  title,
  subtitle,
  description,
  cta,
  image,
  extra,
  aside,
  className = "",
}: PageHeroProps) {
  return (
    <section className={`relative isolate overflow-hidden border-b border-line bg-brand-50 text-ink ${className}`}>
      <div className="container-page relative z-10 flex min-h-[310px] flex-col justify-center py-10 sm:min-h-[350px] lg:h-[400px] lg:py-12">
        <nav data-icon-trigger aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-[12px] text-ink animate-fade-up">
          <Link href="/" className="hover:text-brand-600">
            Home
          </Link>
          <ChevronRight aria-hidden className="size-3" />
          <span aria-current="page">{crumb}</span>
        </nav>
        <h1 className="max-w-[680px] lg:max-w-[56%] text-[34px] font-semibold leading-[1.12] sm:text-[38px] lg:text-[42px] animate-fade-up-1">{title}</h1>
        {subtitle && <p className="mt-2 max-w-[640px] lg:max-w-[56%] text-[18px] font-medium leading-snug text-ink lg:text-[20px] animate-fade-up-2">{subtitle}</p>}
        <p className="mt-3 max-w-[560px] lg:max-w-[54%] text-[14.5px] leading-[1.6] text-ink animate-fade-up-2">{description}</p>
        {cta && (
          <div className="mt-6 animate-fade-up-3">
            <Button href={cta.href} size="md">
              {cta.label}
            </Button>
          </div>
        )}
        {extra}
      </div>

      {/* Full-bleed background behind content on mobile/tablet; right-hand column on desktop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 lg:inset-y-0 lg:left-auto lg:right-0 lg:z-auto lg:h-auto lg:w-[40%]"
      >
        <Image
          src={image.src}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover"
          style={{ objectPosition: image.position ?? "center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/70 to-white/45 lg:hidden" />
      </div>

      {aside}
    </section>
  );
}

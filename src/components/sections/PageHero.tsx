import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "@/components/ui/icons";
import { Button } from "@/components/ui/Button";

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
    <section className={`relative isolate overflow-hidden bg-brand-950 text-white lg:border-b lg:border-line lg:bg-brand-50 lg:text-ink ${className}`}>
      {/* Below lg: immersive photo with copy on a deep scrim at the bottom. lg+: white fade from the left. */}
      <div className="container-page relative z-10 flex min-h-[520px] flex-col justify-end pb-10 pt-44 sm:min-h-[480px] sm:pb-12 lg:h-[440px] lg:min-h-0 lg:justify-center lg:py-14">
        <nav data-icon-trigger aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-[12.5px] text-white/70 animate-fade-up lg:mb-5 lg:text-muted">
          <Link href="/" className="transition-colors hover:text-white lg:hover:text-brand-600">
            Home
          </Link>
          <ChevronRight aria-hidden className="size-3" />
          <span aria-current="page" className="font-medium text-white lg:text-ink">{crumb}</span>
        </nav>
        <h1 className="max-w-[680px] text-balance text-[34px] font-semibold leading-[1.06] tracking-[-0.03em] text-white min-[400px]:text-[38px] sm:text-[44px] lg:max-w-[56%] lg:text-[48px] lg:text-brand-800 animate-fade-up-1">{title}</h1>
        {subtitle && <p className="mt-3 max-w-[640px] text-[17px] font-medium leading-snug tracking-[-0.01em] text-brand-100 lg:max-w-[56%] lg:text-[19px] lg:text-brand-600 animate-fade-up-2">{subtitle}</p>}
        <p className="mt-3 max-w-[560px] text-[15px] leading-[1.65] text-white/80 sm:text-[15.5px] lg:mt-4 lg:max-w-[52%] lg:text-ink/80 animate-fade-up-2">{description}</p>
        {cta && (
          <div className="mt-7 animate-fade-up-3">
            <Button
              href={cta.href}
              size="md"
              className="max-lg:border-white max-lg:bg-white max-lg:text-brand-800 max-lg:hover:bg-brand-50 max-sm:w-full"
            >
              {cta.label}
            </Button>
          </div>
        )}
        {extra}
      </div>

      {/* Full-bleed background with a white fade from the left so the text stays readable */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src={image.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: image.position ?? "center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950 from-[10%] via-brand-950/75 via-[48%] to-brand-950/5 lg:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-white from-[28%] via-white/75 via-[48%] to-white/0 lg:block" />
      </div>

      {aside}
    </section>
  );
}

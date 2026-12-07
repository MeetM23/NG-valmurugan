import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ShapeHeroPlant, ShapeOrbitalRings } from "@/components/ui/ShapesGallery";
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
    <section
      className={`relative isolate overflow-hidden bg-gradient-to-r from-brand-950 via-brand-900 to-brand-800 text-white ${className}`}
    >
      {/* Decorative Shapes from Shapes Gallery */}
      <ShapeHeroPlant className="absolute -left-20 -top-20 -z-10 text-white/[0.08]" size={360} />
      <ShapeOrbitalRings className="absolute -bottom-8 left-[38%] -z-10 hidden text-brand-400/[0.14] lg:block" size={260} />

      <div
        aria-hidden
        className="absolute inset-y-0 right-0 -z-10 w-full lg:right-[6%] lg:w-[50%]"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, #000 32%, #000 78%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, #000 32%, #000 78%, transparent 100%)",
        }}
      >
        <Image
          src={image.src}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover animate-ken-burns"
          style={{ objectPosition: image.position ?? "center" }}
        />
        <div className="absolute inset-0 bg-brand-950/55 lg:hidden" />
      </div>

      <div className="container-page relative flex min-h-[260px] flex-col justify-center py-12">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-[12px] text-white/80 animate-fade-up">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <ChevronRight aria-hidden className="size-3" />
          <span aria-current="page">{crumb}</span>
        </nav>
        <h1 className="max-w-[680px] text-[34px] font-semibold leading-[1.12] sm:text-[38px] lg:text-[42px] animate-fade-up-1">{title}</h1>
        {subtitle && <p className="mt-2 max-w-[640px] text-[18px] font-medium leading-snug text-white/95 lg:text-[20px] animate-fade-up-2">{subtitle}</p>}
        <p className="mt-3 max-w-[560px] text-[14.5px] leading-[1.6] text-white/85 animate-fade-up-2">{description}</p>
        {cta && (
          <div className="mt-6 animate-fade-up-3">
            <Button href={cta.href} size="md">
              {cta.label}
            </Button>
          </div>
        )}
        {extra}
      </div>

      {aside}
    </section>
  );
}

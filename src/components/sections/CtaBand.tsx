import Image from "next/image";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

interface CtaBandProps {
  title: string;
  text: ReactNode;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  image: string;
  imagePosition?: string;
  className?: string;
}

/** Full-width dark-green call-to-action band with a controlled high-contrast photographic backdrop and prominent CTA button. */
export function CtaBand({
  title,
  text,
  primary,
  secondary,
  image,
  imagePosition = "center",
  className = "",
}: CtaBandProps) {
  return (
    <section className={`relative isolate overflow-hidden bg-brand-950 text-white border-t border-brand-800/40 ${className}`}>
      {/* Background Image */}
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Image
          src={image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: imagePosition }}
        />
      </div>

      {/* Controlled Dark Green Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950/95 via-brand-950/90 to-brand-950/70 sm:from-brand-950/95 sm:via-brand-950/85 sm:to-brand-950/55"
      />

      <div className="container-page py-12 sm:py-14 lg:py-16">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between lg:gap-12">
          {/* Left Column: Heading and supporting copy */}
          <div className="max-w-[620px]">
            <h2 className="text-[24px] font-bold tracking-tight text-white sm:text-[28px] lg:text-[32px] leading-[1.25]">
              {title}
            </h2>
            <p className="mt-2.5 sm:mt-3 text-[14px] sm:text-[15.5px] leading-relaxed text-white/90">
              {text}
            </p>
          </div>

          {/* Right Column: One prominent primary CTA button with generous breathing room */}
          <div className="shrink-0 flex items-center pt-1 md:pt-0">
            <Button
              href={primary.href}
              className="bg-brand-600 hover:bg-brand-500 text-white border-brand-500 font-medium px-6 py-3 h-11 sm:h-12 text-[14px] shadow-sm hover:shadow transition-all w-fit"
            >
              {primary.label}
            </Button>
            {secondary && (
              <Button
                href={secondary.href}
                variant="outline-light"
                arrow={false}
                className="ml-3 h-11 sm:h-12 text-[14px] px-5"
              >
                {secondary.label}
              </Button>
            )}
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

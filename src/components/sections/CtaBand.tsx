import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { QuickEnquiry } from "@/components/sections/QuickEnquiry";

interface CtaBandProps {
  title: string;
  text: ReactNode;
  /** Shown instead of the quick form on pages that already have the full form. */
  button?: { label: string; href: string };
  className?: string;
}

/** Closing enquiry block. Its colour continues into the top of the footer. */
export function CtaBand({ title, text, button, className = "" }: CtaBandProps) {
  return (
    <section className={`bg-brand-800 text-white ${className}`}>
      <div className="container-page grid gap-10 py-16 md:grid-cols-2 md:items-center md:gap-16 lg:py-24">
        <div>
          <h2 className="text-balance text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] sm:text-[34px] lg:text-[40px]">{title}</h2>
          <p className="mt-4 max-w-[420px] text-[15.5px] leading-relaxed text-white/80">{text}</p>
        </div>
        {button ? (
          <div className="md:self-center md:justify-self-end">
            <Button href={button.href} className="!border-white !bg-white !px-6 !text-brand-800 hover:!bg-brand-50">
              {button.label}
            </Button>
          </div>
        ) : (
          <QuickEnquiry />
        )}
      </div>
    </section>
  );
}

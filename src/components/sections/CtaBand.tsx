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
    <section className={`bg-brand-600 text-white ${className}`}>
      <div className="container-page grid max-w-[980px] gap-10 py-16 md:grid-cols-2 md:gap-16 lg:py-24">
        <div>
          <h2 className="text-balance text-[28px] font-medium leading-[1.2] tracking-tight sm:text-[34px]">{title}</h2>
          <p className="mt-4 max-w-[400px] text-[15px] leading-relaxed text-white">{text}</p>
        </div>
        {button ? (
          <div className="md:self-center md:justify-self-end">
            <Button href={button.href} className="!border-white !bg-white !px-6 !text-brand-600">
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

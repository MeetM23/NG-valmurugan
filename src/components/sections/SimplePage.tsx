import type { ReactNode } from "react";
import { ShapeHeroPlant, ShapeQuarterCurve } from "@/components/ui/ShapesGallery";

export function SimplePage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden container-page py-14 lg:py-20">
      <ShapeHeroPlant className="absolute -left-16 -top-16 -z-10 text-brand-600/[0.10]" size={320} />
      <ShapeQuarterCurve className="absolute right-8 top-10 -z-10 hidden text-brand-600/[0.12] sm:block" size={200} />
      <h1 className="text-[32px] font-semibold text-brand-800 sm:text-[38px]">{title}</h1>
      <div className="mt-6 max-w-[720px] space-y-4 text-[15px] leading-[1.7] text-muted">{children}</div>
    </section>
  );
}

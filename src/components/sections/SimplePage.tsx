import type { ReactNode } from "react";

export function SimplePage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden container-page py-14 lg:py-20">
      <h1 className="text-[32px] font-semibold text-brand-800 sm:text-[38px]">{title}</h1>
      <div className="mt-6 max-w-[720px] space-y-4 text-[15px] leading-[1.7] text-muted">{children}</div>
    </section>
  );
}

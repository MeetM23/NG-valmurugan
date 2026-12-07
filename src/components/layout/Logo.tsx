import { Leaf } from "lucide-react";

/** Text wordmark using the company name from the brand documents (replaces the old image logo). */
export function Logo({ variant = "light" }: { variant?: "light" | "dark" }) {
  const dark = variant === "dark";
  return (
    <span className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className={`flex size-10 shrink-0 items-center justify-center rounded-full ${dark ? "bg-white/10 text-brand-400" : "bg-brand-50 text-brand-600"}`}
      >
        <Leaf className="size-5" strokeWidth={1.8} />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`text-[17px] font-bold tracking-[0.04em] sm:text-[19px] ${dark ? "text-white" : "text-brand-950"}`}>
          VELMURUGAN
        </span>
        <span className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.1em] sm:text-[10px] ${dark ? "text-white/80" : "text-brand-700"}`}>
          Fertilizer Company Firm – Unit II
        </span>
      </span>
    </span>
  );
}

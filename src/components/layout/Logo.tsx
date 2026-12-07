import Image from "next/image";

/** Brand emblem and wordmark for Velmurugan Fertilizer Company Firm – Unit II. */
export function Logo({ variant = "light" }: { variant?: "light" | "dark" }) {
  const dark = variant === "dark";
  return (
    <span className="group inline-flex items-center gap-2.5 sm:gap-3">
      <span
        className={`relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border transition-transform duration-300 ease-out group-hover:scale-[1.03] sm:size-12 ${
          dark
            ? "border-white/20 bg-white p-0.5 shadow-sm"
            : "border-brand-100 bg-white p-0.5 shadow-xs"
        }`}
      >
        <Image
          src="/images/logo.png"
          alt="Velmurugan Fertilizer Company Firm emblem"
          width={48}
          height={48}
          priority
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[17px] font-bold tracking-[0.04em] transition-colors sm:text-[19px] ${
            dark ? "text-white" : "text-brand-950"
          }`}
        >
          VELMURUGAN
        </span>
        <span
          className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.1em] sm:text-[10px] ${
            dark ? "text-white/80" : "text-brand-700"
          }`}
        >
          Fertilizer Company Firm – Unit II
        </span>
      </span>
    </span>
  );
}

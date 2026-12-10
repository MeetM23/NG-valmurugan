import Image from "next/image";

/** Brand emblem and wordmark for Velmurugan Fertilizer Company Firm – Unit II. */
export function Logo({ size = "default" }: { size?: "default" | "large" }) {
  const large = size === "large";
  return (
    <span className={`inline-flex ${large ? "flex-col items-start gap-4" : "items-center gap-2.5 sm:gap-3"}`}>
      {/* Transparent, trimmed emblem (369 × 480) made from logo.png, so it sits cleanly on any background. */}
      <Image
        src="/images/logo-mark.png"
        alt="Velmurugan Fertilizer Company Firm emblem"
        width={large ? 74 : 43}
        height={large ? 96 : 56}
        loading="eager"
        draggable={false}
        className={`w-auto shrink-0 object-contain ${large ? "h-24" : "h-12 sm:h-14"}`}
      />
      <span className="flex flex-col leading-none">
        <span className="text-[17px] font-bold tracking-[0.04em] text-ink sm:text-[19px]">VELMURUGAN</span>
        <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-brand-600 sm:text-[10px]">
          Fertilizer Company Firm – Unit II
        </span>
      </span>
    </span>
  );
}

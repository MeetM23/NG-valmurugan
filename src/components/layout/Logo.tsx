import Image from "next/image";

/** Brand emblem and wordmark for Velmurugan Fertilizer Company Firm – Unit II. */
export function Logo({ size = "default" }: { size?: "default" | "large" }) {
  const large = size === "large";
  return (
    <span className={`inline-flex ${large ? "flex-col items-start gap-3" : "items-center gap-2 sm:gap-3"}`}>
      {/* Intrinsic ratio of the artwork is 1153 × 1364: only the height is set. */}
      <Image
        src="/images/logo.png"
        alt="Velmurugan Fertilizer Company Firm emblem"
        width={large ? 112 : 56}
        height={large ? 133 : 66}
        loading="eager"
        quality={75}
        className={`w-auto shrink-0 object-contain ${large ? "h-28" : "h-14 sm:h-[66px]"}`}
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

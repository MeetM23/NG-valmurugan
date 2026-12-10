import type { ReactNode } from "react";

interface SectionTitleProps {
  children: ReactNode;
  as?: "h2" | "h3";
  tone?: "dark" | "light";
  size?: "md" | "lg";
  className?: string;
}

/** Section heading. Size and weight come from the shared type scale. */
export function SectionTitle({
  children,
  as: Tag = "h2",
  tone = "dark",
  size = "md",
  className = "",
}: SectionTitleProps) {
  return (
    <Tag
      className={`font-semibold leading-[1.15] tracking-[-0.022em] ${
        size === "lg" ? "text-[28px] sm:text-[34px] lg:text-[40px]" : "text-[24px] sm:text-[28px] lg:text-[32px]"
      } ${tone === "light" ? "text-white" : "text-brand-800"} ${className}`}
    >
      {children}
    </Tag>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`t-eyebrow ${className}`}>{children}</p>;
}

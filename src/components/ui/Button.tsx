import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";
import type { ComponentProps } from "react";

type Variant = "solid" | "outline" | "outline-light";

const VARIANTS: Record<Variant, string> = {
  solid:
    "bg-brand-600 text-white border border-brand-600 hover:bg-brand-800 hover:border-brand-800",
  outline:
    "bg-white text-brand-800 border border-brand-800/25 hover:border-brand-800 hover:bg-brand-50",
  "outline-light": "bg-transparent text-white border border-white/60 hover:bg-white/10 hover:border-white",
};

interface ButtonProps extends Omit<ComponentProps<typeof Link>, "className"> {
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  size?: "sm" | "md";
}

export function Button({
  variant = "solid",
  arrow = true,
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const sizing = size === "sm" ? "h-10 px-5 text-[13.5px]" : "h-12 px-6 text-[14.5px]";
  return (
    <Link
      {...props}
      className={`group/btn inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.005em] transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${sizing} ${VARIANTS[variant]} ${className}`}
    >
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5"
          strokeWidth={2}
        />
      )}
    </Link>
  );
}

"use client";

import { useEffect, useRef } from "react";
import type { IconHandle, IconProps } from "pulsoicon-react";
import { AlertCircle, Award, CheckCircle2, Eye, Factory, FlaskConical, Handshake, Leaf, Target } from "@/components/ui/icons";

const ICONS = {
  alert: AlertCircle,
  award: Award,
  check: CheckCircle2,
  eye: Eye,
  factory: Factory,
  flask: FlaskConical,
  handshake: Handshake,
  leaf: Leaf,
  target: Target,
};

type Props = Omit<IconProps, "animated" | "autoAnimated" | "play"> & { name: keyof typeof ICONS };

/** Plays once when scrolled into view (or when it first appears), and again on hover of its row or card. */
export function InViewIcon({ name, ...props }: Props) {
  const Icon = ICONS[name];
  const icon = useRef<IconHandle>(null);
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = anchor.current;
    if (!element) return;
    let timer: ReturnType<typeof setTimeout>;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // Wait for the section's fade-in so the motion is actually seen.
        timer = setTimeout(() => void icon.current?.startAnimation().then(() => icon.current?.stopAnimation()), 450);
      },
      { threshold: 0.8 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <span ref={anchor} className="inline-flex shrink-0">
      <Icon ref={icon} {...props} />
    </span>
  );
}

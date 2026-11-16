"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "quality-process", label: "Quality Process" },
  { id: "laboratory", label: "Laboratory Testing" },
  { id: "certifications", label: "Certifications" },
  { id: "quality-promise", label: "Quality Promise" },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

export function QualitySectionNav() {
  const [active, setActive] = useState<SectionId>("quality-process");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target.id) {
          setActive(visible.target.id as SectionId);
        }
      },
      { rootMargin: "-150px 0px -60% 0px", threshold: 0 }
    );

    for (const { id } of SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const handleClick = (id: SectionId) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      aria-label="Quality page sections"
      className="sticky top-[72px] z-20 mt-6 border-y border-line bg-[#f8faf8]/95 backdrop-blur-sm"
    >
      <div className="container-page">
        <div className="no-scrollbar flex items-center gap-6 overflow-x-auto py-3">
          {SECTIONS.map((s) => {
            const isCurrent = active === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleClick(s.id)}
                aria-current={isCurrent ? "true" : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-[13px] transition-colors ${
                  isCurrent
                    ? "font-semibold text-brand-700"
                    : "font-medium text-muted hover:text-ink"
                }`}
              >
                {s.label}
                {isCurrent && <span aria-hidden className="absolute inset-x-0 -bottom-3 h-[2px] bg-brand-600" />}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}


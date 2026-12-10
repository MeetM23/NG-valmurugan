"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "@/components/ui/icons";
import { Logo } from "@/components/layout/Logo";
import { NAV_GROUPS, SITE } from "@/constants/site";
import type { NavGroup } from "@/types";

export function Header() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpenedOn, setMobileOpenedOn] = useState<string | null>(null);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const mobileOpen = mobileOpenedOn === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const basePath = (href: string) => href.split("#")[0] || "/";
  const isActive = (href: string) => {
    const base = basePath(href);
    return base === "/" ? pathname === "/" : pathname.startsWith(base);
  };
  const isGroupActive = (item: NavGroup) =>
    item.children ? isActive(item.href) || item.children.some((c) => isActive(c.href)) : isActive(item.href);

  const cancelCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 120);
  };

  // Close desktop dropdown and mobile drawer on Escape or outside click.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpenedOn(null);
      }
    };
    const handlePointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      cancelCloseTimer();
    };
  }, []);

  // Lock background scroll when mobile menu is open.
  useEffect(() => {
    if (mobileOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [mobileOpen]);

  const toggleMobile = () => {
    if (mobileOpen) {
      setMobileOpenedOn(null);
    } else {
      const activeGroup = NAV_GROUPS.find((g) => g.children && isGroupActive(g));
      setExpandedMobile(activeGroup?.label ?? null);
      setMobileOpenedOn(pathname);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white/85 backdrop-blur-xl backdrop-saturate-150 transition-[border-color,box-shadow] duration-300 ${
        scrolled || mobileOpen ? "border-line" : "border-transparent"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-[72px]">
        <Link href="/" aria-label="Velmurugan Fertilizer Company Firm – Home" className="shrink-0">
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <nav ref={navRef} aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-2 whitespace-nowrap text-[14px] font-medium text-ink">
            {NAV_GROUPS.map((item) => {
              const active = isGroupActive(item);
              const isOpen = openDropdown === item.label;

              if (!item.children) {
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpenDropdown(null)}
                      className={`group relative inline-flex items-center px-3 py-2 transition-colors ${
                        active ? "text-brand-700" : "text-ink/80 hover:text-ink"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-x-3 bottom-1 h-[1.5px] origin-left rounded-full bg-brand-600 transition-transform duration-300 ease-out ${
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  </li>
                );
              }

              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => {
                    cancelCloseTimer();
                    setOpenDropdown(item.label);
                  }}
                  onMouseLeave={scheduleClose}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className={`group relative inline-flex items-center gap-1.5 px-3 py-2 transition-colors ${
                      active || isOpen ? "text-brand-700" : "text-ink/80 hover:text-ink"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      aria-hidden
                      className={`size-3.5 transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`}
                    />
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-3 bottom-1 h-[1.5px] origin-left rounded-full bg-brand-600 transition-transform duration-300 ease-out ${
                        active || isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </button>

                  {/* Invisible bridge prevents accidental close while moving pointer down */}
                  <div
                    className={`absolute left-0 top-full z-50 max-w-[calc(100vw-2rem)] pt-2 transition-all duration-150 ease-out ${
                      isOpen
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : "pointer-events-none -translate-y-1 opacity-0"
                    }`}
                  >
                    <ul
                      role="menu"
                      aria-label={`${item.label} submenu`}
                      className="min-w-[220px] rounded-xl border border-line bg-white p-1.5 shadow-[0_18px_40px_-20px_rgba(12,31,21,0.35)]"
                    >
                      {item.children.map((child) => {
                        const childActive = isActive(child.href);
                        return (
                          <li key={child.href} role="none">
                            <Link
                              role="menuitem"
                              href={child.href}
                              onClick={() => setOpenDropdown(null)}
                              className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-[13.5px] transition-colors hover:bg-brand-50 hover:text-brand-700 ${
                                childActive ? "bg-brand-50 font-semibold text-brand-700" : "font-medium text-ink"
                              }`}
                            >
                              <span>{child.label}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Primary CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact#enquiry"
            className="hidden h-10 items-center gap-2 whitespace-nowrap rounded-full bg-brand-600 px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-brand-800 sm:inline-flex"
          >
            Enquire Now
            <ArrowRight aria-hidden className="size-4" />
          </Link>
          {/* Standard 3-Line Hamburger with Smooth Cross-Fade to Close (X) */}
          <button
            type="button"
            className="relative flex size-11 items-center justify-center rounded-full text-brand-950 transition-colors hover:bg-brand-50 active:bg-brand-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 xl:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={toggleMobile}
          >
            <span className="sr-only">{mobileOpen ? "Close navigation menu" : "Open navigation menu"}</span>
            <div className="relative size-6 flex items-center justify-center" aria-hidden="true">
              <Menu
                className={`absolute inset-0 size-6 text-brand-950 transition-all duration-200 ease-in-out ${
                  mobileOpen ? "opacity-0 rotate-90 scale-75 pointer-events-none" : "opacity-100 rotate-0 scale-100"
                }`}
                strokeWidth={2.25}
              />
              <X
                play={mobileOpen}
                className={`absolute inset-0 size-6 text-brand-950 transition-all duration-200 ease-in-out ${
                  mobileOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-75 pointer-events-none"
                }`}
                strokeWidth={2.25}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Dedicated Mobile Navigation Drawer */}
      <div
        id="mobile-nav"
        aria-hidden={!mobileOpen}
        className={`absolute left-0 right-0 top-full z-50 h-[calc(100dvh-100%)] overflow-y-auto border-t border-line bg-white transition-[opacity,transform] duration-300 ease-out xl:hidden ${
          mobileOpen ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="container-page flex flex-col py-5 pb-8">
          <ul className="divide-y divide-line text-[17px] font-medium tracking-[-0.01em]">
            {NAV_GROUPS.map((item) => {
              const active = isGroupActive(item);
              const isExpanded = expandedMobile === item.label;

              if (item.children) {
                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedMobile(isExpanded ? null : item.label)}
                      className={`flex w-full min-h-[48px] items-center justify-between py-3 text-left transition-colors ${
                        active ? "font-semibold text-brand-700" : "text-brand-950"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        aria-hidden
                        className={`size-4.5 text-muted transition-transform duration-250 ${
                          isExpanded ? "rotate-180 text-brand-600" : ""
                        }`}
                        strokeWidth={2}
                      />
                    </button>
                    {isExpanded && (
                      <ul className="mb-3 space-y-0.5 rounded-xl bg-brand-50 p-1.5">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={() => setMobileOpenedOn(null)}
                              className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-[15px] transition-colors hover:bg-white hover:text-brand-700 ${
                                isActive(child.href) ? "bg-white font-semibold text-brand-700" : "text-ink/90"
                              }`}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpenedOn(null)}
                    className={`flex min-h-[48px] items-center py-3 transition-colors ${
                      active ? "font-semibold text-brand-700" : "text-brand-950"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 border-t border-line pt-5">
            <Link
              href="/contact#enquiry"
              onClick={() => setMobileOpenedOn(null)}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-5 text-[15px] font-medium text-white transition-colors hover:bg-brand-800"
            >
              Enquire Now
              <ArrowRight aria-hidden className="size-4" />
            </Link>
            <p className="mt-5 flex flex-col gap-2 text-[14px] text-muted">
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="font-medium text-ink">
                {SITE.phone}
              </a>
              <a href={`mailto:${SITE.email}`} className="break-all">
                {SITE.email}
              </a>
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}

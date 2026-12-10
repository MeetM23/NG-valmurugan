"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Next.js scrolls the new route segment (<main>) into view on navigation, which leaves
 * the TopBar/Header partially scrolled off. Reset to the true document top instead,
 * while preserving browser scroll restoration on back/forward and #hash links.
 */
export function RouteScrollReset() {
  const pathname = usePathname();
  const isPopRef = useRef(false);
  const firstRef = useRef(true);

  useEffect(() => {
    const onPop = () => {
      isPopRef.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (firstRef.current) {
      firstRef.current = false;
      return;
    }
    if (isPopRef.current) {
      isPopRef.current = false;
      return;
    }
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

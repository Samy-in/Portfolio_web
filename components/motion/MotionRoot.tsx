"use client";

import { useEffect } from "react";

/**
 * Two global motion concerns, handled once for the whole page:
 *
 *  1. Lenis smooth scrolling.
 *  2. Releasing every [data-reveal] element as it enters the viewport.
 *
 * Both are skipped entirely under prefers-reduced-motion, where the CSS
 * already leaves revealed content visible and native scrolling is correct.
 * Doing this with one observer keeps the server-rendered markup intact: no
 * element needs to become a client component just to fade in.
 */
export function MotionRoot() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      document
        .querySelectorAll("[data-reveal]")
        .forEach((el) => el.setAttribute("data-shown", ""));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-shown", "");
          observer.unobserve(entry.target);
        }
      },
      // Fire a little before the element is fully on screen, so the motion
      // reads as part of the scroll rather than a reaction to it.
      { rootMargin: "0px 0px -12% 0px", threshold: 0.1 },
    );

    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));

    let lenis: { destroy: () => void; raf: (t: number) => void } | null = null;
    let frame = 0;
    let cancelled = false;

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({ duration: 1.05, smoothWheel: true });
      const raf = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelled = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);

  return null;
}

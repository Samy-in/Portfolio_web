"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Gives the hero portrait the slow drift the reference film has.
 *
 * Two layers of motion, both subtle enough to read as a camera rather than an
 * animation: a scrubbed push-in as the hero scrolls away, and a pointer
 * parallax that shifts the figure against the type. Scale is kept above 1 at
 * rest so the drift never exposes an edge.
 *
 * Does nothing under prefers-reduced-motion.
 */
export function PortraitStage({ children }: { children: ReactNode }) {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = el.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Pointer parallax is meaningless on touch, and the scrub is the only
    // part worth the work there.
    const fine = window.matchMedia("(pointer: fine)").matches;

    let kill: (() => void) | undefined;
    let cancelled = false;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled || !el.current) return;
        gsap.registerPlugin(ScrollTrigger);

        gsap.set(node, { scale: 1.06, transformOrigin: "50% 35%" });

        const push = gsap.to(node, {
          scale: 1.14,
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: node,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });

        const x = gsap.quickTo(node, "x", { duration: 0.9, ease: "power3" });
        const y = gsap.quickTo(node, "y", { duration: 0.9, ease: "power3" });
        const onMove = (e: PointerEvent) => {
          x((e.clientX / window.innerWidth - 0.5) * -22);
          y((e.clientY / window.innerHeight - 0.5) * -14);
        };
        if (fine) window.addEventListener("pointermove", onMove, { passive: true });

        kill = () => {
          if (fine) window.removeEventListener("pointermove", onMove);
          push.scrollTrigger?.kill();
          push.kill();
          gsap.set(node, { clearProps: "transform" });
        };
      },
    );

    return () => {
      cancelled = true;
      kill?.();
    };
  }, []);

  return (
    <div ref={el} className="absolute inset-0 will-change-transform">
      {children}
    </div>
  );
}

"use client";

import { whenIdle } from "@/lib/idle";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * The break between the dark act and the light one.
 *
 * As the next section rises, this block scales back and dims, so the light
 * act reads as a card laid over the dark one rather than the next thing in a
 * column. Scrubbed against scroll position, not timed: the recession is
 * reversible and tracks the scroll exactly.
 *
 * Does nothing under prefers-reduced-motion, where the sections simply stack.
 */
export function ActBreak({ children }: { children: ReactNode }) {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!el.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let kill: (() => void) | undefined;
    let cancelled = false;

    whenIdle()
      .then(() => Promise.all([import("gsap"), import("gsap/ScrollTrigger")]))
      .then(([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled || !el.current) return;
        gsap.registerPlugin(ScrollTrigger);

        const tween = gsap.to(el.current, {
          scale: 0.92,
          opacity: 0.45,
          /* The reference blurs the outgoing frame as one scene hands over
             to the next, so the recession reads as depth rather than as a
             layer fading. Kept small: past about 5px the text under it
             turns to mush before the section has finished leaving. */
          filter: "blur(4px)",
          ease: "none",
          scrollTrigger: {
            trigger: el.current,
            start: "bottom bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });

        kill = () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          gsap.set(el.current, { clearProps: "all" });
        };
      });

    return () => {
      cancelled = true;
      kill?.();
    };
  }, []);

  return (
    <div ref={el} className="origin-top will-change-[transform,filter]">
      {children}
    </div>
  );
}

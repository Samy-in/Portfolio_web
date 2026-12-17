"use client";

import { useEffect, useRef, useState } from "react";
import { format, parseMetric } from "@/lib/count";

/**
 * Counts a figure up when it first scrolls into view.
 *
 * The reference runs its headline numbers this way rather than on load: the
 * stat row counts as the section arrives, so the motion is tied to the
 * reader reaching it. Counting on mount would have the figures already
 * settled by the time anyone sees them.
 *
 * Falls back to the literal string under reduced motion, and for any value
 * with no number in it, which is why the parse result is checked rather
 * than assumed.
 */
export function CountUp({ value, ms = 1400 }: { value: string; ms?: number }) {
  const [text, setText] = useState(value);
  const node = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const el = node.current;
    const parsed = parseMetric(value);
    if (
      !el ||
      !parsed ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setText(value);
      return;
    }

    let frame = 0;
    const run = () => {
      const started = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - started) / ms);
        /* easeOutExpo: most of the distance early, so it reads as settling
           rather than as a progress bar. */
        const e = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        setText(format(parsed, parsed.value * e));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || done.current) continue;
          done.current = true;
          io.disconnect();
          run();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [value, ms]);

  return (
    <span ref={node} className="tabular-nums">
      {text}
    </span>
  );
}

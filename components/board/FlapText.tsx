"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { currentTick, useTick } from "@/lib/clock";

const DRUM = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.-+%/";

type Props = {
  children: string;
  /** Ticks between one character settling and the next. */
  stagger?: number;
  /** Ticks to wait after the element enters view. Orchestrates a row. */
  delay?: number;
  /** Extra tick spread so the row does not settle in a perfect diagonal. */
  jitter?: number;
  className?: string;
  /** Render each character in its own flap cell. */
  cells?: boolean;
  as?: "span" | "div";
};

/**
 * The signature interaction: text arrives by mechanical flap, one character at
 * a time, on the page's single clock. The real string is always in the
 * accessibility tree, so a screen reader and a reduced-motion visitor get the
 * finished board immediately.
 */
export function FlapText({
  children,
  stagger = 1,
  delay = 0,
  jitter = 3,
  className,
  cells = false,
  as = "span",
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });
  const reduced = useReducedMotion();
  // Three phases, so a finished flap can never be mistaken for one that has
  // not started yet. A shared null would restart the drum forever.
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const startTick = useRef(0);

  useEffect(() => {
    if (phase !== "idle") return;
    if (reduced) {
      setPhase("done");
      return;
    }
    if (!inView) return;
    startTick.current = currentTick() + delay;
    setPhase("running");
  }, [inView, reduced, delay, phase]);

  const Tag = as;

  return (
    <Tag ref={ref as never} className={className}>
      <span className="sr-only">{children}</span>
      {phase === "running" ? (
        <Flapping
          text={children}
          startTick={startTick.current}
          stagger={stagger}
          jitter={jitter}
          cells={cells}
          onDone={() => setPhase("done")}
        />
      ) : (
        <Settled text={children} cells={cells} />
      )}
    </Tag>
  );
}

function Settled({ text, cells }: { text: string; cells: boolean }) {
  if (!cells) return <span aria-hidden>{text}</span>;
  return (
    <span aria-hidden className="flap-row">
      {[...text].map((c, i) => (
        <span key={i} className="flap-cell">
          {c}
        </span>
      ))}
    </span>
  );
}

function Flapping({
  text,
  startTick,
  stagger,
  jitter,
  cells,
  onDone,
}: {
  text: string;
  startTick: number;
  stagger: number;
  jitter: number;
  cells: boolean;
  onDone: () => void;
}) {
  const tick = useTick();
  // Stable per-instance jitter and drum seed: generated client-side after mount,
  // so neither reaches the server render and hydration never mismatches. The
  // seed is what stops every flapping element on the page showing the same
  // glyphs on the same tick.
  const offsets = useRef<number[] | null>(null);
  const seed = useRef<number>(0);
  if (offsets.current === null) {
    offsets.current = [...text].map(() => Math.floor(Math.random() * (jitter + 1)));
    seed.current = Math.floor(Math.random() * DRUM.length);
  }

  const resolvedAt = (i: number) => startTick + i * stagger + offsets.current![i];
  const last = Math.max(...[...text].map((_, i) => resolvedAt(i)));

  useEffect(() => {
    if (tick >= last) onDone();
  }, [tick, last, onDone]);

  const chars = [...text].map((c, i) => {
    if (c === " ") return " ";
    if (tick >= resolvedAt(i)) return c;
    // A drum mid-flap: the glyph changes every tick until the flap lands.
    return DRUM[(tick * 7 + i * 13 + seed.current) % DRUM.length];
  });

  if (!cells) {
    return (
      <span aria-hidden>
        {chars.map((c, i) => (
          <span
            key={i}
            className={tick >= resolvedAt(i) ? "flap-landed" : "flap-turning"}
          >
            {c}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span aria-hidden className="flap-row">
      {chars.map((c, i) => (
        <span
          key={i}
          className={`flap-cell ${tick >= resolvedAt(i) ? "flap-landed" : "flap-turning"}`}
        >
          {c}
        </span>
      ))}
    </span>
  );
}

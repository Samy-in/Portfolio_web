"use client";

import { useReducedMotion } from "motion/react";
import { useSlowTick } from "@/lib/clock";
import { type Status } from "@/content/portfolio";

/**
 * The lamp pair that closed every row on a Frankfurt board: a flashing green
 * meant the service was boarding. The flash is phase-locked to the page clock
 * (one change every four ticks), never a free-running CSS loop.
 */
export function SignalLamps({ status }: { status: Status }) {
  const reduced = useReducedMotion();
  const beat = useSlowTick(4);
  const flash = !reduced && beat % 2 === 0;

  // Only the service in progress flashes. Arrived services hold a quiet green,
  // so the brightest lamp on the board is always the live one.
  const green =
    status === "live" ? (flash ? "lamp-green-on" : "lamp-green-dim") : "lamp-green-dim";

  const red = status === "research" ? "lamp-amber-on" : "";

  return (
    // The status word sits next to this, so the lamps are decoration to AT.
    <span className="flex items-center gap-1.5" aria-hidden>
      <span className={`lamp ${green}`} />
      <span className={`lamp ${red}`} />
    </span>
  );
}

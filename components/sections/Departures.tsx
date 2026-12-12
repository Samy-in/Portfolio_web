"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";
import { ServiceRow } from "@/components/board/ServiceRow";
import { useSlowTick } from "@/lib/clock";
import { services } from "@/content/portfolio";

/** Column template shared by the header and every row, so the board stays true. */
const COLS =
  "md:grid md:grid-cols-[4.5rem_minmax(0,1fr)_10rem_3.5rem_10.5rem_1.5rem] md:gap-5 lg:grid-cols-[5.5rem_minmax(0,1fr)_11.5rem_4rem_12rem_1.5rem]";

export function Departures() {
  // Closed by default: the first viewport owes the visitor the whole board.
  const [open, setOpen] = useState<string | null>(null);
  const reduced = useReducedMotion();
  // The chase light advances one service per eight ticks, always saying where
  // now is. Reduced motion parks it on the live service.
  const beat = useSlowTick(8);
  const chase = reduced ? 0 : beat % services.length;

  return (
    <section aria-labelledby="departures-heading" className="py-20 md:py-28">
      <div className="flex items-end justify-between gap-6 px-5 sm:px-8 xl:px-12 2xl:px-20">
        <h2
          id="departures-heading"
          className="text-[clamp(2rem,5.5vw,3rem)] font-bold uppercase leading-none tracking-[-0.02em] text-bone"
        >
          Departures
        </h2>
        <p className="label pb-1 text-right text-[0.7rem] md:text-[0.76rem]">
          Select a service for what was built
        </p>
      </div>

      <div
        aria-hidden
        className={`${COLS} mt-8 hidden border-y border-rule px-5 py-3 sm:px-8 xl:px-12 2xl:px-20`}
      >
        <span className="label text-[0.7rem]">Year</span>
        <span className="label text-[0.7rem]">Destination</span>
        <span className="label text-[0.7rem]">Stack</span>
        <span className="label text-[0.7rem]">Track</span>
        <span className="label text-right text-[0.7rem]">Result</span>
        <span />
      </div>

      <div className="border-b border-rule md:border-t-0">
        {services.map((service, i) => (
          <ServiceRow
            key={service.id}
            service={service}
            index={i}
            chased={chase === i}
            open={open === service.id}
            onToggle={() => setOpen(open === service.id ? null : service.id)}
          />
        ))}
      </div>
    </section>
  );
}

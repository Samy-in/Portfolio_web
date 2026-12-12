"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FlapText } from "./FlapText";
import { SignalLamps } from "./SignalLamps";
import { statusLabel, type Service } from "@/content/portfolio";

/** Authored, one stroke weight. No glyph icons anywhere on the board. */
function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="square"
      aria-hidden
      className="transition-transform duration-[var(--tick-2)] ease-[var(--ease-board)]"
      style={{ transform: open ? "rotate(180deg)" : "none" }}
    >
      <path d="M3 6l5 5 5-5" />
    </svg>
  );
}

type Props = {
  service: Service;
  index: number;
  /** The chase light is on this row right now. */
  chased: boolean;
  open: boolean;
  onToggle: () => void;
};

export function ServiceRow({ service, index, chased, open, onToggle }: Props) {
  const reduced = useReducedMotion();
  const live = service.status === "live";
  const track = String(index + 1).padStart(2, "0");
  const panelId = `${service.id}-detail`;

  return (
    <article
      id={service.id}
      className="relative scroll-mt-24 border-b border-hair last:border-b-0"
    >
      {/* Left gutter: the live service holds a solid bar, the chase light runs. */}
      <span
        aria-hidden
        className={[
          "absolute left-0 top-0 bottom-0 w-[5px] transition-colors duration-[var(--tick)]",
          live ? "bg-amber" : chased ? "bg-amber-deep" : "bg-transparent",
          chased && !reduced ? "chase-on" : "",
        ].join(" ")}
      />

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className={[
          "group block w-full cursor-pointer px-5 py-4 text-left transition-colors duration-[var(--tick-2)] sm:px-8 xl:px-12 2xl:px-20",
          "md:grid md:grid-cols-[4.5rem_minmax(0,1fr)_10rem_3.5rem_10.5rem_1.5rem] md:items-center md:gap-5 md:py-5",
          "lg:grid-cols-[5.5rem_minmax(0,1fr)_11.5rem_4rem_12rem_1.5rem]",
          live
            ? "bg-[linear-gradient(90deg,color-mix(in_srgb,var(--color-amber)_9%,transparent),transparent_46%)]"
            : "hover:bg-cell/60",
        ].join(" ")}
      >
        <span
          className="tabular block text-2xl font-bold text-amber md:text-[1.75rem]"
          data-numeric
        >
          <FlapText delay={index * 2}>{service.year}</FlapText>
        </span>

        <span className="mt-2 block md:mt-0">
          <h3 className="text-[1.75rem] font-bold uppercase leading-[0.95] tracking-[-0.02em] text-bone md:text-[2rem] lg:text-[2.15rem]">
            <FlapText delay={index * 2 + 1}>{service.destination}</FlapText>
          </h3>
          <span className="mt-2 block max-w-[46ch] text-[0.95rem] leading-snug text-sage md:text-base">
            {service.plain}
          </span>
        </span>

        <span className="mt-3 block text-[0.78rem] md:mt-0 md:text-[0.7rem] lg:text-[0.74rem]">
          <FlapText cells delay={index * 2 + 3} className="text-bone">
            {service.stackCell}
          </FlapText>
        </span>

        <span className="mt-3 flex items-baseline gap-2 md:mt-0 md:block">
          <span className="label md:hidden">Track</span>
          <span className="tabular text-2xl font-bold text-bone" data-numeric>
            {track}
          </span>
        </span>

        <span className="mt-3 flex items-baseline justify-between md:mt-0 md:block md:text-right">
          <span
            className={[
              "tabular block text-[1.7rem] font-bold leading-none md:text-[2rem]",
              live ? "text-amber" : "text-bone",
            ].join(" ")}
            data-numeric
          >
            {/* The metric lands last: the row resolves into its result. */}
            <FlapText delay={index * 2 + 7}>{service.metric.value}</FlapText>
          </span>
          <span className="label mt-2 flex items-center gap-2 text-[0.72rem] md:justify-end">
            <SignalLamps status={service.status} />
            <span className={live ? "text-signal" : undefined}>
              {statusLabel[service.status]}
            </span>
            <span className="text-sage-deep">·</span>
            {service.metric.label}
          </span>
        </span>

        <span className="mt-4 flex items-center gap-2 text-sage transition-colors duration-[var(--tick)] group-hover:text-amber md:mt-0 md:justify-end">
          <span className="label md:sr-only">
            {open ? "Hide detail" : "What was built"}
          </span>
          <Chevron open={open} />
        </span>
      </button>

      {/* The labor beneath the spectacle. */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key={panelId}
            data-animate
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduced ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-hair bg-cell/45 px-5 py-7 sm:px-8 xl:px-12 2xl:px-20 md:grid md:grid-cols-[4.5rem_minmax(0,1fr)] md:gap-5 lg:grid-cols-[5.5rem_minmax(0,1fr)]">
              <span className="label hidden md:block">Beneath</span>
              <div>
                <ul className="space-y-3.5">
                  {service.detail.map((line) => (
                    <li
                      key={line}
                      className="max-w-[72ch] border-l border-rule pl-4 text-[0.95rem] leading-relaxed text-bone/85 md:text-base"
                    >
                      {line}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {service.stack.map((s) => (
                    <span
                      key={s}
                      className="border border-rule px-2.5 py-1 font-[family-name:var(--font-cell)] text-[0.68rem] uppercase tracking-[0.12em] text-sage"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Placeholder is a reminder for the author, never shipped to a
                    visitor: in production a row with no media simply has none. */}
                {service.media || process.env.NODE_ENV === "production" ? null : (
                  <div className="mt-7 flex min-h-[9rem] items-center justify-center border border-dashed border-rule px-6 py-8 text-center">
                    <span className="label max-w-[40ch] leading-relaxed text-sage-deep">
                      Media slot · drop a screenshot in /public/media and set{" "}
                      <code className="font-[family-name:var(--font-cell)] normal-case tracking-normal text-sage">
                        media
                      </code>{" "}
                      on this entry in content/portfolio.ts
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

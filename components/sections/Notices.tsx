"use client";

import { FlapText } from "@/components/board/FlapText";
import { notices } from "@/content/portfolio";

/** Service notices: the board's announcement strip, two up on wide screens. */
export function Notices() {
  return (
    <section
      aria-labelledby="notices-heading"
      className="border-t border-rule px-5 py-20 sm:px-8 xl:px-12 2xl:px-20 md:py-28"
    >
      <div className="flex items-end justify-between gap-6">
        <h2
          id="notices-heading"
          className="text-[clamp(2rem,5.5vw,3rem)] font-bold uppercase leading-none tracking-[-0.02em] text-bone"
        >
          Service notices
        </h2>
        <p className="label pb-1 text-right text-[0.7rem] md:text-[0.76rem]">
          Posted to the board
        </p>
      </div>

      <ul className="mt-8 grid gap-px border border-rule bg-rule md:grid-cols-2">
        {notices.map((n, i) => (
          <li key={n.title} className="flex flex-col gap-4 bg-ink p-6 md:p-8">
            <div className="flex items-baseline justify-between gap-4 border-b border-hair pb-4">
              <span
                className="tabular text-[2rem] font-bold leading-none text-amber"
                data-numeric
              >
                <FlapText delay={i * 4}>{n.year}</FlapText>
              </span>
              <span className="label text-[0.68rem] text-signal">Announced</span>
            </div>
            <div>
              <h3 className="text-[1.3rem] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-bone md:text-[1.5rem]">
                {n.title}
              </h3>
              <p className="mt-2.5 max-w-[46ch] text-[0.95rem] leading-relaxed text-sage md:text-base">
                {n.body}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

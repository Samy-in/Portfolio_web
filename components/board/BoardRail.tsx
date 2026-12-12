"use client";

import { FlapText } from "./FlapText";
import { BoardClock, PlatformTrack } from "./LiveState";
import { person, services } from "@/content/portfolio";

/**
 * The hero band: one full-height board. Three strips — a status rail at the
 * top, the name and summary in the middle, the action and live readouts at the
 * bottom — so the visitor gets the whole identity before they scroll once.
 */
export function BoardRail() {
  const live = services.find((s) => s.status === "live") ?? services[0];

  return (
    <header className="relative flex min-h-[100svh] flex-col border-b-2 border-amber">
      {/* top strip: the station sign */}
      <div className="flex items-center justify-between gap-4 border-b border-rule px-5 py-3.5 sm:px-8 xl:px-12 2xl:px-20">
        <span className="label text-[0.68rem] md:text-[0.74rem]">
          Mumbai · Live board
        </span>
        <PlatformTrack className="label text-[0.68rem] md:text-[0.74rem]" />
      </div>

      {/* main strip */}
      <div className="flex flex-1 flex-col justify-center gap-10 px-5 py-12 sm:px-8 xl:px-12 2xl:px-20 md:gap-14 md:py-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-12">
          <h1 className="min-w-0 text-[clamp(3.5rem,13vw,9rem)] font-bold uppercase leading-[0.82] tracking-[-0.04em]">
            <FlapText as="div" className="block text-bone">
              {person.firstName}
            </FlapText>
            <FlapText as="div" delay={6} className="block text-amber">
              {person.lastName}
            </FlapText>
          </h1>

          <div className="shrink-0 md:pt-2 md:text-right">
            <BoardClock className="tabular block text-[clamp(2.75rem,8vw,4.5rem)] font-bold leading-[0.88] tracking-[-0.03em] text-amber" />
            <span className="label mt-3 block text-[0.7rem] md:text-[0.76rem]">
              {person.role}
            </span>
          </div>
        </div>

        <div className="grid gap-10 border-t border-rule pt-10 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:gap-16 md:pt-12">
          <p className="max-w-[58ch] text-[1.15rem] leading-relaxed text-bone/85 md:text-[1.4rem] md:leading-[1.5]">
            {person.summary}
          </p>

          <dl className="grid grid-cols-2 gap-x-8 gap-y-6 self-start sm:grid-cols-3 md:grid-cols-2">
            <Readout label="Now serving" value={live.destination} />
            <Readout label="Since" value="Feb 2026" />
            <Readout label="Services" value={`${services.length} on the board`} />
            <Readout label="Based" value={person.city} />
          </dl>
        </div>
      </div>

      {/* bottom strip: the one action, and the way down */}
      <div className="flex flex-col gap-4 border-t border-rule px-5 py-5 sm:px-8 xl:px-12 2xl:px-20 md:flex-row md:items-center md:justify-between">
        <p className="label text-[0.72rem] md:text-[0.8rem]">
          Now boarding · {person.availability}
        </p>
        <div className="flex items-center gap-4">
          <a
            href="#departures-heading"
            className="plate-ghost hidden items-center gap-2 px-5 py-3.5 text-[0.78rem] font-bold uppercase tracking-[0.16em] no-underline sm:inline-flex"
          >
            See the board
            <svg
              viewBox="0 0 16 16"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="square"
              aria-hidden
            >
              <path d="M8 2v11M3.5 8.5L8 13l4.5-4.5" />
            </svg>
          </a>
          <a
            href={`mailto:${person.email}`}
            className="plate inline-flex shrink-0 items-center justify-center px-6 py-3.5 text-[0.88rem] font-bold uppercase tracking-[0.16em] no-underline"
          >
            {person.email}
          </a>
        </div>
      </div>
    </header>
  );
}

function Readout({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="label text-[0.66rem]">{label}</dt>
      <dd className="mt-1.5 truncate text-[1.05rem] font-bold uppercase tracking-[-0.01em] text-bone md:text-[1.15rem]">
        {value}
      </dd>
    </div>
  );
}

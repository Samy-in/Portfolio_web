"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { currentTick, useTick } from "@/lib/clock";
import { skills } from "@/content/portfolio";

/**
 * Rolling stock: what the services run on. Each chip is a flap cell that turns
 * once when touched, on the page's clock, so the whole wall can be played.
 */
export function RollingStock() {
  return (
    <section aria-labelledby="stock-heading" className="border-t border-rule px-5 py-20 sm:px-8 xl:px-12 2xl:px-20 md:py-28">
      <h2
        id="stock-heading"
        className="text-[clamp(2rem,5.5vw,3rem)] font-bold uppercase leading-none tracking-[-0.02em] text-bone"
      >
        Rolling stock
      </h2>

      <div className="mt-8 border-t border-rule">
        {skills.map((group) => (
          <div
            key={group.group}
            className="border-b border-hair py-5 md:grid md:grid-cols-[11rem_minmax(0,1fr)] md:gap-6"
          >
            <span className="label block pt-1 text-[0.72rem]">{group.group}</span>
            <ul className="mt-3 flex flex-wrap gap-2 md:mt-0">
              {group.items.map((item) => (
                <li key={item}>
                  <TurnChip label={item} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

const DRUM = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789./+";

function TurnChip({ label }: { label: string }) {
  const reduced = useReducedMotion();
  const [from, setFrom] = useState<number | null>(null);

  if (reduced) return <ChipShell>{label}</ChipShell>;
  return from === null ? (
    <ChipShell onEnter={() => setFrom(currentTick())}>{label}</ChipShell>
  ) : (
    <TurningChip label={label} from={from} onDone={() => setFrom(null)} />
  );
}

function TurningChip({
  label,
  from,
  onDone,
}: {
  label: string;
  from: number;
  onDone: () => void;
}) {
  const tick = useTick();
  const done = tick - from >= 4; // four ticks of drum, then the label lands back

  useEffect(() => {
    if (done) onDone();
  }, [done, onDone]);

  if (done) return <ChipShell>{label}</ChipShell>;

  const scrambled = [...label]
    .map((c, i) => (c === " " ? " " : DRUM[(tick * 5 + i * 11) % DRUM.length]))
    .join("");

  return (
    <ChipShell turning>
      <span className="sr-only">{label}</span>
      <span aria-hidden>{scrambled}</span>
    </ChipShell>
  );
}

function ChipShell({
  children,
  onEnter,
  turning,
}: {
  children: React.ReactNode;
  onEnter?: () => void;
  turning?: boolean;
}) {
  return (
    <span
      onMouseEnter={onEnter}
      className={[
        "flap-cell block min-w-0 px-3 py-2 font-[family-name:var(--font-cell)] text-[0.74rem] uppercase tracking-[0.1em] transition-colors duration-[var(--tick)]",
        turning ? "text-sage" : "text-bone hover:text-amber",
      ].join(" ")}
    >
      {children}
    </span>
  );
}

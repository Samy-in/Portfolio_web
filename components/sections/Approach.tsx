"use client";

import { whenIdle } from "@/lib/idle";
import { useEffect, useRef, useState } from "react";
import { steps } from "@/content/portfolio";
import { DeviceShowcase } from "@/components/motion/DeviceShowcase";

/**
 * The three-step story, pinned, with the work held in a hand beside it.
 *
 * One viewport is held while the step index advances, which is what makes
 * scroll position map to narrative position. The device follows that same
 * index, so advancing a step cuts the phone to the next project through the
 * halftone -- the reference puts its product scenes behind exactly that cut
 * rather than fading between them.
 *
 * Under prefers-reduced-motion the pinning is never registered and the steps
 * render as a plain stacked list, which is the honest static equivalent.
 */
export function Approach() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced || !root.current) return;

    let kill: (() => void) | undefined;
    let cancelled = false;

    whenIdle()
      .then(() => Promise.all([import("gsap"), import("gsap/ScrollTrigger")]))
      .then(([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled || !root.current) return;
        gsap.registerPlugin(ScrollTrigger);
        setPinned(true);

        const trigger = ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          // One extra viewport per step beyond the first.
          end: () => `+=${window.innerHeight * steps.length}`,
          pin: true,
          pinSpacing: true,
          onUpdate: (self) => {
            const next = Math.min(
              steps.length - 1,
              Math.floor(self.progress * steps.length),
            );
            setActive(next);
          },
        });

        kill = () => {
          trigger.kill();
          setPinned(false);
        };
      });

    return () => {
      cancelled = true;
      kill?.();
    };
  }, []);

  return (
    <section id="approach" ref={root} className="relative">
      <div
        className={pinned ? "flex h-[100svh] items-center" : "py-(--space-act)"}
      >
        <div className="u-shell w-full">
          <p className="u-mono text-ember" data-reveal>
            How I work
          </p>

          <div className="mt-(--space-block) grid gap-(--space-block) lg:grid-cols-[1fr_1fr] lg:items-center">
            {/* Step list. When pinned, the inactive steps recede rather than
                disappear, so the reader keeps the whole shape in view. */}
            <ol className="flex flex-col gap-(--space-tight)">
              {steps.map((step, i) => {
                const isActive = !pinned || i === active;
                return (
                  <li
                    key={step.index}
                    aria-current={pinned && i === active ? "step" : undefined}
                    className="transition-opacity duration-(--dur-base) ease-(--ease-standard)"
                    style={{ opacity: isActive ? 1 : 0.28 }}
                    data-reveal={pinned ? undefined : ""}
                  >
                    <div className="flex gap-5">
                      <span className="u-mono mt-2 shrink-0 text-ember">
                        {step.index}
                      </span>
                      <div>
                        <h2 className="u-heading text-(length:--text-h2) text-bone">
                          {step.title}
                        </h2>
                        <p className="u-measure mt-3 text-(length:--text-lead) text-bone-muted">
                          {step.body}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* The work, held. Takes the column the progress rail used to
                have: the device already says which step is current, so a
                separate rail was saying it twice. */}
            <div className="flex flex-col justify-end gap-6">
              <DeviceShowcase
                index={pinned ? active : undefined}
                count={steps.length}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

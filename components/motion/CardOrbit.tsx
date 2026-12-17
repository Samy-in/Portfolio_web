"use client";

import { useEffect, useRef } from "react";
import { projects } from "@/content/portfolio";

/**
 * The panels orbiting the portrait.
 *
 * Measured off the reference rather than eyeballed. Tracking two labelled
 * panels across t=18.0 to t=21.0, one frame per second:
 *
 *   $20,799.40  (680,178) (723,193) (748,203) (778,238)
 *   $28,227.59  (470,213) (490,222) (545,228) (590,232)
 *
 * Both travel right and down, about 41px/s rightward once scaled to a
 * 1440px viewport, with roughly half that downward. Panels enter at the left
 * edge, cross the front face-on, and turn edge-on at the right. That is a
 * ring turning about a vertical axis, seen from outside -- not a conveyor,
 * and not a fixed arrangement.
 *
 * So: a ring of panels, tilted on Z to turn the horizontal sweep into the
 * diagonal the reference has, rotating at a rate that reproduces the
 * measured 41px/s at the front of the circle. Perspective does the rest --
 * panels grow as they come round the front and compress to edge-on at the
 * sides, with no per-frame JavaScript.
 *
 * Panels are projections, not cards: near-transparent, no border, no
 * backdrop blur, overlaid with the same dot grid as the halftone, so the
 * face reads straight through them.
 *
 * Decorative, so aria-hidden, and stopped outright below md -- hidden is not
 * stopped, and an unguarded timeline animates invisible nodes forever.
 */

/**
 * Ring radius in px, and the period of one full turn.
 *
 * At the front of the circle a panel's horizontal speed is R * omega. The
 * reference measures ~41px/s there, so 340px of radius needs about 42s per
 * turn. Slower than it looks in a still: the drift is gentle.
 */
const RADIUS = 250;
/* Front-of-ring speed is RADIUS/PERIOD, so the two move together. The
   reference's front panel travels ~41 px/s at 1440px. 340/60 gave a
   measured 41.7. With the ring moved right and down its panels sit further
   from the perspective origin and magnify less, so 250 needed 40, not the
   44 the ratio alone predicts: this was measured, not computed. A smaller
   ring was needed
   to get the panel band off the portrait's face without pushing half of it
   past the right edge. Change one of these and the speed changes. */
const PERIOD = 40;

/**
 * The ring's tilt. rotateZ turns the horizontal sweep into the reference's
 * diagonal. The sign matters and is easy to get backwards: CSS y runs down,
 * so a POSITIVE rotateZ sends the rightward sweep downward, which is the
 * direction measured. The two tilts share the work: 26 degrees of rotateZ
 * alone hit the measured ratio but rolled every label with it, well past the
 * reference's 12-20 degrees, so part of the descent comes from rotateX
 * instead.
 */
const TILT = "rotateZ(5deg) rotateX(9deg)";

/**
 * Each project sits on the ring twice, half a turn apart. Hiding backfaces
 * costs half the ring, and five panels left the stage nearly empty against
 * the reference's ten. Because the two copies are 180 degrees apart, exactly
 * one of them faces the viewer at any moment, so the density doubles with no
 * visible duplicate.
 */
const COPIES = 2;

/** Per-slot height offset, so the ring is not a flat band of equal cards. */
/* Biased downward. The spread is the same, but centred below the ring's
   own axis so no slot parks at head height; the reference's panels sit at
   shoulder and chest level throughout. */
const LIFT = [-6, 40, 12, 58, 20, 48, 0, 28, 54, 8];

/**
 * Per-slot roll. The reference's panels are not all canted the same way --
 * a ring with one uniform tilt reads as a machine part rather than a drift
 * of loose projections.
 */
const TWIST = [-3, 2, -1, 3, -2, 1, 2, -3, 1, -1];

const DOTS = {
  backgroundImage:
    "radial-gradient(circle, rgba(243,239,232,0.09) 0.9px, transparent 1px)",
  backgroundSize: "3.5px 3.5px",
};

export function CardOrbit({ className }: { className?: string }) {
  const fade = useRef<HTMLDivElement>(null);
  const shell = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fadeEl = fade.current;
    const shellEl = shell.current;
    const ringEl = ring.current;
    if (!fadeEl || !shellEl || !ringEl) return;
    /* Hidden is not stopped: without this the ring still turns below md,
       animating invisible nodes on the device least able to afford it. */
    if (!window.matchMedia("(min-width: 768px)").matches) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let kill: (() => void) | undefined;
    let cancelled = false;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled || !ring.current) return;
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
          /* One fade for the whole ring, not per panel: the panels'
             transforms are server-rendered and correct, so there is nothing
             to reset and nothing to flash.

             It gets its own element. Sharing one with the scroll tween below
             puts two tweens on the same opacity, and ScrollTrigger pins it
             to 1 at scroll-top the moment it initialises -- which kills the
             entrance outright and pops the panels in on load. */
          gsap.to(fadeEl, { opacity: reduced ? 0.7 : 1, duration: 0.9, delay: 1.3, ease: "power2.out" });

          if (reduced) {
            /* A still ring is a different problem from a turning one. The
               second copy of each project exists to keep the stream dense
               while panels sweep past; with nothing moving it only parks
               more card over the face, permanently. Sweeping the ring for a
               clearer angle does not help -- face overlap varies by less
               than a third across a full turn -- so drop the copies and
               lighten what is left. */
            gsap.set(gsap.utils.toArray<HTMLElement>("[data-panel]").slice(projects.length), {
              display: "none",
            });
          } else {
            gsap.to(ringEl, {
              rotationY: 360,
              duration: PERIOD,
              ease: "none",
              repeat: -1,
            });
          }

          gsap.to(shellEl, {
            z: -260,
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: shellEl,
              start: "top top",
              end: "bottom top",
              scrub: 0.7,
            },
          });
        }, shellEl);

        const fine = !reduced && window.matchMedia("(pointer: fine)").matches;
        const rotX = gsap.quickTo(shellEl, "rotationX", { duration: 1.1, ease: "power3" });
        const rotY = gsap.quickTo(shellEl, "rotationY", { duration: 1.1, ease: "power3" });
        const onMove = (e: PointerEvent) => {
          rotY((e.clientX / window.innerWidth - 0.5) * 10);
          rotX((e.clientY / window.innerHeight - 0.5) * -7);
        };
        if (fine) window.addEventListener("pointermove", onMove, { passive: true });

        kill = () => {
          if (fine) window.removeEventListener("pointermove", onMove);
          ctx.revert();
        };
      },
    );

    return () => {
      cancelled = true;
      kill?.();
    };
  }, []);

  const slots = projects.length * COPIES;
  const step = 360 / slots;

  return (
    <div
      aria-hidden="true"
      className={`${className ?? ""} pointer-events-none hidden md:block`}
      style={{ perspective: "2200px" }}
    >
      {/* Entrance fade only. */}
      <div
        ref={fade}
        data-orbit-fade
        className="relative h-full w-full opacity-0"
        style={{ transformStyle: "preserve-3d" }}
      >
      {/* Shell carries the pointer parallax and the scroll recession. */}
      <div
        ref={shell}
        className="h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Static tilt: this is what makes the sweep read diagonally. */}
        <div className="h-full w-full" style={{ transform: TILT, transformStyle: "preserve-3d" }}>
          {/* The turning ring. */}
          <div ref={ring} className="h-full w-full" style={{ transformStyle: "preserve-3d" }}>
            {Array.from({ length: slots }, (_, i) => {
              const project = projects[i % projects.length];
              return (
              <article
                key={`${project.slug}-${i}`}
                data-panel
                className="absolute left-1/2 top-1/2 w-[10.5rem] overflow-hidden rounded-(--radius-card) border border-white/10 bg-ink/55 p-3.5 backdrop-blur-sm"
                style={{
                  ...DOTS,
                  /* Without this the far half of the ring shows its reverse
                     side and every label reads backwards. Hiding it also
                     gives the reference's behaviour for free: a panel
                     appears at the left, crosses the front, and is gone by
                     the time it turns edge-on at the right. */
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: [
                    "translate(-50%, -50%)",
                    `rotateY(${i * step}deg)`,
                    `translateZ(${RADIUS}px)`,
                    `translateY(${LIFT[i] ?? 0}px)`,
                    `rotateZ(${TWIST[i] ?? 0}deg)`,
                  ].join(" "),
                }}
              >
                <p className="u-mono text-(length:--text-micro) text-ember">
                  {project.index} &middot; {project.status} &middot; {project.year}
                </p>

                <p className="u-heading mt-2 text-(length:--text-h4) leading-none text-bone">
                  {project.name}
                </p>

                <p className="u-display mt-3 text-[2rem] leading-none text-bone">
                  {project.metric.value}
                </p>
                <p className="u-mono mt-1 text-(length:--text-micro) text-bone-muted">
                  {project.metric.label}
                </p>

                <p className="mt-3 line-clamp-2 text-(length:--text-caption) leading-snug text-bone-muted">
                  {project.plain}
                </p>

                <div className="mt-3 h-px w-full bg-bone/10" />

                <p className="u-mono mt-2 text-(length:--text-micro) leading-relaxed text-bone-faint">
                  {project.stack.slice(0, 4).join(" \u00b7 ")}
                </p>
              </article>
              );
            })}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  HalftoneScene,
  type HalftoneHandle,
} from "@/components/motion/HalftoneScene";
import { projects } from "@/content/portfolio";
import { quadTransform, type Point } from "@/lib/homography";
import { format, parseMetric } from "@/lib/count";

/**
 * The hand-held device plate, with a project running on the screen and its
 * numbers broken out as chips around it.
 *
 * Measured off the reference rather than invented. In the reference the same
 * idea is three layers, not one picture:
 *
 *   1. a photographic plate of a hand holding a phone, lit from one side;
 *   2. the app screen composited into the glass, in perspective;
 *   3. UI fragments detached from that screen, floating beside the phone with
 *      their own shadows, so they read as pulled out of the interface.
 *
 * Layer 2 is the part that cannot be faked with a rotation. The glass in
 * `device-plate.jpg` is a photographed rectangle, so its four corners are a
 * quadrilateral; `quadTransform` solves the homography onto them and the
 * screen is a plain DOM subtree after that, selectable and legible to a
 * screen reader.
 *
 * The screen shows this site's own project data. It is deliberately not a
 * screenshot of any product: a rendered portfolio card is honest about being
 * a portfolio card, where an invented dashboard would be claiming a UI that
 * does not exist.
 *
 * Changing project runs the reference's own cut. Measured off it at t=25.6
 * to t=27.0: the dots rise over about 0.8s, peak, and clear over about 0.6s,
 * and the scene underneath has already changed by the time they clear. The
 * entrance pass gets BRIGHTER and MORE saturated while it runs (Y 48 -> 71,
 * chroma 4.25 -> 8.30) because the dots carry the colour of what they are
 * dissolving; that is the opposite of the scene cut at t=37, which crushes
 * to monochrome. This is the entrance pass, so colour is kept.
 */

/* Corners of the glass as fractions of the plate, clockwise from top-left,
   read off the 4500x3000 original. Fractions rather than pixels because the
   plate scales with the viewport. */
const GLASS: readonly [Point, Point, Point, Point] = [
  [0.4511, 0.1683],
  [0.6467, 0.1650],
  [0.5233, 0.8367],
  [0.3189, 0.8317],
];

/* The screen's own coordinate space. Everything inside is laid out at this
   size and the homography does the rest, so the design is written in honest
   pixels instead of pre-distorted ones. */
const SCREEN_W = 390;
const SCREEN_H = 844;

/* The corners are the glass's own edge, so a screen laid exactly on them
   leaves a hairline of the plate's original screen showing wherever the
   detection rounded inward. Pushing the quad out by a fraction of its own
   size hides that under the bezel, which is dark and curved and gives the
   overscan somewhere to go. */
const OVERSCAN = 1.015;

function expand(
  corners: readonly [Point, Point, Point, Point],
  by: number,
): readonly [Point, Point, Point, Point] {
  const cx = corners.reduce((n, p) => n + p[0], 0) / 4;
  const cy = corners.reduce((n, p) => n + p[1], 0) / 4;
  return corners.map(
    ([x, y]) => [cx + (x - cx) * by, cy + (y - cy) * by] as Point,
  ) as unknown as readonly [Point, Point, Point, Point];
}

const ALL = projects.filter((p) => p.verified).slice(0, 4);

/* Measured off the reference's entrance pass, not chosen. */
const DOTS_IN = 800;
const DOTS_OUT = 600;

export function DeviceShowcase({
  className = "",
  /** Controlled index. Omitted, the component advances itself. */
  index,
  /** How many projects the caller can actually reach. Clamped to what
      exists, so the counter never promises a project nothing can select. */
  count,
}: {
  className?: string;
  index?: number;
  count?: number;
}) {
  const controlled = index !== undefined;
  const shown = ALL.slice(0, Math.min(count ?? ALL.length, ALL.length));
  const plate = useRef<HTMLDivElement>(null);
  const [matrix, setMatrix] = useState<string | null>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const shader = useRef<HalftoneHandle | null>(null);
  const pass = useRef<number | null>(null);

  const fit = useCallback(() => {
    const el = plate.current;
    if (!el) return;
    const { width, height } = el.getBoundingClientRect();
    if (!width || !height) return;
    const corners = expand(GLASS, OVERSCAN).map(
      ([x, y]) => [x * width, y * height] as Point,
    ) as unknown as readonly [Point, Point, Point, Point];
    setMatrix(quadTransform(SCREEN_W, SCREEN_H, corners));
  }, []);

  useEffect(() => {
    fit();
    const el = plate.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [fit]);

  /* The cut. Dots rise, the screen changes behind them at the peak, dots
     clear -- so the change of project is never visible as a crossfade. With
     no shader (mobile, reduced motion, no WebGL) `handle` is null and the
     swap is immediate, which is the honest static equivalent. */
  const cutTo = useCallback((next: number) => {
    const handle = shader.current;
    if (!handle) {
      setActive(next);
      return;
    }
    if (pass.current !== null) cancelAnimationFrame(pass.current);

    const started = performance.now();
    let swapped = false;

    const frame = (now: number) => {
      const t = now - started;
      if (t < DOTS_IN) {
        handle.setDots(t / DOTS_IN);
      } else {
        if (!swapped) {
          setActive(next);
          swapped = true;
        }
        const out = (t - DOTS_IN) / DOTS_OUT;
        handle.setDots(Math.max(0, 1 - out));
        if (out >= 1) {
          pass.current = null;
          return;
        }
      }
      pass.current = requestAnimationFrame(frame);
    };
    pass.current = requestAnimationFrame(frame);
  }, []);

  useEffect(
    () => () => {
      if (pass.current !== null) cancelAnimationFrame(pass.current);
    },
    [],
  );

  /* Controlled: follow the index the parent gives us. */
  const wanted = controlled
    ? Math.min(Math.max(index, 0), shown.length - 1)
    : null;
  const shownRef = useRef(active);
  shownRef.current = active;
  useEffect(() => {
    if (wanted === null || wanted === shownRef.current) return;
    cutTo(wanted);
  }, [wanted, cutTo]);

  /* Uncontrolled: advance on a timer, but never while the visitor is reading
     it, and never under reduced motion -- a carousel that moves itself is the
     single most common way this pattern becomes unusable. */
  useEffect(() => {
    if (controlled || paused || shown.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () => cutTo((shownRef.current + 1) % shown.length),
      5200,
    );
    return () => window.clearInterval(id);
  }, [controlled, paused, cutTo]);

  const project = shown[active] ?? shown[0];
  const counted = useCount(project?.metric.value ?? "");
  if (!shown.length) return null;

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        ref={plate}
        className="relative w-full overflow-hidden rounded-(--radius-frame)"
        style={{ aspectRatio: "3 / 2" }}
      >
        {/* The still is always there; the shader draws over it when it can.
            That ordering is what makes the degraded path correct instead of
            blank -- HalftoneScene renders nothing on mobile, under reduced
            motion, or without WebGL. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/device-plate.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <HalftoneScene
          scenes={["/media/device-plate.jpg"]}
          trigger="manual"
          className="absolute inset-0 h-full w-full"
          onReady={(handle) => {
            shader.current = handle;
            handle.setDots(0);
          }}
        />

        {/* The glass. Hidden until the matrix is solved, because an
            untransformed 390x844 block over the plate is a visible flash. */}
        <div
          aria-hidden
          className="absolute top-0 left-0 origin-top-left overflow-hidden"
          style={{
            width: SCREEN_W,
            height: SCREEN_H,
            transform: matrix ?? undefined,
            opacity: matrix ? 1 : 0,
            transition: "opacity 240ms ease-out",
            borderRadius: 42,
            background:
              "linear-gradient(170deg, #11161c 0%, #0b0f14 55%, #070a0e 100%)",
          }}
        >
          <div className="flex h-full flex-col px-7 pt-14 pb-10 text-left">
            <p className="u-mono text-[13px] tracking-[0.18em] text-bone/45">
              {project.index} / {String(shown.length).padStart(2, "0")}
            </p>

            <h3 className="mt-7 text-[34px] leading-[1.08] font-medium text-bone">
              {project.name}
            </h3>

            <p className="mt-5 text-[15px] leading-relaxed text-bone/60">
              {project.plain}
            </p>

            <div className="mt-9 rounded-2xl border border-bone/10 bg-bone/[0.04] px-5 py-4">
              <p className="text-[40px] leading-none font-medium text-bone tabular-nums">
                {counted}
              </p>
              <p className="u-mono mt-2 text-[12px] tracking-[0.14em] text-bone/45">
                {project.metric.label}
              </p>
            </div>

            <ul className="mt-auto flex flex-wrap gap-2">
              {project.stack.slice(0, 4).map((item) => (
                <li
                  key={item}
                  className="u-mono rounded-full border border-bone/10 px-3 py-1.5 text-[11px] text-bone/55"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Layer 3: fragments lifted out of the screen. Positioned against the
            plate, not the glass, so they keep their own flat geometry the way
            the reference's do. */}
        <Chip className="top-[22%] left-[6%]" delay={0}>
          <span className="u-mono text-[11px] tracking-[0.14em] opacity-55">
            {project.metric.label}
          </span>
          <span className="mt-1 block text-[22px] leading-none">
            {project.metric.value}
          </span>
        </Chip>

        <Chip className="top-[58%] left-[2%]" delay={120}>
          <span className="u-mono text-[9px] tracking-[0.12em]">
            {project.stack[0]}
          </span>
        </Chip>

        <Chip className="top-[34%] right-[12%]" delay={240}>
          <span className="u-mono text-[9px] tracking-[0.12em]">
            {project.year}
          </span>
        </Chip>

        <Chip className="top-[66%] right-[16%]" delay={360}>
          <span className="u-mono text-[9px] tracking-[0.12em]">
            {project.status}
          </span>
        </Chip>
      </div>

      {/* The readable copy of what is on the glass. The glass itself is
          aria-hidden -- it is a photograph of text in perspective -- so this
          block is the accessible content at every width. Below md it is also
          the visible content, because the screen is too small to read there
          and the chips would sit on top of the phone. */}
      <div className="mt-6 md:sr-only">
        <h3 className="text-(length:--text-h3) text-bone">{project.name}</h3>
        <p className="mt-3 text-bone-faint">{project.plain}</p>
        <p className="u-mono mt-4 text-bone">
          {project.metric.value}
          <span className="ml-2 opacity-55">{project.metric.label}</span>
        </p>
      </div>

      {/* Caption and step counter, bottom left, as the reference has them. */}
      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="u-mono rounded-full border border-current/15 px-3 py-1 text-(length:--text-caption) opacity-55">
          Step {String(active + 1).padStart(2, "0")} /{" "}
          {String(shown.length).padStart(2, "0")}
        </span>
        <div className={`flex-wrap gap-1 ${controlled ? "hidden" : "flex"}`}>
          {shown.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => cutTo(i)}
              aria-label={`Show ${p.name}`}
              aria-current={i === active}
              className="h-11 px-3 text-(length:--text-caption) whitespace-nowrap opacity-55 transition-opacity hover:opacity-100 aria-[current=true]:opacity-100"
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Counts to the metric whenever it changes. Returns the final string
 * immediately under reduced motion, and for any value that is not a number.
 */
function useCount(raw: string, ms = 900): string {
  const [text, setText] = useState(raw);

  useEffect(() => {
    const parsed = parseMetric(raw);
    if (
      !parsed ||
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setText(raw);
      return;
    }

    let frame = 0;
    const started = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - started) / ms);
      /* easeOutExpo: most of the distance early, so it reads as settling. */
      const e = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setText(format(parsed, parsed.value * e));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [raw, ms]);

  return text;
}

function Chip({
  children,
  className,
  delay,
}: {
  children: React.ReactNode;
  className: string;
  delay: number;
}) {
  return (
    <div
      aria-hidden
      className={`absolute hidden rounded-2xl border border-white/15 bg-white/[0.07] px-3 py-2 text-bone backdrop-blur-xl md:block ${className}`}
      style={{
        boxShadow: "0 10px 30px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)",
        transform: "perspective(900px) rotateY(-14deg) rotateX(4deg)",
        animation: `chip-in 620ms ${delay}ms cubic-bezier(0.22,1,0.36,1) both`,
      }}
    >
      {children}
    </div>
  );
}

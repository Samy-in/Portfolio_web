"use client";

import { useEffect, useRef, useState } from "react";
import { whenIdle } from "@/lib/idle";

/**
 * Halftone scene dissolve.
 *
 * The frame breaks into a fine grid of dots, the dots carry the cut to the
 * next image, then they resolve away over it. Three things make it read as
 * the printed-bitmap transition rather than a crossfade:
 *
 *   1. Dot *area* tracks source luminance, so radius is sqrt(luminance).
 *   2. Cells resolve in noise-ordered clumps, not along a clean edge. A
 *      per-cell hash sets when each cell gives up its dot.
 *   3. Saturation is crushed and contrast raised at the peak, so the middle
 *      of the transition is near monochrome and the colour returns with the
 *      photograph.
 *
 * Driven by two uniforms the caller computes: `uDots` is how halftoned the
 * frame is (0 clean, 1 all dots) and `uSwap` picks between the outgoing and
 * incoming texture. An intro holds uSwap at 0 and runs uDots 1 -> 0; a
 * transition runs uDots 1 -> 0 -> 1 and flips uSwap across the peak.
 *
 * Raw WebGL on one fullscreen triangle. A 3D library would cost several
 * hundred kB of JavaScript to draw one rectangle.
 *
 * Renders nothing under prefers-reduced-motion or without WebGL, so whatever
 * the caller stacks underneath (a plain <img>) is what the visitor sees.
 */

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTexA;
uniform sampler2D uTexB;
uniform vec2 uRes;
uniform vec2 uImgA;
uniform vec2 uImgB;
uniform float uDots;
uniform float uBuild;
uniform float uSwap;
uniform float uGrid;
uniform vec3 uInk;

/* object-fit: cover, done in UV space. */
vec2 coverUv(vec2 uv, vec2 img) {
  float ca = uRes.x / uRes.y;
  float ia = img.x / img.y;
  vec2 s = ca > ia ? vec2(1.0, ia / ca) : vec2(ca / ia, 1.0);
  return (uv - 0.5) * s + 0.5;
}

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec2 aspect = vec2(uRes.x / uRes.y, 1.0);

  /* Square cells regardless of canvas shape. */
  vec2 g = vUv * aspect * uGrid;
  vec2 id = floor(g);
  vec2 cell = id + 0.5;
  vec2 cellUv = cell / (aspect * uGrid);

  vec3 cellColor = mix(
    texture2D(uTexA, coverUv(cellUv, uImgA)).rgb,
    texture2D(uTexB, coverUv(cellUv, uImgB)).rgb,
    uSwap
  );
  float l = luma(cellColor);

  /* When this cell gives up its dot. Mostly random so the frame resolves in
     clumps, with a slight bottom-up bias so faces land before shoulders. */
  float order = hash(id) * 0.74 + (1.0 - vUv.y) * 0.26;
  float alive = smoothstep(order - 0.2, order + 0.2, uDots);

  /* Dot area proportional to luminance, shrinking to nothing as it resolves.
     No floor: a black cell must emit no dot at all. That is what lets a
     subject lit against a black field materialise as its own silhouette
     instead of the whole frame dotting up around it. Capped at half a cell
     so bright dots stay round rather than clipping square on the cell edge. */
  float radius = min(sqrt(l) * 0.64, 0.5) * alive;
  float dotMask = 1.0 - smoothstep(radius - 0.08, radius + 0.08, length(g - cell));

  /* The entrance pass keeps colour. Measured on the reference across
     t=25.6 to 26.8, chroma RISES while the dots run (4.25 -> 8.30) because
     each dot carries the colour of the cell it replaced. An 0.8 mix crushed
     that to grey and inverted the direction. */
  vec3 dotColor = mix(cellColor, vec3(l), 0.35);
  dotColor = clamp((dotColor - 0.46) * 1.35 + 0.5, 0.0, 1.0);

  vec3 photo = mix(
    texture2D(uTexA, coverUv(vUv, uImgA)).rgb,
    texture2D(uTexB, coverUv(vUv, uImgB)).rgb,
    uSwap
  );

  /* Partial, not full. At full alive the frame collapsed to ink and dots
     had nothing to sit against: local contrast DROPPED at peak dots, where
     the reference's rises (its frame stays legible at Y 48-71 throughout).
     Holding some of the photograph is what keeps the subject readable. */
  vec3 base = mix(photo, uInk, alive * 0.52);
  vec3 col = mix(base, dotColor, dotMask * alive);

  /* Materialisation. Cells arrive in the same noise order they later resolve
     in, and a cell that has not arrived yet is ink -- not the photograph. So
     the figure builds itself out of nothing instead of fading up. Held at 1
     for scene cuts, where there is nothing to build. */
  float present = smoothstep(order - 0.2, order + 0.2, uBuild);
  gl_FragColor = vec4(mix(uInk, col, present), 1.0);
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export type HalftoneHandle = {
  /** 0 = clean photo, 1 = full dots. */
  setDots: (v: number) => void;
  /** Index of the scene the dots resolve into. */
  setScene: (index: number, blend: number) => void;
};

export function HalftoneScene({
  scenes,
  className,
  /** "load" runs one dissolve in; "manual" hands control to onReady. */
  trigger = "load",
  /** Dots the frame back out as it scrolls away, after the load pass. */
  exit = false,
  onReady,
}: {
  scenes: string[];
  className?: string;
  trigger?: "load" | "manual";
  exit?: boolean;
  onReady?: (handle: HalftoneHandle) => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);
  /* Props captured per-effect: the callback identity must not restart WebGL. */
  const ready = useRef(onReady);
  ready.current = onReady;

  const key = scenes.join("|");

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    /* Phones skip the shader entirely. It needs the full-resolution source
       as a texture, which bypasses next/image and costs a few hundred kB
       over a mobile connection, plus a fullscreen WebGL surface -- for a dot
       grid most of which is below one device pixel at that width. */
    if (!window.matchMedia("(min-width: 768px)").matches) return;

    const srcs = key.split("|");
    const gl = el.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const uRes = u("uRes");
    const uImgA = u("uImgA");
    const uImgB = u("uImgB");
    const uDots = u("uDots");
    const uBuild = u("uBuild");
    const uSwap = u("uSwap");
    const uGrid = u("uGrid");

    gl.uniform1i(u("uTexA"), 0);
    gl.uniform1i(u("uTexB"), 1);
    /* --color-ink, so the gaps between dots match the page. */
    gl.uniform3f(u("uInk"), 0.047, 0.031, 0.024);

    const makeTexture = () => {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      return t;
    };
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
    const texA = makeTexture();
    const texB = makeTexture();

    let raf = 0;
    let disposed = false;
    let exitTween: { scrollTrigger?: { kill: () => void }; kill: () => void } | undefined;
    let images: HTMLImageElement[] = [];
    let dots = 1;
    let build = trigger === "load" ? 0 : 1;
    let swap = 0;
    let indexA = 0;
    let indexB = 0;

    const upload = (unit: number, tex: WebGLTexture | null, img: HTMLImageElement) => {
      gl.activeTexture(unit === 0 ? gl.TEXTURE0 : gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.uniform2f(unit === 0 ? uImgA : uImgB, img.naturalWidth, img.naturalHeight);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(el.clientWidth * dpr));
      const h = Math.max(1, Math.round(el.clientHeight * dpr));
      if (el.width === w && el.height === h) return false;
      el.width = w;
      el.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
      /* Cell size measured off the reference, not chosen. Horizontal
         autocorrelation of its dotted frames peaks at lag 13-14px (r=0.68)
         with lag-1 at +0.70, which is a grid of solid dots several pixels
         across. At 3.6px the dots fell below two pixels, lag-1 went
         NEGATIVE, and the effect read as film grain rather than halftone.

         The floor is 16 rather than 40 because this now runs on a device
         panel a few hundred pixels tall, not only on a full-bleed scene; at
         40 the floor itself set the pitch and the measured cells came back
         at 7px on that element. */
      gl.uniform1f(uGrid, Math.max(16, Math.round(h / dpr / 13.5)));
      return true;
    };

    const draw = () => {
      gl.uniform1f(uDots, dots);
      gl.uniform1f(uBuild, build);
      gl.uniform1f(uSwap, swap);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    /* Coalesce repeated setDots calls within a frame: ScrollTrigger scrub can
       fire more than once per tick. */
    let queued = false;
    const schedule = () => {
      if (queued || disposed) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        if (disposed) return;
        draw();
      });
    };

    /* The reference does not simply scroll its portrait away: the figure
       dots back out as it leaves, the same grid that built it running in
       reverse. Scrubbed rather than timed, so it tracks the scroll and
       reverses when the reader scrolls back up.

       Attached only after the load pass has finished, or the two would
       both be writing `dots` on the same frames. */
    const attachExit = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      whenIdle()
        .then(() => Promise.all([import("gsap"), import("gsap/ScrollTrigger")]))
        .then(([{ gsap }, { ScrollTrigger }]) => {
          if (disposed) return;
          gsap.registerPlugin(ScrollTrigger);
          const proxy = { v: 0 };
          exitTween = gsap.to(proxy, {
            v: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "center center",
              end: "bottom top",
              scrub: 0.5,
            },
            onUpdate: () => {
              dots = proxy.v;
              schedule();
            },
          });
        })
        .catch(() => {
          /* No exit pass; the frame simply scrolls away. */
        });
    };

    Promise.all(srcs.map(loadImage))
      .then((loaded) => {
        if (disposed) return;
        images = loaded;
        upload(0, texA, images[0]);
        upload(1, texB, images[Math.min(1, images.length - 1)]);
        indexB = Math.min(1, images.length - 1);
        resize();
        /* Draw the full dot grid before revealing the canvas, so the fade-in
           never shows an empty frame. */
        draw();
        setActive(true);

        if (trigger === "manual") {
          ready.current?.({
            setDots: (v) => {
              dots = Math.min(1, Math.max(0, v));
              schedule();
            },
            setScene: (index, blend) => {
              const a = Math.min(index, images.length - 1);
              const b = Math.min(index + 1, images.length - 1);
              if (a !== indexA) {
                upload(0, texA, images[a]);
                indexA = a;
              }
              if (b !== indexB) {
                upload(1, texB, images[b]);
                indexB = b;
              }
              swap = Math.min(1, Math.max(0, blend));
              schedule();
            },
          });
          draw();
          return;
        }

        /* Three beats, matching the reference: the figure builds itself out
           of dots, holds as a full grid long enough to be read, then resolves
           into the photograph. An ease-out on the resolve alone dumps almost
           all of its progress in the first few frames, so the hold is what
           makes the dot state visible at all. */
        const BUILD = 620;
        const HOLD = 540;
        const RESOLVE = 1400;
        let start = 0;
        const tick = (now: number) => {
          if (disposed) return;
          if (!start) start = now;
          const elapsed = now - start;

          const b = Math.min(1, elapsed / BUILD);
          /* easeOutQuad */
          build = 1 - (1 - b) * (1 - b);

          const t = Math.min(
            1,
            Math.max(0, (elapsed - BUILD - HOLD) / RESOLVE),
          );
          /* easeInOutCubic */
          dots = 1 - (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

          draw();
          if (t < 1) raf = requestAnimationFrame(tick);
          else if (exit) attachExit();
        };
        raf = requestAnimationFrame(tick);
      })
      .catch(() => {
        /* Leave the canvas transparent; the caller's <img> shows through. */
      });

    const onResize = () => {
      if (resize() && images.length) draw();
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      exitTween?.scrollTrigger?.kill();
      exitTween?.kill();
      window.removeEventListener("resize", onResize);
      gl.deleteTexture(texA);
      gl.deleteTexture(texB);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [key, trigger, exit]);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className={`${className ?? ""} transition-opacity duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        active ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}

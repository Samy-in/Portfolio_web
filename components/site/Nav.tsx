"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { person } from "@/content/portfolio";

const sections = [
  { label: "Work", href: "/#work" },
  { label: "Approach", href: "/#approach" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
];

/**
 * Fixed nav. Transparent over the hero, then a tinted blur once the page has
 * moved, so the headline is never competing with a bar.
 */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  /* Which act the bar is currently sitting over. The page runs dark, light,
     dark, and a tinted dark bar floating on the cream act reads as a mistake
     and buries that section's heading. */
  const [onLight, setOnLight] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      /* Does a light section cross the bar's own band? A handful of rects
         per frame, and only on frames where a scroll happened. */
      const bar = 64;
      const lit = Array.from(
        document.querySelectorAll<HTMLElement>('[data-act="light"]'),
      ).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top < bar && r.bottom > 0;
      });
      setOnLight(lit);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-(--dur-base) ease-(--ease-standard) ${
        !scrolled
          ? "bg-transparent"
          : onLight
            ? "bg-paper/85 backdrop-blur-md"
            : "bg-ink/80 backdrop-blur-md"
      }`}
    >
      <nav
        aria-label="Primary"
        className="u-shell flex h-16 items-center justify-between gap-4"
      >
        <Link
          href="/"
          className={`u-mono transition-opacity hover:opacity-70 ${onLight ? "text-soot" : "text-bone"}`}
        >
          {person.firstName} {person.lastName}
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {sections.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className={`text-(length:--text-caption) transition-colors duration-(--dur-fast) ${onLight ? "text-soot-muted hover:text-soot" : "text-bone-muted hover:text-bone"}`}
              >
                {s.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${person.email}`}
            className={`hidden rounded-(--radius-pill) px-4 py-2 text-(length:--text-caption) leading-none transition-colors duration-(--dur-fast) sm:inline-block ${onLight ? "bg-soot text-bone hover:bg-ink" : "bg-bone text-soot hover:bg-white"}`}
          >
            Get in touch
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className={`u-mono rounded-(--radius-pill) border px-4 py-2 md:hidden ${onLight ? "border-black/15 text-soot" : "border-white/15 text-bone"}`}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {/* Mobile sheet. Deliberately a full list with large hit areas, not a
          scaled-down copy of the desktop row. */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-rule-dark bg-ink/95 backdrop-blur-md md:hidden"
      >
        <ul className="u-shell flex flex-col py-2">
          {sections.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                onClick={() => setOpen(false)}
                className="block border-b border-rule-dark py-4 text-(length:--text-h4) text-bone"
              >
                {s.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${person.email}`}
              className="block py-4 text-(length:--text-h4) text-ember"
            >
              Get in touch
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

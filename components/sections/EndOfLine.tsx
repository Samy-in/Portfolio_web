"use client";

import { FlapText } from "@/components/board/FlapText";
import { education, person } from "@/content/portfolio";

/**
 * End of the line: the closing action, with the origin station beside it.
 * Links flagged unverified in content/portfolio.ts are never rendered as links;
 * the reminder to fix them shows in development only, not to visitors.
 */
export function EndOfLine() {
  const verified = person.links.filter((l) => l.verified);
  const unverified = person.links.filter((l) => !l.verified);
  const showDevNote = process.env.NODE_ENV !== "production" && unverified.length > 0;

  return (
    <footer
      id="contact"
      className="border-t-2 border-amber px-5 py-20 sm:px-8 xl:px-12 2xl:px-20 md:py-28"
    >
      <div className="grid gap-14 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-20">
        <div>
          <h2 className="text-[clamp(2.5rem,8vw,4.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-bone">
            <FlapText as="div">End of the line</FlapText>
          </h2>
          <p className="mt-6 max-w-[48ch] text-[1.1rem] leading-relaxed text-bone/85 md:text-[1.25rem]">
            {person.availability}. The fastest way to reach me is email.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={`mailto:${person.email}`}
              className="plate inline-flex items-center justify-center px-7 py-4 text-[0.95rem] font-bold uppercase tracking-[0.16em] no-underline"
            >
              {person.email}
            </a>
            {verified.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer noopener"
                className="plate-ghost inline-flex items-center justify-center px-6 py-4 text-[0.88rem] font-bold uppercase tracking-[0.16em] no-underline"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <dl className="self-end border-t border-rule pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0">
          <div>
            <dt className="label text-[0.68rem]">Origin station</dt>
            <dd className="mt-2 text-[1.3rem] font-bold uppercase leading-tight tracking-[-0.01em] text-bone md:text-[1.45rem]">
              {education.institution}
            </dd>
            <dd className="mt-2 text-[0.95rem] leading-relaxed text-sage">
              {education.degree}
            </dd>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-6 border-t border-hair pt-6">
            <div>
              <dt className="label text-[0.66rem]">In service</dt>
              <dd
                className="tabular mt-1.5 text-[1rem] font-bold text-bone"
                data-numeric
              >
                {education.period}
              </dd>
            </div>
            <div>
              <dt className="label text-[0.66rem]">Based</dt>
              <dd className="mt-1.5 text-[1rem] font-bold uppercase text-bone">
                {education.city}
              </dd>
            </div>
          </div>
        </dl>
      </div>

      {showDevNote && (
        <p className="mt-16 max-w-[70ch] border-t border-hair pt-5 text-[0.85rem] leading-relaxed text-sage-deep">
          Dev note, not shown in production:{" "}
          {unverified.map((l) => l.label).join(" and ")}{" "}
          {unverified.length > 1 ? "are" : "is"} hidden because the resume prints
          a handle that could not be verified. Set the real URL and flip{" "}
          <code className="font-[family-name:var(--font-cell)] text-sage">
            verified
          </code>{" "}
          to true in content/portfolio.ts.
        </p>
      )}
    </footer>
  );
}

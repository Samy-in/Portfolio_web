import { stats, skills, awards, education, experience } from "@/content/portfolio";
import { CountUp } from "@/components/motion/CountUp";
import { Marquee } from "@/components/motion/Marquee";

/**
 * The light act. Numbers, then the stack, then credentials. This is the
 * section a recruiter scans, so it is the least animated part of the page.
 *
 * The act is wrapped in a rounded card that sits over the dark section above
 * it, which is what gives the page its one structural break.
 */
export function Proof() {
  return (
    <section
      id="about"
      data-act="light"
      className="u-light relative z-10 rounded-t-(--radius-act) py-(--space-act)"
    >
      <div className="u-shell">
        {/* Stats */}
        <ul className="grid gap-(--space-tight) border-b border-rule-light pb-(--space-block) sm:grid-cols-3">
          {stats.map((stat) => (
            <li key={stat.label} data-reveal>
              <p className="u-heading text-(length:--text-h1) text-soot">
                <CountUp value={stat.value} />
              </p>
              <p className="mt-2 text-(length:--text-body) text-soot">
                {stat.label}
              </p>
              <p className="u-mono mt-1 text-soot-faint">{stat.note}</p>
            </li>
          ))}
        </ul>

        {/* The stack, as one moving line. The grouped list below is still
            the readable version; this is the overview you get without
            reading anything, which is what the reference's name row does. */}
        <Marquee
          items={skills.flatMap((group) => group.items)}
          className="border-b border-rule-light py-6"
        />

        {/* Position */}
        <div className="mt-(--space-block) grid gap-(--space-block) lg:grid-cols-[6fr_5fr]">
          <div>
            <p className="u-mono text-soot-faint" data-reveal>
              Right now
            </p>
            <h2
              className="u-heading mt-5 text-(length:--text-h2) text-soot"
              data-reveal
            >
              {experience.title} at {experience.company}, on {experience.product}.
            </h2>
            <p
              className="u-measure mt-5 text-(length:--text-lead) text-soot-muted"
              data-reveal
            >
              {experience.period}. Alongside {education.degree} at{" "}
              {education.institution}, {education.period}.
            </p>
          </div>

          <ul className="flex flex-col gap-5">
            {awards.map((award) => (
              <li
                key={award.title}
                className="border-t border-rule-light pt-5"
                data-reveal
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-(length:--text-h4) text-soot">
                    {award.title}
                  </h3>
                  <span className="u-mono shrink-0 text-soot-faint">
                    {award.year}
                  </span>
                </div>
                <p className="mt-2 text-(length:--text-body) text-soot-muted">
                  {award.body}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Stack */}
        <div className="mt-(--space-block) border-t border-rule-light pt-(--space-block)">
          <p className="u-mono text-soot-faint" data-reveal>
            Stack
          </p>
          <dl className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <div key={group.group} data-reveal>
                <dt className="u-mono text-soot-faint">{group.group}</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-(--radius-pill) border border-black/10 bg-black/[0.03] px-3 py-1.5 text-(length:--text-caption) text-soot"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

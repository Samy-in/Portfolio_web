import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, statusLabel, person } from "@/content/portfolio";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Button } from "@/components/ui/Button";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: `${project.name} — ${person.firstName} ${person.lastName}`,
    description: project.plain,
  };
}

/** Problem -> my role -> architecture -> outcome. Same four beats every time. */
export default async function CaseStudy({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="pt-16">
      <header className="u-shell py-(--space-section)">
        <Link
          href="/#work"
          className="u-mono text-bone-faint transition-colors duration-(--dur-fast) hover:text-bone"
        >
          &larr; All work
        </Link>

        <div className="mt-(--space-block) flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="u-mono text-ember">{project.index}</span>
              <span className="u-mono text-bone-faint">
                {statusLabel[project.status]} &middot; {project.year}
              </span>
            </div>
            <h1 className="u-heading mt-5 text-(length:--text-h1) text-bone">
              {project.name}
            </h1>
            <p className="u-measure mt-5 text-(length:--text-lead) text-bone-muted">
              {project.plain}
            </p>
          </div>

          <div className="text-right">
            <p className="u-heading text-(length:--text-h2) text-ember">
              {project.metric.value}
            </p>
            <p className="u-mono mt-1 text-bone-faint">{project.metric.label}</p>
          </div>
        </div>

        {!project.verified ? (
          <p className="u-mono mt-8 rounded-(--radius-card) border border-dashed border-ember/40 bg-ember/[0.06] px-4 py-3 text-ember">
            Draft: this case study contains placeholder copy awaiting
            confirmation.
          </p>
        ) : null}
      </header>

      <div className="u-shell">
        <MediaFrame
          src={project.media}
          alt={`${project.name} interface`}
          label={`${project.name} hero shot: product UI, dashboard or architecture diagram.`}
          ratio="16 / 9"
          priority
        />
      </div>

      <div className="u-shell py-(--space-section)">
        <div className="grid gap-(--space-block) lg:grid-cols-[1fr_2fr]">
          <h2 className="u-mono text-ember">The problem</h2>
          <p className="u-measure text-(length:--text-h4) leading-relaxed text-bone">
            {project.study.problem}
          </p>
        </div>

        <div className="mt-(--space-block) grid gap-(--space-block) border-t border-rule-dark pt-(--space-block) lg:grid-cols-[1fr_2fr]">
          <h2 className="u-mono text-ember">My role</h2>
          <p className="u-measure text-(length:--text-lead) text-bone-muted">
            {project.study.role}
          </p>
        </div>

        <div className="mt-(--space-block) grid gap-(--space-block) border-t border-rule-dark pt-(--space-block) lg:grid-cols-[1fr_2fr]">
          <h2 className="u-mono text-ember">Architecture</h2>
          <ol className="flex flex-col gap-5">
            {project.study.architecture.map((item, i) => (
              <li key={item} className="flex gap-5">
                <span className="u-mono mt-1.5 shrink-0 text-bone-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="u-measure text-(length:--text-lead) text-bone-muted">
                  {item}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-(--space-block) grid gap-(--space-block) border-t border-rule-dark pt-(--space-block) lg:grid-cols-[1fr_2fr]">
          <h2 className="u-mono text-ember">Outcome</h2>
          <ul className="flex flex-col gap-4">
            {project.study.outcome.map((item) => (
              <li
                key={item}
                className="border-b border-rule-dark pb-4 text-(length:--text-h4) text-bone"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-(--space-block) grid gap-(--space-block) border-t border-rule-dark pt-(--space-block) lg:grid-cols-[1fr_2fr]">
          <h2 className="u-mono text-ember">Stack</h2>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="u-mono rounded-(--radius-pill) bg-white/[0.04] px-3 py-1.5 text-bone-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <nav
        aria-label="Project"
        className="u-shell border-t border-rule-dark py-(--space-section)"
      >
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="u-mono text-bone-faint">Next project</p>
            <p className="u-heading mt-3 text-(length:--text-h3) text-bone">
              {next.name}
            </p>
          </div>
          <Button href={`/work/${next.slug}`}>Read the case study</Button>
        </div>
      </nav>
    </article>
  );
}

import Link from "next/link";
import { projects, statusLabel } from "@/content/portfolio";
import { MediaFrame } from "@/components/ui/MediaFrame";

/**
 * The project index. The first card runs full width because the lead project
 * should not have to compete with a neighbour; the rest pair up.
 */
export function Work() {
  const [lead, ...rest] = projects;

  return (
    <section id="work" className="py-(--space-act)">
      <div className="u-shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="u-mono text-ember" data-reveal>
              Selected work
            </p>
            <h2
              className="u-heading mt-5 text-(length:--text-h2) text-bone"
              data-reveal
            >
              Five systems, built end to end.
            </h2>
          </div>
          <p className="u-mono text-bone-faint" data-reveal>
            {projects.length} projects
          </p>
        </div>

        <div className="mt-(--space-block) grid gap-(--space-tight) md:grid-cols-2">
          <ProjectCard project={lead} featured />
          {rest.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  featured,
}: {
  project: (typeof projects)[number];
  featured?: boolean;
}) {
  return (
    <article
      className={featured ? "md:col-span-2" : undefined}
      data-reveal
    >
      <Link
        href={`/work/${project.slug}`}
        className="group block rounded-(--radius-act) border border-rule-dark bg-ink-raised/60 p-4 transition-colors duration-(--dur-base) ease-(--ease-standard) hover:border-white/20 sm:p-6"
      >
        <MediaFrame
          src={project.media}
          alt={`${project.name} interface`}
          label={`${project.name} hero shot: product UI, dashboard or architecture diagram.`}
          ratio={featured ? "16 / 9" : "16 / 10"}
        />

        <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span className="u-mono text-bone-faint">{project.index}</span>
              <h3 className="u-heading text-(length:--text-h3) text-bone">
                {project.name}
              </h3>
            </div>
            <p className="u-measure mt-3 text-(length:--text-body) text-bone-muted">
              {project.plain}
            </p>
          </div>

          <div className="text-right">
            <p className="u-heading text-(length:--text-h3) text-ember">
              {project.metric.value}
            </p>
            <p className="u-mono mt-1 text-bone-faint">{project.metric.label}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="u-mono rounded-(--radius-pill) border border-white/10 px-3 py-1.5 text-bone-faint">
            {statusLabel[project.status]}
          </span>
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="u-mono rounded-(--radius-pill) bg-white/[0.04] px-3 py-1.5 text-bone-muted"
            >
              {tech}
            </span>
          ))}
          <span className="u-mono ml-auto text-bone-faint transition-transform duration-(--dur-fast) group-hover:translate-x-1">
            Case study &rarr;
          </span>
        </div>
      </Link>
    </article>
  );
}

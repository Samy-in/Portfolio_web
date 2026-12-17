import Link from "next/link";
import { person, projects, publicLinks } from "@/content/portfolio";

export function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-rule-dark py-(--space-section)">
      <div className="u-shell">
        <div className="grid gap-(--space-block) sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="u-mono text-bone-faint">Work</p>
            <ul className="mt-4 flex flex-col gap-2">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/work/${project.slug}`}
                    className="text-(length:--text-body) text-bone-muted transition-colors duration-(--dur-fast) hover:text-bone"
                  >
                    {project.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="u-mono text-bone-faint">Elsewhere</p>
            <ul className="mt-4 flex flex-col gap-2">
              {publicLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noreferrer noopener" : undefined}
                    className="text-(length:--text-body) text-bone-muted transition-colors duration-(--dur-fast) hover:text-bone"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="u-mono text-bone-faint">Contact</p>
            <ul className="mt-4 flex flex-col gap-2">
              <li>
                <a
                  href={`mailto:${person.email}`}
                  className="text-(length:--text-body) text-bone-muted transition-colors duration-(--dur-fast) hover:text-bone"
                >
                  {person.email}
                </a>
              </li>
              <li className="text-(length:--text-body) text-bone-muted">
                {person.city}
              </li>
            </ul>
          </div>

          <div className="lg:text-right">
            <p className="u-display text-(length:--text-h3) text-bone">
              {person.firstName}
            </p>
            <p className="u-mono mt-3 text-bone-faint">
              &copy; {year} {person.firstName} {person.lastName}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

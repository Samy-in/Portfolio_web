import Image from "next/image";
import { person, publicLinks } from "@/content/portfolio";
import { Button } from "@/components/ui/Button";
import { DeviceShowcase } from "@/components/motion/DeviceShowcase";

/**
 * The closing invitation. Returns to the dark act and reuses the portrait at
 * low opacity, so the page ends where it started rather than on a form.
 */
export function Contact() {
  return (
    <section className="relative overflow-hidden py-(--space-act)">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={person.portrait}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="scale-110 object-cover object-[55%_25%] opacity-25 blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />
      </div>

      <div className="u-shell relative grid gap-(--space-block) lg:grid-cols-[6fr_5fr] lg:items-center">
        <div className="max-w-3xl">
          <p className="u-mono text-ember" data-reveal>
            {person.availability}
          </p>
          <h2
            className="u-heading mt-6 text-(length:--text-h1) text-bone"
            data-reveal
          >
            Tell me what is breaking.
          </h2>
          <p
            className="u-measure mt-6 text-(length:--text-lead) text-bone-muted"
            data-reveal
          >
            If you are hiring for backend, platform or applied ML work, I would
            rather talk about a real system than a bullet list.
          </p>

          <div className="mt-8 flex flex-wrap gap-3" data-reveal>
            <Button href={`mailto:${person.email}`} external>
              {person.email}
            </Button>
            {publicLinks.map((link) => (
              <Button
                key={link.label}
                href={link.href}
                tone="ghost"
                external={link.href.startsWith("http")}
              >
                {link.label}
              </Button>
            ))}
          </div>
        </div>

        {/* The reference closes on the device still running, cycling its
            screens on its own rather than waiting for a scroll. Uncontrolled,
            so it advances on its own timer and pauses while it is read. */}
        <div className="hidden lg:block">
          <DeviceShowcase />
        </div>
      </div>
    </section>
  );
}

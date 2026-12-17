import Image from "next/image";
import { person, experience } from "@/content/portfolio";
import { Button } from "@/components/ui/Button";
import { HalftoneScene } from "@/components/motion/HalftoneScene";
import { PortraitStage } from "@/components/motion/PortraitStage";
import { CardOrbit } from "@/components/motion/CardOrbit";

/**
 * The hero is a stage, not a split layout.
 *
 * The subject sits centred on a black field with the work panels swarming
 * the head, and the type stays quiet around the edges: a small line of
 * context top-left, the name at display scale bled to the left gutter. There
 * are no gradient overlays laying the photograph into the page -- the
 * portrait is lit against black already, so its own falloff does that work,
 * and an overlay would only grey the blacks the halftone needs.
 *
 * Stacking is DOM order, so the swarm reads as depth: back panels, portrait,
 * front panels. Below md the portrait goes full-bleed and the panels are
 * dropped, because at that width they bury the face.
 */
export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-ink pt-16">
      <div className="pointer-events-none absolute inset-0">
        {/* The subject. Held to a centred column rather than bled across the
            viewport, so there is black around the figure for the panels to
            move in -- the same framing the halftone needs to resolve as a
            silhouette rather than as a full-frame grid. */}
        <div className="absolute inset-x-0 bottom-0 top-[44%] [mask-image:radial-gradient(ellipse_76%_72%_at_50%_44%,#000_52%,transparent_97%)] md:inset-x-0 md:top-[5%] md:bottom-[3%] md:mx-auto md:aspect-[4/5] md:h-[92%] md:w-auto md:[mask-image:radial-gradient(ellipse_58%_62%_at_50%_40%,#000_42%,transparent_94%)]">
          <PortraitStage>
            <Image
              data-hero-plate
              src={person.portrait}
              alt={`${person.firstName} ${person.lastName}`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 45vw"
              /* Mobile crops the sides hard, so bias toward the face. */
              className="object-cover object-top md:object-top"
            />
            {/* Halftone dissolve over the plain image, fading itself in once
                its texture is ready, so a failed shader shows the photo. */}
            <HalftoneScene
              scenes={[person.portrait]}
              exit
              className="absolute inset-0 h-full w-full"
            />
          </PortraitStage>
        </div>

        {/* The panel stream. One diagonal conveyor in front of the subject,
            as the reference runs it. */}
        {/* The ring is centred on the chest and right of the copy column, not
            on the face. In the reference the panels ride beside the head and
            never cross it, and never enter the text column; centred at 44%
            they crossed both. Radius and period are untouched, so the
            measured 41.7 px/s front-of-ring speed is unchanged. */}
        <CardOrbit className="absolute inset-x-0 top-[80%] h-0 translate-x-[20%]" />

        {/* The base, so the name reads over the chest. */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink via-ink/80 to-transparent" />

        {/* Mobile only: the portrait has nowhere to go at this width, so the
            copy sits over the lit face. A top scrim is the only thing keeping
            it legible. Desktop needs none -- the figure is clear of the copy
            column there, and a scrim would grey the blacks the dots need. */}
        <div className="absolute inset-x-0 top-0 h-[50%] bg-gradient-to-b from-ink via-ink/70 to-transparent md:hidden" />
      </div>

      <div className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between py-[2vh]">
        <div className="u-shell pt-[7vh] md:pt-[9vh]">
          <div className="max-w-sm">
            <p className="u-mono text-ember" data-reveal>
              {experience.title} &middot; {experience.company}
            </p>

            {/* Deliberately quiet. The name at the base is the only type at
              display scale; the headline supports it rather than competing. */}
            <h1
              className="u-heading mt-4 text-(length:--text-h4) text-bone"
              data-reveal
              style={{ ["--reveal-delay" as string]: "80ms" }}
            >
              {person.positioning}
            </h1>

            <p
              className="mt-3 text-(length:--text-body) text-bone-muted"
              data-reveal
              style={{ ["--reveal-delay" as string]: "160ms" }}
            >
              {person.summary}
            </p>

            <div
              className="mt-6 flex flex-wrap items-center gap-3"
              data-reveal
              style={{ ["--reveal-delay" as string]: "240ms" }}
            >
              <Button href="/#work">See the work</Button>
              <Button href={`mailto:${person.email}`} tone="ghost" external>
                Get in touch
              </Button>
            </div>
          </div>
        </div>

        {/* Name at display scale, run to the left edge rather than the
            gutter, so it reads as a masthead bleeding off the page. */}
        <div className="pb-[2vh] pl-[var(--gutter)] md:pl-[calc(var(--gutter)*0.35)]">
          <p
            className="u-display text-(length:--text-display) text-bone"
            data-reveal
            style={{ ["--reveal-delay" as string]: "320ms" }}
          >
            {person.firstName}
            <span className="text-bone-faint">{person.lastName}</span>
          </p>
          <p
            className="u-mono mt-4 text-bone-faint"
            data-reveal
            style={{ ["--reveal-delay" as string]: "400ms" }}
          >
            {person.city} &middot; {person.availability}
          </p>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";

type Tone = "solid" | "ghost";
type Act = "dark" | "light";

/**
 * The only button on the site. Two tones, two acts. The trailing arrow is
 * part of the component so every call to action nudges the same way.
 */
export function Button({
  href,
  children,
  tone = "solid",
  act = "dark",
  arrow = true,
  external,
}: {
  href: string;
  children: ReactNode;
  tone?: Tone;
  act?: Act;
  arrow?: boolean;
  external?: boolean;
}) {
  const base =
    "group inline-flex items-center gap-3 rounded-(--radius-pill) px-5 py-3 " +
    "text-(length:--text-caption) leading-none transition-colors " +
    "duration-(--dur-fast) ease-(--ease-standard)";

  const tones: Record<Act, Record<Tone, string>> = {
    dark: {
      solid: "bg-bone text-soot hover:bg-white",
      ghost:
        "border border-white/15 bg-white/[0.04] text-bone hover:border-white/30 hover:bg-white/[0.08]",
    },
    light: {
      solid: "bg-soot text-paper hover:bg-black",
      ghost:
        "border border-black/10 bg-black/[0.03] text-soot hover:border-black/25 hover:bg-black/[0.06]",
    },
  };

  const inner = (
    <>
      <span>{children}</span>
      {arrow ? (
        <span
          aria-hidden="true"
          className="inline-block transition-transform duration-(--dur-fast) ease-(--ease-standard) group-hover:translate-x-1"
        >
          &rarr;
        </span>
      ) : null}
    </>
  );

  const className = `${base} ${tones[act][tone]}`;

  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noreferrer noopener">
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}

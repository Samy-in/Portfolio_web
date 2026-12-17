"use client";

/**
 * A single row that scrolls sideways without end.
 *
 * The reference runs its names this way: one track, duplicated, translated
 * by exactly half its own width so the seam never lands anywhere visible.
 * The duplicate is aria-hidden, so the row is read once rather than twice.
 *
 * Paused on hover and under prefers-reduced-motion, both handled in CSS so
 * there is no JavaScript on the scroll path.
 */
export function Marquee({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  if (!items.length) return null;

  const track = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-10 pr-10"
    >
      {items.map((item) => (
        <li key={item} className="u-mono whitespace-nowrap text-soot-muted">
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={`group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] ${className}`}
    >
      <div className="flex min-w-max animate-[marquee_42s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {track(false)}
        {track(true)}
      </div>
    </div>
  );
}

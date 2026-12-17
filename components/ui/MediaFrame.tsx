import Image from "next/image";

/**
 * A project's visual slot. When `src` is set it renders the image; until then
 * it renders a labelled frame naming the asset that belongs here and the size
 * to supply. The placeholder is deliberately legible rather than invisible,
 * so an unfinished case study reads as unfinished.
 */
export function MediaFrame({
  src,
  alt,
  label,
  spec = "2400 x 1500px",
  ratio = "16 / 10",
  priority,
  act = "dark",
}: {
  src?: string;
  alt: string;
  label: string;
  spec?: string;
  ratio?: string;
  priority?: boolean;
  act?: "dark" | "light";
}) {
  const shell =
    "relative w-full overflow-hidden rounded-(--radius-act) " +
    (act === "dark" ? "bg-ink-raised" : "bg-paper-raised");

  if (src) {
    return (
      <div className={shell} style={{ aspectRatio: ratio }}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 60vw"
          className="object-cover"
        />
      </div>
    );
  }

  const line = act === "dark" ? "text-bone-faint" : "text-soot-faint";
  const border = act === "dark" ? "border-white/10" : "border-black/10";
  /* Same dot grid as the halftone, so an empty slot reads as a designed
     surface rather than a failed image. */
  const dots =
    act === "dark"
      ? "rgba(243,239,232,0.055)"
      : "rgba(15,11,8,0.05)";

  /* An empty slot is a band, not a void. At the filled ratio it is 850px of
     nothing on a 1440px viewport, which makes a finished page look broken
     while it waits for one file. */
  return (
    <div
      className={`${shell} border border-dashed ${border} grid place-items-center`}
      style={{
        aspectRatio: "32 / 9",
        backgroundImage: `radial-gradient(circle, ${dots} 0.9px, transparent 1px)`,
        backgroundSize: "3.5px 3.5px",
      }}
    >
      <div className={`px-6 py-10 text-center ${line}`}>
        <p className="u-mono">Asset slot</p>
        <p className="mt-3 text-(length:--text-caption) leading-relaxed">
          {label}
        </p>
        <p className="u-mono mt-2 opacity-70">{spec}</p>
      </div>
    </div>
  );
}

/**
 * Counting a metric up to its value, the way the reference counts earnings
 * from ~$100,000 to ~$10,000,000 while the scene holds.
 *
 * The values here are strings like "-35%", "2s" or "6", so the number has to
 * be found inside the label rather than passed separately: splitting the
 * content file into value/prefix/suffix columns would make every metric a
 * three-field edit for the sake of one animation.
 */

export type Parsed = { prefix: string; value: number; suffix: string; decimals: number };

export function parseMetric(raw: string): Parsed | null {
  const m = raw.match(/^([^\d-]*)(-?\d+(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  const [, prefix, digits, suffix] = m;
  const dot = digits.indexOf(".");
  return {
    prefix,
    value: Number(digits),
    suffix,
    decimals: dot === -1 ? 0 : digits.length - dot - 1,
  };
}

export function format(p: Parsed, n: number): string {
  return `${p.prefix}${n.toFixed(p.decimals)}${p.suffix}`;
}

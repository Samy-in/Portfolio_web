/**
 * The screen in `device-plate.jpg` is a photographed rectangle, so it is not
 * an axis-aligned box: it is a quadrilateral with perspective. Nothing in CSS
 * places a flat element onto four arbitrary corners except `matrix3d`, and the
 * matrix that does it is a plane-to-plane homography.
 *
 * Solving it rather than hand-tuning a `rotate3d` matters because the plate is
 * responsive. The corners are stored as fractions of the plate, so the pixel
 * corners change with every resize and the matrix has to be recomputed; a
 * matrix guessed at one width is wrong at every other width.
 */

export type Point = readonly [number, number];

/** Gaussian elimination with partial pivoting. Returns null if singular. */
function solve(a: number[][], b: number[]): number[] | null {
  const n = b.length;
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let row = col + 1; row < n; row++) {
      if (Math.abs(a[row][col]) > Math.abs(a[pivot][col])) pivot = row;
    }
    if (Math.abs(a[pivot][col]) < 1e-10) return null;
    [a[col], a[pivot]] = [a[pivot], a[col]];
    [b[col], b[pivot]] = [b[pivot], b[col]];
    for (let row = 0; row < n; row++) {
      if (row === col) continue;
      const f = a[row][col] / a[col][col];
      for (let k = col; k < n; k++) a[row][k] -= f * a[col][k];
      b[row] -= f * b[col];
    }
  }
  return b.map((v, i) => v / a[i][i]);
}

/**
 * The homography taking the rectangle (0,0)-(w,h) onto four destination
 * corners, as a CSS `matrix3d` string. Corners run clockwise from top-left.
 *
 * CSS divides by the fourth row, which is what makes a 3x3 homography
 * expressible as a 4x4: the third row and column stay identity, and the
 * projective terms g and h land in the fourth row.
 */
export function quadTransform(
  w: number,
  h: number,
  [tl, tr, br, bl]: readonly [Point, Point, Point, Point],
): string | null {
  const src: Point[] = [
    [0, 0],
    [w, 0],
    [w, h],
    [0, h],
  ];
  const dst = [tl, tr, br, bl];

  const a: number[][] = [];
  const b: number[] = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i];
    const [u, v] = dst[i];
    a.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    b.push(u);
    a.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    b.push(v);
  }

  const m = solve(a, b);
  if (!m) return null;
  const [p, q, r, s, t, u, g, hh] = m;

  /* Column-major, so this reads transposed from the matrix on paper. */
  return `matrix3d(${p}, ${s}, 0, ${g}, ${q}, ${t}, 0, ${hh}, 0, 0, 1, 0, ${r}, ${u}, 0, 1)`;
}

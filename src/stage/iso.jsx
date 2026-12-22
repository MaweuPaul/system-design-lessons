// Isometric helpers. x runs down-right, y runs down-left, z runs up.
const p = (x, y, z) => `${x - y} ${(x + y) / 2 - z}`;

/* A box centred on x, y and standing at height z.
   front and side are drawings laid on the two visible faces, measured from each face's top left corner. */
export function Box({x = 0, y = 0, z = 0, w, d, h, c = ['#ffffff', '#cfdcf5', '#aabfe6'], front, side}) {
  const a = x - w / 2, b = x + w / 2, m = y - d / 2, n = y + d / 2, t = z + h;
  return <>
    <path fill={c[1]} d={`M${p(a, n, t)}L${p(b, n, t)}L${p(b, n, z)}L${p(a, n, z)}Z`} />
    <path fill={c[2]} d={`M${p(b, n, t)}L${p(b, m, t)}L${p(b, m, z)}L${p(b, n, z)}Z`} />
    <path className="face" fill={c[0]} d={`M${p(a, m, t)}L${p(b, m, t)}L${p(b, n, t)}L${p(a, n, t)}Z`} />
    {front && <g transform={`matrix(1 .5 0 1 ${a - n} ${(a + n) / 2 - t})`}>{front}</g>}
    {side && <g transform={`matrix(1 -.5 0 1 ${b - n} ${(b + n) / 2 - t})`}>{side}</g>}
  </>;
}

/* Anything drawn flat on a horizontal surface at height z. */
export const Flat = ({z = 0, children}) => <g transform={`matrix(1 .5 -1 .5 0 ${-z})`}>{children}</g>;

export function Drum({z = 0, r, h, c}) {
  const q = r / 2;
  return <>
    <path fill={c[1]} d={`M${-r} ${-z - h}V${-z}A${r} ${q} 0 0 0 ${r} ${-z}V${-z - h}Z`} />
    <path fill={c[2]} d={`M0 ${-z - h}V${-z + q}A${r} ${q} 0 0 0 ${r} ${-z}V${-z - h}Z`} />
    <ellipse className="face" fill={c[0]} cy={-z - h} rx={r} ry={q} />
  </>;
}

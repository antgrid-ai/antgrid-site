// Isometric drawing on a floor grid. Shapes are given in grid cells: x runs
// down-right on screen, y runs down-left, z is up. Machines are placed by where
// they stand in the picture, and `cell` turns that into the cell they stand on.

export type P3 = readonly [x: number, y: number, z?: number];
export type P2 = readonly [number, number];
/** A flat face to draw on: `u` across, `v` up (or back, on a top face). */
type Plane = (u: number, v: number) => P3;

const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;

/** A shape to paint. `c` is a class from FleetMap's stylesheet. */
export interface Shape {
  d: string;
  c: string;
  /** On the side of a solid: how far across it the front corner falls, 0 to 1.
      The light turns there. */
  turn?: number;
}

const r = (n: number) => Math.round(n * 10) / 10;

/** Points to path data, each step relative to the last. The drawing is
    inlined in the page twice over, so its path data is kept short. */
const path = (pts: P2[]) =>
  pts.map(([x, y], i) => {
    if (!i) return `M${x} ${y}l`;
    const [a, b] = [r(x - pts[i - 1][0]), r(y - pts[i - 1][1])];
    return a || b ? `${a} ${b} ` : "";
  }).join("").trim().replaceAll(" -", "-").replace(/(?<!\d)0\./g, ".");

/** Four quarter arcs, as [centre offsets, angle], for any rounded rectangle. */
const corners = (a: number, b: number, rad: number): P2[] =>
  ([[a - rad, b - rad], [rad, b - rad], [rad, rad], [a - rad, rad]] as P2[]).flatMap(([cu, cv], q) =>
    Array.from({ length: 6 }, (_, i): P2 => {
      const t = ((q + i / 5) * Math.PI) / 2;
      return [cu + Math.cos(t) * rad, cv + Math.sin(t) * rad];
    }));

export function projector(unit: number) {
  const at = ([x, y, z = 0]: P3): P2 => [r((x - y) * COS * unit), r((x + y) * SIN * unit - z * unit)];
  const cell = ([sx, sy]: P2): P2 => {
    const a = sx / (COS * unit), b = sy / (SIN * unit);
    return [(a + b) / 2, (b - a) / 2];
  };
  const line = (...pts: P3[]) => path(pts.map(at));
  const face = (...pts: P3[]) => line(...pts) + "Z";

  /** A rounded rectangle on a face. */
  const panel = (on: Plane, u: number, v: number, a: number, b: number, rad = 0.05) =>
    corners(a, b, rad).map(([p, q]) => on(u + p, v + q));

  /** The outline round a set of points: the silhouette of a solid. */
  const hull = (pts: P3[]) => {
    const p = pts.map(at).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const half = (list: P2[]) => {
      const out: P2[] = [];
      for (const q of list) {
        while (out.length > 1) {
          const [a, b] = [out[out.length - 2], out[out.length - 1]];
          if ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]) > 0) break;
          out.pop();
        }
        out.push(q);
      }
      return out.slice(0, -1);
    };
    return path([...half(p), ...half([...p].reverse())]) + "Z";
  };

  /** An upright solid with rounded corners, centred on (x, y): its side, then its top. */
  const slab = (x: number, y: number, z: number, w: number, d: number, h: number, rad: number): Shape[] => {
    const plan = (k: number) => corners(w, d, rad).map(([p, q]): P3 => [x - w / 2 + p, y - d / 2 + q, k]);
    return [
      { c: "side", d: hull([...plan(z), ...plan(z + h)]), turn: w / (w + d) },
      { c: "top", d: face(...plan(z + h)) },
    ];
  };

  return { at, cell, line, face, panel, hull, slab };
}

export type Projector = ReturnType<typeof projector>;

/* ---- The machines --------------------------------------------------------
   Each stands on the cell centred at (x, y), its feet at height z, and returns
   its shapes back to front. Detail is the least that names it at a glance. */

export function laptop(g: Projector, x: number, y: number, z: number): Shape[] {
  const w = 2.05, d = 3, h = 0.12, H = 2.05;
  const x0 = x - w / 2, y0 = y - d / 2;
  // The lid leans back from its hinge.
  const lid = (u: number, v: number): P3 => [x0 + 0.06 - v * 0.26, y0 + d - u, z + h + v];
  const back = (u: number, v: number): P3 => [x0 - 0.05 - v * 0.26, y0 + d - u, z + h + v];
  const deck = (u: number, v: number): P3 => [x0 + v, y0 + d - u, z + h];
  const put = (...p: Parameters<typeof g.panel>) => g.face(...g.panel(...p));
  const row = (a: number, b: number, v: number) => g.line(lid(a, v), lid(b, v));
  const rows = [1.62, 1.34, 1.06];
  return [
    { c: "rim", d: g.hull([...g.panel(lid, 0, 0, d, H, 0.17), ...g.panel(back, 0, 0, d, H, 0.17)]) },
    { c: "bezel", d: put(lid, 0, 0, d, H, 0.17) },
    { c: "screen", d: put(lid, 0.09, 0.1, d - 0.18, H - 0.19, 0.1) },
    // The list down the left: its own session, then the ones on other machines.
    { c: "ask", d: put(lid, 0.18, rows[0] - 0.11, 0.78, 0.22) },
    { c: "askfill", d: put(lid, 0.25, rows[0] - 0.04, 0.08, 0.08, 0.04) },
    { c: "askline", d: row(0.42, 0.84, rows[0]) },
    { c: "led", d: rows.slice(1).map((v) => put(lid, 0.25, v - 0.04, 0.08, 0.08, 0.04)).join("") },
    { c: "detail", d: row(0.42, 0.8, rows[1]) + row(0.42, 0.72, rows[2]) + g.line(lid(1.05, 0.1), lid(1.05, H - 0.09)) },
    { c: "detail", d: row(1.26, 2.1, 1.66) + row(1.26, 2.6, 1.44) + row(1.26, 2.35, 1.22) },
    // The question waiting on this machine, and its two answers.
    { c: "ask", d: put(lid, 1.22, 0.3, d - 1.44, 0.68, 0.08) },
    { c: "askline", d: row(1.38, 2.35, 0.8) },
    { c: "askfill", d: put(lid, 1.38, 0.42, 0.46, 0.2) },
    { c: "askline", d: put(lid, 1.94, 0.42, 0.46, 0.2) },
    ...g.slab(x, y, z, w, d, h, 0.2),
    { c: "keys", d: put(deck, 0.24, 0.2, d - 0.48, 0.88, 0.07) },
    { c: "detail", d: [0.42, 0.64, 0.86].map((v) => g.line(deck(0.34, v), deck(d - 0.34, v))).join("") },
    { c: "detail", d: put(deck, 0.95, 1.26, 1.1, 0.6, 0.08) },
  ];
}

export function tower(g: Projector, x: number, y: number, z: number): Shape[] {
  const w = 1.3, d = 2.5, h = 2.95;
  const x0 = x - w / 2, y0 = y - d / 2;
  const front = (u: number, v: number): P3 => [x0 + u, y0 + d, z + v];
  const side = (u: number, v: number): P3 => [x0 + w, y0 + d - u, z + v];
  const vents = Array.from({ length: 8 }, (_, i) => 0.36 + i * 0.17);
  return [
    ...g.slab(x, y, z, w, d, h, 0.2),
    { c: "detail", d: vents.map((v) => g.line(front(0.28, v), front(w - 0.28, v))).join("") },
    { c: "inset", d: g.face(...g.panel(front, 0.26, 2.02, w - 0.52, 0.22, 0.06)) },
    { c: "led", d: g.face(...g.panel(front, 0.28, 2.5, 0.13, 0.13, 0.06)) },
    // A window in the side, with the card and its two fans behind it.
    { c: "inset", d: g.face(...g.panel(side, 0.32, 0.34, d - 0.64, h - 0.68, 0.14)) },
    { c: "detail", d: g.face(...g.panel(side, 0.54, 0.98, d - 1.08, 0.66, 0.08)) },
    { c: "detail", d: [0.66, 1.33].map((u) => g.face(...g.panel(side, u, 1.06, 0.5, 0.5, 0.25))).join("") },
  ];
}

export function server(g: Projector, x: number, y: number, z: number): Shape[] {
  const w = 2.4, d = 2.4, h = 1.95;
  const x0 = x - w / 2, y0 = y - d / 2;
  const front = (u: number, v: number): P3 => [x0 + u, y0 + d, z + v];
  const side = (u: number, v: number): P3 => [x0 + w, y0 + d - u, z + v];
  const bay = (c: number, k: number) => ({ u: 0.25 + c * 0.49, v: 0.2 + k * 0.41 });
  const bays = [0, 1, 2].flatMap((k) => [0, 1, 2, 3].map((c) => bay(c, k)));
  const live = [bay(0, 2), bay(2, 2), bay(1, 1), bay(3, 0)];
  return [
    ...g.slab(x, y, z, w, d, h, 0.22),
    // One chassis: a grid of drive bays under a control strip.
    { c: "inset", d: bays.map(({ u, v }) => g.face(...g.panel(front, u, v, 0.42, 0.33, 0.06))).join("") },
    { c: "led", d: live.map(({ u, v }) => g.face(...g.panel(front, u + 0.08, v + 0.11, 0.11, 0.11, 0.05))).join("") },
    { c: "led", d: g.face(...g.panel(front, 0.27, 1.61, 0.12, 0.12, 0.06)) },
    { c: "detail", d: g.line(front(0.55, 1.67), front(1.2, 1.67)) },
    { c: "detail", d: [0.5, 0.75, 1, 1.25, 1.5].map((v) => g.line(side(0.5, v), side(d - 0.5, v))).join("") },
  ];
}

export function phone(g: Projector, x: number, y: number, z: number): Shape[] {
  const w = 0.22, d = 1.95, h = 3.9;
  const x0 = x - w / 2, y0 = y - d / 2;
  const on = (u: number, v: number): P3 => [x0 + w, y0 + d - u, z + v];
  const rear = (u: number, v: number): P3 => [x0, y0 + d - u, z + v];
  const put = (u: number, v: number, a: number, b: number, rad?: number) => g.face(...g.panel(on, u, v, a, b, rad));
  const row = (a: number, b: number, v: number) => g.line(on(a, v), on(b, v));
  // Sessions on the other machines: a dot, a name, a machine.
  const rows = [1.62, 1.14, 0.66];
  return [
    { c: "rim", d: g.hull([...g.panel(rear, 0, 0, d, h, 0.34), ...g.panel(on, 0, 0, d, h, 0.34)]) },
    { c: "bezel", d: put(0, 0, d, h, 0.34) },
    { c: "screen", d: put(0.09, 0.09, d - 0.18, h - 0.18, 0.27) },
    { c: "led", d: put(d / 2 - 0.24, h - 0.38, 0.48, 0.14, 0.07) },
    { c: "ask", d: put(0.23, 2.02, d - 0.46, 1.14, 0.14) },
    { c: "askline", d: row(0.42, 1.2, 2.92) + row(0.42, 1.5, 2.71) },
    { c: "askfill", d: put(0.41, 2.2, 0.52, 0.25, 0.08) },
    { c: "askline", d: put(1.03, 2.2, 0.52, 0.25, 0.08) },
    { c: "detail", d: rows.map((v) => row(0.58, 1.5, v) + row(0.58, 1.12, v - 0.18)).join("") },
    { c: "led", d: rows.map((v) => put(0.3, v - 0.07, 0.14, 0.14, 0.07)).join("") },
  ];
}

export function relay(g: Projector, x: number, y: number, z: number): Shape[] {
  const w = 1, h = 0.82;
  const on = (u: number, v: number): P3 => [x + w / 2, y + w / 2 - u, z + v];
  const arc = Array.from({ length: 9 }, (_, i) => {
    const a = Math.PI - (i / 8) * Math.PI;
    return on(w / 2 + Math.cos(a) * 0.12, 0.47 + Math.sin(a) * 0.15);
  });
  return [
    ...g.slab(x, y, z, w, w, h, 0.18),
    { c: "lock", d: g.line(on(w / 2 - 0.12, 0.4), ...arc, on(w / 2 + 0.12, 0.4)) },
    { c: "lockfill", d: g.face(...g.panel(on, w / 2 - 0.2, 0.16, 0.4, 0.27, 0.05)) },
  ];
}

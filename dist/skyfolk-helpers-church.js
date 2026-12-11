// Skyfolk 0.3.1, helper file "church": built from src/helpers/church.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder, once, before the first show that names it (docs/DECISIONS.md, "Helper files").
export const version = "0.3.1";
export const family = "church";
export default function (K) {
"use strict";
const { SEASONS, grid, hl, out, px } = K;
{ // the helpers' own code
// church: a small church outline, the plain cross on it, snow on its roofs (churchRows, plainCross, roofSnow)
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "Drawing pictures".

// The plain cross every church and chapel carries (docs/DECISIONS.md,
// "Content rules"), drawn on a grid (grid(), changed in place): three
// pixels of stem from (cx, y) down, the bar across the middle one. Nothing
// on it.
function plainCross(g, cx, y, ch = "C") {
  px(g, cx, y, ch);
  hl(g, cx - 1, cx + 1, y + 1, ch);
  px(g, cx, y + 2, ch);
}
// A small village church seen from the side, facing right (w × h, h at
// least 20): the bell tower at the west end with its pointed roof and the
// plain cross on top, the nave, the lower apse. U wall, V roof, K an
// opening, L a lit window, C the cross. o: nave (the nave wall's height, 6),
// bell (an open belfry, for a bell drawn in it), lit (the index of the
// nave window that is lit), slit (a slit window lower down a tall tower).
function churchRows(w, h, o = {}) {
  const g = grid(w, h), tx = 2, cx = tx + 2, bt = 10;
  plainCross(g, cx, 0);
  [0, 0, 1, 1, 2, 2, 3].forEach((hw, i) => hl(g, cx - hw, cx + hw, 3 + i, "V"));
  for (let y = bt; y < h; y++) hl(g, tx, tx + 4, y, "U");
  if (o.bell) for (let y = bt + 1; y < bt + 4; y++) hl(g, tx + 1, tx + 3, y, "K");
  else for (const [x, y] of [[tx + 1, bt + 1], [tx + 1, bt + 2], [tx + 3, bt + 1], [tx + 3, bt + 2]]) px(g, x, y, "K");
  hl(g, tx - 1, tx + 5, bt + 4, "V");
  if (o.slit) for (const y of [bt + 8, bt + 9]) px(g, cx, y, "K");
  px(g, cx, h - 4, "K");
  for (let y = h - 3; y < h; y++) hl(g, cx - 1, cx + 1, y, "K");
  const nx0 = tx + 5, nx1 = w - 4, rt = Math.max(bt + 5, h - (o.nave || 6) - 3);
  hl(g, nx0, nx1 - 1, rt, "V"); hl(g, nx0, nx1, rt + 1, "V"); hl(g, nx0, nx1 + 1, rt + 2, "V");
  for (let y = rt + 3; y < h; y++) hl(g, nx0, nx1, y, "U");
  let i = 0;
  for (let x = nx0 + 2; x <= nx1 - 1; x += 4, i++) { const c = i === o.lit ? "L" : "K"; px(g, x, rt + 4, c); px(g, x, rt + 5, c); }
  hl(g, nx1 + 1, w - 2, rt + 3, "V"); hl(g, nx1 + 1, w - 1, rt + 4, "V");
  for (let y = rt + 5; y < h; y++) hl(g, nx1 + 1, w - 2, y, "U");
  return out(g);
}
// Snow on the roofs: in every column the top pixel drawn at row `from` or
// below (from: under the cross, so it stays bare) turns white ("n") when it
// is one of the roof's characters (roof: a string of them).
function roofSnow(rows, roof, from = 0) {
  const g = rows.map((r) => [...r]);
  for (let x = 0; x < (g[0] || []).length; x++) for (let y = from; y < g.length; y++) {
    if (g[y][x] === ".") continue;
    if (roof.includes(g[y][x])) g[y][x] = "n";
    break;
  }
  return out(g);
}
return { churchRows, plainCross, roofSnow };
} // end of the helpers' own code
}

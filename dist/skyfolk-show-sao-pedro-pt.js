// Skyfolk 0.3.6, show file "sao-pedro-pt": built from src/seasons/sao-pedro-pt.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "sao-pedro-pt";
export const helpers = ["embers","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, actorAt, blankCost, blankFirst, breath, castPass, cell, defineSeason, emberFire, fadeFrame, fadeIn, fadeOut, frameEl, frameHtml, grid, lazyArt, line, nod, out, pen, puff, px, rise, safe, setDecor, shown, snowTop, steadyGlowHtml, sway, sweat, upperCards } = K;
{ // the show's own code
// sao-pedro-pt: São Pedro, 28 and 29 June (Póvoa de Varzim's night for Saint Peter: a rusga of couples dancing along a card under lit arches, sardines at the door, small fires to jump, lamps strung overhead, and the morning's sweeping)
//
// The two colours of the scarves (teal and orange) are the show's own and
// belong to no quarter; the men's clothes, the arch's shape, the
// preparations, the sweeping and what the weather does are the show's own
// too. No saint, throne or procession is drawn, and nobody pours or drinks.
// Nobody has an umbrella: in rain everybody wears a short cape with a hood,
// open in front.

// ---- art
const SP_PAL = {
  ...PAL,
  T: "#1f9e96", O: "#ee8a24", D: "#2b2540", P: "#7a1f4a", Q: "#8c2626", N: "#243f6b", Y: "#e0a83a", q: "#bfeaff",
  H: "#3a2412", G: "#c9c7c2", M: "#4d6a8c", C: "#e4d9c2", R: "#66788f", J: "#5a3d52", V: "#6c8fb8", B: "#7a5232",
  z: "#1c1616", x: "#8d8a86", E: "#e8722a", F: "#ffd05a", A: "#55545c", W: "#efe9da", L: "#a8763e", m: "#cfd6e6",
  S: "#b9c2cf", I: "#7a8494", Z: "#c79a4c", U: "#b23b34",
};
const art = (frames, o) => ({ frames, pal: SP_PAL, ...o });
const limb = (g, x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); line(g, x0 + (x1 < x0 ? 1 : -1), y0, x1 + (x1 < x0 ? 1 : -1), y1, ch); };
const hand = (g, x, y) => { const [, H] = pen(g); H(x, x + 1, y, "s"); H(x, x + 1, y + 1, "s"); };
function head(g, cx, T, o) {
  const [P, H] = pen(g), hair = o.hair || "H";
  for (let y = 2; y <= 6; y++) H(cx - 2, cx + 2, T + y, "s");
  H(cx - 2, cx + 2, T, hair); H(cx - 3, cx + 3, T + 1, hair);
  for (let y = 2; y <= 3; y++) { P(cx - 3, T + y, hair); P(cx + 3, T + y, hair); }
  if (o.back) { for (let y = 2; y <= 5; y++) H(cx - 3, cx + 3, T + y, hair); }
  else if (o.side) { for (let y = 2; y <= 5; y++) H(cx - 3 , cx - 1, T + y, hair); P(cx + 2, T + 3, "k"); P(cx + 2, T + 5, "d"); }
  else { P(cx - 1, T + 3, "k"); P(cx + 1, T + 3, "k"); if (o.mouth === 2) { H(cx - 1, cx, T + 5, "k"); H(cx - 1, cx, T + 6, "k"); } else P(cx, T + 5, o.mouth ? "k" : "d"); }
  H(cx - 1, cx + 1, T + 7, "s");
  if (o.bun) { H(cx - 2, cx, T - 1, hair); H(cx - 2, cx, T, hair); P(cx - 1, T - 2, "Y"); P(cx, T - 2, "Y"); }
  if (o.hood && o.back) { H(cx - 2, cx + 2, T - 1, "R"); for (let y = 0; y <= 6; y++) H(cx - 3, cx + 3, T + y, "R"); H(cx - 2, cx + 2, T + 7, "M"); for (let y = 1; y <= 5; y++) P(cx, T + y, "M"); return; }
  if (o.hood) { H(cx - 3, cx + 3, T - 1, "R"); H(cx - 3, cx + 3, T, "R"); for (let y = 1; y <= 7; y++) { P(cx - 3, T + y, "R"); P(cx + 3, T + y, "R"); } }
}
// Legs of an adult from row T+15 to the shoes on T+23: `a` and `b` the two legs' colours row by row.
function legs(g, cx, T, pose, col, shoe = "z") {
  const [, H] = pen(g);
  if (pose === "tuck") { for (let y = 15; y <= 18; y++) { H(cx - 3, cx - 2, T + y, col(y)); H(cx + 2, cx + 3, T + y, col(y)); } H(cx - 5, cx - 2, T + 19, shoe); H(cx + 2, cx + 5, T + 19, shoe); return; }
  for (const [s, n] of [[-1, 1], [1, 3]]) {
    const up = pose === n, x = s < 0 ? cx - 2 : cx + 1, dx = up ? s : 0, end = up ? 21 : 22;
    for (let y = 15; y <= end; y++) H(x + (y > 18 ? dx : 0), x + 1 + (y > 18 ? dx : 0), T + y, col(y));
    if (shoe) H(x + dx + (s < 0 ? -1 : 0), x + dx + (s < 0 ? 1 : 2), T + end + 1, shoe);
    else H(x + dx, x + 1 + dx, T + end + 1, col(end));
  }
}
const stripes = (y) => (y % 2 ? "k" : "n");
const skirtW = [3, 4, 4, 5, 5, 5], flareW = [3, 5, 6, 7, 8, 7];
// The dancing woman, 20 x 28. f: 0-3 dance, 4 stand, 5 and 9 the turn's front (the stones gleam), 6 side, 7 back, 8 the other side, 10 and 11 the bow to the right and to the left.
function womanFrame(o, f) {
  const g = grid(20, 28), [P, H, V] = pen(g), cx = 10, lean = f === 10 ? 1 : f === 11 ? -1 : 0, T = 4, wind = o.wind ? 2 : 0;
  const turn = f >= 5 && f <= 9, side = f === 6 ? 1 : f === 8 ? -1 : 0, back = f === 7;
  if (o.cape) for (let y = 8; y <= 17; y++) { H(cx - 5, cx - 2, T + y, "R"); H(cx + 2, cx + 5, T + y, "R"); }
  legs(g, cx, 4, turn ? 0 : f < 4 ? f : 0, stripes);
  for (let y = 8; y <= 13; y++) H(cx - 3, cx + 3, T + y, o.jacket && (y < 13) ? "J" : "w");
  if (o.jacket) for (let y = 8; y <= 13; y++) H(cx - 1, cx + 1, T + y, "w");
  for (const [x, y] of [[-2, 9], [0, 10], [2, 9], [-1, 12], [1, 12], [0, 8]]) if (!o.jacket || Math.abs(x) < 2) P(cx + x, T + y, "m");
  const sway = turn ? 0 : f === 1 ? -1 : f === 3 ? 1 : 0;
  for (let i = 0; i < 6; i++) {
    const w = (turn ? flareW : skirtW)[i], d = Math.round((i / 5) * (wind + sway + side * 2));
    H(cx - w + d, cx + w + d, T + 14 + i, "D");
  }
  const ax = side * 3 + (o.wind ? 1 : 0);
  if (!back) {
    for (let i = 0; i < 6; i++) { const d = ax + Math.round((i / 5) * (wind + sway)), w = turn ? 3 : 2; H(cx - w + d, cx + w + d, T + 14 + i, i === 0 || i === 5 ? "Y" : o.apron); if (i > 0 && i < 5) { P(cx - w + d, T + 14 + i, "Y"); P(cx + w + d, T + 14 + i, "Y"); } }
    const stones = [[-1, 15], [1, 16], [-1, 18], [1, 18], [0, 17]];
    stones.forEach(([x, y], i) => P(cx + x + ax + Math.round(((y - 14) / 5) * (wind + sway)), T + y, f === 9 ? (i % 2 ? "n" : "Y") : f === 5 ? (i % 2 ? "Y" : "n") : "q"));
  } else { H(cx - 3, cx + 3, T + 14, "Y"); P(cx - 1, T + 15, "Y"); P(cx + 1, T + 15, "Y"); P(cx - 2, T + 16, "Y"); P(cx + 2, T + 16, "Y"); }
  if (back && o.cape) { for (let y = 8; y <= 17; y++) { const w = y < 10 ? 3 : y < 13 ? 4 : y < 16 ? 5 : 6; H(cx - w, cx + w, T + y, "R"); if (y > 9) { P(cx - 2, T + y, "M"); P(cx + 2, T + y, "M"); } } H(cx - 6, cx + 6, T + 17, "M"); } // from behind the cape is closed, with its folds and hem
  if (lean) for (let y = 6; y <= 9; y++) for (let x = cx - 3; x <= cx + 3; x++) g[T + y][x] = ".";
  head(g, cx + 2 * lean, T + (lean ? 5 : 0), { bun: !o.cape, hood: o.cape, mouth: f < 4 && f % 2 === 0 ? 1 : 0, back, side: side !== 0 });
  if (lean) for (let y = 2; y <= 3; y++) H(cx + 2 * lean - 2, cx + 2 * lean + 2, T + 5 + y, "H");
  if (side < 0) { const rows = g.slice(0, T + 8).map((r) => r.slice()); for (let y = 0; y < T + 8; y++) for (let x = cx - 4; x <= cx + 4; x++) g[y][x] = rows[y][2 * cx - x]; }
  const sleeve = o.cape ? "R" : o.jacket ? "J" : "w";
  if (turn) { limb(g, cx - 3, T + 9, cx - 7, T + 10, sleeve); hand(g, cx - 9, T + 10); limb(g, cx + 3, T + 9, cx + 7, T + 10, sleeve); hand(g, cx + 8, T + 10); }
  else {
    if (o.wind) { limb(g, cx - 4, T + 9, cx - 6, T + 11, sleeve); limb(g, cx - 6, T + 11, cx - 4, T + 13, sleeve); hand(g, cx - 4, T + 13); }
    else { limb(g, cx - 3, T + 9, cx - 7, T + 13, sleeve); hand(g, cx - 8, T + 13); } // to her partner's hand
    limb(g, cx + 4, T + 9, cx + 6, T + 11, sleeve); limb(g, cx + 6, T + 11, cx + 4, T + 13, sleeve); hand(g, cx + 3, T + 13);
  }
  return out(g);
}
// The half hoop on its handle: seven lamps; lit or grey.
function hoop(g, cx, cy, rx, ry, ux, uy, lit, snow) {
  const [P, H] = pen(g);
  const at = (t) => [Math.round(cx - rx * Math.cos(t) * ux - 0), Math.round(cy - ry * Math.sin(t) + rx * Math.cos(t) * uy)];
  for (let i = 0; i <= 60; i++) { const [x, y] = at((Math.PI * i) / 60); P(x, y, "L"); P(x, y + 1, "B"); if (snow) P(x, y - 1, "n"); }
  for (let i = 0; i < 7; i++) { const [x, y] = at((Math.PI * (i + 0.45)) / 6.9); H(x, x + 1, y, lit ? "y" : "x"); H(x, x + 1, y + 1, lit ? "F" : "x"); if (lit) P(x, y, "n"); }
}
const ARCH = { cx: 15, rx: 14, ry: 11 };
// The young man with his arch, 34 x 46: 0-3 dance, 4 stand, 5 the arch held high, 6 and 7 the bow to the right and to the left.
function manFrame(o, f) {
  const g = grid(34, 46), [, H] = pen(g), cx = 8, T0 = 22, lean = f === 6 ? 1 : f === 7 ? -1 : 0, T = T0 + (lean ? 5 : 0);
  const fy = f === 5 ? 17 : lean ? 25 : 20, sleeve = o.cape ? "R" : "w", bx = 2 * lean;
  if (o.cape) for (let y = 8; y <= 17; y++) { H(cx - 4, cx - 2, T + y, "R"); H(cx + 2, cx + 4, T + y, "R"); }
  legs(g, cx, T0, f < 4 ? f : 0, () => "D");
  for (let y = lean ? 6 : 8; y <= 14; y++) H(cx - 3 + (y < 11 ? lean : 0), cx + 3 + (y < 11 ? lean : 0), T0 + y + (lean && y < 9 ? 3 : 0), o.cape && (y < 9) ? "R" : "w");
  H(cx - 3, cx + 3, T0 + 14, "D");
  head(g, cx + bx, T, { hair: o.hair, hood: o.cape, mouth: f < 4 && f % 2 === 1 ? 1 : 0 });
  if (lean) for (let y = 2; y <= 3; y++) H(cx + bx - 2, cx + bx + 2, T + y, o.hair); // the crown of the head towards the other pair
  line(g, 1, fy - 4, 1, fy, "B"); line(g, 2, fy - 4, 2, fy, "B");
  hoop(g, ARCH.cx, fy - 4, ARCH.rx, ARCH.ry, 1, 0, true, o.snow);
  limb(g, cx - 3, T + 9, 2, fy + 2, sleeve); hand(g, 1, fy);
  if (o.both) { line(g, 1, fy, 1, T + 12, "B"); line(g, 2, fy, 2, T + 12, "B"); limb(g, cx + 3, T + 10, 3, T + 11, sleeve); hand(g, 1, T + 10); } // the other hand lower on the long handle
  else { limb(g, cx + 4, T + 9, cx + 6, T + 13, sleeve); hand(g, cx + 6, T + 13); } // his partner's hand in his
  if (o.snow) H(cx - 2, cx + 2, T, "n");
  return out(g);
}
// Walking home: the arch unlit over his shoulder, 40 x 46: 0-3 walk, 4 stand, 5 the yawn.
function manHome(o, f) {
  const g = grid(40, 46), [, H] = pen(g), cx = 27, T = 22, sleeve = o.cape ? "R" : "w";
  hoop(g, 13, T + 9, 12, 11, 1, 0.22, false, o.snow);
  if (o.cape) for (let y = 8; y <= 17; y++) { H(cx - 4, cx - 2, T + y, "R"); H(cx + 2, cx + 4, T + y, "R"); }
  legs(g, cx, T, f < 4 ? f : 0, () => "D");
  for (let y = 8; y <= 14; y++) H(cx - 3, cx + 3, T + y, "w");
  head(g, cx, T, { hair: o.hair, hood: o.cape, mouth: f === 5 ? 2 : 0 });
  line(g, 25, T + 7, 26, T + 11, "L"); line(g, 26, T + 7, 27, T + 11, "L");
  limb(g, cx - 3, T + 9, 25, T + 12, sleeve); hand(g, 25, T + 11);
  limb(g, cx + 3, T + 9, cx + 6, T + 12, sleeve); // arm in arm
  return out(g);
}
// Walking home: arm in arm, her shoes in her hand, 20 x 28: 0-3 walk, 4 stand, 5 the yawn.
function womanHome(o, f) {
  const g = grid(20, 28), [P, H] = pen(g), cx = 10, T = 4, sleeve = o.cape ? "R" : o.jacket ? "J" : "w";
  if (o.cape) for (let y = 8; y <= 17; y++) { H(cx - 5, cx - 2, T + y, "R"); H(cx + 2, cx + 5, T + y, "R"); }
  legs(g, cx, T, f < 4 ? f : 0, stripes, null);
  for (let y = 8; y <= 13; y++) H(cx - 3, cx + 3, T + y, o.jacket ? "J" : "w");
  for (let i = 0; i < 6; i++) { H(cx - skirtW[i], cx + skirtW[i], T + 14 + i, "D"); H(cx - 2, cx + 2, T + 14 + i, i % 5 ? o.apron : "Y"); }
  P(cx - 1, T + 16, "q"); P(cx + 1, T + 18, "q");
  head(g, cx, T, { bun: !o.cape, hood: o.cape, mouth: f === 5 ? 2 : 0 });
  limb(g, cx - 3, T + 9, cx - 7, T + 12, sleeve); hand(g, cx - 8, T + 12);
  limb(g, cx + 3, T + 9, cx + 6, T + 14, sleeve); hand(g, cx + 6, T + 14);
  H(cx + 5, cx + 6, T + 16, "L"); H(cx + 5, cx + 8, T + 17, "L"); H(cx + 8, cx + 9, T + 19, "Z"); H(cx + 6, cx + 9, T + 20, "Z"); P(cx + 7, T + 18, "x"); // her shoes, light against the skirt
  return out(g);
}
// The supporters, 24 x 36: 0-3 walking with the scarf swung round over the head.
function fanFrame(o, f) {
  const g = grid(24, 36), [, H] = pen(g), cx = 11, T = 12, sleeve = o.cape ? "R" : o.bare ? "s" : o.top;
  legs(g, cx, T, f, () => "D");
  for (let y = 8; y <= 14; y++) H(cx - 3, cx + 3, T + y, o.cape && y < 14 ? o.top : o.top);
  if (o.cape) for (let y = 8; y <= 17; y++) { H(cx - 4, cx - 2, T + y, "R"); H(cx + 2, cx + 4, T + y, "R"); }
  H(cx - 2, cx + 2, T + 8, o.scarf); H(cx - 1, cx + 1, T + 9, o.scarf);
  if (o.bare) { H(cx - 3, cx - 2, T + 8, "s"); H(cx + 2, cx + 3, T + 8, "s"); H(cx - 3, cx - 3, T + 9, "s"); H(cx + 3, cx + 3, T + 9, "s"); } // sleeveless: bare shoulders
  head(g, cx, T, { hair: o.hair, hood: o.cape, mouth: f % 2 });
  limb(g, cx - 3, T + 9, cx - 4, T + 14, sleeve); hand(g, cx - 5, T + 14);
  limb(g, cx + 3, T + 9, cx + 5, T - 1, sleeve); hand(g, cx + 5, T - 3);
  const fx = cx + 5, fy = T - 3, ends = o.wind ? [[7, 0], [7, -2], [7, 0], [7, 2]] : [[6, 4], [1, -8], [-9, -3], [-6, -7]];
  const [dx, dy] = ends[f];
  line(g, fx, fy, fx + dx, fy + dy, o.scarf); line(g, fx, fy - 1, fx + dx, fy + dy - 1, o.scarf); line(g, fx, fy - 2, fx + dx, fy + dy - 2, o.scarf);
  return out(g);
}
// The people at the door and the passing man, 26 x 30. Poses:
//  0-3 walk, 4 stand, 5 both hands forward (carrying), 6 the hand out, 7 the hand to the mouth, 8 the nod,
//  9 10 clapping, 11 both arms up, 12 the jump, 13 14 the work (tongs, broom, fan, cloth, folding), 15 the jump with her skirt held,
//  16 both hands holding a thing up and forward. A broom and a cloth stay in the hands when standing and walking.
function folkFrame(o, f) {
  const g = grid(26, 30), [P, H, V] = pen(g), cx = 10, T = 6 + (f === 8 ? 1 : 0), sleeve = o.cape ? "R" : o.sleeve;
  const jump = f === 12 || f === 15;
  if (o.cape) for (let y = 8; y <= 17; y++) { H(cx - 4, cx - 2, T + y, "R"); H(cx + 2, cx + 4, T + y, "R"); }
  legs(g, cx, 6, jump ? "tuck" : f < 4 ? f : 0, (y) => (o.shorts && y > 18 ? "s" : o.skirt ? "s" : o.legs));
  for (let y = 8; y <= 14; y++) H(cx - 3, cx + 3, T + y, o.top);
  if (o.vest) for (let y = 8; y <= 13; y++) { H(cx - 3, cx - 2, T + y, o.vest); H(cx + 2, cx + 3, T + y, o.vest); }
  if (o.skirt) { for (let i = 0; i < 6; i++) H(cx - skirtW[i] + 0, cx + skirtW[i], T + 14 + i, o.skirt); if (f === 15) for (let x = 4; x < 8; x++) { P(cx + x, T + 16, o.skirt); P(cx + x, T + 17, o.skirt); } }
  if (o.apron) { H(cx - 3, cx + 3, T + 13, o.apron); for (let y = 14; y <= 19; y++) H(cx - 2, cx + 2, T + y, o.apron); }
  if (o.cape) for (let y = 8; y <= 17; y++) { H(cx - (y < 11 ? 4 : 5), cx - 3, T + y, "R"); H(cx + 3, cx + (y < 11 ? 4 : 5), T + y, "R"); } // the cape's two fronts
  head(g, cx, T, { hair: o.hair, hood: o.cape, bun: o.bun && !o.cape, mouth: f === 7 ? 1 : 0 });
  if (o.bun && !o.cape) { P(cx - 1, T - 2, o.hair); P(cx, T - 2, o.hair); }
  const arm = (s, hx, hy) => { limb(g, cx + 3 * s, T + 9, hx + (s < 0 ? 1 : 0), hy + 1, sleeve); hand(g, hx, hy); };
  const down = () => { arm(-1, cx - 5, T + 14); arm(1, cx + 4, T + 14); };
  const carry = f <= 4 || f === 8; // standing, walking
  if (o.tool === "broom" && (carry || f === 13 || f === 14)) {
    const d = f === 14 ? 3 : 0;
    line(g, cx + 3, T + 7, cx + 9 + d, T + 20, "B"); line(g, cx + 4, T + 7, cx + 10 + d, T + 20, "B");
    for (let i = 0; i < 3; i++) H(cx + 8 + d - i, cx + 11 + d + i, T + 21 + i, "Z");
    arm(-1, cx + 3, T + 9); arm(1, cx + 6, T + 13);
  } else if ((o.tool === "cloth" || o.tool === "folded") && carry) {
    arm(-1, cx + 2, T + 12); arm(1, cx + 6, T + 12);
    H(cx + 3, cx + 7, T + 11, "W"); H(cx + 3, cx + 7, T + 12, "O"); H(cx + 3, cx + 7, T + 13, "W");
  } else if (carry) down();
  else if (f === 5) { arm(-1, cx + 5, T + 14); arm(1, cx + 8, T + 14); }
  else if (f === 6) { arm(-1, cx - 5, T + 14); arm(1, cx + 8, T + 12); }
  else if (f === 7) { arm(-1, cx - 5, T + 14); arm(1, cx + 1, T + 6); }
  else if (f === 9) { arm(-1, cx - 2, T + 10); arm(1, cx + 3, T + 10); }
  else if (f === 10) { arm(-1, cx, T + 10); arm(1, cx + 1, T + 10); }
  else if (f === 11 || f === 12) { arm(-1, cx - 7, T + 1); arm(1, cx + 6, T + 1); }
  else if (f === 15) { arm(-1, cx - 7, T + 6); arm(1, cx + 6, T + 15); }
  else if (f === 16) { arm(-1, cx + 7, T + 5); arm(1, cx + 9, T + 5); }
  else if (o.tool === "tongs") { // down to the grill
    const y = f === 13 ? T + 11 : T + 9;
    arm(-1, cx - 5, T + 14); arm(1, cx + 6, y);
    line(g, cx + 8, y, cx + 14, y, "I"); line(g, cx + 8, y + 1, cx + 13, y + 5, "I");
  } else if (o.tool === "fan") {
    const y = f === 13 ? T + 7 : T + 13;
    arm(-1, cx - 5, T + 14); arm(1, cx + 7, y);
    H(cx + 9, cx + 13, y - 2, "n"); H(cx + 8, cx + 14, y - 1, "S"); H(cx + 9, cx + 13, y, "n");
  } else if (o.tool === "cloth") { // shaken out, then (14) lower
    const y = f === 13 ? T + 8 : T + 12;
    arm(-1, cx + 3, y + 1); arm(1, cx + 8, y);
    for (let i = 0; i < 6; i++) H(cx + 4 + (f === 13 ? Math.floor(i / 2) : 0), cx + 10 + (f === 13 ? i : 0), y + 2 + i, i % 3 === 1 ? "O" : "W");
  } else if (o.tool === "folded") { // held wide (13), then doubled (14)
    if (f === 13) { arm(-1, cx + 1, T + 9); arm(1, cx + 11, T + 9); for (let i = 0; i < 6; i++) H(cx + 3, cx + 10, T + 10 + i, i % 3 === 1 ? "O" : "W"); }
    else { arm(-1, cx + 2, T + 9); arm(1, cx + 7, T + 9); for (let i = 0; i < 7; i++) H(cx + 4, cx + 7, T + 10 + i, i % 3 === 1 ? "O" : "W"); }
  } else down();
  return out(g);
}
// The child, 14 x 20: the same pose numbers it needs.
function childFrame(o, f) {
  const g = grid(14, 20), [P, H] = pen(g), cx = 6, T = 3 + (f === 8 ? 1 : 0), sleeve = o.cape ? "R" : o.coat ? "J" : "s";
  for (const [s, n] of [[-1, 1], [1, 3]]) { const x = s < 0 ? cx - 2 : cx + 1, up = f === n ? 1 : 0; for (let y = 12; y <= 15 - up; y++) H(x, x + 1, 3 + y, o.coat ? "N" : "s"); H(x, x + 1, 3 + 16 - up, "z"); }
  if (o.cape) for (let y = 7; y <= 13; y++) { P(cx - 3, T + y, "R"); P(cx + 3, T + y, "R"); P(cx - 2, T + y, "R"); P(cx + 2, T + y, "R"); }
  for (let y = 7; y <= 10; y++) H(cx - 2, cx + 2, T + y, o.coat ? "J" : "U");
  H(cx - 2, cx + 2, 14, "N"); H(cx - 2, cx + 2, 15, "N");
  if (o.cape) for (let y = 7; y <= 12; y++) { H(cx - 3, cx - 2, T + y, "R"); H(cx + 2, cx + 3, T + y, "R"); }
  for (let y = 2; y <= 6; y++) H(cx - 2, cx + 2, T + y, "s");
  H(cx - 2, cx + 2, T, "B"); H(cx - 3, cx + 3, T + 1, "B"); P(cx - 1, T + 3, "k"); P(cx + 1, T + 3, "k"); P(cx, T + 5, "d");
  if (o.cape) { H(cx - 3, cx + 3, T, "R"); for (let y = 1; y <= 6; y++) { P(cx - 3, T + y, "R"); P(cx + 3, T + y, "R"); } }
  const arm = (x0, hx, hy) => { line(g, x0, T + 8, hx, hy, sleeve); P(hx, hy, "s"); };
  if (f === 9 || f === 10) { const d = f === 9 ? 1 : 0; arm(cx - 2, cx - d, T + 8); arm(cx + 2, cx + 1 + d, T + 8); }
  else if (f === 6) { arm(cx - 2, cx - 3, T + 11); arm(cx + 2, cx + 6, T + 9); }
  else if (f === 7) { arm(cx - 2, cx - 3, T + 11); arm(cx + 2, cx + 1, T + 6); }
  else if (o.carry) { arm(cx - 2, cx - 3, T + 11); arm(cx + 2, cx + 6, T + 10); } // one end of the carried string
  else { arm(cx - 2, cx - 3, T + 11); arm(cx + 2, cx + 3, T + 11); }
  return out(g);
}
// The cat: 0 1 walking, 2 sitting, 3 4 washing. Faces right.
function catFrame(f) {
  const g = grid(16, 12), [P, H, V] = pen(g);
  if (f < 2) {
    H(3, 10, 6, "A"); H(3, 10, 7, "A"); H(4, 10, 8, "A");
    H(9, 13, 3, "A"); H(9, 13, 4, "A"); H(9, 13, 5, "A"); P(9, 2, "A"); P(13, 2, "A"); P(12, 4, "y");
    V(2, 2, 6, "A"); P(1, 2, "A");
    for (const x of f ? [3, 6, 8, 11] : [4, 5, 9, 10]) V(x, 9, 11, "A");
  } else {
    for (let y = 6; y <= 11; y++) H(4, y < 8 ? 9 : 10, y, "A"); H(1, 4, 11, "A");
    const hy = f === 4 ? 1 : 0;
    H(6, 11, 2 + hy, "A"); H(6, 11, 3 + hy, "A"); H(6, 11, 4 + hy, "A"); H(7, 10, 5 + hy, "A"); P(6, 1 + hy, "A"); P(11, 1 + hy, "A");
    if (f === 2) { P(8, 3, "y"); P(10, 3, "y"); }
    V(10, 9, 11, "A");
    if (f === 3) { H(11, 12, 6, "n"); V(10, 6, 9, "A"); }
    if (f === 4) { H(10, 11, 5, "n"); P(10, 6, "d"); V(10, 7, 9, "A"); }
  }
  return out(g);
}
// The gull: 0 1 flying, 2 standing, 3 pecking. Faces left.
function gullFrame(f) {
  const g = grid(14, 10), [P, H, V] = pen(g), d = f === 3 ? 3 : 0;
  H(4, 10, 5, "n"); H(5, 10, 6, "n"); H(6, 9, 7, "n"); H(10, 12, 5, "x");
  H(2, 4, 3 + d, "n"); H(2, 4, 4 + d, "n"); P(3, 3 + d, "k"); P(1, 4 + d, "O"); P(0, 4 + d, "O");
  if (f === 0) { line(g, 6, 4, 9, 0, "x"); line(g, 7, 4, 10, 0, "x"); }
  else if (f === 1) { line(g, 6, 6, 9, 9, "x"); line(g, 7, 6, 10, 9, "x"); }
  else { H(7, 11, 5, "x"); V(6, 8, 9, "O"); V(8, 8, 9, "O"); }
  return out(g);
}
function ladderRows() { const g = grid(10, 18), [, H, V] = pen(g); V(1, 0, 17, "B"); V(8, 0, 17, "B"); for (let y = 2; y < 18; y += 3) H(2, 7, y, "L"); return out(g); }
function coilRows() { const g = grid(11, 6), [P, H] = pen(g); H(2, 8, 1, "A"); H(1, 9, 3, "A"); H(2, 8, 5, "A"); P(1, 2, "A"); P(9, 2, "A"); P(1, 4, "A"); P(9, 4, "A"); for (const [x, y] of [[3, 0], [7, 2], [2, 3], [6, 4]]) { P(x, y, "m"); P(x + 1, y, "m"); P(x, y + 1, "x"); } return out(g); }
function doorRows() {
  const g = grid(18, 30), [P, H, V] = pen(g);
  H(3, 14, 0, "x"); H(1, 16, 1, "x"); for (let y = 2; y < 30; y++) H(0, 17, y, "C");
  for (let y = 4; y < 30; y++) H(3, 14, y, "B"); H(3, 14, 3, "x"); V(2, 3, 29, "x"); V(15, 3, 29, "x");
  V(6, 5, 29, "H"); V(11, 5, 29, "H"); P(13, 17, "y");
  return out(g);
}
// The table, 22 x 14: 0 bare, 1 spread with the plate of sardines, the sliced bread and the jug, 2 bare with the folded
// cloth on it (carried out), 3 4 the cloth drawn over it from her end, 5 spread with nothing on it.
function tableRows(f) {
  const g = grid(22, 14), [P, H, V] = pen(g), from = f === 3 ? 14 : f === 4 ? 7 : f === 1 || f === 5 ? 0 : 22;
  H(0, 21, 4, "L"); H(0, 21, 5, "B"); V(2, 6, 13, "B"); V(3, 6, 13, "B"); V(18, 6, 13, "B"); V(19, 6, 13, "B");
  if (from < 22) { H(from, 21, 4, "W"); H(from, 21, 5, "W"); for (let y = 6; y <= 8; y++) H(from, 21, y, y === 7 ? "O" : "W"); }
  if (f === 2) { H(14, 20, 2, "W"); H(14, 20, 3, "O"); }
  if (f === 1) {
    H(2, 9, 3, "S"); for (const x of [2, 5, 8]) { P(x, 2, "I"); P(x + 1, 2, "I"); }
    H(11, 14, 3, "Z"); H(11, 14, 2, "C"); H(11, 13, 1, "Z");
    H(17, 19, 0, "B"); H(17, 19, 1, "E"); for (let y = 2; y <= 3; y++) H(16, 20, y, "E"); P(21, 1, "E"); P(21, 2, "E");
  }
  return out(g);
}
function clothRows() { const g = grid(7, 3), [, H] = pen(g); H(0, 6, 0, "W"); H(0, 6, 1, "O"); H(0, 6, 2, "W"); return out(g); }
// The grill, 20 x 10: five sardines lying on a low iron grill over steady embers; f: 0 as laid, 1 turned.
function grillRows(f) {
  const g = grid(20, 10), [P, H, V] = pen(g);
  [[3, 0], [12, 0], [0, 2], [7, 2], [14, 2]].forEach(([x, y]) => {
    const a = f ? "I" : "S", b = f ? "S" : "I", tail = f ? x + 5 : x, body = f ? x : x + 2;
    V(tail, y, y + 1, "I"); P(f ? tail - 1 : tail + 1, y + (f ? 1 : 0), "I");
    H(body, body + 3, y, a); H(body, body + 3, y + 1, b); P(f ? body : body + 3, y, "k");
  });
  H(0, 19, 4, "A"); for (let x = 1; x < 19; x += 2) { P(x, 5, "E"); P(x + 1, 5, "F"); } H(0, 19, 6, "A"); P(0, 5, "A"); P(19, 5, "A");
  V(2, 7, 9, "A"); V(17, 7, 9, "A");
  return out(g);
}
// Breath (10 x 6 px) and the grill's smoke, each with a blue-grey edge to be seen on white, on orange and on the sky.
const BREATH = [".eee.", "eWWWe", ".eee."], SMOKE = [".ee...", "eWWee.", "eWWWWe", ".eWWWe", "..eee."];
// Snow on a supporter's head (their raised arm and scarf stay bare): an overlay on the 26 x 38 of their outlined frames.
function fanSnowRows() { const g = grid(26, 38), [, H] = pen(g); H(10, 14, 12, "n"); H(9, 15, 13, "n"); return g.map((r) => r.join("")); }
function awningRows() {
  const g = grid(70, 36), [P, H, V] = pen(g);
  for (let x = 0; x < 70; x++) { const c = Math.floor(x / 5) % 2 ? "W" : "U"; V(x, 0, 3, c); if (x % 5 > 0 && x % 5 < 4) P(x, 4, c); }
  V(0, 4, 35, "B"); V(69, 4, 35, "B");
  return out(g);
}
const BED = ["....AEFEAEFA....", "..AEEFEEEFEEEA..", ".AAEAEFAEEAEAAA.", "AAAAAAAAAAAAAAAA"], BED2 = ["....AFEEAFEA....", "..AEFEEFEEEFEA..", ".AAEEAEEAFEAEAA.", "AAAAAAAAAAAAAAAA"];
const SMALL_BED = ["......AEFA......", "....AEEFEEEA....", "...AAEAEFAAAA...", "..AAAAAAAAAAAA.."], SMALL_BED2 = ["......AFEA......", "....AFEEFEEA....", "...AAFAEAEAAA...", "..AAAAAAAAAAAA.."];
const SNACK = ["SSIIIIk.", "ZCCCCCCZ", ".ZZZZZZ."];
const NOTE = ["..yy.", "..y.y", "..y..", "yyy..", "yyy.."];
const LAMP = (lit) => (lit ? [".k.", "ynF", "yFF", ".F."] : [".k.", "xxx", "xxx", ".x."]);
const shape = (rows, lit) => rows.map((r) => r.replace(/#/g, lit ? "y" : "x").replace(/\*/g, lit ? "F" : "x"));
const FISH = ["#...**..", "##.*..*.", "#.#..#.*", "##.*..*.", "#...**.."];
const BOAT = ["....#....", "....##...", "....#*#..", "....#....", "#*#*#*#*#", ".#.....#.", "..*#*#*.."];

// Three couples: the women's aprons differ, the men's hair; two supporters, teal and orange.
const APRONS = ["P", "Q", "N"], HAIRS = ["H", "B", "k"];
const W_KINDS = { "": {}, Cape: { cape: true }, Coat: { jacket: true }, Wind: { wind: true }, WindCoat: { wind: true, jacket: true } };
const M_KINDS = { "": {}, Cape: { cape: true }, Both: { both: true } };
const HOME_KINDS = { "": {}, Cape: { cape: true }, Coat: { jacket: true } };
const F_KINDS = { "": {}, Cape: { cape: true }, Bare: { bare: true }, Wind: { wind: true } };
const FOLK = {
  wife: { top: "M", sleeve: "M", skirt: "M", apron: "C", hair: "B", bun: true, tool: "" },
  wifeFan: { top: "M", sleeve: "s", skirt: "M", apron: "C", hair: "B", bun: true, tool: "fan" },
  wifeBroom: { top: "M", sleeve: "M", skirt: "M", apron: "C", hair: "B", bun: true, tool: "broom" },
  old: { top: "W", sleeve: "W", vest: "B", legs: "A", hair: "G", tool: "tongs" },
  oldCloth: { top: "W", sleeve: "W", vest: "B", legs: "A", hair: "G", tool: "cloth" },
  oldFold: { top: "W", sleeve: "W", vest: "B", legs: "A", hair: "G", tool: "folded" },
  man: { top: "V", sleeve: "s", legs: "N", shorts: true, hair: "k", tool: "" },
};
const frames = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const PEOPLE_ART = {};
for (let i = 0; i < 3; i++) {
  for (const [k, o] of Object.entries(W_KINDS)) PEOPLE_ART[`w${i}${k}`] = frames(12, (f) => womanFrame({ apron: APRONS[i], ...o }, f));
  for (const [k, o] of Object.entries(M_KINDS)) PEOPLE_ART[`m${i}${k}`] = frames(8, (f) => manFrame({ hair: HAIRS[i], ...o }, f));
  for (const [k, o] of Object.entries(HOME_KINDS)) PEOPLE_ART[`wHome${i}${k}`] = frames(6, (f) => womanHome({ apron: APRONS[i], ...o }, f));
}
for (const [k, o] of Object.entries(M_KINDS)) PEOPLE_ART[`mHome${k}`] = frames(6, (f) => manHome({ hair: HAIRS[0], ...o }, f));
[["T", "M", "H"], ["O", "C", "k"]].forEach(([scarf, top, hair], i) => {
  for (const [k, o] of Object.entries(F_KINDS)) PEOPLE_ART[`fan${i}${k}`] = frames(4, (f) => fanFrame({ scarf, top, hair, ...o }, f));
});
for (const [name, o] of Object.entries(FOLK)) for (const [k, more] of [["", {}], ["Cape", { cape: true }]]) PEOPLE_ART[`${name}${k}`] = frames(17, (f) => folkFrame({ ...o, ...more }, f));
PEOPLE_ART.manCoat = frames(17, (f) => folkFrame({ ...FOLK.man, top: "J", sleeve: "J", shorts: false }, f));
for (const [k, o] of [["", {}], ["Cape", { cape: true }], ["Carry", { carry: true }], ["CarryCape", { carry: true, cape: true }], ["Coat", { coat: true }], ["CarryCoat", { carry: true, coat: true }]]) PEOPLE_ART[`child${k}`] = frames(11, (f) => childFrame(o, f));
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE_ART).map(([n, f]) => [n, art(f)])),
  snowW: art(snowTop(PEOPLE_ART.w0, { maxRow: 8, rel: true }), { ring: false }),
  snowFolk: art(snowTop(PEOPLE_ART.old, { maxRow: 1, rel: true, skip: "A" }), { ring: false }),
  snowMan: art(frames(8, (f) => manFrame({ hair: "H", snow: true }, f))),
  snowManHome: art(frames(6, (f) => manHome({ hair: "H", snow: true }, f))),
  snowChild: art(snowTop(PEOPLE_ART.child, { maxRow: 1, rel: true }), { ring: false }),
  cat: art(frames(5, catFrame)), gull: art(frames(4, gullFrame)),
  ladder: art([ladderRows()]), coil: art([coilRows()]), door: art([doorRows()]),
  table: art([0, 1, 2, 3, 4, 5].map(tableRows)), cloth: art([clothRows()]), grill: art([grillRows(0), grillRows(1)]), awning: art([awningRows()]),
  bed: art([BED, BED2, SMALL_BED, SMALL_BED2]),
  breath: art([BREATH], { pal: { e: "#56637f", W: "#f4f8ff" }, ring: false }), smoke: art([SMOKE], { pal: { e: "#5d6880", W: "#e9e9ef" }, ring: false }),
  snowFan: art(frames(4, fanSnowRows), { ring: false }),
  snack: art([SNACK]), note: art([NOTE]),
  lamp: art([LAMP(false), LAMP(true)]), fish: art([shape(FISH, false), shape(FISH, true)]), boat: art([shape(BOAT, false), shape(BOAT, true)]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
// The scenes of each day by cell(ctx): small hours, dawn, morning, afternoon, dusk, night.
const SCENES = [
  [["quiet"], ["quiet"], ["lights"], ["table"], ["sardines"], ["rusga", "fire", "sardines"]],
  [["rusga", "fire"], ["last"], ["sweep"], ["sweep"], ["sardines"], ["encore"]],
];
const lampsState = (day, c) => (day === 0 && c < 2 ? "coils" : c === 2 || c === 3 ? "unlit" : "lit");
const tableStands = (day, c) => (day === 0 ? c === 4 || c === 5 : c < 2 || c > 3);
// The scenes of this time of day, taking turns (a storm: sardines where the fire would be).
function sceneOf(ctx) {
  const list = SCENES[ctx.dayIndex ? 1 : 0][cell(ctx)];
  return WILD(ctx.family) ? list.map((s) => (s === "fire" ? "sardines" : s)).filter((s, i, a) => a.indexOf(s) === i) : list;
}
// n: how many sequences of this time of day have played before.
function plan(ctx, n = 0) {
  const f = ctx.family, storm = WILD(f), rain = f === "rain" || storm, day = ctx.dayIndex ? 1 : 0, c = cell(ctx);
  const list = SCENES[day][c];
  let scene = list[n % list.length];
  if (storm && scene === "fire") scene = "sardines";
  const wind = ctx.condition === "windy" || ctx.condition === "windy-variant";
  const freezing = ctx.band === "freezing";
  return {
    day, cell: c, scene, storm, rain, wind, snow: f === "snow", fog: f === "fog", freezing, hot: ctx.band === "hot",
    turns: !storm, quick: storm ? 1.4 : 1, awning: rain || f === "snow", lamps: lampsState(day, c), table: tableStands(day, c),
    fire: c === 5 || (day === 1 && c === 0),
    woman: rain ? "Cape" : wind ? (freezing ? "WindCoat" : "Wind") : freezing ? "Coat" : "",
    man: rain ? "Cape" : wind ? "Both" : "",
    home: rain ? "Cape" : freezing ? "Coat" : "",
    supporter: rain ? "Cape" : wind ? "Wind" : ctx.band === "hot" ? "Bare" : "",
    cape: rain ? "Cape" : "",
    kid: rain ? "Cape" : freezing ? "Coat" : "", // the passing man and the child
  };
}
// Which cards the scenes stand on (pure), from cards in the order preferred: the file's, the house's and the fire's own.
function stageOn(cards) {
  const first = (ok) => cards.find((c) => c.room >= 140 && ok(c)) || cards.find(ok) || null;
  const file = first((c) => c.width >= 260 && c.room >= 96) || first((c) => c.width >= 200 && c.room >= 96);
  const house = first((c) => c !== file && c.width >= 200 && c.room >= 72) || (file && file.width >= 200 ? file : null);
  const fire = first((c) => c !== file && c !== house && c.width >= 200 && c.room >= 66);
  return { file, house, fire };
}
const pairsOn = (w, scene) => (scene === "encore" || w < 260 ? 2 : 3);
// The file's places on a stretch w px wide (pure): n pairs, `pitch` apart, the first the furthest along.
function fileOn(w, n) {
  const pitch = Math.max(64, Math.min(112, n === 3 ? Math.floor(w / 2) - 36 : w - 72)), mid = Math.round(w / 2) + 4;
  return { pitch, stops: frames(n, (i) => Math.round(mid + ((n - 1) / 2 - i) * pitch)) };
}
// The house's places on a card w px wide (pure), px from its left: the middle of each body or thing.
function houseOn(w) {
  const b = Math.max(0, Math.min(40, Math.floor((w - 212) / 3)));
  return { door: b + 24, coils: b + 56, old: b + 52, grill: b + 82, table: b + 130, wife: b + 166, guest: Math.min(w - 8, b + 198) };
}

// The fire's places on a card w px wide (pure), px from its left, the middle of each body: where a runner starts and
// takes off, where the two stand on each side (well clear of the embers) and where the child watches.
function fireSpots(w) {
  const at = 0.45, fx = Math.round(w * at), L = Math.max(12, fx - 84), R = Math.min(w - 42, fx + 84);
  return { at, fx, start: Math.max(14, fx - 130), takeoff: fx - 42, left: [L, L + 22], right: [R - 22, R], child: Math.min(w - 14, R + 40) };
}

// ---- the decorations
const LIGHT_H = 64;
function drawLights(box) {
  const S = sprites(), d = box.data, W = box.w, h = LIGHT_H;
  if (d.lamps === "coils" || (d.only && box.card.el !== d.only)) { box.el.innerHTML = ""; return; }
  const ctx = box.ctx, wind = ctx.condition === "windy" || ctx.condition === "windy-variant" || WILD(ctx.family);
  const lit = d.lamps === "lit", fog = ctx.family === "fog", snow = ctx.family === "snow";
  const bow = (u) => 4 * u * (1 - u), at = (x) => { const u = (x - 4) / (W - 8); return [Math.round(x + (wind ? 8 * bow(u) : 0)), Math.round(6 + 16 * bow(u))]; };
  const from = 4 + (1 - d.hung) * (W - 8);
  let html = "";
  for (const x of [1, W - 5]) html += `<div data-post style="position:absolute;left:${x}px;top:2px;width:3px;height:${h - 2}px;background:#7a5232"></div><div style="position:absolute;left:${x - 1}px;top:2px;width:5px;height:3px;background:#55545c"></div>`;
  for (let x = 4; x < W - 6; x += 4) if (x >= from - 1) { const [a, y] = at(x); html += `<div style="position:absolute;left:${a}px;top:${y}px;width:5px;height:2px;background:#55545c"></div>`; }
  const kinds = ["lamp", "lamp", "fish", "lamp", "lamp", "boat"];
  for (let i = 0, x = 16; x < W - 16; i++, x += 22) {
    if (x < from - 1) continue;
    const kind = kinds[i % 6], sp = S[kind], [a, y] = at(x), top = y + 1;
    if (lit) html += steadyGlowHtml(fog ? 30 : 12, a, top + sp.h / 2, { opacity: fog ? 1 : 0.55 });
    html += frameHtml(sp, lit ? 1 : 0, a - sp.w / 2, top, { attrs: `data-k="${kind}" data-lit="${lit ? 1 : 0}"`, style: wind ? "transform:rotate(-24deg);transform-origin:50% 0" : "" });
    if (snow) html += `<div data-snow style="position:absolute;left:${Math.round(a - sp.w / 2)}px;top:${top - 2}px;width:${sp.w}px;height:3px;background:#fff"></div>`;
  }
  box.el.innerHTML = html;
}
// A thing of the house's, standing with its foot on the card, its middle x px along.
const stood = (box, name, x, f = 0, attrs = "") => { const sp = sprites()[name]; return frameHtml(sp, f, x - sp.w / 2, box.h - sp.h, { attrs: `data-t="${name}" ${attrs}` }); };
function drawHouse(box) {
  const d = box.data, at = houseOn(box.w), snow = box.ctx.family === "snow";
  if (d.hide) { box.el.innerHTML = ""; return; }
  let html = stood(box, "door", at.door);
  if (d.coils) html += stood(box, "coil", at.door + 12, 0, 'data-coil="0"') + stood(box, "coil", at.door + 38, 0, 'data-coil="1"');
  if (d.awning) {
    html += stood(box, "awning", (at.old + at.wife) / 2 + 4, 0);
    if (snow) { const sp = sprites().awning; html += `<div data-snow="awning" style="position:absolute;left:${Math.round((at.old + at.wife) / 2 + 4 - sp.w / 2) - 2}px;top:${Math.max(0, box.h - sp.h - 4)}px;width:${sp.w + 4}px;height:8px;box-sizing:border-box;background:#fff;border:2px solid #56637f;border-radius:5px 5px 2px 2px"></div>`; }
  }
  if (d.grill) html += steadyGlowHtml(30, at.grill, box.h - 8, { opacity: 0.8 }) + stood(box, "grill", at.grill, d.turned);
  if (d.table) html += stood(box, "table", at.table, 1);
  box.el.innerHTML = html;
}
// The cards chosen for this window (kept by element) and the three decorations on them.
function setScene(run, p) {
  const st = run.sp || (run.sp = { n: 0, cell: null, els: {} });
  if (st.cell !== `${p.day}:${p.cell}`) Object.assign(st, { cell: `${p.day}:${p.cell}`, n: 0 });
  const cards = DECOR.forPass(run.owner);
  let kept = {};
  for (const k of ["file", "house", "fire"]) kept[k] = cards.find((c) => c.el === st.els[k]) || null;
  if (!kept.file && !kept.house) {
    kept = stageOn(blankFirst(upperCards(cards, 200, 0.97), { w: 200, up: 62 }));
    st.els = { file: kept.file && kept.file.el, house: kept.house && kept.house.el, fire: kept.fire && kept.fire.el };
  }
  return { st, ...kept };
}
// (the fire's card gets a string only where there is nothing written behind it)
const lightsPick = (run) => (cards) => cards.filter((c) => Object.values(run.sp.els).includes(c.el) && c.room >= LIGHT_H + 6 && (c.el !== run.sp.els.fire || !blankCost(c, { w: c.width - 8, up: LIGHT_H })));
function decorate(run, p, at, house) {
  const st = at.st;
  if (!at.file && !at.house) return;
  // the grill, the table and the coils stand as the part of the day says, unless the scene itself brings them
  const data = { hide: false, coils: p.lamps === "coils" || p.scene === "lights", awning: p.awning, table: p.scene !== "table" && p.table, grill: p.scene !== "table" && p.table, turned: 0 };
  if (at.house) {
    if (!st.house || st.house.dead) st.house = run.decorate({ id: "sp-house", zone: "top", h: 74, inset: 0, sink: 2, data, pick: (cs) => cs.filter((c) => c.el === run.sp.els.house), draw: drawHouse, grow: fadeIn, leave: fadeOut });
    else for (const k of Object.keys(data)) setDecor(st.house, k, data[k]);
  }
  const lamps = p.scene === "lights" ? "unlit" : p.lamps;
  const hang = p.scene === "lights" ? { hung: 0, only: at.house && at.house.el } : { hung: 1, only: null };
  if (!st.lights || st.lights.dead) st.lights = run.decorate({ id: "sp-lights", zone: "top", h: LIGHT_H, inset: 0, sink: 2, data: { lamps, ...hang }, pick: lightsPick(run), draw: drawLights, grow: fadeIn, leave: fadeOut });
  else { setDecor(st.lights, "only", hang.only); setDecor(st.lights, "hung", hang.hung); fadeFrame(run, st.lights, lamps, 900, "lamps").catch(() => {}); }
}
function fireOn(run, card, p) {
  const st = run.sp;
  if (!st.fire || st.fire.dead) st.fire = emberFire(run, card, { sprite: sprites().bed, frames: { big: [0, 2], small: [2, 2] }, lit: () => true, state: p.rain ? "small" : "big", id: "sp-fire", at: fireSpots(card.width).at, h: 30, glow: p.rain ? 30 : p.fog ? 60 : 44, step: 700, grow: fadeIn, leave: fadeOut, keep: () => plan(run.ctx()).fire });
  return st.fire;
}

// ---- the figures
const FAR = 36; // px of a fade at a card's end
const fadeTo = (X, el, to, ms = 500) => X.C.move(el, [{ opacity: +getComputedStyle(el).opacity }, { opacity: to }], ms);
// An actor of the people at the door: placed by the middle of its body.
const OFF = (a) => (a.sp.w === 56 ? 6 : 0); // the body's middle stands this far behind the sprite's
const put = (X, a, x, d = a.d, y = X.y) => X.C.place(a, x + OFF(a) * d, y, d);
const go = (X, a, x, speed) => { const d = Math.sign(x - (a.x - OFF(a) * a.d)) || a.d; if (d !== a.d) put(X, a, a.x - OFF(a) * a.d, d, a.y); return X.C.walk(a, X.g, x + OFF(a) * d, speed); };
function person(X, sheet, name, kind) {
  const { C, S, P, run, look } = X;
  const a = C.actor(S[sheet], name, { speed: 56, cycle: 520, dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, brow: [4, kind === "child" ? 12 : 16], sweat: name !== "wife" });
    if (P.snow && kind === "folk") run.wear(el, S.snowFolk, null, null, "snowcap");
    if (P.snow && kind === "child") run.wear(el, S.snowChild, null, null, "snowcap");
  } });
  a.folk = kind === "folk";
  a.el.style.opacity = "0";
  return a;
}
// Out of the door (or in at it): a fade where it stands.
async function comeOut(X, a, x, d) { put(X, a, x, d); X.C.pose(a, 4, d); await $(fadeTo(X, a.el, 1)); }
async function vanish(X, a) { await $(fadeTo(X, a.el, 0)); }
// Hands on a thing: pose two frames in turn.
async function work(X, a, ms, frames_ = [13, 14], every = 420) { await $(X.C.hold([[a, frames_]], ms, every)); }
const clap = (X, list, ms) => X.C.hold(list.map((a) => [a, [9, 10]]), ms, 220);
// A small thing worn at (col, row) of the figure's grid.
const hold = (X, a, sp, col, row, name) => X.run.wear(a.el, sp, 2 * (col + 1) - Math.round(sp.w / 2), 2 * (row + 1) - Math.round(sp.h / 2), name);

// ---- the file of couples
const NOTE_UP = 92;
// In the frost, a puff at each mouth. a.mouth: [px from the middle, px from the top] of a figure facing right.
function breathing(X, list) {
  if (!X.P.freezing) return;
  for (const a of list) if (!a.away && a.mouth && shown(a.el)) mouthPuff(X, a);
}
// A puff that leaves the mouth and drifts forward, solid for most of its way; it goes with the figure, so a walker
// does not walk into their own breath.
function mouthPuff(X, a) {
  const sp = X.S.breath, el = frameEl(sp, 0, a.w / 2 + a.mouth[0] - sp.w / 2, a.mouth[1] - sp.h / 2, { attrs: 'data-sf="breath"' });
  a.el.fl.appendChild(el);
  const at = (dx, dy) => `translate(${dx}px,${dy}px)`;
  X.run.fx(el, [{ transform: at(5, 1), opacity: 0 }, { transform: at(8, 1), opacity: 1, offset: 0.15 }, { transform: at(14, -1), opacity: 1, offset: 0.7 }, { transform: at(17, -3), opacity: 0 }],
    { duration: 900, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
async function rusga(X, encore) {
  const { C, S, P, run, look } = X, w = X.r - X.l, n = pairsOn(w, encore ? "encore" : "rusga"), at = fileOn(w, n);
  const speed = Math.max(48, w / 9) * P.quick * (encore ? 0.75 : 1), entry = X.l + 36, exit = X.r - 28;
  const dancer = (sheet, name, i) => {
    const a = C.actor(S[sheet], name, { speed, cycle: Math.round((encore ? 760 : 560) / P.quick), dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: null, sweat: false });
      if (P.snow) run.wear(el, name === "man" ? S.snowMan : name === "supporter" ? S.snowFan : S.snowW, null, null, "snowcap");
      if (P.fog && name === "man") for (let k = 0; k < 7; k++) { const t = (Math.PI * (k + 0.45)) / 6.9; el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(30, 2 * (ARCH.cx + 1.5 - ARCH.rx * Math.cos(t)), 2 * (17 - ARCH.ry * Math.sin(t)), { opacity: 1, attrs: 'data-sf="soft"' })); }
    } });
    a.el.style.opacity = "0";
    a.el.dataset.pair = i;
    a.man = name === "man";
    a.mouth = a.man ? [-17, 57] : name === "supporter" ? [-1, 37] : [1, 21];
    return a;
  };
  const pairs = frames(n, (i) => ({ w: dancer(`w${i}${P.woman}`, "woman", i), m: dancer(`m${i}${P.man}`, "man", i) })); // the arch's bearer drawn over his partner's hand
  const all = pairs.flatMap((p) => [p.m, p.w]), dx = (a) => (a.man ? 0 : 10);
  for (const a of all) C.place(a, entry + dx(a), X.y, 1);
  const step = (a, x1, fadeOutAtEnd) => {
    const x0 = a.x, ms = (Math.abs(x1 - x0) / speed) * 1000;
    if (fadeOutAtEnd) run.later(Math.max(0, ms - 500), () => { if (!C.halted && a.el.isConnected) run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }); });
    return C.walk(a, X.g, x1);
  };
  let dancing = true;
  const song = safe(async () => {
    for (let k = 0; dancing; k++) {
      const men = pairs.map((p) => p.m).filter((a) => shown(a.el));
      if (men.length) { const at0 = actorAt(men[k % men.length].el); if (at0) rise(run, run.stage, S.note, at0.x - 6, X.y - NOTE_UP, { clear: true, up: 22, ms: 1500 }); }
      breathing(X, all);
      await $(C.wait(650));
    }
  }).catch(() => {});
  // in, the first pair leading, one step for all
  await $(Promise.all(pairs.map(async (pr, i) => {
    if (i && !(await C.wait((i * at.pitch * 1000) / speed))) return false;
    for (const a of [pr.m, pr.w]) run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 450, fill: "forwards" });
    const s = X.l + at.stops[i];
    return (await Promise.all([step(pr.m, s), step(pr.w, s + 10)])).every(Boolean);
  })).then((r) => r.every(Boolean)));
  for (const a of all) { C.pose(a, 4); a.el.style.opacity = "1"; }
  if (P.turns) {
    for (const p of pairs) C.pose(p.m, 5);
    await $(C.wait(700));
    for (let turn = 0; turn < 2; turn++) for (const f of [6, 7, 8, turn ? 9 : 5]) { for (const p of pairs) { C.pose(p.w, f); p.w.away = f === 7; } await $(C.wait(f === 5 || f === 9 ? 850 : encore ? 380 : 300)); }
    for (const f of [5, 9, 5]) { for (const p of pairs) C.pose(p.w, f); await $(C.wait(420)); }
    for (const a of all) C.pose(a, 4);
    await $(C.wait(300));
  } else await $(C.wait(500));
  if (encore) { // the pairs bow to each other: the first pair turns back to the second
    pairs.forEach((p, i) => { C.pose(p.m, i ? 6 : 7); C.pose(p.w, i ? 10 : 11); }); // the first pair to its left, the second to its right
    await $(C.wait(1300));
    for (const a of all) C.pose(a, 4);
    await $(C.wait(500));
  }
  // on again; the supporters come behind the last pair
  const behind = [];
  if (!encore) {
    const lead = X.l + at.stops[n - 1] - entry;
    for (let i = 0; i < 2; i++) {
      const a = dancer(`fan${i}${P.supporter}`, "supporter", n + i);
      C.place(a, entry, X.y, 1);
      behind.push(safe(async () => {
        await $(C.wait((Math.max(0, 62 - lead + i * 44) * 1000) / speed));
        run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 450, fill: "forwards" });
        return $(step(a, exit, true));
      }));
      all.push(a);
    }
  }
  const off = await Promise.all([...all.filter((a) => a.man != null && +a.el.dataset.pair < n).map((a) => step(a, exit + dx(a), true)), ...behind]);
  dancing = false;
  await song;
  return off.every(Boolean);
}

// ---- the scenes at the door
async function quiet(X) {
  const { C, S, at } = X;
  const cat = C.actor(S.cat, "cat", { speed: 34, cycle: 440, n: 2 });
  cat.el.style.opacity = "0";
  const x = (v) => X.l + v;
  C.place(cat, Math.min(X.r - 22, x(at.door + 120)), X.y, -1);
  C.pose(cat, 0, -1);
  await $(fadeTo(X, cat.el, 1));
  await $(C.walk(cat, X.g, x(at.door + 62)));
  await $(C.jump(cat, x(at.door - 12), X.y, 26, 1, 800));
  C.pose(cat, 2, -1);
  await $(C.wait(900));
  await $(C.hold([[cat, [3, 4]]], 4200, 380));
  C.pose(cat, 2, -1);
  await $(C.wait(1000));
  return $(fadeTo(X, cat.el, 0, 700));
}
async function lights(X) {
  const { C, S, P, run, at, house: h } = X, post = X.r - 16, lights = run.sp.lights;
  const ladder = C.actor(S.ladder, "ladder");
  ladder.el.style.opacity = "0";
  C.place(ladder, post - 6, X.y, 1);
  const wife = person(X, `wife${P.cape}`, "wife", "folk"), man = person(X, `man${P.kid}`, "man", "folk"), child = person(X, `child${P.kid}`, "child", "child");
  await Promise.all([$(fadeTo(X, ladder.el, 1)), comeOut(X, man, post - 40, 1), comeOut(X, wife, X.l + at.door + 8, 1)]);
  await Promise.all([$(go(X, man, post - 6, 40)), $(go(X, wife, post - 42, 90))]);
  put(X, man, post - 6, 1);
  C.pose(man, 11, 1);
  await $(C.move(man.el, [C.at(man, man.x, X.y), C.at(man, man.x, X.y - 16)], 700));
  man.y = X.y - 16;
  C.pose(man, 4, -1);
  setDecor(h, "coils", false);
  const coil = C.actor(S.coil, "coil");
  C.place(coil, post - 26, X.y, 1);
  coil.el.style.opacity = "0";
  await $(fadeTo(X, coil.el, 1, 400));
  comeOut(X, child, post - 100, 1).catch(() => {});
  // each length goes from the coil into her hands, up into his, and onto the string
  for (const hung of [0.12, 0.42, 0.72, 1]) {
    C.pose(man, 6, -1);
    C.pose(wife, 5, 1);
    let length = hold(X, wife, S.coil, 18, 20, "length");
    await $(C.wait(450));
    C.pose(wife, 16, 1);
    length.remove();
    length = hold(X, wife, S.coil, 19, 11, "length");
    await $(C.wait(550));
    length.remove();
    length = hold(X, man, S.coil, 19, 18, "length");
    await $(C.wait(250));
    C.pose(wife, 4, 1);
    await $(C.wait(200));
    C.pose(man, 6, 1);
    await $(C.wait(250));
    C.pose(man, 11, 1);
    length.remove();
    length = hold(X, man, S.coil, 17, 9, "length");
    await $(fadeFrame(run, lights, hung, 700, "hung"));
    await $(C.wait(150));
    length.remove();
    await $(C.wait(250)); // gone before he turns
  }
  await $(fadeTo(X, coil.el, 0, 400));
  C.pose(wife, 4, 1);
  C.pose(man, 4, 1);
  await $(C.move(man.el, [C.at(man, man.x, X.y - 16), C.at(man, man.x, X.y)], 600));
  man.y = X.y;
  setDecor(lights, "only", null);
  await $(clap(X, [child], 2000));
  await Promise.all([vanish(X, man), vanish(X, ladder), vanish(X, wife), vanish(X, child)]);
  return true;
}
async function table(X) {
  const { C, S, P, run, at, house: h } = X, x = (v) => X.l + v, door = x(at.door + 6);
  const top = C.actor(S.table, "table", { speed: 30 }), wife = person(X, `wife${P.cape}`, "wife", "folk"), old = person(X, `old${P.cape}`, "old", "folk");
  top.el.style.opacity = "0";
  // out of the door with it between them, he behind, she backing ahead of him
  const from = x(at.door + 36), to = x(at.table), dist = to - from, ms = (dist / 30) * 1000;
  C.place(top, from, X.y - 2, 1);
  C.pose(top, 2, 1);
  put(X, old, from - 36, 1);
  put(X, wife, from + 36, -1);
  C.pose(old, 5, 1);
  C.pose(wife, 5, -1);
  await Promise.all([$(fadeTo(X, top.el, 1)), $(fadeTo(X, old.el, 1)), $(fadeTo(X, wife.el, 1))]);
  await Promise.all([top, old, wife].map((a) => $(C.move(a.el, [C.at(a, a.x, a.y), C.at(a, a.x + dist, a.y)], ms)).then(() => { a.x += dist; })));
  await $(C.move(top.el, [C.at(top, top.x, X.y - 2), C.at(top, top.x, X.y)], 250));
  top.y = X.y;
  C.pose(old, 4, 1);
  // she takes the cloth in both hands, draws it over the bare table, and only then are the things on it
  C.pose(wife, 5, -1);
  await $(C.wait(500));
  let cloth = hold(X, wife, S.cloth, 18, 19, "cloth");
  C.pose(top, 0, 1);
  await $(C.wait(600));
  C.pose(wife, 16, -1);
  cloth.remove();
  cloth = hold(X, wife, S.cloth, 19, 11, "cloth");
  await $(C.wait(600));
  C.pose(wife, 5, -1);
  cloth.remove();
  cloth = hold(X, wife, S.cloth, 18, 19, "cloth");
  for (const f of [3, 4, 5]) { C.pose(top, f, 1); await $(C.wait(550)); }
  cloth.remove();
  await $(C.wait(300));
  C.pose(wife, 4, -1);
  await $(C.wait(500));
  C.wear(top, S.table, "things").style.transform = `translateX(${-S.table.w}px)`;
  await $(C.wait(900));
  // he goes in for the grill, brings it and sets it down
  await $(go(X, old, door, 90));
  await vanish(X, old);
  const grill = C.actor(S.grill, "grill");
  grill.el.style.opacity = "0";
  const g0 = door + 18, gx = x(at.grill) - g0;
  C.place(grill, g0, X.y - 10, 1);
  put(X, old, g0 - 30, 1);
  C.pose(old, 5, 1);
  await Promise.all([$(fadeTo(X, grill.el, 1)), $(fadeTo(X, old.el, 1))]);
  await Promise.all([grill, old].map((a) => $(C.move(a.el, [C.at(a, a.x, a.y), C.at(a, a.x + gx, a.y)], (gx / 26) * 1000)).then(() => { a.x += gx; })));
  await $(C.move(grill.el, [C.at(grill, grill.x, grill.y), C.at(grill, grill.x, X.y)], 500));
  C.pose(old, 4, 1);
  if (h) { setDecor(h, "table", true); setDecor(h, "grill", true); }
  top.el.remove();
  grill.el.remove();
  if (P.hot) { await $(go(X, wife, x(at.wife), 56)); const fan = person(X, `wifeFan${P.cape}`, "wife", "folk"); await fanning(X, wife, fan, 2600); await vanish(X, fan); }
  else await $(C.wait(1500));
  await $(go(X, old, door, 70));
  await vanish(X, old);
  await $(go(X, wife, door, 90));
  await vanish(X, wife);
  return true;
}
// Hot: the woman fans the old man with a plate (a second sheet, faded over the first).
async function fanning(X, wife, fan, ms) {
  const x = X.l + X.at.old - 42; // the plate stays short of his face
  await $(X.C.move(wife.el, [{ opacity: 1 }, { opacity: 0 }], 350));
  put(X, fan, x, 1);
  X.C.pose(fan, 13, 1);
  await $(fadeTo(X, fan.el, 1, 450));
  await work(X, fan, ms, [13, 14], 330);
}
async function sardines(X) {
  const { C, S, P, run, at, house: h } = X, x = (v) => X.l + v, door = x(at.door + 6);
  const old = person(X, `old${P.cape}`, "old", "folk"), wife = person(X, `wife${P.cape}`, "wife", "folk");
  await comeOut(X, old, x(at.old), 1);
  await comeOut(X, wife, x(at.wife), -1);
  const turn = async (n) => {
    for (let i = 0; i < n; i++) {
      C.pose(old, 13, 1);
      await $(C.wait(450));
      setDecor(h, "turned", (i + 1) % 2);
      for (const k of [0, 1]) rise(run, run.stage, S.smoke, x(at.grill) + (k ? 9 : -7), X.y - 20, { clear: true, dx: 6 + k * 6, up: 30, ms: 1900, delay: k * 350 });
      C.pose(old, 14, 1);
      await $(C.wait(450));
    }
  };
  if (P.hot) {
    const fan = person(X, `wifeFan${P.cape}`, "wife", "folk");
    C.pose(old, 4, 1);
    await fanning(X, wife, fan, 4200);
    await vanish(X, fan);
    put(X, wife, x(at.wife), -1);
    await $(fadeTo(X, wife.el, 1, 400));
  }
  await turn(3);
  const guest = async (sheet, name, kind, hx, hy, mx, my) => {
    const g = person(X, sheet, name, kind);
    put(X, g, Math.min(X.r - 8, x(at.guest) + 70), -1);
    C.pose(g, 4, -1);
    fadeTo(X, g.el, 1, 700).catch(() => {});
    const work0 = turn(2);
    work0.catch(() => {});
    await $(go(X, g, x(at.guest), 56));
    C.pose(g, 4, -1);
    await work0;
    C.pose(wife, 6, -1); // a sardine from the plate, on a slice of bread
    const s = hold(X, wife, S.snack, 19, 18, "snack");
    await $(C.wait(1100));
    C.pose(wife, 6, 1);
    await $(C.wait(700));
    C.pose(g, 6, -1);
    await $(C.wait(300));
    s.remove();
    const mine = hold(X, g, S.snack, hx, hy, "snack");
    await $(C.wait(300));
    C.pose(wife, 4, 1);
    await $(C.wait(500));
    C.pose(g, 7, -1);
    mine.remove();
    const bite = hold(X, g, S.snack, mx, my, "snack");
    await $(C.wait(1200));
    bite.remove();
    C.pose(g, 8, -1);
    await $(C.wait(600));
    C.pose(g, 4, -1);
    await $(C.wait(200));
    C.pose(wife, 4, -1);
    const away = Math.min(X.r - 8, x(at.guest) + 80);
    const gone = safe(async () => { await $(C.wait(400)); return $(fadeTo(X, g.el, 0, 700)); });
    await $(go(X, g, away, 60));
    await gone;
  };
  await guest(`man${P.kid}`, "man", "folk", 19, 18, 13, 13);
  await guest(`child${P.kid}`, "child", "child", 12, 12, 7, 9);
  await turn(2);
  await Promise.all([vanish(X, old), vanish(X, wife)]);
  return true;
}
async function fire(X) {
  const { C, P, run } = X, to = fireSpots(X.r - X.l), x = (v) => X.l + v;
  fireOn(run, X.fire, P);
  const child = person(X, `child${P.kid}`, "child", "child"), man = person(X, `man${P.kid}`, "man", "folk"), wife = person(X, `wife${P.cape}`, "wife", "folk");
  const leap = async (a, x1, pose) => {
    const d = Math.sign(x(x1) - (a.x - OFF(a) * a.d)) || a.d;
    await $(C.jump(a, x(x1) + OFF(a) * d, X.y, 28, pose, 900));
    C.land(a, X.g);
    C.pose(a, 4, d);
  };
  const runUp = async (a, side, pose) => {
    await comeOut(X, a, x(to.start), 1);
    await $(C.wait(400));
    await $(go(X, a, x(to.takeoff), 80));
    await leap(a, to.right[side], pose);
    put(X, a, x(to.right[side]), -1); // turned back to the fire
    C.pose(a, 4, -1);
  };
  await comeOut(X, child, x(to.child), -1);
  await $(C.wait(1000));
  await runUp(man, 1, 12);
  await $(clap(X, [man], 1500));
  await runUp(wife, 0, 15);
  await $(clap(X, [man, wife], 1500));
  // and back again, the two hand in hand: she leads, his hand out to hers
  C.pose(wife, 4, -1);
  C.pose(man, 6, -1);
  await $(C.wait(1600));
  await Promise.all([leap(wife, to.left[0], 4), leap(man, to.left[1], 6)]);
  for (const [a, i] of [[wife, 0], [man, 1]]) { put(X, a, x(to.left[i]), 1); C.pose(a, 4, 1); }
  await $(clap(X, [man, wife], 2000));
  await Promise.all([vanish(X, man), vanish(X, wife), vanish(X, child)]);
  return true;
}
async function last(X) {
  const { C, S, P, run, look } = X, x = (v) => X.l + v, door = X.at ? x(X.at.door) : Math.round((X.r - X.l) * 0.2);
  const speed = 26;
  const dress = (name) => (el) => { LOOKS.dress(run, el, look, { umbrella: null, sweat: false }); if (P.snow) run.wear(el, name === "man" ? S.snowManHome : S.snowW, null, null, "snowcap"); };
  const w = C.actor(S[`wHome0${P.home}`], "woman", { speed, cycle: 800, dress: dress("woman") }), m = C.actor(S[`mHome${P.cape}`], "man", { speed, cycle: 800, dress: dress("man") });
  w.mouth = [1, 21];
  m.mouth = [15, 57];
  const stop = door + 34, start = Math.min(X.r - 20, stop + 190);
  for (const [a, x0] of [[m, start], [w, start - 30]]) { a.el.style.opacity = "0"; C.place(a, x0, X.y, -1); C.pose(a, 4, -1); }
  await Promise.all([$(fadeTo(X, m.el, 1, 700)), $(fadeTo(X, w.el, 1, 700))]);
  await Promise.all([$(C.walk(m, X.g, stop + 30)), $(C.walk(w, X.g, stop))]);
  C.pose(m, 4, -1);
  C.pose(w, 4, -1);
  await $(C.wait(700));
  C.pose(w, 5, -1);
  await $(C.wait(700));
  C.pose(m, 5, -1);
  breathing(X, [m, w]);
  await $(C.wait(1500));
  C.pose(m, 4, -1);
  C.pose(w, 4, -1);
  await $(C.wait(900));
  await Promise.all([$(fadeTo(X, m.el, 0, 900)), $(fadeTo(X, w.el, 0, 900))]);
  return true;
}
async function sweep(X) {
  const { C, S, P, at } = X, x = (v) => X.l + v, door = x(at.door + 6);
  const wife = person(X, `wifeBroom${P.cape}`, "wife", "folk"), old = person(X, `oldCloth${P.cape}`, "old", "folk");
  await comeOut(X, wife, door, 1);
  await comeOut(X, old, x(at.table + 4), -1);
  put(X, old, x(at.table + 6), 1);
  const shake = work(X, old, 4200, [13, 14], 330);
  shake.catch(() => {});
  const brush = async (to) => {
    const x0 = wife.x - OFF(wife), n = Math.max(1, Math.round((to - x0) / 9));
    for (let i = 1; i <= n; i++) {
      C.pose(wife, 13, 1);
      await $(C.wait(260));
      C.pose(wife, 14, 1);
      puff(X.run, wife.x + 34, X.y - 3, { n: 3, spread: 9, colour: "#b7a68a", dy: -4, ms: 700 });
      const a = wife.x, b = a + (to - x0) / n;
      await $(C.move(wife.el, [C.at(wife, a, X.y), C.at(wife, b, X.y)], 340));
      wife.x = b;
    }
  };
  await brush(x(at.old));
  await shake;
  const fold = person(X, `oldFold${P.cape}`, "old", "folk");
  put(X, fold, x(at.table + 6), 1);
  C.pose(old, 14, 1);
  await $(fadeTo(X, fold.el, 1, 450));
  old.el.style.opacity = "0";
  for (const f of [13, 14, 13, 14]) { C.pose(fold, f, 1); await $(C.wait(550)); }
  C.pose(fold, 4, 1);
  const gull = C.actor(S.gull, "gull", { n: 2, cycle: 300 }), gx = Math.min(X.r - 20, x(at.guest - 4));
  gull.el.style.opacity = "0";
  C.place(gull, gx + 60, X.y - 56, 1);
  C.pose(gull, -1, 1);
  fadeTo(X, gull.el, 1, 500).catch(() => {});
  await $(C.move(gull.el, [C.at(gull, gx + 60, X.y - 56), C.at(gull, gx, X.y)], 1300, "ease-out"));
  gull.x = gx;
  gull.y = X.y;
  C.pose(gull, 2, 1);
  const crumb = document.createElement("div");
  crumb.dataset.sf = "crumb";
  crumb.style.cssText = `position:absolute;left:0;top:0;width:4px;height:4px;background:#c79a4c;transform:translate(${gx - 20}px,${X.y - 4}px)`;
  X.run.stage.appendChild(crumb);
  try {
    await $(C.wait(500));
    C.pose(gull, 3, 1);
    await $(C.wait(450));
    crumb.remove();
    C.pose(gull, 2, 1);
    await $(C.wait(500));
    await $(go(X, fold, door, 90));
    await vanish(X, fold);
    await brush(gx - 74);
    C.pose(gull, -1, -1);
    C.pose(gull, -1, 1);
    const flee = safe(async () => { await $(C.wait(500)); return $(fadeTo(X, gull.el, 0, 700)); });
    await $(C.move(gull.el, [C.at(gull, gx, X.y), C.at(gull, gx + 70, X.y - 60)], 1300, "ease-in"));
    await flee;
  } finally { crumb.remove(); }
  C.pose(wife, 4, 1);
  await $(C.wait(500));
  await $(go(X, wife, door, 80));
  await vanish(X, wife);
  return true;
}
// No card for the house: by day the passers-by walk along the bottom, with a string of lamps between them or a broom; in the small hours the cat.
async function passing(X) {
  const { C, S, P } = X, w = X.r - X.l, broom = P.scene === "sweep";
  if (P.scene === "quiet") {
    const cat = C.actor(S.cat, "cat", { speed: 40, cycle: 440, n: 2 });
    C.place(cat, w + 20, X.y, -1);
    return $(C.walk(cat, null, -30));
  }
  const list = broom ? [person(X, `wifeBroom${P.cape}`, "wife", "folk")] : [person(X, `man${P.kid}`, "man", "folk"), person(X, `childCarry${P.kid}`, "child", "child")];
  list.forEach((a, i) => { put(X, a, -30 - i * 48, 1); a.el.style.opacity = "1"; a.speed = Math.max(44, w / 10); });
  if (!broom) {
    const [m, c] = list;
    m.el.fl.insertAdjacentHTML("beforeend", `<div data-sf="carried" style="position:absolute;left:-16px;top:44px;width:30px;height:2px;background:#55545c"></div>` + [-14, -4, 6].map((v) => imgStill(S.lamp, v, 45)).join(""));
  }
  return (await Promise.all(list.map((a, i) => C.walk(a, null, w + 60 - i * 48)))).every(Boolean);
}
const imgStill = (sp, x, y) => frameHtml(sp, 0, x, y, { attrs: 'data-sf="carried-lamp"' });

async function play(run, ctx) {
  sprites();
  let p = plan(ctx, 0);
  const at = setScene(run, p);
  p = plan(ctx, at.st.n);
  if (p.scene === "fire" && !at.fire) p.scene = "sardines";
  // no card at all: at night the file dances along the bottom, every time
  const night = p.cell === 5 || p.cell === 0 && p.day === 1;
  if (night && !at.house) p.scene = p.scene === "encore" ? "encore" : "rusga";
  const file = p.scene === "rusga" || p.scene === "encore";
  const card = file ? at.file : p.scene === "fire" ? at.fire : at.house;
  decorate(run, p, at);
  if (p.fire && at.fire) fireOn(run, at.fire, p);
  const shared = file && at.file && at.house && at.file.el === at.house.el;
  if (shared) setDecor(at.st.house, "hide", true);
  if (!(await run.settle(8000))) return;
  const y = card ? card.top - (card.cap ? 2 : 0) : innerHeight - 4;
  const l = card ? card.l : 0, r = card ? card.r : innerWidth;
  const look = LOOKS.of(ctx), legs = card ? [{ c: card, x0: l + 26, x1: r - 26, y }] : null;
  const ok = await castPass(run, { legs, cards: card ? [card] : [], speed: 56 }, async (C) => {
    const g = legs && legs[0];
    const X = { run, C, S: sprites(), P: p, look, y, l, r, g, at: card && !file ? houseOn(card.width) : null, house: at.st.house, fire: at.fire };
    if (file) return rusga(X, p.scene === "encore");
    if (p.scene === "last") { X.at = at.house ? houseOn(card.width) : null; return last(X); }
    if (!card) return passing(X);
    return { quiet, lights, table, sardines, fire, sweep }[p.scene](X);
  });
  if (ok) at.st.n++;
  if (shared && !run.dead && at.st.house) setDecor(at.st.house, "hide", false);
  await run.sleep(600);
}

defineSeason({
  id: "sao-pedro-pt",
  name: "São Pedro",
  aka: ["Noitada de São Pedro", "Festas de São Pedro"],
  since: "0.3.4",
  version: 3,
  cultures: ["portugal"],
  region: "Porto",
  date: DATE.fixed(6, 28, 6, 29),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: { part: "day", weather: { condition: "clear-night" }, decor: { name: "the string of lamps", id: "sp-lights", min: 1 } },
  internals: { sceneOf, story: plan, fireSpots, stageOn, fileOn, houseOn, pairsOn, lampsState, tableStands, PEOPLE_ART },
});
} // end of the show's own code
}

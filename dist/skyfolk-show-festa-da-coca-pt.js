// Skyfolk 0.3.6, show file "festa-da-coca-pt": built from src/seasons/festa-da-coca-pt.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "festa-da-coca-pt";
export const helpers = ["route","tiles"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, actorAt, bob, byTop, cardLeg, castPass, defineSeason, edgeStrip, evening, firstBox, follow, frameEl, frameHtml, glowHtml, grid, groupPass, hl, imgHtml, lazyArt, legDir, legHop, line, onActor, onLeg, out, ownCard, pen, pickCard, puff, px, rise, route, routeVia, setDecor, setFrame, shadesOn, shown, snowTop, stretchLeg, sweat, walkOff, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// festa-da-coca-pt: Festa da Coca, the dragon fight of Monção (Western Easter + 60, Corpus Christi Thursday, Portugal, regional; one day: the canvas Coca rolled out by lamplight in the small hours, the garlanded ox dressed at dawn, the ox and the herb cart in the morning, the pageant knight on a frightened white horse against the Coca from the afternoon into the evening; a dry sky and the lance reaches the ear and the paper tongue falls, rain or a storm and the horse will not go near)
//
// The town reads the fight as a forecast for the harvest; here the real sky
// decides the fight. The Coca is plainly a costume (seams, a patch, boots
// under the hem); the knight is the town's pageant knight, upright and calm;
// the horse carries the comedy. Nothing is wounded: the tongue is paper.

// ---- art
const FC_PAL = {
  ...PAL,
  G: "#3f9a4a", H: "#2c6e35", J: "#8fcf7a", // the Coca's canvas, its scales and seams, its belly and patch
  T: "#e03a2e", t: "#a3231c", // the paper tongue, the cape, the saddle cloth
  Y: "#f2d23c", // the Coca's painted eye
  W: "#c9c4bc", // white-horse shade
  h: "#6e6258", // hooves, wheels (the Coca's boots are PAL a, leather)
  X: "#9aa3ad", x: "#d5dae0", // helmet and lance tip, their shine
  c: "#c98f4e", C: "#8f5f2c", i: "#efe6cf", // the ox, its shade, its horns
  m: "#5fae52", M: "#2f7a3a", // herbs and grass
  p: "#e86aa0", // garland pink
};
const merge = (lo, hi, dy = () => 0) => { for (let y = 0; y < hi.length; y++) for (let x = 0; x < hi[y].length; x++) if (hi[y][x] !== ".") px(lo, x, y + dy(x), hi[y][x]); return lo; };

// THE COCA, 40 × 20, facing right: canvas over a frame, painted claws over
// hidden wheels, four boots under the hem. o: hx, hy (the head), jaw
// (open, wide, shut), tongue (out, up, curl, none), flop (the near ear),
// legs (0-3 a step, lift, slip, stand), peek (a face under the hem).
const HEAD_X = 30, EARS = [32, 35], TONGUE = [36, 9];
function coca(o = {}) {
  const lo = grid(40, 20), body = grid(40, 20), [P, H] = pen(body), [p, h] = pen(lo);
  const lift = o.legs === "lift" ? 3 : 0, hem = 16 - lift, hx = HEAD_X + (o.hx || 0), hy = 1 + (o.hy || 0);
  // under the hem: the wheels behind the painted paws, and the boots
  for (const [x0, wx] of [[8, 6], [24, 29]]) {
    h(wx, wx + 1, hem + 2, "h"); h(wx, wx + 1, hem + 3, "h");
    h(x0, x0 + 4, hem + 1, "G"); h(x0, x0 + 4, hem + 2, "G");
    for (let k = 0; k < 5; k++) p(x0 + k, hem + 3, k % 2 ? "G" : "n");
  }
  [14, 16, 19, 21].forEach((x, i) => {
    if (lift) { p(x, 14, "u"); p(x + 1, 15, "u"); p(x + 1, 16, "u"); p(x, 17, "u"); p(x, 18, "a"); h(x, x + 1, 19, "a"); return; }
    const up = (o.legs === 0 && i % 2 === 0) || (o.legs === 2 && i % 2 === 1);
    p(x, 17, "u");
    if (up) h(x, x + 1, 18, "a"); else { p(x, 18, "u"); h(x, x + 1, 19, "a"); }
  });
  if (o.legs === "slip") { p(12, 18, "u"); h(11, 12, 19, "a"); }
  // the tail, curled up
  for (const [x, y] of [[6, 10], [5, 10], [4, 10], [3, 9], [2, 8], [2, 7], [4, 11], [5, 11], [6, 11]]) P(x, y, "G");
  P(3, 6, "H");
  // the humped body, the scales, the seam, the patch, the belly, the hem
  const top = (x) => 3 + Math.round(6 * ((x - 17) / 11) ** 2);
  for (let x = 6; x <= 30; x++) for (let y = Math.min(top(x), 12); y <= hem; y++) P(x, y, y === hem ? (x % 3 === 1 ? "." : "H") : y >= hem - 3 && y <= hem - 2 && x >= 8 && x <= 28 ? "J" : "G");
  for (const x of [8, 12, 16, 20, 24]) { const t = top(x + 1); P(x, t + 1, "H"); P(x + 1, t + 2, "H"); P(x + 2, t + 1, "H"); }
  for (const x of [11, 15, 19, 23]) P(x, top(x) - 1, "H"); // raised back plates: a dragon, not a tortoise
  for (let y = top(25) + 2; y < hem - 1; y += 2) P(25, y, "H");
  H(12, 15, 9, "J"); H(12, 15, 10, "J"); H(12, 15, 11, "J");
  for (const [x, y] of [[12, 9], [15, 9], [12, 11], [15, 11]]) P(x, y, "H");
  if (o.peek) { for (let y = hem - 2; y <= hem; y++) H(18, 22, y, "."); H(18, 22, hem - 3, "H"); H(19, 21, hem - 1, "k"); H(19, 21, hem, "s"); }
  // the neck and the head (jaws open, teeth, the paper tongue)
  for (let x = 26; x <= 32; x++) for (let y = Math.max(hy + 5, 4); y <= 13; y++) P(x, y, x >= 29 && y >= 10 ? "J" : "G");
  const Q = (rx, ry, c) => P(hx + rx, hy + ry, c), R = (a, b, ry, c) => H(hx + a, hx + b, hy + ry, c);
  R(1, 6, 2, "G");
  for (let ry = 3; ry <= 6; ry++) R(0, ry === 3 ? 7 : 8, ry, "G");
  Q(3, 3, "Y"); Q(4, 3, "k"); Q(3, 4, "Y"); Q(4, 4, "Y"); Q(8, 5, "k");
  const ear = (rx, flop) => {
    if (flop) { Q(rx, 2, "G"); Q(rx + 1, 2, "G"); Q(rx + 2, 2, "G"); Q(rx + 3, 3, "H"); return; }
    Q(rx, 0, "G"); Q(rx, 1, "k"); Q(rx + 1, 1, "G"); Q(rx + 1, 2, "G");
  };
  ear(EARS[0] - HEAD_X, false);
  ear(EARS[1] - HEAD_X, o.flop);
  const jaw = o.jaw || "open";
  if (jaw === "shut") { R(2, 7, 7, "H"); R(1, 6, 8, "G"); R(2, 6, 9, "H"); }
  else {
    const n = jaw === "wide" ? 3 : 2;
    for (let k = 0; k < n; k++) R(2, 8, 7 + k, "k");
    Q(5, 7, "n"); Q(7, 7, "n"); Q(4, 6 + n, "n"); Q(6, 6 + n, "n");
    R(1, 6, 7 + n, "G"); R(2, 5, 8 + n, "H");
    if (o.tongue === "out") R(5, 8, 8, "T");
    if (o.tongue === "up") { R(4, 5, 9, "T"); Q(6, 8, "T"); Q(7, 7, "T"); Q(7, 6, "T"); }
    if (o.tongue === "curl") { R(5, 7, 8, "T"); Q(8, 7, "T"); Q(8, 6, "T"); }
  }
  return out(merge(lo, body, o.legs === "slip" ? (x) => (x >= 29 ? 2 : x >= 18 ? 1 : 0) : undefined));
}
const STAND = { legs: "stand", tongue: "out" };
const COCA_SPEC = [
  { ...STAND, legs: 0, hx: -1 }, { ...STAND, legs: 1 }, { ...STAND, legs: 2, hx: 1 }, { ...STAND, legs: 3 }, { ...STAND, legs: "lift" },
  { ...STAND, legs: "slip" }, STAND, { ...STAND, hx: 1, hy: 2 }, { ...STAND, jaw: "wide", tongue: "up" }, { ...STAND, flop: true },
  { legs: "stand", hy: 2, jaw: "shut" }, { ...STAND, peek: true }, { ...STAND, tongue: "curl" },
];
const CO = { stand: 6, lunge: 7, roar: 8, flop: 9, droop: 10, peek: 11, wag: 12 };
const COCA = COCA_SPEC.map(coca);
// The tongue gone: every T cleared, the near ear flopped in every frame.
const COCA_BARE = COCA_SPEC.map((s) => coca({ ...s, flop: true }).map((r) => r.replace(/T/g, ".")));

// THE KNIGHT on the white horse, 30 × 24, facing right. The rider's
// shoulder is (9, 6) in every frame but the rear. o: legs, head (up, high,
// thrown, low, stretch, away), eye (wide, shut), rider (sit, lean, urge,
// salute, back, pat), lance (up, tilt, level, salute), tail (clamped), rear.
const SHOULDER = [9, 6];
const WALK = [[1, 0, -1, 0], [0, 1, 0, -1], [-1, 0, 1, 0], [0, -1, 0, 1]];
function horseLeg(g, x, dx, ch, mode) {
  if (mode === "tuck") { hl(g, x, x + 1, 18, ch); hl(g, x + 1, x + 2, 19, ch); hl(g, x + 2, x + 3, 20, "h"); return; }
  if (mode === "lift") { hl(g, x, x + 1, 18, ch); hl(g, x + 1, x + 2, 19, ch); hl(g, x + 2, x + 3, 20, ch); hl(g, x + 2, x + 3, 21, "h"); return; }
  for (let y = 18; y <= 22; y++) { const k = Math.round((dx * (y - 18)) / 4); hl(g, x + k, x + k + 1, y, ch); }
  hl(g, x + dx, x + dx + 1, 23, "h");
}
const HEADS = { up: [16, 4], high: [16, 3], thrown: [15, 1], low: [17, 8], stretch: [18, 7], away: [15, 4] };
function knight(o = {}) {
  const hg = grid(30, 24), [P, H] = pen(hg), L = o.legs || [0, 0, 0, 0];
  // the legs: far ones shaded, behind
  const mode = (i) => (o.legMode ? o.legMode[i] : null);
  horseLeg(hg, 6, L[1], "W", mode(1)); horseLeg(hg, 16, L[3], "W", mode(3));
  // the body, the croup, the belly
  H(4, 8, 11, "n"); H(5, 16, 12, "n");
  for (let y = 13; y <= 16; y++) H(3, 17, y, "n");
  H(4, 16, 17, "W");
  horseLeg(hg, 4, L[0], "n", mode(0)); horseLeg(hg, 14, L[2], "n", mode(2));
  // the tail
  if (o.tail) for (let y = 12; y <= 16; y++) P(2, y, "W");
  else for (const [x, y, c] of [[2, 12, "n"], [1, 13, "n"], [1, 14, "W"], [1, 15, "W"], [0, 16, "W"], [0, 17, "W"]]) P(x, y, c);
  // the neck and the head
  const hd = o.head || "up", [ax, ay] = HEADS[hd];
  const neckTop = Math.min(ay + 3, 9);
  for (let y = neckTop; y <= 12; y++) { const back = Math.max(13, Math.min(16, 13 + Math.round((11 - y) / 1.5))), front = hd === "stretch" ? (y <= 10 ? 20 : 18) : hd === "low" ? 18 + (y >= 10 ? 1 : 0) : 18; H(back, front, y, "n"); }
  if (hd !== "low" && hd !== "stretch") for (let y = neckTop; y <= neckTop + 2; y++) P(Math.max(12, Math.min(15, 12 + Math.round((11 - y) / 1.5))), y, "W"); // the mane
  const Q = (rx, ry, c) => P(hd === "away" ? ax + 5 - rx : ax + rx, ay + ry, c);
  for (const [a, b, ry] of [[0, 3, 2], [0, 5, 3], [1, 6, 4], [3, 6, 5]]) for (let rx = a; rx <= b; rx++) Q(rx, ry, "n");
  if (hd === "thrown") { Q(-1, 1, "W"); Q(-2, 1, "W"); } else { Q(1, 0, "n"); Q(1, 1, "n"); }
  if (hd !== "away") {
    if (o.eye === "shut") { Q(1, 3, "k"); Q(2, 3, "k"); } else if (o.eye === "wide") { Q(2, 2, "k"); Q(2, 3, "k"); Q(1, 3, "W"); } else Q(2, 3, "k");
    Q(3, 2, "b"); Q(3, 3, "b"); Q(4, 4, "b"); Q(4, 5, "b"); Q(6, 4, "W"); Q(5, 5, "W");
  }
  // the saddle and the plain red saddle cloth edge (the only red)
  H(7, 8, 11, "b"); H(9, 12, 12, "b"); H(8, 11, 13, "T");
  const g = o.rear ? merge(grid(30, 24), hg, (x) => -(x < 12 ? 0 : x < 15 ? 1 : x < 18 ? 2 : 3)) : hg;
  // the rider: a plain grey helmet with a nose bar, a white tunic, a belt, dark hose, boots
  const [ox, oy] = o.rear ? [1, -1] : [0, 0], r = o.rider || "sit", lean = r === "lean" || r === "urge" || o.rear ? 1 : 0;
  const R = (x, y, c) => px(g, x + ox, y + oy, c), RL = (a, b, y, c) => hl(g, a + ox, b + ox, y + oy, c);
  const hx = lean, back = r === "back";
  RL(10 + hx, 12 + hx, 3, "X"); R(10 + hx, 4, "x"); RL(11 + hx, 12 + hx, 4, "X");
  if (back) { R(10, 5, "X"); R(11, 5, "s"); R(12, 5, "X"); R(11, 6, "s"); } else { R(10 + hx, 5, "X"); R(11 + hx, 5, "s"); R(12 + hx, 5, "X"); R(12 + hx, 6, r === "salute" ? "n" : "s"); if (r === "salute") R(13, 5, "s"); }
  RL(9, 11, 6, "n");
  for (let y = 7; y <= 9; y++) { RL(9, 12, y, "n"); R(10, y, "W"); }
  RL(9, 12, 10, "b");
  RL(10, 12, 11, "k"); R(12, 12, "k"); R(12, 13, "k");
  if (r === "urge") { RL(10, 11, 14, "h"); } else RL(12, 13, 14, "h");
  // the near arm and the lance
  const lance = o.lance || "up", hand = lance === "salute" ? [13, 7] : lance === "level" ? [13, 7] : [13, 9];
  R(12, 7, "n"); R(12, hand[1] - 1, "n"); R(hand[0], hand[1], "s");
  if (r === "lean" || r === "pat" || r === "urge") R(15, r === "pat" ? 10 : 9, "s"); // the other hand on the neck
  if (lance === "level") { RL(7, 27, 6, "b"); RL(28, 29, 6, "x"); }
  else if (lance === "tilt") { line(g, 14 + ox, 13 + oy, 12 + ox, 2 + oy, "b"); R(12, 1, "x"); R(12, 0, "x"); }
  else { const top = lance === "salute" ? 0 : 1; for (let y = top + 2; y <= 14; y++) R(14, y, "b"); R(14, top, "x"); R(14, top + 1, "x"); }
  return out(g);
}
const KNIGHT = [
  ...WALK.map((legs) => knight({ legs })), knight({ legMode: ["tuck", "tuck", "tuck", "tuck"] }), knight({ legs: [-1, -1, 3, -1], head: "high" }), knight(),
  knight({ legs: [-1, -1, 0, 0], legMode: [null, null, "lift", "lift"], head: "thrown", eye: "wide", rider: "lean" }),
  knight({ legs: [-1, -1, 0, 0], legMode: [null, null, "lift", "lift"], head: "thrown", eye: "wide", rider: "lean", lance: "tilt", rear: true }),
  knight({ legs: [2, 2, 2, 2], head: "away", tail: true }), knight({ rider: "urge" }), knight({ head: "stretch", eye: "shut", lance: "level" }),
  knight({ rider: "salute", lance: "salute" }), knight({ rider: "back" }), knight({ head: "low", rider: "pat" }),
];
const KN = { stand: 6, shy: 7, rear: 8, planted: 9, urge: 10, level: 11, salute: 12, back: 13, pat: 14 };

// The cape, 8 × 9, pinned at the shoulder (its top-right pixel), behind him:
// 0 limp, 1 a breeze, 2-3 a flutter, 4 streaming back.
const CAPE = [
  [".....TTT", "....TTtT", "....TTtT", "...TTtTT", "...TTtTT", "...TtTTT", "..TTtTT.", "..TtTTT.", "..tTtT.."],
  ["......TT", ".....TTT", "....TTtT", "....TtTT", "...TTtT.", "..TTtTT.", ".TTtTT..", ".TtTT...", "tTtT...."],
  [".....TTT", "...TTTtT", ".TTTtTT.", "TTtTTT..", "tTTtT...", ".tTT....", "........", "........", "........"],
  ["....TTTT", "..TTTtTT", "TTtTTTT.", ".TTtTt..", "..tTT...", "...t....", "........", "........", "........"],
  ["...TTTTT", "TTTTtTTT", "TtTTTtT.", "tTtTt...", "........", "........", "........", "........", "........"],
];
const TONGUE_ART = [["TTTTT.", "TtTTTT", ".TTTt."], ["....TT", "TTTTtT", "TTTT.."]];

// THE OX and its drover, 34 × 20, facing right. o: legs, head (down), chew,
// turned (the drover back to the ox, arms up), dressed (the garland).
function ox(o = {}) {
  const g = grid(34, 20), [P, H] = pen(g), L = o.legs || [0, 0, 0, 0], dn = o.head ? 3 : 0, dx = o.head ? 1 : 0;
  const leg = (x, d, ch) => {
    if (d === "tuck") { H(x, x + 1, 15, ch); H(x + 1, x + 2, 16, ch); H(x + 1, x + 2, 17, "h"); return; }
    for (let y = 15; y <= 18; y++) { const k = Math.round((d * (y - 15)) / 3); H(x + k, x + k + 1, y, ch); }
    H(x + d, x + d + 1, 19, "h");
  };
  leg(6, L[1], "C"); leg(16, L[3], "C");
  H(6, 15, 6, "c"); H(13, 16, 5, "c");
  for (let y = 7; y <= 13; y++) H(3, 18, y, "c");
  H(4, 17, 14, "C"); H(4, 9, 13, "C");
  leg(4, L[0], "c"); leg(14, L[2], "c");
  for (const [x, y] of [[2, 7], [1, 8], [1, 9], [1, 10], [1, 11]]) P(x, y, "C");
  H(0, 2, 12, "a");
  // the neck, the dewlap, the head, the horns
  for (let y = 6 + dn; y <= 12; y++) H(17, 19 + dx, y, "c");
  H(17, 18, 13, "C"); P(18, 14, "C");
  const Q = (x, y, c) => P(x + dx, y + dn, c);
  for (const [a, b, y] of [[19, 22, 6], [19, 23, 7], [19, 23, 8], [20, 23, 9], [21, 23, 10]]) for (let x = a; x <= b; x++) Q(x, y, "c");
  Q(21, 10, "l"); Q(22, 10, "l"); Q(23, 10, "l"); Q(23, 9, "k"); Q(21, 7, "k"); Q(18, 6, "C");
  if (o.chew) { Q(21, 11, "l"); Q(22, 11, "l"); }
  for (const [x, y] of [[19, 5], [18, 4], [18, 3], [17, 2], [22, 5], [23, 4], [23, 3], [24, 2]]) Q(x, y, "i");
  if (o.dressed) {
    for (const [x, y, c] of [[17, 7, "e"], [18, 8, "p"], [18, 9, "e"], [19, 10, "y"], [19, 11, "e"], [20, 12, "n"], [21, 12, "e"], [18, 11, "r"]]) P(x + (y < 10 ? dx : 0), y + (y < 10 ? dn : 0), c);
    for (const [x, c] of [[20, "p"], [21, "y"], [22, "r"]]) Q(x, 4, c);
  }
  // the drover, half a step ahead: cap, white shirt, dark waistcoat, brown trousers
  const d = grid(10, 20), [p, h] = pen(d), DL = o.dl || "stand";
  h(3, 6, 1, "k"); h(3, 7, 2, "k");
  for (let y = 3; y <= 5; y++) h(3, 6, y, "s");
  p(5, 4, "k");
  for (let y = 6; y <= 11; y++) { h(2, 6, y, "n"); h(3, 5, y, "k"); }
  if (o.turned) { p(1, 5, "n"); p(1, 4, "s"); p(7, 5, "n"); p(8, 4, "s"); }
  else { p(7, 7, "n"); p(7, 8, "s"); line(d, 8, 9, 9, 1, "b"); }
  if (DL === "tuck") { h(3, 6, 12, "b"); h(3, 4, 13, "b"); h(6, 7, 13, "b"); h(3, 4, 14, "h"); h(6, 7, 14, "h"); }
  else {
    const [a, b] = DL === "a" ? [-1, 1] : DL === "c" ? [1, -1] : DL === "slip" ? [-2, 2] : [0, 0];
    for (let y = 12; y <= 17; y++) { const t = (y - 12) / 5; h(3 + Math.round(a * t), 3 + Math.round(a * t), y, "b"); h(5 + Math.round(b * t), 5 + Math.round(b * t), y, "b"); }
    h(3 + a, 4 + a, 18, "h"); h(3 + a, 4 + a, 19, "h"); h(5 + b, 6 + b, 18, "h"); h(5 + b, 6 + b, 19, "h");
  }
  const rows = out(d).map((r) => (o.turned ? [...r].reverse().join("") : r));
  rows.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") P(24 + x, y, c); }));
  return out(g);
}
const OX_SPEC = [
  { legs: [1, 0, -1, 0], dl: "a" }, { legs: [0, 1, 0, -1] }, { legs: [-1, 0, 1, 0], dl: "c" }, { legs: [0, -1, 0, 1] }, { legs: ["tuck", "tuck", "tuck", "tuck"], dl: "tuck" },
  { legs: [-1, -1, 2, 2], dl: "slip" }, {}, { head: 1 }, { turned: true }, { head: 1, chew: true },
];
const OXF = { stand: 6, sniff: 7, garland: 8, chew: 9 };
const OX = OX_SPEC.map(ox), OX_DRESSED = OX_SPEC.map((s) => ox({ ...s, dressed: true }));

// THE HERB CART and its puller, 30 × 16, facing right.
function cart(o = {}) {
  const g = grid(30, 16), [P, H] = pen(g);
  for (let x = 1; x <= 18; x++) for (let y = 2 + ((x * 7) % 3); y <= 6; y++) P(x, y, (x + y) % 3 ? "M" : "m");
  for (const [x, y] of [[4, 1], [4, 0], [10, 1], [11, 0], [15, 2], [16, 1]]) P(x, y, "m");
  H(0, 19, 7, "l"); H(0, 19, 8, "b"); H(1, 18, 9, "a");
  for (let y = 9; y <= 15; y++) for (let x = 6; x <= 14; x++) { const r = Math.hypot(x - 10, y - 12); if (r > 2.5 && r <= 3.5) P(x, y, "a"); }
  const sp = o.spin ? [[9, 11], [11, 13], [11, 11], [9, 13]] : [[10, 10], [10, 14], [8, 12], [12, 12]];
  for (const [x, y] of sp) P(x, y, "b");
  P(10, 12, "k");
  line(g, 19, 9, 25, 10, "b");
  // the puller: a straw hat, white shirt, blue trousers
  H(23, 26, 0, "y"); H(23, 26, 1, "y"); H(22, 27, 2, "l");
  for (let y = 3; y <= 4; y++) H(23, 26, y, "s");
  P(25, 3, "k");
  for (let y = 5; y <= 9; y++) H(22, 26, y, "n");
  P(21, 7, "n"); P(21, 8, "n"); P(22, 9, "s");
  if (o.legs === "tuck") { H(23, 26, 10, "u"); H(23, 24, 11, "u"); H(25, 26, 11, "u"); H(23, 24, 12, "h"); H(25, 26, 12, "h"); return out(g); }
  const [a, b] = o.legs === "a" ? [-1, 1] : o.legs === "c" ? [1, -1] : o.legs === "slip" ? [-2, 2] : [0, 0];
  for (let y = 10; y <= 13; y++) { const t = (y - 10) / 3; P(23 + Math.round(a * t), y, "u"); P(25 + Math.round(b * t), y, "u"); }
  H(23 + a, 24 + a, 14, "h"); H(23 + a, 24 + a, 15, "h"); H(25 + b, 26 + b, 14, "h"); H(25 + b, 26 + b, 15, "h");
  return out(g);
}
const CART = [cart({ legs: "a" }), cart({ spin: 1 }), cart({ legs: "c" }), cart({ spin: 1 }), cart({ legs: "tuck" }), cart({ legs: "slip" }), cart({})];

// THE LANTERN MAN, 12 × 18: a council worker, flat cap, blue work shirt.
function man(o = {}) {
  const g = grid(12, 18), [P, H] = pen(g);
  H(4, 7, 0, "k"); H(4, 8, 1, "k");
  for (let y = 2; y <= 4; y++) H(4, 7, y, "s");
  P(6, 3, "k");
  for (let y = 5; y <= 10; y++) H(3, 7, y, "u");
  P(2, 6, "u"); P(2, 7, "u"); P(2, 8, "s"); // the far hand, low: the lantern
  if (o.wave) { P(8, 5, "u"); P(9, 4, "u"); P(9, 3, "s"); } else { P(8, 6, "u"); P(8, 7, "u"); P(8, 8, "s"); }
  if (o.legs === "tuck") { H(4, 7, 11, "b"); H(4, 5, 12, "b"); H(7, 8, 12, "b"); H(4, 5, 13, "h"); H(7, 8, 13, "h"); return out(g); }
  const [a, b] = o.legs === "a" ? [-1, 1] : o.legs === "c" ? [1, -1] : o.legs === "slip" ? [-2, 2] : [0, 0];
  for (let y = 11; y <= 15; y++) { const t = (y - 11) / 4; H(4 + Math.round(a * t), 4 + Math.round(a * t) + 1, y, "b"); H(6 + Math.round(b * t), 6 + Math.round(b * t) + 1, y, "b"); }
  H(4 + a, 6 + a, 16, "h"); H(4 + a, 6 + a, 17, "h"); H(6 + b, 8 + b, 16, "h"); H(6 + b, 8 + b, 17, "h");
  return out(g);
}
const MAN = [man({ legs: "a" }), man({}), man({ legs: "c" }), man({}), man({ legs: "tuck" }), man({ legs: "slip" }), man({}), man({ wave: 1 })];

// The crowd behind a grass hump, 28 × 16: 0 watching, 1 cheering, 2
// laughing, 3 under two umbrellas, 4 a shrug under them.
const FOLK = [[2, 6, "b", "k", 1], [7, 8, "r", "a", 0], [12, 6, "u", "r", 1], [17, 8, "y", "k", 0], [22, 6, "n", "b", 1]];
function crowd(f) {
  const g = grid(28, 16), [P, H] = pen(g), lean = f === 2 ? 1 : 0;
  FOLK.forEach(([x0, y0, coat, hat, adult], i) => {
    const x = x0 + (lean && i % 2 ? 1 : 0), w = adult ? 3 : 2;
    H(x, x + w - 1, y0, hat); if (adult) H(x - 1, x + w, y0 + 1, hat === "r" ? "r" : hat); else H(x, x + w - 1, y0 + 1, hat);
    H(x, x + w - 1, y0 + 2, "s"); H(x, x + w - 1, y0 + 3, "s"); P(x + 1, y0 + 2, "k");
    if (f === 2) P(x + 1, y0 + 3, "k");
    for (let y = y0 + 4; y <= 13; y++) H(x - (adult ? 1 : 0), x + w - (adult ? 0 : 1), y, coat);
    if (f === 1) { P(x - 1 - (adult ? 1 : 0), y0 + 1, "s"); P(x + w + (adult ? 1 : 0), y0 + 1, "s"); }
    if (f === 4) { P(x - 2, y0 + 5, "s"); P(x + w + 1, y0 + 5, "s"); }
  });
  if (f >= 3) for (const cx of [7, 19]) {
    for (let y = 1; y <= 3; y++) H(cx - 2 - y * 2, cx + 2 + y * 2, y, y === 3 ? "u" : "v");
    H(cx - 1, cx + 1, 0, "u"); for (let y = 4; y <= 5; y++) P(cx, y, "k");
  }
  for (let x = 0; x < 28; x++) for (let y = 13 + (x < 3 || x > 24 ? 1 : 0); y <= 15; y++) P(x, y, (x + y) % 4 ? "m" : "M");
  return out(g);
}
const CROWD = [0, 1, 2, 3, 4].map(crowd);
const GRASS = [[".m...M..", "mMm.MmM.", "MmMmMmMm"], [".M...M..", "MMM.MMM.", "MMMMMMMM"]];
const POLE = [".bbb.", ".b.k.", ".bkkk", ".bkyk", ".bkyk", ".bkkk", ".b...", ".b...", ".b...", ".b...", ".b...", ".b...", ".b...", "bbb.."];
const LAMP = [".kk.", "k..k", "kwwk", "kwyk", "kwwk", "kkkk"];
const GRAPES = ["..e..", ".me..", "mJmm.", "mmmJm", ".mmm.", "..m.."];

// The snow strips (the knight's lance stays bare), the hot look's shades.
const eyesAt = (eye) => (f, i) => { const e = eye(i); return e && [e[1], e[0] - 1, e[0] + 1]; };
const art = (frames, o) => ({ frames, pal: FC_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  coca: art(COCA), cocaBare: art(COCA_BARE), cocaSnow: over(snowTop(COCA, { maxRow: 8 })),
  knight: art(KNIGHT), knightSnow: over(snowTop(KNIGHT, { rel: true, maxRow: 12, skip: "bx" })),
  ox: art(OX), oxDressed: art(OX_DRESSED), oxSnow: over(snowTop(OX, { rel: true, maxRow: 5 })),
  oxShades: over(shadesOn(OX, eyesAt((i) => (i === OXF.garland ? null : [29, 4])))),
  cart: art(CART), cartSnow: over(snowTop(CART, { rel: true, maxRow: 4 })), cartShades: over(shadesOn(CART, eyesAt(() => [25, 3]))),
  man: art(MAN), manSnow: over(snowTop(MAN, { rel: true })), manShades: over(shadesOn(MAN, eyesAt(() => [6, 3]))),
  cape: art(CAPE), tongue: art(TONGUE_ART), lamp: art([LAMP]), grapes: art([GRAPES]),
  crowd: art(CROWD), grass: art(GRASS, { ring: false }), pole: art([POLE]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const WET = (ctx) => ctx.family === "rain" || ctx.family === "storm";
function sceneOf(ctx) {
  if (ctx.phase === "night") return ctx.rising === true ? "rollout" : "fightHome";
  return { dawn: "dress", morning: "procession", afternoon: "fight", dusk: "fight" }[ctx.phase] || "fight";
}
// The real sky decides: the Coca holds the field in rain and storms only.
const winnerOf = (ctx) => (WET(ctx) ? "coca" : "knight");
const lampsOn = (ctx) => ctx.phase === "dusk" || ctx.phase === "night" || ctx.family === "fog";
function plan(ctx, rnd) {
  if (typeof rnd !== "function") rnd = Math.random;
  const scene = sceneOf(ctx), wet = WET(ctx), wind = windOf(ctx), look = LOOKS.of(ctx), sure = ctx.family === "fog";
  const r = Array.from({ length: 8 }, () => rnd());
  return {
    scene, winner: winnerOf(ctx), sure, lamps: lampsOn(ctx), wind, hurry: look.hurry,
    shies: scene === "fightHome" || look.hurry || sure ? 1 : r[0] < 0.5 ? 1 : 2,
    grass: ctx.family === "snow" ? 0 : wet ? 2 : 1,
    leaves: wet ? 0 : wind >= 2 ? 4 : 2,
    crowd: wet ? "brollies" : "plain",
    slow: ctx.band === "freezing" && ctx.family !== "snow",
    freezing: ctx.band === "freezing", hot: ctx.band === "hot", warm: ctx.band === "warm",
    peek: r[1] < 0.6, answer: r[2] < 0.5 ? CO.lunge : CO.roar, grapes: 2 + Math.floor(r[3] * 3),
    tries: r[4] < 0.5 ? 1 : 2, peekFirst: r[5] < 0.5, cartLeads: r[6] < 1 / 3, stopLeg: r[7] < 0.5 ? 0 : 1,
  };
}

// ---- where things are (px in a sprite's painted box, outline included)
const at2 = (ax) => (ax + 1) * 2 + 1; // an art column's centre in px
const CAPE_PIN = [2 * SHOULDER[0] + 2 - 16, 2 * SHOULDER[1] + 2 - 2]; // the cape's top-right pixel on the shoulder
const KNIGHT_TIP = 30, KNIGHT_TIP_Y = 15, TOUCH = 65; // the levelled lance tip; the knight's centre this far from the Coca's at the touch
const K_MOUTH = [13, 22], K_BROW = [-6, 9], OX_MOUTHS = [[11, 20], [24, 9]], MAN_UMB = [1, -16], OX_UMB = [45, -12], CART_UMB = [35, -14];
// A point on an actor (its centre now, facing) from a point in its unmirrored box.
const posOf = (a) => actorAt(a.el) || a;

// ---- small acts
// data-sf-actor names and decoration ids, written out for the self-test's conformance check
const N = { coca: { name: "coca" }, knight: { name: "knight" }, ox: { name: "ox" }, cart: { name: "cart" }, man: { name: "man" } }, SOUTO = { id: "souto" };
function smoke(X, a, n = 3) {
  const pos = posOf(a), dy = a.hy || 0;
  for (const ex of EARS) {
    const p = onActor(pos, [at2(ex), 6 + dy]);
    puff(X.run, p.x, p.y, { n, spread: 5, colour: "#b9bcc0", dy: X.P.freezing ? -4 : -10, fixed: !X.C.tied });
  }
}
// The Coca's pose; the head's height is kept for the smoke.
function cPose(X, a, f, dir) { X.C.pose(a, f, dir); a.hy = f === CO.lunge || f === CO.droop ? 4 : 0; }
// A pause of the Coca: in the heat its face comes out from under the hem and sweats.
async function cocaWait(X, a, ms) {
  if (!X.P.hot) { cPose(X, a, CO.stand); return $(X.C.wait(ms)); }
  cPose(X, a, CO.peek);
  const p = onActor(posOf(a), [at2(20), 2 * 15]);
  sweat(X.run, p.x, p.y, { fixed: !X.C.tied });
  return $(X.C.wait(ms));
}
// The knight's pose; the cape follows the rider (nudged in the rear) and the wind.
function kPose(X, a, f, dir) {
  X.C.pose(a, f, dir);
  if (a.cape) Object.assign(a.cape.style, { left: `${CAPE_PIN[0] + (f === KN.rear ? 2 : 0)}px`, top: `${CAPE_PIN[1] - (f === KN.rear ? 4 : 0)}px` });
}
const capeOf = (wind) => [0, 1, 2, 4][wind];
function makeKnight(X, o = {}) {
  const { C, S, run, look, P } = X, hk = P.hurry ? LOOKS.HURRY : 1;
  const a = C.actor(S.knight, N.knight.name, { speed: (P.slow ? 40 : 55) * hk, cycle: 560 / hk, dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S.knightSnow }, mouth: K_MOUTH, brow: K_BROW }) });
  a.cape = wearFrame(a.el, S.cape, CAPE_PIN[0], CAPE_PIN[1], "cape", capeOf(P.wind));
  a.el.fl.insertBefore(a.cape, a.el.fl.firstChild);
  if (P.wind === 2) { let k = 0; follow(run, a.el, () => { if (!a.fast) setFrame(a.cape, S.cape, 2 + (k++ % 2)); }, 260); }
  if (o.tongue) wearFrame(a.el, S.tongue, 2 * 14 - 12, 2, "tongue", 1);
  return a;
}
function makeCoca(X, sp) {
  const { C, S, run, look } = X;
  return C.actor(sp || S.coca, N.coca.name, { speed: 45 * (X.P.hurry ? LOOKS.HURRY : 1), cycle: 560, dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S.cocaSnow }, sweat: false }) });
}
function makeMan(X) {
  const { C, S, run, look, ctx } = X;
  return C.actor(S.man, N.man.name, { speed: 45, cycle: 480, dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: MAN_UMB, strips: { snow: S.manSnow, shades: ctx.phase === "night" ? null : S.manShades }, mouth: [4, 8] });
    wearFrame(el, S.lamp, 0, 14, "lamp");
    run.glow(el.fl, 70, 6, 24);
  } });
}
function makeOx(X, sp) {
  const { C, S, run, look } = X, hk = X.P.hurry ? LOOKS.HURRY : 1;
  return C.actor(sp, N.ox.name, { speed: 40 * hk, cycle: 640 / hk, dress: (el) => LOOKS.dress(run, el, look, { umbrella: OX_UMB, strips: { snow: S.oxSnow, shades: S.oxShades }, glow: 70, mouth: OX_MOUTHS }) });
}
function makeCart(X) {
  const { C, S, run, look } = X, hk = X.P.hurry ? LOOKS.HURRY : 1;
  return C.actor(S.cart, N.cart.name, { speed: 40 * hk, cycle: 640 / hk, dress: (el) => LOOKS.dress(run, el, look, { umbrella: CART_UMB, strips: { snow: S.cartSnow, shades: S.cartShades }, glow: 70, mouth: [12, 8] }) });
}
const crowdF = (X, f) => { const b = X.P.crowd === "brollies"; setDecor(X.st.crowd, "f", b ? (f === 4 ? 4 : 3) : f >= 3 ? 0 : f); };
// Back away without turning (Promote: backOff): against its facing, kept on the leg.
async function backOff(X, a, L, dist, ms) {
  const x1 = onLeg(L, a.x - a.d * dist), x0 = a.x;
  a.x = x1;
  return $(X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x1, a.y)], ms, "ease-out"));
}
// The paper tongue flutters down from the jaws to the card top (Promote: flutterDown).
async function flutterDown(X, co, L) {
  const { run, S, P, air } = X, sp = S.tongue, pos = posOf(co), p = onActor(pos, [at2(TONGUE[0]), 2 * TONGUE[1]]);
  const el = frameEl(sp, 0, 0, 0, { attrs: 'data-fc="tongue"' }), drift = P.wind >= 2 ? 30 : 0, y1 = L.y - sp.h + 4;
  const T = (x, y, r) => ({ transform: `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - sp.h / 2)}px) rotate(${r}deg)` });
  el.style.transform = T(p.x, p.y, 0).transform;
  run.stage.appendChild(el);
  air.add(el);
  const kf = [0, 1, 2, 3, 4].map((i) => T(p.x + (i % 2 ? 10 : -6) * (i < 4 ? 1 : 0) + (drift * i) / 4, p.y + ((y1 + sp.h / 2 - p.y) * i) / 4, i === 4 ? 0 : i % 2 ? 20 : -20));
  await $(X.C.move(el, kf, 1400, "ease-in"));
  setFrame(el, sp, 1);
  return el;
}
// Bunch i, w wide, thrown up from the crowd's box (bw wide): where its middle
// starts and how far it drifts (r: 0 to 1), never out over the box's sides:
// only the box's own width was looked at for text (#224).
function grapePath(i, w, bw, r) {
  const lo = w / 2, hi = Math.max(lo, bw - w / 2), x = Math.min(hi, lo + ((i * 9) % 44));
  return { x, dx: Math.min(hi, Math.max(lo, x + (r - 0.5) * 14)) - x };
}
function grapesUp(X, n) {
  const b = firstBox(X.st.crowd), sp = X.S.grapes;
  for (let i = 0; b && i < n; i++) {
    const { x, dx } = grapePath(i, sp.w, b.w, Math.random());
    rise(X.run, b.el, sp, x, b.h - 10, { up: 22, dx, delay: i * 300, cls: "fc-grapes" });
  }
}

// ---- the fight: one leg across the arena; the real sky decides
async function fightDry(X, co, kn) {
  const { C, P, L, d } = X, k = P.hurry ? 0.7 : 1;
  if (P.sure) await $(C.walk(kn, L, onLeg(L, co.x - d * TOUCH)));
  else {
    await $(C.walk(kn, L, onLeg(L, co.x - d * 130)));
    for (let i = 0; i < P.shies; i++) {
      if (i) {
        for (let s = 0; s < 3; s++) { await $(C.walk(kn, L, onLeg(L, kn.x + d * 16))); kPose(X, kn, KN.stand); await $(C.wait(300 * k)); }
        kPose(X, kn, KN.rear); await $(C.wait(700 * k));
        kPose(X, kn, KN.planted); await backOff(X, kn, L, 20, 700);
        kPose(X, kn, KN.urge); await $(C.wait(600 * k));
        kPose(X, kn, KN.pat); await $(C.wait(800 * k));
        continue;
      }
      kPose(X, kn, KN.shy); await $(C.wait((P.hot ? 700 : 500) * k));
      kPose(X, kn, KN.planted); await backOff(X, kn, L, 30, 900);
      cPose(X, co, P.answer); await $(C.wait(400));
      cPose(X, co, CO.wag); crowdF(X, 2); await $(C.wait(500));
      cPose(X, co, CO.stand);
      kPose(X, kn, KN.pat); await $(C.wait(1000 * k));
      if (P.hot) await cocaWait(X, co, 600);
    }
    // the last try: eye shut, neck out, a slide in with a small bob (a hoof slides on ice)
    kPose(X, kn, KN.level);
    const x1 = onLeg(L, co.x - d * TOUCH), go = async (xa, xb, ms) => {
      const kf = [0, 1, 2, 3, 4, 5, 6].map((i) => C.at(kn, xa + ((xb - xa) * i) / 6, kn.y - (i % 2 ? 2 : 0)));
      kn.x = xb;
      return $(C.move(kn.el, kf, ms, "ease-in"));
    };
    if (P.slow) {
      const xm = kn.x + (x1 - kn.x) / 2;
      await go(kn.x, xm, 900);
      kPose(X, kn, 5); await $(C.move(kn.el, [C.at(kn, xm, kn.y), C.at(kn, xm + d * 8, kn.y)], 500, "ease-out")); kn.x = xm + d * 8;
      kPose(X, kn, KN.level);
      await go(kn.x, x1, 800);
    } else await go(kn.x, x1, 1400);
  }
  kPose(X, kn, KN.level);
  // the touch: the ear flops, the paper tongue falls
  C.swap(co, X.S.cocaBare);
  cPose(X, co, CO.flop);
  smoke(X, co);
  const fall = flutterDown(X, co, L).catch(() => null);
  await $(C.wait(300));
  cPose(X, co, CO.droop);
  X.tongue = await fall;
  if (!X.tongue) return false;
  crowdF(X, 1);
  grapesUp(X, P.grapes);
  if (!P.sure) { kPose(X, kn, KN.salute); await $(C.wait(1200 * k)); }
  kPose(X, kn, KN.shy); await $(C.wait(500));
  // the horse sees how close it is, and leaves at speed
  kn.fast = true;
  setFrame(kn.cape, X.S.cape, 4);
  await $(C.walk(kn, L, L.x0, 120));
  return $(C.exit(kn, -d));
}
async function fightWet(X, co, kn) {
  const { C, P, L, d } = X, k = P.hurry ? 0.7 : 1;
  if (!P.hurry) await $(C.walk(kn, L, onLeg(L, co.x - d * 160)));
  kPose(X, kn, KN.shy); await $(C.wait((P.hot ? 700 : 500) * k));
  kPose(X, kn, KN.planted); await backOff(X, kn, L, 30, 900 * k);
  crowdF(X, 3);
  kPose(X, kn, KN.urge); await $(C.wait(800 * k));
  kPose(X, kn, KN.planted);
  await $(C.walk(co, L, onLeg(L, co.x - d * 30)));
  cPose(X, co, CO.roar, -d); smoke(X, co, 1); await $(C.wait(600 * k));
  cPose(X, co, CO.wag); await $(C.wait(500 * k));
  cPose(X, co, CO.stand);
  await backOff(X, kn, L, 20, 700 * k);
  // the horse turns its tail to the Coca; the rider looks back and salutes
  kPose(X, kn, KN.planted, -d); await $(C.wait(500 * k));
  kPose(X, kn, KN.back, -d); await $(C.wait(1200 * k));
  kPose(X, kn, KN.salute, -d); await $(C.wait(1000 * k));
  if (P.hurry) { kn.fast = true; setFrame(kn.cape, X.S.cape, 4); }
  await $(C.walk(kn, L, L.x0, P.hurry ? 120 : kn.speed));
  const gone = C.exit(kn, -d);
  crowdF(X, 4);
  X.run.later(1500, () => crowdF(X, 3));
  await $(gone);
  // the Coca holds the field
  await $(C.walk(co, L, X.mid));
  cPose(X, co, CO.roar); await $(C.wait(500));
  for (let i = 0; i < 2; i++) { cPose(X, co, CO.wag); await $(C.wait(400)); cPose(X, co, CO.stand); await $(C.wait(300)); }
  smoke(X, co, 1);
  await cocaWait(X, co, P.hurry ? 1500 : 3000);
  cPose(X, co, CO.peek); await $(C.wait(1000));
  cPose(X, co, CO.stand);
  return true;
}
async function fight(X0) {
  const { run, st, side, P } = X0, arena = arenaCard(run, st), wet = P.winner === "coca";
  if (!arena) return fightEdge(X0);
  const legs = [ring(cardLeg(arena, side, 26))], air = new Set();
  return castPass(run, { side, legs, speed: 55, cycle: 560, halt: () => { air.forEach((e) => e.remove()); air.clear(); } }, async (C) => {
    const L = legs[0], d = legDir(L), X = { ...X0, C, L, d, mid: (L.x0 + L.x1) / 2, air };
    try {
      const co = makeCoca(X), kn = makeKnight(X);
      crowdF(X, 0);
      await $(C.drop(co, L, L.x1, -d));
      await $(C.walk(co, L, onLeg(L, L.x1 - d * 40)));
      cPose(X, co, CO.roar); smoke(X, co, wet ? 1 : 3); await $(C.wait(700));
      cPose(X, co, CO.stand);
      await $(C.drop(kn, L, wet && P.hurry ? onLeg(L, L.x0 + d * 50) : L.x0, d)); // in a storm he shies where he lands: room to back away
      kPose(X, kn, KN.stand);
      if (!(await (wet ? fightWet : fightDry)(X, co, kn))) return;
      if (P.scene === "fightHome") return home(X, co, wet);
      if (!wet) {
        if (P.peek) { cPose(X, co, CO.peek); await $(C.wait(1000)); }
        if (X.tongue) run.fx(X.tongue, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, delay: 600, fill: "forwards" });
        crowdF(X, 0);
        await $(C.walk(co, L, L.x1));
        await $(C.exit(co, d));
      } else {
        await $(C.walk(co, L, L.x0));
        await $(C.exit(co, -d));
      }
    } catch (e) { if (e !== STOP) throw e; } finally { if (X.tongue) X.tongue.remove(); crowdF(X, 0); }
  });
}
// The ring: at most FIGHT_W px round the card's middle, so the fight's length
// does not grow with the card.
const FIGHT_W = 330;
function ring(L) {
  const d = legDir(L), m = (L.x0 + L.x1) / 2, half = Math.min(FIGHT_W / 2, Math.abs(L.x1 - L.x0) / 2);
  return { ...L, x0: m - d * half, x1: m + d * half };
}
// The evening's tail: the lantern man comes for the Coca and leads it home.
async function home(X, co, wet) {
  const { C, L, d } = X, m = makeMan(X);
  if (X.tongue) X.run.fx(X.tongue, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, delay: 1200, fill: "forwards" });
  await $(C.drop(m, L, L.x1, -d));
  crowdF(X, 0);
  await $(C.hold([[m, 7, -d]], 1000));
  C.pose(m, 6, d);
  const lead = C.walk(m, L, L.x1).then((ok) => ok && C.exit(m, d));
  await $(C.wait(wet ? 200 : 600));
  await $(C.walk(co, L, L.x1));
  await Promise.all([lead, C.exit(co, d)]);
  return true;
}
// No arena: along the bottom edge of the screen.
function fightEdge(X0) {
  const { run, side, P } = X0;
  return castPass(run, { side, legs: null }, async (C) => {
    const X = { ...X0, C };
    if (P.winner === "knight") {
      const kn = makeKnight(X, { tongue: true }), co = makeCoca(X, X.S.cocaBare);
      for (const t of [2500, 5500]) run.later(t, () => { if (!C.halted) { C.pose(kn, KN.shy); run.later(400, () => C.pose(kn, -1)); } });
      await Promise.all([C.stroll(kn, side, 9000), C.wait(2500).then((ok) => ok && C.stroll(co, side, 10000))]);
      return;
    }
    const co = makeCoca(X), kn = makeKnight(X), w = kn.w;
    run.later(5000, () => { if (!C.halted) smoke(X, co, 1); });
    const at = (u) => ({ transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * w)}px),calc(100vh - ${kn.h}px))` });
    const u0 = side > 0 ? 0 : 1, u1 = side > 0 ? 0.14 : 0.86;
    const turn = C.wait(3300).then(async (ok) => {
      if (!ok) return false;
      C.pose(kn, -1, side);
      if (!(await C.move(kn.el, [at(u0), at(u1)], 1500))) return false;
      C.pose(kn, KN.shy);
      if (!(await C.wait(500))) return false;
      C.pose(kn, -1, -side);
      return C.move(kn.el, [at(u1), at(u0)], 1500);
    });
    await Promise.all([C.stroll(co, side, 10000), turn]);
  });
}

// ---- the processions (the small hours, dawn, the morning)
async function rollout(X0) {
  const { run, side, P } = X0, legs = routeVia(run, { side, room: 48, max: 3 });
  return castPass(run, { side, legs, speed: 45, cycle: 560 }, async (C, lg) => {
    const X = { ...X0, C }, m = makeMan(X), co = makeCoca(X);
    const peek = async () => {
      C.pose(m, 6, -m.d); C.pose(m, 7);
      try {
        const tries = async () => { for (let t = 0; t < P.tries; t++) for (const f of [CO.lunge, CO.stand, CO.roar, CO.stand]) { cPose(X, co, f); if (f === CO.roar) smoke(X, co); await $(C.wait(500)); } };
        const face = async () => { cPose(X, co, CO.peek); await $(C.wait(1200)); cPose(X, co, CO.stand); };
        if (P.peekFirst) { await face(); await tries(); } else { await tries(); await face(); }
        C.pose(m, 6, -m.d);
        return C.wait(400);
      } catch (e) { if (e === STOP) return false; throw e; }
    };
    const stops = lg && lg.length > 1 ? [{ leg: 1, x: (lg[1].x0 + lg[1].x1) / 2, action: peek }] : [];
    await groupPass(C, lg, [{ a: m }, { a: co }], { side, gap: 34 + (m.w + co.w) / 2, stops, stand: 6, slip: X.look.slip && { frame: 5, who: (q) => q.a === m } });
  });
}
const CART_CARD = 170; // the first card's width for the ox and the waiting cart (a leg of 118 px: 36 px between them)
const petals = (X, a) => { const p = onActor(posOf(a), [at2(19), 2 * 9]); for (const c of ["#e86aa0", "#f2c443"]) puff(X.run, p.x, p.y, { n: 2, spread: 8, colour: c, dy: -4, fixed: !X.C.tied }); };
async function dress(X0) {
  const { run, side } = X0, legs = routeVia(run, { side, room: 48, max: 2 });
  if (!legs) return procession(X0, true);
  // The cart waits behind the ox on the first card when it has room for both:
  // the leg made long enough for them (the route caps its first leg).
  const L = legs[0], d = legDir(L), withCart = !!L.c && L.c.r - L.c.l >= CART_CARD;
  if (withCart) { stretchLeg(L, L.x0, L.x0 + d * 150); stretchLeg(L, L.x1 - d * 150, L.x1); }
  const len = Math.abs(L.x1 - L.x0);
  return castPass(run, { side, legs, speed: 40, cycle: 640 }, async (C) => {
    const X = { ...X0, C }, o = makeOx(X, X.S.ox);
    let left = false;
    const cartGo = withCart && C.wait(2000).then(async (ok) => {
      if (!ok) return false;
      const c = makeCart(X);
      await $(C.drop(c, L, L.x0, d)); C.pose(c, 6);
      while (!left) await $(C.wait(150));
      return $(walkOff(C, legs, { a: c, g: 0 }));
    }).catch((e) => { if (e !== STOP) throw e; return false; });
    try {
      await $(C.drop(o, L, L.x0, d));
      await $(C.walk(o, L, onLeg(L, L.x0 + d * Math.max(len / 2, withCart ? 100 : 0))));
      C.pose(o, OXF.stand); await $(C.wait(1500));
      await $(C.hold([[o, OXF.garland]], 1200));
      C.swap(o, X.S.oxDressed); petals(X, o);
      C.pose(o, OXF.stand); await $(C.wait(1000));
      await $(C.hold([[o, OXF.sniff]], 800));
      C.pose(o, OXF.stand); await $(C.wait(400));
      const L2 = legs[1];
      await $(C.walk(o, L, L.x1));
      left = true;
      await $(legHop(C, o, L2));
      await $(C.walk(o, L2, L2.x1)); await $(C.exit(o, legDir(L2)));
      if (cartGo) await cartGo;
    } catch (e) { if (e !== STOP) throw e; }
  });
}
async function procession(X0, edgeOnly) {
  const { run, side, P, st } = X0, legs = edgeOnly ? null : routeVia(run, { side, room: 48, max: 3 });
  return castPass(run, { side, legs, speed: 40, cycle: 640 }, async (C, lg) => {
    const X = { ...X0, C }, o = makeOx(X, X.S.oxDressed), c = makeCart(X), mo = { a: o }, mc = { a: c }, M = P.cartLeads ? [mc, mo] : [mo, mc];
    if (P.leaves) follow(run, c.el, (pos, el) => {
      if (!shown(el) || !mc.moving) return;
      const p = onActor(pos, [6, 2 * 4]), w = P.wind >= 2;
      puff(run, p.x, p.y, { n: P.leaves, spread: 4, colour: "#5fae52", dy: 8, dx: w ? -pos.d * 10 : 0, fixed: !C.tied });
    }, 900);
    const cb = firstBox(st.crowd);
    if (cb) { let done = false; follow(run, o.el, (pos) => { if (!done && Math.abs(pos.x - (cb.x + cb.w / 2)) < 30) { done = true; crowdF(X, 1); run.later(1500, () => crowdF(X, 0)); } }, 150); }
    const sniff = async () => {
      try {
        const front = o.d, back = P.cartLeads ? front : -front;
        C.pose(o, OXF.sniff, back);
        for (let i = 0; i < (P.warm ? 2 : 1) * 2; i++) { await $(C.wait(400)); C.pose(o, i % 2 ? OXF.sniff : OXF.chew, back); }
        leafPuff(X, c);
        C.pose(o, OXF.garland, front); await $(C.wait(600));
        C.pose(o, OXF.stand, front);
        return C.wait(300);
      } catch (e) { if (e === STOP) return false; throw e; }
    };
    const k = lg && Math.min(P.stopLeg, lg.length - 1), stops = lg && !P.hurry ? [{ leg: k, x: (lg[k].x0 + lg[k].x1) / 2, action: sniff }] : [];
    await groupPass(C, lg, M, { side, gap: 46 + (o.w + c.w) / 2, stops, stand: 6, slip: X.look.slip && { frame: 5 } });
  });
}
const leafPuff = (X, c) => { const p = onActor(posOf(c), [at2(10), 2 * 2]); puff(X.run, p.x, p.y, { n: 1, spread: 4, colour: "#5fae52", dy: 6, fixed: !X.C.tied }); };

// ---- the Souto: the arena card's grass, the pole lamps, the crowd on another card
// The arena: two pads, the Coca, the knight and room between them (a little under the 300 px first planned, so a 288 px card qualifies).
const ARENA_W = 280;
function arenaCard(run, st) {
  const cards = DECOR.forPass(run.owner);
  let c = st.arenaEl && cards.find((q) => q.el === st.arenaEl);
  // none kept (or it is gone): look again whenever the cards measure differently
  const key = cards.map((q) => `${Math.round(q.l)},${Math.round(q.top)},${Math.round(q.width)}`).join(";");
  if (!c && st.arenaKey !== key) {
    st.arenaKey = key;
    c = pickCard(cards.filter((q) => q.width >= ARENA_W), ARENA_W, { room: 64, own: ownCard(run) });
    st.arenaEl = c ? c.el : null;
  }
  return c || null;
}
const onEl = (get) => (cards) => cards.filter((c) => c.el === get());
// The crowd watches the morning and the fight; the pole lamps light the fight.
const CROWD_AT = ["procession", "fight", "fightHome"], LAMPS_AT = ["fight", "fightHome"];
const crowdOn = (ctx) => CROWD_AT.includes(sceneOf(ctx)), poleLampsOn = (ctx) => lampsOn(ctx) && LAMPS_AT.includes(sceneOf(ctx));
function setup(run, S, P, st) {
  const arena = arenaCard(run, st);
  // what was retired (or whose card went) is made again when it is wanted
  for (const k of ["souto", "crowd"]) if (st[k] && st[k].dead) st[k] = null;
  if (st.lamps && st.lamps.every((d) => d.dead)) st.lamps = null;
  if (arena && P.grass && !st.souto) {
    st.souto = edgeStrip(run, SOUTO.id, { h: S.grass.h, sprite: () => S.grass, frames: (box) => (box.ctx && WET(box.ctx) ? 1 : 0), pick: onEl(() => st.arenaEl), inset: 8, sink: 3, keep: () => run.ctx().family !== "snow" });
  }
  if (arena && P.lamps && LAMPS_AT.includes(P.scene) && !st.lamps) {
    const sp = S.pole;
    st.lamps = ["top-left", "top-right"].map((zone) => run.decorate({
      id: "lamps", zone, w: 26, h: sp.h + 12, inset: 8, sink: 2, pick: onEl(() => st.arenaEl), keep: () => poleLampsOn(run.ctx()),
      draw: (box) => {
        const x = zone === "top-left" ? 0 : 26 - sp.w;
        box.el.innerHTML = glowHtml(60, x + 7, 21) + imgHtml(sp, x, 12);
      },
    }));
  }
  if (!st.crowd && CROWD_AT.includes(P.scene)) {
    const own = ownCard(run), c = byTop(DECOR.forDecor(run.owner), (q) => q.el !== st.arenaEl && q.el !== own && q.width >= 110)[0];
    if (c) {
      const sp = S.crowd;
      st.crowdEl = c.el;
      st.crowd = run.decorate({ id: "crowd", zone: "centre-top", w: sp.w, h: sp.h + 24, inset: 6, sink: 3, data: { f: P.crowd === "brollies" ? 3 : 0 }, pick: onEl(() => st.crowdEl), keep: () => crowdOn(run.ctx()), draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 24); } });
    }
  } else if (st.crowd) setDecor(st.crowd, "f", P.crowd === "brollies" ? 3 : 0);
}

// ---- one sequence
const SCENES = { rollout, dress, procession: (X) => procession(X, false), fight, fightHome: fight };
async function play(run, ctx) {
  const S = sprites(), st = run.fc || (run.fc = {}), P = plan(ctx), side = Math.random() < 0.5 ? 1 : -1;
  if (!(await run.settle(1500))) return;
  setup(run, S, P, st);
  await SCENES[P.scene]({ run, S, ctx, P, st, side, look: LOOKS.of(ctx) });
  await run.sleep(1200);
}

defineSeason({
  id: "festa-da-coca-pt",
  name: "Festa da Coca",
  since: "0.2.8",
  version: 2,
  cultures: ["portugal"],
  date: DATE.westernEaster(60),
  region: "Alto Minho",
  // one day: the custom has no eve and no day after of its own
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the Coca", select: '[data-sf-actor="coca"]' },
    decor: { name: "the grass of the Souto", id: "souto", min: 1 },
  },
  internals: { ART, sprites, COCA, COCA_BARE, KNIGHT, OX, OX_DRESSED, CART, MAN, CROWD, CAPE, CO, KN, OXF, EARS, sceneOf, winnerOf, lampsOn, plan, ring, FIGHT_W, grapePath, crowdOn, poleLampsOn },
});
} // end of the show's own code
}

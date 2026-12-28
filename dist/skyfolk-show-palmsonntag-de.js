// Skyfolk 0.3.4, show file "palmsonntag-de": built from src/seasons/palmsonntag-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "palmsonntag-de";
export const helpers = ["church","diary","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, NAMES, PAL, STOP, blank, blankCost, blankFirst, breath, byTop, cast, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeIn, firstBox, frameHtml, grid, hl, inHand, lampsLit, lazyArt, legDir, line, onCardEl, out, ownCard, pen, plainCross, propLive, propSet, px, rise, roofSnow, safe, shown, snowTop, stamp, steadyGlowHtml, sweat, tint, walkOff, walkRoute, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// palmsonntag-de: Palmsonntag (Western Easter − 7, one day: children carry tall bundles of willow catkins and box, bright with ribbons, along the cards to the church where the priest waits beside the door, walk in through the doorway and come out again; in the afternoon a green twig is tucked behind the plain wall cross at home; at dawn the bundle leans by the door, at dusk and at night the twig stands behind the cross in the lamp light)
//
// The blessing happens inside the church and is not shown: the children go
// in at the door and come out as they went in, and the priest only stands
// there. The wooden donkey with its figure of Christ is left out. The
// bundle is a blessed object: it is carried upright in both hands, it leans
// by the door, a twig is taken from it, and nothing else happens to it. The
// stick and the sweets go from hand to hand, never through the air.
//
// The afternoon, sequence by sequence (afternoon()): the twig goes up behind
// the cross; then, once for the date, a short visit (a child hands a
// decorated stick to a grandparent, a custom of the north); after that a
// quiet look, by turns: a hand sets the twig straight, a child looks up at
// it, somebody passes the bundle by the door on the way in to it.
//
// Card-tied: the church with the priest, the house (both run.decorate) and
// every figure (castPass). The children pass in front of the near side of
// the doorway and behind the far one (frontOf: that part of the church once
// more, over the figures). The scene comes from the phase of the day
// (plan(ctx)). Weather: rain (the children walk under an adult's umbrella,
// folded at the door; the ribbons hang), snow (the bundles held up high
// and lowered at the church door, snow on heads and roofs), wind (the
// ribbons stream the way it blows, there and back, the bundles sway), a storm
// (the umbrella walk, hurried; the ribbons are wet and hang, as in rain), freezing (breath), hot (sweat), night and
// fog (a lantern glow outdoors, the lamp in the room).

// ---- art
// Extra colours: t willow twig, c and C a catkin's shades, Q box leaf, q light leaf,
// h dyed wood shaving, f paper flower, x pole, p the priest's robe, W
// plaster, V the room's wall (Z by lamp light), R roof tiles, B wood, K a
// dark opening (D lit from inside), I lamp light, m glass or grey hair.
const PS_PAL = {
  ...PAL,
  t: "#7a4a30", m: "#b4b4bc", c: "#d5dbe3", C: "#a3afbd", Q: "#2f6b3a", q: "#6fae4e", h: "#f0a330", f: "#f08cb4", x: "#c08f55",
  p: "#4a4458", W: "#efe5cf", V: "#e2cfa8", Z: "#c4a271", R: "#a2523a", B: "#8a5a32", K: "#3a2f2c", D: "#f2cd85", I: "#ffd98a",
};
const CH_PAL = { ...PAL, U: "#f1ece0", V: "#9b4a32", K: "#3b3030", C: "#6b5a48", S: "#c9bda6" };

// The palm bundle, 26 × 27 with room for its ribbons: a full bunch of box
// and willow, oval silver catkins all over it and at the tips, paper flowers
// and curled shavings at the tie, on a long pole (column POLE). ribbons:
// "calm" they hang on the far side from the carrier, "ahead" and "back" they
// stream that way (f: two flutter frames), "rain" they cling to the pole.
// thin: a twig has been taken from it; reach: how far they stream.
const POLE = 12;
const CATKINS = [[6, 0], [2, 1], [10, 1], [0, 5], [12, 5], [4, 4], [8, 5], [2, 9], [10, 9], [6, 8]];
// a catkin: a silver oval, 2 × 3, light above, its tip on column x
const catkin = (P, x, y, d = 1) => { P(x, y, "n"); P(x, y + 1, "n"); P(x + d, y + 1, "c"); P(x, y + 2, "c"); P(x + d, y + 2, "C"); };
function bundle(ribbons = "calm", f = 0, thin = false, reach = 1) {
  const g = grid(26, 27), [P, H, V] = pen(g), x0 = POLE - 6;
  V(POLE, 12, 26, "x");
  // the green: an oval bunch, leaves light on dark, twigs showing between
  [[6, 6], [3, 9], [2, 10], [2, 10], [1, 11], [1, 11], [1, 11], [1, 11], [2, 10], [3, 9], [4, 8]].forEach(([l, r], i) => H(x0 + l, x0 + r, 2 + i, "Q"));
  for (const [x, y] of [[4, 3], [8, 4], [3, 5], [7, 4], [9, 6], [4, 7], [8, 9], [1, 7], [7, 8], [4, 10], [10, 7], [5, 9], [6, 10], [8, 7]]) P(x0 + x, y, "q");
  for (const [x, y] of [[6, 4], [3, 6], [9, 5], [6, 8], [4, 9], [8, 10], [7, 3], [5, 4]]) P(x0 + x, y, "t");
  for (const [x, y] of thin ? CATKINS.filter((c) => c[0] < 9 || c[1] > 8) : CATKINS) catkin(P, x0 + x, y, x > 6 ? -1 : 1);
  // paper flowers, shavings and the tie
  for (const [x, y, c] of [[4, 11, "f"], [8, 12, "r"]]) { P(x0 + x, y - 1, c); P(x0 + x - 1, y, c); P(x0 + x + 1, y, c); P(x0 + x, y + 1, c); P(x0 + x, y, "y"); }
  P(x0 + 6, 12, "h"); P(x0 + 6, 13, "h"); P(x0 + 10, 11, "h"); P(x0 + 2, 11, "h");
  H(x0 + 5, x0 + 7, 14, "r");
  if (ribbons === "rain") { V(POLE + 1, 15, 22, "r"); V(POLE + 2, 15, 19, "y"); V(POLE - 1, 15, 17, "u"); }
  else if (ribbons === "calm") {
    // hanging side by side, their ends apart
    const wave = [0, 0, 0, 1, 1, 1, 0, 0, 0, 1];
    for (let i = 0; i < 10; i++) { const x = POLE + 1 + wave[i]; P(x, 15 + i, "r"); if (i < 8) P(x + 1, 14 + i, "h"); if (i < 6) P(x + 2 + (i > 3 ? 1 : 0), 14 + i, "u"); }
  } else {
    // from the tie each its own way, so they never lie together as one cloth
    const d = ribbons === "ahead" ? 1 : -1;
    for (const [c, len, rise, ph] of d > 0 ? [["r", 13, 3, 0], ["y", 10, -2, 2], ["u", 12, -7, 1]] : [["r", 12, 6, 0], ["u", 11, 1, 2]]) for (let i = 1; i <= len * reach; i++) {
      const y = 14 - rise * (i / len) + Math.sin(i / 1.9 + ph + f * 2) * 0.8;
      P(POLE + d * i, Math.round(y), c);
    }
  }
  return out(g);
}
// Snow on the top of the bundle: the uppermost pixels of each column.
const snowOn = (rows, down = 11) => {
  const g = rows.map((r) => [...r]);
  for (let x = 0; x < g[0].length; x++) { const y = g.findIndex((r) => r[x] !== "."); if (y >= 0 && y < down && g[y][x] !== "r") { g[y][x] = "n"; if (g[y + 1][x] === "Q" || g[y + 1][x] === "q") g[y + 1][x] = "n"; } }
  return out(g);
};
// The bundle by the door: 0 calm (in snow too: it stands under the eaves),
// 1–2 wind, 3 rain; 4–7 the same with a twig taken from it.
const LEAN = [false, true].flatMap((thin) => [bundle("calm", 0, thin), bundle("ahead", 0, thin, 0.6), bundle("ahead", 1, thin, 0.6), bundle("rain", 0, thin)]);

// A child, 10 × 15, facing right, in everyday spring clothes. Roles: H
// hair, J jacket, P trousers or skirt, S socks. o: legs, arm (hold: both
// hands on the pole, at (8, 6) and (8, 9); high: LIFT rows up, the arms
// raised; swing, out),
// up (face up).
const LIFT = 6;
function child(kind, o = {}) {
  const g = grid(10, 15), [P, H] = pen(g), eye = o.up ? 1 : 2, girl = kind === "girl";
  H(3, 6, 0, "H"); H(2, 7, 1, "H"); H(2, 3, 2, "H"); H(4, 7, 2, "s"); P(2, 3, "H"); H(3, 7, 3, "s"); H(4, 6, 4, "s"); P(6, eye, "k");
  if (girl) { P(1, 2, "H"); P(1, 3, "H"); P(1, 4, "H"); P(2, 4, "H"); }
  H(3, 6, 5, "J"); for (let y = 6; y <= 9; y++) H(3, 6, y, "J");
  if (girl) { H(3, 6, 10, "P"); H(2, 7, 11, "P"); } else { H(3, 6, 10, "P"); H(3, 6, 11, "P"); }
  const [a, b] = o.legs || [0, 0];
  for (let y = 12; y <= 13; y++) { const t = y - 12; P(3 + a * t, y, girl ? "S" : "P"); P(6 + b * t, y, girl ? "S" : "P"); }
  H(3 + a - 1, 3 + a, 14, "a"); H(6 + b, 6 + b + 1, 14, "a");
  if (o.arm === "hold") {
    P(2, 6, "J");
    P(7, 6, "J"); P(8, 6, "s"); P(9, 6, "s");
    P(7, 8, "J"); P(7, 9, "J"); P(8, 9, "s"); P(9, 9, "s");
    return out(g);
  }
  if (o.arm === "high") {
    P(2, 6, "J");
    P(8, 0, "s"); P(9, 0, "s"); P(9, 1, "J"); P(9, 2, "J");
    P(7, 5, "J"); P(7, 4, "J"); P(8, 3, "s"); P(9, 3, "s");
    return out(g);
  }
  P(2, 6, "J"); P(2, 7, "J"); P(2, 8, "s");
  if (o.arm === "out") { P(7, 6, "J"); P(8, 7, "J"); P(9, 7, "s"); }
  else { const sw = o.sw || 0; P(7, 6, "J"); P(7 + sw, 7, "J"); P(7 + sw, 8, "s"); }
  return out(g);
}
const CLOTHES = {
  boy: { H: "b", J: "u", P: "k", S: "k" },
  girl: { H: "a", J: "r", P: "b", S: "w" },
  lad: { H: "y", J: "e", P: "a", S: "a" },
};
const WALK = [{ legs: [-1, 1], sw: 1 }, {}, { legs: [1, -1], sw: -1 }, {}];
// The child's own frames (no bundle): 0–3 walk, 4 jump, 5 stand, 6 hand
// out, 7 looking up, 8–9 walk with a hand out.
const PLAIN_O = [...WALK, { legs: [-1, 1], arm: "out" }, {}, { arm: "out" }, { up: true }, { legs: [-1, 1], arm: "out" }, { legs: [1, -1], arm: "out" }];
const plainSheet = (kind) => tint(PLAIN_O.map((o) => child(kind, o)), CLOTHES[kind]);

// An adult, 15 × 21, facing right. Roles: H hair, J coat, P skirt. o: legs,
// arm (reach: up to the wall, out: a hand well forward, give: the same hand
// higher and the other out below it, hold: a hand before the chest, pole:
// both hands on a pole at column 12), up.
function adult(o = {}) {
  const g = grid(15, 21), [P0, H0] = pen(g), P = (x, y, c) => P0(x + 1, y, c), H = (a, b, y, c) => H0(a + 1, b + 1, y, c), eye = o.up ? 2 : 3;
  H(4, 8, 0, "H"); H(3, 9, 1, "H"); H(3, 4, 2, "H"); H(5, 9, 2, "s"); H(3, 4, 3, "H"); H(5, 9, 3, "s"); H(4, 8, 4, "s"); H(5, 7, 5, "s"); P(8, eye, "k");
  for (let y = 6; y <= 12; y++) H(3, 8, y, "J");
  for (let y = 13; y <= 17; y++) H(3, 9, y, "P");
  const [a, b] = o.legs || [0, 0];
  for (let y = 18; y <= 19; y++) { const t = y - 18; P(4 + a * t, y, "s"); P(7 + b * t, y, "s"); }
  H(4 + a - 1, 4 + a, 20, "a"); H(7 + b, 7 + b + 1, 20, "a");
  if (o.arm !== "give") { for (let y = 7; y <= 11; y++) P(2, y, "J"); P(2, 12, "s"); }
  if (o.arm === "reach") { P(9, 7, "J"); P(10, 6, "J"); P(10, 5, "J"); P(11, 4, "s"); P(11, 3, "s"); }
  else if (o.arm === "out") { P(9, 7, "J"); P(10, 8, "J"); P(11, 9, "J"); P(12, 9, "J"); P(13, 9, "s"); }
  else if (o.arm === "give") { P(9, 7, "J"); H(10, 12, 7, "J"); P(13, 7, "s"); P(9, 10, "J"); P(10, 11, "J"); P(11, 12, "J"); P(12, 13, "s"); P(13, 13, "s"); }
  else if (o.arm === "pole") { P(9, 7, "J"); P(10, 7, "J"); P(11, 7, "s"); P(12, 7, "s"); P(9, 9, "J"); P(10, 10, "J"); P(11, 10, "s"); P(12, 10, "s"); }
  else if (o.arm === "hold") { P(9, 9, "J"); P(9, 10, "J"); P(10, 9, "s"); }
  else { const sw = o.sw || 0; P(9, 7, "J"); for (let y = 8; y <= 11; y++) P(9 + (y > 9 ? sw : 0), y, "J"); P(9 + sw, 12, "s"); }
  return out(g);
}
// Frames: 0–3 walk, 4 reach, 5 stand, 6 hand out, 7 looking up, 8 both
// hands out, 9–10 walk with something held, 11 stand with it.
const GROWN_O = [...WALK, { arm: "reach", up: true }, {}, { arm: "out" }, { up: true }, { arm: "give" }, { legs: [-1, 1], arm: "hold" }, { legs: [1, -1], arm: "hold" }, { arm: "hold" }];
const grownSheet = (map) => tint(GROWN_O.map((o) => adult(o)), map);
const MOTHER_IN = { H: "a", J: "e", P: "b" };
const MOTHER = grownSheet(MOTHER_IN);
const GRAND = grownSheet({ H: "m", J: "d", P: "k" });
// The three adults of the rain, one coat each.
const RAINCOATS = { boy: { H: "a", J: "e", P: "b" }, girl: { H: "b", J: "y", P: "k" }, lad: { H: "k", J: "d", P: "a" } };

// The big umbrella over child and bundle, 27 × 7 (the canopy only).
const CANOPY = (() => {
  const g = grid(27, 7), [P, H] = pen(g);
  P(13, 0, "k");
  [[10, 16], [7, 19], [4, 22], [2, 24], [0, 26]].forEach(([a, b], i) => H(a, b, i + 1, "u"));
  for (let x = 0; x < 27; x += 5) { P(x, 6, "u"); P(x + 1, 6, "u"); }
  for (const x of [8, 18]) for (let y = 2; y <= 5; y++) P(x, y, "v");
  return out(g);
})();

// A walker with the bundle, one picture: the child behind the pole, both
// hands round it, the pole's end clear of the ground. mode: calm, ahead and
// back (the wind on the ribbons), snow (the bundle held up at arm's length,
// snow on it and on the hair), rain (an adult beside, the big umbrella over
// both). Frames: 0–3 walk, 4 jump, 5 stand, 6 stand (the bundle swaying); in
// rain and snow also 7–8 walk and 9 stand as they go in at the church door:
// the umbrella folded, the bundle lowered.
const BEAR_O = [...WALK, { legs: [-1, 1] }, {}, {}];
const DOOR_O = [...BEAR_O, { legs: [-1, 1], shut: true }, { legs: [1, -1], shut: true }, { shut: true }];
const LEANS = [0, -1, 0, 1, -1, 0, -1];
const BEAR_W = 26, BEAR_H = 32, SNOW_H = BEAR_H + LIFT - 2, WET_W = 30, WET_H = 40;
const windy = (mode) => mode === "ahead" || mode === "back";
const heightOf = (mode) => (mode === "rain" ? WET_H : mode === "snow" ? SNOW_H : BEAR_H);
function bear(kind, mode, f) {
  const snow = mode === "snow", wet = mode === "rain", o = (wet || snow ? DOOR_O : BEAR_O)[f], up = snow && !o.shut;
  const kid = tint([child(kind, { ...o, arm: up ? "high" : "hold" })], CLOTHES[kind])[0];
  let pole = bundle(snow ? "calm" : mode, f % 2);
  if (windy(mode) && LEANS[f]) pole = pole.map((r, y) => (y < 13 ? (LEANS[f] < 0 ? `${r.slice(1)}.` : `.${r.slice(0, -1)}`) : r));
  if (snow) pole = snowOn(pole);
  const px0 = wet ? 8 : 0, kx = px0 + POLE - 8, H = heightOf(mode), ky = H - 15, by = ky - 15 - (up ? LIFT : 0);
  let g = blank(wet ? WET_W : BEAR_W, H);
  if (wet) {
    const tall = tint([adult({ ...o, arm: "hold" })], RAINCOATS[kind])[0], ty = WET_H - 21;
    if (o.shut) g = stamp(g, ["k", "u", "u", "uv", "uv", "uv", "uv", "u", "u", "k"].map((r) => r.padEnd(2, ".")), 11, ty + 7);
    else g = stamp(stamp(g, Array.from({ length: ty + 8 }, () => "k"), 11, 2), CANOPY, 2, 0);
    g = stamp(g, tall, 0, ty);
  }
  g = stamp(g, pole, px0, by);
  g = stamp(g, kid, kx, ky);
  // the pole in the hands: it shows between them
  const hy = ky + (up ? 0 : 6), gg = g.map((r) => [...r]);
  for (const y of [hy + 1, hy + 2]) gg[y][px0 + POLE] = "x";
  g = out(gg);
  if (snow) g = stamp(g, [".nnnn.", "nn..nn"], kx + 2, ky - 1);
  return g;
}
const bearSheet = (kind, mode) => (mode === "rain" || mode === "snow" ? DOOR_O : BEAR_O).map((_, f) => bear(kind, mode, f));
const MODES = ["calm", "ahead", "back", "snow", "rain"];
const KINDS = ["boy", "girl", "lad"];
// A grown-up with the bundle, 26 × 36, held as the children hold it: upright
// in both hands, the bunch over the head, the face clear. Frames as BEAR_O.
function bearTall(mode, f) {
  const o = BEAR_O[f], snow = mode === "snow", lean = windy(mode) ? LEANS[f] : 0;
  let pole = bundle(snow ? "calm" : mode, f % 2);
  if (lean) pole = pole.map((r, y) => (y < 13 ? (lean < 0 ? `${r.slice(1)}.` : `.${r.slice(0, -1)}`) : r));
  if (snow) pole = snowOn(pole);
  let g = stamp(stamp(blank(BEAR_W, 36), pole, 0, 0), tint([adult({ ...o, arm: "pole" })], MOTHER_IN)[0], 0, 15);
  const gg = g.map((r) => [...r]);
  for (const y of [23, 24]) gg[y][POLE] = "x";
  g = out(gg);
  return snow ? stamp(g, [".nnnnn.", "nn...nn"], 4, 14) : g;
}

// The priest, 9 × 20, facing right: a long plain robe, no face detail.
const PRIEST = [(() => {
  const g = grid(9, 20), [P, H] = pen(g);
  H(3, 6, 0, "a"); H(2, 6, 1, "a"); H(2, 3, 2, "a"); H(4, 6, 2, "s"); P(2, 3, "a"); H(3, 6, 3, "s"); H(4, 5, 4, "s");
  for (let y = 5; y <= 19; y++) H(y < 12 ? 2 : 1, y < 12 ? 6 : 7, y, "p");
  H(3, 5, 5, "w"); P(7, 10, "s"); P(6, 10, "s");
  return out(g);
})()];

// The church, 51 × 53, seen from the side: the tower with the plain cross
// (plainCross, helper family church) and in it the open doorway, taller than
// a child with a bundle, then the nave, its near bay of wall left plain for
// the priest beside the door. 0 plain, 1 snow on the roofs.
const CHURCH_W = 51, CHURCH_H = 53;
const DOORWAY = [4, 18]; // its art columns
const PRIEST_AT = 24; // his left art column
const church0 = (() => {
  const g = grid(CHURCH_W, CHURCH_H), [P, H, V] = pen(g), cx = 11, end = CHURCH_H - 1;
  plainCross(g, cx, 0);
  [0, 1, 2, 4, 6, 8, 10, 11].forEach((w, i) => H(cx - w, cx + w, 3 + i, "V"));
  for (let y = 11; y <= end; y++) H(1, 21, y, "U");
  for (const x of [7, 13]) { H(x, x + 2, 13, "K"); H(x, x + 2, 14, "K"); H(x, x + 2, 15, "K"); }
  H(0, 22, 17, "V");
  // the doorway: a round arch in a stone frame
  const [a, b] = DOORWAY, top = end - 33;
  for (let y = top - 1; y <= end; y++) { const k = Math.max(0, [5, 3, 2, 1, 1][y - top + 1] || 0); H(a - 1 + k, b + 1 - k, y, "S"); }
  for (let y = top; y <= end; y++) { const k = [4, 2, 1, 1][y - top] || 0; H(a + k, b - k, y, "K"); }
  // the nave
  for (let i = 0; i < 8; i++) H(23, 45 + Math.ceil(i / 2), 21 + i, "V");
  H(23, 50, 28, "V");
  for (let y = 29; y <= end; y++) H(22, 48, y, "U");
  for (const x of [37, 43]) { P(x + 1, 34, "K"); for (let y = 35; y <= 43; y++) H(x, x + 2, y, "K"); H(x - 1, x + 3, 44, "S"); }
  H(22, 48, end, "S");
  V(22, 29, end, "S");
  return out(g);
})();
const CHURCH = [church0, roofSnow(church0, "V", 3)];

// The house, 60 × 40, cut open on one side: the front with its door and
// blank wall where the bundle leans under the eaves, then the room with the
// plain cross on its wall and a lamp on a chest. 0 by day, 1 lamp lit; 2, 3
// the same with snow on the roof.
const HOUSE_COLS = 60, HOUSE_ROWS = 40;
const DOOR_AT = 8; // the door's middle (art px)
const LEAN_AT = 19; // the foot of the leaning pole
const CROSS_AT = [44, 12]; // the cross's top left
const TWIG_AT = [41, 11]; // the twig's
const LAMP_AT = [55, 27]; // the lamp's light
const ROOM = [31, 9, 57, 38]; // the room inside: x0, y0, x1, y1
const STAND_AT = 35.5; // where someone stands at the cross
const CROSS = ["...aa...", "...aa...", "...aa...", "aaaaaaaa", "aaaaaaaa", "...aa...", "...aa...", "...aa...", "...aa...", "...aa...", "...aa...", "...aa...", "...aa..."];
function house(lit) {
  const g = grid(HOUSE_COLS, HOUSE_ROWS), [P, H, V] = pen(g), end = HOUSE_ROWS - 1;
  for (let y = 0; y <= 8; y++) H(8 - y, HOUSE_COLS - 9 + y, y, "R");
  for (let y = 9; y <= end; y++) { H(1, 28, y, "W"); H(29, 30, y, "B"); H(ROOM[0], ROOM[2], y, lit ? "Z" : "V"); P(ROOM[2] + 1, y, "B"); }
  // the door, open
  H(2, 14, 13, "B");
  for (let y = 14; y <= end; y++) { P(2, y, "B"); P(14, y, "B"); H(3, 13, y, lit ? "D" : "K"); }
  H(ROOM[0], ROOM[2], end, "B");
  return out(g);
}
// The chest with the lamp on it, 6 × 14, dark and lit: over the wall's light.
const LAMP = [false, true].map((lit) => {
  const g = grid(6, 14), [P, H, V] = pen(g);
  H(0, 5, 7, "a"); for (let y = 8; y <= 13; y++) H(0, 5, y, "b"); H(2, 4, 10, "a");
  H(2, 4, 6, "k"); V(3, 0, 5, lit ? "n" : "m"); for (let y = 1; y <= 4; y++) { P(2, y, lit ? "I" : "m"); P(4, y, lit ? "I" : "m"); }
  P(3, 5, "k");
  return out(g);
});
const HOUSE = [house(false), house(true)];
HOUSE.push(roofSnow(HOUSE[0], "R"), roofSnow(HOUSE[1], "R"));
// A green twig with catkins, 17 × 16, its stem at the lower left. SPRIG as
// it is held; TWIG as it stands behind the cross: a pixel of wall is left
// free round the cross, so the two never run together.
const SPRIG = (() => {
  const g = grid(17, 16), [P] = pen(g);
  line(g, 0, 15, 14, 2, "t");
  // leaves in pairs along the stem, and catkins between them
  for (let i = 3; i <= 14; i += 2) {
    const x = i, y = 15 - Math.round((i * 13) / 14);
    for (const [a, b, c] of [[1, 1, "e"], [1, 2, "e"], [2, 2, "Q"], [1, 3, "Q"], [2, 3, "e"], [2, 4, "q"]]) { P(x - a, y - b, c); P(x + b, y + a, c); }
  }
  for (const [x, y] of [[14, 0], [15, 5], [3, 5]]) catkin(P, x, y);
  return out(g);
})();
const TWIG = (() => {
  const g = SPRIG.map((r) => [...r]), dx = CROSS_AT[0] - TWIG_AT[0], dy = CROSS_AT[1] - TWIG_AT[1];
  CROSS.forEach((r, y) => [...r].forEach((c, x) => {
    if (c === ".") return;
    for (const [i, j] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) px(g, x + dx + i, y + dy + j, ".");
  }));
  // its stem's end is short of whoever stands there
  for (let y = 12; y <= 15; y++) hl(g, 0, 2, y, ".");
  return out(g);
})();
// The decorated stick a child takes to a grandparent, 7 × 15.
const STICK = (() => {
  const g = grid(7, 15), [P, , V] = pen(g);
  V(3, 4, 14, "x");
  for (const [x, y] of [[1, 1], [3, 0], [5, 1]]) { line(g, 3, 5, x, y, "t"); P(x, y, "n"); P(x, y + 1, "C"); }
  for (const [x, y] of [[1, 3], [2, 4], [2, 3], [4, 4], [5, 3], [4, 3], [0, 4], [6, 4]]) P(x, y, "q");
  for (const [x, y] of [[2, 5], [3, 4], [4, 5]]) P(x, y, "Q");
  P(2, 6, "r"); P(1, 7, "r"); P(1, 8, "r"); P(4, 6, "y"); P(5, 7, "y"); P(5, 8, "u"); P(3, 6, "r");
  return out(g);
})();
// Sweets in a hand, 6 × 4.
const SWEETS = [".r..y.", "rnryny", ".r.f..", "..ffnf"];

const art = (frames, o) => ({ frames, pal: PS_PAL, ...o });
const ART = {
  ...Object.fromEntries(KINDS.flatMap((k) => MODES.map((m) => [`${k}_${m}`, art(bearSheet(k, m))]))),
  ...Object.fromEntries(KINDS.map((k) => [`${k}_plain`, art(plainSheet(k))])),
  ...Object.fromEntries(["calm", "ahead", "snow", "rain"].map((m) => [`mother_${m}`, art(BEAR_O.map((_, f) => bearTall(m, f)))])),
  boy_white: art(snowTop(plainSheet("boy"), { rel: true, maxRow: 2 }), { ring: false }),
  mother: art(MOTHER), grand: art(GRAND), priest: art(PRIEST),
  church: { frames: CHURCH, pal: CH_PAL }, house: art(HOUSE), lean: art(LEAN), cross: art([CROSS], { ring: false }), twig: art([TWIG], { ring: false }), sprig: art([SPRIG], { ring: false }), lamp: art(LAMP), stick: art([STICK]), sweets: art([SWEETS]),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; unit-tested)
// The scene per cell (cell(ctx): 0 the small hours, 1 dawn, 2 morning,
// 3 afternoon, 4 dusk, 5 the evening).
const SCENE = ["waiting", "waiting", "church", "home", "lamp", "lamp"];
const modeOf = (ctx) => (ctx.family === "rain" || ctx.family === "storm" ? "rain" : ctx.family === "snow" ? "snow" : windOf(ctx) >= 2 ? "wind" : "calm");
const LEAN_OF = { calm: 0, wind: 1, rain: 3, snow: 0 }, THIN = 4;
const SPEED = 56;
function plan(ctx) {
  const c = cell(ctx), scene = SCENE[c], mode = modeOf(ctx);
  return {
    scene, cell: c, mode,
    // at home the small hours show a grown-up at the door, the dawn a child
    who: scene === "waiting" ? (c === 0 ? "mother" : "girl") : null,
    // the bundle by the door: until the day's work is done with it
    bundle: scene === "waiting" || scene === "home",
    lit: lampsLit(ctx), snow: ctx.family === "snow",
    // walking pace: out of doors a storm hurries it, indoors nothing does
    speed: Math.round(SPEED * (LOOKS.of(ctx).hurry ? LOOKS.HURRY : 1)), indoors: SPEED,
  };
}
// What the next sequence of the afternoon plays: the twig goes up (tuck);
// then the visit, once for the date; after that the quiet looks by turns.
// seen: the date's marks, looks: how many looks it has had.
const LOOK_TURNS = ["straighten", "child", "door"];
const afternoon = (seen, looks = 0) => (!seen.twig ? "tuck" : !seen.visit ? "visit" : LOOK_TURNS[looks % LOOK_TURNS.length]);
// Which way the church's door and the house's door face their callers: the
// walkers come from the left unless the card has no room there.
const flipFor = (box, l, r, need) => box.x - l < need && r - (box.x + box.w) > box.x - l;
// The way to the church's card c: the leg along it (from its near end, at
// most WAY px, to x) and before it a stretch of another card with room px
// above it, from which the hop down (or up) is short: the nearest, a longer
// stretch first. dir: the way the last leg goes. No other card: that leg
// alone.
const WAY = 230, STRETCH = 170;
function wayTo(cards, c, dir, x, room, vw, vh) {
  const y = (k) => k.top - (k.cap ? 2 : 0), end = dir > 0 ? c.l + 26 : c.r - 26;
  const land = Math.abs(x - end) > WAY ? x - dir * WAY : end, last = { c, x0: land, x1: x, y: y(c) };
  let best = null, cost = Infinity;
  for (const k of cards) {
    if (k.el === c.el || k.room < room || k.top > vh - 4) continue;
    const lo = Math.max(k.l + 26, 26), hi = Math.min(k.r - 26, vw - 26), e = Math.min(hi, Math.max(lo, land - dir * 24));
    if (Math.abs(land - e) > Math.max(300, vw * 0.5) || Math.abs(y(k) - y(c)) > Math.max(200, vh * 0.45)) continue;
    for (const d of [dir, -dir]) {
      const len = Math.min(STRETCH, d > 0 ? e - lo : hi - e);
      if (len < 60) continue;
      const v = Math.hypot(land - e, y(k) - y(c)) + (STRETCH - len) + (d === dir ? 0 : 60);
      if (v < cost) { cost = v; best = { c: k, x0: e - d * len, x1: e, y: y(k) }; }
    }
  }
  return best ? [best, last] : [last];
}

// ---- the decorations
const HOUSE_W = (HOUSE_COLS + 2) * 2, HOUSE_H = (HOUSE_ROWS + 2) * 2;
const CH_W = (CHURCH_W + 2) * 2, CH_PX = (CHURCH_H + 2) * 2;
// px from a box's left to the middle of art column ax (the picture w px
// wide, mirrored when flipped)
const colX = (flip, ax, w = HOUSE_W) => (flip ? w - (ax + 1.5) * 2 : (ax + 1.5) * 2);
function layHouse(run, S, st, el, P) {
  st.house = run.decorate({
    id: "ps-house", zone: "centre-top", at: 0.6, w: HOUSE_W, h: HOUSE_H, inset: 6, sink: 2, pick: onCardEl(el), grow: (b) => fadeIn(b, 800),
    data: { twig: false, thin: false, bundle: P.bundle, lit: P.lit, snow: P.snow, mode: P.mode },
    draw: (box) => {
      const d = box.data, c = box.card;
      box.flip = flipFor(box, c.l, c.r, 90);
      const flip = box.flip, put = (sp, f, ax, ay, k, o) => frameHtml(sp, f, flip ? HOUSE_W - ax * 2 - sp.w : ax * 2, ay * 2, { flip, attrs: `data-k="${k}"`, ...o });
      let h = frameHtml(S.house, (d.snow ? 2 : 0) + (d.lit ? 1 : 0), 0, 0, { flip, attrs: 'data-k="house"' });
      // the lamp's light stays in the room: on its wall, over cross and twig
      if (d.lit) {
        const [x0, y0, x1, y1] = ROOM, w = (x1 - x0 + 1) * 2, left = flip ? HOUSE_W - (x1 + 2) * 2 : (x0 + 1) * 2, lx = colX(flip, LAMP_AT[0]) - left, ly = (LAMP_AT[1] + 1.5) * 2 - (y0 + 1) * 2;
        h += `<div data-k="light" style="position:absolute;overflow:hidden;left:${left}px;top:${(y0 + 1) * 2}px;width:${w}px;height:${(y1 - y0) * 2}px">${steadyGlowHtml(116, lx, ly, { opacity: 1, bg: "radial-gradient(circle,rgba(255,232,165,.9) 0%,rgba(255,226,150,.75) 45%,rgba(255,214,130,0) 72%)" })}</div>`;
      }
      // (sheets with no outline lie one art px further in)
      const on = (sp, f, [ax, ay], k) => put(sp, f, ax + 1, ay + 1, k);
      h += put(S.lamp, d.lit ? 1 : 0, LAMP_AT[0] - 3, 25, "lamp");
      if (d.twig) h += on(S.twig, 0, TWIG_AT, "twig");
      h += on(S.cross, 0, CROSS_AT, "cross");
      if (d.bundle) h += put(S.lean, LEAN_OF[d.mode] + (d.thin ? THIN : 0), LEAN_AT - POLE, HOUSE_ROWS - 27, "lean", { foot: true, style: `transform:rotate(${flip ? -7 : 7}deg)` });
      box.el.innerHTML = h;
      // in the wind only its ribbons move
      const img = d.bundle && d.mode === "wind" && box.el.querySelector('[data-k="lean"] img');
      if (img) run.loop(img, S.lean.w, 900, 2, LEAN_OF.wind + (d.thin ? THIN : 0));
    },
  });
}
// The church's pictures: the church with the priest beside the door.
const churchHtml = (S, snow, flip) => {
  const px0 = PRIEST_AT * 2;
  return frameHtml(S.church, snow ? 1 : 0, 0, 0, { flip, attrs: 'data-k="church"' })
    + frameHtml(S.priest, 0, flip ? CH_W - px0 - S.priest.w : px0, CH_PX - S.priest.h, { flip: !flip, attrs: 'data-k="priest" data-sf-figure="priest"' });
};
function layChurch(run, S, st, el, P) {
  st.church = run.decorate({
    id: "ps-church", zone: "centre-top", at: 0.75, w: CH_W, h: CH_PX, inset: 6, sink: 2, pick: onCardEl(el), grow: (b) => fadeIn(b, 900),
    data: { snow: P.snow, flip: null },
    draw: (box) => {
      const c = box.card, d = box.data;
      if (d.flip === null) d.flip = flipFor(box, c.l, c.r, 130);
      box.flip = d.flip;
      box.el.innerHTML = churchHtml(S, d.snow, d.flip);
    },
  });
}
// The part of the church in front of whoever goes in: from the doorway's far
// side on, drawn once more over the figures, exactly where it stands.
function frontOf(X, site) {
  const { S, run, P } = X, { box, flip } = site, cut = (DOORWAY[1] + 2) * 2, el = document.createElement("div");
  el.dataset.k = "front";
  el.style.cssText = `position:absolute;overflow:hidden;left:${Math.round(box.x) + (flip ? 0 : cut)}px;top:${Math.round(box.y)}px;width:${CH_W - cut}px;height:${CH_PX}px`;
  el.innerHTML = `<div style="position:absolute;left:${flip ? 0 : -cut}px;top:0;width:${CH_W}px;height:${CH_PX}px">${churchHtml(S, P.snow, flip)}</div>`;
  run.stage.appendChild(el);
  X.air.push(el);
}
const unlay = (st, k) => { if (propLive(st[k], true)) DECOR.retire(st[k]); st[k] = null; };
// The card the church or the house (w × h px) stands on, among those wide
// enough, with that much room under the weather strip and well on the screen
// (not the weather card): the first with blank space above it, a wide one
// rather than a narrow; with none blank, the one where least is drawn
// there; kept.
function homeCard(run, st, w, h) {
  const own = ownCard(run), need = { w, up: h - 2, l: 0, r: 0, inset: 6 }, cost = (c) => blankCost(c, need);
  const fit = byTop(DECOR.forDecor(run.owner), (c) => c.width >= w + 60 && !(c.room < h) && c.el !== own), high = fit.filter((c) => c.top < innerHeight * 0.85);
  const cards = blankFirst(high.length ? high : fit, { w, up: h - 2 });
  if (st.card && cards.some((c) => c.el === st.card)) return st.card;
  unlay(st, "house");
  unlay(st, "church");
  const best = cards.length ? cards.reduce((a, c) => (cost(c) < cost(a) ? c : a)) : null;
  const pick = best && !cost(best) ? cards.find((c) => c.width >= 300 && !cost(c)) || best : best;
  return (st.card = pick ? pick.el : null);
}
function setup(run, S, st, P) {
  const church = P.scene === "church", el = homeCard(run, st, church ? CH_W : HOUSE_W, church ? CH_PX : HOUSE_H);
  if (!el) return;
  if (church) {
    unlay(st, "house");
    if (!propLive(st.church, true)) layChurch(run, S, st, el, P);
    else propSet(run, st.church, { snow: P.snow }, false);
  } else {
    unlay(st, "church");
    // by dusk the twig is behind the cross; before church there is none
    const twig = P.scene === "lamp" || (P.scene === "home" && !!st.diary.st.twig);
    if (!propLive(st.house, true)) layHouse(run, S, st, el, P);
    propSet(run, st.house, { twig, thin: twig, bundle: P.bundle, lit: P.lit, snow: P.snow, mode: P.mode }, false);
  }
}
// Where the house or church stands: its box, its card and a leg along it.
function siteOf(d) {
  const box = propLive(d, true) && firstBox(d);
  if (!box) return null;
  const c = box.card;
  return { box, c, flip: box.flip, L: { c, x0: c.l + 4, x1: c.r - 4, y: c.top - (c.cap ? 2 : 0) } };
}

// ---- the cast
const NOROOM = Object.freeze({ noroom: true });
const NAMES = { boy: { name: "boy" }, girl: { name: "girl" }, lad: { name: "lad" }, mother: { name: "mother" } };
// The sheet of a walker going d: the wind blows the way s (the way to
// church) all the while, so on the way back the ribbons stream behind.
const sheetOf = (P, kind, d, s) => `${kind}_${P.mode === "wind" ? (d === s ? "ahead" : "back") : P.mode}`;
// Two drops of sweat from the brow at (x, y) of the picture, on the figure
// itself: they go along with whoever walks.
function sweatOn(run, el, x, y) {
  for (const i of [0, 1]) {
    const p = document.createElement("div");
    p.dataset.look = "sweat";
    p.style.cssText = `position:absolute;left:${Math.round(x) + i * 2}px;top:${Math.round(y) + i * 2}px;width:3px;height:3px;border-radius:50%;background:#9ad0ff;opacity:0`;
    el.fl.appendChild(p);
    run.fx(p, [{ transform: "translateY(0px)", opacity: 0 }, { transform: "translateY(1px)", opacity: 1, offset: 0.2 }, { transform: "translateY(9px)", opacity: 0.9, offset: 0.6 }, { transform: "translateY(12px)", opacity: 0, offset: 0.75 }, { transform: "translateY(12px)", opacity: 0 }], { duration: 1700, delay: i * 800, iterations: Infinity });
  }
}
// A walker with its bundle: a child, or a grown-up (mother).
function bearer(X, kind) {
  const { C, S, run, look, P } = X, wet = P.mode === "rain";
  const sp = S[`${kind}_${P.mode === "wind" ? "ahead" : P.mode}`], tall = kind === "mother";
  // the head: px from the picture's middle and top
  const hx = wet && !tall ? 5 : -4, hy = tall ? 38 : (heightOf(P.mode) - 14) * 2 + 4;
  const a = C.actor(sp, NAMES[kind].name, {
    speed: P.speed, cycle: look.hurry ? 340 : 480,
    dress: (el) => {
      LOOKS.dress(run, el, { ...look, acc: null }, { glow: 90, sweat: false, mouth: [hx + 8, hy + 2] });
      if (look.sweat) sweatOn(run, el, sp.w / 2 + hx, hy - 2);
    },
  });
  a.kind = kind;
  return a;
}
// Someone without a bundle: at home (the indoor look: nothing for the
// weather, no hurry; the lamp is the light) or a child out of doors.
function person(X, name, sp, look) {
  const { C, S, run, P } = X;
  return C.actor(sp, name, {
    speed: look.indoor ? P.indoors : P.speed,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: [-13, -18], strips: { snow: S.boy_white }, glow: look.indoor ? 0 : 80, mouth: [6, 9] }),
  });
}
const fadeAt = (X, a, x, y, d, f, from, to, ms = 700) => {
  X.C.place(a, x, y, d);
  X.C.pose(a, f, d);
  return $(X.C.move(a.el, [{ ...X.C.at(a, x, y), opacity: from }, { ...X.C.at(a, x, y), opacity: to }], ms));
};
const STAND = 5;
const comeIn = (X, a, x, d, f = STAND) => fadeAt(X, a, x, X.L.y, d, f, 0, 1);
const goAway = (X, a, d = a.d, f = STAND) => fadeAt(X, a, a.x, a.y, d, f, 1, 0);
const holdAt = async (X, a, f, ms, d) => { X.C.pose(a, f, d); return $(X.C.wait(ms)); };
// A thing held: sp pinned on a, its art px grip in the hand at art px hand
// (both sheets with their outline).
function inHand(a, sp, look, hand, grip) {
  const el = wearFrame(a.el, sp, (hand[0] - grip[0]) * 2, (hand[1] - grip[1]) * 2, look);
  el.to = (h, g) => { el.style.left = `${(h[0] - g[0]) * 2}px`; el.style.top = `${(h[1] - g[1]) * 2}px`; };
  return el;
}
// The hands (art px): a child's out; a grown-up's reaching up, before the
// chest, out, and the two of the give frame (the upper, the lower).
const KID_OUT = [9, 7], REACH = [12, 3], HOLD = [11, 9], OUT = [14, 9], UPPER = [14, 7], LOWER = [14, 13];
// where the twig is held (its sheet has no outline)
const STEM = [-1, 13];
// px between a child and a grown-up whose hands meet on one stick
const HANDS_PX = 23;
// Children with their bundles over the cards to the church, in through the
// doorway one by one, out again one by one, and back the way they came.
async function toChurch(X) {
  const { C, S, P, st, run } = X, site = siteOf(st.church);
  if (!site) throw NOROOM;
  const flip = site.flip, s = flip ? -1 : 1, door = site.box.x + colX(flip, (DOORWAY[0] + DOORWAY[1]) / 2, CH_W);
  const n = innerWidth < 600 ? 2 : 3, kids = KINDS.slice(0, n).map((k) => bearer(X, k)), shut = P.mode === "rain" || P.mode === "snow", w = kids[0].w;
  // inside: wholly behind the far side of the doorway; the step before it
  const inside = door + s * (12 + w / 2), step = door - s * (18 + w / 2);
  const card = DECOR.forPass(run.owner).find((c) => c.el === site.c.el) || site.c;
  const legs = wayTo(DECOR.forPass(run.owner), card, s, inside, kids[0].h + 4, innerWidth, innerHeight), k = legs.length - 1;
  frontOf(X, site);
  // far enough apart that nobody runs up on the one stopping at the door
  const FOLD = 350, lag = (i) => i * Math.round(((w + 6) / P.speed) * 1000 + (shut ? FOLD : 0));
  // the ribbons turn with each leg of the way, and already on the hop to it
  const gust = (m, L) => { if (P.mode === "wind") C.swap(m.a, S[sheetOf(P, m.a.kind, legDir(L), s)]); return true; };
  const blow = (way) => ({ leg: gust, frame: (m) => { gust(m, way[m.g]); return 4; } });
  // at the door the umbrella is folded or the high bundle lowered, or up again
  const fold = async (a, on, d) => {
    if (!shut) return true;
    a.carry = on ? 7 : null;
    return holdAt(X, a, on ? 9 : STAND, FOLD, d);
  };
  await Promise.all(kids.map((a, i) => C.wait(lag(i)).then((ok) => ok && safe(async () => {
    await $(walkRoute(C, legs, { a, g: null }, k, step, blow(legs)));
    await fold(a, true, s);
    await $(C.walk(a, legs[k], inside));
    a.el.style.opacity = "0";
    a.in = true;
  }))));
  if (kids.some((a) => !a.in)) throw STOP;
  // inside; the priest waits at the door
  await $(C.wait(2400));
  const back = legs.slice().reverse().map((L) => ({ ...L, x0: L.x1, x1: L.x0 }));
  await Promise.all(kids.map((a, i) => C.wait(lag(i)).then((ok) => ok && safe(async () => {
    C.place(a, inside, legs[k].y, -s);
    a.el.style.opacity = "1";
    gust({ a }, back[0]);
    await $(C.walk(a, back[0], step));
    await fold(a, false, -s);
    await $(walkOff(C, back, { a, g: 0 }, blow(back)));
  }))));
  return true;
}
// At home, the dawn and the small hours: someone comes to the door, looks
// up at the waiting bundle and goes in again.
async function waiting(X) {
  const { P, S, st } = X, site = siteOf(st.house);
  if (!site) throw NOROOM;
  X.L = site.L;
  const flip = site.flip, d = flip ? -1 : 1, x = site.box.x + colX(flip, DOOR_AT);
  const a = person(X, P.who, P.who === "girl" ? S.girl_plain : S.mother, X.indoor);
  await comeIn(X, a, x, d);
  await holdAt(X, a, STAND, 900);
  await holdAt(X, a, 7, 2800);
  await holdAt(X, a, STAND, 900);
  return goAway(X, a, d);
}
// The afternoon: whatever of it is next (afternoon()).
async function home(X) {
  const { st } = X, site = siteOf(st.house), D = st.diary;
  if (!site) throw NOROOM;
  X.L = site.L;
  const H = { site, d: site.flip ? -1 : 1, at: (ax) => site.box.x + colX(site.flip, ax) }, beat = afternoon(D.st, D.looks);
  if (beat === "tuck") return tuck(X, H);
  if (beat === "visit") return visit(X, H);
  D.looks++;
  return lookIn(X, H, beat);
}
// A twig from the bundle goes behind the cross.
async function tuck(X, { d, at }) {
  const { C, S, st, run } = X, mum = person(X, "mother", S.mother, X.indoor);
  // out at the door, a twig from the bundle, in again
  await comeIn(X, mum, at(DOOR_AT), d);
  await $(C.walk(mum, X.L, at(LEAN_AT - 4)));
  await holdAt(X, mum, 4, 700, d);
  const sprig = inHand(mum, S.sprig, "twig", REACH, STEM);
  propSet(run, st.house, { thin: true }, false);
  await holdAt(X, mum, 4, 400, d);
  sprig.to(HOLD, STEM);
  mum.carry = 9;
  await holdAt(X, mum, 11, 600, d);
  await $(C.walk(mum, X.L, at(DOOR_AT)));
  await goAway(X, mum, -d, 11);
  // in the room, up behind the cross
  await comeIn(X, mum, at(STAND_AT), d, 11);
  await holdAt(X, mum, 11, 700);
  sprig.to(REACH, STEM);
  await holdAt(X, mum, 4, 600, d);
  sprig.remove();
  mum.carry = null;
  propSet(run, st.house, { twig: true }, false);
  diaryMark(st.diary, "twig");
  await holdAt(X, mum, 4, 600, d);
  await holdAt(X, mum, 7, 3200, d);
  return goAway(X, mum, d);
}
// The visit, short: a child comes to the door, the stick goes from its hand
// to the grandparent's and sweets come back.
async function visit(X, { site, d, at }) {
  const { C, S, st } = X, gran = person(X, "grandparent", S.grand, X.indoor), kid = person(X, "child", S.boy_plain, X.outdoor);
  const door = at(DOOR_AT) - d * HANDS_PX, start = d > 0 ? Math.max(site.c.l + 16, door - 70) : Math.min(site.c.r - 16, door + 70);
  const stick = inHand(kid, S.stick, "stick", KID_OUT, [3, 13]);
  kid.carry = 8;
  await Promise.all([comeIn(X, gran, at(DOOR_AT), -d), comeIn(X, kid, start, d, 6)]);
  diaryMark(st.diary, "visit");
  await $(C.walk(kid, X.L, door));
  // both hands on the stick, then only the grandparent's
  C.pose(kid, 6, d);
  await holdAt(X, gran, 6, 600, -d);
  stick.remove();
  const held = inHand(gran, S.stick, "stick", OUT, [3, 9]);
  await holdAt(X, kid, STAND, 300, d);
  // the stick up in one hand, the sweets out of the other
  held.to(UPPER, [3, 14]);
  const sweets = inHand(gran, S.sweets, "sweets", LOWER, [3, 4]);
  await holdAt(X, gran, 8, 400, -d);
  await holdAt(X, kid, 6, 400, d);
  sweets.remove();
  inHand(kid, S.sweets, "sweets", KID_OUT, [3, 4]);
  await holdAt(X, kid, 6, 500, d);
  held.to(OUT, [3, 9]);
  C.pose(gran, 6, -d);
  return Promise.all([goAway(X, gran, -d, 6), $(C.walk(kid, X.L, start)).then(() => goAway(X, kid, -d, 6))]);
}
// The rest of the afternoon: somebody of the house looks at the twig behind
// the cross: a grown-up who sets it straight, a child, or a grown-up who has
// first looked at the bundle by the door.
async function lookIn(X, { d, at }, turn) {
  const { C, S } = X, small = turn === "child", a = person(X, small ? "girl" : "mother", small ? S.girl_plain : S.mother, X.indoor);
  if (turn === "door") {
    await comeIn(X, a, at(DOOR_AT), d);
    await $(C.walk(a, X.L, at(LEAN_AT - 6)));
    await holdAt(X, a, 7, 2200, d);
    await $(C.walk(a, X.L, at(DOOR_AT)));
    await goAway(X, a, -d);
  }
  await comeIn(X, a, at(small ? STAND_AT + 1.5 : STAND_AT), d);
  await holdAt(X, a, STAND, 700, d);
  await holdAt(X, a, 7, small ? 5000 : 2400, d);
  if (turn === "straighten") {
    await holdAt(X, a, 4, 1300, d);
    await holdAt(X, a, 7, 2600, d);
  }
  await holdAt(X, a, STAND, 700, d);
  return goAway(X, a, d);
}
// Dusk and evening: the twig behind the cross in the lamp light.
async function lamp(X) {
  const { S, st } = X, site = siteOf(st.house);
  if (!site) throw NOROOM;
  X.L = site.L;
  const flip = site.flip, d = flip ? -1 : 1, mum = person(X, "mother", S.mother, X.indoor);
  await comeIn(X, mum, site.box.x + colX(flip, STAND_AT), d);
  await holdAt(X, mum, 7, 6000);
  await holdAt(X, mum, STAND, 3000);
  return goAway(X, mum, d);
}
const SCENES = { church: toChurch, waiting, home, lamp };
// No cards (or none that will do): along the bottom edge. In the morning
// the children with their bundles, at dawn one child with a bundle, in the
// small hours a grown-up with it, later a grown-up with a twig from it.
function stroll(X0) {
  const { run, P, S, side } = X0, ms = 11000 * (P.indoors / P.speed);
  return castPass(run, { side, legs: null }, async (C) => {
    const X = { ...X0, C, look: X0.outdoor };
    if (P.scene === "church" || P.cell === 1) {
      const list = (P.cell === 1 ? ["girl"] : KINDS.slice(0, innerWidth < 600 ? 2 : 3)).map((k) => bearer(X, k));
      await Promise.all(list.map((a, i) => C.wait(i * 1500).then((ok) => ok && C.stroll(a, side, ms))));
      return;
    }
    const early = P.scene === "waiting", a = early ? bearer(X, "mother") : person(X, "mother", S.mother, { ...X0.outdoor, acc: null });
    if (!early) {
      inHand(a, S.sprig, "twig", HOLD, STEM);
      a.carry = 9;
    }
    await C.stroll(a, side, ms);
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.ps || (run.ps = { side: -1 });
  st.diary = diaryOf(run, "psDate", { looks: 0 });
  const side = (st.side = -st.side);
  if (!(await run.settle(1500))) return;
  const P = plan(ctx);
  setup(run, S, st, P);
  const outdoor = LOOKS.of(ctx), indoor = LOOKS.of(ctx, { indoor: true }), air = [], clear = () => air.splice(0).forEach((el) => el.remove());
  const X0 = { run, S, P, st, side, outdoor, indoor, look: outdoor, air };
  const site = P.scene === "church" ? st.church : st.house;
  if (!propLive(site, true) || !DECOR.forPass(run.owner).length) await stroll(X0);
  else {
    // calm again just before the pass: a dialog opened in the pause holds it
    if (!(await run.sleep(700)) || !(await run.settle(1500))) return;
    let noroom = false;
    try {
      await castPass(run, { side, legs: [], stand: STAND, jump: 4, halt: clear }, async (C) => {
        try { await SCENES[P.scene]({ ...X0, C }); } catch (e) { if (e === NOROOM) noroom = true; else throw e; }
      });
    } finally { clear(); }
    if (noroom) await stroll(X0);
  }
  await run.sleep(1500);
}

defineSeason({
  id: "palmsonntag-de",
  name: "Palmsonntag",
  since: "0.3.4",
  aka: ["Palmbuschen", "Palmbesen"],
  cultures: ["germany"],
  date: DATE.westernEaster(-7),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child carrying the palm bundle", select: '[data-sf-actor="boy"]' },
    decor: { name: "the church", id: "ps-church", min: 1 },
  },
  internals: { ART, PS_PAL, CHURCH, DOORWAY, PRIEST, PRIEST_AT, CROSS, CROSS_AT, TWIG, TWIG_AT, SPRIG, STICK, LEAN, LEAN_OF, THIN, BEAR_W, BEAR_H, SNOW_H, WET_W, WET_H, LIFT, SCENE, LOOK_TURNS, MODES, KINDS, HANDS_PX, bundle, bear, bearTall, child, plan, afternoon, modeOf, flipFor, wayTo, sheetOf },
});
} // end of the show's own code
}

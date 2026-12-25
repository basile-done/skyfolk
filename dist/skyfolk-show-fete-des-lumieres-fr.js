// Skyfolk 0.3.3, show file "fete-des-lumieres-fr": built from src/seasons/fete-des-lumieres-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "fete-des-lumieres-fr";
export const helpers = ["diary","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, blank, blankCost, cardLeg, castPass, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, firstBox, follow, fr, frameHtml, grid, groupPass, inkCost, lazyArt, legDir, legOnCard, line, onCardEl, onLeg, out, ownCard, pen, perches, pickCard, propLive, puff, px, quietX, route, routeToCard, routeVia, safe, setFrame, smallHours, snowTop, steadyGlowHtml, stretchLeg, tint, upperCards, windOf } = K;
{ // the show's own code
// fete-des-lumieres-fr: Le 8 décembre, Lyon (lead: 7 Dec the candles are brought home and the glasses lined up unlit; day, 8 Dec at dusk and night: small candles in glasses lit along the window ledges, window after window, and a family strolling and looking up)
//
// Stretches of street stand on the card tops: house fronts side by side, or
// single houses across the dashboard where no card has room for a row, each
// with a street door and, above it, a tall window with a stone ledge. Three
// lumignons (a short fluted candle in a thick glass, clear or coloured) stand
// on each ledge. The card keeps what the date has seen (the bag brought home,
// the glasses set out, how many windows are lit), so a street already lit
// comes back lit in the next window of the show. The founding story is a
// clearing sky, so rain and storm keep the glasses behind the panes and the
// street empty; once the sky has cleared and the cards are still wet, one
// candle comes out first and the rest follow, once for each clearing. Nothing
// flickers: a light comes up or dies away over two seconds, also when the
// weather changes.

// ---- art
const LY_PAL = {
  ...PAL,
  // the three house fronts (wall, its shade), the cornice, the stone, the frames
  A: "#8b6a4c", B: "#6c513c", C: "#8a5a5c", D: "#6b4448", E: "#646b80", G: "#4b5166",
  Z: "#3b3f4e", z: "#565b6c", T: "#c2b59c", t: "#8d826d", F: "#d9d2c2",
  P: "#1b2138", Q: "#2d3859", W: "#6e4a32", h: "#86603c",
  // the doors and shutters of the three houses
  U: "#2f5548", Y: "#34486e", q: "#6e3428",
  // glass walls: clear, red, green, blue, amber
  1: "#c3dcea", 2: "#d2443c", 3: "#3f9e5c", 4: "#4c7cd2", 5: "#dc8f2a",
  // their insides unlit, then lit: always darker than the flame
  0: "#56657c", 6: "#5e2630", 7: "#255440", 8: "#2a3f72", 9: "#664218",
  V: "#775530", M: "#a42824", N: "#1e7443", J: "#2852b0", L: "#96500e",
  // the candle: its lit side and top, the grooves; the flame, its heart
  K: "#f6ecd0", c: "#cfb88a", f: "#ffd04a", I: "#fffbe0", i: "#ffb03a",
  // a mouth, a sleeve's fold; the reflections and the rain on a pane
  p: "#b8705e", x: "#2c4f8e", m: "#8e9fc4", j: "#a9c8f2",
};

// ---- the lumignon (7 × 8): a thick glass, a low fluted candle in it
const GLASS_COLOURS = [["1", "0", "V"], ["2", "6", "M"], ["3", "7", "N"], ["4", "8", "J"], ["5", "9", "L"]];
const G_EMPTY = 0, G_UNLIT = 1, G_LIT = 2; // the three pictures of each colour
function glassRows(colour, kind) {
  const [wall, dim, glow] = GLASS_COLOURS[colour], g = grid(7, 8), [P, H, V] = pen(g);
  for (let y = 0; y <= 6; y++) H(1, 5, y, kind === G_LIT ? glow : dim);
  V(0, 0, 6, wall); V(6, 0, 6, wall);
  H(1, 5, 7, wall); P(0, 6, wall); P(6, 6, wall);
  P(0, 2, "n"); P(0, 3, "n");
  if (kind === G_EMPTY) return out(g);
  // the candle: its round top, and the ridges and grooves of its side
  H(2, 4, 4, "K");
  for (let y = 5; y <= 6; y++) for (let x = 1; x <= 5; x++) P(x, y, x % 2 ? "K" : "c");
  // the wick, or the flame: a drop, its foot the widest
  if (kind === G_UNLIT) P(3, 3, "k");
  else { P(3, 0, "f"); P(3, 1, "f"); H(2, 4, 2, "f"); P(3, 2, "I"); H(2, 4, 3, "i"); P(3, 3, "I"); }
  return out(g);
}
const GLASSES = GLASS_COLOURS.flatMap((_, c) => [G_EMPTY, G_UNLIT, G_LIT].map((k) => glassRows(c, k)));
const glassFrame = (c, kind) => c * 3 + kind;

// ---- a house front (33 × 29): the window and its ledge over a street door.
// No taller: with its outline it stays under the top edge of a tile above
// it, so it finds a place beside the words of one.
const WALLS = [["A", "B", "U"], ["C", "D", "Y"], ["E", "G", "q"]]; // wall, shade, door and shutters
const DOOR_X = [4, 22, 4]; // where each house's door is (art columns; 7 wide)
const FACES = { dark: 0, warm: 1, open: 2 };
// the window's bars: a narrow light each side, a wide one between, so that a
// glass stands in each and a face fits in the middle
const BARS = [9, 19];
function bars(H, V, x, y, w, h, ch) {
  for (const b of BARS) V(x + b, y, y + h - 1, ch);
  H(x, x + BARS[0], y + 4, ch); H(x + BARS[1], x + w - 1, y + 4, ch);
}
function houseRows(tint, face, snow) {
  const [wall, shade, wood] = WALLS[tint], g = grid(33, 29), [P, H, V] = pen(g);
  for (let y = 0; y <= 27; y++) H(0, 32, y, wall);
  V(0, 1, 27, shade); V(32, 1, 27, shade);
  H(0, 32, 0, snow ? "n" : "z");
  // the window: its surround, the opening
  V(1, 1, 14, "T"); V(31, 1, 14, "T");
  for (let y = 1; y <= 14; y++) H(2, 30, y, face === FACES.dark ? "P" : "W");
  if (face === FACES.open) {
    H(2, 30, 1, "Z");
    // the two casements swung in, seen at an angle
    for (const x of [2, 29]) for (let y = 1; y <= 14; y++) H(x, x + 1, y, y % 5 ? "F" : "t");
  } else {
    if (face === FACES.warm) for (let y = 1; y <= 7; y++) H(2, 30, y, "h");
    else for (const [x, y] of [[5, 4], [6, 3], [15, 7], [16, 6], [17, 5], [18, 4], [25, 4], [26, 3]]) P(x, y, "Q");
    V(2, 1, 14, "F"); V(30, 1, 14, "F"); H(2, 30, 1, "F");
    bars(H, V, 2, 1, 29, 14, "F");
  }
  // the ledge
  H(0, 32, 15, "T"); H(0, 32, 16, "t"); H(1, 31, 17, shade);
  // the street: the door under its stone arch, a window with its shutters closed
  const d = DOOR_X[tint], s = d < 12 ? 17 : 6;
  for (let y = 19; y <= 27; y++) { P(d - 1, y, "T"); P(d + 7, y, "T"); H(d, d + 6, y, wood); }
  H(d, d + 6, 18, "T");
  H(d + 1, d + 5, 20, "P"); V(d + 3, 21, 27, "Z"); P(d + 5, 24, "y");
  for (let y = 19; y <= 25; y++) H(s, s + 8, y, y % 2 ? "Z" : wood);
  V(s + 4, 19, 25, "Z"); H(s - 1, s + 9, 26, "T");
  // the pavement
  H(0, 32, 28, snow ? "n" : "z");
  return out(g);
}
const HOUSES = WALLS.flatMap((_, t) => [0, 1, 2].flatMap((face) => [houseRows(t, face, false), houseRows(t, face, true)]));
const houseFrame = (tint, face, snow) => tint * 6 + face * 2 + (snow ? 1 : 0);
// the street door standing open, the light of the hall behind it (7 × 9)
const DOOR = [[".WWWWW.", ...Array(8).fill("WhhhhhW")]];

// ---- the pane over glasses that stand behind it (29 × 14): 0 dry, 1 rained on
function paneRows(rain) {
  const g = grid(29, 14), [P, H, V] = pen(g);
  bars(H, V, 0, 0, 29, 14, "F");
  V(0, 0, 13, "F"); V(28, 0, 13, "F"); H(0, 28, 0, "F"); H(0, 28, 13, "F");
  for (const [x, y] of [[2, 3], [3, 2], [24, 3], [25, 2]]) P(x, y, "m");
  if (rain) for (const [x, y] of [[5, 1], [8, 6], [11, 9], [17, 3], [21, 2], [26, 6], [18, 11], [10, 2], [2, 11], [20, 9], [27, 10]]) V(x, y, y + 1, "j");
  return out(g);
}
const PANE = [paneRows(false), paneRows(true)];
const SILL_SNOW = [["...nnnnnn.....nnnnnnn....nnnn..", "nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn"]];

// ---- the resident at the window (29 × 14, the opening's own grid): head
// and shoulders, and over the glasses what the hands do
const SLOT_X = [1, 11, 21]; // the three glasses, in the opening's columns
const BUST_X = [14, 23, 14]; // where the resident stands for each: never behind that glass
// stand, aside: behind a ledge with no glass there yet. over: the face alone,
// above the rims of the glasses in front of it, looking ahead or to a side.
const R_FRAME = { stand: 0, aside: 1, over: 2, left: 3, right: 4, overAside: 5 };
function residentRows(cx, over, gaze = 0) {
  const g = grid(29, 14), [P, H] = pen(g), eyes = over ? 2 : 3;
  H(cx - 2, cx + 2, 0, "a");
  if (!over) H(cx - 3, cx + 3, 1, "a");
  for (let y = over ? 1 : 2; y <= (over ? 3 : 4); y++) { H(cx - 3, cx + 3, y, "s"); P(cx - 3, y, "a"); P(cx + 3, y, "a"); }
  P(cx - 1 + gaze, eyes, "k"); P(cx + 1 + gaze, eyes, "k");
  if (over) { P(cx + gaze, 3, "p"); H(cx - 2, cx + 2, 4, "s"); return out(g); }
  H(cx - 2, cx + 2, 5, "s"); P(cx, 5, "p");
  H(cx - 1, cx + 1, 6, "s");
  H(cx - 2, cx + 2, 7, "y");
  H(cx - 3, cx + 3, 8, "u");
  for (let y = 9; y <= 13; y++) H(cx - 4, cx + 4, y, "u");
  return out(g);
}
const RESIDENT = [residentRows(14), residentRows(23), residentRows(14, true), residentRows(14, true, -1), residentRows(14, true, 1), residentRows(23, true)];
// the resident at glass j (none: in the middle), the face over whatever
// glass stands before it
function bustFor(glass, j = 0) {
  const aside = BUST_X[j] !== 14;
  return glass[aside ? 2 : 1] ? (aside ? R_FRAME.overAside : R_FRAME.over) : aside ? R_FRAME.aside : R_FRAME.stand;
}
// Hands, per glass: hold it, put the candle in, touch the taper to it, wipe
// it (two steps); then cup it, shield it while the taper lights it, brush (two).
// No flame is drawn in any of them: the hands change at a stroke, a light
// never does (the candle's own comes up under the taper).
const H_FRAME = { hold: 0, put: 3, taper: 6, wipe: 9, cup: 15, shield: 16, brush: 17 };
function handRows(kind, j, step) {
  const g = grid(29, 14), [P, H, V] = pen(g);
  const sleeve = (x0, y0, x1, y1) => { line(g, x0, y0 + 1, x1, y1 + 1, "x"); line(g, x0, y0, x1, y1, "u"); };
  if (kind === "brush") {
    const x = step ? 20 : 8;
    sleeve(step ? 18 : 10, 9, x, 11);
    H(x - 1, x + 1, 11, "s"); H(x - 2, x + 2, 12, "l"); for (let i = -2; i <= 2; i += 2) P(x + i, 13, "l");
    return out(g);
  }
  const x = SLOT_X[j], c = x + 3, d = j === 2 ? -1 : 1; // d: the side the arm comes from
  const sx = BUST_X[j] - d * 4;
  if (kind === "cup" || kind === "shield") {
    // a palm each side, curved round the glass, the fingers over its rim
    for (const e of kind === "cup" ? [-1, 1] : [-1]) {
      V(c + e * 5, 6, 10, "s"); V(c + e * 4, 5, 9, "s"); P(c + e * 3, 5, "s"); P(c + e * 5, 7, "p"); P(c + e * 5, 9, "p");
      V(c + e * 5, 11, 13, "u"); V(c + e * 6, 10, 13, "u");
    }
    if (kind === "cup") return out(g);
  }
  if (kind === "hold" || kind === "wipe") {
    const y = kind === "wipe" ? 8 + step * 2 : 9, e = c + d * 3;
    sleeve(sx, 9, e + d * 3, y + 1);
    for (const v of [y, y + 1]) H(Math.min(e, e + d * 2), Math.max(e, e + d * 2), v, "s");
    if (kind === "wipe") for (const v of [y - 1, y, y + 1]) H(Math.min(e - d * 2, e), Math.max(e - d * 2, e), v, v === y ? "F" : "n");
    else { P(e - d, y, "s"); P(e + d, y + 1, "p"); }
    return out(g);
  }
  // from above: the candle, or the taper held to the wick
  sleeve(sx, 9, c + d * 5, 4);
  H(Math.min(c + d * 4, c + d * 5), Math.max(c + d * 4, c + d * 5), 3, "s"); H(Math.min(c + d * 4, c + d * 5), Math.max(c + d * 4, c + d * 5), 4, "s");
  if (kind === "put") {
    H(c - 2, c + 2, 3, "K"); for (let i = -2; i <= 2; i++) P(c + i, 4, i % 2 ? "c" : "K");
    P(c, 2, "k"); P(c + d * 3, 4, "s"); P(c + d * 3, 3, "s");
  } else { line(g, c + d * 4, 4, c + d, 7, "F"); P(c + d, 7, "k"); }
  return out(g);
}
const HANDS = [
  ...["hold", "put", "taper"].flatMap((k) => [0, 1, 2].map((j) => handRows(k, j))),
  ...[0, 1, 2].flatMap((j) => [handRows("wipe", j, 0), handRows("wipe", j, 1)]),
  handRows("cup", 1), handRows("shield", 1), handRows("brush", 0, 0), handRows("brush", 0, 1),
];

// ---- the people in the street, facing right: nearer than the houses, their
// heads at the ledges, so the windows are above them
// Frames: walk 0-3, jump 4, slip 5, stand 6, head raised 7, pointing up 8,
// from behind 9. H hat or hair, R coat, X its shade, S scarf, J legs.
const LEG = [[-2, 2], [-1, 1], [0, 0], [-1, 1]];
const HEADS = {
  // level, raised (the face turned up, the hat or hair hanging back), from behind
  short: [["..HHHHH...", ".HHHHHHHH.", ".asssks...", ".assssss..", "..sssss..."], ["..HHss.s..", ".HHsskss..", "HHassssss.", ".Hassss...", "...sss...."], ["..HHHHH...", ".HHHHHHH..", ".aaaaaaa..", ".aaaaaaa..", "..sssss..."]],
  long: [["..HHHHH...", ".HHHHHHH..", "HHHssks...", "HHHssssss.", "HHHssss..."], ["..HHss.s..", ".HHsskss..", "HHHssssss.", "HHHssss...", "HHHsss...."], ["..HHHHH...", ".HHHHHHH..", ".HHHHHHH..", ".HHHHHHH..", ".HHHHHHH.."]],
  kid: [["...HH.....", ".HHHHHH...", ".assks....", ".asssss..."], ["..HHs.s...", ".HHskss...", "HHsssss...", ".asss....."], ["...HH.....", ".HHHHHH...", ".aaaaaa...", ".aaaaaa..."]],
};
function walkerRows(o) {
  const kid = !!o.kid, W = 14, g = grid(W, kid ? 11 : 15), [P, H, V] = pen(g);
  const back = kid ? 6 : 7, top = kid ? 4 : 5, hem = top + (kid ? 3 : o.long ? 6 : 5), foot = kid ? 10 : 14;
  H(2, back - 1, top, "S"); if (!o.back) P(1, top + 1, "S");
  for (let y = top + 1; y <= hem; y++) H(2, back, y, "R");
  V(2, top + 1, hem, "X");
  if (o.long) { H(1, back + 1, hem, "R"); P(1, hem, "X"); }
  HEADS[kid ? "kid" : o.long ? "long" : "short"][o.back ? 2 : o.up ? 1 : 0].forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== ".") P(x, y, ch); }));
  // the near arm: hanging, raised to point, or holding the bag
  if (o.point) { line(g, 5, top + 2, 8, top - 1, "X"); P(9, top - 2, "s"); P(10, top - 3, "s"); P(10, top - 2, "s"); }
  else if (o.bag) {
    if (!o.back) { line(g, 5, top + 2, 8, top + 3, "X"); P(9, top + 3, "s"); }
    for (let y = top + 3; y <= top + 7; y++) H(9, 13, y, "l");
    V(9, top + 4, top + 7, "b"); P(9, top + 3, "s");
    for (const x of [10, 12]) { P(x, top + 2, "K"); P(x, top + 1, "c"); }
  } else if (o.slip) { line(g, 5, top + 2, 10, top + 1, "X"); P(11, top + 1, "s"); line(g, 3, top + 2, 0, top + 1, "X"); }
  else if (!o.back) { V(5, top + 2, top + (kid ? 2 : 4), "X"); P(5, top + (kid ? 3 : 5), "s"); }
  const [a, b] = o.legs || [0, 0], n = foot - hem - 1;
  for (let y = hem + 1; y < foot; y++) {
    const t = (y - hem) / Math.max(1, n), A = Math.round(a * t), B = Math.round(b * t), q = kid ? 4 : 5;
    H(2 + A, 3 + A, y, "J"); H(q + B, q + 1 + B, y, "J");
  }
  const q = kid ? 4 : 5;
  H(2 + a, 4 + a, foot, "k"); H(q + b, q + 2 + b, foot, "k");
  return out(g);
}
const walkerFrames = (o) => [...LEG.map((legs) => walkerRows({ ...o, legs })), walkerRows({ ...o, legs: [-1, 1] }), walkerRows({ ...o, legs: [-2, 3], slip: 1 }),
  walkerRows(o), walkerRows({ ...o, up: 1 }), walkerRows({ ...o, up: 1, point: 1 }), walkerRows({ ...o, back: 1 })];
const W_FRAME = { jump: 4, slip: 5, stand: 6, up: 7, point: 8, back: 9 };
const MOTHER = walkerFrames({ long: 1 }), FATHER = walkerFrames({}), CHILD = walkerFrames({ kid: 1 });
const WALKERS = {
  mother: [MOTHER, { H: "#6b3a22", R: "#b8483c", X: "#8c332c", S: "#e8c75a", J: "#46405a" }],
  father: [FATHER, { H: "#2f3a52", R: "#3f6a62", X: "#2e4e48", S: "#c8564a", J: "#4a4038" }],
  child: [CHILD, { H: "#d0503c", R: "#d9992e", X: "#ab7420", S: "#3d6aa8", J: "#3a4668" }],
  // the next family that passes
  mother2: [MOTHER, { H: "#c79a4e", R: "#4f6fa8", X: "#3b5482", S: "#e6e0d2", J: "#3c3a44" }],
  father2: [FATHER, { H: "#5a3d2c", R: "#8a5a3a", X: "#6b442b", S: "#7fa884", J: "#363c50" }],
  child2: [CHILD, { H: "#3d8a78", R: "#a8506e", X: "#823c54", S: "#ecc85a", J: "#46405a" }],
  carrier: [walkerFrames({ long: 1, bag: 1 }), { H: "#4a3226", R: "#5a4a86", X: "#433668", S: "#d9d2c2", J: "#4a4650" }],
  passer: [walkerFrames({}), { H: "#3a3a44", R: "#6a5a48", X: "#4e4234", S: "#7f9ac0", J: "#33384a" }],
};

const art = (frames, o) => ({ frames, pal: LY_PAL, ...o });
const ART = {
  house: art(HOUSES), door: art(DOOR, { ring: false }), glass: art(GLASSES), pane: art(PANE, { ring: false }), sillSnow: art(SILL_SNOW, { ring: false }),
  hands: art(HANDS, { ring: false }), resident: art(RESIDENT, { ring: false }),
  ...Object.fromEntries(Object.entries(WALKERS).flatMap(([k, [frames, pal]]) => [
    [k, { frames, pal: { ...LY_PAL, ...pal } }],
    [`${k}Snow`, art(snowTop(frames, { rel: true }), { ring: false })],
  ])),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// scene: ready (the lead-up), waiting (the small hours of the 8th: the
// glasses stand unlit), lighting (dusk), evening (night), none (the phases
// of the 8th in which the show is not due).
function sceneOf(ctx) {
  if (ctx.part === "lead") return "ready";
  if (smallHours(ctx)) return "waiting";
  return ctx.phase === "dusk" ? "lighting" : ctx.phase === "night" ? "evening" : "none";
}
const CLEAR_SKY = ["clear", "partly", "cloudy"]; // no rain, no snow, no fog: the sky can have cleared
// seen: what the date has seen: home (the bag), set (the glasses set out),
// lit (how many windows, in the order they are lit), cleared (this clearing)
function plan(ctx, seen = {}) {
  const scene = sceneOf(ctx), f = ctx.family, inside = f === "rain" || WILD(f);
  const lit = scene === "evening" || (scene === "lighting" && !inside);
  return {
    scene, inside, lit,
    // dry again, the cards still wet: the sky has just cleared
    clearing: lit && CLEAR_SKY.includes(f) && (ctx.wet || 0) > 0 && !seen.cleared,
    wind: !inside && windOf(ctx) >= 2 && lit,
    snow: f === "snow",
    fog: f === "fog",
    // who is out in the street: the neighbour with the bag, the late passer, the family
    street: scene === "ready" && !seen.home ? "carrier" : inside ? null
      : scene === "ready" || scene === "waiting" ? "passer" : scene === "evening" ? "family" : null,
  };
}
// What a window shows after a change of the sky: the glasses taken in or put
// out, the lights kept where candles still burn, else out.
function afterChange(u, P) {
  return {
    ...u, inside: P.inside || P.clearing, open: false, res: null, hands: null, sill: u.sill && P.snow && !P.inside,
    glass: u.glass.map((s) => (s === 2 && !P.lit ? 1 : s)),
  };
}

// ---- the street: house fronts on the cards
const UNIT = 68, BOX_H = 62, SINK = 2, LIGHT_MS = 2200; // a light takes 2 s at least to come or go
const STREET_MAX = 5;
const unitsFor = (w) => Math.max(1, Math.min(STREET_MAX, Math.floor((w - 14) / UNIT)));
const streetW = (n) => n * UNIT + 2;
// the colour of each glass, window by window: clear and coloured mixed
const colourOf = (row, k, j) => [0, 1, 0, 4, 0, 2, 3, 0, 1, 0, 4, 2][(row * 5 + k * 3 + j) % 12];
const PX = (n) => (n + 1) * 2; // an art column or row of a house front in its box, px
const OPEN = [PX(2), PX(1)]; // the window opening's corner
const gx = (j) => PX(SLOT_X[j] + 2) - 2;
const gy = (inside) => PX(7 - (inside ? 1 : 0)) - 2;
// The glowing glass before a warm light on the wall; in fog a soft round
// disc, tinted by its glass, which itself is not seen any more (FOG_GLASS).
const FOG_GLASS = { unlit: 0.7, lit: 0 };
function litHtml(S, P, c) {
  const sp = S.glass, x = sp.w / 2, y = sp.h / 2, tint = LY_PAL[GLASS_COLOURS[c][0]];
  const disc = () => steadyGlowHtml(60, x, y, { bg: "radial-gradient(circle,rgba(255,214,130,.4) 0 25%,rgba(255,190,100,0) 68%)" })
    + steadyGlowHtml(28, x, y, { bg: `radial-gradient(circle,#fff6d8 0 10%,#ffe2a0 30%,${tint}a8 50%,${tint}00 71%)` });
  return `<div class="ly-l" style="position:absolute;inset:0">${P.fog ? disc() : steadyGlowHtml(46, x, y - 2) + frameHtml(sp, glassFrame(c, G_LIT), 0, 0)}</div>`;
}
// s: 0 none, 1 with its candle, 2 lit, 3 still empty
function glassHtml(S, P, u, j) {
  const s = u.glass[j], c = u.colours[j];
  return `<div class="ly-g" data-g="${j}" data-s="${s}" style="position:absolute;z-index:2;left:${gx(j)}px;top:${gy(u.inside)}px;width:${S.glass.w}px;height:${S.glass.h}px">`
    + `${frameHtml(S.glass, glassFrame(c, s === 3 ? G_EMPTY : G_UNLIT), 0, 0, { cls: "ly-b", style: P.fog ? `opacity:${s === 2 ? FOG_GLASS.lit : FOG_GLASS.unlit}` : "" })}${s === 2 ? litHtml(S, P, c) : ""}</div>`;
}
const at = (sp, f, x, y, z, cls, style = "") => frameHtml(sp, f, x, y, { cls, style: `z-index:${z};${style}` });
const resZ = (f) => (f >= R_FRAME.over ? 3 : 1); // a face over the rims is before the lights, never washed out by them
const faceOf = (u) => (u.open ? FACES.open : u.inside && u.glass.includes(2) ? FACES.warm : FACES.dark);
function unitHtml(S, P, u, k) {
  let h = at(S.house, houseFrame(u.tint, faceOf(u), P.snow), 0, 0, 0, "ly-h");
  if (u.res != null) h += at(S.resident, u.res, ...OPEN, resZ(u.res), "ly-r");
  u.glass.forEach((s, j) => { if (s) h += glassHtml(S, P, u, j); });
  if (u.hands != null) h += at(S.hands, u.hands, ...OPEN, 3, "ly-c");
  if (u.inside) h += at(S.pane, P.inside ? 1 : 0, ...OPEN, 4, "ly-p", "background:rgba(150,180,225,.14)");
  if (u.sill) h += at(S.sillSnow, 0, PX(1), PX(13), 5, "ly-s");
  return `<div class="ly-u" data-u="${k}" style="position:absolute;isolation:isolate;left:${k * UNIT}px;top:0;width:${S.house.w}px;height:${S.house.h}px">${h}</div>`;
}
const boxOf = (row) => (propLive(row.d) ? firstBox(row.d) : null);
const unitEl = (w) => { const b = boxOf(w.row); return b && b.el.querySelector(`[data-u="${w.k}"]`); };
const goneAfter = (el, an) => { const off = () => el.remove(); an.finished.then(off, off); };

// ---- one window of the street: its changes, on view and kept for redraws
// w: { row, k, u }. Each changes the unit's state and then what is on view.
// The window as it was fades out over the window as it is now (ms): what is
// the same in both, a burning light too, does not change on the way.
function turnInto(X, w, now, ms) {
  Object.assign(w.u, now);
  const el = unitEl(w);
  if (!el) return;
  el.insertAdjacentHTML("beforebegin", unitHtml(X.S, w.row.P, w.u, w.k));
  delete el.dataset.u;
  el.classList.add("ly-old");
  goneAfter(el, X.run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: "ease-in-out", fill: "forwards" }));
}
const SHUT_MS = 700;
const comeToWindow = async (X, w) => { turnInto(X, w, { open: !w.u.inside, res: bustFor(w.u.glass) }, SHUT_MS); await z(X, SHUT_MS); };
const leaveWindow = async (X, w) => { turnInto(X, w, { open: false, res: null, hands: null }, SHUT_MS); await z(X, SHUT_MS); };
// the resident's pose at the window, and what the hands do (null: nothing)
function pose(X, w, res, hands = null) {
  const had = w.u.hands, el = unitEl(w);
  w.u.res = res;
  w.u.hands = hands;
  if (!el) return;
  const r = el.querySelector(".ly-r");
  setFrame(r, X.S.resident, res);
  if (r) r.style.zIndex = resZ(res);
  const c = el.querySelector(".ly-c");
  if (hands == null) { if (c) c.remove(); } else if (had != null && c) setFrame(c, X.S.hands, hands);
  else el.insertAdjacentHTML("beforeend", at(X.S.hands, hands, ...OPEN, 3, "ly-c"));
}
const glassEl = (w, j) => { const el = unitEl(w); return el && el.querySelector(`[data-g="${j}"]`); };
// a glass set down (it comes down the last few px) on the ledge, empty
function setGlass(X, w, j) {
  if (w.u.glass[j]) return;
  w.u.glass[j] = 3;
  const el = unitEl(w);
  if (!el) return;
  el.insertAdjacentHTML("beforeend", glassHtml(X.S, w.row.P, w.u, j));
  X.run.fx(el.lastElementChild, [{ transform: "translateY(-4px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 350, easing: "ease-in" });
}
// the candle in its glass (on: false, out of it: 3 is a glass with none)
function setCandle(X, w, j, on = true) {
  if (w.u.glass[j] !== (on ? 3 : 1)) return;
  w.u.glass[j] = on ? 1 : 3;
  const g = glassEl(w, j);
  if (!g) return;
  g.dataset.s = w.u.glass[j];
  setFrame(g.querySelector(".ly-b"), X.S.glass, glassFrame(w.u.colours[j], on ? G_UNLIT : G_EMPTY));
}
// in fog the glass itself is not seen while it burns
function fogGlass(X, w, g, from, to) {
  if (!w.row.P.fog) return;
  const b = g.querySelector(".ly-b");
  b.style.opacity = to;
  X.run.fx(b, [{ opacity: from }, { opacity: to }], { duration: LIGHT_MS, easing: "ease-in-out" });
}
function lightGlass(X, w, j) {
  if (w.u.glass[j] === 2) return;
  w.u.glass[j] = 2;
  // the windows lit so far, in their order: the date keeps the most
  const n = X.windows.findIndex((v) => v.u.glass.some((s) => s !== 2)), lit = n < 0 ? X.windows.length : n;
  if (lit > (X.D.st.lit || 0)) diaryMark(X.D, "lit", lit);
  const g = glassEl(w, j);
  if (!g) return;
  g.dataset.s = 2;
  g.insertAdjacentHTML("beforeend", litHtml(X.S, w.row.P, w.u.colours[j]));
  X.run.fx(g.lastElementChild, [{ opacity: 0 }, { opacity: 1 }], { duration: LIGHT_MS, easing: "ease-in-out" });
  fogGlass(X, w, g, FOG_GLASS.unlit, FOG_GLASS.lit);
  if (w.u.inside) setFrame(unitEl(w).querySelector(".ly-h"), X.S.house, houseFrame(w.u.tint, faceOf(w.u), w.row.P.snow));
}
// a flame dies down → false when that glass has none
async function dieDown(X, w, j) {
  const g = glassEl(w, j), l = g && g.querySelector(".ly-l");
  if (!l || w.u.glass[j] !== 2) return false;
  w.u.glass[j] = 1;
  g.dataset.s = 1;
  goneAfter(l, X.run.fx(l, [{ opacity: 1 }, { opacity: 0 }], { duration: LIGHT_MS, easing: "ease-in-out", fill: "forwards" }));
  fogGlass(X, w, g, FOG_GLASS.lit, FOG_GLASS.unlit);
  await z(X, LIGHT_MS + 200);
  return true;
}

// ---- the scenes
const z = (X, ms) => $(X.run.sleep(ms));
// The resident at one window: (the ledge brushed in snow,) each glass set
// down, its candle put in and, to light, touched with the taper. from, to:
// which glasses. The resident stays at the window.
async function atWindow(X, w, light, from = 0, to = 3) {
  if (w.u.res == null) await comeToWindow(X, w);
  await z(X, 300);
  if (w.u.sill) {
    for (let i = 0; i < 4; i++) {
      pose(X, w, bustFor(w.u.glass), H_FRAME.brush + (i % 2));
      const b = boxOf(w.row);
      if (b) puff(X.run, b.x + w.k * UNIT + (i % 2 ? 48 : 22), b.y + PX(14), { n: 5, spread: 12, colour: "#eef3fb", ms: 600 });
      await z(X, 420);
    }
    w.u.sill = false;
    const el = unitEl(w), s = el && el.querySelector(".ly-s");
    if (s) goneAfter(s, X.run.fx(s, [{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: "forwards" }));
  }
  let last = false;
  for (let j = from; j < to; j++) {
    const s = w.u.glass[j];
    if (s === 2 || (!light && s === 1)) continue;
    if (!s) {
      pose(X, w, bustFor(w.u.glass, j), H_FRAME.hold + j);
      setGlass(X, w, j);
      await z(X, 600);
    }
    if (s !== 1) {
      pose(X, w, bustFor(w.u.glass, j), H_FRAME.put + j);
      await z(X, 450);
      setCandle(X, w, j);
      await z(X, 100);
    }
    if (light) {
      pose(X, w, bustFor(w.u.glass, j), H_FRAME.taper + j);
      await z(X, 450);
      lightGlass(X, w, j);
      last = true;
      await z(X, 800);
    }
  }
  pose(X, w, bustFor(w.u.glass));
  await z(X, last ? LIGHT_MS - 700 : 400); // the last light is up before anything else changes
}
// someone looks out over the glasses, one way along the street and the other
async function lookOut(X, w, ms) {
  await comeToWindow(X, w);
  await z(X, ms * 0.2);
  for (const f of [R_FRAME.left, R_FRAME.right]) { pose(X, w, f); await z(X, ms * 0.3); }
  pose(X, w, bustFor(w.u.glass));
  await z(X, ms * 0.2);
  await leaveWindow(X, w);
}
// everything stands ready: someone wipes a glass or two
async function wipe(X, w) {
  await comeToWindow(X, w);
  for (const j of [0, 1]) {
    for (let i = 0; i < 4; i++) { pose(X, w, bustFor(w.u.glass, j), H_FRAME.wipe + j * 2 + (i % 2)); await z(X, 380); }
  }
  pose(X, w, R_FRAME.right);
  await z(X, 1500);
  await leaveWindow(X, w);
}
// a candle has burned down: a new one in its glass, and lit
async function renew(X, w, j) {
  if (!(await dieDown(X, w, j))) return;
  await comeToWindow(X, w);
  pose(X, w, bustFor(w.u.glass, j), H_FRAME.hold + j);
  await z(X, 700);
  setCandle(X, w, j, false);
  await atWindow(X, w, true, j, j + 1);
  await leaveWindow(X, w);
}
// window after window lights up along the street (its neighbours' hands unseen)
async function lightOthers(X, list) {
  for (const w of list) {
    for (let j = 0; j < 3; j++) {
      lightGlass(X, w, j);
      await z(X, 220);
    }
    await z(X, 450);
  }
}
// the wind takes one flame: it dies down, two hands close round the glass,
// one stays to shield it from the wind while it is lit again
async function relight(X, w) {
  const j = 1;
  if (!(await dieDown(X, w, j))) return;
  await comeToWindow(X, w);
  pose(X, w, bustFor(w.u.glass), H_FRAME.cup);
  await z(X, 1000);
  pose(X, w, bustFor(w.u.glass, 1), H_FRAME.shield);
  await z(X, 700);
  lightGlass(X, w, j);
  await z(X, 900);
  pose(X, w, bustFor(w.u.glass), H_FRAME.cup);
  await z(X, LIGHT_MS);
  await leaveWindow(X, w);
}
// The sky has cleared: the glasses still behind the panes, one comes out to
// its ledge alone and is lit; then the rest, and window after window.
// Candles that burned indoors stay lit on their way out.
async function clearing(X) {
  const [first, ...rest] = X.windows, burning = first.u.glass.includes(2);
  await lookOut(X, first, 2400);
  const ms = burning ? LIGHT_MS : SHUT_MS;
  turnInto(X, first, { inside: false, open: true, res: R_FRAME.stand, glass: [0, 0, 0] }, ms);
  await z(X, ms);
  await atWindow(X, first, true, 1, 2);
  diaryMark(X.D, "cleared");
  pose(X, first, R_FRAME.right);
  await z(X, 1800);
  await atWindow(X, first, true);
  await leaveWindow(X, first);
  for (const w of rest) {
    turnInto(X, w, { inside: false }, 1000);
    await z(X, 1100);
    await lightOthers(X, [w]);
  }
}

// ---- the people in the street
// the first of the family's name, written out for the self-test's conformance check
const LEADER = { name: "mother" };
const PEOPLE = { family: ["child", LEADER.name, "father"], carrier: ["carrier"], passer: ["passer"] };
function walker(X, C, kind, speed) {
  const { run, S, look } = X, k = look.hurry ? LOOKS.HURRY : 1, kid = kind === "child";
  const sp = X.family2 && S[`${kind}2`] ? `${kind}2` : kind;
  return C.actor(S[sp], kind, {
    speed: speed * k, cycle: (kid ? 440 : 560) / k,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: [4, -16], strips: { snow: S[`${sp}Snow`] }, mouth: kid ? [0, 8] : [4, 10] }),
  });
}
const rowLit = (row) => row.units.some((u) => u.glass.includes(2));
// The route over the cards goes along the lit streets; they stop under the
// windows of each (two at most), their heads raised, the child pointing up.
function stroll(X) {
  const { run, P, st, side } = X, names = PEOPLE[P.street], els = st.rows.map((row) => row.el);
  let legs = routeVia(run, { side, want: new Set(els), max: 4, room: 56 });
  if (!legs || !legs.some((L) => els.includes(L.c.el))) legs = (routeToCard(run, els[0], side, { whole: true }) || { legs }).legs;
  return castPass(run, { side, legs, stand: W_FRAME.stand }, async (C) => {
    const speed = P.street === "family" ? 62 : 52;
    const M = names.map((kind) => ({ kind, a: walker(X, C, kind, speed) }));
    const lookUp = async (row) => {
      if (P.lit && row && !rowLit(row)) return;
      const who = M.filter((m) => m.a.el.isConnected);
      await $(C.hold(who.map((m) => [m.a, W_FRAME.up, m.a.d]), 900));
      await $(C.hold(who.map((m) => [m.a, m.kind === "child" ? W_FRAME.point : W_FRAME.up, m.a.d]), 2300));
      await $(C.hold(who.map((m) => [m.a, W_FRAME.up, m.a.d]), 500));
    };
    const stops = [];
    for (const row of legs ? st.rows : []) {
      const leg = legOnCard(legs, row.el), b = boxOf(row);
      if (leg < 0 || !b || stops.length > 1) continue;
      const L = legs[leg], d = legDir(L), before = b.x + b.w / 2 - d * (b.w / 2 + 16);
      // under a row of houses; before a single one, not to hide it, where the card has the room
      const x = row.units.length === 1 && before - 60 > L.c.l && before + 60 < L.c.r ? before : b.x + b.w / 2;
      stretchLeg(L, x - d * 60, x + d * 8, 16);
      stops.push({ leg, x: onLeg(L, x), action: () => lookUp(row) });
    }
    if (!legs) stops.push({ leg: 0, x: innerWidth / 2, action: () => lookUp(st.rows[0]) });
    return groupPass(C, legs, M, {
      side, gap: 24, stand: W_FRAME.stand, stops,
      slip: X.look.slip && { leg: 0, frame: W_FRAME.slip },
    });
  });
}
// the neighbour home with a bag of candles: along the card, a look up at the
// window, and in at the street door under it
function bringHome(X) {
  const { run, side, windows } = X, w = windows[0], card = DECOR.forPass(run.owner).find((c) => c.el === w.row.el);
  return castPass(run, { side, legs: card && boxOf(w.row) ? [cardLeg(card, side, 16)] : null, stand: W_FRAME.stand }, async (C, legs) => {
    const a = walker(X, C, "carrier", 60);
    if (!legs) return C.stroll(a, side, 9000);
    const L = legs[0], b = boxOf(w.row), door = b.x + w.k * UNIT + PX(DOOR_X[w.u.tint] + 3.5);
    if (!(await C.drop(a, L, L.x0, side))) return;
    await $(C.walk(a, L, onLeg(L, door)));
    await $(C.hold([[a, W_FRAME.up, side]], 900));
    const el = unitEl(w);
    if (!el) return;
    el.insertAdjacentHTML("beforeend", at(X.S.door, 0, PX(DOOR_X[w.u.tint]), PX(19), 6, "ly-d"));
    const d = el.lastElementChild;
    run.fx(d, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
    try {
      C.pose(a, W_FRAME.back, side);
      await $(C.wait(350));
      await $(C.move(a.el.sq, [{ transform: "scale(1)", opacity: 1 }, { transform: "translateY(-4px) scale(.72)", opacity: 0 }], 700, "ease-in"));
    } finally {
      goneAfter(d, run.fx(d, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" }));
    }
  });
}

// ---- the streets of this window of the show
// n: which window of the street it is, in the order they are lit (0: the
// resident's own). What stands on its ledge when the street appears follows
// from what the date has seen; the first time, the resident's is empty.
const unitAt = (P, tint, row, k, n, seen = {}) => {
  const out = P.inside || P.clearing, bare = n === 0 && !seen.set && !P.clearing && P.scene !== "waiting";
  const s = P.clearing ? (P.scene === "evening" ? 2 : 1)
    : P.lit && (n < (seen.lit || 0) || (n && P.scene === "evening")) ? 2 : bare ? 0 : 1;
  return {
    tint, res: null, hands: null, open: false, inside: out,
    colours: [0, 1, 2].map((j) => colourOf(row, k, j)),
    glass: [s, s, s],
    sill: P.snow && !s && !P.inside,
  };
};
// Where the houses stand: [{ card, n }], n houses on each. First the longest
// row that finds a place with nothing drawn above its card, then more rows of
// two or more. Where no card has room for a row, single houses are the
// street, window after window across the dashboard: a small tile above (or
// the open sky) comes first, for in a taller card the core's measure sees a
// button's sign and a slider's knob, not the plain face beside them. The
// street is one house only where nothing else can be had: a short row
// over a picture (never over words) comes before that.
const FEW = 3, TILE = 64;
function streetsFor(run) {
  const cards = DECOR.forDecor(run.owner), own = ownCard(run), all = perches(run.owner);
  const max = innerWidth < 600 ? 2 : 3, up = BOX_H - SINK, spot = (n) => ({ w: streetW(n), up, inset: 6 }), got = [];
  const small = (c) => all.every((a) => a.el === c.el || a.height <= TILE || a.top >= c.top - 2 || a.top + a.height <= c.top - up || a.r <= c.l || a.l >= c.r);
  const overPicture = (c, n) => {
    if (!Array.isArray(c.ink)) return false;
    const w = streetW(n), lo = c.left + 6, hi = c.left + c.width - 6 - w, { x } = quietX(c, (lo + hi) / 2, w, up, lo, hi);
    return !inkCost({ top: c.top, ink: c.ink.filter((q) => q.k >= 1) }, x, w, up);
  };
  const count = () => got.reduce((s, g) => s + g.n, 0);
  // the longest of from … to houses on a card that is ok (blank, if not said)
  const add = (from, to, below, o = {}) => {
    if (got.length >= max) return false;
    const ok = o.ok || ((c, n) => !blankCost(c, spot(n))), rest = cards.filter((c) => c.el !== own && !got.some((g) => g.card === c));
    for (let n = from; n >= to; n--) {
      const list = upperCards(rest.filter((c) => unitsFor(c.width) >= n && ok(c, n)), streetW(n) + 12, below), quiet = list.filter(small);
      const card = (o.small || quiet.length ? quiet : list)[0];
      if (card) return got.push({ card, n });
    }
    return false;
  };
  add(STREET_MAX, 2, 0.75) || add(1, 1, 0.85, { small: true }) || add(1, 1, 0.75);
  if (!got.length) {
    // the resident's own stretch is always there, at the least bad place
    const rest = cards.filter((c) => c.el !== own);
    if (!rest.length) return got;
    const n = Math.min(3, unitsFor(rest[0].width)), card = pickCard(rest, streetW(n), { own, room: up, spot: spot(n) }) || rest[0];
    got.push({ card, n: Math.min(3, unitsFor(card.width)) });
  }
  while (add(STREET_MAX, 2, 0.85));
  while (count() < FEW && add(1, 1, 0.85, { small: true }));
  if (count() < 2) add(1, 1, 0.85) || add(FEW - count(), 1, 1, { ok: overPicture });
  return got;
}
function layStreets(run, P, st, seen) {
  let others = 1;
  streetsFor(run).forEach(({ card, n }, i) => {
    const mid = i ? -1 : Math.floor(n / 2);
    const row = { el: card.el, P, units: Array.from({ length: n }, (_, k) => unitAt(P, (i + k) % 3, i, k, k === mid ? 0 : others++, seen)), mid };
    st.rows.push(row);
    row.d = run.decorate({
      id: "lyon-street", zone: "centre-top", at: [0.5, 0.3, 0.7][i], w: streetW(n), h: BOX_H, sink: SINK, inset: 6, data: { row },
      pick: onCardEl(card.el),
      grow: (box) => fadeIn(box, LIGHT_MS), leave: (g) => fadeOut(g, LIGHT_MS),
      draw: (box) => { const r = box.data.row; box.el.innerHTML = r.units.map((u, k) => unitHtml(sprites(), r.P, u, k)).join(""); },
    });
  });
}
// The windows: the resident's own first (the middle of the first street),
// then the rest, the first street outwards.
function windowsOf(st) {
  const all = st.rows.flatMap((row) => row.units.map((u, k) => ({ row, k, u })));
  const i = all.findIndex((w) => w.row === st.rows[0] && w.k === w.row.mid);
  return i > 0 ? [all[i], ...all.slice(0, i), ...all.slice(i + 1)] : all;
}
// The sky or the time changed since the last sequence: each window that looks
// different now turns into its new state, slowly enough for the lights.
async function weatherIn(X) {
  const { P } = X, looks = (Q, u) => [Q.snow, Q.fog, Q.inside, u.inside, u.sill, ...u.glass].join();
  let changed = false;
  for (const w of X.windows) {
    const now = afterChange(w.u, P);
    w.turn = looks(w.row.P, w.u) !== looks(P, now) && now;
  }
  for (const row of X.st.rows) row.P = P;
  for (const w of X.windows) if (w.turn) { turnInto(X, w, w.turn, LIGHT_MS); changed = true; }
  if (changed) await z(X, LIGHT_MS + 300);
}

async function show(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx), D = diaryOf(run, ctx.part === "lead" ? "lumignonsEve" : "lumignonsDate");
  const st = run.ly || (run.ly = { rows: [], seq: 0 });
  // more rain: the next clearing plays again, and at dusk it puts the candles out
  if (plan(ctx).inside) {
    if (D.st.cleared) diaryMark(D, "cleared", false);
    if (D.st.lit && !plan(ctx).lit) diaryMark(D, "lit", 0);
  }
  const P = plan(ctx, D.st);
  if (P.scene === "none") return;
  const side = st.seq % 2 ? -1 : 1, seq = st.seq++;
  if (!(await run.settle(1500))) return;
  st.rows = st.rows.filter((row) => propLive(row.d));
  // glasses that already stand outside never go back in for the clearing
  if (P.clearing && st.rows.some((row) => row.units.some((u) => !u.inside))) { P.clearing = false; diaryMark(D, "cleared"); }
  if (P.clearing && P.scene === "lighting") diaryMark(D, "lit", 0); // the weather has kept them in and unlit
  const fresh = !st.rows.length;
  if (fresh) {
    st.again = (D.st.lit || 0) > 0; // lit in an earlier window of the show
    layStreets(run, P, st, D.st);
  }
  const X = { run, S, P, D, st, look, side, family2: seq % 2 === 1, windows: windowsOf(st) };
  if (!X.windows.length) {
    // no card for a street: someone passes along the bottom of the screen, in
    // rain too (under an umbrella), so that the show always has a figure
    const who = P.street === "family" ? LEADER.name : P.street || "passer";
    await castPass(run, { side, legs: null }, (C) => C.stroll(walker(X, C, who, 50), side, 9000));
    return;
  }
  const [main, ...others] = X.windows, next = X.windows[seq % X.windows.length];
  const fill = async (light) => { await atWindow(X, main, light); if (!light) diaryMark(D, "set"); await leaveWindow(X, main); };
  await safe(async () => {
    if (!fresh) await weatherIn(X);
    const full = !main.u.glass.some((s) => !s || s === 3);
    if (P.scene === "ready") {
      // the bag comes home once; then the glasses; then a passer and small things at a window
      if (P.street === "carrier") { diaryMark(D, "home"); await bringHome(X); }
      if (!full) await fill(false);
      else if (P.street === "passer" && !st.passed) { st.passed = true; await stroll(X); }
      else if (seq % 2) await wipe(X, next);
      else await lookOut(X, next, 5000);
    } else if (P.scene === "waiting") {
      if (P.street && !st.passed) { st.passed = true; await stroll(X); } else await lookOut(X, next, 7000);
    } else if (!P.lit) {
      // rain or storm at dusk: the glasses wait, unlit, behind the panes
      if (!full) await fill(false);
      await lookOut(X, next, 7000);
    } else {
      if (P.clearing) await clearing(X);
      const walk = P.street ? safe(() => stroll(X)) : null;
      const dark = main.u.glass.some((s) => s !== 2), rest = others.filter((w) => w.u.glass.some((s) => s !== 2));
      if (dark) await fill(true);
      await lightOthers(X, rest);
      if (P.wind) await relight(X, main);
      else if (!dark && !rest.length && !P.clearing) {
        // all lit: someone looks out; where they have burned a while, a new candle now and then
        if (fresh) await z(X, LIGHT_MS + 800);
        if (st.again && !(seq % 2)) await renew(X, next, (seq / 2) % 3);
        else await lookOut(X, next, 5000);
      }
      await walk;
    }
    await z(X, 2500);
  });
}

defineSeason({
  id: "fete-des-lumieres-fr",
  name: "Le 8 décembre",
  aka: ["Fête des Lumières", "Les Illuminations", "lumignons"],
  since: "0.3.4",
  cultures: ["france"],
  region: ["Auvergne-Rhône-Alpes"],
  date: DATE.fixed(12, 8),
  parts: { lead: { days: 1 }, day: { phases: ["dusk", "night"] }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night", rising: false },
    actor: { name: "the mother of the strolling family", select: '[data-sf-actor="mother"]' },
    decor: { name: "the house fronts and their candles", id: "lyon-street", min: 1 },
  },
  internals: {
    ART, sprites, LY_PAL, GLASSES, glassFrame, HOUSES, PANE, DOOR, RESIDENT, HANDS, WALKERS, SLOT_X, BUST_X, BARS, R_FRAME, H_FRAME, W_FRAME,
    sceneOf, plan, afterChange, bustFor, unitAt, unitsFor, streetW, houseFrame,
  },
});
} // end of the show's own code
}

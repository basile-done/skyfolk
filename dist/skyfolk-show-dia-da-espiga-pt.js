// Skyfolk 0.2.6, show file "dia-da-espiga-pt": built from src/seasons/dia-da-espiga-pt.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.6";
export const id = "dia-da-espiga-pt";
export const helpers = ["embers","route","spots","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, LOOKS, NAMES, PAL, STOP, blank, breath, byTop, cardSpots, cast, castPass, defineSeason, emberFire, evening, fadeIn, firstBox, frameHtml, glowHtml, grid, hl, lazyArt, legDir, legHop, legOnCard, line, mirror, nod, onActor, onCardEl, onLeg, out, ownCard, pen, puff, px, rise, route, routeVia, safe, setDecor, setFrame, shadesAt, shadesOn, shown, skyLook, smallHours, snowTop, spotFrame, stamp, stretchLeg, sway, walkOff, walkRoute, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// dia-da-espiga-pt: Dia da Espiga, the bunch of wheat, olive, poppies and daisies (Western Easter + 39, Portugal; one day: a street seller's basin of bunches at dawn, the gathering in the morning, the still hour after the sun's highest with the birds motionless in their nests, the bell and the new bunch hung behind the door in the afternoon, last year's dry one gone by dusk; in a thunderstorm an olive leaf smoulders in a saucer)
//
// A woman in a red kerchief picks wheat ears, poppies, daisies and an olive
// sprig on a card and ties them into a bunch. When the sun has passed its
// highest she holds it up and nothing stirs, not even the small birds in
// their nests on the card tops; a bell swings once, the birds wake, and the
// new bunch goes up on a card face where last year's dry one hung.
//
// The time of day is the sun's: ctx.noon (the hour after the sun's highest,
// from the sun entity) plays the Hour itself; the hush also ends every
// morning sequence and opens every afternoon one, at the turn of rising.

// ---- art
// Extra colours on top of PAL and the shared ember colours (EMBER: E is the
// smouldering leaf's ember; H pale ash, the smoke).
const ES_PAL = {
  ...PAL, ...EMBER,
  W: "#e3b23c", Y: "#f6dc86", // wheat gold; the ear's highlight, the awns
  h: "#b79b62", // dry straw: last year's bunch
  O: "#9aae86", Q: "#5f7350", // olive leaf, silver green; its shade
  B: "#f2eee2", j: "#2f5fa8", // the bell gable's whitewash; the blue band at its foot
  Z: "#c9962f", z: "#8a6420", // bell bronze; its shade
  T: "#8a6a4a", t: "#dccaa8", // a bird's back; its breast
  C: "#c96f3b", c: "#8e4a26", // the clay basin; its shade
};
function drawLegs(g, o, top, foot, A, B, shoe) {
  const H = (a, b, y, c) => hl(g, a, b, y, c);
  if (o.legs === "tuck") { H(A, B + 1, top, "k"); H(A - 1, A + 1, top + 1, shoe); H(B, B + 2, top + 1, shoe); return; }
  const [a, b] = o.legs || [0, 0];
  for (let y = top; y < foot; y++) { const t = (y - top) / Math.max(1, foot - 1 - top); H(A + Math.round(a * t), A + 1 + Math.round(a * t), y, "k"); H(B + Math.round(b * t), B + 1 + Math.round(b * t), y, "k"); }
  H(A + a, A + 2 + a, foot, shoe); H(B + b, B + 2 + b, foot, shoe);
}

// The gatherer, 14 × 20, facing right: red kerchief knotted at the nape,
// white blouse, rolled sleeve, dark-blue skirt with a white apron panel, a
// flat wicker basket on the trailing arm. o: legs, low (stooping), up (face
// tilted up), arm.
function woman(o = {}) {
  const g = grid(14, 20), [P, H] = pen(g), dy = o.low ? 3 : 0, dx = o.low ? 1 : 0, eu = o.up ? 1 : 0;
  H(5 + dx, 9 + dx, dy, "r"); H(4 + dx, 10 + dx, 1 + dy, "r"); H(4 + dx, 6 + dx, 2 + dy, "d"); H(7 + dx, 10 + dx, 2 + dy, "s");
  P(4 + dx, 3 + dy, "r"); H(5 + dx, 10 + dx, 3 + dy, "s"); H(5 + dx, 9 + dx, 4 + dy, "s");
  P(3 + dx, 3 + dy, "d"); P(2 + dx, 4 + dy, "r"); P(3 + dx, 4 + dy, "r"); // the knot and its tail
  P(9 + dx, 3 + dy - eu, "k");
  for (let y = 5 + dy; y <= 10; y++) H(4 + dx, 9 + dx, y, "w");
  H(4, 9, 11, "u"); H(4, 9, 12, "u");
  for (let y = 13; y <= 16; y++) H(3, 10, y, "u");
  for (let y = 11; y <= 16; y++) H(7, 9, y, "n"); // the apron
  drawLegs(g, o, 17, 19, 5, 8, "a");
  // the trailing arm and the basket on it
  for (let y = 6 + dy; y <= 9 + dy; y++) P(3 + dx, y, "w");
  P(3 + dx, 10 + dy, "s");
  hl(g, 0, 4, 11 + dy, "l"); ["l", "b", "l", "b", "l"].forEach((c, i) => P(i, 12 + dy, c)); hl(g, 1, 3, 13 + dy, "b");
  const s = 10 + dx, sy = 6 + dy;
  switch (o.arm) {
    case "down": P(s, sy, "w"); P(s, sy + 1, "w"); line(g, s + 1, sy + 2, 12, 17, "s"); break;
    case "up": P(10, 5, "w"); P(11, 4, "w"); for (let y = 0; y <= 3; y++) P(11, y, "s"); break;
    case "tie": P(10, 6, "w"); P(11, 7, "s"); H(9, 11, 8, "s"); break;
    case "hold": P(10, 5, "w"); P(11, 4, "w"); P(11, 3, "s"); P(12, 2, "s"); P(12, 1, "s"); break;
    case "shade": P(10, 6, "w"); P(11, 7, "s"); H(9, 11, 8, "s"); P(11, 5, "w"); P(11, 4, "s"); H(11, 13, 2, "s"); break;
    case "out": H(10, 12, 7, "w"); P(13, 7, "s"); H(1, 2, 6, "w"); P(0, 6, "s"); break;
    default: P(10, 6, "w"); P(10, 7, "w"); for (let y = 8; y <= 10; y++) P(10, y, "s");
  }
  return out(g);
}
// Frames: 0-3 walk, 4 jump, 5 slip, 6 stoop, 7 reach up, 8 tie (the bunch
// at the chest), 9 hold up, 10 look up with a hand over the eyes.
const GATHERER = [
  woman({ legs: [-1, 1] }), woman({}), woman({ legs: [1, -1] }), woman({}), woman({ legs: "tuck" }), woman({ legs: [-2, 2], arm: "out" }),
  woman({ low: 1, arm: "down" }), woman({ arm: "up", up: 1 }), woman({ arm: "tie" }), woman({ arm: "hold", up: 1 }), woman({ arm: "shade", up: 1 }),
];
const G = { stand: 1, stoop: 6, reach: 7, tie: 8, hold: 9, look: 10 };
// Where her leading hand is per frame (art px), for what she holds.
const G_HAND = { 6: [12, 17], 7: [11, 0], 8: [10, 8], 9: [12, 1], 10: [10, 8] }, G_CARRY = [10, 10], G_LAMP = [1, 11];

// The seller, 14 × 19, facing right: flat cap with a peak, blue shirt, dark
// waistcoat, dark trousers. Walk frames carry the basin on his forearms.
function man(o = {}) {
  const g = grid(14, 19), [P, H] = pen(g);
  H(5, 9, 0, "a"); H(4, 12, 1, "a");
  for (let y = 2; y <= 4; y++) H(5, 10, y, "s");
  P(9, 3, "k");
  for (let y = 5; y <= 11; y++) { P(4, y, "u"); H(5, 8, y, "a"); P(9, y, "u"); }
  H(5, 8, 5, "u"); H(6, 7, 6, "u"); // the shirt's V under the chin: no beard
  H(4, 9, 12, "k");
  drawLegs(g, o, 13, 18, 5, 8, "b");
  switch (o.arm) {
    case "offer": H(10, 12, 7, "u"); P(13, 7, "s"); break;
    case "down": for (let y = 6; y <= 10; y++) P(10, y, "u"); P(10, 11, "s"); break;
    case "out": H(10, 12, 7, "u"); P(13, 7, "s"); H(1, 3, 7, "u"); P(0, 7, "s"); break;
    default: P(10, 6, "u"); P(10, 7, "u"); P(11, 8, "u"); H(12, 13, 9, "s");
  }
  return out(g);
}
const SELLER = [man({ legs: [-1, 1] }), man({}), man({ legs: [1, -1] }), man({}), man({ legs: "tuck" }), man({ legs: [-2, 2], arm: "out" }), man({ arm: "offer" }), man({ arm: "down" })];
const SL = { offer: 6, stand: 7 };
const S_HAND = { 6: [13, 7], 7: [10, 11] }, S_CARRY = [13, 9], S_LAMP = [1, 10];

// The eyes for the shades: the one k pixel in the head rows.
const eyeOf = (f) => { for (let y = 0; y < 8; y++) { const x = f[y].indexOf("k"); if (x >= 0) return [y, x]; } return null; };
const shadesAt = (f) => { const e = eyeOf(f); return e && [e[0], e[1] - 2, e[1] + 1]; };

// The bird in flight, 9 × 7, facing right: wings up, wings down.
const BIRD = [
  ["..TT.....", "...TT.aa.", "T..TTTaky", "TTTTTTtt.", ".TTTTtt..", "...TTt...", "........."],
  [".........", "......aa.", "T....Taky", "TTTTTTtt.", ".TTTTtt..", "..TTTt...", "..TT....."],
];
// The nest, 14 × 11: a shallow bowl of twigs (rows 6-10) with the bird in it.
const BOWL = [".llbllalllbll.", "llbllallbllall", ".lablblablbal.", "..lbllalbllb..", "....llllll...."];
const SIT = ["..............", ".........aa...", "..T.....Taky..", "..TTTTTTTtt...", "...TTTTTtttt..", "...TTTTTtttt..", "....TTTTttt..."];
const nestOf = (bird, snow) => {
  let g = [...bird, ...blank(14, 11 - bird.length)];
  g = stamp(g, BOWL, 0, 6);
  if (snow) g[6] = g[6].replace(/[lab]/g, "n");
  return g;
};
const NEST_BIRDS = [
  mirror(SIT), SIT,
  [".........aa.y.", "........aaky..", "..T.....Ttt...", "..TTTTTTTtt...", "...TTTTTtttt..", "...TTTTTtttt..", "....TTTTttt..."],
  [".........aa...", "........aaky..", "..TTTTTTTtt...", ".TTTTTTTtttt.T", "...TTTTTtttt..", "...TTTTTtttt..", "....TTTTttt..."],
  ["..............", "..............", ".....aaaa.....", ".....kaak.....", "....TTyyTT....", "...TTTttTTT...", "...TTTttTTT..."],
  ["..............", "..............", "..............", "..............", "....TTTTTa....", "...TTTTTTTT...", "...TTTTTTTT..."],
  blank(14, 7),
  ["..............", "..............", "..............", "....aaaaaaa...", "...TTTTTTaky..", "...TTTTTTtt...", "...TTTTTTTT..."],
];
const NEST = [...NEST_BIRDS.map((b) => nestOf(b)), nestOf(NEST_BIRDS[7], true)];
const N = { still: 4, asleep: 5, empty: 6, hunched: 7, snowed: 8 };

// A clump of wheat, poppies and daisies, 13 × 13. o: picked, bow (wet: the
// heads 2 px right and 1 down).
function clump(o = {}) {
  const g = grid(13, 13), [P] = pen(g), bx = o.bow ? 2 : 0, by = o.bow ? 1 : 0;
  const ears = [[0, 2], [3, 0], [5, 4], [8, 1], [11, 5]];
  ears.forEach(([x, top], i) => {
    if (o.picked && i !== 3) { for (let y = 10; y <= 12; y++) P(x, y, y === 10 ? "l" : "W"); return; }
    for (let y = top + 4; y <= 12; y++) P(Math.min(12, x + (y < top + 6 ? bx >> 1 : 0)), y, y < top + 6 ? "W" : "e");
    for (let y = 0; y < 4; y++) { P(x + bx, top + y + by, y === 1 ? "Y" : "W"); P(x + 1 + bx, top + y + by, y === 0 ? "Y" : "W"); }
  });
  const poppy = (x, y, sx) => { for (let k = y + 2; k <= 12; k++) P(sx, k, "e"); P(x + bx, y + by, "r"); P(x + 1 + bx, y + by, "k"); P(x + 2 + bx, y + by, "r"); hl(g, x + bx, x + 2 + bx, y + 1 + by, "d"); };
  poppy(9, 7, 10);
  if (!o.picked) {
    poppy(1, 7, 2);
    const daisy = (x, y, pet, mid) => { P(x, y - 1, pet); P(x - 1, y, pet); P(x + 1, y, pet); P(x, y + 1, pet); P(x, y, mid); };
    daisy(5, 10, "n", "y"); daisy(9, 11, "y", "l");
  }
  return out(g);
}
const CLUMP = [clump(), clump({ picked: 1 }), clump({ bow: 1 }), clump({ picked: 1, bow: 1 })];

// A small olive tree, 16 × 20: a short twisted trunk and three silver-green
// leaf clusters. 0 whole, 1 a sprig gone, 2 as 1 with snow on the crown.
function olive(f) {
  const g = grid(16, 20), [P] = pen(g);
  for (const [cx, cy, r] of [[5, 7, 4.6], [10, 5, 4.8], [11, 10, 4.2]]) {
    for (let y = 0; y < 15; y++) for (let x = 0; x < 16; x++) if (Math.hypot(x - cx, (y - cy) * 1.15) <= r) P(x, y, (x * 2 + y * 3) % 7 === 0 || (x + y * 2) % 9 === 1 ? "Q" : "O");
  }
  [[7, 13], [7, 14], [6, 15], [6, 16], [7, 17], [8, 18], [8, 19]].forEach(([x, y]) => { P(x - 1, y, "a"); P(x, y, "b"); P(x + 1, y, "a"); });
  if (f >= 1) { for (const [x, y] of [[13, 2], [14, 2], [13, 3], [14, 3]]) P(x, y, "."); P(12, 3, "l"); }
  let rows = out(g);
  if (f === 2) {
    const r = rows.map((s) => [...s]);
    for (let x = 0; x < 16; x++) { const y = r.findIndex((row) => row[x] === "O" || row[x] === "Q"); if (y >= 0 && y < 12) r[y][x] = "n"; }
    rows = r.map((s) => s.join(""));
  }
  return rows;
}
const OLIVE = [olive(0), olive(1), olive(2)];

// The bunch behind the door, 11 × 17: a nail, the red bow, the heads fanned
// up, the stalks tied below. 0 fresh, 1 dry (last year's), 2 fresh with one
// olive leaf gone.
function bunch(dry, leafGone) {
  const g = grid(11, 17), [P] = pen(g), D = (c) => (!dry ? c : c === "r" ? "d" : c === "W" || c === "O" ? "h" : "l");
  const rib = dry ? "l" : "r", sh = (x) => (dry ? (x < 5 ? x - 1 : x > 5 ? x + 1 : x) : x), dr = dry ? 1 : 0;
  P(5, 0, "k"); P(4, 1, rib); P(6, 1, rib); P(5, 1, dry ? "l" : "d"); P(3, 2, rib); P(7, 2, rib);
  const ears = dry ? [[3, 3], [5, 3], [7, 4]] : [[1, 5], [3, 3], [5, 3], [7, 4], [9, 5]];
  for (const [x, y] of ears) { for (let k = 0; k < 4; k++) P(sh(x), y + k + dr, D(k ? "W" : "Y")); line(g, sh(x), y + 4 + dr, 5, 12, D("e")); }
  for (const [x, y] of [[2, 8], [8, 7], [6, 9]]) { P(sh(x), y + dr, dry ? "d" : "r"); P(sh(x) + 1, y + dr, dry ? "d" : "k"); }
  for (const [x, y] of [[4, 9], [9, 10]]) { P(sh(x), y + dr, D("n")); P(sh(x), y + 1 + dr, D("y")); }
  const leaves = [[0, 8, "O"], [1, 9, "Q"], [0, 10, "O"], [1, 11, "Q"]].slice(leafGone ? 1 : 0);
  for (const [x, y, c] of leaves) P(sh(x), y + dr, D(c));
  for (let y = 12; y <= 16; y++) P(y % 2 ? 5 : 4, y, D("e")), P(6, y, D("e"));
  hl(g, 4, 6, 13, rib);
  // Dry: straw between the stalks, so the outline goes round the bunch, not
  // round every stalk (a ringed stalk reads as a dark figure)
  if (dry) for (let y = 4; y <= 12; y++) {
    const r = g[y], xs = r.map((c, x) => (c === "." ? -1 : x)).filter((x) => x >= 0);
    if (xs.length > 1) for (let x = xs[0]; x <= xs[xs.length - 1]; x++) if (r[x] === ".") r[x] = "h";
  }
  return out(g);
}
const BUNCH = [bunch(), bunch(true), bunch(false, true)];

// The bunch in the hand, 7 × 10, heads up: 0 three ears, 1 + poppies, 2 +
// daisies, 3 + olive, 4 tied (ribbon tail right), 5 tail left, 6 dry.
function posy(n, tail = 1, dry = false) {
  const g = grid(7, 10), [P] = pen(g), c = (k) => (!dry ? k : k === "r" ? "d" : k === "W" || k === "O" || k === "Q" ? "h" : "l");
  for (const [x, top] of [[1, 1], [3, 0], [5, 1]]) { P(x, top, c("Y")); P(x, top + 1, c("W")); P(x, top + 2, c("W")); line(g, x, top + 3, 3, 9, c("e")); }
  if (n >= 1) { P(0, 4, c("r")); P(1, 4, c("r")); P(0, 5, "d"); P(5, 5, c("r")); P(6, 5, c("r")); P(6, 6, "d"); }
  if (n >= 2) { P(4, 4, c("n")); P(4, 3, c("y")); P(2, 6, c("y")); P(2, 5, c("l")); }
  if (n >= 3) { P(0, 7, c("O")); P(1, 6, c("O")); P(0, 6, c("Q")); }
  if (n >= 4) { P(2, 8, c("r")); P(4, 8, c("r")); P(3, 8, dry ? "l" : "d"); P(tail > 0 ? 5 : 1, 9, c("r")); }
  return out(g);
}
const POSY = [posy(0), posy(1), posy(2), posy(3), posy(4), posy(4, -1), posy(4, 1, true)];

// The seller's basin, 12 × 7: full of bunches, nearly empty.
const B_BOWL = ["cCCCCCCCCCCc", ".CCCCCCCCCC.", "..CccccccC..", "...cccccc..."];
const BASIN = [
  ["..Y...Y..Y..", ".YWr.YWWrWY.", ".WW.rWW.WWW.", ...B_BOWL],
  ["............", "......Y.....", "....r.W.....", ...B_BOWL],
];
// The bell gable, 14 × 18: a small plain cross on its top (one-pixel
// whitewashed strokes, the outline ring draws its shape), a whitewashed wall
// with a round-headed opening, the bronze bell in it, a blue band at its foot.
function gable(swing) {
  const g = grid(14, 18), [P, H, V] = pen(g);
  V(6, 0, 3, "B"); H(5, 7, 1, "B"); // the cross: upright 4 px, bar 3 px
  H(4, 9, 4, "B"); H(2, 11, 5, "B");
  for (let y = 6; y <= 15; y++) H(1, 12, y, "B");
  H(5, 8, 7, "k"); for (let y = 8; y <= 14; y++) H(4, 9, y, "k"); // the opening
  H(1, 12, 16, "j"); H(1, 12, 17, "j");
  const sx = swing;
  P(6, 8, "a"); P(7, 8, "a"); // the yoke
  H(6 + sx, 7 + sx, 9, "Z"); H(5 + sx, 8 + sx, 10, "Z"); H(5 + sx, 8 + sx, 11, "Z"); P(8 + sx, 11, "z"); H(4 + sx, 9 + sx, 12, "Z"); P(9 + sx, 12, "z");
  if (swing) { P(sx < 0 ? 7 : 6, 13, "k"); P(sx < 0 ? 8 : 5, 13, "z"); }
  return out(g);
}
const BELL = [gable(0), gable(-1), gable(1)];
// The saucer, 11 × 6: an olive leaf on it, its tip a 2-pixel ember.
const SAUCER = ["...........", "..QOOQ.....", ".QQQOQQEE..", "nnnnnnnnnnn", ".nnnnnnnnn.", "...ggggg..."];
const COIN = ["yyy", "yyy", "yyl"];
const LAMP = [".kk.", "k..k", "kkkk", "kyyk", "kyyk", "kkkk"];
const DING = [".ZZZ.", "Z...Z", "Z...Z"];

const art = (frames, o) => ({ frames, pal: ES_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  gatherer: art(GATHERER), gathererSnow: over(snowTop(GATHERER, { rel: true })), gathererShades: over(shadesOn(GATHERER, shadesAt)),
  seller: art(SELLER), sellerSnow: over(snowTop(SELLER, { rel: true })), sellerShades: over(shadesOn(SELLER, shadesAt)),
  bird: art(BIRD), posy: art(POSY), basin: art(BASIN), coin: art([COIN]), lamp: art([LAMP]),
  clump: art(CLUMP), olive: art(OLIVE), nest: art(NEST), bunch: art(BUNCH), bell: art(BELL), saucer: art([SAUCER]), ding: art([DING]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const FAIR = (f) => f === "clear" || f === "partly";
const WET = (f) => f === "rain" || f === "storm";
// The Hour: only when the core says so (ctx.noon true), never at night.
const noonOf = (ctx) => ctx.noon === true && ctx.phase !== "night";
const BY_PHASE = { dawn: "stalls", morning: "gather", afternoon: "home", dusk: "evening" };
function sceneOf(ctx) {
  if (ctx.phase === "night") return smallHours(ctx) ? "vigil" : "night";
  return noonOf(ctx) ? "hora" : BY_PHASE[ctx.phase] || "home";
}
const START_MOOD = { vigil: "asleep", stalls: "waking", gather: "lively", hora: "still", home: "still", evening: "settling", night: "asleep" };
// The birds' everyday mood in this weather: lively, or hunched (wet, cold, wild).
const awakeOf = (ctx) => (WET(ctx.family) || ctx.family === "snow" || ctx.family === "exceptional" ? "hunched" : "lively");
function plan(ctx, seq = 0) {
  seq = Number.isInteger(seq) && seq >= 0 ? seq : 0;
  const scene = sceneOf(ctx), f = ctx.family, awake = awakeOf(ctx), m = START_MOOD[scene];
  return {
    scene, awake,
    birds: m === "lively" ? awake : m,
    field: f === "snow" ? "none" : ["vigil", "stalls", "gather"].includes(scene) ? "full" : "picked",
    door: scene === "evening" || scene === "night" ? "new" : "old",
    bow: WET(f), ember: f === "storm",
    halo: scene === "hora" && FAIR(f),
    lamp: ctx.phase === "night" || ctx.phase === "dusk" || f === "fog",
    doorGlow: scene === "night" || f === "fog",
    sway: windOf(ctx),
    seller: scene === "vigil" || scene === "stalls" || scene === "evening" || (scene === "hora" && seq % 3 === 2),
    work: f !== "storm" && f !== "exceptional",
    flights: ctx.band === "warm" ? 2 : 1,
    raise: WET(f) ? G.tie : G.hold, // the bunch held up, or at the chest under the umbrella
    look: FAIR(f) ? "sun" : f === "cloudy" ? "shrug" : "plain",
    palm: f === "rain" && scene === "home",
  };
}
// One bird's next step in a mood: { f, ms } (ms 0: stay so, no timer).
// o: band, snow. prev: the frame shown now.
function birdStep(mood, rnd = Math.random, o = {}, prev = 0) {
  const r = () => rnd(), hunch = o.snow ? N.snowed : N.hunched;
  if (mood === "still") return { f: N.still, ms: 0 };
  if (mood === "asleep") return { f: o.snow ? N.snowed : N.asleep, ms: 0 };
  if (mood === "hunched" && o.snow) return { f: hunch, ms: 0 };
  if (mood === "hunched") return prev === 0 || prev === 1 ? { f: hunch, ms: 3400 + Math.round(r() * 1200) } : { f: r() < 0.5 ? 0 : 1, ms: 600 };
  // lively: a look about; a chirp (2) or a stretch (3) never longer than 400 ms
  if (prev === 2 || prev === 3) return { f: r() < 0.5 ? 0 : 1, ms: 500 + Math.round(r() * 600) };
  const cold = o.band === "freezing" ? 0.5 : o.band === "cold" ? 0.25 : 0;
  if (prev !== N.hunched && cold && r() < cold) return { f: N.hunched, ms: 500 + Math.round(r() * 600) };
  const f = Math.floor(r() * 4);
  if (f === 2 && o.band === "hot") return { f, ms: 400 + Math.round(r() * 500) };
  return { f, ms: f >= 2 ? 200 + Math.round(r() * 200) : 500 + Math.round(r() * 600) };
}
// The roles of the cards (pure): cards in byTop order, at least 120 px wide.
function rolesOf(cards) {
  const n = cards.length, el = (i) => cards[i] && cards[i].el;
  if (!n) return null;
  if (n === 1) return { field: el(0), door: el(0), bell: null, nests: [{ el: el(0), frac: 0.02 }] };
  if (n === 2) return { field: el(0), door: el(1), bell: el(1), nests: [...(cards[0].width >= 220 ? [{ el: el(0), frac: 0.02 }] : []), { el: el(1), frac: 0.15 }], bellAt: 0.55 };
  const nests = [...cards.slice(3).map((c) => ({ el: c.el, frac: 0.8 })), { el: el(1), frac: 0.8 }, { el: el(2), frac: 0.85 }, ...(cards[0].width >= 220 ? [{ el: el(0), frac: 0.1 }] : [])];
  return { field: el(0), door: el(1), bell: el(2), nests: nests.slice(0, 3), bellAt: 0.5 };
}

// ---- the decorations (once per window; redrawn from data)
const FIELD_AT = { a: 0.22, b: 0.52, olive: 0.86 };
const fieldLeft = (box, sp, k) => Math.round(FIELD_AT[k] * Math.max(0, box.w - sp.w));
function layField(run, S, st, el, P) {
  const H = S.olive.h;
  st.field = run.decorate({
    id: "espiga-field", zone: "top", h: H, inset: 6, sink: 2, pick: onCardEl(el), grow: (b) => fadeIn(b, 800),
    data: { a: 0, b: 0, olive: 0, none: false, bow: false, wind: 1 },
    draw: (box) => {
      const d = box.data, b = d.bow ? 2 : 0;
      let h = "";
      if (!d.none) for (const k of ["a", "b"]) h += frameHtml(S.clump, d[k] + b, fieldLeft(box, S.clump, k), H - S.clump.h, { foot: true, attrs: `data-k="${k}"` });
      h += frameHtml(S.olive, d.none ? 2 : d.olive, fieldLeft(box, S.olive, "olive"), 0, { foot: true, attrs: 'data-k="olive"' });
      box.el.innerHTML = h;
      if (d.wind >= 2) box.el.querySelectorAll("[data-k]").forEach((e) => sway(e, d.wind, { origin: "50% 100%", k: e.dataset.k === "olive" ? 0.25 : 0.5 }));
    },
  });
}
// The bunch on the door card's face, under its top edge at the right corner.
function layBunch(run, S, st, el, P) {
  const sp = S.bunch;
  st.bunch = run.decorate({
    id: "espiga-bunch", zone: "top-right", w: sp.w, h: sp.h, inset: 14, sink: sp.h + 2, pick: onCardEl(el), grow: (b) => fadeIn(b, 800),
    data: { f: 1, glow: false },
    draw: (box) => {
      const d = box.data;
      box.el.innerHTML = `${d.glow ? glowHtml(30, -6, sp.h / 2) : ""}<div class="es-b" style="position:absolute;inset:0;transform-origin:50% 3px">${frameHtml(sp, d.f, 0, 0)}</div>`;
    },
  });
}
// The door bunch to frame f by a cross-fade (400 ms), never a cut.
async function bunchTo(run, st, S, f) {
  const d = st.bunch, box = firstBox(d), w = box && box.el.querySelector(".es-b");
  if (!d || d.dead || d.data.f === f) return true;
  if (!w || DECOR.state !== "shown") { setDecor(d, "f", f); return true; }
  const old = w.firstElementChild;
  w.insertAdjacentHTML("beforeend", frameHtml(S.bunch, f, 0, 0, { style: "opacity:0" }));
  const o = { duration: 400, easing: "ease-in-out", fill: "forwards" };
  run.fx(old, [{ opacity: 1 }, { opacity: 0 }], o);
  await run.fx(w.lastElementChild, [{ opacity: 0 }, { opacity: 1 }], o).finished.catch(() => {});
  setDecor(d, "f", f);
  return !run.dead;
}
const settleBunch = (run, st) => { const b = firstBox(st.bunch), w = b && b.el.querySelector(".es-b"); if (w) run.fx(w, [{ transform: "rotate(-6deg)" }, { transform: "rotate(0deg)" }], { duration: 500, easing: "ease-out" }); };
// The olive leaf smouldering in a saucer (the embers family's fire).
function laySaucer(run, S, st) {
  if (st.saucer && !st.saucer.dead) return;
  const c = DECOR.forDecor(run.owner).find((q) => q.el === st.doorEl);
  if (!c) return;
  const at = (saucerX(c, S) - c.left) / c.width;
  st.saucer = emberFire(run, c, {
    id: "espiga-saucer", sprite: S.saucer, frames: { smoulder: 0 }, lit: [SAUCER], state: "smoulder", glow: 12, glowAt: [S.saucer.w * 0.65, S.saucer.h * 0.4],
    smokeAt: [S.saucer.w * 0.65, S.saucer.h * 0.3], zone: "centre-top", at, inset: 6, sink: 2, w: S.saucer.w + 8, grow: (b) => fadeIn(b, 800),
  });
}
function setup(run, S, ctx, P, st) {
  if (!st.roles) {
    const own = ownCard(run), cards = byTop(DECOR.forDecor(run.owner), (c) => c.width >= 120 && c.el !== own);
    st.roles = rolesOf(cards) || { nests: [] };
    const R = st.roles;
    st.fieldEl = R.field || null; st.doorEl = R.door || null;
    if (R.field) layField(run, S, st, R.field, P);
    if (R.door) layBunch(run, S, st, R.door, P);
    if (R.nests.length) st.nests = cardSpots(run, "espiga-nests", R.nests.map((s) => ({ ...s, frame: 0 })), { h: S.nest.h, sprite: () => S.nest });
    if (R.bell) st.bell = cardSpots(run, "espiga-bell", [{ el: R.bell, frac: R.bellAt, frame: 0 }], { h: S.bell.h, sprite: () => S.bell });
  }
  const fd = st.field;
  if (fd && !fd.dead) {
    const full = P.field === "full" ? 0 : 1;
    Object.assign(fd.data, { a: full, b: full, olive: full, none: P.field === "none", bow: P.bow, wind: P.sway });
    DECOR.redraw(fd);
  }
  if (st.bunch && !st.bunch.dead) {
    Object.assign(st.bunch.data, { f: P.door === "new" ? (P.ember && st.leafBurnt ? 2 : 0) : 1, glow: P.doorGlow });
    DECOR.redraw(st.bunch);
  }
  if (!P.ember && st.saucer) { DECOR.retire(st.saucer); st.saucer = null; }
  if (P.ember && P.scene === "hora") laySaucer(run, S, st);
}

// ---- the birds' moods (timers through run.later; still and asleep have none)
const spotsOf = (st) => (st.nests && !st.nests.dead ? st.nests.data.spots : []);
function runSpot(run, st, s, mood) {
  const tok = (s.tok = {});
  const step = (prev) => {
    if (s.tok !== tok || run.dead || !st.nests || st.nests.dead) return;
    if (s.away) return run.later(400, () => step(prev));
    const n = birdStep(mood, Math.random, st.bo, prev);
    spotFrame(st.nests, s, n.f);
    if (n.ms) run.later(n.ms, () => step(n.f));
  };
  step(s.frame);
}
function setMood(run, st, mood) {
  st.mood = mood;
  const list = spotsOf(st), awake = st.awake;
  list.forEach((s, i) => {
    if (mood === "waking") {
      s.tok = {}; spotFrame(st.nests, s, st.bo.snow ? N.snowed : N.asleep);
      const tok = s.tok;
      run.later(2500 * (i + 1), () => { if (s.tok === tok && st.mood === "waking") runSpot(run, st, s, awake); });
    } else if (mood === "settling") {
      runSpot(run, st, s, awake);
      const tok = s.tok;
      run.later(3000 * (i + 1), () => { if (s.tok === tok && !s.away) { s.tok = {}; spotFrame(st.nests, s, st.bo.snow ? N.snowed : N.asleep); } });
    } else if (mood === "chirp") {
      s.tok = {};
      if (!s.away) spotFrame(st.nests, s, 2);
      const tok = s.tok;
      run.later(400, () => { if (s.tok === tok) runSpot(run, st, s, awake); });
    } else if (s.away) s.tok = {};
    else runSpot(run, st, s, mood);
  });
}
// The hush: every bird home and still (a bird in the air lands home first).
async function hush(X) {
  const { run, st, C } = X;
  setMood(run, st, "still");
  for (let t = 0; t < 4000 && spotsOf(st).some((s) => s.away); t += 100) if (!(await C.wait(100))) return false;
  return true;
}
// One bird flies from its nest to another card and back.
async function flight(X) {
  const { run, st, C, legs, S } = X, list = spotsOf(st).filter((s) => s.cx != null && !s.away);
  if (!legs || !list.length || st.mood === "still" || st.awake !== "lively") return true;
  const s = list[Math.floor(Math.random() * list.length)];
  const others = spotsOf(st).filter((q) => q.el !== s.el && q.cx != null);
  let to = others.length ? others[Math.floor(Math.random() * others.length)] : null;
  if (!to) { const L = legs.find((g) => g.c.el !== s.el); if (!L) return true; to = { cx: (L.x0 + L.x1) / 2, top: L.y }; }
  const b = C.actor(S.bird, NAMES.bird.name, { n: 2, cycle: 240 }), home = { x: s.cx, y: s.top - 10 }, wings = { from: 0, n: 2, ms: 240 };
  s.away = true;
  spotFrame(st.nests, s, N.empty);
  C.place(b, home.x, home.y, Math.sign(to.cx - home.x) || 1);
  try {
    if (!(await C.jump(b, to.cx + (to.cx > home.x ? -18 : 18), to.top, 26, wings, 900))) return false;
    C.pose(b, 1);
    if (st.mood !== "still" && !(await C.wait(500))) return false;
    if (!(await C.jump(b, home.x, home.y, 26, wings, 900))) return false;
  } finally {
    b.el.remove();
    s.away = false;
    if (st.nests && !st.nests.dead) spotFrame(st.nests, s, st.mood === "still" ? N.still : 0);
  }
  return true;
}
const flights = (X, n, delay) => { for (let i = 0; i < n; i++) X.C.wait(delay + i * 3000 + Math.random() * 2500).then((ok) => ok && flight(X)); };

// ---- the cast
const px2 = ([x, y]) => [(x + 1) * 2, (y + 1) * 2];
const NAMES = { gatherer: { name: "gatherer" }, seller: { name: "seller" }, basin: { name: "basin" }, bird: { name: "bird" } };
// A character; m.hand(f) its leading hand, m.pin a picture held there.
function person(X, kind, o = {}) {
  const { C, S, run, look, P } = X, k = look.hurry ? LOOKS.HURRY : 1, gath = kind === "gatherer";
  const a = C.actor(S[kind], NAMES[kind].name, { speed: (o.speed || 62) * k, cycle: 480 / k, dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: [4, -14], strips: { snow: S[kind + "Snow"], shades: S[kind + "Shades"] }, glow: P.lamp ? 0 : 90, mouth: [6, 10] });
  } });
  const m = { a, kind, hands: gath ? G_HAND : S_HAND, carry: gath ? G_CARRY : S_CARRY, pins: {} };
  if (P.lamp) {
    const [lx, ly] = px2(gath ? G_LAMP : S_LAMP);
    run.glow(a.el.fl, 70, lx + 4, ly + 6);
    wearFrame(a.el, S.lamp, lx, ly, "lamp");
  }
  return m;
}
// Hold sp (frame f) in the leading hand; null: let go.
function hold(X, m, sp, f, key = "hand") {
  if (m.pins[key]) { m.pins[key].remove(); m.pins[key] = null; }
  if (!sp) return null;
  const kind = sp === X.S.basin ? "basin" : "posy";
  m.pins[key] = wearFrame(m.a.el, sp, 0, 0, key === "hand" ? kind : key, f);
  Object.assign(m.pins[key], { sp, kind });
  place(m, m.f);
  return m.pins[key];
}
function place(m, f) {
  m.f = f;
  const p = m.pins.hand;
  if (!p) return;
  const [hx, hy] = px2(m.hands[f] || m.carry), basin = p.kind === "basin";
  p.style.left = `${hx + 1 - (basin ? p.sp.w / 2 + 2 : 9)}px`;
  p.style.top = `${hy + 1 - (basin ? 6 : 17)}px`;
  if (m.glow) { m.glow.style.left = `${hx + 1 - 22}px`; m.glow.style.top = `${hy + 1 - 30}px`; }
}
const pose = (X, m, f, dir) => { X.C.pose(m.a, f, dir); place(m, f); };
const holdFor = async (X, m, f, ms, dir) => { pose(X, m, f, dir); return $(X.C.wait(ms)); };
const posyF = (m, f) => { if (m.pins.hand) setFrame(m.pins.hand, m.pins.hand.sp, f); };
async function dropAt(X, m, k, x, d) {
  const L = X.legs[k];
  m.g = k;
  await $(X.C.drop(m.a, L, x != null ? onLeg(L, x) : L.x0, d || legDir(L)));
  pose(X, m, G.stand);
  return true;
}
// Walk on along the route to leg k at x (hopping between cards); on ice the
// first long walk of the sequence has its one slip.
const walkOn = async (X, m, k, x) => {
  const slip = () => !!X.look.slip && !X.slipped && (X.slipped = true);
  await $(walkRoute(X.C, X.legs, m, k, x, { slip }));
  place(m, G.stand);
  return true;
};
// Off: to the end of this leg in direction d, then a jump off the screen.
async function off(X, m, d, speed) {
  const L = X.legs[m.g];
  d = d || legDir(L);
  await $(X.C.walk(m.a, L, d === legDir(L) ? L.x1 : L.x0, speed));
  return X.C.exit(m.a, d);
}
// Points on the cards (viewport px).
const fieldPt = (X, k) => { const b = firstBox(X.st.field), sp = k === "olive" ? X.S.olive : X.S.clump; return b && b.x + fieldLeft(b, sp, k) + sp.w / 2; };
const doorPt = (X) => { const b = firstBox(X.st.bunch); return b && b.x + b.w / 2; };
// The saucer stands on the door card 30 px in from the bunch's corner.
const saucerX = (c, S) => c.left + c.width - 14 - S.bunch.w / 2 - 30;
// Where she stoops at the door corner: by the bunch, or in a storm by the saucer.
function doorStand(X, L) {
  const d = legDir(L), dx = doorPt(X);
  if (dx == null) return (L.x0 + L.x1) / 2;
  return onLeg(L, X.ctx.family === "storm" ? dx - 30 - d * 16 : dx - d * 14);
}
// Before the script: the field leg made long enough to reach the two clumps
// and the olive, the door leg to reach the door corner (with room beside
// her for the seller at dusk). A card off the route keeps its beat out.
function reach(X) {
  const { legs, st } = X, span = (L, lo, hi) => (legDir(L) > 0 ? stretchLeg(L, lo, hi) : stretchLeg(L, hi, lo));
  if (X.kf >= 0 && st.field && !st.field.dead && !st.field.data.none) {
    const xs = ["a", "b", "olive"].map((k) => fieldPt(X, k)).filter((v) => v != null);
    if (xs.length) span(legs[X.kf], Math.min(...xs) - 30, Math.max(...xs) + 30);
  }
  const dx = doorPt(X);
  if (X.kd >= 0 && dx != null) span(legs[X.kd], dx - 110, dx + 30);
}

// The bell swings once; one stroke rises from the gable, never past the
// keep-clear line (none without the room).
async function bell(X) {
  const { run, st, S, C } = X, d = st.bell, s = d && !d.dead && d.data.spots[0];
  if (!s) return true;
  for (const f of [1, 2, 1, 0]) { spotFrame(d, s, f); if (!(await C.wait(320))) return false; }
  const box = d.boxes.get(s.el), up = box ? Math.min(30, (box.card.room || 0) - S.bell.h - 8) : 0;
  if (box && s.x0 != null && up >= 10) rise(run, box.el, S.ding, s.cx - box.x, s.y0 - box.y + 4, { up, ms: 1800, dx: 0 });
  return true;
}
const handPt = (m) => { const [hx, hy] = px2(m.hands[m.f] || m.carry); return onActor(m.a, [hx, hy + 4]); };
// The ribbon's tail flutters (posy 4 and 5) while she holds it.
const flutter = (X, m) => { const p = m.pins.hand; return p ? X.run.loop(p.querySelector("img"), X.S.posy.w, X.P.sway >= 2 ? 600 : 1800, 2, 4) : null; };
// Room above her card for the bunch held up and its halo (else she holds it
// at the chest): the keep-clear line is not crossed.
const upRoom = (X, m) => { const L = X.legs && X.legs[m.g], r = L && L.c ? L.c.room : null; return r == null || r >= m.a.h + 24; };
// Holding the bunch up for ms: only the ribbon moves (the halo when fair).
async function raise(X, m, ms, halo) {
  const { run, P, C } = X, up = upRoom(X, m);
  pose(X, m, up ? P.raise : G.tie);
  const fl = flutter(X, m);
  if (halo && up && m.pins.hand) {
    m.a.el.fl.insertAdjacentHTML("afterbegin", glowHtml(44, 0, 0));
    m.glow = m.a.el.fl.firstElementChild;
    m.glow.style.opacity = "0";
    place(m, m.f);
    run.fx(m.glow, [{ opacity: 0 }, { opacity: 1 }], { duration: 2000, fill: "forwards" });
  }
  const ok = await C.wait(ms);
  if (fl) fl.cancel();
  posyF(m, 4);
  if (!ok) throw STOP;
  return true;
}
const lowerHalo = (X, m) => { if (m.glow) X.run.fx(m.glow, [{ opacity: 1 }, { opacity: 0 }], { duration: 2000, fill: "forwards" }); };
// The look at the sun: a nod (fair), a shrug (cloud), a plain look.
async function skyLook(X, m) {
  const { run, P } = X;
  await holdFor(X, m, G.look, 1200);
  if (P.look === "shrug") { pose(X, m, G.tie); run.fx(m.a.el.sq, [0, -2, 0].map((y) => ({ transform: `translateY(${y}px)` })), { duration: 300 }); await $(X.C.wait(400)); }
  return true;
}

// ---- the scenes (legs on the cards; X.kf the field leg, X.kd the door leg, -1 off the route)
const SCENES = {
  // Morning: the bunch is made, then the hinge: held up, and the birds hush.
  async gather(X) {
    const { C, st, P, S, run, ctx } = X, m = person(X, "gatherer");
    flights(X, P.flights, 2000);
    // the field off the route: she comes with the bunch already made
    const made = P.field !== "none" && X.kf < 0, kf = Math.max(0, X.kf), L = X.legs[kf], d = legDir(L);
    if (made) hold(X, m, S.posy, 4);
    await dropAt(X, m, kf);
    if (made) await walkOn(X, m, kf, (L.x0 + L.x1) / 2);
    else if (P.field === "none") {
      await walkOn(X, m, kf, (L.x0 + L.x1) / 2);
      for (let f = 0; f < 4; f++) { await holdFor(X, m, G.tie, 250); if (!m.pins.hand) hold(X, m, S.posy, f); else posyF(m, f); await holdFor(X, m, G.stand, 250); }
    } else {
      const first = Math.random() < 0.5 ? "a" : "b", second = first === "a" ? "b" : "a";
      const order = [first, second].sort((p, q) => (fieldPt(X, p) - fieldPt(X, q)) * d);
      const pick = async (k, frames, gap) => {
        const x = fieldPt(X, k);
        if (x == null) return;
        await walkOn(X, m, kf, x - d * 16);
        for (const f of frames) {
          await holdFor(X, m, G.stoop, gap);
          if (!m.pins.hand) hold(X, m, S.posy, f, "hand"); else posyF(m, f);
        }
        puff(run, x, L.y - 10, { n: 2, spread: 6, colour: ES_PAL.W, parent: st.field.g });
        setDecor(st.field, k, 1);
        pose(X, m, G.stand);
      };
      await pick(order[0], [0], 700);
      await pick(order[1], [1, 2], 500);
      const ox = fieldPt(X, "olive");
      if (ox != null) {
        await walkOn(X, m, kf, ox - d * 26);
        pose(X, m, G.reach);
        const ob = firstBox(st.field), oe = ob && ob.el.querySelector('[data-k="olive"]');
        if (oe) run.fx(oe.firstChild, [0, 2, 0].map((y) => ({ transform: `translateY(${y}px)` })), { duration: 300 });
        await $(C.wait(700));
        setDecor(st.field, "olive", 1);
        posyF(m, 3);
      }
    }
    if (!made) {
      if (ctx.band === "hot") await holdFor(X, m, G.look, 600);
      await holdFor(X, m, G.tie, ctx.band === "freezing" ? 1500 : 900);
      if (ctx.band === "freezing") { const p = handPt(m); breath(run, p.x, p.y - 6); }
      posyF(m, 4);
    }
    await skyLook(X, m);
    // the hinge: past the sun's highest, nothing stirs
    if (!(await hush(X))) throw STOP;
    await raise(X, m, 4000);
    await holdFor(X, m, G.tie, 600);
    return off(X, m);
  },
  // The Hour (ctx.noon): the bunch held up to the sun; nothing stirs.
  async hora(X) {
    const { C, st, P, S, legs } = X, m = person(X, "gatherer", { speed: 45 });
    const onBell = st.roles.bell && Math.random() < 0.5 ? legOnCard(legs, st.roles.bell) : -1, k = onBell >= 0 ? onBell : Math.max(0, X.kf), L = legs[k];
    // one sequence in three the seller stands on another leg, his basin set down
    // in front of him; he does not move either, and goes once she has gone
    let seller = null;
    const k2 = P.seller ? legs.findIndex((g, i) => i !== k) : -1;
    if (k2 >= 0) {
      const L2 = legs[k2], d2 = -legDir(L2), x = onLeg(L2, (L2.x0 + L2.x1) / 2), s = person(X, "seller");
      seller = safe(async () => {
        await dropAt(X, s, k2, x, d2);
        pose(X, s, SL.stand, d2);
        const b = C.actor(S.basin, NAMES.basin.name), bx = x + d2 * 20, at = C.at(b, bx, L2.y);
        C.place(b, bx, L2.y, 1); C.pose(b, 0);
        await $(C.move(b.el, [{ ...at, opacity: 0 }, { ...at, opacity: 1 }], 600));
        return { s, b };
      });
    }
    hold(X, m, S.posy, 4);
    await dropAt(X, m, k);
    await walkOn(X, m, k, (L.x0 + L.x1) / 2);
    await raise(X, m, 11000, P.halo);
    await holdFor(X, m, G.tie, 1000);
    lowerHalo(X, m);
    const gone = safe(off(X, m)), r = seller && (await seller);
    if (r && (await C.wait(800))) {
      r.b.el.remove();
      hold(X, r.s, S.basin, 0);
      await safe(off(X, r.s, -legDir(legs[k2])));
    }
    return gone;
  },
  // Afternoon: the stillness ends with the bell; the new bunch goes up.
  async home(X) {
    const { C, st, P, S, run } = X;
    await $(C.wait(1500));
    await $(bell(X));
    await $(C.wait(1200));
    setMood(run, st, "chirp");
    flights(X, P.flights, 600);
    await $(C.wait(1000));
    const m = person(X, "gatherer"), kd = X.kd;
    if (kd < 0) {
      // the door card off the route: the new bunch is up before she comes; she carries the dry one away
      await bunchTo(run, st, S, 0);
      settleBunch(run, st);
      hold(X, m, S.posy, 6);
      await dropAt(X, m, 0);
      return $(walkOff(C, X.legs, m));
    }
    hold(X, m, S.posy, 4);
    await dropAt(X, m, 0);
    await walkOn(X, m, kd, doorStand(X, X.legs[kd]));
    if (Math.random() < 0.5) await holdFor(X, m, G.look, 1000);
    pose(X, m, G.stoop);
    await $(C.wait(450));
    await bunchTo(run, st, S, 0);
    posyF(m, 6);
    await $(C.wait(450));
    settleBunch(run, st);
    await holdFor(X, m, G.tie, 1000);
    if (P.palm) { await holdFor(X, m, G.look, 1200); return off(X, m, null, m.a.speed * 1.5); }
    return off(X, m);
  },
  // Dawn: the street seller with his basin of bunches; a sale.
  async stalls(X) {
    const { C, S, legs } = X, L = legs[0], d = legDir(L), s = person(X, "seller"), g = person(X, "gatherer");
    const waiting = Math.random() < 1 / 3, mid = (L.x0 + L.x1) / 2;
    hold(X, s, S.basin, 0);
    const herIn = async () => { await dropAt(X, g, 0, L.x1, -d); return walkTo1(X, g, mid + d * 50); };
    if (waiting) await herIn();
    await dropAt(X, s, 0, L.x0, d);
    await $(C.walk(s.a, L, onLeg(L, mid - (waiting ? 0 : 6))));
    pose(X, s, SL.stand);
    hold(X, s, null);
    // the basin set down 20 px in front of him, clear of his legs
    const b = C.actor(S.basin, NAMES.basin.name);
    C.place(b, s.a.x + d * 20, L.y, 1); C.pose(b, 0);
    await $(C.wait(800));
    hold(X, s, S.posy, 4);
    pose(X, s, SL.offer);
    if (!waiting) await herIn();
    if (Math.random() < 0.5) { await holdFor(X, s, SL.stand, 500); await holdFor(X, s, SL.offer, 600); }
    pose(X, g, G.stand, -d);
    // the sale: the bunch across, the coin back into the basin
    const from = handPt(s);
    hold(X, s, null);
    pose(X, s, SL.stand);
    await $(X.C.toss(S.posy, 4, from, handPt(g), 14, 800));
    hold(X, g, S.posy, 4);
    await holdFor(X, g, G.hold, 800);
    pose(X, g, G.stand);
    await $(X.C.toss(S.coin, 0, handPt(g), { x: b.x, y: L.y - 6 }, 12, 700, { spin: 540 }));
    await $(C.wait(400));
    b.el.remove();
    hold(X, s, S.basin, 0);
    pose(X, s, G.stand, d);
    // she walks on, he goes the other way
    await Promise.all([off(X, g, -d), C.wait(300).then((ok) => ok && off(X, s, d))]);
  },
  // Dusk: the new bunch straightened; the seller goes home; the birds settle.
  async evening(X) {
    const { C, st, S, run } = X, door = X.kd >= 0, k = door ? X.kd : 0, L = X.legs[k], d = legDir(L), m = person(X, "gatherer");
    const at = door ? doorStand(X, L) : onLeg(L, (L.x0 + L.x1) / 2);
    await dropAt(X, m, k);
    await walkOn(X, m, k, at);
    if (door) { await holdFor(X, m, G.stoop, 800); settleBunch(run, st); }
    pose(X, m, G.tie);
    // he comes from the side with room and stops 44 px from her, facing her
    const sg = Math.abs(onLeg(L, at + d * 44) - (at + d * 44)) < 1 ? d : -d, s = person(X, "seller");
    hold(X, s, S.basin, 1);
    await dropAt(X, s, k, sg === d ? L.x1 : L.x0, -sg);
    await $(C.walk(s.a, L, onLeg(L, at + sg * 44)));
    pose(X, s, SL.stand, -sg);
    await $(C.hold([[s.a, SL.stand, -sg], [m.a, G.tie, sg]], 700));
    pose(X, s, 1, sg);
    const sOff = safe(off(X, s, sg));
    await $(C.wait(1200));
    return Promise.all([sOff, off(X, m, -sg)]);
  },
  // The evening: the new bunch by a lit doorway; she looks at it by lamp.
  async night(X) {
    const m = person(X, "gatherer"), kd = X.kd;
    await dropAt(X, m, 0);
    if (kd < 0) return $(walkOff(X.C, X.legs, m));
    await walkOn(X, m, kd, doorStand(X, X.legs[kd]));
    await holdFor(X, m, G.stoop, 800);
    await holdFor(X, m, G.stand, 400);
    return off(X, m);
  },
  // The small hours: the seller sets out by lamp with the full basin.
  async vigil(X) {
    const { C, st, legs, run } = X, s = person(X, "seller");
    hold(X, s, X.S.basin, 0);
    await dropAt(X, s, 0);
    for (let k = 0; k < legs.length; k++) {
      if (k) { s.g = k; await $(legHop(C, s.a, legs[k])); }
      const L = legs[k], nest = spotsOf(st).find((q) => q.el === L.c.el && q.cx != null);
      if (nest) {
        await $(C.walk(s.a, L, onLeg(L, nest.cx)));
        spotFrame(st.nests, nest, 0);
        run.later(900, () => { if (st.mood === "asleep" && !run.dead) spotFrame(st.nests, nest, st.bo.snow ? N.snowed : N.asleep); });
      }
      await $(C.walk(s.a, L, L.x1));
    }
    return C.exit(s.a, legDir(legs[legs.length - 1]));
  },
};
const walkTo1 = (X, m, x) => $(X.C.walk(m.a, X.legs[m.g], onLeg(X.legs[m.g], x)));
// Storm and exceptional weather: no picking, no sale. She goes straight to
// the door card; in a storm a leaf of the bunch smoulders in a saucer. With
// the door card off the route that is done before she comes, and she only
// crosses.
async function wild(X) {
  const { C, st, P, S, run, ctx } = X, sc = P.scene, storm = ctx.family === "storm";
  if (sc === "home") { await $(C.wait(1200)); await $(bell(X)); setMood(run, st, "hunched"); }
  let sDone = true;
  if ((sc === "stalls" || sc === "vigil" || sc === "evening") && P.seller) {
    const s = person(X, "seller");
    hold(X, s, S.basin, sc === "evening" ? 1 : 0);
    sDone = C.wait(1500).then((ok) => ok && safe(async () => { await dropAt(X, s, 0); return off(X, s); }));
  }
  const m = person(X, "gatherer"), door = X.kd >= 0, k = door ? X.kd : 0, L = X.legs[k];
  if (sc !== "evening" && sc !== "night" && sc !== "vigil") hold(X, m, S.posy, 4);
  const atDoor = async () => {
    if (sc === "home" && !storm) { await bunchTo(run, st, S, 0); posyF(m, 6); settleBunch(run, st); }
    if (storm) {
      if (st.bunch && st.bunch.data.f === 0) { st.leafBurnt = true; await bunchTo(run, st, S, 2); }
      laySaucer(run, S, st);
    }
  };
  if (!door) await atDoor();
  await dropAt(X, m, k);
  await walkOn(X, m, k, door ? doorStand(X, L) : (L.x0 + L.x1) / 2);
  if (door) { pose(X, m, G.stoop); await $(C.wait(900)); await atDoor(); }
  if (storm) {
    await holdFor(X, m, G.look, 1500);
    await holdFor(X, m, G.tie, door ? 4200 : 1200);
  } else await holdFor(X, m, G.tie, 1200);
  return Promise.all([off(X, m), sDone]);
}
// No cards to walk on: she strolls along the bottom edge with the bunch (in
// the small hours the seller with his basin).
function stroll(X0) {
  const { run, st, P, side, S } = X0;
  return castPass(run, { side, legs: null }, async (C) => {
    const X = { ...X0, C, air: new Set(), legs: null }, vigil = P.scene === "vigil", m = person(X, vigil ? "seller" : "gatherer");
    if (vigil) hold(X, m, S.basin, 0);
    else hold(X, m, S.posy, P.scene === "evening" || P.scene === "night" ? 6 : 4);
    if (P.scene === "home") { await C.wait(1500); setMood(run, st, "chirp"); }
    if (P.scene !== "hora") return C.stroll(m.a, side, 9000).then(() => P.scene === "gather" && setMood(run, st, "still"));
    const y = innerHeight - 2, x = innerWidth / 2;
    C.place(m.a, x, y, side);
    pose(X, m, P.raise);
    if (!(await C.wait(8000))) return;
    pose(X, m, -1);
    await C.move(m.a.el, [C.at(m.a, x, y), C.at(m.a, side > 0 ? innerWidth + m.a.w : -m.a.w, y)], 6000);
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.es || (run.es = { seq: 0, side: Math.random() < 0.5 ? 1 : -1 });
  const P = plan(ctx, st.seq++), side = (st.side = -st.side), look = LOOKS.of(ctx);
  if (!(await run.settle(1500))) return;
  setup(run, S, ctx, P, st);
  st.awake = P.awake;
  st.bo = { band: ctx.band, snow: ctx.family === "snow" };
  setMood(run, st, P.birds);
  const X0 = { run, S, ctx, P, st, side, look };
  const want = new Set([st.fieldEl, st.doorEl].filter(Boolean));
  const legs = routeVia(run, { side, room: 48, ...(want.size ? { want } : {}) });
  if (!legs) await stroll(X0);
  else {
    const air = new Set();
    await castPass(run, { side, legs, pad: 26, stand: G.stand, halt: () => { air.forEach((e) => e.remove()); air.clear(); } }, async (C, legs) => {
      const X = { ...X0, C, legs, air, kf: legOnCard(legs, st.fieldEl), kd: legOnCard(legs, st.doorEl) };
      reach(X);
      try { await (P.work ? SCENES[P.scene] : wild)(X); } catch (e) { if (e !== STOP) throw e; }
    });
  }
  await run.sleep(1200);
}

defineSeason({
  id: "dia-da-espiga-pt",
  name: "Dia da Espiga",
  since: "0.2.8",
  about: "On Ascension Thursday people pick a small bunch in the fields: wheat for bread, olive for peace, poppies for love, daisies for gold and silver. It hangs indoors for a year.",
  cultures: ["portugal"],
  date: DATE.westernEaster(39),
  region: "nationwide",
  // one day: no lead-up, no afterglow
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the woman gathering the bunch", select: '[data-sf-actor="gatherer"]' },
    decor: { name: "the birds in their nests", id: "espiga-nests", min: 1 },
  },
  internals: { ART, sprites, GATHERER, SELLER, NEST, CLUMP, OLIVE, BUNCH, POSY, BELL, BASIN, SAUCER, G, N, sceneOf, plan, birdStep, rolesOf, noonOf, awakeOf },
});
} // end of the show's own code
}

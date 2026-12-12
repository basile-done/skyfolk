// Skyfolk 0.3.0, show file "een-april-brielle-nl": built from src/seasons/een-april-brielle-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "een-april-brielle-nl";
export const helpers = ["diary","doors","props","route","spots","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, blank, bob, byTop, cardLeg, cardSpots, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeFrame, fadeIn, fadeOut, firstBox, follow, fr, frameHtml, grid, lampsLit, lazyArt, legDir, legOnCard, line, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, propLive, propSet, puff, route, routeToCard, setDecor, shadesAt, shadesOn, skyLook, snowTop, spotFrame, stamp, steadyGlowHtml, sway, throughDoor, walkOff, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// een-april-brielle-nl: 1 april in Brielle (Zuid-Holland; 1 April with its chalk night: on the evening of 31 March two youngsters chalk spirals, stars, hearts and suns on a shop window and on house windows standing on the cards, and finish in the small hours; in the morning the shopkeeper comes out with bucket and sponge, reads the window, chuckles and wipes one mark off; in the afternoon a craft stall; at dusk the window is washed clean; all day a pair of lost spectacles lies on a card, and a passer-by peers through them and lays them back; rain washes the chalk off by itself)
//
// What the date has seen is kept on the card (diaryOf): how many marks the
// shop window and each house window carry, whether the window was washed
// or the rain took the chalk. Each sequence plays one scene; on 1 April the
// day's scene and the spectacles take turns. The chalk marks are pictures
// only (a sun, a heart, a star, a wave, a spiral, a pair of spectacles).

// ---- art
const EAB_PAL = {
  ...PAL, K: "#9a4a32", j: "#5b2c1e", T: "#5d6570", t: "#b4bcc6", h: "#e9e1cf", H: "#cfc4ad", // brick, its shade; stone, its light; plaster, its shade
  N: "#26384a", L: "#e3a93f", c: "#f4f2ea", C: "#cfd3d6", O: "#5e3d22", G: "#2f5d46", A: "#dfe7ea", // dark pane, lit pane; chalk, chalk run thin, the shadow round a mark; door green; apron
  E: "#5d7a3a", F: "#3b3340", m: "#efe2bd", M: "#c98b2b", q: "#79aae6", Y: "#e6c04a", i: "#d5ecf7", // moss; felt; awning cream, ochre; water; sponge; ice, lens
};
// the people: H hair, c cap, J jacket, L legs (the apron is A)
const WHO = {
  jongA: { H: "#3b2a20", c: "#26384a", J: "#2f8f86", L: "#3a3f4a" },
  jongB: { H: "#d9b36a", c: "#5b2c1e", J: "#7a4b7a", L: "#3a3a44" },
  winkelier: { H: "#9a9ea6", c: "#9a9ea6", J: "#5d6570", L: "#3b3340" },
  passant: { H: "#5b2c1e", c: "#3b3340", J: "#5d7a3a", L: "#3b3340" },
  passantB: { H: "#8a5a34", c: "#e9e1cf", J: "#c98b2b", L: "#5d4a3a" },
};
const palOf = (k) => ({ ...EAB_PAL, ...WHO[k] });

// A figure, 18 × 21, facing right. o: kid (three rows shorter), hat
// ("cap" | "hair" | "scarf"), apron, skirt, legs [a, b] | "tuck",
// arm (a path from the shoulder), item in the hand (chalk, sponge, specs),
// bend, lean, laugh.
const ARMS = {
  side: [[0, 0], [1, 1], [1, 2], [1, 3], [1, 4]], high: [[0, 0], [1, -1], [2, -2], [3, -3], [4, -4]], low: [[0, 0], [1, 0], [2, 1], [3, 2], [4, 3]],
  out: [[0, 0], [1, 0], [2, 0], [3, 0], [4, -1]], shrug: [[0, 0], [1, -1], [1, -2], [2, -3]], up: [[0, 0], [1, -1], [1, -2], [1, -3], [1, -4]],
  head: [[0, 0], [1, -1], [2, -2], [2, -3], [2, -4], [1, -5], [0, -6]], peer: [[0, 0], [1, -1], [2, -2], [2, -3]], chest: [[0, 0], [0, 1], [-1, 2]],
  down: [[0, 0], [1, 1], [1, 2], [2, 3], [2, 4], [2, 5], [2, 6]],
};
function person(o = {}) {
  const g = grid(18, 21), [P, H, V] = pen(g), t = o.kid ? 3 : 0, b = o.bend ? 2 : 0;
  const y0 = t + b, hx = 4 + (o.lean ? 1 : 0) + b, hat = o.hat || "hair";
  const ty = t + 6, ly = o.kid ? 15 : 14; // the torso's first row, the legs' first row
  // the head: hair or a hat, the face (eyes "sksks"), the back of the head
  H(hx + 1, hx + 5, y0, hat === "cap" ? "c" : "H"); H(hx, hx + 6, y0 + 1, hat === "cap" ? "c" : "H");
  for (let y = y0 + 2; y <= y0 + 5; y++) H(hx + 1, hx + 6, y, "s");
  V(hx, y0 + 2, y0 + 4, hat === "scarf" ? "c" : "H");
  if (hat === "scarf") V(hx + 1, y0 + 2, y0 + 5, "c");
  P(hx + 3, y0 + 3, "k"); P(hx + 5, y0 + 3, "k");
  if (o.laugh) H(hx + 4, hx + 5, y0 + 5, "a");
  // the torso (and the apron)
  for (let y = ty + b; y < ly; y++) H(4 + b, 9 + b, y, "J");
  if (o.apron) for (let y = ty + 2 + b; y < ly; y++) H(7 + b, 9 + b, y, "A");
  const lg = o.legs || [0, 0];
  if (lg === "tuck") { H(5, 9, ly, "L"); H(5, 6, ly + 1, "L"); H(8, 9, ly + 1, "L"); H(4, 6, ly + 2, "a"); H(8, 10, ly + 2, "a"); }
  else {
    const n = 20 - ly, [a, c] = lg;
    for (let y = ly; y < 20; y++) { const k = (y - ly) / Math.max(1, n - 1), A = Math.round(a * k), B = Math.round(c * k); H(5 + A, 6 + A, y, "L"); H(8 + B, 9 + B, y, "L"); }
    H(5 + a, 7 + a, 20, "a"); H(8 + c, 10 + c, 20, "a");
  }
  if (o.skirt && lg !== "tuck") for (let y = ly; y <= 17; y++) H(4, 10, y, "J");
  const path = ARMS[o.arm || "side"], sx = 10 + b, sy = ty + 1 + b, [lx, ly2] = path[path.length - 1], X = sx + lx, Y = sy + ly2;
  path.forEach(([dx, dy], i) => P(sx + dx, sy + dy, i === path.length - 1 ? "s" : "J"));
  if (o.item === "chalk") { P(X + 1, Y, "n"); P(X + 1, Y - 1, "n"); }
  if (o.item === "sponge") { H(X + 1, X + 2, Y, "Y"); H(X + 1, X + 2, Y - 1, "Y"); }
  if (o.item === "specs") { P(X, Y - 1, "k"); P(X + 1, Y - 1, "i"); P(X + 2, Y - 1, "k"); P(X + 3, Y - 1, "i"); P(X + 4, Y - 1, "k"); }
  return out(g);
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
// 0-3 walk, 4 jump, 5 slip, 6 stand, 7 reach high, 8 reach low, 9 laugh,
// 10 palm out, 11 shrug, 12 bend down, 13 spectacles held up (peering
// through them), 14 scratch the head, 15 lean in and read, 16 rub the hands
const FR = { stand: 6, high: 7, low: 8, laugh: 9, palm: 10, shrug: 11, bend: 12, peer: 13, scratch: 14, read: 15, rub: 16 };
const figure = (base, tool) => [
  ...W4.map((legs) => ({ ...base, legs })), { ...base, legs: "tuck", arm: "up" }, { ...base, legs: [-2, 2], arm: "up" }, base,
  { ...base, arm: "high", item: tool }, { ...base, arm: "low", item: tool }, { ...base, arm: "up", laugh: 1 }, { ...base, arm: "out" }, { ...base, arm: "shrug" },
  { ...base, bend: 1, arm: "down" }, { ...base, arm: "peer", item: "specs" }, { ...base, arm: "head" }, { ...base, lean: 1, arm: "side" }, { ...base, arm: "chest" },
].map(person);
const JONG = figure({ kid: 1, hat: "cap" }, "chalk"), JONG_B = figure({ kid: 1, hat: "hair" }, "chalk");
const WINKELIER = figure({ hat: "hair", apron: 1 }, "sponge"), PASSANT = figure({ hat: "hair" }), PASSANT_B = figure({ hat: "scarf", skirt: 1 });

// The chalk marks: six pictures, each 5 × 5 (the spiral 7 × 5, the
// spectacles 7 × 3), in the order they are drawn on the shop window:
// high, low, high, low … Slots on the pane (art, its top left).
const GLYPHS = {
  zon: ["c.c.c", ".ccc.", "ccccc", ".ccc.", "c.c.c"],
  hart: [".c.c.", "ccccc", "ccccc", ".ccc.", "..c.."],
  ster: ["..c..", "ccccc", ".ccc.", ".c.c.", "c...c"],
  golf: [".....", ".c...", "c.c.c", "...c.", "....."],
  spiraal: ["ccccccc", "c.....c", "c.ccc.c", "c.c...c", "c.ccccc"],
  bril: ["ccc.ccc", "c.ccc.c", "ccc.ccc"],
};
const ORDER = ["zon", "hart", "ster", "golf", "spiraal", "bril"];
const SLOTS = [[1, 1], [1, 7], [8, 1], [8, 7], [14, 2], [14, 8]];
const PANE = { x: 15, y: 8, w: 22, h: 13 }, MAX = 6;
// a layer of marks: the first n of list at their slots, each chalk line
// edged in dark (O) so it still reads on a lit yellow pane; run: smeared
// down and thinned (the rain); streaks: what is left after rain
const shadowed = (rows) => rows.map((r, y) => [...r].map((ch, x) => (ch !== "." ? ch
  : [[0, -1], [0, 1], [-1, 0], [1, 0]].some(([dx, dy]) => (rows[y + dy] || "")[x + dx] === "c") ? "O" : ".")).join(""));
function marks(w, h, list, slots, n, mode) {
  let rows = blank(w, h);
  if (mode === "streaks") {
    const g = rows.map((r) => [...r]);
    for (const [x, y0, y1] of [[3, 2, 6], [9, 4, 9], [16, 1, 5], [12, 7, 11]]) for (let y = y0; y <= y1 && y < h && x < w; y += 1 + (y % 2)) g[y][x] = "C";
    return out(g);
  }
  for (let k = 0; k < n; k++) rows = stamp(rows, GLYPHS[list[k]], slots[k][0], slots[k][1]);
  if (mode !== "run") return shadowed(rows);
  const g = blank(w, h).map((r) => [...r]);
  rows.forEach((r, y) => [...r].forEach((ch, x) => {
    if (ch === ".") return;
    for (let d = 0; d < (x % 3 ? 2 : 4) && y + d < h; d++) g[y + d][x] = d ? "C" : x % 2 ? "C" : "c";
  }));
  return out(g);
}
// 0-6 marks, 7-12 one to six marks running, 13 streaks
const KRIJT = [
  ...Array.from({ length: MAX + 1 }, (_, n) => marks(PANE.w, PANE.h, ORDER, SLOTS, n)),
  ...Array.from({ length: MAX }, (_, n) => marks(PANE.w, PANE.h, ORDER, SLOTS, n + 1, "run")), marks(PANE.w, PANE.h, ORDER, SLOTS, 0, "streaks"),
];
const kOf = (n, P) => (n > 0 ? n : P.chalk === "streaks" ? 13 : 0);

// The shop front, 40 × 28: plaster under a stone cornice, a brick plinth,
// the green door (0 shut, 1 ajar, 2 open, 3 the shopkeeper standing in it)
// and the shop window on a sill. Frames: lit × 4 + door.
const DOOR_X = 8, EMMER_X = 25; // the door's centre, where the bucket stands (art)
function winkel(door, lit) {
  const g = grid(40, 28), [P, H, V] = pen(g), glass = lit ? "L" : "N";
  H(0, 39, 0, "t"); H(1, 38, 1, "T"); H(2, 37, 2, "t");
  for (let y = 3; y <= 27; y++) { H(2, 37, y, "h"); P(2, y, "H"); P(37, y, "H"); }
  for (let y = 23; y <= 27; y++) { H(2, 37, y, "K"); if (y % 2) for (let x = 3 + (y % 4 === 1 ? 2 : 0); x < 37; x += 4) P(x, y, "j"); }
  H(3, 13, 5, "T"); V(3, 6, 27, "T"); V(13, 6, 27, "T");
  for (let y = 6; y <= 27; y++) H(4, 12, y, "G");
  if (door === 0) { for (const [y0, y1] of [[8, 15], [18, 25]]) { H(6, 10, y0, "j"); H(6, 10, y1, "j"); V(6, y0, y1, "j"); V(10, y0, y1, "j"); } P(11, 17, "y"); }
  else {
    const w = door === 1 ? 3 : 8;
    for (let y = 6; y <= 27; y++) H(5, 4 + w, y, lit ? "L" : "N");
    if (door === 1) V(8, 6, 27, "j");
    if (door === 3) {
      H(6, 10, 10, "T"); for (let y = 11; y <= 14; y++) H(6, 10, y, "s"); P(6, 11, "T"); P(8, 12, "k"); P(10, 12, "k");
      for (let y = 15; y <= 23; y++) H(6, 10, y, "J"); for (let y = 16; y <= 23; y++) H(8, 10, y, "A"); for (let y = 24; y <= 27; y++) { P(7, y, "F"); P(9, y, "F"); }
    }
  }
  H(PANE.x - 1, PANE.x + PANE.w, PANE.y - 1, "G"); H(PANE.x - 1, PANE.x + PANE.w, PANE.y + PANE.h, "G");
  V(PANE.x - 1, PANE.y, PANE.y + PANE.h - 1, "G"); V(PANE.x + PANE.w, PANE.y, PANE.y + PANE.h - 1, "G");
  for (let y = PANE.y; y < PANE.y + PANE.h; y++) H(PANE.x, PANE.x + PANE.w - 1, y, glass);
  if (!lit) { P(PANE.x + 2, PANE.y + 1, "T"); P(PANE.x + 3, PANE.y + 2, "T"); }
  H(PANE.x - 2, PANE.x + PANE.w + 1, PANE.y + PANE.h + 1, "t"); H(PANE.x - 1, PANE.x + PANE.w, PANE.y + PANE.h + 2, "T");
  return out(g);
}
const WINKEL = [0, 1].flatMap((lit) => [0, 1, 2, 3].map((d) => winkel(d, lit)));
const snowOn = (w, h, lines) => { const g = grid(w, h), [, H] = pen(g); for (const [x0, x1, y] of lines) H(x0, x1, y, "n"); return out(g); };
const WINKEL_SNOW = snowOn(40, 28, [[0, 39, 0], [PANE.x - 2, PANE.x + PANE.w + 1, PANE.y + PANE.h + 1]]);

// A house window in a strip of brick wall with green shutters, 16 × 18:
// frames lit × 6 + (0 clean, 1-2 marks, 3-4 those running, 5 streaks).
const RAAM_GLYPHS = ["ster", "hart"], RAAM_SLOTS = [[4, 2], [7, 8]];
function raam(k, lit) {
  const g = grid(16, 18), [P, H, V] = pen(g);
  for (let y = 0; y <= 17; y++) { H(2, 13, y, "K"); if (y % 2) for (let x = 2 + (y % 4 === 1 ? 2 : 0); x < 14; x += 4) P(x, y, "j"); }
  for (let y = 2; y <= 13; y++) { H(0, 1, y, "G"); H(14, 15, y, "G"); }
  H(3, 12, 1, "h"); H(3, 12, 13, "h"); V(3, 1, 13, "h"); V(12, 1, 13, "h");
  for (let y = 2; y <= 12; y++) H(4, 11, y, lit ? "L" : "N");
  H(2, 13, 14, "t");
  const m = marks(8, 11, RAAM_GLYPHS, RAAM_SLOTS.map(([x, y]) => [x - 4, y - 2]), k === 5 ? 0 : k > 2 ? k - 2 : k, k === 5 ? "streaks" : k > 2 ? "run" : null);
  return stamp(out(g), m, 4, 2);
}
const RAAM = [0, 1].flatMap((lit) => [0, 1, 2, 3, 4, 5].map((k) => raam(k, lit)));
const RAAM_SNOW = snowOn(16, 18, [[2, 13, 14]]);
const raamK = (n, P) => (n > 0 ? n : P.chalk === "streaks" ? 5 : 0);

// The lost spectacles lying flat, 11 × 4: 0 dry, 1 a raindrop on a lens, 2
// frosted, 3 a fleck of snow, 4 none (picked up).
const BRIL0 = [".kkk...kkk.", "kiiikkkiiik", ".kkk...kkk.", "k.........k"];
const BRIL = [BRIL0, fr(BRIL0, { 1: "kiqikkkiiik" }), BRIL0.map((r) => r.replace(/k/g, "C").replace(/i/g, "n")), fr(BRIL0, { 0: ".kkk...knk." }), blank(11, 4)];
const BRIL_NONE = 4;

// The craft stall, 34 × 26: two posts, the stallholder behind the counter
// with a pot, a wooden bowl and a basket set out; 0 stands, 1 holds up a
// pot, 2 the wares under a cloth. The awning (34 × 6, 0 open, 1 rolled) is
// its own picture over the top, so it can sway in the wind.
function kraam(f) {
  const g = grid(34, 26), [P, H, V] = pen(g);
  V(1, 0, 25, "b"); V(32, 0, 25, "b");
  if (f < 2) {
    H(15, 19, 7, "H"); H(14, 20, 8, "H"); for (let y = 9; y <= 12; y++) H(15, 20, y, "s"); V(14, 9, 11, "H"); P(17, 10, "k"); P(19, 10, "k");
    for (let y = 13; y <= 15; y++) H(14, 20, y, "J");
    if (f === 1) { line(g, 21, 13, 23, 10, "J"); P(24, 9, "s"); H(23, 26, 7, "M"); H(23, 26, 8, "M"); H(24, 25, 6, "a"); }
    H(4, 7, 12, "a"); for (let y = 13; y <= 15; y++) H(4, 7, y, "M"); P(5, 13, "m");
    H(9, 12, 14, "a"); H(10, 11, 15, "a");
    H(24, 29, 13, "l"); for (let y = 14; y <= 15; y++) H(24, 29, y, "b"); P(26, 14, "l"); P(28, 15, "l");
  } else for (let y = 12; y <= 15; y++) H(3, 30, y, y === 12 ? "t" : "T");
  H(0, 33, 16, "l"); H(0, 33, 17, "b");
  for (let y = 18; y <= 25; y++) H(2, 31, y, y === 18 || y === 25 ? "M" : "m");
  return out(g);
}
const KRAAM = [0, 1, 2].map(kraam);
const LUIFEL = [
  [0, 1, 2, 3].map((y) => Array.from({ length: 34 }, (_, x) => (Math.floor(x / 3) % 2 ? "M" : "m")).join("")).concat([Array.from({ length: 34 }, (_, x) => (x % 2 ? "." : "M")).join(""), blank(34, 1)[0]]),
  ["M".repeat(34), "m".repeat(34), ...blank(34, 4)],
];
const LUIFEL_SNOW = [snowOn(34, 6, [[0, 33, 0]]), snowOn(34, 6, [[0, 33, 0]])];

// The bucket, 7 × 7: 0 water, 1 iced over, 2 tipped out, 3 empty; the lump of chalk.
const EMMER0 = ["..aaa..", ".a...a.", "ttqqqtt", ".tttTt.", ".tttTt.", ".tttTt.", "..TTT.."];
const EMMER = [EMMER0, fr(EMMER0, { 2: "ttiiitt" }), [".......", ".......", ".......", "a..ttt.", "aqtttTt", ".qtttTt", "qqq.TT."], fr(EMMER0, { 2: "ttTTTtt" })];
const KALK = [["cc.", "ccC"]];

const art = (frames, o) => ({ frames, pal: EAB_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const people = (k, F) => ({ [k]: art(F, { pal: palOf(k) }), [k + "Snow"]: over(snowTop(F, { rel: true, skip: "Yki" })), [k + "Shades"]: over(shadesOn(F, shadesAt([FR.bend]))) });
const ART = {
  ...people("jongA", JONG), ...people("jongB", JONG_B), ...people("winkelier", WINKELIER), ...people("passant", PASSANT), ...people("passantB", PASSANT_B),
  winkel: art(WINKEL, { pal: { ...EAB_PAL, J: WHO.winkelier.J } }), winkelSnow: over([WINKEL_SNOW]), krijt: over(KRIJT),
  raam: art(RAAM), raamSnow: over([RAAM_SNOW]), bril: art(BRIL), kraam: art(KRAAM, { pal: { ...EAB_PAL, H: WHO.jongB.H, J: WHO.jongB.J } }),
  luifel: art(LUIFEL), luifelSnow: over(LUIFEL_SNOW), emmer: art(EMMER), kalk: art(KALK),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// 31 March plays at dusk and at night only: the small hours are still the
// night of 30 to 31 March (a youngster walks by; no chalk yet), the evening
// is the chalk night. 1 April: the small hours finish the chalk night, the
// shopkeeper reads the window at dawn and in the morning, the craft stall in
// the afternoon, the wash at dusk and in the evening; the spectacles take
// turns with each.
const DAY_OF = ["kalk", "lezen", "lezen", "markt", "wassen", "wassen"];
function sceneOf(ctx) {
  if (ctx.part !== "day") return evening(ctx) ? "kalk" : "stil";
  return DAY_OF[cell(ctx)];
}
// how many marks the shop window carries when a date's page starts at this hour
function startOf(ctx) {
  if (ctx.part !== "day") return ctx.phase === "night" && evening(ctx) ? 3 : 0;
  return cell(ctx) === 0 ? 4 : MAX;
}
const raamOf = (n) => (n >= MAX ? 2 : n >= 3 ? 1 : 0);
const brilFrame = (ctx) => (ctx.family === "snow" ? 3 : ctx.family === "rain" || ctx.family === "storm" ? 1 : ctx.band === "freezing" ? 2 : 0);
// rain or a storm with rain (a dry thunderstorm leaves the chalk)
const rains = (ctx) => ctx.family === "rain" || (ctx.family === "storm" && ctx.condition !== "lightning");
// st: what the date has seen; seq: the window's sequence (the day's scene
// opens, the spectacles follow, in turn)
function plan(ctx, st = {}, seq = 0) {
  const f = ctx.family, main = sceneOf(ctx), day = ctx.part === "day";
  const chalk = rains(ctx) ? "run" : ctx.wet > 0 && !["snow", "exceptional"].includes(f) ? "streaks" : "keep";
  const opens = day && seq % 2 === 0 && !(main === "wassen" && st.washed);
  return {
    scene: day ? "bril" : main, opener: opens ? main : null, main, chalk,
    start: chalk === "streaks" && !day ? 0 : startOf(ctx), wash: ctx.band !== "freezing", covered: WILD(f), hurry: WILD(f),
    lit: lampsLit(ctx) && cell(ctx) !== 0, wind: windOf(ctx), warm: skyLook(ctx, { warm: true }) === "warm", bril: day, brilF: brilFrame(ctx),
    by: day && cell(ctx) === 0 ? "jongA" : "passant",
  };
}

// ---- the props of the window, kept by name: the shop front, the house
// windows, the spectacles, the stall
const phone = () => innerWidth < 600;
const shopFrame = (P, door) => (P.lit ? 4 : 0) + door;
function setup(run, S, P, D) {
  const W = run.eab, all = DECOR.forDecor(run.owner), pass = DECOR.forPass(run.owner), used = () => [W.shopEl, W.brilEl, W.kraamEl, ...(W.raamEls || [])].filter(Boolean);
  if (!propLive(W.shop)) {
    // the shop keeps its card for the date while that card is measured
    const c = all.find((k) => k.el === D.shopEl) || pickCard(pass.length ? pass : all, 150, { room: 64, own: ownCard(run), tall: 60 }) || pickCard(all, 100, { own: ownCard(run) });
    if (c) {
      W.shopEl = D.shopEl = c.el;
      W.shop = run.decorate({
        id: "eab-winkel", zone: "centre-top", at: 0.5, w: S.winkel.w, h: S.winkel.h, inset: 8, sink: 2, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut,
        data: { f: shopFrame(P, 0), k: kOf(D.st.marks, P), e: -1, lit: P.lit },
        draw: (box) => {
          const d = box.data, sp = S.winkel, ex = (EMMER_X + 1) * 2 - S.emmer.w / 2;
          box.el.innerHTML = (d.lit ? steadyGlowHtml(56, (PANE.x + 12) * 2, (PANE.y + 7) * 2, { opacity: 0.45 }) : "") + frameHtml(sp, d.f, 0, 0)
            + frameHtml(S.krijt, d.k, (PANE.x + 1) * 2, (PANE.y + 1) * 2) + (box.ctx.family === "snow" ? frameHtml(S.winkelSnow, 0, 0, 0) : "")
            + (d.e >= 0 ? frameHtml(S.emmer, d.e, ex, sp.h - S.emmer.h) : "");
        },
      });
    }
  }
  const free = (c) => !used().includes(c.el) && c.el !== ownCard(run);
  if (P.main === "markt" && !propLive(W.kraam)) {
    const c = pickCard(pass.filter(free), 120, { room: 64, own: ownCard(run) });
    if (c) {
      W.kraamEl = c.el;
      W.kraam = run.decorate({
        id: "eab-kraam", zone: "centre-top", at: 0.45, w: S.kraam.w, h: S.kraam.h + 4, inset: 8, sink: 2, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut,
        data: { f: P.covered ? 2 : 0 },
        draw: (box) => {
          const cov = box.data.f === 2, snow = box.ctx.family === "snow";
          box.el.innerHTML = frameHtml(S.kraam, box.data.f, 0, 4) + frameHtml(S.luifel, cov ? 1 : 0, 0, 4, { attrs: "data-luifel" }) + (snow ? frameHtml(S.luifelSnow, cov ? 1 : 0, 2, 6) : "");
          if (!cov && windOf(box.ctx) >= 2) sway(box.el.querySelector("[data-luifel]"), windOf(box.ctx), { origin: "50% 0%", k: 0.35 });
        },
      });
    }
  }
  if (P.main !== "markt" && propLive(W.kraam)) { DECOR.retire(W.kraam); W.kraam = null; W.kraamEl = null; }
  if (P.bril && !propLive(W.bril)) {
    const c = byTop(all, (k) => free(k) && k.width >= 90)[0];
    if (c) {
      W.brilEl = c.el;
      W.brilSpot = { el: c.el, frac: 0.62, frame: P.brilF };
      W.bril = cardSpots(run, "eab-bril", [W.brilSpot], { h: S.bril.h, sprite: () => S.bril, sink: 2 });
    }
  }
  if (!propLive(W.raam)) {
    const cs = byTop(all, (k) => free(k) && k.width >= 70).slice(0, phone() ? 1 : 3);
    if (cs.length) {
      W.raamEls = cs.map((c) => c.el);
      W.raamSpots = cs.map((c, i) => ({ el: c.el, frac: [0.22, 0.78, 0.4][i], frame: (P.lit ? 6 : 0) + raamK(D.st.ramen[i] || 0, P) }));
      W.raam = cardSpots(run, "eab-raam", W.raamSpots, { h: S.raam.h, sprite: () => S.raam, sink: 2, drawn: (box, s) => {
        if (box.ctx.family === "snow") box.el.insertAdjacentHTML("beforeend", frameHtml(S.raamSnow, 0, s.x0 - box.x + 2, s.y0 - box.y + 2));
      } });
    }
  }
}
const setRaam = (X, i) => { const s = X.W.raamSpots[i]; if (s) spotFrame(X.W.raam, s, (X.P.lit ? 6 : 0) + raamK(X.D.st.ramen[i] || 0, X.P)); };
const setChalk = (X, ms = 600) => fadeFrame(X.run, X.W.shop, kOf(X.D.st.marks, X.P), ms, "k");
const seeMarks = (X, n) => diaryMark(X.D, "marks", Math.max(0, Math.min(MAX, n)));
const seeRaam = (X, i, n) => { const r = [...(X.D.st.ramen || [])]; r[i] = n; diaryMark(X.D, "ramen", r); };
// the viewport point of art pixel (ax, ay) of the shop front, and of a slot's middle
const shopPt = (X, ax, ay) => { const b = propLive(X.W.shop) && firstBox(X.W.shop); return b && { x: b.x + (ax + 1) * 2, y: b.y + (ay + 1) * 2 }; };
const slotPt = (X, n) => shopPt(X, PANE.x + SLOTS[n][0] + 2, PANE.y + SLOTS[n][1] + 2);
// chalk dust as a mark goes on (blown aside in the wind); drips as it runs
const dust = (X, p) => p && puff(X.run, p.x, p.y, { n: 4, spread: 6, colour: EAB_PAL.c, dx: X.P.wind >= 2 ? 26 : 0, dy: 4 });
const drips = (X, p, n = 3) => { for (let k = 0; k < n && p; k++) X.run.later(k * 500, () => puff(X.run, p.x + (k - 1) * 10, p.y + 6, { n: 3, spread: 8, colour: EAB_PAL.q, dy: 10 })); };

// Rain on the glass: the marks on the shop window and the house windows run
// down and are gone (promote: the props family's chalkRun(run, d, els, o)).
async function chalkRun(X) {
  const { run, W, D, P } = X, n = D.st.marks, ramen = D.st.ramen || [];
  diaryMark(D, "rained");
  seeMarks(X, 0); diaryMark(D, "ramen", ramen.map(() => 0));
  if (n > 0 && propLive(W.shop)) { fadeFrame(run, W.shop, 6 + n, 500, "k"); drips(X, shopPt(X, PANE.x + 11, PANE.y + 6), 4); }
  (W.raamSpots || []).forEach((s, i) => { if (ramen[i] > 0) spotFrame(W.raam, s, (P.lit ? 6 : 0) + 2 + ramen[i]); });
  if (!(await run.sleep(2400))) return false;
  if (propLive(W.shop)) fadeFrame(run, W.shop, kOf(0, P), 900, "k");
  (W.raamSpots || []).forEach((s, i) => setRaam(X, i));
  return run.sleep(900);
}

// ---- the people
const dressOf = (X, kind) => (el) => LOOKS.dress(X.run, el, X.look, {
  umbrella: kind === "winkelier" ? null : kind.startsWith("jong") ? [-4, -8] : [-4, -12], // the shopkeeper's hands hold the bucket and sponge
  strips: { snow: X.S[kind + "Snow"], shades: X.S[kind + "Shades"] },
  glow: 60, mouth: [8, kind.startsWith("jong") ? 14 : 8],
});
const ACTOR = { jong: { name: "jong" }, winkelier: { name: "winkelier" }, passant: { name: "passant" } }; // data-sf-actor
function actor(X, C, kind) {
  const k = X.look.hurry ? LOOKS.HURRY : 1, name = ACTOR[kind.replace(/[AB]$/, "")].name;
  return C.actor(X.S[kind], name, { speed: (kind.startsWith("jong") ? 62 : 54) * k, cycle: 480 / k, dress: dressOf(X, kind) });
}
const hold = (C, a, f, ms, d) => $(C.hold([[a, f, d]], ms, 300));
// both walks of a pair (b may be null); false once either is stopped
const pair = (a, b) => Promise.all([a, b]).then((r) => !r.includes(false));
const slip = (X) => () => X.look.slip && !X.slipped && (X.slipped = true);
// the route over the cards to the card of el, and the leg on it
const visitRoute = (X, el) => (el ? routeToCard(X.run, el, X.side, { whole: true, room: 56 }) : null);
const legOf = (X, el) => { const c = DECOR.forPass(X.run.owner).find((k) => k.el === el); return c && cardLeg(c, X.side, 10); };
// No card to play on: one figure walks along the bottom of the screen.
function stroll(X, kind, tool) {
  return castPass(X.run, { side: X.side, legs: null }, async (C) => {
    const a = actor(X, C, kind);
    if (tool) wearFrame(a.el, X.S[tool], 22, 20, tool, 0);
    await C.stroll(a, X.side, 10000);
  });
}

// ---- the scenes
// 31 March before dawn: a youngster comes by the clean window, tosses the
// lump of chalk once, catches it and walks on.
async function stil(X) {
  const R = visitRoute(X, X.W.shopEl), p = shopPt(X, PANE.x + 11, 0);
  if (!R || !p) return stroll(X, "jongA");
  return castPass(X.run, { side: X.side, legs: R.legs }, async (C) => {
    const a = actor(X, C, "jongA"), m = { a }, d = legDir(R.legs[R.k]);
    await $(walkRoute(C, R.legs, m, R.k, p.x, { slip: slip(X) }));
    await hold(C, a, FR.stand, 600, d);
    C.pose(a, FR.high, d);
    const hand = onActor(a, [(15 + 1) * 2, (6 + 1) * 2]);
    await $(C.toss(X.S.kalk, 0, hand, hand, 26, 900));
    await hold(C, a, FR.laugh, 700, d);
    return $(walkOff(C, R.legs, m, { slip: slip(X) }));
  });
}
// The chalk night: the two come over the cards to the shop window, one
// draws high and the other low, they step back and laugh, then one more
// mark on a house window on the way. In rain the one mark runs off.
async function kalk(X) {
  const { W, D, P, run } = X, R = visitRoute(X, W.shopEl), p = shopPt(X, PANE.x + 11, 0);
  if (!R || !p) return stroll(X, "jongA", "kalk");
  const k = R.k, onRoute = (W.raamSpots || []).map((s, i) => ({ s, i, g: legOnCard(R.legs, s.el) })).filter((v) => v.g >= 0 && v.g !== k);
  const win = onRoute.find((v) => (D.st.ramen[v.i] || 0) < 2) || onRoute[0], two = R.card.width >= 200;
  return castPass(run, { side: X.side, legs: R.legs }, async (C) => {
    const A = actor(X, C, "jongA"), B = two ? actor(X, C, "jongB") : null, mA = { a: A }, mB = B && { a: B }, d = legDir(R.legs[k]);
    const go = (g, x, back) => pair(walkRoute(C, R.legs, mA, g, x, { slip: slip(X) }), mB && C.wait(700).then((ok) => ok && walkRoute(C, R.legs, mB, g, x - legDir(R.legs[g]) * back)));
    const stops = [{ g: k, x: p.x + d * 2, shop: true }, ...(win && P.chalk !== "run" ? [{ g: win.g, x: win.s.cx - legDir(R.legs[win.g]) * 14, w: win }] : [])].sort((s, t) => s.g - t.g);
    for (const s of stops) {
      await $(go(s.g, s.x, 26));
      if (s.shop) await drawShop(X, C, A, B, d);
      else await drawRaam(X, C, A, s.w, legDir(R.legs[s.g]));
      if (X.P.chalk === "run") break;
    }
    if (X.P.chalk === "run") {
      await $(C.hold([[A, FR.palm, d], ...(B ? [[B, FR.palm, d]] : [])], 1000, 300));
      await $(C.hold([[A, FR.shrug, d], ...(B ? [[B, FR.shrug, -d]] : [])], 900, 300));
    }
    return $(pair(walkOff(C, R.legs, mA, { slip: slip(X) }), mB && C.wait(500).then((ok) => ok && walkOff(C, R.legs, mB, {}))));
  });
}
async function drawShop(X, C, A, B, d) {
  const { D, P, run } = X, both = (f, g) => [[A, f, d], ...(B ? [[B, g == null ? f : g, d]] : [])];
  if (P.warm) await $(C.hold(both([FR.rub, FR.stand]), 1000, 250));
  if (P.chalk === "run") {
    // one mark under the umbrella; it runs down the wet glass and is gone
    C.pose(A, FR.high, d);
    await $(C.wait(500));
    seeMarks(X, 1); diaryMark(D, "rained");
    await setChalk(X, 500);
    dust(X, slotPt(X, 0));
    await $(C.wait(500));
    fadeFrame(run, X.W.shop, 7, 600, "k");
    drips(X, slotPt(X, 0), 4);
    await $(C.wait(2400));
    seeMarks(X, 0);
    setChalk(X, 900);
    return $(C.hold(both(FR.stand), 600, 300));
  }
  for (const [a, f] of [[A, FR.high], [B || A, FR.low]]) {
    C.pose(a, f, d);
    await $(C.wait(600));
    const n = D.st.marks;
    if (n < MAX) { seeMarks(X, n + 1); setChalk(X, 600); dust(X, slotPt(X, n)); }
    await $(C.wait(700));
    C.pose(a, FR.stand, d);
  }
  await $(C.hold(both(FR.stand, FR.stand), 900, 300));
  bob(run, A, [0, -3, 0, -3, 0], 700); if (B) bob(run, B, [0, -3, 0], 500);
  return $(C.hold(both(FR.laugh), 1000, 300));
}
async function drawRaam(X, C, A, v, d) {
  const { D } = X, n = D.st.ramen[v.i] || 0;
  C.pose(A, FR.high, d);
  await $(C.wait(600));
  if (n < 2) { seeRaam(X, v.i, n + 1); setRaam(X, v.i); dust(X, { x: v.s.cx, y: v.s.y0 + 12 }); }
  await $(C.wait(600));
  return hold(C, A, FR.laugh, 800, d);
}
// The shopkeeper comes out of the door with the bucket, sets it down at
// the window and does what the hour asks (act); then takes it in again.
function shopkeeper(X, act) {
  const { W, P, run, S } = X, L = legOf(X, W.shopEl), door = shopPt(X, DOOR_X, 0), pane = shopPt(X, PANE.x + 3, 0);
  if (!L || !door || !pane) return stroll(X, "winkelier", "emmer");
  const setDoor = (f) => propSet(run, W.shop, { f: shopFrame(P, f) }, false);
  return castPass(run, { side: X.side, legs: [L] }, async (C) => {
    const K = actor(X, C, "winkelier"), ice = !P.wash ? 1 : 0, bucket = (on) => {
      const img = K.el.querySelector('[data-look="emmer"]');
      if (on && !img) wearFrame(K.el, S.emmer, 22, 20, "emmer", X.tipped ? 3 : ice); else if (!on && img) img.remove();
    };
    C.place(K, onLeg(L, door.x), L.y, 1); C.pose(K, FR.stand, 1); K.el.style.opacity = 0;
    setDoor(1); await $(C.wait(350)); setDoor(2);
    bucket(true);
    await $(throughDoor(C, K, onLeg(L, door.x), true, { d: 1, step: 6, stand: FR.stand, ms: 450 }));
    setDoor(0);
    await $(C.walk(K, L, onLeg(L, pane.x)));
    C.pose(K, FR.bend, 1); await $(C.wait(400));
    bucket(false); setDecor(W.shop, "e", ice);
    C.pose(K, FR.stand, 1);
    await act(C, K);
    C.pose(K, FR.bend, 1); await $(C.wait(400));
    setDecor(W.shop, "e", -1); bucket(true);
    await $(C.walk(K, L, onLeg(L, door.x + 6)));
    setDoor(2);
    await $(throughDoor(C, K, onLeg(L, door.x), false, { stand: FR.stand, step: 6, ms: 450 }));
    bucket(false);
    setDoor(1); await $(C.wait(300)); setDoor(0);
  });
}
// Dawn and morning: he reads the window, scratches his head, chuckles and
// wipes one mark off (once a date). After rain: a palm out, the bucket
// tipped out, a shrug.
const lezen = (X) => shopkeeper(X, async (C, K) => {
  const { D, P, run } = X;
  await hold(C, K, FR.read, 1300, 1);
  if (P.chalk !== "keep" || D.st.marks === 0) {
    await hold(C, K, FR.palm, 1000, 1);
    setDecor(X.W.shop, "e", 2); X.tipped = true;
    const p = shopPt(X, EMMER_X + 3, 27);
    if (p) puff(run, p.x, p.y, { n: 6, spread: 10, colour: EAB_PAL.q, dx: 12 });
    return hold(C, K, FR.shrug, 900, 1);
  }
  await hold(C, K, FR.scratch, 1000, 1);
  bob(run, K, [0, -2, 0, -2, 0], 600);
  await hold(C, K, FR.laugh, 1000, 1);
  if (D.st.wiped) return hold(C, K, FR.stand, 600, 1);
  const n = D.st.marks;
  await $(C.hold([[K, [FR.high, FR.low], 1]], 1400, 350));
  diaryMark(D, "wiped"); seeMarks(X, n - 1); setChalk(X, 700);
  drips(X, slotPt(X, n - 1), 2);
  return hold(C, K, FR.stand, 700, 1);
});
// Dusk and evening: he reads it once more, then sponges the window clean,
// two marks at a time with drips; the bucket iced over leaves the chalk.
const wassen = (X) => shopkeeper(X, async (C, K) => {
  const { D, P, run } = X;
  await hold(C, K, FR.read, 1500, 1);
  await hold(C, K, FR.scratch, 900, 1);
  if (D.st.marks === 0) { diaryMark(D, "washed"); return hold(C, K, FR.shrug, 900, 1); }
  if (!P.wash) {
    // the bucket is frozen: a tap on the ice, a shrug, the chalk stays another night
    for (let k = 0; k < 2; k++) { await hold(C, K, FR.bend, 500, 1); const p = shopPt(X, EMMER_X, 22); if (p) puff(run, p.x, p.y, { n: 3, spread: 5, colour: EAB_PAL.i }); await hold(C, K, FR.stand, 300, 1); }
    return hold(C, K, FR.shrug, 1000, 1);
  }
  while (D.st.marks > 0) {
    const n = D.st.marks;
    await $(C.hold([[K, [FR.high, FR.low], 1]], 1100, 280));
    if (n <= 2) diaryMark(D, "washed");
    seeMarks(X, n - 2); setChalk(X, 600);
    drips(X, slotPt(X, n - 1), 2);
  }
  return hold(C, K, FR.laugh, 900, 1);
});
// The afternoon: a craft stall on a card; two townspeople stop at it, the
// stallholder holds up a pot, one nods. In a storm the wares are covered
// and they hurry past.
async function markt(X) {
  const { W, P, run } = X, R = visitRoute(X, W.kraamEl), b = propLive(W.kraam) && firstBox(W.kraam);
  if (!R || !b) return stroll(X, "passant");
  const cx = b.x + b.w / 2, d = legDir(R.legs[R.k]);
  return castPass(run, { side: X.side, legs: R.legs }, async (C) => {
    const A = actor(X, C, "passant"), B = phone() ? null : actor(X, C, "passantB"), mA = { a: A }, mB = B && { a: B };
    const at = cx - d * (b.w / 2 - 6);
    await $(pair(walkRoute(C, R.legs, mA, R.k, at, { slip: slip(X) }), mB && C.wait(800).then((ok) => ok && walkRoute(C, R.legs, mB, R.k, at - d * 24))));
    if (P.covered) await $(C.hold([[A, FR.stand, d], ...(B ? [[B, FR.stand, d]] : [])], 600, 300));
    else {
      await $(C.hold([[A, FR.read, d], ...(B ? [[B, FR.stand, d]] : [])], 1200, 300));
      propSet(run, W.kraam, 1);
      await $(C.wait(1500));
      nod(run, A);
      if (B) bob(run, B, [0, -2, 0], 500);
      await $(C.hold([[A, FR.stand, d], ...(B ? [[B, FR.laugh, d]] : [])], 1000, 300));
      propSet(run, W.kraam, 0);
    }
    return $(pair(walkOff(C, R.legs, mA, {}), mB && C.wait(500).then((ok) => ok && walkOff(C, R.legs, mB, {}))));
  });
}
// The spectacles: someone finds them on a card, bends, holds them up and
// peers through them, looks round for the owner, shrugs and lays them back.
// Once the window is washed the shopkeeper stands in his door a moment.
async function bril(X) {
  const { W, P, D, run } = X, s = W.brilSpot, R = s && visitRoute(X, s.el);
  if (P.main === "wassen" && D.st.washed && propLive(W.shop)) {
    propSet(run, W.shop, { f: shopFrame(P, 3) });
    run.later(3500, () => propSet(run, W.shop, { f: shopFrame(P, 0) }));
  }
  if (!R || s.cx == null) return stroll(X, P.by);
  const d = legDir(R.legs[R.k]);
  return castPass(run, { side: X.side, legs: R.legs }, async (C) => {
    const a = actor(X, C, P.by), m = { a };
    await $(walkRoute(C, R.legs, m, R.k, s.cx - d * 14, { slip: slip(X) }));
    if (P.hurry) await hold(C, a, FR.stand, 500, d);
    else {
      await hold(C, a, FR.stand, 500, d);
      await hold(C, a, FR.bend, 600, d);
      spotFrame(W.bril, s, BRIL_NONE);
      await hold(C, a, FR.peer, 1400, d);
      await hold(C, a, FR.peer, 700, -d);
      await hold(C, a, FR.peer, 700, d);
      await hold(C, a, FR.shrug, 800, d);
      await hold(C, a, FR.bend, 600, d);
      spotFrame(W.bril, s, P.brilF);
      await hold(C, a, FR.stand, 400, d);
    }
    return $(walkOff(C, R.legs, m, { slip: slip(X) }));
  });
}
const SCENES = { stil, kalk, lezen, markt, wassen, bril };

// ---- one sequence
async function show(run, ctx) {
  const S = sprites(), W = run.eab || (run.eab = { seq: 0 }), seq = W.seq++, side = seq % 2 ? -1 : 1;
  const D = diaryOf(run, "eabDate");
  const P = plan(ctx, D.st, seq), key = P.opener || P.scene;
  if (!(await run.settle(1500))) return;
  if (D.st.marks == null) { seeMarks({ D }, P.start); diaryMark(D, "ramen", [0, 1, 2].map(() => raamOf(P.start))); }
  if (P.chalk === "streaks" && ctx.part === "day" && !D.st.rained) { diaryMark(D, "rained"); seeMarks({ D }, 0); diaryMark(D, "ramen", [0, 0, 0]); }
  setup(run, S, P, D);
  const X = { run, S, ctx, P, D, W, side, look: LOOKS.of(ctx) };
  if (propLive(W.shop)) { setDecor(W.shop, "lit", P.lit); propSet(run, W.shop, { f: shopFrame(P, 0), k: kOf(D.st.marks, P) }, false); }
  (W.raamSpots || []).forEach((s, i) => setRaam(X, i));
  if (W.brilSpot) spotFrame(W.bril, W.brilSpot, P.brilF);
  if (P.chalk === "run" && (D.st.marks > 0 || (D.st.ramen || []).some((n) => n > 0)) && !(await chalkRun(X))) return;
  await SCENES[key](X);
  await run.sleep(1200);
}

defineSeason({
  id: "een-april-brielle-nl",
  name: "1 april in Brielle",
  since: "0.3.1",
  cultures: ["netherlands"],
  region: "Zuid-Holland",
  date: DATE.fixed(4, 1),
  parts: { lead: { days: 1, phases: ["dusk", "night"] }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the shopkeeper", select: '[data-sf-actor="winkelier"]' },
    decor: { name: "the shop front", id: "eab-winkel", min: 1 },
  },
  internals: {
    ART, sprites, FR, GLYPHS, ORDER, SLOTS, PANE, MAX, KRIJT, WINKEL, RAAM, RAAM_GLYPHS, BRIL, BRIL_NONE, KRAAM, LUIFEL, EMMER, KALK,
    JONG, JONG_B, WINKELIER, PASSANT, PASSANT_B, DAY_OF, SCENES, sceneOf, startOf, raamOf, brilFrame, plan, kOf, raamK,
  },
});
} // end of the show's own code
}

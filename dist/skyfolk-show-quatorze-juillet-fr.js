// Skyfolk 0.2.8, show file "quatorze-juillet-fr": built from src/seasons/quatorze-juillet-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.8";
export const id = "quatorze-juillet-fr";
export const helpers = ["route","spots","tiles"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, SEASONS, actorAt, blank, byTop, cardSpots, castPass, defineSeason, dots, edgeLeg, edgeStrip, evening, follow, fr, frameHtml, glowHtml, grid, groupPass, hl, keepChoice, keepClear, lazyArt, legDir, legOnCard, mirror, onLeg, out, puff, px, rise, route, routeVia, shadesAt, shadesOn, shown, snowTop, spotFrame, stamp, stretchLeg, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// quatorze-juillet-fr: Le 14 juillet, 13–14 July (eve: firefighters hang blue-white-red bunting and paper lanterns on the cards and hold their ball, couples waltzing to an accordion; the day: a village band strolls the cards, a long table is set, a torchlit walk at dusk, slow soft fireworks after dark)
//
// Content: the three colours appear only as bunting (palette keys B, Q, R:
// the bunting tile and the rolled string, nothing else). No flag, no
// Marianne, no soldiers or parade, no Bastille. The firefighters are
// bare-headed townspeople at a party; the engine's beacon is grey and never
// lights. The band wears its own clothes. Fireworks are slow and soft: a
// bloom of opacity 0.3 at most, no white core, at most two bursts alive,
// never blue with white (so never blue-white-red).
// Every phase has its scene (scene()); nothing waits for a phase.

// ---- art
const QJ = { ...PAL, B: "#2a5bb5", Q: "#f7f7f2", R: "#df3a40", N: "#26324f", F: "#d8342c", c: "#c9ced6", L: "#ffd56b", O: "#f39a3a", G: "#6cc072", P: "#f4a6c0", m: "#d9a521", t: "#e2c27a", h: "#ece6d6" };
// Pixels as "xyc…": x and y in base 36, c a colour ("S": the sleeve).
const pix = (g, s, S) => { for (let i = 0; i < s.length; i += 3) px(g, parseInt(s[i], 36), parseInt(s[i + 1], 36), s[i + 2] === "S" ? S : s[i + 2]); };
// An adult, 16 × 20, facing right. Arms: d down, a swing, u both up, o out,
// f forward low, c hands at the chest, m hand at the mouth, r one raised.
const ARMS = {
  d: "47S48S49S4aS4bsb7Sb8Sb9SbaSbbs", a: "47S48S39S3asb7Sb8Sc9Scas", u: "46S45S44S43S42S41sb6Sb5Sb4Sb3Sb2Sb1s",
  o: "17S27S37S47S07sb7Sc7Sd7Se7Sf7s", f: "47S48S49Sb7Sb8Sc9Sd9Se9sdas", c: "47S48S49Sb7Sb8Sc8sc9s",
  m: "47S48S49S4aS4bsb7Sb6Sb5s95k", r: "47S48S49S4aS4bsb7Sc6Sc5Sc4s",
};
// Legs: the x of each leg per row (trousers 2 px wide from row 15; under a dress 1 px from row 16), a shoe under it.
const LEGS = { s: [[5, 5, 5, 5], [9, 9, 9, 9]], a: [[5, 4, 4, 3], [9, 10, 10, 11]], b: [[5, 5, 4, 4], [9, 9, 10, 10]], t: [[5, 4], [9, 10]] };
const SKIRT = { s: [[6, 6, 6], [9, 9, 9]], a: [[5, 5, 4], [10, 10, 11]], b: [[6, 5, 5], [9, 10, 10]], t: [[5, 4], [10, 11]] };
function adult(o, arms, legs, up, extra) {
  const g = grid(16, 20), H = o.hair, T = o.top, D = o.dress, R = (a, b, y, c) => hl(g, a, b, y, c);
  R(6, 9, 0, H); R(5, 10, 1, H);
  for (let y = 2; y < 6; y++) R(5, 10, y, "s");
  pix(g, `52${H}53${H}62${H}` + (o.bun ? `41${H}42${H}` : ""));
  if (o.hat) { R(6, 9, 0, "t"); R(3, 12, 1, "t"); }
  if (o.cap) { R(5, 10, 0, "k"); R(5, 12, 1, "k"); }
  if (o.tache) R(9, 10, 5, "k");
  px(g, 9, up ? 2 : 3, "k");
  R(7, 8, 6, "s");
  for (let y = 7; y < 13; y++) { R(5, 10, y, T); if (o.vest && y > 7) { R(5, 6, y, o.vest); px(g, 10, y, o.vest); } }
  if (o.scarf) R(7, 9, 7, o.scarf);
  if (D) { const f = o.flare ? 1 : 0; R(4, 11, 12, T); R(4, 11, 13, T); R(3 - f, 12 + f, 14, T); R(3 - f, 12 + f, 15, T); pix(g, `6c${o.dots}9d${o.dots}7f${o.dots}`); }
  else { R(5, 10, 13, o.low); R(5, 10, 14, o.low); }
  const top = D ? 16 : 15, w = D ? 0 : 1;
  for (const xs of (D ? SKIRT : LEGS)[legs]) { xs.forEach((x, i) => R(x, x + w, top + i, D ? "s" : o.low)); const x = xs[xs.length - 1]; R(x, x + 1 + w, top + xs.length, "k"); }
  if (o.stripe) for (let y = 13; y < 19; y++) { const i = g[y].lastIndexOf(o.low); if (i >= 0) g[y][i] = "r"; }
  pix(g, ARMS[arms], o.sleeve || T);
  if (extra) extra(g);
  return out(g);
}
// Every adult sheet: walk 0–3, jump 4, slip 5, then these.
const FR = { reach: 6, work: 7, look: 8, clap: 9, yawn: 10, raise: 11, bow: 6 };
const POSES = [["a", "a"], ["d", "s"], ["d", "b"], ["d", "s"], ["u", "t"], ["o", "a"], ["u", "s"], ["f", "s"], ["d", "s", 1], ["c", "s", 1], ["m", "s"], ["r", "s"]];
const RAISED = [["r", "a"], ["r", "s"], ["r", "b"], ["r", "s"], ["u", "t"], ["o", "a"]]; // walking with a torch held up
const sheet = (o, poses = POSES) => poses.map(([a, l, up]) => adult(o, a, l, up));
const POMPIER = { hair: "k", top: "N", low: "N", stripe: 1 }, MAN = { hair: "a", hat: 1, top: "w", low: "b" };
const WOMAN = { hair: "a", bun: 1, top: "y", dress: 1, dots: "n" }, WOMAN_P = { ...WOMAN, top: "P" };
// A child, 10 × 14: striped shirt (green and white), brown shorts.
const CARMS = { d: "24e25e26e27s74e75e76e77s", a: "24e25e16s74e75e86s", u: "23e22e21e20s73e72e71e70s", o: "24e14e04s74e84e94s", c: "24e25e74e84s85s", r: "24e25e26e27s74e83e82s" };
const CLEGS = { s: [[3, 3, 3], [6, 6, 6]], a: [[3, 2, 2], [6, 7, 7]], b: [[3, 3, 2], [6, 6, 7]], t: [[3, 2], [6, 7]] };
function kid(arms, legs, up) {
  const g = grid(10, 14), R = (a, b, y, c) => hl(g, a, b, y, c);
  R(3, 6, 0, "a");
  for (let y = 1; y < 4; y++) R(3, 6, y, "s");
  px(g, 3, 1, "a"); px(g, 5, up ? 1 : 2, "k");
  for (let y = 4; y < 8; y++) R(3, 6, y, y % 2 ? "n" : "e");
  R(3, 6, 8, "b"); R(3, 6, 9, "b");
  for (const xs of CLEGS[legs]) { xs.forEach((x, i) => px(g, x, 10 + i, "s")); const x = xs[xs.length - 1]; R(x, x + 1, 10 + xs.length, "k"); }
  pix(g, CARMS[arms]);
  return out(g);
}
// child: walk, jump, slip, 6 look up, 7 clap, 8 hold up; childLamp: walking with the lantern held up, 6 holding it up
const CPOSES = [["a", "a"], ["d", "s"], ["d", "b"], ["d", "s"], ["u", "t"], ["o", "a"], ["d", "s", 1], ["c", "s", 1], ["r", "s", 1]];
const CLAMP = [["r", "a"], ["r", "s"], ["r", "b"], ["r", "s"], ["u", "t"], ["o", "a"], ["r", "s", 1]];
// Instruments drawn over a player: the accordion (bellows 2, 4, 6 px open), the trumpet (bell up or level), the tuba (bell rocking), the bass drum (mallet up or on it).
const ACC = (open, x = 6, y = 8) => (g) => {
  const w = 4 + open;
  for (let r = y; r < y + 5; r++) for (let c = x; c < x + w; c++) px(g, c, r, c === x ? "n" : c < x + 2 || c >= x + w - 2 ? "d" : (c - x) % 2 ? "k" : "w");
  for (const [c, r] of [[x, y], [x + w - 1, y], [x, y + 4], [x + w - 1, y + 4]]) px(g, c, r, "m");
  px(g, x - 1, y + 2, "s"); px(g, x + w, y + 2, "s");
};
const TRUMPET = (up) => (g) => pix(g, up ? "a4mb3mc3md2me2me1mf0mf1mf2mf3mc4s" : "a4mb4mc4md4me3me4me5mf2mf3mf4mf5mf6mc5s");
const TUBA = (k) => (g) => pix(g, "87m97ma7mb7m78mc8m79m99ma9mc9m7amcam8bm9bmabmbbma5m69sd9s"
  + [[10, 1], [11, 1], [12, 1], [13, 1], [14, 1], [11, 2], [12, 2], [13, 2], [12, 3], [12, 4], [12, 5], [12, 6]].map(([x, y]) => (x - k).toString(36) + y + "m").join(""));
const DRUM = (up) => (g) => {
  for (let y = 9; y < 16; y++) for (let x = 8; x < 15; x++) if (!((y === 9 || y === 15) && (x === 8 || x === 14))) px(g, x, y, x === 8 || x === 14 ? "l" : x === 13 ? "n" : "d");
  pix(g, up ? "c6Sc5sd4be3bf2k" : "c8sd8be8bf9k", "w");
};
// A player's sheet: walk (playing as it goes), jump, slip, 6–7 playing standing.
const player = (o, play, arms) => [0, 1, 2, 3].map((i) => adult(o, arms, POSES[i][1], 0, play(i % 2)))
  .concat([adult(o, "u", "t"), adult(o, "o", "a"), adult(o, arms, "s", 0, play(1)), adult(o, arms, "s", 0, play(0))]);
const OLD = { hair: "c", cap: 1, tache: 1, top: "w", vest: "a", low: "k" };
// accordionist: walk 0–3 (closed), 4 jump, 5 slip, 6–8 playing (closed, half, open), 9 resting on the hip
const ACCORDIONIST = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => adult(OLD, i === 9 ? "d" : "c", i < 6 ? POSES[i][1] : "s", 0, i === 9 ? ACC(2, 8, 11) : ACC(i > 5 ? 2 * (i - 5) : 2)));
// A couple, 24 × 20, built from the single figures: 0–3 the waltz turn, 4 jump, 5 slip, 6 the bow.
const duo = (H, W, [ha, hl_, hx], [wa, wl, wx], front) => {
  const h = adult(H, ha, hl_), w = mirror(adult(W, wa, wl));
  return front ? stamp(stamp(blank(24, 20), w, wx, 0), h, hx, 0) : stamp(stamp(blank(24, 20), h, hx, 0), w, wx, 0);
};
function couple(H, W) {
  const F = { ...W, flare: 1 }, f0 = duo(H, F, ["c", "a", 0], ["c", "s", 8]), f1 = duo(H, F, ["c", "s", 3], ["c", "b", 5], 1);
  return [f0, f1, mirror(f0), mirror(f1), duo(H, W, ["u", "t", 0], ["u", "t", 8]), duo(H, W, ["o", "a", 0], ["o", "a", 8]), duo(H, F, ["f", "s", 0], ["o", "s", 8])];
}
const PEOPLE = { pompier: sheet(POMPIER), man: sheet(MAN), woman: sheet(WOMAN), child: CPOSES.map(([a, l, u]) => kid(a, l, u)) };
// Three watchers side by side (A: man, child, woman; B: firefighter, woman in pink, child): 0 A look up, 1 A clap, 2 B look up, 3 B clap, 4 A pointing.
const watchers = (a, b, fa, fc, fb) => stamp(stamp(stamp(blank(30, 20), a[fa], -3, 0), PEOPLE.child[fc], 9, 6), b[fb], 14, 0);
const WP = sheet(WOMAN_P);
const CROWD = [watchers(PEOPLE.man, PEOPLE.woman, 8, 6, 8), watchers(PEOPLE.man, PEOPLE.woman, 9, 7, 9), watchers(PEOPLE.pompier, WP, 8, 6, 8), watchers(PEOPLE.pompier, WP, 9, 7, 9), watchers(PEOPLE.man, PEOPLE.woman, 11, 6, 8)];
// The long table, 40 × 18: 0 at table, 1 a cup raised, 2 bread passed, 3 the toast, 4 empty.
function tableFrame(k) {
  let rows = blank(40, 18);
  if (k < 4) rows = stamp(stamp(stamp(rows, adult(WOMAN, k === 2 ? "f" : k === 3 ? "r" : "d", "s"), 1, 0), adult(MAN, k % 2 ? "r" : "d", "s"), 13, 0), kid(k === 3 ? "r" : "d", "s"), 27, 4);
  const g = rows.map((r) => [...r]);
  hl(g, 0, 39, 10, "h");
  for (let y = 11; y < 18; y++) hl(g, 1, 38, y, y === 11 ? "w" : "h");
  pix(g, (k === 2 ? "e8tf8tg8te9tf9tg9t" : "68t78t59t69t79t89t") + "k9nl9nm9nr9ns9nt9n" + "17l27l18l28l38l19l29l");
  if (k === 1 || k === 3) pix(g, "o3wp3w");
  if (k === 3) pix(g, "c3wd3wz5w");
  return out(g);
}
// The fire engine, 40 × 18: plain red with a dark trim, cab on the right, a folded ladder, a grey beacon that never lights; 1: a locker open, furled umbrellas inside (rain).
function engineFrame(open) {
  const g = grid(40, 18), B = (x0, x1, y0, y1, c) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, c); };
  B(1, 38, 6, 13, "F"); B(29, 38, 2, 5, "F"); B(31, 37, 3, 4, "k"); px(g, 36, 3, "g"); B(1, 38, 10, 10, "d");
  hl(g, 2, 27, 3, "c"); hl(g, 2, 27, 5, "c");
  for (let x = 3; x < 27; x += 3) px(g, x, 4, "l");
  B(33, 34, 0, 1, "c"); B(0, 1, 12, 13, "c"); B(38, 39, 12, 13, "c");
  for (const x of [5, 29]) { B(x, x + 4, 14, 16, "k"); hl(g, x + 1, x + 3, 17, "k"); px(g, x + 2, 15, "c"); }
  if (open) { B(12, 22, 7, 12, "k"); for (const x of [14, 17, 20]) B(x, x, 8, 11, x === 14 ? "y" : x === 17 ? "G" : "O"); }
  return out(g);
}
// Bunting, an 18 × 7 tile: a string and three pennants, blue, white, red.
// 0–1 a breeze, 2 wet and limp, 3–4 windy, 5–6 snowy breeze (frost: 0, still).
const PEN = [["XXXXX", "XXXXX", ".XXX.", ".XXX.", "..X.."], ["XXXXX", "XXXXX", ".XXX.", ".XXX.", "...X."], [".XXX.", ".XXX.", ".XXX.", ".XXX.", "..X..", "..X.."], ["XXXX.", ".XXXX", "..XXX", "...XX"], ["XXXX.", ".XXXX", "..XXX", "..XX."]];
const buntTile = (p, snow) => {
  let rows = ["k".repeat(18), ...blank(18, 6)];
  ["B", "Q", "R"].forEach((c, i) => { rows = stamp(rows, p.map((r) => r.replace(/X/g, c)), i * 6, 1); });
  return snow ? dots(rows, [0, 1, 2, 3, 4, 12, 13, 14, 15, 16].map((x) => [x, 1, "n"])) : rows;
};
// Paper lanterns, a 21 × 10 tile: 0 unlit, 1 lit, 2 lit and swung, 3 lit with snow on top.
const lampTile = (c, dx = 0, snow = 0) => {
  let rows = ["k".repeat(21), ...blank(21, 9)];
  ["L", "O", "G"].forEach((q, i) => { rows = stamp(rows, ["..k..", snow ? ".nnn." : ".kkk.", `.${q}${q}${q}.`, `${q}${q}${c}${q}${q}`, `${q}${c}${c}${c}${q}`, `${q}${q}${c}${q}${q}`, `.${q}${q}${q}.`, ".kkk."], 1 + i * 7 + dx, 1); });
  return rows;
};
const LAMP_X = [9, 23, 37], LAMP_Y = 13; // lantern centres on a painted tile (px)
// A market parasol, 30 × 10 (1: wet, drops at the rim).
const PARASOL = (() => {
  const g = grid(30, 10);
  [[11, 18], [6, 23], [2, 27], [0, 29]].forEach(([a, b], y) => { for (let x = a; x <= b; x++) px(g, x, y, Math.floor(x / 4) % 2 ? "n" : "y"); });
  for (let y = 4; y < 10; y++) hl(g, 14, 15, y, "b");
  return out(g);
})();
const TORCH = [".LO.", "OLLO", ".OO.", ".aa.", ".bb.", ".bb.", ".bb.", ".bb.", ".bb.", ".bb."];
const LAMPION = ["..kk..", ".OOOO.", "OOLLOO", "OLLLLO", "OOLLOO", ".OOOO.", "..kk..", "...b..", "...b..", "...b..", "...b..", "...b.."];
const mk = (frames, ring = true) => ({ frames, pal: QJ, ring });
const shadesAt = (poses, y, x0, x1) => (f, i) => [y - (poses[i] && poses[i][2] ? 1 : 0), x0, x1];
const COUPLE_A = couple(MAN, WOMAN), COUPLE_B = couple(POMPIER, WOMAN_P);
const BAND = { trumpeter: player({ hair: "b", top: "w", low: "k", scarf: "y" }, TRUMPET, "r"), tuba: player({ hair: "k", top: "w", low: "k", scarf: "G" }, TUBA, "c"), drummer: player({ hair: "a", top: "w", low: "k", scarf: "O" }, DRUM, "d") };
const ART = {
  ...Object.fromEntries(Object.entries({ ...PEOPLE, ...BAND, accordionist: ACCORDIONIST, coupleA: COUPLE_A, coupleB: COUPLE_B }).flatMap(([k, f]) => [[k, mk(f)], [`${k}Snow`, mk(snowTop(f, { rel: true, thick: k.startsWith("couple") ? 2 : 1 }), false)]])),
  ...Object.fromEntries(Object.entries({ ...PEOPLE, ...BAND }).map(([k, f]) => [`${k}Shades`, mk(shadesOn(f, k === "child" ? shadesAt(CPOSES, 2, 4, 6) : shadesAt(POSES, 3, 8, 10)), false)])),
  womanP: mk(WP), coupleC: mk(couple(MAN, WOMAN_P)), childLamp: mk(CLAMP.map(([a, l, u]) => kid(a, l, u))),
  pompierT: mk(sheet(POMPIER, RAISED)), manT: mk(sheet(MAN, RAISED)), womanT: mk(sheet(WOMAN, RAISED)),
  torch: mk([TORCH, fr(TORCH, { 0: "..LO" })]), lampion: mk([LAMPION]), broom: mk([[...Array(10).fill("..b."), ".ttt", "tttt", "tttt", "t.t."]]),
  rag: mk([["nnnn", "nwnn", ".nn."]]), roll: mk([[".kkk...", "k.l.kB.", "kl.lkQR", "k.l.k.R", ".kkk..."]]), note: mk([[".LL.", ".L.L", ".L..", ".L..", "LL..", "LL.."]]),
  parasol: mk([PARASOL, dots(PARASOL, [[0, 5, "g"], [29, 5, "g"], [0, 6, "g"]])]),
  bunting: mk([buntTile(PEN[0]), buntTile(PEN[1]), buntTile(PEN[2]), buntTile(PEN[3]), buntTile(PEN[4]), buntTile(PEN[0], 1), buntTile(PEN[1], 1)]),
  lamps: mk([lampTile("l"), lampTile("n"), lampTile("n", 1), lampTile("n", 0, 1)]),
  engine: mk([engineFrame(0), engineFrame(1)]), table: mk([0, 1, 2, 3, 4].map(tableFrame)), crowd: mk(CROWD),
};
const sprites = lazyArt(ART);
// The sheet whose snow and sunglasses a sheet borrows (same heads, frame for frame).
const LIKE = { womanP: "woman", pompierT: "pompier", manT: "man", womanT: "woman", childLamp: "child", coupleC: "coupleA" };

// ---- the plan (pure, unit-tested)
const SCENES = { lead: ["watch", "polish", "bunting", "lanterns", "lighting", "ball"], day: ["lastWaltz", "sweep", "band", "feast", "torches", "fireworks"] };
const AT = { dawn: 1, morning: 2, afternoon: 3, dusk: 4 };
// part × phase (× rising at night: the small hours, or the evening) → the scene
function scene(ctx) {
  const i = ctx.phase === "night" ? (ctx.rising === true ? 0 : 5) : AT[ctx.phase] || 2;
  return SCENES[ctx.part === "lead" ? "lead" : "day"][i];
}
// How many cards carry bunting (max), how many from the start (pre), and whether the firefighters tie the rest (live).
const BUNT = { watch: [0, 0], polish: [0, 0], bunting: [3, 0, 1], lanterns: [6, 2, 1] };
function buntingPlan(ctx) {
  if (ctx.part !== "lead") return { max: 8, pre: 8, live: false };
  const [max, pre, live] = BUNT[scene(ctx)] || [6, 6];
  return { max, pre, live: !!live };
}
// The fireworks: none in a storm or exceptional weather, soft glows in fog, every third fizzles in rain.
function skyPlan(ctx) {
  const f = ctx.family;
  return f === "storm" || f === "exceptional" ? "none" : f === "fog" ? "glow" : f === "rain" ? "fizzle" : "burst";
}
// The waltz: px/s and ms a frame; faster in the cold (to keep warm); a storm hurries (no waltz).
function danceSpeed(ctx) {
  const hurry = ctx.family === "storm" || ctx.family === "exceptional", cold = ctx.band === "cold";
  return { hurry, speed: hurry ? Math.round(70 * LOOKS.HURRY) : cold ? 39 : 34, frame: cold ? 160 : 190 };
}
// The bunting's frames: [from, n, ms a round].
function buntingLook(ctx) {
  const w = windOf(ctx);
  if (w === 0) return [2, 1, 900];
  if (ctx.family === "snow") return [5, 2, 900];
  if (ctx.band === "freezing") return [0, 1, 900];
  return w >= 2 ? [3, 2, 420] : [0, 2, 900];
}
// Firework colours: gold, rose, mint, lilac, pale blue, warm white. Pale blue
// only on every fourth burst, warm white two after it: never together, never
// neighbours; pale blue never with rose; warm white never first (the first
// colour is the bloom and the fog glow's core).
const FW = ["#ffc94a", "#ff7aa8", "#6fdc9a", "#b48cff", "#8fc8ff", "#fff1c9"];
function burstColours(i, rnd = Math.random) {
  const pool = FW.filter((c, k) => k < 4 || (k === 4 && i % 4 === 0) || (k === 5 && i % 4 === 2));
  const a = pool[Math.floor(rnd() * pool.length)], rest = pool.filter((c) => c !== a && !((a === FW[4] && c === FW[1]) || (a === FW[1] && c === FW[4])));
  const b = rest[Math.floor(rnd() * rest.length)];
  return a === FW[5] ? [b, a] : [a, b];
}

// ---- the cards: roles kept for the window
// Up to n cards (the widest of the upper ones) no other role holds.
const ROOM = 72; // the room a dance or a walk over the ball cards needs
function claim(st, cards, n, minW) {
  const out = upperCards(cards, minW).filter((c) => !st.used.has(c.el)).sort((a, b) => b.width - a.width).slice(0, n);
  out.forEach((c) => st.used.add(c.el));
  return new Set(out.map((c) => c.el));
}
function buntDecor(run, st, P) {
  const S = sprites(), ms = buntingLook(P.ctx)[2];
  return edgeStrip(run, "bunting", {
    h: S.bunting.h, inset: 4, sink: 3, ms, data: { plan: P.bunt }, keep: () => !!st.bunt && buntingPlan(st.ctx).max > 0,
    pick: (cards, d) => {
      const ok = cards.filter((c) => !st.used.has(c.el) && c.width >= 60), p = d.data.plan;
      keepChoice(ok, st.on, p.live ? p.pre : p.max);
      return ok.filter((c) => st.on.has(c.el)).slice(0, p.max);
    },
    sprite: () => S.bunting, frames: (box) => { const [from, n] = buntingLook(box.ctx || P.ctx); return n > 1 ? [from, n] : from; },
  });
}
// The lantern strings on the ball cards; lit ones get a breathing glow under each lantern.
const LAMP_SCENES = ["lanterns", "lighting", "ball", "lastWaltz", "sweep"];
function lampsDecor(run, st, P) {
  const S = sprites();
  return edgeStrip(run, "lampions", {
    h: S.lamps.h, inset: 6, sink: 3, ms: windOf(P.ctx) >= 2 ? 520 : 2600, keep: () => LAMP_SCENES.includes(st.sc),
    pick: (cards) => cards.filter((c) => st.lamps.has(c.el)),
    sprite: () => S.lamps, frames: (box) => (!st.lit.has(box.card.el) ? 0 : (box.ctx || P.ctx).family === "snow" ? 3 : [1, 2]),
    drawn: (box, strip) => {
      if (!st.lit.has(box.card.el)) return;
      const size = (box.ctx || P.ctx).family === "fog" ? 34 : 26;
      let h = "", k = 0;
      for (let x0 = 0; x0 < box.w && k < 60; x0 += S.lamps.w) for (const dx of LAMP_X) if (x0 + dx < box.w - 4 && k++ < 60) h += `<div class="lw" style="position:absolute;left:0;top:0">${glowHtml(size, x0 + dx, box.h - S.lamps.h + LAMP_Y)}</div>`;
      strip.insertAdjacentHTML("beforebegin", h);
      // Lit now (or lit again at a new sequence): the glows come up one after another, each over 2 s.
      if (st.fresh && st.fresh.has(box.card.el)) [...box.el.querySelectorAll(".lw")].forEach((g, i, a) => run.fx(g, [{ opacity: 0 }, { opacity: 1 }], { duration: 2000, delay: i * Math.min(400, 4000 / a.length), easing: "ease-in", fill: "backwards" }));
    },
  });
}
// A strip just tied on a card unrolls from the near end.
function unroll(run, d, el, side) {
  const b = d && !d.dead && d.boxes.get(el), s = b && b.el.lastElementChild;
  if (!s) return;
  s.style.transformOrigin = side > 0 ? "0 0" : "100% 0";
  run.fx(s, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 800, easing: "ease-out" });
}
function tie(run, st, el, side) {
  const d = st.bunt, p = d && !d.dead && d.data.plan;
  if (!p || st.on.has(el) || st.on.size >= p.max) return;
  st.on.add(el);
  DECOR.redraw(d);
  unroll(run, d, el, side);
}
function tieLamps(run, st, el, side) {
  if (st.lamps.has(el)) return;
  st.lamps.add(el);
  DECOR.redraw(st.lampD);
  unroll(run, st.lampD, el, side);
}
function light(st, el) {
  if (st.lit.has(el) || !st.lamps.has(el)) return;
  st.lit.add(el);
  st.fresh = new Set([el]);
  DECOR.redraw(st.lampD);
  st.fresh = null;
}
// The lanterns of one card go dark one by one (each glow over 2.4 s), then the string shows unlit.
async function darken(run, st, el) {
  const b = st.lampD && !st.lampD.dead && st.lampD.boxes.get(el);
  if (!b || !st.lit.has(el)) return true;
  const gs = [...b.el.querySelectorAll(".lw")], step = Math.min(300, 3000 / Math.max(1, gs.length));
  gs.forEach((g, i) => run.fx(g, [{ opacity: 0 }], { duration: 2400, delay: i * step, fill: "forwards" }));
  const ok = await run.sleep(2400 + gs.length * step);
  st.lit.delete(el);
  DECOR.redraw(st.lampD);
  return ok;
}
// Take a lantern string down: it fades, then it is gone.
async function unhang(run, st, el) {
  const b = st.lampD && !st.lampD.dead && st.lampD.boxes.get(el);
  if (b) await run.fx(b.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }).finished.catch(() => {});
  st.lamps.delete(el);
  st.lit.delete(el);
  st.down.add(el);
  DECOR.redraw(st.lampD);
}
// The window's decorations for this scene (each from the phase, never from
// an earlier one). Each leaves (keep) once a sequence of a scene without it begins.
const EVE = new Set([...SCENES.lead, "lastWaltz", "sweep"]);
const shadeOf = (ctx) => (ctx.family === "rain" || ctx.family === "storm" ? 1 : ctx.band === "hot" ? 0 : -1);
const live = (d) => d && !d.dead;
function setUp(run, st, P) {
  const S = sprites(), sc = P.sc, all = DECOR.forDecor(run.owner), pass = DECOR.forPass(run.owner), roomy = pass.filter((c) => c.room >= ROOM);
  const eve = EVE.has(sc);
  if (eve && !st.ball) st.ball = claim(st, roomy.length ? roomy : pass.length ? pass : all, innerWidth >= 1100 ? 2 : 1, 150);
  if (eve && !live(st.engine)) {
    const e = st.engineEls || (st.engineEls = claim(st, all, 1, 100));
    st.engine = e.size ? cardSpots(run, "engine", [...e].map((el) => ({ el, frac: 0.3 + Math.random() * 0.4, frame: P.wet ? 1 : 0 })), { h: S.engine.h, sprite: () => S.engine }) : null;
    if (st.engine) st.engine.keep = () => EVE.has(st.sc);
  } else if (eve && st.engine.data.spots[0].frame !== (P.wet ? 1 : 0)) spotFrame(st.engine, st.engine.data.spots[0], P.wet ? 1 : 0);
  if (sc === "feast" && !live(st.table)) {
    const e = st.tableEls || (st.tableEls = claim(st, all, 1, 110)), roof = shadeOf(P.ctx) >= 0;
    st.table = e.size ? cardSpots(run, "table", [...e].map((el) => ({ el, frac: 0.5, frame: 0 })), {
      h: S.table.h + (roof ? 16 : 0), sprite: () => S.table,
      drawn: (box, s) => { const f = shadeOf(box.ctx || P.ctx); if (roof && f >= 0) box.el.insertAdjacentHTML("afterbegin", frameHtml(S.parasol, f, s.x0 - box.x + (S.table.w - S.parasol.w) / 2, 0)); },
    }) : null;
    if (st.table) st.table.keep = () => st.sc === "feast";
  }
  if (sc === "fireworks" && !live(st.crowd)) {
    const e = st.crowdEls || (st.crowdEls = claim(st, all, innerWidth >= 700 ? 2 : 1, 90)), roof = P.wet;
    st.crowd = e.size ? cardSpots(run, "crowd", [...e].map((el, i) => ({ el, frac: 0.3 + Math.random() * 0.4, frame: i % 2 ? 2 : 0, base: i % 2 ? 2 : 0 })), {
      h: S.crowd.h + (roof ? 16 : 0), sprite: () => S.crowd,
      drawn: (box, s) => { if (roof && shadeOf(box.ctx || P.ctx) === 1) box.el.insertAdjacentHTML("afterbegin", frameHtml(S.parasol, 1, s.x0 - box.x + (S.crowd.w - S.parasol.w) / 2, 0)); },
    }) : null;
    if (st.crowd) st.crowd.keep = () => st.sc === "fireworks";
  }
  if (LAMP_SCENES.includes(sc)) {
    // The lantern strings as this scene has them: hung (unless taken down at
    // dawn), lit at the ball and the last waltz, unlit in the afternoon and at dawn.
    const lit = sc === "ball" || sc === "lastWaltz", dark = sc === "lanterns" || sc === "sweep";
    let changed = false;
    st.fresh = new Set();
    for (const el of st.ball) {
      if (sc !== "lanterns" && !st.down.has(el) && !st.lamps.has(el)) { st.lamps.add(el); changed = true; }
      if (lit && st.lamps.has(el) && !st.lit.has(el)) { st.lit.add(el); st.fresh.add(el); changed = true; }
      if (dark && st.lit.delete(el)) changed = true;
    }
    if (!live(st.lampD)) st.lampD = lampsDecor(run, st, P);
    else if (changed) DECOR.redraw(st.lampD);
    st.fresh = null;
  }
  if (P.bunt.max) {
    if (!live(st.bunt)) st.bunt = buntDecor(run, st, P);
    else if (st.bunt.data.plan.max !== P.bunt.max) { st.bunt.data.plan = P.bunt; DECOR.redraw(st.bunt); }
  }
}

// ---- the people
// Pinned things: a lantern on its stick (low hand), a torch (held up, or low under an umbrella), the child's lantern held up.
const lampPin = (run, P) => (el) => { run.wear(el, sprites().lampion, 15, -1, "lampion"); run.glow(el, P.fog ? 66 : 50, 22, 7); };
const torchPin = (run, low) => (el) => { const S = sprites(), x = low ? 19 : 21, y = low ? 3 : -11; run.loop(wearFrame(el, S.torch, x, y, "torch").querySelector("img"), S.torch.w, 700, 2); run.glow(el, 70, x + 5, y + 4); };
const kidLampPin = (run, low) => (el) => { run.wear(el, sprites().lampion, low ? 7 : 9, low ? -9 : -19, "lampion"); run.glow(el, 50, low ? 14 : 16, low ? -2 : -11); };
function dress(run, P, kind, o = {}) {
  const S = sprites(), base = LIKE[kind] || kind;
  return (el) => {
    if (o.pin) o.pin(el);
    LOOKS.dress(run, el, P.look, { umbrella: o.umb === null ? null : o.umb || [6, -12], strips: { snow: S[`${base}Snow`], shades: S[`${base}Shades`] }, glow: o.glow || 70, mouth: o.mouth === null ? null : [4, 12] });
  };
}
// Into the scene: dropped onto a card, or walked in along the bottom edge; and out again.
function enter(C, a, L, x, d) {
  if (L.c) return C.drop(a, L, x, d);
  C.place(a, L.x0, L.y, d);
  a.el.style.opacity = "";
  return C.walk(a, L, x);
}
const leave = (C, a, L) => (L.c ? C.exit(a, legDir(L)) : C.walk(a, L, L.x1));
const longest = (ls) => ls.reduce((b, g) => (Math.abs(g.x1 - g.x0) > Math.abs(b.x1 - b.x0) ? g : b));
// Notes rising from a player every `every` ms while on() holds.
const notes = (run, a, every, on) => follow(run, a.el, () => { if (on()) rise(run, a.el.fl, sprites().note, a.w - 6, 14, { up: 18 }); }, every);
// A group walking a route over the cards (or along the bottom edge), stopping where o.stops says.
function walkers(run, P, list, o = {}) {
  const S = sprites(), k = P.look.hurry ? LOOKS.HURRY : 1;
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= (o.room || ROOM));
  const legs = cards.length >= 2 ? routeVia(run, { cards, side: P.side, want: o.want, max: 4 }) : null;
  return castPass(run, { side: P.side, legs, speed: (o.speed || 62) * k, cycle: 480 / k }, async (C, legs) => {
    const M = list.map((m, i) => ({ ...m, i, a: C.actor(S[m.kind], m.name || m.kind, { dress: dress(run, P, m.kind, m) }) }));
    if (o.start) o.start(C, M);
    const route = legs || [edgeLeg(P.side, 24)];
    const stops = P.look.hurry || !o.stops ? [] : o.stops(route, M, C).filter(Boolean);
    return groupPass(C, route, M, { side: P.side, gap: o.gap || 26, stops, stand: 1, beat: o.beat, edge: 24, slip: P.look.slip && { frame: 5, who: (m) => m.i === 0 } });
  });
}
const mid = (L) => (L.c ? (L.x0 + L.x1) / 2 : innerWidth / 2);
// A stop at the engine's spot, if the route passes its card.
function atEngine(st, route, action) {
  const s = st.engine && !st.engine.dead && st.engine.data.spots[0], j = s ? legOnCard(route, s.el) : -1;
  return j < 0 || s.cx == null ? [] : [{ leg: j, x: onLeg(route[j], s.cx), action }];
}

// ---- the scenes of the eve
// Small hours: one firefighter on night duty, a lantern, a rag on the engine, a yawn.
function watch(run, st, P) {
  return walkers(run, P, [{ kind: "pompier", pin: lampPin(run, P) }], {
    speed: 55, want: st.engineEls,
    stops: (route, M, C) => atEngine(st, route, async (m) => {
      const r = run.wear(m.a.el, sprites().rag, 24, 15);
      const ok = await C.hold([[m.a, FR.work]], 1400);
      r.remove();
      return ok && C.hold([[m.a, FR.yawn]], 1000);
    }),
  });
}
// Dawn: the engine polished (a gleam at the bumper); the other carries the rolled bunting and points at the cards.
function polish(run, st, P) {
  const S = sprites();
  return walkers(run, P, [{ kind: "pompier", pin: P.fog && lampPin(run, P) }, { kind: "pompier", pin: (el) => run.wear(el, S.roll, 22, 18, "roll") }], {
    want: st.engineEls,
    stops: (route, M, C) => atEngine(st, route, async (m) => {
      const r = run.wear(m.a.el, S.rag, 24, 15), s = st.engine.data.spots[0];
      run.later(900, () => { if (s.x0 != null && DECOR.state === "shown") puff(run, s.x0 + 78, s.y0 + 26, { n: 3, spread: 10, colour: "#ffffff", parent: st.engine.g }); });
      const ok = await C.hold([[m.a, FR.work], [M[1].a, FR.raise]], 2000);
      r.remove();
      return ok;
    }),
  });
}
// Morning and afternoon: strings tied on the cards (the leader reaches up and it unrolls); in the afternoon the lantern strings on the ball cards too.
function tying(run, st, P) {
  const S = sprites(), lamps = P.sc === "lanterns";
  const free = byTop(DECOR.forPass(run.owner), (c) => !st.used.has(c.el) && !st.on.has(c.el) && c.width >= 60).slice(0, lamps ? 4 : 3).map((c) => c.el);
  const want = new Set([...free, ...(lamps ? [...st.ball].filter((el) => !st.lamps.has(el)) : [])]);
  return walkers(run, P, [{ kind: "pompier", pin: P.fog && lampPin(run, P) }, { kind: "pompier", pin: (el) => run.wear(el, S.roll, 22, 18, "roll") }], {
    want, beat: "lead",
    stops: (route, M, C) => route.map((L, j) => L.c && want.has(L.c.el) && {
      leg: j, x: mid(L), action: async (m) => {
        const el = L.c.el, ball = st.ball && st.ball.has(el), p = live(st.bunt) && st.bunt.data.plan;
        // Nothing left to tie here: he only looks the strings over.
        if (ball ? st.lamps.has(el) : !p || st.on.has(el) || st.on.size >= p.max) return C.hold([[m.a, FR.look]], 900);
        if (!(await C.hold([[m.a, FR.reach]], 1200))) return false;
        if (ball) tieLamps(run, st, el, legDir(L)); else tie(run, st, el, legDir(L));
        return true;
      },
    }),
  });
}
// The dance on a ball card: the accordionist plays at the far end, couples waltz
// to and fro and bow; a firefighter claps (or, in the heat, throws a fine mist).
// o: couples, lengths, slow, rest (the accordion closes and he leaves), clap, out (the lanterns go dark).
function dance(run, st, P, o) {
  const S = sprites(), ds = P.ds, slow = o.slow ? 26 / 34 : 1, hot = P.hot && o.clap;
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= ROOM);
  const legs = cards.length >= 2 ? routeVia(run, { cards, side: P.side, want: st.ball, max: 3 }) : null;
  if (o.out) run.sleep(8000).then((ok) => ok && Promise.all([...st.ball].map((el) => darken(run, st, el))));
  return castPass(run, { side: P.side, legs, speed: 62, cycle: 480 }, async (C, legs) => {
    const onBall = legs && legs.filter((g) => st.ball.has(g.c.el)), L = legs ? longest(onBall.length ? onBall : legs) : edgeLeg(P.side, 40);
    const d = legDir(L);
    stretchLeg(L, L.x0 - d * 1e4, L.x1 + d * 1e4); // the whole card is the dance floor
    const e0 = L.c ? L.x0 : d > 0 ? 50 : innerWidth - 50, e1 = L.c ? L.x1 : d > 0 ? innerWidth - 50 : 50;
    const jobs = [];
    let acc = null;
    if (!ds.hurry) {
      acc = C.actor(S.accordionist, "accordionist", { dress: dress(run, P, "accordionist", { glow: 90, umb: null, pin: P.wet && ((el) => wearFrame(el, S.parasol, -14, -16, "parasol", 1)) }) });
      acc.playing = false;
      notes(run, acc, 900, () => acc.playing);
      jobs.push(enter(C, acc, L, e1 - d * 16, -d).then(async (ok) => {
        if (!ok) return false;
        acc.playing = true;
        C.cycle(acc, 6, 3, 780);
        if (!o.rest) return true;
        if (!(await C.wait(7000))) return false;
        acc.playing = false;
        return (await C.hold([[acc, 9]], 1000)) && leave(C, acc, L);
      }));
    }
    let pomp = null;
    if (o.clap && !ds.hurry && (hot || Math.random() < 0.5)) {
      pomp = C.actor(S.pompier, "pompier", { dress: dress(run, P, "pompier") });
      jobs.push(C.wait(600).then((ok) => ok && enter(C, pomp, L, e0 + d * 6, d)).then(async (ok) => {
        if (!ok) return false;
        if (!hot) return C.hold([[pomp, [FR.clap, FR.look]]], 7000, 400);
        if (!(await C.wait(2500))) return false;
        const q = actorAt(pomp.el);
        if (q) puff(run, q.x + d * 10, q.top + 4, { n: 10, spread: 30, colour: "#9ad0ff", dy: -30, ms: 900 });
        return C.hold([[pomp, FR.reach]], 1000);
      }));
    }
    // One couple per 70 px of free floor (o.couples at most), 62 px apart: each
    // turns at its own ends and they all set off together, so they keep apart.
    const k = ds.hurry ? 1 : 4, near = e0 + d * (pomp ? 40 : 14), far = e1 - d * (acc ? 52 : 14), GAP = 62;
    const many = Math.max(1, Math.min(o.couples, Math.floor(Math.abs(far - near) / 70)));
    const kinds = ["coupleA", "coupleB", "coupleC"].slice(0, many);
    if (Math.random() < 0.5) kinds.reverse();
    const cs = kinds.map((kind) => C.actor(S[kind], "couple", { n: k, speed: ds.speed * slow, cycle: (ds.frame * 4) / slow, dress: dress(run, P, kind, { glow: 90, umb: [7, -14], mouth: null }) }));
    let ready = 0, go;
    const set = new Promise((r) => (go = r)), arrive = () => { if (++ready === cs.length) go(); };
    await Promise.all(jobs.concat(cs.map(async (a, i) => {
      const lo = near + d * i * GAP, hi = far - d * (cs.length - 1 - i) * GAP;
      const ok = (await C.wait(900 * i + (acc ? 900 : 0))) && (await enter(C, a, L, lo, d));
      arrive();
      if (!ok) return false;
      await set;
      for (let n = 0; n < (ds.hurry ? 1 : o.lengths); n++) if (!(await C.walk(a, L, n % 2 ? lo : hi))) return false;
      return ds.hurry || C.hold([[a, FR.bow]], 1000);
    })));
    if (acc) acc.playing = false;
    await Promise.all(C.actors.filter((a) => a.el.isConnected && a.x > -900 && (a !== acc || !o.rest)).map((a) => leave(C, a, L)));
  });
}
async function lighting(run, st, P) {
  await walkers(run, P, [{ kind: "pompier", pin: lampPin(run, P) }], {
    speed: 55, want: st.ball,
    stops: (route, M, C) => route.map((L, j) => L.c && st.ball.has(L.c.el) && { leg: j, x: mid(L), action: (m) => {
      if (st.lit.has(L.c.el)) return C.hold([[m.a, FR.look]], 900); // lit already: he looks up at them
      light(st, L.c.el);
      return C.hold([[m.a, FR.reach]], 1200);
    } }),
  });
  for (const el of st.ball) light(st, el);
  return dance(run, st, P, { couples: 1, lengths: 1 });
}

// ---- the scenes of the day
// Dawn: the dance floor swept (confetti flies), the lantern strings taken down; the other yawns.
function sweep(run, st, P) {
  const S = sprites();
  return walkers(run, P, [{ kind: "pompier", pin: (el) => { run.wear(el, S.broom, 24, 8, "broom"); if (P.fog) lampPin(run, P)(el); } }, { kind: "pompier" }], {
    want: st.ball,
    stops: (route, M, C) => route.map((L, j) => L.c && st.ball.has(L.c.el) && {
      leg: j, x: mid(L), action: async (m) => {
        C.pose(M[1].a, FR.yawn);
        for (let n = 0; n < 3; n++) {
          const q = actorAt(m.a.el);
          if (q) for (const colour of ["#ffd56b", "#f4a6c0", "#6cc072"]) puff(run, q.x + q.d * 14, q.y - 4, { n: 2, spread: 16, colour, dx: q.d * 20 });
          if (!(await C.hold([[m.a, n % 2 ? 1 : FR.work]], 600))) return false;
        }
        if (!st.lamps.has(L.c.el)) return true; // taken down already this window
        if (!(await C.hold([[m.a, FR.reach]], 900))) return false;
        await unhang(run, st, L.c.el);
        return true;
      },
    }),
  });
}
// The band: trumpet, tuba and drum, a child or two behind; notes from the trumpet; one stop where they play.
function band(run, st, P) {
  const kids = Math.random() < 0.5 ? 1 : 2, list = [{ kind: "trumpeter", name: "trumpeter", glow: 90 }, { kind: "tuba", glow: 90 }, { kind: "drummer", umb: null, glow: 90 }].concat(Array(kids).fill({ kind: "child" }));
  return walkers(run, P, list, {
    gap: 30, speed: 56, room: 72, beat: "each",
    start: (C, M) => {
      notes(run, M[0].a, 700, () => true);
      run.fx(M[2].a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1,.94)", offset: 0.1 }, { transform: "scale(1,1)", offset: 0.2 }], { duration: 600, iterations: Infinity });
    },
    stops: (route, M, C) => {
      const L = longest(route), j = route.indexOf(L);
      return [{ leg: j, x: mid(L), action: (m) => C.hold([[m.a, m.kind === "child" ? [7, 6] : [6, 7]]], 2400, 300) }];
    },
  });
}
// The band plays standing on a card; bows; leaves. A couple may waltz in front.
function bandStands(run, st, P) {
  const S = sprites(), avoid = st.table && !st.table.dead ? st.table.data.spots[0].el : null;
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 72);
  const legs = cards.length >= 2 ? routeVia(run, { cards, side: P.side, max: 3 }) : null;
  return castPass(run, { side: P.side, legs, speed: 56, cycle: 480 }, async (C, legs) => {
    const other = legs && legs.filter((g) => g.c.el !== avoid), L = legs ? longest(other.length ? other : legs) : edgeLeg(P.side, 40);
    const d = legDir(L), x = mid(L), M = ["trumpeter", "tuba", "drummer"].map((k) => C.actor(S[k], k, { dress: dress(run, P, k, { glow: 90, umb: k === "drummer" ? null : undefined }) }));
    let on = false;
    notes(run, M[0], 800, () => on);
    const playing = M.map(async (a, i) => {
      if (!(await C.wait(500 * i)) || !(await enter(C, a, L, x + d * (i - 1) * 34, d))) return false;
      C.cycle(a, 6, 2, 600);
      if (i === 0) on = true;
      if (!(await C.wait(6000 - 500 * i))) return false;
      on = false;
      return C.hold([[a, 1]], 800);
    });
    const waltz = !P.ds.hurry && Math.random() < 0.5 && (async () => {
      const a = C.actor(S.coupleA, "couple", { speed: P.ds.speed, cycle: P.ds.frame * 4, dress: dress(run, P, "coupleA", { glow: 90, umb: [7, -14], mouth: null }) });
      if (!(await C.wait(1500)) || !(await enter(C, a, L, x - d * 80, d))) return false;
      return (await C.walk(a, L, x + d * 80)) && C.hold([[a, FR.bow]], 1000);
    })();
    await Promise.all([...playing, waltz]);
    await Promise.all(C.actors.filter((a) => a.el.isConnected && a.x > -900).map((a) => leave(C, a, L)));
  });
}
// The long table: a cup, the bread, the toast (twice when it is warm); the band plays by it.
async function feast(run, st, P) {
  const d = st.table, s = d && d.data.spots[0];
  const steps = [1, 2, 0, 3].concat(P.ctx.band === "warm" ? [0, 3] : []);
  const table = (async () => {
    for (const f of s ? steps : []) { if (!(await run.sleep(f === 3 ? 1200 : 1500))) return; spotFrame(d, s, f); }
    if (s && (await run.sleep(1200))) spotFrame(d, s, 0);
  })();
  await Promise.all([table, bandStands(run, st, P)]);
}
// Dusk: the torchlit walk; the child holds up a paper lantern. Rain: umbrellas, the torches lower; a storm: hand lanterns, hurried.
function torches(run, st, P) {
  const storm = P.ctx.family === "storm", wet = P.wet;
  const bearer = (kind) => (storm ? { kind, pin: lampPin(run, P) } : wet ? { kind, pin: torchPin(run, true) } : { kind: `${kind}T`, name: kind, pin: torchPin(run, false) });
  const list = ["pompier", "man", "woman"].map(bearer).concat({ kind: wet ? "child" : "childLamp", name: "child", pin: kidLampPin(run, wet) });
  return walkers(run, P, list, {
    gap: 28, speed: 50, room: 80, beat: "each",
    stops: (route, M, C) => { const j = Math.floor((route.length - 1) / 2); return [{ leg: j, x: mid(route[j]), action: (m) => C.hold([[m.a, m.kind === "childLamp" ? 6 : 1]], 1600) }]; },
  });
}
// The fireworks (fixed to the screen; the shared helper's fallback):
// rocketUp, softBurst, glowBurst. Every spark has a dark rim, so it reads on a white card too.
const RIM = "box-shadow:0 0 0 1px rgba(46,32,31,.55)";
const tr = (x, y) => `translate(${Math.round(x)}px,${Math.round(y)}px)`;
function dot(run, css, kf, ms, kind, id, easing = "linear") {
  const p = document.createElement("div");
  p.className = "pt";
  p.dataset.qj = kind;
  p.dataset.sfFixed = ""; // fixed to the screen: a scroll does not move the sky
  if (id != null) p.dataset.b = id;
  p.style.cssText = css;
  run.stage.appendChild(p);
  return run.fx(p, kf, { duration: ms, easing, fill: "forwards" }).finished.then(() => { p.remove(); return true; }, () => { p.remove(); return false; });
}
// A rocket: a small streak from y0 up to yTop with a fading trail; o.fizzle stops short, puffs grey and falls back.
async function rocketUp(run, x, y0, yTop, o = {}) {
  const el = document.createElement("div"), top = o.fizzle ? y0 - (y0 - yTop) * 0.45 : yTop;
  el.className = "pt";
  el.dataset.qj = "rocket";
  el.dataset.sfFixed = "";
  el.style.cssText = `width:2px;height:6px;background:#ffd56b;opacity:.9;${RIM}`;
  run.stage.appendChild(el);
  let up = true;
  const fly = run.fx(el, [{ transform: tr(x, y0) }, { transform: tr(x, top) }], { duration: o.ms || 1400 + Math.random() * 400, easing: "cubic-bezier(.3,.6,.45,1)", fill: "forwards" }).finished.then(() => true, () => false);
  fly.then(() => { up = false; });
  while (up) {
    const q = actorAt(el);
    if (q) dot(run, "width:3px;height:3px;background:#f39a3a", [{ transform: tr(q.left, q.top + 6), opacity: 0.8 }, { transform: tr(q.left, q.top + 10), opacity: 0 }], 400, "trail");
    if (!(await run.sleep(90))) break;
  }
  const ok = (await fly) && !run.dead;
  if (ok && o.fizzle) {
    puff(run, x, top, { n: 8, spread: 20, colour: "#9aa3ad", ms: 800, fixed: true });
    await run.fx(el, [{ transform: tr(x, top), opacity: 0.9 }, { transform: tr(x + 4, top + 40), opacity: 0 }], { duration: 900, easing: "ease-in", fill: "forwards" }).finished.catch(() => {});
  }
  el.remove();
  return ok && !o.fizzle;
}
// A soft burst: a faint bloom (opacity 0.3 at most), then one ring of sparks
// opening over 900 ms, drooping and fading over the next 1.2–1.6 s.
function softBurst(run, x, y, o) {
  const [c1, c2] = o.colours, n = o.sparks || 16, R = o.r || 50, dr = o.droop || 20, wd = o.drift || 0, turn = Math.random() * 6.3;
  const all = [dot(run, `width:48px;height:48px;border-radius:50%;background:radial-gradient(circle,${c1} 0%,${c1}00 70%)`,
    [{ transform: tr(x - 24, y - 24), opacity: 0 }, { transform: tr(x - 24, y - 24), opacity: 0.3, offset: 0.31 }, { transform: tr(x - 24, y - 24), opacity: 0 }], 1300, "bloom", o.id)];
  for (let i = 0; i < n; i++) {
    const a = turn + (i / n) * 6.283, dx = Math.cos(a) * R, dy = Math.sin(a) * R, col = i % 2 ? c2 : c1, t = 900 + (o.ms || 1200 + Math.random() * 400), k = 900 / t, e = "cubic-bezier(.2,.75,.35,1)";
    all.push(dot(run, `width:4px;height:4px;background:${col};${RIM}`, [
      { transform: tr(x - 2, y - 2), opacity: 1, easing: e }, { transform: tr(x - 2 + dx, y - 2 + dy), opacity: 1, offset: k, easing: "ease-in" }, { transform: tr(x - 2 + dx + wd, y - 2 + dy + dr), opacity: 0 }], t, "spark", o.id));
    all.push(dot(run, `width:2px;height:2px;background:${col}`, [
      { transform: tr(x - 1, y - 1), opacity: 0.8, easing: e }, { transform: tr(x - 1 + dx * 0.75, y - 1 + dy * 0.75), opacity: 0.6, offset: k }, { transform: tr(x - 1 + dx * 0.8 + wd, y - 1 + dy * 0.8 + dr * 0.6), opacity: 0 }], t * 0.8, "tail", o.id));
  }
  return Promise.all(all);
}
// In fog: a soft coloured disc instead of sparks.
const glowBurst = (run, x, y, o) => dot(run, `width:110px;height:110px;border-radius:50%;background:radial-gradient(circle,${o.colours[0]} 0%,${o.colours[1]}66 40%,${o.colours[1]}00 70%)`,
  [{ transform: tr(x - 55, y - 55), opacity: 0 }, { transform: tr(x - 55, y - 55), opacity: 0.55, offset: 0.35 }, { transform: tr(x - 55, y - 50), opacity: 0 }], 2600, "glow", o.id);
// The nearest watchers clap (group A points once).
function cheer(run, st, x) {
  const d = st.crowd, s = d && !d.dead && d.data.spots.filter((q) => q.cx != null).sort((a, b) => Math.abs(a.cx - x) - Math.abs(b.cx - x))[0];
  if (!s) return;
  const point = s.base === 0 && !st.pointed;
  if (point) st.pointed = true;
  spotFrame(d, s, point ? 4 : s.base + 1);
  run.later(1000, () => spotFrame(d, s, s.base));
}
// Four or five rockets one after another, then a finale of three gold willows; at most two bursts alive.
async function volley(run, st, P) {
  const ctx = P.ctx, kc = keepClear(run.owner), H = innerHeight, W = innerWidth;
  const bottom = kc.floor < Infinity ? kc.floor - 10 : H + 6, lower = ctx.family === "cloudy" ? H * 0.1 : 0;
  const y0 = kc.y + 70 + lower, y1 = Math.min(H * 0.6 + lower, bottom - 150);
  if (y1 < y0) return run.sleep(9000); // no room for a burst under the strip
  const drift = windOf(ctx) >= 2 ? (st.wind || (st.wind = Math.random() < 0.5 ? -30 : 30)) : 0, wide = W >= 1100;
  const n = 4 + (Math.random() < 0.5 ? 1 : 0), last = [];
  st.pointed = false;
  st.alive = st.alive || 0;
  if (!(await run.sleep(1200))) return false;
  const flying = [];
  for (let i = 0; i < n + 3; i++) {
    const fin = i >= n;
    while (st.alive >= 2) if (!(await run.sleep(150))) return false;
    // Never in the same tenth as the last two, and never on the watchers: 90 px above a crowd spot near it.
    const spots = live(st.crowd) ? st.crowd.data.spots.filter((q) => q.cx != null) : [];
    let t, x, y, tries = 0;
    do {
      do t = 2 + Math.floor(Math.random() * 7); while (last.includes(t));
      x = Math.min(0.85, Math.max(0.15, (t + Math.random()) / 10)) * W;
      y = y0 + Math.random() * (y1 - y0);
      for (const q of spots) if (Math.abs(x - q.cx) < 90) y = Math.min(y, q.top - 90);
    } while (y < y0 && ++tries < 8);
    y = Math.max(y, y0);
    last.unshift(t);
    last.length = Math.min(last.length, 2);
    const id = (st.burstId = (st.burstId || 0) + 1);
    st.alive++; // a slot from the launch: at most two rockets or bursts at once
    flying.push((async () => {
      if (!(await rocketUp(run, x, bottom, y, { fizzle: P.sky === "fizzle" && i % 3 === 2 }))) return st.alive--;
      cheer(run, st, x);
      const colours = fin ? ["#ffc94a", "#f39a3a"] : burstColours(i), r = (44 + Math.random() * 12) * (P.wet ? 0.8 : 1);
      await (P.sky === "glow" ? glowBurst(run, x, y, { colours, id })
        : softBurst(run, x, y, { colours, id, r, sparks: wide ? 20 : 16, droop: fin ? 40 : 18 + Math.random() * 6, ms: fin ? 1700 : undefined, drift }));
      st.alive--;
    })());
    if (!(await run.sleep(fin ? 1200 : 2400 + Math.random() * 800))) return false;
  }
  await Promise.all(flying);
  return true;
}
// Night on the day: watchers on the cards look up (without cards they stand at the bottom edge).
async function fireworks(run, st, P) {
  if (P.sky === "none" && P.ctx.family === "storm") return torches(run, st, P);
  const show = () => (P.sky === "none" ? run.sleep(9000) : volley(run, st, P));
  if (st.crowd) return show();
  const S = sprites();
  return castPass(run, { side: P.side, legs: null }, async (C) => {
    const M = [["man", 8], ["child", 6], ["woman", 8]].map(([k, f], i) => {
      const a = C.actor(S[k], k, { dress: dress(run, P, k) });
      C.place(a, innerWidth * (0.3 + 0.2 * i), innerHeight - 2, i ? -1 : 1);
      C.pose(a, f);
      return a;
    });
    M.forEach((a) => C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 600));
    await show();
    await Promise.all(M.map((a) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 600)));
  });
}

// ---- one sequence
const PLAY = {
  watch, polish, bunting: tying, lanterns: tying, lighting,
  ball: (run, st, P) => dance(run, st, P, { couples: 3, lengths: Math.random() < 0.5 ? 3 : 2, clap: true }),
  lastWaltz: (run, st, P) => dance(run, st, P, { couples: 1, lengths: 2, slow: true, rest: true, out: true }),
  sweep, band, feast, torches, fireworks,
};
async function play(run, ctx) {
  const st = run.qj || (run.qj = { n: 0, used: new Set(), on: new Set(), lamps: new Set(), lit: new Set(), down: new Set() });
  const sc = scene(ctx), f = ctx.family;
  const P = { ctx, sc, side: st.n++ % 2 ? -1 : 1, look: LOOKS.of(ctx), bunt: buntingPlan(ctx), sky: skyPlan(ctx), ds: danceSpeed(ctx), wet: f === "rain" || f === "storm", hot: ctx.band === "hot", fog: f === "fog" };
  if (!(await run.settle(1500))) return;
  Object.assign(st, { sc, ctx });
  setUp(run, st, P);
  await PLAY[sc](run, st, P);
  await run.sleep(1200);
}

defineSeason({
  id: "quatorze-juillet-fr",
  name: "Le 14 juillet",
  since: "0.2.6",
  about: "14 July is France's national day. Towns hold a ball on the eve, often at the fire station, then long tables, a torchlit walk and fireworks after dark.",
  aka: ["Fête nationale"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["france"],
  date: DATE.fixed(7, 14),
  region: "nationwide",
  // The firemen's ball on the eve; nothing is recorded for the 15th, a working day.
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the village band", select: '[data-sf-actor="trumpeter"]' },
    decor: { name: "the bunting", id: "bunting", min: 1 },
  },
  internals: { scene, buntingPlan, skyPlan, danceSpeed, buntingLook, burstColours, FW, FR, ART },
});
} // end of the show's own code
}

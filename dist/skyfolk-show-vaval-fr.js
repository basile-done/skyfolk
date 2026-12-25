// Skyfolk 0.3.3, show file "vaval-fr": built from src/seasons/vaval-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "vaval-fr";
export const helpers = ["route","spots","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, UMBRELLA, WILD, WIND_SWAY, blank, blankFirst, breath, byTop, cardLeg, cardSpots, castPass, cell, defineSeason, edgeLeg, evening, fr, frameEl, grid, hl, imgHtml, inkCost, lazyArt, legDir, out, pen, px, quietX, sharedArt, snowTop, stamp, sweat, tint, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// vaval-fr: Le carnaval de Martinique (the four fat days: the giant puppet king Vaval carried in on the Sunday, pyjamas before sunrise and the burlesque wedding on the Monday, everyone in red on the Tuesday, black and white behind the king on Ash Wednesday)
//
// Four main days, nothing before or after. Each sequence plays one street:
// the top edge of one card with room for the scene, else the bottom edge.
//   Sunday     up to the morning: drummers and dancers walk in (no king);
//              afternoon and dusk: the king, a giant puppet on two long
//              poles, carried over the heads of dancers and drummers,
//              onlookers on the cards; evening: the band and the dancers.
//   Monday     before sunrise and at dawn: neighbours in pyjamas dance in
//              behind a drum and wake one more; morning: a few walk home;
//              from the afternoon: a small wedding, the bride a man and the
//              groom a woman.
//   Tuesday    everyone in red: a few up to the morning, then the crowd, on
//              the street and standing on the cards.
//   Wednesday  small hours: the street empty after the red day, scraps of red
//              paper; dawn and morning: mourners in black and white, no king;
//              afternoon and dusk: the king and behind him the mourners;
//              evening: the street is empty, scraps of black and white paper.
// Nothing here burns or glows: no lantern, no lamp, at any hour.
// Weather: umbrellas in free hands in rain and storm; a hurried street
// without its pause in a storm and in exceptional weather; snow on heads and
// on the king; drops of sweat in the heat; breath when freezing; the king
// sways more in the wind. Nobody ever wears dark glasses: on faces this
// small they are a black bar, and this show has no masks.

// ---- art
const VV_PAL = {
  ...PAL, x: "#c98d60", z: "#9b633f", q: "#86553a", // the skins (with s)
  // clothes: yellow, green, blue, orange, pink, violet, navy
  1: "#ffc928", 2: "#2fa45a", 3: "#2f7fd6", 4: "#f5802a", 5: "#e85a9b", 6: "#8a5bd0", 7: "#2b3558",
  // red and deep red, white, black, the grey edge of a black thing
  R: "#d9262e", Q: "#9c1b26", W: "#f8f7f2", K: "#222127", j: "#77747f",
  // pyjama pastels: blue, pink, mint, lemon; the king's ruff
  U: "#8fbcef", I: "#f29dbb", M: "#8fd6a8", E: "#f4da6a", V: "#e2eeff",
  // the king: paper face, its shade, cheeks, coat, coat shade, gold, gold shade
  F: "#ffcf52", f: "#e8a92e", P: "#f0625a", C: "#3655b8", c: "#263d8a", G: "#ffd23a", h: "#c99316",
  m: "#dbe6f4", t: "#43609f", // the bride's veil, the groom's suit
};
const SKINS = ["s", "x", "z", "q"];
// The skin of the n-th figure: mostly brown ones, one in eight pale.
const SKIN_OF = [1, 2, 3, 1, 2, 0, 3, 2];
const skinOf = (n) => SKIN_OF[n % SKIN_OF.length];

// An adult, 12 × 18, facing right, drawn with capitals: H hair, J shirt,
// T trousers or skirt, S shoes; s skin.
const UPPER = ["....HHHH....", "...HHHHHH...", "...HsssssH..", "...Hsksks...", "....sssss...", ".....sss....",
  "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJs..", "...JJJJJJ..."];
const LEGS = {
  a: ["...TTTTTT...", "...TT..TT...", "..TT....TT..", "..TT....TT..", ".TT......TT.", ".SS......SSS"],
  b: ["...TTTTTT...", "...TT..TT...", "...TT..TT...", "...TT..TT...", "...TT..TT...", "...SS..SSS.."],
  left: ["...TTTTTT...", "...TT..TT...", "..TT...TT...", ".TT....TT...", ".TT.....TT..", ".SS.....SSS."],
  right: ["...TTTTTT...", "...TT..TT...", "...TT...TT..", "...TT....TT.", "..TT.....TT.", ".SS......SSS"],
};
const SKIRT = {
  a: ["...TTTTTT...", "..TTTTTTTT..", "..TTTTTTTT..", ".TTTTTTTTTT.", "..ss....ss..", "..SS....SSS."],
  b: ["...TTTTTT...", "..TTTTTTTT..", "..TTTTTTTT..", ".TTTTTTTTTT.", "...ss..ss...", "...SS..SSS.."],
  left: ["...TTTTTT...", "..TTTTTTTT..", ".TTTTTTTTT..", "TTTTTTTTTT..", "..ss...ss...", "..SS...SSS.."],
  right: ["...TTTTTT...", "..TTTTTTTT..", "..TTTTTTTTT.", "..TTTTTTTTTT", "...ss...ss..", "...SS...SSS."],
};
// The front hand at a shaft (column 10, row 8): an umbrella's, a pole's.
const GRIP = { 7: "..JJJJJJJJJ.", 8: "..JJJJJJJJs.", 9: "..JJJJJJ....", 10: "..sJJJJJ...." };
const ASLEEP = { 3: "...Hsssss...", 4: "....ssass..." };
// The head lowered: one row down, its crown of hair turned to us, the eyes
// low in a face as wide as ever, the chin on the chest.
const LOWERED = { 0: "............", 1: "....HHHH....", 2: "...HHHHHH...", 3: "...HHHHHHH..", 4: "...Hsssss...", 5: "....sksks...", 6: "...JJsssJ..." };
const ARMS = {
  down: {},
  up: { 1: ".s.HHHHHH.s.", 2: "..JHsssssHJ.", 3: "..JHsksks.J.", 4: "..J.sssss.J.", 5: "..J..sss..J.", 6: "..JJJJJJJJJ.", 7: "...JJJJJJ...", 8: "...JJJJJJ...", 9: "...JJJJJJ...", 10: "...JJJJJJ..." },
  danceA: { 3: "s..Hsksks...", 4: ".J..sssss...", 5: "..J..sss....", 6: "..JJJJJJJ...", 7: "sJJJJJJJJ...", 8: "...JJJJJJ...", 9: "...JJJJJJ...", 10: "...JJJJJJ..." },
  danceB: { 3: "...Hsksks..s", 4: "....sssss.J.", 5: ".....sss.J..", 6: "...JJJJJJJ..", 7: "...JJJJJJJJs", 8: "...JJJJJJ...", 9: "...JJJJJJ...", 10: "...JJJJJJ..." },
  drumA: { 7: "..JJJJJJJJJ.", 8: "..JJJJJJJJJs", 9: "..JJJJJJJ...", 10: "..sJJJJJJ..." },
  drumB: { 7: "..JJJJJJJJ..", 8: "..JJJJJJJJJ.", 9: "..JJJJJJJJJs", 10: "..sJJJJJJ..." },
  sleep: ASLEEP, bow: LOWERED, grip: GRIP,
  sleepGrip: { ...GRIP, ...ASLEEP }, bowGrip: { ...GRIP, ...LOWERED },
  // the front hand up beside the head (the bride's bouquet, the groom's wave)
  raise: { 5: ".....sss..s.", 6: "...JJJJJJJJ.", 7: "..JJJJJJJJ..", 8: "..JJJJJJ....", 9: "..JJJJJJ....", 10: "..sJJJJJ...." },
};
// Frames: 0–3 walk, 4 stand, 5 arms up, 6–7 dance, 8 asleep on his feet,
// 9–10 walking with a drum, 11–12 walking with the head lowered, 13–14 with
// an umbrella, 15–16 with it and the head lowered, 17 asleep under it,
// 18 the front hand raised.
const POSES = [["down", "a"], ["down", "b"], ["down", "a"], ["down", "b"], ["down", "b"], ["up", "b"], ["danceA", "left"], ["danceB", "right"],
  ["sleep", "b"], ["drumA", "a"], ["drumB", "b"], ["bow", "a"], ["bow", "b"], ["grip", "a"], ["grip", "b"], ["bowGrip", "a"], ["bowGrip", "b"], ["sleepGrip", "b"], ["raise", "b"]];
const WALK = 0, STAND = 4, UP = 5, DANCE_A = 6, DANCE_B = 7, SLEEP = 8, DRUM_A = 9, DRUM_B = 10, BOW_A = 11, BOW_B = 12,
  GRIP_A = 13, GRIP_B = 14, BOW_GRIP_A = 15, BOW_GRIP_B = 16, SLEEP_GRIP = 17, RAISE = 18;
const body = (legs) => POSES.map(([a, l]) => [...fr(UPPER, ARMS[a]), ...legs[l]]);
const TROUSERS = body(LEGS), SKIRTS = body(SKIRT);
// Pyjama stripes: every other column of shirt and trousers takes P.
const stripes = (frames) => frames.map((f) => f.map((r) => [...r].map((ch, x) => ((ch === "J" || ch === "T") && x % 2 ? "P" : ch)).join("")));
const PYJAMA = stripes(TROUSERS), PYJAMA_S = stripes(SKIRTS);

// The couple of the burlesque wedding, both as tall as everyone, on a frame
// 18 wide (3 more each side, for the veil and the bouquet). The bride is a
// man, told by his short hair, square jaw and broad shoulders: a white dress,
// a veil pinned at the back of his head and falling down his back, a plain
// open face like everyone's. The groom is a woman: a dark suit, a white shirt
// with a bow tie, and long hair on both sides of her face and down her back.
const PAD = 3, wide = (frames) => frames.map((f) => f.map((r) => ".".repeat(PAD) + r + ".".repeat(PAD)));
const BRIDE = wide(SKIRTS).map((f) => {
  const g = f.map((r) => [...r]), top = f.findIndex((r) => r.includes("H")), face = f.findIndex((r) => r.includes("sksks"));
  hl(g, 6, 7, top, "m"); hl(g, 5, 6, top + 1, "m"); // (small letters: tint leaves them)
  for (let y = top + 2; y <= 15; y++) for (let x = y < 6 ? 4 : y < 12 ? 3 : 2; x <= (y < top + 4 ? 5 : 6); x++) if (g[y][x] === "." || g[y][x] === "H") g[y][x] = "m";
  if (face === 3) { hl(g, 7, 11, 5, "s"); hl(g, 5, 12, 6, "J"); }
  return g.map((r) => r.join(""));
});
const GROOM = wide(TROUSERS).map((f) => {
  const g = f.map((r) => [...r]), top = f.findIndex((r) => r.includes("H"));
  for (let y = top + 2; y <= 12; y++) for (let x = y < 5 ? 5 : 4; x <= 6; x++) if (g[y][x] === "." || g[y][x] === "H" || (y > 5 && x < 6)) g[y][x] = "H";
  for (const [x, y, ch] of [[9, 6, "Z"], [10, 6, "Z"], [9, 7, "X"], [10, 7, "X"], [9, 8, "X"]]) if (g[y][x] === "J") g[y][x] = ch;
  for (let y = top + 3; y <= 7; y++) if (g[y][12] === "." || g[y][12] === "J") g[y][12] = "H";
  return g.map((r) => r.join(""));
});
// The bouquet in the bride's front hand in every frame, its stem on the
// hand: before him, or up beside the head. (After the tint: its colours are its own.)
const BOUQUET = [".5.1.", "51R51", "1R515", ".5R5.", "..e.."];
const bouquet = (frames) => frames.map((f, i) => stamp(f, BOUQUET, i === RAISE ? 11 : 10, i === RAISE ? 0 : 5));

// Each set's clothes, one per body and skin (trousers s, x, z, q, skirt s, x, z, q).
const SETS = {
  bright: [["1", "7"], ["2", "W"], ["3", "W"], ["4", "W"], ["5", "6"], ["4", "3"], ["1", "2"], ["5", "1"]],
  pj: [["U", "W"], ["M", "W"], ["E", "W"], ["I", "W"], ["I", "W"], ["M", "W"], ["U", "W"], ["E", "W"]], // [the cloth, the stripe]
  red: [["R", "Q"], ["R", "R"], ["R", "Q"], ["R", "R"], ["R", "R"], ["Q", "R"], ["R", "Q"], ["R", "R"]],
  mourn: [["W", "K"], ["K", "K"], ["K", "W"], ["W", "K"], ["W", "K"], ["K", "W"], ["K", "K"], ["W", "K"]],
};
const HAIR = ["b", "a", "k", "k", "a", "k", "k", "k"];
const clothes = (set, body_, skin) => {
  const i = body_ * SKINS.length + skin, [a, b] = SETS[set][i];
  if (set === "pj") return { H: HAIR[i], J: a, T: a, P: b, S: i % 2 ? "5" : "3" };
  return { H: HAIR[i], J: a, T: b, S: set === "mourn" ? "K" : set === "red" ? "Q" : "k" };
};
const dressed = (frames, map, skin) => tint(frames, { ...map, s: SKINS[skin] }, "s");
const COUPLE = {
  bride: (skin) => bouquet(dressed(BRIDE, { H: "k", J: "W", T: "W", S: "W" }, skin)),
  groom: (skin) => dressed(GROOM, { H: "a", J: "t", T: "t", S: "k", X: "W", Z: "R" }, skin),
};

// A drum held at the waist: a white head, a wooden body between two light hoops.
const DRUM = [".nnnnnn.", "llllllll", "abbbbbba", "abbbbbba", "abbbbbba", "llllllll", ".aaaaaa."];
// The umbrellas, in the day's own colours (the shared one on the bright days).
const umbrellaIn = (u, v) => UMBRELLA.map((r) => r.replace(/u/g, u).replace(/v/g, v));
const UMBRELLAS = { bright: UMBRELLA, pj: UMBRELLA, red: umbrellaIn("Q", "R"), mourn: umbrellaIn("K", "W") };
// Its place on a figure's frame (art px): the shaft in the front hand.
const UMBRELLA_AT = [2, -7];
// An onlooker's own sheet: what stands on a card is measured by its picture,
// so the picture holds all of it: two clear rows for the hop, the umbrella
// with the figure under it. Dry: standing, arms up; wet: under the umbrella.
const HOP = 2;
const onlooker = (frames, umbrella) => (umbrella
  ? [GRIP_B].map((f) => stamp(stamp(blank(19, 25 + HOP), umbrella, UMBRELLA_AT[0], HOP), frames[f], 0, 7 + HOP))
  : [STAND, UP].map((f) => [...blank(12, HOP), ...frames[f]]));

// The king, 32 × 57: a giant puppet on two long poles, and plainly one. A
// crown, a round head of painted paper far too big for him, rosy cheeks, a
// wide coat, stiff arms held out to the poles; the coat stands on a bar
// between them, and under the bar there is nothing but the two poles.
const BAR_ROW = 42;
function king() {
  const g = grid(32, 57), [P, H, V] = pen(g);
  // the poles and the bar
  for (const x of [2, 29]) { V(x, 28, 56, "b"); P(x, 27, "G"); }
  H(2, 29, BAR_ROW, "b");
  // the crown: five points on a band, a jewel in it
  for (const [x, top] of [[9, 2], [12, 1], [15, 0], [18, 1], [21, 2]]) { V(x, top, 6, "G"); V(x + 1, top, 6, "G"); if (top < 4) H(x - 1, x + 2, 5, "G"); }
  H(9, 22, 6, "G"); H(9, 22, 7, "h"); P(15, 6, "P"); P(16, 6, "P");
  // the round head
  for (let y = 8; y <= 25; y++) for (let x = 6; x <= 25; x++) {
    const dx = (x - 15.5) / 9.9, dy = (y - 16.5) / 8.9, d = dx * dx + dy * dy;
    if (d <= 1) P(x, y, d > 0.74 && dy > 0.1 ? "f" : "F");
  }
  for (const ex of [10, 18]) { H(ex, ex + 3, 13, "n"); H(ex, ex + 3, 14, "n"); H(ex, ex + 3, 15, "n"); H(ex + 1, ex + 2, 14, "k"); H(ex + 1, ex + 2, 15, "k"); H(ex, ex + 3, 11, "a"); }
  H(8, 10, 18, "P"); H(8, 10, 19, "P"); H(21, 23, 18, "P"); H(21, 23, 19, "P");
  H(15, 16, 17, "f"); H(15, 16, 18, "f");
  P(11, 20, "a"); P(20, 20, "a"); H(12, 19, 21, "a"); H(13, 18, 22, "n");
  // the arms, held out, a gold cuff and a hand on each pole
  for (let k = 0; k <= 6; k++) { const y = 28 + Math.round(k * 0.6); for (const x of [9 - k, 22 + k]) V(x, y, y + 3, "C"); }
  for (const [x0, cuff] of [[1, 4], [28, 27]]) { V(cuff, 31, 35, "G"); for (let y = 32; y <= 34; y++) H(x0, x0 + 2, y, "F"); }
  // the wide coat
  for (let y = 27; y < BAR_ROW; y++) {
    const half = Math.round(6 + ((y - 27) * 5) / 14), x0 = 16 - half, x1 = 15 + half;
    H(x0, x1, y, "C"); P(x0, y, "G"); P(x1, y, "G"); P(x0 + 1, y, "c"); P(x1 - 1, y, "c");
    if (y >= 40) H(x0, x1, y, y === 40 ? "h" : "G");
  }
  V(15, 27, 39, "G"); V(16, 27, 39, "h");
  for (const y of [30, 34, 38]) { H(13, 14, y, "G"); H(17, 18, y, "G"); }
  // the ruff
  for (let x = 9; x <= 22; x++) { P(x, 25, x % 2 ? "W" : "V"); P(x, 26, "W"); }
  return g.map((r) => r.join(""));
}
const KING = [king()];
// His two bearers, 47 × 18, two steps: each holds a pole upright before him
// with both hands, one over the other. The king is pinned behind them, so
// that the hands close round the poles; the frame is as wide as it takes to
// have him in the middle.
const POLE_X = [10, 37];
function bearers(set, step) {
  const g = grid(47, 18);
  [2, 3].forEach((skin, i) => {
    const x0 = POLE_X[i] - 10, f = dressed(TROUSERS, clothes(set, 0, skin), skin)[(step + i) % 2 ? GRIP_A : GRIP_B], sleeve = clothes(set, 0, skin).J;
    f.forEach((r, y) => [...r].forEach((ch, c) => ch !== "." && px(g, x0 + c, y, ch)));
    px(g, x0 + 9, 6, sleeve); px(g, x0 + 10, 5, sleeve); px(g, x0 + 10, 4, SKINS[skin]); // the upper hand
  });
  return g.map((r) => r.join(""));
}
const FLOATS = { bright: [0, 1].map((s) => bearers("bright", s)), mourn: [0, 1].map((s) => bearers("mourn", s)) };
// The king pinned on his bearers' box (screen px, both at scale 2): his
// poles in their hands, the bar 5 rows over the tops of their heads.
const KING_AT = Object.freeze({ x: (POLE_X[0] - 2) * 2, y: -(BAR_ROW + 5) * 2 });
// Scraps of paper left lying over the edge of a card, well apart: torn
// sheets, small squares, a curled streamer. L, a light one, l, its fold; D,
// a dark one, d, its lighter edge all round (it shows on a dark card too).
const SCRAPS = [
  ["....................LLL.............", "...LLLL............L...L............", "..LLLLl.....dd.....L...L....LL......", ".LLLLl......dD......LL.L....LL...ddd", ".LLLl.................L.........dDDd", "..................LLLL.............."],
  [".....................LL.............", "....dddd....LL......LLLL......LL....", "...dDDd.....LL.....LL..LL....LL...dd", "..dDDd.............L....LL..LL....dD", "..ddd....................LLLL.......", "...................................."],
];
const PAPER_SINK = 8; // px over the card's edge: half on it, half above
const PAPER = { red: { L: "R", l: "Q", D: "Q", d: "R" }, mourn: { L: "W", l: "j", D: "K", d: "j" } };
const A = (frames, o = {}) => ({ frames, pal: VV_PAL, ...o });
const strip = (frames) => A(frames, { ring: false });
// Snow on the crown of a head (never on a raised hand).
const headSnow = (frames) => strip(snowTop(frames, { rel: true, maxRow: 1, skip: "s" }));
const ART = {
  king: A(KING), kingSnow: strip(snowTop(KING, { maxRow: 33, skip: "bF" })), floatBright: A(FLOATS.bright), floatMourn: A(FLOATS.mourn),
  floatSnow: headSnow(FLOATS.bright), drum: A([DRUM]),
  paperRed: A(tint(SCRAPS, PAPER.red, "dl")), paperMourn: A(tint(SCRAPS, PAPER.mourn, "dl")),
};
for (const [name, frames] of Object.entries({ adult: TROUSERS, skirt: SKIRTS, bride: BRIDE, groom: GROOM })) ART[`${name}Snow`] = headSnow(frames);
[TROUSERS, SKIRTS].forEach((frames, b) => { ART[`on${b}Snow`] = strip(snowTop(onlooker(frames), { rel: true, maxRow: 1, skip: "s" })); });
for (const set of Object.keys(SETS)) {
  if (UMBRELLAS[set] !== UMBRELLA) ART[`umbrella_${set}`] = A([UMBRELLAS[set]]);
  for (let b = 0; b < 2; b++) SKINS.forEach((s, i) => {
    const frames = dressed(set === "pj" ? (b ? PYJAMA_S : PYJAMA) : b ? SKIRTS : TROUSERS, clothes(set, b, i), i);
    ART[`${set}${b}${i}`] = A(frames);
    if (set === "bright" || set === "red") { // (the days with onlookers)
      ART[`on_${set}${b}${i}`] = A(onlooker(frames));
      ART[`wet_${set}${b}${i}`] = A(onlooker(frames, UMBRELLAS[set]));
    }
  });
}
// (the couple in the two lighter browns, so that eyes and hair show)
const COUPLE_SKINS = [1, 2];
for (const who of ["bride", "groom"]) for (const i of COUPLE_SKINS) ART[`${who}${i}`] = A(COUPLE[who](i));
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scene per day (Sunday to Ash Wednesday) and cell (the small hours,
// dawn, morning, afternoon, dusk, the evening). Each cell has its own: no
// scene waits for a phase.
const SCENES = Object.freeze([
  Object.freeze(["gather", "gather", "gather", "king", "king", "vide"]),
  Object.freeze(["pyjamas", "pyjamas", "home", "wedding", "wedding", "wedding"]),
  Object.freeze(["early", "early", "early", "red", "red", "red"]),
  Object.freeze(["afterred", "mourners", "mourners", "farewell", "farewell", "street"]),
]);
const dayOf = (ctx) => Math.max(0, Math.min(3, (ctx && ctx.dayIndex) | 0));
function plan(ctx) {
  const day = dayOf(ctx), c = cell(ctx), scene = SCENES[day][c], f = ctx.family, wild = WILD(f);
  return {
    day, cell: c, scene, set: ["bright", scene === "wedding" ? "bright" : "pj", "red", "mourn"][day],
    king: scene === "king" || scene === "farewell",
    stop: !wild, hurry: wild, wind: windOf(ctx), slow: scene === "home" || scene === "mourners" || (scene === "farewell" && ctx.phase === "dusk"),
  };
}
const sceneOf = (ctx) => plan(ctx).scene;
// Who is in the street, front first, and how many stand on the other cards.
// Kinds: "dancer", "drummer", "vaval", "bride", "groom", "mourner",
// "neighbour"; sleeper: one asleep on his feet, ahead of them.
function castOf(p, phone) {
  const n = (wide, narrow) => (phone ? narrow : wide), some = (k, c) => Array(c).fill(k);
  const table = {
    gather: { street: ["drummer", "drummer", ...some("dancer", n(2, 1))] },
    king: { street: ["dancer", "dancer", "vaval", "drummer", "drummer", ...some("dancer", n(2, 0))], crowd: n(4, 2) },
    vide: { street: ["drummer", "drummer", ...some("dancer", n(4, 3))] },
    pyjamas: { street: ["drummer", ...some("neighbour", n(5, 3))], sleeper: true },
    home: { street: some("neighbour", n(3, 2)) },
    wedding: { street: ["drummer", "bride", "groom", ...some("dancer", n(3, 2))] },
    early: { street: ["drummer", ...some("dancer", n(2, 1))], crowd: n(2, 1) },
    red: { street: ["drummer", "dancer", "drummer", ...some("dancer", n(4, 2))], crowd: n(10, 5) },
    mourners: { street: some("mourner", n(3, 2)) },
    farewell: { street: ["vaval", ...some("mourner", n(6, 4))] },
    afterred: { street: [], scraps: n(6, 4), paper: "red" },
    street: { street: [], scraps: n(6, 4), paper: "mourn" },
  };
  return { crowd: 0, sleeper: false, scraps: 0, paper: null, ...table[p.scene] };
}
// Each member's distance behind the front one (px), by its width.
const WIDTH = { vaval: 100, dancer: 28, neighbour: 28, mourner: 26, drummer: 32, bride: 32, groom: 32 };
function spacing(kinds) {
  let back = 0;
  return kinds.map((k, i) => {
    if (!i) return 0;
    // the couple walk side by side, a little apart from the others
    const prev = kinds[i - 1], near = k === "bride" || prev === "groom";
    return (back += Math.round((WIDTH[prev] + WIDTH[k]) / 2) + (near ? 12 : 0));
  });
}
// The members that fit a street `len` px long (the king is never left out).
function fitting(kinds, len) {
  const out = kinds.slice();
  while (out.length > 1 && spacing(out)[out.length - 1] > len - 30) {
    const i = out.map((k) => k !== "vaval" && k !== "bride" && k !== "groom").lastIndexOf(true);
    if (i < 0) break;
    out.splice(i, 1);
  }
  return out;
}
// Where the front one pauses, px along a street `len` long: all of them on
// the street behind it, and the king (kingBack px behind the front one) where
// he covers least of what is drawn there (cost(x): of him x px along).
function pauseAt(len, span, kingBack, cost) {
  const hi = len - 24, lo = Math.min(hi, span + 30), want = Math.min(hi, Math.max(lo, len * 0.75));
  if (kingBack == null || !cost) return want;
  let best = want, least = cost(want - kingBack);
  for (let x = lo; x <= hi; x += 6) {
    const k = cost(x - kingBack);
    if (k < least - 0.5 || (Math.abs(k - least) <= 0.5 && Math.abs(x - want) < Math.abs(best - want))) { best = x; least = k; }
  }
  return best;
}
// What the street needs above its card (px): the king, or a figure with an umbrella.
const KING_UP = 136, PEOPLE_UP = 52;

// ---- the street
function streetCard(run, p) {
  const up = p.king ? KING_UP : PEOPLE_UP, w = p.king ? 220 : 200;
  const list = DECOR.forPass(run.owner).filter((c) => c.room >= (p.king ? KING_UP : 64) && c.width >= w && c.top > 0 && c.top < innerHeight - 8);
  const cost = (c) => inkCost(c, c.l, c.r - c.l, up) / (c.r - c.l);
  return blankFirst(list.sort((a, b) => cost(a) - cost(b) || b.width - a.width), { w, up })[0] || null;
}

// ---- the people
// The king's float and the two layers of onlookers, as the checks find them.
const KING_ACTOR = { name: "vaval" };
const CROWDS = [{ id: "vv-crowd" }, { id: "vv-crowd-2" }];
// Who has a hand for an umbrella: not the drummers, the couple, the bearers.
const FREE_HANDS = ["dancer", "neighbour", "sleeper", "mourner"];
// One member: { kind, a, stand, act }: how it stands, what it does at the
// pause (a frame, or the first of two). n: its place (which body and skin).
function member(X, C, kind, n) {
  const { run, S, P, look } = X;
  if (kind === "vaval") {
    const mourn = P.scene === "farewell";
    const a = C.actor(mourn ? S.floatMourn : S.floatBright, KING_ACTOR.name, {
      n: 2,
      dress: (el) => {
        LOOKS.dress(run, el, look, { strips: { snow: S.floatSnow }, sweat: false });
        const box = wearFrame(el, S.king, KING_AT.x, KING_AT.y, "king");
        el.fl.prepend(box); // behind the bearers: their hands close round the poles
        if (look.acc === "snow") box.insertAdjacentHTML("beforeend", imgHtml(S.kingSnow, 0, 0));
        // the puppet sways on his poles (turned through the run: its reach declared)
        const w = WIND_SWAY[P.wind], deg = Math.max(1, w.deg * 0.4);
        box.style.transformOrigin = "50% 100%";
        run.fx(box, [{ transform: `rotate(${-deg}deg)` }, { transform: `rotate(${deg}deg)` }],
          { duration: Math.max(800, w.ms), iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
      },
    });
    a.el.dataset.dress = mourn ? "mourn" : "bright";
    return { kind, a, stand: 0, act: 0 };
  }
  const couple = kind === "bride" || kind === "groom", b = kind === "drummer" ? 0 : n % 2;
  const skin = couple ? COUPLE_SKINS[(X.shift + (kind === "groom" ? 1 : 0)) % 2] : skinOf(n + X.shift);
  const set = kind === "neighbour" || kind === "sleeper" ? "pj" : couple ? kind : P.set, cut = couple ? kind : b ? "skirt" : "adult";
  const wet = look.acc === "umbrella" && FREE_HANDS.includes(kind);
  const a = C.actor(S[couple ? `${kind}${skin}` : `${set}${b}${skin}`], kind, {
    dress: (el) => {
      LOOKS.dress(run, el, look, { strips: { snow: S[`${cut}Snow`] }, brow: [12, 6], mouth: [4, 10] });
      if (wet) run.wear(el, S[`umbrella_${set}`] || sharedArt().umbrella, UMBRELLA_AT[0] * 2, UMBRELLA_AT[1] * 2, "umbrella");
      if (kind === "drummer") wearFrame(el, S.drum, 12, 18, "drum");
    },
  });
  a.el.dataset.dress = set;
  const dancing = kind === "dancer" || (kind === "neighbour" && P.scene === "pyjamas"), mourner = kind === "mourner";
  const laden = kind === "drummer" ? DRUM_A : mourner ? (wet ? BOW_GRIP_A : BOW_A) : wet ? GRIP_A : dancing ? DANCE_A : null;
  if (laden != null) a.carry = laden;
  const stand = kind === "drummer" ? DRUM_A : mourner ? laden + 1 : wet ? GRIP_B : STAND;
  const act = couple ? [STAND, RAISE] : kind === "drummer" || dancing ? [laden] : stand;
  return { kind, a, stand, act, wet };
}
// What m does at the pause: the drummers drum, the dancers dance on the
// spot, the couple turn to us and raise a hand now and then, he with the
// bouquet; a mourner and the king stand.
function perform(C, m, d) {
  if (!Array.isArray(m.act)) { C.pose(m.a, m.act, d); return; }
  if (m.act.length === 1) { C.cycle(m.a, m.act[0], 2, 760, d); return; }
  (async () => {
    for (let k = m.kind === "bride" ? 1 : 0; !m.done; k ^= 1) {
      C.pose(m.a, m.act[k], d);
      if (!(await C.wait(900))) return;
    }
  })();
}

// One street's procession: each enters at one end (fading in), walks to its
// place, waits for the others, pauses with them, walks on and fades out at
// the other end.
async function procession(X, card) {
  const { run, P, side, phone } = X, K = castOf(P, phone);
  const L = card ? cardLeg(card, side, 8) : edgeLeg(side, 60), d = legDir(L), len = Math.abs(L.x1 - L.x0);
  const kinds = fitting(K.street, card ? len : innerWidth * 0.8), back = spacing(kinds);
  // (the farewell a little brisker than the other slow walks: its procession is the longest)
  const pace = !P.slow ? 34 : P.king ? 28 : 24;
  const rush = P.hurry ? LOOKS.HURRY : 1, speed = (card ? pace : P.slow ? 55 : 85) * rush;
  // the legs keep pace with the street: a slow walk takes slow steps
  const cycle = (card ? (P.slow ? (P.king ? 1120 : 1300) : 1000) : P.slow ? 700 : 520) / rush;
  const span = back[back.length - 1] || 0, king = kinds.indexOf("vaval"), KW = 64;
  const front = L.x0 + d * (card
    ? pauseAt(len - (K.sleeper ? 40 : 0), span, king < 0 ? null : back[king], (x) => inkCost(card, L.x0 + d * x - KW / 2, KW, KING_UP))
    : len / 2 + span / 2);
  return castPass(run, { side, legs: card ? [L] : null, speed, cycle }, async (C) => {
    const M = kinds.map((k, i) => ({ ...member(X, C, k, i), back: back[i] }));
    const clamp = (m, x) => (card ? Math.min(card.r - m.a.w / 2 - 2, Math.max(card.l + m.a.w / 2 + 2, x)) : x);
    M.forEach((m) => { m.x0 = clamp(m, L.x0); C.place(m.a, m.x0, L.y, d); C.pose(m.a, m.stand, d); m.a.el.style.opacity = "0"; });
    const fade = (a, o0, o1, ms = 500) => C.move(a.el, [{ opacity: o0 }, { opacity: o1 }], ms);
    let sleeper = null;
    if (K.sleeper) {
      sleeper = member(X, C, "sleeper", 4);
      C.place(sleeper.a, clamp(sleeper, front + d * 40), L.y, -d);
      C.pose(sleeper.a, sleeper.wet ? SLEEP_GRIP : SLEEP, -d);
      sleeper.a.el.dataset.awake = "0";
      sleeper.a.el.style.opacity = "0";
      if (!(await fade(sleeper.a, 0, 1))) return false;
      sleeper.a.el.style.opacity = "1";
    }
    let arrived = 0, go = !P.stop;
    const march = async (m) => {
      // each sets out when the front one is its distance ahead (a wide float
      // starts further in from the card's end than a person does)
      if (!(await C.wait((Math.max(0, m.back + (m.x0 - M[0].x0) * d) / speed) * 1000))) return false;
      if (!(await fade(m.a, 0, 1))) return false;
      m.a.el.style.opacity = "1";
      if (P.stop) {
        const x = clamp(m, front - d * m.back);
        if ((x - m.a.x) * d > 1 && !(await C.walk(m.a, L, x))) return false;
        C.pose(m.a, m.stand, d);
        arrived++;
        while (!go) if (!(await C.wait(200))) return false;
        perform(C, m, d);
        if (!(await C.wait(P.king || P.scene === "wedding" ? 3600 : 2600))) return false;
        m.done = true;
      }
      if (!(await C.walk(m.a, L, clamp(m, L.x1)))) return false;
      C.pose(m.a, m.stand, d);
      return fade(m.a, 1, 0, 600);
    };
    const all = Promise.all(M.map(march));
    const lead = (async () => {
      if (!P.stop) go = true; // (a storm: nobody stops, the sleeper is up as soon as they have come)
      for (let t = 0; P.stop && t < 60000 && arrived < M.length; t += 200) if (!(await C.wait(200))) return false;
      if (!sleeper) return (go = true);
      if (!P.stop && !(await C.wait((Math.abs(front - L.x0) / speed) * 1000))) return false;
      // the sleeper wakes, stretches and dances along
      sleeper.a.el.dataset.awake = "1";
      C.pose(sleeper.a, sleeper.wet ? GRIP_B : UP, -d);
      if (!(await C.wait(1100))) return false;
      C.cycle(sleeper.a, sleeper.a.carry = sleeper.wet ? GRIP_A : DANCE_A, 2, 760, -d);
      go = true;
      if (!(await C.wait(P.stop ? 2600 : 600))) return false;
      if (!(await C.walk(sleeper.a, L, clamp(sleeper, L.x1)))) return false;
      C.pose(sleeper.a, sleeper.stand, d);
      return fade(sleeper.a, 1, 0, 600);
    })();
    await Promise.all([all, lead]);
  });
}

// ---- what stands on the cards: onlookers and paper scraps, kept from one
// sequence to the next and faded out when the scene no longer has them
// The blank places for onlookers on the cards of `cards` (a figure w px wide
// reaching up px): the cards' far ends first, then their near ends, never a
// place over words, an icon or another onlooker, 12 px clear of them where
// there is room, 3 at least. → [[{ el, frac }, …], …], a list per end (one
// decoration stands one figure a card). With no blank place at all, the two
// least covered ones.
const CLEAR = [12, 3];
function blankPlaces(cards, w, up) {
  const at = (c, frac, pad, held) => { // as cardSpots places it (its inset: 6 px)
    const lo = Math.round(c.left + 6), hi = lo + Math.max(0, Math.round(c.width - 12) - w);
    const q = quietX(c, lo + frac * (hi - lo) - pad, w + 2 * pad, up, lo - pad, hi - pad, held), x = q.x + pad;
    return { el: c.el, c, x, frac: hi > lo ? (x - lo) / (hi - lo) : 0, cost: q.cost };
  };
  const clear = (c, frac, held) => CLEAR.map((pad) => at(c, frac, pad, held)).find((q) => q.cost < 1);
  const far = cards.map((c) => clear(c, 0.82)).filter(Boolean);
  if (!far.length) return [cards.map((c) => at(c, 0.82, 0)).sort((a, b) => a.cost - b.cost).slice(0, 2)];
  const near = far.filter(({ c }) => c.width >= 180).map(({ c, x }) => clear(c, 0.3, [{ l: x - 8, r: x + w + 8, t: c.top - up, b: c.top, k: 8 }])).filter(Boolean);
  return [far, near];
}
function onlookers(X, street) {
  const { run, S, P, W, look, phone } = X, K = castOf(P, phone), wet = look.acc === "umbrella";
  // another scene or another weather look: new onlookers
  const key = K.crowd && street ? `${P.scene} ${look.acc || ""}` : "";
  if (W.crowd && (W.crowd.some((d) => d.dead) || W.crowdKey !== key || W.crowd.some((d) => d.data.spots.some((s) => s.el === street.el)))) {
    for (const d of W.crowd) if (!d.dead) DECOR.retire(d);
    W.crowd = null;
  }
  if (W.crowd || !key) return;
  const sp = S[`${wet ? "wet" : "on"}_${P.set}00`];
  const cards = byTop(DECOR.forPass(run.owner), (c) => c.el !== street.el && c.width >= 110 && c.top < innerHeight - 8);
  let n = 0;
  const lists = blankPlaces(cards, sp.w, sp.h - 2).map((l) => l.slice(0, Math.max(0, K.crowd - n)).map((s) => {
    const i = n++;
    return { el: s.el, frac: s.frac, flip: i % 3 === 2, frame: !wet && i % 3 === 1 ? 1 : 0, b: i % 2, skin: skinOf(i + X.shift) };
  })).filter((l) => l.length);
  if (!lists.length) return;
  W.crowdKey = key;
  W.crowd = lists.map((list, i) => crowdSpots(X, CROWDS[i].id, list, wet));
}
function crowdSpots(X, id, list, wet) {
  const { run, S, P, look } = X, set = P.set;
  const d = cardSpots(run, id, list, {
    h: 58,
    sprite: (box) => { const s = box.data.spots.find((q) => q.el === box.card.el) || list[0]; return S[`${wet ? "wet" : "on"}_${set}${s.b}${s.skin}`]; },
    drawn: (box, s) => {
      s.pic = box.el.querySelector("[data-spot]");
      Object.assign(s.pic.dataset, { dress: set, look: look.acc || "" });
      const snow = S[`on${s.b}Snow`];
      if (look.acc === "snow") s.pic.firstElementChild.insertAdjacentHTML("beforeend", imgHtml(snow, 0, 0, { style: `transform:translateX(${-s.frame * snow.w}px)` }));
    },
  });
  const hop = () => { // now and then one of them hops, umbrella and all
    if (d.dead || run.dead) return;
    const s = d.data.spots[Math.floor(Math.random() * d.data.spots.length)];
    if (s && s.pic && s.pic.isConnected) run.fx(s.pic, [{ transform: "translateY(0)" }, { transform: `translateY(${-HOP * 2}px)` }, { transform: "translateY(0)" }], { duration: 420, iterations: 2 });
    run.later(900, hop);
  };
  run.later(900, hop);
  return d;
}
// Paper left on the cards (or, without any, along the bottom of the screen).
const paperOf = (S, kind) => (kind === "red" ? S.paperRed : S.paperMourn);
function scraps(X) {
  const { run, S, W, P, phone } = X, K = castOf(P, phone);
  if (W.paper && (W.paper.dead || W.paperKey !== K.paper)) { if (!W.paper.dead) DECOR.retire(W.paper); W.paper = null; }
  if (!W.paper && K.scraps) {
    const sp = paperOf(S, K.paper);
    const cards = blankFirst(byTop(DECOR.forDecor(run.owner), (c) => c.width >= 90 && c.top < innerHeight - 8), { w: sp.w, up: sp.h - PAPER_SINK }).slice(0, K.scraps);
    if (cards.length) {
      W.paperKey = K.paper;
      W.paper = cardSpots(run, "vv-scraps", cards.map((c, i) => ({ el: c.el, frac: 0.2 + ((i * 0.31) % 0.65), frame: i % 2, flip: i % 3 === 2 })), { h: sp.h, sink: PAPER_SINK, sprite: () => sp });
    }
  }
  if (W.paper || W.lowKey !== K.paper) sweepLow(X); // on the cards now, or another day's
  if (!W.paper && K.scraps) scrapsBelow(X, K.paper);
}
function scrapsBelow(X, kind) {
  const { run, S, W } = X, sp = paperOf(S, kind);
  if (W.low) return;
  W.lowKey = kind;
  if (!W.lowEnd) { W.lowEnd = true; run.atEnd(() => sweepLow(X)); }
  W.low = [0.3, 0.64].map((f, i) => {
    const el = frameEl(sp, i, 0, 0, { attrs: 'data-sf-fixed="1" data-scraps' });
    Object.assign(el.style, { left: `${f * 100}vw`, top: "auto", bottom: "2px" }); // (follows a resize by itself)
    run.stage.appendChild(el);
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900 });
    return el;
  });
}
// The paper along the bottom fades out: when the window ends, when the scene
// changes, when there are cards for it after all. → when it is gone.
function sweepLow(X) {
  const { run, W } = X, low = W.low;
  W.low = W.lowKey = null;
  return Promise.all((low || []).map((el) => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove())));
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), W = run.vv || (run.vv = { step: 0 });
  const side = W.step++ % 2 ? -1 : 1, P = plan(ctx), phone = innerWidth < 600;
  const X = { run, S, ctx, P, W, side, phone, look: LOOKS.of(ctx), shift: W.step % 3 };
  if (!(await run.settle(1500))) return;
  scraps(X);
  if (!castOf(P, phone).street.length) { // nobody: only what the day left behind
    onlookers(X, null);
    await run.sleep(9000);
    return;
  }
  const card = streetCard(run, P);
  onlookers(X, card);
  await procession(X, card);
  await run.sleep(900 + Math.random() * 600);
}

defineSeason({
  id: "vaval-fr",
  name: "Le carnaval de Martinique",
  since: "0.3.4",
  cultures: ["france"],
  region: "Martinique",
  date: DATE.westernEaster(-49, 4), // Dimanche gras to Ash Wednesday
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "Vaval", select: '[data-sf-actor="vaval"]' },
    decor: { name: "the onlookers", id: "vv-crowd", min: 1 },
  },
  internals: {
    ART, VV_PAL, SCENES, SETS, SKINS, SKIN_OF, COUPLE_SKINS, TROUSERS, SKIRTS, BRIDE, GROOM, PYJAMA, KING, FLOATS, KING_AT, BAR_ROW, POLE_X, BOUQUET, SCRAPS, WIDTH, KING_UP, PEOPLE_UP, HOP,
    STAND, UP, SLEEP, BOW_A, BOW_B, GRIP_A, GRIP_B, RAISE,
    sprites, plan, sceneOf, castOf, spacing, fitting, pauseAt, clothes,
  },
});
} // end of the show's own code
}

// Skyfolk 0.3.4, show file "vingt-deux-me-fr": built from src/seasons/vingt-deux-me-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "vingt-deux-me-fr";
export const helpers = ["route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, blankCost, blankFirst, boxesOf, breath, byTop, cardLeg, cast, castPass, defineSeason, edgeLeg, fadeFrame, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, hl, imgHtml, inView, lazyArt, line, onCardEl, out, ownCard, puff, px, quietX, setFrame, sharedArt, shown, steadyGlowHtml, sweat, tint, windOf } = K;
{ // the show's own code
// vingt-deux-me-fr: 22 mé (Martinique, 22 May), the abolition of slavery: a conch shell at daybreak and rows of drummers astride their drums, people walking up a hill road, a singer, a chorus and two dancers before the drum with dominoes nearby, and at dusk and night a line of torches
//
// A memorial day: sober and proud, never playful. The people are people of
// today in ordinary clothes; nothing of 1848 is drawn. The only fire is the
// flame of the torches, held still. Nobody jumps or bounces: walkers fade in,
// walk and fade out. The drum lies on its side, the drummer sits astride it
// with both hands on the skin, a second player behind with two short sticks.
//
// One scene for each time of day (sceneOf): the small hours one person
// waiting by a drum (the show's own), dawn the conch and the drums, morning
// the march, afternoon the song and dance, dusk and night the torches. The
// scenes that stay put are card decorations (they come back after a scroll or
// a resize); the walkers are cast actors. Without cards everything stands or
// walks along the bottom of the screen.

// ---- palette: skins 1-5, then plain clothes, wood, goat skin, flame
const VD_PAL = {
  ...PAL, 1: "#5c3624", 2: "#754529", 3: "#8d5836", 4: "#a66c44", 5: "#bd845a", h: "#1c1514", x: "#aaa39c",
  q: "#e9e4d6", c: "#c96a4a", t: "#2f8683", p: "#76508c", j: "#3d5a85", m: "#8a7a55", z: "#474752",
  i: "#ecd9ad", f: "#f08a2a", 6: "#e79a8c", 7: "#f9d9c6", 8: "#c98295", 9: "#93a56b",
};

// ---- the people: capitals are tinted per person (H hair, S skin, J top,
// D the top's shade, P trousers or skirt, Q the far leg, F shoes)
const HAIR = {
  short: ["....HHHH....", "...HHHHHH...", "...HHSSSS...", "...HSSSkS...", "...HSSSSSS..", "....SSSSS...", ".....SS....."],
  round: ["...HHHHH....", "..HHHHHHH...", "..HHHHSSS...", "..HHHSSkS...", "..HHSSSSSS..", "....SSSSS...", ".....SS....."],
  bun: [".HH.HHHH....", ".HHHHHHHH...", "...HHSSSS...", "...HSSSkS...", "...HSSSSSS..", "....SSSSS...", ".....SS....."],
  long: ["....HHHH....", "...HHHHHH...", "..HHHSSSS...", "..HHSSSkS...", "..HHSSSSSS..", "..HH.SSSS...", "..HH.SS....."],
  bald: ["............", "....SSSS....", "...SSSSSS...", "...HSSSkS...", "...HSSSSSS..", "....SSSSS...", ".....SS....."],
};
const TORSO = ["....JJJJ....", "...JJJJJJ...", "...JJDDJJ...", "...JJDDJJ...", "...JJDDJJ...", "...JJJDDJ...", "...JJJJSS..."];
// the same without the resting arm, for a figure whose two arms are drawn
const TORSO_OPEN = ["....JJJJ....", ...Array(6).fill("...JJJJJJ...")];
const LEGS = {
  trousers: {
    stand: ["....PPPP....", "....PPPP....", "....PPPP....", "....PPPP....", "....PPPP....", "....PPPP....", "....PPPP....", "....FFFFF..."],
    stride: ["....PPPP....", "...QPPPPP...", "...QQ..PP...", "..QQ....PP..", "..QQ....PP..", ".QQ......PP.", ".QQ......PP.", ".FF......FFF"],
    pass: ["....PPPP....", "....PPPP....", "....PPPPP...", "....PP.QQ...", "....PP..QQ..", "....PP..FF..", "....PP......", "....FFF....."],
  },
  skirt: {
    stand: ["....PPPP....", "...PPPPPP...", "...PPPPPP...", "..PPPPPPPP..", "..PPPPPPPP..", "....SS.SS...", "....SS.SS...", "....FF.FFF.."],
    stride: ["....PPPP....", "...PPPPPP...", "...PPPPPPP..", "..PPPPPPPPP.", "..PPPPPPPPP.", "....SS..SS..", "...SS....SS.", "...FF....FF."],
    pass: ["....PPPP....", "...PPPPPP...", "...PPPPPP...", "..PPPPPPPP..", "..PPPPPPPP..", "....SS.SS...", "....SS..FF..", "....FF......"],
  },
};
// hair, skin, top, top's shade, legs, their colour, shoes: thirteen people,
// each with one look in every scene, and each at most once in a scene
const PEOPLE = [
  { hair: "short", S: "2", H: "h", J: "q", D: "x", legs: "trousers", P: "j", F: "k" },
  { hair: "bun", S: "4", H: "h", J: "t", D: "j", legs: "skirt", P: "z", F: "a" },
  { hair: "round", S: "3", H: "h", J: "y", D: "b", legs: "trousers", P: "z", F: "k" },
  { hair: "long", S: "5", H: "k", J: "c", D: "d", legs: "trousers", P: "j", F: "a" },
  { hair: "bald", S: "1", H: "x", J: "e", D: "z", legs: "trousers", P: "m", F: "k" },
  { hair: "short", S: "3", H: "x", J: "p", D: "z", legs: "skirt", P: "j", F: "k" },
  { hair: "round", S: "2", H: "h", J: "v", D: "u", legs: "trousers", P: "a", F: "k" },
  { hair: "long", S: "1", H: "h", J: "q", D: "x", legs: "skirt", P: "c", F: "a" },
  { hair: "bun", S: "5", H: "k", J: "9", D: "m", legs: "trousers", P: "z", F: "k" },
  { hair: "bald", S: "2", H: "h", J: "8", D: "p", legs: "trousers", P: "j", F: "k" },
  { hair: "short", S: "4", H: "k", J: "u", D: "j", legs: "trousers", P: "z", F: "k" },
  { hair: "long", S: "3", H: "h", J: "g", D: "v", legs: "skirt", P: "p", F: "k" },
  { hair: "round", S: "1", H: "x", J: "c", D: "d", legs: "trousers", P: "z", F: "k" },
];
const colours = (w) => ({ H: w.H, S: w.S, J: w.J, D: w.D, P: w.P, Q: w.P === "z" ? "k" : "z", F: w.F });
const bodyOf = (w, legs, torso = TORSO) => [...HAIR[w.hair], ...torso, ...LEGS[w.legs][legs]];
// A figure on a wider grid (its left edge at x 0), then details.
const wide = (rows, w, h, dy = 0) => { const g = grid(w, h); rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x, y + dy, ch); })); return g; };
const limb = (g, x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); line(g, x0, y0 + 1, x1, y1 + 1, ch); };
const block = (g, x, y, ch) => { hl(g, x, x + 1, y, ch); hl(g, x, x + 1, y + 1, ch); };
// The head of person w (rows 0-6 of the standing figure) at (x, y), in its
// own colours; flip: facing left, x still its left edge.
const headOn = (g, w, x, y, flip) => HAIR[w.hair].forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") px(g, x + (flip ? 11 - i : i), y + j, w[ch] || ch); }));
// A hand up in front, at the chest, that holds an umbrella: the shaft (one
// pixel past the nose) ends in it. HOLD: the shaft's last pixel.
const HOLD = [11, 10];
const heldUp = (g, w) => { limb(g, 6, 9, 8, 11, w.D); limb(g, 9, 11, 10, 10, w.D); block(g, 11, 9, w.S); };

// Walkers: 0-3 the walk, 4 standing; in the rain with a hand up for the umbrella.
const STEPS = ["stride", "pass", "stride", "pass", "stand"];
const MARCHERS = [0, 1, 2, 3, 4, 5, 6];
const WALKER = MARCHERS.map((i) => tint(STEPS.map((k) => bodyOf(PEOPLE[i], k)), colours(PEOPLE[i])));
const WALKER_RAIN = MARCHERS.map((i) => tint(STEPS.map((k) => { const g = wide(bodyOf(PEOPLE[i], k), 14, 22); heldUp(g, PEOPLE[i]); return out(g); }), colours(PEOPLE[i]), true));

// Torch bearers: the arm forward, the stick beyond the face, the flame two
// rows clear above the head; 0-3 the walk, 4 standing. Flame 0 upright, 1
// leaning ahead, away from the head (wind), 2 low (rain). The flame is the same in every walk frame: it never flickers.
const FLAMES = [
  ["..y..", ".fyf.", ".fyyf", "ffyyf", "ffyff", ".fff."],
  [".....", "....y", "..yff", "fyyf.", "fyff.", "fff.."],
  [".....", ".....", ".....", "..y..", ".fyf.", ".fff."],
];
function bearerOf(w, legs, flame) {
  const g = wide(bodyOf(w, legs), 17, 30, 8);
  limb(g, 6, 17, 12, 16, w.D);
  block(g, 12, 16, w.S);
  for (let y = 6; y <= 15; y++) px(g, 13, y, "a");
  FLAMES[flame].forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x + 11, y, ch); }));
  return out(g);
}
const BEARER_PEOPLE = [0, 1, 2, 3, 4, 6];
const BEARER = BEARER_PEOPLE.map((i) => [0, 1, 2].flatMap((flame) => tint(STEPS.map((k) => bearerOf(PEOPLE[i], k, flame)), colours(PEOPLE[i]), true)));
// ---- the drum, lying on its side: a hollowed trunk, a little narrower at the
// back, and the goat skin on its right end seen nearly edge on; 24 wide from x
const trunkTop = (k) => Math.round(14 - (2 * k) / 19); // its top row, k px from the back end
function drumOn(g, x) {
  for (let k = 0; k <= 19; k++) {
    const top = trunkTop(k), ch = k === 0 || k === 4 || k === 15 ? "a" : "b";
    for (let y = top; y <= 20; y++) px(g, x + k, y, y === 20 ? "a" : ch);
  }
  [2, 1, 0, 0, 0, 0, 0, 0, 1, 2].forEach((end, i) => { px(g, x + 18 + end, 11 + i, "a"); hl(g, x + 19 + end, x + 23 - end, 11 + i, "i"); });
}
// One drum with its two players, 34 × 21, facing right: d astride it, t behind.
// f: 0 both hands on the skin and both sticks on the wood, 1 and 2 one hand
// and one stick lifted. No hand comes higher than the chin.
function unitOf(d, t, f) {
  const g = grid(34, 21);
  drumOn(g, 10);
  // the second player, kneeling behind the drum
  headOn(g, t, 0, 3);
  for (let y = 10; y <= 15; y++) hl(g, 3, 7, y, t.J);
  for (let y = 16; y <= 18; y++) hl(g, 2, 7, y, t.P);
  hl(g, 2, 8, 19, t.P); hl(g, 1, 8, 20, t.P); px(g, 0, 20, t.F); px(g, 0, 19, t.F);
  // two short sticks slanting down to the wood; only the tip lifts
  const a = f === 1 ? 2 : 0, b = f === 2 ? 2 : 0;
  limb(g, 6, 10, 9, 10, t.D); block(g, 10, 10, t.S); line(g, 12, 11, 17, 13 - b, "i");
  limb(g, 5, 13, 8, 14, t.D); block(g, 9, 14, t.S); line(g, 11, 15, 16, 17 - a, "i");
  // the drummer astride the drum, leaning to the skin
  headOn(g, d, 18, 0);
  [[20, 24], [20, 25], [20, 25], [19, 25], [19, 24], [18, 23]].forEach(([x0, x1], i) => hl(g, x0, x1, 7 + i, i === 5 ? d.P : d.J));
  // the leg first, its dark edge parting it from the wood; then both arms down onto the skin
  line(g, 19, 14, 23, 17, "o"); line(g, 21, 18, 20, 20, "o");
  limb(g, 19, 12, 24, 15, d.P); line(g, 20, 12, 25, 15, d.P); limb(g, 24, 16, 23, 18, d.P); line(g, 25, 16, 24, 19, d.P);
  hl(g, 22, 25, 20, d.F); hl(g, 22, 24, 19, d.F);
  // a short sleeve, a bare forearm and a hand over the rim, flat on the goat
  // skin: the near hand on its near side, the far hand beyond it
  const far = f === 2 ? 3 : 0, near = f === 1 ? 3 : 0;
  line(g, 25, 8, 27, 8, d.D); line(g, 28, 8, 31, 9 - (far >> 1), d.S);
  for (let y = 10; y <= 12; y++) hl(g, 32, 33, y - far, d.S);
  limb(g, 23, 8, 25, 10 - (near >> 1), d.D); line(g, 26, 9, 28, 9, "o"); limb(g, 26, 10 - (near >> 1), 28, 11 - near, d.S);
  for (let y = 11; y <= 13; y++) hl(g, 29, 30, y - near, d.S);
  return out(g);
}
// The players of each drum, [astride, with the sticks]: the first six at dawn, the fourth in the afternoon too.
const PAIRS = [[0, 1], [8, 4], [9, 7], [10, 11], [3, 5], [12, 6]];
const UNIT = PAIRS.flatMap(([a, b]) => [0, 1, 2].map((f) => unitOf(PEOPLE[a], PEOPLE[b], f)));

// ---- the conch shell: 0 held at the waist, 1 at the lips, 2 sounding
const CONCH_ROWS = ["...66.", "66767.", "..6776", "...66."];
function conchOf(w, f) {
  const g = wide(bodyOf(w, "stand"), 20, 22);
  const at = f ? [10, 3] : [10, 11];
  if (f) { limb(g, 7, 8, 11, 7, w.D); block(g, 11, 7, w.S); } else { limb(g, 7, 9, 10, 12, w.D); block(g, 9, 13, w.S); }
  CONCH_ROWS.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x + at[0], y + at[1], ch); }));
  if (f === 2) for (const [x, y] of [[17, 2], [18, 3], [18, 4], [18, 5], [17, 6]]) px(g, x, y, "v");
  return out(g);
}
const CONCH_BLOWER = 2;
const CONCH = tint([0, 1, 2].map((f) => conchOf(PEOPLE[CONCH_BLOWER], f)), colours(PEOPLE[CONCH_BLOWER]), true);

// ---- the song: 0 quiet, 1 singing (the mouth open, a hand raised before the
// chest); in the rain that hand holds an umbrella in both
function singerOf(w, f, rain) {
  const g = wide(bodyOf(w, "stand"), 14, 22);
  if (f) px(g, 8, 5, "k");
  if (rain) heldUp(g, w);
  else if (f) { limb(g, 6, 9, 10, 10, w.D); block(g, 11, 9, w.S); }
  return out(g);
}
const sing = (i, rain) => tint([0, 1].map((f) => singerOf(PEOPLE[i], f, rain)), colours(PEOPLE[i]), true);
const SINGERS = [5, 6, 1]; // who calls, then the two who answer

// ---- the two dancers: 0 standing, 1 and 2 a step, the arms open; their feet
// never leave the ground
function dancerOf(w, f) {
  const g = wide(bodyOf(w, STEPS[f ? f - 1 : 4], f ? TORSO_OPEN : TORSO), 16, 22);
  if (f === 1) { limb(g, 7, 8, 12, 9, w.D); block(g, 12, 9, w.S); limb(g, 4, 8, 1, 11, w.D); block(g, 0, 11, w.S); }
  if (f === 2) { limb(g, 7, 8, 12, 12, w.D); block(g, 12, 12, w.S); limb(g, 4, 8, 1, 13, w.D); block(g, 0, 13, w.S); }
  return out(g);
}
const DANCERS = [7, 0];

// ---- neighbours at dominoes: 54 × 20; upright tiles before each player, a
// short run of flat ones between them. 0 both still, 1 the left one's hand at
// a tile, 2 the right one's
const TABLE = [4, 3];
function seated(g, w, x, flip, reach) {
  const P = (X, y, ch) => px(g, flip ? x + 11 - X : x + X, y, ch);
  const H = (x0, x1, y, ch) => { for (let X = x0; X <= x1; X++) P(X, y, ch); };
  headOn(g, w, flip ? x + 1 : x - 1, 1, flip);
  for (let y = 8; y <= 13; y++) H(2, 6, y, w.J);
  H(2, 9, 14, w.P); H(2, 9, 15, w.P);
  for (let y = 16; y <= 18; y++) H(8, 9, y, w.P);
  H(8, 10, 19, w.F);
  for (let y = 16; y <= 19; y++) H(2, 3, y, "a");
  H(1, 5, 16, "b");
  const hy = reach ? 8 : 10;
  H(5, 7, 10, w.D); H(6, 9, reach ? 9 : 11, w.D); H(6, 9, 10, w.D); H(10, 11, hy, w.S); H(10, 11, hy + 1, w.S);
}
function dominoOf(f) {
  const g = grid(54, 20);
  seated(g, PEOPLE[TABLE[0]], 0, false, f === 1);
  seated(g, PEOPLE[TABLE[1]], 42, true, f === 2);
  for (let y = 12; y <= 14; y++) hl(g, 11, 42, y, y === 14 ? "a" : "l");
  for (let y = 15; y <= 19; y++) { px(g, 13, y, "a"); px(g, 40, y, "a"); }
  for (const x of [13, 16, 36, 39]) for (let y = 9; y <= 11; y++) hl(g, x, x + 1, y, y === 10 ? "k" : "n");
  for (const x of [19, 25, 31]) for (let y = 12; y <= 13; y++) { hl(g, x, x + 4, y, "n"); px(g, x + 2, y, "k"); }
  return out(g);
}
const DOMINOES = [0, 1, 2].map(dominoOf);

// ---- the small hours: one person on the ground beside a silent drum; 0 a
// hand on the knee, 1 that hand laid on the drum; in the rain the other hand
// holds an umbrella (WAIT_HOLD: the shaft's last pixel)
const WAIT_HOLD = [11, 11];
function waitOf(w, f, rain) {
  const g = grid(38, 21);
  drumOn(g, 14);
  headOn(g, w, -2, 6);
  for (let y = 13; y <= 18; y++) hl(g, 1, 5, y, w.J);
  hl(g, 1, 7, 19, w.P); hl(g, 1, 7, 20, w.P);
  limb(g, 5, 19, 8, 15, w.P); limb(g, 8, 15, 10, 19, w.P); hl(g, 9, 11, 20, w.F);
  if (rain) { limb(g, 5, 13, 10, 11, w.D); block(g, 11, 10, w.S); }
  if (f) { limb(g, 3, 15, 8, 14, w.D); limb(g, 8, 14, 14, 13, w.D); block(g, 15, 12, w.S); } else { limb(g, 3, 15, 6, 16, w.D); block(g, 7, 15, w.S); }
  return out(g);
}
const waiting = (rain) => [0, 1].map((f) => waitOf(PEOPLE[0], f, rain));

const art = (frames, extra) => ({ frames, pal: VD_PAL, ...extra });
const ART = {
  unit: art(UNIT), conch: art(CONCH), dominoes: art(DOMINOES), wait: art(waiting(false)), waitRain: art(waiting(true)),
};
DANCERS.forEach((p, i) => { ART[`dancer${i}`] = art(tint([0, 1, 2].map((f) => dancerOf(PEOPLE[p], f)), colours(PEOPLE[p]), true)); });
SINGERS.forEach((p, i) => { ART[`singer${i}`] = art(sing(p, false)); ART[`singer${i}Rain`] = art(sing(p, true)); });
WALKER.forEach((f, i) => { ART[`walker${i}`] = art(f); ART[`walker${i}Rain`] = art(WALKER_RAIN[i]); });
BEARER.forEach((f, i) => { ART[`bearer${i}`] = art(f); });
// Snow, an overlay for every figure out in it: on each head, and on the
// drum's wood where nothing stands over it; ok(x, y): how low the top of
// column x may lie (never the nose).
const snowOn = (frames, ok) => frames.map((f) => {
  const g = grid(f[0].length + 2, f.length + 2);
  for (let x = 0; x < f[0].length; x++) { const y = f.findIndex((r) => r[x] !== "."); if (y >= 0 && ok(x, y, f[y][x])) px(g, x + 1, y + 1, "n"); }
  return out(g);
});
const wood = (y, ch) => y >= 11 && y <= 14 && "ab".includes(ch);
const SNOW = {
  unit: (x, y, ch) => y <= (x < 12 ? 5 : 2) || wood(y, ch),
  wait: (x, y, ch) => y <= 8 || wood(y, ch),
  bearer: (x, y, ch) => y >= 8 && y <= 10 && !"yfa".includes(ch),
};
for (const [name, a] of Object.entries(ART)) {
  if (!/Rain$|dominoes/.test(name)) ART[`${name}Snow`] = art(snowOn(a.frames, SNOW[name.replace(/\d$/, "")] || ((x, y) => y <= 2)), { ring: false });
}
const sprites = lazyArt(ART);

// ---- the plan of one sequence: pure, from the context alone
const SCENES = ["wait", "drums", "march", "bele", "torches"];
function sceneOf(ctx) {
  const c = ctx || {};
  if (c.phase === "dawn") return "drums";
  if (c.phase === "morning") return "march";
  if (c.phase === "dusk") return "torches";
  if (c.phase === "night") return c.rising === true ? "wait" : "torches";
  return "bele";
}
function plan(ctx) {
  const c = ctx || {}, fam = c.family, band = c.band, scene = sceneOf(c);
  const rain = fam === "rain" || fam === "storm", snow = fam === "snow", windy = windOf(c) >= 2;
  return {
    scene,
    rain, snow,
    flame: rain ? 2 : windy ? 1 : 0,
    glow: fam === "fog" ? 64 : c.phase === "night" ? 52 : 40,
    dominoes: scene === "bele" && !rain && !snow && fam !== "exceptional",
    breath: band === "freezing" || band === "cold",
    sweat: band === "hot" && !rain && !snow,
    pace: fam === "storm" || fam === "exceptional" ? 1.35 : 1,
  };
}

// ---- the scenes that stay put: rows of figures along a card
const GAP = 6, INSET = 4, ROW_H = 64; // (an umbrella's top is 62 px up)
const BEAT = 320; // ms, one step of a scene that stays put
const rowW = (items) => items.reduce((s, it, i) => s + it.w + (i < items.length - 1 ? it.gap : 0), 0);
// The row without the figure it can best do without.
function fewer(items) {
  let worst = 0;
  items.forEach((it, i) => { if (it.drop >= items[worst].drop) worst = i; });
  return items.filter((_, i) => i !== worst);
}
// The figures of a row that fit w px, centred; need: kept in this order when
// the card is narrow (the rest is left out, never squeezed). → [{ …item, x }]
function layout(items, w) {
  let keep = items;
  while (keep.length > 1 && rowW(keep) > w) keep = fewer(keep);
  let x = Math.round((w - rowW(keep)) / 2);
  return keep.map((it) => { const at = { ...it, x }; x += it.w + it.gap; return at; });
}
// (a picture's width on screen: its frame and the ring round it, 2 px a pixel)
const item = (fig, sp, o = {}) => ({ fig, sp, w: (ART[sp].frames[0][0].length + 2) * 2, h: (ART[sp].frames[0].length + 2) * 2, drop: 0, gap: GAP, ...o });
// The figures of each scene: those of its first card, then the ones for
// other cards. drop: on a narrow card the highest goes first, so the drums
// outlast the conch, and the song keeps its singer and an answer.
function rows(scene, P) {
  if (scene === "drums") {
    const unit = (k) => item("drum", "unit", { variant: k, drop: k });
    return [[item("conch", "conch", { drop: 1.5 }), unit(0), unit(1), unit(2)], [unit(3), unit(4), unit(5)]];
  }
  const wet = P.rain ? "Rain" : "";
  if (scene === "bele") {
    const first = [
      item("drum", "unit", { variant: 3, gap: 10 }),
      item("dancer", "dancer0", { flip: true, drop: 2 }), item("dancer", "dancer1", { flip: true, gap: 10 }),
      item("singer", `singer0${wet}`, { flip: true }),
      item("chorus", `singer1${wet}`, { flip: true, drop: 1 }), item("chorus", `singer2${wet}`, { flip: true, drop: 3 }),
    ];
    return P.dominoes ? [first, [item("dominoes", "dominoes", { drop: 9 })]] : [first];
  }
  if (scene === "wait") return [[item("waiter", `wait${wet}`)]];
  return [];
}
// All of them in one line, for a screen without cards: the table a little
// apart from the song, and the first to go where the line does not fit.
function oneLine(scene, P) {
  const [first, ...more] = rows(scene, P);
  return P.dominoes ? [...first.slice(0, -1), { ...first.at(-1), gap: 48 }, ...more.flat()] : [first, ...more].flat();
}
// Which frame a figure shows at the step t of the scene (k: its place in the
// row; begun: how many drums have joined). The conch opens the day, and is
// lowered once the drums are all in.
function frameOf(it, k, t, begun) {
  if (it.fig === "drum") return it.variant * 3 + (it.variant < begun ? [1, 0, 2, 0][t % 4] : 0);
  if (it.fig === "conch") return t < 3 || begun >= PAIRS.length ? 0 : t % 4 < 2 ? 2 : 1;
  if (it.fig === "singer") return (t % 12) < 6 ? 1 : 0;
  if (it.fig === "chorus") return (t % 12) >= 6 ? 1 : 0;
  if (it.fig === "dancer") return [1, 0, 2, 0][Math.floor((t + (k % 2) * 2) / 2) % 4];
  if (it.fig === "dominoes") return [0, 0, 0, 1, 1, 0, 0, 2, 2, 0, 0, 0][Math.floor(t / 2) % 12];
  return (t % 16) >= 9 ? 1 : 0; // the one waiting
}
// Where the shared umbrella goes on a sprite w px wide so that its shaft (its
// ninth column, down to its seventeenth row) ends at pixel [x, y], in the
// hand → [left, top] px; behind the figure, so the hand closes over it.
const holdAt = ([x, y], w, flip) => [flip ? w - (x + 1) * 2 - 20 : (x + 1) * 2 - 18, (y + 1) * 2 - 34];
const holdOf = (sp) => (/Rain$/.test(sp) ? (sp.startsWith("wait") ? WAIT_HOLD : HOLD) : null);
function drawRow(box) {
  const S = sprites(), d = box.data, row = layout(d.items, box.w);
  // the row stands where the card above is emptiest (the middle when all is alike)
  const x0 = row[0].x, rw = rowW(row), up = Math.max(...row.map((it) => it.h));
  const off = rw < box.w ? Math.round(quietX(box.card, box.x + x0, rw, up, box.x, box.x + box.w - rw).x - box.x - x0) : 0;
  let h = "";
  for (const [i, it0] of row.entries()) {
    const it = { ...it0, x: it0.x + off };
    const sp = S[it.sp], y = box.h - sp.h;
    const f = frameOf(it, i, d.t, d.begun), hold = holdOf(it.sp), snow = d.snow && S[`${it.sp}Snow`];
    if (hold) { const [ux, uy] = holdAt(hold, sp.w, it.flip); h += imgHtml(sharedArt().umbrella, it.x + ux, y + uy, { attrs: "data-umbrella" }); }
    h += frameHtml(sp, f, it.x, y, { flip: it.flip, attrs: `data-fig="${it.fig}" data-i="${i}"` });
    if (snow) h += frameHtml(snow, f, it.x, y, { flip: it.flip, attrs: `data-snow="${i}"` });
  }
  box.el.innerHTML = h;
}
// Step every figure of a row on, in place (a redraw gives the same picture).
function stepRow(dec, t, begun) {
  if (!dec || dec.dead) return;
  Object.assign(dec.data, { t, begun });
  const S = sprites();
  for (const b of boxesOf(dec)) {
    layout(dec.data.items, b.w).forEach((it, i) => {
      const f = frameOf(it, i, t, begun);
      const el = b.el.querySelector(`[data-i="${i}"]`), snow = b.el.querySelector(`[data-snow="${i}"]`);
      if (el) setFrame(el, S[it.sp], f);
      if (snow) setFrame(snow, S[`${it.sp}Snow`], f);
    });
  }
}
// Cards that can hold a row, those where it would cover least of what is
// drawn above them first (an empty spot before any other).
function rowCards(run, h, list = DECOR.forDecor(run.owner)) {
  const own = ownCard(run), need = { w: 240, up: h };
  const fit = list.filter((c) => c.el !== own && c.width >= 170 && c.room >= h && c.top < innerHeight - 24);
  const cost = new Map(fit.map((c) => [c, blankCost(c, { ...need, w: Math.min(need.w, c.width - 2 * INSET) })]));
  return blankFirst(byTop(fit).sort((a, b) => cost.get(a) - cost.get(b)), need);
}
// Of cards in order of choice, those at least w px wide before the rest.
const wideFirst = (cards, w) => [...cards.filter((c) => c.width >= w), ...cards.filter((c) => c.width < w)];
// The decorations are drawn again on the page as it is now (after a scroll, a
// resize or a dialog), or about a second and a half has passed.
async function settled(run) {
  for (let i = 0; i < 25 && DECOR.on && DECOR.state !== "shown"; i++) if (!(await run.sleep(60))) return false;
  return !run.dead;
}
// d while it stands on a card in view, else null. One whose card has left the
// screen is gone for good: were it kept, it would come back on a scroll beside
// the same people somewhere else.
function inView(d) {
  if (!d || d.dead || d.leaving) return null;
  if (boxesOf(d).length) return d;
  DECOR.remove(d, false);
  return null;
}
// The rows after the first are extras: only where they cover nothing drawn
// above their card, with fewer figures where all of them do not fit; no such
// place, no more rows. → { c, items } or null.
const quiet = (c, items) => rowW(items) <= c.width - 2 * INSET && blankCost(c, { w: rowW(items), up: Math.max(...items.map((it) => it.h)) }) <= 0.5;
function quietRow(cards, items) {
  for (let some = items; some.length; some = some.length > 1 ? fewer(some) : []) {
    const c = cards.find((k) => quiet(k, some));
    if (c) return { c, items: some };
  }
  return null;
}
// The decorations of a sitting scene, one per card, kept while the scene
// lasts and their cards are in view (st.rows: the first row, then as many
// more as it takes to seat the others where there is a blank place).
async function setRows(run, st, P) {
  st.rows = st.rows.map(inView);
  if (!st.rows[0]) await clearRows(st); // the first row went: the scene starts again on the cards in view
  if (run.dead) return;
  const [all, ...more] = rows(P.scene, P), cards = rowCards(run, ROW_H);
  const free = () => cards.filter((k) => !st.rows.some((o) => o && o.data.el === k.el));
  const put = (n, el, items) => {
    const was = st.rows[n], want = { items, snow: P.snow }, key = JSON.stringify(want);
    if (was) {
      // umbrellas up, snow on: the row changes by a cross-fade
      if (was.data.key !== key) { Object.assign(was.data, want); fadeFrame(run, was, key, 900, "key"); }
      return;
    }
    st.rows[n] = inView(run.decorate({
      id: n ? `row-${n + 1}` : "row", zone: "top", h: ROW_H, inset: INSET, sink: 2,
      pick: onCardEl(el), data: { ...want, el, key, t: st.t, begun: st.begun },
      draw: drawRow, grow: (b) => fadeIn(b, 900), leave: fadeOut,
    }));
  };
  // the first row wants a card wide enough for all of it
  const at = st.rows[0] ? st.rows[0].data.el : (wideFirst(free(), rowW(all) + 2 * INSET)[0] || {}).el;
  if (!at) return;
  put(0, at, all);
  let rest = more.flat();
  const same = (a) => (b) => a.sp === b.sp && a.variant === b.variant, seat = (items) => { rest = rest.filter((it) => !items.some(same(it))); };
  for (let n = 1; n < st.rows.length; n++) {
    const was = st.rows[n], c = was && cards.find((k) => k.el === was.data.el), stays = c && was.data.items.every((it) => rest.some(same(it))) && quiet(c, was.data.items);
    if (stays) { seat(was.data.items); put(n, c.el, was.data.items); } else if (was) { DECOR.retire(was); st.rows[n] = null; }
  }
  for (let n = 1; rest.length; n++) {
    if (st.rows[n]) continue;
    const q = quietRow(free(), rest);
    if (!q) break;
    seat(q.items);
    put(n, q.c.el, q.items);
    if (!st.rows[n]) break; // its card is no longer there
  }
}
// The rows fade out; done when they are gone.
function clearRows(st) {
  const gone = st.rows.map((d) => inView(d) && DECOR.retire(d));
  st.rows = [];
  return Promise.all(gone);
}
// The next step of a sitting scene: the drummers come in one after another
// once the conch has sounded. → the step
function nextStep(st, P) {
  const t = st.t++;
  if (P.scene !== "drums") st.begun = 99;
  else if (t > 6 && t % 3 === 0 && st.begun < PAIRS.length) st.begun++;
  return t;
}
// Breath in the cold, sweat in the heat, rain off the skins: now and then
// from one figure of figs in turn: [{ fig, x, y, w, flip }], x, y its top left.
const FACE = { drum: [58, 12], waiter: [18, 24], dominoes: [20, 14] }; // the mouth, px from there (others [22, 12])
function rowWeather(run, P, figs, t, o) {
  if (t % 5 || !figs.length) return;
  const { fig, x, y, w, flip } = figs[(t / 5) % figs.length], [mx, my] = FACE[fig] || [22, 12], at = (dx) => x + (flip ? w - dx : dx);
  if (P.breath) breath(run, at(mx), y + my, o);
  else if (P.sweat) puff(run, at(mx - 8), y + my - 4, { ...o, n: 2, spread: 8, colour: "#9ad0ff", dy: 8, ms: 900 });
  if (P.rain && fig === "drum") puff(run, x + 62, y + 36, { ...o, n: 3, spread: 10, colour: "#9ad0ff", dy: -3, ms: 700 });
}
const figsOf = (b) => layout(b.data.items, b.w).map((it, i) => {
  const el = b.el.querySelector(`[data-i="${i}"]`);
  return { ...it, x: b.x + parseFloat(el.style.left), y: b.y + parseFloat(el.style.top) };
});
// A sitting scene with cards: play for about ms, a step every beat. → false without a card for it
async function sitting(run, st, P, ms) {
  await setRows(run, st, P);
  if (!st.rows[0]) return false;
  for (let n = Math.round(ms / BEAT); n > 0; n--) {
    const t = nextStep(st, P);
    for (const d of st.rows) stepRow(d, t, st.begun);
    for (const d of st.rows) for (const b of boxesOf(d)) rowWeather(run, P, figsOf(b), t, { parent: d.g });
    if (!(await run.sleep(BEAT))) break;
    // its card scrolled away: the next sequence finds one in view
    if (DECOR.state === "shown" && !boxesOf(st.rows[0]).length) break;
  }
  return true;
}
// With no card for it, the same figures in one line along the bottom of the
// screen, as many as fit. They stay until the window ends, the scene or the
// weather changes, or a scroll brings a card into view.
async function bottomRow(run, st, P) {
  const S = sprites(), scrolls = run.giftGen, was = JSON.stringify(P);
  return castPass(run, { legs: null }, async (C) => {
    const M = layout(oneLine(P.scene, P), innerWidth - 2 * INSET).map((it, i) => {
      const a = C.actor(S[it.sp], it.fig), hold = holdOf(it.sp);
      C.place(a, INSET + it.x + it.w / 2, innerHeight - 2, it.flip ? -1 : 1);
      if (P.snow && S[`${it.sp}Snow`]) C.wear(a, S[`${it.sp}Snow`], "snow");
      if (hold) umbrellaOn(run, a.el, hold);
      return { it, a, i };
    });
    const pose = (t) => M.forEach(({ it, a, i }) => C.pose(a, frameOf(it, i, t, st.begun), a.d));
    pose(st.t);
    M.forEach(({ a }) => C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 700));
    const figs = M.map(({ it, a }) => ({ ...it, x: a.x - a.w / 2, y: a.y - a.h + 2 }));
    while (run.left() > 0 && run.due() && JSON.stringify(plan(run.ctx())) === was) {
      const t = nextStep(st, P);
      pose(t);
      rowWeather(run, P, figs, t, { fixed: true });
      if (!(await C.wait(BEAT))) return;
      if (run.giftGen !== scrolls && t % 3 === 0 && run.calm() && rowCards(run, ROW_H).length) break;
    }
    await Promise.all(M.map(({ a }) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 500)));
  });
}
// An umbrella in an actor's hand, behind it (hold: where the shaft ends).
function umbrellaOn(run, el, hold) {
  const [x, y] = holdAt(hold);
  el.fl.prepend(run.wear(el, sharedArt().umbrella, x, y, "umbrella"));
}

// ---- the walkers: fade in, walk a path, fade out; nobody jumps
const fade = (C, a, from, to, ms = 500) => C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
// A scroll, resize or dialog ends a walk on a card. The shared scene would let
// its actors hop out; on this day they stand and fade where they are.
function fadeAway(C) {
  for (const a of C.actors.splice(0)) {
    C.pose(a, (a.base || 0) + 4);
    const gone = () => a.el.remove();
    C.run.fx(a.el, [{ opacity: +getComputedStyle(a.el).opacity }, { opacity: 0 }], { duration: 350, fill: "forwards" }).finished.then(gone, gone);
  }
}
// The speed along the bottom of the screen, near that on a card: nobody glides.
const EDGE_SPEED = 44;
// Walk straight from where a stands to (x, y).
async function climb(C, a, x, y, speed) {
  const x0 = a.x, y0 = a.y, ms = (Math.hypot(x - x0, y - y0) / speed) * 1000;
  if (ms < 30) return true;
  C.pose(a, -1, x >= x0 ? 1 : -1);
  a.x = x;
  a.y = y;
  return C.move(a.el, [C.at(a, x0, y0), C.at(a, x, y)], ms);
}
// One walker along a path [[x, y], …].
async function walkPath(C, a, path, speed) {
  C.place(a, path[0][0], path[0][1], 1);
  C.pose(a, -1);
  a.el.style.opacity = "0";
  const inn = fade(C, a, 0, 1);
  for (const [x, y] of path.slice(1)) if (!(await climb(C, a, x, y, speed))) return false;
  await inn;
  C.pose(a, 4);
  return fade(C, a, 1, 0, 400);
}
// ---- the hill road: a low slope on one card, the road along its top
const RISE = 20;
const slopeAt = (u) => Math.round(RISE * Math.min(1, Math.max(0, (u - 0.12) / 0.62)));
function drawHill(box) {
  let h = "";
  for (let x = 0; x < box.w; x += 4) {
    const u = x / box.w, y = slopeAt(u), w = Math.min(4, box.w - x), top = box.h - y - 4;
    h += `<div data-hill style="position:absolute;left:${x}px;top:${top}px;width:${w}px;height:${y + 4}px;background:${(x / 4) % 5 === 2 ? "#47793f" : "#53884a"}"></div>`
      + `<div data-road style="position:absolute;left:${x}px;top:${top}px;width:${w}px;height:3px;background:${box.data.snow ? "#f4f7fb" : "#d2bb8f"}"></div>`;
  }
  box.el.innerHTML = h;
}
// The walkers' path over that hill, from the box it stands in: always uphill
// to the right, so the hill never turns round.
function hillPath(box) {
  const at = (u) => [box.x + u * box.w, box.y + box.h - 3 - slopeAt(u)];
  return [at(0.05), at(0.12), at(0.74), at(0.95)];
}
// The hill on a card in view, the one there or a new one; null: no card
// for it; false: its card scrolled away while it came up.
async function setHill(run, st, P) {
  st.hill = inView(st.hill);
  if (st.hill) { fadeFrame(run, st.hill, P.snow, 1200, "snow"); return st.hill; }
  const c = wideFirst(rowCards(run, 84), WIDE)[0];
  if (!c) return null;
  st.hill = inView(run.decorate({
    id: "hill", zone: "top", h: RISE + 4, inset: INSET, sink: 1, pick: onCardEl(c.el), data: { snow: P.snow },
    draw: drawHill, grow: (b) => fadeIn(b, 900), leave: fadeOut,
  }));
  if (!st.hill) return null;
  if (!(await run.sleep(700)) || !(await run.settle(1500)) || !(await settled(run))) return false;
  st.hill = inView(st.hill);
  return st.hill || false;
}
// Spacing in px between the walkers of a line, centre to centre.
const SPACE = 40;
async function march(run, st, P) {
  const S = sprites(), hill = await setHill(run, st, P), b = hill && firstBox(hill);
  if (run.dead || hill === false) return; // the next sequence finds another
  const E = edgeLeg(1, 20), path = b ? hillPath(b) : [[E.x0, E.y], [E.x1, E.y]], x1 = path[path.length - 1][0];
  const n = innerWidth < 600 ? 5 : 7, speed = (b ? 36 : EDGE_SPEED) * P.pace;
  // on the hill the line comes by twice, its first walker again once all have set out
  const start = (SPACE * 1000) / speed, round = Math.max(n * start, ((x1 - path[0][0]) * 1000) / speed + 2500);
  await castPass(run, { legs: b ? [{ c: null, x0: path[0][0], x1, y: path[0][1] }] : null, halt: fadeAway }, async (C) => {
    const look = LOOKS.of(run.ctx()), t0 = performance.now();
    await Promise.all(MARCHERS.slice(0, n).map(async (_, k) => {
      const a = C.actor(S[`walker${k}${P.rain ? "Rain" : ""}`], "marcher", {
        dress: (el) => {
          LOOKS.dress(run, el, { ...look, acc: look.acc === "snow" ? "snow" : null, glow: false }, { strips: { snow: S[`walker${k}Snow`] }, mouth: [7, 12] });
          if (P.rain) umbrellaOn(run, el, HOLD);
        },
      });
      a.el.style.opacity = "0";
      for (let r = 0; r < (b ? 2 : 1); r++) {
        if (!(await C.wait(k * start + r * round - (performance.now() - t0)))) return;
        if (!(await walkPath(C, a, path, speed))) return;
      }
    }));
  });
}
// ---- the torches: a line along one card, then along the next
const TORCH_H = 66, WIDE = 280;
function torchPaths(run, dir) {
  const cards = wideFirst(rowCards(run, TORCH_H, DECOR.forPass(run.owner)), WIDE).slice(0, 2).sort((a, b) => a.top - b.top || a.left - b.left);
  return cards.map((c) => { const L = cardLeg(c, dir, 16); return [[L.x0, L.y], [L.x1, L.y]]; });
}
async function torches(run, st, P) {
  const S = sprites(), dir = st.dir;
  let paths = torchPaths(run, dir);
  const tied = paths.length > 0;
  if (!tied) { const E = edgeLeg(dir, 20); paths = [[[E.x0, E.y], [E.x1, E.y]]]; }
  const n = innerWidth < 600 ? 4 : 6, speed = (tied ? 42 : EDGE_SPEED) * P.pace;
  st.dir = -st.dir;
  await castPass(run, { legs: tied ? [{ c: null, x0: paths[0][0][0], x1: paths[0][1][0], y: paths[0][0][1] }] : null, halt: fadeAway }, async (C) => {
    const look = LOOKS.of(run.ctx());
    await Promise.all(BEARER_PEOPLE.slice(0, n).map(async (_, i) => {
      const a = C.actor(S[`bearer${i}`], "torch-bearer", {
        dress: (el) => {
          // no umbrella (the hand holds the torch) and no flickering glow: a still one round the flame
          LOOKS.dress(run, el, { ...look, acc: look.acc === "snow" ? "snow" : null, glow: false }, { strips: { snow: S[`bearer${i}Snow`] }, mouth: [7, 28] });
          el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(P.glow, 29, 8, { opacity: 0.8 }));
        },
      });
      // where this weather's flame starts in the sheet: 5 frames a flame, the walk its first four
      a.base = P.flame * 5;
      a.el.style.opacity = "0";
      if (!(await C.wait((i * SPACE * 1000) / speed))) return;
      await torchWalk(C, a, paths, speed);
    }));
  });
}
// A torch bearer along the paths, its walk the four frames of its flame.
async function torchWalk(C, a, paths, speed) {
  for (const path of paths) {
    const [[x0, y0], [x1, y1]] = path, dir = x1 >= x0 ? 1 : -1;
    C.place(a, x0, y0, dir);
    C.cycle(a, a.base, 4, a.cycle, dir);
    a.el.style.opacity = "0";
    const inn = fade(C, a, 0, 1);
    a.x = x1;
    if (!(await C.move(a.el, [C.at(a, x0, y0), C.at(a, x1, y1)], (Math.abs(x1 - x0) / speed) * 1000))) return false;
    await inn;
    C.pose(a, a.base + 4, dir);
    if (!(await fade(C, a, 1, 0, 400))) return false;
  }
  return true;
}

// ---- one sequence
async function play(run, ctx) {
  const st = run.vd || (run.vd = { rows: [], hill: null, scene: null, t: 0, begun: 0, dir: 1 }); // dir: the torches' way, turned each time
  const P = plan(ctx);
  if (!(await run.settle(1500)) || !(await settled(run))) return;
  if (st.scene !== P.scene) {
    // the scene before is gone before the next one comes
    await Promise.all([clearRows(st), inView(st.hill) && DECOR.retire(st.hill)]);
    if (run.dead) return;
    Object.assign(st, { hill: null, scene: P.scene, t: 0, begun: 0 });
  }
  if (P.scene === "march") return march(run, st, P);
  if (P.scene === "torches") return torches(run, st, P);
  if (!(await sitting(run, st, P, 14000))) await bottomRow(run, st, P);
}

defineSeason({
  id: "vingt-deux-me-fr",
  name: "22 mé",
  since: "0.3.4",
  cultures: ["france"],
  date: DATE.fixed(5, 22),
  region: "Martinique",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dawn" },
    decor: { name: "the drummers", id: "row", min: 1 },
  },
  internals: { sceneOf, plan, SCENES, rows, oneLine, layout, frameOf, slopeAt, hillPath, drawHill, ART, PEOPLE, PAIRS, CONCH_BLOWER, SINGERS, DANCERS, TABLE, MARCHERS, BEARER_PEOPLE, HOLD, WAIT_HOLD, VD_PAL },
});
} // end of the show's own code
}

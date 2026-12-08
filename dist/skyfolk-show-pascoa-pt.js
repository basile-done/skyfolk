// Skyfolk 0.3.0, show file "pascoa-pt": built from src/seasons/pascoa-pt.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "pascoa-pt";
export const helpers = ["doors","eggs","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, DOOR_PAL, KEEP, LOOKS, PAL, basketArt, bob, breath, breather, cardPass, castPass, cell, defineSeason, doorStop, eggArt, eggFrame, eggVisit, evening, fadeFrame, fadeIn, firstBox, follow, frameHtml, grid, groupPass, hl, houseFront, lampsLit, lazyArt, legDir, legOnCard, line, lineAt, onActor, onLeg, out, paint, particle, pen, puff, px, routeVia, safe, setDecor, setFrame, shown, snowTop, steadyGlowHtml, sweat, upperCards, walkOff, walkRoute, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// pascoa-pt: Páscoa, Easter in Portugal on the Western date, Good Friday to Easter Monday (Good Friday: a quiet day, the householder lays a salt cod on the table; Holy Saturday: she whitewashes the house front, then dresses the table with the lace cloth, the eggs dyed brown-red in onion skins and a vase of flowers; Easter Sunday: at dawn she strews petals, rosemary and mint before the door; in the morning a godmother brings her godchild the folar, the loaf with a whole egg baked on top, and then the Easter visit comes by, a boy with a hand bell and a man with a basket, and is given an egg at the door; at dusk and in the evening the child carries it home; Easter Monday: the visit goes on to the next houses and in the evening walks home)
//
// A household story on the cards: one house front and its best table.
// Only what the sources record (their ids in the show's research notes):
// Good Friday is a quiet day without meat, salt cod on the table (s1,
// s40); on Holy Saturday house fronts are whitewashed and the best room
// is scrubbed and dressed for the visit (s15), and eggs are boiled with
// onion skins until they turn brown-red (s15); on Easter Sunday
// godparents give their godchildren the folar, a sweet loaf with whole
// boiled eggs held on top under strips of dough (s15, s40, s41); flowers,
// rosemary and mint are strewn before the door (s15, s40); the Easter
// visit goes from house to house, a boy ringing a hand bell in front and
// a basket carried for the eggs (s15, s41); the table waits with a lace
// cloth, a coin stuck into an orange, a dish of eggs, a sponge cake and
// a vase of flowers (s15); on Monday the visit goes on where the parish is
// large (s15). The show's own: the one household and its order of the
// day, the strewing in three handfuls, the egg put into the basket from
// the doorway, the godchild holding the folar up, the walk home with it,
// the lit pane at night, a ring of the bell on Monday's way, the two of
// the visit walking home on Monday evening. One folar
// is drawn, the egg loaf. No greeting, no text.
//
// The story, by day and phase (plan() decides; the unit tests pin it down):
//   Good Friday: in the small hours calm; from dawn the householder walks
//     slowly to the table with a salt cod and lays it on a plate (again
//     later she only stands at the table a moment).
//   Holy Saturday: small hours calm; at dawn and in the morning she
//     whitewashes the house front (dull to white); from the afternoon she
//     dresses the table: the pot of onion skins, the lace cloth and the
//     dish of brown-red eggs, the vase (once dressed, she stands at it).
//   Easter Sunday: small hours calm; at dawn she strews the doorstep; in
//     the morning the folar first, then the visit; in the afternoon the
//     folar; at dusk and in the evening the godchild carries it home.
//   Easter Monday: small hours calm; by day the visit passes on, ringing
//     on its way; in the evening the two of it walk home, the basket full.
// The date keeps what it has seen (the cod laid, the house white, the
// table's steps, the doorstep's handfuls, the visit), marked the moment
// it happens: nothing goes back.
// Weather: LOOKS on every figure (umbrellas in rain and storm, snow on
// heads, lantern glow at night and in fog, a hurry in storms, breath in a
// frost, a drop of sweat in the heat; one slip on ice for the godmother, and for
// the householder except on quiet Good Friday; never in the visit); snow on the roof
// and the table while it snows; the petals drift with the wind.

// ---- art
const PT_PAL = {
  ...PAL,
  j: "#55657e", // the householder's blue-grey dress
  p: "#efe7d4", // her apron
  m: "#2c2830", // the godmother's black dress
  c: "#7a4a6e", // her plum shawl
  F: "#e0a24c", f: "#f7d68c", Z: "#8a4c1c", // the folar: crust, its light, the dough strips
  C: "#ece2c6", q: "#b9aa86", // the salt cod and its shade
  x: "#d6a03c", z: "#94631f", // the hand bell's brass and its shade
  h: "#7a6f66", // grey trousers
  P: "#e3708f", G: "#4f7d3a", // petals, rosemary
};

// Figures, facing right, built part by part. Frames of every sheet: walk
// 0-3, jump 4, slip 5, stand 6, two actions 7 and 8.
const JUMP = 4, SLIP = 5, STAND = 6, ACT_A = 7, ACT_B = 8;
const FRAMES = { walk: 4, jump: JUMP, slip: SLIP, stand: STAND };
// Legs, 12 wide and 3 rows (L the legs, F the shoes): walk 0-3, jump 4, slip 5, stand 6.
const LEGS = [
  ["...LL..LL...", "..LL....LL..", ".FFF....FFF."], ["....LLLL....", "....LLLL....", "....FFFFF..."],
  ["...LL..LL...", "...LL...LL..", "..FFF...FFF."], ["....LLLL....", "....LL.LL...", "....FFFFF..."],
  ["...LL.LL....", "..LL....LL..", "..FF.....FF."], [".LL......LL.", "LL........LL", "FF........FF"],
  ["...LL..LL...", "...LL..LL...", "..FFF..FFF.."],
];
// Arms from the front shoulder: [dx, dy, colour] ("T" the sleeve); the last pixel of the front arm is the hand.
const ARMS = {
  down: [[0, 0], [0, 1], [0, 2], [0, 3, "s"]], carry: [[0, 0], [1, 1], [2, 2, "s"]], out: [[0, 0], [1, 0], [2, 0], [3, 0, "s"]],
  up: [[0, 0], [1, -1], [2, -2], [2, -3, "s"]], low: [[0, 0], [1, 1], [2, 2], [3, 3, "s"]], jump: [[0, 0], [1, -1], [2, -2, "s"]],
  high: [[0, -1], [1, -2], [1, -3], [1, -4], [1, -5, "s"]],
  slip: [[0, 0], [1, -1, "s"]],
};
const BACK = { slip: [[-7, 0], [-8, -1, "s"]], high: [[-7, -1], [-8, -2], [-8, -3, "s"]] };
// The kids' arms are a pixel shorter.
const KID_ARMS = { ...ARMS, down: [[0, 0], [0, 1], [0, 2, "s"]], out: [[0, 0], [1, 0], [2, 0, "s"]], low: [[0, 0], [1, 1], [2, 2, "s"]] };
// Bodies: grid size, where the legs go, the shoulder, the sleeve, and paint(P, H).
const ADULT = { w: 18, h: 20, legY: 17, legX: 3, sh: [12, 7], arms: ARMS };
const KIDB = { w: 16, h: 19, legY: 16, legX: 1, sh: [10, 10], arms: KID_ARMS };
const BODY = {
  dona: { ...ADULT, T: "j", L: "k", F: "k", paint(P, H) {
    H(7, 10, 0, "a"); H(6, 11, 1, "a"); P(5, 1, "a"); P(5, 2, "a");
    for (let y = 2; y <= 4; y++) { P(6, y, "a"); H(7, 11, y, "s"); }
    H(8, 11, 5, "s"); P(10, 3, "k"); H(6, 11, 6, "j");
    for (let y = 7; y <= 16; y++) H(y >= 12 ? 4 : 5, 11, y, "j");
    for (let y = 9; y <= 16; y++) H(9, 11, y, "p");
  } },
  madrinha: { ...ADULT, T: "m", L: "k", F: "k", paint(P, H) {
    H(7, 10, 0, "c"); H(6, 11, 1, "c");
    for (let y = 2; y <= 5; y++) { H(5, 6, y, "c"); if (y < 5) H(7, 10, y, "s"); }
    P(6, 6, "c"); P(5, 6, "c"); P(7, 5, "c"); H(8, 10, 5, "s"); P(9, 3, "k");
    for (let y = 6; y <= 16; y++) H(y >= 12 ? 4 : 5, 11, y, y <= 8 && y >= 6 ? "c" : "m");
    H(7, 11, 6, "c");
  } },
  cesteiro: { ...ADULT, T: "a", L: "k", F: "k", paint(P, H) {
    H(6, 11, 0, "k"); H(6, 13, 1, "k");
    for (let y = 2; y <= 4; y++) { P(6, y, "k"); H(7, 11, y, "s"); }
    H(7, 11, 5, "s"); P(10, 3, "k");
    for (let y = 6; y <= 12; y++) H(5, 11, y, "a");
    H(7, 9, 6, "n");
    for (let y = 13; y <= 16; y++) H(5, 11, y, "k");
  } },
  afilhada: { ...KIDB, T: "r", L: "s", F: "k", paint(P, H) {
    H(5, 8, 4, "k"); H(4, 9, 5, "k");
    for (let y = 6; y <= 8; y++) { P(4, y, "k"); H(5, 9, y, "s"); }
    P(3, 7, "k"); P(3, 8, "k"); P(8, 7, "k");
    H(5, 8, 9, "n");
    for (let y = 10; y <= 13; y++) H(4, 9, y, "r");
    H(3, 10, 14, "r"); H(3, 10, 15, "d");
  } },
  sineta: { ...KIDB, T: "u", L: "h", F: "k", paint(P, H) {
    H(5, 8, 4, "a"); H(4, 9, 5, "a");
    for (let y = 6; y <= 8; y++) { P(4, y, "a"); H(5, 9, y, "s"); }
    P(8, 7, "k");
    H(5, 8, 9, "n");
    for (let y = 10; y <= 13; y++) H(4, 9, y, "u");
    H(4, 9, 14, "h"); H(4, 9, 15, "h");
  } },
};
// Things in the hand, drawn at the hand (hx, hy) for the pose.
const PROP = {
  // the salt cod, hung by its tail
  cod: (P, H, hx, hy) => { P(hx, hy + 1, "q"); H(hx - 1, hx + 1, hy + 2, "C"); P(hx + 1, hy + 2, "q"); for (let y = hy + 3; y <= hy + 6; y++) H(hx - 1, hx + 2, y, (y + hx) % 3 ? "C" : "q"); H(hx, hx + 1, hy + 7, "C"); },
  // the whitewash brush: bristles up, or hanging when the arm is down
  brush: (P, H, hx, hy, pose) => {
    const d = pose === "down" ? 1 : -1;
    P(hx, hy + d, "b"); P(hx, hy + 2 * d, "b");
    H(hx - 1, hx + 1, hy + 3 * d, "l"); H(hx - 1, hx + 1, hy + 4 * d, "n");
  },
  // a flat basket of petals and herbs held in front, or petals falling from the hand
  flores: (P, H, hx, hy, pose) => {
    if (pose === "carry" || pose === "down" || pose === "jump" || pose === "slip") { H(hx - 4, hx, hy + 1, "b"); [..."PyGPe"].forEach((ch, i) => P(hx - 4 + i, hy, ch)); return; }
    P(hx, hy + 2, "P"); P(hx + 1, hy + 4, "G"); P(hx - 1, hy + 5, "y"); P(hx, hy + 7, "P");
  },
  // the folar: a round sweet loaf, one whole egg (shaded right) held on top by two crossed strips of dough
  folar: (P, H, hx, hy) => {
    ["...wwq...", "..ZwwqZ..", ".fFZwZFf.", "fFFFZFFFf", "FFFFFFFFF", ".FFFFFFF."].forEach((row, i) => [...row].forEach((ch, j) => { if (ch !== ".") P(hx - 5 + j, hy - 5 + i, ch); }));
  },
  // the hand bell, hanging by its handle and swung (tilt)
  bell: (P, H, hx, hy, pose, tilt = 0) => {
    P(hx, hy + 1, "a");
    H(hx - 1 + tilt, hx + 1 + tilt, hy + 2, "x");
    H(hx - 1 + tilt, hx + 1 + tilt, hy + 3, "x"); P(hx + 1 + tilt, hy + 3, "z");
    H(hx - 2 + tilt * 2, hx + 2 + tilt * 2, hy + 4, "x"); P(hx + 2 + tilt * 2, hy + 4, "z");
    P(hx + tilt * 2, hy + 5, "k");
  },
};
// One frame of a sheet: the body, the legs, the arms for the pose, the thing in the hand.
function figure(sh, pose, legs, prop, tilt) {
  const B = BODY[sh.body], g = grid(B.w, B.h), [P, H] = pen(g), [sx, sy] = B.sh;
  B.paint(P, H);
  LEGS[legs].forEach((row, i) => { [...row].forEach((ch, x) => { if (ch !== ".") P(B.legX + x, B.legY + i, ch === "L" ? B.L : B.F); }); });
  let hx = sx, hy = sy;
  for (const [dx, dy, ch] of [...B.arms[pose], ...(BACK[pose] || [])]) P(sx + dx, sy + dy, ch || B.T);
  const arm = B.arms[pose], [ex, ey] = arm[arm.length - 1];
  hx = sx + ex; hy = sy + ey;
  if (prop) PROP[prop](P, H, hx, hy, pose, tilt);
  return out(g);
}
// The sheets: a body, its pose while walking and standing (hold), its two
// actions, the thing in its hand (shown when withProp) and the bell's swing.
const SHEETS = {
  dona: { body: "dona", hold: "down", acts: ["carry", "low"] },
  donaCod: { body: "dona", hold: "down", acts: ["low", "low"], prop: "cod" },
  donaBrush: { body: "dona", hold: "down", acts: ["up", "low"], prop: "brush" },
  donaFlores: { body: "dona", hold: "carry", acts: ["out", "low"], prop: "flores" },
  madrinha: { body: "madrinha", hold: "down", acts: ["out", "carry"] },
  madrinhaFolar: { body: "madrinha", hold: "carry", acts: ["out", "carry"], prop: "folar" },
  afilhada: { body: "afilhada", hold: "down", acts: ["out", "high"] },
  afilhadaFolar: { body: "afilhada", hold: "carry", acts: ["out", "high"], prop: "folar" },
  sineta: { body: "sineta", hold: "out", acts: ["out", "out"], prop: "bell", tilt: [1, -1] },
  cesteiro: { body: "cesteiro", hold: "carry", acts: ["carry", "out"] },
};
function sheetFrames(sh, withProp = true) {
  const prop = withProp ? sh.prop : null, held = sh.hold === "carry";
  const poses = [sh.hold, sh.hold, sh.hold, sh.hold, held ? "carry" : "jump", held ? "carry" : "slip", sh.hold, ...sh.acts];
  return poses.map((pose, f) => figure(sh, pose, Math.min(f, 6), prop, f >= ACT_A && sh.tilt ? sh.tilt[f - ACT_A] : 0));
}

// The house front (the doors family's), whitewashed or still dull, the
// host the householder in her apron; 5-7 as 2-4 with the doorway mirrored
// (the arm towards the left).
const doorway = (rows) => rows.map((r, y) => (y < 2 ? r : r.slice(0, 3) + [...r.slice(3, 15)].reverse().join("") + r.slice(15)));
const CASA0 = [0, 1, 2, 3, 4].map((f) => houseFront(f, { dress: (g) => { for (let y = 12; y <= 17; y++) hl(g, 9, 11, y, "p"); } }));
const CASA = [...CASA0, ...CASA0.slice(2).map(doorway)];
const CASA_PAL = { ...PT_PAL, ...DOOR_PAL.portaAzul, Q: "#55657e", q: PAL.a, X: "#b65a34", x: "#8c3f24", t: "#a09a8f", l: "#9a6b3f" };
// The door's pane lit from inside (over the shut door, frame 0).
const PANE = (() => { const g = grid(18, 20), [, H] = pen(g); H(8, 9, 6, "y"); H(8, 9, 7, "Y"); return out(g); })();
const PAINT = { dull: { h: "#b3a685", H: "#8e8064" }, white: { h: "#fbfaf4", H: "#d9d5c9" } };
// Before the door: petals, rosemary and mint, 26 × 3; 0 bare, 1-3 a handful more each.
const STREW_N = [0, 16, 32, 50];
const STREW = STREW_N.map((n) => {
  const g = grid(26, 3), [P] = pen(g);
  for (let i = 0; i < n; i++) { const c = (i * 29) % 78; P(c % 26, Math.floor(c / 26), "PyGePGrP"[i % 8]); }
  return out(g);
});
// The best table, 34 × 16: 0 bare, 1 the salt cod on a plate, 2 the pot of
// onion skins, 3 the lace cloth and the dish (the eggs are the eggs
// family's), 4 the vase of flowers, 5 Easter: the sponge cake and the
// orange with a silver coin stuck in it.
const T_BARE = 0, T_COD = 1, T_POT = 2, T_CLOTH = 3, T_VASE = 4, T_EASTER = 5;
const MESA_PAL = { ...PT_PAL, g: "#e3e8ec", T: "#9a5530", t: "#6e3a20", O: "#b56a2a", Y: "#dca24a", R: "#ee8a1e", i: "#d4d8de", w: "#d6cfbe" };
function mesa(f) {
  const g = grid(34, 16), [P, H] = pen(g), cloth = f >= T_CLOTH;
  if (cloth) {
    for (let y = 8; y <= 11; y++) H(1, 32, y, "n");
    for (let x = 2; x <= 31; x += 3) { P(x, 10, "w"); P(x + 1, 9, "w"); }
    for (let x = 1; x <= 32; x++) if (x % 2) P(x, 12, "n");
    for (let y = 13; y <= 15; y++) { H(3, 4, y, "a"); H(29, 30, y, "a"); }
  } else {
    H(1, 32, 8, "b"); H(1, 32, 9, "a");
    for (let y = 10; y <= 15; y++) { H(3, 4, y, "a"); H(29, 30, y, "a"); }
  }
  if (f === T_COD) { H(11, 22, 7, "g"); H(13, 20, 6, "C"); H(14, 18, 5, "C"); P(15, 5, "q"); P(17, 6, "q"); P(21, 5, "q"); P(21, 6, "q"); }
  if (f === T_POT) { P(15, 1, "O"); P(17, 0, "Y"); P(18, 1, "O"); P(20, 1, "Y"); H(14, 21, 2, "t"); for (let y = 3; y <= 7; y++) { H(14, 21, y, "T"); P(21, y, "t"); } }
  if (cloth) H(14, 26, 7, "g");
  if (f >= T_VASE) {
    for (let y = 4; y <= 7; y++) H(3, 5, y, "u");
    P(4, 3, "u"); P(4, 2, "G"); P(3, 1, "G"); P(5, 1, "G"); P(2, 0, "P"); P(4, 0, "y"); P(6, 0, "P"); P(4, 1, "r");
  }
  if (f >= T_EASTER) {
    H(9, 11, 4, "f"); for (let y = 5; y <= 7; y++) H(8, 12, y, y === 5 ? "f" : "F");
    H(29, 30, 4, "R"); H(28, 31, 5, "R"); H(28, 31, 6, "R"); H(29, 30, 7, "R"); P(29, 5, "y");
    P(30, 2, "i"); P(30, 3, "i"); P(31, 2, "w");
  }
  return out(g);
}
const MESA = [0, 1, 2, 3, 4, 5].map(mesa);

const SP = (frames, pal = PT_PAL, o = {}) => ({ frames, pal, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(SHEETS).flatMap(([n, sh]) => [[n, SP(sheetFrames(sh))], [`${n}Snow`, SP(snowTop(sheetFrames(sh, false), { rel: true, maxRow: 2 }), PT_PAL, { ring: false })]])),
  casaDull: SP(CASA, { ...CASA_PAL, ...PAINT.dull }), casaWhite: SP(CASA, { ...CASA_PAL, ...PAINT.white }),
  casaSnow: SP(snowTop([CASA[0]], { maxRow: 1 }), CASA_PAL, { ring: false }),
  strew: SP(STREW, PT_PAL, { ring: false }), pane: SP([PANE], { ...PT_PAL, y: "#ffd76a", Y: "#ffb43c" }, { ring: false }),
  mesa: SP(MESA, MESA_PAL), mesaSnow: SP(snowTop(MESA, { maxRow: 15 }), MESA_PAL, { ring: false }),
};
const sprites = lazyArt(ART);
// The eggs family's art: eggs dyed brown-red in onion skins (small: on the
// dish, from the doorway), and the visit's plain wicker basket.
const PT_RUSSET = ["#8c3a1c", "#a4482a", "#7a2f19"];
const PT_EGGS = { colours: PT_RUSSET, pattern: "plain", size: "small" };
const PT_BASKET = { ribbon: null, eggs: PT_RUSSET };
const EGG_AT = [[30, 14], [41, 14], [35, 7]]; // px on the table's box (its top at 8): two eggs on the dish, one on them
const BASKET_AT = [17, 15]; // the basket on the carrier's crooked arm (px on his painted grid)

// ---- the plan (pure; the unit tests pin it down)
// st: what this date has seen: cod (laid on the table), white (the
// house whitewashed), table (the table's step reached), strew (handfuls
// before the door), visited (the visit was at the door).
// → { day ("fri", "sat", "sun", "mon"), scene, opener (played first, right
// before the scene), white (the house: 0 dull, 1 white), strew (0-3), table (frame) }
const dayOf = (ctx) => (ctx.part === "lead" ? ((ctx.daysToDay || 1) >= 2 ? "fri" : "sat") : ctx.part === "after" ? "mon" : "sun");
function plan(ctx, st = {}) {
  const day = dayOf(ctx), c = cell(ctx);
  if (day === "fri") return { day, scene: c === 0 ? "calm" : "cod", white: 0, strew: 0, table: st.cod ? T_COD : T_BARE };
  if (day === "sat") {
    if (c === 0) return { day, scene: "calm", white: 0, strew: 0, table: T_BARE };
    if (c <= 2) return { day, scene: "whitewash", white: st.white ? 1 : 0, strew: 0, table: T_BARE };
    return { day, scene: "dress", white: 1, strew: 0, table: Math.max(T_BARE, st.table || 0) };
  }
  if (day === "sun") {
    const P = { day, white: 1, table: T_EASTER };
    if (c === 0) return { ...P, scene: "calm", strew: 0 };
    if (c === 1) return { ...P, scene: "strew", strew: st.strew || 0 };
    if (c === 2) return { ...P, strew: 3, ...(st.visited ? { scene: "folar" } : { opener: "folar", scene: "visit" }) };
    return { ...P, scene: c === 3 ? "folar" : "home", strew: 3 };
  }
  return { day, scene: c === 0 ? "calm" : c === 5 ? "homeward" : "onward", white: 1, strew: 2, table: T_EASTER };
}
const SCENE_NAMES = ["calm", "cod", "whitewash", "dress", "strew", "visit", "folar", "home", "onward", "homeward"];

// ---- the scenery: the house front on the first upper card, the table on the next
const live = (d) => (d && !d.dead ? d : null);
function casaOn(run, p) {
  const W = run.pt;
  if (W.casa) return live(W.casa);
  const card = upperCards(DECOR.forDecor(run.owner), 120, 0.8)[0];
  if (!card) return null;
  const S = sprites(), sp = S.casaWhite, st = S.strew, w = Math.max(sp.w, st.w) + 4, h = sp.h + 2;
  return (W.casa = run.decorate({
    id: "casa", zone: "centre-top", at: 0.32, w, h, inset: 18, sink: 2, data: { el: card.el, f: 0, white: p.white, strew: p.strew, hx: Math.round((w - sp.w) / 2), hy: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const D = box.data, c = box.ctx || {}, hx = D.hx, sx = Math.round((w - st.w) / 2);
      let html = frameHtml(D.white ? S.casaWhite : S.casaDull, D.f, hx, 0, { attrs: `data-pt="casa" data-frame="${D.f}" data-white="${D.white}"` });
      if (c.family === "snow") html += frameHtml(S.casaSnow, 0, hx, 0);
      if (lampsLit(c) && D.f === 0) html += frameHtml(S.pane, 0, hx, 0) + steadyGlowHtml(22, hx + 19, 16, { opacity: 0.75, attrs: "data-pane" });
      html += frameHtml(st, D.strew, sx, h - st.h, { attrs: `data-pt="strew" data-frame="${D.strew}"` });
      box.el.innerHTML = html;
    },
    grow: (box) => fadeIn(box, 700),
  }));
}
function mesaOn(run, p) {
  const W = run.pt;
  if (W.mesa) return live(W.mesa);
  const cards = upperCards(DECOR.forDecor(run.owner), 120, 0.8), casa = live(W.casa);
  const card = cards.find((k) => !casa || k.el !== casa.data.el) || (cards[0] && cards[0].width >= 320 ? cards[0] : null);
  if (!card) return null;
  const S = sprites(), sp = S.mesa, h = sp.h + 8;
  return (W.mesa = run.decorate({
    id: "mesa", zone: "top-right", w: sp.w, h, inset: 16, sink: 2, data: { el: card.el, f: p.table },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const D = box.data, top = h - sp.h;
      let html = frameHtml(sp, D.f, 0, top, { attrs: `data-pt="mesa" data-frame="${D.f}"` });
      if (D.f >= T_CLOTH) { const E = eggArt(PT_EGGS); EGG_AT.forEach(([x, y], i) => { html += frameHtml(E, eggFrame(E, i), x, y, { attrs: "data-egg" }); }); }
      if (box.ctx && box.ctx.family === "snow") html += frameHtml(S.mesaSnow, D.f, 0, top);
      box.el.innerHTML = html;
    },
    grow: (box) => fadeIn(box, 700),
  }));
}
function scenery(run, p) {
  const c = casaOn(run, p), m = mesaOn(run, p);
  if (c && c.data.white !== p.white) fadeFrame(run, c, p.white, 1500, "white");
  if (c && c.data.strew !== p.strew) fadeFrame(run, c, p.strew, 900, "strew");
  if (m && m.data.f !== p.table) fadeFrame(run, m, p.table, 1200);
}
// A thing on the cards to walk to: { el (its card), x (its middle), reach }.
const target = (d, more = 8) => { const b = live(d) && firstBox(d); return b ? { el: d.data.el, x: b.x + b.w / 2, reach: b.w / 2 + more } : null; };

// ---- the people
const FIT = { adult: { umbrella: [4, -16], mouth: [6, 10], brow: [6, 6], glow: 80 }, kid: { umbrella: [2, -16], mouth: [4, 14], brow: [4, 10], glow: 70 } };
// In the heat a drop of sweat now and then, larger, darker and slower than
// the toolkit's so that it reads on a white card: one drop from the brow
// that falls a little and fades.
function heatDrop(run, x, y, o = {}) {
  const p = particle(o.fixed);
  y = Math.max(y, KEEP.y + 2);
  if (!o.fixed) y = Math.min(y, KEEP.floor);
  Object.assign(p.style, { background: "#2f7fd0", width: "3px", height: "4px", borderRadius: "1px 1px 2px 2px" });
  run.stage.appendChild(p);
  const base = `translate(${Math.round(x - 1)}px,${Math.round(y)}px)`;
  run.fx(p, [{ transform: `${base} translate(0,0)`, opacity: 1 }, { transform: `${base} translate(0,4px)`, opacity: 1, offset: 0.5 }, { transform: `${base} translate(0,12px)`, opacity: 0 }],
    { duration: 1100, easing: "ease-in", fill: "both" }).finished.then(() => p.remove(), () => p.remove());
}
const dress = (run, el, look, sheet) => {
  const f = BODY[SHEETS[sheet].body].w === ADULT.w ? FIT.adult : FIT.kid;
  LOOKS.dress(run, el, look, { umbrella: f.umbrella, strips: { snow: sprites()[`${sheet}Snow`] }, glow: f.glow, mouth: f.mouth, sweat: false });
  if (look.sweat) follow(run, el, breather(run, f.brow, { every: 1000, fx: heatDrop }), 150);
};
const see = (D, k, v = true) => { D.st = { ...D.st, [k]: v }; };
const speedOf = (look, v) => (look.hurry ? v * LOOKS.HURRY : v);
// The householder walks to a thing (eggVisit) with a sheet and does her
// beat there; no such thing on the cards: she walks over them. On quiet
// Good Friday she never slips.
async function visitThing(run, ctx, sheet, d, beat, more) {
  const S = sprites(), lk = { ...LOOKS.of(ctx), ...(dayOf(ctx) === "fri" && { slip: false }) }, t = target(d, more);
  const o = { sprite: S[sheet], name: "dona", side: run.ptSide, look: lk, speed: 42, frames: FRAMES, dress: (el) => dress(run, el, lk, sheet) };
  const r = t ? await eggVisit(run, { ...o, reach: t.reach }, [t], (x, a, C) => safe(() => beat(a, C))) : null;
  if (!r) await cardPass(run, o);
}

// ---- the scenes
// Nobody about: the house and the table as the date has them.
async function calm(run) {
  await run.sleep(9000);
}
// Good Friday: she brings the salt cod to the table, quietly, and lays it on its plate.
async function cod(run, ctx, p, D) {
  const has = !D.st.cod;
  await visitThing(run, ctx, has ? "donaCod" : "dona", run.pt.mesa, async (a, C) => {
    if (has) {
      await $(C.hold([[a, ACT_A]], 900));
      see(D, "cod");
      fadeFrame(run, run.pt.mesa, T_COD, 600);
      C.swap(a, sprites().dona);
    }
    return C.hold([[a, STAND]], 2200);
  });
  await run.sleep(1600);
}
// Holy Saturday morning: she whitewashes the house front (dull to white).
async function whitewash(run, ctx, p, D) {
  await visitThing(run, ctx, "donaBrush", run.pt.casa, async (a, C) => {
    const fresh = !D.st.white;
    if (fresh) { see(D, "white"); fadeFrame(run, run.pt.casa, 1, 4200, "white"); }
    return C.hold([[a, [ACT_A, ACT_B]]], fresh ? 4600 : 2400, 380);
  }, 10);
  await run.sleep(1400);
}
// Holy Saturday from the afternoon: the table dressed, a step at a time:
// the pot of onion skins (it steams), the lace cloth and the dish of
// brown-red eggs, the vase of flowers.
async function dressTable(run, ctx, p, D) {
  await visitThing(run, ctx, "dona", run.pt.mesa, async (a, C) => {
    const steps = [T_POT, T_CLOTH, T_VASE].filter((s) => s > (D.st.table || 0));
    if (!steps.length) return C.hold([[a, STAND]], 2400);
    for (const s of steps) {
      await $(C.hold([[a, [ACT_A, ACT_B]]], 1400, 450));
      see(D, "table", s);
      await fadeFrame(run, run.pt.mesa, s, 700);
      if (s === T_POT) await $(steam(run, C));
    }
    return C.hold([[a, STAND]], 900);
  });
  await run.sleep(1400);
}
// Steam off the pot, three soft puffs.
async function steam(run, C) {
  for (let i = 0; i < 3; i++) {
    const b = firstBox(live(run.pt.mesa));
    if (b) puff(run, b.x + 36, b.y + 10, { n: 3, spread: 6, colour: "#f3f1ec", dy: -10 });
    if (!(await C.wait(700))) return false;
  }
  return true;
}
// Easter Sunday at dawn: she strews petals, rosemary and mint before the door, a handful at a time.
async function strew(run, ctx, p, D) {
  const drift = [0, 4, 10, 14][windOf(ctx)];
  await visitThing(run, ctx, "donaFlores", run.pt.casa, async (a, C) => {
    const from = D.st.strew || 0;
    for (let k = from + 1; k <= Math.max(3, from + 1); k++) {
      for (let i = 0; i < 3; i++) {
        const hand = onActor(a, [32, 18]);
        puff(run, hand.x, hand.y, { n: 5, spread: 8, ms: 700, colour: ["#e3708f", "#4f7d3a", "#f2c443"][i], dx: drift * a.d, dy: 12 });
        await $(C.hold([[a, i % 2 ? ACT_B : ACT_A]], 330));
      }
      if (k <= 3) { see(D, "strew", k); fadeFrame(run, run.pt.casa, k, 600, "strew"); }
    }
    return C.hold([[a, STAND]], 1000);
  }, 6);
  await run.sleep(1400);
}
// The two of the Easter visit: the boy with the hand bell leads, the man
// with the basket follows (an egg or two in it from the houses before).
function visitors(run, C, lk, fill) {
  const S = sprites(), B = basketArt(PT_BASKET).basket;
  const boy = { a: C.actor(S.sineta, "sineta", { dress: (el) => dress(run, el, lk, "sineta") }) };
  const man = { fill };
  man.a = C.actor(S.cesteiro, "cesteiro", { dress: (el) => { dress(run, el, lk, "cesteiro"); man.box = wearFrame(el, B, BASKET_AT[0], BASKET_AT[1], "basket", fill); } });
  return [boy, man];
}
// The bell swung to and fro (the ringing), facing d.
const ring = (C, a, d, ms) => C.hold([[a, [ACT_A, ACT_B], d]], ms, 260);
// At the door: the bell rings, the door opens, the householder puts an
// egg into the basket, a wave, the door shuts behind them.
async function atDoor(run, C, M, d, cx, D) {
  const [boy, man] = M, face = Math.sign(cx - boy.a.x) || 1, flip = face > 0;
  M.forEach((m) => C.pose(m.a, STAND, face));
  const door = (f) => setDecor(d, "f", f >= 2 && flip ? f + 3 : f);
  return doorStop(C, door, {
    at: { ajar: 1700, open: 2300 },
    hold: () => ring(C, boy.a, face, 2400).then((ok) => ok && C.wait(300)),
    gifts: 1,
    give: async () => {
      see(D, "visited");
      C.pose(man.a, ACT_B, face);
      const b = firstBox(d), E = eggArt(PT_EGGS);
      if (!b || !man.box) return C.wait(600);
      const from = { x: b.x + b.data.hx + (flip ? 8 : 32), y: b.y + 28 }, to = onActor(man.a, [BASKET_AT[0] + 13, BASKET_AT[1] + 8]);
      if (!(await C.toss(E, eggFrame(E, 1), from, to, 10, 650, { wait: 300 }))) return false;
      setFrame(man.box, basketArt(PT_BASKET).basket, (man.fill = Math.min(5, man.fill + 1)));
      C.pose(man.a, STAND, face);
      return C.wait(500);
    },
    after: () => C.hold([[boy.a, STAND, face], [man.a, STAND, face]], 900),
  });
}
// Easter Sunday morning: the visit comes along the cards to the door and goes on.
async function visit(run, ctx, p, D) {
  if (!(await run.settle(1500))) return;
  const lk = LOOKS.of(ctx), casa = live(run.pt.casa), box = casa && firstBox(casa);
  let side = run.ptSide, legs = null;
  if (box) for (const sd of [side, -side]) {
    const L = routeVia(run, { side: sd, want: new Set([casa.data.el]), room: 50, max: 3 });
    if (L && legOnCard(L, casa.data.el) >= 0) { legs = L; side = sd; break; }
  }
  let door = false;
  await castPass(run, { side, legs: legs || undefined, speed: speedOf(lk, 40), cycle: 520, stand: STAND }, async (C, legs) => {
    const M = visitors(run, C, lk, 2), b = casa && firstBox(casa), g = legs && b ? legOnCard(legs, casa.data.el) : -1;
    const cx = b ? b.x + b.w / 2 : 0;
    door = g >= 0;
    const stops = door ? [{ ...lineAt(legs, g, cx, 40, 2, 26), action: () => safe(() => atDoor(run, C, M, casa, cx, D)) }] : [];
    return groupPass(C, legs, M, { side, gap: 26, formation: "line", beat: "all", stops, stand: STAND });
  });
  if (!door) see(D, "visited"); // no door this dashboard can reach: the story goes on
  await run.sleep(1200);
}
// Easter Monday by day: the visit passes on to the next houses, ringing
// once on its way; in the evening the two walk home, the basket full, the
// bell quiet.
async function onward(run, ctx, p) {
  if (!(await run.settle(1500))) return;
  const lk = LOOKS.of(ctx), side = run.ptSide, home = p && p.scene === "homeward";
  await castPass(run, { side, speed: speedOf(lk, 40), cycle: 520, stand: STAND }, async (C, legs) => {
    const M = visitors(run, C, lk, home ? 5 : 4), g = legs && !home ? Math.min(1, legs.length - 1) : -1;
    const stops = g >= 0 ? [{ ...lineAt(legs, g, (legs[g].x0 + legs[g].x1) / 2, 0, 2, 26), action: () => safe(() => ring(C, M[0].a, legDir(legs[g]), 2000)) }] : [];
    return groupPass(C, legs, M, { side, gap: 26, formation: "line", beat: "all", stops, stand: STAND });
  });
  await run.sleep(1400);
}
// Easter Sunday: the godchild waits on a card; the godmother comes with the
// folar, holds it out, and the child takes it and holds it up; they walk
// on together, the child carrying it.
async function folar(run, ctx) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), lk = LOOKS.of(ctx), side = run.ptSide, slip = (m) => lk.slip && !m.slipped && (m.slipped = true);
  await castPass(run, { side, speed: speedOf(lk, 44), cycle: 500, stand: STAND }, async (C, legs) => {
    const kid = C.actor(S.afilhada, "afilhada", { dress: (el) => dress(run, el, lk, "afilhada") });
    const god = C.actor(S.madrinhaFolar, "madrinha", { dress: (el) => dress(run, el, lk, "madrinhaFolar") });
    if (!legs) return groupPass(C, null, [{ a: god }, { a: kid }], { side, gap: 30, stand: STAND });
    // the longest of the first legs is the stage
    const g = legs.slice(0, 3).reduce((best, L, i) => (Math.abs(L.x1 - L.x0) > Math.abs(legs[best].x1 - legs[best].x0) ? i : best), 0);
    const L = legs[g], d = legDir(L), len = Math.abs(L.x1 - L.x0), xk = onLeg(L, L.x0 + d * Math.max(50, len * 0.62));
    await $(C.drop(kid, L, xk, -d));
    await $(C.wait(600));
    const mg = { a: god }, mk = { a: kid, g };
    await $(walkRoute(C, legs, mg, g, xk - d * 24, { slip }));
    await $(C.hold([[god, STAND, d], [kid, ACT_A, -d]], 700));
    await $(C.hold([[god, ACT_A, d], [kid, ACT_A, -d]], 1100));
    C.swap(god, S.madrinha);
    C.swap(kid, S.afilhadaFolar);
    await $(C.hold([[god, ACT_A, d], [kid, ACT_A, -d]], 600));
    bob(run, kid, [0, -4, 0, -3, 0], 1000);
    await $(C.hold([[god, STAND, d], [kid, ACT_B, -d]], 1700));
    await $(C.hold([[god, STAND, d], [kid, STAND, d]], 500));
    await Promise.all([walkOff(C, legs, mk), C.wait(800).then((go) => go && walkOff(C, legs, mg))]);
  });
  await run.sleep(1400);
}
// Easter Sunday at dusk and in the evening: the godchild carries the folar home over the cards.
async function home(run, ctx) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), lk = LOOKS.of(ctx);
  await cardPass(run, { sprite: S.afilhadaFolar, name: "afilhada", side: run.ptSide, look: lk, speed: 52, dress: (el) => dress(run, el, lk, "afilhadaFolar") });
  await run.sleep(1400);
}
const SCENES = { calm, cod, whitewash, dress: dressTable, strew, visit, folar, home, onward, homeward: onward };

// ---- one sequence
// What this date has seen, kept on the card for the windows that follow
// (a new date starts afresh); each mark is set the moment it happens.
function dateState(run) {
  const o = run.owner, had = o.pascoaPt;
  return had && had.day === run.day ? had : (o.pascoaPt = { day: run.day, st: {} });
}
async function pascoa(run, ctx) {
  run.pt = run.pt || {};
  run.ptSide = -(run.ptSide || -1); // alternate the side
  if (!(await run.settle(1500))) return;
  const D = dateState(run), p = plan(ctx, D.st);
  scenery(run, p);
  if (p.opener) await SCENES[p.opener](run, ctx, p, D);
  if (!run.dead) await SCENES[p.scene](run, ctx, p, D);
}

defineSeason({
  id: "pascoa-pt",
  name: "Páscoa",
  since: "0.3.0",
  cultures: ["portugal"],
  date: DATE.westernEaster(0, 1),
  region: "nationwide",
  // Good Friday and Holy Saturday before; Easter Monday after, as the visit goes on
  parts: { lead: { days: 2 }, after: { days: 1 } },
  snowCaps: true,
  play: pascoa,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the godchild", select: '[data-sf-actor="afilhada"]' },
    decor: { name: "the house front", id: "casa", min: 1 },
  },
  internals: {
    ART, PT_PAL, CASA_PAL, MESA_PAL, PAINT, SHEETS, BODY, PROP, LEGS, CASA, MESA, STREW, STREW_N, PT_RUSSET, PT_EGGS, PT_BASKET, EGG_AT, BASKET_AT,
    JUMP, SLIP, STAND, ACT_A, ACT_B, T_BARE, T_COD, T_POT, T_CLOTH, T_VASE, T_EASTER, SCENE_NAMES, SCENES: SCENE_NAMES,
    plan, dayOf, sheetFrames, figure, sprites, dateState,
  },
});
} // end of the show's own code
}

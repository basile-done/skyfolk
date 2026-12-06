// Skyfolk 0.2.6, show file "dauwtrappen-nl": built from src/seasons/dauwtrappen-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.6";
export const id = "dauwtrappen-nl";
export const helpers = ["route","tiles"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, boxesOf, byTop, castPass, defineSeason, dots, edgeStrip, evening, firstBox, flyby, follow, footsteps, fr, frameHtml, grid, groupPass, hl, imgHtml, lazyArt, legDir, line, onLeg, out, pickCard, puff, px, rise, route, routeVia, setFrame, shadesOn, shown, snowTop, stamp, stretchLeg, westernEaster } = K;
{ // the show's own code
// dauwtrappen-nl: Dauwtrappen, dew-treading on Ascension Day (Western Easter + 39, the Netherlands; one morning, dawn and morning only: a walker and a child cross a strip of dewy grass on the cards and leave a dark trail of footprints, two cyclists with a full basket roll along the bottom of the screen with their lamps on, a guide stops a small group to look through binoculars, and after sunrise the pair eat breakfast on a checked cloth with krakelingen, raisins and figs)
//
// One morning (the custom is the one sunrise; nothing is recorded before or
// after it), so no lead-up and no afterglow, and the day plays at dawn and
// in the morning only: nothing in the afternoon, at dusk or at night. The
// feast the day is named after is not shown or named; the show is the walk.
//   dawn     walk (the walker, sometimes the child: they stop on the grass,
//            look at the sunrise, stoop and pat dew on a cheek), ride (two
//            cyclists along the bottom of the screen, the dyke, a walker
//            waves after them), guided (a guide stops a group to look through
//            binoculars). Dew sparkles on the grass.
//   morning  breakfast (a checked cloth spread on the grass, the walker
//            drinks from a cup, the child eats a krakeling), walk, guided.
// Weather: a clear dewy dawn is the ideal; rain is the spoiler they walk in
// anyway (umbrellas, wet grass, breakfast standing, the walker turns a face
// up into the drizzle). Cloud leaves the grass damp, fog leaves mist, frost
// turns it white so the footprints show dark, heat dries it to straw, snow
// is the meadow itself (the caps, the core's own footprints). A storm is a
// hurried crossing, exceptional weather a careful one. Now and then, mild
// and dry, the walker goes barefoot the old way, shoes in hand.

// ---- art
const DW_PAL = {
  ...PAL,
  E: "#6fb83f", // fresh grass
  G: "#2f6b2f", // grass shadow, a trodden blade, jacket seams
  f: "#e6f2fb", // rime
  F: "#a9bfd3", // rime in the shade
  h: "#d9c27a", // straw, the guide's vest
  D: "#b59a6a", // dust
  c: "#c98a4b", // krakeling
  m: "#6b3b5e", // fig
  M: "#f4f7fa", // mist
  j: "#ffe9a8", // a bicycle lamp's glass
};

// The walker (14 × 20, faces right): a dark-blue knitted cap, a green
// outdoor jacket, a small brown rucksack, long brown trousers, walking shoes.
// Frames: 0–3 walk, 4 jump, 5 slip, 6 look (hand above the eyes), 7 stoop
// (a hand to the grass), 8 dab (a hand at the cheek), 9 sit, 10 sit with a
// cup at the mouth, 11 stand with a cup at the mouth.
const W_HEAD = [".....uuuu.....", "....uuuuuu....", "....kkkkkk....", "....ssssss....", "....sssskss...", "....sssssss...", ".....ssss....."];
const W_TORSO = ["..bbEEEGEE....", ".bbbEEEGEEE...", ".bbaEEEGEEE...", ".bbbEEEGEGE...", ".bbbEEEGEGE...", "....EEEGEEs...", "....EEEGEE...."];
const W_NOARM = { 3: ".bbbEEEGEE....", 4: ".bbbEEEGEE....", 5: "....EEEGEE...." }; // torso rows without the hanging arm
const W_LEGS = {
  stand: ["....aaaaaa....", "....aa..aa....", "....aa..aa....", "....aa..aa....", "....kkw.kkw...", "....kkk.kkk..."],
  stride: ["....aaaaaa....", "...aa....aa...", "..aa......aa..", "..aa......aa..", ".kkw.......kkw", ".kkk.......kkk"],
  tuck: ["....aaaaaa....", "...aa....aa...", "...kkw...kkw..", "..............", "..............", ".............."],
  splay: ["....aaaaaa....", "...aa....aa...", "..aa......aa..", ".aa........aa.", "kkw........kkw", "k............k"],
};
const W_STAND = [...W_HEAD, ...W_TORSO, ...W_LEGS.stand];
const W_WALK = [...W_HEAD, ...W_TORSO, ...W_LEGS.stride];
const noArm = (torso) => fr(torso, W_NOARM);
const CUP_HEAD = fr(W_HEAD, { 3: "....ssssss.kk.", 4: "....sssskssnn.", 5: "....sssssssnn.", 6: ".....ssss.ss.." });
const SIT_TORSO = ["..bbEEEGEE....", ".bbbEEEGEEE...", ".bbaEEEGEEE...", ".bbbEEEGEEs...", "....EEEGEE...."];
const SIT_LEGS = ["....aaaaaaaakw", "....aaaaaaaakk"];
const B14 = ".".repeat(14), blanks = (w, n) => Array(n).fill(".".repeat(w));
const WALKER = [
  W_STAND, W_WALK, W_STAND, W_WALK,
  [...W_HEAD, "..bbEEEGEEEEs.", ...noArm(W_TORSO).slice(1), ...W_LEGS.tuck],
  [...W_HEAD, W_TORSO[0], "sbbbEEEGEEEEEs", ...noArm(W_TORSO).slice(2), ...W_LEGS.splay],
  [".....uuuu.....", "....uuuuuu....", "....kkkkkk....", "....ssssssss..", "....sssskssE..", "....ssssssE...", ".....ssssE....", ...noArm(W_TORSO), ...W_LEGS.stand],
  [...blanks(14, 5), "........uuu...", ".......uuuuu..", "..bbb..kkkkks.", ".bbbbEEEEssks.", ".bbbbEEEGEsss.", "..bbEEEGEEE...", "...EEEGEE.E...", "...EEEGE..E...",
    "...aaaaa..E...", "...aaaaa..E...", "....aa.aa.E...", "....aa.aa.E...", "....aa.aa.s...", "....kkwkkws...", "....kkkkkk...."],
  [...fr(W_HEAD, { 5: "....sssssssss.", 6: ".....ssss..E.." }), "..bbEEEGEEE...", ...noArm(W_TORSO).slice(1), ...W_LEGS.stand],
  [...blanks(14, 6), ...W_HEAD, ...SIT_TORSO, ...SIT_LEGS],
  [...blanks(14, 6), ...CUP_HEAD, "..bbEEEGEEE...", ...fr(SIT_TORSO, { 3: ".bbbEEEGEE...." }).slice(1), ...SIT_LEGS],
  [...CUP_HEAD, "..bbEEEGEEE...", ...noArm(W_TORSO).slice(1), ...W_LEGS.stand],
];
// Barefoot (the old way): the trousers rolled to the shin, bare shins and feet.
const bareOf = (frames) => frames.map((f, i) => {
  const sit = i === 9 || i === 10;
  return f.map((row, y) => {
    if (sit) return y >= 18 ? row.slice(0, 8) + "l" + row.slice(9).replace(/[akw]/g, "s") : row;
    if (y === 16) return row.replace(/a/g, "l");
    return y > 16 ? row.replace(/[akw]/g, "s") : row;
  });
});
const WALKER_BARE = bareOf(WALKER);

// The child (12 × 16): a red bobble hat, a yellow jacket, blue trousers, dark
// boots. Frames: 0–3 walk (a skip: a knee high on 1 and 3), 4 jump, 5 slip,
// 6 look up and point, 7 stoop (a hand in the grass), 8 sit, 9 sit eating,
// 10 stand eating.
const K_HEAD = [".....n......", "....rrrr....", "...rrrrrr...", "...ssssss...", "...sssskss..", "...sssssss..", "....ssss...."];
const K_TORSO = ["...yyyyyy...", "..lyyyyyyy..", "..lyyyyyly..", "...yyyyyys.."];
const K_LEGS = {
  stand: ["...uuuuuu...", "...uu..uu...", "...uu..uu...", "...kk..kkk..", "...kkk.kkk.."],
  skipA: ["...uuuuuuu..", "...uu...uu..", "...uu...kk..", "...kk.......", "...kkk......"],
  skipB: ["..uuuuuuu...", "..uu...uu...", "..kk...uu...", ".......kkk..", ".......kkk.."],
  tuck: ["...uuuuuu...", "..uu....uu..", "..kk....kk..", "............", "............"],
  splay: ["...uuuuuu...", "..uu....uu..", ".uu......uu.", "kk........kk", "k..........k"],
};
const K_EAT = fr(K_HEAD, { 5: "...sssssscc.", 6: "....ssss.s.." });
const CHILD = [
  [...K_HEAD, ...K_TORSO, ...K_LEGS.stand], [...K_HEAD, ...K_TORSO, ...K_LEGS.skipA],
  [...K_HEAD, ...K_TORSO, ...K_LEGS.stand], [...K_HEAD, ...K_TORSO, ...K_LEGS.skipB],
  [...fr(K_HEAD, { 4: "...ssssks.s.", 5: "...sssssssy.", 6: "....ssss.y.." }), "...yyyyyyy..", "..lyyyyyy...", "..lyyyyyy...", "...yyyyyy...", ...K_LEGS.tuck],
  [...K_HEAD, "...yyyyyy...", "syyyyyyyyyys", "...yyyyyy...", "...yyyyyy...", ...K_LEGS.splay],
  [".....n....s.", "....rrrr..s.", "...rrrrrr.y.", "...ssssssy..", "...sssskyy..", "...ssssss...", "....ssss....", "...yyyyyy...", "..lyyyyyy...", "..lyyyyyy...", "...yyyyyy...", ...K_LEGS.stand],
  [...blanks(12, 4), ".......n....", "......rrrr..", ".....rrrrrr.", "..yyyysssksy", "..yyyyysssss", "..lyyyyy.y..", "..yyyyyy.y..", "..uuuuuu.y..", "..uu..uu.y..", "..uu..uu.s..", "..kk..kk.s..", "..kkk.kkk..."],
  [...blanks(12, 4), ...K_HEAD, "...yyyyyy...", "..lyyyyyys..", "...yyyyyy...", "...uuuuuukk.", "...uuuuuukk."],
  [...blanks(12, 4), ...K_EAT, "...yyyyyy...", "..lyyyyyy...", "...yyyyyy...", "...uuuuuukk.", "...uuuuuukk."],
  [...K_EAT, "...yyyyyy...", "..lyyyyyyy..", "..lyyyyyy...", "...yyyyyy...", ...K_LEGS.stand],
];

// The guide (14 × 20): the walker's body under a wide-brimmed hat, a straw
// vest with two pockets, binoculars at the chest. Frames: 0–5 as the
// walker's, 6 binoculars raised to the eyes, 7 point ahead.
const vest = (row, y) => (y >= 7 && y <= 13 ? [...row].map((ch, x) => (ch === "E" && x >= 4 && x <= 8 ? "h" : ch)).join("") : row);
const guideOf = (f) => dots(fr(f, { 0: ".....llll.....", 1: "....bbbbbb....", 2: "...llllllll..." }).map(vest), [[5, 11, "b"], [8, 11, "b"], [7, 9, "k"], [8, 9, "k"], [7, 10, "k"], [8, 10, "g"]]);
const GUIDE = [
  ...WALKER.slice(0, 6).map(guideOf),
  fr(guideOf(WALKER[6]), { 3: "....sssssskk..", 4: "....ssssskkg..", 5: "....ssssssss..", 6: ".....ssssEE...", 9: ".bbbhhhGhEE...", 10: ".bbbhhhGhh...." }),
  fr(guideOf(W_STAND), { 8: ".bbbhhhGhEEEEs", 9: ".bbahhhkkE....", 10: ".bbbhhhkgh....", 11: ".bbbhhhGhh....", 12: "....hbhGbh...." }),
];

// Overlays on the people's outlined grids: snow on the head, dark glasses on
// the eye (the k between skin pixels), none on a frame without one.
const snowOf = (frames) => snowTop(frames, { rel: true, maxRow: 2 });
const shadesOf = (frames) => shadesOn(frames, (f) => {
  const y = f.findIndex((r, i) => i >= 2 && /s[k]s/.test(r));
  if (y < 0) return null;
  const x = f[y].search(/s[k]s/) + 1;
  return [y, x - 1, x + 1];
});

// The cyclists (26 × 18): a black upright bicycle, a wicker basket on the
// front carrier (a flask and a loaf, or a rolled cloth), a small lamp; the
// rider upright (0–1, knees swap) or hunched against the rain (2–3).
function bike(o, f) {
  const g = grid(26, 18), up = f < 2, k = f % 2;
  const line = (x0, y0, x1, y1, ch) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) px(g, Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), ch); };
  const wheel = (cx) => {
    for (const [dx, dy] of [[-1, -4], [0, -4], [1, -4], [-3, -3], [-2, -3], [2, -3], [3, -3], [-3, -2], [3, -2], [-4, -1], [4, -1], [-4, 0], [4, 0], [-4, 1], [4, 1], [-3, 2], [3, 2], [-3, 3], [-2, 3], [2, 3], [3, 3], [-1, 4], [0, 4], [1, 4]]) px(g, cx + dx, 13 + dy, "k");
    for (const [dx, dy] of k ? [[-2, -2], [-1, -1], [1, 1], [2, 2]] : [[0, -2], [0, -3], [0, 2], [0, 3]]) px(g, cx + dx, 13 + dy, "g");
    px(g, cx, 13, "w");
  };
  wheel(5);
  wheel(20);
  line(5, 13, 9, 8, "k"); line(9, 8, 11, 13, "k"); line(11, 13, 5, 13, "k"); line(11, 13, 18, 8, "k"); line(18, 6, 20, 13, "k");
  hl(g, 8, 10, 7, "k"); // the saddle
  hl(g, 17, 19, 5, "k"); // the high handlebar
  // the basket and what is in it, the lamp on its front
  for (let y = 7; y <= 9; y++) for (let x = 20; x <= 24; x++) px(g, x, y, (x + y) % 2 ? "b" : "l");
  hl(g, 20, 24, 6, "l");
  if (o.load === "loaf") { px(g, 21, 3, "g"); px(g, 21, 4, "u"); px(g, 21, 5, "u"); hl(g, 22, 24, 5, "b"); hl(g, 23, 24, 4, "b"); }
  else { hl(g, 21, 24, 5, "r"); px(g, 22, 5, "n"); px(g, 24, 5, "n"); hl(g, 22, 23, 4, "r"); px(g, 23, 4, "n"); }
  px(g, 25, 7, "j"); px(g, 25, 8, "j");
  // the legs: hip at the saddle, a knee up and a knee down, feet on the pedals
  const legs = k ? [[13, 9, 12, 12], [11, 10, 10, 14]] : [[11, 10, 10, 14], [13, 9, 12, 12]];
  for (const [kx, ky, fx, fy] of legs) { line(9, 6, kx, ky, o.legs); line(kx, ky, fx, fy, o.legs); px(g, fx + 1, fy, "k"); }
  // the body, the arm to the handlebar, the head
  const J = o.jacket, sh = o.shade;
  if (up) {
    for (let y = 3; y <= 6; y++) { px(g, 8, y, sh); px(g, 9, y, J); px(g, 10, y, J); }
    line(11, 4, 16, 4, J); px(g, 17, 4, "s");
    hl(g, 8, 11, 1, "s"); hl(g, 8, 11, 2, "s"); px(g, 10, 1, "k"); px(g, 12, 2, "s");
    if (o.cap) { hl(g, 8, 10, 0, "u"); px(g, 11, 0, "k"); } else { hl(g, 7, 10, 0, "b"); px(g, 7, 1, "b"); }
  } else {
    line(8, 6, 10, 4, sh); line(9, 6, 11, 4, J); line(10, 6, 12, 4, J); hl(g, 11, 13, 3, J);
    line(13, 5, 16, 5, J); px(g, 17, 5, "s");
    hl(g, 13, 16, 3, "s"); hl(g, 13, 16, 4, "s"); px(g, 15, 3, "k"); px(g, 17, 4, "s");
    if (o.cap) { hl(g, 13, 15, 1, "u"); hl(g, 12, 16, 2, "k"); } else { hl(g, 12, 15, 2, "b"); px(g, 12, 3, "b"); }
  }
  return out(g);
}
const CYCLIST_A = [0, 1, 2, 3].map((f) => bike({ jacket: "r", shade: "d", legs: "u", cap: true, load: "loaf" }, f));
const CYCLIST_B = [0, 1, 2, 3].map((f) => bike({ jacket: "v", shade: "u", legs: "a", cap: false, load: "cloth" }, f));

// The meadow along a card top (8 × 6 tiles): 0 dew, 1 damp, 2 wet, 3 frost,
// 4 dry, 5 mist (dew under a haze).
const GRASS0 = ["........", "........", ".E...E..", "EEG.EGEE", "EEEGEEEE", "GEEEEGEE"];
const tips = (rows, ch, every = 1) => {
  const list = [];
  for (let x = 0; x < rows[0].length; x++) { const y = rows.findIndex((r) => r[x] !== "."); if (y >= 0 && x % every === 0) list.push([x, y, ch]); }
  return dots(rows, list);
};
const GRASS_WET = ["........", "........", ".G...G..", "GGE.GEGG", "EGGGGEGG", "GGEGGGEG"];
const GRASS = [
  dots(GRASS0, [[1, 1, "v"], [5, 1, "v"], [1, 0, "n"], [7, 2, "v"], [2, 2, "v"]]),
  dots(GRASS0, [[1, 1, "v"], [5, 1, "v"]]),
  dots(GRASS_WET, [[2, 3, "u"], [3, 4, "u"], [6, 3, "u"]]),
  [...GRASS0.slice(0, 2), ".f...f..", "fff.ffff", "ffFfffFf", "FFfFFFfF"], // whole blades rimed white, blue-grey at the roots
  dots(tips(GRASS0, "h"), [[3, 5, "D"]]),
  dots(GRASS0, [[1, 1, "v"], [5, 1, "v"], [7, 2, "v"], [0, 0, "M"], [3, 0, "M"], [6, 1, "M"], [3, 1, "M"]]),
];
const GRASS_OF = { dew: 0, damp: 1, wet: 2, frost: 3, dry: 4, mist: 5 };
// A footprint in the grass (4 × 6): the blades pressed flat, no drops.
const PRINT = [
  ["....", "....", "....", ".GG.", "GGGG", "GGGG"],
  ["....", "....", "....", ".aa.", "aGGa", "aaaa"],
  ["....", "....", ".G..", "GEGG", "EGGE", "GEGG"],
  ["....", "....", "....", ".DD.", "DDDD", "DaDD"],
];
const PRINT_OF = { dew: 0, damp: 0, mist: 0, wet: 1, frost: 2, dry: 3 };
const GLINT = [".v.", "vnv", ".v."];
// The breakfast cloth (26 × 7): 0 spread (a flask, two cups, krakelingen on a
// plate, a bowl of raisins, two figs), 1 packed (folded on a closed basket).
const CHECKS = ["rrnnrrnnrrnnrrnnrrnnrrnnrr", "nnrrnnrrnnrrnnrrnnrrnnrrnn"];
const KRAK = [".cc.", "cbbc", ".cc."];
const CLOTH0 = dots(stamp(stamp(stamp([".g........................", "uuu.......................", "uuu.kk.kk.................", "uuu.nn.nn.................", "uuu.nn.nnwwwwwwwwwwwwlll.."], KRAK, 9, 1), KRAK, 13, 1), KRAK, 17, 1),
  [[22, 2, "k"], [21, 3, "k"], [22, 3, "k"], [23, 3, "k"], [24, 3, "e"], [24, 4, "m"], [25, 2, "e"], [25, 3, "m"], [25, 4, "m"]]);
const CLOTH = [
  [...CLOTH0, ...CHECKS],
  ["..rnrn....................", "..nrnr....................", ".llllll...................", ".lblblb...................", ".llllll...................", ".lblblb...................", ".llllll..................."],
];
const STEAM = ["n.w", ".n.", "n.w", ".nw", "n.."];
const NOTE = [".kk.", ".k.k", ".k..", ".k..", "kk..", "kk.."];
const SHOES = ["kw.kw.", "kk.kk.", "kkkkkk"];

const ART = {
  walker: { frames: WALKER, pal: DW_PAL },
  walkerBare: { frames: WALKER_BARE, pal: DW_PAL },
  walkerSnow: { frames: snowOf(WALKER), ring: false, pal: DW_PAL },
  walkerShades: { frames: shadesOf(WALKER), ring: false, pal: DW_PAL },
  child: { frames: CHILD, pal: DW_PAL },
  childSnow: { frames: snowOf(CHILD), ring: false, pal: DW_PAL },
  childShades: { frames: shadesOf(CHILD), ring: false, pal: DW_PAL },
  guide: { frames: GUIDE, pal: DW_PAL },
  guideSnow: { frames: snowOf(GUIDE), ring: false, pal: DW_PAL },
  guideShades: { frames: shadesOf(GUIDE), ring: false, pal: DW_PAL },
  shoes: { frames: [SHOES], pal: DW_PAL },
  cyclistA: { frames: CYCLIST_A, pal: DW_PAL },
  cyclistB: { frames: CYCLIST_B, pal: DW_PAL },
  grass: { frames: GRASS, ring: false, pal: DW_PAL },
  print: { frames: PRINT, ring: false, pal: DW_PAL },
  glint: { frames: [GLINT], ring: false, pal: DW_PAL },
  cloth: { frames: CLOTH, pal: DW_PAL },
  steam: { frames: [STEAM], ring: false, pal: DW_PAL },
  noteDark: { frames: [NOTE], ring: false, pal: DW_PAL },
  noteLight: { frames: [NOTE.map((r) => r.replace(/k/g, "n"))], ring: false, pal: DW_PAL },
};
const sprites = lazyArt(ART);
// Frame numbers of the people.
const FR = { stand: 0, jump: 4, slip: 5, look: 6, stoop: 7, dab: 8, sit: 9, sitCup: 10, cup: 11, kLook: 6, kStoop: 7, kSit: 8, kSitEat: 9, kEat: 10, bino: 6, point: 7 };

// ---- the story's choices (pure; unit-tested)
// The grass in this weather: null in snow (the caps are the meadow), frost
// in the freezing band, wet in rain or a storm, dry in the heat, mist in
// fog, damp under cloud, else dew.
function grassOf(ctx) {
  const f = ctx.family;
  if (f === "snow") return null;
  if (ctx.band === "freezing") return "frost";
  if (f === "rain" || f === "storm") return "wet";
  if (ctx.band === "hot") return "dry";
  if (f === "fog") return "mist";
  if (f === "cloudy") return "damp";
  return "dew";
}
// Dew sparkles: at dawn on dewy or frosted grass under a clear or partly
// cloudy sky (gone if rain starts mid-window).
function glintOf(ctx) {
  const g = grassOf(ctx);
  return ctx.phase === "dawn" && (g === "dew" || g === "frost") && (ctx.family === "clear" || ctx.family === "partly");
}
const SCENES = { dawn: ["walk", "ride", "guided"], morning: ["breakfast", "walk", "guided"] };
// One sequence. s: { step (the sequence in the window), r (a chance) } → {
//   scene: walk | ride | guided | breakfast | hurry | careful,
//   child (in a walk), barefoot, grass, glint (dew sparkles), cloth (0 or
//   null: no cloth, eaten standing), steam, lamp, hunched, rideMs, sunrise
//   (the look at the sunrise), stoop: dab | tilt | shake | null, shrug,
//   longer (ms more for the breakfast) }
function plan(ctx, s = {}) {
  if (!s || typeof s !== "object") s = {};
  const step = Math.max(0, Math.floor(+s.step || 0)), r = s.r != null ? Math.min(0.999, Math.max(0, +s.r || 0)) : 0.5;
  const f = ctx.family, band = ctx.band, dawn = ctx.phase === "dawn", grass = grassOf(ctx);
  const scene = f === "storm" ? "hurry" : f === "exceptional" ? "careful" : SCENES[dawn ? "dawn" : "morning"][step % 3];
  const dry = f === "clear" || f === "partly" || f === "cloudy" || f === "fog";
  const bare = band === "mild" ? 0.15 : band === "warm" || band === "hot" ? 0.3 : 0;
  const cold = band === "freezing" || band === "cold" || band === "cool";
  const frozen = f === "snow" || band === "freezing";
  return {
    scene,
    child: scene === "walk" ? step % 2 === 0 : scene !== "ride" && scene !== "careful",
    barefoot: scene === "walk" && dry && r < bare,
    grass,
    glint: glintOf(ctx),
    cloth: f === "rain" || f === "snow" || f === "storm" || f === "exceptional" ? null : 0,
    steam: cold,
    lamp: dawn || f === "fog",
    hunched: f === "rain" || f === "snow",
    rideMs: f === "rain" ? 7600 : 9500,
    sunrise: dawn && (f === "clear" || f === "partly"),
    stoop: f === "storm" || f === "exceptional" ? null : f === "rain" ? "tilt" : frozen ? "shake" : "dab",
    shrug: f === "cloudy",
    longer: band === "warm" ? 1000 : 0,
  };
}

// ---- the meadow, the footprints, the sparkles
// The cards the grass lies on now.
const grassCards = (st) => new Set(boxesOf(st.grass).map((b) => b.card.el));
// A footprint at fraction u of card c, in box b (strip coordinates).
const printHtml = (S, b, u, g) => frameHtml(S.print, PRINT_OF[g] || 0, Math.round(b.card.left + u * b.card.width - b.x - S.print.w / 2), b.h - S.print.h, { cls: "pr" });
// The grass strip on the first two platform cards at least 160 px wide; the
// window's footprints redrawn on every draw. Retired if it starts to snow.
const MEADOW = { id: "dauw-grass" }; // data-sf-decor (the self-test looks for it)
function meadow(run, st, S, ctx) {
  return edgeStrip(run, MEADOW.id, {
    h: S.grass.h, inset: 12, sink: 3, max: 2, minW: 160,
    sprite: () => S.grass,
    frames: (box) => GRASS_OF[grassOf(box.ctx || ctx) || "dew"],
    keep: () => grassOf(run.ctx()) !== null,
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1200, delay: box.i * 200, easing: "ease-out", fill: "backwards" }),
    drawn: (box) => {
      const g = grassOf(box.ctx || ctx) || "dew", list = st.prints.get(box.card.el) || [];
      if (list.length) box.el.insertAdjacentHTML("beforeend", list.map((u) => printHtml(S, box, u, g)).join(""));
    },
  });
}
// A footprint where an actor's feet are, if they are on the grass: kept as
// a fraction of the card's width (at most 40 a card, the oldest dropped).
function addPrint(run, st, S, pos) {
  const d = st.grass;
  if (!d || d.dead || DECOR.state !== "shown") return false;
  for (const b of boxesOf(d)) {
    const c = b.card;
    if (Math.abs(pos.y - c.top) > 3 || pos.x < b.x + 3 || pos.x > b.x + b.w - 3) continue;
    const u = (pos.x - c.left) / c.width, list = st.prints.get(c.el) || [];
    list.push(u);
    if (list.length > 40) list.shift();
    st.prints.set(c.el, list);
    const g = grassOf(run.ctx()) || "dew", tpl = document.createElement("template");
    tpl.innerHTML = printHtml(S, b, u, g);
    const el = tpl.content.firstChild;
    b.el.appendChild(el);
    el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: "ease-out" });
    const all = b.el.querySelectorAll(".pr");
    if (all.length > 40) all[0].remove();
    return true;
  }
  return false;
}
const PUFF = { frost: "#eef6ff", dry: "#c8b48a" };
// The footsteps of one person (a follow tick, the stand-in for a footstep
// hook): a print every 14 px walked on the grass, a puff of dew every third;
// along the bottom edge (no cards) the puff alone.
function treads(run, st, S, ctx, a) {
  let lastX = null, n = 0;
  const g0 = grassOf(ctx);
  follow(run, a.el, (pos, el) => {
    if (!g0 || (lastX != null && Math.abs(pos.x - lastX) < 14) || !shown(el)) return;
    const colour = PUFF[g0] || "#d8ecff";
    if ("sfFixed" in el.dataset) {
      if (Math.abs(pos.y - (innerHeight - 2)) > 3) return;
      lastX = pos.x;
      if (++n % 3 === 0) puff(run, pos.x, pos.y - 2, { n: 2, spread: 4, dy: -3, colour, fixed: true });
      return;
    }
    if (!addPrint(run, st, S, pos)) return;
    lastX = pos.x;
    if (++n % 3 === 0) puff(run, pos.x, pos.y - 2, { n: 2, spread: 4, dy: -3, colour, parent: st.grass.g });
  }, 120);
}
// Dew sparkles on the grass at dawn: three slow glints a card, out of step.
function sparkles(run, st, S) {
  const sp = S.glint;
  return run.decorate({
    id: "dauw-glint", zone: "top", h: sp.h, inset: 16, sink: 0,
    pick: (cards) => { const g = grassCards(st); return cards.filter((c) => g.has(c.el)); },
    keep: () => glintOf(run.ctx()),
    draw: (box) => {
      box.el.innerHTML = [0.18, 0.52, 0.83].map((u) => imgHtml(sp, Math.round(u * (box.w - sp.w)), 0, { style: "opacity:0" })).join("");
      [...box.el.children].forEach((img, i) => img.animate([{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }], { duration: 2800, delay: i * 700 + box.i * 350, iterations: Infinity, easing: "ease-in-out" }));
    },
  });
}
// The breakfast cloth on the picnic card, spread from its left end.
function clothDecor(run, st, S, el) {
  const sp = S.cloth;
  return run.decorate({
    id: "dauw-picnic", zone: "centre-top", at: 0.5, w: sp.w, h: sp.h, inset: 8, sink: 2,
    data: { f: 0 },
    pick: (cards) => cards.filter((c) => c.el === el),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0); box.el.style.transformOrigin = "0 100%"; },
    grow: (box) => box.el.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 600, easing: "ease-out" }),
  });
}

// ---- the people
// data-sf-actor of each (the self-test looks for the walker), the umbrella and the mouth
const KINDS = { walker: { name: "walker", umbrella: [8, -12], mouth: [4, 12] }, guide: { name: "guide", umbrella: [8, -12], mouth: [4, 12] }, child: { name: "child", umbrella: [6, -10], mouth: [4, 12] } };
const dressAs = (run, S, kind, look) => (el) => LOOKS.dress(run, el, look, { umbrella: KINDS[kind].umbrella, strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] }, glow: 70, mouth: KINDS[kind].mouth });
const note = (run, S, ctx, a) => rise(run, a.el, ctx.dark ? S.noteLight : S.noteDark, a.w / 2 + a.d * 6, 10, { up: 22, ms: 1600 });
// Steam from a cup at the mouth (y: px from the top of the frame).
const steam = (run, S, a, y) => [0, 900].forEach((ms) => rise(run, a.el, S.steam, a.d > 0 ? a.w - 6 : 6, y, { up: 14, ms: 1500, delay: ms, dx: a.d * 2 }));
// One pass of the people over the cards (routeVia through the grass cards,
// or o.start first), groupPass with one stop (o.stop(route, A) → { leg, x,
// spots, action }); without cards along the bottom edge, the stop at the
// middle of the screen. A scroll, resize or dialog hops everyone out.
function pass(run, st, S, ctx, P, side, o) {
  const look = LOOKS.of(ctx), k = look.hurry && !o.slow ? LOOKS.HURRY : 1, speed = (o.speed || 64) * k, cycle = 480 / k;
  const room = S.walker.h + (look.acc === "umbrella" ? 16 : 0), grass = grassCards(st);
  const legs0 = routeVia(run, { side, room, max: 4, ...(o.start ? { start: o.start, tries: 6, startTries: 6 } : grass.size ? { want: grass } : {}) });
  return castPass(run, { side, legs: legs0, speed, cycle, halt: (C) => C.actors.forEach((a) => C.pose(a, FR.jump)) }, async (C, legs) => {
    const A = {}, list = o.kinds.map((kind, i) => {
      const a = C.actor(S[kind], KINDS[kind].name, { dress: dressAs(run, S, kind, look) });
      A[kind] = a;
      treads(run, st, S, ctx, a);
      return { a, kind, i };
    });
    const route = legs && legs.slice(0, 4), stop = o.stop ? o.stop(route, A, C) : null;
    if (stop && stop.order) list.sort((p, q) => stop.order.indexOf(p.kind) - stop.order.indexOf(q.kind));
    return groupPass(C, route, list, {
      side, gap: 26, stand: FR.stand, stops: stop ? [stop] : [], maxMs: 16000, edge: Math.ceil(S.walker.w / 2), wait: 8000,
      slip: look.slip && route && { frame: FR.slip, min: 120, who: (m) => m.kind !== "child" },
    });
  });
}
// The first leg on the grass (else the longest), and a spot u along it.
function grassStop(route, st, u) {
  if (!route) return { leg: 0, x: innerWidth / 2 };
  const g = grassCards(st);
  let j = route.findIndex((L) => L.c && g.has(L.c.el));
  if (j < 0) j = route.reduce((b, L, i) => (Math.abs(L.x1 - L.x0) > Math.abs(route[b].x1 - route[b].x0) ? i : b), 0);
  const L = route[j];
  return { leg: j, x: L.x0 + (L.x1 - L.x0) * u };
}

// ---- the scenes
// The walk: the walker (and the child) stop on the grass: the sunrise, the
// dew on a cheek (or a face turned up into the rain, a shaken cold hand), and
// now and then the shoes come off for the rest of the meadow.
function walk(run, st, S, ctx, P, side, o = {}) {
  const kinds = P.child && !o.alone ? ["walker", "child"] : ["walker"];
  return pass(run, st, S, ctx, P, side, {
    kinds,
    stop: (route, A, C) => ({
      ...grassStop(route, st, 0.35 + Math.random() * 0.2),
      action: async () => {
        const W = A.walker, K = A.child, both = (fw, fk) => (K ? [[W, fw], [K, fk]] : [[W, fw]]);
        if (o.wave) return C.hold([[W, FR.look, side]], 1000); // after the cyclists
        if (!route) return C.hold(both(FR.stand, FR.stand), 1500);
        if (P.sunrise && !(await C.hold(both(FR.look, FR.kLook), 1200))) return false;
        if (P.shrug) {
          C.pose(W, FR.look);
          run.fx(W.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(2px)" }, { transform: "translateY(0)" }], { duration: 600, easing: "ease-in-out" });
          if (!(await C.wait(600))) return false;
        }
        if (P.stoop === "tilt") { if (!(await C.hold(both(FR.dab, FR.kLook), 1400))) return false; }
        else if (P.stoop) {
          if (K && Math.random() < 0.5) C.pose(K, FR.kStoop);
          if (!(await C.hold([[W, FR.stoop]], 600))) return false;
          if (K) { C.pose(K, FR.kStoop); puff(run, K.x + K.d * 6, K.y - 4, { n: 2, spread: 5, dy: -4, colour: PUFF[P.grass] || "#d8ecff" }); }
          if (P.stoop === "dab") { if (!(await C.hold([[W, FR.dab]], 800))) return false; }
          else {
            C.pose(W, FR.stand);
            run.fx(W.el.sq, [0, -5, 5, -5, 5, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 800, easing: "ease-in-out" });
            if (!(await C.wait(800))) return false;
          }
          if (K) C.pose(K, FR.stand);
        }
        if (P.barefoot) {
          C.swap(W, S.walkerBare);
          run.wear(W.el, S.shoes, 0, 22, "shoes");
          W.speed = 80;
          W.cycle = 300;
          note(run, S, ctx, W);
          run.later(600, () => { if (W.el.isConnected) note(run, S, ctx, W); });
        }
        return true;
      },
    }),
  });
}
// The cyclists along the bottom of the screen (the dyke), lamps lit at dawn;
// the walker crosses the grass and waves after them.
function ride(run, st, S, ctx, P, side, r) {
  const [a, b] = r < 0.5 ? [S.cyclistA, S.cyclistB] : [S.cyclistB, S.cyclistA];
  const fly = (sp) => flyby(run, {
    sprite: sp, name: "cyclist", dir: side, ms: P.rideMs, frames: 2, frameFrom: P.hunched ? 2 : 0, frameMs: 220,
    path: (t) => ({ u: side > 0 ? t : 1 - t, yv: 86 - 2 * Math.sin(Math.PI * t) }),
    glow: P.lamp ? { size: 34, x: sp.w - 6, y: 18 } : undefined,
  });
  return Promise.all([
    fly(a), run.sleep(900).then((ok) => ok && fly(b)),
    run.sleep(2000).then((ok) => ok && walk(run, st, S, ctx, P, side, { alone: true, wave: true })),
  ]);
}
// The guided walk: the guide raises the binoculars, then points ahead (or
// the other way round); the walker looks, the child points.
function guided(run, st, S, ctx, P, side, r) {
  const pointFirst = r < 1 / 3;
  return pass(run, st, S, ctx, P, side, {
    kinds: ["guide", "walker", "child"], speed: 58,
    stop: (route, A, C) => ({
      ...grassStop(route, st, 0.35 + Math.random() * 0.25),
      action: async () => {
        const G = A.guide, W = A.walker, K = A.child;
        const bino = () => C.hold([[G, FR.bino], [W, FR.look], [K, FR.kLook]], 1800), point = () => C.hold([[G, FR.point], [W, FR.look], [K, FR.kLook]], 800);
        return pointFirst ? (await point()) && bino() : (await bino()) && point();
      },
    }),
  });
}
// Breakfast after sunrise: on the picnic card the cloth is spread, the
// walker drinks, the child eats a krakeling, both look at the morning, then
// pack up and walk on; in rain or snow they eat standing.
async function breakfast(run, st, S, ctx, P, side, r) {
  const cards = DECOR.forPass(run.owner), g = grassCards(st);
  if (!st.picnic || !cards.some((c) => c.el === st.picnic)) {
    const c = byTop(cards, (q) => g.has(q.el) && q.width >= 200)[0] || pickCard(cards, 200);
    st.picnic = c ? c.el : null;
  }
  const swap = r < 0.5, childFirst = Math.random() < 1 / 3;
  const done = await pass(run, st, S, ctx, P, side, {
    kinds: ["walker", "child"], start: st.picnic || undefined,
    stop: (route, A, C) => {
      const W = A.walker, K = A.child;
      let j = route ? route.findIndex((L) => L.c && L.c.el === st.picnic) : -1;
      const L = j >= 0 ? route[j] : null, sit = !!L && P.cloth != null && L.c.width >= 200;
      const X = sit ? L.c.left + L.c.width / 2 : null;
      const eat = async (sat) => {
        const dW = W.d, dK = K.d, cupW = sat ? FR.sitCup : FR.cup, rest = sat ? FR.sit : FR.stand;
        if (childFirst && !(await C.hold([[W, FR.cup, dW], [K, sat ? FR.kSitEat : FR.kEat, dK]], 1200))) return false;
        if (P.steam) steam(run, S, W, sat ? 18 : 6);
        if (!(await C.hold([[W, cupW, dW], [K, sat ? FR.kSitEat : FR.kEat, dK]], 2400 + P.longer))) return false;
        return C.hold([[W, rest, dW], [K, FR.kLook, dK]], 1200);
      };
      if (!sit) {
        const at = route ? grassStop(route, st, 0.5) : { leg: 0, x: innerWidth / 2 };
        if (route && L) Object.assign(at, { leg: j, x: (L.x0 + L.x1) / 2 });
        return { ...at, action: () => eat(false) };
      }
      j = route.indexOf(L);
      const d = legDir(L), lx = X - S.cloth.w / 2 - 14, rx = X + S.cloth.w / 2 + 14;
      stretchLeg(L, d > 0 ? lx : rx, d > 0 ? rx : lx); // the leg reaches both ends of the cloth
      const left = onLeg(L, lx), right = onLeg(L, rx);
      const spot = { walker: swap ? right : left, child: swap ? left : right };
      const order = (spot.walker - spot.child) * d > 0 ? ["walker", "child"] : ["child", "walker"];
      return {
        leg: j, x: spot[order[0]], order, spots: order.map((k) => ({ leg: j, x: spot[k] })),
        action: async () => {
          const face = (a) => Math.sign(X - a.x) || 1;
          W.d = face(W);
          K.d = face(K);
          st.cloth = clothDecor(run, st, S, st.picnic);
          C.pose(W, FR.stand, W.d);
          C.pose(K, FR.stand, K.d);
          if (!(await C.wait(700))) return false;
          if (!childFirst) C.pose(W, FR.sit, W.d);
          C.pose(K, FR.kSit, K.d);
          if (!(await C.wait(500)) || !(await eat(true))) return false;
          // pack up: stand, the cloth folded on the basket, then it goes
          C.pose(W, FR.stand, W.d);
          C.pose(K, FR.stand, K.d);
          const b = firstBox(st.cloth);
          if (b) { b.data.f = 1; setFrame(b.el.firstChild, S.cloth, 1); }
          if (!(await C.wait(700))) return false;
          dropCloth(st);
          return C.wait(300);
        },
      };
    },
  });
  dropCloth(st); // a scroll, resize or dialog hopped them out mid-breakfast
  return done;
}
// The cloth goes with its breakfast: retired when it is packed up, when the
// pass ends early, and at the start of every sequence.
function dropCloth(st) {
  if (st.cloth && !st.cloth.dead) DECOR.retire(st.cloth);
  st.cloth = null;
}
// A storm: the pair hurry across under umbrellas; exceptional weather: the
// walker alone, slowly, no stops.
const hurry = (run, st, S, ctx, P, side) => pass(run, st, S, ctx, P, side, { kinds: ["walker", "child"] });
const careful = (run, st, S, ctx, P, side) => pass(run, st, S, ctx, P, side, { kinds: ["walker"], speed: 55, slow: true });
const PLAY = { walk, ride, guided, breakfast, hurry, careful };

// ---- one sequence
// Test switches (browser tests): the sequence's chance r, its step.
const FORCE = { r: null, step: null };
async function play(run, ctx) {
  const S = sprites();
  const st = run.dw || (run.dw = { step: 0, grass: null, glint: null, prints: new Map(), picnic: null, cloth: null });
  dropCloth(st);
  const step = st.step++, side = step % 2 ? -1 : 1;
  const r = FORCE.r != null ? FORCE.r : Math.random();
  const P = plan(ctx, { step: FORCE.step != null ? FORCE.step : step, r });
  if (P.grass && (!st.grass || st.grass.dead)) st.grass = meadow(run, st, S, ctx);
  if (P.glint && (!st.glint || st.glint.dead)) st.glint = sparkles(run, st, S);
  if (!(await run.settle(1500))) return;
  await PLAY[P.scene](run, st, S, ctx, P, side, r);
  await run.sleep(1400);
}

defineSeason({
  id: "dauwtrappen-nl",
  name: "Dauwtrappen",
  since: "0.2.6",
  about: "On Ascension Day many Dutch people get up before sunrise to walk or cycle through the dewy fields, often ending with breakfast outdoors.",
  cultures: ["netherlands"],
  date: DATE.westernEaster(39),
  region: "nationwide",
  // One morning, at sunrise (the maintainer's decision, 3 Dec 2026). Dawn and
  // morning only: nothing plays in the afternoon, at dusk or at night, so
  // Ascension on 4 May (2062, 2073, 2084) leaves the evening of remembrance silent.
  parts: { lead: { days: 0 }, day: { phases: ["dawn", "morning"] }, after: { days: 0 } },
  // The grass strip covers two card tops but is not drawn while it snows:
  // then the caps are the meadow.
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the early walker", select: '[data-sf-actor="walker"]' },
    decor: { name: "the dewy grass", id: "dauw-grass", min: 1 },
  },
  internals: {
    DW_PAL, WALKER, WALKER_BARE, CHILD, GUIDE, CYCLIST_A, CYCLIST_B, GRASS, PRINT, GLINT, CLOTH, STEAM, NOTE, SHOES,
    ART, GRASS_OF, PRINT_OF, FR, FORCE, sprites, grassOf, glintOf, plan,
  },
});
} // end of the show's own code
}

// Skyfolk 0.3.3, show file "srpska-nova-godina-rs": built from src/seasons/srpska-nova-godina-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "srpska-nova-godina-rs";
export const helpers = ["diary","embers","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, KEEP, LOOKS, PAL, blank, blankCost, blankFirst, bob, breath, cardLeg, castPass, defineSeason, diaryMark, diaryOf, dots, evening, fadeFrame, fadeIn, firstBox, frameHtml, grid, lampsLit, lazyArt, line, mirror, onCardEl, onLeg, out, pen, propLive, puff, px, setDecor, shown, smallHours, snowTop, spotNeed, stamp, steadyGlowHtml, sway, sweat, tint, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// srpska-nova-godina-rs: Srpska nova godina, the second New Year by the Julian calendar (13 January, the welcome: a stage goes up on a square by day, and at dusk a crowd in winter coats gathers under strings of steady lamps for a concert; 14 January: at midnight the people on the square embrace and a family at home is still up; in the morning small round breads come out of the oven on a tray for St Basil's Day; in the afternoon they are on the table and in some regions the last of the Christmas oak goes on the fire; at dusk the square is empty and the stage comes down)
//
// Every card is a piece of the town: the square, a street, a kitchen. Only
// what the research records (the sources' ids in the show's notes): the
// welcome on the evening of 13 January in squares, restaurants and homes,
// with a concert on a square (s15, s17); the small round breads called
// vasilica, named after St Basil, baked on the 14th (s15, s16, s7); in some
// regions the last of the badnjak burned that day (s15, s106); the new year
// met awake (s16, s106, one text: one small beat, the family still up).
// The show's own: the stage going up and coming down, the strings of lamps,
// the houses, who carries the tray, how the crowd stands and embraces, and
// everything the weather does. Left out: the saint (named only), gifts and a
// gift-bringer, a tree, numbers, drink and glasses, words or flags on the
// stage. The lights are steady and nothing flashes. No figure is ever on a
// card that carries embers, and the kitchen range shows no flame.
//
// The story, by part and phase (plan() decides; the unit tests pin it down):
//   lead (13 January): small hours street (a quiet winter street, a
//     passer-by); dawn to afternoon setup (two people carry planks, the stage
//     rises); dusk and night welcome (the crowd on the square).
//   day (14 January): small hours midnight (the square, embraces; a lit room
//     with a family still up, a clock just past twelve); dawn and morning
//     bake (the tray out of the range and onto the table); afternoon table
//     (the breads shared; the oak ends on the embers); dusk and night
//     takedown (the stage coming down, then the empty square).
// What a date has seen stays (diaryOf): the stage is built once and taken
// down once, the trays stay on the table, the oak on the embers. Where the
// card has no room to walk on, the people pass along the bottom of the
// screen and the stage and the trays go on all the same.
// Only the square (or the kitchen) must stand; the rest of the town (a
// knot, the room, the hearth) is left out where it would cover something.
// Weather: rain and storm open umbrellas over the crowd and the walkers;
// snow lies on heads and the lamps wear halos; fog lights the lamps by day;
// wind swings the lamps; a hard frost makes people stamp, and breath shows
// in the cold; children and embracing pairs have the same weather. Indoor scenes take only the heat's sweat.

// ---- art
const SN_PAL = {
  ...PAL, ...EMBER, P: "#e9e4da", t: "#2f8f86", h: "#d39a2c", m: "#4766a8", f: "#4f8a58", c: "#a5704a", z: "#8b93a6", q: "#8a4f8c", i: "#c8ccd4", I: "#4a4e59",
  J: "#2b2f45", j: "#3a3f5e", W: "#8a6b4a", M: "#9aa1ab", G: "#d99a45", H: "#f4cc7c", C: "#a9682c", x: "#c85a4a", X: "#8c3b33", D: "#d8c9ae",
}; // coats t h m f c z q and PAL r; J j the stage's backdrop, W wood, M metal, G H C bread crust, light and shade, x X roof, D house wall, E F A embers and ash

// A person in winter clothes, 10 × 17: P pompom, H cap, A hair, S scarf,
// Q coat, L trousers, B boots. Views: front, back, side (facing right).
const HEADS = {
  front: ["....PP....", "..HHHHHH..", ".HHHHHHHH.", "..ssssss..", "..skssks..", "..ssssss.."],
  back: ["....PP....", "..HHHHHH..", ".HHHHHHHH.", ".HHHHHHHH.", "..AAAAAA..", "...AAAA..."],
  side: ["....PP....", "..HHHHHH..", "..HHHHHHH.", "..AAssss..", "..Asssks..", "...ssss..."],
};
const TORSO = {
  front: [".SSSSSSSS.", "QQQQSSQQQQ", "QQQQQSQQQQ", "QQQQQSQQQQ", "sQQQQQQQQs", ".QQQQQQQQ.", ".QQQQQQQQ."],
  back: ["..SSSSSS..", "QQQQQQQQQQ", "QQQQQQQQQQ", "QQQQQQQQQQ", "sQQQQQQQQs", ".QQQQQQQQ.", ".QQQQQQQQ."],
  side: ["..SSSSSS..", "..SQQQQQ..", "..SQQQQQQ.", "..QQQQQQQs", "..QQQQQQ..", "..QQQQQQ..", "..QQQQQQ.."],
};
const L_STAND = ["..LL..LL..", "..LL..LL..", "..LL..LL..", ".BBB..BBB."];
const L_WALK = [
  ["..LL..LL..", ".LL....LL.", ".LL....LL.", "BB......BB"], ["...LLLL...", "...LLL....", "...LL.....", "...BBB...."],
  ["..LL..LL..", "..LL...LL.", ".LL.....LL", ".BB.....BB"], ["...LLLL...", "....LL....", "....LL....", "....BBB..."],
];
const L_JUMP = ["..LL...LL.", ".LL.....LL", ".BB.....BB", ".........."];
const L_SLIP = [".LL....LL.", "LL......LL", "BB......BB", ".........."];
const L_STAMP = ["..LL..LL..", "..LL..LLL.", "..LL...BBB", ".BBB......"];
// Frames: walk 0–3, jump 4, slip 5, stand 6, stamp 7.
const figure = (view) => [...L_WALK, L_JUMP, L_SLIP, L_STAND, L_STAMP].map((legs) => [...HEADS[view], ...TORSO[view], ...legs]);
const STAND = 6;
// Coats and caps, the same eight for every view. No red cap under the white
// pompom, and no pale scarf under a face: neither may recall a gift-bringer.
const LOOK = [
  { Q: "t", H: "z", A: "a", S: "y" }, { Q: "r", H: "J", A: "k", S: "m" }, { Q: "h", H: "f", A: "b", S: "r" },
  { Q: "m", H: "h", A: "l", S: "r" }, { Q: "q", H: "t", A: "a", S: "h" }, { Q: "f", H: "w", A: "k", S: "h" }, { Q: "c", H: "m", A: "b", S: "y" }, { Q: "z", H: "q", A: "k", S: "t" },
].map((m) => ({ L: "J", B: "k", P: "P", ...m }));
const coat = (frames, k) => tint(frames, LOOK[k]);
const PEOPLE = Object.fromEntries(Object.keys(HEADS).map((v) => [v, LOOK.map((_, k) => coat(figure(v), k))]));
// The same figure indoors, bareheaded (its own hair, no cap) and without
// the scarf: the coat's colour is a jumper's (side and front).
const BARE = {
  side: ["..........", "..AAAAAA..", "..AAAAAAA.", "..AAssss..", "..Asssks..", "...ssss..."],
  front: ["..........", "..AAAAAA..", ".AAAAAAAA.", ".Asssssss.", "..skssks..", "..ssssss.."],
};
const atHome = (frames, k) => tint(frames, { ...LOOK[k], S: LOOK[k].Q });
const indoorFigure = (view, k) => atHome(figure(view).map((f) => [...BARE[view], ...f.slice(6)]), k);
// At home: the woman (her hair in a bun), the man, and a child, 8 × 13.
const HOME = { woman: indoorFigure("side", 4).map((f) => dots(f, [[1, 3, "a"], [1, 4, "a"]])), man: indoorFigure("side", 6) };
// A child, 8 × 13, in the same eight frames as a grown-up.
const KID_TOP = ["...PP...", ".HHHHHH.", "HHHHHHHH", ".ssssss.", ".skssks.", ".ssssss.", ".SSSSSS.", "QQQSSQQQ", "sQQQQQQs", ".QQQQQQ."];
const KID_WIDE = [".LL..LL.", "LL....LL", "BB....BB"], KID_STAND = [".LL..LL.", ".LL..LL.", "BBB..BBB"];
const KID_LEGS = [
  KID_WIDE, ["..LLLL..", "..LLL...", "..BBB..."], ["..LL.LL.", ".LL...LL", ".BB...BB"], ["..LLLL..", "...LLL..", "...BBB.."],
  KID_WIDE, KID_WIDE, KID_STAND, [".LL..LLB", ".LL...BB", "BBB....."],
];
const kidFrames = (top, k, dress = coat) => dress(KID_LEGS.map((l) => [...top, ...l]), k);
const KIDS = [1, 2, 4].map((k) => kidFrames(KID_TOP, k));
const HOME_KID = kidFrames(["........", "..AAAA..", ".AAAAAA.", ...KID_TOP.slice(3)], 2, atHome);
// Two people embracing, 16 × 17: side figures face to face, an arm of each round the other.
function embrace(a, b) {
  const rows = stamp(stamp(blank(16, 17), PEOPLE.side[a][STAND], 0, 0), mirror(PEOPLE.side[b][STAND]), 6, 0).map((r) => r.split(""));
  for (let x = 6; x <= 12; x++) rows[8][x] = LOOK[a].Q;
  rows[8][13] = "s";
  for (let x = 3; x <= 9; x++) rows[10][x] = LOOK[b].Q;
  rows[10][2] = "s";
  return rows.map((r) => r.join(""));
}
const HUGS = [[0, 1], [2, 4], [3, 6], [5, 7]].map(([a, b]) => embrace(a, b));

// The players on the stage, 10 × 17: a singer at a microphone stand, an accordion, a guitar.
const PLAYERS = [
  stamp(PEOPLE.front[4][STAND], [".k", "kk", ".M", ".M", ".M", ".M", ".M", ".M", ".M", ".M"], 7, 6),
  stamp(PEOPLE.front[1][STAND], ["khkhkhk", "khkhkhk", "khkhkhk", "s.....s"], 1, 8),
  stamp(PEOPLE.front[6][STAND], ["......l", ".....l.", "..bbl..", ".bblbb.", ".bbbbb.", "..bbb.."], 2, 6),
];
// The stage, 54 × 29 (low: the square stays under a card's buttons), in four
// steps of building: 0 floor, 1 and posts, 2 and roof, 3 and the backdrop
// curtain and its lamps (lit or not, 3 and 4). No words, no flags.
function stage(k) {
  const g = grid(54, 29), [P, H, V] = pen(g);
  if (k >= 3) for (let x = 3; x <= 50; x++) V(x, 3, 20, x % 6 < 3 ? "J" : "j");
  if (k >= 1) for (const x of [1, 2, 51, 52]) V(x, 3, 20, x % 2 ? "M" : "I");
  if (k >= 2) { H(0, 53, 0, "M"); H(0, 53, 1, "I"); H(0, 53, 2, "I"); for (let x = 2; x < 52; x += 6) { P(x + 1, 1, "M"); P(x + 3, 1, "M"); } }
  if (k >= 3) for (const x of [4, 18, 33, 47]) { H(x, x + 2, 3, "k"); H(x, x + 2, 4, k === 4 ? "F" : "I"); }
  H(0, 53, 21, "l"); H(0, 53, 22, "W"); H(0, 53, 23, "a");
  for (let x = 1; x <= 52; x++) V(x, 24, 28, x % 17 < 2 ? "M" : "I");
  return out(g);
}
const STAGE = [0, 1, 2, 3, 4].map(stage);
// A plank and a pole carried by the builders, 22 × 3.
const PLANK = [["llllllllllllllllllllll", "WWWWWWWWWWWWWWWWWWWWWW", "aaaaaaaaaaaaaaaaaaaaaa"], ["MMMMMMMMMMMMMMMMMMMMMM", "IIIIIIIIIIIIIIIIIIIIII", "......................"]];
// A lamp post, 6 × 27, and a bulb, 3 × 4: 0 off, 1 lit.
const POST = [".IIII.", ".IMMI.", ...Array(23).fill("..MI.."), ".IIII.", "IIIIII"];
const BULB = [[".k.", "III", "MMM", ".I."], [".k.", "FFF", "FnF", ".F."]];
// A town house, 28 × 27: a pitched roof, two windows and a door; 0 dark, 1 windows lit.
function house(lit) {
  const g = grid(28, 27), [P, H, V] = pen(g);
  for (let y = 0; y < 9; y++) H(13 - Math.round(y * 1.6), 14 + Math.round(y * 1.6), y, y === 8 ? "X" : "x");
  for (let y = 9; y < 27; y++) H(2, 25, y, "D");
  for (let y = 1; y < 7; y++) H(20, 21, y, "X");
  for (const [x0, y0, w, h] of [[4, 12, 6, 7], [18, 12, 6, 7], [12, 3, 4, 4]]) {
    for (let y = y0; y < y0 + h; y++) H(x0, x0 + w - 1, y, lit ? (y < y0 + 2 ? "F" : "y") : "J");
    V(x0 + (w >> 1), y0, y0 + h - 1, "a"); H(x0, x0 + w - 1, y0 + (h >> 1), "a"); H(x0 - 1, x0 + w, y0 + h, "W");
  }
  for (let y = 17; y < 27; y++) H(11, 16, y, "a");
  P(15, 22, "y");
  return out(g);
}
const HOUSE = [house(false), house(true)];
// A small umbrella, 14 × 9, in four colours.
const UMB = [{ U: "x" }, { U: "m" }, { U: "f" }, { U: "h" }].map((m) => tint([[
  "......kk......", "....UUUUUU....", "..UUUUUUUUUU..", ".UUUUUUUUUUUU.", "UUUUUUUUUUUUUU", "U.U.UUkkUU.U.U", "......k.......", "......k.......", "......k.......",
]], m)[0]);

// The small round bread, 5 × 4, and a metal tray with one row of three of
// them, 19 × 6, as it is carried and as it stands on the table. No mark on
// the bread (the sources describe none).
const BUN = [".GHG.", "GHGGG", "GGGGC", ".CCC."];
function tray() {
  let g = [...blank(19, 4), "M".repeat(19), `.${"I".repeat(17)}.`];
  for (const x of [1, 7, 13]) g = stamp(g, BUN, x, 0);
  return g;
}
const TRAY = tray();
// The kitchen range, 22 × 24: 0 the oven shut, 1 open (a dim warm inside, no flame).
function range(open) {
  const g = grid(22, 24), [P, H, V] = pen(g);
  for (let y = 0; y < 7; y++) V(17, y, y, "I"), P(18, y, "M");
  H(0, 21, 7, "I"); H(0, 21, 8, "M");
  for (let y = 9; y < 22; y++) H(1, 20, y, "w");
  for (let y = 11; y < 19; y++) H(4, 17, y, open ? "a" : "i");
  if (open) { H(4, 17, 15, "I"); H(3, 18, 19, "i"); H(3, 18, 20, "M"); } else { H(5, 16, 12, "M"); H(5, 16, 17, "M"); }
  H(1, 20, 21, "M");
  for (const x of [2, 19]) V(x, 22, 23, "I");
  return out(g);
}
const RANGE = [range(false), range(true)];
// The table, 48 × 14, with a white cloth and a red edge.
const TABLE = [
  "wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww", "nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn", "wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
  "rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr", "wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww", ...Array(9).fill(`...aa${".".repeat(38)}aa...`),
];
// The hearth on the other card, 30 × 14: 0 embers, 1 with the last of the
// oak branch laid on them: two short ends of log, sawn across (a pale cut
// face with a ring), and a dry oak leaf still on its twig.
const LOG_END = [".aaaaaaaaDD.", "abbabbbbDllD", "abbbbabbDlWD", ".aaaaaaaaDD."];
const OAK_LEAF = ["..c.c...", ".cccccc.", "abbbbbbc", ".cccccc.", "..c.c..."];
function hearth(oak) {
  const g = grid(30, 14), [P, H] = pen(g);
  H(3, 26, 12, "M"); H(2, 27, 13, "I");
  H(6, 23, 11, "A"); H(8, 21, 10, "E"); H(11, 18, 9, "E"); for (const x of [9, 13, 16, 20]) P(x, 10, "F");
  if (!oak) return out(g);
  let rows = stamp(out(g), mirror(LOG_END), 3, 6);
  rows = stamp(rows, LOG_END, 15, 6);
  return stamp(rows, OAK_LEAF, 14, 1);
}
const HEARTH = [hearth(false), hearth(true)];
// A lit room seen through its window, 44 × 30: a wall clock just past
// twelve (no numbers), a family of three still up round a table.
function room() {
  const g = grid(44, 30), [P, H, V] = pen(g);
  for (let y = 0; y < 30; y++) H(0, 43, y, y < 2 || y > 27 ? "a" : "D");
  for (const x of [0, 1, 42, 43]) V(x, 0, 29, "a");
  for (const [y, w] of [[2, 9], [3, 8], [4, 6], [5, 5], [6, 4], [7, 3], [8, 3], [9, 2]]) { H(2, 1 + w, y, "x"); H(42 - w, 41, y, "x"); } // drawn-back curtains
  for (const [y, a, b] of [[3, 19, 24], [4, 18, 25], [5, 17, 26], [6, 17, 26], [7, 17, 26], [8, 17, 26], [9, 18, 25], [10, 19, 24]]) H(a, b, y, "n");
  V(21, 5, 7, "k"); P(22, 6, "k"); P(23, 5, "k"); P(24, 4, "k"); P(21, 3, "a"); P(21, 8, "k"); P(17, 7, "k"); P(26, 7, "k");
  let rows = out(g);
  rows = stamp(rows, atHome([[...BARE.side, ...TORSO.side]], 1)[0], 3, 11);
  rows = stamp(rows, atHome([[...BARE.front, ...TORSO.front]], 4)[0], 17, 12);
  rows = stamp(rows, mirror(atHome([[...BARE.side, ...TORSO.side]], 2)[0]), 31, 11);
  return stamp(rows, ["wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww", "rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr", "wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww", ...Array(5).fill(`..aa${".".repeat(32)}aa..`)], 2, 21);
}
const ROOM = [room()];

const SN = (frames, o = {}) => ({ frames, pal: SN_PAL, ...o });
const snowOf = (frames) => SN(snowTop(frames, { rel: true }), { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(HEADS).flatMap((v) => LOOK.map((_, k) => [`${v}${k}`, SN(PEOPLE[v][k])]))),
  ...Object.fromEntries(Object.keys(HEADS).flatMap((v) => LOOK.map((_, k) => [`${v}${k}Snow`, snowOf(PEOPLE[v][k])]))),
  ...Object.fromEntries(KIDS.flatMap((f, k) => [[`kid${k}`, SN(f)], [`kid${k}Snow`, snowOf(f)]])),
  woman: SN(HOME.woman), man: SN(HOME.man), homeKid: SN(HOME_KID), hugs: SN(HUGS), hugsSnow: snowOf(HUGS), players: SN(PLAYERS), stage: SN(STAGE), plank: SN(PLANK), post: SN([POST]), bulb: SN(BULB),
  house: SN(HOUSE), umbrella: SN(UMB), tray: SN([TRAY]), bun: SN([BUN]), range: SN(RANGE), table: SN([TABLE]), hearth: SN(HEARTH), room: SN(ROOM),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// → { scene, lamps (lit: dusk, night, fog), crowd (the square's people) }
const SCENES = ["street", "setup", "welcome", "midnight", "bake", "table", "takedown"];
function sceneOfCtx(ctx) {
  const late = smallHours(ctx), eve = evening(ctx);
  if (ctx.part === "lead") return late ? "street" : eve ? "welcome" : "setup";
  if (late) return "midnight";
  if (eve) return "takedown";
  return ctx.phase === "afternoon" ? "table" : "bake";
}
function plan(ctx) {
  const scene = sceneOfCtx(ctx), crowd = scene === "welcome" || scene === "midnight";
  return { scene, lamps: lampsLit(ctx), crowd };
}
// What the sky asks of the crowd and the lamps.
function skyOf(ctx) {
  const wet = ctx.family === "rain" || ctx.family === "storm";
  return { umbrellas: wet, snow: ctx.family === "snow", halo: ctx.family === "snow" || ctx.family === "fog", stamp: ctx.band === "freezing", breath: ctx.band === "freezing" || ctx.band === "cold", wind: windOf(ctx) };
}

// ---- layout (pure): the people of a crowd in a box of width w and height h.
// x, y: the top-left of each picture; k: which coat; view; flip. The back
// row stands a little higher and is drawn first. Before x0 (the stage) only
// children stand, low enough that the players are seen over them.
const PW = 24, PH = 38, KW = 20, KH = 30, BACK = 7;
function crowdLayout(w, h, x0 = 0, o = {}) {
  const list = [], views = ["back", "side", "back", "front", "side", "back"], end = w - (o.right || 0);
  const kid = (n, x) => list.push({ kid: n % 3, x, y: h - KH - (n % 2 ? 1 : 0), n });
  const row = (from, dy, step, back, seed) => {
    for (let x = from, i = 0; x + PW <= end; x += step, i++) {
      const n = i + seed, view = views[n % views.length];
      if (!back && n % 6 === 4) kid(n, x + 2);
      else list.push({ view, k: (n * 3 + (back ? 1 : 0)) % LOOK.length, x, y: h - PH - dy - (n % 3 === 1 ? 2 : 0), flip: view === "side" && n % 2 === 0, back, n });
    }
  };
  row(x0 + 6, BACK, 17, true, 2);
  for (let x = 4, i = 0; x + KW <= x0; x += 20, i++) kid(i, x);
  row(x0, 0, 16, false, 0);
  return list;
}

// ---- the decorations
const glow = (size, x, y, o) => steadyGlowHtml(size, x, y, { opacity: 0.55, ...o });
// The glow maker of a box: a glow smaller where it would reach over the
// keep-clear line (a box lowered onto a card right under the strip).
const glowFit = (box, size, y) => Math.max(14, Math.min(size, Math.floor((box.y + y - KEEP.y) * 1.85)));
const glowIn = (box) => (size, x, y, o) => glow(glowFit(box, size, y), x, y, o);
// A string of lamps between (x0, y0) and (x1, y1), sagging, with a bulb every ~24 px;
// the glow hangs on its bulb and swings with it.
function stringHtml(S, box, x0, y0, x1, y1, lit, halo, w, h, sag = 12) {
  const n = Math.max(2, Math.round((x1 - x0) / 24));
  const at = (t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + 4 * sag * t * (1 - t)];
  let html = `<svg width="${w}" height="${h}" style="position:absolute;left:0;top:0;overflow:visible"><path d="M${x0} ${y0} Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + 2 * sag} ${x1} ${y1}" fill="none" stroke="#6b6f7a" stroke-width="1.5"/></svg>`;
  for (let i = 1; i < n; i++) {
    const [x, y] = at(i / n), bx = Math.round(x - 5), by = Math.round(y), g = (size, o) => glow(glowFit(box, size, by + 8), 5, 8, o);
    const light = lit ? (halo ? g(38, { opacity: 0.45, attrs: "data-halo" }) : "") + g(22, { opacity: 0.85, attrs: "data-lit" }) : "";
    html += `<div data-bulb style="position:absolute;left:${bx}px;top:${by}px;width:10px;height:12px">${light}${frameHtml(S.bulb, lit ? 1 : 0, 0, 0)}</div>`;
  }
  return html;
}
// One person of a crowd, or an embracing pair (sprite key, frame f), with
// its umbrella and snow; it stamps and breathes in liven() and breathe().
function figureHtml(S, key, f, q, sky, umb, attrs) {
  const sp = S[key];
  let html = `<div ${attrs} data-x="${q.x}" data-y="${q.y}" style="position:absolute;left:${q.x}px;top:${q.y}px;width:${sp.w}px;height:${sp.h}px;transform-origin:50% 100%">${frameHtml(sp, f, 0, 0, { cls: "sn-body", flip: q.flip })}`;
  if (sky.snow) html += frameHtml(S[`${key}Snow`], f, 0, 0, { flip: q.flip, attrs: "data-snow" });
  if (sky.umbrellas && umb >= 0) html += frameHtml(S.umbrella, umb % 4, (sp.w - S.umbrella.w) / 2, q.kid != null ? -16 : -12, { attrs: "data-umbrella" });
  return `${html}</div>`;
}
// The crowd of list, moved dx along; embrace: some neighbours of the front
// row embrace.
function crowdHtml(S, list, dx, w, h, sky, embrace) {
  let html = "", skip = false;
  list.forEach((q0, i) => {
    const q = { ...q0, x: q0.x + dx }, next = list[i + 1];
    if (skip) { skip = false; return; }
    if (embrace && !q.back && q.kid == null && q.n % 4 === 1 && next && next.kid == null) {
      html += figureHtml(S, "hugs", (q.n >> 2) % 4, { x: q.x, y: h - S.hugs.h }, sky, q.n >> 2, "data-hug");
      skip = true;
    } else html += figureHtml(S, q.kid != null ? `kid${q.kid}` : `${q.view}${q.k}`, STAND, q, sky, i % 3 ? -1 : i / 3, q.kid != null ? "data-p data-kid" : "data-p");
  });
  return html;
}
// The square: the stage (k -1 none, 0–4), its players, the lamp post and
// strings, and the crowd (or, without one, a house; data.crowd: "none", "wait", or "embrace").
function squareDraw(box) {
  const S = sprites(), glow = glowIn(box), D = box.data, sky = D.sky, w = D.w, h = D.h, st = S.stage, lit = D.lamps, crowd = D.crowd !== "none";
  const stx = 2, sty = h - st.h, pole = S.post, py = h - pole.h;
  let html = "";
  if (crowd) html += glow(120, Math.round(w * 0.65), h - 24, { opacity: 0.45 });
  if (D.k >= 0) html += frameHtml(st, D.k >= 3 && lit && crowd ? 4 : Math.min(3, D.k), stx, sty, { attrs: `data-stage="${D.k}"` });
  if (crowd) {
    if (lit) html += glow(60, stx + st.w / 2, sty + 30, { opacity: 0.6 });
    for (let i = 0; i < 3; i++) html += frameHtml(S.players, i, stx + 10 + i * 34, sty + 46 - S.players.h, { attrs: `data-player="${i}"` });
    html += frameHtml(pole, 0, w - pole.w, py) + crowdHtml(S, crowdLayout(w, h, st.w - 6, { right: 4 }), 0, w, h, sky, D.crowd === "embrace");
    html += stringHtml(S, box, stx + st.w - 4, sty + 2, w - pole.w / 2, py + 1, lit, sky.halo, w, h, 1.5); // over the heads
  } else if (D.post) {
    const hs = S.house, hx = w - pole.w - hs.w - 14;
    if (D.k < 0 || hx > stx + st.w) html += (lit ? glow(80, hx + hs.w / 2, h - 28, { opacity: 0.45 }) : "") + frameHtml(hs, lit ? 1 : 0, hx, h - hs.h, { attrs: `data-house="${lit ? 1 : 0}"` });
    html += frameHtml(pole, 0, w - pole.w - 4, py) + (lit ? glow(sky.halo ? 60 : 44, w - pole.w / 2 - 4, py + 6, { opacity: 0.9 }) : "") + frameHtml(S.bulb, lit ? 1 : 0, w - pole.w / 2 - 9, py + 1, { attrs: "data-post-lamp" });
  }
  box.el.innerHTML = html;
}
// A knot of the square on another card (or the quiet street): a lamp post,
// where there is room a lit house (data.house) with a string to it, and
// (data.crowd) people.
function knotDraw(box) {
  const S = sprites(), glow = glowIn(box), D = box.data, sky = D.sky, w = D.w, h = D.h, hs = S.house, pole = S.post, lit = D.lamps;
  const hx = w - hs.w, hy = h - hs.h, py = h - pole.h, crowd = D.crowd !== "none";
  let html = D.house ? (lit ? glow(80, hx + hs.w / 2, h - 28, { opacity: 0.45 }) : "") + frameHtml(hs, lit ? 1 : 0, hx, hy, { attrs: `data-house="${lit ? 1 : 0}"` }) : "";
  html += frameHtml(pole, 0, 0, py);
  if (crowd) html += crowdHtml(S, crowdLayout(w - 12, h, 0, { right: D.house ? 8 : 0 }), 12, w, h, sky, D.crowd === "embrace");
  if (crowd && D.house) html += stringHtml(S, box, pole.w / 2, py + 1, hx + 16, hy + 8, lit, sky.halo, w, h, 1.5); // over the heads
  else html += `${lit ? glow(sky.halo ? 56 : 40, pole.w / 2, py + 6, { opacity: 0.9 }) : ""}${frameHtml(S.bulb, lit ? 1 : 0, pole.w / 2 - 5, py + 1, { attrs: "data-post-lamp" })}`;
  box.el.innerHTML = html;
}
// Small motions after each draw: the bulbs on the strings swing in the wind
// (a post's lamp is fixed), a few people sway, stamp in a hard frost.
function liven(run, box) {
  const D = box.data, sky = D.sky;
  if (sky.wind >= 2) box.el.querySelectorAll("[data-bulb]").forEach((b) => sway(b, sky.wind, { origin: "50% 0", k: 2 }));
  box.el.querySelectorAll("[data-p]").forEach((el, j) => {
    const body = el.querySelector(".sn-body img");
    if (sky.stamp && j % 3 === 0 && body) run.loop(body, parseFloat(el.style.width), 700 + (j % 4) * 90, 2, STAND);
    else if (j % 4 === 1) run.fx(el, [{ transform: "translateY(0)" }, { transform: "translateY(-2px)" }, { transform: "translateY(0)" }], { duration: 1500 + (j % 5) * 260, iterations: Infinity, easing: "ease-in-out" });
  });
  if (D.crowd === "embrace") box.el.querySelectorAll("[data-hug]").forEach((el, j) => run.fx(el, [{ transform: "rotate(-2deg)" }, { transform: "rotate(2deg)" }], { duration: 1600 + j * 200, iterations: Infinity, direction: "alternate", easing: "ease-in-out" }));
}
// Breath in the cold: now and then from someone in the crowd.
function breathe(run, d) {
  const tick = () => {
    if (d.dead || d.leaving || run.dead) return;
    const b = firstBox(d);
    if (b && d.data.sky.breath && d.data.crowd !== "none" && DECOR.state === "shown") {
      const people = [...b.el.querySelectorAll("[data-p],[data-hug]")];
      for (let i = 0; i < 2 && people.length; i++) {
        const el = people[Math.floor(Math.random() * people.length)];
        breath(run, b.x + +el.dataset.x + 16, b.y + +el.dataset.y + 14, { parent: d.g, ms: 900 });
      }
    }
    run.later(600, tick);
  };
  run.later(900, tick);
}

// The cards on which a w × up picture covers the least of what is drawn above
// (nothing at all first), the wider first among equals.
function leastCovered(cards, w, up) {
  const need = spotNeed({ w, up }), cost = new Map(cards.map((c) => [c, blankCost(c, need)]));
  return blankFirst(cards.slice().sort((a, b) => cost.get(a) - cost.get(b) || b.width - a.width), { w, up });
}
// The square's box and a knot's: with a house, or small, without one. They
// stay low (about 60 px over the card), under the buttons a card above has.
const SQUARE = { w: 272, h: 64 }, KNOT = [{ w: 126, h: 62, house: true }, { w: 68, h: 62, house: false }];
const KEYS = ["square", "knot", "knot2", "kitchen", "hearth", "room"];
// The square's card: the widest upper card with room for it. A new one takes
// everything down.
function places(run) {
  const W = run.sn, all = DECOR.forDecor(run.owner);
  if (W.home && all.some((c) => c.el === W.home && Math.abs(c.width - W.homeW) < 12)) return W;
  tidy(run, []);
  const up = upperCards(all, 120, 0.85), roomy = up.filter((c) => (c.room == null || c.room >= 72) && c.width >= 200);
  const home = leastCovered(roomy.length ? roomy : up, SQUARE.w, SQUARE.h - 3)[0] || null;
  W.home = home ? home.el : null;
  W.homeW = home ? home.width : 0;
  return W;
}
// Another card for the first of sizes that covers (next to) nothing drawn
// there, the empty edge of a dial's picture at most; null where every card
// has words or a control in the way. → { el, width, size } or null.
function otherCard(run, sizes) {
  const W = run.sn, taken = KEYS.map((k) => propLive(W[k], true) && firstBox(W[k])).filter(Boolean).map((b) => b.card.el);
  const cards = upperCards(DECOR.forDecor(run.owner), 120, 0.85).filter((c) => c.el !== W.home && !taken.includes(c.el));
  for (const size of sizes) {
    const w = size.w, up = size.h - 3, need = spotNeed({ w, up }), list = leastCovered(cards, w, up);
    const words = (c) => ({ ...c, ink: Array.isArray(c.ink) ? c.ink.filter((q) => q.k >= 1) : c.ink }); // and buttons: never those
    const c = list.find((k) => blankCost(k, need) <= 0.06 * w * up && !blankCost(words(k), need));
    if (c) return { el: c.el, width: c.width, size };
  }
  return null;
}
// The decoration `key`, made on card el, or as it stands with new data: a
// change of what it shows (another scene, another weather) cross-fades.
function cardBox(run, key, el, cardW, o) {
  const W = run.sn, d = propLive(W[key], true);
  if (d) {
    if (Object.keys(o.data).some((k) => JSON.stringify(d.data[k]) !== JSON.stringify(o.data[k]))) { Object.assign(d.data, o.data); fadeFrame(run, d, (d.data.turn || 0) + 1, 900, "turn"); }
    return d;
  }
  if (!el) return null;
  const w = Math.min(o.w, Math.floor(cardW) - 8);
  return (W[key] = run.decorate({
    id: o.id || key, zone: o.zone || "centre-top", w, h: o.h, inset: 4, sink: 3,
    data: { ...o.data, w, h: o.h }, pick: onCardEl(el), grow: fadeIn,
    draw: (box) => { o.draw(box); if (o.after) o.after(box); },
  }));
}
function squareOn(run, ctx, p, data) {
  const W = places(run), fresh = !propLive(W.square, true);
  const d = cardBox(run, "square", W.home, W.homeW, { ...SQUARE, draw: squareDraw, after: (b) => liven(run, b), data: { sky: skyOf(ctx), lamps: p.lamps, ...data } });
  if (d && fresh) breathe(run, d);
  return d;
}
// Up to max knots, each only where it covers nothing.
function knotsOn(run, ctx, p, data, max = 2) {
  const W = places(run), list = [];
  for (const key of ["knot", "knot2"].slice(0, max)) {
    const live = propLive(W[key], true), at = live ? {} : otherCard(run, KNOT);
    if (!at) break;
    const size = live ? live.data : at.size;
    const d = cardBox(run, key, at.el, at.width, { id: "knot", w: size.w, h: size.h, draw: knotDraw, after: (b) => liven(run, b), zone: key === "knot" ? "top-right" : "top-left", data: { sky: skyOf(ctx), lamps: p.lamps, house: size.house, ...data } });
    if (d && !live) breathe(run, d);
    if (d) list.push(d);
  }
  return list;
}
// What this sequence's scene does not use goes.
function tidy(run, keep) {
  const W = run.sn;
  for (const k of KEYS) if (W[k] && !keep.includes(k)) { if (propLive(W[k], true)) DECOR.retire(W[k]); W[k] = null; }
}
// Where a decoration's box is: { el, x, w, b } or null.
function spot(d) {
  const b = propLive(d, true) && firstBox(d);
  return b ? { el: b.card.el, x: b.x, w: b.w, b } : null;
}
// The way off a leg: towards the nearer side of the screen (1 right, -1
// left; `middle` on a card in the middle), so that nobody leaves by a jump
// across the whole dashboard; and the leg's end on that side.
function wayOut(L, middle) {
  const off = (L.c.l + L.c.r - innerWidth) / 2;
  return Math.abs(off) < 40 ? middle : Math.sign(off);
}
const endOf = (L, side) => Math[side > 0 ? "max" : "min"](L.x0, L.x1);
// The leg across a decoration's card for a figure h px tall, or null.
function legAt(run, s, h) {
  const c = s && DECOR.forPass(run.owner).find((k) => k.el === s.el && k.room >= h);
  return c ? cardLeg(c, 1, 14) : null;
}

// ---- the people who walk
const FIT = { umbrella: [4, -14], mouth: [6, 12] }; // no lantern glow: the square has its lamps, and one would wash the crowd out
const walkerSprite = (k) => sprites()[`side${k}`];
const dress = (run, el, look, k) => LOOKS.dress(run, el, look, { ...FIT, strips: { snow: sprites()[`side${k}Snow`] } });
const indoor = (run, el, ctx) => LOOKS.dress(run, el, LOOKS.of(ctx, { indoor: true }), {});

// What this date has seen: the steps the stage has gone up (-1 none … 3) or
// come down, the trays on the table, the embraces, the oak on the embers.
const seenOn = (run) => diaryOf(run, "sngSeen", { st: { up: -1, down: 3, trays: 0, embraced: false, oak: false } });

// Late arrivals walk in to the edge of the crowd, stand with it, and at the
// end walk off.
async function arrivals(run, ctx, d, coats) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), s = spot(d), L = legAt(run, s, S.side0.h + 20), k = look.hurry ? LOOKS.HURRY : 1;
  await castPass(run, { side: run.snSide, legs: L ? [L] : null, speed: 50 * k, cycle: 480 / k, stand: STAND }, async (C) => {
    const A = coats.map((c) => C.actor(walkerSprite(c), "neighbour", { dress: (el) => dress(run, el, look, c) }));
    if (!L) {
      await Promise.all(A.map((a, i) => C.wait(i * 900).then((ok) => ok && C.stroll(a, run.snSide, 9000))));
      return;
    }
    const dir = run.snSide > 0 ? 1 : -1, from = endOf(L, -dir), out = wayOut(L, -dir);
    const stops = A.map((_, i) => onLeg(L, s.x + s.w * (0.55 + i * 0.17)));
    const go = await Promise.all(A.map((a, i) => C.wait(i * 800).then((ok) => ok && C.drop(a, L, from, dir)).then((ok) => ok && C.walk(a, L, stops[i])).then((ok) => ok && (C.pose(a, STAND, stops[i] < s.x + s.w / 2 ? 1 : -1), true))));
    if (!go.every(Boolean) || !(await C.wait(5000))) return;
    await Promise.all(A.map((a, i) => C.wait(i * 500).then((ok) => ok && C.walk(a, L, endOf(L, out))).then((ok) => ok && C.exit(a, out))));
  });
}

// ---- the scenes
async function street(run, ctx, p) {
  tidy(run, ["square", "knot", "knot2"]);
  const d = squareOn(run, ctx, p, { k: -1, crowd: "none", post: true });
  knotsOn(run, ctx, p, { crowd: "none" });
  await arrivals(run, ctx, d, [3]);
  await run.sleep(1500);
}
async function welcome(run, ctx, p) {
  tidy(run, ["square", "knot", "knot2"]);
  const d = squareOn(run, ctx, p, { k: 4, crowd: "wait", post: false });
  knotsOn(run, ctx, p, { crowd: "wait" });
  await arrivals(run, ctx, d, [1, 4]);
  await run.sleep(1500);
}
async function midnight(run, ctx, p) {
  tidy(run, ["square", "knot", "room"]);
  const seen = seenOn(run), crowd = seen.st.embraced ? "embrace" : "wait";
  const d = squareOn(run, ctx, p, { k: 4, crowd, post: false }), [knot] = knotsOn(run, ctx, p, { crowd }, 1);
  // the one small beat: a family still up, the clock just past twelve
  const rm = sprites().room, other = propLive(run.sn.room, true) ? {} : otherCard(run, [rm]);
  if (other) cardBox(run, "room", other.el, other.width, { w: rm.w, h: rm.h, draw: (box) => { box.el.innerHTML = glowIn(box)(80, box.data.w / 2, box.data.h / 2, { opacity: 0.5 }) + frameHtml(rm, 0, 0, 0); }, data: {} });
  if (!seen.st.embraced) run.later(3500, () => {
    diaryMark(seen, "embraced");
    for (const x of [d, knot]) if (x && !x.dead) fadeFrame(run, x, "embrace", 1200, "crowd");
  });
  await arrivals(run, ctx, d, [2, 7]);
  await run.sleep(1500);
}
// Two builders carry planks and poles to or from the stage, and it goes a
// step up (dk 1, key "up") or down (dk -1, "down") at each trip; a plank
// comes and goes with its bearer, off the card and back on. Halted by a
// scroll it stays as it stands, and the next pass goes on from there. Once
// it is up, they carry the rest past it.
async function builders(run, ctx, p, key, to, dk) {
  tidy(run, ["square", "knot", "knot2"]);
  const seen = seenOn(run), d = squareOn(run, ctx, p, { k: seen.st[key], crowd: "none", post: true }), done = () => seen.st[key] === to;
  knotsOn(run, ctx, p, { crowd: "none" });
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), s = spot(d), L = legAt(run, s, S.side0.h + 14), k = look.hurry ? LOOKS.HURRY : 1;
  const step = () => { if (d && !d.dead && !done()) { diaryMark(seen, key, seen.st[key] + dk); setDecor(d, "k", seen.st[key]); } };
  // with nobody at the stage: the same step, softly, and marked too where no
  // card carries a stage, so that the evening still ends
  const passing = () => { if (!done() && (!d || DECOR.state === "shown")) { diaryMark(seen, key, seen.st[key] + dk); fadeFrame(run, d, seen.st[key], 900, "k"); } };
  const past = dk > 0 && done();
  await castPass(run, { side: -1, legs: L ? [L] : null, speed: 46 * k, cycle: 520 / k, stand: STAND }, async (C) => {
    const A = [0, 6].map((c) => C.actor(walkerSprite(c), "worker", { dress: (el) => dress(run, el, look, c) }));
    const load = (a, i) => wearFrame(a.el, S.plank, -10, 14, "plank", i % 2);
    if (!L) {
      A.forEach(load);
      await Promise.all(A.map((a, i) => C.wait(i * 900).then((ok) => ok && (C.wait(4500).then((go) => go && passing()), C.stroll(a, -1, 9000)))));
      return;
    }
    const out = wayOut(L, 1), end = endOf(L, out), near = onLeg(L, s.x + 90);
    await Promise.all(A.map(async (a, i) => {
      await $(C.wait(i * 2200));
      if (past) {
        load(a, i);
        await $(C.drop(a, L, endOf(L, -out), out));
        await $(C.walk(a, L, end));
        return C.exit(a, out);
      }
      for (let trip = 0; trip < 2 && !done(); trip++) {
        let held = dk > 0 ? load(a, i + trip) : null;
        await $(C.drop(a, L, end, -out));
        await $(C.walk(a, L, onLeg(L, near + i * 30)));
        C.pose(a, STAND, -1);
        await $(C.wait(600));
        if (!done()) {
          if (held) { held.remove(); held = null; } else held = load(a, i + trip);
          step();
        }
        await $(C.wait(500));
        await $(C.walk(a, L, end));
        await $(C.exit(a, out));
        if (held) held.remove(); // out of sight
      }
    }));
  });
  await run.sleep(1500);
}
const setup = (run, ctx, p) => builders(run, ctx, p, "up", 3, 1);
// the stage comes down once; then the square is empty but for a passer-by
const takedown = (run, ctx, p) => (seenOn(run).st.down < 0 ? street(run, ctx, p) : builders(run, ctx, p, "down", -1, -1));

// The kitchen: the range on the left, the table on the right, on a narrow
// card a little in front of the range (tableX: in a box w px wide); data.door
// (the oven), data.trays (on the table: the right one first), data.range
// (drawn at all).
const KITCHEN_W = 158, TRAY_AT = [54, 6];
const tableX = (w) => Math.min(58, w - sprites().table.w);
function kitchenDraw(box) {
  const S = sprites(), D = box.data, h = D.h, t = S.table, tx = tableX(D.w);
  let html = "";
  if (D.range) html += frameHtml(S.range, D.door ? 1 : 0, 0, h - S.range.h, { attrs: `data-range="${D.door ? 1 : 0}"` });
  html += frameHtml(t, 0, tx, h - t.h, { attrs: "data-table" });
  for (let i = 0; i < D.trays; i++) html += frameHtml(S.tray, 0, tx + TRAY_AT[i], h - t.h - S.tray.h + 6, { attrs: "data-tray" });
  box.el.innerHTML = html;
}
function kitchenOn(run, data) {
  const W = places(run);
  return cardBox(run, "kitchen", W.home, W.homeW, { w: KITCHEN_W, h: 62, draw: kitchenDraw, data });
}
function steam(run, d, x) {
  const b = d && !d.dead && firstBox(d);
  if (b && DECOR.state === "shown") puff(run, b.x + x, b.y + b.h - 46, { n: 3, spread: 30, dy: -14, ms: 1500, colour: "#f4f1ea", parent: d.g });
}
// The morning: a woman takes a tray of small round breads out of the oven,
// carries it before her and sets it on the table; it steams. Two trays fill
// the table; the ones after that she carries on out.
async function bake(run, ctx, p) {
  tidy(run, ["kitchen"]);
  const seen = seenOn(run), n = seen.st.trays, d = kitchenOn(run, { range: true, door: false, trays: n });
  if (!(await run.settle(1500))) return;
  const S = sprites(), s = spot(d), L = legAt(run, s, S.side0.h + 14);
  let held = null;
  const put = () => { held.remove(); held = null; if (n < TRAY_AT.length) { diaryMark(seen, "trays", n + 1); setDecor(d, "trays", n + 1); } };
  // no room to walk on the card: the tray is there once she has passed by
  const passing = () => { if (n < TRAY_AT.length && (!d || DECOR.state === "shown")) { diaryMark(seen, "trays", n + 1); fadeFrame(run, d, n + 1, 900, "trays"); } };
  await castPass(run, { side: 1, legs: L ? [L] : null, speed: 46, cycle: 520, stand: STAND }, async (C) => {
    const a = C.actor(S.woman, "baker", { dress: (el) => indoor(run, el, ctx) });
    const carry = () => wearFrame(a.el, S.tray, 17, 12, "tray", 0); // before her, on her hand
    if (!L) { carry(); C.wait(4500).then((ok) => ok && passing()); return C.stroll(a, run.snSide, 9000); }
    const tx = tableX(s.w), out = wayOut(L, 1);
    await $(C.drop(a, L, endOf(L, 1), -1));
    await $(C.walk(a, L, onLeg(L, s.x + 58)));
    C.pose(a, STAND, -1);
    await $(C.wait(800));
    setDecor(d, "door", true);
    await $(C.wait(900));
    held = carry();
    await $(C.wait(1400));
    setDecor(d, "door", false);
    if (n < TRAY_AT.length) {
      await $(C.walk(a, L, onLeg(L, s.x + tx + TRAY_AT[n] - 5)));
      C.pose(a, STAND, 1);
      await $(C.wait(700));
      put();
      for (let i = 0; i < 4; i++) { steam(run, d, tx + TRAY_AT[n] + 8 + i * 7); await $(C.wait(1100)); }
    }
    await $(C.walk(a, L, endOf(L, out)));
    await $(C.exit(a, out));
    held = null;
  });
  // halted on the way: the oven shut, the tray where she was taking it
  if (held) put();
  if (d) setDecor(d, "door", false);
  await run.sleep(1800);
}
// The afternoon: the breads on the table, a grown-up beside it hands one to
// a child. On another card, with no one on it, the last ends of the oak go
// on the embers.
async function table(run, ctx, p) {
  tidy(run, ["kitchen", "hearth"]);
  const seen = seenOn(run), d = kitchenOn(run, { range: false, door: false, trays: TRAY_AT.length });
  const sp = sprites().hearth, size = { w: sp.w + 4, h: 40 }, other = propLive(run.sn.hearth, true) ? {} : otherCard(run, [size]);
  const oak = other && cardBox(run, "hearth", other.el, other.width, { ...size, data: { oak: seen.st.oak }, draw: (box) => {
    const D = box.data;
    box.el.innerHTML = steadyGlowHtml(56, D.w / 2, D.h - 10, { opacity: 0.8 }) + frameHtml(sp, D.oak ? 1 : 0, (D.w - sp.w) / 2, D.h - sp.h, { attrs: `data-oak="${D.oak ? 1 : 0}"` });
  } });
  if (!(await run.settle(1500))) return;
  const S = sprites(), s = spot(d), L = legAt(run, s, S.side0.h + 14);
  if (oak && !seen.st.oak) run.later(4000, () => { if (!oak.dead) { diaryMark(seen, "oak"); fadeFrame(run, oak, true, 1500, "oak"); } });
  await castPass(run, { side: 1, legs: L ? [L] : null, speed: 46, cycle: 520, stand: STAND }, async (C) => {
    const m = C.actor(S.man, "family", { dress: (el) => indoor(run, el, ctx) });
    const k = C.actor(S.homeKid, "family", { dress: (el) => indoor(run, el, ctx) });
    if (!L) { await C.stroll(m, run.snSide, 9000); return; }
    const left = endOf(L, -1), out = wayOut(L, -1), off = endOf(L, out), edge = s.x + tableX(s.w);
    const xk = onLeg(L, edge - 42), xm = onLeg(L, Math.max(edge - 10, xk + 30));
    await $(C.drop(m, L, left, 1));
    await $(C.walk(m, L, xm));
    C.pose(m, STAND, 1);
    await $(C.drop(k, L, left, 1));
    await $(C.walk(k, L, xk));
    C.pose(k, STAND, 1);
    await $(C.wait(700));
    const bun = wearFrame(m.el, S.bun, 15, 16, "bun", 0);
    await $(C.wait(1000));
    C.pose(m, STAND, -1);
    await $(C.wait(900));
    bun.remove();
    wearFrame(k.el, S.bun, 11, 14, "bun", 0);
    bob(run, k, [0, -4, 0, -4, 0], 800);
    await $(C.wait(2600));
    await Promise.all([C.walk(k, L, off).then((ok) => ok && C.exit(k, out)), C.wait(700).then((ok) => ok && C.walk(m, L, off)).then((ok) => ok && C.exit(m, out))]);
  });
  await run.sleep(1500);
}
const PLAY = { street, setup, welcome, midnight, bake, table, takedown };

// ---- one sequence
async function srpskaNovaGodina(run, ctx) {
  run.sn = run.sn || {};
  run.snSide = -(run.snSide || -1); // alternate the side arrivals come from
  const p = plan(ctx);
  if (!(await run.settle(1500))) return;
  await PLAY[p.scene](run, ctx, p);
}

defineSeason({
  id: "srpska-nova-godina-rs",
  name: "Srpska nova godina",
  since: "0.3.4",
  aka: ["Српска нова година", "Mali Božić", "Vasiljevdan"],
  cultures: ["serbia"],
  date: DATE.fixed(1, 14),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play: srpskaNovaGodina,
  art: ART,
  selftest: {
    part: "lead",
    weather: { condition: "clear-night", phase: "night" },
    actor: { name: "neighbour", select: '[data-sf-actor="neighbour"]' },
    decor: { name: "the square", id: "square", min: 1 },
  },
  internals: { ART, SN_PAL, SCENES, PEOPLE, LOOK, HUGS, STAGE, TRAY, BUN, KIDS, HOME_KID, HEARTH, STAND, SQUARE, KNOT, plan, skyOf, crowdLayout },
});
} // end of the show's own code
}

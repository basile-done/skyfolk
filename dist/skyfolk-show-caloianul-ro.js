// Skyfolk 0.3.5, show file "caloianul-ro": built from src/seasons/caloianul-ro.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "caloianul-ro";
export const helpers = ["route","tiles","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, actorNamed, arcFrames, blank, blankFirst, bob, boxesOf, byTop, cast, castPass, cycleTiles, defineSeason, dots, edgeLeg, edgeStrip, firstBox, flyby, fr, frameEl, frameHtml, glowHtml, grid, groupPass, imgHtml, keepChoice, keepClear, lazyArt, legDir, line, nod, onLeg, orthodoxEaster, out, puff, px, route, routeVia, setFrame, shown, snowTop, stamp, sway, trailing, wearFrame, windOf } = K;
{ // the show's own code
// caloianul-ro: Caloianul, the clay rain-doll (Muntenia and Dobrogea; the third Tuesday after Orthodox Easter to the Thursday; lead-up the Monday: three girls bring flowers and a lump of clay, the doll is shaped on a card and gets its red eggshell cap; Tuesday: they carry it on a board behind a reed banner and tuck it into a bed of green shoots under a blanket of flowers; Wednesday: the flowers wait, the girls look at the sky; Thursday: the doll drifts along the card tops on a board of flowers and a small cloud follows with the first fat drops; afterglow Friday and Saturday: the feast pie, flowers still drifting on the water; in real rain no umbrellas, arms up)
//
// A small story over six days, told only by the doll, the flowers, the
// banner and the water:
//   lead  (Mon)   a lump of clay on a patch of shoots on one card. The girls
//                 pass with flowers and more clay; then the lump is shaped,
//                 the red half-eggshell drops onto its head as a cap, and two
//                 or three flowers come up beside it.
//   day 0 (Tue)   an empty bed of shoots. Girl A leads with the reed banner,
//                 B carries the doll on its board, C the flower basket. They
//                 stop at the bed: B kneels and lays the doll in the shoots,
//                 flowers cover it like a flat blanket, A plants the reed at
//                 its head; flowers are strewn on other cards.
//   day 1 (Wed)   the blanket of flowers all day; the girls pass gathering for
//                 the pie and stop to look up at the sky; a dry cloud may
//                 pass (not yet); a flower on the bed nods.
//   day 2 (Thu)   water along the card tops of one row; the doll drifts on its
//                 board from card to card, dropping flowers on the water; the
//                 bed is empty (the doll has been lifted out). The girls walk
//                 alongside with the banner; a small cloud follows with fat
//                 drops that sit on the cards. At dawn the lifting-out is the
//                 first beat; at dusk the feast pie is already on a card.
//   after (Fri, Sat)  the feast pie (cut, then crumbs) and the board still
//                 drifting, with fewer flowers, then without the doll.
// Weather: real rain is the punchline: no umbrellas, arms up at the end of
// every leg, the flowers bloom, the water runs full with ripples and no
// drawn cloud. A storm: the shared umbrellas and hurry, the banner blown
// out, a fast board. Snow: caps, snow on heads, on the blanket and the
// handkerchief, arms up once (catching flakes). Fog: a glow at the planted
// reed and on the board. Dry heat: drooping flowers and yellowed shoots,
// a white head kerchief instead of sunglasses. A freeze: shawls, an iced
// stream, the board sliding slowly. Night: one girl with the soft glow.

// ---- art
const CAL_PAL = {
  ...PAL,
  C: "#c9924a", // clay
  c: "#9a6a30", // clay shade, board wood
  R: "#c2ad62", // reed, straw
  G: "#7fbf4f", // wheat shoots, leaves
  Y: "#d9c04a", // thirsty shoots
  U: "#2f6fb0", // deep water
  F: "#5b7fe0", // cornflower
  P: "#e6b24c", // pie top
  p: "#b9772a", // pie crust
  D: "#cfd6e0", // cloud light
  E: "#8f9aad", // cloud shade
  I: "#dff1ff", // ice rim
};
// The three girls share one drawing: X the skirt, Q its front panel (an apron
// stripe on C), Z the hem.
const GIRL_PAL = {
  A: { ...CAL_PAL, X: "#d63a33", Q: "#d63a33", Z: "#2e2a2a" },
  B: { ...CAL_PAL, X: "#2e2a2a", Q: "#2e2a2a", Z: "#d63a33" },
  C: { ...CAL_PAL, X: "#2d5ea8", Q: "#ffffff", Z: "#1f3f78" },
};

// A girl (14 × 20), facing right: a dark braid down her back with a red
// ribbon, a white blouse with red stitching, a wrap skirt to the ankle.
// Frames: 0–3 walk (the hem swings, the braid lags), 4 jump / arms up,
// 5 slip, 6 look up shading the eyes, 7 kneel.
const G_HEAD = [".....kkkk.....", "....kkkkkk....", "....kksssss...", "....kssskss...", "....kksssss...", ".....k.sss...."];
const G_BLOUSE = ["....kwwrrwww..", "....kwwwwwwww.", "...k.wwwwwwrw.", "...k.wwwwww.s."];
const G_BLOUSE_LAG = ["....kwwrrwww..", "....kwwwwwwww.", "..k..wwwwwwrw.", "..k..wwwwww.s."];
const G_SKIRT = ["...r.XXXXQX...", ".....XXXXQX...", "....XXXXXQXX..", "....XXXXXQXX..", "...XXXXXXQXXX.", "...XXXXXXQXXX."];
const G_SKIRT_LAG = fr(G_SKIRT, { 0: "..r..XXXXQX..." });
const HEM = { mid: "...ZZZZZZZZZZ.", right: "....ZZZZZZZZZZ", left: "..ZZZZZZZZZZ.." };
const G_LEGS = { stand: [".....ss..ss...", ".....ss..ss...", "....kkk..kkk.."], stride: ["....ss....ss..", "...ss......ss.", "..kkk......kkk"] };
const B14 = ".".repeat(14);
const GIRL = [
  [...G_HEAD, ...G_BLOUSE, ...G_SKIRT, HEM.mid, ...G_LEGS.stand],
  [...G_HEAD, ...G_BLOUSE, ...G_SKIRT, HEM.right, ...G_LEGS.stride],
  [...G_HEAD, ...G_BLOUSE_LAG, ...G_SKIRT_LAG, HEM.mid, ...G_LEGS.stand],
  [...G_HEAD, ...G_BLOUSE_LAG, ...G_SKIRT_LAG, HEM.left, ...G_LEGS.stride],
  [".s...kkkk...s.", ".w..kkkkkk..w.", ".w..kksssss.w.", ".w..kssskss.w.", ".ww.kksssssww.", "..ww.k.sssww..", "...wkwwrrww...", "....kwwwwww...", "...k.wwwwww...", "...k.wwwwww...", ...G_SKIRT, HEM.mid, "....ss...ss...", "...kkk...kkk..", B14],
  [...G_HEAD, "....kwwrrwww..", "swwwkwwwwwwwws", "...k.wwwwww...", "...k.wwwwww...", ...G_SKIRT, HEM.right, ".....ss...ss..", ".....ss....ss.", "....kkk....kkk"],
  [".....kkkk.....", "....kkkkkkss..", "....kksskss.w.", "....ksssssw.w.", "....kksssssw..", ".....k.sss.w..", "....kwwrrwww..", "....kwwwwwww..", "...k.wwwwww...", "...k.wwwwww...", ...G_SKIRT, HEM.mid, ...G_LEGS.stand],
  [B14, B14, B14, B14, B14, ...G_HEAD, "....kwwrrwww..", "....kwwwwwwww.", "...k.wwwwww.w.", "...r.wwwwww..s", "...XXXXXXQXX..", "..XXXXXXXQXXX.", "..XXXXXXXQXXXX", "..ZZZZZZZZZZZZ", ".kk..........."],
];
const FR = { stand: 0, joy: 4, slip: 5, look: 6, kneel: 7 };
// Overlays on the outlined grid (ring: false): a white head kerchief (the
// heat's look in place of sunglasses) and a brown shawl on the shoulders.
const over = (f, pts) => dots(blank(f[0].length + 2, f.length + 2), pts, 1, 1);
function kerchiefOf(frames) {
  return frames.map((f) => {
    const y0 = f.findIndex((r) => r.includes("kkkk")), pts = [];
    for (let y = y0; y >= 0 && y < y0 + 5; y++) for (let x = 0; x < f[y].length; x++) if (f[y][x] === "k" && (y < y0 + 3 || x <= 5)) pts.push([x, y, "n"]);
    return over(f, pts);
  });
}
function shawlOf(frames) {
  return frames.map((f) => {
    const y0 = f.findIndex((r) => r.includes("wwrrw")), pts = [];
    for (let y = y0; y >= 0 && y < y0 + 2; y++) for (let x = 0; x < f[y].length; x++) if (f[y][x] === "w" || f[y][x] === "r") pts.push([x, y, "b"]);
    return over(f, pts);
  });
}

// The reed banner (7 × 22): a reed with a leaf nub, a white handkerchief
// knotted at the tip, a red ribbon. Frames: 0 hanging, 1 swayed, 2 blown
// out, 3 snow on the knot and the leaf.
const REED = "...R...";
const BAN0 = ["...nn..", "...Rnnn", "...Rnnn", "...Rnnn", "...Rnn.", "...Rnn.", "...Rn..", "...Rr..", "...Rr..", "...R.r.", "..eR...", ...Array(11).fill(REED)];
const BANNER = [
  BAN0,
  fr(BAN0, { 1: "...Rnn.", 4: "...Rnnn", 5: "...R.nn", 6: "...R..n", 7: "...R.r.", 8: "...R.r.", 9: "...R..r" }),
  fr(BAN0, { 0: "...nnnn", 3: "...R.rr", 4: REED, 5: REED, 6: REED, 7: REED, 8: REED, 9: REED }),
  fr(BAN0, { 0: "..nnnn.", 10: "..nR..." }),
];
const BAN = { hang: 0, sway: 1, blown: 2, snow: 3 };

// The doll (11 × 6), lying on its back, head to the left: 0 a clay lump,
// 1 shaped (dot eyes, a small smile, stub arms at its sides, two stub legs),
// 2 with the red half-eggshell cap and a blue ribbon at the waist.
const DOLL = [
  ["...........", "...........", "....cCCc...", "...CCCCCC..", "..cCCCCCCc.", "...cccccc.."],
  ["...........", "..CCC......", ".CCCCC.c...", ".CkCkCCCCCC", ".CCaCCCCCcC", "..CCC..c..."],
  ["...........", ".dCCC......", "rrCCCC.c...", "rrkCkCuCCCC", ".dCaCCuCCcC", "..CCC..c..."],
];
// The cap alone (2 × 4), dropping onto the head in the lead-up.
const CAP = [".d", "rr", "rr", ".d"];
// The board (13 × 7) a girl carries: 0 a clay lump, 1 the doll, 2 with
// flowers, 3 empty (the doll laid in the bed).
const BOARD_BASE = [...blank(13, 5), "ccccccccccccc", ".ccccccccccc."];
const BOARD = [
  stamp(BOARD_BASE, DOLL[0], 1, -1),
  stamp(BOARD_BASE, DOLL[2], 1, -1),
  dots(stamp(BOARD_BASE, DOLL[2], 1, -1), [[0, 4, "r"], [12, 4, "y"], [12, 3, "F"], [11, 4, "e"], [0, 3, "e"]]),
  BOARD_BASE,
];
// A straw basket (7 × 6): 0 flowers, 1 a pie wedge.
const BASKET = [
  ["..lll..", ".l.r.l.", ".ryeFl.", "RRRRRRR", ".RlRlR.", "..RRR.."],
  ["..lll..", ".l...l.", ".lPPPl.", "RRpppRR", ".RlRlR.", "..RRR.."],
];
// A patch of shoots (18 × 3) under the doll in the lead-up.
const PATCH = ["..G...e..G...e.G..", ".eGe.GeG.eGe.Ge.G.", "aaaaaaaaaaaaaaaaaa"];

// The bed (30 × 22): the left 7 columns are left for the planted banner
// (drawn on its own, so its handkerchief can sway); the bed is on the
// lowest 9 rows. Frames: 0 shoots, 1 the doll in them, 2 three flowers on
// it, 3 the flower blanket (flat; the cap's tip shows), 4 in bloom (rain),
// 5 thirsty (dry heat), 6 under snow, 7 empty and flattened, two loose flowers.
const SHOOTS = ["......................", "......................", "......................", "..G....G.....G....G...", ".GG..G.G..G..G..G.GG..", ".Ge..GeG..GeGG..GeG.G.", "GeGe.GeGG.GeGe.GGeG.Ge", "eGeGGeGeGGeGeGGeGeGeGe", "aaaaaaaaaaaaaaaaaaaaaa"];
const FLAT = fr(SHOOTS, { 3: "......................", 4: "......................", 5: "......................", 6: ".Ge..eG..Ge...eG..Ge.." });
const BED_EMPTY = stamp(blank(30, 22), SHOOTS, 8, 13);
const BLOOMS = ["r", "e", "y", "F", "e", "G"];
function blanket(base, dy, dull) {
  const pts = [];
  for (let y = 15; y < 20; y++) for (let x = 12; x < 28; x++) pts.push([x, y + dy, dull && (x + y) % 3 === 0 ? "Y" : BLOOMS[(x * 7 + y * 3) % 6]]);
  return dots(base, [...pts, [11, 16 + dy, "r"], [11, 17 + dy, "d"]]);
}
const BED_IN = stamp(stamp(BED_EMPTY, DOLL[2], 14, 13), SHOOTS.slice(6), 8, 19);
const BED_COVER = blanket(BED_EMPTY, 0, false);
const BED = [
  BED_EMPTY,
  BED_IN,
  dots(BED_IN, [[17, 15, "r"], [17, 16, "r"], [20, 15, "y"], [21, 15, "y"], [23, 15, "F"], [23, 16, "F"]]),
  BED_COVER,
  dots(BED_COVER, [[13, 14, "r"], [14, 14, "r"], [17, 14, "y"], [20, 14, "F"], [21, 14, "F"], [25, 14, "y"], [26, 14, "r"], [15, 13, "e"], [15, 12, "r"], [24, 13, "e"], [24, 12, "y"]]),
  blanket(BED_EMPTY.map((r) => r.replace(/[Ge]/g, "Y")), 1, true),
  dots(BED_COVER, Array.from({ length: 16 }, (_, i) => [12 + i, 14, "n"])),
  dots(stamp(blank(30, 22), FLAT, 8, 13), [[15, 18, "r"], [16, 18, "r"], [24, 18, "F"], [25, 18, "F"]]),
];
const BED_EMPTIED = 7;

// The water: tiles of 16 × 5 (full: 16 × 6), two frames a look, the crest
// moving 4 px between them; the iced look stands still.
const shift4 = (rows) => rows.map((r) => r.slice(-4) + r.slice(0, -4));
const WATER = ["gn......gn......", "uugnuuuuuugnuuuu", "uuuuuuUuuuuuuuUu", "UUUUUUUUUUUUUUUU", "UUUUUUUUUUUUUUUU"];
const WATER_FULL = ["gn......gn......", "uugnuuuuuugnuuuu", "uuuugnuuuuuuugnu", "uuuuuuUuuuuuuuUu", "UUUUUUUUUUUUUUUU", "UUUUUUUUUUUUUUUU"];
const WATER_ICE = ["IIIIIIIIIIIIIIII", "ugnuuuuuuugnuuuu", "uuuuuuUuuuuuuuUu", "UUUUUUUUUUUUUUUU", "UUUUUUUUUUUUUUUU"];
const STREAM = { normal: [WATER, shift4(WATER)], full: [WATER_FULL, shift4(WATER_FULL)], iced: [WATER_ICE, WATER_ICE] };

// The board afloat (15 × 9), from the side, a water line under it: 0 and 1
// the doll with its cap among four flowers, a ribbon trailing (bobbing one
// pixel); 2 two flowers left; 3 no doll, one flower and the ribbon.
function raft(dy, doll, flowers) {
  let g = blank(15, 9);
  if (doll) g = stamp(g, DOLL[2], 2, dy);
  g = dots(g, [...Array.from({ length: 13 }, (_, i) => [1 + i, 6 + dy, "c"]), [0, 6 + dy, "u"], [0, 7, "u"]]);
  g = dots(g, [[1, 5 + dy, "r"], [13, 5 + dy, "y"], [13, 4 + dy, "F"], [12, 5 + dy, "e"]].slice(0, flowers));
  return dots(g, Array.from({ length: 15 }, (_, i) => [i, 8, "g"]));
}
const RAFT = [raft(1, true, 4), raft(0, true, 4), raft(1, true, 2), raft(1, false, 1)];
const RIPPLE = [["..ggg..", ".g...g.", "......."], [".ggggg.", "g.....g", "......."]];

// Small things: flowers (poppy, yellow, cornflower, a basil sprig), the pie
// on its low table (whole and steaming, cut, crumbs, whole without steam: the
// heat), a cloud, a fat drop, a dew sparkle.
const FLOWER = [
  ["..r..", ".rkr.", "..r..", "..e..", ".ee.."],
  ["..y..", ".yby.", "..y..", "..e..", "..ee."],
  ["..F..", ".FuF.", "..F..", "..e..", ".ee.."],
  ["..e..", "e.e.e", ".eGe.", "e.e.e", "..e.."],
];
const TABLE = [".bbbbbbbbbbbbb.", "..b....b....b..", "..b....b....b..", "..b....b....b.."];
const NO_STEAM = ["...............", "...............", "..............."];
const PIE = [
  [".....n..n......", "......n..n.....", "...............", "....ppppppp....", "...pPPPPPPPp...", "..pPPPPPPPPPp..", ...TABLE],
  [...NO_STEAM, "....ppppp......", "...pPPPPPp.....", "..pPPPPPPPPPp..", ...TABLE],
  [...NO_STEAM, "...............", "...............", "...p..P...p.P..", ...TABLE],
  [...NO_STEAM, "....ppppppp....", "...pPPPPPPPp...", "..pPPPPPPPPPp..", ...TABLE],
];
const PIE_STEAM = 0, PIE_CUT = 1, PIE_CRUMBS = 2, PIE_WHOLE = 3;
// The pie's frame after `cur` when a sequence asks for `want`: it is only
// ever eaten further (whole or steaming, then cut, then crumbs).
const PIE_RANK = [0, 1, 2, 0], pieNext = (cur, want) => (PIE_RANK[want] > PIE_RANK[cur] ? want : cur);
// A friendly round cloud (34 × 14), no face: puffs of light with a grey belly.
function cloud(sh) {
  const puffs = [[7, 9, 5], [14 + sh, 6, 6], [22 - sh, 5, 6], [28, 9, 5], [18, 9, 5]];
  return Array.from({ length: 14 }, (_, y) => Array.from({ length: 34 }, (_, x) => (puffs.some(([cx, cy, r]) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r) ? (y >= 10 ? "E" : "D") : ".")).join(""));
}
const CLOUD = [cloud(0), cloud(1)];
const DROP = ["..v..", ".vvv.", "vvnvv", "vnvvv", "vvvvu", ".uuu."];
const SPARKLE = [".n.", "nvn", ".n."];

const ART = {
  girlA: { frames: GIRL, pal: GIRL_PAL.A },
  girlB: { frames: GIRL, pal: GIRL_PAL.B },
  girlC: { frames: GIRL, pal: GIRL_PAL.C },
  girlSnow: { frames: snowTop(GIRL, { rel: true, maxRow: 2 }), ring: false, pal: CAL_PAL },
  girlKerchief: { frames: kerchiefOf(GIRL), ring: false, pal: CAL_PAL },
  girlShawl: { frames: shawlOf(GIRL), ring: false, pal: CAL_PAL },
  banner: { frames: BANNER, pal: CAL_PAL },
  board: { frames: BOARD, pal: CAL_PAL },
  basket: { frames: BASKET, pal: CAL_PAL },
  doll: { frames: DOLL, pal: CAL_PAL },
  cap: { frames: [CAP], ring: false, pal: CAL_PAL },
  patch: { frames: [PATCH], pal: CAL_PAL },
  bed: { frames: BED, pal: CAL_PAL },
  streamNormal: { frames: STREAM.normal, ring: false, pal: CAL_PAL },
  streamFull: { frames: STREAM.full, ring: false, pal: CAL_PAL },
  streamIced: { frames: STREAM.iced, ring: false, pal: CAL_PAL },
  raft: { frames: RAFT, pal: CAL_PAL },
  ripple: { frames: RIPPLE, ring: false, pal: CAL_PAL },
  flower: { frames: FLOWER, pal: CAL_PAL },
  pie: { frames: PIE, pal: CAL_PAL },
  cloud: { frames: CLOUD, pal: CAL_PAL },
  cloudSmall: { frames: CLOUD, scale: 1, pal: CAL_PAL },
  drop: { frames: [DROP], pal: CAL_PAL },
  sparkle: { frames: [SPARKLE], ring: false, pal: CAL_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const DRY = ["clear", "partly", "cloudy"];
// The shared looks, but no umbrella in rain: rain is what they asked for
// (the storm keeps its umbrellas).
const lookOf = (ctx) => (ctx.family === "rain" ? { ...LOOKS.of(ctx), acc: null } : LOOKS.of(ctx));
// The flower blanket's look: in bloom in rain, snowy, thirsty in dry heat.
function bedFrame(ctx) {
  if (ctx.family === "rain") return 4;
  if (ctx.family === "snow") return 6;
  if (DRY.includes(ctx.family) && (ctx.band === "warm" || ctx.band === "hot")) return 5;
  return 3;
}
// The water's look: full in rain and storms, iced in a dry freeze, else normal.
function streamLook(ctx) {
  if (ctx.family === "rain" || ctx.family === "storm") return "full";
  if (ctx.band === "freezing" && ctx.family !== "snow") return "iced";
  return "normal";
}
// The banner's frame: snow on it, blown out in wind, storms and exceptional
// weather, else hanging (swaying in a breeze when planted).
function bannerFrame(ctx) {
  if (ctx.family === "snow") return BAN.snow;
  if (windOf(ctx) >= 2 || ctx.family === "exceptional") return BAN.blown;
  return BAN.hang;
}
const bannerSways = (ctx) => bannerFrame(ctx) === BAN.hang && windOf(ctx) === 1;
// How long the board takes over one card (ms): faster in rain and storms,
// half speed on ice.
function raftMs(ctx, base) {
  if (ctx.family === "storm") return 3000;
  if (ctx.family === "rain") return Math.round(base / 1.3);
  return streamLook(ctx) === "iced" ? base * 2 : base;
}
// The girls of a pass, leader first: [{ girl, carry, f }]. s: r2 (the size
// of the cast), r3 (who walks second and third), fresh (the first sequence of
// a window: the doll is still being made or laid), bare (no decorations to
// be seen: what they carry tells the day).
function castOf(ctx, s = {}) {
  const fresh = s.fresh !== false || !!s.bare, i = ctx.dayIndex || 0, r2 = s.r2 != null ? s.r2 : 0.3, r3 = s.r3 != null ? s.r3 : 0.3;
  const ban = { girl: "A", carry: "banner", f: bannerFrame(ctx) };
  const g = (girl, carry = null, f = 0) => ({ girl, carry, f });
  let list;
  if (ctx.part === "lead") list = [g("C", "basket", 0), g("B", "board", 0), g("A")];
  else if (ctx.part === "day" && i === 0) list = fresh ? [ban, g("B", "board", 2), g("C", "basket", 0)] : [g("A"), g("C", "basket", 0), g("B")];
  else if (ctx.part === "day" && i === 1) list = [g("C", "basket", 1), g("B"), g("A")];
  else if (ctx.part === "day") list = [ban, g("B"), g("C")];
  else if (i === 0) list = [g("B"), g("C", "basket", 1)];
  else list = [g(r3 < 1 / 3 ? "A" : r3 < 2 / 3 ? "B" : "C")];
  if (list.length === 3 && r3 >= 0.5) list = [list[0], list[2], list[1]];
  let n = ctx.phase === "night" ? 1 : ["storm", "fog", "exceptional"].includes(ctx.family) ? 2 : r2 < 0.6 ? 3 : 2;
  return list.slice(0, Math.max(1, Math.min(n, list.length)));
}
// One sequence: what it shows. s: r (a chance), r2, r3, fresh, bare →
// {
//   look, cast, pause ({ frame, ms } on one long leg: the look-up), joy
//   ("every" leg end, the "first" one, the "leader" once, or null), shawl,
//   making, bed ({ from, to, banner, at3 (step to `to` after 3 s) }),
//   flowers (strewn cards; flowersAt: ms or 0 from the start), nod,
//   stream (look, cards), raft ({ frame, bob, ms, loose (ms between
//   loose flowers), glow }), ripples, pie (a frame or null), crumbs (ms or
//   0), cloud ({ drops, ms, passes, small, low, at }), dew, bannerGlow, petals
// }
function plan(ctx, s = {}) {
  if (!s || typeof s !== "object") s = {};
  const r = s.r != null ? s.r : 0.3, fam = ctx.family, part = ctx.part, i = ctx.dayIndex || 0, fresh = s.fresh !== false;
  const night = ctx.phase === "night", dry = DRY.includes(fam), wet = fam === "rain";
  const bf = bedFrame(ctx), warm = ctx.band === "warm" || ctx.band === "hot";
  const p = {
    look: lookOf(ctx), cast: castOf(ctx, s), pause: null, joy: null, shawl: ctx.band === "freezing" || ctx.band === "cold",
    making: false, bed: null, flowers: 0, flowersAt: 0, nod: false, stream: null, raft: null, ripples: false,
    pie: null, crumbs: 0, cloud: null, dew: ctx.phase === "dawn" && !wet && fam !== "storm", bannerGlow: fam === "fog", petals: fam === "exceptional",
  };
  const calm = fam !== "storm" && fam !== "exceptional";
  if (calm && (warm || fam === "cloudy" || (part === "day" && i === 1) || (part === "after" && i === 1))) p.pause = { frame: FR.look, ms: 1200 };
  p.joy = wet ? "every" : fam === "snow" ? "first" : part === "day" && i === 2 && calm ? "leader" : null;
  const strewn = Math.min(5, 2 + Math.floor(r * 3) + (ctx.band === "mild" ? 1 : 0));
  // the cloud with its drops (day 2 and after, dry weather, by night too)
  const rainCloud = dry ? { drops: true, ms: 7000, passes: 1, small: false, low: false, at: 11000 } : null;
  if (part === "lead") {
    p.making = true;
  } else if (part === "day" && i === 0) {
    p.bed = fresh ? { from: 0, to: bf, banner: false, at3: false } : { from: bf, to: bf, banner: true, at3: false };
    p.flowers = strewn;
    p.flowersAt = fresh ? 14000 : 0;
  } else if (part === "day" && i === 1) {
    p.bed = { from: bf, to: bf, banner: true, at3: false };
    p.flowers = strewn;
    p.nod = true;
    if (!night && (fam === "partly" || (fam === "clear" && r < 0.5))) p.cloud = { drops: false, ms: 6000, passes: 1, small: true, low: false, at: 9000 };
  } else if (part === "day") {
    const dawn = ctx.phase === "dawn" && fresh;
    p.bed = { from: dawn ? bf : BED_EMPTIED, to: BED_EMPTIED, banner: dawn, at3: dawn };
    p.stream = { look: streamLook(ctx), cards: 3 };
    p.raft = { frame: 0, bob: streamLook(ctx) !== "iced", ms: raftMs(ctx, 5000), loose: 2000, glow: night || fam === "fog", fly: 2 };
    if (ctx.phase === "dusk") p.pie = ctx.band === "hot" ? PIE_WHOLE : PIE_STEAM;
    if (rainCloud) p.cloud = { ...rainCloud, passes: fam === "partly" ? 2 : 1 };
  } else if (i === 0) {
    p.stream = { look: streamLook(ctx), cards: 3 };
    p.raft = { frame: 2, bob: false, ms: raftMs(ctx, 7000), loose: 0, glow: night || fam === "fog", fly: 1 };
    p.pie = ctx.phase === "dusk" ? PIE_CRUMBS : PIE_CUT;
    if (p.pie === PIE_CUT && r < 0.4) p.crumbs = 10000;
    p.cloud = rainCloud;
  } else {
    p.stream = { look: streamLook(ctx), cards: r < 0.5 ? 1 : 2 };
    p.raft = { frame: 3, bob: false, ms: raftMs(ctx, 7000), loose: 3000, glow: night || fam === "fog", fly: 0 };
    if (r < 0.5) p.pie = PIE_CRUMBS;
    if (rainCloud) p.cloud = { ...rainCloud, ms: 9000, low: true };
  }
  p.ripples = !!p.stream && p.stream.look === "full" && wet;
  return p;
}

// ---- decorations
const MAKE_W = 72, MAKE_H = 24, FLOWER_AT = [4, 54, 12];
// The cards another decoration of this window holds.
function taken(st, own) {
  const s = new Set();
  for (const d of [st.stream, st.making, st.bed, st.pie, st.flowers]) if (d && d !== own && !d.dead) for (const el of d.data.cards) s.add(el);
  return s;
}
const oneCard = (st, minW) => (cards, d) => keepChoice(cards, d.data.cards, 1, (c) => c.width >= minW && !taken(st, d).has(c.el));
// The making: the doll on a patch of shoots (data.f), flowers beside it.
function makingDecor(run, st, S, ctx, P, done) {
  return run.decorate({
    id: "making", zone: "centre-top", at: 0.3 + Math.random() * 0.4, w: MAKE_W, h: MAKE_H, inset: 8, sink: 2,
    data: { cards: new Set(), f: done ? 2 : 0, n: done ? 3 : 0, order: [0, 2, 1].sort(() => Math.random() - 0.5) },
    pick: (cards, d) => {
      const kept = cards.filter((c) => d.data.cards.has(c.el));
      if (kept.length) return kept.slice(0, 1);
      const best = blankFirst(cards.filter((c) => c.width >= MAKE_W + 20 && !taken(st, d).has(c.el)).sort((a, b) => b.width - a.width || a.top - b.top), d)[0];
      if (best) d.data.cards.add(best.el);
      return best ? [best] : [];
    },
    draw: (box) => {
      const dt = box.data;
      box.el.innerHTML = imgHtml(S.patch, (MAKE_W - S.patch.w) / 2, MAKE_H - S.patch.h)
        + frameHtml(S.doll, dt.f, 23, MAKE_H - S.patch.h - S.doll.h + 6, { cls: "dl" })
        + dt.order.slice(0, dt.n).map((f, k) => frameHtml(S.flower, f, FLOWER_AT[k], MAKE_H - S.flower.h - 2, { cls: "fw", foot: true })).join("");
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
}
// The bed: the shoots and flowers (data.f), the planted banner (data.banner).
function bedDecor(run, st, S, ctx, P) {
  return run.decorate({
    id: "bed", zone: "centre-top", at: 0.35 + Math.random() * 0.3, w: S.bed.w, h: S.bed.h, inset: 8, sink: 2,
    data: { cards: new Set(), f: P.bed.from, banner: P.bed.banner },
    pick: oneCard(st, S.bed.w + 30),
    draw: (box) => {
      const dt = box.data, c = box.ctx || ctx, bf = bannerFrame(c);
      box.el.innerHTML = (dt.banner && c.family === "fog" ? glowHtml(50, 9, 26) : "")
        + frameHtml(S.bed, dt.f, 0, 0, { cls: "bd" })
        + (dt.banner ? frameHtml(S.banner, bf, 0, 0, { cls: "bn" }) : "")
        + (c.phase === "dawn" && !P.stream && P.dew ? sparkles(S, [[30, 30], [44, 34], [54, 31]]) : "");
      if (dt.banner && bannerSways(c)) cycleTiles(box.el.querySelector(".bn"), S.banner, 0, 2, 3200);
      twinkle(box);
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
}
// Dew at dawn: three slow pale sparkles (opacity only).
const sparkles = (S, at) => at.map(([x, y]) => imgHtml(S.sparkle, x, y, { cls: "dw", style: "opacity:0" })).join("");
function twinkle(box) {
  [...box.el.querySelectorAll(".dw")].forEach((el, k) => el.animate([{ opacity: 0 }, { opacity: 0.8 }, { opacity: 0 }], { duration: 2000, delay: k * 700, iterations: Infinity, easing: "ease-in-out" }));
}
// The water along the card tops of one row (the row with the most cards,
// left to right, up to `max`).
function streamDecor(run, S, ctx, P) {
  const max = P.stream.cards;
  return edgeStrip(run, "stream", {
    h: S.raft.h + 2, inset: 8, sink: 3, data: { cards: new Set() },
    pick: (cards, d) => {
      const kept = cards.filter((c) => d.data.cards.has(c.el));
      if (kept.length) return kept.sort((a, b) => a.left - b.left);
      const rows = [];
      for (const c of byTop(cards, (q) => q.width >= 110)) { const row = rows.find((w) => Math.abs(w[0].top - c.top) <= 8); if (row) row.push(c); else rows.push([c]); }
      const row = rows.sort((a, b) => b.length - a.length || a[0].top - b[0].top)[0] || [];
      const list = row.sort((a, b) => a.left - b.left).slice(0, max);
      list.forEach((c) => d.data.cards.add(c.el));
      return list;
    },
    sprite: (box) => { const l = streamLook(box.ctx || ctx); return l === "full" ? S.streamFull : l === "iced" ? S.streamIced : S.streamNormal; },
    frames: (box) => (streamLook(box.ctx || ctx) === "iced" ? 0 : [0, 2]),
    ms: streamLook(ctx) === "full" ? 800 : 1200,
    drawn: (box) => {
      if ((box.ctx || ctx).phase !== "dawn" || P.dew === false) return;
      box.el.insertAdjacentHTML("beforeend", sparkles(S, [0.2, 0.5, 0.8].map((u) => [Math.round(u * (box.w - 6)), box.h - 12])));
      twinkle(box);
    },
  });
}
// One thing standing on a card of its own (the pie).
function standing(run, st, S, id, sp, f) {
  return run.decorate({
    id, zone: "centre-top", at: 0.6, w: sp.w, h: sp.h, inset: 8, sink: 2,
    data: { cards: new Set(), f },
    pick: oneCard(st, sp.w + 30),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0); },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
}
// Flowers strewn on other cards, one each, at a place of their own.
function flowersDecor(run, st, S, n, grow) {
  const sp = S.flower;
  return run.decorate({
    id: "flowers", zone: "top", h: sp.h, inset: 12, sink: 2,
    data: { cards: new Set(), at: new Map() },
    pick: (cards, d) => keepChoice(cards, d.data.cards, n, (c) => c.width >= 80 && !taken(st, d).has(c.el)),
    draw: (box) => {
      const at = box.data.at;
      if (!at.has(box.card.el)) at.set(box.card.el, [Math.random(), Math.floor(Math.random() * 4)]);
      const [u, f] = at.get(box.card.el);
      box.el.innerHTML = frameHtml(sp, f, Math.round(u * Math.max(0, box.w - sp.w)), 0, { foot: true });
    },
    grow: (box) => box.el.firstChild.animate([{ transform: "scale(0)" }, { transform: "scale(1)" }],
      { duration: 600, delay: grow ? box.i * 400 : 0, easing: "cubic-bezier(.3,1.5,.6,1)", fill: "backwards" }),
  });
}
// Step a decoration's picture (class cls) to frame f with a short cross-fade.
function stepTo(run, d, sp, cls, f, ms = 500) {
  const b = firstBox(d), base = b && b.el.querySelector(`.${cls}`);
  if (!base) return null;
  const nx = frameEl(sp, f, parseFloat(base.style.left), parseFloat(base.style.top));
  base.after(nx);
  run.fx(nx, [{ opacity: 0 }, { opacity: 1 }], { duration: ms, fill: "forwards" }).finished.then(() => { setFrame(base, sp, f); nx.remove(); }, () => nx.remove());
  return b;
}
// A puff of colour from a decoration's picture (viewport px).
function puffAt(run, d, dx, dy, colour, n = 6) {
  const b = firstBox(d);
  if (b && !d.dead) puff(run, b.x + dx, b.y + dy, { n, spread: 22, colour, parent: d.g });
}

// ---- the board on the water
// The board drifts along the stream's boxes left to right (fading in and
// out at each end), dropping a flower now and then; after a redraw (a
// scroll) it starts again from the first box. → false once the window ended.
async function drift(run, st, S, P) {
  const sp = S.raft, R = P.raft;
  for (let tries = 0; tries < 4; tries++) {
    const d = st.stream;
    if (!d || d.dead || run.dead) return false;
    let boxes = boxesOf(d).sort((a, b) => a.x - b.x);
    if (!boxes.length) { if (!(await run.sleep(600))) return false; continue; }
    if (boxes.length === 1 && R.frame < 2) boxes = [boxes[0], boxes[0]]; // one card: it crosses, then comes again
    let lost = false;
    for (const b of boxes) {
      if (!b.el.isConnected) { lost = true; break; }
      const el = frameEl(sp, R.frame, 0, b.h - sp.h - 1, { cls: "rf" });
      b.el.appendChild(el);
      if (R.glow) run.glow(el, 40, sp.w / 2, sp.h / 2);
      if (R.bob) run.loop(el.querySelector("img"), sp.w, 1400, 2);
      const travel = Math.max(1, b.w - sp.w), f = Math.min(0.3, 12 / travel), tx = (u) => `translateX(${Math.round(travel * u)}px)`;
      const t0 = performance.now(), moving = run.move(el, [{ transform: tx(0), opacity: 0 }, { transform: tx(f), opacity: 1, offset: f }, { transform: tx(1 - f), opacity: 1, offset: 1 - f }, { transform: tx(1), opacity: 0 }], R.ms);
      let done = false;
      moving.then(() => { done = true; });
      while (!done && R.loose) {
        if (!(await run.sleep(R.loose)) || done || !el.isConnected) break;
        const fl = frameEl(S.flower, Math.floor(Math.random() * 4), Math.round((travel * (performance.now() - t0)) / R.ms), b.h - S.flower.h - 4);
        b.el.insertBefore(fl, el);
        run.fx(fl, [{ transform: "translateX(0)", opacity: 1 }, { transform: "translateX(8px)", opacity: 0 }], { duration: 3000, fill: "forwards" }).finished.then(() => fl.remove(), () => fl.remove());
      }
      while (!done && el.isConnected && (await run.sleep(250)));
      const gone = !el.isConnected, ok = !gone && (await moving);
      el.remove();
      if (run.dead) return false;
      if (!ok || gone) { lost = true; break; }
    }
    if (!lost) return true;
    if (!(await run.sleep(400))) return false;
  }
  return true;
}
// Rain on the water: a ripple opening somewhere on it every second.
function ripples(run, st, S, until) {
  const tick = () => {
    if (run.dead || performance.now() > until) return;
    const bs = boxesOf(st.stream);
    if (bs.length && DECOR.state === "shown") {
      const b = bs[Math.floor(Math.random() * bs.length)], el = frameEl(S.ripple, Math.random() < 0.5 ? 0 : 1, Math.round(Math.random() * (b.w - S.ripple.w)), b.h - 9);
      b.el.appendChild(el);
      run.fx(el, [{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1)", offset: 0.4 }, { opacity: 0, transform: "scale(1)" }], { duration: 900, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
    }
    run.later(1000, tick);
  };
  run.later(500, tick);
}
// Hard wind (exceptional weather): petals off the bed and the water every 3 s.
function petals(run, st, until) {
  const tick = () => {
    if (run.dead || performance.now() > until) return;
    if (DECOR.state === "shown") {
      puffAt(run, st.bed, 44, 32, "#d63a33", 3);
      const b = firstBox(st.stream);
      if (b) puff(run, b.x + b.w * Math.random(), b.y + b.h - 10, { n: 3, spread: 14, colour: "#f2c443", dx: 18, parent: st.stream.g });
    }
    run.later(3000, tick);
  };
  run.later(1200, tick);
}

// ---- the girls
const GAP = 24; // px between girls in the line
// A jump from leg A's end to leg B's start that passes in front of a card
// (a drop from a leg cut short mid-card onto the card under it, a hop over
// the water's row): on its way the girl would be seen standing inside that
// card, her feet more than `sink` px under its top. The arc tested is the one
// groupPass draws (src/helpers/route.js: arcFrames with lift 30 + 0.15 × the
// gap, 4u(1 − u) × lift above the straight line), so a hop up onto a
// neighbouring card that clears its top is not counted. A card ending above
// both ends (the hop over the gap between two tiles under a wide card) is
// the arc's top brushing its bottom edge mid-hop, by design: not counted.
const HOP_LIFT = 30, HOP_LIFT_K = 0.15;
function throughCard(A, B, cards, sink = 10) {
  const lift = HOP_LIFT + HOP_LIFT_K * Math.abs(B.x0 - A.x1), hi = Math.min(A.y, B.y);
  for (let k = 1; k < 12; k++) {
    const u = k / 12, x = A.x1 + (B.x0 - A.x1) * u, y = A.y + (B.y - A.y) * u - lift * 4 * u * (1 - u);
    if (cards.some((c) => x > c.l && x < c.r && y > c.top + sink && y < c.top + c.height && c.top + c.height > hi)) return true;
  }
  return false;
}
// The core's longest leg (route() in src/core/40-cards.js, its maxWalk: the
// same formula, which the core does not export), so a pass stays ~10 s.
const maxWalk = (vw = innerWidth) => Math.max(110, Math.min(160, vw * 0.16));
// The legs of a route up to its first jump through a card (at least one);
// a route cut there walks its last leg on towards its card's end (no longer
// than the core's maxWalk) before the girls jump off.
function cleanLegs(legs, cards, pad = 26, vw = innerWidth) {
  if (!legs) return legs;
  let n = 1;
  while (n < legs.length && !throughCard(legs[n - 1], legs[n], cards)) n++;
  if (n === legs.length) return legs;
  const out = legs.slice(0, n), L = out[n - 1], d = legDir(L), most = maxWalk(vw);
  if (L.c) out[n - 1] = { ...L, x1: d > 0 ? Math.max(L.x1, Math.min(L.c.r - pad, L.x0 + most)) : Math.min(L.x1, Math.max(L.c.l + pad, L.x0 - most)) };
  return out;
}
// The girls' route over `cards` (by the bed's card when want has it): the
// best of a few, by the legs on the bed's card and then the legs before a
// jump through a card, cut there.
function girlsRoute(run, cards, side, want) {
  const all = DECOR.forDecor(run.owner);
  const score = (legs) => { const ok = cleanLegs(legs, all); return (want ? 100 * ok.filter((g) => want.has(g.c.el)).length : 0) + 10 * ok.length + (ok.length === legs.length ? 5 : 0); };
  return cleanLegs(routeVia(run, { cards, side, want: want || undefined, score, tries: 8, enough: Infinity }), all);
}
// data-sf-actor of the girls (the self-test looks for them)
const GIRL_ACTOR = { name: "girl" };
// Dress a girl: what she carries, the shawl, the shared looks (the leader breathes in a frost).
function dressGirl(run, S, P, m, lead) {
  return (el) => {
    if (m.carry === "banner") wearFrame(el, S.banner, P.look.acc === "umbrella" ? -12 : 14, P.look.acc === "umbrella" ? -10 : -16, "banner", m.f);
    else if (m.carry === "board") wearFrame(el, S.board, 14, 14, "board", m.f);
    else if (m.carry === "basket") wearFrame(el, S.basket, 18, 20, "basket", m.f);
    if (P.shawl) run.wear(el, S.girlShawl, null, null, "shawl");
    LOOKS.dress(run, el, P.look, { umbrella: [6, -14], strips: { snow: S.girlSnow, shades: S.girlKerchief }, glow: 70, mouth: lead ? [6, 12] : null });
  };
}
// One pass of the girls in a line over the card tops (groupPass): each walks
// the same route a little after the one before; a look-up pause on one long
// leg and the arms-up joy at leg ends stop each of them at her own place in
// the line, so the line keeps its shape. They keep off the water's cards
// while two others remain, and their route ends before a jump that would
// pass in front of a card (girlsRoute). On the Tuesday (tuck) the route goes by the bed
// and the doll is laid there (tuck(k): the bed's steps). Without cards they
// stroll along the bottom edge. A scroll, resize or dialog hops them all
// out. → true if it played to the end.
function girlsPass(run, st, S, ctx, P, side, tuck, rnd = Math.random) {
  const look = P.look, k = look.hurry ? LOOKS.HURRY : 1, speed = 64 * k, cycle = 480 / k;
  const room = S.girlA.h + (P.cast.some((m) => m.carry === "banner") ? 16 : 0) + (look.acc === "umbrella" ? 16 : 0);
  let cards = DECOR.forPass(run.owner).filter((c) => c.room >= room);
  const water = st.stream && !st.stream.dead ? st.stream.data.cards : new Set(), dry = cards.filter((c) => !water.has(c.el));
  if (dry.length >= 2) cards = dry;
  const bed = tuck && firstBox(st.bed), want = bed ? new Set([bed.card.el]) : null;
  const legs0 = girlsRoute(run, cards, side, want);
  return castPass(run, { side, cards, legs: legs0, speed, cycle, halt: (C) => C.actors.forEach((a) => C.pose(a, FR.joy)) }, async (C, legs) => {
    const list = P.cast.map((m, i) => ({ i, m, a: C.actor(S[`girl${m.girl}`], GIRL_ACTOR.name, { dress: dressGirl(run, S, P, m, i === 0) }) }));
    const route = legs && legs.slice(0, 4), long = route ? route.map((g, j) => (Math.abs(g.x1 - g.x0) >= 120 ? j : -1)).filter((j) => j >= 0) : [];
    const edge = route ? null : edgeLeg(side, Math.ceil(S.girlA.w / 2));
    const pick = (l) => (l.length ? l[Math.floor(rnd() * l.length)] : -1);
    const pauseLeg = route && P.pause ? pick(long) : -1;
    const slipLeg = route && look.slip ? pick(long.filter((j) => j !== pauseLeg)) : -1;
    const joyLeg = !route ? -1 : P.joy === "leader" ? Math.floor(rnd() * Math.max(1, route.length - 1)) : P.joy === "first" ? 0 : -1;
    // hold a frame for ms at her place in the line
    const hold = (frame, ms) => (m) => { C.pose(m.a, frame(m), m.a.d); return C.wait(ms); };
    const stops = [];
    if (pauseLeg >= 0) stops.push({ leg: pauseLeg, x: (route[pauseLeg].x0 + route[pauseLeg].x1) / 2, action: hold((m) => (m.i === 0 ? P.pause.frame : FR.stand), P.pause.ms) });
    (route || []).forEach((g, j) => {
      if (P.joy === "every" || j === joyLeg) stops.push({ leg: j, x: g.x1, action: hold(() => FR.joy, 1000), who: (m) => P.joy !== "leader" || m.i === 0 });
    });
    if (edge && P.joy) stops.push({ leg: 0, x: (edge.x0 + edge.x1) / 2, action: hold(() => FR.joy, 1000), who: (m) => P.joy === "every" || m.i === 0 });
    // the bed: the one with the board kneels and lays the doll down, the
    // flowers go over it; the one with the banner plants it at its head
    const bj = route && bed ? route.findIndex((g) => g.c.el === bed.card.el) : -1;
    if (bj >= 0) {
      st.tuckByStop = true;
      const has = (c) => list.some((q) => q.m.carry === c), L = route[bj], d = legDir(L), bx = bed.x + bed.w / 2;
      const layer = (q) => q.m.carry === "board" || (!has("board") && q.i === 0), planter = (q) => q.m.carry === "banner" || (!has("banner") && q.i === 0);
      const until = async (k, n) => { for (let t = 0; t < n && (st.tuck || 0) < k; t++) if (!(await C.wait(100))) return false; return true; };
      stops.push({ leg: bj, x: onLeg(L, bx + d * GAP), action: async (q) => {
        if (layer(q)) {
          C.pose(q.a, FR.kneel, Math.sign(bx - q.a.x) || q.a.d);
          tuck(1);
          if (!(await C.wait(1400))) return false;
          tuck(2);
          if (!(await C.wait(1000))) return false;
        }
        if (planter(q)) { if (!(await until(2, 40))) return false; tuck(3); } else if (!(await until(3, 50))) return false;
        return C.wait(600); // they go on together
      } });
    }
    await groupPass(C, route || [edge], list, {
      side, formation: "line", beat: "each", gap: GAP, stops, stand: FR.stand, maxMs: 16000,
      edge: Math.ceil(S.girlA.w / 2), lag: (i) => i * ((GAP / speed) * 1000 + 120),
      slip: slipLeg >= 0 && { leg: slipLeg, frame: FR.slip, who: (m) => m.i === 0, at: 0.4, by: 38, rest: 0 },
    });
  });
}

// ---- the sky
// px kept between the weather strip and the dry cloud's top (the core's own
// margin for flybys is 6 px: the cloud read as touching the strip)
const CLOUD_CLEAR = 20;
// px between the cloud with drops and the water it follows
const CLOUD_OVER = 4;
// The cloud's height (vh, its centre) over the stream's row: its bottom just
// above the water, so it follows the doll and keeps off the cards' text
// above; null without water on the cards.
function overWater(st, h) {
  const bs = boxesOf(st.stream);
  return bs.length ? ((Math.min(...bs.map((b) => b.y)) - CLOUD_OVER - h / 2) / innerHeight) * 100 : null;
}
// The dry cloud's height (vh, its centre): its top CLOUD_CLEAR px under the
// keep-clear line y (the weather strip's bottom), 3 vh lower, never above
// 12 vh.
const cloudHigh = (y, h) => Math.max(12, ((y + CLOUD_CLEAR + h / 2) / innerHeight) * 100 + 3);
// The small cloud: dry and high on the Wednesday (clear of the strip), with
// fat drops from the Thursday on, along the row the doll drifts on (slow on
// the Saturday). A cloud with drops and no water row on the cards (no stream
// decoration shown) takes the dry cloud's paths: low at 30 vh on the
// Saturday, else the high path under the strip.
async function cloudPass(run, st, S, P, side) {
  const c = P.cloud, sp = c.small ? S.cloudSmall : S.cloud;
  for (let k = 0; k < c.passes; k++) {
    const d = k % 2 ? -side : side, u = (t) => (d > 0 ? t : 1 - t);
    const high = cloudHigh(keepClear(run.owner).y, sp.h), water = c.drops ? overWater(st, sp.h) : null;
    const path = water != null ? (t) => ({ u: u(t), yv: water - 0.6 * Math.sin(t * Math.PI) }) : c.low ? (t) => ({ u: u(t), yv: 30 + 2 * Math.sin(t * Math.PI) }) : (t) => ({ u: u(t), yv: high - 3 * Math.sin(t * Math.PI) });
    const ok = await flyby(run, { sprite: sp, name: "cloud", dir: d, ms: c.ms, frames: 2, frameMs: 900, path, drop: c.drops ? { sprites: [S.drop], name: "drop" } : undefined });
    if (!ok) return false;
  }
  return true;
}
// Without water on the cards: the board drifts low across the screen.
function raftFly(run, S, P, side) {
  const p = flyby(run, { sprite: S.raft, name: "raft", dir: side, ms: 14000, frames: P.raft.fly === 2 ? 2 : 1, frameMs: 700, path: (t) => ({ u: side > 0 ? t : 1 - t, yv: 95 }) });
  const el = actorNamed(run, "raft");
  if (el && P.raft.fly !== 2) el.querySelector("img.st").style.transform = `translateX(${-P.raft.frame * S.raft.w}px)`;
  return p;
}

// ---- one sequence
// A test-only switch (browser tests): the sequence's chance r.
const FORCE = { r: null };
async function play(run, ctx) {
  const S = sprites();
  const st = run.cal || (run.cal = { step: 0 });
  const step = st.step++, side = step % 2 ? -1 : 1;
  const fresh = step === 0 && run.left() >= 12000, bare = DECOR.forDecor(run.owner).length === 0;
  const P = plan(ctx, { r: FORCE.r != null ? FORCE.r : Math.random(), r2: Math.random(), r3: Math.random(), fresh, bare });
  // the window's decorations, made once (stream first: the others keep off its row)
  if (P.stream && !st.stream) st.stream = streamDecor(run, S, ctx, P);
  if (P.making && !st.making) st.making = makingDecor(run, st, S, ctx, P, !fresh);
  if (P.bed && !st.bed) st.bed = bedDecor(run, st, S, ctx, P);
  else if (P.bed && P.bed.from === P.bed.to && (st.bed.data.f !== P.bed.to || st.bed.data.banner !== P.bed.banner)) {
    Object.assign(st.bed.data, { f: P.bed.to, banner: P.bed.banner }); // a laying-down cut short last time
    DECOR.redraw(st.bed);
  }
  if (P.pie != null) {
    if (!st.pie) st.pie = standing(run, st, S, "pie", S.pie, P.pie);
    else if (pieNext(st.pie.data.f, P.pie) !== st.pie.data.f) { st.pie.data.f = P.pie; DECOR.redraw(st.pie); }
  }
  if (P.flowers && !P.flowersAt && !st.flowers) st.flowers = flowersDecor(run, st, S, P.flowers, false);
  if (!(await run.settle(1500))) return;
  const t0 = performance.now(), until = t0 + 20000;
  const at = (ms, fn) => run.later(Math.max(0, ms - (performance.now() - t0)), () => { if (!run.dead) fn(); });
  // the decoration's beats of this sequence
  if (P.making && fresh) {
    const d = st.making;
    at(8000, () => { d.data.f = 1; if (stepTo(run, d, S.doll, "dl", 1, 200)) puffAt(run, d, MAKE_W / 2, 14, "#c9924a", 5); });
    at(11000, () => {
      d.data.f = 2;
      const b = firstBox(d), dl = b && b.el.querySelector(".dl");
      if (!dl) return;
      const cap = frameEl(S.cap, 0, parseFloat(dl.style.left) + 2, parseFloat(dl.style.top) + 4);
      b.el.appendChild(cap);
      run.fx(cap, [{ transform: "translateY(-10px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 420, easing: "ease-in", fill: "forwards" }).finished.then(() => {
        cap.remove();
        setFrame(dl, S.doll, 2);
        run.fx(dl.firstChild, [{ transform: "scale(1.1,.85)" }, { transform: "scale(1,1)" }], { duration: 260, easing: "ease-out" });
      }, () => cap.remove());
    });
    at(13000, () => {
      d.data.n = 2 + Math.floor(Math.random() * 2);
      const b = firstBox(d);
      if (!b) return;
      d.data.order.slice(0, d.data.n).forEach((f, k) => {
        const el = frameEl(S.flower, f, FLOWER_AT[k], MAKE_H - S.flower.h - 2, { cls: "fw", foot: true });
        b.el.appendChild(el);
        run.fx(el, [{ transform: "scale(0)" }, { transform: "scale(1)" }], { duration: 500, delay: k * 400, easing: "cubic-bezier(.3,1.5,.6,1)", fill: "backwards" });
      });
    });
  }
  // The doll laid in the bed, step by step (k 1 doll in, the board emptied;
  // 2 flowers over it; 3 the blanket, the reed planted, out of the hand).
  const tuck = (k) => {
    const d = st.bed;
    if (!d || d.dead || (st.tuck || 0) >= k) return;
    st.tuck = k;
    const looks = (n) => run.stage.querySelectorAll(`[data-look="${n}"]`);
    if (k === 1) { d.data.f = 1; stepTo(run, d, S.bed, "bd", 1); looks("board").forEach((e) => setFrame(e, S.board, 3)); return; }
    if (k === 2) { d.data.f = 2; if (stepTo(run, d, S.bed, "bd", 2)) puffAt(run, d, 44, 32, "#d63a33"); return; }
    Object.assign(d.data, { f: P.bed.to, banner: true });
    DECOR.redraw(d);
    looks("banner").forEach((e) => { e.style.opacity = "0"; });
    const bn = firstBox(d) && firstBox(d).el.querySelector(".bn");
    if (bn) run.fx(bn, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" });
    puffAt(run, d, 44, 32, ["#d63a33", "#f2c443", "#5b7fe0"][Math.floor(Math.random() * 3)]);
  };
  const tucking = !!P.bed && P.bed.from !== P.bed.to && !P.bed.at3;
  st.tuckByStop = false;
  if (P.bed && P.bed.at3) {
    // dawn on the Thursday: the doll is lifted out (and the reed taken up)
    const d = st.bed, to = P.bed.to;
    at(3000, () => { d.data.f = to; d.data.banner = false; if (stepTo(run, d, S.bed, "bd", to)) puffAt(run, d, 44, 30, "#d63a33"); const bn = firstBox(d) && firstBox(d).el.querySelector(".bn"); if (bn) run.fx(bn, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }); });
  } else if (tucking) [9000, 11000, 13000].forEach((ms, k) => at(ms, () => { if (!st.tuckByStop) tuck(k + 1); })); // no stop at the bed this pass
  if (P.flowers && P.flowersAt) at(P.flowersAt, () => { if (!st.flowers) st.flowers = flowersDecor(run, st, S, P.flowers, true); });
  if (P.nod) at(12000, () => {
    const b = firstBox(st.bed);
    if (!b || st.bed.data.f < 3 || st.bed.data.f > 6) return;
    const el = frameEl(S.flower, Math.floor(Math.random() * 3), 34, 16, { foot: true });
    b.el.appendChild(el);
    run.fx(el, [{ transform: "translateY(0)", opacity: 0 }, { transform: "translateY(0)", opacity: 1, offset: 0.15 }, { transform: "translateY(4px)", offset: 0.5 }, { transform: "translateY(0)", opacity: 1, offset: 0.85 }, { transform: "translateY(0)", opacity: 0 }], { duration: 3000, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
  });
  if (P.crumbs) at(P.crumbs, () => { if (st.pie && !st.pie.dead) { st.pie.data.f = PIE_CRUMBS; DECOR.redraw(st.pie); } });
  if (P.ripples) ripples(run, st, S, until);
  if (P.petals) petals(run, st, until);
  // the girls, the board on the water, the cloud
  const water = P.raft ? (firstBox(st.stream) ? run.sleep(1000).then((ok) => ok && drift(run, st, S, P)) : P.raft.fly ? raftFly(run, S, P, side) : true) : true;
  const sky = P.cloud ? run.sleep(P.cloud.at).then((ok) => ok && cloudPass(run, st, S, P, side)) : true;
  const walk = run.sleep(P.raft ? 1000 : 0).then((ok) => ok && girlsPass(run, st, S, ctx, P, side, tucking && tuck));
  await Promise.all([walk, water, sky]);
  if (tucking) tuck(3); // the pass was cut short: the bed is made all the same
  const rest = (P.look.hurry ? 9000 : 16000) - (performance.now() - t0); // a storm hurries: no long empty tail
  if (rest > 0 && !(await run.sleep(Math.min(rest, 6000)))) return;
  await run.sleep(1400);
}

defineSeason({
  id: "caloianul-ro",
  name: "Caloianul",
  since: "0.2.2",
  cultures: ["romania"],
  // The third Tuesday after Orthodox Easter (day 16), the Wednesday, and the
  // Thursday the doll goes down the water. Paparuda's day is the same
  // Thursday every year: the two take turns on it, so the afterglow also
  // shows the board drifting, and the story ends on the water either way.
  date: DATE.orthodoxEaster(16, 3),
  region: ["Muntenia", "Dobrogea"],
  // One day of making the doll (no source puts the preparations on separate
  // days); the feast runs into Friday and the doll is still on the water.
  parts: { lead: { days: 1 }, after: { days: 2 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the girls", select: '[data-sf-actor="girl"]' },
    decor: { name: "the flower bed", id: "bed", min: 1 },
  },
  internals: {
    CAL_PAL, GIRL_PAL, GIRL, FR, BANNER, BAN, DOLL, CAP, BOARD, BASKET, PATCH, BED, BED_EMPTIED, STREAM, RAFT, RIPPLE, FLOWER, PIE, PIE_STEAM, PIE_CUT, PIE_CRUMBS, PIE_WHOLE, CLOUD, DROP, SPARKLE, ART, sprites,
    lookOf, bedFrame, streamLook, bannerFrame, bannerSways, raftMs, castOf, plan, pieNext, FORCE, throughCard, cleanLegs, maxWalk, CLOUD_CLEAR, CLOUD_OVER, cloudHigh, overWater,
  },
});
} // end of the show's own code
}

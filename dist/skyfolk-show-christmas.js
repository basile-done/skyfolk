// Skyfolk 0.1.2-beta.1, show file "christmas": built from src/seasons/christmas.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due (docs/DECISIONS.md, "Show files").
export const version = "0.1.2-beta.1";
export const id = "christmas";
export default function (K) {
"use strict";
const { CAPS, DATE, DECOR, LOOKS, PAL, cardPass, defineSeason, dropOnCards, flyby, fr, hopOut, lazyArt, puff, route, seasonFor } = K;
{ // the show's own code
// christmas: Crăciun, 21–28 Dec: carollers carry the Steaua over the cards, sing and get covrigi, apples and nuts while a fir tree is decorated day by day (21–24); on Christmas Eve night and Christmas Day Santa walks the card tops and his sleigh drops gifts; 26–28 Dec Capra and Ursul dance from card to card with a drummer among the gift wrappings; looks follow the weather; snow caps in snow
//
// The story, by part (plan() decides, the unit tests pin it down):
//   lead 21–24 Dec: colindători. Day 0 one child with the Steaua (the
//     carollers' star on a pole); day 1 two children; days 2–3 three. They
//     walk the card tops, stop on cards to sing (notes rise, the star sways
//     and twinkles) and each card they sang at gets a reward on its top (a
//     covrig, an apple, nuts). Every day starts with more cards already
//     rewarded and a fir tree on one card a step further dressed: bare →
//     lights → baubles → the star on top (a sparkle when today's step is
//     added). On 24 Dec from dusk it is Santa's night: Santa and the sleigh,
//     as on the day, by the finished tree.
//   day 25 Dec: Santa on the cards, the sleigh dropping gifts (unchanged; no
//     decorations, so the shared Santa / caps suites see the day as before).
//   after 26–28 Dec: the dancers who go from house to house until New Year,
//     people in costume: Capra (a dancer under a ribboned cloth, a goat head
//     with a clacking wooden jaw and bells; 26–27) and Ursul (a dancer in a
//     bear costume with red tassels, his face showing under the bear's head;
//     27–28), led by a drummer boy. They dance on cards (hops, spins, the jaw
//     clacks to the drum); gift wrappings lie by the tree; on the 26th the
//     sleigh is seen once, small and far, heading home.
// Weather (LOOKS + own touches): umbrellas in rain, the Steaua wrapped in a
// clear plastic cover; snow on hats and the tree, footprints in the caps;
// hurry and shorter songs in storms; one slip on ice when freezing; breath
// clouds in the cold; at night and in fog the star and the tree lights glow;
// the bear shakes the rain off his fur.
//
// Santa and the sleigh are built from the shared toolkit (cardPass, flyby,
// dropOnCards); the troupes walk together through a small local group pass
// (troupe/onCards below, the same rules as cardPass).

// ---- art: Santa, the sleigh, the gifts
const BLANK = "..............";
// Santa, 14 × 17 art. UPPER: hat to belt; the legs differ per frame.
const UPPER = [
  "..ww..rrr.....", ".wwwrrrrrr....", "..wrrrrrrrr...", "..wwwwwwwwww..", "...ssssskss...", "...sssssssss..",
  "..wwwwwwwwwww.", "..rwwwwwwwwwr.", ".rrrwwwwwwwrrr", ".rrrrwwwwwrrrs", ".srrrrwwwrrrr.", ".kkkkkkyykkkk.",
  "..rrrrrrrrrr..",
];
const UPPER_B = fr(UPPER, { 10: ".rrrrrwwwrrrr." }); // back hand swung behind
const PASS = [".....rrrr.....", "....rrrrr.....", "....kkkkk.....", "....kkkkkkk..."];
const SANTA = [ // walk 1–4 (the passing frames ride 1 px higher), jump, slip
  [BLANK, ...UPPER, ".rrr....rrrr..", ".kkk....kkkk..", "kkkk....kkkkk."],
  [...UPPER, ...PASS],
  [BLANK, ...UPPER_B, "..rrr...rrrr..", ".kkk.....kkkk.", "kkkk.....kkkkk"],
  [...UPPER_B, ...PASS],
  [BLANK, ...fr(UPPER, {
    4: "s..ssssskss..s", 5: "r..sssssssss.r", 6: "rrwwwwwwwwwwwr", 7: ".rrwwwwwwwwwr.", 8: "..rrwwwwwwwrr.",
    9: "..rrrwwwwwrr..", 10: "..rrrrwwwrrr..",
  }), "rrrrr..rrrrr..", "kkk.....kkkk..", "kk.......kkk.."],
  [BLANK, ...fr(UPPER, { 8: "srrwwwwwwwwrrs", 9: ".rrrwwwwwwrrr.", 10: "..rrrwwwwrrr.." }),
    "rrr......rrrr.", "kkk.......kkkk", "kk.........kkk"],
];
// Overlays in Santa's art coordinates (rows of a non-bobbing frame).
const SNOW_ON = { 0: "......nnn.....", 1: ".....n...n....", 8: ".nn.........nn" };
const SHADES = { 5: ".....kkkgk...." };
// Same six frames as SANTA, on the outlined 16 × 19 grid, bobbing with him.
function overlay(rows) {
  const e = ".".repeat(16), art = Array.from({ length: 17 }, (_, i) => "." + (rows[i] || BLANK) + ".");
  const still = [e, ...art, e], bob = [...art, e, e];
  return [still, bob, still, bob, still, still];
}
// Sleigh (16 px) + two reindeer (16 px each), facing right, 2 gallop frames.
const SLEIGH_BACK = [
  "...ww.rrr.......", "...wrrrrrr......", "....wwwwwww.....", ".....sssks......", "....wwwwwww.....", "dd..rwwwwwr.....",
  "dd.rrrwwwrrryyyy", "ddrrrrrrrrrrrrr.", "dyyyyyyyyyyyyyd.", ".ddddddddddddd..", "..ddddddddddd...", "...k...k...k...k",
  ".kkkkkkkkkkkkkk.",
];
const LEGS = [["...bb....bb.....", "..bb......bb....", ".kk........kk..."], ["....bb..bb......", "....bb..bb......", ".....kk..kk....."]];
const deer = (legs, lead) => [
  "..........a.a.a.", "...........aaa..", "............bb..", "...........bbbbk", "...........bbb..", "..........bbb...",
  lead ? "yyybbbbbbbbbb..." : "yyybbbbbbbbbbyyy", "..bbbbbbbbbbb...", "...bllllllbb....", ...legs, "................",
];
const SLEIGH = [0, 1].map((f) => {
  const back = deer(LEGS[f], false), front = deer(LEGS[1 - f], true);
  return SLEIGH_BACK.map((row, i) => row + back[i] + front[i]);
});

// Gift, 7 × 7: x = box, z = ribbon; a few colourways.
const GIFT = [".z...z.", "..zzz..", "xxxzxxx", "zzzzzzz", "xxxzxxx", "xxxzxxx", "xxxzxxx"];
const gift = (box, ribbon) => [GIFT.map((row) => row.replace(/x/g, box).replace(/z/g, ribbon))];

// ---- art: the Romanian Christmas (colours on top of the shared PAL)
const XM_PAL = {
  ...PAL,
  f: "#efe3c8", // fleece of a sheepskin vest (cojoc)
  p: "#8a5aa6", // a plum winter coat
  c: "#e98a2b", // orange: a coat stripe, a tassel
  j: "#2b6b37", // dark fir green
  i: "#6cc063", // light fir green, a light
  m: "#c4a57a", // the goat head's wood
  x: "#6b4428", // bear fur
  z: "#43291a", // dark bear fur
  q: "#b98b5e", // bear snout and paws
  t: "#d8eefc", // a clear plastic cover (the star in the rain)
};
const blankRows = (w, h) => Array.from({ length: h }, () => ".".repeat(w));
// src on top of dst at (dx, dy); "." in src is clear.
function stamp(dst, src, dx = 0, dy = 0) {
  return dst.map((row, y) => {
    const s = src[y - dy];
    if (!s) return row;
    let out = "";
    for (let x = 0; x < row.length; x++) { const ch = s[x - dx]; out += ch && ch !== "." ? ch : row[x]; }
    return out;
  });
}
// Pixels [[x, y, ch], …] on top of rows.
function dots(rows, list) {
  const g = rows.map((r) => [...r]);
  for (const [x, y, ch] of list) if (g[y] && x >= 0 && x < g[y].length) g[y][x] = ch;
  return g.map((r) => r.join(""));
}
// Template letters → colours: { H: "k", … }.
const tint = (frames, map) => frames.map((f) => f.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));

// A child in winter clothes, 12 × 15, facing right. Template letters: H hat,
// R its brim, Z scarf, C coat, T belt, L trousers, B boots. The front hand is
// at (10, 7) of the upper body (the star's pole and the drumstick go there).
const W12 = ".".repeat(12);
const KID_UP = [
  "...HHHHH....",
  "..HHHHHHH...",
  "..RRRRRRRR..",
  "...sssskss..",
  "...sssssss..",
  "...ZZZZZZZ..",
  "..ZCCCCCCC..",
  "..CCCCCCCCs.",
  "..CCCCCCCC..",
  "..TTTTTTTT..",
  "..CCCCCCCC..",
];
const KID_SWING = { 7: "..CCCCCCCCC.", 8: ".sCCCCCCCC.." }; // the front hand swung back
const KID_JUMP = { 5: "s..ZZZZZZZs.", 6: ".sZCCCCCCCs.", 7: "..CCCCCCCC.." };
const KID_SLIP = { 7: "sCCCCCCCCCCs" };
const KID_OPEN = { 4: "...sssssks.." }; // singing
const KID_SNOW = { 0: "...nnnnn....", 1: "..nHHHHHn..." };
const KL = {
  a: ["..LLL..LLL..", ".LL.....LL..", ".BB.....BBB."],
  b: ["...LLLLL....", "..LL...LL...", "..BB...BBB.."],
  pass: ["...LLLLL....", "....LLL.....", "....LLL.....", "....BBBB...."],
  stand: ["...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
  jump: ["..LLL.LLL...", "..BB...BB...", W12],
  slip: [".LL.....LL..", "LL.......LL.", "BB........BB"],
};
// Frames: walk 1–4, jump, slip, stand, sing (mouth open).
// still = holding something in front (no arm swing).
function kid(o = {}) {
  const up = (rows) => fr(fr(KID_UP, o.snow ? KID_SNOW : {}), rows || {});
  const swing = o.still ? {} : KID_SWING;
  return [
    [W12, ...up(), ...KL.a],
    [...up(), ...KL.pass],
    [W12, ...up(swing), ...KL.b],
    [...up(swing), ...KL.pass],
    [W12, ...up(o.still ? {} : KID_JUMP), ...KL.jump],
    [W12, ...up(KID_SLIP), ...KL.slip],
    [W12, ...up(), ...KL.stand],
    [W12, ...up(KID_OPEN), ...KL.stand],
  ];
}
const KIDS = {
  star: { H: "k", R: "a", Z: "d", C: "f", T: "r", L: "a", B: "k" }, // căciulă and cojoc, red sash
  kid1: { H: "r", R: "n", Z: "y", C: "e", T: "a", L: "u", B: "k" }, // red knitted hat, green coat
  kid2: { H: "u", R: "y", Z: "n", C: "p", T: "y", L: "a", B: "b" }, // blue hat, plum coat
  drum: { H: "a", R: "f", Z: "r", C: "u", T: "c", L: "k", B: "b" }, // the drummer: blue coat
};
// The drummer: a drum hung in front (cols 9–13), 15 wide (34 px: never taken for Santa). Frames 6/7: the
// stick up / down on the skin.
const DRUM = ["nnnnn", "ryryr", "rryrr", "ddddd"];
function drummer(o = {}) {
  return kid(o).map((f, i) => {
    const bob = i === 1 || i === 3 ? 0 : 1, wide = f.map((r) => r + "..."), y = 8 + bob;
    let g = stamp(wide, DRUM, 9, y);
    if (i === 6) g = dots(g, [[11, y - 2, "b"], [12, y - 3, "b"]]);
    else g = dots(g, [[11, y - 1, "b"], [12, y - 1, "b"]]);
    return g;
  });
}
// Snow on an actor's head: sprites with the snow painted in (no strips).

// The Steaua: an eight-pointed paper star with a round middle, ribbons and a
// pole (13 × 24); the pole's foot (6, 23) goes in the child's front hand.
// In the rain it wears a clear plastic cover.
const STAR = [
  "......y......",
  ".....yyy.....",
  ".rr..yyy..rr.",
  ".rrr.yyy.rrr.",
  "..rrrrrrrrr..",
  ".yyrrnnnrryy.",
  "yyyyrnynryyyy",
  ".yyrrnnnrryy.",
  "..rrrrrrrrr..",
  ".rrr.yyy.rrr.",
  ".rr..yyy..rr.",
  ".....yyy.....",
  "......y......",
];
const RIBBONS = ["...e.ab.u....", "...e..b..u...", "..c...b...v..", "......b......"];
const POLE = Array(7).fill("......b......");
const STEAUA = [...STAR, ...RIBBONS, ...POLE];
const STEAUA_WET = STEAUA.map((row, y) => [...row].map((ch, x) => (ch === "." && y < 13 && (x - 6) ** 2 + (y - 6) ** 2 <= 44 ? "t" : ch)).join(""));
const STAR_FOOT = [6, 23];

// Capra: a dancer under a ribboned cloth; the goat head (wood, horns with
// ribbons, bells) on a stick in front, its lower jaw clacks. 20 × 16, facing
// right. Frames: walk 1–4 (the jaw clacks every other step), jump, slip,
// stand jaw shut, stand jaw open.
const GOAT_HEAD = [
  "ra..ru...",
  ".aa..aa..",
  "..aa.aa..",
  "..mmmmm..",
  "mmmmmkmmm",
  ".mmmmmmmm",
  "..mmmmmmm",
  "...mmmmm.",
  "....w....",
];
const GOAT_OPEN = fr(GOAT_HEAD, { 6: "..mmmmrr.", 7: "...mmrrr.", 8: "....wmmmm" });
const GOAT_CLOTH = [
  ".......rrr.....",
  ".....rrryrrr...",
  "...rrurrrrrerr.",
  "..rrrrrnrrrrrrr",
  ".rrerrrrrurrrrr",
  ".rrrrryrrrrrrer",
  ".rrrurrrrrrnrrr",
  ".yeuvyeuvyeuvye",
  ".y.u.y.u.y.u.y.",
];
const GL = {
  a: [".....bb....bb.......", "....bb......bb......", "...kkk......kkk....."],
  b: ["......bb..bb........", "......bb..bb........", ".....kkk..kkk......."],
  c: ["....bb....bb........", ".....bb....bb.......", ".....kkk...kkk......"],
  stand: [".....bb....bb.......", ".....bb....bb.......", "....kkk...kkk......."],
  jump: ["....bb.....bb.......", "...kk.......kk......", ".".repeat(20)],
  slip: ["...bb.......bb......", "..bb.........bb.....", ".kk...........kk...."],
};
function goat(legs, open) {
  let g = stamp(blankRows(20, 13), GOAT_CLOTH, 0, 4);
  g = stamp(g, open ? GOAT_OPEN : GOAT_HEAD, 11, 0);
  g = dots(g, [[12, 9, "y"], [13, 10, "y"]]); // bells
  return [...g, ...legs];
}
const CAPRA = [goat(GL.a, false), goat(GL.b, true), goat(GL.c, false), goat(GL.b, true), goat(GL.jump, true), goat(GL.slip, true), goat(GL.stand, false), goat(GL.stand, true)];
const CAPRA_SNOW = CAPRA.map((f) => dots(f, [[7, 4, "n"], [8, 4, "n"], [9, 4, "n"], [6, 5, "n"], [14, 3, "n"], [15, 3, "n"]]));

// Ursul: a dancer in a bear costume, the bear's head worn as a hood with the
// dancer's face under it, red tassels on the shoulders and a red belt.
// 16 × 20, facing right. Frames: walk 1–4, jump, slip, stand, arms up.
const BEAR_UP = [
  "..xx.....xx.....",
  "..xqxxxxxqx.....",
  ".xxxxxxxxxxx....",
  ".xxxxxxkxxxqqq..",
  ".xxxxxxxxxxqqkq.",
  ".xxxxxxxxxxqqq..",
  "..xxxsssssxx....",
  "..xxxssksrxx....",
  "...xxxxxxxx.....",
  "..rxxxxxxxxrx...",
  ".xrxxxxxxxxrxx..",
  "xx.xxxxxxxxx.xx.",
  "xx.xxxxxxxxx.xq.",
  "q..rrcrrcrrr....",
  "...xxxxxxxxx....",
  "...xxxxxxxxx....",
  "...xxzxxxzxx....",
];
const BEAR_ARMS_UP = { 9: "q.rxxxxxxxxrxq..", 10: "xxrxxxxxxxxrxx..", 11: ".x.xxxxxxxxx.x..", 12: "...xxxxxxxxx....", 13: "...rrcrrcrrr...." };
const BL = {
  a: ["...xxx...xxx....", "..xxx.....xxx...", "..zzz.....zzzz.."],
  b: ["....xxx.xxx.....", "....xxx.xxx.....", "...zzzz.zzzz...."],
  stand: ["...xxx...xxx....", "...xxx...xxx....", "..zzzz...zzzz..."],
  jump: ["..xxx.....xxx...", ".zzz.......zzz..", ".".repeat(16)],
  slip: ["..xxx.......xxx.", ".xxx.........xxx", ".zz...........zz"],
};
const BEAR = [
  [...BEAR_UP, ...BL.a], [...BEAR_UP, ...BL.b], [...fr(BEAR_UP, { 12: "xx.xxxxxxxxx.xx.", 13: "...rrcrrcrrr.q.." }), ...BL.a], [...BEAR_UP, ...BL.b],
  [...fr(BEAR_UP, BEAR_ARMS_UP), ...BL.jump], [...fr(BEAR_UP, { 10: "xxrxxxxxxxxrxxxq", 11: "x..xxxxxxxxx..x." }), ...BL.slip],
  [...BEAR_UP, ...BL.stand], [...fr(BEAR_UP, BEAR_ARMS_UP), ...BL.stand],
];
const BEAR_SNOW = BEAR.map((f) => dots(f, [[3, 1, "n"], [4, 1, "n"], [5, 1, "n"], [6, 1, "n"], [7, 1, "n"], [8, 1, "n"], [1, 10, "n"], [13, 10, "n"]]));

// The fir tree, 15 × 21: bare, lights (2 twinkle frames), lights + baubles
// (2), the star on top (2). Lights chase through four colours.
const FIR = [
  ".......y.......",
  "......yyy......",
  ".......y.......",
  ".......e.......",
  "......eee......",
  ".....eejee.....",
  "....eeejeee....",
  "......eee......",
  ".....eejee.....",
  "....eeejjee....",
  "...eeeejjeee...",
  "..eeeeejjjeee..",
  ".....eejee.....",
  "....eeejjee....",
  "...eeeejjjee...",
  "..eeeeejjjeee..",
  ".eeeeeejjjjeee.",
  "eeeeeeejjjjeeee",
  "......bbb......",
  "......aaa......",
  "....aaaaaaa....",
];
const LIGHTS = [[6, 5], [8, 6], [5, 9], [9, 8], [7, 10], [4, 11], [10, 11], [6, 13], [9, 14], [3, 15], [11, 15], [7, 16], [5, 17], [12, 17], [1, 17]];
const LIGHT_COLOURS = ["y", "r", "v", "i"];
const BAUBLES = [[8, 9, "d"], [5, 12, "u"], [10, 14, "d"], [4, 16, "u"], [9, 16, "c"], [6, 7, "c"]];
const FIR_SNOW = [[6, 4, "n"], [5, 5, "n"], [5, 7, "n"], [4, 8, "n"], [4, 12, "n"], [3, 13, "n"], [2, 11, "n"], [1, 16, "n"], [0, 17, "n"], [2, 15, "n"], [13, 17, "n"]];
const TREE_STAGES = 4; // bare, lights, baubles, star
function fir(stage, blink, snow) {
  let g = fr(FIR, { 0: ".".repeat(15), 1: ".".repeat(15), 2: ".".repeat(15) });
  if (stage >= 3) g = FIR.slice(0, 3).concat(g.slice(3));
  if (snow) g = dots(g, FIR_SNOW);
  if (stage >= 1) g = dots(g, LIGHTS.map(([x, y], i) => [x, y, LIGHT_COLOURS[(i + blink) % 4]]));
  if (stage >= 2) g = dots(g, BAUBLES);
  if (stage >= 3 && blink) g = dots(g, [[7, 0, "n"], [6, 1, "n"], [8, 1, "n"], [7, 2, "n"]]);
  return g;
}
// Frame 2 × stage + blink.
const TREE = Array.from({ length: 2 * TREE_STAGES }, (_, i) => fir(i >> 1, i & 1, false));
const TREE_SNOW = Array.from({ length: 2 * TREE_STAGES }, (_, i) => fir(i >> 1, i & 1, true));

// The carollers' rewards, 9 × 7: a covrig (pretzel ring), an apple, nuts.
const REWARDS = [
  ["..lllll..", ".lnlbnll.", "ll.....ll", "lb.....bl", "ll.....ll", ".llnlnll.", "..lbbbl.."],
  [".....e...", "....ae...", "..rrarr..", ".rrnrrrr.", ".rrrrrrr.", ".rrrrrrd.", "..rrrdd.."],
  [".........", "...lbl...", "..lbabl..", ".lblblbl.", "lbalblabl", "lblb.blbl", ".bb...bb."],
];
const REWARD_KINDS = ["covrig", "apple", "nuts"];
// Gift wrappings after the presents were opened, 16 × 5.
const WRAPS = [
  "..y.........e...",
  ".y.y...rr..eee..",
  "y...y.rrrr.e.e.y",
  "..uu.rrnrr..yyy.",
  ".uuuu.rrr..yy.yy",
];
// Music notes: a quaver and a pair of beamed quavers.
const NOTE1 = ["..yy.", "..y.y", "..y..", "yyy..", "yyy.."];
const NOTE2 = ["..yyyyy", "..y...y", "..y...y", "yyy.yyy", "yyy.yyy"];

const XM = (frames, o = {}) => ({ frames, pal: XM_PAL, ...o });
const ART = {
  santa: { frames: SANTA }, snow: { frames: overlay(SNOW_ON), ring: false }, shades: { frames: overlay(SHADES), ring: false },
  sleigh: { frames: SLEIGH }, sleighFar: { frames: SLEIGH, scale: 1 },
  gift0: { frames: gift("r", "y") }, gift1: { frames: gift("u", "n") }, gift2: { frames: gift("e", "r") },
  ...Object.fromEntries(Object.entries(KIDS).filter(([k]) => k !== "drum").flatMap(([k, map]) => [
    [k, XM(tint(kid({ still: k === "star" }), map))], [`${k}Snow`, XM(tint(kid({ still: k === "star", snow: true }), map))],
  ])),
  drum: XM(tint(drummer(), KIDS.drum)), drumSnow: XM(tint(drummer({ snow: true }), KIDS.drum)),
  steaua: XM([STEAUA]), steauaWet: XM([STEAUA_WET]),
  capra: XM(CAPRA), capraSnow: XM(CAPRA_SNOW), ursul: XM(BEAR), ursulSnow: XM(BEAR_SNOW),
  tree: XM(TREE), treeSnow: XM(TREE_SNOW), rewards: XM(REWARDS), wraps: XM([WRAPS]),
  note1: XM([NOTE1]), note2: XM([NOTE2]),
};
const sprites = lazyArt(ART);

// ---- the plan: which show on which day (pure; the unit tests check it)
// Santa's night: 24 Dec from dusk (an early-morning night is still the
// carollers': the night before).
const santaNight = (ctx) => ctx.part === "lead" && ctx.dayIndex >= 3 && (ctx.phase === "dusk" || (ctx.phase === "night" && ctx.date.getHours() >= 12));
const CAROLLERS = [["star"], ["star", "kid1"], ["star", "kid1", "kid2"], ["star", "kid1", "kid2"]];
const DANCERS = [["drum", "capra"], ["drum", "capra", "ursul"], ["drum", "ursul"]];
function plan(ctx) {
  if (ctx.part === "lead") {
    const i = Math.max(0, Math.min(3, ctx.dayIndex));
    const base = { tree: i, rewards: i, wraps: false, far: false };
    if (santaNight(ctx)) return { show: "santa", ...base, tree: 3, rewards: 3 };
    return { show: "carols", ...base, team: CAROLLERS[i], stops: i === 0 ? 1 : 2 };
  }
  if (ctx.part === "after") {
    const i = Math.max(0, Math.min(2, (ctx.daysFromDay || 1) - 1));
    return { show: "dancers", tree: 3, rewards: 0, wraps: true, far: i === 0, team: DANCERS[i], stops: 2 };
  }
  return { show: "santa", tree: null, rewards: 0, wraps: false, far: false };
}
// The look of one troupe member: its sprite key and accessories.
function dressFor(who, look) {
  const snow = look.acc === "snow";
  return {
    key: snow ? `${who}Snow` : who,
    umbrella: look.acc === "umbrella" && (who === "kid1" || who === "kid2" || who === "drum"), // the dancers and the star-bearer have their hands full
    star: who === "star" ? (look.acc === "umbrella" ? "steauaWet" : "steaua") : null,
  };
}

// ---- Santa (the day, and the night of 24 Dec)
// Santa on the cards (or along the bottom edge), entering from side (1 =
// left). Resolves to the direction he left in.
function santaPass(run, S, look, side) {
  return cardPass(run, {
    sprite: S.santa, name: "santa", side, look, pickUp: true,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: [10, -12], strips: S, glow: 110 }), // the shaft ends in his front hand
  });
}

// The sleigh crosses the upper screen once on a gentle arc (fixed to the
// screen), dropping 1–3 gifts onto cards below its path. In snow or at night
// it leaves a short trail of snow dust or golden sparkles.
function sleighPass(run, S, d, look) {
  return flyby(run, {
    sprite: S.sleigh, name: "sleigh", dir: d, frames: 2, frameMs: 300,
    glow: look.glow ? { size: 84, x: 18 } : null, // around Santa in the sleigh
    trail: look.trail ? { colour: look.acc === "snow" ? "#ffffff" : "#ffe6a0" } : null,
    drop: { sprites: [S.gift0, S.gift1, S.gift2], name: "gift" },
  });
}

// Santa (entering from alternate sides on each pass, and only once scrolling
// has settled and no dialog is open), then the sleigh.
async function santaShow(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx);
  run.pass = (run.pass || 0) + 1;
  let d = run.pass % 2 ? 1 : -1;
  if (await run.settle(1500)) d = await santaPass(run, S, look, d);
  if (await run.sleep(2000 + Math.random() * 2000)) await sleighPass(run, S, d, look);
}

// The sleigh far away and small, heading home (the day after).
function sleighHome(run, ctx) {
  const S = sprites(), d = Math.random() < 0.5 ? 1 : -1;
  return flyby(run, {
    sprite: S.sleighFar, name: "sleigh-far", dir: d, ms: 9000, frames: 2, frameMs: 420,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 11 - 5 * t }), // climbing away
    trail: ctx.phase === "night" ? { colour: "#ffe6a0", rear: 3 } : null,
  });
}

// ---- decorations: the tree, the rewards, the wrappings
// While the window plays the calendar's beat, the story's decorations leave
// as soon as the date moves past the lead-up / afterglow (midnight, a preview
// date), not only when the sequence in progress ends; a forced beat keeps them.
function keeper(run) {
  const now = () => { const b = seasonFor(run.owner); return b && b.id === "christmas" ? b : null; };
  const b0 = now(), real = !!b0 && b0.part === run.pick.part && b0.dayIndex === run.pick.dayIndex;
  return () => { if (!real) return true; const b = now(); return !!b && b.part !== "day"; };
}
// Cards in the upper part of the screen, top to bottom, left to right.
function upperCards(cards, minW = 90) {
  return cards.filter((c) => c.width >= minW && c.top < innerHeight * 0.8).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);
}
const TREE_INSET = 10;
const lightsOn = (ctx) => !!ctx && (ctx.phase === "night" || ctx.phase === "dusk" || ctx.family === "fog");
// The tree of this window, on one wide card's top-right corner; data.stage
// is how far it is dressed. Its lights twinkle; at dusk, at night and in fog
// they glow.
function treeFor(run, stage) {
  if (run.xmTree) return run.xmTree.dead ? null : run.xmTree; // made once per window (gone: retired)
  const S = sprites(), all = DECOR.forPass(run.owner), cards = upperCards(all, 150);
  if (all.length < 2 || !cards.length) return null;
  const c = cards[Math.min(cards.length - 1, 1)];
  const sp = (box) => (box.ctx && box.ctx.family === "snow" ? S.treeSnow : S.tree);
  return (run.xmTree = run.decorate({
    id: "xmas-tree", keep: keeper(run), zone: "top-right", w: S.tree.w, h: S.tree.h, inset: TREE_INSET, sink: 3,
    data: { el: c.el, stage },
    pick: (list, d) => list.filter((k) => k.el === d.data.el),
    draw(box) {
      const s = sp(box), st = box.data.stage, glow = st >= 1 && lightsOn(box.ctx);
      box.el.innerHTML = `${glow ? `<div class="glow" style="width:${s.w + 30}px;height:${s.w + 30}px;left:-15px;top:${s.h - s.w - 30}px"></div>` : ""}`
        + `<div style="position:absolute;left:0;top:0;width:${s.w}px;height:${s.h}px;overflow:hidden;transform-origin:50% 100%"><img alt="" src="${s.url}" width="${s.w * s.n}" height="${s.h}" style="transform:translateX(${-2 * st * s.w}px)"></div>`;
      if (st >= 1) {
        const img = box.el.querySelector("img"), at = (k) => ({ transform: `translateX(${-(2 * st + k) * s.w}px)`, easing: "steps(1,end)" });
        run.fx(img, [at(0), at(1), at(0)], { duration: lightsOn(box.ctx) ? 900 : 1400, iterations: Infinity });
      }
    },
    grow: (box) => run.fx(box.el, [{ transform: "scaleY(0)", opacity: 0 }, { transform: "scaleY(1)", opacity: 1 }], { duration: 700, easing: "cubic-bezier(.3,1.4,.6,1)" }),
  }));
}
// Dress the tree one step further (a sparkle round it).
function dressTree(run, d, stage) {
  if (!d || d.dead || d.data.stage >= stage) return;
  d.data.stage = stage;
  DECOR.redraw(d);
  const box = [...d.boxes.values()][0];
  if (!box) return;
  run.fx(box.el, [{ transform: "scale(1,1)" }, { transform: "scale(1.08,.94)", offset: 0.3 }, { transform: "scale(1,1)" }], { duration: 420, easing: "ease-out" });
  for (let i = 0; i < 3; i++) run.later(i * 180, () => puff(run, box.x + box.w / 2, box.y + 6 + i * 12, { parent: d.g, n: 6, spread: 30, colour: i === 0 && stage >= 3 ? "#ffe27a" : "#fff6c8" }));
}

// The rewards on cards the carollers have sung at: data.spots = [{ el (the
// card), frac (along its width), kind }]. Redrawn with the cards.
function rewardsFor(run) {
  if (run.xmRewards) return run.xmRewards.dead ? null : run.xmRewards;
  const S = sprites();
  return (run.xmRewards = run.decorate({
    id: "colinde-rewards", keep: keeper(run), zone: "top", h: S.rewards.h, inset: 6, sink: 2,
    data: { spots: [] },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      const sp = S.rewards;
      box.el.innerHTML = box.data.spots.filter((s) => s.el === box.card.el).map((s) => {
        const left = Math.round(Math.max(0, Math.min(box.w - sp.w, s.frac * box.card.width - 6 - sp.w / 2)));
        return `<div data-reward="${REWARD_KINDS[s.kind]}" style="position:absolute;left:${left}px;top:0;width:${sp.w}px;height:${sp.h}px;overflow:hidden;transform-origin:50% 100%"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="transform:translateX(${-s.kind * sp.w}px)"></div>`;
      }).join("");
    },
  }));
}
// The fraction along card c where a reward may go near x (clear of the tree).
function rewardFrac(run, c, x) {
  let f = (x - c.left) / c.width;
  const t = run.xmTree;
  if (t && !t.dead && t.data.el === c.el) f = Math.min(f, 1 - (TREE_INSET + 48) / c.width);
  return Math.max(0.08, Math.min(0.92, f));
}
// A reward pops onto card c at x (a bounce and a sparkle).
function giveReward(run, c, x, kind) {
  const d = rewardsFor(run);
  if (!d || d.dead) return;
  d.data.spots.push({ el: c.el, frac: rewardFrac(run, c, x), kind });
  DECOR.redraw(d);
  const box = d.boxes.get(c.el), el = box && box.el.lastElementChild;
  if (!el) return;
  run.fx(el, [{ transform: "translateY(-16px) scale(.5)", opacity: 0 }, { transform: "translateY(0) scale(1.15,.85)", opacity: 1, offset: 0.7 }, { transform: "translateY(0) scale(1)", opacity: 1 }], { duration: 520, easing: "ease-out" });
  puff(run, box.x + parseFloat(el.style.left) + 9, box.y + 4, { parent: d.g, n: 5, spread: 20, colour: "#fff3b0" });
}
// The rewards already given on earlier days (n cards), at the window's start.
function earlierRewards(run, n) {
  if (!n || run.xmEarlier) return;
  run.xmEarlier = true;
  const d = rewardsFor(run), t = run.xmTree, cards = upperCards(DECOR.forPass(run.owner), 100);
  if (!d || d.dead) return;
  const pickFrom = cards.filter((c) => !(t && !t.dead && t.data.el === c.el)).concat(cards.filter((c) => t && !t.dead && t.data.el === c.el));
  pickFrom.slice(0, n).forEach((c, i) => d.data.spots.push({ el: c.el, frac: rewardFrac(run, c, c.left + c.width * (0.2 + 0.15 * i)), kind: i % 3 }));
  DECOR.redraw(d);
}
// The wrappings of the opened presents, next to the tree (or on a card of their own).
function wrapsFor(run) {
  if (run.xmWraps) return run.xmWraps.dead ? null : run.xmWraps;
  const S = sprites(), t = run.xmTree, cards = upperCards(DECOR.forPass(run.owner), 100);
  const onTree = t && !t.dead && cards.find((c) => c.el === t.data.el && c.width >= 190);
  const c = onTree || cards.find((k) => !(t && !t.dead && t.data.el === k.el));
  if (!c) return null;
  return (run.xmWraps = run.decorate({
    id: "gift-wraps", keep: keeper(run), zone: onTree ? "top-right" : "top-left", w: S.wraps.w, h: S.wraps.h, inset: onTree ? TREE_INSET + S.tree.w + 2 : 14, sink: 2,
    data: { el: c.el },
    pick: (list, d) => list.filter((k) => k.el === d.data.el),
    draw: (box) => { box.el.innerHTML = `<img alt="" src="${S.wraps.url}" width="${S.wraps.w}" height="${S.wraps.h}">`; },
    grow: (box) => run.fx(box.el, [{ transform: "translateY(-10px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 500, easing: "ease-out" }),
  }));
}
// Decorations of the window, made on its first sequence (and today's step of
// the tree added once, with a sparkle, a moment later).
async function setTheScene(run, p) {
  if (p.tree == null) return;
  const t = treeFor(run, p.tree > 0 && !run.xmTree ? p.tree - 1 : p.tree);
  earlierRewards(run, p.rewards);
  if (p.wraps) wrapsFor(run);
  if (t && t.data.stage < p.tree && (await run.sleep(1600))) dressTree(run, t, p.tree);
}

// ---- the troupe: several characters on the card tops together
// cardPass (core/70-toolkit.js) runs one character; a troupe walks together,
// stops on cards and jumps from card to card one after the other. Same
// rules: card-tied (data-sf-tied), a scroll / resize / dialog (run.halt) ends
// it at once with a hop-out of everyone, footprints in the snow caps and a
// puff on landing; without two cards the actors stroll along the bottom edge
// (data-sf-fixed). (After ignat's cast/onCards; PROMOTE candidate.)
const PAD = 22, GAP = 26;
function troupe(run, tied) {
  const live = new Set();
  const C = { halted: false, done: false, actors: [], hops: null, vw: innerWidth, vh: innerHeight };
  C.actor = (sp, name, o = {}) => {
    const el = run.actor(sp, name);
    el.dataset[tied ? "sfTied" : "sfFixed"] = "";
    const a = { el, sp, w: sp.w, h: sp.h, x: -999, y: -999, d: 1, walk: [], n: 4, speed: o.speed || 62, cycle: o.cycle || 480, who: o.who, strips: null };
    if (o.dress) o.dress(el, a);
    a.strips = el.querySelectorAll("img.st");
    C.actors.push(a);
    return a;
  };
  C.at = (a, x, y) => ({ transform: `translate(${Math.round(x - a.w / 2)}px,${Math.round(y - a.h + 2)}px)` });
  // Animate (transform/opacity); true when finished, false if halted or the window ended.
  C.move = (el, kf, ms, easing = "linear") => new Promise((res) => {
    if (run.dead || C.halted) return res(false);
    const a = run.fx(el, kf, { duration: Math.max(1, ms), easing, fill: "forwards" });
    live.add(a);
    a.finished.then(() => {
      live.delete(a);
      if (C.halted || run.dead) return res(false);
      Object.assign(el.style, kf[kf.length - 1]);
      a.cancel();
      res(true);
    }, () => { live.delete(a); res(false); });
  });
  C.wait = async (ms) => (await run.sleep(ms)) && !C.halted && !run.dead;
  // frame -1 = the walk cycle; { from, n, ms } = a cycle over frames from…from+n-1
  C.pose = (a, frame, dir = a.d) => {
    a.walk.forEach((w) => w.cancel());
    a.walk = [];
    a.d = dir;
    a.el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    a.strips.forEach((img) => {
      if (frame === -1) a.walk.push(run.loop(img, a.w, a.cycle, a.n));
      else if (typeof frame === "object") {
        const k = (f) => ({ transform: `translateX(${-f * a.w}px)` });
        a.walk.push(run.fx(img, [k(frame.from), k(frame.from + frame.n)], { duration: frame.ms, easing: `steps(${frame.n})`, iterations: Infinity }));
      } else img.style.transform = `translateX(${-frame * a.w}px)`;
    });
  };
  C.walk = (a, g, x1) => {
    const d = Math.sign(x1 - a.x) || a.d, x0 = a.x, ms = (Math.abs(x1 - x0) / a.speed) * 1000, step = a.cycle / 2;
    if (ms < 30) { C.pose(a, 6, d); return Promise.resolve(!C.halted && !run.dead); }
    C.pose(a, -1, d);
    if (g && g.c && g.c.cap) for (let t = step / 2; t < ms; t += step) run.later(t, () => { if (!C.halted) CAPS.dent(g.c, x0 + ((x1 - x0) * t) / ms - d * 3); });
    a.x = x1;
    return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], ms).then((ok) => { if (ok) C.pose(a, 6, d); return ok; });
  };
  C.jump = (a, x1, y1, lift, ms) => {
    const x0 = a.x, y0 = a.y, dist = Math.hypot(x1 - x0, y1 - y0);
    C.pose(a, 4, Math.sign(x1 - x0) || a.d);
    const kf = Array.from({ length: 9 }, (_, i) => { const t = i / 8; return C.at(a, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - lift * 4 * t * (1 - t)); });
    a.x = x1;
    a.y = y1;
    return C.move(a.el, kf, ms || Math.min(1300, 420 + dist * 0.7));
  };
  C.land = (a, g) => {
    C.pose(a, 6);
    run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.16,.8)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 240, easing: "ease-out" });
    if (g && g.c && g.c.cap) puff(run, a.x, a.y);
  };
  C.drop = async (a, g, x, d) => {
    a.x = x;
    a.y = g.y;
    C.pose(a, 4, d);
    const ok = await C.move(a.el, [C.at(a, x, -8), C.at(a, x, g.y)], Math.min(1000, 450 + g.y * 0.6), "cubic-bezier(.5,0,1,1)");
    if (ok) C.land(a, g);
    return ok;
  };
  C.exit = (a, d = a.d) => C.jump(a, d > 0 ? C.vw + a.w : -a.w, a.y + 100, 90);
  C.halt = () => {
    if (C.halted) return;
    C.halted = true;
    for (const a of live) { try { a.commitStyles(); } catch (e) { /* not rendered */ } a.cancel(); }
    live.clear();
    C.hops = Promise.all(C.actors.filter((a) => a.el.isConnected).map((a) => {
      return run.fx(a.el, hopOut(a.el), { duration: 350, easing: "ease-out", fill: "forwards" }).finished.catch(() => {});
    }));
  };
  // run.halt() (scroll, resize, dialog) only flags run.halted for us: look every 40 ms.
  C.watch = async () => {
    while (!C.done && !run.dead) {
      if (run.halted) return C.halt();
      if (!(await run.sleep(40))) return;
    }
  };
  return C;
}
// A scene on the cards: route from `side`, script(C, legs, cards); legs null
// without two usable cards (then the actors are fixed to the screen).
// Resolves true if it played to the end.
async function onCards(run, side, script) {
  const cards = DECOR.forPass(run.owner), legs = route(cards, PAD + GAP, innerWidth, innerHeight, side);
  const C = troupe(run, !!legs);
  run.halted = false;
  run.tied = !!legs;
  if (legs) C.watch();
  try {
    await script(C, legs, cards);
  } finally {
    C.done = true;
    if (C.hops) await C.hops;
    for (const a of C.actors) { a.walk.forEach((w) => w.cancel()); a.el.remove(); }
    run.tied = false;
  }
  return !C.halted && !run.dead;
}
// How far behind the leader each member walks: side by side, a little overlap.
const spacing = (widths) => widths.reduce((o, w, k) => (k ? [...o, o[k - 1] + (widths[k - 1] + w) / 2 - 4] : [0]), []);
// Where a member stands (off px behind the leader at x, walking d on leg g), kept on the card.
function slot(g, x, off, d) {
  const lo = g.c.l + PAD, hi = g.c.r - PAD;
  return Math.max(lo, Math.min(hi, x - d * off));
}
// Everyone walks to their place behind the leader at x (together).
const walkAll = (C, team, g, x, d) => Promise.all(team.map((a) => C.walk(a, g, slot(g, x, a.off, d)))).then((r) => r.every(Boolean));
// The troupe's walk along the route; stop(g, x, d, i) on the legs in stopAt.
// The leader lands ahead so the others fit behind; they jump one after the other.
async function troupeRoute(run, C, team, legs, o) {
  const n = team.length, first = legs[0], offs = spacing(team.map((a) => a.w));
  team.forEach((a, k) => { a.off = offs[k]; });
  let d = Math.sign(first.x1 - first.x0) || o.side;
  const ahead = (g, dd) => g.x0 + dd * Math.min(offs[n - 1], Math.abs(g.x1 - g.x0));
  let lead = ahead(first, d);
  const drops = team.map((a, k) => run.sleep(k * 260).then((ok) => ok && C.drop(a, first, slot(first, lead, a.off, d), d)));
  if (!(await Promise.all(drops)).every(Boolean)) return false;
  for (let i = 0; i < legs.length; i++) {
    const g = legs[i];
    d = Math.sign(g.x1 - g.x0) || d;
    if (o.stopAt.includes(i)) {
      const xs = lead + (g.x1 - lead) * (0.45 + Math.random() * 0.2);
      if (!(await walkAll(C, team, g, xs, d))) return false;
      if (o.slip === i && !(await slipOne(run, C, team[n - 1], g, d))) return false;
      if (!(await o.stop(g, xs, d, i))) return false;
      lead = xs;
    } else if (o.slip === i) {
      const xs = lead + (g.x1 - lead) * 0.4;
      if (!(await walkAll(C, team, g, xs, d)) || !(await slipOne(run, C, team[n - 1], g, d))) return false;
      lead = xs;
    }
    if (!(await walkAll(C, team, g, g.x1, d))) return false;
    lead = g.x1;
    const next = legs[i + 1];
    if (!next) break;
    const dn = Math.sign(next.x1 - next.x0) || d, nl = ahead(next, dn);
    const jumps = team.map((a, k) => run.sleep(k * 220).then(async (ok) => {
      if (!ok || C.halted) return false;
      const x1 = slot(next, nl, a.off, dn);
      if (!(await C.jump(a, x1, next.y, 28 + Math.abs(x1 - a.x) * 0.15))) return false;
      C.land(a, next);
      return true;
    }));
    if (!(await Promise.all(jumps)).every(Boolean)) return false;
    lead = nl;
  }
  const exits = team.map((a, k) => run.sleep(k * 200).then((ok) => ok && C.exit(a, d)));
  return (await Promise.all(exits)).every(Boolean);
}
// Without cards: the troupe strolls along the bottom of the screen in a line.
const bottomAt = (a, u) => ({ transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * a.w)}px),calc(100vh - ${a.h}px))` });
async function troupeStroll(run, C, team, side) {
  const ms = Math.min(16000, ((innerWidth + 120) / 60) * 1000);
  const walks = team.map((a, k) => run.sleep(k * 420).then((ok) => {
    if (!ok) return false;
    C.pose(a, -1, side);
    return C.move(a.el, [bottomAt(a, side > 0 ? 0 : 1), bottomAt(a, side > 0 ? 1 : 0)], ms);
  }));
  return (await Promise.all(walks)).every(Boolean);
}
// One slip on the ice: the last one slides with arms out, wobbles, recovers.
async function slipOne(run, C, a, g, d) {
  C.pose(a, 5, d);
  run.fx(a.el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
  const x1 = Math.max(g.c.l + PAD, Math.min(g.c.r - PAD, a.x + d * 30));
  const ok = await C.move(a.el, [C.at(a, a.x, a.y), C.at(a, x1, a.y)], 650, "cubic-bezier(.2,.7,.3,1)");
  a.x = x1;
  return ok && C.wait(250);
}

// ---- little effects around the actors
// The point (viewport px) at px, py of an actor's box (mirrored with it).
function at(a, lx, ly) {
  return { x: a.x - a.w / 2 + (a.d < 0 ? a.w - lx : lx), y: a.y - a.h + 2 + ly };
}
// … and at the centre of art pixel (px, py) of its frame (scale 2, outlined).
const spot = (a, px, py) => at(a, (px + 1) * 2 + 1, (py + 1) * 2 + 1);
// A note rises from x, y and fades (on the stage; card-tied, gone with the pass).
function note(run, C, x, y, i) {
  const S = sprites(), sp = i % 2 ? S.note2 : S.note1, el = run.actor(sp, "note");
  el.dataset.sfTied = "";
  const dx = (Math.random() - 0.5) * 26, at = (t) => ({ transform: `translate(${Math.round(x - sp.w / 2 + dx * t + 4 * Math.sin(t * 6))}px,${Math.round(y - sp.h - 34 * t)}px)`, opacity: t < 0.15 ? t / 0.15 : t > 0.7 ? (1 - t) / 0.3 : 1 });
  C.actors.push({ el, walk: [] }); // removed with the troupe
  C.move(el, Array.from({ length: 7 }, (_, k) => at(k / 6)), 1500 + Math.random() * 400, "ease-out").then(() => el.remove());
}
// Breath in the cold: a small white cloud at the mouth.
const breath = (run, a, mouth) => { const p = spot(a, mouth[0] + 1, mouth[1]); puff(run, p.x, p.y, { n: 3, spread: 7, colour: "#eef3fb", ms: 650 }); };

// ---- the carollers (lead)
const MOUTH = [8, 5]; // a child's mouth (art px of a still frame)
// The star's wear position on the child: its pole's foot in the front hand.
const STAR_AT = [(10 - STAR_FOOT[0]) * 2, (8 - STAR_FOOT[1]) * 2 + 2];
function caroller(run, C, S, who, look) {
  const dr = dressFor(who, look);
  return C.actor(S[dr.key], who === "star" ? "steaua" : "caroller", {
    who,
    speed: 58, cycle: 520,
    dress: (el, a) => {
      if (dr.star) {
        a.star = run.wear(el, S[dr.star], STAR_AT[0], STAR_AT[1], "steaua");
        a.star.style.transformOrigin = `${(STAR_FOOT[0] + 1.5) * 2}px ${(STAR_FOOT[1] + 1) * 2}px`;
        if (look.glow) a.starGlow = run.glow(el.fl, 74, STAR_AT[0] + 15, STAR_AT[1] + 15);
      }
      if (dr.umbrella) LOOKS.dress(run, el, look, { umbrella: [4, -16] });
    },
  });
}
// The song at a card: mouths open, notes rise, the star sways and twinkles;
// breath clouds in the cold. Shorter in a storm.
async function sing(run, C, team, look, ctx, ms) {
  const cold = ctx.band === "freezing" || ctx.band === "cold";
  team.forEach((a, k) => C.pose(a, { from: 6, n: 2, ms: 560 + k * 40 }));
  const star = team.find((a) => a.star);
  if (star) run.fx(star.star, [0, -12, 0, 12, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 1400, iterations: Math.ceil(ms / 1400), easing: "ease-in-out" });
  if (star && star.starGlow) run.fx(star.starGlow, [{ opacity: 0.7 }, { opacity: 1 }, { opacity: 0.7 }], { duration: 700, iterations: Math.ceil(ms / 700) });
  for (let t = 0, i = 0; t < ms; t += 420, i++) {
    const a = team[i % team.length], m = spot(a, MOUTH[0] + 1, MOUTH[1] - 2);
    if (i % 2 === 0) note(run, C, m.x + a.d * 4, m.y, i);
    if (cold && i % 3 === 1) breath(run, a, MOUTH);
    if (star && i % 2 === 1) { const p = at(star, STAR_AT[0] + 15 + (Math.random() - 0.5) * 16, STAR_AT[1] + 15 + (Math.random() - 0.5) * 16); puff(run, p.x, p.y, { n: 3, spread: 14, colour: "#fff3a8", ms: 500 }); }
    if (!(await C.wait(420))) return false;
  }
  team.forEach((a) => C.pose(a, 6));
  return C.wait(200);
}
// One sequence of the lead-up: the carollers come over the cards, sing at
// one or two cards and the cards get their rewards.
async function carols(run, ctx, p) {
  const S = sprites(), look = LOOKS.of(ctx);
  run.xmSide = -(run.xmSide || -1);
  const side = run.xmSide, songMs = look.hurry ? 1700 : 3400;
  await onCards(run, side, async (C, legs) => {
    const team = p.team.map((who) => caroller(run, C, S, who, look));
    if (!legs) return troupeStroll(run, C, team, side);
    const rewarded = new Set(run.xmRewards ? run.xmRewards.data.spots.map((s) => s.el) : []);
    const fresh = legs.map((g, i) => i).filter((i) => !rewarded.has(legs[i].c.el));
    const order = (fresh.length ? fresh : legs.map((g, i) => i)).sort(() => Math.random() - 0.5);
    const stopAt = order.slice(0, Math.min(p.stops, legs.length)).sort((a, b) => a - b);
    const long = legs.map((g, i) => (Math.abs(g.x1 - g.x0) >= 120 ? i : -1)).filter((i) => i >= 0);
    const slip = look.slip && long.length ? long[Math.floor(Math.random() * long.length)] : -1;
    return troupeRoute(run, C, team, legs, {
      side, stopAt, slip,
      stop: async (g, x, d) => {
        if (!(await sing(run, C, team, look, ctx, songMs))) return false;
        if (!rewarded.has(g.c.el)) { rewarded.add(g.c.el); giveReward(run, g.c, x + d * 20, Math.floor(Math.random() * 3)); }
        team.forEach((a) => run.fx(a.el.fr, [{ transform: "translateY(0)" }, { transform: "translateY(-8px)", offset: 0.45 }, { transform: "translateY(0)" }], { duration: 380, delay: 200 + Math.random() * 200, easing: "ease-out" }));
        return C.wait(700);
      },
    });
  });
}

// ---- the dancers (after)
function dancer(run, C, S, who, look) {
  const dr = dressFor(who, look);
  const speed = who === "ursul" ? 52 : who === "capra" ? 64 : 58, cycle = who === "ursul" ? 640 : who === "capra" ? 420 : 520;
  return C.actor(S[dr.key], who, {
    who, speed, cycle,
    dress: (el) => { if (dr.umbrella) LOOKS.dress(run, el, look, { umbrella: [4, -16] }); if (look.glow && who === "drum") run.glow(el.fl, 64, 14, 18); },
  });
}
// The dance at a card: the drum beats, the goat clacks its jaw, hops and
// spins, the bear stomps and turns round (and shakes off the rain).
async function dance(run, C, team, look, ctx, ms) {
  const k = look.hurry ? 0.75 : 1, wet = ctx.family === "rain" || ctx.family === "storm", cold = ctx.band === "freezing" || ctx.band === "cold";
  for (const a of team) {
    if (a.who === "drum") C.pose(a, { from: 6, n: 2, ms: 360 * k });
    else if (a.who === "capra") C.pose(a, { from: 6, n: 2, ms: 300 * k });
    else C.pose(a, { from: 6, n: 2, ms: 800 * k });
  }
  const spin = (a, ms2) => run.fx(a.el.sq, [{ transform: "scaleX(1)" }, { transform: "scaleX(-1)", offset: 0.25 }, { transform: "scaleX(1)", offset: 0.5 }, { transform: "scaleX(-1)", offset: 0.75 }, { transform: "scaleX(1)" }], { duration: ms2, easing: "linear" });
  const hop = (a, hgt, ms2) => run.fx(a.el.fr, [{ transform: "translateY(0)" }, { transform: `translateY(${-hgt}px)`, offset: 0.45 }, { transform: "translateY(0)" }], { duration: ms2, easing: "ease-out" });
  for (let t = 0, i = 0; t < ms; t += 360 * k, i++) {
    for (const a of team) {
      if (a.who === "drum") {
        if (i % 2 === 0) { const p = spot(a, 11, 8); puff(run, p.x, p.y, { n: 2, spread: 10, colour: "#ffe08a", ms: 300 }); }
        if (i % 3 === 0) { const m = spot(a, MOUTH[0] + 1, MOUTH[1] - 3); note(run, C, m.x, m.y, i); }
      } else if (a.who === "capra") {
        if (i % 2 === 0) hop(a, 9, 330 * k);
        if (i % 4 === 1) { const p = spot(a, 12, 9); puff(run, p.x, p.y, { n: 3, spread: 12, colour: "#ffd84a", ms: 380 }); } // the bells
        if (i === 5) spin(a, 700 * k);
      } else {
        if (i % 2 === 0) run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.1,.9)", offset: 0.3 }, { transform: "scale(1,1)" }], { duration: 300, easing: "ease-out" });
        if (i === 3) hop(a, 12, 520 * k);
        if (i === 6) spin(a, 900 * k);
        if (wet && i === 1) { run.fx(a.el.sq, [0, -9, 9, -7, 7, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 600 }); const p = spot(a, 8, 8); puff(run, p.x, p.y, { n: 9, spread: 44, colour: "#9ad0ff", ms: 520 }); }
        if (cold && i % 4 === 2) breath(run, a, [9, 7]);
      }
    }
    if (!(await C.wait(360 * k))) return false;
  }
  team.forEach((a) => C.pose(a, 6));
  return C.wait(300);
}
async function dancers(run, ctx, p) {
  const S = sprites(), look = LOOKS.of(ctx);
  run.xmSide = -(run.xmSide || -1);
  const side = run.xmSide, danceMs = look.hurry ? 2200 : 3600;
  const ok = await onCards(run, side, async (C, legs) => {
    // the costumes go first, the drummer behind them
    const team = p.team.slice(1).map((who) => dancer(run, C, S, who, look)).concat([dancer(run, C, S, p.team[0], look)]);
    if (!legs) return troupeStroll(run, C, team, side);
    const idx = legs.map((g, i) => i).sort(() => Math.random() - 0.5);
    const stopAt = idx.slice(0, Math.min(p.stops, legs.length)).sort((a, b) => a - b);
    const long = legs.map((g, i) => (Math.abs(g.x1 - g.x0) >= 120 ? i : -1)).filter((i) => i >= 0);
    const slip = look.slip && long.length ? long[Math.floor(Math.random() * long.length)] : -1;
    return troupeRoute(run, C, team, legs, { side, stopAt, slip, stop: () => dance(run, C, team, look, ctx, danceMs) });
  });
  if (ok && p.far && !run.xmHome && (await run.sleep(1500))) {
    run.xmHome = true;
    await sleighHome(run, ctx);
  }
}

// ---- one sequence
async function christmas(run, ctx) {
  const p = plan(ctx);
  if (p.show === "santa") {
    if (p.tree != null && (await run.settle(1500))) setTheScene(run, p);
    return santaShow(run, ctx);
  }
  if (!(await run.settle(1500))) return;
  await setTheScene(run, p);
  if (p.show === "carols") await carols(run, ctx, p);
  else await dancers(run, ctx, p);
  await run.sleep(1200);
}

defineSeason({
  id: "christmas",
  name: "Christmas",
  date: DATE.fixed(12, 25),
  parts: { lead: { days: 4 }, after: { days: 3 } },
  snowCaps: true,
  play: christmas,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy" },
    caps: true,
    actor: { name: "Santa", select: '[data-sf-actor="santa"]' },
    flyby: { name: "sleigh", select: '[data-sf-actor="sleigh"]' },
  },
  internals: {
    UPPER, UPPER_B, PASS, SANTA, SNOW_ON, SHADES, overlay, SLEIGH, GIFT, gift, ART, sprites, santaPass, sleighPass,
    XM_PAL, KID_UP, kid, KIDS, drummer, STEAUA, STEAUA_WET, STAR_FOOT, STAR_AT, CAPRA, CAPRA_SNOW, BEAR, BEAR_SNOW,
    TREE, TREE_SNOW, TREE_STAGES, LIGHTS, REWARDS, REWARD_KINDS, WRAPS, plan, santaNight, dressFor, slot, spacing, CAROLLERS, DANCERS,
  },
});
} // end of the show's own code
}

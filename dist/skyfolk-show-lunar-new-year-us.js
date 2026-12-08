// Skyfolk 0.3.0, show file "lunar-new-year-us": built from src/seasons/lunar-new-year-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "lunar-new-year-us";
export const helpers = ["route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, NAMES, PAL, WIND_SWAY, blank, bob, breath, cardPass, cast, castPass, defineSeason, dots, evening, fadeFrame, firstBox, follow, fr, frameHtml, glowHtml, grid, groupPass, lampsLit, lazyArt, legDir, legOnCard, line, onActor, onLeg, out, padTo, pen, puff, px, rise, route, routeVia, shown, smallHours, snowTop, stamp, steadyGlowHtml, stretchLeg, sway, sweat, upperCards, windOf } = K;
{ // the show's own code
// lunar-new-year-us: Lunar New Year in the United States, the first day of the first lunar month (lead-up: two days before, the house swept; on the eve red strips and paper-cuts go up by the door by day and the family sits down to the reunion dinner from dusk; the day: an elder hands a child a red envelope after a bow in the morning, a lion dances to a drum and a dragon on poles follows from the afternoon; after: a married daughter and her husband visit her parents on the second day, then red paper lanterns hang on the cards and a child carries a small one)
//
// One shared show for the Chinese, Vietnamese and Korean American families
// who keep the day. Every card is a house or a stretch of street. Only what
// the sources record (their ids in the show's research notes): the house
// cleaned from top to bottom before the day and the broom then put away
// (s79, s80), red paper-cuts and couplets pasted by the door (s79), the
// reunion dinner of three generations on the eve, a whole fish, dumplings
// and mandarin oranges at a round table (s79, s80), red envelopes from an
// elder for the young in the morning (s79, s80) and the bow to an elder
// (s80), the lion dancing to a drum and the long dragon carried on poles by
// a line of people (s79, s80, s78), no sweeping on the day (s79, s80),
// married daughters visiting their parents on the second day (s79), paper
// lanterns hung and carried (s79, s78). The strips and the paper-cuts are
// plain red shapes with no writing on them; the lion and the dragon are the
// show's own drawing; everyone wears plain present-day clothes. No text,
// no flags, nothing that flashes.
//
// The story, by part and phase (plan() decides; the unit tests pin it down):
//   lead, two days before: the bare door on a card; the parent sweeps over
//     the cards with a broom, the child follows with the bucket; at the door
//     the broom is put away.
//   lead, the eve: in the small hours still the cleaning; by day the parent
//     and the child paste the strips and a paper-cut on the door, one by
//     one; from dusk the round table on a card, the elder and the child
//     seated, the parent bringing the whole fish and sitting down.
//   day: in the small hours the dinner runs on; at dawn and in the morning
//     the elder steps out of the door, the child bows and gets a red
//     envelope; from the afternoon the lion dances at the door to the
//     drummer's beat, then the dragon on its poles comes over the cards.
//   after, the second day: by day the visit (the daughter and her husband
//     at her parents' door, it opens, they go in); from dusk and in the
//     small hours the lanterns. After, the third day: the lanterns.
// Weather (LOOKS on every walker; weatherOf() for the rest): umbrellas in
// rain and storm (not on the lion or the dragon), snow on heads, on the
// lion and on the dragon, a lantern glow at night and in fog, a hurry in
// storms, one slip on ice, breath in a frost, sweat in the heat; the broom
// raises dust only when dry (snow in snowfall, nothing in rain); steam from
// the dishes below the warm band; the lamp over the table and the paper
// lanterns lit at dusk, at night and in fog; the lanterns sway in the wind
// (WIND_SWAY); no dragon on poles in a storm.

// ---- art
const LN_PAL = {
  ...PAL,
  h: "#231d1f", i: "#b9bcc2", m: "#7a2234", c: "#cf2f2a", x: "#e9b43a", z: "#f6d77a", j: "#2f3e5c", t: "#3a3a44", f: "#2f6b4f", p: "#4a6fa5", q: "#c9a35a",
  1: "#eadfca", 2: "#455a6e", 3: "#ffd98a", 4: "#8a4f2a", 5: "#d98a4a", 6: "#f3ead6", 7: "#f08a24", 8: "#dfe3ea", 9: "#ff7a4a",
}; // h black hair, i grey hair, m maroon, c lucky red, x gold, z pale gold, j navy, t dark trousers, f green, p blue, q straw;
// 1 wall, 2 door (slate), 3 warm light, 4 table wood, 5 fish, 6 dumplings, 7 mandarins, 8 china, 9 a lit lantern's paper
// Template capitals → palette letters ({ H: "h", … }); unknown capitals clear.
const tint = (frames, map) => frames.map((f) => f.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));
const WALK = 4, JUMP = 4, SLIP = 5, STAND = 6, ACT = 7;

// Grown-ups, 12 × 17, facing right: H hair, C top, L trousers, B shoes.
// Front hand (9, 9). Frames: walk 0–3, jump 4, slip 5, stand 6, act 7 (the
// front arm up and forward: pasting, handing over, a drumstick up).
const AD_TOP = ["....HHHH....", "...HHHHHH...", "...HHsssss..", "...Hssskss..", "...HHsssss..", "....ssss....", "...CCCCCC...", "..CCCCCCCC..", "..CCCCCCCs..", "..sCCCCCC...", "...CCCCCC...", "...LLLLLL..."];
const AD_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"],
  ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."], ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
];
const AD_ARMS = [
  {}, { 8: "..CCCCCCCC..", 9: ".sCCCCCC...." }, {}, { 8: "..CCCCCCCC..", 9: ".sCCCCCC...." }, { 6: ".s.CCCCCC.s.", 7: "..CCCCCCCC.." },
  { 8: "sCCCCCCCCCCs", 9: "...CCCCCC..." }, {}, { 6: "...CCCCCC.s.", 7: "..CCCCCCCs..", 8: "..CCCCCCC..." },
];
const adult = (top) => AD_LEGS.map((legs, i) => [".".repeat(12), ...fr(top, AD_ARMS[i]), ...legs]);
const ADULT = adult(AD_TOP);
const LONG_HAIR = adult(fr(AD_TOP, { 5: "...Hssss....", 6: "..HHCCCCC...", 7: "..HCCCCCCC.." })); // the daughter: hair to the shoulders
// The child, 10 × 14: H hair, C jacket, L trousers, B shoes. Front hand (8, 8).
// Frames: walk 0–3, jump 4, slip 5, stand 6, bow 7 (head down, hands together).
const KID_TOP = ["...HHHH...", "..HHHHHH..", "..HHssss..", "..Hssskss.", "..Hsssss..", "...ssss...", "..CCCCCC..", "..CCCCCCs.", "..sCCCC...", "...LLLL..."];
const KID_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."], ["..LL..LL..", "..LL...LL.", "..BB...BBB"], ["...LLL....", "....LL....", "....BBB..."],
  [".LL...LL..", ".BB....BB.", ".........."], ["LL......LL", "LL......LL", "BB......BB"], ["..LL..LL..", "..LL..LL..", ".BBB..BBB."],
];
const KID_ARMS = [{}, { 7: "..CCCCCCC.", 8: ".sCCCC...." }, {}, { 7: "..CCCCCCC.", 8: ".sCCCC...." }, { 6: "s.CCCCCC.s", 7: ".CCCCCCCC." }, { 7: "sCCCCCCCCs", 8: "...CCCC..." }, {}];
const KID_BOW = ["..........", "..........", "...HHHH...", "..HHHHHH..", "..HHHHHHs.", "..CCHHsss.", "..CCCCss..", "..CCCCCC..", "..CCCCCs..", "..CCCCCs..", "...LLLL...", "..LL..LL..", "..LL..LL..", ".BBB..BBB."];
const KID = [...KID_LEGS.map((legs, i) => [".".repeat(10), ...fr(KID_TOP, KID_ARMS[i]), ...legs]), KID_BOW];
// Who is who (plain clothes; the day's are new and brighter).
const PEOPLE = {
  elder: [ADULT, { H: "i", C: "m", L: "t", B: "k" }],
  parent: [ADULT, { H: "h", C: "f", L: "j", B: "k" }],
  kid: [KID, { H: "h", C: "p", L: "j", B: "k" }],
  kidNew: [KID, { H: "h", C: "c", L: "j", B: "k" }], // the child on the day
  daughter: [LONG_HAIR, { H: "h", C: "u", L: "t", B: "k" }],
  husband: [ADULT, { H: "a", C: "f", L: "j", B: "k" }],
};
const people = (who) => tint(PEOPLE[who][0], PEOPLE[who][1]);

// The drummer, 15 × 17: a grown-up with a red drum on a strap at the waist;
// the stick rests (walk), is up (act, 7) or on the skin (stand, 6).
const DRUM = [".8888.", "xxxxxx", "cccccc", "cxccxc", "xxxxxx"];
const DRUMMER = tint(ADULT, { H: "h", C: "r", L: "j", B: "k" }).map((f, i) => {
  let g = stamp(padTo(f, 15), DRUM, 8, 9);
  if (i === STAND) g = dots(g, [[11, 8, "l"], [12, 7, "l"], [13, 6, "l"]]);
  else if (i === ACT) g = dots(g, [[11, 5, "l"], [11, 4, "l"], [11, 3, "l"]]);
  else g = dots(g, [[13, 8, "l"], [14, 7, "l"]]);
  return g;
});

// The lion, 24 × 16: a round red head with a gold rim, an eye and an open
// mouth, a white fringe; the red cloth back with gold scales and a white
// hem; the two dancers' legs under it (navy trousers). Frames: walk 0–3,
// jump 4, slip 5, the head nodding down (6) and low (7) to the drum.
const LION_HEAD = [
  "....xxxxx....", "..xxcccccxx..", ".xcccccccccx.", "xccwwcnnkccx.", "xcccccnnnccxx", "xccccccccxxxx",
  "xcccccccxnnnn", ".wccccccxkkkk", ".wwwwwwwxxxxx", "..w.w.w.w.w..",
];
const LION_BACK = [".ccccccccccc", "cxccxccxccxc", "cccccccccccc", "ccxccxccxccc", "cccccccccccc", "wwwwwwwwwwww", "w.w.w.w.w.w."];
const HEAD_X = 11;
const LION_TOP = stamp(stamp(blank(24, 10), LION_BACK, 0, 3), LION_HEAD, HEAD_X, 0);
const LION_STEP = [[0, 1], [0, 0], [1, 0], [0, 0]]; // per walk frame: how far each pair of legs reaches
function lionLegs(f) {
  const g = grid(24, 6), [P, , V] = pen(g);
  const pair = (x, s, tuck, splay) => {
    const bot = tuck ? 2 : 4;
    for (const lx of [x - s - splay, x + 4 + s + splay]) { V(lx, 0, bot, "j"); V(lx + 1, 0, bot, "j"); P(lx, bot + 1, "k"); P(lx + 1, bot + 1, "k"); P(lx + 2, bot + 1, "k"); }
  };
  const [s1, s2] = f < WALK ? LION_STEP[f] : [0, 0];
  pair(2, s1, f === JUMP, f === SLIP ? 2 : 0);
  pair(15, s2, f === JUMP, f === SLIP ? 2 : 0);
  return out(g);
}
// The whole lion with its head (the columns from HEAD_X on) lowered k rows over the front legs.
function lionFrame(f, k) {
  const rows = [...LION_TOP, ...lionLegs(f)];
  if (!k) return rows;
  return rows.map((r, y) => {
    const src = y - k >= 0 && y - k < LION_HEAD.length ? LION_HEAD[y - k] : "";
    const back = y < LION_TOP.length ? LION_TOP[y].slice(0, HEAD_X) + ".".repeat(24 - HEAD_X) : r;
    return [...back].map((ch, x) => { const h = src[x - HEAD_X]; return x >= HEAD_X && h && h !== "." ? h : ch; }).join("");
  });
}
const LION = [0, 1, 2, 3, 4, 5].map((f) => lionFrame(f, 0)).concat([lionFrame(STAND, 1), lionFrame(STAND, 2)]);

// The dragon on its poles, 48 × 26: a red body with a gold ridge and a pale
// gold belly in a wave that moves along it frame by frame, a head with a
// white beard at the front, a tail fin at the back, held up on three poles
// by three carriers in red shirts. Frames: walk 0–3, jump 4, slip 5.
const DRAGON_HEAD = [
  "...xx...", "..xccx..", ".xcccccc", "xccnkccc", "ccccccxx", "cccccc..", "ccccxxxx", "wwwwww..", ".w.w.w..",
];
const CARRIERS = [9, 23, 37];
// One carrier at column cx (the pole at cx + 2, held up in the front hand); k: out of step with the next.
function carrier(g, cx, f, k) {
  const [P, H, V] = pen(g), y0 = f === JUMP ? 9 : 11;
  P(cx + 2, y0 + 3, "s"); P(cx + 2, y0 + 4, "r"); P(cx + 2, y0 + 5, "r");
  H(cx - 2, cx + 1, y0 + 1, "h"); H(cx - 2, cx + 1, y0 + 2, "h");
  P(cx - 2, y0 + 3, "h"); P(cx - 1, y0 + 3, "s"); P(cx, y0 + 3, "k"); P(cx + 1, y0 + 3, "s"); H(cx - 1, cx + 1, y0 + 4, "s");
  for (let y = y0 + 5; y <= y0 + 8; y++) H(cx - 2, cx + 1, y, "r");
  H(cx - 2, cx + 1, y0 + 9, "j");
  const s = f < WALK ? ((f + k) % 2 ? 1 : 0) : f === SLIP ? 2 : 0, bot = f === JUMP ? y0 + 12 : y0 + 13;
  for (const lx of [cx - 2 - s, cx + s]) { V(lx, y0 + 10, bot, "j"); P(lx, bot + 1, "k"); P(lx + 1, bot + 1, "k"); }
}
function dragonFrame(f) {
  const g = grid(48, 26), [P, H, V] = pen(g), ph = f < WALK ? (f * Math.PI) / 2 : f === JUMP ? 0 : Math.PI;
  const mid = (x) => Math.round(4 + 2 * Math.sin((x / 13) * Math.PI + ph) * (x < 6 ? x / 6 : 1));
  for (let x = 2; x < 41; x++) {
    const y = mid(x), thin = x < 6 ? 1 : 0;
    if (x % 2 === 0 && x > 4) P(x, y - 3, "x");
    V(x, y - 2 + thin, y + 1, "c");
    if ((x + y) % 4 === 0 && !thin) P(x, y - 1, "x");
    P(x, y + 2 - thin, "z");
  }
  H(0, 2, mid(2) - 2, "x"); H(0, 1, mid(2) + 1, "x"); // the tail fin
  const hy = mid(40) - 4;
  DRAGON_HEAD.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== ".") P(40 + x, hy + y, ch); }));
  CARRIERS.forEach((cx, k) => {
    V(cx + 2, mid(cx + 2) + 3, (f === JUMP ? 9 : 11) + 2, "a");
    carrier(g, cx, f, k);
  });
  return out(g);
}
const DRAGON = [0, 1, 2, 3, 4, 5].map(dragonFrame);

// Carried things: the broom (its straw at the feet), the bucket, the paste
// brush, the rolled red strips, the whole fish on its platter, a red
// envelope, a small paper lantern on a stick (unlit, lit).
const BROOM = ["a.......", ".a......", "..a.....", "...a....", "....a...", ".....a..", "....qqq.", "...qqqqq", "...qqqqq", "..qqqqqq"];
const BUCKET = [".kkkk.", "k....k", "pppppp", ".pppp.", ".pppp."];
const BRUSH = ["..b", ".b.", "nn."];
const STRIPS = ["xccccx", "cccccc", "xccccx"];
const FISH_DISH = [".5555..5", "555k5555", ".5555..5", "88888888"];
const ENVELOPE = ["cccc", "cxxc", "cccc"];
const lanternStick = (lit) => {
  const g = grid(10, 13), [P, H, V] = pen(g), body = lit ? "9" : "c";
  line(g, 0, 12, 5, 1, "a"); H(5, 7, 0, "a"); V(7, 1, 2, "k");
  H(6, 8, 3, "x"); for (let y = 4; y <= 6; y++) H(5, 9, y, body);
  if (lit) P(7, 5, "z");
  H(6, 8, 7, "x"); P(7, 8, "x");
  return out(g);
};

// The door in a bit of wall, 20 × 24: bare (0), the first strip beside it
// (1), both strips (2), the banner over it (3), the paper-cut on the door
// (a diamond, 4); the door open on a warm light (5).
// The strips and the paper-cuts are plain red, with no writing.
const DOOR_BARE = [
  "a".repeat(20), "a".repeat(20), ...Array.from({ length: 21 }, (_, i) => (i < 3 ? "1".repeat(20) : `111111${i === 12 ? "222222x2" : "22222222"}111111`)), "l".repeat(20),
];
const STRIP = (g, x) => { for (let y = 6; y <= 20; y++) g = dots(g, [[x, y, "c"], [x + 1, y, "c"], [x + 2, y, y === 6 || y === 20 ? "x" : "d"]]); return g; };
const BANNER = (g) => dots(g, [...Array.from({ length: 12 }, (_, i) => [4 + i, 3, "c"]), ...Array.from({ length: 12 }, (_, i) => [4 + i, 4, i === 0 || i === 11 ? "x" : "c"])]);
const CUT = ["..cc..", ".cccc.", "cc..cc", "c.cc.c", "cc..cc", ".cccc.", "..cc.."]; // a diamond paper-cut, its holes showing the door
const CUTS = (g) => stamp(g, CUT, 7, 8);
const DOOR_STAGES = [DOOR_BARE];
DOOR_STAGES.push(STRIP(DOOR_STAGES[0], 2));
DOOR_STAGES.push(STRIP(DOOR_STAGES[1], 15));
DOOR_STAGES.push(BANNER(DOOR_STAGES[2]));
DOOR_STAGES.push(CUTS(DOOR_STAGES[3]));
const DOOR_OPEN = STRIP(STRIP(BANNER(DOOR_BARE), 2), 15).map((r, y) => (y >= 5 && y <= 22 ? r.slice(0, 6) + "2" + "3333333" + r.slice(14) : r));
const DOOR = [...DOOR_STAGES, DOOR_OPEN];
const BARE = 0, DECKED = 4, OPEN = 5;

// The round table, 40 × 20, the family seated behind it as busts: the elder
// (left), the parent (middle), the child (right). On the red cloth the whole
// fish, a bowl of dumplings and the mandarins. Frames: all seated with the
// fish (0); the parent's place empty and no fish yet (1).
const BUST = ["..HHHHH..", ".HHHHHHH.", ".HsssssH.", ".sksssks.", "..sssss..", "...sss...", ".CCCCCCC.", "CCCCCCCCC", "CCCCCCCCC"];
const SEATS = [[1, 1, { H: "i", C: "m" }], [15, 0, { H: "h", C: "f" }], [29, 3, { H: "h", C: "p" }]];
function tableFrame(parent) {
  let g = blank(40, 20);
  SEATS.forEach(([x, y, map], k) => { if (k !== 1 || parent) g = stamp(g, tint([BUST], map)[0], x, y); });
  g = stamp(g, ["6.6.6", "88888", ".888."], 10, 7);
  g = stamp(g, [".7.7.", "77777"], 24, 8);
  if (parent) g = stamp(g, FISH_DISH, 16, 6);
  g = stamp(g, [`.${"c".repeat(38)}.`, "c".repeat(40), `d${"c".repeat(38)}d`, `..${"d".repeat(36)}..`], 0, 10);
  for (let y = 14; y < 19; y++) g = dots(g, [[19, y, "4"], [20, y, "4"]]);
  return stamp(g, ["44444444444"], 15, 19);
}
const TABLE = [tableFrame(true), tableFrame(false)];
const SEATED = 0, AWAY = 1;
const STEAM = [".i.", "i..", ".i.", "..i", ".i."];

// The paper lanterns: a line between two poles, 40 × 20, and one lantern,
// 7 × 9 (unlit, lit), hung from it three times.
const lineRow = (x) => 1 + Math.round(2 * Math.sin((x / 39) * Math.PI)); // the string's row at column x
const LINE = (() => {
  const g = grid(40, 20), [P, , V] = pen(g);
  V(0, 0, 19, "a"); V(39, 0, 19, "a"); P(1, 0, "a"); P(38, 0, "a");
  for (let x = 1; x < 39; x++) P(x, lineRow(x), "k");
  return out(g);
})();
const LANTERN_AT = [9, 20, 31]; // their middle columns on the line
const LANTERN = [
  ["...k...", ".xxxxx.", "ccdcdcc", "cdcdcdc", "ccdcdcc", ".xxxxx.", "...x...", "...x...", "..x.x.."],
  ["...k...", ".xxxxx.", "99z9z99", "9z9z9z9", "99z9z99", ".xxxxx.", "...x...", "...x...", "..x.x.."],
];

const LN = (frames, o = {}) => ({ frames, pal: LN_PAL, ...o });
const snowOf = (frames) => LN(snowTop(frames, { rel: true }), { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, LN(people(who))], [`${who}Snow`, snowOf(people(who))]])),
  drummer: LN(DRUMMER), drummerSnow: snowOf(DRUMMER), lion: LN(LION), lionSnow: snowOf(LION), dragon: LN(DRAGON), dragonSnow: snowOf(DRAGON),
  broom: LN([BROOM]), bucket: LN([BUCKET]), brush: LN([BRUSH]), strips: LN([STRIPS]), fish: LN([FISH_DISH]), envelope: LN([ENVELOPE]),
  stick: LN([lanternStick(false)]), stickLit: LN([lanternStick(true)]),
  door: LN(DOOR), table: LN(TABLE), steam: LN([STEAM], { ring: false }), line: LN([LINE]), lantern: LN(LANTERN),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
function weatherOf(ctx) {
  const f = ctx.family;
  return {
    dust: f === "snow" ? "snow" : f === "rain" || f === "storm" ? null : "dust", // what the broom raises
    steam: !(ctx.band === "warm" || ctx.band === "hot"),
    lit: lampsLit(ctx), // the lamp over the table, the paper lanterns
    dragon: f !== "storm",
    wind: windOf(ctx),
  };
}
// The scene, the door's stage as the sequence starts and who wears the day's new clothes.
function plan(ctx) {
  const eve = evening(ctx), small = smallHours(ctx), day = !eve && !small;
  const at = (scene, door, o = {}) => ({ scene, door, ...o });
  if (ctx.part === "lead") {
    if ((ctx.daysToDay || 2) >= 2 || small) return at("clean", BARE);
    return day ? at("paste", BARE) : at("reunion", DECKED);
  }
  if (ctx.part === "day") {
    if (small) return at("reunion", DECKED);
    const ph = ctx.phase;
    return ph === "dawn" || ph === "morning" ? at("envelopes", DECKED, { best: true }) : at("dance", DECKED, { best: true });
  }
  if ((ctx.daysFromDay || 1) <= 1) return day ? at("visit", DECKED) : at("lanterns", DECKED);
  return at("lanterns", DECKED);
}
// The decorations each scene keeps beside the door (the others leave when the scene changes inside a window).
const SCENERY = { clean: [], paste: [], reunion: ["table"], envelopes: [], dance: [], visit: [], lanterns: ["lanterns"] };

// ---- the scenery: the door on one card, the table or the lanterns on another
const D = (run) => (run.lnD = run.lnD || {});
// Text and icons on the view (viewport rects): what a thing standing on a
// card must leave readable on the card above it (its title, its value).
// A control a card's value is set on counts too: a range input, anything with
// the slider role, a slider element and a slider bar (on the test dashboard a
// tile's div.sl, a player's volume span.tr).
const SLIDER_CLASSES = ["sl", "slider", "tr"];
const INK_TAGS = new Set(["svg", "img", "canvas", "video", "input", "ha-icon", "ha-state-icon", "ha-svg-icon", "ha-slider", "ha-control-slider"]);
const isInk = (n, tag) => n.nodeType === 1 && (INK_TAGS.has(tag) || /-slider$/.test(tag) || n.getAttribute("role") === "slider" || SLIDER_CLASSES.some((k) => n.classList.contains(k)));
function inkRects(run, root) {
  const out = [], stack = [root || document.body], r = document.createRange();
  for (let seen = 0; stack.length && seen < 8000; seen++) {
    const n = stack.pop();
    if (n.nodeType === 3) {
      if (!n.data.trim()) continue;
      r.selectNodeContents(n);
      for (const b of r.getClientRects()) if (b.width && b.height) out.push(b);
      continue;
    }
    if (n.nodeType !== 1 && n.nodeType !== 11) continue;
    const tag = n.localName;
    if (n === run.owner || tag === "style" || tag === "script" || tag === "template" || (n.id && [NAMES.decor, NAMES.show, NAMES.layer].includes(n.id))) continue;
    if (isInk(n, tag)) { const b = n.getBoundingClientRect(); if (b.width && b.height) out.push(b); continue; }
    if (n.shadowRoot) stack.push(n.shadowRoot);
    for (let c = n.lastChild; c; c = c.previousSibling) stack.push(c);
  }
  return out;
}
// The ink (inkRects) under the box x0 … x1, y0 … y1, in px², pad px wider on each side.
function coverOf(ink, x0, x1, y0, y1, pad = 3) {
  let cover = 0;
  for (const b of ink) {
    const dx = Math.min(x1 + pad, b.right) - Math.max(x0 - pad, b.left), dy = Math.min(y1, b.bottom) - Math.max(y0, b.top);
    if (dx > 0 && dy > 0) cover += dx * dy;
  }
  return cover;
}
// Shares 0 … 1 of a span in n steps, from the left, the right or the middle out.
function spotOrder(n, from) {
  const ts = [...Array(n + 1).keys()].map((k) => k / n);
  return from === "right" ? ts.reverse() : from === "mid" ? ts.sort((a, b) => Math.abs(a - 0.5) - Math.abs(b - 0.5)) : ts;
}
// The first place, in the order of the cards in list (on each from the
// left, from the right with o.from "right", from the middle out with "mid"),
// where a w × h box standing on a card (sunk o.sink px, o.inset px in from
// its sides) covers no text or icon; else the least covered one. o.avoid:
// [{ el, l, r }], spans of a card already taken. → { el, at (the box's
// middle as a share of the card's width), cover, l, r }, or null.
function clearSpot(run, list, w, h, o = {}) {
  const inset = o.inset || 0, sink = o.sink || 0, pad = 3, ink = list.length ? inkRects(run, DECOR.forDecor(run.owner).root) : [];
  let best = null;
  for (const c of list) {
    const span = c.width - 2 * inset - w, y0 = c.top + sink - h - pad, y1 = c.top + sink;
    if (span < 0) continue;
    const n = Math.max(2, Math.round(span / 8));
    for (const t of spotOrder(n, o.from)) {
      const x0 = c.left + inset + span * t, x1 = x0 + w;
      if ((o.avoid || []).some((a) => a.el === c.el && x0 < a.r + 8 && x1 > a.l - 8)) continue;
      const cover = coverOf(ink, x0, x1, y0, y1, pad);
      if (!best || cover < best.cover) best = { el: c.el, at: (x0 + w / 2 - c.left) / c.width, cover, l: x0, r: x1 };
      if (!cover) return best;
    }
  }
  return best;
}
// A place for each thing, kept by its card's element for the window: the
// door on the first upper card the walkers can reach, the table or the
// lanterns on the next one (or the door's card, beside the door, when it is
// wide enough); on each card where it leaves the text above it readable.
function cardFor(run, kind) {
  const C = (run.lnCards = run.lnCards || {});
  if (C[kind] && DECOR.forDecor(run.owner).some((c) => c.el === C[kind].el)) return C[kind];
  const S = sprites(), up = upperCards(DECOR.forDecor(run.owner), 120, 0.85), door = C.door && C.door.el;
  const walked = new Set(DECOR.forPass(run.owner).filter((k) => k.room >= 60).map((k) => k.el)), near = (k) => walked.has(k.el);
  const list = kind === "door" ? [...up.filter(near), ...up.filter((k) => !near(k))]
    : [...up.filter((k) => k.el !== door && near(k)), ...up.filter((k) => k.el !== door && !near(k)), ...up.filter((k) => k.el === door && k.width >= 230)];
  const [w, h] = kind === "door" ? [S.door.w, S.door.h] : [Math.max(S.table.w, S.line.w), Math.max(S.table.h, S.line.h)];
  return (C[kind] = clearSpot(run, list, w, h, { inset: 16, sink: 2, from: kind === "door" ? "right" : "left", avoid: C.door ? [C.door] : [] }));
}
// Show frame f of a decoration by a soft cross-fade of ms (never a cut). → Promise (false once gone).
const setThing = (run, kind, f, ms = 600) => fadeFrame(run, D(run)[kind], f, ms, "frame");
// The pasting the date has seen: the strips stay up once they are up.
const dateKey = (ctx) => (ctx.date ? `${ctx.date.getFullYear()}-${ctx.date.getMonth()}-${ctx.date.getDate()}` : "");
function doorOn(run, ctx, p) {
  const S = sprites(), d = D(run).door, pasted = run.owner && run.owner.lnPasted === dateKey(ctx);
  const f = p.scene === "paste" && pasted ? DECKED : p.door;
  if (d && !d.dead) { setThing(run, "door", f); return d; }
  const at = cardFor(run, "door");
  if (!at) return null;
  return (D(run).door = run.decorate({
    id: "door", zone: "centre-top", at: at.at, w: S.door.w, h: S.door.h, inset: 16, sink: 2, data: { el: at.el, frame: f },
    pick: (cards, dd) => cards.filter((k) => k.el === dd.data.el),
    draw: (box) => {
      const k = box.data.frame;
      box.el.innerHTML = (k === OPEN && lampsLit(box.ctx) ? steadyGlowHtml(30, S.door.w / 2, S.door.h * 0.55) : "") + frameHtml(S.door, k, 0, 0, { foot: true, attrs: `data-door data-frame="${k}"` });
    },
  }));
}
function tableOn(run, ctx, frame) {
  const S = sprites(), d = D(run).table;
  if (d && !d.dead) { setThing(run, "table", frame); return d; }
  const at = cardFor(run, "other");
  if (!at) return null;
  return (D(run).table = run.decorate({
    id: "table", zone: "centre-top", at: at.at, w: S.table.w, h: S.table.h, inset: 16, sink: 2, data: { el: at.el, frame },
    pick: (cards, dd) => cards.filter((k) => k.el === dd.data.el),
    draw: (box) => {
      const k = box.data.frame, lit = weatherOf(box.ctx).lit;
      box.el.innerHTML = (lit ? steadyGlowHtml(Math.round(S.table.w * 1.3), S.table.w / 2, 4, { opacity: 0.9 }) : "") + frameHtml(S.table, k, 0, 0, { foot: true, attrs: `data-table data-frame="${k}"` });
    },
  }));
}
function lanternsOn(run, ctx) {
  const S = sprites(), d = D(run).lanterns;
  if (d && !d.dead) return d;
  const at = cardFor(run, "other");
  if (!at) return null;
  return (D(run).lanterns = run.decorate({
    id: "lanterns", zone: "centre-top", at: at.at, w: S.line.w, h: S.line.h, inset: 16, sink: 2, data: { el: at.el },
    pick: (cards, dd) => cards.filter((k) => k.el === dd.data.el),
    draw: (box) => {
      const w = weatherOf(box.ctx), f = w.lit ? 1 : 0, sp = S.lantern;
      box.el.innerHTML = frameHtml(S.line, 0, 0, 0, { attrs: "data-line" }) + LANTERN_AT.map((cx, i) => {
        const x = (cx + 1) * 2 + 1 - sp.w / 2, y = (lineRow(cx) + 1) * 2;
        return (w.lit ? glowHtml(30, x + sp.w / 2, y + sp.h * 0.45) : "") + frameHtml(sp, f, x, y, { attrs: `data-lantern="${i}" data-frame="${f}"`, style: "transform-origin:50% 0" });
      }).join("");
      box.el.querySelectorAll("[data-lantern]").forEach((el) => sway(el, w.wind, { k: 0.8 }));
    },
  }));
}
function scenery(run, ctx, p) {
  for (const k of ["table", "lanterns"]) {
    const d = D(run)[k];
    if (d && !d.dead && !SCENERY[p.scene].includes(k)) { DECOR.retire(d); D(run)[k] = null; }
  }
  doorOn(run, ctx, p);
  if (p.scene === "reunion") tableOn(run, ctx, AWAY);
  if (p.scene === "lanterns") lanternsOn(run, ctx);
}

// ---- the walkers
// How each walker wears the shared looks: no umbrella or lantern glow for the lion.
const FIT = {
  adult: { umbrella: [4, -16], mouth: [6, 10], glow: 80 }, kid: { umbrella: [2, -18], mouth: [4, 10], glow: 70 },
  drummer: { umbrella: [4, -16], mouth: [6, 10], glow: 80 }, lion: { brow: [14, 8], mouth: [20, 12] },
};
const HOLD = { broom: [16, 14], bucket: [12, 14], brush: [16, 10], strips: [12, 14], fish: [10, 14], envelope: [14, 14], stick: [16, -8], stickLit: [16, -8] };
function dress(run, el, look, who, prop) {
  const S = sprites(), fit = FIT[who] || (who === "kid" || who === "kidNew" ? FIT.kid : FIT.adult);
  LOOKS.dress(run, el, look, { ...fit, strips: { snow: S[`${who}Snow`] } });
  if (prop) run.wear(el, S[prop], HOLD[prop][0], HOLD[prop][1], prop);
}
const putDown = (a, prop) => { const img = a.el.querySelector(`img[data-look="${prop}"]`); if (img) img.remove(); };
// A group over the cards on a route that passes o.decor's card; at it,
// o.stop(L, j, box, C, M) → a groupPass stop (or null). o.cast: [{ who,
// name, prop }, …], the first leads. Without two cards they walk along the bottom
// of the screen (o.edge(C, M): a stop there, or none); o.any(L, C, M): the
// stop where the route misses the thing's card. → { ok, met }.
async function walk(run, ctx, o) {
  const r = { ok: false, met: false };
  if (!(await run.settle(1500))) return r;
  const S = sprites(), look = LOOKS.of(ctx), side = run.lnSide, k = look.hurry ? LOOKS.HURRY : 1;
  const room = S.parent.h + (look.acc === "umbrella" ? 18 : 4), cards = DECOR.forPass(run.owner).filter((c) => c.room >= room);
  const box = o.decor && !o.decor.dead ? firstBox(o.decor) : null;
  const legs = box ? routeVia(run, { cards, side, max: 4, want: new Set([box.card.el]) }) : undefined;
  r.ok = await castPass(run, { side, cards, legs, speed: (o.speed || 60) * k, cycle: 480 / k, stand: STAND, halt: (C) => C.actors.forEach((a) => C.pose(a, STAND)) }, async (C, L) => {
    const M = o.cast.map(({ who, name, prop }, i) => ({ i, who, a: C.actor(S[who], name, { dress: (el) => dress(run, el, look, who, prop) }) }));
    if (o.ready) o.ready(C, M);
    if (o.follow) o.follow(C, M);
    const j = L && box ? legOnCard(L, box.card.el) : -1;
    const s = j >= 0 && o.stop ? o.stop(L, j, box, C, M) : L && o.any ? o.any(L, C, M) : !L && o.edge ? o.edge(C, M) : null;
    r.met = !!s && j >= 0;
    return groupPass(C, L, M, { side, gap: o.gap || 30, stops: s ? [s] : [], stand: STAND, edge: 20, slip: look.slip && { who: (m) => m.i === 0, frame: SLIP }, ...(s && s.opts) });
  });
  return r;
}
// A stop in the middle of the second leg (the first when there is one).
const midway = (L, action) => { const k = Math.min(1, L.length - 1), g = L[k]; return { leg: k, x: (g.x0 + g.x1) / 2, action }; };
// x on leg g, the leg first made long enough to reach it.
const reach = (g, x, back = 60, ahead = 24) => { const d = legDir(g); stretchLeg(g, x - d * back, x + d * ahead); return onLeg(g, x); };
// A stop in front of the thing on the leg: the leader off px before its middle.
const before = (L, j, box, off, action, opts) => { const g = L[j], d = legDir(g); return { leg: j, x: reach(g, box.x + box.w / 2 - d * off), action, opts }; };
// Where the group M (cast: what each holds) stands on leg j, the leader at x
// and each other gap px behind the one before: on its card the place nearest
// x where none of them (what they hold too) covers text or an icon on the
// card above; else the least covered one. → a groupPass stop.
function clearStop(run, L, j, M, cast, x, gap, action) {
  const S = sprites(), g = L[j], d = legDir(g), c = g.c;
  if (!c) return { leg: j, x: onLeg(g, x), action };
  const lo = c.l + 26, hi = c.r - 26, ink = inkRects(run, DECOR.forDecor(run.owner).root);
  const reachOf = M.map((m, i) => { // half its width (what it holds on its front side) and its height
    const p = cast[i] && cast[i].prop, hd = p && HOLD[p], sp = p && S[p];
    return { half: Math.max(m.a.w / 2, hd && sp ? hd[0] + sp.w - m.a.w / 2 : 0), h: Math.max(m.a.h, hd && sp ? m.a.h - hd[1] : 0) };
  });
  const xs = [x];
  for (let v = lo; v <= hi; v += 6) xs.push(v);
  xs.sort((a, b) => Math.abs(a - x) - Math.abs(b - x));
  let best = null;
  for (const v of xs) {
    const at = M.map((m, i) => v - d * gap * i);
    if (at.some((u) => u < lo || u > hi)) continue;
    const cover = at.reduce((t, u, i) => t + coverOf(ink, u - reachOf[i].half, u + reachOf[i].half, g.y - reachOf[i].h, g.y), 0);
    if (!best || cover < best.cover) best = { x: v, cover };
    if (!cover) break;
  }
  const v = best ? best.x : x;
  stretchLeg(g, v - d * (gap * (M.length - 1) + 30), v + d * 24);
  return { leg: j, x: onLeg(g, v), action };
}

// ---- the scenes
// Two days before: the parent sweeps, dust (or snow) rising from the broom;
// at the door the broom is put away and they go on.
async function clean(run, ctx) {
  const w = weatherOf(ctx);
  await walk(run, ctx, {
    decor: D(run).door, cast: [{ who: "parent", name: "parent", prop: "broom" }, { who: "kid", name: "kid", prop: "bucket" }], speed: 52,
    follow: (C, M) => {
      const a = M[0].a;
      if (w.dust) follow(run, a.el, (at) => {
        if (at && shown(a.el) && M[0].moving !== false && a.el.querySelector('img[data-look="broom"]')) puff(run, at.x + at.d * 12, at.y - 2, { n: 2, spread: 6, colour: w.dust === "snow" ? "#ffffff" : "#cdbfa6", dy: -4, dx: -at.d * 6 });
      }, 420);
    },
    stop: (L, j, box, C, M) => before(L, j, box, 30, async () => {
      if (!(await C.hold([[M[0].a, STAND]], 600))) return false;
      putDown(M[0].a, "broom");
      return C.wait(900);
    }),
  });
}
// The eve by day: the strips go up one by one, then the paper-cut.
async function paste(run, ctx) {
  const d = D(run).door, r = await walk(run, ctx, {
    decor: d, cast: [{ who: "parent", name: "parent", prop: "brush" }, { who: "kid", name: "kid", prop: "strips" }],
    stop: (L, j, box, C, M) => before(L, j, box, 26, async () => {
      for (let f = (d && d.data.frame) || 0; f < DECKED; f++) {
        if (!(await C.hold([[M[0].a, ACT]], 500))) return false;
        if (!(await setThing(run, "door", f + 1, 450))) return false;
        if (!(await C.hold([[M[0].a, STAND]], 300))) return false;
      }
      if (run.owner) run.owner.lnPasted = dateKey(ctx);
      putDown(M[1].a, "strips");
      return C.wait(900);
    }),
  });
  if (!r.met && !run.dead) { setThing(run, "door", DECKED); if (run.owner) run.owner.lnPasted = dateKey(ctx); } // done all the same where no walk could reach it
}
// The reunion dinner: the parent brings the whole fish and sits down.
async function reunion(run, ctx) {
  const S = sprites(), w = weatherOf(ctx), t = D(run).table;
  const steam = () => {
    const box = t && !t.dead && firstBox(t);
    if (box && w.steam && box.card.room >= 40) for (let k = 0; k < 3; k++) rise(run, box.el, S.steam, 28 + k * 22, 12, { up: 14, ms: 1600, delay: k * 300 });
  };
  steam();
  setThing(run, "table", AWAY);
  const r = await walk(run, ctx, {
    decor: t, cast: [{ who: "parent", name: "parent", prop: "fish" }],
    stop: (L, j, box, C, M) => ({ ...before(L, j, box, 0, async () => {
      putDown(M[0].a, "fish");
      setThing(run, "table", SEATED);
      return C.move(M[0].a.el, [{ opacity: 1 }, { opacity: 0 }], 450);
    }), end: true }),
  });
  if (!r.met && !run.dead) setThing(run, "table", SEATED);
  steam();
}
// The morning: the elder steps out of the door, the child bows and is
// handed a red envelope, and carries it off.
async function envelopes(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx);
  let elder = null;
  const give = (C, M, at) => async () => {
    const kid = M[0].a, d = kid.d;
    elder = elder || C.actor(S.elder, "elder", { dress: (el) => dress(run, el, look, "elder") });
    C.place(elder, at != null ? at : kid.x + d * 30, kid.y, -d);
    C.pose(elder, STAND, -d);
    elder.el.style.opacity = "0";
    if (!(await C.move(elder.el, [{ opacity: 0 }, { opacity: 1 }], 500))) return false;
    if (Math.abs(elder.x - kid.x) > 30 && !(await C.walk(elder, null, kid.x + d * 30))) return false;
    if (!(await C.hold([[kid, ACT, d], [elder, STAND, -d]], 1100))) return false;
    C.pose(kid, STAND, d);
    if (!(await C.hold([[elder, ACT, -d]], 300))) return false;
    if (!(await C.toss(S.envelope, 0, onActor(elder, [20, 18]), onActor(kid, [18, 18]), 10, 500))) return false;
    run.wear(kid.el, S.envelope, HOLD.envelope[0], HOLD.envelope[1], "envelope");
    C.pose(elder, STAND, -d);
    C.move(elder.el, [{ opacity: 1 }, { opacity: 0 }], 900, "linear", 1400); // back indoors as the child goes on
    return C.wait(700);
  };
  await walk(run, ctx, {
    decor: D(run).door, cast: [{ who: "kidNew", name: "kid" }],
    stop: (L, j, box, C, M) => { const g = L[j], dd = legDir(g), x = reach(g, box.x + box.w / 2, 80); return { leg: j, x: onLeg(g, x - dd * 30), action: give(C, M, x) }; },
    any: (L, C, M) => midway(L, give(C, M)),
    edge: (C, M) => ({ leg: 0, x: innerWidth / 2, action: give(C, M) }),
  });
}
// The lion dances at the door to the drum, then the dragon comes over the cards.
async function dance(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx), w = weatherOf(ctx);
  await walk(run, ctx, {
    decor: D(run).door, cast: [{ who: "lion", name: "lion" }, { who: "drummer", name: "drummer" }], gap: 46, speed: 64,
    stop: (L, j, box, C, M) => before(L, j, box, 10, async () => {
      const [lion, drum] = M.map((m) => m.a);
      bob(run, lion, [0, -3, 0, -2, 0], 1400);
      return C.hold([[lion, [6, 7, 6, STAND]], [drum, [ACT, STAND]]], 3600, 400);
    }),
    any: (L, C, M) => midway(L, () => C.hold([[M[0].a, [6, 7, 6, STAND]], [M[1].a, [ACT, STAND]]], 3000, 400)),
    edge: (C, M) => ({ leg: 0, x: innerWidth / 2, action: () => C.hold([[M[0].a, [6, 7, 6, STAND]], [M[1].a, [ACT, STAND]]], 3000, 400) }),
  });
  if (!w.dragon || run.dead || !(await run.sleep(700)) || !(await run.settle(1500))) return;
  await cardPass(run, {
    sprite: S.dragon, name: "dragon", side: -run.lnSide, look, speed: 58, cycle: 640, frames: { walk: 4, jump: JUMP, slip: SLIP },
    dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S.dragonSnow }, brow: [20, 24] }),
  });
}
// The second day: the daughter and her husband at her parents' door; it opens, they go in, it closes.
async function visit(run, ctx) {
  setThing(run, "door", DECKED);
  await walk(run, ctx, {
    decor: D(run).door, cast: [{ who: "daughter", name: "daughter" }, { who: "husband", name: "husband" }],
    stop: (L, j, box, C, M) => {
      const g = L[j], dir = legDir(g), cx = reach(g, box.x + box.w / 2);
      return { leg: j, x: reach(g, cx - dir * 22), end: true, opts: { formation: "line", beat: "all" }, action: async () => {
        if (!(await setThing(run, "door", OPEN, 500)) || !(await C.wait(400))) return false;
        for (const m of M) {
          if (!(await C.walk(m.a, g, cx)) || !(await C.move(m.a.el, [{ opacity: 1 }, { opacity: 0 }], 450))) return false;
        }
        if (!(await C.wait(500)) || !(await setThing(run, "door", DECKED, 500))) return false;
        return C.wait(900);
      } };
    },
  });
  if (!run.dead) setThing(run, "door", DECKED);
}
// The lanterns: the child carries a small one past them, the parent following; they stop and look back at them.
async function lanterns(run, ctx) {
  const lit = weatherOf(ctx).lit, cast = [{ who: "kid", name: "kid", prop: lit ? "stickLit" : "stick" }, { who: "parent", name: "parent" }];
  await walk(run, ctx, {
    decor: D(run).lanterns, cast, speed: 46,
    // just past them, looking back; where they leave the card above readable
    stop: (L, j, box, C, M) => clearStop(run, L, j, M, cast, box.x + box.w / 2 + legDir(L[j]) * (box.w / 2 + 16), 30, () => C.hold(M.map((m) => [m.a, STAND, -legDir(L[j])]), 2200)),
  });
}
const SCENES = { clean, paste, reunion, envelopes, dance, visit, lanterns };

// ---- one sequence
async function lunarNewYear(run, ctx) {
  run.lnSide = -(run.lnSide || -1); // alternate the side
  const p = plan(ctx);
  if (!(await run.settle(1500))) return;
  scenery(run, ctx, p);
  await SCENES[p.scene](run, ctx, p);
  await run.sleep(1400);
}

defineSeason({
  id: "lunar-new-year-us",
  name: "Lunar New Year",
  since: "0.3.0",
  aka: ["Chinese New Year", "Tết", "Seollal"],
  cultures: ["usa"],
  date: DATE.lunarNewYear(0, 1),
  region: "Chinese, Vietnamese, Korean Americans",
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play: lunarNewYear,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the lion", select: '[data-sf-actor="lion"]' },
    decor: { name: "the door", id: "door", min: 1 },
  },
  internals: {
    ART, LN_PAL, PEOPLE, ADULT, KID, LONG_HAIR, DRUMMER, LION, DRAGON, DOOR, TABLE, LINE, LANTERN, ENVELOPE, BROOM,
    BARE, DECKED, OPEN, SEATED, AWAY, STAND, ACT, SCENERY, plan, weatherOf, people, sprites,
  },
});
} // end of the show's own code
}

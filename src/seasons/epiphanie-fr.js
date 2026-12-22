// epiphanie-fr: Épiphanie in France, the Sunday after 1 January only (before dawn a baker sets cakes in the shop window; at dawn a grown-up stops there and goes home with a paper bag; in the morning the cake waits in its paper with a paper crown folded on top and a child looks at it; in the afternoon the cake is cut into one slice more than there are people, the child crawls under the table and calls who gets each one, someone holds up the charm and is crowned or crowns the child; from dusk the crown stays on, the extra slice waits, crumbs)
//
// A home and a baker's shop on the cards. From the sources (their ids in the
// show's research notes): the Sunday after 1 January (s12, s119); the flat
// round puff-pastry galette (s11, s118), the southern ring of brioche with
// candied fruit (s118, s11), drawn once in the shop window; one slice more
// than there are people, the "share of the poor", set on its own plate
// (s11, s118); the youngest under the table calling who gets each slice
// (s11, s118); the charm, a dried bean (s11, s118); the gold paper crown the
// finder wears or gives (s11, s12). No source gives a time of day: the
// placing of each beat is the show's own, as are the baker, the walk home
// with the bag, the window behind the table and all the weather. The three
// kings' crib figures are left out, as are wine, drinking and any infant
// figure as the charm.
//
// The story, by phase (plan() decides; the unit tests pin it down):
//   small hours: the baker sets a cake in the shop window.
//   dawn: a grown-up stops at the window, takes a paper bag and walks on;
//     the bag is wet in rain.
//   morning: the cake in its paper, the crown folded on top; the child
//     reaches up to look.
//   afternoon: the cake cut, a slice set aside; the child under the table
//     calls three slices; the charm is held up; the gold crown goes on the
//     finder (the finder and the child take turns).
//   dusk and night: the crown stays on; the extra slice and crumbs on the
//     table.
// The table is indoors (LOOKS.of's indoor: no umbrella, no snow on heads);
// the weather shows in the window behind it. At the shop the walkers are out
// of doors.

// ---- art
const EF_PAL = {
  ...PAL,
  G: "#eeb24a", // puff pastry
  L: "#ffdc7a", // pastry, lit
  P: "#9c5a1c", // scoring, crust
  q: "#c98f12", // gold paper, a fold
  c: "#f4e6c0", // almond cream, cream
  W: "#fbe7b0", // the shop's lit inside
  C: "#aab6c4", // grey sky, cloud
  t: "#f0a060", // dusk sky
  z: "#222c4e", // night sky
  j: "#3a3446", // dark coat
  x: "#8e2f4a", // wine-red jumper
  m: "#2b3a67", // navy
  f: "#2f6b50", // green awning, shop front
};

// The child, 10 × 14, facing right: H hair, C jumper, L trousers, B shoes.
// Frames: walk 0–3, jump 4, slip 5, stand 6, reach 7 (on tiptoe), cheer 8.
const KID_TOP = ["...HHHH...", "..HHHHHH..", "..HHssss..", "..Hsssks..", "...ssss...", "...ssss...", "..CCCCCC..", "..CCCCCCs.", "..CCCCCC..", "..CCCCCC..", "...LLLL..."];
const KID_STILL = ["..LL..LL..", "..LL..LL..", ".BBB..BBB."];
const KID_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."], ["..LL..LL..", "..LL...LL.", "..BB...BBB"], ["...LLL....", "....LL....", "....BBB..."],
  [".LL...LL..", ".BB....BB.", ".........."], ["LL......LL", "LL......LL", "BB......BB"], KID_STILL, KID_STILL, KID_STILL,
];
const KID_ARMS = [
  {}, { 7: "..CCCCCCC.", 8: ".sCCCCC..." }, {}, { 7: "..CCCCCCC.", 8: ".sCCCCC..." }, { 7: "sCCCCCCCCs" }, { 7: "sCCCCCCCCs", 8: "..CCCCCC.." }, {},
  { 4: "...ssss..s", 5: "...ssss.C.", 6: "..CCCCCC..", 7: "..CCCCCC.." },
  { 2: "s.HHssss.s", 3: "C.Hsssks.C", 4: "C..ssss..C", 5: ".C.ssss.C.", 7: "..CCCCCC.." },
];
const KID = KID_LEGS.map((legs, i) => [...fr(KID_TOP, KID_ARMS[i]), ...legs]);
// The child on hands and knees under the table, 14 × 8, facing right. Frames:
// crawl 0–3, call 4 (head up, mouth open, a hand out).
const UNDER_TOP = [".........HHH..", "........HHHHH.", "........HHsks.", "..CCCCCCCssss.", ".CCCCCCCCCC...", ".LLCCCCCCCC..."];
const UNDER = [
  [...UNDER_TOP, ".LL.LL...C..C.", "BB.BB....ss.ss"],
  [...UNDER_TOP, "..LLL.....CC..", "..BBB.....ss.."],
  [...UNDER_TOP, ".LL..LL..C.C..", "BB...BB..ss.s."],
  [...UNDER_TOP, "..LLL.....CC..", "..BBB.....ss.."],
  [".........HHH..", "........HHsks.", "........HHsss.", "..CCCCCCCsakCs", ".CCCCCCCCCCCss", ".LLCCCCCCCC...", ".LL.LL...C....", "BB.BB....ss..."],
];
// A grown-up, 12 × 17: H hair, C coat or jumper, J front, L legs, B shoes, N a
// white cap. Front hand (9, 8). Frames: walk 0–3, jump 4, slip 5, stand 6,
// give 7 (the front arm out), hold 8 (the front arm up).
const AD_TOP = ["....HHHH....", "...HHHHHH...", "..HHHsssss..", "..HHsssks...", "...HHssss...", "....ssss....", "...CCCCCC...", "..CCJJJJCC..", "..CCJJJJCs..", "..sCJJJJC...", "...CJJJJC...", "...CCCCCC...", "...CCCCCC..."];
const AD_STILL = ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."];
const AD_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"],
  AD_STILL, AD_STILL, AD_STILL,
];
const AD_ARMS = [
  {}, { 8: "..CCJJJJCC..", 9: ".sCJJJJC...." }, {}, { 8: "..CCJJJJCC..", 9: ".sCJJJJC...." }, { 6: ".s.CCCCCC.s.", 7: "..CCJJJJCC.." }, { 8: "sCCCJJJJCCCs", 9: "...CJJJJC..." }, {},
  { 8: "..CCJJJJCCCs", 9: "...CJJJJC..." },
  { 0: "....HHHH..s.", 1: "...HHHHHH.C.", 2: "..HHHsssssC.", 3: "..HHsssks.C.", 4: "...HHssss.C.", 5: "....ssss.C..", 6: "...CCCCCCC..", 7: "..CCJJJJC...", 8: "..CCJJJJC..." },
];
const adult = (top) => AD_LEGS.map((legs, i) => [...fr(top, AD_ARMS[i]), ...legs]);
const PEOPLE = {
  child: [KID, { H: "a", C: "r", L: "m", B: "a" }],
  parent: [adult(AD_TOP), { H: "k", C: "m", J: "u", L: "j", B: "a" }],
  partner: [adult(fr(AD_TOP, { 0: "...HHHHH....", 1: "..HHHHHHH...", 4: "..HHHssss...", 5: "..HHssss...." })), { H: "b", C: "x", J: "x", L: "k", B: "a" }],
  baker: [adult(fr(AD_TOP, { 0: "...NNNNN....", 1: "...NNNNNN...", 9: "..sCNNNNC...", 10: "...CNNNNC...", 11: "...NNNNNN...", 12: "...NNNNNN..." })), { H: "a", C: "w", J: "w", N: "n", L: "j", B: "k" }],
};
const people = (who) => tint(PEOPLE[who][0], PEOPLE[who][1]);
const JUMP = 4, STAND = 6, GIVE = 7, HOLD_UP = 8, REACH = 7, CHEER = 8, CALL = 4;

// The gold paper crown, 9 × 6; the charm, a white bean held up between two
// fingers, 5 × 8; a slice of galette, its almond cream showing, 9 × 5; a few
// lines of a call, 5 × 5.
const CROWN = ["y...y...y", "yy..y..yy", "yyy.y.yyy", "yyyyyyyyy", "yqyyqyyqy", "qqqqqqqqq"];
const CHARM = [".nnn.", "nnnnn", "snngs", "s.g.s", "s...s", "sssss", ".sss.", "..ss."];
const SLICE = ["PP.......", "PLPPP....", "PGPGLPPP.", "PcccccccP", "PPPPPPPPP"];
const CALL_MARK = ["..k..", "...k.", "kk..k", "...k.", "..k.."];
// A paper bag from the baker, 7 × 8: dry, and spotted by the rain.
const BAG = [".l...l.", "llllll.", "lccccll", "lccccll", "lcPGPll", "lcGPGll", "lccccll", "llllll."];
const BAG_WET = dots(BAG, [[1, 2, "b"], [4, 3, "b"], [2, 6, "b"], [5, 5, "b"], [3, 1, "b"]]);
// The galette on its board in the baker's hands, 11 × 5.
const CARRIED = ["..PPPPPPP..", ".PLGPGPGLP.", "PPPPPPPPPPP", "nnnnnnnnnnn"];

// The galette: a flat round of puff pastry, scored in a lattice, 16 × 6.
const galette = () => {
  const g = grid(16, 6), span = [[4, 11], [2, 13], [1, 14], [0, 15]];
  span.forEach(([a, b], y) => { for (let x = a; x <= b; x++) px(g, x, y, x === a || x === b || y === 0 ? "P" : (x + 2 * y) % 4 === 0 || (x - 2 * y + 40) % 4 === 0 ? "P" : y === 1 ? "L" : "G"); });
  hl(g, 0, 15, 4, "G"); hl(g, 1, 14, 5, "P");
  return out(g);
};
const GALETTE = galette();
// Cut in four from the middle (a: the cuts).
const CUT_LINES = [[8, 1, 8, 2], [8, 3, 8, 6], [7, 3, 2, 5], [10, 3, 15, 5]];
const cutCake = () => {
  const g = GALETTE.map((r) => [...r]);
  for (const [a, b, c, d] of CUT_LINES) line(g, a, b, c, d, "a");
  return g.map((r) => r.join(""));
};
// The same with one of the front slices lifted out, its place left open.
const cutLessOne = () => cutCake().map((r, y) => [...r].map((ch, x) => (y >= 4 && x >= 9 && x <= 8 + (y - 2) * 2 ? "." : ch)).join(""));

// The table, 40 × 23: what is on it (rows 0–9), the cloth (10–13), the legs
// (14–22) with room beneath for a child. Frames: 0 the cake in its paper,
// the crown folded on top; 1 the cake, the crown beside; 2 cut in four;
// 3 one slice set aside on its own plate; 4 the other three given; 5 the
// crown gone, crumbs.
const PAPER = 0, WHOLE = 1, CUT = 2, ASIDE = 3, SERVED = 4, AFTER = 5;
const FOLDED = ["y..y..y..y", "yy.yy.yy.y", "yyyyyyyyyy", "qqqqqqqqqq", "kkkkkkkkkk"];
// The baker's paper round the cake, its corners turned up.
const WRAP = ["g......................g", "gg....................gg", "vgg..................ggv", "vgggggggggggggggggggggggv", ".vvvvvvvvvvvvvvvvvvvvvv."];
const PLATE = ["nnnnnnnnnnn"];
const table = (f) => {
  let g = blank(40, 23);
  g = stamp(g, ["n".repeat(40), "n".repeat(40), "n".repeat(40), "y".repeat(40)], 0, 10);
  for (let y = 14; y < 23; y++) g = dots(g, [[2, y, "a"], [3, y, "b"], [36, y, "b"], [37, y, "a"]]);
  if (f === PAPER) {
    g = stamp(g, WRAP, 8, 5);
    g = stamp(g, GALETTE, 11, 3);
    return stamp(g, FOLDED, 15, 0);
  }
  if (f === WHOLE) g = stamp(g, GALETTE, 11, 4);
  if (f === CUT) g = stamp(g, cutCake(), 11, 2);
  if (f === ASIDE) g = stamp(g, cutLessOne(), 11, 2);
  if (f <= SERVED) g = stamp(g, CROWN, 1, 4);
  if (f >= ASIDE) g = stamp(stamp(g, PLATE, 28, 9), SLICE, 29, 4);
  if (f === SERVED || f === AFTER) g = dots(g, [[13, 9, "P"], [16, 9, "G"], [21, 9, "P"], [24, 9, "G"], [18, 8, "P"], [f === AFTER ? 7 : 25, 9, "P"]]);
  if (f === AFTER) g = dots(g, [[4, 9, "G"], [10, 9, "P"], [26, 9, "G"]]);
  return g;
};
const TABLE = [PAPER, WHOLE, CUT, ASIDE, SERVED, AFTER].map(table);

// The room's window behind the table, 20 × 15: the sky in four panes, and
// what the weather adds. Frames of the pane: 0 day, 1 grey, 2 dusk, 3 night.
const SKIES = ["day", "grey", "dusk", "night"];
const PANE = ["v", "C", "t", "z"].map((ink) => {
  const g = grid(20, 15);
  for (let y = 1; y < 13; y++) hl(g, 1, 18, y, ink);
  hl(g, 0, 19, 0, "b");
  for (let y = 0; y < 14; y++) { px(g, 0, y, "b"); px(g, 9, y, "b"); px(g, 10, y, "b"); px(g, 19, y, "b"); }
  hl(g, 1, 18, 6, "b");
  hl(g, 0, 19, 13, "l"); hl(g, 0, 19, 14, "a");
  return out(g);
});
// What is seen in it: 0 nothing, 1 a low sun, 2 a cloud, 3 rain on the pane,
// 4 snow falling and lying on the sill, 5 fog, 6 stars and a moon, 7 frost.
const ONS = ["none", "sun", "cloud", "rain", "snow", "fog", "stars", "frost"];
const VIEW = ONS.map((on) => {
  let g = blank(20, 15);
  const set = (list, ch) => { g = dots(g, list.map(([x, y]) => [x, y, ch])); };
  if (on === "sun") { set([[13, 9], [14, 9], [15, 9], [12, 10], [13, 10], [14, 10], [15, 10], [16, 10], [12, 11], [13, 11], [14, 11], [15, 11], [16, 11], [13, 12], [14, 12], [15, 12]], "y"); set([[14, 7], [11, 9], [17, 9]], "L"); }
  if (on === "cloud") set([[3, 3], [4, 3], [5, 2], [6, 2], [7, 3], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4], [13, 9], [14, 8], [15, 8], [16, 9], [12, 10], [13, 10], [14, 10], [15, 10], [16, 10], [17, 10]], "n");
  if (on === "rain") set([[2, 2], [3, 3], [6, 1], [7, 2], [4, 8], [5, 9], [12, 2], [13, 3], [16, 4], [17, 5], [13, 8], [14, 9], [2, 10], [3, 11], [7, 7], [8, 8], [16, 10], [17, 11]], "u");
  if (on === "snow") { set([[2, 2], [6, 4], [4, 8], [13, 3], [17, 2], [15, 8], [7, 9], [12, 10], [3, 4]], "n"); for (let x = 1; x < 19; x++) if (x !== 9 && x !== 10) set([[x, 12]], "n"); set([[1, 11], [2, 11], [7, 11], [8, 11], [11, 11], [17, 11], [18, 11]], "n"); }
  if (on === "fog") for (let y = 2; y < 13; y += 2) for (let x = 1; x < 19; x++) if (x !== 9 && x !== 10 && y !== 6 && (x + y) % 7) set([[x, y]], "g");
  if (on === "stars") { set([[3, 3], [6, 9], [2, 11], [13, 10], [17, 8]], "n"); set([[14, 2], [15, 2], [13, 3], [14, 3], [13, 4], [14, 4], [14, 5], [15, 5]], "L"); }
  if (on === "frost") set([[1, 1], [2, 1], [1, 2], [3, 1], [1, 3], [18, 1], [17, 1], [18, 2], [16, 1], [1, 12], [2, 12], [3, 12], [1, 11], [1, 10], [18, 12], [17, 12], [18, 11], [8, 1], [11, 12]], "n");
  return g;
});

// The baker's shop, 44 × 30: a green awning, the lit window with two shelves
// of galettes and crowns and one ring of brioche with candied fruit, the
// door. Frames: 0 being set out, 1 full, 2 one galette sold.
const SETTING = 0, FULL = 1, SOLD = 2;
const MINI = ["..PPPP..", ".PLPGPP.", "PGPGPGPP", "PPPPPPPP"];
const MINI_CROWN = ["y.y.y", "yyyyy", "qqqqq"];
const RING = [".llrllel.", "lrl...lel", "llelrllrl", ".lllllll."];
const SHOP = [SETTING, FULL, SOLD].map((f) => {
  let g = grid(44, 30);
  for (let y = 4; y < 30; y++) hl(g, 0, 43, y, "f");
  for (let x = 0; x < 44; x++) { const ink = Math.floor(x / 4) % 2 ? "c" : "f"; for (let y = 0; y < 4; y++) px(g, x, y, ink); if (x % 4 === 1 || x % 4 === 2) px(g, x, 4, ink); }
  for (let y = 6; y < 26; y++) hl(g, 1, 30, y, "a");
  for (let y = 7; y < 25; y++) hl(g, 2, 29, y, "W");
  hl(g, 2, 29, 15, "b"); hl(g, 2, 29, 23, "b"); hl(g, 0, 31, 26, "l");
  for (let y = 8; y < 30; y++) { hl(g, 33, 42, y, "a"); if (y > 9 && y < 21) hl(g, 35, 40, y, "W"); }
  px(g, 34, 22, "y");
  g = out(g);
  g = stamp(g, MINI, 3, 11);
  if (f !== SETTING) { g = stamp(g, MINI_CROWN, 13, 12); g = stamp(g, MINI, 20, 11); g = stamp(g, MINI_CROWN, 12, 20); g = stamp(g, MINI, 19, 19); }
  if (f === SOLD) g = stamp(g, ["WWWWWWWW", "WWWWWWWW", "WWWWWWWW", "WWWWWWWW"], 20, 11);
  return stamp(g, RING, 2, 19);
});
// The weather on the shop: 0 nothing, 1 rain on the glass, 2 snow on the
// awning and the sill, 3 fog, 4 frost.
const SHOP_ONS = ["none", "rain", "snow", "fog", "frost"];
const SHOP_VIEW = SHOP_ONS.map((on) => {
  const g = grid(44, 30);
  if (on === "rain") for (const [x, y] of [[4, 8], [9, 9], [15, 7], [23, 8], [27, 10], [12, 17], [17, 18], [28, 17], [7, 16], [36, 11], [39, 14]]) { px(g, x, y, "u"); px(g, x + 1, y + 1, "u"); }
  if (on === "snow") { hl(g, 0, 43, 0, "n"); for (let x = 1; x < 44; x += 3) px(g, x, 1, "n"); hl(g, 0, 31, 25, "n"); hl(g, 3, 8, 24, "n"); hl(g, 22, 29, 24, "n"); hl(g, 33, 42, 29, "n"); }
  if (on === "fog") for (let y = 8; y < 24; y += 3) for (let x = 2; x < 30; x++) if ((x + y) % 6 > 1) px(g, x, y, "g");
  if (on === "frost") for (const [x, y] of [[2, 7], [3, 7], [2, 8], [4, 7], [2, 9], [29, 7], [28, 7], [29, 8], [27, 7], [2, 24], [3, 24], [2, 23], [29, 24], [28, 24], [29, 23], [35, 10], [40, 20]]) px(g, x, y, "n");
  return out(g);
});

const EF = (frames, o = {}) => ({ frames, pal: EF_PAL, ...o });
const snowOf = (frames) => EF(snowTop(frames, { rel: true }), { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, EF(people(who))], [`${who}Snow`, snowOf(people(who))]])),
  under: EF(tint(UNDER, PEOPLE.child[1])),
  table: EF(TABLE), pane: EF(PANE), view: EF(VIEW, { ring: false }), shop: EF(SHOP), shopView: EF(SHOP_VIEW, { ring: false }),
  crown: EF([CROWN]), charm: EF([CHARM]), slice: EF([SLICE]), call: EF([CALL_MARK], { ring: false }),
  bag: EF([BAG]), bagWet: EF([BAG_WET]), carried: EF([CARRIED]),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// The scene of a phase: no source gives a time of day, the placing is the
// show's own.
const sceneOf = (ctx) => (smallHours(ctx) ? "baking" : ctx.phase === "dawn" ? "bakery" : ctx.phase === "morning" ? "waiting" : ctx.phase === "afternoon" ? "sharing" : "evening");
// What the window behind the table shows.
function windowOf(ctx) {
  const f = ctx.family, night = ctx.phase === "night";
  const sky = night ? "night" : ctx.phase === "dusk" || ctx.phase === "dawn" ? "dusk" : f === "clear" || f === "partly" ? "day" : "grey";
  const on = f === "rain" || f === "storm" ? "rain" : f === "snow" ? "snow" : f === "fog" ? "fog" : ctx.band === "freezing" ? "frost"
    : f === "clear" ? (night ? "stars" : "sun") : f === "partly" ? "cloud" : "none";
  return { sky, on };
}
// What the weather adds to the shop front, and whether the paper bag gets wet.
const shopOf = (ctx) => (ctx.family === "rain" || ctx.family === "storm" ? "rain" : ctx.family === "snow" ? "snow" : ctx.family === "fog" ? "fog" : ctx.band === "freezing" ? "frost" : "none");
const wetBag = (ctx) => ctx.family === "rain" || ctx.family === "storm";
// n: the sequence (0, 1, …), so the finder changes: even, a grown-up finds
// the charm and wears the crown; odd, another grown-up finds it and crowns
// the child. st.crowned: who was crowned today (the evening keeps it).
function plan(ctx, n = 0, st = {}) {
  const scene = sceneOf(ctx), finder = n % 2 ? "parent" : "partner";
  return {
    scene,
    table: { waiting: PAPER, sharing: WHOLE, evening: AFTER }[scene] ?? null,
    shop: { baking: SETTING, bakery: FULL }[scene] ?? null,
    window: windowOf(ctx), shopView: shopOf(ctx), wet: wetBag(ctx),
    finder, crowned: scene === "evening" ? st.crowned || "child" : n % 2 ? "child" : finder,
  };
}

// ---- the scenery: the table with the window behind it, or the baker's shop
// (one of the two at a time; the other's box draws nothing).
const BOX = { table: { w: 152, h: 68 }, shop: { w: 92, h: 64 } };
const TABLE_X = 34, TABLE_Y = 18, WIN_X = 56;
const drawTable = (box) => {
  const S = sprites(), d = box.data;
  box.el.innerHTML = d.f == null ? "" : (d.night ? glowHtml(56, 76, 34) : "")
    + frameHtml(S.pane, SKIES.indexOf(d.sky), WIN_X, 0, { attrs: `data-ef="window" data-sky="${d.sky}"` })
    + frameHtml(S.view, ONS.indexOf(d.on), WIN_X, 0, { attrs: `data-ef="view" data-on="${d.on}"` })
    + frameHtml(S.table, d.f, TABLE_X, TABLE_Y, { attrs: `data-ef="table" data-frame="${d.f}"` });
};
const drawShop = (box) => {
  const S = sprites(), d = box.data;
  box.el.innerHTML = d.f == null ? "" : frameHtml(S.shop, d.f, 0, 0, { attrs: `data-ef="shop" data-frame="${d.f}"` })
    + frameHtml(S.shopView, SHOP_ONS.indexOf(d.on), 0, 0, { attrs: `data-ef="shopview" data-on="${d.on}"` });
};
function prop(run, id, data) {
  const W = run.ef, size = BOX[id];
  if (propLive(W[id])) { propSet(run, W[id], data); return W[id]; }
  if (data.f == null) return null;
  return (W[id] = run.decorate({
    id, zone: "centre-top", at: 0.5, w: size.w, h: size.h, sink: 1, data: { ...data },
    pick: (cards) => {
      let c = cards.find((k) => k.el === W[`${id}El`]);
      if (!c) { c = pickCard(cards, size.w + 40, { room: size.h }) || pickCard(cards, size.w, { room: 56 }) || pickCard(cards, size.w); W[`${id}El`] = c ? c.el : null; }
      return c ? [c] : [];
    },
    draw: id === "table" ? drawTable : drawShop,
    grow: (box) => settleIn(run, box),
  }));
}
function scenery(run, ctx, p) {
  prop(run, "table", { f: p.table, sky: p.window.sky, on: p.window.on, night: ctx.phase === "night" });
  prop(run, "shop", { f: p.shop, on: p.shopView });
}
const tableTo = (run, f) => propSet(run, run.ef.table, { f }, false);
const sparkleAt = (run, x, y, colour = "#ffe36b") => puff(run, x, y, { n: 6, spread: 16, colour });

// ---- the people
const FIT = { child: { umbrella: [2, -18], mouth: [4, 10], glow: 70 }, adult: { umbrella: [6, -16], mouth: [6, 10], glow: 80 } };
// Where the crown, the charm, a slice and what is carried sit on a figure.
const CROWN_AT = { child: [2, -12], adult: [4, -10] };
const HELD = { child: [16, 14], adult: [18, 16] };
const CHARM_AT = [18, -12];
function dress(run, el, look, who) {
  const S = sprites(), fit = who === "child" ? FIT.child : FIT.adult;
  LOOKS.dress(run, el, look, { umbrella: fit.umbrella, strips: { snow: S[`${who}Snow`] }, glow: fit.glow, mouth: fit.mouth });
}
// The grown-up every sharing and walk has (the live self-test looks for it).
const GROWN = { name: "parent" };
const actorOf = (C, run, look, who) => C.actor(sprites()[who], who, { dress: (el) => dress(run, el, look, who) });
const give = (run, a, what, who) => { const at = what === "crown" ? CROWN_AT[who === "child" ? "child" : "adult"] : HELD[who === "child" ? "child" : "adult"]; return run.wear(a.el, sprites()[what], at[0], at[1], what); };
// A cast on the card of one of the show's things (null: no card for it, a
// stroll along the bottom of the screen).
async function stage(run, d, look, script) {
  let done = false;
  const on = propLeg(run, d, sprites().parent.h);
  await castPass(run, { side: run.efSide, legs: on ? [on.leg] : null, speed: 56, stand: STAND }, async (C, L) => {
    if (!L || !on || !on.box) {
      done = !!(await C.stroll(actorOf(C, run, look, GROWN.name), run.efSide, 8000));
      return;
    }
    done = !!(await script(C, L[0], on.box));
  });
  await run.sleep(1200);
  return done && !run.dead;
}
const within = (lg, x) => Math.max(lg.c.l + 12, Math.min(lg.c.r - 12, x));
// Drop in at `from` and walk to x.
const come = async (C, lg, a, from, x, wait = 0) => (await C.wait(wait)) && (await C.drop(a, lg, from, x >= from ? 1 : -1)) && C.walk(a, lg, x);
const go = async (C, lg, a, d, wait = 0) => (await C.wait(wait)) && (await C.walk(a, lg, d > 0 ? lg.c.r - 16 : lg.c.l + 16)) && C.exit(a, d);
const all = async (list) => (await Promise.all(list)).every(Boolean);

// ---- the scenes
// Before dawn: the baker carries a galette to the window and sets it there.
async function baking(run, ctx) {
  const look = LOOKS.of(ctx), d = run.ef.shop;
  return stage(run, d, look, async (C, lg, box) => {
    const a = actorOf(C, run, look, "baker"), s = run.efSide, x = within(lg, s > 0 ? box.x - 10 : box.x + box.w + 10);
    run.wear(a.el, sprites().carried, 12, 14, "carried");
    if (!(await come(C, lg, a, s > 0 ? lg.c.l + 16 : lg.c.r - 16, x))) return false;
    if (!(await C.hold([[a, GIVE, s]], 1200))) return false;
    propDrop(a, "carried");
    propSet(run, d, { f: FULL });
    sparkleAt(run, box.x + 20, box.y + 24);
    if (!(await C.hold([[a, STAND, s]], 2000))) return false;
    return go(C, lg, a, -s);
  });
}
// Dawn: a grown-up stops at the window and walks on with a paper bag.
async function bakery(run, ctx, p) {
  const look = LOOKS.of(ctx), d = run.ef.shop;
  return stage(run, d, look, async (C, lg, box) => {
    const a = actorOf(C, run, look, "parent"), s = run.efSide, x = within(lg, box.x + box.w * 0.82);
    propSet(run, d, { f: FULL });
    if (!(await come(C, lg, a, s > 0 ? lg.c.l + 16 : lg.c.r - 16, x))) return false;
    if (!(await C.hold([[a, STAND, s]], 1400))) return false;
    if (!(await C.hold([[a, GIVE, s]], 900))) return false;
    propSet(run, d, { f: SOLD });
    const bag = p.wet ? "bagWet" : "bag";
    run.wear(a.el, sprites()[bag], 17, 14, bag);
    if (!(await C.hold([[a, STAND, s]], 1400))) return false;
    return go(C, lg, a, s);
  });
}
// The glint of a low sun on the paper crown.
const glint = (run, p, x, y) => { if (p.window.on === "sun") sparkleAt(run, x, y, "#fff3b0"); };
// Morning: the cake waits; the child reaches up to look at the crown.
async function waiting(run, ctx, p) {
  const look = LOOKS.of(ctx, { indoor: true }), d = run.ef.table;
  return stage(run, d, look, async (C, lg, box) => {
    const k = actorOf(C, run, look, "child"), s = run.efSide, x = within(lg, box.x + box.w / 2 - s * 48);
    if (!(await come(C, lg, k, s > 0 ? lg.c.l + 16 : lg.c.r - 16, x))) return false;
    glint(run, p, box.x + box.w / 2, box.y + 28);
    if (!(await C.hold([[k, REACH, s]], 2200))) return false;
    if (!(await C.hold([[k, [CHEER, JUMP], s]], 900, 300))) return false;
    if (!(await C.hold([[k, STAND, s]], 1500))) return false;
    return go(C, lg, k, -s);
  });
}
// Afternoon: the cake is cut, a slice set aside; the child under the table
// calls who gets each of the others; the charm held up; the crown.
async function sharing(run, ctx, p, D) {
  const look = LOOKS.of(ctx, { indoor: true }), d = run.ef.table, S = sprites();
  return stage(run, d, look, async (C, lg, box) => {
    const cx = box.x + box.w / 2, floor = lg.y;
    const P = actorOf(C, run, look, "parent"), Q = actorOf(C, run, look, "partner"), K = actorOf(C, run, look, "child");
    const px0 = within(lg, cx - 50), qx = within(lg, cx + 52), kx = within(lg, cx - 68);
    tableTo(run, WHOLE);
    if (!(await all([come(C, lg, P, lg.c.l + 16, px0), come(C, lg, Q, lg.c.r - 16, qx), come(C, lg, K, lg.c.l + 16, kx, 500)]))) return false;
    // cut, one slice more than there are people, and the extra one set aside
    if (!(await C.hold([[P, GIVE, 1], [Q, STAND, -1], [K, STAND, 1]], 900))) return false;
    tableTo(run, CUT);
    sparkleAt(run, cx, box.y + 30, "#ffffff");
    if (!(await C.hold([[P, GIVE, 1], [Q, STAND, -1]], 900))) return false;
    tableTo(run, ASIDE);
    if (!(await C.hold([[P, STAND, 1]], 700))) return false;
    // under the table
    if (!(await C.walk(K, lg, within(lg, cx - 34)))) return false;
    K.el.style.visibility = "hidden";
    const U = C.actor(S.under, "child-under", { speed: 30, cycle: 600 });
    C.place(U, within(lg, cx - 28), floor, 1);
    if (!(await C.walk(U, lg, cx - 2))) return false;
    // three calls: a slice goes to each
    const hands = [[Q, "partner", -1], [P, "parent", 1], [U, "child", 1]];
    for (const [a, who, face] of hands) {
      rise(run, run.stage, S.call, cx + 14, floor - 6, { up: 8, ms: 1000, dx: 4 });
      if (!(await C.hold([[U, CALL, face]], 800))) return false;
      const to = who === "child" ? { x: cx + 18, y: floor } : { x: a.x + face * 10, y: floor - 12 };
      if (!(await C.toss(S.slice, 0, { x: cx, y: box.y + 36 }, to, 14, 650))) return false;
      if (who !== "child") give(run, a, "slice", who);
      if (!(await C.hold([[a, a === U ? CALL : GIVE, face]], 300))) return false;
    }
    tableTo(run, SERVED);
    if (!(await C.walk(U, lg, within(lg, cx - 30)))) return false;
    U.el.style.visibility = "hidden";
    K.el.style.visibility = "";
    give(run, K, "slice", "child");
    if (!(await C.walk(K, lg, kx))) return false;
    // the charm, held up between two fingers
    const F = p.finder === "partner" ? Q : P, fd = F === Q ? -1 : 1, other = F === Q ? P : Q;
    for (const a of [P, Q, K]) propDrop(a, "slice");
    const charm = run.wear(F.el, S.charm, CHARM_AT[0], CHARM_AT[1], "charm");
    sparkleAt(run, F.x + fd * 12, floor - 40, "#fff3b0");
    if (!(await C.hold([[F, HOLD_UP, fd], [other, STAND, -fd], [K, CHEER, 1]], 2600))) return false;
    charm.remove();
    // the crown: the finder wears it, or sets it on the child's head
    tableTo(run, AFTER);
    const mine = p.crowned === "child" ? K : F;
    if (mine === K) {
      const crown = give(run, F, "crown", p.finder);
      crown.style.top = "-2px"; crown.style.left = "16px";
      if (!(await C.hold([[F, GIVE, fd]], 900))) return false;
      crown.remove();
      if (!(await C.walk(F, lg, within(lg, K.x + 22))) || !(await C.hold([[F, GIVE, -1], [K, STAND, 1]], 500))) return false;
    }
    give(run, mine, "crown", mine === K ? "child" : p.finder);
    diaryMark(D, "crowned", p.crowned);
    sparkleAt(run, mine.x, floor - mine.h - 6);
    glint(run, p, mine.x, floor - mine.h);
    if (!(await C.hold([[mine, mine === K ? CHEER : GIVE, mine === K ? 1 : fd], [mine === K ? F : K, mine === K ? STAND : CHEER, mine === K ? -1 : 1]], 2600))) return false;
    return all([go(C, lg, K, -1), go(C, lg, P, -1, 400), go(C, lg, Q, 1, 200)]);
  });
}
// From dusk: the crown stays on; the extra slice still waits, and crumbs.
async function evensong(run, ctx, p) {
  const look = LOOKS.of(ctx, { indoor: true }), d = run.ef.table;
  return stage(run, d, look, async (C, lg, box) => {
    const who = p.crowned, grown = who === "parent" ? "partner" : "parent";
    const k = actorOf(C, run, look, who), g = actorOf(C, run, look, grown), cx = box.x + box.w / 2;
    give(run, k, "crown", who);
    if (!(await all([come(C, lg, k, lg.c.l + 16, within(lg, cx - 52)), come(C, lg, g, lg.c.r - 16, within(lg, cx + 52), 900)]))) return false;
    if (!(await C.hold([[k, STAND, 1], [g, [GIVE, STAND], -1]], 3200, 700))) return false;
    if (!(await C.hold([[k, who === "child" ? REACH : GIVE, 1], [g, STAND, -1]], 1800))) return false;
    return all([go(C, lg, k, -1), go(C, lg, g, 1, 300)]);
  });
}
const SCENES = { baking, bakery, waiting, sharing, evening: evensong };

// ---- one sequence
async function epiphanie(run, ctx) {
  if (!run.ef) run.ef = {};
  run.efSide = -(run.efSide || -1); // alternate the side
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "efDate"), p = plan(ctx, D.st.turns || 0, D.st);
  scenery(run, ctx, p);
  const ok = await SCENES[p.scene](run, ctx, p, D);
  if (ok && p.scene === "sharing") diaryMark(D, "turns", (D.st.turns || 0) + 1);
}

defineSeason({
  id: "epiphanie-fr",
  name: "Épiphanie",
  since: "0.3.4",
  aka: ["galette des rois", "fête des Rois", "jour des Rois"],
  cultures: ["france"],
  date: DATE.weekdayOnOrAfter(1, 2, 0),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: epiphanie,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a grown-up", select: '[data-sf-actor="parent"]' },
    decor: { name: "the table", id: "table", min: 1 },
  },
  internals: {
    ART, EF_PAL, PEOPLE, KID, UNDER, TABLE, GALETTE, SLICE, CROWN, CHARM, SHOP, SHOP_VIEW, PANE, VIEW, RING, BOX, FOLDED,
    PAPER, WHOLE, CUT, ASIDE, SERVED, AFTER, SETTING, FULL, SOLD, SKIES, ONS, SHOP_ONS, STAND, GIVE, HOLD_UP, CALL, sceneOf, plan, windowOf, shopOf, sprites,
  },
});

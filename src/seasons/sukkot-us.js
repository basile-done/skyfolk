// sukkot-us: Sukkot in the United States, 15 Tishrei for seven days (the eve: the booth's roof of branches finished and the booth hung with fruit, gourds, corn and paper chains by day, two candles lit at dusk and the first meal eaten in it; the seven days: meals in the booth with a guest, the four kinds lying on the table by day, the stars between the branches at night, someone asleep in the booth in the small hours; in rain the plates go indoors and come back out when it stops)
//
// One booth (a sukkah) on one card: three walls of canvas on poles (left,
// back and right, the front open to the viewer) and a roof of loose cut
// branches with real gaps in it, nothing above it. A table stands inside.
// A family (a parent and a child) keeps it, and a guest comes to eat.
//
// The story, by part and time of day (plan() decides; the unit tests pin it):
//   the eve: in the small hours half a roof, the parent looks it over; by
//     day the last branches laid, then the fruit, gourds and corn hung two at
//     a time, the paper chain, a lantern and the child's drawing; at dusk two
//     candles lit on the table laid with a braided loaf and honey; in the
//     evening the first meal in the booth, with a guest.
//   days 0 to 5: in the small hours someone asleep in the booth (the parent
//     looks in); dawn and morning breakfast, the four kinds lying on the table
//     (not on a Saturday); afternoon a guest brings a covered dish; dusk and
//     evening supper, the candles on the first day's evening too, and the
//     stars shown between the branches in turn with talk and singing.
//   day 6: as the others, and the last supper ends with everyone looking up
//     through the roof before going in; the booth stays as it is.
// The date remembers what it has seen (the roof, the pieces hung, the trim,
// the candles lit, the plates carried in and back out, the evening's
// sequences), so a later window carries on. Weather: rain, storms and the
// exceptional move the meal indoors (and back out once dry with wet cards);
// snow on the roof's branches and a short meal; the stars only on a clear
// or partly cloudy night; the hangings sway in the wind, the walls never.

// ---- art
const SK_PAL = {
  ...PAL,
  1: "#2f6b3a", 2: "#4f8f46", 3: "#86b36a", // the roof's greens: palm, pine, a light tip
  c: "#e9dcc0", f: "#cdbd9a", p: "#8a6238", q: "#5e4226", // canvas, its fold; the poles
  A: "#c8372d", O: "#e8892b", G: "#d9a02e", N: "#5f8a3c", Y: "#e3c04a", K: "#9c3b2a", h: "#d9c79a", // apple, orange, gourd and its neck, corn, kernels, husk
  F: "#b9c66a", M: "#2e5d34", m: "#3f7a45", x: "#7fa05a", z: "#9dbb74", i: "#e6d9a8", // the frond, myrtle, willow, the bind
  E: "#f0cf3a", J: "#c9a52a", B: "#9a7448", P: "#f3ead2", // the citron, its knobs; its box and lining
  Q: "#f4e8c8", R: "#ffd54a", S: "#ff9d2e", // a candle; its flame and tip
  T: "#f6f2d8", U: "#1d2440", "+": "#7d8aa0", // a star on the night; the edge of snow
  Z: "#f1ece0", V: "#d4cab4", D: "#c98a3e", I: "#9a5f24", X: "#e0a030", W: "#b07a4a", // cloth and its shade, the loaf, honey, the dish
  C: "#8fa27a", L: "#6f8560", // the sleeping bag
  4: "#3a2a20", 5: "#7a4a28", 6: "#b9b6b0", 7: "#2f7f7a", 8: "#6b4a30", 9: "#d1a536", 0: "#a5502c", j: "#6e3b5e", t: "#3a3a42", // hair, clothes
};

// The people, facing right, drawn once and tinted: H hair, s skin, k the eye,
// C top, L trousers (the guest's skirt), B shoes, l a stool.
// A grown-up, 12 × 18: walk 0-3, jump 4, slip 5, stand 6, reach 7 (an arm
// up), hold 8 (both hands out), sit 9 (lower, knees forward), look 10 (the
// head tipped back).
const AD_TOP = [
  "....HHHH....", "...HHHHHH...", "...HHsssss..", "...Hssssks..", "...HHsssss..", ".....sss....",
  "...CCCCCC...", "..CCCCCCCC..", "..CCCCCCCC..", "..sCCCCCCs..", "...CCCCCC...", "...LLLLLL...",
];
const AD_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".LL......LL.", ".LL......LL.", ".BB......BBB"],
  ["....LLLL....", "....LLL.....", "....LL......", "....LL......", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..LL.....LL.", "..LL.....LL.", "..BB.....BBB"],
  ["....LLLL....", ".....LL.....", ".....LL.....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............", "............", "............"],
  [".LL......LL.", "LL........LL", "BB........BB", "............", "............", "............"],
  ["...LL..LL...", "...LL..LL...", "...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
];
const AD_ARMS = [
  {}, { 9: "...sCCCCCs.." }, {}, { 9: "...sCCCCCs.." },
  { 6: ".s.CCCCCC.s.", 9: "...CCCCCC..." }, { 8: "sCCCCCCCCCCs", 9: "...CCCCCC..." }, {},
  { 2: "...HHsssss.s", 3: "...Hssssks.C", 4: "...HHsssssC.", 5: ".....sss.C..", 9: "..sCCCCCC..." },
  { 8: "..CCCCCCCC..", 9: "...CCCCCCsss" },
];
const AD_SIT = [...blank(12, 3), ...fr(AD_TOP, { 9: "...CCCCCCss.", 11: "...LLLLLLLL." }), "..llll...LL.", "..l..l...LL.", "..l..l...BBB"];
const AD_LOOK = [...fr(AD_TOP, { 1: "...HHHHHHs..", 2: "...HHHsssk..", 3: "...HHsssss..", 4: "....HHsss..." }), ...AD_LEGS[6]];
const ADULT = [...AD_ARMS.map((arms, i) => [...fr(AD_TOP, arms), ...AD_LEGS[Math.min(i, 6)]]), AD_SIT, AD_LOOK];
// A child, 10 × 14: walk 0-3, jump 4, slip 5, stand 6, reach 7, hold 8,
// sit 9, point 10 (an arm up at the roof, the face turned up).
const KID_TOP = ["...HHHH...", "..HHHHHH..", "..HHsssss.", "..Hssssks.", "...sssss..", "...CCCCC..", "..CCCCCCC.", "..sCCCCCs.", "...CCCCC..", "...LLLLL.."];
const KID_LEGS = [
  ["...LL.LL..", "..LL...LL.", "..LL...LL.", ".BB....BBB"], ["....LLL...", "....LL....", "....LL....", "....BBB..."],
  ["...LL.LL..", "...LL..LL.", "..LL...LL.", "..BB...BBB"], ["....LLL...", ".....LL...", ".....LL...", ".....BBB.."],
  ["..LL..LL..", ".BB....BB.", "..........", ".........."], [".LL....LL.", "BB......BB", "..........", ".........."],
  ["...LL.LL..", "...LL.LL..", "...LL.LL..", "..BBB.BBB."],
];
const KID_REACH = { 0: "...HHHH..s", 1: "..HHHHHH.C", 2: "..HHsssssC", 3: "..HssssksC", 4: "...sssss.C", 5: "...CCCCCCC", 7: "..sCCCCC.." };
const KID_ARMS = [{}, { 7: "..sCCCCC.s" }, {}, { 7: "..sCCCCC.s" }, { 5: ".s.CCCCC.s", 7: "...CCCCC.." }, { 7: "sCCCCCCCCs" }, {}, KID_REACH, { 7: "..CCCCCCss" }];
const KID_SIT = [...blank(10, 2), ...fr(KID_TOP, { 7: "..CCCCCCss", 9: "...LLLLLLL" }), "..lll..LL.", "..l.l..BBB"];
const KID_POINT = [...fr(KID_TOP, { ...KID_REACH, 2: "..HHHssskC", 3: "..HHsssssC" }), ...KID_LEGS[6]];
const KID = [...KID_ARMS.map((arms, i) => [...fr(KID_TOP, arms), ...KID_LEGS[Math.min(i, 6)]]), KID_SIT, KID_POINT];
const F = { stand: 6, reach: 7, hold: 8, sit: 9, look: 10, point: 10 };
// The guest: the grown-up in a skirt (every frame but the seated one).
const GUEST = ADULT.map((f, i) => (i === F.sit ? f : fr(f, { 12: "..LLLLLLLL.." })));
const PEOPLE = {
  parent: tint(ADULT, { H: "4", C: "7", L: "8", B: "k" }),
  kid: tint(KID, { H: "5", C: "9", L: "0", B: "k" }),
  guest: tint(GUEST, { H: "6", C: "j", L: "t", B: "k" }),
};

// The booth, 68 × 34, drawn in layers of the same size (one decoration,
// one layer cross-faded at a time). Art x: the roof 2-65 (rows 0-5), the beam
// (row 6), the side walls 4-7 and 60-63 seen edge-on (a pole, the canvas's
// inner face), the back wall 8-59 (rows 7-31) with a fold every 6 px, the
// floor (rows 32-33). Every layer but the roof, the snow and the stars gets
// a dark edge of its own (outline), so it reads on a white and a dark card.
const BW = 68, BH = 34, ROOF = { x0: 2, x1: 65 };
// The roof's gaps: nine holes 2 px wide, through the whole band of branches
// (offsets from the roof's left end, in a roof 64 px wide: 28 % open, more
// shade than sun).
const ROOF_GAPS = [4, 11, 17, 24, 31, 38, 45, 52, 58];
const inGap = (x) => ROOF_GAPS.some((g) => x - ROOF.x0 === g || x - ROOF.x0 === g + 1);
const hash = (x, y) => ((x * 73856093) ^ (y * 19349663)) >>> 0;
// A dark edge round what is drawn: every clear pixel beside a drawn one.
function outline(rows) {
  const at = (x, y) => (rows[y] && rows[y][x]) || ".";
  return rows.map((r, y) => [...r].map((ch, x) => (ch === "." && (at(x - 1, y) + at(x + 1, y) + at(x, y - 1) + at(x, y + 1)) !== "...." ? "o" : ch)).join(""));
}
function walls() {
  const g = grid(BW, BH), [P, H, V] = pen(g);
  for (let y = 7; y <= 31; y++) for (let x = 8; x <= 59; x++) P(x, y, (x - 8) % 6 === 5 ? "f" : "c");
  V(8, 7, 31, "p"); V(59, 7, 31, "p");
  for (const [pole, face] of [[4, [5, 7]], [63, [60, 62]]]) { V(pole, 6, 31, "q"); for (let x = face[0]; x <= face[1]; x++) V(x, 7, 31, "f"); }
  H(2, 65, 6, "q"); H(2, 65, 32, "p"); H(2, 65, 33, "q");
  return outline(out(g));
}
// The roof: frame 0 half laid (the branches on the left half, the bare
// laths on the right), frame 1 full. Branches in three greens, the top edge
// uneven, the gaps left clear through the whole band.
function roof(f) {
  const g = grid(BW, BH), [P, H] = pen(g), half = (ROOF.x0 + ROOF.x1) >> 1;
  if (!f) { H(half + 1, ROOF.x1, 3, "p"); H(half + 1, ROOF.x1, 5, "p"); }
  for (let x = ROOF.x0; x <= (f ? ROOF.x1 : half); x++) {
    if (inGap(x)) continue;
    for (let y = 0; y <= 6; y++) {
      const r = hash(x, y) % 7;
      if ((y === 0 && r > 2) || (y === 6 && r > 1) || (y === 5 && r === 6)) continue; // a ragged top and underside
      P(x, y, y >= 5 || inGap(x - 1) || inGap(x + 1) ? "1" : r < 2 ? "3" : r < 5 ? "2" : "1");
    }
  }
  return out(g);
}
// Snow on the branches: the top pixel of every column of branches turns
// white, with a slate edge above it where there is room (so it reads on a
// white card); the gaps stay clear.
function roofSnow(rows) {
  const top = (x) => rows.findIndex((r, y) => y <= 6 && "123p".includes(r[x]));
  return rows.map((r, y) => [...r].map((_, x) => { const t = top(x); return t < 0 ? "." : y === t ? "n" : y === t - 1 ? "+" : "."; }).join(""));
}
// Five stars, one in each of five gaps: a pale pixel on a night-blue ground.
const STAR_GAPS = [0, 2, 4, 6, 8];
function stars() {
  const g = grid(BW, BH), [P] = pen(g);
  STAR_GAPS.forEach((i, j) => { const x = ROOF.x0 + ROOF_GAPS[i], y = 1 + (j % 2) * 2; P(x, y, "U"); P(x + 1, y, "U"); P(x, y + 1, "U"); P(x + 1, y + 1, "U"); P(x + (j % 2), y + ((j + 1) % 2), "T"); });
  return out(g);
}
// What hangs inside, on strings from under the beam: [x, string length].
const HANGINGS = ["apple", "orange", "gourd", "corn", "apple", "corn"];
const CHAIN = true, DRAWING = true, LANTERN = true;
const HANG_AT = [[11, 6], [18, 4], [25, 7], [44, 6], [50, 4], [56, 7]];
const PIECES = {
  apple: ["AAA", "AAA", ".A."], orange: [".O.", "OOO", ".O."], gourd: [".N..", ".GG.", "GGGG", "GGGG", ".GG."],
  corn: [".h.", "hYh", "YKY", "KYK", "YKY", ".Y."],
};
function hanging(kind, x, len) {
  const p = PIECES[kind], w = p[0].length, g = stamp(blank(BW, BH), p, x - (w >> 1), 7 + len);
  const o = outline(g).map((r) => [...r]);
  for (let y = 7; y < 7 + len; y++) o[y][x] = "q";
  return o.map((r) => r.join(""));
}
// The paper chain: two swags across the back wall, links red, orange, yellow, green in turn.
function chain() {
  const g = grid(BW, BH), [P] = pen(g), x0 = 10, x1 = 57, mid = (x0 + x1) >> 1;
  for (let x = x0; x <= x1; x++) {
    const t = x <= mid ? (x - x0) / (mid - x0) : (x - mid) / (x1 - mid);
    P(x, 8 + Math.round(4 * Math.sin(Math.PI * t)), "AOY2"[((x - x0) >> 1) % 4]);
  }
  return out(g);
}
const LANTERN_ART = ["..qq..", ".OYYO.", ".OOOO.", ".OYYO.", ".OOOO.", "..qq.."];
const lantern = () => { const o = outline(stamp(blank(BW, BH), LANTERN_ART, 32, 9)).map((r) => [...r]); o[7][34] = "q"; o[8][34] = "q"; return o.map((r) => r.join("")); };
// The child's drawing on the back wall: a sun and a house, four colours on paper.
const DRAWING_ART = ["nnnnnYY", "nnAAnYY", "nAAAAnn", "nOOOOnn", "nOOOOnn", "2222222"];
const drawing = () => outline(stamp(blank(BW, BH), DRAWING_ART, 47, 13));
// The table, 44 wide (art x 12-55, its top at row 24, things on it on row 23
// and above): 0 bare, 1 the cloth, 2 laid (three plates), 3 the braided loaf
// and the honey dish too, 4 the covered dish too.
const TABLE = { x0: 12, x1: 55, top: 24 }, PLATES = [14, 29, 46];
const LOAF = ["..DD.D.", ".DIDDID", "DDDDDDD"], HONEY = [".X.", "nXn"], DISH = [".ZZZZZZZ.", "ZZZZZVZZZ", "ZZZZZZZZZ", "WWWWWWWWW", ".WWWWWWW."];
function table(f) {
  const g = grid(BW, BH), [P, H, V] = pen(g), { x0, x1, top } = TABLE;
  const [a, b] = f ? ["Z", "V"] : ["p", "q"];
  H(x0, x1, top, a); H(x0, x1, top + 1, b);
  if (f) H(x0, x1, top + 2, "V");
  for (const x of [x0 + 1, x1 - 1]) V(x, top + (f ? 3 : 2), 31, "q");
  let rows = out(g);
  if (f >= 2) for (const x of PLATES) rows = stamp(rows, [".OO2.", "nnnnn"], x, 22);
  if (f >= 3) { rows = stamp(rows, LOAF, 20, 21); rows = stamp(rows, HONEY, 34, 22); }
  if (f >= 4) rows = stamp(rows, DISH, 45, 19);
  return outline(rows);
}
// Two candles on the table's far edge: 0 none, 1 unlit, 2 lit (each flame a
// still picture; its glow is a steady one).
const CANDLE_X = [38, 42], CANDLE_Y = 16;
const CANDLE = [["..", "..", ".k", "QQ", "QQ", "QQ", "QQ", "pp"], [".S", "RR", ".k", "QQ", "QQ", "QQ", "QQ", "pp"]];
const candles = (f) => outline(f ? CANDLE_X.reduce((rows, x) => stamp(rows, CANDLE[f - 1], x, CANDLE_Y), blank(BW, BH)) : blank(BW, BH));
// The four kinds lying on the table: the bound bundle, 22 × 6, its base on
// the right: three myrtle twigs on one long side of the closed frond, two
// willow twigs on the other, the bind across them near the base; the citron
// apart in its open box (7 × 5), 2 px to the right. MYRTLE_UP: which long
// side carries the myrtle as it lies.
const FOUR_KINDS = true, MYRTLE_UP = true;
function bundle(up = MYRTLE_UP) {
  const g = grid(22, 6), [P, H] = pen(g);
  const myrtle = [[9, "M"], [7, "m"], [5, "M"]], willow = [[6, "x"], [8, "z"]];
  const rowsM = up ? [0, 1, 2] : [3, 4, 5], frond = up ? 3 : 2, rowsW = up ? [4, 5] : [0, 1];
  myrtle.forEach(([x, ch], i) => H(x, 15, rowsM[i], ch));
  H(0, 21, frond, "F");
  willow.forEach(([x, ch], i) => H(x, 15, rowsW[i], ch));
  for (let y = 0; y < 6; y++) { P(16, y, "i"); P(17, y, "i"); }
  return out(g);
}
const CITRON = ["..EEE..", ".EEEEJ.", "BPEEEPB", "BPPPPPB", "BBBBBBB"];
const KINDS_AT = [13, 17];
const kinds = () => outline(stamp(stamp(blank(BW, BH), bundle(), KINDS_AT[0], KINDS_AT[1]), CITRON, KINDS_AT[0] + 24, KINDS_AT[1] + 1));
// A sleeping bag on the floor at the left, the child's head at its end.
const BAG = [
  ".55...................", "5ss5CCCCCCCCCCCCCCCCC.", "5sk5CCCCCCCCLCCCCCCCCC", ".ssCCCCCCCCCLCCCCCCCCC", "..CCCCCCCCCCLCCCCCCCCC", "...CCCCCCCCCCCCCCCCCC.",
];
const bag = () => outline(stamp(blank(BW, BH), BAG, 5, 26));
// Small pictures: a note and a zigzag (talk, singing, sleep) that rise;
// what a figure carries: branches, a plate, the covered dish, a string with an apple.
const NOTE = ["...q.", "...qq", "...q.", "...q.", ".qqq.", ".qq.."];
const ZIG = ["....", "T.T.", ".T.T", "...."];
const BRANCHES = ["..3.2..3..", ".2222.222.", "1221212221", ".1112.11..", "..1...1..."];
const PLATE = [".OO2O..", "nnnnnnn"];
const CARRY_APPLE = [".q.", ".q.", ".q.", "AAA", "AAA", ".A."];

// The things that sway are cut out of the booth's grid (a box each, so a
// turn stays inside the booth): [x0, y0, w, h] in art px, and the x of the
// string's top within it.
const cut = (rows, [x0, y0, w, h]) => rows.slice(y0, y0 + h).map((r) => r.slice(x0, x0 + w));
const SWAY_BOX = { ...Object.fromEntries(HANG_AT.map(([x], i) => [`h${i}`, [x - 3, 7, 7, 16, 3]])), chain: [9, 7, 50, 7, 25], lantern: [31, 7, 8, 9, 3] };
const art = (frames, o) => ({ frames, pal: SK_PAL, ...o });
const flat = (frames) => art(frames, { ring: false });
const ART = {
  parent: art(PEOPLE.parent), kid: art(PEOPLE.kid), guest: art(PEOPLE.guest),
  parentSnow: flat(snowTop(PEOPLE.parent, { rel: true })), kidSnow: flat(snowTop(PEOPLE.kid, { rel: true })), guestSnow: flat(snowTop(PEOPLE.guest, { rel: true })),
  walls: flat([walls()]), roof: flat([roof(0), roof(1)]), snow: flat([roofSnow(roof(0)), roofSnow(roof(1))]), stars: flat([stars()]),
  hang: flat(HANG_AT.map(([x, len], i) => cut(hanging(HANGINGS[i % HANGINGS.length] || "apple", x, len), SWAY_BOX[`h${i}`]))),
  chain: flat([cut(chain(), SWAY_BOX.chain)]), lantern: flat([cut(lantern(), SWAY_BOX.lantern)]), drawing: flat([drawing()]),
  table: flat([0, 1, 2, 3, 4].map(table)), candles: flat([1, 2].map(candles)), kinds: flat([kinds()]), bag: flat([bag()]),
  note: art([NOTE]), zig: art([ZIG]), branches: art([BRANCHES]), plate: art([PLATE]), dish: art([DISH]), apple: art([CARRY_APPLE]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The evenings with the two candles, as offsets from the first day (-1 the eve).
const CANDLE_EVES = [-1, 0];
// The family carries the plates back out once the rain has stopped.
const COMES_BACK = true;
// Someone sleeps in the booth in the small hours.
const SLEEPS_OUT = true;
const WET = new Set(["rain", "storm", "exceptional"]);
const wet = (ctx) => WET.has(ctx.family);
// A Saturday date (the calendar day only), or a Friday from dusk.
function sabbath(ctx) {
  const d = ctx && ctx.date instanceof Date ? ctx.date.getDay() : -1;
  return d === 6 || (d === 5 && evening(ctx));
}
// The five stars show between the branches on a clear or partly cloudy night.
const starsOut = (ctx) => (ctx.phase === "night") && (ctx.family === "clear" || ctx.family === "partly");
const candleEve = (ctx) => CANDLE_EVES.includes(ctx.part === "lead" ? -1 : ctx.dayIndex | 0);
// How the meal looks: short in snow; steam from the dish below the warm band.
const steams = (ctx) => ctx.family === "snow" || ctx.band === "freezing" || ctx.band === "cold";
const MEALS = new Set(["breakfast", "guests", "candles", "first", "supper", "stars", "last"]);
// The scene (the about file's name) and the beat (the code's), with the
// booth's state as the sequence opens. st: what the date has seen (roof,
// hung 0-6, trim, lit, in, back, stars, n: the evening's sequences).
function plan(ctx, st = {}) {
  const c = cell(ctx), lead = ctx.part === "lead", k = ctx.dayIndex | 0, last = !lead && k >= 6, n = st.n | 0;
  const whole = { roof: 1, hung: 6, trim: true }, sky = starsOut(ctx) && !!st.stars;
  const base = { ...whole, table: 0, candles: 0, kinds: false, bag: false, stars: sky, snow: ctx.family === "snow", wet: wet(ctx) };
  let p;
  if (lead && c <= 3) {
    if (c === 0) p = { ...base, scene: "watch", beat: "watch", roof: 0, hung: 0, trim: false, stars: false };
    else {
      const hung = Math.min(6, st.hung | 0), b = !st.roof ? "roof" : hung < 6 || !st.trim ? "hang" : "admire";
      return { ...base, scene: "building", beat: b, roof: st.roof ? 1 : 0, hung: st.roof ? hung : 0, trim: !!st.trim };
    }
  } else if (c === 0) {
    const out = SLEEPS_OUT && !wet(ctx) && ctx.family !== "storm" && ctx.band !== "freezing";
    p = out ? { ...base, scene: "sleep", beat: "sleep", bag: true } : { ...base, scene: "watch", beat: "watch" };
  } else if (c <= 3) {
    const kinds = FOUR_KINDS && !lead && !sabbath(ctx) && !wet(ctx);
    p = { ...base, scene: "meal", beat: c === 3 ? "guests" : "breakfast", table: c === 3 ? 2 : 1, kinds };
  } else if (candleEve(ctx) && !(c === 5 || st.lit)) {
    p = { ...base, scene: "candles", beat: "candles", table: 3, candles: 1 };
  } else if (c === 4) {
    p = candleEve(ctx) ? { ...base, scene: "meal", beat: lead ? "first" : "supper", table: 3, candles: 2 } : { ...base, scene: "meal", beat: "supper", table: 1 };
  } else {
    const t = candleEve(ctx) ? { table: 3, candles: 2 } : { table: 2 };
    p = { ...base, ...t, scene: last ? "last" : "meal", beat: last ? "last" : n % 2 ? "stars" : lead ? "first" : "supper" };
  }
  if (!MEALS.has(p.beat)) return p;
  // Rain over the meal: indoors (the plates carried in), then the empty
  // booth; dry again with wet cards, the plates back out.
  if (wet(ctx)) {
    const cand = p.candles ? (st.lit ? 2 : 1) : 0;
    return st.in ? { ...p, scene: "indoors", beat: "empty", table: 0, candles: 0, kinds: false } : { ...p, scene: "indoors", beat: "indoors", table: p.table || 2, candles: cand, kinds: false };
  }
  if ((ctx.wet | 0) > 0 && !st.back) {
    if (COMES_BACK) return { ...p, scene: "indoors", beat: "back", table: 0, candles: 0, kinds: false };
    if (st.in) return { ...p, scene: "indoors", beat: "empty", table: 0, candles: 0, kinds: false };
  }
  return p;
}
// What the beats mark, as a later window will read it (the about file's
// sequences and the unit tests): the next marks after a beat played.
function marked(st, beat) {
  const n = st.n | 0;
  switch (beat) {
    case "roof": return { ...st, roof: true };
    case "hang": { const hung = Math.min(6, (st.hung | 0) + 2); return { ...st, hung, trim: st.trim || hung >= 6 }; }
    case "candles": return { ...st, lit: true };
    case "indoors": return { ...st, in: true };
    case "back": return { ...st, back: true };
    case "first": case "supper": case "stars": return { ...st, n: n + 1, stars: st.stars || beat === "stars" };
    default: return st;
  }
}
// The open share of the full roof's band: columns clear through it.
function openShare(rows = roof(1)) {
  let open = 0;
  for (let x = ROOF.x0; x <= ROOF.x1; x++) if (rows.slice(0, 7).every((r) => r[x] === ".")) open++;
  return open / (ROOF.x1 - ROOF.x0 + 1);
}

// ---- the booth: one decoration, drawn in layers ("slots"), so that one
// thing can change without the rest of the picture
const HANG_SLOTS = HANG_AT.map((_, i) => `h${i}`);
const SLOTS = ["walls", "chain", "drawing", "roof", "snow", "stars", ...HANG_SLOTS, "lantern", "table", "kinds", "candles", "bag"];
const SWAYS = new Set([...HANG_SLOTS, "lantern", "chain"]);
const flame = (x) => steadyGlowHtml(20, x * 2 + 2, CANDLE_Y * 2 + 2, { opacity: 0.3 });
function slotHtml(S, key, D) {
  const v = D[key];
  let h = "";
  if (key === "walls") h = frameHtml(S.walls, 0, 0, 0);
  else if (key === "roof") h = frameHtml(S.roof, v, 0, 0);
  else if (key === "snow") h = v ? frameHtml(S.snow, D.roof, 0, 0) : "";
  else if (key === "table") h = frameHtml(S.table, v, 0, 0);
  else if (key === "candles") h = v ? (v === 2 ? CANDLE_X.map(flame).join("") : "") + frameHtml(S.candles, v - 1, 0, 0) : "";
  else if (/^h\d$/.test(key)) h = v ? frameHtml(S.hang, +key.slice(1), 0, 0) : "";
  else h = v ? frameHtml(S[key], 0, 0, 0) : "";
  const bx = SWAY_BOX[key], box = bx ? `left:${bx[0] * 2}px;top:${bx[1] * 2}px;width:${bx[2] * 2}px;height:${bx[3] * 2}px;transform-origin:${bx[4] * 2 + 1}px 0` : "inset:0";
  return `<div data-slot="${key}" data-state="${+v}" style="position:absolute;${box}">${h}</div>`;
}
// Hangings, the chain and the lantern sway in the wind about their strings' tops.
function swayIn(box) {
  const w = box.data.wind;
  if (w < 2) return;
  for (const el of box.el.querySelectorAll("[data-slot]")) if (SWAYS.has(el.dataset.slot) && el.firstChild) sway(el, w, { k: el.dataset.slot === "chain" ? 0.25 : 1 });
}
const stateOf = (P) => ({
  roof: P.roof, snow: P.snow ? 1 : 0, stars: P.stars ? 1 : 0, table: P.table, candles: P.candles, kinds: P.kinds ? 1 : 0, bag: P.bag ? 1 : 0,
  chain: P.trim && CHAIN ? 1 : 0, lantern: P.trim && LANTERN ? 1 : 0, drawing: P.trim && DRAWING ? 1 : 0,
  ...Object.fromEntries(HANG_SLOTS.map((k, i) => [k, i < P.hung && i < HANGINGS.length ? 1 : 0])),
});
// One slot to a new value: the new layer fades in over the old, which fades
// out under it and goes (never a cut, and never the whole picture at once).
async function swap(run, d, key, v, ms = 500) {
  if (!d || d.dead || run.dead) return false;
  if (d.data[key] === v) return true;
  d.data[key] = v;
  const S = sprites(), o = { duration: ms, easing: "ease-in-out", fill: "forwards" }, fades = [];
  for (const b of DECOR.state === "shown" ? boxesOf(d) : []) {
    const old = b.el.querySelector(`[data-slot="${key}"]`);
    if (!old) continue;
    old.insertAdjacentHTML("afterend", slotHtml(S, key, d.data));
    const nu = old.nextElementSibling;
    if (SWAYS.has(key) && d.data.wind >= 2 && nu.firstChild) sway(nu, d.data.wind);
    fades.push(run.fx(nu, [{ opacity: 0 }, { opacity: 1 }], o).finished.catch(() => {}));
    fades.push(run.fx(old, [{ opacity: 1 }, { opacity: 0 }], o).finished.then(() => old.remove(), () => old.remove()));
  }
  if (!fades.length) DECOR.redraw(d);
  await Promise.all(fades);
  return !d.dead && !run.dead;
}
// Text and icons on the view (viewport rects): what the booth standing on a
// card must leave readable on the card above it.
const INK_TAGS = new Set(["svg", "img", "canvas", "video", "input", "ha-icon", "ha-state-icon", "ha-svg-icon", "ha-slider", "ha-control-slider"]);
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
    if (INK_TAGS.has(tag)) { const b = n.getBoundingClientRect(); if (b.width && b.height) out.push(b); continue; }
    if (n.shadowRoot) stack.push(n.shadowRoot);
    for (let c = n.lastChild; c; c = c.previousSibling) stack.push(c);
  }
  return out;
}
// The first place, on the cards in list (from the middle of each out), where
// a w × h box standing on a card (sunk o.sink px, o.inset px in from its
// sides) covers no text or icon; else the least covered one.
function clearSpot(run, list, w, h, o = {}) {
  const inset = o.inset || 0, sink = o.sink || 0, pad = 3, ink = list.length ? inkRects(run, DECOR.forDecor(run.owner).root) : [];
  let best = null;
  for (const c of list) {
    const span = c.width - 2 * inset - w, y0 = c.top + sink - h - pad, y1 = c.top + sink;
    if (span < 0) continue;
    const n = Math.max(2, Math.round(span / 8)), ts = [...Array(n + 1).keys()].map((i) => i / n).sort((a, b) => Math.abs(a - 0.5) - Math.abs(b - 0.5));
    for (const t of ts) {
      const x0 = c.left + inset + span * t, x1 = x0 + w;
      let cover = 0;
      for (const b of ink) {
        const dx = Math.min(x1 + pad, b.right) - Math.max(x0 - pad, b.left), dy = Math.min(y1, b.bottom) - Math.max(y0, b.top);
        if (dx > 0 && dy > 0) cover += dx * dy;
      }
      if (!best || cover < best.cover) best = { el: c.el, at: (x0 + w / 2 - c.left) / c.width, cover, width: c.width };
      if (!cover) return best;
    }
  }
  return best;
}
// The booth's card, kept for the window: one of the first cards wide enough
// with 80 px of room above it, where the booth leaves the card above
// readable; a card from 150 px when none is that wide (the guest stays away
// under 230 px). None: no booth.
const NEED = 190, SMALL = 150, GUESTS = 230, ROOM = 80;
function boothOn(run, S, P) {
  const H = run.sk, state = stateOf(P), wind = P.wind;
  if (H.booth && !H.booth.dead && firstBox(H.booth)) return H.booth;
  if (H.booth && !H.booth.dead) DECOR.retire(H.booth);
  const cards = DECOR.forDecor(run.owner), own = ownCard(run);
  const fit = (need) => byTop(cards, (c) => c.width >= need && c.el !== own && c.top >= 0 && c.top < innerHeight * 0.75);
  const roomy = (c) => (c.room != null ? c.room : c.top - KEEP.y) >= ROOM, wide = fit(NEED), first = [...wide.filter(roomy), ...wide.filter((c) => !roomy(c))];
  const mix = [...first.slice(0, 4).sort(() => Math.random() - 0.5), ...first.slice(4)], o = { sink: 2 };
  const a = clearSpot(run, mix, S.walls.w, S.walls.h, { ...o, inset: 30 });
  const b = (!a || a.cover) && clearSpot(run, fit(SMALL).filter((c) => c.width < NEED), S.walls.w, S.walls.h, { ...o, inset: 4 });
  const at = b && (!a || b.cover < a.cover) ? b : a;
  if (!at) return (H.booth = null);
  H.booth = run.decorate({
    id: "booth", zone: "centre-top", at: at.at, inset: 4, sink: 2, w: S.walls.w, h: S.walls.h, pick: onCardEl(at.el), grow: fadeIn, leave: fadeOut,
    data: { ...state, wind, el: at.el, guest: at.width >= GUESTS },
    draw: (box) => { box.el.innerHTML = SLOTS.map((k) => slotHtml(S, k, box.data)).join(""); swayIn(box); },
  });
  return H.booth;
}
// The booth to the plan's state (a soft change of what differs).
function prime(run, d, P) {
  if (d.data.wind !== P.wind) { d.data.wind = P.wind; DECOR.redraw(d); }
  return Promise.all(Object.entries(stateOf(P)).map(([k, v]) => swap(run, d, k, v, 900)));
}

// ---- the people
const WHO = { parent: { name: "parent" }, kid: { name: "kid" }, guest: { name: "guest" } }; // data-sf-actor
// A figure: the family at its own booth has its hands full and hurries in
// the wet; the guest and a figure alone take the umbrella.
function actor(X, kind, lone) {
  const { C, S, run, look, ctx } = X, k = look.hurry || (wet(ctx) && !lone) ? LOOKS.HURRY : 1;
  const dress = (el) => LOOKS.dress(run, el, look, { umbrella: lone ? [-3, -12] : null, strips: { snow: S[kind + "Snow"] }, glow: 60, mouth: kind === "kid" ? [6, 9] : [8, 9] });
  return C.actor(S[kind], WHO[kind].name, { speed: 56 * k, cycle: 480 / k, dress });
}
const mark = (X, beat) => { const nx = marked(X.D.st, beat); for (const [k, v] of Object.entries(nx)) if (X.D.st[k] !== v) diaryMark(X.D, k, v); };
const hold = (X, a, f, ms, d) => $(X.C.hold([[a, f, d]], ms, 300));
const fadeAway = (X, a, ms = 700) => a && X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y), opacity: 0 }], ms);
const goIn = (X, ...list) => Promise.all(list.filter(Boolean).map((a, i) => X.C.wait(i * 300).then((ok) => ok && fadeAway(X, a))));
// Places at the booth (viewport x on the leg): the seats (parent left of the
// table facing in, the child and the guest right of it), its sides, its middle.
const SEATS = { parent: [9, 1], kid: [57, -1], guest: [67, -1] };
function spots(X) {
  const b = firstBox(X.booth), L = X.L;
  if (!b) throw STOP;
  const at = (ax) => onLeg(L, b.x + ax * 2);
  return { b, seat: (who) => at(SEATS[who][0]), face: (who) => SEATS[who][1], left: onLeg(L, b.x - 14), right: onLeg(L, b.x + b.w + 14), mid: at(34), pt: (ax, ay) => ({ x: b.x + ax * 2, y: b.y + ay * 2 }) };
}
const carry = (a, sp, look, dx = 4, dy = 0.42) => wearFrame(a.el, sp, Math.round(a.w / 2) + dx, Math.round(a.h * dy), look, 0);
// The family comes out to the booth: each steps in at its side and walks in
// (to its seat, or to x); `with`: what each carries in.
async function family(X, o = {}) {
  const at = spots(X), seq = X.seq % 2, kid = o.kid !== false;
  const pa = actor(X, "parent", !!o.lone), k = kid ? actor(X, "kid", false) : null;
  const go = async (a, who, from, to, d0, sp) => {
    await routeStepIn(X, a, from, d0);
    const held = sp && carry(a, sp, "carried");
    if (sp) a.still = F.hold;
    await $(X.C.walk(a, X.L, to));
    return held;
  };
  const px = onLeg(X.L, o.px != null ? o.px : at.seat("parent")), kx = onLeg(X.L, o.kx != null ? o.kx : at.seat("kid"));
  const [ph, kh] = await Promise.all([
    go(pa, "parent", seq ? at.left : at.right, px, seq ? 1 : -1, o.pc),
    k && X.C.wait(400).then((ok) => ok && go(k, "kid", seq ? at.right : at.left, kx, seq ? -1 : 1, o.kc)),
  ]);
  X.C.pose(pa, F.stand, px <= at.mid ? 1 : -1);
  if (k) X.C.pose(k, F.stand, kx <= at.mid ? 1 : -1);
  return { pa, k, at, ph, kh };
}
const drop = (a, el) => { if (el) el.remove(); if (a) a.still = undefined; };
const sitDown = (X, list) => list.filter(Boolean).forEach(([a, who]) => X.C.pose(a, F.sit, SEATS[who][1]));
// Talk and singing: a few notes rise from the table.
function sing(X, list) {
  const { run, S } = X;
  list.filter(Boolean).forEach((a, j) => [0, 800].forEach((t, i) => X.C.wait(t + j * 450).then((ok) => {
    if (!ok) return;
    const m = onActor(a, [a.w / 2 + 6, 6]);
    rise(run, run.stage, S.note, m.x, m.y, { dx: a.d * (5 + i * 3), up: 24, ms: 1700, clear: true });
  })));
  return $(X.C.wait(2400));
}
// Steam from the table in the cold and in snow.
function steam(X, ax, ms = 3000) {
  if (!steams(X.ctx)) return;
  const at = spots(X);
  for (let t = 0; t < ms; t += 1000) X.C.wait(t).then((ok) => { if (ok) { const p = at.pt(ax, 21); puff(X.run, p.x, p.y, { n: 3, spread: 5, colour: "#f4f1ea", dy: -8 }); } });
}
// The meal itself: everyone seated, eating (a little bob), shorter in snow.
async function eat(X, list, ms) {
  sitDown(X, list);
  const t = Math.max(1500, ms - (X.ctx.family === "snow" ? 4000 : 0));
  list.forEach(([a], i) => X.C.wait(600 + i * 500).then((ok) => ok && bob(X.run, a, [0, 1, 0, 1, 0], 900)));
  return $(X.C.wait(t));
}
// The guest: walks the cards (or steps in beside the booth), is waved in,
// sits; `dish`: brings the covered dish and sets it on the table.
async function guestIn(X, f, dish) {
  if (!X.booth.data.guest) return null;
  const { C, legs, k } = X, at = f.at, m = { a: actor(X, "guest", true) }, slip = { on: X.slip }, near = legDir(X.L) > 0 ? at.left : at.right;
  const held = dish && carry(m.a, X.S.dish, "carried", 3, 0.36);
  if (dish) m.a.still = F.hold;
  if (legs.length > 1 && k > 0) await $(walkRoute(C, legs, m, k, near, { slip: () => slip.on && !(slip.on = false) }));
  else await routeStepIn(X, m.a, near, near < at.mid ? 1 : -1);
  C.pose(m.a, F.stand, at.seat("guest") > m.a.x ? 1 : -1);
  await hold(X, f.pa, F.reach, 900, 1);
  C.pose(f.pa, F.sit, 1);
  await $(C.walk(m.a, X.L, at.seat("guest")));
  if (dish) { drop(m.a, held); await swap(X.run, X.booth, "table", 4, 600); }
  return m.a;
}

// ---- the beats (X: the run, the booth, the route to its card, the cast)
const BEATS = {
  // the small hours (or the eve's: half a roof): the parent looks the booth over
  watch: async (X) => {
    const at = spots(X), f = await family(X, { kid: false, lone: true, px: at.mid });
    await hold(X, f.pa, F.look, 1800, 1);
    nod(X.run, f.pa);
    await $(X.C.wait(900));
    await goIn(X, f.pa);
    return $(X.C.wait(2500));
  },
  // someone asleep in the booth: the parent tucks the bag and looks up
  sleep: async (X) => {
    const { run, S, C } = X, at = spots(X), head = at.pt(7, 26);
    for (let t = 0; t < 12000; t += 2200) C.wait(t).then((ok) => ok && rise(run, run.stage, S.zig, head.x, head.y, { dx: 6, up: 22, ms: 2000, clear: true }));
    await $(C.wait(1500));
    const f = await family(X, { kid: false, px: at.pt(22, 0).x });
    await hold(X, f.pa, F.reach, 1200, -1);
    await hold(X, f.pa, F.look, 1500, 1);
    if (starsOut(X.ctx)) { mark(X, "stars"); await swap(run, X.booth, "stars", 1, 2000); } else await $(C.wait(1000));
    nod(run, f.pa);
    await $(C.wait(800));
    await goIn(X, f.pa);
    return $(C.wait(2000));
  },
  // the eve by day: the last branches laid on the roof
  roof: async (X) => {
    const at = spots(X), f = await family(X, { px: at.mid, kx: at.pt(54, 0).x, pc: X.S.branches });
    await hold(X, f.pa, F.reach, 700, 1);
    mark(X, "roof");
    drop(f.pa, f.ph);
    await swap(X.run, X.booth, "roof", 1, 1200);
    X.C.pose(f.pa, F.stand, 1);
    nod(X.run, f.k);
    await hold(X, f.k, F.point, 1200, -1);
    X.C.pose(f.k, F.stand, -1);
    await $(X.C.wait(800));
    return goIn(X, f.k, f.pa);
  },
  // the eve by day: two pieces hung, then the chain, the lantern and the drawing
  hang: async (X) => {
    const { run, booth } = X, at = spots(X), f = await family(X, { px: at.pt(16, 0).x, kx: at.pt(36, 0).x, kc: X.S.apple });
    const st = X.D.st, from = Math.min(6, st.hung | 0), to = Math.min(6, from + 2);
    drop(f.k, f.kh);
    for (let i = from; i < to; i++) {
      await $(X.C.walk(f.pa, X.L, onLeg(X.L, at.pt(HANG_AT[i][0] - 5, 0).x)));
      await hold(X, f.k, F.hold, 700, f.k.x > f.pa.x ? -1 : 1);
      X.C.pose(f.pa, F.reach, 1);
      if (!(await swap(run, booth, `h${i}`, i < HANGINGS.length ? 1 : 0, 600))) return;
      X.C.pose(f.pa, F.stand, 1);
      await $(X.C.wait(500));
    }
    mark(X, "hang");
    if (to >= 6) {
      X.C.pose(f.k, F.reach, -1);
      for (const k of ["chain", "drawing", "lantern"]) { if (!(await swap(run, booth, k, stateOf({ trim: true, hung: 6, roof: 1 })[k], 600))) return; await $(X.C.wait(300)); }
      X.C.pose(f.k, F.stand, -1);
    }
    nod(run, f.pa); nod(run, f.k);
    await $(X.C.wait(900));
    return goIn(X, f.k, f.pa);
  },
  // the eve by day, all done: the family stands back and looks
  admire: async (X) => {
    const at = spots(X), f = await family(X, { px: at.left, kx: at.right });
    X.C.pose(f.pa, F.look, 1); X.C.pose(f.k, F.stand, -1);
    await $(X.C.wait(1800));
    nod(X.run, f.pa); nod(X.run, f.k);
    await $(X.C.walk(f.k, X.L, at.pt(48, 0).x));
    await hold(X, f.k, F.reach, 900, 1);
    const el = firstBox(X.booth) && firstBox(X.booth).el.querySelector('[data-slot="h4"]');
    if (el) X.run.fx(el, [{ transform: "rotate(0deg)" }, { transform: "rotate(4deg)" }, { transform: "rotate(0deg)" }], { duration: 700 });
    X.C.pose(f.k, F.stand, -1);
    await $(X.C.wait(1000));
    return goIn(X, f.k, f.pa);
  },
  // dusk on a candle evening: the two candles lit, the family sits
  candles: async (X) => {
    const f = await family(X);
    X.C.pose(f.k, F.stand, -1);
    await hold(X, f.pa, F.reach, 800, 1);
    mark(X, "candles");
    await swap(X.run, X.booth, "candles", 2, 500);
    await hold(X, f.pa, F.stand, 800, 1);
    sitDown(X, [[f.pa, "parent"], [f.k, "kid"]]);
    await $(X.C.wait(3500));
    return goIn(X, f.k, f.pa);
  },
  // breakfast in the booth (the four kinds lying on the table, as planned)
  breakfast: async (X) => {
    const f = await family(X, { pc: X.S.plate });
    drop(f.pa, f.ph);
    await swap(X.run, X.booth, "table", 2, 600);
    await eat(X, [[f.pa, "parent"], [f.k, "kid"]], 6000);
    return goIn(X, f.k, f.pa);
  },
  // the afternoon: a guest brings a covered dish, all three at the table
  guests: async (X) => {
    const f = await family(X);
    sitDown(X, [[f.pa, "parent"], [f.k, "kid"]]);
    const g = await guestIn(X, f, true);
    if (!g && X.booth.data.table < 4) await swap(X.run, X.booth, "table", 4, 600);
    steam(X, 49);
    await eat(X, [[f.pa, "parent"], [f.k, "kid"], g && [g, "guest"]].filter(Boolean), 5000);
    await sing(X, [f.pa, g]);
    return goIn(X, g, f.k, f.pa);
  },
  // the evening meal (the eve's first, with the loaf and honey; supper after)
  first: (X) => BEATS.supper(X, true),
  supper: async (X, first) => {
    const f = await family(X, X.booth.data.table < 2 ? { pc: X.S.plate } : {});
    if (f.ph) { drop(f.pa, f.ph); await swap(X.run, X.booth, "table", 2, 600); }
    const g = await guestIn(X, f, false);
    const list = [[f.pa, "parent"], [f.k, "kid"], g && [g, "guest"]].filter(Boolean);
    sitDown(X, list);
    steam(X, 24);
    if (first === true) { await hold(X, f.k, F.reach, 900, -1); X.C.pose(f.k, F.sit, -1); }
    mark(X, X.P.beat);
    await eat(X, list, 3500);
    await sing(X, [f.pa, f.k, g]);
    return goIn(X, g, f.k, f.pa);
  },
  // the evening in turn: the child points up through the roof
  stars: async (X) => {
    const f = await family(X), list = [[f.pa, "parent"], [f.k, "kid"]];
    sitDown(X, list);
    mark(X, "stars");
    await $(X.C.wait(1500));
    X.C.pose(f.k, F.point, -1);
    await $(X.C.wait(700));
    if (starsOut(X.ctx)) {
      X.C.pose(f.pa, F.look, 1);
      await swap(X.run, X.booth, "stars", 1, 2000);
      await $(X.C.wait(1800));
    } else {
      X.C.pose(f.k, F.hold, -1);
      bob(X.run, f.k, [0, -2, 0, -2, 0], 800);
      await $(X.C.wait(1600));
    }
    sitDown(X, list);
    await eat(X, list, 2500);
    return goIn(X, f.k, f.pa);
  },
  // the seventh day's evening: the last supper, everyone looks up and goes in
  last: async (X) => {
    const f = await family(X), g = await guestIn(X, f, false), list = [[f.pa, "parent"], [f.k, "kid"], g && [g, "guest"]].filter(Boolean);
    await eat(X, list, 4000);
    list.forEach(([a, who]) => X.C.pose(a, a === f.k ? F.point : F.look, SEATS[who][1]));
    if (starsOut(X.ctx)) { mark(X, "stars"); await swap(X.run, X.booth, "stars", 1, 2000); }
    await $(X.C.wait(1800));
    list.forEach(([a]) => nod(X.run, a));
    await $(X.C.wait(900));
    return goIn(X, g, f.k, f.pa);
  },
  // rain over the meal: a palm out, the plates carried in, the table bare
  indoors: async (X) => {
    const { C, run, booth, S } = X, f = await family(X), list = [[f.pa, "parent"], [f.k, "kid"]];
    sitDown(X, list);
    await $(C.wait(1200));
    await hold(X, f.pa, F.hold, 900, 1);
    const held = [carry(f.pa, S.plate, "carried"), carry(f.k, S.plate, "carried", 3, 0.45)];
    f.pa.still = F.hold; f.k.still = F.hold;
    C.pose(f.pa, F.hold, 1); C.pose(f.k, F.hold, -1);
    mark(X, "indoors");
    await Promise.all([swap(run, booth, "table", 0, 900), swap(run, booth, "candles", 0, 900), swap(run, booth, "kinds", 0, 900)]);
    const at = spots(X);
    await Promise.all([C.walk(f.pa, X.L, at.left), C.walk(f.k, X.L, at.right)]);
    held.forEach((h) => h.remove());
    return goIn(X, f.k, f.pa);
  },
  // the rain goes on: the booth empty, the parent looks at the roof under an umbrella
  empty: async (X) => {
    const at = spots(X), f = await family(X, { kid: false, lone: true, px: at.mid });
    await hold(X, f.pa, F.look, 1800, 1);
    await $(X.C.wait(600));
    await goIn(X, f.pa);
    return $(X.C.wait(3000));
  },
  // dry again: the plates carried back out, the bench wiped, the family sits
  back: async (X) => {
    const f = await family(X, { pc: X.S.plate, kc: X.S.plate });
    drop(f.pa, f.ph); drop(f.k, f.kh);
    mark(X, "back");
    await swap(X.run, X.booth, "table", 2, 700);
    await hold(X, f.pa, [F.hold, F.stand, F.hold], 1300, 1);
    await eat(X, [[f.pa, "parent"], [f.k, "kid"]], 3500);
    return goIn(X, f.k, f.pa);
  },
};
// Without a route to the booth's card: its beat plays by itself while one
// figure walks along the bottom of the screen.
async function boothOnly(X) {
  const { run, booth: d, P } = X, b = P.beat;
  if (b === "roof") { mark(X, "roof"); return swap(run, d, "roof", 1, 1200); }
  if (b === "hang") {
    const from = Math.min(6, X.D.st.hung | 0);
    for (let i = from; i < Math.min(6, from + 2); i++) if (!(await swap(run, d, `h${i}`, i < HANGINGS.length ? 1 : 0, 600))) return false;
    mark(X, "hang");
    if (X.D.st.trim) for (const k of ["chain", "drawing", "lantern"]) await swap(run, d, k, stateOf({ trim: true, hung: 6, roof: 1 })[k], 600);
    return true;
  }
  if (b === "candles") { mark(X, "candles"); return swap(run, d, "candles", 2, 500); }
  if (b === "indoors") { mark(X, "indoors"); return Promise.all([swap(run, d, "table", 0, 900), swap(run, d, "candles", 0, 900)]); }
  if (b === "back") { mark(X, "back"); return swap(run, d, "table", 2, 700); }
  if (b === "breakfast" || b === "supper") return swap(run, d, "table", 2, 700);
  if (b === "guests") return swap(run, d, "table", 4, 700);
  if ((b === "stars" || b === "sleep") && starsOut(X.ctx)) { mark(X, "stars"); return swap(run, d, "stars", 1, 2000); }
  return true;
}
function stroll(X0) {
  const { run, side } = X0, eve = X0.ctx.part === "lead";
  return castPass(run, { side, legs: null }, async (C) => {
    const X = { ...X0, C }, a = actor(X, eve ? "parent" : "guest", true);
    carry(a, eve ? X.S.branches : X.S.dish, "carried", 3, 0.36);
    a.still = F.hold;
    return C.stroll(a, side, 11000);
  });
}

// ---- one sequence
async function show(run, ctx) {
  const S = sprites(), H = run.sk || (run.sk = { seq: 0, booth: null }), D = diaryOf(run, "skDate");
  const seq = H.seq++, side = seq % 2 ? -1 : 1;
  if (!(await run.settle(1500))) return;
  const P = { ...plan(ctx, D.st), wind: windOf(ctx) }, look = LOOKS.of(ctx), booth = boothOn(run, S, P);
  const X0 = { run, S, ctx, P, D, seq, side, booth, look, slip: !!look.slip };
  if (booth) await prime(run, booth, P);
  const el = booth && booth.data.el, r = el && routeToCard(run, el, side, { room: 48 });
  if (!r) { await Promise.all([stroll(X0), booth ? boothOnly(X0) : true]); return run.sleep(1200); }
  await castPass(run, { side, legs: r.legs, stand: F.stand, speed: 56, cycle: 480 }, async (C, legs) => {
    const L = legs[r.k];
    stretchLeg(L, L.x0 - legDir(L) * 200, L.x1 + legDir(L) * 200, 8);
    await BEATS[P.beat]({ ...X0, C, legs, k: r.k, L });
  });
  return run.sleep(1500);
}

defineSeason({
  id: "sukkot-us",
  name: "Sukkot",
  since: "0.3.1",
  cultures: ["usa"],
  region: "Jewish communities",
  date: DATE.hebrew(7, 15, 7),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    actor: { name: "the parent", select: '[data-sf-actor="parent"]' },
    decor: { name: "the booth", id: "booth", min: 1 },
  },
  internals: {
    ART, sprites, PEOPLE, F, SEATS, ROOF, ROOF_GAPS, HANGINGS, CHAIN, DRAWING, LANTERN, FOUR_KINDS, MYRTLE_UP, COMES_BACK, CANDLE_EVES, SLEEPS_OUT,
    BEATS, SLOTS, HANG_AT, SWAY_BOX, TABLE, KINDS_AT, CITRON, CANDLE_X, NEED, SMALL, GUESTS,
    plan, marked, sabbath, starsOut, candleEve, steams, stateOf, walls, roof, bundle, kinds, table, candles, openShare, outline,
  },
});

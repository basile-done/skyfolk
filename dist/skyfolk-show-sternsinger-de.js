// Skyfolk 0.3.4, show file "sternsinger-de": built from src/seasons/sternsinger-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "sternsinger-de";
export const helpers = ["diary","doors","route","spots"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, DOOR_PAL, KEEP, LOOKS, PAL, STOP, WILD, actorAt, blankFirst, boxesOf, cardLeg, cardSpots, castPass, cell, defineSeason, diaryMark, diaryOf, doorStop, edgeLeg, evening, frameHtml, grid, groupPass, houseFront, keepChoice, lampsLit, lazyArt, line, nod, onActor, out, pen, puff, px, rise, route, routeStepOut, routeToCard, routeVia, safe, setFrame, settleIn, snowTop, spotFrame, steadyGlowHtml, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// sternsinger-de: Sternsinger (the star singers), 6 Jan (5 Jan: three children in crowns and robes go from door to door behind a star, sing at a door and are given a coin; 6 Jan: at a door they sing, say their verse, chalk the year and C+M+B over the lintel and a coin drops in the tin, then on to the next door; 7 Jan: the chalk stays over the doors and a neighbour looks up at it; small hours and evenings are quiet)
//
// Around 6 January, children in Germany go from door to door as Sternsinger,
// dressed as the three kings in home-made crowns and robes, with a star on a
// pole and a collecting tin. At each door they sing and say a verse, then
// write the blessing over the door in chalk: the year, a star and C+M+B with
// small crosses between the letters, the last two digits of the year.
//
// The show: three children (plainly children, every face the project's one
// face), a star on a pole, a plain tin, and a doorway of the show's own (a
// wall, a door and a dark lintel board) on up to three cards. The chalk line
// is the one piece of writing the show draws, as its brief says: eleven
// 3 x 5 pixel glyphs on the lintel, the year taken from the date played. The
// householder is an ordinary person who opens, watches, gives the coin and
// waves; the children say the verse.
//
// The story, by part and time of day (sceneOf(); the unit tests pin it down):
//   lookup  one adult (a neighbour, a lantern in the dark), no children: the small
//           hours of every day, and the whole of 7 Jan (in the morning and
//           the afternoon a child of the house points up at the chalk too);
//   walk    5 Jan, dawn to dusk: the group on its way, a song and a coin at
//           one door, no chalk;
//   visit   6 Jan, dawn to dusk: song, door opens, verse, chalk, coin;
//   home    the evening of 5 and 6 Jan: the group walks home with a grown-up
//           and a lantern along the street (every door chalked on the 6th).
// What stands on the cards comes from the part and the time of day alone
// (chalkCount()), raised by what the date has seen (the street on the
// date's diary: each house's card, colour and glyphs, marked as each glyph
// lands). Once every standing door is chalked, the next visit goes on to a
// new bare house (nextHouse()): a house chalked in an earlier round makes
// room first, then the one the children wrote longest ago; the new house
// never has a door colour that stands on the street, nor one the date has
// seen chalked on that card (lookFor()), so a chalked door never comes back
// bare.
// A doorway stands only on a card that can hold the beat (MIN_W); where no
// door has room, the scene plays at a doorway on the screen's bottom edge.
//
// Weather (plan()): rain and storm bring umbrellas and a shorter song (the
// chalk is written under the eave and stays); wind blows the chalk dust; a
// storm hurries the group; snow lies on the crowns and the eave; the dusk,
// the evening and fog light the panes (dark in the small hours but in fog);
// fog lights the lamps; the cold rubs hands before the chalk; heat leaves
// the door ajar.

// ---- art
const SP_PAL = {
  ...PAL,
  c: "#2f2a3a", // the coats under the robes
  E: "#2a6b34", // the green robe's fold
  j: "#b8860b", // the crown's band
  h: "#f1ece0", H: "#cfc8b4", // whitewash and its shade
  X: "#3b3f48", x: "#575c66", // the eave's tiles
  t: "#9a9ea6", // stone
  W: "#3b4a63", // window glass
  J: "#ffe2a0", // a lit pane
  m: "#5a3d22", // the room behind the door
  z: "#c9ccd1", // the tin
  ...DOOR_PAL.portaAzul,
};
// The people, 12 wide, facing right: rows 0-2 are free (the crown, a hat),
// hair, the face (skin and one eye, the project's one face), a cloak over a
// dark coat, boots. Frames: walk 0-3, jump 4, slip 5, stand 6, sing 7,
// cheer 8, reach 9, rub 10.
const FR = { stand: 6, sing: 7, cheer: 8, reach: 9, rub: 10 };
const ARMS = {
  hold: [[8, 9], [9, 10], [10, 10, "s"]],
  cheer: [[9, 8], [10, 7], [10, 6, "s"], [2, 8], [1, 7], [1, 6, "s"]],
  reach: [[9, 9], [10, 8], [10, 7], [10, 6, "s"]], // the arm raised, the hand straight up: pointing at the lintel
  rub: [[8, 9], [9, 9], [9, 10, "s"], [8, 10, "s"]],
  slip: [[9, 9], [10, 9], [11, 9, "s"], [2, 9], [1, 9], [0, 9, "s"]],
};
const LEGS = [
  ["...LL..LL...", "..LL....LL..", ".BBB....BBB."], ["....LLLL....", "....LLLL....", "....BBBBB..."],
  ["...LL..LL...", "...LL...LL..", "..BBB...BBB."], ["....LLLL....", "....LL.LL...", "....BBBBB..."],
  ["...LL.LL....", "..LL....LL..", "..BB.....BB."], [".LL......LL.", "LL........LL", "BB........BB"],
  ["...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
];
// Each person: hair (A), robe or coat (C, its fold K); the face is the same for all.
const KIDS = {
  kreide: { A: "a", C: "r", K: "d", long: false, stick: true }, // red robe: writes the chalk (a white stick in the raised hand)
  ster: { A: "l", C: "u", K: "v", long: true }, // blue robe: the star
  dose: { A: "y", C: "e", K: "E", long: false }, // green robe: the tin
  haus: { A: "k", C: "y", K: "j", long: true }, // a child of the house, a yellow coat, no crown
  neighbour: { A: "a", C: "b", K: "a", long: false, hat: "r", extra: 3 }, // an ordinary grown-up in a coat
};
function bodyFrame(k, arm, legs, o = {}) {
  const ex = k.extra || 0, g = grid(12, 15 + ex), [P, H] = pen(g);
  H(3, 8, 3, k.A);
  for (let y = 4; y <= 6; y++) { H(4, 8, y, "s"); P(3, y, k.A); }
  P(4, 4, k.A); H(5, 7, 7, "s");
  if (k.long) for (let y = 4; y <= 8; y++) P(2, y, k.A);
  if (k.hat) { H(3, 8, 2, k.hat); H(4, 7, 1, k.hat); }
  P(7, 5, "k");
  if (o.mouth) P(8, 6, "k");
  H(3, 8, 8, k.C);
  for (let y = 9; y <= 11 + ex; y++) { H(y < 11 ? 2 : 1, y < 11 ? 8 : 9, y, k.C); P(y < 11 ? 2 : 1, y, k.K); }
  H(7, 8, 9, "c"); H(7, 8, 10, "c");
  for (const [x, y, c] of ARMS[arm] || []) P(x, y, c || "c");
  if (arm === "reach" && k.stick) { P(10, 5, "n"); P(10, 4, "n"); }
  LEGS[legs].forEach((row, i) => [...row].forEach((c, x) => { if (c !== ".") P(x, 12 + ex + i, c === "L" ? "c" : "k"); }));
  return out(g);
}
const bodyFrames = (k) => [
  ...[0, 1, 2, 3, 4].map((l) => bodyFrame(k, "hold", l)), bodyFrame(k, "slip", 5), bodyFrame(k, "hold", 6),
  bodyFrame(k, "hold", 6, { mouth: true }), bodyFrame(k, "cheer", 6, { mouth: true }), bodyFrame(k, "reach", 6), bodyFrame(k, "rub", 6),
];
const BODY = Object.fromEntries(Object.entries(KIDS).map(([n, k]) => [n, bodyFrames(k)]));

// The gold crown, 9 x 4: three points, a band with two red stones; 1 with snow on its points.
const CROWN = [["y...y...y", "yy.yyy.yy", "yyyyyyyyy", "jjrjjjrjj"], ["n...n...n", "nn.nnn.nn", "yyyyyyyyy", "jjrjjjrjj"]];
// The star on its pole, 11 x 20: 0 and 1 turn; 2 the pole leans away (the head to the left).
function starFrame(f) {
  const g = grid(11, 20), [P] = pen(g), top = [["...y...", "..yyy..", "yyyyyyy", ".yyjyy.", "..yyy..", ".yy.yy.", "y.....y"],
    ["...y...", "...y...", ".yyyyy.", "..yjy..", "..yyy..", ".y...y.", "......."]][f === 1 ? 1 : 0], ox = f === 2 ? 0 : 2;
  top.forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") P(ox + x, y, c); }));
  for (let r = 0; r < 13; r++) P(f === 2 ? (r < 4 ? 3 : r < 9 ? 4 : 5) : 5, 7 + r, "b");
  return out(g);
}
const STAR = [0, 1, 2].map(starFrame);
// The collecting tin, 5 x 6: 0, 1 a coin in the slot. A plain tin.
const TIN = [[".zkz.", "zzzzz", "zuuuz", "zuuuz", "zzzzz", "zzzzz"], [".yyy.", "zzkzz", "zuuuz", "zuuuz", "zzzzz", "zzzzz"]];
const COIN = ["yy", "yy"];
const LANTERN = [".k.", "yyy", "yJy", "yyy"];
const NOTE = [
  ["..k..", "..kk.", "..k.k", "..k..", "kkk..", "kkk..", "....."],
  [".kkkk", ".k..k", ".k..k", ".k..k", "kk.kk", "kk.kk", "....."],
];
const PANE = Array(6).fill("JJJJJJ");

// The chalk's letters, 3 x 5 (the star and M 5 wide), in frames of 5 x 5:
// 0-9 the digits, 10 the star, 11 a small cross, 12 C, 13 M, 14 B.
const FONT = [
  ["XXX", "X.X", "X.X", "X.X", "XXX"], [".X.", "XX.", ".X.", ".X.", "XXX"], ["XXX", "..X", "XXX", "X..", "XXX"], ["XXX", "..X", "XXX", "..X", "XXX"],
  ["X.X", "X.X", "XXX", "..X", "..X"], ["XXX", "X..", "XXX", "..X", "XXX"], ["XXX", "X..", "XXX", "X.X", "XXX"], ["XXX", "..X", "..X", ".X.", ".X."],
  ["XXX", "X.X", "XXX", "X.X", "XXX"], ["XXX", "X.X", "XXX", "..X", "XXX"],
  ["..X..", ".XXX.", "XXXXX", ".XXX.", ".X.X."], ["...", ".X.", "XXX", ".X.", "..."], ["XXX", "X..", "X..", "X..", "XXX"],
  ["X...X", "XX.XX", "X.X.X", "X...X", "X...X"], ["XX.", "X.X", "XX.", "X.X", "XX."],
];
const GLYPHS = FONT.map((rows) => rows.map((r) => r.replace(/X/g, "n").padEnd(5, ".")));
const GLYPH_FRAME = { "*": 10, "+": 11, C: 12, M: 13, B: 14 };
const GLYPH_W = { "*": 5, M: 5 };

// The doorway, 52 x 24: an eave, a dark lintel board across the full width
// (where the chalk goes), a whitewashed wall with two windows, a door 12 wide
// on a stone step. 0 shut, 1 ajar, 2 open (the householder), 3 the hand out
// to the left, 4 the hand out to the right, 5 a wave.
const WW = 52, WH = 24;
function wall(f) {
  const g = grid(WW, WH), [P, H, V] = pen(g);
  H(0, 51, 0, "X");
  for (let x = 0; x < WW; x++) P(x, 1, x % 2 ? "x" : "X");
  for (let y = 2; y <= 8; y++) H(1, 50, y, y === 2 ? "b" : "a");
  for (let y = 9; y < WH; y++) { H(0, 51, y, y >= 22 ? "B" : "h"); P(51, y, y >= 22 ? "B" : "H"); }
  for (const x0 of [5, 41]) { for (let y = 12; y <= 17; y++) H(x0, x0 + 5, y, "W"); H(x0 - 1, x0 + 6, 18, "t"); }
  H(17, 34, 22, "t"); H(17, 34, 23, "t");
  H(19, 32, 10, "G"); V(19, 11, 21, "G"); V(32, 11, 21, "G");
  if (f === 0) { for (let y = 11; y <= 21; y++) H(20, 31, y, "D"); P(29, 16, "y"); return out(g); }
  for (let y = 11; y <= 21; y++) H(20, 31, y, "m");
  if (f === 1) { for (let y = 11; y <= 21; y++) H(26, 31, y, "D"); P(27, 16, "y"); return out(g); }
  for (let y = 11; y <= 21; y++) H(20, 21, y, "D");
  H(24, 27, 12, "q"); H(23, 28, 13, "q");
  for (let y = 14; y <= 16; y++) H(24, 27, y, "s");
  P(24, 15, "k"); P(27, 15, "k");
  for (let y = 17; y <= 21; y++) H(23, 28, y, "Q");
  const down = (x) => { P(x, 18, "Q"); P(x, 19, "Q"); P(x, 20, "s"); };
  if (f === 2) { down(22); down(29); }
  if (f === 3) { H(17, 22, 18, "Q"); H(15, 16, 18, "s"); down(29); }
  if (f === 4) { H(29, 34, 18, "Q"); H(35, 36, 18, "s"); down(22); }
  if (f === 5) { down(22); P(29, 18, "Q"); P(30, 17, "Q"); P(30, 16, "s"); P(30, 15, "s"); }
  return out(g);
}
const WALL = [0, 1, 2, 3, 4, 5].map(wall);
// The houses' looks: six door colours (the shared three and three of the
// show's own) on three washes; look v is door v % ND on wash floor(v / ND).
const DOOR_LOOK = {
  ...DOOR_PAL,
  tuerRot: { D: "#8e2f2a", G: "#b4544a", B: "#6b6f78", Q: "#3f6b4a", q: "#7a4a2a" },
  tuerGrau: { D: "#46505c", G: "#6c7888", B: "#9a7a4a", Q: "#a0522d", q: "#d2b45a" },
  tuerPetrol: { D: "#245f63", G: "#46898c", B: "#7d6a5a", Q: "#6a4a8a", q: "#3a2a1a" },
};
const WASH = [{ h: "#f1ece0", H: "#cfc8b4" }, { h: "#efdcae", H: "#cfbb86" }, { h: "#eed8cf", H: "#d0b4a8" }];
const DOORS = Object.keys(DOOR_LOOK), ND = DOORS.length, NL = ND * WASH.length;
const doorOf = (v) => v % ND, wallName = (v) => `wand${v}`;
const art = (frames, o) => ({ frames, pal: SP_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.entries(BODY).map(([n, f]) => [n, art(f)])),
  kidSnow: over(snowTop(BODY.kreide, { rel: true, maxRow: 2 })),
  adultSnow: over(snowTop(BODY.neighbour, { rel: true, maxRow: 2 })),
  crown: art(CROWN), star: art(STAR), tin: art(TIN), coin: art([COIN]), lantern: art([LANTERN]),
  note0: art([NOTE[0]]), note1: art([NOTE[1]]), pane: over([PANE]), glyph: over(GLYPHS),
  ...Object.fromEntries(Array.from({ length: NL }, (_, v) => [wallName(v), art(WALL, { pal: { ...SP_PAL, ...DOOR_LOOK[DOORS[doorOf(v)]], ...WASH[Math.floor(v / ND)] } })])),
  wallSnow: over(snowTop([WALL[0]], { maxRow: 1 })),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const CELLS = ["small", "dawn", "morning", "afternoon", "dusk", "night"];
const SCENE = {
  lead: ["lookup", "walk", "walk", "walk", "walk", "home"],
  day: ["lookup", "visit", "visit", "visit", "visit", "home"],
  after: ["lookup", "lookup", "lookup", "lookup", "lookup", "lookup"],
};
const sceneOf = (ctx) => SCENE[ctx.part][cell(ctx)];
// Doors with chalk on them when a window opens, of n doors: one from an
// earlier round (two from the afternoon of the 6th), always one bare door
// left while the children sing, all of them in the evening of the 6th and
// on the 7th. Never falls from one time of day to the next, nor from one part to the next.
function chalkCount(part, ci, n) {
  if (part === "after" || (part === "day" && ci === 5)) return n;
  return Math.max(0, Math.min(part === "day" && (ci === 3 || ci === 4) ? 2 : 1, n - 1));
}
function plan(ctx) {
  const f = ctx.family, wild = WILD(f), ci = cell(ctx), part = ctx.part;
  return {
    part, ci, cell: CELLS[ci], scene: SCENE[part][ci],
    child: part === "after" && (ci === 2 || ci === 3),
    lit: ci === 0 ? f === "fog" : lampsLit(ctx) || f === "storm", lamp: f === "fog", lantern: ci === 0 || lampsLit(ctx),
    short: f === "rain" || wild, hurry: wild, ajar: ctx.band === "hot",
    cold: ctx.band === "freezing" || ctx.band === "cold", wind: windOf(ctx), wet: f === "rain" || f === "storm",
  };
}
// The year in the blessing: the year of the date played. A date outside
// January (only a preview with no date of its own plays one) gives the year
// of the 6 January that comes next.
function yearOf(date) {
  const d = date && date.getFullYear ? date : new Date();
  return d.getFullYear() + (d.getMonth() >= 6 ? 1 : 0);
}
// 20*C+M+B+27: the first two digits, a star, C+M+B with a cross between the letters, a cross, the last two digits.
function chalkOf(year) {
  const y = String(year).padStart(4, "0");
  return [y[0], y[1], "*", "C", "+", "M", "+", "B", "+", y[2], y[3]];
}
// Where each glyph of the line stands on the lintel (art px from the wall's left edge) and its frame.
function chalkLayout(year) {
  const list = chalkOf(year), w = (c) => GLYPH_W[c] || 3, total = list.reduce((s, c) => s + w(c) + 1, -1);
  let x = Math.floor((WW - total) / 2);
  return list.map((c) => { const g = { c, f: GLYPH_FRAME[c] != null ? GLYPH_FRAME[c] : +c, x, w: w(c) }; x += w(c) + 1; return g; });
}
// Where figures stand before the wall (x0, w: its box on a leg L): the
// centres of up to n places on the side the leg comes from, nearest first,
// each 10 px clear of the wall and 6 px clear of the next (24 px figures),
// all on the leg.
const KIDW = 28, OFF0 = 22, STEP = 30;
function slots(L, x0, w, n = 3) {
  const d = Math.sign(L.x1 - L.x0) || 1, list = [];
  for (let k = 0; k < n; k++) {
    const x = d > 0 ? x0 - OFF0 - STEP * k : x0 + w + OFF0 + STEP * k;
    if ((x - L.x0) * d < 0 || (L.x1 - x) * d < 0) break;
    list.push(x);
  }
  return list;
}
// The narrowest card a doorway stands on: the wall (108 px with its ring,
// 6 px in) at the card's far end leaves the three places (OFF0 + 2 x STEP =
// 82 px) on the leg, which runs 26 px in from the card's ends: 6 + 108 + 82
// + 26 = 222 px. A door with no room in the end (the core slides it along
// its card) sends the scene to the doorway on the screen's bottom edge.
const MIN_W = 230, DOOR_SPOT = { w: 108, up: 48 };

// The street: the houses standing today, kept on the date's diary
// ({ el, v, g, n, w }: the card, the house's look, the glyphs written, the
// house's number, and when the children began its chalk on view: none for a
// house chalked in an earlier round), so a door keeps its look and every
// glyph that was seen. The date also keeps every look seen chalked on each
// card (seen: [{ el, v, n }], in the order the chalk was first seen).
// A look for a new house on card el, of n made so far: never a door colour
// that stands on the street (others: their looks), nor one seen chalked on
// that card; past those, a look not seen chalked there; past those (a long
// day on few cards), the one seen chalked there longest ago. → { v, rank } (0 best).
function lookFor(others, seen, el, n) {
  const here = seen.filter((q) => q.el === el), doors = new Set(others.map(doorOf));
  const order = Array.from({ length: NL }, (_, k) => (n + k) % NL).filter((v) => !doors.has(doorOf(v)));
  const a = order.find((v) => !here.some((q) => doorOf(q.v) === doorOf(v)));
  if (a != null) return { v: a, rank: 0 };
  const b = order.find((v) => !here.some((q) => q.v === v));
  if (b != null) return { v: b, rank: 1 };
  const last = (v) => here.map((q) => q.v).lastIndexOf(v);
  return { v: order.reduce((m, v) => (last(v) < last(m) ? v : m), order[0]), rank: 2 };
}
// What the date has seen chalked, with the chalked houses of a street.
const seenWith = (seen, houses) => (seen || []).concat(houses.filter((h) => h.g > 0).map((h) => ({ el: h.el, v: h.v, n: h.n })));
// The houses for a window on the chosen cards (els): the ones the date has
// seen on those cards as they were, new ones on the others; then chalked
// up to k0 in order (an earlier round's). Never takes a glyph away.
function streetOf(had, els, k0, made, seen = []) {
  const houses = [], kept = had.filter((q) => els.includes(q.el)), was = seenWith(seen, had);
  for (const el of els) {
    const h = kept.find((q) => q.el === el);
    if (h) { houses.push({ ...h }); continue; }
    const others = houses.concat(kept.filter((q) => !houses.some((x) => x.el === q.el))).map((q) => q.v);
    houses.push({ el, v: lookFor(others, was, el, made).v, g: 0, n: made });
    made++;
  }
  let done = houses.filter((h) => h.g >= 11).length;
  for (const h of houses) if (done < k0 && h.g < 11) { h.g = 11; done++; }
  return { houses, made };
}
// On to the next door, every standing door chalked: a house chalked in an
// earlier round makes room first (the oldest), else the one the children
// wrote longest ago; a new bare house comes on a free card (free: the
// cards with no door, best first) or in its place, wherever lookFor() has
// the best look. → { houses, made, i (the place that changed) }.
function nextHouseOf(houses, free, made, seen = []) {
  const age = (h) => (h.w == null ? h.n - 1e9 : h.w);
  const i = houses.reduce((b, h, k) => (age(h) < age(houses[b]) ? k : b), 0), old = houses[i];
  const others = houses.filter((h, k) => k !== i).map((h) => h.v), was = seenWith(seen, houses);
  let best = null;
  for (const el of [...(free || []), old.el]) {
    const L = lookFor(others, was, el, made);
    if (!best || L.rank < best.rank) best = { el, v: L.v, rank: L.rank };
  }
  const list = houses.map((h, k) => (k === i ? { el: best.el, v: best.v, g: 0, n: made } : { ...h }));
  return { houses: list, made: made + 1, i };
}

// ---- the figures
const CROWNED = new Set(["kreide", "ster", "dose"]);
const ACTOR = { kreide: { name: "kreide" }, ster: { name: "ster" }, dose: { name: "dose" }, haus: { name: "haus" }, neighbour: { name: "neighbour" } }; // data-sf-actor
const WALLS = { id: "tueren" }; // data-sf-decor
// A note of the song: inside the singer's box, from just above the crown,
// rising as far as the room under the keep-clear line allows.
function note(X, m, f) {
  const a = m.a, sp = X.S[`note${f}`], at = actorAt(a.el), y = -2;
  const up = Math.max(4, Math.min(22, at ? at.top + y - sp.h - KEEP.y - 2 : 22));
  return rise(X.run, a.el, sp, a.w / 2, y, { cls: "sf-note", up, ms: 1700, dx: (Math.random() - 0.5) * 8 });
}
function person(X, kind) {
  const { C, S, run, look, ctx, P } = X;
  const umbrella = { ster: [6, -14], dose: [6, -14], neighbour: [6, -16], haus: [6, -12] }[kind] || null;
  const a = C.actor(S[kind], ACTOR[kind].name, { dress: (el) => LOOKS.dress(run, el, look, {
    umbrella, strips: { snow: S[kind === "neighbour" ? "adultSnow" : "kidSnow"] }, glow: kind === "ster" ? 70 : 0, mouth: [6, 11],
  }) });
  const m = { kind, a };
  if (CROWNED.has(kind)) m.crown = wearFrame(a.el, S.crown, 3, 0, "crown", ctx.family === "snow" ? 1 : 0);
  if (kind === "ster") { m.prop = wearFrame(a.el, S.star, 10, -18, "star", 0); }
  if (kind === "dose") m.prop = wearFrame(a.el, S.tin, 16, 14, "tin", 0);
  if (kind === "neighbour" && P.lantern) {
    wearFrame(a.el, S.lantern, 2, 30, "lantern", 0);
    a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(46, 9, 36, { opacity: 0.5, attrs: 'data-look="lamp"' }));
  }
  return m;
}
const kidsOf = (X) => X.M.filter((m) => CROWNED.has(m.kind));
const stance = (X, m, dir) => { X.C.pose(m.a, FR.stand, dir); if (m.kind === "ster" && m.prop) setFrame(m.prop, X.S.star, 2); };

// The song for ms: notes rise and the mouths open in turn.
async function sing(X, ms) {
  const { C } = X, n = Math.max(2, Math.round(ms / 400));
  for (let k = 0; k < n; k++) {
    kidsOf(X).forEach((m) => C.pose(m.a, k % 2 ? FR.stand : FR.sing, X.dir));
    const kids = kidsOf(X);
    if (kids.length && k % 3 !== 2) note(X, kids[k % kids.length], (k >> 1) % 2);
    await $(C.wait(400));
  }
  kidsOf(X).forEach((m) => C.pose(m.a, FR.stand, X.dir));
  return true;
}

// ---- the doorways
const spotAt = (box) => box.data.spots.find((k) => k.el === box.card.el) || {};
function glyphHtml(S, g, i, left, top) {
  return frameHtml(S.glyph, g.f, left + 2 * (1 + g.x), top + 2 * (1 + 3), { attrs: `data-glyph="${i}"` });
}
// What a doorway shows besides its wall: panes, a lamp, snow on the eave, the chalk so far.
function extras(X, box, s, left, top) {
  const { S } = X, c = box.ctx || X.ctx;
  let html = "";
  if (s.lamp) html += steadyGlowHtml(60, left + 54, top + 14, { opacity: 0.45 });
  if (s.lit) html += frameHtml(S.pane, 0, left + 12, top + 26, { attrs: "data-pane" }) + frameHtml(S.pane, 0, left + 84, top + 26, { attrs: "data-pane" });
  if (c.family === "snow") html += frameHtml(S.wallSnow, 0, left, top, { attrs: "data-snow" });
  const lay = X.layout;
  for (let i = 0; i < s.glyphs; i++) html += glyphHtml(S, lay[i], i, left, top);
  return html;
}
const doorCards = (run) => upperCards(DECOR.forDecor(run.owner), MIN_W);
// The street's houses as the diary keeps them (what is on the cards now).
// Every house seen chalked is kept too, by its card and look, in the order its chalk was first seen.
function keepStreet(X) {
  const D = X.D, had = D.st.seen || [], add = X.spots.filter((s) => s.glyphs > 0 && !had.some((q) => q.n === s.n));
  if (add.length) diaryMark(D, "seen", had.concat(add.map((s) => ({ el: s.el, v: s.v, n: s.n }))));
  diaryMark(D, "houses", X.spots.map((s) => ({ el: s.el, v: s.v, g: Math.max(0, s.glyphs), n: s.n, w: s.w })));
}
function wallsFor(X) {
  const { run, S, st, D, P } = X;
  if (!st.walls || st.walls.dead) {
    const had = D.st.houses || [], max = innerWidth < 600 ? 2 : 3;
    const list = keepChoice(doorCards(run), new Set(had.map((h) => h.el)), max, () => true, DOOR_SPOT);
    if (!list.length) return (st.walls = null);
    const street = streetOf(had, list.map((c) => c.el), chalkCount(P.part, P.ci, list.length), D.st.made || 0, D.st.seen), sp = S[wallName(0)];
    diaryMark(D, "made", street.made);
    st.walls = cardSpots(run, WALLS.id, street.houses.map((h, i) => ({ el: h.el, frac: [0.75, 0.3, 0.55][i], frame: 0, v: h.v, n: h.n, w: h.w, i, glyphs: h.g, lit: P.lit, lamp: P.lamp })), {
      h: sp.h, sink: 2, sprite: (box) => S[wallName(spotAt(box).v || 0)],
      drawn: (box, s) => {
        s.w = sp.w;
        box.el.insertAdjacentHTML("beforeend", extras(X, box, s, s.x0 - box.x, box.h - sp.h));
      },
    });
    X.spots = st.walls.data.spots;
    keepStreet(X);
  }
  return st.walls;
}
// Every standing door chalked: a new bare house comes on (nextHouseOf());
// the house that makes room fades out first. Marked when drawn.
async function nextHouse(X, walls) {
  const { run, D } = X, used = new Set(X.spots.map((s) => s.el));
  const free = blankFirst(doorCards(run).filter((c) => !used.has(c.el)), DOOR_SPOT).map((c) => c.el);
  const next = nextHouseOf(X.spots.map((s) => ({ el: s.el, v: s.v, g: s.glyphs, n: s.n, w: s.w })), free, D.st.made || 0, D.st.seen);
  const s = X.spots[next.i], h = next.houses[next.i], old = boxesOf(walls).find((b) => b.card.el === s.el);
  if (old) await run.fx(old.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }).finished.catch(() => {});
  if (walls.dead || run.dead) return false;
  Object.assign(s, { el: h.el, v: h.v, n: h.n, w: undefined, glyphs: 0 });
  diaryMark(D, "made", next.made);
  keepStreet(X);
  DECOR.redraw(walls);
  const box = boxesOf(walls).find((b) => b.card.el === s.el);
  if (box) settleIn(run, box, { el: box.el.querySelector("[data-spot]"), ms: 520 });
  return true;
}
// A doorway's handle for the scene: its spot, its frames, its chalk. One kind on a card, one fixed to the screen (no cards).
function handleOf(X, s) {
  const { run, S } = X;
  return {
    s, w: S[wallName(0)].w,
    frame: (f) => (s.stage ? (setFrame(s.stage.querySelector("[data-spot]"), S[wallName(0)], f), s.stage) : spotFrame(X.st.walls, s, f)),
    glyph(i) {
      const g = X.layout[i], html = glyphHtml(S, g, i, s.stage ? 0 : s.x0 - this.box().x, s.stage ? 0 : this.box().h - S[wallName(0)].h);
      s.glyphs = i + 1;
      if (!s.stage) { // marked as it lands: a scroll or the window's end keeps it
        if (s.w == null) { s.w = (X.D.st.wn || 0) + 1; diaryMark(X.D, "wn", s.w); }
        keepStreet(X);
      }
      const host = s.stage || (this.box() && this.box().el);
      if (!host) return;
      host.insertAdjacentHTML("beforeend", html);
      const el = host.lastElementChild;
      if (el) run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 260 });
    },
    box: () => boxesOf(X.st.walls).find((b) => b.card.el === s.el) || null,
    dust(i) {
      const g = X.layout[i], x = s.x0 + 2 * (1 + g.x) + g.w, y = s.y0 + 2 * (1 + 3) + 5;
      puff(run, x, y, { n: 3, spread: 8, colour: "#ffffff", ms: 520, dx: X.P.wind >= 2 ? 26 : 0, dy: 4 });
    },
  };
}
// The doorway on the screen's bottom edge for the scene (no cards).
function stageWall(X) {
  const { run, S } = X, sp = S[wallName(Math.floor(Math.random() * ND))], x0 = Math.round(innerWidth / 2 - sp.w / 2), y0 = innerHeight - sp.h + 2;
  const el = document.createElement("div");
  el.dataset.sfStageWall = "";
  el.style.cssText = `position:absolute;left:${x0}px;top:${y0}px;width:${sp.w}px;height:${sp.h}px`;
  el.innerHTML = frameHtml(sp, 0, 0, 0, { attrs: "data-spot" });
  if (X.P.lit) el.insertAdjacentHTML("beforeend", frameHtml(S.pane, 0, 12, 26, {}) + frameHtml(S.pane, 0, 84, 26, {}));
  run.stage.appendChild(el);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
  const s = { el: null, stage: el, x0, y0, w: sp.w, cx: x0 + sp.w / 2, glyphs: 0, i: 0 };
  return { s, el };
}

// ---- choosing the door and the route to it
// A door for the scene: bare (o.bare true), chalked (false) or either, with
// o.need places before it on the side the group comes from. → { s, card, legs, k, xs } or null.
function doorFor(X, o) {
  const { run, st } = X, cards = DECOR.forPass(run.owner), spots = X.spots;
  const wallEls = new Set(spots.map((s) => s.el));
  const cand = spots.filter((s) => (o.bare === true ? s.glyphs < 11 : o.bare === false ? s.glyphs >= 11 : true) && s.cx != null)
    .sort(() => Math.random() - 0.5);
  for (const s of cand) {
    const card = cards.find((c) => c.el === s.el);
    if (!card) continue;
    for (const side of [X.side, -X.side]) {
      const L = cardLeg(card, side, 26), xs = slots(L, s.x0, s.w, o.need);
      if (xs.length < o.need) continue;
      const plat = cards.filter((c) => c.el === card.el || !wallEls.has(c.el));
      const rt = routeToCard(run, card.el, side, { cards: plat });
      const legs = rt ? rt.legs.slice() : [L], k = rt ? rt.k : 0;
      legs[k] = { ...L, x1: xs[0] };
      return { s, card, legs, k, xs };
    }
  }
  return null;
}
// A route over the cards no doorway stands on (the way home, a walk with no stop). → legs or null.
function plainLegs(X) {
  const { run } = X, wallEls = new Set(X.spots.map((s) => s.el)), cards = DECOR.forPass(run.owner).filter((c) => !wallEls.has(c.el));
  return routeVia(run, { cards, side: X.side, room: 56, max: 4 });
}
// Every figure leaves the way it came, the farthest from the door first, so
// nobody walks through another: back along the door's card to the end it
// came in by, then off it, over the screen's edge where the card ends there
// (EDGE px or less), else a hop down off the card. On the bottom edge (no
// card) the walk back takes them off the screen.
const EDGE = 80;
async function leaveBack(X, m, i, n, L, d) {
  const { C } = X;
  if (!(await C.wait((n - 1 - i) * 700))) return false;
  if (!(await C.walk(m.a, L, L.x0, m.a.speed))) return false;
  if (!L.c) return true;
  if ((d > 0 ? L.x0 : C.vw - L.x0) <= EDGE) return C.exit(m.a, -d);
  return routeStepOut({ C, L }, m.a, -d, 0);
}

// ---- the scenes
// The three kids at a door. o.verse, o.chalk: the 6th's beats; without them the 5th's song and coin.
async function atDoor(X, W, o) {
  const { C, P, S, run } = X, [kre, dos, ste] = X.M, d = X.dir, L = X.L, s = W.s;
  const songMs = P.hurry ? 1200 : P.short ? 2400 : 3600, hand = d > 0 ? 3 : 4;
  kidsOf(X).forEach((m) => stance(X, m, d));
  await $(C.wait(200));
  // doorStop's frames are houseFront's (3 the hand out, 4 a wave): this wall's hand out towards the group, its wave 5
  const ok = await doorStop(C, (f) => W.frame(f === 3 ? hand : f === 4 ? 5 : f), {
    at: P.hurry ? { open: songMs } : { ajar: songMs - 700, open: songMs },
    hold: async () => {
      await sing(X, songMs);
      if (o.verse) await verse(X, L, d);
      if (o.chalk) await chalk(X, W, kre);
      return true;
    },
    gifts: 1, gap: 200,
    give: async () => {
      const from = { x: s.x0 + (d > 0 ? 32 : 76), y: s.y0 + 42 }, to = onActor(dos.a, [18, 12]);
      if (!(await C.toss(S.coin, 0, from, to, 16, 600, { attrs: "data-sf-coin" }))) return false;
      if (dos.prop) { setFrame(dos.prop, S.tin, 1); run.later(700, () => dos.prop && setFrame(dos.prop, S.tin, 0)); }
      return $(C.hold([[dos.a, FR.cheer]], 400));
    },
    after: async () => { kidsOf(X).forEach((m) => C.pose(m.a, FR.cheer, d)); await $(C.wait(P.hurry ? 300 : 700)); kidsOf(X).forEach((m) => stance(X, m, d)); return true; },
    close: 900, rest: P.ajar ? 1 : 0,
  });
  if (!ok) throw STOP;
  return true;
}
// The verse: the child nearest the door steps half a step forward, mouth moving; the others stand still.
async function verse(X, L, d) {
  const { C, P } = X, kre = X.M[0], x = kre.a.x;
  if (!(await C.walk(kre.a, L, x + d * 6, 40))) return false;
  C.pose(kre.a, FR.stand, d);
  await $(C.hold([[kre.a, [FR.sing, FR.stand]]], P.hurry ? 900 : P.short ? 1600 : 2400, 300));
  await $(C.walk(kre.a, L, x, 40));
  C.pose(kre.a, FR.stand, d);
  return true;
}
// The chalk: hands rubbed in the cold, then the child reaches up and the line is written glyph by glyph.
async function chalk(X, W, kre) {
  const { C, P, run } = X, s = W.s, d = X.dir, n = X.layout.length, ms = P.hurry ? 110 : 330;
  if (P.cold && !P.hurry) await $(C.hold([[kre.a, FR.rub, d]], 800, 300));
  C.pose(kre.a, FR.reach, d);
  for (let i = Math.max(0, s.glyphs); i < n; i++) {
    W.glyph(i);
    W.dust(i);
    await $(C.wait(ms));
  }
  await $(C.hold([[kre.a, FR.reach, d]], 300));
  C.pose(kre.a, FR.stand, d);
  return true;
}
// A neighbour (and, on the 7th in the morning and afternoon, a child of the house) at a chalked door: each points up, then the neighbour nods.
async function look(X, W) {
  const { C } = X, d = X.dir, who = X.M.slice(), nb = who[who.length - 1];
  who.forEach((m) => stance(X, m, d));
  await $(C.wait(500));
  await $(C.hold(who.map((m) => [m.a, FR.reach, d]), 3000));
  who.forEach((m) => C.pose(m.a, FR.stand, d));
  nod(X.run, nb.a); await $(C.wait(450));
  nod(X.run, nb.a); await $(C.wait(550));
  return true;
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), P = plan(ctx), st = run.sf || (run.sf = {});
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "sfDate", {}), look0 = LOOKS.of(ctx);
  const X = { run, ctx, S, P, st, D, look: look0, layout: chalkLayout(yearOf(ctx.date)), side: (st.side = -(st.side || 1)), M: [], dir: 1 };
  // what stands: the date's street (wallsFor), from the part and the time of day, raised by what the date has seen
  const walls = wallsFor(X), frame0 = P.ajar ? 1 : 0;
  X.spots = walls ? walls.data.spots : [];
  for (const s of X.spots) Object.assign(s, { lit: P.lit, lamp: P.lamp, frame: frame0 });
  if (walls) DECOR.redraw(walls);
  const scene = P.scene, wantDoor = scene === "visit" || scene === "walk" || scene === "lookup";
  // the visit always has a bare door: on to the next house once every door is chalked
  if (walls && scene === "visit" && X.spots.every((s) => s.glyphs >= 11) && !(await nextHouse(X, walls))) return;
  X.spots.forEach((s) => spotFrame(walls, s, frame0));
  const need = scene === "lookup" ? (P.child ? 2 : 1) : 3;
  let pick = wantDoor && X.spots.length ? doorFor(X, { bare: scene === "visit" ? true : scene === "lookup" ? false : undefined, need }) : null;
  let legs = pick ? pick.legs : null, W = pick ? handleOf(X, pick.s) : null, stage = null;
  // no cards, or no door that has room for the beat: the doorway stands on the screen's edge for the scene
  if (!pick && wantDoor) {
    stage = stageWall(X);
    stage.s.glyphs = scene === "lookup" ? 11 : 0;
    if (stage.s.glyphs === 11) X.layout.forEach((g, i) => stage.el.insertAdjacentHTML("beforeend", glyphHtml(S, g, i, 0, 0)));
    W = handleOf(X, stage.s);
    const L = edgeLeg(X.side);
    const xs = slots(L, stage.s.x0, stage.s.w, need);
    pick = { s: stage.s, legs: null, k: 0, xs, L };
  } else if (!pick) legs = plainLegs(X);
  const kinds = scene === "lookup" ? (P.child ? ["haus", "neighbour"] : ["neighbour"]) : scene === "home" ? ["kreide", "ster", "dose", "neighbour"] : ["kreide", "dose", "ster"];
  try {
    await castPass(run, { side: X.side, legs, pad: 26, speed: (P.hurry ? 87 : 58), cycle: P.hurry ? 320 : 480, stand: FR.stand }, async (C, rl) => {
      Object.assign(X, { C });
      X.M = kinds.map((kind) => person(X, kind));
      const lg = rl, stop = pick && pick.xs && pick.xs.length >= need && (pick.legs ? lg : true) ? pick : null;
      let stops = [];
      if (stop && W) {
        const Lk = lg ? lg[pick.k] : pick.L;
        X.L = Lk; X.dir = Math.sign(Lk.x1 - Lk.x0) || 1;
        if (!lg) X.L = { ...Lk, x1: stop.xs[0] };
        const spots = X.M.map((m, i) => ({ leg: lg ? pick.k : 0, x: stop.xs[Math.min(i, stop.xs.length - 1)] }));
        stops = [{
          leg: lg ? pick.k : 0, x: stop.xs[0], spots, end: true,
          action: () => safe(async () => {
            if (scene === "lookup") return look(X, W);
            return atDoor(X, W, { verse: scene === "visit", chalk: scene === "visit" && W.s.glyphs < 11 });
          }),
        }];
      }
      await groupPass(C, lg, X.M, {
        side: X.side, gap: 30, beat: "all", stops, stand: FR.stand,
        arrive: (m, s2, Lg) => stance(X, m, Math.sign(Lg.x1 - Lg.x0) || 1),
        end: (s2, m) => { const i = X.M.indexOf(m); return leaveBack(X, m, i, X.M.length, X.L, X.dir); },
        slip: P.cold && X.look.slip && { min: 90, frame: 5 },
      });
    });
  } finally {
    if (stage) { // the edge doorway fades out after the scene
      const a = run.dead ? null : run.fx(stage.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }), gone = () => stage.el.remove();
      if (a && a.finished) a.finished.then(gone, gone); else gone();
    }
  }
  await run.sleep(1200);
}

defineSeason({
  id: "sternsinger-de",
  name: "Sternsinger",
  aka: ["Dreikönigssingen", "Heilige Drei Könige"],
  since: "0.3.3",
  cultures: ["germany"],
  date: DATE.fixed(1, 6),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 1 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child with the chalk", select: '[data-sf-actor="kreide"]' },
    decor: { name: "the doorways", id: "tueren", min: 1 },
  },
  internals: { ART, sprites, BODY, FR, CROWN, STAR, TIN, FONT, GLYPHS, WALL, DOORS, CELLS, SCENE, KIDS, plan, sceneOf, chalkCount, chalkOf, chalkLayout, yearOf, slots, KIDW, OFF0, STEP, MIN_W, streetOf, nextHouseOf, lookFor, doorOf, wallName, NL, ND },
});
} // end of the show's own code
}

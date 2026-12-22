// noel-provencal-fr: Noël en Provence, 24–25 Dec (lead-up 17–23 Dec: Saint Barbara's wheat a step taller in three saucers on the window sill and one more santon in the crib each day; the 24th: the last santon and the cloths from the cupboard by day, three white cloths with the wheat and three candles at dusk, then the thirteen desserts and the shepherds walking with a lamb in a little cart to pipe and drum; the 25th: the infant in the manger and the table again; 26–27 Dec: the crib and the wheat stay, the dishes thin out)
//
// The cards are the rooms of one home in Provence, and the village outside.
// From the research entry "noel-provencal": the wheat sown on 4 December
// (outside the window, not drawn) in three saucers on damp cotton, watered and
// greener to the 24th; the crib of moss and thyme sprigs with santons, small
// painted clay villagers (a shepherd with his sheep, a fishwife, a drummer,
// the man with raised arms, a miller, a fisherman), the stable with the ox
// and the ass, the trumpet angel above; three white cloths, each smaller
// than the one below, the saucers and three candles; the thirteen desserts
// (flatbread, figs, raisins, almonds, walnuts, white and black nougat, dates,
// mandarins, grapes, apples, pears, oranges); shepherds with a newborn lamb
// in a little cart decked with greenery and ribbons, to a player of pipe and
// long drum, on their way (the mass is not drawn).
//
// The manger is empty until midnight on 24 December: it is filled on the
// 25th and after, and the 25th begins at solar midnight (the small hours).
// Mary and Joseph stand in the stable as small santons. Nothing in the crib
// moves. No drink, no bottle, no log, no tree, no gift-bringer.
//
// The show's own: the order in which the santons are set out, the last one
// (the angel) on the 24th, the cloths kept in a cupboard, the family, the two
// days after, and everything the weather does (the view through the window,
// the cloaks and ribbons in the wind, the umbrellas and snow on the walk).
// Candle flames are still pictures with a still glow.
//
// The story, by part and time of day (plan() decides; the unit tests pin it):
//   lead, 17–23: "quiet" in the small hours, else "lead" (in turns: the day's
//     santon is set, the wheat is watered).
//   24: small hours "quiet"; by day "ready" (in turns: the angel is hung, the
//     cloths go from the cupboard to the table); dusk "lay"; evening "supper"
//     (in turns: the dishes, the shepherds' walk).
//   25: small hours "return"; else "feast" (in turns: the table, the crib).
//   26–27: small hours "quiet"; else "keep" (in turns: a plate carried off,
//     the wheat watered).

// ---- art
const NP_PAL = {
  ...PAL,
  P: "#b7b04a", L: "#a9c94a", M: "#74b23c", D: "#3f9030", F: "#276a22", // the wheat, paler to darker
  T: "#c0663a", t: "#8a4527", // terracotta
  h: "#ebebe4", H: "#d6d8d0", // the lower cloths' shade
  G: "#9a9aa0", // grey (the ass, an old man's hair)
  j: "#6f8f3a", J: "#4d6b28", z: "#8aa382", // moss, thyme
  q: "#d9c49a", // straw and plaster
  f: "#ffd54a", i: "#ff9d2e", // a flame
  p: "#6d3b5e", // figs, plum
  x: "#f1e6c8", N: "#4a2e22", // cream, black nougat
  m: "#2b3a67", c: "#2f5a3c", // navy, cypress
  1: "#a9d4f5", 2: "#e7b9a0", 3: "#233055", // sky by day, at dawn and dusk, at night
  4: "#b9c2cc", 5: "#8b97a6", 6: "#3d465c", // grey sky: day, dusk, night
  7: "#9d8fb8", 8: "#6d607f", 9: "#1a1f38", // the far hills: day, dusk, night
  C: "#a35a3a", Z: "#6e5a48", V: "#4f6d8f", // cloaks
  K: "#e58aa0", // the lamb's ear
};
const art = (frames, o) => ({ frames, pal: NP_PAL, ...o });
const draw = (w, h, f) => { const g = grid(w, h); f(...pen(g), g); return out(g); };

// Saint Barbara's wheat: seven steps, one for each lead day (17–23 December),
// each taller, thicker and greener. A saucer 16 px wide; the shoots are drawn
// on their own, standing on the cotton.
const WHEAT_H = [2, 3, 5, 7, 9, 11, 13];
const WHEAT_COLS = [[3, 6, 9, 12], [2, 4, 7, 9, 12], [2, 4, 6, 8, 10, 12], [2, 3, 5, 7, 8, 10, 12, 13], [2, 3, 4, 6, 7, 9, 10, 11, 13], [1, 2, 3, 5, 6, 7, 8, 10, 11, 12, 14], [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]];
const WHEAT_INK = [["P"], ["P", "L"], ["L"], ["L", "M"], ["M"], ["M", "D"], ["D", "F", "M"]];
const WHEAT = WHEAT_H.map((hh, k) => draw(16, 14, (P, H, V) => {
  WHEAT_COLS[k].forEach((x, i) => {
    const top = 14 - hh + (i % 3 === 1 ? 1 : 0), ink = WHEAT_INK[k][i % WHEAT_INK[k].length];
    V(x, top, 13, ink);
    if (k >= 3 && i % 3 === 0) P(x + 1, top + 1, ink); // a bent tip
  });
}));
const SAUCER = [["..wwwwwwwwwwww..", "TwwwwwwwwwwwwwwT", "TTTTTTTTTTTTTTTT", "..tttttttttttt.."]];

// The window onto the village, 64 × 40: the sky by the time of day and the
// weather (snow lying on the sill outside, rain beading the pane, fog), a
// cypress that leans in the wind, the stone sill. Frame = light × 10 + sky × 2
// + windy.
const SKY = { clear: 0, cloud: 1, rain: 2, snow: 3, fog: 4 };
function windowArt(light, sky, windy) {
  return draw(64, 40, (P, H, V) => {
    const air = sky === SKY.clear ? "123"[light] : "456"[light], hill = "789"[light];
    for (let y = 2; y < 36; y++) H(2, 61, y, air);
    for (let x = 2; x <= 61; x++) V(x, 30 - Math.round(3 * Math.sin(x / 9)), 35, hill);
    if (sky === SKY.clear && light < 2) for (let y = 0; y < 5; y++) H(8 + (y % 4 ? 0 : 1), 12 - (y % 4 ? 0 : 1), 5 + y, "y");
    if (sky === SKY.clear && light === 2) [[7, 6], [17, 11], [28, 5], [37, 13], [46, 7], [12, 19]].forEach(([x, y]) => P(x, y, "n"));
    if (sky === SKY.cloud || sky === SKY.rain) [[5, 6, 12], [27, 9, 14]].forEach(([x, y, w]) => { H(x, x + w, y, "H"); H(x + 3, x + w - 3, y - 1, "H"); });
    // the cypress, bent by the mistral
    for (let y = 8; y < 34; y++) { const lean = windy ? Math.round((34 - y) / 5) : 0, half = y < 11 ? 0 : y < 16 ? 1 : 2; H(53 + lean - half, 53 + lean + half, y, "c"); }
    if (windy) [[6, 14, 9], [24, 20, 11], [33, 4, 8]].forEach(([x, y, w]) => H(x, x + w, y, "n"));
    if (sky === SKY.rain) for (let i = 0; i < 34; i++) { const x = 3 + ((i * 17) % 58), y = 3 + ((i * 11) % 29); P(x, y, "g"); P(x, y + 1, i % 3 ? "v" : "g"); }
    if (sky === SKY.snow) {
      for (let i = 0; i < 30; i++) P(3 + ((i * 23) % 58), 3 + ((i * 13) % 27), "n");
      H(2, 61, 35, "n"); H(2, 61, 34, "n"); H(4, 16, 33, "n"); H(42, 57, 33, "n");
    }
    if (sky === SKY.fog) for (let y = 14; y < 36; y++) for (let x = 2; x <= 61; x++) if ((x + y) % (y < 24 ? 3 : 2) === 0) P(x, y, "h");
    // the frame and the sill
    H(0, 63, 0, "b"); H(0, 63, 1, "l");
    for (const x of [0, 1, 62, 63]) V(x, 0, 36, x === 1 || x === 62 ? "l" : "b");
    for (const x of [21, 42]) V(x, 2, 35, "l");
    H(0, 63, 36, "x"); H(0, 63, 37, "q"); H(1, 62, 38, "H"); H(3, 60, 39, "H");
  });
}
const WINDOW = [0, 1, 2].flatMap((light) => [0, 1, 2, 3, 4].flatMap((sky) => [0, 1].map((w) => windowArt(light, sky, w))));
const windowFrame = (ctx) => {
  const light = ctx.phase === "night" ? 2 : ctx.phase === "dawn" || ctx.phase === "dusk" ? 1 : 0, f = ctx.family;
  const sky = f === "snow" ? SKY.snow : f === "rain" || f === "storm" ? SKY.rain : f === "fog" ? SKY.fog : f === "cloudy" || f === "exceptional" ? SKY.cloud : SKY.clear;
  return light * 10 + sky * 2 + (windOf(ctx) >= 2 ? 1 : 0);
};

// The santons: small, stiff, on a little round base, brightly painted, in old
// village dress. 15 wide (the shepherd with his sheep) or 9, 14 high.
function santon(w, o) {
  return draw(w, 14, (P, H, V) => {
    const c = 4; // the middle column
    H(c - 1, c + 1, 2, "s"); H(c - 1, c + 1, 3, "s"); P(c + 1, 2, "k");
    H(c - 2, c + 2, 1, o.hat); H(c - 1, c + 1, 0, o.hat);
    for (let y = 4; y <= 10; y++) H(c - (y > 7 ? 2 : 1) - 0, c + (y > 7 ? 2 : 1), y, o.top);
    if (o.skirt) for (let y = 7; y <= 11; y++) H(c - 2, c + 2, y, o.skirt);
    else { V(c - 1, 11, 11, o.legs || "a"); V(c + 1, 11, 11, o.legs || "a"); }
    if (o.apron) for (let y = 7; y <= 10; y++) H(c, c + 1, y, o.apron);
    V(c - 2, 5, 7, o.top); V(c + 2, 5, 7, o.top); P(c - 2, 8, "s"); P(c + 2, 8, "s");
    H(c - 3, c + 3, 12, "t"); H(c - 2, c + 2, 13, "t");
    if (o.more) o.more(P, H, V);
  });
}
// A sheep beside its shepherd: the woolly body, its dark face, two legs.
const SHEEP = (P, H, x, y) => { H(x + 1, x + 4, y, "n"); H(x, x + 4, y + 1, "n"); H(x, x + 4, y + 2, "n"); H(x + 5, x + 6, y - 1, "k"); H(x + 5, x + 6, y, "k"); P(x + 5, y - 2, "n"); P(x + 1, y + 3, "k"); P(x + 3, y + 3, "k"); };
const SANTON_LIST = [
  ["shepherd", santon(15, { hat: "a", top: "C", more: (P, H, V) => { V(1, 2, 11, "l"); P(2, 1, "l"); SHEEP(P, H, 8, 7); H(1, 7, 12, "t"); H(7, 14, 12, "t"); H(8, 13, 13, "t"); } })],
  ["fishwife", santon(9, { hat: "n", top: "u", skirt: "r", apron: "x", more: (P, H) => { H(6, 8, 7, "l"); H(6, 8, 8, "b"); P(6, 6, "v"); P(8, 6, "G"); } })],
  ["drummer", santon(9, { hat: "k", top: "r", legs: "n", more: (P, H, V) => { for (let y = 6; y <= 10; y++) H(6, 8, y, "l"); H(6, 8, 6, "d"); H(6, 8, 10, "d"); P(6, 3, "l"); P(7, 4, "l"); P(8, 5, "l"); } })],
  ["ravi", santon(9, { hat: "n", top: "e", legs: "u", more: (P, H, V) => { P(2, 8, "e"); P(6, 8, "e"); V(1, 1, 5, "e"); V(7, 1, 5, "e"); P(2, 5, "e"); P(6, 5, "e"); P(1, 0, "s"); P(7, 0, "s"); H(0, 1, 1, "s"); H(7, 8, 1, "s"); } })],
  ["miller", santon(9, { hat: "n", top: "n", legs: "G", apron: "H", more: (P, H) => { H(0, 2, 3, "q"); H(0, 3, 4, "q"); H(0, 2, 5, "q"); P(1, 2, "a"); } })],
  ["fisherman", santon(9, { hat: "r", top: "v", legs: "m", more: (P, H, V) => { H(3, 5, 6, "n"); H(3, 5, 8, "n"); V(7, 6, 10, "q"); P(6, 10, "q"); P(8, 10, "q"); H(6, 8, 11, "G"); } })],
  ["elder", santon(9, { hat: "Z", top: "m", skirt: "m", more: (P, H, V) => { H(3, 5, 4, "G"); V(7, 6, 11, "l"); P(6, 6, "l"); } })],
];
const SANTON_ORDER = SANTON_LIST.map(([n]) => n); // one more each lead day, in this order

// The stable, 34 × 23: a straw roof, the dark inside, the ox and the ass at
// the back, Mary (blue) and Joseph (brown, his staff) small and still, the
// manger in front. Frame 0: the manger empty; 1: a small still figurine in it.
function stableArt(filled) {
  return draw(34, 23, (P, H, V) => {
    for (let y = 0; y < 6; y++) H(16 - 3 * y, 17 + 3 * y, y, y % 2 ? "q" : "y");
    for (let y = 6; y < 21; y++) { H(2, 31, y, "N"); H(2, 3, y, "b"); H(30, 31, y, "b"); }
    // the ass (grey, long ears) and the ox (brown, horns)
    V(9, 7, 10, "G"); V(12, 7, 10, "G"); H(9, 12, 11, "G"); H(9, 12, 12, "G"); H(10, 13, 13, "G"); H(12, 14, 14, "h"); P(10, 12, "k");
    H(18, 19, 9, "x"); H(23, 24, 9, "x"); P(20, 10, "x"); P(22, 10, "x"); H(19, 23, 11, "C"); H(19, 23, 12, "C"); H(19, 23, 13, "C"); H(19, 22, 14, "q"); P(22, 12, "k");
    // Mary and Joseph
    H(7, 9, 13, "u"); H(7, 9, 14, "s"); P(9, 14, "u"); H(6, 10, 15, "u"); H(6, 10, 16, "u"); H(6, 10, 17, "v"); H(5, 11, 18, "v"); H(5, 11, 19, "v"); H(5, 11, 20, "t"); P(10, 17, "s");
    H(25, 27, 12, "a"); H(25, 27, 13, "s"); H(25, 27, 14, "a"); for (let y = 15; y <= 19; y++) H(24, 28, y, "Z"); H(23, 29, 20, "t"); V(29, 11, 19, "l"); P(24, 17, "s");
    // the manger with its straw
    H(14, 20, 17, "q"); H(13, 21, 18, "l"); H(14, 20, 19, "b"); P(14, 20, "b"); P(20, 20, "b"); P(13, 16, "q"); P(21, 16, "q"); P(15, 16, "y"); P(19, 16, "y");
    if (filled) { H(16, 18, 16, "n"); P(19, 16, "s"); P(19, 15, "s"); H(16, 17, 17, "n"); }
    H(0, 33, 21, "j"); H(0, 33, 22, "J");
    for (let x = 1; x < 34; x += 3) P(x, 21, "J");
  });
}
const STABLE = [stableArt(false), stableArt(true)];
// The trumpet angel above the stable, 13 × 9, hung by its thread.
const ANGEL = [draw(13, 9, (P, H, V) => {
  P(5, 0, "H"); H(4, 6, 1, "y"); H(4, 6, 2, "s"); P(6, 2, "k"); P(4, 2, "y");
  H(0, 2, 2, "n"); H(0, 3, 3, "n"); H(1, 3, 4, "n");
  H(4, 6, 3, "v"); H(4, 7, 4, "v"); H(3, 7, 5, "v"); H(3, 7, 6, "n"); H(2, 7, 7, "n"); H(2, 4, 8, "n");
  H(7, 10, 3, "y"); V(11, 2, 4, "y"); V(12, 1, 5, "y"); P(7, 4, "s");
})];
// A sprig of thyme for an olive tree, 7 × 11.
const THYME = [["..zz...", ".zzzz..", "zzjzzz.", "zzzzjzz", ".zjzzz.", "..zzz..", "...a...", "..a.a..", "...a...", "...a...", "..aaa.."]];
const MOSS = [draw(8, 3, (P, H) => { H(1, 6, 0, "j"); H(0, 7, 1, "j"); H(0, 7, 2, "J"); P(2, 1, "J"); P(5, 0, "J"); })];

// The table, 104 × 44: its top seen a little from above and its front, where
// the cloths hang. Frames: 0 bare wood, 1–3 one, two, three white cloths, each
// smaller than the one below: the first hangs lowest and widest, the second
// shorter and narrower, the third shortest, so all three hems show.
const CLOTHS = [[0, 40, "H"], [5, 36, "h"], [10, 32, "n"]]; // [inset, hem row, shade]
function tableArt(n) {
  return draw(104, 44, (P, H, V) => {
    for (let y = 16; y <= 29; y++) H(2, 101, y, y < 29 ? "l" : "b");
    for (let y = 30; y <= 43; y++) for (const x of [6, 9, 94, 97]) H(x, x + 1, y, "a");
    H(2, 101, 30, "b"); H(2, 101, 31, "a");
    CLOTHS.slice(0, n).forEach(([inset, hem, ink]) => {
      const x0 = inset, x1 = 103 - inset;
      for (let y = 16; y <= hem; y++) H(x0 + (y < 18 ? 2 : 0), x1 - (y < 18 ? 2 : 0), y, ink);
      H(x0, x1, hem, "G"); V(x0, 18, hem, "G"); V(x1, 18, hem, "G");
      for (let x = x0 + 6; x < x1 - 3; x += 12) V(x, hem - 2, hem - 1, "G"); // the folds of the drape
    });
  });
}
const TABLE = [0, 1, 2, 3].map(tableArt);
// The three cloths folded, waiting (on the table, in the cupboard, carried).
const FOLDED = [["...nnnnnnnn...", "...HHHHHHHH...", ".hhhhhhhhhhhh.", ".GGGGGGGGGGGG.", "nnnnnnnnnnnnnn", "HHHHHHHHHHHHHH"]];
// A candle, 4 × 12: unlit, lit (a still flame).
const CANDLE = [false, true].map((lit) => draw(4, 12, (P, H, V) => {
  V(1, 4, 10, "x"); V(2, 4, 10, "q"); H(0, 3, 11, "y"); P(1, 3, "k");
  if (lit) { P(1, 0, "i"); H(1, 2, 1, "f"); H(1, 2, 2, "f"); P(2, 3, "i"); }
}));

// The thirteen desserts, each in a small dish 8 × 6.
const dish = (rows) => [...rows, "TTTTTTTT", ".tttttt."];
const DESSERTS = [
  ["flatbread", dish(["........", "..yyyy..", ".ylylyy.", "yyylylyy"])],
  ["figs", dish(["........", ".p...p..", "ppp.ppp.", "pppppppp"])],
  ["raisins", dish(["........", "..NpN...", ".pNpNpN.", "NpNNpNpN"])],
  ["almonds", dish(["........", "...ll...", ".ll.lbl.", "lblllbll"])],
  ["walnuts", dish(["........", ".bb..bb.", "babbbbab", "bbab.abb"])],
  ["white nougat", dish(["........", ".GGGGGG.", "GxexlxxG", "GxxxexxG"])],
  ["black nougat", dish(["........", ".NNNNNN.", ".NlNNlN.", ".NNNlNN."])],
  ["dates", dish(["........", "..da....", ".da.da..", "da.da.da"])],
  ["mandarins", dish(["....e...", "...ii...", ".ii.iii.", "iiiiiiii"])],
  ["grapes", dish(["....a...", "..pppe..", ".pppppe.", "..pppp.."])],
  ["apples", dish(["..a...a.", ".rr..rr.", "rrrrrrrr", "rrrrrrrr"])],
  ["pears", dish(["..a..a..", "..L..L..", ".LL..LL.", "LLLLLLLL"])],
  ["oranges", dish(["........", ".yi..iy.", "yiiiyiii", "iiiiiiii"])],
];
// Where each dish stands on the table (its left, its top): a back row of six, a front row of seven.
const DISH_AT = [...[0, 1, 2, 3, 4, 5].map((i) => [22 + i * 10, 17]), ...[0, 1, 2, 3, 4, 5, 6].map((i) => [17 + i * 10, 23])];
// Which dishes are on the table when there are n of them (thinning after the day).
const DISH_KEEP = { 13: DESSERTS.map((_, i) => i), 8: [0, 2, 3, 5, 7, 8, 10, 11], 4: [0, 8, 3, 11] };

// The cupboard, 22 × 34: 0 shut, 1 open with the folded cloths, 2 open, the cloths taken.
const CUPBOARD = [0, 1, 2].map((k) => draw(22, 34, (P, H, V) => {
  H(1, 20, 0, "a"); H(0, 21, 1, "b"); H(0, 21, 2, "a");
  for (let y = 3; y <= 30; y++) H(1, 20, y, "b");
  V(1, 3, 30, "a"); V(20, 3, 30, "a"); H(1, 20, 30, "a"); V(2, 31, 33, "a"); V(19, 31, 33, "a");
  if (!k) { V(10, 4, 29, "a"); V(11, 4, 29, "a"); for (const x of [4, 13]) { H(x, x + 4, 6, "l"); H(x, x + 4, 27, "l"); V(x, 6, 27, "l"); V(x + 4, 6, 27, "l"); } P(9, 17, "y"); P(12, 17, "y"); return; }
  for (let y = 4; y <= 29; y++) H(4, 17, y, "N");
  H(4, 17, 13, "l"); H(4, 17, 22, "l"); V(2, 4, 29, "l"); V(19, 4, 29, "l");
  H(5, 9, 21, "q"); H(5, 9, 20, "q"); H(12, 16, 28, "T"); H(12, 16, 29, "t");
  if (k === 1) [[16, "n"], [17, "H"], [18, "n"], [19, "H"], [20, "n"], [21, "H"]].forEach(([y, c]) => H(6, 15, y - 9, c));
}));

// The family, 12 × 17, facing right: walk 0–3, jump 4, slip 5, stand 6, reach 7.
function person(o) {
  const kid = !!o.kid, w = 12, hh = kid ? 14 : 17;
  return [1, 0, 2, 0, 3, 3, 0, 4].map((p) => draw(w, hh, (P, H, V) => {
    const waist = hh - 6, hem = hh - 4;
    H(4, 7, 0, o.hair); H(3, 7, 1, o.hair); H(3, 4, 2, o.hair); H(3, 4, 3, o.hair); H(5, 7, 2, "s"); H(5, 7, 3, "s"); H(5, 7, 4, "s"); P(7, 2, "k"); P(3, 4, o.hair);
    if (o.bun) { H(1, 2, 1, o.hair); H(1, 2, 2, o.hair); }
    if (o.plait) { V(3, 4, 7, o.hair); P(3, 8, "r"); }
    for (let y = 5; y <= hem; y++) { const wide = y > waist ? 1 : 0; H(4 - wide, 7 + wide, y, o.dress); }
    if (o.apron) for (let y = waist; y <= hem; y++) H(6, 7, y, o.apron);
    H(4, 7, 5, o.collar);
    // the legs: together, a step, the other step, a jump
    const feet = [[4, 6], [3, 7], [5, 5], [2, 8]][p === 4 ? 0 : p];
    for (const x of feet) { V(x, hem + 1, hh - 2 - (p === 3 ? 1 : 0), "s"); H(x, x + 1, hh - 1 - (p === 3 ? 1 : 0), o.shoe); }
    if (p === 4) { H(6, 9, 7, o.dress); H(10, 11, 7, "s"); }
    else if (p === 3) { V(3, 3, 6, o.dress); P(3, 2, "s"); V(8, 3, 6, o.dress); P(8, 2, "s"); }
    else { V(5, 6, waist - 1, o.sleeve); P(5 + (p === 1 ? 1 : p === 2 ? -1 : 0), waist, "s"); }
  }));
}
const PEOPLE = {
  child: person({ kid: true, hair: "a", dress: "v", sleeve: "u", collar: "n", shoe: "k", plait: true }),
  grandmother: person({ hair: "G", bun: true, dress: "p", sleeve: "m", collar: "x", apron: "x", shoe: "k" }),
};

// The shepherds and the drummer on their way, 16 × 22, facing right: a wide
// hat, a long cloak (blown back when windy), plain. Walk 0–3, jump 4, slip 5, stand 6.
function cloaked(o, windy) {
  return [1, 0, 2, 0, 1, 2, 0].map((p, i) => draw(16, 22, (P, H, V) => {
    H(6, 10, 1, o.hat); H(6, 10, 2, o.hat); H(4, 12, 3, o.hat);
    for (let y = 4; y <= 7; y++) H(7, 10, y, "s"); V(6, 4, 7, "a"); P(9, 5, "k");
    for (let y = 8; y <= 18; y++) { const back = Math.floor((y - 8) / 4) + (windy && y > 10 ? Math.floor((y - 9) / 2) - (i % 2) : 0); H(Math.max(0, 5 - back), 10 + (y > 13 ? 1 : 0), y, o.cloak); }
    H(6, 10, 8, o.cape); H(5, 11, 9, o.cape); H(5, 11, 10, o.cape); V(8, 11, 18, o.cape);
    const feet = [[6, 9], [5, 10], [7, 8]][p];
    for (const x of feet) { V(x, 19, 20, "a"); H(x, x + 1, 21, "k"); }
    if (o.more) o.more(P, H, V, i);
  }));
}
const crook = { hat: "a", cloak: "C", cape: "t", more: (P, H, V) => { V(14, 2, 21, "l"); H(12, 14, 1, "l"); P(12, 2, "l"); H(11, 13, 12, "s"); } };
// The tambourinaire: the pipe in one hand, the long drum hung from that arm, the stick in the other.
const piper = { hat: "k", cloak: "V", cape: "m", more: (P, H, V, i) => {
  H(10, 13, 7, "l"); P(14, 8, "l"); H(12, 13, 8, "s");
  H(10, 13, 11, "s"); H(11, 15, 12, "d"); for (let y = 13; y <= 18; y++) H(11, 15, y, y % 2 ? "l" : "q"); H(11, 15, 19, "d");
  H(7, 8, 11, "s"); if (i % 2) { P(9, 11, "a"); P(10, 11, "a"); P(11, 11, "a"); P(12, 11, "n"); } else { P(9, 10, "a"); P(10, 9, "a"); P(11, 8, "a"); P(12, 8, "n"); }
} };
// A shepherd pulling the little cart, 36 × 22: the newborn lamb lying in it,
// greenery along its rim, ribbons; the wheel turns as he walks.
function carter(windy) {
  return cloaked({ hat: "a", cloak: "Z", cape: "b" }, windy).map((f, i) => stamp(draw(36, 22, (P, H, V) => {
    // the lamb, lying: its woolly body, its head up, the legs folded
    H(5, 13, 7, "n"); H(3, 15, 8, "n"); H(3, 15, 9, "n"); H(3, 15, 10, "n"); H(4, 14, 11, "n");
    H(13, 17, 4, "n"); H(13, 18, 5, "n"); H(13, 18, 6, "n"); H(13, 16, 7, "n"); P(16, 5, "k"); P(18, 6, "K"); P(18, 6, "s"); H(11, 12, 4, "h"); P(12, 5, "s");
    P(6, 9, "h"); P(9, 8, "h"); P(11, 10, "h");
    // the cart, its greenery and ribbons
    H(1, 18, 12, "e"); for (let x = 1; x <= 18; x += 2) { P(x, 11, x % 4 === 1 ? "e" : "D"); P(x + 1, 13, "D"); }
    for (let y = 13; y <= 16; y++) H(2, 17, y, y === 13 ? "e" : "b");
    for (const [x, ink] of [[2, "r"], [16, "y"]]) { const b = windy ? 1 : 0; P(x - b, 13, ink); P(x - 2 * b - (i % 2 && windy ? 1 : 0), 14, ink); P(x - 3 * b, 15 - b, ink); P(x + 1, 14, ink); P(x + 1, 15, ink); }
    P(1, 11, "r"); P(18, 11, "u");
    // the wheel and the shaft to the hand
    H(8, 12, 15, "a"); H(7, 13, 16, "a"); for (let y = 17; y <= 19; y++) { P(6, y, "a"); P(14, y, "a"); } H(7, 13, 20, "a"); H(8, 12, 21, "a");
    if (i % 2) { V(10, 17, 19, "l"); H(8, 12, 18, "l"); } else { P(8, 17, "l"); P(12, 17, "l"); P(10, 18, "l"); P(8, 19, "l"); P(12, 19, "l"); }
    H(18, 27, 14, "a");
  }), f, 20, 0));
}
const WALKERS = {
  piper: cloaked(piper, false), piperWind: cloaked(piper, true),
  shepherd: cloaked(crook, false), shepherdWind: cloaked(crook, true),
  carter: carter(false), carterWind: carter(true),
};
// Small things carried, and a note of the pipe.
const JUG = [["..vvv...", "v.vvvvv.", ".vvvvv.v", "..vvvvvv", "..vvvv..", "..uuuu.."]]; // the spout ahead, the handle behind
const PLATE = [["........", "TTTTTTTT", ".tttttt."]];
const NOTE = [["...K.", "...KK", "...K.", "...K.", ".KKK.", ".KK.."]];

const ART = {
  wheat: art(WHEAT, { ring: false }), saucer: art(SAUCER), window: art(WINDOW), stable: art(STABLE), angel: art(ANGEL),
  thyme: art(THYME), moss: art(MOSS), table: art(TABLE), folded: art(FOLDED), candle: art(CANDLE), cupboard: art(CUPBOARD),
  jug: art(JUG), plate: art(PLATE), note: art(NOTE),
  ...Object.fromEntries(SANTON_LIST.map(([n, f]) => [`santon-${n}`, art([f])])),
  ...Object.fromEntries(DESSERTS.map(([, f], i) => [`dessert${i}`, art([f], { ring: false })])),
  ...Object.fromEntries(Object.entries(PEOPLE).flatMap(([n, f]) => [[n, art(f)], [`${n}Snow`, art(snowTop(f, { rel: true }), { ring: false })]])),
  ...Object.fromEntries(Object.entries(WALKERS).flatMap(([n, f]) => [[n, art(f)], [`${n}Snow`, art(snowTop(f, { rel: true }), { ring: false })]])),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// The wheat's step (1–7) and the santons standing on a date. Lead day k (0 on
// 17 December): step k + 1; k santons until the day's one is set, then k + 1.
const leadDay = (ctx) => Math.max(0, Math.min(6, ctx.dayIndex | 0));
const wheatStep = (ctx) => (ctx.part === "lead" ? leadDay(ctx) + 1 : 7);
const santonCount = (ctx, st = {}) => (ctx.part === "lead" ? leadDay(ctx) + (st.santon ? 1 : 0) : 7);
const born = (ctx) => ctx.part === "after" || (ctx.part === "day" && ctx.dayIndex >= 1);
// The dishes on the table after the day: eight on the 26th, four on the 27th.
const dishesAfter = (ctx) => ((ctx.daysFromDay || 1) >= 2 ? 4 : 8);
// What the sequence shows as it opens, and its scene. st: what the date has
// seen (santon: the day's one set; angel: hung; cloths: brought to the table;
// laid: the table laid; served: the dishes on it); n: the sequences since the
// window began, for the turns.
function plan(ctx, st = {}, n = 0) {
  const small = smallHours(ctx), dim = ctx.phase === "dusk" || ctx.phase === "night";
  const p = {
    scene: "quiet", turn: null, wheat: wheatStep(ctx), santons: santonCount(ctx, st), angel: !born(ctx) ? !!st.angel : true,
    infant: born(ctx), sill: true, table: null, cupboard: null,
  };
  const table = (o) => ({ cloths: 3, folded: false, wheat: true, candles: true, lit: dim, dishes: 0, ...o });
  if (ctx.part === "lead") {
    p.angel = false;
    if (!small) { p.scene = "lead"; p.turn = n % 2 ? "water" : "santon"; }
    return p;
  }
  if (ctx.part === "day" && !ctx.dayIndex) {
    if (small) return p;
    if (ctx.phase === "dusk") {
      p.scene = "lay"; p.angel = true;
      p.sill = !st.laid;
      p.table = st.laid ? table({}) : table({ cloths: 0, folded: true, wheat: false, candles: false, lit: false });
    } else if (ctx.phase === "night") {
      p.scene = "supper"; p.angel = true; p.sill = false;
      p.turn = st.served && n % 2 ? "shepherds" : "serve";
      p.table = table({ dishes: st.served ? 13 : 0 });
    } else {
      p.scene = "ready";
      p.turn = n % 2 ? "cloths" : "angel";
      p.cupboard = st.cloths ? 0 : 1;
      p.table = table({ cloths: 0, folded: !!st.cloths, wheat: false, candles: false, lit: false });
    }
    return p;
  }
  p.sill = false;
  if (ctx.part === "day") {
    p.scene = small ? "return" : "feast";
    p.turn = small ? null : n % 2 ? "crib" : "table";
    p.table = table({ dishes: 13 });
    return p;
  }
  p.scene = small ? "quiet" : "keep";
  p.turn = small ? null : n % 2 ? "water" : "tidy";
  p.table = table({ dishes: dishesAfter(ctx), lit: dim && !small });
  return p;
}

// ---- the home's things, each a decoration on a card of its own
const bx = (x) => (x + 1) * 2; // art x (or y) inside an outlined sprite → px
const WIN = { w: 132, h: 84 }, TAB = { w: 212, h: 92 }, CUP = { w: 48, h: 72 };
// The crib's places (art px from its left): the villagers either side of the stable.
const CRIB_X = { shepherd: 0, fishwife: 15, drummer: 26, ravi: 37, miller: 82, fisherman: 93, elder: 104 };
const CRIB_STABLE_X = 47, CRIB = { w: 232, h: 76 };
// A saucer of wheat at (x, y) px of its box: the saucer and, on its cotton, the shoots.
const saucerHtml = (S, step, x, y) => frameHtml(S.saucer, 0, x, y, { attrs: "data-saucer" }) + frameHtml(S.wheat, step - 1, x + 2, y - 24, { attrs: `data-wheat="${step}"` });
function windowHtml(S, d) {
  const sun = d.sun ? steadyGlowHtml(70, 66, 54, { opacity: 0.22 }) : "";
  return frameHtml(S.window, d.frame, 0, 0, { attrs: `data-window="${d.frame}"` }) + sun + (d.sill ? [5, 24, 43].map((x) => saucerHtml(S, d.wheat, bx(x) - 2, 64)).join("") : "");
}
function cribHtml(S, d) {
  const ground = 72; // px: where every base stands
  let h = "";
  for (let x = 0; x < CRIB.w - 16; x += 16) h += frameHtml(S.moss, 0, x, CRIB.h - S.moss.h);
  for (const x of [12, 33, 77, 93, 104]) h += frameHtml(S.thyme, 0, x * 2 - 4, ground - S.thyme.h - 2, { attrs: "data-thyme" });
  h += frameHtml(S.stable, d.infant ? 1 : 0, CRIB_STABLE_X * 2, CRIB.h - S.stable.h, { attrs: `data-manger="${d.infant ? "filled" : "empty"}"` });
  if (d.angel) h += frameHtml(S.angel, 0, CRIB_STABLE_X * 2 + 22, 6, { attrs: "data-angel" });
  for (const name of SANTON_ORDER.slice(0, d.santons)) { const sp = S[`santon-${name}`]; h += frameHtml(sp, 0, CRIB_X[name] * 2, ground - sp.h, { attrs: `data-santon="${name}"` }); }
  return h;
}
function tableHtml(S, d) {
  const t = d.table;
  if (!t) return "";
  let h = frameHtml(S.table, t.cloths, 0, 0, { attrs: `data-cloths="${t.cloths}"` });
  if (t.folded) h += frameHtml(S.folded, 0, 90, 22, { attrs: "data-folded" });
  if (t.candles) for (const x of [34, 64, 96]) h += (t.lit ? steadyGlowHtml(30, bx(x) + 4, 8, { opacity: 0.4 }) : "") + frameHtml(S.candle, t.lit ? 1 : 0, bx(x), 6, { attrs: `data-candle="${t.lit ? "lit" : "unlit"}"` });
  if (t.wheat) for (const x of [14, 44, 74]) h += saucerHtml(S, d.wheat, bx(x), 24);
  (DISH_KEEP[t.dishes] || DISH_KEEP[13].slice(0, t.dishes)).forEach((i) => {
    const [x, y] = DISH_AT[i];
    h += frameHtml(S[`dessert${i}`], 0, bx(x) - 2, bx(y), { attrs: `data-dish="${i}"` });
  });
  return h;
}
const HTML = { window: windowHtml, crib: cribHtml, table: tableHtml, cupboard: (S, d) => frameHtml(S.cupboard, d.open, 0, 0, { attrs: `data-cupboard="${d.open}"` }) };
const SIZE = { window: WIN, crib: CRIB, table: TAB, cupboard: CUP };
// The thing id on a card of its own, kept for the window: a wide enough card
// with room above it that holds no other thing of the home; else one shared.
function thing(run, id, data) {
  const H = run.np;
  if (propLive(H[id])) { propSet(run, H[id], data); return H[id]; }
  const S = sprites(), sz = SIZE[id], cards = DECOR.forDecor(run.owner), own = ownCard(run), used = Object.values(H.on);
  const o = { own, room: sz.h, rnd: () => 0 };
  const c = pickCard(cards, sz.w + 8, { ...o, avoid: used }) || pickCard(cards, sz.w + 8, o)
    || blankFirst(byTop(cards, (k) => k.el !== own).sort((a, b) => b.width - a.width), { w: sz.w, up: sz.h })[0];
  if (!c) return null;
  H.on[id] = c.el;
  H[id] = run.decorate({
    id, zone: "centre-top", at: 0.5, inset: 4, sink: 2, w: sz.w, h: sz.h, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut, data: { ...data },
    draw: (box) => { box.el.innerHTML = HTML[id](S, box.data); },
  });
  return H[id];
}
// The home as the plan p has it.
function home(run, ctx, p) {
  if (p.table) thing(run, "table", { table: p.table, wheat: p.wheat });
  thing(run, "crib", { santons: p.santons, angel: p.angel, infant: p.infant });
  thing(run, "window", { frame: windowFrame(ctx), sill: p.sill, wheat: p.wheat, sun: p.sill && (ctx.family === "clear" || ctx.family === "partly") && ctx.phase !== "night" });
  if (p.cupboard != null) thing(run, "cupboard", { open: p.cupboard });
}
const set = (run, id, data) => propSet(run, run.np[id], data);
const setTable = (run, patch) => { const d = propLive(run.np.table); if (d) propSet(run, d, { table: { ...d.data.table, ...patch } }); };

// ---- the family: indoors, each comes onto the thing's own card
const WHO = { child: { name: "child" }, grandmother: { name: "grandmother" } }; // data-sf-actor
const dress = (run, el, look, who) => LOOKS.dress(run, el, look, { strips: { snow: sprites()[`${who}Snow`] }, glow: 56 });
// A leg along the card a thing stands on, with room for a figure; and the thing's box.
function legAt(run, id) {
  const box = propLive(run.np[id]) && firstBox(run.np[id]);
  const c = box && DECOR.forPass(run.owner).find((k) => k.el === box.card.el && k.room >= 40);
  return c ? { box, leg: { c, x0: c.l + 16, x1: c.r - 16, y: c.top - (c.cap ? 2 : 0) } } : null;
}
// The x beside a box on the side d (-1 left, 1 right), kept on the leg.
const beside = (at, d, gap = 12) => onLeg(at.leg, d < 0 ? at.box.x - gap : at.box.x + at.box.w + gap);
// One figure to a thing: it fades in on the thing's card, walks up beside it,
// plays beat(C, a, d), and goes back the way it came. Without the card (no
// room), beat is not run by a figure: it strolls along the bottom, and after()
// puts the home as it would be.
async function visit(run, ctx, o) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), who = o.who, at = legAt(run, o.at), side = o.side || run.npSide;
  const look = LOOKS.of(ctx, { indoor: !!at });
  return castPass(run, { side, legs: at ? [at.leg] : null, speed: 54, stand: 6 }, async (C, legs) => {
    const a = C.actor(S[who], WHO[who].name, { dress: (el) => { dress(run, el, look, who); if (o.carry) run.wear(el, S[o.carry], 18, who === "child" ? 13 : 20, "prop"); } });
    if (!legs) { if (o.after) o.after(); await C.stroll(a, side, 7000); return; }
    const d = side > 0 ? 1 : -1, from = d > 0 ? at.leg.x0 : at.leg.x1, x = beside(at, -d, o.gap);
    // someone at home: fades in on the card and out again, never dropping across the room
    const X = { C, L: at.leg };
    await routeStepIn(X, a, from, d, 600);
    if (!(await C.walk(a, at.leg, x))) return;
    C.pose(a, 6, d);
    if (o.beat && !(await o.beat(C, a, d))) return;
    C.pose(a, 6, d);
    if (!(await C.wait(o.stay || 900))) return;
    if (!(await C.walk(a, at.leg, from))) return;
    await routeStepOut(X, a, -d);
  });
}
const reach = async (C, a, d, ms) => { C.pose(a, 7, d); return C.wait(ms); };
// Water from the jug into the saucers beside the figure.
async function pour(run, C, a, d) {
  if (!(await reach(C, a, d, 500))) return false;
  for (let k = 0; k < 4; k++) {
    puff(run, a.x + d * 20, a.y - 18, { n: 3, spread: 6, colour: "#7fbdf0", dy: 8, ms: 500 });
    if (!(await C.wait(420))) return false;
  }
  return true;
}
const SCENE = {
  // the small hours: the grandmother looks in, at the wheat or the table
  async quiet(run, ctx, p) {
    await visit(run, ctx, { who: "grandmother", at: p.table ? "table" : "window", stay: 3600 });
  },
  async lead(run, ctx, p, D) {
    const put = () => { diaryMark(D, "santon"); set(run, "crib", { santons: santonCount(ctx, D.st) }); };
    if (p.turn === "santon") {
      await visit(run, ctx, {
        who: "child", at: "crib", side: CRIB_X[SANTON_ORDER[leadDay(ctx)]] < CRIB_STABLE_X ? 1 : -1, after: put,
        beat: async (C, a, d) => { if (!(await reach(C, a, d, 900))) return false; put(); return C.wait(900); },
      });
    } else await visit(run, ctx, { who: "child", at: "window", carry: "jug", beat: (C, a, d) => pour(run, C, a, d) });
  },
  async ready(run, ctx, p, D) {
    if (p.turn === "angel" || D.st.cloths) {
      const hang = () => { diaryMark(D, "angel"); set(run, "crib", { angel: true }); };
      await visit(run, ctx, { who: "child", at: "crib", after: hang, beat: async (C, a, d) => { if (!(await reach(C, a, d, 1100))) return false; hang(); return C.wait(1000); } });
    } else await bringCloths(run, ctx, D);
  },
  async lay(run, ctx, p, D) {
    const done = () => { diaryMark(D, "laid"); set(run, "window", { sill: false }); setTable(run, { cloths: 3, folded: false, wheat: true, candles: true, lit: true }); };
    if (D.st.laid) { await visit(run, ctx, { who: "grandmother", at: "table", stay: 3000 }); return; }
    await visit(run, ctx, {
      who: "grandmother", at: "table", after: done,
      beat: async (C, a, d) => {
        C.pose(a, 7, d);
        for (const cloths of [1, 2, 3]) { setTable(run, { cloths, folded: cloths < 3 }); if (!(await C.wait(1300))) return false; }
        set(run, "window", { sill: false }); setTable(run, { wheat: true });
        if (!(await C.wait(1100))) return false;
        setTable(run, { candles: true });
        if (!(await C.wait(700))) return false;
        done();
        return C.wait(800);
      },
    });
  },
  async supper(run, ctx, p, D) {
    if (p.turn === "shepherds") { await walk(run, ctx); return; }
    const all = () => { diaryMark(D, "served"); setTable(run, { dishes: 13 }); };
    if (D.st.served) { await Promise.all([visit(run, ctx, { who: "grandmother", at: "table", stay: 2600 }), visit(run, ctx, { who: "child", at: "table", side: -run.npSide, stay: 2600 })]); return; }
    await visit(run, ctx, {
      who: "grandmother", at: "table", carry: "plate", after: all,
      beat: async (C, a, d) => {
        C.pose(a, 7, d);
        for (const dishes of [4, 9, 13]) { setTable(run, { dishes }); if (!(await C.wait(1200))) return false; }
        propDrop(a);
        all();
        return true;
      },
    });
  },
  // the night of the 24th, after midnight: home again, the child at the crib
  async return(run, ctx) {
    await Promise.all([visit(run, ctx, { who: "child", at: "crib", stay: 3400 }), visit(run, ctx, { who: "grandmother", at: "table", side: -run.npSide, stay: 3400 })]);
  },
  async feast(run, ctx, p) {
    if (p.turn === "crib") await visit(run, ctx, { who: "child", at: "crib", stay: 3000 });
    else await Promise.all([visit(run, ctx, { who: "grandmother", at: "table", stay: 3000 }), visit(run, ctx, { who: "child", at: "table", side: -run.npSide, stay: 3000 })]);
  },
  async keep(run, ctx, p) {
    if (p.turn === "water") await visit(run, ctx, { who: "child", at: "table", carry: "jug", beat: (C, a, d) => pour(run, C, a, d) });
    else await visit(run, ctx, { who: "grandmother", at: "table", beat: async (C, a, d) => { if (!(await reach(C, a, d, 800))) return false; run.wear(a.el, sprites().plate, 16, 20, "prop"); return C.wait(500); } });
  },
};
// The grandmother takes the folded cloths from the cupboard to the table.
async function bringCloths(run, ctx, D) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), from = legAt(run, "cupboard"), to = legAt(run, "table"), side = run.npSide;
  const done = () => { diaryMark(D, "cloths"); set(run, "cupboard", { open: 0 }); setTable(run, { folded: true }); };
  const look = LOOKS.of(ctx, { indoor: !!(from && to) });
  await castPass(run, { side, legs: from && to ? [from.leg, to.leg] : null, speed: 54, stand: 6 }, async (C, legs) => {
    const a = C.actor(S.grandmother, "grandmother", { dress: (el) => dress(run, el, look, "grandmother") });
    if (!legs) { done(); await C.stroll(a, side, 7000); return; }
    const d = side > 0 ? 1 : -1, x0 = beside(from, -d), x1 = beside(to, -d);
    await routeStepIn({ C, L: from.leg }, a, d > 0 ? from.leg.x0 : from.leg.x1, d, 600);
    if (!(await C.walk(a, from.leg, x0))) return;
    if (!(await reach(C, a, x0 < from.box.x ? 1 : -1, 800))) return;
    set(run, "cupboard", { open: 2 });
    run.wear(a.el, S.folded, 6, 18, "prop");
    if (!(await C.wait(500))) return;
    C.pose(a, 6, d);
    if (from.leg.c.el !== to.leg.c.el) {
      const start = x1 < from.box.x ? to.leg.x1 : to.leg.x0;
      if (!(await C.jump(a, start, to.leg.y, 34))) return;
      C.land(a, to.leg);
    }
    if (!(await C.walk(a, to.leg, x1))) return;
    if (!(await reach(C, a, x1 < to.box.x ? 1 : -1, 800))) return;
    propDrop(a);
    done();
    C.pose(a, 6, d);
    if (!(await C.wait(900))) return;
    await routeStepOut({ C, L: to.leg }, a, d);
  });
}
// The shepherds on their way, out of doors: the piper ahead, the cart with the
// lamb behind him, a shepherd with his crook after it. Cloaks and ribbons blow
// in the wind; the weather's looks on the way.
const UMBRELLA_AT = { shepherd: [8, -20], carter: [48, -20] };
async function walk(run, ctx) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), windy = windOf(ctx) >= 2 ? "Wind" : "", side = run.npSide, k = look.hurry ? LOOKS.HURRY : 1;
  // the way through the village: cards that hold none of the home's things, when there are two
  const all = DECOR.forPass(run.owner), used = Object.values(run.np.on), free = all.filter((c) => !used.includes(c.el) && c.room >= 66);
  const legs = routeVia(run, { cards: free.length > 1 ? free : all, side, room: 66, max: 3 });
  await castPass(run, { side, legs, speed: 40 * k, cycle: 640 / k, stand: 6 }, async (C, L) => {
    const M = ["piper", "carter", "shepherd"].map((who) => ({
      who,
      a: C.actor(S[who + windy], who, {
        dress: (el) => LOOKS.dress(run, el, look, {
          umbrella: UMBRELLA_AT[who] || null, strips: { snow: S[`${who}${windy}Snow`] }, glow: who === "carter" ? 0 : 74, mouth: who === "carter" ? [28, 12] : [8, 12],
        }),
      }),
    }));
    const notes = async (m) => {
      for (let i = 0; i < 4; i++) {
        const at = onActor(M[0].a, [M[0].a.w - 4, 12]);
        rise(run, run.stage, S.note, at.x, at.y, { dx: M[0].a.d * (6 + i * 3), up: 24, ms: 1500, clear: true });
        if (!(await C.wait(450))) return false;
      }
      return true;
    };
    const stops = L ? [{ leg: 0, x: (L[0].x0 + L[0].x1) / 2 + 30 * legDir(L[0]), action: notes }] : [];
    await groupPass(C, L, M, { side, gap: 62, stops, stand: 6, beat: "lead" });
  });
  await run.sleep(600);
}

// ---- one sequence
async function noelProvencal(run, ctx) {
  run.np = run.np || { on: {} };
  run.npSide = -(run.npSide || -1); // alternate the side
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "npDate"), n = run.npN || 0, p = plan(ctx, D.st, n);
  run.npN = n + 1;
  home(run, ctx, p);
  await SCENE[p.scene](run, ctx, p, D);
  await run.sleep(1200);
}

defineSeason({
  id: "noel-provencal-fr",
  name: "Noël en Provence",
  since: "0.3.4",
  aka: ["fêtes calendales", "lou gros soupa"],
  cultures: ["france"],
  date: DATE.fixed(12, 24, 12, 25),
  region: ["Provence-Alpes-Côte d'Azur"],
  parts: { lead: { days: 7 }, after: { days: 2 } },
  snowCaps: true,
  play: noelProvencal,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
    decor: { name: "the crib", id: "crib", min: 1 },
  },
  internals: {
    ART, NP_PAL, WHEAT, WHEAT_H, SAUCER, SANTON_LIST, SANTON_ORDER, STABLE, ANGEL, TABLE, CANDLE, DESSERTS, DISH_AT, DISH_KEEP, CRIB_X, CRIB_STABLE_X,
    CUPBOARD, PEOPLE, WALKERS, SKY, plan, wheatStep, santonCount, windowFrame, dishesAfter, SCENES: ["quiet", "lead", "ready", "lay", "supper", "return", "feast", "keep"],
  },
});

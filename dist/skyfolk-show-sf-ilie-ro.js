// Skyfolk 0.3.6, show file "sf-ilie-ro": built from src/seasons/sf-ilie-ro.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "sf-ilie-ro";
export const helpers = ["church","doors","fireflies","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, actorAt, actorNamed, blankFirst, byTop, cardPass, castPass, churchRows, clearPath, defineSeason, dots, fadeIn, firefly, firstBox, flyby, follow, fr, frameHtml, grid, groupPass, lazyArt, legDir, line, onLeg, out, paint, particle, pickCard, puff, px, roofSnow, route, routeToCard, safe, setFrame, settleIn, shown, skyFlash, snowTop, stamp, stretchLeg, sway, sweat, throughDoor, wearFrame } = K;
{ // the show's own code
// sf-ilie-ro: Sfântul Ilie, 18–22 Jul (lead-up 18–19: midsummer heat, bees between flowers and hives on the cards, the beekeeper walks past them in his holiday clothes with a child who helps, a small dark cloud on the eve; 20 Jul: Elijah drives the fire chariot across the sky, a small dark silhouette, often, big and with spark showers in a real storm (his whip arm rising just before the sky's lightning), high and small in fair weather (shading his eyes, looking for clouds), while the beekeeper and the child carry the first apples to a small church and back, the child eats one only then, and the honey is cut; afterglow 21–22: honey jars on the cards, a scorched spark trail fading the first day, the beekeeper carries the hives away, the child helps and eats an apple)
//
// Romanian folklore of St Elijah (20 July): he rides across the sky in a
// chariot of fire; the wheels make the thunder and the lightning chases evil
// away, so it is the proverbial day of summer storms. It is also the
// beekeepers' day: the new honey is cut from the hives, in the old custom by
// a man in holiday clothes with a child to help. The first summer apples are
// taken to church that day and eaten only afterwards.
// The folk tale is what is shown: the saint driving his chariot, a blazing
// car drawn by two fiery horses. He is drawn only as a small dark figure
// back-lit by the flames, standing, the reins in one hand: a silhouette
// with no face, because Elijah is also a prophet in Judaism and Islam, where
// a drawn face would be unwelcome to many. In a storm his whip arm rises
// just before the sky's own lightning (the card's sky draws the lightning;
// the whip is dark and makes no light of its own); in fair weather, high
// and small, he shades his eyes and looks out for clouds. The people of the
// day: a beekeeper in holiday clothes (a black hat with a red band, a dark
// waistcoat over an embroidered shirt, a red sash) and a child who helps. The
// church is only a small building on a card: they go in at its door with the
// apples and come out again; nothing of the blessing and no clergy is shown.
//
// The story (ctx.part, ctx.dayIndex; the weather through ctx):
//   lead 0 (18 Jul)  hives and flowers on two cards, bees flying between them;
//                    the beekeeper walks the cards past them, the child
//                    behind him with an empty jar, ready for the honey
//   lead 1 (19 Jul)  the same, and a small dark cloud drifts across the sky
//                    with a far rumble (it wobbles): the bees go in under it
//   day (20 Jul)     honey jars and honeycomb on the cards; Elijah drives the
//                    fire chariot across the sky (the bees hide in the hive
//                    until it has passed); by day the two carry a basket of
//                    apples over the cards to a small church, go in, come out,
//                    and only then the child eats one (at night they walk by
//                    with the empty jar); then he holds up a honeycomb and the
//                    child catches the honey in the jar (a little scene on a
//                    card), or the child walks the cards carrying the jar
//   after 0 / 1      fewer honey jars, and the basket of apples from church;
//                    on the first day a scorched spark trail high in the sky
//                    fades away; the beekeeper carries the hives away one by
//                    one, the child behind him with a jar of honey; then the
//                    child eats an apple (bites)
// Weather: a real storm (lightning) → the chariot rides right on it: twice a
// sequence, larger, lower, rumbling (its spark trail shakes) and each pass
// ends in a slow spark shower; the driver raises his whip arm as the sky's
// flash comes. Fair → once a sequence, high and small, a distant sunset
// glow; mid-sky the driver shades his eyes and looks for clouds. Rain → the
// hives are covered, the bees stay in, umbrellas (rain without lightning:
// he looks for clouds too). Heat → the flowers shimmer, bees fan the hive entrance, the
// child holds a parasol. Night → the chariot is the only light, with a long
// ember trail; fireflies near the hives. Fog → only the chariot's glow shows.
// Wind → the spark trail streams sideways, the flowers sway. Cool or colder
// (southern hemisphere) or snow → no bees flying, the hives wrapped in straw.
// Epilepsy-safe: nothing flashes; sparks and glows fade smoothly (the card's
// own sky draws the lightning).

// ---- art: one string per pixel row ("." = clear); extra colours on top of PAL.
const ILIE_PAL = {
  ...PAL,
  h: "#b98b3a", N: "#d9dee3", // straw shade, the glass of an empty jar
  F: "#ff8c1a", Y: "#ffd94d", R: "#e0401b", G: "#e8b030", // flames, gold
  M: "#f07a2a", m: "#b9471c", // the fiery horses
  A: "#e0911a", B: "#f8c95a", C: "#f4d67e", W: "#f6ecc9", // honey, its light, wax, apple flesh
  P: "#d8342c", Q: "#9cc944", K: "#f4a7b9", p: "#f29aa6", // apples, parasol, cheek
  Z: "#dcb962", X: "#8a5a2c", T: "#4f7f9a", // straw wrap, hive wood, tarp
  U: "#4f86c6", I: "#86b4e6", // hive paint (blue)
  D: "#8a93a5", E: "#5b6273", // the dark cloud
  S: "#2a1712", L: "#ff9a3c", // the driver's silhouette, the firelight on its edge
};
const HIVE_YELLOW_PAL = { ...ILIE_PAL, U: "#d29a2a", I: "#f2cf6b" };

// The beekeeper, 16 × 22, facing right, in his holiday clothes: black hat
// with a red band, moustache, dark waistcoat open over a white shirt with red
// embroidery down the front, at the cuffs and the hem, red sash, white
// trousers, black shoes. Walk 1–4, jump (arms up), slip (arms out); then two
// poses for the honey scene: stand, cut (holding up a honeycomb).
const KEEPER_TOP = [
  ".....kkkkkk.....",
  ".....rrrrrr.....",
  "...kkkkkkkkkk...",
  "....aasssss.....",
  "....aasskss.....",
  "....asssssss....",
  ".....ssaaaa.....",
  "......ssss......",
  "....wwwrrwww....",
  "...wkkwrrwkkw...",
  "...wkkwrrwkkw...",
  "...wkkwrrwkkw...",
  "...rkkwwwwkkr...",
  "...srrrrrrrrs...",
  "....wwwwwwww....",
  "....rwrwrwrw....",
];
const KEEPER_LEGS = {
  stride: ["....www..www....", "...www....www...", "...ww......ww...", "...ww......ww...", "...kk......kk...", "...kkk.....kkk.."],
  pass: [".....wwwwww.....", ".....www.ww.....", "......ww.ww.....", "......ww.ww.....", "......kk.kk.....", "......kkk.kkk..."],
  spread: ["....wwwwwwww....", "...www....www...", "..www......www..", "..ww........ww..", "..kk........kk..", ".kkk........kkk."],
};
const KEEPER = [
  [...KEEPER_TOP, ...KEEPER_LEGS.stride],
  [...KEEPER_TOP, ...KEEPER_LEGS.pass],
  [...KEEPER_TOP, ...KEEPER_LEGS.stride],
  [...KEEPER_TOP, ...KEEPER_LEGS.pass],
  [...fr(KEEPER_TOP, { 7: "..s...ssss...s..", 8: "..r.wwwrrwww.r..", 9: "..wwkkwrrwkkww..", 10: "....kkwrrwkk....", 11: "....kkwrrwkk....", 12: "....kkwwwwkk....", 13: "....rrrrrrrr...." }), ...KEEPER_LEGS.spread], // jump
  [...fr(KEEPER_TOP, { 9: "..wwkkwrrwkkww..", 10: "srw.kkwrrwkk.wrs", 11: "....kkwrrwkk....", 12: "....kkwwwwkk....", 13: "....rrrrrrrr...." }), ...KEEPER_LEGS.spread], // slip
];
const KEEPER_POSE = [
  [...KEEPER_TOP, ...KEEPER_LEGS.pass], // stand
  [...fr(KEEPER_TOP, { 5: "....asssssss.CCC", 6: ".....ssaaaa..CAC", 7: "......ssss...CCC", 8: "....wwwrrwwwrsA.", 9: "...wkkwrrwkkww..", 10: "...wkkwrrwkk....", 11: "...wkkwrrwkk....", 12: "...rkkwwwwkk....", 13: "...srrrrrrrr...." }), ...KEEPER_LEGS.pass], // cut
];

// The child, 12 × 16, facing right: fair hair with a braid, white blouse,
// red skirt with white dots. Walk 1–4, jump, slip; poses: holding the empty
// jar, the jar full, happy (arms up, the jar in one hand).
const CHILD_TOP = [
  "...yyyyy....",
  "..yyyyyyy...",
  "..yyssks....",
  "..ysssps....",
  "..yy.sss....",
  "..ywwwwww...",
  "..ywrwwrw...",
  "..swwrrwws..",
  "...rrrrrr...",
  "..rrnrrnrr..",
  "..rrrrrrrr..",
];
const CHILD_LEGS = {
  stride: ["....s..s....", "...s....s...", "...s....s...", "..s......s..", "..kk.....kk."],
  pass: ["....s.s.....", "....s.s.....", "....s.s.....", "....s.s.....", "....kk.kk..."],
  spread: ["...s....s...", "..s......s..", "..s......s..", ".s........s.", ".kk......kk."],
};
const CHILD_UP = fr(CHILD_TOP, { 5: ".sywwwwwws..", 7: "...wwrrww..." });
const CHILD = [
  [...CHILD_TOP, ...CHILD_LEGS.stride],
  [...CHILD_TOP, ...CHILD_LEGS.pass],
  [...CHILD_TOP, ...CHILD_LEGS.stride],
  [...CHILD_TOP, ...CHILD_LEGS.pass],
  [...CHILD_UP, ...CHILD_LEGS.spread], // jump
  [...fr(CHILD_TOP, { 7: ".sswwrrwwss." }), ...CHILD_LEGS.spread], // slip
];
const CHILD_JAR = (a, b) => fr(CHILD_TOP, { 6: "..ywrwwrw.rn", 7: `..swwrrwws${a}`, 8: `...rrrrrr.${b}` });
const CHILD_POSE = [
  [...CHILD_JAR("NN", "NN"), ...CHILD_LEGS.pass], // the empty jar held out
  [...CHILD_JAR("AA", "AA"), ...CHILD_LEGS.pass], // the jar full
  [...fr(CHILD_UP, { 2: "..yyssks..rn", 3: "..ysssps..AA", 4: "..yy.sss..AA" }), ...CHILD_LEGS.pass], // happy
];

// Things held: a small honey jar (4 × 5: full, empty), an apple being eaten
// (4 × 5: whole, bitten, core), a basket of apples (9 × 7), a parasol
// (13 × 12, shaft in column 6).
const JAR_SMALL = [["rnrn", "bbbb", "ABAA", "AAAA", ".AA."], ["rnrn", "bbbb", "NNnN", "NNNN", ".NN."]];
const BASKET_SMALL = [["...lll...", "..l...l..", ".lPPQPPl.", "lPQPPPQPl", "lbllbllbl", ".lblblbl.", "..lllll.."]];
const APPLE = [
  ["..ae", "PPPP", "PnPP", "PPPP", ".PP."],
  ["..ae", "PPP.", "PnW.", "PPP.", ".PP."],
  ["..a.", ".PW.", "..W.", ".WW.", ".PP."],
];
const PARASOL = [["....KKKKK....", "..KKnKKKnKK..", ".KKnKKKKKnKK.", "KnKKnKKKnKKnK", ...Array(8).fill("......k......")]];

// A painted box hive, 12 × 13: [open, covered with a tarp (rain), wrapped in straw (cold)].
// The entrance is the dark slot in row 9, columns 4–7.
const HIVE_ROOF = [".....XX.....", "...XXXXXX...", ".XXXXXXXXXX.", "XXXXXXXXXXXX"];
const HIVE_FOOT = ["XXXXXXXXXXXX", ".X........X."];
const HIVE = [
  [...HIVE_ROOF, ".UUUUUUUUUU.", ".UIIIIIIIIU.", ".UIIIIIIIIU.", ".UUUUUUUUUU.", ".UIIIIIIIIU.", ".UIIkkkkIIU.", ".UUUUUUUUUU.", ...HIVE_FOOT],
  [".....TT.....", "...TTTTTT...", ".TTTTTTTTTT.", "TTTTTTTTTTTT", "TTTTTTTTTTTT", "TgTTTTTTTTgT", "bbbbbbbbbbbb", "TTTTTTTTTTTT", "TUIIIIIIIIUT", ".UIIkkkkIIU.", ".UUUUUUUUUU.", ...HIVE_FOOT],
  [...HIVE_ROOF, "ZZZZZZZZZZZZ", "ZhZZhZZhZZhZ", "ZZZZZZZZZZZZ", "bbbbbbbbbbbb", "ZZhZZhZZhZZZ", "ZZZZkkkkZZZZ", "ZZZZZZZZZZZZ", ...HIVE_FOOT],
];
// A clump of summer flowers, 14 × 9: chamomile, cornflower, poppy.
const FLOWERS = [[
  "..n.......r...",
  ".nyn..v..rkr..",
  "..n..vuv..r...",
  "..e...e...e...",
  ".ee..nyn.ee...",
  "..e..en...e.v.",
  "..ee.e..eee.e.",
  ".eeeeee.eeeee.",
  "eeeeeeeeeeeeee",
]];
// A bee, 5 × 3, two wing beats (drawn without an outline, tiny).
const BEE = [["..nn.", "ykykk", ".k.k."], [".nn..", "ykykk", ".k.k."]];

// Honey on a card, 20 × 10: [two jars and a honeycomb, a basket of apples and a jar, one jar and comb].
const JAR = ["......", "......", "rnrnrn", ".rnrn.", ".bbbb.", "ABAAAA", "ABAAAA", "AAAAAA", "AAAAAA", ".AAAA."];
const COMB = [".......", ".......", ".......", ".......", ".......", ".CCCCC.", "CACACAC", "ACACACA", "CACACAC", "lllllll"];
const BASKET = ["............", "............", "...PP..QQ...", "..PPPPQQQQ..", ".PPQQPPPPQQ.", "llllllllllll", "lbllbllbllbl", ".llbllbllbl.", ".blllblllbl.", "..llllllll.."];
const row = (parts, i) => parts.map((p) => (typeof p === "string" ? p : p[i])).join("");
const HONEY = [
  JAR.map((_, i) => row([JAR, ".", JAR, COMB], i)),
  JAR.map((_, i) => row([BASKET, "..", JAR], i)),
  JAR.map((_, i) => row([JAR, "..", COMB, "....."], i)),
];

// The small church (churchRows, helper family church: the plain cross on its
// tower) with a round-topped door in its long wall, dark inside, and the same
// with snow on its roofs. DOOR_X: the door's middle, in art pixels.
const CHURCH_PAL = { ...PAL, U: "#f2ead8", V: "#8f4a2e", K: "#4a3628", C: "#c9a23a" };
const CHURCH_W = 34, CHURCH_H = 32, DOOR_X = 17;
const CHURCH_ROWS = (() => {
  const g = churchRows(CHURCH_W, CHURCH_H, { nave: 12 }).map((r) => [...r]);
  stamp(g, ["UUUUUUUUUUUU", "UUUUbbbbUUUU", "UUUbKKKKbUUU", ...Array(9).fill("UUbKKKKKKbUU")], DOOR_X - 6, CHURCH_H - 12);
  return out(g);
})();
const CHURCH = [CHURCH_ROWS, roofSnow(CHURCH_ROWS, "V", 3)];

// The fire chariot, 50 × 25, facing right: two fiery horses with manes and
// tails of flame, the gold-rimmed red car with a big spoked wheel and a high
// front panel, flames streaming from its back, and the driver standing in
// it (DRIVER_TOP rows above the car): a small dark figure back-lit by the
// flames, a silhouette with no face (only a thin line of firelight on its
// back edge), the reins in the near hand. Twelve frames, four of each pose
// (the wheel turns, the legs gallop, the flames flicker): 0–3 driving, the
// far arm at his side; 4–7 the whip arm raised up and back, a dark whip
// (it makes no light of its own); 8–11 the far hand shading his eyes as he
// looks out for clouds.
const HORSE_TOP = [
  "...............F.Y....",
  "..............FYFY.M..",
  ".............FYFYMMM..",
  "............FYFMMMkMM.",
  "...........FYFMMMMMMMM",
  "..........FYFMMMM..mMM",
  "..FY.....FYMMMMM......",
  ".FYFMMMMMMMMMMMMM.....",
  "FYF.MMMMMMMMMMMMMM....",
  "YF..MMMMMMMMMMMMMm....",
  "F...mMMMMMMMMMMMm.....",
];
const HORSE_LEGS = [
  ["...mm.........mm......", "..mm...........mm.....", ".GG.............GG...."],
  [".....mm......mm.......", "......mm....mm........", "......GG....GG........"],
  ["....mm.......m.m......", "....m.m......m..m.....", "...GG.GG....GG..GG...."],
];
const CAR = [
  "..............GG..",
  "..............GGG.",
  "FY.GGGGGGGGGGGGGG.",
  "YFRGrrrrrrrrrrrrG.",
  ".FYGrrYrrrYrrrrrG.",
  "FY.GrrrrrrrrrrrrG.",
  "...GdrrrrrrrrrrdG.",
  "....GGGGGGGGGGGG..",
];
const WHEEL = [
  ["...GGGGG...", ".GG..G..GG.", ".G...G...G.", "G....G....G", "G....G....G", "GGGGGaGGGGG", "G....G....G", "G....G....G", ".G...G...G.", ".GG..G..GG.", "...GGGGG..."],
  ["...GGGGG...", ".GG.....GG.", ".GG.....GG.", "G..G...G..G", "G...G.G...G", "G....a....G", "G...G.G...G", "G..G...G..G", ".GG.....GG.", ".GG.....GG.", "...GGGGG..."],
];
const DRIVER_TOP = 8, CHARIOT_W = 50, CHARIOT_H = 17 + DRIVER_TOP;
const POSES = { drive: 0, whip: 4, look: 8 };
// The driver on grid g (S his dark, L the firelight on his back edge).
function driver(g, pose) {
  const P = (x, y) => { if (g[y] && x >= 0 && x < CHARIOT_W) g[y][x] = "S"; };
  const H = (a, b, y) => { for (let x = a; x <= b; x++) P(x, y); };
  H(10, 11, 2); H(9, 12, 3); H(9, 12, 4); H(10, 11, 5); // the head (no face), the neck
  H(8, 12, 6); for (let y = 7; y <= 10; y++) H(8, 11, y); H(7, 7, 9); H(6, 7, 10); // shoulders, body, the robe streaming back
  // firelight on the back edge of his head and body (the flames are behind him)
  for (let y = 0; y <= 10; y++) for (let x = 0; x < 15; x++) if (g[y][x] === "S") { g[y][x] = "L"; break; }
  // his arms and the whip stay dark: nothing he holds makes light
  P(12, 7); P(13, 7); P(14, 8); // the near arm forward, the hand on the reins
  if (pose === "whip") { P(8, 5); P(7, 4); P(7, 3); P(6, 2); P(5, 1); P(4, 0); P(3, 0); P(2, 1); P(1, 2); } // up and back, the whip behind him
  else if (pose === "look") { P(12, 5); P(12, 4); P(13, 3); P(13, 2); } // the far hand at his brow
  // driving: the far arm at his side, behind him
  // the reins, from his hand to the near horse's head: thin brown leather
  // (dark, they would read as a bar inside their outline)
  const x0 = 15, y0 = 8, x1 = 45, y1 = 15;
  for (let x = x0; x <= x1; x++) { const y = Math.round(y0 + ((y1 - y0) * (x - x0)) / (x1 - x0)); if (g[y][x] === ".") g[y][x] = x === x0 ? "S" : "X"; }
}
// Stamp rows onto a grid at x, y ("." leaves what is below); map recolours.
function stamp(g, rows, x, y, map) {
  rows.forEach((r, j) => [...r].forEach((ch, i) => {
    if (ch !== "." && g[y + j] && x + i >= 0 && x + i < g[0].length) g[y + j][x + i] = (map && map[ch]) || ch;
  }));
}
const FLICKER = { F: "Y", Y: "F" };
const CHARIOT = ["drive", "whip", "look"].flatMap((pose) => [0, 1, 2, 3].map((f) => {
  const g = Array.from({ length: CHARIOT_H }, () => Array(CHARIOT_W).fill("."));
  const flick = f % 2 ? FLICKER : null, T = DRIVER_TOP;
  driver(g, pose); // first: the car, the horses and the panel are drawn over his legs and the reins
  stamp(g, ["GGGGGGGGGGG"], 17, 11 + T); // the pole
  stamp(g, [...HORSE_TOP, ...HORSE_LEGS[[1, 2, 0, 2][f]]], 24, 2 + T, { M: "m", ...(flick ? { F: "R", Y: "F" } : { F: "F", Y: "R" }) }); // the far horse, in shade
  stamp(g, CAR, 0, 1 + T, flick);
  stamp(g, WHEEL[f % 2], 5, 6 + T);
  stamp(g, [...HORSE_TOP, ...HORSE_LEGS[[0, 2, 1, 2][f]]], 28, 3 + T, flick);
  return g.map((r) => r.join(""));
}));
// Where the sparks come from (the back of the wheel's rim), in art pixels of the outlined grid.
const CHARIOT_REAR = { x: 6, y: 15 + DRIVER_TOP };

// A small dark cloud, 26 × 9 (the eve's far thunder).
const CLOUD = [[
  ".........DDDD.............",
  "......DDDDDDDD..DDD.......",
  "....DDDDDDDDDDDDDDDDD.....",
  "..DDDEEEDDDDDDDEEDDDDDD...",
  ".DDEEEEEEEEEEEEEEEEEEEDD..",
  "DEEEEEEEEEEEEEEEEEEEEEEED.",
  "EEEEEEEEEEEEEEEEEEEEEEEEEE",
  ".EEEEEEEEEEEEEEEEEEEEEEEE.",
  "...EEEE..EEEEEEE...EEEE...",
]];

const ART = {
  keeper: { frames: KEEPER, pal: ILIE_PAL }, keeperPose: { frames: KEEPER_POSE, pal: ILIE_PAL },
  child: { frames: CHILD, pal: ILIE_PAL }, childPose: { frames: CHILD_POSE, pal: ILIE_PAL },
  keeperSnow: { frames: snowTop(KEEPER, { rel: true }), ring: false }, childSnow: { frames: snowTop(CHILD, { rel: true }), ring: false },
  basket: { frames: BASKET_SMALL, pal: ILIE_PAL }, church: { frames: CHURCH, pal: CHURCH_PAL }, jar: { frames: JAR_SMALL, pal: ILIE_PAL }, apple: { frames: APPLE, pal: ILIE_PAL }, parasol: { frames: PARASOL, pal: ILIE_PAL },
  hiveBlue: { frames: HIVE, pal: ILIE_PAL }, hiveYellow: { frames: HIVE, pal: HIVE_YELLOW_PAL },
  flowers: { frames: FLOWERS, pal: ILIE_PAL }, bee: { frames: BEE, ring: false, pal: ILIE_PAL },
  honey: { frames: HONEY, pal: ILIE_PAL },
  chariot: { frames: CHARIOT, pal: ILIE_PAL }, chariotBig: { frames: CHARIOT, scale: 3, pal: ILIE_PAL },
  cloud: { frames: CLOUD, pal: ILIE_PAL },
};
const sprites = lazyArt(ART);

// ---- the weather, as the story reads it (pure; unit-tested)
const wet = (ctx) => ctx.family === "rain" || ctx.family === "storm";
const windy = (ctx) => ctx.condition === "windy" || ctx.condition === "windy-variant";
const WARM = ["mild", "warm", "hot"];
// Bees fly on dry, warm-enough days (not at night, not in fog or snow).
const beesFly = (ctx) => !wet(ctx) && ctx.family !== "snow" && ctx.family !== "fog" && ctx.phase !== "night" && WARM.includes(ctx.band);
// The hive's look: 0 open, 1 covered (rain), 2 wrapped in straw (cool or colder, snow).
const hiveLook = (ctx) => (wet(ctx) ? 1 : ctx.family === "snow" || !WARM.includes(ctx.band) ? 2 : 0);
const parasol = (ctx) => ctx.band === "hot" && !wet(ctx);
// How the chariot rides in this weather.
function chariotPlan(ctx) {
  const storm = ctx.family === "storm", night = ctx.phase === "night", fog = ctx.family === "fog";
  return {
    big: storm, passes: storm ? 2 : 1, shower: storm,
    ms: storm ? 4600 : 8000, high: !storm,
    alpha: fog ? 0.14 : 1, // in fog only the glow shows
    glow: fog ? 220 : night ? 190 : storm ? 150 : 90,
    embers: night ? 2 : 1, // night: a long ember trail
    wind: windy(ctx), shake: storm ? 3 : 1,
    // the driver: in a storm he raises the whip arm just before the sky's
    // own lightning; in fair weather he shades his eyes and looks for clouds
    whip: storm, look: !storm,
  };
}
// The driver's pose at t (0…1 of a pass): flashIn, the ms until the sky's
// next flash (null: no flash in this sky), period its cycle.
const WHIP_LEAD = 700, WHIP_HOLD = 600;
function poseAt(P, t, flashIn, period) {
  if (P.whip) return flashIn != null && (flashIn <= WHIP_LEAD || flashIn >= period - WHIP_HOLD) ? "whip" : "drive";
  return P.look && t >= 0.25 && t <= 0.75 ? "look" : "drive";
}
// How long to wait before a pass of ms so that the flash comes FLASH_MID
// of the way across (0 without a flash in the sky).
const FLASH_MID = 0.55;
const flashWait = (fl, ms) => (fl ? (((fl.in - ms * FLASH_MID) % fl.period) + fl.period) % fl.period : 0);
// The storm sky's next flash: skyFlash() (core/10-sky.js) → { in: ms until
// it, period } or null when the sky has none. Read only; the show never
// makes a flash of its own.
// What each part puts on the cards and who comes.
function plan(ctx) {
  const P = { hives: 2, honey: [], cloud: false, share: false, church: false, scorch: false, carry: false, apple: false };
  if (ctx.part === "lead") return { ...P, cloud: ctx.dayIndex > 0 };
  // the apples go to church by day; no basket of them stands about before that
  if (ctx.part === "day") return { ...P, honey: [0, 2, 0], share: !wet(ctx), church: ctx.phase !== "night" };
  return { ...P, hives: ctx.dayIndex > 0 ? 1 : 2, honey: ctx.dayIndex > 0 ? [1] : [1, 2], scorch: ctx.dayIndex === 0, carry: true, apple: true };
}

// ---- small helpers
const rnd = (a, b) => a + Math.random() * (b - a);
// A particle on the show stage (a .pt square), animated once and removed.
function spark(run, base, kf, opts, colour, size, glow) {
  const p = document.createElement("div");
  p.className = "pt";
  p.style.background = colour;
  if (size) { p.style.width = p.style.height = `${size}px`; }
  if (glow) p.style.boxShadow = `0 0 ${glow}px ${colour}`;
  run.stage.appendChild(p);
  run.fx(p, kf.map((k) => ({ ...k, transform: `${base} ${k.transform || ""}` })), { fill: "forwards", ...opts }).finished.then(() => p.remove(), () => p.remove());
  return p;
}
const EMBERS = ["#ffd94d", "#ff8c1a", "#e0401b", "#ffb347"];

// A viewport-fixed pass along path (vw/vh), driven by run.fx so it never
// takes part in a card pass's halt (it may run while a character walks).
// o: { sprite, name, dir, path(t) → { u, yv }, ms, frames, frameMs, glow:
// { size, x, y }, alpha (the sprite only, not its glow), during(t, el) per
// tick, every (ms between ticks) }. Resolves true if it flew the whole way.
// Like flyby(), the path is lowered to pass under the weather strip
// (clearPath: the keep-clear zone).
async function glide(run, o) {
  const sp = o.sprite, { w, h } = sp, d = o.dir || 1, el = run.actor(sp, o.name), path = clearPath(run, o.path, h, false, { w });
  el.dataset.sfFixed = "";
  if (d < 0) el.fl.style.transform = "scaleX(-1)";
  const img = el.querySelector("img.st");
  if (o.glow) run.glow(el.fl, o.glow.size, o.glow.x, o.glow.y != null ? o.glow.y : h / 2);
  if (o.alpha != null) img.style.opacity = String(o.alpha);
  let cyc = (o.frames || 1) > 1 ? run.loop(img, w, o.frameMs || 300, o.frames) : null, from = 0;
  // another cycle of as many frames, from frame f (the driver's pose)
  el.sfCycleFrom = (f) => { if (!cyc || f === from || run.dead) return; cyc.cancel(); cyc = run.loop(img, w, o.frameMs || 300, o.frames, f); from = f; el.dataset.pose = String(f); };
  const aspect = innerHeight / innerWidth;
  const kf = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12, { u, yv } = path(t), a = path(Math.max(0, t - 0.02)), b = path(Math.min(1, t + 0.02));
    const deg = ((Math.atan(((b.yv - a.yv) * aspect) / (((b.u - a.u) * 100) || 1e-6) * d) * 180) / Math.PI) * d;
    return { transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * w)}px),calc(${yv.toFixed(2)}vh - ${h / 2}px)) rotate(${deg.toFixed(1)}deg)` };
  });
  const a = run.fx(el, kf, { duration: o.ms, easing: "linear", fill: "forwards" }), t0 = performance.now();
  let flying = true;
  const done = a.finished.then(() => !run.dead, () => false).then((ok) => { flying = false; return ok; });
  while (o.during && flying) {
    const t = (performance.now() - t0) / o.ms;
    if (t > 0.98) break;
    o.during(t, el);
    if (!(await run.sleep(o.every || 50))) break;
  }
  const ok = await done;
  if (cyc) cyc.cancel();
  el.remove();
  return ok;
}

// ---- the apiary: a hive and a clump of flowers on the top-left of a card,
// bees flying between them (or fanning the entrance in the heat, or staying
// in), fireflies at night. data.cards: the card elements (kept by element).
const AP = { W: 82, H: 50 };
function apiaryOn(run, ctx, cardEls) {
  const S = sprites();
  return run.decorate({
    id: "apiary", zone: "top-left", w: AP.W, h: AP.H, inset: 8, sink: 2,
    data: { cards: cardEls.slice(), all: cardEls.slice(), bees: beesFly(ctx) ? "out" : "in", look: hiveLook(ctx), fan: ctx.band === "hot" && beesFly(ctx), night: ctx.phase === "night", sway: windy(ctx) ? 2 : ctx.band === "hot" ? 1 : 0 },
    pick: (cards, d) => cards.filter((c) => d.data.cards.includes(c.el)),
    draw(box) {
      const D = box.data, hive = D.all.indexOf(box.card.el) % 2 ? S.hiveYellow : S.hiveBlue, fl = S.flowers;
      box.el.innerHTML = frameHtml(hive, D.look, 0, AP.H - hive.h, { attrs: 'data-part="hive"' }) + frameHtml(fl, 0, AP.W - fl.w, AP.H - fl.h, { attrs: 'data-part="flowers"', foot: true });
      const flowers = box.el.lastElementChild;
      if (D.sway) run.fx(flowers, [{ transform: `skewX(${-2 * D.sway}deg)` }, { transform: `skewX(${2 * D.sway}deg)` }], { duration: D.sway > 1 ? 900 : 1800, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
      if (D.bees === "out") addBees(run, box, D.fan);
      if (D.night) addFireflies(run, box);
    },
    grow: (box) => { box.el.style.transformOrigin = "50% 100%"; run.fx(box.el, [{ transform: "scaleY(0)", opacity: 0 }, { transform: "scaleY(1)", opacity: 1 }], { duration: 600, delay: box.i * 120, easing: "ease-out", fill: "backwards" }); },
  });
}
// Points in the apiary box (px): the hive entrance and the flower heads.
const ENTRANCE = { x: 14, y: AP.H - 9 };
const BLOOMS = [{ x: 56, y: AP.H - 18 }, { x: 64, y: AP.H - 16 }, { x: 72, y: AP.H - 18 }, { x: 64, y: AP.H - 12 }];
function beeEl(box, sp) {
  box.el.insertAdjacentHTML("beforeend", frameHtml(sp, 0, 0, 0, { attrs: "data-bee" }));
  return box.el.lastElementChild;
}
function addBees(run, box, fan) {
  const sp = sprites().bee, at = (p, flip = 1) => ({ transform: `translate(${Math.round(p.x - sp.w / 2)}px,${Math.round(p.y - sp.h / 2)}px) scaleX(${flip})` });
  const n = fan ? 4 : 3;
  for (let i = 0; i < n; i++) {
    const b = beeEl(box, sp);
    run.loop(b.querySelector("img"), sp.w, 160, 2);
    if (fan && i < 2) {
      // fanning at the entrance: hover in place, wings going
      const p = { x: ENTRANCE.x - 6 + i * 12, y: ENTRANCE.y - 4 };
      run.fx(b, [at(p), at({ x: p.x + 1, y: p.y - 2 })], { duration: 500 + i * 90, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
      continue;
    }
    const a = BLOOMS[(i + 1) % 4], c = BLOOMS[(i + 3) % 4], j = () => rnd(-4, 4);
    const pts = [ENTRANCE, { x: 30 + j(), y: 10 + j() }, { x: a.x + j(), y: a.y - 6 }, a, { x: (a.x + c.x) / 2, y: 6 + j() }, c, { x: 36 + j(), y: 14 + j() }, ENTRANCE];
    const dur = rnd(4200, 6400);
    run.fx(b, pts.map((p, k) => ({ ...at(p, k > 0 && k < 6 && p.x < pts[k - 1].x ? -1 : 1), opacity: k === 0 || k === pts.length - 1 ? 0.2 : 1 })), { duration: dur, delay: -rnd(0, dur), iterations: Infinity, easing: "ease-in-out" });
  }
}
function addFireflies(run, box) {
  for (let i = 0; i < 3; i++) {
    const f = firefly(run, { parent: box.el, name: null }), x0 = 8 + i * 26, y0 = 10 + (i % 2) * 14;
    const at = (dx, dy) => ({ transform: `translate(${x0 + dx}px,${y0 + dy}px)` });
    f.style.transform = at(0, 0).transform;
    run.fx(f, [at(0, 0), at(10, -6), at(4, 8), at(-6, 2), at(0, 0)], { duration: 5200 + i * 900, iterations: Infinity, easing: "ease-in-out" });
  }
}
// The bees go home (they fly into the entrance); out again later.
function beesHome(run, d) {
  if (!d || d.dead || d.data.bees === "in") return;
  d.data.bees = "in";
  const sp = sprites().bee;
  for (const box of d.boxes.values()) for (const b of box.el.querySelectorAll("[data-bee]")) {
    const now = getComputedStyle(b).transform;
    b.getAnimations().forEach((a) => a.cancel());
    run.fx(b, [{ transform: now === "none" ? "" : now, opacity: 1 }, { transform: `translate(${ENTRANCE.x - sp.w / 2}px,${ENTRANCE.y - sp.h / 2}px) scale(.6)`, opacity: 0 }], { duration: rnd(450, 800), easing: "ease-in", fill: "forwards" }).finished.then(() => b.remove(), () => b.remove());
  }
}
function beesOut(d, ctx) {
  if (!d || d.dead || d.data.bees === "out" || !beesFly(ctx)) return;
  d.data.bees = "out";
  DECOR.redraw(d);
}

// ---- honey on the cards (top-right): jars, comb, the apple basket.
function honeyOn(run, cardEls, frames) {
  const sp = sprites().honey;
  return run.decorate({
    id: "honey", zone: "top-right", w: sp.w, h: sp.h, inset: 12, sink: 2,
    data: { cards: cardEls.slice(), frames },
    pick: (cards, d) => cards.filter((c) => d.data.cards.includes(c.el)),
    draw(box) { box.el.innerHTML = frameHtml(sp, box.data.frames[box.data.cards.indexOf(box.card.el)] || 0, 0, 0); },
    // set down in place, from its foot (never dropped in from above its box, over the card above)
    grow: (box) => settleIn(run, box, { delay: 300 + box.i * 160 }),
  });
}

// Which cards carry the hives and the honey: hives on every other card from
// the top (wide enough), honey on the others; a hive card also takes honey
// when it is wide enough for both. → { apiary: [card], honey: [card] }
// (The toolkit's pickCard gives one card at random for one scene; this
// spreads several things over the cards in a fixed order, on its byTop.)
function pickCards(cards, nHives, nHoney) {
  const ok = byTop(cards, (c) => c.width >= AP.W + 30);
  const apiary = [], honey = [];
  ok.forEach((c, i) => { if (apiary.length < nHives && (i % 2 === 0 || ok.length - i <= nHives - apiary.length)) apiary.push(c); });
  for (const c of byTop(cards, (k) => k.width >= 80)) if (honey.length < nHoney && !apiary.includes(c)) honey.push(c);
  for (const c of apiary) if (honey.length < nHoney && c.width >= 180) honey.push(c);
  return { apiary, honey };
}
// Where the honey scene goes: a card with nothing on it, else the free middle
// of a card with honey (left part) or with both. → { c, at } | null
function shareSpot(cards, vh, apiaryEls, honeyEls) {
  const ok = byTop(cards, (c) => c.width >= 110 && c.top > 110 && c.top < vh * 0.8);
  const free = ok.find((c) => !apiaryEls.includes(c.el) && !honeyEls.includes(c.el));
  if (free) return { c: free, at: 0.5 };
  const left = ok.find((c) => !apiaryEls.includes(c.el) && c.width >= 200);
  if (left) return { c: left, at: 0.3 };
  const mid = ok.find((c) => c.width >= 320);
  return mid ? { c: mid, at: 0.5 } : null;
}

// ---- the people on the card tops
// Their looks: an umbrella in rain, snow on their heads, the child's parasol
// in the heat; o.hive: the hive he carries (its sprite and look).
function dressKeeper(run, el, look, o = {}) {
  LOOKS.dress(run, el, look, { umbrella: [8, -12], strips: { snow: sprites().keeperSnow }, mouth: [6, 14] });
  if (o.hive) wearFrame(el, o.hive.sp, 10, 18, "hive", o.hive.look);
}
function dressChild(run, ctx, el, look) {
  const S = sprites();
  LOOKS.dress(run, el, look, { umbrella: [2, -18], strips: { snow: S.childSnow }, sweat: !parasol(ctx), mouth: [3, 10] });
  if (look.acc !== "umbrella" && parasol(ctx)) wearFrame(el, S.parasol, 6, -9, "parasol");
}
// Where things are held (px in the body's box): the jar, the apple and the
// basket in the child's hand, the basket in the beekeeper's.
const HELD = { jar: [16, 14], apple: [17, 8], basket: [15, 16], keeperBasket: [18, 28] };
// An apple bitten: frame f of it, crumbs from the child's hand.
function biteAt(run, el, apple, f) {
  const p = !run.halted && !run.dead && actorAt(el);
  if (!p) return;
  setFrame(apple, sprites().apple, f);
  puff(run, p.left + (p.d > 0 ? 26 : p.w - 26), p.top + 14, { n: 3, spread: 8, colour: "#f6ecc9", ms: 500 });
}
// The beekeeper and, behind him, the child who helps, over the cards together
// (along the bottom edge without cards). o: hive (he carries it), jar (the
// child's jar: 0 full, 1 empty), basket (the child carries the apples), legs,
// stops(C, keeper, child) of groupPass. → the direction they left in.
const PAIR_GAP = 34;
async function pairPass(run, ctx, look, side, o = {}) {
  const S = sprites(), k = look.hurry ? LOOKS.HURRY : 1;
  let out = side;
  await castPass(run, { side, legs: o.legs, stand: 1, speed: 58 * k, cycle: 480 / k }, async (C, legs) => {
    if (legs) out = legDir(legs[legs.length - 1]);
    const keeper = C.actor(S.keeper, "keeper", { dress: (el) => dressKeeper(run, el, look, o) });
    const child = C.actor(S.child, "child", { cycle: 420 / k, dress: (el, a) => {
      dressChild(run, ctx, el, look);
      if (o.jar != null) wearFrame(el, S.jar, ...HELD.jar, "jar", o.jar);
      if (o.basket) a.basket = wearFrame(el, S.basket, ...HELD.basket, "basket");
    } });
    return groupPass(C, legs, [{ a: keeper }, { a: child }], { side, gap: PAIR_GAP, stand: 1, stops: o.stops ? o.stops(C, keeper, child) : [], slip: look.slip && { frame: 5 } });
  });
  return out;
}
// The child alone, carrying a jar of honey or eating an apple (bites).
async function childPass(run, ctx, look, side, o = {}) {
  const S = sprites();
  let apple = null;
  const pass = cardPass(run, {
    sprite: S.child, name: "child", side, look, speed: 64, cycle: 420,
    dress: (el) => {
      dressChild(run, ctx, el, look);
      if (o.jar) wearFrame(el, S.jar, ...HELD.jar, "jar");
      if (o.apple) apple = wearFrame(el, S.apple, ...HELD.apple, "apple");
    },
  });
  const el = actorNamed(run, "child");
  if (el && apple) for (const [ms, f] of [[2600, 1], [6200, 2]]) run.later(ms, () => biteAt(run, el, apple, f));
  return pass;
}

// ---- the first apples, by day on 20 July: to church, and only then eaten
// The church on a card with nothing on it, else in the middle of a wide one
// that has a hive or honey at its ends. → the decoration | null (no room)
function churchSpot(cards, vh, busy, spot) {
  const ok = byTop(cards, (c) => c.width >= 140 && c.top < vh * 0.85 && (c.room == null || c.room >= spot.up + 4));
  return blankFirst(ok.filter((c) => !busy.includes(c.el)), spot)[0] || blankFirst(ok.filter((c) => c.width >= 300), spot)[0] || null;
}
function churchFor(run, st) {
  if (st.church && !st.church.dead) return st.church;
  const sp = sprites().church, busy = [st.apiary, st.honey].flatMap((d) => (d && !d.dead ? d.data.cards : []));
  const c = churchSpot(DECOR.forPass(run.owner), innerHeight, busy, { w: sp.w, up: sp.h - 2 });
  if (!c) return null;
  const d = run.decorate({
    id: "church", zone: "centre-top", at: 0.5, w: sp.w, h: sp.h, inset: 8, sink: 2, data: { el: c.el },
    pick: (cards, q) => cards.filter((k) => k.el === q.data.el),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, (box.ctx || {}).family === "snow" ? 1 : 0, 0, 0); },
    grow: (box) => fadeIn(box, 900),
  });
  return d.dead ? null : (st.church = d);
}
// The two walk to it, the child with the basket; they go in one after the
// other (what happens inside is not shown) and come out: he has the basket,
// the child an apple, bites it, and they walk on. Without room for a church
// they only walk by, and no apple is eaten.
async function applesPass(run, ctx, look, side, st) {
  const S = sprites(), d = churchFor(run, st), box = d && firstBox(d), R = box && routeToCard(run, d.data.el, side, { room: 64 });
  if (!R) return pairPass(run, ctx, look, side, { jar: 1 });
  const L = R.legs[R.k], dir = legDir(L), door = box.x + (DOOR_X + 1) * 2;
  stretchLeg(L, door - dir * PAIR_GAP, door + dir * PAIR_GAP, 12); // the route may turn off before the door
  const action = (C, K, Ch) => safe(async () => {
    const goIn = async (a, ms) => { await $(C.wait(ms)); return $(throughDoor(C, a, door, false, { L, step: 0, stand: 1 })); };
    const comeOut = (a) => $(throughDoor(C, a, door, true, { step: 0, d: dir, stand: 1 }));
    await Promise.all([goIn(K, 250), goIn(Ch, 550)]);
    Ch.basket.remove();
    wearFrame(K.el, S.basket, ...HELD.keeperBasket, "basket");
    const apple = wearFrame(Ch.el, S.apple, ...HELD.apple, "apple");
    await $(C.wait(1600));
    await comeOut(Ch);
    await $(C.walk(Ch, L, onLeg(L, door - PAIR_GAP))); // left of the door: honey stands at a card's right end
    await comeOut(K);
    await $(C.walk(K, L, onLeg(L, door + 14))); // out of the doorway
    st.blessed = true;
    await $(C.wait(500));
    biteAt(run, Ch.el, apple, 1);
    await $(C.wait(1500));
    biteAt(run, Ch.el, apple, 2);
    return $(C.wait(900));
  });
  return pairPass(run, ctx, look, side, { basket: true, legs: R.legs, stops: (C, K, Ch) => [{ leg: R.k, x: door, action: () => action(C, K, Ch) }] });
}

// ---- the honey scene: on a card the beekeeper holds up a honeycomb he has
// cut, the child catches the dripping honey in the jar and hops for joy; they
// leave.
async function share(run, st) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), K = S.keeperPose, Ch = S.childPose, gap = 4, W = K.w + gap + Ch.w, H = K.h;
  const church = st.church && !st.church.dead ? st.church.data.el : null;
  const spot = shareSpot(DECOR.forDecor(run.owner).filter((c) => c.el !== church), innerHeight, st.apiary ? st.apiary.data.cards : [], st.honey ? st.honey.data.cards : []);
  if (!spot) return false;
  const cx = K.w + gap, cy = H - Ch.h;
  const d = run.decorate({
    id: "share", zone: "centre-top", at: spot.at, w: W, h: H, inset: 10, sink: 2, data: { card: spot.c.el, kf: 0, cf: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      box.el.innerHTML = frameHtml(K, box.data.kf, 0, 0, { attrs: 'data-part="keeper"' }) + frameHtml(Ch, box.data.cf, cx, cy, { attrs: 'data-part="child"', flip: true });
    },
    grow: (box) => settleIn(run, box, { ms: 450 }),
    leave: (g) => run.fx(g, [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-26px)", opacity: 0 }], { duration: 420, fill: "forwards" }).finished,
  });
  if (d.dead) return false;
  const set = (kf, cf) => {
    Object.assign(d.data, { kf, cf });
    for (const b of d.boxes.values()) {
      b.el.querySelector('[data-part="keeper"] img').style.transform = `translateX(${-kf * K.w}px)`;
      b.el.querySelector('[data-part="child"] img').style.transform = `translateX(${-cf * Ch.w}px)`;
    }
  };
  const drip = () => {
    for (const b of d.boxes.values()) for (let i = 0; i < 3; i++) {
      const p = document.createElement("div"), x = b.x + 30, y = b.y + 18;
      p.className = "pt";
      p.style.background = ILIE_PAL.A;
      d.g.appendChild(p);
      run.fx(p, [{ transform: `translate(${x}px,${y}px)`, opacity: 1 }, { transform: `translate(${x + 5}px,${y - 1}px)`, opacity: 1, offset: 0.4 }, { transform: `translate(${x + 9}px,${y + 9}px) scale(.8)`, opacity: 0.6 }], { duration: 700 + i * 160, delay: i * 140, easing: "ease-in", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
    }
  };
  const hop = () => {
    for (const b of d.boxes.values()) {
      const c = b.el.querySelector('[data-part="child"]');
      run.fx(c, [{ transform: "translateY(0)" }, { transform: "translateY(-9px)", offset: 0.45 }, { transform: "translateY(0)" }], { duration: 420, easing: "ease-out" });
    }
  };
  const ok = await run.beats(900,
    () => { set(1, 0); drip(); }, 1000, () => { set(0, 0); }, 350, () => { set(1, 0); drip(); }, 1000,
    () => set(1, 1), 700, () => set(0, 1), 700,
    () => { set(0, 2); hop(); }, 520, () => hop(), 700, () => set(0, 1), 900);
  if (!d.dead) await DECOR.retire(d);
  return ok;
}

// ---- the fire chariot across the sky (bees hide while it passes)
async function chariotPass(run, ctx, st) {
  const S = sprites(), P = chariotPlan(ctx), sp = P.big ? S.chariotBig : S.chariot, k = P.big ? 3 : 2;
  const dir = (st.dir = st.dir > 0 ? -1 : 1);
  const path = clearPath(run, P.big // under the weather strip; the sparks follow the same path
    ? (t) => ({ u: dir > 0 ? t : 1 - t, yv: 14 + 14 * Math.sin(t * Math.PI) * (0.75 + 0.25 * t) })
    : (t) => ({ u: dir > 0 ? t : 1 - t, yv: 16 - 4 * Math.sin(t * Math.PI) }), sp.h, false, { w: sp.w, glow: { size: P.glow, x: sp.w * 0.42 } });
  const ms = P.ms * rnd(0.92, 1.08);
  // in a storm he sets off so that the sky's next flash comes mid-sky, his
  // whip arm already up (the show only waits for the sky; it makes no flash)
  const wait = P.whip ? flashWait(skyFlash(), ms) : 0;
  if (wait > 0 && !(await run.sleep(wait))) return false;
  beesHome(run, st.apiary);
  const rear = { x: (CHARIOT_REAR.x + 1) * k, y: (CHARIOT_REAR.y + 1) * k };
  const ok = await glide(run, {
    sprite: sp, name: "chariot", dir, path, ms, frames: 4, frameMs: P.big ? 280 : 360, alpha: P.alpha,
    glow: { size: P.glow, x: sp.w * 0.42 }, every: P.big ? 40 : 55,
    during: (t, el) => {
      const fl = P.whip ? skyFlash() : null;
      el.sfCycleFrom(POSES[poseAt(P, t, fl && fl.in, fl ? fl.period : 0)]);
      trail(run, path, t, sp, dir, rear, P);
    },
  });
  if (ok && P.shower) shower(run, path, sp, dir, P);
  if (st.apiary) run.later(1400, () => beesOut(st.apiary, ctx));
  return ok;
}
// A spark (or ember) from the back of the wheel at path(t): it drifts back
// and falls (streams sideways in wind), shaking with the rumble.
function trail(run, path, t, sp, dir, rear, P) {
  const { u, yv } = path(t), w = sp.w, h = sp.h, rx = dir > 0 ? rear.x : w - rear.x;
  for (let i = 0; i < (P.big ? 2 : 1); i++) {
    const base = `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * w + rx + rnd(-3, 3))}px),calc(${yv.toFixed(2)}vh + ${Math.round(rear.y - h / 2 + rnd(-3, 3))}px))`;
    const dx = P.wind ? -dir * rnd(50, 95) : -dir * rnd(6, 20), dy = P.wind ? rnd(-6, 5) : rnd(8, 22), j = P.shake;
    const at = (f, s = 1) => ({ transform: `translate(${(dx * f).toFixed(1)}px,${(dy * f + (f > 0 && f < 1 ? (Math.round(f * 4) % 2 ? -j : j) : 0)).toFixed(1)}px) scale(${s})` });
    spark(run, base, [{ ...at(0), opacity: P.alpha < 1 ? 0.45 : 1 }, at(0.25), at(0.5), at(0.75), { ...at(1, 0.4), opacity: 0 }],
      { duration: rnd(650, 1000) * P.embers * (P.wind ? 1.3 : 1), easing: "ease-out" }, EMBERS[Math.floor(Math.random() * (P.embers > 1 ? 4 : 3))], P.big ? 4 : 3, P.big || P.embers > 1 ? 4 : 0);
  }
}
// After a pass in a storm: sparks rain slowly down from where it rode.
function shower(run, path, sp, dir, P) {
  for (let i = 0; i < 30; i++) run.later(i * 50, () => {
    const t = rnd(0.08, 0.92), { u, yv } = path(t);
    const base = `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * sp.w + sp.w * 0.4 + rnd(-20, 20))}px),calc(${yv.toFixed(2)}vh + ${Math.round(sp.h * 0.3)}px))`;
    const dx = P.wind ? -dir * rnd(40, 90) : rnd(-16, 16), dy = rnd(70, 160);
    spark(run, base, [{ transform: "translate(0,0)", opacity: 0.95 }, { transform: `translate(${(dx / 2).toFixed(1)}px,${(dy / 2).toFixed(1)}px)`, opacity: 0.8 }, { transform: `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(.5)`, opacity: 0 }],
      { duration: rnd(2000, 3000), easing: "ease-in" }, EMBERS[i % 4], i % 3 ? 4 : 5, 5);
  });
}

// ---- the eve: a small dark cloud drifts over with a far rumble; the bees go in under it.
async function cloudPass(run, ctx, st) {
  const sp = sprites().cloud, dir = Math.random() < 0.5 ? 1 : -1, ms = rnd(13000, 16000);
  let home = false, rumbles = 0;
  const ok = await glide(run, {
    sprite: sp, name: "cloud", dir, ms, path: (t) => ({ u: dir > 0 ? t : 1 - t, yv: 11 + 2 * Math.sin(t * 5) }), alpha: 0.92, every: 200,
    during: (t, el) => {
      if (!home && t > 0.25) { home = true; beesHome(run, st.apiary); }
      if (rumbles < 2 && t > 0.4 + rumbles * 0.2) {
        rumbles++;
        run.fx(el.sq, [0, -1.5, 1.5, -1, 1, 0].map((y) => ({ transform: `translateY(${y}px)` })), { duration: 700, easing: "ease-in-out" });
      }
    },
  });
  if (st.apiary) beesOut(st.apiary, ctx);
  return ok;
}

// ---- the day after: a scorched spark trail high in the sky, fading away.
function scorch(run) {
  const dir = Math.random() < 0.5 ? 1 : -1, N = 34;
  const line = clearPath(run, (t) => ({ u: t, yv: 10 - 3.5 * Math.sin(t * Math.PI) }), 16); // under the weather strip
  for (let i = 0; i < N; i++) {
    const t = 0.06 + (0.88 * i) / (N - 1), u = dir > 0 ? t : 1 - t, yv = line(t).yv + rnd(-0.6, 0.6);
    const base = `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round(rnd(-4, 4))}px),${yv.toFixed(2)}vh)`;
    const colour = ["#a5512b", "#c9783a", "#6d625c", "#8f4a2a"][i % 4], hold = rnd(7000, 10000);
    spark(run, base, [{ transform: "translate(0,0)", opacity: 0 }, { transform: "translate(0,-1px)", opacity: 0.7, offset: 0.08 }, { transform: `translate(${rnd(-3, 3).toFixed(1)}px,-5px)`, opacity: 0.45, offset: 0.6 }, { transform: `translate(${rnd(-5, 5).toFixed(1)}px,-9px) scale(.6)`, opacity: 0 }],
      { duration: hold, delay: i * 40, easing: "ease-out" }, colour, i % 3 ? 3 : 2);
  }
}

// ---- the afterglow: the beekeeper takes a hive off its card (the bees go
// in first, a puff of dust) and carries it over the card tops, the child behind him with a
// jar of honey.
async function carryAway(run, ctx, look, side, st) {
  const S = sprites(), d = st.apiary;
  let hv = { sp: S.hiveBlue, look: hiveLook(ctx) };
  if (d && !d.dead && d.data.cards.length) {
    beesHome(run, d);
    if (!(await run.sleep(800))) return side;
    const el = d.data.cards[d.data.cards.length - 1], box = d.boxes.get(el);
    hv = { sp: d.data.all.indexOf(el) % 2 ? S.hiveYellow : S.hiveBlue, look: d.data.look };
    if (box) puff(run, box.x + 14, box.y + AP.H - 4, { n: 6, spread: 26, colour: "#d9c08a" });
    d.data.cards.pop();
    DECOR.redraw(d);
    run.later(1500, () => beesOut(d, ctx));
  }
  if (!(await run.settle(1500))) return side;
  return pairPass(run, ctx, look, side, { hive: hv, jar: 0 });
}

// ---- the story: one sequence per call
async function play(run, ctx) {
  const st = run.ilie || (run.ilie = { pass: 0, dir: -1 });
  const look = LOOKS.of(ctx), P = plan(ctx);
  st.pass++;
  let side = st.pass % 2 ? 1 : -1;
  if (!st.setup) {
    st.setup = true;
    const { apiary, honey } = pickCards(DECOR.forDecor(run.owner), P.hives, P.honey.length);
    st.apiary = apiaryOn(run, ctx, apiary.map((c) => c.el));
    if (P.honey.length) st.honey = honeyOn(run, honey.map((c) => c.el), P.honey);
  }
  if (st.church && !P.church) { DECOR.retire(st.church); st.church = null; } // night has fallen
  if (ctx.part === "lead") {
    // Midsummer heat builds: the beekeeper walks past the hives, the child
    // behind him with an empty jar; on the eve a dark cloud passes.
    const cloud = P.cloud ? run.sleep(rnd(600, 2400)).then((ok) => ok && cloudPass(run, ctx, st)) : null;
    if (await run.settle(1500)) await pairPass(run, ctx, look, side, { jar: 1 });
    if (cloud) await cloud;
    if (!run.dead) await run.sleep(1200);
  } else if (ctx.part === "day") {
    // Sfântul Ilie: the chariot of fire crosses the sky (twice in a real
    // storm); by day the first apples go to church, once a window, and only
    // then is one eaten; then the first honey.
    const C = chariotPlan(ctx);
    if (!(await run.sleep(700)) || !(await chariotPass(run, ctx, st))) return;
    if (await run.settle(1500)) side = P.church && !st.blessed ? await applesPass(run, ctx, look, side, st) : await pairPass(run, ctx, look, side, { jar: 1 });
    if (run.dead) return;
    if (C.passes > 1 && (!(await run.sleep(rnd(500, 1200))) || !(await chariotPass(run, ctx, st)))) return;
    if (P.share && st.pass % 2 === 1) { if (!(await share(run, st)) && run.dead) return; }
    else if (await run.settle(1500)) await childPass(run, ctx, look, -side, { jar: true });
  } else {
    // The afterglow: honey jars still out; the first day a scorched trail
    // fades high in the sky; the hives go, one by one, the child helping; the child eats an apple.
    if (P.scorch && !st.scorched) { st.scorched = true; scorch(run); }
    side = await carryAway(run, ctx, look, side, st);
    if (run.dead) return;
    if (await run.settle(1500)) await childPass(run, ctx, look, -side, { apple: true });
  }
}

defineSeason({
  id: "sf-ilie-ro",
  name: "Sfântul Ilie",
  since: "0.1.0",
  version: 2,
  cultures: ["romania"],
  date: DATE.fixed(7, 20),
  region: "nationwide",
  // Snow in July (a southern winter, the mountains): caps, wrapped hives.
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy" },
    caps: true,
    actor: { name: "the beekeeper's helper", select: '[data-sf-actor="child"]' },
    flyby: { name: "the fire chariot", select: '[data-sf-actor="chariot"]' },
    decor: { name: "honey jars", id: "honey", min: 1 },
  },
  internals: { ART, ILIE_PAL, CHURCH, DOOR_X, HELD, churchSpot, KEEPER, KEEPER_POSE, CHILD, CHILD_POSE, HIVE, FLOWERS, BEE, HONEY, CHARIOT, CLOUD, APPLE, PARASOL, CAR, DRIVER_TOP, POSES, beesFly, hiveLook, parasol, windy, chariotPlan, poseAt, flashWait, FLASH_MID, skyFlash, plan, pickCards, shareSpot, play },
});
} // end of the show's own code
}

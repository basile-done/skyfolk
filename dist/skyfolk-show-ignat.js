// Skyfolk 0.1.2-beta.1, show file "ignat": built from src/seasons/ignat.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due (docs/DECISIONS.md, "Show files").
export const version = "0.1.2-beta.1";
export const id = "ignat";
export default function (K) {
"use strict";
const { CAPS, DATE, DECOR, LOOKS, PAL, cardPass, defineSeason, flyby, fr, hopOut, lazyArt, puff, route, sharedArt } = K;
{ // the show's own code
// ignat: Ignat, 20 Dec (lead-up 18–19, afterglow 21–22): a comedy escape. The pig naps and dreams of the farmer's rope, then wakes and packs a bundle; on the day he out-runs the puffing farmer over the cards and takes a victory lap (sled in snow, skates on ice, leaf in rain, lantern at night; a tiptoe gag in fog); afterwards he munches an apple in a scarf while the farmer feeds the hens
//
// Romanian tradition: on St Ignatius' day (20 Dec) rural households used to
// get the pig ready for the Christmas table, and folklore says the pig dreams
// of it the night before. Played here as a silent-cartoon chase that the pig
// always wins: nothing grim, no blade, nothing caught or harmed. The saint is
// not shown. The pig is the hero; the farmer (sheepskin vest, fur hat) is a
// harmless, puffing, always-too-slow chaser who ends up a friend.

// ---- art (one string per pixel row; colours on top of the shared PAL)
const IG_PAL = {
  ...PAL,
  p: "#f4a7b9", q: "#d47791", m: "#fbd0da", // pig: pink, shade, snout
  h: "#6b5e57", f: "#f1e6cf", // farmer: fur of the hat, fleece of the vest
  i: "#79c25c", j: "#8a6440", z: "#bcd2e6", // leaf highlight, mud, skate blade
};
const W18 = ".".repeat(18);
const blank = (w, h) => Array.from({ length: h }, () => ".".repeat(w));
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
// Pixels [[x, y, ch], …] (relative to ox, oy) on top of rows.
function dots(rows, list, ox = 0, oy = 0) {
  const g = rows.map((r) => [...r]);
  for (const [x, y, ch] of list) if (g[y + oy] && x + ox >= 0 && x + ox < g[y + oy].length) g[y + oy][x + ox] = ch;
  return g.map((r) => r.join(""));
}
// One row of width w with ch at the given columns.
const at = (w, cols, ch) => [...".".repeat(w)].map((c, i) => (cols.includes(i) ? ch : c)).join("");

// The pig, 18 wide, facing right: body 10 rows, legs below.
const PIG_BODY = [
  "..........qq.qq...",
  "...ppppppppqppq...",
  "..pppppppppppppp..",
  ".ppppppppppppkppp.",
  "qppppppppppppppmmm",
  "qppppppppppppppmkm",
  ".ppppppppppppppmmm",
  ".pppppppppppppqpp.",
  "..pppppppppppppp..",
  "...qqqqqqqqqqqq...",
];
const PIG_EYE = [13, 3];
const legs2 = (q, a) => [at(18, q, "q"), at(18, a, "a")];
// 13 rows: a still frame has a blank top row; a passing frame rides 1 px higher.
const pigStill = (body, l) => [W18, ...body, ...l];
const pigBob = (body, q) => [...body, at(18, q, "q"), at(18, q, "q"), at(18, q, "a")];
const PIG_STARTLE = fr(PIG_BODY, { 0: "..........qq.qq...", 3: ".pppppppppppnkppp." });
const PIG = [ // walk 1–4 (a quick trot), jump (legs tucked), startled (ears up, eye wide, legs splayed)
  pigStill(PIG_BODY, legs2([3, 7, 10, 14], [2, 8, 9, 15])),
  pigBob(PIG_BODY, [5, 12]),
  pigStill(PIG_BODY, legs2([4, 6, 11, 13], [3, 7, 10, 14])),
  pigBob(PIG_BODY, [6, 13]),
  [W18, ...PIG_BODY, at(18, [4, 6, 11, 13], "a"), W18],
  ["..........q..q....", ...PIG_STARTLE, ...legs2([2, 7, 10, 15], [1, 8, 9, 16])],
];
// Where the body's top-left sits in each PIG frame (still frames: row 1).
const bodyTop = (frame) => (frame[0] === W18 ? 1 : 0);

// Things the pig carries, in body coordinates (x, y from the body's top-left).
const BINDLE = [ // a red dotted bundle on a stick, resting on his back
  [1, -4, "r"], [2, -4, "r"], [3, -4, "r"],
  [0, -3, "r"], [1, -3, "n"], [2, -3, "r"], [3, -3, "r"], [4, -3, "b"],
  [0, -2, "r"], [1, -2, "r"], [2, -2, "r"], [3, -2, "n"], [4, -2, "r"], [5, -2, "b"],
  [1, -1, "r"], [2, -1, "r"], [3, -1, "r"], [6, -1, "b"],
  [7, 0, "b"], [8, 0, "b"], [9, 1, "b"],
];
const SCARF = [ // a tiny striped scarf
  [10, 1, "r"], [11, 1, "r"], [10, 2, "r"], [11, 2, "y"], [10, 3, "r"], [11, 3, "r"], [10, 4, "r"], [11, 4, "r"],
  [10, 5, "y"], [11, 5, "r"], [10, 6, "r"], [11, 6, "r"], [10, 7, "r"], [11, 7, "y"], [10, 8, "r"], [11, 8, "r"],
  [9, 1, "r"], [8, 1, "y"], [7, 1, "r"], [6, 1, "r"],
];
const SHADES_ON = [[12, 3, "k"], [13, 3, "k"], [14, 3, "k"], [12, 2, "k"], [13, 2, "g"]];
const LANTERN_STICK = [ // a stick over his head with a lantern hanging in front
  [6, 0, "b"], [7, -1, "b"], [8, -1, "b"], [9, -2, "b"], [10, -2, "b"], [11, -3, "b"], [12, -3, "b"], [13, -4, "b"], [14, -4, "b"], [15, -4, "b"], [16, -4, "k"],
  [15, -3, "k"], [16, -3, "k"], [17, -3, "k"], [15, -2, "k"], [16, -2, "y"], [17, -2, "k"], [15, -1, "k"], [16, -1, "y"], [17, -1, "k"], [15, 0, "k"], [16, 0, "k"], [17, 0, "k"],
];
const LEAF_STICK = [ // a big burdock leaf on a stick: his umbrella
  ...[".....iiiiiii......", "...iieeeeeeeii....", ".iieeeeeeeeeeeii..", "ieeeeeeeaeeeeeeei.", "e.ee.e..a..e.ee.e."]
    .flatMap((row, y) => [...row].map((ch, x) => [x, y - 9, ch]).filter((p) => p[2] !== ".")),
  [8, -4, "a"], [8, -3, "a"], [8, -2, "a"], [8, -1, "a"], [8, 0, "a"],
];
// The pig's frames with things on (opts: { bindle, scarf, shades, lantern, leaf }),
// on a canvas `above` rows taller.
function pigWith(frames, opts, above = 0) {
  return frames.map((f) => {
    let g = [...blank(18, above), ...f];
    const top = bodyTop(f) + above;
    if (opts.scarf) g = dots(g, SCARF, 0, top);
    if (opts.shades) g = dots(g, SHADES_ON, 0, top);
    if (opts.bindle) g = dots(g, BINDLE, 0, top);
    if (opts.lantern) g = dots(g, LANTERN_STICK, 0, top);
    if (opts.leaf) g = dots(g, LEAF_STICK, 0, top);
    return g;
  });
}
const PIG_RUN = pigWith(PIG, { bindle: true }, 4); // the escape: 18 × 17
const PIG_FREE = pigWith(PIG, { scarf: true }); // the afterglow stroll: 18 × 13

// Asleep (18 × 10): eye closed, a hoof tucked under; an ear flick; one eye open.
const NAP_BODY = fr(PIG_BODY, { 3: ".ppppppppppppqppp.", 9: "...qqqqqqqqqqqaa.." });
const NAP = [NAP_BODY, fr(NAP_BODY, { 0: "..........qq...q.." }), fr(NAP_BODY, { 3: ".ppppppppppppkppp." })];
const BLANKET = [ // a woollen blanket over the sleeper (freezing nights)
  ...["..rrrrrrrrrr", ".rnrnrnrnrnr", "rrrrrrrrrrrr", "rnrnrnrnrnrn", "rrrrrrrrrrrr", "r.r.r.r.r.r."]
    .flatMap((row, y) => [...row].map((ch, x) => [x + 1, y + 2, ch]).filter((p) => p[2] !== ".")),
];
const SNOW_BACK = [[3, 0, "n"], [4, 0, "n"], [5, 0, "n"], [6, 0, "n"], [7, 0, "n"], [8, 0, "n"], [2, 1, "n"], [3, 1, "n"], [4, 1, "n"], [5, 1, "n"], [6, 1, "n"], [7, 1, "n"], [8, 1, "n"], [9, 1, "n"], [5, -1, "n"], [6, -1, "n"]];
const napWith = (o) => NAP.map((f) => {
  let g = [W18, ...f];
  if (o.blanket) g = dots(g, BLANKET, 0, 1);
  if (o.snow) g = dots(g, SNOW_BACK, 0, 1);
  if (o.shades) g = dots(g, SHADES_ON.filter((p) => p[1] === 3), 0, 1);
  if (o.bindle) g = dots(g, BINDLE.map(([x, y, ch]) => [x + 1, y + 1, ch]), 0, 1); // the packed bundle propped behind him
  return g;
});

// Sitting up (17 × 15), facing right, in a tiny scarf, a hoof raised to the snout; chewing.
const SIT = [
  "..........qq.qq..",
  ".........ppqppqp.",
  "........pppppppp.",
  "........ppppppkpp",
  "........pppppppmm",
  "........ppppppmkm",
  "........pppppqpmm",
  ".......rrrrrrpp..",
  "......pprrryrpqq.",
  ".....pppppprpppq.",
  "....pppppppypqp..",
  "...ppppppppr.qp..",
  "q.pppppppppr.q...",
  ".qppppppppp..q...",
  "..qqqaaqqq...a...",
];
const SIT_CHEW = fr(SIT, { 6: "........pppppkpmm" });
const PIG_SIT = [SIT, SIT_CHEW];
const SIT_SHADES = PIG_SIT.map((f) => dots(f, [[13, 3, "k"], [14, 3, "k"], [15, 3, "k"], [14, 2, "g"]]));

// The farmer, 15 × 19, facing right: fur hat (căciulă), moustache, sheepskin
// vest (cojoc) with red stitching over a white shirt, dark trousers, boots.
const FARMER_UP = [
  ".....hkkkh.....",
  "....khkhkkk....",
  "....kkkkhkk....",
  "....kkkkkkkk...",
  "....sssssss....",
  "....sssskss....",
  "....ssssssss...",
  "....sskkkkks...",
  ".....ssssss....",
  "...fllllllf....",
  "...flrlllrf....",
  "...fllllllf....",
  "...flrlrllf....",
  "...ffffffff....",
  "....aaaaaaa....",
];
const ARMS = {
  backDown: [[2, 10, "n"], [2, 11, "n"], [2, 12, "s"]], backUp: [[2, 9, "n"], [2, 8, "n"], [2, 7, "n"], [2, 6, "s"]],
  backOut: [[2, 10, "n"], [1, 9, "n"], [0, 8, "s"]], backSwing: [[2, 10, "n"], [1, 11, "n"], [1, 12, "s"]],
  frontDown: [[11, 10, "n"], [11, 11, "n"], [11, 12, "s"]], frontUp: [[11, 9, "n"], [12, 8, "n"], [13, 7, "n"], [13, 6, "s"]],
  frontOut: [[11, 10, "n"], [12, 9, "n"], [13, 8, "s"]], frontFwd: [[11, 10, "n"], [12, 10, "n"], [13, 10, "s"]],
  lamp: [[13, 11, "k"], [12, 12, "k"], [13, 12, "y"], [14, 12, "k"], [12, 13, "k"], [13, 13, "y"], [14, 13, "k"], [13, 14, "k"]],
};
const F_LEGS = {
  stride: ["...aa....aa....", "..aa......aa...", ".kk.......kkk.."],
  stride2: ["....aa..aa.....", "...aa....aa....", "..kk.....kkk..."],
  pass: ["....aaaaaa.....", ".....aa.aa.....", ".....aa.aa.....", ".....kk.kkk...."],
  stand: ["....aa..aa.....", "....aa..aa.....", "....kk..kkk...."],
  jump: ["...aaa..aaa....", "..kk....kkk....", "..............."],
  slip: ["..aa......aa...", ".aa........aa..", "kk..........kk."],
};
const W15 = ".".repeat(15);
function farmer(arms, legs, extra = []) {
  const up = dots(FARMER_UP, [...arms.flat(), ...extra]);
  return legs.length === 4 ? [...up, ...legs] : [W15, ...up, ...legs];
}
const L = F_LEGS, A = ARMS;
const OPEN_MOUTH = [[7, 7, "r"], [8, 7, "k"]];
const SWEAT = [[3, 4, "g"], [3, 5, "v"]];
const FARMER = [ // walk 1–4 (arms waving), jump, slip, tired (puffing), shrug, feeding the hens
  farmer([A.backUp, A.frontDown], L.stride),
  farmer([A.backDown, A.frontDown], L.pass),
  farmer([A.backDown, A.frontUp], L.stride2),
  farmer([A.backDown, A.frontDown], L.pass),
  farmer([A.backUp, A.frontUp], L.jump),
  farmer([A.backOut, A.frontOut], L.slip, OPEN_MOUTH),
  farmer([A.backDown, A.frontDown], L.stand, [...OPEN_MOUTH, ...SWEAT]),
  farmer([A.backOut, A.frontOut], L.stand),
  farmer([A.backDown, A.frontFwd], L.stand),
  farmer([A.backDown, A.frontDown], L.stand),
];
// The same ten frames with a lantern held out in front (fog, night).
const LAMP = [A.frontFwd, A.lamp];
const FARMER_LAMP = [
  farmer([A.backDown, ...LAMP], L.stride),
  farmer([A.backSwing, ...LAMP], L.pass),
  farmer([A.backDown, ...LAMP], L.stride2),
  farmer([A.backSwing, ...LAMP], L.pass),
  farmer([A.backUp, ...LAMP], L.jump),
  farmer([A.backOut, ...LAMP], L.slip, OPEN_MOUTH),
  farmer([A.backDown, ...LAMP], L.stand, [...OPEN_MOUTH, ...SWEAT]),
  farmer([A.backOut, ...LAMP], L.stand),
  farmer([A.backDown, ...LAMP], L.stand),
  farmer([A.backDown, ...LAMP], L.stand),
];
const F = { walk: 4, jump: 4, slip: 5, tired: 6, shrug: 7, feed: 8, stand: 9 };

// A hen, 9 × 8: standing, pecking.
const HEN = [
  ["......r..", ".....wwr.", ".....wkwy", "w...wwww.", "ww.wwwww.", "wwwwwwww.", ".wwwwww..", "...y.y..."],
  [".........", ".........", "w........", "ww.www...", "wwwwwwwr.", ".wwwwwwkw", ".wwwwwwwy", "...y.y..."],
];
// Snacks, three bites each: an apple (5 × 5), a corn cob (4 × 8).
const APPLE = [
  ["..b..", ".rer.", "rrrrr", "rrrrr", ".rrr."],
  ["..b..", ".re..", "rrrw.", "rrrw.", ".rr.."],
  ["..b..", "..w..", ".rw..", "..w..", ".rr.."],
];
const CORN = [
  [".yy.", "yyyy", "yyyy", "yyyy", "yyyy", "eyye", "e..e", ".ee."],
  [".ll.", "llll", "lyyl", "yyyy", "yyyy", "eyye", "e..e", ".ee."],
  [".ll.", "llll", "llll", "llll", "llyl", "elle", "e..e", ".ee."],
];
// The dream: a cloud with the farmer's rope swinging after a running piglet (24 × 17).
const CLOUD = [
  ".....nnnnn....nnnnn.....",
  "...nnnnnnnnnnnnnnnnnnn..",
  "..nnnnnnnnnnnnnnnnnnnnn.",
  ".nnnnnnnnnnnnnnnnnnnnnnn",
  "nnnnnnnnnnnnnnnnnnnnnnnn",
  "nnnnnnnnnnnnnnnnnnnnnnnn",
  "nnnnnnnnnnnnnnnnnnnnnnnn",
  "nnnnnnnnnnnnnnnnnnnnnnnn",
  "nnnnnnnnnnnnnnnnnnnnnnnn",
  "nnnnnnnnnnnnnnnnnnnnnnnn",
  ".nnnnnnnnnnnnnnnnnnnnnnn",
  "..nnnnnnnnnnnnnnnnnnnnn.",
  "....nnnnnn...nnnnnnnn...",
  "........................",
  "...................nn...",
  "...................nn...",
  ".....................n..",
];
const DREAM_A = [ // 18 × 9, stamped into the cloud at (3, 2)
  "..bbb.............",
  ".b...b............",
  "..bbbk............",
  "...kk.k...........",
  "...kkkk.....q.q...",
  "..kkkk.....ppppmm.",
  "..kkkk....pppppkm.",
  "..k..k.....pppp...",
  ".k....k....q..q...",
];
const DREAM_B = [
  "....bbb...........",
  "...b...b..........",
  "....bbb...........",
  "...kk.k...........",
  "...kkkk......q.q..",
  "..kkkk......ppppmm",
  "..kkkk.....pppppkm",
  "...kk.......pppp..",
  "...k.k.......qq...",
];
const DREAM = [stamp(CLOUD, DREAM_A, 3, 2), stamp(CLOUD, DREAM_B, 3, 2)];
const ZED = ["uuuu", "..u.", ".u..", "uuuu"];
const LANTERN = ["..k..", ".kkk.", ".kyk.", "kyyyk", "kyyyk", ".kyk.", ".kkk."];
const LEAF = [ // over a resting pig in the rain
  ".....iiiiiiiiii.....", "...iieeeeeeeeeeii...", ".iieeeeeeaeeeeeeeii.", "ieeeeeeeeaeeeeeeeeei", "e.ee.ee..a...ee.ee.e", ".........a..........",
  ".........a..........", ".........a..........",
];
const MUD = ["....jjjjjjjjjjjjjjjj....", "..jjjajjjjjjjajjjjjjjj..", "jjjjjjjjjjjjjjjjjjjjjjjj"];

// Victory laps: on a sled (snow), on skates (ice), plain trot (also in shades,
// under a leaf, with a lantern).
const SLED = (() => {
  let g = blank(24, 17);
  g = stamp(g, [...fr(PIG_BODY, { 7: ".pppppppppppppqpp." })], 3, 4);
  g = dots(g, SCARF.map(([x, y, ch]) => [x + 3, y + 4, ch]));
  g = dots(g, [[8, 4, "r"], [7, 3, "y"], [6, 3, "r"], [5, 2, "r"], [4, 2, "r"]]); // the scarf end flies back
  g = dots(g, BINDLE.map(([x, y, ch]) => [x + 3, y + 4, ch]));
  g = stamp(g, ["..lllllllllllllllllll.k.", "...a.....a.....a...a..k", "kkkkkkkkkkkkkkkkkkkkkkk."], 0, 14);
  return [g];
})();
const SKATE_LEGS = [
  [at(18, [4, 6, 11, 13], "q"), at(18, [4, 6, 11, 13], "a"), "..zzzzzz..zzzzzz.."],
  [at(18, [3, 6, 11, 13], "q"), at(18, [2, 6, 11, 13], "a"), ".z....zz..zzzzzz.."],
];
const SKATE = SKATE_LEGS.map((l) => pigWith([[W18, ...PIG_BODY, ...l]], { bindle: true, scarf: true }, 4)[0]);
const LAP = {
  plain: pigWith(PIG.slice(0, 4), { bindle: true }, 4),
  shades: pigWith(PIG.slice(0, 4), { bindle: true, shades: true }, 4),
  leaf: pigWith(PIG.slice(0, 4), { leaf: true }, 9),
  lantern: pigWith(PIG.slice(0, 4), { lantern: true }, 4),
};

const ART = {
  pig: { frames: PIG_RUN, pal: IG_PAL },
  pigShades: { frames: pigWith(PIG, { bindle: true, shades: true }, 4), pal: IG_PAL },
  pigFree: { frames: PIG_FREE, pal: IG_PAL },
  pigPlain: { frames: PIG, pal: IG_PAL },
  nap: { frames: napWith({}), pal: IG_PAL },
  napBlanket: { frames: napWith({ blanket: true }), pal: IG_PAL },
  napSnow: { frames: napWith({ snow: true }), pal: IG_PAL },
  napShades: { frames: napWith({ shades: true }), pal: IG_PAL },
  napPacked: { frames: napWith({ bindle: true }), pal: IG_PAL },
  sit: { frames: PIG_SIT, pal: IG_PAL },
  sitShades: { frames: SIT_SHADES, pal: IG_PAL },
  farmer: { frames: FARMER, pal: IG_PAL },
  farmerLamp: { frames: FARMER_LAMP, pal: IG_PAL },
  hen: { frames: HEN, pal: IG_PAL },
  apple: { frames: APPLE, pal: IG_PAL },
  corn: { frames: CORN, pal: IG_PAL },
  dream: { frames: DREAM, pal: IG_PAL },
  zed: { frames: [ZED], pal: IG_PAL },
  lantern: { frames: [LANTERN], pal: IG_PAL },
  leaf: { frames: [LEAF], pal: IG_PAL },
  mud: { frames: [MUD], pal: IG_PAL },
  sled: { frames: SLED, pal: IG_PAL },
  skate: { frames: SKATE, pal: IG_PAL },
  lapPlain: { frames: LAP.plain, pal: IG_PAL },
  lapShades: { frames: LAP.shades, pal: IG_PAL },
  lapLeaf: { frames: LAP.leaf, pal: IG_PAL },
  lapLantern: { frames: LAP.lantern, pal: IG_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure, for the unit tests)
// lead: the dream night (2+ days to go), then the wake-up and the packing (the eve).
const eveBeat = (ctx) => (ctx.daysToDay >= 2 ? "dream" : "wake");
// The sleeping pig's look: a blanket on freezing nights, snow on his back, shades in a heatwave.
const napKind = (ctx, packed) => (packed ? "napPacked" : ctx.family === "snow" ? "napSnow" : ctx.band === "freezing" ? "napBlanket" : ctx.band === "hot" ? "napShades" : "nap");
// The day: a tiptoe gag in fog, else the chase; how the farmer comes off worst varies per pass.
const TRICKS = ["slip", "wrong", "leap", "tired"];
const trickFor = (pass, ctx) => (ctx.family === "fog" ? "fog" : ctx.band === "freezing" && ctx.family !== "snow" && pass % 2 ? "slip" : TRICKS[(pass - 1) % TRICKS.length]);
// The victory lap: sled in snow, skates on ice, a leaf in the rain, a lantern after dark, shades in the heat.
function lapKind(ctx) {
  const f = ctx.family;
  if (f === "snow") return "sled";
  if (ctx.band === "freezing") return "skate";
  if (f === "rain" || f === "storm") return "leaf";
  if (ctx.phase === "night" || ctx.phase === "dusk") return "lantern";
  return ctx.band === "hot" ? "shades" : "plain";
}
// after: an apple the first day; the second day they are friends: corn from the farmer, on his card.
const afterFood = (ctx) => (ctx.daysFromDay >= 2 ? "corn" : "apple");
const friends = (ctx) => ctx.daysFromDay >= 2;

// ---- the cast: the pig and the farmer on the card tops at once
// cardPass (core/70-toolkit.js) runs one character; the chase needs two
// together, so this is a small local version with the same rules: card-tied
// (data-sf-tied), a scroll / resize / dialog (run.halt) ends it at once with
// a hop-out of everyone, footprints in the snow caps and a puff on landing;
// without two cards the actors are fixed to the screen (data-sf-fixed).
// PROMOTE candidate: cast(run, tied) / onCards(run, side, script).
const PAD = 26;
function cast(run, tied) {
  const live = new Set();
  const C = { halted: false, done: false, actors: [], hops: null, vw: innerWidth, vh: innerHeight };
  C.actor = (sp, name, o = {}) => {
    const el = run.actor(sp, name);
    el.dataset[tied ? "sfTied" : "sfFixed"] = "";
    if (o.dress) o.dress(el);
    const a = { el, sp, w: sp.w, h: sp.h, x: -999, y: -999, d: 1, walk: [], n: o.n || 4, speed: o.speed || 70, cycle: o.cycle || 480, jumpK: o.jumpK || 1, strips: el.querySelectorAll("img.st") };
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
  // frame -1 = the walk cycle
  C.pose = (a, frame, dir = a.d) => {
    a.walk.forEach((w) => w.cancel());
    a.walk = [];
    a.d = dir;
    a.el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    a.strips.forEach((img) => {
      if (frame < 0) a.walk.push(run.loop(img, a.w, a.cycle, a.n));
      else img.style.transform = `translateX(${-frame * a.w}px)`;
    });
  };
  C.walk = (a, g, x1, speed = a.speed) => {
    const d = Math.sign(x1 - a.x) || a.d, x0 = a.x, ms = (Math.abs(x1 - x0) / speed) * 1000, step = a.cycle / 2;
    C.pose(a, -1, d);
    if (g && g.c && g.c.cap) for (let t = step / 2; t < ms; t += step) run.later(t, () => { if (!C.halted) CAPS.dent(g.c, x0 + ((x1 - x0) * t) / ms - d * 3); });
    a.x = x1;
    return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], ms);
  };
  C.jump = (a, x1, y1, lift, frame = 4, ms) => {
    const x0 = a.x, y0 = a.y, dist = Math.hypot(x1 - x0, y1 - y0);
    C.pose(a, frame, Math.sign(x1 - x0) || a.d);
    const kf = Array.from({ length: 9 }, (_, i) => { const t = i / 8; return C.at(a, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - lift * 4 * t * (1 - t)); });
    a.x = x1;
    a.y = y1;
    return C.move(a.el, kf, ms || Math.min(1400, 420 + dist * 0.7) * a.jumpK);
  };
  C.land = (a, g) => {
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
  const cards = DECOR.forPass(run.owner), legs = route(cards, PAD, innerWidth, innerHeight, side);
  const C = cast(run, !!legs);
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
// Along the bottom edge of the screen (no cards): u 0…1 across, fixed to the viewport.
const bottomAt = (a, u) => ({ transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * a.w)}px),calc(100vh - ${a.h}px))` });
function stroll(C, a, d, ms) {
  C.pose(a, -1, d);
  return C.move(a.el, [bottomAt(a, d > 0 ? 0 : 1), bottomAt(a, d > 0 ? 1 : 0)], ms);
}

// ---- the day: the great escape
async function pigRun(C, pig, legs, i) {
  for (; i < legs.length; i++) {
    const g = legs[i];
    if (!(await C.walk(pig, g, g.x1))) return false;
    const next = legs[i + 1];
    if (!next) break;
    if (!(await C.jump(pig, next.x0, next.y, 26 + Math.abs(next.x0 - pig.x) * 0.15))) return false;
    C.land(pig, next);
  }
  if (!(await C.jump(pig, pig.x, pig.y, 14, 5, 320))) return false; // a cheeky hop
  return C.exit(pig);
}
// The farmer stops, puffs (white breath), shrugs and trudges home the other way.
async function giveUp(run, C, far) {
  C.pose(far, F.tired);
  for (let i = 0; i < 3; i++) {
    puff(run, far.x + far.d * 12, far.y - 30, { n: 3, spread: 10 });
    run.fx(far.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.05,.94)" }, { transform: "scale(1,1)" }], { duration: 420 });
    if (!(await C.wait(460))) return false;
  }
  C.pose(far, F.shrug);
  if (!(await C.wait(900))) return false;
  return C.exit(far, -far.d);
}
// Slips, slides, lands on his back seeing stars, gets up.
async function tumble(run, C, far) {
  C.pose(far, F.slip);
  const x1 = far.x + far.d * 30;
  if (!(await C.move(far.el, [C.at(far, far.x, far.y), C.at(far, x1, far.y)], 550, "cubic-bezier(.2,.7,.3,1)"))) return false;
  far.x = x1;
  if (!(await C.move(far.el.sq, [{ transform: "rotate(0deg)" }, { transform: `rotate(${-80 * far.d}deg)` }], 260, "ease-in"))) return false;
  puff(run, far.x - far.d * 14, far.y - 10);
  for (let i = 0; i < 2; i++) {
    puff(run, far.x - far.d * 18, far.y - 22, { n: 5, spread: 22, colour: "#f2c443" });
    if (!(await C.wait(450))) return false;
  }
  return C.move(far.el.sq, [{ transform: `rotate(${-80 * far.d}deg)` }, { transform: "rotate(0deg)" }], 320, "ease-out");
}
// Another card near the farmer, not on the route: where he lands by mistake.
function wrongCard(cards, legs, a) {
  const used = new Set(legs.map((g) => g.c));
  let best = null, cost = Infinity;
  for (const c of cards) {
    if (used.has(c) || c.r - c.l < 2 * PAD + 20) continue;
    const x = Math.min(c.r - PAD, Math.max(c.l + PAD, a.x + a.d * 60)), y = c.top - (c.cap ? 2 : 0);
    const dx = Math.abs(x - a.x), dy = Math.abs(y - a.y);
    if (dx > 260 || dy > 200 || dx + dy < 30) continue;
    if (dx + dy < cost) { cost = dx + dy; best = { c, x0: x, y }; }
  }
  return best;
}
// The farmer runs the route from leg i; at leg `at` he comes off worst (how).
async function farmerRun(run, C, far, legs, cards, i, how, at) {
  for (; i < legs.length; i++) {
    const g = legs[i];
    if (i === at && how === "slip") {
      if (!(await C.walk(far, g, far.x + (g.x1 - far.x) * 0.4))) return false;
      return (await tumble(run, C, far)) && giveUp(run, C, far);
    }
    if (!(await C.walk(far, g, g.x1))) return false;
    const next = legs[i + 1];
    if (!next) break;
    if (how === "wrong" && at === i + 1) {
      const w = wrongCard(cards, legs, far);
      if (w) {
        if (!(await C.jump(far, w.x0, w.y, 34 + Math.abs(w.x0 - far.x) * 0.15))) return false;
        C.land(far, w);
        const d = far.d;
        for (const dir of [-d, d, -d]) { C.pose(far, F.stand, dir); if (!(await C.wait(520))) return false; }
        C.pose(far, F.shrug, d);
        if (!(await C.wait(900))) return false;
        return C.exit(far, d);
      }
    }
    if (!(await C.jump(far, next.x0, next.y, 30 + Math.abs(next.x0 - far.x) * 0.15))) return false;
    C.land(far, next);
  }
  return giveUp(run, C, far);
}
async function escape(run, ctx, S, look, side) {
  const trick = trickFor(run.pass, ctx), k = look.hurry ? LOOKS.HURRY : 1;
  const night = ctx.phase === "night";
  return onCards(run, side, async (C, legs, cards) => {
    const pig = C.actor(ctx.band === "hot" ? S.pigShades : S.pig, "pig", { speed: 150 * k, cycle: 260 / k, jumpK: 0.8 });
    const far = C.actor(night ? S.farmerLamp : S.farmer, "farmer", {
      speed: 80 * k, cycle: 440 / k,
      dress: (el) => {
        if (look.acc === "umbrella") run.wear(el, sharedArt().umbrella, 6, -16, "umbrella");
        if (night) run.glow(el, 90, 29, 29);
      },
    });
    run.igDir = side;
    if (!legs) { // no cards: along the bottom of the screen
      await Promise.all([stroll(C, pig, side, 4500), C.wait(800).then((ok) => ok && stroll(C, far, side, 7500))]);
      return;
    }
    const g = legs[0], d = Math.sign(g.x1 - g.x0) || side, len = Math.abs(g.x1 - g.x0);
    if (trick === "leap" && len >= 120) {
      // the farmer comes first, looking for him; the pig drops in behind him and leaps over his head
      if (!(await C.drop(far, g, g.x0 + (g.x1 - g.x0) * 0.55, d))) return;
      for (const dir of [d, -d, d]) { C.pose(far, F.stand, dir); if (!(await C.wait(450))) return; }
      if (!(await C.drop(pig, g, g.x0, d)) || !(await C.walk(pig, g, far.x - d * 34))) return;
      if (!(await C.jump(pig, far.x + d * 34, far.y, 58, 4, 620))) return;
      await Promise.all([
        pigRun(C, pig, legs, 0),
        (async () => (await C.jump(far, far.x, far.y, 16, F.jump, 340)) && (await C.wait(250)) && farmerRun(run, C, far, legs, cards, 0, "tired", -1))(),
      ]);
    } else {
      // the pig first, the farmer puffing after him
      const how = trick === "leap" ? "slip" : trick;
      const at = how === "tired" ? -1 : 1 + Math.floor(Math.random() * (legs.length - 1));
      if (!(await C.drop(pig, g, g.x0, d))) return;
      await Promise.all([
        pigRun(C, pig, legs, 0),
        (async () => (await C.wait(800)) && (await C.drop(far, g, g.x0, d)) && farmerRun(run, C, far, legs, cards, 0, how, at))(),
      ]);
    }
    run.igDir = pig.d;
  });
}
// Fog: the farmer searches with a lantern; the pig tiptoes right behind him
// and leaps over him every time he turns round.
async function hideAndSeek(run, ctx, S, side) {
  return onCards(run, side, async (C, legs) => {
    const far = C.actor(S.farmerLamp, "farmer", { speed: 38, cycle: 640, dress: (el) => run.glow(el, 100, 29, 29) });
    const pig = C.actor(S.pig, "pig", { speed: 38, cycle: 640, jumpK: 0.8 });
    if (!legs) {
      await Promise.all([stroll(C, far, side, 11000), C.wait(1100).then((ok) => ok && stroll(C, pig, side, 11000))]);
      return;
    }
    const g = legs[0], d = Math.sign(g.x1 - g.x0) || side, len = Math.abs(g.x1 - g.x0);
    const f0 = g.x0 + d * Math.min(40, len * 0.3);
    if (!(await C.drop(far, g, f0, d))) return;
    C.pose(far, F.stand, d);
    if (!(await C.wait(400)) || !(await C.drop(pig, g, g.x0, d))) return;
    const stop = (g.x1 - d * 44 - f0) * d > 0 ? g.x1 - d * 44 : f0;
    if (stop !== f0) {
      const ms = (Math.abs(stop - f0) / 38) * 1000, pd = Math.abs(stop - d * 30 - pig.x);
      if (!(await Promise.all([C.walk(far, g, stop), C.walk(pig, g, stop - d * 38, Math.max(10, (pd / ms) * 1000))])).every(Boolean)) return;
    }
    C.pose(far, F.stand, d);
    C.pose(pig, 2, d);
    for (let turn = 0, n = 2 + (run.pass % 3 === 0 ? 2 : 0); turn < n; turn++) {
      if (!(await C.wait(500 + Math.random() * 600))) return;
      const dir = turn % 2 ? d : -d; // the way he is about to face
      const leap = C.jump(pig, far.x - dir * 38, far.y, 58, 4, 680);
      if (!(await C.wait(330))) return;
      C.pose(far, F.shrug, dir); // turns round, lantern up: nobody there
      if (!(await leap)) return;
      C.pose(pig, 2, d);
      if (!(await C.wait(700))) return;
      C.pose(far, F.stand, dir);
    }
    if (!(await C.wait(500))) return;
    C.pose(far, F.shrug, d);
    if (!(await C.wait(800))) return;
    // they part: the farmer searches on, the pig tiptoes away the other way
    const next = legs[1];
    await Promise.all([
      (async () => {
        if (next && (await C.jump(far, next.x0, next.y, 30 + Math.abs(next.x0 - far.x) * 0.15))) { C.land(far, next); if (!(await C.walk(far, next, next.x1))) return; }
        return C.exit(far, far.d);
      })(),
      (async () => (await C.wait(600)) && (await C.jump(pig, pig.x, pig.y, 12, 5, 300)) && C.exit(pig, -d))(),
    ]);
  });
}
// The victory lap across the screen (fixed to the viewport).
function victoryLap(run, ctx, S, d) {
  const kind = lapKind(ctx), u = (t) => (d > 0 ? t : 1 - t), flat = () => 0;
  const dark = ctx.phase === "night" || ctx.phase === "dusk";
  const base = { name: "pig-lap", dir: d, glow: null };
  if (kind === "sled") return flyby(run, { ...base, sprite: S.sled, ms: 3600, path: (t) => ({ u: u(t), yv: 24 + 44 * t }), trail: { colour: "#ffffff", rear: 4 }, glow: dark ? { size: 90, x: 30 } : null });
  if (kind === "skate") return flyby(run, { ...base, sprite: S.skate, ms: 4200, frames: 2, frameMs: 520, slope: flat, path: (t) => ({ u: u(t), yv: 66 + 3 * Math.sin(t * Math.PI * 2) }), trail: { colour: "#bcd2e6", rear: 4 }, glow: dark ? { size: 90, x: 20 } : null });
  const sprite = { leaf: S.lapLeaf, lantern: S.lapLantern, shades: S.lapShades, plain: S.lapPlain }[kind];
  return flyby(run, {
    ...base, sprite, ms: 4300, frames: 4, frameMs: 150, slope: flat,
    path: (t) => ({ u: u(t), yv: 70 - 7 * Math.abs(Math.sin(t * Math.PI * 6)) }),
    glow: kind === "lantern" ? { size: 80, x: 35, y: 9 } : null,
  });
}

// ---- spots on the cards (decorations): the nap, the snack, the farmyard
// A sprite frame as HTML, at x, y in a decoration box; cls names it; flip mirrors it.
function pix(sp, f, x, y, cls = "", flip = false) {
  return `<div class="${cls}" style="position:absolute;left:${x}px;top:${y}px;width:${sp.w}px;height:${sp.h}px${flip ? ";transform:scaleX(-1)" : ""}">`
    + `<div style="position:absolute;inset:0;overflow:hidden;transform-origin:50% 100%"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="position:absolute;left:0;top:0;max-width:none;image-rendering:pixelated;transform:translateX(${-f * sp.w}px)"></div></div>`;
}
const glowHtml = (size, x, y) => `<div class="glow" style="width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px"></div>`;
// A card for a spot: wide enough, in the upper part of the screen, not one in avoid; one of the
// top four. room: px wanted above the card (the dream bubble), if any card has it; own: the
// weather card itself (its text stays readable).
function pickCard(cards, need, avoid = [], room = 0, own = null) {
  const fit = (top) => cards.filter((c) => c.width >= need && !avoid.includes(c.el) && c.el !== own && c.top >= top && c.top < innerHeight * 0.75).sort((a, b) => a.top - b.top || a.left - b.left);
  const ok = fit(room ? 56 + room : 0).length ? fit(56 + room) : fit(0);
  return ok.length ? ok[Math.floor(Math.random() * Math.min(4, ok.length))] : null;
}
const ownCard = (run) => (run.owner && run.owner.shadowRoot && run.owner.shadowRoot.querySelector("ha-card")) || null;
const inner = (el) => el && el.firstChild; // the frame window of a pix() element
const boxesOf = (d) => [...d.boxes.values()];

const NAP_W = 44, NAP_H = 40, NAP_INSET = 34;
function napSpot(run, c, at, S) {
  return run.decorate({
    id: "pig-nap", zone: "centre-top", at, w: NAP_W, h: NAP_H, inset: NAP_INSET, sink: 2,
    data: { card: c.el, sp: napKind(run.ctx(), false), f: 0, flip: false },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      const ctx = run.dead ? box.ctx || {} : run.ctx(), dt = box.data;
      let h = "";
      if (ctx.band === "hot") h += pix(S.mud, 0, (NAP_W - S.mud.w) / 2, NAP_H - S.mud.h + 2);
      if (ctx.phase === "night" || ctx.family === "fog") h += glowHtml(70, -8, NAP_H - 12) + pix(S.lantern, 0, -16, NAP_H - S.lantern.h);
      const sp = S[dt.sp];
      h += pix(sp, dt.f, 2, NAP_H - sp.h, "ig-pig", dt.flip);
      if (ctx.family === "rain" || ctx.family === "storm") h += pix(S.leaf, 0, NAP_W / 2 - S.leaf.w / 2, NAP_H - sp.h - S.leaf.h + 12);
      box.el.innerHTML = h;
      if (dt.sp.startsWith("nap") && !run.dead) run.fx(inner(box.el.querySelector(".ig-pig")), [{ transform: "scaleY(1)" }, { transform: "scaleY(1.06)" }, { transform: "scaleY(1)" }], { duration: 2400, iterations: Infinity, easing: "ease-in-out" });
    },
    grow: (box) => box.el.animate([{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 800, easing: "ease-out" }),
  });
}
// Change the napping pig's sprite / frame / facing (kept in data for redraws).
function setPig(d, sp, f, flip = false) {
  Object.assign(d.data, { sp, f, flip });
  DECOR.redraw(d);
}
// Things that float off the pig's head: Zzz, the dream.
function zeds(run, d, S, n) {
  return (async () => {
    for (let i = 0; i < n; i++) {
      for (const box of boxesOf(d)) {
        const z = document.createElement("div");
        z.innerHTML = pix(S.zed, 0, NAP_W - 16, NAP_H - 34);
        box.el.appendChild(z);
        run.fx(z, [{ transform: "translate(0,0) scale(.6)", opacity: 0 }, { transform: "translate(4px,-8px) scale(.9)", opacity: 1, offset: 0.25 }, { transform: "translate(14px,-30px) scale(1.1)", opacity: 0 }],
          { duration: 2000, easing: "ease-out", fill: "forwards" }).finished.then(() => z.remove(), () => z.remove());
      }
      if (!(await run.sleep(600))) return false;
    }
    return true;
  })();
}
function dream(run, d, S, ms) {
  for (const box of boxesOf(d)) {
    const b = document.createElement("div");
    b.innerHTML = pix(S.dream, 0, NAP_W - S.dream.w + 2, NAP_H - 22 - S.dream.h);
    box.el.appendChild(b);
    run.loop(b.querySelector("img"), S.dream.w, 900, 2);
    run.fx(b, [{ transform: "scale(.3)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 400, easing: "ease-out" });
    run.later(ms, () => run.fx(b, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).finished.then(() => b.remove(), () => b.remove()));
  }
  return true;
}
function wobble(run, d, kf, ms) {
  for (const box of boxesOf(d)) { const el = box.el.querySelector(".ig-pig"); if (el) run.fx(el, kf, { duration: ms, easing: "ease-out" }); }
  return true;
}
const HOP = [{ transform: "translateY(0)" }, { transform: "translateY(-12px)", offset: 0.4 }, { transform: "translateY(0)" }];
const TWITCH = [{ transform: "rotate(0)" }, { transform: "rotate(-4deg)" }, { transform: "rotate(3deg)" }, { transform: "rotate(0)" }];
const TIPTOE = [{ transform: "translateY(0)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0)" }];
function twitch(run, d) {
  const f = d.data.f;
  setPig(d, d.data.sp, 1);
  wobble(run, d, TWITCH, 360);
  run.later(380, () => { if (!d.dead) setPig(d, d.data.sp, f); });
  return true;
}
function puffAt(run, d, dx, dy, o) {
  for (const box of boxesOf(d)) puff(run, box.x + dx, box.y + dy, { parent: d.g, ...o });
  return true;
}

// The lead-up: the pig naps on a card and dreams; on the eve he wakes and packs.
async function eve(run, ctx, S, look, side) {
  const st = run.ig || (run.ig = {});
  if (!st.nap || st.nap.dead) {
    if (!(await run.settle(1500))) return;
    const cards = DECOR.forPass(run.owner), c = cards.length >= 2 ? pickCard(cards, NAP_W + 2 * NAP_INSET + 8, [], 90, ownCard(run)) : null;
    if (!c) { await cardPass(run, { sprite: S.pigPlain, name: "pig", side, look, speed: 40, cycle: 700 }); return; } // a sleepy stroll along the bottom
    st.nap = napSpot(run, c, 0.35 + Math.random() * 0.3, S);
    if (st.nap.dead || !(await run.sleep(900))) return;
  }
  const d = st.nap, nap = () => napKind(run.ctx(), !!st.packed);
  if (eveBeat(ctx) === "dream") {
    const twitches = 1 + (run.pass % 3);
    const steps = [() => zeds(run, d, S, 3), 900, () => dream(run, d, S, 4200 + twitches * 700)];
    for (let i = 0; i < twitches; i++) steps.push(1100 + Math.random() * 500, () => twitch(run, d));
    if (run.pass % 2 === 0) steps.push(700, () => wobble(run, d, HOP, 420)); // a little jump in his sleep
    await run.beats(...steps, 2600, () => zeds(run, d, S, 2), 2200);
    return;
  }
  if (!st.packed) {
    // the eve: a bad dream, a start, a look round, the bundle packed
    await run.beats(() => zeds(run, d, S, 2), 500, () => dream(run, d, S, 2600), 1600, () => twitch(run, d), 1400,
      () => { setPig(d, "pigPlain", 5); return wobble(run, d, HOP, 420) && puffAt(run, d, NAP_W - 8, 8, { n: 4, spread: 16, colour: "#ffffff" }); }, 1000,
      () => setPig(d, "pigPlain", 2, true), 700, () => setPig(d, "pigPlain", 2, false), 700, () => setPig(d, "pigPlain", 2, true), 500, () => setPig(d, "pigPlain", 2, false), 600,
      () => { st.packed = true; puffAt(run, d, 10, NAP_H - 26, { n: 6, spread: 20, colour: "#d63a33" }); return setPig(d, "pig", 2); }, 900,
      () => wobble(run, d, TIPTOE, 900), 2000);
    return;
  }
  if (run.pass % 2) { // checks the coast, tiptoeing
    await run.beats(() => setPig(d, "pig", 2, true), 800, () => wobble(run, d, TIPTOE, 900), 900, () => setPig(d, "pig", 2, false), 800, () => wobble(run, d, TIPTOE, 900), 1500, () => wobble(run, d, HOP, 420), 1500);
  } else { // pretends to sleep, one eye open
    await run.beats(() => setPig(d, nap(), 0), 600, () => zeds(run, d, S, 2), 1200, () => setPig(d, nap(), 2), 1400, () => setPig(d, nap(), 0), 800,
      () => zeds(run, d, S, 1), 1600, () => setPig(d, "pig", 2), 1500);
  }
}

// The afterglow: the farmyard (the farmer and his hens) and the pig's snack.
const HEN_GAP = 4, YARD_H = 44;
const yardW = (S, lamp) => S.farmer.w + 2 * (S.hen.w + HEN_GAP) + (lamp ? 18 : 0);
const SNACK_W = 52, SNACK_H = 36, SPOT_INSET = 8;
function yardSpot(run, c, at, S) {
  const lamp = (x) => x.phase === "night" || x.family === "fog", w = yardW(S, lamp(run.ctx()));
  return run.decorate({
    id: "farmyard", zone: "centre-top", at, w, h: YARD_H, inset: SPOT_INSET, sink: 2,
    data: { card: c.el, ff: F.stand, flip: false, hen: [0, 0] },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      const ctx = run.dead ? box.ctx || {} : run.ctx(), dt = box.data, fw = S.farmer.w;
      let h = "";
      if (lamp(ctx)) h += glowHtml(80, w - 8, YARD_H - 12) + pix(S.lantern, 0, w - 14, YARD_H - S.lantern.h);
      h += pix(S.farmer, dt.ff, 0, YARD_H - S.farmer.h, "ig-far", dt.flip);
      if (ctx.family === "rain" || ctx.family === "storm") h += pix(sharedArt().umbrella, 0, 6, YARD_H - S.farmer.h - 16);
      dt.hen.forEach((f, i) => { h += pix(S.hen, f, fw + HEN_GAP + i * (S.hen.w + HEN_GAP), YARD_H - S.hen.h, "", i === 1); });
      box.el.innerHTML = h;
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900 }),
  });
}
function snackSpot(run, c, at, S, food) {
  return run.decorate({
    id: "pig-snack", zone: "centre-top", at, w: SNACK_W, h: SNACK_H, inset: SPOT_INSET, sink: 2,
    data: { card: c.el, f: 0, bite: 0, food },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      const ctx = run.dead ? box.ctx || {} : run.ctx(), dt = box.data, hot = ctx.band === "hot", sp = hot ? S.sitShades : S.sit;
      let h = "";
      if (hot) h += pix(S.mud, 0, (SNACK_W - S.mud.w) / 2, SNACK_H - S.mud.h + 2);
      h += pix(sp, dt.f, 0, SNACK_H - sp.h, "ig-pig");
      const fd = S[dt.food];
      h += pix(fd, Math.min(2, dt.bite), dt.food === "corn" ? 32 : 30, dt.food === "corn" ? 6 : 10, "ig-food");
      if (ctx.family === "rain" || ctx.family === "storm") h += pix(S.leaf, 0, -2, SNACK_H - sp.h - S.leaf.h + 10);
      box.el.innerHTML = h;
    },
    grow: (box) => box.el.animate([{ transform: "translateY(-60px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1, offset: 0.7 }, { transform: "translateY(-6px)" }, { transform: "translateY(0)" }], { duration: 900, easing: "ease-in" }),
  });
}
const set = (d, o) => { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } return true; };
async function munch(run, d) {
  for (let i = 0; i < 3; i++) {
    set(d, { f: 1 });
    if (!(await run.sleep(220))) return false;
    set(d, { f: 0 });
    if (!(await run.sleep(260))) return false;
  }
  if (d.dead) return true;
  puffAt(run, d, 36, 14, { n: 3, spread: 10, colour: d.data.food === "corn" ? "#f2c443" : "#d63a33" });
  return set(d, { bite: d.data.bite + 1 });
}
async function feed(run, yard) {
  if (!yard || yard.dead) return true;
  set(yard, { ff: F.feed, flip: false });
  puffAt(run, yard, 34, YARD_H - 16, { n: 7, spread: 30, colour: "#f2c443", ms: 700 });
  for (let i = 0; i < 4; i++) {
    set(yard, { hen: i % 2 ? [1, 0] : [0, 1] });
    if (!(await run.sleep(330))) return false;
  }
  return set(yard, { ff: F.stand, hen: [0, 0] });
}
async function afterglow(run, ctx, S, look, side) {
  const st = run.ig || (run.ig = {});
  const food = afterFood(ctx), pals = friends(ctx);
  if (!st.started) {
    st.started = true;
    if (!(await run.settle(1500))) return;
    let cards = DECOR.forPass(run.owner);
    const lampW = yardW(S, ctx.phase === "night" || ctx.family === "fog"), both = lampW + SNACK_W + 4 * SPOT_INSET + 12;
    const yc = cards.length >= 2 ? (pals && pickCard(cards, both, [], 0, ownCard(run))) || pickCard(cards, lampW + 2 * SPOT_INSET + 4, [], 0, ownCard(run)) : null;
    if (yc) st.yard = yardSpot(run, yc, pals && yc.width >= both ? (SPOT_INSET + lampW / 2) / yc.width : 0.5, S);
    // the free pig strolls over the cards (tracks in the snow), then settles down to eat
    if (await run.settle(1500)) await cardPass(run, { sprite: S.pigFree, name: "pig", side, look, speed: 55, cycle: 420 });
    if (run.dead) return;
    cards = DECOR.forPass(run.owner);
    const yardCard = st.yard && !st.yard.dead ? cards.find((k) => k.el === st.yard.data.card) : null;
    const sc = pals && yardCard && yardCard.width >= both ? yardCard : cards.length >= 2 ? pickCard(cards, SNACK_W + 2 * SPOT_INSET + 4, st.yard ? [st.yard.data.card] : [], 0, ownCard(run)) : null;
    if (sc) st.snack = snackSpot(run, sc, sc === yardCard ? 1 - (SPOT_INSET + SNACK_W / 2) / sc.width : 0.5, S, food);
    if (!st.snack && !st.yard) return;
    if (!(await run.sleep(1000))) return;
  }
  const snack = st.snack && !st.snack.dead ? st.snack : null, yard = st.yard && !st.yard.dead ? st.yard : null;
  if (!snack && !yard) { if (await run.settle(1500)) await cardPass(run, { sprite: S.pigFree, name: "pig", side, look, speed: 55, cycle: 420 }); return; }
  const eat = async () => {
    if (!snack) return true;
    if (snack.data.bite > 2) { // all gone: another one (from the farmer, once they are friends)
      if (pals && yard && !(await feed(run, yard))) return false;
      set(snack, { bite: 0 });
      wobble(run, snack, HOP, 380);
      return run.sleep(500);
    }
    return munch(run, snack);
  };
  const shrug = async () => {
    if (!yard) return true;
    set(yard, { ff: F.shrug, flip: !!snack && !pals && run.pass % 2 === 0 });
    if (!(await run.sleep(1100))) return false;
    return set(yard, { ff: F.stand, flip: false });
  };
  await run.beats(eat, 900, () => feed(run, yard), 1200, eat, 800, pals ? () => feed(run, yard) : shrug, 1200, eat, 1600);
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx);
  run.pass = (run.pass || 0) + 1;
  const side = run.pass % 2 ? 1 : -1;
  if (ctx.part === "lead") return eve(run, ctx, S, look, side);
  if (ctx.part === "after") return afterglow(run, ctx, S, look, side);
  if (!(await run.settle(1500))) return;
  if (trickFor(run.pass, ctx) === "fog") { await hideAndSeek(run, ctx, S, side); return; }
  const done = await escape(run, ctx, S, look, side);
  if (done && (await run.sleep(500))) await victoryLap(run, run.ctx(), S, run.igDir || side);
}

defineSeason({
  id: "ignat",
  name: "Ignat",
  date: DATE.fixed(12, 20),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy" },
    caps: true,
    actor: { name: "the pig", select: '[data-sf-actor="pig"]' },
    flyby: { name: "the pig's victory lap", select: '[data-sf-actor="pig-lap"]' },
  },
  internals: {
    ART, PIG, PIG_RUN, PIG_BODY, FARMER, FARMER_LAMP, F, DREAM, IG_PAL, stamp, dots,
    eveBeat, napKind, trickFor, TRICKS, lapKind, afterFood, friends, pickCard, wrongCard, sprites,
  },
});
} // end of the show's own code
}

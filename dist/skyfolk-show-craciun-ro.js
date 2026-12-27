// Skyfolk 0.3.4, show file "craciun-ro": built from src/seasons/craciun-ro.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "craciun-ro";
export const helpers = ["props","sleigh","tree"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, TREE_INSET, blank, bob, breath, bringerPass, cardPass, castPass, defineSeason, dots, evening, flyby, follow, fr, frameHtml, giftArt, giftsUnder, grid, lazyArt, line, out, propLive, puff, px, rise, route, seasonFor, sleighAway, sleighPass, stamp, sweat, tint, treeDress, treeOn, upperCards, wrapsOn } = K;
{ // the show's own code
// craciun-ro: Crăciun, 21–28 Dec: carollers carry the Steaua over the cards, sing and get covrigi, apples and nuts while a fir tree is decorated day by day (21–24); on Christmas Eve night and Christmas Day (the two main days) Santa walks the card tops and his sleigh drops gifts; 26–28 Dec Capra and Ursul dance from card to card with a drummer among the gift wrappings; looks follow the weather; snow caps in snow
//
// The story, by part (plan() decides, the unit tests pin it down):
//   lead 21–23 Dec, and 24 Dec, the first main day: colindători. Day 0 one child with the Steaua (the
//     carollers' star on a pole, with the small picture that is placed in
//     its round middle: only a gold frame round a dot of blue, too small to
//     read, never a scene); day 1 two children; days 2–3 three. They walk
//     the card tops, stop on cards to sing (notes rise, the star sways
//     and twinkles) and each card they sang at gets a reward on its top (a
//     covrig, an apple, nuts). Every day starts with more cards already
//     rewarded and a fir tree on one card a step further dressed: bare →
//     lights → baubles → the star on top (a sparkle when today's step is
//     added). On 24 Dec from dusk it is Santa's night: Santa and the sleigh,
//     as on the day, by the finished tree.
//   day 25 Dec, the second main day: Santa on the cards, the sleigh dropping gifts; the finished
//     tree stands on its card with the unopened gifts beside it.
//   after 26–28 Dec: the dancers who go from house to house until New Year,
//     people in costume: Capra (a dancer under a ribboned cloth, a goat head
//     with a clacking wooden jaw and bells; 26–27) and Ursul (a dancer in a
//     bear costume with red tassels, his face showing under the bear's head;
//     27–28), led by a drummer boy. They dance on cards (hops, spins, the jaw
//     clacks to the drum); gift wrappings lie on the tree's card and on one
//     more; on the 26th the sleigh is seen once, small and far, heading
//     home.
// Weather (LOOKS + own touches): umbrellas in rain, the Steaua wrapped in a
// clear plastic cover; snow on hats and the tree, footprints in the caps;
// hurry and shorter songs in storms; one slip on ice when freezing and dry
// (Santa's, or the last of a troupe's, on a long enough card top); breath
// clouds in the cold; at night and in fog the star and the tree lights glow;
// the bear shakes the rain off his fur.
//
// From the helper families: Santa's walk and the sleigh (sleigh: bringerPass
// without stops, sleighPass dropping the tree family's gift boxes, sleighAway
// far and small), the fir, the presents at its foot and the wrappings (tree:
// treeOn, treeDress, giftsUnder, wrapsOn). The troupes walk together through
// castPass (the same rules as cardPass).

// ---- art: Santa (on foot and in the sleigh)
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
// Santa in the sleigh's seat (the sleigh family's rider, 10 × 7: the
// sleigh's body hides him from the beard down).
const SANTA_RIDER = [".ww.rrr...", ".wrrrrrr..", "..wwwwwww.", "...sssks..", "..wwwwwww.", "..rwwwwwr.", ".rrrwwwrrr"];
// The gifts the sleigh drops (the tree family's boxes), box and ribbon.
const SLEIGH_GIFTS = [["r", "y"], ["u", "n"], ["e", "r"]];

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
  h: "#b8862a", // the old gold of the small picture's frame in the star's middle
};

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
// In the round middle the carollers' star carries a small picture (an icon
// is placed there; at this size it is only a gold frame round a dot of blue,
// too small to read, and no scene is drawn). In the rain it wears a clear
// plastic cover.
const STAR = [
  "......y......",
  ".....yyy.....",
  ".rr..yyy..rr.",
  ".rrr.yyy.rrr.",
  "..rrrrrrrrr..",
  ".yyrrhhhrryy.",
  "yyyyrhuhryyyy",
  ".yyrrhhhrryy.",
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
// stand jaw shut, stand jaw open. The head reads as a goat's, not a horse's:
// short horns swept back, an ear sticking out behind, a short blunt muzzle
// and a dark beard under the chin (on the lower jaw: it drops when it opens;
// dark, so that it shows on white cards).
const GOAT_HEAD = [
  "aa.......",
  ".aar.....",
  "..aaau...",
  "...mmmmm.",
  "bbmmmkmmm",
  "...mmmmmm",
  "....mmmm.",
  "....bb...",
  ".....b...",
];
const GOAT_OPEN = fr(GOAT_HEAD, { 6: "....mmrr.", 7: "....bmmm." });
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
  let g = stamp(blank(20, 13), GOAT_CLOTH, 0, 4);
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

// The fir (the tree family's), dressed a step a day: bare → lights →
// baubles → the star on top; lights chasing through four colours.
const XM_TREE = { topper: "star", lightColours: ["y", "r", "v", "i"], baubles: ["d", "u", "d", "u", "c", "c"] };

// The carollers' rewards, 9 × 7: a covrig (pretzel ring), an apple, nuts.
const REWARDS = [
  ["..lllll..", ".lnlbnll.", "ll.....ll", "lb.....bl", "ll.....ll", ".llnlnll.", "..lbbbl.."],
  [".....e...", "....ae...", "..rrarr..", ".rrnrrrr.", ".rrrrrrr.", ".rrrrrrd.", "..rrrdd.."],
  [".........", "...lbl...", "..lbabl..", ".lblblbl.", "lbalblabl", "lblb.blbl", ".bb...bb."],
];
const REWARD_KINDS = ["covrig", "apple", "nuts"];
// The presents not yet opened, a pile of three boxes, 16 × 9.
const GIFTS = [
  ".y.y....r.r.....",
  "..y.....eree....",
  "rrryrrr.eree....",
  "rrryrrr.eree....",
  "rrryrrruuunuuu..",
  "yyyyyyyuuunuuu..",
  "rrryrrrnnnnnnn..",
  "rrryrrruuunuuu..",
  "rrryrrruuunuuu..",
];
// The wrappings after the presents were opened (the tree family's), in the
// pile's colours: [paper, ribbon, paper, paper, ribbon].
const WRAP_COLOURS = [["r", "n", "u", "e", "y"], ["u", "y", "e", "r", "n"]];
// Music notes: a quaver and a pair of beamed quavers.
const NOTE1 = ["..yy.", "..y.y", "..y..", "yyy..", "yyy.."];
const NOTE2 = ["..yyyyy", "..y...y", "..y...y", "yyy.yyy", "yyy.yyy"];

const XM = (frames, o = {}) => ({ frames, pal: XM_PAL, ...o });
const ART = {
  santa: { frames: SANTA }, snow: { frames: overlay(SNOW_ON), ring: false }, shades: { frames: overlay(SHADES), ring: false },
  ...Object.fromEntries(Object.entries(KIDS).filter(([k]) => k !== "drum").flatMap(([k, map]) => [
    [k, XM(tint(kid({ still: k === "star" }), map))], [`${k}Snow`, XM(tint(kid({ still: k === "star", snow: true }), map))],
  ])),
  drum: XM(tint(drummer(), KIDS.drum)), drumSnow: XM(tint(drummer({ snow: true }), KIDS.drum)),
  steaua: XM([STEAUA]), steauaWet: XM([STEAUA_WET]),
  capra: XM(CAPRA), capraSnow: XM(CAPRA_SNOW), ursul: XM(BEAR), ursulSnow: XM(BEAR_SNOW),
  rewards: XM(REWARDS), gifts: XM([GIFTS]),
  note1: XM([NOTE1]), note2: XM([NOTE2]),
};
const sprites = lazyArt(ART);

// ---- the plan: which show on which day (pure; the unit tests check it)
// Santa's night: 24 Dec from dusk, by the sun: dusk, or a night whose sun is
// not on its way up (the evening; unknown counts as the evening). The small
// hours (rising) are still the carollers': the night before.
const eveDay = (b) => b.part === "day" && !b.dayIndex; // 24 Dec, the first main day: the carollers' last
const santaNight = (ctx) => eveDay(ctx) && (ctx.phase === "dusk" || (ctx.phase === "night" && ctx.rising !== true));
const CAROLLERS = [["star"], ["star", "kid1"], ["star", "kid1", "kid2"], ["star", "kid1", "kid2"]];
const DANCERS = [["drum", "capra"], ["drum", "capra", "ursul"], ["drum", "ursul"]];
function plan(ctx) {
  if (ctx.part === "lead" || eveDay(ctx)) {
    const i = eveDay(ctx) ? 3 : Math.max(0, Math.min(2, ctx.dayIndex));
    const base = { tree: i, rewards: i, wraps: false, gifts: false, far: false };
    if (santaNight(ctx)) return { show: "santa", ...base, tree: 3, rewards: 3 };
    return { show: "carols", ...base, team: CAROLLERS[i], stops: i === 0 ? 1 : 2 };
  }
  if (ctx.part === "after") {
    const i = Math.max(0, Math.min(2, (ctx.daysFromDay || 1) - 1));
    return { show: "dancers", tree: 3, rewards: 0, wraps: true, gifts: false, far: i === 0, team: DANCERS[i], stops: 2 };
  }
  return { show: "santa", tree: 3, done: true, rewards: 0, wraps: false, gifts: true, far: false };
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
// left): the sleigh family's walk, without stops. Resolves to the direction
// he left in.
async function santaPass(run, S, look, side) {
  const r = await bringerPass(run, {
    sprite: S.santa, name: "santa", side, look, speed: 70, frames: { walk: 4, jump: 4, slip: 5 }, pickUp: true, // the gifts the sleigh left on his path
    wear: { umbrella: [10, -12], strips: S, glow: 110 }, // the shaft ends in his front hand
  });
  return r.dir;
}

// Santa (entering from alternate sides on each pass, and only once scrolling
// has settled and no dialog is open), then the sleigh crossing once and
// dropping gifts on the cards (the sleigh family's sleighPass: a glow round
// him at night and in fog, a trail of snow dust or golden sparkles in snow
// and at night).
async function santaShow(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx);
  run.pass = (run.pass || 0) + 1;
  let d = run.pass % 2 ? 1 : -1;
  if (await run.settle(1500)) d = await santaPass(run, S, look, d);
  if (await run.sleep(2000 + Math.random() * 2000)) await sleighPass(run, { look, dir: d, rider: SANTA_RIDER, gifts: SLEIGH_GIFTS.map((g) => giftArt(...g)) });
}

// ---- decorations: the tree, the rewards, the gifts and the wrappings
// While the window plays the calendar's beat, the story's decorations leave
// as soon as the date moves past their days (midnight, a preview date), not
// only when the sequence in progress ends; a forced beat keeps them. The
// carollers' (21–24 Dec) and the afterglow's leave when 25 Dec starts, its
// own when it ends.
function keeper(run) {
  const now = () => { const b = seasonFor(run.owner); return b && b.id === "craciun-ro" ? b : null; };
  const b0 = now(), real = !!b0 && b0.part === run.pick.part && b0.dayIndex === run.pick.dayIndex;
  const feast = (b) => b.part === "day" && !eveDay(b); // 25 Dec
  return () => { if (!real) return true; const b = now(); return !!b && feast(b) === feast(b0); };
}
// The tree of this window (the tree family's, on one wide card's top-right
// corner; made once per window), from stage; data.stage is how far it is
// dressed. Its lights twinkle; at dusk, at night and in fog they glow.
function treeFor(run, stage) {
  const t = treeOn(run, { ...XM_TREE, id: "xmas-tree", stage, keep: keeper(run) });
  if (t) run.xmTree = t;
  return t;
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
        return frameHtml(sp, s.kind, left, 0, { attrs: `data-reward="${REWARD_KINDS[s.kind]}"`, foot: true });
      }).join("");
    },
  }));
}
// The fraction along card c where a reward may go near x (clear of the
// tree: its decoration's width and the family's inset from the card's edge).
function rewardFrac(run, c, x) {
  let f = (x - c.left) / c.width;
  const t = propLive(run.xmTree);
  if (t && t.data.el === c.el) f = Math.min(f, 1 - (TREE_INSET + t.w + 14) / c.width);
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
  const d = rewardsFor(run), t = propLive(run.xmTree), cards = upperCards(DECOR.forDecor(run.owner), 100, 0.8);
  if (!d || d.dead) return;
  const onTree = (c) => !!t && t.data.el === c.el;
  const pickFrom = cards.filter((c) => !onTree(c)).concat(cards.filter(onTree));
  pickFrom.slice(0, n).forEach((c, i) => d.data.spots.push({ el: c.el, frac: rewardFrac(run, c, c.left + c.width * (0.2 + 0.15 * i)), kind: i % 3 }));
  DECOR.redraw(d);
}
// The day's unopened presents at the tree's foot (the tree family's
// giftsUnder: beside it on its card, or on a card of their own), or the
// afterglow's wrappings on the tree's card and one more (wrapsOn).
// Without a tree (no card wide enough for it) the wrappings still lie on
// the cards; the presents need the tree.
function giftsFor(run, t, gifts) {
  if (!gifts) return wrapsOn(run, { tree: t || undefined, colours: WRAP_COLOURS, keep: keeper(run) });
  if (!t) return null;
  if (!propLive(run.xmGifts)) run.xmGifts = giftsUnder(run, t, [sprites().gifts]);
  return run.xmGifts;
}
// Decorations of the window, made on its first sequence (and today's step of
// the tree added once, with a sparkle, a moment later).
async function setTheScene(run, p) {
  if (p.tree == null) return;
  const t = treeFor(run, p.tree > 0 && !propLive(run.xmTree) && !p.done ? p.tree - 1 : p.tree);
  earlierRewards(run, p.rewards);
  if (p.wraps || p.gifts) giftsFor(run, t, p.gifts);
  if (t && t.data.stage < p.tree && (await run.sleep(1600))) treeDress(run, t, p.tree);
}

// ---- the troupe: several characters on the card tops together (castPass;
// they stand in frame 6 between steps)
const PAD = 22, GAP = 26;
const TROUPE = { pad: PAD + GAP, speed: 62, stand: 6, jumpMax: 1300 };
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
  const drops = team.map((a, k) => C.wait(k * 260).then((ok) => ok && C.drop(a, first, slot(first, lead, a.off, d), d)));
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
    const jumps = team.map((a, k) => C.wait(k * 220).then(async (ok) => {
      if (!ok || C.halted) return false;
      const x1 = slot(next, nl, a.off, dn);
      if (!(await C.jump(a, x1, next.y, 28 + Math.abs(x1 - a.x) * 0.15))) return false;
      C.land(a, next);
      return true;
    }));
    if (!(await Promise.all(jumps)).every(Boolean)) return false;
    lead = nl;
  }
  const exits = team.map((a, k) => C.wait(k * 200).then((ok) => ok && C.exit(a, d)));
  return (await Promise.all(exits)).every(Boolean);
}
// Without cards: the troupe strolls along the bottom of the screen in a line.
async function troupeStroll(run, C, team, side) {
  const ms = Math.min(16000, ((innerWidth + 120) / 60) * 1000);
  const walks = team.map((a, k) => C.wait(k * 420).then((ok) => ok && C.stroll(a, side, ms)));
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
const breathOf = (run, a, mouth) => { const p = spot(a, mouth[0] + 1, mouth[1]); breath(run, p.x, p.y); };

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
      LOOKS.dress(run, el, look, dr.umbrella ? { umbrella: [4, -16] } : {}); // sweat in a heatwave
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
    if (cold && i % 3 === 1) breathOf(run, a, MOUTH);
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
  await castPass(run, { ...TROUPE, side }, async (C, legs) => {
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
    dress: (el) => { LOOKS.dress(run, el, look, dr.umbrella ? { umbrella: [4, -16] } : {}); if (look.glow && who === "drum") run.glow(el.fl, 64, 14, 18); },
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
        if (cold && i % 4 === 2) breathOf(run, a, [9, 7]);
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
  const ok = await castPass(run, { ...TROUPE, side }, async (C, legs) => {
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
    await sleighAway(run, ctx, { rider: SANTA_RIDER }); // far and small, heading home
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
  id: "craciun-ro",
  name: "Crăciun",
  since: "0.1.0",
  version: 2,
  cultures: ["romania"],
  date: DATE.fixed(12, 24, 12, 25), // the Eve is a main day: it takes turns with other calendars' Christmas Eve
  region: "nationwide",
  parts: { lead: { days: 3 }, after: { days: 3 } },
  snowCaps: true,
  play: christmas,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "night", rising: false }, // Santa comes from dusk on the first main day
    caps: true,
    actor: { name: "Santa", select: '[data-sf-actor="santa"]' },
    flyby: { name: "sleigh", select: '[data-sf-actor="sleigh"]' },
  },
  internals: {
    UPPER, UPPER_B, PASS, SANTA, SNOW_ON, SHADES, overlay, SANTA_RIDER, SLEIGH_GIFTS, ART, sprites, santaPass,
    XM_PAL, KID_UP, kid, KIDS, drummer, STEAUA, STEAUA_WET, STAR_FOOT, STAR_AT, GOAT_HEAD, GOAT_OPEN, CAPRA, CAPRA_SNOW, BEAR, BEAR_SNOW,
    XM_TREE, WRAP_COLOURS, REWARDS, REWARD_KINDS, GIFTS, plan, santaNight, dressFor, slot, spacing, CAROLLERS, DANCERS,
  },
});
} // end of the show's own code
}

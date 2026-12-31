// Skyfolk 0.3.6, show file "craciun-ro": built from src/seasons/craciun-ro.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "craciun-ro";
export const helpers = ["props","sleigh","spots","tree"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, TREE_INSET, blank, bob, breath, bringerPass, cardPass, cardSpots, castPass, cell, defineSeason, dots, evening, firstBox, flyby, follow, fr, frameHtml, giftArt, giftsUnder, grid, lazyArt, line, out, propLive, puff, px, rise, route, seasonFor, sleighPass, smallHours, stamp, sweat, tint, treeDress, treeOn, upperCards, wrapsOn } = K;
{ // the show's own code
// craciun-ro: Crăciun, 21–27 Dec: 21–23 Dec the getting ready (a fir is carried home, covrigi and cozonaci are baked); 24 Dec children go carolling and get covrigi, apples and nuts while the fir tree goes up and is dressed; in the night Moș Crăciun passes with his sleigh and leaves presents, found on the morning of the 25th; from that afternoon to the 27th children go round with the Steaua; looks follow the weather; snow caps in snow
//
// The story, by part (plan() decides, the unit tests pin it down):
//   lead 21–23 Dec, the show's own getting ready. 21: two children carry a cut
//     fir home over the cards. 22: the fir lies tied up on a card, a child
//     with a tray lays covrigi on the cards to cool. 23: a tray of cozonaci,
//     and a box of baubles for the tree.
//   day 0, 24 Dec, the eve: colindători, two in the small hours and at dawn,
//     then three. They walk the card tops, stop on cards to sing (notes
//     rise) and each card they sang at gets a reward on its top (a covrig, an
//     apple, nuts). The fir stands on its card and is dressed as the day goes
//     on: bare → lights (morning) → baubles (afternoon) → the star on top
//     (dusk), a sparkle at each step. In the evening Moș Crăciun passes over
//     the cards, his sleigh crosses the sky, and presents lie under the tree.
//   day 1, 25 Dec: he still passes in the small hours; at dawn and in the
//     morning two children find the presents and open them; from the
//     afternoon the Steaua goes round (a star on a pole, with the small
//     picture that is placed in its round middle: only a gold frame round a
//     dot of blue, too small to read, never a scene), its children in paper
//     crowns: the star-bearer and a singer.
//   day 2, 26 Dec: the Steaua with a singer and a drummer.
//   day 3, 27 Dec, Saint Stephen: four children, one ringing a bell: the
//     show's own little Ștefan, whose name day it is; the others sing to him.
//     On the star's days a card they sang at gets a cozonac.
// Weather (LOOKS + own touches): umbrellas in rain, the Steaua wrapped in a
// clear plastic cover; snow on hats and the tree, footprints in the caps;
// shorter songs in storms; one slip on ice when freezing and dry (Moș
// Crăciun's, or the last of a troupe's, never the star-bearer's, on a long
// enough card top); breath clouds in the cold; at night and in fog the star,
// the tree lights and the walkers glow.
//
// From the helper families: Santa's walk and the sleigh (sleigh: bringerPass
// without stops, sleighPass dropping the tree family's gift boxes), the fir,
// the presents at its foot and the wrappings (tree: treeOn, treeDress,
// giftsUnder, wrapsOn). The troupes walk together through castPass (the same
// rules as cardPass).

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
  x: "#8a5a34", // a teddy bear's fur
  q: "#d9b183", // its snout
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
// The star's children: a crown of coloured paper round the hat.
const KID_CROWN = { 0: "..y..y..y...", 1: "..yryuyey...", 2: "..yyyyyyyR.." };
const KID_CROWN_SNOW = { 0: "..n..n..n..." };
const KL = {
  a: ["..LLL..LLL..", ".LL.....LL..", ".BB.....BBB."],
  b: ["...LLLLL....", "..LL...LL...", "..BB...BBB.."],
  pass: ["...LLLLL....", "....LLL.....", "....LLL.....", "....BBBB...."],
  stand: ["...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
  jump: ["..LLL.LLL...", "..BB...BB...", W12],
  slip: [".LL.....LL..", "LL.......LL.", "BB........BB"],
};
// Frames: walk 1–4, jump, slip, stand, sing (mouth open).
// still = holding something in front (no arm swing); crown = a paper crown.
function kid(o = {}) {
  const hat = o.crown ? { ...KID_CROWN, ...(o.snow ? KID_CROWN_SNOW : {}) } : o.snow ? KID_SNOW : {};
  const up = (rows) => fr(fr(KID_UP, hat), rows || {});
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
const COATS = {
  lad: { H: "k", R: "a", Z: "d", C: "f", T: "r", L: "a", B: "k" }, // căciulă and cojoc, red sash
  red: { H: "r", R: "n", Z: "y", C: "e", T: "a", L: "u", B: "k" }, // red knitted hat, green coat
  blue: { H: "u", R: "y", Z: "n", C: "p", T: "y", L: "a", B: "b" }, // blue hat, plum coat
  drum: { H: "a", R: "f", Z: "r", C: "u", T: "c", L: "k", B: "b" }, // the drummer: blue coat
};
// Who walks: the coat, what the hands do (still: full; free: room for an
// umbrella), the crown of the star's days, the actor's name.
const KIDS = {
  lad: { coat: "lad", free: true, name: "caroller" }, kid1: { coat: "red", free: true, name: "caroller" }, kid2: { coat: "blue", free: true, name: "caroller" },
  baker: { coat: "red", still: true, name: "baker" }, helper: { coat: "blue", still: true, name: "helper" },
  star: { coat: "lad", still: true, crown: true, name: "steaua" }, singer: { coat: "red", free: true, crown: true, name: "singer" },
  drum: { coat: "drum", free: true, crown: true, name: "drum" }, bell: { coat: "blue", still: true, crown: true, name: "stefan" },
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

// What is carried in the front hand or on both arms.
const TRAY = ["..lll..lll...", "..l.l..l.l...", "..lll..lll...", ".ggggggggggg.", "..aaaaaaaaa.."];
const LOAVES = [".............", "..lbll.lbll..", ".lbllblbllbl.", ".ggggggggggg.", "..aaaaaaaaa.."];
const BAUBLES = [".rr.yy.uu.", ".rn.yn.un.", "bbbbbbbbbb", "bllllllllb", "bllllllllb", "bbbbbbbbbb"];
const HANDBELL = ["..b..", "..b..", ".yyy.", ".yyy.", "yyyyy", "..k.."];
const TEDDY = [".x...x.", ".xxxxx.", ".xkxkx.", ".xxqxx.", "xxxxxxx", "x.xqx.x", "..xxx..", ".xx.xx."];
const BALL = [".rrr.", "rrnrr", "yyyyy", "uuuuu", ".uuu."];
// The cut fir, its branches tied for the way home, 26 × 6: the tip at the
// back, the trunk in front. FIR_PAIR: carried by two, one actor, 30 × 15.
const FIR_TIED = [
  "......e.eere..e.eere......",
  "..e.eejeeereejeeeereje.e..",
  "eeeejeeejereeejeeejereebbb",
  "eejeeejeeereejeeejeereebbb",
  "..eejeeejereeejeejerjeee..",
  "....j..e.jr.e..j..ere.....",
];
const FIR_AT = [2, 7];
function firPair(snow) {
  const back = tint(kid({ still: true, snow }), COATS.blue), front = tint(kid({ still: true, snow }), COATS.lad);
  return back.slice(0, 6).map((f, i) => {
    const bob = i === 1 || i === 3 ? 0 : 1;
    let g = stamp(blank(30, 15), f, 0, 0);
    g = stamp(g, front[i], 17, 0);
    g = stamp(g, FIR_TIED, FIR_AT[0], FIR_AT[1] + bob - 1);
    return dots(g, [[8, FIR_AT[1] + bob + 2, "s"], [9, FIR_AT[1] + bob + 2, "s"], [25, FIR_AT[1] + bob + 2, "s"], [26, FIR_AT[1] + bob + 2, "s"]]); // the hands that hold it
  });
}
const FIR_SNOW = dots(FIR_TIED, [[8, 0, "n"], [9, 0, "n"], [12, 0, "n"], [16, 0, "n"], [17, 0, "n"], [4, 1, "n"], [5, 1, "n"], [21, 1, "n"]]);

// The fir (the tree family's), dressed a step a day: bare → lights →
// baubles → the star on top; lights chasing through four colours.
const XM_TREE = { topper: "star", lightColours: ["y", "r", "v", "i"], baubles: ["d", "u", "d", "u", "c", "c"] };

// What the cards get, 9 × 7: a covrig (pretzel ring), an apple, nuts (the
// carollers' rewards), a cozonac (the sweet braided bread of the feast).
const REWARDS = [
  ["..lllll..", ".lnlbnll.", "ll.....ll", "lb.....bl", "ll.....ll", ".llnlnll.", "..lbbbl.."],
  [".....e...", "....ae...", "..rrarr..", ".rrnrrrr.", ".rrrrrrr.", ".rrrrrrd.", "..rrrdd.."],
  [".........", "...lbl...", "..lbabl..", ".lblblbl.", "lbalblabl", "lblb.blbl", ".bb...bb."],
  [".........", "..llbll..", ".lbllblb.", "lbllbllbl", "bllbllblb", "blllllllb", ".bbbbbbb."],
];
const REWARD_KINDS = ["covrig", "apple", "nuts", "cozonac"];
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
  ...Object.fromEntries(Object.entries(KIDS).flatMap(([k, K]) => [false, true].map((snow) => [
    k + (snow ? "Snow" : ""), XM(tint((k === "drum" ? drummer : kid)({ still: K.still, crown: K.crown, snow }), COATS[K.coat])),
  ]))),
  firPair: XM(firPair(false)), firPairSnow: XM(firPair(true)), firTied: XM([FIR_TIED]), firTiedSnow: XM([FIR_SNOW]),
  tray: XM([TRAY]), loaves: XM([LOAVES]), baubles: XM([BAUBLES]), handbell: XM([HANDBELL]), teddy: XM([TEDDY]), ball: XM([BALL]),
  steaua: XM([STEAUA]), steauaWet: XM([STEAUA_WET]),
  rewards: XM(REWARDS), gifts: XM([GIFTS]),
  note1: XM([NOTE1]), note2: XM([NOTE2]),
};
const sprites = lazyArt(ART);

// ---- the plan: which show on which day (pure; the unit tests check it)
//   show: fir | baking (lead), carols | santa | presents | star | stefan (the
//   days; stefan: the star again, sung to the name-day child)
//   tree: how far it is dressed (null: no tree yet); fir: it lies tied up
//   rewards: cards that already have something at the window's start; kinds:
//   what the cards get; gifts: the presents under the tree (now, or "left"
//   once he has passed); wraps: the papers of the opened ones
// Moș Crăciun's night: the evening of the 24th and the small hours of the
// 25th, by the sun. The small hours of the 24th are the night before.
const eveDay = (b) => b.part === "day" && !b.dayIndex; // 24 Dec
const santaNight = (ctx) => ctx.part === "day" && ctx.phase === "night" && (ctx.dayIndex === 1 ? smallHours(ctx) : !ctx.dayIndex && evening(ctx));
// The eve by the time of day (cell: small hours, dawn … evening): the tree's
// step and the cards that have thanked the carollers.
const EVE_TREE = [0, 0, 1, 2, 3, 3], EVE_CARDS = [0, 0, 0, 1, 2, 3];
const STARS = [["star", "singer"], ["star", "singer", "drum"], ["star", "singer", "bell", "drum"]]; // 25, 26, 27 Dec
const TREATS = [0, 1, 2], COZONAC = [3];
function plan(ctx) {
  if (ctx.part !== "day") {
    const i = Math.max(0, Math.min(2, ctx.dayIndex || 0));
    if (!i) return { show: "fir", tree: null, fir: false, rewards: 0 };
    return { show: "baking", tree: null, fir: true, rewards: i === 1 ? 0 : 2, earlier: [0], kinds: i === 1 ? [0] : COZONAC, team: i === 1 ? ["baker"] : ["baker", "helper"], load: i === 1 ? "tray" : "loaves", stops: 2 };
  }
  if (eveDay(ctx)) {
    const at = cell(ctx), base = { tree: EVE_TREE[at], rewards: EVE_CARDS[at], kinds: TREATS };
    if (santaNight(ctx)) return { show: "santa", ...base, done: true, gifts: "left" };
    return { show: "carols", ...base, team: at < 2 ? ["lad", "kid1"] : ["lad", "kid1", "kid2"], stops: 2 };
  }
  const i = Math.min(3, ctx.dayIndex), feast = { tree: 3, done: true, rewards: i - 1, kinds: COZONAC };
  if (santaNight(ctx)) return { show: "santa", ...feast, gifts: "now" };
  if (i === 1 && (ctx.phase === "dawn" || ctx.phase === "morning")) return { show: "presents", ...feast, gifts: "now", team: ["kid1", "kid2"], stops: 1 };
  return { show: i === 3 ? "stefan" : "star", ...feast, wraps: i < 3, team: STARS[i - 1], stops: 2 };
}
// The look of one troupe member: its sprite key and accessories.
function dressFor(who, look) {
  const wet = look.acc === "umbrella";
  return {
    key: look.acc === "snow" ? `${who}Snow` : who,
    umbrella: wet && !!KIDS[who].free,
    star: who === "star" ? (wet ? "steauaWet" : "steaua") : null,
  };
}

// ---- Moș Crăciun (the night of 24 to 25 Dec)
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
async function santaShow(run, ctx, p, scene) {
  const S = sprites(), look = LOOKS.of(ctx);
  run.pass = (run.pass || 0) + 1;
  let d = run.pass % 2 ? 1 : -1;
  if (await run.settle(1500)) d = await santaPass(run, S, look, d);
  if (p.gifts === "left" && !run.dead) giftsFor(run, await scene); // he has been: the presents lie under the tree
  if (await run.sleep(2000 + Math.random() * 2000)) await sleighPass(run, { look, dir: d, rider: SANTA_RIDER, gifts: SLEIGH_GIFTS.map((g) => giftArt(...g)) });
}

// ---- decorations: the tree, what the cards get, the presents and the wrappings
// While the window plays the calendar's beat, each decoration leaves as soon
// as the date moves out of its own days (midnight, a preview date), not only
// when the sequence in progress ends; a forced beat keeps them. chapter(beat):
// the same value on every day it stays.
function keeper(run, chapter) {
  const now = () => { const b = seasonFor(run.owner); return b && b.id === "craciun-ro" ? b : null; };
  const b0 = now(), real = !!b0 && b0.part === run.pick.part && b0.dayIndex === run.pick.dayIndex;
  return () => { if (!real) return true; const b = now(); return !!b && chapter(b) === chapter(b0); };
}
const DAYS = {
  tree: (b) => b.part, // the whole feast
  cards: (b) => (b.part === "lead" ? "lead" : eveDay(b) ? "eve" : "star"),
  presents: (b) => b.part === "day" && b.dayIndex < 2, // the eve's night and Christmas Day
  wraps: (b) => b.part === "day" && b.dayIndex < 3,
};
// The tree of this window (the tree family's, on one wide card's top-right
// corner; made once per window), from stage; data.stage is how far it is
// dressed. Its lights twinkle; at dusk, at night and in fog they glow.
function treeFor(run, stage) {
  const t = treeOn(run, { ...XM_TREE, id: "xmas-tree", stage, keep: keeper(run, DAYS.tree) });
  if (t) run.xmTree = t;
  return t;
}
// The fir brought home, tied up, on the card where the tree will stand.
function firFor(run) {
  if (propLive(run.xmFir)) return;
  const S = sprites(), up = upperCards(DECOR.forDecor(run.owner), 100, 0.8), c = up[Math.min(up.length - 1, 1)];
  if (c) run.xmFir = cardSpots(run, "fir", [{ el: c.el, frac: 0.92, frame: 0 }], { h: S.firTied.h, sink: 2, sprite: (box) => (box.ctx && box.ctx.family === "snow" ? S.firTiedSnow : S.firTied) });
}
// What stands in the way on the tree's card: { el, w } or null.
function treeSpot(run) {
  const t = propLive(run.xmTree), f = propLive(run.xmFir);
  return t ? { el: t.data.el, w: t.w } : f ? { el: f.data.spots[0].el, w: sprites().firTied.w } : null;
}

// What the cards have got (rewards, the baking set out to cool): data.spots = [{ el (the
// card), frac (along its width), kind }]. Redrawn with the cards.
function rewardsFor(run) {
  if (propLive(run.xmRewards)) return run.xmRewards;
  const S = sprites();
  return (run.xmRewards = run.decorate({
    id: "colinde-rewards", keep: keeper(run, DAYS.cards), zone: "top", h: S.rewards.h, inset: 6, sink: 2,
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
  const t = treeSpot(run);
  if (t && t.el === c.el) f = Math.min(f, 1 - (TREE_INSET + t.w + 14) / c.width);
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
// What earlier days or hours gave (n cards), at the window's start and when
// a new day's cards begin.
function earlierRewards(run, p) {
  const d = p.rewards ? rewardsFor(run) : null;
  if (!d || d.dead || d.data.spots.length) return;
  const t = treeSpot(run), cards = upperCards(DECOR.forDecor(run.owner), 100, 0.8), kinds = p.earlier || p.kinds;
  const onTree = (c) => !!t && t.el === c.el;
  const pickFrom = cards.filter((c) => !onTree(c)).concat(cards.filter(onTree));
  pickFrom.slice(0, p.rewards).forEach((c, i) => d.data.spots.push({ el: c.el, frac: rewardFrac(run, c, c.left + c.width * (0.2 + 0.15 * i)), kind: kinds[i % kinds.length] }));
  DECOR.redraw(d);
}
// The unopened presents at the tree's foot (the tree family's giftsUnder:
// beside it on its card, or on a card of their own); they need the tree.
function giftsFor(run, t) {
  if (!t || t.dead || run.xmOpened) return null;
  if (!propLive(run.xmGifts)) run.xmGifts = giftsUnder(run, t, [sprites().gifts]);
  return run.xmGifts;
}
// The wrappings on the tree's card and one more (without a tree they still
// lie on the cards).
const wrapsFor = (run, t) => wrapsOn(run, { tree: t || undefined, colours: WRAP_COLOURS, keep: keeper(run, DAYS.wraps) });
// Decorations of the window, made on its first sequence (and this hour's
// step of the tree added once, with a sparkle, a moment later). → the tree
async function setTheScene(run, p) {
  if (p.fir) firFor(run);
  if (p.tree == null) { earlierRewards(run, p); return null; }
  const t = treeFor(run, p.tree > 0 && !propLive(run.xmTree) && !p.done ? p.tree - 1 : p.tree);
  earlierRewards(run, p);
  if (p.gifts === "now") giftsFor(run, t);
  if (p.wraps) { if (propLive(run.xmGifts)) giftsUnder(run, t, []); wrapsFor(run, t); }
  if (t && t.data.stage < p.tree && (await run.sleep(1600))) treeDress(run, t, p.tree);
  return t;
}

// ---- the troupe: several characters on the card tops together (castPass;
// they stand in frame 6 between steps)
const PAD = 22, GAP = 26;
const TROUPE = { pad: PAD + GAP, speed: 62, stand: 6, jumpMax: 1300 };
// How far behind the leader each member walks: side by side, a little overlap (gap: room for what they hold).
const spacing = (widths, gap = -4) => widths.reduce((o, w, k) => (k ? [...o, o[k - 1] + (widths[k - 1] + w) / 2 + gap] : [0]), []);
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
  const n = team.length, first = legs[0], offs = spacing(team.map((a) => a.w), o.gap);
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
      const own = o.stopX ? o.stopX(g, d, offs[n - 1]) : null, xs = own != null ? slot(g, own, 0, d) : lead + (g.x1 - lead) * (0.45 + Math.random() * 0.2);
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

// ---- the children
const MOUTH = [8, 5]; // a child's mouth (art px of a still frame)
// The star's wear position on the child: its pole's foot in the front hand.
const STAR_AT = [(10 - STAR_FOOT[0]) * 2, (8 - STAR_FOOT[1]) * 2 + 2];
// What the hands hold: the picture's top-left on the child (px).
const HOLD = { tray: [12, 10], loaves: [12, 10], baubles: [14, 10], handbell: [18, 16], teddy: [18, 9], ball: [18, 14] };
const hold = (run, el, what) => run.wear(el, sprites()[what], HOLD[what][0], HOLD[what][1], what);
// o.load: what they hold, by member; o.lamp: a warm glow at night and in fog;
// o.indoor: by the tree, no umbrella.
function child(run, C, S, who, look, o = {}) {
  const dr = dressFor(who, look), load = (o.load || {})[who];
  return C.actor(S[dr.key], KIDS[who].name, {
    who,
    speed: 58, cycle: 520,
    dress: (el, a) => {
      if (dr.star) {
        a.star = run.wear(el, S[dr.star], STAR_AT[0], STAR_AT[1], "steaua");
        a.star.style.transformOrigin = `${(STAR_FOOT[0] + 1.5) * 2}px ${(STAR_FOOT[1] + 1) * 2}px`;
        if (look.glow) a.starGlow = run.glow(el.fl, 74, STAR_AT[0] + 15, STAR_AT[1] + 15);
      }
      if (load) a.load = hold(run, el, load);
      if (o.lamp && look.glow) run.glow(el.fl, 64, 14, 18);
      LOOKS.dress(run, el, look, dr.umbrella && !o.indoor ? { umbrella: [4, -16] } : {}); // sweat in a heatwave
    },
  });
}
// The song at a card: mouths open, notes rise, the star sways and twinkles;
// breath clouds in the cold. Shorter in a storm.
async function sing(run, C, team, look, ctx, ms) {
  const named = team.find((a) => a.who === "bell"); // little Ștefan: the others sing to him, he rings and hops
  const cold = ctx.band === "freezing" || ctx.band === "cold";
  team.forEach((a, k) => C.pose(a, { from: 6, n: 2, ms: a.who === "drum" ? 360 : 560 + k * 40 }, named && a !== named ? Math.sign(named.x - a.x) || a.d : a.d));
  if (named) {
    run.fx(named.load, [0, -24, 20, -14, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 700, iterations: Math.ceil(ms / 700), easing: "ease-in-out" });
    run.fx(named.el.fr, HOP, { duration: 480, delay: 300, iterations: Math.max(1, Math.floor(ms / 700)), easing: "ease-out" });
  }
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
const HOP = [{ transform: "translateY(0)" }, { transform: "translateY(-8px)", offset: 0.45 }, { transform: "translateY(0)" }];
const hopAll = (run, team) => team.forEach((a) => run.fx(a.el.fr, HOP, { duration: 380, delay: 200 + Math.random() * 200, easing: "ease-out" }));
// The legs where a troupe stops: up to n, cards without a reward first.
function stopLegs(run, legs, n) {
  const have = new Set(run.xmRewards && !run.xmRewards.dead ? run.xmRewards.data.spots.map((s) => s.el) : []);
  const all = legs.map((g, i) => i), fresh = all.filter((i) => !have.has(legs[i].c.el));
  return (fresh.length ? fresh : all).sort(() => Math.random() - 0.5).slice(0, Math.min(n, legs.length)).sort((a, b) => a - b);
}
const hasReward = (run, g) => !!run.xmRewards && !run.xmRewards.dead && run.xmRewards.data.spots.some((s) => s.el === g.c.el);
const nextSide = (run) => (run.xmSide = -(run.xmSide || -1));
// One sequence of the carollers (the eve) or of the Steaua: they come over
// the cards, sing at one or two and the cards get their rewards.
async function carols(run, ctx, p) {
  const S = sprites(), look = LOOKS.of(ctx), side = nextSide(run), songMs = look.hurry ? 1700 : 3400;
  await castPass(run, { ...TROUPE, side }, async (C, legs) => {
    const team = p.team.map((who, k) => child(run, C, S, who, look, { load: { bell: "handbell" }, lamp: p.show === "carols" && !k }));
    if (!legs) return troupeStroll(run, C, team, side);
    const long = legs.map((g, i) => (Math.abs(g.x1 - g.x0) >= 120 ? i : -1)).filter((i) => i >= 0);
    const slip = look.slip && long.length ? long[Math.floor(Math.random() * long.length)] : -1;
    return troupeRoute(run, C, team, legs, {
      side, stopAt: stopLegs(run, legs, p.stops), slip,
      stop: async (g, x, d) => {
        if (!(await sing(run, C, team, look, ctx, songMs))) return false;
        if (!hasReward(run, g)) giveReward(run, g.c, x + d * 20, p.kinds[Math.floor(Math.random() * p.kinds.length)]);
        hopAll(run, team);
        return C.wait(700);
      },
    });
  });
}

// ---- the getting ready (lead)
// 21 Dec: two children carry the cut fir home over the cards.
async function firHome(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx);
  await cardPass(run, {
    sprite: look.acc === "snow" ? S.firPairSnow : S.firPair, name: "fir-bringers", side: nextSide(run), look, speed: 54, cycle: 560,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: [36, -16], glow: 84 }),
  });
}
// 22 and 23 Dec: a child with a tray sets something warm from the oven down
// on the cards to cool; on the 23rd another carries the box of baubles.
async function baking(run, ctx, p) {
  const S = sprites(), look = LOOKS.of(ctx), side = nextSide(run);
  await castPass(run, { ...TROUPE, side }, async (C, legs) => {
    const team = p.team.map((who, k) => child(run, C, S, who, look, { load: { baker: p.load, helper: "baubles" }, lamp: !k }));
    if (!legs) return troupeStroll(run, C, team, side);
    return troupeRoute(run, C, team, legs, {
      side, stopAt: stopLegs(run, legs, p.stops), slip: -1, gap: 12,
      stop: async (g, x, d) => {
        run.fx(team[0].load, [{ transform: "translateY(0)" }, { transform: "translateY(8px)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 900, easing: "ease-in-out" });
        if (!(await C.wait(400))) return false;
        if (!hasReward(run, g)) giveReward(run, g.c, x + d * 24, p.kinds[0]);
        for (let i = 0; i < 3; i++) { breath(run, x + d * 24, g.y - 16); if (!(await C.wait(450))) return false; } // it steams
        return true;
      },
    });
  });
}

// ---- Christmas morning
// Two children come to the presents under the tree and open them: papers fly,
// and they walk on with a teddy bear and a ball. Later in the window they
// come by again with their toys.
const TOYS = { kid1: "teddy", kid2: "ball" };
async function presents(run, ctx, p) {
  const S = sprites(), look = LOOKS.of(ctx), side = nextSide(run), t = propLive(run.xmTree), pile = run.xmOpened ? null : propLive(run.xmGifts), box = pile && firstBox(pile);
  const cards = DECOR.forPass(run.owner), there = box && cards.some((c) => c.el === box.card.el) ? box.card.el : null;
  const legs = route(cards, TROUPE.pad, innerWidth, innerHeight, side, Math.random, there ? (c) => c.el === there : undefined);
  const open = !run.xmOpened, carry = { kid1: "baker", kid2: "helper" }; // the same children, their hands full
  await castPass(run, { ...TROUPE, side, legs }, async (C, legs) => {
    const team = p.team.map((who, k) => child(run, C, S, open ? who : carry[who], look, { load: open ? {} : { baker: TOYS.kid1, helper: TOYS.kid2 }, lamp: !k, indoor: true }));
    const unwrap = () => {
      if (!open) return;
      run.xmOpened = true;
      if (t && pile) giftsUnder(run, t, []);
      wrapsFor(run, t);
      if (box) for (const [i, colour] of ["#d63a33", "#f2c443", "#2d5ea8", "#3f9a4a"].entries()) puff(run, box.x + box.w / 2, box.y + 4, { n: 5, spread: 40 + 6 * i, colour, ms: 700 });
      team.forEach((a) => { if (C.halted) return; C.swap(a, S[dressFor(carry[a.who], look).key]); a.load = hold(run, a.el, TOYS[a.who]); });
    };
    if (!legs) return troupeStroll(run, C, team, side);
    const i = there ? legs.findIndex((g) => g.c.el === there) : -1, at = i >= 0 ? i : 0;
    return troupeRoute(run, C, team, legs, {
      side, stopAt: [at], slip: -1, gap: 8,
      stopX: (g, d, last) => (i >= 0 && open ? box.x - 18 - (d < 0 ? last : 0) : null), // beside the pile, all of them
      stop: async () => {
        team.forEach((a) => C.pose(a, 6, i >= 0 && open ? 1 : a.d));
        hopAll(run, team);
        if (!(await C.wait(700))) return false;
        unwrap();
        team.forEach((a) => C.pose(a, { from: 6, n: 2, ms: 600 }));
        hopAll(run, team);
        return C.wait(1500);
      },
    });
  });
}

// ---- one sequence
async function christmas(run, ctx) {
  const p = plan(ctx);
  const settled = await run.settle(1500);
  if (p.show === "santa") return santaShow(run, ctx, p, settled ? setTheScene(run, p) : null); // the sleigh flies while somebody scrolls, too
  if (!settled) return;
  await setTheScene(run, p);
  if (p.show === "fir") await firHome(run, ctx);
  else if (p.show === "baking") await baking(run, ctx, p);
  else if (p.show === "presents") await presents(run, ctx, p);
  else await carols(run, ctx, p);
  await run.sleep(1200);
}

defineSeason({
  id: "craciun-ro",
  name: "Crăciun",
  since: "0.1.0",
  version: 3,
  cultures: ["romania"],
  date: DATE.fixed(12, 24, 12, 27), // the eve and the three days of Christmas
  region: "nationwide",
  parts: { lead: { days: 3 }, after: { days: 0 } },
  snowCaps: true,
  play: christmas,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "night", rising: false }, // the evening of the first main day is Moș Crăciun's
    caps: true,
    actor: { name: "Santa", select: '[data-sf-actor="santa"]' },
    flyby: { name: "sleigh", select: '[data-sf-actor="sleigh"]' },
  },
  internals: {
    UPPER, UPPER_B, PASS, SANTA, SNOW_ON, SHADES, overlay, SANTA_RIDER, SLEIGH_GIFTS, ART, sprites, santaPass,
    XM_PAL, KID_UP, KID_CROWN, kid, KIDS, drummer, STEAUA, STEAUA_WET, STAR_FOOT, STAR_AT, FIR_TIED, HOLD, TOYS,
    XM_TREE, WRAP_COLOURS, REWARDS, REWARD_KINDS, GIFTS, plan, santaNight, santaShow, dressFor, slot, spacing, STARS,
  },
});
} // end of the show's own code
}

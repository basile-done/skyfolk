// Skyfolk 0.3.5, show file "rusalii-ro": built from src/seasons/rusalii-ro.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "rusalii-ro";
export const helpers = ["wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, PAL, SEASONS, breath, breather, castPass, defineSeason, dots, follow, fr, frameHtml, glowOver, imgHtml, keepChoice, lazyArt, line, orthodoxEaster, out, puff, px, rise, route, rule, settleIn, shown, snowTop, sway, sweat, windOf } = K;
{ // the show's own code
// rusalii-ro: Rusalii (Orthodox Pentecost, Easter +49, Sunday and Monday) with the Călușari (lead-up Fri–Sat: green walnut and lime branches on the cards, the dancers arrive one at a time to stretch and practise the leap, the flag, a pole with a kerchief at the tip, is planted; the days: the troupe dances the Căluș along the card tops behind the flag, stick taps, bells and the high leap passing down the line like a wave, a fiddler keeps time, on Monday the masked Mut tags along; afterglow Tue–Wed: the branches wilt, the dancers walk home, the flag bearer leaves last with the pole, one dancer rests on a card fanning himself with his hat)
//
// A small story over six days (the folk custom only: no clergy, no church,
// no doves, no flames):
//   lead  (Fri–Sat)   green walnut and lime branches appear on the corners of
//                     the top cards (2 on Friday, 4 on Saturday). Friday: one
//                     dancer drops onto the cards, stretches, walks and
//                     practises a single high leap. Saturday: the flag (a
//                     tall pole with a red kerchief tied at the tip) is planted
//                     on a card, and two or three dancers arrive one after
//                     another to stretch and practise.
//   day   (Sun–Mon)   branches on up to six cards; a fiddler on a card plays
//                     (notes rise in time with the steps). The troupe (four
//                     dancers, five on wide screens) follows the flag bearer
//                     along the card tops in step: stick taps all together
//                     (a little star where the stick hits), bells at the
//                     ankles (sparkles), and the high Căluș leap on every leg,
//                     one dancer after the other like a wave, and from card to
//                     card. All of them have a head of garlic and a sprig of
//                     wormwood at the belt. On Monday the masked Mut
//                     tags along at the end, out of step, hopping when the
//                     others leap and sitting down hard once.
//   after (Tue–Wed)   the branches wilt (fewer and browner on Wednesday).
//                     Tuesday: the flag still stands; two tired dancers walk
//                     home, then the flag bearer pulls up the pole and leaves
//                     last. Wednesday: one dancer sits on a card fanning
//                     himself with his hat while another strolls home.
// Weather: wind streams the hat ribbons, the kerchief on the flag and the branches;
// rain soaks them (the ribbons darken and hang, the kerchief clings to the pole)
// and the dancers keep dancing with splashes at every landing; heat makes the
// dance bouts shorter and the dancers mop their brows (sweat drops); a storm
// hurries them and now and then they all duck; fog: the bells sparkle before
// the dancers come out of the mist; dusk and night: lanterns on the flag
// pole and a warm glow around everyone; snow: snow on the hats, caps on the
// cards.

// ---- art
const RU_PAL = {
  ...PAL,
  x: "#6f8f5a", // wormwood, grey-green
  W: "#f4e9c8", V: "#a97bb5", // a garlic head, its violet streak
  E: "#7ccc52", // a young leaf, light green
  f: "#a3a03a", F: "#c8bd5a", // wilting leaves
  h: "#a87a3a", H: "#d2a85c", // dry leaves
  M: "#b4452f", // the Mut's mask
  L: "#fff2b0", // lantern light
};

// The dancers are drawn from the front (like the hora of 1 Decembrie), 14
// columns, padded to 16 below. Rows 0–7 the head: a black felt hat with a
// band of beads and long ribbons hanging beside the face (or streaming in the
// wind, or dark and limp in the rain), a moustache; rows 8–14 the white shirt
// with the two red sashes crossed over the chest, a red belt with a head of
// garlic and a sprig of wormwood tucked in it, an embroidered hem; rows 15–18 white trousers, bells at the ankles, opinci. The stick is
// in the right hand (column 13).
const HEADS = {
  hang: [".....kkkk.....", "....kyreyk....", "...kkkkkkkk...", "...rssssssu...", "...rskssksy...", "...ussbbsse...", "...y.ssss.r...", "...e..ss..u..."],
  stream: [".....kkkk.....", "....kyreyk....", "rryekkkkkkk...", "uey.ssssss....", "..r.skssks....", "....ssbbss....", ".....ssss.....", "......ss......"],
  wet: [".....kkkk.....", "....kdadak....", "..kkkkkkkkkk..", "..k.ssssss.k..", "..d.skssks.u..", "..a.ssbbss.d..", "..d..ssss..a..", "..u...ss...d.."],
};
const BODY = {
  down: ["..nrnnnnnnrn..", ".n.nrnnnnrn.n.", ".n.nnrnnrnn.n.", ".n.nnnrrnnn.s.", ".s.nnrnnrnn...", "...rrrrrrrr...", "..nnrnnrnnnn.."],
  up: ["..nrnnnnnnrn..", "...nrnnnnrn...", "...nnrnnrnn...", "...nnnrrnnn...", "...nnrnnrnn...", "...rrrrrrrr...", "..nnrnnrnnnn.."],
  // the bearer: the right hand holds the pole, the left arm swings
  pole: ["..nrnnnnnnrn..", ".n.nrnnnnrn.n.", ".n.nnrnnrnn.s.", ".n.nnnrrnnn...", ".s.nnrnnrnn...", "...rrrrrrrr...", "..nnrnnrnnnn.."],
  poleUp: ["..nrnnnnnnrn..", "...nrnnnnrn.n.", "...nnrnnrnn.s.", "...nnnrrnnn...", "...nnrnnrnn...", "...rrrrrrrr...", "..nnrnnrnnnn.."],
};
const LEGS = {
  stand: ["....ww..ww....", "....ww..ww....", "....yy..yy....", "...aaa..aaa..."],
  kneeR: ["....ww..ww....", "....ww..yy....", "....yy.aaa....", "...aaa........"],
  kneeL: ["....ww..ww....", "....yy..ww....", "...aaa..yy....", "........aaa..."],
  click: ["...ww....ww...", "..ww......ww..", "...yy....yy...", ".....aaaa....."], // the leap: knees out, heels together
  bent: ["...ww....ww...", "...ww....ww...", "...yy....yy...", "..aaa....aaa.."],
  crouch: ["..wwwwwwwwww..", "..yy......yy..", ".aaa......aaa."],
};
const B14 = ".".repeat(14), B16 = ".".repeat(16);
const pad16 = (rows) => rows.map((r) => `.${r}.`);
// put ch at (x, y) of a frame (rows of strings), only over clear pixels unless force
function put(rows, pts, ch, force) {
  const g = rows.map((r) => r.split(""));
  for (const [x, y] of pts) if (g[y] && g[y][x] !== undefined && (force || g[y][x] === ".")) g[y][x] = ch;
  return g.map((r) => r.join(""));
}
const col = (x, y0, y1) => Array.from({ length: y1 - y0 + 1 }, (_, i) => [x, y0 + i]);
// arms raised beside the hat (hands at row 3)
const armsUp = (head, left = true, right = true) => put(put(head, [...(left ? col(1, 4, 7) : []), ...(right ? col(12, 4, 7) : [])], "n", true), [...(left ? [[1, 3]] : []), ...(right ? [[12, 3]] : [])], "s", true);
// what hangs at the belt (its row y): a head of garlic at the hip, edged so
// that it reads on the white, and a sprig of wormwood; x moves both
const atBelt = (rows, y, x = 0) => dots(rows, [[3, 0, "l"], [2, 1, "W"], [3, 1, "a"], [1, 2, "W"], [2, 2, "V"], [3, 2, "W"], [4, 2, "a"], [1, 3, "W"], [2, 3, "W"], [3, 3, "W"], [4, 3, "a"],
  [9, 0, "x"], [8, 1, "x"], [9, 1, "x"], [10, 1, "x"], [8, 2, "x"], [10, 2, "x"]], x, y);
const ground = (f) => [B16, ...f], hop = (f) => [...f, B16];

// One dancer's frames for a ribbon style (hang | stream | wet):
//   0–3 the dance step (stand, right knee up with a hop, stand, left knee up
//   with a hop), 4 the leap, 5 the stick tap, 6 a stretch, 7 mopping the
//   brow, 8 ducking, 9–12 a plain walk (no hop) for the way home.
function calusar(rib) {
  const H = HEADS[rib];
  const stick = (f, y0, y1) => put(f, col(13, y0, y1), "b");
  const body = (head, b, legs, s = [5, 16]) => stick(atBelt([...head, ...BODY[b], ...LEGS[legs]], 13), ...s);
  const stand = body(H, "down", "stand");
  const f = {
    stand, kneeR: body(H, "down", "kneeR"), kneeL: body(H, "down", "kneeL"),
    leap: body(armsUp(H), "up", "click", [0, 9]),
    tap: stick(atBelt([...H, ...fr(BODY.down, { 3: ".n.nnnrrnnn.n.", 4: ".s.nnrnnrnn.s." }), ...LEGS.bent], 13), 9, 18),
    stretch: body(armsUp(H), "up", "stand", [0, 9]),
    // the sleeve wiped across the brow, the hand at its middle, two drops of sweat
    mop: body(put(put(put(put(H, col(2, 4, 7), "n", true), [[2, 3], [3, 3], [4, 3]], "n", true), [[5, 3], [6, 3]], "s", true), [[11, 4], [12, 6]], "g"), "down", "stand"),
  };
  f.mop = fr(f.mop, { 9: "...nrnnnnrn.n.", 10: "...nnrnnrnn.n.", 11: "...nnnrrnnn.s.", 12: "...nnrnnrnn..." });
  const duckHead = put(put(H, [[3, 1], [10, 1]], "s", true), [[2, 2], [11, 2]], "n", true);
  const duck = atBelt([...Array(5).fill(B14), ...duckHead, BODY.up[0], BODY.up[1], BODY.up[2], BODY.up[5], ...LEGS.crouch], 16);
  const p = (r) => pad16(r);
  return [
    ground(p(f.stand)), hop(p(f.kneeR)), ground(p(f.stand)), hop(p(f.kneeL)),
    hop(p(f.leap)), ground(p(f.tap)), ground(p(f.stretch)), ground(p(f.mop)), p(duck),
    ground(p(f.stand)), ground(p(f.kneeR)), ground(p(f.stand)), ground(p(f.kneeL)),
  ];
}
// Which frames make each pose, per kind of character: [first, n] is a cycle.
const POSES = {
  calusar: { walk: [0, 4], stroll: [9, 4], jump: 4, leap: 4, tap: 5, stretch: 6, mop: 7, duck: 8 },
  bearer: { walk: [0, 4], stroll: [5, 4], jump: 4, leap: 4, duck: 9 },
  mut: { walk: [0, 4], stroll: [0, 4], jump: 4, leap: 4, tumble: 5, duck: 6 },
};

// The flag (steagul): a tall pole with a red kerchief knotted at its tip,
// nothing else on it. 16 columns, the pole in column 14. Kerchief styles: two
// flutter frames, two streaming in the wind, one wet and limp.
const POLE_ROW = "..............b.", KNOT = ".............rrr";
const CLOTH = {
  a: ["..........rrrdr.", ".......rrrrrrdb.", "......rnrrrnrrb.", "......rrrrrrrrb.", "......rrnrrrnrb.", ".......rrrrrr.b.", "........rrr...b."],
  b: ["..........rrrdr.", "........rrrrrdb.", ".......rnrrrnrb.", "......rrrrrrrrb.", ".......rrnrrrrb.", "........rrrrnrb.", ".........rrr..b."],
  sa: ["......rrrrrrrdr.", "..rrrrrnrrrnrdb.", "rrrnrrrrrrrrr.b.", ".rrrrrnrrr....b.", "...rrr........b."],
  sb: [".......rrrrrrdr.", "rrr.rrrrnrrrrdb.", ".rrrrnrrrrrnr.b.", "..rrrrrrrr....b.", "....rr........b."],
  wet: ["............rdr.", "...........rrdb.", "...........rrdb.", "...........nrdb.", "...........rrdb.", "...........rndb.", "............rdb.", "............r.b."],
};
const FLAG_TOP_H = 14;
const flagTop = (c) => { const top = [POLE_ROW, KNOT, ...CLOTH[c]]; return [...top, ...Array(FLAG_TOP_H - top.length).fill(POLE_ROW)]; };
// The bearer: a dancer holding the pole, the flag above his head. Frames:
// 0–3 the dance step (the kerchief flutters with it), 4 a leap (left arm up),
// 5–8 the plain walk, 9 ducking.
function bearer(rib) {
  const H = HEADS[rib], cl = rib === "stream" ? ["sa", "sb"] : rib === "wet" ? ["wet", "wet"] : ["a", "b"];
  const man = (b, legs, head = H) => pad16(put(atBelt([...head, ...BODY[b], ...LEGS[legs]], 13), col(13, 0, 16), "b"));
  // the duck: down on his heels, the left hand on his hat, the pole upright in
  // the right hand
  const low = put(put(H, [[3, 1]], "s", true), [[2, 2]], "n", true);
  const crouched = put(put(put(atBelt([...Array(4).fill(B14), ...low, BODY.up[0], BODY.up[1], BODY.up[2], BODY.up[5], ...LEGS.crouch], 15), col(13, 0, 18), "b"), [[11, 13]], "n", true), [[12, 13]], "s", true);
  const full = (cloth, b, legs, up, head) => { const f = [...flagTop(cloth), ...man(b, legs, head)]; return up ? hop(f) : ground(f); };
  return [
    full(cl[0], "pole", "stand"), full(cl[1], "pole", "kneeR", true), full(cl[0], "pole", "stand"), full(cl[1], "pole", "kneeL", true),
    full(cl[0], "poleUp", "click", true, armsUp(H, true, false)),
    full(cl[0], "pole", "stand"), full(cl[1], "pole", "kneeR"), full(cl[0], "pole", "stand"), full(cl[1], "pole", "kneeL"),
    ground([...flagTop(cl[0]), ...pad16(crouched)]),
  ];
}
// The planted flag (a decoration): the same top on a pole in a little mound.
// Frames: a, b (flutter), sa, sb (wind), wet.
const PLANTED = ["a", "b", "sa", "sb", "wet"].map((c) => [...flagTop(c), ...Array(16).fill(POLE_ROW), ".............aaa", "............aaaa"]);
const FLAG_FRAMES = { still: [0, 2], wind: [2, 2], wet: [4, 1] };

// The Mut: a tall red cap with a bell, a red mask, a white wool beard, a
// long pale coat with a red belt, a short stick. Frames: 0–3 his (out of
// step) dance, 4 a flailing hop, 5 sitting down hard, 6 ducking.
const MUT_TOP = ["......y.......", "......r.......", ".....rrr......", ".....rdr......", "....rrrrr.....", "...kkkkkkk....", "...MMMMMMM....", "...MnMMMnM....", "...MMMlMMM....", "...nMlllMn....", "..lnnnnnnnl..."];
const MUT_BODY = [".l.lnnnnnl.l..", ".l.llblbll.l..", ".s.rrrrrrr.s..", "...lllllll...."];
const MUT_LEGS = {
  stand: ["....ww.ww.....", "....ww.ww.....", "....yy.yy.....", "...aaa.aaa...."],
  kneeR: ["....ww.ww.....", "....ww.yy.....", "....yy.aaa....", "...aaa........"],
  kneeL: ["....ww.ww.....", "....yy.ww.....", "...aaa.yy.....", ".......aaa...."],
  split: ["...ww...ww....", "..ww.....ww...", ".yy.......yy..", "aa.........aa."],
};
function mut() {
  const stick = (f) => put(f, col(12, 10, 16), "b");
  const m = (legs, body = MUT_BODY, top = MUT_TOP) => pad16(stick([...top, ...body, ...MUT_LEGS[legs]]));
  const flail = put(put(MUT_TOP, [[1, 9], [11, 9]], "s", true), [[1, 10], [11, 10]], "l", true);
  const flailBody = MUT_BODY.map((r) => `...${r.slice(3, 11)}...`);
  const sit = pad16([...Array(3).fill(B14), ...MUT_TOP, MUT_BODY[0], MUT_BODY[2], "aaww.....wwaa.", ".yy.......yy..", "...lllllll...."]);
  const duck = pad16([...Array(3).fill(B14), ...put(MUT_TOP, [[4, 4], [9, 4]], "s", true), MUT_BODY[1], MUT_BODY[3], "...wwwwwww....", "..yy.....yy...", ".aaa.....aaa.."]);
  return [ground(m("stand")), hop(m("kneeR")), ground(m("stand")), hop(m("kneeL")), hop(pad16([...flail, ...flailBody, ...MUT_LEGS.split])), ground(sit), ground(duck)];
}

// The fiddler (lăutar): black hat and waistcoat, the fiddle under his chin,
// the bow pushed in (0) and drawn out (1).
const FIDDLER_TOP = ["......kkkk......", ".....kkkkkk.....", "....kkkkkkkk....", ".....ssssss.....", ".....skssks.....", "..l..ssbbss.....", ".lbl..ssss......"];
const FIDDLER_LOW = ["..ll..knnnkn....", "......knnnk.s...", "......rrrrr.....", "......knnnk.....", "......kkkkk.....", "......kk.kk.....", "......kk.kk.....", "......kk.kk.....", ".....aaa.aaa...."];
const FIDDLER = [
  [...FIDDLER_TOP, "lbbbl.kknkk.....", "sbbaaaaaaaas....", ".lbbl.knnnkn....", ...FIDDLER_LOW],
  [...FIDDLER_TOP, "lbbbl.kknkkn....", "sbbbl.aaaaaaaas.", ".lbbl.knnnk.....", ...FIDDLER_LOW],
];
// A dancer resting on the edge of a card (the seat is row 12; the legs hang
// over the card's face), fanning himself with his hat: hat up, hat down.
const RESTER_LOW = ["....rrrrrrrr....", "....wwwwwwww....", ".....ww..ww.....", ".....yy..yy.....", "....aaa..aaa...."];
const RESTER = [
  ["............kk..", "......aaaa.kyrk.", ".....aaaaaakkkk.", ".....ssssss..s..", ".....skssks..n..", ".....ssbbss.n...", "......ssss.n....", "....nrnnnnrn....", "...n.nrnnrn.....", "...n.nnrrnn.....", "...s.nrnnrn.....", ...RESTER_LOW],
  ["................", "......aaaa......", ".....aaaaaa.....", ".....ssssss.....", ".....skssks.kk..", ".....ssbbsskyrk.", "......ssss.kkkk.", "....nrnnnnrns...", "...n.nrnnrnn....", "...n.nnrrnn.....", "...s.nrnnrn.....", ...RESTER_LOW],
].map((f) => atBelt(f, 11, 1));
const RESTER_SEAT = 12; // the row he sits on

// A sprig of walnut or lime leaves for a card corner (twig at the bottom
// left): fresh, wilting, dry.
const LEAVES = [
  ["........ee..", ".......eEee.", ".ee....bEe..", "eEEeeeb.....", ".ee..beeee..", "....b.eEEee.", "...b...eee..", "..bb........"],
  ["............", "........ff..", ".......bFff.", ".ff...b..f..", "fFFffb.ffff.", ".ff.b..fFFf.", "...b....fff.", "..bb........"],
  ["............", "............", ".......b.h..", "......b.hHh.", ".hh..b...h..", "hHhhb.......", "...b...hh...", "..bb...Hh..."],
];
const NOTE = [".xx.", ".x.x", ".x..", ".x..", "xx..", "xx.."];
const STAR = ["..y..", ".yny.", "ynnny", ".yny.", "..y.."];
const LANTERN = [".k.", "kkk", "yLy", "yLy", "kkk"];


const CAL = { hang: calusar("hang"), stream: calusar("stream"), wet: calusar("wet") };
const BEAR = { hang: bearer("hang"), stream: bearer("stream"), wet: bearer("wet") };
const MUT = mut();
const ART = {
  calusar: { frames: CAL.hang, pal: RU_PAL }, calusarWind: { frames: CAL.stream, pal: RU_PAL }, calusarWet: { frames: CAL.wet, pal: RU_PAL },
  calusarSnow: { frames: snowTop(CAL.hang, { maxRow: 2, thick: 2, rel: true, skip: "b" }), ring: false, pal: RU_PAL },
  bearer: { frames: BEAR.hang, pal: RU_PAL }, bearerWind: { frames: BEAR.stream, pal: RU_PAL }, bearerWet: { frames: BEAR.wet, pal: RU_PAL },
  mut: { frames: MUT, pal: RU_PAL }, mutSnow: { frames: snowTop(MUT, { maxRow: 4, thick: 2, rel: true, skip: "b" }), ring: false, pal: RU_PAL },
  flag: { frames: PLANTED, pal: RU_PAL },
  fiddler: { frames: FIDDLER, pal: RU_PAL },
  rester: { frames: RESTER, pal: RU_PAL },
  leaves0: { frames: [LEAVES[0]], pal: RU_PAL }, leaves1: { frames: [LEAVES[1]], pal: RU_PAL }, leaves2: { frames: [LEAVES[2]], pal: RU_PAL },
  noteY: { frames: [NOTE.map((r) => r.replace(/x/g, "y"))], pal: RU_PAL }, noteW: { frames: [NOTE.map((r) => r.replace(/x/g, "n"))], pal: RU_PAL },
  star: { frames: [STAR], pal: RU_PAL },
  lantern: { frames: [LANTERN], pal: RU_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// Wind for ribbons, cloth and leaves: the toolkit's windOf (0 wet and limp,
// 1 a breeze, 2 windy, 3 a storm). The ribbon (and cloth) style: streaming
// in wind, wet in rain, else hanging.
const ribbons = (ctx) => { const w = windOf(ctx); return w >= 2 ? "stream" : w === 0 ? "wet" : "hang"; };
const lanterns = (ctx) => ctx.phase === "night" || ctx.phase === "dusk";
// The branches per beat: how many cards, how wilted (0 fresh, 1 wilting, 2 dry).
function leafPlan(ctx) {
  if (ctx.part === "lead") return { n: ctx.dayIndex >= 1 ? 4 : 2, stage: 0 };
  if (ctx.part === "day") return { n: 6, stage: 0 };
  return ctx.dayIndex >= 1 ? { n: 3, stage: 2 } : { n: 4, stage: 1 };
}
// Is the flag planted on a card at the start of this beat? (Saturday and
// Tuesday; on the days the bearer carries it.)
const flagPlanted = (ctx) => (ctx.part === "lead" && ctx.dayIndex >= 1) || (ctx.part === "after" && ctx.dayIndex === 0);
// Who walks the cards in this sequence, and how. step: the sequence number in
// the window (0, 1, …); wide: a wide screen. → {
//   members: kinds in order (the first leads), gap (ms between them),
//   speed (px/s), cycle (ms per step cycle), walk ("walk" | "stroll"),
//   leaps: "all" | leg indexes, lift (× the jump between cards), stretch (ms),
//   taps, ducks (how many), mop (ms), legs (max legs), takesFlag }
const MOP_MS = 1500; // the mop of the brow in the heat, held long enough to be seen
// all mop at the same spot, so the next one comes only when it is free again
const mopRoom = (plan) => (plan.mop ? { ...plan, gap: Math.max(plan.gap, plan.mop + 800) } : plan);
function troupePlan(ctx, step = 0, wide = false) {
  const hot = ctx.band === "hot", storm = ctx.family === "storm", k = storm ? 1.4 : 1;
  const base = { gap: 700, speed: 46 * k, cycle: 560 / k, walk: "walk", leaps: [], lift: 1, stretch: 0, taps: false, ducks: storm ? 2 : 0, mop: hot ? MOP_MS : 0, legs: hot ? 2 : 4, takesFlag: false };
  if (ctx.part === "lead") {
    const n = ctx.dayIndex >= 1 ? 2 + (step % 2) : 1;
    return mopRoom({ ...base, members: Array(n).fill("calusar"), gap: 1700, speed: 40 * k, stretch: storm ? 0 : 1100, leaps: [1], lift: 1.1 });
  }
  if (ctx.part === "day") {
    const members = ["bearer", ...Array(wide ? 5 : 4).fill("calusar"), ...(ctx.dayIndex >= 1 ? ["mut"] : [])];
    return mopRoom({ ...base, members, leaps: "all", lift: 1.3, taps: true });
  }
  const tired = { ...base, speed: 32 * k, cycle: 720 / k, walk: "stroll", lift: 0.6, ducks: storm ? 1 : 0, mop: hot ? MOP_MS : 0 };
  if (ctx.dayIndex >= 1) return { ...tired, members: ["calusar"] };
  if (step === 1) return { ...tired, members: ["bearer"], speed: 30 * k, takesFlag: true };
  return mopRoom({ ...tired, members: step === 0 || step % 2 === 0 ? ["calusar", "calusar"] : ["calusar"], gap: 1100 });
}
// The path of a pass for one character, from route() legs (card tops):
// drop in, (stretch), walk each leg (a high leap in place on the chosen legs),
// jump to the next card, jump off. Times in ms from the start; points are the
// feet. clumsy (the Mut): every leap is a small hop, and the first one ends
// sitting on the ground. → { pts: [{ t, x, y, easing }], segs: [{ pose, t0,
// t1, dir }], lands: [{ t, x, y, c }], T }
function buildPath(legs, o) {
  const pts = [], segs = [], lands = [];
  let t = 0, x = legs[0].x0, y = legs[0].y, d = o.side || 1, sat = false;
  const P = (easing) => pts.push({ t, x, y, easing: easing || "linear" });
  const hold = (pose, ms) => { segs.push({ pose, t0: t, t1: t + ms, dir: d }); t += ms; P(); };
  const arc = (x1, y1, lift, ms, pose, c) => {
    const x0 = x, y0 = y, t0 = t;
    segs.push({ pose, t0, t1: t0 + ms, dir: Math.sign(x1 - x0) || d });
    for (let i = 1; i <= 8; i++) {
      const u = i / 8;
      t = t0 + ms * u;
      x = x0 + (x1 - x0) * u;
      y = y0 + (y1 - y0) * u - lift * 4 * u * (1 - u);
      P();
    }
    y = y1;
    if (c !== undefined) lands.push({ t, x, y, c });
  };
  const walkTo = (x1) => {
    const ms = (Math.abs(x1 - x) / o.speed) * 1000;
    if (ms < 1) return;
    segs.push({ pose: "walk", t0: t, t1: t + ms, dir: d });
    t += ms;
    x = x1;
    P();
  };
  // drop in from the top of the screen (the keep-clear safety net starts it
  // under the weather strip, fading in on the way down)
  y = -8;
  P("cubic-bezier(.5,0,1,1)");
  const drop = Math.min(1000, 450 + legs[0].y * 0.6);
  segs.push({ pose: "jump", t0: 0, t1: drop, dir: d });
  t = drop;
  y = legs[0].y;
  P();
  lands.push({ t, x, y, c: legs[0].c });
  if (o.stretch) hold("stretch", o.stretch);
  const leapOn = (i) => o.leaps === "all" || (Array.isArray(o.leaps) && (o.leaps.includes(i) || (i === legs.length - 1 && o.leaps.some((k) => k >= legs.length))));
  legs.forEach((g, i) => {
    d = Math.sign(g.x1 - g.x0) || d;
    if (leapOn(i) && Math.abs(g.x1 - x) >= 36) {
      walkTo(x + (g.x1 - x) * 0.4);
      const fwd = d * Math.min(18, Math.abs(g.x1 - x) * 0.5);
      if (o.clumsy) {
        if (!sat) { sat = true; arc(x + fwd, y, 8, 380, "leap", g.c); hold("tumble", 380); }
        else { arc(x + fwd / 2, y, 8, 380, "leap", g.c); arc(x + fwd / 2, y, 8, 380, "leap", g.c); }
      } else arc(x + fwd, y, o.leapLift || 40, 760, "leap", g.c);
    }
    walkTo(g.x1);
    if (o.mop && i === legs.length - 1) hold("mop", o.mop);
    if (i < legs.length - 1) {
      const n = legs[i + 1], dist = Math.hypot(n.x0 - x, n.y - y);
      arc(n.x0, n.y, (30 + Math.abs(n.x0 - x) * 0.15) * (o.lift || 1), Math.min(1400, 420 + dist * 0.7), "jump", n.c);
    }
  });
  // off the screen
  const xe = d > 0 ? o.vw + 40 : -40;
  arc(xe, y + 100, 90 * Math.min(1, o.lift || 1), Math.min(1400, 420 + Math.abs(xe - x) * 0.7), "jump");
  return { pts, segs, lands, T: t };
}
// The segment a character is in at time t of its own path.
const segAt = (segs, t) => segs.find((s) => t >= s.t0 && t < s.t1) || null;
// The route of a pass: clear of the cards that hold the fiddler, the planted
// flag or the resting dancer (held: their elements), and far enough from the
// card ends (pad) that nobody lands or stands in the leaves at the corners.
// Where the cards do not allow both, the leaves give way first; where there is
// no other route at all, the held cards are used too.
const END_PAD = 24;
function troupeLegs(cards, held, pad, vw, vh, side, rnd = Math.random) {
  for (const set of [cards.filter((c) => !held.has(c.el)), cards]) {
    for (const p of [pad, END_PAD]) {
      const legs = route(p > END_PAD ? set.filter((c) => c.width >= 2 * p + 40) : set, p, vw, vh, side, rnd);
      if (legs) return legs;
    }
  }
  return null;
}
// ---- ducking in a storm (pure). The troupe stops where it is and crouches;
// whoever is in the air does so as soon as he lands.
const ON_CARD = ["walk", "stretch", "mop", "tumble"], DUCK_MS = 650, DUCK_WAIT = 1400;
// When local time t of a path next has its character on a card: t itself, or
// the landing; null when he is not to come down again.
function footing(path, t) {
  const s = path.segs.find((g) => t < g.t1 && ON_CARD.includes(g.pose));
  return s ? Math.max(t, s.t0) : null;
}
function spotAt(path, t) {
  const j = Math.max(1, path.pts.findIndex((p) => p.t >= t)), a = path.pts[j - 1], b = path.pts[j];
  const u = b.t > a.t ? (t - a.t) / (b.t - a.t) : 0;
  return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u };
}
// The best moment in [from, to] to duck, for a crew of { path, delay }: never
// one where somebody would crouch inside another; of those, the one with the
// most members on a card, then the most walking, then the shortest wait for
// those in the air. → { t, D } (D: how long each stops, so that all are down
// together for DUCK_MS), or null.
function duckMoment(crew, from, to) {
  let best = null;
  for (let t = from; t <= to; t += 50) {
    const down = [];
    let walking = 0, ok = true;
    for (const m of crew) {
      const local = t - m.delay;
      if (local < 0) continue; // not here yet
      const at = footing(m.path, local);
      if (at === null) continue; // on his way out
      const wait = at - local;
      if (wait > DUCK_WAIT) { ok = false; break; }
      if (!wait) walking++;
      down.push({ wait, ...spotAt(m.path, at) });
    }
    if (!ok || !down.length) continue;
    const waits = down.map((d) => d.wait), spread = Math.max(...waits) - Math.min(...waits);
    if (down.some((a, i) => down.some((b, k) => k > i && Math.abs(a.y - b.y) < 8 && Math.abs(a.x - b.x) < 28))) continue;
    const score = down.length * 1e7 + walking * 1e6 - spread;
    if (!best || score > best.score) best = { score, t, D: DUCK_MS + spread };
  }
  return best && { t: best.t, D: best.D };
}
// path with a stop of D ms in the pose "duck" at its time at (on a card):
// everything after comes D later.
function duckPath(path, at, D) {
  const j = path.pts.findIndex((p) => p.t > at), here = { t: at, ...spotAt(path, at) }, ease = path.pts[j - 1].easing;
  const late = (p) => ({ ...p, t: p.t + D });
  const pts = [...path.pts.slice(0, j), { ...here, easing: "linear" }, { ...here, t: at + D, easing: ease }, ...path.pts.slice(j).map(late)];
  const segs = [];
  for (const s of path.segs) {
    if (s.t1 <= at) segs.push(s);
    else if (s.t0 > at) segs.push({ ...s, t0: s.t0 + D, t1: s.t1 + D });
    else {
      if (at - s.t0 > 1) segs.push({ ...s, t1: at });
      segs.push({ pose: "duck", t0: at, t1: at + D, dir: s.dir });
      if (s.t1 - at > 1) segs.push({ ...s, t0: at + D, t1: s.t1 + D });
    }
  }
  return { pts, segs, lands: path.lands.map((l) => (l.t > at ? late(l) : l)), T: path.T + D };
}
// The ducks of a pass (n of them, apart from each other): each member's path
// and delay changed in place, everyone by the same D, so the line keeps its
// spacing.
function duckAll(crew, n) {
  let from = 2000;
  for (let k = 0; k < n; k++) {
    const end = Math.max(...crew.map((m) => m.delay + m.path.T)) - 1500;
    const to = from + Math.max(0, end - from) / (n - k);
    // a short route may only have room for the next one sooner after the last
    const d = duckMoment(crew, from, to) || duckMoment(crew, from, end) || (k && duckMoment(crew, from - 1000, end));
    if (!d) return;
    for (const m of crew) {
      const local = d.t - m.delay;
      if (local < 0) { m.delay += d.D; continue; }
      const at = footing(m.path, local);
      if (at !== null) m.path = duckPath(m.path, at, d.D);
    }
    from = d.t + d.D + 1200;
  }
}
// When the sticks are tapped: the moment in [from, to] at which the most
// dancers are walking with the time for a tap still ahead of them (the walks
// are short between the leaves of a narrow card), or null.
function tapMoment(crew, from, to) {
  let best = null, most = 0;
  for (let t = from; t <= to; t += 50) {
    const n = crew.filter((m) => { const s = m.kind === "calusar" && segAt(m.path.segs, t - m.delay); return s && s.pose === "walk" && s.t1 - (t - m.delay) >= 300; }).length;
    if (n > most) { most = n; best = t; }
  }
  return best;
}
// The poses whose bells jingle (sparkles at the ankles): stepping, the leap,
// and the stretch on landing (in fog the bells show before the dancer does).
const BELL_POSES = ["walk", "leap", "stretch"];

// ---- small helpers
// A sprite strip in its own clipped window (appended to el), showing frames
// [a, a + n) in a loop (or frame a alone).
function stripIn(el, sp, a, n, ms) {
  el.insertAdjacentHTML("beforeend", frameHtml(sp, a));
  const win = el.lastElementChild, img = win.querySelector("img");
  if (n > 1) img.animate([{ transform: `translateX(${-a * sp.w}px)` }, { transform: `translateX(${-(a + n) * sp.w}px)` }], { duration: ms, easing: `steps(${n})`, iterations: Infinity, delay: -Math.random() * ms });
  return win;
}
// A little picture rising and fading from x, y (in parent): notes, stars.
function floatUp(run, parent, sp, x, y, o = {}) {
  const n = document.createElement("img");
  n.alt = "";
  n.src = sp.url;
  n.width = sp.w;
  n.height = sp.h;
  n.style.cssText = "position:absolute;left:0;top:0;image-rendering:pixelated";
  parent.appendChild(n);
  const dx = o.dx != null ? o.dx : (Math.random() - 0.3) * 22, dy = o.dy != null ? o.dy : -36, at = `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - sp.h / 2)}px)`;
  run.fx(n, [{ transform: `${at} scale(.6)`, opacity: 0 }, { transform: `${at} translate(${dx * 0.3}px,${dy * 0.3}px) scale(1)`, opacity: 1, offset: 0.25 }, { transform: `${at} translate(${dx}px,${dy}px) rotate(10deg)`, opacity: 0 }],
    { duration: o.ms || 1600, easing: "ease-out", fill: "forwards" }).finished.then(() => n.remove(), () => n.remove());
}

// ---- decorations
function leavesDecor(run, S, plan) {
  const sp = S[`leaves${plan.stage}`];
  return run.decorate({
    id: "leaves", zone: "top", inset: 0, sink: 4, h: sp.h,
    data: { plan, cards: new Set() },
    pick: (cards, d) => keepChoice(cards.filter((c) => c.width >= 2 * sp.w + 40), d.data.cards, d.data.plan.n),
    draw: (box) => {
      const wind = windOf(box.ctx), st = box.data.plan.stage;
      box.el.innerHTML = "";
      for (const side of [0, 1]) {
        if (st === 2 && (box.i + side) % 2) continue; // dry: some sprigs are gone
        const wrap = document.createElement("div");
        wrap.style.cssText = `position:absolute;left:${side ? box.w - sp.w : 0}px;top:0;width:${sp.w}px;height:${sp.h}px;transform:${side ? "scaleX(-1)" : "none"}`;
        wrap.innerHTML = imgHtml(sp, 0, 0, { style: "transform-origin:12% 92%" });
        box.el.appendChild(wrap);
        sway(wrap.firstChild, wind);
      }
    },
    grow: (box) => box.el.animate([{ transform: "scale(.2)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 700, delay: box.i * 160, easing: "ease-out", fill: "backwards" }),
  });
}

// One thing standing on one card (the flag, the fiddler, the rester).
// extra.room: px kept in the box over the picture, for the visible part of
// a lantern's glow (glowRoom), so it stays in the box and, where the box is
// lowered onto a stand-in card on one row of cards, under the keep-clear
// line; draw places things from the picture's top, moved down by it.
function standOn(run, id, sp, at, sink, avoid, draw, extra = {}) {
  const { room = 0, ...rest } = extra;
  return run.decorate({
    id, zone: "centre-top", at, w: sp.w, h: sp.h + room, inset: 10, sink,
    data: { cards: new Set() },
    pick: (cards, d) => keepChoice(cards, d.data.cards, 1, (c) => c.width >= sp.w + 80 && !avoid().has(c.el)),
    draw: (box) => {
      draw(box);
      if (room) for (const c of box.el.children) c.style.top = `${(parseFloat(c.style.top) || 0) + room}px`;
    },
    grow: (box) => settleIn(run, box),
    ...rest,
  });
}
// How far a glow of size px centred y px down a picture reaches over it,
// pulse included (glowOver), in whole px.
const glowRoom = (size, y) => Math.max(0, Math.ceil(glowOver(size, y)));
const FLAG_GLOW = { size: 90, x: 26, y: 34 }, FIDDLER_GLOW = 80;

function flagDecor(run, S, avoid) {
  const sp = S.flag;
  return standOn(run, "flag", sp, 0.55, 4, avoid, (box) => {
    const ctx = box.ctx || {}, w = windOf(ctx), [a, n] = w === 0 ? FLAG_FRAMES.wet : w >= 2 ? FLAG_FRAMES.wind : FLAG_FRAMES.still;
    stripIn(box.el, sp, a, n, [0, 1100, 420, 300][w]);
    if (lanterns(ctx)) {
      const L = S.lantern, g = document.createElement("div");
      g.className = "glow";
      const G = FLAG_GLOW;
      g.style.cssText = `width:${G.size}px;height:${G.size}px;left:${G.x - G.size / 2}px;top:${G.y - G.size / 2}px`;
      box.el.insertBefore(g, box.el.firstChild);
      box.el.insertAdjacentHTML("beforeend", imgHtml(L, 26 - L.w / 2, 30));
    }
  }, {
    room: glowRoom(FLAG_GLOW.size, FLAG_GLOW.y),
    // pulled up by the bearer: it rises and fades (run.fx: no higher than the
    // keep-clear line, on a box lowered onto a stand-in card)
    leave: (g) => run.fx(g, [{ transform: "none", opacity: 1 }, { transform: "translateY(-30px)", opacity: 0 }], { duration: 700, easing: "ease-in", fill: "forwards" }).finished,
  });
}

function fiddlerDecor(run, S, avoid, cycle) {
  const sp = S.fiddler;
  const d = standOn(run, "fiddler", sp, 0.3, 2, avoid, (box) => {
    stripIn(box.el, sp, 0, 2, cycle);
    if (lanterns(box.ctx || {})) {
      const g = document.createElement("div");
      g.className = "glow";
      g.style.cssText = `width:${FIDDLER_GLOW}px;height:${FIDDLER_GLOW}px;left:${sp.w / 2 - FIDDLER_GLOW / 2}px;top:${sp.h / 2 - FIDDLER_GLOW / 2}px`;
      box.el.insertBefore(g, box.el.firstChild);
    }
  }, { room: glowRoom(FIDDLER_GLOW, sp.h / 2) });
  // notes rise in time with the dance
  let k = 0;
  const tick = () => {
    if (d.dead || d.leaving || run.dead) return;
    if (DECOR.state === "shown") for (const box of d.boxes.values()) floatUp(run, d.g, k++ % 2 ? S.noteW : S.noteY, box.x + 6 + Math.random() * 6, box.y + box.h - sp.h + 6);
    run.later(cycle * 2, tick);
  };
  run.later(600, tick);
  return d;
}

function resterDecor(run, S, avoid, hot) {
  const sp = S.rester, sink = sp.h - (RESTER_SEAT + 1) * 2; // he sits on the card's top edge
  const d = standOn(run, "rester", sp, 0.62, sink, avoid, (box) => { stripIn(box.el, sp, 0, 2, hot ? 460 : 760); });
  if (hot) {
    const tick = () => {
      if (d.dead || d.leaving || run.dead) return;
      if (DECOR.state === "shown") for (const box of d.boxes.values()) puff(run, box.x + sp.w / 2 - 4, box.y + 10, { parent: d.g, n: 1, spread: 8, colour: "#9ad0ff", ms: 700 });
      run.later(900, tick);
    };
    tick();
  }
  return d;
}

// ---- the troupe on the cards
// data-sf-actor of each kind (the self-test looks for the dancers)
const ACTORS = { calusar: { name: "calusar" }, bearer: { name: "flag-bearer" }, mut: { name: "mut" } };
// Several characters follow one path along the card tops, each a little
// later than the one before (so a leap passes down the line like a wave),
// their steps in time with each other. A card pass on castPass: a scroll,
// resize or dialog (run.halt) ends it at once with a hop-out; without two
// usable cards they stroll along the bottom edge of the screen instead.
async function troupe(run, S, ctx, plan, side, held) {
  const vw = innerWidth, vh = innerHeight, rib = ribbons(ctx), snow = ctx.family === "snow", night = ctx.phase === "night", fog = ctx.family === "fog", wet = windOf(ctx) === 0;
  const SPR = { calusar: S[rib === "stream" ? "calusarWind" : rib === "wet" ? "calusarWet" : "calusar"], bearer: S[rib === "stream" ? "bearerWind" : rib === "wet" ? "bearerWet" : "bearer"], mut: S.mut };
  const epoch = performance.now();
  let members = [];
  const pose = (m, p, dir) => {
    m.loops.forEach((a) => a.cancel());
    m.loops = [];
    if (dir) m.el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    const map = POSES[m.kind], f = map[p] != null ? map[p] : map.walk, w = m.sp.w;
    m.pose = p;
    m.strips.forEach((img) => {
      if (Array.isArray(f)) {
        const a = run.fx(img, [{ transform: `translateX(${-f[0] * w}px)` }, { transform: `translateX(${-(f[0] + f[1]) * w}px)` }], { duration: m.cycle, easing: `steps(${f[1]})`, iterations: Infinity });
        a.currentTime = (performance.now() - epoch + m.phase) % m.cycle; // everyone in step
        m.loops.push(a);
      } else img.style.transform = `translateX(${-f * w}px)`;
    });
  };
  const at = (m, x, y) => `translate(${Math.round(x - m.sp.w / 2)}px,${Math.round(y - m.sp.h + 2)}px)`;
  let live = true;
  const later = (ms, fn) => run.later(Math.max(0, ms), () => { if (live && !run.halted && !run.dead) fn(); });
  // a sprig sits at each card end: half a dancer past it
  const legs0 = troupeLegs(DECOR.forPass(run.owner), held, S.leaves0.w + S.calusar.w / 2, vw, vh, side);
  const legs = legs0 && legs0.slice(0, Math.max(2, plan.legs));
  const anims = [];
  // a halt: everyone hops out at once in the jump pose (those still to come stay hidden)
  const halt = () => { live = false; for (const m of members) pose(m, "jump", 0); };
  try {
    await castPass(run, { side, legs, halt }, async (C) => {
      members = plan.members.map((kind, i) => {
        const sp = SPR[kind];
        const { el } = C.actor(sp, ACTORS[kind].name, {
          dress: (el) => {
            // hidden until its animation shows it (on the card tops the drop-in's
            // fill sets the opacity from the start), so a hop-out never starts from
            // 1 even if commitStyles fails; the bottom-edge stroll clears it
            el.style.opacity = "0";
            if (snow && kind === "calusar") run.wear(el, S.calusarSnow, null, null, "snow");
            if (snow && kind === "mut") run.wear(el, S.mutSnow, null, null, "snow");
            if (kind === "bearer" && lanterns(ctx)) { run.wear(el, S.lantern, 26 - S.lantern.w / 2, 24, "lantern"); run.glow(el, 90, 26, 32); }
            if (night) run.glow(el, 64, sp.w / 2, sp.h - 24);
            if (ctx.band === "freezing") follow(run, el, breather(run, [5, 12], { every: 1500 }), 150); // white shirts in a frost: breath
          },
        });
        return { kind, sp, el, i, delay: i * plan.gap, strips: el.querySelectorAll("img.st"), loops: [], seg: null, cycle: kind === "mut" ? plan.cycle * 0.8 : plan.cycle, phase: kind === "mut" ? plan.cycle * 0.4 : 0 };
      });
      let total;
      if (legs) {
        const o = { side, vw, speed: plan.speed, leaps: plan.leaps, lift: plan.lift, stretch: plan.stretch, mop: plan.mop };
        const main = buildPath(legs, o), clumsy = buildPath(legs, { ...o, clumsy: true });
        for (const m of members) m.path = m.kind === "mut" ? clumsy : main;
        duckAll(members, plan.ducks); // storm (nothing of our own flashes: the card's sky draws it)
        total = 0;
        for (const m of members) {
          const path = m.path;
          total = Math.max(total, m.delay + path.T);
          const kf = path.pts.map((p) => ({ transform: at(m, p.x, p.y), offset: Math.min(1, p.t / path.T), easing: p.easing }));
          m.el.style.transform = kf[0].transform;
          const move = run.fx(m.el, kf, { duration: path.T, delay: m.delay, fill: "both" });
          anims.push(move);
          // the keep-clear net fades a drop-in in, but not on a route that
          // ends low on the screen: he must not stay hidden then
          if (!move.effect.getKeyframes().some((k) => "opacity" in k)) anims.push(run.fx(m.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: m.delay, fill: "both" }));
          if (fog) { // unseen through the drop-in, then the bells alone for a moment, then he comes out of the mist
            const hide = m.delay + path.lands[0].t + 1200;
            run.fx(m.el.sq, [{ opacity: 0 }, { opacity: 0, offset: hide / (hide + 3000) }, { opacity: 1 }], { duration: hide + 3000, fill: "both" });
          }
          pose(m, "jump", side);
          for (const s of path.segs) later(m.delay + s.t0, () => {
            m.seg = s;
            pose(m, s.pose === "walk" ? plan.walk : s.pose, s.dir);
            if (s.pose === "mop") { // drops flicked off the brow, on both sides of the hat
              const r = m.el.getBoundingClientRect();
              for (const dx of [-11, 11]) sweat(run, r.left + m.sp.w / 2 + dx, r.top + 12, { n: 3 });
            }
          });
          for (const l of path.lands) later(m.delay + l.t, () => land(m, l));
        }
        // stick taps, all together (each where he is), while walking
        if (plan.taps) for (let from = 2000; from < total - 600; from += 2300) {
          const tt = tapMoment(members, from, Math.min(from + 1500, total - 600));
          if (tt === null) continue;
          later(tt, () => { for (const m of members) if (m.kind === "calusar") briefly(m, tt - m.delay, "tap", 280, true); });
          later(tt + 380, () => { for (const m of members) if (m.kind === "mut") briefly(m, tt + 380 - m.delay, "leap", 260); }); // late, and a hop
        }
        bells(members, () => live);
      } else {
        // fallback: a stroll along the bottom edge, fixed to the screen
        const ms = Math.min(16000, ((vw + 80) / plan.speed) * 1000);
        total = ms + (members.length - 1) * plan.gap;
        for (const m of members) {
          m.el.style.opacity = "";
          const bottom = (t) => { const u = side > 0 ? t : 1 - t; return { transform: `translate(calc(${u * 100}vw + ${(u - 1) * m.sp.w}px),calc(100vh - ${m.sp.h}px))` }; };
          m.el.style.transform = bottom(0).transform;
          anims.push(run.fx(m.el, [bottom(0), bottom(1)], { duration: ms, delay: m.delay, fill: "both" }));
          pose(m, plan.walk, side);
        }
      }
      await C.wait(total);
    });
    const segs = members[0] && members[0].path && members[0].path.segs;
    return segs && segs.length ? segs[segs.length - 1].dir : side;
  } finally {
    live = false;
    for (const m of members) m.loops.forEach((a) => a.cancel());
    anims.forEach((a) => a.cancel());
  }

  // a short pose while walking (tap, the Mut's hop), then back to the step
  function briefly(m, local, p, ms, star) {
    const s = segAt(m.path.segs, local);
    const dur = s ? Math.min(ms, s.t1 - local - 60) : 0; // shortened near the end of the walk
    if (!s || s.pose !== "walk" || dur < 220) return;
    pose(m, p, s.dir);
    if (star) {
      const r = m.el.getBoundingClientRect(), sx = s.dir < 0 ? r.left + m.sp.w - 31 : r.left + 31;
      floatUp(run, run.stage, S.star, sx, r.bottom - 4, { dx: 0, dy: -10, ms: 520 });
      if (wet) puff(run, sx, r.bottom - 2, { n: 4, spread: 14, colour: "#a8d4ff" });
    }
    later(dur, () => { if (m.seg === s) pose(m, plan.walk, s.dir); });
  }
  function land(m, l) {
    run.fx(m.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.14,.82)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 240, easing: "ease-out" });
    if (wet) puff(run, l.x, l.y, { n: 8, spread: 30, colour: "#a8d4ff" });
    else if (l.c && l.c.cap) puff(run, l.x, l.y);
    if (m.seg && m.seg.pose === "mop") puff(run, l.x, l.y - m.sp.h + 10, { n: 3, spread: 10, colour: "#9ad0ff", ms: 700 });
  }
  // the bells: sparkles at the ankles of those stepping (in fog, brighter
  // and before the dancers themselves show); sweat when mopping
  async function bells(list, on) {
    while (on() && !run.dead) {
      for (const m of list) {
        if (!m.el.isConnected || !m.seg) continue;
        const r = m.el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh || r.right < 0 || r.left > vw) continue;
        if (BELL_POSES.includes(m.seg.pose)) puff(run, r.left + r.width / 2 + (Math.random() - 0.5) * 12, r.bottom - 6, { n: fog ? 2 : 1, spread: 8, colour: "#ffe27a", ms: fog ? 600 : 380 });
        else if (m.seg.pose === "mop") puff(run, r.left + r.width / 2 - 6, r.top + 14, { n: 2, spread: 8, colour: "#9ad0ff", ms: 700 });
      }
      if (!(await run.sleep(300))) return;
    }
  }
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites();
  const st = run.ru || (run.ru = { step: 0 });
  const step = st.step++, side = step % 2 ? -1 : 1, wide = innerWidth >= 700;
  const taken = () => new Set([st.flag, st.fiddler, st.rester].filter((d) => d && !d.dead).flatMap((d) => [...d.data.cards]));
  if (!st.leaves) st.leaves = leavesDecor(run, S, leafPlan(ctx));
  if (flagPlanted(ctx) && !st.flag && !st.flagGone) st.flag = flagDecor(run, S, () => { const s = taken(); if (st.flag) for (const c of st.flag.data.cards) s.delete(c); return s; });
  const plan = troupePlan(ctx, step, wide);
  if (ctx.part === "day" && !st.fiddler) st.fiddler = fiddlerDecor(run, S, () => { const s = taken(); for (const c of st.fiddler ? st.fiddler.data.cards : []) s.delete(c); return s; }, plan.cycle);
  if (ctx.part === "after" && ctx.dayIndex >= 1 && !st.rester) st.rester = resterDecor(run, S, () => { const s = taken(); for (const c of st.rester ? st.rester.data.cards : []) s.delete(c); return s; }, ctx.band === "hot");
  if (plan.takesFlag && st.flag && !st.flag.dead) {
    // the bearer pulls up the pole and leaves last with it
    if (!(await run.settle(1500))) return;
    await DECOR.retire(st.flag);
    st.flagGone = true;
  }
  if (await run.settle(1500)) await troupe(run, S, ctx, plan, side, taken());
  await run.sleep(ctx.part === "day" ? 1200 + Math.random() * 800 : 1800);
}

defineSeason({
  id: "rusalii-ro",
  name: "Rusalii",
  since: "0.1.0",
  version: 3,
  aka: ["Cincizecimea"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["romania"],
  date: DATE.orthodoxEaster(49, 2), // Pentecost Sunday and Monday (both public holidays in Romania)
  region: "nationwide",
  // 1 June (Children's Day, one main day) falls on Pentecost Monday in some
  // years, e.g. 2026: by the overlap rule the two take turns on that Monday,
  // and Rusalii has its Sunday to itself.
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the Călușari", select: '[data-sf-actor="calusar"]' },
    decor: { name: "the green branches", id: "leaves", min: 1 },
  },
  internals: {
    RU_PAL, HEADS, BODY, LEGS, CAL, BEAR, MUT, PLANTED, FLAG_FRAMES, FIDDLER, RESTER, RESTER_SEAT, LEAVES, POSES, ART, sprites,
    ribbons, lanterns, leafPlan, flagPlanted, troupePlan, buildPath, segAt, BELL_POSES, FLAG_TOP_H,
    troupeLegs, duckMoment, duckPath, duckAll, tapMoment,
  },
});
} // end of the show's own code
}

// Skyfolk 0.2.8, show file "nova-godina-rs": built from src/seasons/nova-godina-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.8";
export const id = "nova-godina-rs";
export const helpers = ["fireworks","midnight","sleigh","trail","tree"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, SEASONS, actorNamed, breath, bringerPass, bringerStops, cardPass, cast, castPass, clockHands, clockOn, clockStrike, defineSeason, evening, firstBox, follow, followTrail, fr, fwRects, fwVolley, lazyArt, midnightBeat, out, puff, px, smallHours, snowTop, sweat, treeDress, treeOn } = K;
{ // the show's own code
// nova-godina-rs: Nova godina, New Year in Serbia, 31 Dec–2 Jan (31 Dec: the decorated tree stands on a card and a parent puts the star on its top in the morning; in the afternoon Deda Mraz, in the older long coat of hide and wool with a fur cap, a bag and a staff, walks over the cards and hands a child a paketić in person by the tree; in the evening he comes by the lit tree if he has not been, then the clock strikes twelve, the family cheers and fireworks go up above the cards; 1 Jan: the grandmother walks home in the small hours, a parent and the child take a slow walk on the day off; 2 Jan: the grandmother and the child take the walk)
//
// A household story; every card is a room. Only what the sources record
// (their ids in the show's research notes): the decorated fir belongs to
// New Year, with baubles, lights and a star on top (s9, s92, s93); Deda
// Mraz, the New Year gift-bringer, comes on foot and hands each child a
// paketić in person by a tree, in the days before and on the Eve (s83,
// s84, s87, s88, s89, s90), drawn in the older local look the ethnologist
// describes: a long coat of hide and wool, a fur cap, a cotton-wool beard,
// a bag of sweets and a staff (s83), not the red suit; the paketić, a bag
// of sweets with an orange (s83); the countdown and fireworks at midnight
// (s94, s95, s90; one volley within the fireworks family's limits,
// docs/DECISIONS.md, "Fireworks only where midnight fireworks are what
// people do"); 1 and 2 January the two days off (s1, s2). The show's own,
// not the sources': the parent putting the star on in the morning, the
// child running up from the tree, the clock near twelve standing for the
// countdown (the card shows no numbers), the family of three at midnight,
// the walks. No sleigh, reindeer or chimney (not sourced for Serbia), no
// presents under the tree (not sourced firmly), no poem, no sparkler, no
// confetti, no television, no brand, no flag, no text.
//
// The story, by day and phase (plan() decides; the unit tests pin it down):
//   31 Dec: in the small hours a parent walks past the tree, no star yet;
//     at dawn and in the morning the parent puts the star on (seen: looks
//     at it); in the afternoon Deda Mraz walks to the tree (the sleigh
//     family's walk, the one stop placed by the show beside the tree) and,
//     at the stop, a child drops onto the card, runs up, takes the paketić
//     from his hand, hops and runs off the card (once one is given, the
//     child comes back and waves with it); in the evening (the midnight
//     family's "before": dusk, or a night whose sun is not rising), by what
//     the date has seen: Deda Mraz (while no packet has been handed over and
//     he has not come by this evening: without the tree he walks past, and
//     that counts), then the midnight (three
//     on the clock's card, the strike, a volley and a gold finale never
//     over them, the tree or the clock), then the late scene (the child at
//     the tree, a late rocket or two). The date keeps what was seen (the
//     star on, a packet given, his coming, the strike): nothing goes back.
//   1 Jan: in the small hours ("after") the grandmother walks home, the
//     clock past twelve; by day a parent and the child walk, the child with
//     its paketić; in the evening the same walk, slower.
//   2 Jan: in the small hours a parent walks past; by day and in the
//     evening the grandmother and the child walk.
// Weather (LOOKS on every walker, the child at the stop too; the families'
// rules for the tree and the sky): umbrellas in rain and storm, snow on
// heads and on the tree, lantern glow at night and in fog, a hurry in
// storms, one slip on ice, breath in a frost, sweat in the heat; the tree's
// lights lit at dusk, at night and in fog, steady; no rockets in a storm
// or exceptional weather (the family still cheers), glows in the fog,
// every third rocket fizzles in the rain.

// ---- art
const RS_PAL = {
  ...PAL,
  f: "#5b4a3e", q: "#ece3cc", h: "#9a6b3f", c: "#74502f", j: "#6f7a5a", z: "#5a6270", x: "#a8453a", m: "#2c3e66", P: "#6b4f6e", p: "#2f7f7a", t: "#e4ecf2", O: "#f08a24",
}; // f fur, q wool, h hide, c its shade, j the bag's cloth, z grey coat, x jumper, m headscarf, P plum coat, p teal coat, t the packet's paper, O orange
// Template capitals → palette letters ({ C: "p", … }); unknown capitals clear.
const tint = (frames, map) => frames.map((g) => g.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));

// Deda Mraz, 16 × 22, facing right: a round fur cap with a wool rim, a long
// white beard, a long coat of hide (c its shade) to the ankles with cream
// wool at the collar, down the front and at the hem, a cloth bag on his
// back, a wooden staff in the front hand as high as his cap, boots.
// Frames: walk 0–3, jump 4, slip 5, give 6 (the arm out: the packet is
// pinned in the hand), stand 7.
const MR_TOP = [
  "......ffff....a.", ".....ffffff...a.", "....ffffffff..a.", "....qqqqqqqq..a.", ".....sssskss..a.", ".....ssssssss.a.",
  ".....wwwwwww..a.", ".jj.qwwwwwwwq.a.", "jjjjhwwwwwwwh.a.", "jjjjhhwwwwwhh.a.", "jjjjhhhwwwhhhsa.", "jjjjhhhhwhhhh.a.",
  ".jjjhhhhhhqhh.a.", "..jjchhhhhqhh.a.", "...cchhhhhqhh.a.", "...cchhhhhqhhha.", "...cchhhhhqhhha.", "..ccchhhhhqhhha.",
  "..ccchhhhhqhhha.", "..qqqqqqqqqqqqa.",
];
const MR_FEET = [
  ["...kk....kk...a.", "..kkk.....kkk.a."], [".....kkk......a.", ".....kkkk.....a."], ["....kk..kk....a.", "...kkk...kkk..a."], ["......kkk.....a.", "......kkkk....a."],
  ["....kk...kk...a.", "..............a."], ["..kk......kk..a.", ".kkk.......kkka."], ["....kk..kk....a.", "...kkk..kkk...a."], ["....kk..kk....a.", "...kkk..kkk...a."],
];
const MR_ARMS = [{}, {}, {}, {}, { 9: "jjjjhhwwwwwhh.a.", 10: "jjjjhhhwwwhhhha." }, { 10: "jjjjhhhwwwhhhha.", 11: "jjjjhhhhwhhhhhhs" }, { 10: "jjjjhhhwwwhhhha.", 11: "jjjjhhhhwhhhhhhs" }, {}];
const MRAZ = MR_FEET.map((feet, i) => [...fr(MR_TOP, MR_ARMS[i]), ...feet]);
const MR_FRAMES = { walk: 4, jump: 4, slip: 5, give: 6, stand: 7 };
const MR_GIVE = 6, MR_STAND = 7;

// The child, 10 × 14, facing right: H cap, A hair, S scarf, C coat, L
// trousers, B boots. Frames: walk 0–3, jump 4, slip 5, stand 6, reach 7
// (both hands forward), cheer 8 (both arms up).
const K_TOP = ["...HHHH...", "..HHHHHH..", "..AAssss..", "..Asssks..", "...ssss...", "..SSSSSS..", "..SCCCCC..", "..CCCCCCs.", "..CCCCCC..", "..CCCCCC..", "...LLLL..."];
const K_STAND = ["..LL..LL..", "..LL..LL..", ".BBB..BBB."];
const K_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."], ["..LL..LL..", "..LL...LL.", "..BB...BBB"], ["...LLL....", "....LL....", "....BBB..."],
  [".LL...LL..", ".BB....BB.", ".........."], ["LL......LL", "LL......LL", "BB......BB"], K_STAND, K_STAND, K_STAND,
];
const K_ARMS = [
  {}, { 7: "..CCCCCCC.", 8: ".sCCCCC..." }, {}, { 7: "..CCCCCCC.", 8: ".sCCCCC..." }, { 7: "sCCCCCCCCs" }, { 7: "sCCCCCCCCs", 8: "..CCCCCC.." }, {},
  { 6: "..SCCCCCCs", 7: "..CCCCCCCs", 8: "..CCCCCC.." },
  { 3: "s.Asssks.s", 4: "C..ssss..C", 5: ".CSSSSSSC.", 7: "..CCCCCC.." },
];
const KID = K_LEGS.map((legs, i) => [...fr(K_TOP, K_ARMS[i]), ...legs]);
// A grown-up, 12 × 17: H hair (the grandmother's headscarf), C coat, J
// jumper, L legs, B shoes. Frames: walk 0–3, jump 4, slip 5, stand 6, reach
// 7 (the front arm up, to the top of the tree), cheer 8 (both arms up).
const A_TOP = ["....HHHH....", "...HHHHHH...", "..HHHsssss..", "..HHsssks...", "...HHssss...", "....ssss....", "...CCCCCC...", "..CCJJJJCC..", "..CCJJJJCs..", "..sCJJJJC...", "...CJJJJC...", "...CCCCCC...", "...CCCCCC..."];
const A_STAND = ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."];
const A_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"], A_STAND, A_STAND, A_STAND,
];
const A_ARMS = [
  {}, { 8: "..CCJJJJCC..", 9: ".sCJJJJC...." }, {}, { 8: "..CCJJJJCC..", 9: ".sCJJJJC...." }, { 6: ".s.CCCCCC.s.", 7: "..CCJJJJCC.." }, { 8: "sCCCJJJJCCCs", 9: "...CJJJJC..." }, {},
  { 3: "..HHsssks.s.", 4: "...HHssss.C.", 5: "....ssss..C.", 6: "...CCCCCCCC.", 8: "..CCJJJJC..." },
  { 3: "s.HHsssks.s.", 4: "C..HHssss.C.", 5: "C...ssss..C.", 6: ".CCCCCCCCCC.", 8: "..CCJJJJC...", 9: "...CJJJJC..." },
];
const ADULT = A_LEGS.map((legs, i) => [...fr(A_TOP, A_ARMS[i]), ...legs]);
const PEOPLE = {
  kid: [KID, { H: "r", A: "a", S: "y", C: "p", L: "k", B: "a" }],
  parent: [ADULT, { H: "k", C: "z", J: "x", L: "k", B: "a" }],
  granny: [ADULT, { H: "m", C: "P", J: "q", L: "k", B: "a" }],
};
const people = (who) => tint(PEOPLE[who][0], PEOPLE[who][1]);
const JUMP = 4, SLIP = 5, STAND = 6, REACH = 7, CHEER = 8;
// The paketić, 6 × 7: a light paper bag tied at the top with a red ribbon,
// an orange (O) and sweets showing through. Pinned in a hand, never part of a figure.
const PACKET = [".r..r.", "..rr..", ".tttt.", "tOOtyt", "tOOrtt", "tttutt", ".tttt."];

const RS = (frames, o = {}) => ({ frames, pal: RS_PAL, ...o });
const snowOf = (frames) => RS(snowTop(frames, { rel: true }), { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, RS(people(who))], [`${who}Snow`, snowOf(people(who))]])),
  mraz: RS(MRAZ), mrazSnow: snowOf(MRAZ), packet: RS([PACKET]),
};
const sprites = lazyArt(ART);

// The tree family's generic lights and baubles, its star on top (i: the
// family's light green, never its fir green); stage 2 until the star is on.
const RS_TREE = { topper: "star", lightColours: ["r", "y", "v", "i"], baubles: ["r", "y", "u"] };
const DRESSED = 2, TOPPED = 3;
const RS_FACE = "#f3ead2";
// The fireworks' pairs (the family keeps the limits; the stronger, warmer
// colour first: it is the bloom and the outer ring) and the gold willow at the end.
const RS_SKY = [["#ffc94a", "#f39a3a"], ["#6fd38a", "#ffc94a"], ["#f49ac1", "#ffc94a"], ["#e0604a", "#b98cf0"]];
const RS_FINALE = { n: 2, shape: "willow" };

// ---- the plan (pure; the unit tests pin it down)
// st: what this date has seen, kept on the card (star: the star is on;
// gave: Deda Mraz has handed a packet over; came: he has come by in the
// evening, with or without a stop by the tree; struck: the clock has struck).
// → { day (0 the 31st, 1 the 1st, 2 the 2nd), scene, again (the scene's
// work is done already: a quiet look), stage (the tree's), clock
// ("almost", "past", or null: none), who (the grown-up of the day's walk) }
function plan(ctx, st = {}) {
  const day = Math.min(2, Math.max(0, ctx.dayIndex || 0)), beat = midnightBeat(ctx, 0), small = smallHours(ctx);
  const none = { day, again: false, stage: TOPPED, clock: null, who: null };
  if (day === 0) {
    if (beat === "before") {
      if (st.struck) return { ...none, scene: "late", again: true, clock: "past" };
      return { ...none, scene: st.gave || st.came ? "midnight" : "mraz", clock: "almost" };
    }
    if (small) return { ...none, scene: "quiet", stage: st.star ? TOPPED : DRESSED };
    if (ctx.phase === "dawn" || ctx.phase === "morning") return { ...none, scene: "star", again: !!st.star, stage: st.star ? TOPPED : DRESSED };
    return { ...none, scene: "mraz", again: !!st.gave };
  }
  if (day === 1 && (beat === "after" || small)) return { ...none, scene: "home", clock: "past" };
  if (small) return { ...none, scene: "quiet" };
  return { ...none, scene: evening(ctx) ? "stroll" : "holiday", who: day === 1 ? "parent" : "granny" };
}

// ---- the scenery: the tree and, in the evening, the clock
const live = (d) => (d && !d.dead ? d : null);
function scenery(run, p) {
  const W = run.ng, tree = (W.tree = treeOn(run, { ...RS_TREE, stage: p.stage }));
  if (live(tree) && tree.data.stage < p.stage) treeDress(run, tree, p.stage);
  if (p.clock) {
    W.clock = clockOn(run, { avoid: tree ? [tree.data.el] : [], zone: "top-left", frame: p.clock, face: RS_FACE });
    clockHands(run, W.clock, p.clock);
  }
}
// The stop beside the tree, towards the card's middle (null: no tree).
function besideTree(run) {
  const box = live(run.ng.tree) && firstBox(run.ng.tree), c = box && box.card;
  if (!c) return null;
  const right = box.x + box.w / 2 > c.left + c.width / 2, x = right ? box.x - 34 : box.x + box.w + 34;
  return { el: c.el, frac: Math.max(0.05, Math.min(0.95, (x - c.left) / c.width)) };
}
const sparkle = (run, d, k, y, colour = "#fff3b0") => { const box = live(d) && firstBox(d); if (box) puff(run, box.x + box.w * k, box.y + y, { parent: d.g, n: 5, spread: 16, colour }); };
// The leg a scene plays on: the card of one of the show's things, or the
// widest card when it has none. → { leg, box } or null (no cards).
function spotOf(run, d, h) {
  const box = live(d) && firstBox(d), all = DECOR.forPass(run.owner).filter((k) => k.room >= h);
  const c = (box && all.find((k) => k.el === box.card.el)) || all.filter((k) => k.r - k.l >= 120).sort((m, n) => n.r - n.l - (m.r - m.l))[0];
  return c ? { leg: { c, x0: c.l + 26, x1: c.r - 26, y: c.top - (c.cap ? 2 : 0) }, box: box && box.card.el === c.el ? box : null } : null;
}

// ---- the people
const FIT = { kid: { umbrella: [2, -18], mouth: [4, 10], glow: 70 }, adult: { umbrella: [4, -16], mouth: [6, 10], glow: 80 }, mraz: { umbrella: [6, -14], mouth: [10, 12], glow: 96 } };
// Where the packet hangs (px from the figure's frame): from Deda Mraz's hand held out, at the child's chest.
const HOLD = { mraz: [26, 22], kid: [5, 11] };
const wearOf = (who) => { const S = sprites(), fit = FIT[who === "kid" || who === "mraz" ? who : "adult"]; return { umbrella: fit.umbrella, strips: { snow: S[`${who}Snow`] }, glow: fit.glow, mouth: fit.mouth }; };
const carry = (run, el, who) => run.wear(el, sprites().packet, HOLD[who][0], HOLD[who][1], "packet");
function dress(run, el, look, who, packet) {
  LOOKS.dress(run, el, look, wearOf(who));
  if (packet) carry(run, el, who);
}
// A follower's frame from its movement on the trail: walking, jumping or standing.
function trailPose(run, s, m) {
  const f = Math.abs(m.dy) > 1.5 ? JUMP : Math.abs(m.dx) > 0.3 ? -1 : STAND;
  if (s.frame === f) return;
  s.frame = f;
  if (s.loops) s.loops.forEach((a) => a.cancel());
  s.loops = null;
  const imgs = [...s.el.querySelectorAll("img.st")];
  if (f < 0) s.loops = imgs.map((img) => run.loop(img, s.w, s.cycle, 4));
  else imgs.forEach((img) => { img.style.transform = `translateX(${-f * s.w}px)`; });
}
// A grown-up over the cards, the child on its trail behind (o.packet: the child carries its paketić).
async function together(run, ctx, lead, o = {}) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), look = LOOKS.of(ctx), cycle = o.cycle || 480;
  const p = cardPass(run, { sprite: S[lead], name: lead, side: run.ngSide, look, speed: o.speed, cycle, dress: (el) => dress(run, el, look, lead) });
  const el = run.actor(S.kid, "kid");
  dress(run, el, look, "kid", o.packet);
  const [, ok] = await Promise.all([p, followTrail(run, actorNamed(run, lead), [{ el, lag: 950, cycle: cycle / (look.hurry ? LOOKS.HURRY : 1), frame: null, loops: null }], { pose: (s, m) => trailPose(run, s, m) })]);
  await run.sleep(1600);
  return ok;
}
// A walk over the cards with one stop, placed by the show (at: { el, frac }),
// and a beat there (the sleigh family's walk; no stop of its own).
// Without at: a walk past. → the pass's { done, … }
const WALKERS = { mraz: { name: "deda-mraz", speed: 50 }, kid: { name: "kid", speed: 60 }, parent: { name: "parent", speed: 54 }, granny: { name: "granny", speed: 54 } };
// onSeen: called once the walker is on view (the beat has started).
async function visit(run, ctx, who, at, beat, onSeen) {
  if (!(await run.settle(1500))) return { done: false };
  const S = sprites(), look = LOOKS.of(ctx), stops = at ? { id: "tree-stop", ms: who === "mraz" ? 500 : 300 } : null;
  if (stops) bringerStops(run, stops, { at: [at], frame: 0 });
  return bringerPass(run, {
    sprite: S[who], ...WALKERS[who], look, side: run.ngSide,
    frames: who === "mraz" ? MR_FRAMES : { walk: 4, jump: JUMP, slip: SLIP, stand: STAND, give: STAND },
    dress: (el) => { dress(run, el, look, who); if (onSeen) onSeen(); }, stops, onStop: (spot, a, C) => beat(a, C, spot),
  });
}
// The way to the tree from where a walker stands (1: right).
const towardTree = (run, a) => { const box = live(run.ng.tree) && firstBox(run.ng.tree); return box ? Math.sign(box.x + box.w / 2 - a.x) || 1 : a.d; };
// A volley that keeps off the people (a little taller: arms up), the tree and the clock.
const volley = (run, ctx, list, o) => fwVolley(run, ctx, { colours: RS_SKY, shape: ["ring", "double", "ring", "willow"], avoid: () => fwRects([...list, run.ng.tree, run.ng.clock], { pad: 12, up: 24 }), ...o });
// Hold the poses round after round: rounds at least, and on until the volley v is over.
async function cheer(C, poses, v, rounds) {
  let over = false;
  v.then(() => { over = true; });
  for (let i = 0; i < rounds || !over; i++) if (!(await C.hold(poses, 900, 450))) return false;
  await v;
  return true;
}
const see = (D, mark) => { D.st = { ...D.st, [mark]: true }; };

// ---- the scenes
// A grown-up walks quietly past the tree.
async function quiet(run, ctx) {
  await visit(run, ctx, "parent", null, () => true);
  await run.sleep(1600);
}
// 1 Jan, the small hours: the grandmother walks home past the tree.
async function home(run, ctx) {
  await visit(run, ctx, "granny", null, () => true);
  await run.sleep(1600);
}
// The parent puts the star on the tree; on already: looks at it.
async function star(run, ctx, p, D) {
  await visit(run, ctx, "parent", besideTree(run), async (a, C) => {
    const d = towardTree(run, a), tree = live(run.ng.tree);
    if (p.again || !tree) {
      if (!(await C.hold([[a, STAND, d]], 1200))) return false;
      sparkle(run, tree, 0.5, 4);
      return C.hold([[a, STAND, d]], 700);
    }
    if (!(await C.hold([[a, REACH, d]], 1000))) return false;
    treeDress(run, tree, TOPPED);
    see(D, "star");
    return C.hold([[a, STAND, d]], 900);
  });
  await run.sleep(1400);
}
// At Deda Mraz's stop: a child drops onto the card on the tree's side,
// runs up, reaches out, the paketić passes from his hand to the child's,
// the child hops and runs off the card's edge; he turns back to his way.
// again (a packet handed over already today): the child comes with its
// paketić and waves it, he stops and nods, nothing passes.
async function handover(run, look, a, C, D, spot, again) {
  const S = sprites(), dir = a.d, c = DECOR.forPass(run.owner).find((k) => k.el === spot.el) || null;
  const k = C.actor(S.kid, "kid", { dress: (el) => dress(run, el, look, "kid", again) }), gap = (a.w + k.w) / 2 + 2;
  const room = (s) => !c || (a.x + s * (gap + 44) <= c.r - 4 && a.x + s * (gap + 44) >= c.l + 4);
  const s = room(towardTree(run, a)) ? towardTree(run, a) : room(dir) ? dir : -dir, x = a.x + s * gap;
  const lg = { c, x0: x + s * 44, x1: x, y: a.y }, edge = !c ? x + s * 80 : s > 0 ? c.r - k.w / 2 : c.l + k.w / 2;
  // (the cast's own stand and land poses are Deda Mraz's frames: the child's is set after each)
  const step = async (to) => (await C.walk(k, c ? lg : null, to)) && (C.pose(k, STAND), true);
  if (!(await C.drop(k, lg, x + s * 44, -s))) return false;
  C.pose(k, STAND, -s);
  if (!(await C.hold([[a, MR_STAND, s], [k, STAND, -s]], 450)) || !(await step(x))) return false;
  if (again) {
    if (!(await C.hold([[a, MR_STAND, s], [k, [CHEER, STAND], -s]], 1800, 380))) return false;
  } else {
    const pk = run.wear(a.el, S.packet, HOLD.mraz[0], HOLD.mraz[1], "packet");
    if (!(await C.hold([[a, MR_GIVE, s], [k, REACH, -s]], 1100))) return false;
    pk.remove();
    carry(run, k.el, "kid");
    see(D, "gave");
    puff(run, a.x + s * (a.w / 2), a.y - 22, { n: 5, spread: 16, colour: "#fff3b0" });
    if (!(await C.hold([[a, MR_STAND, s], [k, [CHEER, JUMP], -s]], 1400, 350))) return false;
  }
  if (!(await step(edge))) return false;
  const [gone] = await Promise.all([C.exit(k, s), C.hold([[a, MR_STAND, dir]], 600)]);
  return gone;
}
// Deda Mraz walks to the tree and hands a child a paketić (again: the
// child waves with the one it has). In the evening the date marks that he
// came as soon as he is on view, stop or no stop: the midnight comes next.
async function mraz(run, ctx, p, D) {
  const look = LOOKS.of(ctx);
  await visit(run, ctx, "mraz", besideTree(run), (a, C, spot) => handover(run, look, a, C, D, spot, p.again), p.clock ? () => see(D, "came") : null);
  await run.sleep(1500);
}
// Midnight: the parent, the grandmother and the child stand on the clock's
// card; the clock strikes twelve; they cheer while the volley goes up;
// they walk off. Without cards: the strike, the volley, a stroll along the bottom.
async function midnight(run, ctx, p, D) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), W = run.ng, on = spotOf(run, W.clock, S.parent.h), list = [];
  const strike = async () => {
    const ok = live(W.clock) ? await clockStrike(run, W.clock) : await run.sleep(1950);
    if (ok === false || run.dead) return false;
    clockHands(run, live(W.clock), "past");
    see(D, "struck");
    return true;
  };
  await castPass(run, { side: run.ngSide, legs: on ? [on.leg] : null, speed: 54, stand: STAND }, async (C, L) => {
    const [h, g, k] = ["parent", "granny", "kid"].map((who) => C.actor(S[who], who, { dress: (el) => dress(run, el, look, who) }));
    list.push(h, g, k);
    if (!L) {
      if (!(await strike())) return;
      const v = volley(run, ctx, list, { n: 3, finale: RS_FINALE });
      await Promise.all([C.stroll(h, run.ngSide, 8000), C.wait(700).then((ok) => ok && C.stroll(g, run.ngSide, 8000)), C.wait(1400).then((ok) => ok && C.stroll(k, run.ngSide, 8000))]);
      return v;
    }
    // stand on the side of the clock towards the card's middle, facing it
    const lg = L[0], box = on.box, right = !box || box.x + box.w / 2 < (lg.c.l + lg.c.r) / 2, d = right ? -1 : 1;
    const edge = box ? (right ? box.x + box.w : box.x) : (lg.c.l + lg.c.r) / 2, from = right ? lg.c.r - 26 : lg.c.l + 26;
    const xs = [16, 40, 62].map((dx) => Math.max(lg.c.l + 10, Math.min(lg.c.r - 10, edge - d * dx)));
    const go = await Promise.all([h, g, k].map((a, i) => C.wait(i * 600).then((ok) => ok && C.drop(a, lg, from, d)).then((ok) => ok && C.walk(a, lg, xs[i]))));
    if (!go.every(Boolean)) return;
    const [ok] = await Promise.all([C.hold([[h, STAND, d], [g, STAND, d], [k, STAND, d]], 2400), strike()]);
    if (!ok || run.dead) return;
    // the cheering lasts four rounds at least, also when no rocket goes up (a storm, no room)
    if (!(await cheer(C, [[h, [CHEER, STAND]], [g, [STAND, CHEER]], [k, [CHEER, JUMP]]], volley(run, ctx, list, { n: 5, finale: RS_FINALE }), 4))) return;
    if (!(await C.hold([[h, STAND], [g, STAND], [k, STAND]], 600))) return;
    const end = -d > 0 ? lg.c.r - 20 : lg.c.l + 20;
    await Promise.all([k, g, h].map((a, i) => C.wait(i * 400).then((ok) => ok && C.walk(a, lg, end)).then((ok) => ok && C.exit(a, -d))));
  });
  await run.sleep(1200);
}
// Later: the child at the tree looks up while a late rocket or two goes up.
async function late(run, ctx) {
  const list = [];
  await visit(run, ctx, "kid", besideTree(run), async (a, C) => {
    list.push(a);
    const d = towardTree(run, a);
    return cheer(C, [[a, [STAND, CHEER], d]], volley(run, ctx, list, { n: 1 + (Math.random() < 0.5 ? 1 : 0), wait: 600 }), 3);
  });
  if (!list.length && !run.dead) await volley(run, ctx, list, { n: 1, wait: 600 });
  await run.sleep(1200);
}
const SCENES = {
  quiet, home, star, mraz, midnight, late,
  // 1 and 2 Jan by day: the day's grown-up and the child walk (on the 1st the child carries its paketić); in the evening slower.
  holiday: (run, ctx, p) => together(run, ctx, p.who, { speed: 46, packet: p.day === 1 }),
  stroll: (run, ctx, p) => together(run, ctx, p.who, { speed: 40, cycle: 640, packet: p.day === 1 }),
};

// ---- one sequence
// What this date has seen, kept on the card for the windows that follow
// (a new date starts afresh); a mark is set the moment it is seen.
function dateState(run) {
  const o = run.owner, had = o.ngDate;
  return had && had.day === run.day ? had : (o.ngDate = { day: run.day, st: {} });
}
async function novaGodina(run, ctx) {
  run.ng = run.ng || {};
  run.ngSide = -(run.ngSide || -1); // alternate the side
  if (!(await run.settle(1500))) return;
  const D = dateState(run), p = plan(ctx, D.st);
  scenery(run, p);
  await SCENES[p.scene](run, ctx, p, D);
}

defineSeason({
  id: "nova-godina-rs",
  name: "Nova godina",
  since: "0.2.8",
  about: "New Year is the first holiday of the Serbian year and the feast of the decorated tree. Deda Mraz brings children a packet of sweets and a toy, and towns count down to midnight.",
  aka: ["Нова година"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["serbia"],
  date: DATE.fixed(12, 31, 1, 2),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: novaGodina,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "Deda Mraz", select: '[data-sf-actor="deda-mraz"]' },
    decor: { name: "the tree", id: "tree", min: 1 },
  },
  internals: {
    ART, RS_PAL, PEOPLE, KID, ADULT, MRAZ, MR_FRAMES, MR_GIVE, MR_STAND, PACKET, HOLD, RS_TREE, DRESSED, TOPPED, RS_FACE, RS_SKY, RS_FINALE,
    JUMP, SLIP, STAND, REACH, CHEER, plan, people, sprites,
  },
});
} // end of the show's own code
}

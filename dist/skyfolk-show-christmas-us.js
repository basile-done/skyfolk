// Skyfolk 0.2.6, show file "christmas-us": built from src/seasons/christmas-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.6";
export const id = "christmas-us";
export const helpers = ["sleigh","tiles","trail","tree"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, actorNamed, blank, breath, bringerPass, bringerStops, cardPass, defineSeason, dots, edgeStrip, evening, firstBox, follow, followTrail, fr, frameHtml, giftArt, giftsUnder, lampsLit, lazyArt, out, px, rise, sleighPass, smallHours, snowTop, stamp, sweat, treeOn, upperCards } = K;
{ // the show's own code
// christmas-us: Christmas in the United States, 25 Dec (lead-up 23 Dec: cakes cool and the lights along the houses come on at dusk while a family walks round to see them; 24 Dec: a child hangs the stockings at each fireplace and cookies and milk wait by the tree, then from dusk Santa walks the roofs, fills the stockings, eats a cookie and flies off in his sleigh dropping gifts; the day: full stockings, a tricycle and a toy wagon by the tree, a child riding or pulling one over the cards; the lights again in the evening)
//
// Every card is a house. Only what the sources record (their ids in the
// show's research notes): the baking (s35), the strings of coloured
// lights along the eaves, lit from dusk, and people walking round to see
// them (s92, s95, s96), the stockings by the fireplace (s86, s85, s87),
// cookies and a glass of milk for Santa, then the bitten cookie and the
// empty glass (s89, s91, s90), Santa with his sack and the sleigh in the
// night of the Eve (s87, s98), the tricycle and the wagon by the tree in the
// morning (s35). Santa is the show's own figure: a long fur-trimmed coat, a
// round fur cap, a sack on his back; not the Romanian show's, not any
// company's. No crib, no clergy, no brands, no text, no glowing-nosed
// reindeer (owned). The house lights are steady: they never blink or chase.
//
// The story, by part and phase (plan() decides; the unit tests pin it down):
//   lead, 23 Dec: by day and in the small hours the baking (two cakes cool
//     on a card; the parent carries a cake tin, the child follows with the
//     mixing bowl); at dusk and in the evening the lights (the parent and
//     the child stroll over the cards to look at them).
//   lead, 24 Dec: by day the stockings (the plate of cookies and milk by
//     the tree; the child hangs two stockings at each fireplace it passes: the
//     sleigh family's bringerPass, fireplaces bare → hung); from dusk Santa
//     (the stockings hung; Santa fills them, hung → full; the plate is eaten
//     and presents stand by the tree once he has gone; the sleigh with
//     Santa in the seat crosses and drops gifts); in the small hours (the
//     night before the Eve) the baking.
//   day, 25 Dec: in the small hours (still the Eve's night) Santa; by day
//     the morning (full stockings; the tricycle, the wagon, two boxes and
//     the eaten plate by the tree; a child takes the tricycle and rides it,
//     or takes the wagon and pulls it, every other sequence); at dusk and in
//     the evening the lights, the presents still by the tree.
// Weather (LOOKS on every walker, weatherOf() for the rest): umbrellas in
// rain and storm, snow on heads and on the tree, lantern glow at night and
// in fog, a hurry in storms, one slip on ice, breath in a frost, sweat in
// the heat; the cakes under a cloth in rain, storm and snow, steaming only
// below the warm band; the lights lit at dusk, at night and in fog; no
// tricycle in a storm (the wagon instead).

// ---- art
const XU_PAL = {
  ...PAL,
  x: "#b8262f", z: "#6e1a22", f: "#2f6b4f", m: "#f4ead0", c: "#e98a2b", p: "#d9a25a", q: "#8a3f2a", h: "#b8613f", i: "#b9bcc2", j: "#3c4a6b",
  1: "#ff6a5c", 2: "#7dff8a", 3: "#ffe680", 4: "#8cc4ff", 5: "#fff4c8", 6: "#7a6a2e", 7: "#2a5a33",
}; // x coat red, z its shadow, f sweater, m cream, c orange, p crust, q h bricks, i tin grey, j jeans; 1–4 lit bulbs, 5 their halo, 6 7 unlit yellow and green
// Template capitals → palette letters ({ H: "a", … }); unknown capitals clear.
const tint = (frames, map) => frames.map((f) => f.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));

// The child, 10 × 14, facing right: P bobble, H cap, C coat, L trousers, B
// boots. Front hand (8, 7), back hand (2, 8). Frames: walk 0–3, jump 4, slip 5, stand 6.
const KID_TOP = ["....PP....", "...HHHH...", "..HHHHHH..", "..HHssss..", "..Hssskss.", "...ssss...", "..CCCCCC..", "..CCCCCCs.", "..sCCCC...", "...LLLL..."];
const KID_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."], ["..LL..LL..", "..LL...LL.", "..BB...BBB"], ["...LLL....", "....LL....", "....BBB..."],
  [".LL...LL..", ".BB....BB.", ".........."], ["LL......LL", "LL......LL", "BB......BB"], ["..LL..LL..", "..LL..LL..", ".BBB..BBB."],
];
const KID_ARMS = [{}, { 7: "..CCCCCCC.", 8: ".sCCCC...." }, {}, { 7: "..CCCCCCC.", 8: ".sCCCC...." }, { 6: "s.CCCCCC.s", 7: ".CCCCCCCC." }, { 7: "sCCCCCCCCs", 8: "...CCCC..." }, {}];
const KID = KID_LEGS.map((legs, i) => [".".repeat(10), ...fr(KID_TOP, KID_ARMS[i]), ...legs]);
// The parent, 12 × 17: H hair, C sweater, A apron, L jeans, B shoes. Front hand (9, 8).
const AD_TOP = ["....HHHH....", "...HHHHHH...", "...HHsssss..", "...Hssskss..", "...HHsssss..", "....ssss....", "...CCCCCC...", "..CCAAAACC..", "..CCAAAACs..", "..sCAAAAC...", "...CAAAAC...", "...LLLLLL..."];
const AD_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"],
  ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
];
const AD_ARMS = [{}, { 8: "..CCAAAACC..", 9: ".sCAAAAC...." }, {}, { 8: "..CCAAAACC..", 9: ".sCAAAAC...." }, { 6: ".s.CCCCCC.s.", 7: "..CCAAAACC.." }, { 8: "sCCCAAAACCCs", 9: "...CAAAAC..." }, {}];
const ADULT = AD_LEGS.map((legs, i) => [".".repeat(12), ...fr(AD_TOP, AD_ARMS[i]), ...legs]);
const PEOPLE = {
  kid: [KID, { P: "n", H: "u", C: "r", L: "j", B: "k" }],
  parent: [ADULT, { H: "a", C: "f", A: "m", L: "j", B: "k" }],
  walker: [ADULT, { H: "a", C: "f", A: "f", L: "j", B: "k" }], // no apron for the evening's walk
};
const people = (who) => tint(PEOPLE[who][0], PEOPLE[who][1]);
const STAND = 6;

// Santa, 16 × 20, facing right: a round fur cap, a full white beard, a long
// red coat with a white hem, a dark belt, a brown sack on his back. Frames:
// walk 0–3, jump 4, slip 5, give 6 (reaching forward to a stocking).
const SANTA_TOP = [
  ".......xxxx.....", "......xxxxxx....", ".....nnnnnnnn...", ".bb...sssskss...", "lllb..sssssss...", "llll.nnsssnnn...",
  "lllllnnnnnnnnn..", "lllxxnnnnnnnnx..", "lllxxxnnnnnnxxs.", "lllxxxxnnnnxxx..", ".llxxxxxnnxxxx..", "..lkkkkkkykkkk..",
  "...xxxxxxxxxxx..", "...xxxxxxxxxxx..", "...nnnnnnnnnnn..",
];
const SANTA_LEGS = [
  ["....zz...zz.....", "...zz.....zz....", "..kkk.....kkk...", "..kkk.....kkkk..", "................"],
  [".....zzzz.......", "......zz........", ".....kkk........", ".....kkkk.......", "................"],
  [".....zz..zz.....", "....zz....zz....", "...kkk....kkk...", "...kkk....kkkk..", "................"],
  [".....zzzz.......", ".......zz.......", "......kkk.......", "......kkkk......", "................"],
  ["...zz.....zz....", "..kkk.....kkk...", "..kk.......kk...", "................", "................"],
  ["..zz.......zz...", ".zz.........zz..", "kkk.........kkk.", "kk...........kk.", "................"],
  ["....zz...zz.....", "....zz...zz.....", "...kkk...kkk....", "...kkkk..kkkk...", "................"],
];
const SANTA_ARMS = [
  {}, { 8: "lllxxxnnnnnnxx..", 9: "lllxxxxnnnnxxxs." }, {}, { 8: "lllxxxnnnnnnxx..", 9: "lllxxxxnnnnxxxs." },
  { 6: "lllllnnnnnnnnns.", 7: "lllxxnnnnnnnnxx.", 8: "lllxxxnnnnnnxx.." }, { 8: "lllxxxnnnnnnxxxs", 9: "lllxxxxnnnnxxx.." },
  { 8: "lllxxxnnnnnnxx..", 9: "lllxxxxnnnnxxxx.", 10: ".llxxxxxnnxxxxxs" },
];
const SANTA = SANTA_LEGS.map((legs, i) => [...fr(SANTA_TOP, SANTA_ARMS[i]), ...legs]);
const SANTA_FRAMES = { walk: 4, jump: 4, slip: 5, give: 6 };
// Santa in the sleigh's seat (the sleigh family's rider: its body hides his lap): the sack beside him.
const SANTA_RIDER = [".....xxx.", "....xxxxx", ".b..nnnnn", "lll.sskss", "llllnnnnn", "lllxnnnnx", "lllxxnnxx"];

// The child on a tricycle, 16 × 15: pedalling 0–3 (two strokes), jump 4, slip 5.
const TRIKE_KID = (k) => {
  let g = stamp(blank(16, 15), fr(KID_TOP, { 7: "..CCCCCCCss", 8: "..CCCCC...", 9: "...LLLLL.." }).map((r) => r.slice(0, 11)), 2, 0);
  g = stamp(g, ["....kk", ".....k", ".....k"], 8, 6); // the handlebar
  g = stamp(g, [".rrrr..", "..r..r.", "...r..r", "....rrr"], 3, 9); // the seat and the frame to the front fork
  g = stamp(g, [".kkk.", "k...k", "k.y.k", "k...k", ".kkk."], 10, 10); // the front wheel
  g = stamp(g, [".kk.", "k..k", ".kk."], 1, 12); // a rear wheel
  return dots(g, k ? [[8, 10, "j"], [9, 11, "j"], [11, 12, "k"], [13, 12, "k"], [12, 11, "B"]] : [[8, 10, "j"], [10, 10, "j"], [12, 11, "k"], [12, 13, "k"], [12, 13, "B"]]);
};
const TRIKE_RIDE = [0, 1, 0, 1, 0, 1].map((k) => TRIKE_KID(k));
// The child pulling the wagon, 26 × 15: the wagon behind on its handle.
const WAGON = ["k..............", ".k.............", "..rrrrrrrrrrrrr", "..rrrrrrrrrrrrr", "..rrrrrrrrrrrrr", "...kkk.....kkk.", "...kyk.....kyk.", "...kkk.....kkk."];
const WAGON_KID = KID.slice(0, 6).map((f) => stamp(stamp(blank(26, 15), f, 16, 0), WAGON.map((r) => r.slice(1)), 0, 7));
// The handle from the back hand down to the wagon's front.
const WAGON_PULL = WAGON_KID.map((g) => dots(g, [[17, 9, "k"], [16, 10, "k"], [15, 10, "k"], [14, 11, "k"]]));
// The presents by the tree: the tricycle and the wagon on their own (no maker's mark).
const TRIKE = ["......kk.....", ".......k.....", ".rrrr..k.....", "..r..r.k.....", "...r..rk.....", "....rrr..kkk.", ".kk.....k...k", "k..k....k.y.k", "k..k....k...k", ".kk......kkk."];
const BOW = ["..y.y..", "...y..."];
const WAGON_GIFT = stamp(WAGON, BOW, 5, 0);

// A fireplace with its mantel, 14 × 11: bare (0), two stockings hung from
// the shelf, one for each child (1), the stockings full: a toy and an
// orange at their tops (2). The sleigh family's stops: the child hangs them
// (from 0), Santa fills them (from 1).
const HEARTH = [
  "aaaaaaaaaaaaaa", ".bbbbbbbbbbbb.", ".qhqhqhqhqhqh.", ".hq........qh.", ".qh.kkkkkk.hq.", ".hq.kkkkkk.qh.",
  ".qh.kkkkkk.hq.", ".hq.kkkkkk.qh.", ".qh.kbbbbk.hq.", ".hq.kkkkkk.qh.", "llllllllllllll",
];
const STOCKING = (top, ink) => [top, "nnn", "nnn", "rrr", "rrr", "rrr", "rrrr", "rrrr"].map((r, i) => (i ? r.replace(/r/g, ink) : r).padEnd(4, "."));
const FIREPLACE = [HEARTH, ...[[".k", ".k"], ["ecy", "ycr"]].map(([a, b]) => stamp(stamp(HEARTH, STOCKING(a, "r"), 2, 2), STOCKING(b, "e"), 8, 2))];
const BARE = 0, HUNG = 1, FULL = 2;

// Cookies and a glass of milk on a plate, 12 × 6: for Santa (0), eaten (1).
const PLATE = [
  ["........g..g", "........gnng", ".pp.pp..gnng", "plpplpp.gnng", "iiiiiiii.gg.", ".iiiiii....."],
  ["........g..g", "........g..g", "..p.....g..g", "plp..p..gnng", "iiiiiiii.gg.", ".iiiiii....."],
];
// Two cakes cooling in their tins, 22 × 6, and under a checked cloth.
const CAKE = ["..pppppp..", ".pccccccp.", "pppppppppp", "pppppppppp", "iiiiiiiiii", ".iiiiiiii."];
const CAKES = [
  stamp(stamp(blank(22, 6), CAKE, 0, 0), CAKE, 12, 0),
  stamp(blank(22, 6), ["..rnrnrnrnrnrnrnrnrn..", ".rnrnrnrnrnrnrnrnrnrn.", "rnrnrnrnrnrnrnrnrnrnrn", "nrnrnrnrnrnrnrnrnrnrnr", "iiiiiiiiii..iiiiiiiiii", ".iiiiiiii....iiiiiiii."], 0, 0),
];
// Carried: the cake tin, the mixing bowl with its spoon.
const TIN = [".pppppp.", "pccccccp", "iiiiiiii", ".iiiiii."];
const BOWL = ["......b.", "..mmmb..", "uuuuuuuu", ".uuuuuu.", "..uuuu.."];
const STEAM = [".i.", "i..", ".i.", "..i", ".i."];
// The lights along the eaves, a 16 × 5 tile: a sagging wire with four bulbs, off (0) and lit (1, with a halo). Steady.
const BULB_X = [1, 5, 9, 13];
const LIGHTS = [["d", "7", "6", "u"], ["1", "2", "3", "4"]].map((ink, lit) => {
  let g = ["kkk..........kkk", "...kk......kk...", ".....kkkkkk.....", "................", "................"];
  BULB_X.forEach((x, i) => {
    const y = i === 0 || i === 3 ? 1 : 3;
    g = dots(g, [[x, y, ink[i]], [x + 1, y, ink[i]], [x, y + 1, ink[i]], [x + 1, y + 1, ink[i]]]);
    if (lit) g = dots(g, [[x - 1, y, "5"], [x + 2, y, "5"], [x, y + 2, "5"], [x + 1, y + 2, "5"]].filter(([px, py]) => g[py] && g[py][px] === "."));
  });
  return g;
});

const XU = (frames, o = {}) => ({ frames, pal: XU_PAL, ...o });
const snowOf = (frames) => XU(snowTop(frames, { rel: true }), { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, XU(people(who))], [`${who}Snow`, snowOf(people(who))]])),
  santa: XU(SANTA), santaSnow: snowOf(SANTA),
  trike: XU(tint(TRIKE_RIDE, PEOPLE.kid[1])), trikeSnow: snowOf(tint(TRIKE_RIDE, PEOPLE.kid[1])),
  wagonKid: XU(tint(WAGON_PULL, PEOPLE.kid[1])), wagonKidSnow: snowOf(tint(WAGON_PULL, PEOPLE.kid[1])),
  fireplace: XU(FIREPLACE), plate: XU(PLATE), trikeGift: XU([TRIKE]), wagonGift: XU([WAGON_GIFT]),
  cakes: XU(CAKES), tin: XU([TIN]), bowl: XU([BOWL]), steam: XU([STEAM], { ring: false }), lights: XU(LIGHTS, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
const XU_TREE = { stage: 3, topper: "star", lightColours: ["r", "y", "v", "i"], baubles: ["r", "y", "u"] }; // i: the family's light green, never its fir green
const GIFTS = [["r", "y"], ["e", "n"], ["u", "y"]];
function weatherOf(ctx) {
  const f = ctx.family;
  return { covered: f === "rain" || f === "storm" || f === "snow", steam: !(ctx.band === "warm" || ctx.band === "hot"), storm: f === "storm" };
}
// What stands by the tree: toys left out (taken: in a child's hands now).
const presents = (taken) => ["trike", "wagon", "gift", "gift", "plate"].filter((k) => k !== taken);
// n: the sequence of the window (0, 1, …): the tricycle or the wagon in turn.
function plan(ctx, n = 0) {
  const eve = evening(ctx), small = smallHours(ctx);
  // stockings: what every fireplace shows as the sequence starts (null: none yet)
  if (ctx.part === "lead" && (ctx.daysToDay || 2) >= 2) return { scene: eve ? "lights" : "baking", stockings: null, under: [] };
  if (ctx.part === "lead" && small) return { scene: "baking", stockings: null, under: [] };
  if (ctx.part === "lead" && !eve) return { scene: "stockings", stockings: BARE, under: ["plate"], plate: 0 };
  if ((eve && ctx.part === "lead") || small) return { scene: "santa", stockings: HUNG, under: ["plate"], plate: 0 };
  if (eve) return { scene: "lights", stockings: FULL, under: presents(null), plate: 1 };
  const toy = weatherOf(ctx).storm || n % 2 ? "wagon" : "trike";
  return { scene: "morning", stockings: FULL, under: presents(null), plate: 1, toy };
}

// ---- the scenery: the tree, the lights, the cakes, the stockings, what is by the tree
// The fireplaces: none on the tree's card, none on the card of what stands
// by the tree (it is placed first, for the longest list of the show).
const STOPS = (run, S, from) => ({ sprite: S.fireplace, id: "stockings", from, n: 2, ms: 1300, avoid: run.xuKeep || [] });
function underList(S, keys, plate) {
  let g = 0;
  return keys.map((k) => (k === "plate" ? { sprite: S.plate, frame: plate } : k === "gift" ? giftArt(...GIFTS[g++ % 3]) : S[`${k}Gift`]));
}
function scenery(run, ctx, p) {
  const S = sprites(), tree = treeOn(run, XU_TREE);
  const under = p.under.length && tree ? giftsUnder(run, tree, underList(S, p.under, p.plate), { room: underList(S, presents(null), 1) }) : null;
  run.xuKeep = [tree, under].filter((d) => d && !d.dead).map((d) => d.data.el); // the tree's card, the presents' card
  const free = (c) => !run.xuKeep.includes(c.el);
  const upper = upperCards(DECOR.forDecor(run.owner), 120, 0.8);
  if (!run.xuLights) {
    const els = (run.xuLightEls = upper.filter(free).slice(0, 2).map((c) => c.el));
    run.xuLights = edgeStrip(run, "house-lights", { h: S.lights.h, sink: 2, inset: 8, sprite: () => S.lights, frames: (box) => (lampsLit(box.ctx) ? 1 : 0), pick: (cards) => cards.filter((c) => els.includes(c.el)) });
  }
  if (p.scene === "baking" && !run.xuCakes) {
    const c = upper.find((k) => free(k) && !run.xuLightEls.includes(k.el)) || upper.find(free);
    if (c) run.xuCakes = run.decorate({
      id: "cakes", zone: "top-left", w: S.cakes.w, h: S.cakes.h, inset: 18, sink: 2, data: { el: c.el, frame: weatherOf(ctx).covered ? 1 : 0 },
      pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
      draw: (box) => { box.el.innerHTML = frameHtml(S.cakes, box.data.frame, 0, 0, { foot: true, attrs: "data-cakes" }); },
    });
  }
  // the fireplaces where a walker can reach them: room for Santa, the tallest
  if (p.stockings != null) bringerStops(run, STOPS(run, S, Math.min(p.stockings, HUNG)), { frame: p.stockings, n: p.stockings === BARE ? 0 : 2, h: S.santa.h });
  return tree;
}

// ---- the people
const FIT = { kid: { umbrella: [2, -18], mouth: [4, 10], glow: 70 }, adult: { umbrella: [4, -16], mouth: [6, 10], glow: 80 }, santa: { umbrella: [8, -14], mouth: [8, 12], glow: 96 } };
const HOLD = { tin: [12, 14], bowl: [10, 12] };
function dress(run, el, look, who, fit, prop) {
  const S = sprites();
  LOOKS.dress(run, el, look, { umbrella: fit.umbrella, strips: { snow: S[`${who}Snow`] }, glow: fit.glow, mouth: fit.mouth });
  if (prop) run.wear(el, S[prop], HOLD[prop][0], HOLD[prop][1], prop);
}
// A follower's frame from its movement on the trail: walking, jumping or standing.
function trailPose(run, s, m) {
  const f = Math.abs(m.dy) > 1.5 ? 4 : Math.abs(m.dx) > 0.3 ? -1 : STAND;
  if (s.frame === f) return;
  s.frame = f;
  if (s.loops) s.loops.forEach((a) => a.cancel());
  s.loops = null;
  const imgs = [...s.el.querySelectorAll("img.st")];
  if (f < 0) s.loops = imgs.map((img) => run.loop(img, s.w, s.cycle, 4));
  else imgs.forEach((img) => { img.style.transform = `translateX(${-f * s.w}px)`; });
}
// The parent over the cards, the child on the trail behind (o.props: what each carries).
// Every card-tied pass starts once scrolling has settled and no dialog is open.
async function pair(run, ctx, who, o = {}) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), cycle = o.cycle || 480;
  const p = cardPass(run, { sprite: S[who], name: "parent", side: run.xuSide, look, speed: o.speed, cycle, dress: (el) => dress(run, el, look, who, FIT.adult, o.props && o.props[0]) });
  const lead = actorNamed(run, "parent"), kid = run.actor(S.kid, "kid");
  dress(run, kid, look, "kid", FIT.kid, o.props && o.props[1]);
  if (lead && o.tick) follow(run, lead, o.tick);
  return Promise.all([p, followTrail(run, lead, [{ el: kid, lag: 950, cycle: cycle / (look.hurry ? LOOKS.HURRY : 1), frame: null, loops: null }], { pose: (s, m) => trailPose(run, s, m) })]);
}

// ---- the scenes
async function baking(run, ctx) {
  const S = sprites(), w = weatherOf(ctx), d = run.xuCakes;
  if (d && !d.dead && d.data.frame !== (w.covered ? 1 : 0)) { d.data.frame = w.covered ? 1 : 0; DECOR.redraw(d); }
  const steam = () => {
    const box = d && !d.dead && firstBox(d);
    if (box && !w.covered && w.steam && box.card.room >= 40) for (let k = 0; k < 4; k++) rise(run, box.el, S.steam, 6 + k * 12, 0, { up: 14, ms: 1600, delay: k * 300 });
  };
  steam();
  await pair(run, ctx, "parent", { props: ["tin", "bowl"], speed: 60 });
  steam();
  await run.sleep(1400);
}
async function lights(run, ctx) {
  await pair(run, ctx, "walker", { speed: 40, cycle: 640 });
  await run.sleep(1600);
}
async function stockings(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx);
  if (!(await run.settle(1500))) return;
  await bringerPass(run, {
    sprite: S.kid, name: "kid", look, side: run.xuSide, speed: 58, frames: { walk: 4, jump: 4, slip: 5, stand: STAND, give: 4 },
    wear: { umbrella: FIT.kid.umbrella, strips: { snow: S.kidSnow }, glow: FIT.kid.glow, mouth: FIT.kid.mouth },
    stops: STOPS(run, S, BARE),
  });
  await run.sleep(1500);
}
async function santa(run, ctx, p, tree) {
  const S = sprites(), look = LOOKS.of(ctx);
  if (!(await run.settle(1500))) return;
  const r = await bringerPass(run, {
    sprite: S.santa, name: "santa", look, side: run.xuSide, speed: 56, frames: SANTA_FRAMES,
    wear: { umbrella: FIT.santa.umbrella, strips: { snow: S.santaSnow }, glow: FIT.santa.glow, mouth: FIT.santa.mouth },
    stops: STOPS(run, S, HUNG),
  });
  // a scroll hopped him out before he had been round: nothing has happened yet
  if (run.dead || !r.done) return;
  // he has been: the cookie bitten, the glass empty, the presents by the tree
  if (tree && !tree.dead) giftsUnder(run, tree, underList(S, presents(null), 1));
  if (!(await run.sleep(1500))) return;
  await sleighPass(run, { look, dir: r.dir, rider: SANTA_RIDER, pal: XU_PAL, gifts: GIFTS.map((g) => giftArt(...g)) });
  await run.sleep(1200);
}
async function morning(run, ctx, p, tree) {
  const S = sprites(), look = LOOKS.of(ctx), who = p.toy === "trike" ? "trike" : "wagonKid";
  if (tree && !tree.dead && (await run.sleep(900))) giftsUnder(run, tree, underList(S, presents(p.toy), 1), { room: underList(S, presents(null), 1) }); // a child takes it
  if (!(await run.settle(1500))) return;
  await cardPass(run, {
    sprite: S[who], name: "kid", side: run.xuSide, look, speed: who === "trike" ? 74 : 56, cycle: who === "trike" ? 360 : 480,
    dress: (el) => dress(run, el, look, who, who === "trike" ? { ...FIT.kid, umbrella: [4, -18] } : { ...FIT.kid, umbrella: [34, -18], mouth: [-6, 10] }),
  });
  if (tree && !tree.dead) giftsUnder(run, tree, underList(S, presents(null), 1), { room: underList(S, presents(null), 1) }); // put back by the tree
  await run.sleep(1400);
}
const SCENES = { baking, lights, stockings, santa, morning };

// ---- one sequence
async function christmasUs(run, ctx) {
  const n = run.xuN || 0;
  run.xuN = n + 1;
  run.xuSide = -(run.xuSide || -1); // alternate the side
  const p = plan(ctx, n);
  if (!(await run.settle(1500))) return;
  const tree = scenery(run, ctx, p);
  await SCENES[p.scene](run, ctx, p, tree);
}

defineSeason({
  id: "christmas-us",
  name: "Christmas (United States)",
  since: "0.2.8",
  about: "American children hang stockings by the fireplace on Christmas Eve and leave cookies and milk for Santa Claus. In the morning the stockings are full and the presents wait by the tree.",
  cultures: ["usa"],
  date: DATE.fixed(12, 25),
  region: "nationwide",
  parts: { lead: { days: 2 }, after: { days: 0 } },
  snowCaps: true,
  play: christmasUs,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "a child", select: '[data-sf-actor="kid"]' },
    decor: { name: "the tree", id: "tree", min: 1 },
  },
  internals: {
    ART, XU_PAL, PEOPLE, KID, ADULT, SANTA, SANTA_FRAMES, SANTA_RIDER, TRIKE_RIDE, WAGON_PULL, TRIKE, WAGON_GIFT, FIREPLACE, PLATE, CAKES, TIN, BOWL, LIGHTS,
    XU_TREE, GIFTS, BARE, HUNG, FULL, STAND, plan, weatherOf, presents, people, sprites,
  },
});
} // end of the show's own code
}

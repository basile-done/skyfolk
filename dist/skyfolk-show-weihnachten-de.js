// Skyfolk 0.3.0, show file "weihnachten-de": built from src/seasons/weihnachten-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "weihnachten-de";
export const helpers = ["sleigh","trail","tree"];
export default function (K) {
"use strict";
const { $, CALENDAR, DATE, DECOR, LOOKS, PAL, SEASONS, actorNamed, blank, breath, bringerPass, bringerStops, cardPass, castPass, defineSeason, dots, evening, firstBox, followTrail, fr, frameHtml, giftArt, giftsUnder, glowHtml, lampsLit, lazyArt, line, out, puff, px, rise, shown, smallHours, snowTop, sweat, treeDress, treeOn, upperCards, wrapsOn } = K;
{ // the show's own code
// weihnachten-de: Weihnachten, Christmas in Germany, 24–26 Dec (lead-up 22–23 Dec: the Advent wreath with its four candles lit at dusk, a calendar door opened each morning, biscuits baked, the Barbara branch in bud; the 24th: the last door, the branch in bloom, the tree dressed in the afternoon, then the children wait at the closed door until it opens on the lit room and the presents, and sing; sausages and potato salad later; the 25th: the roast goose; the 26th: a walk past the tree)
//
// A household story; every card is a room of the house. Only what the
// sources record (their ids in the show's research notes): the wreath of
// green branches with four candles and the calendar of 24 doors (s94, s92),
// the baking (s92, s93, s94), the tree dressed with candles and baubles on
// the afternoon of the 24th (s93, s92), the children waiting at the closed
// door until the candles are lit, the door opening, the singing, the
// presents (s92), sausages and potato salad (s92, s93), the roast goose on
// the 25th (s92, s93), the tree that stays (s92), the Barbara branch in
// bloom on the 24th (s86, s87). The gift-bringer is never seen: the closed
// door and the lit room carry it. On the tree's top the blown-glass spire
// tip, silvered, set on as the tree is dressed (s111, s112, s115). At dusk on
// the 24th the small hand bell rings inside the closed room before the door
// opens (s105, s106, s107, s108): nobody is seen ringing it, a small bell
// shape rises softly by the door and fades, no flash and no sound. No crib
// (none is recorded for Germany yet), no church, no text, no numbers.
//
// The story, by part and phase (plan() decides; the unit tests pin it down):
//   lead, 22–23 Dec: in the small hours a parent walks quietly past; at
//     dawn and in the morning a child opens the day's calendar door (the
//     sleigh family's bringerPass with a stop at the calendar; the door
//     stays open for the rest of the day); in the afternoon the parent
//     carries a tray of biscuits, a child follows, a tray cools on a card;
//     from dusk the parent lights the wreath's four candles one by one (once
//     that has begun: the parent and a child stroll past the lit wreath).
//   day, 24 Dec: the quiet walk in the small hours; the last door at dawn
//     and in the morning; in the afternoon the parent dresses the bare tree
//     beside the closed door (candles, baubles); from dusk two children wait
//     at the door, light under it; the little bell rings in the room, and the
//     door opens on the lit room: the
//     presents stand by the tree and they sing (once the door has opened:
//     the wrappings, the supper carried in).
//   day, 25 Dec: in the small hours (the Eve's night) the supper; else the
//     parent carries the roast goose to the table, a child follows.
//   day, 26 Dec: the family walks over the cards past the tree.
// Weather (LOOKS on every walker, weatherOf() for the rest): umbrellas in
// rain and storm, snow on heads and on the tree, lantern glow at night and
// in fog, a hurry in storms, one slip on ice, breath in a frost, sweat in
// the heat; the biscuits under a cloth in rain, storm and snow; steam only
// below the warm band, and not in rain, storm or snow; the candles burn at dusk, at night and in fog, steady;
// a short wait at the door in a storm.

// ---- art
const WD_PAL = {
  ...PAL,
  f: "#ffd98a", x: "#f08a2c", c: "#d9a55b", q: "#9b3b2a", m: "#e9d58e", z: "#a8622a", j: "#2b6b37", i: "#b9bcc2", p: "#f6c9d4", h: "#cfe3a6", t: "#c8323c",
}; // f warm light, x flame, c biscuit, q sausage, m potato salad, z roast, j dark fir, i tin, p blossom pink, h bud green, t candle red
// Template capitals → palette letters ({ C: "r", … }); unknown capitals clear.
const tint = (frames, map) => frames.map((g) => g.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));

// A child, 10 × 14, facing right: B bobble, C cap, W scarf, P coat, L
// trousers. Front hand (7, 8). Frames: walk 0–3, jump 4, slip 5, stand 6, reach 7.
const K_TOP = ["....BB....", "...CCCC...", "..CCCCCC..", "..ssssss..", "..ssssks..", "...ssss...", "..WWWWWW..", "..PPPPPPs.", "..PPPPPP..", "...LLLL..."];
const K_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".kk....kkk"], ["...LLL....", "...LL.....", "...kkk...."], ["..LL..LL..", "..LL...LL.", "..kk...kkk"], ["....LLL...", "....LL....", "....kkk..."],
  [".LL...LL..", ".kk....kk.", ".........."], ["LL......LL", "LL......LL", "kk......kk"], ["..LL..LL..", "..LL..LL..", ".kkk..kkk."], ["..LL..LL..", "..LL..LL..", ".kkk..kkk."],
];
const K_ARMS = [{}, { 7: "..PPPPPPP.", 8: ".sPPPPP..." }, {}, { 7: "..PPPPPPP.", 8: ".sPPPPP..." }, { 6: "s.WWWWWW.s", 7: ".PPPPPPPP." }, { 7: "sPPPPPPPPs", 8: "...PPPP..." }, {}, { 5: "...ssss..s", 6: "..WWWWWWP.", 7: "..PPPPPP.." }];
const KID = K_LEGS.map((legs, i) => [".".repeat(10), ...fr(K_TOP, K_ARMS[i]), ...legs]);
// The parent, 12 × 17: H hair, J jumper, L trousers. Front hand (9, 8).
const A_TOP = ["....HHHH....", "...HHHHHH...", "...Hsssss...", "...Hsssks...", "....ssss....", "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJs..", "..sJJJJJJ...", "...JJJJJJ...", "...JJJJJJ...", "...LLLLLL..."];
const A_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".kk......kkk"], ["....LLLL....", "....LLL.....", "....LL......", "....kkk....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..kk.....kkk"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....kkk...."],
  ["..LL...LL...", ".LL.....LL..", ".kk......kk.", "............"], [".LL......LL.", "LL........LL", "kk........kk", "............"],
];
const A_STAND = ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..kkk..kkk.."];
const A_ARMS = [{}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." }, {}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." }, { 5: ".s.JJJJJJ.s.", 6: "..JJJJJJJJ.." }, { 7: "sJJJJJJJJJJs", 8: "...JJJJJJ..." }, {}, { 4: "....ssss..s.", 5: "...JJJJJJ.J.", 6: "..JJJJJJJJ..", 7: "..JJJJJJJ..." }];
const ADULT = [...A_LEGS, A_STAND, A_STAND].map((legs, i) => [".".repeat(12), ...fr(A_TOP, A_ARMS[i]), ...legs]);
const PEOPLE = {
  kid: [KID, { B: "n", C: "r", W: "y", P: "u", L: "a" }],
  kid2: [KID, { B: "y", C: "e", W: "r", P: "j", L: "k" }],
  parent: [ADULT, { H: "a", J: "d", L: "k" }],
};
const people = (who) => tint(PEOPLE[who][0], PEOPLE[who][1]);
const STAND = 6, REACH = 7;

// The Advent wreath, 18 × 9: four red candles on a ring of fir; frame n: n candles burning (steady flames).
const CANDLE_X = [2, 6, 10, 14]; // evenly spaced, so the outline leaves light between them
const WREATH = [0, 1, 2, 3, 4].map((n) => {
  let g = ["..................", "..................", "..t...t...t...t...", "..t...t...t...t...", "..t...t...t...t...", ".jjeejjeejjeejjee.", "jeejrejjeejrejjeej", "jjeejjreejjeerjjej", ".jjeejjeejjeejjee."];
  CANDLE_X.forEach((x, i) => { g = dots(g, i < n ? [[x, 0, "y"], [x, 1, "x"]] : [[x, 1, "k"]]); });
  return g;
});
// The Advent calendar, 21 × 16: a hanging board with 24 small doors (6 × 4);
// frame n: n doors open (in a fixed, scattered order), dark with a sweet in.
const CAL_ORDER = [8, 15, 2, 20, 11, 5, 17, 0, 22, 13, 7, 3, 18, 10, 23, 1, 14, 6, 21, 9, 4, 16, 12, 19];
const CALENDAR = Array.from({ length: 25 }, (_, n) => {
  let g = ["..........a..........", ".........a.a.........", ...Array.from({ length: 13 }, () => "b" + "w".repeat(19) + "b"), "b".repeat(21)];
  g[2] = "b".repeat(21);
  const open = new Set(CAL_ORDER.slice(0, n));
  for (let k = 0; k < 24; k++) {
    const x = 2 + 3 * (k % 6), y = 4 + 3 * Math.floor(k / 6), ink = open.has(k) ? ["k", "k", "k", "y"] : Array(4).fill(["r", "e", "y"][k % 3]);
    g = dots(g, [[x, y, ink[0]], [x + 1, y, ink[1]], [x, y + 1, ink[2]], [x + 1, y + 1, ink[3]]]);
  }
  return g;
});
// The Barbara branch, 11 × 17: bare cherry twigs in a vase, in bud (0) and in bloom (1).
const TWIGS = ["...........", ".a......a..", "..a..a..a..", "..a..a.a...", "a..a.a.a...", ".a.a.aa..a.", "..aa.a..a..", "...a.a.a...", "...aaaa....", "....aa.....", "....aa.....", "...vuuu....", "..vuuuuu...", "..vuuuuu...", "..vuuuuu...", "...uuuu....", "...uuuu...."];
const BUDS = [[1, 1], [8, 1], [5, 2], [0, 4], [9, 5], [7, 3], [3, 4], [8, 6], [2, 2]];
const BARBARA = [dots(TWIGS, BUDS.map(([x, y]) => [x, y, "h"])), dots(TWIGS, BUDS.flatMap(([x, y]) => [[x - 1, y, "p"], [x + 1, y, "p"], [x, y - 1, "p"], [x, y, "n"]]).filter(([x, y]) => x >= 0 && TWIGS[y] && TWIGS[y][x] !== "u"))];
// Star biscuits cooling on a tray, 19 × 5, and under a tea towel.
const TIN = ["iiiiiiiiiiiiiiiiiii", ".iiiiiiiiiiiiiiiii."];
const BISCUITS = [[".c...c...c...c...c.", "ccc.ccc.ccc.ccc.ccc", ".c...c...c...c...c.", ...TIN], [".wwwwwwwwwwwwwwwww.", "uuuuuuuuuuuuuuuuuuu", "wwwwwwwwwwwwwwwwwww", ...TIN]];
// The supper, 22 × 7: two sausages on a plate, a bowl of potato salad (plain dishes).
const SUPPER = ["..............mmmm....", "............mmemmmem..", "...........mmmmmmmmmm.", ".qqqqq.....uuuuuuuuuuu", "..qqqqqq....uuuuuuuuu.", "nnqqqnnnnn...uuuuuuu..", ".nnnnnnnn.....uuuuu..."];
// The roast goose on its platter, 18 × 8 (no head, no garnish).
const GOOSE = ["......zzzzz.......", "....zzczzzzzz.....", "...zzzzzzzczzzz...", "..zzzzzzzzzzzzzzn.", "..zzzzzzzzzzzzzz..", "..nzzzzzzzzzzzzn..", ".nnnnnnnnnnnnnnnn.", "..nnnnnnnnnnnnnn.."];
// The door to the room with the tree, 15 × 24: closed (0), closed with the
// candles lit behind it (1: light under it and at the keyhole), open (2).
const DOOR = [0, 1, 2].map((f) => Array.from({ length: 24 }, (_, y) => Array.from({ length: 15 }, (_, x) => {
  if (y === 0 || y === 23 || x === 0 || x === 14) return "a";
  if (f === 2) return x < 3 && y < 22 ? "b" : "f";
  if (y === 22) return f ? "f" : "k";
  if (x === 12 && (y === 12 || y === 15)) return y === 12 ? "y" : f ? "f" : "k"; // the handle, the keyhole
  if (x < 3 || x > 11 || !((y >= 3 && y <= 10) || (y >= 13 && y <= 20))) return "b";
  return x === 3 || x === 11 || y === 3 || y === 10 || y === 13 || y === 20 ? "a" : "l"; // two panels
}).join("")));
const OPEN = 2, LIT = 1, SHUT = 0;
// Carried: a tray of biscuits, the bowl, the platter. A note (the singing), steam.
const TRAY = [".c..c..c..", "cccccccccc", "iiiiiiiiii"];
const BOWL = ["..mmmm..", ".mmemme.", "uuuuuuuu", ".uuuuuu.", "..uuuu.."];
const PLATTER = ["....zzzz......", "..zzzzczzz....", ".zzzzzzzzzzn..", ".zzzzzzzzzz...", "nnnnnnnnnnnnnn", ".nnnnnnnnnnnn."];
const SPACE = blank(7, 7); // a present's place, kept clear until the door opens (18 × 18, like the tree family's gift)
// The little bell rung in the closed room, 5 × 6 (never with a hand to it).
const BELL = ["..a..", ".yyy.", ".yyy.", "yyyyy", "yyyyy", "..a.."];
const NOTE = ["..kk.", "..k.k", "..k..", "..k..", "kkk..", "kkk..", ".k..."];
const STEAM = [".i.", "i..", ".i.", "..i", ".i."];

const WD = (frames, o = {}) => ({ frames, pal: WD_PAL, ...o });
const snowOf = (frames) => WD(snowTop(frames, { rel: true }), { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, WD(people(who))], [`${who}Snow`, snowOf(people(who))]])),
  wreath: WD(WREATH), calendar: WD(CALENDAR), barbara: WD(BARBARA), biscuits: WD(BISCUITS), supper: WD([SUPPER]), goose: WD([GOOSE]), door: WD(DOOR),
  tray: WD([TRAY]), bowl: WD([BOWL]), platter: WD([PLATTER]), space: WD([SPACE]), note: WD([NOTE]), bell: WD([BELL]), steam: WD([STEAM], { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// Candles and baubles, and the blown-glass spire tip on top: a thin point over a silvered bulb (S silver, W its shine).
const WD_SPIRE = ["..W..", "..S..", ".SWS."];
const WD_TREE = { topper: WD_SPIRE, pal: { S: "#c3c8d2", W: "#f4f6fb" }, lights: "candles", baubles: ["r", "y", "n"] };
const GIFTS = [["r", "y"], ["e", "n"], ["u", "y"]];
// What stands in the free top corners, in this order, per day (-1 the lead-up, 0–2 the 24th–26th).
const WANT = { "-1": ["wreath", "calendar", "barbara", "biscuits"], 0: ["wreath", "barbara", "calendar", "supper"], 1: ["wreath", "barbara", "goose", "supper"], 2: ["wreath", "barbara"] };
function weatherOf(ctx) {
  const f = ctx.family;
  return { covered: f === "rain" || f === "storm" || f === "snow", steam: !(ctx.band === "warm" || ctx.band === "hot"), rush: f === "storm" || f === "exceptional" };
}
const dayOf = (ctx) => (ctx.part === "day" ? Math.min(2, ctx.dayIndex || 0) : -1);
// st: what has already been seen this window (wreathLit: the wreath's
// lighting has begun; opened: the door has opened). door: the calendar's
// door of the day (the day of the month); doors: how many stand open as the
// sequence starts (the day's from the morning's opening on); tree: its
// stage (null: none); entry: the door's frame (null: none); under: what is
// by the tree.
function plan(ctx, st = {}) {
  const eve = evening(ctx), small = smallHours(ctx), early = small || ctx.phase === "dawn" || ctx.phase === "morning", day = dayOf(ctx);
  const door = day < 0 ? 24 - Math.max(1, Math.min(2, ctx.daysToDay || 1)) : day === 0 ? 24 : null;
  const base = { day, bloom: day >= 0, tree: day >= 0 ? 3 : null, entry: null, under: null, door, doors: door == null ? null : early ? door - 1 : door };
  if (day < 0) {
    if (small) return { ...base, scene: "quiet" };
    if (eve) return { ...base, scene: st.wreathLit ? "candles" : "wreath" };
    return { ...base, scene: early ? "calendar" : "baking" };
  }
  if (day === 0) {
    if (eve) return st.opened ? { ...base, scene: "supper", entry: OPEN, under: "wraps" } : { ...base, scene: "door", entry: LIT };
    if (small) return { ...base, scene: "quiet", tree: 0 };
    return early ? { ...base, scene: "calendar", tree: 0 } : { ...base, scene: "dressing", tree: 0, entry: SHUT };
  }
  if (day === 1) return smallHours(ctx) ? { ...base, scene: "supper", entry: OPEN, under: "wraps" } : { ...base, scene: "goose", under: "wraps" };
  return { ...base, scene: "walk" };
}

// ---- the scenery
const giftList = () => GIFTS.map((g) => giftArt(...g));
// Where things stand this window (once): the tree's card and, on the Eve,
// the presents' card kept free (their places put down now, clear, by the
// tree family, which chooses the card), the door, when it is drawn this
// window, on the tree's card when it is wide enough (else another), the
// rest in the free top corners in WANT's order.
function layout(run, tree, day, door) {
  const cards = upperCards(DECOR.forDecor(run.owner), 100, 0.8), keep = [], out = { door: null };
  if (tree) {
    const tc = DECOR.forDecor(run.owner).find((c) => c.el === tree.data.el);
    keep.push(tree.data.el);
    if (day === 0) {
      const u = giftsUnder(run, tree, GIFTS.map(() => sprites().space), { room: giftList() });
      run.wd.under = u;
      if (u && !keep.includes(u.data.el)) keep.push(u.data.el);
    }
    if (door) {
      const dc = tc && tc.width >= 230 ? tc : cards.find((k) => !keep.includes(k.el) && k.width >= 120);
      if (dc) { out.door = dc.el; if (!keep.includes(dc.el)) keep.push(dc.el); }
    }
  }
  const slots = cards.filter((c) => !keep.includes(c.el)).flatMap((c) => (c.width >= 200 ? [{ el: c.el, zone: "top-left" }, { el: c.el, zone: "top-right" }] : [{ el: c.el, zone: "top-left" }]));
  WANT[day].forEach((id, i) => { out[id] = slots[i] || null; });
  return out;
}
// One of the show's things in its corner (made once per window). frame(box) → its frame; glow(box, f) → a glow's size, or 0.
function prop(run, id, o = {}) {
  const W = run.wd, sp = sprites()[id], at = id === "door" ? W.at.door && { el: W.at.door, zone: "centre-top" } : W.at[id];
  if (W[id]) return W[id].dead ? null : W[id];
  if (!at) return null;
  return (W[id] = run.decorate({
    id, zone: at.zone, at: 0.42, w: sp.w, h: sp.h, inset: 14, sink: 2, data: { el: at.el, f: 0, ...o.data },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const f = o.frame ? o.frame(box) : box.data.f, g = o.glow ? o.glow(box, f) : 0;
      box.el.innerHTML = (g ? glowHtml(g, box.w / 2, o.gy ? o.gy(box) : box.h / 2) : "") + frameHtml(sp, f, 0, 0, { foot: true, style: "z-index:1", attrs: `data-wd="${id}" data-frame="${f}"` }); // over its glow
    },
    // settles in place from its foot, never above its box (a box lowered
    // onto a stand-in card has its top on the keep-clear line)
    grow: (box) => { box.el.style.transformOrigin = "50% 100%"; return run.fx(box.el, SETTLE, { duration: 500, easing: "ease-out" }); },
  }));
}
const SETTLE = [{ transform: "scale(.6)", opacity: 0 }, { transform: "scale(1.08,.92)", opacity: 1, offset: 0.7 }, { transform: "scale(1,1)", opacity: 1 }];
// Change a thing's data and redraw it, with a soft dip when it was on view.
function setProp(run, d, data) {
  if (!d || d.dead || Object.keys(data).every((k) => d.data[k] === data[k])) return;
  Object.assign(d.data, data);
  DECOR.redraw(d);
  if (d.g && d.boxes.size) run.fx(d.g, [{ opacity: 0.3, offset: 0 }], { duration: 300, easing: "ease-out" });
}
const candlesLit = (box) => (box.data.lit != null ? box.data.lit : lampsLit(box.ctx) ? 4 : 0);
function scenery(run, ctx, p) {
  const W = run.wd;
  const tree = p.tree != null ? treeOn(run, { ...WD_TREE, stage: p.tree }) : null;
  if (!W.at) W.at = layout(run, tree, p.day, p.day === 0 || p.entry != null);
  if (tree && p.tree > tree.data.stage && p.scene !== "dressing") treeDress(run, tree, p.tree);
  prop(run, "wreath", { frame: candlesLit, glow: (box, f) => (f ? 26 : 0), gy: () => 9 });
  setProp(run, prop(run, "barbara"), { f: p.bloom ? 1 : 0 });
  if (p.day <= 0) setProp(run, prop(run, "calendar", { frame: (box) => box.data.open, data: { open: p.doors } }), { open: p.doors });
  if (p.scene === "baking") setProp(run, prop(run, "biscuits"), { f: weatherOf(ctx).covered ? 1 : 0 });
  if (p.entry != null) setProp(run, prop(run, "door", { glow: (box, f) => (f === OPEN ? 56 : 0) }), { f: p.entry });
  if (tree && p.under === "wraps") {
    giftsUnder(run, tree, []);
    wrapsOn(run, { tree, cards: 1 });
  }
  return tree;
}
function steam(run, d, n = 4) {
  const box = d && !d.dead && firstBox(d), S = sprites();
  if (box && box.card.room >= 40 && DECOR.state === "shown") for (let k = 0; k < n; k++) rise(run, box.el, S.steam, box.w * (0.25 + 0.5 * (k / n)), 2, { up: 12, ms: 1600, delay: k * 300, dx: 3 });
}

// ---- the people
const FIT = { kid: { umbrella: [2, -18], mouth: [4, 10], glow: 70 }, adult: { umbrella: [4, -16], mouth: [6, 10], glow: 80 } };
const HOLD = { tray: [14, 14], bowl: [16, 13], platter: [12, 10] };
const wearOf = (who) => { const S = sprites(), fit = who === "parent" ? FIT.adult : FIT.kid; return { umbrella: fit.umbrella, strips: { snow: S[`${who}Snow`] }, glow: fit.glow, mouth: fit.mouth }; };
function dress(run, el, look, who, prop) {
  LOOKS.dress(run, el, look, wearOf(who));
  if (prop) run.wear(el, sprites()[prop], HOLD[prop][0], HOLD[prop][1], prop);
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
// The parent over the cards (carrying o.prop), the children on its trail behind.
async function family(run, ctx, kids, o = {}) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), look = LOOKS.of(ctx), cycle = o.cycle || 480;
  const p = cardPass(run, { sprite: S.parent, name: "parent", side: run.wdSide, look, speed: o.speed, cycle, dress: (el) => dress(run, el, look, "parent", o.prop) });
  const lead = actorNamed(run, "parent");
  const list = kids.map((who, i) => {
    const el = run.actor(S[who], who);
    dress(run, el, look, who);
    return { el, lag: 950 + i * 800, cycle: cycle / (look.hurry ? LOOKS.HURRY : 1), frame: null, loops: null };
  });
  const [, ok] = await Promise.all([p, followTrail(run, lead, list, { pose: (s, m) => trailPose(run, s, m) })]);
  return ok;
}
// A walk to one of the show's things and a beat there (the sleigh family's walk with a stop placed at it).
async function visit(run, ctx, who, d, id, beat) {
  if (!(await run.settle(1500))) return { done: false };
  const S = sprites(), look = LOOKS.of(ctx), stops = d && !d.dead ? { id, ms: 500 } : null;
  if (stops) bringerStops(run, stops, { at: [{ decor: d }], frame: 0 });
  return bringerPass(run, {
    sprite: S[who], name: who, look, side: run.wdSide, speed: who === "parent" ? 56 : 62, frames: { walk: 4, jump: 4, slip: 5, stand: STAND, give: REACH },
    wear: wearOf(who), stops, onStop: (spot, a, C) => beat(a, C),
  });
}
const sparkle = (run, d, k = 0.5) => { const box = d && !d.dead && firstBox(d); if (box) puff(run, box.x + box.w * k, box.y + 6, { parent: d.g, n: 5, spread: 16, colour: "#fff3b0" }); };
// The bell rings in the closed room: a small bell shape rises softly over the door and fades (no flash, no sound).
function ring(run, d) {
  const box = d && !d.dead && firstBox(d);
  if (!box || DECOR.state !== "shown") return;
  run.wd.rang = d.data.f; // the door's frame as it rings: still shut
  rise(run, d.g, sprites().bell, box.x + box.w * 0.72, box.y + 10, { up: 10, ms: 1800, dx: 3, cls: "wd-bell" });
}
const sing = (run, a, n = 3) => { for (let k = 0; k < n; k++) rise(run, a.el, sprites().note, a.w / 2 + a.d * 4, 4, { up: 12, ms: 1400, delay: k * 450, dx: a.d * 5 }); };

// ---- the scenes
async function calendar(run, ctx, p) {
  const d = run.wd.calendar;
  setProp(run, d, { open: p.door - 1 });
  await visit(run, ctx, "kid", d, "calendar-door", async (a, C) => {
    setProp(run, d, { open: p.door });
    sparkle(run, d);
    return C.hold([[a, STAND]], 600);
  });
  await run.sleep(1400);
}
// The small hours: a parent walks quietly past; nobody opens a door.
async function quiet(run, ctx) {
  await visit(run, ctx, "parent", null, "quiet", () => true);
  await run.sleep(1600);
}
async function baking(run, ctx) {
  const d = run.wd.biscuits, w = weatherOf(ctx);
  if (!w.covered && w.steam) steam(run, d);
  await family(run, ctx, ["kid"], { prop: "tray", speed: 60 });
  if (!w.covered && w.steam) steam(run, d);
  await run.sleep(1400);
}
async function wreath(run, ctx) {
  const d = run.wd.wreath;
  setProp(run, d, { lit: 0 });
  await visit(run, ctx, "parent", d, "wreath-candles", async (a, C) => {
    run.wd.wreathLit = true;
    for (let i = 1; i <= 4; i++) {
      if (!(await C.hold([[a, REACH]], 650))) return false;
      setProp(run, d, { lit: i });
      sparkle(run, d, CANDLE_X[i - 1] / 18);
    }
    return C.hold([[a, STAND]], 700);
  });
  if (d && !d.dead) { d.data.lit = null; DECOR.redraw(d); }
  await run.sleep(1400);
}
async function candles(run, ctx) {
  await family(run, ctx, ["kid"], { speed: 42, cycle: 640 });
  await run.sleep(1600);
}
async function dressing(run, ctx, p, tree) {
  if (tree && !tree.dead && tree.data.stage) setProp(run, tree, { stage: 0 });
  await visit(run, ctx, "parent", tree, "tree-dressing", async (a, C) => {
    for (const st of [1, 2, 3]) {
      if (!(await C.hold([[a, [REACH, STAND]]], 900))) return false;
      treeDress(run, tree, st);
    }
    return C.hold([[a, STAND]], 600);
  });
  await run.sleep(1400);
}
// The children wait at the closed door; it opens on the lit room and the presents; they go in and sing.
async function door(run, ctx, p, tree) {
  const dd = run.wd.door;
  const open = () => {
    run.wd.opened = true;
    setProp(run, dd, { f: OPEN });
    if (tree && !tree.dead) run.wd.under = giftsUnder(run, tree, giftList(), { room: giftList() });
  };
  if (!(await run.settle(1500))) { if (!run.dead) open(); return; }
  const S = sprites(), look = LOOKS.of(ctx), box = dd && !dd.dead && firstBox(dd);
  const c = box && DECOR.forPass(run.owner).find((k) => k.el === box.card.el && k.room >= S.kid.h);
  const legs = c ? [{ c, x0: c.l + 26, x1: c.r - 26, y: c.top - (c.cap ? 2 : 0) }] : null;
  await castPass(run, { side: 1, legs, speed: 56, stand: STAND }, async (C, L) => {
    const [a, b] = ["kid", "kid2"].map((who) => C.actor(S[who], who, { dress: (el) => LOOKS.dress(run, el, look, wearOf(who)) }));
    if (!L) {
      C.wait(2400).then((ok) => ok && (ring(run, dd), C.wait(1100))).then((ok) => ok && open());
      return Promise.all([C.stroll(a, 1, 7000), C.wait(900).then((ok) => ok && C.stroll(b, 1, 7000))]);
    }
    const g = L[0], dx = box.x + box.w / 2, at = (k) => Math.max(g.x0 + 4, dx - box.w / 2 - 6 - k);
    if (!(await C.drop(a, g, g.x0, 1))) return;
    await Promise.all([C.walk(a, g, at(0)), C.wait(700).then((ok) => ok && C.drop(b, g, g.x0, 1)).then((ok) => ok && C.walk(b, g, at(20)))]);
    if (!(await C.hold([[a, [STAND, REACH, STAND, STAND]], [b, [STAND, STAND, 4, STAND]]], weatherOf(ctx).rush ? 1300 : 3200, 500))) return;
    ring(run, dd);
    if (!(await C.hold([[a, STAND], [b, STAND]], 1100))) return;
    open();
    if (!(await C.wait(900))) return;
    // They stop short of the presents when these stand on the door's card, else short of the tree.
    const u = run.wd.under, ub = u && !u.dead && u.boxes.get(c.el), tb = tree && !tree.dead && tree.boxes.get(c.el);
    const stop = Math.max(at(0) + 30, Math.min(g.x1, ub ? ub.x - 8 : tb ? tb.x - 8 : dx + box.w));
    await Promise.all([C.walk(a, g, stop), C.wait(500).then((ok) => ok && C.walk(b, g, stop - 22))]);
    sing(run, a);
    sing(run, b, 2);
    if (!(await C.hold([[a, STAND], [b, STAND]], 1600))) return;
    await Promise.all([C.walk(a, g, g.x1).then((ok) => ok && C.exit(a, 1)), C.wait(400).then((ok) => ok && C.walk(b, g, g.x1)).then((ok) => ok && C.exit(b, 1))]);
  });
  if (!run.dead && dd && !dd.dead && dd.data.f !== OPEN) open(); // a scroll cut the wait short: the door opens anyway
  await run.sleep(1400);
}
// Carry a dish in once (its picture appears when the parent has passed), then stroll past it.
async function dish(run, ctx, id, carry) {
  const W = run.wd, had = W[id] && !W[id].dead;
  const ok = await family(run, ctx, ["kid"], had ? { speed: 50 } : { prop: carry, speed: 56 });
  if (!had && ok !== false && !run.dead) prop(run, id);
  const w = weatherOf(ctx);
  if (w.steam && !w.covered) steam(run, W[id], 3); // no steam in rain, storm and snow, as with the biscuits
  await run.sleep(1500);
}
const supper = (run, ctx) => dish(run, ctx, "supper", "bowl");
const goose = (run, ctx) => dish(run, ctx, "goose", "platter");
async function walk(run, ctx) {
  await family(run, ctx, ["kid", "kid2"], { speed: 48, cycle: 560 });
  await run.sleep(1600);
}
const SCENES = { calendar, quiet, baking, wreath, candles, dressing, door, supper, goose, walk };

// ---- one sequence
async function weihnachtenDe(run, ctx) {
  const W = run.wd || (run.wd = {});
  run.wdSide = -(run.wdSide || -1); // alternate the side
  if (!(await run.settle(1500))) return;
  const p = plan(ctx, { wreathLit: !!W.wreathLit, opened: !!W.opened }); // by what was seen, not by a count of sequences
  const tree = scenery(run, ctx, p);
  await SCENES[p.scene](run, ctx, p, tree);
}

defineSeason({
  id: "weihnachten-de",
  name: "Weihnachten",
  since: "0.2.8",
  aka: ["Heiligabend"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["germany"],
  date: DATE.fixed(12, 24, 12, 26),
  region: "nationwide",
  parts: { lead: { days: 2 }, after: { days: 0 } },
  snowCaps: true,
  play: weihnachtenDe,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the parent", select: '[data-sf-actor="parent"]' },
    decor: { name: "the tree", id: "tree", min: 1 },
  },
  internals: {
    ART, WD_PAL, PEOPLE, KID, ADULT, WREATH, CALENDAR, CAL_ORDER, BARBARA, BISCUITS, SUPPER, GOOSE, DOOR, TRAY, BOWL, PLATTER, NOTE,
    WD_TREE, WD_SPIRE, BELL, GIFTS, WANT, OPEN, LIT, SHUT, STAND, REACH, CANDLE_X, SETTLE, plan, weatherOf, people, sprites,
  },
});
} // end of the show's own code
}

// Skyfolk 0.3.0, show file "kerst-nl": built from src/seasons/kerst-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "kerst-nl";
export const helpers = ["route","tree"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, SEASONS, blank, breath, castPass, defineSeason, dots, evening, firstBox, follow, fr, frameHtml, groupPass, lampsLit, lazyArt, legDir, legOnCard, line, mirror, onLeg, out, puff, px, route, routeVia, shown, smallHours, snowTop, stamp, stretchLeg, sweat, treeOn, upperCards } = K;
{ // the show's own code
// kerst-nl: Kerst, the Dutch Christmas, 25–26 Dec (lead-up 24 Dec: a parent carries the Christmas box from work over the cards, sets it down and opens it, tins and jars beside it, and the tree with its spike glows from dusk; 25 Dec the table laid by day and the long dinner by candlelight from dusk; 26 Dec a visit through a front door by day and the second dinner in the evening; 27 Dec the tree still up; 28 Dec the bare tree carried out, needles falling behind)
//
// Every card is a house. Only what the sources record (their ids in the
// show's research notes): two Christmas days, the 24th a working day (s1,
// s57); the long family dinner at a laid table with candles on the first
// day (s57, s58); a second dinner or a visit on the second (s57, s58); the
// box of food from work, unpacked on the 24th (s58); the tree hung with
// balls and topped with a spike (s58); the tree carried out after the days,
// a trail of needles (s58). No gift-bringer: the Dutch evening of
// presents is Sinterklaas. No crib, no clergy, no shop, no text, no food
// named on the table. The candles are steady, their glow still.
//
// The story, by part and phase (plan() decides; the unit tests pin it down):
//   lead, 24 Dec: by day the box (carried, set down, opened); at dusk and in
//     the evening the tree (the pair stops by it, the box opened on its
//     card); in the small hours the tree.
//   day, 25 Dec: in the small hours (still the Eve's night) the tree; by day
//     the table laid (plates and candlesticks carried to it); at dusk and in
//     the evening the dinner (the candles lit, the pair seated at the ends).
//   day, 26 Dec: in the small hours the dinner runs on; by day the visit (a
//     front door opens, they go in); at dusk and in the evening the dinner.
//   after, 27 Dec: the tree still up. 28 Dec: the bare tree carried out
//     (once it is out: the needles where it stood).
// Weather: the shared looks on both walkers (umbrellas, snow on heads, a
// glow at night and in fog, a hurry in storms, one slip on ice, breath in a
// frost, sweat in the heat), put away while they stand at the tree, the box
// or the table, which are indoors (each steps in there: LOOKS.inside); the
// tree's lights and the door's warm light at
// dusk, at night and in fog; snow on the tree in snowfall; the needles
// drift further in a storm.

// ---- art
const KN_PAL = {
  ...PAL, j: "#2f3e5c", m: "#d7a637", f: "#3f7d4e", t: "#3a3a44", h: "#e0c27a", p: "#c49a5c", q: "#8a6a3a", i: "#b9bcc2", x: "#c8a040", c: "#f4ead2", z: "#ffcf5a",
  1: "#2f5d46", 2: "#ffdc94", 3: "#e9d6b4", 4: "#a85a43", 7: "#2b6b37",
}; // j navy coat, m mustard knit, f green coat, t trousers, h fair hair, p q cardboard, i tin, x brass, c wax, z flame; 1 door green, 2 warm light, 3 pale light, 4 wall, 7 fir shade
// Template capitals → palette letters; unknown capitals clear.
const tint = (frames, map) => frames.map((f) => f.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));

// The child, 10 × 14, facing right: P bobble, H cap, C coat, L trousers, B
// boots. Frames: walk 0–3, jump 4, slip 5, stand 6, sit 7 (on a chair's seat, hands to the table).
const KID_TOP = ["....PP....", "...HHHH...", "..HHHHHH..", "..HHssss..", "..Hssskss.", "...ssss...", "..CCCCCC..", "..CCCCCCs.", "..sCCCC...", "...LLLL..."];
const KID_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."], ["..LL..LL..", "..LL...LL.", "..BB...BBB"], ["...LLL....", "....LL....", "....BBB..."],
  [".LL...LL..", ".BB....BB.", ".........."], ["LL......LL", "LL......LL", "BB......BB"], ["..LL..LL..", "..LL..LL..", ".BBB..BBB."],
];
const KID_ARMS = [{}, { 7: "..CCCCCCC.", 8: ".sCCCC...." }, {}, { 7: "..CCCCCCC.", 8: ".sCCCC...." }, { 6: "s.CCCCCC.s", 7: ".CCCCCCCC." }, { 7: "sCCCCCCCCs", 8: "...CCCC..." }, {}];
const KID = [...KID_LEGS.map((legs, i) => [".".repeat(10), ...fr(KID_TOP, KID_ARMS[i]), ...legs]), [...blank(10, 3), ...KID_TOP.slice(0, 8), "...LLLLLL.", ".......LL.", ".......BBB"]];
// The parent, 12 × 17: H hair, R scarf, C coat, L trousers, B shoes. Front hand (9, 8). The same frames.
const AD_TOP = ["....HHHH....", "...HHHHHH...", "...HHsssss..", "...Hssskss..", "...HHsssss..", "....ssss....", "...RRRRRR...", "..CCRRCCCC..", "..CCRCCCCs..", "..sCCCCCC...", "...CCCCCC...", "...LLLLLL..."];
const AD_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"],
  ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
];
const AD_ARMS = [{}, { 8: "..CCRCCCCC..", 9: ".sCCCCCC...." }, {}, { 8: "..CCRCCCCC..", 9: ".sCCCCCC...." }, { 6: ".s.RRRRRR.s.", 7: "..CCRRCCCC.." }, { 8: "sCCCRCCCCCCs", 9: "...CCCCCC..." }, {}];
const ADULT = [...AD_LEGS.map((legs, i) => [".".repeat(12), ...fr(AD_TOP, AD_ARMS[i]), ...legs]), [...blank(12, 3), ...AD_TOP.slice(0, 11), "...LLLLLLL..", "........LL..", "........BBB."]];
const PEOPLE = { kid: [KID, { P: "m", H: "m", C: "f", L: "t", B: "k" }], parent: [ADULT, { H: "h", R: "r", C: "j", L: "t", B: "k" }] };
const people = (who) => tint(PEOPLE[who][0], PEOPLE[who][1]);
const STAND = 6, SIT = 7;

// Carried: the box from work (plain cardboard, a tape stripe, no mark), the plates, the candlesticks.
const BOX = ["qqqqqqqqqq", ...Array(6).fill("ppppccpppp")];
const PLATES = [".nnnnnn.", "gggggggg", ".nnnnnn."];
const STICKS = ["cc..cc", "cc..cc", "cc..cc", "xx..xx", "xx..xx", "xxxxxx"]; // two pixels wide, so the wax is not lost in the outline
// The box on its card, 24 × 10: closed (0), opened with two tins and a jar beside it (1).
const TIN = [".iii.", "iiiii", "irrri", "irrri", "iiiii"], JAR = [".rr.", "gggg", "gyyg", "gyyg", "gyyg", "gggg"];
const OPEN = ["q........q", ".q......q.", "qqqqqqqqqq", ...Array(6).fill("ppppccpppp"), "pppppppppp"].map((r, i) => (i === 3 ? "paaaaaaaap" : r));
const WORK_BOX = [stamp(blank(24, 10), BOX, 7, 3), stamp(stamp(stamp(stamp(blank(24, 10), OPEN, 7, 0), TIN, 1, 0), TIN, 1, 5), JAR, 19, 4)];
// The long table, 40 × 13, a chair at each end (seat row 9): the cloth only
// (0), laid with plates, glasses and two candlesticks (1), the candles lit (2).
// Each candle is two pixels wide, its flame the two pixels above the wax.
const CHAIR = ["b.....", "b.....", "b.....", "b.....", "b.....", "bbbbbb", "b....b", "b....b", "b....b"];
const CLOTH = ["nnnnnnnnnnnnnnnnnnnnnnnnnn", "nnnnnnnnnnnnnnnnnnnnnnnnnn", "gnnnnnnnnnnnnnnnnnnnnnnnng", "..b....................b..", "..b....................b..", "..b....................b..", "..b....................b.."];
const TABLE_BASE = stamp(stamp(stamp(blank(40, 13), CHAIR, 0, 4), mirror(CHAIR), 34, 4), CLOTH, 7, 6);
const LAID = [[11, 5, "g"], [12, 5, "g"], [13, 5, "g"], [26, 5, "g"], [27, 5, "g"], [28, 5, "g"], [15, 4, "v"], [15, 5, "v"], [24, 4, "v"], [24, 5, "v"],
  ...[17, 18, 21, 22].flatMap((x) => [[x, 1, "c"], [x, 2, "c"], [x, 3, "c"], [x, 4, "x"], [x, 5, "x"]])];
const FLAMES = [[17, 0], [18, 0], [21, 0], [22, 0]];
const GLOWS = [[17.5, 0], [21.5, 0]]; // the middle of each flame
const TABLE = [TABLE_BASE, dots(TABLE_BASE, LAID), dots(TABLE_BASE, [...LAID, ...FLAMES.map(([x, y]) => [x, y, "z"])])];
// The front door in a bit of wall, 14 × 20: closed (0), open with a pale light inside (1), open and lit (2).
const DOOR_SHUT = [...Array(3).fill("44444444444444"), ...Array.from({ length: 16 }, (_, i) => `444${i > 1 && i < 5 ? "11vvvv11" : i === 8 ? "11111y11" : "11111111"}444`), "iiiiiiiiiiiiii"];
const DOOR_OPEN = (ink) => DOOR_SHUT.map((r, i) => (i > 2 && i < 19 ? `4441${ink.repeat(7)}444` : r));
const DOOR = [DOOR_SHUT, DOOR_OPEN("3"), DOOR_OPEN("2")];
// The bare tree on the shoulder, 22 × 8 (trunk behind, tip ahead), and the needles left where it stood, 16 × 3.
const FIR = Array.from({ length: 8 }, (_, y) => Array.from({ length: 22 }, (_, x) => {
  if (x < 4) return y === 4 ? "b" : ".";
  const half = Math.round(((21 - x) / 17) * 3.6);
  return Math.abs(y - 4) <= half && (x + y) % 3 ? (y === 4 ? "7" : "e") : ".";
}).join(""));
const NEEDLES = ["..e....7...e....", ".7..e.....e..7..", "e...7..e.7....e."];

const KN = (frames, o = {}) => ({ frames, pal: KN_PAL, ...o });
const ART = {
  parent: KN(people("parent")), parentSnow: KN(snowTop(people("parent"), { rel: true }), { ring: false }),
  kid: KN(people("kid")), kidSnow: KN(snowTop(people("kid"), { rel: true }), { ring: false }),
  box: KN([BOX]), plates: KN([PLATES]), sticks: KN([STICKS]), workBox: KN(WORK_BOX), table: KN(TABLE), door: KN(DOOR), fir: KN([FIR]), needles: KN([NEEDLES]),
};
const sprites = lazyArt(ART);
// The tree: the spike on top (red, a gold collar), warm lights, red, silver and gold balls. No light in the fir's green.
const KN_TREE = { topper: [".r.", ".r.", "yry"], lightColours: ["y", "#fff1c0", "c"], baubles: ["r", "#d8dce4", "y"] };

// ---- the plan (pure; the unit tests pin it down)
// box, table, door: the frame the thing of the day shows as the sequence starts (-1: not there yet).
function plan(ctx) {
  const eve = evening(ctx), small = smallHours(ctx), day = !eve && !small;
  if (ctx.part === "lead") return day ? { scene: "box", box: -1 } : small ? { scene: "tree" } : { scene: "tree", box: 1 };
  if (ctx.part === "day" && !ctx.dayIndex) return small ? { scene: "tree" } : day ? { scene: "laying", table: 0 } : { scene: "dinner", table: 2 };
  if (ctx.part === "day") return day ? { scene: "visit", door: 0 } : { scene: "dinner", table: 2 };
  return ctx.dayIndex ? { scene: "out", bare: true } : { scene: "tree" };
}
const weatherOf = (ctx) => ({ storm: ctx.family === "storm" });

// ---- the scenery: the tree, and on the household's card the thing of the day
function scenery(run, ctx, p) {
  const tree = run.knTreeGone ? null : treeOn(run, { ...KN_TREE, id: "tree", stage: p.bare ? 0 : 3 });
  if (run.knHome === undefined) {
    const t = tree && tree.data.el, c = upperCards(DECOR.forPass(run.owner), 140, 0.85).find((k) => k.el !== t);
    run.knHome = c ? c.el : null;
  }
  if (p.box != null) thing(run, "workBox", p.box);
  if (p.table != null) thing(run, "table", p.table);
  if (p.door != null) thing(run, "door", p.door);
  return tree;
}
// A still glow round a flame (no breathing: the candles are steady).
const stillGlow = (size, x, y) => `<div class="glow" style="width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px;animation:none"></div>`;
// One decoration a window for each thing, on the household's card; called
// again, it shows frame f. → the decoration, or null (no card).
function thing(run, kind, f) {
  const S = sprites(), sp = S[kind], D = (run.knD = run.knD || {}), old = D[kind];
  if (old && !old.dead) {
    setThing(run, kind, f);
    return old;
  }
  if (!run.knHome || old) return null;
  return (D[kind] = run.decorate({
    id: kind === "workBox" ? "work-box" : kind, zone: "top-left", w: sp.w, h: sp.h, inset: 24, sink: 2, data: { el: run.knHome, frame: f },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      let k = box.data.frame;
      if (k < 0) { box.el.innerHTML = ""; return; }
      if (kind === "door" && k === 1 && lampsLit(box.ctx)) k = 2;
      box.el.innerHTML = (kind === "table" && k === 2 ? GLOWS.map(([x, y]) => stillGlow(22, 3 + 2 * x, 3 + 2 * y)).join("") : "")
        + frameHtml(sp, k, 0, 0, { foot: true, attrs: `data-thing="${kind}" data-frame="${k}"` });
    },
  }));
}
// Show frame f of a thing, with a soft dip when it was on view (no pop).
function setThing(run, kind, f) {
  const d = run.knD && run.knD[kind];
  if (!d || d.dead || d.data.frame === f) return;
  d.data.frame = f;
  DECOR.redraw(d);
  if (d.g && d.boxes.size) run.fx(d.g, [{ opacity: 0.3, offset: 0 }], { duration: 300, easing: "ease-out" });
}
// The needles where the tree stood (on the tree's card, in its corner).
function needles(run, el) {
  const sp = sprites().needles;
  return (run.knNeedles = run.decorate({
    id: "needles", zone: "top-right", w: sp.w, h: sp.h, inset: 18, sink: 2, data: { el },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, 0, 0, 0, { attrs: "data-needles" }); },
  }));
}

// ---- the household's walk
const FIT = { parent: { umbrella: [4, -16], mouth: [6, 10], glow: 80 }, kid: { umbrella: [2, -18], mouth: [4, 10], glow: 70 } };
const CAST = [{ name: "parent" }, { name: "kid" }]; // the parent leads
const HOLD = { box: [14, 12], plates: [16, 16], sticks: [14, 8] };
function dress(run, el, look, who, prop) {
  const S = sprites(), f = FIT[who];
  LOOKS.dress(run, el, look, { umbrella: f.umbrella, strips: { snow: S[`${who}Snow`] }, glow: f.glow, mouth: f.mouth });
  if (prop) run.wear(el, S[prop], HOLD[prop][0], HOLD[prop][1], prop);
}
const putDown = (a, prop) => { const img = a.el.querySelector(`img[data-look="${prop}"]`); if (img) img.remove(); };
// The parent leads, the child follows, over a route that passes o.decor's
// card; at it, o.stop(L, box, C, M) → a groupPass stop (or null). o.props:
// what each carries; o.indoor: the thing is indoors (the tree, the box, the
// table), so each steps in as it arrives there and out again as they walk
// on (LOOKS.inside, LOOKS.within: the umbrella and snow on the head put
// away meanwhile). Without two cards they stroll along the bottom of the
// screen. → { ok (played to the end), met (the stop was on the route) }.
async function walk(run, ctx, o = {}) {
  const r = { ok: false, met: false };
  if (!(await run.settle(1500))) return r;
  const S = sprites(), look = LOOKS.of(ctx), side = run.knSide, k = look.hurry ? LOOKS.HURRY : 1;
  const room = S.parent.h + (look.acc === "umbrella" ? 18 : 4), cards = DECOR.forPass(run.owner).filter((c) => c.room >= room);
  const box = firstBox(o.decor);
  const legs = box ? routeVia(run, { cards, side, max: 4, want: new Set([box.card.el]) }) : undefined;
  r.ok = await castPass(run, { side, cards, legs, speed: 60 * k, cycle: 480 / k, stand: STAND, halt: (C) => C.actors.forEach((a) => C.pose(a, STAND)) }, async (C, L) => {
    const M = CAST.map(({ name }, i) => ({ i, a: C.actor(S[name], name, { dress: (el) => dress(run, el, look, name, o.props && o.props[i]) }) }));
    const j = L && box ? legOnCard(L, box.card.el) : -1, s = j >= 0 && o.stop ? o.stop(L, j, box, C, M) : null;
    r.met = !!s;
    if (s && o.indoor) stepIn(s, C, M);
    return groupPass(C, L, M, { side, gap: 30, stops: s ? [s] : [], stand: STAND, edge: 20, slip: look.slip && { who: (m) => m.i === 0, frame: 5 }, ...(s && s.opts) });
  });
  return r;
}
// A stop at a thing indoors: each steps in as it arrives (then the stop's
// own arrive, or stands facing on), all step out again once its action is
// over (also when cut short); one arriving after that walks on as it came.
function stepIn(s, C, M) {
  const act = s.action, arrive = s.opts && s.opts.arrive;
  let over = false;
  s.action = (...a) => LOOKS.within(M.map((m) => m.a.el), () => act(...a)).finally(() => { over = true; });
  s.opts = { ...s.opts, arrive: (m, st, g) => {
    if (!over) LOOKS.inside(m.a.el);
    if (arrive) arrive(m, st, g); else C.pose(m.a, STAND, legDir(g));
  } };
}
// x on leg g, the leg first made long enough to reach it (from back px
// before it, for the ones behind, to ahead px past it): a leg may end short
// of the thing of the day.
const reach = (g, x, back = 60, ahead = 24) => { const d = legDir(g); stretchLeg(g, x - d * back, x + d * ahead); return onLeg(g, x); };
// Both stand (or sit) at the two ends of the box, facing its middle: the
// leader at the end it comes to first, the child at the far one.
function ends(L, j, box, C, near, frame, action) {
  const g = L[j], d = legDir(g), a = d > 0 ? box.x + near : box.x + box.w - near, b = d > 0 ? box.x + box.w - near : box.x + near, mid = box.x + box.w / 2;
  stretchLeg(g, a - d * 20, b + d * 20);
  return {
    leg: j, x: onLeg(g, a), spots: [{ leg: j, x: onLeg(g, a) }, { leg: j, x: onLeg(g, b) }], action,
    opts: { arrive: (m) => C.pose(m.a, frame, Math.sign(mid - m.a.x) || 1), ready: () => {} },
  };
}

// ---- the scenes
// Both stand beside the tree (or the needles) on the side of the card's
// middle, never on it, the child a step further off, and look at it.
const lookAt = (L, j, box, C, M) => {
  const g = L[j], c = box.card, inner = box.x + box.w / 2 < c.left + c.width / 2 ? 1 : -1;
  const x0 = (inner > 0 ? box.x + box.w : box.x) + inner * 12, x1 = x0 + inner * 28;
  const d = legDir(g), lo = Math.min(x0, x1), hi = Math.max(x0, x1);
  stretchLeg(g, d > 0 ? lo : hi, d > 0 ? hi : lo);
  return { leg: j, x: onLeg(g, x0), spots: [{ leg: j, x: onLeg(g, x0) }, { leg: j, x: onLeg(g, x1) }], action: () => C.hold(M.map((m) => [m.a, STAND, -inner]), 2200) };
};
async function treeScene(run, ctx, p, tree) {
  await walk(run, ctx, { decor: tree, stop: lookAt, indoor: true });
}
async function boxScene(run, ctx) {
  const d = run.knD && run.knD.workBox;
  setThing(run, "workBox", -1);
  const r = await walk(run, ctx, {
    decor: d, props: ["box"], indoor: true,
    stop: (L, j, box, C, M) => {
      const g = L[j], dir = legDir(g), x = reach(g, box.x + box.w / 2 - dir * 30);
      return { leg: j, x, action: async () => {
        putDown(M[0].a, "box");
        setThing(run, "workBox", 0);
        if (!(await C.wait(1100))) return false;
        setThing(run, "workBox", 1);
        return C.wait(1500);
      } };
    },
  });
  if (!r.met && !run.dead) setThing(run, "workBox", 1); // opened all the same where no walk could reach it
}
async function laying(run, ctx) {
  setThing(run, "table", 0);
  const r = await walk(run, ctx, {
    decor: run.knD && run.knD.table, props: ["plates", "sticks"], indoor: true,
    stop: (L, j, box, C, M) => ends(L, j, box, C, 4, STAND, async () => {
      M.forEach((m) => putDown(m.a, m.i ? "sticks" : "plates"));
      setThing(run, "table", 1);
      return C.wait(1600);
    }),
  });
  if (!r.met && !run.dead) setThing(run, "table", 1);
}
// The long dinner: they sit at the two ends for a long beat.
async function dinner(run, ctx) {
  await walk(run, ctx, { decor: run.knD && run.knD.table, indoor: true, stop: (L, j, box, C, M) => ends(L, j, box, C, 9, SIT, () => C.wait(8000)) });
}
// The visit: the door opens, both go in (they fade on the step), it closes.
async function visit(run, ctx) {
  setThing(run, "door", 0);
  await walk(run, ctx, {
    decor: run.knD && run.knD.door,
    stop: (L, j, box, C, M) => {
      const g = L[j], dir = legDir(g), cx = reach(g, box.x + box.w / 2);
      return { leg: j, x: reach(g, cx - dir * 22), end: true, opts: { formation: "line", beat: "all" }, action: async () => {
        setThing(run, "door", 1);
        if (!(await C.wait(700))) return false;
        for (const m of M) {
          if (!(await C.walk(m.a, g, cx)) || !(await C.move(m.a.el, [{ opacity: 1 }, { opacity: 0 }], 450))) return false;
        }
        if (!(await C.wait(500))) return false;
        setThing(run, "door", 0);
        return C.wait(900);
      } };
    },
  });
}
// The 28th: the bare tree leaves its card on the parent's shoulder, needles falling behind.
async function carryOut(run, ctx, p, tree) {
  if (!tree) return walk(run, ctx, { decor: run.knNeedles, stop: lookAt, indoor: true });
  const S = sprites(), storm = weatherOf(ctx).storm;
  const r = await walk(run, ctx, {
    decor: tree,
    stop: (L, j, box, C, M) => {
      const g = L[j], d = legDir(g), x = reach(g, box.x + box.w / 2 - d * 16);
      return { leg: j, x, action: async () => {
        const a = M[0].a;
        C.pose(a, STAND, d);
        DECOR.retire(tree);
        run.knTreeGone = true;
        needles(run, tree.data.el);
        run.wear(a.el, S.fir, -12, 6, "fir");
        follow(run, a.el, (at) => { if (at && shown(a.el)) puff(run, at.x - at.d * 16, at.y - 14, { n: 2, spread: 8, colour: "#2b6b37", dy: 8, dx: storm ? -at.d * 24 : 0 }); }, 380);
        return C.wait(700);
      } };
    },
  });
  if (!r.met && !run.dead && !tree.dead) { // taken out all the same where no walk could reach it
    DECOR.retire(tree);
    run.knTreeGone = true;
    needles(run, tree.data.el);
  }
}
const SCENES = { tree: treeScene, box: boxScene, laying, dinner, visit, out: carryOut };

// ---- one sequence
async function kerst(run, ctx) {
  run.knSide = -(run.knSide || -1); // alternate the side
  const p = plan(ctx);
  if (!(await run.settle(1500))) return;
  const tree = scenery(run, ctx, p);
  await SCENES[p.scene](run, ctx, p, tree);
  await run.sleep(1400);
}

defineSeason({
  id: "kerst-nl",
  name: "Kerst",
  since: "0.2.8",
  aka: ["Kerstmis"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["netherlands"],
  date: DATE.fixed(12, 25, 12, 26),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 2 } },
  snowCaps: true,
  play: kerst,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the parent", select: '[data-sf-actor="parent"]' },
    decor: { name: "the tree", id: "tree", min: 1 },
  },
  internals: { ART, KN_PAL, KN_TREE, KID, ADULT, BOX, WORK_BOX, TABLE, FLAMES, STICKS, DOOR, FIR, NEEDLES, STAND, SIT, plan, weatherOf, people, sprites },
});
} // end of the show's own code
}

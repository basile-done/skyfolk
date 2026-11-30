// Skyfolk 0.1.2-beta.1, show file "florii": built from src/seasons/florii.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due (docs/DECISIONS.md, "Show files").
export const version = "0.1.2-beta.1";
export const id = "florii";
export default function (K) {
"use strict";
const { CSS, DATE, DECOR, LOOKS, PAL, cardPass, defineSeason, flyby, fr, lazyArt, orthodoxEaster, puff, rule, sharedArt } = K;
{ // the show's own code
// florii: Florii, Orthodox Palm Sunday (Orthodox Easter − 7; lead-up Fri–Sat: willow twigs bud on the card corners and fatten into catkins while a grandmother and her grandchild gather branches from a willow leaning in at the screen's edge; the day: the child tucks a bundle of catkin willow on card after card, hands the grandmother a violet for her name day, bees and swallows in fair weather; afterglow Mon–Tue: only the bundles stay, still and quiet)
//
// Florii is Palm Sunday in the Orthodox calendar. In Romania willow branches
// with silver catkins (mâțișori) take the place of palms: people bring
// branches home and put them at the door and the windows, and it is the name
// day of everyone named after a flower (Florin, Florina, Viorica, Margareta…).
// It is a religious feast: following the agreed rule only the folk custom and
// nature are shown (a child, a grandmother, a willow, spring), never clergy,
// a church, icons, crosses, a procession or the Gospel scene. The Monday and
// Tuesday after are in Holy Week: the afterglow is QUIET, the bundles simply
// stay where they were put (in wind their catkins sway a little), nothing else.
//
// Card-tied (fade on scroll and come back): the twigs and the bundles
// (run.decorate), the name-day greeting (a decoration scene), the walkers
// (cardPass), the bees at the catkins (drawn inside the bundles' boxes).
// Fixed to the screen: the willow at the edge and the gathering under it, the
// swallows and the butterfly (flyby), catkin fluff in the wind.
// Weather: rain (an umbrella over the walkers, rain beads on the catkins),
// snow (a pinch of snow on the catkins, snow caps, snow on the walkers' heads),
// wind (catkin fluff drifts across the screen; afterwards the bundles sway),
// sunny and mild (bees at the catkins, a butterfly), night (no gathering, no
// bees: the bundles rest, a lantern glow on the walkers), freezing (breath).

// ---- art
const FL_PAL = {
  ...PAL,
  h: "#3b3448", // the grandmother's kerchief (basma)
  m: "#8a5a6c", // her knitted cardigan
  f: "#47546f", // her skirt
  t: "#9a4c30", // willow twig (red-brown)
  x: "#64301f", // bud scale, twig dark
  c: "#d9dde3", // catkin, silver
  z: "#a3aab5", // catkin, shade
  i: "#c3cb63", // willow strand, yellow-green
  q: "#8456c8", // violet
  j: "#e07a2e", // butterfly, orange
};
const grid = (w, h) => Array.from({ length: h }, () => Array(w).fill("."));
const rowsOf = (g) => g.map((r) => r.join(""));
const blank = (w, h) => Array.from({ length: h }, () => ".".repeat(w));
function put(g, x, y, ch) { if (y >= 0 && y < g.length && x >= 0 && x < g[0].length) g[y][x] = ch; }
function line(g, x0, y0, x1, y1, ch) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
  for (let i = 0; i <= n; i++) put(g, Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), ch);
}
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
const setAt = (rows, y, x, ch) => rows.map((r, i) => (i === y ? r.slice(0, x) + ch + r.slice(x + 1) : r));
// Snow resting on a character: an overlay on the outlined frame grid
// (ring: false) whitening the top pixel of every column in the top rows.
function snowTop(frames, maxRow = 3) {
  return frames.map((f) => {
    const W = f[0].length + 2, g = grid(W, f.length + 2);
    for (let x = 0; x < f[0].length; x++) for (let y = 0; y <= maxRow; y++) if (f[y][x] !== ".") { g[y + 1][x + 1] = "n"; break; }
    return rowsOf(g);
  });
}

// The grandmother, 13 × 18, facing right: a dark kerchief tied under the
// chin, a white blouse with red embroidery, a knitted cardigan, a long dark
// skirt with an embroidered hem.
const GRAN_UP = [
  "....hhhhh....", "..hhhhhhhh...", ".hhhhhhhhhh..", ".hhhhhsssh...", ".hhhhsssks...", ".hhhhssssss..", "..hhhhssss...", "...hhhhrh....",
  "...mmmwwmm...", "..mmmmrwmmm..", "..mmmmwrmmm..", "..smmmmmmms..", "..fffffffff..", "..fffffffff..", ".ffffffffff..", ".frfrfrfrfrf.",
];
const GRAN_LEGS = [
  ["..kk....kk...", ".aaa....aaa.."], ["....kkkk.....", "....aaaaa...."], ["...kk..kk....", "..aaa..aaa..."], ["....kkkk.....", "....aaaa....."],
  ["..kk.....kk..", ".aa.......aa."], [".kk.......kk.", "aa.........aa"],
];
const GRAN_JUMP = { 9: "s.mmmmrwmmm.s", 10: "smmmmmwrmmmms", 11: "..mmmmmmmmm.." };
const GRAN_SLIP = { 10: "smmmmmwrmmmms", 11: "..mmmmmmmmm.." };
const granFrame = (f, up = GRAN_UP) => [...fr(up, f === 4 ? GRAN_JUMP : f === 5 ? GRAN_SLIP : {}), ...GRAN_LEGS[f]];
// Standing for the greeting: waiting (0), her hand out (1), the violet held
// to her chest with a happy squint (2).
const GRAN_STAND = [
  granFrame(1),
  granFrame(1, fr(GRAN_UP, { 10: "..mmmmwrmmmss", 11: "..smmmmmmm..." })),
  granFrame(1, fr(GRAN_UP, { 4: ".hhhhsskks...", 7: "...hhhhrh.qq.", 8: "...mmmwwmmqq.", 9: "..mmmmrwmmse.", 10: "..mmmmwrmmms." })),
];

// The grandchild, 11 × 14, facing right: brown hair with a red bow, a green
// spring coat, white socks, red shoes.
const KID_UP = [
  "...llll....", "..llllll...", ".rlllllll..", ".rllsssks..", "..lssssss..", "...ssss....", "..eeeeee...", ".eeeeeeee..",
  ".s.eeeee.s.", "...eeeee...", "..eeeeeee..",
];
const KID_LEGS = [
  ["...w...w...", "..w.....w..", ".dd.....dd."], ["....w.w....", "....w.w....", "....dddd..."],
  ["....w..w...", "...w....w..", "..dd....dd."], ["....ww.....", "....ww.....", "....dddd..."],
  ["..w.....w..", ".w.......w.", ".d.......d."], [".w.......w.", "w.........w", "d.........d"],
];
const KID_JUMP = { 6: "s.eeeeee.s.", 7: "seeeeeeeees", 8: "...eeeee..." };
const KID_SLIP = { 7: "seeeeeeeees", 8: "...eeeee..." };
const kidFrame = (f, up = KID_UP) => [...fr(up, f === 4 ? KID_JUMP : f === 5 ? KID_SLIP : {}), ...KID_LEGS[f]];
const KID = [0, 1, 2, 3, 4, 5].map((f) => kidFrame(f));
// The child at the greeting: walking (0–3), holding out a violet (4).
const KID_GIVE = [...KID.slice(0, 4), kidFrame(1, fr(KID_UP, { 4: "..lssssssqq", 5: "...ssss..qq", 6: "..eeeeee.e.", 7: ".eeeeeeesss", 8: ".s.eeeee..." }))];

// The two hand in hand, 23 × 18: the grandmother on the left, the child in
// front; 4 walk frames, jump, slip.
const PAIR = [0, 1, 2, 3, 4, 5].map((f) => {
  const kf = f < 4 ? (f + 2) % 4 : f;
  let g = stamp(stamp(blank(23, 18), granFrame(f)), kidFrame(kf), 12, 4);
  if (f < 4) g = setAt(setAt(g, 11, 11, "s"), 12, 12, "s"); // the joined hands
  return g;
});

// What the child carries: a bundle growing as they gather (5 × 9, 3 sizes).
const CARRY = [
  [".....", ".....", ".....", "..c..", "..z..", "..t..", "..t..", "..r..", "..t.."],
  [".....", "c....", "z..c.", ".t.z.", ".tct.", "..tz.", "..t..", "..r..", "..t.."],
  ["c..c.", "zc.zc", ".tct.", "c.tz.", "zttc.", ".ttz.", "..t..", ".rr..", "..t.."],
];
// A violet (3 × 5), for the name day.
const VIOLET = [".q.", "qyq", ".q.", ".e.", "ee."];

// A catkin at bud (x, y), grown to stage s (0 bud … 3 fat and fluffy), leaning
// left (-1) or right (1).
function catkin(g, x, y, s, lean = -1) {
  put(g, x, y, "x");
  if (s >= 1) put(g, x, y - 1, "c");
  if (s >= 2) put(g, x, y - 2, "c");
  if (s >= 3) { put(g, x, y - 1, "z"); put(g, x, y - 3, "n"); put(g, x + lean, y - 1, "c"); put(g, x + lean, y - 2, "c"); }
}
// Willow twigs for a card corner (10 × 15), leaning out (to the left), in four
// stages: bare with red-brown buds (0), the first silver showing (1), small
// catkins (2), fat fluffy catkins (3).
const TWIG_LINES = [[6, 14, 5, 9], [5, 9, 2, 4], [2, 4, 1, 3], [5, 10, 8, 6], [8, 6, 9, 5], [4, 7, 1, 8]];
const TWIG_BUDS = [[1, 2, -1], [4, 5, 1], [8, 4, -1], [2, 7, 1], [6, 8, 1]];
const TWIGS = [0, 1, 2, 3].map((s) => {
  const g = grid(10, 15);
  for (const [a, b, c, d] of TWIG_LINES) line(g, a, b, c, d, "t");
  for (const [x, y, l] of TWIG_BUDS) catkin(g, x, y, s, l);
  return rowsOf(g);
});
const TWIG_FULL = 3;
// A bundle of catkin willow tied with a red thread (12 × 16): dry, with rain
// beads, with a pinch of snow on the catkins.
const BUNDLE_LINES = [[6, 15, 6, 10], [6, 10, 2, 3], [6, 10, 5, 2], [6, 10, 8, 3], [6, 10, 11, 5], [7, 15, 7, 10]];
const BUNDLE_BUDS = [[2, 3, 1], [4, 6, -1], [5, 2, 1], [8, 3, -1], [10, 5, 1], [7, 7, 1], [3, 7, 1]];
function bundle(kind) {
  const g = grid(12, 16);
  for (const [a, b, c, d] of BUNDLE_LINES) line(g, a, b, c, d, "t");
  for (const [x, y, l] of BUNDLE_BUDS) catkin(g, x, y, 3, l);
  for (const [x, y] of [[5, 12], [6, 12], [7, 12], [8, 13]]) put(g, x, y, "r");
  if (kind === "rain") for (const [x, y] of [[1, 4], [9, 7], [4, 8], [11, 6]]) put(g, x, y, "v");
  if (kind === "snow") for (const [x, y] of [[2, 0], [3, 0], [5, 0], [8, 0], [10, 1], [11, 1], [4, 2]]) put(g, x, y, "n");
  return rowsOf(g);
}
const BUNDLE = [bundle(), bundle("rain"), bundle("snow")];
const DRY = 0, BEADED = 1, SNOWY = 2;

// The willow leaning in at the edge of the screen (40 × 60, facing right):
// a trunk from the bottom corner, an arching crown, strands hanging down with
// silver catkins along them. The strand tips (where a sprig is picked) are
// listed for the gathering.
const WILLOW_TIPS = [];
const WILLOW = (() => {
  const g = grid(40, 60);
  // trunk (dark brown, a lighter edge), leaning in
  const trunk = (t) => [Math.round(2 + 12 * t + 3 * Math.sin(t * 2.4)), Math.round(59 - 44 * t)];
  for (let i = 0; i <= 44; i++) {
    const t = i / 44, [x, y] = trunk(t), w = Math.max(2, Math.round(5 - 3 * t));
    for (let k = 0; k < w; k++) put(g, x + k, y, k === w - 1 ? "b" : "a");
  }
  // crown: arching boughs from the top of the trunk
  const top = trunk(1), boughs = [[top, [26, 6], [38, 13]], [top, [8, 4], [1, 11]], [[top[0] + 1, top[1] + 4], [24, 14], [33, 22]], [top, [18, 1], [30, 4]]];
  const hang = [];
  for (const [a, m, b] of boughs) for (let i = 0; i <= 24; i++) {
    const t = i / 24, x = (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * m[0] + t * t * b[0], y = (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * m[1] + t * t * b[1];
    put(g, Math.round(x), Math.round(y), "b");
    if (i % 4 === 2) hang.push([Math.round(x), Math.round(y) + 1]);
  }
  // strands: hanging down with a slight drift out, catkins every few pixels
  hang.forEach(([x, y], k) => {
    const len = 10 + ((k * 7) % 9) + Math.round(x * 0.45);
    let px = x;
    for (let j = 0; j < len; j++) {
      const yy = y + j;
      if (j && j % 6 === 0) px += x > 14 ? 1 : -1;
      put(g, px, yy, j % 4 === 3 ? "c" : "i");
    }
    WILLOW_TIPS.push([px, y + len - 1]);
  });
  return rowsOf(g);
})();

// Small things: a bee (5 × 4: wings up, down), a butterfly (7 × 5), swallows
// (three, 46 × 16: wings up, down).
const BEE = [["..gg.", "..gg.", "ykykk", ".yky."], [".....", "..gg.", "ykykk", ".yky."]];
const BUTTERFLY = [
  ["jj...jj", "jkj.jkj", ".jjkjj.", ".jj.jj.", "...k..."],
  ["...j...", "..jj...", "..jkj..", "...jj..", "...k..."],
];
const SW_UP = ["..kk........", "...kk.......", "....kkk.....", "k...kuuuuk..", ".kkkkkwwwrk.", "k...........", "............", "............"];
const SW_DOWN = ["............", "............", "............", "k...kuuuuk..", ".kkkkkwwwrk.", "k...kkk.....", "...kk.......", "..kk........"];
const SWALLOWS = [SW_UP, SW_DOWN].map((a) => {
  const b = a === SW_UP ? SW_DOWN : SW_UP;
  return stamp(stamp(stamp(blank(46, 16), a, 0, 5), b, 17, 0), a, 34, 8);
});

const ART = {
  gran: { frames: GRAN_STAND, pal: FL_PAL }, kid: { frames: KID, pal: FL_PAL }, kidSnow: { frames: snowTop(KID), ring: false },
  kidGive: { frames: KID_GIVE, pal: FL_PAL }, pair: { frames: PAIR, pal: FL_PAL }, pairSnow: { frames: snowTop(PAIR), ring: false },
  carry1: { frames: [CARRY[0]], pal: FL_PAL }, carry2: { frames: [CARRY[1]], pal: FL_PAL }, carry3: { frames: [CARRY[2]], pal: FL_PAL },
  violet: { frames: [VIOLET], pal: FL_PAL }, twigs: { frames: TWIGS, pal: FL_PAL }, bundle: { frames: BUNDLE, pal: FL_PAL },
  willow: { frames: [WILLOW], pal: FL_PAL }, bee: { frames: BEE, pal: FL_PAL }, butterfly: { frames: BUTTERFLY, pal: FL_PAL },
  swallows: { frames: SWALLOWS, pal: FL_PAL },
};
const sprites = lazyArt(ART);
// Where things go on the outlined grids (px, sprite facing right): the
// bundle in the child's front hand (solo and in the pair), the umbrella's
// top-left (its shaft ends at the hands), the violet at the grandmother's
// chest in the pair, the mouths for breath puffs (from the centre and top).
const KID_CARRY = [12, 4], PAIR_CARRY = [36, 12], KID_UMBRELLA = [2, -12], PAIR_UMBRELLA = [6, -10], PAIR_VIOLET = [20, 12];
const KID_MOUTH = [[6, 12]], PAIR_MOUTHS = [[-2, 12], [16, 20]];

// ---- the story, as pure choices (the unit tests check them)
const WINDY = new Set(["windy", "windy-variant"]);
function weatherOf(ctx) {
  const wet = ctx.family === "rain" || ctx.family === "storm", night = ctx.phase === "night";
  const fair = (ctx.family === "clear" || ctx.family === "partly") && !night && ctx.phase !== "dawn";
  return {
    wet, night,
    snow: ctx.family === "snow",
    wind: !wet && WINDY.has(ctx.condition),
    breath: ctx.band === "freezing",
    bees: fair && ["mild", "warm", "hot"].includes(ctx.band),
    butterfly: fair && ["mild", "warm", "hot"].includes(ctx.band),
    swallows: !wet && !night && ctx.family !== "fog" && ctx.family !== "snow",
  };
}
// The catkins on the twigs in the lead-up: where each window starts and how
// far they may swell that day (Friday: just the first silver; Saturday: fat).
const twigStages = (dayIndex) => (dayIndex >= 1 ? { start: [2, 1, 2, 2, 1], max: TWIG_FULL } : { start: [0, 0, 1], max: 1 });
// How the bundles' catkins look in this weather.
const bundleLook = (w) => (w.snow ? SNOWY : w.wet ? BEADED : DRY);
// At most this many new bundles per walk on the day (more cards each sequence).
const TUCKS_PER_PASS = 2;
const MAX_BUNDLES = 6;
function plan(ctx) {
  const w = weatherOf(ctx), part = ctx.part;
  if (part === "lead") {
    const tw = twigStages(ctx.dayIndex || 0);
    return { scene: "gather", gather: !w.night, twigs: tw, bees: w.bees && tw.max >= TWIG_FULL, butterfly: w.butterfly && tw.max >= TWIG_FULL, swallows: false, fluff: w.wind, w };
  }
  if (part === "day") return { scene: "tuck", greet: !w.night, bees: w.bees, butterfly: w.butterfly, swallows: w.swallows, fluff: w.wind, w };
  // Holy Week: nothing but the bundles, still (a gentle sway in the wind).
  return { scene: "rest", sway: w.wind, bees: false, butterfly: false, swallows: false, fluff: false, w };
}
// Which end of a card a bundle goes to: the end the child walks towards.
const tuckEnd = (dir) => (dir < 0 ? -1 : 1);

// ---- helpers
// Cards in the upper part of the screen, top to bottom, left to right.
function upperCards(cards, minW = 90) {
  return cards.filter((c) => c.width >= minW && c.top < innerHeight * 0.85).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);
}
// n cards spread over the list (not all in the top row).
function spread(cards, n) {
  if (cards.length <= n) return cards.slice();
  const step = cards.length / n;
  return Array.from({ length: n }, (_, i) => cards[Math.floor(i * step)]);
}
const firstBox = (d) => (d && !d.dead ? [...d.boxes.values()][0] || null : null);
// A sprite frame as html: a window of one frame over the strip.
function frameHtml(sp, f, x, y, cls = "", flip = false) {
  return `<div class="${cls}" style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px"><div style="position:absolute;inset:0;overflow:hidden;transform-origin:50% 100%;${flip ? "transform:scaleX(-1)" : ""}"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="transform:translateX(${-f * sp.w}px)"></div></div>`;
}
const setFrame = (el, sp, f) => { const img = el && el.querySelector("img"); if (img) img.style.transform = `translateX(${-f * sp.w}px)`; };
function pix(sp, x, y) {
  const el = document.createElement("div");
  el.style.cssText = `position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px`;
  el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}">`;
  return el;
}
// A small thing rising and fading from (x, y) in parent.
function rise(run, parent, sp, x, y, o = {}) {
  const el = pix(sp, x - sp.w / 2, y - sp.h);
  parent.appendChild(el);
  const dx = o.dx != null ? o.dx : (Math.random() - 0.5) * 14;
  run.fx(el, [{ transform: "translate(0,0) scale(.6)", opacity: 0 }, { transform: `translate(${dx * 0.3}px,-8px) scale(1)`, opacity: 1, offset: 0.25 }, { transform: `translate(${dx}px,-${o.up || 30}px) scale(1)`, opacity: 0 }],
    { duration: o.ms || 1800, delay: o.delay || 0, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
// Where an actor stands now (feet), read from its running transform (no layout).
function actorAt(el) {
  const t = getComputedStyle(el).transform, m = t && t !== "none" ? new DOMMatrixReadOnly(t) : { m41: -999, m42: -999 };
  const w = parseFloat(el.style.width), h = parseFloat(el.style.height);
  return { x: m.m41 + w / 2, y: m.m42 + h - 2, top: m.m42, d: el.fl && el.fl.style.transform ? -1 : 1 };
}
// Follow an actor while it is on the stage: tick(pos, el) every ~100 ms.
async function follow(run, el, tick) {
  while (el.isConnected && !run.dead && !run.halted) {
    tick(actorAt(el), el);
    if (!(await run.sleep(100))) return;
  }
}
// Breath puffs in the frost, from each mouth in turn.
function breath(run, mouths) {
  let next = 0, i = 0;
  return (pos) => {
    if (performance.now() < next) return;
    next = performance.now() + 1100 + Math.random() * 600;
    const m = mouths[i++ % mouths.length];
    puff(run, pos.x + pos.d * m[0], pos.top + m[1], { n: 3, spread: 7, colour: "#eef3fb", ms: 650 });
  };
}
function dress(run, el, look, sp, umbrella, snowSp) {
  if (look.acc === "umbrella") run.wear(el, sharedArt().umbrella, umbrella[0], umbrella[1], "umbrella");
  else if (look.acc === "snow") run.wear(el, snowSp, null, null, "snow");
  if (look.glow) run.glow(el, Math.max(100, sp.w * 2), sp.w / 2, sp.h / 2);
}

// ---- the twigs (lead-up): a few bare twigs at card corners, budding
function twigsFor(run, p) {
  const st = run.fl;
  if (st.twigs && !st.twigs.dead) return st.twigs;
  const cards = upperCards(DECOR.forPass(run.owner));
  if (cards.length < 2) return null;
  const sp = sprites().twigs, start = p.twigs.start;
  const spots = spread(cards, start.length).map((c, i) => ({ el: c.el, end: i % 2 ? 1 : -1, stage: start[i] }));
  return (st.twigs = run.decorate({
    id: "willow-twigs", zone: "top", h: sp.h, inset: 2, sink: 2, data: { spots, max: p.twigs.max },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      for (const s of box.data.spots) {
        if (s.el !== box.card.el) continue;
        box.el.insertAdjacentHTML("beforeend", frameHtml(sp, s.stage, s.end < 0 ? 0 : box.w - sp.w, 0, "tw", s.end > 0));
        s.node = box.el.lastChild;
      }
    },
    grow: (box) => [...box.el.children].forEach((el) => run.fx(el.firstChild, [{ transform: `${el.firstChild.style.transform} scaleY(0)` }, { transform: `${el.firstChild.style.transform} scaleY(1)` }], { duration: 900, delay: 200 + box.i * 220, easing: "ease-out", fill: "backwards" })),
  }));
}
// Some buds swell by a stage, with a little pop.
function swell(run, d, n) {
  if (!d || d.dead) return;
  const sp = sprites().twigs, ready = d.data.spots.filter((s) => s.stage < d.data.max).sort(() => Math.random() - 0.5).slice(0, n);
  for (const s of ready) {
    s.stage++;
    if (s.node && s.node.isConnected) {
      setFrame(s.node, sp, s.stage);
      run.fx(s.node, [{ transform: "scale(1)" }, { transform: "scale(1.12)", offset: 0.4 }, { transform: "scale(1)" }], { duration: 600, easing: "ease-out" });
    }
  }
}

// ---- the bundles (the day and after): at one end of each card they reach
function bundlesFor(run, spots) {
  const st = run.fl;
  if (st.bundles && !st.bundles.dead) return st.bundles;
  const sp = sprites().bundle;
  return (st.bundles = run.decorate({
    id: "willow-bundles", zone: "top", h: sp.h, inset: 4, sink: 3, data: { spots },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      const ctx = box.ctx || {}, look = bundleLook(weatherOf(ctx)), sway = ctx.part === "after" && weatherOf(ctx).wind;
      for (const s of box.data.spots) {
        if (s.el !== box.card.el) continue;
        const left = s.end < 0 ? 0 : box.w - sp.w;
        box.el.insertAdjacentHTML("beforeend", frameHtml(sp, look, left, 0, "bu", s.end > 0));
        s.node = box.el.lastChild;
        s.cx = box.x + left + sp.w / 2;
        s.top = box.y;
        if (s.fresh) {
          s.fresh = false;
          run.fx(s.node, [{ transform: "translateY(6px) scale(.5)", opacity: 0 }, { transform: "translateY(-2px) scale(1.08)", opacity: 1, offset: 0.6 }, { transform: "translateY(0) scale(1)", opacity: 1 }], { duration: 520, easing: "ease-out" });
        }
        if (sway) run.fx(s.node.firstChild, [{ transform: `${s.end > 0 ? "scaleX(-1) " : ""}rotate(-3deg)` }, { transform: `${s.end > 0 ? "scaleX(-1) " : ""}rotate(3deg)` }], { duration: 2600 + Math.random() * 900, direction: "alternate", iterations: Infinity, easing: "ease-in-out", delay: -Math.random() * 2000 });
      }
    },
  }));
}
// The bundles of the afterglow: every upper card, alternating ends, as they were left.
function restingSpots(cards) {
  return spread(upperCards(cards), MAX_BUNDLES).map((c, i) => ({ el: c.el, end: i % 2 ? 1 : -1 }));
}
// Add a bundle to a card (by element) at an end; false if it has one already.
function tuck(d, el, end) {
  if (!d || d.dead || d.data.spots.some((s) => s.el === el) || d.data.spots.length >= MAX_BUNDLES) return false;
  d.data.spots.push({ el, end, fresh: true });
  DECOR.redraw(d);
  return true;
}

// ---- bees at the catkins (in a bundle's or a twig's box: card-tied)
function bees(run, d, n = 2) {
  if (!d || d.dead || DECOR.state !== "shown") return;
  const sp = sprites().bee, spots = d.data.spots.filter((s) => s.node && s.node.isConnected).sort(() => Math.random() - 0.5).slice(0, n);
  spots.forEach((s, k) => {
    const box = s.node.parentNode, cx = parseFloat(s.node.style.left) + parseFloat(s.node.style.width) / 2, cy = 4;
    const el = pix(sp, cx - sp.w / 2, cy - sp.h / 2);
    box.appendChild(el);
    const wings = run.fx(el.firstChild, [{ transform: "translateX(0)" }, { transform: `translateX(${-2 * sp.w}px)` }], { duration: 160, iterations: Infinity, easing: "steps(2)" });
    const r = 12 + k * 3, side = s.end < 0 ? 1 : -1;
    const kf = [{ transform: `translate(${side * 120}px,-70px)`, opacity: 0 }];
    for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI * 4; kf.push({ transform: `translate(${Math.round(Math.cos(a) * r)}px,${Math.round(Math.sin(a * 2) * 5 - 4)}px)`, opacity: 1 }); }
    kf.push({ transform: `translate(${-side * 140}px,-80px)`, opacity: 0 });
    run.fx(el, kf, { duration: 6500 + k * 900, delay: k * 700, easing: "ease-in-out", fill: "both" }).finished.then(() => { wings.cancel(); el.remove(); }, () => el.remove());
  });
}

// ---- catkin fluff drifting across the screen in the wind (fixed to the screen)
function fluff(run, dir, n = 9) {
  for (let i = 0; i < n; i++) {
    const p = document.createElement("div");
    p.className = "pt";
    p.style.cssText = "background:#f6f4ec;width:5px;height:5px;border-radius:3px;box-shadow:0 0 0 1px rgba(110,112,125,.5);opacity:0";
    run.stage.appendChild(p);
    const y0 = 20 + Math.random() * 55, amp = 2 + Math.random() * 4, kf = [];
    for (let k = 0; k <= 10; k++) {
      const t = k / 10, u = dir > 0 ? t : 1 - t;
      kf.push({ transform: `translate(calc(${(u * 104 - 2).toFixed(1)}vw),calc(${(y0 + amp * Math.sin(t * 7 + i) + 6 * t).toFixed(1)}vh))`, opacity: t < 0.08 || t > 0.92 ? 0 : 0.85 });
    }
    run.fx(p, kf, { duration: 7000 + Math.random() * 4000, delay: i * 600 + Math.random() * 400, easing: "linear", fill: "both" }).finished.then(() => p.remove(), () => p.remove());
  }
}

// ---- the willow at the edge and the gathering under it (fixed to the screen)
// side: -1 = the left edge, 1 = the right edge. The willow leans in.
const WILLOW_OFF = 10; // px of it beyond the edge
// Horizontal position (CSS) of a thing x px in from the willow's edge, w wide.
const fromEdge = (side, x, w) => (side < 0 ? `${Math.round(x)}px` : `calc(100vw - ${Math.round(x + w)}px)`);
async function willowIn(run, side) {
  const st = run.fl;
  if (st.willow && st.willow.isConnected) return true;
  const sp = sprites().willow, el = run.actor(sp, "willow");
  if (side > 0) el.fl.style.transform = "scaleX(-1)";
  st.willow = el;
  st.willowSide = side;
  const at = (dx) => ({ transform: `translate(calc(${fromEdge(side, -WILLOW_OFF, sp.w)} + ${dx}px),calc(100vh - ${sp.h}px))` });
  return run.move(el, [at(side * sp.w), at(0)], 1400, "cubic-bezier(.2,.8,.3,1)");
}
async function willowOut(run) {
  const st = run.fl, el = st.willow;
  if (!el || !el.isConnected) return true;
  const sp = sprites().willow, side = st.willowSide;
  const at = (dx, o) => ({ transform: `translate(calc(${fromEdge(side, -WILLOW_OFF, sp.w)} + ${dx}px),calc(100vh - ${sp.h}px))`, opacity: o });
  const ok = await run.move(el, [at(0, 1), at(side * sp.w, 0)], 1200, "ease-in");
  el.remove();
  st.willow = null;
  return ok;
}
// The grandmother and the child come out from behind the willow, the child
// hops for a strand tip, a sprig drops into the bundle; they go back.
async function gather(run, ctx, side, carried) {
  const S = sprites(), sp = S.pair, wl = S.willow, look = LOOKS.of(ctx), w = weatherOf(ctx);
  const tips = WILLOW_TIPS.filter(([x, y]) => x >= 24 && y >= 32).sort((a, b) => b[1] - a[1]);
  const tip = tips[run.fl.seq % Math.max(1, tips.length)] || [32, 40];
  const tipX = -WILLOW_OFF + (tip[0] + 1) * 2, tipY = wl.h - (tip[1] + 1) * 2; // px from the edge / up from the bottom
  const kidX = (12 + 5 + 1) * 2; // the child's centre in the pair (px)
  const stand = Math.max(20, tipX - kidX); // the pair's left (from the edge) with the child under the tip
  const el = run.actor(sp, "gatherers");
  dress(run, el, look, sp, PAIR_UMBRELLA, S.pairSnow);
  const carry = [S.carry1, S.carry2, S.carry3].map((k) => { const img = run.wear(el, k, PAIR_CARRY[0], PAIR_CARRY[1], "carry"); img.style.opacity = "0"; return img; });
  const showCarry = (n) => carry.forEach((img, i) => { img.style.opacity = i === Math.min(2, n - 1) ? "1" : "0"; });
  showCarry(carried);
  const img = el.querySelector("img.st"), strips = el.querySelectorAll("img.st");
  const facing = (d) => { el.fl.style.transform = (side < 0) === (d > 0) ? "" : "scaleX(-1)"; };
  const at = (x, lift = 0) => ({ transform: `translate(calc(${fromEdge(side, x, sp.w)}),calc(100vh - ${sp.h + lift}px))` });
  const loop = () => [...strips].map((s) => run.loop(s, sp.w, 520, 4));
  const still = (f) => strips.forEach((s) => { s.style.transform = `translateX(${-f * sp.w}px)`; });
  const puffs = w.breath ? breath(run, PAIR_MOUTHS) : null;
  try {
    facing(1);
    let walking = loop();
    if (puffs) follow(run, el, puffs);
    if (!(await run.move(el, [at(-sp.w - 10), at(stand)], 1800))) return false;
    walking.forEach((a) => a.cancel());
    still(0);
    if (!(await run.sleep(500))) return false;
    // the child hops for the strand tip; the willow strand gives a little
    still(4);
    run.fx(el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-12px)", offset: 0.45 }, { transform: "translateY(0)" }], { duration: 560, easing: "ease-out" });
    if (run.fl.willow) run.fx(run.fl.willow.sq, [{ transform: "skewX(0deg)" }, { transform: `skewX(${side < 0 ? 1.5 : -1.5}deg)`, offset: 0.4 }, { transform: "skewX(0deg)" }], { duration: 900, easing: "ease-out" });
    // the sprig falls from the tip into the child's arms
    const sprig = run.actor(S.carry1, "sprig");
    const sx = (x) => fromEdge(side, x - S.carry1.w / 2, S.carry1.w);
    const from = { transform: `translate(calc(${sx(tipX)}),calc(100vh - ${tipY + 4}px))` }, to = { transform: `translate(calc(${sx(stand + PAIR_CARRY[0] + 6)}),calc(100vh - ${sp.h - PAIR_CARRY[1] + 4}px))` };
    await run.move(sprig, [from, to], 650, "cubic-bezier(.5,0,1,1)");
    sprig.remove();
    still(0);
    showCarry(carried + 1);
    run.fx(carry[Math.min(2, carried)], [{ transform: "scale(1.3)" }, { transform: "scale(1)" }], { duration: 300, easing: "ease-out" });
    if (!(await run.sleep(700))) return false;
    // and back behind the willow, homeward
    facing(-1);
    walking = loop();
    const ok = await run.move(el, [at(stand), at(-sp.w - 10)], 1700);
    walking.forEach((a) => a.cancel());
    return ok;
  } finally {
    el.remove();
  }
}

// ---- characters on the cards
// The two hand in hand, the child carrying the willow (lead) or the
// grandmother with her violet (the day).
function pairPass(run, ctx, side, o = {}) {
  const S = sprites(), look = LOOKS.of(ctx), sp = S.pair;
  let el = null;
  const p = cardPass(run, {
    sprite: sp, name: "pair", side, look, speed: 50, cycle: 560,
    dress: (e) => {
      el = e;
      dress(run, e, look, sp, PAIR_UMBRELLA, S.pairSnow);
      if (o.carry) run.wear(e, [S.carry1, S.carry2, S.carry3][Math.min(2, o.carry - 1)], PAIR_CARRY[0], PAIR_CARRY[1], "carry");
      if (o.violet) run.wear(e, S.violet, PAIR_VIOLET[0], PAIR_VIOLET[1], "violet");
    },
  });
  if (el && ctx.band === "freezing") follow(run, el, breath(run, PAIR_MOUTHS));
  return p;
}
// The child alone with a bundle, tucking one at the end of each card it
// reaches that has none yet (at most TUCKS_PER_PASS per pass).
function kidPass(run, ctx, side, d) {
  const S = sprites(), look = LOOKS.of(ctx), sp = S.kid;
  let el = null, tucked = 0;
  const p = cardPass(run, {
    sprite: sp, name: "child", side, look,
    dress: (e) => {
      el = e;
      dress(run, e, look, sp, KID_UMBRELLA, S.kidSnow);
      run.wear(e, S.carry3, KID_CARRY[0], KID_CARRY[1], "carry");
    },
  });
  const puffs = ctx.band === "freezing" ? breath(run, KID_MOUTH) : null;
  if (el) follow(run, el, (pos, e) => {
    if (puffs) puffs(pos);
    if (tucked >= TUCKS_PER_PASS || !d || d.dead || DECOR.state !== "shown") return;
    const c = DECOR.cards.find((k) => Math.abs(pos.y - k.top) < 6 && pos.x > k.left && pos.x < k.left + k.width);
    if (!c || !upperCards([c]).length) return;
    const end = tuckEnd(pos.d), edge = end > 0 ? c.left + c.width - 4 - S.bundle.w / 2 : c.left + 4 + S.bundle.w / 2;
    if (Math.abs(pos.x - edge) > 34) return;
    if (tuck(d, c.el, end)) {
      tucked++;
      run.fx(e.fr, [{ transform: "translateY(0)" }, { transform: "translateY(4px) scale(1,.9)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 420, easing: "ease-out" });
    }
  });
  return p;
}

// ---- the name-day greeting (the day): she waits on a card, the child comes
// with a violet; a few little flowers rise. A decoration scene (card-tied).
function greetingFor(run, avoid) {
  const cards = upperCards(DECOR.forPass(run.owner), 200).filter((c) => !avoid.includes(c.el));
  const c = cards.sort((a, b) => b.width - a.width)[0];
  if (!c) return null;
  const S = sprites();
  return run.decorate({
    id: "name-day", zone: "top", h: S.gran.h, inset: 10, sink: 2, data: { el: c.el, stage: "wait", t0: 0, ms: 1 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { drawGreeting(run, box); },
    grow: (box) => { const g = box.el.querySelector(".gran"); if (g) run.fx(g, [{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 700, easing: "ease-out", fill: "backwards" }); },
  });
}
function greetSpots(box) {
  const S = sprites(), gx = Math.round(Math.min(box.w - S.gran.w - 4, Math.max(S.kidGive.w + 40, box.w * 0.62)));
  return { gx, meet: gx - S.kidGive.w + 4, start: 0 };
}
function drawGreeting(run, box) {
  const S = sprites(), D = box.data, P = greetSpots(box), ctx = box.ctx || {}, wet = ctx.family === "rain" || ctx.family === "storm";
  if (D.stage === "gone") { box.el.innerHTML = ""; return; }
  const gf = D.stage === "give" ? 1 : D.stage === "thanks" ? 2 : 0;
  let html = frameHtml(S.gran, gf, P.gx, 0, "gran", true);
  const t = Math.min(1, (performance.now() - D.t0) / D.ms);
  const kx = D.stage === "walk" ? P.start + (P.meet - P.start) * t : P.meet;
  if (D.stage !== "wait") html += frameHtml(S.kidGive, D.stage === "give" ? 4 : 0, kx, S.gran.h - S.kidGive.h, "kid");
  box.el.innerHTML = html;
  const umb = sharedArt().umbrella, k = box.el.querySelector(".kid");
  if (wet && k) k.insertAdjacentHTML("beforeend", `<img alt="" data-look="umbrella" src="${umb.url}" width="${umb.w}" height="${umb.h}" style="position:absolute;left:${KID_UMBRELLA[0]}px;top:${KID_UMBRELLA[1]}px">`);
  if (D.stage === "walk" && k) {
    run.fx(k.querySelector("img"), [{ transform: "translateX(0)" }, { transform: `translateX(${-4 * S.kidGive.w}px)` }], { duration: 480, iterations: Infinity, easing: "steps(4)" });
    run.fx(k, [{ transform: "translateX(0)" }, { transform: `translateX(${(P.meet - P.start) * (1 - t)}px)` }], { duration: Math.max(1, D.ms * (1 - t)), fill: "forwards" });
  }
}
async function greeting(run, d) {
  if (!d || d.dead) return true;
  const S = sprites(), set = (stage, ms = 1) => { d.data.stage = stage; d.data.t0 = performance.now(); d.data.ms = ms; DECOR.redraw(d); };
  if (!(await run.sleep(1400))) return false;
  let box = firstBox(d);
  const walkMs = box ? Math.max(1400, ((greetSpots(box).meet - greetSpots(box).start) / 60) * 1000) : 2500;
  set("walk", walkMs);
  box = firstBox(d);
  const k = box && box.el.querySelector(".kid");
  if (k) run.fx(k.firstChild, [{ transform: "translateY(-50px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.5,0,1,1)" });
  if (!(await run.sleep(walkMs))) return false;
  set("give");
  if (!(await run.sleep(1500))) return false;
  set("thanks");
  box = firstBox(d);
  if (box) { const P = greetSpots(box); [[-8, 0], [8, 380], [0, 760]].forEach(([dx, delay]) => rise(run, box.el, S.violet, P.gx + S.gran.w / 2, 2, { dx, delay, up: 34, ms: 2000 })); }
  if (!(await run.sleep(2600))) return false;
  set("gone");
  DECOR.retire(d);
  return true;
}

// ---- fixed to the screen
function swallows(run, d) {
  return flyby(run, {
    sprite: sprites().swallows, name: "swallows", dir: d, ms: 4200, frames: 2, frameMs: 180,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 14 + 9 * Math.sin(t * Math.PI) - 6 * t }),
  });
}
function butterfly(run, d) {
  return flyby(run, {
    sprite: sprites().butterfly, name: "butterfly", dir: d, ms: 11000, frames: 2, frameMs: 150,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 56 + 8 * Math.sin(t * Math.PI * 5) - 10 * t }), slope: () => 0,
  });
}

// ---- one sequence
async function florii(run, ctx) {
  const st = run.fl || (run.fl = { seq: 0, carried: 0 }), p = plan(ctx), w = p.w;
  st.seq++;
  const side = st.seq % 2 ? 1 : -1;
  const extras = [];
  if (p.fluff) extras.push(run.sleep(1500).then((ok) => ok && fluff(run, side)));
  if (p.butterfly && st.seq % 2 === 1) extras.push(run.sleep(4000).then((ok) => ok && butterfly(run, -side)));

  if (p.scene === "gather") {
    // The lead-up: the twigs on the card corners bud a little more; the
    // willow leans in at an edge; the two gather a sprig under it and walk
    // the cards homeward with the growing bundle.
    if (!(await run.settle(1500))) return;
    const tw = twigsFor(run, p);
    if (st.seq > 1) swell(run, tw, 1 + Math.floor(Math.random() * 2));
    if (p.bees && st.seq > 1) bees(run, tw, 1);
    const wside = st.wside || (st.wside = Math.random() < 0.5 ? -1 : 1);
    if (p.gather) {
      if (!(await willowIn(run, wside))) return;
      if (st.carried < 3) {
        if (!(await gather(run, ctx, wside, st.carried))) return;
        st.carried++;
      } else if (!(await run.sleep(1200))) return;
    }
    if (await run.settle(1500)) await pairPass(run, ctx, -wside, { carry: Math.max(1, st.carried) });
    if (run.left() < 6000) await willowOut(run);
  } else if (p.scene === "tuck") {
    // The day: the first bundle is already on a card (at the door); the child
    // tucks one on card after card; once a window, by daylight, the child
    // gives the grandmother a violet for her name day; bees and swallows.
    if (!(await run.settle(1500))) return;
    let d = st.bundles && !st.bundles.dead ? st.bundles : null;
    if (!d) {
      const first = upperCards(DECOR.forPass(run.owner))[0];
      d = bundlesFor(run, first ? [{ el: first.el, end: -1 }] : []);
    }
    if (p.swallows && st.seq % 2 === 1) extras.push(run.sleep(st.seq === 1 ? 2500 : 5000).then((ok) => ok && swallows(run, side)));
    if (p.bees) extras.push(run.sleep(1000).then((ok) => ok && bees(run, d, 2)));
    if (p.greet && !st.greeted) {
      st.greeted = true;
      const g = greetingFor(run, d.data.spots.map((s) => s.el));
      if (g && !(await greeting(run, g))) return;
    }
    const full = d.data.spots.length >= Math.min(MAX_BUNDLES, upperCards(DECOR.cards).length);
    if (await run.settle(1500)) {
      if (full && st.greeted) await pairPass(run, ctx, side, { violet: true });
      else await kidPass(run, ctx, side, d);
    }
  } else {
    // Monday and Tuesday of Holy Week: the bundles stay where they were put.
    if (!(await run.settle(1500))) return;
    if (!st.bundles || st.bundles.dead) bundlesFor(run, restingSpots(DECOR.forPass(run.owner)));
    if (!(await run.sleep(12000))) return;
  }
  await Promise.all(extras);
  await run.sleep(1000);
}

defineSeason({
  id: "florii",
  name: "Florii",
  date: DATE.orthodoxEaster(-7),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true, // late snow happens in April: caps while it snows
  play: florii,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" }, // like the others (a late snow): the cleanup count stays stable whatever the real weather
    caps: true,
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
    decor: { name: "the willow bundles", id: "willow-bundles", min: 1 },
  },
  internals: {
    ART, FL_PAL, GRAN_UP, GRAN_STAND, KID, KID_GIVE, PAIR, CARRY, VIOLET, TWIGS, TWIG_FULL, BUNDLE, DRY, BEADED, SNOWY, WILLOW, WILLOW_TIPS,
    BEE, BUTTERFLY, SWALLOWS, TUCKS_PER_PASS, MAX_BUNDLES, weatherOf, twigStages, bundleLook, plan, tuckEnd, restingSpots, upperCards, snowTop, stamp, sprites,
  },
});
} // end of the show's own code
}

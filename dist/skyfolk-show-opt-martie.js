// Skyfolk 0.1.2-beta.1, show file "opt-martie": built from src/seasons/opt-martie.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due (docs/DECISIONS.md, "Show files").
export const version = "0.1.2-beta.1";
export const id = "opt-martie";
export default function (K) {
"use strict";
const { DATE, DECOR, LOOKS, PAL, cardPass, defineSeason, flyby, fr, lazyArt, puff, rule, sharedArt } = K;
{ // the show's own code
// opt-martie: 8 Martie, 8 Mar (lead-up 6–7: a child draws a card for mum, an "8" and a tulip, and hides a bouquet behind a card; the day: a flower grows on every card and opens through the day, the child brings a flower and the card to a grandmother, a mother and a teacher waiting on the cards, one hug and one heart each, bees in mild sun; afterglow 9–10: the bouquet in a vase on a card beside the card, petals falling on the second day)
//
// 8 Martie (International Women's Day) as it is kept in Romania: the day of
// mothers, grandmothers and women teachers, with spring flowers (tulips,
// hyacinths, mimosa branches) and a card the children draw themselves. It is
// about appreciation: the women are shown as different people (a grandmother
// in a shawl with her glasses, a mother in a coat, a teacher with a book) and
// never with kitchen or housework things; the one heart comes with the hug.
//
// The date sits inside Mărțișor's days (1–9 March): on 8 March both are on
// their main day, and by the overlap rule the holiday with more main days
// (Mărțișor, nine) yields the date, so 8 Martie keeps its only day. 6–7 and
// 9–10 March are Mărțișor's, so the lead-up and the afterglow show only in
// preview; they are kept light but real.
//
// Card-tied (run.decorate): the flowers on the cards, the drawing, the hidden
// bouquet, the meeting, the vase. On the cards (cardPass): the child.
// Fixed to the screen (flyby): the bees, the petals in the wind. Weather:
// snow (the flowers come up through the snow caps and wear a little snow
// hat), rain (the child keeps the bouquet under an umbrella, droplets sparkle
// on the flowers), freezing (the bouquet wrapped in paper, breath puffs),
// wind (petals blow across the screen), night (flowers closed; the card and
// the bouquet wait on a card in a lantern glow), hot (the flowers droop until
// the child comes round with a watering can).

// ---- art
const WM_PAL = {
  ...PAL,
  p: "#ef7fae", // pink tulip
  m: "#f6a9bd", // a blush
  c: "#8a5fd0", // hyacinth
  q: "#c3a2f2", // hyacinth, light
  i: "#8fd463", // fresh green
  f: "#fbe9a0", // mimosa, light
  h: "#b4b4be", // grey hair
  x: "#dedee6", // light grey (paper, hair shine)
  j: "#3f7f88", // teal coat
  t: "#a55a8a", // plum shawl
  z: "#cbe8f0", // vase glass
};
const blank = (w, h) => Array.from({ length: h }, () => ".".repeat(w));
const padTo = (rows, w) => rows.map((r) => r + ".".repeat(Math.max(0, w - r.length)));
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
const mirror = (rows) => rows.map((r) => [...r].reverse().join(""));
const recolour = (rows, map) => rows.map((r) => [...r].map((ch) => map[ch] || ch).join(""));
// Snow resting on a character: an overlay on the outlined frame grid
// (ring: false) whitening the top pixel of every column in the top rows.
function snowTop(frames, maxRow = 3) {
  return frames.map((f) => {
    const W = f[0].length + 2, g = blank(W, f.length + 2).map((r) => [...r]);
    for (let x = 0; x < f[0].length; x++) for (let y = 0; y <= maxRow; y++) if (f[y][x] !== ".") { g[y + 1][x + 1] = "n"; break; }
    return g.map((r) => r.join(""));
  });
}

// The child, 11 × 16, facing right: dark hair, red jumper, blue trousers.
// The front hand (art 9, 10) holds what the child carries.
const CHILD_UP = [
  "...aaaa....", "..aaaaaa...", ".aaaaaaaa..", ".aassssss..", ".aassskss..", ".aassssss..", "..ssssms...", "...ssss....",
  "..rrrrrr...", ".rrrrrrr...", ".rrrrrrrss.", ".rrrrrr....", "..uuuuu....",
];
const CHILD_LEGS = [
  ["..uu.uu....", ".uu...uu...", ".kk...kkk.."], ["...uuu.....", "...uuu.....", "...kkkk...."],
  ["..uu.uu....", "..uu..uu...", "..kk..kkk.."], ["...uuu.....", "...u.uu....", "...kkkk...."],
  ["..uu..uu...", ".uu....uu..", ".kk....kk.."], [".uu....uu..", "uu......uu.", "kk......kk."],
];
const CHILD_SLIP = { 9: "srrrrrrr.s.", 10: ".rrrrrrrss." };
const CHILD = CHILD_LEGS.map((legs, f) => [...fr(CHILD_UP, f === 5 ? CHILD_SLIP : {}), ...legs]);
// Offering: the arm raised towards the person (the bouquet goes up with it).
const CHILD_GIVE = [...fr(CHILD_UP, { 9: ".rrrrrrrss.", 10: ".rrrrrr...." }), ...CHILD_LEGS[1]];
// Sitting on a card, drawing (12 × 13): the crayon hand moves (2 frames).
const CHILD_SIT_UP = CHILD_UP.slice(0, 9).map((r) => r + ".");
const CHILD_SIT = [
  [...CHILD_SIT_UP, ".rrrrrrrsy..", ".rrrrrr.....", ".uuuuuuuuu..", ".uuuuuuuuukk"],
  [...CHILD_SIT_UP, ".rrrrrrr....", ".rrrrrrsy...", ".uuuuuuuuu..", ".uuuuuuuuukk"],
];

// What the child carries (on the outlined grid; HOLD: where it goes on the
// child, px from the child's top-left, so its grip is in the front hand).
const BOUQUET = [".r..p..", "rrr.ppp", "rrryppp", ".ryfyp.", ".eiyie.", "..eie..", "..uuu..", "..eie..", "...e..."];
const BOUQUET_WRAP = [".r..p..", "rrrypp.", "wrryypw", "wwwwwww", ".wxwwx.", ".wwwxw.", "..uuu..", "..wxw..", "...w..."];
const CAN = [".vvv....", "v...v..v", "vvvvv.v.", "vvvvvv..", "vvvvv..."];
const HOLD = { bouquet: [12, 8], give: [12, 6], can: [14, 20] };
const UMB = [2, -12]; // the shared umbrella's top-left: its shaft ends in the front hand

// The women, 13 × 20, facing right; frames: waiting (0), holding the tulip
// she was given (1). A grandmother (grey bun, glasses, plum shawl), a mother
// (long hair, teal coat, boots), a teacher (dark bob, red cardigan, a book).
const GRAN_W = [
  ".....hh......", "....hhhh.....", "...hxhhhh....", "..hhhhhhhh...", "..hhhssssss..", "..hhskkskks..", "..hhsssssss..", "...hssssms...",
  ".....ssss....", "....ttttt....", "...ttttttt...", "..ttttttttt..", "..ttwtttttt..", "..ttttttttts.", "..uuuuuuuu...", "..uuuuuuuu...",
  "..uuuuuuuu...", "..uuuuuuuuu..", "..uuuuuuuuu..", "...kk...kk...",
];
const MUM_W = [
  ".............", "....aaaa.....", "...aaaaaa....", "..aaaaaaaa...", "..aaassssss..", "..aaassskss..", "..aaassssss..", "..aaasssms...",
  "..aa..sss....", "...jjjjjjj...", "..jjjjjjjjj..", "..jjjyjjjjj..", "..jjjjjjjjj..", "..jjjyjjjjs..", "..jjjjjjjj...", "..jjjyjjjj...",
  "..jjjjjjjj...", "...kk..kk....", "...kk..kk....", "..bbb..bbb...",
];
const TEACHER_W = [
  ".............", "....kkkk.....", "...kkkkkk....", "..kkkkkkkk...", "..kkkssssss..", "..kkksskss...", "..kkksssss...", "..kk.ssmss...",
  ".....ssss....", "...dddwddd...", "..ddddwdddd..", "..dduuuuddd..", "..ddunnudd...", "..dduuuudds..", "...aaaaaaa...", "...aaaaaaa...",
  "..aaaaaaaaa..", "....ss.ss....", "....ss.ss....", "...kkk.kkk...",
];
// Holding the tulip in the front hand, a little smile (the mouth row).
const holding = (w) => stamp(fr(w, { 13: w[13].slice(0, 10) + "..." }), ["..p", ".pp", "..e", "..e", "..e", ".se"], 10, 7);
const WOMEN = { gran: [GRAN_W, holding(GRAN_W)], mum: [MUM_W, holding(MUM_W)], teacher: [TEACHER_W, holding(TEACHER_W)] };
const SLEEVE = { gran: "t", mum: "j", teacher: "d" };
// The hug, 21 × 20: the child (left, facing right) and the woman (right,
// facing left) with her arm round the child's back.
function hugFrame(who) {
  const s = SLEEVE[who], w = mirror(WOMEN[who][0]);
  let g = stamp(blank(21, 20), [...CHILD_UP, ...CHILD_LEGS[1]], 1, 4);
  g = stamp(g, w, 8, 0);
  g = fr(g, { 12: g[12].slice(0, 3) + "s" + s.repeat(6) + g[12].slice(10), 13: g[13].slice(0, 4) + s.repeat(5) + g[13].slice(9) });
  return g;
}
const HUGS = Object.fromEntries(Object.keys(WOMEN).map((k) => [k, [hugFrame(k)]]));
const RECIPIENTS = ["gran", "mum", "teacher"];

// The hand-drawn card, 9 × 10 (propped up): blank (0), the "8" (1), the
// stem and leaves (2), the tulip and a small heart (3: done).
const SHEET_DONE = [
  "wwwwwwwww", "wpwpwuuuw", "wpppwuwuw", "wpppwuuuw", "wwewwuwuw", "weewwuuuw", "wwewwwwww", "wweewrwrw", "wwewwrrrw", "wwwwwwrww",
];
const SHEET = [
  SHEET_DONE.map((r) => r.replace(/[^w]/g, "w")),
  SHEET_DONE.map((r) => r.replace(/[^wu]/g, "w")),
  SHEET_DONE.map((r) => r.replace(/[^wue]/g, "w")),
  SHEET_DONE,
];
const SHEET_STAGES = SHEET.length - 1;

// Flowers on the cards, 7 × 12: sprout (0), bud (1), open (2), closed for
// the night (3), drooping in the heat (4). Kinds: three tulips, a hyacinth,
// a mimosa branch.
const STEM = ["...e...", "...e.i.", ".i.eii.", ".iie...", "..ie...", "...e...", "..eee.."];
const SPROUT = [...blank(7, 8), "...i...", "..ii...", "..ie...", "..eee.."];
const HEADS = {
  tulip: {
    bud: [".......", ".......", "...i...", "..CiC..", "..CCC.."], open: [".......", ".C.C.C.", ".CCCCC.", ".CCCCC.", "..CCC.."],
    closed: [".......", "..C.C..", "..CCC..", "..CCC..", "...C..."], droop: ["....ee.", "...e..e", "...e.CC", ".i.eCCC", ".iie.C."],
  },
  hyacinth: {
    bud: [".......", ".......", "...i...", "..iqi..", "..qiq.."], open: ["...q...", "..qcq..", ".cqcqc.", ".qcqcq.", "..cqc.."],
    closed: [".......", "...q...", "..qcq..", "..cqc..", "..qcq.."], droop: ["....ee.", "...e.qc", "...ecqc", ".i.eqcq", ".iie.c."],
  },
  mimosa: {
    bud: [".......", ".......", "..i.i..", ".iei.i.", "..ie..."], open: [".y..f..", "yfy.yfy", ".y.e.y.", "..fye.y", ".yfe..."],
    closed: [".......", "..y....", ".yy.y..", "..ye.y.", "..ye..."], droop: ["....ee.", "...e.yf", "...eyfy", ".i.e.y.", ".iie..."],
  },
};
function flowerFrames(kind, colour) {
  const H = HEADS[kind], c = (rows) => rows.map((r) => r.replace(/C/g, colour));
  const top = (head) => [...c(head), ...STEM];
  const droop = [...blank(7, 3), ...c(H.droop), ...STEM.slice(3), "...e...", "..eee.."].slice(0, 12);
  return [SPROUT, top(H.bud), top(H.open), top(H.closed), droop];
}
const KINDS = [["tulip", "r"], ["hyacinth", "c"], ["tulip", "p"], ["mimosa", "y"], ["tulip", "y"]];
const FLOWERS = KINDS.map(([k, c]) => flowerFrames(k, c));
// In snow: a little snow hat on each head and a mound round the stem.
const snowHat = (f, i) => {
  if (i === 0) return fr(f, { 11: "nneeenn" });
  const g = f.map((r) => [...r]);
  for (let x = 0; x < 7; x++) for (let y = 0; y < 8; y++) if (g[y][x] !== ".") { if (g[y][x] !== "e" && g[y][x] !== "i") g[y][x] = "n"; break; }
  g[11] = [..."nneeenn"];
  g[10] = [...g[10].join("").replace(/^\.\./, "nn").replace(/\.\.$/, "nn")];
  return g.map((r) => r.join(""));
};
const FLOWERS_SNOW = FLOWERS.map((frames) => frames.map(snowHat));
const SPROUTF = 0, BUD = 1, OPEN = 2, CLOSED = 3, DROOP = 4;

// The bouquet in a jar (the night of the day), 7 × 13, and in a vase (the
// afterglow), 11 × 16: full (0), a tulip losing its petals (1).
const JAR = [...BOUQUET.slice(0, 6), ".zzzzz.", ".zeiez.", ".zvvvz.", ".zvvvz.", ".zvvvz.", ".zzzzz.", "......."].slice(0, 13);
const VASE_FULL = [
  "..p...r....", ".ppp.rrr...", ".ppp.rrr.y.", "q.p.c.r.yfy", "cq.eqee..y.", ".ce.ce.e.e.", "..eeeeee...", "...eeeee...",
  "..zzzzzzz..", "..zeeeeez..", "..zveveez..", "..zvvvvvz..", "...zvvvz...", "...zvvvz...", "..zzvvvzz..", "..zzzzzzz..",
];
const VASE = [VASE_FULL, fr(VASE_FULL, { 0: "......r....", 1: "..p..rrr...", 2: ".p.p.rrr.y.", 3: "q...c.r.yfy" })];

// Small things: the one heart (5 × 4), a bee (7 × 5, wings up / down),
// petals (3 × 2, tumbling).
const HEART = ["rr.rr", "rmrrr", ".rrr.", "..r.."];
const BEE = [["..nn...", ".nnn...", "kykyky.", "ykykyk.", ".k.k..."], [".......", ".......", "kykyky.", "ykykykn", ".k.knn."]];
const PETAL = (c) => [[`${c}${c}.`, `.${c}${c}`], [`.${c}.`, `${c}${c}${c}`]];

const ART = {
  child: { frames: CHILD, pal: WM_PAL }, childSnow: { frames: snowTop(CHILD), ring: false },
  childGive: { frames: [CHILD_GIVE], pal: WM_PAL }, childSit: { frames: CHILD_SIT, pal: WM_PAL },
  bouquet: { frames: [BOUQUET], pal: WM_PAL }, bouquetWrap: { frames: [BOUQUET_WRAP], pal: WM_PAL }, can: { frames: [CAN], pal: WM_PAL },
  gran: { frames: WOMEN.gran, pal: WM_PAL }, mum: { frames: WOMEN.mum, pal: WM_PAL }, teacher: { frames: WOMEN.teacher, pal: WM_PAL },
  hugGran: { frames: HUGS.gran, pal: WM_PAL }, hugMum: { frames: HUGS.mum, pal: WM_PAL }, hugTeacher: { frames: HUGS.teacher, pal: WM_PAL },
  sheet: { frames: SHEET, pal: WM_PAL },
  ...Object.fromEntries(FLOWERS.map((f, i) => [`flower${i}`, { frames: f, pal: WM_PAL }])),
  ...Object.fromEntries(FLOWERS_SNOW.map((f, i) => [`flowerSnow${i}`, { frames: f, pal: WM_PAL }])),
  jar: { frames: [JAR], pal: WM_PAL }, vase: { frames: VASE, pal: WM_PAL },
  heart: { frames: [HEART], pal: WM_PAL }, bee: { frames: BEE, pal: WM_PAL },
  petalP: { frames: PETAL("p"), pal: WM_PAL }, petalR: { frames: PETAL("r"), pal: WM_PAL }, petalY: { frames: PETAL("y"), pal: WM_PAL },
};
const sprites = lazyArt(ART);
const HUG_SP = { gran: "hugGran", mum: "hugMum", teacher: "hugTeacher" };
const CHILD_MOUTH = [[5, 14]];

// ---- the story, as pure choices (the unit tests check them)
const WINDY = new Set(["windy", "windy-variant"]);
function weatherOf(ctx) {
  const wet = ctx.family === "rain" || ctx.family === "storm", night = ctx.phase === "night";
  return {
    wet, night,
    snow: ctx.family === "snow",
    freezing: ctx.band === "freezing",
    hot: ctx.band === "hot" && !wet && !night,
    wind: WINDY.has(ctx.condition),
    // Bees: sunny or bright and mild or warmer (a clear, cool March afternoon will do too).
    bees: ((ctx.family === "clear" || ctx.family === "partly") && ["mild", "warm", "hot"].includes(ctx.band) || (ctx.family === "clear" && ctx.band === "cool"))
      && !night && ctx.phase !== "dawn" && !WINDY.has(ctx.condition),
  };
}
// How far the flowers are at the start of a window on the day (they open
// through the day, a little more every sequence).
const bloomBase = (phase) => ({ dawn: 0, morning: 1, afternoon: 2, dusk: 3, night: 3 })[phase] ?? 1;
// One flower's frame: its own lag behind the bloom level, closed at night,
// drooping in the heat until watered.
function flowerFrame(level, lag, w, watered) {
  const s = Math.max(SPROUTF, Math.min(OPEN, level - lag));
  if (w.night) return s >= BUD ? CLOSED : s;
  if (w.hot && s === OPEN && !watered) return DROOP;
  return s;
}
// Which flowers a card gets: n-th card seen (reading order), j-th flower on it.
const KIND_SEQ = [0, 3, 1, 2, 3, 4, 1, 0, 4, 2];
const kindOf = (n, j) => KIND_SEQ[(n + j * 5) % KIND_SEQ.length];
const lagOf = (n, j) => (n * 2 + j) % 3;
// Who waits on the n-th meeting of the window.
const recipient = (seq) => RECIPIENTS[(Math.max(1, seq) - 1) % RECIPIENTS.length];
function plan(ctx) {
  const w = weatherOf(ctx), di = ctx.dayIndex || 0;
  const carry = w.freezing ? "bouquetWrap" : "bouquet";
  if (ctx.part === "lead") {
    // 6 Mar: the drawing begins (the 8, the stem); 7 Mar: it is finished and the bouquet is hidden.
    return { scene: "draw", sheetFrom: di === 0 ? 0 : 2, sheetTo: di === 0 ? 2 : SHEET_STAGES, hide: di >= 1, carry, w };
  }
  if (ctx.part === "day") {
    if (w.night) return { scene: "night", level: bloomBase("night"), carry, w };
    return { scene: "give", level: bloomBase(ctx.phase), water: w.hot, carry, w };
  }
  const second = (ctx.daysFromDay || 1) >= 2;
  return { scene: w.night ? "vase-night" : "vase", who: second ? "mum" : "gran", petals: second, vase: second ? 1 : 0, w };
}

// ---- helpers
function upperCards(cards, minW = 90) {
  return cards.filter((c) => c.width >= minW && c.top < innerHeight * 0.85).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);
}
// Cards below the top row (tall things on the top row would cover the header above it), else any.
function lowCards(cards, minW) {
  const U = upperCards(cards, minW), low = U.filter((c) => c.top >= U[0].top + 60 && c.top < innerHeight * 0.7);
  return low.length ? low : U;
}
const firstBox = (d) => (d && !d.dead ? [...d.boxes.values()][0] || null : null);
function frameHtml(sp, f, x, y, cls = "", flip = false) {
  return `<div class="${cls}" style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px"><div style="position:absolute;inset:0;overflow:hidden;${flip ? "transform:scaleX(-1)" : ""}"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="display:block;transform:translateX(${-f * sp.w}px)"></div></div>`;
}
const setFrame = (el, sp, f) => { const img = el && el.querySelector("img"); if (img) img.style.transform = `translateX(${-f * sp.w}px)`; };
// A picture pinned inside a frameHtml element (an item in a hand, an umbrella).
function pinHtml(sp, x, y, look) {
  return `<img alt="" data-look="${look}" src="${sp.url}" width="${sp.w}" height="${sp.h}" style="position:absolute;left:${x}px;top:${y}px">`;
}
function pix(sp, x, y) {
  const el = document.createElement("div");
  el.style.cssText = `position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px`;
  el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="display:block">`;
  return el;
}
// A small thing rising and fading from (x, y) in parent (the heart).
function rise(run, parent, sp, x, y, o = {}) {
  const el = pix(sp, x - sp.w / 2, y - sp.h);
  el.className = o.cls || "";
  parent.appendChild(el);
  run.fx(el, [{ transform: "translate(0,0) scale(.6)", opacity: 0 }, { transform: "translate(0,-8px) scale(1)", opacity: 1, offset: 0.25 }, { transform: `translate(0,-${o.up || 34}px) scale(1)`, opacity: 0 }],
    { duration: o.ms || 2200, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
function actorAt(el) {
  const t = getComputedStyle(el).transform, m = t && t !== "none" ? new DOMMatrixReadOnly(t) : { m41: -999, m42: -999 };
  const w = parseFloat(el.style.width), h = parseFloat(el.style.height);
  return { x: m.m41 + w / 2, y: m.m42 + h - 2, top: m.m42, d: el.fl && el.fl.style.transform ? -1 : 1 };
}
async function follow(run, el, tick) {
  while (el.isConnected && !run.dead && !run.halted) {
    tick(actorAt(el), el);
    if (!(await run.sleep(100))) return;
  }
}
function breath(run, cold, mouths) {
  let next = 0, i = 0;
  return (pos) => {
    if (!cold || performance.now() < next) return;
    next = performance.now() + 1100 + Math.random() * 600;
    const m = mouths[i++ % mouths.length];
    puff(run, pos.x + pos.d * m[0], pos.top + m[1], { n: 3, spread: 7, colour: "#eef3fb", ms: 650 });
  };
}

// ---- the flowers: one or two on every card (a decoration)
function flowersFor(run, p) {
  const st = run.wm;
  if (st.flowers && !st.flowers.dead) return st.flowers;
  const h = sprites().flower0.h;
  return (st.flowers = run.decorate({
    id: "flowers", zone: "top", h, inset: 4, sink: 3,
    data: { level: p.level, cards: new Map(), seen: 0, watered: new Set(), spots: [], last: new Map() },
    pick: (cards) => cards.filter((c) => c.width >= 60),
    draw(box) { drawFlowers(run, box); },
    grow: (box) => [...box.el.querySelectorAll(".fl")].forEach((el, i) => {
      run.fx(el, [{ transform: `translateY(${h}px)` }, { transform: "translateY(0)" }], { duration: 1300, delay: 200 + box.i * 220 + i * 140, easing: "cubic-bezier(.2,.8,.3,1)", fill: "backwards" });
      if (box.ctx && box.ctx.family === "snow") run.later(400 + box.i * 220, () => puff(run, box.x + parseFloat(el.style.left) + 9, box.y + box.h - 3, { parent: box.el.parentNode, n: 5, spread: 16 }));
    }),
  }));
}
function drawFlowers(run, box) {
  const S = sprites(), D = box.data, ctx = box.ctx || run.ctx(), w = weatherOf(ctx), snow = w.snow;
  let info = D.cards.get(box.card.el);
  if (!info) D.cards.set(box.card.el, (info = { n: D.seen++, count: box.w > 300 ? 2 : 1 }));
  D.spots = D.spots.filter((s) => s.card !== box.card.el);
  const sp0 = S.flower0, fracs = info.count === 2 ? [0.06, 0.94] : [info.n % 2 ? 0.08 : 0.92];
  box.el.style.overflow = "visible";
  fracs.forEach((frac, j) => {
    const kind = kindOf(info.n, j), key = `${info.n}-${j}`, k = (snow ? S[`flowerSnow${kind}`] : S[`flower${kind}`]);
    const f = flowerFrame(D.level, lagOf(info.n, j), w, D.watered.has(key));
    const left = Math.round(frac * Math.max(0, box.w - sp0.w));
    box.el.insertAdjacentHTML("beforeend", frameHtml(k, f, left, 0, "fl"));
    const node = box.el.lastChild;
    node.dataset.frame = f;
    node.dataset.kind = kind;
    D.spots.push({ card: box.card.el, key, cx: box.x + left + sp0.w / 2, top: box.card.top, node, frame: f });
    const was = D.last.get(key);
    D.last.set(key, f);
    if (was != null && was !== f && !box.first) run.fx(node, [{ transform: "scale(1,.8)" }, { transform: "scale(1,1.1)", offset: 0.6 }, { transform: "scale(1,1)" }], { duration: 520, easing: "ease-out" });
    // Rain: droplets sparkle on the petals.
    if (w.wet && (f === OPEN || f === BUD)) for (let d = 0; d < 2; d++) {
      const dot = document.createElement("div");
      dot.className = "pt drop";
      dot.style.cssText = `left:${left + 4 + d * 7}px;top:${4 + d * 3}px;background:#eaf7ff;width:2px;height:2px`;
      box.el.appendChild(dot);
      run.fx(dot, [{ opacity: 0.2 }, { opacity: 1 }, { opacity: 0.2 }], { duration: 900 + d * 400 + info.n * 70, iterations: Infinity, easing: "ease-in-out" });
    }
  });
}
// The flowers come on a little more (redrawn with a pop where a frame changed).
function bloom(run, d) {
  if (!d || d.dead) return;
  d.data.level++;
  DECOR.redraw(d);
}
const droopy = (d) => !!d && !d.dead && d.data.spots.some((s) => s.frame === DROOP);
const spotAt = (d, pos, reach = 14) => (d && !d.dead ? d.data.spots.find((s) => Math.abs(pos.y - s.top) < 10 && Math.abs(pos.x - s.cx) < reach) : null);

// ---- the lead-up: the drawing on a card, the bouquet hidden behind another
function drawingFor(run, p) {
  const st = run.wm;
  if (st.drawing && !st.drawing.dead) return st.drawing;
  const S = sprites(), c = lowCards(DECOR.forPass(run.owner), 120)[0];
  if (!c) return null;
  return (st.drawing = run.decorate({
    id: "drawing", zone: "top-left", w: S.childSit.w + S.sheet.w + 10, h: S.childSit.h, inset: 24, sink: 2,
    data: { el: c.el, sheet: p.sheetFrom, child: true, arm: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const D = box.data, ctx = box.ctx || run.ctx(), w = weatherOf(ctx);
      let html = frameHtml(S.sheet, D.sheet, S.childSit.w + 2, box.h - S.sheet.h, "sheet");
      if (D.child) html += frameHtml(S.childSit, D.arm, 0, 0, "sitter");
      box.el.innerHTML = html;
      if (D.child && w.wet) box.el.querySelector(".sitter").insertAdjacentHTML("beforeend", pinHtml(sharedArt().umbrella, 4, -24, "umbrella"));
      if (w.night || ctx.family === "fog") run.glow(box.el, 110, box.w / 2, box.h / 2);
    },
    grow: (box) => run.fx(box.el, [{ opacity: 0, transform: "translateY(-8px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 700, easing: "ease-out", fill: "backwards" }),
  }));
}
// The child draws a while (the crayon hand moves), one stage of the card at a time.
async function drawAWhile(run, d, to) {
  if (!d || d.dead) return run.sleep(3000);
  const S = sprites();
  for (let i = 0; i < 12; i++) {
    const box = firstBox(d), sitter = box && box.el.querySelector(".sitter");
    d.data.arm = i % 2;
    if (sitter) setFrame(sitter, S.childSit, d.data.arm);
    if (i % 4 === 3 && d.data.sheet < to) {
      d.data.sheet++;
      const sh = box && box.el.querySelector(".sheet");
      if (sh) {
        setFrame(sh, S.sheet, d.data.sheet);
        run.fx(sh, [{ transform: "scale(1)" }, { transform: "scale(1.12)", offset: 0.4 }, { transform: "scale(1)" }], { duration: 420, easing: "ease-out" });
      }
    }
    if (!(await run.sleep(380))) return false;
  }
  return true;
}
function hiddenFor(run, avoid) {
  const st = run.wm;
  if (st.hidden && !st.hidden.dead) return st.hidden;
  const S = sprites(), b = S.bouquet, show = 14;
  const cards = upperCards(DECOR.forPass(run.owner), 120).filter((c) => !avoid.includes(c.el));
  const c = cards[cards.length > 1 ? 1 : 0] || cards[0];
  if (!c) return null;
  return (st.hidden = run.decorate({
    id: "hidden", zone: "top-right", w: b.w, h: show, inset: 18, sink: 0, data: { el: c.el },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    // Only the flower heads show over the card's edge: the rest is behind it.
    draw(box) { box.el.style.overflow = "hidden"; box.el.innerHTML = `<img alt="" src="${b.url}" width="${b.w}" height="${b.h}" style="display:block">`; },
    grow: (box) => run.fx(box.el.firstChild, [{ transform: `translateY(${-b.h}px)` }, { transform: `translateY(${-b.h}px)`, offset: 0.2 }, { transform: "translateY(0)" }], { duration: 1500, easing: "cubic-bezier(.3,.7,.4,1)", fill: "backwards" }),
  }));
}

// ---- the day: one woman waits on a card; the child brings a flower and the card
function meetingFor(run, who, avoid) {
  const S = sprites(), st = run.wm;
  const cards = lowCards(DECOR.forPass(run.owner), 200).filter((c) => !avoid.includes(c.el));
  if (!cards.length) return null;
  const c = cards[(st.meets || 0) % cards.length];
  st.meets = (st.meets || 0) + 1;
  return run.decorate({
    id: "meeting", zone: "top", h: S[who].h, inset: 10, sink: 2, data: { el: c.el, who, stage: "wait", t0: 0, ms: 1 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { drawMeeting(run, box); },
    grow: (box) => { const g = box.el.querySelector(".woman"); if (g) run.fx(g, [{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 700, easing: "ease-out", fill: "backwards" }); },
  });
}
function meetSpots(box, who) {
  const S = sprites(), W = S[who], gx = Math.round(Math.min(box.w - W.w - 4, Math.max(S.child.w + 40, box.w * 0.62)));
  return { gx, meet: gx - S.child.w + 4, cy: W.h - S.child.h, hug: gx - 14 };
}
function drawMeeting(run, box) {
  const S = sprites(), D = box.data, P = meetSpots(box, D.who), ctx = box.ctx || run.ctx(), w = weatherOf(ctx);
  const W = S[D.who], carry = w.freezing ? S.bouquetWrap : S.bouquet, umb = sharedArt().umbrella;
  const t = Math.min(1, (performance.now() - D.t0) / D.ms);
  if (D.stage === "gone") { box.el.innerHTML = ""; return; }
  if (D.stage === "hug") {
    box.el.innerHTML = frameHtml(S[HUG_SP[D.who]], 0, P.hug, 0, "hug");
    if (w.wet) box.el.firstChild.insertAdjacentHTML("beforeend", pinHtml(umb, 2, -14, "umbrella"));
    return;
  }
  let html = frameHtml(W, D.stage === "wait" || D.stage === "walk" || D.stage === "give" ? 0 : 1, P.gx, 0, "woman", true);
  if (D.stage === "after" || D.stage === "leave") html += frameHtml(S.sheet, SHEET_STAGES, P.gx - S.sheet.w + 2, W.h - S.sheet.h + 2, "card");
  box.el.innerHTML = html;
  if (D.stage !== "walk" && D.stage !== "give" && D.stage !== "leave") return;
  // The child: walking in, offering, or walking back off the card.
  const back = D.stage === "leave", giving = D.stage === "give";
  const sp = giving ? S.childGive : S.child;
  box.el.insertAdjacentHTML("beforeend", frameHtml(sp, 0, P.meet, P.cy, "kid", back));
  const kid = box.el.lastChild, inner = kid.firstChild;
  const [hx, hy] = giving ? HOLD.give : HOLD.bouquet;
  inner.insertAdjacentHTML("beforeend", pinHtml(carry, hx, hy, "bouquet"));
  if (w.wet) inner.insertAdjacentHTML("beforeend", pinHtml(umb, UMB[0], UMB[1], "umbrella"));
  if (D.stage === "walk" || back) {
    const img = inner.querySelector("img");
    run.fx(img, [{ transform: "translateX(0)" }, { transform: `translateX(${-4 * sp.w}px)` }], { duration: 520, iterations: Infinity, easing: "steps(4)" });
    const from = back ? 0 : -P.meet, to = back ? -P.meet - sp.w : 0; // walks in from the card's left end
    const x = from + (to - from) * t;
    run.fx(kid, [{ transform: `translateX(${x}px)`, opacity: 1 }, { transform: `translateX(${to}px)`, opacity: back ? 0 : 1 }], { duration: Math.max(1, D.ms * (1 - t)), fill: "forwards" });
  }
}
async function meeting(run, d) {
  if (!d || d.dead) return true;
  const S = sprites(), set = (stage, ms = 1) => { d.data.stage = stage; d.data.t0 = performance.now(); d.data.ms = ms; DECOR.redraw(d); };
  if (!(await run.sleep(1400))) return false;
  let box = firstBox(d);
  const walkMs = box ? Math.max(1500, (meetSpots(box, d.data.who).meet / 58) * 1000) : 2500;
  // The child jumps down onto the card's end and walks to her.
  set("walk", walkMs);
  box = firstBox(d);
  const kid = box && box.el.querySelector(".kid");
  if (kid) run.fx(kid.firstChild, [{ transform: "translateY(-50px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.5,0,1,1)" });
  if (!(await run.sleep(walkMs))) return false;
  set("give");
  if (!(await run.sleep(1300))) return false;
  // The hug, and the one heart.
  set("hug");
  box = firstBox(d);
  if (box) rise(run, box.el, S.heart, meetSpots(box, d.data.who).hug + S[HUG_SP[d.data.who]].w / 2, 2, { cls: "heart" });
  if (!(await run.sleep(2200))) return false;
  // She holds the tulip, the card at her feet; the child goes on.
  box = firstBox(d);
  set("leave", box ? Math.max(1200, (meetSpots(box, d.data.who).meet / 70) * 1000) : 1800);
  if (!(await run.sleep(d.data.ms))) return false;
  set("after");
  return run.sleep(1500);
}
// Night: the card and the bouquet in a jar wait on a card, in a lantern glow.
function waitingFor(run) {
  const st = run.wm;
  if (st.waiting && !st.waiting.dead) return st.waiting;
  const S = sprites(), cards = lowCards(DECOR.forPass(run.owner), 120);
  if (!cards.length) return null;
  const c = cards[Math.min(1, cards.length - 1)];
  return (st.waiting = run.decorate({
    id: "waiting", zone: "centre-top", at: 0.5, w: S.jar.w + S.sheet.w + 6, h: S.jar.h, inset: 12, sink: 2, data: { el: c.el },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      box.el.innerHTML = frameHtml(S.jar, 0, 0, 0, "jar") + frameHtml(S.sheet, SHEET_STAGES, S.jar.w + 4, box.h - S.sheet.h, "card");
      run.glow(box.el, 120, box.w / 2, box.h / 2);
    },
  }));
}

// ---- the afterglow: the bouquet in a vase on a card, beside the card
function vaseFor(run, p) {
  const st = run.wm;
  if (st.vase && !st.vase.dead) return st.vase;
  const S = sprites(), c = lowCards(DECOR.forPass(run.owner), 160)[0], W = S.gran;
  if (!c) return null;
  return (st.vase = run.decorate({
    id: "vase", zone: "centre-top", at: 0.62, w: S.vase.w + S.sheet.w + W.w + 14, h: W.h, inset: 12, sink: 2,
    data: { el: c.el, who: p.who, frame: p.vase, woman: p.scene === "vase", petals: [] },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const D = box.data, ctx = box.ctx || run.ctx();
      let html = frameHtml(S.vase, D.frame, 0, box.h - S.vase.h, "vs") + frameHtml(S.sheet, SHEET_STAGES, S.vase.w + 2, box.h - S.sheet.h, "card");
      if (D.woman) html += frameHtml(S[D.who], 0, S.vase.w + S.sheet.w + 10, 0, "woman", true);
      box.el.innerHTML = html;
      // Fallen petals lie on the card under the vase.
      for (const [x, c] of D.petals) box.el.insertAdjacentHTML("beforeend", frameHtml(S[c], 0, x, box.h - S[c].h + 1, "lying"));
      if (ctx.phase === "night" || ctx.family === "fog") run.glow(box.el, 130, S.vase.w, box.h / 2);
    },
    grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: "ease-out", fill: "backwards" }),
  }));
}
// Day 2: a petal or two let go of the vase and float down onto the card.
async function petalsFall(run, d, n) {
  const S = sprites();
  for (let i = 0; i < n; i++) {
    const box = firstBox(d);
    if (!box) return run.sleep(800);
    const c = ["petalP", "petalR", "petalY"][i % 3], sp = S[c], x0 = 6 + Math.random() * 10, x1 = -10 - Math.random() * 18;
    const el = pix(sp, x0, box.h - S.vase.h + 2);
    el.className = "falling";
    box.el.appendChild(el);
    const fall = S.vase.h - sp.h - 1; // down to the card top
    run.fx(el, [{ transform: "translate(0,0) rotate(0)" }, { transform: `translate(${x1 * 0.5}px,${fall * 0.5}px) rotate(120deg)`, offset: 0.5 }, { transform: `translate(${x1}px,${fall - 2}px) rotate(200deg)` }],
      { duration: 2600, easing: "ease-in-out", fill: "forwards" });
    if (!(await run.sleep(2700))) return false;
    if (d.data.petals.length < 6) d.data.petals.push([x0 + x1, c]);
    DECOR.redraw(d);
  }
  return true;
}
// The woman leans towards the flowers a moment (she smells them).
async function admire(run, d) {
  const box = firstBox(d), wm = box && box.el.querySelector(".woman");
  if (!wm) return run.sleep(1500);
  run.fx(wm, [{ transform: "rotate(0)" }, { transform: "translateX(-3px) rotate(-6deg)", offset: 0.3 }, { transform: "translateX(-3px) rotate(-6deg)", offset: 0.7 }, { transform: "rotate(0)" }], { duration: 2400, easing: "ease-in-out" });
  return run.sleep(2600);
}

// ---- the child on the cards
function childPass(run, ctx, side, carry, o = {}) {
  const S = sprites(), look = LOOKS.of(ctx);
  const p = cardPass(run, {
    sprite: S.child, name: "child", side, look, speed: o.speed || 62, cycle: o.speed ? 600 : 460,
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: UMB, strips: { snow: S.childSnow }, glow: 100 });
      if (carry) { const [x, y] = HOLD[carry === "can" ? "can" : "bouquet"]; run.wear(el, S[carry], x, y, carry === "can" ? "can" : "bouquet"); }
    },
  });
  const el = [...run.stage.querySelectorAll('[data-sf-actor="child"]')].pop();
  const puffs = breath(run, ctx.band === "freezing", CHILD_MOUTH);
  if (el && (ctx.band === "freezing" || o.tick)) follow(run, el, (pos, e) => { puffs(pos); if (o.tick) o.tick(pos, e); });
  return p;
}
// Hot: the child comes round with the can; every drooping flower it passes gets water and stands up.
function wateringPass(run, ctx, side, fl) {
  return childPass(run, ctx, side, "can", {
    tick: (pos) => {
      const s = spotAt(fl, pos);
      if (!s || s.frame !== DROOP || fl.data.watered.has(s.key)) return;
      fl.data.watered.add(s.key);
      puff(run, s.cx, s.top - 18, { n: 6, spread: 12, colour: "#7fc0ff", ms: 520 });
      run.later(250, () => DECOR.redraw(fl));
    },
  });
}

// ---- fixed to the screen
function bee(run, d, y = 42) {
  return flyby(run, {
    sprite: sprites().bee, name: "bee", dir: d, ms: 9000, frames: 2, frameMs: 90,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: y + 7 * Math.sin(t * Math.PI * 4) - 10 * t }), slope: () => 0,
  });
}
// Wind: a handful of petals blow across the screen.
function petalsBlow(run, d) {
  const S = sprites(), list = [];
  for (let i = 0; i < 5; i++) {
    const sp = S[["petalP", "petalR", "petalY"][i % 3]], y = 22 + i * 11 + Math.random() * 8, ph = Math.random() * 6;
    list.push(run.sleep(i * 450).then((ok) => ok && flyby(run, {
      sprite: sp, name: "petal", dir: d, ms: 4200 + Math.random() * 1500, frames: 2, frameMs: 160,
      path: (t) => ({ u: d > 0 ? t : 1 - t, yv: y + 4 * Math.sin(ph + t * Math.PI * 3) + 6 * t }), slope: () => 0,
    })));
  }
  return Promise.all(list);
}

// ---- one sequence
async function play(run, ctx) {
  const st = run.wm || (run.wm = { seq: 0 }), p = plan(ctx), w = p.w;
  st.seq++;
  const side = st.seq % 2 ? 1 : -1;
  if (!(await run.settle(1500))) return;
  const extras = [];
  if (w.wind) extras.push(run.sleep(1500).then((ok) => ok && petalsBlow(run, -side)));

  if (p.scene === "draw") {
    // The lead-up: the child draws the card on a card top, then goes for a
    // walk (on the 7th with the bouquet, which ends up hidden behind a card).
    const dr = drawingFor(run, p);
    if (dr) {
      dr.data.child = true;
      DECOR.redraw(dr);
      if (!(await run.sleep(600)) || !(await drawAWhile(run, dr, st.seq === 1 ? Math.min(p.sheetTo, p.sheetFrom + 1) : p.sheetTo))) return;
      dr.data.child = false;
      DECOR.redraw(dr);
    } else if (!(await run.sleep(1500))) return;
    const carry = p.hide && !st.hid ? p.carry : null;
    if (await run.settle(1500)) await childPass(run, ctx, side, carry);
    if (carry) { st.hid = true; hiddenFor(run, dr ? [dr.data.el] : []); }
    if (!(await run.sleep(1200))) return;
  } else if (p.scene === "give") {
    // The day: flowers open on the cards; a woman waits on a card and the
    // child brings her a flower and the card (a hug, one heart); then the
    // child goes on along the cards with the bouquet. Bees in mild sun.
    const fl = flowersFor(run, p);
    if (st.seq > 1) bloom(run, fl);
    if (w.bees && st.seq % 2 === 1) extras.push(run.sleep(2500).then((ok) => ok && bee(run, -side)));
    if (w.hot && droopy(fl) && (await run.settle(1500))) {
      if (!(await wateringPass(run, ctx, side, fl)) && run.dead) return;
    }
    if (st.meet && !st.meet.dead) DECOR.retire(st.meet);
    const m = (st.meet = meetingFor(run, recipient(st.seq), []));
    if (m && !(await meeting(run, m))) return;
    if (!w.hot && (await run.settle(1500))) await childPass(run, ctx, -side, p.carry);
  } else if (p.scene === "night") {
    // The night of the day: flowers closed; the card and the bouquet wait in
    // a lantern glow; the child tiptoes by with a light.
    const fl = flowersFor(run, p);
    if (fl && st.seq === 1) DECOR.redraw(fl);
    waitingFor(run);
    if (!(await run.sleep(2500))) return;
    if (await run.settle(1500)) await childPass(run, ctx, side, null, { speed: 42 });
  } else {
    // The afterglow: the bouquet in a vase beside the card, she admires it;
    // on the second day a petal or two falls; the child strolls by.
    const v = vaseFor(run, p);
    if (!(await run.sleep(1200))) return;
    if (v && p.scene === "vase" && !(await admire(run, v))) return;
    if (v && p.petals && !(await petalsFall(run, v, 2))) return;
    if (w.bees && !p.petals && st.seq % 2 === 1) extras.push(bee(run, side, 50));
    if (await run.settle(1500)) await childPass(run, ctx, side, w.hot ? "can" : null, { speed: 48 });
  }
  await Promise.all(extras);
  await run.sleep(1000);
}

defineSeason({
  id: "opt-martie", // "8 Martie" read aloud; a season id must start with a letter
  name: "8 Martie",
  date: DATE.fixed(3, 8),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  // Inside Mărțișor's days (1–9 March): its one main day wins the 8th.
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon", temperature: 18 },
    flyby: { name: "the bee", select: '[data-sf-actor="bee"]' },
    decor: { name: "the flowers", id: "flowers", min: 2 },
  },
  internals: {
    ART, WM_PAL, CHILD, CHILD_GIVE, CHILD_SIT, WOMEN, HUGS, RECIPIENTS, SHEET, SHEET_STAGES, FLOWERS, FLOWERS_SNOW, KINDS, BOUQUET, BOUQUET_WRAP, CAN,
    JAR, VASE, HEART, BEE, SPROUTF, BUD, OPEN, CLOSED, DROOP,
    weatherOf, bloomBase, flowerFrame, kindOf, lagOf, recipient, plan, sprites,
  },
});
} // end of the show's own code
}

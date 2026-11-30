// Skyfolk 0.1.2-beta.1, show file "dragobete": built from src/seasons/dragobete.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due (docs/DECISIONS.md, "Show files").
export const version = "0.1.2-beta.1";
export const id = "dragobete";
export default function (K) {
"use strict";
const { DATE, DECOR, LOOKS, PAL, cardPass, defineSeason, flyby, fr, lazyArt, perches, platforms, puff, sharedArt, zoneBox } = K;
{ // the show's own code
// dragobete: Dragobete, 24 Feb (lead-up 22–23: two great tits call from card to card and hop closer while snowdrops sprout and a lad picks them; the day: the birds build a nest twig by twig, the lad gives the snowdrops to a girl and they walk the cards hand in hand, pairs of birds fly over; afterglow 25–26: the pair keeps the nest, food then eggs, among snowdrops and crocuses in bloom)
//
// Dragobete is the Romanian folk day of love and the herald of spring: the
// day birds choose their mates and start their nests, and young people go out
// to pick the first flowers ("Dragobetele sărută fetele"). A folk, not a
// religious, celebration. Dragobete himself is played by a lad in folk
// costume (lamb's-wool căciulă, white shirt with red embroidery, sheepskin
// vest, red sash, opinci) and his sweetheart wears an embroidered ie, a fotă
// and a flower in her braid. Kept sweet and innocent: snowdrops, holding
// hands, one kiss on the cheek and a few small hearts at that moment only
// (this is not a Valentine's card).
//
// The birds, the nest, the flowers and the meeting are card decorations
// (run.decorate: they fade on scroll and come back where they were); the lad
// and the couple walk the cards (cardPass); the flock of pairs and the
// butterflies are fixed to the screen (flyby). Weather: snow (snowdrops push
// through the caps, the birds fluff up, snow on hats), rain (one umbrella for
// the two, the birds shelter under a card's bottom edge), freezing (the birds
// huddle, breath puffs), sunny and mild (brimstone butterflies), night (the
// birds asleep under a few twinkling stars), wind (a twig blows off the nest
// and the bird fetches it back).

// ---- art
const DR_PAL = {
  ...PAL,
  h: "#3d3436", // căciulă (lamb's wool)
  j: "#7f8f3c", // tit: olive back
  z: "#8193aa", // tit: blue-grey wing, beak
  f: "#efdc86", // the hen's paler breast
  i: "#8fd463", // fresh green shoot
  c: "#8a5fd0", // crocus
  q: "#c8acf2", // crocus, light
  m: "#f3a6b6", // a blush
  t: "#9a6c3c", // twig
  x: "#5f4126", // twig, dark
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
// Replace characters in the given rows (all rows when rows is omitted).
const recolour = (rows, map, only) => rows.map((r, i) => (only && !only.includes(i) ? r : [...r].map((ch) => map[ch] || ch).join("")));
// Snow resting on a character: an overlay on the outlined frame grid
// (ring: false) whitening the top pixel of every column in the top rows.
function snowTop(frames, maxRow = 3) {
  return frames.map((f) => {
    const W = f[0].length + 2, g = blank(W, f.length + 2).map((r) => [...r]);
    for (let x = 0; x < f[0].length; x++) for (let y = 0; y <= maxRow; y++) if (f[y][x] !== ".") { g[y + 1][x + 1] = "n"; break; }
    return g.map((r) => r.join(""));
  });
}

// The lad (Dragobete), 13 × 18, facing right: căciulă, white shirt with red
// embroidery, sheepskin vest, red sash, white trousers, opinci.
const LAD_UP = padTo([
  "....hhhh....", "...hkhhkh...", "...hhkhhh...", "...hkhhkh...", "..hhhhhhhh..", "..aassssss..", "..asssssks..", "...ssssssss.",
  "....sssss...", "...lwrrwl...", "..llwwwwll..", ".wllwwrwllw.", ".wllwwwwllw.", ".s.rrrrrr.s.", "...wwwwww...",
], 13);
const LAD_LEGS = [
  ["...ww..ww....", "..ww....ww...", ".bbb....bbb.."], ["....wwww.....", "....wwww.....", "....bbbbb...."],
  ["...ww..ww....", "...ww...ww...", "..bbb...bbb.."], ["....wwww.....", "....ww.w.....", "....bbbbb...."],
  ["..ww....ww...", ".ww......ww..", ".bb......bb.."], ["..ww....ww...", ".ww......ww..", "bb........bb."],
];
const LAD_JUMP = { 8: ".s..sssss.s..", 9: ".w.lwrrwl.w..", 10: ".wllwwwwllw..", 11: "..llwwrwll...", 12: "..llwwwwll...", 13: "...rrrrrr...." };
const LAD_SLIP = { 11: "wwllwwrwllww.", 12: "s.llwwwwll.s.", 13: "...rrrrrr...." };
const ladFrames = (up = LAD_UP) => LAD_LEGS.map((legs, f) => [...fr(up, f === 4 ? LAD_JUMP : f === 5 ? LAD_SLIP : {}), ...legs]);
const LAD = ladFrames();

// The girl, 12 × 18, facing right: braid with a red flower, embroidered ie,
// red sash, dark fotă with red stripes, opinci.
const GIRL_UP = [
  "............", "............", "....aaaa....", "...aaaaaa...", "..raaaaaaa..", "..aassssss..", "..aassssks..", ".a.sssssss..",
  ".a..sssss...", ".a.wwrrww...", "..wrwwwwrw..", "..wrwwwwrw..", ".s..rrrr..s.", "...kkrkkk...", "..kkkrkkkk..",
  "..kkrkkkrk..",
];
const GIRL_LEGS = [
  ["...s....s...", "..bb....bb.."], ["....ss.s....", "....bbbb...."], ["....s..s....", "...bb..bb..."], ["....s.ss....", "....bbbb...."],
  ["..s......s..", ".bb......bb."], [".s........s.", "bb........bb"],
];
const GIRL_STAND = [...GIRL_UP, "...ss..ss...", "..bbb..bbb.."];
// Snowdrops: a posy (5 × 6) with a red thread, and its small form (3 × 4).
const POSY = [".n.n.", "nnnnn", "n.n.n", ".eie.", ".rer.", "..e.."];
const POSY_SIZES = [
  [".....", ".....", "..n..", "..e..", "..e..", "..e.."],
  [".....", ".n...", "nnn.n", "..enn", "..e..", "..e.."],
  POSY,
];
const MINI_POSY = [".n.", "nnn", ".e.", ".e."];

// The lad at the meeting, 17 × 18: walking with the posy (0–3), offering it
// with his arm out (4), leaning in for the kiss on the cheek (5).
const SUITOR = (() => {
  const w = 17, base = LAD.slice(0, 4).map((f) => stamp(padTo(f, w), POSY, 9, 8));
  const give = stamp(padTo([...fr(LAD_UP, { 11: ".wllwwrwllwww", 12: ".wllwwwwll..s", 13: ".s.rrrrrr...." }), ...LAD_LEGS[0]], w), POSY, 11, 7);
  const lean = padTo([...stamp(blank(13, 9), LAD_UP.slice(0, 9), 1, 0), ...LAD_UP.slice(9), ...LAD_LEGS[0]], w);
  return [...base, give, lean];
})();
// The girl at the meeting, 12 × 18: waiting (0), holding the posy (1), eyes
// shut with a blush after the kiss (2).
const MAIDEN = [
  GIRL_STAND,
  stamp(fr(GIRL_STAND, { 12: "....rrrr.s.." }), POSY, 7, 7),
  stamp(fr(GIRL_STAND, { 6: "..aassssas..", 7: ".a.sssmssss.", 12: "....rrrr.s.." }), POSY, 7, 7),
];

// The two hand in hand, 25 × 18: him on the left, her on the right with the
// small posy in her free hand; 4 walk frames, jump, slip.
const COUPLE = LAD.map((lad, f) => {
  const girl = [...GIRL_UP.map((r, y) => (f === 5 && y === 12 ? ".s..rrrr...s" : r)), ...GIRL_LEGS[f === 4 ? 4 : f === 5 ? 5 : (f + 2) % 4]];
  const ladF = f === 4 ? [...LAD_UP, ...LAD_LEGS[4]] : f === 5 ? [...fr(LAD_UP, { 11: "wwllwwrwllw..", 12: "s.llwwwwllw..", 13: "...rrrrrr.s.." }), ...LAD_LEGS[5]] : lad;
  let rows = stamp(stamp(blank(25, 18), ladF), girl, 11, 0);
  rows = stamp(rows, MINI_POSY, 21, 9);
  return rows.map((r, y) => (y === 13 ? r.slice(0, 11) + "s" + r.slice(12) : r)); // the joined hands
});

// The great tits, 10 × 9, facing right: cock (bold black stripe) and hen
// (paler breast, thin stripe). Frames: sit, sing, wings up, wings down,
// fluffed up, asleep.
const TIT = [
  ["..........", ".....kkk..", "....kkknk.", "....nnnkkz", "..jjjnnkk.", ".jjzzzykyy", "jjzzzzykyy", "jj.zzyyky.", "j....a.a.."],
  [".....kkk..", "....kkknkz", "....nnnkk.", "....nnnkkz", "..jjjnnkk.", ".jjzzzykyy", "jjzzzzykyy", "jj.zzyyky.", "j....a.a.."],
  ["...z......", "..zz.kkk..", "..zzkkknk.", "...znnnkkz", "..jjjnnkk.", ".jjjjjykyy", "jj..yyykyy", "j....yyyy.", ".........."],
  ["..........", ".....kkk..", "....kkknk.", "....nnnkkz", "..jjjnnkk.", ".jjjjjykyy", "jjzzzyykyy", "j.zzz.yyy.", "...z......"],
  ["..........", "..........", ".....kkk..", "...jkkknk.", "..jjnnnkkz", ".jjzznnkky", "jjzzzzykyy", "jjzzzyykyy", "j..yyyyyy."],
  ["..........", "..........", ".....kkk..", "...jkkkkk.", "..jjnnnkk.", ".jjzznnkky", "jjzzzzykyy", "jj.zzyyky.", "j....a.a.."],
];
const SIT = 0, SING = 1, FLAP = 2, FLUFF = 4, SLEEP = 5;
const HEN = TIT.map((f) => recolour(recolour(f, { y: "f" }), { k: "f" }, [6, 7]));
// A twig in the beak (7 × 3) and a caterpillar for the sitting bird (4 × 2).
const TWIG = ["t......", ".tttxt.", "......t"];
const GRUB = [".ii.", "i..i"];
// A little branch under the birds when they shelter under a card (16 × 2).
const PERCH = ["tttxtttttxtttt..", "....t.....t....."];

// The nest, 16 × 8: built bottom-up in six stages (0–5); full with one
// egg (6) or two (7) peeking over the rim; the snowy form whitens the rim.
const NEST_FULL = [
  "................", "................", ".t...t....t...t.", "ttxtttxttxtttxtt", ".txxtxxtxxtxxtx.", "..ttxttxttxttt..", "...xtxxtxxtxt...", ".....tttttt.....",
];
const NEST = [
  ...[0, 1, 2, 3, 4, 5].map((s) => NEST_FULL.map((r, y) => (y < 7 - s ? ".".repeat(16) : r))),
  stamp(NEST_FULL, ["......gg........", ".....gggg......."]),
  stamp(NEST_FULL, ["......gg.gg.....", ".....ggggggg...."]),
];
const NEST_SNOW = NEST.map((f) => f.map((r, y) => (y === 2 || y === 3 ? r.replace(/t/g, "n") : r)));
const NEST_DONE = 5;

// Flowers, a cluster of 9 × 9: shoots (0), leaves (1), a bud (2), one
// snowdrop open (3), two open (4), a snowdrop and a crocus (5), picked:
// only the leaves left (6). Snowy: a little mound of snow round the stems.
const SHOOT = [".....", ".....", ".....", ".....", ".....", ".....", "..i..", ".ii..", ".ei.."];
const LEAF = [".....", ".....", ".....", "..i..", "..i..", ".ii..", ".iei.", "..i..", ".eie."];
const BUD = ["..ii.", ".i..i", ".n..i", ".n..i", "....i", "...ii", "..eei", "....i", "...ei"];
const DROP = ["..ii.", ".i..i", "nnn.i", "nnn.i", "n.n.i", "....i", "...ei", "..e.i", "...ei"];
const CROCUS = [".....", ".....", ".....", ".c.c.", "ccqcc", "cqyqc", ".ccc.", "..i..", ".eie."];
const cluster = (a, b) => stamp(stamp(blank(9, 9), a, 0, 0), b, 4, 0);
const FLOWERS = [
  cluster(SHOOT, SHOOT), cluster(LEAF, SHOOT), cluster(BUD, LEAF), cluster(DROP, mirror(BUD)), cluster(DROP, mirror(DROP)),
  cluster(DROP, CROCUS), cluster(LEAF, LEAF),
];
const FLOWERS_SNOW = FLOWERS.map((f) => fr(f, { 7: f[7].replace(/^(.)(.*)(.)$/, (m, a, mid, b) => a + mid.replace(/\./g, "n") + b), 8: f[8].replace(/\./g, "n") }));
const PICKED = 6;
const pickable = (frame) => frame === 3 || frame === 4 || frame === 5;

// Small things: a note (4 × 5), a heart (5 × 4), a star (5 × 5).
const NOTE = [".nn.", ".n.n", ".n..", "nn..", "nn.."];
const HEART = ["rr.rr", "rmrrr", ".rrr.", "..r.."];
const STAR = ["..y..", ".yyy.", "yynyy", ".yyy.", "..y.."];
// A brimstone butterfly (the first of spring), 7 × 5: wings open, closed.
const BUTTERFLY = [
  ["yy...yy", "yfy.yfy", ".yykyy.", ".yy.yy.", "...k..."],
  ["...y...", "..yy...", "..yky..", "...yy..", "...k..."],
];
// Pairs of birds flying over, 42 × 14: three pairs, wings up and down.
const V_UP = ["k...k", ".k.k.", "..k.."], V_DOWN = ["..k..", ".k.k.", "k...k"];
const FLOCK = [V_UP, V_DOWN].map((a) => {
  const b = a === V_UP ? V_DOWN : V_UP;
  return [[0, 5], [15, 0], [29, 9]].reduce((g, [x, y]) => stamp(stamp(g, a, x, y + 2), b, x + 8, y), blank(42, 14));
});

const ART = {
  lad: { frames: LAD, pal: DR_PAL }, ladSnow: { frames: snowTop(LAD), ring: false },
  posy1: { frames: [POSY_SIZES[0]], pal: DR_PAL }, posy2: { frames: [POSY_SIZES[1]], pal: DR_PAL }, posy3: { frames: [POSY_SIZES[2]], pal: DR_PAL },
  suitor: { frames: SUITOR, pal: DR_PAL }, maiden: { frames: MAIDEN, pal: DR_PAL },
  couple: { frames: COUPLE, pal: DR_PAL }, coupleSnow: { frames: snowTop(COUPLE), ring: false },
  cock: { frames: TIT, pal: DR_PAL }, hen: { frames: HEN, pal: DR_PAL },
  twig: { frames: [TWIG], pal: DR_PAL }, grub: { frames: [GRUB], pal: DR_PAL }, perch: { frames: [PERCH], pal: DR_PAL },
  nest: { frames: NEST, pal: DR_PAL }, nestSnow: { frames: NEST_SNOW, pal: DR_PAL },
  flowers: { frames: FLOWERS, pal: DR_PAL }, flowersSnow: { frames: FLOWERS_SNOW, pal: DR_PAL },
  note: { frames: [NOTE], pal: DR_PAL }, heart: { frames: [HEART], pal: DR_PAL }, star: { frames: [STAR], scale: 1, pal: DR_PAL },
  butterfly: { frames: BUTTERFLY, pal: DR_PAL }, flock: { frames: FLOCK, pal: DR_PAL },
};
const sprites = lazyArt(ART);
// Where things go on the outlined grids (px): the umbrella's top-left (its
// shaft ends in the lad's front hand / between the joined hands), the mouths
// (from the sprite's centre and top), the posy in the lad's hand.
const LAD_UMBRELLA = [4, -10], COUPLE_UMBRELLA = [6, -10], LAD_POSY = [16, 14];
const LAD_MOUTH = [[7, 16]], COUPLE_MOUTHS = [[-8, 16], [14, 18]];

// ---- the story, as pure choices (the unit tests check them)
const WINDY = new Set(["windy", "windy-variant"]);
// What the weather and daylight do to this story.
function weatherOf(ctx) {
  const wet = ctx.family === "rain" || ctx.family === "storm";
  return {
    fluff: ctx.family === "snow" || ctx.band === "freezing", // the birds fluff up
    huddle: ctx.band === "freezing", // and huddle together
    shelter: wet, // under a card's bottom edge
    sleep: ctx.phase === "night",
    wind: !wet && WINDY.has(ctx.condition),
    butterflies: (ctx.family === "clear" || ctx.family === "partly") && ["mild", "warm", "hot"].includes(ctx.band) && ctx.phase !== "night" && ctx.phase !== "dawn",
    flock: !wet && ctx.phase !== "night",
  };
}
// The flowers on the cards at the start of a window, one cluster per card.
function flowerPlan(part, dayIndex) {
  if (part === "lead") return dayIndex === 0 ? [0, 1, 3] : [1, 2, 3, 0, 4];
  if (part === "day") return [4, PICKED, 3];
  return dayIndex === 0 ? [4, 4, 3, 4] : [4, 5, 4, 5, 4, 5];
}
// How far the nest has come on the day by the time of day (it grows during the day).
const nestBase = (phase) => ({ dawn: 0, morning: 1, afternoon: 3, dusk: 4, night: NEST_DONE })[phase] ?? 1;
// The birds' distance (in cards along the upper cards) at the start of a lead-up window.
const leadGap = (daysToDay, n) => Math.max(1, Math.min(n - 1, daysToDay >= 2 ? 5 : 2));
function plan(ctx) {
  const w = weatherOf(ctx), flowers = flowerPlan(ctx.part, ctx.dayIndex || 0);
  if (ctx.part === "lead") return { scene: "court", flowers, sing: !w.sleep, w };
  if (ctx.part === "day") return { scene: w.sleep ? "night" : "nest", flowers, nest: nestBase(ctx.phase), meet: !w.sleep, w };
  return { scene: w.sleep ? "night" : "brood", flowers, nest: NEST_DONE, eggs: (ctx.daysFromDay || 1) >= 2 ? 2 : 0, w };
}

// ---- helpers
// Cards in the upper part of the screen, top to bottom, left to right.
function upperCards(cards, minW = 90) {
  return cards.filter((c) => c.width >= minW && c.top < innerHeight * 0.85).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);
}
// Room under a card's bottom edge to shelter in: on screen, and no card just below it.
function roomBelow(c, cards) {
  const b = c.top + c.height;
  return b < innerHeight - 50 && !cards.some((o) => o !== c && o.top > b - 2 && o.top < b + 46 && o.left < c.left + c.width && o.left + o.width > c.left);
}
const firstBox = (d) => (d && !d.dead ? [...d.boxes.values()][0] || null : null);
// A sprite frame as html: a window of one frame over the strip.
function frameHtml(sp, f, x, y, cls = "", flip = false) {
  return `<div class="${cls}" style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px"><div style="position:absolute;inset:0;overflow:hidden;${flip ? "transform:scaleX(-1)" : ""}"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="transform:translateX(${-f * sp.w}px)"></div></div>`;
}
const setFrame = (el, sp, f) => { const img = el && el.querySelector("img"); if (img) img.style.transform = `translateX(${-f * sp.w}px)`; };
function pix(sp, x, y) {
  const el = document.createElement("div");
  el.style.cssText = `position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px`;
  el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}">`;
  return el;
}
// A small thing rising and fading from (x, y) in parent (a note, a heart).
function rise(run, parent, sp, x, y, o = {}) {
  const el = pix(sp, x - sp.w / 2, y - sp.h);
  parent.appendChild(el);
  const dx = o.dx != null ? o.dx : (Math.random() - 0.5) * 14;
  run.fx(el, [{ transform: "translate(0,0) scale(.6)", opacity: 0 }, { transform: `translate(${dx * 0.3}px,-8px) scale(1)`, opacity: 1, offset: 0.25 }, { transform: `translate(${dx}px,-${o.up || 30}px) scale(1)`, opacity: 0 }],
    { duration: o.ms || 1800, delay: o.delay || 0, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
// Twinkling stars above a box (night).
function stars(run, box, n = 3) {
  const sp = sprites().star;
  for (let i = 0; i < n; i++) {
    const el = pix(sp, 4 + ((box.w - 14) * (i + 0.5)) / n + (i % 2 ? 6 : -6), -14 - (i % 2) * 12 - Math.random() * 6);
    box.el.appendChild(el);
    run.fx(el, [{ opacity: 0.25 }, { opacity: 1 }, { opacity: 0.25 }], { duration: 1800 + i * 500, iterations: Infinity, easing: "ease-in-out", delay: -i * 600 });
  }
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

// ---- the flowers: one cluster per chosen card (a decoration)
const FRACS = [0.5, 0.42, 0.58, 0.46, 0.54, 0.5]; // mid-card: the birds keep to the ends
function flowersFor(run, frames, avoid) {
  const st = run.dg;
  if (st.flowers && !st.flowers.dead) return st.flowers;
  const cards = upperCards(DECOR.forPass(run.owner)).filter((c) => !avoid.includes(c.el));
  if (!cards.length) return null;
  const S = sprites(), sp = S.flowers;
  const list = cards.slice(0, frames.length).map((c, i) => ({ el: c.el, frac: FRACS[i % FRACS.length], frame: frames[i] }));
  return (st.flowers = run.decorate({
    id: "snowdrops", zone: "top", h: sp.h, inset: 6, sink: 3, data: { spots: list },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      const snow = box.ctx && box.ctx.family === "snow", k = snow ? S.flowersSnow : sp;
      box.el.style.overflow = "hidden";
      for (const s of box.data.spots) {
        if (s.el !== box.card.el) continue;
        const left = Math.round(s.frac * Math.max(0, box.w - sp.w));
        box.el.insertAdjacentHTML("beforeend", frameHtml(k, s.frame, left, 0, "fl"));
        s.cx = box.x + left + sp.w / 2;
        s.top = box.card.top;
        s.box = box.el.lastChild;
        s.k = k;
      }
    },
    // Sprouting: each cluster pushes up out of the card (through the snow).
    grow: (box) => [...box.el.children].forEach((el, i) => {
      run.fx(el, [{ transform: `translateY(${sp.h}px)` }, { transform: "translateY(0)" }], { duration: 1400, delay: 300 + box.i * 260 + i * 120, easing: "cubic-bezier(.2,.8,.3,1)", fill: "backwards" });
      if (box.ctx && box.ctx.family === "snow") run.later(500 + box.i * 260, () => puff(run, box.x + parseFloat(el.style.left) + sp.w / 2, box.y + box.h - 3, { parent: box.el.parentNode, n: 5, spread: 18 }));
    }),
  }));
}
// Some clusters come on by a stage (shoot → leaves → bud → open), with a pop.
function blossom(run, d, n) {
  if (!d || d.dead) return;
  const ready = d.data.spots.filter((s) => s.frame < 3).sort(() => Math.random() - 0.5).slice(0, n);
  for (const s of ready) {
    s.frame++;
    if (s.box && s.box.isConnected) {
      setFrame(s.box, s.k, s.frame);
      run.fx(s.box, [{ transform: "scale(1,.8)" }, { transform: "scale(1,1.08)", offset: 0.6 }, { transform: "scale(1,1)" }], { duration: 520, easing: "ease-out" });
    }
  }
}
const spotAt = (d, pos, reach = 12) => (d && !d.dead ? d.data.spots.find((s) => s.top != null && Math.abs(pos.y - s.top) < 8 && Math.abs(pos.x - s.cx) < reach) : null);

// ---- the birds on separate cards (lead-up): a decoration with one box per card
// The birds' perches: the upper cards in a band (the top-most row of
// platforms, whose tops may differ a little), left to right, so "one card
// closer" is closer on screen.
function birdRow(cards) {
  const U = upperCards(cards);
  return U.length ? U.filter((c) => c.top <= U[0].top + 80).sort((a, b) => a.left - b.left) : U;
}
const birdSp = (who) => sprites()[who];
function birdFrame(data) { return data.sleep ? SLEEP : data.fluff ? FLUFF : SIT; }
function birdsFor(run, p) {
  const st = run.dg, w = p.w, key = `${w.shelter}|${w.fluff}|${w.sleep}`;
  if (st.birds && !st.birds.dead && st.birds.data.key === key) return st.birds;
  const old = st.birds && !st.birds.dead ? st.birds : null, all = birdRow(DECOR.forPass(run.owner));
  // In rain they shelter under cards that have room below; without two such cards they sit tight, fluffed up.
  const dry = all.filter((c) => roomBelow(c, DECOR.cards)), under = w.shelter && dry.length >= 2 && (!old || old.data.birds.every((b) => dry.some((c) => c.el === b.el)));
  const U = under ? dry : all;
  if (U.length < 2) return null;
  let list;
  if (old) { list = old.data.birds; DECOR.retire(old); }
  else {
    const gap = leadGap(run.ctx().daysToDay, U.length);
    list = [{ who: "cock", el: U[0].el, frac: 0.9, face: 1 }, { who: "hen", el: U[gap].el, frac: 0.1, face: -1 }];
  }
  const sp = birdSp("cock"), P = sprites().perch;
  return (st.birds = run.decorate({
    id: "tits", zone: under ? "bottom" : "top", h: sp.h + (under ? P.h : 0), inset: 8, sink: under ? -2 : 2,
    data: { birds: list, key, fluff: w.fluff || w.shelter, sleep: w.sleep, under },
    pick: (cards, d) => cards.filter((c) => d.data.birds.some((b) => b.el === c.el)),
    draw(box) {
      for (const b of box.data.birds) {
        if (b.el !== box.card.el) continue;
        const k = birdSp(b.who), left = Math.round(b.frac * (box.w - k.w));
        if (box.data.under) box.el.insertAdjacentHTML("beforeend", frameHtml(P, 0, Math.max(0, Math.min(box.w - P.w, left - 4)), k.h - 4));
        box.el.insertAdjacentHTML("beforeend", frameHtml(k, birdFrame(box.data), left, 0, "bird", b.face < 0));
        b.node = box.el.lastChild;
        b.x = box.x + left;
        b.y = box.y;
      }
      if (box.data.sleep) stars(run, box, 2);
    },
    grow: (box) => box.el.querySelectorAll(".bird").forEach((el) => run.fx(el, [{ transform: "translate(-30px,-40px)", opacity: 0 }, { transform: "translate(0,0)", opacity: 1 }], { duration: 900, easing: "ease-out", fill: "backwards" })),
  }));
}
// One bird sings: head up, a note or two from its beak.
async function sing(run, d, b) {
  if (!d || d.dead || !b.node || !b.node.isConnected) return run.sleep(900);
  const k = birdSp(b.who), box = b.node.parentNode;
  setFrame(b.node, k, SING);
  const bx = parseFloat(b.node.style.left) + (b.face > 0 ? k.w - 4 : 4);
  rise(run, box, sprites().note, bx, 4, { dx: b.face * 12, up: 26 });
  rise(run, box, sprites().note, bx, 4, { dx: b.face * 20, up: 34, delay: 380 });
  const ok = await run.sleep(900);
  if (b.node && b.node.isConnected) setFrame(b.node, k, birdFrame(d.data));
  return ok;
}
// One bird hops (flies a little arc) one card closer to the other.
async function hopCloser(run, d, mover, other) {
  const U = birdRow(DECOR.cards).filter((c) => !d.data.under || roomBelow(c, DECOR.cards));
  const i = U.findIndex((c) => c.el === mover.el), j = U.findIndex((c) => c.el === other.el);
  if (i < 0 || j < 0 || Math.abs(i - j) <= 1) return run.sleep(600);
  const to = U[i + Math.sign(j - i)], frac = j > i ? 0.1 : 0.9;
  const z = zoneBox(d, to), k = birdSp(mover.who);
  if (mover.node && mover.node.isConnected && z) {
    const tx = z.x + Math.round(frac * (z.w - k.w)) - mover.x, ty = z.y - mover.y;
    const kf = Array.from({ length: 9 }, (_, n) => { const t = n / 8; return { transform: `translate(${tx * t}px,${ty * t - (40 + Math.abs(tx) * 0.12) * 4 * t * (1 - t)}px)` }; });
    const img = mover.node.querySelector("img");
    if (tx < 0 !== mover.face < 0) mover.node.firstChild.style.transform = tx < 0 ? "scaleX(-1)" : "";
    run.fx(img, [{ transform: `translateX(${-FLAP * k.w}px)` }, { transform: `translateX(${-(FLAP + 2) * k.w}px)` }], { duration: 180, iterations: Infinity, easing: "steps(2)" });
    run.fx(mover.node, kf, { duration: 900, easing: "ease-in-out", fill: "forwards" });
  }
  const ok = await run.sleep(950);
  mover.el = to.el;
  mover.frac = frac;
  mover.face = Math.sign(j - i) || mover.face;
  DECOR.redraw(d);
  return ok;
}

// ---- the nest (the day and after): a decoration on one card, with the pair
const NBOX_W = 84;
function nestFor(run, p) {
  const st = run.dg, w = p.w, key = `${w.shelter}`;
  if (st.nest && !st.nest.dead && st.nest.data.key === key) return st.nest;
  const old = st.nest && !st.nest.dead ? st.nest : null;
  const S = sprites(), sp = S.nest, bird = S.cock;
  let data;
  const U = upperCards(DECOR.forPass(run.owner), 120);
  if (old) { data = { ...old.data, key }; DECOR.retire(old); }
  else {
    // In rain it goes under a card with room below if there is one.
    const free = w.shelter ? U.filter((c) => roomBelow(c, DECOR.cards)) : [];
    // Else a card in a lower row (the nest is tall: on the top row it would cover the header above).
    const low = U.filter((c) => c.top >= U[0].top + 60 && c.top < innerHeight * 0.6);
    const c = free[0] || low[0] || U[U.length > 1 ? 1 : 0];
    if (!c) return null;
    data = { key, el: c.el, stage: p.nest, eggs: p.eggs || 0, sitter: true, mate: p.scene === "night" || (p.scene === "nest" && p.nest >= NEST_DONE) ? "in" : "rim", hearted: p.nest >= NEST_DONE };
  }
  const card = U.find((c) => c.el === data.el), under = !!(w.shelter && card && roomBelow(card, DECOR.cards));
  Object.assign(data, { sleep: w.sleep, fluff: w.fluff || (w.shelter && !under), under, huddle: w.huddle });
  if (w.sleep || w.shelter) data.mate = "in"; // asleep, or sitting out the rain together
  return (st.nest = run.decorate({
    id: "nest", zone: under ? "bottom" : "centre-top", at: 0.72, w: NBOX_W, h: bird.h + sp.h - 2 + (under ? S.perch.h : 0), inset: 10, sink: under ? -2 : 3, data,
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { drawNest(run, box); },
    grow: (box) => run.fx(box.el, [{ transform: "scale(.4)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 700, easing: "cubic-bezier(.3,1.4,.6,1)", fill: "backwards" }),
  }));
}
// Positions inside the nest box (px): the nest, the sitter in it, the mate on the rim.
function nestSpots(box) {
  const S = sprites(), sp = S.nest, b = S.cock, nx = Math.round((box.w - sp.w) / 2), ny = b.h - 6;
  return { nx, ny, sit: [nx + 1, ny - b.h + 12], pair: [nx - 6, ny - b.h + 12], pair2: [nx + sp.w - b.w + 6, ny - b.h + 12], rim: [nx + sp.w - 8, ny - b.h + 7] };
}
function drawNest(run, box) {
  const S = sprites(), D = box.data, snow = box.ctx && box.ctx.family === "snow", sp = snow ? S.nestSnow : S.nest, P = nestSpots(box);
  // The eggs show only while the sitter stands up (they are under her otherwise).
  const f = D.stage < NEST_DONE ? D.stage : D.eggs && (D.reveal || !D.sitter) ? 5 + D.eggs : NEST_DONE, bf = birdFrame(D);
  let html = "";
  if (D.under) html += frameHtml(S.perch, 0, P.nx, P.ny + sp.h - 6);
  const together = D.mate === "in" && D.sitter;
  if (together) {
    html += frameHtml(S.cock, bf, P.pair[0], P.pair[1], "cock") + frameHtml(S.hen, bf, P.pair2[0], P.pair2[1], "hen", true);
  } else if (D.sitter) html += frameHtml(S.hen, bf, P.sit[0], P.sit[1], "hen");
  html += frameHtml(sp, f, P.nx, P.ny, "nst");
  if (D.mate === "rim") html += frameHtml(S.cock, bf, P.rim[0], P.rim[1], "cock", true);
  else if (D.mate === "in" && !D.sitter) html += frameHtml(S.cock, bf, P.sit[0], P.sit[1], "cock");
  box.el.innerHTML = html;
  // The sitters sit in the nest: the nest's front covers their feet.
  if (D.sleep) stars(run, box, 3);
}
const nestBox = (run) => firstBox(run.dg.nest);
// The mate flies in to the rim from off the card (with a twig or a grub), or out again.
async function flight(run, d, out, carry, side) {
  const box = firstBox(d), S = sprites(), k = S.cock;
  if (!box || DECOR.state !== "shown") return run.sleep(1500);
  const P = nestSpots(box), [rx, ry] = P.rim, far = [rx + side * Math.max(160, innerWidth * 0.25), ry - 110];
  const el = document.createElement("div");
  el.innerHTML = frameHtml(k, FLAP, 0, 0, "fly", side > 0);
  const node = el.firstChild;
  node.style.left = `${rx}px`;
  node.style.top = `${ry}px`;
  if (carry) node.insertAdjacentHTML("beforeend", frameHtml(carry, 0, side > 0 ? -6 : k.w - 6, 4));
  box.el.appendChild(node);
  const [fx, fy] = [far[0] - rx, far[1] - ry];
  const a = out ? [0, 0] : [fx, fy], b = out ? [fx, fy] : [0, 0];
  const kf = Array.from({ length: 9 }, (_, n) => { const t = n / 8; return { transform: `translate(${a[0] + (b[0] - a[0]) * t}px,${a[1] + (b[1] - a[1]) * t - 30 * Math.sin(Math.PI * t)}px)`, opacity: out ? (t > 0.85 ? 0 : 1) : t < 0.15 ? t / 0.15 : 1 }; });
  const img = node.querySelector("img");
  run.fx(img, [{ transform: `translateX(${-FLAP * k.w}px)` }, { transform: `translateX(${-(FLAP + 2) * k.w}px)` }], { duration: 200, iterations: Infinity, easing: "steps(2)" });
  run.fx(node, kf, { duration: 1500, easing: out ? "ease-in" : "ease-out", fill: "forwards" });
  const ok = await run.sleep(1550);
  node.remove();
  return ok;
}
// A twig delivered: the nest grows by one stage.
async function bringTwig(run, d, side) {
  if (!d || d.dead || d.data.stage >= NEST_DONE) return true;
  const S = sprites();
  d.data.mate = "away";
  DECOR.redraw(d);
  if (!(await flight(run, d, false, S.twig, side))) return false;
  d.data.stage++;
  d.data.mate = d.data.huddle ? "in" : "rim"; // in the frost they huddle at once
  DECOR.redraw(d);
  const box = firstBox(d);
  if (box) {
    const P = nestSpots(box);
    puff(run, box.x + P.nx + 18, box.y + P.ny + 4, { parent: d.g, n: 5, spread: 22, colour: "#9a6c3c" });
    run.fx(box.el.querySelector(".nst"), [{ transform: "scale(1,1)" }, { transform: "scale(1.08,.9)", offset: 0.3 }, { transform: "scale(1,1)" }], { duration: 380, easing: "ease-out" });
    if (d.data.stage >= NEST_DONE && !d.data.hearted) { d.data.hearted = true; rise(run, box.el, S.heart, box.w / 2, P.ny - 8, { dx: 0, up: 40, ms: 2200 }); }
  }
  return run.sleep(1200);
}
// Wind: a twig blows off the nest; the bird goes after it and brings it back.
async function windTwig(run, d, side) {
  const box = firstBox(d), S = sprites();
  if (!box || d.data.stage < 2 || DECOR.state !== "shown") return true;
  const P = nestSpots(box), el = pix(S.twig, P.nx + 10, P.ny + 2);
  box.el.appendChild(el);
  run.fx(el, [{ transform: "translate(0,0) rotate(0)", opacity: 1 }, { transform: `translate(${side * 90}px,-40px) rotate(${side * 300}deg)`, opacity: 1, offset: 0.6 }, { transform: `translate(${side * 220}px,-20px) rotate(${side * 600}deg)`, opacity: 0 }], { duration: 1500, easing: "ease-out", fill: "forwards" });
  d.data.stage--;
  d.data.hearted = d.data.hearted && d.data.stage >= NEST_DONE;
  if (!(await run.sleep(400))) return false;
  if (d.data.mate !== "away") { d.data.mate = "away"; DECOR.redraw(d); if (!(await flight(run, d, true, null, side))) return false; }
  if (!(await run.sleep(500))) return false;
  return bringTwig(run, d, side);
}
// Food for the sitting bird: in, a peck, and away again (or stay and huddle when freezing).
async function bringFood(run, d, side, huddle) {
  if (!d || d.dead) return true;
  d.data.mate = "away";
  DECOR.redraw(d);
  if (!(await flight(run, d, false, sprites().grub, side))) return false;
  d.data.mate = "rim";
  DECOR.redraw(d);
  const box = firstBox(d), hen = box && box.el.querySelector(".hen"), S = sprites();
  if (hen) {
    setFrame(hen, S.hen, SING);
    if (!(await run.sleep(700))) return false;
    if (hen.isConnected) setFrame(hen, S.hen, birdFrame(d.data));
  }
  if (!(await run.sleep(1200))) return false;
  if (huddle) { d.data.mate = "in"; DECOR.redraw(d); return run.sleep(2500); }
  d.data.mate = "away";
  DECOR.redraw(d);
  return flight(run, d, true, null, side);
}
// The mate's errand this sequence: a twig or food; in wind it fetches a
// blown-off twig; in rain they sit it out together in the nest.
function tend(run, d, w, side, kind) {
  if (!d || d.dead) return true;
  if (w.shelter) return run.sleep(1800);
  if (w.wind) return windTwig(run, d, side);
  return kind === "twig" ? bringTwig(run, d, side) : bringFood(run, d, side, w.huddle);
}
// The sitting bird stands up a moment: the eggs show.
async function showEggs(run, d) {
  const box = firstBox(d), hen = box && box.el.querySelector(".hen");
  if (!hen) return run.sleep(500);
  const up = "translate(-12px,-12px)";
  run.fx(hen, [{ transform: "translate(0,0)" }, { transform: up, offset: 0.15 }, { transform: up, offset: 0.85 }, { transform: "translate(0,0)" }], { duration: 3000, easing: "ease-in-out" });
  if (!(await run.sleep(400))) return false;
  d.data.reveal = true;
  const nst = box.el.querySelector(".nst");
  if (nst && nst.isConnected) setFrame(nst, sprites().nest, 5 + d.data.eggs); // same frame grid in snow
  if (!(await run.sleep(2100))) return false;
  d.data.reveal = false;
  if (nst && nst.isConnected) setFrame(nst, sprites().nest, NEST_DONE);
  return run.sleep(700);
}

// ---- the meeting (the day): she waits on a card; he comes with the posy
function meetingFor(run, avoid) {
  const cards = upperCards(DECOR.forPass(run.owner), 200).filter((c) => !avoid.includes(c.el));
  const c = cards.sort((a, b) => b.width - a.width)[0] || upperCards(DECOR.cards, 150).find((k) => !avoid.includes(k.el));
  if (!c) return null;
  const S = sprites();
  return run.decorate({
    id: "meeting", zone: "top", h: S.suitor.h, inset: 10, sink: 2, data: { el: c.el, stage: "wait", t0: 0, ms: 1 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { drawMeeting(run, box); },
    grow: (box) => { const g = box.el.querySelector(".maiden"); if (g) run.fx(g, [{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 700, easing: "ease-out", fill: "backwards" }); },
  });
}
// Where they stand in the meeting box (px): her, and him at the meeting point.
function meetSpots(box) {
  const S = sprites(), gx = Math.round(Math.min(box.w - S.maiden.w - 4, Math.max(S.suitor.w + 30, box.w * 0.62)));
  return { gx, meet: gx - S.suitor.w + 8, start: 0 };
}
// In rain he carries the umbrella, and holds it over her once he is there.
function umbrellaOn(el, x, y) {
  const u = sharedArt().umbrella;
  if (el) el.insertAdjacentHTML("beforeend", `<img alt="" data-look="umbrella" src="${u.url}" width="${u.w}" height="${u.h}" style="position:absolute;left:${x}px;top:${y}px">`);
}
function drawMeeting(run, box) {
  const S = sprites(), D = box.data, P = meetSpots(box), wet = !!(box.ctx && (box.ctx.family === "rain" || box.ctx.family === "storm"));
  if (D.stage === "gone") { box.el.innerHTML = ""; return; }
  if (D.stage === "together") {
    // Along the card to its end, then a hop down off it, fading.
    const t = Math.min(1, (performance.now() - D.t0) / D.ms), x0 = P.meet - 2, dx = Math.max(0, box.w - S.couple.w + 6 - x0);
    box.el.innerHTML = frameHtml(S.couple, 0, x0, 0, "pair");
    const el = box.el.firstChild, img = el.querySelector("img");
    if (wet) umbrellaOn(el, COUPLE_UMBRELLA[0], COUPLE_UMBRELLA[1]);
    run.fx(img, [{ transform: "translateX(0)" }, { transform: `translateX(${-4 * S.couple.w}px)` }], { duration: 640, iterations: Infinity, easing: "steps(4)" });
    const o1 = t < 0.82 ? (0.82 - t) / (1 - t) : 0, o2 = o1 + (1 - o1) * 0.5;
    run.fx(el, [{ transform: `translate(${dx * Math.min(1, t / 0.82)}px,0)`, opacity: 1 }, ...(o1 ? [{ transform: `translate(${dx}px,0)`, opacity: 1, offset: o1 }] : []),
      { transform: `translate(${dx + 22}px,-14px)`, opacity: 0.7, offset: o2 }, { transform: `translate(${dx + 40}px,12px)`, opacity: 0 }],
    { duration: Math.max(1, D.ms * (1 - t)), fill: "forwards" });
    return;
  }
  const gf = D.stage === "give" ? 1 : D.stage === "kiss" ? 2 : 0;
  let html = frameHtml(S.maiden, gf, P.gx, 0, "maiden", true);
  if (D.stage === "walk") {
    const t = Math.min(1, (performance.now() - D.t0) / D.ms);
    html += frameHtml(S.suitor, 0, P.start + (P.meet - P.start) * t, 0, "suitor");
    box.el.innerHTML = html;
    const el = box.el.querySelector(".suitor"), img = el.querySelector("img");
    if (wet) umbrellaOn(el, LAD_UMBRELLA[0], LAD_UMBRELLA[1]);
    run.fx(img, [{ transform: "translateX(0)" }, { transform: `translateX(${-4 * S.suitor.w}px)` }], { duration: 560, iterations: Infinity, easing: "steps(4)" });
    run.fx(el, [{ transform: "translateX(0)" }, { transform: `translateX(${(P.meet - P.start) * (1 - t)}px)` }], { duration: Math.max(1, D.ms * (1 - t)), fill: "forwards" });
    return;
  }
  if (D.stage !== "wait") html += frameHtml(S.suitor, D.stage === "give" ? 4 : 5, P.meet, 0, "suitor");
  box.el.innerHTML = html;
  if (wet && D.stage !== "wait") umbrellaOn(box.el.querySelector(".suitor"), 16, LAD_UMBRELLA[1]); // over both
}
async function meeting(run, d) {
  if (!d || d.dead) return true;
  const S = sprites(), set = (stage, ms = 1) => { d.data.stage = stage; d.data.t0 = performance.now(); d.data.ms = ms; DECOR.redraw(d); };
  // She waits and looks about; he jumps down onto the card's end and walks to her.
  if (!(await run.sleep(1600))) return false;
  let box = firstBox(d);
  const walkMs = box ? Math.max(1500, ((meetSpots(box).meet - meetSpots(box).start) / 60) * 1000) : 2500;
  set("walk", walkMs);
  box = firstBox(d);
  const lad = box && box.el.querySelector(".suitor");
  if (lad) for (const part of lad.children) run.fx(part, [{ transform: "translateY(-60px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 450, easing: "cubic-bezier(.5,0,1,1)" });
  if (!(await run.sleep(walkMs))) return false;
  // He offers the snowdrops; she takes them.
  set("give");
  if (!(await run.sleep(1500))) return false;
  // A kiss on the cheek, and a few small hearts: the one moment for them.
  set("kiss");
  box = firstBox(d);
  if (box) {
    const P = meetSpots(box);
    [[-6, 0], [6, 350], [0, 700]].forEach(([dx, delay]) => rise(run, box.el, S.heart, P.gx + 2, 0, { dx, delay, up: 36, ms: 2000 }));
  }
  if (!(await run.sleep(2200))) return false;
  // Hand in hand along the card and away.
  box = firstBox(d);
  const off = box ? Math.max(1500, ((box.w - sprites().couple.w - meetSpots(box).meet) / 45) * 1000 / 0.82) : 2500;
  set("together", off);
  if (!(await run.sleep(off))) return false;
  set("gone");
  DECOR.retire(d);
  return true;
}

// ---- characters on the cards
function dressUp(run, el, look, sp, umbrella, snowSp, glow) {
  if (look.acc === "umbrella") run.wear(el, sharedArt().umbrella, umbrella[0], umbrella[1], "umbrella");
  else if (look.acc === "snow") run.wear(el, snowSp, null, null, "snow");
  if (look.glow) run.glow(el, glow, sp.w / 2, sp.h / 2);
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
// The lad's pass in the lead-up: he picks every open snowdrop he walks over.
function ladPass(run, ctx, side) {
  const S = sprites(), look = LOOKS.of(ctx), fl = run.dg.flowers, posies = [];
  const p = cardPass(run, {
    sprite: S.lad, name: "lad", side, look,
    dress: (el) => {
      dressUp(run, el, look, S.lad, LAD_UMBRELLA, S.ladSnow, 100);
      for (const k of [S.posy1, S.posy2, S.posy3]) { const img = run.wear(el, k, LAD_POSY[0], LAD_POSY[1], "posy"); img.style.opacity = "0"; posies.push(img); }
    },
  });
  const el = [...run.stage.querySelectorAll('[data-sf-actor="lad"]')].pop();
  let picked = Math.min(2, run.dg.posy || 0);
  const show = () => posies.forEach((img, i) => { img.style.opacity = i === Math.min(2, picked - 1) ? "1" : "0"; });
  show();
  const puffs = breath(run, ctx.band === "freezing", LAD_MOUTH);
  if (el) follow(run, el, (pos, e) => {
    puffs(pos);
    const s = spotAt(fl, pos);
    if (!s || !pickable(s.frame)) return;
    s.frame = PICKED;
    if (s.box && s.box.isConnected) setFrame(s.box, s.k, PICKED);
    puff(run, s.cx, s.top - 10, { parent: fl.g, n: 5, spread: 16, colour: "#ffffff" });
    run.fx(e.fr, [{ transform: "translateY(0)" }, { transform: "translateY(4px) scale(1,.92)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 420, easing: "ease-out" });
    picked = run.dg.posy = (run.dg.posy || 0) + 1;
    show();
  });
  return p;
}
// The two hand in hand on the cards (the day and after).
function couplePass(run, ctx, side, slow) {
  const S = sprites(), look = LOOKS.of(ctx);
  const p = cardPass(run, {
    sprite: S.couple, name: "couple", side, look, speed: slow ? 42 : 60, cycle: slow ? 640 : 520,
    dress: (el) => dressUp(run, el, look, S.couple, COUPLE_UMBRELLA, S.coupleSnow, 130),
  });
  const el = [...run.stage.querySelectorAll('[data-sf-actor="couple"]')].pop();
  if (el && ctx.band === "freezing") follow(run, el, breath(run, true, COUPLE_MOUTHS));
  return p;
}

// ---- fixed to the screen
function flock(run, d) {
  return flyby(run, {
    sprite: sprites().flock, name: "flock", dir: d, ms: 7000, frames: 2, frameMs: 260,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 13 + 3 * Math.sin(t * Math.PI) - 3 * t }),
  });
}
function butterfly(run, d) {
  return flyby(run, {
    sprite: sprites().butterfly, name: "butterfly", dir: d, ms: 11000, frames: 2, frameMs: 150,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 58 + 9 * Math.sin(t * Math.PI * 5) - 10 * t }), slope: () => 0,
  });
}

// ---- one sequence
async function dragobete(run, ctx) {
  const st = run.dg || (run.dg = { seq: 0 }), p = plan(ctx), w = p.w;
  st.seq++;
  const side = st.seq % 2 ? 1 : -1;
  if (!(await run.settle(1500))) return;
  const extras = [];
  if (w.butterflies && st.seq % 2 === 1) extras.push(run.sleep(2500).then((ok) => ok && butterfly(run, -side)));

  if (p.scene === "court") {
    // The lead-up: shoots on the cards, two birds calling from card to card,
    // one hop closer each time; the lad picks the first snowdrops.
    const birds = birdsFor(run, p);
    const fl = flowersFor(run, p.flowers, []);
    if (st.seq > 1) blossom(run, fl, 1 + Math.floor(Math.random() * 2));
    if (birds && !(await run.sleep(1200))) return;
    if (birds && p.sing) {
      const [a, b] = st.seq % 2 ? birds.data.birds : [...birds.data.birds].reverse();
      if (!(await run.beats(() => sing(run, birds, a), 500, () => sing(run, birds, b), 400, () => hopCloser(run, birds, a, b), 400, () => sing(run, birds, a)))) return;
    } else if (!(await run.sleep(1500))) return;
    if (await run.settle(1500)) await ladPass(run, ctx, side);
  } else if (p.scene === "nest") {
    // The day: the nest grows twig by twig; she waits on a card and he comes
    // with the snowdrops (once a window); then they walk the cards hand in
    // hand while pairs of birds fly over.
    const nest = nestFor(run, p);
    flowersFor(run, p.flowers, nest ? [nest.data.el] : []);
    if (w.flock && (st.seq === 1 || st.seq % 2 === 0)) extras.push(run.sleep(st.seq === 1 ? 3000 : 6000).then((ok) => ok && flock(run, side)));
    if (!st.met) {
      st.met = true;
      const m = meetingFor(run, nest ? [nest.data.el] : []);
      if (m && !(await meeting(run, m))) return;
      if (!m && (await run.settle(1500))) await couplePass(run, ctx, side);
      if (!(await run.sleep(600)) || !(await tend(run, nest, w, -side, "twig"))) return;
    } else {
      if (!(await tend(run, nest, w, side, "twig"))) return;
      if (nest && nest.data.stage >= NEST_DONE && nest.data.mate !== "in") { nest.data.mate = "in"; nest.data.sitter = true; DECOR.redraw(nest); }
      if (await run.settle(1500)) await couplePass(run, ctx, side);
    }
  } else if (p.scene === "brood") {
    // Afterwards: the nest holds the pair, one sitting, one bringing food (and
    // on the second day, two eggs); snowdrops and crocuses in bloom; the two
    // stroll slowly.
    const nest = nestFor(run, p);
    flowersFor(run, p.flowers, nest ? [nest.data.el] : []);
    if (nest && nest.data.eggs && !(await showEggs(run, nest))) return;
    if (!(await tend(run, nest, { ...w, wind: w.wind && st.seq % 2 === 0 }, side, "food"))) return;
    if (await run.settle(1500)) await couplePass(run, ctx, side, true);
  } else {
    // Night: the pair asleep in the nest under a few stars; the two stroll home.
    const nest = nestFor(run, p);
    flowersFor(run, p.flowers, nest ? [nest.data.el] : []);
    if (!(await run.sleep(2500))) return;
    if (await run.settle(1500)) await couplePass(run, ctx, side, true);
  }
  await Promise.all(extras);
  await run.sleep(1200);
}

defineSeason({
  id: "dragobete",
  name: "Dragobete",
  date: DATE.fixed(2, 24),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play: dragobete,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    flyby: { name: "the pairs of birds", select: '[data-sf-actor="flock"]' },
    decor: { name: "the nest", id: "nest", min: 1 },
  },
  internals: {
    ART, DR_PAL, LAD, GIRL_UP, SUITOR, MAIDEN, COUPLE, TIT, HEN, NEST, NEST_SNOW, FLOWERS, FLOWERS_SNOW, POSY, HEART, FLOCK, BUTTERFLY,
    SIT, SING, FLAP, FLUFF, SLEEP, NEST_DONE, PICKED, pickable, weatherOf, flowerPlan, nestBase, leadGap, plan, upperCards, snowTop, stamp, sprites,
  },
});
} // end of the show's own code
}

// Skyfolk 0.3.4, show file "dragobete-ro": built from src/seasons/dragobete-ro.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "dragobete-ro";
export const helpers = [];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, actorNamed, blank, blankFirst, breath, breather, cardPass, cell, defineSeason, firstBox, flyby, follow, fr, frameEl, frameHtml, grid, lazyArt, line, mirror, out, padTo, perches, platforms, puff, px, quietX, rise, route, setFrame, settleIn, sharedArt, shown, snowTop, snowdrops, stamp, sweat, upperCards, zoneBox } = K;
{ // the show's own code
// dragobete-ro: Dragobete, 24 Feb (lead-up 22–23: two great tits call from card to card and hop closer while snowdrops sprout and a lad picks them; the day: the birds build a nest twig by twig, the lad gives the snowdrops to a girl and they walk the cards hand in hand, pairs of birds fly over; afterglow 25–26: the pair keeps the nest, food then eggs, among snowdrops and crocuses in bloom)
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
  E: "#f4e6c6", // egg shell, cream
  F: "#d8c296", // egg shell, shade
};
// Replace characters in the given rows (all rows when rows is omitted).
const recolour = (rows, map, only) => rows.map((r, i) => (only && !only.includes(i) ? r : [...r].map((ch) => map[ch] || ch).join("")));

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
// A twig in the beak (11 × 4, forked, a bud on it: it has to show when the
// wind takes it off the nest) and a caterpillar for the sitting bird (4 × 2).
const TWIG = ["t.......i..", ".tt....tt..", "...ttxtttxt", "......t...."];
const GRUB = [".ii.", "i..i"];
// A little branch under the birds when they shelter under a card (16 × 2).
const PERCH = ["tttxtttttxtttt..", "....t.....t....."];

// The nest, 16 × 8: built bottom-up in six stages (0–5); full with one
// egg (6) or two (7) sitting in it, each 5 wide and 3 tall over the full
// rim (in front of its sparse top twigs), cream with red-brown speckles and
// a shaded side, so it shows on a white card; the snowy form whitens the
// rim.
const NEST_FULL = [
  "................", "................", ".t...t....t...t.", "ttxtttxttxtttxtt", ".txxtxxtxxtxxtx.", "..ttxttxttxttt..", "...xtxxtxxtxt...", ".....tttttt.....",
];
const EGG = [".EEE.", "EEdEE", "EdEEF"];
const NEST = [
  ...[0, 1, 2, 3, 4, 5].map((s) => NEST_FULL.map((r, y) => (y < 7 - s ? ".".repeat(16) : r))),
  stamp(NEST_FULL, EGG, 5, 0),
  stamp(stamp(NEST_FULL, EGG, 2, 0), mirror(EGG), 9, 0),
];
const NEST_SNOW = NEST.map((f) => f.map((r, y) => (y === 2 || y === 3 ? r.replace(/t/g, "n") : r)));
const NEST_DONE = 5;

// Flowers, a cluster of 11 × 12: shoots (0), leaves (1), a bud (2), one
// snowdrop open (3), two open (4), a snowdrop and a crocus (5), picked:
// only the leaves left (6). Snowy: a little mound of snow round the stems.
const { SHOOT, LEAF, BUD, DROP, cell: inCell, pair: cluster, snowy } = snowdrops("i"); // the core's snowdrops
const CROCUS = inCell([".....", ".....", ".....", ".c.c.", "ccqcc", "cqyqc", ".ccc.", "..i..", ".eie."]);
const FLOWERS = [
  cluster(SHOOT, SHOOT), cluster(LEAF, SHOOT), cluster(BUD, LEAF), cluster(DROP, mirror(BUD)), cluster(DROP, mirror(DROP)),
  cluster(DROP, CROCUS), cluster(LEAF, LEAF),
];
const FLOWERS_SNOW = FLOWERS.map(snowy);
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
// Room under a card's bottom edge to shelter in: on screen, and no card just below it.
function roomBelow(c, cards) {
  const b = c.top + c.height;
  return b < innerHeight - 50 && !cards.some((o) => o !== c && o.top > b - 2 && o.top < b + 46 && o.left < c.left + c.width && o.left + o.width > c.left);
}
// Twinkling stars above a box (night).
function stars(run, box, n = 3) {
  const sp = sprites().star;
  for (let i = 0; i < n; i++) {
    const el = frameEl(sp, 0, 4 + ((box.w - 14) * (i + 0.5)) / n + (i % 2 ? 6 : -6), -14 - (i % 2) * 12 - Math.random() * 6);
    box.el.appendChild(el);
    run.fx(el, [{ opacity: 0.25 }, { opacity: 1 }, { opacity: 0.25 }], { duration: 1800 + i * 500, iterations: Infinity, easing: "ease-in-out", delay: -i * 600 });
  }
}

// ---- the flowers: one cluster per chosen card (a decoration)
const FRACS = [0.5, 0.42, 0.58, 0.46, 0.54, 0.5]; // mid-card: the birds keep to the ends
// In the lead-up the lad picks them, and his walk on his first card is short
// (route(): 26 px in from an end, then 160 px at most, 110 on a phone). Each
// cluster has the end he has to come from (1: left, -1: right); one too far
// from it moves to where the walk passes it: on a card whose middle is out of
// reach too, NEAR px from that end (still clear of the birds).
const ENDS = [1, -1, 1, -1, -1, 1], NEAR = 95;
const walkReach = () => 26 + Math.max(110, Math.min(160, innerWidth * 0.16));
// The cluster's left in its box.
function clusterLeft(box, s, w) {
  const mid = Math.round(s.frac * Math.max(0, box.w - w));
  if (!s.end) return mid;
  const edge = (box.card.width - box.w) / 2, reach = walkReach(), from = edge + (s.end > 0 ? mid : box.w - w - mid) + w / 2;
  if (from <= reach + 8) return mid;
  const at = Math.round((box.card.width / 2 > reach + 8 ? NEAR : reach - 4) - edge - w / 2);
  return s.end > 0 ? at : box.w - w - at;
}
function flowersFor(run, frames, avoid, picking) {
  const st = run.dg;
  if (st.flowers && !st.flowers.dead) return st.flowers;
  const cards = upperCards(DECOR.forDecor(run.owner)).filter((c) => !avoid.includes(c.el));
  if (!cards.length) return null;
  const S = sprites(), sp = S.flowers;
  const list = cards.slice(0, frames.length).map((c, i) => ({ el: c.el, frac: FRACS[i % FRACS.length], frame: frames[i], end: picking ? ENDS[i % ENDS.length] : 0 }));
  return (st.flowers = run.decorate({
    id: "snowdrops", zone: "top", h: sp.h, inset: 6, sink: 3, data: { spots: list },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      const snow = box.ctx && box.ctx.family === "snow", k = snow ? S.flowersSnow : sp;
      box.el.style.overflow = "hidden";
      for (const s of box.data.spots) {
        if (s.el !== box.card.el) continue;
        const left = clusterLeft(box, s, sp.w);
        box.el.insertAdjacentHTML("beforeend", frameHtml(k, s.frame, left, 0, { cls: "fl" }));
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
// closer" is closer on screen. Cards in one column (a phone) have only one
// card in that band: then all the upper cards, from top to bottom.
function birdRow(cards) {
  const U = upperCards(cards), row = U.length ? U.filter((c) => c.top <= U[0].top + 80) : U;
  return row.length < 2 ? U : row.sort((a, b) => a.left - b.left);
}
const birdSp = (who) => sprites()[who];
function birdFrame(data) { return data.sleep ? SLEEP : data.fluff ? FLUFF : SIT; }
function birdsFor(run, p) {
  const st = run.dg, w = p.w, key = `${w.shelter}|${w.fluff}|${w.sleep}`;
  if (st.birds && !st.birds.dead && st.birds.data.key === key) return st.birds;
  const old = st.birds && !st.birds.dead ? st.birds : null, all = birdRow(DECOR.forDecor(run.owner));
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
    // the notes rise over the birds' boxes: their reach, as far as the cards have room under the line
    pick: (cards, d) => { const on = cards.filter((c) => d.data.birds.some((b) => b.el === c.el)); d.reach = noteReach(d, on); return on; },
    draw(box) {
      for (const b of box.data.birds) {
        if (b.el !== box.card.el) continue;
        const k = birdSp(b.who), left = Math.round(b.frac * (box.w - k.w));
        if (box.data.under) box.el.insertAdjacentHTML("beforeend", frameHtml(P, 0, Math.max(0, Math.min(box.w - P.w, left - 4)), k.h - 4));
        box.el.insertAdjacentHTML("beforeend", frameHtml(k, birdFrame(box.data), left, 0, { cls: "bird", flip: b.face < 0 }));
        b.node = box.el.lastChild;
        b.x = box.x + left;
        b.y = box.y;
      }
      if (box.data.sleep) stars(run, box, 2);
    },
    grow: (box) => box.el.querySelectorAll(".bird").forEach((el) => run.fx(el, [{ transform: "translate(-30px,-40px)", opacity: 0 }, { transform: "translate(0,0)", opacity: 1 }], { duration: 900, easing: "ease-out", fill: "backwards" })),
  }));
}
// How far the notes rise over the birds' boxes on cards on (their reach):
// NOTE_UP px for the first and the second, less where a card has less
// room under the keep-clear line, so the birds are never lowered into
// their card for them (no rise under 8 px: no notes, only the head up). A
// note starts with its foot NOTE_Y px under the box's top. Under a card
// (zone bottom) the box is far from the line: the whole rise.
// → { t, up (the longer rise) }
const NOTE_UP = [26, 34], NOTE_Y = 4;
function noteReach(d, on) {
  const z = sprites().note, over = z.h - NOTE_Y, h = d.h - (d.sink != null ? d.sink : 3);
  const room = d.zone === "bottom" ? Infinity : Math.min(Infinity, ...on.map((c) => (c.room != null ? c.room : Infinity)));
  const up = Math.max(0, Math.min(NOTE_UP[1], room - h - over - 2)); // 2: a margin
  return up < 8 ? { t: 0, up: 0 } : { t: up + over, up };
}
// One bird sings: head up, a note or two from its beak.
async function sing(run, d, b) {
  if (!d || d.dead || !b.node || !b.node.isConnected) return run.sleep(900);
  const k = birdSp(b.who), box = b.node.parentNode, up = d.reach ? d.reach.up : 0;
  setFrame(b.node, k, SING);
  const bx = parseFloat(b.node.style.left) + (b.face > 0 ? k.w - 4 : 4);
  if (up) {
    rise(run, box, sprites().note, bx, NOTE_Y, { dx: b.face * 12, up: Math.min(NOTE_UP[0], up) });
    rise(run, box, sprites().note, bx, NOTE_Y, { dx: b.face * 20, up: Math.min(NOTE_UP[1], up), delay: 380 });
  }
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
  const U = upperCards(DECOR.forDecor(run.owner), 120);
  if (old) { data = { ...old.data, key }; DECOR.retire(old); }
  else {
    // In rain it goes under a card with room below if there is one.
    const free = w.shelter ? U.filter((c) => roomBelow(c, DECOR.cards)) : [];
    // Else a card with a blank spot above it (#81), in a lower row first
    // (the nest is tall: on the top row it would cover the header above);
    // with none blank, a lower row's.
    const spot = { zone: "centre-top", w: NBOX_W, h: bird.h + sp.h - 2, inset: 10, sink: 3 };
    const low = U.filter((c) => c.top >= U[0].top + 60 && c.top < innerHeight * 0.6);
    const c = free[0] || blankFirst([...low, ...U.slice(1).filter((k) => !low.includes(k))], spot)[0] || U[0];
    if (!c) return null;
    data = { key, el: c.el, stage: p.nest, eggs: p.eggs || 0, sitter: true, mate: p.scene === "night" || (p.scene === "nest" && p.nest >= NEST_DONE) ? "in" : "rim", hearted: p.nest >= NEST_DONE };
  }
  const card = U.find((c) => c.el === data.el), under = !!(w.shelter && card && roomBelow(card, DECOR.cards));
  Object.assign(data, { sleep: w.sleep, fluff: w.fluff || (w.shelter && !under), under, huddle: w.huddle });
  if (w.sleep || w.shelter) data.mate = "in"; // asleep, or sitting out the rain together
  return (st.nest = run.decorate({
    id: "nest", zone: under ? "bottom" : "centre-top", at: 0.72, w: NBOX_W, h: bird.h + sp.h - 2 + (under ? S.perch.h - UNDER_LIFT : 0), inset: 10, sink: under ? UNDER_SINK : 3, data,
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { drawNest(run, box); },
    grow: (box) => run.fx(box.el, [{ transform: "scale(.4)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 700, easing: "cubic-bezier(.3,1.4,.6,1)", fill: "backwards" }),
  }));
}
// Positions inside the nest box (px): the nest, the sitter in it, the mate on the rim.
// Under a card (data.under) the pair is tucked against the card's bottom
// edge, the nest and its branch under them: the box starts UNDER_SINK px
// over the edge (the birds' empty top rows), and the room kept over the
// pair for the mate on the rim (who stays in the nest in rain) is left
// out. Without both, the nest floated in the gap below the card (#6).
const UNDER_LIFT = 6, UNDER_SINK = 2;
function nestSpots(box, stage = box.data ? box.data.stage : NEST_DONE) {
  const S = sprites(), sp = S.nest, b = S.cock, nx = Math.round((box.w - sp.w) / 2), ny = b.h - 6 - (box.data && box.data.under ? UNDER_LIFT : 0);
  return { nx, ny, sit: [nx + 1, ny - b.h + 12], pair: [nx - 6, ny - b.h + 12], pair2: [nx + sp.w - b.w + 6, ny - b.h + 12], rim: [nx + sp.w - 8, ny - b.h + (stage < NEST_DONE ? (box.data && box.data.under ? 10 : 15) : 7)] }; // no rim to stand on yet: beside it, on the card (or the branch)
}
function drawNest(run, box) {
  const S = sprites(), D = box.data, snow = box.ctx && box.ctx.family === "snow", sp = snow ? S.nestSnow : S.nest, P = nestSpots(box);
  // The eggs show only while the sitter stands up (they are under her otherwise).
  const f = D.stage < NEST_DONE ? D.stage : D.eggs && (D.reveal || !D.sitter) ? 5 + D.eggs : NEST_DONE, bf = birdFrame(D);
  let html = "";
  if (D.under) html += frameHtml(S.perch, 0, P.nx, P.ny + sp.h - 6);
  const together = D.mate === "in" && D.sitter;
  if (together) {
    // the hen on the left, her mate on the right: he steps in from the rim without passing her
    html += frameHtml(S.hen, bf, P.pair[0], P.pair[1], { cls: "hen" }) + frameHtml(S.cock, bf, P.pair2[0], P.pair2[1], { cls: "cock", flip: true });
  } else if (D.sitter) html += frameHtml(S.hen, bf, P.sit[0], P.sit[1], { cls: "hen" });
  html += frameHtml(sp, f, P.nx, P.ny, { cls: "nst" });
  if (D.mate === "rim") html += frameHtml(S.cock, bf, P.rim[0], P.rim[1], { cls: "cock", flip: true });
  else if (D.mate === "in" && !D.sitter) html += frameHtml(S.cock, bf, P.sit[0], P.sit[1], { cls: "cock" });
  box.el.innerHTML = html;
  // The sitters sit in the nest: the nest's front covers their feet.
  if (D.sleep) stars(run, box, 3);
  blownTwig(run, box);
}
const nestBox = (run) => firstBox(run.dg.nest);
// The mate flies in to its place from off the card (with a twig or a grub), or
// out again: to the rim, or `at` (its place in the nest, when huddled).
async function flight(run, d, out, carry, side, at) {
  const box = firstBox(d), S = sprites(), k = S.cock;
  if (!box || DECOR.state !== "shown") return run.sleep(1500);
  const P = nestSpots(box), [rx, ry] = at || P.rim, far = [rx + side * Math.max(160, innerWidth * 0.25), ry - 110];
  const el = document.createElement("div");
  el.innerHTML = frameHtml(k, FLAP, 0, 0, { cls: "fly", flip: out ? side < 0 : side > 0 }); // head first
  const node = el.firstChild;
  node.dataset.sfActor = "cock"; // a figure passing, not the decoration standing (the checks of #81)
  node.style.left = `${rx}px`;
  node.style.top = `${ry}px`;
  if (carry) node.insertAdjacentHTML("beforeend", frameHtml(carry, 0, (side > 0 ? -6 : k.w - 6) - Math.max(0, (carry.w - 18) / 2), 4));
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
// Where the mate is in the nest box now, when in it.
function mateInNest(d) {
  const box = firstBox(d);
  if (!box || d.data.mate !== "in") return null;
  const P = nestSpots(box);
  return d.data.sitter ? P.pair2 : P.sit;
}
// The sitter shifts between the middle of the nest and her place beside her
// mate (the nest was just redrawn with her in the new one).
function shift(run, d, from, to) {
  const box = firstBox(d), hen = box && box.el.querySelector(".hen");
  if (!hen) return;
  const P = nestSpots(box);
  run.fx(hen, [{ transform: `translate(${P[from][0] - P[to][0]}px,0)` }, { transform: "translate(0,0)" }], { duration: 420, easing: "ease-in-out" });
}
// The mate takes off from where it is and flies away (if it is there at all).
async function flyOff(run, d, side) {
  if (d.data.mate === "away") return true;
  const at = mateInNest(d);
  d.data.mate = "away";
  DECOR.redraw(d);
  if (at && d.data.sitter) shift(run, d, "pair", "sit");
  return flight(run, d, true, null, at ? 1 : side, at); // from beside her: to the right, not over her
}
// The mate steps off the rim into the nest, beside the sitter.
function settleMate(run, d) {
  if (d.data.mate === "in") return;
  const rim = d.data.mate === "rim";
  d.data.mate = "in";
  d.data.sitter = true;
  DECOR.redraw(d);
  const box = firstBox(d), cock = box && box.el.querySelector(".cock");
  if (!rim || !cock) return;
  shift(run, d, "sit", "pair");
  const P = nestSpots(box);
  run.fx(cock, [{ transform: `translate(${P.rim[0] - P.pair2[0]}px,${P.rim[1] - P.pair2[1]}px)` }, { transform: "translate(0,0)" }], { duration: 420, easing: "ease-in-out" });
}
// A twig delivered: the nest grows by one stage.
async function bringTwig(run, d, side) {
  if (!d || d.dead || d.data.stage >= NEST_DONE) return true;
  const S = sprites();
  if (d.data.mate !== "away" && (!(await flyOff(run, d, side)) || !(await run.sleep(500)))) return false;
  const box0 = firstBox(d), P0 = box0 && nestSpots(box0, d.data.stage + 1), at = P0 && (d.data.huddle ? P0.pair2 : P0.rim); // in the frost: straight in
  if (!(await flight(run, d, false, S.twig, d.data.huddle ? 1 : side, at))) return false;
  d.data.stage++;
  d.data.mate = d.data.huddle ? "in" : "rim"; // in the frost they huddle at once
  DECOR.redraw(d);
  if (d.data.huddle) shift(run, d, "sit", "pair");
  const box = firstBox(d);
  if (box) {
    const P = nestSpots(box);
    puff(run, box.x + P.nx + 18, box.y + P.ny + 4, { parent: d.g, n: 5, spread: 22, colour: "#9a6c3c" });
    run.fx(box.el.querySelector(".nst"), [{ transform: "scale(1,1)" }, { transform: "scale(1.08,.9)", offset: 0.3 }, { transform: "scale(1,1)" }], { duration: 380, easing: "ease-out" });
    if (d.data.stage >= NEST_DONE && !d.data.hearted) { d.data.hearted = true; rise(run, box.el, S.heart, box.w / 2, P.ny - 8, { dx: 0, up: 40, ms: 2200 }); }
  }
  return run.sleep(1200);
}
// Wind: a twig blows off the nest (lifting, turning over slowly, carried
// well clear: 2.1 s in full view, then it fades); the bird goes after it and
// brings it back. Its flight is kept in the nest's data and drawn again
// part-way through when the nest is redrawn (the bird taking off redraws
// it: the twig used to vanish then, 0.4 s after it left).
const TWIG_MS = 2800;
function blownTwig(run, box) {
  const b = box.data.blown, t = b ? performance.now() - b.t0 : 0;
  if (!b || t >= TWIG_MS) { box.data.blown = null; return; }
  const P = nestSpots(box), el = frameEl(sprites().twig, 0, P.nx + 4, P.ny), s = b.side;
  el.className = "blown";
  box.el.appendChild(el);
  run.fx(el, [{ transform: "translate(0,0) rotate(0)", opacity: 1, easing: "ease-out" }, { transform: `translate(${s * 24}px,-26px) rotate(${s * 40}deg)`, opacity: 1, offset: 0.25 },
    { transform: `translate(${s * 120}px,-46px) rotate(${s * 200}deg)`, opacity: 1, offset: 0.75, easing: "ease-in" }, { transform: `translate(${s * 200}px,-30px) rotate(${s * 300}deg)`, opacity: 0 }],
  { duration: TWIG_MS, delay: -t, fill: "forwards" });
}
async function windTwig(run, d, side) {
  const box = firstBox(d);
  if (!box || d.data.stage < 2 || DECOR.state !== "shown") return true;
  if (mateInNest(d)) side = 1; // he leaves to the right, so the twig blows that way
  d.data.blown = { t0: performance.now(), side };
  blownTwig(run, box);
  d.data.stage--;
  d.data.hearted = d.data.hearted && d.data.stage >= NEST_DONE;
  if (!(await run.sleep(600))) return false;
  if (!(await flyOff(run, d, side))) return false;
  if (!(await run.sleep(500))) return false;
  return bringTwig(run, d, side);
}
// Food for the sitting bird: in, a peck, and away again (or stay and huddle when freezing).
async function bringFood(run, d, side, huddle) {
  if (!d || d.dead) return true;
  if (d.data.mate !== "away" && (!(await flyOff(run, d, side)) || !(await run.sleep(500)))) return false;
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
  if (huddle) { settleMate(run, d); return run.sleep(2500); }
  return flyOff(run, d, side);
}
// The mate's errand this sequence: a twig or food; in wind it fetches a
// blown-off twig; in rain they sit it out together in the nest.
function tend(run, d, w, side, kind) {
  if (!d || d.dead) return true;
  if (w.shelter) return run.sleep(1800);
  if (w.wind) return windTwig(run, d, side);
  return kind === "twig" ? bringTwig(run, d, side) : bringFood(run, d, side, w.huddle);
}
// The sitting bird stands up a moment: the eggs show. Beside its mate both
// stand up and apart, so that neither covers the other (under a card they
// move further aside: the card's edge is just above them). Only a little up:
// they stay at the nest.
async function showEggs(run, d) {
  const box = firstBox(d), hen = box && box.el.querySelector(".hen");
  if (!hen) return run.sleep(500);
  const cock = d.data.mate === "in" ? box.el.querySelector(".cock") : null;
  const stand = (el, x, y) => { const up = `translate(${x}px,${y}px)`; run.fx(el, [{ transform: "translate(0,0)" }, { transform: up, offset: 0.1 }, { transform: up, offset: 0.9 }, { transform: "translate(0,0)" }], { duration: 4400, easing: "ease-in-out" }); };
  const [x, y] = !cock ? [19, -5] : d.data.under ? [18, -4] : [12, -5];
  stand(hen, -x, y);
  if (cock) stand(cock, x, y);
  if (!(await run.sleep(400))) return false;
  d.data.reveal = true;
  const nst = box.el.querySelector(".nst");
  if (nst && nst.isConnected) setFrame(nst, sprites().nest, 5 + d.data.eggs); // same frame grid in snow
  if (!(await run.sleep(3500))) return false;
  d.data.reveal = false;
  if (nst && nst.isConnected) setFrame(nst, sprites().nest, NEST_DONE);
  return run.sleep(700);
}

// ---- the meeting (the day): she waits on a card; he comes with the posy
function meetingFor(run, avoid) {
  const S = sprites(), cards = upperCards(DECOR.forDecor(run.owner), 200).filter((c) => !avoid.includes(c.el));
  // the widest, one with a blank spot above it for the pair first (#81)
  const c = blankFirst(cards.sort((a, b) => b.width - a.width), { w: S.maiden.w + S.suitor.w + 40, up: S.suitor.h - 2 })[0] || upperCards(DECOR.cards, 150).find((k) => !avoid.includes(k.el));
  if (!c) return null;
  return run.decorate({
    id: "meeting", zone: "top", h: S.suitor.h, inset: 10, sink: 2, data: { el: c.el, stage: "wait", t0: 0, ms: 1 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { drawMeeting(run, box); },
    grow: (box) => { const g = box.el.querySelector(".maiden"); if (g) settleIn(run, box, { el: g, ms: 700 }); },
  });
}
// Where they stand in the meeting box (px): her, and him at the meeting point.
// She waits 62 % along, or the nearest place from there where the two of them
// cover least of what is drawn above the card (chosen once, kept in the data).
function meetSpots(box) {
  const S = sprites(), D = box.data, lo = S.suitor.w + 30, hi = box.w - S.maiden.w - 4;
  if (D.gx == null) {
    const dx = 8 - S.suitor.w, x = box.x + Math.min(hi, Math.max(lo, box.w * 0.62)) + dx; // the two together: from him to her
    D.gx = quietX(box.card, x, S.maiden.w - dx, S.suitor.h - 2, box.x + lo + dx, box.x + hi + dx, box.others).x - box.x - dx;
  }
  const gx = Math.round(Math.min(hi, Math.max(lo, D.gx)));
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
    box.el.innerHTML = frameHtml(S.couple, 0, x0, 0, { cls: "pair" });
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
  let html = frameHtml(S.maiden, gf, P.gx, 0, { cls: "maiden", flip: true });
  if (D.stage === "walk") {
    const t = Math.min(1, (performance.now() - D.t0) / D.ms);
    html += frameHtml(S.suitor, 0, P.start + (P.meet - P.start) * t, 0, { cls: "suitor" });
    box.el.innerHTML = html;
    const el = box.el.querySelector(".suitor"), img = el.querySelector("img");
    if (wet) umbrellaOn(el, LAD_UMBRELLA[0], LAD_UMBRELLA[1]);
    run.fx(img, [{ transform: "translateX(0)" }, { transform: `translateX(${-4 * S.suitor.w}px)` }], { duration: 560, iterations: Infinity, easing: "steps(4)" });
    run.fx(el, [{ transform: "translateX(0)" }, { transform: `translateX(${(P.meet - P.start) * (1 - t)}px)` }], { duration: Math.max(1, D.ms * (1 - t)), fill: "forwards" });
    return;
  }
  if (D.stage !== "wait") html += frameHtml(S.suitor, D.stage === "give" ? 4 : 5, P.meet, 0, { cls: "suitor" });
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
  LOOKS.dress(run, el, look, {}); // sweat in a heatwave
}
// The lad's pass in the lead-up: he picks every open snowdrop he walks over.
function ladPass(run, ctx, side) {
  const S = sprites(), look = LOOKS.of(ctx), fl = run.dg.flowers, posies = [];
  // He starts on a card whose open snowdrop his first walk passes, and comes
  // from the other side when only that way has one.
  const passes = (d) => (c) => !!fl && !fl.dead && fl.data.spots.some((s) => s.el === c.el && pickable(s.frame) && s.cx != null && Math.abs(s.cx - (d > 0 ? c.l : c.r)) <= walkReach() + 8);
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= S.lad.h - 2);
  if (!cards.some(passes(side)) && cards.some(passes(-side))) side = -side;
  const p = cardPass(run, {
    sprite: S.lad, name: "lad", side, look, start: passes(side),
    dress: (el) => {
      dressUp(run, el, look, S.lad, LAD_UMBRELLA, S.ladSnow, 100);
      for (const k of [S.posy1, S.posy2, S.posy3]) { const img = run.wear(el, k, LAD_POSY[0], LAD_POSY[1], "posy"); img.style.opacity = "0"; posies.push(img); }
    },
  });
  const el = actorNamed(run, "lad");
  let picked = Math.min(2, run.dg.posy || 0);
  const show = () => posies.forEach((img, i) => { img.style.opacity = i === Math.min(2, picked - 1) ? "1" : "0"; });
  show();
  const puffs = ctx.band === "freezing" ? breather(run, LAD_MOUTH) : () => {};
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
  const el = actorNamed(run, "couple");
  if (el && ctx.band === "freezing") follow(run, el, breather(run, COUPLE_MOUTHS));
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
    const fl = flowersFor(run, p.flowers, [], true);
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
    // The meeting first: the snowdrops keep off the card she waits on.
    const m = st.met ? null : meetingFor(run, nest ? [nest.data.el] : []);
    flowersFor(run, p.flowers, [nest, m].filter(Boolean).map((d) => d.data.el));
    if (w.flock && (st.seq === 1 || st.seq % 2 === 0)) extras.push(run.sleep(st.seq === 1 ? 3000 : 6000).then((ok) => ok && flock(run, side)));
    if (!st.met) {
      st.met = true;
      if (m && !(await meeting(run, m))) return;
      if (!m && (await run.settle(1500))) await couplePass(run, ctx, side);
      if (!(await run.sleep(600)) || !(await tend(run, nest, w, -side, "twig"))) return;
    } else {
      if (!(await tend(run, nest, w, side, "twig"))) return;
      if (nest && nest.data.stage >= NEST_DONE) settleMate(run, nest);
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
  id: "dragobete-ro",
  name: "Dragobete",
  since: "0.1.0",
  version: 2,
  cultures: ["romania"],
  date: DATE.fixed(2, 24),
  region: "nationwide",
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
    SIT, SING, FLAP, FLUFF, SLEEP, NEST_DONE, PICKED, pickable, weatherOf, flowerPlan, nestBase, leadGap, plan, sprites,
  },
});
} // end of the show's own code
}

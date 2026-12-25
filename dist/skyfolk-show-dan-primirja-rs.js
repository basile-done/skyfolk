// Skyfolk 0.3.3, show file "dan-primirja-rs": built from src/seasons/dan-primirja-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "dan-primirja-rs";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, PAL, blank, blankCost, boxesOf, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, edgeLeg, evening, fadeIn, fadeOut, firstBox, frameEl, frameHtml, grid, hl, lazyArt, line, mirror, onLeg, out, ownCard, pickCard, px, shown, smallHours, snowTop, stamp } = K;
{ // the show's own code
// dan-primirja-rs: Dan primirja (Serbia, 11 November): Natalie's ramonda lies dried on a rock ledge the day before, while a person at the door of a house pins on the flower badge; on the day water brings it back to green, by the real weather, and by the evening it stands in flower as the emblem
//
// A quiet show by decision (its research entry, "sensitivity"): the plant is
// the character, everything is slow, and the badge is a small plain purple
// flower, in the hand until it is pinned and on the coat from then on.
//
// How far the plant has come is a pure table of phase and weather
// (plan(ctx)): 0 dried, 1 stirring, 2 half open, 3 green, 4 green with the
// emblem's flower. Rain revives it early, fog, dew and a passing cloud
// through the day, snow and frost hold it until they melt, dry sun and wind
// hold it until the afternoon's cloud; it is green in every afternoon, so
// also where the sun does not set. The card keeps for the date how far it
// was seen (it never dries again), that the badge was pinned on and that the
// person has passed: each is seen once a date, at the door by day or on the
// walk at dusk, and in the evening only when the date has not seen it yet.
//
// The plant and the doorway are decorations on the cards. Without a card
// for them they stand at the bottom of the screen instead (stand()), and
// everything below plays there in the same way.

// ---- palette: PAL plus the show's own colours
const DP_PAL = {
  ...PAL,
  G: "#2f6a3c", H: "#5a9a58", D: "#1b442a", // leaf, midrib, the shaded edge
  O: "#76783a", Q: "#a3a052", N: "#4b4a22", // a leaf half revived
  B: "#85603f", T: "#ae875b", M: "#4f3622", // dried: brown, its ridge, its fold
  R: "#8f8b84", S: "#bcb7ac", K: "#5c5852", // rock, its lit top, its clefts
  p: "#8a55c8", P: "#c09ae8", // the flower
  C: "#9aa3ad", c: "#c4cbd3", // cloud and mist
  J: "#3f7078", j: "#2b525a", f: "#ead9b0", F: "#cdb582", h: "#6a4128", t: "#3a3440", // coat, its shade, scarf, its fold, hair, stockings
  W: "#e6d8bb", w: "#cbb891", E: "#c06a45", e: "#93492f", // the house: plaster, its shade, roof tiles
  L: "#7a5232", l: "#a87a4c", I: "#f1d596", i: "#d9ad6b", A: "#557f63", q: "#3f624b", m: "#8b6a4a", // door frame, the lit hall and its panelling, the door, the mat
};

// ---- the plant on its ledge, 40 × 19 (84 × 42 px with its outline)
const PW = 40, PH = 19, ROCK_Y = 9;
// A ledge of natural rock: a broken shelf that climbs at one end and falls
// away at the other, split by clefts, the plant growing from the widest.
const ROCK = stamp(blank(PW, PH), [
  "..SSSSS.................................",
  ".SRRRRRSS...............................",
  ".RRRRKRRRS..............................",
  "SRRRKKRRRRSSSS..SSSSSSSSSSS.............",
  "RRRRKRRRRRRRRRKKRRRRRRRRRRRSSS..........",
  "KKRRRRRRRSSSSRRKKRRRRRRRRRRRRRSS........",
  "RRKKKRRRSRRRRKKRRRSSSSSRRRRKKRRRSSSS....",
  "SRRRRKKKRRRRRRRRRSRRRRRRKKKRRRRRRRRRSSS.",
  "RRRRRRRRRRRKKKKRRRRRRKKKRRRRSSSRRRRRRRRS",
  "KKRRRRRKKKKRRRRKKKKKRRRRRRRKKRRRRRKKRRRR",
], 0, ROCK_Y);
// The rosette seen a little from above, the same leaves round one
// heart at every stage: dried, short and shrivelled round the closed heart;
// stirring, their ends lifting; half open; green, broad and flat out over the rock. A leaf
// is drawn once a stage, its tip to the left: `side`, `back`, `mid`,
// `front`, `fore`, and dried also the `heart` (a body, b midrib, c rim).
const LEAF = [
  {
    side: ["baa.....", "aabaa...", "cabbbaaa", ".caabbbb", "..ccccc."],
    back: ["ba....", "aabaa.", "cabba.", ".cabba", "..caab"],
    front: [".....aab", "..aaabba", "aabbbaac", "baaaac..", ".ccc...."],
    mid: [".ab..", "aabc.", "abbac", ".abac", ".aba."],
    fore: [".abc.", ".abac", "aabac", "abac.", ".aa.."],
    heart: [".ccc.", "cabac", "cbabc", ".cac."],
  }, {
    side: ["aa........", "aba.......", ".abbaaaaa.", "..aabbbbba", "...ccccccc"],
    back: ["aa....", "aba...", ".aba..", ".cabba", "..caba"],
    front: [".....aabb", "..aabbaa.", "aabbaacc.", "aaacc....", ".c......."],
    mid: [".aa..", ".aba.", ".aba.", "..ba.", "..ba."],
    fore: ["aba.", "aba.", "abaa", ".aa."],
  }, {
    side: [".aaa.........", "aabbaaaaa....", ".aaabbbbbaaa.", "..caaaaabbbba", "....ccccccccc"],
    back: [".aaa...", "aabaa..", "aabbaa.", ".caabba", "..ccaba"],
    front: [".......aaabb", "...aaabbbaac", ".aabbbaaacc.", ".aaaaacc....", "..ccc......."],
    mid: [".aaa.", "aabaa", "aabaa", ".aba.", ".cbc."],
    fore: ["aabaa", "aabaa", "aabaa", ".aaa."],
  }, {
    side: ["..aaaaaaa......", ".abbbaaaaaaaa..", "aaaabbbbbaaaaa.", ".aaaaaaabbbbbba", "..ccaaaaaaaaaac", ".....cccccccc.."],
    back: ["..aaaa...", ".aabbaaa.", ".aaabbaaa", "..caabbaa", "....caabb"],
    front: [".......aaaabb", "....aaaabbbaa", "..aaabbbaaaac", ".aabbaaaaacc.", ".aaaaaacc....", "..cccc......."],
    mid: ["..aaa..", ".aabaa.", "aaabaaa", ".aabaa.", "..cbc..", "..cbc.."],
    fore: ["aabaac", "aabbaa", ".aabaa", ".aaba.", "..aa.."],
  },
];
// The leaves of a stage, the hindmost first: [leaf, mirrored, x, y, colours].
const DRY = "BTM", HALF = "OQN", FRESH = "GHD";
const LAID = [
  [["mid", 0, 17, 8, DRY], ["back", 0, 11, 8, DRY], ["back", 1, 22, 7, DRY], ["side", 0, 8, 10, DRY], ["side", 1, 24, 11, DRY], ["front", 1, 21, 14, DRY], ["front", 0, 10, 13, DRY], ["fore", 0, 17, 14, DRY], ["heart", 0, 17, 11, DRY]],
  [["mid", 0, 17, 8, HALF], ["back", 0, 10, 6, HALF], ["back", 1, 23, 6, DRY], ["side", 0, 6, 8, HALF], ["side", 1, 23, 9, HALF], ["front", 1, 21, 12, HALF], ["front", 0, 9, 12, DRY], ["fore", 0, 18, 13, HALF]],
  [["mid", 0, 17, 8, FRESH], ["back", 0, 10, 6, FRESH], ["back", 1, 22, 7, HALF], ["side", 0, 4, 8, HALF], ["side", 1, 22, 9, FRESH], ["front", 1, 21, 12, FRESH], ["front", 0, 7, 12, FRESH], ["fore", 0, 17, 13, HALF]],
  [["mid", 0, 16, 7, FRESH], ["back", 0, 9, 6, FRESH], ["back", 1, 22, 7, FRESH], ["side", 0, 2, 8, FRESH], ["side", 1, 22, 9, FRESH], ["front", 1, 22, 12, FRESH], ["front", 0, 6, 12, FRESH], ["fore", 0, 16, 13, FRESH]],
];
function rosette(list, stage) {
  const g = grid(PW, PH), clear = (x, y) => !g[y] || (g[y][x] || ".") === ".";
  for (const [name, turned, x0, y0, ink] of list) {
    const rows = turned ? mirror(LEAF[stage][name]) : LEAF[stage][name], on = (x, y) => (rows[y] || "")[x] > ".";
    // a shaded rim where it lies over another leaf keeps the two apart
    for (let y = -1; y <= rows.length; y++) for (let x = -1; x <= rows[0].length; x++) {
      if (!on(x, y) && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1)) && !clear(x + x0, y + y0)) px(g, x + x0, y + y0, ink[2]);
    }
    rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x + x0, y + y0, ink["abc".indexOf(ch)]); }));
  }
  return out(g);
}
// The emblem's flowers: flat, open to the sky, close over the leaves.
const BLOOM = [".pp.pp.", "pPPpPPp", ".ppyyp.", "pPPpPPp", ".pp.pp."];
const SMALL = [".p.p.", "pPpPp", ".pyp.", "pP.Pp"];
function flowered(base) {
  const g = base.map((r) => [...r]);
  line(g, 18, 12, 15, 6, "H");
  line(g, 20, 12, 25, 7, "H");
  line(g, 19, 13, 20, 9, "H");
  return stamp(stamp(stamp(out(g), SMALL, 23, 4), BLOOM, 11, 2), SMALL, 18, 6);
}
const OPEN = LAID.map(rosette);
const PLANT = [...OPEN, flowered(OPEN[3])];

// Overlays on the outlined grid (one pixel more each side): snow and frost
// on the dried plant and its rock, the snow left on the rock once the
// leaves come through it, and the beads of water on the leaves.
const DRIED = stamp(ROCK, PLANT[0]);
const SNOW_ROCK = snowTop([ROCK], { maxRow: PH - 1 })[0];
const SNOW = PLANT.map((rows, f) => (f ? SNOW_ROCK.map((r, y) => [...r].map((ch, x) => ((rows[y - 1] || "")[x - 1] || ".") === "." ? ch : ".").join("")) : snowTop([DRIED], { maxRow: PH - 1, thick: 2 })[0]));
const FROST = stamp(blank(PW + 2, PH + 2), DRIED.map((r, y) => [...r].map((ch, x) => (ch === "." || (y && DRIED[y - 1][x] !== ".") ? "." : x % 3 ? "n" : "g")).join("")), 1, 1);
const BEADS = PLANT.map((rows) => {
  const g = grid(PW + 2, PH + 2), at = [];
  rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== "." && "GHBTOQ".includes(ch) && !at.some(([a, b]) => Math.hypot(a - x, (b - y) * 2) < 6) && (x * 7 + y * 3) % 5 === 0) at.push([x, y]); }));
  for (const [x, y] of at.slice(0, 9)) { px(g, x + 1, y + 1, "g"); px(g, x + 1, y, "n"); }
  return out(g);
});
const CLOUD = [
  "......cccc........",
  "...cccccccc.ccc...",
  ".cccccccccccccccc.",
  "CccccccccccccccccC",
  ".CCCCCCCCCCCCCCCC.",
];
const SHADOW = ["....kkkkkkkkkkkkkk....", ".kkkkkkkkkkkkkkkkkkkk.", "kkkkkkkkkkkkkkkkkkkkkk", ".kkkkkkkkkkkkkkkkkkkk.", "...kkkkkkkkkkkkkkkk..."];
const WISP = ["....cccccccc..........", ".ccccccccccccccc......", "...CCccccccccccccccc..", ".......CCCCccccccccccc", "............CCCC......"];
const DROP = ["g.", "v.", "v."];

// ---- the person, 14 × 23, in an autumn coat and a scarf, turned a little
// to the right. The badge (p round a pale P) is in the hand or on the lapel.
// Frames: F below.
const HEAD = [
  "....hhhhhh....",
  "...hhhhhhhh...",
  "...hhhssssh...",
  "...hhsssssh...",
  "...hhsksksh...",
  "...hhsssssh...",
  "...hhhsssh....",
];
// turned to what stands beside the way
const TURNED = [
  "....hhhhhh....",
  "...hhhhhhhh...",
  "...hhhhhss....",
  "...hhhhsks....",
  "...hhhhssss...",
  "...hhhhsss....",
  "...hhhhss.....",
];
const TORSO = [
  "...ffffffF....",
  "..JJJFffJJJ...",
  "..JjJJfJJJjJ..",
  "..JjJJjJJJjJ..",
  "..JjJJjJJJjJ..",
  "..JjJJjJJJjJ..",
  "..JjJJjJJJjJ..",
  "..sjJJjJJJjs..",
  "...JJJjJJJJ...",
  "...JJJjJJJJ...",
  "..JJJJjJJJJJ..",
  "..jjjjjjjjjj..",
];
const LEGS = {
  stand: ["....tt.tt.....", "....tt.tt.....", "....tt.tt.....", "....LLLLLL...."],
  a: ["....tt.tt.....", "...tt...tt....", "...tt...tt....", "...LLL..LLL..."],
  b: [".....ttt......", ".....ttt......", ".....ttt......", ".....LLLL....."],
};
const BADGE = [".p.", "pPp", ".p."];
// the hand with the badge: held low, raised, then at the lapel
const HANDS = {
  low: { badge: [8, 11], skin: [[7, 14], [8, 14], [9, 14], [10, 14]] },
  up: { badge: [9, 8], skin: [[9, 11], [10, 11], [10, 12]] },
  pin: { badge: [8, 9], skin: [[10, 12], [9, 12], [11, 11]] },
};
function figure(legs, o = {}) {
  const hand = HANDS[o.hand], [bx, by] = hand ? hand.badge : HANDS.pin.badge;
  const g = [...(o.head || HEAD), ...TORSO, ...LEGS[legs]].map((r) => [...r]);
  if (hand) for (const [x, y] of hand.skin) px(g, x, y, "s");
  return stamp(out(g), BADGE, bx, by);
}
const F = { stand: 4, look: 5, hold: 6, raise: 7, pin: 8 };
const PERSON = [
  figure("a"), figure("stand"), figure("b"), figure("stand"),
  figure("stand"), figure("stand", { head: TURNED }),
  figure("stand", { hand: "low" }), figure("stand", { hand: "up" }), figure("stand", { hand: "pin" }),
];
const PERSON_SNOW = snowTop(PERSON, { rel: true });

// ---- the front door of a house, 34 × 30: a tiled eave, a plastered wall,
// a wooden frame, the door open into the lit hall, a mat on the step
const HOUSE = (() => {
  const g = grid(34, 30), rows = (y0, y1, x0, x1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };
  rows(3, 28, 1, 32, "W");
  for (let x = 0; x < 34; x++) { px(g, x, 0, x % 4 === 3 ? "e" : "E"); px(g, x, 1, x % 4 === 1 ? "e" : "E"); px(g, x, 2, "e"); }
  hl(g, 1, 32, 3, "w");
  rows(26, 28, 1, 32, "w");
  for (const [x, y] of [[2, 9], [3, 9], [30, 13], [31, 13], [3, 19], [2, 20], [30, 22]]) px(g, x, y, "w");
  rows(5, 28, 6, 27, "L");
  hl(g, 5, 28, 5, "L"); hl(g, 5, 28, 6, "L"); hl(g, 6, 27, 5, "l");
  rows(7, 28, 8, 25, "I");
  rows(19, 27, 8, 25, "i");
  hl(g, 8, 25, 19, "l"); hl(g, 8, 25, 28, "m");
  hl(g, 21, 24, 10, "L"); // a rail of pegs in the hall, a scarf on it
  rows(11, 15, 23, 24, "E");
  rows(7, 27, 8, 10, "A");
  for (let y = 7; y <= 27; y++) px(g, 10, y, "q");
  hl(g, 8, 9, 12, "q"); hl(g, 8, 9, 19, "q");
  px(g, 9, 17, "y");
  hl(g, 4, 29, 29, "R"); hl(g, 10, 23, 29, "m");
  return out(g);
})();
const HOUSE_SNOW = snowTop([HOUSE], { maxRow: 1, thick: 2 });

const ART = {
  rock: { frames: [ROCK], pal: DP_PAL },
  plant: { frames: PLANT, pal: DP_PAL },
  snow: { frames: SNOW, ring: false },
  frost: { frames: [FROST], ring: false },
  beads: { frames: BEADS, ring: false },
  cloud: { frames: [CLOUD], pal: DP_PAL, ring: false },
  shadow: { frames: [SHADOW], pal: DP_PAL, ring: false },
  wisp: { frames: [WISP], pal: DP_PAL, ring: false },
  drop: { frames: [DROP], ring: false },
  person: { frames: PERSON, pal: DP_PAL },
  personSnow: { frames: PERSON_SNOW, ring: false },
  house: { frames: [HOUSE], pal: DP_PAL },
  houseSnow: { frames: HOUSE_SNOW, ring: false },
};
const sprites = lazyArt(ART);

// ---- the plan of one sequence (pure)
// How far the plant has come: [small hours, dawn, morning, afternoon, dusk, evening]
const COURSE = {
  wet: [1, 2, 3, 4, 4, 4],
  fog: [0, 1, 2, 4, 4, 4],
  grey: [0, 1, 2, 4, 4, 4],
  frozen: [0, 0, 1, 3, 4, 4],
  dry: [0, 0, 0, 3, 4, 4],
};
function skyClass(ctx) {
  const f = ctx.family;
  if (f === "rain" || f === "storm") return "wet"; // the card's sky rains in every storm
  if (f === "snow" || ctx.band === "freezing") return "frozen";
  if (f === "fog") return "fog";
  if (f === "clear" || ctx.condition === "windy" || ctx.condition === "windy-variant") return "dry";
  return "grey";
}
// The water that reaches it at a time: rain, mist, melt, a cloud, dew, or none
function waterOf(sky, col) {
  if (sky === "wet") return "rain";
  if (sky === "fog") return "mist";
  if (sky === "frozen") return col >= 2 ? "melt" : "none";
  if (col === 3 || (col === 2 && sky === "grey")) return "cloud";
  if (col === 1 || col >= 4) return "dew";
  return "none";
}
const SCENE = ["before", "dew", "water", "water", "green", "night"];
// seen: the date's marks. The door and the walk come in the evening only for
// a date that has not seen the badge pinned on, or the person pass.
function plan(ctx, seen) {
  const c = ctx || {}, had = seen || {}, col = cell(c), sky = skyClass(c);
  const lead = c.part === "lead", dark = c.phase === "night";
  const pin = lead && !smallHours(c) && !(dark && had.pinned);
  const water = lead ? "none" : waterOf(sky, col);
  return {
    scene: lead ? (pin ? "pin" : "ledge") : SCENE[col],
    stage: lead ? 0 : COURSE[sky][col],
    water,
    falling: lead ? null : sky === "wet" ? "rain" : c.family === "fog" ? "mist" : null, // seen all the while
    beads: ["rain", "mist", "dew"].includes(water), // water stays on the leaves
    cover: c.family === "snow" ? "snow" : sky === "frozen" ? "frost" : null,
    pin,
    pass: !lead && evening(c) && !had.passed,
  };
}

// ---- where things stand: a decoration on a card or, without a card for
// it, the same thing at the bottom of the screen (vw: its middle), drawn by
// the same draw and used the same way (d.data, d.boxes)
function stand(run, spec, vw) {
  const el = document.createElement("div"), { w, h } = spec, foot = KEEP.floor < Infinity ? `${KEEP.floor}px` : "100vh";
  el.dataset.sfFixed = "";
  el.dataset.stand = spec.id;
  el.style.cssText = `position:absolute;left:calc(${vw}vw - ${w / 2}px);top:calc(${foot} - ${h}px);width:${w}px;height:${h}px`;
  run.stage.appendChild(el);
  const box = { el, card: null, w, h, data: spec.data };
  spec.draw(box);
  fadeIn(box, 1200);
  run.atEnd(() => (el.isConnected ? fadeOut(el, 900) : null));
  return { data: spec.data, boxes: new Map([[null, box]]), dead: false, stand: el };
}
function place(run, spec, card, vw) {
  if (card) {
    const d = run.decorate({ inset: 8, sink: 2, zone: "centre-top", grow: (b) => fadeIn(b, 1200), leave: (g) => fadeOut(g, 900), ...spec,
      pick: (cs) => { const on = cs.filter((k) => k.el === card.el); return on.length ? on : cs.filter((k) => k.width >= spec.w + 16).slice(0, 1); } });
    if (!d.dead && (d.boxes.size || DECOR.state !== "shown")) return d;
    DECOR.remove(d, false);
  }
  return stand(run, spec, vw);
}
// It goes, fading.
function fadeAway(d) {
  if (!d.stand) return DECOR.retire(d);
  return fadeOut(d.stand, 900).then(() => { d.dead = true; d.stand.remove(); }, () => {});
}

// ---- the plant
const PL_W = (PW + 2) * 2, PL_H = (PH + 2) * 2;
const CLOUD_UP = 22; // how far the cloud and the rain reach above its box
// where a drop lands: the top of the plant and its rock in each column, px
const TOPS = PLANT.map((rows) => { const all = stamp(ROCK, rows); return [...all[0]].map((_, x) => (all.findIndex((r) => r[x] !== ".") + 1) * 2); });
function plantHtml({ f, cover, beads }) {
  const S = sprites(), at = (sp, k, name) => frameHtml(sp, k, 0, 0, { attrs: `data-${name}` });
  return `<div data-pic style="position:absolute;left:0;top:0">${at(S.plant, f, "plant")}${cover === "snow" ? at(S.snow, f, "snow") : cover === "frost" && !f ? at(S.frost, 0, "frost") : ""}${beads ? at(S.beads, f, "beads") : ""}</div>`;
}
function drawPlant(box) {
  box.el.innerHTML = frameHtml(sprites().rock, 0) + plantHtml(box.data);
  box.el.dataset.frame = box.data.f;
}
function ledge(run, st, data) {
  if (st.plant && !st.plant.dead) return st.plant;
  const cards = DECOR.forDecor(run.owner), room = PL_H + CLOUD_UP - 2;
  const card = pickCard(cards, 200, { own: ownCard(run), room }) || pickCard(cards, PL_W + 16, { room });
  return (st.plant = place(run, { id: "ramonda", at: 0.62, w: PL_W, h: PL_H, reach: { t: CLOUD_UP, l: 0, r: 0 }, data, draw: drawPlant }, card, 34));
}
// The plant to another look (its stage f, cover, beads), slowly: the new
// picture comes up over the old one in the live box, so that what moves in
// the box (rain, the cloud, mist) goes on. → false once the window ended
function turnTo(run, d, to, ms = 2000) {
  Object.assign(d.data, to);
  for (const b of boxesOf(d)) {
    const old = [...b.el.querySelectorAll("[data-pic]")], last = old[old.length - 1];
    if (!last) continue;
    last.insertAdjacentHTML("afterend", plantHtml(d.data));
    b.el.dataset.frame = d.data.f;
    run.fx(last.nextElementSibling, [{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: "ease-in-out" });
    for (const e of old) run.fx(e, [{ opacity: 1 }, { opacity: 0 }], { duration: ms * 0.4, delay: ms, fill: "both" }).finished.then(() => e.remove(), () => e.remove());
  }
  return run.sleep(ms * 1.4);
}

// ---- water, in the plant's box
// el moves by [x0, y0] → [x1, y1] px, shown at op between its two ends, then goes
function drift(run, b, el, from, to, ms, op, ends = 0.18, easing = "linear") {
  const at = ([x, y], k) => ({ transform: `translate(${x}px,${y}px)`, opacity: k });
  const mid = (u) => [from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u];
  b.el.appendChild(el);
  run.fx(el, [at(from, 0), { ...at(mid(ends), op), offset: ends }, { ...at(mid(1 - ends), op), offset: 1 - ends }, at(to, 0)], { duration: ms, easing, fill: "both" })
    .finished.then(() => el.remove(), () => el.remove());
}
// one drop falling at x (px in the box) from y to the leaf or rock under it
function raindrop(run, d, x, y = -CLOUD_UP) {
  const S = sprites();
  for (const b of boxesOf(d)) drift(run, b, frameEl(S.drop, 0, x, y, { attrs: "data-drop" }), [0, 0], [0, TOPS[d.data.f][Math.min(PW - 1, Math.max(0, Math.round(x / 2) - 1))] - y - 2], 800, 1, 0.12, "ease-in");
}
// a cloud passes over the plant, with its shadow and a few drops
const CLOUD_MS = 14000;
async function cloud(run, d) {
  const S = sprites(), x0 = -2, x1 = PL_W - S.cloud.w + 2;
  for (const b of boxesOf(d)) {
    drift(run, b, frameEl(S.shadow, 0, -4, PL_H - 24, { attrs: "data-shade" }), [x0, 0], [x1, 0], CLOUD_MS, 0.42);
    drift(run, b, frameEl(S.cloud, 0, 0, -CLOUD_UP, { attrs: "data-cloud" }), [x0, 0], [x1, 0], CLOUD_MS, 1);
  }
  const t0 = performance.now();
  if (!(await run.sleep(CLOUD_MS * 0.16))) return;
  for (let i = 0, u; (u = (performance.now() - t0) / CLOUD_MS) < 0.78; i++) {
    raindrop(run, d, x0 + (x1 - x0) * u + 5 + ((i * 11) % 24), S.cloud.h - CLOUD_UP - 2);
    if (!(await run.sleep(380))) return;
  }
}
// drops running off the melting snow, down the rock
async function melt(run, d) {
  const S = sprites();
  for (let i = 0; i < 14; i++) {
    for (const b of boxesOf(d)) { const x = 8 + ((i * 31) % (PL_W - 18)); drift(run, b, frameEl(S.drop, 0, x, 24, { attrs: "data-drop" }), [0, 0], [0, PL_H - 32], 1100, 1, 0.12, "ease-in"); }
    if (!(await run.sleep(520))) return;
  }
}
// The rain or the mist for as long as the window lasts and the weather
// (st.falling, set by each sequence) holds.
async function falling(run, st) {
  const S = sprites();
  for (let i = 0; ; i++) {
    const kind = DECOR.state === "faded" && !st.plant.stand ? null : st.falling;
    if (kind === "rain") raindrop(run, st.plant, 4 + ((i * 37) % (PL_W - 12)));
    if (kind === "mist") for (const b of boxesOf(st.plant)) drift(run, b, frameEl(S.wisp, 0, 14, 2 + ((i * 11) % 22), { attrs: "data-mist" }), [i % 2 ? 26 : -26, 0], [i % 2 ? -26 : 26, 0], 6500, 0.9, 0.3);
    if (!(await run.sleep(kind === "rain" ? 170 : kind === "mist" ? 2300 : 600))) return;
  }
}
// The plant comes on, one stage at a time, to goal, once the water is on
// it. A stage is noted for the date as its change begins.
const WAIT = { rain: 1500, mist: 2600, cloud: 3200, melt: 1200, dew: 0, none: 0 };
async function revive(run, d, D, goal, kind) {
  if (kind === "cloud") cloud(run, d);
  if (kind === "melt") melt(run, d);
  if (!(await run.sleep(WAIT[kind])) || !(await turnTo(run, d, { beads: kind !== "none" }, 1400))) return false;
  while (!d.dead && d.data.f < goal) {
    diaryMark(D, "stage", d.data.f + 1);
    if (!(await turnTo(run, d, { f: d.data.f + 1 })) || !(await run.sleep(400))) return false;
  }
  return !d.dead;
}

// ---- the lead day: the badge pinned on at the front door
const DOOR_W = 72, DOOR_H = 64;
function drawDoor(box) {
  const S = sprites();
  box.el.innerHTML = frameHtml(S.house, 0) + (box.data.snow ? frameHtml(S.houseSnow, 0) : "") + frameHtml(S.person, box.data.f, 20, 10, { attrs: "data-person" });
  box.el.dataset.frame = box.data.f;
}
// The person is part of the doorway's picture, at home and so without
// anything for the weather, on whatever card the doorway stands. The badge
// is pinned on once a date; later that day the person stands there with it on.
async function pin(run, st, D, ctx) {
  const cards = DECOR.forDecor(run.owner), b = firstBox(st.plant), avoid = b && b.card ? [b.card.el] : [], room = DOOR_H - 2;
  // of the cards it fits on, those where it covers the least of what is drawn above them
  const spot = { w: DOOR_W, up: room }, fit = cards.filter((k) => k.width >= DOOR_W + 16 && k.room >= room && k.top < innerHeight * 0.75 && !avoid.includes(k.el));
  const least = Math.min(...fit.map((k) => blankCost(k, spot))), quiet = fit.filter((k) => blankCost(k, spot) <= least + 1);
  const card = pickCard(quiet.length ? quiet : cards, DOOR_W + 16, { own: ownCard(run), avoid, room, spot }) || pickCard(cards, PL_W + DOOR_W + 40, { room });
  const d = place(run, { id: "doorway", at: 0.3, w: DOOR_W, h: DOOR_H, data: { f: D.st.pinned ? F.stand : F.hold, snow: ctx.family === "snow" }, draw: drawDoor }, card, 72);
  const pose = (f) => { d.data.f = f; for (const x of boxesOf(d)) drawDoor(x); };
  if (!D.st.pinned && !(await run.beats(3200, () => pose(F.raise), 1500, () => { pose(F.pin); diaryMark(D, "pinned"); }, 2400, () => pose(F.stand)))) return;
  st.pinned = true;
  if (await run.sleep(15000)) await fadeAway(d);
}

// ---- dusk or evening: the person with the badge walks by once, pauses
// beside the plant, glances at it and goes on behind it (a copy of the
// plant stands in front meanwhile, so nobody treads on it); where no card can be walked on,
// along the bottom of the screen
async function pass(run, st, D, look) {
  const S = sprites(), b = firstBox(st.plant), c = b && b.card && DECOR.forPass(run.owner).find((k) => k.el === b.card.el);
  if (!b) return;
  const r = b.card ? b : b.el.getBoundingClientRect(), mid = r.x + PL_W / 2, l = c ? c.l : 0, right = c ? c.r : innerWidth;
  const side = mid - l > right - mid ? 1 : -1; // from where there is more way
  const beside = c || !b.card, front = document.createElement("div");
  front.dataset[c ? "sfTied" : "sfFixed"] = "";
  front.dataset.front = "";
  front.style.cssText = `position:absolute;left:${r.x}px;top:${r.y}px;width:${PL_W}px;height:${PL_H}px`;
  front.innerHTML = frameHtml(S.rock, 0) + plantHtml(st.plant.data);
  const L = c ? cardLeg(c, side, 14) : edgeLeg(side, -14), by = PL_W / 2 + 14;
  const [x0, at, x1] = [-by - 130, -by, by + 80].map((dx) => onLeg(L, mid + side * dx));
  await castPass(run, { side, legs: c ? [L] : null, speed: 36, cycle: 720, stand: F.stand, halt: () => front.remove() }, async (C) => {
    const a = C.actor(S.person, "person", { dress: (el) => LOOKS.dress(run, el, look, { umbrella: [10, -10], strips: { snow: S.personSnow }, mouth: [8, 14] }) });
    const fade = (o) => C.move(a.el, [{ opacity: 1 - o }, { opacity: o }], 1200);
    if (beside) run.stage.appendChild(front);
    a.el.style.opacity = "0";
    C.place(a, x0, L.y, side);
    fade(1);
    if (!(await C.walk(a, L, at))) return;
    diaryMark(D, "passed");
    for (const [f, ms] of [[F.stand, 400], [beside ? F.look : F.stand, 1300], [F.stand, 500]]) {
      C.pose(a, f, side);
      if (!(await C.wait(ms))) return;
    }
    if (!(await C.walk(a, L, x1 - side * 43))) return;
    await Promise.all([C.walk(a, L, x1), fade(0)]);
  });
  front.remove();
}

// ---- one sequence
async function play(run, ctx) {
  const st = run.dp || (run.dp = {}), D = diaryOf(run, "dpSeen"), P = plan(ctx, D.st), lead = ctx.part === "lead";
  if (!(await run.settle(1500))) return;
  // the first look at the day finds it dried, whatever the hour; from then on where the date left it
  const from = lead ? 0 : D.st.stage || 0, goal = lead ? 0 : Math.max(P.stage, from);
  st.falling = P.falling;
  const d = ledge(run, st, { f: from, cover: P.cover, beads: from > 0 && P.beads });
  if (!st.sky) { st.sky = true; falling(run, st); }
  if (d.data.cover !== P.cover && !(await turnTo(run, d, { cover: P.cover }))) return;
  if (P.pin && !st.pinned) {
    if (!(await run.sleep(1500))) return;
    await pin(run, st, D, ctx);
  }
  if (lead) { await run.sleep(7000); return; }
  diaryMark(D, "stage", from);
  if (!(await run.sleep(2200))) return;
  if (d.data.f < goal) {
    if (!(await revive(run, d, D, goal, P.water))) return;
  } else {
    // it stands as it came; a cloud still passes now and then
    const over = P.water === "cloud" && !st.cloud;
    if (over) cloud(run, d);
    if (d.data.beads !== (P.beads || over) && !(await turnTo(run, d, { beads: P.beads || over }))) return;
  }
  st.cloud = true;
  if (P.pass) await pass(run, st, D, LOOKS.of(ctx));
  await run.sleep(9000);
}

defineSeason({
  id: "dan-primirja-rs",
  name: "Dan primirja",
  since: "0.3.4",
  aka: ["Дан примирја", "Dan primirja u Prvom svetskom ratu"],
  cultures: ["serbia"],
  date: DATE.fixed(11, 11),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "rainy", phase: "morning" },
    decor: { name: "the ramonda on its rock", id: "ramonda", min: 1 },
  },
  internals: { ART, PLANT, ROCK, PERSON, HOUSE, COURSE, F, plan, skyClass, waterOf },
});
} // end of the show's own code
}

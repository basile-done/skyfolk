// Skyfolk 0.3.2, show file "schwoermontag-de": built from src/seasons/schwoermontag-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "schwoermontag-de";
export const helpers = ["props","sea"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, blank, blankCost, blankFirst, boxesOf, breath, byTop, castPass, cell, defineSeason, dots, evening, fadeIn, fadeOut, firstBox, fr, frameEl, frameHtml, grid, imgHtml, keepClear, lampsLit, lazyArt, out, pen, platforms, propLive, px, rise, seaOn, setFrame, shadesOn, sharedArt, snowTop, spotNeed, stamp, steadyGlowHtml, tint, windOf } = K;
{ // the show's own code
// schwoermontag-de: Schwörmontag in Ulm (the second-to-last Monday of July): before dawn a raft is lashed together, at dawn it is ready, in the morning a quiet crowd looks up at an empty balcony, in the afternoon (the Nabada) home-made rafts drift along the bottom of the screen with their crews waving and splashing, at dusk they are pulled up wet and in the evening they dry
//
// Regional (Baden-Württemberg, the city of Ulm), one main day, no lead-up or
// afterglow, every phase. The morning is the oath: a plain front with an empty
// balcony and people beside it looking up, quiet. The afternoon is the
// Nabada: barrels, planks, a tub and an inflatable, one raft with a horn.
// The other times are the show's own: getting a raft ready and drying it.
//
// The river is fixed to the screen (data-sf-fixed): it stays at the bottom
// while the page scrolls, never reaches the weather strip, and taps pass
// through it. Where the strip sits too low for it, the water and two rafts
// stand on a card instead. In a storm the river is empty and the rafts lie on
// the bank with their crews beside them. In the heat more people swim, and
// halfway through each sequence every crew jumps in beside its craft.

// ---- art
const SW_PAL = {
  ...PAL,
  F: "#efe3c4", V: "#8a4b34", D: "#6b4a2b", K: "#2e3b4e", I: "#3d3a3a",
  T: "#d9a05b", M: "#c0392b", N: "#8e2a20", O: "#f28c28", Q: "#c96a12", X: "#8e949c",
  q: "#3d78ad", z: "#8cc4ea", h: "#1f3a6e", c: "#e8d9a8",
};
const NIGHT_PAL = { ...SW_PAL, q: "#1d3557", z: "#3c5f86" };
const FOG_PAL = { ...SW_PAL, q: "#8fa6b8", z: "#c3d0da" };

// An adult, 12 × 16, facing right. H hair, C shirt, J trousers.
const HEAD = ["....HHHH....", "...HHHHHH...", "...HHssss...", "...Hsssks...", "....ssss...."];
const HEAD_UP = ["............", ".....ssks...", "...HHsssss..", "...HHHsss...", "....HHss...."];
const TORSO = ["....CCCC....", "...CCCCCC...", "...CCCCCC...", "...sCCCCs...", "...sCCCCs..."];
const LEGS = {
  stand: ["....JJJJ....", "....JJJJ....", "....J..J....", "....J..J....", "....kk.kk..."],
  a: ["....JJJJ....", "...JJJJJJ...", "...JJ..JJ...", "..JJ....JJ..", "..kk....kkk."],
  b: ["....JJJJ....", "....JJJJ....", ".....JJ.....", ".....JJ.....", ".....kkk...."],
};
const man = (legs, head = HEAD, torso = TORSO) => [...head, ...torso, ...LEGS[legs], "............"].slice(0, 16);
const ARM_UP = [[9, 2, "s"], [9, 3, "s"], [9, 4, "C"], [8, 5, "C"], [8, 8, "."], [8, 9, "."]];
const ARM_OUT = [[9, 6, "C"], [10, 6, "s"], [11, 6, "s"], [8, 8, "."], [8, 9, "."]];
const HOLD = [[9, 6, "C"], [9, 7, "s"], [10, 7, "s"], [8, 8, "."], [8, 9, "."]];
const ADULT = [
  man("a"), man("stand"), man("b"), man("stand"), // 0–3 walk
  man("a"), // 4 jump
  man("stand"), // 5 stand
  man("stand", HEAD_UP), // 6 look up
  dots(man("stand"), ARM_UP), dots(man("stand"), [[10, 2, "s"], [10, 3, "s"], [9, 4, "C"], [8, 5, "C"], [8, 8, "."], [8, 9, "."]]), // 7, 8 wave
  dots(man("stand"), ARM_OUT), // 9 reach
  ["............", "............", "............", ...HEAD, "....CCCC....", "...CCCCCC...", "...sCCCCss..", "....JJJJJJ..", "....JJJJJJ..", ".......JJ...", ".......kkk..", "............"].slice(0, 16), // 10 sit
  dots(man("a"), HOLD), dots(man("b"), HOLD), // 11, 12 carrying
];
const AF = { jump: 4, stand: 5, up: 6, waveA: 7, waveB: 8, reach: 9, sit: 10, carry: 11 };
const dressed = (H, C, J) => tint(ADULT, { H, C, J });
const eyes = (f, i) => (i === AF.up ? null : i === AF.sit ? [6, 6, 9] : [3, 6, 9]);

// A person from the waist up, 12 × 10: 0 upright, 1 waving, 2 splashing, 3 at
// the horn, 4 arm forward on the pole.
const BUST = [...HEAD, ...TORSO];
const CREW = [
  BUST,
  dots(BUST, ARM_UP),
  dots(BUST, [[9, 6, "C"], [10, 7, "C"], [11, 8, "s"], [8, 8, "."], [8, 9, "."], [11, 5, "z"], [10, 4, "z"]]),
  dots(BUST, [[9, 3, "y"], [10, 3, "y"], [11, 2, "y"], [11, 3, "y"], [11, 4, "y"], [9, 4, "s"], [8, 5, "C"], [9, 5, "C"]]),
  dots(BUST, [[9, 6, "C"], [10, 6, "s"], [8, 8, "."], [8, 9, "."]]),
];
const crew = (f, H, C) => tint([CREW[f]], { H, C })[0];

// Hulls, 32 × 10, with foam at the water.
function barrels(n, w, ch, shade) {
  const g = grid(32, 10), [P, H] = pen(g);
  H(1, 30, 0, "T"); H(1, 30, 1, "D");
  const step = Math.floor(30 / n);
  for (let i = 0; i < n; i++) {
    const x = 1 + i * step;
    for (let y = 2; y <= 7; y++) H(x + (y === 2 || y === 7 ? 1 : 0), x + w - 1 - (y === 2 || y === 7 ? 1 : 0), y, y > 5 ? shade : ch);
    P(x + 2, 3, "n"); H(x, x + w - 1, 4, shade);
  }
  for (let x = 1; x < 31; x += 3) P(x, 9, "n");
  return out(g);
}
function dinghy() {
  const g = grid(32, 10), [P, H] = pen(g);
  H(5, 26, 1, "O"); H(2, 29, 2, "O"); H(1, 30, 3, "O"); H(1, 30, 4, "O"); H(1, 30, 5, "Q"); H(3, 28, 6, "Q"); H(6, 25, 7, "Q");
  H(4, 9, 3, "y");
  for (let x = 2; x < 31; x += 3) P(x, 9, "n");
  return out(g);
}
function tubHull() {
  const g = grid(32, 10), [P, H] = pen(g);
  for (let y = 0; y <= 7; y++) H(8 + (y > 4 ? 1 : 0), 23 - (y > 4 ? 1 : 0), y, "T");
  for (let x = 11; x < 23; x += 3) for (let y = 0; y <= 7; y++) P(x, y, "D");
  H(8, 23, 1, "X"); H(9, 22, 6, "X");
  for (let x = 6; x < 27; x += 3) P(x, 9, "n");
  return out(g);
}
const HULLS = { barrel: barrels(4, 7, "M", "N"), dinghy: dinghy(), tub: tubHull(), band: barrels(5, 5, "u", "h") };
// The raft before it is finished: the deck half laid, two barrels in place.
const HALF = HULLS.barrel.map((r, y) => (y < 2 ? r.slice(0, 17).padEnd(32, ".") : r.slice(0, 16).padEnd(32, ".")));

// A craft with its crew, 32 × 22: the hull at the bottom, people behind it.
// who: [[x, hair, shirt]]; pose: the crew's frame.
function craft(kind, pose) {
  let g = blank(32, 22);
  const who = { barrel: [[9, "a", "r", 4]], dinghy: [[3, "b", "v"], [16, "k", "y"]], tub: [[10, "a", "n"]], band: [[2, "k", "e"], [17, "b", "r", 3]] }[kind];
  for (const [x, hair, shirt, own] of who) g = stamp(g, crew(pose === 0 && own != null ? own : pose === 2 && own === 3 ? 3 : pose, hair, shirt), x, kind === "barrel" ? 3 : 5);
  if (kind === "barrel") for (let y = 1; y < 13; y++) g = dots(g, [[20 + (y < 6 ? 0 : 1), y, "D"]]);
  if (kind === "dinghy") g = stamp(g, HULLS.dinghy, 0, 12);
  else g = stamp(g, HULLS[kind], 0, 12);
  return g;
}
const KINDS = ["barrel", "dinghy", "tub", "band"];
const CRAFT_FRAMES = Object.fromEntries(KINDS.map((k) => [k, [0, 1, 2].map((p) => craft(k, p))]));
// A swimmer in a swim ring, 12 × 9: head and an arm over the water.
const SWIMMER = [
  ["....aaaa....", "...aassss...", "...asssks...", "....ssss....", ".s..ssss....", ".rrrnrrrnrr.", "rrnrrrnrrrnr", ".zzzzzzzzzz.", "n..n..n..n.."],
  ["....aaaa....", "...aassss.s.", "...asssks.s.", "....ssss.s..", "....sssss...", ".rrrnrrrnrr.", "rrnrrrnrrrnr", ".zzzzzzzzzz.", ".n..n..n..n."],
];

// Where a craft's crew swims in the heat, px from the left of its 68 px box:
// in front of the empty hull, one ring for each of them.
const CREW_AT = { barrel: [30], dinghy: [6, 36], tub: [22], band: [4, 38] };

// The front, 36 wide: a gable, a door, windows and a balcony with an open
// door and nobody on it: a grey balustrade with dark gaps over the dark door,
// its floor jutting out on two brackets, a storey of wall under it before the
// ground door. tall: the lower floor's windows too.
function front(tall) {
  const h = tall ? 44 : 32, g = grid(36, h), [P, H, V] = pen(g);
  for (let y = 0; y < 9; y++) H(17 - y * 2, 18 + y * 2, y, "V");
  for (let y = 9; y < h; y++) H(2, 33, y, "F");
  H(0, 35, 9, "V");
  const win = (x, y) => { for (let k = 0; k < 6; k++) H(x, x + 3, y + k, "K"); H(x, x + 3, y + 2, "F"); };
  const b = tall ? 24 : 20, top = b - 10; // the balcony's floor, its door's lintel
  for (let y = top + 1; y < b; y++) H(14, 21, y, "K"); // the open door
  V(13, top, b - 1, "D"); V(22, top, b - 1, "D"); H(13, 22, top, "D");
  H(9, 26, b - 5, "D"); // the balustrade's rail
  for (let x = 9; x <= 26; x++) V(x, b - 4, b - 1, (x - 9) % 3 === 2 ? "I" : "X");
  H(7, 28, b, "D"); H(8, 27, b + 1, "I"); // the floor and its shadow
  for (const [x, i] of [[10, 1], [25, -1]]) { V(x, b + 2, b + 3, "D"); P(x + i, b + 2, "D"); } // brackets
  win(4, b - 9); win(28, b - 9);
  if (tall) { win(4, b + 5); win(28, b + 5); }
  const d0 = tall ? h - 11 : b + 4; // the ground door
  for (let y = d0; y < h - 1; y++) H(14 + (y === d0 ? 1 : 0), 21 - (y === d0 ? 1 : 0), y, "D");
  P(19, h - 6, "y");
  H(2, 33, h - 1, "X");
  return out(g);
}

const WATER = [0, 1].map((f) => {
  const g = grid(16, 12), [P, H] = pen(g);
  for (let y = 3; y < 12; y++) H(0, 15, y, "q");
  for (let x = 0; x < 16; x++) { const u = (x + f * 4) % 8; if (u < 4) P(x, 2, "q"); if (u === 1 || u === 2) P(x, 3, "z"); }
  H(9 - f * 3, 12 - f * 3, 7, "z"); H(2 + f * 2, 4 + f * 2, 10, "z");
  return out(g);
});
const water = (pal) => ({ frames: [WATER[0]], pal, ring: false });

const PLANK = Array.from({ length: 7 }, (_, y) => ".".repeat((6 - y) * 2) + "TTTTTT" + ".".repeat(y * 2)).map((r, y) => r.replace(/TT$|TT(?=\.*$)/, y === 6 ? "TT" : "DD"));
const BARREL = [".MMMMMM.", "MMnMMMMM", "NNNNNNNN", "MMMMMMMM", "MMMMMMMM", "NNNNNNNN", ".MMMMMM."];
const PADDLE = [".D.", ".D.", ".D.", ".D.", ".D.", ".D.", ".D.", ".D.", "TTT", "TTT", "TTT", "TTT", ".T."];
const RING = ["...rrrr...", ".rrnnrrrr.", ".rn....nr.", "rr......rr", "rn......nr", "rr......rr", ".rn....nr.", ".rrrnnrrr.", "...rrrr..."];
const TOWEL = ["nnnnnnn", "vvvvvvv", "nnnnnnn", "nnnnnnn", "vvvvvvv", "nnnnnnn", "nnnnnnn", "n.n.n.n"];
const PUMP = ["..kk..", "...X..", "...X..", ".MMMM.", ".MMMM.", "kkkkkk"];
const LAMP = [".kkk.", "k...k", "kyyyk", "kyhyk", "kyyyk", "kkkkk"].map((r) => r.replace(/h/g, "n"));
const DROP = [".z.", "zqz", ".q."];
const NOTE = ["..kk", "..k.", "..k.", "kkk.", "kk.."];

const one = (rows, o = {}) => ({ frames: [rows], pal: SW_PAL, ...o });
const PEOPLE = { manA: dressed("a", "r", "u"), manB: dressed("b", "e", "a"), manC: dressed("k", "v", "b"), manD: dressed("o", "y", "k"), manE: dressed("l", "d", "b") };
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, frames]) => [k, { frames, pal: SW_PAL }])),
  manSnow: { frames: snowTop(ADULT, { rel: true }), ring: false, pal: SW_PAL },
  manShades: { frames: shadesOn(ADULT, eyes), ring: false, pal: SW_PAL },
  ...Object.fromEntries(KINDS.map((k) => [k, { frames: CRAFT_FRAMES[k], pal: SW_PAL }])),
  ...Object.fromEntries(KINDS.map((k) => [`${k}Snow`, { frames: snowTop(CRAFT_FRAMES[k], { rel: true, maxRow: 12 }), ring: false, pal: SW_PAL }])),
  hull: { frames: [HALF, HULLS.barrel], pal: SW_PAL },
  hulls: { frames: KINDS.map((k) => HULLS[k]), pal: SW_PAL },
  swimmer: { frames: SWIMMER, pal: SW_PAL },
  front: one(front(true)), frontLow: one(front(false)),
  water: water(SW_PAL), waterNight: water(NIGHT_PAL), waterFog: water(FOG_PAL),
  plank: one(PLANK), barrelOne: one(BARREL), paddle: one(PADDLE), ring: one(RING),
  towel: one(TOWEL), pump: one(PUMP), lamp: one(LAMP), drop: one(DROP, { ring: false }), note: one(NOTE, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const CARRY = { build: "plank", ready: "barrelOne", square: null, nabada: null, wait: null, ashore: "paddle", dry: "ring" };
// → { scene, moored (the rafts lie on the bank), swim (the heat: the crews
// jump in and more people swim between the craft), drip (rain on the crews on the river), lamp, carry (the walker's load) }
function plan(ctx) {
  const c = cell(ctx), wild = WILD(ctx.family);
  const scene = c === 3 ? (wild ? "wait" : "nabada") : ["build", "ready", "square", "", "ashore", "dry"][c];
  return {
    scene, moored: scene === "wait", swim: scene === "nabada" && ctx.band === "hot",
    drip: ctx.family === "rain" && scene === "nabada",
    lamp: lampsLit(ctx), carry: CARRY[scene],
  };
}
// How many things drift on a river w px wide: craft and swim rings in equal
// slots; hot: a swimmer more between every two.
function fleet(w, hot) {
  const n = Math.max(4, Math.min(14, Math.round(w / 150)));
  const slots = Array.from({ length: n }, (_, i) => (i % 4 === 3 ? "swimmer" : KINDS[(i - Math.floor(i / 4)) % 4]));
  return hot ? slots.flatMap((k, i) => (k === "swimmer" || slots[(i + 1) % n] === "swimmer" ? [k] : [k, "swimmer"])) : slots;
}
// A walker on the same card as a scene box [x, x + w]: it comes from one end
// of the card { l, r }, stops short of the box and goes back. The side it
// asks for when that has 60 px, else the other; null when neither has.
function beside(box, card, side) {
  const gap = 20;
  const left = { from: card.l + 14, to: box.x - gap }, right = { from: card.r - 14, to: box.x + box.w + gap };
  const room = (s) => (s === left ? s.to - s.from : s.from - s.to);
  const [a, b] = side > 0 ? [left, right] : [right, left];
  return room(a) >= 60 ? a : room(b) >= 60 ? b : null;
}

// ---- the scene on a card (or fixed at the bottom corner): one box, the
// thing and the people at fixed places, never over each other.
const UMB_AT = [4, -24];
const crowd = (o) => (o.narrow ? 2 : o.wide ? 4 : 3);
// The sizes of a scene's box, largest first: the square tries the tall front
// with four people, three, then the low front with four and three, and only
// then two; the other scenes four people, three, two.
const TRIES = { square: [{ wide: true }, {}, { low: true, wide: true }, { low: true }, { low: true, narrow: true }], other: [{ wide: true }, {}, { narrow: true }] };
// → { w, h, things: [{ sp, x, f }], men: [{ who, x, f, flip }], lamp, towel }
// x from the box's left, everything standing on the box's floor. o: low (the
// low front), wide (one person more in the crowds), narrow (one fewer).
function layout(S, scene, o = {}) {
  const man = (who, x, f, flip = false) => ({ who, x, f, flip });
  const mw = S.manA.w, gap = 2;
  if (scene === "square") {
    const fr = o.low ? S.frontLow : S.front, n = crowd(o), x0 = fr.w + 4;
    return { w: x0 + n * mw + (n - 1) * gap, h: fr.h, things: [{ sp: o.low ? "frontLow" : "front", x: 0, f: 0 }],
      men: ["manA", "manB", "manD", "manE"].slice(0, n).map((who, i) => man(who, x0 + i * (mw + gap), AF.up, true)) };
  }
  if (scene === "nabada") {
    const n = crowd(o);
    return { w: n * mw + (n - 1) * gap, h: S.manA.h, things: [], men: ["manB", "manA", "manD", "manE"].slice(0, n).map((who, i) => man(who, i * (mw + gap), AF.stand)) };
  }
  if (scene === "water") {
    return { w: S.barrel.w + 8 + S.dinghy.w, h: S.barrel.h + 4, water: true, men: [],
      things: [{ sp: "barrel", x: 0, f: 0, lift: 4 }, { sp: "dinghy", x: S.barrel.w + 8, f: 0, lift: 4 }] };
  }
  const hw = S.hull.w, a = hw + 4, b = a + mw + gap;
  const L = { w: b + mw, h: S.manA.h, things: [{ sp: "hull", x: 0, f: scene === "build" ? 0 : 1 }], men: [] };
  if (scene === "build") { L.men = [man("manA", a, AF.reach, true), man("manB", b, AF.stand, true)]; L.lamp = true; }
  else if (scene === "ready") { L.men = [man("manA", a, AF.stand, true), man("manB", b, AF.reach, true)]; L.things.push({ sp: "pump", x: b - 6, f: 0 }, { sp: "ring", x: 8, f: 0, lift: S.hull.h - 6 }); }
  else if (scene === "ashore") { L.men = [man("manA", a, AF.reach, true), man("manB", b, AF.reach, true)]; L.things.push({ sp: "towel", x: a + mw - 5, f: 0, lift: 8 }); }
  else { L.men = [man("manA", a, AF.sit, true), man("manB", b, AF.stand, true)]; L.things.push({ sp: "towel", x: 6, f: 0, lift: S.hull.h - 4 }); L.lamp = true; }
  return L;
}
// The box's pictures, from (x0, floor y1); data: { look, lamp, f: {} }.
function boxHtml(S, L, x0, y1, data) {
  const look = data.look || {};
  let h = "";
  if (L.water) {
    const sp = S.water;
    for (let x = 0; x < L.w; x += sp.w) h += `<div style="position:absolute;left:${x0 + x}px;top:${y1 - 16}px;width:${Math.min(sp.w, L.w - x)}px;height:16px;overflow:hidden">${imgHtml(sp, 0, 0)}</div>`;
  }
  for (const [i, t] of L.things.entries()) {
    const sp = S[t.sp], y = y1 - sp.h - (t.lift || 0), f = data.f[`t${i}`] != null ? data.f[`t${i}`] : t.f;
    h += frameHtml(sp, f, x0 + t.x, y, { attrs: `data-t="${i}" data-sm="${t.sp}"` });
    if (look.acc === "snow" && S[`${t.sp}Snow`]) h += frameHtml(S[`${t.sp}Snow`], f, x0 + t.x, y, { attrs: `data-t="${i}"` });
  }
  if (L.lamp && data.lamp) {
    const sp = S.lamp, x = x0 + L.things[0].x + 2;
    h += steadyGlowHtml(56, x + sp.w / 2, y1 - S.hull.h - sp.h / 2 + 4) + imgHtml(sp, x, y1 - S.hull.h - sp.h + 4);
  }
  for (const [i, m] of L.men.entries()) {
    const sp = S[m.who], y = y1 - sp.h, x = x0 + m.x, f = data.f[i] != null ? data.f[i] : m.f, o = { flip: m.flip, attrs: `data-k="${i}"` };
    h += frameHtml(sp, f, x, y, { flip: m.flip, attrs: `data-k="${i}" data-man="${m.who}"` });
    if (look.acc === "snow") h += frameHtml(S.manSnow, f, x, y, o);
    if (look.acc === "shades") h += frameHtml(S.manShades, f, x, y, o);
    if (look.acc === "umbrella") {
      const u = sharedArt().umbrella;
      h += imgHtml(u, m.flip ? x + sp.w - UMB_AT[0] - u.w : x + UMB_AT[0], y + UMB_AT[1], { attrs: `data-look="umbrella"` });
    }
  }
  return h;
}
// Figure k of the box to frame f (kept for redraws).
function poseBox(d, S, k, f) {
  if (!propLive(d)) return;
  d.data.f[k] = f;
  const key = String(k).startsWith("t") ? `[data-t="${String(k).slice(1)}"]` : `[data-k="${k}"]`;
  for (const b of boxesOf(d)) for (const el of b.el.querySelectorAll(key)) setFrame(el, { w: parseFloat(el.style.width) }, f);
}

// How far the box draws over its own top, px: umbrellas over the people, the
// drops splashed on the water card and at the bank.
const ASHORE_UP = 18;
function boxReach(S, L, scene, look) {
  const umb = look.acc === "umbrella" && L.men.length ? -UMB_AT[1] + S.manA.h - L.h : 0;
  const water = scene === "water" ? splashUp(4) - SPLASH_Y - (L.h - S.barrel.h - L.things[0].lift) : 0;
  const ashore = scene === "ashore" ? splashUp(2) - (L.h - ASHORE_UP) : 0;
  return Math.max(0, umb, water, ashore);
}
// The card for the scene, and the scene standing on it (kept for the window).
function sceneOn(run, S, st, ctx, P, scene) {
  const cards = DECOR.forDecor(run.owner), look = LOOKS.of(ctx);
  const has = st.d && propLive(st.d) && st.scene === scene;
  if (has) {
    const data = st.d.data, sig = (x) => `${x.look.acc}|${x.lamp}`, next = { look, lamp: P.lamp };
    if (sig(data) !== sig(next)) { Object.assign(data, next); DECOR.redraw(st.d); }
    return st.d;
  }
  if (st.d) { DECOR.retire(st.d); st.d = null; st.L = null; }
  if (!cards.length) return null;
  // a blank spot for the largest box that has one, then the least bad card
  // that holds any box; the box then as large as that card takes
  const tries = (TRIES[scene] || TRIES.other).map((o) => layout(S, scene, o));
  const holds = (L) => byTop(cards, (c) => c.r - c.l >= L.w + 8 && c.room >= L.h - 2 && c.top < innerHeight * 0.85);
  const blankFor = (L) => { const need = spotNeed({ w: L.w, up: L.h }); return holds(L).find((c) => !need || !blankCost(c, need)); };
  const fits = (L) => blankFirst(holds(L), { w: L.w, up: L.h })[0];
  const least = tries[tries.length - 1];
  let card = null, i = tries.findIndex((L) => (card = blankFor(L)));
  if (!card) i = tries.findIndex((L) => (card = fits(L)));
  if (!card) { i = tries.length - 1; card = byTop(cards, (c) => c.r - c.l >= least.w).sort((a, b) => b.room - a.room)[0]; }
  if (!card) return null;
  const o = (TRIES[scene] || TRIES.other).slice(i).find((x, j) => {
    const L = tries[i + j];
    return j === tries.length - 1 - i || (card.r - card.l >= L.w + 8 && card.room >= L.h - 2);
  });
  const L = layout(S, scene, o);
  st.L = L; st.scene = scene;
  st.d = run.decorate({
    id: "schwoer", zone: "centre-top", at: 0.5, w: L.w, h: L.h, inset: 6, sink: 2,
    reach: boxReach(S, L, scene, look),
    pick: (list) => { const same = list.filter((c) => c.el === card.el); return same.length ? same : blankFirst(list.filter((c) => c.r - c.l >= L.w), { w: L.w, up: L.h }).slice(0, 1); },
    data: { look, lamp: P.lamp, f: {} },
    draw: (box) => { box.el.innerHTML = boxHtml(S, L, 0, L.h, box.data); },
    grow: fadeIn, leave: fadeOut,
  });
  return st.d;
}
// No card at all: the same box fixed at the bottom left, where it fits under
// the weather strip. → { el, L } or null.
function cornerOn(run, S, st, ctx, P) {
  const L = layout(S, P.scene, { low: true, narrow: true }), k = keepClear(run.owner);
  if (k.strip && innerHeight - k.strip.bottom < L.h + 30) return null;
  const key = `${P.scene}|${LOOKS.of(ctx).acc}|${P.lamp}`;
  if (st.corner && st.corner.key === key && st.corner.el.isConnected) return st.corner;
  if (st.corner) st.corner.el.remove();
  const el = document.createElement("div");
  el.dataset.sfFixed = "";
  el.dataset.sfActor = "townsfolk";
  el.style.cssText = `position:absolute;left:8px;bottom:2px;width:${L.w}px;height:${L.h}px`;
  el.innerHTML = boxHtml(S, L, 0, L.h, { look: LOOKS.of(ctx), lamp: P.lamp, f: {} });
  run.stage.appendChild(el);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 });
  return (st.corner = { el, L, key });
}
const cornerOff = (st) => { if (st.corner) st.corner.el.remove(); st.corner = null; };

// ---- the walker: one person across the cards (or the bottom edge)
function walker(run, S, look, o) {
  // nobody sets off while a dialog is open or the page is scrolling
  if (run.dead || !run.calm()) return Promise.resolve(true);
  const k = look.hurry ? LOOKS.HURRY : 1;
  let legs = null, back = false;
  const platforms = DECOR.forPass(run.owner), own = o.d && firstBox(o.d);
  const free = blankFirst(platforms.filter((c) => (!own || c.el !== own.card.el) && c.r - c.l >= 100 && c.room >= 56).sort((a, b) => b.r - b.l - (a.r - a.l)), { w: 40, up: 56 })[0];
  if (free) legs = [{ c: free, x0: free.l + 14, x1: free.r - 14, y: free.top - (free.cap ? 2 : 0) }];
  else if (own && platforms.length) {
    const c = platforms.find((p) => p.el === own.card.el), s = c && beside({ x: own.x, w: own.w }, c, o.side);
    if (c && !s) return Promise.resolve(true);
    if (s) {
      back = true;
      legs = [{ c, x0: s.from, x1: s.to, y: c.top - (c.cap ? 2 : 0) }];
    }
  }
  return castPass(run, { side: o.side, legs, stand: AF.stand, jump: AF.jump }, async (C) => {
    const a = C.actor(S[o.who || "manC"], o.name || "walker", {
      speed: (o.speed || 55) * k, cycle: (480 * 55) / (o.speed || 55) / k, // the same step at any speed
      dress: (el) => {
        LOOKS.dress(run, el, look, { umbrella: UMB_AT, strips: { snow: S.manSnow, shades: S.manShades }, glow: 80, mouth: [8, 9] });
        if (o.carry) {
          const at = { plank: [-6, 6], barrelOne: [8, 12], paddle: [16, 10], ring: [6, 12] }[o.carry];
          run.wear(el, S[o.carry], at[0], at[1], "prop");
        }
      },
    });
    if (o.carry && look.acc !== "umbrella") a.carry = AF.carry;
    let g = legs && legs[0];
    const dir = g ? Math.sign(g.x1 - g.x0) || o.side : o.side;
    if (!g) {
      const w = innerWidth, y = innerHeight - 2;
      g = { x0: dir > 0 ? -a.w : w + a.w, x1: o.until != null ? o.until : dir > 0 ? w + a.w : -a.w, y };
      back = o.until != null;
      C.place(a, g.x0, y, dir);
    } else if (!(await C.drop(a, g, g.x0, dir))) return;
    const mid = back ? g.x1 : g.x0 + (g.x1 - g.x0) * 0.55;
    if (!(await C.walk(a, g, mid))) return;
    if (o.stop != null) {
      C.pose(a, o.stop, dir);
      if (!(await C.wait(o.wait || 3000))) return;
    }
    if (!(await C.walk(a, g, back ? g.x0 : g.x1))) return;
    if (legs) await C.exit(a, back ? -dir : dir);
  });
}

// ---- the river: fixed to the bottom of the screen
const LIFT = 8, DRIFT = 20; // px above the screen's bottom; px/s
const NOTE_Y = 8, NOTE_UP = 18, SPLASH_Y = 20, DRIP_Y = 10, GLOW = [64, 16, 20], BOB = 4;
// How high a splash of n drops throws its highest, px.
const splashUp = (n) => 10 + 7 * Math.min(2, n - 1);
// How high over the screen's bottom the river draws at most, px: a craft's
// box, its crew bobbing, the horn's notes, splashes, drips and glows over it,
// and the moored crews' umbrellas.
function riverReach(S) {
  const top = S.barrel.h + LIFT, glow = GLOW[0] / 2 - GLOW[2], moored = S.manA.h + 14;
  return Math.max(top + BOB, top - NOTE_Y + S.note.h + NOTE_UP, top - SPLASH_Y + splashUp(5), top - DRIP_Y + splashUp(2),
    top + glow, moored + glow, moored - 2 - UMB_AT[1]);
}
// The river runs only where all of it stays under the weather strip.
const riverRoom = (run, S) => { const k = keepClear(run.owner); return !k.strip || k.strip.top >= innerHeight || innerHeight - k.strip.bottom >= riverReach(S) + 4; };
function riverOff(run, st, ms = 900) {
  const r = st.river;
  st.river = null;
  if (!r) return null;
  const gone = r.all.map((el) => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: "forwards" }).finished.catch(() => {}));
  r.sea.remove();
  return Promise.all(gone).then(() => r.all.forEach((el) => el.remove()));
}
function fixedDiv(run, css, html) {
  const el = document.createElement("div");
  el.dataset.sfFixed = "";
  el.style.cssText = `position:absolute;left:0;top:0;z-index:3;pointer-events:none;${css}`;
  el.innerHTML = html;
  run.stage.appendChild(el);
  return el;
}
function riverOn(run, S, st, ctx, P) {
  const vw = innerWidth, key = `${P.moored}|${P.swim}|${ctx.family}|${ctx.phase}|${vw}|${innerHeight}`;
  if (st.river && st.river.key === key && st.river.all.every((el) => el.isConnected)) return st.river;
  riverOff(run, st);
  const look = LOOKS.of(ctx), snow = look.acc === "snow", fog = ctx.family === "fog";
  const tiles = { waves: S.water, wavesNight: S.waterNight, wavesFog: S.waterFog };
  const sea = seaOn(run, ctx, tiles, { cls: "sm-river", ms: windOf(ctx) >= 2 ? 900 : 1600 });
  const all = [], items = [];
  if (P.moored) {
    const n = Math.max(2, Math.min(5, Math.floor(vw / 190))), w = S.hulls.w + 4 + S.manA.w + 8;
    for (let i = 0; i < n; i++) {
      const x = Math.round(((i + 0.5) * vw) / n - w / 2), kind = i % 4, who = ["manA", "manB", "manC"][i % 3];
      const man = S[who], u = sharedArt().umbrella, mx = S.hulls.w + 4, flip = i % 2 === 1;
      const el = fixedDiv(run, `left:${x}px;top:auto;bottom:0;width:${w}px;height:${man.h + 14}px`,
        `<div style="position:absolute;left:0;bottom:0;width:100%;height:14px;background:#c9b27a;border-top:4px solid #5f8f3a;box-sizing:border-box"></div>`
        + frameHtml(S.hulls, kind, 0, man.h + 4 - S.hulls.h)
        + `<div style="position:absolute;left:${S.hulls.w - 6}px;top:${man.h - 16}px;width:12px;height:2px;background:#4a2e1a"></div>`
        + frameHtml(man, AF.up, mx, 2, { flip, attrs: `data-man="${who}"` })
        + (look.acc === "umbrella" ? imgHtml(u, flip ? mx + man.w - UMB_AT[0] - u.w : mx + UMB_AT[0], 2 + UMB_AT[1], { attrs: `data-look="umbrella"` }) : ""));
      el.dataset.sm = "moored";
      all.push(el);
    }
  } else {
    const list = fleet(vw, P.swim), box = S.barrel.w, span = vw + box, ms = (span / DRIFT) * 1000;
    list.forEach((kind, i) => {
      const sp = kind === "swimmer" ? S.swimmer : S[kind], H = sp.h + LIFT;
      const jumped = P.swim && CREW_AT[kind] ? `<div data-sm="jumped" style="position:absolute;inset:0;opacity:0">${frameHtml(S.hulls, KINDS.indexOf(kind), (box - S.hulls.w) / 2, sp.h - S.hulls.h)}`
        + `${CREW_AT[kind].map((x) => frameHtml(S.swimmer, 0, x, sp.h - S.swimmer.h, { attrs: "data-sw" })).join("")}</div>` : "";
      const inner = frameHtml(sp, 0, (box - sp.w) / 2, 0) + (snow && S[`${kind}Snow`] ? frameHtml(S[`${kind}Snow`], 0, (box - sp.w) / 2, 0) : "") + jumped;
      const el = fixedDiv(run, `width:${box}px;height:${sp.h}px`, `<div style="position:absolute;inset:0">${inner}</div>`);
      el.dataset.sm = kind;
      const at = (x) => `translate(${x}px,calc(100vh - ${H}px))`;
      run.fx(el, [{ transform: at(-box) }, { transform: at(vw) }], { duration: ms, delay: -((i + 0.5) / list.length) * ms, iterations: Infinity });
      run.fx(el.firstChild, [{ transform: "translateY(0)" }, { transform: `translateY(${windOf(ctx) >= 2 ? -4 : -2}px)` }], { duration: windOf(ctx) >= 2 ? 500 : 900, delay: -i * 170, iterations: Infinity, direction: "alternate" });
      if (kind === "swimmer") cycleSwimmer(run, el.firstChild.firstChild, sp, i);
      el.querySelectorAll("[data-sw]").forEach((w, j) => cycleSwimmer(run, w, S.swimmer, i + j + 1));
      all.push(el);
      items.push({ el, inner: el.firstChild, kind, sp });
    });
  }
  for (const el of all) run.fx(el, [{ opacity: 0 }, { opacity: fog ? 0.85 : 1 }], { duration: 800, composite: "replace" });
  if (fog) all.forEach((el) => { el.style.opacity = "0.85"; });
  if (look.glow) for (const el of all.filter((_, i) => i % 2 === 0)) el.insertAdjacentHTML("afterbegin", steadyGlowHtml(...GLOW));
  return (st.river = { key, sea, all, items });
}
const cycleSwimmer = (run, frame, sp, i) => run.fx(frame.querySelector("img"), [{ transform: "translateX(0)" }, { transform: `translateX(${-2 * sp.w}px)` }], { duration: 900, delay: -i * 230, iterations: Infinity, easing: "steps(2)" });

// The crew of craft it in pose f (in its inner box, not the glow before it).
const poseCraft = (it, f) => { if (it.kind !== "swimmer") for (const w of it.inner.children) if (w.dataset.sm !== "jumped") setFrame(w, it.sp, f); };
// In the heat: the crew of craft it in the water beside the empty hull (on),
// or back aboard.
function jump(it, on) {
  const j = it.inner.querySelector('[data-sm="jumped"]');
  if (!j) return false;
  for (const w of it.inner.children) w.style.opacity = (w === j) === on ? "1" : "0";
  return true;
}
// Water thrown from (x, y) of parent towards the side dx; screen-fixed only
// in a screen-fixed parent. mark: drop, or drip for the rain.
function splash(run, S, parent, x, y, dx, n = 5, mark = "drop") {
  for (let i = 0; i < n; i++) {
    const d = frameEl(S.drop, 0, x, y);
    if ("sfFixed" in parent.dataset) d.dataset.sfFixed = "";
    d.dataset.sm = mark;
    parent.appendChild(d);
    const tx = dx * (8 + i * 7), up = 10 + (i % 3) * 7;
    run.fx(d, [{ transform: "translate(0,0)", opacity: 1 }, { transform: `translate(${tx / 2}px,${-up}px)`, opacity: 1 }, { transform: `translate(${tx}px,6px)`, opacity: 0 }], { duration: 800, delay: i * 60, easing: "ease-out", fill: "both" })
      .finished.then(() => d.remove(), () => d.remove());
  }
}

// ---- the scenes
// The afternoon: the river full of rafts, the people on the bank on a card.
async function nabada(run, S, st, ctx, P) {
  cornerOff(st);
  const river = riverRoom(run, S), R = river ? riverOn(run, S, st, ctx, P) : null;
  if (!river) riverOff(run, st);
  const d = sceneOn(run, S, st, ctx, P, river ? "nabada" : "water");
  if (!river && !d) { // no card and no room for the water: the rafters go by on foot
    const look = LOOKS.of(ctx);
    await Promise.all([walker(run, S, look, { side: st.side, who: "manA", name: "rafter", carry: "ring" }),
      run.sleep(1600).then((ok) => ok && walker(run, S, look, { side: st.side, who: "manB", name: "rafter", carry: "paddle" }))]);
    return;
  }
  const craftNow = () => (R ? R.items.filter((it) => it.kind !== "swimmer") : []);
  const seen = () => craftNow().filter((it) => { const r = it.el.getBoundingClientRect(); return r.left > 0 && r.right < innerWidth; });
  const onCard = (k) => (d && propLive(d) ? boxesOf(d).flatMap((b) => [...b.el.querySelectorAll(`[data-t="${k}"]`)]) : []);
  const cardPose = (k, f) => poseBox(d, S, `t${k}`, f);
  craftNow().forEach((it) => jump(it, false));
  for (let beat = 0; beat < 8; beat++) {
    if (!(await run.sleep(1100))) return;
    const list = seen(), pick = list.length ? list[(beat + run.pass) % list.length] : null;
    const other = pick && list.length > 1 ? list[(beat + run.pass + 1) % list.length] : null;
    const act = beat % 4; // 0 wave, 1 splash, 2 the horn's notes, 3 splash
    // the heat: halfway through, every crew jumps in and swims beside its craft
    if (P.swim && beat === 4) for (const it of craftNow()) if (jump(it, true) && list.includes(it)) splash(run, S, it.el, S.barrel.w / 2, SPLASH_Y + 6, beat % 2 ? 1 : -1, 3);
    if (act === 0) { craftNow().forEach((it) => poseCraft(it, 1)); cardPose(0, 1); cardPose(1, 1); }
    if (act === 1 || act === 3) {
      for (const [it, dx] of [[pick, 1], [other, -1]]) {
        if (!it) continue;
        poseCraft(it, 2);
        splash(run, S, it.el, dx > 0 ? it.sp.w - 8 : 4, SPLASH_Y, dx);
      }
      if (!R) { cardPose(0, 2); onCard(0).slice(0, 1).forEach((el) => splash(run, S, el.parentNode, el.offsetLeft + 56, el.offsetTop + SPLASH_Y, 1, 4)); }
    }
    if (act === 2 && R && !(P.swim && beat >= 4)) for (const it of seen().filter((x) => x.kind === "band")) rise(run, it.el, S.note, 46, NOTE_Y, { up: NOTE_UP, ms: 1400 });
    if (P.drip) for (const it of list) splash(run, S, it.el, 28, DRIP_Y, beat % 2 ? 1 : -1, 2, "drip");
    if (R && d) for (let k = 0; k < st.L.men.length; k++) poseBox(d, S, k, act === 1 || act === 2 ? (k % 2 ? AF.waveA : AF.waveB) : AF.stand);
    if (!(await run.sleep(900))) return;
    if (act === 0) continue; // the wave held through the next beat
    craftNow().forEach((it) => poseCraft(it, 0));
    cardPose(0, 0); cardPose(1, 0);
  }
}
// A storm: the river empty, the rafts on the bank, the crews beside them.
async function wait(run, S, st, ctx, P) {
  cornerOff(st);
  const river = riverRoom(run, S);
  if (river) riverOn(run, S, st, ctx, P); else riverOff(run, st);
  const d = sceneOn(run, S, st, ctx, P, "nabada");
  if (!river && !d) { await walker(run, S, LOOKS.of(ctx), { side: st.side, name: "rafter", stop: AF.up }); return; }
  for (let i = 0; i < 4; i++) {
    if (d) for (let k = 0; k < st.L.men.length; k++) poseBox(d, S, k, (k + i) % 3 === 0 ? AF.stand : AF.up);
    if (!(await run.sleep(3200))) return;
  }
}
// Every other time: the scene on a card (or at the bottom corner) and one
// person passing.
async function still(run, S, st, ctx, P) {
  riverOff(run, st);
  const look = LOOKS.of(ctx), d = sceneOn(run, S, st, ctx, P, P.scene);
  if (d) cornerOff(st);
  const corner = d ? null : cornerOn(run, S, st, ctx, P);
  const L = d ? st.L : corner && corner.L;
  const set = (k, f) => {
    if (d) poseBox(d, S, k, f);
    else if (corner) for (const el of corner.el.querySelectorAll(`[data-k="${k}"]`)) setFrame(el, { w: parseFloat(el.style.width) }, f);
  };
  const act = async () => {
    for (let i = 0; i < 10; i++) {
      if (!(await run.sleep(1300))) return;
      if (!L) continue;
      const odd = i % 2 === 1;
      if (P.scene === "build") { set(0, odd ? AF.stand : AF.reach); set(1, i % 5 === 4 ? AF.up : AF.stand); }
      else if (P.scene === "ready") { set(1, odd ? AF.stand : AF.reach); set(0, i % 4 === 1 ? AF.reach : AF.stand); }
      else if (P.scene === "square") set(L.men.length - 1, i % 7 === 5 ? AF.stand : AF.up);
      else if (P.scene === "ashore") {
        set(0, odd ? AF.stand : AF.reach); set(1, odd ? AF.reach : AF.stand);
        const b = d && firstBox(d);
        if (b) splash(run, S, b.el, L.men[i % 2].x + 6, L.h - ASHORE_UP, -1, 2);
      } else set(1, i % 6 === 4 ? AF.up : AF.stand);
      if (ctx.band === "freezing" && d && i % 2) { const b = firstBox(d); if (b) breath(run, b.x + L.men[0].x, b.y + L.h - 22, { parent: d.g }); }
    }
  };
  const go = async () => {
    if (!(await run.sleep(900))) return;
    const o = { side: st.side, d, carry: P.carry, until: corner ? corner.L.w + 8 + 20 : null };
    if (corner) o.side = -1;
    if (P.scene === "square") Object.assign(o, { speed: 90, stop: AF.up, wait: 6000, name: "latecomer" });
    await walker(run, S, look, o);
  };
  await Promise.all([act(), go()]);
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), P = plan(ctx);
  let st = run.sm;
  if (!st) {
    st = run.sm = { d: null, L: null, scene: null, river: null, corner: null };
    run.atEnd(() => riverOff(run, st));
  }
  run.pass = (run.pass || 0) + 1;
  st.side = run.pass % 2 ? 1 : -1;
  if (!(await run.settle(1500))) return;
  if (P.scene === "nabada") await nabada(run, S, st, ctx, P);
  else if (P.scene === "wait") await wait(run, S, st, ctx, P);
  else await still(run, S, st, ctx, P);
  await run.sleep(600);
}

defineSeason({
  id: "schwoermontag-de",
  name: "Schwörmontag",
  since: "0.3.3",
  aka: ["Nabada"],
  cultures: ["germany"],
  date: DATE.weekdayOnOrAfter(7, 18, 1),
  region: ["Baden-Württemberg"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    decor: { name: "the scene on a card", id: "schwoer", min: 1 },
  },
  internals: { ART, ADULT, AF, KINDS, CREW_AT, TRIES, plan, fleet, beside, layout, front, riverReach, boxReach },
});
} // end of the show's own code
}

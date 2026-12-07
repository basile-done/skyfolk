// Skyfolk 0.2.8, show file "independence-day-us": built from src/seasons/independence-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.8";
export const id = "independence-day-us";
export const helpers = ["trail"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, SEASONS, actorNamed, blank, breath, cardPass, defineSeason, dots, evening, follow, followTrail, fr, frameHtml, grid, imgHtml, keepChoice, keepClear, lazyArt, line, out, padTo, particle, puff, px, shadesOn, sharedArt, shown, snowTop, stamp, sweat, windOf } = K;
{ // the show's own code
// independence-day-us: Independence Day (United States), 3–4 July (lead-up 3 Jul: a child strings red-white-blue bunting from card to card; 4 Jul: bunting everywhere, a small hometown parade in the morning (a drummer, a horn, children on decorated bikes, a small hand flag), a backyard cookout in the afternoon, the family waiting on a blanket at dusk and small fireworks at night; in rain or a storm the fireworks are put off and the family waits under a porch)
//
// A small story over two days:
//   lead  (3 Jul)  small hours (before dawn): no bunting yet; a parent walks
//                  the cards with a lantern. From dawn to dusk a child walks
//                  the card tops and strings red, white and blue bunting
//                  behind them, card by card (up to four cards). At night
//                  (the evening) the bunting is up and the parent checks it.
//   day   (4 Jul)  the bunting is up on the top cards all day.
//                  small hours (before dawn): the quiet before the parade,
//                  the parent walks along the bunting with a lantern;
//                  dawn: the parade forms (a drummer, a child on a bike);
//                  morning: the full parade (drummer, horn, a child with a
//                  small hand flag, one or two bikes) marching over the cards;
//                  afternoon: the cookout (a parent at the grill, a picnic
//                  table, a child carrying a plate);
//                  dusk: the family on a blanket, waiting for dark, a child
//                  walks over with the hand flag;
//                  night (evening): small fireworks, one burst at a time, in
//                  red, white and blue; the family looks up.
//   after          none.
// Weather: rain and storms put the fireworks off (the family waits under a
// porch with its light on; nothing is fired); in rain the cook grills under
// an umbrella, in a storm the cookout moves under the porch. Umbrellas,
// snow on heads, sunglasses and sweat in the heat, breath and a slip in the
// frost, lantern glows at night and in fog (the shared looks; the people of
// the scenes on cards get snow on their heads, breath and sweat too); fog turns the
// bursts into soft glows; wind makes the bunting flap, rain makes it limp.
// The flag of the United States only, small and plain, always upright on its
// stick (never on the ground, never in the fireworks). No founders, no
// wigs, no Uncle Sam, no soldiers, no guns.

// ---- art
const ID_PAL = {
  ...PAL,
  R: "#b22234", B: "#3c3b6e", W: "#f2f2f2", // the flag
  c: "#a8b0b8", m: "#d9a521", t: "#d84a4a", j: "#4a6fa5", // chrome, brass, check red, jeans
};
// Sparks of the fireworks on a night sky: red, white, blue (readable on dark).
const SPARK = { R: "#ff4a50", W: "#ffffff", B: "#6a9cff" };
const COLOURS = ["R", "W", "B"];
const sub = (rows, map) => rows.map((r) => [...r].map((ch) => map[ch] || ch).join(""));

// The flag, 8 × 7: a blue canton with white stars at the hoist (top left),
// seven red and white stripes, red at the top and the bottom.
const FLAG = ["BnBnRRRR", "BBBBWWWW", "BnBnRRRR", "BBBBWWWW", "RRRRRRRR", "WWWWWWWW", "RRRRRRRR"];
// On its stick (column 0), for a child's hand: 9 × 12.
const HAND_FLAG = [...FLAG.map((r) => "k" + r), ...Array(5).fill("k........")];

// A child in profile facing right, 11 × 15 (C cap, T shirt, P shorts): four
// walk frames, a jump (arms up) and a slip (arms out). The front hand is at
// column 9, row 7 (+1 on the frames with a blank row on top).
const KID_TOP = [
  "...CCCC....", "..CCCCCCCC.", "..bssssks..", "..bsssssss.", "...sssss...",
  "...TTTTT...", "..TTTTTTT..", ".sTTTTTTTs.", "...TTTTT...", "...PPPPP...", "...PP.PP...",
];
const KID_LEGS = {
  stride: ["...ss.ss...", "..ss...ss..", ".kkk...kkk."],
  pass: ["....sss....", "....sss....", "...kkkk...."],
  tuck: ["..ss...ss..", "..ss...ss..", "..kk...kk.."],
  wide: [".ss.....ss.", "ss.......ss", "kk.......kk"],
};
const B11 = ".".repeat(11);
const ARMS_UP = { 7: "sTTTTTTTTs.", 8: "..TTTTTTT.." };
const KID = [
  [B11, ...KID_TOP, ...KID_LEGS.stride],
  [...KID_TOP, ...KID_LEGS.pass, B11],
  [B11, ...fr(KID_TOP, { 7: "sTTTTTTTTs." }), ...KID_LEGS.stride],
  [...fr(KID_TOP, { 7: "sTTTTTTTTs." }), ...KID_LEGS.pass, B11],
  [...fr(KID_TOP, ARMS_UP), ...KID_LEGS.tuck, B11],
  [B11, ...fr(KID_TOP, ARMS_UP), ...KID_LEGS.wide],
];
const BOB = [1, 0, 1, 0, 0, 1]; // a blank row on top of the frame (the figure one lower)
const kidIn = (cap, shirt, shorts) => KID.map((f) => sub(f, { C: cap, T: shirt, P: shorts }));
const KID1 = kidIn("r", "u", "l"), KID2 = kidIn("u", "r", "j");

// The band: a drummer (a small snare drum at the hip, sticks going) and a
// horn player, 14 × 15, on the child's frames.
const DRUM = ["nnnnn", "RWRWR", "RWRWR", "nnnnn"];
const DRUMMER = kidIn("n", "r", "u").map((f, i) => {
  const o = BOB[i], g = stamp(padTo(f, 14), DRUM, 9, 8 + o);
  return dots(g, i % 2 ? [[12, 7 + o, "a"], [13, 6 + o, "a"], [10, 7 + o, "a"]] : [[10, 6 + o, "a"], [11, 5 + o, "a"], [13, 7 + o, "a"]]);
});
const HORN = kidIn("u", "n", "r").map((f, i) => {
  const o = BOB[i];
  return dots(padTo(f, 14), [[9, 3 + o, "m"], [10, 3 + o, "m"], [11, 3 + o, "m"], [12, 3 + o, "m"], [13, 2 + o, "m"], [13, 3 + o, "m"], [13, 4 + o, "m"], [11, 4 + o, "s"]]);
});

// A child on a small bicycle with streamers on the handlebars, 20 × 15:
// frames 0–3 rolling (the spokes turn), 4 jump, 5 standing.
const BIKE_TOP = [
  "........rrrr........", ".......rrrrrrrr.....", ".......bssssks......", ".......bsssssss.....",
  "........sssss.......", "........uuuuu.......", ".......uuuuuuuss....", "........uuuuu..sk...",
  "........jjjjj...kRB.", "......kkkjj.s...k.RB",
];
const WHEEL = [[".ccc.", "c.k.c", "ckkkc", "c.k.c", ".ccc."], [".ccc.", "ck.kc", "c.k.c", "ck.kc", ".ccc."]];
const bike = (spin) => {
  let g = stamp(blank(20, 15), BIKE_TOP, 0, 0);
  g = dots(g, [[7, 10, "R"], [8, 11, "R"], [9, 11, "R"], [10, 11, "R"], [11, 11, "R"], [12, 11, "R"], [13, 11, "R"], [14, 11, "R"], [15, 10, "R"], [16, 10, "k"], [16, 11, "k"],
    [12, 10, "s"], [11, 12, "k"], [6, 11, "R"], [5, 11, "R"], [4, 12, "R"], [17, 10, "B"]]);
  g = stamp(g, WHEEL[spin], 0, 10);
  return stamp(g, WHEEL[spin], 14, 10);
};
const BIKE = [bike(0), bike(1), bike(0), bike(1), bike(0), bike(0)];

// A parent, 12 × 20: brown hair, a light blue shirt, jeans.
const ADULT_TOP = [
  "....bbbb....", "...bbbbbb...", "...bssssks..", "...bsssssss.", "....sssss...", ".....ss.....",
  "...vvvvvv...", "..vvvvvvvv..", "..vvvvvvvv..", "..vvvvvvvv..", "..vvvvvvvv..", "..svvvvvvs..",
  "...jjjjjj...", "...jjjjjj...", "...jjj.jjj..",
];
const ADULT_LEGS = {
  stride: ["...jj..jj...", "..jj....jj..", "..jj....jj..", ".kkk....kkk."],
  pass: ["....jjjj....", "....jjjj....", "....jjjj....", "....kkkkk..."],
  tuck: ["...jj..jj...", "...jj..jj...", "...jj..jj...", "...kk..kk..."],
  wide: ["..jj....jj..", ".jj......jj.", "jj........jj", "kk........kk"],
};
const B12 = ".".repeat(12);
const ADULT_UP = { 9: ".svvvvvvvvs.", 10: "..vvvvvvvv..", 11: "..vvvvvvvv.." };
const ADULT = [
  [B12, ...ADULT_TOP, ...ADULT_LEGS.stride],
  [...ADULT_TOP, ...ADULT_LEGS.pass, B12],
  [B12, ...ADULT_TOP, ...ADULT_LEGS.stride],
  [...ADULT_TOP, ...ADULT_LEGS.pass, B12],
  [...fr(ADULT_TOP, ADULT_UP), ...ADULT_LEGS.tuck, B12],
  [B12, ...fr(ADULT_TOP, ADULT_UP), ...ADULT_LEGS.wide],
];

// Small things pinned on a walker.
const PLATE = ["..bby..", "nnnnnnn", ".nnnnn."]; // a paper plate: a bun and corn
const PENNANT = ["xxxxx", "xxxxx", ".xxx.", "..x.."];
const pennant = (c, snow) => [PENNANT.map((r, i) => (snow && i === 0 ? r.replace(/x/g, "n") : r.replace(/x/g, c)))];
const ROCKET = [".W.", "RWR", "RWR", ".R.", ".k.", ".k.", ".k.", ".k."];

// Scenes standing on cards (decorations). The cook at a kettle grill, 24 × 20
// (frame 0 the spatula down on the grate, 1 lifted).
const GRILL = [
  ".bb.yy.bb..", "ccccccccccc", ".kkkkkkkkk.", "..kkkkkkk..", "...kkkkk...",
  "....k.k....", "...k...k...", "..k.....k..", ".k.......k.",
];
const cook = (up) => dots(stamp(stamp(blank(24, 20), ADULT[1], 0, 0), GRILL, 13, 11),
  up ? [[10, 10, "a"], [11, 9, "a"], [12, 8, "c"], [12, 7, "c"]] : [[10, 11, "a"], [11, 11, "a"], [12, 10, "c"], [13, 10, "c"]]);
const COOK = [cook(false), cook(true)];
// The picnic table, 20 × 9: a checked cloth, a plate, a plain pitcher, a bowl.
const TABLE = [
  "........vvv.........", "..bby...vvvk..lyyl..", ".nnnnn..vvv....ll...",
  "tntntntntntntntntntn", "ntntntntntntntntntnt", "..a..............a..",
  "..a..............a..", ".a.a............a.a.", "a...a..........a...a",
];
// The family sitting on a blanket, 30 × 15 (frame 1: the child points up).
const SIT_ADULT = [...ADULT_TOP.slice(0, 12), "..jjjjjjjjjj"];
const SIT_KID = [...KID1[1].slice(0, 9), "...lllllll."];
const blanketFamily = (point) => {
  let g = stamp(blank(30, 15), SIT_ADULT, 2, 0);
  g = stamp(g, SIT_KID, 16, 3);
  g = stamp(g, ["tntntntntntntntntntntntntntntn", "ntntntntntntntntntntntntntntnt"], 0, 13);
  return point ? dots(g, [[25, 9, "."], [26, 9, "s"], [26, 8, "s"], [27, 7, "s"], [27, 6, "s"]]) : g;
};
const BLANKET = [blanketFamily(false), blanketFamily(true)];
// The porch, 34 × 24: a roof on two white posts, a lamp under the roof, the
// flag on a short pole at the right post, under the roof's edge (out of the
// rain); the parent and the child stand under it (frame 1: the child holds a
// hand out to the rain).
const porch = (hand) => {
  let g = blank(34, 24);
  g = stamp(g, ["....dddddddddddddddddddddddddd", "..dddddddddddddddddddddddddddddd", "dddddddddddddddddddddddddddddddddd", "llllllllllllllllllllllllllllllllll"].map((r) => r.padEnd(34, ".")), 0, 0);
  for (let y = 4; y < 24; y++) g = dots(g, [[1, y, "n"], [2, y, "n"], [24, y, "n"], [25, y, "n"]]);
  g = dots(g, [[19, 4, "k"], [19, 5, "y"]]); // the porch lamp
  g = stamp(g, HAND_FLAG.slice(0, 9).map((r) => r.replace(/^k/, ".")), 25, 5);
  g = dots(g, [[25, 5, "k"], [25, 6, "k"], [25, 7, "k"], [25, 8, "k"], [25, 9, "k"], [25, 10, "k"], [25, 11, "k"]]);
  g = stamp(g, ADULT[1], 4, 4);
  g = stamp(g, KID2[1], 13, 9);
  return hand ? dots(g, [[22, 15, "s"], [23, 14, "s"], [23, 13, "s"]]) : g;
};
const PORCH = [porch(false), porch(true)];

// Overlays (snow on heads, dark glasses), on each walker's outlined grid.
const snowOf = (frames) => snowTop(frames, { maxRow: 3, thick: 2, rel: true });
// Snow on the scenes: on the heads of the cook and the family on the
// blanket, on the porch's roof (the people under it stay dry).
const sceneSnow = (frames, maxRow) => snowTop(frames, { maxRow, thick: 2, rel: true });
const eyes = (frames) => shadesOn(frames, (f) => { const y = f.findIndex((r) => /s+ks/.test(r)); return y < 0 ? null : [y, f[y].indexOf("k") - 3, f[y].indexOf("k")]; });

const ART = {
  kid: { frames: KID1, pal: ID_PAL }, kidSnow: { frames: snowOf(KID1), ring: false, pal: ID_PAL }, kidShades: { frames: eyes(KID1), ring: false, pal: ID_PAL },
  kid2: { frames: KID2, pal: ID_PAL }, kid2Snow: { frames: snowOf(KID2), ring: false, pal: ID_PAL }, kid2Shades: { frames: eyes(KID2), ring: false, pal: ID_PAL },
  drummer: { frames: DRUMMER, pal: ID_PAL }, drummerSnow: { frames: snowOf(DRUMMER), ring: false, pal: ID_PAL }, drummerShades: { frames: eyes(DRUMMER), ring: false, pal: ID_PAL },
  horn: { frames: HORN, pal: ID_PAL }, hornSnow: { frames: snowOf(HORN), ring: false, pal: ID_PAL }, hornShades: { frames: eyes(HORN), ring: false, pal: ID_PAL },
  bike: { frames: BIKE, pal: ID_PAL }, bikeSnow: { frames: snowOf(BIKE), ring: false, pal: ID_PAL }, bikeShades: { frames: eyes(BIKE), ring: false, pal: ID_PAL },
  adult: { frames: ADULT, pal: ID_PAL }, adultSnow: { frames: snowOf(ADULT), ring: false, pal: ID_PAL }, adultShades: { frames: eyes(ADULT), ring: false, pal: ID_PAL },
  handFlag: { frames: [HAND_FLAG], pal: ID_PAL }, plate: { frames: [PLATE], pal: ID_PAL },
  penR: { frames: pennant("R"), pal: ID_PAL }, penW: { frames: pennant("W"), pal: ID_PAL }, penB: { frames: pennant("B"), pal: ID_PAL },
  penRs: { frames: pennant("R", true), pal: ID_PAL }, penWs: { frames: pennant("W", true), pal: ID_PAL }, penBs: { frames: pennant("B", true), pal: ID_PAL },
  cook: { frames: COOK, pal: ID_PAL }, table: { frames: [TABLE], pal: ID_PAL }, blanket: { frames: BLANKET, pal: ID_PAL }, porch: { frames: PORCH, pal: ID_PAL },
  cookSnow: { frames: sceneSnow(COOK, 3), ring: false, pal: ID_PAL }, blanketSnow: { frames: sceneSnow(BLANKET, 4), ring: false, pal: ID_PAL },
  porchSnow: { frames: sceneSnow(PORCH, 3), ring: false, pal: ID_PAL },
  rocket: { frames: [ROCKET], pal: ID_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const wet = (ctx) => ctx.family === "rain" || ctx.family === "storm";
// The scene of a sequence, from the part, the sun's phase (and whether it is
// rising) and the weather. decor: the scene decorations it puts on cards.
function plan(ctx) {
  const ph = ctx.phase, late = ph === "night" && ctx.rising === true;
  if (ctx.part === "lead") {
    // the small hours come before the day's dawn: nothing is strung yet
    if (late) return { scene: "check", bunting: { auto: false, max: 4 }, decor: [] };
    if (ph === "night") return { scene: "check", bunting: { auto: true, max: 4 }, decor: [] };
    return { scene: "string", bunting: { auto: false, max: 4 }, decor: [] };
  }
  const bunting = { auto: true, max: 6 };
  if (late) return { scene: "check", bunting, decor: [] }; // the quiet before the parade
  if (ph === "dawn") return { scene: "parade", band: ["drummer", "bike"], bunting, decor: [] };
  if (ph === "morning") return { scene: "parade", band: ["drummer", "horn", "flag", "bike"], bunting, decor: [] };
  if (ph === "afternoon") {
    if (ctx.family === "storm") return { scene: "porch", bunting, decor: ["porch"] };
    return { scene: "cookout", umbrella: ctx.family === "rain", bunting, decor: ["cook", "table"] };
  }
  if (wet(ctx)) return { scene: "porch", bunting, decor: ["porch"] }; // the fireworks are put off
  if (ph === "dusk") return { scene: "wait", bunting, decor: ["blanket"] };
  return { scene: "fireworks", bunting, decor: ["blanket"], burst: ctx.family === "fog" ? "glow" : "burst" };
}
// The rocket's colours in order: red, white, blue, then one in all three.
const BURSTS = [["R"], ["W"], ["B"], COLOURS];
// How hard the bunting flaps: windOf (0 wet and limp … 3 a storm).
const FLAP = [{ deg: 3, ms: 2200 }, { deg: 6, ms: 1600 }, { deg: 15, ms: 650 }, { deg: 22, ms: 420 }];
// Pennants along a string of width W: centres, colours red, white, blue from the left.
function pennants(W) {
  const n = Math.max(2, Math.floor((W - 12) / 16)), out = [];
  for (let i = 0; i < n; i++) out.push({ i, x: 2 + ((i + 0.5) * (W - 4)) / n, c: COLOURS[i % 3] });
  return out;
}
// Where the bursts may open (viewport px): under the keep-clear line by the
// burst's reach, above a lower strip's floor, never in the bottom 40 % of the
// screen; a band of up to 38 % of the screen, so they open at different
// heights. null: no room.
function burstBand(K, vh, reach) {
  const top = K.y + reach, bottom = Math.min(Number.isFinite(K.floor) ? K.floor - reach : Infinity, vh * 0.6);
  return bottom - top < 10 ? null : [top, Math.min(bottom, top + vh * 0.38)];
}

// ---- decorations
const BUNT_H = 20, POST = 14; // the string's ends sit POST px above the card top
function drawBunting(box, S) {
  const D = box.data, W = box.w, ctx = box.ctx || {}, snow = ctx.family === "snow", top = BUNT_H - 2 - POST, sag = 3;
  const y = (x) => top + 4 * sag * ((x - 2) / (W - 4)) * (1 - (x - 2) / (W - 4));
  const flap = FLAP[windOf(ctx)];
  box.el.innerHTML = `<div style="position:absolute;left:0;top:${top - 2}px;width:2px;height:${BUNT_H - top}px;background:#6a4a2a"></div>`
    + `<div style="position:absolute;left:${W - 2}px;top:${top - 2}px;width:2px;height:${BUNT_H - top}px;background:#6a4a2a"></div>`
    + `<svg width="${W}" height="${BUNT_H}" style="left:0;top:0;filter:none"><path d="M1 ${top}Q${W / 2} ${top + 2 * sag} ${W - 1} ${top}" fill="none" stroke="${snow ? "#ffffff" : "#3a2a20"}" stroke-width="${snow ? 2 : 1}"/></svg>`;
  const fresh = D.fresh && (D.fresh.all || D.fresh.el === box.card.el) ? D.fresh : null;
  if (fresh && !fresh.all) {
    // the string unrolls behind the child, from where they landed
    const from = Math.min(1, Math.max(0, (fresh.x - box.x) / W)), svg = box.el.querySelector("svg");
    svg.style.transformOrigin = `${from * 100}% 50%`;
    svg.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: (W / fresh.speed) * 1000, easing: "linear", fill: "backwards" });
  }
  for (const p of pennants(W)) {
    const sp = S[`pen${p.c}${snow ? "s" : ""}`], left = Math.round(p.x - sp.w / 2), t = Math.round(y(p.x)) - 2;
    const wrap = document.createElement("div");
    wrap.style.cssText = `position:absolute;left:${left}px;top:${t}px;width:${sp.w}px;height:${sp.h}px`;
    wrap.innerHTML = imgHtml(sp, 0, 0, { style: "transform-origin:50% 0" });
    box.el.appendChild(wrap);
    const a = flap.deg;
    wrap.firstChild.animate([{ transform: `rotate(${-a}deg)` }, { transform: `rotate(${a}deg)` }],
      { duration: flap.ms * (0.85 + Math.random() * 0.3), iterations: Infinity, direction: "alternate", easing: "ease-in-out", delay: -Math.random() * flap.ms });
    if (fresh) {
      const delay = fresh.all ? p.i * 60 : Math.min(4000, Math.max(0, ((box.x + p.x - fresh.x) * fresh.dir) / fresh.speed) * 1000);
      wrap.animate([{ opacity: 0, transform: "translateY(-5px) scale(.3)" }, { opacity: 1, transform: "none" }], { duration: 320, delay, easing: "ease-out", fill: "backwards" });
    }
  }
}
function buntingDecor(run, S, b) {
  return run.decorate({
    id: "bunting", zone: "top", inset: 4, sink: 2, h: BUNT_H,
    data: { b, cards: new Set(), fresh: null },
    pick: (cards, d) => keepChoice(cards.filter((c) => c.width >= 100), d.data.cards, d.data.b.max, () => d.data.b.auto),
    draw: (box) => drawBunting(box, S),
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: "ease-out" }),
  });
}
// The lead-up: string the bunting on each card the child lands on.
function stringAlong(run, d, side) {
  let px = null;
  return follow(run, actorNamed(run, "child"), (p) => {
    const x = p.x, foot = p.y + 2, D = d.data, dir = px == null || Math.abs(x - px) < 0.5 ? side : Math.sign(x - px);
    px = x;
    if (d.dead || DECOR.state !== "shown" || D.cards.size >= D.b.max) return;
    const c = DECOR.cards.find((k) => k.width >= 100 && foot >= k.top - 5 && foot <= k.top + 5 && x >= k.l && x <= k.r && !D.cards.has(k.el));
    if (!c) return;
    D.cards.add(c.el);
    D.fresh = { el: c.el, x, dir, speed: 70 };
    DECOR.redraw(d);
    D.fresh = null;
  }, 110);
}

// One scene standing on one card (the cook, the table, the blanket, the
// porch), kept on its card, away from the cards of the others; it leaves when
// the plan no longer has it (a new phase or weather).
function sceneDecor(run, id, sp, o = {}) {
  const st = run.idy, lift = o.lift || 0;
  return run.decorate({
    id, zone: o.zone || "top-right", at: o.at, w: sp.w, h: sp.h + lift, inset: 12, sink: 2,
    data: { cards: new Set(), frame: o.frame || 0 },
    pick: (cards, d) => {
      const taken = new Set();
      for (const [k, x] of Object.entries(st.scenes)) if (k !== id && x && !x.dead) for (const el of x.data.cards) taken.add(el);
      return keepChoice(cards, d.data.cards, 1, (c) => c.width >= sp.w + 60 && !taken.has(c.el));
    },
    keep: () => plan({ ...run.ctx(), part: "day" }).decor.includes(id),
    draw: (box) => {
      let html = frameHtml(sp, box.data.frame, 0, lift);
      const snow = o.snow && box.ctx && box.ctx.family === "snow";
      if (snow) html += frameHtml(o.snow, box.data.frame, 0, lift);
      if (o.umbrella) { const u = sharedArt().umbrella; html = imgHtml(u, 0, 0, { cls: "umbrella" }) + html; }
      box.el.innerHTML = html;
      if (o.lamp && box.ctx && (box.ctx.phase === "dusk" || box.ctx.phase === "night" || box.ctx.family === "fog")) run.glow(box.el, 70, (19 + 1) * 2 + 1, lift + (5 + 1) * 2 + 1);
    },
    grow: (box) => box.el.animate([{ transform: "translateY(-14px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 450, easing: "ease-out" }),
  });
}
function scene(run, S, id, p) {
  const st = run.idy;
  if (st.scenes[id] && !st.scenes[id].dead && !st.scenes[id].leaving) return st.scenes[id];
  const o = id === "cook" ? { umbrella: p.umbrella, lift: p.umbrella ? 14 : 0 }
    : id === "table" ? { zone: "centre-top", at: 0.3 }
      : id === "porch" ? { lamp: true }
        : id === "blanket" ? { zone: "centre-top", at: 0.4, frame: p.scene === "fireworks" ? 1 : 0 } : {};
  if (S[`${id}Snow`]) o.snow = S[`${id}Snow`];
  const d = (st.scenes[id] = sceneDecor(run, id, S[id], o));
  if (!d.dead) sceneLife(run, d, id, o.lift || 0);
  return d;
}
// Change the frame of a scene (redrawn by DECOR, kept for scrolls).
function sceneFrame(d, f) {
  if (!d || d.dead || d.data.frame === f) return;
  d.data.frame = f;
  DECOR.redraw(d);
}
// The mouths of the people in a scene (px from the scene's top-left, under
// its lift): breath comes out there in a frost, sweat starts a little above
// in the heat (the shared looks, for the people standing on cards).
const MOUTHS = { cook: [[18, 10]], blanket: [[22, 10], [48, 16]], porch: [[26, 18], [42, 28]] };
// What goes on in a scene while it is shown: the grill smokes now and then;
// the people breathe in a frost and sweat in the heat. One ticker per
// decoration (a scene retired and put back gets a new one).
function sceneLife(run, d, id, lift) {
  if (d.life) return;
  d.life = true;
  let n = 0;
  const tick = () => {
    if (d.dead || d.leaving || run.dead) return;
    const ctx = run.ctx(), look = LOOKS.of(ctx), mouths = MOUTHS[id] || [];
    if (DECOR.state === "shown") for (const box of d.boxes.values()) {
      if (id === "cook") puff(run, box.x + box.w * 0.75, box.y + box.h - 22, { parent: d.g, n: 2, spread: 8, colour: "#d6d6d6", ms: 1000 });
      const m = mouths[n % Math.max(1, mouths.length)];
      if (m && n % 2 === 0 && look.breath) breath(run, box.x + m[0], box.y + lift + m[1], { parent: d.g });
      if (m && n % 3 === 0 && look.sweat && id !== "porch") sweat(run, box.x + m[0] - 4, box.y + lift + m[1] - 6, { parent: d.g, n: 1 });
    }
    n++;
    run.later(id === "cook" ? 900 : 700, tick);
  };
  tick();
}

// ---- walkers
// Put the shared looks on a walker: an umbrella in rain, snow or dark glasses,
// a lantern glow at night and in fog, sweat in the heat, breath in a frost.
function dressUp(run, el, look, S, kind, o = {}) {
  const sp = S[kind];
  LOOKS.dress(run, el, look, {
    umbrella: [Math.round(sp.w / 2) - 19 + (o.uDx || 0), -22], strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] },
    glow: o.glow === false ? 0 : 90, mouth: [6, 8],
  });
}
// A child (or the parent) walking the cards with something pinned in hand.
function walker(run, ctx, side, kind, name, prop) {
  const S = sprites(), look = LOOKS.of(ctx), sp = S[kind];
  return cardPass(run, {
    sprite: sp, name, side, look, speed: kind === "adult" ? 55 : 70,
    dress: (el) => {
      dressUp(run, el, look, S, kind);
      if (prop) run.wear(el, S[prop.sp], prop.x, prop.y, prop.sp);
    },
  });
}
const FLAG_AT = { sp: "handFlag", x: 18, y: -8 }; // the stick in the child's front hand
const PLATE_AT = { sp: "plate", x: 12, y: 14 };

// The pose of a follower on the leader's trail: the walk cycle while it
// moves, the jump frame in the air, frame 5 standing.
function trailPose(run, sp, cycle) {
  return (f, m) => {
    const want = Math.abs(m.dy) > 1.5 ? 4 : Math.abs(m.dx) > 0.3 ? -1 : 5;
    if (f.frame === want) return;
    f.frame = want;
    if (f.loop) { f.loop.forEach((a) => a.cancel()); f.loop = null; }
    const imgs = [...f.el.querySelectorAll("img.st")];
    if (want < 0) f.loop = imgs.map((img) => run.loop(img, sp.w, cycle, 4));
    else imgs.forEach((img) => { img.style.transform = `translateX(${-want * sp.w}px)`; });
  };
}
// How far behind the drummer each follower marches (ms on its trail; at 50
// px/s about 50 px between marchers of 28–40 px): the bikes go last, with a
// little more room.
const MARCH_GAP = 1050, MARCH_FIRST = 900, BIKE_ROOM = 350;
const marchLag = (members, i) => MARCH_FIRST + i * MARCH_GAP + (members[i] === "bike" ? BIKE_ROOM : 0);
// The parade: the drummer leads over the cards, the others follow its trail.
async function parade(run, ctx, side, band) {
  const S = sprites(), look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1;
  const members = band.slice(1);
  if (band.includes("bike") && innerWidth >= 900 && run.pass % 2 === 0) members.push("bike");
  const lead = cardPass(run, {
    sprite: S.drummer, name: "drummer", side, look, speed: 50, cycle: 600,
    dress: (el) => dressUp(run, el, look, S, "drummer"),
  });
  const list = members.map((m, i) => {
    const kind = m === "flag" ? "kid2" : m, el = run.actor(S[kind], m);
    dressUp(run, el, look, S, kind, { uDx: m === "flag" ? -6 : 0 });
    if (m === "flag") run.wear(el, S.handFlag, FLAG_AT.x, FLAG_AT.y, "handFlag");
    return { el, lag: marchLag(members, i) / k, frame: -2, loop: null, sp: S[kind] };
  });
  const poses = new Map(list.map((f) => [f, trailPose(run, f.sp, f.sp === S.bike ? 360 : 600 / k)]));
  const behind = followTrail(run, actorNamed(run, "drummer"), list, { pose: (f, m) => poses.get(f)(f, m) });
  await Promise.all([lead, behind]);
}

// ---- fireworks (fixed to the screen)
// A burst: two rings of sparks with short tails. The outer ring's radius is
// up to RADIUS px on a wide screen (smaller on a phone); it droops by up to
// DROOP. REACH: how far a burst reaches from its centre.
const RADIUS = 70, DROOP = 18, REACH = RADIUS + DROOP;
const RINGS = [{ n: 26, r: 1, size: 4 }, { n: 13, r: 0.55, size: 3 }];
const SPARKS_PER_BURST = RINGS.reduce((a, g) => a + g.n * 2, 0); // a head and a tail each
const burstRadius = (vw) => RADIUS * Math.min(1, 0.6 + vw / 3200);
const RIM = "box-shadow:0 0 0 1px rgba(46,32,31,.55)"; // a dark outline: sparks read on any sky
function particle(run, css, kf, opts) {
  const p = document.createElement("div");
  p.className = "pt";
  p.dataset.burst = "";
  p.style.cssText = css;
  run.stage.appendChild(p);
  return run.fx(p, kf, { fill: "forwards", ...opts }).finished.then(() => { p.remove(); return true; }, () => { p.remove(); return false; });
}
// One burst: two rings of sparks open, each spark trailing a short tail,
// droop a little and fade (about 2 s). No flash and no light on the rest of
// the screen.
function burst(run, x, y, cols) {
  const R = burstRadius(innerWidth) * (0.88 + Math.random() * 0.12), all = [];
  RINGS.forEach((g, gi) => {
    const turn = Math.random() * Math.PI * 2, ms = 2300 - gi * 150 + Math.random() * 300, droop = DROOP * (1 - gi * 0.3);
    for (let i = 0; i < g.n; i++) {
      const a = turn + (i / g.n) * Math.PI * 2, k = R * g.r * (0.93 + Math.random() * 0.1), dx = Math.cos(a) * k, dy = Math.sin(a) * k;
      const col = SPARK[cols[(i + gi) % cols.length]], deg = Math.round((a * 180) / Math.PI), s2 = g.size / 2;
      const at = (fx, fy, sc) => `translate(${Math.round(x + fx - s2)}px,${Math.round(y + fy - s2)}px) scale(${sc})`;
      all.push(particle(run, `width:${g.size}px;height:${g.size}px;background:${col};${RIM}`, [
        { transform: at(0, 0, 0.6), opacity: 1 },
        { transform: at(dx * 0.85, dy * 0.85, 1), opacity: 1, offset: 0.4 },
        { transform: at(dx, dy + droop * 0.55, 0.9), opacity: 0.9, offset: 0.75 },
        { transform: at(dx, dy + droop, 0.6), opacity: 0 },
      ], { duration: ms, easing: "cubic-bezier(.2,.75,.35,1)" }));
      // the tail: a short streak behind the spark, pointing back to the centre
      const L = 12, tail = (fx, fy, sc) => `translate(${Math.round(x + fx - L)}px,${Math.round(y + fy - 1)}px) rotate(${deg}deg) scaleX(${sc})`;
      all.push(particle(run, `width:${L}px;height:2px;transform-origin:100% 50%;background:linear-gradient(to right,${col}00,${col}dd)`, [
        { transform: tail(0, 0, 0.2), opacity: 0.9 },
        { transform: tail(dx * 0.85, dy * 0.85, 1), opacity: 0.9, offset: 0.4 },
        { transform: tail(dx, dy + droop * 0.55, 0.4), opacity: 0, offset: 0.72 },
        { transform: tail(dx, dy + droop * 0.55, 0.1), opacity: 0 },
      ], { duration: ms, easing: "cubic-bezier(.2,.75,.35,1)" }));
    }
  });
  return Promise.all(all);
}
// In fog: a soft coloured glow opens and fades instead.
function glowBurst(run, x, y, cols) {
  return Promise.all(cols.map((c, i) => particle(run,
    `width:110px;height:110px;border-radius:50%;background:radial-gradient(circle,${SPARK[c]}99 0%,${SPARK[c]}33 35%,${SPARK[c]}00 70%)`,
    [{ transform: `translate(${x - 55 + i * 8}px,${y - 55}px) scale(.4)`, opacity: 0 },
      { transform: `translate(${x - 55 + i * 8}px,${y - 55}px) scale(1)`, opacity: 0.7, offset: 0.4 },
      { transform: `translate(${x - 55 + i * 8}px,${y - 50}px) scale(1)`, opacity: 0 }],
    { duration: 2400, delay: i * 160, easing: "ease-out" })));
}
// A rocket rises from below and bursts once at (x, y). Resolves when its
// burst is over.
async function rocket(run, x, y, cols, kind) {
  const S = sprites(), sp = S.rocket, K = keepClear(run.owner), el = run.actor(sp, "rocket");
  el.dataset.sfFixed = "";
  const y0 = Number.isFinite(K.floor) ? K.floor - sp.h - 4 : innerHeight + 4;
  const at = (py) => ({ transform: `translate(${Math.round(x - sp.w / 2)}px,${Math.round(py)}px)` });
  const ok = await run.move(el, [at(y0), at(y - sp.h / 2)], Math.min(1800, 900 + (y0 - y) * 1.2), "cubic-bezier(.3,.6,.45,1)");
  el.remove();
  if (!ok) return false;
  return kind === "glow" ? glowBurst(run, x, y, cols) : burst(run, x, y, cols);
}
// Four rockets, one after another: the next goes up when the last burst has
// faded, so there is never more than one burst in the sky.
async function fireworks(run, p) {
  const band = burstBand(keepClear(run.owner), innerHeight, REACH);
  if (!band) return run.sleep(6000);
  const xs = [0.25, 0.7, 0.45, 0.55].map((f) => innerWidth * (f + (Math.random() - 0.5) * 0.1));
  for (let i = 0; i < BURSTS.length; i++) {
    const y = band[0] + Math.random() * (band[1] - band[0]);
    if (!(await rocket(run, xs[i], y, BURSTS[i], p.burst))) return false;
    if (!(await run.sleep(300 + Math.random() * 300))) return false;
  }
  return run.sleep(1200);
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), p = plan(ctx);
  run.pass = (run.pass || 0) + 1;
  const side = run.pass % 2 ? 1 : -1;
  const st = run.idy || (run.idy = { scenes: {} });
  st.plan = p;
  if (!st.bunting || st.bunting.dead) st.bunting = buntingDecor(run, S, p.bunting);
  else if (p.bunting.auto && !st.bunting.data.b.auto) { st.bunting.data.b = p.bunting; DECOR.redraw(st.bunting); }
  for (const id of p.decor) scene(run, S, id, p);
  if (p.scene === "string") {
    if (await run.settle(1500)) {
      const w = walker(run, ctx, side, "kid", "child");
      stringAlong(run, st.bunting, side);
      await w;
    }
    return void (await run.sleep(1200));
  }
  if (p.scene === "check") {
    if (await run.settle(1500)) await walker(run, ctx, side, "adult", "parent");
    return void (await run.sleep(1500));
  }
  if (p.scene === "parade") {
    if (await run.settle(1500)) await parade(run, ctx, side, p.band);
    return void (await run.sleep(1000));
  }
  if (p.scene === "cookout") {
    const flip = async () => { for (let i = 0; i < 8; i++) { sceneFrame(st.scenes.cook, i % 2); if (!(await run.sleep(700))) return; } };
    const walk = run.settle(1500).then((ok) => ok && walker(run, ctx, side, "kid", "child", PLATE_AT));
    await Promise.all([flip(), walk]);
    return void (await run.sleep(800));
  }
  if (p.scene === "wait") {
    if (await run.settle(1500)) await walker(run, ctx, side, "kid2", "child", FLAG_AT);
    return void (await run.sleep(1500));
  }
  if (p.scene === "porch") {
    for (let i = 0; i < 6; i++) { sceneFrame(st.scenes.porch, i % 2); if (!(await run.sleep(1500))) return; }
    return;
  }
  // the fireworks: the family on the blanket looks up
  sceneFrame(st.scenes.blanket, 1);
  if (!(await run.sleep(1500))) return;
  await fireworks(run, p);
}

defineSeason({
  id: "independence-day-us",
  name: "Independence Day",
  since: "0.2.6",
  about: "The Fourth of July is the national holiday of the United States. Towns hold a parade in the morning, families have a cookout in the afternoon, and fireworks start when it gets dark.",
  aka: ["Fourth of July", "July 4th"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["usa"],
  date: DATE.fixed(7, 4),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" }, // the parade, with snow caps too
    caps: true,
    actor: { name: "the drummer of the parade", select: '[data-sf-actor="drummer"]' },
    decor: { name: "the red, white and blue bunting", id: "bunting", min: 1 },
  },
  internals: {
    ID_PAL, SPARK, COLOURS, FLAG, HAND_FLAG, KID1, KID2, DRUMMER, HORN, BIKE, ADULT, COOK, TABLE, BLANKET, PORCH, ROCKET, PLATE,
    ART, sprites, plan, wet, BURSTS, FLAP, pennants, burstBand, pennant, REACH, RADIUS, RINGS, SPARKS_PER_BURST, burstRadius, FLAG_AT, MOUTHS, marchLag, MARCH_GAP,
  },
});
} // end of the show's own code
}

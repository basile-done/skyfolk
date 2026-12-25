// Skyfolk 0.3.3, show file "pioneer-day-us": built from src/seasons/pioneer-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "pioneer-day-us";
export const helpers = ["diary","fireworks","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, breath, breather, castPass, cell, defineSeason, diaryMark, diaryOf, dots, fadeIn, fadeOut, firstBox, follow, frameHtml, fwBurst, fwGlow, fwRects, glowHtml, grid, hl, imgHtml, keepChoice, keepClear, lampsLit, lazyArt, line, out, padTo, pen, propLive, propSet, puff, px, routeVia, setFrame, sharedArt, shown, snowTop, stamp, steadyGlowHtml, walkOff, windOf } = K;
{ // the show's own code
// pioneer-day-us: Pioneer Day (Utah, 24 July): a family pulls a two-wheeled handcart; before dawn and at dawn it comes to a waiting float, in the morning it leads a parade, in the afternoon it stops by a rodeo arena, from dusk it is at a supper table under small far fireworks
//
// One day, no lead-up and no afterglow. Scenes by the sun's phase:
//   early      (small hours) two adults with a lantern pull the cart in beside
//              the bare float and stand.
//   gather     (dawn) the float carries its pennants; the family, the child
//              too, comes to it (only the child runs up if the adults were
//              seen arriving).
//   parade     (morning) one procession: the family with the handcart first,
//              then a drummer and a horn player, a float behind a horse, and
//              a covered wagon or a rider, turn about.
//   rodeo      (afternoon) a rider lopes along the rail of an arena; the
//              family stops beside it, the child waves, they go back.
//   supper     (dusk) they pull in beside a table and stay; two small blooms.
//   fireworks  (night) the table, the lamp, four small blooms, one at a time.
// Weather changes what the figures carry and how the pennants hang; in a
// storm no fireworks. The dress is the show's own plain drawing.

// ---- art
const PD_PAL = {
  ...PAL,
  h: "#d9b45a", q: "#2e2a2a", // straw hats; eyes
  H: "#7d8fa6", G: "#8a9a72", M: "#a86f55", // plain shirts
  S: "#6e5a6a", T: "#6d5a48", // skirt, trousers
  W: "#e6d3a8", // bundle and wagon cover
  t: "#2f9c95", // the float's skirt
  c: "#9a5a30", C: "#6e4020", m: "#3a2a20", // horses, the far horse, manes
  Y: "#fff2b0", F: "#e08a2e", // lamp light, orange pennant
};
const art = (frames, o = {}) => ({ frames, pal: PD_PAL, ...o });

// A grown-up (9 × 18) or a child (8 × 13), facing right. legs: 0–3 walk, "jump"
// or "stand"; arm: "fwd" (on the shaft or the load), "down", "up".
const HEAD = ["..hhhhh..", "..hhhhh..", "hhhhhhhhh", "...bss...", "...bsqs..", "....ss..."];
const LEGS = {
  skirt: {
    wide: ["..SSSSS..", ".SSSSSSS.", "..k...k..", ".kk...kk."],
    pass: ["..SSSSS..", "..SSSSS..", "....kk...", "....kkk.."],
    jump: ["..SSSSS..", ".SSSSSSS.", "..kk.kk..", "........."],
  },
  trousers: {
    wide: ["..TT.TT..", ".TT...TT.", ".TT...TT.", "kkk...kkk"],
    pass: ["...TTT...", "...TTT...", "...TTT...", "...kkkk.."],
    jump: ["..TT.TT..", "..TT.TT..", "..kk.kk..", "........."],
  },
};
const ARMS = {
  fwd: [[6, 8, "H"], [7, 9, "s"], [8, 9, "s"]],
  down: [[2, 10, "s"], [6, 10, "s"]],
  up: [[7, 7, "H"], [7, 6, "H"], [8, 5, "s"], [8, 4, "s"]],
};
const legKind = (leg) => (leg === "jump" ? "jump" : leg === "stand" || leg % 2 ? "pass" : "wide");
function adult(shirt, lower, leg, arm = "down") {
  const skirt = lower === "skirt";
  const body = ["...CCC...", "..CCCCC..", "..CCCCC..", "..CCCCC..", "..CCCCC..", skirt ? "..SSSSS.." : "..TTTTT..", skirt ? "..SSSSS.." : "..TTTTT..", skirt ? ".SSSSSSS." : "...TTT..."];
  const rows = [...HEAD, ...body, ...LEGS[lower][legKind(leg)]];
  return dots(rows, ARMS[arm]).map((r) => r.replace(/[CH]/g, shirt));
}
const CHILD_HEAD = ["..hhhh..", "hhhhhhhh", "..bsss..", "..bsqs..", "...ss..."];
const CHILD_LEGS = {
  wide: ["..TTTT..", "..T..T..", ".kk..kk."],
  pass: ["..TTTT..", "...TT...", "...kkk.."],
  jump: ["..TTTT..", ".kk..kk.", "........"],
};
function child(leg, wave = false) {
  const rows = [...CHILD_HEAD, "..MMMM..", ".MMMMMM.", wave ? "..MMMM.." : ".sMMMMs.", "..MMMM..", "..TTTT..", ...CHILD_LEGS[legKind(leg)]].slice(0, 13);
  return wave ? dots(rows, [[6, 5, "M"], [7, 4, "s"], [7, 3, "s"]]) : rows;
}

// The handcart group, one sprite: the child behind, a grown-up pushing, the
// cart and its bundle, a grown-up between the shafts. Frames: 0–3 walk, 4
// jump, 5 a hand on the bundle, 6 stand, 7 the child waves, 8 all wave.
const CART_W = 49, CART_H = 20;
const CART_AT = { child: 0, pusher: 8, puller: 40, wheel: [21, 8], lantern: [36, 7] };
function cartLoad() {
  const g = grid(CART_W, CART_H), [P, H] = pen(g);
  for (const [x0, x1, y] of [[23, 30, 5], [21, 32, 6], [20, 33, 7], [19, 34, 8], [19, 34, 9], [19, 34, 10]]) H(x0, x1, y, "W");
  for (let y = 5; y <= 10; y++) P(26, y, "a");
  H(17, 36, 11, "a");
  H(17, 36, 12, "l"); H(17, 36, 13, "l"); H(17, 36, 14, "a");
  H(37, 47, 11, "a");
  return out(g);
}
const LANTERN = ["kk", "YY", "yy", "kk"];
function cartFrame(f, withChild) {
  const leg = f < 4 ? f : f === 4 ? "jump" : "stand";
  let g = cartLoad();
  g = stamp(g, adult("G", "trousers", leg, f === 8 ? "up" : "fwd"), CART_AT.pusher, 2);
  g = stamp(g, adult("H", "skirt", leg, f === 8 ? "up" : "fwd"), CART_AT.puller, 2);
  if (withChild) g = stamp(g, child(leg, f === 7 || f === 8), CART_AT.child, 7);
  else g = stamp(g, LANTERN, ...CART_AT.lantern);
  if (f === 5) g = dots(g, [[16, 9, "s"], [17, 8, "s"], [18, 8, "s"]]);
  return g;
}
const CART = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((f) => cartFrame(f, true));
const CART_EARLY = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((f) => cartFrame(f, false));
const CHILD = [0, 1, 2, 3, "jump", "stand", "stand"].map((leg) => padTo(child(leg), 8));

// A spoked wheel d × d.
function wheel(d) {
  const g = grid(d, d), [P] = pen(g), r = (d - 1) / 2;
  for (let y = 0; y < d; y++) for (let x = 0; x < d; x++) {
    const dist = Math.hypot(x - r, y - r), dx = x - r, dy = y - r;
    if (dist <= r + 0.3 && dist > r - 1) P(x, y, "a");
    else if (dist < r && (Math.abs(dx) < 0.6 || Math.abs(dy) < 0.6 || Math.abs(Math.abs(dx) - Math.abs(dy)) < 0.4)) P(x, y, "l");
    if (dist < 1.2) P(x, y, "k");
  }
  return out(g);
}

// A horse in profile (18 × 13), legs: 0–3 walk, "stand". Its eye is "k", not
// the people's "q": no glasses or breath on a horse.
const HORSE_TOP = [
  "..............cc..", ".............mccc.", "............mccckc", "............mccccc",
  "..mmccccccccccc...", ".mmcccccccccccc...", ".m.cccccccccccc...", ".m.ccccccccccc....",
];
const HORSE_LEGS = {
  wide: ["...cc.....cc......", "..c..c...c..c.....", "..c..c...c..c.....", ".c....c.c....c....", ".k....k.k....k...."],
  pass: ["...cc.....cc......", "...cc.....cc......", "...cc.....cc......", "...cc.....cc......", "...kk.....kk......"],
};
const horse = (leg) => [...HORSE_TOP, ...HORSE_LEGS[leg === "stand" || leg % 2 ? "pass" : "wide"]];
const farHorse = (leg) => horse(leg).map((r) => r.replace(/c/g, "C"));
const WALK = [0, 1, 2, 3, "jump", "stand", "stand"];

// A drummer and a horn player (12 × 18).
const band = (which) => WALK.map((leg) => {
  const base = padTo(adult(which === "drum" ? "H" : "G", "trousers", leg, "fwd"), 12);
  return which === "drum"
    ? stamp(base, ["WWWW", "rrrr", "rrrr", "WWWW"], 7, 8)
    : dots(base, [[7, 5, "y"], [8, 5, "y"], [9, 5, "y"], [10, 4, "y"], [10, 5, "y"], [10, 6, "y"], [11, 3, "y"], [11, 7, "y"]]);
});
const DRUMMER = band("drum"), HORN = band("horn");

// A rider on a horse (18 × 20).
const RIDER_TOP = ["...hhhhh...", "...hhhhh...", ".hhhhhhhhh.", "....bss....", "....bsqs...", ".....ss....", "....MMM....", "...MMMMM...", "...MMMMMss.", "...MMMM....", "...TTTTT...", ".....TT....", ".....TT....", ".....kk...."];
const rider = (leg) => stamp(stamp(blank(18, 20), horse(leg), 0, 7), RIDER_TOP, 1, 0);
const RIDER = WALK.map(rider);
const LOPE = [rider(0), rider(1)];

// The float: a low platform with a fringed skirt, a small white-topped hill
// and, once it is dressed, a pennant pole; a child on it from dawn. Drawn
// behind a horse in the parade.
const FLOAT_W = 30, FLOAT_H = 24;
const FLOAT_AT = { wheels: [[2, 18], [22, 18]], pennants: [[3, 3], [3, 7]], child: 19 };
function floatRows(dressed, onIt) {
  const g = grid(FLOAT_W, FLOAT_H), [P, H, V] = pen(g);
  for (let i = 0; i < 7; i++) H(11 - i, 11 + i, 8 + i, i < 3 ? "n" : "e");
  H(0, 29, 15, "l");
  for (let y = 16; y <= 19; y++) H(0, 29, y, "t");
  for (let x = 0; x < FLOAT_W; x += 2) P(x, 20, "y");
  if (dressed) V(3, 3, 14, "a");
  let rows = out(g);
  if (onIt) rows = stamp(rows, child("stand", true), FLOAT_AT.child, 2);
  return rows;
}
const floatRig = (leg) => {
  let g = stamp(blank(50, FLOAT_H), floatRows(true, true), 0, 0);
  g = dots(g, [[30, 17, "a"], [31, 17, "a"], [32, 17, "a"], [33, 17, "a"]]);
  return stamp(g, horse(leg), 31, FLOAT_H - 13);
};
const FLOAT_RIG = WALK.map(floatRig);
const FLOAT_SET = [floatRows(false, false), floatRows(true, true)];
const PENNANT = ["xxxxx.", "xxxxxx", "xxx..."];
const pennantRows = (c) => [PENNANT.map((r) => r.replace(/x/g, c))];

// The covered wagon behind two horses.
const WAGON_W = 49, WAGON_H = 22;
const WAGON_AT = { wheels: [[2, 14], [17, 14]] };
function wagonRows(leg) {
  const g = grid(WAGON_W, WAGON_H), [, H] = pen(g);
  for (const [x0, x1, y] of [[6, 19, 0], [3, 22, 1], [2, 23, 2], [1, 24, 3]]) H(x0, x1, y, "W");
  for (let y = 4; y <= 11; y++) H(1, 24, y, "W");
  for (let y = 2; y <= 11; y++) for (const x of [7, 13, 19]) g[y][x] = "l";
  for (let y = 12; y <= 16; y++) H(0, 26, y, y === 12 ? "a" : "b");
  H(27, 33, 15, "a");
  const rows = stamp(out(g), farHorse(leg), 31, WAGON_H - 15);
  return stamp(rows, horse(leg), 27, WAGON_H - 13);
}
const WAGON = WALK.map(wagonRows);

// The supper table (34 × 22): two grown-ups and a child seated behind it, a
// lamp on it. Frame 0 eating, frame 1 the child waves.
const TABLE_W = 34, TABLE_H = 22;
function tableRows(wave) {
  let g = blank(TABLE_W, TABLE_H);
  g = stamp(g, adult("H", "skirt", "stand", "down").slice(0, 11), 0, 3);
  g = stamp(g, adult("G", "trousers", "stand", "down").slice(0, 11), 24, 3);
  g = stamp(g, child("stand", wave).slice(0, 9), 14, 6);
  const c = g.map((r) => [...r]), [P, H, V] = pen(c);
  H(2, 31, 13, "n"); H(2, 31, 14, "n"); H(2, 31, 15, "w");
  V(4, 16, 21, "a"); V(29, 16, 21, "a"); V(1, 17, 21, "l"); V(32, 17, 21, "l"); H(1, 6, 17, "l"); H(27, 32, 17, "l");
  H(10, 12, 8, "k"); for (let y = 9; y <= 11; y++) H(10, 12, y, y === 10 ? "Y" : "y"); H(10, 12, 12, "k"); P(11, 7, "k");
  return out(c);
}
const TABLE = [tableRows(false), tableRows(true)];
const BROLLY = ["..........rrrrrrrrrr..........", "......rrrrrrrrrrrrrrrrrr......", "...rrrrrrrrrrrrrrrrrrrrrrrr...", ".rrrrrrrrrrrrrrrrrrrrrrrrrrrr.", "rr..rr..rr..rr..rr..rr..rr..rr"];

// The arena's post-and-rail fence (56 × 12).
const FENCE_W = 56, FENCE_H = 12;
function fenceRows() {
  const g = grid(FENCE_W, FENCE_H), [, H, V] = pen(g);
  H(0, 55, 3, "l"); H(0, 55, 7, "l");
  for (const x of [0, 13, 27, 41, 54]) { V(x, 0, 11, "a"); V(x + 1, 0, 11, "l"); }
  return out(g);
}
const FENCE = [fenceRows()];

// Overlays and places read off the pictures: snow on the top pixel of every
// column that is a hat, the bundle, the drum's head, the cover or the float's
// hill ("hWn"), each figure of a group its own; dark glasses over every eye
// ("q"). A sprite with nothing to snow on or no eyes has no such overlay.
const SNOWS_ON = "hWn";
const snowOn = (frames) => snowTop(frames, { maxRow: 99, skip: [...new Set(frames.flat().join(""))].filter((c) => c !== "." && !SNOWS_ON.includes(c)).join("") });
const eyes = (rows) => rows.flatMap((r, y) => [...r].flatMap((ch, x) => (ch === "q" ? [[x, y]] : [])));
const glasses = (frames) => frames.map((f) => {
  const g = grid(f[0].length + 2, f.length + 2);
  for (const [x, y] of eyes(f)) hl(g, x, x + 2, y + 1, "k");
  return out(g);
});
const PEOPLE = { cart: CART, cartEarly: CART_EARLY, child: CHILD, drummer: DRUMMER, horn: HORN, rider: RIDER, lope: LOPE, floatRig: FLOAT_RIG, floatSet: FLOAT_SET, wagon: WAGON, table: TABLE };
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).flatMap(([k, f]) => [
    [k, art(f)],
    ...(f.some((r) => r.some((row) => /[hWn]/.test(row))) ? [[`${k}Snow`, art(snowOn(f), { ring: false })]] : []),
    ...(f.some((r) => eyes(r).length) ? [[`${k}Shades`, art(glasses(f), { ring: false })]] : []),
  ])),
  wheelBig: art([wheel(12)]), wheelMid: art([wheel(8)]), wheelSmall: art([wheel(6)]),
  penY: art(pennantRows("y")), penF: art(pennantRows("F")),
  fence: art(FENCE), brolly: art([BROLLY]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SCENES = ["early", "gather", "parade", "rodeo", "supper", "fireworks"]; // by cell(ctx)
const SETS = { early: "float", gather: "float", parade: null, rodeo: "arena", supper: "table", fireworks: "table" };
const SET_W = { float: (FLOAT_W + 2) * 2, arena: (FENCE_W + 2) * 2, table: (TABLE_W + 2) * 2 };
const GAP = 8, CART_PX = (CART_W + 2) * 2;
// st: what the date has seen (atFloat, childAtFloat, atSupper).
function plan(ctx, st = {}) {
  const scene = SCENES[cell(ctx)], set = SETS[scene];
  const arrived = set === "float" ? !!st.atFloat : set === "table" ? !!st.atSupper : false;
  return {
    scene, set, arrived,
    child: scene !== "early" && (scene !== "gather" || !arrived || !!st.childAtFloat),
    childComes: scene === "gather" && arrived && !st.childAtFloat,
    dressed: scene !== "early",
    blooms: scene === "supper" ? bloomCount(ctx, 2) : scene === "fireworks" ? bloomCount(ctx, 4) : 0,
    lamp: lampsLit(ctx),
  };
}
// Blooms of one sequence: none in wild weather, half as many in rain.
const bloomCount = (ctx, n) => (ctx.family === "storm" || ctx.family === "exceptional" ? 0 : ctx.family === "rain" ? n / 2 : n);
// The side of the decoration box the handcart's place is on: the side with
// more card beyond the box.
const slotSide = (card, x, w) => (card.r - (x + w) >= x - card.l ? "R" : "L");
// The ms after the leader at which each of a procession starts, so that
// neighbours keep 12 px between them at one speed. ws: their widths (px).
const lags = (ws, speed) => ws.reduce((l, w, i) => (i ? [...l, l[i - 1] + (((ws[i - 1] + w) / 2 + 12) / speed) * 1000] : l), [0]);
const PARADE_SPEED = 55;
// The procession of pass n: the wagon and the rider take turns at its end.
const paradeKinds = (n) => ["cart", "drummer", "horn", "floatRig", n % 2 ? "wagon" : "rider"];
// Along the bottom edge of a screen vw wide: one starting point off screen
// for all (lags holds for one shared start) and one end, from side.
function edgeLine(ws, side, vw) {
  const pad = Math.max(...ws) / 2 + 4;
  return side > 0 ? { from: -pad, to: vw + pad } : { from: vw + pad, to: -pad };
}

// ---- what a figure or a group wears
// Where each head is, for its umbrella: [art x, the umbrella's top in px];
// the child in the handcart group stands 5 art px lower than the grown-ups,
// and its umbrella is drawn first, behind theirs.
const GROWN = [[CART_AT.pusher + 4, -20], [CART_AT.puller + 4, -20]];
const HEADS = { cart: [[CART_AT.child + 3, -10], ...GROWN], cartEarly: GROWN, child: [[3, -20]], drummer: [[4, -20]], horn: [[4, -20]], rider: [[6, -20]] };
const mouthsOf = (kind) => {
  const rows = PEOPLE[kind][Math.min(6, PEOPLE[kind].length - 1)], w = (rows[0].length + 2) * 2;
  return eyes(rows).map(([x, y]) => [(x + 1) * 2 + 2 - w / 2, (y + 3) * 2]);
};
function dress(run, el, look, S, kind) {
  const acc = look.acc && S[kind + (look.acc === "snow" ? "Snow" : "Shades")];
  if (look.acc === "umbrella") for (const [hx, hy] of HEADS[kind] || []) run.wear(el, sharedArt().umbrella, (hx + 1) * 2 - 19, hy, "umbrella");
  else if (acc) run.wear(el, acc, null, null, look.acc);
  const mouths = mouthsOf(kind);
  if (look.breath && mouths.length) follow(run, el, breather(run, mouths, { every: 900 }), 150);
}
// Wheels pinned on actor el, turning as far as they roll (the sprite is
// mirrored with its actor, so forward is always clockwise).
function wheels(run, el, sp, list, o = {}) {
  const imgs = list.map(([x, y]) => run.wear(el, sp, x * 2, y * 2, "wheel"));
  let last = null, dist = 0, n = 0;
  follow(run, el, (p) => {
    const step = last == null ? 0 : Math.abs(p.x - last);
    last = p.x;
    if (step > 60) return;
    dist += step;
    const deg = (dist / (Math.PI * (sp.w - 4))) * 360;
    for (const img of imgs) img.style.transform = `rotate(${Math.round(deg)}deg)`;
    if (o.dust && step > 2 && ++n % 7 === 0) puff(run, p.x - p.d * (p.w / 4), p.y, { n: 3, spread: 10, colour: "#c9a878", ms: 600, fixed: "sfFixed" in el.dataset });
  }, 80);
}
// Pennants on their pole, stirring with the wind, in step with the page's
// clock (pennants drawn anew go on where the last ones were).
function flutter(run, imgs, wind) {
  const deg = [1, 4, 12, 18][wind], ms = [2400, 1500, 600, 420][wind], droop = wind ? 0 : 60;
  imgs.forEach((img, i) => {
    img.style.transformOrigin = "0 50%";
    const t = ms + i * 90;
    run.fx(img, [{ transform: `rotate(${droop - deg}deg)` }, { transform: `rotate(${droop + deg}deg)` }], { duration: t, iterations: Infinity, direction: "alternate", easing: "ease-in-out", delay: -((document.timeline.currentTime || 0) % (2 * t)) });
  });
}

// ---- the things standing on a card
// Can the family stand on this card (a stand-in card of one row cannot)?
const standable = (run, card) => DECOR.forPass(run.owner).some((k) => k.el === card.el && k.room >= 56);
// One decoration: the float, the arena or the table, with a place beside it
// (on the side of its card with more room) where the handcart stands.
function setDecoration(run, S, id, p) {
  const umbrella = LOOKS.of(run.ctx()).acc === "umbrella";
  const setW = SET_W[id], full = setW + GAP + CART_PX;
  const wide = DECOR.forPass(run.owner).some((c) => c.room >= 56 && c.width >= full + 8);
  const w = wide ? full : setW, h = id === "table" ? (TABLE_H + 2) * 2 + (umbrella ? 16 : 0) : (FLOAT_H + 2) * 2 + (umbrella ? 16 : 0);
  return run.decorate({
    id, zone: "top-right", w, h, inset: 8, sink: 2,
    data: { cards: new Set(), parked: p.arrived, child: p.child, dressed: p.dressed, side: "L", f: 6 },
    pick: (cards, d) => keepChoice(cards, d.data.cards, 1, (c) => c.width >= w + 8),
    keep: () => plan(run.ctx()).set === id,
    draw: (box) => drawSet(run, S, id, box),
    grow: fadeIn, leave: fadeOut,
  });
}
function drawSet(run, S, id, box) {
  const D = box.data, ctx = box.ctx || run.ctx(), look = LOOKS.of(ctx), slot = box.w >= SET_W[id] + GAP + CART_PX;
  D.side = slotSide(box.card, box.x, box.w);
  const setX = slot && D.side === "L" ? CART_PX + GAP : 0, H = box.h;
  // a picture that changes with the pose names its sprite (data-sp): showPose
  const frame = (k, f, x, y, cls) => (S[k] ? frameHtml(S[k], f, x, y, cls ? { cls, attrs: `data-sp="${k}"` } : {}) : "");
  const over = (kind, f, x, y, cls) => (look.acc === "snow" || look.acc === "shades" ? frame(kind + (look.acc === "snow" ? "Snow" : "Shades"), f, x, y, cls) : "");
  let html = "";
  if (id === "float") {
    const f = D.dressed ? 1 : 0, y = H - S.floatSet.h;
    html += frameHtml(S.floatSet, f, setX, y) + over("floatSet", f, setX, y);
    for (const [x, wy] of FLOAT_AT.wheels) html += imgHtml(S.wheelSmall, setX + x * 2, y + wy * 2);
    if (D.dressed) FLOAT_AT.pennants.forEach(([x, py], i) => { html += imgHtml([S.penY, S.penF][i], setX + (x + 1) * 2, y + py * 2, { cls: "pennant" }); });
  } else if (id === "arena") {
    const y = H - S.lope.h - 6;
    html += `<div class="rider" style="position:absolute;left:${setX + 4}px;top:${y}px;width:${S.lope.w}px;height:${S.lope.h}px">${frameHtml(S.lope, 0, 0, 0)}${over("lope", 0, 0, 0)}${look.acc === "umbrella" ? imgHtml(sharedArt().umbrella, 14 - 19, -18, { cls: "umbrella" }) : ""}</div>`;
    html += imgHtml(S.fence, setX, H - S.fence.h);
  } else {
    const y = H - S.table.h, f = tableFrame(D.f);
    if (look.acc === "umbrella") html += `<div style="position:absolute;left:${setX + 35}px;top:${y - 8}px;width:2px;height:${S.table.h}px;background:#6a4a2a"></div>`;
    html += frame("table", f, setX, y, "tbl") + over("table", f, setX, y, "tbl");
    if (look.acc === "umbrella") html += imgHtml(S.brolly, setX + 4, y - 14, { cls: "brolly" });
    if (plan(ctx).lamp) html += steadyGlowHtml(44, setX + 24, y + 21, { opacity: 0.8 });
  }
  if (slot && D.parked && standable(run, box.card)) {
    const kind = D.child ? "cart" : "cartEarly", sp = S[kind], x = D.side === "L" ? 0 : SET_W[id] + GAP;
    let g = frame(kind, D.f, 0, 0, "pose") + over(kind, D.f, 0, 0, "pose");
    g += imgHtml(S.wheelBig, CART_AT.wheel[0] * 2, CART_AT.wheel[1] * 2);
    if (look.acc === "umbrella") for (const [hx, hy] of HEADS[kind]) g += imgHtml(sharedArt().umbrella, (hx + 1) * 2 - 19, hy, { cls: "umbrella" });
    if (!D.child && look.glow) g += inStep(glowHtml(56, (CART_AT.lantern[0] + 2) * 2, (CART_AT.lantern[1] + 3) * 2), GLOW_MS);
    // mirrored when the set is on its left, so that it faces it
    html += `<div class="parked" data-child="${D.child ? 1 : 0}" style="position:absolute;left:${x}px;top:${H - sp.h}px;width:${sp.w}px;height:${sp.h}px;${D.side === "R" ? "transform:scaleX(-1)" : ""}">${g}</div>`;
  }
  box.el.innerHTML = html;
  if (id === "float") flutter(run, box.el.querySelectorAll("img.pennant"), windOf(ctx));
  if (id === "arena") lope(run, S, box.el.querySelector(".rider"));
}
// The table's frame for a pose of the group: the child waves with it.
const tableFrame = (f) => (f === 7 || f === 8 ? 1 : 0);
// A pose of the parked group (and the table's child): only the frames
// change, nothing is drawn anew, so the lantern's glow and the pennants go
// on as they were (a redraw would start them again).
function showPose(S, d, f) {
  if (!propLive(d) || d.data.f === f) return;
  d.data.f = f;
  for (const box of d.boxes.values()) for (const el of box.el.querySelectorAll("[data-sp]")) setFrame(el, S[el.dataset.sp], el.classList.contains("tbl") ? tableFrame(f) : f);
}
// A breathing glow (the decor layer's, GLOW_MS long) in step with the page's
// clock, so that one drawn anew (a scroll, the child joining) goes on where
// the last one was.
const GLOW_MS = 2600;
const inStep = (html, ms) => html.replace('style="', `style="animation-delay:-${Math.round((document.timeline.currentTime || 0) % ms)}ms;`);
// The rider lopes to and fro along the rail, turning at each end.
function lope(run, S, el) {
  const far = SET_W.arena - S.lope.w - 8, to = (x, d) => ({ transform: `translateX(${x}px) scaleX(${d})` });
  run.loop(el.querySelector("img"), S.lope.w, 640, 2);
  run.fx(el, [to(0, 1), { ...to(far, 1), offset: 0.48 }, { ...to(far, -1), offset: 0.5 }, { ...to(0, -1), offset: 0.98 }, to(0, 1)],
    { duration: 7000, iterations: Infinity, delay: -((document.timeline.currentTime || 0) % 7000) });
}
// The breath of those who stand in a decoration, while it is shown.
function setLife(run, d, id) {
  let n = 0;
  const tick = () => {
    if (d.dead || run.dead) return;
    const look = LOOKS.of(run.ctx());
    if (DECOR.state === "shown") for (const box of d.boxes.values()) {
      const at = [], left = box.data.side === "L" && box.w > SET_W[id];
      if (id === "table") { const x = box.x + (left ? CART_PX + GAP : 0); at.push([x + 16, box.y + box.h - 30], [x + 62, box.y + box.h - 30]); }
      const el = box.el.querySelector(".parked");
      if (el) {
        const mid = box.x + parseFloat(el.style.left) + CART_PX / 2, top = box.y + box.h - el.offsetHeight, d = box.data.side === "R" ? -1 : 1;
        for (const [mx, my] of mouthsOf(box.data.child ? "cart" : "cartEarly")) at.push([mid + d * mx, top + my]);
      }
      if (!at.length) continue;
      const [x, y] = at[n % at.length];
      if (look.breath) breath(run, x, y, { parent: d.g });
    }
    n++;
    run.later(900, tick);
  };
  tick();
}

// ---- walkers
// An actor of the handcart group.
const FAMILY = { name: "cart" };
function cartActor(run, C, S, look, kind) {
  return C.actor(S[kind], FAMILY.name, {
    cycle: 620,
    dress: (el) => {
      dress(run, el, look, S, kind);
      wheels(run, el, S.wheelBig, [CART_AT.wheel], { dust: look.acc !== "umbrella" && look.acc !== "snow" });
      if (kind === "cartEarly" && look.glow) run.glow(el, 56, (CART_AT.lantern[0] + 2) * 2, (CART_AT.lantern[1] + 3) * 2);
    },
  });
}
// Onto the leg (or along the bottom edge) from x0 to x1: dropped in at x0 and
// walked, or dropped straight in at x1 when there is no way to walk.
async function comeIn(C, a, leg, x0, x1, d) {
  if (!leg) { C.place(a, x0, innerHeight - 2, d); return C.walk(a, null, x1); }
  if ((x1 - x0) * d < 30) return C.drop(a, leg, x1, d);
  return (await C.drop(a, leg, x0, d)) && C.walk(a, leg, x1);
}
// Poses one after another: [[frame, ms], …], set(frame) doing each.
async function poses(set, wait, list) {
  for (const [f, ms] of list) if (!set(f) || !(await wait(ms))) return false;
  return true;
}

// The morning: the procession.
async function parade(run, ctx, side) {
  const S = sprites(), look = LOOKS.of(ctx), speed = PARADE_SPEED * (look.hurry ? LOOKS.HURRY : 1);
  const kinds = paradeKinds(run.pass);
  const legs = routeVia(run, { max: 2, side, pad: CART_PX / 2 + 6, room: 56 });
  await castPass(run, { legs, side, speed, stand: 6 }, async (C) => {
    const make = (kind) => (kind === "cart" ? cartActor(run, C, S, look, "cart") : C.actor(S[kind], kind, {
      cycle: 640,
      dress: (el) => {
        if (kind !== "floatRig" && kind !== "wagon") return dress(run, el, look, S, kind);
        const over = (look.acc === "snow" || look.acc === "shades") && S[kind + (look.acc === "snow" ? "Snow" : "Shades")];
        if (over) run.wear(el, over, null, null, look.acc);
        if (kind === "wagon") return wheels(run, el, S.wheelMid, WAGON_AT.wheels);
        wheels(run, el, S.wheelSmall, FLOAT_AT.wheels);
        flutter(run, FLOAT_AT.pennants.map(([x, y], i) => run.wear(el, [S.penY, S.penF][i], (x + 1) * 2, y * 2, "pennant")), windOf(ctx));
      },
    }));
    const ws = kinds.map((kind) => S[kind].w), start = lags(ws, speed), line = edgeLine(ws, side, innerWidth);
    await Promise.all(kinds.map(async (kind, i) => {
      if (!(await C.wait(start[i]))) return false;
      const a = make(kind);
      if (legs) return walkOff(C, legs, { a });
      // along the bottom edge all start from one point, so that the lags hold
      C.place(a, line.from, innerHeight - 2, side);
      return C.walk(a, null, line.to);
    }));
  });
}

// Where the handcart's place beside the set is, and the card to walk there on.
function slotOf(run, d, id) {
  const box = propLive(d) && firstBox(d);
  if (!box || box.w < SET_W[id] + GAP + CART_PX) return null;
  const c = DECOR.forPass(run.owner).find((k) => k.el === box.card.el && k.room >= 56);
  if (!c) return null;
  const side = slotSide(box.card, box.x, box.w), left = box.x + (side === "L" ? 0 : SET_W[id] + GAP);
  return { c, left, x: left + CART_PX / 2, dir: side === "L" ? 1 : -1, from: side === "L" ? c.l + CART_PX / 2 + 2 : c.r - CART_PX / 2 - 2, leg: { c, x0: c.l, x1: c.r, y: c.top - (c.cap ? 2 : 0) } };
}

// The family comes to the set and stays; on later turns it is there.
async function gathering(run, ctx, S, d, p, D) {
  const look = LOOKS.of(ctx), slot = slotOf(run, d, p.set), kind = p.child ? "cart" : "cartEarly";
  const speed = 45 * (look.hurry ? LOOKS.HURRY : 1), mark = p.set === "float" ? "atFloat" : "atSupper";
  const seen = (child = p.child) => {
    diaryMark(D, mark);
    if (p.set === "float" && child) diaryMark(D, "childAtFloat");
  };
  if (!slot) {
    // the family is on the bottom edge: never parked in the set's box as well
    if (d && d.data.parked) { d.data.parked = false; DECOR.redraw(d); }
    return bottomGathering(run, ctx, S, p, seen);
  }
  const stands = (child) => {
    if (d.data.parked && d.data.child === child) return;
    Object.assign(d.data, { parked: true, child, f: 6 });
    DECOR.redraw(d);
  };
  if (!p.arrived) {
    if (d.data.parked) { d.data.parked = false; DECOR.redraw(d); }
    await castPass(run, { legs: [slot.leg], speed, stand: 6 }, async (C) => {
      const a = cartActor(run, C, S, look, kind);
      if (!(await comeIn(C, a, slot.leg, slot.from, slot.x, slot.dir))) return;
      seen();
      stands(p.child);
      await C.wait(80); // the standing picture is up before the walker goes
    });
  } else if (p.childComes) {
    stands(false);
    await castPass(run, { legs: [slot.leg], speed: 80, stand: 6 }, async (C) => {
      const a = C.actor(S.child, "child", { dress: (el) => dress(run, el, look, S, "child") });
      const at = (CART_AT.child + 5) * 2, x = slot.left + (slot.dir > 0 ? at : CART_PX - at);
      const from = slot.dir > 0 ? slot.c.l + a.w / 2 + 2 : slot.c.r - a.w / 2 - 2;
      if (!(await comeIn(C, a, slot.leg, from, x, slot.dir))) return;
      diaryMark(D, "childAtFloat");
      stands(true);
      await C.wait(80);
    });
  } else stands(p.child);
  if (run.dead || run.halted) return false;
  const beats = p.scene === "early" ? [[5, 2200], [6, 3000], [5, 2200], [6, 3000]] : [[7, 1800], [6, 1600], [5, 2000], [6, 1600], [7, 1800], [6, 1500]];
  const set = (f) => { showPose(S, d, f); return !d.dead && !run.halted; };
  await Promise.all([poses(set, (ms) => run.sleep(ms), beats), p.blooms ? blooms(run, ctx, p.blooms, [d]) : true]);
}
// No place beside the set (no cards, one row, narrow cards): along the bottom
// edge to the middle, and there for a while, then faded out (the next
// sequence fades it in there again). At dawn after the small hours the
// child is with them: there is no place for it to run up to.
async function bottomGathering(run, ctx, S, p, seen) {
  const look = LOOKS.of(ctx), child = bottomChild(p), kind = child ? "cart" : "cartEarly", speed = 70 * (look.hurry ? LOOKS.HURRY : 1);
  await castPass(run, { legs: null, speed, stand: 6 }, async (C) => {
    const a = cartActor(run, C, S, look, kind), x = innerWidth / 2, y = innerHeight - 2;
    const fade = (o0, o1) => C.move(a.el, [{ ...C.at(a, x, y), opacity: o0 }, { ...C.at(a, x, y), opacity: o1 }], 500);
    if (p.arrived) {
      C.place(a, x, y, 1);
      C.pose(a, 6);
      if (!(await fade(0, 1))) return;
    } else if (!(await comeIn(C, a, null, -a.w / 2, x, 1))) return;
    seen(child);
    const set = (f) => { C.pose(a, f); return !C.halted; };
    await Promise.all([poses(set, C.wait, [[7, 1800], [6, 1600], [5, 2000], [6, 2500]]), p.blooms ? blooms(run, ctx, p.blooms, [a.el]) : true]);
    if (!C.halted) await fade(1, 0);
  });
}
// Is the child with the group on the bottom edge?
const bottomChild = (p) => p.child || p.childComes;

// The afternoon: the family passes by, stops at the rail, waves, goes back.
async function rodeo(run, ctx, S, d) {
  const look = LOOKS.of(ctx), slot = slotOf(run, d, "arena"), speed = 45 * (look.hurry ? LOOKS.HURRY : 1);
  if (slot) {
    await castPass(run, { legs: [slot.leg], speed, stand: 6 }, async (C) => {
      const a = cartActor(run, C, S, look, "cart");
      if (!(await comeIn(C, a, slot.leg, slot.from, slot.x, slot.dir))) return;
      if (!(await poses((f) => { C.pose(a, f); return !C.halted; }, C.wait, [[7, 2200], [8, 2000], [6, 1200], [7, 2000]]))) return;
      if ((slot.x - slot.from) * slot.dir >= 30 && !(await C.walk(a, slot.leg, slot.from))) return;
      await C.exit(a, -slot.dir);
    });
    return;
  }
  const noArena = !(propLive(d) && firstBox(d));
  await castPass(run, { legs: null, speed: 70, stand: 6 }, async (C) => {
    const a = cartActor(run, C, S, look, "cart");
    const go = (m) => comeIn(C, m, null, -m.w / 2 - 4, innerWidth + m.w / 2 + 4, 1);
    // with no arena to stand at, the rider comes by after them
    const later = async () => (await C.wait(lags([a.w, S.rider.w], 70)[1] + 600)) && go(C.actor(S.rider, "rider", { cycle: 420, dress: (el) => dress(run, el, look, S, "rider") }));
    await Promise.all([go(a), noArena ? later() : true]);
  });
}

// ---- fireworks: small, far off, one bloom at a time, over nobody
const BLOOMS = [["#e8423f", "#ffc94a"], ["#4aa3e8", "#9ad0ff"], ["#3fae5a", "#ffc94a"], ["#e08a2e", "#ffc94a"]];
const BLOOM_R = 30;
// Is a bloom at (x, y), its fall included, clear of rect q?
const bloomClear = (x, y, q) => x + BLOOM_R + 8 <= q.l || x - BLOOM_R - 8 >= q.r || y + BLOOM_R + 18 <= q.t || y - BLOOM_R - 8 >= q.b;
// Where a bloom opens: a spot in the band under the strip (K: keepClear's)
// on a screen vw × vh, clear of every rect in avoid; null after 12 tries.
function bloomSpot(K, avoid, vw, vh, rnd = Math.random) {
  for (let t = 0; t < 12; t++) {
    const x = vw * (0.12 + rnd() * 0.76), y = K.y + BLOOM_R + 12 + rnd() * 60;
    if (y + BLOOM_R < Math.min(vh, K.floor) && avoid.every((q) => bloomClear(x, y, q))) return [x, y];
  }
  return null;
}
async function blooms(run, ctx, n, keepOff) {
  for (let i = 0; i < n; i++) {
    if (!(await run.sleep(i ? 500 : 1200))) return false;
    const at = bloomSpot(keepClear(run.owner), fwRects(keepOff, { pad: 16, up: 40 }), innerWidth, innerHeight);
    if (!at) continue;
    const colours = BLOOMS[i % BLOOMS.length];
    await (ctx.family === "fog" ? fwGlow(run, at[0], at[1], { colours })
      : fwBurst(run, at[0], at[1], { colours, shape: "ring", bloom: false, r: BLOOM_R, sparks: 16, droop: 10, ms: 2000 }));
    if (run.dead) return false;
  }
  return true;
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), D = diaryOf(run, "pioneerDate"), p = plan(ctx, D.st);
  run.pass = (run.pass || 0) + 1;
  const sets = run.pd || (run.pd = {});
  let d = null;
  if (!(await run.settle(1500))) return;
  if (p.set) {
    d = propLive(sets[p.set]);
    if (!d) { d = sets[p.set] = setDecoration(run, S, p.set, p); if (!d.dead) setLife(run, d, p.set); }
    propSet(run, d, { dressed: p.dressed }, false);
  }
  if (p.scene === "parade") await parade(run, ctx, run.pass % 2 ? 1 : -1);
  else {
    // the set's box is drawn (a new decoration is measured first), then the family comes
    // (no card can hold it: no wait)
    const can = p.set && DECOR.forDecor(run.owner).some((c) => c.width >= SET_W[p.set] + 8);
    for (let t = 0; t < 9 && can && propLive(d) && !firstBox(d); t++) if (!(await run.sleep(100))) return;
    if (p.scene === "rodeo") await rodeo(run, ctx, S, d);
    else await gathering(run, ctx, S, d, p, D);
  }
  await run.sleep(500);
}

defineSeason({
  id: "pioneer-day-us",
  name: "Pioneer Day",
  since: "0.3.4",
  cultures: ["usa"],
  date: DATE.fixed(7, 24),
  region: "Utah",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the family with the handcart", select: '[data-sf-actor="cart"]' },
  },
  internals: {
    ART, plan, bloomCount, slotSide, lags, paradeKinds, edgeLine, bottomChild, sprites, mouthsOf, SCENES, SETS, SET_W, CART_PX, GAP, CART, CART_EARLY, CART_AT, HEADS, BLOOMS, BLOOM_R, bloomClear, bloomSpot, PARADE_SPEED,
  },
});
} // end of the show's own code
}

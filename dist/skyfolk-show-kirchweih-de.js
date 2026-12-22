// Skyfolk 0.3.2, show file "kirchweih-de": built from src/seasons/kirchweih-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "kirchweih-de";
export const helpers = ["church","diary","props"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, blankFirst, byTop, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, firstBox, frameHtml, grid, hl, lampsLit, lazyArt, line, mirror, onCardEl, out, plainCross, propLive, propSet, px, setFrame, shadesOn, snowTop, stamp, tint, windOf } = K;
{ // the show's own code
// kirchweih-de: Kirchweih in Bavaria (the third Sunday of October and the Monday): the tree goes up on Saturday, couples dance round it, and on Monday evening the fair is "buried" in a plain crate
//
// Saturday: a trunk lies on trestles, gets its wreath at dawn and is pushed
// upright with poles, half in the morning, fully in the afternoon.
// Sunday: a watch by night, sweeping at dawn, couples gathering, in the
// afternoon the ring with a bunch of flowers passed on until an alarm clock
// rings, a slow ring by lamplight in the evening; a tower with a red and
// white cloth stands on another card.
// Monday: the ring by day, at dusk the mourners gather, in the evening the
// fair is "buried": a small crate is set at the foot of the tree, covered
// with leaves, patted, and everyone cheers up.
// Weather: under a roof's edge in rain, leaves through the ring in wind,
// snow on tree and heads; no weather cancels anything.

// ---- art
const KW_PAL = {
  ...PAL,
  c: "#e2c590", C: "#b8935c", // peeled trunk
  G: "#24522c", E: "#3f7f3a", q: "#6fae4f", // greens
  i: "#2f3f66", m: "#d8a22c", t: "#2f8f86", h: "#8a3f74", // clothes
  x: "#c98b3a", // a dry leaf
  p: "#b9ad96", // the tower's stone
};

// One person, 12 x 18, facing right. H hat or hair, J shirt or blouse, V
// waistcoat, L trousers, S skirt, k eyes and boots, n handkerchief.
const LEGS = [
  ["...LL..LL...", "..LL....LL..", ".LL......LL.", ".kk......kkk"],
  ["....LLLL....", "....LLLL....", "....LL......", "....kkk....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..kk.....kkk"],
  ["....LLLL....", ".....LLL....", ".....LL.....", ".....kkk...."],
];
const LEG_STAND = ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..kkk..kkk.."];
const LEG_APART = ["..LL....LL..", ".LL......LL.", ".kk......kk.", "............"];
function person(skirt, pose, step) {
  const g = grid(12, 18), H = (x0, x1, y, ch) => hl(g, x0, x1, y, ch), P = (x, y, ch) => px(g, x, y, ch);
  if (skirt) { H(4, 7, 0, "H"); H(3, 8, 1, "H"); P(3, 2, "H"); P(3, 3, "H"); P(3, 4, "H"); P(2, 4, "H"); } else { H(4, 7, 0, "H"); H(3, 9, 1, "H"); P(3, 2, "H"); }
  for (let y = 2; y <= 4; y++) H(4, 7, y, "s");
  P(6, 3, "k");
  for (let y = 5; y <= 10; y++) H(3, 8, y, "J");
  if (!skirt) for (let y = 6; y <= 9; y++) { H(3, 4, y, "V"); H(7, 8, y, "V"); }
  const legs = step != null ? LEGS[step] : pose === "jump" || pose === "slip" ? LEG_APART : LEG_STAND;
  if (skirt) {
    // the wide skirt, swinging a pixel with each step; her feet under it
    H(3, 8, 10, "S"); H(3, 8, 11, "S"); H(2, 9, 12, "S"); H(2, 9, 13, "S"); H(1, 10, 14, "S");
    if (step != null && step % 2 === 0) P(step ? 11 : 0, 14, "S");
    legs.slice(1, 3).forEach((r, i) => [...r].forEach((ch, x) => { if (ch !== ".") P(x, 15 + i, ch === "L" ? "s" : ch); }));
  } else legs.forEach((r, i) => [...r].forEach((ch, x) => { if (ch !== ".") P(x, 14 + i, ch); }));
  const down = (x) => { for (let y = 6; y <= 9; y++) P(x, y, "J"); P(x, 10, "s"); };
  const up = (x, x2) => { P(x, 6, "J"); P(x2, 5, "J"); P(x2, 4, "J"); P(x2, 3, "J"); P(x2, 2, "J"); P(x2, 1, "s"); };
  if (pose === "up" || pose === "jump") { up(2, 1); up(9, 10); }
  else if (pose === "push") { down(2); H(8, 10, 7, "J"); P(11, 7, "s"); H(8, 10, 8, "J"); P(11, 8, "s"); }
  else if (pose === "carry") { down(2); H(7, 9, 9, "J"); P(10, 9, "s"); }
  else if (pose === "sob") { down(2); P(9, 7, "J"); P(10, 6, "J"); P(10, 5, "s"); H(8, 10, 3, "n"); H(8, 11, 4, "n"); H(9, 11, 5, "n"); P(10, 6, "n"); }
  else if (pose === "clap") { down(2); H(8, 9, 7, "J"); P(10, 6, "s"); P(10, 7, "s"); }
  else if (pose === "slip") { H(0, 2, 6, "J"); P(0, 5, "s"); H(9, 11, 6, "J"); P(11, 5, "s"); }
  else { down(2); down(9); }
  if (pose === "look") { P(6, 3, "s"); P(6, 2, "k"); }
  return out(g);
}
// Frames: walk 0-3, jump 4, slip 5, stand 6, push 7, up 8, carry 9-10, sob 11, clap 12, look 13.
const personFrames = (skirt) => [
  ...[0, 1, 2, 3].map((i) => person(skirt, "walk", i)),
  person(skirt, "jump"), person(skirt, "slip"), person(skirt, "stand"), person(skirt, "push"), person(skirt, "up"),
  person(skirt, "carry", 0), person(skirt, "carry", 2), person(skirt, "sob"), person(skirt, "clap"), person(skirt, "look"),
];
const LAD = personFrames(false), GIRL = personFrames(true);
const CHILD = LAD.map((f) => f.filter((r, y) => ![8, 9, 14, 15].includes(y)));
const DRESS = {
  lad1: { H: "a", J: "w", V: "m", L: "i" }, lad2: { H: "k", J: "w", V: "e", L: "a" }, lad3: { H: "a", J: "g", V: "i", L: "k" },
  girl1: { H: "b", J: "w", S: "t" }, girl2: { H: "a", J: "w", S: "h" }, girl3: { H: "y", J: "g", S: "u" },
  child: { H: "b", J: "y", V: "r", L: "u" },
};
const baseOf = (who) => (who === "child" ? CHILD : who.startsWith("girl") ? GIRL : LAD);

// A dancing couple, 22 x 18: he on the left, she on the right, facing each
// other, the inner hands joined. Frames: dance 0-3, jump 4, slip 5, stand 6,
// held high 7, both arms up 8.
function couple(k, pose, step) {
  const lad = tint(baseOf("lad1"), DRESS[`lad${(k % 3) + 1}`]), girl = tint(GIRL, DRESS[["girl1", "girl2", "girl3", "girl2"][k]]);
  const i = step != null ? step : pose === "jump" ? 4 : pose === "slip" ? 5 : pose === "up" ? 8 : 6;
  const g = stamp(stamp(blank(22, 18), lad[i], 0, 0), mirror(girl[step != null ? (step + 2) % 4 : i]), 10, 0).map((r) => [...r]);
  if (pose !== "up" && pose !== "jump") {
    for (let x = 9; x <= 12; x++) { px(g, x, 8, x === 10 || x === 11 ? "s" : "w"); }
    if (pose === "high") for (let y = 4; y <= 8; y++) px(g, y < 6 ? 11 : 10, y, y < 5 ? "s" : "w");
  }
  return out(g);
}
const COUPLE = [0, 1, 2, 3].map((k) => [0, 1, 2, 3].map((s) => couple(k, "dance", s)).concat([couple(k, "jump"), couple(k, "slip"), couple(k, "stand"), couple(k, "high"), couple(k, "up")]));

// The tree: a plain peeled trunk, a pointed green top and one hoop wreath seen
// side-on on two cords. Frames: bare, with wreath, bare snowy, wreath snowy.
const TREE_W = 18;
function trunkArt(h, wreath, snow) {
  const g = grid(TREE_W, h), tuft = Math.round(h * 0.24), wy = h - Math.round(h * 0.68);
  for (let y = tuft - 1; y < h; y++) { px(g, 7, y, "c"); px(g, 8, y, "c"); px(g, 9, y, "c"); px(g, 10, y, "C"); }
  for (let y = 0; y < tuft; y++) {
    const r = Math.min(5, Math.floor(y / 2) + (y % 3 === 2 ? 0 : 1));
    for (let x = 9 - r; x <= 8 + r; x++) px(g, x, y, x < 9 - r / 2 ? "q" : (x + y) % 3 ? "E" : "G");
  }
  if (wreath) {
    for (let t = 1; t <= 4; t++) { px(g, 7 - Math.round(t * 1.4), wy - 5 + t, "a"); px(g, 10 + Math.round(t * 1.4), wy - 5 + t, "a"); }
    for (let x = 1; x <= 16; x++) {
      const edge = x < 3 || x > 14 ? 0 : 1;
      px(g, x, wy - edge, "E"); px(g, x, wy, x % 4 === 1 ? "r" : "G"); px(g, x, wy + edge, x % 3 ? "E" : "q");
    }
  }
  if (snow) {
    for (let x = 0; x < TREE_W; x++) { const y = g.findIndex((r) => r[x] !== "."); if (y >= 0 && y < tuft) px(g, x, y, "n"); }
    if (wreath) for (let x = 2; x <= 15; x += 1) if (x < 7 || x > 10) px(g, x, wy - 2, "n");
  }
  return out(g);
}
const TREE_H = [52, 40, 29];
const trunkFrames = (h) => [trunkArt(h, false, false), trunkArt(h, true, false), trunkArt(h, false, true), trunkArt(h, true, true)];

const CLOCK = [0, 1].map((ring) => {
  const rows = [".rr.....rr.", "rrr.kkk.rrr", "...rrrrr...", "..rnnknnr..", ".rnnnknnnr.", ".rnnnkkknr.", ".rnnnnnnnr.", "..rnnnnnr..", "...rrrrr...", "..k.....k.."];
  const g = stamp(blank(13, 12), rows, 1, 2).map((r) => [...r]);
  if (ring) for (const [x, y] of [[0, 1], [0, 3], [1, 0], [12, 1], [12, 3], [11, 0]]) px(g, x, y, "y");
  return out(g);
});
const FLOWERS = [[
  "..rr.yy...", ".rrrryyn..", ".rnrryrnn.", "..yyrrrrn.", "..yynrrr..", "...eeee...", "....ee....", "....bb....", "....ee....",
]];
const CRATE = [["kkkkkkkkkk", "kllllllllk", "kbbbbbbbbk", "kllllllllk", "kllllllllk", "kbbbbbbbbk", "kllllllllk", "kllllllllk", "kkkkkkkkkk"]];
const CRATE_AT = [12, 14]; // where a carrier holds it: its front edge at his hands
// A brimmed hat against the rain, for one whose hands are full.
const HAT = [["...kaaaak...", "..kaaaaaak..", "kkkkkkkkkkkk"]];
const LEAVES = [[
  "......xx..yx......", "...yxxrxxxxxr.....", "..xxxyxxrxyxxxx...", ".rxxxxxxxxxxxyxx..", "....x.......x..x..",
]];
const LEAF = [[".xx", "xxx", "xx."]];
const LANTERN = [[".kkk.", "k...k", "kkkkk", "kyyyk", "kynyk", "kyyyk", "kkkkk"]];
const TRESTLE = [["kbbbbbbk", ".b....b.", "..b..b..", "...bb...", "..b..b..", ".b....b."]];
const ACCORDION = [["kkrdrdrkk", "knrdrdrnk", "knrdrdrnk", "knrdrdrnk", "kkrdrdrkk"]];
const BROOM = [["..a...", "..a...", "..a...", "..a...", "..a...", "..a...", "..a...", "..a...", ".yyy..", ".yyyy.", "yyyyy.", "y.y.y."]];
// A roof's edge on two posts, wide or narrow; snowy.
function roofArt(w, snow) {
  const g = grid(w, 29);
  for (let y = 0; y < 5; y++) for (let x = 4 - y; x < w - 4 + y; x++) px(g, x, y, y === 4 ? "a" : (x + y * 2) % 4 ? "b" : "a");
  for (let y = 5; y < 29; y++) { px(g, 0, y, "a"); px(g, w - 1, y, "a"); }
  if (snow) for (let x = 4; x < w - 4; x++) px(g, x, 0, "n");
  return out(g);
}
// The church tower: a pale shaft, a pointed roof with a tiny plain cross, a
// long red and white cloth hanging still from a window.
function towerArt() {
  const g = grid(16, 33);
  plainCross(g, 7, 0, "k");
  for (let y = 3; y < 11; y++) { const r = Math.floor((y - 1) / 2); hl(g, 7 - r, 7 + r, y, "d"); }
  for (let y = 11; y < 33; y++) { hl(g, 3, 11, y, "p"); px(g, 3, y, "l"); px(g, 11, y, "l"); }
  hl(g, 2, 12, 11, "l");
  for (let y = 13; y < 17; y++) hl(g, 6, 8, y, "k");
  for (let y = 16; y < 29; y++) { px(g, 6, y, "l"); px(g, 7, y, "r"); px(g, 8, y, "r"); px(g, 9, y, "n"); px(g, 10, y, "n"); px(g, 11, y, "l"); }
  px(g, 7, 29, "r"); px(g, 10, 29, "n"); px(g, 11, 29, "l");
  hl(g, 6, 8, 30, "w"); px(g, 7, 31, "b"); px(g, 7, 32, "b");
  return out(g);
}

const KW = (frames, o = {}) => ({ frames, pal: KW_PAL, ...o });
const over = (frames) => KW(frames, { ring: false });
const EYES = () => [3, 5, 7]; // the row and span of a figure's dark glasses
const ART = {
  ...Object.fromEntries(Object.keys(DRESS).map((w) => [w, KW(tint(baseOf(w), DRESS[w]))])),
  ...Object.fromEntries([["lad", LAD], ["girl", GIRL], ["child", CHILD]].flatMap(([n, f]) => [[`${n}Snow`, over(snowTop(f, { rel: true }))], [`${n}Shades`, over(shadesOn(f, EYES))]])),
  ...Object.fromEntries(COUPLE.flatMap((f, k) => [[`couple${k}`, KW(f)], [`couple${k}Snow`, over(snowTop(f, { rel: true }))]])),
  ...Object.fromEntries(TREE_H.map((h, i) => [`tree${i}`, KW(trunkFrames(h))])),
  clock: KW(CLOCK), flowers: KW(FLOWERS), crate: KW(CRATE), leaves: KW(LEAVES), leaf: KW(LEAF), lantern: KW(LANTERN), hat: KW(HAT),
  trestle: KW(TRESTLE), accordion: KW(ACCORDION), broom: KW(BROOM), roofWide: KW([roofArt(48, false), roofArt(48, true)]),
  roofSmall: KW([roofArt(27, false), roofArt(27, true)]), tower: KW([towerArt()]),
};
const sprites = lazyArt(ART);

// ---- the plan (pure). st, what the date has seen: angle, tied, buried.
const SCENES = ["watch", "tie", "raiseHalf", "raiseUp", "admire", "sweep", "gather", "ring", "ringLamp", "monRing", "sorrow", "burial"];
const BY_CELL = {
  lead: ["watch", "tie", "raiseHalf", "raiseUp", "admire", "admire"],
  sunday: ["watch", "sweep", "gather", "ring", "ringLamp", "ringLamp"],
  monday: ["watch", "sweep", "monRing", "monRing", "sorrow", "burial"],
};
const LEAD_ANGLE = [0, 0, 0, 45, 90, 90];
function plan(ctx, st = {}) {
  const k = cell(ctx), f = ctx.family, lead = ctx.part === "lead", monday = !lead && ctx.dayIndex >= 1;
  let scene = BY_CELL[lead ? "lead" : monday ? "monday" : "sunday"][k];
  const angle = lead ? Math.max(LEAD_ANGLE[k], st.angle || 0) : 90;
  if (lead && k >= 1 && angle >= 90) scene = "admire";
  // later morning sequences push on a few degrees with the poles, never past 69
  const target = scene === "raiseHalf" ? (angle < 45 ? 45 : Math.max(angle, Math.min(angle + 8, 69))) : scene === "raiseUp" ? 90 : angle;
  const buried = monday && k >= 4 && !!st.buried;
  return {
    scene, cell: k, angle, target, buried,
    wreath: !lead || k > 1 || !!st.tied || angle > 0,
    lantern: k === 0 || lampsLit(ctx),
    tower: !lead && !monday,
    wet: f === "rain" || f === "storm",
    calm: f === "exceptional",
    leaves: windOf(ctx) >= 2,
    snow: f === "snow",
    stepMs: f === "storm" ? 1300 : ctx.band === "hot" ? 2200 : 1700,
  };
}
// The dance stations (px from the trunk), for a floor w px wide.
const stations = (w) => (w >= 232 ? [-92, -42, 42, 92] : [-42, 42]);
// Spots for people beside the floor: outside the box, inside lo…hi, nearest
// the box first. side: 1 the right of it, -1 the left.
function spotsBeside(cx, w, lo, hi, gap = 32) {
  const list = [];
  for (const side of [1, -1]) {
    let i = 0;
    for (let x = cx + side * (w / 2 + 16); x >= lo && x <= hi; x += side * gap) list.push({ x: Math.round(x), side, i: i++ });
  }
  // the side with more room first, then alternate
  const count = (s) => list.filter((p) => p.side === s).length, first = count(1) >= count(-1) ? 1 : -1;
  return list.sort((a, b) => a.i - b.i || (a.side === first ? -1 : 1));
}

// ---- the floor: one box with the tree in its middle
// The trunk rests lifted on its trestles only while it lies flat.
const liftOf = (deg) => (deg <= 0 ? -10 : 0);
// A pole from (x0, y0) to (x1, y1) in the floor box, as a 100 px bar's transform.
// Its angle in -90…270: a pole pointing left (a pusher right of the trunk)
// never crosses ±180, so an animated pole turns the short way, not round.
const poleDeg = (dx, dy) => { const a = (Math.atan2(dy, dx) * 180) / Math.PI; return a < -90 ? a + 360 : a; };
const poleTf = (x0, y0, x1, y1) => `translate(${Math.round(x0)}px,${Math.round(y0)}px) rotate(${poleDeg(x1 - x0, y1 - y0).toFixed(1)}deg) scaleX(${(Math.hypot(x1 - x0, y1 - y0) / 100).toFixed(3)})`;
// Two props under a leaning trunk (it leans to the left): from the ground
// beyond the point they hold, up to 0.45 and 0.6 of its length.
function propTransforms(w, h, deg) {
  const a = (deg * Math.PI) / 180, mid = w / 2;
  return [0.45, 0.6].map((k) => {
    const tx = mid - k * h * Math.cos(a), ty = h - k * h * Math.sin(a);
    return poleTf(Math.max(2, tx - 0.5 * k * h), h - 2, tx, ty);
  });
}
function floorHtml(S, d) {
  const h = d.h, T = S[`tree${d.tree}`], mid = d.w / 2;
  const at = (sp, x, y, f = 0, o) => frameHtml(sp, f, x - sp.w / 2, y - sp.h, o);
  let html = "";
  // the couple going round the far side, behind the trunk
  html += frameHtml(S.couple0, 6, mid - S.couple0.w / 2, h - S.couple0.h, { attrs: 'data-kw="back"', style: "opacity:0;transform-origin:50% 100%;" });
  if (d.roof) {
    const R = d.w >= 232 ? S.roofWide : S.roofSmall, rx = d.roof > 0 ? mid + 17 : mid - 17 - R.w;
    html += frameHtml(R, d.snow ? 1 : 0, rx, h - R.h, { attrs: 'data-kw="roof"' });
  }
  if (d.angle < 90) html += d.angle === 0 ? [0.3, 0.72].map((k) => at(S.trestle, mid - T.h * k, h)).join("") : at(S.trestle, mid - T.h * 0.3, h);
  const turn = d.angle - 90, lift = liftOf(d.angle);
  html += `<div data-kw="tree" data-angle="${d.angle}" style="position:absolute;left:${Math.round(mid - T.w / 2)}px;top:${h - T.h}px;width:${T.w}px;height:${T.h}px;transform-origin:50% 100%;transform:translateY(${lift}px) rotate(${turn}deg)">${frameHtml(T, (d.wreath ? 1 : 0) + (d.snow ? 2 : 0), 0, 0)}</div>`;
  // the lantern hangs on the upright trunk; before that it stands on the ground at its foot
  if (d.lantern) html += `<div data-kw="lantern" style="position:absolute;left:${d.angle < 90 ? mid + 8 : mid + 2}px;top:${d.angle < 90 ? h - 14 : h - 48}px;width:14px;height:16px;border-radius:50%;box-shadow:0 0 9px 4px rgba(255,205,90,.55)">${frameHtml(S.lantern, 0, 0, 0)}</div>`;
  if (d.clock) html += at(S.clock, mid, h - 14, d.clock > 1 ? 1 : 0, { attrs: 'data-kw="clock"' });
  if (d.crate) html += at(S.crate, mid, h, 0, { attrs: 'data-kw="crate"' });
  if (d.crate > 1) html += at(S.leaves, mid, h - S.crate.h + 4, 0, { attrs: 'data-kw="leaves"' });
  // a half-raised trunk left alone stays propped on two poles, their feet on the ground
  const held = d.poles && d.poles.length, poles = held ? d.poles : d.angle > 0 && d.angle < 90 ? propTransforms(d.w, h, d.angle) : [];
  for (const p of poles) html += `<div data-kw="${held ? "pole" : "prop"}" style="position:absolute;left:0;top:0;width:100px;height:3px;background:#8b5a2e;border-bottom:1px solid #33201f;transform-origin:0 50%;transform:${p}"></div>`;
  return html;
}

// ---- where the floor stands: a card with room for tree, floor and the
// people beside it under the card above (#81: its whole width free as high
// as the tree), the tallest tree first; else the bottom edge of the screen.
// The px up to the card right above c (else to the keep-clear line).
const freeOf = (c) => Math.min(c.room, c.free != null ? c.free : c.room);
// → { c, w, tree } or null.
function floorCard(run, W, S) {
  const all = DECOR.forPass(run.owner);
  if (all.length < 1) return null;
  for (const [w, min] of [[232, 300], [132, 200]]) {
    for (const tree of [0, 1, 2]) {
      const h = S[`tree${tree}`].h;
      if (h > w / 2 + 4) continue;
      const list = byTop(all, (c) => c.r - c.l >= min && freeOf(c) >= h + 6);
      const c = list.find((q) => q.el === W.card) || blankFirst(list, { w, up: h })[0];
      if (c) return { c, w, tree };
    }
  }
  return null;
}
function clearFloor(W) {
  if (W.floor) { if (!W.floor.dead) DECOR.retire(W.floor); W.floor = null; }
  if (W.fixed) { W.fixed.remove(); W.fixed = null; }
}
// Lay (or update) the floor with data d. → { cx, y, w, h, lo, hi, bottom, c,
// el() (its box element now), set(patch) }.
async function layFloor(run, W, S, data) {
  const pick = floorCard(run, W, S);
  if (pick) {
    const { c, w, tree } = pick, h = S[`tree${tree}`].h;
    const full = { ...data, w, h, tree };
    let d = propLive(W.floor);
    if (d && (d.data.w !== w || d.data.tree !== tree || W.card !== c.el)) { clearFloor(W); d = null; }
    if (W.fixed) clearFloor(W);
    if (d) propSet(run, d, full, false);
    else {
      W.card = c.el;
      d = W.floor = run.decorate({
        id: "kw-tree", zone: "centre-top", at: 0.5, w, h, inset: 8, sink: 2, pick: onCardEl(c.el),
        draw: (box) => { box.el.innerHTML = floorHtml(S, box.data); }, grow: fadeIn, leave: fadeOut, data: full,
      });
    }
    const box = firstBox(d);
    if (box) {
      const leg = { c, x0: c.l + 14, x1: c.r - 14, y: c.top - (c.cap ? 2 : 0) };
      return {
        cx: box.x + w / 2, y: leg.y, w, h, lo: leg.x0, hi: leg.x1, bottom: false, leg,
        el: () => { const b = firstBox(d); return b && b.el; },
        set: (patch) => propSet(run, d, patch, false),
      };
    }
  }
  if (W.floor) { if (!W.floor.dead) DECOR.retire(W.floor); W.floor = null; }
  const w = innerWidth >= 340 ? 232 : 132, tree = w >= 232 && innerHeight >= 500 ? 1 : 2, h = S[`tree${tree}`].h;
  const cx = Math.round(innerWidth / 2), y = innerHeight - 4, full = { ...data, w, h, tree };
  if (!W.fixed || !W.fixed.isConnected) {
    W.fixed = document.createElement("div");
    W.fixed.dataset.sfFixed = "";
    W.fixed.dataset.kw = "floor";
    run.stage.appendChild(W.fixed);
    fadeFixed(run, W, "fixed");
  }
  const el = W.fixed;
  el.style.cssText = `position:absolute;left:${cx - w / 2}px;top:${y - h}px;width:${w}px;height:${h}px`;
  el.innerHTML = floorHtml(S, full);
  return {
    cx, y, w, h, lo: 16, hi: innerWidth - 16, bottom: true, leg: null, el: () => el,
    set: (patch) => { Object.assign(full, patch); el.innerHTML = floorHtml(S, full); },
  };
}
// Something fixed to the bottom of the screen (W[key]) fades in now and out
// when the window ends, instead of being cut in and out.
function fadeFixed(run, W, key, ms = 500) {
  const el = W[key];
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: ms });
  run.atEnd(() => {
    if (!el.isConnected) return true;
    if (W[key] === el) W[key] = null;
    return run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
  });
}
// At the bottom of the screen the tower stands on the bottom edge well to one
// side, beyond where the people come in, where the screen is wide enough.
function towerFixed(run, W, S, F, want) {
  const T = S.tower, out = F.w / 2 + 140 + 36 + T.w / 2;
  const x = want && F.bottom ? [1, -1].map((s) => Math.round(F.cx + s * out)).find((c) => c - T.w / 2 >= 8 && c + T.w / 2 <= innerWidth - 8) : undefined;
  if (x == null) { if (W.towerFixed) { W.towerFixed.remove(); W.towerFixed = null; } return; }
  if (W.towerFixed && W.towerFixed.isConnected) return;
  const el = (W.towerFixed = document.createElement("div"));
  el.dataset.sfFixed = "";
  el.dataset.kw = "tower";
  el.style.cssText = `position:absolute;left:${x - T.w / 2}px;top:${F.y - T.h}px;width:${T.w}px;height:${T.h}px`;
  el.innerHTML = frameHtml(T, 0, 0, 0);
  run.stage.appendChild(el);
  fadeFixed(run, W, "towerFixed");
}
// The tower, far off on another card: scenery only.
function layTower(run, W, S, want) {
  const T = S.tower, cards = want ? DECOR.forDecor(run.owner).filter((c) => c.el !== W.card && c.r - c.l >= 90 && freeOf(c) >= T.h + 4) : [];
  if (!want || !W.floor || !cards.length) { if (W.tower && !W.tower.dead) DECOR.retire(W.tower); W.tower = null; return; }
  if (propLive(W.tower)) return;
  const c = blankFirst(byTop(cards).reverse(), { w: S.tower.w, up: S.tower.h })[0];
  W.tower = run.decorate({
    id: "kw-tower", zone: "top-right", w: S.tower.w, h: S.tower.h, inset: 6, sink: 2, pick: onCardEl(c.el),
    draw: (box) => { box.el.innerHTML = frameHtml(S.tower, 0, 0, 0); }, grow: fadeIn, leave: fadeOut,
  });
}

// ---- the people
const kindOf = (who) => (who === "child" ? "child" : who.startsWith("girl") ? "girl" : "lad");
function figure(Y, who, name = who === "child" ? "child" : kindOf(who) === "girl" ? "girl" : "lad", o = {}) {
  const { C, run, S, look, F } = Y, k = kindOf(who);
  const hat = o.dry && look.acc === "umbrella", lk = hat ? { ...look, acc: null } : look; // hands full: a hat brim instead
  const a = C.actor(S[who], name, {
    speed: (o.speed || 60) * (look.hurry ? 1.5 : 1), cycle: 520,
    dress: (el) => { el.style.opacity = "0"; LOOKS.dress(run, el, lk, { umbrella: k === "child" ? [1, -18] : [2, -17], strips: { snow: S[`${k}Snow`], shades: S[`${k}Shades`] }, glow: 80, mouth: [6, k === "child" ? 9 : 11] }); if (hat) run.wear(el, S.hat, 0, -4, "hat"); },
  });
  a.y = F.y;
  return a;
}
// Faded in where it stands.
function fadeUp(Y, a, x, dir, frame = 6, ms = 400) {
  const { C, run, F } = Y;
  C.place(a, x, F.y, dir);
  C.pose(a, frame, dir);
  a.el.style.opacity = "";
  run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: ms });
}
const faceTree = (Y, a) => (a.x < Y.F.cx ? 1 : -1);
// Where people come in and go out on side: the card's end, or at the bottom
// of the screen a short walk off the floor's edge.
const endOf = (F, side) => (F.bottom ? Math.max(F.lo, Math.min(F.hi, Math.round(F.cx + side * (F.w / 2 + 140)))) : side > 0 ? F.hi : F.lo);
// Walk in from the card's end on the spot's own side (never past the floor).
async function walkIn(Y, a, spot, lag = 0) {
  const { C, F, look } = Y, side = spot.side, from = endOf(F, side);
  await $(C.wait(lag));
  fadeUp(Y, a, from, -side, a.carry || 6);
  if (look.slip && !Y.slipped && !a.carry && Math.abs(from - spot.x) > 30) {
    Y.slipped = true;
    await $(C.walk(a, F.leg, from - side * 20));
    C.pose(a, 5, -side);
    await $(C.wait(350));
  }
  await $(C.walk(a, F.leg, spot.x));
  C.pose(a, a.carry || 6, faceTree(Y, a));
}
// Back the way it came and away.
async function walkOut(Y, a, side, lag = 0) {
  const { C, run, F } = Y;
  await $(C.wait(lag));
  await $(C.walk(a, F.leg, endOf(F, side)));
  run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: "forwards" });
  await $(C.wait(350));
}
// Several come in, the one bound nearest the floor first; → [{ a, spot }].
async function crowd(Y, whos, spots, o = {}) {
  const list = whos.slice(0, spots.length).map((who, i) => ({ who, spot: spots[i] }));
  for (const m of list) m.a = figure(Y, m.who, undefined, o);
  if (o.first && list.length) o.first(list[0].a);
  await Promise.all(list.map((m) => walkIn(Y, m.a, m.spot, m.spot.i * 800 + (m.spot.side > 0 ? 0 : 200))));
  return list;
}
// All leave together, the one nearest the card's end first.
function disperse(Y, list) {
  const last = (side) => Math.max(0, ...list.filter((m) => m.spot.side === side).map((m) => m.spot.i));
  return Promise.all(list.map((m) => walkOut(Y, m.a, m.spot.side, (last(m.spot.side) - m.spot.i) * 700)));
}
// Short walks across the floor, [{ a, to, face }]: the one in front (in the
// way they walk) goes first, so nobody walks through another.
function inTurn(Y, moves) {
  const ahead = (m) => m.a.x * Math.sign(m.to - m.a.x);
  return Promise.all(moves.slice().sort((p, q) => ahead(q) - ahead(p)).map(async (m, i) => {
    await $(Y.C.wait(i * 600));
    await $(Y.C.walk(m.a, Y.F.leg, m.to, 40));
    Y.C.pose(m.a, 6, m.face);
  }));
}
// Hold frames for ms; frame: a number or [f, g] stepped.
const hold = (Y, list, frame, ms, every = 420) => $(Y.C.hold(list.map((m) => [m.a, frame, faceTree(Y, m.a)]), ms, every));

// Leaves through the ring in wind.
function driftLeaves(Y) {
  const { C, S, F, p } = Y;
  if (!p.leaves) return;
  for (let i = 0; i < 6; i++) {
    const y = F.y - 6 - ((i * 17) % 40);
    C.toss(S.leaf, 0, { x: F.cx - F.w / 2 - 10, y }, { x: F.cx + F.w / 2 + 10, y: y + 4 }, 14 + (i % 3) * 8, 2600, { wait: i * 1100, spin: 540 });
  }
}

// ---- the raising
function poleTransforms(F, hands, angle) {
  const a = (angle * Math.PI) / 180, T = F.h, mid = F.w / 2;
  const tx = mid - 0.6 * T * Math.cos(a), ty = F.h + liftOf(angle) - 0.6 * T * Math.sin(a);
  return hands.map((hx) => poleTf(hx - (F.cx - mid), F.h - 17, tx, ty));
}
async function raise(Y) {
  const { C, run, F, p, D, spots } = Y;
  // the pushers stand beyond the box, clear of where the trunk could come down
  const men = await crowd(Y, ["lad1", "lad2", "lad3", ...(Y.ctx.family === "storm" ? ["lad1"] : [])], spots.slice(0, Y.ctx.family === "storm" ? 4 : 3), { dry: true });
  const rest = spots.slice(men.length, men.length + 2);
  const watchers = await crowd(Y, ["girl1", "child"], rest);
  const hands = men.map((m) => m.a.x + faceTree(Y, m.a) * 10);
  men.forEach((m) => C.pose(m.a, 7, faceTree(Y, m.a)));
  F.set({ poles: poleTransforms(F, hands, p.angle) });
  await $(C.wait(700));
  if (p.target > p.angle) {
    const el = F.el(), ms = ((p.target - p.angle) / 45) * 6500;
    // seen going up from here: a scroll or the window's end never lowers it again
    diaryMark(D, "angle", p.target);
    diaryMark(D, "tied");
    const tree = el.querySelector('[data-kw="tree"]'), poles = el.querySelectorAll('[data-kw="pole"]');
    const tf = (deg) => `translateY(${liftOf(deg)}px) rotate(${deg - 90}deg)`;
    // in steps of at most 5 degrees, so each pole's end stays on the trunk
    const n = Math.max(1, Math.ceil((p.target - p.angle) / 5)), degs = Array.from({ length: n + 1 }, (_, i) => p.angle + ((p.target - p.angle) * i) / n);
    run.fx(tree, degs.map((deg) => ({ transform: tf(deg) })), { duration: ms, fill: "forwards" });
    const at = degs.map((deg) => poleTransforms(F, hands, deg));
    poles.forEach((l, i) => run.fx(l, at.map((t) => ({ transform: t[i] })), { duration: ms, fill: "forwards" }));
    await $(C.wait(ms));
  }
  F.set({ angle: p.target, poles: p.target < 90 ? poleTransforms(F, hands, p.target) : [] });
  diaryMark(D, "angle", p.target);
  diaryMark(D, "tied");
  if (p.target >= 90) {
    men.forEach((m) => C.pose(m.a, 8, faceTree(Y, m.a)));
    await hold(Y, watchers, [12, 6], 2400);
  } else {
    await hold(Y, watchers, 13, 2400);
    // the men set their poles down as props under the trunk and leave it propped
    men.forEach((m) => C.pose(m.a, 6, faceTree(Y, m.a)));
    F.set({ poles: [] });
  }
  await disperse(Y, [...men, ...watchers]);
}

// ---- the dance
const DANCER = { name: "couple" };
async function ringScene(Y, o) {
  const { C, run, S, F, p, look } = Y;
  const at = stations(F.w), K = at.length, roofSide = p.wet ? Y.roofSide : 0;
  // under the roof only its own side dances
  const places = roofSide ? at.filter((s) => Math.sign(s) === roofSide) : at;
  const lk = { ...look, acc: look.acc === "umbrella" ? null : look.acc };
  const pairs = places.map((s, i) => {
    const a = C.actor(S[`couple${i}`], DANCER.name, { dress: (el) => { el.style.opacity = "0"; LOOKS.dress(run, el, lk, { strips: { snow: S[`couple${i}Snow`] }, mouth: [6, 10] }); } });
    a.y = F.y;
    return { a, i, k: i };
  });
  const show = (m) => { fadeUp(Y, m.a, F.cx + places[m.k], 1); };
  const extras = [];
  const spots = Y.spots.slice();
  if (o.player && spots.length && !p.calm) {
    const spot = spots.shift(), a = figure(Y, "lad2", "player", { dry: true }); // both hands on the accordion
    fadeUp(Y, a, spot.x, -spot.side, 7);
    run.wear(a.el, S.accordion, a.w - 16, 18, "accordion");
    extras.push({ a, spot, player: true });
  }
  for (const who of o.watchers.slice(0, spots.length)) {
    const spot = spots.shift(), a = figure(Y, who);
    fadeUp(Y, a, spot.x, -spot.side);
    extras.push({ a, spot });
  }
  const first = o.gather ? Math.ceil(pairs.length / 2) : pairs.length;
  pairs.slice(0, first).forEach(show);
  if (o.gather) {
    await $(C.wait(2600));
    for (const m of pairs.slice(first)) { show(m); await $(C.wait(1400)); }
  }
  await $(C.wait(600)); // every couple faded in before the first step
  let holder = 0, bunch = null;
  const flowers = (m, high) => {
    if (bunch) bunch.remove();
    bunch = run.wear(m.a.el, S.flowers, m.a.w / 2 - S.flowers.w / 2, high ? -16 : 2, "flowers");
  };
  if (o.flowers) flowers(pairs[holder], false);
  driftLeaves(Y);
  for (let step = 0; step < o.steps; step++) {
    const stay = p.calm || roofSide;
    if (stay) {
      await $(C.hold(pairs.map((m, i) => [m.a, p.calm ? [6, 0] : [0, 1, 2, 3], (step + i) % 2 ? -1 : 1]), p.stepMs, p.calm ? 800 : 300));
    } else {
      await $(Promise.all(pairs.map(async (m) => {
        const next = (m.k + 1) % K, x = F.cx + at[next];
        m.k = next;
        if (next === 0) {
          // round the far side: a smaller picture, its feet just behind the
          // floor's front line, passes behind the trunk; the two cross-fade
          const back = F.el() && F.el().querySelector('[data-kw="back"]');
          const gone = run.fx(m.a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
          if (back) {
            setFrame(back, S[`couple${m.i}`], 6);
            back.querySelector("img").src = S[`couple${m.i}`].url;
            const tf = (i) => `translate(${at[i]}px,-3px) scale(.75)`;
            run.fx(back, [{ opacity: 0, transform: tf(K - 1) }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { opacity: 0, transform: tf(0) }], { duration: p.stepMs });
          }
          if (!(await C.wait(p.stepMs - 300))) return false;
          C.place(m.a, x, F.y, 1);
          C.pose(m.a, 6, 1);
          if (gone) gone.cancel();
          m.a.el.style.opacity = "";
          run.fx(m.a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
          return C.wait(300);
        }
        C.pose(m.a, -1, 1);
        const x0 = m.a.x;
        m.a.x = x;
        if (!(await C.move(m.a.el, [C.at(m.a, x0, F.y), C.at(m.a, x, F.y)], p.stepMs))) return false;
        C.pose(m.a, 6, 1);
        return true;
      })).then((r) => r.every(Boolean)));
    }
    if (o.flowers) { holder = (holder + 1) % pairs.length; flowers(pairs[holder], false); }
    await $(C.wait(o.rest));
  }
  if (o.alarm) {
    F.set({ clock: 2 });
    const clock = F.el() && F.el().querySelector('[data-kw="clock"]');
    if (clock) run.fx(clock, [{ transform: "rotate(0deg)" }, { transform: "rotate(9deg)" }, { transform: "rotate(-9deg)" }, { transform: "rotate(0deg)" }], { duration: 700 });
    await $(C.wait(1100));
    F.set({ clock: 1 });
    const m = pairs[holder];
    C.pose(m.a, 8, 1);
    flowers(m, true);
    const others = pairs.filter((q) => q !== m);
    extras.forEach((e) => C.pose(e.a, e.player ? 7 : 12, e.a.d));
    await $(C.hold(others.map((q) => [q.a, [1, 3], 1]), 3600, 300));
    await $(C.wait(400));
  } else {
    await $(C.wait(1200));
  }
  for (const m of [...pairs, ...extras]) run.fx(m.a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" });
  await $(C.wait(500));
}

// ---- the other scenes
const ACT = {
  async watch(Y) {
    const list = await crowd(Y, ["lad1"], Y.spots.slice(0, 1));
    if (!list.length) return;
    // his own lantern, held low
    Y.run.wear(list[0].a.el, Y.S.lantern, list[0].a.w - 8, 18, "lantern");
    await hold(Y, list, 13, 3000);
    await hold(Y, list, 6, 2000);
    await hold(Y, list, [12, 6], 1600);
    await hold(Y, list, 13, 3000);
    await disperse(Y, list);
  },
  async tie(Y) {
    const { C, F } = Y;
    const list = await crowd(Y, ["lad1", "girl1"], Y.spots);
    if (!list.length) return;
    // onto the empty floor, one each side of the wreath's place on the lying
    // trunk (its top lies to the left): the one further left takes the left
    const wx = F.cx - Math.round(F.h * 0.68), by = list.slice().sort((a, b) => a.a.x - b.a.x);
    by.forEach((m, i) => { m.at = by.length > 1 ? wx + (i ? 15 : -15) : wx + (m.a.x < wx ? -15 : 15); m.face = m.at < wx ? 1 : -1; });
    await inTurn(Y, by.map((m) => ({ a: m.a, to: m.at, face: m.face })));
    const at = (f) => $(C.hold(by.map((m) => [m.a, f, m.face]), f === 7 ? 3200 : 1600, 600));
    await at([7, 6]);
    F.set({ wreath: true });
    diaryMark(Y.D, "tied");
    await at(7);
    // back out to where they stood, the one nearer the way out first
    await inTurn(Y, by.map((m) => ({ a: m.a, to: m.spot.x, face: m.spot.side > 0 ? -1 : 1 })));
    await hold(Y, list, [12, 6], 2600);
    await hold(Y, list, 13, 2000);
    await disperse(Y, list);
  },
  raiseHalf: raise,
  raiseUp: raise,
  async admire(Y) {
    const list = await crowd(Y, ["girl2", "lad3", "child"], Y.spots);
    diaryMark(Y.D, "angle", 90);
    await hold(Y, list, 13, 4000);
    await hold(Y, list, [12, 6], 2000);
    await hold(Y, list, 13, 3000);
    await disperse(Y, list);
  },
  async sweep(Y) {
    const { C, S, run, F, spots } = Y;
    if (!spots.length) return;
    const near = spots[0], girl = figure(Y, "girl1", "sweeper", { dry: true });
    // the lad waits behind her, or on the other side of the floor
    const far = spots.find((s) => s !== near && s.side !== near.side) || spots.find((s) => s !== near);
    const lad = far ? figure(Y, "lad1") : null;
    await Promise.all([walkIn(Y, girl, near), lad ? walkIn(Y, lad, far, far.side === near.side ? 800 : 0) : null]);
    run.wear(girl.el, S.broom, girl.w - 10, girl.h - 24, "broom");
    if (lad) run.wear(lad.el, S.flowers, lad.w - 14, 12, "flowers");
    const into = F.cx + near.side * 44;
    for (let i = 0; i < 2; i++) {
      await $(C.walk(girl, F.leg, into, 30));
      await $(C.hold([[girl, [7, 6], -near.side]], 1400, 350));
      await $(C.walk(girl, F.leg, near.x, 30));
      C.pose(girl, 6, -near.side);
      await $(C.wait(500));
    }
    const list = [{ a: girl, spot: near }, ...(lad ? [{ a: lad, spot: far }] : [])];
    await disperse(Y, list);
  },
  gather: (Y) => ringScene(Y, { gather: true, steps: 2, rest: 900, watchers: ["girl3"] }),
  ring: (Y) => ringScene(Y, { steps: 5, rest: 300, flowers: true, alarm: true, player: true, watchers: ["girl3", "child", "lad3"] }),
  ringLamp: (Y) => ringScene(Y, { steps: 4, rest: 1500, watchers: ["lad3"] }),
  monRing: (Y) => ringScene(Y, { steps: 5, rest: 500, flowers: true, player: true, watchers: ["girl3", "child"] }),
  async sorrow(Y) {
    const { C, run, S } = Y;
    // the first carries the crate in (none once the fair is buried)
    const load = Y.p.buried ? null : (a) => { a.carry = 9; run.wear(a.el, S.crate, ...CRATE_AT, "crate"); };
    const list = await crowd(Y, ["lad1", "girl2", "girl1"], Y.spots, { dry: true, first: load });
    if (!list.length) return;
    for (let i = 0; i < 3; i++) {
      await hold(Y, list.slice(1), [11, 6], 1800, 450);
      await $(C.wait(300));
    }
    await hold(Y, load ? list.slice(1) : list, [11, 13], 2000, 500);
    await disperse(Y, list);
  },
  async burial(Y) {
    const { C, run, S, F, D } = Y;
    if (Y.p.buried) {
      // already done this evening: two friends look in, pat the leaves, wave
      const list = await crowd(Y, ["lad2", "girl1"], Y.spots);
      await hold(Y, list, [7, 6], 3000, 600);
      await hold(Y, list, [8, 6], 3000, 500);
      await disperse(Y, list);
      return;
    }
    // a slow line from the side with room, the crate first
    const side = Y.spots.length ? Y.spots[0].side : 1, from = endOf(F, side);
    const line = ["lad1", "girl2", "girl1", "lad3"].slice(0, F.bottom || Math.abs(from - F.cx) > 130 ? 4 : 3).map((who, i) => ({ a: figure(Y, who, i ? "mourner" : "bearer", { speed: 34, dry: true }), x: F.cx + side * (20 + i * 30), i }));
    const bearer = line[0].a;
    bearer.carry = 9;
    const crate = run.wear(bearer.el, S.crate, ...CRATE_AT, "crate");
    await Promise.all(line.map(async (m) => {
      await $(C.wait(m.i * 900));
      fadeUp(Y, m.a, from, -side, m.a.carry || 6);
      if (Math.abs(from - m.x) > 2) {
        if (m.i) C.pose(m.a, -1, -side);
        await $(C.walk(m.a, F.leg, m.x));
      }
      C.pose(m.a, m.i ? 11 : 9, -side);
    }));
    await $(C.hold(line.slice(1).map((m) => [m.a, [11, 6], -side]), 1400, 450));
    C.pose(bearer, 7, -side);
    await $(C.wait(500));
    crate.remove();
    bearer.carry = null;
    F.set({ crate: 1 });
    diaryMark(D, "buried"); // the crate is down: a later sequence keeps it there
    C.pose(bearer, 6, -side);
    await $(C.hold(line.map((m) => [m.a, [11, 13], -side]), 2600, 450));
    C.pose(bearer, 7, -side);
    await $(C.wait(700));
    F.set({ crate: 2 });
    await $(C.hold([[bearer, [7, 6], -side]], 1800, 350));
    await $(C.hold(line.map((m) => [m.a, [8, 12], -side]), 2200, 400));
    await Promise.all(line.map(async (m) => {
      await $(C.wait((line.length - 1 - m.i) * 700));
      await $(C.walk(m.a, F.leg, from, 60));
      run.fx(m.a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: "forwards" });
      await $(C.wait(350));
    }));
  },
};
async function play(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx);
  const W = (run.kw = run.kw || {}), D = diaryOf(run, "kwDate"), p = plan(ctx, D.st);
  if (!(await run.settle(1500))) return;
  const F = await layFloor(run, W, S, {
    angle: p.angle, wreath: p.wreath, lantern: p.lantern, snow: p.snow, poles: [],
    clock: p.scene === "ring" ? 1 : 0, crate: p.buried ? 2 : 0, roof: 0,
  });
  layTower(run, W, S, p.tower && !F.bottom);
  towerFixed(run, W, S, F, p.tower);
  const spots = spotsBeside(F.cx, F.w, endOf(F, -1), endOf(F, 1), p.wet ? 40 : 32); // umbrellas keep apart
  // the roof goes on the side with more room for the dance; people keep to the other
  const roofSide = p.wet && /ring|gather|monRing/i.test(p.scene) ? (spots.length && spots[0].side > 0 ? -1 : 1) : 0;
  if (roofSide) F.set({ roof: roofSide });
  await castPass(run, { side: 1, legs: F.bottom ? null : [F.leg], stand: 6 }, async (C) => {
    await ACT[p.scene]({ C, run, ctx, S, look, F, p, D, spots, roofSide, slipped: false });
  });
  await run.sleep(900);
}

defineSeason({
  id: "kirchweih-de",
  name: "Kirchweih",
  since: "0.3.3",
  aka: ["Kirta", "Kirwa", "Kerwa", "Kerwe", "Kirmes"],
  cultures: ["germany"],
  date: DATE.nthWeekday(10, 0, 3, 2),
  region: ["Bavaria"],
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a dancing couple", select: '[data-sf-actor="couple"]' },
  },
  internals: { ART, SCENES, TREE_H, plan, stations, spotsBeside },
});
} // end of the show's own code
}

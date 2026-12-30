// Skyfolk 0.3.5, show file "palmsonntag-de": built from src/seasons/palmsonntag-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "palmsonntag-de";
export const helpers = ["church","diary","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, blankFirst, breath, byTop, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, fadeIn, fadeOut, firstBox, frameHtml, grid, inkCost, lazyArt, line, out, pen, plainCross, propLive, px, roofSnow, routeStepIn, safe, steadyGlowHtml, sweat, westernEaster, windOf } = K;
{ // the show's own code
// palmsonntag-de: Palmsonntag (Palm Sunday, DE): children carry their Palmbuschen into the church and out again; at home a twig goes behind the cross on the wall

const PS_PAL = {
  ...PAL, F: "#2c5427", E: "#4e7f34", C: "#d9ddd3", c: "#9aa197", P: "#8a6236", q: "#e9b6c6", z: "#8ea4bd", 1: "#a8323a", 2: "#b8922a", 3: "#33649e",
};
// The bunch at the top of the pole (10 x 9): grey-white catkins, dark box, curled shavings (l), a few paper flowers.
const BUNCH = [
  "...C.F.C..",
  ".lFcFEFcF.",
  ".FCFFCFFCl",
  "CcEFyFFFEF",
  "FFFCFEFqFC",
  "lFrFFCCFcF",
  ".FCcFFnFl.",
  "..CEFFFEC.",
  "...FFbF...",
];
const stampBunch = (g, x, y) => BUNCH.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== ".") px(g, x + i, y + j, ch); }));
// Ribbons under the bunch round the pole at column cx. mode: hang (with a swing), wet (straight, darker), wind and
// windBack (streaming: the wind holds its side of the screen, so a figure turned the other way has them forward).
function ribbons(g, cx, y, mode, swing = 0) {
  if (mode === "wind" || mode === "windBack") {
    const d = mode === "wind" ? -1 : 1;
    [["r", 0, 7], ["y", 1, 6], ["u", 2, 5]].forEach(([ch, dy, len], k) => {
      for (let i = 1; i <= (d < 0 ? len : len - 1); i++) px(g, cx + d * i, y + dy + ((i + swing + k) % 4 < 2 ? 0 : 1), ch);
    });
    return;
  }
  const cols = mode === "wet" ? [["1", -4, 6], ["2", 3, 5], ["3", 5, 5]] : [["r", -3, 6], ["y", 2, 5], ["u", 4, 5]];
  for (const [ch, dx, len] of cols) for (let i = 0; i < len; i++) {
    px(g, cx + dx + (mode !== "wet" && i >= 3 ? swing : 0), y + i, ch);
  }
}
// ---- the children with their bundles (16 x 25, facing right). Frames 0-3 walk, 4 stand.
const KIDS = [
  { J: "#3f6fb5", L: "#3a3a46", H: "#8a5a2b", R: "#e2b928", M: "#b7433c" },
  { J: "#8a6a45", L: "#6d7078", H: "#33261f", R: "#4f8a5b", M: "#3f6fb5" },
  { J: "#c2413b", L: "#34406a", H: "#c98a3c", R: "#4f79b8", M: "#e6d9b8", girl: true },
];
function carrier(i, o = {}) {
  const k = KIDS[i];
  const frame = (f) => {
    const g = grid(16, 25), [P, H, V] = pen(g), bx = o.wind && f % 2 ? 4 : 5;
    const swing = f === 0 ? -1 : f === 2 ? 1 : 0;
    V(10, 8, 22, "P");
    ribbons(g, 10, o.wind ? 7 : 8, o.wet ? "wet" : o.wind ? (o.back ? "windBack" : "wind") : "hang", o.wind ? f % 4 : swing);
    stampBunch(g, bx, 0);
    // head
    H(3, 7, 11, "H"); H(3, 4, 12, "H"); P(3, 13, "H"); H(5, 7, 12, "s"); P(6, 12, "k"); H(4, 7, 13, "s"); H(4, 7, 14, "s");
    if (k.girl) { V(2, 12, 16, "H"); V(3, 13, 16, "H"); }
    // legs
    const step = f === 0 ? 1 : f === 2 ? -1 : 0;
    const leg = k.girl ? "s" : "L";
    for (let y = 20; y <= 23; y++) { const t = y > 21 ? step : 0; P(4 - t, y, leg); P(6 + t, y, leg); }
    H(3 - step, 4 - step, 24, "a"); H(6 + step, 7 + step, 24, "a");
    // coat
    const coat = o.hot ? "w" : "J";
    for (let y = 15; y <= 19; y++) H(3, 7, y, coat);
    if (k.girl) { H(3, 7, 19, "L"); H(2, 8, 20, "L"); H(2, 8, 21, "L"); } else H(3, 7, 20, "L");
    if (o.wet) {
      H(3, 7, 10, "R"); H(2, 7, 11, "R"); V(2, 12, 15, "R"); V(3, 12, 14, "R"); P(7, 11, "R");
      for (let y = 15; y <= 21; y++) H(y > 17 ? 1 : 2, y > 17 ? 8 : 7, y, "R");
    }
    if (o.snow) { H(3, 7, 10, "n"); H(2, 7, 11, "M"); P(3, 15, "n"); P(4, 15, "n"); P(7, 15, "n"); }
    // both hands on the pole
    const arm = o.wet ? "R" : coat;
    for (const y of [16, 18]) { H(6, 9, y, arm); P(10, y, "s"); P(9, y, y === 16 ? arm : "s"); }
    H(5, 7, 17, o.hot ? "g" : arm);
    return out(g);
  };
  return [0, 1, 2, 3, 1].map(frame);
}
// ---- everybody else (facing right). Frames: 0-3 walk, 4 stand, 5-6 walk carrying, 7 hand held out, 8 reaching
// forward and up, 9 arm raised high, 10 hand at the pocket, 11 looking up, 12 hands behind the back, looking up.
const PEOPLE = {
  grown: { J: "#56708a", L: "#3d3a3a", H: "#5a3b22", R: "#4f8a5b", M: "#8a4a4a" },
  grand: { J: "#8d5b7c", L: "#6b6b73", H: "#c9c9cf", R: "#7a7fb0", M: "#56708a", woman: true },
  child: { J: "#5b8a47", L: "#4a4f7a", H: "#9b6a30", R: "#e07b39", M: "#4f79b8" },
  visitor: { J: "#3f6fb5", L: "#3a3a46", H: "#8a5a2b", R: "#e2b928", M: "#b7433c" },
};
// Geometry: w, h of the grid, head's first row, where each hand is (column, row).
const BIG = { w: 14, h: 25, top: 5, hand: { down: [5, 16], carry: [10, 13], give: [12, 15], reach: [11, 8], high: [10, 2], pocket: [6, 16], back: [2, 15] } };
const SMALL = { w: 12, h: 15, top: 0, hand: { down: [4, 9], carry: [10, 8], give: [10, 7], reach: [9, 3], high: [8, 0], pocket: [5, 10], back: [2, 10] } };
function person(who, o = {}) {
  const k = PEOPLE[who], small = who === "child" || who === "visitor", G = small ? SMALL : BIG;
  const frame = (f) => {
    const g = grid(G.w, G.h), [P, H, V] = pen(g), t = G.top;
    const up = f === 11 || f === 12, coat = o.hot ? "w" : "J";
    // head
    H(3, 7, t, "H"); H(3, 4, t + 1, "H"); P(3, t + 2, "H"); H(5, 7, t + 1, "s"); H(4, 7, t + 2, "s"); H(4, 7, t + 3, "s");
    P(6, t + (up ? 1 : 2), "k");
    if (up) P(3, t + 3, "H");
    if (k.woman) { P(2, t + 1, "H"); P(2, t + 2, "H"); P(2, t + 3, "H"); }
    // body and legs
    const ty = t + 5, hip = small ? 9 : 16, feet = G.h - 1;
    P(5, t + 4, "s");
    for (let y = ty; y <= hip; y++) H(3, 7, y, coat);
    const step = f === 0 || f === 5 ? 1 : f === 2 ? -1 : 0;
    const leg = k.woman ? "s" : "L";
    for (let y = hip + 1; y < feet; y++) { const s = y > hip + (feet - hip) / 2 ? step : 0; P(4 - s, y, leg); P(6 + s, y, leg); if (!small && !k.woman) { P(3 - s, y, "L"); P(7 + s, y, "L"); } }
    H(3 - step, 4 - step, feet, "a"); H(6 + step, 7 + step, feet, "a");
    if (k.woman) for (let y = hip + 1; y <= hip + 4; y++) H(y > hip + 2 ? 2 : 3, y > hip + 2 ? 8 : 7, y, "L");
    if (o.wet) {
      H(3, 7, t - 1, "R"); H(2, 7, t, "R"); V(2, t + 1, t + 4, "R"); V(3, t + 1, t + 3, "R"); P(7, t, "R");
      for (let y = ty - 1; y <= hip + 2; y++) H(y > ty + 2 ? 1 : 2, y > ty + 2 ? 8 : 7, y, "R");
      if (t === 0) { H(3, 7, 0, "R"); H(2, 2, 1, "R"); }
    }
    if (o.snow) { H(3, 7, t, "M"); H(3, 6, t - 1, "n"); if (t === 0) { H(3, 6, 0, "n"); H(3, 7, 1, "M"); P(6, 2, "k"); } P(3, ty, "n"); P(4, ty, "n"); P(7, ty, "n"); }
    // arm
    const arm = o.wet ? "R" : coat;
    const pose = f === 5 || f === 6 ? "carry" : f === 7 || f === 13 ? "give" : f === 8 ? "reach" : f === 9 ? "high" : f === 10 ? "pocket" : f === 12 ? "back" : "down";
    let [hx, hy] = G.hand[pose];
    if (pose === "down") hx += f === 0 ? 2 : f === 2 ? -2 : 0;
    const sx = 5, sy = ty + 1;
    line(g, sx, sy, pose === "down" ? hx : hx - Math.sign(hx - sx), pose === "down" ? hy - 1 : hy, arm);
    if (pose !== "down" && pose !== "back" && pose !== "pocket") line(g, sx, sy + 1, hx - 1, hy + 1, arm);
    P(hx, hy, "s");
    if (pose === "down" && !o.wet) { line(g, sx, sy, hx, hy - 1, o.hot ? "g" : "a"); P(hx, hy, "s"); }
    // the other hand too: it holds what it has behind, while this one gives
    if (f === 13) { const [bx, by] = G.hand.back; line(g, sx, sy, bx + 1, by, arm); P(bx, by, "s"); }
    return out(g);
  };
  return Array.from({ length: 14 }, (_, f) => frame(f));
}
// The priest (10 x 21, facing left): a long plain robe, the hands together. Nothing else.
function priestFrame(o = {}) {
  const g = grid(10, 21), [P, H, V] = pen(g);
  H(3, 7, 0, "H"); P(2, 1, "s"); H(3, 4, 1, "s"); H(5, 7, 1, "H"); P(3, 2, "k"); H(2, 5, 2, "s"); H(6, 7, 2, "H"); H(3, 6, 3, "s"); H(4, 5, 4, "s");
  for (let y = 5; y <= 20; y++) H(y > 13 ? 2 : 3, y > 13 ? 8 : 7, y, "J");
  line(g, 6, 6, 4, 10, "M"); line(g, 4, 10, 2, 9, "J"); line(g, 6, 7, 4, 11, "J");
  P(1, 8, "s"); P(1, 9, "s"); P(2, 8, "s");
  if (o.snow) { H(3, 7, 0, "n"); P(6, 5, "n"); P(7, 5, "n"); P(3, 5, "n"); }
  return out(g);
}
// Snow two pixels deep on every roof, with a pale edge so that it shows against a white card.
const snowRoof = (rows, from) => {
  const a = roofSnow(rows, "V", from), deep = a.map((row, y) => [...row].map((ch, x) => (ch === "V" && y && a[y - 1][x] === "n" && rows[y - 1][x] === "V" ? "n" : ch)));
  for (let y = 0; y < deep.length - 1; y++) for (let x = 0; x < deep[y].length; x++) if (deep[y][x] === "." && deep[y + 1][x] === "n") deep[y][x] = "z";
  return deep.map((r) => r.join(""));
};
// ---- the church (48 x 39): the open doorway on the left, the tower with its plain cross on the right.
const DOOR = { left: 4, right: 18, mid: 11 };
function churchArt(snow) {
  const w = 48, h = 39, g = grid(w, h), [P, H, V] = pen(g), tx = 37;
  // nave: roof and wall
  for (let y = 4; y <= 9; y++) H(Math.max(0, 6 - (y - 4) * 2), tx - 1, y, "V");
  for (let y = 10; y < h; y++) H(1, tx - 1, y, "U");
  H(0, tx - 1, 10, "v");
  // tower
  plainCross(g, tx + 5, 0, "k");
  [0, 1, 1, 2, 2, 3, 3, 4, 5].forEach((hw, i) => H(tx + 5 - hw, tx + 5 + hw, 3 + i, "V"));
  for (let y = 12; y < h; y++) H(tx + 1, tx + 9, y, "W");
  V(tx + 1, 12, h - 1, "t"); H(tx, tx + 10, 12, "V");
  for (const x of [tx + 3, tx + 7]) V(x, 15, 18, "K");
  V(tx + 5, 25, 28, "K");
  // a window past the priest's head
  V(33, 16, 21, "L"); V(34, 15, 21, "L"); V(35, 16, 21, "L");
  // the doorway: a stone frame round the dark inside, taller than the priest and the bundles
  for (let y = 11; y < h; y++) { const in_ = y === 11 ? 3 : y === 12 ? 1 : 0; H(DOOR.left - 1 + in_, DOOR.right - in_, y, "t"); }
  for (let y = 12; y < h; y++) { const in_ = y === 12 ? 3 : y === 13 ? 1 : 0; H(DOOR.left + in_, DOOR.right - 1 - in_, y, "K"); }
  H(1, w - 2, h - 1, "t");
  return snow ? snowRoof(out(g), 3) : out(g);
}
const CHURCH_PAL = { ...PS_PAL, U: "#cdbb98", W: "#d8c8a6", V: "#8a4638", v: "#6f372d", K: "#2a2320", t: "#9a9384", L: "#7f9bb5" };
// ---- the house (58 x 34): the door under the eaves, outside; next to it the room, seen open. Frames: 0 shut, 1 ajar, 2 open.
const HOUSE = { door: 20, inner: 68, cross: 91 };
function houseArt(door, snow) {
  const g = grid(58, 34), [P, H, V] = pen(g);
  for (let y = 1; y <= 5; y++) H(Math.max(0, 5 - y), Math.min(57, 52 + y), y, "V");
  H(0, 57, 6, "v");
  for (let y = 7; y < 34; y++) { H(1, 27, y, "U"); H(28, 29, y, "a"); H(30, 55, y, "R"); H(56, 57, y, "a"); }
  H(1, 27, 7, "o"); H(30, 55, 33, "b");
  // the house door
  for (let y = 9; y < 34; y++) H(3, 16, y, "a");
  for (let y = 10; y < 34; y++) H(4, 15, y, door ? "K" : "D");
  if (door === 0) { V(9, 10, 33, "b"); P(13, 22, "y"); }
  if (door === 1) { for (let y = 10; y < 34; y++) H(9, 15, y, "D"); P(13, 22, "y"); }
  if (door === 2) V(4, 10, 33, "D");
  // the way into the room
  for (let y = 11; y < 34; y++) H(30, 36, y, "a");
  for (let y = 12; y < 34; y++) H(31, 35, y, "m");
  // the shelf under the cross (the cross itself is its own picture, over the twig)
  H(41, 50, 23, "a"); P(42, 24, "a"); P(49, 24, "a");
  H(0, 29, 33, "t");
  const rows = out(g);
  return snow ? snowRoof(rows, 0) : rows;
}
const HOUSE_PAL = { ...PS_PAL, U: "#d9cdb4", R: "#e9dcbc", V: "#8a4638", v: "#6f372d", D: "#4f6e4a", K: "#2a2320", m: "#4c3b2e", o: "#a8997c", t: "#8f8878" };
// The bundle leaning by the door (13 x 24): the same bunch on its pole; frames 0-1: the ribbons (the wind's two).
function leanFrame(mode, f) {
  const g = grid(14, 24);
  line(g, 2, 23, 8, 8, "P");
  ribbons(g, 8, 8, mode, mode === "wind" ? f * 2 : 0);
  stampBunch(g, 3, 0);
  return out(g);
}
// The twig of box in a hand (5 x 5); the palm stick (5 x 10); the paper bag of sweets (5 x 5).
const TWIG = ["E..E.", ".EFE.", "EFFFE", ".EF..", "..b.."];
// Behind the cross the sprig leans out to one side, whole; its stem lies under the right arm.
const TUCKED = ["..E.E", ".EFE.", "EFFE.", ".F...", "F...."];
// The plain wooden cross on the wall (8 x 9).
const CROSS = ["...ab...", "...ab...", "aaaaaaaa", "bbbbbbbb", "...ab...", "...ab...", "...ab...", "...ab...", "...ab..."];
const STICK = [".EF..", "EFCF.", "FCEFr", ".EFr.", "..b.r", "..b..", "..b..", "..b..", "..b..", "..b.."];
const BAG = [".l.l.", "..l..", ".lll.", "llrll", "lllll"];
const LAMP = [".yyy.", "yynyy", ".yyy.", "..l..", ".lll."];

const art = (frames, pal, o) => ({ frames, pal, ...o });
const VARIANTS = { "": {}, Wet: { wet: true }, Hot: { hot: true }, Snow: { snow: true } };
const ART = {
  twig: art([TWIG], PS_PAL), tucked: art([TUCKED], PS_PAL, { ring: false }), cross: art([CROSS], PS_PAL, { ring: false }), stick: art([STICK], PS_PAL), bag: art([BAG], PS_PAL), lamp: art([LAMP], PS_PAL),
  church: art([churchArt(false)], CHURCH_PAL, { ring: false }), churchSnow: art([churchArt(true)], CHURCH_PAL, { ring: false }),
  priest: art([priestFrame()], { ...PS_PAL, H: "#6d5a48", J: "#46424c", M: "#5c5763" }),
  priestSnow: art([priestFrame({ snow: true })], { ...PS_PAL, H: "#6d5a48", J: "#46424c", M: "#5c5763" }),
  house: art([0, 1, 2].map((d) => houseArt(d, false)), HOUSE_PAL, { ring: false }),
  houseSnow: art([0, 1, 2].map((d) => houseArt(d, true)), HOUSE_PAL, { ring: false }),
  lean: art([leanFrame("hang", 0)], PS_PAL), leanWet: art([leanFrame("wet", 0)], PS_PAL),
  leanWind: art([leanFrame("wind", 0), leanFrame("wind", 1)], PS_PAL),
};
for (let i = 0; i < 3; i++) for (const [v, o] of Object.entries(VARIANTS)) {
  const pal = { ...PS_PAL, ...KIDS[i] };
  delete pal.girl;
  ART[`k${i}${v}`] = art(carrier(i, o), pal);
  if (!o.wet) {
    ART[`k${i}${v}Wind`] = art(carrier(i, { ...o, wind: true }), pal);
    ART[`k${i}${v}WindBack`] = art(carrier(i, { ...o, wind: true, back: true }), pal);
  }
}
for (const who of Object.keys(PEOPLE)) for (const [v, o] of Object.entries(VARIANTS)) {
  const pal = { ...PS_PAL, ...PEOPLE[who] };
  delete pal.woman;
  ART[`${who}${v}`] = art(person(who, o), pal);
}
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
const MAX_SEC = 45; // a walk along the whole screen never takes longer
function story(ctx, st = {}) {
  const c = cell(ctx), f = ctx.family, wet = f === "rain" || f === "storm", snow = f === "snow", hot = ctx.band === "hot";
  const wind = !wet && windOf(ctx) >= 2;
  const scene = c === 2 ? "church" : c === 3 ? (!st.twig ? "twig" : !st.visit ? "visit" : "look") : c >= 4 ? "lamp" : "wait";
  return {
    c, scene, wet, snow, hot, wind,
    form: scene === "look" ? (st.look || 0) % 2 : 0,
    who: scene === "lamp" ? (c === 5 ? "grand" : "grown") : scene === "wait" ? (c === 1 ? "child" : "grown") : null,
    twig: c >= 4 || (c === 3 && !!st.twig),
    bundle: c !== 2,
    lamp: c === 0 || c >= 4 || f === "fog",
    fog: f === "fog",
    v: wet ? "Wet" : snow ? "Snow" : hot ? "Hot" : "",
    pace: (f === "storm" || f === "exceptional" ? 1.35 : 1) * (hot ? 0.75 : 1),
    gap: f === "storm" ? 31 : 44,
  };
}
// The scenes a phase plays, in their order (the about file's).
const sceneOf = (ctx) => { const c = cell(ctx); return c === 2 ? "church" : c === 3 ? ["twig", "visit", "look"] : c >= 4 ? "lamp" : "wait"; };
const kidSheet = (P, i) => `k${i}${P.v}${P.wind && !P.wet ? "Wind" : ""}`;
const bottomSpeed = (w, pace) => Math.max(50 * pace, (w + 120) / MAX_SEC);
const CHURCH_W = 200, HOUSE_W = 220, CHURCH_ROOM = 80, HOUSE_ROOM = 72;

// ---- the scenery on the cards
function drawChurch(box) {
  const S = sprites(), o = box.data, ch = S[o.snow ? "churchSnow" : "church"], pr = S[o.snow ? "priestSnow" : "priest"];
  let html = frameHtml(ch, 0, 0, box.h - ch.h, { attrs: "data-church" });
  if (o.fog) html += steadyGlowHtml(46, DOOR.mid * 2, box.h - 24, { opacity: 0.85, attrs: "data-fogglow" });
  html += frameHtml(pr, 0, 44, box.h - pr.h, { attrs: "data-priest" });
  box.el.innerHTML = html;
}
function drawHouse(box) {
  const S = sprites(), o = box.data, run = o.run, h = S[o.snow ? "houseSnow" : "house"];
  let html = frameHtml(h, o.door, 0, box.h - h.h, { attrs: `data-house data-door="${o.door}"` });
  if (o.lamp) html += steadyGlowHtml(44, HOUSE.cross, 41, { opacity: 0.9, attrs: "data-lampglow" });
  html += frameHtml(S.lamp, 0, HOUSE.cross - S.lamp.w / 2 + 1, 46 - S.lamp.h + 2, { attrs: `data-lamp data-lit="${o.lamp ? 1 : 0}"`, style: o.lamp ? "" : "filter:grayscale(1) brightness(.8)" });
  // the twig lies behind the cross: the cross is drawn over its stem
  if (o.twig) html += frameHtml(S.tucked, 0, 96, TWIG_Y, { attrs: "data-twig", style: "transform-origin:0 100%" });
  html += frameHtml(S.cross, 0, HOUSE.cross - 7, 18, { attrs: "data-cross" });
  if (o.bundle) {
    const sp = S[o.wet ? "leanWet" : o.wind ? "leanWind" : "lean"];
    html += frameHtml(sp, 0, 34, box.h - sp.h, { attrs: "data-bundle" });
  }
  box.el.innerHTML = html;
  const wave = o.wind && !o.wet && o.bundle && box.el.querySelector("[data-bundle] img");
  if (wave && run) run.loop(wave, S.leanWind.w, 700, 2);
}
const TWIG_Y = 14;
function cardsFor(run, P) {
  const st = run.ps || (run.ps = { els: {} });
  const cards = DECOR.forPass(run.owner);
  const pick = (kind, minW, room, not) => {
    const ok = cards.filter((c) => c.width >= minW && c.room >= room && c.el !== not);
    const had = ok.find((c) => c.el === st.els[kind]);
    if (had) return had;
    // on the screen first, then where the card above is covered least (at the right end, where the scene stands)
    const w = kind === "church" ? 96 : 116, seen = byTop(ok, (c) => c.top < innerHeight), pool = seen.length ? seen : byTop(ok);
    const cost = (c) => inkCost(c, c.l + c.width - 8 - w, w, room - 4, []);
    return blankFirst([...pool].sort((a, b) => cost(a) - cost(b)), { w, up: room - 4 })[0] || null;
  };
  let house = pick("house", HOUSE_W, HOUSE_ROOM);
  let church = null;
  if (P.c === 2) {
    church = pick("church", CHURCH_W, CHURCH_ROOM, house && house.el);
    if (!church) { church = pick("church", CHURCH_W, CHURCH_ROOM); if (church) house = null; }
  }
  if (church) st.els.church = church.el;
  if (house) st.els.house = house.el;
  return { church, house };
}
// The decorations for this sequence; → { church, house: { card, d, x } | null }.
function stageFor(run, P) {
  const S = sprites(), { church, house } = cardsFor(run, P), st = run.ps, out_ = { church: null, house: null };
  const gone = (key) => { const d = st[key]; if (d && !d.dead) { st[key] = null; d.leaving = true; d.data.off = true; DECOR.redraw(d); } };
  if (church) {
    const data = { snow: P.snow, fog: P.fog, el: church.el };
    let d = propLive(st.churchD);
    if (!d) {
      d = st.churchD = run.decorate({
        id: "ps-church", zone: "top-right", slide: false, w: S.church.w, h: S.church.h, inset: 8, sink: 0, data,
        pick: (cs, dd) => cs.filter((c) => c.el === dd.data.el), draw: drawChurch,
        grow: (b) => fadeIn(b, 600), leave: fadeOut, keep: () => cell(run.ctx()) === 2,
      });
    } else { Object.assign(d.data, data); DECOR.redraw(d); }
    const box = firstBox(d);
    if (box) out_.church = { card: church, d, x: box.x };
  }
  if (house) {
    const data = { run, door: 0, snow: P.snow, lamp: P.lamp, twig: P.twig, bundle: P.bundle, wet: P.wet, wind: P.wind, el: house.el };
    let d = propLive(st.houseD), fresh = false;
    if (!d) {
      fresh = true;
      d = st.houseD = run.decorate({
        id: "ps-house", zone: "top-right", slide: false, w: S.house.w, h: S.house.h, inset: 8, sink: 0, data,
        pick: (cs, dd) => cs.filter((c) => c.el === dd.data.el), draw: drawHouse,
        grow: (b) => fadeIn(b, 600), leave: fadeOut, keep: () => cell(run.ctx()) !== 2 || !st.oneCard,
      });
    }
    const had = { bundle: d.data.bundle, twig: d.data.twig };
    Object.assign(d.data, data);
    DECOR.redraw(d);
    const box = firstBox(d);
    if (box) {
      // what was not there a moment ago comes in by a fade
      if (!fresh) for (const k of ["bundle", "twig"]) if (P[k] && !had[k]) { const el = box.el.querySelector(`[data-${k}]`); if (el) run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900 }); }
      out_.house = { card: house, d, x: box.x };
    }
  }
  st.oneCard = P.c === 2 && !house;
  if (P.c === 2 && !house) gone("houseD");
  return out_;
}
const setHouse = (X, o) => { const d = X.at.house.d; Object.assign(d.data, o); if (!d.dead) DECOR.redraw(d); };

// ---- the figures
const alive = (v) => { if (!v) throw STOP; return v; };
const fade = (X, a, from, to, ms = 500) => X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms).then((ok) => { if (ok) a.el.style.opacity = String(to); return ok; });
function figure(X, sheet, name, mouth, o = {}) {
  const a = X.C.actor(X.S[sheet], name, { speed: o.speed || X.speed, cycle: 520, dress: (el) => LOOKS.dress(X.run, el, X.look, o.indoor ? { sweat: false } : { mouth, sweat: false }) });
  a.el.dataset.sheet = sheet;
  a.el.style.opacity = "0";
  a.G = sheet.startsWith("child") || sheet.startsWith("visitor") ? SMALL : BIG;
  return a;
}
// A thing put into an actor's hand at the given pose (it moves and mirrors with the body); → its picture.
function hold(X, a, thing, pose, grip = 0, name = thing) {
  const sp = X.S[thing], [c, r] = a.G.hand[pose];
  return X.run.wear(a.el, sp, 2 * (c + 1) + 1 - sp.w / 2, 2 * (r + 1) + 2 - sp.h + grip, name);
}
const CARRIER = { name: "carrier" };
// A figure turned to the left takes the sheet with its ribbons forward, so that they stream the same way.
const turnRibbons = (X, a, i) => {
  if (!X.P.wind || X.P.wet) return;
  a.el.dataset.sheet = `${kidSheet(X.P, i)}Back`;
  a.strips[0].src = X.S[a.el.dataset.sheet].url;
};
const kid = (X, i, mouth = [9, 33]) => figure(X, kidSheet(X.P, i), CARRIER.name, mouth, { speed: X.speed });

// ---- the church: along the card, in at the doorway, out again as they went in
async function churchScene(X, at) {
  const { C, P, run } = X, { card, x } = at.church, y = card.top - (card.cap ? 2 : 0);
  const n = card.width < 240 ? 2 : 3, right = x + DOOR.right * 2, W = X.S[kidSheet(P, 0)].w;
  const start = card.l + W / 2, edge = right - W / 2, gone = right + W / 2;
  const speed = Math.min(80, Math.max(34, (edge - start) / 5)) * P.pace, gap = P.gap, step = (gap / speed) * 1000;
  const L = cardLeg(card, -1, 0);
  const kids = [0, 1, 2].slice(0, n).map((i) => Object.assign(kid(X, i), { i }));
  if (P.c === 2 && X.look.breath) {
    const puffs = () => { if (C.halted || run.dead) return; breath(run, x + 44, y - 33); run.later(1800, puffs); };
    run.later(700, puffs);
  }
  alive(await C.wait(2200));
  // clipped at the far side of the doorway: what has passed it is inside
  const clip = (a, from, to, ms) => run.fx(a.el.sq, [{ clipPath: `inset(-30px ${from}px -30px -30px)` }, { clipPath: `inset(-30px ${to}px -30px -30px)` }], { duration: ms, fill: "forwards" });
  const goIn = async (a, i) => {
    if (i) alive(await C.wait(i * step));
    C.place(a, start, y, 1);
    fade(X, a, 0, 1, 450);
    C.pose(a, -1, 1);
    alive(await C.walk(a, L, edge, speed));
    const ms = (W / speed) * 1000;
    C.pose(a, -1, 1);
    clip(a, 0, W, ms);
    alive(await C.move(a.el, [C.at(a, edge, y), C.at(a, gone, y)], ms));
    a.x = gone;
    a.el.style.opacity = "0";
    a.el.dataset.inside = "";
  };
  alive((await Promise.all(kids.map((a, i) => safe(() => goIn(a, i))))).every((v) => v !== false));
  alive(await C.wait(4000)); // the doorway stays empty
  const comeOut = async (a, j) => {
    if (j) alive(await C.wait(j * step));
    const ms = (W / speed) * 1000;
    turnRibbons(X, a, a.i);
    C.place(a, gone, y, -1);
    clip(a, W, 0, ms);
    a.el.style.opacity = "1";
    delete a.el.dataset.inside;
    C.pose(a, -1, -1);
    alive(await C.move(a.el, [C.at(a, gone, y), C.at(a, edge, y)], ms));
    a.x = edge;
    const far = (edge - start) / speed * 1000;
    run.later(Math.max(0, far - 500), () => { if (!C.halted && !run.dead) fade(X, a, 1, 0, 500); });
    alive(await C.walk(a, L, start, speed));
  };
  alive((await Promise.all([...kids].reverse().map((a, j) => safe(() => comeOut(a, j))))).every((v) => v !== false));
  alive(await C.wait(1200));
}

// ---- the house
const floorOf = (at) => at.house.card.top - (at.house.card.cap ? 2 : 0);
async function openDoor(X) {
  setHouse(X, { door: 1 });
  alive(await X.C.wait(300));
  setHouse(X, { door: 2 });
  alive(await X.C.wait(300));
}
async function shutDoor(X) {
  alive(await X.C.wait(200));
  setHouse(X, { door: 1 });
  alive(await X.C.wait(300));
  setHouse(X, { door: 0 });
}
// In from a doorway (the house door from outside, or the inner one into the room), facing d; and away into it again.
const stepIn = (X, a, x, y, d) => { a.el.style.opacity = ""; return routeStepIn(X, a, x, d, 550, y, 4); };
const vanish = (X, a) => fade(X, a, 1, 0, 550).then(alive);
const walk = (X, a, x, carry) => { a.carry = carry ? 5 : null; return X.C.walk(a, X.leg, x).then((ok) => { alive(ok); if (carry) X.C.pose(a, 5); return ok; }); };
const doorX = (at) => at.house.x + HOUSE.door;
const inX = (at) => at.house.x + HOUSE.inner;
// Where a big figure stands so that its raised hand is at the cross.
const atCross = (at) => at.house.x + HOUSE.cross - 7;

async function waitScene(X, at) {
  const { C, P } = X, y = floorOf(at);
  alive(await C.wait(1500));
  await openDoor(X);
  if (P.who === "child") {
    const a = figure(X, `child${P.v}`, "child", [10, 13]);
    await stepIn(X, a, doorX(at), y, 1);
    await walk(X, a, at.house.x + 34);
    C.pose(a, 12, 1);
    alive(await C.wait(4500));
    await walk(X, a, doorX(at));
    await vanish(X, a);
  } else {
    const a = figure(X, `grown${P.v}`, "grown", [9, 22]);
    await stepIn(X, a, doorX(at) + 4, y, 1);
    C.pose(a, 11, 1);
    alive(await C.wait(3500));
    C.pose(a, 4, -1);
    alive(await C.wait(400));
    await vanish(X, a);
  }
  await shutDoor(X);
  alive(await C.wait(2500));
}
async function twigScene(X, at, D) {
  const { C, P, run } = X, y = floorOf(at);
  alive(await C.wait(900));
  await openDoor(X);
  const out_ = figure(X, `grown${P.v}`, "grown", [9, 22]);
  await stepIn(X, out_, doorX(at), y, 1);
  const by = at.house.x + 39;
  await walk(X, out_, by);
  C.pose(out_, 8, 1);
  alive(await C.wait(600));
  let t = hold(X, out_, "twig", "reach", 4);
  alive(await C.wait(900));
  // one hand brings it down and carries it
  t.remove(); t = hold(X, out_, "twig", "carry", 4);
  C.pose(out_, 5, 1);
  alive(await C.wait(500));
  await walk(X, out_, doorX(at), true);
  await vanish(X, out_);
  await shutDoor(X);
  const a = figure(X, `grown${P.hot ? "Hot" : ""}`, "grown", null, { indoor: true });
  t = hold(X, a, "twig", "carry", 4);
  C.place(a, inX(at), y, 1);
  C.pose(a, 5, 1);
  alive(await fade(X, a, 0, 1, 550));
  await walk(X, a, atCross(at), true);
  C.pose(a, 9, 1);
  t.remove();
  t = hold(X, a, "twig", "high", 8);
  alive(await C.wait(1400));
  // behind the cross: the wall's twig is there as the hand's one goes
  setHouse(X, { twig: true });
  diaryMark(D, "twig");
  t.remove();
  alive(await C.wait(500));
  await walk(X, a, atCross(at) - 8);
  C.pose(a, 11, 1);
  alive(await C.wait(2600));
  await walk(X, a, inX(at));
  await vanish(X, a);
  alive(await C.wait(900));
}
async function visitScene(X, at, D) {
  const { C, P, run } = X, y = floorOf(at);
  const dx = at.house.x + 20, kx = at.house.x;
  const k = figure(X, `visitor${P.v}`, "visitor", [10, 13]);
  let stick = hold(X, k, "stick", "carry", 2);
  C.place(k, at.house.card.l + k.w / 2, y, 1);
  k.carry = 5;
  fade(X, k, 0, 1, 500);
  await walk(X, k, kx, true);
  alive(await C.wait(400));
  await openDoor(X);
  const g = figure(X, `grand${P.v}`, "grand", [9, 22]);
  await stepIn(X, g, dx, y, -1);
  alive(await C.wait(400));
  // the stick: from the child's hand into the grandparent's
  C.pose(k, 7, 1);
  stick.remove();
  stick = hold(X, k, "stick", "give", 2);
  C.pose(g, 7, -1);
  alive(await C.wait(1300));
  stick.remove();
  stick = hold(X, g, "stick", "give", 2);
  alive(await C.wait(900));
  // the sweets: the stick goes to the other side, the bag comes forward in the hand
  stick.remove();
  C.pose(g, 13, -1);
  stick = hold(X, g, "stick", "back", 2);
  C.pose(k, 7, 1);
  let bag = hold(X, g, "bag", "give", 6);
  alive(await C.wait(1300));
  bag.remove();
  bag = hold(X, k, "bag", "give", 6);
  C.pose(g, 12, -1);
  alive(await C.wait(1100));
  C.pose(k, 10, 1);
  bag.remove();
  bag = hold(X, k, "bag", "pocket", 6);
  alive(await C.wait(900));
  bag.remove(); // into the pocket
  diaryMark(D, "visit");
  alive(await C.wait(700));
  k.carry = null;
  const away = (async () => {
    const ms = Math.abs(k.x - at.house.card.l - k.w / 2) / k.speed * 1000;
    run.later(Math.max(0, ms - 500), () => { if (!C.halted && !run.dead) fade(X, k, 1, 0, 500); });
    await walk(X, k, at.house.card.l + k.w / 2);
  })();
  await safe(() => vanish(X, g));
  await safe(() => shutDoor(X));
  alive(await safe(() => away) !== false);
  alive(await C.wait(600));
}
async function lookScene(X, at, D) {
  const { C, P, run } = X, y = floorOf(at), form = P.form;
  diaryMark(D, "look", (D.st.look || 0) + 1);
  if (form === 0) {
    const a = figure(X, `child${P.hot ? "Hot" : ""}`, "child", null, { indoor: true });
    alive(await C.wait(900));
    await stepIn(X, a, inX(at), y, 1);
    await walk(X, a, atCross(at) - 6);
    C.pose(a, 12, 1);
    alive(await C.wait(4500));
    await walk(X, a, inX(at));
    await vanish(X, a);
  } else {
    // the twig has slipped a little on its own
    const img = () => { const b = firstBox(at.house.d); return b && b.el.querySelector("[data-twig]"); };
    const tip = (from, to, ms) => { const el = img(); if (el) run.fx(el, [{ transform: `rotate(${from}deg)` }, { transform: `rotate(${to}deg)` }], { duration: ms, fill: "forwards" }); };
    alive(await C.wait(600));
    tip(0, 38, 900);
    alive(await C.wait(1300));
    const a = figure(X, `grown${P.hot ? "Hot" : ""}`, "grown", null, { indoor: true });
    await stepIn(X, a, inX(at), y, 1);
    await walk(X, a, atCross(at));
    C.pose(a, 9, 1);
    alive(await C.wait(700));
    tip(38, 0, 700);
    alive(await C.wait(1300));
    await walk(X, a, inX(at));
    await vanish(X, a);
  }
  alive(await C.wait(1200));
}
async function lampScene(X, at) {
  const { C, P } = X, y = floorOf(at);
  alive(await C.wait(900));
  const a = figure(X, `${P.who}${P.hot ? "Hot" : ""}`, P.who, null, { indoor: true });
  await stepIn(X, a, inX(at), y, 1);
  await walk(X, a, atCross(at) - 6);
  C.pose(a, 11, 1);
  alive(await C.wait(4500));
  await walk(X, a, inX(at));
  await vanish(X, a);
  alive(await C.wait(1200));
}
// No card wide enough: one child with its bundle (the morning), or the grown-up with the twig, along the bottom.
async function alongBottom(X, side) {
  const { C, P, S } = X;
  const speed = bottomSpeed(innerWidth, P.pace), ms = ((innerWidth + 80) / speed) * 1000;
  let a;
  if (P.c === 2) { a = kid(X, 0); if (side < 0) turnRibbons(X, a, 0); }
  else {
    a = figure(X, `grown${P.v}`, "grown", [9, 22], { speed });
    a.carry = 5;
    hold(X, a, "twig", "carry", 4);
  }
  a.el.style.opacity = "1";
  alive(await C.stroll(a, side, ms));
}

async function palmsonntag(run, ctx) {
  const D = diaryOf(run, "palmsonntagDate", { side: 1 });
  const P = story(ctx, D.st);
  if (!(await run.settle(1200))) return;
  const S = sprites(), at = stageFor(run, P);
  const host = P.c === 2 ? at.church : at.house;
  const side = D.side;
  D.side = -D.side;
  const leg = host ? cardLeg(host.card, -1, 0) : null;
  const speed = 46 * P.pace;
  return castPass(run, { side: host ? -1 : side, legs: leg ? [leg] : null, speed, cycle: 520, stand: 4, halt: () => { if (at.house && at.house.d && !at.house.d.dead) setHouse({ at }, { door: 0 }); } }, async (C) => {
    const X = { run, ctx, P, S, C, at, leg, speed, look: LOOKS.of(ctx) };
    if (!host) { await alongBottom(X, side); return true; }
    if (!(await C.wait(500))) return false;
    if (P.scene === "church") await churchScene(X, at);
    else if (P.scene === "wait") await waitScene(X, at);
    else if (P.scene === "twig") await twigScene(X, at, D);
    else if (P.scene === "visit") await visitScene(X, at, D);
    else if (P.scene === "look") await lookScene(X, at, D);
    else await lampScene(X, at);
    return true;
  });
}

defineSeason({
  id: "palmsonntag-de",
  name: "Palmsonntag",
  since: "0.3.4",
  version: 2,
  aka: ["Palmbuschen", "Palmbesen"],
  cultures: ["germany"],
  date: DATE.westernEaster(-7),
  region: "nationwide",
  parts: { lead: { days: 0 }, day: {}, after: { days: 0 } },
  play: palmsonntag,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "a child with its bundle", select: '[data-sf-actor="carrier"]' },
    decor: { name: "the church", id: "ps-church", min: 1 },
  },
  internals: { ART, PS_PAL, KIDS, PEOPLE, BIG, SMALL, BUNCH, DOOR, HOUSE, story, sceneOf, kidSheet, bottomSpeed, sprites, CHURCH_W, HOUSE_W },
});
} // end of the show's own code
}

// Skyfolk 0.3.5, show file "gayant-fr": built from src/seasons/gayant-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "gayant-fr";
export const helpers = ["diary","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, PAL, PIXEL_IMG, actorAt, blankFirst, breath, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, fadeIn, fadeOut, fr, frameEl, frameHtml, grid, headroom, lazyArt, line, onCardEl, out, pen, puff, px, rise, safe, setDecor, shown, snowTop, sway, trailing, windOf } = K;
{ // the show's own code
// gayant-fr: Fêtes de Gayant, Douai's wicker giants (Gayant, Marie Cagenon, Jacquot, Fillon and Binbin walk, dance and go home on the Sunday to Tuesday after 5 July)
//
// The giants are carried by porters and keep to the bottom edge of the screen,
// the only street high enough. The house, the café and the fair are plain
// buildings without signs. The eye at the door, the feather, the hours and the
// weather are the show's own. No squint, no wheel float, no town arms.

// ---- art
const GY_PAL = {
  ...PAL,
  s: "#f0c09a", S: "#c98a68", m: "#8a3b34", c: "#e0705c", k: "#241c1c", w: "#f4f2ea", W: "#cfcdc4",
  r: "#c8322e", R: "#8a1f1f", X: "#e8842c", K: "#2a2630", G: "#3f8a4a", Y: "#d9a82c", y: "#ffd84a",
  B: "#2f5fae", b: "#7fa9dd", N: "#28365c", t: "#b9c2cc", T: "#6c7582", q: "#c99a55", Q: "#8d6430", h: "#6b4528",
  H: "#cfccc8", a: "#5a3a22", f: "#d8a84a", P: "#b4573c", p: "#8c3f2c", M: "#d9cdb4", D: "#5b3a24", E: "#40281a",
  L: "#ffd98a", x: "#140f14", V: "#4a4d5c", z: "#4a403a", Z: "#8a7a6c", j: "#d8f0f6", J: "#6fa8c0", U: "#4a5470",
  i: "#f6faff", I: "#8fa3bd", 4: "#1c1418", 5: "#e4dfd2", 6: "#9097a8", 1: "#1f9c8c", 2: "#8a4fb0", 3: "#ef8fb0", F: "#c9b27a",
};
const rect = (H, x0, x1, y0, y1, ch) => { for (let y = y0; y <= y1; y++) H(x0, x1, y, ch); };

// ---- the giants. A giant is drawn upright on a grid gw wide, H rows of body
// above the ground (plus 4 rows of headroom for the lance and the plume); the
// part above the waist is then leaned (bows, sways, the wind) over the skirt.
const HEAD_ROOM = 4;
const DIMS = {
  gayant: { H: 88, w: 64, waist: 46, hem: 34, top: 20, head: 14 },
  small: { H: 66, w: 50, waist: 35, hem: 27, top: 16, head: 11 }, // Gayant on a phone
  marie: { H: 66, w: 50, waist: 36, hem: 32, top: 12, head: 11 },
  jacquot: { H: 39, w: 34, waist: 22, hem: 19, top: 8, head: 9 },
  fillon: { H: 36, w: 32, waist: 20, hem: 19, top: 7, head: 8 },
  binbin: { H: 30, w: 34, waist: 16, hem: 18, top: 5, head: 9 },
};
// Frames. view: f front, r / l profile, q / p three quarters. legs: the porters' step.
const GF = [
  { lean: -3, legs: 0 }, { lean: 0, legs: 1 }, { lean: 3, legs: 2 }, { lean: 0, legs: 3 }, // 0-3 walk
  { legs: 1 }, { view: "q", legs: 1 }, { view: "p", legs: 1 }, // 4 stand, 5 looks right, 6 left
  { view: "q", lean: 12, drop: 9, legs: 1 }, { view: "p", lean: -12, drop: 9, legs: 1 }, // 7 8 bows
  { view: "r", flare: 1, legs: 0 }, { view: "l", flare: 1, legs: 2 }, { view: "q", flare: 1, legs: 3 }, { view: "p", flare: 1, legs: 1 }, // 9-12 turning
  { view: "p", lean: -13, drop: 5, legs: 1 }, // 13 leaning in at the door
  { lean: 4, drop: 7, legs: 1, act: 1 }, { legs: 1, act: 2 }, // 14 under the beam / fan up, rattle shaken; 15
  { legs: 1, hem: 1 }, { legs: 1, hem: 1, peep: 1 }, { legs: 1, hem: 1, peep: 1, give: 1 }, // 16 hem lifted, 17 two faces, 18 the hat pushed out
  { legs: 1, hand: 1 }, { legs: 1, hand: 2 }, { legs: 1, hand: 3 }, // 19 a porter's hand out, 20 full glass, 21 empty
  { view: "q", lean: 6, legs: 1 }, { lean: -2, drop: 3, legs: 1, squash: 1 }, // 22 sideways try, 23 the bump
  // 24-27 walking in at the door: the head bowed, the plume trailing behind, the lance or the fan carried in front
  { lean: 14, drop: 7, legs: 0, enter: 1 }, { lean: 13, drop: 8, legs: 1, enter: 1 }, { lean: 15, drop: 7, legs: 2, enter: 1 }, { lean: 16, drop: 8, legs: 3, enter: 1 },
];
const GI = { stand: 4, right: 5, left: 6, bowR: 7, bowL: 8, turn: [11, 9, 10, 12], lean: 13, beam: 14, act: 14, act2: 15, hem: 16, peep: 17, hat: 18, hand: 19, full: 20, empty: 21, side: 22, bump: 23, in: 24 };

function face(P, H, cx, y, n, view, c = {}) {
  // head of n columns centred on cx, top row y; eyes and a mouth in every view
  const half = n >> 1, x0 = cx - half, x1 = x0 + n - 1, h = n + 1;
  rect(H, x0, x1, y + 1, y + h - 2, "s"); H(x0 + 1, x1 - 1, y, "s"); H(x0 + 1, x1 - 1, y + h - 1, "s");
  const ey = y + Math.round(h * 0.4), my = y + Math.round(h * 0.75);
  const sh = view === "q" ? 2 : view === "p" ? -2 : 0;
  if (view === "r" || view === "l") {
    const d = view === "r" ? 1 : -1, edge = d > 0 ? x1 : x0;
    P(edge + d, ey + 1, "s"); P(edge + d, ey + 2, "s"); // the nose
    P(edge - 2 * d, ey, "k"); P(edge - 2 * d, ey + 1, "k");
    H(Math.min(edge - 3 * d, edge - d), Math.max(edge - 3 * d, edge - d), my, "m");
    for (let k = y + 1; k < y + h - 2; k++) { P(x0 + (d > 0 ? 0 : n - 1), k, c.hair || "a"); P(x0 + (d > 0 ? 1 : n - 2), k, c.hair || "a"); }
  } else {
    const e = Math.max(1, Math.round(n / 4));
    P(cx - e - 1 + sh, ey, "k"); P(cx + e + sh, ey, "k");
    if (n > 10) { P(cx - e - 1 + sh, ey + 1, "k"); P(cx + e + sh, ey + 1, "k"); }
    H(cx - 2 + sh, cx + 1 + sh, my, "m");
    P(x0 + 1, ey + 2, "c"); P(x1 - 1, ey + 2, "c");
    for (let k = y + 1; k < y + Math.round(h * 0.7); k++) { P(x0, k, c.hair || "a"); P(x1, k, c.hair || "a"); }
  }
}
// A plume or feathers: up, drooping in the rain, streaming in the wind.
function feathers(P, H, x, y, len, ch, mode) {
  for (let i = 0; i < len; i++) {
    const dx = mode === "trail" ? Math.round((i * i) / (len * 2)) : mode === "wind" ? -i - 1 : mode === "droop" ? -Math.round(i / 3) - (i > len / 2 ? 2 : 0) : -Math.round((i * i) / (len * 2));
    const dy = mode === "wind" ? -Math.round(i / 4) : mode === "droop" ? (i < len / 2 ? -i : -Math.round(len / 2) + (i - Math.round(len / 2))) : -i;
    H(x + dx - 1, x + dx + 1, y + dy, ch);
  }
}
// The porters under the hem, seen as a row of separate dark shoes over light socks with a clear gap between each:
// n feet, `unit` columns apart. The sock and shoe colours (4 5 6) get no outline (ringed), so the gaps stay open.
function porters(H, cx, y0, ground, n, step, unit) {
  const w = unit - 2, x0 = cx - Math.floor((n * unit - 2) / 2);
  for (let i = 0; i < n; i++) {
    const x = x0 + i * unit, up = (step === 0 && i % 2 === 0) || (step === 2 && i % 2 === 1) ? 1 : 0, sx = x + ((w - 2) >> 1);
    for (let y = y0; y <= ground - 2 - up; y++) { H(sx, sx, y, "5"); H(sx + 1, sx + 1, y, "6"); }
    H(x, x + w - 1, ground - 1 - up, "4"); H(x, x + w - 1, ground - up, "4");
  }
}
function skirt(P, H, cx, y0, y1, top, hem, cloth, lifted) {
  for (let y = y0; y <= y1; y++) {
    const w = Math.round(top + ((hem - top) * (y - y0)) / Math.max(1, y1 - y0)), a = cx - (w >> 1), b = a + w - 1;
    for (let x = a; x <= b; x++) {
      let ch = cloth(x, y, x - a, b - x, y1 - y);
      if (ch === "q" && ((x + y) % 4 === 0 || y % 5 === 0)) ch = "Q";
      if (lifted && y > y1 - 4 && Math.abs(Math.abs(x - cx) - 7) < 5) continue;
      P(x, y, ch);
    }
  }
}
// wx: "" | droop (rain) | wind | snow | cold
function giantFrame(who, f, wx = "") {
  const d = DIMS[who], o = GF[f], Hh = d.H, gw = d.w, rows = Hh + HEAD_ROOM, cx = gw >> 1;
  const view = o.view || "f", wind = wx === "wind", droop = wx === "droop", fm = o.enter ? "trail" : wind ? "wind" : droop ? "droop" : "up";
  const snow = wx === "snow", cold = snow || wx === "cold";
  const low = grid(gw, rows), up = grid(gw, rows);
  const [P, H, V] = pen(low), [p, h, v] = pen(up);
  const ground = rows - 1, waist = ground - (Hh - d.waist), top = HEAD_ROOM, big = who === "gayant" || who === "small" || who === "marie";
  const hemY = ground - 6 - (o.flare ? 3 : 0) - (o.hem && who !== "marie" ? 1 : 0), hem = d.hem + (o.flare ? 8 : 0);
  const waistW = Math.round(d.hem * (who === "binbin" ? 0.62 : 0.5));
  porters(H, cx, o.flare ? hemY + 1 : ground - 5, ground, big ? 6 : 2, o.legs, who === "small" ? 5 : 6);
  const sk = {
    gayant: (x, y, l, r, b) => (b < 1 ? "Q" : "q"),
    small: (x, y, l, r, b) => (b < 1 ? "Q" : "q"),
    marie: (x, y, l, r, b) => (b < 3 ? "K" : (x + (wind ? y >> 1 : 0)) % 7 < 3 ? "K" : "X"),
    jacquot: (x, y, l, r, b) => (b < 2 ? "Y" : b < 4 ? "G" : "r"),
    fillon: (x, y, l, r, b) => (b === 3 || b === 4 ? "K" : b === 2 ? "Y" : "B"),
    binbin: (x, y, l, r, b) => (b < 2 ? "b" : (x + 1) % 6 < 2 ? "b" : "w"),
  }[who];
  skirt(P, H, cx + (wind ? 0 : 0), waist, hemY, waistW, hem, sk, o.hem);
  if (wind) for (let y = waist + 2; y <= hemY; y++) { const w = Math.round(waistW + ((hem - waistW) * (y - waist)) / (hemY - waist)); h(0, 0, y, "."); H(cx - (w >> 1) - 1 - Math.round((y - waist) / 4), cx - (w >> 1), y, who === "marie" ? "X" : who === "binbin" ? "b" : who === "fillon" ? "B" : who === "jacquot" ? "r" : "q"); }
  // ---- above the waist
  const headN = d.head, headTop = who === "binbin" ? top + 6 : top + d.top - (who === "gayant" ? 6 : who === "small" ? 5 : who === "marie" ? 0 : 1);
  const neck = headTop + headN + 1, shW = Math.round(waistW * (view === "r" || view === "l" ? 0.85 : 1.15)) + 2;
  const sx0 = cx - (shW >> 1), sx1 = sx0 + shW - 1;
  // a thick cap of snow on the top of a plume or of feathers, with a blue-grey underside
  const snowTop = (x0, x1, y1) => {
    for (let x = x0; x <= x1; x++) for (let y = 0; y < y1; y++) if (up[y][x] !== ".") { h(x, x, y - 1, "n"); h(x, x, y, "n"); h(x, x, y + 1, "n"); h(x, x, y + 2, "I"); break; }
  };
  const armY = neck + 2, handY = neck + Math.round((waist - neck) * 0.75), k = big ? 2 : 1;
  const arm = (x0, y0, x1, y1, ch, glove) => { for (let i = 0; i <= k; i++) line(up, x0 + i, y0, x1 + i, y1, ch); rect(h, x1, x1 + k, y1, y1 + k, glove || "s"); };
  const torso = (ch) => rect(h, sx0 + 1, sx1 - 1, neck, waist, ch);
  if (who === "gayant" || who === "small") {
    // the cape behind, red edged with black
    for (let y = neck; y <= waist + 14; y++) {
      const t = (y - neck) / (waist + 14 - neck), flow = wind ? Math.round(14 * t) : 0;
      const a = sx0 - 3 - Math.round(5 * t) - flow, b = o.enter ? sx1 : wind ? sx1 - 2 : sx1 + 3 + Math.round(5 * t);
      h(a, b, y, "r"); p(a, y, "K"); p(a + 1, y, "K"); if (!wind) { p(b, y, "K"); p(b - 1, y, "K"); }
      if (y >= waist + 13) h(a, b, y, "K");
    }
    torso("t"); rect(h, sx0 + 1, sx0 + 2, neck, waist, "T"); v(cx + (view === "q" ? 2 : view === "p" ? -2 : 0), neck + 2, waist - 3, "T"); h(sx0 + 1, sx1 - 1, waist - 2, "T"); h(sx0 + 1, sx1 - 1, waist - 1, "Y");
    face(p, h, cx, headTop, headN, view);
    // helmet and plume
    const hx0 = cx - (headN >> 1);
    rect(h, hx0, hx0 + headN - 1, headTop - 3, headTop + 1, "t"); h(hx0 + 2, hx0 + headN - 3, headTop - 4, "t"); h(hx0 - 1, hx0 + headN, headTop + 1, "T");
    v(hx0, headTop + 2, headTop + 7, "T"); v(hx0 + headN - 1, headTop + 2, headTop + 7, "T");
    feathers(p, h, cx - 1, headTop - 5, who === "gayant" ? 10 : 7, "r", fm);
    feathers(p, h, cx + 2, headTop - 5, who === "gayant" ? 8 : 6, "w", fm);
    if (snow) { snowTop(cx - 12, cx + 12, headTop - 4); h(hx0 + 1, hx0 + headN - 2, headTop - 4, "n"); h(hx0 - 1, hx0 + headN, headTop, "n"); h(sx0 - 2, sx0 + 4, neck, "n"); h(sx1 - 4, sx1 + 2, neck, "n"); }
    // the sword at his side
    line(up, sx0 - 1, waist - 4, sx0 - 6, waist + 18, "T"); line(up, sx0, waist - 4, sx0 - 5, waist + 18, "t"); h(sx0 - 4, sx0 + 2, waist - 5, "Y"); v(sx0, waist - 9, waist - 6, "h");
    // the lance, upright in his right hand (our right)
    const lx = gw - (who === "gayant" ? 8 : 6);
    if (!o.enter) {
      v(lx, 3, waist + 20, "h"); v(lx + 1, 3, waist + 20, "Q");
      h(lx - 1, lx + 2, 4, "t"); h(lx, lx + 1, 2, "t"); h(lx, lx + 1, 3, "t"); p(lx, 0, "t"); p(lx, 1, "t"); p(lx + 1, 1, "t");
      arm(sx1 - 1, armY, lx - 1, handY, "t", "w");
    } // going in, it is carried level: drawn after the bow, below
    // the shield with a plain D
    const sw = who === "gayant" ? 15 : 12, sh = who === "gayant" ? 20 : 16, x = Math.max(1, sx0 - sw + 3), y = neck + 6;
    arm(sx0 + 1, armY, x + sw - 4, y + 6, "t", "w");
    for (let j = 0; j < sh; j++) { const cut = j > sh - 6 ? j - (sh - 6) : 0; h(x + cut, x + sw - 1 - cut, y + j, j === 0 || cut ? "Y" : "w"); p(x + cut, y + j, "Y"); p(x + sw - 1 - cut, y + j, "Y"); }
    const dh = sh - 9, dx = x + 4, dy = y + 3;
    rect(h, dx, dx + 1, dy, dy + dh - 1, "B"); h(dx, dx + sw - 10, dy, "B"); h(dx, dx + sw - 10, dy + 1, "B"); h(dx, dx + sw - 10, dy + dh - 2, "B"); h(dx, dx + sw - 10, dy + dh - 1, "B");
    rect(h, dx + sw - 9, dx + sw - 8, dy + 2, dy + dh - 3, "B");
  } else if (who === "marie") {
    torso("X"); rect(h, cx - 3, cx + 2, neck, waist, "K"); h(sx0 + 1, sx1 - 1, waist, "K");
    face(p, h, cx, headTop, headN, view, { hair: "a" });
    const hx0 = cx - (headN >> 1);
    rect(h, hx0 - 1, hx0 + headN, headTop - 3, headTop, "r"); h(hx0 - 3, hx0 + headN + 2, headTop + 1, "w"); h(hx0 - 3, hx0 + headN + 2, headTop, "r");
    h(hx0 - 1, hx0 + headN, headTop - 2, "w");
    const tail = wind || o.enter ? -4 : 4;
    line(up, hx0 + headN, headTop + 2, hx0 + headN + tail, headTop + 11, "r"); line(up, hx0 + headN + 1, headTop + 2, hx0 + headN + tail + 1, headTop + 11, "r");
    feathers(p, h, cx - 1, headTop - 4, 8, "w", fm); feathers(p, h, cx + 4, headTop - 4, 6, "w", fm);
    if (snow) { snowTop(cx - 8, cx + 8, headTop - 3); h(hx0 - 2, hx0 + headN + 1, headTop - 3, "n"); h(sx0, sx0 + 4, neck, "n"); h(sx1 - 4, sx1, neck, "n"); }
    // white sleeves; the fan in her right hand, at the waist or up by her face
    const up2 = o.act === 1, mid = o.act === 2;
    const hx = o.enter ? cx - 2 : sx1 + (up2 ? 4 : 6), hy = up2 ? headTop + headN - 1 : mid ? neck + 7 : handY;
    arm(sx1 - 1, armY, hx, hy, "w");
    for (let a = -3; a <= 3; a++) { line(up, hx + 1, hy - 1, hx + 1 + a * 2, hy - 9 + Math.abs(a), a % 2 ? "W" : "w"); p(hx + 1 + a * 2, hy - 10 + Math.abs(a), "w"); p(hx + 2 + a * 2, hy - 9 + Math.abs(a), "w"); }
    arm(sx0 + 1, armY, sx0 - 3, handY - 2, "w");
    h(sx0 + 1, sx1 - 1, neck, "w");
  } else if (who === "jacquot") {
    for (let y = neck; y <= waist; y++) h(sx0 - 2 - (wind ? y - neck : 0), sx0 + 2, y, "B");
    torso("r"); h(sx0 + 1, sx1 - 1, neck + 4, "G"); h(sx0 + 1, sx1 - 1, neck + 5, "Y"); h(sx0 + 1, sx1 - 1, waist - 1, "G");
    face(p, h, cx, headTop, headN, view, { hair: "a" });
    h(cx - 6, cx + 5, neck, "w"); for (let x = cx - 6; x <= cx + 5; x += 2) p(x, neck + 1, "w");
    const hx0 = cx - (headN >> 1);
    rect(h, hx0 - 1, hx0 + headN, headTop - 2, headTop + 1, "B"); h(hx0 + 1, hx0 + headN - 2, headTop - 3, "B");
    feathers(p, h, cx - 1, headTop - 3, 6, "1", fm); p(cx - 3, headTop - 7, "y");
    arm(sx0 + 1, armY, sx0 - 2, handY, "r"); arm(sx1 - 1, armY, sx1 + 2, o.act ? neck + 2 : handY, "r");
    if (snow) h(hx0 + 1, hx0 + headN - 2, headTop - 3, "n");
  } else if (who === "fillon") {
    torso("B"); h(sx0 + 1, sx1 - 1, waist - 2, "K"); h(sx0 + 1, sx1 - 1, waist - 1, "Y");
    face(p, h, cx, headTop, headN, view, { hair: "f" });
    for (let i = -3; i <= 3; i++) p(cx + i, neck + 2 + Math.round(3 - Math.abs(i)), "y");
    const hx0 = cx - (headN >> 1);
    rect(h, hx0 - 2, hx0 + headN + 1, headTop - 1, headTop + 1, "K"); rect(h, hx0, hx0 + headN - 1, headTop - 3, headTop - 2, "K");
    feathers(p, h, cx, headTop - 3, 5, "w", fm); feathers(p, h, cx + 3, headTop - 2, 4, "w", fm);
    arm(sx0 + 1, armY, sx0 - 2, handY, "B"); arm(sx1 - 1, armY, sx1 + 2, o.act ? neck + 2 : handY, "B");
    if (snow) h(hx0, hx0 + headN - 1, headTop - 3, "n");
  } else { // Binbin
    torso("w"); v(sx0 + 2, neck, waist, "b"); v(sx1 - 2, neck, waist, "b"); h(sx0 + 1, sx1 - 1, waist, "b");
    face(p, h, cx, headTop, headN, view, { hair: "f" });
    const hx0 = cx - (headN >> 1), flat = o.squash ? 2 : 0;
    rect(h, hx0 - 1, hx0 + headN, headTop - 2 + flat, headTop + 1, "w"); h(hx0 + 1, hx0 + headN - 2, headTop - 4 + flat, "b"); h(hx0, hx0 + headN - 1, headTop - 3 + flat, "w");
    h(hx0 - 1, hx0 + headN, headTop, "b"); v(hx0 - 1, headTop + 1, headTop + 6, "w"); v(hx0 + headN, headTop + 1, headTop + 6, "w");
    for (let i = -4; i <= 4; i += 2) p(cx + i, neck + 1 + (Math.abs(i) < 3 ? 1 : 0), "y");
    // the rattle in one hand, the toy windmill in the other
    const ry = o.act ? neck - 2 : neck + 6, rx = sx1 + (o.act === 2 ? 5 : 3);
    arm(sx1 - 1, armY, sx1 + 2, ry + 1, "w");
    v(rx, ry - 3, ry + 1, "h"); rect(h, rx - 2, rx + 2, ry - 7, ry - 4, "F"); h(rx - 1, rx + 1, ry - 8, "F"); p(rx, ry - 6, "h");
    const mx = Math.max(4, sx0 - 4), my = neck - 2;
    arm(sx0 + 1, armY, mx, neck + 7, "w");
    v(mx, my, neck + 8, "h");
    const spin = o.act === 2 || (wind && f % 2);
    if (spin) { for (let i = 1; i <= 3; i++) { p(mx + i, my - i, "r"); p(mx - i, my + i, "r"); p(mx + i, my + i, "y"); p(mx - i, my - i, "y"); p(mx + i, my - i + 1, "r"); p(mx - i, my - i + 1, "y"); } }
    else { h(mx - 3, mx - 1, my, "r"); h(mx - 2, mx - 1, my - 1, "r"); h(mx + 1, mx + 3, my, "r"); h(mx + 1, mx + 2, my + 1, "r"); v(mx, my - 3, my - 1, "y"); v(mx + 1, my - 3, my - 2, "y"); v(mx, my + 1, my + 3, "y"); v(mx - 1, my + 2, my + 3, "y"); }
    p(mx, my, "k");
  }
  if (cold && who === "binbin") { rect(h, cx - 6, cx + 5, neck - 1, neck + 1, "r"); rect(h, cx + 3, cx + 6, neck + 2, waist + 6, "r"); for (let y = neck + 3; y <= waist + 6; y += 3) h(cx + 3, cx + 6, y, "w"); }
  // lean the upper part over the skirt
  const lean = (o.lean || 0) + (wind ? 4 : 0), drop = o.drop || 0;
  const scale = Hh / 88;
  for (let y = 0; y < rows; y++) for (let x = 0; x < gw; x++) {
    if (up[y][x] === ".") continue;
    const t = y < waist ? (waist - y) / (waist - top) : 0;
    const tx = x + Math.round(lean * t * scale), ty = y + Math.round(drop * Math.min(1, t * 1.4) * scale);
    px(low, tx, ty, up[y][x]);
    if (drop && y < waist) px(low, tx, ty + 1, low[ty + 1] && low[ty + 1][tx] === "." ? up[y][x] : low[ty + 1] ? low[ty + 1][tx] : ".");
  }
  if (o.enter && (who === "gayant" || who === "small")) {
    const y = waist - 5, from = cx - (who === "small" ? 19 : 23), to = cx + (who === "small" ? 9 : 13);
    line(low, from + 4, y, to, y + 2, "h"); line(low, from + 4, y + 1, to, y + 3, "Q");
    H(from, from + 3, y, "t"); H(from + 2, from + 4, y - 1, "t"); H(from + 2, from + 4, y + 1, "t");
    const sh = Math.round((lean * scale * (waist - armY)) / (waist - top)), hx = to - 5;
    for (let i = 0; i <= 2; i++) line(low, sx1 - 2 + sh + i, armY + drop, hx + i, y, "t");
    rect(H, hx, hx + 2, y, y + 2, "w");
  }
  // the porters: two faces peeping, a hat pushed out, a hand out with a glass
  // the girl's brown hair on the left, the fair boy who crept in after her on the right
  if (o.peep) [[-7, "a"], [7, "f"]].forEach(([dx, hair]) => { const x = cx + dx; rect(H, x - 4, x + 3, ground - 7, ground - 1, "s"); H(x - 4, x + 3, ground - 8, hair); H(x - 3, x + 2, ground - 9, hair); V(x - 4, ground - 7, ground - 3, hair); P(x - 2, ground - 5, "k"); P(x + 1, ground - 5, "k"); H(x - 2, x + 1, ground - 2, "m"); });
  if (o.give) { line(low, cx + 11, ground - 7, cx + 17, ground - 5, "w"); line(low, cx + 11, ground - 6, cx + 17, ground - 4, "w"); rect(H, cx + 17, cx + 19, ground - 5, ground - 3, "s"); H(cx + 18, cx + 21, ground - 7, "B"); H(cx + 18, cx + 23, ground - 6, "B"); }
  if (o.hand) {
    const x = cx + (hem >> 1) - 4, y = ground - 9;
    for (let j = 0; j < 2; j++) line(low, x, y + 3 + j, x + 6, y + j, "w");
    rect(H, x + 6, x + 8, y - 1, y + 1, "s");
    if (o.hand > 1) { rect(H, x + 7, x + 9, y - 5, y - 1, "i"); if (o.hand === 2) rect(H, x + 7, x + 9, y - 3, y - 1, "v"); V(x + 7, y - 5, y - 1, "J"); V(x + 9, y - 5, y - 1, "J"); }
  }
  return out(low);
}
const GIANT_WHO = ["gayant", "small", "marie", "jacquot", "fillon", "binbin"];
const GIANT_WX = ["", "droop", "wind", "snow", "cold"];
const giantKey = (who, wx) => `${who}${wx ? wx[0].toUpperCase() + wx.slice(1) : ""}`;
const GIANTS = Object.fromEntries(GIANT_WHO.flatMap((who) => GIANT_WX.filter((wx) => wx !== "cold" || who === "binbin").map((wx) => [giantKey(who, wx), GF.map((_, f) => giantFrame(who, f, wx))])));

// ---- people, facing right. 0-3 walk, 4 stand, 5 6 wave, 7 arms up, 8 boo (hands at the mouth), 9 bow,
// 10 arms held up forward, 11 hands as a step, 12 crouch, 13 a hand held out, 14 tiptoe, 15 leaning back laughing,
// 16 17 swaying, 18 the hat raised, 19 a tap on the shoulder, 20 a feather held to the hat, 21 asleep in the head
const PW = 24, PH = 28;
const PF = { stand: 4, wave: 5, wave2: 6, cheer: 7, boo: 8, bow: 9, reach: 10, step: 11, crouch: 12, give: 13, tiptoe: 14, laugh: 15, swayL: 16, swayR: 17, hat: 18, tap: 19, plume: 20 };
const WALK_LEGS = [[-2, 2], [0, 0], [2, -2], [0, 0]];
function person(o, f) {
  const g = grid(PW, PH), [P, H, V] = pen(g), kid = o.kid, tot = o.tot;
  const hh = tot ? 6 : 7, body = tot ? 4 : kid ? 5 : 8, leg = tot ? 3 : kid ? 4 : 7;
  const ground = PH - 1, hipY = ground - leg + 1 - (f === 14 || f === 20 ? 2 : 0);
  let drop = f === 12 ? (kid ? 4 : 7) : f === 11 ? 2 : 0;
  const shift = f === 9 ? 4 : f === 15 ? -2 : f === 16 ? -3 : f === 17 ? 3 : 0;
  const hy = hipY - body - hh + drop + (f === 9 ? 3 : 0), ny = hy + hh, cx = 11;
  // legs
  const [a, b] = f < 4 ? WALK_LEGS[f] : o.step != null ? WALK_LEGS[o.step] : [0, 0];
  const legCh = o.skirt ? "s" : o.legs;
  for (let y = hipY + (drop && f === 12 ? drop : 0); y <= ground; y++) {
    const t = (y - hipY) / Math.max(1, ground - hipY), ch = y === ground ? "k" : legCh;
    H(cx - 3 + Math.round(a * t), cx - 2 + Math.round(a * t) + (y === ground ? 1 : 0), y, ch);
    H(cx + 1 + Math.round(b * t), cx + 2 + Math.round(b * t) + (y === ground ? 1 : 0), y, ch);
  }
  if (f === 12) { H(cx - 5, cx - 2, ground - 2, legCh); H(cx + 2, cx + 4, ground - 2, legCh); }
  // body
  for (let y = ny; y < hipY + (drop && f === 12 ? drop : 0); y++) {
    const s = Math.round(shift * (hipY - y) / Math.max(1, body));
    H(cx - 3 + s, cx + 2 + s, y, o.coat);
    if (o.shirt && y < ny + 4) P(cx + s, y, o.shirt);
    if (o.stripe && (y - ny) % 3 === 1) H(cx - 3 + s, cx + 2 + s, y, o.stripe);
  }
  if (o.skirt) for (let y = hipY - 1; y < hipY + (kid || tot ? 2 : 4) + (drop ? -2 : 0); y++) H(cx - 4 - (y - hipY > 1 ? 1 : 0), cx + 3 + (y - hipY > 1 ? 1 : 0), y, o.skirt);
  // head
  const s = shift, x0 = cx - 3 + s;
  rect(H, x0, x0 + 6, hy + 1, ny - 1, "s"); H(x0 + 1, x0 + 5, hy, "s");
  H(x0, x0 + 6, hy + 1, o.hair); H(x0 + 1, x0 + 5, hy, o.hair); V(x0, hy + 1, ny - 2, o.hair);
  if (o.long) { V(x0, hy + 1, ny + 2, o.hair); V(x0 - 1, hy + 2, ny + 2, o.hair); }
  const ey = hy + 3;
  P(x0 + 3, ey, "k"); P(x0 + 5, ey, "k");
  if (f === 8 || f === 15) { rect(H, x0 + 3, x0 + 4, ey + 2, ey + 3, "m"); } else H(x0 + 3, x0 + 5, ey + 2, "m");
  if (o.beard) { H(x0 + 1, x0 + 6, ny - 1, "H"); V(x0 + 1, ey + 1, ny - 1, "H"); H(x0 + 3, x0 + 4, ey + 2, "m"); }
  if (o.tipped) { H(x0 + 3, x0 + 5, ey, "s"); P(x0 + 4, ey + 1, "k"); P(x0 + 6, ey + 1, "k"); }
  const hatAt = (x, y) => { if (o.hat === "straw") { H(x - 1, x + 7, y + 1, "F"); rect(H, x + 1, x + 5, y - 1, y, "F"); H(x + 1, x + 5, y, "Q"); } else if (o.hat === "cap") { rect(H, x, x + 5, y - 1, y + 1, o.capCh || "B"); H(x + 4, x + 8, y + 1, o.capCh || "B"); } };
  if (o.hat && f !== 18) hatAt(x0, hy);
  // arms: two, each with its hand
  const sh = ny + 1;
  // noArms: the picture built on this one draws both itself; leftOnly: it draws the right one
  const arm = (dx, x, y) => { if (o.noArms || (o.leftOnly && dx > 0)) return; const from = cx + dx + Math.round(shift * 0.8); line(g, from, sh, x, y, o.sleeve || o.coat); line(g, from + 1, sh, x + 1, y, o.sleeve || o.coat); rect(H, x, x + 1, y, y + 1, "s"); };
  const hang = hipY - 1;
  if (f < 4) { arm(-3, cx - 5 - (f === 0 ? -1 : f === 2 ? 1 : 0), hang - 1); arm(1, cx + 4 + (f === 0 ? -1 : f === 2 ? 1 : 0), hang - 1); }
  else if (f === 4 || f === 21) { arm(-3, cx - 6, hang); arm(1, cx + 5, hang); }
  else if (f === 5) { arm(-3, cx - 6, hang); arm(1, cx + 8, hy - 1); }
  else if (f === 6) { arm(-3, cx - 6, hang); arm(1, cx + 5, hy - 4); }
  else if (f === 7) { arm(-3, cx - 9, hy - 3); arm(1, cx + 7, hy - 3); }
  else if (f === 8) { // hands at the mouth, the elbows out
    line(g, cx - 3, sh, cx - 7, sh + 3, o.coat); line(g, cx - 7, sh + 3, x0 + 1, ey + 3, o.coat); line(g, cx + 2, sh, cx + 9, sh + 2, o.coat); line(g, cx + 9, sh + 2, x0 + 8, ey + 2, o.coat);
    rect(H, x0 + 1, x0 + 2, ey + 2, ey + 3, "s"); rect(H, x0 + 7, x0 + 8, ey + 1, ey + 2, "s");
  }
  else if (f === 9) { arm(-3, cx, hang + 1); arm(1, cx + 8, hang); }
  else if (f === 10) { arm(-3, cx + 7, hy + 1); arm(1, cx + 9, hy + 3); }
  else if (f === 11) { arm(-3, cx + 6, hipY - 3); arm(1, cx + 7, hipY - 3); }
  else if (f === 12) { arm(-3, cx + 5, ground - 3); arm(1, cx + 8, ground - 2); }
  else if (f === 13) { arm(-3, cx - 6, hang); arm(1, cx + 9, sh + 3); }
  else if (f === 14) { arm(-3, cx - 8, hang - 4); arm(1, cx + 7, hang - 4); }
  else if (f === 15) { arm(-3, cx - 10, sh + 1); arm(1, cx + 7, sh - 1); }
  else if (f === 16) { arm(-3, cx - 11, sh + 2); arm(1, cx + 3, sh + 5); }
  else if (f === 17) { arm(-3, cx - 4, sh + 5); arm(1, cx + 10, sh + 2); }
  else if (f === 18) { arm(-3, cx - 6, hang); arm(1, cx + 7, hy - 3); hatAt(cx + 4, hy - 4); }
  else if (f === 19) { arm(-3, cx - 6, hang); arm(1, cx + 10, sh); }
  else if (f === 20) { arm(-3, cx - 6, hang); arm(1, x0 + 7, hy + 1); }
  return out(g);
}
const PEOPLE_LOOKS = {
  mother: { coat: "2", skirt: "2", hair: "a", long: 1 },
  grandpa: { coat: "F", legs: "U", hair: "H", beard: 1, hat: "straw", shirt: "w" },
  lad: { coat: "1", legs: "U", hair: "k", shirt: "w" },
  girl: { kid: true, coat: "y", skirt: "y", hair: "a", long: 1 },
  girlHat: { kid: true, coat: "y", skirt: "y", hair: "a", long: 1, hat: "straw" },
  boy: { kid: true, coat: "b", legs: "N", hair: "f", hat: "cap", capCh: "B" },
  boyBare: { kid: true, coat: "b", legs: "N", hair: "f" },
  tot: { tot: true, coat: "3", legs: "b", hair: "f" },
  porter: { coat: "w", legs: "w", hair: "a" },
};
const PEOPLE = Object.fromEntries(Object.entries(PEOPLE_LOOKS).map(([k, o]) => [k, Array.from({ length: 22 }, (_, f) => person(o, f))]));
// The mother holding the small child: 0-3 walk, 4 stand, the child's face hidden at her neck; 5 half lifted;
// 6 lifted, looking; 7 leaning over to kiss; 8 the child laughing, lowered
function motherHolding(f) {
  const g = grid(PW + 8, PH + 12), [P, H, V] = pen(g);
  const base = person({ ...PEOPLE_LOOKS.mother, noArms: true }, f < 4 ? f : 4);
  // the base comes outlined: copy it, its arms are drawn over by the holding ones
  for (let y = 0; y < base.length; y++) for (let x = 0; x < base[0].length; x++) if (base[y][x] !== "." && base[y][x] !== "o") px(g, x - 1, y - 1 + 12, base[y][x]);
  const top = 12;
  const at = f < 5 ? { x: 13, y: top + 10, hide: 1 } : f === 5 ? { x: 19, y: top + 9 } : f === 6 ? { x: 21, y: top + 2 } : f === 7 ? { x: 24, y: top + 4, lean: 1 } : { x: 21, y: top + 5, laugh: 1 };
  const x = at.x, y = at.y;
  // the child: head, body, legs
  rect(H, x - 2, x + 3, y, y + 5, "s"); H(x - 2, x + 3, y, "f"); H(x - 1, x + 2, y - 1, "f"); V(x - 2, y, y + 3, "f");
  if (at.hide) { rect(H, x - 2, x + 3, y, y + 4, "f"); H(x - 1, x + 2, y - 1, "f"); }
  else { P(x + 1, y + 2, "k"); P(x + 3, y + 2, "k"); H(x + 1, x + 3, y + 4, "m"); if (at.laugh) rect(H, x + 1, x + 2, y + 4, y + 5, "m"); }
  if (at.lean) { P(x + 4, y + 3, "m"); P(x + 4, y + 4, "m"); }
  rect(H, x - 2, x + 2, y + 6, y + 10, "3"); V(x - 1, y + 11, y + 13, "b"); V(x + 2, y + 11, y + 13, "b");
  // her two arms to the child
  const ay = top + PH - 16;
  const hy = at.hide ? y + 8 : y + 9;
  line(g, 8, ay, x - 3, hy, "2"); line(g, 9, ay, x - 2, hy, "2"); line(g, 11, ay, x + 2, hy + 1, "2"); line(g, 12, ay, x + 3, hy + 1, "2");
  rect(H, x - 3, x - 2, hy - 1, hy, "s"); rect(H, x + 2, x + 3, hy, hy + 1, "s");
  return out(g);
}
const MOTHER_HOLD = Array.from({ length: 9 }, (_, f) => motherHolding(f));
// Children with a lantern on a stick (0-3 walk, 4 stand, 5 laughing): a lantern of one colour hanging from the stick's tip.
function lanternFrame(look, col, f, tipped) {
  const o = { ...PEOPLE_LOOKS[look], tipped, leftOnly: true };
  const g = grid(PW + 8, PH + 2), [P, H, V] = pen(g);
  const base = person(o, f === 5 ? 15 : f < 4 ? f : 4);
  for (let y = 0; y < base.length; y++) for (let x = 0; x < base[0].length; x++) if (base[y][x] !== "." && base[y][x] !== "o") px(g, x - 1, y - 1 + 2, base[y][x]);
  const kid = !o.tot, hy = kid ? PH - 6 : PH - 4;
  const lx = 23, ty = hy - 11; // the stick's tip: up from the hand, then level
  line(g, 12, hy, 14, hy - 1, o.coat); line(g, 12, hy + 1, 14, hy, o.coat); // the arm to the stick
  line(g, 15, hy - 1, 17, ty, "h"); H(17, lx, ty, "h"); rect(H, 14, 15, hy - 1, hy, "s");
  V(lx, ty + 1, ty + 3, "h");
  const ly = ty + 4;
  H(lx - 2, lx + 2, ly, col); H(lx - 3, lx + 3, ly + 1, col); rect(H, lx - 4, lx + 4, ly + 2, ly + 5, col); H(lx - 3, lx + 3, ly + 6, col); H(lx - 2, lx + 2, ly + 7, col);
  V(lx - 1, ly + 1, ly + 6, "L"); V(lx + 2, ly + 2, ly + 5, "L");
  return out(g);
}
const LANTERNS = { lanGirl: ["girl", "y"], lanBoy: ["boy", "r"], lanTot: ["tot", "1"] };
const LANTERN_ART = Object.fromEntries(Object.entries(LANTERNS).map(([k, [look, col]]) => [k, Array.from({ length: 6 }, (_, f) => lanternFrame(look, col, f, k === "lanTot" && f < 5))]));
// The girl with the white feather she picked up, held to her hat: 0-3 walking tall, 4 standing.
function featherKid(f) {
  const g = grid(PW + 6, PH + 8), [P, H] = pen(g);
  const base = person(f === 4 ? PEOPLE_LOOKS.girlHat : { ...PEOPLE_LOOKS.girlHat, step: f }, 20);
  for (let y = 0; y < base.length; y++) for (let x = 0; x < base[0].length; x++) if (base[y][x] !== "." && base[y][x] !== "o") px(g, x - 1 + 3, y - 1 + 8, base[y][x]);
  for (let i = 0; i < 7; i++) { const x = 19 - Math.round(i / 3); H(x - (i > 1 && i < 6 ? 1 : 0), x, 19 - i, i ? "w" : "h"); }
  return out(g);
}
const FEATHER_KID = Array.from({ length: 5 }, (_, f) => featherKid(f));
const FEATHER_GROUND = [["....www.", "..wwwWww", "hhwww...", "........"]];
// The fool in red and green with a wicker hobby-horse round his waist: 0-3 walk, 4 stand, 5 the horse bucks.
function fool(f) {
  const g = grid(34, 34), [P, H, V] = pen(g), buck = f === 5, cx = 13, ground = 33;
  const [a, b] = f < 4 ? WALK_LEGS[f] : [0, 0];
  for (let y = ground - 7; y <= ground; y++) { const t = (y - (ground - 7)) / 7; H(cx - 3 + Math.round(a * t), cx - 2 + Math.round(a * t), y, y === ground ? "k" : "r"); H(cx + 1 + Math.round(b * t), cx + 2 + Math.round(b * t), y, y === ground ? "k" : "G"); }
  const lift = buck ? -3 : 0;
  rect(H, cx - 3, cx - 1, ground - 19 + lift, ground - 10 + lift, "r"); rect(H, cx, cx + 2, ground - 19 + lift, ground - 10 + lift, "G");
  const hy = ground - 26 + lift;
  rect(H, cx - 3, cx + 3, hy, hy + 6, "s"); P(cx, hy + 3, "k"); P(cx + 2, hy + 3, "k"); H(cx, cx + 2, hy + 5, "m");
  H(cx - 3, cx + 3, hy, "r"); H(cx - 3, cx, hy - 1, "r"); H(cx + 1, cx + 3, hy - 1, "G");
  line(g, cx - 3, hy - 1, cx - 7, hy + 2, "r"); line(g, cx - 3, hy - 2, cx - 7, hy + 1, "r"); P(cx - 7, hy + 3, "y");
  line(g, cx + 3, hy - 1, cx + 7, hy + 1, "G"); line(g, cx + 3, hy - 2, cx + 7, hy, "G"); P(cx + 7, hy + 2, "y");
  // the horse: a wicker body round his waist with red and green cloth, its head and neck before him
  const by = ground - 11, tilt = (x) => (buck ? -Math.round((x - 4) / 3) : 0);
  for (let x = 2; x <= 24; x++) {
    const y = by + tilt(x);
    V(x, y, y + 2, x % 3 ? "q" : "Q");
    V(x, y + 3, y + 6 - (x % 4 === 0 ? 1 : 0), Math.floor(x / 4) % 2 ? "r" : "G");
  }
  const nx = 24, ny = by + tilt(24);
  // an arched neck with a dark mane, ears pricked, a long head hanging forward with a white blaze
  for (let i = 0; i < 9; i++) { const x = nx - 1 + Math.round(i / 2); H(x, x + 2, ny - i, "h"); H(x - 2, x - 1, ny - i, "k"); }
  rect(H, nx + 2, nx + 6, ny - 11, ny - 8, "h");
  for (let i = 0; i < 5; i++) H(nx + 5 + Math.round(i * 0.6), nx + 7 + Math.round(i * 0.6), ny - 9 + i, i > 2 ? "Q" : "h");
  V(nx + 2, ny - 14, ny - 12, "h"); V(nx + 4, ny - 14, ny - 12, "h"); P(nx + 5, ny - 10, "k"); P(nx + 6, ny - 9, "w"); P(nx + 7, ny - 8, "w"); P(nx + 8, ny - 6, "k"); line(g, nx + 6, ny - 6, cx + 6, by - 3 + tilt(cx + 6), "r");
  for (let i = 0; i < 6; i++) P(1 - (i > 2 ? 1 : 0), by + tilt(2) + i, "h");
  line(g, cx - 2, ground - 17 + lift, cx - 7, by - 1, "r"); rect(H, cx - 8, cx - 7, by - 2, by - 1, "s");
  line(g, cx + 2, ground - 17 + lift, cx + 9, by - 3 + tilt(cx + 9), "G"); rect(H, cx + 9, cx + 10, by - 3 + tilt(cx + 9), by - 2 + tilt(cx + 9), "s");
  return out(g);
}
const FOOL = Array.from({ length: 6 }, (_, f) => fool(f));
// The drummer, a woman in a plain dark blue jacket, her drum at her hip: 0-3 walk drumming, 4 stand, 5 6 drumming
// on the spot, 7 8 throwing sweets from her bag.
function drummer(f) {
  const g = grid(PW + 8, PH + 4), [P, H, V] = pen(g);
  const base = person({ coat: "N", legs: "K", hair: "h", long: 1, sleeve: "N", noArms: true }, f < 4 ? f : 4);
  for (let y = 0; y < base.length; y++) for (let x = 0; x < base[0].length; x++) if (base[y][x] !== "." && base[y][x] !== "o") px(g, x - 1 + 2, y - 1 + 4, base[y][x]);
  const throwing = f === 7 || f === 8;
  rect(H, 15, 23, 22, 26, "r"); H(15, 23, 21, "w"); H(15, 23, 22, "W"); H(15, 23, 26, "Y"); for (let x = 16; x < 23; x += 3) line(g, x, 23, x + 2, 25, "w");
  const up = f === 0 || f === 2 || f === 5;
  if (!throwing) {
    const y1 = up ? 16 : 20, y2 = up ? 20 : 16;
    line(g, 12, 17, 15, y1, "N"); rect(H, 15, 16, y1, y1 + 1, "s"); line(g, 16, y1, 21, y1 + (up ? -4 : 1), "F");
    line(g, 13, 18, 18, y2, "N"); rect(H, 18, 19, y2, y2 + 1, "s"); line(g, 19, y2, 24, y2 + (up ? 1 : -4), "F");
  } else {
    rect(H, 5, 10, 20, 25, "h"); H(6, 9, 19, "Q"); // the bag
    const x = f === 7 ? 9 : 22, y = f === 7 ? 21 : 7;
    line(g, 13, 16, x, y, "N"); line(g, 14, 16, x + 1, y, "N"); rect(H, x, x + 1, y, y + 1, "s");
    line(g, 9, 16, 6, 20, "N");
  }
  return out(g);
}
const DRUMMER = Array.from({ length: 9 }, (_, f) => drummer(f));
// A wrapped sweet with twisted ends.
const SWEET = [["ry", "rr"], ["Gy", "GG"], ["3w", "33"]];
// the boy's blue cap, as the porter's hand pushes it out
const CAP = [["BBBB..", "BBBBBB"]];
// ---- the porter out of the skirt for air, a whole man of a person's size, red in the cheeks, facing the skirt:
// 0-3 walk, 4 a hand holding the hem, the other hanging, 5 the same, wiping his brow
function porterMan(f) {
  const g = grid(PW, PH), [P, H] = pen(g);
  const base = person(f < 4 ? PEOPLE_LOOKS.porter : { ...PEOPLE_LOOKS.porter, noArms: true }, f < 4 ? f : 4);
  for (let y = 0; y < base.length; y++) for (let x = 0; x < base[0].length; x++) if (base[y][x] !== "." && base[y][x] !== "o") px(g, x - 1, y - 1, base[y][x]);
  P(10, 10, "c"); P(14, 10, "c"); P(10, 11, "c"); P(14, 11, "c");
  if (f >= 4) {
    line(g, 12, 14, 19, 17, "w"); line(g, 12, 15, 19, 18, "w"); rect(H, 20, 21, 17, 19, "s");
    if (f === 4) { line(g, 8, 14, 6, 20, "w"); line(g, 9, 14, 7, 20, "w"); rect(H, 6, 7, 21, 22, "s"); }
    else { line(g, 8, 14, 4, 12, "w"); line(g, 8, 15, 4, 13, "w"); line(g, 4, 12, 6, 8, "w"); line(g, 5, 12, 7, 8, "w"); rect(H, 7, 11, 6, 7, "s"); }
  }
  return out(g);
}
const PORTER = Array.from({ length: 6 }, (_, f) => porterMan(f));
// ---- capes, scarves and snow, laid over a person (on the outlined grid)
function cover(kid, kind, f, tot) {
  const g = grid(PW + 2, PH + 2), [P, H] = pen(g);
  const hh = tot ? 6 : 7, body = tot ? 4 : kid ? 5 : 8, leg = tot ? 3 : kid ? 4 : 7;
  const hipY = PH - 1 - leg + 1 - (f === 14 ? 2 : 0), drop = f === 12 ? (kid ? 4 : 7) : f === 11 ? 2 : 0;
  const shift = f === 9 ? 4 : f === 15 ? -2 : f === 16 ? -3 : f === 17 ? 3 : 0;
  const hy = hipY - body - hh + drop + (f === 9 ? 3 : 0), ny = hy + hh, cx = 12, x0 = cx - 3 + shift;
  if (kind === "cape") {
    for (let y = ny; y <= hipY + 1 + (drop > 2 ? drop : 0); y++) {
      const w = 4 + Math.round((y - ny) / 3), s = Math.round(shift * (hipY - y) / Math.max(1, body));
      P(cx - w - 1 + s, y + 1, "J"); P(cx + w + s, y + 1, "J");
      for (let x = cx - w + s; x < cx + w + s; x++) if ((x + 2 * y) % 5 === 0) P(x, y + 1, "j");
    }
    H(cx - 6, cx + 5, hipY + 2 + (drop > 2 ? drop : 0), "J");
    H(x0 + 1, x0 + 7, hy, "j"); H(x0, x0 + 8, hy + 1, "J"); for (let y = hy + 2; y <= ny; y++) { P(x0, y, "j"); P(x0 - 1, y, "J"); }
  } else if (kind === "scarf") {
    rect(H, x0 + 1, x0 + 7, ny, ny + 1, "Y"); rect(H, x0 + 1, x0 + 2, ny + 2, ny + 5, "Y"); H(x0 + 1, x0 + 2, ny + 6, "Q");
  } else {
    H(x0 + 2, x0 + 6, hy - 2, "o"); P(x0 + 1, hy - 1, "o"); P(x0 + 7, hy - 1, "o"); P(x0, hy, "o"); P(x0 + 8, hy, "o");
    H(x0 + 1, x0 + 7, hy, "n"); H(x0 + 2, x0 + 6, hy - 1, "n"); H(x0 - 2, x0, ny + 1, "n"); H(x0 + 8, x0 + 9, ny + 1, "n");
  }
  return out(g);
}
const BUILDS = { a: [false, false], k: [true, false], t: [false, true] };
const COVERS = Object.fromEntries(Object.entries(BUILDS).flatMap(([b, [kid, tot]]) => ["cape", "scarf", "snow"].map((k) => [`${k}_${b}`, Array.from({ length: 22 }, (_, f) => cover(kid, k, f, tot))])));

// ---- the house of the giants: 0 shut, a line of light; 1 the left leaf open; 2 both open; 3 the leaves apart on a painted eye;
// 4 shut and dark (night). snow: a white roof.
// The door is a little higher than the knight's plume: a lower house on a phone, where he is three persons high.
const HOUSE_W = 72, HOUSE_H = 115, HOUSE_SMALL = 93, DOOR = { x0: 11, x1: 60, y0: 20 };
function house(k, snow, lampy, HOUSE_H) {
  const g = grid(HOUSE_W, HOUSE_H), [P, H, V] = pen(g), W = HOUSE_W;
  for (let y = 4; y < 14; y++) H(Math.max(0, 8 - (y - 4)), Math.min(W - 1, W - 9 + (y - 4)), y, y % 3 ? "P" : "p");
  rect(H, 52, 58, 0, 6, "p"); H(51, 59, 0, "M");
  rect(H, 2, W - 3, 14, HOUSE_H - 1, "P");
  for (let y = 16; y < HOUSE_H; y += 4) { H(2, W - 3, y, "p"); for (let x = 4 + ((y / 4) % 2) * 4; x < W - 3; x += 8) V(x, y + 1, y + 3, "p"); }
  H(1, W - 2, 14, "M"); H(1, W - 2, 15, "M");
  const { x0, x1, y0 } = DOOR, mid = (x0 + x1) >> 1;
  rect(H, x0 - 3, x1 + 3, y0 - 3, HOUSE_H - 1, "M");
  rect(H, x0, x1, y0, HOUSE_H - 4, "x");
  if (k === 1 || k === 2) rect(H, x0 + 6, x1 - 6, HOUSE_H - 10, HOUSE_H - 4, "E");
  const leaf = (a, b) => { rect(H, a, b, y0, HOUSE_H - 4, "D"); for (let x = a + 4; x < b - 1; x += 6) V(x, y0 + 3, HOUSE_H - 8, "E"); for (const y of [y0 + 10, y0 + 46, HOUSE_H - 14]) H(a, b, y, "E"); };
  if (k === 0 || k === 4) { leaf(x0, mid - 1); leaf(mid + 2, x1); V(mid, y0, HOUSE_H - 4, k === 4 ? "E" : "L"); V(mid + 1, y0, HOUSE_H - 4, k === 4 ? "E" : "y"); P(mid - 3, 76, "y"); P(mid + 4, 76, "y"); }
  else if (k === 1) { rect(H, x0, x0 + 4, y0, HOUSE_H - 4, "E"); leaf(mid + 2, x1); }
  else if (k === 2) { rect(H, x0, x0 + 4, y0, HOUSE_H - 4, "D"); rect(H, x1 - 4, x1, y0, HOUSE_H - 4, "D"); V(x0 + 2, y0 + 3, HOUSE_H - 8, "E"); V(x1 - 2, y0 + 3, HOUSE_H - 8, "E"); }
  else {
    leaf(x0, mid - 10); leaf(mid + 11, x1);
    // a very large painted eye behind the gap, at a child's height on a step
    const ey = HOUSE_H - 24, ex = mid;
    for (let j = -7; j <= 7; j++) { const w = Math.round(9 * Math.sqrt(1 - (j * j) / 60)); H(ex - w, ex + w, ey + j, "w"); }
    for (let j = -5; j <= 5; j++) { const w = Math.round(Math.sqrt(30 - j * j)); H(ex - w, ex + w, ey + j, "B"); }
    rect(H, ex - 2, ex + 2, ey - 2, ey + 2, "k"); rect(H, ex - 3, ex - 2, ey - 3, ey - 2, "n");
    for (let j = -9; j <= 9; j++) P(ex + j, ey - 8 + Math.round((j * j) / 26), "h");
    for (let j = -8; j <= 8; j += 4) P(ex + j, ey - 10 + Math.round((j * j) / 26), "h");
  }
  // two high windows and a stone step
  for (const x of [3, W - 8]) { rect(H, x, x + 4, 24, 34, lampy ? "L" : "V"); H(x - 1, x + 5, 23, "M"); H(x - 1, x + 5, 35, "M"); V(x + 2, 24, 34, "h"); }
  rect(H, x0 - 6, x1 + 6, HOUSE_H - 3, HOUSE_H - 1, "M"); H(x0 - 6, x1 + 6, HOUSE_H - 3, "W");
  if (snow) {
    for (let y = 2; y < 9; y++) H(Math.max(0, Math.min(9, 8 - (y - 4))), Math.min(W - 1, Math.max(W - 10, W - 9 + (y - 4))), y, "n");
    for (let x = 4; x < W - 4; x++) { const d = 9 + (x % 9 < 4 ? 1 : 0); V(x, 8, d - 1, "n"); P(x, d, "I"); }
    H(1, W - 2, 12, "n"); H(1, W - 2, 13, "n"); H(1, W - 2, 14, "I"); H(x0 - 3, x1 + 3, y0 - 5, "n"); H(x0 - 3, x1 + 3, y0 - 4, "n"); H(x0 - 3, x1 + 3, y0 - 3, "I");
    H(51, 59, 0, "n"); H(51, 59, 1, "n");
  }
  return out(g);
}
const houses = (snow, h) => [0, 1, 2, 3, 4].map((k) => house(k, snow, k === 4, h));
const HOUSES = { house: houses(false, HOUSE_H), houseSnow: houses(true, HOUSE_H), houseLow: houses(false, HOUSE_SMALL), houseLowSnow: houses(true, HOUSE_SMALL) };
// ---- the café: a low door, a window, two tables. No sign.
function cafe() {
  const g = grid(92, 42), [P, H, V] = pen(g), G = 41;
  rect(H, 0, 44, 2, G, "M"); H(0, 45, 1, "p"); H(1, 44, 0, "p"); rect(H, 0, 45, 2, 4, "P");
  rect(H, 4, 20, G - 28, G, "D"); rect(H, 6, 18, G - 25, G, "x"); // the lintel's underside 25 rows above the ground
  rect(H, 26, 40, 20, 32, "L"); V(33, 20, 32, "h"); H(26, 40, 26, "h"); H(25, 41, 19, "h"); H(25, 41, 33, "h");
  for (const x of [52, 82]) { H(x - 4, x + 5, G - 11, "h"); H(x - 3, x + 4, G - 12, "Q"); V(x, G - 10, G, "h"); V(x + 1, G - 10, G, "h"); H(x - 2, x + 3, G, "h"); }
  return out(g);
}
const CAFE = [cafe()];
const LINTEL = [["MMMMMMMMMMMMMMMMMMMM", "DDDDDDDDDDDDDDDDDDDD", "DDDDDDDDDDDDDDDDDDDD", "EEEEEEEEEEEEEEEEEEEE"]];
// ---- the fair: a merry-go-round with four wooden horses (8 turns of an eighth of a quarter), a child on one
function carousel(f, waving) {
  const g = grid(64, 52), [P, H, V] = pen(g), cx = 32, G = 51;
  const at = (i) => { const t = ((i * 4 + f) / 16) * Math.PI * 2; return { x: cx + Math.round(Math.sin(t) * 23), d: Math.cos(t), i }; };
  const horse = ({ x, d, i }) => {
    const y = 30 + Math.round(d * 3) + ((f + i * 2) % 4 < 2 ? 0 : -1), c = ["w", "F", "q", "H"][i], dir = d >= 0 ? 1 : -1;
    V(x, 10, G - 6, "Y");
    rect(H, x - 5, x + 4, y, y + 4, c); for (let j = 0; j < 6; j++) H(x + dir * 4 - 1, x + dir * 4 + 1, y - j, c);
    H(Math.min(x + dir * 5, x + dir * 8), Math.max(x + dir * 5, x + dir * 8), y - 5, c); H(Math.min(x + dir * 5, x + dir * 8), Math.max(x + dir * 5, x + dir * 8), y - 4, c);
    P(x + dir * 4, y - 6, "h"); P(x + dir * 5, y - 4, "k"); V(x + dir * 3, y - 4, y, "h");
    V(x - 4, y + 5, y + 8, c); V(x + 3, y + 5, y + 8, c); H(x - 2, x + 1, y, "r");
    if (i === 0) { // the child
      rect(H, x - 2, x + 2, y - 7, y - 1, "r"); rect(H, x - 3, x + 2, y - 13, y - 8, "s"); H(x - 3, x + 2, y - 13, "a"); H(x - 2, x + 1, y - 14, "a"); P(x - 1, y - 11, "k"); P(x + 1, y - 11, "k"); H(x - 1, x + 1, y - 9, "m"); V(x, y - 1, y + 4, "U");
      line(g, x - 1, y - 6, x + dir * 3, y - 3, "r"); rect(H, x + dir * 3, x + dir * 3 + 1, y - 3, y - 2, "s");
      if (waving) { line(g, x + 2, y - 6, x + 6, y - 14, "r"); line(g, x + 3, y - 6, x + 7, y - 14, "r"); rect(H, x + 6, x + 8, y - 17, y - 15, "s"); }
      else { line(g, x, y - 6, x + dir * 4, y - 2, "r"); }
    }
  };
  const hs = [0, 1, 2, 3].map(at);
  hs.filter((h) => h.d < 0).forEach(horse);
  V(cx - 1, 10, G - 4, "t"); V(cx, 10, G - 4, "T"); V(cx + 1, 10, G - 4, "t");
  hs.filter((h) => h.d >= 0).forEach(horse);
  for (let y = 0; y < 10; y++) for (let x = cx - 2 - y * 3; x <= cx + 2 + y * 3; x++) P(x, y + 1, Math.floor((x + 64 + Math.round(f / 1)) / 6) % 2 ? "r" : "w");
  for (let x = 3; x < 62; x += 4) { H(x, x + 2, 11, "Y"); P(x + 1, 12, "Y"); }
  rect(H, 4, 60, G - 5, G - 3, "B"); rect(H, 7, 57, G - 2, G, "N");
  return out(g);
}
const CAROUSEL = [...Array.from({ length: 16 }, (_, f) => carousel(f, false)), ...Array.from({ length: 16 }, (_, f) => carousel(f, true))];
function stall() {
  const g = grid(36, 44), [P, H, V] = pen(g), G = 43;
  V(2, 8, G, "h"); V(33, 8, G, "h");
  for (let y = 2; y < 11; y++) for (let x = 0; x < 36; x++) P(x, y, Math.floor(x / 4) % 2 ? "r" : "w");
  for (let x = 0; x < 36; x++) if (x % 4 === 1 || x % 4 === 2) P(x, 11, Math.floor(x / 4) % 2 ? "r" : "w");
  rect(H, 1, 34, G - 14, G - 12, "Q"); rect(H, 3, 32, G - 11, G, "q"); for (let x = 7; x < 32; x += 6) V(x, G - 11, G, "Q");
  V(12, G - 20, G - 15, "h"); V(13, G - 20, G - 15, "h"); // the peg
  return out(g);
}
const STALL = [stall()];
const PINWHEEL = [(() => { const g = grid(13, 20), [P, H, V] = pen(g); V(6, 6, 19, "h"); for (let i = 1; i <= 5; i++) { H(6 + Math.round(i / 2), 6 + i, 6 - i, "B"); H(6 - i, 6 - Math.round(i / 2), 6 + i, "B"); H(6 + i, 6 + i, 6 + Math.round(i / 2), "y"); V(6 + i, 6, 6 + Math.round(i / 2), "y"); V(6 - i, 6 - Math.round(i / 2), 6, "y"); } P(6, 6, "k"); return out(g); })()];
const RING_ART = [[".rrrr.", "r....r", "r....r", ".rrrr."]];
const GLASS = [[".I.I.", "IiiiI", "IvvvI", "IvvvI", ".III."], [".I.I.", "IiiiI", "IiiiI", "IiiiI", ".III."]];
// The cat on the step: 0 asleep with its ears up, 1 2 the ears turned one way and the other
const cat = (f) => {
  const g = grid(18, 14), [P, H, V] = pen(g);
  rect(H, 3, 14, 8, 13, "z"); H(4, 13, 7, "z"); H(1, 3, 13, "z"); H(1, 2, 12, "z"); P(1, 11, "z");
  rect(H, 10, 15, 4, 9, "z"); P(11, 6, "y"); P(14, 6, "y"); H(12, 13, 8, "3");
  const l = f === 1 ? -2 : f === 2 ? 1 : 0, r = f === 1 ? -1 : f === 2 ? 2 : 0;
  V(10 + l, 2, 3, "z"); P(11 + Math.round(l / 2), 3, "z"); V(15 + r, 2, 3, "z"); P(14 + Math.round(r / 2), 3, "z");
  return out(g);
};
const CAT = [cat(0), cat(1), cat(2)];
// A snore: a deep sound mark, a heavy double wave.
const WAVE = [".kkkk.......kk", "kyyyyk....kkyk", "kk.kyyykkyyyk.", "....kkyyyykk..", "......kkkk...."];
const SNORE = [[...WAVE, "..............", "..............", ...WAVE]];
const PUFFBREATH = [["..III..", ".IiiiI.", "IiiiiiI", ".IiiiI.", "..III.."]];
const PRINTS = [["kk..kk", "......", ".kk..k"]];

const art = (frames, o) => ({ frames, pal: GY_PAL, ...o });
const flat = (frames) => art(frames, { ring: false });
// The giants and the house are taller than one sprite may be: each is outlined here and cut into an upper and a lower sheet.
const ringed = (rows) => {
  const at = (x, y) => (rows[y] && rows[y][x]) || ".";
  return Array.from({ length: rows.length + 2 }, (_, j) => Array.from({ length: rows[0].length + 2 }, (__, i) => {
    const x = i - 1, y = j - 1;
    const edge = (c) => c !== "." && !"456".includes(c); // the porters' feet stay apart: no outline of their own
    return at(x, y) !== "." ? at(x, y) : [at(x - 1, y), at(x + 1, y), at(x, y - 1), at(x, y + 1)].some(edge) ? "o" : ".";
  }).join(""));
};
const tallArt = (key, frames) => {
  const all = frames.map(ringed), cut = Math.ceil(all[0].length / 2);
  return [[`${key}A`, flat(all.map((f) => f.slice(0, cut)))], [`${key}B`, flat(all.map((f) => f.slice(cut)))]];
};
const ART = {
  ...Object.fromEntries(Object.entries({ ...GIANTS, ...HOUSES }).flatMap(([k, f]) => tallArt(k, f))),
  ...Object.fromEntries(Object.entries({ ...PEOPLE, ...LANTERN_ART }).map(([k, f]) => [k, art(f)])),
  ...Object.fromEntries(Object.entries(COVERS).map(([k, f]) => [k, flat(f)])),
  motherHold: art(MOTHER_HOLD), featherKid: art(FEATHER_KID), feather: art(FEATHER_GROUND), fool: art(FOOL), drummer: art(DRUMMER), porter: art(PORTER),
  sweet0: art([SWEET[0]]), sweet1: art([SWEET[1]]), sweet2: art([SWEET[2]]), cap: art(CAP),
  cafe: art(CAFE), lintel: art(LINTEL), carousel: art(CAROUSEL), stall: art(STALL), pinwheel: art(PINWHEEL),
  hoop: art(RING_ART), glass: flat(GLASS), cat: art(CAT), snore: flat(SNORE), mist: flat(PUFFBREATH), prints: flat(PRINTS),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
// The scenes of each part of the day: the small hours, dawn, morning, afternoon, dusk, night.
const TABLE = {
  lead: ["asleep", "asleep", "fair", "fair", "peep", "peep"],
  0: ["asleep", "out", ["dance", "kiss"], "parade", "parade", "asleep"],
  1: ["asleep", "asleep", ["skirts", "doors"], ["doors", "skirts"], "lanterns", "lanterns"],
  2: ["asleep", "asleep", ["skirts", "doors"], ["doors", "skirts"], "home", ["home", "asleep"]],
  after: ["asleep", "feather", ["feather", "fair"], "fair", "fair", "asleep"],
};
const INDOORS = ["out", "dance", "kiss", "parade", "skirts", "doors", "lanterns"]; // the giants stay in during a storm
const TIMES = { fair: 22, peep: 18, out: 24, dance: 28, kiss: 22, parade: 32, skirts: 22, doors: 24, lanterns: 22, home: 34, feather: 16, asleep: 14 };
const rowOf = (ctx) => (ctx.part === "day" ? Math.min(2, ctx.dayIndex || 0) : ctx.part);
const inStorm = (ctx, scene) => (ctx.family === "storm" && INDOORS.includes(scene) ? "peep" : scene);
// n: how many sequences this part of the day has had; st: what the date has seen.
function sceneFor(ctx, n = 0, st = {}) {
  const c = cell(ctx), row = rowOf(ctx), e = TABLE[row][c];
  let scene = e;
  if (Array.isArray(e)) scene = row === 2 && c === 5 ? (st.home ? "asleep" : "home") : e[n % e.length];
  if (row === "after" && c === 2 && st.feather) scene = "fair";
  return inStorm(ctx, scene);
}
function plan(ctx, n, st) {
  // without n: the part of the day's first scene and the one that takes turns with it
  const e = TABLE[rowOf(ctx)][cell(ctx)];
  const turns = n == null && Array.isArray(e) && !(rowOf(ctx) === "after" && cell(ctx) === 2 && st && st.feather) ? e.map((k) => inStorm(ctx, k)) : null;
  const f = ctx.family, rain = f === "rain" || f === "storm", snow = f === "snow", wind = windOf(ctx) >= 2;
  return {
    ...(turns ? { opener: turns[0], scene: turns[1] } : { scene: sceneFor(ctx, n || 0, st || {}) }), rain, storm: f === "storm", snow, wind, fog: f === "fog",
    freezing: ctx.band === "freezing", hot: ctx.band === "hot",
    wx: rain ? "droop" : snow ? "snow" : wind ? "wind" : "",
  };
}
// Who of the family is in the street at a screen w px wide (pure), and Gayant's sheet.
function family(w) {
  if (w >= 700) return { gayant: "gayant", list: ["binbin", "fillon", "jacquot", "marie", "gayant"] };
  if (w >= 400) return { gayant: "gayant", list: ["binbin", "marie", "gayant"] };
  return { gayant: "small", list: ["binbin", "gayant"] };
}
// the knight's actor name, written out for the self-test's conformance check
const KNIGHT = { name: "gayant" };
const BUILD_OF = { mother: "a", grandpa: "a", lad: "a", girl: "k", girlHat: "k", boy: "k", boyBare: "k", tot: "t", lanGirl: "k", lanBoy: "k", lanTot: "t" };

// ---- the scene
// A figure of two sheets, one above the other, that step through their frames together.
function tallActor(X, key, name, o) {
  const top = X.S[`${key}A`], low = X.S[`${key}B`], a = X.C.actor(top, name, o);
  a.el.fl.insertAdjacentHTML("beforeend", `<div style="position:absolute;left:0;top:${top.h}px;width:${low.w}px;height:${low.h}px;overflow:hidden"><img class="st" alt="" src="${low.url}" width="${low.w * low.n}" height="${low.h}" style="${PIXEL_IMG}"></div>`);
  a.strips = a.el.querySelectorAll("img.st");
  a.h = top.h + low.h;
  a.el.style.height = `${a.h}px`;
  return a;
}
function stageOf(run, ctx, P, S, C) {
  const W = innerWidth, y = innerHeight - 2;
  const X = { run, ctx, P, S, C, W, y, fam: family(W), phone: W < 400, scene: P.scene };
  X.fade = (el, from, to, ms = 500, delay = 0) => C.move(el, [{ opacity: from }, { opacity: to }], ms, "linear", delay);
  X.appear = (a, ms = 500, delay = 0) => { a.el.style.opacity = "0"; return safe(X.fade(a.el, 0, 1, ms, delay)); };
  X.gone = (a, ms = 500) => {
    a.leaving = true;
    const m = a.porter; // behind the skirt he must not show when the giant has faded
    if (m) { if (m.el.dataset.out === "1") X.fade(m.el, 1, 0, ms); else m.el.style.opacity = "0"; }
    return X.fade(a.el, 1, 0, ms);
  };
  X.alive = () => !C.halted && !run.dead;
  X.wait = (ms) => $(C.wait(ms));
  return X;
}
function thing(X, key, name, x, y, f = 0, d = 1) {
  const a = X.C.actor(X.S[key], name);
  a.el.dataset.scene = X.scene;
  X.C.place(a, x, y, d);
  X.C.pose(a, f, d);
  return a;
}
// A giant: always drawn facing us (its D must read), its walk the porters' step.
function giant(X, who, x, o = {}) {
  const key = who === "gayant" ? X.fam.gayant : who;
  const wx = key === "binbin" && (X.P.snow || X.P.freezing) ? (X.P.snow ? "snow" : "cold") : X.P.wx;
  const a = tallActor(X, giantKey(key, wx), who === KNIGHT.name ? KNIGHT.name : who, { cycle: 800 });
  a.who = who;
  a.el.dataset.scene = X.scene;
  a.el.dataset.wx = wx;
  a.still = null;
  X.C.place(a, x, o.y || X.y, 1);
  X.C.pose(a, o.f != null ? o.f : GI.stand, 1);
  if (o.fade !== false) {
    if (X.P.fog) plumeFirst(X, a, 0);
    X.appear(a, 600);
  }
  return a;
}
// Out of the grey, the plume first: a mask that slides down off the figure after `delay` ms.
function plumeFirst(X, a, delay) {
  const st = a.el.fl.style;
  Object.assign(st, { maskImage: "linear-gradient(#000 40%, transparent 50%)", maskSize: "100% 250%", maskPosition: "0px 100%", maskRepeat: "no-repeat" });
  a.el.dataset.plume = "first";
  const an = X.run.fx(a.el.fl, [{ maskPosition: "0px 100%" }, { maskPosition: "0px 0%" }], { duration: 2600, delay, fill: "both" });
  an.finished.then(() => { st.maskImage = ""; an.cancel(); }, () => {});
}
// Walk a giant to x1: the four steps, never mirrored.
function march(X, a, x1, ms) {
  const x0 = a.x;
  X.C.pose(a, -1, 1);
  snowTrail(X, x0, x1, ms, a.y);
  a.x = x1;
  a.moving = true;
  return X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x1, a.y)], ms).then((ok) => { a.moving = false; if (ok) X.C.pose(a, GI.stand, 1); return ok; });
}
// Prints every 34 px of a giant's way, in the snow.
function snowTrail(X, x0, x1, ms, y, wait = 0) {
  if (!X.P.snow) return;
  const n = Math.abs(x1 - x0);
  for (let k = 1; k * 34 <= n; k++) {
    const x = x0 + Math.sign(x1 - x0) * k * 34;
    if (x > 0 && x < X.W) X.run.later(wait + (ms * k * 34) / n, () => prints(X, x, y));
  }
}
// A double row of prints behind the porters.
function prints(X, x, y) {
  if (!X.alive()) return;
  for (const [dx, dy] of [[-10, -3], [8, 1]]) {
    const el = frameEl(X.S.prints, 0, x + dx, y + dy - 2, { attrs: 'data-gy="print"' });
    X.run.stage.appendChild(el);
    X.run.later(5000, () => el.remove());
  }
}
const poseAll = (X, list, f, dir) => list.forEach((a) => X.C.pose(a, f, dir != null ? dir : a.d));
// A person: faces d; rain capes, scarves, snow by the weather.
function person_(X, key, x, d = 1, o = {}) {
  const a = X.C.actor(X.S[key], o.name || key, { speed: o.speed || 50, cycle: 440 });
  a.el.dataset.scene = X.scene;
  a.build = BUILD_OF[key];
  if (a.build) {
    if (X.P.rain) X.run.wear(a.el, X.S[`cape_${a.build}`], null, null, "cape");
    if (X.P.freezing) X.run.wear(a.el, X.S[`scarf_${a.build}`], null, null, "scarf");
    if (X.P.snow) X.run.wear(a.el, X.S[`snow_${a.build}`], null, null, "snowcap");
  }
  a.strips = a.el.querySelectorAll("img.st");
  X.C.place(a, x, o.y || X.y, d);
  X.C.pose(a, o.f != null ? o.f : PF.stand, d);
  if (o.fade !== false) X.appear(a);
  if (X.P.freezing) breathing(X, a, a.h - 36, 10);
  return a;
}
// A clear cape on a figure of another sheet, at (x, y) css px on it.
const cloak = (X, a, build, x, y) => a.el.fl.insertAdjacentHTML("beforeend", frameHtml(X.S[`cape_${build}`], PF.stand, x, y, { attrs: 'data-look="cape"' }));
const CLOAK_AT = { motherHold: [0, 24], drummer: [4, 8], fool: [4, 4] };
// A sheet of another size (the mother with her child, the drummer, the fool) with the weather's cape laid on.
function role(X, key, name, x, d, f, o = {}) {
  const a = X.C.actor(X.S[key], name, { speed: 50, cycle: 440 });
  a.el.dataset.scene = X.scene;
  X.C.place(a, x, X.y, d);
  X.C.pose(a, f, d);
  if (o.fade !== false) X.appear(a);
  if (X.P.rain) cloak(X, a, "a", ...CLOAK_AT[key]);
  if (X.P.freezing) breathing(X, a, a.h - { fool: 36, drummer: 42, motherHold: 58 }[key], 10);
  return a;
}
// A puff of breath at a mouth, for as long as the figure is there.
function breathing(X, a, up, dx = 8) {
  const go = () => {
    if (!X.alive() || !a.el.isConnected) return;
    if (+getComputedStyle(a.el).opacity > 0.5) {
      const r = a.el.getBoundingClientRect();
      rise(X.run, X.run.stage, X.S.mist, r.left + r.width / 2 + a.d * dx, r.top + (a.h - up), { up: 8, dx: a.d * 8, ms: 1100 });
    }
    X.run.later(1700 + Math.random() * 600, go);
  };
  X.run.later(500 + Math.random() * 900, go);
}
// What the weather does round a giant: breath from under the skirt, splashes round the shoes, and in the heat the
// red-cheeked porter's head out of the skirt, wiping his brow, whenever the giant stands still.
function underSkirt(X, a) {
  const half = DIMS[a.who === "binbin" ? "binbin" : "gayant"].hem;
  if (X.P.freezing || X.P.snow) {
    const go = () => {
      if (!X.alive() || !a.el.isConnected || a.inside || a.leaving) return;
      rise(X.run, X.run.stage, X.S.mist, actorAt(a.el).x + (Math.random() < 0.5 ? -1 : 1) * a.w * 0.3, X.y - 8, { up: 10, ms: 1300 });
      X.run.later(1400, go);
    };
    X.run.later(800, go);
  }
  if (X.P.rain) {
    const go = () => {
      if (!X.alive() || !a.el.isConnected) return;
      const at = actorAt(a.el);
      for (const s of [-1, 1]) puff(X.run, at.x + s * half * 0.8, X.y - 3, { n: 6, spread: 14, colour: "#5a8fd6", fixed: true });
      X.run.later(600, go);
    };
    X.run.later(600, go);
  }
}
function hotPorter(X, a) {
  if (!X.P.hot || !a) return;
  const hem = DIMS[a.who === "gayant" ? X.fam.gayant : a.who].hem;
  const m = thing(X, "porter", "porter", a.x, X.y, 4);
  a.porter = m;
  m.el.style.opacity = "0"; // shown only on his way out from behind the skirt and back
  const still = () => !a.moving && !a.leaving && !a.inside && !a.busy && !a.walk.length && a.el.dataset.step !== "lift" && a.el.style.opacity !== "0";
  const step = async (from, to, dir) => {
    X.C.pose(m, { from: 0, n: 4, ms: 440 }, dir);
    if (!(await X.C.move(m.el, [X.C.at(m, from, X.y), X.C.at(m, to, X.y)], 1100))) return false;
    X.C.place(m, to, X.y, dir);
    return true;
  };
  const go = async () => {
    while (X.alive() && a.el.isConnected) {
      if (still()) {
        const here = actorAt(a.el);
        if (!here) break;
        const hid = here.x - 6, out_ = here.x - hem - 12; // there his outstretched hand is at the hem
        a.el.parentNode.insertBefore(m.el, a.el);
        X.C.place(m, hid, X.y, -1);
        m.el.style.opacity = "1";
        m.el.dataset.out = "1";
        if (!(await step(hid, out_, -1))) return;
        if (!a.el.isConnected) break;
        a.el.parentNode.appendChild(m.el); // only his hand is over the wicker
        for (let i = 0; i < 6 && still(); i++) { X.C.pose(m, 4 + (i % 2), 1); if (!(await X.C.wait(450))) return; }
        const now = actorAt(a.el);
        if (!now || !a.el.isConnected) break;
        a.el.parentNode.insertBefore(m.el, a.el);
        if (!(await step(out_, now.x - 6, 1))) return;
        m.el.style.opacity = "0";
        m.el.dataset.out = "0";
      }
      if (!(await X.C.wait(2000))) return;
    }
  };
  // behind the giant from the first frame
  a.el.parentNode.insertBefore(m.el, a.el);
  safe(go());
}
function houseAt(X, x, f) {
  const a = tallActor(X, `house${X.phone ? "Low" : ""}${X.P.snow ? "Snow" : ""}`, "house");
  a.el.dataset.scene = X.scene;
  X.C.place(a, x, X.y + 2, 1);
  X.C.pose(a, f, 1);
  X.appear(a, 400);
  return a;
}
const door = (X, h, f) => { X.C.pose(h, f, 1); h.el.dataset.door = f; };
async function openDoors(X, h) { door(X, h, 1); await X.wait(700); door(X, h, 2); await X.wait(600); }
async function shutDoors(X, h) { door(X, h, 1); await X.wait(500); door(X, h, 0); await X.wait(400); }
// Two of the crowd watch from a card's top edge: a card of 200 px or more low enough on the screen.
function watchers(X, keys, pose = PF.stand) {
  const cards = DECOR.forPass(X.run.owner).filter((c) => c.width >= 200 && c.top > innerHeight * 0.3 && c.top < innerHeight - 120 && c.room >= 50);
  if (!cards.length) return null;
  const card = cards[cards.length - 1], el = card.el, S = X.S;
  const d = X.run.decorate({
    id: "gy-watch", zone: "top", h: S.girl.h, sink: 2, inset: 4, data: { f: pose },
    pick: onCardEl(el),
    draw: (box) => {
      const x = Math.round(box.w * 0.62);
      box.el.innerHTML = keys.map((k, i) => {
        const sp = S[k], left = x + i * 40, b = BUILD_OF[k];
        const more = [X.P.rain && "cape", X.P.freezing && "scarf", X.P.snow && "snow"].filter(Boolean).map((m) => frameHtml(S[`${m}_${b}`], box.data.f, left, box.h - sp.h, { attrs: `data-look="${m === "snow" ? "snowcap" : m}"` })).join("");
        return frameHtml(sp, box.data.f, left, box.h - sp.h, { attrs: `data-watch="${k}"` }) + more;
      }).join("");
    },
    grow: fadeIn, leave: fadeOut,
  });
  return d;
}
const cheerWatch = (d, f) => setDecor(d, "f", f);
// The two on the card are there first, then the street fills.
async function gather(X, keys, pose) {
  const d = watchers(X, keys, pose);
  if (d) await X.wait(900);
  return d;
}
// The crowd along the street: fractions of the width, facing the middle.
function crowd(X, list) {
  return Object.fromEntries(list.map(([key, u]) => {
    const x = Math.round(X.W * u), d = u < 0.5 ? 1 : -1;
    return [key, person_(X, key, x, d)];
  }));
}
const walkPerson = (X, a, x1, speed = 50) => X.C.walk(a, null, x1, speed);
// The card the fair stands on: 260 px or more, with room for two persons' height over it.
function fairCard(run) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.width >= 260 && c.top > KEEP.y + 110 && c.top < innerHeight - 4 && c.room >= 100);
  return blankFirst(cards, { w: 240, up: 100 })[0] || null;
}
// ---- the scenes
const SCENES = {
  async fair(X) {
    const { C, S, W, card } = X;
    const x0 = card ? card.l + 6 : Math.round(W * 0.5 - 130), y = card ? card.top - (card.cap ? 2 : 0) : X.y;
    const span = card ? Math.min(card.width - 12, 320) : Math.min(W - 16, 300);
    const cx = x0 + 68, sx = x0 + Math.max(span - 40, 210);
    const ride = thing(X, "carousel", "carousel", cx, y);
    const booth = thing(X, "stall", "stall", sx, y);
    X.appear(ride); X.appear(booth);
    const grandpa = person_(X, "grandpa", cx + 78 > sx - 70 ? cx + 70 : cx + 80, -1, { y });
    const lad = person_(X, "lad", sx - 50, 1, { y });
    const mill = thing(X, "pinwheel", "windmill", sx + 20, y - 34);
    X.appear(mill);
    let f = 0, turns = 0;
    const wheel = async () => {
      while (X.alive() && ride.el.isConnected) {
        const waving = f >= 14 || f <= 2;
        C.pose(ride, f + (waving ? 16 : 0), 1);
        ride.el.dataset.wave = waving ? 1 : 0;
        if (f === 14) { turns++; safe(grandpaWaves(turns)); }
        f = (f + 1) % 16;
        if (!(await C.wait(380))) return;
      }
    };
    async function grandpaWaves(n) {
      if (n >= 3) { C.pose(grandpa, PF.hat, -1); await C.wait(1900); }
      else for (let i = 0; i < 4; i++) { C.pose(grandpa, i % 2 ? PF.wave2 : PF.wave, -1); if (!(await C.wait(380))) return; }
      if (X.alive()) C.pose(grandpa, PF.stand, -1);
    }
    safe(wheel());
    await X.wait(4000);
    // the ring over the peg
    C.pose(lad, PF.give, 1);
    await X.wait(700);
    await $(C.toss(S.hoop, 0, { x: lad.x + 18, y: y - 22 }, { x: sx - 16 + 2, y: y - 36 }, 44, 900));
    const ring = thing(X, "hoop", "ring", sx - 10, y - 36);
    ring.el.parentNode.insertBefore(ring.el, lad.el); // on the peg, behind him
    C.pose(lad, PF.cheer, 1);
    await X.wait(1400);
    // the paper windmill is his
    C.pose(lad, PF.give, 1);
    await $(walkPerson(X, lad, sx + 6, 30));
    C.pose(lad, PF.give, 1);
    await X.wait(600);
    await $(C.move(mill.el, [C.at(mill, mill.x, mill.y), C.at(mill, lad.x + 20, y - 14)], 700));
    mill.x = lad.x + 20; mill.y = y - 14;
    await X.wait(500);
    C.pose(lad, PF.give, -1);
    await $(C.move(mill.el, [C.at(mill, mill.x, mill.y), C.at(mill, lad.x - 20, y - 14)], 250));
    C.place(mill, lad.x - 20, y - 14, 1);
    await X.wait(9000);
    X.gone(ring);
    await Promise.all([ride, booth, grandpa, lad, mill].map((a) => X.gone(a)));
  },
  async peep(X) {
    const { C, W } = X, hx = Math.round(W * 0.16) + 40;
    const h = houseAt(X, hx, 0);
    const start = hx + Math.min(170, W - hx - 30);
    const a = person_(X, "girl", start, -1), b = person_(X, "boyBare", start + 34, -1);
    const tip = async (who, x, sp) => { await $(walkPerson(X, who, x, sp)); };
    await X.wait(900);
    // on tiptoe up to the door
    const creep = (who, x) => { const x0 = who.x; C.pose(who, { from: PF.tiptoe, n: 1, ms: 400 }, -1); who.x = x; const bob_ = C.move(who.el, Array.from({ length: 9 }, (_, i) => C.at(who, x0 + ((x - x0) * i) / 8, who.y - (i % 2) * 4)), 2600); return bob_; };
    await $(Promise.all([creep(a, hx + 32), creep(b, hx + 64)]).then((r) => r.every(Boolean)));
    C.pose(a, PF.step, -1);
    await X.wait(700);
    // one climbs on the other's hands and looks through the gap
    C.pose(b, PF.stand, -1);
    b.el.parentNode.appendChild(b.el);
    await $(C.move(b.el, [C.at(b, b.x, b.y), C.at(b, hx + 40, X.y - 26), C.at(b, hx + 18, X.y - 16)], 900));
    C.place(b, hx + 18, X.y - 16, -1);
    C.pose(b, PF.give, -1);
    h.el.dataset.step = "up";
    door(X, h, 3);
    await X.wait(2400);
    // both run, stop, look at each other and tiptoe back
    await $(C.move(b.el, [C.at(b, b.x, b.y), C.at(b, b.x + 36, X.y)], 300));
    C.place(b, b.x + 36, X.y, 1);
    await $(Promise.all([walkPerson(X, a, a.x + 80, 130), walkPerson(X, b, b.x + 100, 130)]).then((r) => r.every(Boolean)));
    door(X, h, 0);
    C.pose(a, PF.stand, 1); C.pose(b, PF.stand, -1);
    await X.wait(1800);
    await $(Promise.all([creep(a, a.x - 50), creep(b, b.x - 50)]).then((r) => r.every(Boolean)));
    await Promise.all([a, b, h].map((k) => X.gone(k)));
  },
  async out(X) {
    const { C, W } = X, hx = Math.max(78, Math.round(W * 0.1));
    const h = houseAt(X, hx, 0);
    const watch = await gather(X, ["girl", "boy"]);
    const g = crowd(X, X.phone ? [["grandpa", 0.92]] : [["grandpa", 0.8], ["mother", 0.87], ["lad", 0.93]]);
    await X.wait(1500);
    await $(openDoors(X, h).then(() => true));
    const room = W - hx - 20;
    const dr = role(X, "drummer", "drummer", hx, 1, 4);
    C.pose(dr, { from: 0, n: 4, ms: 440 }, 1);
    const go = (a, x1, sp) => { const x0 = a.x; a.x = x1; return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], (Math.abs(x1 - x0) / sp) * 1000); };
    const at = (u) => Math.round(hx + room * u);
    const moves = [go(dr, X.phone ? W + 60 : at(0.7), Math.max(40, (room * 0.7) / 11))];
    await X.wait(2400);
    const fl = role(X, "fool", "fool", hx, 1, 4);
    C.pose(fl, { from: 0, n: 4, ms: 440 }, 1);
    moves.push(go(fl, X.phone ? W + 60 : at(0.52), Math.max(40, (room * 0.52) / 10)));
    await X.wait(2400);
    const bin = giant(X, "binbin", hx, { fade: true });
    underSkirt(X, bin);
    moves.push(march(X, bin, at(X.phone ? 0.62 : 0.36), 5000));
    await X.wait(3200);
    // Gayant bends his plume under the beam, then straightens up outside
    const G = giant(X, "gayant", hx, { f: GI.beam });
    underSkirt(X, G);
    await X.wait(1800);
    X.run.later(1400, () => { if (X.alive()) C.pose(G, GI.stand, 1); });
    C.pose(G, GI.beam, 1);
    G.x = hx + 44;
    await $(C.move(G.el, [C.at(G, hx, X.y), C.at(G, hx + 44, X.y)], 1400));
    await $(march(X, G, Math.max(at(0.14), hx + 80), 2600));
    await $(Promise.all(moves).then((r) => r.every(Boolean)));
    C.pose(dr, 4, 1); C.pose(fl, 4, 1);
    hotPorter(X, G);
    cheerWatch(watch, PF.cheer);
    poseAll(X, Object.values(g), PF.cheer);
    await X.wait(3500);
    await Promise.all([h, dr, fl, bin, G, ...Object.values(g)].filter(Boolean).map((a) => X.gone(a)));
  },
  async dance(X) {
    const { C, S, W, y } = X, mid = Math.round(W / 2), gap = X.phone ? 70 : Math.min(150, W * 0.17);
    const watch = await gather(X, ["grandpa", "lad"]);
    const M = giant(X, X.fam.list.includes("marie") ? "marie" : "binbin", mid - gap, { f: GI.right });
    const G = giant(X, "gayant", mid + gap, { f: GI.left });
    const bin = X.fam.list.includes("marie") && !X.phone ? giant(X, "binbin", Math.min(W - 40, mid + gap + 130)) : null;
    [M, G, bin].forEach((a) => a && underSkirt(X, a));
    const dr = role(X, "drummer", "drummer", mid, 1, 5);
    C.pose(dr, { from: 5, n: 2, ms: 600 }, 1);
    const kids = [person_(X, "girl", X.phone ? 28 : Math.max(20, mid - gap - 110), 1), person_(X, "boy", X.phone ? 62 : Math.max(46, mid - gap - 80), 1)];
    await X.wait(4000);
    // they bow to each other, slowly, from the skirts up
    for (let i = 0; i < 2; i++) {
      C.pose(M, GI.bowR, 1); C.pose(G, GI.bowL, 1);
      await X.wait(2200);
      C.pose(M, GI.right, 1); C.pose(G, GI.left, 1);
      await X.wait(1000);
    }
    // each turns round itself, the skirts swinging out, the shoes stepping fast
    hotPorter(X, G);
    const seq = GI.turn;
    for (let k = 0; k < 24; k++) {
      C.pose(M, seq[k % 4], 1); C.pose(G, seq[(k + 2) % 4], 1);
      M.el.dataset.turn = G.el.dataset.turn = 1;
      await X.wait(260);
    }
    delete M.el.dataset.turn; delete G.el.dataset.turn;
    C.pose(M, GI.right, 1); C.pose(G, GI.left, 1);
    // Binbin turns the wrong way round, stops, and turns back
    const turner = bin || (M.who === "binbin" ? M : null);
    if (turner) {
      const rest = turner === M ? GI.right : GI.stand;
      for (const k of [3, 2, 1, 3, 2]) { C.pose(turner, seq[k], 1); await X.wait(260); }
      C.pose(turner, rest, 1);
      turner.el.dataset.wrong = 1;
      await X.wait(900);
      for (const k of [0, 1, 2, 3, 0]) { C.pose(turner, seq[k], 1); await X.wait(260); }
      C.pose(turner, rest, 1);
    }
    // the drummer throws sweets; two children pick them up, two each
    C.pose(dr, 7, 1);
    await X.wait(600);
    C.pose(dr, 8, 1);
    const spots = kids.flatMap((k) => [k.x + 12, k.x + 20]);
    const sweets = await Promise.all(spots.map((x, i) => C.toss(S[`sweet${i % 3}`], 0, { x: dr.x + 12, y: y - 46 }, { x, y }, 50 + i * 9, 900, { keep: true })));
    cheerWatch(watch, PF.cheer);
    await X.wait(700);
    C.pose(dr, { from: 5, n: 2, ms: 600 }, 1);
    kids.forEach((k) => C.pose(k, PF.crouch, 1));
    await X.wait(900);
    kids.forEach((k, i) => {
      C.pose(k, PF.give, 1);
      [0, 1].forEach((j) => {
        const s = sweets[i * 2 + j];
        if (!s) return;
        s.remove();
        k.el.fl.insertAdjacentHTML("beforeend", frameHtml(S[`sweet${(i * 2 + j) % 3}`], 0, k.w - 14 + j * 6, k.h - 16 + j * 2, { attrs: 'data-gy="sweet"' }));
      });
    });
    await X.wait(2600);
    await Promise.all([M, G, bin, dr, ...kids].filter(Boolean).map((a) => X.gone(a)));
  },
  async kiss(X) {
    const { C, W, y } = X, bx = Math.round(W * (X.phone ? 0.62 : 0.55));
    const watch = await gather(X, ["grandpa", "lad"]);
    const bin = giant(X, "binbin", bx);
    underSkirt(X, bin);
    const G = W >= 400 ? giant(X, "gayant", Math.min(W - 50, bx + 170)) : null;
    if (G) { underSkirt(X, G); hotPorter(X, G); }
    const dr = !X.phone ? role(X, "drummer", "drummer", Math.max(30, bx - 250), 1, 4) : null;
    const next = person_(X, "boy", bx - 130, 1, { f: PF.stand });
    const mum = role(X, "motherHold", "mother", bx - 190 < 24 ? 24 : bx - 190, 1, 4);
    mum.speed = 45;
    await X.wait(1200);
    C.pose(mum, -1, 1);
    const stop = bx - 40;
    await $(C.walk(mum, null, stop));
    C.pose(mum, 4, 1); mum.el.dataset.step = "hide";
    next.el.parentNode.insertBefore(next.el, mum.el);
    await $(walkPerson(X, next, stop - 54, 45));
    C.pose(next, PF.stand, 1);
    await X.wait(1800);
    C.pose(mum, 5, 1); mum.el.dataset.step = "lift";
    await X.wait(800);
    C.pose(mum, 6, 1); mum.el.dataset.step = "look";
    await X.wait(1800);
    C.pose(mum, 7, 1); mum.el.dataset.step = "kiss";
    await X.wait(3200);
    // the rattle shakes, the child laughs, the next one already holds up its arms
    C.pose(mum, 8, 1); mum.el.dataset.step = "laugh";
    C.pose(next, PF.reach, 1);
    for (let i = 0; i < 9; i++) { C.pose(bin, i % 2 ? GI.act2 : GI.act, 1); await X.wait(260); }
    C.pose(bin, GI.stand, 1);
    cheerWatch(watch, PF.cheer);
    await X.wait(3000);
    await Promise.all([bin, G, dr, next, mum].filter(Boolean).map((a) => X.gone(a)));
  },
  async parade(X) {
    const { C, W, y } = X;
    const watch = await gather(X, ["girl", "boy"]);
    // the line, from its head: each one body width from the next
    const gap = X.phone ? 26 : 34;
    const line_ = [];
    line_.push({ a: role(X, "fool", "fool", -100, 1, 4, { fade: false }), w: 60 });
    const order = X.fam.list;
    for (const who of order) {
      const a = giant(X, who, -100, { fade: false });
      underSkirt(X, a);
      line_.push({ a, w: a.w * 0.8, who });
    }
    let off = 0;
    line_.forEach((m, i) => { if (i) off += line_[i - 1].w / 2 + m.w / 2 + gap; m.off = off; });
    const lad = person_(X, "lad", -100, 1, { fade: false });
    const last = line_[line_.length - 1];
    const ladOff = last.off + last.w / 2 + 30;
    const total = W + ladOff + 90, speed = Math.max(40, total / 27);
    const x0 = -60;
    const gran = person_(X, "grandpa", !X.phone && W < 700 ? W - 150 : Math.round(W * 0.8), -1);
    const mum = !X.phone ? role(X, "motherHold", "mother", gran.x + 66, -1, 4) : null;
    let t = 0;
    line_.forEach((m) => { C.place(m.a, x0 - m.off, y, 1); });
    if (X.P.fog) line_.forEach((m) => { if (m.who) plumeFirst(X, m.a, ((m.off + 60) / speed) * 1000); });
    C.place(lad, x0 - ladOff, y, 1);
    const run_ = (a, from, to, ms) => { a.x = to; return C.move(a.el, [C.at(a, from, y), C.at(a, to, y)], ms); };
    const dur = (total / speed) * 1000;
    const all = line_.map((m) => { C.pose(m.a, -1, 1); m.a.x = x0 - m.off + total; return C.move(m.a.el, [C.at(m.a, x0 - m.off, y), C.at(m.a, x0 - m.off + total, y)], dur); });
    const ladStop = gran.x + 26 - 34, ladMs = ((ladStop - (x0 - ladOff)) / speed) * 1000;
    all.push(run_(lad, x0 - ladOff, ladStop, ladMs));
    // the young man copies Gayant's sway until the grandfather taps him on the shoulder
    let copying = true;
    const sway = async () => { let k = 0; while (copying && X.alive() && lad.el.isConnected) { C.pose(lad, k % 2 ? PF.swayR : PF.swayL, 1); k++; if (!(await C.wait(550))) return; } };
    safe(sway());
    {
      // the horse bucks as it comes up to the crowd, who step back laughing
      const head = line_[0].a;
      const buckAt = ((gran.x - 70 - x0) / speed) * 1000;
      X.run.later(buckAt, async () => {
        for (let i = 0; i < 4 && X.alive(); i++) {
          C.pose(head, 5, 1); if (mum) C.pose(mum, 4, -1);
          head.el.dataset.buck = 1;
          if (!(await C.wait(500))) return;
          C.pose(head, 4, 1);
          if (!(await C.wait(300))) return;
        }
        if (X.alive()) { delete head.el.dataset.buck; C.pose(head, -1, 1); }
      });
      X.run.later(buckAt - 300, () => { if (!X.alive()) return; C.pose(gran, PF.laugh, -1); gran.el.dataset.back = 1; if (mum) { const to = Math.min(mum.x + 34, W - 40); safe(C.move(mum.el, [C.at(mum, mum.x, y), C.at(mum, to, y)], 600)); mum.x = to; } safe(C.move(gran.el, [C.at(gran, gran.x, y), C.at(gran, gran.x + 26, y)], 600)); gran.x += 26; });
      X.run.later(buckAt + 4000, () => { if (X.alive()) C.pose(gran, PF.stand, -1); });
    }
    // Marie fans herself
    const marie = line_.find((m) => m.who === "marie");
    if (marie) X.run.later(5000, async () => {
      for (let i = 0; i < 40 && X.alive(); i++) { C.pose(marie.a, i % 2 ? GI.act : GI.act2, 1); if (!(await C.wait(350))) return; }
      if (X.alive()) C.pose(marie.a, -1, 1);
    });
    // the tap, when the young man has reached the grandfather
    const tapAt = ladMs + 100;
    X.run.later(Math.max(0, tapAt), async () => {
      if (!X.alive()) return;
      C.pose(gran, PF.tap, -1); gran.el.dataset.tap = 1;
      copying = false;
      C.pose(lad, PF.stand, 1);
      if (!(await C.wait(1400)) ) return;
      C.pose(gran, PF.stand, -1);
    });
    line_.forEach((m) => { if (m.who) snowTrail(X, x0 - m.off, x0 - m.off + total, dur, y); });
    cheerWatch(watch, PF.cheer);
    await $(Promise.all(all).then((r) => r.every(Boolean)));
    await Promise.all([gran, mum, lad].filter(Boolean).map((a) => X.gone(a)));
  },
  async skirts(X) {
    const { C, W, y } = X, who = X.fam.list.includes("marie") ? "marie" : "gayant";
    const mx = Math.round(W * 0.55);
    const watch = await gather(X, ["grandpa", "lad"]);
    const M = giant(X, who, mx);
    underSkirt(X, M);
    const a = person_(X, "girl", mx - 110, 1), b = person_(X, "boy", mx - 144, 1);
    hotPorter(X, M);
    await X.wait(2400);
    if (X.P.hot) await X.wait(3500); // the porter has his air first
    M.busy = true; // and is back under the skirt before they go in on his side
    C.pose(a, PF.stand, -1); C.pose(b, PF.stand, 1);
    await X.wait(1500);
    await $(Promise.all([walkPerson(X, a, mx - 40, 40), walkPerson(X, b, mx - 64, 40)]).then((r) => r.every(Boolean)));
    C.pose(a, PF.reach, 1);
    C.pose(M, GI.hem, 1);
    M.el.dataset.step = "lift";
    await X.wait(900);
    const under = async (k, x) => { C.pose(k, PF.crouch, 1); await X.wait(300); k.x = x; await $(C.move(k.el, [C.at(k, k.x - 40, y), C.at(k, x, y)], 900)); await $(X.fade(k.el, 1, 0, 300)); };
    await $(under(a, mx - 8).then(() => true));
    await $(under(b, mx + 4).then(() => true));
    M.busy = false;
    C.pose(M, GI.peep, 1);
    M.el.dataset.step = "peep";
    await X.wait(5000);
    C.pose(M, GI.hat, 1);
    M.el.dataset.step = "hat";
    await X.wait(2600);
    // the cap leaves the porter's hand and falls to the ground, clear of the faces
    const capX = mx + 41, cap = thing(X, "cap", "cap", capX, y - 12);
    C.pose(M, GI.stand, 1);
    M.el.dataset.step = "out";
    await $(C.move(cap.el, [C.at(cap, capX, y - 12), C.at(cap, capX + 2, y)], 300));
    C.place(cap, capX + 2, y, 1);
    // they crawl out on the far side, the boy bareheaded
    C.swap(b, X.S.boyBare);
    C.place(a, mx + 18, y, 1); C.place(b, mx - 8, y, 1);
    C.pose(a, PF.crouch, 1); C.pose(b, PF.crouch, 1);
    await $(Promise.all([X.fade(a.el, 0, 1, 300), X.fade(b.el, 0, 1, 300, 300)]).then((r) => r.every(Boolean)));
    await $(Promise.all([C.move(a.el, [C.at(a, a.x, y), C.at(a, mx + 100, y)], 1400), C.move(b.el, [C.at(b, b.x, y), C.at(b, mx + 60, y)], 1400)]).then((r) => r.every(Boolean)));
    C.place(a, mx + 100, y, -1); C.place(b, mx + 60, y, -1);
    C.pose(a, PF.stand, -1); C.pose(b, PF.stand, -1);
    await X.wait(700);
    // he stoops for it and puts it on
    C.pose(b, PF.crouch, -1);
    await X.wait(600);
    await $(C.move(cap.el, [C.at(cap, cap.x, y), C.at(cap, mx + 59, y - 20)], 450));
    C.swap(b, X.S.boy);
    cap.el.style.opacity = "0";
    b.el.dataset.cap = "on";
    await X.wait(500);
    C.pose(b, PF.stand, -1);
    await X.wait(500);
    M.el.dataset.step = "walk";
    await $(march(X, M, mx - Math.min(150, mx - 50), 4000));
    await X.wait(600);
    await Promise.all([M, a, b].map((k) => X.gone(k)));
    cap.el.remove();
  },
  async doors(X) {
    const { C, W, y, S } = X, cx = Math.round(W * (X.phone ? 0.36 : 0.4));
    const watch = await gather(X, ["girl", "boy"]);
    const cafeA = thing(X, "cafe", "cafe", cx, y);
    X.appear(cafeA, 300);
    // the door's middle is 24 px into the café's picture
    const doorX = cx - cafeA.w / 2 + 26;
    // the young man sits between the two tables, the glass on the first
    const left = cx - cafeA.w / 2;
    const lad = person_(X, "lad", left + 136, -1);
    const glass = thing(X, "glass", "glass", left + 106, y - 24);
    X.appear(glass);
    const bin = giant(X, "binbin", Math.max(30, doorX - 90));
    underSkirt(X, bin);
    bin.el.parentNode.appendChild(bin.el);
    const beam = thing(X, "lintel", "lintel", doorX, y - 48);
    X.appear(beam, 300);
    await X.wait(1500);
    await $(march(X, bin, doorX - 4, 2400));
    const bumpOne = async () => {
      C.pose(bin, GI.bump, 1); bin.el.dataset.bump = (+bin.el.dataset.bump || 0) + 1;
      rise(X.run, X.run.stage, S.mist, doorX, y - 46, { up: 6, ms: 700 });
      await $(C.move(bin.el, [C.at(bin, doorX - 4, y), C.at(bin, doorX + 3, y - 4), C.at(bin, doorX - 14, y)], 500));
      bin.x = doorX - 14;
    };
    await $(bumpOne().then(() => true));
    await X.wait(900);
    C.pose(bin, GI.stand, 1);
    await $(march(X, bin, doorX - 46, 1600));
    C.pose(bin, GI.right, 1);
    await X.wait(1800);
    C.pose(bin, GI.side, 1);
    await X.wait(800);
    await $(march(X, bin, doorX - 4, 1500));
    C.pose(bin, GI.side, 1);
    await X.wait(500);
    await $(bumpOne().then(() => true));
    C.pose(bin, GI.stand, 1);
    await X.wait(1000);
    // the glass of water: held out, taken by a hand out of the skirt, given back empty
    await $(march(X, bin, lad.x - 52, 2200));
    C.pose(lad, PF.give, -1);
    await $(C.move(glass.el, [C.at(glass, glass.x, glass.y), C.at(glass, lad.x - 20, y - 22)], 500));
    C.place(glass, lad.x - 20, y - 22, 1);
    C.pose(bin, GI.hand, 1); bin.el.dataset.step = "hand";
    await X.wait(900);
    C.pose(bin, GI.full, 1);
    await X.gone(glass, 250);
    C.pose(lad, PF.stand, -1); bin.el.dataset.step = "drink";
    await X.wait(1800);
    C.pose(bin, GI.empty, 1); bin.el.dataset.step = "empty";
    await X.wait(900);
    C.pose(lad, PF.give, -1);
    C.pose(glass, 1, 1);
    await $(X.fade(glass.el, 0, 1, 250));
    C.pose(bin, GI.hand, 1);
    await X.wait(1800);
    C.pose(bin, GI.stand, 1);
    await Promise.all([cafeA, beam, lad, glass, bin].map((a) => X.gone(a)));
  },
  async lanterns(X) {
    const { C, W, y } = X;
    const watch = await gather(X, ["grandpa", "lad"]);
    const G = !X.phone ? giant(X, "gayant", Math.round(W * 0.8), { f: GI.left }) : null;
    if (G) { underSkirt(X, G); hotPorter(X, G); }
    const dr = role(X, "drummer", "drummer", -30, 1, 4, { fade: false });
    const kids = ["lanGirl", "lanBoy", "lanTot"].map((k) => {
      const a = X.C.actor(X.S[k], k, { cycle: 440 });
      a.el.dataset.scene = X.scene;
      if (X.P.rain) cloak(X, a, BUILD_OF[k], 0, 4);
      return a;
    });
    const list = [dr, ...kids], offs = [0, 72, 154, 240];
    list.forEach((a, i) => { C.place(a, -40 - offs[i], y, 1); });
    const stop = Math.min(W - 60, Math.round(W * 0.66));
    const speed = Math.max(34, (stop + 60) / 12);
    const walkAll = (i, x1, ms) => { const a = list[i]; const x0 = a.x; C.pose(a, { from: 0, n: 4, ms: 440 }, 1); a.x = x1; return C.move(a.el, [C.at(a, x0, y), C.at(a, x1, y)], ms); };
    await $(Promise.all(list.map((a, i) => walkAll(i, stop - offs[i], ((stop - offs[i] + 40 + offs[i]) / speed) * 1000))).then((r) => r.every(Boolean)));
    // the smallest, its eyes on its own lantern, walks into the one in front; both laugh
    const tot = kids[2], front = kids[1];
    list.slice(0, 3).forEach((a) => C.pose(a, 4, 1));
    await $(walkAll(3, front.x - 52, 1500));
    tot.el.dataset.bumped = 1;
    await $(C.move(front.el, [C.at(front, front.x, y), C.at(front, front.x + 7, y - 3), C.at(front, front.x + 4, y)], 300));
    front.x += 4;
    C.pose(tot, 5, 1); C.pose(front, 5, -1);
    for (let i = 0; i < 4; i++) { await $(C.move(tot.el, [C.at(tot, tot.x, y), C.at(tot, tot.x, y - 4), C.at(tot, tot.x, y)], 400)); await X.wait(200); }
    C.pose(front, 4, 1); C.pose(tot, 4, 1);
    await X.wait(1000);
    await $(Promise.all(list.map((a, i) => walkAll(i, a.x + Math.max(120, W - stop + offs[3] + 60), Math.min(8000, ((W - stop + offs[3] + 60) / speed) * 1000)))).then((r) => r.every(Boolean)));
    if (G) await X.gone(G);
  },
  async home(X) {
    const { C, W, y } = X, hx = Math.max(78, Math.round(W * 0.12)), storm = X.P.storm;
    const h = houseAt(X, hx, 0);
    const watch = await gather(X, ["girl", "boy"]);
    const hasM = X.fam.list.includes("marie");
    const g = crowd(X, (X.phone ? [["grandpa", 0.82], ["lad", 0.93]] : [["grandpa", 0.72], ["mother", 0.79], ["lad", 0.87], ["tot", 0.93]]));
    const people = Object.values(g);
    const G = giant(X, "gayant", Math.min(W - 40, hx + 190));
    const M = hasM ? giant(X, "marie", Math.min(W - 40, hx + 340)) : null;
    [G, M].forEach((a) => a && underSkirt(X, a));
    people.forEach((a) => a.el.parentNode.appendChild(a.el));
    // the two come to the high doors, the crowd stands round: a body width between them
    const near = hx + 70, far = hx + 205;
    const stormM = storm && !!M; // no turns: Marie is by the door from the start
    const goG = march(X, G, stormM ? far : near, 3200), goM = M ? march(X, M, stormM ? near : far, 3600) : true;
    await $(Promise.all([goG, goM]).then((r) => r.every(Boolean)));
    hotPorter(X, G);
    await X.wait(1200);
    if (!storm) {
      for (const [a, back] of [[G, near], [M, near]]) {
        if (!a) continue;
        await $(openDoors(X, h).then(() => true));
        // Marie's turn: the two change places, so she is the one at the door
        if (a !== G) await $(Promise.all([march(X, G, far, 1800), march(X, M, near, 1800)]).then((r) => r.every(Boolean)));
        a.el.parentNode.insertBefore(a.el, people[0].el);
        await $(march(X, a, hx + 30, 1500));
        C.pose(a, GI.lean, 1); a.el.dataset.step = "lean";
        poseAll(X, people, PF.boo); cheerWatch(watch, PF.boo); h.el.dataset.crowd = "boo";
        await X.wait(2600);
        C.pose(a, GI.stand, 1);
        await $(march(X, a, back, 1300));
        for (let k = 0; k < 8; k++) { C.pose(a, GI.turn[k % 4], 1); await X.wait(250); }
        C.pose(a, GI.stand, 1);
        poseAll(X, people, PF.cheer); cheerWatch(watch, PF.cheer); h.el.dataset.crowd = "cheer"; delete a.el.dataset.step;
        await X.wait(1600);
        poseAll(X, people, PF.stand); cheerWatch(watch, PF.stand);
      }
    } else await X.wait(2000);
    // they bow to the crowd, Marie goes in, Gayant after her, his plume last
    C.pose(G, GI.bowR, 1); if (M) C.pose(M, GI.bowR, 1);
    await X.wait(1500);
    C.pose(G, GI.stand, 1); if (M) C.pose(M, GI.stand, 1);
    if (+(h.el.dataset.door || 0) !== 2) await $(openDoors(X, h).then(() => true));
    // Each walks up to the door, bows the head under the lintel and goes on sideways into the dark, the feet
    // on the step all the way: the edge of the opening cuts the figure off, and the plume, trailing, is the last.
    const goIn = async (a) => {
      a.el.parentNode.insertBefore(a.el, people[0].el);
      await $(march(X, a, hx + 16, 1800));
      a.inside = true;
      a.el.dataset.step = "in";
      C.pose(a, { from: GI.in, n: 4, ms: 900 }, 1);
      const jamb = h.el.getBoundingClientRect().left + (DOOR.x0 + 6) * 2, me = a.el.getBoundingClientRect();
      a.el.style.clipPath = `inset(-40px -40px -40px ${Math.max(0, jamb - me.left)}px)`;
      const far_ = me.right - jamb + 8;
      X.run.fx(a.el.sq, [{ transform: "translateX(0px)" }, { transform: `translateX(${-far_}px)` }], { duration: 3600, easing: "linear", fill: "forwards" });
      await X.wait(3650);
      a.el.style.opacity = "0"; // already wholly behind the frame
    };
    if (M) await $(goIn(M).then(() => true));
    await $(goIn(G).then(() => true));
    await $(shutDoors(X, h).then(() => true));
    poseAll(X, people, PF.stand); h.el.dataset.crowd = "still";
    await X.wait(1500);
    h.el.dataset.crowd = "wave";
    for (let k = 0; k < 8; k++) { people.forEach((a) => C.pose(a, k % 2 ? PF.wave2 : PF.wave, -1)); cheerWatch(watch, k % 2 ? PF.wave2 : PF.wave); await X.wait(400); }
    cheerWatch(watch, PF.stand);
    await Promise.all([h, ...people].map((a) => X.gone(a)));
  },
  async feather(X, D) {
    const { C, W, y, S } = X, hx = Math.max(78, Math.round(W * 0.14));
    const h = houseAt(X, hx, 0), fx = Math.round(W * 0.5);
    const f = thing(X, "feather", "feather", fx + 14, y);
    X.appear(f);
    const kid = person_(X, "girlHat", Math.min(W - 30, fx + 130), -1, { name: "girl" });
    kid.el.parentNode.appendChild(kid.el);
    await X.wait(2000);
    await $(walkPerson(X, kid, fx + 28, 40));
    await X.wait(800);
    C.pose(kid, PF.crouch, -1);
    await X.wait(900);
    const tall = thing(X, "featherKid", "featherKid", kid.x, y, 4, 1);
    tall.el.style.opacity = "0";
    await $(Promise.all([X.gone(f, 300), X.gone(kid, 300), X.fade(tall.el, 0, 1, 300)]).then((r) => r.every(Boolean)));
    diaryMark(D, "feather");
    await X.wait(1800);
    // she stands very tall, the feather to her hat, then walks off swaying like a giant
    await X.wait(1300);
    C.pose(tall, { from: 0, n: 4, ms: 1100 }, 1);
    tall.el.dataset.step = "sway";
    const to = Math.min(W - 20, tall.x + 200);
    safe(C.move(tall.el.sq, [{ transform: "rotate(-7deg)" }, { transform: "rotate(7deg)" }, { transform: "rotate(-7deg)" }, { transform: "rotate(7deg)" }, { transform: "rotate(-7deg)" }], 5000));
    tall.el.sq.style.transformOrigin = "50% 100%";
    await $(C.move(tall.el, [C.at(tall, tall.x, y), C.at(tall, to, y)], 5000));
    await Promise.all([tall, h].map((a) => X.gone(a)));
  },
  async asleep(X) {
    const { C, W, y, S } = X, hx = Math.round(W * 0.2) + 40;
    const h = houseAt(X, hx, 4);
    const c = thing(X, "cat", "cat", hx + 34, y - 4);
    X.appear(c);
    await X.wait(1500);
    for (let i = 0; i < 4; i++) {
      rise(X.run, X.run.stage, S.snore, hx + (i % 2 ? 8 : -8), y - 90, { up: 70, ms: 2600, dx: 14 });
      await X.wait(900);
      C.pose(c, 1, 1); c.el.dataset.ears = "turned";
      await X.wait(500);
      C.pose(c, 2, 1);
      await X.wait(500);
      C.pose(c, 0, 1);
      await X.wait(800);
    }
    await Promise.all([h, c].map((a) => X.gone(a, 800)));
  },
};

async function gayant(run, ctx) {
  const D = diaryOf(run, "gyDate", { n: {} });
  const key = `${rowOf(ctx)}:${cell(ctx)}`, n = D.n[key] || 0;
  const P = plan(ctx, n, D.st);
  if (!(await run.settle(800))) return;
  D.n[key] = n + 1;
  if (P.scene === "home" && cell(ctx) === 5) diaryMark(D, "home");
  const S = sprites();
  // the fair stands on a card: a pass tied to it, which a scroll ends
  const card = P.scene === "fair" ? fairCard(run) : null;
  return castPass(run, { legs: card ? [cardLeg(card, 1, 14)] : null, speed: 50, cycle: 440, stand: PF.stand }, async (C) => {
    const X = stageOf(run, ctx, P, S, C), unwatch = C.watch();
    X.card = card;
    try { await SCENES[P.scene](X, D); } finally { unwatch(); }
    return true;
  });
}

defineSeason({
  id: "gayant-fr",
  name: "Fêtes de Gayant",
  aka: ["Gayant", "faire Gayant"],
  since: "0.3.4",
  version: 2,
  cultures: ["france"],
  region: ["Hauts-de-France"],
  date: DATE.weekdayOnOrAfter(7, 6, 0, 3),
  parts: { lead: { days: 2 }, after: { days: 1 } },
  snowCaps: true,
  play: gayant,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the giant Gayant", select: '[data-sf-actor="gayant"]' },
  },
  internals: { ART, GY_PAL, GI, PF, DIMS, TABLE, TIMES, sceneFor, plan, family, giantFrame, sprites },
});
} // end of the show's own code
}

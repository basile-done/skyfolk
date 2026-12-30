// Skyfolk 0.3.4, show file "matarii-i-nia-fr": built from src/seasons/matarii-i-nia-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "matarii-i-nia-fr";
export const helpers = ["diary","props","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, blankFirst, breath, byTop, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, firstBox, follow, fr, frameHtml, grid, imgHtml, inHand, lazyArt, line, onCardEl, out, pen, propLive, px, rise, shown, sway, tint, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// matarii-i-nia-fr: Matari'i i ni'a in French Polynesia, 20 November: by day a grandmother weaves a flower crown while a boy walks on stilts, and a float heaped with flowers passes with dancers behind it; at dusk a family on the beach points at the Pleiades rising over the sea; at night they lay bunches of white blossoms by a small fire
//
// The beach (sea, sand, one palm, a strip of evening sky) is one decoration on
// a card of 260 px or more; the people stand on its sand. The stars have no
// face, nobody leads or stands apart, nothing is flagged or carved. The crab,
// the cart drawn by hand, the clothes and the weather are the show's own. With
// no card of 200 px two walk along the bottom of the screen.

// ---- art
const MI_PAL = {
  ...PAL,
  m: "#6e1f1c", z: "#b5523f",
  α: "#a86a45", β: "#b5764c", γ: "#8a5536", δ: "#9a5f3d", // skins
  ε: "#f4f2ec", ζ: "#1f1a1a", η: "#2a2422", // white hair, black hair
  θ: "#2f62a0", ι: "#f2c030", κ: "#2f8f86", λ: "#c9a46c", μ: "#d5483c", ν: "#33558c", // clothes
  ξ: "#e8607a", ο: "#c24760", // the dancers' one colour
  π: "#3f9a4a", ρ: "#2b7038", σ: "#d8c39a", τ: "#9a7448", υ: "#6b4a2c", // leaves, sand-mat, wood
  φ: "#ff8fb4", χ: "#d62f45", ψ: "#e96a2c", ω: "#a8231f", // flowers, crab
  а: "#8fa3b8", э: "#77589a", ы: "#d9c9ee", б: "#e4ecf4", в: "#8d8a86", г: "#6f8fa8", д: "#f5f0d0",
  и: "#6f7a3c", ж: "#8b6b3b", // the roof's dry leaves
  ц: "#5e3822", // closed lids
};

// Figures on a grid 24 wide, 30 high, facing right. S skin, H hair, J dress or
// shirt, A sleeve, L shorts, W blanket. The feet are on the bottom row.
const MI_W = 24, MI_H = 30;
const FRAMES_N = ["w0", "w1", "w2", "w3", "stand", "back", "point", "shade", "pat", "lift", "ride", "sitA", "sitB", "sitUp", "sit", "sitCrown", "sitTake", "give", "high", "tuck", "reach", "ear",
  "kneel", "grip", "step", "st", "st1", "st2", "call", "bow", "d0", "d1", "d2", "d3", "p0", "p1", "p2", "p3", "c0", "c1", "c2", "c3", "carry", "sniff", "wish", "lay", "palm", "open", "up", "sitPalm", "catch", "h0", "h1", "h2", "h3", "h4", "h5", "h6"];
const MI_F = Object.fromEntries(FRAMES_N.map((n, i) => [n, i]));
const MI_STILTS = ["st", "st1", "st2", "call", "bow"];
// the dance: hips to one side, knees bent, one foot up; upright between
const MI_SWAY = { d0: -3, d2: 3 };
// the lift, step by step: where the boy is from the father (px; to the side, up)
const MI_LIFT = [[-18, 0], [-18, 6], [-17, 13], [-14, 20], [-10, 26], [-5, 28], [0, 24]];
// a figure's measures in a pose (grid rows); t: the top of the head
function miGeo(o, name) {
  const kid = !!o.kid, tall = o.tall || 0, legs = (kid ? 5 : 6) + Math.ceil(tall / 2), torso = (kid ? 5 : 8) + Math.floor(tall / 2), head = 6 + (kid ? 0 : 1);
  const bend = name === "lay" ? 3 : name === "bow" ? 2 : 0;
  const raise = MI_STILTS.includes(name) ? 6 : name === "step" ? 3 : 0;
  const drop = /^sit/.test(name) ? legs - 2 : bend === 3 ? 2 : name === "kneel" || name === "h0" ? 3 : name === "h1" || MI_SWAY[name] ? 1 : 0;
  const top = MI_H - legs - 1 - torso - head - raise + drop;
  return { legs, torso, head, bend, raise, drop, top, sh: top + head + 1, hip: top + head + torso - 1, t: top + (bend === 3 ? 1 : bend === 2 ? 2 : 0) };
}
// the hands in a pose: [back x, y, front x, y], top left cell of each
function miArms(o, name) {
  const { sh: s, head, t } = miGeo(o, name), low = s + (o.kid ? 4 : 6), x0 = 9 + (name === "bow" ? 3 : name === "lay" ? 3 : 0);
  const walk = /^w[0-3]$/.test(name) ? +name[1] : null;
  if (walk != null) return [7 + [2, 0, -1, 0][walk], low, 16 + [-2, 0, 1, 0][walk], low];
  if (MI_STILTS.includes(name) || name === "step") return [6, s + 2, 16, s + 2];
  if (name === "grip") return [6, s + 2, 16, s + 2];
  if (/^p[0-3]$/.test(name)) return [15, s + 4, 17, s + 4];
  if (/^c[0-3]$/.test(name) || name === "carry") return [7, low, 18, s + 3];
  // (both hands at the boy's waist, on either side of it, as high as he is)
  if (/^h[0-6]$/.test(name) && o.lifter) {
    const [dx, up] = MI_LIFT[+name[1]], c = Math.round(12 - dx / 2), r = 22 - Math.round(up / 2);
    return [c - 3, r, Math.min(22, c + 1), r];
  }
  return {
    point: [7, low, 23, s - 5], shade: [7, low, x0 + 6, t + 2], pat: [7, low, 22, s - 3], lift: [6, s - 3, 17, s - 3], ride: [8, s + 2, 16, s + 2],
    sitA: [14, s + 3, 17, s + 2], sitB: [15, s + 2, 16, s + 4], sitUp: [9, s + 4, 21, s - 2], sit: [9, s + 4, 15, s + 4], sitCrown: [9, s + 4, 21, s - 5], sitTake: [9, s + 4, 18, s + 3],
    give: [7, low, 20, s + 2], high: [7, low, 20, s - 3], tuck: [7, low, 20, s - 4], reach: [7, low, 20, s - 7], ear: [16, low, x0 - 2, t + 2],
    kneel: [7, low - 2, 16, low - 2],
    d0: [2, s - 1, 19, s + 6], d1: [4, s + 3, 19, s + 3], d2: [3, s + 6, 20, s - 1], d3: [3, s + 3, 20, s + 3],
    sniff: [7, low, x0 + 6, t + head - 2], wish: [7, low, x0 + 5, t + head - 1], lay: [8, low - 1, 22, MI_H - 4], palm: [7, low, 21, s + 1], sitPalm: [9, s + 4, 21, s], catch: [7, low, 20, s + 1],
  }[name] || [7, low, 16, low];
}
// the two poles with a footrest on each, as he holds them and stands on them
// (top: the row the poles reach; up: each pole's foot lifted off the sand)
function miPoles(g, Hl, top, up = [0, 0]) {
  line(g, 6, top, 6, MI_H - 1 - up[0], "τ"); line(g, 17, top, 17, MI_H - 1 - up[1], "τ");
  Hl(7, 9, MI_H - 6, "υ"); Hl(14, 16, MI_H - 6, "υ");
}
function miFigure(o, f) {
  const name = FRAMES_N[f], g = grid(MI_W, MI_H), [P, Hl] = pen(g);
  const kid = !!o.kid, { legs, torso, head, bend, raise, top, sh, hip } = miGeo(o, name);
  const sit = /^sit/.test(name), ride = name === "ride", stilt = MI_STILTS.includes(name);
  const back = ["back", "point", "shade", "pat", "lift", "ride"].includes(name);
  const sway = MI_SWAY[name] || 0;
  // legs
  const walk = /^[wpc][0-3]$/.test(name) ? +name[1] : name === "st1" ? 0 : name === "st2" ? 2 : null;
  const step = walk == null ? [0, 0] : [[2, -2], [0, 0], [-2, 2], [0, 0]][walk];
  const long = o.dress && !kid;
  if (ride) { for (let y = hip; y <= hip + 4; y++) { Hl(7, 8, y, y > hip + 2 ? "S" : "L"); Hl(15, 16, y, y > hip + 2 ? "S" : "L"); } }
  else if (sit) {
    const y = MI_H - 2;
    Hl(9, 17, y, long ? "J" : "L"); Hl(10, 16, y - 1, long ? "J" : "L"); Hl(18, 19, y, "S"); Hl(18, 19, y + 1, "S"); Hl(9, 17, y + 1, long ? "J" : "L");
  } else if (name === "kneel") {
    for (let y = hip + 1; y <= MI_H - 2; y++) Hl(9, 14, y, o.trousers ? "L" : "S");
    Hl(5, 14, MI_H - 1, "S");
  } else {
    // (the dance: feet stay, hips move to the side, the bent knees show, one foot lifts)
    const feet = [MI_H - 1 - (sway > 0 ? 1 : 0), MI_H - 1 - (sway < 0 ? 1 : 0)];
    if (name === "step") feet[0] = MI_H - 7;
    [[stilt ? 8 : 9, 0], [stilt ? 14 : 13, 1]].forEach(([x, i]) => {
      const last = stilt ? MI_H - 1 - raise : feet[i];
      for (let y = hip + 1; y <= last; y++) {
        const u = (y - hip) / Math.max(1, last - hip), knee = sway ? Math.round(Math.sin(Math.PI * u) * Math.sign(sway) * 1.6) : name === "h0" ? Math.round(Math.sin(Math.PI * u) * (i ? 2 : -2)) : 0;
        const d = Math.round(sway * (1 - u) + step[i] * u) + knee;
        Hl(x + d, x + 1 + d, y, y === last || !o.trousers ? "S" : y - hip <= 3 ? "L" : "S");
      }
    });
  }
  // two poles from the sand to the hands, a footrest on each, the air between
  if (stilt || name === "grip" || name === "step") {
    const up = name === "st1" ? [2, 0] : name === "st2" ? [0, 2] : [0, 0];
    miPoles(g, Hl, miGeo(o, "stand").sh - 5, up);
  }
  // torso (the blanket over the shoulders)
  const wide = o.wide ? 1 : 0;
  for (let y = sh - 1; y <= hip; y++) {
    const d = Math.round((bend * (hip - y)) / torso) + Math.round((sway * (y - sh)) / torso);
    Hl(9 - wide + d, 14 + wide + d, y, "J");
  }
  if (long && !sit && name !== "kneel") for (let y = hip + 1; y <= MI_H - 3; y++) { const d = Math.round(sway * (1 - (y - hip) / Math.max(1, MI_H - 2 - hip))) + Math.round((y - hip) * (walk == null ? 0 : (walk % 2 ? 0 : 0.3))); Hl(8 - (y > hip + 2 ? 1 : 0) + d, 15 + (y > hip + 2 ? 1 : 0) + d, y, "J"); }
  else if (o.dress && !sit && !ride) Hl(8 + sway, 15 + sway, hip + 1, "J");
  if (o.leaves) for (const [x, y] of [[9, 1], [10, 2], [11, 2], [13, 4], [12, 5], [11, 5], [9, 8], [10, 8], [13, 9], [14, 10], [10, 11], [9, 12]]) { const yy = sh + y, xx = x + (bend ? 1 : 0); if (g[yy] && g[yy][xx] === "J") P(xx, yy, "n"); }
  // head
  const hx = name === "bow" || name === "lay" ? 3 : name === "wish" ? 1 : bend, hy = bend === 3 || name === "wish" ? 1 : bend === 2 ? 2 : 0;
  const t = top + hy, x0 = 9 + hx;
  const lookUp = name === "up" || name === "open" || name === "call" || name === "kneel";
  for (let r = 1; r < head; r++) Hl(x0, x0 + 5, t + r, "S");
  Hl(x0 + 1, x0 + 4, t, "H"); Hl(x0, x0 + 5, t + 1, "H");
  if (back) {
    for (let r = 2; r < head; r++) Hl(x0, x0 + (r < head - 2 ? 3 : 2), t + r, "H");
  } else { for (let r = 2; r < head - 2; r++) P(x0, t + r, "H"); if (!o.long) P(x0 + 1, t + 2, "H"); }
  if (o.long) for (let r = 2; r < head + 5; r++) Hl(x0 - 1, x0 + (r >= head ? 0 : 0), t + r, "H");
  const ey = t + head - 4 - (lookUp ? 1 : 0), my = t + head - 2;
  if (back) { P(x0 + 4, ey, "k"); Hl(x0 + 4, x0 + 5, my, "m"); }
  else if (name === "wish") { Hl(x0 + 1, x0 + 2, ey, "ц"); Hl(x0 + 4, x0 + 5, ey, "ц"); Hl(x0 + 3, x0 + 4, my, "m"); }
  else if (name === "sniff") { Hl(x0 + 2, x0 + 2, ey + 1, "k"); Hl(x0 + 4, x0 + 4, ey + 1, "k"); Hl(x0 + 3, x0 + 4, my, "m"); }
  else {
    const ex = name === "bow" ? 1 : 0;
    P(x0 + 2 + ex, ey + (name === "bow" ? 1 : 0), "k"); P(x0 + 4 + ex, ey + (name === "bow" ? 1 : 0), "k");
    if (name === "open" || name === "call" || name === "catch") { Hl(x0 + 3, x0 + 4, my - 1, "m"); Hl(x0 + 3, x0 + 4, my, "m"); }
    else if (name === "palm" || name === "sitPalm" || name === "st" || o.smile) { Hl(x0 + 3, x0 + 4, my, "m"); P(x0 + 5, my - 1, "m"); }
    else Hl(x0 + 3, x0 + 4, my, "m");
  }
  // the crown of flowers
  if (o.crown) { const y = t; for (let x = x0 - 1; x <= x0 + 6; x++) { P(x, y, ["χ", "π", "n", "π"][(x + 8) % 4]); if (x % 2 === 0) P(x, y - 1, o.snow ? "n" : x % 4 === 0 ? "χ" : "n"); } }
  else if (o.snow) Hl(x0 + 1, x0 + 4, t - 1, "n");
  // arms, from the shoulder line
  const s = sh, a = miArms(o, name).slice();
  if (o.fan) { a[0] = 5; a[1] = s + 3; }
  const arm = (sx, x, y) => {
    line(g, sx + bend, s, x, y, "A"); line(g, sx + bend, s + 1, x, y + 1, "A");
    Hl(x, x + 1, y, "S"); Hl(x, x + 1, y + 1, "S");
  };
  // (behind the ear: the elbow out, on the same side as the ear, so the arm is seen)
  if (name === "ear") { arm(14 + wide, a[0], a[1]); line(g, 9, s, 4, s + 2, "A"); line(g, 9, s + 1, 4, s + 3, "A"); line(g, 4, s + 2, a[2], a[3] + 1, "A"); line(g, 5, s + 2, a[2] + 1, a[3] + 1, "A"); Hl(a[2], a[2] + 1, a[3], "S"); Hl(a[2], a[2] + 1, a[3] + 1, "S"); }
  else if (name === "shade") { arm(9 - wide, a[0], a[1]); line(g, 14, s, 20, s - 1, "A"); line(g, 14, s + 1, 20, s, "A"); arm(20, a[2], a[3]); }
  else { arm(9 - wide + (sway && Math.round(-sway / 3)), a[0], a[1]); arm(14 + wide + (sway && Math.round(-sway / 3)), a[2], a[3]); }
  // the fan of leaves, in the grandmother's back hand in every pose
  if (o.fan) {
    const fx = a[0], fy = a[1];
    line(g, fx, fy, fx - 1, fy - 2, "υ");
    for (const [dy, w] of [[-7, 3], [-6, 5], [-5, 5], [-4, 3], [-3, 1]]) Hl(fx - 1 - Math.floor(w / 2), fx - 1 + Math.floor(w / 2), fy + dy, dy % 2 ? "π" : "ρ");
  }
  // a blanket round the shoulders: wider to its fringed hem, open in front
  if (o.blanket) {
    const n = kid ? 4 : 6;
    for (let y = s - 1; y <= s - 1 + n; y++) {
      const d = Math.round((bend * (hip - y)) / torso), more = Math.floor((y - s + 2) / 3), l = 8 - wide - more + d, r = 15 + wide + more + d;
      if (y < s - 1 + n) Hl(l, r, y, y === s - 2 + n ? "ы" : "э");
      else for (let x = l; x <= r; x += 2) P(x, y, "э");
      if (!back && y > s && y < s - 2 + n) { P(12 + d, y, "J"); if (y > s + 2) P(13 + d, y, "J"); }
    }
  }
  return g.map((r) => r.join(""));
}

const MI_PEOPLE = {
  granny: { who: { long: true, dress: true, leaves: true, crown: true }, map: { S: "α", H: "ε", J: "θ", A: "θ", L: "θ" } },
  girl: { who: { kid: true, dress: true, long: true }, map: { S: "β", H: "ζ", J: "ι", A: "ι", L: "ι" } },
  father: { who: { wide: true, trousers: true, lifter: true }, map: { S: "γ", H: "η", J: "κ", A: "κ", L: "λ" } },
  boy: { who: { kid: true, trousers: true }, map: { S: "α", H: "ζ", J: "μ", A: "μ", L: "ν" } },
  dancer1: { who: { long: true, dress: true, crown: true, smile: true }, map: { S: "β", H: "ζ", J: "ξ", A: "β", L: "ξ" } },
  dancer2: { who: { tall: 2, wide: true, trousers: true, crown: true, smile: true }, map: { S: "γ", H: "η", J: "ξ", A: "ξ", L: "ο" } },
  dancer3: { who: { tall: -2, wide: true, dress: true, crown: true, smile: true }, map: { S: "δ", H: "ε", J: "ξ", A: "ξ", L: "ξ" } },
  dancer4: { who: { tall: 1, trousers: true, crown: true, smile: true }, map: { S: "α", H: "ζ", J: "ξ", A: "ξ", L: "ο" } },
};
const MI_LOOKS = ["", "Cold", "Snow", "Fan"];
const miRows = (name, v) => {
  const p = MI_PEOPLE[name], who = { ...p.who, blanket: v === "Cold", snow: v === "Snow", fan: v === "Fan" };
  if (v === "Snow" && who.blanket === false) who.blanket = false;
  return Array.from({ length: FRAMES_N.length }, (_, f) => miFigure(who, f)).map((rows) => rows.map((r) => [...r].map((c) => p.map[c] || c).join("")));
};
const MI_SHEETS = Object.fromEntries(Object.keys(MI_PEOPLE).flatMap((n) => MI_LOOKS.filter((v) => v !== "Fan" || n === "granny").map((v) => [`${n}${v}`, miRows(n, v)])));
// snow and frost together: a blanket too
for (const n of Object.keys(MI_PEOPLE)) MI_SHEETS[`${n}SnowCold`] = Array.from({ length: FRAMES_N.length }, (_, f) => miFigure({ ...MI_PEOPLE[n].who, blanket: true, snow: true }, f)).map((rows) => rows.map((r) => [...r].map((c) => MI_PEOPLE[n].map[c] || c).join("")));

const miShape = (w, h, draw) => { const g = grid(w, h); draw(g, ...pen(g)); return g.map((r) => r.join("")); };
// the palm, three persons long: it leans far out, so that its crown stays
// under the top of the room above the card; lean: the crown blown sideways
const miPalm = (lean, snow) => miShape(62, 58, (g, P, H) => {
  const cx = 40 + lean;
  for (let y = 12; y < 58; y++) { const u = (58 - y) / 46, x = Math.round(3 + (cx - 4) * u * u * 0.55 + (cx - 4) * u * 0.45); H(x, x + 3, y, y % 4 === 0 ? "υ" : "τ"); }
  const frond = (pts) => {
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
      line(g, cx + ax, ay, cx + bx, by, "ρ"); line(g, cx + ax, ay + 1, cx + bx, by + 1, "π"); line(g, cx + ax, ay + 2, cx + bx, by + 2, "π"); line(g, cx + ax, ay + 3, cx + bx, by + 3, "ρ");
      if (snow) { line(g, cx + ax, ay - 1, cx + bx, by - 1, "n"); line(g, cx + ax, ay, cx + bx, by, "n"); }
    }
  };
  const d = lean;
  frond([[0, 11], [-8 + d, 7], [-15 + d, 12], [-17 + d, 18]]);
  frond([[0, 11], [-6 + d, 2], [-12 + d, 3], [-15 + d, 8]]);
  frond([[0, 10], [2 + d, 2], [8 + d, 1], [13 + d, 6]]);
  frond([[0, 11], [8 + d, 8], [14 + d, 12], [16 + d, 19]]);
  frond([[0, 12], [-7 + d, 14], [-10 + d, 20]]);
  frond([[0, 12], [7 + d, 15], [9 + d, 22]]);
  for (const [x, y] of [[-1, 13], [2, 14]]) { H(cx + x, cx + x + 2, y, "υ"); H(cx + x, cx + x + 2, y + 1, "υ"); }
});
// seven small steady stars close together; the first of them alone, in its place
const miStarsArt = (list) => miShape(13, 10, (g) => {
  for (const [x, y, big] of list) {
    px(g, x, y, "n"); px(g, x + 1, y, "д");
    if (big) { px(g, x, y + 1, "д"); px(g, x + 1, y + 1, "n"); px(g, x, y - 1, "д"); }
  }
});
const MI_SEVEN = [[4, 2, 1], [1, 5, 1], [5, 6, 0], [7, 4, 1], [10, 1, 0], [9, 7, 1], [3, 8, 0]];
const MI_CLUSTER = miStarsArt(MI_SEVEN);
// the mat, the fire in its ring of stones, a blossom, a bunch, a crown, a kite
const MI_MAT = miShape(30, 2, (g, P, H) => { H(1, 28, 0, "σ"); H(1, 28, 1, "σ"); for (let x = 1; x < 29; x += 2) { P(x, 0, "λ"); P(x + 1, 1, "λ"); } });
const miFire = (s) => miShape(16, 9, (g, P, H) => {
  for (const [x, h] of [[5, 4 + s], [8, 6 - s], [11, 4]]) for (let j = 0; j < h; j++) { const w = j < h / 2 ? 1 : 0; for (let d = -w; d <= w; d++) px(g, x + d, 6 - j, j > h - 2 ? "χ" : d === 0 && j < h / 2 ? "y" : "ψ"); }
  for (let x = 1; x <= 13; x += 3) { H(x, x + 1, 7, "в"); H(x, x + 1, 8, "а"); }
});
const MI_FLOWER = [".n.", "nyn", ".n."];
const MI_BUNCH = [".nn.n.", "nynnyn", ".nnyn.", "..πn..", "..π...", "..ρ..."];
const MI_CROWN = [".χ.n.χ.n.", "χπnπχπnπχ", "ππ.....ππ"];
// the ring as she weaves it: the leaves first, then the blossoms one side after the other
const MI_RING = [[".........", ".ππ......", "ππ......."], [".χ.n.....", "χπnππ....", "ππ.....ππ"], [".χ.n.χ...", "χπnπχπnπ.", "ππ.....ππ"]];
const MI_EARF = [".χ.", "χyχ", ".χ."];
const miKite = miShape(26, 34, (g, P, H) => {
  const leaf = [1, 3, 5, 7, 9, 9, 9, 7, 7, 5, 3, 3, 1, 1];
  leaf.forEach((w, i) => { const x = 17 - Math.floor(w / 2) + Math.floor(i / 4); H(x, x + w - 1, i + 1, i % 3 === 2 ? "ρ" : "π"); P(x + Math.floor(w / 2), i + 1, "σ"); });
  const edge = [];
  g.forEach((row, y) => row.forEach((c, x) => { if (c === "." && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => g[y + dy] && "πρσ".includes(g[y + dy][x + dx] || "."))) edge.push([x, y]); }));
  edge.forEach(([x, y]) => P(x, y, "o"));
  // (thin lines, no outline: the long tail with its bows; the string is drawn apart, from cell 16, 10)
  line(g, 20, 16, 23, 21, "υ"); line(g, 23, 21, 19, 26, "υ"); line(g, 19, 26, 22, 32, "υ");
  for (const [x, y] of [[23, 21], [19, 26], [22, 31]]) { H(x - 1, x + 1, y, "χ"); P(x, y + 1, "χ"); P(x, y - 1, "χ"); }
});
// the float: a low cart heaped with flowers, a pole out to the front
const miCart = (step) => miShape(76, 22, (g, P, H) => {
  const flowers = ["n", "φ", "χ", "φ", "n", "χ"];
  for (let x = 2; x <= 42; x++) {
    const h = Math.round(9 * (1 - Math.pow((x - 22) / 24, 2))) + ((x >> 2) % 2);
    for (let y = 12 - h; y < 13; y++) P(x, y, "π");
  }
  for (let i = 0, y = 4; y <= 11; y += 3) for (let x = 3 + (y % 2) * 2; x <= 39; x += 4, i++) {
    const h = Math.round(9 * (1 - Math.pow((x - 21) / 24, 2)));
    if (y < 12 - h) continue;
    const c = flowers[i % 6];
    H(x, x + 1, y - 1, c); H(x - 1, x + 2, y, c); H(x, x + 1, y + 1, c); H(x, x + 1, y, c === "n" ? "y" : "n");
  }
  H(1, 46, 13, "τ"); H(1, 46, 14, "τ"); H(2, 45, 15, "υ");
  H(46, 75, 13, "τ"); H(46, 75, 14, "υ");
  for (const cx of [10, 35]) {
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = x * x + y * y; if (d <= 19) P(cx + x, 17 + y, d > 9 ? "υ" : "λ"); }
    P(cx, 17, "υ"); if (step) { P(cx - 2, 15, "υ"); P(cx + 2, 19, "υ"); } else { P(cx + 2, 15, "υ"); P(cx - 2, 19, "υ"); }
  }
});
// (a third of a person wide)
const miCrab = (s) => ["ω.kk.ω", ".ψψψψ.", "ψψψψψψ", s ? ".ω..ω." : "ω....ω"];
const MI_WAVE = ["...nnn......nnnn.....nnn....", ".nnggnnn..nnggggnn..nnggnn..", "ngggggggnngggggggggnggggggnn"];
const MI_WASH = ["............................", "............................", "............................", "............................", "............................"]; // (the tongue of water is drawn by miWash)
// the poles he will stand on, planted in the sand: the same as in his hands
const miStiltsArt = miShape(MI_W, MI_H, (g, P, H) => miPoles(g, H, miGeo({ kid: true }, "stand").sh - 5));
// a palm-leaf roof on four posts: a thatched ridge, long leaves hanging in
// ribs with a ragged lower edge, brown and dull green
const miRoof = (w) => miShape(w, 48, (g, P, H) => {
  for (const x of [2, Math.round(w / 3), Math.round((2 * w) / 3), w - 4]) for (let y = 8; y < 48; y++) H(x, x + 1, y, "τ");
  for (let y = 0; y < 5; y++) H(6 - y, w - 7 + y, y, y % 2 ? "υ" : "ж");
  for (let x = 1, i = 0; x < w - 5; x += 4, i++) {
    const n = [15, 11, 17, 13, 10, 16, 12][i % 7], leaf = i % 3 === 1 ? "ж" : "и";
    for (let j = 0; j < n; j++) {
      const y = 4 + j, d = Math.round(j / 6), end = j > n - 4;
      H(x + d, x + d + (end ? (j === n - 1 ? 0 : 1) : 4), y, leaf);
      P(x + d + (end ? 0 : 2), y, "υ");
    }
  }
});
const MI_BREATH = [".гг.гг.", "гббгббг", "гбббббг", ".гбббг.", "..ггг.."];
const MI_CALL = ["..k...k", "..k..k.", ".......", "kkk...."];
const MI_FLAKE = [".n.", "ngn", ".n."];
const MI_STEAM = ["..бб..", ".бббб.", "бббббб", ".бббб."];

const MI = (frames, o = {}) => ({ frames, pal: MI_PAL, ...o });
const MI_ART = {
  ...Object.fromEntries(Object.keys(MI_SHEETS).map((n) => [n, MI(MI_SHEETS[n])])),
  palm: MI([miPalm(0, false), miPalm(5, false), miPalm(0, true), miPalm(5, true)]),
  cluster: MI([MI_CLUSTER], { ring: false }), mat: MI([MI_MAT]), fire: MI([miFire(0), miFire(1)]),
  flower: MI([MI_FLOWER]), stilts: MI([miStiltsArt]), one: MI([miStarsArt(MI_SEVEN.slice(0, 1))], { ring: false }), bunch: MI([MI_BUNCH]), crown: MI([MI_CROWN]), ring0: MI([MI_RING[0]]), ring1: MI([MI_RING[1]]), ring2: MI([MI_RING[2]]), earflower: MI([MI_EARF]), kite: MI([miKite], { ring: false }), cart: MI([miCart(0), miCart(1)]),
  crab: MI([miCrab(0), miCrab(1)]), wave: MI([MI_WAVE], { ring: false }), wash: MI([MI_WASH], { ring: false }), roof: MI([miRoof(120)]),
  breath: MI([MI_BREATH], { ring: false }), call: MI([MI_CALL], { ring: false }), flake: MI([MI_FLAKE]), steam: MI([MI_STEAM], { ring: false }),
};
const miSprites = lazyArt(MI_ART);

// ---- the story's choices (pure; the unit tests check it)
//   cells: small hours, dawn, morning, afternoon, dusk, night
const MI_TABLE = ["shore", null, null, ["games", "float"], "rise", ["flowers", "rise"]];
const miSceneOf = (ctx) => MI_TABLE[cell(ctx)];
// which scene now: st: what the date has seen ({ n3, n5: turns taken; found: the cluster was seen rising })
function miPlan(ctx, st = {}) {
  const c = cell(ctx), s = MI_TABLE[c];
  let scene = Array.isArray(s) ? s[(st[`n${c}`] || 0) % s.length] : s;
  if (scene === "float" && miStorm(ctx)) scene = "games"; // (in a storm nobody parades: they stay under the roof)
  const hidden = ["rain", "storm", "exceptional", "fog", "cloudy", "snow"].includes(ctx.family);
  // how high the cluster stands over the sea (hands of 12 px; null: not there)
  const stars = c < 3 ? null : c === 3 ? null : c === 5 ? 2 : st.found ? 1 : 0;
  return { scene, stars, patch: hidden };
}
const miWet = (ctx) => ctx.family === "rain" || ctx.family === "storm" || ctx.family === "exceptional";
const miStorm = (ctx) => ctx.family === "storm" || ctx.family === "exceptional";
const miHot = (ctx) => ctx.band === "hot" && !miWet(ctx) && ctx.family !== "snow";
// the sheet a figure wears
function miSheet(ctx, name) {
  if (ctx.family === "snow") return `${name}${ctx.band === "freezing" ? "SnowCold" : "Snow"}`;
  if (ctx.band === "freezing") return `${name}Cold`;
  return name === "granny" && miHot(ctx) ? "grannyFan" : name;
}
const miCast = (w) => (w < 200 ? "none" : w < 260 ? "small" : "full");

// ---- the beach on a card
const MI_SKY = 112, MI_SEA = 36;
function miStage(run, D) {
  const all = DECOR.forPass(run.owner).filter((c) => c.width >= 200), kept = all.find((c) => c.el === D.el);
  if (kept) return kept;
  const wide = all.filter((c) => c.width >= 260), from = wide.length ? wide : all;
  const tall = from.filter((c) => c.room >= MI_SKY), upper = upperCards(tall, 260);
  const list = upper.length ? upper : byTop(tall.length ? tall : from, () => true);
  const card = blankFirst(list, { w: Math.min(360, (from[0] || {}).width || 260), up: MI_SKY })[0] || null;
  if (card) D.el = card.el;
  return card;
}
const MI_TINT = { day: "118,186,236", dusk: "104,86,168", night: "22,34,84" };
function miDraw(box) {
  const d = box.data, ctx = box.ctx, S = miSprites(), w = box.w, h = box.h;
  const night = ctx.phase === "night", dusk = ctx.phase === "dusk", snow = ctx.family === "snow", grey = miWet(ctx) || ctx.family === "cloudy" || snow;
  const fog = ctx.family === "fog", tint = grey ? (night ? "40,48,68" : "128,140,158") : fog ? "170,178,188" : MI_TINT[night ? "night" : dusk ? "dusk" : "day"];
  const div = (css, k) => `<div data-k="${k}" style="position:absolute;${css}"></div>`;
  const seaTop = h - MI_SEA, sea = fog ? "rgba(188,196,204,.75)" : night ? "#1c3358" : dusk ? "#35538c" : "#2f7fb0";
  const fade = "-webkit-mask-image:linear-gradient(to right,transparent,#000 26px,#000 calc(100% - 26px),transparent);mask-image:linear-gradient(to right,transparent,#000 26px,#000 calc(100% - 26px),transparent)";
  let html = div(`left:0;width:${w}px;top:${seaTop - 72}px;height:72px;background:linear-gradient(to top,rgba(${tint},.92),rgba(${tint},.7) 55%,rgba(${tint},0));${fade}`, "sky");
  // the light going, step by step (d.dim: 0 before, 1 gone; the scene runs it)
  const dim = (css, c) => (d.dim == null ? "" : div(`${css};background:${c};opacity:${d.dim};${fade}`, "dim"));
  if (dusk && !grey && !fog) html += div(`left:0;width:${w}px;top:${seaTop - 16}px;height:16px;background:linear-gradient(to top,rgba(240,150,90,.75),rgba(240,150,90,0));${fade}`, "glow");
  html += dim(`left:0;width:${w}px;top:${seaTop - 72}px;height:72px`, "linear-gradient(to top,rgba(36,24,78,.62),rgba(36,24,78,.45) 55%,rgba(36,24,78,0))");
  // a few small steady stars before the day, apart from one another
  if (d.few) for (const [u, v] of [[0.3, 66], [0.47, 38], [0.6, 58], [0.74, 30], [0.86, 52]]) html += `<div data-k="few" style="position:absolute;left:${Math.round(w * u)}px;top:${seaTop - v}px;width:3px;height:3px;background:#fffbe2;box-shadow:0 0 0 1px rgba(20,28,70,.55)"></div>`;
  // the cluster, over the sea's line, to one side
  if (d.stars != null) {
    const x = d.sx, y = seaTop - 6 - d.stars * 12 - 8;
    html += `<div data-k="skywrap" style="position:absolute;left:${x - 24}px;top:0;width:48px;height:${seaTop}px;overflow:hidden">`;
    if (d.patch) html += `<div data-k="patch" style="position:absolute;left:4px;top:${y - 8}px;width:40px;height:28px;border-radius:50%;background:radial-gradient(closest-side,rgba(250,246,214,.95),rgba(250,246,214,.5) 55%,rgba(250,246,214,0));opacity:${d.stars || d.up ? 1 : 0}"></div>`;
    else html += `<div data-k="cluster" style="position:absolute;left:0;top:${y - 8}px;width:48px;height:30px;opacity:${d.stars || d.up ? 1 : 0};background:radial-gradient(closest-side,rgba(24,30,78,.9),rgba(24,30,78,.55) 60%,rgba(24,30,78,0))">${frameHtml(S.cluster, 0, 24 - S.cluster.w / 2, 4)}</div>`;
    // the first star, where it stays among the seven
    if (!d.patch && !d.stars) html += `<div data-k="first" data-first="1" style="position:absolute;left:0;top:${y - 8}px;width:48px;height:30px;opacity:${d.up ? 1 : 0}">${frameHtml(S.one, 0, 24 - S.one.w / 2, 4, { style: "filter:drop-shadow(0 0 2px rgba(16,22,60,.95))" })}</div>`;
    html += "</div>";
  }
  html += div(`left:0;width:${w}px;top:${seaTop}px;height:18px;background:${sea};${fade}`, "sea");
  if (!fog) html += div(`left:0;width:${w}px;top:${seaTop}px;height:2px;background:${night ? "#5b7cb0" : "#e8f4ff"};${fade}`, "line");
  const sand = snow ? "#eef3f8" : night ? "#8f8468" : dusk ? "#d9b98c" : "#ecd9a6";
  html += div(`left:0;width:${w}px;top:${h - 19}px;height:19px;background:${sand};border-radius:10px 10px 0 0;${fade}`, "sand");
  if (snow) for (let x = 14; x < w - 14; x += 23) html += div(`left:${x}px;top:${h - 16 + (x % 5) * 2}px;width:6px;height:3px;background:#cfdcea`, "drift");
  html += dim(`left:0;width:${w}px;top:${seaTop}px;height:18px`, "rgba(30,24,70,.4)") + dim(`left:0;width:${w}px;top:${h - 19}px;height:19px;border-radius:10px 10px 0 0`, "rgba(72,36,82,.36)");
  // the palm
  const wind = windOf(ctx) >= 2, k = Math.min(1, (d.room - 4) / S.palm.h); // (its crown may reach over the card above, never past the room)
  html += `<div data-k="palm" style="position:absolute;left:-4px;top:${h - 4 - S.palm.h}px;width:${S.palm.w}px;height:${S.palm.h}px;transform:scale(${k});transform-origin:0 100%">${frameHtml(S.palm, (wind ? 1 : 0) + (snow ? 2 : 0), 0, 0)}</div>`;
  if (d.mat) html += frameHtml(S.mat, 0, d.mat - S.mat.w / 2, h - S.mat.h + 1, { attrs: 'data-k="mat"' });
  if (d.roof) html += `<div data-k="roof" style="position:absolute;left:${d.roof[0]}px;top:${h - 100}px;width:${d.roof[1]}px;height:100px">${imgHtml(S.roof, 0, 0, { style: `width:${d.roof[1]}px;height:100px` })}</div>`;
  box.el.innerHTML = html;
}
function miScenery(run, card, data) {
  const w = card.width - 8, h = Math.max(MI_SKY, Math.min(140, card.room || 130));
  let d = propLive(run.mtBeach);
  if (d && (d.data.w !== w || d.data.el !== card.el)) { DECOR.remove(d, true); d = null; }
  const full = { up: false, ...data, w, el: card.el, room: card.room || 130 };
  if (!d) {
    d = run.mtBeach = run.decorate({
      id: "matarii", zone: "top-left", w, h, inset: 4, sink: 2, slide: false, data: full, pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, draw: miDraw,
    });
  } else { Object.assign(d.data, full); DECOR.redraw(d); }
  return d;
}

// ---- people and things
const miAll = (X, list) => $(Promise.all(list).then((r) => r.every(Boolean)));
function miPerson(X, name, role = name) {
  const { C, S, run, ctx } = X, sheet = miSheet(ctx, name);
  const a = C.actor(S[sheet], role, {
    speed: X.speed, cycle: 640,
    dress: (el) => {
      LOOKS.dress(run, el, X.look, { umbrella: null });
      if (ctx.band === "freezing") miBreathe(run, el, name);
    },
  });
  a.el.style.opacity = "0";
  a.el.dataset.sheet = sheet;
  a.who = name;
  a.look = MI_PEOPLE[name].who;
  a.frame = "stand";
  a.held = new Map();
  a.kid = !!MI_PEOPLE[name].who.kid;
  if (windOf(ctx) >= 2) { a.el.sq.style.transformOrigin = "50% 100%"; a.el.sq.style.transform = "rotate(7deg)"; }
  return a;
}
function miBreathe(run, el, name) {
  let next = 0;
  follow(run, el, (pos) => {
    const now = performance.now();
    if (now < next || !shown(el)) return;
    next = now + 1500 + Math.random() * 500;
    rise(run, run.stage, miSprites().breath, pos.x + pos.d * 9, pos.top + (MI_PEOPLE[name].who.kid ? 38 : 26), { up: 5, dx: pos.d * 5, ms: 1100, clear: true, cls: "mi-breath" });
  }, 200);
}
const miThing = (X, sprite, name) => { const a = X.C.actor(X.S[sprite], name, { speed: X.speed }); a.el.style.opacity = "0"; return a; };
const miShow = (X, a, ms = 500) => { const p = X.C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms); p.then((ok) => { if (ok) a.el.style.opacity = "1"; }, () => {}); return p; };
const miHide = (X, list, ms = 600) => miAll(X, list.map((a) => X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms).then((ok) => { if (ok) a.el.style.opacity = "0"; return ok; })));
// a pose; what is pinned on the figure goes with its hand or its head
function miPose(X, a, f, d = a.d) {
  X.C.pose(a, MI_F[f], d);
  a.frame = f;
  if (a.held) a.held.forEach(miSeat.bind(null, a));
}
function miSeat(a, h) {
  const [gx, gy] = h.at(a.frame);
  h.box.style.left = `${Math.round((gx + 1) * 2 - h.sp.w / 2)}px`;
  h.box.style.top = `${Math.round((gy + 1) * 2 - h.sp.h / 2)}px`;
}
// in the front hand, (dx, dy) cells from its middle
const miHand = (a, dx = 0, dy = 0) => Object.assign((f) => { const [, , x, y] = miArms(a.look, f); return [x + 1 + dx, y + 1 + dy]; }, { inHand: true });
// a thing in a hand, behind an ear or on a head
function miHold(X, a, sprite, look, at = miHand(a)) {
  const sp = X.S[sprite], h = { sp, at, box: wearFrame(a.el, sp, 0, 0, look, 0) };
  a.held.set(look, h);
  miSeat(a, h);
}
// handed over: it is in the other hand at once, so nothing fades
function miGive(X, from, look, to, sprite, at, as = look) {
  const h = from.held.get(look);
  if (h) { h.box.sfOut = true; h.box.remove(); from.held.delete(look); }
  miHold(X, to, sprite, as, at);
}
// where a hand is on the screen
const miHandAt = (a, f = a.frame) => { const [, , x, y] = miArms(a.look, f); return miCell(a, x + 1, y + 1); };
const miPut = (X, a, x, f = "stand", d = 1, y = X.y) => { X.C.place(a, x, y, d); miPose(X, a, f, d); a.el.style.opacity = "1"; };
// a thing of `sprite` set with its middle at (x, y)
function miAt(X, t, x, y) { X.C.place(t, x, y + t.sp.h / 2, 1); t.el.style.opacity = "1"; return t; }
function miFly(X, t, x, y, ms = 700, lift = 0) {
  const from = X.C.at(t, t.x, t.y), y1 = y + t.sp.h / 2, mid = X.C.at(t, (t.x + x) / 2, (t.y + y1) / 2 - lift);
  t.x = x; t.y = y1;
  return $(X.C.move(t.el, [from, mid, X.C.at(t, x, y1)], ms, "ease-in-out"));
}
// walk to x (on the line y) and stand there
async function miWalk(X, a, x, then = "stand", cycle = "w", d, y = a.y) {
  const way = Math.sign(x - a.x) || a.d, from = X.C.at(a, a.x, a.y), ms = Math.max(200, (Math.hypot(x - a.x, y - a.y) / a.speed) * 1000);
  // (with something in the hand the arm stays out, so that it stays in it)
  if (cycle === "w" && a.held && [...a.held.values()].some((h) => h.at.inHand)) cycle = "c";
  if (a.held) { a.frame = `${cycle}0`; a.held.forEach(miSeat.bind(null, a)); }
  X.C.cycle(a, MI_F[`${cycle}0`], 4, cycle === "d" ? 1600 : 640, way);
  a.x = x; a.y = y;
  await $(X.C.move(a.el, [from, X.C.at(a, x, y)], ms));
  X.C.place(a, x, y, d || way);
  miPose(X, a, then, d || way);
  return true;
}
// in from the stage's left end, faded in standing there, then walking
function miEnter(X, a, x, delay, then = "stand", cycle = "w", d) {
  X.C.place(a, X.in, X.y, 1); miPose(X, a, "stand", 1);
  return X.C.wait(delay).then(async (ok) => {
    if (!ok) return false;
    await $(miShow(X, a, 500));
    return miWalk(X, a, x, then, cycle, d);
  }, () => false).catch((e) => { if (e !== STOP) throw e; return false; });
}
// a picture that rides on a figure, at a spot of its sheet (grid cells)
const miPin = (X, a, sprite, gx, gy, look) => wearFrame(a.el, X.S[sprite], (gx + 1) * 2 - X.S[sprite].w / 2, (gy + 1) * 2 - X.S[sprite].h / 2, look, 0);
const miUnpin = (a, look) => { const w = a.el.querySelector(`[data-look="${look}"]`); if (w) w.remove(); a.held.delete(look); };
// the screen point of a cell of a figure's grid
const miCell = (a, gx, gy) => ({ x: a.x + a.d * ((gx + 1) * 2 - (MI_W + 2)), y: a.y - (MI_H - gy) * 2 });
function miNight(X) { const d = X.scenery; return d && !d.dead; }
const miStars = (X) => { const b = X.scenery && firstBox(X.scenery); return b ? b.el : null; };
// the cluster comes up out of the sea's line
async function miRise(X) {
  const el = miStars(X);
  if (!el) return;
  const c = el.querySelector('[data-k="cluster"], [data-k="patch"]'), one = el.querySelector("[data-first]");
  if (!c) return;
  c.style.opacity = "0";
  X.scenery.data.up = true;
  if (one) {
    one.style.opacity = "1";
    X.run.fx(one, [{ transform: "translateY(16px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 1600, fill: "backwards", easing: "ease-out" });
    await $(X.C.wait(1900));
  }
  // the others come out round it, and it stays
  c.style.opacity = "1";
  X.run.fx(c, [{ opacity: 0 }, { opacity: 1 }], { duration: 1600, fill: "backwards" });
  await $(X.C.wait(1700));
}
// and climbs on, a hand's breadth (once: later it stands there)
async function miClimb(X) {
  const el = miStars(X), list = el && ['[data-k="cluster"], [data-k="patch"]', "[data-first]"].map((q) => el.querySelector(q)).filter(Boolean);
  if (!list || !list.length) return;
  list.forEach((c) => X.run.fx(c, [{ transform: "translateY(0)" }, { transform: "translateY(-12px)" }], { duration: 3200, fill: "forwards" }));
  await $(X.C.wait(3300));
  X.scenery.data.stars = 1;
}
// the light goes over the sea and the sand
function miDusk(X, ms) {
  const d = X.scenery;
  if (!d || d.data.dim !== 0) return;
  const el = firstBox(d).el;
  el.querySelectorAll('[data-k="dim"]').forEach((c) => { c.style.opacity = "1"; X.run.fx(c, [{ opacity: 0 }, { opacity: 1 }], { duration: ms, fill: "backwards" }); });
  d.data.dim = 1;
}
// the water's edge over their feet, on a hot day: a wave's tongue from x0 to
// x1, its ends soft, its edge uneven
function miWash(X, x0, x1) {
  if (!miHot(X.ctx) || !X.card) return;
  const t = miThing(X, "wash", "wash"), w = Math.round(x1 - x0), n = Math.round(w / 6);
  const edge = Array.from({ length: n + 1 }, (_, i) => {
    const end = Math.min(1, Math.min(i, n - i) / 5);
    return `${Math.round((i * w) / n)},${(10 - end * (7 + 1.8 * Math.sin(i * 1.3) + Math.sin(i * 0.47))).toFixed(1)}`;
  }).join(" L");
  t.el.querySelector("img").style.visibility = "hidden";
  t.el.fl.insertAdjacentHTML("beforeend", `<svg data-k="water" width="${w}" height="11" style="position:absolute;left:0;top:${t.sp.h - 8}px;overflow:visible;-webkit-mask-image:linear-gradient(to right,transparent,#000 18%,#000 82%,transparent);mask-image:linear-gradient(to right,transparent,#000 18%,#000 82%,transparent)"><path d="M0,10 L${edge} L${w},10 Q${w / 2},13 0,10 Z" fill="rgba(74,160,200,.72)"/><path d="M${edge}" fill="none" stroke="#fff" stroke-width="1.5"/></svg>`);
  X.C.place(t, x0 + t.sp.w / 2, X.y + 1, 1);
  miShow(X, t, 700);
}

// ---- the scenes
async function miShore(X) {
  const { C, y } = X, crab = miThing(X, "crab", "crab"), x = X.card ? X.left + 62 : innerWidth / 2 - 30;
  await $(C.wait(1200));
  // out of the sand
  C.place(crab, x, y + 2, 1); C.pose(crab, 0, 1);
  crab.el.style.opacity = "1";
  const up = (a, b) => $(C.move(crab.el, [{ ...C.at(crab, x, a[0]), clipPath: `inset(0 0 ${a[1]}px 0)` }, { ...C.at(crab, x, b[0]), clipPath: `inset(0 0 ${b[1]}px 0)` }], 1300));
  await up([y + 2 + 8, 8], [y - 1, 0]);
  crab.y = y - 1;
  C.place(crab, x, y - 1, 1);
  await $(C.wait(600));
  // sideways to the water's edge
  C.cycle(crab, 0, 2, 360, 1);
  const x1 = x + 46, y1 = y - 15, from = C.at(crab, x, y - 1);
  crab.x = x1; crab.y = y1;
  await $(C.move(crab.el, [from, C.at(crab, x1, y1)], 2600, "linear"));
  C.pose(crab, 0, 1);
  const wave = miThing(X, "wave", "wave");
  miAt(X, wave, x1 + 6, y1 - 12); wave.el.style.opacity = "0";
  await $(C.wait(500));
  miShow(X, wave, 900);
  await miFly(X, wave, x1 + 4, y1 + 1, 1400);
  await $(C.wait(700));
  await miHide(X, [wave], 900);
  C.cycle(crab, 0, 2, 360, 1);
  const back = C.at(crab, x1, y1);
  crab.x = x; crab.y = y - 1;
  await $(C.move(crab.el, [back, C.at(crab, x, y - 1)], 2600, "linear"));
  C.pose(crab, 0, 1);
  await $(C.wait(400));
  await up([y - 1, 0], [y + 2 + 8, 8]);
  crab.el.style.opacity = "0";
  await $(C.wait(800));
}

// five blossoms in the girl's hand, then one by one out of it
const MI_POSY = [[0, -1], [-2, 0], [2, -1], [0, -3], [-2, -2]];
async function miGames(X) {
  const { C, ctx, run, y } = X, L = X.left, storm = miStorm(ctx), windy = windOf(ctx) >= 2 && !storm, wet = miWet(ctx);
  const gran = miPerson(X, "granny"), girl = miPerson(X, "girl"), boy = miPerson(X, "boy");
  const gx = L + 62, girlX = gx + 32, boyX = L + 146 + (windy ? 58 : 0), stilts = !storm;
  miPut(X, gran, gx, "sitA", 1); miPut(X, girl, girlX, "stand", -1);
  miPut(X, boy, stilts ? boyX - 26 : boyX, "stand", stilts ? 1 : -1);
  // the stilts stand in the sand from the start
  const poles = stilts ? miThing(X, "stilts", "stilts") : null;
  if (poles) { C.place(poles, boyX, y, 1); miShow(X, poles, 700); }
  miHold(X, gran, "ring0", "ring", () => [18, 24]);
  let woven = 0;
  const grow = () => { woven += 1; miGive(X, gran, "ring", gran, ["ring1", "ring2", "crown"][Math.min(2, woven - 1)], () => [18, 24], "ring"); };
  const posy = windy ? 0 : storm ? 4 : 5;
  for (let i = posy - 1; i >= 0; i--) miHold(X, girl, "flower", `p${i}`, miHand(girl, ...MI_POSY[i]));
  [gran, girl, boy].forEach((a) => { a.el.style.opacity = "0"; miShow(X, a, 700); });
  miWash(X, gx + 16, boyX + 20);
  await $(C.wait(900));
  const weave = async (n) => { for (let i = 0; i < n; i++) { miPose(X, gran, i % 2 ? "sitB" : "sitA"); await $(C.wait(450)); } };
  // beat 1: she weaves, the girl hands her one blossom after another (or flies the kite)
  let left = posy;
  if (windy) {
    await miFlyKite(X, girl, async (n) => { for (let i = 0; i < n; i += 4) { await weave(Math.min(4, n - i)); grow(); } });
    // gran picks two blossoms out of her ring for the girl
    miPose(X, girl, "give", -1);
    for (const i of [0, 1]) {
      miPose(X, gran, "sit");
      miHold(X, gran, "flower", "f");
      await $(C.wait(350));
      miPose(X, gran, "sitTake");
      await $(C.wait(350));
      miGive(X, gran, "f", girl, "flower", miHand(girl, ...MI_POSY[i]), `p${i}`);
      await $(C.wait(300));
    }
    miPose(X, gran, "sitA");
    miPose(X, girl, "stand", -1);
    left = 2;
  } else {
    while (left > 2 - (storm ? 1 : 0)) {
      left -= 1;
      miPose(X, girl, "give", -1);
      miPose(X, gran, "sitTake");
      await $(C.wait(550));
      miGive(X, girl, `p${left}`, gran, "flower", miHand(gran), "f");
      await $(C.wait(450));
      miPose(X, girl, "stand", -1);
      miPose(X, gran, "sit"); // into the ring
      await $(C.wait(300));
      miUnpin(gran, "f");
      grow();
      await weave(2);
    }
  }
  // beat 2: the boy takes his stilts, puts a foot on each, rises, walks four steps past them and calls
  if (stilts) {
    await miWalk(X, boy, boyX, "grip", "w", 1);
    poles.el.style.opacity = "0";
    await $(C.wait(700));
    miPose(X, boy, "step");
    await $(C.wait(800));
    for (let i = 0; i < 4; i++) { miPose(X, boy, i % 2 ? "st2" : "st1"); await $(C.wait(300)); }
    for (let i = 0; i < 4; i++) {
      miPose(X, boy, i % 2 ? "st2" : "st1");
      const from = C.at(boy, boy.x, X.y);
      boy.x += 14;
      await $(C.move(boy.el, [from, C.at(boy, boy.x - 7, X.y - 5), C.at(boy, boy.x, X.y)], 520));
    }
    miPose(X, boy, "call", -1);
    rise(run, run.stage, X.S.call, boy.x - 22, X.y - 34, { up: 10, dx: -8, ms: 1500, clear: true, cls: "mi-call" });
    await $(C.wait(1700));
    miPose(X, boy, "st", -1);
  } else await $(C.wait(1500));
  // beat 3: the girl comes close and kneels; the crown goes from the gran's hand to her head
  await miWalk(X, girl, gx + 20, "kneel", "w", -1);
  miPose(X, gran, "sit");
  miGive(X, gran, "ring", gran, "crown", miHand(gran), "crown");
  await $(C.wait(400));
  girl.el.after(gran.el);
  miPose(X, gran, "sitUp");
  await $(C.wait(400));
  miPose(X, gran, "sitCrown");
  await $(C.wait(700));
  const head = (a, dy = 0, dx = 11.5) => (f) => [dx, miGeo(a.look, f).t + dy];
  miGive(X, gran, "crown", girl, "crown", head(girl));
  await $(C.wait(400));
  miPose(X, gran, "sit");
  gran.el.after(girl.el);
  await $(C.wait(900));
  miPose(X, girl, "up", -1);
  await $(C.wait(900));
  // she sets one blossom behind the grandmother's ear
  await miWalk(X, girl, gx + 14, "tuck", "w", -1);
  miPose(X, gran, "sit");
  await $(C.wait(700));
  miGive(X, girl, "p1", gran, "flower", head(gran, 4.5, 10), "ear");
  await $(C.wait(600));
  miPose(X, girl, "stand", -1);
  await $(C.wait(300));
  await miWalk(X, girl, gx + 36, "stand", "w", 1);
  if (stilts) {
    // beat 4: the boy comes on his stilts and bends his head for one too
    const near = gx + 58, from = C.at(boy, boy.x, X.y);
    miPose(X, boy, "st1", -1);
    boy.x = near;
    await $(C.move(boy.el, [from, C.at(boy, near, X.y)], 1500));
    miPose(X, boy, "bow", -1);
    boy.el.after(girl.el); // (her hand is seen in front of him)
    miPose(X, girl, "reach", 1);
    await $(C.wait(800));
    miGive(X, girl, "p0", boy, "flower", head(boy, 4.5, 14), "ear");
    await $(C.wait(700));
    miPose(X, girl, "stand", 1);
    miPose(X, boy, "st", -1);
  }
  // in the rain: a palm held out to it, a mouth open to the drops
  if (wet) { miPose(X, gran, "sitPalm"); miPose(X, girl, "open"); }
  await $(C.wait(2400));
  const mat = X.scenery && firstBox(X.scenery).el.querySelector('[data-k="mat"]');
  if (mat) { X.scenery.data.mat = 0; run.fx(mat, [{ opacity: 1 }, { opacity: 0 }], { duration: 800, fill: "forwards" }); }
  await miHide(X, [gran, girl, boy], 800);
}
// the kite, up on the side the wind blows to; wound in by its string before the beat ends
async function miFlyKite(X, girl, weave) {
  const { C, run } = X;
  miPose(X, girl, "high", 1);
  const hand = miHandAt(girl), t = miThing(X, "kite", "kite");
  // (the string leaves the kite at cell 16, 10: 34, 22 px of its picture)
  const at = (kx, ky) => C.at(t, kx - 34 + t.w / 2, ky - 22 + t.h - 2), far = at(hand.x + 30, hand.y - 46), home = at(hand.x, hand.y);
  const dx = -30, dy = 46, len = Math.hypot(dx, dy), turn = `rotate(${((Math.atan2(dy, dx) * 180) / Math.PI).toFixed(1)}deg)`;
  t.el.fl.insertAdjacentHTML("beforeend", `<div data-k="string" style="position:absolute;left:34px;top:22px;width:${Math.round(len)}px;height:1.5px;background:#6f6a66;transform-origin:0 50%;transform:${turn}"></div>`);
  const string = t.el.fl.lastElementChild;
  t.el.style.transform = far.transform;
  miShow(X, t, 600);
  await weave(8);
  run.fx(string, [{ transform: `${turn} scaleX(1)` }, { transform: `${turn} scaleX(0)` }], { duration: 2400, fill: "forwards" });
  const wind = C.move(t.el, [far, home], 2400);
  await weave(5);
  await $(wind);
  await $(C.wait(500));
  await miHide(X, [t], 500);
}

// The float comes in from one side, halts once for the blossom, and goes on out
// at the other: two at the pole, the cart, the dancers in two pairs; the boy
// watches, is given a blossom and dances along behind them.
async function miFloat(X) {
  const { C, y } = X, one = X.kind !== "full", w = X.w, L = X.left, back = X.card ? y - 14 : y;
  const wide = X.card ? w : innerWidth, from = X.card ? L : 0;
  const cart = miThing(X, "cart", "float");
  const pull = [miPerson(X, "father", "puller"), miPerson(X, "dancer4", "puller")];
  const dancers = (one ? ["dancer1"] : ["dancer1", "dancer2", "dancer3", "dancer4"]).map((n) => miPerson(X, n, "dancer"));
  const boy = miPerson(X, "boy");
  // [figure, how far behind the first puller, half its width]
  const members = [
    { a: pull[0], off: 0, half: 26 }, { a: pull[1], off: 28, half: 26 }, { a: cart, off: 68, half: 80, cart: true },
    ...dancers.map((a, i) => ({ a, off: [166, 194, 236, 264][i], half: 26, dance: true })),
  ];
  const last = members[members.length - 1].off, boyX = L + Math.round(w * 0.45);
  // all start off the card on its left, and go on until they are off the screen
  const D0 = from - 30, Dp = boyX + 120, Dend = innerWidth + last + 90;
  const speed = Math.min(55, Math.max(32, (Dend - D0) / 22));
  miPut(X, boy, boyX, "stand", -1);
  boy.el.style.opacity = "0";
  miShow(X, boy);
  const roll = () => { C.cycle(cart, 0, 2, 500, 1); members.forEach((m) => { if (m.dance) miDance(X, m.a); else if (!m.cart) C.cycle(m.a, MI_F.p0, 4, 640, 1); }); };
  members.forEach((m) => {
    C.place(m.a, D0 - m.off, back, 1);
    if (m.cart) C.pose(cart, 0, 1); else miPose(X, m.a, m.dance ? "d1" : "p1", 1);
  });
  roll();
  // one stretch of the way, all at one speed; a member shows once it is near the card
  const go = (list, A, B) => miAll(X, list.map((m) => {
    const x0 = A - m.off, x1 = B - m.off, ms = ((B - A) / speed) * 1000;
    const when = (x) => Math.max(0, ((x - x0) / speed) * 1000), near = from - m.half - 20;
    if (!m.in && x1 >= near) { m.in = true; C.wait(when(near)).then((ok) => ok && miShow(X, m.a, 300), () => false).catch(() => {}); }
    const a = C.at(m.a, x0, back);
    m.a.x = x1;
    return C.move(m.a.el, [a, C.at(m.a, x1, back)], ms);
  }));
  await go(members, D0, Dp);
  // the float halts; a dancer takes a blossom off it and brings it to the boy
  C.pose(cart, 0, 1);
  pull.forEach((a) => miPose(X, a, "p1", 1));
  const d1 = dancers[0], place = d1.x;
  d1.speed = 50;
  await miWalk(X, d1, boyX - 36, "give", "d", 1, back);
  await $(C.wait(300));
  miHold(X, d1, "flower", "f");
  await $(C.wait(700));
  await miWalk(X, d1, boyX - 34, "give", "c", 1, y);
  miPose(X, boy, "give", -1);
  await $(C.wait(700));
  miGive(X, d1, "f", boy, "flower", miHand(boy));
  await $(C.wait(500));
  // he turns the way he will dance, and his hand takes it behind his ear,
  // on the side of his face where it stays
  miPose(X, boy, "give", 1);
  await $(C.wait(500));
  miPose(X, boy, "ear", 1);
  await $(C.wait(1100));
  miGive(X, boy, "f", boy, "flower", (f) => [9.5, miGeo(boy.look, f).t + 3.5], "ear");
  miPose(X, d1, "stand", 1);
  miPose(X, boy, "stand", 1);
  await miWalk(X, d1, place, "d1", "d", 1, back);
  // on they go; once the last dancer is past, the boy falls in behind
  roll();
  const bm = { a: boy, off: last + 30, half: 26, in: true };
  const Dj = Math.max(Dp, boyX + bm.off);
  await go(members, Dp, Dj);
  const step = C.at(boy, boy.x, y);
  boy.y = back;
  miDance(X, boy);
  await miAll(X, [C.move(boy.el, [step, C.at(boy, boy.x, back)], 500), go(members, Dj, Dj + speed * 0.5)]);
  C.place(boy, boyX, back, 1);
  await go([...members, bm], Dj + speed * 0.5, Dend);
  await $(C.wait(400));
}
const miDance = (X, a) => X.C.cycle(a, MI_F.d0, 4, 1600, 1);

// the family comes down to the sand, looks out, sees the cluster rise, points
async function miRiseScene(X) {
  const { C, ctx, L, run } = X, full = X.kind === "full", wet = miWet(ctx), seen = X.P.stars > 0;
  const boy = miPerson(X, "boy"), father = full ? miPerson(X, "father") : null, girl = miPerson(X, "girl"), gran = miPerson(X, "granny");
  // (the hand that says "wait" reaches the girl's head: 22 px from her)
  const at = full ? { boy: L + 56, father: L + 104, girl: L + 126, granny: L + 166 } : { boy: L + 50, girl: L + 112, granny: L + 134 };
  const list = [gran, girl, father, boy].filter(Boolean);
  girl.el.after((father || gran).el); // (the hand lies over the girl's head)
  miWash(X, L + 24, L + (full ? 196 : 164));
  miDusk(X, 7000);
  await miAll(X, list.map((a, i) => miEnter(X, a, at[a.who], i * 1100, "back", "w", 1)));
  await $(C.wait(900));
  // the girl shades her eyes; nothing yet; a hand on her head: wait
  miPose(X, girl, "shade", 1);
  await $(C.wait(1100));
  if (!seen) {
    if (father) miPose(X, father, "pat", 1);
    else miPose(X, gran, "pat", -1);
    await $(C.wait(2600));
    await miRise(X);
    miPose(X, father || gran, "back", 1);
  } else await $(C.wait(1500));
  miPose(X, girl, "back", 1);
  miPose(X, gran, "point", 1);
  if (wet) {
    await $(C.wait(1600));
    miPose(X, gran, "palm", 1);
    miPose(X, girl, "open", 1);
    await $(C.wait(2600));
  } else await $(C.wait(2200));
  if (ctx.family === "snow") {
    miPose(X, girl, "catch", 1);
    const flake = miThing(X, "flake", "flake"), h = miCell(girl, 20, MI_H - 9);
    miAt(X, flake, h.x + 2, h.y - 34);
    await miFly(X, flake, h.x, h.y, 1600);
    await $(C.wait(1200));
    await miHide(X, [flake], 400);
    miPose(X, girl, "back", 1);
  }
  // the father takes the boy at the waist in both hands and lifts him on his shoulders
  if (father) {
    miPose(X, gran, wet ? "palm" : "point", 1);
    await miWalk(X, boy, father.x + MI_LIFT[0][0], "back", "w", 1);
    await miLift(X, father, boy, [0, 1, 2, 3, 4, 5, 6]);
    miPose(X, father, "lift", 1);
    boy.el.parentNode.insertBefore(boy.el, father.el.nextSibling);
  }
  if (!seen) await miClimb(X);
  await $(C.wait(Math.max(1500, Math.min(5000, run.left() - 6000))));
  if (father) {
    await miLift(X, father, boy, [6, 5, 4, 3, 2, 1, 0]);
    miPose(X, father, "back", 1);
    await miWalk(X, boy, at.boy, "back", "w", 1);
    await $(C.wait(500));
  }
  await miHide(X, list, 900);
}

// each step: his pose and the boy's place change together, so that the hands
// (in front of the boy) are on him all the way; the boy is at his left
async function miLift(X, father, boy, steps) {
  const { C, y } = X;
  father.el.parentNode.insertBefore(boy.el, father.el);
  for (const i of steps) {
    const [dx, up] = MI_LIFT[i];
    miPose(X, father, `h${i}`, -1);
    miPose(X, boy, i < 3 ? "back" : "ride", 1);
    C.place(boy, father.x + dx, y - up, 1);
    await $(C.wait(i === 0 ? 450 : 220));
  }
}

// each steps up with a bunch, lays it at the fire's edge and goes to the other side
async function miFlowers(X) {
  const { C, ctx, L, y, run } = X, full = X.kind === "full", wet = miWet(ctx);
  const names = full ? ["granny", "girl", "father", "boy"] : ["granny", "girl", "boy"];
  const fireX = L + (full ? 146 : 112), queue = [34, 66, 98].map((d) => fireX - d).concat(fireX - 128);
  const list = names.map((n) => miPerson(X, n));
  const fire = miThing(X, "fire", "fire");
  miAt(X, fire, fireX, y - X.S.fire.h / 2 + 1);
  C.cycle(fire, 0, 2, 700, 1);
  run.glow(fire.el, 56, X.S.fire.w / 2, X.S.fire.h / 2);
  miShow(X, fire, 600);
  miWash(X, L + 4, fireX - 10);
  miWash(X, fireX + 14, fireX + (full ? 126 : 104));
  if (wet) miSteam(X, fireX);
  const bunches = [];
  list.forEach((a, i) => {
    miPut(X, a, queue[i], "carry", 1);
    miPin(X, a, "bunch", 19, a.kid ? MI_H - 9 : MI_H - 12, "bunch");
    a.el.style.opacity = "0";
    miShow(X, a, 700);
  });
  await $(C.wait(1100));
  const right = full ? [fireX + 108, fireX + 82, fireX + 56, fireX + 30] : [fireX + 86, fireX + 58, fireX + 30];
  for (let i = 0; i < list.length; i++) {
    const a = list[i], stand = fireX - 32;
    a.speed = 44;
    await miWalk(X, a, stand, "carry", "c", 1);
    miUnpin(a, "bunch");
    miPin(X, a, "bunch", 19, a.kid ? MI_H - 9 : MI_H - 12, "bunch");
    if (a.who === "girl") {
      miUnpin(a, "bunch");
      miPose(X, a, "sniff", 1);
      miPin(X, a, "bunch", 18, MI_H - 9, "bunch");
      await $(C.wait(700));
      miPose(X, a, "wish", 1);
      await $(C.wait(2600));
    }
    miPose(X, a, "lay", 1);
    miUnpin(a, "bunch");
    const b = miThing(X, "bunch", "laid"), hand = miCell(a, 22, MI_H - 4);
    miAt(X, b, hand.x, hand.y);
    bunches.push(b);
    await miFly(X, b, fireX - 17 + (i % 2) * 6 + i * 2, y - 6, 500);
    await $(C.wait(500));
    miPose(X, a, "stand", 1);
    await $(C.wait(700));
    // on past the fire, behind it, to stand beside the others
    fire.el.parentNode.appendChild(fire.el);
    bunches.forEach((u) => u.el.parentNode.appendChild(u.el));
    await miWalk(X, a, right[i], "back", "w", 1, y);
    if (wet && a.who === "granny") miPose(X, a, "palm", 1);
    await miAll(X, list.slice(i + 1).map((b2, j) => miWalk(X, b2, queue[j], "carry", "c", 1)));
  }
  await $(C.wait(Math.max(2500, Math.min(5000, run.left() - 1500))));
  await miHide(X, [...list, ...bunches, fire], 900);
}
function miSteam(X, x) {
  const tick = (i) => {
    if (X.run.dead || X.C.halted || X.C.done || X.run.mtSteam !== tick) return;
    rise(X.run, X.run.stage, X.S.steam, x + ((i % 3) - 1) * 6, X.y - 14, { up: 24, dx: 6, ms: 2200, op: 0.8, clear: true, cls: "mi-steam" });
    X.run.later(800, () => tick(i + 1));
  };
  X.run.mtSteam = tick;
  tick(0);
}
const MI_SCENES = { shore: miShore, games: miGames, float: miFloat, rise: miRiseScene, flowers: miFlowers };

// ---- no card wide enough: along the bottom of the screen
async function miAlong(X) {
  const { C, ctx, y, run } = X, c = cell(ctx), mid = Math.round(innerWidth / 2), speed = Math.max(40, (innerWidth + 40) / 12);
  if (X.P.scene === "shore") return miShore(X);
  if (c === 3) {
    const two = ["dancer1", "dancer2"].map((n) => miPerson(X, n, "dancer"));
    await miAll(X, two.map((a, i) => C.wait(i * 1000).then(async (ok) => {
      if (!ok) return false;
      a.speed = speed;
      C.place(a, 20, y, 1); miPose(X, a, "stand", 1);
      await $(miShow(X, a));
      await miWalk(X, a, innerWidth - 24, "stand", "d", 1);
      await miHide(X, [a]);
      return true;
    }).catch((e) => { if (e !== STOP) throw e; return false; })));
    return;
  }
  const gran = miPerson(X, "granny"), girl = miPerson(X, "girl");
  X.in = 22;
  gran.speed = girl.speed = 60;
  await miAll(X, [miEnter(X, gran, mid + 16, 0, "back", "w", 1), miEnter(X, girl, mid - 22, 1200, "back", "w", 1)]);
  await $(C.wait(700));
  const patch = X.P.patch, sprite = X.S.cluster;
  const stars = miThing(X, "cluster", "stars"), sx = mid + 66, sy = y - 76;
  if (patch) {
    stars.el.querySelector("img").style.visibility = "hidden";
    stars.el.insertAdjacentHTML("beforeend", `<div data-k="patch" style="position:absolute;left:-8px;top:-4px;width:${sprite.w + 16}px;height:${sprite.h + 8}px;border-radius:50%;background:radial-gradient(closest-side,rgba(250,246,214,.95),rgba(250,246,214,0))"></div>`);
  } else stars.el.insertAdjacentHTML("afterbegin", `<div style="position:absolute;left:-10px;top:-8px;width:${sprite.w + 20}px;height:${sprite.h + 16}px;border-radius:50%;background:radial-gradient(closest-side,rgba(22,34,84,.95),rgba(22,34,84,.6) 65%,rgba(22,34,84,0))"></div>`);
  miAt(X, stars, sx, sy + 8); stars.el.style.opacity = "0";
  miShow(X, stars, 1200);
  await miFly(X, stars, sx, sy, 1800);
  miPose(X, gran, "point", 1);
  await $(C.wait(Math.max(5000, Math.min(12000, run.left() - 2500))));
  await miHide(X, [gran, girl, stars], 800);
}

async function matarii(run, ctx) {
  const D = diaryOf(run, "mtDate");
  const P = miPlan(ctx, D.st);
  if (!P.scene || !(await run.settle(800))) return;
  const S = miSprites(), c = cell(ctx);
  const card = miStage(run, D), kind = card ? miCast(card.width) : "none";
  const stage = kind === "none" ? null : card;
  const y = stage ? stage.top - (stage.cap ? 2 : 0) : innerHeight - 2;
  const left = stage ? stage.left : 0, w = stage ? stage.width : innerWidth;
  const X = { run, ctx, D, P, S, card: stage, kind, y, left, w, L: left, in: left + 22, look: LOOKS.of(ctx), speed: 40 };
  if (Array.isArray(MI_TABLE[c])) diaryMark(D, `n${c}`, (D.st[`n${c}`] || 0) + 1);
  run.mtSteam = null;
  if (stage) {
    const full = kind === "full", stars = P.stars;
    // where the cluster stands: to the right of every head
    const sx = Math.min(w - 40, full ? 226 : 176);
    const roof = miStorm(ctx) && P.scene !== "shore" ? [0, Math.min(w - 44, full ? 268 : 190)] : null;
    X.scenery = miScenery(run, stage, { stars: P.scene === "shore" ? null : stars, sx: roof ? Math.min(w - 26, roof[0] + roof[1] + 4) : sx, patch: P.patch, mat: P.scene === "games" ? 58 : 0, roof,
      few: P.scene === "shore" && !P.patch, dim: P.scene === "rise" && ctx.phase === "dusk" ? (D.st.found ? 1 : 0) : null });
    if (P.scene === "rise") diaryMark(D, "found");
  }
  const L = stage ? { c: stage, x0: stage.left + 2, x1: stage.left + stage.width - 2, y } : null;
  return castPass(run, { legs: L ? [L] : null, speed: X.speed, cycle: 640 }, async (C) => {
    X.C = C;
    if (!(await C.wait(300))) return false;
    await (stage ? MI_SCENES[P.scene](X) : miAlong(X));
    return true;
  });
}

defineSeason({
  id: "matarii-i-nia-fr",
  name: "Matari'i i ni'a",
  aka: ["Te Tau 'Auhune", "la fête de l'Abondance"],
  since: "0.3.4",
  version: 2,
  cultures: ["france"],
  region: "Polynésie française",
  date: DATE.fixed(11, 20),
  parts: { lead: { days: 0 }, day: { phases: ["afternoon", "dusk", "night"] }, after: { days: 0 } },
  play: matarii,
  art: MI_ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "dusk" },
    decor: { name: "the beach", id: "matarii", min: 1 },
  },
  internals: { MI_ART, MI_LIFT, MI_TABLE, MI_F, MI_PEOPLE, armsOf: miArms, geoOf: miGeo, planOf: miPlan, sceneOf: miSceneOf, sheetOf: miSheet, castOf: miCast },
});
} // end of the show's own code
}

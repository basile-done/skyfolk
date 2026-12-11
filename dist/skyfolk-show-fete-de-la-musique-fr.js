// Skyfolk 0.3.0, show file "fete-de-la-musique-fr": built from src/seasons/fete-de-la-musique-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "fete-de-la-musique-fr";
export const helpers = ["route","spots","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, GLOW_PULSE, KEEP, LOOKS, PAL, WIND_SWAY, breath, cardSpots, castPass, defineSeason, evening, fadeIn, firstBox, fr, frameEl, frameHtml, glowHtml, grid, groupPass, hl, lazyArt, legDir, legOnCard, line, nod, onLeg, out, pickCard, puff, px, rise, route, routeVia, setDecor, setFrame, shadesOn, snowTop, stretchLeg, sway, sweat, upperCards, walkOff, windOf } = K;
{ // the show's own code
// fete-de-la-musique-fr: Fête de la musique (France, 21 June, one day): the street closes at dawn, musicians carry their instruments in and tune, the afternoon ends with the first tune; from dusk a band on a lit stage, a violinist at a café, strollers dancing; in rain the band squeezes under the café's awning and the drops on the drum play along
//
// A scene per phase (the scenes below); in rain, storm and exceptional weather
// the band plays under the café's awning. No drink, no text.

// ---- art
const FM_PAL = { ...PAL, G: "#9aa0a8", O: "#f08c3c", E: "#2e6b4a", L: "#fff2b0" };
// A person facing right on a 20-row grid: the head (5 wide) from column ox, rows
// 0–5 (o.hy dropped, o.hx forward), the torso rows 6–12, the legs by pose to row 19.
function person(g, c, pose, ox, o = {}) {
  const hy = o.hy || 0, hx = (o.hx || 0) + ox, P = (x, y, ch) => px(g, x, y, ch), H = (a, b, y, ch) => hl(g, a, b, y, ch);
  const low = c.p, leg = c.shorts ? (y) => (y >= 16 ? "s" : low) : c.skirt ? (y) => (y >= 17 ? "s" : low) : () => low;
  if (pose === "sit") {
    H(ox, ox + 6, 13, low); H(ox, ox + 6, 14, low);
    for (let y = 15; y <= 18; y++) H(ox + 5, ox + 6, y, c.shorts || c.skirt ? "s" : low);
    H(ox + 5, ox + 7, 19, "k");
  } else if (c.skirt && pose !== "jump" && pose !== "slip") {
    for (let y = 13; y <= 16; y++) H(ox - (y > 14 ? 1 : 0), ox + 4 + (y > 14 ? 1 : 0), y, low);
    const L = pose === "w0" || pose === "w2" ? [[ox, ox + 1], [ox + 3, ox + 4]] : [[ox + 1, ox + 3]];
    for (const [a, b] of L) { H(a, b, 17, "s"); H(a, b, 18, "s"); H(a, b + (b > ox + 2 ? 1 : 0), 19, "k"); }
  } else {
    H(ox, ox + 4, 13, low); H(ox, ox + 4, 14, leg(14));
    const spread = { stand: [0, 0, 0, 0], w0: [0, 1, 1, 2], w2: [0, 1, 1, 2], w1: null, w3: null, jump: "j", slip: [1, 1, 2, 3] }[pose];
    if (spread === null) { for (let y = 15; y <= 18; y++) H(ox + 1, ox + 3, y, leg(y)); H(ox + 1, ox + 4, 19, "k"); }
    else if (spread === "j") { H(ox - 1, ox + 1, 15, leg(15)); H(ox + 3, ox + 5, 15, leg(15)); H(ox - 1, ox, 16, leg(16)); H(ox + 4, ox + 5, 16, leg(16)); H(ox - 2, ox - 1, 17, "k"); H(ox + 4, ox + 6, 17, "k"); }
    else {
      spread.forEach((s, i) => { const y = 15 + i; H(ox - s, ox + 1 - s, y, leg(y)); H(ox + 3 + s, ox + 4 + s, y, leg(y)); });
      const s = spread[3]; H(ox - s - 1, ox + 1 - s, 19, "k"); H(ox + 3 + s, ox + 5 + s, 19, "k");
    }
  }
  for (let y = 6; y <= 12; y++) H(ox, ox + 4, y, c.t);
  if (c.shade) { for (let y = 7; y <= 12; y++) P(ox, y, c.shade); }
  if (c.collar) { P(ox + 2, 6, c.collar); P(ox + 3, 6, c.collar); }
  H(hx + 1, hx + 3, hy, c.h); H(hx, hx + 4, hy + 1, c.h);
  for (let y = hy + 2; y <= hy + 4; y++) { P(hx, y, c.h); H(hx + 1, hx + 4, y, "s"); }
  P(hx + 3, hy + 3, "k");
  if (hy < 1) { P(ox + 2, 5, "s"); P(ox + 3, 5, "s"); }
  if (c.cap) { H(hx, hx + 3, hy, c.cap); H(hx, hx + 4, hy + 1, c.cap); if (c.peak) H(hx + 5, hx + 6, hy + 1, c.cap); }
  if (c.beard) { H(hx + 2, hx + 4, hy + 4, c.beard); P(hx + 4, hy + 3, c.beard); P(hx + 3, hy + 5, c.beard); }
  if (c.bun) { P(hx - 1, hy + 1, c.h); P(hx - 1, hy + 2, c.h); }
  if (c.tail) { P(hx - 1, hy + 2, c.tail); P(hx - 1, hy + 3, c.tail); P(hx - 2, hy + 4, c.tail); }
  const arm = (pts) => pts.forEach(([x, y, ch]) => P(x, y, ch || c.t));
  if (o.arms) arm(o.arms);
  else if (pose === "w0") arm([[ox + 5, 8], [ox + 5, 9], [ox + 6, 10, "s"]]);
  else if (pose === "w2") arm([[ox - 1, 8], [ox - 1, 9], [ox - 2, 10, "s"]]);
  else if (pose === "jump") arm([[ox + 5, 6], [ox + 6, 5], [ox + 6, 4, "s"], [ox - 1, 6], [ox - 2, 5], [ox - 2, 4, "s"]]);
  else if (pose === "slip") arm([[ox + 5, 7], [ox + 6, 7], [ox + 7, 6, "s"], [ox - 1, 7], [ox - 2, 7], [ox - 3, 6, "s"]]);
  else arm([[ox + 3, 9], [ox + 3, 10], [ox + 3, 11, "s"]]);
  return g;
}
const LEGS = ["w0", "w1", "w2", "w3", "jump", "slip"];
const fig = (w, h, f) => { const g = grid(w, h); f(g); return out(g); };

// The guitarist: 0–3 walk with the gig bag, 4 jump, 5 slip, 6 tuning, 7 strum
// up, 8 strum down, 9 blowing into his hands, 10 a nod.
const GUITAR = [".bbb.bb.....y.", "bllllllb....aa", "blllklllaaaaaa", "bllllllb....y.", ".bbb.bb......."];
const GT = { h: "a", t: "y", p: "u" };
function guitarist(i) {
  return fig(14, 20, (g) => {
    if (i < 6) {
      for (let y = 2; y <= 14; y++) { px(g, 1, y, "k"); if (y >= 7) { px(g, 0, y, "k"); px(g, 2, y, "k"); px(g, 3, y, "k"); } }
      for (let y = 8; y <= 13; y++) px(g, 1, y, "a");
      person(g, GT, LEGS[i], 4);
      [[4, 7], [5, 8], [6, 9], [7, 10]].forEach(([x, y]) => px(g, x, y, "k"));
      return;
    }
    const gy = i === 9 ? 9 : 8, hand = { 6: [3, 10], 7: [4, 7], 8: [5, 13], 9: null, 10: [3, 10] }[i];
    person(g, GT, "stand", 4, { hx: i === 6 ? 1 : 0, hy: i === 10 ? 1 : 0, arms: i === 9 ? [[9, 6], [10, 5], [10, 4, "s"], [9, 4, "s"]] : [] });
    stampInto(g, GUITAR, 0, gy);
    if (hand) { px(g, hand[0], hand[1], "s"); px(g, hand[0], hand[1] - 1, "y"); }
    if (i === 6) { px(g, 12, gy, "s"); px(g, 11, gy - 1, "y"); } else if (i !== 9) { px(g, 10, gy + 1, "s"); px(g, 9, gy, "y"); }
  });
}
function stampInto(g, rows, dx, dy) { rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x + dx, y + dy, ch); })); }

// The accordionist: 0–3 walk, 4 jump, 5 slip (the accordion closed on her
// chest), 6 bellows closed, 7 open, 8 seated on her case, 9 a stretch.
const ACC = (open) => Array.from({ length: 6 }, (_, y) => "rr" + (open ? "drdr" : "dr") + "d" + (y % 2 ? "k" : "n"));
const AC = { h: "G", t: "e", p: "k", skirt: true, bun: true };
function accordionist(i) {
  return fig(14, 20, (g) => {
    const pose = i < 6 ? LEGS[i] : i >= 8 ? "sit" : "stand", open = i === 7;
    const arms = i === 9 ? [[3, 5], [2, 4], [2, 3, "s"], [9, 5], [10, 4], [11, 3, "s"]] : pose === "jump" || pose === "slip" ? undefined : [[5, 9, "s"], [12, 9, "s"]];
    person(g, AC, pose, 4, { arms });
    stampInto(g, ACC(open), open ? 4 : 6, 7);
    if (open && i === 7) { px(g, 3, 9, "s"); }
  });
}
// The drummer: 0–3 walk, 4 jump, 5 slip, 6 left stick down, 7 right stick
// down, 8 both sticks up (the count-in), 9 sticks crossed overhead.
const DRUM = ["nnnnnn", "OOOOOO", "EyEEyE", "OOOOOO"];
const DR = { h: "a", t: "n", p: "k", shorts: true, cap: "r", peak: true, shade: "w" };
function drummer(i) {
  return fig(12, 20, (g) => {
    const sticks = { 6: "6,9,s 7,10,l 10,8,s 10,7,l 10,6,l", 7: "6,9,s 6,8,l 6,7,l 10,9,s 10,10,l", 8: "6,8,s 6,7,l 6,6,l 10,8,s 10,7,l 10,6,l", 9: "8,5,s 9,4,l 10,3,l 10,5,s 9,3,l 8,2,l" }[i];
    person(g, DR, i < 6 ? LEGS[i] : "stand", 3, { arms: sticks && [] });
    [[4, 7], [5, 8], [5, 9], [6, 10]].forEach(([x, y]) => px(g, x, y, "k"));
    stampInto(g, DRUM, 6, 11);
    if (sticks) sticks.split(" ").forEach((p) => { const [x, y, ch] = p.split(","); px(g, +x, +y, ch); });
  });
}
// The violinist (only in a decoration): 0 standing, the violin under his arm,
// 1 bow left, 2 bow right, 3 the bow lifted with a small bow of the head.
const VN = { h: "G", t: "b", p: "k", cap: "a", beard: "G", collar: "n" };
function violinist(i) {
  return fig(12, 20, (g) => {
    if (i === 0) {
      person(g, VN, "stand", 3, { arms: [[7, 9, "s"]] });
      stampInto(g, ["bb", "ll", "lk", "ll", "bb"], 6, 8);
      for (let y = 9; y <= 17; y++) px(g, 2, y, "a");
      px(g, 2, 9, "s");
      return;
    }
    person(g, VN, "stand", 3, { hy: i === 3 ? 1 : 0, arms: [[11, 6, "s"]] });
    stampInto(g, ["bllb", "lllkaa", "bllb"], 6, 5);
    const bow = i === 1 ? [1, 12] : i === 2 ? [3, 10] : [1, 7];
    for (let k = 0; k < 9; k++) px(g, bow[0] + k, i === 3 ? bow[1] - Math.floor(k / 3) : bow[1] - k, "a");
    px(g, bow[0], bow[1], "s");
  });
}
// A stroller: 0–3 walk, 4 jump, 5 slip, 6 hands apart, 7 a clap, 8 sway
// left, 9 sway right. Role letters H hair, Q ponytail, T top, P trousers.
function stroller(i) {
  return fig(12, 20, (g) => {
    const c = { h: "H", t: "T", p: "P", tail: "Q" };
    const arms = { 6: [[8, 8], [9, 8, "s"], [11, 8, "s"]], 7: [[8, 8], [9, 8], [10, 8, "s"], [10, 7, "s"]], 8: [[2, 6], [1, 5], [1, 4, "s"], [8, 6], [9, 5], [9, 4, "s"]], 9: [[2, 6], [2, 5], [2, 4, "s"], [8, 6], [9, 5], [10, 4, "s"]] }[i];
    person(g, c, i < 6 ? LEGS[i] : "stand", 3, { arms, hx: i === 8 ? -1 : i === 9 ? 1 : 0 });
  });
}
// The kid, 10 × 14: 0–3 skip, 4 jump, 5 slip, 6 left arm up, 7 right arm up, 8 both up (a hop).
function kid(i) {
  return fig(10, 14, (g) => {
    const P = (x, y, ch) => px(g, x, y, ch), H = (a, b, y, ch) => hl(g, a, b, y, ch), lift = i === 1 || i === 3 || i === 8 ? 1 : 0;
    const t = (y) => y - lift;
    H(4, 6, t(0), "a"); H(3, 7, t(1), "a"); P(3, t(2), "a"); P(3, t(3), "a"); H(4, 6, t(2), "s"); H(4, 7, t(3), "s"); P(6, t(3), "k"); H(4, 6, t(4), "s"); P(7, t(1), "a");
    for (let y = 5; y <= 8; y++) H(3, 6, t(y), "e");
    H(3, 6, t(9), "r"); H(3, 6, t(10), "r");
    const legs = i === 0 || i === 2 ? [[2, 3], [6, 7]] : i === 5 ? [[1, 2], [7, 8]] : [[3, 4], [5, 6]];
    if (i === 4) { H(2, 4, t(11), "s"); H(6, 8, t(11), "s"); H(1, 3, t(12), "k"); H(7, 8, t(12), "k"); }
    else for (const [a, b] of legs) { H(a, b, t(11), "s"); H(a, b, t(12), "s"); H(a, b, t(13), "k"); }
    const arms = { 4: [[2, 4], [1, 3, "s"], [7, 4], [8, 3, "s"]], 5: [[2, 5], [1, 5, "s"], [7, 5], [8, 5, "s"]], 6: [[2, 5], [2, 4], [2, 3, "s"], [7, 7, "s"]], 7: [[7, 5], [7, 4], [7, 3, "s"], [2, 7, "s"]], 8: [[2, 5], [1, 4], [1, 3, "s"], [7, 5], [8, 4], [8, 3, "s"]] }[i] || [[7, 6], [7, 7, "s"]];
    arms.forEach(([x, y, ch]) => P(x, t(y), ch || "e"));
  });
}
const GUITARIST = Array.from({ length: 11 }, (_, i) => guitarist(i));
const ACCORDIONIST = Array.from({ length: 10 }, (_, i) => accordionist(i));
const DRUMMER = Array.from({ length: 10 }, (_, i) => drummer(i));
const VIOLINIST = Array.from({ length: 4 }, (_, i) => violinist(i));
const STROLLER = Array.from({ length: 10 }, (_, i) => stroller(i));
const STROLLER_B = STROLLER.map((f) => f.map((r) => r.replace(/Q/g, ".")));
const KID = Array.from({ length: 9 }, (_, i) => kid(i));
const STROLL_A = { ...FM_PAL, H: PAL.b, Q: PAL.b, T: FM_PAL.O, P: PAL.u };
const STROLL_B = { ...FM_PAL, H: PAL.k, Q: PAL.k, T: PAL.v, P: PAL.l };
// The eyes in a frame: a dark pixel right of the face's skin → [y, x0, x1].
const eyes = (f) => { for (let y = 2; y <= 5; y++) for (let x = 1; x < f[y].length; x++) if (f[y][x] === "k" && f[y][x - 1] === "s") return [y, x - 1, x + 1]; return null; };

// The stage, 52 × 30: 0 bare (the mic), 1 two music stands, 2 under a tarp,
// 3 the tarp rigged as a roof between the poles. Bulbs: x of each, its row.
const BULBS = [8, 15, 22, 29, 36, 43].map((x) => [x, 2 + Math.round(3 * Math.sin((Math.PI * (x - 2)) / 47))]);
function stage(f) {
  return fig(52, 30, (g) => {
    const H = (a, b, y, ch) => hl(g, a, b, y, ch);
    for (let y = 0; y <= 25; y++) { px(g, 2, y, "a"); px(g, 49, y, "a"); }
    for (let x = 3; x <= 48; x++) px(g, x, 1 + Math.round(3 * Math.sin((Math.PI * (x - 2)) / 47)), "k");
    for (const [x, y] of BULBS) { H(x, x + 1, y + 1, "w"); H(x, x + 1, y + 2, "w"); }
    H(1, 50, 25, "l"); H(1, 50, 26, "l");
    for (const x of [9, 17, 25, 33, 41]) { px(g, x, 25, "b"); px(g, x + 4, 26, "b"); }
    H(1, 50, 27, "a"); H(1, 50, 28, "a");
    H(3, 5, 29, "k"); H(46, 48, 29, "k");
    if (f !== 2) {
      for (let y = 15; y <= 24; y++) px(g, 26, y, "k");
      H(25, 27, 24, "k"); H(26, 27, 13, "G"); H(26, 27, 14, "G");
    }
    if (f === 1 || f === 3) for (const x of [12, 40]) {
      for (let y = 19; y <= 24; y++) px(g, x, y, "k");
      H(x - 1, x + 2, 16, "n"); H(x - 2, x + 2, 17, "G"); H(x - 2, x + 1, 18, "n"); px(g, x + 2, 18, "G");
      H(x - 1, x + 1, 24, "k");
    }
    if (f === 2) for (let x = 3; x <= 48; x++) {
      const top = 17 + Math.round(3 * Math.cos(x / 3.2)) - (Math.abs(x - 26) < 3 ? 5 : 0);
      for (let y = top; y <= 26; y++) px(g, x, y, x % 6 === 0 && y > top ? "v" : "u");
    }
    if (f === 3) for (let x = 3; x <= 48; x++) {
      const top = 1 + Math.round(2 * Math.sin((Math.PI * (x - 2)) / 47));
      for (let y = top; y <= top + 3; y++) px(g, x, y, x % 5 === 0 ? "v" : "u");
      if (x % 4 < 2) px(g, x, top + 4, "u");
    }
  });
}
// Snow on everything that faces up: the outline pixel above each top edge (on the outlined grid).
const snowAll = (frames) => frames.map((f) => fig(f[0].length + 2, f.length + 2, (g) => {
  f.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== "." && (y === 0 || f[y - 1][x] === ".")) px(g, x + 1, y, "n"); }));
}));
const STAGE = [0, 1, 2, 3].map(stage);
const BULBS_LIT = [fig(54, 32, (g) => { for (const [x, y] of BULBS) { hl(g, x + 1, x + 2, y + 2, "y"); hl(g, x + 1, x + 2, y + 3, "y"); px(g, x + 1, y + 2, "L"); } })];

// The café, 64 × 30: the poles, the table and the chair; 3 a water carafe on
// the table (the heat). Its canopy, 64 × 10, a sheet of its own (it alone
// moves in the wind): 0 rolled up with a short valance, 1 out, 2 out with
// snow. The figures are drawn into the box.
const stripe = (x) => (Math.floor(x / 3) % 2 ? "n" : "r");
const CANOPY = [0, 1, 2].map((f) => fig(64, 10, (g) => {
  if (!f) for (let x = 1; x <= 62; x++) { px(g, x, 1, "r"); px(g, x, 2, stripe(x)); px(g, x, 3, "r"); if (x % 3 !== 2) px(g, x, 4, stripe(x)); }
  else {
    for (let y = 0; y <= 6; y++) { const a = Math.max(0, 3 - y); for (let x = a; x <= 63 - a; x++) px(g, x, y + 1, stripe(x)); }
    for (let x = 0; x <= 63; x++) if (x % 3 !== 2) px(g, x, 8, stripe(x));
  }
  if (f === 2) { hl(g, 3, 60, 0, "n"); for (let x = 1; x <= 62; x++) if (x % 5 < 3) px(g, x, 1, "n"); }
}));
function cafe(f) {
  return fig(64, 30, (g) => {
    const H = (a, b, y, ch) => hl(g, a, b, y, ch);
    for (let y = 2; y <= 29; y++) { px(g, 1, y, "k"); px(g, 62, y, "k"); }
    H(50, 56, 21, "E"); for (let y = 22; y <= 28; y++) px(g, 53, y, "E"); H(51, 55, 29, "E");
    if (f === 3) { for (let y = 16; y <= 20; y++) hl(g, 54, 55, y, "g"); px(g, 53, 17, "g"); }
    else { H(51, 52, 19, "n"); H(51, 52, 20, "n"); px(g, 53, 19, "n"); px(g, 55, 19, "g"); px(g, 55, 20, "g"); px(g, 55, 18, "E"); px(g, 55, 17, "r"); }
    H(57, 60, 23, "l"); for (let y = 24; y <= 29; y++) { px(g, 57, y, "l"); px(g, 60, y, "l"); }
    for (let y = 16; y <= 23; y++) px(g, 61, y, "b");
  });
}
const CAFE = [0, 3].map(cafe);
// A crowd barrier, 16 × 10 (row 0 for the snow): 0 plain, 1 snow on the top rail.
const BARRIER = [0, 1].map((f) => fig(16, 10, (g) => {
  hl(g, 0, 15, 1, "G"); hl(g, 0, 15, 6, "G");
  for (const x of [0, 4, 8, 11, 15]) for (let y = 1; y <= 7; y++) px(g, x, y, "G");
  [[1, 8], [14, 8], [0, 9], [2, 9], [13, 9], [15, 9]].forEach(([x, y]) => px(g, x, y, "k"));
  if (f) hl(g, 0, 15, 0, "n");
}));
// The street lamp, 7 × 24: 0 unlit, 1 lit.
const LAMP = [0, 1].map((f) => fig(7, 24, (g) => {
  px(g, 3, 0, "k"); hl(g, 1, 5, 1, "k"); hl(g, 1, 5, 5, "k");
  for (let y = 2; y <= 4; y++) { px(g, 1, y, "k"); hl(g, 2, 4, y, f ? "L" : "w"); px(g, 5, y, "k"); }
  for (let y = 6; y <= 22; y++) px(g, 3, y, "E");
  hl(g, 2, 4, 23, "k");
}));
const CASE = [["....kk....", "lkaaaaaakl", "aaaaaaaaaa", "aaaalaaaaa", "aaaaaaaaaa", "laaaaaaaal"]];
const STAND = [["nnnn..", "nGGn..", "nnnn..", ...Array(9).fill("..kk..")]];
// Notes, 6 × 8: 0 an eighth, 1 two beamed eighths, 2 a quarter, 3 crooked (tuning).
const NOTE = [
  ["..XX..", "..X.X.", "..X..X", "..X...", "..X...", "XXX...", "XXX...", ".X...."],
  [".XXXXX", ".XXXXX", ".X...X", ".X...X", ".X...X", "XX..XX", "XX..XX", "......"],
  ["...X..", "...X..", "...X..", "...X..", "...X..", ".XXX..", "XXXX..", ".XX..."],
  ["....X.", "...X..", "...X..", "..X...", "..X...", ".XXX..", "XXX...", ".X...."],
];
const DRIP = [[".v.", "vnv", "vvv", "vvv", ".v."]];
const SHEET = [["nnnnn", "nGGGn", "nnnnn", "nGGnn", "nnnnn", "nnnnn"]];

const CHARS = { guitarist: GUITARIST, accordionist: ACCORDIONIST, drummer: DRUMMER, violinist: VIOLINIST, stroller: STROLLER, strollerB: STROLLER_B, kid: KID };
const ART = {
  ...Object.fromEntries(Object.entries(CHARS).flatMap(([k, F]) => [
    [k, { frames: F, pal: k === "stroller" ? STROLL_A : k === "strollerB" ? STROLL_B : FM_PAL }],
    [`${k}Snow`, { frames: snowTop(F, { rel: true }), ring: false }],
    [`${k}Shades`, { frames: shadesOn(F, eyes), ring: false }],
  ])),
  stage: { frames: STAGE, pal: FM_PAL },
  stageSnow: { frames: snowAll(STAGE), ring: false },
  bulbs: { frames: BULBS_LIT, ring: false, pal: FM_PAL },
  cafe: { frames: CAFE, pal: FM_PAL },
  canopy: { frames: CANOPY, pal: FM_PAL },
  barrier: { frames: BARRIER, pal: FM_PAL },
  lamp: { frames: LAMP, pal: FM_PAL },
  caseProp: { frames: CASE },
  standProp: { frames: STAND, pal: FM_PAL },
  noteY: { frames: NOTE, pal: { X: PAL.y } },
  noteW: { frames: NOTE, pal: { X: PAL.n } },
  noteG: { frames: NOTE, pal: { X: FM_PAL.G } },
  drip: { frames: DRIP },
  sheet: { frames: SHEET, pal: FM_PAL },
};
const sprites = lazyArt(ART);


// ---- the story's choices (pure; unit-tested)
const SCENES = { dawn: "closing", morning: "setup", afternoon: "soundcheck", dusk: "first" };
// The small hours (rising) are the night before the fête.
const sceneOf = (ctx) => (ctx.phase === "night" ? (ctx.rising === true ? "eve" : "concert") : SCENES[ctx.phase] || "soundcheck");
const BAND = ["guitarist", "accordionist", "drummer"];
// One sequence's plan. o.cafe: a café card was found; o.width: the screen's.
function plan(ctx, rnd = Math.random, o = {}) {
  if (typeof rnd !== "function") rnd = Math.random;
  if (!o || typeof o !== "object") o = {};
  const scene = sceneOf(ctx), fam = ctx.family, band = ctx.band, cafe = o.cafe !== false, width = o.width > 0 ? o.width : 1280;
  const shelter = fam === "rain" || fam === "storm" || fam === "exceptional", rough = fam === "storm" || fam === "exceptional";
  const snow = fam === "snow", fog = fam === "fog", hot = band === "hot", freezing = band === "freezing";
  const playing = scene === "soundcheck" || scene === "first" || scene === "concert", stage = playing || scene === "setup";
  const rolled = scene === "eve" || scene === "closing" || (scene === "setup" && fam !== "cloudy" && !hot);
  const r = [rnd(), rnd(), rnd(), rnd(), rnd(), rnd()];
  const wind = windOf(ctx), windy = wind > 1;
  return {
    scene, shelter, rough, drips: fam === "rain" || fam === "storm",
    stage, stageFrame: !stage ? null : shelter ? (cafe ? 2 : 3) : scene === "setup" ? 0 : 1,
    stageSnow: stage && snow, cafeFrame: shelter ? 1 : snow ? 2 : rolled ? 0 : hot ? 3 : 1,
    barriers: scene !== "eve",
    bulbs: stage && (scene === "first" || scene === "concert" || fog), fadeIn: scene === "first" && !fog,
    lamp: scene === "eve" || scene === "first" || scene === "concert" || fog,
    bandAt: playing ? (shelter && cafe ? "cafe" : "stage") : null, violinist: playing,
    beat: hot ? 650 : 520, rate: rough ? 0.5 : 1, up: fog ? 40 : 30,
    strollers: playing ? (scene === "concert" && width >= 1100 ? 3 : 2) : 0,
    kid: scene === "concert" || (scene === "first" && r[0] < 0.5),
    lead: r[1] < 0.5 ? "stroller" : "strollerB", solo: r[2] < 0.5 ? "guitarist" : "accordionist",
    passer: scene === "eve" && r[3] < 1 / 3, waiting: scene === "closing" && r[3] < 0.5,
    stops: !rough, lastShelters: rough && r[4] < 0.5, violinFirst: r[5] < 0.5,
    windy, wind, sheet: windy && playing && !shelter,
    snowy: snow, shades: hot, sweat: hot, breath: freezing, slip: freezing && !snow,
    blow: freezing ? 2 : band === "cold" ? 1 : 0, kidEvery: band === "warm", glance: fam === "cloudy" && scene === "soundcheck",
    fog, cafeFirst: r[3] < 0.5,
  };
}
// ---- figures drawn into the stage and the café (px in the box)
const FIG_ON = { stage: { guitarist: 6, accordionist: 38, drummer: 72, y: 10 }, cafe: { guitarist: 2, accordionist: 26, violinist: 50, drummer: 72, y: 20 } };
const INSTR = { guitarist: [11, 22], accordionist: [20, 20], drummer: [19, 24], violinist: [16, 14] };
const REST = { guitarist: 6, accordionist: 6, drummer: 6, violinist: 0 };
const PLAY = { guitarist: 7, accordionist: 6, drummer: 6, violinist: 1 };
const MOUTH = [4, 10];
function figsHtml(S, D) {
  return Object.entries(D.figs).map(([k, F]) => `<div data-fig="${k}" style="position:absolute;left:${F.x}px;top:${F.y}px;width:${S[k].w}px;height:${S[k].h}px${F.flip ? ";transform:scaleX(-1)" : ""}">`
    + frameHtml(S[k], F.f) + (D.look.snow ? frameHtml(S[`${k}Snow`], F.f) : "") + (D.look.shades ? frameHtml(S[`${k}Shades`], F.f) : "") + "</div>").join("");
}
// A figure's frame or cycle ([from, n, ms a frame]), kept in the data for redraws.
function figAnim(run, el, F, w) {
  (el.lp || []).forEach((a) => a.cancel());
  el.lp = [];
  for (const img of el.querySelectorAll("img")) {
    img.style.transform = `translateX(${-F.f * w}px)`;
    if (F.cyc) el.lp.push(run.loop(img, w, F.cyc[1] * F.cyc[2], F.cyc[1], F.cyc[0]));
  }
}
const startFigs = (run, box) => box.el.querySelectorAll("[data-fig]").forEach((el) => figAnim(run, el, box.data.figs[el.dataset.fig], sprites()[el.dataset.fig].w));
function figSet(run, d, k, f, cyc = null) {
  const F = d && !d.dead && d.data.figs[k];
  if (!F) return;
  Object.assign(F, { f, cyc });
  for (const b of d.boxes.values()) { const el = b.el.querySelector(`[data-fig="${k}"]`); if (el) figAnim(run, el, F, sprites()[k].w); }
}
// Where a figure's instrument is (viewport px), and where to put its notes.
function decoSrc(d, k) {
  const box = d && !d.dead ? firstBox(d) : null, F = box && d.data.figs[k];
  if (!F) return null;
  const S = sprites(), [ix, iy] = INSTR[k], x = box.x + F.x + (F.flip ? S[k].w - ix : ix), y = box.y + F.y + iy;
  return { k, parent: d.g, x, y, vy: y, px: x, py: y, pp: d.g, roof: d.data.roof };
}
// An actor's: on its own element only along the bottom edge (fixed to the
// screen); on a card on the stage, where the core holds it under the line.
function actSrc(run, a, k, fixed) {
  const [ix, iy] = INSTR[k] || [16, 16], x = a.d < 0 ? a.w - ix : ix, top = a.y - a.h + 2, px = a.x - a.w / 2 + x, py = top + iy;
  return fixed ? { k, parent: a.el, x, y: iy, vy: py, px, py, fixed } : { k, parent: run.stage, x: px, y: py, vy: py, px, py };
}
// A note rising from a source, under the keep-clear line. o: g (crooked), w (white), up, ms, dx.
// Under the awning always yellow (a white note is lost on its stripes).
function note(run, P, s, o = {}) {
  if (!s) return;
  const S = sprites(), sp = o.g ? S.noteG : s.roof || (!o.w && (P.alt = !P.alt)) ? S.noteY : S.noteW;
  const up = Math.min(o.up || P.up, s.vy - sp.h - KEEP.y - 2);
  if (up < 8) return;
  const dx = (o.dx != null ? o.dx : (Math.random() - 0.5) * 12) + (P.windy && s.k === "accordionist" ? 10 : 0);
  rise(run, s.parent, sp, s.x, s.y, { up, ms: o.ms || 1600, dx });
  const el = s.parent.lastElementChild;
  if (el) { el.dataset.fmNote = o.g ? "g" : sp === S.noteW ? "w" : "y"; setFrame(el, sp, o.g ? 3 : Math.floor(Math.random() * 3)); }
  if (P.snowy && s.k === "drummer") puff(run, s.px, s.py, { n: 2, colour: "#ffffff", parent: s.pp, fixed: s.fixed });
}

// ---- decorations (made once per window on cards kept by element; set per sequence)
function pickCards(run, fm) {
  const cards = DECOR.forDecor(run.owner), S = sprites(), kept = [fm.stageEl, fm.cafeEl, fm.lampEl, ...(fm.barrierEls || [])].filter(Boolean);
  if (kept.length && kept.every((el) => cards.some((c) => c.el === el))) return; // else (re)chosen: a card re-rendered or gone
  const st = pickCard(cards, S.stage.w + 20, { room: 64 }), ca = pickCard(cards, S.cafe.w + 16, { room: 64, avoid: st ? [st.el] : [] });
  fm.stageEl = st && st.el;
  fm.cafeEl = ca && ca.el;
  const all = upperCards(cards, 90), rest = all.filter((c) => c.el !== fm.stageEl && c.el !== fm.cafeEl);
  fm.lampEl = (rest[0] || all[0] || {}).el || null;
  const bp = rest.length >= 3 ? rest.slice(1) : all;
  fm.barrierEls = bp.slice(0, 2).map((c) => c.el);
  if (bp.length === 1) fm.barrierEls.push(bp[0].el);
}
const onCard = (cs, d) => (d.data.on === false ? [] : cs.filter((c) => c.el === d.data.el));
function decor(run, fm, key, data, spec) {
  const d = fm[key];
  if (d && !d.dead) { Object.assign(d.data, data); DECOR.redraw(d); return d; }
  if (data.on === false) return null;
  return (fm[key] = spec ? run.decorate({ ...spec, data }) : null);
}
// The lights come up over 3 s once, then only breathe (never a blink).
function lights(run, box, el) {
  if (!el) return;
  if (box.data.fadeIn) { box.data.fadeIn = false; run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 3000, easing: "ease-in-out", fill: "backwards" }); }
  const b = el.querySelector("[data-lit]");
  if (b) run.fx(b, [{ opacity: 0.85 }, { opacity: 1 }], { duration: 2000, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
}
// The lamp's glow (LAMP_GLOW px, round its head 9 px down the lamp) stays
// inside the lamp's box, pulse and all (GLOW_PULSE): the lamp stands
// LAMP_TOP px down its box, so the box holds all that is drawn.
const LAMP_GLOW = 44, LAMP_TOP = Math.ceil((LAMP_GLOW / 2) * GLOW_PULSE - 9);
const LIGHTS = (inner) => `<div data-lights style="position:absolute;inset:0">${inner}</div>`;
function setDecor(run, fm, P) {
  const S = sprites(), look = { snow: P.snowy, shades: P.shades && !P.snowy }, figs = {}, cfigs = {};
  const put = (o, at, k, flip) => { o[k] = { x: FIG_ON[at][k], y: FIG_ON[at].y, f: REST[k], cyc: null, flip }; };
  if (P.bandAt) BAND.forEach((k) => put(P.bandAt === "stage" ? figs : cfigs, P.bandAt, k));
  if (P.violinist) { put(cfigs, "cafe", "violinist", !P.bandAt || P.bandAt === "stage"); if (P.bandAt !== "cafe") cfigs.violinist.x = 70; }
  decor(run, fm, "stage", { el: fm.stageEl, on: P.stage, frame: P.stageFrame || 0, lit: P.bulbs, fadeIn: P.fadeIn && !(fm.stage && !fm.stage.dead && fm.stage.data.lit), snow: P.stageSnow, look, figs }, fm.stageEl && {
    id: "stage", zone: "centre-top", w: S.stage.w, h: S.stage.h, inset: 8, sink: 2, pick: onCard,
    draw(box) {
      const D = box.data;
      box.el.innerHTML = frameHtml(S.stage, D.frame) + (D.lit ? LIGHTS(BULBS.map(([x, y]) => glowHtml(22, (x + 2) * 2, (y + 3) * 2)).join("") + frameHtml(S.bulbs, 0, 0, 0, { attrs: "data-lit" })) : "")
        + (D.snow ? frameHtml(S.stageSnow, D.frame) : "") + figsHtml(S, D);
      lights(run, box, box.el.querySelector("[data-lights]"));
      startFigs(run, box);
    },
  });
  decor(run, fm, "cafe", { el: fm.cafeEl, frame: P.cafeFrame, wind: P.wind > 1 && P.cafeFrame ? P.wind : 0, roof: P.cafeFrame > 0, look, figs: cfigs }, fm.cafeEl && {
    id: "cafe", zone: "centre-top", w: S.cafe.w, h: S.cafe.h, inset: 8, sink: 2, pick: onCard,
    draw(box) {
      const D = box.data;
      box.el.innerHTML = frameHtml(S.cafe, D.frame === 3 ? 1 : 0) + frameHtml(S.canopy, D.frame % 3, 0, 0, { attrs: "data-awning", style: "transform-origin:50% 0" }) + figsHtml(S, D);
      startFigs(run, box);
      if (D.wind) { // the canopy's valance flaps (a skew from its top: it never rises)
        const w = WIND_SWAY[D.wind]; run.fx(box.el.querySelector("[data-awning]"), [{ transform: `skewX(${-w.deg}deg)` }, { transform: `skewX(${w.deg}deg)` }], { duration: w.ms * 2, direction: "alternate", iterations: Infinity, easing: "ease-in-out" }); }
    },
  });
  decor(run, fm, "lamp", { el: fm.lampEl, lit: P.lamp, fadeIn: P.lamp && !(fm.lamp && !fm.lamp.dead && fm.lamp.data.lit) }, fm.lampEl && {
    id: "lamp", zone: "centre-top", at: 0.82, w: S.lamp.w, h: S.lamp.h + LAMP_TOP, inset: 8, sink: 2, pick: onCard,
    draw(box) {
      box.el.innerHTML = (box.data.lit ? LIGHTS(glowHtml(LAMP_GLOW, 9, LAMP_TOP + 9)) : "") + frameHtml(S.lamp, box.data.lit ? 1 : 0, 0, LAMP_TOP);
      lights(run, box, box.el.querySelector("[data-lights]"));
    },
  });
  decor(run, fm, "barriers", { els: fm.barrierEls || [], on: P.barriers, frame: P.snowy ? 1 : 0 }, fm.barrierEls && fm.barrierEls.length && {
    id: "barriers", zone: "top", h: S.barrier.h, inset: 6, sink: 2,
    pick: (cs, d) => (d.data.on ? cs.filter((c) => d.data.els.includes(c.el)) : []),
    draw(box) {
      const D = box.data, n = D.els.filter((e) => e === box.card.el).length, i = D.els.indexOf(box.card.el);
      box.el.innerHTML = (i === 0 || n > 1 ? frameHtml(S.barrier, D.frame, 4, 0, { foot: true }) : "") + (i === 1 || n > 1 ? frameHtml(S.barrier, D.frame, box.w - S.barrier.w - 4, 0, { foot: true }) : "");
    },
    grow: (box) => box.el.querySelectorAll(":scope > div").forEach((el) => run.fx(el, [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 500, easing: "ease-out" })),
  });
  fm.bandD = P.bandAt === "cafe" ? fm.cafe : fm.stage;
}
const decoOf = (fm, k) => (k === "violinist" || fm.bandD === fm.cafe ? fm.cafe : fm.stage);
// Play (a cycle) or rest (a frame).
function playing(run, fm, P, k, on) {
  const d = decoOf(fm, k);
  figSet(run, d, k, on ? PLAY[k] : REST[k], on ? [PLAY[k], 2, P.beat] : null);
  if (fm.playing) fm.playing[on ? "add" : "delete"](k);
}
const pose = (run, fm, k, f) => { figSet(run, decoOf(fm, k), k, f); if (fm.playing) fm.playing.delete(k); };
// Every beat a note from the next figure that plays (every other beat in a storm).
async function music(run, fm, P, live) {
  let i = 0, t = 0;
  while (live() && (await run.sleep(P.beat))) {
    if (P.rate < 1 && t++ % 2) continue;
    const ks = [...fm.playing].filter((k) => !fm.solo || k === fm.solo);
    if (ks.length) { const k = ks[i++ % ks.length]; note(run, P, decoSrc(decoOf(fm, k), k)); }
  }
}
// Drops from the awning (one in three on the drum, which plays a note; without a café
// from the tarp's edge); breath and sweat from the figures in the boxes.
async function weatherFx(run, fm, P, live) {
  const S = sprites();
  for (let n = 1; live(); n++) {
    if (!(await run.sleep(P.drips ? 600 + Math.random() * 300 : 1400))) return;
    if (P.breath || P.sweat) for (const d of [fm.stage, fm.cafe]) for (const k of Object.keys((d && !d.dead && d.data.figs) || {})) {
      const s = decoSrc(d, k), F = d.data.figs[k], box = firstBox(d);
      if (!s) continue;
      const mx = box.x + F.x + (F.flip ? S[k].w - 20 : 20), my = box.y + F.y + 10;
      if (P.breath && Math.random() < 0.5) breath(run, mx, my, { parent: d.g });
      if (P.sweat && k === "drummer" && n % 3 === 0) sweat(run, mx - 4, my - 4, { parent: d.g });
    }
    if (!P.drips) continue;
    const roof = fm.cafeEl ? fm.cafe : P.stageFrame === 3 ? fm.stage : null, box = roof && !roof.dead ? firstBox(roof) : null;
    if (!box || !box.el.firstChild) continue;
    const drum = roof === fm.cafe && roof.data.figs.drummer, hit = drum && n % 3 === 0;
    const x = hit ? box.x + drum.x + INSTR.drummer[0] : box.x + 8 + Math.random() * (box.w - 16), y0 = box.y + (roof === fm.cafe ? 18 : 14);
    const fall = hit ? drum.y + INSTR.drummer[1] - 18 - S.drip.h : 16, el = frameEl(S.drip, 0, x - S.drip.w / 2, y0, { attrs: "data-fm-drip" });
    roof.g.appendChild(el);
    run.fx(el, [{ transform: "translateY(0)", opacity: 1 }, { transform: `translateY(${fall * 0.7}px)`, opacity: 1, offset: 0.7 }, { transform: `translateY(${fall}px)`, opacity: 0 }], { duration: 450, easing: "ease-in", fill: "forwards" })
      .finished.then(() => {
        el.remove();
        if (!hit || !live()) return;
        const s = decoSrc(roof, "drummer"); // the rain plays along
        if (s) puff(run, s.px, s.py, { n: 4, spread: 14, colour: "#9ad0ff", parent: roof.g, dy: -4 });
        note(run, P, s, { w: true });
        const e = roof.g.lastElementChild;
        if (e && e.dataset.fmNote) e.dataset.fmNote = "rain";
      }, () => el.remove());
  }
}
// In the wind a sheet blows off a music stand and drifts across the stage card.
function blowSheet(run, fm) {
  const box = firstBox(fm.stage), S = sprites();
  if (!box || !box.el.firstChild) return;
  const el = frameEl(S.sheet, 0, box.x + 22, box.y + 30, { attrs: "data-fm-sheet" }), d = Math.random() < 0.5 ? -1 : 1;
  fm.stage.g.appendChild(el);
  run.fx(el, [{ transform: "translate(0,0) rotate(0)", opacity: 1 }, { transform: `translate(${d * 40}px,18px) rotate(${d * 160}deg)`, opacity: 0 }], { duration: 1800, easing: "ease-out", fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
}

// ---- on the cards
const UMB_OF = { kid: [-2, -14] }, STROLLERS = { name: "stroller" }; // both variants are "stroller" (the self-test looks for it)
function mk(run, C, k, look) {
  const S = sprites();
  const a = C.actor(S[k], k === "strollerB" ? STROLLERS.name : k, { dress: (el) => LOOKS.dress(run, el, look, { umbrella: UMB_OF[k] || [-2, -10], strips: { snow: S[`${k}Snow`], shades: S[`${k}Shades`] }, glow: 90, mouth: k === "kid" ? [4, 8] : MOUTH }) });
  a.k = k;
  return a;
}
const opts = (P, side, legs) => { const h = P.rough ? LOOKS.HURRY : 1; return { side, legs, speed: 70 * h, cycle: 480 / h }; };
const slipOf = (P, i = 0) => P.slip && { frame: 5, min: 90, who: (m) => (m.i || 0) === i };
const carry = (run, a, k) => run.wear(a.el, sprites()[k], k === "caseProp" ? -10 : 18, k === "caseProp" ? 22 : 8, k);
// The stop on leg k just before decoration d (at < 0) or a fraction into it.
function stopX(legs, k, d, at = -1) {
  const L = legs[k], dir = legDir(L), box = d && !d.dead && L.c && d.boxes.get(L.c.el);
  const x = box ? (at < 0 ? (dir > 0 ? box.x - 8 : box.x + box.w + 8) : box.x + box.w * (dir > 0 ? at : 1 - at)) : (L.x0 + L.x1) / 2;
  stretchLeg(L, x - dir * 70, x + dir * 30);
  return onLeg(L, x);
}
async function walkTo(C, a, legs, g0, g1, x) {
  for (let g = g0; g <= g1; g++) {
    const L = legs[g];
    if (g > g0) { if (!(await C.jump(a, L.x0, L.y, 30 + Math.abs(L.x0 - a.x) * 0.15))) return false; C.land(a, L); }
    if (!(await C.walk(a, L, g === g1 ? x : L.x1))) return false;
  }
  return true;
}
const walkOff = async (C, a, legs, g) => (await walkTo(C, a, legs, g, legs.length - 1, legs[legs.length - 1].x1)) && C.exit(a, legDir(legs[legs.length - 1]));
// The accordion case set down on a card and picked up again.
function caseDown(run, fm, c, x) {
  const sp = sprites().caseProp;
  caseUp(fm);
  fm.cases = cardSpots(run, "cases", [{ el: c.el, frac: Math.min(1, Math.max(0, (x - c.left - 6 - sp.w / 2) / Math.max(1, c.width - 12 - sp.w))), frame: 0 }], { h: sp.h + 2, sprite: () => sp });
}
const caseUp = (fm) => { if (fm.cases && !fm.cases.dead) DECOR.retire(fm.cases); fm.cases = null; };
// The guitarist tunes alone: three crooked plinks, one right note, a nod, a look up.
async function tune(run, C, P, g, fixed) {
  const d = g.d;
  C.pose(g, 6, d);
  for (let i = 0; i < 3; i++) { note(run, P, actSrc(run, g, "guitarist", fixed), { g: true }); if (!(await C.wait(1500))) return false; }
  note(run, P, actSrc(run, g, "guitarist", fixed), { w: !P.shelter, up: 16, ms: 2400 });
  if (!(await C.wait(1400)) || !(await C.hold([[g, 10]], 800)) || (P.blow && !(await C.hold([[g, 9]], 800)))) return false;
  return C.hold([[g, 6, -d]], 1000);
}
// The guitarist plays at a stop when no band is drawn: a strum, a note a beat; the others sway.
async function busk(run, C, P, M, fixed) {
  const g = M[0].a;
  C.cycle(g, 7, 2, P.beat * 2, g.d);
  M.slice(1).forEach((m) => C.cycle(m.a, m.k === "kid" ? 6 : 8, 2, 840, m.a.d));
  for (let t = 0; t < 4000; t += P.beat) { note(run, P, actSrc(run, g, "guitarist", fixed)); if (!(await C.wait(P.beat))) return false; }
  M.forEach((m) => C.pose(m.a, 1));
  return true;
}
const bandDrawn = (fm, P) => !!(P.bandAt && firstBox(P.bandAt === "cafe" ? fm.cafe : fm.stage));
// Without a route: along the bottom edge, a stop mid-screen. The guitarist
// tunes in the small hours; later two strollers sway, with him unless the band plays on a card.
function edge(run, P, side, look, fm) {
  const band = P.scene !== "eve" && bandDrawn(fm, P);
  return castPass(run, opts(P, side, null), async (C) => {
    const M = (P.scene === "eve" ? ["guitarist"] : band ? ["stroller", "strollerB"] : ["guitarist", "stroller", "strollerB"]).map((k, i) => ({ k, i, a: mk(run, C, k, look) }));
    const act = () => (P.scene === "eve" ? tune(run, C, P, M[0].a, true) : band ? C.hold(M.map((m) => [m.a, [8, 9]]), 4000) : busk(run, C, P, M, true));
    return groupPass(C, null, M, { side, stops: [{ leg: 0, x: innerWidth / 2, action: act }], stand: 1 });
  });
}

// ---- the scenes
// The small hours: a guitarist walks to the lamp (the café's awning in the wet) and tunes.
async function eve(run, ctx, P, fm, side, look) {
  const T = P.shelter ? fm.cafeEl : fm.lampEl, D = P.shelter ? fm.cafe : fm.lamp;
  const legs = routeVia(run, { side, want: T ? new Set([T]) : null, max: 3 });
  if (!legs) return edge(run, P, side, look, fm);
  return castPass(run, opts(P, side, legs), async (C) => {
    const g = mk(run, C, "guitarist", look), k = Math.max(0, legOnCard(legs, T)), x = stopX(legs, k, D, P.shelter ? 0.5 : -1);
    const all = [groupPass(C, legs, [{ a: g }], { side, stops: [{ leg: k, x, action: () => tune(run, C, P, g, false) }], stand: 1, slip: slipOf(P) })];
    if (P.passer) { // a stroller walks past the other way and waves
      const b = mk(run, C, "strollerB", look), back = legs.slice().reverse().map((L) => ({ ...L, x0: L.x1, x1: L.x0 })), kb = legs.length - 1 - k;
      const xb = onLeg(back[kb], x + legDir(legs[k]) * 40);
      all.push(C.wait(3000).then((go) => go && groupPass(C, back, [{ a: b }], { side: -side, stand: 1, stops: [{ leg: kb, x: xb, action: () => C.hold([[b, 6]], 600) }] })));
    }
    return (await Promise.all(all)).every(Boolean);
  });
}
// Dawn: the accordionist sits on her case; the drummer jogs up and greets her with two beats.
async function closing(run, ctx, P, fm, side, look) {
  const T = P.shelter ? fm.cafeEl : (fm.barrierEls || [])[0];
  const legs = routeVia(run, { side, want: T ? new Set([T]) : null, max: 3 });
  if (!legs) return edge(run, P, side, look, fm);
  return castPass(run, opts(P, side, legs), async (C) => {
    const A = mk(run, C, "accordionist", look), Dr = mk(run, C, "drummer", look);
    let bag = carry(run, A, "caseProp");
    const j = legOnCard(legs, T), k = j >= 0 ? j : Math.min(1, legs.length - 1), L = legs[k], d = legDir(L);
    const x = P.shelter ? stopX(legs, k, fm.cafe, 0.35) : onLeg(L, (L.x0 + L.x1) / 2);
    stretchLeg(L, x - d * 30, x + d * 80);
    const xd = onLeg(L, x + d * 30);
    const her = async () => {
      if (!(await C.drop(A, legs[0], legs[0].x0, legDir(legs[0]))) || !(await walkTo(C, A, legs, 0, k, x))) return false;
      bag.remove();
      caseDown(run, fm, L.c, x - d * 4);
      C.pose(A, 8, d);
      if (!(await C.wait(1500)) || !(await C.hold([[A, 9]], 1200))) return false;
      C.pose(A, 8, d);
      return true;
    };
    const him = async () => {
      if (!(await C.drop(Dr, L, onLeg(L, xd + d * 70), -d))) return false;
      const ok = await C.walk(Dr, L, xd, Dr.speed * 1.6);
      C.pose(Dr, 1, -d);
      return ok;
    };
    if (!(P.waiting ? (await him()) && (await her()) : (await her()) && (await him()))) return false;
    for (const f of [6, 7]) { C.pose(Dr, f, -d); note(run, P, actSrc(run, Dr, "drummer")); if (!(await C.wait(P.beat))) return false; }
    C.pose(Dr, 1, -d);
    if (!(await C.wait(600))) return false;
    caseUp(fm);
    bag = carry(run, A, "caseProp");
    C.pose(A, 1, d);
    if (!(await C.wait(400))) return false;
    return (await Promise.all([walkOff(C, A, legs, k), C.wait(700).then((go) => go && walkOff(C, Dr, legs, k))])).every(Boolean);
  });
}
// Morning: carrying in, a music stand set, one strum, one squeeze, two beats; folded up again.
async function setup(run, ctx, P, fm, side, look) {
  const T = P.shelter ? fm.cafeEl : fm.stageEl, D = P.shelter ? fm.cafe : fm.stage;
  const legs = routeVia(run, { side, want: T ? new Set([T]) : null });
  if (!legs) return edge(run, P, side, look, fm);
  return castPass(run, opts(P, side, legs), async (C) => {
    const M = BAND.map((k, i) => ({ k, i, a: mk(run, C, k, look) })), [G, A, Dr] = M.map((m) => m.a);
    let bag = carry(run, A, "caseProp"), stand = carry(run, Dr, "standProp");
    const k = Math.max(0, legOnCard(legs, T)), x = stopX(legs, k, D, P.shelter ? 0.8 : -1);
    const stageTo = (f) => { if (!P.shelter && fm.stage && !fm.stage.dead) { fm.stage.data.frame = f; DECOR.redraw(fm.stage); } };
    const test = async () => {
      const d = G.d;
      stageTo(1);
      stand.remove();
      bag.remove();
      caseDown(run, fm, legs[k].c, A.x);
      if (!(await C.wait(600))) return false;
      C.pose(G, 6, d);
      if (!(await C.wait(700))) return false;
      C.cycle(G, 7, 2, P.beat * 2, d);
      for (let i = 0; i < 3; i++) { note(run, P, actSrc(run, G, "guitarist")); if (!(await C.wait(P.beat))) return false; }
      C.pose(G, 6, d);
      C.cycle(A, 6, 2, P.beat * 2, d);
      note(run, P, actSrc(run, A, "accordionist"));
      if (!(await C.wait(P.beat * 2))) return false;
      C.pose(A, 6, d);
      if (!(await C.hold([[Dr, 8]], 600))) return false;
      for (const f of [6, 7]) { C.pose(Dr, f, d); note(run, P, actSrc(run, Dr, "drummer")); if (!(await C.wait(P.beat))) return false; }
      if (!(await C.hold([[G, 10], [A, 6], [Dr, 1]], 800))) return false;
      // only testing: the stand folded again, the case picked up
      stageTo(0);
      caseUp(fm);
      stand = carry(run, Dr, "standProp");
      bag = carry(run, A, "caseProp");
      M.forEach((m) => C.pose(m.a, 1, d));
      return C.wait(300);
    };
    return groupPass(C, legs, M, { side, gap: 30, formation: "line", stops: [{ leg: k, x, action: test }], stand: 1, slip: slipOf(P) });
  });
}
// The strollers (and the kid) down the closed street, stopping at the band and the café.
async function strollers(run, P, fm, side, look, acts) {
  const bandEl = P.bandAt === "cafe" ? fm.cafeEl : fm.stageEl, want = new Set([bandEl, fm.cafeEl].filter(Boolean));
  const legs = routeVia(run, { side, want: want.size ? want : null });
  if (!legs) return edge(run, P, side, look, fm);
  const kinds = Array.from({ length: P.strollers }, (_, i) => (i % 2 ? (P.lead === "stroller" ? "strollerB" : "stroller") : P.lead));
  if (P.kid) kinds.splice(1, 0, "kid");
  const busker = !bandDrawn(fm, P);
  if (busker) kinds.unshift("guitarist");
  return castPass(run, opts(P, side, legs), async (C) => {
    const M = kinds.map((k, i) => ({ k, i, a: mk(run, C, k, look) })), stops = [];
    const add = (el, d, act) => { const g = legOnCard(legs, el); if (g >= 0 && !stops.some((s) => s.leg === g)) stops.push({ leg: g, x: stopX(legs, g, d), action: () => act(C, M) }); };
    const mid = (action) => { const g = Math.min(1, legs.length - 1); stops.push({ leg: g, x: (legs[g].x0 + legs[g].x1) / 2, action }); };
    if (busker) mid(() => busk(run, C, P, M));
    else if (P.stops) {
      const order = [[bandEl, P.bandAt === "cafe" ? fm.cafe : fm.stage, acts.band], [bandEl !== fm.cafeEl && fm.cafeEl, fm.cafe, acts.cafe]];
      if (P.cafeFirst) order.reverse();
      order.forEach(([el, d, act]) => el && act && add(el, d, act));
      if (!stops.length) mid(() => acts.band(C, M));
    } else if (P.lastShelters && fm.cafeEl) { // in a storm the last one ducks under the awning for a moment
      const g = legOnCard(legs, fm.cafeEl);
      if (g >= 0) stops.push({ leg: g, x: stopX(legs, g, fm.cafe, 0.5), who: (m, i) => i === M.length - 1, action: (m) => C.hold([[m.a, 1]], 3000) });
    }
    return groupPass(C, legs, M, { side, gap: 24, stops, stand: 1, slip: slipOf(P, 1) });
  });
}
// They sway, the kid dances (then a hop with both arms up).
async function dance(C, M, ms) {
  const kid = M.find((m) => m.k === "kid");
  const ok = await C.hold(M.map((m) => [m.a, m.k === "kid" ? [6, 7] : [8, 9]]), ms - (kid ? 500 : 0));
  if (!ok || !kid) return ok;
  const a = kid.a, r = await C.jump(a, a.x, a.y, 10, 8, 450);
  C.pose(a, 1);
  return r;
}
async function clap(C, M, ms, P) {
  const list = M.filter((m) => m.k !== "kid").map((m) => [m.a, [6, 7]]), kid = M.find((m) => m.k === "kid");
  if (kid) list.push([kid.a, P && P.kidEvery ? [6, 7] : 1]);
  return C.hold(list, ms, 300);
}
function bandOn(run, fm, P, on, ks = [...BAND, "violinist"]) { ks.forEach((k) => playing(run, fm, P, k, on)); }
const say = (run, fm, P, k, o) => note(run, P, decoSrc(decoOf(fm, k), k), o);
async function soundcheck(run, ctx, P, fm, side, look) {
  const t = { tune: false }, live = fm.live;
  const band = async () => {
    for (let i = 0; i < 4; i++) {
      say(run, fm, P, "guitarist", { g: i < 3 });
      if (i === 1) { pose(run, fm, "accordionist", 7); say(run, fm, P, "accordionist"); }
      if (i === 2) pose(run, fm, "accordionist", 6);
      pose(run, fm, "drummer", i % 2 ? 7 : 6);
      if (!(await run.sleep(i === 1 ? 1000 : 1500))) return;
      if (i === 1) pose(run, fm, "drummer", 6);
    }
    const s = decoSrc(fm.cafe, "violinist");
    pose(run, fm, "violinist", 2);
    for (let j = 0; j < 4 && s; j++) { note(run, P, { ...s, x: s.x + 6 * j, y: s.y - 4 * j, vy: s.vy - 4 * j }, { dx: 0 }); if (!(await run.sleep(300))) return; }
    pose(run, fm, "violinist", 0);
    if (P.glance) { pose(run, fm, "guitarist", 10); if (!(await run.sleep(600))) return; }
    if (P.blow) { pose(run, fm, "guitarist", 9); if (!(await run.sleep(800))) return; }
    pose(run, fm, "drummer", 8);
    if (!(await run.sleep(600))) return;
    t.tune = true;
    bandOn(run, fm, P, true, BAND);
    music(run, fm, P, () => t.tune && live());
    if (P.violinFirst) playing(run, fm, P, "violinist", true);
    if (!(await run.sleep(3000))) return;
    playing(run, fm, P, "violinist", true);
    if (!(await run.sleep(2000))) return;
    t.tune = false;
    bandOn(run, fm, P, false);
    pose(run, fm, "drummer", 9);
    pose(run, fm, "guitarist", 10);
    if (!(await run.sleep(900))) return;
    BAND.forEach((k) => pose(run, fm, k, REST[k]));
  };
  const listen = async (C, M) => {
    if (!(await C.hold([[M[M.length > 1 && Math.random() < 0.5 ? 1 : 0].a, [6, 7]]], 1200, 300))) return false;
    for (let w = 0; !t.tune && w < 6000; w += 200) if (!(await C.wait(200))) return false;
    for (let w = 0; t.tune && w < 6000; w += 840) if (!(await C.hold(M.map((m) => [m.a, [8, 9]]), 840))) return false;
    return true;
  };
  await Promise.all([band(), run.sleep(2000).then((go) => go && strollers(run, P, fm, side, look, { band: listen, cafe: (C, M) => clap(C, M, 1500, P) }))]);
}
// Dusk and the evening: the band and the violinist play; the strollers stop, dance and clap.
async function evening(run, ctx, P, fm, side, look) {
  let on = true;
  const live = () => on && fm.live(), concert = P.scene === "concert";
  bandOn(run, fm, P, true);
  if (!P.violinFirst && !concert) playing(run, fm, P, "violinist", false);
  music(run, fm, P, live);
  if (concert) (async () => { // the tune ends with the drummer's flourish and starts again
    while (live() && (await run.sleep(8000)) && live()) {
      if (fm.solo) continue;
      pose(run, fm, "drummer", 9);
      if (P.blow) pose(run, fm, "guitarist", 9); // cold hands between tunes
      if (!(await run.sleep(P.blow ? 900 : 700))) return;
      if (live()) bandOn(run, fm, P, true, BAND);
    }
  })();
  const atBand = async (C, M) => {
    if (!concert) return dance(C, M, 4000);
    fm.solo = P.solo; // a short solo: the others hold, the listeners clap at its end
    BAND.filter((k) => k !== P.solo).forEach((k) => pose(run, fm, k, REST[k]));
    const ok = await C.hold(M.map((m) => [m.a, 1]), 2000);
    fm.solo = null;
    bandOn(run, fm, P, true, BAND);
    return ok && (await clap(C, M, 1200, P)) && dance(C, M, 2800);
  };
  const atCafe = async (C, M) => {
    if (!(await clap(C, M, 2200, P))) return false;
    pose(run, fm, "violinist", 3);
    const ok = await C.wait(800);
    playing(run, fm, P, "violinist", true);
    return ok && (!P.kidEvery || dance(C, M.filter((m) => m.k === "kid"), 1000));
  };
  if (!P.violinFirst && !concert) run.later(5000, () => live() && playing(run, fm, P, "violinist", true));
  await strollers(run, P, fm, side, look, { band: atBand, cafe: atCafe });
  await run.sleep(1500);
  on = false;
  bandOn(run, fm, P, false);
}
const SCENE = { eve, closing, setup, soundcheck, first: evening, concert: evening };

// ---- one sequence
async function play(run, ctx) {
  const fm = run.fm || (run.fm = { pass: 0, seq: 0 }), seq = ++fm.seq;
  fm.live = () => fm.seq === seq && !run.dead;
  fm.playing = new Set();
  fm.solo = null;
  if (!(await run.settle(1500))) return;
  pickCards(run, fm);
  const P = plan(ctx, Math.random, { cafe: !!fm.cafeEl, width: innerWidth });
  let side = fm.pass++ % 2 ? -1 : 1;
  setDecor(run, fm, P);
  const sb = firstBox(fm.stage);
  if (P.fog && sb) side = sb.x + sb.w / 2 > innerWidth / 2 ? 1 : -1; // in fog they walk towards the sound
  weatherFx(run, fm, P, fm.live);
  if (P.sheet) run.later(4000, () => fm.live() && blowSheet(run, fm));
  try {
    await SCENE[P.scene](run, ctx, P, fm, side, LOOKS.of(ctx));
  } finally {
    fm.seq++;
    caseUp(fm);
  }
  await run.sleep(1000 + Math.random() * 800);
}

defineSeason({
  id: "fete-de-la-musique-fr",
  name: "Fête de la musique",
  since: "0.2.6",
  cultures: ["france"],
  date: DATE.fixed(6, 21),
  region: "nationwide",
  // The evening of one day: no lead-up or afterglow. Every phase has a scene, so no `phases`.
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "dusk" },
    caps: true,
    actor: { name: "the strollers", select: '[data-sf-actor="stroller"]' },
    decor: { name: "the stage", id: "stage", min: 1 },
  },
  internals: { ART, FM_PAL, BAND, FIG_ON, INSTR, sprites, plan, sceneOf },
});
} // end of the show's own code
}

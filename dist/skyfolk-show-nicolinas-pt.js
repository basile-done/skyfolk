// Skyfolk 0.2.6, show file "nicolinas-pt": built from src/seasons/nicolinas-pt.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.6";
export const id = "nicolinas-pt";
export const helpers = ["embers","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, KEEP, LOOKS, PAL, actorAt, blank, breath, cast, castPass, cell, defineSeason, emberFire, evening, fadeIn, fadeOut, firstBox, flyby, follow, frameEl, frameHtml, glowHtml, grid, groupPass, imgHtml, lazyArt, legDir, legOnCard, line, mirror, onLeg, out, ownCard, pen, pickCard, puff, px, rise, route, routeVia, safe, setDecor, setFrame, sharedArt, shown, snowTop, stretchLeg, sway, walkOff, wearFrame, windOf } = K;
{ // the show's own code
// nicolinas-pt: Nicolinas, the students' festival of Guimarães (29 Nov to 7 Dec, Portugal, regional; nine days, a number each: the tall pine hauled by oxen to massed snare and bass drums and garlanded, then raised and standing; drums at dawn; one secret night a prank pile of borrowed things; gifts handed down from a balcony and chestnut embers; a satirical scroll far too long read from a balcony; an apple lifted on a ribboned lance to a girl who ties a parcel on; the lance handed up and a dance)
//
// Drummers of both sexes, the lead changing with every pass. In rain the
// drums play on, each stroke throwing a splash; nobody drumming has a hand
// free for an umbrella.

// ---- art
const NIC_PAL = {
  ...PAL, ...EMBER,
  x: "#5a5f66", // the cape's hem and folds, iron, the scroll's squiggles
  H: "#cfcac0", h: "#8f8a82", // granite and its shade, grey hair, the far ox
  P: "#1f6b3a", // pine needles, the door
  t: "#c8683a", // roof tiles, clay
  p: "#ff8fb3", // the pink ribbon
  B: PAL.b, D: PAL.d, R: PAL.r, W: PAL.w, // the girl: hair, dress, its light, shawl
};
const MAE_PAL = { ...NIC_PAL, B: "#8f8a82", D: PAL.u, R: "#5a7bb5", W: PAL.n };
const rows = (s) => s.split(" ");

// The head, facing right: the green cap with its red band, its soft tip
// folded back to one red pixel; hd: F a girl's plait, M short hair, V grey
// hair and a moustache, N the reader (hair hidden); shut: eyes closed.
function head(g, x, y, hd, shut) {
  const [P, H] = pen(g);
  H(x + 1, x + 4, y, "e"); H(x - 1, x + 4, y + 1, "e"); P(x - 2, y + 1, "r"); H(x, x + 5, y + 2, "r");
  for (let r = 3; r <= 6; r++) H(x, x + 4, y + r, "s");
  P(x + 3, y + 4, shut ? "s" : "k");
  if (hd !== "N") { P(x, y + 3, hd === "V" ? "h" : "a"); P(x, y + 4, hd === "V" ? "h" : "a"); }
  if (hd === "V") H(x + 3, x + 4, y + 6, "h");
  if (hd === "F") for (let r = 4; r <= 8; r++) P(x - 1, y + r, "a");
}
const legs = (H, x, y0, y1, o) => {
  const [a, b] = o.legs || [0, 0], n = y1 - y0;
  for (let y = y0; y < y1; y++) { const t = (y - y0) / n; H(x + Math.round(a * t), x + 1 + Math.round(a * t), y, "k"); H(x + 3 + Math.round(b * t), x + 4 + Math.round(b * t), y, "k"); }
  H(x + a, x + 2 + a, y1, "k"); H(x + 3 + b, x + 5 + b, y1, "k");
};
const tuck = (H, x, y) => { H(x, x + 5, y, "k"); H(x, x + 1, y + 1, "k"); H(x + 4, x + 5, y + 1, "k"); };
const sit = (H, x, y) => { H(x, x + 7, y, "k"); H(x + 6, x + 8, y + 1, "k"); };
// A drummer, 14 × 19 (snare) or 16 × 19 (bass), facing right. o: legs,
// tuck, sit, out (arms flung), s: the sticks (a near down, b near up, x
// crossed) or the mallet (o out, i on the skin, r at rest).
function drummer(bass, hd, o = {}) {
  const g = grid(bass ? 16 : 14, 19), [P, H] = pen(g), dy = o.sit ? 4 : 0;
  head(g, 4 + (o.sit ? 1 : 0), dy, hd, o.sit);
  H(5, 7, 7 + dy, "r");
  for (let y = 8; y <= 12; y++) { H(4, 8, y + dy, "n"); P(4, y + dy, "w"); }
  if (o.sit) sit(H, 4, 17); else if (o.tuck) tuck(H, 4, 13); else legs(H, 4, 13, 18, o);
  if (o.out) { H(1, 3, 9, "n"); P(0, 8, "s"); }
  if (!bass) {
    H(9, 13, 11 + dy, "w"); H(9, 13, 12 + dy, "r"); H(9, 13, 13 + dy, "l"); H(9, 13, 14 + dy, "r");
    if (!o.sit) { P(9, 9, "n"); P(10, 9, "s"); }
    const s = o.s || "a", D = (x) => { P(x - 1, 10 + dy, "b"); P(x, 10 + dy, "b"); }, U = (x) => { P(x - 1, 8, "b"); P(x, 7, "b"); };
    if (s === "a") { D(12); U(10); } else if (s === "b") { U(12); D(10); } else if (s === "x") { P(10, 9 + dy, "b"); P(12, 9 + dy, "b"); P(11, 10 + dy, "b"); }
  } else {
    for (let y = 0; y < 8; y++) { const w = [2, 3, 4, 4, 4, 4, 3, 2][y]; H(12 - w, 11 + w, 8 + y, "l"); if (y && y < 7) H(13 - w, 10 + w, 8 + y, "w"); }
    for (const [x, y] of [[9, 9], [14, 9], [8, 12], [15, 12], [9, 14], [14, 14]]) P(x, y, "k");
    const s = o.s || "o";
    if (s === "o") { P(9, 7, "b"); P(10, 6, "b"); H(11, 12, 5, "a"); } else if (s === "i") { P(9, 10, "b"); P(10, 11, "b"); H(11, 12, 11, "a"); } else P(8, 10, "s");
  }
  return out(g);
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
const SNARE = (hd) => [...W4.map((l, i) => drummer(0, hd, { legs: l, s: i % 2 ? "b" : "a" })), drummer(0, hd, { tuck: 1 }), drummer(0, hd, { legs: [-2, 2], out: 1, s: "x" }),
  drummer(0, hd, { s: "a" }), drummer(0, hd, { s: "b" }), drummer(0, hd, { s: "x" }), drummer(0, hd, { sit: 1, s: "x" })];
const BASS = (hd) => [...W4.map((l, i) => drummer(1, hd, { legs: l, s: i % 2 ? "i" : "o" })), drummer(1, hd, { tuck: 1 }), drummer(1, hd, { legs: [-2, 2], out: 1, s: "o" }),
  drummer(1, hd, { s: "o" }), drummer(1, hd, { s: "i" }), drummer(1, hd, { s: "r" })];
// The nicolino in his black cape, 13 × 20, facing right.
function cape(o = {}) {
  const g = grid(13, 20), [P, H] = pen(g), dy = o.low || 0, x = o.hunch ? 1 : 0;
  head(g, 4 + x, dy + (o.hunch ? 1 : 0), o.read ? "N" : "M");
  H(4 + x, 8 + x, 7 + dy, "n"); P(9 + x, 7 + dy, "n");
  for (let y = 8; y <= 15; y++) { const w = y < 12 ? 0 : 1; H(3 - w + x, 9 + w + x, y + dy, y === 15 ? "x" : "k"); }
  for (let y = 10; y <= 14; y++) P(6 + x, y + dy, "x");
  if (o.kneel) { H(4, 10, 18, "k"); H(4, 5, 19, "k"); H(9, 11, 19, "k"); }
  else if (o.tip) { H(5, 6, 16, "k"); H(8 + o.tip, 9 + o.tip, 16, "k"); H(9 + o.tip, 10 + o.tip, 17, "k"); P(5, 18, "k"); P(5, 19, "k"); P(6, 19, "k"); }
  else if (o.tuck) tuck(H, 4, 16); else legs(H, 4, 16, 19, o);
  const arm = (pts, hand) => { for (const [a, b] of pts) P(a, b + dy, "k"); P(hand[0], hand[1] + dy, o.read ? "n" : "s"); };
  switch (o.arm) {
    case "up": arm([[10, 8], [10, 6], [10, 5]], [10, 3]); arm([[2, 8], [2, 6], [2, 5]], [2, 3]); P(10, 4, "k"); P(2, 4, "k"); break;
    case "fwd": arm([[10, 10], [11, 10]], [12, 10]); break;
    case "pole": arm([[10, 9]], [11, 9]); arm([[10, 12]], [11, 12]); break;
    case "cheer": arm([[10, 7], [10, 6], [11, 5]], [11, 4]); break;
    case "out": arm([[10, 9], [11, 8]], [12, 7]); arm([[2, 9], [1, 8]], [0, 7]); break;
    case "read": for (let y = 8; y <= 12; y++) H(11, 12, y + dy, "w"); P(11, 10 + dy, "x"); P(12, 9 + dy, "x"); arm([[10, 11]], [10, 10]); if (o.wide) arm([[2, 9], [1, 8]], [0, 7]); break;
  }
  return out(g);
}
const NIC = [...W4.map((l) => cape({ legs: l })), cape({ tuck: 1 }), cape({ legs: [-2, 2], arm: "out" }), cape(), cape({ arm: "up" }), cape({ low: 3, kneel: 1, arm: "fwd" }),
  cape({ arm: "pole" }), cape({ arm: "cheer" }), cape({ hunch: 1, tip: 1 }), cape({ hunch: 1, tip: -2 }), cape({ arm: "out" }), mirror(cape({ arm: "out" })), cape({ read: 1, arm: "read" }), cape({ read: 1, arm: "read", wide: 1 })];
const NF = { stand: 6, up: 7, kneel: 8, pole: 9, cheer: 10, dance: 13, read: 15 };
// The girl (and, in her own colours, the householder), 12 × 18.
function moca(o = {}) {
  const g = grid(12, 18), [P, H] = pen(g), x = o.lean ? 1 : 0;
  H(4, 6, 0, "B"); H(3, 8, 1, "B");
  for (let y = 2; y <= 5; y++) H(4 + x, 8 + x, y, "s");
  P(4 + x, 2, "B"); P(4 + x, 3, "B"); P(7 + x, 3, "k");
  H(3 + x, 8 + x, 6, "W"); H(5 + x, 7 + x, 6, "n"); H(3 + x, 8 + x, 7, "W"); H(3, 8, 8, "W");
  for (let y = 9; y <= 14; y++) { const w = y > 10 ? 1 : 0; H(3 - w, 8 + w, y, "D"); P(7 + w, y, "R"); }
  if (o.tuck) tuck(H, 3, 15); else { const [a, b] = o.legs || [0, 0]; P(4 + a, 15, "s"); P(7 + b, 15, "s"); H(4 + a, 5 + a, 16, "k"); H(7 + b, 8 + b, 16, "k"); }
  switch (o.arm) {
    case "lean": P(9 + x, 8, "W"); P(10, 9, "s"); P(10, 10, "s"); break;
    case "apple": P(9, 8, "s"); P(10, 7, "r"); P(10, 8, "r"); break;
    case "wave": P(9, 5, "W"); P(9, 4, "s"); P(10, 3, "s"); break;
    case "out": P(9, 7, "W"); P(10, 6, "s"); P(2, 7, "W"); P(1, 6, "s"); break;
    default: P(9, 9, "s");
  }
  return out(g);
}
const MOCA = [...W4.map((l) => moca({ legs: l })), moca({ tuck: 1 }), moca({ legs: [-1, 1], arm: "out" }), moca(), moca({ lean: 1, arm: "lean" }), moca({ arm: "apple" }), moca({ arm: "wave" }), moca({ arm: "out" }), mirror(moca({ arm: "out" }))];
const MF = { stand: 6, lean: 7, apple: 8, wave: 9, dance: 10 };

// Two pairs of oxen in line, 50 × 18, facing right; the chain runs back off the rear edge.
function team(f) {
  const g = grid(50, 18), [P, H] = pen(g);
  const ox = (x0, y0, c, sh) => {
    for (let y = 3; y <= 8; y++) H(x0, x0 + 14, y0 + y, y > 6 ? sh : c);
    H(x0 + 15, x0 + 18, y0 + 3, c); H(x0 + 15, x0 + 19, y0 + 4, c); H(x0 + 16, x0 + 19, y0 + 5, sh); P(x0 + 19, y0 + 4, "k");
    P(x0 + 16, y0 + 2, "w"); P(x0 + 17, y0 + 1, "w"); P(x0 - 1, y0 + 4, sh); P(x0 - 1, y0 + 5, sh);
    for (const [k, lx] of [[0, 1], [1, 4], [0, 10], [1, 13]]) { const s = (k + f) % 2; P(x0 + lx + s, y0 + 9, sh); P(x0 + lx + s, y0 + 10, sh); }
  };
  for (const x0 of [3, 28]) { ox(x0 + 1, 2, "h", "h"); ox(x0, 5, "l", "b"); H(x0 + 13, x0 + 15, 6, "a"); P(x0 + 14, 5, "a"); }
  for (const x of [0, 2, 24, 26]) P(x, 12, "k");
  return out(g);
}
// The long cart with the pine lying on it, 50 × 18: two solid wheels, the
// bare trunk, the tuft over the rear, a garland in three swags, two lanterns.
function pinecart(f) {
  const g = grid(50, 18), [P, H] = pen(g);
  for (const cx of [9, 42]) for (let y = 11; y <= 17; y++) for (let x = cx - 3; x <= cx + 3; x++) if (Math.hypot(x - cx, y - 14) <= 3.4) P(x, y, (x === cx && f) || (y === 14 && !f) ? "a" : "b");
  H(4, 49, 10, "b"); H(4, 49, 9, "a");
  H(7, 48, 7, "b"); H(7, 48, 8, "a");
  for (let y = 3; y <= 11; y++) { const w = 4 - Math.abs(y - 7) * 0.6; H(Math.max(0, 7 - Math.round(w * 2)), 8, y, "P"); if (y % 2) P(3, y, "e"); }
  for (let s = 0; s < 3; s++) { const x0 = 12 + s * 12; P(x0, 6, "r"); P(x0 + 2, 7, "e"); P(x0 + 4, 7, "e"); P(x0 + 6, 7, "e"); P(x0 + 8, 6, "y"); }
  P(12, 5, "F"); P(44, 5, "F");
  return out(g);
}
// The standing pine, 10 × 30: 0 bare, 1 garland, 2 and two lanterns, 3 with snow.
function pine(f) {
  const g = grid(10, 30), [P, H] = pen(g);
  for (let y = 7; y < 30; y++) { P(4, y, "b"); P(5, y, "a"); }
  [[4, 5], [3, 6], [2, 7], [1, 8], [0, 9], [1, 8], [2, 7], [3, 6]].forEach(([a, b], y) => { H(a, b, y, "P"); if (y % 2) P(a + 1, y, "e"); });
  if (f) for (let k = 0; k < 6; k++) { const y = 9 + k * 2, x = k % 2 ? 6 : 3; P(x, y, "e"); P(x === 3 ? 2 : 7, y + 1, k % 2 ? "r" : "y"); }
  if (f > 1) { P(7, 10, "k"); P(7, 11, "F"); P(2, 19, "k"); P(2, 20, "F"); }
  if (f > 2) { H(4, 5, 0, "n"); P(3, 1, "n"); P(6, 1, "n"); P(0, 4, "n"); P(9, 4, "n"); P(1, 3, "n"); P(8, 3, "n"); }
  return out(g);
}
// A slice of a granite house, 24 × 40: tiled eave, a tall window opening on
// a balcony, a green door and a barred window. 0 day, 1 lit; +2 snow.
function casa(f) {
  const g = grid(24, 40), [P, H] = pen(g);
  for (let y = 3; y < 40; y++) H(0, 23, y, y % 6 === 2 ? "h" : "H");
  H(0, 23, 0, f > 1 ? "n" : "t"); H(0, 23, 1, "t"); H(0, 23, 2, "h");
  for (let x = 1; x < 24; x += 3) P(x, 1, "d");
  for (let y = 8; y <= 23; y++) { H(7, 16, y, "n"); if (y > 8) H(8, 15, y, f % 2 ? "F" : "k"); }
  H(1, 22, 24, "x"); H(2, 21, 25, "k");
  for (let y = 28; y <= 39; y++) { H(8, 15, y, "h"); if (y > 28) H(9, 14, y, "P"); }
  P(13, 34, "y");
  for (let y = 30; y <= 33; y++) { H(17, 20, y, f % 2 ? "F" : "k"); P(18, y, "x"); P(20, y, "x"); }
  return out(g);
}
const RAIL = ["kkkkkkkkkkkkkkkkkkkk", "k.x.k.x.k.x.k.x.k.xk", "k.k.k.k.k.k.k.k.k.kk", "k.k.k.k.k.k.k.k.k.kk", "kkkkkkkkkkkkkkkkkkkk"];
// The lance, 9 × 20: a pole with an iron tip, ribbons tied under it; w the
// wind (0 limp, 1 a breeze, 2 streaming).
function lanca(cols, w) {
  const g = grid(9, 20);
  for (let y = 0; y < 20; y++) px(g, 0, y, y < 2 ? "x" : "b");
  cols.forEach((c, i) => { if (!c) return; const L = 6 + (i % 3); for (let k = 0; k < L; k++) px(g, ...(w === 0 ? [1 + i, 3 + k] : w === 1 ? [1 + i + (k >> 1), 3 + k] : [1 + k, 2 + i]), c); });
  if (cols[4] === "p") { px(g, 1, 2, "p"); px(g, 2, 1, "p"); }
  return out(g);
}
const RIB = { pink: ["r", "y", "v", "e", "p"], many: ["r", "y", "v", "e", "u"], white: ["n", "n", "n", "n", "n"] };
const lances = (c) => [0, 1, 2].map((w) => lanca(c, w));
const TIP = [rows("..e.. .rrr. rrrrd rrrdd .rdd."), rows("w.w.. .w... lwlla lwlla lwlla"), rows("n...n nn.nn ..y.. nn.nn n...n")];
const SCROLL = [[...Array.from({ length: 33 }, (_, y) => ["wwwwww", "wxwxxw", "wwwwww", "wxxwxw"][y % 4]), "wwwwww", ".wwww.", "..ww.."]];
const B_BODY = rows("lllllllll lbbbbbbbl lblblblbl .lblblbl. ..lllll..");
const BASKET = [[".lll.....", "l...l....", ...B_BODY], [".lll.....", "l...l.ab.", ...B_BODY], [".lll.ab..", "l..lbaab.", ...B_BODY]];
const GIFT = [rows("....... .lllll. lllllll laaaaal lllllll .aaaaa. ......."), rows("....... ..e.... .rr.rr. rrd.rrd .drr... .rrd... ..d...."), rows("...b... ..www.. .wwwww. wwbwbww wwwwwww wwwwwww .wwwww.")];
// The pan of embers, 14 × 8, chestnuts on top: one lit frame (embers helper).
const BRASA = [rows("..b..a....b... ...EFEbEFaE... ..EEFEaEEFEE.. .EFEEbEEFEaEE. kxxxxxxxxxxxxk .kkkkkkkkkkkk. ..k........k.. .kk........kk.")];
const JARRO = rows(".tt.. tttt. ttdtt ttdtt ttdtt tttt. .tt..");
const CONE = rows("wwww wwww .ww. .ww. ..w.");
// The night's haul, 28 × 16: a bench on end, a geranium, a blank shop sign,
// a ladder, a wheelbarrow; 1 with a lantern on top.
function pile(f) {
  const g = grid(28, 16), [P, H] = pen(g);
  for (let y = 1; y <= 15; y++) { P(2, y, "b"); P(5, y, "b"); if (y % 3 === 0) H(2, 5, y, "l"); }
  for (let y = 4; y <= 15; y++) { P(6, y, "a"); P(10, y, "a"); if (y % 2) H(7, 9, y, "b"); }
  for (let y = 3; y <= 9; y++) { H(11, 20, y, y === 3 || y === 9 ? "k" : "w"); P(11, y, "k"); P(20, y, "k"); }
  H(13, 17, 11, "t"); H(13, 17, 12, "t"); H(14, 16, 13, "t"); P(14, 10, "e"); P(16, 10, "e"); P(15, 9, "r"); P(15, 8, "e");
  for (let y = 11; y <= 14; y++) H(19, 26, y, "e"); P(18, 11, "a"); P(27, 10, "a"); P(22, 15, "k"); P(23, 15, "k");
  if (f) { P(15, 1, "k"); P(15, 2, "F"); }
  return out(g);
}
const BENCH = rows("bbbbbbbbbbbb llllllllllll bbbbbbbbbbbb .b........b. .b........b. .b........b. .a........a.");
const POT = rows("..e.r. .eeree ..ee.. tttttt .tttt. .tttt. .tttt. ..tt..");
const BEAT = [rows("n.n.n n.n.n ....."), rows(".n.n. .n.n. .n.n.")];
const ZED = rows("nnn .n. nnn");

const art = (frames, o) => ({ frames, pal: NIC_PAL, ...o }), snow = (frames) => art(snowTop(frames, { rel: true }), { ring: false });
const SN = { F: SNARE("F"), M: SNARE("M"), V: SNARE("V") }, BA = { F: BASS("F"), M: BASS("M") };
const ART = {
  caixaF: art(SN.F), caixaM: art(SN.M), velho: art(SN.V), bomboF: art(BA.F), bomboM: art(BA.M), nicolino: art(NIC), moca: art(MOCA), mae: art(MOCA, { pal: MAE_PAL }),
  nicTip: art([NIC[11], NIC[12], NIC[11], NIC[12], NIC[4], NIC[5], NIC[6]]),
  caixaSnow: snow(SN.M), bomboSnow: snow(BA.M), nicolinoSnow: snow(NIC), mocaSnow: snow(MOCA),
  team: art([team(0), team(1)]), pinecart: art([pinecart(0), pinecart(1)]), pine: art([0, 1, 2, 3].map(pine)), trestle: art([rows("bbbbb b...b .b.b. b...b b...b")]),
  casa: art([0, 1, 2, 3].map(casa)), rail: art([RAIL], { ring: false }),
  lanca: art(lances(RIB.pink)), lancaMany: art(lances(RIB.many)), lancaWhite: art(lances(RIB.white)), pole: art([lanca([], 1)]), fita: art(RIB.pink.map((c, k) => lanca(RIB.pink.map((x, j) => (j === k ? x : null)), 1))),
  tip: art(TIP), scroll: art(SCROLL), basket: art(BASKET), gift: art(GIFT), brasa: art(BRASA), jarro: art([JARRO]), cone: art([CONE]),
  pile: art([pile(0), pile(1)]), bench: art([BENCH]), pot: art([POT]), beat: art(BEAT), zed: art([ZED]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The cell of a day: 0 the small hours, 1 dawn ... 4 dusk, 5 the evening.
// The night of the prank is kept secret: 2 December in an even year, 3 in an odd one.
const secretDay = (y) => (y % 2 ? 4 : 3);
const TABLE = {
  0: ["oxen", "load", "load", "haul", "haul", "haul"],
  1: ["watch", "alvorada", "answer", "answer", "march", "march"],
  2: ["watch", "alvorada", "answer", "answer", "march", "march"],
  S: ["sneak", "alvorada", "pile", "pile", "march", "march"],
  R: ["watch", "alvorada", "fitas", "fitas", "march", "march"],
  5: ["watch", "alvorada", "posses", "posses", "magusto", "magusto"],
  6: ["watch", "alvorada", "pregao", "pregao", "pregao", "pregao"],
  7: ["fitas", "fitas", "macas", "macas", "macas", "macas"],
  8: ["watch", "entrega", "entrega", "entrega", "baile", "baile"],
};
const keyOf = (ctx) => {
  const d = Math.max(0, Math.min(8, ctx.dayIndex | 0)), s = secretDay(ctx.date ? ctx.date.getFullYear() : 2027);
  return d === s ? "S" : d === 7 - s ? "R" : String(d);
};
const sceneOf = (ctx) => TABLE[keyOf(ctx)][cell(ctx)];
const FLOURISH = [1, 1, 1, 2, 2, 1];
function plan(ctx, i = 0) {
  i = Number.isInteger(i) && i >= 0 ? i : 0;
  const f = ctx.family, c = cell(ctx), key = keyOf(ctx), scene = TABLE[key][c], rush = f === "storm" || f === "exceptional";
  return {
    day: key, scene, cell: c, opener: key === "1" && c <= 2 ? "raise" : null,
    n: scene === "haul" ? (c === 3 ? 2 : 5) : scene === "answer" ? 2 : scene === "pile" || scene === "entrega" ? 2 : 3,
    lamps: ctx.phase === "dusk" || ctx.phase === "night" || f === "fog",
    wet: f === "rain" || f === "storm", rush, wild: f === "exceptional", snow: f === "snow",
    lance: windOf(ctx), wind: [0, 1, 2, 2][windOf(ctx)],
    ribbon: i % 4 === 3 ? "white" : i % 4 === 1 ? "many" : "pink",
    flourish: rush ? 1 : FLOURISH[c],
    hot: ctx.band === "hot", freezing: ctx.band === "freezing",
    slip: !!LOOKS.of(ctx).slip,
  };
}
// Five drummers, two girls, two boys and an old former student; the order
// turns every sequence, so the lead changes.
const LINE = ["caixaF", "bomboM", "velho", "bomboF", "caixaM"];
const lineup = (i) => { const k = ((i % 5) + 5) % 5; return [...LINE.slice(k), ...LINE.slice(0, k)]; };
const walkers = (i, n, width = 1280) => lineup(i).slice(0, Math.min(n, width < 600 ? 3 : 5));
const snareOf = (i) => lineup(i).find((k) => !k.startsWith("bombo"));
const bassOf = (i) => lineup(i).find((k) => k.startsWith("bombo"));
const isDrum = (k) => /^(caixa|velho|bombo)/.test(k);
// The shared looks for each kind: both hands on the sticks, no umbrella.
const snowOf = (k) => (k.startsWith("bombo") ? "bomboSnow" : isDrum(k) ? "caixaSnow" : k === "nicolino" ? "nicolinoSnow" : "mocaSnow");
const dressOf = (k, busy) => (isDrum(k) || busy ? { mouth: [6, 10] } : { umbrella: k === "nicolino" ? [4, -14] : [2, -16], glow: 80, mouth: [6, 10] });

// ---- small helpers
const BX = (d) => (d && !d.dead ? firstBox(d) : null);
const q = (d, sel) => { const b = BX(d); return b && b.el.querySelector(sel); };
const PW = 84, PH0 = 70, FOOT = 16; // the pine's box; its foot, px in from the box's left
const CW = 52, CH = 84, CS = 34, FEET = 50; // the house's box: width, height above the card, the sink; the balcony floor
const lie = (a) => `translateY(${Math.round((-14 * a) / 90)}px) rotate(${a}deg)`;

// ---- the decorations of the window
function deco(X, key, el, at, w, h, draw, data, sink = 3) {
  const { run, st } = X;
  let d = st[key];
  if (!el) return null;
  if (!d || d.dead) d = st[key] = run.decorate({ id: key, zone: "centre-top", at, w, h, inset: 4, sink, data, draw, pick: (cs) => cs.filter((c) => c.el === el), grow: fadeIn, leave: (g) => fadeOut(g, 1500) });
  else if (Object.keys(data).some((k) => d.data[k] !== data[k])) { Object.assign(d.data, data); DECOR.redraw(d); }
  return d;
}
const off = (X, key) => { const d = X.st[key]; if (d && !d.dead) DECOR.retire(d); X.st[key] = null; };
function drawPine(S) {
  return (b) => {
    const d = b.data, sp = S.pine, top = PH0 - sp.h;
    let h = d.ang ? imgHtml(S.trestle, 30, PH0 - S.trestle.h) + imgHtml(S.trestle, 58, PH0 - S.trestle.h) : "";
    if (d.f >= 2 && d.lit && !d.ang) h += glowHtml(30, FOOT - 12 + 16, top + 24) + glowHtml(30, FOOT - 12 + 6, top + 42);
    h += `<div class="nic-pw" style="position:absolute;left:${FOOT - sp.w / 2}px;top:${top}px;width:${sp.w}px;height:${sp.h}px;transform-origin:50% 100%;transform:${lie(d.ang)}">${frameHtml(sp, d.f, 0, 0, { cls: "nic-pf" })}</div>`;
    if (d.lance) {
      const ln = d.lance === "full" ? S[d.lsp] : S.pole, y = PH0 - ln.h, x = FOOT + 8;
      h += frameHtml(ln, d.lance === "full" ? d.wind : 0, x, y, { cls: "nic-ln" });
      if (d.lance !== "full") for (let k = 0; k < d.rib; k++) h += frameHtml(S.fita, k, x, y);
    }
    b.el.innerHTML = h;
  };
}
function drawCasa(S) {
  return (b) => {
    const d = b.data, sc = S.scroll, fs = d.figK && S[d.figK], wet = b.ctx && (b.ctx.family === "rain" || b.ctx.family === "storm");
    let h = frameHtml(S.casa, d.f, 0, 0);
    if (d.f % 2) h += glowHtml(60, CW / 2, 34);
    if (fs) h += frameHtml(fs, d.figF, CW / 2 - fs.w / 2, FEET - fs.h, { cls: "nic-fig" });
    if (fs && wet) h += frameHtml(sharedArt().umbrella, 0, CW / 2 - 22, FEET - fs.h - 18);
    h += imgHtml(S.rail, 6, 40);
    if (d.given) h += frameHtml(S[d.lsp], d.wind, CW / 2 - S.lanca.w / 2, 40 - S.lanca.h / 2, { cls: "nic-rl", style: "transform:rotate(90deg)" });
    h += `<div style="position:absolute;left:${CW / 2 + 6}px;top:46px;width:${sc.w}px;height:${CH + CS - 46}px;overflow:hidden"><div class="nic-si" style="position:absolute;left:0;top:0;width:${sc.w}px;height:${sc.h}px;transform:translateY(${d.sc - sc.h}px)">${imgHtml(sc)}</div></div>`;
    b.el.innerHTML = h;
    const rl = b.el.querySelector(".nic-rl");
    if (rl) sway(rl, windOf(b.ctx), { k: 0.5, base: "rotate(90deg)" });
  };
}
// Once per window the pine's card and the house's (the same one when only
// one fits); then what stands on them for the day and phase now.
function setup(X) {
  const { run, st, P, S, ctx } = X, all = DECOR.forDecor(run.owner);
  if (!st.pEl) {
    const own = ownCard(run), a = pickCard(all, 150, { room: PH0, own }), b = a && pickCard(all.filter((c) => c.room == null || c.room >= 92), 150, { room: 92, own, avoid: [a.el] });
    st.pEl = a ? a.el : null;
    st.cEl = b ? b.el : a && (a.room != null ? a.room : a.top - KEEP.y) >= 92 ? a.el : null;
    st.share = !b;
  }
  const day = P.day === "S" || P.day === "R" ? 3 : +P.day, sh = st.share;
  const lying = P.scene === "load" || (P.opener && !st.raised);
  if (day === 0 && !lying) off(X, "pine");
  else {
    const lnc = P.scene === "fitas" ? { lance: st.rib >= 5 ? "full" : "bare", rib: st.rib, lsp: "lanca", wind: P.wind } : { lance: null };
    deco(X, "pine", st.pEl, sh ? 0.2 : 0.3, PW, PH0, drawPine(S), { ang: lying ? 90 : 0, f: day === 0 ? st.loadF : lying ? 2 : P.snow ? 3 : P.lamps ? 2 : 1, lit: P.lamps, ...lnc });
  }
  if (day >= 5) {
    const fig = { posses: "mae", magusto: "mae", pregao: "nicolino", macas: P.ribbon === "white" ? "mae" : "moca", entrega: "moca" }[P.scene] || null;
    deco(X, "casa", st.cEl, sh ? 0.78 : 0.62, CW, CH + CS, drawCasa(S), {
      f: (P.lamps ? 1 : 0) + (P.snow ? 2 : 0), figK: fig, figF: fig === "nicolino" ? NF.read : MF.stand, sc: 0,
      given: day === 8 && (P.cell === 0 || P.cell >= 4 || !!st.given), lsp: st.lsp || "lanca", wind: P.wind,
    }, CS);
  }
  if (P.day === "S" && (P.cell >= 1 || st.piled)) deco(X, "pile", st.pEl, 0.72, 60, 36, (b) => { b.el.innerHTML = frameHtml(S.pile, b.data.f, 0, 0); }, { f: P.lamps ? 1 : 0 });
  if (day === 5 && P.cell >= 3 && (!st.brasa || st.brasa.dead)) {
    const card = all.find((c) => c.el === st.pEl);
    if (card) st.brasa = emberFire(run, card, {
      id: "brasa", sprite: S.brasa, frames: { embers: 0 }, lit: BRASA, state: "embers", at: sh ? 0.48 : 0.7, w: 72, h: 40, glow: 70, grow: (g) => fadeIn(g, 1200), leave: (g) => fadeOut(g, 1500),
      more: () => imgHtml(S.jarro, 2, 40 - S.jarro.h) + [0, 1, 2].map((k) => imgHtml(S.cone, 56 + k * 5, 40 - S.cone.h)).join(""),
    });
  }
}
// The figure on the balcony: frame f (kept for redraws).
function fig(X, f) {
  const d = X.st.casa, e = q(d, ".nic-fig");
  if (!d || d.dead || !d.data.figK) return;
  d.data.figF = f;
  if (e) setFrame(e, X.S[d.data.figK], f);
}
const setCasa = (X, o) => { const d = X.st.casa; if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } };

// ---- the drums
function mark(X, m, n = 2) {
  const { run, S, P } = X, p = actorAt(m.a.el);
  if (!p || !shown(m.a.el)) return;
  const x = p.x + p.d * (m.drum === 2 ? 6 : 10), y = p.y - 20, fixed = !!X.fixed;
  if (P.wet) puff(run, x, y, { n, spread: 6, colour: PAL.v, dy: -6, fixed });
  else if (P.snow) puff(run, x, y, { n, spread: 6, colour: PAL.n, dy: -4, fixed });
  else rise(run, run.stage, S.beat, x, y, { up: 14, ms: 700, dx: p.d * 4, cls: "nic-beat" });
}
const drumOn = (X, m) => { let t = 0; follow(X.run, m.a.el, () => { if (m.moving && (m.drum === 1 || ++t % 2)) mark(X, m); }, 420); };
const drummers = (M) => M.filter((m) => m.drum);
async function roll(X, M, ms = 1600) {
  const { C, run } = X, D = drummers(M);
  D.forEach((m) => { mark(X, m); run.later(ms / 2, () => mark(X, m)); });
  const r = await Promise.all([C.hold(D.filter((m) => m.drum === 1).map((m) => [m.a, [6, 7]]), ms, 110), C.hold(D.filter((m) => m.drum === 2).map((m) => [m.a, [6, 7]]), ms, 400)]);
  await $(r.every(Boolean));
  D.forEach((m) => C.pose(m.a, 8));
  return true;
}
async function hit(X, L, ms = 500) {
  L.forEach((m) => mark(X, m, 3));
  await $(X.C.hold(L.map((m) => [m.a, 7]), ms / 2));
  L.forEach((m) => X.C.pose(m.a, 6));
  return $(X.C.wait(ms / 2));
}
// The pattern for a stop: a roll then three slow bass strokes; bass, the
// snares answer, bass; or a long roll ending together.
async function toque(X, M) {
  const p = X.i % 3, sn = M.filter((m) => m.drum === 1), bs = M.filter((m) => m.drum === 2);
  if (X.P.rush || p === 2 || !bs.length || !sn.length) return roll(X, M, p === 2 ? 2400 : 1200);
  if (p === 0) { await roll(X, M, 1000); for (let k = 0; k < 3; k++) await hit(X, bs); } else { await hit(X, bs); await roll(X, sn, 800); await hit(X, bs); }
  drummers(M).forEach((m) => X.C.pose(m.a, 8));
  return true;
}

// ---- the cast
const N = "nicolino", DRUMMER = { name: "drummer" }; // data-sf-actor, as the self-test looks for it
const lanceOf = (P) => (P.ribbon === "white" ? "lancaWhite" : P.ribbon === "many" ? "lancaMany" : "lanca");
function mk(X, spec) {
  const { run, C, S, P, look } = X, o = typeof spec === "string" ? { k: spec } : spec, k = o.k, h = look.hurry ? LOOKS.HURRY : 1;
  const a = C.actor(S[k], isDrum(k) ? DRUMMER.name : k, { speed: (o.tiptoe ? 40 : 50) * h, cycle: (o.tiptoe ? 620 : 480) / h, dress: (el) => LOOKS.dress(run, el, look, { ...dressOf(k, o.lance), strips: { snow: S[snowOf(k)] } }) });
  const m = { a, k, o, drum: isDrum(k) ? (k.startsWith("bombo") ? 2 : 1) : 0 };
  m.st = m.drum ? 8 : 6;
  if (o.carry) m.prop = wearFrame(a.el, S[o.carry[0]], o.carry[2], o.carry[3], o.carry[0], o.carry[1]);
  if (o.lance) { m.lance = wearFrame(a.el, S[o.lance], 18, 0, "lanca", P.wind); if (o.tip != null) m.tip = wearFrame(a.el, S.tip, 13, -12, "tip", o.tip); }
  if (o.tiptoe) C.swap(a, S.nicTip);
  if (o.glow && look.glow) run.glow(a.el.fl, 64, a.w / 2, 18);
  if (m.drum) drumOn(X, m);
  return m;
}
const longest = (legs) => legs.reduce((b, L, g) => (Math.abs(L.x1 - L.x0) > Math.abs(legs[b].x1 - legs[b].x0) ? g : b), 0);
// Where a scene gathers: the decoration's point on its card (viewport px).
const ANCHOR = {
  pine: (st) => [st.pEl, st.pine, FOOT], casa: (st) => [st.cEl, st.casa, CW / 2], pile: (st) => [st.pEl, st.pile, 30], brasa: (st) => [st.pEl, st.brasa, 36],
};
// No cards, or no box for the scene's own decoration: the day's drummers
// along the bottom edge, a nicolino with the day's prop among them; the
// balcony figure waves from a stand-in card.
function edge(X, sc) {
  const { run, side, P, i } = X;
  if (sc && sc.onEdge) sc.onEdge(X);
  return castPass(run, { side, legs: null }, async (C) => {
    Object.assign(X, { C, legs: null, fixed: true });
    const prop = { S: { k: N, carry: ["pot", 0, 16, 12] }, R: { k: N, lance: "lanca" }, 7: { k: N, lance: lanceOf(P), tip: 0 }, 8: { k: N, lance: "lanca" }, 5: { k: N, carry: ["basket", 2, 16, 18] } }[P.day];
    const M = (X.M = [...walkers(i, P.n, innerWidth).slice(0, 3), ...(prop ? [prop] : [])].map((s) => mk(X, s)));
    if (BX(X.st.casa)) run.later(3000, () => fig(X, MF.wave));
    return groupPass(C, null, M, { side, gap: 40, lag: 700, stand: null });
  });
}
// One scene, one groupPass stop: the cast walks the route to its places
// round the anchor (offsets along the walk, or across the screen with abs;
// mirrored about mid when that keeps more of them off the card's ends),
// sc.act plays, they walk on and off. sc: at, cast(X), spots, abs, mid,
// lag, place(X, M, legs, g), arrive(X, m), act(X, M), pre(X), onEdge(X).
async function stage(X, sc) {
  const { run, side, st } = X, fly = sc.pre ? sc.pre(X) : null;
  const [el, d0, dx] = sc.at ? ANCHOR[typeof sc.at === "function" ? sc.at(X) : sc.at](st) : [null, null, 0];
  const b0 = BX(d0);
  let legs = null, k = -1;
  if (!sc.at || b0) {
    legs = routeVia(run, { side, room: 48, max: 3, ...(el ? { want: new Set([el]) } : {}) });
    k = el && legs ? legOnCard(legs, el) : -1;
    if (el && k < 0) { legs = routeVia(run, { side, room: 48, max: 3, start: el }) || legs; k = legs ? legOnCard(legs, el) : -1; }
  }
  if (!legs) { await edge(X, sc); if (fly) await fly; return; }
  const air = new Set();
  await castPass(run, { side, legs, pad: 26, halt: () => { air.forEach((e) => e.remove()); air.clear(); } }, async (C, legs) => {
    Object.assign(X, { C, legs, air, fixed: false, more: [] });
    const M = (X.M = sc.cast(X).map((s) => mk(X, s)));
    const g = k >= 0 ? k : longest(legs), L = legs[g], d = legDir(L), b = BX(d0), ax = k >= 0 && b ? b.x + dx : (L.x0 + L.x1) / 2;
    X.ax = ax;
    const sp = sc.spots || M.map((m, j) => -j * 34), dir = sc.abs ? 1 : d, mid = sc.mid || 0, at = (s, f) => ax + dir * (mid + f * (s - mid));
    const xs = [...sp.map((s) => at(s, 1)), ...sp.map((s) => at(s, -1))], lo = Math.min(...xs) - 30, hi = Math.max(...xs) + 30;
    stretchLeg(L, d > 0 ? lo : hi, d > 0 ? hi : lo);
    const miss = (f) => sp.filter((s) => Math.abs(onLeg(L, at(s, f)) - at(s, f)) > 2).length, f = miss(-1) < miss(1) ? -1 : 1;
    M.forEach((m, j) => { m.to = [g, onLeg(L, at(sp[j] || 0, f))]; m.face = Math.sign(ax + dir * mid - m.to[1]) || d; });
    if (sc.place) sc.place(X, M, legs, g);
    const stop = { leg: g, x: ax, spots: M.map((m) => ({ leg: m.to[0], x: m.to[1] })), action: () => safe(() => sc.act(X, M)) };
    const arrive = (m) => { m.g = m.to[0]; C.pose(m.a, m.st, m.face); if (sc.arrive) sc.arrive(X, m); };
    const r = await groupPass(C, legs, M, { side, stops: [stop], lag: sc.lag || 600, wait: 30000, arrive, ready: () => {}, slip: X.P.slip && { frame: 5 } });
    await Promise.all(X.more);
    return r;
  });
  if (fly) await fly;
}
// The oxen (and the cart with the pine 6 px behind them) along the bottom.
function convoy(X, cart) {
  const { run, S, side, P } = X, ms = 15000 * (P.rush ? 0.7 : 1), path = (t) => ({ u: side > 0 ? t : 1 - t, yv: 91 });
  const go = (sp, name, glow) => flyby(run, { sprite: sp, name, dir: side, path, ms, frames: 2, frameMs: 420, glow: P.lamps ? glow : undefined });
  if (!cart) return go(S.team, "team", { size: 70, x: 44 });
  const lag = (ms * (S.team.w + 6)) / (innerWidth + S.team.w);
  return run.sleep(1500).then((ok) => ok && Promise.all([go(S.team, "team", { size: 70, x: 44 }), run.sleep(lag).then((ok2) => ok2 && go(S.pinecart, "pinecart", { size: 60, x: 30 }))]));
}

// ---- the scenes
const drums = (X, n = X.P.n) => walkers(X.i, n, innerWidth);
const wait = (X, ms) => $(X.C.wait(ms));
const hold = (X, list, ms, every) => $(X.C.hold(list, ms, every));
// The pine's frame fades in over the old one (a garland, the lanterns).
async function pineTo(X, f, ms = 1200) {
  const d = X.st.pine, w = q(d, ".nic-pw");
  if (!w || d.data.f === f) return true;
  w.insertAdjacentHTML("beforeend", frameHtml(X.S.pine, f, 0, 0, { style: "opacity:0" }));
  await X.run.fx(w.lastElementChild, [{ opacity: 0 }, { opacity: 1 }], { duration: ms, fill: "forwards" }).finished.catch(() => {});
  if (!d.dead) { d.data.f = f; DECOR.redraw(d); }
  return true;
}
const hop = (X, m) => $(X.C.jump(m.a, m.a.x, m.a.y, 6, m.drum ? 8 : 6, 280));
const nicsOf = (M) => M.filter((m) => m.k === N);
const zed = (X, m) => { const p = actorAt(m.a.el); if (p) rise(X.run, X.run.stage, X.S.zed, p.x + p.d * 6, p.y - 30, { up: 20, ms: 2000, cls: "nic-zed" }); };
const snore = async (X, m) => { m.zz = 1; while (m.zz) { zed(X, m); if (!(await X.C.wait(2400))) return; } };
const SC = {
  oxen: { pre: (X) => convoy(X, 0), cast: (X) => [snareOf(X.i)], spots: [0], act: (X, M) => roll(X, M, 800) },
  haul: { pre: (X) => convoy(X, 1), lag: 800, cast: (X) => drums(X).map((k, j) => (j ? k : { k, glow: 1 })), act: toque },
  load: { at: "pine", abs: 1, mid: 30, cast: (X) => [N, N, snareOf(X.i)], spots: [-14, 72, -44], async act(X, M) {
    const [a, b] = nicsOf(M), st = X.st, f = st.loadF;
    const go = X.C.hold([[a.a, NF.kneel], [b.a, NF.kneel]], f < 2 ? 2200 : 1000);
    if (f < 2) { await pineTo(X, f + 1); st.loadF = f + 1; }
    await $(go);
    a.st = b.st = NF.stand;
    return roll(X, M, 1200);
  } },
  raise: { at: "pine", abs: 1, mid: 30, cast: (X) => [N, N, ...drums(X, 3)], spots: [-14, 72, -44, -76, -108], onEdge: (X) => { X.st.raised = true; setDecor(X.st.pine, "ang", 0); }, async act(X, M) {
    const { st, run } = X, w = q(st.pine, ".nic-pw"), ns = nicsOf(M), bs = M.filter((m) => m.drum === 2), steps = X.P.rush ? [90, 45, 0] : [90, 60, 30, 0];
    for (let s = 1; s < steps.length; s++) {
      hit(X, bs.length ? bs : drummers(M), 600).catch(() => {});
      ns.forEach((m) => X.C.pose(m.a, NF.up));
      puff(run, X.ax, X.legs[M[0].g].y - 2, { n: 3, spread: 10, colour: PAL.l });
      if (w) run.fx(w, [{ transform: lie(steps[s - 1]) }, { transform: lie(steps[s]) }], { duration: 700, easing: "ease-out", fill: "forwards" });
      await wait(X, 1400);
      ns.forEach((m) => X.C.pose(m.a, NF.stand));
    }
    st.raised = true;
    setDecor(st.pine, "ang", 0); // the trestles go, the lanterns glow
    ns.forEach((m) => X.C.pose(m.a, NF.cheer));
    await roll(X, M, 2000);
    return true;
  } },
  watch: { at: "pine", cast: (X) => [snareOf(X.i)], spots: [-12], async act(X, [m]) {
    const { C, run, P } = X;
    if (P.freezing) { for (let k = 0; k < 3; k++) { await hold(X, [[m.a, 8]], 1200); breath(run, m.a.x + m.a.d * 8, m.a.y - 30); await hit(X, [m], 400); } return true; }
    C.pose(m.a, 9);
    for (let k = 0; k < 3; k++) { zed(X, m); await wait(X, 2500); }
    C.pose(m.a, 8);
    for (let k = 0; k < 2; k++) await hit(X, [m], 500);
    C.pose(m.a, 9);
    await wait(X, 1500);
    C.pose(m.a, 8);
    return true;
  } },
  alvorada: { at: (X) => (BX(X.st.casa) ? "casa" : "pine"), cast: (X) => drums(X, 3).map((k, j) => (j ? k : { k, glow: 1 })), spots: [0, -34, -68], async act(X, M) {
    await roll(X, M, 1800);
    const p = X.st.pile && BX(X.st.pile), m = M[M.length - 1];
    if (p) await hold(X, [[m.a, 8, Math.sign(p.x + 30 - m.a.x) || 1]], 600);
    return true;
  } },
  answer: { at: "pine", cast: (X) => (X.P.day === "2" ? ["velho", "caixaF"] : drums(X, 2)), spots: [-16, 60], place(X, M, legs, g) {
    const o = legs.map((L, h) => h).filter((h) => h !== g && Math.abs(legs[h].x1 - legs[h].x0) >= 80).sort((a, b) => Math.abs(legs[b].x1 - legs[b].x0) - Math.abs(legs[a].x1 - legs[a].x0))[0];
    if (o == null) return;
    const L = legs[o];
    M[1].to = [o, (L.x0 + L.x1) / 2];
    M[1].face = o < g ? legDir(L) : -legDir(L);
    M[0].face = o < g ? -legDir(legs[g]) : legDir(legs[g]);
  }, async act(X, [a, b]) {
    for (let k = 0; k < 2; k++) { await roll(X, [a], 1000); await roll(X, [b], X.P.day === "2" ? 700 : 1000); }
    return roll(X, [a, b], 1200);
  } },
  march: { at: "pine", cast: (X) => drums(X, 3).map((k, j) => (j ? k : { k, glow: 1 })), spots: [-10, -44, -78], act: toque },
  sneak: { at: "pine", cast: (X) => [snareOf(X.i), { k: N, tiptoe: 1, carry: ["bench", 0, 2, 16] }, { k: N, tiptoe: 1, carry: ["pot", 0, 16, 12] }], spots: [-12, 40, 64], lag: 1800, arrive(X, m) {
    if (!m.drum) return;
    m.st = 9; X.C.pose(m.a, 9, m.face);
    snore(X, m);
  }, async act(X, M) {
    const [s, a, b] = M, { C, st, S } = X;
    C.swap(a.a, S.nicolino); C.swap(b.a, S.nicolino);
    await hold(X, [[a.a, NF.stand], [b.a, NF.stand]], 800);
    s.zz = 0;
    await hold(X, [[s.a, 8]], 500);
    C.pose(s.a, 9);
    snore(X, s);
    await hold(X, [[a.a, NF.kneel], [b.a, NF.kneel]], 900);
    a.prop.remove(); b.prop.remove();
    st.piled = true;
    deco(X, "pile", st.pEl, 0.72, 60, 36, (bx) => { bx.el.innerHTML = frameHtml(X.S.pile, bx.data.f, 0, 0); }, { f: X.P.lamps ? 1 : 0 });
    C.swap(a.a, S.nicTip); C.swap(b.a, S.nicTip);
    a.st = b.st = 0;
    await wait(X, 600);
    s.zz = 0;
    return true;
  } },
  pile: { at: "pile", cast: (X) => drums(X, 2), spots: [-34, -66], async act(X, M) {
    await hold(X, M.map((m) => [m.a, 8]), 900);
    await hold(X, [[M[0].a, 6]], 600);
    for (let k = 0; k < 2; k++) { await Promise.all(M.map((m) => hop(X, m))); }
    return roll(X, M, 1200);
  } },
  fitas: { at: "pine", abs: 1, cast: (X) => [N, snareOf(X.i)], spots: [24, -46], async act(X, [n, dr]) {
    const { st, P } = X, d = st.pine;
    if (!d || d.dead) return roll(X, [dr], 1200);
    X.C.pose(n.a, NF.kneel);
    if (st.rib >= 5) await wait(X, 1000);
    while (st.rib < 5 && d.data.lance === "bare") { await wait(X, 700); st.rib++; d.data.rib = st.rib; DECOR.redraw(d); }
    d.data.lance = "full"; d.data.wind = P.wind; DECOR.redraw(d);
    await hold(X, [[n.a, NF.pole]], 1500);
    n.st = NF.stand;
    return roll(X, [dr], 1400);
  } },
  posses: { at: "casa", cast: (X) => [bassOf(X.i), { k: N, carry: ["basket", Math.min(2, X.st.got), 16, 18] }, N], spots: [-52, 2, -26], async act(X, [bs, n]) {
    const { st, S, run, P } = X, b = BX(st.casa);
    await hit(X, [bs], 600);
    X.C.pose(n.a, NF.up, n.face);
    fig(X, MF.lean);
    if (b) {
      const g = frameEl(S.gift, X.i % 3, CW / 2 - S.gift.w / 2, 30);
      b.el.appendChild(g); X.air.add(g);
      await run.fx(g, [{ transform: "translateY(0)" }, { transform: "translateY(14px)", opacity: 1 }, { transform: "translateY(18px)", opacity: 0 }], { duration: 700, fill: "forwards" }).finished.catch(() => {});
      g.remove(); X.air.delete(g);
    }
    fig(X, MF.stand);
    st.got = Math.min(2, st.got + 1);
    setFrame(n.prop, S.basket, st.got);
    await hold(X, [[n.a, NF.kneel]], 400);
    n.st = NF.stand;
    return P.rush ? true : roll(X, [bs], 1400);
  } },
  magusto: { at: "brasa", cast: (X) => [...drums(X, 3), { k: N, carry: ["basket", 2, 16, 18] }], spots: [30, -44, -76, -14], place(X, M) {
    if (X.P.hot) M.forEach((m) => { m.to[1] += 14 * Math.sign(m.to[1] - X.ax); });
  }, async act(X, M) {
    const { run, P, st, S } = X, n = M[3], D = drummers(M), b = BX(st.brasa);
    if (P.wild) return roll(X, D, 1000);
    await hold(X, [[n.a, NF.kneel]], P.hot ? 600 : 1200);
    if (b) puff(run, b.x + 36, b.y + 26, { n: 4, spread: 8, colour: PAL.a, dy: 8 });
    setFrame(n.prop, S.basket, 0);
    n.st = NF.stand; X.C.pose(n.a, NF.stand);
    if (P.rush) return true;
    for (let k = 0; k < 2; k++) {
      if (b) puff(run, b.x + 30 + k * 8, b.y + 26, { n: 1, spread: 2, colour: PAL.b, dy: -4 });
      await hit(X, [D[k % D.length]], 400);
      X.C.pose(D[k % D.length].a, 8);
      await wait(X, 2600);
    }
    return roll(X, D, 1200);
  } },
  pregao: { at: "casa", cast: (X) => [...drums(X, 3), N], spots: [-36, -68, -100, -8], async act(X, M) {
    const { st, run, P, S } = X, el = q(st.casa, ".nic-si"), H = S.scroll.h, D = drummers(M);
    const sc = () => (st.casa ? st.casa.data.sc : 0);
    const unroll = (to, ms) => { const d = st.casa; if (!d || d.dead) return wait(X, ms); const a = d.data.sc; d.data.sc = to; if (el) run.fx(el, [{ transform: `translateY(${a - H}px)` }, { transform: `translateY(${to - H}px)` }], { duration: ms, easing: "steps(8)", fill: "forwards" }); return wait(X, ms); };
    await roll(X, M, 1000);
    await unroll(P.wet ? 26 : 34, 1600);
    for (let k = 0; k < P.flourish; k++) {
      for (let r = 0; r < 3; r++) { fig(X, NF.read + 1); await wait(X, 500); fig(X, NF.read); await wait(X, 400); }
      if (!P.wet) await unroll(sc() + 14, 800);
      await Promise.all(M.map((m) => hop(X, m)));
      await hit(X, D.filter((m) => m.drum === 2).slice(0, 1), 500);
    }
    await unroll(0, 1000);
    M.forEach((m) => m.drum || X.C.pose(m.a, NF.cheer));
    await roll(X, M, 1400);
    return true;
  } },
  macas: { at: "casa", cast: (X) => [snareOf(X.i), { k: N, lance: lanceOf(X.P), tip: 0 }], spots: [-44, 6], async act(X, [dr, n]) {
    const { run, P, S } = X, up = (y) => [n.lance, n.tip].forEach((e) => run.fx(e, [{ transform: `translateY(${y ? 0 : -6}px)` }, { transform: `translateY(${y ? -6 : 0}px)` }], { duration: 600, fill: "forwards" }));
    X.C.pose(n.a, NF.pole, n.face);
    if (!P.rush) await wait(X, 600);
    up(1);
    await wait(X, 700);
    fig(X, MF.lean);
    run.fx(n.tip, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
    await wait(X, 400);
    fig(X, MF.apple);
    await wait(X, P.rush ? 500 : 1000);
    fig(X, MF.lean);
    setFrame(n.tip, S.tip, P.ribbon === "white" ? 2 : 1);
    run.fx(n.tip, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, fill: "forwards" });
    await wait(X, P.rush ? 600 : 1200);
    up(0);
    fig(X, P.rush ? MF.stand : MF.wave);
    await hold(X, [[n.a, NF.cheer]], 800);
    fig(X, MF.stand);
    n.st = NF.pole;
    return roll(X, [dr], 1200);
  } },
  entrega: { at: "casa", cast: (X) => [{ k: N, lance: X.st.given ? null : "lanca" }, ...drums(X, 2)], spots: [6, -42, -74], async act(X, M) {
    const [n, ...D] = M, { C, st, P } = X;
    if (n.lance) {
      await hold(X, [[n.a, NF.up]], 700);
      n.lance.remove();
      st.given = true;
      setCasa(X, { given: true, lsp: "lanca", wind: P.wind });
    }
    fig(X, MF.wave);
    for (const m of D) { C.pose(m.a, 8); mark(X, m, 1); await wait(X, 500); }
    await hold(X, [[n.a, NF.stand]], 600);
    fig(X, MF.stand);
    if (P.cell !== 3) return true;
    setCasa(X, { figK: null });
    const g = M[0].g, L = X.legs[g], mo = mk(X, "moca");
    mo.st = MF.stand;
    if (!(await C.drop(mo.a, L, onLeg(L, n.a.x + n.face * 26), -n.face))) return false;
    mo.g = g;
    if (!(await dance(X, n, mo, 1))) return false;
    X.more.push(safe(() => walkOff(C, X.legs, mo)));
    return true;
  } },
  baile: { at: "casa", cast: (X) => [N, "moca", snareOf(X.i)], spots: [-12, 14, -60], async act(X, M) {
    const [n, mo, dr] = M;
    n.face = 1; mo.face = -1;
    if (n.a.x > mo.a.x) { n.face = -1; mo.face = 1; }
    X.C.pose(n.a, NF.stand, n.face); X.C.pose(mo.a, MF.stand, mo.face);
    const t = safe(() => dance(X, n, mo, X.P.rush ? 1 : 2));
    for (let k = 0; k < (X.P.rush ? 4 : 8) && !X.C.halted; k++) { if (k % 2) mark(X, dr, 1); await X.C.wait(1000); }
    if (!(await t)) return false;
    X.C.pose(dr.a, 8);
    return true;
  } },
};
// The pair dances: steps every 500 ms, circling a 30 px ring, then bows.
async function dance(X, n, mo, rounds) {
  const { C } = X, cx = (n.a.x + mo.a.x) / 2, y = n.a.y, ms = 4000 * rounds;
  const ring = (a, ph) => Array.from({ length: 8 * rounds + 1 }, (_, k) => { const t = ph + (k / 8) * 2 * Math.PI; return C.at(a, cx + 15 * Math.cos(t), y - 3 + 3 * Math.sin(t)); });
  const sx = [n.a.x, mo.a.x];
  await Promise.all([C.hold([[n.a, [NF.dance, NF.dance + 1]], [mo.a, [MF.dance, MF.dance + 1]]], ms, 500), C.move(n.a.el, ring(n.a, n.a.x < cx ? Math.PI : 0), ms, "linear"), C.move(mo.a.el, ring(mo.a, mo.a.x < cx ? Math.PI : 0), ms, "linear")]).then((r) => $(r.every(Boolean)));
  C.place(n.a, sx[0], y); C.place(mo.a, sx[1], y);
  await hold(X, [[n.a, NF.kneel, n.face], [mo.a, MF.lean, mo.face]], 700);
  n.st = NF.stand; mo.st = MF.stand;
  return true;
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.nic || (run.nic = { i: 0, side: -1, rib: 0, got: 0, loadF: 0 });
  const i = st.i++, P = plan(ctx, i), side = (st.side = -st.side);
  if (!(await run.settle(1500))) return;
  const X = { run, ctx, S, st, P, i, side, look: LOOKS.of(ctx) };
  setup(X);
  await stage(X, SC[P.opener && !st.raised ? P.opener : P.scene]);
  await run.sleep(800);
}

defineSeason({
  id: "nicolinas-pt",
  name: "Nicolinas",
  since: "0.2.8",
  about: "The students of Guimarães keep their own festival for Saint Nicholas. Thousands with drums follow a tall pine trunk pulled by oxen; later boys lift apples on lances to balconies.",
  cultures: ["portugal"],
  date: DATE.fixed(11, 29, 12, 7),
  region: "Guimarães",
  // nine main days, a number each; nothing before the pine or after the ball
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy" },
    caps: true,
    actor: { name: "a drummer", select: '[data-sf-actor="drummer"]' },
  },
  internals: { ART, sprites, NF, MF, TABLE, SCENES: Object.keys(SC), cell, secretDay, sceneOf, plan, lineup, walkers, dressOf, isDrum, BRASA, SCROLL },
});
} // end of the show's own code
}

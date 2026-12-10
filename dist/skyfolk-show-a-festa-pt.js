// Skyfolk 0.3.0, show file "a-festa-pt": built from src/seasons/a-festa-pt.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "a-festa-pt";
export const helpers = ["route","tiles"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, actorAt, blank, blankCost, bob, boxesOf, cardLeg, cast, castPass, cell, defineSeason, edgeStrip, fadeFrame, fadeIn, fadeOut, firstBox, follow, fr, frameHtml, glowHtml, grid, groupPass, hl, lazyArt, legDir, legOnCard, line, nod, onActor, onLeg, out, ownCard, pen, pickCard, px, rise, route, routeVia, safe, setDecor, setFrame, shadesOn, shown, skyLook, snowTop, spotNeed, stretchLeg, tilesHtml, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// a-festa-pt: A Festa (Madeira, 24–26 Dec; 22–24 Dec before dawn: cocoa, biscuits, a small guitar and castanets on the church steps; 23 Dec night: the market stall of tangerines and flowers under a string of lights; the stepped nativity at home with its wheat, fruit and two oil lamps, the small Child still on the top step; 26–28 Dec: visits with a covered dish from house to house; steady lamps only, no fireworks, no mass, no clergy)

// ---- art
const AF_PAL = {
  ...PAL, O: "#f08a1c", Q: "#c96a10", G: "#6fae3a", D: "#2f6b3a", M: "#7a9a4a", W: "#f4f1e8", Z: "#3b3a40", T: "#b8623a", t: "#8a4526",
  C: "#5a3420", K: "#c9a063", F: "#ffd98a", f: "#fff2c4", A: "#9a968e", H: "#e6e2da", i: "#d84a8a",
};
const pal = (o) => ({ ...AF_PAL, ...o });
const HOMEM_A = pal({ N: PAL.k, P: "#2f6b3a", R: "#2f6b3a", J: PAL.y, L: PAL.b });
const HOMEM_B = pal({ N: PAL.b, P: PAL.u, R: "#f4f1e8", J: "#f4f1e8", L: "#4a4040" });
const HOMEM_C = pal({ N: "#9a968e", P: PAL.b, R: PAL.b, J: PAL.g, L: "#4a4040" });
const MULHER_A = pal({ N: PAL.a, P: PAL.u, R: PAL.u, J: "#f4f1e8", L: PAL.k });
const MULHER_B = pal({ N: "#9a968e", P: PAL.k, R: PAL.k, J: "#6fae3a", L: PAL.k });
const KID_P = pal({ N: PAL.k, P: PAL.y, R: PAL.y, J: PAL.y, L: PAL.u });

// Arms: a path from the near shoulder, sleeve pixels then the hand (last).
const ARMS = {
  side: [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4]], kside: [[1, 0], [1, 1], [1, 2], [1, 3]],
  carry: [[1, 1], [2, 2], [3, 2], [4, 2]], low: [[1, 0], [2, 1], [2, 2], [2, 3], [2, 4], [2, 5]],
  up: [[1, 0], [2, -1], [2, -2], [2, -3], [2, -4], [2, -5], [2, -6]], play: [[1, 1], [0, 2], [-1, 2], [-2, 2]], strum: [[1, 1], [0, 2], [-1, 3], [-2, 3]],
  chin: [[1, 1], [2, 0], [2, -1], [2, -2]], chest: [[1, 1], [2, 2], [3, 2]], reach: [[1, 0], [2, -1], [3, -2], [4, -3]],
  sky: [[1, 0], [2, 0], [3, -1], [4, -2]], apart: [[1, 0], [2, 0], [3, 0], [4, -1]], shut: [[1, 1], [2, 1], [3, 1]],
  out: [[1, 0], [2, -1], [3, -1]], yawn: [[1, 0], [1, -1], [0, -2], [-2, -3]], knees: [[1, 1], [2, 2], [2, 3]], behind: [],
};
const FAR = { out: [[-6, 0], [-7, -1], [-8, -1]], apart: [[1, 2], [2, 3], [3, 3], [4, 3]], behind: [[-6, 1], [-6, 2], [-6, 3]] };
function arms(g, sx, sy, arm) {
  let hand = null;
  for (const path of [FAR[arm], ARMS[arm]]) if (path) path.forEach(([dx, dy], i) => { px(g, sx + dx, sy + dy, i === path.length - 1 ? "s" : "R"); if (path === ARMS[arm] && i === path.length - 1) hand = [sx + dx, sy + dy]; });
  return hand;
}
// A grown-up facing right: o.w a woman (21 rows), dy bent over, legs [a, b] | "tuck", up (head tipped up), arm.
function adult(o = {}) {
  const w = !!o.w, g = grid(14, w ? 21 : 22), [P, H] = pen(g), dy = o.dy || 0;
  if (w) { H(2, 4, 1 + dy, "N"); H(3, 4, 2 + dy, "N"); H(5, 9, 1 + dy, "N"); P(4, 3 + dy, "N"); P(4, 4 + dy, "N"); }
  else { H(5, 9, dy, "N"); H(4, 10, 1 + dy, "N"); P(11, 1 + dy, "N"); P(4, 2 + dy, "N"); P(4, 3 + dy, "N"); }
  for (let y = 2; y <= 6; y++) H(5, 10, y + dy, "s");
  const ey = (o.up ? 2 : 3) + dy;
  P(8, ey, "k"); P(10, ey, "k");
  if (w) { for (let y = 7 + dy; y <= 9 + dy; y++) H(3, 10, y, "J"); for (let y = 10 + dy; y <= 13; y++) H(4, 9, y, "P"); for (let y = 14; y <= 18; y++) H(3, 10, y, "L"); }
  else { H(6, 9, 7 + dy, "J"); for (let y = 8 + dy; y <= 14; y++) H(4, 9, y, "P"); }
  const lg = o.legs || [0, 0];
  if (w) { if (lg === "tuck") H(5, 8, 19, "k"); else { const [a, b] = lg; P(5 + a, 19, "k"); P(8 + b, 19, "k"); H(4 + a, 5 + a, 20, "a"); H(8 + b, 9 + b, 20, "a"); } }
  else if (lg === "tuck") { H(5, 9, 15, "L"); H(5, 6, 16, "L"); H(8, 9, 16, "L"); H(4, 6, 17, "a"); H(8, 10, 17, "a"); }
  else {
    const [a, b] = lg;
    for (let y = 15; y <= 20; y++) { const t = (y - 15) / 5, A = Math.round(a * t), B = Math.round(b * t); H(5 + A, 6 + A, y, "L"); H(8 + B, 9 + B, y, "L"); }
    H(5 + a, 7 + a, 21, "a"); H(8 + b, 10 + b, 21, "a");
  }
  const hand = arms(g, 9, 8 + dy, o.arm || "side");
  return { rows: out(g), eye: dy ? null : ey, hand };
}
function child(o = {}) {
  const g = grid(12, 17), [P, H] = pen(g), dy = o.sit ? 4 : 0;
  H(3, 8, dy, "N"); H(2, 9, 1 + dy, "N"); P(2, 2 + dy, "N"); P(9, 2 + dy, "N");
  for (let y = 2; y <= 5; y++) H(3, 8, y + dy, "s");
  const ey = (o.up ? 2 : 3) + dy;
  P(6, ey, "k"); P(8, ey, "k");
  if (o.arm === "yawn") { H(7, 8, 4, "k"); H(7, 8, 5, "k"); }
  for (let y = 6 + dy; y <= 10 + dy && y <= 14; y++) H(3, 8, y, "P");
  if (o.sit) { H(3, 10, 15, "L"); H(9, 10, 14, "L"); P(10, 15, "s"); H(9, 11, 16, "a"); }
  else {
    H(3, 8, 11, "L"); H(3, 8, 12, "L");
    const lg = o.legs || [0, 0];
    if (lg === "tuck") { H(4, 5, 13, "s"); H(7, 8, 13, "s"); H(3, 5, 14, "a"); H(7, 9, 14, "a"); }
    else { const [a, b] = lg; for (let y = 13; y <= 15; y++) { const t = (y - 13) / 2; P(4 + Math.round(a * t), y, "s"); P(7 + Math.round(b * t), y, "s"); } H(3 + a, 5 + a, 16, "a"); H(6 + b, 8 + b, 16, "a"); }
  }
  const hand = arms(g, 8, 6 + dy, o.arm || "kside");
  return { rows: out(g), eye: o.arm === "yawn" ? null : ey, hand };
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
const walk4 = (arm) => W4.map((legs) => ({ legs, arm }));
const BASE = (arm) => [...walk4(arm), { legs: "tuck", arm: "out" }, { legs: [-2, 2], arm: "out" }, { arm }];
const sheet = (fn, list) => { const s = list.map(fn); return { frames: s.map((q) => q.rows), eyes: s.map((q) => q.eye), hands: s.map((q) => q.hand) }; };
// homem: 6 stand, 7 carry, 8 bend, 9 arm up, 10-11 play, 12 mug at the chin, 13 sky look
const HOMEM = sheet(adult, [...BASE("side"), { arm: "carry" }, { dy: 4, arm: "low" }, { arm: "up" }, { arm: "play" }, { arm: "strum" }, { arm: "chin" }, { up: 1, arm: "sky" }]);
// mulher: 6 stand, 7 carry, 8-9 mug at chest, chin, 10 bend, 11 reach, 12-13 castanets, 14 sky look
const MULHER = sheet((o) => adult({ ...o, w: 1 }), [...BASE("side"), { arm: "carry" }, { arm: "chest" }, { arm: "chin" }, { dy: 4, arm: "low" }, { arm: "reach" }, { arm: "apart" }, { arm: "shut" }, { up: 1, arm: "sky" }]);
// crianca: 6 stand, 7 mug, 8-9 hop, 10 looking, 11 arm up, 12 yawn, 13 seated with the mug
const KID = sheet(child, [...BASE("kside"), { arm: "chin" }, { legs: [-2, 0], arm: "out" }, { legs: [0, 2], arm: "out" }, { up: 1, arm: "behind" }, { up: 1, arm: "up" }, { arm: "yawn" }, { sit: 1, arm: "knees" }]);
const SHEETS = { homem: HOMEM, mulher: MULHER, crianca: KID };
const POSE = {
  homem: { carry: 7, bend: 8, sky: 13, mug: 7, lift: 12, take: 12 },
  mulher: { carry: 7, bend: 10, sky: 14, mug: 8, lift: 9, cast: [12, 13], take: 11 },
  crianca: { carry: 7, bend: 11, sky: 10, mug: 13, lift: 7, hop: [8, 9], take: 11 },
};
const HELD = { homem: [7, 12], mulher: [7, 8, 9, 12, 13], crianca: [7, 13] };

// props
const flipV = (f) => [...f].reverse();
const BRAG0 = ["..........kk", ".........b..", ".KKK...bb...", "KKCKKbb.....", ".KKK........"];
const PROPS = {
  caneca: [["CCC.", "WWWA", "WWWA", "WWW."]],
  vapor: [["..H", ".H.", ".H.", "A.."]],
  panela: [["....t....", "..ttttt..", ".TTTTTTT.", "tTTTTTTTt", ".TTtTTTT.", ".TTTTTTt.", "..ttttt.."]],
  prato: ["..KK.KK..|.KCKKKCK.", ".........|.KCK.KCK.", ".........|...KCK...", ".........|..C....C."].map((t) => [...t.split("|"), "WWWWWWWWW", ".AAAAAAA."]),
  braguinha: [BRAG0, flipV(BRAG0)],
  castanholas: [["a...a", "aa.aa", "....."], [".a.a.", "aaaaa", "....."]],
  nota: [["..nk.", "..nkk", "..nk.", ".nnk.", "nkkk.", "nkkn."], ["nkkkk", "nk..k", "nk..k", "nk.nk", "kknkk", "kk.kk"]],
  ramo: [[".r.i..", "iyDnr.", ".DiDy.", "..DD..", "..WW..", "..DD..", "..DD..", "...D..", "......"]],
  cesto: [".K....K.|KKKKKKKK", ".KOQ.OK.|KQOOQOOK"].map((t) => ["..K..K..", ...t.split("|"), "KCKCKCKC", "CKCKCKCK", ".KCKCKC.", "..KKKK.."]),
  caixa: [".OOQOOQOO.", ".GGDGGDGG."].map((t) => ["..D...D...", t, "llllllllll", "lbllbllbll", "llllllllll", "lbbbbbbbbl"]),
  travessa: [["....W....", "...WAW...", ".WWWWWWW.", "WWAWWWAWW", "TTTTTTTTT", ".ttttttt."]],
  galheta: [[".A.", ".K.", "KKK", "KKK", "KKK"]],
  tangerina: [[".D.", "OOO", ".Q."]],
};
PROPS.ramo.push(flipV(PROPS.ramo[0]));

// decorations
// The stepped nativity (29 × 30): the table, three steps, the arch; frames 0 greens unlit, 1 greens lit, 2 dressed unlit, 3 dressed lit.
const LAP_W = 29, TOP = 4, CHILD = { x: 13, y: 9 - TOP, w: 3, h: 5 }, WICKS = [[4, 19 - TOP], [24, 19 - TOP]];
function lapinha(f) {
  const g = grid(LAP_W, 34), [P, H] = pen(g), lit = f % 2 === 1, dressed = f >= 2;
  for (let y = 26; y <= 30; y++) H(1, 27, y, y === 30 ? "u" : "W");
  for (let x = 1; x <= 27; x += 2) P(x, 30, "W");
  H(1, 2, 26, "M"); H(26, 27, 26, "M");
  for (let y = 31; y <= 33; y++) { P(2, y, "b"); P(26, y, "b"); }
  [[3, 25, 22], [6, 22, 18], [9, 19, 14]].forEach(([a, b, y0]) => { for (let y = y0; y < y0 + 4; y++) H(a, b, y, y === y0 + 3 ? "A" : "W"); });
  // the arch: a wicker hoop wound with green, springing from the table's ends
  for (let k = 0; k <= 120; k++) {
    const t = (Math.PI * k) / 120, x = Math.round(14 + 13 * Math.cos(t)), y = Math.round(25 - 20 * Math.sin(t));
    P(x, y, k % 12 === 6 ? "C" : "K");
    if (k % 6 === 3) P(Math.round(14 + 14 * Math.cos(t)), Math.round(25 - 21 * Math.sin(t)), "D");
  }
  // lowest step: two lamps, maize, the shepherd and the sheep
  for (const [wx, w0] of WICKS) { const wy = w0 + TOP; H(wx - 1, wx + 1, wy + 1, "T"); H(wx - 1, wx + 1, wy + 2, "t"); P(wx, wy, lit ? "F" : "C"); if (lit) P(wx, wy - 1, "f"); }
  for (const x0 of [7, 18]) { H(x0, x0 + 3, 20, "y"); H(x0, x0 + 3, 21, "K"); }
  H(11, 12, 18, "t"); for (let y = 19; y <= 21; y++) H(11, 12, y, "T");
  H(15, 17, 19, "W"); H(14, 15, 18, "W"); P(15, 20, "W"); P(16, 20, "W"); P(15, 21, "k"); P(17, 21, "k");
  // middle step: three saucers of green wheat
  for (const x0 of [6, 13, 20]) { H(x0, x0 + 2, 17, "T"); for (let y = 15; y <= 16; y++) H(x0, x0 + 2, y, (x0 + y) % 3 ? "G" : "D"); }
  // top step: a saucer of wheat at each end, the Child in the middle
  for (const x0 of [9, 17]) { H(x0, x0 + 2, 13, "T"); H(x0, x0 + 2, 12, "G"); H(x0, x0 + 2, 11, "G"); P(x0 + 1, 11, "D"); }
  H(13, 15, 9, "b"); H(13, 15, 10, "s"); for (let y = 11; y <= 13; y++) { H(13, 14, y, "W"); P(15, y, "A"); }
  if (dressed) {
    for (const [k, c] of [[10, "r"], [22, "i"], [34, "y"], [46, "n"], [74, "i"], [86, "r"], [98, "y"], [110, "n"]]) { const t = (Math.PI * k) / 120; P(Math.round(14 + 14 * Math.cos(t)), Math.round(25 - 21 * Math.sin(t)), c); }
    for (const x of [9, 11, 16, 18]) { H(x, x + 1, 16, "O"); H(x, x + 1, 17, x % 2 ? "O" : "Q"); }
  }
  return out(g).slice(TOP);
}
const LAPINHA = [0, 1, 2, 3].map(lapinha);
// The church front (40 × 36): whitewash, dark stone trim, a side tower, an open doorway (frame 1 lit), a small cross, three steps.
const DOOR = 14.5;
function church(lit) {
  const g = grid(40, 36), [P, H] = pen(g);
  H(14, 15, 0, "Z"); H(13, 16, 1, "Z"); for (let y = 2; y <= 4; y++) H(14, 15, y, "Z");
  for (let y = 5; y <= 29; y++) {
    const half = y < 14 ? Math.round(((y - 5) * 11) / 9) : 11, a = Math.max(4, 14 - half), b = Math.min(25, 15 + half);
    for (let x = a; x <= b; x++) P(x, y, (x === a || x === b) ? "Z" : "W");
  }
  for (let y = 14; y <= 17; y++) H(13, 16, y, y === 14 || y === 17 ? "Z" : "v"); P(13, 15, "Z"); P(13, 16, "Z"); P(16, 15, "Z"); P(16, 16, "Z"); P(13, 14, "W"); P(16, 14, "W"); P(13, 17, "W"); P(16, 17, "W");
  H(12, 17, 19, "Z"); P(11, 20, "Z"); P(18, 20, "Z");
  for (let y = 20; y <= 29; y++) { P(11, y, "Z"); P(18, y, "Z"); H(12, 17, y, lit ? (y > 20 ? "F" : "f") : "a"); if (lit) H(14, 15, y, "f"); }
  P(12, 20, "Z"); P(17, 20, "Z");
  for (let y = 7; y <= 29; y++) H(26, 34, y, y === 7 ? "Z" : "W"), P(26, y, "Z"), P(34, y, "Z");
  [[30, 30], [29, 31], [27, 33], [26, 34]].forEach(([a, b], i) => H(a, b, 3 + i, i % 2 ? "t" : "T"));
  for (let y = 9; y <= 14; y++) H(28, 32, y, y === 9 || y === 14 ? "Z" : "a"), P(28, y, "Z"), P(32, y, "Z");
  [[4, 35, 30], [2, 37, 32], [0, 39, 34]].forEach(([a, b, y]) => { H(a, b, y, "A"); H(a, b, y + 1, "Z"); });
  return out(g);
}
const IGREJA = [church(0), church(1)];
// The market stall (34 × 26): 0 bare, 1 the first crates, 2 heaped, 3 half sold, 4 nearly bare.
function crate(g, x0, y0, c) { hl(g, x0 + 1, x0 + 8, y0, c); hl(g, x0, x0 + 9, y0 + 1, "l"); hl(g, x0, x0 + 9, y0 + 2, "b"); hl(g, x0, x0 + 9, y0 + 3, "l"); }
function heap(g, x0, x1, top, c) { for (let y = top; y <= 14; y++) { const k = Math.round(((y - top + 1) * (x1 - x0)) / (2 * (15 - top))); for (let x = Math.round((x0 + x1) / 2) - k; x <= Math.round((x0 + x1) / 2) + k; x++) px(g, x, y, c === "O" ? ((x + y) % 4 ? "O" : "Q") : (x + y) % 3 ? "G" : "D"); } }
function bucket(g, x0, full) {
  for (let y = 21; y <= 25; y++) hl(g, x0, x0 + 4, y, y === 21 ? "Z" : "A");
  if (full) ["r", "i", "y", "n", "i"].forEach((c, i) => { for (let y = 17; y <= 20; y++) px(g, x0 + i, y - (i % 2), "D"); px(g, x0 + i, 16 - (i % 2), c); });
}
function stall(f) {
  const g = grid(34, 26), [P, H] = pen(g);
  for (let x = 0; x < 34; x++) { const c = Math.floor(x / 3) % 2 ? "G" : "W"; for (let y = 0; y < 4; y++) P(x, y, c); if (x % 3 !== 2) P(x, 4, c); }
  for (let y = 5; y < 26; y++) { P(1, y, "b"); P(32, y, "b"); }
  H(3, 30, 15, "b"); H(3, 30, 16, "a");
  for (let y = 17; y < 26; y++) { const k = Math.floor((y - 17) / 3); for (const c of [8, 25]) { P(c - k, y, "a"); P(c + 1 + k, y, "a"); } }
  if (f === 1) { crate(g, 5, 11, "O"); crate(g, 19, 18, "O"); crate(g, 19, 22, "O"); }
  if (f === 2 || f === 3) {
    heap(g, 3, 16, f === 2 ? 9 : 12, "O"); heap(g, 17, 30, f === 2 ? 10 : 13, "G");
    bucket(g, 7, 1); if (f === 2) { bucket(g, 21, 1); H(16, 17, 5, "b"); P(16, 6, "D"); P(17, 6, "D"); P(16, 7, "r"); P(17, 7, "i"); }
  }
  if (f === 4) { H(5, 6, 14, "O"); P(9, 14, "Q"); bucket(g, 7, 0); crate(g, 18, 7, "l"); crate(g, 18, 11, "l"); }
  return out(g);
}
const BARRACA = [0, 1, 2, 3, 4].map(stall);
// The string of lights (a tile 32 × 22, ring off): a post, a sagging wire, three bulbs; frame 1 lit.
const WIRE = (x) => 1 + Math.round(3 * Math.sin((Math.PI * x) / 32));
function lights(lit) {
  const g = grid(32, 22);
  for (let y = 0; y < 22; y++) px(g, 0, y, "b");
  for (let x = 1; x < 32; x++) px(g, x, WIRE(x), "A");
  for (const bx of [7, 15, 23]) { const y = WIRE(bx) + 1; px(g, bx, y, "Z"); px(g, bx + 1, y, "Z"); hl(g, bx, bx + 1, y + 1, lit ? "F" : "A"); hl(g, bx, bx + 1, y + 2, lit ? "F" : "A"); if (lit) px(g, bx, y + 1, "f"); }
  return out(g);
}
const LUZES = [lights(0), lights(1)];

const art = (frames, o) => ({ frames, pal: AF_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const shades = (sh, skip, x0) => over(shadesOn(sh.frames, (g, i) => (i === skip ? null : [sh.eyes[i], x0, x0 + 3])));
const ART = {
  homemA: art(HOMEM.frames, { pal: HOMEM_A }), homemB: art(HOMEM.frames, { pal: HOMEM_B }), homemC: art(HOMEM.frames, { pal: HOMEM_C }),
  mulherA: art(MULHER.frames, { pal: MULHER_A }), mulherB: art(MULHER.frames, { pal: MULHER_B }), crianca: art(KID.frames, { pal: KID_P }),
  homemSnow: over(snowTop(HOMEM.frames, { rel: true })), mulherSnow: over(snowTop(MULHER.frames, { rel: true })), criancaSnow: over(snowTop(KID.frames, { rel: true })),
  homemShades: shades(HOMEM, 8, 7), mulherShades: shades(MULHER, 10, 7), criancaShades: shades(KID, 12, 5),
  ...Object.fromEntries(Object.entries(PROPS).map(([k, f]) => [k, k === "vapor" ? over(f) : art(f)])),
  lapinha: art(LAPINHA), igreja: art(IGREJA), barraca: art(BARRACA), luzes: over(LUZES),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const dayKey = (ctx) => {
  const i = ctx.dayIndex || 0;
  if (ctx.part === "lead") return ctx.daysToDay === 1 || (ctx.daysToDay == null && i >= 1) ? "lead1" : "lead0";
  if (ctx.part === "after") return ctx.daysFromDay === 2 || (ctx.daysFromDay == null && i >= 1) ? "after1" : "after0";
  return ["day0", "day1", "day2"][Math.min(2, i)];
};
const TABLE = {
  lead0: [["caminho", "cacau"], "cacau", ["regresso", "cuidar"], "montar", "montar", "serao"],
  lead1: [["caminho", "cacau"], "cacau", ["regresso", "montar"], "mercado", "mercado", "mercado"],
  day0: [["mercado", "cacau"], "cacau", ["regresso", "enfeitar"], ["enfeitar", "cuidar"], "acender", "serao"],
  day1: ["vigia", "espreitar", "festa", "festa", "acender", "serao"],
  day2: ["vigia", "sair", "visita", "visita", "visita", ["visita", "serao"]],
  after0: ["vigia", "sair", "visita", "visita", "acender", "serao"],
  after1: ["vigia", "cuidar", "visita", "visita", "visita", ["visita", "serao"]],
};
const ORDER = Object.keys(TABLE);
const sceneOf = (ctx, seq = 0) => { const v = TABLE[dayKey(ctx)][cell(ctx)]; return Array.isArray(v) ? v[(seq | 0) % 2 ? 1 : 0] : v; };
const HOME = { caminho: "adro", cacau: "adro", cuidar: "casa", montar: "feira", mercado: "feira", enfeitar: "casa", acender: "casa", serao: "casa", vigia: "casa", espreitar: "casa", festa: "casa", visita: "casa2" };
const idx = (ctx) => ORDER.indexOf(dayKey(ctx)) * 6 + cell(ctx); // a running index over the window: date, then cell
function standing(ctx) {
  const k = dayKey(ctx), n = idx(ctx), s = ["lapinha"];
  if (k === "lead0" || k === "lead1" || k === "day0") s.push("adro");
  if (n >= 3 && n <= 14) s.push("luzes", "barraca");
  if (k === "day2" || k === "after0" || k === "after1") s.push("lapinha2");
  return s;
}
const lapinhaAt = (ctx) => (idx(ctx) >= 14 ? 2 : 0) + (ctx.phase === "dusk" || ctx.phase === "night" || ctx.family === "fog" ? 1 : 0);
const STALL = { lead0: [null, null, null, 0, 1, 1], lead1: [1, 1, 1, 2, 2, 2], day0: [3, 4, 4, null, null, null] };
function stallAt(ctx, st = {}) {
  const k = dayKey(ctx), c = cell(ctx), v = STALL[k] ? STALL[k][c] : null;
  if (k === "lead0" && c === 3 && st.crate) return 1;
  if (k === "lead1" && c === 2 && st.carry) return 2;
  return v;
}
const lightsOn = (ctx) => ctx.phase === "dusk" || ctx.phase === "night" || ctx.family === "fog";
const doorLit = (ctx) => (ctx.phase === "night" || ctx.phase === "dawn" || ctx.family === "fog" ? 1 : 0);
const plateAt = (ctx) => ({ after0: 1, after1: 2 })[dayKey(ctx)] || 0;
const STEPS = [18, 34, 50];
// Places on the steps, px from the door's centre line (never in the doorway).
function stepSpots(n, wet = false, close = 0) {
  const d = (wet ? STEPS.slice(0, 2) : STEPS).map((v, i) => v - close * i), outp = [];
  for (const v of d) outp.push(-v, v);
  return outp.slice(0, n);
}
function plan(ctx, seq = 0) {
  seq = Number.isInteger(seq) && seq >= 0 ? seq : 0;
  const f = ctx.family, b = ctx.band, wet = f === "rain" || f === "storm", wild = f === "storm" || f === "exceptional", key = dayKey(ctx), scene = sceneOf(ctx, seq);
  const n = { lead0: 3, lead1: 4, day0: 5 }[key] || 3;
  return {
    scene, key, late: scene === "mercado" && key === "day0", wet, wild,
    tune: wild ? 3000 : 5000 + (seq % 4) * 1000, slung: wet, strum: !wet,
    steam: b === "hot" ? 0 : b === "freezing" || b === "cold" ? 900 : 1600, steamFor: b === "warm" ? 3000 : 1e9,
    together: b === "freezing", close: b === "freezing" ? 4 : 0, n: wet ? n - 1 : n,
    look: skyLook(ctx), lookMs: f === "cloudy" ? 1000 : 2000, dance: !wild, shoppers: wild || wet || scene === "mercado" && key === "day0" ? 1 : 2,
    hang: !wild, fan: b === "hot", heads: windOf(ctx) === 0 ? 1 : 0, drift: [0, 3, 8, 12][windOf(ctx)],
    lap: lapinhaAt(ctx), lights: lightsOn(ctx), door: doorLit(ctx), plate: plateAt(ctx), stand: standing(ctx),
    dish: key !== "after0", stops: key === "after0" ? 1 : 2, slip: !!LOOKS.of(ctx).slip,
  };
}

// ---- decorations: frames change by a 2 s cross-fade (fadeFrame), never a cut
const layer = (sp, f, glows) => `<div class="af-a" style="position:absolute;inset:0">${frameHtml(sp, f, 0, 0)}${glows(f)}</div>`;
function deco(run, st, key, el, sp, f, o = {}) {
  const glows = o.glows || (() => "");
  return (st.d[key] = run.decorate({
    id: key, zone: "centre-top", at: 0.5, w: sp.w, h: sp.h, inset: 4, sink: 2, data: { f, ...(o.data || {}) },
    pick: (cs) => cs.filter((c) => c.el === el), grow: fadeIn, leave: fadeOut, keep: () => standing(run.ctx()).includes(key),
    draw: (box) => { const D = box.data; box.el.innerHTML = layer(sp, D.f, glows) + (o.more ? o.more(box) : ""); },
  }));
}
const lapGlows = (f) => (f % 2 ? WICKS.map(([x, y]) => glowHtml(22, (x + 1) * 2 + 1, (y + 1) * 2 + 1)).join("") : "");
function strip(run, st, el, S, lit) {
  const sp = S.luzes;
  return (st.d.luzes = edgeStrip(run, "luzes", {
    h: sp.h, inset: 4, sink: 3, data: { lit: lit ? 1 : 0 }, pick: (cs) => cs.filter((c) => c.el === el), sprite: () => sp, frames: () => 0,
    keep: () => standing(run.ctx()).includes("luzes"), leave: fadeOut,
    drawn: (box) => {
      let g = "";
      for (let x = 0; x < box.w; x += sp.w) if (x + 40 <= box.w) g += glowHtml(26, x + 32, box.h - sp.h + (WIRE(16) + 3) * 2);
      box.el.insertAdjacentHTML("beforeend", `<div class="af-lit" style="position:absolute;inset:0;opacity:${box.data.lit}">${tilesHtml(sp, 1, box.w, 0, box.h - sp.h)}${g}</div>`);
    },
  }));
}
async function lightUp(run, st, ms = 3000, on = 1) {
  const d = st.d.luzes;
  if (!d || d.dead || d.data.lit === on) return true;
  const b = firstBox(d), el = b && b.el.querySelector(".af-lit");
  if (el) await run.fx(el, [{ opacity: 1 - on }, { opacity: on }], { duration: ms, easing: "ease-in-out", fill: "forwards" }).finished.catch(() => {});
  setDecor(d, "lit", on);
  return !run.dead;
}
// The cards: once per window, the current scene's home first. Each prefers
// a card with a blank spot above it for what stands there (spot: the
// nativity, the church, the stall; #81); a nativity never goes on a card
// with a short card right above it, which it would rise past (the walkers
// on that card's top would cross the Child), unless no other card fits.
// The second nativity prefers a card beside the first one's, not above or
// under it: the visits' walk from one to the other would pass over a Child.
// A card with a blank spot comes before both preferences.
const WIDE = { casa: [180, 110], casa2: [180, 110], adro: [150, 150], feira: [280, 150] };
const SPOT = { casa: "lapinha", casa2: "lapinha", adro: "igreja", feira: "barraca" };
const risesPast = (c, all, up) => all.some((a) => a.el !== c.el && a.top < c.top && a.top > c.top - up - 4 && Math.min(a.r, c.r) - Math.max(a.l, c.l) > 8);
function pickCards(run, st, scene, S) {
  const all = DECOR.forDecor(run.owner), own = ownCard(run), avoid = Object.values(st.cards);
  for (const k of new Set([HOME[scene] || "casa", "casa", "adro", "feira", "casa2"])) {
    if (st.cards[k]) continue;
    const sp = S[SPOT[k]], spot = { zone: "centre-top", w: sp.w, h: sp.h, inset: 4, sink: 2 }, o = { room: { feira: 64, adro: 78 }[k] || 66, own, avoid, spot }, [w, w0] = WIDE[k];
    const lap = SPOT[k] === "lapinha", other = lap && all.find((c) => c.el === st.cards[k === "casa" ? "casa2" : "casa"]);
    const ok = lap ? all.filter((c) => !risesPast(c, all, sp.h - 2)) : all, apart = other ? ok.filter((c) => c.r <= other.l || c.l >= other.r) : ok;
    const tries = [[apart, w], [apart, w0], [ok, w], [ok, w0], [all, w], [all, w0]], need = spotNeed(spot);
    const blank = (c) => c && !blankCost(c, need) ? c : null; // a blank spot comes before the other preferences
    const c = tries.reduce((f, [L, ww]) => f || blank(pickCard(L, ww, o)), null) || tries.reduce((f, [L, ww]) => f || pickCard(L, ww, o), null);
    if (c) { st.cards[k] = c.el; avoid.push(c.el); }
  }
}
function setup(run, S, ctx, P, st) {
  pickCards(run, st, P.scene, S);
  const live = (k) => st.d[k] && !st.d[k].dead, C = st.cards, stand = P.stand;
  let lap = P.lap;
  if ((P.scene === "enfeitar" || (P.key === "day0" && ctx.phase === "morning")) && !st.dressed) lap &= 1;
  if (P.scene === "acender" && !st.lamps) lap &= 2;
  if (lap >= 2) st.dressed = true;
  const trial = P.scene === "montar" && P.hang && !st.trial && ctx.phase === "dusk";
  if (stand.includes("luzes") && C.feira) { if (!live("luzes")) strip(run, st, C.feira, S, P.lights && !trial); else if (!trial) lightUp(run, st, 3000, P.lights ? 1 : 0); }
  if (stand.includes("barraca") && C.feira) { const f = stallAt(ctx, st); if (!live("barraca")) deco(run, st, "barraca", C.feira, S.barraca, f); else fadeFrame(run, st.d.barraca, f); }
  if (stand.includes("adro") && C.adro) {
    if (!live("adro")) deco(run, st, "adro", C.adro, S.igreja, P.door, { data: { pot: false, plate: 0 }, more: (box) => (box.data.pot ? frameHtml(S.panela, 0, 0, 62 - S.panela.h) + frameHtml(S.prato, box.data.plate, 54, 62 - S.prato.h) : "") });
    else fadeFrame(run, st.d.adro, P.door);
  }
  for (const k of ["lapinha", "lapinha2"]) {
    const el = k === "lapinha" ? C.casa : C.casa2;
    if (!stand.includes(k) || !el) continue;
    const f = k === "lapinha" ? lap : P.lap | 2;
    if (!live(k)) deco(run, st, k, el, S.lapinha, f, { glows: lapGlows, data: { dish: false }, more: (box) => (box.data.dish ? frameHtml(S.travessa, 0, 0, box.h - S.travessa.h) : "") });
    else fadeFrame(run, st.d[k], f);
  }
}

// ---- the people
const WHO = { mus: ["homemA", "tocador"], sel: ["homemB", "vendedor"], viz: ["homemC", "vizinho"], wom: ["mulherA", "vizinha"], avo: ["mulherB", "avo"], kid: ["crianca", "crianca"] };
const kindOf = (sh) => (sh[0] === "h" ? "homem" : sh[0] === "m" ? "mulher" : "crianca");
function member(X, s) {
  const { C, S, run, look } = X, [sh, nm] = WHO[s.who], kind = kindOf(sh), kid = kind === "crianca", k = look.hurry ? LOOKS.HURRY : 1;
  const a = C.actor(S[sh], s.name || nm, { speed: 62 * k * (s.slow || 1), cycle: 480 / k / (s.slow || 1), dress: (el) => LOOKS.dress(run, el, look, {
    umbrella: s.dry ? null : kid ? [3, -17] : [4, -12], strips: { snow: S[kind + "Snow"], shades: S[kind + "Shades"] }, glow: 60, mouth: kid ? [6, 10] : [8, 11],
  }) });
  const m = { ...s, a, X, kind, props: {}, st: s.st != null ? s.st : 6 };
  for (const [n, f] of s.hold || []) give(m, n, f);
  return m;
}
const FIXED = { braguinha: [[6, 14], [2, 16]], castanholas: [[20, 13], [20, 13]] };
function grip(m, f) {
  const S = m.X.S, sh = SHEETS[m.kind], hand = sh.hands[f] || sh.hands[6], held = HELD[m.kind].includes(f);
  for (const [n, p] of Object.entries(m.props)) {
    const sp = S[n], fx = FIXED[n] && FIXED[n][p.f];
    const x = fx ? fx[0] : (hand[0] + 1) * 2 + 1 - sp.w / 2, y = fx ? fx[1] : held ? (hand[1] + 1) * 2 + 1 - sp.h / 2 - 2 : (hand[1] + 1) * 2;
    p.x = Math.round(x) + sp.w / 2; p.y = Math.round(y);
    p.box.style.left = `${Math.round(x)}px`; p.box.style.top = `${p.y}px`;
  }
}
function give(m, n, f = 0) { if (m.props[n]) take(m, n); m.props[n] = { box: wearFrame(m.a.el, m.X.S[n], 0, 0, n, f), f }; grip(m, m.st); }
function take(m, n) { const p = m.props[n]; if (p) { p.box.remove(); delete m.props[n]; } }
function propFrame(m, n, f) { const p = m.props[n]; if (p) { p.f = f; setFrame(p.box, m.X.S[n], f); grip(m, m.a.fr != null ? m.a.fr : m.st); } }
const pz = (m, k) => { const v = POSE[m.kind][k]; return v != null ? v : m.st; };
function pose(m, f, d) { if (typeof f === "string") f = pz(m, f); m.X.C.pose(m.a, f, d != null ? d : m.a.d); m.a.fr = f; grip(m, f); }
const hold = async (m, f, ms, d) => { pose(m, f, d); return $(m.X.C.wait(ms)); };
// several poses at once for ms, a frame or [f, g, …] stepped every `every` ms; props follow the hand
async function holdAll(C, list, ms, every = 420) {
  for (let t = 0, i = 0; t < ms; t += every, i++) {
    for (const [m, f, d] of list) pose(m, Array.isArray(f) ? f[i % f.length] : f, d);
    await $(C.wait(Math.min(every, ms - t)));
  }
  return true;
}
const rest = (M) => M.forEach((m) => !m.gone && pose(m, m.st, m.face));
const toward = (X, m) => Math.sign(X.cx - m.a.x) || 1;
const walk = (m, L, x, speed) => { m.a.fr = 0; grip(m, 0); return m.X.C.walk(m.a, L, x, speed || m.a.speed); };
const hop = (X, m) => bob(X.run, m.a, [0, -4, 0], 380);
// things that rise from a prop: steam from a mug or the pot, notes beside the guitar
function riseFrom(X, m, n, sp, o) {
  const p = m.props[n];
  const a = p && !m.gone && shown(m.a.el) && actorAt(m.a.el);
  if (!a || p.x == null) return;
  const q = onActor(a, [p.x, p.y]);
  rise(X.run, X.run.stage, sp, q.x, q.y, o);
}
function ticker(X, ms, fn) {
  let on = true;
  (async () => { while (on && !X.C.halted && !X.run.dead) { fn(); if (!(await X.run.sleep(ms))) return; } })();
  return () => { on = false; };
}
const steamOf = (X, list) => {
  const { P, S } = X;
  if (!P.steam) return () => {};
  const t0 = performance.now();
  return ticker(X, P.steam, () => { if (performance.now() - t0 < P.steamFor) for (const m of list) riseFrom(X, m, m.props.caneca ? "caneca" : "panela", S.vapor, { up: 14, ms: 1500, dx: X.P.drift }); });
};
// the music: the guitar strummed (or slung in the wet, and he claps), the castanets
async function play(X, list, ms, every = 900) {
  list = list.filter(Boolean);
  const { C, P, S } = X, mus = list.find((m) => m.who === "mus"), cas = list.find((m) => m.who === "avo" && m.cast);
  const go = [];
  if (mus) { if (P.slung) propFrame(mus, "braguinha", 1); go.push([mus.a, P.slung ? [6, 12] : [10, 11], mus.face]); }
  if (cas) { give(cas, "castanholas", 0); go.push([cas.a, POSE.mulher.cast, cas.face]); }
  if (!go.length) return C.wait(ms);
  const src = mus && !P.slung ? [mus, "braguinha"] : cas ? [cas, "castanholas"] : null;
  const stop = src ? ticker(X, every, () => riseFrom(X, src[0], src[1], S.nota, { up: 22, ms: 1600, dx: (Math.random() - 0.5) * 10 })) : () => {};
  const flip = cas ? ticker(X, 380, () => { const p = cas.props.castanholas; if (p) propFrame(cas, "castanholas", p.f ? 0 : 1); }) : () => {};
  const ok = await C.hold(go, ms, 380);
  stop(); flip();
  if (cas) take(cas, "castanholas");
  if (mus) { mus.a.fr = 6; grip(mus, 6); }
  return ok;
}
async function skyBeat(X, list, dawn) {
  const { C, P, run } = X;
  list = list.filter((m) => m && !m.gone);
  if (!list.length) return true;
  const back = -X.d;
  await holdAll(C, list.map((m) => [m, "sky", dawn ? back : m.face]), dawn ? P.lookMs : P.look === "palm" ? 1200 : 800, 5000);
  if (P.look === "nod") list.forEach((m) => nod(X.run, m.a));
  rest(list);
  return $(C.wait(300));
}

// ---- routes: to a scene's card, never across another nativity's card
const lapEls = (st) => [st.cards.casa, st.cards.casa2].filter(Boolean);
function routeTo(run, st, el, side) {
  const bad = new Set(lapEls(st).filter((e) => e !== el)), cards = DECOR.forPass(run.owner).filter((c) => !bad.has(c.el)), card = cards.find((c) => c.el === el);
  if (!card) return null;
  let legs = routeVia(run, { cards, side, want: new Set([el]), max: 3, room: 48 });
  const k = legOnCard(legs, el);
  if (k < 0) return { legs: [cardLeg(card, side, 12)], k: 0, card };
  return { legs: legs.slice(0, k + 1), k, card };
}
const DOOR_PX = (DOOR + 1) * 2 + 1;
function centreOf(st, key, card) {
  const b = firstBox(st.d[key === "casa2" ? "lapinha2" : key === "casa" ? "lapinha" : key === "feira" ? "barraca" : "adro"]);
  if (b) return key === "adro" ? b.x + DOOR_PX : b.x + b.w / 2;
  return card.l + card.width / 2;
}
const MIN = { adro: 16, feira: 0, casa: 44, casa2: 44 };
// On along the route from its start to x on leg k (one slip, on the first leg if the route goes on).
const walkOn = (X, m, k, x) => { m.g = 0; return walkRoute(X.C, X.legs, m, k, x, { walk, slip: (m2, g) => !g && k > 0 && X.slip && !(X.slip = false) }); };
async function arrive(X, m) {
  const { C, legs, L, d, k } = X;
  if (!(await C.wait(m.lag || 0))) return false;
  if (m.appear) { C.place(m.a, m.x, L.y, m.face); pose(m, m.st, m.face); await $(C.move(m.a.el, [{ ...C.at(m.a, m.x, L.y), opacity: 0 }, { ...C.at(m.a, m.x, L.y), opacity: 1 }], 900)); }
  else if (m.drop || (m.x - X.cx) * d > 0) { await $(C.drop(m.a, L, m.x, m.face)); }
  else { await $(C.drop(m.a, legs[0], legs[0].x0, legDir(legs[0]))); await $(walkOn(X, m, k, m.x)); }
  if (m.raise) C.place(m.a, m.x, L.y - m.raise, m.face);
  pose(m, m.st, m.face);
  return true;
}
// off the card on its own side: a few steps away from the centre, a hop down, faded
async function off(X, m, dir) {
  const { C, L, cx } = X;
  if (m.gone) return true;
  m.gone = true;
  dir = dir || Math.sign(m.a.x - cx) || -X.d;
  const x = onLeg(L, m.a.x + dir * 30);
  if (Math.abs(x - m.a.x) > 4) await C.walk(m.a, L, x);
  const a = m.a;
  return C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + dir * 24, a.y + 34), opacity: 0 }], 520, "ease-in");
}
const goAll = (X, M, gap = 250) => Promise.all(M.map((m, i) => X.C.wait(i * gap).then((ok) => ok && off(X, m))));
// one scene on its card: specs { who, at (px from the centre, + beyond), lag, hold, st, face, drop, appear, late }
async function scene(X0, key, specs, act) {
  const { run, st, side, ctx } = X0, look = LOOKS.of(ctx), k0 = look.hurry ? LOOKS.HURRY : 1;
  // a scene whose card is missing plays on any card but a nativity's, without its decoration
  const el = st.cards[key] || ((c) => c && c.el)(DECOR.forPass(run.owner).find((c) => c.room >= 48 && !lapEls(st).includes(c.el))), r = el && routeTo(run, st, el, side);
  if (!r) return stroll(X0, look);
  const cx = centreOf(st, key, r.card);
  return castPass(run, { side, legs: r.legs, stand: 6, speed: 62 * k0, cycle: 480 / k0 }, async (C, legs) => {
    const L = legs[r.k], d = legDir(L);
    stretchLeg(L, cx - d * 220, cx + d * 220, 8);
    // the market's places beyond the awning drawn in to fit a narrow card
    const fit = key === "feira" ? Math.max(0, Math.min(1, (Math.min(Math.abs(cx - L.x0), Math.abs(L.x1 - cx)) - 34) / 88)) : 1;
    const X = { ...X0, C, legs, k: r.k, L, d, cx, look, key, at: (v) => Math.sign(v) * (Math.min(30, Math.abs(v)) + Math.max(0, Math.abs(v) - 30) * fit), slip: X0.P.slip };
    const M = (X.M = []);
    for (const s of specs) {
      if (!s) continue;
      const x = onLeg(L, cx + d * X.at(s.at));
      if (Math.abs(x - cx) < MIN[key] || M.some((q) => Math.abs(q.x - x) < 6)) continue;
      const m = member(X, s);
      m.x = x; m.face = s.face != null ? s.face * d : Math.sign(cx - x) || d;
      M.push(m);
    }
    const who = (w) => M.find((m) => m.who === w && !m.gone);
    X.who = who;
    return safe(async () => {
      const ins = M.map((m) => (m.in = arrive(X, m).catch((e) => { if (e !== STOP) throw e; return false; })));
      if (!(await Promise.all(ins.filter((p, i) => !M[i].late))).every(Boolean)) return;
      if ((await act(X, M, who)) === false) return;
      await goAll(X, M);
    });
  });
}
function stroll(X0, look) {
  const { run, ctx, side } = X0;
  return castPass(run, { side, legs: null }, async (C) => {
    const X = { ...X0, C, look };
    const list = ctx.part === "lead" ? [{ who: "wom", hold: [["panela", 0]] }, { who: "mus", hold: [["braguinha", 0]] }] : ctx.part === "day" ? [{ who: "wom", hold: [["ramo", 0]] }, { who: "kid" }] : [{ who: "wom", hold: [["travessa", 0]] }, { who: "viz" }, { who: "kid" }];
    const M = list.map((s) => member(X, s)), mus = M.find((m) => m.who === "mus");
    const stop = mus ? ticker(X, 1100, () => riseFrom(X, mus, "braguinha", X.S.nota, { up: 22, ms: 1600 })) : () => {};
    await Promise.all(M.map((m, i) => C.wait(i * 900).then((ok) => ok && C.stroll(m.a, side, 10000))));
    stop();
  });
}

// ---- the scenes
const mug = (who, o = {}) => ({ who, hold: [["caneca", 0]], st: POSE[kindOf(WHO[who][0])].mug, ...o });
const guitar = (o = {}) => ({ who: "mus", name: "tocador", hold: [["braguinha", 1]], ...o });
async function steps(X, M, who) {
  const { P, C, ctx, st } = X, dawn = ctx.phase === "dawn";
  const mus = who("mus"), avo = who("avo"), kid = who("kid"), cups = M.filter((m) => m.props.caneca);
  if (mus && !P.slung) propFrame(mus, "braguinha", 0);
  if (avo) avo.cast = true;
  const steam = steamOf(X, cups);
  await $(C.wait(800));
  await $(play(X, [mus, avo].filter(Boolean), P.tune));
  if (avo) pose(avo, avo.st, avo.face);
  if (P.fan && kid) await holdAll(C, [[kid, [11, 6], kid.face]], 1300, 220);
  if (P.together) { await holdAll(C, cups.map((m) => [m, "lift", m.face]), 900, 900); rest(cups); }
  else for (const m of cups) { await hold(m, "lift", 600); pose(m, m.st, m.face); await $(C.wait(300)); }
  if (kid) {
    pose(kid, 6, kid.face); C.place(kid.a, kid.x, X.L.y, kid.face);
    const adro = st.d.adro;
    await hold(kid, 11, 500, toward(X, kid));
    if (adro && !adro.dead) setDecor(adro, "plate", Math.min(3, (adro.data.plate || 0) + 1));
    pose(kid, kid.st, kid.face); C.place(kid.a, kid.x, X.L.y - 4, kid.face);
  }
  await skyBeat(X, dawn ? M.filter((m) => m.kind !== "crianca") : [avo || who("wom") || mus], dawn);
  await $(C.wait(1500));
  steam();
  return true;
}
const SCENES = {
  caminho: (X) => {
    const d0 = X.P.key === "day0";
    return scene(X, "adro", [{ who: "wom", at: -30, hold: [[d0 ? "ramo" : "panela", d0 ? X.P.heads : 0]] }, d0 && { who: "avo", at: -48, lag: 600, hold: [["panela", 0]] }, guitar({ at: -66, lag: 1200 }), { who: "kid", at: -84, lag: 2000 }], async (Y, M, who) => {
      const carrier = who("avo") || who("wom"), kid = who("kid"), adro = Y.st.d.adro;
      if (kid) await hold(kid, 12, 700);
      if (kid) pose(kid, 6, kid.face);
      await hold(carrier, "bend", 900, Y.d);
      take(carrier, "panela");
      setDecor(adro, "pot", true);
      pose(carrier, carrier.st, carrier.face);
      await skyBeat(Y, [who("mus") || carrier]);
      return $(Y.C.wait(2000));
    });
  },
  cacau: (X) => {
    const { P, st } = X, spots = stepSpots(P.n, P.wet, P.close);
    const grown = [guitar({ st: 6 }), mug("wom"), mug("avo"), mug("viz")].slice(0, P.n - 1);
    const specs = [...grown.map((s, i) => ({ ...s, at: spots[i] })), mug("kid", { raise: 4, at: spots[P.n - 1] })]
      .map((s, i) => ({ ...s, appear: true, face: Math.abs(s.at) <= STEPS[0] ? Math.sign(s.at) : -Math.sign(s.at), lag: i * 300 }));
    setDecor(st.d.adro, "pot", true); setDecor(st.d.adro, "plate", 0);
    return scene(X, "adro", specs, steps);
  },
  regresso: (X) => road(X, [{ who: "wom", hold: [["panela", 0]] }, { who: "kid", skip: true }, guitar({ strumming: true })]),
  sair: (X) => road(X, [{ who: "wom", hold: [["travessa", 0]] }, { who: "viz", name: "visita" }, { who: "kid" }]),
  cuidar: (X) => scene(X, "casa", [{ who: "avo", at: -46, hold: [["galheta", 0]] }, { who: "kid", at: 48, lag: 2500, late: true }], async (Y, M, who) => {
    const avo = who("avo"), kid = who("kid");
    await hold(avo, "bend", 900, Y.d);
    pose(avo, 6, avo.face);
    await $(Y.C.wait(800));
    if (kid && (await kid.in)) await hold(kid, 10, 2000);
    rest(M);
    return $(Y.C.wait(600));
  }),
  montar: (X) => {
    const { P, ctx } = X, lead0 = P.key === "lead0", wom = !lead0;
    return scene(X, "feira", [{ who: "sel", at: -60, hold: [["caixa", 0]] }, wom && { who: "wom", at: -90, lag: 1800, hold: [["ramo", P.heads]] }, { who: "kid", at: 70, lag: 3000, late: true }], async (Y, M, who) => {
      const { C, st, run } = Y, sel = who("sel"), w = who("wom"), kid = who("kid");
      await $(walk(sel, Y.L, onLeg(Y.L, Y.cx - Y.d * 20)));
      await hold(sel, "bend", 900, Y.d);
      take(sel, "caixa");
      if (lead0) { st.crate = true; fadeFrame(run, st.d.barraca, stallAt(run.ctx(), st)); }
      pose(sel, 6);
      if (w) { await $(walk(w, Y.L, onLeg(Y.L, Y.cx - Y.d * 36))); await hold(w, "bend", 900, Y.d); take(w, "ramo"); st.carry = true; fadeFrame(run, st.d.barraca, stallAt(run.ctx(), st)); pose(w, 6); }
      if (lead0 && P.hang) {
        for (const dx of [-30, 30]) { await $(walk(sel, Y.L, onLeg(Y.L, Y.cx + dx))); await hold(sel, 9, 800); }
        pose(sel, 6);
        if (ctx.phase === "dusk" && !st.trial) { st.trial = true; await lightUp(run, st, 3000); await hold(sel, 13, 1200); }
      }
      if (kid && (await kid.in)) await hold(kid, 11, 1200, toward(Y, kid));
      await skyBeat(Y, [sel]);
      return $(C.wait(800));
    });
  },
  mercado: (X) => {
    const { P } = X, late = P.late, wet = P.wet, n = P.shoppers, day = X.ctx.phase === "afternoon" || X.ctx.phase === "morning";
    const shop = [{ who: "wom", name: "freguesa", at: -100, hold: [["cesto", 0]], lag: 800 }, { who: "viz", name: "freguesa", at: -118, hold: [["cesto", 0]], lag: 2600 }].slice(0, n);
    const specs = [{ who: "sel", at: 30, drop: true, dry: true }, guitar({ at: 46, drop: true, st: 6 }), { who: "avo", at: 62, drop: true }, !wet && { who: "kid", at: 78, drop: true }, ...shop];
    return scene(X, "feira", specs, async (Y, M, who) => {
      const { C, S } = Y, sel = who("sel"), mus = who("mus"), avo = who("avo"), kid = who("kid"), buyers = M.filter((m) => m.props.cesto);
      if (mus && !P.slung) propFrame(mus, "braguinha", 0);
      if (avo) avo.cast = !day;
      buyers.forEach((b, i) => (b.x = onLeg(Y.L, Y.cx - Y.d * Y.at(44 + i * 14))));
      for (const [i, b] of buyers.entries()) {
        await $(walk(b, Y.L, b.x)); pose(b, 6, Y.d);
        await hold(sel, "bend", 600, -Y.d); await hold(sel, "carry", 900, -Y.d);
        propFrame(b, "cesto", 1);
        if (i === buyers.length - 1) give(b, "ramo", P.heads);
        pose(sel, 6, -Y.d);
      }
      const music = day ? play(Y, [mus], 3000, 1500) : play(Y, [mus, avo], late ? 4000 : P.tune + 2000);
      const dance = kid && P.dance && !day ? C.hold([[kid.a, POSE.crianca.hop, kid.face]], late ? 3600 : P.tune + 1600, 380) : C.wait(10);
      await $(music); await dance;
      if (avo) pose(avo, 6, avo.face);
      if (kid) {
        await hold(kid, 11, 700, -Y.d); await hold(sel, "take", 700, Y.d);
        give(kid, "tangerina", 0); pose(kid, 6, kid.face); pose(sel, 6, -Y.d);
      }
      await skyBeat(Y, [sel]);
      await Promise.all(buyers.map((b, i) => C.wait(i * 300).then((ok) => ok && off(Y, b, -Y.d))));
      if (kid) await off(Y, kid, Y.d);
      return $(C.wait(600));
    });
  },
  enfeitar: (X) => scene(X, "casa", [{ who: "wom", at: -46, hold: [["ramo", X.P.heads]] }, { who: "kid", at: 48, lag: 900, hold: [["cesto", 1]] }], async (Y, M, who) => {
    const { C, st, run } = Y, w = who("wom"), kid = who("kid");
    await hold(w, 11, 1000, Y.d);
    const fade = fadeFrame(run, st.d.lapinha, (st.d.lapinha ? st.d.lapinha.data.f & 1 : 0) | 2);
    take(w, "ramo");
    if (kid) { await hold(kid, 11, 900, -Y.d); propFrame(kid, "cesto", 0); }
    await fade;
    st.dressed = true;
    rest(M);
    await Promise.all(M.map((m) => walk(m, Y.L, onLeg(Y.L, m.a.x + Math.sign(m.a.x - Y.cx) * 10))));
    M.forEach((m) => pose(m, m.kind === "crianca" ? 10 : 6, m.face));
    return $(C.wait(2400));
  }),
  acender: (X) => scene(X, "casa", [{ who: "avo", at: -46, hold: [["galheta", 0]] }, { who: "wom", at: 46, lag: 400 }, { who: "kid", at: -64, lag: 2600, late: true }], async (Y, M, who) => {
    const { C, st, run } = Y, avo = who("avo"), w = who("wom"), d = st.d.lapinha, unlit = d && !d.dead && !(d.data.f & 1);
    await hold(avo, "bend", 800, Y.d); pose(avo, 6, avo.face);
    if (w) { await hold(w, "bend", 800, -Y.d); pose(w, 6, w.face); }
    if (unlit) await fadeFrame(run, d, d.data.f | 1, 3000);
    st.lamps = true;
    const kid = who("kid");
    if (kid && (await kid.in)) await hold(kid, 10, 1500);
    rest(M);
    await skyBeat(Y, [avo]);
    return $(C.wait(1500));
  }),
  serao: (X) => scene(X, "casa", [{ who: "avo", at: -46 }, { who: "wom", at: -64, lag: 300 }, guitar({ at: 48, lag: 600, st: 6 }), { who: "kid", at: -82, lag: 900, st: 10 }], async (Y, M, who) => {
    const { C, P } = Y, mus = who("mus"), kid = who("kid"), w = who("wom");
    if (mus && !P.slung) propFrame(mus, "braguinha", 0);
    await $(play(Y, [mus], P.wild ? 3000 : 6000, 1400));
    if (kid) { await hold(kid, 12, 900); pose(kid, 10, kid.face); }
    if (w && (P.key === "day0" || P.key === "day1")) {
      give(w, "prato", 0); await hold(w, "carry", 900, -Y.d); propFrame(w, "prato", 1); await hold(w, 6, 400); take(w, "prato");
    }
    return $(C.wait(3000));
  }),
  vigia: (X) => scene(X, "casa", [{ who: "avo", at: -46, hold: [["galheta", 0]] }], async (Y, M, who) => {
    const avo = who("avo");
    await hold(avo, "bend", 900, Y.d); pose(avo, 6);
    await $(walk(avo, Y.L, onLeg(Y.L, avo.a.x - Y.d * 40)));
    await skyBeat(Y, [avo]);
    await off(Y, avo, -Y.d);
    return $(Y.C.wait(3500));
  }),
  espreitar: (X) => scene(X, "casa", [{ who: "kid", at: -46, slow: 0.5 }, { who: "avo", at: -66, lag: 3800, late: true }], async (Y, M, who) => {
    const kid = who("kid"), avo = who("avo");
    await hold(kid, 10, 3000);
    if (avo && (await avo.in)) { await hold(avo, 11, 600, Y.d); pose(avo, 6); }
    return $(Y.C.wait(800));
  }),
  festa: (X) => scene(X, "casa", [guitar({ at: 46, st: 6 }), { who: "avo", at: 64, lag: 300 }, { who: "kid", at: -46, lag: 600 }, { who: "wom", at: -64, lag: 900 }, { who: "viz", at: -82, lag: 2400, late: true, hold: [["travessa", 0]] }], async (Y, M, who) => {
    const { C, P } = Y, mus = who("mus"), avo = who("avo"), kid = who("kid"), w = who("wom"), viz = who("viz");
    if (mus && !P.slung) propFrame(mus, "braguinha", 0);
    if (avo) avo.cast = true;
    const dance = kid && P.dance ? C.hold([[kid.a, P.fan ? [11, 6] : POSE.crianca.hop, kid.face]], P.wild ? 3000 : 7000, P.fan ? 220 : 380) : C.wait(10);
    const tune = play(Y, [mus, avo].filter(Boolean), P.wild ? 3000 : 8000);
    if (viz && (await viz.in)) { await skyBeat(Y, [viz]); }
    await $(tune); await dance;
    rest(M);
    if (w) {
      give(w, "prato", 0); pose(w, "carry", -Y.d);
      for (const m of [kid, viz].filter(Boolean)) { await hold(m, "take", 500, Math.sign(w.a.x - m.a.x) || 1); pose(m, m.st, m.face); }
      propFrame(w, "prato", 1); await $(C.wait(500)); take(w, "prato"); pose(w, 6, w.face);
    }
    return $(C.wait(1500));
  }),
  visita: (X) => visit(X),
};
// Does a walk along legs cross a nativity's box b ({ x, y, w, h })? A
// nativity on a card right under another stands across that card's top, so
// leaving its own card out is not enough. Crossing: a leg along a card top
// across the box's height (16 px beside it), a hop between legs whose arc
// passes over it (the walker, umbrella up, 90 px tall, reaching 26 px past
// where it lands), the drop-in at the start falling through its column, or
// the hop off at the end (54 px on, 34 down) over it.
const LAP_REACH = 26;
const lineOver = (b, l, r, y) => Math.min(l, r) < b.x + b.w + 16 && Math.max(l, r) > b.x - 16 && y > b.y - 2 && y < b.y + Math.max(80, b.h + 16);
function crossesLap(legs, b) {
  if (!legs || !legs.length || !b) return false;
  const L0 = legs[0], Z = legs[legs.length - 1];
  if (L0.y > b.y && L0.x0 > b.x - 20 && L0.x0 < b.x + b.w + 20) return true;
  if (lineOver(b, Z.x1, Z.x1 + legDir(Z) * 54, Z.y)) return true;
  return legs.some((L, i) => {
    if (lineOver(b, L.x0, L.x1, L.y)) return true;
    const N = legs[i + 1];
    if (!N) return false;
    const a = Math.min(L.x1, N.x0 - LAP_REACH), z = Math.max(L.x1, N.x0 + LAP_REACH);
    return a < b.x + b.w && z > b.x && Math.min(L.y, N.y) - 30 - 0.15 * (z - a) - 90 < b.y + b.h && Math.max(L.y, N.y) > b.y - 30;
  });
}
const lapBoxes = (st) => ["lapinha", "lapinha2"].flatMap((k) => boxesOf(st.d[k]));
// walking home, or setting out: a route that crosses no nativity (crossesLap),
// the best of a few; with none, the stroll below the cards, unless a nativity
// stands on the bottom edge; else no walk this time
function road(X0, specs) {
  const { run, st, side, ctx } = X0, look = LOOKS.of(ctx), k0 = look.hurry ? LOOKS.HURRY : 1, bad = new Set(lapEls(st)), boxes = lapBoxes(st);
  const clear = (L) => !boxes.some((b) => crossesLap(L, b));
  let legs = routeVia(run, { cards: DECOR.forPass(run.owner).filter((c) => !bad.has(c.el)), side, max: 3, room: 48, tries: 8, score: (L) => (clear(L) ? 1 : 0), enough: 1 });
  if (legs && !clear(legs)) return;
  if (!legs) return boxes.some((b) => b.y < innerHeight - 2 && b.y + b.h > innerHeight - 92) ? undefined : stroll(X0, look);
  return castPass(run, { side, legs, stand: 6, speed: 62 * k0, cycle: 480 / k0 }, async (C) => {
    const L = legs[legs.length - 1], X = { ...X0, C, legs, L, d: legDir(L), cx: L.x0, look, slip: X0.P.slip };
    const M = specs.map((s) => member(X, s));
    const go = async (m, i) => {
      if (!(await C.wait(i * 700))) return false;
      if (!(await C.drop(m.a, legs[0], legs[0].x0, legDir(legs[0])))) return false;
      const stop = m.strumming ? (propFrame(m, "braguinha", X.P.slung ? 1 : 0), X.P.slung ? () => {} : ticker(X, 1100, () => riseFrom(X, m, "braguinha", X.S.nota, { up: 22, ms: 1600 }))) : () => {};
      const skip = m.skip ? ticker(X, 1400, () => hop(X, m)) : () => {};
      const ok = await walkOn(X, m, legs.length - 1, L.x1);
      stop(); skip();
      return ok && off(X, m, X.d);
    };
    await Promise.all(M.map(go));
  });
}
// the visits: one walk with the covered dish to the neighbours' nativity (casa2), then home (casa).
// Each stand is met from the side the walk comes from and left by a jump back from there, so nobody passes over a Child.
const STAND = 46;
function visitLegs(run, st, side, keys) {
  const all = DECOR.forPass(run.owner), ks = keys.filter((k) => all.some((c) => c.el === st.cards[k])), cs = ks.map((k) => all.find((c) => c.el === st.cards[k]));
  const cxs = cs.map((c, i) => centreOf(st, ks[i], c)), over = (a, b) => cxs.some((c) => Math.max(a, b) > c - 30 && Math.min(a, b) < c + 30);
  const fits = (L, i) => { const d = legDir(L); stretchLeg(L, cxs[i] - d * 220, cxs[i] + d * 40, 8); L.cx = cxs[i]; L.key = ks[i]; L.stop = onLeg(L, cxs[i] - d * STAND); return Math.abs(L.stop - L.cx) >= 44; };
  for (let n = cs.length; n > 0; n--) for (const a of [side, -side]) for (const b of [1, -1]) {
    const legs = [cardLeg(cs[0], a, 8), cardLeg(cs[1] || cs[0], b, 8)].slice(0, n);
    if (legs.every(fits) && (n < 2 || !over(legs[0].stop, legs[1].x0))) return legs;
  }
  return null;
}
async function visit(X0) {
  const { run, st, side, ctx, P } = X0, look = LOOKS.of(ctx), k0 = look.hurry ? LOOKS.HURRY : 1;
  const keys = ["casa2", "casa"].filter((k) => st.cards[k]).slice(0, P.stops), legs = keys.length ? visitLegs(run, st, side, keys) : null;
  if (!legs) return stroll(X0, look);
  return castPass(run, { side, legs, stand: 6, speed: 58 * k0, cycle: 480 / k0 }, async (C) => safe(async () => {
    const X = { ...X0, C, legs, look }, at = (L) => ({ ...X, L, d: legDir(L), cx: L.cx });
    const M = [{ who: "wom", hold: P.dish ? [["travessa", 0]] : [], name: "visita" }, { who: "viz", name: "visita" }, P.stops > 1 && { who: "kid" }].filter(Boolean).map((s) => member(X, s));
    const w = M[0], kid = M.find((m) => m.who === "kid");
    // the first house: its grandmother brings the plate, the dish is handed over (only here)
    const host = async (Y) => {
      const h = member(Y, { who: "avo", hold: [["prato", P.plate]] });
      h.x = onLeg(Y.L, Y.cx + Y.d * 48);
      if (Math.abs(h.x - Y.cx) < 44) return h.a.el.remove();
      await $(C.drop(h.a, Y.L, h.x, -Y.d)); pose(h, "carry", -Y.d);
      for (const m of M) { await hold(m, "take", 500, Y.d); pose(m, m === kid ? 10 : 6, Y.d); }
      propFrame(h, "prato", Math.min(3, P.plate + 1));
      if (w.props.travessa) { await hold(w, "carry", 900, Y.d); take(w, "travessa"); setDecor(st.d[Y.L.key === "casa2" ? "lapinha2" : "lapinha"], "dish", true); pose(w, 6, Y.d); }
      await hold(h, 6, 600);
      await $(off(Y, h, Y.d));
    };
    const stops = legs.map((L, g) => ({
      leg: g, x: L.stop, ends: true, end: g === legs.length - 1, spots: M.map((m, i) => ({ leg: g, x: onLeg(L, L.stop - legDir(L) * i * 20) })),
      action: async () => { const Y = at(L); await $(C.wait(g ? 1200 : 2000)); if (!g) await host(Y); await skyBeat(Y, [M[1] || w]); return true; },
    }));
    const ok = await groupPass(C, legs, M, { side, gap: 20, formation: "line", beat: "all", stops, arrive: (m, s, L) => pose(m, m === kid ? 10 : 6, legDir(L)), legStart: (m) => { m.a.fr = 0; grip(m, 0); } });
    const Y = at(legs[legs.length - 1]);
    if (ok) await Promise.all(M.map((m, i) => C.wait(i * 200).then((r) => r && off(Y, m, -Y.d))));
  }));
}

// ---- one sequence
async function show(run, ctx) {
  const S = sprites(), st = run.af || (run.af = { seq: 0, cards: {}, d: {} });
  const seq = st.seq++, P = plan(ctx, seq), side = seq % 2 ? -1 : 1;
  if (!(await run.settle(1500))) return;
  setup(run, S, ctx, P, st);
  await SCENES[P.scene]({ run, S, ctx, P, st, side, seq });
  await run.sleep(1200);
}

defineSeason({
  id: "a-festa-pt",
  name: "A Festa",
  since: "0.2.8",
  cultures: ["portugal"],
  date: DATE.fixed(12, 24, 12, 26),
  region: "Madeira",
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "dawn" },
    caps: true,
    actor: { name: "the musician", select: '[data-sf-actor="tocador"]' },
    decor: { name: "the stepped nativity", id: "lapinha", min: 1 },
  },
  internals: {
    ART, sprites, HOMEM, MULHER, KID, LAPINHA, IGREJA, BARRACA, LUZES, CHILD, WICKS, POSE, TABLE,
    crossesLap, sceneOf, dayKey, standing, lapinhaAt, stallAt, lightsOn, doorLit, plateAt, skyLook, stepSpots, plan, SCENES, MIN, STAND, WIDE,
  },
});
} // end of the show's own code
}

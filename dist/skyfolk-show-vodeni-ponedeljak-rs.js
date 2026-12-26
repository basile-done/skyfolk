// Skyfolk 0.3.4, show file "vodeni-ponedeljak-rs": built from src/seasons/vodeni-ponedeljak-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "vodeni-ponedeljak-rs";
export const helpers = [];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, UMBRELLA, WILD, actorAt, breath, castPass, cell, defineSeason, evening, fadeFrame, fadeIn, fr, frameEl, frameHtml, grid, lazyArt, line, onCardEl, out, ownCard, pen, pickCard, puff, px, rule, setDecor, shadesOn, shown, snowTop, sweat, westernEaster, windOf } = K;
{ // the show's own code
// vodeni-ponedeljak-rs: Vodeni ponedeljak (Bunjevac and Croat communities, Easter Monday: young men come by carriage with harness bells and music, one dips a small glass jug at the yard well and sprinkles a few drops on a laughing girl, who pins a flower on him and gives him an egg and cakes; older men bring buckets for the women of the house; a round dance; the carriage goes home)
//
// One main day, Easter Monday by the western calendar. A yard stands on one
// card: the well with a bucket and the glass jug on its rim, and a table
// with a white cloth (or, for the buckets, the house door). Before it is
// light the hostess sets the jug by the well; at dawn the cloth and the
// gifts are laid. In the morning the carriage pulls up with its bells, a
// young man steps down (the musician plays on from his seat), dips the jug,
// sprinkles the girl and is given a flower, an egg and cakes, all in one
// scene; in the afternoon the round goes on, with a short round dance, and
// an older man brings a bucket to the hostess's doorstep, who gives him
// gifts back; from dusk the carriage drives home, flowers on every lapel,
// away from the girl and the well, which stand at the yard's right end.
// Rain: each under an umbrella, and the same few drops; frost: the jug
// breaks a skin of ice; heat: the girl asks for more; cold or wind: collars
// up, hats held, and a dance to warm up; a storm: no music and no dance, and
// everyone hurries. The dress is plain: nothing here claims to be the
// girls' costume.

// ---- colours
const VP_PAL = {
  ...PAL, m: "#2f3a5c", M: "#6b4f38", G: "#b9bcc2", t: "#2f8f86", T: "#5fbab0", p: "#7a3f6d", h: "#9a5f35", H: "#5e3a24",
  q: "#7cc8ff", Q: "#3f8fd8", c: "#dce2ea", i: "#9aa3ad", x: "#59616e", z: "#c3bbab", Z: "#8f877a", f: "#ec3b52", F: "#ff9ab8",
  E: "#d8342c", C: "#d9a14e", R: "#b5533c", W: "#a87b50", I: "#e6f5fd", P: "#e8b23c", j: "#5d6ea6", J: "#8a93a3", K: "#434a56",
};

// Every figure faces right and is drawn round column 9 (its middle: the left
// edge of that column stands on the actor's x), so what is d px in front of
// it is column 9 + d / 2; the grids leave room for an arm held out.
const shifted = (g, dx, dy) => { const [P, H, V] = pen(g); return [(x, y, ch) => P(x + dx, y + dy, ch), (x0, x1, y, ch) => H(x0 + dx, x1 + dx, y + dy, ch), (x, y0, y1, ch) => V(x + dx, y0 + dy, y1 + dy, ch)]; };

// ---- small things held in a hand, (x, y) their top left
// the glass jug, 5 × 5: rim, glass, water, a handle on the near side
function jugAt(P, H, x, y) {
  H(x + 1, x + 4, y, "n"); H(x + 1, x + 4, y + 1, "I"); H(x + 1, x + 4, y + 2, "q"); H(x + 1, x + 4, y + 3, "q"); H(x + 1, x + 4, y + 4, "Q");
  P(x + 2, y + 1, "n"); P(x, y + 1, "J"); P(x, y + 2, "J");
}
// the same jug tipped forward, 6 × 5, its lip at (x + 5, y + 4)
function jugTipped(P, H, x, y) {
  H(x + 1, x + 2, y, "I"); H(x, x + 3, y + 1, "I"); P(x + 1, y + 1, "n"); H(x, x + 4, y + 2, "q"); H(x + 1, x + 4, y + 3, "q"); H(x + 3, x + 4, y + 4, "Q");
  P(x + 5, y + 3, "n"); P(x + 5, y + 4, "n");
}
// a decorated egg, 4 × 6: narrow at the top, a wavy band; no bigger than a head
const EGG = [".EE.", "EnEE", "EEEE", "yEyE", "EyEy", ".EE."];
const eggAt = (P, x, y) => EGG.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") P(x + i, y + j, ch); }));
// a white plate of cakes, 9 × 4
function plateAt(P, H, x, y) {
  H(x + 1, x + 3, y, "n"); H(x + 1, x + 3, y + 1, "C"); H(x + 5, x + 7, y, "F"); H(x + 5, x + 7, y + 1, "C"); H(x + 1, x + 7, y + 2, "b"); H(x, x + 8, y + 3, "c");
}
function bucketHeld(P, H, x, y, full = true) {
  P(x + 2, y - 1, "x"); P(x + 1, y, "x"); P(x + 3, y, "x");
  H(x, x + 4, y + 1, "i"); H(x + 1, x + 3, y + 1, full ? "q" : "H");
  for (let k = 2; k < 5; k++) H(x, x + 4, y + k, k === 3 ? "x" : "W");
  H(x + 1, x + 3, y + 5, "W");
}
function bucketTipped(P, H, x, y) {
  for (let k = 0; k < 5; k++) { H(x, x + 3, y + k - 2, k === 2 ? "x" : "W"); P(x + 4, y + k - 2, "q"); }
  P(x + 5, y - 1, "q"); P(x + 5, y + 1, "q"); P(x + 5, y + 3, "Q"); P(x + 6, y + 4, "q");
}

// ---- a man (rows -3 to 23, columns -8 to 25): a young man in a dark suit and
// hat, and (older) a grey moustache.
// p: legs [a, b] | "tuck", dy (bent), arm (a path from the front shoulder),
// back (the other arm), hold. x: what is laid over a pose: flower, egg, cake
// (a plate in the back hand), collar (turned up), brolly (the back hand up at
// an umbrella's shaft), pail (his bucket in the back hand).
const MARM = {
  down: [[1, 1], [1, 2], [1, 3], [1, 4]], hat: [[1, -1], [2, -2], [3, -3], [3, -4], [3, -5], [2, -6]], dip: [[2, 0], [3, 0], [4, 0], [5, 0]],
  raise: [[1, -1], [2, -2], [2, -3], [3, -4], [3, -5], [3, -6]], tip: [[1, -1], [2, -2], [2, -3], [3, -4], [4, -5], [4, -6], [5, -7], [5, -8], [6, -9], [6, -10]],
  reach: [[2, 1], [3, 1], [4, 1]], hold: [[2, 2], [3, 3], [4, 3], [5, 3]], wave: [[2, -1], [3, -2], [3, -4]], carry: [[2, 1], [2, 2], [2, 3]],
  swing: [[-1, 1], [-3, 1], [-4, 0]], fling: [[2, 0], [3, -1], [4, -2]], back: [[-1, 1], [-1, 2], [-1, 3], [-1, 4]],
  stoop: [[2, 1], [3, 2], [4, 3]], side: [[2, 1], [3, 1], [4, 1], [5, 0], [6, 0]], sideback: [[-2, 1], [-3, 1], [-4, 1], [-5, 0], [-6, 0]],
  plate: [[-2, 1], [-3, 2], [-4, 2]], brolly: [[-1, 0], [-2, 0], [-3, 0]],
};
function man(p = {}, x = {}, who = "lad") {
  const g = grid(34, 27), [P, H, V] = shifted(g, 8, 3), dy = p.dy || 0;
  const suit = who === "older" ? "M" : "m", band = who === "older" ? "a" : "d";
  // the hat: crown, band, brim
  H(7, 10, 2 + dy, "k"); H(6, 10, 3 + dy, "k"); H(6, 10, 4 + dy, band); H(4, 12, 5 + dy, "k");
  // the face (profile): hair behind, eye, a moustache on the older man
  for (let y = 6; y <= 8; y++) { H(7, 10, y + dy, "s"); P(6, y + dy, who === "older" ? "G" : "a"); }
  P(9, 6 + dy, "k"); P(11, 7 + dy, "s");
  if (who === "older") { H(9, 11, 8 + dy, "G"); P(8, 8 + dy, "G"); }
  H(8, 9, 9 + dy, "s");
  // the jacket, the shirt front
  for (let y = 10 + dy; y <= 17; y++) H(5, 11, y, suit);
  V(10, 10 + dy, 13 + dy, "n"); P(9, 10 + dy, "n"); P(9, 11 + dy, "n");
  // the legs and shoes
  const lg = p.legs || [0, 0], trousers = who === "older" ? "M" : "x";
  H(5, 11, 18, suit);
  if (lg === "tuck") { H(5, 11, 19, trousers); H(5, 6, 20, trousers); H(9, 10, 20, trousers); H(4, 6, 21, "k"); H(9, 11, 21, "k"); }
  else {
    const [a, b] = lg;
    for (let y = 19; y <= 22; y++) { const t = (y - 19) / 3, A = Math.round(a * t), B = Math.round(b * t); H(5 + A, 6 + A, y, trousers); H(9 + B, 10 + B, y, trousers); }
    H(4 + a, 6 + a, 23, "k"); H(9 + b, 11 + b, 23, "k");
  }
  // the collar turned up: a stand of lighter cloth behind the neck to the
  // ear, its point at the jaw
  if (x.collar) { const c = who === "older" ? "b" : "j"; V(4, 8 + dy, 10 + dy, c); V(5, 7 + dy, 10 + dy, c); P(6, 9 + dy, c); P(6, 10 + dy, c); P(12, 9 + dy, c); V(11, 9 + dy, 11 + dy, c); P(10, 10 + dy, c); }
  // the arms: sleeve, then the hand
  const arm = (sh, path) => { path.forEach(([ax, ay], i) => P(sh[0] + ax, sh[1] + ay + dy, i === path.length - 1 ? "s" : suit)); const e = path[path.length - 1]; return [sh[0] + e[0], sh[1] + e[1] + dy]; };
  const [bx, by] = arm([6, 11], MARM[x.brolly ? "brolly" : x.cake ? "plate" : p.back || "back"]);
  const [hx, hy] = arm([10, 11], MARM[p.arm || "down"]);
  if (p.hold === "jug") jugAt(P, H, hx, hy - 1);
  if (p.hold === "dip") { H(hx + 2, hx + 5, hy - 1, "n"); H(hx + 2, hx + 5, hy, "I"); P(hx + 1, hy, "J"); H(hx + 2, hx + 5, hy + 1, "q"); }
  if (p.hold === "raise") jugAt(P, H, hx, hy - 4);
  if (p.hold === "tip") jugTipped(P, H, hx + 1, hy - 3);
  if (p.hold === "bucket" || p.hold === "empty") bucketHeld(P, H, hx - 1, hy + 1, p.hold === "bucket");
  if (p.hold === "swing") bucketHeld(P, H, bx - 3, by + 1);
  if (p.hold === "fling") bucketTipped(P, H, hx + 1, hy);
  if (x.egg) eggAt(P, hx - 1, hy - EGG.length);
  if (x.pail) bucketHeld(P, H, bx - 3, by + 1, x.pail === "full");
  if (x.cake) plateAt(P, H, bx - 5, by - 4);
  if (x.flower) { H(9, 10, 11 + dy, "f"); H(8, 11, 12 + dy, "f"); P(9, 12 + dy, "y"); H(9, 10, 13 + dy, "f"); P(9, 14 + dy, "e"); P(8, 14 + dy, "e"); P(9, 15 + dy, "e"); }
  return out(g);
}
// Poses by name → [the list, name → its frame].
const named = (o) => [Object.values(o), Object.fromEntries(Object.keys(o).map((k, i) => [k, i]))];
const [MPOSE, M] = named({
  walk: { legs: [-1, 1] }, walk1: {}, walk2: { legs: [1, -1] }, walk3: {},
  jump: { legs: "tuck", arm: "wave", back: "swing" }, slip: { legs: [-2, 2], arm: "reach" }, stand: {}, hat: { arm: "hat" },
  carry: { arm: "carry", hold: "jug" }, dip: { legs: [-1, 1], dy: 1, arm: "dip", hold: "dip" }, raise: { legs: [-1, 1], arm: "raise", hold: "raise" }, tip: { legs: [-1, 1], arm: "tip", hold: "tip" },
  reach: { arm: "reach" }, gifts: { arm: "hold" }, wave: { arm: "wave" },
  bucket: { arm: "carry", hold: "bucket" }, swing: { legs: [-1, 1], arm: "swing", hold: "swing" }, fling: { legs: [-2, 2], arm: "fling", hold: "fling" }, empty: { arm: "carry", hold: "empty" },
  stoop: { legs: [-1, 1], dy: 2, arm: "stoop" }, flick: { legs: [-1, 1], arm: "tip" },
  dance: { legs: [-2, 2], arm: "side", back: "sideback" }, dance1: { legs: [1, -1], arm: "side", back: "sideback" },
});
const mans = (who, x = {}) => MPOSE.map((p) => man(p, x, who));
// A frame with its dark outline drawn in, one pixel more each side.
function outlined(f) {
  const W = f[0].length, at = (x, y) => (f[y] && f[y][x]) || ".";
  return Array.from({ length: f.length + 2 }, (_, j) => Array.from({ length: W + 2 }, (_, i) => {
    const x = i - 1, y = j - 1, ch = at(x, y);
    return ch !== "." ? ch : at(x - 1, y) + at(x + 1, y) + at(x, y - 1) + at(x, y + 1) !== "...." ? "o" : ".";
  }).join(""));
}
const bared = (f) => f.slice(1, -1).map((r) => r.slice(1, -1).replace(/o/g, "."));
// Only what an overlay adds to a pose, its outline included.
const added = (with_, without) => with_.map((f, i) => { const a = outlined(f), b = outlined(without[i]); return a.map((r, y) => [...r].map((ch, k) => (ch !== b[y][k] ? ch : ".")).join("")); });
const BARE = mans("lad");
const layer = (x, who = "lad") => added(mans(who, x), who === "lad" ? BARE : mans(who));

// ---- a woman (rows 0 to 19, columns -4 to 21): the girl (plain festive
// dress, a braid, bare head) and the hostess (grey hair under a kerchief).
const WARM = {
  down: [[1, 1], [1, 2], [1, 3]], pin: [[2, 0], [3, 1], [4, 1], [5, 1]], give: [[2, 1], [3, 2], [4, 2], [5, 2]], laugh: [[2, 1], [3, 1], [4, 0]], backlaugh: [[-2, 1], [-3, 1], [-4, 0]],
  wave: [[2, 0], [3, -1], [4, -2], [4, -4]], up: [[2, 0], [3, 0], [4, -1], [5, -2], [5, -3]], backup: [[-2, 0], [-3, 0], [-4, -1], [-5, -2], [-5, -3]], low: [[2, 1], [3, 2], [4, 2]], carry: [[2, 1], [3, 1], [3, 0]],
  side: [[2, 1], [3, 1], [4, 1], [5, 0]], sideback: [[-2, 1], [-3, 1], [-4, 1], [-5, 0]], brolly: [[-2, 1], [-3, 1], [-4, 1], [-5, 1], [-6, 1]],
};
function woman(p = {}, x = {}, who = "girl") {
  const g = grid(26, 20), [P, H] = shifted(g, 4, 0), dy = p.dy || 0, host = who === "host";
  const dress = host ? "p" : "t", light = host ? "p" : "T", hair = host ? "u" : "a";
  // the head: the hair (or the kerchief), a round face with both eyes, cheeks
  H(5, 9, 1 + dy, hair); H(4, 10, 2 + dy, hair); H(4, 11, 3 + dy, hair); H(4, 5, 4 + dy, hair); H(4, 5, 5 + dy, hair); H(4, 5, 6 + dy, hair); H(4, 6, 7 + dy, hair);
  H(9, 11, 3 + dy, "s"); for (let y = 4; y <= 6; y++) H(6, 11, y + dy, "s"); H(7, 10, 7 + dy, "s");
  P(6, 5 + dy, "F"); P(11, 5 + dy, "F");
  // laughing: the eyes shut to two lines, the mouth wide open
  if (p.laugh) { H(7, 8, 4 + dy, "k"); H(10, 11, 4 + dy, "k"); H(8, 10, 6 + dy, "n"); H(8, 10, 7 + dy, "d"); }
  else { P(8, 4 + dy, "k"); P(10, 4 + dy, "k"); H(9, 10, 6 + dy, "d"); }
  if (host) { H(6, 8, 3 + dy, "G"); P(6, 4 + dy, "G"); P(3, 7 + dy, "u"); P(3, 8 + dy, "u"); P(2, 9 + dy, "u"); for (const [kx, ky] of [[7, 2], [5, 5], [9, 1]]) P(kx, ky + dy, "n"); }
  else { for (let y = 6; y <= 10; y++) P(3, y + dy, "a"); P(3, 11 + dy, "f"); }
  // the dress: a white collar, the bodice, the skirt
  H(6, 10, 8 + dy, "n");
  for (let y = 9 + dy; y <= 11; y++) H(6, 10, y, dress);
  for (let y = 12; y <= 16; y++) H(6 - Math.floor((y - 10) / 2), 10 + Math.floor((y - 10) / 2), y, dress);
  if (!host) H(3, 13, 16, light);
  const lg = p.legs || [0, 0];
  if (lg === "tuck") { H(6, 7, 17, "s"); H(9, 10, 17, "s"); H(5, 7, 18, "k"); H(9, 11, 18, "k"); }
  else { const [a, b] = lg; H(6 + a, 7 + a, 17, "s"); H(9 + b, 10 + b, 17, "s"); H(6 + a, 7 + a, 18, "s"); H(9 + b, 10 + b, 18, "s"); H(5 + a, 7 + a, 19, "k"); H(9 + b, 11 + b, 19, "k"); }
  const arm = (sh, path) => { path.forEach(([ax, ay], i) => P(sh[0] + ax, sh[1] + ay + dy, i === path.length - 1 ? "s" : light)); const e = path[path.length - 1]; return [sh[0] + e[0], sh[1] + e[1] + dy]; };
  if (x.brolly) arm([7, 9], WARM.brolly); else if (p.back) arm([7, 9], WARM[p.back]);
  const [hx, hy] = arm([9, 9], WARM[p.arm || "down"]);
  if (p.hold === "flower") { H(hx + 1, hx + 2, hy - 3, "f"); H(hx, hx + 3, hy - 2, "f"); P(hx + 1, hy - 2, "y"); H(hx + 1, hx + 2, hy - 1, "f"); P(hx + 1, hy, "e"); P(hx + 1, hy + 1, "e"); }
  if (p.hold === "egg") eggAt(P, hx - 1, hy - EGG.length);
  if (p.hold === "plate") plateAt(P, H, hx - 2, hy - 4);
  if (p.hold === "tray") { H(hx - 1, hx + 9, hy, "l"); eggAt(P, hx + 1, hy - EGG.length); eggAt(P, hx + 6, hy - EGG.length); }
  // the cloth hangs folded over her arm, longer at the back
  if (p.hold === "cloth") { H(hx - 3, hx + 2, hy - 1, "n"); for (let k = 0; k < 6; k++) for (let c = -3; c <= 3; c++) if (k < 5 || c < 1) P(hx + c, hy + k, c === -1 || c === 2 ? "c" : "n"); }
  if (p.hold === "jug") jugAt(P, H, hx, hy - 2);
  if (x.wet) { P(6, 1 + dy, "q"); P(9, 1 + dy, "q"); P(8, 2 + dy, "I"); P(4, 3 + dy, "q"); P(5, 5 + dy, "q"); P(3, 9 + dy, "q"); }
  return out(g);
}
const [WPOSE, G] = named({
  walk: { legs: [-1, 1] }, walk1: {}, walk2: { legs: [1, -1] }, walk3: {},
  jump: { legs: "tuck", arm: "wave" }, slip: { legs: [-2, 2], arm: "up" }, stand: {}, laugh: { arm: "laugh", back: "backlaugh", laugh: 1 },
  pin: { arm: "pin", hold: "flower" }, egg: { arm: "give", hold: "egg" }, plate: { arm: "give", hold: "plate" }, wave: { arm: "wave" }, up: { arm: "up", back: "backup", laugh: 1 },
  tray: { arm: "carry", hold: "tray" }, cloth: { arm: "low", hold: "cloth", dy: 1 }, jug: { arm: "carry", hold: "jug" },
  dance: { legs: [-2, 2], arm: "side", back: "sideback", laugh: 1 }, dance1: { legs: [1, -1], arm: "side", back: "sideback", laugh: 1 },
  // under the drops: a small curtsy, laughing
  sprinkled: { legs: [-1, 1], arm: "laugh", back: "backlaugh", laugh: 1, dy: 2 },
});
const womans = (who, x = {}) => WPOSE.map((p) => woman(p, x, who));
// dark glasses, also over eyes shut with laughing
const shadesOf = (poses, row, x0, x1, dx, dy) => (f, i) => [row + (poses[i].dy || 0) + dy, x0 + dx, x1 + dx];

// ---- the open carriage and its horse, facing right, 52 × 28. The musician
// always rides behind, with his accordion (music); lad: the young man in front,
// who drives; flower: "lad", on his lapel, or "all", on both; collar: turned up, a hand on the hat. k: 0-3
// the step of the horse and the wheels, 4 standing, the bellows drawn out.
function wheel(gr, cx, cy, r, turn) {
  const [P] = pen(gr);
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x, y); if (d <= r + 0.3 && d > r - 0.9) P(cx + x, cy + y, "a"); }
  for (let t = 1; t < r; t++) for (const [sx, sy] of turn ? [[1, 1], [-1, 1], [1, -1], [-1, -1]] : [[1, 0], [-1, 0], [0, 1], [0, -1]]) P(cx + sx * (turn ? Math.round(t * 0.75) : t), cy + sy * (turn ? Math.round(t * 0.75) : t), "l");
  P(cx, cy, "y");
}
// the accordion before his chest, 6 rows, its left top (x, y): white keys, a
// green end, the bellows' folds (drawn out: open), the other green end
function accordion(P, V, x, y, open) {
  const w = open ? 5 : 3, e = x + 3 + w;
  V(x, y, y + 5, "n"); V(x + 1, y, y + 5, "n"); for (const k of [1, 3, 4]) P(x + 1, y + k, "k"); V(x + 2, y, y + 5, "t");
  for (let b = 0; b < w; b++) V(x + 3 + b, y + (b % 2), y + 5 - (b % 2), b % 2 ? "k" : "y");
  V(e, y, y + 5, "t"); V(e + 1, y, y + 5, "t"); P(e, y + 1, "n"); P(e, y + 4, "n");
  P(x + 2, y + 2, "s"); P(e + 1, y + 2, "s"); P(e + 1, y + 3, "s");
}
function carriage({ lad = true, flower = "", collar = false, music = true } = {}, k = 0) {
  const gr = grid(52, 28), [P, H, V] = pen(gr);
  // the riders, seated, above the side of the carriage
  [[11, "x"], [21, "m"]].slice(0, lad ? 2 : 1).forEach(([x, suit], n) => {
    H(x, x + 3, 3, "k"); H(x, x + 3, 4, "k"); H(x, x + 3, 5, "d"); H(x - 2, x + 5, 6, "k");
    for (let y = 7; y <= 9; y++) { H(x, x + 3, y, "s"); P(x - 1, y, "a"); }
    P(x + 2, 7, "k"); P(x + 4, 8, "s");
    for (let y = 10; y <= 15; y++) H(x - 1, x + 4, y, suit);
    V(x + 3, 10, 13, "n");
    if (collar) { const c = n ? "j" : "K"; V(x - 2, 8, 10, c); V(x - 1, 7, 10, c); P(x, 10, c); P(x + 5, 9, c); V(x + 4, 9, 10, c); }
    if (collar && n) { V(x + 6, 8, 11, suit); P(x + 5, 11, suit); P(x + 6, 7, "s"); P(x + 5, 6, "s"); }
    if (flower === "all" || (flower && n)) { H(x, x + 1, 10, "f"); H(x - 1, x + 2, 11, "f"); P(x, 11, "y"); H(x, x + 1, 12, "f"); P(x, 13, "e"); }
  });
  // the open body: a high curled back, the low side, the footboard
  V(4, 9, 16, "a"); H(5, 6, 9, "a"); V(5, 10, 16, "R");
  for (let y = 14; y <= 19; y++) H(6, 29, y, y === 14 ? "P" : y === 19 ? "a" : "R");
  H(9, 25, 16, "P"); V(30, 16, 19, "a"); H(30, 32, 16, "a");
  if (music) accordion(P, V, 8, flower === "all" ? 13 : 10, k >= 2);
  wheel(gr, 10, 22, 5, k % 2 === 1); wheel(gr, 27, 23, 4, k % 2 === 1);
  // the shaft
  H(30, 37, 19, "a");
  // the horse: tail, body, neck, head
  const legs = [[[0], [0]], [[1], [-1]], [[0], [0]], [[-1], [1]]][k % 4];
  V(34, 13, 19, "H"); V(33, 15, 20, "H"); P(35, 13, "H");
  for (let y = 13; y <= 19; y++) H(36, 45, y, "h");
  H(37, 44, 12, "h"); H(37, 44, 20, "h");
  for (let y = 6; y <= 13; y++) H(43 - Math.floor((y - 6) / 3), 47 - Math.floor((y - 6) / 3), y, "h");
  H(44, 50, 6, "h"); H(45, 51, 7, "h"); H(45, 51, 8, "h"); H(48, 51, 9, "H"); P(48, 7, "k");
  P(45, 4, "h"); P(45, 5, "h"); P(47, 5, "H");
  V(42, 6, 9, "H"); V(41, 9, 12, "H"); P(43, 5, "H"); P(44, 5, "H");
  // the rein: from the young man's hand, or hung on the front while he is down
  // (a thin line, so it is drawn once the picture has its outline)
  if (lad) P(26, 12, "s");
  // the legs: the near hind and fore leg, the far ones (darker) out in step
  const step = (x, to, y0, y1, w, ch) => { for (let y = y0; y <= y1; y++) { const at = x + Math.round(to * (y - y0) / (y1 - y0)); H(at, at + w - 1, y, ch); } };
  const [[near], [far]] = legs;
  if (far) { step(39, far * 2, 21, 26, 1, "H"); step(42, -far * 2, 21, 26, 1, "H"); }
  step(36, near * 2, 21, 26, 2, "h"); step(44, -near * 2, 21, 26, 2, "h");
  H(36 + near * 2, 37 + near * 2, 27, "k"); H(44 - near * 2, 45 - near * 2, 27, "k");
  // the harness: the collar and the back strap, with their bells
  line(gr, 41, 11, 45, 17, "k"); line(gr, 39, 12, 39, 20, "k"); H(32, 39, 16, "k"); H(47, 50, 9, "k");
  for (const [x, y] of [[42, 15], [44, 18], [39, 21], [46, 11]]) { P(x, y, "y"); P(x + 1, y, "y"); P(x, y + 1, "P"); P(x + 1, y + 1, "y"); }
  const all = outlined(out(gr)).map((r) => [...r]);
  line(all, lad ? 28 : 31, lad ? 13 : 16, 48, 10, "k");
  return out(all);
}
const carriages = (o) => [0, 1, 2, 3, 4].map((k) => carriage(o, k));
const CART_KEYS = [false, true].flatMap((lad) => (lad ? ["", "lad", "all"] : ["", "all"]).flatMap((flower) => [false, true].flatMap((collar) => [false, true].map((music) => ({ lad, flower, collar, music })))));
const cartName = ({ lad, flower, collar, music }) => `cart${lad ? 2 : 1}${{ lad: "l", all: "f" }[flower] || ""}${collar ? "c" : ""}${music ? "m" : ""}`;

// ---- the yard: the well, the table, the house door
// The well (26 × 22): two posts and a beam, a low stone curb, the bucket on
// its rim and the glass jug beside it, where a hand from the right reaches
// both. jug: it stands there; water: "full", "ice" (a skin of ice),
// "cracked"; snow on the beam and the rim.
function well(jug, water, snow) {
  const gr = grid(26, 22), [P, H, V] = pen(gr);
  H(1, 19, 1, "a"); H(1, 19, 2, "W"); V(2, 3, 15, "W"); V(18, 3, 15, "W"); V(6, 3, 8, "l"); H(5, 7, 9, "x");
  H(0, 24, 16, "z");
  for (let y = 17; y <= 21; y++) { H(1, 23, y, "Z"); for (let x = 1 + ((y % 2) * 2); x <= 22; x += 4) H(x, x + 2, y, "z"); }
  // the bucket on the rim
  H(10, 16, 11, "i"); H(11, 15, 11, water === "full" ? "q" : "I");
  if (water === "ice") H(11, 15, 11, "n");
  if (water === "cracked") { P(12, 11, "k"); P(14, 11, "k"); P(11, 10, "I"); P(16, 9, "I"); P(9, 9, "I"); }
  for (let y = 12; y <= 15; y++) H(10, 16, y, y === 13 ? "x" : "W");
  if (jug) jugAt(P, H, 20, 11);
  if (snow) { H(2, 8, 0, "n"); H(11, 17, 0, "n"); H(0, 3, 15, "n"); H(5, 8, 15, "n"); }
  return out(gr);
}
const WELLS = [false, true].flatMap((jug) => ["full", "ice", "cracked"].flatMap((w) => [false, true].map((snow) => well(jug, w, snow))));
const wellFrame = (jug, water, snow) => (jug ? 6 : 0) + ["full", "ice", "cracked"].indexOf(water) * 2 + (snow ? 1 : 0);
// The table (28 × 18): 0 bare boards, 1 the white cloth, 2 the gifts laid:
// flowers in a pot, decorated eggs, a plate of cakes. flap: the cloth lifted
// by the wind.
const TABLE_EGG = [".EE.", ".EE.", "EEEE", "yyyy", ".EE."];
function table(stage, flap, snow) {
  const gr = grid(28, 18), [P, H, V] = pen(gr);
  H(2, 25, 9, "l"); H(2, 25, 10, "W"); V(5, 11, 17, "a"); V(22, 11, 17, "a");
  if (stage) { H(1, 26, 9, "n"); for (let y = 10; y <= 13; y++) H(1 + (flap && y > 11 ? y - 11 : 0), 26, y, "n"); H(1 + (flap ? 2 : 0), 26, 13, "c"); if (flap) { P(27, 10, "n"); P(27, 11, "c"); } }
  if (stage === 2) {
    // the flowers, in a plain pot
    H(2, 5, 7, "R"); H(2, 5, 8, "R"); V(3, 4, 6, "e"); V(5, 4, 6, "e"); P(2, 5, "e");
    H(2, 3, 2, "f"); H(2, 3, 3, "f"); H(5, 6, 3, "F"); H(5, 6, 4, "F"); P(4, 1, "y"); P(4, 2, "y");
    // eggs: narrow at the top, a dotted band
    [[8, "E", "y"], [13, "u", "n"]].forEach(([x, c, b]) => TABLE_EGG.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") P(x + i, 4 + j, ch === "E" ? c : b); })));
    plateAt(P, H, 18, 5);
  }
  if (snow) { H(1, 2, 8, "n"); H(26, 27, 8, "n"); }
  return out(gr);
}
const TABLES = [0, 1, 2].flatMap((s) => [false, true].flatMap((flap) => [false, true].map((snow) => table(s, flap, snow))));
const tableFrame = (stage, flap, snow) => stage * 4 + (flap ? 2 : 0) + (snow ? 1 : 0);
// The house's doorstep (24 × 30): a tiled eave, whitewash, the open door, a step.
function door(snow) {
  const gr = grid(24, 30), [P, H, V] = pen(gr);
  H(3, 20, 1, "R"); H(1, 22, 2, "R"); H(0, 23, 3, "d"); H(0, 23, 4, "R");
  for (let y = 5; y <= 27; y++) H(2, 21, y, "n");
  for (let y = 9; y <= 27; y++) H(6, 17, y, "a");
  H(6, 17, 8, "W"); V(5, 8, 27, "W"); V(18, 8, 27, "W");
  V(9, 10, 27, "b"); V(14, 10, 27, "b"); P(15, 18, "y");
  H(3, 20, 28, "z"); H(1, 22, 29, "Z");
  if (snow) { H(3, 20, 0, "n"); H(1, 3, 1, "n"); H(20, 22, 1, "n"); }
  return out(gr);
}
const DOORS = [door(false), door(true)];
// The older man's bucket set down: full, or empty (its dark inside to be
// seen), the handle hung down at its side.
const BUCKETS_DOWN = ["q", "k"].map((c) => [".iiiii.", `i${c.repeat(5)}i`, "WiiiiiW", "WWWWWWx", "xxxxxxx", ".WWWWx.", ".WWWWW."]);

// ---- the umbrellas: each is held up behind its owner's back, its shaft clear
// of both faces and its canopy clear of the jug (the numbers: UMBRELLAS)
const BROLLY = [...UMBRELLA.slice(0, 5), "u.u.u.u.k.u.u.u.u", ...Array(12).fill("........k........")];
const HERS = ["....fffffff....", "..ffFFFFFFFff..", ".fFFFFFFFFFFFf.", "fffffffffffffff", "f.f.f.fkf.f.f.f", ...Array(15).fill(".......k.......")];

// ---- the small pictures
const DROP = [[".Q.", "QqQ", ".Q."]];
const HEART = [[".f.f.", "fffff", ".fff.", "..f.."]];
const NOTE = [["..nn.", "..n.n", "..n..", "..n..", "nnn..", "nnn.."], ["...n.", "...n.", "...n.", ".nnn.", ".nnn.", "....."]];
const BELL = [["..k..", ".yyy.", ".yny.", ".yyy.", "yyyyy", "..P.."]];

// ---- the art
const art = (frames) => ({ frames, pal: VP_PAL });
const over = (frames) => ({ frames, pal: VP_PAL, ring: false });
const LAD = BARE, GIRL = womans("girl"), HOST = womans("host");
const SNOW = (frames) => over(snowTop(frames, { rel: true }));
const ART = {
  lad: art(LAD), older: art(mans("older")), girl: art(GIRL), host: art(HOST),
  ladFlower: over(layer({ flower: true })), ladEgg: over(layer({ egg: true })), ladCake: over(layer({ cake: true })), ladCollar: over(layer({ collar: true })),
  olderCollar: over(layer({ collar: true }, "older")), olderFull: over(layer({ pail: "full" }, "older")), olderEmpty: over(layer({ pail: "empty" }, "older")),
  olderFlower: over(layer({ flower: true }, "older")), olderEgg: over(layer({ egg: true }, "older")),
  girlWet: over(added(womans("girl", { wet: true }), GIRL)), hostWet: over(added(womans("host", { wet: true }), HOST)),
  ladHand: over(layer({ brolly: true })), girlHand: over(added(womans("girl", { brolly: true }), GIRL)), hostHand: over(added(womans("host", { brolly: true }), HOST)),
  ladBrolly: art([BROLLY]), herBrolly: art([HERS]),
  ladSnow: over(snowTop(LAD, { on: "k", rel: true })), olderSnow: over(snowTop(mans("older"), { on: "k" })), girlSnow: SNOW(GIRL), hostSnow: SNOW(HOST),
  ladShades: over(shadesOn(LAD, shadesOf(MPOSE, 6, 8, 10, 8, 3))), girlShades: over(shadesOn(GIRL, shadesOf(WPOSE, 4, 7, 11, 4, 0))),
  ...Object.fromEntries(CART_KEYS.map((k) => [cartName(k), over(carriages(k))])),
  cartSnow1: SNOW(carriages({ lad: false }).map(bared)), cartSnow2: SNOW(carriages({ lad: true }).map(bared)),
  well: art(WELLS), table: art(TABLES), door: art(DOORS), bucket: art(BUCKETS_DOWN),
  drop: over(DROP), heart: art(HEART), note: art(NOTE), bell: art(BELL),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scenes of each cell of the day (the small hours, dawn, morning,
// afternoon, dusk, the evening); a window's sequences go round them.
const CYCLE = [["rest"], ["lay"], ["sprinkle"], ["round", "buckets"], ["home"], ["home"]];
const sceneOf = (ctx) => CYCLE[cell(ctx)];
const FEW = 5; // drops for the girl, a second pour in the heat included
// One sequence, n of the window: its scene, its beats in order, and what
// the weather changes.
function beatOf(ctx, n = 0) {
  const list = sceneOf(ctx), scene = list[n % list.length], f = ctx.family, wind = windOf(ctx);
  const rain = f === "rain" || f === "storm", frost = ctx.band === "freezing", hot = ctx.band === "hot";
  const wild = WILD(f), chill = !hot && (frost || ctx.band === "cold" || wind >= 2);
  const visit = scene === "sprinkle" || scene === "round";
  // (nobody can dance hand in hand under umbrellas)
  const dance = !wild && !rain && (scene === "round" || (scene === "sprinkle" && chill));
  const byHand = frost || wild;
  const beats = {
    rest: ["out", "jug", "look", "in"],
    lay: ["cloth", "gifts", "look", "away"],
    home: ["bells", "farewell", "drive"],
    buckets: ["door", "older", ...(byHand ? ["stoop", "flick"] : ["swing", "douse"]), "laugh", "flower", "gifts", "leave"],
    sprinkle: ["bells", "arrive", "down", "greet", "dip", "pour", "laugh", "flower", "egg", "show", "board", "leave"],
  }[scene === "round" ? "sprinkle" : scene].slice();
  if (visit && frost) beats.splice(beats.indexOf("dip"), 0, "ice");
  if (visit && hot) beats.splice(beats.indexOf("laugh") + 1, 0, "again");
  if (dance) beats.splice(beats.indexOf("egg"), 0, "dance");
  // who is wetted, with what, and how much; again: of these, in the second pour
  const water = visit ? { on: "girl", vessel: "jug", drops: FEW, again: hot ? 2 : 0 }
    : scene === "buckets" ? { on: "host", vessel: byHand ? "hand" : "bucket", drops: byHand ? 4 : 9, again: 0 } : null;
  return {
    scene, beats, water, rain, frost, chill, wild, snow: f === "snow",
    music: !wild, speed: wild ? 1.6 : 1,
    well: frost ? "ice" : "full",
    flap: wind >= 2,
  };
}
// What stands in the yard beside the well: "door", the house's doorstep;
// "home", nothing, and the well at the other end; "early", the table before
// anyone comes; "table", the table by day.
const sideOf = (scene) => ({ buckets: "door", home: "home", rest: "early", lay: "early" }[scene] || "table");
// The yard's places, px from its left, on a stage w wide. The girl waits an
// arm's length from the man (reach): his jug ends over her hair, her face
// free; she comes near only to pin the flower. The dancers stand hand in hand.
// table: its middle, or 0: on a narrow yard it has no room beside the visit,
// but before the carriage comes it stands where that will. For the drive home
// the carriage, the girl and the well stand in this order from the left, so
// that it passes neither.
function placesOf(w, side = "table") {
  const man = 170, end = w - 30, home = side === "home", laid = side === "early" || side === "table";
  return {
    cart: home ? w - 142 : 54, down: 62, well: home ? w - 28 : 136, bucket: man - 13, man, girl: home ? w - 70 : man + 28, pin: man + 18, stand: man + 35, side: end,
    table: !laid ? 0 : w >= 292 ? end : side === "early" ? 36 : 0, door: end - 6, older: end - 48, out: Math.min(man + 62, w - 16), dance: [man - 8, man + 20, man + 48],
  };
}
const STAGE = 296, LEAST = 236;

// ---- the yard (a decoration for the window)
// What stands there when a scene opens and once it is over: side (sideOf), the well's and the table's frame.
function yardAt(P, end) {
  const { scene, flap, snow } = P;
  return {
    side: sideOf(scene), snow,
    well: wellFrame(scene !== "rest" || !!end, end && P.frost && P.beats.includes("ice") ? "cracked" : P.well, snow),
    table: scene === "rest" || (scene === "lay" && !end) ? tableFrame(0, false, snow) : tableFrame(2, flap, snow),
  };
}
const yardKey = (D) => [D.side, D.well, D.table, D.snow ? 1 : 0].join("|");
// The yard on card, w wide: the one that stands, or, when the show has moved
// to another card (a scroll) or the card's width changed (a resize), a new
// one there and the old one gone.
function yardOn(run, S, P, card, w) {
  if (!card) return null;
  const st = run.vp, old = st.yard;
  if (old && !old.dead && !old.leaving && old.data.el === card.el && old.data.w === w) return old;
  if (old && !old.dead) DECOR.retire(old);
  const at = yardAt(P);
  return (st.yard = run.decorate({
    id: "vp-yard", zone: "top-left", w, h: S.door.h, inset: 4, sink: 2,
    data: { el: card.el, w, ...at, key: yardKey(at) },
    pick: onCardEl(card.el),
    draw(box) {
      const [side, wellF, tableF, snow] = box.data.key.split("|"), q = placesOf(box.w, side), put = (sp, f, cx, cls) => frameHtml(sp, +f, cx - sp.w / 2, box.h - sp.h, { cls, foot: true });
      // the doorstep has the door alone; from dusk the table is carried in
      box.el.innerHTML = side === "door" ? put(S.door, snow, q.side, "vp-door")
        : put(S.well, wellF, q.well, "vp-well") + (q.table ? put(S.table, tableF, q.table, "vp-table") : "");
    },
    grow: (box) => fadeIn(box, 600),
  }));
}
// The yard's data to o: at once (a hand takes the jug), or by a cross-fade of ms.
function setYard(run, d, o, ms = 0) {
  if (!d || d.dead) return Promise.resolve(true);
  Object.assign(d.data, o);
  const key = yardKey(d.data);
  if (ms) return fadeFrame(run, d, key, ms, "key");
  setDecor(d, "key", key);
  return Promise.resolve(true);
}
// The same from a beat: the yard on the card, or, with no card, the things
// that stand along the bottom edge (X.props).
function yardTo(X, o) {
  if (X.yard) setYard(X.run, X.yard, o);
  for (const k of ["well", "table"]) if (X.props[k] && k in o) X.C.pose(X.props[k], o[k], 1);
}
// with no card: the well and the table, or the doorstep, as in the yard
function standProps(X) {
  const at = yardAt(X.P), { q, C, S } = X;
  const stand = (k, x, f) => { const a = (X.props[k] = C.actor(S[k], k, {})); C.place(a, X.at(x), X.y, 1); C.pose(a, f, 1); };
  if (at.side === "door") return stand("door", q.side, at.snow ? 1 : 0);
  stand("well", q.well, at.well);
  if (q.table) stand("table", q.table, at.table);
}

// ---- the people
const COLLARS = { lad: "ladCollar", older: "olderCollar" };
// where each umbrella hangs on its owner (px, the sprite's top left)
const UMBRELLAS = { lad: ["ladBrolly", "ladHand", 6, -4], girl: ["herBrolly", "girlHand", -4, -16], host: ["herBrolly", "hostHand", -4, -16] };
function actor(X, sheet, name, o = {}) {
  const { C, S, run, look, P } = X;
  const male = sheet === "lad" || sheet === "older", k = P.speed;
  const a = C.actor(S[sheet], name, {
    speed: (o.speed || 46) * k, cycle: 520 / k,
    dress: (el) => {
      LOOKS.dress(run, el, look, {
        strips: { snow: S[`${sheet}Snow`], shades: sheet === "lad" ? S.ladShades : sheet === "girl" ? S.girlShades : null },
        // (one lantern between two who stand close: a second would wash out the first)
        glow: o.dark ? null : 90, brow: male ? [4, 18] : [4, 8], mouth: male ? [7, 26] : [6, 15],
      });
      if (o.brolly && look.acc === "umbrella") {
        const [canopy, hand, x, y] = UMBRELLAS[sheet];
        el.fl.insertBefore(run.wear(el, S[canopy], x, y, "umbrella"), el.fr); // behind the body
        run.wear(el, S[hand], null, null, "umbrella");
      }
    },
  });
  if (P.chill && COLLARS[sheet]) C.wear(a, S[COLLARS[sheet]], "collar");
  return a;
}
const fade = (X, a, from, to, ms = 500) => $(X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: from }, { ...X.C.at(a, a.x, a.y), opacity: to }], ms));
// a figure appears where it stands (fading in)
async function comeOut(X, a, x, d, f, ms = 450) {
  X.C.place(a, x, X.y, d);
  X.C.pose(a, f, d);
  return fade(X, a, 0, 1, ms);
}
async function walk(X, a, x, stand, d) {
  await $(X.C.walk(a, X.L, x));
  if (stand != null) X.C.pose(a, stand, d || a.d);
  return true;
}
// the same with a pose held (something carried)
async function carryTo(X, a, x, frame, d) {
  a.still = frame;
  await $(X.C.walk(a, X.L, x));
  a.still = null;
  X.C.pose(a, frame, d || a.d);
  return true;
}
const rest = (X, ms) => $(X.C.wait(ms));
// A small picture rising from (x, y) (its bottom centre, screen px), its
// whole place in the transform, as the core's keep-clear rule reads it.
function floatUp(X, sp, x, y, o = {}) {
  const { run } = X, up = o.up || 16, dx = o.dx || 0, el = frameEl(sp, o.frame || 0, 0, 0, { cls: o.cls, attrs: X.fixed ? "data-sf-fixed" : "" });
  const at = (mx, my, k) => `translate(${Math.round(x - sp.w / 2 + mx)}px,${Math.round(y - sp.h + my)}px) scale(${k})`;
  run.stage.appendChild(el);
  run.fx(el, [{ transform: at(0, 0, 0.6), opacity: 0 }, { transform: at(dx * 0.3, -up * 0.4, 1), opacity: 1, offset: 0.25 }, { transform: at(dx * 0.7, -up * 0.8, 1), opacity: 1, offset: 0.7 }, { transform: at(dx, -up, 1), opacity: 0 }],
    { duration: o.ms || 1300, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
// over a figure's head (its art's empty rows above it: head)
function above(X, a, head, sp, o = {}) {
  if (shown(a.el)) floatUp(X, sp, a.x + (o.x || 0), a.y - head, o);
}
const HEAD = 40; // the girl's and the hostess's height, px
// the harness bells: small bells ringing over the horse's mane and back
const CART_RIDER = -26, CART_HORSE = 34;
async function ring(X, n = 3) {
  for (let i = 0; i < n; i++) {
    const { x } = actorAt(X.cart.el) || X.cart;
    floatUp(X, X.S.bell, x + X.cart.d * (CART_HORSE - (i % 2) * 22), X.y - 52 + (i % 2) * 10, { up: 14, dx: i % 2 ? -6 : 6, ms: 1200, cls: "vp-bell" });
    await rest(X, 260);
  }
}
// the accordion: the bellows in and out, and notes over the musician, until
// X.music is off
async function play(X) {
  for (let i = 0; X.music && !X.C.halted && !X.run.dead; i++) {
    if (!X.rolling) X.C.pose(X.cart, i % 2 ? 0 : 4);
    if (i % 4 === 0) { const { x } = actorAt(X.cart.el) || X.cart; floatUp(X, X.S.note, x + CART_RIDER * X.cart.d, X.y - 54, { frame: (i / 4) % 2, up: 12, dx: 6, cls: "vp-note" }); }
    if (!(await X.C.wait(360))) return;
  }
}
// drops shaken one after another from (from) in a small arc onto a's hair
async function drops(X, from, a, n, land, every = 240) {
  const { C, S } = X, all = [];
  for (let i = 0; i < n; i++) {
    const to = { x: a.x - 6 + (i % 3) * 7, y: a.y - land };
    all.push(C.toss(S.drop, 0, from, to, 9 + (i % 2) * 4, 560, { attrs: `data-vp="drop"${X.fixed ? " data-sf-fixed" : ""}` })
      .then((ok) => { if (ok) puff(X.run, to.x, to.y, { n: 2, spread: 10, ms: 260, colour: "#3f8fd8", fixed: X.fixed }); return ok; }));
    await rest(X, every);
  }
  await Promise.all(all);
  return true;
}

// ---- the carriage (data-vp-cart says which sheet it shows)
const sheetCart = (X, lad) => cartName({ lad, flower: X.flowered, collar: X.P.chill, music: X.P.music });
function swapCart(X, lad) {
  const name = sheetCart(X, lad), snow = X.cart.el.querySelector('[data-look="snow"]');
  X.C.swap(X.cart, X.S[name]);
  X.cart.el.dataset.vpCart = name;
  // the snow on the hats goes with the hats
  if (snow) snow.src = X.S[`cartSnow${lad ? 2 : 1}`].url;
}
// the young man's seat (his feet, behind the side of the carriage)
const seat = (X) => ({ x: X.cart.x - X.cart.d * 6, y: X.cart.y - 14 });
function newCart(X, d) {
  const name = sheetCart(X, true);
  const a = X.C.actor(X.S[name], "carriage", {
    speed: 62 * X.P.speed, cycle: 440 / X.P.speed,
    dress: (el) => LOOKS.dress(X.run, el, { ...X.look, acc: X.look.acc === "snow" ? "snow" : null, sweat: false, breath: false }, { strips: { snow: X.S.cartSnow2 }, glow: 110 }),
  });
  a.el.dataset.vpCart = name;
  return a;
}
// the carriage rolls from x0 to x1 (stage px); o: in, out (it fades at that
// end), speed
async function roll(X, x0, x1, d, o = {}) {
  const { C, cart } = X, a0 = X.at(x0), a1 = X.at(x1), ms = (Math.abs(a1 - a0) / ((o.speed || 62) * X.P.speed)) * 1000;
  const at = (u, opacity) => ({ ...C.at(cart, a0 + (a1 - a0) * u, X.y), opacity, offset: u });
  X.rolling = true;
  C.place(cart, a0, X.y, d);
  C.pose(cart, -1, d);
  cart.x = a1;
  await $(C.move(cart.el, [at(0, o.in ? 0 : 1), ...(o.in ? [at(0.3, 1)] : []), ...(o.out ? [at(1 - 50 / Math.abs(a1 - a0), 1)] : []), at(1, o.out ? 0 : 1)], ms));
  C.pose(cart, 0, d);
  X.rolling = false;
  return true;
}

// ---- the beats
// how a young man stands: in the cold or the wind, a hand on his hat
const standing = (X) => (X.P.chill ? M.hat : M.stand);
// where the water leaves the tipped jug: just past its lip
const mouthOf = (lad) => ({ x: lad.x + 28, y: lad.y - 40 });
const water = (X, x, n) => puff(X.run, x, X.y - 24, { n, spread: 8, colour: "#3f8fd8", fixed: X.fixed });
const VISIT = {
  bells: async (X) => {
    X.cart = newCart(X, 1);
    X.C.place(X.cart, X.at(-20), X.y, 1);
    X.cart.el.style.opacity = "0";
    // heard before it is seen
    for (let i = 0; i < 2; i++) { floatUp(X, X.S.bell, X.at(18 + i * 22), X.y - 34 - i * 6, { up: 14, ms: 1000, cls: "vp-bell" }); await rest(X, 250); }
  },
  arrive: async (X) => {
    if (X.P.music) { X.music = true; X.playing = play(X); }
    await Promise.all([roll(X, -20, X.q.cart, 1, { in: true }), ring(X, 5)]);
  },
  down: async (X) => {
    const { C, q } = X, s = seat(X);
    const lad = X.lad = actor(X, "lad", "young-man", { speed: 60, brolly: true });
    C.place(lad, s.x, s.y, 1);
    swapCart(X, false);
    // down on the near side, and round in front of the horse
    await $(C.jump(lad, X.at(q.down), X.y, 8, M.jump, 420));
    C.pose(lad, standing(X), 1);
  },
  greet: async (X) => {
    // she comes out to the well and waits, an arm's length away
    const girl = X.girl = actor(X, "girl", "girl", { brolly: true, dark: true });
    await Promise.all([
      comeOut(X, girl, X.at(X.q.girl + 26), -1, G.stand).then(() => walk(X, girl, X.at(X.q.girl), G.wave)),
      // (against the wind and the cold he walks and greets her holding his hat)
      X.P.chill ? carryTo(X, X.lad, X.at(X.q.man), M.hat) : walk(X, X.lad, X.at(X.q.man), M.wave),
    ]);
    await rest(X, 500);
    X.C.pose(girl, G.stand, -1);
  },
  ice: async (X) => {
    await takeJug(X, "ice");
    await carryTo(X, X.lad, X.at(X.q.bucket), M.carry);
    await rest(X, 200);
    X.C.pose(X.lad, M.dip, -1);
    yardTo(X, { well: wellFrame(false, "cracked", X.P.snow) });
    puff(X.run, X.at(X.q.well + 2), X.y - 24, { n: 5, spread: 12, colour: "#e6f5fd", fixed: X.fixed });
    await rest(X, 450);
    X.C.pose(X.lad, M.carry, -1);
    await rest(X, 250);
  },
  dip: async (X) => {
    if (!X.P.frost) await takeJug(X, "full"); // (in frost he has it already)
    await carryTo(X, X.lad, X.at(X.q.bucket), M.carry, -1);
    X.C.pose(X.lad, M.dip, -1);
    water(X, X.at(X.q.well + 2), 3);
    await rest(X, 900);
    await carryTo(X, X.lad, X.at(X.q.man), M.carry, 1);
  },
  pour: async (X) => {
    const { C, lad, girl, P } = X;
    C.pose(lad, M.raise, 1);
    await rest(X, 450);
    C.pose(girl, G.sprinkled, -1);
    C.pose(lad, M.tip, 1);
    await rest(X, 250);
    await $(drops(X, mouthOf(lad), girl, P.water.drops - P.water.again, 32));
    C.wear(girl, X.S.girlWet, "wet");
    await rest(X, 700);
  },
  laugh: async (X) => {
    const { C, girl, lad, run, P } = X;
    if (!P.water.again) putJug(X);
    C.pose(girl, G.laugh, -1);
    if (!P.rain) above(X, girl, HEAD, X.S.heart, { up: 16, cls: "vp-heart" });
    for (let i = 0; i < 2; i++) { run.fx(girl.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-5px)" }, { transform: "translateY(0)" }], { duration: 300 }); await rest(X, 360); }
    if (!P.water.again) C.pose(lad, standing(X), 1);
    // (between the two umbrellas, once his is on his own side again)
    if (P.rain) above(X, girl, HEAD, X.S.heart, { x: -11, up: 16, cls: "vp-heart" });
    await rest(X, P.chill ? 600 : 300);
  },
  // the heat: she asks for more, arms up
  again: async (X) => {
    const { C, lad, girl, P } = X;
    C.pose(girl, G.up, -1);
    await rest(X, 500);
    C.pose(girl, G.sprinkled, -1);
    await $(drops(X, mouthOf(lad), girl, P.water.again, 32));
    await rest(X, 400);
    C.pose(girl, G.laugh, -1);
    putJug(X);
    await rest(X, 400);
    C.pose(lad, standing(X), 1);
  },
  flower: async (X) => {
    const { C, girl, lad, q, S } = X;
    C.pose(lad, M.stand, 1);
    await carryTo(X, girl, X.at(q.pin), G.pin);
    await rest(X, 1000);
    C.wear(lad, S.ladFlower, "flower");
    C.pose(girl, G.laugh, -1);
    await rest(X, 700);
    X.flowered = "lad";
    await stepBack(X, girl, q.girl);
  },
  // the round dance: hand in hand, to one side and back again
  dance: async (X) => {
    const { C, girl, lad, q, P } = X, spots = q.dance.map((x) => X.at(x)), who = [[lad, M], [girl, G]];
    // (the hostess joins them where the yard has room for three)
    if (q.table) {
      const host = X.host = actor(X, "host", "hostess", { dark: true });
      await comeOut(X, host, spots[2], -1, G.stand, 250);
      who.push([host, G]);
    }
    const hop = (dx, f, ms) => Promise.all(who.map(([a, F], i) => C.jump(a, spots[i] + dx, X.y, 6, F[f], ms / P.speed)));
    await $(hop(0, "dance", 300));
    for (const dx of [-6, 0, 6, 0, -6, 0]) await $(hop(dx, dx ? "dance1" : "dance", 330));
    C.pose(lad, M.stand, 1);
    C.pose(girl, G.laugh, -1);
    if (X.host) { C.pose(X.host, G.stand, -1); await fade(X, X.host, 1, 0, 300); X.host = null; }
    await Promise.all([walk(X, lad, X.at(q.man), M.stand, 1), stepBack(X, girl, q.girl)]);
  },
  egg: async (X) => {
    const { C, girl, lad, S } = X;
    C.pose(girl, G.egg, -1);
    await rest(X, 500);
    C.pose(lad, M.reach, 1);
    await rest(X, 700);
    C.wear(lad, S.ladEgg, "egg");
    C.pose(lad, M.gifts, 1);
    // the plate of cakes for his other hand, if it holds no umbrella
    if (!X.P.rain) {
      C.pose(girl, G.plate, -1);
      await rest(X, 700);
      C.wear(lad, S.ladCake, "cake");
      C.pose(lad, M.gifts, 1);
    }
  },
  // the whole exchange seen at once: the flower on his lapel, the egg in his hand
  show: async (X) => {
    const { C, girl, lad, q } = X;
    C.pose(girl, G.laugh, -1);
    await stepBack(X, girl, q.stand);
    C.pose(lad, M.gifts, 1);
    await rest(X, 1700);
  },
  board: async (X) => {
    const { C, q, lad } = X;
    C.pose(X.girl, G.wave, -1);
    await carryTo(X, lad, X.at(q.down), M.gifts);
    const s = seat(X);
    await $(C.jump(lad, s.x, s.y, 8, M.gifts, 420));
    swapCart(X, true);
    lad.el.style.opacity = "0";
  },
  leave: async (X) => {
    // on to the next farm
    await rest(X, 300);
    await Promise.all([roll(X, X.q.cart, -40, -1, { out: true }), ring(X, 4)]);
    X.music = false;
    await fade(X, X.girl, 1, 0, 500);
  },
};
// he turns to the well and reaches for the jug: it leaves the rim as it comes
// into his hand
async function takeJug(X, water) {
  X.C.pose(X.lad, M.reach, -1);
  await rest(X, 250);
  yardTo(X, { well: wellFrame(false, water, X.P.snow) });
  X.C.pose(X.lad, M.carry, -1);
}
// he turns and sets the jug back on the rim
function putJug(X) {
  X.C.pose(X.lad, M.carry, -1);
  X.run.later(350, () => {
    if (X.C.halted || X.C.done) return;
    yardTo(X, { well: wellFrame(true, X.P.frost ? "cracked" : "full", X.P.snow) });
    X.C.pose(X.lad, M.stand, -1);
  });
}
// she steps back a little, still facing him
async function stepBack(X, a, x) {
  const { C } = X, x0 = a.x, x1 = X.at(x);
  a.x = x1;
  return $(C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], 300));
}
const BUCKETS = {
  door: async (X) => {
    const host = X.host = actor(X, "host", "hostess");
    await comeOut(X, host, X.at(X.q.door), -1, G.stand);
  },
  older: async (X) => {
    const older = X.older = actor(X, "older", "older-man", { speed: 56, dark: true });
    await comeOut(X, older, X.at(20), 1, M.bucket);
    await carryTo(X, older, X.at(X.q.older), M.bucket);
    X.C.pose(X.host, G.wave, -1);
    await rest(X, 600);
  },
  swing: async (X) => {
    X.C.pose(X.older, M.swing, 1);
    X.C.pose(X.host, G.up, -1);
    await rest(X, 700);
  },
  douse: async (X) => {
    const { C, older, host, P } = X;
    C.pose(older, M.fling, 1);
    await $(drops(X, { x: older.x + 26, y: older.y - 24 }, host, P.water.drops, 30, 80));
    C.wear(host, X.S.hostWet, "wet");
    C.pose(older, M.empty, 1);
    await rest(X, 400);
    await setBucket(X, 1);
  },
  // the frost, a storm: the bucket is set down, and he dips a hand in it
  stoop: async (X) => {
    const { C, older } = X;
    await setBucket(X, 0);
    C.pose(older, M.stoop, -1);
    await rest(X, 200);
    water(X, older.x - 18, 3);
    await rest(X, 700);
  },
  flick: async (X) => {
    const { C, older, host, P } = X;
    C.pose(host, G.up, -1);
    C.pose(older, M.flick, 1);
    await $(drops(X, { x: older.x + 18, y: older.y - 44 }, host, P.water.drops, 32));
    C.wear(host, X.S.hostWet, "wet");
    await rest(X, 300);
    C.pose(older, M.stand, 1);
  },
  laugh: async (X) => {
    X.C.pose(X.host, G.laugh, -1);
    above(X, X.host, HEAD, X.S.heart, { up: 16, cls: "vp-heart" });
    X.C.pose(X.older, M.hat, 1);
    await rest(X, 1100);
  },
  // and she gives as good: the flower and the egg
  flower: async (X) => {
    const { C, host, older, S, q } = X;
    C.pose(older, M.stand, 1);
    host.el.style.zIndex = "1"; // the flower in her hand before his coat
    await carryTo(X, host, older.x + 18, G.pin);
    await rest(X, 900);
    C.wear(older, S.olderFlower, "flower");
    C.pose(host, G.laugh, -1);
    await rest(X, 500);
    await stepBack(X, host, q.older + 30);
  },
  gifts: async (X) => {
    const { C, host, older, S, q } = X;
    C.pose(host, G.egg, -1);
    await rest(X, 400);
    C.pose(older, M.reach, 1);
    await rest(X, 700);
    C.wear(older, S.olderEgg, "egg");
    C.pose(older, M.gifts, 1);
    C.pose(host, G.laugh, -1);
    await stepBack(X, host, q.door);
    await rest(X, 1800);
  },
  leave: async (X) => {
    const { C, older, host, q } = X;
    C.pose(host, G.wave, -1);
    await carryTo(X, older, X.at(q.older - 26), M.gifts, -1);
    // he takes his bucket along in the other hand
    X.bucket.el.remove();
    C.wear(older, X.S[X.P.water.vessel === "hand" ? "olderFull" : "olderEmpty"], "bucket");
    await carryTo(X, older, X.at(40), M.gifts);
    await fade(X, older, 1, 0, 400);
    await fade(X, host, 1, 0, 400);
  },
};
// the older man sets his bucket down behind him (f 0: full, 1: empty)
async function setBucket(X, f) {
  const { C, older } = X;
  C.pose(older, f ? M.empty : M.bucket, -1);
  await rest(X, 250);
  X.bucket = C.actor(X.S.bucket, "bucket");
  C.place(X.bucket, older.x - 20, X.y, 1);
  C.pose(X.bucket, f, 1);
  C.pose(older, M.stand, f ? 1 : -1);
}
const HOME = {
  // the carriage stands ready to the left of the girl and the well, so that
  // it drives away from both and never past them
  bells: async (X) => {
    const from = X.at(X.q.cart);
    X.flowered = "all";
    X.cart = newCart(X, -1);
    const girl = X.girl = actor(X, "girl", "girl", { brolly: true });
    X.C.place(X.cart, from, X.y, -1);
    X.C.pose(X.cart, 0, -1);
    await Promise.all([fade(X, X.cart, 0, 1, 600), comeOut(X, girl, X.at(X.q.girl), -1, G.stand, 600)]);
    if (X.P.music) { X.music = true; X.playing = play(X); }
  },
  farewell: async (X) => {
    X.C.pose(X.girl, G.wave, -1);
    await Promise.all([ring(X, 3), rest(X, 1600)]);
  },
  drive: async (X) => {
    const wave = async () => { for (let i = 0; i < 9; i++) { X.C.pose(X.girl, i % 2 ? G.wave : G.laugh, -1); await rest(X, 450); } };
    await Promise.all([roll(X, X.q.cart, -40, -1, { out: true, speed: 38 }), ring(X, 14), wave()]);
    X.music = false;
    await fade(X, X.girl, 1, 0, 500);
  },
};
const YARD = {
  out: async (X) => {
    const host = X.host = actor(X, "host", "hostess", { speed: 30, brolly: true });
    await comeOut(X, host, X.at(X.q.out), -1, G.jug, 700);
    await carryTo(X, host, X.at(X.q.man + 4), G.jug);
  },
  jug: async (X) => {
    await rest(X, 500);
    yardTo(X, { well: wellFrame(true, X.P.well, X.P.snow) });
    X.C.pose(X.host, G.stand, -1);
  },
  look: async (X) => {
    const a = X.girl || X.host;
    await rest(X, 500);
    X.C.pose(a, X.P.scene === "rest" ? G.stand : G.laugh, -a.d);
    await rest(X, 1600);
    X.C.pose(a, G.stand, -a.d);
    await rest(X, 1400);
  },
  in: async (X) => {
    await walk(X, X.host, X.at(X.q.out), G.stand);
    await fade(X, X.host, 1, 0, 700);
  },
  // dawn: the hostess spreads the white cloth, the girl brings the gifts
  cloth: async (X) => {
    const host = X.host = actor(X, "host", "hostess", { speed: 34, brolly: true });
    // (the table to her right, or on a narrow yard to her left)
    const d = X.d = X.q.table > X.q.well ? 1 : -1, x = X.at(X.q.table - d * 46);
    await comeOut(X, host, x - d * (d > 0 ? 40 : 20), d, G.cloth);
    await carryTo(X, host, x, G.cloth);
    await rest(X, 900);
    yardTo(X, { table: tableFrame(1, X.P.flap, X.P.snow) });
    X.C.pose(host, G.stand, d);
    await rest(X, 500);
  },
  gifts: async (X) => {
    // the hostess makes room, beyond the well; the girl comes with the gifts
    const { C, host, q, d } = X, girl = X.girl = actor(X, "girl", "girl", { speed: 34, brolly: true }), x = host.x;
    await walk(X, host, X.at(q.man + 8), G.stand, d);
    await comeOut(X, girl, x - d * (d > 0 ? 6 : 20), d, G.tray);
    await carryTo(X, girl, x, G.tray);
    await rest(X, 800);
    yardTo(X, { table: tableFrame(2, X.P.flap, X.P.snow) });
    C.pose(girl, G.laugh, d);
    await rest(X, 1200);
    C.pose(girl, G.stand, d);
  },
  away: async (X) => { await Promise.all([fade(X, X.girl, 1, 0, 600), fade(X, X.host, 1, 0, 600)]); },
};
const BEATS = { sprinkle: VISIT, round: VISIT, buckets: BUCKETS, home: HOME, rest: YARD, lay: YARD };

// ---- one sequence: one scene in the yard
async function show(run, ctx) {
  const S = sprites(), st = run.vp || (run.vp = { n: 0, yard: null, card: null });
  const P = beatOf(ctx, st.n);
  st.n++;
  const look = LOOKS.of(ctx);
  if (!(await run.settle(1500))) return;
  const pass = DECOR.forPass(run.owner), fits = (c) => c.width >= LEAST + 12;
  let card = st.card && pass.find((c) => c.el === st.card && fits(c));
  if (!card) card = pickCard(pass, LEAST + 12, { own: ownCard(run), room: 84 }) || null;
  if (card && !fits(card)) card = null;
  st.card = card && card.el;
  // the yard stands on the card; with no card for people, on the stand-ins
  const deco = card || DECOR.forDecor(run.owner).find(fits) || null;
  const w = Math.min(STAGE, (deco ? Math.round(deco.width) : innerWidth) - 8);
  const yard = yardOn(run, S, P, deco, w);
  if (yard) await setYard(run, yard, yardAt(P), 500);
  if (run.dead || !run.calm()) return;
  const box = card && yard && yard.boxes.get(card.el);
  const left = card ? (box ? box.x : card.left + 4) : Math.round((innerWidth - w) / 2);
  const y = card ? card.top : innerHeight - 2;
  const L = { c: card || null, x0: left, x1: left + w, y };
  await castPass(run, { side: 1, legs: card ? [L] : null }, async (C) => {
    const X = { run, S, C, P, L, q: placesOf(w, sideOf(P.scene)), w, y, look, yard: card ? yard : null, fixed: !card, at: (x) => left + x, flowered: "", music: false, props: {} };
    if (!card) standProps(X);
    try {
      for (const beat of P.beats) {
        if (run.dead || C.halted) return false;
        await BEATS[P.scene][beat](X);
      }
    } finally { X.music = false; }
    return true;
  });
  if (yard) setYard(run, yard, yardAt(P, true));
  await run.sleep(1200);
}

defineSeason({
  id: "vodeni-ponedeljak-rs",
  name: "Vodeni ponedeljak",
  since: "0.3.4",
  cultures: ["serbia"],
  region: "Bunjevac and Croat communities",
  aka: ["Водени понедељак", "Vodeni ponedjeljak", "Polivači"],
  date: DATE.westernEaster(1),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "carriage", select: '[data-sf-actor="carriage"]' },
    decor: { name: "the yard with its well", id: "vp-yard", min: 1 },
  },
  internals: {
    ART, sprites, VP_PAL, CYCLE, STAGE, LEAST, FEW, UMBRELLAS, M, G, MPOSE, WPOSE, wellFrame, tableFrame, cartName, placesOf, sideOf,
    sceneOf, beatOf, yardAt, BEATS: Object.fromEntries(Object.entries(BEATS).map(([k, v]) => [k, Object.keys(v)])),
  },
});
} // end of the show's own code
}

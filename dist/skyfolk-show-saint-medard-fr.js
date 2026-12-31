// Skyfolk 0.3.6, show file "saint-medard-fr": built from src/seasons/saint-medard-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "saint-medard-fr";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, HELD_K, LOOKS, PAL, boxesOf, breath, breather, cardLeg, castPass, defineSeason, diaryMark, diaryOf, edgeLeg, fadeIn, fadeOut, follow, fr, frameEl, frameHtml, grid, keepChoice, lazyArt, line, out, pen, px, rise, setFrame, steadyGlowHtml, upperCards, windOf } = K;
{ // the show's own code
// saint-medard-fr: La Saint-Médard, 8 to 11 June (a round man before his door looks up and holds out his palm; on the 9th and 10th he chalks a stroke on the slate by the door; on the 11th he looks again with his neighbour; at night a snail climbs the wall)
//
// The saying: rain on 8 June brings forty days more, unless the 11th, Saint
// Barnabé, is fine. Nobody celebrates the day, people look up. No saint is
// drawn: no tall hat, staff, cloak or halo, no eagle, no church, and nothing
// says the saying works. The man, his neighbour, the chalk strokes and the
// snail are the show's own. The one umbrella of the show is the man's, drawn
// by the show with his hand on it. With no card of 200 px the man walks along
// the bottom of the screen, stops and holds out his palm.

// ---- art
const SM_PAL = {
  ...PAL, M: "#c9ced8", H: "#b4b9c4", S: "#f4f1e8", q: "#cfd3dd", R: "#8c2f2f", T: "#7a5234", L: "#a8483a", l: "#e6c9a0",
  U: "#2f4f93", V: "#20366b", P: "#c9a86a", J: "#b7803f", C: "#8a6038", c: "#6b4727", G: "#3f8a52", g: "#2e6b3f", K: "#7a4d78",
  h: "#8a6a50", Y: "#c99a45", m: "#3f6fb5", X: "#c0392b", W: "#ead9b8", w: "#d8c29a", D: "#8a5a2c", d: "#63401f",
  Q: "#8f3b2a", E: "#b0533a", F: "#5a9a45", f: "#3f7a32", z: "#ffd76a", Z: "#6b7590", B: "#8fb8e0", n: "#ffffff", i: "#8593ad",
  N: "#caa27a", O: "#333d47",
};
const GW = 44, GH = 44, OX = 6; // a figure's grid: the body's middle at column 22, the feet on the last row
const put = (g) => {
  const [P, H, V] = pen(g);
  return [(x, y, c) => P(x + OX, y, c), (a, b, y, c) => H(a + OX, b + OX, y, c), (x, y0, y1, c) => V(x + OX, y0, y1, c),
    (x0, y0, x1, y1, c) => { line(g, x0 + OX, y0, x1 + OX, y1, c); line(g, x0 + OX, y0 + 1, x1 + OX, y1 + 1, c); }];
};
// The closed umbrella standing upright: its hook at the top (x, y), the tip on the ground 13 rows down.
function closedUp(P, H, V, x, y, snow) {
  H(x - 2, x, y, "J"); P(x - 2, y + 1, "J"); V(x, y, y + 2, "J");
  for (let i = 3; i <= 11; i++) { const w = i < 4 || i > 10 ? 1 : i < 5 || i > 8 ? 2 : 3; H(x - w, x + w - 1, y + i, "U"); P(x, y + i, "V"); }
  H(x - 2, x - 1, y + 6, "P"); H(x - 2, x - 1, y + 7, "P");
  V(x, y + 12, y + 13, "k");
  if (snow) { H(x - 1, x + 1, y + 3, "n"); P(x - 2, y + 5, "n"); }
}
// Under his arm: hook forward and up, the furled cloth behind.
function closedTuck(P, snow) {
  P(24, 29, "J"); P(25, 29, "J"); P(26, 30, "J"); P(26, 31, "J"); P(23, 30, "J");
  for (let i = 0; i <= 14; i++) {
    const x = 22 - i, y = 31 + Math.round(i * 0.45), w = i < 3 || i > 11 ? 1 : 3;
    for (let k = 0; k < w; k++) P(x, y + k, k === 1 ? "V" : "U");
    if (snow && i % 2 === 0 && i < 12) P(x, y - 1, "n");
  }
  P(11, 36, "P"); P(12, 36, "P"); P(11, 37, "P"); P(12, 37, "P");
  P(7, 38, "k"); P(6, 38, "k");
}
// Open over the head: the canopy's middle at column cx (the hand's own column), the shaft from the hand (hx, hy) up to it.
function openUmb(P, H, V, cx, hx, hy, snow) {
  V(hx, 9, hy, "Z");
  P(hx, hy + 1, "J"); P(hx, hy + 2, "J"); P(hx - 1, hy + 3, "J"); P(hx - 2, hy + 3, "J"); P(hx - 2, hy + 2, "J");
  const half = [3, 7, 10, 11, 12, 13, 14, 14];
  half.forEach((w, i) => {
    H(cx - w, cx + w, 8 + i, "U");
    for (const k of [-1, 0, 1]) P(cx + Math.round(k * w * 0.55), 8 + i, "V");
    if (snow && i < 2) H(cx - w, cx + w, 8 + i, "n");
  });
  for (let x = cx - 14; x <= cx + 14; x++) if ((x - cx + 14) % 7 > 1 && (x - cx + 14) % 7 < 6) P(x, 16, "U");
  for (let y = 11; y <= 13; y++) H(cx + 3, cx + 6, y, "P");
  P(cx, 7, "J"); P(cx, 6, "J");
  if (snow) { H(cx - 9, cx - 5, 9, "n"); H(cx + 5, cx + 9, 9, "n"); }
}
function halfUmb(P, H, V, hx, hy, snow) {
  V(hx, 10, hy, "Z"); P(hx, hy + 1, "J"); P(hx - 1, hy + 2, "J"); P(hx - 2, hy + 1, "J");
  [1, 2, 3, 4, 5, 5, 6, 6, 7].forEach((w, i) => { H(hx - w, hx + w, 8 + i, "U"); P(hx, 8 + i, "V"); });
  H(hx + 2, hx + 3, 13, "P"); H(hx + 2, hx + 3, 14, "P"); P(hx, 7, "J");
  if (snow) H(hx - 2, hx + 2, 8, "n");
}
// Heads (rows 19…26), facing right.
function manHead(P, H, V, head, face, dx, dy) {
  const p = (x, y, c) => P(x + dx, y + dy, c), h = (a, b, y, c) => H(a + dx, b + dx, y + dy, c);
  const rows = (x0, x1, y0) => { h(x0 + 1, x1 - 1, y0, "s"); for (let y = y0 + 1; y < y0 + 7; y++) h(x0, x1, y, "s"); h(x0 + 1, x1 - 1, y0 + 7, "s"); };
  if (head === "up") {
    rows(11, 18, 19); h(10, 11, 23, "H"); h(10, 11, 24, "H"); h(11, 13, 25, "H"); p(10, 22, "H");
    p(17, 20, "k"); h(16, 17, 19, "a"); // the eye high, looking at the sky
    p(19, 20, "s"); p(20, 19, "s"); p(19, 21, "s"); // the nose pointing up
    h(17, 21, 22, "M"); p(17, 23, "M"); p(21, 21, "M"); p(19, 24, "s"); p(19, 25, "s");
    return;
  }
  if (head === "front") {
    rows(12, 19, 19); h(11, 12, 22, "H"); h(11, 12, 23, "H"); h(19, 20, 22, "H"); h(19, 20, 23, "H");
    p(14, 22, "k"); p(17, 22, "k"); h(13, 14, 20, "a"); h(17, 18, 20, "a");
    h(15, 16, 23, "N"); h(13, 18, 24, "M"); p(12, 25, "M"); p(19, 25, "M");
    return;
  }
  if (head === "back") { // turned away: the head shaken
    rows(10, 17, 19); h(17, 18, 21, "H"); h(17, 18, 22, "H"); h(16, 17, 23, "H");
    p(11, 22, "k"); p(9, 23, "s"); h(8, 12, 24, "M"); p(8, 25, "M");
    return;
  }
  rows(12, 19, 19); h(12, 13, 21, "H"); h(12, 13, 22, "H"); h(12, 14, 23, "H"); h(12, 13, 24, "H"); p(11, 22, "H");
  h(17, 18, 20, "a");
  if (face === "smile") { p(16, 22, "k"); p(17, 21, "k"); p(18, 22, "k"); }
  else p(17, 22, "k");
  p(20, 22, "s"); p(20, 23, "s"); p(21, 23, "s");
  if (face === "droop") { h(17, 21, 24, "M"); p(17, 25, "M"); p(17, 26, "M"); p(21, 25, "M"); p(21, 26, "M"); p(21, 27, "M"); }
  else if (face === "smile") { h(17, 21, 24, "M"); p(22, 23, "M"); p(16, 23, "M"); h(17, 19, 25, "R"); }
  else h(17, 21, 24, "M");
}
function hand(P, H, V, [x, y, kind], cold) {
  const s = cold ? "m" : "s";
  if (kind === "palm") { H(x, x + 5, y, s); H(x, x + 5, y + 1, s); P(x + 1, y - 1, s); P(x + 5, y - 1, s); }
  else if (kind === "back") { H(x, x + 5, y, s); H(x, x + 5, y + 1, s); for (const k of [1, 3, 5]) P(x + k, y, "a"); P(x + 1, y + 2, s); P(x + 1, y + 3, s); }
  else if (kind === "edge") { for (let k = -3; k <= 2; k++) H(x + 1, x + 2, y + k, s); }
  else if (kind === "brow") { H(x - 1, x + 4, y, s); H(x - 1, x + 4, y + 1, s); }
  else if (kind === "four") {
    H(x - 3, x + 3, y, s); H(x - 3, x + 3, y + 1, s); H(x - 2, x + 2, y + 2, s); H(x - 1, x + 1, y + 3, s);
    for (const k of [-3, -1, 1, 3]) V(x + k, y - (Math.abs(k) === 1 ? 4 : 3), y - 1, s);
  } else if (kind === "finger") { H(x, x + 1, y, s); H(x, x + 1, y + 1, s); H(x + 2, x + 3, y, s); }
  else if (kind[0] === "c") {
    H(x - 1, x + 3, y, s); H(x - 1, x + 3, y + 1, s); H(x - 1, x + 2, y + 2, s);
    for (let k = 0; k < +kind[1]; k++) V(x - 1 + k * 2, y - 4, y - 1, s);
  } else { H(x, x + 1, y, s); H(x, x + 1, y + 1, s); if (cold) H(x, x + 1, y - 1, s); }
}
const LEGS = [[[13, 0], [18, 0]], [[11, -1], [20, 0]], [[14, 0], [17, -1]], [[10, 0], [19, -1]]];
// One pose of the watcher. s: legs (0…3, "kick", "heel"), head, face, umb, near and far (the arm's elbow and hand),
// coat, hold, lift; o: cold, snow.
function manFrame(s, o) {
  const g = grid(GW, GH), [P, H, V, A] = put(g);
  const sleeve = s.coat ? "c" : "q", lift = s.lift || 0, lean = s.lean || 0;
  const arm = (from, a) => {
    const [ex, ey, hx, hy] = a.e;
    A(from, (s.shrug ? 26 : 29) - lift, ex, ey, sleeve); A(ex, ey, hx, hy, sleeve);
  };
  if (s.far) arm(13 + lean, s.far);
  // legs and slippers
  const slip = (x, y) => { H(x, x + 4, y, "L"); H(x, x + 4, y + 1, "L"); P(x + 1, y, "l"); P(x + 3, y, "l"); P(x + 5, y + 1, "L"); };
  if (s.legs === "kick") {
    for (let y = 36; y <= 41; y++) H(12, 14, y - lift, "T");
    slip(11, 42 - lift);
    A(18, 36, 24, 38, "T"); A(18, 37, 24, 39, "T"); slip(24, 38);
  } else if (s.legs === "heel") {
    for (let y = 36; y <= 41; y++) H(16, 18, y, "T");
    slip(16, 42);
    A(12, 36, 8, 38, "T"); A(12, 37, 8, 39, "T"); slip(3, 37);
  } else {
    LEGS[s.legs || 0].forEach(([x, d]) => { for (let y = 36; y <= 41 + d; y++) H(x, x + 2, y - lift, "T"); slip(x, 42 + d - lift); });
  }
  const y0 = -lift;
  for (let y = 34; y <= 36; y++) H(11, 20, y + y0, "T");
  // shirt and braces
  for (let y = 27; y <= 33; y++) { const b = y >= 29 ? 1 : 0; H(10 + lean, 20 + b + lean, y + y0, "S"); }
  H(12 + lean, 18 + lean, 27 + y0, "S");
  V(13 + lean, 27 + y0, 33 + y0, "R"); V(18 + lean, 27 + y0, 33 + y0, "R");
  H(11, 20, 34 + y0, "a");
  if (s.coat) {
    for (let y = 27; y <= 40; y++) { const w = y > 35 ? 1 : 0; H(10 - w + lean, 21 + w + (y > 29 ? 1 : 0), y + y0, "C"); }
    V(18 + lean, 28 + y0, 40 + y0, "c"); for (const y of [30, 33, 36]) P(19 + lean, y + y0, "l");
    H(12 + lean, 20 + lean, 26 + y0, "c"); H(11 + lean, 20 + lean, 27 + y0, "c");
  }
  const hx = (s.head === "down" ? 3 : 0) + lean, hy = (s.head === "down" ? 2 : s.shrug ? 1 : 0) + y0;
  manHead(P, H, V, s.head || "fwd", s.face, hx, hy);
  if (s.shrug) { H(8, 11, 26, "q"); H(9, 11, 25, "q"); H(20, 23, 26, "q"); H(20, 22, 25, "q"); } // both shoulders up
  if (o.cold) { H(11 + lean, 20 + lean, 27 + y0, "X"); H(11 + lean, 20 + lean, 28 + y0, "X"); V(12 + lean, 29 + y0, 33 + y0, "X"); V(13 + lean, 29 + y0, 33 + y0, "X"); }
  const u = s.umb;
  if (u === "tuck") closedTuck(P, o.snow);
  if (u === "vert") closedUp(P, H, V, s.ux || 24, s.uy || 30, o.snow);
  if (u === "hug") closedUp(P, H, V, 23, 23, o.snow);
  if (u === "open") openUmb(P, H, V, 23, 23, 31, o.snow);
  if (u === "half") halfUmb(P, H, V, 23, 30, o.snow);
  if (s.hold === "coat") { // the coat in his hands, off the hook
    for (let y = 26; y <= 40; y++) H(23 + (y < 29 ? 1 : 0), 29 - (y < 29 ? 1 : 0), y, "C");
    V(26, 29, 40, "c"); H(24, 28, 26, "c");
  }
  if (s.near) { arm(16 + lean, s.near); hand(P, H, V, [s.near.e[2], s.near.e[3], s.near.k || "fist"], o.cold); }
  if (s.far && s.far.k) hand(P, H, V, [s.far.e[2], s.far.e[3], s.far.k], o.cold);
  if (s.hold === "chalk") { const [, , x, y] = s.near.e; H(x + 2, x + 4, y, "n"); H(x + 2, x + 4, y + 1, "n"); }
  return out(g);
}
const arm = (ex, ey, x, y, k) => ({ e: [ex, ey, x, y], k });
const SIDE = arm(17, 32, 18, 34), TUCK = arm(14, 34, 21, 32), FAR_DOWN = arm(11, 32, 10, 34);
const HUG = { umb: "hug", near: arm(15, 34, 23, 32), far: arm(16, 31, 24, 29, "fist") };
const POSES = (() => {
  const p = {};
  // the walk cycles, each set's four frames side by side
  const swing = (i) => arm(17 + [1, 0, -1, 0][i], 32, 18 + [3, 0, -3, 0][i], 34);
  for (const [set, of] of [
    ["U", () => ({ umb: "tuck", near: TUCK })], ["F", (i) => ({ near: swing(i), far: FAR_DOWN })], ["H", () => ({ ...HUG })],
    ["C", (i) => ({ coat: true, near: swing(i), far: FAR_DOWN })], ["CU", () => ({ coat: true, umb: "tuck", near: TUCK })],
  ]) for (let i = 0; i < 4; i++) p[`walk${set}${i}`] = { legs: i, ...of(i) };
  const tuck = { umb: "tuck", far: FAR_DOWN };
  Object.assign(p, {
    standU: { ...tuck, near: TUCK },
    upU: { ...tuck, head: "up", near: TUCK },
    // the palm held out, well clear of the belly; the closed umbrella now under the other arm
    palmU: { umb: "tuck", near: arm(20, 33, 26, 30, "palm"), far: arm(11, 34, 17, 33) },
    palmUpU: { umb: "tuck", head: "up", near: arm(20, 33, 26, 30, "palm"), far: arm(11, 34, 17, 33) },
    turnU: { umb: "tuck", head: "down", near: arm(20, 33, 26, 28, "edge"), far: arm(11, 34, 17, 33) },
    backU: { umb: "tuck", head: "down", near: arm(20, 33, 26, 30, "back"), far: arm(11, 34, 17, 33) },
    lookU: { umb: "tuck", head: "down", near: arm(20, 33, 26, 30, "palm"), far: arm(11, 34, 17, 33) },
    droopU: { umb: "tuck", head: "down", face: "droop", near: arm(20, 33, 26, 30, "palm"), far: arm(11, 34, 17, 33) },
    shake1U: { umb: "tuck", face: "droop", near: arm(21, 29, 26, 23, "edge"), far: arm(11, 34, 17, 33) },
    shake2U: { umb: "tuck", face: "droop", near: arm(21, 34, 25, 37, "edge"), far: arm(11, 34, 17, 33) },
    sighU: { umb: "tuck", head: "down", face: "droop", lean: 1, near: TUCK },
    beamU: { umb: "tuck", face: "smile", near: TUCK, far: arm(7, 28, 5, 22, "fist") },
    dance1: { umb: "tuck", face: "smile", legs: "kick", lift: 2, lean: -1, near: TUCK, far: arm(7, 26, 4, 19, "fist") },
    dance2: { umb: "tuck", face: "smile", legs: 1, lift: 1, lean: 1, near: TUCK, far: arm(6, 30, 2, 29, "fist") },
    stareU: { umb: "tuck", head: "down", near: arm(20, 33, 26, 30, "palm"), far: arm(11, 34, 17, 33) },
    browsU: { umb: "tuck", head: "front", near: arm(20, 33, 26, 30, "palm"), far: arm(11, 34, 17, 33) },
    wave1U: { umb: "tuck", near: arm(23, 29, 24, 20, "edge"), far: arm(11, 34, 17, 33) },
    wave2U: { umb: "tuck", near: arm(21, 29, 19, 20, "edge"), far: arm(11, 34, 17, 33) },
    // the umbrella in his hand, upright: taken up or stood by the door
    reachVert: { umb: "vert", near: arm(20, 32, 23, 31), far: FAR_DOWN },
    reach: { near: arm(20, 32, 23, 31), far: FAR_DOWN },
    half: { umb: "half", near: arm(18, 33, 22, 30) },
    open: { umb: "open", near: arm(18, 33, 22, 30), far: FAR_DOWN },
    openUp: { umb: "open", head: "up", near: arm(18, 33, 22, 30), far: FAR_DOWN },
    openSad: { umb: "open", face: "droop", near: arm(18, 33, 22, 30), far: FAR_DOWN },
    four1: { umb: "open", head: "up", near: arm(18, 33, 22, 30), far: arm(7, 32, 4, 25, "four") },
    four2: { umb: "open", head: "back", near: arm(18, 33, 22, 30), far: arm(7, 32, 4, 25, "four") },
    two: { umb: "open", near: arm(18, 33, 22, 30), far: FAR_DOWN },
    twoUp: { umb: "open", head: "up", near: arm(18, 33, 22, 30), far: FAR_DOWN },
    two1: { umb: "open", near: arm(18, 33, 22, 30), far: arm(6, 33, 4, 28, "c1") },
    two2: { umb: "open", near: arm(18, 33, 22, 30), far: arm(6, 33, 4, 28, "c2") },
    two3: { umb: "open", near: arm(18, 33, 22, 30), far: arm(6, 33, 4, 28, "c3") },
    twoLaugh: { umb: "open", face: "smile", near: arm(18, 33, 22, 30), far: FAR_DOWN },
    // the wind: both arms round the closed umbrella, the near forearm past it with the palm out
    hug: { ...HUG }, hugUp: { ...HUG, head: "up" }, hugSmile: { ...HUG, face: "smile" },
    hugPalm: { ...HUG, near: arm(19, 36, 26, 33, "palm") },
    hugPalmUp: { ...HUG, head: "up", near: arm(19, 36, 26, 33, "palm") },
    hugLook: { ...HUG, head: "down", near: arm(19, 36, 26, 33, "palm") },
    hugDance: { ...HUG, face: "smile", legs: "kick", lift: 2 },
    hugShrug: { ...HUG, head: "front", shrug: true, near: arm(15, 31, 23, 30), far: arm(16, 29, 24, 27, "fist") },
    // hands free
    stand: { near: SIDE, far: FAR_DOWN },
    up: { head: "up", near: SIDE, far: FAR_DOWN },
    above: { head: "up", near: arm(24, 28, 19, 17, "brow"), far: FAR_DOWN },
    downward: { head: "down", near: SIDE, far: FAR_DOWN },
    smell: { head: "down", lean: 3, face: "smile", near: arm(20, 33, 24, 33), far: FAR_DOWN },
    shrug: { head: "front", near: arm(23, 33, 26, 27, "palm"), far: arm(7, 33, 0, 27, "palm") },
    pocket: { head: "down", near: arm(20, 30, 17, 35), far: FAR_DOWN },
    chalk: { hold: "chalk", near: arm(19, 33, 23, 30), far: FAR_DOWN },
    draw1: { hold: "chalk", near: arm(21, 27, 23, 22), far: FAR_DOWN },
    draw2: { hold: "chalk", near: arm(21, 30, 23, 25), far: FAR_DOWN },
    draw3: { hold: "chalk", near: arm(20, 32, 23, 28), far: FAR_DOWN },
    trace1: { near: arm(21, 27, 23, 23, "finger"), far: FAR_DOWN },
    trace2: { near: arm(21, 31, 23, 28, "finger"), far: FAR_DOWN },
    scratch1: { head: "down", near: SIDE, far: arm(6, 23, 16, 19, "fist") },
    scratch2: { head: "down", near: SIDE, far: arm(6, 23, 12, 19, "fist") },
    hook: { head: "up", near: arm(22, 29, 27, 24), far: FAR_DOWN },
    coatHold: { hold: "coat", near: arm(19, 33, 23, 31), far: arm(17, 34, 23, 36) },
    coat: { coat: true, near: SIDE, far: FAR_DOWN },
    nod1: { coat: true, head: "down", face: "droop", near: SIDE, far: FAR_DOWN },
    nod2: { coat: true, head: "up", face: "droop", near: SIDE, far: FAR_DOWN },
    cStandU: { coat: true, umb: "tuck", near: TUCK },
    wipe1: { near: arm(21, 25, 24, 22), far: FAR_DOWN },
    wipe2: { near: arm(21, 31, 23, 28), far: FAR_DOWN },
    palm: { near: arm(20, 33, 26, 30, "palm"), far: FAR_DOWN },
    palmLook: { head: "down", near: arm(20, 33, 26, 30, "palm"), far: FAR_DOWN },
    palmDroop: { head: "down", face: "droop", near: arm(20, 33, 26, 30, "palm"), far: FAR_DOWN },
    hold: { near: arm(20, 33, 25, 32), far: FAR_DOWN },
    holdUp: { head: "up", near: arm(21, 31, 25, 29), far: FAR_DOWN },
    holdDown: { head: "down", near: arm(20, 35, 25, 35), far: FAR_DOWN },
    heel: { legs: "heel", head: "back", near: arm(20, 31, 24, 32), far: arm(8, 31, 6, 33) },
    laugh: { face: "smile", head: "up", near: arm(20, 33, 22, 31), far: FAR_DOWN },
  });
  return p;
})();
const MAN_NAMES = Object.keys(POSES);
const F = Object.fromEntries(MAN_NAMES.map((n, i) => [n, i]));
const manSheet = (o) => MAN_NAMES.map((n) => manFrame(POSES[n], o));

const TILT = { finger: 0, wagIn: -3, wagOut: 3 };
// The neighbour: thin, glasses, a green cardigan, a skirt, garden gloves. o: cold, hood (rain), wind (the skirt blown).
function womanFrame(s, o) {
  const g = grid(GW, GH), [P, H, V, A] = put(g);
  const lift = s.lift || 0;
  const hnd = (x, y, k) => {
    if (k === "palm") { H(x, x + 4, y, "Y"); H(x, x + 4, y + 1, "Y"); P(x + 1, y - 1, "Y"); }
    else if (k in TILT) { // a fist with one finger up, leaning with the wag
      for (let i = 0; i < 3; i++) H(x, x + 4, y + i, "Y");
      H(x + 1, x + 3, y + 3, "Y"); P(x + 3, y + 1, "J"); P(x + 4, y + 1, "J"); P(x + 3, y + 2, "J"); // the fingers curled in
      for (let i = 1; i <= 6; i++) { const d = Math.round((TILT[k] * i) / 6); H(x + 1 + d, x + 2 + d, y - i, "Y"); }
    }
    else { H(x, x + 2, y, "Y"); H(x, x + 2, y + 1, "Y"); }
  };
  const far = s.far || arm(12, 32, 12, 35), near = s.near || arm(17, 32, 17, 35);
  A(14, 29, far.e[0], far.e[1], "g"); A(far.e[0], far.e[1], far.e[2], far.e[3], "g"); hnd(far.e[2], far.e[3]);
  const l = LEGS[s.legs || 0];
  l.forEach(([x, d], i) => { const X = i ? x - 1 : x + 1; V(X, 39 - lift, 42 + d - lift, "s"); H(X, X + 2, 43 + d - lift, "k"); });
  for (let y = 34; y <= 39; y++) { const w = Math.floor((y - 33) / 2), b = o.wind ? Math.round((y - 33) * 1.4) : 0; H(13 - w - b, 18 + w - (o.wind ? 1 : 0), y - lift, "K"); }
  for (let y = 27; y <= 33; y++) H(13, 18, y - lift, "G");
  V(16, 27 - lift, 33 - lift, "S");
  // head, bun and glasses
  const dx = s.head === "up" ? -1 : 0, dy = (s.head === "up" ? -1 : 0) - lift;
  const p = (x, y, c) => P(x + dx, y + dy, c), h = (a, b, y, c) => H(a + dx, b + dx, y + dy, c);
  if (s.head === "back") {
    for (let y = 20; y <= 26; y++) h(12, 18, y, "s");
    h(12, 18, 19, "h"); h(12, 18, 20, "h"); h(17, 19, 21, "h"); h(17, 19, 22, "h"); h(19, 20, 23, "h"); h(19, 20, 24, "h"); h(18, 18, 23, "h");
    h(11, 14, 21, "k"); h(11, 14, 24, "k"); p(11, 22, "k"); p(11, 23, "k"); p(14, 22, "k"); p(14, 23, "k"); p(12, 22, "g"); p(13, 23, "k"); h(15, 17, 22, "k");
  } else {
    for (let y = 20; y <= 26; y++) h(13, 19, y, "s");
    h(13, 19, 19, "h"); h(12, 19, 20, "h"); h(12, 14, 21, "h"); h(12, 13, 22, "h"); h(12, 13, 23, "h"); h(10, 11, 21, "h"); h(9, 11, 22, "h"); h(9, 11, 23, "h");
    h(17, 19, 21, "a"); h(17, 19, 24, "a"); p(16, 22, "a"); p(16, 23, "a"); p(20, 22, "a"); p(20, 23, "a"); h(17, 19, 22, "n"); h(17, 19, 23, "n"); p(18, 22, "k");
    h(14, 15, 22, "a");
    if (s.face === "laugh") { h(17, 19, 25, "R"); h(17, 19, 26, "R"); } else p(19, 25, "R");
  }
  if (o.hood) { h(12, 19, 18, "B"); h(11, 14, 19, "B"); p(20, 19, "B"); for (let y = 20; y <= 26; y++) p(11, y, "B"); p(12, 26, "B"); p(12, 27, "B"); p(13, 27, "B"); }
  if (o.cold) { H(12, 19, 27 - lift, "X"); H(12, 19, 28 - lift, "X"); V(13, 29 - lift, 32 - lift, "X"); }
  A(16, 29 - lift, near.e[0], near.e[1], "g"); A(near.e[0], near.e[1], near.e[2], near.e[3], "g");
  hnd(near.e[2], near.e[3], near.k);
  return out(g);
}
const WPOSES = (() => {
  const p = {};
  for (let i = 0; i < 4; i++) p[`walk${i}`] = { legs: i, near: arm(17 + [1, 0, -1, 0][i], 32, 17 + [3, 0, -3, 0][i], 35) };
  Object.assign(p, {
    stand: {}, up: { head: "up" },
    point: { head: "up", near: arm(21, 26, 22, 16, "finger") },
    wag1: { near: arm(20, 34, 25, 29, "wagIn") },
    wag2: { near: arm(20, 34, 25, 29, "wagOut") },
    // close beside him under one umbrella, the finger wags low, clear of both faces
    low1: { near: arm(18, 36, 22, 33, "wagIn") },
    low2: { near: arm(18, 36, 22, 33, "wagOut") },
    laugh1: { head: "up", face: "laugh", near: arm(21, 31, 19, 28) },
    laugh2: { face: "laugh", near: arm(21, 32, 20, 30) },
    head1: { head: "back" }, head2: {},
    palm: { near: arm(19, 33, 23, 31, "palm") },
    palmDown: { head: "down", near: arm(19, 33, 23, 31, "palm") },
    hold1: { near: arm(20, 32, 25, 30) }, hold2: { near: arm(20, 34, 25, 35) },
  });
  return p;
})();
const WNAMES = Object.keys(WPOSES);
const W = Object.fromEntries(WNAMES.map((n, i) => [n, i]));
const womanSheet = (o) => WNAMES.map((n) => womanFrame(WPOSES[n], o));

// ---- the house
const HW = 50, HH = 46;
function houseFrame(o) {
  const g = grid(HW, HH), [P, H, V] = pen(g);
  for (let y = 0; y < 9; y++) H(Math.max(0, 6 - y), Math.min(HW - 1, HW - 7 + y), y, y % 3 === 2 ? "Q" : "E");
  for (let y = 9; y < HH; y++) H(1, HW - 2, y, y < 11 ? "w" : "W");
  V(1, 11, HH - 1, "w"); V(HW - 2, 11, HH - 1, "w");
  // the window and its shutters
  for (let y = 13; y <= 21; y++) H(5, 12, y, o.lit ? "Y" : "Z");
  H(4, 13, 12, "d"); H(4, 13, 22, "d"); V(4, 12, 22, "d"); V(13, 12, 22, "d"); V(9, 13, 21, "d"); H(5, 12, 17, "d");
  for (let y = 12; y <= 22; y++) { H(2, 3, y, y % 2 ? "f" : "F"); H(14, 15, y, y % 2 ? "f" : "F"); }
  // the step
  H(25, 41, 44, "H"); H(24, 42, 45, "H");
  // the tub of flowers
  const lean = o.wind ? 1 : 0;
  [[4, 27, "X"], [8, 24, "y"], [12, 28, "X"], [6, 31, "n"], [10, 32, "y"]].forEach(([x, y, c]) => {
    const d = lean ? Math.round((37 - y) * 0.45) : 0;
    line(g, x, 37, x + d, y + 1, "f");
    H(x + d - 1, x + d + 1, y, c); P(x + d, y - 1, c); P(x + d, y + 1, c); P(x + d, y, "l");
    P(x + Math.round(d / 2) + 1, 34, "F"); P(x + Math.round(d / 2) - 1, 35, "F");
    if (o.snow) { H(x + d - 1, x + d + 1, y - 2, "n"); P(x + d, y - 1, "n"); }
  });
  for (let y = 37; y <= 45; y++) H(2 + (y > 43 ? 1 : 0), 14 - (y > 43 ? 1 : 0), y, "D");
  H(2, 14, 38, "d"); H(2, 14, 43, "d");
  // the coat's hook
  H(43, 47, 17, "d"); P(45, 16, "d");
  if (o.snow) { H(2, 14, 36, "n"); H(25, 41, 44, "n"); H(24, 42, 45, "n"); H(4, 13, 11, "n"); H(1, HW - 2, 9, "n"); }
  return out(g);
}
const HOUSE_KEYS = ["plain", "lit", "snow", "snowLit", "wind", "windLit"];
const HOUSE = HOUSE_KEYS.map((k) => houseFrame({ lit: /lit/i.test(k), snow: /^snow/.test(k), wind: /^wind/.test(k) }));
function doorFrame(k) {
  const g = grid(15, 31), [P, H, V] = pen(g);
  H(0, 14, 0, "d"); V(0, 0, 30, "d"); V(14, 0, 30, "d");
  for (let y = 1; y <= 30; y++) H(1, 13, y, "Z");
  const w = k === 0 ? 13 : k === 1 ? 7 : 2;
  for (let y = 1; y <= 30; y++) H(1, w, y, "G");
  for (let x = 4; x < w; x += 4) V(x, 2, 29, "g");
  if (k === 0) P(11, 16, "y");
  return out(g);
}
const DOOR = [0, 1, 2].map(doorFrame); // shut, ajar, open
function coatFrame() {
  const g = grid(12, 19), [P, H, V] = pen(g);
  P(5, 0, "d"); P(6, 0, "d");
  H(3, 8, 1, "c"); H(2, 9, 2, "C"); H(1, 10, 3, "C"); // shoulders, the collar turned down
  P(4, 2, "c"); P(7, 2, "c"); P(5, 3, "c"); P(6, 3, "c");
  for (let y = 4; y <= 12; y++) { H(0, 1, y, "C"); H(10, 11, y, "C"); } // the two sleeves hanging
  H(0, 1, 12, "c"); H(10, 11, 12, "c");
  for (let y = 4; y <= 18; y++) { const w = y > 13 ? 1 : 0; H(3 - w, 8 + w, y, "C"); }
  V(6, 4, 18, "c"); for (const y of [6, 9, 12]) P(5, y, "l"); H(3, 4, 13, "c"); H(7, 8, 13, "c");
  return out(g);
}
function umbFrame(snow) {
  const g = grid(6, 14), [P, H, V] = pen(g);
  closedUp(P, H, V, 3, 0, snow);
  return out(g);
}
// The tally: a small dark slate on the wall, two chalk strokes a hand high on it. 0 none, 1 2 the first being
// drawn, 3 one, 4 5 the second, 6 two, 7 8 being wiped, 9 one line across, 10 crossed. Painted without an
// outline, so that the strokes stay thin and apart.
function tallyFrame(a, b, wipe, cross) {
  const g = grid(11, 10), [P, H] = pen(g);
  for (let y = 0; y < 10; y++) H(0, 10, y, y === 0 || y === 9 ? "d" : "O");
  for (let y = 1; y < 9; y++) { P(0, y, "d"); P(10, y, "d"); }
  const stroke = (x, n) => { for (let y = 0; y < Math.min(n, 6); y++) P(x + 1, y + 2, "n"); };
  stroke(2, a); stroke(6, b);
  if (wipe === 1) for (let y = 1; y < 9; y++) { H(1, 4, y, "O"); if (y % 2) P(5, y, "H"); }
  if (wipe === 2) for (let y = 1; y < 8; y += 2) { P(3, y, "H"); P(7, y + 1, "H"); }
  if (cross) H(1, cross === 1 ? 5 : 9, 4, "n"); // one level line through both, two pixels past each
  return out(g);
}
const TALLY = [[0, 0], [3, 0], [5, 0], [8, 0], [8, 3], [8, 5], [8, 8]].map(([a, b]) => tallyFrame(a, b))
  .concat([tallyFrame(8, 8, 1), tallyFrame(8, 8, 2), tallyFrame(8, 8, 0, 1), tallyFrame(8, 8, 0, 2)]);
const TALLY_OF = (n, crossed) => (crossed ? 10 : n >= 2 ? 6 : n === 1 ? 3 : 0);
// The snail, creeping up: 0 1 two steps of the creep, 2 horns stretched right out, 3 horns drawn in.
function snailFrame(k) {
  const D = 3; // the rows above the body, for the horns right out
  const g = grid(13, 8 + D), [P0, H0, V0] = pen(g);
  const P = (x, y, c) => P0(x, y + D, c), H = (a, b, y, c) => H0(a, b, y + D, c), V = (x, a, b, c) => V0(x, a + D, b + D, c);
  const long = k === 1 ? 1 : 0;
  // the shell, a round spiral
  [[2, 5], [1, 6], [0, 7], [0, 7], [0, 7], [1, 6]].forEach(([a, b], i) => H(a, b, i, "d"));
  H(2, 5, 1, "l"); V(6, 2, 4, "l"); H(2, 5, 4, "l"); V(2, 3, 4, "l"); H(3, 4, 2, "l");
  // the foot and the head
  H(long ? 0 : 1, 8 + long, 6, "N"); H(long ? 0 : 1, 9 + long, 7, "N"); V(8 + long, 4, 6, "N"); V(9 + long, 4, 6, "N");
  if (k === 2) { // both horns right out, well apart, a dark knob on each
    V(8, -2, 3, "N"); P(8, -3, "k");
    line(g, 9, 3 + D, 12, D, "N"); V(12, -2, -1, "N"); P(12, -3, "k");
  } else if (k !== 3) {
    const x = 9 + long;
    line(g, x, 3 + D, x + 1, 1 + D, "N"); P(x + 1, 1, "k"); line(g, x - 1, 3 + D, x - 1, 2 + D, "N"); P(x - 1, 2, "k");
  } else H(8, 9, 3, "N");
  const t = grid(8 + D, 13);
  for (let y = 0; y < 13; y++) for (let x = 0; x < 8 + D; x++) t[y][x] = g[x][12 - y];
  return out(t);
}
const SNAIL = [0, 1, 2, 3].map(snailFrame);
// A raindrop, a snowflake, a breath, a snore's two marks (curved lines, no letters).
const DROP = [[".B.", ".B.", "BnB", ".B."]];
const FLAKE = [["i..i..i", ".i.n.i.", "..nnn..", "innnnni", "..nnn..", ".i.n.i.", "i..i..i"]];
const CLOUD = [[".ii..", "innii", "innni", ".iii."]];
const SNORE = [["......nn.", "....nn...", "nn.......", ".........", "nnnn.....", ".........", "nn.......", "....nn...", "......nn."]]; // three short strokes fanning out

const art = (frames, o) => ({ frames, pal: SM_PAL, ...o });
const MAN_VARIANTS = { man: {}, manC: { cold: true }, manS: { snow: true }, manCS: { cold: true, snow: true } };
const WOMAN_VARIANTS = Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((i) => [`woman${i}`, { cold: !!(i & 1), hood: !!(i & 2), wind: !!(i & 4) }]));
const ART = {
  ...Object.fromEntries(Object.entries(MAN_VARIANTS).map(([n, o]) => [n, art(manSheet(o))])),
  ...Object.fromEntries(Object.entries(WOMAN_VARIANTS).map(([n, o]) => [n, art(womanSheet(o))])),
  house: art(HOUSE), door: art(DOOR, { ring: false }), coat: art([coatFrame()]), umb: art([umbFrame(false)]), umbSnow: art([umbFrame(true)]),
  tally: art(TALLY, { ring: false }), snail: art(SNAIL), drop: art(DROP, { ring: false }), flake: art(FLAKE, { ring: false }), cloud: art(CLOUD, { ring: false }), snore: art(SNORE),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
const dayOf = (ctx) => (ctx.part === "after" ? ctx.daysFromDay || 1 : 0);
const early = (ctx) => ctx.phase === "dawn" || ctx.phase === "morning";
const actOf = (ctx) => { const d = dayOf(ctx); return d === 0 ? "look" : d < 3 ? "count" : "again"; };
// The scenes of a part of the day, in turn. In a storm the neighbour stays at home.
function sceneOf(ctx) {
  if (ctx.phase === "night") return ["sleep"];
  const act = actOf(ctx), storm = ctx.family === "storm";
  if (early(ctx)) return [act];
  if (ctx.phase === "dusk") return [storm ? act : "chat"];
  return storm ? [act] : [act, "chat"];
}
// The weather of a scene: how (storm, rain, snow, wind, fog, dry), the wet way, and what is added.
function weatherOf(ctx) {
  const f = ctx.family;
  const how = f === "rain" ? "rain" : f === "storm" ? "storm" : windOf(ctx) >= 2 ? "wind" : f === "snow" ? "snow" : f === "fog" ? "fog" : "dry";
  const wet = how === "rain" || how === "storm" || how === "snow";
  return { how, wet, hot: !wet && ctx.band === "hot", cold: ctx.band === "freezing" };
}
// How the 11th has ended: "dry", "wet", or null while it is still open. It ends
// when `again` has been played, and from dusk on, seen or not.
function endAt(ctx, st = {}) {
  if (dayOf(ctx) < 3) return null;
  if (st.again) return st.again;
  return ctx.phase === "dusk" || (ctx.phase === "night" && !ctx.rising) ? (weatherOf(ctx).wet ? "wet" : "dry") : null;
}
// The wall at the start of a scene: how many strokes, crossed or not. st: the date's marks (drawn, again).
function tallyAt(ctx, st = {}) {
  const d = dayOf(ctx);
  if (d === 0) return { n: 0, crossed: false };
  if (d < 3) {
    const before = early(ctx) || (ctx.phase === "night" && !!ctx.rising);
    return { n: before && !st.drawn ? d - 1 : d, crossed: false };
  }
  const end = endAt(ctx, st);
  if (!end) return { n: 2, crossed: false };
  return end === "wet" ? { n: 2, crossed: true } : { n: 0, crossed: false };
}
// Does the closed umbrella stand by the door as a scene begins?
function doorUmbAt(ctx, st = {}, had) {
  const d = dayOf(ctx);
  if (ctx.phase === "night") return false;
  if (d === 0) return !!had;
  if (d < 3) return true;
  return !endAt(ctx, st);
}

// ---- the stage
const HOUSE_X = 2; // the house's left, px from the card's
const AT = (col) => 2 * (col + 1); // a column of the house's grid, px from the house's left
const SPOT = { look: AT(58), near: AT(90), under: AT(74), shakeW: AT(78), shakeM: AT(61), door: AT(33), umb: AT(33), flowers: AT(21), hook: AT(36), draw: [AT(29), AT(32)], wipe: AT(31) };
// How much further from the house they stand on a card wider than 200 px.
const clearance = (w) => Math.max(0, Math.min(32, w - 200));
const HOUSE_ID = "sm-house";
const setFr = (el, sp, f) => setFrame(el, sp, f);
function paintHouse(box, s) {
  const S = sprites(), q = (k) => box.el.querySelector(`[data-k="${k}"]`);
  setFr(q("house"), S.house, HOUSE_KEYS.indexOf(s.kind));
  setFr(q("door"), S.door, s.door);
  setFr(q("tally"), S.tally, s.tally);
  if (q("coat")) q("coat").style.display = s.coat ? "" : "none";
  if (q("umb")) q("umb").style.display = s.umb ? "" : "none";
}
function drawHouse(box) {
  const S = sprites(), s = box.data.s, c = box.card;
  const up = S.house.h - (box.y + box.h - c.top), lo = box.x, hi = box.x + Math.max(0, box.w - S.house.w);
  const x = Math.round(Math.max(lo, Math.min(hi, box.x + HOUSE_X))), left = x - lo, top = box.h - S.house.h;
  if (up > 0) box.held = [{ l: x, r: x + S.house.w, t: c.top - up, b: c.top, k: HELD_K }];
  const at = (k, sp, col, row) => frameHtml(sp, 0, left + 2 * col, top + 2 * row, { attrs: `data-k="${k}"` });
  box.el.innerHTML = (s.kind.endsWith("it") ? steadyGlowHtml(30, left + 20, top + 36, { opacity: 0.4 }) : "")
    + at("house", S.house, 0, 0) + at("door", S.door, 26, 13) + at("tally", S.tally, 16, 22) + at("coat", S.coat, 39, 17)
    + at("umb", s.snow ? S.umbSnow : S.umb, 22, 31);
  paintHouse(box, s);
  Object.assign(s, { x0: x, top: c.top });
}
const setHouse = (d, o) => {
  const s = d.data.s;
  Object.assign(s, o);
  if (!d.dead) for (const b of boxesOf(d)) paintHouse(b, s);
};
function houseFor(run, state) {
  const st = run.sm || (run.sm = { els: new Set() });
  if (!st.d || st.d.dead) {
    const spot = { w: 100, up: 92 };
    const pool = upperCards(DECOR.forPass(run.owner).filter((c) => c.room >= 92), 200, 0.95);
    const list = keepChoice(pool, st.els, 1, (c) => pool.some((k) => k.el === c.el), spot);
    if (!list.length) return null;
    st.d = run.decorate({
      id: HOUSE_ID, zone: "top", h: 96, inset: 0, sink: 2,
      data: { el: list[0].el, s: { ...state } },
      pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
      draw: drawHouse,
      grow: (box) => fadeIn(box, 500), leave: fadeOut,
    });
    return st.d;
  }
  const d = st.d, was = d.data.s, back = ["coat", "umb"].filter((k) => state[k] && !was[k]);
  if (was.kind !== state.kind) { d.data.s = { ...was, ...state }; DECOR.redraw(d); }
  else setHouse(d, state);
  // what the last scene took away is back on the standing house: it fades in
  for (const k of back) for (const b of boxesOf(d)) {
    const el = b.el.querySelector(`[data-k="${k}"]`);
    if (el) run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
  }
  return d;
}

// ---- the figures
const fade = (X, el, from, to, ms = 500) => X.C.move(el, [{ opacity: from }, { opacity: to }], ms);
const cloud = (X) => (run, x, y) => rise(run, run.stage, X.S.cloud, x, y + 4, { up: 8, ms: 1200, dx: 6 });
function figure(X, sprite, name, mouth) {
  const { C, run, look } = X;
  const a = C.actor(sprite, name, { dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, brow: [6, 40] });
    if (X.w.cold) follow(run, el, breather(run, mouth, { every: 1100, fx: cloud(X) }), 150);
  } });
  a.el.style.opacity = "0";
  return a;
}
// the watcher's name, written out for the self-test's conformance check
const WATCHER = { name: "watcher" };
const watcher = (X) => figure(X, X.S[`man${X.w.cold ? "C" : ""}${X.w.how === "snow" ? "S" : ""}`], WATCHER.name, [14, 50]);
const neighbour = (X) => figure(X, X.S[`woman${(X.w.cold ? 1 : 0) + (X.w.how === "rain" ? 2 : 0) + (X.w.how === "wind" ? 4 : 0)}`], "neighbour", [14, 50]);
const pose = (X, a, name, dir) => X.C.pose(a, (a.woman ? W : F)[name], dir);
const hold = (X, a, name, ms, dir) => { pose(X, a, name, dir); return $(X.C.wait(ms)); };
// Walk in the set's own steps to x (her own set: none).
async function go(X, a, x1, set = "F", y = a.y, speed = 44) {
  const x0 = a.x, dir = x1 < x0 ? -1 : 1, ms = (Math.abs(x1 - x0) / speed) * 1000;
  if (ms < 60) return;
  X.C.cycle(a, a.woman ? W.walk0 : F[`walk${set}0`], 4, 520, dir);
  const y0 = a.y;
  await $(X.C.move(a.el, [X.C.at(a, x0, y0), X.C.at(a, x1, y)], ms));
  a.x = x1; a.y = y;
}
// Out of the door: it opens, he stands in the doorway, then steps down.
async function comeOut(X, a, standing) {
  setHouse(X.d, { door: 1 });
  await $(X.C.wait(250));
  setHouse(X.d, { door: 2 });
  X.C.place(a, X.x + SPOT.door, X.y - 4, 1);
  pose(X, a, standing, 1);
  await $(fade(X, a.el, 0, 1, 500));
  await $(X.C.wait(400));
}
async function goIn(X, a, set) {
  setHouse(X.d, { door: 2 });
  await go(X, a, X.x + SPOT.door, set, X.y - 4);
  await $(fade(X, a.el, 1, 0, 500));
  setHouse(X.d, { door: 1 });
  await $(X.C.wait(200));
  setHouse(X.d, { door: 0 });
}
// The neighbour fades in standing at the far end of the card and walks up.
async function comeAlong(X, b, x) {
  const far = X.card.r - 14, speed = Math.max(44, (far - x) / 4.5);
  X.C.place(b, far, X.y, -1);
  pose(X, b, "stand", -1);
  await $(fade(X, b.el, 0, 1, 450));
  await go(X, b, x, "", X.y, speed);
  pose(X, b, "stand", -1);
}
async function goAway(X, b) {
  const far = X.card.r - 14;
  await go(X, b, far, "", X.y, Math.max(44, (far - b.x) / 4.5));
  pose(X, b, "stand", 1);
  await $(fade(X, b.el, 1, 0, 450));
}
// Take up the umbrella standing by the door (his hand on it, then it is in his hand), or stand it there.
async function takeUmb(X, a, set = "U") {
  await go(X, a, X.x + SPOT.umb, "F", X.y);
  await hold(X, a, "reach", 450, -1);
  pose(X, a, "reachVert", -1); setHouse(X.d, { umb: false });
  await $(X.C.wait(600));
  pose(X, a, set === "H" ? "hug" : "standU", -1);
  await $(X.C.wait(300));
}
async function standUmb(X, a) {
  await go(X, a, X.x + SPOT.umb, "U", X.y);
  await hold(X, a, "standU", 200, -1);
  await hold(X, a, "reachVert", 700, -1);
  pose(X, a, "reach", -1); setHouse(X.d, { umb: true });
  await $(X.C.wait(500));
  await hold(X, a, "stand", 200, -1);
}
// A hand's place on the screen: (col, row) of a figure's grid.
const handAt = (a, col, row) => ({ x: a.x + a.d * 2 * (col - 15.5), y: a.y - 2 * (GH - row) + 2 });
// Rain or a flake comes down onto a palm at (col, row) of a figure's grid.
async function falls(X, a, col = 29, row = 30, n = 3) {
  const snow = X.w.how === "snow", sp = snow ? X.S.flake : X.S.drop;
  const h = handAt(a, col, row), list = [];
  for (let i = 0; i < (snow ? 1 : n); i++) {
    const el = frameEl(sp, 0, Math.round(h.x - sp.w / 2 + (snow ? 0 : (i - 1) * 7)), Math.round(h.y - sp.h + 3), { attrs: `data-fall="${snow ? "flake" : "drop"}"` });
    el.dataset.sfTied = "";
    X.run.stage.appendChild(el);
    list.push(el);
    X.run.fx(el, [{ transform: "translateY(-30px)", opacity: 0 }, { transform: "translateY(-24px)", opacity: 1, offset: 0.2 }, { transform: "translateY(0px)", opacity: 1 }], { duration: snow ? 1500 : 500, delay: i * 380, easing: snow ? "linear" : "ease-in", fill: "both" });
  }
  X.falling.push(...list);
  await $(X.C.wait(snow ? 1700 : 500 + n * 380));
  return list;
}
const clearFalls = (X) => { X.falling.splice(0).forEach((el) => el.remove()); };
// Open the umbrella in his hands (to: "open" over himself, "two" over both).
async function openIt(X, a, to, dir = 1) {
  await hold(X, a, "reachVert", 450, dir);
  await hold(X, a, "half", 500, dir);
  pose(X, a, to, dir);
  await $(X.C.wait(400));
}
async function shut(X, a, dir = a.d) {
  await hold(X, a, "half", 400, dir);
  await hold(X, a, "standU", 400, dir);
}
async function alternate(X, a, names, ms, times, dir) {
  for (let i = 0; i < times; i++) await hold(X, a, names[i % names.length], ms, dir);
}

// ---- the scenes before the house
async function look(X) {
  const { w, y } = X, a = watcher(X), wind = w.how === "wind", storm = w.how === "storm", x = X.x + X.gap + SPOT.look, sky = storm ? -1 : 1;
  const byDoor = X.d.data.s.umb, set = wind ? "H" : "U", stand = wind ? "hug" : byDoor ? "stand" : "standU";
  await $(X.C.wait(600));
  await comeOut(X, a, stand);
  if (byDoor) await takeUmb(X, a, set);
  if (!storm) await go(X, a, x, set, y);
  pose(X, a, wind ? "hug" : "standU", 1);
  await $(X.C.wait(700));
  await hold(X, a, wind ? "hugUp" : "upU", 2400, sky);
  if (w.how === "fog") {
    await alternate(X, a, ["wave1U", "wave2U"], 350, 6, 1);
  }
  // the palm held out, flat
  const palm = wind ? "hugPalm" : "palmU", palmUp = wind ? "hugPalmUp" : "palmUpU";
  await hold(X, a, palm, 1100, sky);
  await hold(X, a, palmUp, 1600, sky);
  if (w.how === "fog") {
    await hold(X, a, "upU", 1200, 1);
    await hold(X, a, palm, 1300, 1);
    await hold(X, a, palmUp, 1300, 1);
  }
  if (!w.wet) {
    await hold(X, a, wind ? "hugLook" : "lookU", 1300, 1);
    if (!wind) { await hold(X, a, "turnU", 600, 1); await hold(X, a, "backU", 1100, sky); }
    await hold(X, a, wind ? "hugUp" : "upU", 1200, 1);
    await hold(X, a, wind ? "hugSmile" : "beamU", 900, 1);
    await alternate(X, a, wind ? ["hugDance", "hugSmile"] : ["dance1", "dance2"], 340, 8, 1);
    await hold(X, a, wind ? "hugSmile" : "beamU", 500, 1);
    if (!wind) await standUmb(X, a);
    await go(X, a, X.x + SPOT.flowers, wind ? "H" : "F", y);
    await hold(X, a, wind ? "hugLook" : "smell", 1800, -1);
    await hold(X, a, wind ? "hugSmile" : "stand", 700, -1);
    await goIn(X, a, wind ? "H" : "F");
    return;
  }
  await falls(X, a, 29, 30);
  if (w.how === "snow") {
    await hold(X, a, "stareU", 1400, sky);
    clearFalls(X);
    await hold(X, a, "palmUpU", 1300, sky);
    await hold(X, a, "browsU", 1700, sky);
  } else {
    await hold(X, a, "droopU", 1400, sky);
    clearFalls(X);
    await alternate(X, a, ["shake1U", "shake2U"], 220, 8, sky);
    await hold(X, a, "sighU", 1400, sky);
  }
  if (storm) { // on the step: he does not open it under his own lintel
    await hold(X, a, "browsU", 500, sky);
    await alternate(X, a, ["upU", "sighU"], 800, 5, sky);
    await goIn(X, a, "U");
    return;
  }
  await openIt(X, a, "open");
  await hold(X, a, "openUp", 900, 1);
  await alternate(X, a, ["four1", "four1", "four2", "four1", "four2", "four1", "four2"], 650, 7, 1);
  await hold(X, a, "openSad", 800, 1);
  await shut(X, a, 1);
  await goIn(X, a, "U");
}
async function chat(X) {
  const { w, y } = X, a = watcher(X), b = neighbour(X), wind = w.how === "wind", x = X.x + X.gap + SPOT.look;
  b.woman = true;
  const needs = w.wet || w.hot || wind, byDoor = X.d.data.s.umb;
  await $(X.C.wait(500));
  await comeOut(X, a, needs && !byDoor ? (wind ? "hug" : "standU") : "stand");
  if (needs && byDoor) await takeUmb(X, a, wind ? "H" : "U");
  await go(X, a, x, needs ? (wind ? "H" : "U") : "F", y);
  pose(X, a, needs ? (wind ? "hug" : "standU") : "stand", 1);
  await $(X.C.wait(500));
  if (w.hot) await openIt(X, a, "two");
  else if (w.wet) { await openIt(X, a, "open"); await hold(X, a, "openUp", 700, 1); }
  await comeAlong(X, b, X.x + X.gap + (w.hot ? SPOT.under : SPOT.near));
  await hold(X, b, "point", 1800, -1);
  pose(X, a, w.hot ? "twoUp" : w.wet ? "openUp" : wind ? "hugUp" : "up", 1);
  await $(X.C.wait(1400));
  if (w.wet) {
    await hold(X, b, "stand", 200, -1);
    pose(X, a, "two", 1);
    await go(X, b, X.x + X.gap + SPOT.under, "", y, 30);
    pose(X, b, "up", -1); pose(X, a, "twoUp", 1);
    await $(X.C.wait(2000));
    pose(X, b, "stand", -1);
    for (const f of ["two1", "two2", "two3"]) await hold(X, a, f, 900, 1);
    pose(X, a, "twoLaugh", 1);
    await alternate(X, b, ["head1", "head2", "head1", "head2"], 450, 4, -1);
    await alternate(X, b, ["laugh1", "laugh2"], 350, 6, -1);
  } else {
    pose(X, b, "stand", -1);
    if (w.hot) await hold(X, a, "two", 900, 1);
    else if (wind) await alternate(X, a, ["hugShrug", "hug", "hugShrug", "hugShrug"], 550, 4, 1);
    else await hold(X, a, "shrug", 2200, 1);
    await alternate(X, b, w.hot ? ["low1", "low2"] : ["wag1", "wag2"], 330, 10, -1);
    await hold(X, a, w.hot ? "twoLaugh" : wind ? "hugShrug" : "shrug", 1200, 1);
    await alternate(X, b, ["laugh2", "laugh1"], 400, 4, -1);
  }
  await $(X.C.wait(300));
  await goAway(X, b);
  if (w.hot || w.wet) await shut(X, a, 1);
  await goIn(X, a, needs ? (wind ? "H" : "U") : "F");
}
async function count(X) {
  const { w, y } = X, a = watcher(X), day = dayOf(X.ctx), x = X.x + X.gap + SPOT.look;
  const col = SPOT.draw[day - 1];
  // the day's stroke is chalked only while it is missing; else he goes over what stands
  const fresh = tallyAt(X.ctx, X.D.st).n < day;
  await $(X.C.wait(600));
  await comeOut(X, a, "stand");
  if (w.how !== "storm") await go(X, a, x, "F", y);
  pose(X, a, "stand", 1);
  await $(X.C.wait(600));
  await hold(X, a, "above", 2600, 1);
  const wall = w.how === "storm" ? y - 4 : y;
  if (fresh) {
    await go(X, a, X.x + col, "F", wall);
    await hold(X, a, "pocket", 1000, -1);
    await hold(X, a, "chalk", 900, -1);
    await hold(X, a, "draw1", 600, -1);
    const first = day === 1 ? 1 : 4;
    setHouse(X.d, { tally: first });
    await hold(X, a, "draw2", 600, -1);
    setHouse(X.d, { tally: first + 1 });
    await hold(X, a, "draw3", 600, -1);
    setHouse(X.d, { tally: first + 2 });
    diaryMark(X.D, "drawn");
    await $(X.C.wait(900));
    await hold(X, a, "chalk", 400, -1);
    await hold(X, a, "pocket", 700, -1);
  } else {
    await go(X, a, X.x + SPOT.draw[0], "F", wall);
    for (let k = 0; k < day; k++) { // one, two: his finger down each stroke
      if (k) {
        const x1 = X.x + SPOT.draw[k];
        pose(X, a, "stand", -1);
        await $(X.C.move(a.el, [X.C.at(a, a.x, a.y), X.C.at(a, x1, a.y)], 250));
        a.x = x1;
      }
      await alternate(X, a, ["trace1", "trace2", "trace1", "trace2"], 500, 4, -1);
    }
    await hold(X, a, "stand", 300, -1);
  }
  if (!w.wet) {
    await go(X, a, x, "F", y); // out where the sky is, the stroke behind him
    await hold(X, a, "downward", 1200, -1);
    await hold(X, a, "up", 1400, 1);
    await hold(X, a, "downward", 900, -1);
    await alternate(X, a, ["scratch1", "scratch2"], 320, 10, -1);
    await hold(X, a, "up", 900, 1);
    await goIn(X, a, "F");
    return;
  }
  await go(X, a, X.x + SPOT.hook, "F", w.how === "storm" ? y - 4 : y);
  await hold(X, a, "hook", 900, 1);
  pose(X, a, "coatHold", 1); setHouse(X.d, { coat: false });
  await $(X.C.wait(1200));
  pose(X, a, "coat", 1);
  await $(X.C.wait(800));
  if (w.how !== "storm") await go(X, a, x, "C", y);
  await hold(X, a, "nod2", 900, 1);
  await alternate(X, a, ["nod1", "coat", "nod1", "coat"], 500, 4, 1);
  await hold(X, a, "nod2", 700, 1);
  await go(X, a, X.x + SPOT.hook, "C", wall);
  await hold(X, a, "coatHold", 900, 1);
  pose(X, a, "hook", 1); setHouse(X.d, { coat: true });
  await $(X.C.wait(700));
  await goIn(X, a, "F");
}
async function again(X) {
  const { w, y } = X, a = watcher(X), storm = w.how === "storm", x = X.x + X.gap + SPOT.look;
  if (endAt(X.ctx, X.D.st)) { // nothing is wiped or crossed twice
    await $(X.C.wait(600));
    await comeOut(X, a, "stand");
    if (!storm) await go(X, a, x, "F", y);
    await hold(X, a, "stand", 500, 1);
    await hold(X, a, "up", 1800, 1);
    if (w.wet) await alternate(X, a, ["shrug", "stand", "shrug", "shrug"], 600, 4, 1);
    else await alternate(X, a, ["downward", "stand"], 450, 5, 1);
    await goIn(X, a, "F");
    return;
  }
  const b = storm ? null : neighbour(X);
  if (b) b.woman = true;
  setHouse(X.d, { tally: 6, umb: true });
  await $(X.C.wait(600));
  await Promise.all([
    comeOut(X, a, "stand").then(() => (storm ? null : go(X, a, x, "F", y))),
    b ? X.C.wait(500).then((ok) => (ok ? comeAlong(X, b, X.x + X.gap + SPOT.near) : null)) : null,
  ]);
  pose(X, a, "stand", 1);
  await $(X.C.wait(500));
  await hold(X, a, "up", 800, 1);
  pose(X, a, "palm", storm ? -1 : 1);
  if (b) pose(X, b, "palm", -1);
  await $(X.C.wait(1600));
  if (w.wet) {
    await Promise.all([falls(X, a, 29, 30), b ? falls(X, b, 25, 31) : null]);
    pose(X, a, "palmDroop", storm ? -1 : 1);
    if (b) pose(X, b, "palmDown", -1);
    await $(X.C.wait(1500));
    clearFalls(X);
    if (b) pose(X, b, "stand", -1);
    // he crosses out the strokes
    await go(X, a, X.x + SPOT.wipe, "F", storm ? y - 4 : y);
    await hold(X, a, "chalk", 500, -1);
    await hold(X, a, "draw3", 500, -1);
    setHouse(X.d, { tally: 9 });
    await hold(X, a, "draw2", 500, -1);
    setHouse(X.d, { tally: 10 });
    diaryMark(X.D, "again", "wet");
    await hold(X, a, "draw1", 900, -1);
    if (storm) {
      await hold(X, a, "stand", 500, -1);
      await alternate(X, a, ["up", "downward"], 900, 4, 1);
      await takeUmb(X, a);
      await goIn(X, a, "U");
      return;
    }
    await takeUmb(X, a);
    await go(X, a, x, "U", y);
    await openIt(X, a, "two");
    await go(X, b, X.x + X.gap + SPOT.under, "", y, 30);
    pose(X, b, "up", -1);
    await hold(X, a, "twoUp", 900, 1);
    pose(X, a, "twoLaugh", 1);
    await alternate(X, b, ["laugh1", "laugh2"], 350, 10, -1);
    await goAway(X, b);
    await shut(X, a, 1);
    await goIn(X, a, "U");
    return;
  }
  pose(X, a, "palmLook", 1);
  if (b) pose(X, b, "palmDown", -1);
  await $(X.C.wait(1200));
  pose(X, a, "stand", 1);
  if (b) pose(X, b, "stand", -1);
  await $(X.C.wait(900));
  // the strokes wiped off with his sleeve
  await go(X, a, X.x + SPOT.wipe, "F", storm ? y - 4 : y);
  await alternate(X, a, ["wipe1", "wipe2"], 280, 3, -1);
  setHouse(X.d, { tally: 7 });
  await alternate(X, a, ["wipe2", "wipe1"], 280, 4, -1);
  setHouse(X.d, { tally: 8 });
  await alternate(X, a, ["wipe1", "wipe2"], 280, 3, -1);
  setHouse(X.d, { tally: 0 });
  diaryMark(X.D, "again", "dry");
  await hold(X, a, "stand", 500, -1);
  if (b) {
    await Promise.all([go(X, a, X.x + X.gap + SPOT.shakeM, "F", y), go(X, b, X.x + X.gap + SPOT.shakeW, "", y, 30)]);
    for (let i = 0; i < 8; i++) {
      pose(X, a, i % 2 ? "holdDown" : "holdUp", 1);
      pose(X, b, i % 2 ? "hold2" : "hold1", -1);
      await $(X.C.wait(i < 2 ? 600 : 430));
    }
    pose(X, a, "hold", 1);
    await $(X.C.wait(600));
    pose(X, a, "stand", 1);
    pose(X, b, "stand", -1);
    await $(X.C.wait(300));
  }
  // the umbrella goes indoors, he comes out without it and shuts the door with his heel
  await takeUmb(X, a);
  await go(X, a, X.x + SPOT.door, "U", y - 4);
  await $(fade(X, a.el, 1, 0, 500));
  await $(X.C.wait(700));
  pose(X, a, "stand", 1);
  await $(fade(X, a.el, 0, 1, 500));
  await go(X, a, X.x + SPOT.door + 16, "F", y - 4);
  await hold(X, a, "heel", 450, 1);
  setHouse(X.d, { door: 1 });
  await $(X.C.wait(150));
  setHouse(X.d, { door: 0 });
  await $(X.C.wait(600));
  pose(X, a, "stand", 1);
  if (b) await goAway(X, b);
  await goIn(X, a, "F");
}
// The house at night: a dim window, a snore, the snail going up the wall to the flowers.
async function sleepScene(X) {
  const { C, S, run, w } = X, a = C.actor(S.snail, "snail"), wet = w.wet;
  const at = (k) => ({ x: X.x + AT(18 - 5 * k), y: X.y - 30 * k }); // up the wall to the flowers, clear of the strokes
  const from = at(0);
  C.place(a, from.x, from.y, 1);
  a.el.style.opacity = "0";
  const snore = () => { rise(run, run.stage, S.snore, X.x + AT(17), X.y - 50, { up: 26, ms: 2200, dx: 10 }); };
  await $(fade(X, a.el, 0, 1, 600));
  const creep = async (k, ms) => {
    const to = at(k);
    X.C.cycle(a, 0, 2, 900, 1);
    await $(C.move(a.el, [C.at(a, a.x, a.y), C.at(a, to.x, to.y)], ms));
    a.x = to.x; a.y = to.y;
  };
  a.x = from.x; a.y = from.y;
  for (let t = 1; t <= 3; t++) { snore(); await creep(t * 0.2, 1700); }
  if (wet) {
    for (let i = 0; i < 6; i++) { C.pose(a, i % 3 === 1 ? 0 : 2, 1); if (i % 3 === 0) snore(); await $(C.wait(800)); }
  } else {
    C.pose(a, 0, 1);
    await $(C.wait(600));
    C.pose(a, 3, 1);
    for (let i = 0; i < 3; i++) { snore(); await $(C.wait(1500)); }
  }
  if (wet) await creep(1, 2200);
  C.pose(a, wet ? 2 : 3, 1);
  snore();
  await $(C.wait(1200));
  await $(fade(X, a.el, 1, 0, 500));
}
// No card wide enough: along the bottom of the screen he walks, stops, looks up and holds out his palm.
async function stroll(X) {
  const { C, S, w, L, look: looks } = X, y = L.y, a = watcher(X), end = innerWidth - 40;
  const set = w.how === "wind" ? "H" : "U", speed = Math.max(44, innerWidth / 8), mid = Math.round(innerWidth * 0.45);
  C.place(a, 40, y, 1);
  pose(X, a, set === "H" ? "hug" : "standU", 1);
  await $(fade(X, a.el, 0, 1, 500));
  await go(X, a, mid, set, y, speed);
  await hold(X, a, set === "H" ? "hug" : "standU", 600, 1);
  await hold(X, a, set === "H" ? "hugUp" : "upU", 2000, 1);
  await hold(X, a, set === "H" ? "hugPalm" : "palmU", 2200, 1);
  await hold(X, a, set === "H" ? "hugPalmUp" : "palmUpU", 2000, 1);
  if (w.wet) { await falls(X, a); await hold(X, a, w.how === "snow" ? "browsU" : "droopU", 1500, 1); clearFalls(X); }
  else await hold(X, a, set === "H" ? "hugSmile" : "beamU", 1500, 1);
  await go(X, a, end, set, y, speed);
  await $(fade(X, a.el, 1, 0, 500));
}

const SCENES = { look, chat, count, again, sleep: sleepScene };
async function saintMedard(run, ctx) {
  if (!(await run.settle(600))) return;
  const D = diaryOf(run, "smDate", { turn: 0, umb: false });
  const list = sceneOf(ctx), name = list[D.turn % list.length], w = weatherOf(ctx);
  D.turn++;
  const S = sprites(), tally = tallyAt(ctx, D.st);
  const kind = (w.how === "snow" ? "snow" : w.how === "wind" ? "wind" : "plain");
  const lit = name === "sleep";
  const state = {
    kind: lit ? (kind === "plain" ? "lit" : `${kind}Lit`) : kind, snow: w.how === "snow", door: 0,
    tally: TALLY_OF(tally.n, tally.crossed), coat: true, umb: w.how === "wind" && name !== "count" && name !== "again" ? false : doorUmbAt(ctx, D.st, D.umb),
  };
  const d = houseFor(run, state);
  const card = d && DECOR.forPass(run.owner).find((c) => c.el === d.data.el);
  const L = card ? cardLeg(card, 1, 14) : edgeLeg(1, 40);
  return castPass(run, { legs: card ? [L] : null, speed: 44, cycle: 520 }, async (C) => {
    const X = { run, ctx, D, S, C, L, w, d, card, look: LOOKS.of(ctx), falling: [] };
    try {
      if (!card) {
        if (name === "sleep") {
          const a = C.actor(S.snail, "snail"), x = Math.round(innerWidth * 0.3);
          C.place(a, x, L.y, 1);
          a.el.sq.style.transform = "rotate(90deg)";
          C.cycle(a, 0, 2, 900, 1);
          await C.move(a.el, [C.at(a, x, L.y), C.at(a, x + 40, L.y)], 9000);
          await fade(X, a.el, 1, 0);
        } else await stroll(X);
        return true;
      }
      if (!(await C.wait(500)) || d.data.s.x0 == null) return false;
      X.x = d.data.s.x0;
      X.y = card.top - (card.cap ? 2 : 0);
      X.gap = clearance(card.width);
      await SCENES[name](X);
      D.umb = d.data.s.umb;
    } finally {
      clearFalls(X);
      if (d && !d.dead) setHouse(d, { door: 0 });
    }
    return true;
  });
}

defineSeason({
  id: "saint-medard-fr",
  name: "La Saint-Médard",
  since: "0.3.4",
  version: 3,
  aka: ["Saint-Barnabé"],
  cultures: ["france"],
  date: DATE.fixed(6, 8),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 3 } },
  play: saintMedard,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the watcher", select: '[data-sf-actor="watcher"]' },
    decor: { name: "the house", id: "sm-house", min: 1 },
  },
  internals: { clearance, ART, F, W, MAN_NAMES, WNAMES, HOUSE_KEYS, TALLY, SPOT, sceneOf, weatherOf, endAt, tallyAt, doorUmbAt, dayOf, sprites },
});
} // end of the show's own code
}

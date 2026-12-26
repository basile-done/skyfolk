// Skyfolk 0.3.4, show file "procka-rs": built from src/seasons/procka-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "procka-rs";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, blankFirst, boxesOf, breath, cardLeg, castPass, cell, defineSeason, diaryOf, edgeLeg, evening, fadeFrame, fadeIn, frameHtml, grid, groupPass, keepChoice, lazyArt, legDir, onCardEl, orthodoxEaster, out, ownCard, pen, pickCard, puff, px, route, routeVia, safe, setDecor, setFrame, snowTop, steadyGlowHtml, sweat, trailSpot, wearFrame, windOf } = K;
{ // the show's own code
// procka-rs: Pročka in Sirinićka Župa (the last Sunday before Lent): a masked wedding party, a round dance and whirled torches
//
// Morning: the party walks in file over the cards (banner, big drum, a bride
// played by a young man, lads in horned masks, a horse with a carriage).
// Afternoon: a neighbour decks the drum at a gate while the party dances a
// round dance. Dusk: at one house after another someone whirls a torch.
// Evening: the torches stand in circles of light and burn low. The small
// hours and dawn, before the party sets out: a mask on a fence, a drum by a
// door.
//
// The banner is a plain cloth and no figure leads the party. The torch is one
// steady picture, held out at the side: its circle keeps clear of its holder.

// ---- art
// F leather, f its shade; C sheepskin, c its shade; H horn, h horn tip; M, G,
// J coats; T trousers; Q bride's red, q apron; O banner, P its fold; D drum
// skin, R drum rim; E flame edge, Y flame heart; V cover cloth.
const PR_PAL = {
  ...PAL, F: "#a8703f", f: "#7a4f2c", C: "#ecdfc2", c: "#bfa982", H: "#efe2bd", h: "#9a7c52", M: "#4a5a72", G: "#56704a", J: "#8b5a2e",
  T: "#453d4e", Q: "#a8364c", q: "#2f3a52", O: "#d9a441", P: "#a8741f", D: "#f0dfb6", R: "#8f3b2e", E: "#ff9a2e", Y: "#ffd86a", V: "#6f7f8c", m: "#55636e",
};
const MW = 14, MH = 22; // a walker's grid; rows 0–9 head (horns in 0–4), 10–15 body, 16–21 legs
// Walk frames: 0–3 the walk, 4 arms up (a hop), 5 the slip, 6 standing,
// 7 and 8 arms out with hands joined for the round dance.
const WF = { hop: 4, slip: 5, stand: 6, join: 7, step: 8 };
const LEGS = {
  r0: [[5, 4, 4, 3, 2, 2], [8, 9, 9, 10, 11, 11]], r1: [[6, 6, 6, 6, 6, 6], [7, 7, 7, 7, 7, 7]], r2: [[5, 5, 4, 4, 3, 3], [8, 8, 9, 9, 10, 10]],
  r3: [[5, 5, 5, 5, 5], [8, 8, 8, 8, 8, 8]], stand: [[5, 5, 5, 5, 5, 5], [8, 8, 8, 8, 8, 8]], hop: [[4, 4, 3, 3], [9, 9, 10, 10]],
};
const WALK_LEGS = ["r0", "r1", "r2", "r1", "hop", "r0", "stand", "r2", "r0"];
const ARM_OF = ["swingA", "down", "swingB", "down", "up", "out", "down", "out", "out"];
// sleeve pixels then the hand: [near side, far side]
const ARMS = {
  down: [[[10, 11], [10, 12], [10, 13]], [10, 14], [[3, 11], [3, 12], [3, 13]], [3, 14]],
  swingA: [[[10, 11], [11, 12], [11, 13]], [12, 14], [[3, 11], [2, 12], [2, 13]], [1, 14]],
  swingB: [[[10, 11], [10, 12], [9, 13]], [9, 14], [[3, 11], [3, 12], [4, 13]], [4, 14]],
  up: [[[10, 11], [11, 10], [12, 9]], [12, 8], [[3, 11], [2, 10], [1, 9]], [1, 8]],
  out: [[[10, 11], [11, 11], [12, 11]], [13, 11], [[3, 11], [2, 11], [1, 11]], [0, 11]],
};
// Heads on the walker grid. `hat`, `scarf`, `mask` (horned, leather and wool), `bride`.
function head(P, H, kind, ox = 0, oy = 0) {
  const p = (x, y, ch) => P(x + ox, y + oy, ch), h = (a, b, y, ch) => H(a + ox, b + ox, y + oy, ch);
  if (kind === "mask") {
    // a leather face tied on with a strap over the lad's own hair: wool along
    // the brow, eye holes, a seam, a cut lower edge, and his chin under it
    p(1, 0, "h"); p(12, 0, "h"); h(1, 2, 1, "H"); h(11, 12, 1, "H"); h(2, 3, 2, "H"); h(10, 11, 2, "H"); p(3, 3, "H"); p(10, 3, "H");
    h(5, 8, 1, "a"); h(4, 9, 2, "a"); h(4, 9, 3, "C"); h(4, 9, 4, "C"); p(5, 4, "c"); p(8, 4, "c");
    for (let y = 5; y <= 7; y++) h(4, 9, y, "F");
    h(6, 7, 6, "f"); p(5, 5, "k"); p(8, 5, "k"); p(3, 5, "f"); p(10, 5, "f"); p(3, 6, "a"); p(10, 6, "a"); p(4, 7, "f"); h(6, 7, 7, "f"); p(9, 7, "f");
    h(5, 8, 8, "s"); h(5, 8, 9, "s");
    return;
  }
  if (kind === "bride") {
    h(5, 8, 2, "n"); h(4, 9, 3, "n"); h(3, 9, 4, "n"); h(3, 5, 5, "n"); h(6, 9, 4, "n"); h(6, 9, 5, "a");
    for (let y = 6; y <= 8; y++) { h(3, 4, y, "n"); h(5, 9, y, "s"); }
    p(7, 6, "k"); p(9, 6, "k"); h(5, 9, 9, "s"); h(2, 3, 9, "w"); h(2, 3, 8, "w"); p(3, 7, "w");
    return;
  }
  if (kind === "scarf") { h(5, 8, 3, "Q"); h(4, 9, 4, "Q"); h(4, 9, 5, "Q"); for (let y = 6; y <= 9; y++) { p(4, y, "Q"); p(3, y, "Q"); h(5, 9, y, "s"); } p(7, 6, "k"); p(9, 6, "k"); return; }
  h(5, 8, 2, "a"); h(4, 9, 3, "a"); h(4, 10, 4, "a"); h(4, 5, 5, "a");
  p(4, 6, "a"); h(6, 9, 5, "s"); for (let y = 6; y <= 8; y++) h(5, 9, y, "s");
  p(7, 6, "k"); p(9, 6, "k"); h(5, 8, 9, "s");
}
// A walker: kind (head), coat, the pose.
function person(kind, coat, i, o = {}) {
  const g = grid(MW, MH), [P, H] = pen(g), [back, front] = LEGS[WALK_LEGS[i]];
  const skirt = kind === "bride";
  if (!skirt) for (const xs of [back, front]) { xs.forEach((x, k) => H(x, x + 1, 16 + k, "T")); H(xs[xs.length - 1], xs[xs.length - 1] + 2, 16 + xs.length - 1, "a"); }
  for (let y = 10; y <= 15; y++) H(4, 9, y, coat);
  if (skirt) {
    H(5, 8, 10, "n"); H(4, 9, 11, "Q"); H(5, 8, 11, "n");
    for (let y = 12; y <= 15; y++) H(4, 9, y, "Q");
    for (let y = 16; y <= 19; y++) H(3, 10, y, "Q");
    H(2, 11, 20, "Q");
    for (let y = 14; y <= 19; y++) H(6, 8, y, "q");
    P(7, 16, "y"); P(7, 18, "y");
    const d = i === 0 || i === 8 ? -1 : i === 2 ? 1 : 0; // the hem sways with the step
    H(5 + d, 6 + d, 21, "a"); H(8 + d, 9 + d, 21, "a");
  } else {
    H(4, 9, 15, "a"); P(6, 12, "y");
    if (kind === "mask") { for (let y = 10; y <= 14; y++) { P(5, y, "C"); P(8, y, "c"); } }
  }
  const [near, ng, far, fg] = ARMS[o.arm || ARM_OF[i]];
  const sleeve = skirt ? "n" : coat;
  for (const [x, y] of [...far, ...near]) P(x, y, sleeve);
  P(fg[0], fg[1], "s"); P(ng[0], ng[1], "s");
  head(P, H, kind);
  return out(g);
}
const sheet = (kind, coat, o) => Array.from({ length: 9 }, (_, i) => person(kind, coat, i, o));
const HORNA = sheet("mask", "J"), HORNB = sheet("mask", "G"), BRIDE = sheet("bride", "n"), LAD = sheet("hat", "M"), NEIGH = sheet("scarf", "G"), GUEST = sheet("scarf", "M");

// The standard-bearer, 18 × 34: the walker 12 rows down, a plain cloth on a
// pole in the near hand. The cloth: 0 hanging limp, 1 and 2 stirring, 3 and 4
// streaming. No emblem, no words.
// Each row's left end; every row runs to the pole.
const CLOTH = [[9, 9, 9, 9, 9, 9, 9, 9, 9], [4, 4, 4, 5, 5, 5, 4, 4], [5, 5, 4, 4, 4, 4, 5, 5], [0, 0, 0, 1, 2, 2, 1], [1, 2, 1, 0, 0, 0, 1]];
const BEARER_DY = 12, POLE_X = 12;
function bearer(i, wave) {
  const g = blank(18, 34).map((r) => [...r]), [P, H] = pen(g);
  const body = person("hat", "G", i, { arm: i === WF.hop ? "up" : i === WF.slip ? "out" : i >= WF.join ? "out" : "down" });
  body.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") P(x + 1, y + BEARER_DY, c); }));
  for (let y = 2; y <= 27; y++) P(POLE_X, y, "a");
  P(POLE_X, 1, "y"); P(POLE_X, 0, "y");
  CLOTH[wave].forEach((x0, k) => { for (let x = x0; x < POLE_X; x++) P(x, 3 + k, x % 4 === 1 ? "P" : "O"); });
  H(10, 11, BEARER_DY + 11, "M"); P(POLE_X, BEARER_DY + 12, "s"); P(POLE_X + 1, BEARER_DY + 12, "s");
  return out(g);
}
const BEARER = [0, 1, 2, 3, 4].map((wave) => Array.from({ length: 9 }, (_, i) => bearer(i, wave)));
// Cloth frames by the wind (windOf): limp, stirring, streaming.
const CLOTH_OF = (wind, k) => (wind === 0 ? 0 : (wind === 1 ? 1 : 3) + (k % 2));

// The drummer, 19 × 22: a big drum at the front, a wooden stick. Frames as a
// walker's; 7 is the stroke. `cover`: a cloth over the drum, the stick held low.
function drum(P, x0, y0, cover) {
  const R = 5.4, cx = x0 + 5, cy = y0 + 5;
  for (let y = y0; y < y0 + 11; y++) for (let x = x0; x < x0 + 11; x++) {
    const d = Math.hypot(x - cx, y - cy);
    if (d > R) continue;
    let ch = d > R - 1.3 ? "R" : (x - cx) === (y - cy) || (x - cx) === -(y - cy) ? "a" : "D";
    if (cover) ch = y < cy - 2 && d > R - 1.3 ? "R" : (x + (y >> 1)) % 4 === 0 ? "m" : "V";
    P(x, y, ch);
  }
}
function drummer(i, cover, quiet) {
  const g = grid(19, 22), [P, H] = pen(g);
  const strike = i === WF.join || (!quiet && (i === 1 || i === 3));
  const body = person("hat", "J", i === WF.join ? WF.stand : i, { arm: i === WF.hop ? "up" : "down" });
  body.forEach((r, y) => [...r].forEach((c, x) => { if (c !== "." && !(x === 10 && y >= 11 && y <= 14)) P(x, y, c); }));
  for (let k = 0; k < 6; k++) P(5 + k, 10 + Math.floor(k / 2), "k"); // the strap
  drum(P, 8, 10, cover);
  if (cover) { H(10, 11, 13, "M"); P(12, 13, "s"); }
  else if (strike) { H(10, 11, 11, "J"); P(11, 12, "s"); P(12, 13, "a"); P(13, 14, "a"); P(14, 15, "b"); }
  else { P(10, 10, "J"); P(11, 9, "J"); P(12, 8, "s"); P(13, 7, "a"); P(14, 6, "a"); P(15, 5, "b"); P(15, 4, "b"); }
  return out(g);
}
const DRUMMER = Array.from({ length: 9 }, (_, i) => drummer(i, false)), DRUMMER_COVERED = Array.from({ length: 9 }, (_, i) => drummer(i, true));
const DRUMMER_HOME = Array.from({ length: 9 }, (_, i) => drummer(i, false, true));
const DRUM = [false, true].map((cover) => { const g = grid(11, 11), [P] = pen(g); drum(P, 0, 0, cover); return out(g); });

// The horse and its carriage, 36 × 24, a lad in a horned mask riding: frames 0–3
// walk, 4 a hop, 5 a slip, 6 standing (the walk's frames 7 and 8 repeat it).
function team(i) {
  const g = grid(36, 24), [P, H] = pen(g);
  head(P, H, "mask", 2, 2);
  for (let y = 12; y <= 13; y++) H(5, 10, y, "J");
  H(0, 17, 14, "b"); H(1, 16, 15, "l"); H(1, 16, 16, "l"); H(1, 16, 17, "b");
  for (const x of [1, 5, 9, 13, 16]) { P(x, 15, "b"); P(x, 16, "b"); }
  H(17, 22, 15, "a"); // the shaft
  const spoke = [[[0, 1], [0, -1], [1, 0], [-1, 0]], [[1, 1], [-1, -1], [1, -1], [-1, 1]]][i % 2];
  for (let y = 16; y <= 23; y++) for (let x = 4; x <= 12; x++) { const d = Math.hypot(x - 8, y - 19.5); if (d <= 4.1 && d > 2.7) P(x, y, "a"); }
  P(8, 19, "k"); P(8, 20, "k");
  for (const [dx, dy] of spoke) for (const k of [1, 2]) P(8 + dx * k, (dy > 0 ? 20 : 19) + dy * k, "l");
  for (let y = 11; y <= 17; y++) H(21, 30, y, "b");
  H(22, 29, 10, "b");
  for (const [x, y] of [[20, 11], [19, 12], [19, 13], [18, 14], [18, 15], [19, 14]]) P(x, y, "a");
  for (let k = 0; k < 6; k++) H(29 - (k >> 1), 32 - (k >> 1), 6 + k, "b");
  H(29, 33, 4, "b"); H(29, 35, 5, "b"); H(30, 35, 6, "b"); H(32, 35, 7, "l"); P(31, 5, "k"); P(29, 3, "a"); P(31, 3, "b");
  for (let k = 0; k < 6; k++) P(28 - (k >> 1), 5 + k, "a");
  const step = [[1, -1, -1, 1], [0, 0, 0, 0], [-1, 1, 1, -1], [0, 0, 0, 0], [2, 2, -2, -2], [2, 2, -2, -2], [0, 0, 0, 0]][Math.min(i, 6)];
  [21, 23, 27, 29].forEach((x, k) => {
    const d = step[k];
    for (let y = 18; y <= 22; y++) P(x + (y >= 20 ? d : 0), y, k % 2 ? "b" : "a");
    P(x + d, 23, "k"); P(x + d + 1, 23, "k");
  });
  return out(g);
}
const TEAM = [0, 1, 2, 3, 4, 5, 6, 6, 6].map(team);

// Those who whirl the torches, standing, facing us: the far arm down, the near
// one belongs to the torch (torchHtml). 10 × 17 (a child 8 × 13).
function still(kind, coat, small) {
  const w = small ? 8 : 10, h = small ? 13 : 17, g = grid(w, h), [P, H] = pen(g), m = w / 2;
  if (kind === "woman") { H(m - 2, m + 1, 0, "Q"); H(m - 3, m + 2, 1, "Q"); P(m - 3, 2, "Q"); P(m + 2, 2, "Q"); P(m - 3, 3, "Q"); P(m + 2, 3, "Q"); }
  else { H(m - 2, m + 1, 0, "a"); H(m - 3, m + 2, 1, "a"); }
  for (let y = 2; y <= 5; y++) H(m - 2, m + 1, y, "s");
  P(m - 2, 3, "k"); P(m + 1, 3, "k"); H(m - 1, m, 5, "s");
  const hem = h - (small ? 4 : 5), neck = 6;
  for (let y = neck; y < hem; y++) H(m - 3, m + 2, y, coat);
  for (let y = neck + 1; y < hem; y++) P(m - 4, y, coat);
  if (!small || w > 7) P(m - 4, hem - 1, "s");
  if (kind === "woman") { for (let y = hem; y < h - 1; y++) H(m - 3, m + 2, y, "q"); H(m - 2, m - 1, h - 1, "a"); H(m, m + 1, h - 1, "a"); }
  else for (const x of [m - 2, m]) { for (let y = hem; y < h - 1; y++) H(x, x + 1, y, "T"); H(x, x + 1, h - 1, "a"); }
  return out(g);
}
const FOLK = ["whirlMan", "whirlWoman", "whirlChild", "whirlElder"], COATS = ["M", "G", "Q", "V"];
const WHIRLERS = ["man", "woman", "man", "man"].map((k, i) => still(k, COATS[i], i === 2));
const FLAME = [["..Y..", "..YE.", ".EYE.", "EEYYE", "EYYYE", ".EEE."]];
// The stones a torch is stood in for the evening.
const STONES = [[".VV..VV.", "VVmVVmVV"]];

// A village house, 22 × 22: 0 the door shut, 1 open; a warm window.
function house(f) {
  const g = grid(22, 22), [P, H] = pen(g);
  for (let y = 0; y <= 6; y++) H(Math.max(0, 6 - y), Math.min(21, 15 + y), y, y % 2 ? "R" : "d");
  for (let y = 7; y <= 21; y++) H(1, 20, y, "w");
  H(1, 20, 7, "c"); H(1, 20, 21, "a");
  for (let y = 11; y <= 20; y++) H(4, 9, y, f ? "k" : "b");
  H(3, 10, 10, "a");
  if (!f) { for (let y = 11; y <= 20; y++) P(6, y, "a"); P(8, 15, "y"); } else for (let y = 11; y <= 20; y++) P(10, y, "b");
  for (let y = 11; y <= 15; y++) H(13, 17, y, "Y");
  for (let y = 11; y <= 15; y++) P(15, y, "a"); H(12, 18, 16, "a");
  return out(g);
}
const HOUSE = [house(0), house(1)];
// A wooden picket gate between two posts, 22 × 17: 0 shut, 1 swung open.
function gate(f) {
  const g = grid(22, 17), [P, H] = pen(g);
  for (const x of [0, 19]) { H(x, x + 2, 0, "l"); for (let y = 1; y <= 16; y++) H(x, x + 2, y, "a"); }
  const picket = (x, top) => { P(x, top, "l"); for (let y = top + 1; y <= 16; y++) P(x, y, "l"); };
  if (f) { picket(3, 3); picket(5, 4); H(3, 5, 7, "b"); H(3, 5, 13, "b"); }
  else { for (let x = 4; x <= 18; x += 3) { picket(x, 4); picket(x + 1, 5); } H(3, 18, 7, "b"); H(3, 18, 13, "b"); }
  return out(g);
}
const GATE = [gate(0), gate(1)];
// A picket fence, a mask hung on a long cord over one pale: empty and flat,
// the wood seen through its eyes, the straps it is tied on with dangling.
const HUNG = ["h..........h", "HH.CCCCCC.HH", ".HHCcCCcCHH.", "..fFFFFFFf..", "..fVVFFVVf..", "..fFFFFFFf..", "..fFFffFFf..", "..fFFFFFFf..", "..f......f..", "..f......f.."];
const FENCE = (() => {
  const g = grid(27, 21), [P, H] = pen(g);
  for (const y of [9, 16]) { H(0, 26, y, "V"); H(0, 26, y + 1, "m"); }
  for (let x = 1; x < 27; x += 6) for (let y = 3; y <= 20; y++) { P(x, y, "V"); P(x + 1, y, "m"); }
  for (const [x, y] of [[13, 0], [14, 0], [12, 1], [15, 1], [11, 2], [16, 2], [11, 3], [16, 3], [11, 4], [16, 4], [11, 5], [16, 5], [11, 6], [16, 6], [11, 7], [16, 7]]) P(x, y, "b");
  HUNG.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") P(x + 8, y + 7, c); }));
  return out(g);
})();
const RIBBON = ["y...y", "yy.yy", ".yQy.", ".Q.Q.", "Q...Q"];
// Collars turned up, an overlay on the figure's outlined grid.
function collar(frames, x0, x1, y0) {
  return frames.map((f) => {
    const g = grid(f[0].length + 2, f.length + 2), [P] = pen(g);
    for (const [x, y] of [[x0, y0], [x0, y0 + 1], [x0 + 1, y0 + 1], [x1, y0], [x1, y0 + 1], [x1 - 1, y0 + 1]]) P(x + 1, y + 1, "a");
    return out(g);
  });
}

// The bearer without pole and cloth, for the snow on his head.
const BEARER_BODY = HORNA.map((_, i) => {
  const g = grid(18, 34), [P] = pen(g);
  person("hat", "G", i).forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") P(x + 1, y + BEARER_DY, c); }));
  return out(g);
});
// Snow on heads stays inside the outline (snowTop's thin cap): on a white card
// a thicker one would leave the outline's corners standing like small horns.
const art = (frames, o) => ({ frames, pal: PR_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const WALKERS = { hornA: HORNA, hornB: HORNB, bride: BRIDE, lad: LAD, neighbour: NEIGH, guest: GUEST, drummer: DRUMMER, drummerCovered: DRUMMER_COVERED, drummerHome: DRUMMER_HOME, team: TEAM };
const ART = {
  ...Object.fromEntries(Object.entries(WALKERS).map(([k, f]) => [k, art(f)])),
  ...Object.fromEntries(BEARER.map((f, w) => [`bearer${w}`, art(f)])),
  ...Object.fromEntries(Object.entries({ ...WALKERS, bearer: BEARER_BODY }).map(([k, f]) => [`${k}Snow`, over(snowTop(f, { rel: true }))])),
  collarMan: over(collar(HORNA, 3, 10, 9)), collarDrum: over(collar(DRUMMER, 3, 10, 9)), collarBearer: over(collar(BEARER[1], 4, 11, 21)),
  drum: art(DRUM), flame: art(FLAME), stones: art(STONES), house: art(HOUSE), gate: art(GATE), fence: art([FENCE]), ribbon: art([RIBBON]),
  ...Object.fromEntries(FOLK.flatMap((k, i) => {
    const f = [WHIRLERS[i]], m = f[0][0].length / 2;
    return [[k, art(f)], [`${k}Snow`, over(snowTop(f, { rel: true }))], [`${k}Collar`, over(collar(f, m - 3, m + 2, 5))]];
  })),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SCENES = { small: "quiet", dawn: "quiet", morning: "procession", afternoon: "kolo", dusk: "torches", evening: "circles" };
const cellOf = (ctx) => (ctx.phase === "night" || !["dawn", "morning", "afternoon", "dusk"].includes(ctx.phase) ? (ctx.rising === true ? "small" : "evening") : ctx.phase);
function plan(ctx) {
  const f = ctx.family, cell = cellOf(ctx), rough = f === "rain" || f === "storm" || f === "snow";
  return {
    scene: SCENES[cell], cell,
    collars: rough, // collars up
    cover: rough, // the drum under a cloth between beats
    snow: f === "snow",
    hurry: f === "storm" || f === "exceptional",
    wind: windOf(ctx),
    speed: ctx.band === "hot" ? 40 : 52,
  };
}
// What a standing scene is drawn with: when it no longer holds at the start of
// a sequence, the scene is drawn anew over itself (turned).
const wxKey = (p) => `${p.snow ? "snow" : p.collars ? "wet" : "dry"} ${p.wind}`;
// How many torches stand in the evening: as many as the houses seen at dusk,
// two at least.
const YARD = { step: 60, h: 60, sink: 12, min: 2, max: 4 };
const torchesFor = (houses) => Math.max(YARD.min, Math.min(YARD.max, houses));
// The torch, px, from the whirler's feet (0, 0), y down. The arm is held out at
// the side and turns from the shoulder, so the hand goes round a small circle
// and the flame a wide one, seen at a slant: never over the head, under the
// feet or across the figure.
const TORCH = { turn: 3600, glow: 30, stick: 26 };
const REACH = {
  grown: { shoulder: [5, -21], hand: [20, -25, 4, 5], fire: [47, -30, 13, 17] },
  child: { shoulder: [4, -13], hand: [16, -17, 3, 4], fire: [43, -25, 12, 14] },
};
const reachOf = (who) => (who === "whirlChild" ? REACH.child : REACH.grown);
function torchAt(R, deg) {
  const a = (deg * Math.PI) / 180, on = ([x, y, rx, ry]) => [x + rx * Math.cos(a), y + ry * Math.sin(a)];
  return { hand: on(R.hand), fire: on(R.fire) };
}
// The evening's torches burn down over BURN ms from when the date first saw
// them: 1 as lit, LOW at the end. Never by counting sequences.
const BURN = 75000, LOW = 0.4;
const burnLevel = (ms) => Math.max(LOW, 1 - ((1 - LOW) * Math.max(0, ms)) / BURN);
// The round dance: an open ring of dancers on an oval, `s` px along it from its
// left end, the front first (to the right), then back behind (to the left).
const RING = { rx: 46, ry: 10, gap: 26 };
const RING_ARC = (() => {
  const t = [0], at = (k) => [-Math.cos((k * Math.PI) / 180) * RING.rx, Math.sin((k * Math.PI) / 180) * RING.ry];
  for (let k = 1; k <= 360; k++) t.push(t[k - 1] + Math.hypot(at(k)[0] - at(k - 1)[0], at(k)[1] - at(k - 1)[1]));
  return t;
})();
function ringSpot(s) {
  const all = RING_ARC[360], u = ((s % all) + all) % all, k = Math.max(1, RING_ARC.findIndex((v) => v >= u));
  const a = ((k - 1 + (u - RING_ARC[k - 1]) / (RING_ARC[k] - RING_ARC[k - 1])) * Math.PI) / 180;
  return { x: -Math.cos(a) * RING.rx, y: Math.sin(a) * RING.ry, d: a < Math.PI ? 1 : -1 };
}

// ---- small helpers
// What this date has seen: when its evening torches were lit, how many houses
// its dusk showed, whether the drum has its ribbon.
const seenOf = (run) => diaryOf(run, "prockaDate", { lit: null, houses: 0, decked: false });
// A standing decoration after a turn of the weather: a soft change in place.
const turned = (X, d) => { fadeFrame(X.run, d, wxKey(X.P), 900, "wx"); return d; };
const hop = (X, m, lift = 8) => X.C.jump(m.a, m.a.x, m.a.y, lift, WF.hop, 420).then((ok) => { if (ok) X.C.pose(m.a, WF.stand); return ok; });
const mapOf = (X, kind) => (kind === "bearer" ? X.S[`bearer${CLOTH_OF(X.P.wind, 0)}`] : kind === "drummer" && X.P.cover ? X.S.drummerCovered : X.S[kind]);
function member(X, kind) {
  const { run, C, S, P, look } = X;
  const a = C.actor(mapOf(X, kind), kind, {
    speed: P.speed * (P.hurry ? LOOKS.HURRY : 1), cycle: (kind === "team" ? 640 : 560) / (P.hurry ? LOOKS.HURRY : 1),
    dress: (el) => {
      const snow = S[`${kind}Snow`];
      LOOKS.dress(run, el, look, { strips: snow ? { snow } : {}, glow: kind === "team" ? 120 : 90, mouth: ["bride", "lad", "guest", "drummer", "bearer", "neighbour"].includes(kind) ? [6, 14 + (kind === "bearer" ? 24 : 0)] : null, sweat: kind !== "team" });
      if (P.collars && kind !== "team") run.wear(el, kind === "bearer" ? S.collarBearer : kind === "drummer" ? S.collarDrum : S.collarMan, null, null, "collar");
    },
  });
  return { kind, a };
}
// The banner stirs or streams: its sheet swapped between two cloth frames.
function flutter(X, m) {
  if (X.P.wind === 0) return;
  (async () => {
    for (let k = 1; !X.C.done && !X.C.halted && !X.run.dead; k++) {
      if (!(await X.run.sleep(X.P.wind > 1 ? 280 : 620))) return;
      X.C.swap(m.a, X.S[`bearer${CLOTH_OF(X.P.wind, k)}`]);
    }
  })();
}
// The drum is uncovered and beaten n times; a small mark rises each stroke.
async function beat(X, m, n) {
  const { C, S } = X;
  if (X.P.cover) C.swap(m.a, S.drummer);
  for (let k = 0; k < n; k++) {
    C.pose(m.a, WF.join);
    puff(X.run, m.a.x + m.a.d * 18, m.a.y - 14, { n: 2, spread: 14, colour: "#f0dfb6" });
    if (!(await C.wait(230))) return false;
    C.pose(m.a, WF.stand);
    if (!(await C.wait(270))) return false;
  }
  if (X.P.cover) C.swap(m.a, S.drummerCovered);
  return true;
}
// On ice without snow one walker slips once a pass, and never the bride.
const slipOf = (X, kind) => X.look.slip && { who: (m) => m.kind === kind, min: 90, frame: WF.slip };
// The horned lads dance where they stand.
async function dance(X, list, n) {
  const { C } = X;
  for (let k = 0; k < n; k++) {
    for (const m of list) { C.pose(m.a, k % 2 ? WF.join : WF.hop, k % 4 < 2 ? 1 : -1); }
    await $(C.wait(300));
    await all(list.map((m) => hop(X, m, 6)));
  }
  list.forEach((m) => C.pose(m.a, WF.stand, 1));
  return true;
}
const all = (ps) => $(Promise.all(ps).then((r) => r.every((v) => v !== false)));

// ---- the morning: the wedding party in file
const ACTOR = { name: "drummer" }; // the one the self-test looks for
const PARTY = ["bearer", ACTOR.name, "hornA", "bride", "hornB", "team"];
const SLIPS = "hornA";
const GAPS = { bearer: 0, drummer: 40, hornA: 78, bride: 112, hornB: 146, team: 220 };
async function procession(X) {
  const { run, st, P } = X, side = (st.side = -(st.side || 1));
  const legs = routeVia(run, { side, room: 72, max: 3 });
  return castPass(run, { side, legs, pad: 26, speed: P.speed, cycle: 560, stand: WF.stand, jump: WF.hop }, async (C, legs) => {
    X.C = C;
    const M = PARTY.map((k) => member(X, k));
    M.forEach((m) => { m.a.el.style.zIndex = m.kind === "bride" ? "2" : "1"; }); // nothing walks over the bride
    flutter(X, M[0]);
    // the team is wider than a walker: it keeps further back
    const speed = M[0].a.speed, lag = (i) => (GAPS[PARTY[i]] / speed) * 1000;
    const drumm = M[1], horns = M.filter((m) => m.kind.startsWith("horn"));
    const act = async () => safe(async () => {
      M.forEach((m) => C.pose(m.a, WF.stand, m.a.d));
      await all([beat(X, drumm, 5), dance(X, horns, 3)]);
      return true;
    });
    // the stop: as far along the route as the whole file needs behind its
    // leader, so nobody is heaped at the start
    let g = 0, x = innerWidth / 2 + side * 120;
    if (legs) {
      let behind = 0;
      const need = GAPS.team + 40, len = (l) => Math.abs(l.x1 - l.x0);
      while (g < legs.length - 1 && behind + len(legs[g]) < need) behind += len(legs[g++]);
      x = legs[g].x0 + legDir(legs[g]) * Math.min(len(legs[g]), Math.max(len(legs[g]) * 0.7, need - behind));
    }
    const stops = [{ leg: g, x, action: act }];
    return groupPass(C, legs, M, { side, stops, stand: WF.stand, lag, slip: slipOf(X, SLIPS), spot: (s, m, i) => trailSpot(legs || [edgeLeg(side)], s.leg, s.x, GAPS[m.kind]) });
  });
}

// ---- the afternoon: the drum decked at a gate, then the round dance
// The card for it: wide enough, with room above, not the weather card.
function koloCard(run, w) {
  return pickCard(DECOR.forPass(run.owner), w, { room: 72, own: ownCard(run), rnd: () => 0 });
}
function gateDecor(X, el) {
  const { run, S, st } = X, sp = S.gate;
  if (st.gate && !st.gate.dead) return st.gate;
  st.gate = run.decorate({
    id: "gate", zone: "top-left", w: sp.w, h: sp.h, inset: 8, sink: 2, slide: false,
    pick: onCardEl(el), data: { f: 0 },
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { attrs: "data-gate" }); },
  });
  return st.gate;
}
// The road under the dancers: a low oval of trodden earth.
function roadDecor(X, el, x, w) {
  const { run, st } = X;
  if (st.road && !st.road.dead) return void turned(X, st.road);
  st.road = run.decorate({
    id: "road", zone: "top-left", w, h: 28, inset: 0, sink: 8, slide: false,
    pick: onCardEl(el), data: { wx: wxKey(X.P) },
    draw: (box) => {
      const off = Math.round(x - w / 2 - box.x);
      box.el.innerHTML = `<div data-road style="position:absolute;left:${off}px;top:0;width:${w}px;height:28px;border-radius:50%;background:${box.ctx.family === "snow" ? "#e3e9f2" : "#c2a06f"};opacity:.85"></div>`;
    },
    grow: fadeIn,
  });
}
const RING_OF = ["hornA", "bride", "hornB", "lad", "guest"];
// The ring goes round for n steps, hands joined, a lift on every other step;
// those behind go the other way and are drawn behind.
async function goRound(X, ring, cx, gy, n) {
  const { C, P } = X, ms = P.hurry ? 300 : P.speed < 50 ? 460 : 360;
  for (let k = 1; k <= n; k++) {
    ring.forEach((m, i) => {
      const q = ringSpot(k * 12 - i * RING.gap), a = m.a, x0 = a.x, y0 = a.y;
      C.pose(a, k % 2 ? WF.join : WF.step, q.d);
      a.x = cx + q.x; a.y = gy + q.y;
      a.el.style.zIndex = q.y > 0 ? "2" : "1";
      C.move(a.el, [C.at(a, x0, y0), C.at(a, (x0 + a.x) / 2, (y0 + a.y) / 2 - (k % 2 ? 4 : 0)), C.at(a, a.x, a.y)], ms - 20);
    });
    await $(C.wait(ms));
  }
  return true;
}
async function kolo(X) {
  const { run, st } = X, D = seenOf(run);
  const card = koloCard(run, 280);
  const L = card && cardLeg(card, 1, 20);
  const left = L ? L.x0 : 20, gy = L ? L.y : innerHeight - 8, half = RING.rx + 14;
  const cx = L ? Math.min(L.x1 - half - 20, left + 100 + half) : innerWidth / 2 + 40;
  if (L) { setDecor(gateDecor(X, card.el), "f", 0); roadDecor(X, card.el, cx, half * 2 + 36); }
  return castPass(run, { side: 1, legs: L ? [L] : null, speed: 70, cycle: 520, stand: WF.stand, jump: WF.hop }, async (C) => {
    X.C = C;
    const at = async (m, x, y, d, ms = 700) => {
      C.place(m.a, x, y, d);
      C.pose(m.a, WF.stand);
      return $(C.move(m.a.el, [{ ...C.at(m.a, x, y), opacity: 0 }, { ...C.at(m.a, x, y), opacity: 1 }], ms));
    };
    const drumm = member(X, "drummer"), bearerM = member(X, "bearer"), ring = RING_OF.map((k) => member(X, k));
    drumm.a.el.style.zIndex = "3";
    const ribbon = () => wearFrame(drumm.a.el, X.S.ribbon, drumm.a.w - 13, 26, "ribbon");
    if (D.decked) ribbon();
    flutter(X, bearerM);
    const ry = gy - RING.ry - 1, dx = left + 66;
    await all([...ring.map((m, i) => { const q = ringSpot(-i * RING.gap); m.a.el.style.zIndex = q.y > 0 ? "2" : "1"; return at(m, cx + q.x, ry + q.y, q.d); }),
      at(bearerM, Math.min(cx + half + 26, L ? L.x1 + 6 : innerWidth - 30), gy, -1), at(drumm, dx, gy, L ? -1 : 1)]);
    // once a date the neighbour comes out of the gate and ties a ribbon on the
    // drum; it stays on. The gate is shut again also when a scroll ends it.
    const deck = async () => {
      const n = member(X, "neighbour");
      setDecor(st.gate, "f", 1);
      n.a.el.style.zIndex = "3";
      await at(n, left + 14, gy, 1, 400);
      const beats = safe(() => beat(X, drumm, 6));
      await $(C.walk(n.a, L, dx - 36));
      await $(C.hold([[n.a, WF.join, 1]], 900));
      ribbon();
      D.decked = true;
      await $(C.hold([[n.a, WF.hop, 1]], 500));
      await $(beats);
      await $(C.walk(n.a, L, left + 14));
      await $(C.move(n.a.el, [{ ...C.at(n.a, n.a.x, gy), opacity: 1 }, { ...C.at(n.a, n.a.x, gy), opacity: 0 }], 400));
      return true;
    };
    // the dance goes on from the start, while the drum is decked and after
    const music = async () => {
      const tie = L && !D.decked;
      if (tie) try { await deck(); } finally { setDecor(st.gate, "f", 0); }
      C.pose(drumm.a, WF.stand, 1);
      return $(beat(X, drumm, tie ? 18 : 30));
    };
    await all([safe(music), safe(() => goRound(X, ring, cx, ry, 46))]);
    const leaving = [drumm, bearerM, ...ring];
    await all(leaving.map((m, i) => C.wait(i * 90).then((ok) => ok && C.move(m.a.el, [{ ...C.at(m.a, m.a.x, m.a.y), opacity: 1 }, { ...C.at(m.a, m.a.x, m.a.y), opacity: 0 }], 600))));
    return true;
  });
}

// ---- dusk: a torch whirled before each house
// The box holds the house, the whirler and the whole of the torch's circle, its
// glow included, so nothing of it is drawn past the box's top.
const LANE = { w: 136, h: 66, sink: 3, cx: 61, max: 4 };
const FEET = LANE.h - LANE.sink;
const FIRE_GLOW = "radial-gradient(closest-side, rgba(255,168,60,.75), rgba(255,140,40,0))";
const oval = (x, y, w, h, bg, attrs = "") => `<div ${attrs} style="position:absolute;left:${Math.round(x - w / 2)}px;top:${Math.round(y - h / 2)}px;width:${w}px;height:${h}px;border-radius:50%;background:${bg}"></div>`;
// The light on the ground, over a patch of snow while it snows.
const poolHtml = (x, y, w, h, snow) => (snow ? oval(x, y, w, h * 0.8, "radial-gradient(closest-side, #ffffff 62%, #b9cae0 88%, #9db3d0)", "data-white") : "")
  + oval(x, y, w, h, `radial-gradient(closest-side, rgba(255,${snow ? 176 : 156},60,.95), rgba(255,166,64,.6) 60%, rgba(255,160,60,0))`, "data-pool");
const flameHtml = (S, wind) => steadyGlowHtml(TORCH.glow, 0, 0, { opacity: 0.75, bg: FIRE_GLOW })
  + frameHtml(S.flame, 0, -S.flame.w / 2, -S.flame.h / 2 - 1, { attrs: "data-flame", style: `transform:skewX(${wind > 1 ? -12 : wind === 1 ? -4 : 0}deg)` });
const stickCss = (w, colour) => `width:${w}px;height:4px;background:${colour};box-shadow:0 0 0 1px rgba(43,29,20,.75)`;
const spoke = (name, w, colour) => `<div data-${name} style="position:absolute;left:0;top:-2px;transform-origin:0 50%;${stickCss(w, colour)}"></div>`;
const ARM_W = 14;
function torchHtml(S, who, wind) {
  const [fx, fy, rx, ry] = reachOf(who).fire, ring = `position:absolute;left:${-ry}px;top:${-ry}px;width:${ry * 2}px;height:${ry * 2}px;box-sizing:border-box;border-radius:50%`;
  return `<div style="position:absolute;left:${fx}px;top:${fy}px;width:0;height:0;transform:scaleX(${rx / ry})">`
    + `<div style="${ring};border:2px solid rgba(255,158,48,.5)"></div><div data-trail style="${ring};border:4px solid transparent;border-top-color:rgba(255,130,20,.9)"></div></div>`
    + spoke("stick", TORCH.stick, PR_PAL.b) + spoke("arm", ARM_W, PR_PAL[COATS[FOLK.indexOf(who)]])
    + `<div data-hand style="position:absolute;left:-2px;top:-2px;width:5px;height:5px;background:${PR_PAL.s}"></div>`
    + `<div data-fire style="position:absolute;left:0;top:0;width:0;height:0">${flameHtml(S, wind)}</div>`;
}
// One turn of the arm, the stick, the hand and the flame, `delay` ms from now
// (below 0: already on its way), from angle a0.
function whirl(run, el, who, a0, delay) {
  const R = reachOf(who), N = 40, kf = { arm: [], stick: [], hand: [], fire: [] };
  const seg = (p, q, w) => ({ transform: `translate(${p[0].toFixed(2)}px,${p[1].toFixed(2)}px) rotate(${Math.atan2(q[1] - p[1], q[0] - p[0]).toFixed(4)}rad) scaleX(${(Math.hypot(q[0] - p[0], q[1] - p[1]) / w).toFixed(3)})` });
  const to = (p) => ({ transform: `translate(${p[0].toFixed(2)}px,${p[1].toFixed(2)}px)` });
  for (let k = 0; k <= N; k++) {
    const { hand, fire } = torchAt(R, a0 + (k * 360) / N);
    kf.arm.push(seg(R.shoulder, hand, ARM_W)); kf.stick.push(seg(hand, fire, TORCH.stick)); kf.hand.push(to(hand)); kf.fire.push(to(fire));
  }
  const o = { duration: TORCH.turn, iterations: Infinity, easing: "linear", delay: Math.min(0, delay), fill: "both" };
  for (const k of Object.keys(kf)) run.fx(el.querySelector(`[data-${k}]`), kf[k], o);
  // the bright quarter of the trail follows the flame
  run.fx(el.querySelector("[data-trail]"), [{ transform: `rotate(${a0 + 45}deg)` }, { transform: `rotate(${a0 + 405}deg)` }], o);
}
// House i of the lane drawn into el: the door opens, someone steps out, the
// torch takes and turns. Drawn again later (t0: the start) it goes on.
function houseScene(X, el, i, t0) {
  const { run, S } = X, who = FOLK[i % FOLK.length], sp = S[who], c = run.ctx(), snow = c.family === "snow", rough = plan(c).collars;
  const [fx] = reachOf(who).fire, on = (k, look) => frameHtml(S[who + k], 0, 0, 0, { attrs: `data-look="${look}"` });
  el.innerHTML = frameHtml(S.house, 0, 0, FEET - S.house.h, { attrs: "data-house" })
    + `<div data-light style="opacity:0">${poolHtml(LANE.cx + fx / 2, FEET, fx + 38, 12, snow)}</div>`
    + `<div data-rig style="position:absolute;left:${LANE.cx}px;top:${FEET}px;width:0;height:0;opacity:0">${torchHtml(S, who, windOf(c))}</div>`
    + `<div data-who="${who}" style="position:absolute;left:${Math.round(LANE.cx - sp.w / 2)}px;top:${FEET - sp.h + 2}px;width:${sp.w}px;height:${sp.h}px;opacity:0">`
    + frameHtml(sp, 0, 0, 0) + (rough ? on("Collar", "collar") : "") + (snow ? on("Snow", "snow") : "") + `</div>`;
  const q = (k) => el.querySelector(`[data-${k}]`), wait = (ms) => i * 2200 + ms - (performance.now() - t0);
  const show = (k, ms, at) => run.fx(q(k), [{ opacity: 0 }, { opacity: 1 }], { duration: ms, delay: wait(at), fill: "both" });
  const door = (f, at) => run.later(Math.max(0, wait(at)), () => { const h = q("house"); if (h) setFrame(h, S.house, f); });
  if (wait(1800) > 0) { door(1, 300); door(0, 1800); }
  show("who", 600, 600);
  show("rig", 900, 1500);
  show("light", 1800, 1500);
  whirl(run, q("rig"), who, 90 + i * 70, wait(0));
}
const laneCards = (run) => DECOR.forDecor(run.owner).filter((c) => c.el !== ownCard(run) && c.width >= LANE.w + 4 && c.top < innerHeight * 0.92);
function laneDecor(X) {
  const { run, st } = X;
  if (st.lane && !st.lane.dead) return turned(X, st.lane);
  const chosen = new Set(), t0 = performance.now();
  st.lane = run.decorate({
    id: "lane", zone: "centre-top", w: LANE.w, h: LANE.h, inset: 2, sink: LANE.sink,
    pick: (cards) => { const ok = new Set(laneCards(run).map((c) => c.el)); return keepChoice(cards.filter((c) => ok.has(c.el)), chosen, LANE.max); },
    data: { wx: wxKey(X.P) },
    draw: (box) => houseScene(X, box.el, box.i, t0),
  });
  const D = seenOf(run);
  D.houses = Math.max(D.houses, boxesOf(st.lane).length);
  return st.lane;
}
// Breath in hard frost, sweat in the heat, from those who whirl.
async function whirlersWeather(X, spots, ms) {
  const { run, look } = X, end = performance.now() + ms;
  for (let k = 0; performance.now() < end; k++) {
    if (!(await run.sleep(Math.min(700, Math.max(1, end - performance.now()))))) return false;
    if (!look.breath && !look.sweat) continue;
    const list = spots(), b = list[k % (list.length || 1)], who = b && b.el.querySelector("[data-who]");
    if (!who || +getComputedStyle(who).opacity < 0.9) continue;
    const y = b.y + FEET - who.offsetHeight + 12;
    if (look.breath) breath(run, b.x + LANE.cx - 6, y, { parent: b.parent, fixed: b.fixed }); else sweat(run, b.x + LANE.cx - 8, y - 4, { parent: b.parent, fixed: b.fixed });
  }
  return true;
}
async function torches(X) {
  const { run, st } = X;
  if (laneCards(run).length) {
    const d = laneDecor(X);
    return whirlersWeather(X, () => boxesOf(d).map((b) => ({ el: b.el, x: b.x, y: b.y, parent: d.g })), 19000);
  }
  // no card takes a house: one house at the bottom of the screen
  if (st.lane && !st.lane.dead) await DECOR.retire(st.lane);
  const el = document.createElement("div"), x = Math.round((innerWidth - LANE.w) / 2), y = innerHeight - FEET - 2;
  el.dataset.sfFixed = ""; el.dataset.sfActor = "whirler";
  el.style.cssText = `position:absolute;left:0;top:0;width:${LANE.w}px;height:${LANE.h}px;transform:translate(${x}px,${y}px)`;
  run.stage.appendChild(el);
  houseScene(X, el, 0, performance.now());
  await run.move(el, [{ opacity: 0 }, { opacity: 1 }], 600);
  await whirlersWeather(X, () => [{ el, x, y, parent: run.stage, fixed: true }], 17000);
  await run.move(el, [{ opacity: 1 }, { opacity: 0 }], 800);
  el.remove();
  return true;
}

// ---- the evening: a torch for each house, in the middle of the village
// The card nearest the middle that takes them all, else fewer on a narrower
// one. → { card, n }; no card: at the bottom of the screen.
function yardPlace(run) {
  const own = ownCard(run), mid = { x: innerWidth / 2, y: innerHeight * 0.4 }, most = torchesFor(seenOf(run).houses || laneCards(run).length);
  const cards = DECOR.forDecor(run.owner).filter((c) => c.el !== own && c.top < innerHeight * 0.9);
  const d = (c) => Math.hypot((c.l + c.r) / 2 - mid.x, c.top - mid.y);
  for (let n = most; n >= YARD.min; n--) {
    const w = n * YARD.step, list = cards.filter((c) => c.width >= w + 12);
    if (list.length) return { card: blankFirst(list.sort((p, q) => d(p) - d(q)), { w, up: YARD.h })[0], n };
  }
  return { card: null, n: most };
}
// The dusk's torches, stood in stones, drawn into el; lit when first drawn on
// this date.
function yardScene(X, el, n, first) {
  const { run, S } = X, D = seenOf(run), now = performance.now(), c = run.ctx(), snow = c.family === "snow";
  if (D.lit == null) D.lit = now;
  const base = YARD.h - 11, level = burnLevel(now - D.lit), left = Math.max(1, BURN - (now - D.lit)), L = TORCH.stick;
  const fire = (l) => ({ transform: `translateY(${(-3 - L * l).toFixed(2)}px) scale(${(0.55 + 0.45 * l).toFixed(3)})` }), stick = (l) => ({ transform: `scaleY(${l.toFixed(3)})` });
  let h = "";
  for (let k = 0; k < n; k++) h += `<div data-one="${k}" style="position:absolute;left:${(k + 0.5) * YARD.step}px;top:${base}px;width:0;height:0">${poolHtml(0, 0, 60, 24, snow)}`
    + `<div data-stick style="position:absolute;left:-2px;top:${-L}px;transform-origin:50% 100%;${stickCss(4, PR_PAL.b)};height:${L}px;transform:${stick(level).transform}"></div>`
    + frameHtml(S.stones, 0, -S.stones.w / 2, -S.stones.h + 4, { flip: k % 2 === 1 })
    + `<div data-fire style="position:absolute;left:0;top:0;width:0;height:0;transform:${fire(level).transform}">${flameHtml(S, windOf(c))}</div></div>`;
  el.innerHTML = h;
  if (first) el.querySelectorAll("[data-one]").forEach((one, k) => {
    run.fx(one, [{ transform: `translateX(${k < n / 2 ? -40 : 40}px)`, opacity: 0 }, { transform: "translateX(0px)", opacity: 1 }], { duration: 1100, delay: k * 700, easing: "ease-out", fill: "both" });
  });
  const down = { duration: left, fill: "both" };
  el.querySelectorAll("[data-fire]").forEach((e) => run.fx(e, [fire(level), fire(LOW)], down));
  el.querySelectorAll("[data-stick]").forEach((e) => run.fx(e, [stick(level), stick(LOW)], down));
}
function circleDecor(X, el, n) {
  const { run, st } = X;
  if (st.circles && !st.circles.dead) return turned(X, st.circles);
  st.circles = run.decorate({
    id: "circles", zone: "centre-top", w: n * YARD.step, h: YARD.h, inset: 6, sink: YARD.sink,
    pick: onCardEl(el), data: { wx: wxKey(X.P) },
    draw: (box) => yardScene(X, box.el, n, box.first),
  });
  return st.circles;
}
// The same torches at the bottom of the screen, there until the scene changes.
function circleFloor(X, n) {
  const { run, st } = X, w = n * YARD.step, key = wxKey(X.P), first = !st.floor || !st.floor.isConnected;
  if (first) {
    const el = (st.floor = document.createElement("div"));
    el.dataset.sfFixed = ""; el.dataset.sfActor = "torches";
    run.stage.appendChild(el);
  }
  st.floor.style.cssText = `position:absolute;left:0;top:0;width:${w}px;height:${YARD.h}px;transform:translate(${Math.round((innerWidth - w) / 2)}px,${innerHeight - YARD.h - 2}px)`;
  if (first || st.floor.dataset.wx !== key) yardScene(X, st.floor, n, first);
  st.floor.dataset.wx = key;
}
async function floorGone(run, st) {
  const el = st.floor;
  st.floor = null;
  if (!el || !el.isConnected) return;
  await run.move(el, [{ opacity: 1 }, { opacity: 0 }], 600);
  el.remove();
}
async function circles(X) {
  const { run, st } = X, { card, n } = yardPlace(run);
  if (!card) {
    // nobody walks here: the way home would lead through the torches
    circleFloor(X, n);
    return run.sleep(19000);
  }
  await floorGone(run, st);
  circleDecor(X, card.el, n);
  // the drummer walks home, well away from the torches
  const side = (st.side = -(st.side || 1));
  const far = DECOR.forPass(run.owner).filter((c) => c.room >= 60 && c.el !== card.el && Math.abs(c.top - card.top) > 110);
  const legs = routeVia(run, { cards: far, side, max: 3 });
  if (!legs) return run.sleep(19000);
  return castPass(run, { side, legs, pad: 26, speed: 34, cycle: 720, stand: WF.stand, jump: WF.hop }, async (C, legs) => {
    X.C = C;
    const m = member(X, "drummer");
    if (!X.P.cover) C.swap(m.a, X.S.drummerHome);
    await run.sleep(1500);
    return groupPass(C, legs, [m], { side, stand: WF.stand, edge: 24, slip: slipOf(X, "drummer") });
  });
}

// ---- the small hours and dawn, before the party sets out: a mask hung on a
// fence, the drum by the door
const STILL = { w: 126, h: 52 };
function quietDecor(X, el) {
  const { run, S, st } = X;
  if (st.still && !st.still.dead) return turned(X, st.still);
  st.still = run.decorate({
    id: "waiting", zone: "top-right", w: STILL.w, h: STILL.h, inset: 14, sink: 3,
    pick: onCardEl(el), data: { wx: wxKey(X.P) },
    draw: (box) => {
      box.el.innerHTML = frameHtml(S.house, 0, STILL.w - S.house.w, STILL.h - S.house.h)
        + frameHtml(S.drum, plan(box.ctx).cover ? 1 : 0, STILL.w - S.house.w - S.drum.w + 8, STILL.h - S.drum.h)
        + frameHtml(S.fence, 0, 0, STILL.h - S.fence.h);
    },
    grow: fadeIn,
  });
  return st.still;
}
async function quiet(X) {
  const { run, st, P } = X;
  const card = pickCard(DECOR.forDecor(run.owner), STILL.w + 30, { room: 60, own: ownCard(run), rnd: () => 0 });
  if (card) quietDecor(X, card.el);
  const side = (st.side = -(st.side || 1));
  const legs = routeVia(run, { side, room: 60, max: 3 });
  return castPass(run, { side, legs, pad: 26, speed: 36 * (P.hurry ? LOOKS.HURRY : 1), cycle: 700, stand: WF.stand, jump: WF.hop }, async (C, legs) => {
    X.C = C;
    const m = member(X, "neighbour");
    await run.sleep(1200);
    return groupPass(C, legs, [m], { side, stand: WF.stand, slip: slipOf(X, "neighbour") });
  });
}

// ---- one sequence
const SCENE_PLAY = { quiet, procession, kolo, torches, circles };
// What each scene stands on the cards; the rest leaves before it starts (the
// part of the day may turn within one window).
const STANDS = { quiet: ["still"], procession: [], kolo: ["gate", "road"], torches: ["lane"], circles: ["circles"] };
const othersStands = (scene) => Object.keys(STANDS).filter((k) => k !== scene).flatMap((k) => STANDS[k]);
async function play(run, ctx) {
  const S = sprites(), st = run.procka || (run.procka = {}), P = plan(ctx);
  if (!(await run.settle(1500))) return;
  await Promise.all(othersStands(P.scene).filter((k) => st[k] && !st[k].dead).map((k) => DECOR.retire(st[k])));
  if (P.scene !== "circles") await floorGone(run, st);
  if (run.dead) return;
  await SCENE_PLAY[P.scene]({ run, ctx, P, S, st, look: LOOKS.of(ctx) });
  await run.sleep(1200);
}

defineSeason({
  id: "procka-rs",
  name: "Pročka",
  since: "0.3.4",
  aka: ["Прочка", "Bele poklade"], // other names in its own language, for the editor's search
  cultures: ["serbia"],
  date: DATE.orthodoxEaster(-49),
  region: "Sirinićka Župa",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the drummer", select: '[data-sf-actor="drummer"]' },
  },
  internals: { ART, PR_PAL, HORNA, HORNB, BRIDE, BEARER, DRUMMER, DRUMMER_COVERED, TEAM, WHIRLERS, FLAME, FENCE, HUNG, CLOTH, CLOTH_OF, SCENES, YARD, torchesFor, wxKey, TORCH, REACH, torchAt, burnLevel, BURN, LOW, RING, RING_OF, ringSpot, PARTY, SLIPS, STANDS, WF, plan },
});
} // end of the show's own code
}

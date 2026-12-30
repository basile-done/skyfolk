// Skyfolk 0.3.5, show file "luilak-nl": built from src/seasons/luilak-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "luilak-nl";
export const helpers = ["doors","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, actorAt, actorNamed, bob, breath, castPass, cell, defineSeason, evening, fadeFrame, fadeIn, fadeOut, firstBox, flyby, frameHtml, grid, groupPass, lampsLit, lazyArt, legDir, line, lineAt, nod, onCardEl, onLeg, out, ownCard, pen, pickCard, propLive, propSet, puff, px, rise, route, routeToCard, routeVia, safe, setDecor, shadesOn, skyLook, snowTop, steadyGlowHtml, stretchLeg, sweat, westernEaster, windOf } = K;
{ // the show's own code
// luilak-nl: Luilak, the Saturday before Pentecost in Noord-Holland (one day: in the small hours, at dawn and in the morning children bang a saucepan, two lids and a tin horn under a shuttered window until a lamp comes on and a sleepy neighbour opens up, yawns and waves; a sound sleeper needs a knock on the shutter; a child on a bicycle rattles along the bottom of the screen dragging a string of tin cans; from the afternoon the street is quiet and the pans go home under an arm)
//
// The din is drawn four ways at once: small marks (rays, a zigzag, arcs, a
// burst) flying off the pan, the lids, the horn and the cans; the striking
// frames; the house shaking; the cans bouncing. Sleep is a small curl rising
// from the shutters. The neighbour always ends friendly (a yawn, an eye
// rubbed, a wave).
//
// The story, by time of day (sceneOf; the sequences of a cell take turns):
//   small hours  wake, ride        (by lamp and lantern glow)
//   dawn         wake, ride, knock (three children on a wide screen)
//   morning      knock, ride, wake
//   afternoon, dusk, evening: quiet (the show's own ending): pan and lids
//     go home under an arm past the house; the neighbour leans on the sill
//     and waves, at dusk pulls the shutters to, in the evening the lamp
//     behind them fades out; every second time the cyclist rides by slowly
//     with the cans hung on the carrier.
//   storm: dash (one hurried clash) or quiet; exceptional: careful (two
//   children, one burst, the lamp comes on, the shutters stay shut) or quiet.
// Weather: the shared looks on the children (umbrella, snow, sunglasses,
// sweat, breath, a lantern glow, a hurry, one slip on ice that clatters);
// the neighbour indoors answers the sky (a palm out in rain and snow, arms
// hugged in the cold, a shrug under grey skies); fog lights the lamp before
// they arrive; warm weather leaves the window ajar; heat half closes the
// shutters in the afternoon; wind drifts the marks and bounces the cans.

// ---- art
const LK_PAL = {
  ...PAL,
  B: "#a8553a", c: "#7d3e2c", G: "#2f6b4f", H: "#24523d", K: "#27313f", W: "#ffd98a", S: "#d9d2c4", X: "#b5523a", // the house
  T: "#c9cfd6", t: "#8d97a3", C: "#e0b13c", // tin (pan, lids, cans), its shade; the horn
  N: "#e8eef7", P: "#7f9fd6", O: "#e07b39", J: "#ffe9a8", // nightshirt, nightcap, hair on end; the bicycle lamp
  E: "#2f7a38", Y: "#c99a2a", // the green and the yellow jumper's shade
  m: "#f6c445", M: "#ffd27a", q: "#eef3fa", Q: "#eef3fa", // the marks (on light and on dark cards; outlined; yellow, so they read on the brick), the curl
};

// The children (16 × 18, facing right): a body in a jumper, a prop. The horn
// child is two rows smaller. Frames: 0-3 walk, 4 jump, 5 slip, 6 stand,
// 7-8 strike (spoon back, spoon on the pan; lids apart, together; horn at
// the lips, horn up), 9 cheer, 10 yawn, 11 wave, 12-13 walk with the prop
// under the arm, 14-15 a fist back and on the shutter.
const KW = 16, KH = 18;
const POSE = [
  ["stand", "rest"], ["stride", "rest"], ["stand", "rest"], ["stride", "rest"], ["tuck", "rest"], ["splay", "rest", 1],
  ["stand", "rest"], ["stand", "a"], ["stand", "b"], ["stand", "cheer", 2], ["stand", "yawn"], ["stand", "rest", 2],
  ["stand", "carry"], ["stride", "carry"], ["stand", "fist0"], ["stand", "fist1"],
];
const FR = { walk: 0, jump: 4, slip: 5, stand: 6, strike: [7, 8], cheer: 9, yawn: 10, wave: 11, carry: 12, knock: [14, 15] };
function kid(o, f) {
  const g = grid(KW, KH), [P, H, V] = pen(g), t = o.small ? 2 : 0, [legs, arm, back] = POSE[f], J = o.J, j = o.j, L = o.L;
  const arms = (list) => list.forEach(([x, y], i) => P(x, y, i === list.length - 1 ? "s" : J));
  // the back arm: out to the side on a slip, raised to wave or cheer
  if (back === 1) arms([[4, t + 8], [3, t + 8], [2, t + 7], [1, t + 7]]);
  if (back === 2) arms([[4, t + 8], [3, t + 7], [3, t + 6], [3, t + 5]]);
  H(6, 9, t + 2, o.hair); H(5, 10, t + 3, o.hair);
  for (let y = t + 4; y <= t + 6; y++) { P(5, y, o.hair); H(6, 10, y, "s"); }
  if (o.tail) { P(4, t + 4, o.hair); P(4, t + 5, o.hair); }
  P(9, t + 5, "k");
  if (arm === "yawn") P(10, t + 6, "d");
  H(6, 9, t + 7, "s");
  for (let y = t + 8; y <= 12; y++) { H(5, 10, y, J); P(5, y, j); }
  const sh = (x0, x1, y) => H(x0, x1, y, "k");
  if (legs === "stand") { for (let y = 13; y <= 16; y++) { H(5, 6, y, L); H(8, 9, y, L); } sh(5, 7, 17); sh(8, 10, 17); }
  else if (legs === "stride") { H(5, 9, 13, L); H(4, 5, 14, L); H(9, 10, 14, L); for (const y of [15, 16]) { H(3, 4, y, L); H(10, 11, y, L); } sh(2, 4, 17); sh(10, 12, 17); }
  else if (legs === "tuck") { H(5, 9, 13, L); H(4, 5, 14, L); H(9, 10, 14, L); sh(4, 5, 15); sh(9, 10, 15); }
  else { H(5, 9, 13, L); H(4, 5, 14, L); H(9, 10, 14, L); H(3, 4, 15, L); H(10, 11, 15, L); H(2, 3, 16, L); H(11, 12, 16, L); sh(1, 2, 17); sh(12, 13, 17); }
  PROPS[o.prop](g, arm, t, arms);
  return out(g);
}
// The front arm and the prop, per pose. arms(list): the arm's pixels from
// the shoulder, the last one the hand.
const FIST = { fist0: [[11, 8], [12, 7], [12, 6]], fist1: [[11, 8], [12, 7], [13, 7], [14, 6]] };
const lift = (list, t) => list.map(([x, y]) => [x, y + t]);
const PROPS = {
  pan(g, arm, t, arms) {
    const [P, H] = pen(g), pan = (y) => { H(11, 14, y, "T"); H(11, 14, y + 1, "t"); H(12, 13, y + 2, "t"); P(15, y, "a"); };
    if (arm === "carry") { pan(t + 9); P(12, t + 8, "l"); return arms(lift([[11, 8], [11, 9], [11, 10]], t)); }
    pan(t + 10);
    if (arm === "a") { arms(lift([[11, 8], [12, 7], [13, 6]], t)); P(13, t + 5, "l"); P(14, t + 4, "b"); P(14, t + 3, "b"); }
    else if (arm === "b") { arms(lift([[11, 8], [12, 9]], t)); P(13, t + 9, "b"); }
    else if (arm === "cheer") { arms(lift([[11, 8], [12, 7], [12, 6], [12, 5]], t)); P(12, t + 4, "l"); P(12, t + 3, "b"); }
    else if (arm === "yawn") arms(lift([[11, 8], [11, 7], [11, 6]], t));
    else if (FIST[arm]) arms(lift(FIST[arm], t));
    else { arms(lift([[11, 8], [11, 9]], t)); P(12, t + 9, "l"); }
  },
  lids(g, arm, t, arms) {
    const [P, , V] = pen(g), lid = (x, y, k = 1) => { V(x, y, y + 4, "T"); V(x + k, y + 1, y + 3, "t"); };
    if (arm === "a") { arms(lift([[11, 8], [12, 7], [13, 7]], t)); lid(14, t + 5); arms(lift([[4, 8], [3, 8], [2, 7], [1, 7]], t)); lid(0, t + 5, 0); P(0, t + 5, "T"); }
    else if (arm === "b") { arms(lift([[11, 8], [12, 7], [12, 6]], t)); lid(13, t + 4); lid(14, t + 4); P(15, t + 6, "t"); }
    else if (arm === "cheer") { arms(lift([[11, 8], [12, 7], [12, 6], [12, 5]], t)); lid(13, t + 2); arms(lift([[4, 8], [3, 7], [3, 6], [3, 5]], t)); V(2, t + 2, t + 6, "T"); }
    else if (arm === "carry") { lid(11, t + 8); lid(12, t + 8); arms(lift([[11, 9], [12, 10]], t)); }
    else if (arm === "yawn") { arms(lift([[11, 8], [11, 7], [11, 6]], t)); }
    else if (FIST[arm]) arms(lift(FIST[arm], t));
    else { arms(lift([[11, 8], [11, 9], [11, 10]], t)); lid(12, t + 9); }
  },
  horn(g, arm, t, arms) {
    const P = (x, y, ch = "C") => px(g, x, y, ch), path = (list) => list.forEach(([x, y]) => P(x, y + t));
    if (arm === "a") { arms(lift([[11, 8], [12, 7]], t)); path([[11, 6], [12, 6], [13, 5], [14, 4], [14, 5], [15, 3], [15, 4], [15, 5], [15, 6]]); }
    else if (arm === "b") { arms(lift([[11, 8], [12, 7]], t)); P(11, t + 6, "s"); path([[11, 5], [12, 4], [13, 3], [14, 2], [14, 1], [15, 0], [15, 1], [15, 2], [13, 0]]); }
    else if (arm === "cheer") { arms(lift([[11, 8], [12, 7], [12, 6], [12, 5]], t)); path([[13, 4], [14, 3], [15, 2], [15, 3], [14, 2]]); }
    else if (arm === "carry") { path([[9, 9], [10, 9], [11, 9], [12, 9], [13, 9], [14, 9], [15, 8], [15, 9], [15, 10]]); arms(lift([[11, 8], [11, 9], [11, 10]], t)); }
    else if (arm === "yawn") { arms(lift([[11, 8], [11, 7], [11, 6]], t)); }
    else if (FIST[arm]) arms(lift(FIST[arm], t));
    else { arms(lift([[11, 8], [11, 9], [11, 10]], t)); path([[12, 11], [13, 12], [13, 13], [12, 13], [14, 13]]); }
  },
};
// The three children: data-sf-actor, clothes, prop; the umbrella and the mouth.
const KIDS = {
  pan: { name: "pan", J: "e", j: "E", hair: "b", L: "u", prop: "pan", umbrella: [9, -12], mouth: [5, 12] },
  lids: { name: "lids", J: "r", j: "d", hair: "k", L: "a", prop: "lids", tail: true, umbrella: [9, -12], mouth: [5, 12] },
  horn: { name: "horn", J: "y", j: "Y", hair: "l", L: "u", prop: "horn", small: true, umbrella: [9, -8], mouth: [5, 16] },
};
const sheetOf = (o) => POSE.map((_, f) => kid(o, f));
const KID_ART = Object.fromEntries(Object.entries(KIDS).map(([k, o]) => [k, sheetOf(o)]));
const eyeRow = (k) => (KIDS[k].small ? 7 : 5);

// The cyclist (48 × 18, faces right): a child on a small red bicycle, a
// lamp at the front, a string from the carrier to four tin cans on the
// ground. 0-1 pedalling, the cans bouncing out of step; 2-3 hunched (rain,
// snow); 4-5 the cans hung in a bunch on the carrier (the quiet ride home).
const CANS = [3, 8, 13, 18]; // the cans' middle columns
function fiets(f) {
  const g = grid(48, 18), [P, H] = pen(g), k = f % 2, up = f < 2 || f > 3, home = f > 3;
  const wheel = (cx) => {
    for (let a = 0; a < 24; a++) { const r = (a * Math.PI) / 12; P(cx + Math.round(4 * Math.cos(r)), 13 + Math.round(4 * Math.sin(r)), "k"); }
    for (const [dx, dy] of k ? [[-2, -2], [-1, -1], [1, 1], [2, 2]] : [[2, -2], [1, -1], [-1, 1], [-2, 2]]) P(cx + dx, 13 + dy, "t");
    P(cx, 13, "w");
  };
  wheel(27); wheel(42);
  line(g, 27, 13, 31, 8, "r"); line(g, 31, 8, 33, 13, "r"); line(g, 33, 13, 27, 13, "r"); line(g, 33, 13, 40, 8, "r"); line(g, 40, 6, 42, 13, "r");
  H(30, 32, 7, "k"); H(39, 41, 5, "k"); H(23, 28, 8, "k"); P(24, 9, "k");
  P(43, 7, "J"); P(43, 8, "J"); P(42, 7, "k");
  const legs = k ? [[33, 10, 32, 12], [31, 11, 30, 14]] : [[31, 11, 30, 14], [33, 10, 32, 12]];
  for (const [kx, ky, fx, fy] of legs) { line(g, 31, 7, kx, ky, "u"); line(g, kx, ky, fx, fy, "u"); P(fx + 1, fy, "k"); }
  if (up) {
    for (let y = 3; y <= 6; y++) H(30, 32, y, "v");
    P(30, 4, "u"); line(g, 33, 4, 38, 5, "v"); P(39, 5, "s");
    H(30, 33, 1, "s"); H(30, 33, 2, "s"); P(32, 1, "k"); H(30, 33, 0, "b"); P(29, 1, "b");
  } else {
    line(g, 30, 6, 33, 3, "v"); line(g, 31, 6, 34, 3, "v"); line(g, 32, 6, 35, 3, "v");
    line(g, 35, 4, 38, 5, "v"); P(39, 5, "s");
    H(35, 38, 2, "s"); H(35, 38, 3, "s"); P(37, 2, "k"); H(35, 38, 1, "b"); P(34, 2, "b");
  }
  const can = (x, y) => { H(x - 1, x + 1, y, "t"); H(x - 1, x, y + 1, "T"); H(x - 1, x, y + 2, "T"); P(x + 1, y + 1, "t"); P(x + 1, y + 2, "t"); };
  if (home) { can(23, 10); can(26, 10); can(24, 9); return out(g); }
  const ys = CANS.map((_, i) => 14 - ((i + k) % 2));
  line(g, 24, 9, CANS[3] + 2, ys[3] + 1, "l");
  for (let i = 0; i < 3; i++) line(g, CANS[i] + 2, ys[i] + 1, CANS[i + 1] - 2, ys[i + 1] + 1, "l");
  CANS.forEach((x, i) => can(x, ys[i]));
  return out(g);
}
const FIETS = [0, 1, 2, 3, 4, 5].map(fiets);

// The house (28 × 34): a slice of brick wall under a row of roof tiles, one
// window with a stone sill and two plain green shutters. State: 0 shut, 1
// ajar (a face peeps), 2 yawn, 3 an eye rubbed, 4 wave, 5 leaning on the
// sill, 6 a palm held out, 7 arms hugged, 8 shrug, 9 ajar with nobody, 10 a
// wave from the gap (one leaf pulled to). who: 0 the nightcap, 1 hair on
// end. lit: the lamp behind (the pane and the slits between the slats).
const HS = { shut: 0, peep: 1, yawn: 2, rub: 3, wave: 4, lean: 5, palm: 6, hug: 7, shrug: 8, ajar: 9, gap: 10 };
const HOUSE_STATES = 11;
const huisFrame = (state, who, lit, snow) => ((state * 2 + who) * 2 + lit) * 2 + snow;
function huis(state, who, lit, snow) {
  const g = grid(28, 34), [P, H, V] = pen(g);
  for (let y = 0; y <= 3; y++) for (let x = 0; x < 28; x++) P(x, y, y === 3 || x % 4 === (y < 2 ? 0 : 2) ? "c" : "X");
  for (let y = 4; y < 34; y++) {
    if ((y - 4) % 3 === 2) { H(0, 27, y, "c"); continue; }
    H(0, 27, y, "B");
    for (let x = Math.floor((y - 4) / 3) % 2 ? 3 : 0; x < 28; x += 6) P(x, y, "c");
  }
  H(7, 20, 8, "S"); H(6, 21, 23, "S"); H(7, 20, 24, "c");
  for (let y = 9; y <= 22; y++) H(8, 19, y, lit ? "W" : "K");
  const leaf = (x0) => { for (let y = 9; y <= 22; y++) { H(x0, x0 + 5, y, (y - 9) % 2 ? (lit && x0 >= 8 && x0 <= 14 ? "W" : "H") : "G"); P(x0, y, "H"); P(x0 + 5, y, "H"); } };
  if (state === HS.shut) { leaf(8); leaf(14); }
  else {
    const ajar = state === HS.peep || state === HS.ajar || state === HS.gap;
    if (state !== HS.ajar) person(g, state, who, ajar ? 14 : 11);
    leaf(20);
    if (ajar) leaf(8); else leaf(2);
    if (state === HS.palm) { H(17, 20, 20, "N"); V(21, 19, 20, "s"); P(22, 19, "s"); }
  }
  if (snow) { H(0, 27, 0, "n"); for (let x = 0; x < 28; x += 2) P(x, 1, "n"); H(6, 21, 23, "n"); }
  return out(g);
}
// The neighbour in the window: the head hx..hx+5, a nightshirt; drawn inside
// the window only (x 8..19, rows 9..22).
function person(g, state, who, hx) {
  const P = (x, y, ch) => { if (x >= 8 && x <= 19 && y >= 9 && y <= 22) px(g, x, y, ch); }, H = (a, b, y, ch) => { for (let x = a; x <= b; x++) P(x, y, ch); };
  for (let y = 17; y <= 22; y++) H(hx - 2, hx + 7, y, "N");
  P(hx + 2, 17, "P"); P(hx + 3, 17, "P");
  H(hx + 1, hx + 4, 16, "s");
  for (let y = 12; y <= 15; y++) H(hx, hx + 5, y, "s");
  P(hx + 1, 13, "k"); P(hx + 4, 13, "k");
  if (who === 0) { H(hx, hx + 5, 11, "P"); H(hx + 1, hx + 5, 10, "P"); H(hx + 3, hx + 6, 9, "P"); for (let y = 10; y <= 13; y++) P(hx + 7, y, "P"); }
  else { H(hx, hx + 5, 11, "O"); for (const [x, y] of [[-1, 10], [0, 10], [1, 9], [2, 10], [4, 10], [4, 9], [5, 10], [6, 11], [-1, 12], [6, 12], [3, 10]]) P(hx + x, y, "O"); }
  if (state === HS.yawn) { P(hx + 2, 15, "d"); P(hx + 3, 15, "d"); P(hx + 2, 14, "d"); P(hx + 3, 14, "d"); }
  if (state === HS.rub) { P(hx + 4, 13, "s"); P(hx + 5, 14, "s"); P(hx + 4, 14, "s"); for (let y = 15; y <= 17; y++) P(hx + 6, y, "N"); }
  if (state === HS.wave || state === HS.gap) { for (let y = 12; y <= 16; y++) P(hx + 7, y, "N"); P(hx + 7, 10, "s"); P(hx + 7, 11, "s"); P(hx + 8, 10, "s"); }
  if (state === HS.lean) { H(hx - 2, hx + 7, 21, "P"); P(hx - 1, 22, "s"); P(hx + 6, 22, "s"); }
  if (state === HS.palm) { for (let x = hx + 6; x <= 19; x++) P(x, 20, "N"); }
  if (state === HS.hug) { H(hx - 1, hx + 6, 19, "P"); P(hx - 1, 18, "s"); P(hx + 6, 18, "s"); }
  if (state === HS.shrug) { P(hx - 2, 15, "s"); P(hx + 7, 15, "s"); P(hx - 2, 16, "N"); P(hx + 7, 16, "N"); }
}
const HUIS = [];
for (let s = 0; s < HOUSE_STATES; s++) for (const who of [0, 1]) for (const lit of [0, 1]) for (const snow of [0, 1]) HUIS[huisFrame(s, who, lit, snow)] = huis(s, who, lit, snow);

// The marks: the din (three short rays, a zigzag, two arcs, a burst), a
// knock (two ticks), a sleeper's breath (a curl, small and big). Strokes,
// outlined; a sheet for light and one for dark cards.
const DIN = [
  ["m..m..m", ".m.m.m.", ".......", ".......", ".......", ".......", "......."],
  [".......", ".......", "m...m..", ".m.m.m.", "..m...m", ".......", "......."],
  ["m..m...", ".m..m..", ".m..m..", ".m..m..", "m..m...", ".......", "......."],
  ["m..m..m", ".m.m.m.", ".......", "mm...mm", ".......", ".m.m.m.", "m..m..m"],
];
const TIK = [["m...m", ".m.m.", ".....", ".m.m.", "m...m"], [".m.m.", ".....", "m...m", ".....", ".m.m."]];
const KRUL = [[".....", "..qq.", ".q..q", "..q..", ".q..."], [".qqq.", "q...q", "q.qq.", "q....", ".qq.."]];
const light = (frames) => frames.map((f) => f.map((r) => r.replace(/m/g, "M").replace(/q/g, "Q")));

const art = (frames, o) => ({ frames, pal: LK_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  pan: art(KID_ART.pan), lids: art(KID_ART.lids), horn: art(KID_ART.horn),
  panSnow: over(snowTop(KID_ART.pan, { rel: true, maxRow: 2 })), lidsSnow: over(snowTop(KID_ART.lids, { rel: true, maxRow: 2 })), hornSnow: over(snowTop(KID_ART.horn, { rel: true, maxRow: 2 })),
  panShades: over(shadesOn(KID_ART.pan, () => [eyeRow("pan"), 8, 10])), lidsShades: over(shadesOn(KID_ART.lids, () => [eyeRow("lids"), 8, 10])), hornShades: over(shadesOn(KID_ART.horn, () => [eyeRow("horn"), 8, 10])),
  fietser: art(FIETS),
  huis: art(HUIS),
  din: art(DIN), dinLight: art(light(DIN)), tik: art(TIK), tikLight: art(light(TIK)), krul: art(KRUL), krulLight: art(light(KRUL)),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scenes of each cell (the small hours, dawn, morning, afternoon, dusk,
// the evening); the sequences of a cell take turns through its list.
const SCENES = [["wake", "ride"], ["wake", "ride", "knock"], ["knock", "ride", "wake"], ["quiet"], ["quiet"], ["quiet"]];
const noisy = (c) => c <= 2;
function sceneOf(ctx) {
  const c = cell(ctx), f = ctx.family;
  if (f === "storm") return [noisy(c) ? "dash" : "quiet"];
  if (f === "exceptional") return [noisy(c) ? "careful" : "quiet"];
  return SCENES[c].slice();
}
// How the neighbour answers once the window is open: [state, ms] in turn.
function answerOf(ctx) {
  const f = ctx.family, band = ctx.band, out = [[HS.peep, 600]];
  if (windOf(ctx) === 2) out.push([HS.yawn, 260], [HS.peep, 260]); // the leaf wobbles in the wind
  const sunny = (f === "clear" || f === "partly") && (ctx.phase === "dawn" || ctx.phase === "morning");
  out.push([HS.yawn, 900], [HS.rub, 700 + (sunny ? 400 : 0)]);
  const look = skyLook(ctx, { warm: true, grey: true });
  if (look === "palm") out.push(...(f === "snow" ? [[HS.palm, 800], [HS.hug, 900], [HS.wave, 1000]] : [[HS.palm, 900], [HS.gap, 1200]]));
  else if (look === "warm") out.push([HS.hug, 900], [HS.wave, band === "freezing" ? 700 : 1200]);
  else if (look === "shrug") out.push([HS.shrug, 900], [HS.wave, 1100]);
  else out.push([HS.wave, 1200]);
  return out;
}
// The house as a quiet scene finds it: { state, lit }.
function quietHouse(ctx) {
  const c = cell(ctx), lit = lampsLit(ctx) ? 1 : 0;
  if (ctx.family === "storm") return { state: HS.shut, lit: c === 3 ? 0 : 1 };
  if (c === 5 || c < 3) return { state: HS.shut, lit: 1 };
  if (c === 3 && ctx.band === "hot") return { state: HS.ajar, lit };
  return { state: HS.lean, lit };
}
// One sequence: step (the sequence in this cell), o.narrow (a phone).
function planOf(ctx, step = 0, o = {}) {
  const list = sceneOf(ctx), n = Math.max(0, Math.floor(+step || 0)), scene = list[n % list.length];
  const f = ctx.family, band = ctx.band, c = cell(ctx), narrow = !!(o && o.narrow), wind = windOf(ctx);
  const noise = scene === "wake" || scene === "knock";
  const kids = scene === "careful" ? ["pan", "lids"] : !narrow && (scene === "knock" || (scene === "wake" && c === 1)) ? ["pan", "lids", "horn"] : ["pan", "lids"];
  const quiet = scene === "quiet";
  return {
    scene, kids, narrow,
    knocker: scene === "knock" ? (narrow ? "pan" : "horn") : null,
    bursts: scene === "wake" ? (band === "warm" || f === "fog" ? 2 : 3) : scene === "knock" ? 2 : scene === "ride" ? 2 : 1,
    fogLit: f === "fog", // the lamp is on before they come
    ajar: noise && band === "warm", // the window found ajar
    lean: noise && band === "warm", // the neighbour stays at the sill until they have gone
    shutNow: band === "freezing", // a wave, and shut at once
    answer: noise ? answerOf(ctx) : [],
    quiet: quiet ? { kind: c === 4 ? "dusk" : c === 5 || c < 3 ? "evening" : "afternoon", ...quietHouse(ctx), wild: WILD(f) } : null,
    bike: scene === "ride" || (quiet && n % 2 === 1 && !WILD(f)),
    bikeFrom: quiet ? 4 : f === "rain" || f === "snow" ? 2 : 0,
    bikeMs: quiet ? 13000 : f === "rain" ? 7600 : f === "snow" ? 11000 : 9500,
    bikeMarks: scene === "ride",
    canMs: wind === 2 ? 140 : 220,
    lamp: lampsLit(ctx),
    drift: wind === 2 ? 12 : 0,
    max: narrow ? 4 : 6,
    splash: f === "rain" && ctx.wet > 0,
    snowPuff: f === "snow",
    snow: f === "snow",
    slip: !!LOOKS.of(ctx).slip,
    slow: quiet && band === "hot" ? 0.8 : scene === "careful" ? 0.75 : 1,
  };
}

// ---- the houses
const ROOM = 64; // px a child needs above a card: 36 px, and the marks above it
const standing = (d) => propLive(d) && firstBox(d) ? d : null;
function houseDecor(run, S, card, who) {
  const sp = S.huis;
  return run.decorate({
    id: "luilak-huis", zone: "centre-top", at: 0.5, w: sp.w, h: sp.h, inset: 6, sink: 2, pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut,
    data: { state: HS.shut, who, lit: 0, snow: 0 },
    draw: (box) => {
      const D = box.data;
      box.el.innerHTML = frameHtml(sp, huisFrame(D.state, D.who, D.lit, D.snow), 0, 0) + (D.lit ? steadyGlowHtml(34, sp.w / 2, 32, { opacity: 0.45 }) : "");
    },
  });
}
// Made once per window: house A on a card with room, house B on another card
// not right above or below it (none on a phone).
function houses(run, st, S, narrow) {
  if (st.houses) return st.houses.filter(standing);
  const cards = DECOR.forDecor(run.owner), o = { room: 70, tall: 68, own: ownCard(run) };
  const a = pickCard(cards, 130, o);
  st.houses = [];
  if (!a) return [];
  st.houses.push(houseDecor(run, S, a, 0));
  if (!narrow) {
    const apart = (c) => c.el !== a.el && (c.r < a.l || c.l > a.r || Math.abs(c.top - a.top) > 260);
    const b = pickCard(cards.filter(apart), 130, o) || pickCard(cards.filter((c) => c.el !== a.el), 130, o);
    if (b) st.houses.push(houseDecor(run, S, b, 1));
  }
  return st.houses;
}
const shake = (run, d) => { const b = firstBox(d); if (b) bob(run, b.el, [0, -1, 1, -1, 1, 0], 300, "X"); };
// The window's poses change in place; only the lamp coming on takes propSet's dip.
const setHouse = (run, d, v, dip = v.lit === 1 && !!d && !d.data.lit) => propSet(run, d, v, dip);

// ---- the marks
// A mark of the din off actor a at (x, y) in its unmirrored box; at most
// P.max alive at once.
function mark(X, parent, sp, x, y, frame, o = {}) {
  const { run, st, P } = X;
  if (st.alive >= P.max || !parent || !parent.isConnected) return;
  st.alive++;
  const ms = o.ms || 700;
  run.later(ms + 40, () => { st.alive--; });
  rise(run, parent, sp, x, y, { up: o.up || 18, ms, frame, cls: o.cls || "lk-din", dx: P.drift * X.side + (Math.random() - 0.5) * 6 });
}
const DIN_AT = { pan: [[27, 20], [0, 3]], lids: [[29, 10], [3, 0]], horn: [[31, 6], [2, 1]] }; // where a strike sounds, the marks it makes
const atA = (a, x) => (a.d > 0 ? x : a.w - x);
function strikeMarks(X, a, kind, n, every = 360) {
  const [[x, y], fs] = DIN_AT[kind];
  for (let i = 0; i < n; i++) X.run.later(180 + every * i + Math.random() * 60, () => mark(X, a.el, X.dinSp, atA(a, x), y, fs[i % 2]));
}
// The sleeper's breath: a curl from the shutters every 1.6 s while a house is shut.
function curls(X) {
  const { run, st, S, ctx } = X, sp = ctx.dark ? S.krulLight : S.krul;
  const tick = () => {
    if (run.dead || X.over) return;
    for (const d of st.houses || []) {
      const b = standing(d) && firstBox(d);
      if (b && d.data.state === HS.shut && !d.hush) rise(run, b.el, sp, b.w / 2 + 6, 26, { up: 14, ms: 1600, frame: d.big ? 1 : 0, dx: 6, cls: "lk-krul" });
    }
    run.later(1600, tick);
  };
  tick();
}

// ---- the children on the cards
const kidSpeed = (X) => (X.look.hurry ? LOOKS.HURRY : 1) * X.P.slow;
function kidActor(C, X, kind) {
  const { run, S, look } = X, K = KIDS[kind];
  return C.actor(S[kind], K.name, { dress: (el) => LOOKS.dress(run, el, look, { umbrella: K.umbrella, strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] }, glow: 64, mouth: K.mouth }) });
}
// px from the house's middle: the nearest a child stops, and where the knocker reaches the shutter from (the window stays clear)
const BESIDE = 30, KNOCK = 24;
// One visit: the children walk a route (to the house's card when there is
// one, else over the cards, else along the bottom edge), stop once and play
// o.action(C, M, s), then walk on and off.
function visit(X, o) {
  const { run, side, P, look } = X, h = standing(o.h), hb = h && firstBox(h), k = kidSpeed(X);
  const r = hb ? routeToCard(run, hb.card.el, side, { room: ROOM }) : null;
  const legs = o.legs !== undefined ? o.legs : r ? r.legs : routeVia(run, { side, room: ROOM, max: 3 });
  const stand = o.carry ? FR.carry : FR.stand;
  return castPass(run, { side, legs, speed: 60 * k, cycle: 460 / k, stand, halt: (C) => C.actors.forEach((a) => C.pose(a, FR.jump)) }, async (C, L) => {
    const M = o.kids.map((kind) => ({ kind, a: kidActor(C, X, kind) }));
    if (o.carry) M.forEach((m) => { m.a.carry = FR.carry; });
    let s, cx = null;
    if (r && L) {
      // the house's middle read again when the stop's beat starts (the core may slide it once late content renders)
      cx = () => { const b = firstBox(h) || hb; return b.x + b.w / 2; };
      s = lineAt(L, r.k, cx(), BESIDE, M.length, 24);
      // no room before the house: the line goes past it and its first child stands furthest, so the knocker goes last
      if (o.knock && Math.abs(s.spots[0].x - cx()) > Math.abs(s.spots[M.length - 1].x - cx())) M.reverse();
    }
    else if (L) { const j = L.reduce((b, g, i) => (Math.abs(g.x1 - g.x0) > Math.abs(L[b].x1 - L[b].x0) ? i : b), 0); s = { leg: j, x: (L[j].x0 + L[j].x1) / 2 }; }
    else s = { leg: 0, x: innerWidth / 2 };
    // the last card is walked to its far end (the route cuts a leg short: on a phone the exit would leap the house); after the stops are placed, so they stay put
    const g = L && L[L.length - 1];
    if (g && g.c) stretchLeg(g, g.x0, legDir(g) > 0 ? g.c.r : g.c.l);
    // once the stop's beat is over the window shuts while they walk off (X.shut, set by play), not after
    s.action = () => { if (cx) s.cx = cx(); return safe(() => o.action(C, M, s, L)).then((r) => { if (X.shut) X.shut(); return r; }); };
    // the last child slips, and slides only a little: nobody comes up behind it and it does not lurch into the one ahead
    const slip = P.slip && { frame: FR.slip, min: 60, by: 10, who: (m) => m === M[M.length - 1], fx: (m) => strikeMarks(X, m.a, m.kind, 3, 140) };
    return groupPass(C, L, M, { side, formation: "line", beat: "all", gap: 20, stops: [s], stand, slip, edge: 20, wait: 20000 }); // longer than any action (knock runs past 12 s)
  });
}
const faceTo = (C, M, cx, f = FR.stand) => M.forEach((m) => C.pose(m.a, f, cx == null ? m.a.d : Math.sign(cx - m.a.x) || m.a.d));
// One burst: every child strikes n times (180 ms a frame), a mark off each.
async function burst(X, C, M, n = 3) {
  M.forEach((m) => strikeMarks(X, m.a, m.kind, n));
  return $(C.hold(M.map((m) => [m.a, FR.strike]), n * 360, 180));
}
// The neighbour's answer, step by step.
async function answer(X, C, h, steps) {
  for (const [state, ms] of steps) { setHouse(X.run, h, { state }); await $(C.wait(ms)); }
}
const cheer = async (C, M) => { await $(C.hold(M.map((m) => [m.a, FR.cheer]), 700)); await $(C.hold(M.map((m) => [m.a, [FR.wave, FR.stand]]), 1000, 250)); };
// After a visit: the window shut again and the lamp out over 2 s; the curl back.
async function closeUp(X, h, yawn = true) {
  const { run } = X;
  if (!standing(h)) return;
  const s = h.data.state;
  if (s !== HS.shut && s !== HS.ajar) {
    if (yawn && s !== HS.gap) { setHouse(run, h, { state: HS.yawn }); await run.sleep(800); }
    setHouse(run, h, { state: HS.shut });
    await run.sleep(500);
  }
  h.hush = false; h.big = false;
  if (h.data.lit) await fadeFrame(run, h, 0, 2000, "lit");
}

// ---- the scenes
const PLAY = {
  // pan and lids (and the horn at dawn) bang under the shuttered window until the lamp comes on and the neighbour opens up
  async wake(X) {
    const { run, P } = X, h = X.house;
    const done = await visit(X, {
      kids: P.kids, h,
      action: async (C, M, s) => {
        faceTo(C, M, s.cx);
        await $(C.wait(500));
        let lit = standing(h) ? h.data.lit : 1;
        for (let k = 0; k < X.bursts; k++) {
          if (standing(h)) h.hush = true;
          await burst(X, C, M);
          if (k && standing(h)) shake(run, h);
          if (!lit && k >= X.bursts - 2) { setHouse(run, h, { lit: 1 }); lit = 1; }
          await $(C.hold(M.map((m) => [m.a, FR.stand]), 500));
        }
        if (standing(h)) await answer(X, C, h, P.shutNow ? P.answer.slice(0, -1).concat([[HS.wave, 700], [HS.shut, 300]]) : P.answer);
        if (P.lean && standing(h)) setHouse(run, h, { state: HS.lean });
        await cheer(C, M);
      },
    });
    return done;
  },
  // a sound sleeper: two bursts only make the curl bigger; a knock on the shutter, then everyone at once
  async knock(X) {
    const { run, P } = X, h = X.house;
    return visit(X, {
      // the knocker goes first in line, so it reaches the shutter without walking through the others
      kids: [P.knocker, ...P.kids.filter((k) => k !== P.knocker)], h, knock: true,
      action: async (C, M, s, L) => {
        faceTo(C, M, s.cx);
        await $(C.wait(400));
        for (let k = 0; k < 2; k++) {
          await burst(X, C, M);
          if (standing(h)) h.big = true;
          await $(C.hold(M.map((m) => [m.a, FR.stand]), 600));
        }
        const kn = M.find((m) => m.kind === P.knocker);
        if (kn && standing(h) && L && s.cx != null) {
          const L0 = L[s.leg], d = Math.sign(s.cx - kn.a.x) || legDir(L0), x = onLeg(L0, s.cx - d * KNOCK);
          if (Math.abs(x - kn.a.x) > 2) await $(C.walk(kn.a, L0, x));
          C.pose(kn.a, FR.stand, d);
          const [fx, fy] = [29, (KIDS[kn.kind].small ? 2 : 0) * 2 + 13];
          for (let i = 0; i < 3; i++) run.later(180 + 360 * i, () => mark(X, kn.a.el, X.tikSp, atA(kn.a, fx), fy, i % 2, { up: 10, ms: 500, cls: "lk-tik" }));
          await $(C.hold([[kn.a, FR.knock, d]], 1080, 180));
          faceTo(C, M, s.cx);
        }
        if (standing(h)) { h.hush = true; shake(run, h); run.later(400, () => shake(run, h)); }
        await burst(X, C, M, 4);
        faceTo(C, M, s.cx);
        if (standing(h)) { setHouse(run, h, { lit: 1 }); await $(C.wait(500)); await answer(X, C, h, P.answer); }
        await cheer(C, M);
      },
    });
  },
  // the cyclist along the bottom with the string of cans; on the cards pan and lids stop and bang in time
  async ride(X) {
    const { run, P, side } = X;
    const legs = routeVia(run, { side, room: ROOM, max: 3 });
    const fly = cyclist(X);
    run.later(P.bikeMs / 2, () => { const d = (X.st.houses || []).find((q) => standing(q) && q.data.state === HS.shut && !q.data.lit); if (d) setHouse(run, d, { lit: 1 }); });
    const walk = () => visit(X, {
      kids: P.kids, legs,
      action: async (C, M) => {
        await $(C.wait(300));
        for (let k = 0; k < P.bursts; k++) { await burst(X, C, M); await $(C.wait(300)); }
        await $(C.hold(M.map((m) => [m.a, FR.cheer]), 800));
      },
    });
    if (!legs) { await fly; return walk(); } // both on the bottom edge: the cyclist first
    return Promise.all([fly, run.sleep(1200).then((ok) => ok && walk())]);
  },
  // later in the day: pan and lids go home past the house, the prop under an arm, and the marks stay away
  async quiet(X) {
    const { run, P, st } = X, h = X.house, Q = P.quiet;
    // every house as the hour finds it; one already pulled to or put out stays so for the window
    for (const d of st.houses || []) if (standing(d)) setHouse(run, d, d.closed || { state: Q.state, lit: Q.lit });
    const fly = P.bike ? cyclist(X) : null;
    const walk = visit(X, {
      kids: ["pan", "lids"], h, carry: true,
      action: async (C, M, s) => {
        faceTo(C, M, s.cx, FR.carry);
        if (Q.wild || !standing(h) || (Q.kind === "dusk" && h.closed)) return $(C.wait(600));
        if (Q.kind === "evening") {
          await $(C.wait(500));
          C.pose(M[0].a, FR.yawn);
          if (M[1]) nod(run, M[1].a);
          await $(C.wait(1200));
          faceTo(C, M, s.cx, FR.carry);
          h.closed = { state: h.data.state, lit: 0 };
          if (h.data.lit) await fadeFrame(run, h, 0, 2000, "lit");
          return $(C.wait(600));
        }
        const open = h.data.state;
        await $(C.hold(M.map((m) => [m.a, [FR.wave, FR.carry]]), 1000, 250));
        setHouse(run, h, { state: open === HS.ajar ? HS.gap : HS.wave });
        await $(C.wait(1200));
        if (Q.kind === "dusk") { setHouse(run, h, { state: HS.peep }); await $(C.wait(500)); setHouse(run, h, { state: HS.shut }); h.closed = { state: HS.shut, lit: h.data.lit }; }
        else setHouse(run, h, { state: open });
        return $(C.wait(500));
      },
    });
    await Promise.all([walk, fly]);
  },
  // a storm: two children hurry by under umbrellas, one clash in passing; a leaf opens a moment and shuts, the gale shakes the house
  async dash(X) {
    const { run } = X, h = X.house;
    await visit(X, {
      kids: ["pan", "lids"], h,
      action: async (C, M) => {
        await burst(X, C, M, 1);
        M.forEach((m) => C.pose(m.a, FR.stand));
        if (!standing(h)) return true;
        setHouse(run, h, { state: HS.ajar });
        await $(C.wait(700));
        setHouse(run, h, { state: HS.shut });
        shake(run, h); run.later(500, () => shake(run, h));
        return true;
      },
    });
  },
  // exceptional weather: pan and lids, slowly, one burst; the lamp comes on, the shutters stay shut
  async careful(X) {
    const { run } = X, h = X.house;
    await visit(X, {
      kids: X.P.kids, h,
      action: async (C, M, s) => {
        faceTo(C, M, s.cx);
        await burst(X, C, M);
        faceTo(C, M, s.cx);
        if (standing(h)) setHouse(run, h, { lit: 1 });
        return $(C.wait(900));
      },
    });
  },
};
// The cyclist: a flyby along the bottom edge; marks off the cans, a splash
// or a puff of snow behind them; the lamp lit from dusk and in fog.
const WX_PUFF = { snow: "#f4f8ff", splash: "#9cc3e6" };
function cyclist(X) {
  const { run, S, P, side } = X, sp = S.fietser;
  const p = flyby(run, {
    sprite: sp, name: "cyclist", dir: side, ms: P.bikeMs, frames: 2, frameFrom: P.bikeFrom, frameMs: P.canMs,
    path: (t) => ({ u: side > 0 ? t : 1 - t, yv: 86 }), glow: P.lamp ? { size: 30, x: sp.w - 8, y: 16 } : undefined,
  });
  const el = actorNamed(run, "cyclist");
  let i = 0;
  const tick = () => {
    if (!el || !el.isConnected || run.dead) return;
    const x = atA({ d: side, w: sp.w }, CANS[i % 4] * 2 + 2), at = actorAt(el);
    if (P.bikeMarks) mark(X, el, X.dinSp, x, 26, [0, 3, 1][i % 3], { up: 14 });
    if (at && P.splash && i % 3 === 2) puff(run, at.left + x, at.top + 34, { n: 2, spread: 4, dy: -3, colour: WX_PUFF.splash, fixed: true });
    if (at && P.snowPuff && i % 2 === 0) puff(run, at.left + x - side * 6, at.top + 32, { n: 2, spread: 5, dy: -2, colour: WX_PUFF.snow, fixed: true });
    i++;
    run.later(350, tick);
  };
  if (P.bikeMarks || P.splash || P.snowPuff) run.later(350, tick);
  return p;
}

// ---- one sequence
// Test switches (browser tests): the step of the sequence.
const FORCE = { step: null };
async function play(run, ctx) {
  const S = sprites(), st = run.lk || (run.lk = { seq: 0, turn: 0, alive: 0, houses: null });
  const c = cell(ctx), n = st.cell === c && st.wild === WILD(ctx.family) ? ++st.n : ((st.cell = c), (st.wild = WILD(ctx.family)), (st.n = 0));
  const narrow = innerWidth < 600, P = planOf(ctx, FORCE.step != null ? FORCE.step : n, { narrow }), side = st.seq++ % 2 ? -1 : 1;
  if (!(await run.settle(1500))) return;
  const list = houses(run, st, S, narrow);
  const X = { run, ctx, S, P, st, side, look: LOOKS.of(ctx), dinSp: ctx.dark ? S.dinLight : S.din, tikSp: ctx.dark ? S.tikLight : S.tik, over: false, house: null, bursts: P.bursts };
  for (const d of list) setDecor(d, "snow", P.snow ? 1 : 0);
  if (P.scene === "wake" || P.scene === "knock" || P.scene === "dash" || P.scene === "careful") {
    const turn = st.turn++, h = list[turn % Math.max(1, list.length)] || null;
    X.house = h;
    if (h) {
      if (h.data.state !== HS.shut && h.data.state !== HS.ajar) setHouse(run, h, { state: HS.shut }, false);
      if (narrow) setDecor(h, "who", turn % 2);
      if (P.ajar) setHouse(run, h, { state: HS.ajar }, false);
      if (P.fogLit) setHouse(run, h, { lit: 1 }, false);
      else if (h.data.lit && P.scene === "wake") X.bursts = Math.max(2, P.bursts - 1); // lit by the passing din already
    }
  } else if (P.scene === "quiet") X.house = list[st.turn++ % Math.max(1, list.length)] || null;
  curls(X);
  // the window shuts and the lamp fades as the children walk off (one that stays at the sill, warm, waits until they have gone),
  // so the next sequence follows without an empty pause
  const shut = () => X.closing || (X.closing = closeUp(X, X.house, !P.shutNow));
  if (P.scene !== "quiet" && P.scene !== "ride" && !P.lean) X.shut = shut;
  try {
    await PLAY[P.scene](X);
    if (P.scene !== "quiet" && P.scene !== "ride") await shut();
  } finally { X.over = true; }
  await run.sleep(300);
}

defineSeason({
  id: "luilak-nl",
  name: "Luilak",
  since: "0.3.1",
  version: 2,
  cultures: ["netherlands"],
  date: DATE.westernEaster(48),
  region: "Noord-Holland",
  // One day; the custom fills the small hours, dawn and morning, and the
  // later phases play the show's own quiet ending (no phases limit: phases
  // cannot tell the small hours from the evening).
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dawn" },
    actor: { name: "the child with the saucepan", select: '[data-sf-actor="pan"]' },
    decor: { name: "the shuttered house", id: "luilak-huis", min: 1 },
  },
  internals: {
    LK_PAL, KIDS, KID_ART, POSE, FR, FIETS, CANS, HUIS, HS, HOUSE_STATES, DIN, TIK, KRUL, ART, SCENES, FORCE,
    sprites, huisFrame, eyeRow, sceneOf, answerOf, quietHouse, planOf,
  },
});
} // end of the show's own code
}

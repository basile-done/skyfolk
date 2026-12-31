// Skyfolk 0.3.6, show file "toussaint-fr": built from src/seasons/toussaint-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "toussaint-fr";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, NAMES, PAL, PIXEL_IMG, STOP, actorAt, blank, blankFirst, breath, cardLeg, castPass, defineSeason, diaryMark, diaryOf, edgeLeg, evening, fadeFrame, fadeIn, fadeOut, fr, frameHtml, grid, inkCost, lazyArt, line, nod, out, pen, puff, px, shown, smallHours, snowTop, steadyGlowHtml, sweat, upperCards, windOf } = K;
{ // the show's own code
// toussaint-fr: La Toussaint, 1 and 2 November (a family brings chrysanthemums to a low wall with an open gate, sets them down, lights a small candle, stands a while; on the 2nd an old woman waters the flowers)
//
// A day of mourning: quiet from the first frame to the last. No grave, stone,
// cross or name is drawn; behind the wall there are only treetops. The wall,
// the glass, the hours, the watering and the weather are the show's own.

// ---- art
const TF_PAL = {
  ...PAL,
  // coats and their arms: grandfather, mother, girl, old woman, young man
  1: "#4b4e58", 2: "#676b77", 3: "#2c3b63", 4: "#45578a", 5: "#86262f", 6: "#a9404a", 7: "#443446", 8: "#604b63", 9: "#3c4a35", 0: "#566849",
  // the same coats in the rain, and light clothes in the heat
  P: "#555d73", R: "#22305a", U: "#6a1d26", V: "#3b2b3e", I: "#2d3a28",
  A: "#8b95a8", C: "#6d83b5", E: "#bd5560", G: "#8d7492", H: "#7e9170",
  Z: "#a9a9b0", T: "#2f2e33", K: "#1d1a1c", Y: "#3a3331", F: "#b08a55", L: "#14100e", B: "#6d5747",
  // flowers, pot, wall, gate, trees, candle
  W: "#c9901c", X: "#d5cfbd", q: "#bd5a2c", t: "#84381a", p: "#e590b0", i: "#b85c80", M: "#b8693f", N: "#8a4a2c",
  J: "#c6bfae", j: "#a69f90", h: "#8a8478", f: "#6a655c", x: "#33363f", c: "#ecd29a", v: "#d3e4ee", g: "#a9bcc8", z: "#4d5942", D: "#5d6b4d", m: "#6b4a30", Q: "#f4f7fb", S: "#93a6bd", O: "#f59a2a",
  // the gravel of the path
  "@": "#cdbf9f", "#": "#93856a", "%": "#eee4c8",
};

// A dark ring round a picture, so the same pixels stand in a figure's arms and on the ground.
const ringed = (rows) => {
  const w = rows[0].length, g = grid(w + 2, rows.length + 2);
  rows.forEach((r, y) => [...r].forEach((ch, x) => {
    if (ch === ".") return;
    [[0, 1], [2, 1], [1, 0], [1, 2]].forEach(([dx, dy]) => { if ((rows[y + dy - 1] || "")[x + dx - 1] === undefined || (rows[y + dy - 1] || "")[x + dx - 1] === ".") px(g, x + dx, y + dy, "o"); });
    px(g, x + 1, y + 1, ch);
  }));
  return out(g);
};
// The blooms of a cushion: small round heads (light, shade), symmetric so a mirrored figure carries the same pot.
const BLOOM = { gold: ["y", "W"], white: ["n", "X"], rust: ["q", "t"], pink: ["p", "i"] };
const BIG = [
  "...aab.baa...",
  "..aaabaaabaa.".slice(0, 13),
  ".baaebaabeaab",
  "aabaaabaaabaa",
  "eaaabaaabaaae",
  ".eebeeeeebee.",
];
const SMALL = ["..aab.baa..", ".aabaaabaa.", "aaeabbbaeaa", "eaaabaaabaa".slice(0, 9) + "ae", ".eebeeebee."];
const POT_BASE = ["..MMMMMMMMM..", "...MMNMMMM...", "...MMNMMMM...", "....MMMMM...."];
const POT_BASE_S = [".MMMMMMMMM.", "..MNMMMMM..", "...MMMMM..."];
// o: small, turn (0 its fullest side away, 1 half, 2 full), wet, snow (0..2), leaf (a brown leaf), side (of the leaf)
function potRows(colour, o = {}) {
  const [a, b] = BLOOM[colour], src = o.small ? SMALL : BIG, w = src[0].length;
  const cut = o.turn === 0 ? 4 : o.turn === 1 ? 2 : 0;
  let top = src.map((r, y) => [...r].map((ch, x) => (x < cut && y < src.length - 1 ? "." : ch === "a" ? a : ch === "b" ? b : ch)).join(""));
  const snow = o.snow | 0;
  if (snow) top = top.map((r, y) => [...r].map((ch, x) => (ch !== "." && ((top[y - 1] || "")[x] || ".") === "." && (snow === 2 || x < w / 2) ? "Q" : ch)).join(""));
  if (o.wet) top = top.map((r, y) => [...r].map((ch, x) => (ch !== "." && (x * 3 + y * 5) % 11 === 2 ? "v" : ch)).join(""));
  const rows = [...top, ...(o.small ? POT_BASE_S : POT_BASE)].map((r) => [...r]);
  if (o.leaf) for (const [x, y] of [[0, 3], [1, 3], [0, 4], [1, 4], [2, 4]]) rows[y][x] = "m";
  return ringed(rows.map((r) => r.join("")));
}
// The candle in its clear glass, no higher than a knee: state "lit", "unlit" or "stub" (burned down); lid in rain.
const GLASS = {
  lit: [".yy.", "vOOv", "vccv", "vvvv"],
  unlit: ["vKgv", "vccv", "vccv", "vvvv"],
  stub: ["vggv", "vggv", "vcKv", "vvvv"],
};
function glassRows(state, lid) {
  return ringed(lid ? ["xxxx", ...GLASS[state].map((r, i) => (i ? r : r.replace(/\./g, "v")))] : GLASS[state]);
}

// ---- the people: 35 x 31, the body's middle in column 17, the feet on row 30; u forward, v up
const W = 35, HT = 31, MID = 17;
const WHO = {
  gf: { coat: "1", arm: "2", rain: "P", hot: "A", hair: "Z", hat: true, big: true },
  mother: { coat: "3", arm: "4", rain: "R", hot: "C", hair: "a", bun: true, big: true, skirt: true },
  girl: { coat: "5", arm: "6", rain: "U", hot: "E", hair: "b", braid: true, big: false, skirt: true },
  granny: { coat: "7", arm: "8", rain: "V", hot: "G", hair: "n", bun: true, big: true, skirt: true },
  man: { coat: "9", arm: "0", rain: "I", hot: "H", hair: "L", big: true },
};
function person(who, v, o) {
  const k = WHO[who], g = grid(W, HT), [P] = pen(g);
  const paste = (rows, x, y) => rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") px(g, x + i, y + j, ch); }));
  const set = (u, h, ch) => P(MID + u, HT - 1 - h, ch);
  const row = (u0, u1, h, ch) => { for (let u = u0; u <= u1; u++) set(u, h, ch); };
  const seg = (a, b, ch) => line(g, MID + a[0], HT - 1 - a[1], MID + b[0], HT - 1 - b[1], ch);
  const rain = v.includes("Rain"), hot = v === "Hot", cold = v.includes("Cold");
  const coat = rain ? k.rain : hot ? k.hot : k.coat, arm = rain ? k.coat : hot ? k.hot : k.arm;
  const low = o.legs === "k" || o.legs === "q", d = low ? (k.big ? 6 : 3) : 0;
  const hip = (k.big ? 8 : 5) - d, sh = (k.big ? 15 : 10) - d, neck = sh + 1;
  const lean = o.lean || 0;
  const hand = (p, ch = cold ? "B" : "s") => { row(p[0], p[0] + 1, p[1], ch); row(p[0], p[0] + 1, p[1] - 1, ch); };
  const limb = (to, ch, from = [lean, sh - 1]) => {
    const el = [Math.round((from[0] + to[0]) / 2) - (to[1] < sh - 3 ? 1 : 0), Math.round((from[1] + to[1]) / 2) - 1];
    for (const dv of [0, -1]) { seg([from[0], from[1] + dv], [el[0], el[1] + dv], ch); seg([el[0], el[1] + dv], [to[0], to[1] + dv], ch); }
    if (hot) { seg(el, to, "s"); seg([el[0], el[1] - 1], [to[0], to[1] - 1], "s"); }
  };
  const bh = o.b || [-4, hip + 1], fh = o.h || [3, hip + 1];
  limb(bh, coat); hand(bh);
  if (o.flat) for (const dv of [0, -1]) row(bh[0] - 1, bh[0] + 1, bh[1] + dv, cold ? "B" : "s");
  // legs and shoes
  const leg = (u, up = 0, ch = "T") => { for (let y = 1 + up; y <= hip; y++) row(u, u + 1, y, k.skirt ? "B" : ch); row(u, u + 2, up, "K"); };
  if (o.legs === "k") { // one knee down, the other foot forward
    row(-4, 0, 1, "T"); row(-6, -5, 1, "K"); row(-6, -6, 0, "K"); row(-1, 1, 0, "T"); row(0, 1, 2, "T");
    row(1, 4, hip, "T"); for (let y = 1; y <= hip; y++) row(3, 4, y, "T"); row(3, 5, 0, "K");
  } else if (o.legs === "q") { row(-2, 3, hip, "T"); row(2, 3, 1, "T"); row(1, 2, 2, "T"); row(-2, -1, 1, "T"); row(-3, -1, 0, "K"); row(2, 4, 0, "K"); }
  else {
    const step = { w0: [3, -4], w1: [1, -1], w2: [-4, 3], w3: [-1, 1] }[o.legs] || [1, -3];
    leg(step[1], o.legs === "w1" ? 1 : 0); leg(step[0], o.legs === "w3" ? 1 : 0);
  }
  // the coat, or light clothes
  const hem = hot ? (k.skirt ? hip - 2 : hip) : hip - (k.big ? 3 : 2);
  for (let y = Math.max(hem, low ? 1 : 0); y <= sh; y++) {
    const t = (sh - y) / Math.max(1, sh - hem), half = (k.big ? 3 : 2) + (t > 0.55 && (k.skirt || !hot) ? 1 : 0), s = Math.round(lean * Math.max(0, y - hip) / (sh - hip));
    row(-half + s, half + s - (y === sh ? 1 : 0), y, coat);
    if (o.back && y < sh - 1) set(s, y, "K");
  }
  if (!hot && !o.back) { set(lean + 2, sh - 2, arm); set(lean + 2, sh - 4, arm); }
  // the head
  const big = k.big, hu = lean + (o.head ? o.head[0] : 0), hv = neck + 1 + (o.head ? o.head[1] : 0);
  const R = big ? [[-2, 1], [-3, 2], [-3, 3], [-3, 3], [-3, 3], [-3, 3], [-2, 2]] : [[-2, 1], [-3, 2], [-3, 3], [-3, 3], [-3, 2], [-2, 2]];
  const top = R.length - 1;
  R.forEach(([a, b], y) => row(hu + a, hu + b, hv + y, "s"));
  set(lean, neck, "s"); set(lean + 1, neck, "s");
  // hair
  row(hu - 2, hu + 2, hv + top, k.hair); row(hu - 3, hu + 1, hv + top - 1, k.hair);
  for (let y = 1; y < top - 1; y++) row(hu - 3, hu - 2, hv + y, k.hair);
  if (k.bun) { row(hu - 5, hu - 4, hv + 3, k.hair); row(hu - 5, hu - 4, hv + 2, k.hair); }
  if (k.braid) { for (let y = -3; y < 2; y++) set(hu - 3 - (y % 2 ? 1 : 0), hv + y, k.hair); set(hu - 3, hv - 4, "r"); }
  const eyeV = hv + (big ? 3 : 2) + (o.up ? 1 : 0);
  if (o.back) { // turned half away: the back of the head, a cheek, one eye and the mouth
    for (let y = 1; y <= top; y++) row(hu - 3, hu + 1, hv + y, k.hair);
    set(hu + 3, eyeV, "K"); set(hu + 3, hv + 1, "a");
  } else {
    set(hu, eyeV, "K"); set(hu + 2, eyeV, "K"); set(hu + 1, hv + 1, "a");
    if (who === "gf") { row(hu, hu + 3, hv + 2, "Z"); set(hu, eyeV + 1, "Z"); set(hu + 2, eyeV + 1, "Z"); }
  }
  if (rain) { // the hood
    row(hu - 3, hu + 1, hv + top + 1, coat); row(hu - 4, hu + 3, hv + top, coat); row(hu - 4, hu - 1, hv + top - 1, coat);
    for (let y = 0; y < top - 1; y++) row(hu - 4, hu - (o.back ? -1 : 2), hv + y, coat);
    row(hu - 2, hu - 1, neck, coat);
  }
  if (cold) { row(lean - 2, lean + 2, neck, "F"); row(lean - 2, lean + 2, sh, "F"); for (let y = sh - 4; y < sh; y++) row(lean + (o.back ? -2 : 1), lean + (o.back ? -1 : 2), y, "F"); }
  // the hat: on the head, or in the hand
  const hatAt = (u, h) => { row(u - 4, u + 4, h, "Y"); row(u - 2, u + 2, h + 1, "F"); row(u - 2, u + 2, h + 2, "Y"); row(u - 2, u + 2, h + 3, "Y"); };
  if (k.hat && !rain && (o.hat || "on") === "on") hatAt(hu, hv + top);
  // things, then the near arm over them
  if (o.pot) {
    const [u, h, rows] = o.pot, w = rows[0].length;
    paste(rows, MID + u - (w >> 1), HT - h - rows.length);
  }
  if (o.glass) { const rows = glassRows(o.glass[2] || "unlit", o.glass[3]); paste(rows, MID + o.glass[0] - (rows[0].length >> 1), HT - o.glass[1] - rows.length); }
  limb(fh, arm);
  if (o.can) { // a small can: body, handle under the hand, spout
    const [u, h] = [fh[0] + 2, fh[1] - 1];
    for (let y = -3; y <= 0; y++) row(u - 1, u + 2, h + y - 1, "e");
    row(u - 1, u + 2, h - 1, "J"); seg([u + 2, h - 3], [u + 5, h + (o.can === 2 ? -2 : 0)], "e"); set(u + 5, h + (o.can === 2 ? -2 : 0), "J"); set(u - 1, h, "e"); set(u, h + 1, "e"); set(u + 1, h + 1, "e"); set(u + 2, h, "e");
    if (o.can === 2) { set(u + 5, h - 4, "v"); set(u + 6, h - 5, "u"); set(u + 5, h - 6, "v"); if (o.more) { set(u + 4, h - 5, "u"); set(u + 7, h - 7, "v"); set(u + 3, h - 7, "u"); } }
  }
  hand(fh);
  if (o.finger) { const ch = cold ? "B" : "s"; row(fh[0] + 2, fh[0] + 3, fh[1] - 1, ch); set(fh[0] + 3, fh[1] - 2, ch); }
  if (o.far) hand(o.far);
  if (o.held) hand(o.held); // somebody's hand on the far shoulder
  if (o.pot && o.grip) hand(o.grip);
  if (o.match) { // a short thin stick held by its end; a red head until it burns
    const [u, h] = o.match;
    seg([fh[0] + 2, fh[1] - 1], [u, h - 1], "o"); seg([fh[0] + 2, fh[1]], o.match, "c");
    if (o.flame) { row(u, u + 1, h + 1, "O"); row(u, u + 1, h + 2, "y"); set(u, h + 3, "y"); } else set(u, h, "r");
  }
  if (o.stub) paste(["oooo", "occo", "occo", "oooo"], MID + o.stub[0] - 1, HT - 4 - o.stub[1]);
  if (o.leaf) paste([".mm", "mmm", "mm."], MID + o.leaf[0], HT - 3 - o.leaf[1]);
  if (k.hat && !rain && Array.isArray(o.hat)) { hatAt(o.hat[0], o.hat[1]); hand([o.hat[0] + (o.hat[0] < 0 ? 3 : -4), o.hat[1]]); }
  return out(g);
}

// The poses of each, by name; pot: the colour and size the figure carries.
const PU = 10; // a pot stands this far (art px) before the kneeling figure's middle
function poses(who, v) {
  const k = WHO[who], wet = v.includes("Rain"), snow = v.includes("Snow") ? 2 : 0;
  const colour = { gf: "gold", mother: "white", girl: "pink", granny: "rust", man: "gold" }[who];
  const pot = (o = {}) => potRows(colour, { small: who === "girl", wet, snow, ...o });
  const hip = k.big ? 8 : 5, sh = k.big ? 15 : 10;
  const held = k.big ? [7, 8] : [5, 2]; // where a pot is carried: u, v of its foot
  const arms = (u, h) => ({ h: [u - (k.big ? 2 : 1), h + 2], b: [u + (k.big ? 3 : 2), h + 1], grip: null, far: [u + (k.big ? 4 : 3), h + 2] });
  const carry = (legs) => ({ legs, pot: [...held, pot()], ...arms(...held) });
  const walk = (i) => ({ legs: `w${i}`, h: [[5, 3, -2, 0][i], hip + 1], b: [[-5, -4, 2, -2][i], hip + 1] });
  const P = { w0: walk(0), w1: walk(1), w2: walk(2), w3: walk(3), c0: carry("w0"), c1: carry("w2"), stand: {}, hold: carry(),
    nod: { ...carry(), lean: 1, head: [1, -2] }, back: { back: true }, up: { legs: "q", head: [-1, 1], up: true, h: [4, 4], b: [2, 3] } };
  // setting a pot down; the grandfather's other hand lies on the wall behind, the others keep both hands on the pot
  const gf = who === "gf", wall = [-7, 6];
  const other = (u, h) => (gf ? { b: wall, flat: true, far: null } : { b: [u, h], far: [u, h] });
  P.set1 = { legs: "q", lean: 1, pot: [8, 5, pot()], h: [gf ? 7 : 5, 7], ...other(12, 7) };
  P.set2 = { legs: k.big ? "k" : "q", lean: 2, pot: [PU, 2, pot()], h: [PU - 5, 5], ...other(PU + 4, 5) };
  P.set3 = { legs: k.big ? "k" : "q", lean: 2, pot: [PU, 0, pot()], h: [PU - 5, 4], ...other(PU + 4, 4) };
  P.kneel = { legs: k.big ? "k" : "q", h: [4, k.big ? 4 : 3], b: gf ? wall : [1, 3], flat: gf };
  P.kneelNod = { ...P.kneel, lean: 1, head: [3, -3] };
  if (who === "gf") {
    P.kneelOffer = { legs: "k", h: [8, 8], b: [2, 4] };
    P.riseOffer = { legs: "q", lean: 1, h: [8, 9] };
    P.standOffer = { h: [8, 10] };
    P.hat1 = { h: [4, 23] };
    P.hat2 = { hat: [3, 26], h: [6, 26] };
    P.hat3 = { hat: [7, 17], h: [7, 17] };
    P.hatHeld = { hat: [7, 13], h: [3, 13] };
    P.join = { back: true, hat: [-9, 6], b: [-6, 6], h: [8, 8] };
  }
  if (who === "girl") {
    for (let t = 0; t < 3; t++) P[`turn${t}`] = { legs: "q", pot: [PU, 0, pot({ turn: t })], h: [PU - 5 + t, 4], b: [PU + 3 - t, 3], far: [PU + 4 - t, 4] };
    for (let s = 0; s < 3; s++) P[`brush${s}`] = { legs: "q", pot: [PU, 0, potRows(colour, { small: true, snow: snow ? 2 - s : 0 })], h: [PU - 6 + s * 3, 12], finger: true, b: [1, 3] };
    P.give = { h: [8, 8] };
    P.pull = { lean: -1, h: [8, 9], b: [-5, 7] };
    P.hand = { h: [8, 10] };
    P.held = { held: [2, 9] };
    P.join = { back: true, h: [-8, 8], b: [3, hip + 1] };
    P.lean = { back: true, lean: -2, head: [-2, -1], h: [-8, 8], b: [2, hip + 1] };
    // the glass is in her picture too, so that it stands before her far arm, between her two hands
    const cup = (state) => ({ legs: "q", lean: 1, glass: [9, 0, state, wet], h: [4, 2], b: [12, 2], far: [12, 2] });
    P.cup0 = cup("unlit");
    P.cup = cup("lit");
    P.look = { legs: "q", lean: 1, head: [1, -1], h: [4, 4], b: [2, 3] };
  }
  if (who === "mother") {
    P.hip = carry();
    P.shoulder = { pot: [6, 2, pot()], b: [3, 5], h: [14, 10], far: [9, 4] };
  }
  if (who === "man") {
    const lid = wet;
    P.g0 = { ...walk(0), h: [6, 9], glass: [8, 8, "unlit", lid] };
    P.g1 = { ...walk(2), h: [6, 9], glass: [8, 8, "unlit", lid] };
    P.gStand = { h: [6, 9], glass: [8, 8, "unlit", lid] };
    for (const s of ["unlit", "lit"]) {
      const two = (legs) => ({ legs, pot: null, glass: [8, 8, s, lid], h: [5, 9], b: [9, 8], far: [9, 10] });
      P[`two${s}0`] = two("w0"); P[`two${s}1`] = two("w2");
    }
    P.gLow = { legs: "q", lean: 1, h: [7, 4], glass: [9, 0, "unlit", lid], b: [1, 3] };
    P.swap1 = { legs: "q", lean: 1, h: [6, 5], glass: [9, 4, "unlit", lid], b: [8, 2], stub: [9, 1] };
    P.swap2 = { legs: "q", h: [6, 5], glass: [9, 4, "unlit", lid], b: [-1, 4], stub: [0, 4] };
    P.match0 = { legs: "q", h: [-1, 5], b: [1, 3] };
    P.match1 = { legs: "q", h: [2, 4], match: [7, 5], b: [1, 3] };
    P.match2 = { legs: "q", h: [2, 5], match: [7, 6], flame: true, b: [1, 3] };
    P.match3 = { legs: "q", lean: 1, h: [3, 8], match: [8, 6], flame: true, b: [1, 3] };
    P.look = { legs: "q", lean: 1, head: [1, -1], h: [4, 4], b: [1, 3] };
    P.arm = { h: [13, 10] };
  }
  if (who === "granny") {
    const canAt = [4, 9];
    P.n0 = { ...walk(0), h: canAt, can: 1 }; P.n1 = { ...walk(2), h: canAt, can: 1 };
    P.can = { h: canAt, can: 1 };
    P.pour = { lean: 1, h: [8, 13], can: 2 };
    P.pourMore = { lean: 1, h: [8, 13], can: 2, more: true };
    P.canSide = { h: [-7, 8], b: [-7, 8] };
    const side = { b: [-6, 9] }, atBack = (o) => ({ ...side, ...o, canBack: true });
    P.pick0 = atBack({ lean: 2, h: [3, 7] });
    P.pick1 = atBack({ lean: 1, h: [5, 11], leaf: [6, 11] });
    P.pocket = atBack({ h: [1, 8], leaf: [1, 7] });
    P.pocket2 = atBack({ h: [0, 7] });
    P.lay = atBack({ lean: 3, head: [1, -2], h: [9, 9] });
  }
  return P;
}
const VARIANTS = ["", "Rain", "Cold", "RainCold", "Hot", "Snow", "SnowCold"];
const NAMES = Object.fromEntries(Object.keys(WHO).map((who) => [who, Object.keys(poses(who, ""))]));
const FRAMES = Object.fromEntries(Object.keys(WHO).flatMap((who) => VARIANTS.map((v) => {
  const P = poses(who, v);
  return [`${who}${v}`, NAMES[who].map((n) => {
    const rows = person(who, v, P[n]);
    if (!P[n].canBack) return rows;
    const g = rows.map((r) => [...r]); // the can, hanging from the far hand behind her
    [[-9, 6], [-8, 6], [-7, 6], [-6, 6], [-9, 5], [-8, 5], [-7, 5], [-6, 5], [-9, 4], [-8, 4], [-7, 4], [-6, 4], [-9, 3], [-8, 3], [-7, 3], [-6, 3], [-10, 5], [-11, 6], [-12, 7], [-9, 7], [-8, 8], [-7, 8], [-6, 7]].forEach(([u, h]) => px(g, MID + u, HT - 1 - h, h === 6 || u === -12 ? "J" : "e"));
    return out(g);
  })];
})));

// ---- the place
const TILE = (() => {
  const g = grid(16, 16), [P, H] = pen(g);
  H(0, 15, 0, "o"); H(0, 15, 1, "J"); H(0, 15, 2, "J"); H(0, 15, 3, "f");
  for (let y = 4; y < 14; y++) H(0, 15, y, "j");
  H(0, 15, 8, "f");
  for (let y = 4; y < 8; y++) P(5, y, "f"); for (let y = 9; y < 14; y++) P(12, y, "f");
  H(1, 3, 5, "J"); H(7, 9, 10, "h"); H(9, 12, 6, "h"); H(2, 4, 11, "J");
  H(0, 15, 14, "h"); H(0, 15, 15, "j"); P(2, 14, "J"); P(9, 15, "J"); P(13, 14, "f"); P(5, 15, "f");
  return out(g);
})();
// the gravel path before the wall
const PATH = ["%%%%%%@%%%%%%%%%", "@@#@@%@@@@#@@%@#", "#@@%@@@#@%@@#@@@"];
const PATH_SNOW = ["QQQQQQQQQQQQQQQQ", "QQ@QQQQQQQ#QQQQQ", "QQQQQQQ#QQQQQ@QQ"];
const TILE_SNOW = fr(TILE, { 0: "QQQQQQQQQQQQQQQQ", 1: "QQQQQQQQQQQQQQQQ" });
// The gate: two stone piers with caps, taller than a man in his hat, the iron leaf swung open against the right one.
const gateRows = (narrow, snow) => {
  const w = narrow ? 15 : 20, g = grid(w, 31), [P, H, V] = pen(g);
  for (const x of [0, w - 4]) { for (let y = 4; y < 31; y++) H(x, x + 3, y, y % 6 === 0 ? "f" : "j"); H(x, x + 3, 3, "J"); H(x, x + 3, 2, "J"); if (snow) { H(x, x + 3, 2, "Q"); H(x + 1, x + 2, 1, "Q"); } }
  const n = narrow ? 3 : 6, x0 = w - 4 - n;
  H(x0, w - 5, 15, "x"); H(x0, w - 5, 26, "x");
  for (let x = x0; x < w - 4; x += 2) V(x, 13 + ((w - 5 - x) >> 1), 29, "x");
  return ringed(out(g));
};
// The high wall beyond the right pier, to the card's end: who goes in goes behind it.
const tallRows = (snow) => Array.from({ length: 31 }, (_, y) => (y === 0 ? (snow ? "Q" : ".").repeat(16) : y === 1 ? (snow ? "Q" : "o").repeat(16) : y < 4 ? "J".repeat(16) : y === 4 || y % 6 === 0 ? "f".repeat(16) : [...Array(16)].map((_, x) => (x === (y % 12 < 6 ? 5 : 12) ? "f" : "j")).join("")));
// The one bare tree with a few yellow leaves (lean: px its top is bent in the wind).
const treeRows = (lean, snow) => {
  const g = grid(30, 37), at = (x, y) => [x + Math.round((lean * (36 - y)) / 36), y];
  const L = (x0, y0, x1, y1) => line(g, ...at(x0, y0), ...at(x1, y1), "m");
  L(12, 36, 12, 18); L(13, 36, 13, 18); L(14, 36, 13, 26); L(12, 24, 6, 16); L(6, 16, 3, 9); L(6, 16, 8, 8); L(13, 20, 19, 13); L(19, 13, 25, 10); L(19, 13, 20, 5); L(12, 18, 13, 8); L(13, 8, 11, 2); L(13, 12, 16, 3);
  for (const [x, y] of [[3, 8], [8, 7], [25, 9], [20, 4], [11, 1], [22, 13], [16, 2], [5, 13]]) { const [a, b] = at(x, y); px(g, a, b, "y"); px(g, a + 1, b, "y"); px(g, a, b + 1, "W"); if (snow) px(g, a, b - 1, "Q"); }
  return out(g);
};
const CROWNS = (() => {
  const g = grid(36, 12);
  const blob = (cx, cy, r) => { for (let y = 0; y < 12; y++) for (let x = 0; x < 36; x++) if ((x - cx) ** 2 + (y - cy) ** 2 * 1.6 <= r * r) px(g, x, y, (x + 2 * y) % 5 ? "z" : "D"); };
  blob(8, 10, 8); blob(18, 9, 9); blob(29, 11, 6);
  return out(g);
})();
const LEAF = ["yy.", "WyW"];
const GROUND = ["yy................yW...........yy.", "yW..............................yW"];
const BREATH = [".QQ", "QQQ"];

const art = (frames, o) => ({ frames, pal: TF_PAL, ...o });
const bare = (rows) => art([rows], { ring: false });
const POT_KEYS = ["gold", "white", "rust", "pink"].flatMap((c) => ["", "w", "s", "l", "wl", "sl"].map((m) => [c, m]));
const ART = {
  ...Object.fromEntries(Object.entries(FRAMES).map(([n, f]) => [n, art(f)])),
  ...Object.fromEntries(Object.keys(WHO).flatMap((who) => ["Snow", "SnowCold"].map((v) => [`${who}${v}Top`, art(snowTop(FRAMES[`${who}${v}`], { rel: true }), { ring: false })]))),
  ...Object.fromEntries(POT_KEYS.map(([c, m]) => [`pot_${c}${m}`, bare(potRows(c, { small: c === "pink", wet: m.includes("w"), snow: m.includes("s") ? 2 : 0, leaf: m.includes("l") }))])),
  ...Object.fromEntries(["lit", "unlit", "stub"].flatMap((s) => [false, true].map((lid) => [`glass_${s}${lid ? "Lid" : ""}`, bare(glassRows(s, lid))]))),
  wall: bare(TILE), wallSnow: bare(TILE_SNOW), path: bare(PATH), pathSnow: bare(PATH_SNOW),
  tall: bare(tallRows(false)), tallSnow: bare(tallRows(true)),
  gate: bare(gateRows(false, false)), gateSnow: bare(gateRows(false, true)), gateNarrow: bare(gateRows(true, false)), gateNarrowSnow: bare(gateRows(true, true)),
  tree: bare(treeRows(0, false)), treeSnow: bare(treeRows(0, true)), treeWind: bare(treeRows(5, false)), crowns: art([CROWNS]),
  leaf: art([LEAF]), ground: bare(GROUND), breath: art([BREATH], { pal: { ...TF_PAL, o: "#7f93ad" } }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
const COLOURS = ["gold", "pink", "white", "rust"];
function sceneOf(ctx) {
  const second = ctx.dayIndex === 1;
  if (smallHours(ctx) || ctx.phase === "dawn") return "still";
  if (ctx.phase === "morning") return second ? "water" : "bring";
  if (ctx.phase === "afternoon") return second ? "water" : "set";
  return ctx.phase === "dusk" ? "light" : "stand";
}
function plan(ctx, st = {}) {
  const second = ctx.dayIndex === 1, scene = sceneOf(ctx), f = ctx.family, phase = ctx.phase;
  const rain = f === "rain" || f === "storm", snow = f === "snow", cold = ctx.band === "freezing", hot = ctx.band === "hot" && !rain && !snow;
  const evening = scene === "light" || scene === "stand";
  const pots = second || evening ? COLOURS.slice() : scene === "set" ? COLOURS.filter((c) => st[c]) : [];
  let candle = "none";
  if (scene === "stand" || (second && smallHours(ctx))) candle = "lit";
  else if (scene === "light") candle = st.lit ? "lit" : second ? "stub" : "none";
  else if (second) candle = "stub";
  return {
    scene, pots, candle, rain, snow, cold, hot, brushed: !!st.brushed,
    variant: hot ? "Hot" : `${rain ? "Rain" : snow ? "Snow" : ""}${cold ? "Cold" : ""}`,
    night: scene === "stand" || (second && smallHours(ctx)),
    storm: f === "storm", fog: f === "fog", wind: windOf(ctx) >= 2,
  };
}
// The stage on a card w px wide (pure), px from its left: the candle, the pots, the gate, the tree; null under 200 px.
function stageOn(w) {
  if (w < 200) return null;
  const narrow = w < 260;
  const c = narrow ? 60 : Math.max(68, Math.min(Math.round(w * 0.3), w - 196));
  const first = narrow ? 36 : 42, step = narrow ? 20 : 22;
  const gate = narrow ? w - 36 : w - 62;
  return { narrow, c, gate, gateW: narrow ? 32 : 42, pots: Object.fromEntries(COLOURS.map((k, i) => [k, c + first + i * step])), tree: narrow ? null : Math.max(8, c - 18) };
}

// ---- the decoration
const WALL = { id: "tf-wall" };
const potKey = (P, colour, leaf) => `pot_${colour}${P.rain ? "w" : P.snow && !(P.brushed && colour === "pink") ? "s" : ""}${leaf ? "l" : ""}`;
const stateOf = (P, at) => JSON.stringify({
  pots: P.pots, candle: P.candle, night: P.night, rain: P.rain, snow: P.snow, fog: P.fog, wind: P.wind,
  leafOn: at === "water" && P.pots.includes("gold"), fallen: false, brushed: P.brushed,
});
function drawWall(box) {
  const S = sprites(), c = box.card, s = JSON.parse(box.data.s), at = stageOn(c.width);
  if (!at) return void (box.el.innerHTML = "");
  const lift = c.cap ? 2 : 0, x0 = c.l - box.x, floor = box.h - lift;
  const put = (sp, x, attrs, up = 0, style = "") => frameHtml(sp, 0, x0 + x, floor - sp.h - up, { attrs, style });
  let html = "";
  if (!at.narrow && !s.fog) {
    html += put(S.crowns, at.c + 62, 'data-crowns', 24);
    html += put(s.wind ? S.treeWind : s.snow ? S.treeSnow : S.tree, at.tree, "data-tree", 4);
  }
  // the wall, on both sides of the gateway; in fog solid and paler, at night dim around the small light
  const wall = s.snow ? S.wallSnow : S.wall;
  const run = (sp, from, to) => { let h = ""; for (let x = from; x < to; x += 32) h += `<div style="position:absolute;left:${x0 + x}px;top:${floor - sp.h}px;width:${Math.min(32, to - x)}px;height:${sp.h}px;overflow:hidden"><img alt="" src="${sp.url}" width="${sp.w}" height="${sp.h}" style="${PIXEL_IMG}"></div>`; return h; };
  const dim = s.night && s.candle === "lit" && !s.fog ? "filter:brightness(.66);" : "";
  const look = s.fog ? "filter:contrast(.5) brightness(1.4) saturate(.4);" : dim;
  html += `<div data-wall style="position:absolute;inset:0;${look}">${run(wall, 2, at.gate + 4)}${run(wall, at.gate + at.gateW - 6, c.width - 2)}${run(s.snow ? S.pathSnow : S.path, 2, c.width - 2)}${run(s.snow ? S.tallSnow : S.tall, at.gate + at.gateW - 8, c.width - 2)}${put(S[`gate${at.narrow ? "Narrow" : ""}${s.snow ? "Snow" : ""}`], at.gate, "data-gate")}</div>`;
  if (!s.pots.length) html += put(S.ground, at.c - 20, "data-ground");
  for (const k of s.pots) { const sp = S[potKey(s, k, k === "gold" && s.leafOn)]; html += put(sp, at.pots[k] - sp.w / 2, `data-pot="${k}"${k === "gold" && s.leafOn ? ' data-brown="1"' : ""}`, 0, dim && "filter:brightness(.8);"); }
  if (s.candle !== "none") {
    const sp = S[`glass_${s.candle}${s.rain ? "Lid" : ""}`];
    if (s.candle === "lit") {
      // its soft, steady light reaches the flowers beside it
      html += `<div data-glow style="position:absolute;left:${x0 + at.c - 130}px;top:${floor - 48}px;width:260px;height:48px;background:radial-gradient(130px 36px at 130px 38px,rgba(255,180,70,.6) 0,rgba(255,180,70,.4) 50%,rgba(255,180,70,0) 100%)"></div>`;
      html += steadyGlowHtml(s.fog ? 40 : 24, x0 + at.c, floor - 6, { opacity: s.fog ? 1 : 0.8 });
      if (s.fog) html += `<div data-disc style="position:absolute;left:${x0 + at.c - 18}px;top:${floor - 26}px;width:36px;height:36px;border-radius:50%;background:radial-gradient(circle,rgba(255,206,110,.85) 0,rgba(255,206,110,.45) 45%,rgba(255,206,110,0) 72%)"></div>`;
    }
    html += put(sp, at.c - sp.w / 2, `data-candle="${s.candle}"${s.rain ? ' data-lid="1"' : ""}`);
  }
  if (s.fallen) html += put(S.leaf, at.tree == null ? at.c - 30 : at.tree - 6, "data-fallen");
  box.el.innerHTML = html;
}
function wallFor(run, P) {
  const st = run.tf || (run.tf = {});
  if (!st.d || st.d.dead) {
    const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 60), spot = { w: 240, up: 72 };
    let pool = upperCards(cards, 260, 0.9);
    if (!pool.length) pool = upperCards(cards, 200, 0.9);
    // among cards with no blank spot, the one whose neighbour above has the least where the wall stands
    const under = (c) => inkCost(c, c.l, c.width, 34) / c.width;
    pool = blankFirst([...pool].sort((a, b) => under(a) - under(b)), spot);
    if (!pool.length) return null;
    const el = (pool.find((c) => c.el === st.el) || pool[0]).el;
    st.el = el;
    st.d = run.decorate({
      id: WALL.id, zone: "top", h: 82, inset: 0, sink: 0,
      data: { s: stateOf(P, P.scene), el },
      pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
      draw: drawWall, grow: (box) => fadeIn(box, 600), leave: fadeOut,
    });
  }
  return st.d;
}
// Change what stands at the wall in the moment the hand does it.
function change(X, o) {
  const d = X.d;
  if (!d || d.dead) return;
  d.data.s = JSON.stringify({ ...JSON.parse(d.data.s), ...o });
  DECOR.redraw(d);
}
const onWall = (X) => (X.d && !X.d.dead ? JSON.parse(X.d.data.s) : { pots: [] });
const addPot = (X, colour) => { diaryMark(X.D, colour); change(X, { pots: COLOURS.filter((c) => c === colour || onWall(X).pots.includes(c)) }); };

// ---- the figures
const FR = (who, name) => NAMES[who].indexOf(name);
// the mouth: forward of the middle and above the feet (px), and how far it sinks in a kneel
const MOUTH = { gf: [11, 40, 12], mother: [11, 40, 12], girl: [11, 28, 6], granny: [11, 40, 12], man: [11, 40, 12] };
// the grandfather's name, written out for the self-test's conformance check
const GRANDFATHER = { name: "gf" };
function fig(X, who) {
  const { C, S, run, P, look } = X, sheet = `${who}${P.variant}`;
  const a = C.actor(S[sheet], who === "gf" ? GRANDFATHER.name : who, { dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, sweat: false, strips: { snow: S[`${sheet}Top`] } });
  } });
  a.who = who;
  a.el.dataset.variant = P.variant;
  a.el.style.opacity = "0";
  if (P.wind) { a.el.sq.style.transformOrigin = "50% 100%"; a.el.sq.style.transform = "skewX(6deg)"; }
  if (P.cold) breathe(X, a);
  return a;
}
// A quiet breath at the mouth every two seconds, while the figure is seen.
function breathe(X, a) {
  const { run, S, C } = X;
  const tick = () => {
    if (run.dead || C.halted || C.done) return;
    if (a.el.isConnected && shown(a.el)) {
      const p = actorAt(a.el), [dx, dy, sink] = MOUTH[a.who], low = a.el.dataset.low ? sink : 0;
      if (p && p.x + p.d * dx > X.lo && p.x + p.d * dx < (a.door || X.hi)) {
        const sp = S.breath, el = document.createElement("img");
        Object.assign(el, { alt: "", src: sp.url, width: sp.w, height: sp.h });
        el.dataset.breath = "";
        el.style.cssText = `position:absolute;left:0;top:0;${PIXEL_IMG};opacity:0`;
        run.stage.appendChild(el);
        a.puff = el;
        const at = `translate(${Math.round(p.x + p.d * dx - sp.w / 2)}px,${Math.round(p.y - (dy - low))}px)`;
        run.fx(el, [{ transform: at, opacity: 0 }, { transform: at, opacity: 0.9, offset: 0.25 }, { transform: `${at} translate(${p.d * 5}px,-3px) scale(1.3)`, opacity: 0 }], { duration: 1100, fill: "both" });
        run.later(1100, () => el.remove());
      }
    }
    run.later(1900, tick);
  };
  run.later(700, tick);
}
function pose(X, a, name, d) {
  const i = FR(a.who, name);
  if (a.puff && d !== undefined && d !== a.d) a.puff.remove();
  a.el.dataset.pose = name;
  if (/^(set|kneel|turn|brush|cup|look|up|swap|match|gLow)/.test(name)) a.el.dataset.low = "1"; else delete a.el.dataset.low;
  X.C.pose(a, i, d);
}
const showTo = (X, a, from, to, ms) => X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
// Walk to x in the walking pose pair or cycle, then stand in `after`.
async function walk(X, a, x, after = "stand", how = "w") {
  const d = x >= a.x ? 1 : -1;
  a.carry = how === "w" ? null : FR(a.who, `${how}0`);
  a.el.dataset.pose = how === "w" ? "walk" : `${how}walk`;
  delete a.el.dataset.low;
  if (Math.abs(x - a.x) > 1 && !(await X.C.walk(a, X.L, x))) return false;
  pose(X, a, after, d);
  return true;
}
// While the figure walks to x1, what of it lies left of `lo` or right of `hi`
// (px of the screen) is not drawn: it comes past the card's edge, goes behind the post.
function cut(X, a, x1, lo, hi) {
  const w = parseFloat(a.el.style.width), x0 = a.x, ms = Math.max(1, (Math.abs(x1 - x0) / a.speed) * 1000);
  const at = (t) => { const left = x0 + (x1 - x0) * t - w / 2; return { clipPath: `inset(-30px ${Math.max(-30, left + w - hi)}px -30px ${Math.max(-30, lo - left)}px)` }; };
  X.run.fx(a.el, Array.from({ length: 41 }, (_, i) => at(i / 40)), { duration: ms, fill: "forwards" });
}
// In past the card's edge and on to x, then stand in `after`.
async function enter(X, a, x, after, how, delay = 0, from = X.from) {
  if (!(await X.C.wait(delay))) return false;
  const d = x >= from ? 1 : -1;
  X.C.place(a, from, X.y, d);
  pose(X, a, how === "w" ? "stand" : `${how}0`, d);
  cut(X, a, x, d > 0 ? X.lo : -1e4, d > 0 ? 1e4 : X.hi);
  a.el.style.opacity = "1";
  return walk(X, a, x, after, how);
}
// Out through the gate: behind its far post and the wall.
async function goIn(X, a, how = "w", delay = 0) {
  if (!(await X.C.wait(delay))) return false;
  const x = X.door + parseFloat(a.el.style.width) / 2 + 1;
  a.door = X.door;
  pose(X, a, how === "w" ? "stand" : `${how}0`, 1);
  cut(X, a, x, -1e4, X.door);
  if (!(await walk(X, a, x, how === "w" ? "stand" : `${how}0`, how))) return false;
  a.el.style.opacity = "0";
  return true;
}
const all = async (list) => { if ((await Promise.all(list)).some((v) => !v)) throw STOP; };
const step = async (X, a, name, ms, d) => { pose(X, a, name, d); return X.C.wait(ms); };
const front = (a) => a.el.parentNode.appendChild(a.el);
const gap = (X) => (X.P.storm ? 34 : 46);
const behind = (X, a) => (gap(X) / a.speed) * 1000; // one body width later

// ---- the scenes on the wall's card
async function bring(X) {
  const { at, x } = X, phone2 = at.narrow;
  const gf = fig(X, "gf"), girl = fig(X, "girl"), mother = phone2 ? null : fig(X, "mother"), old = fig(X, "granny");
  const mid = X.door - 16, stop = mid - 58, g = gap(X);
  const family = [gf, ...(mother ? [mother] : []), girl];
  await all(family.map((a, i) => enter(X, a, stop - i * g, "hold", "c", i * behind(X, a))));
  // the old woman comes from the other end; he lets her go first
  await $(enter(X, old, mid, "hold", "c", 0, X.hi + parseFloat(old.el.style.width) / 2));
  pose(X, old, "hold", -1);
  await $(X.C.wait(500 * X.half));
  pose(X, old, "nod", -1);
  old.el.dataset.thanks = "1";
  await $(X.C.wait(900));
  await $(step(X, old, "hold", 600, -1));
  await $(goIn(X, old, "c"));
  await all(family.map((a, i) => goIn(X, a, "c", i * (behind(X, a) + 250))));
  await $(X.C.wait(1500));
}
// They go home: through the gate, the one nearest first.
const home = (X, list) => all(list.map((a, i) => goIn(X, a, a.how || "w", i * (behind(X, a) + 250))));
async function set(X) {
  const { at, x, D, P } = X, st = D.st;
  const g = x(at.pots.gold), pk = x(at.pots.pink), wh = x(at.pots.white), U = PU * 2;
  const first = !st.gold || !st.pink, second = !first && !st.white;
  const gf = fig(X, "gf"), girl = fig(X, "girl"), mother = at.narrow ? null : fig(X, "mother");
  const gfX = g - U, girlX = pk + U, momX = girlX + (P.storm ? 30 : 34);
  if (first) {
    const list = [
      ...(mother ? [enter(X, mother, momX, "hip", "c", 0)] : []),
      enter(X, girl, girlX, "hold", "c", behind(X, gf)),
      enter(X, gf, gfX, "hold", "c", 2 * behind(X, gf)),
    ];
    await all(list);
    if (mother) pose(X, mother, "hip", -1);
    pose(X, girl, "hold", -1);
    await $(X.C.wait(500));
    // he kneels slowly, a hand on the wall, and sets his pot down
    await $(step(X, gf, "set1", 900, 1));
    await $(step(X, gf, "set2", 900, 1));
    await $(step(X, gf, "set3", 800, 1));
    addPot(X, "gold");
    await $(step(X, gf, "kneel", 500, 1));
    // she sets hers beside it and turns it to the path
    await $(step(X, girl, "set1", 600, -1));
    await $(step(X, girl, "set2", 600, -1));
    for (const [n, ms] of [["turn0", 1100], ["turn1", 900], ["turn2", 1100]]) await $(step(X, girl, n, ms * X.half, -1));
    if (P.snow) for (const n of ["brush0", "brush1", "brush2"]) await $(step(X, girl, n, 800, -1));
    if (P.snow) { diaryMark(D, "brushed"); change(X, { brushed: true }); }
    addPot(X, "pink");
    await $(step(X, girl, "up", 1200 * X.half, -1));
    await $(step(X, gf, "kneelNod", 900, 1));
    await $(step(X, gf, "kneel", 500, 1));
    // she comes round to his free side and helps him up by the hand
    pose(X, girl, "stand", -1);
    front(girl);
    await $(walk(X, girl, gfX - 35));
    pose(X, girl, "stand", 1);
    pose(X, gf, "kneelOffer", -1);
    await $(X.C.wait(500));
    pose(X, girl, "give", 1);
    front(girl);
    await $(X.C.wait(900));
    pose(X, gf, "riseOffer", -1);
    pose(X, girl, "pull", 1);
    await $(X.C.wait(900));
    pose(X, gf, "standOffer", -1);
    pose(X, girl, "hand", 1);
    await $(X.C.wait(900));
    pose(X, gf, "stand", 1);
    await $(walk(X, girl, girlX));
  } else {
    const list = [
      ...(mother ? [enter(X, mother, second ? wh + U : momX, second ? "hold" : "hip", "c", 0)] : []),
      enter(X, girl, girlX - (second ? 2 * U + 6 : 0), "stand", "w", behind(X, gf)),
      enter(X, gf, gfX - (second ? 2 * U + 6 : 0), "stand", "w", 2 * behind(X, gf)),
    ];
    await all(list);
    if (second && mother) { // the mother's white pot beside the others
      pose(X, mother, "hold", -1);
      await $(X.C.wait(500));
      await $(step(X, mother, "set1", 900, -1));
      await $(step(X, mother, "set2", 900, -1));
      await $(step(X, mother, "set3", 800, -1));
      addPot(X, "white");
      await $(step(X, mother, "kneel", 900, -1));
      await $(step(X, mother, "stand", 400, -1));
    } else if (mother) pose(X, mother, "hip", -1);
  }
  // the hat comes off; they stand together
  pose(X, girl, "stand", first ? -1 : 1);
  if (mother && first) pose(X, mother, "shoulder", -1);
  if (!P.rain) {
    for (const n of ["hat1", "hat2", "hat3"]) await $(step(X, gf, n, 450, 1));
    pose(X, gf, "hatHeld", 1);
  } else pose(X, gf, "stand", 1);
  if (mother && first) front(mother);
  await $(X.C.wait(5000 * X.half));
  if (!P.rain) for (const n of ["hat3", "hat2", "hat1"]) await $(step(X, gf, n, 300, 1));
  pose(X, gf, "stand", 1);
  if (mother) mother.how = mother.el.dataset.pose === "stand" ? "w" : "c";
  await home(X, [...(mother ? [mother] : []), girl, gf]);
}
async function light(X) {
  const { at, x, D, P } = X, c = x(at.c);
  const man = fig(X, "man"), girl = fig(X, "girl");
  const lit = D.st.lit, stub = onWall(X).candle === "stub";
  await all([
    enter(X, girl, c + 18, "stand", "w", 0),
    enter(X, man, c - 18, lit ? "stand" : "gStand", lit ? "w" : "g", behind(X, man)),
  ]);
  pose(X, girl, "stand", -1);
  await $(X.C.wait(500));
  if (!lit) {
    if (stub) { // the burned one goes into his pocket first
      pose(X, man, "swap1", 1);
      change(X, { candle: "none" });
      await $(X.C.wait(900));
      await $(step(X, man, "swap2", 700, 1));
    }
    await $(step(X, man, "gLow", 1100, 1));
    change(X, { candle: "unlit" });
    pose(X, man, "match0", 1);
    await $(X.C.wait(600));
    pose(X, girl, "cup0", -1);
    front(man);
    await $(step(X, man, "match1", 600, 1));
    await $(step(X, man, "match2", 700, 1));
    front(girl);
    front(man);
    await $(step(X, man, "match3", 900, 1));
    change(X, { candle: "lit" });
    pose(X, girl, "cup", -1);
    diaryMark(D, "lit");
    await $(X.C.wait(900));
    await $(step(X, man, "match1", 500, 1));
    await $(step(X, man, "match0", 500, 1));
  } else {
    await $(step(X, man, "look", 700, 1));
    pose(X, girl, "cup", -1);
  }
  await $(X.C.wait(2200 * X.half)); // until the flame stands still
  pose(X, man, "look", 1);
  await $(step(X, girl, "look", 2400 * X.half, -1));
  // they stand, step back, and he lays his arm round her
  pose(X, man, "stand", -1);
  pose(X, girl, "stand", -1);
  await $(X.C.wait(400));
  await all([walk(X, man, c - (P.storm ? 50 : 54)), walk(X, girl, c - 28)]);
  pose(X, man, "stand", 1);
  pose(X, girl, "stand", 1);
  await $(X.C.wait(400));
  front(girl);
  pose(X, girl, "held", 1);
  await $(step(X, man, "arm", 3600 * X.half, 1));
  pose(X, man, "stand", 1);
  pose(X, girl, "stand", 1);
  await home(X, [girl, man]);
}
async function stand(X) {
  const { at, x, P } = X, c = x(at.c);
  const gf = fig(X, "gf"), girl = fig(X, "girl");
  const gx = c - (P.storm ? 44 : 48), kx = c - 20;
  await all([enter(X, girl, kx, "stand", "w", 0), enter(X, gf, gx, "stand", "w", behind(X, gf))]);
  await $(X.C.wait(500));
  if (!P.rain) for (const n of ["hat1", "hat2", "hat3", "hatHeld"]) await $(step(X, gf, n, 420, 1));
  front(girl);
  pose(X, gf, "join", 1);
  pose(X, girl, "join", 1);
  await $(X.C.wait(4500 * X.half));
  pose(X, girl, "lean", 1);
  await $(X.C.wait(4500 * X.half));
  await $(step(X, girl, "join", 700, 1));
  pose(X, girl, "stand", 1);
  if (!P.rain) for (const n of ["hat3", "hat2", "hat1"]) await $(step(X, gf, n, 350, 1));
  pose(X, gf, "stand", 1);
  await home(X, [girl, gf]);
}
async function water(X) {
  const { at, x, P } = X, U = 18;
  const old = fig(X, "granny");
  old.speed = Math.max(old.speed, 44);
  await $(enter(X, old, x(at.pots.gold) - U, "can", "n"));
  const pouring = P.hot ? 2000 : 1000;
  for (const k of COLOURS) {
    await $(walk(X, old, x(at.pots[k]) - 30, "can", "n")); // the spout over the pot
    await $(step(X, old, P.hot ? "pourMore" : "pour", pouring * X.half, 1));
    pose(X, old, "can", 1);
    old.el.dataset.watered = `${old.el.dataset.watered || ""}${k} `;
  }
  // one brown leaf from the golden flower, into her pocket
  await $(walk(X, old, x(at.pots.gold) - U, "can", "n"));
  pose(X, old, "can", 1);
  await $(X.C.wait(300));
  await $(step(X, old, "pick0", 700, 1));
  pose(X, old, "pick1", 1);
  change(X, { leafOn: false });
  await $(X.C.wait(900));
  await $(step(X, old, "pocket", 700, 1));
  await $(step(X, old, "pocket2", 300, 1));
  await $(step(X, old, "lay", 1800 * X.half, 1));
  await $(step(X, old, "can", 400, 1));
  await $(goIn(X, old, "n"));
}
// The wall alone; once, a yellow leaf comes down from the tree and lies still.
async function still(X) {
  const { at, x, C, S } = X, s = onWall(X);
  if (s.fallen || X.D.st.leaf) { change(X, { fallen: true }); await $(C.wait(12000)); return; }
  const leaf = C.actor(S.leaf, "leaf"), tx = x(at.tree == null ? at.c - 30 : at.tree - 6) + S.leaf.w / 2;
  C.place(leaf, tx + 6, X.y - 56, 1);
  leaf.el.style.opacity = "0";
  await $(C.wait(2500));
  await $(showTo(X, leaf, 0, 1, 500));
  const path = [[6, -56], [-8, -44], [7, -32], [-7, -20], [5, -9], [0, 0]];
  await $(C.move(leaf.el, path.map(([dx, dy]) => C.at(leaf, tx + dx, X.y + dy)), 4500, "linear"));
  diaryMark(X.D, "leaf");
  change(X, { fallen: true });
  leaf.el.remove();
  await $(C.wait(6000));
}
const SCENES = { still, bring, set, light, stand, water };
// No card wide enough: two people walk slowly along the bottom of the screen.
async function along(X) {
  const { P } = X, evening = P.scene === "light" || P.scene === "stand";
  if (P.scene === "still") return X.C.wait(8000);
  const a = fig(X, evening ? "man" : "gf"), b = fig(X, evening ? "girl" : "mother");
  const how = evening ? `two${P.scene === "stand" ? "lit" : "unlit"}` : "c";
  const d = 1, start = -40, end = innerWidth + 40;
  await all([
    (async () => { X.C.place(a, start, X.y, d); a.el.style.opacity = "1"; return walk(X, a, end + gap(X), `${how}0`, how); })(),
    (async () => { X.C.place(b, start - gap(X), X.y, d); b.el.style.opacity = "1"; return walk(X, b, end, evening ? "stand" : "c0", evening ? "w" : "c"); })(),
  ]);
  return true;
}
// A halt: each figure fades where it stands, without a hop.
function fadeHere(C) {
  for (const a of C.actors) {
    if (!a.el.isConnected) continue;
    const op = +getComputedStyle(a.el).opacity;
    if (!(op > 0)) continue;
    const ghost = a.el.cloneNode(true);
    ghost.removeAttribute("data-sf-actor");
    ghost.dataset.tfGhost = "";
    ghost.style.transform = getComputedStyle(a.el).transform;
    ghost.style.clipPath = getComputedStyle(a.el).clipPath; // what is behind the post stays behind it
    a.el.parentNode.appendChild(ghost);
    a.el.style.opacity = "0";
    C.run.fx(ghost, [{ opacity: op }, { opacity: 0 }], { duration: 350, fill: "forwards" });
    C.run.later(360, () => ghost.remove());
  }
}

async function toussaint(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "tfDay"), P = plan(run.ctx(), D.st), S = sprites();
  const d = wallFor(run, P);
  const card = d && DECOR.forPass(run.owner).find((c) => c.el === d.data.el);
  const at = card && stageOn(card.width);
  if (at) {
    const want = stateOf(P, P.scene), now = JSON.parse(d.data.s);
    const next = JSON.stringify({ ...JSON.parse(want), fallen: P.scene === "still" && now.fallen });
    if (next !== d.data.s && !(await fadeFrame(run, d, next, 1500, "s"))) return;
  }
  const L = at ? cardLeg(card, 1, 14) : edgeLeg(1, 40);
  const y = at ? card.top - (card.cap ? 2 : 0) : L.y;
  const w = at ? card.width : innerWidth;
  // a slow even step; along a long way a little quicker, so no crossing takes long
  const speed = Math.max(at ? 34 : 36, at ? w / 9 : (w + 130) / 45);
  return castPass(run, { legs: at ? [L] : null, speed, cycle: 640, halt: fadeHere }, async (C) => {
    const X = { run, ctx, P, S, C, L, D, d, at, y, w, lo: -1e4, hi: 1e4, look: LOOKS.of(ctx), half: P.storm ? 0.5 : 1 };
    if (!at) return along(X);
    X.x = (v) => card.l + v;
    X.lo = card.l; X.hi = card.l + card.width;
    X.from = card.l - 30; // wholly outside the card
    X.door = card.l + at.gate + at.gateW - 10; // the far post of the gate
    await SCENES[P.scene](X);
    return true;
  });
}

defineSeason({
  id: "toussaint-fr",
  name: "La Toussaint",
  since: "0.3.4",
  version: 2,
  aka: ["Jour des Morts", "Fête des morts"],
  cultures: ["france"],
  date: DATE.fixed(11, 1, 11, 2),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: toussaint,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the grandfather", select: '[data-sf-actor="gf"]' },
    decor: { name: "the wall and the gate", id: "tf-wall", min: 1 },
  },
  internals: { ART, TF_PAL, FRAMES, NAMES, VARIANTS, COLOURS, plan, sceneOf, stageOn, potRows, glassRows, sprites },
});
} // end of the show's own code
}

// plugarul-ro: Plugarul, Easter Monday in Făgăraș Land (the lads find the first ploughman in his hay, deck him with green wheat, carry him standing on a harrow to the stream, where he throws his hatful of water; the dance at dusk)
//
// The lad who ploughed first hides in his own yard and is found; bindings of
// plaited green wheat are tied on him, he stands on a wooden harrow carried on
// the lads' shoulders, steps down into the stream, lays the bindings on the
// water and throws his hatful over the bank. What stays out: any sign or
// blessing over the water, the bottle in the bag, drink, a church. He never
// lies down on the harrow. The shape of the hat, the plain clothes and the
// barn cat are the show's own.

// ---- art
const PL_PAL = {
  ...PAL,
  s: "#f3c39c", h: "#6a4426", k: "#2b2020", m: "#b0382c",
  H: "#2c282b", J: "#4c4752", W: "#f2efe6", w: "#d2cfc4", V: "#3d3a46", T: "#4a4038", B: "#6e4a2a",
  c: "#2a2730", C: "#55505e",
  G: "#6ad63a", F: "#268a2c", j: "#c4f27a",
  q: "#d0a25c", Q: "#8a6232", x: "#c08f55", X: "#7a532c",
  p: "#b8442f", P: "#e7c14f", R: "#d4473c",
  1: "#3f8fd8", 2: "#8fccff", 3: "#eefaff", 4: "#2a5f9e",
  i: "#b9d3ec", n: "#ffffff",
  y: "#eac75a", Y: "#b48a2c", z: "#8f6a22",
  5: "#3769b0", 6: "#a63a6c", 7: "#4d8a58", 8: "#d9662f", 9: "#6d7f95", A: "#8a4f9a", S: "#c4453a",
  f: "#e9a14a", E: "#b86c22", M: "#7b6a5a", N: "#54463a", L: "#d8b48a",
};
// ---- the people: one drawing for all, built from a pose
const PW = 28, PH = 30, CX = 14;
// who wears what: t torso, sl sleeves, legs, dress (a skirt), hat, plaits (braids), small (a child)
const WHO = {
  lad: { t: "V", sl: "W", legs: "T", hat: 1, shirt: 1 },
  ladFar: { t: "V", sl: "w", legs: "T", hat: 1, shirt: 1 },
  ladP: { t: "V", sl: "W", legs: "T", hat: 2, shirt: 1 }, // the plait round his hat
  plo: { t: "c", sl: "C", legs: "c", hat: 1, coat: 1 }, // his trousers are pale linen
  girl: { t: "5", sl: "W", legs: "5", dress: 1, braid: 1 },
  girl2: { t: "6", sl: "W", legs: "6", dress: 1, braid: 1 },
  man: { t: "7", sl: "7", legs: "T", hat: 1 },
  woman: { t: "A", sl: "A", legs: "A", dress: 1 },
  child: { t: "8", sl: "W", legs: "8", dress: 1, small: 1 },
  fiddler: { t: "V", sl: "W", legs: "T", hat: 1, shirt: 1, prop: "fiddle" },
  drummer: { t: "V", sl: "W", legs: "T", hat: 1, shirt: 1, prop: "drum" },
};
const wheatAt = (g, x, y, i) => px(g, x, y, (x + y + (i || 0)) % 3 === 0 ? "j" : (x + y) % 2 ? "G" : "F");
const band = (g, x0, y0, x1, y1) => { for (let i = 0; i <= 10; i++) { const x = Math.round(x0 + ((x1 - x0) * i) / 10), y = Math.round(y0 + ((y1 - y0) * i) / 10); wheatAt(g, x, y); wheatAt(g, x, y + 1); wheatAt(g, x + 1, y); } };
// a hand-wide plait of green wheat, its left end at (x, y)
const plaitOn = (g, x, y, n = 8) => { for (let i = 0; i < n; i++) { wheatAt(g, x + i, y + (i % 2)); wheatAt(g, x + i, y + 1 + (i % 2)); } px(g, x - 1, y, "j"); px(g, x + n, y + 2, "j"); };
const forkOn = (g, x, y0, y1) => {
  for (let y = y0 + 4; y <= y1; y++) { px(g, x, y, "q"); }
  hl(g, x - 2, x + 2, y0 + 4, "q");
  for (let y = y0; y < y0 + 4; y++) { px(g, x - 2, y, "q"); px(g, x, y, "q"); px(g, x + 2, y, "q"); }
};
const hatAt = (g, x, y, full) => { // the round hat held brim up (full of water) or crown up
  if (full) { hl(g, x - 3, x + 3, y, "2"); hl(g, x - 2, x + 1, y - 1, "3"); hl(g, x - 4, x + 4, y + 1, "H"); hl(g, x - 2, x + 2, y + 2, "H"); hl(g, x - 2, x + 2, y + 3, "H"); }
  else { hl(g, x - 2, x + 2, y, "H"); hl(g, x - 2, x + 2, y + 1, "H"); hl(g, x - 4, x + 4, y + 2, "H"); }
};
// P: a pose; o: who's clothes; v: { rain, wind, cold, snow, warm }; st: the ploughman's state
function figure(who, P, v = {}, st = {}) {
  const o = WHO[who], g = grid(PW, PH), [D, H, V] = pen(g);
  // in the water his coat is gathered to the hips and the whole of both legs is drawn: he bends from the hip
  const legN = st.wade ? 8 : o.small ? 3 : 5, torN = o.small ? 5 : 7, c = st.wade ? 0 : P.c || 0;
  const bootY = 28, legY = bootY - legN + c, torY = bootY - legN - torN + c + (P.dy || 0), neckY = torY - 1, headY = neckY - 5;
  const hx = P.bow || 0, sx = Math.round(hx / 2), wet = st.wet;
  const sit = P.legs === "sit";
  // legs and boots
  const leg = (x, dx) => { for (let y = legY; y < bootY; y++) { const k = (y - legY) / Math.max(1, bootY - legY); H(x + Math.round(dx * k), x + 2 + Math.round(dx * k), y, o.dress ? "s" : o.coat ? "w" : o.legs); } H(x + dx, x + 2 + dx, 28, "B"); H(x + dx, x + 3 + dx, 29, "B"); };
  if (sit) { H(10, 18, legY, o.dress ? o.t : o.legs === "c" ? "c" : o.legs); H(10, 19, legY + 1, o.coat ? "c" : o.legs); for (let y = legY + 2; y < 28; y++) H(16, 18, y, o.coat ? "w" : "T"); H(16, 19, 28, "B"); H(16, 20, 29, "B"); }
  else {
    const [a, b] = { a: [-2, 2], b: [1, -1], crouch: [-3, 3], stand: [0, 0] }[P.legs || "stand"];
    leg(10, a); leg(15, b);
  }
  // torso: a shirt and waistcoat, a dress to the shin, or the long coat to the knee
  for (let y = torY; y < legY; y++) {
    const k = Math.round(sx * ((legY - y) / torN));
    H(10 + k, 18 + k, y, o.t);
    if (o.shirt) { H(13 + k, 15 + k, y, "W"); }
  }
  if (o.shirt) H(10 + sx, 18 + sx, legY - 1, "B");
  if (!sit && o.dress) for (let y = legY; y < 27 - (o.small ? 0 : 1); y++) { const f = Math.min(2, y - legY); H(10 - f, 18 + f, y, o.t); }
  if (o.coat) {
    if (st.wade) H(9, 19, legY - 1, "c");
    else if (!sit) for (let y = legY; y < legY + 3; y++) H(9, 19, y, "c");
    V(14 + sx, torY + 1, legY - 1, "C");
    if (wet && !sit) H(9, 19, st.wade ? legY - 1 : legY + 2, "4");
    if (st.open) { for (let y = torY; y < legY + 1; y++) { const k = y < torY + 3 ? 1 : 2; H(14 - k + sx, 14 + k + sx, y, "W"); } }
    // the woven bag on his shoulder
    if (!st.nobag) { line(g, 11 + sx, torY, 19, legY - 1, "p"); H(18, 22, legY - 1, "p"); H(18, 22, legY, "P"); H(18, 22, legY + 1, "p"); H(19, 21, legY + 2, "p"); }
  }
  if (o.dress && !o.small && who === "woman") H(11, 17, legY - 1, "n");
  // neck and head: hair, a row of skin under it, two eyes, a mouth
  H(13 + hx, 15 + hx, neckY, "s");
  for (let y = headY; y < headY + 5; y++) H(11 + hx, 17 + hx, y, "s");
  H(11 + hx, 17 + hx, headY, "h"); V(11 + hx, headY, headY + 2, "h"); V(17 + hx, headY, headY + 2, "h");
  const ex = (P.eyes || 0) + hx;
  if (P.shut) { H(12 + ex, 13 + ex, headY + 2, "h"); H(15 + ex, 16 + ex, headY + 2, "h"); }
  else { D(13 + ex, headY + 2, "k"); D(15 + ex, headY + 2, "k"); }
  if (P.mouth) { H(13 + ex, 15 + ex, headY + 4, "m"); D(14 + ex, headY + 5, "m"); } else H(13 + ex, 14 + ex, headY + 4, "m");
  if (o.braid) { H(11 + hx, 17 + hx, headY - 1, "h"); }
  if (who === "woman" || who === "child") { H(11 + hx, 17 + hx, headY - 1, who === "woman" ? "R" : "h"); H(12 + hx, 16 + hx, headY - 2, who === "woman" ? "R" : "h"); V(10 + hx, headY, headY + 3, who === "woman" ? "R" : "h"); V(18 + hx, headY, headY + 3, who === "woman" ? "R" : "h"); }
  // the small round hat, narrow-brimmed (the ploughman's sits back at the dance)
  const hooded = v.rain && !o.coat && !(o.shirt) && who !== "x";
  const hatOn = o.hat && !P.nohat && !hooded;
  const hy = headY - (st.back ? 2 : 0), bx = hx - (st.back ? 2 : 0);
  if (hatOn) {
    H(12 + bx, 16 + bx, hy - 3, "H"); H(11 + bx, 17 + bx, hy - 2, "H"); H(11 + bx, 17 + bx, hy - 1, "H"); H(10 + bx, 18 + bx, hy, "H");
    if (o.hat === 2 || (o.coat && st.bind >= 1)) { for (let x = 10; x <= 18; x++) { wheatAt(g, x + bx, hy - 1); wheatAt(g, x + bx, hy - 2, 1); } D(19 + bx, hy - 2, "j"); D(9 + bx, hy - 2, "j"); D(20 + bx, hy - 3, "G"); D(12 + bx, hy - 4, "j"); }
    if (wet && o.coat) { D(10 + bx, hy + 1, "2"); D(18 + bx, hy + 1, "2"); }
  }
  if (P.face) { D(12 + hx, headY + 3, "2"); D(16 + hx, headY + 1, "2"); D(16 + hx, headY + (P.face > 1 ? 5 : 3), "2"); D(12 + hx, headY + (P.face > 1 ? 4 : 1), "2"); D(18 + hx, headY + 4, "2"); }
  // weather on the clothes
  if (v.cold || v.snow) { H(12 + hx, 16 + hx, neckY, o.coat ? "C" : "S"); H(11 + sx, 17 + sx, torY, o.coat ? "C" : "S"); if (!o.coat) V(11 + sx, torY, torY + 4, "S"); }
  if (hooded) { H(11 + hx, 17 + hx, headY - 2, "9"); H(10 + hx, 18 + hx, headY - 1, "9"); V(10 + hx, headY, neckY, "9"); V(18 + hx, headY, neckY, "9"); V(9 + hx, headY + 1, neckY, "9"); V(19 + hx, headY + 1, neckY, "9"); H(8 + sx, 20 + sx, torY, "9"); H(8 + sx, 20 + sx, torY + 1, "9"); H(9 + sx, 12 + sx, torY + 2, "9"); H(16 + sx, 19 + sx, torY + 2, "9"); H(13 + hx, 15 + hx, neckY, "9"); D(9 + sx, torY + 3, "2"); D(19 + sx, torY + 3, "2"); D(14 + hx, headY - 3, "2"); }
  // the bindings across his chest
  if (o.coat && st.bind >= 2) band(g, 10 + sx, torY, 17 + sx, legY - 2);
  // arms: from the shoulder to the hand, one length
  const shL = [11 + sx, torY + 1], shR = [17 + sx, torY + 1];
  const L = P.L ? [P.L[0], torY + P.L[1]] : [8 + sx, torY + torN - 1], R = P.R ? [P.R[0], torY + P.R[1]] : [20 + sx, torY + torN - 1];
  const arm = (a, b, left, e) => {
    const dx = left ? -1 : 1;
    const part = (p, q) => { line(g, p[0], p[1], q[0], q[1], o.sl); line(g, p[0] + dx, p[1], q[0] + dx, q[1], o.sl); line(g, p[0], p[1] + 1, q[0], q[1] + 1, o.sl); };
    if (e) { part(a, e); part(e, b); } else part(a, b);
    if (v.warm) line(g, Math.round(((e || a)[0] + b[0]) / 2), Math.round(((e || a)[1] + b[1]) / 2), b[0], b[1], "s");
    H(b[0] - (left ? 1 : 0), b[0] + (left ? 0 : 1), b[1], "s"); H(b[0] - (left ? 1 : 0), b[0] + (left ? 0 : 1), b[1] + 1, "s");
    // an arm band of wheat
    if (o.coat && st.bind >= (left ? 4 : 3)) { const to = e || b, k = e ? 0.7 : 0.45, mx = Math.round(a[0] + (to[0] - a[0]) * k), my = Math.round(a[1] + (to[1] - a[1]) * k); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) wheatAt(g, mx + i, my + j); }
  };
  arm(shL, L, true, P.eL && [P.eL[0], torY + P.eL[1]]); arm(shR, R, false, P.eR && [P.eR[0], torY + P.eR[1]]);
  // two plaits of hair over the shoulders, crossed strands and a ribbon at each end
  if (o.braid) for (const [x, d] of [[10 + hx, -1], [18 + hx, 1]]) {
    for (let y = headY + 2, i = 0; y <= torY + 4; y++, i++) { px(g, x, y, i % 3 === 2 ? "k" : "h"); px(g, x + (i % 2 ? d : 0), y, i % 3 === 1 ? "k" : "h"); }
    px(g, x, torY + 5, "R"); px(g, x + d, torY + 5, "R"); px(g, x, torY + 6, "h");
  }
  // loose ends and cloth in one wind, to the left
  if (v.wind) {
    if (o.coat && st.bind >= 1) { for (let i = 0; i < 6; i++) { wheatAt(g, 10 + bx - i, hy - 1 - (i > 3 ? 1 : 0)); } }
    if (o.coat && st.bind >= 2) for (let i = 0; i < 6; i++) { wheatAt(g, 9 - i, legY - 3 + Math.round(i / 2)); }
    if (o.braid) H(6 + hx, 9 + hx, torY, "h");
    if (v.cold || v.snow) H(5 + sx, 10 + sx, torY, "S");
    if (o.dress) H(6, 8, legY + 2, o.t);
  }
  // the fork laid across his knees while he throws the grain, his other hand on it
  if (P.lap) { const y = legY - 1; line(g, 3, y - 4, 23, y + 1, "q"); hl(g, 1, 5, y - 4, "q"); for (const x of [1, 3, 5]) V(x, y - 8, y - 5, "q"); H(8, 10, y - 3, "s"); }
  // what is in the hands
  const prop = P.prop || o.prop;
  if (prop === "fork") forkOn(g, R[0], Math.min(torY - 3, R[1] - 4), 27);
  if (prop === "forkL") forkOn(g, L[0], Math.min(torY - 3, L[1] - 4), 27);
  if (prop === "plait") plaitOn(g, R[0] - 3, R[1] - 1, 6);
  if (prop === "plaitL") plaitOn(g, L[0] - 3, L[1] - 1, 6);
  if (prop === "plaitBoth") plaitOn(g, L[0], L[1] - 1, R[0] - L[0] + 1);
  if (prop === "bundle") { plaitOn(g, 9, torY + 3, 10); plaitOn(g, 10, torY + 5, 9); plaitOn(g, 8, torY + 1, 9); H(L[0] - 1, L[0], L[1], "s"); H(R[0], R[0] + 1, R[1], "s"); }
  if (prop === "hat") hatAt(g, R[0] + 1, R[1] - 2, false);
  if (prop === "hatFull") hatAt(g, R[0] + 1, R[1] - 2, true);
  if (prop === "hatSwing") { hatAt(g, R[0], R[1] - 2, false); D(R[0] + 3, R[1] - 4, "2"); D(R[0] + 4, R[1] - 2, "3"); }
  if (prop === "hen") { const y = R[1] - 3; H(11, 17, y, "n"); H(10, 18, y + 1, "n"); H(10, 18, y + 2, "n"); H(11, 16, y + 3, "i"); V(18, y - 3, y, "n"); H(18, 19, y - 3, "n"); D(18, y - 4, "R"); D(20, y - 2, "y"); D(18, y - 2, "k"); D(9, y, "i"); H(L[0], L[0] + 1, L[1], "s"); H(R[0] - 1, R[0], R[1], "s"); }
  if (prop === "loaf") { const y = R[1]; H(12, 16, y - 7, "f"); H(11, 17, y - 6, "f"); for (let k = 5; k >= 3; k--) H(10, 18, y - k, "f"); H(10, 18, y - 2, "E"); H(11, 17, y - 1, "E"); D(12, y - 5, "E"); D(14, y - 6, "E"); D(16, y - 4, "E"); H(L[0], L[0] + 1, L[1], "s"); H(R[0] - 1, R[0], R[1], "s"); }
  if (prop === "halves") { for (const x of [L[0], R[0] - 2]) { H(x - 1, x + 2, R[1] - 3, "f"); H(x - 2, x + 3, R[1] - 2, "f"); H(x - 2, x + 3, R[1] - 1, "E"); } }
  if (prop === "piece" || prop === "pieceR") { H(R[0] - 1, R[0] + 2, R[1] - 2, "f"); H(R[0] - 1, R[0] + 2, R[1] - 1, "E"); }
  if (prop === "pieceL") { H(L[0] - 2, L[0] + 1, L[1] - 2, "f"); H(L[0] - 2, L[0] + 1, L[1] - 1, "E"); }
  if (prop === "grain") { for (const [x, y] of [[0, -2], [1, -1], [-1, -1], [2, -3], [1, -3]]) D(R[0] + x, R[1] + y, "P"); }
  if (prop === "fiddle") { for (let i = 0; i < 4; i++) { H(15 + i, 17 + i, torY - 1 + i, "x"); } D(19, torY + 3, "X"); D(20, torY + 4, "X"); line(g, 12, torY + 5 - (P.bow2 || 0), 22, torY - 2 + (P.bow2 || 0), "n"); H(11, 12, torY + 5 - (P.bow2 || 0), "s"); H(18, 19, torY + 2, "s"); }
  if (prop === "drum") { for (let y = torY + 3; y < torY + 9; y++) H(9, 19, y, "S"); H(9, 19, torY + 3, "L"); H(9, 19, torY + 8, "L"); for (let x = 9; x <= 19; x += 2) D(x, torY + 5 + (x % 4 === 1 ? 1 : 0), "P"); line(g, 20, torY + 1 + (P.bow2 || 0) * 2, 17, torY + 2, "q"); H(20, 21, torY + 1 + (P.bow2 || 0) * 2, "s"); }
  if (P.hay) for (const [x, y] of [[12, -5], [17, -3], [10, 1], [18, 3], [13, 4], [20, 6], [9, 7], [15, 8], [11, 10], [16, 11]].filter((_, i) => P.hay < 2 || i % 3 === 0)) { const yy = headY + y + 2; D(x + (y < 0 ? hx : sx), yy, "y"); D(x + 1 + (y < 0 ? hx : sx), yy - 1, "Y"); }
  if (v.snow) { H(9 + sx, 11 + sx, torY - 1, "n"); H(17 + sx, 19 + sx, torY - 1, "n"); H(9 + sx, 11 + sx, torY, "i"); }
  // wading: his legs end at the water (2 knee deep, 1 ankle deep); the rings are drawn apart
  if (st.wade) for (let y = st.wade > 1 ? 25 : 28; y < PH; y++) H(0, PW - 1, y, ".");
  return out(g);
}
// hands are given from the shoulder row (y) and the grid's columns (x)
const POSES = {
  stand: {}, w0: { legs: "a" }, w1: {}, w2: { legs: "b" }, w3: {},
  shout: { L: [10, -2], R: [18, -2], mouth: 1 }, shout2: { L: [9, -3], R: [19, -3], mouth: 1, legs: "a" },
  lookL: { bow: -4, c: 2, L: [5, 3], eyes: -1 },
  barrel: { bow: -4, dy: 4, c: 3, L: [6, 6], R: [10, 7], eyes: -1 },
  henDown: { c: 4, dy: 1, legs: "crouch", L: [10, 6], R: [18, 6], prop: "hen" },
  henUp: { L: [10, 5], R: [18, 5], prop: "hen", bow: 2, eyes: 1 },
  point: { L: [4, 1], eyes: -1 }, grab: { L: [0, 5], R: [5, 6], bow: 2, legs: "a", eyes: -1 },
  reachL: { L: [3, 5], R: [9, 5], bow: -3, eyes: -1 }, pull: { L: [4, 5], R: [10, 5], bow: 3, legs: "a", eyes: -1 },
  back: { bow: -5, dy: 3, c: 3, legs: "crouch", L: [4, 5], R: [10, 7], eyes: -1, mouth: 1, hay: 1 },
  laugh: { mouth: 1, L: [10, 5], R: [21, 1] }, laughHay: { mouth: 1, L: [10, 5], R: [21, 1], hay: 1 }, laughBits: { mouth: 1, L: [10, 5], R: [21, 1], hay: 2 },
  brush: { L: [16, 3], R: [12, 5], hay: 1, bow: 1 }, brushBits: { L: [16, 3], R: [12, 5], hay: 2, bow: 1 },
  bag: { R: [20, 6], eyes: 1 }, grain: { R: [24, -3], prop: "grain", mouth: 1 }, thrown: { R: [25, 0], mouth: 1 },
  loaf: { L: [9, 7], R: [19, 7], prop: "loaf" }, halves: { L: [9, 5], R: [19, 5], prop: "halves" },
  giveR: { R: [24, 2], prop: "pieceR", eyes: 1 }, takeL: { L: [3, 2], prop: "pieceL", eyes: -1 }, takeR: { R: [24, 2], prop: "pieceR", eyes: 1 }, eat: { R: [17, -1], prop: "piece", mouth: 1 },
  // one arm a little forward, the elbow bent, the other hand on the hip (as for putting on a coat)
  armR: { eR: [20, 3], R: [22, 1], eL: [7, 3], L: [11, 5], mouth: 1, eyes: 1 }, armL: { eL: [8, 3], L: [6, 1], eR: [21, 3], R: [17, 5], mouth: 1, eyes: -1 },
  bundle: { L: [8, 4], R: [20, 4], prop: "bundle" }, bundleW0: { L: [8, 4], R: [20, 4], prop: "bundle", legs: "a" }, bundleW2: { L: [8, 4], R: [20, 4], prop: "bundle", legs: "b" },
  pickR: { R: [24, 3], eyes: 1 }, pickL: { L: [3, 3], eyes: -1 },
  holdR: { R: [24, 2], prop: "plait", eyes: 1 }, holdL: { L: [4, 2], prop: "plaitL", eyes: -1 },
  tieHat: { L: [2, -7], R: [6, -5], eyes: -1, prop: "plaitL" }, tieHatE: { L: [2, -7], R: [6, -5], eyes: -1 },
  tieChest: { L: [2, 1], R: [7, 4], eyes: -1, prop: "plaitL" }, tieChestE: { L: [2, 1], R: [7, 4], eyes: -1 },
  tieL: { L: [1, 0], R: [4, 3], eyes: -1, prop: "plaitL", bow: -1 }, tieLE: { L: [1, 0], R: [4, 3], eyes: -1, bow: -1 },
  tieR: { R: [24, 0], L: [22, 3], eyes: 1, prop: "plait", bow: 1 }, tieRE: { R: [24, 0], L: [22, 3], eyes: 1, bow: 1 },
  // the carriers' hands on the harrow's front beam: on the shoulders, at the waist, on the ground
  carryHiR: { R: [24, 1] }, carryHiRa: { R: [24, 1], legs: "a" }, carryHiRb: { R: [24, 1], legs: "b" },
  carryHiL: { L: [4, 1] }, carryHiLa: { L: [4, 1], legs: "a" }, carryHiLb: { L: [4, 1], legs: "b" },
  farHi: { L: [9, -2], R: [20, -2] }, farHia: { L: [9, -2], R: [20, -2], legs: "a" }, farHib: { L: [9, -2], R: [20, -2], legs: "b" },
  farMid: { L: [9, 1], R: [20, 1] }, farLo: { L: [9, 1], R: [20, 1], c: 4, legs: "crouch" },
  carryMidR: { R: [24, 4] }, carryMidL: { L: [4, 4] },
  carryLoR: { R: [24, 4], c: 4, legs: "crouch" }, carryLoL: { L: [4, 4], c: 4, legs: "crouch" },
  deck: { R: [21, 4], prop: "fork", L: [10, 5] }, deckWave: { R: [21, 4], prop: "fork", L: [8, -5], mouth: 1 },
  deckSwayL: { R: [21, 4], prop: "fork", L: [8, 2], bow: -2 }, deckSwayR: { R: [21, 4], prop: "fork", L: [12, 4], bow: 2, mouth: 1 },
  sit: { legs: "sit", c: 4, R: [22, 3], prop: "fork", L: [11, 5] }, sitFree: { legs: "sit", c: 4, R: [20, 5], L: [9, 4], lap: 1 }, sitGrain: { legs: "sit", c: 4, R: [24, -3], L: [9, 4], lap: 1, prop: "grain", mouth: 1 },
  sitThrow: { legs: "sit", c: 4, R: [25, 0], L: [9, 4], lap: 1, mouth: 1 },
  forkR: { R: [22, 2], prop: "fork", eyes: 1 }, forkW0: { R: [22, 2], prop: "fork", legs: "a" }, forkW2: { R: [22, 2], prop: "fork", legs: "b" }, forkGive: { L: [3, 2], prop: "forkL", eyes: -1 },
  layR: { bow: 4, dy: 3, R: [25, 8], prop: "plait", eyes: 1 }, layRE: { bow: 4, dy: 3, R: [25, 8], eyes: 1 },
  layL: { bow: -4, dy: 3, L: [3, 8], prop: "plaitL", eyes: -1 }, layLE: { bow: -4, dy: 3, L: [3, 8], eyes: -1 },
  takeOff: { L: [3, 1], R: [15, 3], prop: "plait" }, takeOffH: { R: [19, -6], L: [9, -5] },
  hatHold: { R: [21, 3], prop: "hat", nohat: 1 }, dip: { bow: 3, dy: 3, R: [23, 9], prop: "hatFull", nohat: 1, eyes: 1 },
  full: { R: [22, 2], L: [11, 5], prop: "hatFull", nohat: 1, mouth: 1 },
  swingBack: { R: [3, 0], prop: "hatFull", nohat: 1, bow: -2 }, swing: { R: [23, -4], prop: "hatSwing", nohat: 1, mouth: 1, bow: 2 },
  swingL: { R: [3, -2], prop: "hatSwing", nohat: 1, mouth: 1, bow: -2, eyes: -1 }, swingBackL: { R: [25, 0], prop: "hatFull", nohat: 1, bow: 2 },
  putOn: { R: [17, -8], L: [11, -8], nohat: 0 }, face1: { face: 1, mouth: 1 }, face2: { face: 2, mouth: 1 },
  duck: { c: 4, dy: 3, legs: "crouch", eL: [6, -2], L: [11, -8], eR: [22, -2], R: [17, -8], mouth: 1 },
  reach: { L: [5, -3], R: [23, -3], mouth: 1 }, wide: { L: [6, -3], R: [22, -3], mouth: 1 }, hands: { L: [8, 1], R: [4, 3], mouth: 1 },
  wave: { R: [23, -6], mouth: 1 }, wave2: { R: [24, -5], mouth: 1 },
  dance1: { L: [7, 4], R: [23, -2], legs: "a", mouth: 1 }, dance2: { L: [6, 5], R: [22, 5] }, dance3: { L: [5, -2], R: [21, 4], legs: "b", mouth: 1 },
  // plaiting: the first girl holds the start (her right hand) and feeds an ear in; the second's left hand is at the growing end
  plaitA: { legs: "sit", c: 2, L: [14, 7], R: [22, 4], eyes: 1 }, plaitB: { legs: "sit", c: 2, L: [18, 2], R: [22, 4], eyes: 1 },
  ...Object.fromEntries([1, 3, 5, 7].map((x, i) => [`plaitG${i}`, { legs: "sit", c: 2, L: [x, 4], R: [x + 4, i % 2 ? 7 : 2], eyes: -1 }])),
  // the ploughman in the ring: a hand given forward or up, the other on the hip
  turn1: { L: [10, 5], R: [22, -2], legs: "a", mouth: 1 }, turn2: { L: [10, 5], R: [22, 0] }, turn3: { L: [6, -2], R: [18, 5], legs: "b", mouth: 1 },
  play1: { bow2: 0 }, play2: { bow2: 1 }, play3: { bow2: 0, legs: "a" }, play4: { bow2: 1, legs: "b" },
};
// each kind of figure has its own poses; every set opens with stand and the walk
const set = (names) => ["stand", "w0", "w1", "w2", "w3", ...names.split(" ")];
const LAD = set("shout shout2 lookL barrel henDown henUp point reachL pull takeL takeR eat pickR pickL holdR holdL tieHat tieHatE tieChest tieChestE tieL tieLE tieR tieRE grab carryHiR carryHiRa carryHiRb carryHiL carryHiLa carryHiLb carryMidR carryMidL carryLoR carryLoL forkR forkW0 forkW2 forkGive duck hands wave dance1 dance2 dance3 farHi farHia farHib farMid farLo");
const GIRL = set("sitFree plaitA plaitB plaitG0 plaitG1 plaitG2 plaitG3 bundle bundleW0 bundleW2 duck hands reach wide wave wave2 dance1 dance2 dance3");
const FOLK = set("wave wave2 duck hands reach wide");
const MUSIC = set("play1 play2 play3 play4");
const PLO = set("back laugh laughHay laughBits brush brushBits bag grain thrown loaf halves giveR armR armL forkR deck deckWave deckSwayL deckSwayR sit sitFree sitGrain sitThrow takeOff takeOffH layR layRE layL layLE hatHold dip full swingBack swing swingL swingBackL putOn face1 face2 turn1 turn2 turn3 lookL");
const SETS = { lad: LAD, ladFar: LAD, ladP: LAD, plo: PLO, girl: GIRL, girl2: GIRL, man: FOLK, woman: FOLK, child: FOLK, fiddler: MUSIC, drummer: MUSIC };
const at = (kind, p) => { const i = SETS[kind].indexOf(p); return i < 0 ? 0 : i; };
const STAND = 0, WALK = 1;
const LOOKS_PL = { plain: {}, wind: { wind: 1 }, rain: { rain: 1 }, rainwind: { rain: 1, wind: 1 }, cold: { cold: 1 }, coldwind: { cold: 1, wind: 1 }, snow: { snow: 1 }, snowwind: { snow: 1, wind: 1 }, warm: { warm: 1 }, warmwind: { warm: 1, wind: 1 } };
// the ploughman's states: d0..d4 the bindings on him, wet after the stream, open at the dance
const STATES = { d0: { bind: 0 }, d1: { bind: 1 }, d2: { bind: 2 }, d3: { bind: 3 }, d4: { bind: 4 }, wet: { bind: 0, wet: 1 }, open: { bind: 0, open: 1, back: 1 } };
const STREAMS = { "": {}, K: { wade: 2 }, A: { wade: 1 } }; // dry, knee deep, ankle deep
const NAMES = Object.keys(WHO).filter((w) => w !== "plo");
const lazyFrames = (make) => { let f = null; return { get frames() { return f || (f = make()); }, pal: PL_PAL }; };
const PEOPLE = {};
for (const [lk, v] of Object.entries(LOOKS_PL)) {
  for (const who of NAMES) PEOPLE[`${who}_${lk}`] = lazyFrames(() => SETS[who].map((p) => figure(who, POSES[p], v)));
  for (const [sn, st] of Object.entries(STATES)) for (const [wn, w] of Object.entries(STREAMS)) PEOPLE[`plo_${lk}_${sn}${wn}`] = lazyFrames(() => PLO.map((p) => figure("plo", POSES[p], v, { ...st, ...w })));
}

// ---- the things
const draw = (w, h, fn) => { const g = grid(w, h); fn(g, ...pen(g)); return out(g); };
const blob = (g, cx, cy, rx, ry, ch) => { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) px(g, x, y, ch); };
// The harrow carried level: two long beams and five cross beams seen a little from above, short wooden teeth below.
const harrowFlat = (wet, blade, snow) => draw(36, 12, (g, P, H, V) => {
  for (let x = 2; x <= 32; x += 6) { line(g, x + 2, 1, x, 6, "x"); line(g, x + 3, 1, x + 1, 6, "X"); V(x, 8, 10, "Q"); V(x + 1, 8, 9, "x"); }
  H(3, 35, 1, "x"); H(3, 35, 2, "X");
  H(0, 33, 6, "x"); H(0, 33, 7, "X");
  if (snow) { H(4, 34, 0, "n"); H(1, 32, 5, "n"); }
  if (wet) for (const x of [3, 11, 20, 29]) { P(x, 11, "2"); P(x, 10, "1"); }
  if (blade) { line(g, 20, 8, 24, 11, "G"); P(25, 11, "j"); P(20, 7, "F"); }
});
// Lying flat on the ground, seen low: the two long beams with the cross beams between them.
const harrowGround = draw(36, 12, (g, P, H, V) => {
  H(2, 34, 7, "x"); H(1, 33, 10, "x"); H(1, 33, 11, "X");
  for (let x = 4; x <= 31; x += 6) { V(x, 8, 9, "x"); V(x + 1, 8, 9, "X"); }
});
// Leaning on the barn wall on its long side: three long beams joined slantwise, and rows of long pale teeth standing out of them.
const harrowLean = (wet, blade) => draw(36, 24, (g, P, H) => {
  for (const x of [4, 17, 30]) { line(g, x + 3, 1, x, 20, "X"); line(g, x + 4, 1, x + 1, 20, "x"); }
  for (const y of [2, 10, 18]) {
    const d = Math.round((18 - y) * 0.15);
    H(1 + d, 33 + d, y, wet ? "X" : "x"); H(1 + d, 33 + d, y + 1, "X");
    for (const x of [3, 10, 17, 24, 31]) { line(g, x + d, y + 2, x + d - 2, y + 6, "P"); line(g, x + d + 1, y + 2, x + d - 1, y + 6, "q"); }
  }
  if (wet) for (const x of [1, 8, 15, 29]) { P(x, 22, "2"); P(x, 23, "1"); }
  if (blade) { line(g, 16, 14, 22, 20, "G"); line(g, 15, 15, 21, 21, "F"); P(23, 21, "j"); P(22, 22, "j"); }
});
const FORK_ART = draw(7, 26, (g) => forkOn(g, 3, 0, 25));
const STAKE = draw(7, 15, (g) => forkOn(g, 3, 0, 14)); // the fork stuck in the ground, as long as in his hand
// rings on the water round his legs: a few short separate ripples, no line round them
const RING = draw(22, 5, (g, P, H) => { H(5, 7, 0, "2"); H(13, 16, 0, "2"); H(4, 8, 1, "3"); H(10, 12, 1, "2"); H(14, 18, 1, "3"); H(0, 2, 2, "2"); H(19, 21, 2, "2"); H(3, 6, 3, "1"); H(9, 12, 3, "3"); H(15, 17, 3, "1"); H(7, 8, 4, "2"); H(13, 14, 4, "2"); });
const PLAIT = draw(12, 5, (g) => plaitOn(g, 1, 1, 10));
const HAY = (crown) => draw(34, 32, (g, P, H) => {
  blob(g, 16.5, 22, 16, 21, "y");
  for (let y = 31; y >= 32; y--) H(0, 33, y, ".");
  for (let i = 0; i < 90; i++) { const x = (i * 13 + 5) % 32 + 1, y = (i * 7 + (i >> 3)) % 28 + 3; if (g[y][x] === "y") { P(x, y, i % 3 ? "Y" : "z"); if (g[y + 1] && g[y + 1][x - 1] === "y") P(x - 1, y + 1, "Y"); } }
  H(2, 31, 31, "Y");
  if (crown) { H(23, 28, 15, "H"); H(22, 29, 16, "H"); H(22, 29, 17, "H"); H(22, 29, 18, "H"); H(20, 31, 19, "H"); H(21, 30, 20, "Y"); }
});
const WALL = (eaves) => draw(56, 40, (g, P, H, V) => {
  for (let y = 7; y < 40; y++) H(2, 53, y, y % 5 === 0 ? "N" : "M");
  V(2, 7, 39, "N"); V(53, 7, 39, "N");
  for (let y = 0; y < 7; y++) H(eaves ? 0 : 2, eaves ? 55 : 53, y, y % 3 === 2 ? "X" : "B");
  H(eaves ? 0 : 2, eaves ? 55 : 53, 7, "X");
});
const CAT = (f) => draw(18, 14, (g, P, H, V) => {
  const head = (x, y) => { blob(g, x, y, 3, 2.6, "f"); P(x - 3, y - 3, "f"); P(x - 2, y - 3, "f"); P(x + 2, y - 3, "f"); P(x + 3, y - 3, "f"); P(x - 1, y - 1, "k"); P(x + 1, y - 1, "k"); P(x, y + 1, "m"); };
  if (f === 0) { blob(g, 8, 10, 7, 3.5, "f"); head(13, 7); H(1, 9, 13, "E"); V(6, 7, 9, "E"); V(9, 7, 9, "E"); }
  else if (f === 1 || f === 4) { const k = f === 4 ? 1 : 0; H(3, 13, 5, "f"); H(2, 14, 6, "f"); H(4, 12, 4, "f"); H(3, 13, 7, "f"); V(3 + k, 8, 13, "f"); V(5 - k, 8, 13, "E"); V(12 + k, 8, 13, "f"); V(14 - k, 8, 13, "E"); head(15, 8); V(1, 0, 6, "E"); V(2, 1, 5, "f"); }
  else if (f === 2) { blob(g, 9, 10, 6, 3.5, "f"); head(5, 6); V(16, 3, 10, "E"); H(11, 16, 11, "E"); V(3, 11, 13, "f"); V(7, 11, 13, "f"); V(9, 7, 9, "E"); }
  else { blob(g, 9, 10, 7, 3.5, "f"); head(5, 9); H(8, 16, 13, "E"); V(10, 7, 10, "E"); H(3, 4, 8, "f"); H(6, 7, 8, "f"); }
});
// A low farm-yard gate standing half open: two waist-high posts, a leaf of upright planks with a slanting brace, a bit of fence.
const GATE_ART = draw(36, 14, (g, P, H, V) => {
  const post = (x) => { H(x, x + 2, 0, "q"); for (let y = 1; y < 14; y++) { H(x, x + 1, y, "B"); P(x + 2, y, "X"); } };
  // a short run of fence beyond the far post
  H(29, 35, 6, "X"); H(29, 35, 10, "X"); V(31, 4, 13, "B"); V(34, 4, 13, "B");
  // the leaf: five pale planks on two rails and one brace, hung on the far post, its free end swung a little lower
  H(8, 24, 5, "Q"); H(8, 24, 10, "Q");
  [8, 11, 14, 17, 20].forEach((x, i) => { const top = i < 2 ? 3 : 2, end = i < 2 ? 13 : 12; for (let y = top; y <= end; y++) { P(x, y, "q"); P(x + 1, y, "x"); } });
  line(g, 9, 10, 23, 5, "Q"); line(g, 9, 11, 23, 6, "Q"); H(23, 24, 5, "Q"); H(23, 24, 10, "Q");
  post(0); post(25);
});
const DOOR_ART = draw(14, 32, (g, P, H, V) => {
  for (let y = 0; y < 32; y++) H(0, 12, y, "B");
  for (const x of [0, 4, 8, 12]) V(x, 0, 31, "X");
  H(0, 12, 4, "Q"); H(0, 12, 26, "Q"); P(2, 16, "y"); P(2, 17, "y");
});
const BARREL = draw(16, 17, (g, P, H, V) => {
  for (let y = 1; y < 17; y++) { const d = y < 4 || y > 13 ? 1 : 0; H(d, 15 - d, y, "B"); }
  H(2, 13, 0, "X"); H(2, 13, 1, "k"); H(0, 15, 5, "M"); H(0, 15, 12, "M"); for (const x of [4, 8, 12]) V(x, 2, 16, "X");
});
const NEST = (hen) => draw(16, 13, (g, P, H, V) => {
  H(1, 14, 9, "y"); H(0, 15, 10, "Y"); H(1, 14, 11, "y"); H(2, 13, 12, "Y"); P(0, 8, "y"); P(15, 8, "y");
  if (hen) { blob(g, 7, 7, 5.5, 3.2, "n"); V(11, 2, 6, "n"); V(12, 2, 5, "n"); P(11, 1, "R"); P(12, 1, "R"); P(13, 4, "y"); P(12, 3, "k"); H(2, 3, 4, "i"); } else { P(6, 9, "L"); P(7, 9, "n"); P(8, 9, "L"); }
});
const BENCH = draw(54, 4, (g, P, H, V) => { H(0, 53, 0, "B"); H(0, 53, 1, "X"); for (const x of [2, 26, 49]) { V(x, 2, 3, "X"); V(x + 1, 2, 3, "B"); } });
// The armful of green wheat lying across between the girls, and the binding that grows (0..3) or lies across a knee.
const SHEAF = draw(22, 9, (g, P, H) => {
  for (let i = 0; i < 5; i++) { line(g, 1, 3 + i, 20, i * 2, i % 2 ? "G" : "F"); P(21, i * 2, "j"); P(20, i * 2 + 1, "j"); P(19, i * 2, "j"); P(0, 3 + i, "y"); }
  for (let y = 3; y < 8; y++) H(6, 7, y, "y");
});
const GROW = [5, 7, 9, 11].map((n) => draw(20, 6, (g) => plaitOn(g, 1, 1, n)));
const DROP = draw(3, 4, (g, P, H) => { P(1, 0, "2"); H(0, 2, 1, "2"); P(0, 1, "3"); H(0, 2, 2, "1"); P(1, 3, "1"); });
const GRAIN = draw(2, 2, (g, P, H) => { H(0, 1, 0, "P"); H(0, 1, 1, "Y"); });
const MARK = draw(8, 9, (g) => { line(g, 0, 1, 2, 3, "R"); line(g, 3, 5, 7, 5, "R"); line(g, 0, 8, 2, 7, "R"); line(g, 4, 2, 6, 0, "R"); });
const NOTE = draw(6, 8, (g, P, H, V) => { V(4, 0, 5, "k"); H(4, 5, 0, "k"); H(1, 4, 6, "k"); H(1, 4, 7, "k"); });
const BREATH = draw(7, 5, (g, P, H) => { H(2, 4, 0, "i"); H(0, 6, 1, "i"); H(0, 6, 2, "i"); H(0, 6, 3, "i"); H(2, 4, 4, "i"); H(2, 4, 1, "3"); H(1, 5, 2, "3"); H(2, 4, 3, "3"); });
const FOG = draw(60, 26, () => {}); // an empty box: the fog in it is drawn soft, as in the other shows
const FOG_SOFT = `<svg width="150" height="76" style="position:absolute;left:-15px;top:-12px;overflow:visible"><defs><radialGradient id="pl-fog"><stop offset="0.25" stop-color="#d3d9df" stop-opacity="0.92"/><stop offset="1" stop-color="#d3d9df" stop-opacity="0"/></radialGradient></defs>${[[34, 44, 38, 22], [66, 30, 46, 24], [104, 42, 40, 19], [78, 54, 66, 16], [48, 24, 24, 15], [122, 56, 28, 12], [22, 58, 30, 11]].map(([cx, cy, rx, ry]) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#pl-fog)"/>`).join("")}</svg>`;
// The stream: a narrow band of moving water 6 rows high, ripples stepping along; iced rims in frost.
const water = (f, ice, dark) => draw(16, 6, (g, P, H) => {
  H(0, 15, 0, dark ? "4" : "2"); H(0, 15, 1, dark ? "4" : "1"); H(0, 15, 2, dark ? "4" : "1"); H(0, 15, 3, "4"); H(0, 15, 4, dark ? "4" : "1"); H(0, 15, 5, "4");
  for (const [x, y] of [[1, 1], [9, 3], [5, 4]]) for (let i = 0; i < 4; i++) P((x + i + f * 4) % 16, y, dark ? "1" : "3");
  if (ice) { H(0, 15, 0, "n"); P(3, 1, "n"); P(4, 1, "n"); P(11, 1, "n"); H(0, 15, 5, "i"); P(7, 4, "n"); }
});

const one = (frames, o) => ({ frames, pal: PL_PAL, ...o });
const THINGS = {
  harrow: one([harrowFlat(), harrowFlat(true, true), harrowFlat(false, false, true), harrowFlat(false, true), harrowGround]),
  lean: one([harrowLean(), harrowLean(true, true)]),
  fork: one([FORK_ART]), plait: one([PLAIT]), hay: one([HAY(false), HAY(true)]), wall: one([WALL(false), WALL(true)]),
  cat: one([CAT(0), CAT(1), CAT(2), CAT(3), CAT(4)]), gate: one([GATE_ART]), door: one([DOOR_ART]), barrel: one([BARREL]), nest: one([NEST(true), NEST(false)]),
  bench: one([BENCH]), sheaf: one([SHEAF]), grow: one(GROW), drop: one([DROP]), grain: one([GRAIN], { ring: false }), stake: one([STAKE]), ripple: one([RING], { ring: false }), mark: one([MARK]), note: one([NOTE]),
  breath: one([BREATH], { ring: false }), fog: one([FOG], { ring: false }),
  water: one([0, 1, 2, 3].map((f) => water(f)), { ring: false }), ice: one([0, 1, 2, 3].map((f) => water(f, true)), { ring: false }), night: one([0, 1, 2, 3].map((f) => water(f, false, true)), { ring: false }),
};
const ART = { ...PEOPLE, ...THINGS };
const sprites = lazyArt(THINGS);
// each person's sheet is painted when first used
const SHEETS = Object.fromEntries(Object.keys(PEOPLE).map((key) => [key, lazyArt({ s: PEOPLE[key] })]));
const sheet = (key) => SHEETS[key]().s;

// ---- the story's choices (pure; unit-tested)
const STORY = ["yard", "plait", "search", "deck", "carry", "stream", "to-the-dance", "dance"];
const small = (ctx) => ctx.phase === "night" && ctx.rising === true;
// The scenes of a part of the day, in order: the first opens.
function sceneOf(ctx) {
  if (ctx.phase === "night") return ["yard"];
  if (ctx.phase === "dawn") return ["plait"];
  if (ctx.phase === "morning") return ["search", "deck"];
  if (ctx.phase === "dusk") return ["dance"];
  return ["carry", "stream", "to-the-dance"];
}
// The scene of the n-th sequence of that part of the day (0 first). In the afternoon to-the-dance and stream take turns.
function sceneAt(ctx, n) {
  const l = sceneOf(ctx);
  if (l[0] === "carry") return n === 0 ? "carry" : n % 2 ? "stream" : "to-the-dance";
  return l[Math.min(n, l.length - 1)];
}
// The weather's choices. st: the date's record ({ dipped }).
function planOf(ctx, st = {}, n = 0) {
  const f = ctx.family, wild = f === "storm" || f === "exceptional";
  const rain = f === "rain" || wild, snow = f === "snow", freezing = ctx.band === "freezing";
  const wind = windOf(ctx) >= 2;
  const temp = Number.isFinite(ctx.temperature) ? ctx.temperature : { freezing: -5, cold: 5, cool: 12, mild: 18, warm: 25, hot: 33 }[ctx.band] || 18;
  const dress = snow ? "snow" : rain ? "rain" : freezing || ctx.band === "cold" ? "cold" : temp >= 25 ? "warm" : "plain";
  const dipped = !!st.dipped || ctx.phase === "dusk";
  return {
    scene: sceneAt(ctx, n), look: wind ? (dress === "plain" ? "wind" : dress + "wind") : dress, rain, snow, wind, freezing, fog: f === "fog",
    sitting: wild, hurry: wild ? 1.5 : 1, throws: wild || snow || freezing ? 1 : 2, deep: snow || freezing ? 1 : 2,
    ice: snow || freezing, hot: temp >= 25, eaves: wild, dipped, later: !!st.dipped, dark: ctx.phase === "night",
    wet: ctx.phase === "night" && ctx.rising !== true, glow: ctx.phase === "night" || f === "fog",
    walk: ctx.phase === "night" ? "cat" : ctx.phase === "dawn" ? "girls" : ctx.phase === "morning" ? "empty" : ctx.phase === "dusk" ? "home" : "carried",
  };
}
// The stream on a card w px wide: its left end and width, the harrow's place on the bank, where the villagers stand.
function stageOn(w) {
  if (w >= 300) {
    const width = w >= 340 ? 96 : 84, left = w - 90 - width - Math.round(Math.max(0, w - 360) * 0.3);
    return { wide: true, left, width, harrow: left - 62, man: left + Math.round(width * 0.4), folk: [left + width + 22, left + width + 48, left + width + 74] };
  }
  const width = 84, left = Math.round(w * 0.14);
  return { wide: false, left, width, harrow: null, man: left + 38, folk: [left + width + 22, left + width + 52] };
}
const HALF = 76; // half the width of the carried harrow with its lads
const MIN = { yard: 220, search: 220, deck: 220, plait: 200, stream: 200, carry: 220, "to-the-dance": 200, dance: 200 };

// ---- the scenes
const STREAM_DECOR = { id: "pl-stream" };
// the Ploughman's name, written out for the self-test's conformance check
const PLOUGHMAN = { name: "plo" };
const sh = (X, who) => sheet(`${who}_${X.P.look}`);
const ploSheet = (X, state, wade) => sheet(`plo_${X.P.look}_${state}${wade ? (wade > 1 ? "K" : "A") : ""}`);
const $$ = async (p) => { const v = await p; if (v === false) throw STOP; return v; };
const wait = (X, ms) => $$(X.C.wait(ms / (X.P.hurry > 1 ? 1.2 : 1)));
const pose = (X, a, p) => { a.el.dataset.pose = p; X.C.pose(a, at(a.kind, p), 1); };
const fade = (X, a, from, to, ms = 600) => $$(X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms));
const showUp = (X, list, ms) => Promise.all(list.map((a) => fade(X, a, 0, 1, ms)));
const vanish = (X, list, ms) => Promise.all(list.map((a) => fade(X, a, 1, 0, ms)));
// breath: a puff ahead of the mouth, travelling with a walker
function breathes(X, a) {
  if (!X.P.freezing) return;
  let next = performance.now() + Math.random() * 900, last = null;
  follow(X.run, a.el, (pos) => {
    const now = performance.now(), pace = last ? Math.min(60, (Math.abs(pos.x - last.x) / Math.max(1, now - last.now)) * 900) : 0;
    last = { x: pos.x, now };
    if (now < next || !shown(a.el)) return;
    next = now + 1700;
    rise(X.run, X.run.stage, sprites().breath, pos.x + 12, pos.top + a.h - 30, { dx: 12 + pace, up: 5, ms: 900 });
  }, 200);
}
// A person at x (from the card's left), feet on the edge, not yet seen.
function person(X, who, name, x, o = {}) {
  const sp = who === "plo" ? ploSheet(X, o.state || "d0", o.wade) : sh(X, who);
  const a = X.C.actor(sp, who === "plo" ? PLOUGHMAN.name : name || who, { speed: o.speed || 36 * X.P.hurry, cycle: 520, dress: (el) => { if (X.P.glow) X.run.glow(el, 46, sp.w / 2, sp.h - 26); } });
  a.kind = who;
  a.el.dataset.who = who;
  if (who === "plo") Object.assign(a.el.dataset, { state: o.state || "d0", wade: o.wade || 0 });
  X.C.place(a, X.x(x), X.y - (o.up || 0), 1);
  pose(X, a, o.pose || "stand");
  a.el.style.opacity = "0";
  a.state = o.state; a.wade = o.wade;
  breathes(X, a);
  if (who === "plo") { a.el.fl.insertAdjacentHTML("beforeend", frameHtml(sprites().ripple, 0, 6, 0, { attrs: "data-ripple" })); ripple(a, o.wade || 0); }
  return a;
}
// the rings lie on the water line of the depth he stands in
const ripple = (a, wade) => { const r = a.el.fl.querySelector("[data-ripple]"); r.style.display = wade ? "" : "none"; r.style.top = `${(wade > 1 ? 25 : 28) * 2 - 2}px`; };
const thing = (X, key, x, o = {}) => {
  const sp = sprites()[key], a = X.C.actor(sp, o.name || key);
  X.C.place(a, X.x(x), X.y - (o.up || 0) + (o.sink || 0), 1);
  X.C.pose(a, o.frame || 0, 1);
  a.el.style.opacity = "0";
  return a;
};
const restate = (X, a, state, wade = a.wade) => { a.state = state; a.wade = wade; Object.assign(a.el.dataset, { state, wade: wade || 0 }); X.C.swap(a, ploSheet(X, state, wade)); ripple(a, wade || 0); };
const ladKey = (X) => (X.D.st.dipped ? "ladP" : "lad");
const front = (a) => a.el.parentNode.appendChild(a.el);
// walk: to x (card px), the walk cycle, then stand
async function go(X, a, x, end = "stand", up) {
  const x1 = X.x(x), x0 = a.x, y = up != null ? X.y - up : a.y;
  if (Math.abs(x1 - x0) > 1 || y !== a.y) {
    X.C.cycle(a, WALK, 4, a.cycle, 1);
    const y0 = a.y;
    a.x = x1; a.y = y;
    await $$(X.C.move(a.el, [X.C.at(a, x0, y0), X.C.at(a, x1, y)], (Math.abs(x1 - x0) / a.speed) * 1000 + 50));
  }
  pose(X, a, end);
}
// a walk with something in the hands: two stepping frames that keep it
async function goWith(X, a, x, frames, end, up) {
  const x1 = X.x(x), x0 = a.x, y0 = a.y, y = up != null ? X.y - up : a.y;
  if (Math.abs(x1 - x0) > 1 || y !== y0) {
    X.C.cycle(a, at(a.kind, frames), 2, a.cycle / 2, 1);
    a.x = x1; a.y = y;
    await $$(X.C.move(a.el, [X.C.at(a, x0, y0), X.C.at(a, x1, y)], (Math.abs(x1 - x0) / a.speed) * 1000 + 50));
  }
  pose(X, a, end);
}
// in from somewhere else on the card, appearing on the way (or while the whole group walks)
const enter = (X, a, from, after = 0, frames) => {
  const to = (a.x - X.x(0));
  X.C.place(a, X.x(from), a.y, 1);
  return wait(X, after).then(() => Promise.all([fade(X, a, 0, 1, 350), frames ? goWith(X, a, to, frames[0], frames[1]) : go(X, a, to)]));
};
// slide without steps (the harrow lifted and lowered, a crossing of several together)
const slide = (X, a, x1, y1, ms) => {
  const x0 = a.x, y0 = a.y;
  a.x = x1; a.y = y1;
  return $$(X.C.move(a.el, [X.C.at(a, x0, y0), X.C.at(a, x1, y1)], ms, "linear"));
};
// shout marks and notes start where the one who makes them is now (a walker's a.x is where it is going)
const here = (a) => actorAt(a.el) || { x: a.x, y: a.y };
const marks = (X, a, dx = 16) => { const p = here(a); rise(X.run, X.run.stage, sprites().mark, p.x + dx, p.y - 24, { dx: 8, up: 10, ms: 900 }); };
const note = (X, a) => { const p = here(a); rise(X.run, X.run.stage, sprites().note, p.x + 10, p.y - 40, { dx: a.walking ? 20 : 8, up: 14, ms: 1100 }); };
function plays(X, list, ms) { // the fiddle and the drum at it; their legs walk while they go
  let on = true;
  (async () => {
    for (let i = 0; on && i * 300 < ms; i++) {
      list.forEach((a, k) => pose(X, a, (a.walking ? ["play3", "play1", "play4", "play2"] : ["play1", "play2"])[(i + k * (a.walking ? 2 : 1)) % (a.walking ? 4 : 2)]));
      if (i % 3 === 0 && list[0]) note(X, list[i % 2] || list[0]);
      if (!(await X.C.wait(300))) return;
    }
  })().catch(() => {});
  return () => { on = false; };
}
// a handful thrown: little pieces on arcs
function fan(X, key, from, tos, lift = 22, ms = 650) {
  tos.forEach((to, i) => { safe(() => X.C.toss(sprites()[key], 0, from, to, lift + (i % 3) * 14, ms + (i % 4) * 70, { wait: i * 45 })); });
}

// --- the carried harrow: four lads, the harrow and (perhaps) the man on it
const NEAR = 48, FAR = 24; // the near lads at the harrow's ends, the far ones behind it, on each side of him
function band4(X, cx, o = {}) {
  const lads = o.two ? 0 : 1;
  const ladAt = (who, dx, up) => { const a = person(X, who, "lad", cx + dx, { up }); a.side = dx < 0 ? "R" : "L"; return a; };
  const far = lads ? [-FAR, FAR].map((dx) => ladAt("ladFar", dx, 6)) : [];
  const harrow = thing(X, "harrow", cx, { frame: o.frame != null ? o.frame : X.P.snow ? 2 : 0 });
  const man = o.man === false ? null : person(X, "plo", "plo", cx, { state: o.state || "d4" });
  const out = lads ? NEAR : NEAR - 4; // four lads: a step wider, so that the far ones' fists are seen
  const near = [-out, out].map((dx) => ladAt(X.D.st.dipped && dx < 0 ? "ladP" : "lad", dx, 0));
  const B = { far, harrow, man, near, all: [...far, harrow, ...(man ? [man] : []), ...near], lv: 0 };
  B.level = (lv, ms = 0) => { // 0 on the ground, 1 at the waist, 2 on the shoulders
    B.lv = lv;
    const h = [0, 8, 14][lv], lp = ["carryLo", "carryMid", "carryHi"][lv];
    far.forEach((a) => pose(X, a, ["farLo", "farMid", "farHi"][lv]));
    near.forEach((a) => pose(X, a, lp + a.side));
    const moves = [[harrow, h], ...(man ? [[man, h + (X.P.sitting || o.sit ? 6 : 14)]] : [])];
    return Promise.all(moves.map(([a, up]) => (ms ? slide(X, a, a.x, X.y - up, ms) : (X.C.place(a, a.x, X.y - up), true))));
  };
  B.level(0);
  B.stand = () => { if (man) pose(X, man, X.P.sitting || o.sit ? "sit" : "deck"); };
  B.stand();
  // walk the whole of it to cx1, everybody in step
  B.walk = async (x1, speed) => {
    const dist = X.x(x1) - harrow.x, ms = (Math.abs(dist) / speed) * 1000;
    let on = true;
    const steps = ["", "a", "", "b"];
    (async () => { for (let i = 0; on; i++) { [...far, ...near].forEach((a, k) => { const st = steps[(i + (k % 2) * 2) % 4]; pose(X, a, far.includes(a) ? `farHi${st}` : `carryHi${a.side}${st}`); }); if (!(await X.C.wait(200))) return; } })().catch(() => {});
    try { await Promise.all(B.all.map((a) => slide(X, a, a.x + dist, a.y, ms))); } finally { on = false; }
    [...far, ...near].forEach((a) => pose(X, a, far.includes(a) ? "farHi" : "carryHi" + a.side));
  };
  return B;
}

async function carry(X) {
  const { P, w } = X, two = w < 320, start = two ? 58 : HALF + 4, end = Math.max(start + 20, two ? w - 170 : w - 198);
  const drum = person(X, "drummer", "drummer", start + (two ? 108 : 122)), fid = person(X, "fiddler", "fiddler", start + (two ? 80 : 96));
  const B = band4(X, start, { state: "d4", sit: X.low, two });
  const folk = two ? [] : [person(X, "man", "villager", w - 16), person(X, "woman", "villager", w - 42)];
  const kid = two ? null : person(X, "child", "child", start + 70);
  const fog = P.fog ? thing(X, "fog", start, { up: 30 }) : null;
  if (fog) { fog.el.fl.insertAdjacentHTML("beforeend", FOG_SOFT); fog.el.dataset.fog = ""; }
  // beat 1: the four crouch at the corners
  await showUp(X, [...B.all, drum, fid, ...(kid ? [kid] : []), ...folk]);
  if (fog) await fade(X, fog, 0, 0.85, 500);
  await wait(X, 1300);
  // beat 2: to the waist, he sways and steadies himself with the fork; to the shoulders
  await B.level(1, 900);
  for (const p of X.P.sitting || X.low ? ["sit", "sit", "sit"] : ["deckSwayL", "deckSwayR", "deckSwayL"]) { pose(X, B.man, p); await wait(X, 750); }
  B.stand();
  await B.level(2, 900);
  await wait(X, 600);
  if (fog) fade(X, fog, 0.85, 0, 2500).catch(() => {});
  // beat 3 and 4: over the card; the music ahead, the villagers wave, the child runs alongside
  if (!P.sitting && !X.low) pose(X, B.man, "deckWave");
  const stop = plays(X, [fid, drum], 20000);
  const speed = Math.max(22, (end - start) / 12) * P.hurry, d = end - start;
  fid.walking = drum.walking = true;
  const ahead = [fid, drum].map((a) => slide(X, a, a.x + d, a.y, (d / speed) * 1000));
  let on = true;
  (async () => { for (let i = 0; on; i++) { folk.forEach((a, k) => pose(X, a, (i + k) % 2 ? "wave" : "wave2")); if (kid) pose(X, kid, drum.walking ? ["w0", "w1", "w2", "w3"][i % 4] : i % 2 ? "wave" : "wave2"); if (!(await X.C.wait(220))) return; } })().catch(() => {});
  await Promise.all([B.walk(end, speed), ...ahead, ...(kid ? [slide(X, kid, kid.x + d, kid.y, (d / speed) * 1000)] : [])]);
  fid.walking = drum.walking = false;
  await wait(X, 1500);
  stop();
  await wait(X, 1100); // the last note is gone before its players
  on = false;
  await vanish(X, [...B.all, drum, fid, ...(kid ? [kid] : []), ...folk]);
}

// --- the stream
async function stream(X) {
  const { P, w } = X, at = stageOn(w), later = P.later, S = sprites();
  const folk = (at.wide ? ["man", "woman", "child"] : ["man", "woman"]).map((k, i) => person(X, k, k === "child" ? "child" : "villager", at.folk[i]));
  const ground = (x) => X.x(x);
  let lads = [], B = null, man;
  // the villagers come in from the card's end, the farthest goer first
  const village = () => Promise.all(folk.map((a, i) => enter(X, a, w - 12, i * 450)));
  if (at.wide && !later) {
    // beat 1: the lads reach the bank and lower the harrow at the water's edge
    B = band4(X, Math.max(HALF + 2, at.harrow - 60), { state: "d4" });
    await B.level(2);
    B.stand();
    // the lads come in walking from the other end
    await Promise.all([village(), showUp(X, B.all, 400), B.walk(at.harrow, 30 * P.hurry)]);
    await wait(X, 400);
    await B.level(1, 700);
    await B.level(0, 700);
    man = B.man;
    await wait(X, 500);
    // beat 2: the fork into a lad's hand, and down into the water
    const taker = B.near[1];
    X.C.place(taker, taker.x, X.y);
    await go(X, taker, at.harrow + 38, "stand");

    pose(X, man, "forkR");
    await wait(X, 500);
    pose(X, taker, "forkGive");
    pose(X, man, "stand");
    await wait(X, 500);
    lads = [...B.far, ...B.near];
    pose(X, taker, "forkR");
    await Promise.all([...B.far.map((a, i) => go(X, a, Math.max(14, at.harrow - (i ? 2 : 30)), "stand", 3)), go(X, B.near[0], Math.max(14, at.harrow - 58))]);
    taker.forked = true;
    X.C.pose(B.harrow, 3, 1);
    front(B.harrow); front(taker); front(man);
  } else if (at.wide) {
    const B0 = thing(X, "harrow", at.harrow - 6, { frame: 3, up: 4 });
    lads = [person(X, "ladFar", "lad", Math.max(14, at.harrow - 44), { up: 6 }), person(X, "ladFar", "lad", at.harrow + 6, { up: 6 }), person(X, "ladP", "lad", Math.max(14, at.harrow - 66)), person(X, "lad", "lad", at.harrow + 22, { pose: "forkR" })];
    lads[3].forked = true;
    front(B0); front(lads[2]); front(lads[3]);
    man = person(X, "plo", "plo", at.man, { state: "wet", wade: P.deep, up: -2 });
    const back = Math.max(14, at.harrow - 66) - 14;
    await Promise.all([village(), showUp(X, [B0]), ...[...lads, man].map((a) => enter(X, a, a.x - X.x(0) - back, 0, a.forked ? ["forkW0", "forkR"] : null))]);
  } else {
    man = person(X, "plo", "plo", later ? at.man : at.left - 4, { state: later ? "wet" : "d4", wade: later ? P.deep : 0, up: later ? -2 : 0 });
    await Promise.all([village(), enter(X, man, 12)]);
  }
  if (!later) {
    man.speed = 22;
    const y0 = man.y;
    if (y0 !== X.y) { X.C.cycle(man, WALK, 4, 500, 1); await slide(X, man, ground(at.left - 2), X.y, 700); }
    await go(X, man, at.left + 4, "stand", -2);
    restate(X, man, "d4", P.deep);
    if (at.wide) goWith(X, lads[3], at.harrow + 22, "forkW0", "forkR").catch(() => {}); // the lad with the fork makes room for him to come out
    await wait(X, 600);
    // the bindings, one by one, laid on the water; they float away
    const steps = [["d3", "takeOff", "layR", "layRE", 14, 26], ["d2", "takeOff", "layL", "layLE", -18, -28], ["d1", "takeOff", "layR", "layRE", 14, 44], ["d0", "takeOffH", "layL", "layLE", -18, -12]];
    const floats = [];
    for (const [next, off, lay, empty, hx, drift] of steps) {
      pose(X, man, off);
      await wait(X, 450);
      restate(X, man, next);
      pose(X, man, lay);
      await wait(X, 650);
      const pl = X.C.actor(S.plait, "float");
      const px0 = man.x + hx + Math.sign(hx) * 8, py = X.y + 1; // low on the water, clear of his legs
      X.C.place(pl, px0, py, 1);
      pose(X, man, empty);
      const end = Math.max(ground(at.left + 12), Math.min(ground(at.left + at.width - 12), man.x + drift + Math.sign(drift) * 16));
      floats.push(X.C.move(pl.el, [X.C.at(pl, px0, py), X.C.at(pl, end, py + 2), X.C.at(pl, end, py)], 4200, "ease-out").then((ok) => ok && X.C.move(pl.el, [{ opacity: 1 }, { opacity: 0 }], 1800, "linear", 900)));
      await wait(X, 550);
      pose(X, man, "stand");
      await wait(X, 300);
    }
    restate(X, man, "d0");
  }
  restate(X, man, "wet");
  // beat 3 (and 4): off with the hat, dipped full, swung once
  const throwAt = async (targets, dir, react) => {
    pose(X, man, "takeOffH"); // his hands to the hat, and off it comes
    await wait(X, 350);
    pose(X, man, "hatHold");
    await wait(X, 600);
    pose(X, man, "dip");
    await wait(X, 1000);
    pose(X, man, "full");
    await wait(X, 700);
    pose(X, man, dir > 0 ? "swingBack" : "swingBackL");
    await wait(X, 500);
    pose(X, man, dir > 0 ? "swing" : "swingL");
    const from = { x: man.x + dir * 24, y: X.y - 40 };
    const bend = P.wind ? -34 : 0;
    // to shoulders and hands, never a face: low on who ducks, and low and beside a child
    const tos = [];
    targets.forEach((a) => (a.kind === "child" ? [[-16, 12], [16, 12]] : P.hot ? [[-10, 22], [10, 20]] : [[-12, 12], [10, 8]]).forEach(([d, up]) => tos.push({ x: a.x + d * dir + bend, y: X.y - up })));
    fan(X, "drop", from, tos, 34, 900);
    await wait(X, 550);
    react();
    if (P.rain) targets.forEach((a, k) => fan(X, "drop", { x: a.x + (k % 2 ? 14 : -14), y: X.y - 14 }, [{ x: a.x + (k % 2 ? 20 : -20), y: X.y - 2 }], 0, 900)); // it runs off the hoods
    await wait(X, 1600);
    pose(X, man, "hatHold");
  };
  pose(X, man, "stand");
  const kid = folk.find((a) => a.el.dataset.sfActor === "child");
  await throwAt(folk, 1, () => {
    folk.forEach((a) => {
      if (a === kid) pose(X, a, P.hot ? "wide" : "reach");
      else pose(X, a, P.hot ? "reach" : "duck");
    });
    if (P.hot) folk.forEach((a) => slide(X, a, a.x - 10, a.y, 400).catch(() => {}));
  });
  await wait(X, 400);
  folk.forEach((a) => pose(X, a, a === kid ? "reach" : "hands"));
  if (at.wide && P.throws > 1) {
    await throwAt(lads, -1, () => lads.forEach((a) => pose(X, a, a.forked ? "forkR" : "duck")));
    lads.forEach((a) => pose(X, a, a.forked ? "forkR" : "stand"));
  } else if (P.throws > 1) await throwAt(folk, 1, () => folk.forEach((a) => pose(X, a, "duck")));
  folk.forEach((a) => pose(X, a, "stand"));
  diaryMark(X.D, "dipped");
  // beat 5: out of the water, the wet hat on, water down his face
  man.speed = 20;
  await go(X, man, at.left + 4);
  restate(X, man, "wet", 0);
  await go(X, man, at.wide ? at.left + 6 : at.left - 10, "stand", 0);
  pose(X, man, "putOn");
  await wait(X, 700);
  for (let i = 0; i < 6; i++) {
    pose(X, man, i % 2 ? "face2" : "face1");
    if (i % 2 === 0) fan(X, "drop", { x: man.x + 12, y: X.y - 34 }, [{ x: man.x + 16, y: X.y - 4 }], 0, 600);
    await wait(X, 450);
  }
  await wait(X, 600);
  await Promise.all(X.C.actors.filter((a) => +getComputedStyle(a.el).opacity > 0.1).map((a) => fade(X, a, 1, 0)));
}

// the barn stands over the card behind it: see-through, so that the words there stay readable
const barn = (X, x, o) => { const a = thing(X, "wall", x, o); a.el.fl.style.opacity = "0.55"; return a; };

// --- the yard at night
async function yard(X) {
  const { P, w } = X;
  const wx = Math.min(w - 58, 300);
  const wall = barn(X, wx, {}), lean = thing(X, "lean", wx, { frame: P.wet ? 1 : 0 });
  const hay = thing(X, "hay", 40, {}), cat = thing(X, "cat", 40, { up: 58, frame: 0 });
  if (P.glow) [hay, wall].forEach((a) => X.run.glow(a.el, 90, a.w / 2, a.h / 2));
  await showUp(X, [wall, lean, hay, cat], 800);
  await wait(X, 2200);
  X.C.pose(cat, 1, 1);
  await wait(X, 1700);
  X.C.pose(cat, 2, 1);
  await wait(X, 1700);
  X.C.pose(cat, 0, 1);
  await wait(X, 900);
  X.C.pose(cat, 3, 1);
  await wait(X, 2600);
  await vanish(X, [wall, lean, hay, cat], 800);
}

// --- dawn: the girls plait
async function plait(X) {
  const { w } = X, c = Math.round(Math.min(w / 2, 200));
  const bench = thing(X, "bench", c, {});
  const sheaf = thing(X, "sheaf", c, { up: 1 });
  const grow = thing(X, "grow", c + 8, { up: 9, name: "growing" });
  const g1 = person(X, "girl", "girl", c - 24, { pose: "plaitA" }), g2 = person(X, "girl2", "girl", c + 26, { pose: "plaitG0" });
  const done = thing(X, "plait", c - 34, { up: 5, name: "binding" });
  const all = [bench, sheaf, grow, g1, g2, done];
  await showUp(X, all, 900);
  for (let i = 0; i < 24; i++) {
    const n = Math.min(3, i >> 2);
    pose(X, g1, i % 2 ? "plaitA" : "plaitB");
    pose(X, g2, `plaitG${n}`);
    X.C.pose(grow, n, 1);
    await wait(X, 500);
  }
  await vanish(X, all, 800);
}

// --- morning: the search
async function search(X) {
  const { w } = X, roomy = w >= 300;
  const st = roomy ? { hay: 40, a: 92, door: 150, b: 172, barrel: 200, c: 220, nest: 250, d: 274 } : { hay: 34, a: 78, door: 114, b: 128, barrel: 150, c: 164, nest: 186, d: 204 };
  const gx = Math.max(st.d + 34, Math.min(w - 36, 330));
  const gate = thing(X, "gate", Math.min(w - 34, gx), {});
  const man = person(X, "plo", "plo", st.hay + 16, { state: "d0", pose: "back" });
  const hay = thing(X, "hay", st.hay, { frame: 1 });
  const doorA = thing(X, "door", st.door - 6, {});
  const nest = thing(X, "nest", st.nest, {});
  const door = w - 14, lads = [0, 1, 2, 3].map(() => person(X, "lad", "lad", door + 8, { speed: 60 }));
  const barrel = thing(X, "barrel", st.barrel - 4, {});
  await showUp(X, [gate, hay, doorA, nest, barrel]);
  man.el.style.opacity = "1";
  // beat 1: one after another in at the gate, then shouting
  await Promise.all(lads.map(async (a, i) => {
    await wait(X, i * 420);
    fade(X, a, 0, 1, 250).catch(() => {});
    await go(X, a, Math.min(w - 16, gx) - (3 - i) * 24);
  }));
  for (let i = 0; i < 6; i++) {
    lads.forEach((a) => pose(X, a, i % 2 ? "shout2" : "shout"));
    if (i % 2 === 0) lads.forEach((a) => marks(X, a, 10));
    await wait(X, 350);
  }
  // beats 2 and 3: behind the door, into the barrel, under the hen; the hay
  const [a, b, c, d] = lads;
  await Promise.all([go(X, a, st.a), go(X, b, st.b), go(X, c, st.c), go(X, d, st.d)]);
  pose(X, b, "lookL");
  pose(X, c, "barrel");
  front(barrel);
  pose(X, d, "lookL");
  await wait(X, 900);
  pose(X, d, "henDown");
  X.C.pose(nest, 1, 1);
  await wait(X, 800);
  pose(X, d, "henUp");
  await wait(X, 1200);
  pose(X, a, "point");
  marks(X, a, -18);
  await wait(X, 900);
  pose(X, d, "henDown");
  await wait(X, 600);
  X.C.pose(nest, 0, 1);
  pose(X, d, "stand");
  await wait(X, 900);
  // beat 4: two of them reach in and pull: he comes out backwards
  pose(X, b, "stand"); pose(X, c, "stand");
  const in0 = st.hay + 16, out = st.hay + 56;
  await Promise.all([go(X, a, in0 + 26, "reachL"), go(X, b, in0 + 36, "reachL")]);
  await wait(X, 800);
  // he comes out of the hay, his hat where its crown showed; both have him by the coat
  man.el.style.opacity = "0";
  front(man); front(b); front(a);
  X.C.pose(hay, 0, 1);
  pose(X, a, "grab"); pose(X, b, "grab");
  await fade(X, man, 0, 1, 250);
  X.C.cycle(man, at("plo", "back"), 1, 400, 1);
  await Promise.all([
    slide(X, man, X.x(out), X.y, 2200),
    slide(X, a, X.x(out + 26), X.y, 2200),
    slide(X, b, X.x(out + 36), X.y, 2200),
    go(X, c, Math.max(st.c, out + 90), "stand"),
    go(X, d, Math.max(st.d, out + 118), "stand"),
  ]);
  pose(X, a, "stand"); pose(X, b, "stand");
  await go(X, b, out + 66, "stand", 0);
  front(man);
  await wait(X, 500);
  pose(X, man, "laughHay");
  [a, b, c, d].forEach((l) => pose(X, l, "wave"));
  await wait(X, 1200);
  [a, b, c, d].forEach((l) => pose(X, l, "stand"));
  // beat 5 (a wide card): the hay brushed off, grain from the bag, the sweet loaf broken and shared
  if (w >= 260) {
    for (let i = 0; i < 4; i++) {
      pose(X, man, ["brush", "laughBits", "brushBits", "laugh"][i]); // what he brushes off is gone
      fan(X, "grain", { x: man.x + 2, y: X.y - 26 }, [{ x: man.x - 12 + i * 8, y: X.y - 2 }], 4, 500);
      await wait(X, 400);
    }
    restate(X, man, "d0");
    pose(X, man, "bag");
    await wait(X, 700);
    pose(X, man, "grain");
    await wait(X, 500);
    pose(X, man, "thrown");
    const tos = [a, b, c, d].flatMap((l) => [{ x: l.x - 6, y: X.y - 40 }, { x: l.x + 6, y: X.y - 30 }]);
    fan(X, "grain", { x: man.x + 22, y: X.y - 40 }, tos, 24, 800);
    await wait(X, 1300);
    pose(X, man, "bag");
    // the lads stand in a line, a hand's reach apart, and the pieces go from hand to hand
    const gap = Math.min(42, Math.floor((w - 18 - out) / 4)), line4 = [a, b, c, d];
    await Promise.all(line4.map((l, i) => go(X, l, out + gap * (i + 1))));
    pose(X, man, "loaf");
    await wait(X, 900);
    pose(X, man, "halves");
    await wait(X, 900);
    for (let t = 3; t >= 0; t--) {
      pose(X, man, "giveR");
      pose(X, line4[0], "takeL");
      await wait(X, 400);
      pose(X, man, t ? "halves" : "laugh");
      for (let j = 1; j <= t; j++) {
        pose(X, line4[j - 1], "takeR");
        pose(X, line4[j], "takeL");
        await wait(X, 300);
        pose(X, line4[j - 1], "stand");
      }
    }
    line4.forEach((l) => pose(X, l, "eat"));
    await wait(X, 1400);
  } else await wait(X, 1500);
  await vanish(X, [gate, hay, doorA, nest, barrel, man, ...lads]);
}

// --- later in the morning: he is decked
async function deck(X) {
  const { w } = X, roomy = w >= 290;
  const m = roomy ? 104 : 96, hx = Math.min(w - 40, m + 116);
  // the harrow lies flat on the ground beside them from the first moment, the fork stuck by it: nothing stands behind him
  const harrow = thing(X, "harrow", hx, { frame: 4 }), stake = thing(X, "stake", hx + 14, { up: 10 });
  const lL = person(X, "lad", "lad", m - 32), man = person(X, "plo", "plo", m, { state: "d0" });
  const lR = person(X, "lad", "lad", m + 32);
  const g1 = person(X, "girl", "girl", w - 14, { pose: "bundle", speed: 60 });
  const g2 = person(X, "girl2", "girl", 16, { pose: "bundle", speed: 44 });
  await showUp(X, [harrow, stake, man, lL, lR]);
  // the girls bring the bindings
  await Promise.all([g1, g2].map((g, i) => Promise.all([fade(X, g, 0, 1, 400), goWith(X, g, i ? m - 62 : m + 62, "bundleW0", "bundle")])));
  const take = async (l, side) => {
    pose(X, l, side > 0 ? "pickR" : "pickL");
    await wait(X, 500);
    pose(X, l, side > 0 ? "holdR" : "holdL");
    await wait(X, 500);
  };
  // he talks and laughs with them while he is decked
  await take(lR, 1);
  pose(X, lR, "tieHat");
  await wait(X, 1100);
  restate(X, man, "d1");
  pose(X, lR, "tieHatE");
  await wait(X, 600);
  await take(lR, 1);
  pose(X, lR, "tieChest");
  await wait(X, 1100);
  restate(X, man, "d2");
  pose(X, lR, "tieChestE");
  await wait(X, 600);
  pose(X, lR, "stand");
  // one arm at a time, the elbow bent
  pose(X, man, "armR");
  await take(lR, 1);
  pose(X, lR, "tieL");
  await wait(X, 1300);
  restate(X, man, "d3");
  pose(X, lR, "tieLE");
  await wait(X, 800);
  pose(X, lR, "stand");
  pose(X, man, "armL");
  await take(lL, -1);
  pose(X, lL, "tieR");
  await wait(X, 1300);
  restate(X, man, "d4");
  pose(X, lL, "tieRE");
  await wait(X, 800);
  pose(X, lL, "stand");
  pose(X, man, "laugh");
  await wait(X, 600);
  // the girls walk off, and he goes over to the harrow, steps on and takes the fork
  pose(X, man, "stand");
  const leave = async (a, x) => {
    const ms = (Math.abs(X.x(x) - a.x) / a.speed) * 1000, p = goWith(X, a, x, "bundleW0", "bundle");
    await wait(X, Math.max(0, ms - 500));
    await Promise.all([p, fade(X, a, 1, 0, 500)]); // gone at the card's end, still walking
  };
  await Promise.all([leave(g1, w - 14), leave(g2, 14)]);
  front(man);
  await Promise.all([go(X, man, hx - 28).then(() => go(X, man, hx, "stand", 6)), go(X, lL, hx - 44), go(X, lR, hx - 66 < m ? m : hx - 66)]);
  await wait(X, 300);
  pose(X, man, X.P.sitting ? "sit" : "deck");
  stake.el.style.opacity = "0";
  await wait(X, 2400);
  await vanish(X, [man, lL, lR, harrow]);
}

// --- afternoon, later: on foot to the dance
async function toDance(X) {
  const { w, P } = X, x0 = 16;
  const back = person(X, "lad", "lad", x0, { pose: "forkR" }), man = person(X, "plo", "plo", x0 + 32, { state: P.dipped ? "wet" : "d0" });
  const next = person(X, ladKey(X), "lad", x0 + 64), fid = person(X, "fiddler", "fiddler", x0 + 98), drum = person(X, "drummer", "drummer", x0 + 130);
  const all = [back, man, next, fid, drum], d = Math.max(0, w - x0 - 148);
  await showUp(X, all);
  const stop = plays(X, [fid, drum], 20000);
  const speed = Math.max(14, d / 10) * P.hurry, ms = Math.max(1, (d / speed) * 1000);
  fid.walking = drum.walking = true;
  let on = true;
  (async () => {
    for (let i = 0; on; i++) {
      pose(X, back, i % 2 ? "forkW0" : "forkW2");
      pose(X, man, ["w0", "w1", "w2", "w3"][i % 4]);
      pose(X, next, i % 6 < 2 ? "shout2" : ["w0", "w1", "w2", "w3"][i % 4]);
      if (i % 6 === 0) marks(X, next, 12);
      if (!(await X.C.wait(250))) return;
    }
  })().catch(() => {});
  await Promise.all(all.map((a) => slide(X, a, a.x + d, a.y, ms)));
  // arrived: the feet are still, the music plays on a little
  on = false;
  fid.walking = drum.walking = false;
  await wait(X, 50);
  pose(X, back, "forkR"); pose(X, man, "stand"); pose(X, next, "shout");
  await wait(X, 1600);
  stop();
  await wait(X, 1100);
  await vanish(X, all);
}

// --- dusk: the ring dance
async function dance(X) {
  const { w, P } = X, roomy = w >= 300;
  const c = roomy ? 176 : 84, R = roomy ? 64 : 48;
  const inside = (x, half) => Math.min(x, w - half);
  const wall = barn(X, inside(c + R + 44, 58), { frame: P.eaves ? 1 : 0, up: 8 }), flat = thing(X, "harrow", inside(c + R + 52, 38), { frame: 4, up: 6 }), fork = thing(X, "fork", inside(c + R + 74, 14), { up: 8 });
  // the harrow lies flat by the wall: nothing with cross bars stands behind the dancers
  const scenery = w >= 200 ? [wall, flat, fork] : [];
  const who = roomy ? ["girl", "lad", "plo", "girl2", "ladP"] : ["girl", "plo", "girl2", "ladP"];
  const ring = who.map((k, i) => (k === "plo" ? person(X, "plo", "plo", c, { state: "open" }) : person(X, k, k.startsWith("girl") ? "girl" : "lad", c)));
  const fid = roomy ? person(X, "fiddler", "fiddler", c - R - 44) : null;
  const drum = roomy && c - R - 74 > 12 ? person(X, "drummer", "drummer", c - R - 74) : null;
  const place = (turn) => {
    const at = ring.map((a, i) => { const t = (i / ring.length) * 2 * Math.PI + turn; return { a, x: X.x(c + Math.cos(t) * R), depth: Math.sin(t) }; });
    return at.map((p) => ({ ...p, y: X.y - Math.round((1 - p.depth) * 8) }));
  };
  const order = (list) => [...list].sort((p, q) => p.depth - q.depth).forEach((p) => front(p.a));
  const first = place(0);
  first.forEach((p) => X.C.place(p.a, p.x, p.y));
  order(first);
  const music = [fid, drum].filter(Boolean);
  await showUp(X, [...scenery, ...ring, ...music]);
  const stop = plays(X, music, 30000);
  // four steps one way, four back
  let turn = 0;
  for (let i = 0; i < 24; i++) {
    const dir = Math.floor(i / 4) % 2 ? -1 : 1;
    turn += (dir * Math.PI) / 12;
    const next = place(turn);
    ring.forEach((a, k) => pose(X, a, (a.kind === "plo" ? ["turn1", "turn2", "turn3", "turn2"] : ["dance1", "dance2", "dance3", "dance2"])[(i + k) % 4]));
    order(next);
    await Promise.all(next.map((p) => slide(X, p.a, p.x, p.y, 480)));
  }
  stop();
  await vanish(X, [...scenery, ...ring, ...music]);
}

// --- the walk along the bottom of the screen
async function walk(X) {
  const { P, C } = X, vw = innerWidth, y = innerHeight - 2;
  X.y = y;
  X.x = (v) => v;
  const speed = Math.max(40, vw / 14) * P.hurry;
  const across = (list, from, to) => Promise.all(list.map((a) => slide(X, a, a.x + (to - from), a.y, ((to - from) / speed) * 1000)));
  const stepping = (list) => {
    let on = true;
    (async () => { for (let i = 0; on; i++) { list.forEach(([a, names]) => pose(X, a, names[i % names.length])); if (!(await C.wait(220))) return; } })().catch(() => {});
    return () => { on = false; };
  };
  const steps = ["w0", "w1", "w2", "w3"], mid = Math.round(vw / 2);
  if (P.walk === "cat") {
    const cat = thing(X, "cat", -30, {});
    cat.el.style.opacity = "1";
    let on = true;
    (async () => { for (let i = 0; on; i++) { C.pose(cat, i % 2 ? 4 : 1, 1); if (!(await C.wait(220))) return; } })().catch(() => {});
    await $$(slide(X, cat, vw + 30, y, ((vw + 60) / speed) * 1000));
    on = false;
    return;
  }
  if (P.walk === "carried") {
    const start = -HALF - 10;
    const B = band4(X, start, { two: true, state: "d4", sit: true });
    await B.level(2);
    pose(X, B.man, "sit");
    B.all.forEach((a) => (a.el.style.opacity = "1"));
    await B.walk(mid, speed);
    await wait(X, 600);
    pose(X, B.man, "sitFree");
    await wait(X, 600);
    pose(X, B.man, "sitGrain");
    await wait(X, 900);
    pose(X, B.man, "sitThrow");
    fan(X, "grain", { x: B.man.x + 22, y: B.man.y - 34 }, Array.from({ length: 10 }, (_, i) => ({ x: B.man.x - 50 + i * 14, y: y - 4 - (i % 3) * 6 })), 40, 900);
    await wait(X, 1500);
    pose(X, B.man, "sit");
    await wait(X, 500);
    await B.walk(vw + HALF + 30, speed);
    return;
  }
  let list, names;
  if (P.walk === "girls") {
    list = [person(X, "girl", "girl", -60, { pose: "bundle" }), person(X, "girl2", "girl", -20, { pose: "bundle" })];
    names = [["bundleW0", "bundle", "bundleW2", "bundle"], ["bundleW2", "bundle", "bundleW0", "bundle"]];
  } else if (P.walk === "empty") {
    const far = person(X, "ladFar", "lad", -124, { pose: "carryHiR" }), harrow = thing(X, "harrow", -84, { up: 14, frame: P.snow ? 2 : 0 }), near = person(X, "lad", "lad", -42, { pose: "carryHiL" });
    list = [far, near, harrow];
    names = [["carryHiR", "carryHiRa", "carryHiR", "carryHiRb"], ["carryHiLa", "carryHiL", "carryHiLb", "carryHiL"]];
  } else {
    list = [person(X, "lad", "lad", -90), person(X, "plo", "plo", -55, { state: "wet" }), person(X, ladKey(X), "lad", -20)];
    names = [steps, steps, steps];
  }
  list.forEach((a) => (a.el.style.opacity = "1"));
  const stop = stepping(list.slice(0, names.length).map((a, i) => [a, names[i]]));
  await across(list, 0, mid);
  stop();
  if (P.walk === "empty") { // looking about for him
    for (const p of ["lookL", "stand", "lookL", "stand"]) { pose(X, list[0], p); pose(X, list[1], p === "lookL" ? "stand" : "lookL"); await wait(X, 600); }
    pose(X, list[0], "carryHiR"); pose(X, list[1], "carryHiL");
  }
  const again = stepping(list.slice(0, names.length).map((a, i) => [a, names[i]]));
  await across(list, mid, vw + 140);
  again();
}

const PLAY = { yard, plait, search, deck, carry, stream, "to-the-dance": toDance, dance };

// The stream stays on one card for the window.
function streamOn(run, ctx) {
  const st = run.pl || (run.pl = { els: new Set() });
  const P = planOf(ctx);
  if (st.d && !st.d.dead) {
    const d = st.d.data;
    if (d.ice !== P.ice || d.dark !== P.dark) { d.ice = P.ice; d.dark = P.dark; DECOR.redraw(st.d); }
    return st;
  }
  const cards = DECOR.forPass(run.owner);
  const wide = cards.filter((c) => c.width >= 300), narrow = cards.filter((c) => c.width >= 200);
  const pool = blankFirst(byTop(wide.length ? wide : narrow), { w: 120, up: 12 });
  if (!pool.length) return st;
  st.el = pool[pool.length > 1 ? 1 : 0].el;
  st.d = run.decorate({
    id: STREAM_DECOR.id, zone: "top", h: 12, inset: 0, sink: 2,
    data: { ice: P.ice, dark: P.dark },
    pick: (cs) => cs.filter((c) => c.el === st.el),
    draw: (box) => {
      const sp = sprites()[box.data.ice ? "ice" : box.data.dark ? "night" : "water"], at = stageOn(box.card.width);
      const x = box.card.left + at.left - box.x;
      box.el.innerHTML = tilesHtml(sp, 0, at.width, x, box.h - sp.h);
      cycleTiles(box.el.firstChild, sp, 0, 4, 1600);
    },
    grow: fadeIn, leave: fadeOut,
  });
  return st;
}
// The card for a scene: the stream's card for the stream, another one for the rest where there is one.
function cardFor(run, scene, st) {
  const cards = DECOR.forPass(run.owner);
  if (scene === "stream") return cards.find((c) => c.el === st.el) || null;
  let pool = cards.filter((c) => c.width >= MIN[scene]);
  const away = pool.filter((c) => c.el !== st.el);
  if (away.length) pool = away;
  if (!pool.length) return null;
  const tall = pool.filter((c) => c.room >= (scene === "carry" ? 96 : 70));
  const from = tall.length ? tall : pool;
  // a card's name is at its top: the taller the card right above, the farther the name is from the
  // figures; above the first card there may be something low (a row of tiles)
  const reach = (c) => {
    const over = cards.find((o) => o.top + o.height <= c.top + 2 && c.top - o.top - o.height < 24 && o.left < c.left + c.width && o.left + o.width > c.left);
    return over ? Math.min(120, c.top - over.top) : 60;
  };
  return blankFirst(byTop(from).sort((a, b) => b.width - a.width), { w: 200, up: scene === "carry" ? 96 : 60 }).sort((a, b) => reach(b) - reach(a))[0] || null;
}

async function plugarul(run, ctx) {
  if (!(await run.settle(1200))) return;
  const D = diaryOf(run, "plRec", { n: {} });
  const key = `${ctx.phase}:${ctx.rising}`, n = D.n[key] || 0;
  const P = planOf(ctx, D.st, n);
  const st = streamOn(run, ctx);
  let card = cardFor(run, P.scene, st);
  if (card && card.width < MIN[P.scene]) card = null;
  D.n[key] = n + 1;
  const ok = await castPass(run, { legs: card ? [cardLeg(card, 1, 10)] : null, speed: 40, cycle: 520, stand: STAND }, async (C) => {
    const X = { run, ctx, P, D, C, card, w: card ? card.width : innerWidth };
    if (card) {
      X.y = card.top - (card.cap ? 2 : 0);
      X.x = (v) => card.left + v;
      X.low = card.room < 96;
      await PLAY[P.scene](X);
    } else await walk(X);
    return true;
  });
  if (ok) await run.sleep(600);
}

defineSeason({
  id: "plugarul-ro",
  name: "Plugarul",
  since: "0.3.7",
  cultures: ["romania"],
  date: DATE.orthodoxEaster(1),
  region: "Transilvania",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: plugarul,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the Ploughman", select: '[data-sf-actor="plo"]' },
  },
  internals: { ART, PL_PAL, POSES, SETS, STATES, STORY, sceneOf, sceneAt, planOf, stageOn, figure, MIN },
});

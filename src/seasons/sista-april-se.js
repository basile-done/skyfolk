// sista-april-se: Sista april in Uppsala (30 April; Uppland): home-built rafts over a weir in the morning, a crowd that lifts and puts on its white caps in the afternoon, a choir on the library steps, a bell in the evening
//
// The students' day. Each sequence is one scene: rafts (a bathtub, a bed and
// a sofa, in turn) on the river along the bottom of the screen; caps (the
// crowd on cards of different heights, all caps up in one moment); choir
// (four on three pale steps); stroll (home in twos and threes); bell (the
// bell in its frame, then the song); and build, in the small hours, a man
// trying the bed he is building and falling asleep on it. No umbrellas: in
// rain everyone wears a hood.

// ---- art
const SA_PAL = {
  ...PAL, s: "#f3c39c", k: "#2a2222", m: "#a8453a", n: "#ffffff", N: "#a9bfdc",
  1: "#c14a40", A: "#98362f", 2: "#56708a", B: "#43596f", 3: "#4f8055", C: "#3d6542", 4: "#3f6ea8", D: "#305786",
  5: "#8b9099", E: "#6e737c", 6: "#7d5080", F: "#633e66", 7: "#8a6244", G: "#6c4b33", 8: "#c89a38", H: "#a27b27", 9: "#3b8a89", I: "#2d6d6c",
  r: "#cc5227", j: "#3a2a24", f: "#e2bb58", g: "#d8dbe0", h: "#7a4d2d", L: "#3b3d4a", J: "#6c5a45", a: "#4a3426",
  W: "#f8f8f3", K: "#23232c", y: "#e3d494",
  T: "#f0f3f6", t: "#bcc8d4", Q: "#b0804e", q: "#7a5230", V: "#4f9c5b", v: "#37774a", Z: "#c25a72", z: "#94405a", S: "#f4f0e2", x: "#cfc7ae",
  U: "#3f7fc4", u: "#74ade4", M: "#5f9c46", P: "#447a34", b: "#d3a93c", c: "#96701f", e: "#e6e2d6", X: "#b6b0a0", R: "#46566f", O: "#d0e0f4",
};

// A person, 30 × 32. Head from row y0 (11, a short one lower), shoes on the
// last row. k: P coat letter, p sleeve, hair, legs L, style, dy (shorter).
const SLEEVE = { 1: "A", 2: "B", 3: "C", 4: "D", 5: "E", 6: "F", 7: "G", 8: "H", 9: "I" };
const WHO = {
  oldm: { c: "5", N: "g", L: "L", beard: 1, yellow: 1 },
  oma: { c: "6", N: "g", L: "L", bun: 1, skirt: 1 },
  mid: { c: "7", N: "j", L: "J" },
  young: { c: "1", N: "f", L: "L", long: 1, skirt: 1, dy: 2 },
  stuA: { c: "4", N: "j", L: "J" },
  stuB: { c: "3", N: "h", L: "L", long: 1 },
  stuC: { c: "8", N: "r", L: "J" },
  sisA: { c: "4", N: "r", L: "L", plait: 1 }, sisB: { c: "3", N: "r", L: "L", plait: 1 },
  longm: { c: "9", N: "h", L: "J", dy: -3, thin: 1 }, shortm: { c: "8", N: "j", L: "L", dy: 3, round: 1 },
  curls: { c: "1", N: "j", L: "L", curls: 1 }, stache: { c: "2", N: "h", L: "J", stache: 1 },
};
const CROWD = ["oldm", "oma", "mid", "young", "stuA", "stuB", "stuC"];
// arm paths from the right shoulder; the left arm is mirrored
const ARM = {
  down: [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [1, 5]],
  hip: [[1, 0], [1, 1], [2, 2], [2, 3], [2, 4]],
  chest: [[1, 1], [1, 2], [0, 3], [-1, 3], [-2, 3]],
  mid: [[1, 0], [2, 0], [3, 0], [4, -1], [4, -2]],
  up: [[1, 0], [2, -2], [3, -4], [3, -6], [3, -8], [3, -9]],
  upIn: [[1, 0], [2, -2], [2, -4], [1, -6], [1, -8], [1, -9]],
  early: [[1, 0], [2, -2], [3, -4], [4, -6], [5, -7]],
  half: [[1, 0], [2, 0], [3, 0], [4, 0], [5, -1]],
  pull: [[1, 0], [2, 0], [3, -1], [4, -2], [5, -3], [6, -3]],
  above: [[1, 0], [2, -2], [2, -4], [2, -6], [2, -8], [1, -10]],
  peak: [[1, 0], [2, -1], [2, -3], [1, -5], [0, -6]],
  out: [[1, 0], [2, 0], [3, 0], [4, -1], [5, -1], [6, -1]],
  head: [[1, 0], [2, -1], [3, -3], [4, -4], [5, -5], [6, -6]],
  wave1: [[1, 0], [2, -1], [3, -3], [3, -5], [3, -7]],
  wave2: [[1, 0], [2, -1], [4, -2], [5, -4], [6, -6]],
  clapOut: [[1, 0], [3, 0], [5, -1], [5, -4]],
  clapIn: [[1, 0], [2, 0], [1, -2], [-1, -2], [-2, -2]],
  cheer: [[1, 0], [3, -1], [5, -3], [5, -5], [6, -7]],
  pour: [[1, 0], [3, -1], [5, -2], [6, -3], [7, -5]],
  rest: [[0, 1], [0, 2], [-1, 4], [-2, 5]],
  // her hand on his upper arm
  lay: [[1, 0], [2, 1], [4, 2], [6, 3], [8, 3]],
  // the hand on a blanket's edge, and the two ends of a soft hammer stroke
  tuck: [[1, 0], [3, 1], [5, 2], [7, 3]], tapHi: [[1, 0], [2, 1], [3, 2], [4, 2], [5, 2]], tapLo: [[1, 0], [2, 2], [3, 3], [4, 4], [5, 5]],
};
const armEnd = (path, side, dy) => { const [x, y] = path[path.length - 1]; return [side > 0 ? 18 + x : 11 - x, 19 + dy + y]; };
function arm(g, path, side, dy, k) {
  const [P] = pen(g), at = ([x, y]) => [side > 0 ? 18 + x : 11 - x, 19 + dy + y];
  // two pixels thick, without a gap between the points; a short sleeve ends at the second
  path.slice(1).forEach((p, i) => {
    const [x0, y0] = at(path[i]), [x1, y1] = at(p), c = k.hot && i >= 1 ? "s" : SLEEVE[k.c], steep = Math.abs(y1 - y0) >= Math.abs(x1 - x0);
    line(g, x0, y0, x1, y1, c);
    line(g, x0 - (steep ? side : 0), y0 + (steep ? 0 : 1), x1 - (steep ? side : 0), y1 + (steep ? 0 : 1), c);
  });
  const [x, y] = at(path[path.length - 1]);
  P(x, y, "s"); P(x - side, y, "s");
}
// a cap, 9 × 5, its middle at (cx, its top row y); c: white or yellowed
function capAt(g, cx, y, yellow, peak = 0) {
  const [, H] = pen(g), w = yellow ? "y" : "W";
  H(cx - 2, cx + 2, y, w); H(cx - 4, cx + 4, y + 1, w); H(cx - 4, cx + 4, y + 2, w);
  // one row of blue-grey for band and peak, narrower than the crown (forward from the side): skin stays between it and the eyes
  H(cx - 3, cx + (peak > 0 ? 5 : 3), y + 3, "R");
}
// The head, facing out (side 0) or to the right (1). o: hood, eyes ("shut",
// "up"), mouth ("o", "sing"), lean (px to the left).
function head(g, k, dy, side, o) {
  const [P, H, V] = pen(g), y = 11 + dy, l = -(o.lean || 0), x0 = (side ? 12 : 11) + l;
  if (o.hood) { const c = SLEEVE[k.c]; H(x0, x0 + 7, y - 1, c); H(x0 - 1, x0 + 8, y, c); V(x0 - 1, y, y + 7, c); V(x0, y, y + 7, c); if (!side) { V(x0 + 7, y, y + 7, c); V(x0 + 8, y, y + 7, c); } else V(x0 + 1, y, y + 7, c); }
  if (side) {
    H(x0 + 2, x0 + 6, y, k.N); H(x0 + 1, x0 + 6, y + 1, k.N);
    for (let r = 1; r <= 6; r++) H(x0 + 2, x0 + 6, y + r, "s");
    H(x0 + 3, x0 + 6, y + 1, k.N);
    if (!o.hood) V(x0 + 1, y + 1, y + 4, k.N); V(x0 + 2, y + 1, y + 3, k.N);
    P(x0 + 5, y + (o.eyes === "up" ? 2 : 3), "k"); if (o.eyes === "shut") P(x0 + 4, y + 3, "k");
    if (o.mouth) { P(x0 + 6, y + 5, "m"); P(x0 + 6, y + 6, "m"); } else P(x0 + 6, y + 5, "m");
    P(x0 + 7, y + 4, "s");
  } else {
    H(x0 + 1, x0 + 6, y, k.N); H(x0, x0 + 7, y + 1, k.N);
    for (let r = 2; r <= 5; r++) H(x0 + 1, x0 + 6, y + r, "s");
    H(x0 + 2, x0 + 5, y + 6, "s");
    V(x0, y + 1, y + 3, k.N); V(x0 + 7, y + 1, y + 3, k.N);
    const ey = y + (o.eyes === "up" ? 2 : 3);
    if (o.eyes === "shut") { H(x0 + 1, x0 + 2, ey, "k"); H(x0 + 5, x0 + 6, ey, "k"); }
    else { P(x0 + 2, ey, "k"); P(x0 + 5, ey, "k"); }
    if (o.mouth === "sing") { H(x0 + 3, x0 + 4, y + 4, "m"); H(x0 + 3, x0 + 4, y + 5, "k"); H(x0 + 3, x0 + 4, y + 6, "m"); }
    else if (o.mouth) { H(x0 + 3, x0 + 4, y + 5, "m"); H(x0 + 3, x0 + 4, y + 6, "m"); }
    else H(x0 + 3, x0 + 4, y + 5, "m");
    if (k.long && !o.hood) { V(x0, y + 1, y + 8, k.N); V(x0 + 7, y + 1, y + 8, k.N); }
  }
  if (k.plait && !o.hood) { for (let r = 3; r <= 10; r++) { P(x0 - (r % 2), y + r, k.N); if (!side) P(x0 + 7 + (r % 2), y + r, k.N); } }
  if (k.plait && o.hood) for (let r = 7; r <= 11; r++) P(x0 + (r % 2), y + r, k.N);
  if (k.curls && !o.hood) for (const [a, b] of side ? [[0, 1], [0, 3], [0, 5], [1, 0], [2, -1], [4, -1], [6, 0]] : [[-1, 2], [-1, 4], [-1, 6], [8, 2], [8, 4], [8, 6], [1, -1], [3, -1], [5, -1], [0, 0], [7, 0]]) P(x0 + a, y + b, k.N);
  if (k.bun && !o.hood) H(x0 + (side ? 0 : 3), x0 + (side ? 2 : 4), y - 1, k.N);
  if (k.beard) {
    if (side) { H(x0 + 3, x0 + 7, y + 6, "g"); H(x0 + 3, x0 + 7, y + 7, "g"); H(x0 + 4, x0 + 6, y + 8, "g"); }
    else { V(x0 + 1, y + 4, y + 6, "g"); V(x0 + 6, y + 4, y + 6, "g"); P(x0 + 2, y + 6, "g"); P(x0 + 5, y + 6, "g"); H(x0 + 1, x0 + 6, y + 7, "g"); H(x0 + 2, x0 + 5, y + 8, "g"); if (!o.mouth) H(x0 + 3, x0 + 4, y + 6, "g"); }
  }
  if (k.stache) { if (side) { H(x0 + 5, x0 + 8, y + 4, "j"); P(x0 + 8, y + 3, "j"); } else { H(x0 + 1, x0 + 6, y + 4, "j"); P(x0, y + 3, "j"); P(x0 + 7, y + 3, "j"); } }
}
// The body from the front. o: l / r (arm names), cap: null | "hip" | "up" |
// "upIn" | "early" | "half" | "mid" | "above" | "chest" | "on" | "eyes";
// hold: a second cap in the left hand; eyes, mouth, lean.
function front(k, o = {}) {
  const g = grid(30, 32), [P, H, V] = pen(g), dy = k.dy || 0, c = k.c;
  const onHead = o.cap === "on" || o.cap === "eyes";
  for (const x of [12, 16]) { V(x, 25, 30, k.L); V(x + 1, 25, 30, k.L); }
  H(11, 13, 31, "a"); H(16, 18, 31, "a");
  for (let y = 18 + dy; y <= 25; y++) H(k.thin ? 12 : 11, k.thin ? 17 : 18, y, c);
  if (k.round) for (let y = 20 + dy; y <= 25; y++) H(10, 19, y, c);
  if (o.hood) for (let y = 25; y <= 27; y++) H(11, 18, y, c);
  if (k.skirt && !o.hood) { for (let y = 24; y <= 27; y++) H(10, 19, y, k.L); }
  V(15, 19 + dy, 24, SLEEVE[c]);
  head(g, k, dy, 0, o);
  if (onHead) capAt(g, 15, 9 + dy + (o.cap === "eyes" ? 2 : 0) - (o.hood ? 1 : 0), k.yellow);
  const r = o.r || "down", l = o.l || "down";
  arm(g, ARM[r], 1, dy, { c, hot: o.hot }); arm(g, ARM[l], -1, dy, { c, hot: o.hot });
  const [hx, hy] = armEnd(ARM[r], 1, dy), [lx, ly] = armEnd(ARM[l], -1, dy);
  const capHand = (x, y) => P(x, y, "s");
  if (o.cap === "hip") { capAt(g, hx + 2, hy - 2, k.yellow); capHand(hx, hy); }
  if (o.cap === "up" || o.cap === "upIn" || o.cap === "early" || o.cap === "half" || o.cap === "mid") { capAt(g, hx, hy - 4, k.yellow); capHand(hx, hy); }
  if (o.cap === "above") { capAt(g, hx - 3, hy - 3, k.yellow); capHand(hx, hy); }
  if (o.cap === "chest") { capAt(g, 15, 18 + dy, k.yellow); capHand(hx, hy); P(11, 21 + dy, "s"); }
  if (o.hold) { capAt(g, lx, ly - 3, o.hold === "y"); capHand(lx, ly); }
  if (onHead && (r === "peak")) capHand(hx, hy);
  return out(g);
}
// The body from the side, facing right. o: legs [a, b], r (arm), cap: null |
// "hip" | "on"; tool "hammerUp" | "hammerDown" | "plank"; eyes, mouth.
function sideOn(k, o = {}) {
  const g = grid(30, 32), [P, H, V] = pen(g), dy = k.dy || 0, c = k.c, [a, b] = o.legs || [0, 0];
  for (let y = 25; y <= 30; y++) { const t = (y - 25) / 5, A = Math.round(a * t), B = Math.round(b * t); H(12 + A, 13 + A, y, k.L); H(15 + B, 16 + B, y, k.L); }
  H(12 + a, 14 + a, 31, "a"); H(15 + b, 17 + b, 31, "a");
  for (let y = 18 + dy; y <= 25; y++) H(k.thin ? 13 : 12, k.thin ? 16 : 17, y, c);
  if (k.round) for (let y = 20 + dy; y <= 25; y++) H(11, 19, y, c);
  if (o.hood) for (let y = 25; y <= 27; y++) H(12, 17, y, c);
  if (k.skirt && !o.hood) for (let y = 24; y <= 27; y++) H(11, 18, y, k.L);
  // the other arm, behind: up on the far side
  if (o.l) ARM[o.l].slice(1).forEach(([x, y], i) => { const [x0, y0] = ARM[o.l][i], col = i === ARM[o.l].length - 2 ? "s" : SLEEVE[c]; line(g, 13 - x0, 19 + dy + y0, 13 - x, 19 + dy + y, col); line(g, 14 - x0, 19 + dy + y0, 14 - x, 19 + dy + y, col); });
  head(g, k, dy, 1, o);
  if (o.cap === "on") capAt(g, 16, 9 + dy - (o.hood ? 1 : 0), k.yellow, 1);
  const path = ARM[o.r || "down"], at = ([x, y]) => [15 + x, 19 + dy + y];
  path.slice(1).forEach((p, i) => { const col = o.hot && i >= 1 ? "s" : SLEEVE[c], [x0, y0] = at(path[i]), [x1, y1] = at(p); line(g, x0, y0, x1, y1, col); line(g, x0 - 1, y0, x1 - 1, y1, col); });
  { const [x, y] = at(path[path.length - 1]); P(x, y, "s"); }
  const [hx, hy] = at(path[path.length - 1]);
  if (o.cap === "hip") { capAt(g, hx + 3, hy - 2, k.yellow, 1); P(hx, hy, "s"); }
  if (o.tool === "hammerUp") { line(g, hx, hy, hx + 1, hy - 5, "q"); H(hx - 1, hx + 3, hy - 6, "E"); H(hx - 1, hx + 3, hy - 5, "E"); P(hx, hy, "s"); }
  if (o.tool === "hammerDown") { line(g, hx, hy, hx + 5, hy, "q"); V(hx + 6, hy - 2, hy + 2, "E"); V(hx + 7, hy - 2, hy + 2, "E"); P(hx, hy, "s"); }
  if (o.tool === "plank") { H(hx - 1, hx + 10, hy + 1, "Q"); H(hx - 1, hx + 10, hy + 2, "q"); P(hx, hy, "s"); }
  return out(g);
}
const W4 = [[-2, 2], [0, 0], [2, -2], [0, 0]];
// the crowd's frames, by name: from the front, then from the side
const FRONT = {
  hip: { r: "hip", cap: "hip" }, chest: { r: "chest", cap: "chest", eyes: "shut", mouth: "o" },
  look: { r: "hip", cap: "hip", eyes: "up" }, early: { r: "early", cap: "early", eyes: "up", mouth: "o" }, half: { r: "half", cap: "half", eyes: "up" },
  pull: { r: "hip", cap: "hip", l: "head" }, mid: { r: "mid", cap: "mid" },
  up: { r: "up", cap: "up", eyes: "up", mouth: "o" }, upIn: { r: "upIn", cap: "upIn", eyes: "up", mouth: "o" },
  above: { r: "above", cap: "above" }, put: { r: "peak", cap: "on" }, on: { cap: "on" },
  eyes: { cap: "eyes" }, eyesPut: { r: "peak", cap: "eyes" },
  wave1: { cap: "on", l: "wave1", mouth: "o" }, wave2: { cap: "on", l: "wave2", mouth: "o" },
  wait: { cap: "on", mouth: "o" }, sing: { cap: "on", mouth: "sing" }, touch: { cap: "on", l: "lay" }, straight: { cap: "on", l: "head" },
  tip: { cap: "on", r: "peak", lean: 2 }, catchW: { r: "up", cap: "up", l: "head", eyes: "up" }, catchG: { r: "up", cap: "up", l: "out", hold: "w" },
  lost: { r: "up", eyes: "up", mouth: "o" }, give: { r: "up", cap: "up", l: "out", hold: "w" }, lostOut: { r: "out" }, take: { r: "out", cap: "mid" },
  holdWave1: { r: "peak", cap: "on", l: "wave1" }, holdWave2: { r: "peak", cap: "on", l: "wave2" }, holdSing: { r: "peak", cap: "on", mouth: "sing" },
  plain: {}, plainW1: { l: "wave1", mouth: "o" }, plainW2: { l: "wave2", mouth: "o" }, clapA: { l: "clapOut", r: "clapOut", mouth: "o" }, clapB: { l: "clapIn", r: "clapIn", mouth: "o" }, plainTouch: { l: "pull" },
};
const SIDE = {
  ...Object.fromEntries(W4.map((legs, i) => [`hipW${i}`, { legs, r: "hip", cap: "hip" }])),
  ...Object.fromEntries(W4.map((legs, i) => [`onW${i}`, { legs, cap: "on" }])),
  ...Object.fromEntries(W4.map((legs, i) => [`holdW${i}`, { legs, cap: "on", r: "peak" }])),
  ...Object.fromEntries(W4.map((legs, i) => [`plainW${i}s`, { legs }])),
  hipS: { r: "hip", cap: "hip" }, onS: { cap: "on" }, holdS: { cap: "on", r: "peak" }, plainS: {},
};
const NAMES = [...Object.keys(FRONT), ...Object.keys(SIDE)];
const F = Object.fromEntries(NAMES.map((n, i) => [n, i]));
const person = (who, v) => {
  const k = WHO[who], w = { hood: v === "hood", hot: v === "hot" };
  return [...Object.values(FRONT).map((o) => front(k, { ...o, ...w })), ...Object.values(SIDE).map((o) => sideOn(k, { ...o, ...w }))];
};
// Snow on whatever is on top: white, with a blue-grey edge above it, on the
// outlined grid, five rows under the figure's top at most.
const snowOn = (frames) => frames.map((f) => {
  const g = grid(f[0].length + 2, f.length + 2);
  const top = f.findIndex((r) => /[^.]/.test(r));
  for (let x = 0; x < f[0].length; x++) {
    let y = 0;
    while (y < f.length && f[y][x] === ".") y++;
    if (y >= f.length || y - top > 5) continue;
    g[y + 1][x + 1] = "n";
    g[y][x + 1] = "N";
  }
  return out(g);
});

// The builders (the long thin man, the short round one), from the side: 0-3
// walk, 4 stand, 5 the hammer up, 6 down, 7 the plank held, looking away with
// eyes shut, 8 sat, 9 lying, 10 the blanket to the hips, 11 to the chin,
// 12 a hand on the blanket's edge, 13-15 the blanket on its way up, 16 17 a
// soft stroke of the hammer. from: the blanket's upper end (0: none); at the
// hips the sleeper holds it himself.
function lying(k, from) {
  const g = grid(30, 32), [P, H, V] = pen(g), c = k.c;
  H(10, 21, 27, c); H(9, 21, 28, c); H(9, 21, 29, c); if (k.round) H(11, 19, 26, c);
  H(22, 26, 28, k.L); H(22, 26, 29, k.L); V(27, 27, 29, "a");
  H(3, 8, 24, k.N); H(2, 8, 25, k.N); for (let y = 25; y <= 29; y++) H(3, 8, y, "s"); V(2, 26, 29, k.N); H(3, 8, 24, k.N);
  H(6, 7, 26, "k"); P(8, 28, "m");
  if (from) {
    for (let y = 25; y <= 30; y++) H(from, 28, y, y === 25 ? "S" : y === 30 ? "z" : "Z");
    if (from < 17) H(from + 2, 19, 24, "Z");
    else { P(from, 25, "s"); P(from + 1, 24, "s"); }
  } else { H(12, 15, 26, SLEEVE[c]); P(16, 26, "s"); }
  return out(g);
}
const builder = (who, v) => {
  const k = WHO[who], w = { hood: v === "hood", hot: v === "hot" };
  return [
    ...W4.map((legs) => sideOn(k, { ...w, legs })), sideOn(k, w),
    sideOn(k, { ...w, r: "mid", tool: "hammerUp" }), sideOn(k, { ...w, r: "out", tool: "hammerDown" }),
    mirror(sideOn(k, { ...w, eyes: "shut", r: "hip" })).map((row, y) => (y < 18 + (k.dy || 0) ? row : sideOn(k, { ...w, r: "half", tool: "plank" })[y])),
    sideOn(k, { ...w, legs: [6, 7], r: "rest" }), lying(k, 0), lying(k, 17), lying(k, 9), sideOn(k, { ...w, r: "tuck" }), lying(k, 15), lying(k, 13), lying(k, 11),
    sideOn(k, { ...w, r: "tapHi", tool: "hammerDown" }), sideOn(k, { ...w, r: "tapLo", tool: "hammerDown" }),
  ];
};
const BF = { stand: 4, hUp: 5, hDown: 6, plank: 7, sit: 8, lie: 9, hips: 10, chin: 11, reach: 12, tuck: [13, 14, 15], tapHi: 16, tapLo: 17 };

// ---- the rafts, 52 × 44, travelling right; the water hides the last rows
const RW = 52, RH = 44;
const cut = (rows, n) => rows.slice(0, n);
// a crew member's upper body (side), its middle at x, its hips at row y
const upper = (rows, who, o, x, y) => {
  const k = WHO[who], fig = cut(sideOn(k, o), 26);
  return stamp(rows, fig, x - 15, y - 25);
};
// someone lying flat along the raft, the head at the right, a hand gripping ahead
function flat(g, who, x, y, hood) {
  const [P, H, V] = pen(g), k = WHO[who], c = k.c;
  H(x, x + 4, y + 2, k.L); H(x, x + 4, y + 3, k.L); P(x - 1, y + 3, "a");
  for (let r = 1; r <= 3; r++) H(x + 4, x + 13, y + r, c);
  const hc = hood ? SLEEVE[c] : k.N;
  H(x + 13, x + 19, y - 2, hc); H(x + 13, x + 19, y - 1, hc); V(x + 13, y - 1, y + 2, hc);
  for (let r = 0; r <= 3; r++) H(x + 15, x + 19, y + r, "s");
  P(x + 18, y + 1, "k"); P(x + 19, y + 2, "m");
  H(x + 12, x + 20, y + 4, SLEEVE[c]); P(x + 21, y + 4, "s"); P(x + 21, y + 5, "s");
}
function barrels(g, xs, y) {
  const [P, H, V] = pen(g);
  for (const x of xs) { for (let r = 0; r < 8; r++) H(x + (r === 0 || r === 7 ? 1 : 0), x + (r === 0 || r === 7 ? 6 : 7), y + r, "Q"); H(x, x + 7, y + 2, "K"); H(x, x + 7, y + 5, "K"); V(x + 3, y, y + 7, "q"); }
}
const wet = (rows, list) => dots(rows, list.map(([x, y]) => [x, y, "u"]));
const blanketOn = (g, x, y) => { const [P, H] = pen(g); for (let r = 0; r < 7; r++) H(x - 4 - (r >> 1), x + 2 + (r >> 2), y + r, r % 3 === 2 ? "S" : "Z"); };

// The tub. 0 1 riding (the front sister dips her paddle), 2 3 she paddles
// backwards and both hold on, 4 arms up, wet; 5 the back sister bends to her
// foot, 6 her shoe held up, pouring; 7 lying flat.
function tubArt(f, v) {
  const o = { hood: v.hood, hot: v.hot };
  let rows = blank(RW, RH);
  const g = () => rows.map((r) => [...r]);
  if (f !== 7) {
    const up = f === 4;
    rows = upper(rows, "sisA", { ...o, r: up ? "cheer" : f === 5 ? "half" : f === 6 ? "pour" : f >= 2 && f < 4 ? "out" : "half", l: up ? "cheer" : undefined, eyes: f === 5 ? "shut" : undefined, mouth: up ? "o" : "" }, f === 5 ? 18 : 15, f === 5 ? 29 : 27);
    rows = upper(rows, "sisB", { ...o, r: up || f === 6 ? "cheer" : "half", l: up || f === 6 ? "cheer" : undefined, mouth: up || f === 6 || (f >= 2 && f < 4) ? "o" : "" }, 33, 27);
    let q = g();
    if (v.cold) { blanketOn(q, 15, 21); blanketOn(q, 33, 21); }
    if (f !== 4 && f !== 6) {
      // the paddle in the front sister's hand
      const [hx, hy] = [38, 21], tip = [[47, 40], [42, 41], [28, 40], [50, 36]][f === 5 ? 0 : f];
      line(q, hx - 2, hy - 3, tip[0], tip[1], "q"); line(q, hx - 1, hy - 3, tip[0] + 1, tip[1], "Q");
      const [P, H] = pen(q); for (let r = -3; r <= 1; r++) H(tip[0] - 1, tip[0] + 2, tip[1] + r, "Q");
      P(hx, hy, "s"); P(hx, hy + 1, "s");
    }
    rows = q.map((r) => r.join(""));
  }
  const q = rows.map((r) => [...r]), [P, H, V] = pen(q);
  H(3, 49, 27, "n"); H(3, 49, 28, "T"); H(4, 48, 29, "t");
  for (let y = 30; y <= 37; y++) { const i = y < 34 ? 0 : y - 33; H(5 + i, 47 - i, y, y === 30 ? "T" : "T"); P(5 + i, y, "t"); P(47 - i, y, "t"); }
  H(10, 42, 37, "t");
  V(5, 23, 27, "t"); H(3, 6, 23, "t"); // the tap
  H(8, 10, 38, "b"); H(42, 44, 38, "b");
  H(1, 50, 39, "Q"); H(1, 50, 40, "q"); H(2, 49, 41, "Q"); H(2, 49, 42, "q");
  for (const x of [8, 20, 32, 44]) V(x, 39, 42, "K");
  if (f === 7) { flat(q, "sisA", 5, 22, v.hood); flat(q, "sisB", 27, 22, v.hood); if (v.cold) { H(10, 17, 22, "Z"); H(32, 39, 22, "Z"); } }
  if (v.hot && f !== 7 && f !== 6 && f !== 5) {
    // the back sister's feet over the stern, in the water
    for (let d = 0; d < 3; d++) line(q, 13, 24 + d, 3, 27 + d, "L");
    for (const x of [1, 2, 3]) line(q, x, 29, x, 42, "s");
    H(1, 5, 43, "s"); H(0, 6, 42, "u"); P(0, 40, "u"); P(5, 39, "u"); P(6, 41, "u");
  }
  if (f === 5) { line(q, 19, 24, 27, 25, "L"); H(27, 29, 24, "a"); H(27, 29, 25, "a"); P(26, 24, "s"); }
  if (f === 6) {
    // the shoe, upside down in her hand, the water running out
    H(22, 26, 13, "a"); H(22, 26, 14, "a"); H(22, 23, 15, "a"); P(22, 16, "s"); P(23, 16, "s");
    for (const [x, y] of [[26, 16], [26, 19], [27, 17], [26, 22], [27, 21], [27, 25], [26, 25]]) { P(x, y, "u"); P(x, y + 1, "U"); }
  }
  let done = q.map((r) => r.join(""));
  if (f === 4 || f === 5 || f === 6) done = wet(done, [[13, 14], [19, 18], [30, 13], [37, 17], [23, 24], [8, 24], [44, 24]]);
  return out(done.map((r) => [...r]));
}
// The bed. 0 1 riding (the short one waves), 2 the blanket to his chin, the
// long one holds the mast, 3 the blanket over his head, 4 arms up, wet,
// 5 6 after, 7 lying flat.
function bedArt(f, v) {
  const o = { hood: v.hood, hot: v.hot };
  let q = grid(RW, RH), [P, H, V] = pen(q);
  // the broomstick and the sheet
  V(11, 3, 33, "q"); V(12, 3, 33, "Q");
  H(9, 14, 1, "y"); H(8, 15, 2, "y"); H(10, 13, 0, "y"); H(9, 14, 3, "K");
  if (v.wind) for (let y = 6; y <= 18; y++) { const w = Math.round(17 * Math.sin((Math.PI * (y - 4)) / 18)); H(13, 14 + w, y, "S"); P(14 + w, y, "x"); P(13 + Math.round(w * 0.6), y, "x"); }
  else for (let y = 6; y <= 19; y++) { H(13, 19 + (y % 4 === 0 ? -1 : 0) - (y > 16 ? 1 : 0), y, "S"); P(15, y, "x"); P(17, y, "x"); }
  H(8, v.wind ? 24 : 20, 5, "q");
  let rows = q.map((r) => r.join(""));
  if (f !== 7) {
    const up = f === 4;
    rows = upper(rows, "longm", { ...o, r: up ? "cheer" : f === 2 || f === 3 ? "upIn" : "half", l: up ? "cheer" : undefined, mouth: up ? "o" : "" }, 21, 29);
    if (f !== 3) rows = upper(rows, "shortm", { ...o, r: up ? "cheer" : f === 2 ? "half" : f === 1 ? "wave1" : f === 0 ? "wave2" : "half", l: up ? "cheer" : undefined, mouth: up || f === 2 ? "o" : "" }, 37, 30);
  }
  q = rows.map((r) => [...r]); [P, H, V] = pen(q);
  if (v.cold && f !== 7) { blanketOn(q, 21, 22); if (f !== 3) blanketOn(q, 37, 24); }
  V(4, 22, 37, "q"); V(5, 22, 37, "Q"); H(3, 6, 21, "Q"); V(47, 27, 37, "q"); V(48, 27, 37, "Q");
  for (let y = 30; y <= 32; y++) H(6, 46, y, "S"); H(6, 46, 33, "x");
  H(6, 46, 34, "Q"); H(6, 46, 35, "q");
  // the blanket over the short one's end
  for (let y = 27; y <= 33; y++) H(29, 47, y, y === 27 ? "S" : y === 30 ? "z" : "Z");
  if (f === 2) { for (let y = 20; y <= 27; y++) H(32 - (y > 23 ? 2 : 0), 43, y, y === 20 ? "S" : "Z"); P(32, 20, "s"); P(33, 19, "s"); P(42, 20, "s"); P(43, 19, "s"); }
  if (f === 3) { H(35, 40, 16, "Z"); H(33, 42, 17, "Z"); for (let y = 18; y <= 27; y++) H(31, 44, y, y === 23 ? "z" : "Z"); H(36, 39, 15, "j"); H(34, 37, 19, "z"); H(39, 42, 21, "z"); P(31, 26, "s"); P(30, 26, "s"); P(44, 26, "s"); P(45, 26, "s"); }
  barrels(q, [6, 22, 39], 36);
  if (f === 7) { flat(q, "longm", 5, 25, v.hood); flat(q, "shortm", 28, 24, v.hood); for (let y = 26; y <= 30; y++) H(30, 39, y, "Z"); }
  let done = q.map((r) => r.join(""));
  if (f === 4 || f === 5 || f === 6) done = wet(done, [[19, 13], [27, 19], [39, 13], [44, 20], [33, 29], [12, 24]]);
  return out(done.map((r) => [...r]));
}
// The sofa. 0 1 riding (lounging), 2 gripping the arms, 3 side on, 4 from
// behind, 5 the other side; 6 upright like people at a theatre, 7 flat;
// 8 arms up, wet.
function sofaArt(f, v) {
  let rows = blank(RW, RH);
  const put = (who, o, x) => { rows = stamp(rows, cut(front(WHO[who], { hood: v.hood, hot: v.hot, ...o }), 28), x - 15, 9); };
  const block = (x0, x1, y0, y1, c, e) => { const q = rows.map((r) => [...r]), [P, H] = pen(q); for (let y = y0; y <= y1; y++) H(x0, x1, y, y === y0 || y === y1 ? e : c); rows = q.map((r) => r.join("")); };
  const barrelsOn = (xs) => { const q = rows.map((r) => [...r]); barrels(q, xs, 36); rows = q.map((r) => r.join("")); };
  // snow on the top of the back, as wide as the back; who sits there is drawn over it
  // a solid bluish cap with a darker rim, so that it shows on a white card too
  const snowRows = (x, x0, x1) => [x === x0 || x === x1 ? "N" : "O", x === x0 || x === x1 ? "N" : x % 6 < 3 ? "n" : "O", "N"];
  const snowTo = (x0, x1, y) => { if (!v.snow) return; const q = rows.map((r) => [...r]); for (let x = x0; x <= x1; x++) snowRows(x, x0, x1).forEach((ch, i) => (q[y - i][x] = ch)); rows = q.map((r) => r.join("")); };
  if (f === 3 || f === 5) {
    block(17, 23, 17, 33, "V", "v");
    snowTo(17, 23, 17);
    rows = upper(rows, "stache", { hood: v.hood, hot: v.hot, r: "half" }, 30, 30);
    rows = upper(rows, "curls", { hood: v.hood, hot: v.hot, r: "half" }, 26, 31);
    block(23, 37, 31, 35, "V", "v"); block(21, 34, 28, 30, "v", "v");
    barrelsOn([18, 29]);
    if (f === 5) rows = mirror(rows);
  } else if (f === 4) {
        // from behind: only hair above the back
    const q = rows.map((r) => [...r]), [P, H] = pen(q);
    for (let y = 17; y <= 26; y++) { const i = y === 17 ? 2 : y === 18 ? 1 : 0; H(14 + i, 21 - i, y, v.hood ? "A" : "j"); H(30 + i, 37 - i, y, v.hood ? "B" : "h"); }
    rows = q.map((r) => r.join(""));
    block(5, 46, 23, 35, "V", "v");
    if (v.snow) {
      // from behind the heads are beyond the back: their hair stays in front of the snow
      const q = rows.map((r) => [...r]);
      for (let x = 5; x <= 46; x++) snowRows(x, 5, 46).forEach((ch, i) => { if (!i || q[23 - i][x] === ".") q[23 - i][x] = ch; });
      rows = q.map((r) => r.join(""));
    }
    block(3, 7, 27, 35, "V", "v"); block(44, 48, 27, 35, "V", "v"); block(8, 43, 28, 28, "v", "v");
    barrelsOn([5, 16, 28, 39]);
  } else {
    block(6, 45, 20, 33, "V", "v");
    snowTo(6, 45, 20);
    const up = f === 8, pose = up ? { l: "up", r: "up", mouth: "o" } : f === 2 ? { l: "out", r: "out", mouth: "o" } : f === 6 ? { l: "clapIn", r: "clapIn", eyes: "up" } : f === 0 ? { l: "wave2", r: "down" } : { l: "down", r: "out" };
    if (f !== 7) { put("curls", pose, 18); put("stache", f === 0 ? { r: "wave1" } : pose, 34); }
    const q = rows.map((r) => [...r]), [P, H, V] = pen(q);
    if (v.cold && f !== 7) for (const x of [18, 34]) for (let y = 29; y <= 33; y++) H(x - 7, x + 7, y, y === 31 ? "S" : "Z");
    for (let y = 34; y <= 35; y++) H(8, 43, y, "v");
    if (f === 7) { flat(q, "curls", 4, 28, v.hood); flat(q, "stache", 27, 28, v.hood); }
    rows = q.map((r) => r.join(""));
    block(2, 7, 27, 35, "V", "v"); block(44, 49, 27, 35, "V", "v");
    barrelsOn([3, 15, 29, 41]);
    if (f === 2) rows = dots(rows, [[6, 27, "s"], [7, 27, "s"], [44, 27, "s"], [45, 27, "s"]]);
    if (up) rows = wet(rows, [[10, 17], [25, 20], [27, 14], [43, 18], [23, 30], [30, 33]]);
  }
  return out(rows.map((r) => [...r]));
}
const RAFTS = ["tub", "bed", "sofa"];
const DRAW = { tub: tubArt, bed: bedArt, sofa: sofaArt };
const VARS = ["", "hood", "hot", "cold", "hoodcold", "wind"];
const raftFrames = (name, v, snow) => Array.from({ length: name === "sofa" ? 9 : 8 }, (_, f) => DRAW[name](f, { hood: v.startsWith("hood"), hot: v === "hot", cold: v.endsWith("cold"), wind: v === "wind", snow }));
// snow lies on the sofa's back only: what the snowy drawing adds, frame by frame, to lay over it
const snowLay = (plain, white) => white.map((f, i) => f.map((row, y) => [...row].map((ch, x) => ("nNO".includes(ch) && ch !== plain[i][y][x] ? ch : ".")).join("")));

// ---- the river (a ribbon 32 × 14: water, a grass bank), the water above the weir, its fall
function river(o = {}) {
  const g = grid(32, 14), [P, H] = pen(g), dark = o.night;
  for (let y = 2; y <= 9; y++) H(0, 31, y, "U");
  for (let x = 1; x < 32; x += 8) { H(x, x + 3, o.storm ? 1 : 2, o.storm ? "n" : "u"); H(x + 4, x + 6, 6, "u"); if (o.storm) { H(x, x + 4, 2, "n"); H(x + 3, x + 6, 5, "n"); P(x + 1, 0, "n"); } }
  if (!dark) H(3, 4, 4, "n");
  for (let y = 10; y <= 13; y++) H(0, 31, y, "M");
  for (let x = 0; x < 32; x += 5) { P(x, 9, "M"); P(x + 2, 11, "P"); P(x + 3, 12, "P"); }
  if (o.snow) { H(0, 31, 10, "n"); H(0, 31, 11, "n"); for (let x = 0; x < 32; x += 5) { P(x, 9, "n"); P(x + 2, 12, "N"); } }
  return out(g);
}
const RIVER = { waves: river(), wavesNight: river({ night: 1 }), storm: river({ storm: 1 }), snow: river({ snow: 1 }) };
const RAISED = (() => { const g = grid(32, 10), [P, H] = pen(g); for (let y = 1; y <= 9; y++) H(0, 31, y, "U"); for (let x = 1; x < 32; x += 8) { H(x, x + 3, 1, "u"); H(x, x + 2, 0, "u"); H(x + 4, x + 6, 6, "u"); } return out(g); })();
function fall(r) {
  const g = grid(14, 16), [P, H, V] = pen(g);
  for (let y = 0; y < 14; y++) { const x = Math.min(8, Math.round(y * 0.65)); H(0, x + 2, y, "U"); P(x + 2, y, "n"); P(x + 1, y, (y + r) % 3 ? "u" : "n"); if ((y + r) % 4 === 0) H(1, x, y, "u"); }
  for (let x = 4; x < 14; x++) { P(x, 12 + ((x + r) % 2), "n"); H(x, x, 13, "n"); if ((x + r) % 3 === 0) P(x, 11, "n"); }
  H(3, 13, 14, "n"); H(5, 12, 15, "u");
  return out(g);
}
// ---- on the cards: the steps (84 × 9), the bell in its frame (26 × 30), the bed being built (36 × 14)
function steps(snow) {
  const g = grid(84, 9), [P, H] = pen(g);
  [[8, 75], [4, 79], [0, 83]].forEach(([a, b], i) => { const y = i * 3; H(a, b, y, snow ? "n" : "e"); H(a, b, y + 1, "e"); H(a, b, y + 2, "X"); if (snow) for (let x = a + 1; x < b; x += 6) P(x, y + 1, "N"); });
  return out(g);
}
function bell(s) {
  const g = grid(26, 30), [P, H, V] = pen(g);
  for (const x of [1, 22]) { V(x, 2, 29, "q"); V(x + 1, 2, 29, "Q"); V(x + 2, 2, 29, "q"); }
  H(0, 25, 1, "Q"); H(0, 25, 2, "Q"); H(0, 25, 3, "q"); H(2, 23, 0, "q");
  line(g, 3, 9, 8, 4, "q"); line(g, 22, 9, 17, 4, "q");
  V(12, 4, 6, "K"); V(13, 4, 6, "K");
  const w = [2, 3, 4, 4, 4, 4, 5, 5, 6, 7, 8];
  w.forEach((h, i) => { const y = 7 + i, o = Math.round((s * i) / 3); H(13 - h + o, 12 + h + o, y, "b"); P(13 - h + o, y, "c"); P(12 + h + o, y, "c"); if (i === 8) H(13 - h + o, 12 + h + o, y, "c"); });
  const c = Math.round(s * 4.6); H(12 + c, 13 + c, 18, "K"); H(12 + c, 13 + c, 19, "K"); H(11 + c, 14 + c, 20, "K");
  return out(g);
}
function bedSite(f) {
  const g = grid(36, 14), [P, H, V] = pen(g);
  V(1, 0, 13, "q"); V(2, 0, 13, "Q"); V(33, 5, 13, "q"); V(34, 5, 13, "Q");
  for (let y = 5; y <= 7; y++) H(3, 32, y, "S"); H(3, 32, 8, "x"); H(3, 32, 9, "Q"); H(3, 32, 10, "q");
  H(4, 9, 3, "n"); H(4, 9, 4, "x");
  if (f === 0) { H(25, 31, 3, "Z"); H(25, 31, 4, "z"); }
  for (let y = 11; y <= 13; y++) H(18, 26, y, y === 12 ? "K" : "Q");
  return out(g);
}

const CAP = [(() => { const g = grid(9, 5); capAt(g, 4, 0, 0); return out(g); })()];
const PROPS = {
  cap: CAP,
  // golden, so that they show on a white card and on a dark one
  note: [[".bb..", ".b.b.", ".b..b", ".b...", "bb...", "bb..."]],
  zed: [["bbbbb", "...b.", "..b..", ".b...", "bbbbb"]],
  ring: [["bb...", ".bb..", "..bb.", "..bb.", "..bb.", ".bb..", "bb..."]],
};
const art1 = (frames, o) => ({ frames, pal: SA_PAL, ...o });
const PEOPLE = Object.fromEntries(["", "hood", "hot"].map((v) => {
  const defs = {};
  for (const who of CROWD) { const f = person(who, v); defs[who + v] = art1(f); defs[who + v + "Snow"] = art1(snowOn(f), { ring: false }); }
  return [v, defs];
}));
const BUILDERS = {};
for (const who of ["longm", "shortm"]) for (const v of ["", "hood", "hot"]) { const f = builder(who, v); BUILDERS[who + v] = art1(f); BUILDERS[who + v + "Snow"] = art1(snowOn(f), { ring: false }); }
const RAFT_DEFS = Object.fromEntries(RAFTS.map((name) => {
  const defs = {};
  for (const v of VARS) if (v !== "wind" || name === "bed") defs[name + v] = art1(raftFrames(name, v), { ring: false });
  if (name === "sofa") for (const v of VARS) if (v !== "wind") defs[name + v + "Snow"] = art1(snowLay(raftFrames(name, v), raftFrames(name, v, true)), { ring: false });
  return [name, defs];
}));
const THINGS = {
  ...Object.fromEntries(Object.entries(PROPS).map(([k, f]) => [k, art1(f, k === "cap" ? {} : { ring: false })])),
  breath: art1([[".NNN.", "NnnnN", ".NNN."]], { ring: false }),
  ...Object.fromEntries(Object.entries(RIVER).map(([k, f]) => ["river_" + k, art1([f], { ring: false })])),
  raised: art1([RAISED], { ring: false }), fall: art1([fall(0), fall(1)], { ring: false }),
  steps: art1([steps(0), steps(1)]), bell: art1([bell(0), bell(1), bell(-1)]), bedsite: art1([bedSite(0), bedSite(1)]),
};
const sheets = { "": lazyArt(PEOPLE[""]), hood: lazyArt(PEOPLE.hood), hot: lazyArt(PEOPLE.hot), build: lazyArt(BUILDERS), things: lazyArt(THINGS), tub: lazyArt(RAFT_DEFS.tub), bed: lazyArt(RAFT_DEFS.bed), sofa: lazyArt(RAFT_DEFS.sofa) };
const ART = { ...PEOPLE[""], ...PEOPLE.hood, ...PEOPLE.hot, ...BUILDERS, ...THINGS, ...RAFT_DEFS.tub, ...RAFT_DEFS.bed, ...RAFT_DEFS.sofa };

// ---- the story's choices (pure; unit-tested)
// the scenes of each part of the day, in their order: the first opens, then in turn
const CELL_SCENES = [["build"], ["build"], ["rafts"], ["caps", "choir"], ["choir", "stroll"], ["bell"]];
const sceneOf = (ctx) => CELL_SCENES[cell(ctx)];
function planOf(ctx) {
  const f = ctx.family, wind = windOf(ctx), rain = f === "rain" || f === "storm", hot = (ctx.temperature || 0) >= 25, cold = ctx.band === "freezing";
  return {
    scenes: sceneOf(ctx), rain, storm: f === "storm", windy: wind === 2, fog: f === "fog", snow: f === "snow", cold,
    hot: hot && !rain, coat: rain ? "hood" : hot ? "hot" : "",
    raft: rain ? (cold ? "hoodcold" : "hood") : cold ? "cold" : hot ? "hot" : "",
  };
}
// the rafts' turn: the tub, the bed, the sofa, and again
const raftOf = (n) => RAFTS[n % 3];

// ---- places
const GAP = 38, HEADROOM = 66;
const floorY = () => innerHeight - 2;
// the lowest first, a card with nothing drawn over its edge before the rest
const lowest = (list, spot) => blankFirst([...list].sort((a, b) => b.top - a.top), spot);
// The crowd's places: up to three card heights, one body width apart. Seven;
// four on one card; four along the bottom when no card is 200 px wide.
// → { slots: [{ who, x, y, c }], floor }
function crowdSlots(cards) {
  const fit = byTop(cards, (c) => c.width >= 90 && c.room >= HEADROOM && c.top < innerHeight - 4);
  const wide = fit.filter((c) => c.width >= 200);
  if (!wide.length) {
    const x0 = innerWidth / 2 - 1.5 * 46;
    return { floor: true, slots: ["oldm", "oma", "young", "stuA"].map((who, i) => ({ who, x: Math.round(x0 + i * 46), y: floorY(), c: null })) };
  }
  // at most three, each at its own height where there are enough
  // the lowest first, a card with nothing drawn over its edge before the rest
  const spot = { w: 110, up: 64 }, down = (list) => lowest(list, spot);
  const low = down(fit), first = down(wide)[0], use = [first];
  for (const c of low) if (use.length < 3 && !use.includes(c) && !use.some((u) => Math.abs(u.top - c.top) < 30)) use.push(c);
  for (const c of low) if (use.length < 3 && !use.includes(c)) use.push(c);
  const cap = (c) => Math.floor((c.width - 40) / GAP) + 1;
  const total = use.reduce((n, c) => n + cap(c), 0);
  const who = use.length > 1 && total >= 7 ? CROWD : ["oldm", "oma", "young", "stuA"];
  const n = use.map(() => 0);
  let left = who.length;
  const give = (i, k) => { const t = Math.min(k, cap(use[i]) - n[i], left); n[i] += t; left -= t; };
  give(0, use.length > 1 ? (who.length === 7 ? 3 : 2) : 4);
  for (let round = 0; left && round < 9; round++) for (let i = 1; i < use.length; i++) give(i, 2);
  if (left) give(0, left);
  const slots = [];
  let at = 0;
  // the first card holds the old couple; the others in their order
  use.forEach((c, i) => {
    const span = (n[i] - 1) * GAP, x0 = Math.round((c.l + c.r) / 2 - span / 2);
    for (let j = 0; j < n[i]; j++) slots.push({ who: who[at++], x: x0 + j * GAP, y: c.top, c });
  });
  return { floor: false, slots };
}
// two beside each other on one card, not the old couple if it can be helped → [left, right] indices
function pairOf(slots, taken = []) {
  const ok = (i, old) => slots[i + 1] && slots[i].c === slots[i + 1].c && !taken.includes(i) && (old || !["oldm", "oma"].includes(slots[i].who));
  for (const old of [false, true]) for (let i = 0; i < slots.length - 1; i++) if (ok(i, old)) return [i, i + 1];
  return null;
}

// ---- figures
const sheet = (X, who) => sheets[X.P.coat]()[who + X.P.coat];
function dressOf(X, strips, mouths) {
  return (el) => {
    LOOKS.dress(X.run, el, X.look, { strips: { snow: strips } });
    if (X.P.cold && mouths) {
      let next = 0;
      follow(X.run, el, (pos, e) => {
        const now = performance.now();
        if (now < next || !shown(e)) return;
        next = now + 1500 + Math.random() * 500;
        for (const m of mouths) rise(X.run, X.run.stage, sheets.things().breath, pos.x + pos.d * m[0], pos.top + m[1] + 5, { up: 4, ms: 1200, dx: (pos.d || 1) * 12, hold: 0.7, clear: true });
      }, 120);
    }
  };
}
function member(X, who, speed = 52) {
  const sp = sheet(X, who), dy = (WHO[who].dy || 0) * 2;
  const a = X.C.actor(sp, "crowd", { speed, dress: dressOf(X, sheets[X.P.coat]()[who + X.P.coat + "Snow"], [[6, 33 + dy]]) });
  a.who = who;
  a.el.dataset.who = who;
  return a;
}
const frame = (X, a, name, d = 1) => X.C.pose(a, F[name], d);
// fade in (or out) where it stands
const fadeAt = (X, a, to, ms = 450) => X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: to ? 0 : 1 }, { ...X.C.at(a, a.x, a.y), opacity: to ? 1 : 0 }], ms);
async function enter(X, a, x, y, stand) {
  X.C.place(a, x, y, 1);
  frame(X, a, stand);
  await $(fadeAt(X, a, 1));
}
// walk along the edge with the frames `kind`0…3
async function walk(X, a, x1, kind, speed = a.speed) {
  const x0 = a.x, d = x1 >= x0 ? 1 : -1, ms = (Math.abs(x1 - x0) / speed) * 1000;
  if (ms < 40) { X.C.place(a, x1, a.y); return true; }
  const from = F[kind === "plain" ? "plainW0s" : kind + "W0"];
  X.C.pose(a, { from, n: 4, ms: 480 }, d);
  a.x = x1;
  await $(X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x1, a.y)], ms));
  X.C.pose(a, F[kind === "plain" ? "plainS" : kind + "S"], d);
  return true;
}
// Onto the card at its nearer end and to its place: the farther place first,
// each a body width behind the one before. kind: the walking frames.
async function arrive(X, list, kind, then) {
  const bySide = new Map();
  for (const m of list) {
    const c = m.slot.c, mid = (c.l + c.r) / 2, key = `${list.indexOf(list.find((q) => q.slot.c === c))}:${m.slot.from || (m.slot.x < mid ? -1 : 1)}`;
    if (!bySide.has(key)) bySide.set(key, []);
    bySide.get(key).push(m);
  }
  await $(Promise.all([...bySide].map(([key, group]) => {
    const left = key.endsWith(":-1");
    group.sort((a, b) => (left ? b.slot.x - a.slot.x : a.slot.x - b.slot.x));
    return Promise.all(group.map((m, i) => safe(async () => {
      const c = m.slot.c, x0 = left ? c.l + 14 : c.r - 14, speed = Math.max(58, c.width / 6);
      await $(X.C.wait(i * (48 / speed) * 1000));
      await enter(X, m.a, x0, m.slot.y, kind === "plain" ? "plainS" : kind + "S");
      await walk(X, m.a, m.slot.x, kind, speed);
      then(m);
    })));
  })));
}
// Off the card the other way, the first in line first; faded out at its end.
async function goOff(X, list, kind, gap = 48) {
  const cards = new Map();
  for (const m of list) { const k = m.slot.c; if (!cards.has(k)) cards.set(k, []); cards.get(k).push(m); }
  await $(Promise.all([...cards].map(([c, group]) => {
    group.sort((a, b) => b.a.x - a.a.x);
    return Promise.all(group.map((m, i) => safe(async () => {
      const speed = Math.max(58, c ? c.width / 6 : 58);
      await $(X.C.wait(i * (gap / speed) * 1000));
      if (c) await walk(X, m.a, c.r - 14, kind, speed);
      await $(fadeAt(X, m.a, 0));
    })));
  })));
}
// Everyone in their places: walked in on cards, faded in along the bottom.
async function gather(X, list, kind, stand, then = () => {}) {
  if (!X.floor) return arrive(X, list, kind, (m) => { frame(X, m.a, stand(m)); then(m); });
  await $(Promise.all(list.map(async (m) => { await enter(X, m.a, m.slot.x, m.slot.y, stand(m)); then(m); return true; })));
}
const go = async (X, list, kind) => (X.floor ? $(Promise.all(list.map((m) => fadeAt(X, m.a, 0, 600)))) : goOff(X, list, kind));
const all = (X, M, name) => M.forEach((m) => frame(X, m.a, typeof name === "function" ? name(m) : name));
// alternate two frames for ms
async function beat(X, M, a, b, ms, every = 420) {
  for (let t = 0, k = 0; t < ms; t += every, k++) {
    all(X, M, (m) => (k % 2 ? b : a)(m));
    await $(X.C.wait(every));
  }
}
const castOf = (X, floor, script) => castPass(X.run, { side: 1, legs: floor ? null : [{ c: null, x0: 0, x1: 0, y: 0 }], stand: null }, async (C) => { await script({ ...X, C, floor }); });
const places = (X) => X.slots.map((slot) => ({ slot, a: member(X, slot.who) }));
// notes rising over a head
const note = (X, a, dx = 0) => shown(a.el) && !X.C.halted && rise(X.run, X.run.stage, sheets.things().note, a.x + dx, a.y - 52, { up: 26, ms: 1500, clear: true });
const hand = (a, x, y) => onActor(a, [x * 2 + 1, y * 2 + 2]);

// ---- the caps
async function caps(X0) {
  const { slots, floor } = crowdSlots(DECOR.forPass(X0.run.owner));
  await castOf({ ...X0, slots }, floor, async (X) => {
    const { C, P, run } = X, M = places(X), by = (w) => M.find((m) => m.a.who === w), oldm = by("oldm"), young = by("young");
    const onPose = (m) => (P.storm ? "put" : "on");
    // 1: they come from both sides, the cap at the hip; the old man blows the dust off his
    await gather(X, M, "hip", () => "hip");
    await $(C.wait(400));
    if (oldm) {
      frame(X, oldm.a, "chest");
      await $(C.wait(700));
      puff(run, oldm.a.x + 4, oldm.a.y - 26, { n: 10, spread: 22, colour: "#b9a77a", ms: 900, dx: 16 });
      await $(C.wait(800));
      frame(X, oldm.a, "hip");
    }
    // 2: they stand still and look up; one hand goes up too early, the neighbour pulls it down
    all(X, M, "look");
    await $(C.wait(1500));
    const pr = pairOf(M.map((m) => m.slot));
    if (pr) {
      const e = M[pr[0]].a, n = M[pr[1]].a;
      frame(X, e, "early");
      await $(C.wait(1300));
      frame(X, n, "pull");
      await $(C.wait(600));
      frame(X, e, "half");
      await $(C.wait(800));
      frame(X, e, "look");
      frame(X, n, "look");
    }
    await $(C.wait(1500));
    // 3: every cap up in one moment, and waving
    all(X, M, "mid");
    await $(C.wait(150));
    all(X, M, "up");
    await $(C.wait(1800));
    const w = P.windy && pairOf(M.map((m) => m.slot), []);
    const waving = w ? M.filter((m, i) => !w.includes(i)) : M;
    const sway = beat(X, waving, () => "up", () => (P.storm ? "up" : "upIn"), 4200);
    const gust = safe(async () => {
      if (!w) return;
      const o = M[w[0]].a, c = M[w[1]].a, S = sheets.things();
      frame(X, c, "catchW");
      const from = hand(o, 21, 10), to = hand(c, 5, 15);
      frame(X, o, "lost");
      await $(C.toss(S.cap, 0, from, to, 34, 1100, { spin: 360 }));
      frame(X, c, "catchG");
      await $(C.wait(800));
      frame(X, c, "give");
      frame(X, o, "lostOut");
      await $(C.wait(700));
      frame(X, o, "take");
      frame(X, c, "up");
      await $(C.wait(500));
      frame(X, o, "up");
    });
    await Promise.all([sway, gust]);
    // 4: onto their heads, a hand on the peak; the old man's sits at once, the youngest's over the eyes
    all(X, M, "above");
    await $(C.wait(550));
    all(X, M, (m) => (m === young ? "eyesPut" : "put"));
    if (oldm) frame(X, oldm.a, onPose(oldm));
    await $(C.wait(1500));
    all(X, M, (m) => (m === young ? (P.storm ? "eyesPut" : "eyes") : onPose(m)));
    await $(C.wait(2600));
    // 5: they wave with their empty hands
    if (young) frame(X, young.a, "put");
    await $(C.wait(500));
    await beat(X, M, () => (P.storm ? "holdWave1" : "wave1"), () => (P.storm ? "holdWave2" : "wave2"), 3400, 380);
    all(X, M, onPose);
    await $(C.wait(400));
    await go(X, M, P.storm ? "hold" : "on");
  });
}

// ---- the choir on its three pale steps (and the bell): the card and the places
// → { c (card or null), deco x, singers: [x], couple: [x] | [] , y }
function standFor(cards) {
  const fit = lowest(byTop(cards, (c) => c.width >= 200 && c.room >= HEADROOM + 12 && c.top < innerHeight - 4), { w: 180, up: 72 });
  const low = fit.find((c) => c.width >= 220) || fit[0] || null;
  const many = byTop(cards, (c) => c.width >= 90 && c.room >= HEADROOM).length > 1;
  return { c: low, single: !!low && !many };
}
function choirSlots(cards, withSteps) {
  const { c, single } = standFor(cards);
  if (!c) return { floor: true, c: null, steps: false, slots: ["young", "stuA", "oldm", "oma"].map((who, i) => ({ who, x: Math.round(innerWidth / 2 - 60 + [0, 40, 90, 120][i]), y: floorY(), c: null, sings: i < 2 })) };
  const stepped = withSteps && !single && c.width >= 236, sing = single || c.width < 236 ? ["young", "stuA"] : ["mid", "young", "stuA", "stuB"];
  const bellW = withSteps ? 0 : 66;
  const span = (sing.length - 1) * 30, block = stepped ? 168 : bellW + span + 30, total = block + 64;
  const x0 = Math.max(c.l + 2, Math.round((c.l + c.r - total) / 2));
  const first = stepped ? x0 + (168 - span) / 2 : x0 + bellW + 15;
  const slots = sing.map((who, i) => ({ who, x: Math.round(first + i * 30), y: c.top - (stepped ? 17 : 0), c, sings: true }));
  const cx = x0 + block + 20;
  slots.push({ who: "oldm", x: cx, y: c.top, c }, { who: "oma", x: cx + 30, y: c.top, c });
  return { floor: false, c, steps: stepped, slots, stepsAt: x0 + 84, bellAt: x0 + 28 };
}
// a decoration with its middle at viewport x on card c
function deco(X, decos, id, sp, c, x, f, o = {}) {
  const d = X.run.decorate({
    id, zone: "centre-top", at: (x - c.l) / c.width, inset: 0, sink: o.sink != null ? o.sink : 1, w: sp.w, h: sp.h, slide: false, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut, data: { f },
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f); },
  });
  decos.push(d);
  return d;
}
async function choir(X0) {
  const L = choirSlots(DECOR.forPass(X0.run.owner), true), decos = X0.decos;
  if (L.steps) deco(X0, decos, "steps", sheets.things().steps, L.c, L.stepsAt, X0.P.snow ? 1 : 0);
  await castOf({ ...X0, slots: L.slots }, L.floor, async (X) => {
    const { C, P } = X, M = places(X), sing = M.filter((m) => m.slot.sings), couple = M.filter((m) => !m.slot.sings);
    const rest = P.storm ? "put" : "on", song = P.storm ? "holdSing" : "sing";
    if (X.floor) await gather(X, M, "on", () => rest);
    else {
      // along the card to their places, then a step up
      const down = L.slots.map((s) => ({ ...s, y: L.c.top }));
      M.forEach((m, i) => (m.slot = down[i]));
      await gather(X, M, "on", () => rest);
      if (L.steps) await $(Promise.all(M.filter((m) => m.slot.sings).map((m) => C.jump(m.a, m.a.x, L.c.top - 17, 9, F[rest], 420))));
      sing.forEach((m) => frame(X, m.a, rest));
    }
    await $(C.wait(600));
    const [man, wife] = [couple.find((m) => m.a.who === "oldm"), couple.find((m) => m.a.who === "oma")];
    for (let k = 0; k < 24; k++) {
      const open = k % 2 === 0;
      sing.forEach((m) => frame(X, m.a, open ? song : rest));
      if (open && k % 4 === 0) sing.forEach((m, i) => X.run.later(i * 130, () => note(X, m.a, 6)));
      await $(C.wait(250));
      // he sings half a beat behind; she lays her hand on his arm in time
      if (man) frame(X, man.a, open ? song : rest);
      if (wife) frame(X, wife.a, open && !P.storm ? "touch" : rest);
      if (man && k % 6 === 1) note(X, man.a, -6);
      await $(C.wait(330));
    }
    all(X, M, rest);
    await $(C.wait(700));
    if (L.steps) await $(Promise.all(sing.map((m) => C.jump(m.a, m.a.x, L.c.top, 9, F[rest], 420))));
    for (const d of decos) if (d && !d.dead) X.run.later(2000, () => DECOR.retire(d));
    await go(X, M, P.storm ? "hold" : "on");
  });
}

// ---- the bell: it swings and rings, the choir waits, then sings
async function ringing(X0) {
  const L = choirSlots(DECOR.forPass(X0.run.owner), false), decos = X0.decos, sp = sheets.things().bell;
  const single = !L.floor && standFor(DECOR.forPass(X0.run.owner)).single;
  if (!single && !L.floor) L.slots = L.slots.filter((s) => s.sings);
  L.slots.forEach((s) => { s.from = -1; });
  await castOf({ ...X0, slots: L.slots }, L.floor, async (X) => {
    // along the bottom there is no bell: all of the row set their caps straight and sing
    const { C, P, run } = X, M = places(X), sing = M.filter((m) => X.floor || m.slot.sings), rest = P.storm ? "put" : "on", song = P.storm ? "holdSing" : "sing", wait = X.floor ? rest : P.storm ? "put" : "wait";
    await gather(X, M, "on", () => wait);
    // the frame stands once they are all past its place
    const d = L.c && deco(X0, decos, "bell", sp, L.c, L.bellAt, 0);
    await $(C.wait(900));
    if (X.floor) {
      all(X, M, P.storm ? "straight" : "put");
      await $(C.wait(1500));
      all(X, M, rest);
      await $(C.wait(700));
    } else {
      for (let k = 0; k < 22; k++) {
        const f = k % 2 ? 2 : 1;
        if (d) setDecor(d, "f", f);
        if (!C.halted) rise(run, run.stage, sheets.things().ring, L.bellAt + (f === 1 ? 24 : -24), L.c.top - 26, { up: 20, ms: 1100, dx: f === 1 ? 14 : -14, clear: true });
        await $(C.wait(480));
      }
      if (d) setDecor(d, "f", 0);
      await $(C.wait(1800));
    }
    for (let k = 0; k < 16; k++) {
      sing.forEach((m) => frame(X, m.a, k % 2 ? rest : song));
      if (k % 3 === 0) sing.forEach((m, i) => run.later(i * 130, () => note(X, m.a, 4)));
      await $(C.wait(460));
    }
    all(X, M, rest);
    await $(C.wait(500));
    if (d) run.later(2000, () => DECOR.retire(d));
    await go(X, M, P.storm ? "hold" : "on");
  });
}

// ---- home over the cards in twos and threes; the old couple last
async function stroll(X0) {
  const { slots, floor } = crowdSlots(DECOR.forPass(X0.run.owner));
  const cards = [...new Set(slots.map((s) => s.c))].sort((a, b) => (a && b ? b.top - a.top : 0));
  const groups = slots.length === 7 ? [["stuA", "stuB"], ["mid", "young", "stuC"]] : [["young", "stuA"]];
  await castOf(X0, floor, async (X) => {
    const { C, P, run } = X, kind = P.storm ? "hold" : "on", rest = P.storm ? "put" : "on";
    const ends = (c) => (c ? [c.l + 14, c.r - 14, c.top] : [20, innerWidth - 20, floorY()]);
    const len = (c) => ends(c)[1] - ends(c)[0];
    const walker = (who, c, delay, lag) => safe(async () => {
      const [x0, x1, y] = ends(c), speed = Math.max(50, len(c) / 9), a = member(X, who, speed);
      await $(C.wait(delay + (lag * 34 * 1000) / speed));
      await enter(X, a, x0, y, kind + "S");
      await walk(X, a, x1, kind, speed);
      await $(fadeAt(X, a, 0));
    });
    const done = groups.map((g, i) => {
      const c = cards[(i + 1) % cards.length] || cards[0];
      return Promise.all(g.map((who, j) => walker(who, c, i * (cards.length > 1 ? 1200 : 3200), j)));
    });
    const couple = safe(async () => {
      const c = cards[0], [x0, x1, y] = ends(c), speed = Math.max(45, len(c) / 9), mid = Math.round((x0 + x1) / 2);
      await $(C.wait(cards.length > 2 ? 3000 : 6000));
      const man = member(X, "oldm", speed), wife = member(X, "oma", speed);
      await enter(X, wife, x0, y, kind + "S");
      const first = safe(() => walk(X, wife, mid + 16, kind, speed));
      await $(C.wait((34 / speed) * 1000));
      await enter(X, man, x0, y, kind + "S");
      await walk(X, man, mid - 16, kind, speed);
      await first;
      frame(X, man, rest);
      frame(X, wife, rest);
      await $(C.wait(700));
      frame(X, man, "tip");
      await $(C.wait(1300));
      frame(X, wife, "straight");
      await $(C.wait(1500));
      frame(X, man, rest);
      frame(X, wife, rest);
      await $(C.wait(700));
      const ahead = safe(async () => { await walk(X, wife, x1, kind, speed); await $(fadeAt(X, wife, 0)); });
      await $(C.wait((20 / speed) * 1000));
      await walk(X, man, x1, kind, speed);
      await $(fadeAt(X, man, 0));
      await ahead;
    });
    await Promise.all([...done, couple]);
  });
}

// ---- the small hours: half a raft on a card, the builder asleep on it
async function build(X0) {
  const { run, P } = X0, S = sheets.things(), decos = X0.decos, sp = S.bedsite;
  const fit = lowest(byTop(DECOR.forPass(run.owner), (c) => c.width >= 170 && c.room >= HEADROOM && c.top < innerHeight - 4), { w: 130, up: 56 });
  const c = fit[0];
  if (!c) return standRow(X0);
  const cx = Math.round((c.l + c.r) / 2) + 8, bed = deco(X0, decos, "bed", sp, c, cx, 0);
  await castOf(X0, false, async (X) => {
    const { C } = X, v = P.coat;
    const figure = (who) => C.actor(sheets.build()[who + v], who === "longm" ? "long" : "short", { speed: 40, dress: dressOf(X, sheets.build()[who + v + "Snow"], [[7, who === "longm" ? 27 : 39]]) });
    // the long one is made last: he stands in front of the bed and whoever lies in it
    const short = figure("shortm"), long = figure("longm"), y = c.top, left = cx - 36, right = cx + 36;
    const walkB = async (a, x1) => { const x0 = a.x, d = x1 >= x0 ? 1 : -1; C.pose(a, { from: 0, n: 4, ms: 520 }, d); a.x = x1; await $(C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], (Math.abs(x1 - x0) / a.speed) * 1000)); C.pose(a, BF.stand, d); };
    const come = async (a, x0, x1) => { C.place(a, x0, y, x1 >= x0 ? 1 : -1); C.pose(a, BF.stand); await $(fadeAt(X, a, 1)); await walkB(a, x1); };
    await $(Promise.all([safe(() => come(long, c.l + 14, left - 14)), safe(() => come(short, c.r - 14, right + 12))]));
    // the short one hammers; the long one holds the plank and looks away, eyes shut
    C.pose(long, BF.plank, 1);
    for (let k = 0; k < 10; k++) {
      C.pose(short, k % 2 ? BF.hDown : BF.hUp, -1);
      if (k % 2) puff(run, short.x - 24, y - 14, { n: 3, spread: 10, colour: "#c99a63", ms: 320 });
      await $(C.wait(360));
    }
    C.pose(short, BF.stand, -1);
    C.pose(long, BF.stand, 1);
    await $(Promise.all([walkB(long, left - 30), walkB(short, right + 26)]));
    C.pose(long, BF.stand, 1);
    C.pose(short, BF.stand, -1);
    await $(C.wait(900));
    // he tries the bed, pulls up the blanket, and is asleep
    await $(C.jump(short, cx + 2, y - 11, 26, BF.sit, 700));
    C.pose(short, BF.sit, 1);
    await $(C.wait(900));
    C.pose(short, BF.lie, 1);
    await $(C.wait(900));
    setDecor(bed, "f", 1);
    C.pose(short, BF.hips, 1);
    const sleep = safe(async () => { for (let k = 0; k < 9; k++) { if (!C.halted) rise(run, run.stage, S.zed, short.x - 16, y - 24, { up: 22, ms: 1600, clear: true }); await $(C.wait(1300)); } });
    // the long one covers him up, from the foot side: his hand stays on the blanket's edge
    await walkB(long, cx + 21);
    C.pose(long, BF.reach, -1);
    await $(C.wait(700));
    for (const [i, f] of [...BF.tuck, BF.chin].entries()) {
      C.place(long, cx + 17 - 4 * i, y, -1);
      C.pose(short, f, 1);
      await $(C.wait(260));
    }
    await $(C.wait(600));
    C.pose(long, BF.stand, -1);
    await $(C.wait(300));
    // and hammers on at the foot end, very softly, well away from the head
    await walkB(long, cx + 56);
    for (let k = 0; k < 8; k++) { C.pose(long, k % 2 ? BF.tapLo : BF.tapHi, -1); await $(C.wait(560)); }
    C.pose(long, BF.stand, -1);
    await $(C.wait(300));
    await walkB(long, c.r - 14);
    await $(fadeAt(X, long, 0));
    await sleep;
    // man and bed go as one
    await $(Promise.all([DECOR.retire(bed), fadeAt(X, short, 0, 2000)]));
  });
}
// no card for it: the four in a row along the bottom, caps on
async function standRow(X0) {
  const slots = ["oldm", "oma", "young", "stuA"].map((who, i) => ({ who, x: Math.round(innerWidth / 2 - 69 + i * 46), y: floorY(), c: null }));
  await castOf({ ...X0, slots }, true, async (X) => {
    const M = places(X), rest = X.P.storm ? "put" : "on";
    await gather(X, M, "on", () => rest);
    for (let k = 0; k < 3; k++) { await $(X.C.wait(2500)); await beat(X, [M[k]], () => "wave1", () => "wave2", 1600); frame(X, M[k].a, rest); }
    await go(X, M, "on");
  });
}

// ---- the rafts: the river and its weir, one raft to a sequence
async function rafts(X0) {
  const { run, ctx, P } = X0, S = sheets.things(), name = X0.raft, W = innerWidth;
  const tile = P.storm ? S.river_storm : P.snow ? S.river_snow : null, night = ctx.phase === "night" || ctx.phase === "dusk";
  const sea = seaOn(run, ctx, { waves: tile || S.river_waves, wavesNight: tile || S.river_wavesNight, wavesFog: tile || S.river_waves }, { ms: P.storm ? 650 : 1800, cls: "sa-river" });
  const R = sheets[name](), sp = R[name + (name === "bed" && P.windy && !P.raft ? "wind" : P.raft)], snow = R[name + (name === "bed" && P.windy && !P.raft ? "wind" : P.raft) + "Snow"];
  const weir = Math.round(W * 0.56), DROP = 20, low = 20, high = low + DROP;
  // the water above the weir and its fall
  const above = document.createElement("div"), drop = frameEl(S.fall, 0, weir - 2, 0);
  above.className = "sa-weir";
  above.dataset.sfFixed = drop.dataset.sfFixed = "";
  above.style.cssText = `position:absolute;left:0;bottom:${sea.H - 6}px;width:${weir}px;height:${DROP}px;z-index:2;overflow:hidden;background:url(${S.raised.url}) repeat-x 0 0/${S.raised.w}px ${S.raised.h}px;image-rendering:pixelated`;
  Object.assign(drop.style, { top: "auto", bottom: `${sea.H - 6 - (S.fall.h - DROP)}px`, zIndex: "3" });
  run.stage.append(above, drop);
  for (const e of [above, drop]) run.fx(e, [{ opacity: 0 }, { opacity: 1 }], { duration: 800, fill: "both" });
  run.loop(drop.querySelector("img"), S.fall.w, P.storm ? 220 : 420, 2);
  const el = run.actor(sp, "raft");
  el.dataset.sfFixed = "";
  el.dataset.who = name;
  el.dataset.sfReach = "40";
  el.style.zIndex = "1";
  if (P.snow && snow) run.wear(el, snow, null, null, "snow");
  const imgs = () => el.querySelectorAll("img.st");
  const pose = (f) => { el.dataset.f = f; imgs().forEach((i) => (i.style.transform = `translateX(${-f * sp.w}px)`)); };
  const at = (x, lift) => `translate(${Math.round(x - sp.w / 2)}px,${Math.round(innerHeight - sp.h - lift)}px)`;
  let x = -sp.w / 2 - 6, lift = high, tilt = 0;
  const to = async (x1, lift1, ms, tilt1 = tilt, easing = "linear") => {
    if (run.dead) return false;
    const a = run.fx(el, [{ transform: at(x, lift) }, { transform: at(x1, lift1) }], { duration: ms, easing, fill: "forwards" });
    const b = run.fx(el.sq, [{ transform: `rotate(${tilt}deg)` }, { transform: `rotate(${tilt1}deg)` }], { duration: Math.min(ms, 420), fill: "forwards" });
    x = x1; lift = lift1; tilt = tilt1;
    el.style.transform = at(x1, lift1);
    el.sq.style.transform = `rotate(${tilt1}deg)`;
    const ok = await a.finished.then(() => true, () => false);
    a.cancel(); b.cancel();
    return ok && !run.dead;
  };
  el.style.transform = at(x, lift);
  el.sq.style.transformOrigin = "50% 100%";
  const flat = P.storm, frames = (a, b, ms) => { if (flat) { pose(7); return; } let k = 0; const tick = () => { if (run.dead || !el.isConnected || el.dataset.beat !== a + ":" + b) return; pose(k++ % 2 ? b : a); run.later(ms, tick); }; el.dataset.beat = a + ":" + b; tick(); };
  if (P.cold) {
    let next = 0;
    follow(run, el, (pos) => {
      const now = performance.now();
      if (now < next || !shown(el)) return;
      next = now + 1500;
      for (const m of [[-14, 40], [20, 40]]) rise(run, run.stage, S.breath, pos.x + m[0], pos.top + m[1] + 5, { up: 4, ms: 1200, dx: 12, hold: 0.7, clear: true });
    }, 120);
  }
  const still = () => { el.dataset.beat = ""; };
  try {
    frames(0, 1, 520);
    if (P.fog) {
      // heard first: notes of their song out of the grey
      run.fx(el, [{ opacity: 0 }, { opacity: 0 }], { duration: 3000 });
      for (let i = 0; i < 6; i++) run.later(i * 450, () => rise(run, run.stage, S.note, 18 + (i % 3) * 14, innerHeight - 40, { up: 34, ms: 1500, clear: true }));
      if (!(await run.sleep(2600))) return;
      run.fx(el, [{ opacity: 0 }, { opacity: 0.55, offset: 0.5 }, { opacity: 1 }], { duration: 4500 });
    } else run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
    // 1: down the river, very sure of themselves
    if (!(await to(Math.max(sp.w / 2 + 2, weir - sp.w + 4), high, 7200))) return;
    // 2: they see what is coming, and hold on
    el.dataset.sfBeat = "2";
    still();
    const edge = weir - 18, slow = to(edge, high, 6800, 0, "ease-out");
    if (name === "tub") frames(2, 3, 450);
    else if (name === "bed") { still(); pose(flat ? 7 : 2); if (!(await run.sleep(1700))) return; pose(flat ? 7 : 3); }
    else if (!flat) {
      pose(2);
      for (const f of [3, 4, 5, 6]) { if (!(await run.sleep(f === 3 ? 1500 : 800))) return; pose(f); }
    } else pose(7);
    if (!(await slow)) return;
    // 3: over the edge, in two slants, and a splash
    el.dataset.sfBeat = "3";
    still();
    const back = name === "sofa", s = back ? -1 : 1;
    pose(flat ? 7 : name === "tub" ? 4 : name === "bed" ? 4 : 8);
    if (!(await to(weir + 4, high - 5, 650, s * 17))) return;
    if (!(await run.sleep(500))) return;
    if (!(await to(weir + 26, low + 8, 650, s * 32))) return;
    if (!(await run.sleep(500))) return;
    if (!(await to(weir + 40, low - 4, 300, 0))) return;
    for (const dx of [-30, 0, 34]) puff(run, weir + 40 + dx, innerHeight - 30, { n: 14, spread: 46, colour: "#4f8fd0", ms: 900, dy: -30, fixed: true });
    if (!(await to(weir + 42, low, 300))) return;
    // 4: all still on it, wet, arms up
    el.dataset.sfBeat = "4";
    const rest = Math.min(W - sp.w / 2 - 2, weir + 70);
    pose(name === "sofa" ? 8 : 4);
    const drift = to(rest, low, 7600);
    if (name === "tub" && !flat) {
      if (!(await run.sleep(1800))) return;
      pose(5);
      if (!(await run.sleep(1300))) return;
      pose(6);
      for (let i = 0; i < 5; i++) run.later(i * 350, () => puff(run, x - 26, innerHeight - lift - 50, { n: 4, spread: 6, colour: "#74ade4", ms: 500, dy: 26, fixed: true }));
      if (!(await run.sleep(2200))) return;
      pose(4);
    }
    if (!(await drift)) return;
    el.dataset.sfBeat = "5";
    // on down the river
    if (!(await to(W + sp.w / 2 + 6, low, Math.max(2500, ((W - x + sp.w) / Math.max(60, W / 9)) * 1000)))) return;
  } finally {
    still();
    el.remove();
    if (!run.dead) {
      const out = [above, drop].map((e) => run.fx(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 800, fill: "forwards" }).finished.catch(() => {}));
      await Promise.all([sea.remove(), ...out]);
    }
    above.remove();
    drop.remove();
    sea.el.remove();
  }
}
// the old couple looks on from the lowest card: a wave as the raft comes, claps when it is over
async function watchers(X0) {
  const c = lowest(byTop(DECOR.forPass(X0.run.owner), (q) => q.width >= 100 && q.room >= 56 && q.top < innerHeight - 90), { w: 90, up: 52 })[0];
  if (!c) return;
  await castOf(X0, false, async (X) => {
    const { C } = X, weir = innerWidth * 0.56, x = Math.round(Math.max(c.l + 70, Math.min(c.r - 56, weir)));
    const slots = [{ who: "oldm", x: x - 17, y: c.top, c }, { who: "oma", x: x + 17, y: c.top, c }];
    const M = slots.map((slot) => ({ slot, a: member(X, slot.who) }));
    const t0 = performance.now(), until = (t) => $(C.wait(Math.max(0, t - (performance.now() - t0))));
    await arrive(X, M, "plain", (m) => frame(X, m.a, "plain"));
    await beat(X, M, () => "plainW1", () => "plainW2", 3600);
    all(X, M, "plain");
    await until(18500);
    await beat(X, M, () => "clapA", () => "clapB", 6000, 320);
    all(X, M, "plain");
    await until(27000);
    await goOff(X, M, "plain");
  });
}

// ---- one sequence: one scene
async function show(run, ctx) {
  const D = diaryOf(run, "saDate", { turn: {}, raft: 0 }), P = planOf(ctx), list = P.scenes, key = list.join("-");
  if (!(await run.settle(1500))) return;
  const n = D.turn[key] || 0, scene = list[n % list.length];
  D.turn[key] = n + 1;
  const X0 = { run, ctx, P, look: LOOKS.of(ctx), decos: [] };
  if (scene === "rafts") {
    X0.raft = raftOf(D.raft++);
    await Promise.all([rafts(X0), watchers(X0)]);
  } else {
    try {
      await { build, caps, choir, stroll, bell: ringing }[scene](X0);
    } finally {
      for (const d of X0.decos) if (d && !d.dead) DECOR.retire(d);
    }
  }
  await run.sleep(900);
}

defineSeason({
  id: "sista-april-se",
  name: "Sista april",
  aka: ["Valborg i Uppsala"],
  since: "0.3.7",
  cultures: ["sweden"],
  date: DATE.fixed(4, 30),
  region: "Uppland",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "crowd", select: '[data-sf-actor="crowd"]' },
  },
  internals: {
    ART, sheets, F, NAMES, BF, WHO, CROWD, RAFTS, VARS, sceneOf, planOf, raftOf, crowdSlots, choirSlots, pairOf,
  },
});

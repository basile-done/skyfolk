// horn-dance-gb: Abbots Bromley Horn Dance (Wakes Monday, the Monday after the first Sunday after 4 September; Staffordshire): six dancers fetch old reindeer horns from the church door, dance a winding line and two facing rows, rest at a farm, and carry them back in the evening; no lead-up, no afterglow
//
// The horns are carried on a short pole before the chest, never worn. The
// Bowman's arrow never leaves the bow and points at the ground. No service, no
// drink. The wait at the door, the rest at the farm, the horse's blue cloth,
// the boy's hat, the clothes of Bowman, Maid Marian and player, the grip of
// the pole and everything the weather changes are the show's own.

// ---- art
const HD_PAL = {
  ...PAL,
  R: "#b9582f", Q: "#86391d", V: "#a6d182", T: "#bcdc99", q: "#6a9450", G: "#2c5734", H: "#c9a46a", h: "#97763f",
  W: "#e9e7e0", X: "#f6f2e4", x: "#cfc6ab", Z: "#a87440", z: "#714823", D: "#73482a", M: "#c3ccd6", m: "#6f7884",
  J: "#3f8a4a", j: "#2b6134", B: "#805634", P: "#8a5d8f", p: "#653f6c", L: "#ece8f6", I: "#bfe2ff", S: "#cfe1f6",
  C: "#8a5a33", c: "#66401f", U: "#2f62b8", F: "#cf3f3a", E: "#b0b0a8", f: "#7d7d76", O: "#8d5c35", A: "#66401f",
  K: "#2b2320", Y: "#f6c56a", N: "#b15a42", i: "#dcbba6", t: "#b38a5c",
};
const GW = 28, GH = 32, CX = 13; // every figure's grid: feet on the last row, the middle at column 13

// Walking legs: [rear foot, front foot] shifts from the hip, per step frame.
const STEPS = [[-3, 3], [-1, 1], [3, -3], [1, -1]];
function legs(g, hip, o, walk) {
  const [P, H] = pen(g), len = GH - hip, [a, b] = walk == null ? [-1, 1] : STEPS[walk];
  [[CX - 2, a, walk === 1], [CX + 1, b, walk === 3]].forEach(([x0, s, up]) => {
    for (let i = 0; i < len; i++) {
      const x = x0 + Math.round((s * i) / Math.max(1, len - 1)), y = hip + i - (up && i >= len - 2 ? 1 : 0);
      const c = i >= len - 1 ? "k" : i >= len * 0.55 ? o.sock : i === 1 && o.leaf ? "q" : o.trouser;
      H(x, x + 1, y, c);
      if (i === len - 1) P(x + 2, y, "k");
    }
  });
}
// The head, its chin at row ty - 1. o.hat: a hat's colour; h: { dx, dy, shut, back, smile, open }.
function head(g, ty, o, h = {}) {
  const [P, H, V] = pen(g), x = CX + (h.dx || 0), t = ty + (h.dy || 0), d = h.back ? -1 : 1, X = (i) => (d > 0 ? x + i : x + 1 - i);
  for (let y = t - 4; y <= t - 1; y++) H(x - 2, x + 3, y, "s");
  V(X(-3), t - 4, t - 2, o.hair);
  if (o.longHair) { V(X(-3), t - 4, t + 2, o.hair); V(X(-4), t - 2, t + 2, o.hair); }
  if (h.shut) { H(x - 1, x, t - 3, "a"); H(x + 2, x + 3, t - 3, "a"); }
  else { P(X(0), t - 3, "k"); P(X(2), t - 3, "k"); }
  if (o.glasses) { for (const e of [0, 2]) { P(X(e), t - 4, "m"); P(X(e), t - 2, "m"); } P(X(-1), t - 3, "m"); P(X(1), t - 3, "I"); P(X(3), t - 3, "m"); }
  if (h.grin) { P(X(-1), t - 2, "k"); P(X(3), t - 2, "k"); H(Math.min(X(0), X(2)), Math.max(X(0), X(2)), t - 1, "w"); }
  else if (h.smile) { P(X(0), t - 2, "Q"); H(Math.min(X(1), X(2)), Math.max(X(1), X(2)), t - 1, "Q"); P(X(3), t - 2, "Q"); }
  else H(Math.min(X(1), X(2)), Math.max(X(1), X(2)), t - 1, h.open ? "k" : "Q");
  if (o.freckles && !h.grin) { P(X(-1), t - 2, "l"); P(X(3), t - 2, "l"); P(X(1), t - 2, "l"); }
  if (o.lines) { P(X(-1), t - 3, "l"); P(X(3), t - 3, "l"); }
  if (o.moustache) H(Math.min(X(0), X(3)), Math.max(X(0), X(3)), t - 2, "k");
  if (o.beard) { H(x - 2, x + 3, t - 1, "W"); H(x - 1, x + 3, t, "W"); H(x, x + 2, t + 1, "W"); V(X(-2), t - 3, t - 1, "W"); H(Math.min(X(1), X(2)), Math.max(X(1), X(2)), t - 1, "Q"); }
  if (o.hat) { H(x - 2, x + 2, t - 7, o.hat); H(x - 2, x + 3, t - 6, o.hat); H(x - 2, x + 3, t - 6, "h"); H(x - 4, x + 5, t - 5, o.hat); }
  else { H(x - 2, x + 2, t - 6, o.hair); H(x - 3, x + 3, t - 5, o.hair); }
}
// A 2 px arm from the shoulder over the elbow to the hand.
function arm(g, pts, c, o, hand = "s") {
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], bare = o.hot && i === pts.length - 1, ch = bare ? "s" : c;
    line(g, x0, y0, x1, y1, ch);
    line(g, x0, y0 + 1, x1, y1 + 1, ch);
  }
  const [hx, hy] = pts[pts.length - 1];
  hl(g, hx, hx + 1, hy, o.gloves ? "F" : hand); hl(g, hx, hx + 1, hy + 1, o.gloves ? "F" : hand);
}
// ---- the horns: a wide pair of reindeer antlers on a carved wooden deer's head, on a short pole
const BEAM = [[[2, 1], [6, 1], [9, -2], [11, -5], [11, -8], [9, -11], [7, -12]], [[9, -2], [12, -2], [13, -4]], [[11, -6], [13, -8], [13, -10]], [[10, -10], [7, -8]]];
// sh: the shoulder row. o: c the antlers ("white" or "brown"), narrow (turned sideways), snow, wet, pole (its last row).
function hornsOn(g, sh, o) {
  const main = o.c === "white" ? "X" : "Z", shade = o.c === "white" ? "x" : "z", k = o.narrow ? 0.5 : 1;
  const tmp = grid(g[0].length, g.length);
  BEAM.forEach((pts, n) => {
    for (let i = 1; i < pts.length; i++) for (const side of [1, -1]) {
      const at = ([dx, dy]) => [side > 0 ? CX + Math.round(dx * k) : CX + 1 - Math.round(dx * k), sh + dy];
      const [x0, y0] = at(pts[i - 1]), [x1, y1] = at(pts[i]);
      line(tmp, x0, y0, x1, y1, main);
      if (n === 0) line(tmp, x0, y0 + 1, x1, y1 + 1, shade);
    }
  });
  for (let y = 0; y < g.length; y++) for (let x = 0; x < g[0].length; x++) if (tmp[y][x] !== ".") g[y][x] = tmp[y][x];
  if (o.snow) for (let y = 1; y < g.length; y++) for (let x = 0; x < g[0].length; x++) if (tmp[y][x] !== "." && tmp[y - 1][x] === ".") { g[y - 1][x] = "S"; g[y][x] = "S"; }
  if (o.wet) for (let y = 0; y < g.length; y++) for (let x = 0; x < g[0].length; x++) if (tmp[y][x] !== "." && (x * 3 + y) % 7 === 0) g[y][x] = "v";
  const [P, H, V] = pen(g);
  V(CX, sh + 5, o.pole || sh + 9, "b"); V(CX + 1, sh + 5, o.pole || sh + 9, "A");
  H(CX - 2, CX + 2, sh + 1, "D"); H(CX - 2, CX + 3, sh + 2, "D"); H(CX - 1, CX + 4, sh + 3, "D"); H(CX + 1, CX + 5, sh + 4, "D");
  P(CX - 1, sh + 1, "A"); P(CX + 1, sh + 2, "k"); P(CX + 4, sh + 3, "r"); P(CX + 5, sh + 4, "k"); H(CX + 2, CX + 3, sh + 4, "r");
}
// ---- the dancers
const DANCERS = {
  w1: { c: "white", hair: "W", beard: true, ty: 17 }, w2: { c: "white", hair: "a", longHair: true, ty: 15 }, w3: { c: "white", hair: "b", stout: true, ty: 17 },
  b1: { c: "brown", hair: "M", longHair: true, ty: 19 }, b2: { c: "brown", hair: "l", thin: true, ty: 16, lanky: true }, b3: { c: "brown", hair: "k", moustache: true, ty: 17 },
};
const F = { walk: 0, stand: 4, shrug: 5, side: 6, kneel: 7, empty: 9, walkE: 10, rubStand: 14, sit: 16, sitRub: 17, asleep: 19, wake: 20, stoop: 21, hatUp: 22, reach: 23, wrists: 24, handle: 25, nod: 26, walkRub: 27, back: 29, high: 30, pour: 34 };
const POSES = [
  ...[0, 1, 2, 3].map((walk) => ({ walk, horns: true })), { horns: true }, { horns: true, shrug: true }, { horns: true, narrow: true },
  { horns: true, kneel: 0 }, { horns: true, kneel: 1 }, { tall: true },
  ...[0, 1, 2, 3].map((walk) => ({ walk })), { rub: 0 }, { rub: 1 },
  { sit: true }, { sit: true, rub: 0 }, { sit: true, rub: 1 }, { sit: true, asleep: true }, { sit: true, wake: true }, { stoop: true },
  { sit: true, hatUp: true }, { sit: true, reach: true }, { sit: true, wrists: true }, { handle: true }, { nod: true }, { walk: 0, rub: 0 }, { walk: 2, rub: 1 }, { sit: true, back: true },
  ...[0, 1, 2, 3].map((walk) => ({ walk, horns: true, high: true })), { sit: true, pour: true },
];
// One frame. o: the dancer; p: the pose; w: the weather (wet, scarf, gloves, hot, strings, low, snow, flap).
function dancerFrame(o, p, w) {
  const g = grid(GW, GH), [P, H, V] = pen(g);
  const shirt = o.c === "white" ? "R" : "V", leafS = o.c === "white" ? "Q" : "q", vest = o.c === "white" ? "V" : "R";
  let ty = o.ty;
  if (p.tall && o.lanky) ty -= 3;
  if (p.stoop && o.lanky) ty += 2;
  if (p.kneel != null) ty = 22;
  if (p.sit) ty = 22 + (o.ty > 17 ? 1 : 0);
  const hip = ty + 7, half = o.stout ? 4 : o.thin ? 2 : 3, L = CX - half, R = CX + half + 1;
  if (p.sit) {
    H(CX - 2, CX + 5, 29, "T"); H(CX - 2, CX + 5, 30, "T"); P(CX + 1, 29, "q");
    for (let y = 29; y <= 31; y++) H(CX + 5, CX + 6, y, y === 31 ? "k" : "G");
    H(CX + 5, CX + 8, 31, "k"); H(CX + 3, CX + 4, 31, "G");
  } else if (p.kneel != null) {
    const s = p.kneel;
    H(CX - 1, CX + 3, 29, "T"); H(CX + 2, CX + 4 + s, 30, "T"); H(CX + 3 + s, CX + 4 + s, 31, "T");
    H(CX - 6 + s, CX + 1, 31, "G"); H(CX - 7 + s, CX - 6 + s, 31, "k"); H(CX - 2, CX + 1, 30, "G");
  } else legs(g, hip, { trouser: "T", sock: "G", leaf: true }, p.walk);
  for (let y = ty; y < Math.min(hip, GH); y++) { H(L, R, y, vest); P(CX, y, "h"); }
  H(L + 1, R - 1, ty, shirt); P(CX - 1, ty + 1, leafS); P(CX + 2, ty + 1, leafS);
  head(g, ty, { ...o, hat: p.hatUp ? null : "H" }, p.asleep ? { dx: -2, dy: 1, shut: true } : p.nod ? { dx: 2, dy: 2, shut: true } : p.wake ? { open: true } : {});
  if (w.strings) { V(CX - 2, ty - 4, ty - 1, "r"); V(CX + 3, ty - 4, ty - 1, "r"); H(CX - 1, CX + 2, ty, "r"); }
  if (w.snow && !p.hatUp) { H(CX - 2, CX + 2, ty - 7 + (p.nod ? 2 : 0), "S"); H(CX - 4, CX - 3, ty - 5, "S"); H(CX + 4, CX + 5, ty - 5, "S"); }
  if (o.longHair && w.flap) { const x = w.flap > 0 ? CX + 4 : CX - 6; H(x, x + 2, ty - 1, o.hair); H(x + (w.flap > 0 ? 1 : 0), x + 2 + (w.flap > 0 ? 1 : 0), ty, o.hair); }
  if (w.wet) {
    for (let y = ty; y <= ty + 3; y++) H(L - (y > ty ? 1 : 0), R + (y > ty ? 1 : 0), y, y === ty + 3 ? "c" : "C");
    if (w.flap) { const x = w.flap > 0 ? R + 1 : L - 3; H(x, x + 2, ty + 2, "C"); H(x + (w.flap > 0 ? 1 : -1), x + 2 + (w.flap > 0 ? 1 : -1), ty + 3, "c"); }
  }
  if (w.scarf) {
    H(L + 1, R - 1, ty, "F"); H(L + 1, R - 1, ty + 1, "F");
    const x = w.flap > 0 ? R : w.flap < 0 ? L - 2 : L; V(x, ty + 1, ty + 4, "F"); V(x + 1, ty + 1, ty + 4, "r");
  }
  const arms = (l, r) => { arm(g, l, shirt, w); arm(g, r, shirt, w); };
  if (p.horns) {
    const sh = ty + (w.low ? 2 : 0) - (p.shrug ? 2 : 0) - (p.high ? 3 : 0); // high: carried clear over the others in passing
    hornsOn(g, sh, { c: o.c, narrow: p.narrow, snow: w.snow, wet: w.wet, pole: Math.min(GH - 2, sh + 9) });
    const b = Math.min(sh + 6, GH - 4);
    arms([[L, ty + 1], [L - 2, ty + 4], [CX - 2, b]], [[R, ty + 1], [R + 2, ty + 4], [CX + 2, b + 1]]);
  } else if (p.rub != null) {
    arm(g, [[L, ty + 1], [L - 1, ty + 4], [L - 1, Math.min(29, ty + 6)]], shirt, w);
    arm(g, [[R, ty + 1], [R + 5, ty + (p.rub ? -2 : 3)], [R - 1 - (p.rub ? 1 : 0), ty]], shirt, w);
  } else if (p.hatUp) {
    arm(g, [[L, ty + 1], [L - 1, ty + 4], [L - 1, ty + 6]], shirt, w);
    arm(g, [[R, ty + 1], [R + 4, ty - 1], [R + 3, ty - 7]], shirt, w);
    H(R + 1, R + 6, ty - 9, "H"); H(R + 2, R + 5, ty - 11, "H"); H(R + 2, R + 5, ty - 10, "h");
  } else if (p.wake) arms([[L, ty + 1], [L - 4, ty - 1], [L - 5, ty - 6]], [[R, ty + 1], [R + 4, ty - 1], [R + 4, ty - 6]]);
  else if (p.reach) arms([[L, ty + 1], [L, ty + 4], [CX - 1, ty + 4]], [[R, ty + 1], [R + 3, ty + 3], [R + 7, ty + 2]]);
  else if (p.back) arms([[L, ty + 1], [L - 3, ty + 3], [L - 7, ty + 2]], [[R, ty + 1], [R, ty + 4], [CX + 1, ty + 4]]);
  else if (p.wrists) arms([[L, ty + 1], [CX, ty + 5], [R + 4, ty + 4]], [[R, ty + 1], [R + 3, ty + 3], [R + 7, ty + 4]]);
  else if (p.pour) arms([[L, ty + 1], [L - 1, ty + 4], [L - 1, ty + 6]], [[R, ty + 1], [R + 3, ty - 1], [R, ty - 4]]);
  else if (p.handle) arms([[L, ty + 1], [L - 1, ty + 4], [L - 1, ty + 7]], [[R, ty + 1], [R + 3, ty + 3], [R + 7, ty + 4]]);
  else {
    const s = p.walk == null ? 0 : [2, 0, -2, 0][p.walk], e = Math.min(29, ty + 6);
    arms([[L - 1, ty + 1], [L - 2, ty + 3], [L - 2 - s, e]], [[R, ty + 1], [R + 1, ty + 3], [R + 1 + s, e]]);
  }
  // the oak leaves: darker specks on the shirt and the trousers
  for (let y = ty; y < GH; y++) for (let x = 0; x < GW; x++) if ((x + 2 * y) % 5 === 0) { if (g[y][x] === shirt) g[y][x] = leafS; else if (g[y][x] === "T") g[y][x] = "q"; }
  return out(g);
}
// ---- the others
// The Bowman: a green jacket, freckles, a small bow with an arrow through it, pointed at the ground.
function bowmanFrame(p, w) {
  const g = grid(GW, GH), [P, H, V] = pen(g), ty = 19;
  legs(g, ty + 7, { trouser: "a", sock: "a" }, p.walk);
  for (let y = ty; y < ty + 7; y++) H(CX - 3, CX + 3, y, y === ty + 6 ? "j" : "J");
  head(g, ty, { hair: "b", freckles: true, hat: null }, { grin: p.smile, dy: p.smile ? -1 : 0 });
  if (w.wet) for (let y = ty; y <= ty + 3; y++) H(CX - 4, CX + 4, y, "C");
  if (w.scarf) { H(CX - 2, CX + 3, ty, "F"); V(CX - 3, ty, ty + 4, "F"); }
  const pull = p.drawn ? 3 : 0, ax = CX + 5, ay = ty + 3; // the arrow runs from (ax, ay) down and forward
  arm(g, [[CX + 3, ty + 1], [CX + 7, ty + 3], [CX + 8, ty + 7]], "J", w);
  const bowPts = [[3, 11], [7, 11], [10, 8], [11, 4]];
  for (let i = 1; i < bowPts.length; i++) for (const o2 of [0, 1]) line(g, CX + bowPts[i - 1][0], ty + bowPts[i - 1][1] - o2, CX + bowPts[i][0], ty + bowPts[i][1] - o2, "b");
  if (p.drawn) { line(g, CX + 3, ty + 10, ax - pull + 1, ay - pull, "W"); line(g, CX + 10, ty + 4, ax - pull + 1, ay - pull, "W"); }
  else line(g, CX + 4, ty + 10, CX + 10, ty + 4, "W");
  line(g, ax - pull, ay - pull, ax + 6 - pull, ay + 9 - pull, "l");
  H(ax + 5 - pull, ax + 7 - pull, ay + 9 - pull, "m"); P(ax + 7 - pull, ay + 10 - pull, "m");
  H(ax - pull - 2, ax - pull, ay - pull, "r"); V(ax - pull, ay - pull - 2, ay - pull, "r");
  arm(g, [[CX - 3, ty + 1], [CX - 4, ty + 4], [ax - pull - 1, ay - pull + 1]], "J", w);
  return out(g);
}
const BOW = [...[0, 1, 2, 3].map((walk) => ({ walk })), {}, { drawn: true }, { clack: true }, { smile: true }];
// The triangle boy: about eight, a tan hat too big for him, a steel triangle on a string and a beater.
function boyFrame(p, w) {
  const g = grid(GW, GH), [P, H, V] = pen(g);
  const low = p.sit || p.crouch, ty = low ? 24 : 20, onHead = !(p.bare || p.holding);
  if (low) { H(CX - 2, CX + 4, 29, "a"); H(CX - 2, CX + 4, 30, "a"); V(CX + 4, 30, 31, "a"); H(CX + 3, CX + 6, 31, "k"); }
  else legs(g, ty + 6, { trouser: "a", sock: "b" }, p.walk);
  for (let y = ty; y < Math.min(ty + 6, 30); y++) H(CX - 3, CX + 3, y, "u");
  head(g, ty, { hair: "b" }, { back: p.look, dy: p.crouch ? 1 : p.look ? -1 : 0, dx: p.look ? -3 : 0 });
  const hat = (x, y) => { H(x - 3, x + 3, y - 3, "H"); H(x - 3, x + 4, y - 2, "H"); H(x - 3, x + 4, y - 1, "h"); H(x - 6, x + 7, y, "H"); };
  if (onHead) hat(CX, ty - 3 + (p.crouch ? 1 : 0));
  if (onHead && w.snow) { H(CX - 3, CX + 3, ty - 6, "S"); H(CX - 6, CX - 4, ty - 3, "S"); H(CX + 5, CX + 7, ty - 3, "S"); }
  if (w.wet) for (let y = ty; y <= ty + 2; y++) H(CX - 4, CX + 4, y, "C");
  if (w.scarf) { H(CX - 2, CX + 3, ty, "F"); V(CX - 3, ty, ty + 3, "F"); }
  const tri = (x, y) => { V(x + 3, y - 1, y, "k"); line(g, x + 3, y + 1, x, y + 6, "M"); line(g, x + 3, y + 1, x + 6, y + 6, "M"); line(g, x, y + 6, x + 4, y + 6, "M"); };
  const l = (pts) => arm(g, pts, "u", w), up = ty;
  const hold = () => { l([[CX + 3, ty + 1], [CX + 7, ty + 3], [CX + 9, up - 1]]); tri(CX + 6, up + 1); }; // the triangle's hand
  if (p.hand) { hold(); l([[CX - 3, ty + 1], [CX - 7, ty - 1], [CX - 5, ty - 3]]); }
  else if (p.holding === "chest") { hold(); hat(CX - 5, ty + 3); l([[CX - 3, ty + 1], [CX - 6, ty + 4], [CX - 6, ty + 3]]); }
  else if (p.holding === "ground") { hold(); hat(CX - 7, 31); l([[CX - 3, ty + 1], [CX - 7, ty + 2], [CX - 8, 28]]); }
  else if (p.crouch) { hold(); l([[CX - 3, ty + 1], [CX - 7, ty + 2], [CX - 8, 28]]); }
  else if (p.rub) { hold(); l([[CX - 3, ty + 1], [CX - 7, ty - 2], [CX - 1, ty - 6]]); }
  else {
    hold();
    const bx = p.stroke ? CX + 8 : CX + 3;
    l([[CX - 3, ty + 1], [CX - 3, ty + 4], [bx - 2, ty + 3]]);
    line(g, bx - 1, ty + 3, bx + 2, p.stroke ? ty + 4 : ty + 1, "M");
  }
  return out(g);
}
const BOY = [...[0, 1, 2, 3].map((walk) => ({ walk })), {}, { stroke: true }, { look: true }, { sit: true }, { sit: true, stroke: true }, { sit: true, look: true },
  { hand: true }, { holding: "chest" }, { crouch: true, holding: "ground" }, { crouch: true, bare: true }, { rub: true, bare: true },
  ...[0, 1, 2, 3].map((walk) => ({ walk, bare: true })), { bare: true }];
// The Hobby Horse: a rider in a frame, a small horse's head and tail, a blue cloth to the knee; the jaw snaps.
function horseFrame(p, w) {
  const g = grid(GW, GH), [P, H, V] = pen(g), ty = 15, fl = w.flap || 0;
  legs(g, 27, { trouser: "a", sock: "a" }, p.walk);
  for (let y = ty; y < ty + 7; y++) H(CX - 3, CX + 2, y, "N");
  head(g, ty, { hair: "a", hat: "H" });
  if (w.snow) H(CX - 2, CX + 2, ty - 7, "S");
  if (w.wet) for (let y = ty; y <= ty + 3; y++) H(CX - 4, CX + 3, y, "C");
  if (w.scarf) H(CX - 2, CX + 2, ty, "F");
  // the tail, the cloth on its frame, the neck and head
  if (!fl) { line(g, CX - 9, 22, CX - 11, 27, "a"); line(g, CX - 8, 22, CX - 10, 28, "a"); }
  for (let y = 21; y <= 28; y++) H(CX - 9 + (y === 21 ? 1 : 0) + (y > 23 ? fl * Math.ceil((y - 23) / 2) : 0), CX + 8 + (y === 21 ? -1 : 0) + (y > 23 ? fl * Math.ceil((y - 23) / 2) : 0), y, y === 28 ? "y" : "U");
  for (let x = CX - 7; x <= CX + 6; x += 4) V(x, 23, 26, "v");
  if (fl) for (const dy of [0, 1, 2]) line(g, CX - 9, 21 + dy, CX - 9 + (fl > 0 ? 7 : -5), 19 + dy, "a");
  for (let y = 14; y <= 21; y++) { const x = CX + 6 + Math.round((21 - y) / 3); H(x, x + 2, y, "b"); P(x, y, "k"); }
  H(CX + 8, CX + 11, 11, "b"); H(CX + 8, CX + 13, 12, "b"); H(CX + 8, CX + 14, 13, "b"); P(CX + 11, 12, "k"); V(CX + 8, 9, 10, "b"); P(CX + 14, 13, "k");
  if (p.jaw) { H(CX + 8, CX + 9, 14, "b"); H(CX + 9, CX + 10, 16, "b"); H(CX + 9, CX + 13, 17, "b"); H(CX + 10, CX + 12, 15, "r"); P(CX + 12, 14, "w"); P(CX + 12, 16, "w"); }
  else { H(CX + 9, CX + 13, 14, "l"); H(CX + 9, CX + 12, 15, "b"); }
  arm(g, [[CX + 2, ty + 1], [CX + 4, ty + 4], [CX + 6, ty + 5]], "N", w);
  arm(g, [[CX - 3, ty + 1], [CX - 5, ty + 3], [CX - 5, ty + 5]], "N", w);
  return out(g);
}
const HORSE = [...[0, 1, 2, 3].map((walk) => ({ walk })), {}, { jaw: true }];
// The Fool: motley in two colours, a bladder like a small balloon on a stick.
function foolFrame(p, w) {
  const g = grid(GW, GH), [P, H, V] = pen(g), ty = 17;
  legs(g, ty + 7, { trouser: "F", sock: "y" }, p.walk);
  for (let y = ty; y < ty + 7; y++) { H(CX - 3, CX, y, y % 4 < 2 ? "F" : "y"); H(CX + 1, CX + 4, y, y % 4 < 2 ? "y" : "F"); }
  head(g, ty, { hair: "a", lines: true }, { smile: true });
  H(CX - 2, CX, ty - 6, "F"); H(CX + 1, CX + 3, ty - 6, "y"); H(CX - 3, CX + 4, ty - 5, "F"); line(g, CX - 2, ty - 6, CX - 6, ty - 7, "F"); line(g, CX + 3, ty - 6, CX + 7, ty - 7, "y"); P(CX - 6, ty - 6, "y"); P(CX + 7, ty - 6, "F");
  if (w.wet) for (let y = ty; y <= ty + 2; y++) H(CX - 4, CX + 5, y, "C");
  if (w.scarf) H(CX - 2, CX + 3, ty, "u");
  arm(g, [[CX - 3, ty + 1], [CX - 5, ty + 4], [CX - 5, ty + 6]], "y", w);
  const u = p.wag ? 2 : 0;
  line(g, CX + 9 + u, ty - 2, CX + 7, ty + 5, "b");
  for (let y = ty - 7; y <= ty - 3; y++) H(CX + 8 + u + (y === ty - 7 || y === ty - 3 ? 1 : 0), CX + 12 + u - (y === ty - 7 || y === ty - 3 ? 1 : 0), y, "l");
  P(CX + 9 + u, ty - 6, "w");
  arm(g, [[CX + 4, ty + 1], [CX + 6, ty + 4], [CX + 7, ty + 3]], "F", w);
  return out(g);
}
const FOOL = [...[0, 1, 2, 3].map((walk) => ({ walk })), {}, { wag: true }];
// Maid Marian: a long plain dress and a veil, a ladle hanging at her belt.
function marianFrame(p, w) {
  const g = grid(GW, GH), [P, H, V] = pen(g), ty = 17, fl = w.flap || 0, step = p.walk == null ? 0 : [1, 0, -1, 0][p.walk];
  for (let y = ty; y < 31; y++) { const k = y < ty + 7 ? 3 : 3 + Math.floor((y - ty - 5) / 3); H(CX - k + (y > 28 ? fl : 0), CX + 1 + k + (y > 28 ? fl + Math.max(0, step) : 0), y, y === ty + 6 ? "h" : "P"); }
  for (let y = ty + 9; y < 31; y++) P(CX + 1 + step, y, "p");
  H(CX - 1 - step, CX - step, 31, "k"); H(CX + 3 + step, CX + 4 + step, 31, "k");
  head(g, ty, { hair: "a", longHair: true });
  H(CX - 3, CX + 3, ty - 6, "L"); H(CX - 3, CX + 3, ty - 5, "L"); H(CX - 3, CX + 3, ty - 5, "I");
  for (let y = ty - 4; y <= ty + 3; y++) { const b = Math.floor((y - ty + 6) / 3); if (fl > 0) H(CX + 4, CX + 4 + b * 2, y - 2, "L"); else H(CX - 4 - b * (fl ? 2 : 1), CX - 4, y - (fl ? 2 : 0), "L"); }
  if (w.wet) for (let y = ty; y <= ty + 3; y++) H(CX - 4, CX + 5, y, "C");
  if (w.scarf) H(CX - 2, CX + 3, ty, "F");
  arm(g, [[CX - 3, ty + 1], [CX - 5, ty + 4], [CX - 5, ty + 7]], "P", w);
  arm(g, [[CX + 4, ty + 1], [CX + 5, ty + 4], [CX + 5, ty + 7]], "P", w);
  V(CX + 2, ty + 7, ty + 10, "M"); H(CX + 1, CX + 3, ty + 11, "M"); H(CX + 1, CX + 3, ty + 12, "m");
  return out(g);
}
const MARIAN = [...[0, 1, 2, 3].map((walk) => ({ walk })), {}];
// The accordion player: round glasses, a brown coat, a tan hat.
function playerFrame(p, w) {
  const g = grid(GW, GH), [P, H, V] = pen(g), ty = 18;
  legs(g, ty + 7, { trouser: "a", sock: "a" }, p.walk);
  for (let y = ty; y < ty + 8; y++) H(CX - 3, CX + 3, y, "B");
  head(g, ty, { hair: "b", glasses: true, hat: "H", longHair: true });
  if (w.snow) H(CX - 2, CX + 2, ty - 7, "S");
  if (w.scarf) H(CX - 2, CX + 3, ty, "F");
  const wd = p.squeeze ? 10 : 7, x = CX - 1;
  for (let y = ty + 2; y <= ty + 7; y++) { H(x, x + wd, y, "F"); for (let i = 2; i < wd - 1; i += 2) P(x + i, y, "w"); P(x, y, "k"); P(x + 1, y, "k"); P(x + wd, y, "k"); P(x + wd - 1, y, "k"); }
  if (w.wet) { for (let y = ty; y <= ty + 1; y++) H(CX - 4, CX + 3, y, "C"); for (let y = ty + 2; y <= ty + 8; y++) H(CX - 4, x + Math.floor(wd / 2) - 1, y, "C"); for (let y = ty + 2; y <= ty + 8; y++) { P(x + Math.floor(wd / 2), y, "k"); if (y % 3 === 0) P(x + Math.floor(wd / 2) - 2, y, "Y"); } }
  arm(g, [[CX - 3, ty + 1], [CX - 5, ty + 5], [x, ty + 5]], w.wet ? "C" : "B", w);
  arm(g, [[CX + 3, ty + 1], [x + wd + 1, ty + 1], [x + wd, ty + 4]], w.wet ? "C" : "B", w);
  return out(g);
}
const PLAYER = [...[0, 1, 2, 3].map((walk) => ({ walk })), {}, { squeeze: true }];

// What the weather puts on the figures; F and A: the wind to the front or the back of a figure facing right.
const WEAR = {
  dry: {}, windF: { flap: 1 }, windA: { flap: -1 }, hot: { hot: true }, rain: { wet: true },
  stormF: { wet: true, strings: true, low: true, flap: 1 }, stormA: { wet: true, strings: true, low: true, flap: -1 },
  snow: { snow: true, scarf: true }, cold: { gloves: true }, snowcold: { snow: true, scarf: true, gloves: true },
};
const FIGS = {
  ...Object.fromEntries(Object.entries(DANCERS).map(([id, o]) => [id, [POSES, (p, w) => dancerFrame(o, p, w)]])),
  boy: [BOY, boyFrame], bowman: [BOW, bowmanFrame], horse: [HORSE, horseFrame], fool: [FOOL, foolFrame], marian: [MARIAN, marianFrame], player: [PLAYER, playerFrame],
};

// ---- things
// The church porch, 36 × 48: a gable with the plain cross, an arched door. f: 0 shut, 1 ajar, 2 open. hat: the boy's hat on the step. lamp: lit.
function porch(f, hat, lamp) {
  const g = grid(36, 48), [P, H, V] = pen(g);
  plainCross(g, 17, 0, "f");
  for (let y = 3; y <= 12; y++) { const k = (y - 3) * 2; H(Math.max(0, 16 - k), Math.min(35, 19 + k), y, "E"); H(Math.max(0, 16 - k), Math.max(0, 17 - k), y, "f"); H(Math.min(35, 18 + k), Math.min(35, 19 + k), y, "f"); }
  for (let y = 13; y <= 45; y++) { H(2, 33, y, "E"); for (let x = 3 + ((y >> 2) % 2) * 3; x < 33; x += 6) if (y % 4 > 0) P(x, y, y % 4 === 1 ? "f" : "E"); if (y % 4 === 0) H(2, 33, y, "f"); }
  // the arch
  const arch = (y) => (y === 14 ? 5 : y === 15 ? 7 : y === 16 ? 8 : y === 17 ? 9 : 10);
  for (let y = 14; y <= 45; y++) {
    const k = arch(y);
    P(17 - k, y, "f"); P(18 + k, y, "f");
    H(18 - k, 17 + k, y, f === 2 ? (y > 18 ? "Y" : "A") : "O");
    if (f !== 2) { for (let x = 11; x <= 25; x += 4) if (x > 18 - k && x < 17 + k) P(x, y, "A"); }
    if (f === 1) H(18 - k, 18 - k + 5, y, "K");
  }
  if (f !== 2) { H(10, 25, 24, "K"); H(10, 25, 38, "K"); P(22, 35, "y"); P(23, 35, "y"); P(22, 36, "y"); }
  else { V(8, 18, 45, "O"); V(9, 18, 45, "A"); }
  H(1, 34, 46, "f"); H(0, 35, 47, "E");
  if (lamp) { H(29, 31, 19, "k"); for (let y = 20; y <= 24; y++) H(29, 31, y, "Y"); H(29, 31, 25, "k"); P(30, 18, "k"); }
  if (hat) { // a round crown, a band and a wide brim, outlined against the door
    const t = grid(36, 48), [, T] = pen(t);
    T(23, 26, 40, "H"); T(22, 27, 41, "H"); T(22, 27, 42, "H"); T(22, 27, 43, "H"); T(22, 27, 44, "h"); T(19, 30, 45, "H"); T(20, 29, 46, "H");
    const at = (x, y) => (t[y] && t[y][x] && t[y][x] !== "." ? t[y][x] : null);
    for (let y = 38; y < 48; y++) for (let x = 17; x < 33; x++) if (at(x, y)) g[y][x] = at(x, y); else if (at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1)) g[y][x] = "k";
  }
  return out(g);
}
const PORCH = [0, 1, 2].flatMap((f) => [0, 1].flatMap((hat) => [0, 1].map((lamp) => porch(f, hat, lamp))));
const porchFrame = (d) => d.f * 4 + (d.hat ? 2 : 0) + (d.lamp ? 1 : 0);
// A set of horns leaning on the wall, its pole down to the ground.
function leaning(c, snow) {
  const g = grid(GW, 40);
  hornsOn(g, 13, { c, snow, pole: 39 });
  return out(g);
}
// A stretch of brick wall with its coping, 20 × 23 art.
const BRICK = (() => {
  const g = grid(20, 23), [P, H, V] = pen(g);
  H(0, 19, 0, "E"); H(0, 19, 1, "f");
  for (let y = 2; y < 23; y++) { H(0, 19, y, y % 4 === 1 ? "i" : "N"); if (y % 4 !== 1) for (let x = (Math.floor((y + 2) / 4) % 2) * 5; x < 20; x += 10) P(x, y, "i"); }
  return g.map((r) => r.join(""));
})();
// The cow behind the gate, facing left: 0 head down behind it, 1 head up over it.
function cow(up) {
  const g = grid(24, 30), [P, H, V] = pen(g), t = up ? 1 : 12;
  for (let y = 16; y <= 29; y++) H(11, 23, y, (y + 3) % 9 < 4 ? "K" : "w");
  for (let y = t + 9; y <= 22; y++) H(10, 15, y, "w");
  H(6, 13, t + 1, "w"); for (let y = t + 2; y <= t + 8; y++) H(5, 14, y, "w");
  for (let y = t + 1; y <= t + 6; y++) H(11, 14, y, "K");
  H(1, 4, t + 3, "K"); H(2, 4, t + 4, "s"); H(15, 18, t + 3, "K"); H(15, 17, t + 4, "s");
  V(6, t - 1, t, "l"); P(5, t - 1, "l"); V(13, t - 1, t, "l"); P(14, t - 1, "l");
  H(7, 8, t + 4, "k"); H(11, 12, t + 4, "k"); P(7, t + 3, "w"); P(12, t + 3, "w");
  for (let y = t + 8; y <= t + 11; y++) H(5, 13, y, "s"); H(6, 7, t + 9, "k"); H(11, 12, t + 9, "k");
  return out(g);
}
const GATE = (() => {
  const g = grid(24, 17), [P, H, V] = pen(g);
  V(0, 0, 16, "t"); V(1, 0, 16, "A"); V(22, 0, 16, "t"); V(23, 0, 16, "A");
  for (const y of [2, 7, 12]) { H(2, 21, y, "t"); H(2, 21, y + 1, "b"); }
  line(g, 2, 13, 21, 3, "t");
  return g.map((r) => r.join(""));
})();
// A water jug (spout to the right, handle to the left): standing, and tipped to pour, a hand on the handle.
const JUG = [
  ["............", "...mmmmmmmm.", "...mUUUUUWWm", "....mWWWWmm.", ".mmmmWWWWm..", "m...mWWWWm..", "m..mWWWWWWm.", "m..mUUUUUUm.", ".mmmWWWWWWm.", "....mWWWWm..", "....mmmmmm.."],
  ["...ssm......", "..mss.m.....", "..m..mWm....", "...mmWWWm...", "....mWWWWm..", "...mWWWWWWm.", "..mWWUUUWWm.", "..mWWWUUUWWm", "...mWWWWWUUm", "....mmWWmm..", "......mm...."],
];
const WATER = [["vv..", ".vU.", ".Uv.", ".vU.", "..vv", "..Uv", "..vU", "...v"], [".v..", ".Uv.", "..U.", ".vv.", "..Uv", "..vU", "...v", "..Uv"]];
const DROP = [[".U.", ".U.", "UgU", "UUU"]];
const BREATH = [[".mmm...", "mwwwmm.", "mwwwwwm", "mmwwwm.", "..mmm.."]];
const MARK = [["y...y", ".y.y.", ".....", "yy.yy", ".....", ".y.y.", "y...y"]];
const NOTE = [["..yy.", "..y.y", "..y..", "..y..", ".yy..", "yyy..", ".y..."], ["..yyy", "..y.y", "..y.y", "..y.y", ".yy.y", "yy.yy", "...y."]];

const art = (frames, o) => ({ frames, pal: HD_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(FIGS).flatMap(([id, [poses, make]]) => Object.entries(WEAR).map(([k, w]) => [`${id}_${k}`, art(poses.map((p) => make(p, w)))]))),
  porch: art(PORCH, { ring: false }), leanWhite: art([leaning("white"), leaning("white", true)]), leanBrown: art([leaning("brown"), leaning("brown", true)]),
  brick: art([BRICK], { ring: false }), cow: art([cow(0), cow(1)]), gate: art([GATE]), jug: art(JUG, { ring: false }), water: art(WATER, { ring: false }), drop: art(DROP, { ring: false }),
  breath: art(BREATH, { ring: false }), mark: art(MARK), note: art(NOTE),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check them)
const phaseOf = (ctx) => (ctx.phase === "night" && ctx.rising === true ? "small" : ctx.phase);
// The scenes of this part of the day, the first one opening.
function sceneOf(ctx) {
  const p = phaseOf(ctx);
  if (p === "small" || p === "dawn") return ["door"];
  if (p === "morning") return ["fetch", "line", "rows"];
  if (p === "afternoon") return ["field", "rows", "line"];
  if (p === "night") return ["back", "shut"];
  return ctx.lastPhase === "dusk" ? ["rows", "back", "shut"] : ["rows", "line"];
}
// What plays now and what the weather changes. st: what the date has seen.
function planOf(ctx, st = {}) {
  const p = phaseOf(ctx), list = sceneOf(ctx), n = st[p] || 0, f = ctx.family;
  let scene;
  if (list[0] === "back") scene = st.back ? "shut" : "back";
  else if (list[1] === "back") scene = n === 0 ? "rows" : st.back ? "shut" : "back";
  else if (list[0] === "fetch" || list[0] === "field") scene = n === 0 ? list[0] : list[1 + ((n - 1) % 2)];
  else scene = list[n % list.length];
  if (st.back && (p === "dusk" || p === "night")) scene = "shut";
  const storm = f === "storm" || f === "exceptional", wet = storm || f === "rain", snow = f === "snow", cold = ctx.band === "freezing";
  const hot = Number.isFinite(ctx.temperature) ? ctx.temperature >= 25 : ctx.band === "hot";
  const wind = windOf(ctx) >= 2;
  const wear = storm ? "storm" : wet ? "rain" : snow ? (cold ? "snowcold" : "snow") : cold ? "cold" : wind ? "wind" : hot ? "hot" : "dry";
  return { scene, phase: p, storm, wet, snow, cold, wind, hot, wear, fog: f === "fog", speed: storm ? 34 : 46, cycle: storm ? 440 : 640,
    stroll: p === "morning" || p === "afternoon" || p === "dusk" };
}
const tierOf = (w) => (w >= 480 ? "full" : w >= 240 ? "mid" : w >= 170 ? "small" : null);
// Who is on the card at each width.
const CAST = {
  full: { white: ["w1", "w2", "w3"], brown: ["b1", "b2", "b3"], extras: ["bowman", "boy", "horse", "player"] },
  mid: { white: ["w1", "w2"], brown: ["b1", "b2"], extras: ["bowman", "boy"] },
  small: { white: ["w1"], brown: ["b2"], extras: ["boy"] },
};
const hornsOf = (id) => (DANCERS[id] ? DANCERS[id].c : null);
// The two rows on a card w px wide: the spacing s in a row, the rows' fronts g apart, the middle (px from the card's left).
function rowsOn(w, storm) {
  const tier = tierOf(w), k = CAST[tier].white.length, tight = w < 270;
  const s = tight ? 32 : 38, g = storm ? 56 : tight ? 58 : tier === "small" ? 62 : 68;
  const half = g / 2 + (k - 1) * s;
  const left = half + (tier === "full" ? 62 : 26), right = half + (tier === "full" ? 164 : tier === "mid" ? 96 : 62);
  return { tier, k, s, g, mid: Math.round(Math.max(left, Math.min(w - right, (w - left - right) / 2 + left))) };
}

// ---- the card and its things
function cardFor(run, st) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.width >= 170 && c.top > 80 && c.top < innerHeight - 4);
  const rank = (c) => (c.width >= 480 ? 2 : c.width >= 240 ? 1 : 0);
  const kept = cards.find((c) => c.el === st.el);
  if (kept) return kept;
  const spot = { w: 80, up: 94 };
  for (const room of [96, 66, 0]) {
    const pool = cards.filter((c) => c.room >= room);
    if (!pool.length) continue;
    const best = Math.max(...pool.map(rank));
    const c = blankFirst(upperCards(pool.filter((k) => rank(k) === best), 170, 0.95), spot)[0] || pool.find((k) => rank(k) === best);
    st.el = c.el;
    return c;
  }
  return null;
}
const HANDLE_AT = 32; // where a figure stands (px right of the door's middle) with its hand on the handle
const doorAt = (w) => (w >= 480 ? 46 : w >= 240 ? 42 : 38); // the door's middle from the card's left
function porchFor(run, st, card, data) {
  if (st.door && !st.door.dead && st.door.data.el === card.el) { Object.assign(st.door.data, data); DECOR.redraw(st.door); return st.door; }
  if (st.door && !st.door.dead) DECOR.retire(st.door);
  const S = sprites();
  st.door = run.decorate({
    id: "hd-door", zone: "centre-top", at: doorAt(card.width) / card.width, w: S.porch.w, h: S.porch.h, sink: 2, slide: false,
    data: { el: card.el, f: 0, hat: false, lamp: false, ...data },
    pick: (cs) => cs.filter((c) => c.el === card.el),
    draw: (box) => {
      box.el.innerHTML = frameHtml(S.porch, porchFrame(box.data), 0, 0, { attrs: `data-porch data-f="${box.data.f}" data-hat="${box.data.hat ? 1 : 0}" data-lamp="${box.data.lamp ? 1 : 0}"` })
        + (box.data.lamp ? steadyGlowHtml(34, 62, 46, { opacity: 0.9 }) : "");
    },
    grow: (box) => fadeIn(box, 600), leave: fadeOut,
  });
  return st.door;
}
const setDoor = (d, o) => { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } };
// The farm on a card: the wall with the horns leaning on it, the gate and the cow.
function farmLayout(w) {
  const tier = tierOf(w), ids = tier === "full" ? ["b3", "b2", "b1", "w3", "w2", "w1"] : tier === "mid" ? ["b2", "b1", "w2", "w1"] : ["b2", "w1"];
  const s = tier === "full" ? 46 : w < 280 ? 30 : w < 340 ? 38 : 44, lead = tier === "full" ? 78 : 6;
  const wall = (ids.length - 1) * s + 56;
  const all = wall + 48 + (tier === "full" ? 78 : tier === "mid" ? 52 : 26);
  const x0 = Math.max(lead, Math.round((w - all - lead) / 2 + lead));
  return { tier, ids, s, x0, wall, xs: ids.map((_, i) => x0 + 26 + i * s), gate: x0 + wall };
}
function farmFor(run, st, card, P) {
  const S = sprites(), lay = farmLayout(card.width), W = lay.wall + 48;
  return run.decorate({
    id: "hd-farm", zone: "centre-top", at: (lay.x0 + W / 2) / card.width, w: W, h: 80, sink: 2, slide: false,
    data: { cow: 0 },
    pick: (cs) => cs.filter((c) => c.el === card.el),
    draw: (box) => {
      let html = "";
      for (let x = 0; x < lay.wall; x += 40) html += imgHtml(S.brick, Math.min(x, lay.wall - 40), box.h - 46);
      lay.ids.forEach((id, i) => {
        const sp = S[hornsOf(id) === "white" ? "leanWhite" : "leanBrown"];
        html += frameHtml(sp, P.snow ? 1 : 0, lay.xs[i] - lay.x0 - 29, box.h - sp.h + 1, { attrs: `data-lean="${hornsOf(id)}"` });
      });
      html += frameHtml(S.cow, box.data.cow, lay.wall - 2, box.h - S.cow.h, { attrs: `data-cow="${box.data.cow}"` });
      html += frameHtml(S.gate, 0, lay.wall - 2, box.h - S.gate.h, { attrs: "data-gate" });
      box.el.innerHTML = html;
    },
    grow: (box) => fadeIn(box, 600), leave: fadeOut,
  });
}

// ---- the figures
const DANCER = { name: "dancer" }; // the name, written out for the self-test's conformance check
const NAME = (id) => (DANCERS[id] ? DANCER.name : id);
const BARE = { boy: 1, bowman: 1, horse: 1, fool: 1, marian: 1, player: 1 };
const wearOf = (P, d) => (P.wear === "wind" || P.wear === "storm" ? P.wear + (d > 0 ? "F" : "A") : P.wear);
const sheet = (X, id, d) => X.S[`${id}_${wearOf(X.P, d)}`];
const standOf = (m) => (DANCERS[m.id] ? (m.horns ? F.stand : F.empty) : 4);
function figure(X, id, d = 1) {
  const { C, P, run, look } = X, m = { id, horns: !!DANCERS[id] && !X.empty };
  const a = C.actor(sheet(X, id, d), NAME(id), { cycle: P.cycle, speed: P.speed, dress: (el) => {
    el.dataset.who = id;
    if (m.horns) el.dataset.horns = hornsOf(id);
    LOOKS.dress(run, el, look, { umbrella: null });
    el.sq.style.transformOrigin = "50% 100%";
  } });
  m.a = a;
  C.place(a, -999, X.y, d);
  C.pose(a, standOf(m), d);
  if (P.cold) breathe(X, m);
  if (P.wet && m.horns) drip(X, m);
  return m;
}
// Breath at the mouth, in time with the steps.
function breathe(X, m) {
  const { run, P, S } = X, a = m.a, row = (DANCERS[m.id] ? DANCERS[m.id].ty : m.id === "boy" ? 22 : m.id === "horse" ? 15 : 18);
  follow(run, a.el, breather(run, [0, 0], { every: P.cycle * 2 - 300, fx: () => {
    if (+getComputedStyle(a.el).opacity > 0.5) rise(run, a.el, S.breath, a.w / 2 + a.d * 15, row * 2 + 4, { dx: a.d * 7, up: 6, ms: 1000, cls: "hd-breath" });
  } }), 150);
}
// Water dripping from the horns' tips: one drop at a time, from one tip and then the other.
function drip(X, m) {
  const { run, S } = X, a = m.a, sh = DANCERS[m.id].ty + (X.P.storm ? 2 : 0);
  [1, 51].forEach((x, i) => {
    a.el.fl.insertAdjacentHTML("beforeend", imgHtml(S.drop, x, (sh - 2) * 2, { attrs: "data-drip" }));
    const e = a.el.fl.lastElementChild;
    e.style.opacity = "0";
    run.fx(e, [{ transform: "translateY(0px)", opacity: 1 }, { transform: "translateY(26px)", opacity: 1, offset: 0.45 }, { transform: "translateY(30px)", opacity: 0, offset: 0.5 }, { transform: "translateY(30px)", opacity: 0 }], { duration: 1800, delay: i * 900, iterations: Infinity, easing: "linear" });
  });
}
const dry = (m) => m.a.el.querySelectorAll("[data-drip]").forEach((e) => e.remove());
const pose = (X, m, f, d = m.a.d) => X.C.pose(m.a, f, d);
// Turn a figure: what the wind blows stays on the same side of the screen.
function face(X, m, d, f = standOf(m)) {
  if (X.P.wind || X.P.storm) X.C.swap(m.a, sheet(X, m.id, d));
  pose(X, m, f, d);
  if (X.P.storm) m.a.el.sq.style.transform = `rotate(${d * 5}deg)`;
}
// The walking frames of a figure: with horns, without, or rubbing a shoulder.
const walkFrames = (X, m) => (DANCERS[m.id] ? (m.rub ? { from: F.walkRub, n: 2, ms: X.P.cycle } : { from: m.horns ? F.walk : F.walkE, n: 4, ms: X.P.cycle }) : { from: m.bare ? 15 : 0, n: 4, ms: X.P.cycle });
// Walk m to x (the sprite faces d, the way it goes unless given: a step back keeps the face forward).
function go(X, m, x, o = {}) {
  const { C } = X, a = m.a, d = o.d || Math.sign(x - a.x) || a.d, ms = o.ms || (Math.abs(x - a.x) / (o.speed || a.speed)) * 1000;
  if (Math.abs(x - a.x) < 1) return Promise.resolve(true);
  face(X, m, d, o.frames || walkFrames(X, m));
  const from = C.at(a, a.x, a.y), y = o.y != null ? o.y : a.y;
  a.x = x; a.y = y;
  return C.move(a.el, [from, C.at(a, x, y)], ms).then((ok) => { if (ok && !o.keep) pose(X, m, o.end != null ? o.end : standOf(m), d); return ok; });
}
function fade(X, el, from, to, ms, delay = 0) {
  if (X.C.halted || X.run.dead) return Promise.resolve(false);
  return X.C.move(el, [{ opacity: from }, { opacity: to }], ms, "linear", delay);
}
// In fog the horns come out of the grey before the people: the mask slides down off the figure.
function greyFirst(X, m, delay) {
  if (!X.P.fog || !m.horns) return;
  const st = m.a.el.sq.style, sh = DANCERS[m.id].ty * 2 + 2;
  Object.assign(st, { maskImage: "linear-gradient(#000 100px, rgba(0,0,0,.12) 106px)", maskSize: "100% 200px", maskRepeat: "no-repeat", maskPosition: `0px ${sh - 100}px` });
  X.run.later(delay + 1300, () => X.run.fx(m.a.el.sq, [{ maskPosition: `0px ${sh - 100}px` }, { maskPosition: "0px 0px" }], { duration: 1600, fill: "forwards" }).finished.then(() => { st.maskImage = ""; }, () => {}));
}
const showUp = (X, m, delay = 0, ms = 450) => { greyFirst(X, m, delay); return fade(X, m.a.el, 0, 1, ms, delay); };
// A group walks in from the card's end at x = edge, all together, each fading in as it passes the end. list: [[m, x]].
function enter(X, list, edge, d) {
  const dist = d > 0 ? Math.max(...list.map((l) => l[1])) - edge : edge - Math.min(...list.map((l) => l[1]));
  return Promise.all(list.map(([m, x, y]) => {
    const x0 = x - d * dist;
    X.C.place(m.a, x0, y != null ? y : m.a.y, d);
    m.a.el.style.opacity = "0";
    showUp(X, m, Math.max(0, (((edge - x0) * d) / m.a.speed) * 1000));
    return go(X, m, x, { d });
  }));
}
// And walks off at the other end, each fading out there.
function walkOff(X, list, edge, d) {
  if (!list.length) return Promise.resolve(true);
  const dist = d > 0 ? edge - Math.min(...list.map((m) => m.a.x)) : Math.max(...list.map((m) => m.a.x)) - edge;
  return Promise.all(list.map((m) => {
    fade(X, m.a.el, 1, 0, 450, Math.max(0, (((edge - m.a.x) * d) / m.a.speed) * 1000 - 450));
    return go(X, m, m.a.x + d * Math.max(20, dist), { d, keep: true });
  }));
}
const notes = (X, m, dx = 14, dy = 34) => { if (+m.a.el.style.opacity !== 0) rise(X.run, m.a.el, X.S.note, m.a.w / 2 + m.a.d * dx, dy, { up: 22, ms: 1300, frame: X.n++ % 2 }); };
// The music while on(): the accordion squeezes, the triangle rings.
async function music(X, on, player, boy) {
  for (let i = 0; on(); i++) {
    if (player && player.still) { pose(X, player, i % 2 ? 5 : 4); notes(X, player); }
    if (boy && boy.still && i % 2) notes(X, boy, 18, 40);
    if (!(await X.C.wait(560))) return;
  }
}
// A step of several together by dx each, facing as they face.
const stepAll = (X, list, dx, ms) => Promise.all(list.map((m) => go(X, m, m.a.x + dx, { d: m.a.d, ms })));
// The paint order: the figures given stand in front, in this order.
const front = (list) => list.forEach((m) => m.a.el.parentNode.appendChild(m.a.el));

// ---- the scenes
// Two rows facing each other; they meet, part and pass through; the Bowman and the horse keep time.
async function rows(X) {
  const { C, card, y, P, run } = X, L = rowsOn(card.width, P.storm), cast = CAST[L.tier], mid = card.l + L.mid;
  const player = cast.extras.includes("player") ? figure(X, "player", 1) : null;
  const white = cast.white.map((id) => figure(X, id, 1)), brown = cast.brown.map((id) => figure(X, id, -1));
  const bow = cast.extras.includes("bowman") ? figure(X, "bowman", -1) : null, boy = figure(X, "boy", -1);
  const horse = cast.extras.includes("horse") ? figure(X, "horse", -1) : null;
  const back = (L.k - 1) * L.s, wx = (i) => mid - L.g / 2 - i * L.s, bx = (i) => mid + L.g / 2 + i * L.s;
  const after = mid + L.g / 2 + back;
  const atBow = after + (L.tier === "full" ? 40 : 36), atBoy = bow ? atBow + (L.tier === "full" ? 50 : 44) : after + 40, atHorse = atBoy + 44;
  const left = [...white.map((m, i) => [m, wx(i), y]), ...(player ? [[player, wx(L.k - 1) - 46, y]] : [])];
  const right = [...brown.map((m, i) => [m, bx(i), y]), ...(bow ? [[bow, atBow, y]] : []), [boy, atBoy, y], ...(horse ? [[horse, atHorse, y]] : [])];
  front([...brown, ...white]);
  await $(Promise.all([enter(X, left, card.l + 14, 1), enter(X, right, card.r - 14, -1)]));
  let on = true;
  if (player) player.still = true;
  boy.still = true;
  music(X, () => on, player, boy);
  await $(C.wait(1200));
  // beats 1 and 2: forward till the horns almost meet, and back; again
  const near = (L.g - (P.storm ? 48 : 50)) / 2;
  const dance = async () => {
    await $(Promise.all([stepAll(X, white, near, 1100), stepAll(X, brown, -near, 1100)]));
    await $(C.wait(450));
    await $(Promise.all([stepAll(X, white, -near, 1100), stepAll(X, brown, near, 1100)]));
    await $(C.wait(350));
  };
  await dance();
  await dance();
  // beat 3: forward and through, the white in front
  const D = L.g + back;
  await $(Promise.all([stepAll(X, white, D, (D / P.speed) * 1000), stepAll(X, brown, -D, (D / P.speed) * 1000)]));
  white.forEach((m) => face(X, m, -1));
  brown.forEach((m) => face(X, m, 1));
  await $(C.wait(900));
  if (L.tier !== "small") {
    // beat 4: clack, snap, and the triangle exactly between
    boy.still = false;
    on = false;
    face(X, bow, 1);
    for (let i = 0; i < 3; i++) {
      pose(X, bow, 5);
      await $(C.wait(650));
      pose(X, bow, 6);
      rise(run, run.stage, X.S.mark, bow.a.x + 24, y - 6, { up: 14, ms: 800, hold: 0.75, cls: "hd-clack" });
      pose(X, bow, 4);
      if (horse) {
        pose(X, boy, 6, -1);
        await $(C.wait(450));
        pose(X, horse, 5);
        rise(run, run.stage, X.S.mark, horse.a.x - 34, y - 36, { up: 14, ms: 800, hold: 0.75, cls: "hd-snap" });
        pose(X, boy, 4, 1);
        await $(C.wait(450));
        pose(X, horse, 4);
      } else pose(X, boy, 4, -1);
      await $(C.wait(150));
      pose(X, boy, 5, -1);
      notes(X, boy, 18, 40);
      await $(C.wait(550));
      pose(X, boy, 4, -1);
    }
    // beat 5: the Bowman smiles
    pose(X, bow, 7);
    bob(run, bow.a, [0, -4, 0, -4, 0], 900);
    await $(C.wait(2600));
    pose(X, bow, 4);
    on = true;
    boy.still = true;
    music(X, () => on, player, boy);
    front([...brown, ...white]);
  }
  on = false;
  await $(Promise.all([
    walkOff(X, [...brown, ...(player ? [player] : [])], card.l + 14, -1),
    walkOff(X, [...white, ...(bow ? [bow] : []), boy, ...(horse ? [horse] : [])], card.r - 14, 1),
  ]));
}
// The winding line: the file comes along the card, the first turns back and passes between the others.
async function winding(X) {
  const { C, card, y, P, run } = X, tier = tierOf(card.width), cast = CAST[tier];
  const ids = tier === "full" ? ["w1", "b1", "w2", "b2", "w3", "b3", "fool", "marian", "bowman", "horse"]
    : tier === "mid" ? ["w1", "b1", "w2", "b2", "bowman"] : ["w1", "b2"];
  const player = cast.extras.includes("player") ? figure(X, "player", 1) : null, boy = figure(X, "boy", 1);
  const lx = card.l + (player ? 118 : tier === "mid" ? 80 : 70), R = card.r - 24;
  // wide gaps, so that the way back meets the file one pair at a time
  const at = [0];
  ids.slice(1).forEach((id, i) => at.push(at[i] + (DANCERS[id] && DANCERS[ids[i]] ? 96 : 80)));
  if (player) C.place(player.a, card.l + 28, y, 1);
  C.place(boy.a, card.l + (player ? 62 : 24), y, 1);
  const still = [player, boy].filter(Boolean);
  still.forEach((m) => { m.still = true; showUp(X, m, 0, 600); });
  const walkers = ids.map((id) => figure(X, id, -1));
  const speed = Math.max(P.speed * 0.85, (2 * (R - lx) + at[at.length - 1]) / 26);
  let on = true;
  music(X, () => on, player, boy);
  const line = async (m, i) => {
    const a = m.a;
    a.speed = speed;
    C.place(a, R, y, -1);
    a.el.style.opacity = "0";
    a.el.style.zIndex = "2";
    if (!(await C.wait((at[i] * 1000) / speed))) throw STOP;
    showUp(X, m, 0);
    const rock = m.horns && !P.storm ? run.fx(a.el.sq, [{ transform: "rotate(-4deg)" }, { transform: "rotate(4deg)" }, { transform: "rotate(-4deg)" }], { duration: P.cycle * 2, iterations: Infinity }) : null;
    await $(go(X, m, lx, { keep: true }));
    // the turn: back in front of the others on the same ground, the horns carried higher to clear theirs
    a.el.style.zIndex = "3";
    await $(go(X, m, R, { d: 1, keep: true, frames: m.horns ? { from: F.high, n: 4, ms: P.cycle } : null }));
    fade(X, a.el, 1, 0, 450);
    if (rock) rock.cancel();
    await $(go(X, m, R + 16, { keep: true, frames: m.horns ? { from: F.high, n: 4, ms: P.cycle } : null }));
  };
  await $(Promise.all(walkers.map((m, i) => safe(() => line(m, i)))).then((r) => r.every((v) => v !== false)));
  on = false;
  await $(Promise.all(still.map((m) => fade(X, m.a.el, 1, 0, 600))));
}
// The morning: the door opens and the horns are carried out, sideways through it.
async function fetching(X) {
  const { C, card, y, P, run } = X, tier = tierOf(card.width), cast = CAST[tier];
  const door = card.l + doorAt(card.width), d = porchFor(run, X.st, card, { f: 0, hat: false, lamp: P.fog });
  const ids = tier === "full" ? ["w1", "b2", "w2", "b1", "w3", "b3"] : tier === "mid" ? ["w1", "b2", "w2", "b1"] : ["w1", "b2"];
  const s = tier === "full" ? 36 : card.width < 280 ? 30 : 36, start = door + 52, xs = ids.map((_, i) => start + (ids.length - 1 - i) * s);
  const end = xs[0];
  const waiting = [];
  if (cast.extras.includes("bowman")) waiting.push(["bowman", end + 42]);
  waiting.push(["boy", end + (cast.extras.includes("bowman") ? 84 : 36)]);
  if (tier === "full") waiting.push(["horse", end + 126], ["player", end + 166]);
  const others = waiting.map(([id, x]) => [figure(X, id, -1), x, y]);
  await $(enter(X, others, card.r - 14, -1));
  await $(C.wait(500));
  setDoor(d, { f: 1 });
  await $(C.wait(350));
  setDoor(d, { f: 2 });
  await $(C.wait(500));
  const file = [];
  const out = async (m, i, passed) => {
    const a = m.a;
    C.place(a, door, y, 1);
    a.el.style.opacity = "0";
    pose(X, m, F.side, 1);
    await $(showUp(X, m, 0, 350));
    if (DANCERS[m.id].lanky) {
      // his horns touch the arch: down on his knees, and he shuffles through
      puff(run, a.x, y - 58, { n: 5, colour: "#b0b0a8", spread: 26 });
      bob(run, a, [0, 3, 0, 3, 0], 700);
      await $(C.wait(900));
      pose(X, m, F.kneel);
      await $(C.wait(1100));
      await $(go(X, m, door + 36, { frames: { from: F.kneel, n: 2, ms: 500 }, speed: 15, end: F.kneel }));
      await $(C.wait(300));
    } else await $(go(X, m, door + 28, { frames: F.side, speed: 30, end: F.side }));
    pose(X, m, F.stand);
    const walk = go(X, m, xs[i]);
    if (!(await C.wait(DANCERS[m.id].lanky ? 1300 : 800))) { passed(false); return walk; }
    passed(true);
    return walk;
  };
  const walking = [];
  for (let i = 0; i < ids.length; i++) {
    const m = figure(X, ids[i], 1);
    file.push(m);
    front([m]);
    let passed;
    const clear = new Promise((res) => { passed = res; });
    let p = safe(() => out(m, i, passed));
    p.then(() => passed(false), () => passed(false));
    if (i === 0) p = p.then(async (ok) => { // the old man shrugs till the weight sits right
      for (let k = 0; ok && k < 3; k++) { pose(X, m, F.shrug); ok = await C.wait(360); pose(X, m, F.stand); ok = ok && (await C.wait(320)); }
      return ok;
    });
    walking.push(p);
    await $(clear);
  }
  await $(Promise.all(walking).then((r) => r.every(Boolean)));
  setDoor(d, { f: 1 });
  await $(C.wait(300));
  setDoor(d, { f: 0 });
  await $(C.wait(900));
  await $(walkOff(X, [...file, ...others.map((o) => o[0])], card.r - 14, 1));
}
// Noon at a farm: the horns lean on the wall, the dancers sit below them; a cow looks over the gate.
async function field(X) {
  const { C, card, y, P, run, S } = X, lay = farmLayout(card.width);
  const farm = farmFor(run, X.st, card, P);
  X.st.farm = farm;
  X.empty = true;
  const sitters = lay.ids.map((id, i) => { const m = figure(X, id, 1); C.place(m.a, card.l + lay.xs[i] - 4, y, 1); pose(X, m, F.sit); return m; });
  const gate = card.l + lay.gate, rest = [];
  if (lay.tier === "full") {
    const p = figure(X, "player", 1); C.place(p.a, card.l + lay.x0 - 58, y, 1);
    const b = figure(X, "boy", 1); C.place(b.a, card.l + lay.x0 - 24, y, 1); pose(X, b, 7);
    const h = figure(X, "horse", -1); C.place(h.a, gate + 108, y, -1);
    rest.push(p, b, h);
  }
  if (lay.tier !== "small") { const bw = figure(X, "bowman", -1); C.place(bw.a, gate + 66, y, -1); rest.push(bw); }
  if (lay.tier !== "full") { const b = figure(X, "boy", -1); C.place(b.a, gate + (lay.tier === "mid" ? 96 : 60), y, -1); rest.push(b); }
  const all = [...sitters, ...rest];
  all.forEach((m) => { m.a.el.style.opacity = "0"; });
  await $(Promise.all(all.map((m) => fade(X, m.a.el, 0, 1, 600))));
  const rubbing = async (ms) => {
    for (let t = 0, k = 0; t < ms; t += 420, k++) {
      sitters.forEach((m, i) => pose(X, m, (Math.floor(k / 4) + i) % 2 ? F.sitRub + (k % 2) : F.sit));
      await $(C.wait(420));
    }
    sitters.forEach((m) => pose(X, m, F.sit));
  };
  await rubbing(3400);
  setDoor(farm, { cow: 1 });
  await rubbing(2600);
  if (P.hot) {
    // a jug of water from hand to hand, then poured over the next one's wrists
    const jug = C.actor(S.jug, "jug"), n = sitters.length, last = n - 2;
    const hand = (i, dx) => [sitters[i].a.x + dx, y - 6];
    pose(X, sitters[0], F.reach);
    C.place(jug, ...hand(0, 32), 1);
    C.pose(jug, 0, 1);
    jug.el.style.opacity = "0";
    await $(fade(X, jug.el, 0, 1, 300));
    for (let i = 0; i < last; i++) {
      pose(X, sitters[i + 1], F.back);
      await $(C.move(jug.el, [C.at(jug, ...hand(i, 32)), C.at(jug, ...hand(i + 1, -24))], 650));
      await $(C.wait(350));
      pose(X, sitters[i], F.sit);
      pose(X, sitters[i + 1], F.reach);
      await $(C.move(jug.el, [C.at(jug, ...hand(i + 1, -24)), C.at(jug, ...hand(i + 1, 32))], 500));
      C.place(jug, ...hand(i + 1, 32), 1);
    }
    const to = sitters[n - 1];
    pose(X, to, F.wrists, -1);
    // the lip comes over the wrists; the jug is held by its handle, tipped
    const over = [to.a.x - 33, y - 12];
    await $(C.move(jug.el, [C.at(jug, jug.x, jug.y), C.at(jug, ...over)], 500));
    C.place(jug, ...over, 1);
    C.pose(jug, 1, 1);
    pose(X, sitters[last], F.pour);
    await $(C.wait(300));
    const water = C.actor(S.water, "water");
    C.place(water, to.a.x - 20, y, 1);
    C.cycle(water, 0, 2, 300, 1);
    await $(C.wait(2600));
    water.el.remove();
    C.pose(jug, 0, 1);
    await $(C.wait(700));
    await $(fade(X, jug.el, 1, 0, 400));
    pose(X, sitters[last], F.sit);
    pose(X, to, F.sit, 1);
  } else await rubbing(5000);
  // the cow looks and looks; the old man lifts his hat to her
  await rubbing(3000);
  const old = sitters[sitters.length - 1];
  pose(X, old, F.hatUp);
  await $(C.wait(2600));
  pose(X, old, F.sit);
  await $(C.wait(1400));
  DECOR.retire(farm);
  await $(Promise.all(all.map((m) => fade(X, m.a.el, 1, 0, 700))));
}
// Evening: one last time two rows, then the horns go back through the lit door.
async function back(X) {
  const { C, card, y, P, run } = X, tier = tierOf(card.width), cast = CAST[tier];
  const door = card.l + doorAt(card.width), d = porchFor(run, X.st, card, { f: 0, hat: false, lamp: true });
  const s = card.width < 300 ? 30 : 36, g = card.width < 300 ? 56 : 64, k = cast.white.length, mid = door + 46 + (k - 1) * s + g / 2;
  const white = cast.white.map((id) => figure(X, id, -1)), brown = cast.brown.map((id) => figure(X, id, -1));
  const after = mid + g / 2 + (k - 1) * s;
  const boy = figure(X, "boy", -1), more = [];
  if (cast.extras.includes("bowman")) more.push([figure(X, "bowman", -1), after + 76]);
  if (tier === "full") more.push([figure(X, "horse", -1), after + 118], [figure(X, "player", -1), after + 158]);
  const boyAt = door - 27;
  white.forEach((m, i) => { m.a.speed = P.speed * 1.4; m.x = mid - g / 2 - i * s; });
  brown.forEach((m, i) => { m.a.speed = P.speed * 1.4; m.x = mid + g / 2 + i * s; });
  [boy, ...more.map((o) => o[0])].forEach((m) => { m.a.speed = P.speed * 1.4; });
  C.place(boy.a, boyAt, y, 1);
  pose(X, boy, 4, 1); // the triangle towards the dancers, well inside the card
  showUp(X, boy, 0, 600);
  await $(enter(X, [...white, ...brown].map((m) => [m, m.x, y]).concat(more.map(([m, x]) => [m, x, y])), card.r - 14, -1));
  white.forEach((m) => face(X, m, 1));
  await $(C.wait(500));
  const near = (g - 50) / 2;
  for (let i = 0; i < 2; i++) {
    await $(Promise.all([stepAll(X, white, near, 800), stepAll(X, brown, -near, 800)]));
    await $(Promise.all([stepAll(X, white, -near, 800), stepAll(X, brown, near, 800)]));
  }
  setDoor(d, { f: 1 });
  await $(C.wait(300));
  setDoor(d, { f: 2 });
  await $(C.wait(400));
  [...white, ...brown].forEach((m) => { m.a.speed = P.speed * 1.5; });
  // in, one after another, the nearest first, turned sideways at the door
  const order = [...white].reverse().concat(brown);
  const inside = async (m) => {
    await $(go(X, m, door + 28));
    await $(go(X, m, door, { frames: F.side, speed: 30, end: F.side }));
    dry(m);
    return fade(X, m.a.el, 1, 0, 350);
  };
  const going = [];
  for (const m of order) {
    front([m]);
    going.push(safe(() => inside(m)));
    diaryMark(X.D, "back");
    await $(C.wait(1000));
  }
  await $(Promise.all(going).then((r) => r.every(Boolean)));
  await $(C.wait(700));
  // and out again with empty hands, the old man last
  const old = white[0], coming = [...order.filter((m) => m !== old).reverse(), old];
  const out = coming.filter((m) => m !== old);
  X.empty = true;
  const walk = [];
  for (let i = 0; i < coming.length; i++) {
    const m = coming[i], a = m.a, isOld = m === old;
    m.horns = false;
    delete a.el.dataset.horns;
    a.el.sq.style.maskImage = "";
    C.swap(a, sheet(X, m.id, 1));
    C.place(a, door, y, 1);
    pose(X, m, DANCERS[m.id].lanky ? F.stoop : F.empty, 1);
    front([m]);
    await $(fade(X, a.el, 0, 1, 350));
    if (isOld) break;
    const slot = door + 50 + (out.length - 1 - i) * 31;
    walk.push(safe(async () => {
      await $(go(X, m, slot, { speed: 50, end: DANCERS[m.id].lanky ? F.stoop : F.empty }));
      if (DANCERS[m.id].lanky) { await $(C.wait(500)); pose(X, m, F.empty, -1); bob(run, a, [0, -5, 0], 700); }
      return true;
    }));
    await $(C.wait(DANCERS[m.id].lanky ? 1100 : 650));
  }
  await $(Promise.all(walk).then((r) => r.every(Boolean)));
  // the old man shuts the door, slowly
  await $(go(X, old, door + HANDLE_AT, { speed: 24 }));
  face(X, old, -1, F.handle);
  await $(C.wait(700));
  setDoor(d, { f: 1 });
  await $(C.wait(900));
  setDoor(d, { f: 0 });
  await $(C.wait(700));
  face(X, old, 1);
  const rest = [...out, old, ...more.map((o) => o[0])];
  rest.forEach((m) => { m.a.speed = P.speed * 1.3; });
  const gone = walkOff(X, rest, card.r - 14, 1);
  // the boy lays his hat on the step to rub his head, and goes off without it
  await $(C.wait(600));
  await $(go(X, boy, door, { speed: 40 }));
  face(X, boy, -1, 4);
  await $(C.wait(300));
  pose(X, boy, 10);
  await $(C.wait(500));
  pose(X, boy, 11);
  await $(C.wait(600));
  pose(X, boy, 12);
  await $(C.wait(700));
  setDoor(d, { hat: true });
  X.st.hat = true;
  pose(X, boy, 13);
  await $(C.wait(600));
  for (let i = 0; i < 4; i++) { pose(X, boy, i % 2 ? 19 : 14); await $(C.wait(380)); }
  boy.bare = true;
  await $(gone);
  await $(walkOff(X, [boy], card.r - 14, 1));
}
// Night, the shut door: the boy comes back for his hat; later the old man tries the handle.
async function shut(X) {
  const { C, card, y, P, run } = X, door = card.l + doorAt(card.width);
  const first = !X.D.st.hatTaken;
  const d = porchFor(run, X.st, card, { f: 0, hat: first, lamp: P.fog });
  X.empty = true;
  await $(C.wait(1200));
  if (first) {
    const boy = figure(X, "boy", -1);
    boy.bare = true;
    boy.a.speed = 95;
    C.swap(boy.a, sheet(X, "boy", -1));
    await $(enter(X, [[boy, door + 28, y]], card.r - 14, -1));
    pose(X, boy, 13, 1);
    await $(C.wait(500));
    diaryMark(X.D, "hatTaken");
    setDoor(d, { hat: false });
    pose(X, boy, 12);
    await $(C.wait(500));
    pose(X, boy, 11);
    await $(C.wait(550));
    pose(X, boy, 10);
    await $(C.wait(550));
    boy.bare = false;
    pose(X, boy, 4);
    await $(C.wait(700));
    pose(X, boy, 5);
    notes(X, boy, 18, 40);
    await $(C.wait(1200));
    pose(X, boy, 4);
    await $(C.wait(400));
    await $(walkOff(X, [boy], card.r - 14, 1));
  } else {
    const old = figure(X, "w1", -1);
    old.a.speed = 70;
    await $(enter(X, [[old, door + HANDLE_AT, y]], card.r - 14, -1));
    await $(C.wait(500));
    for (let i = 0; i < 3; i++) {
      face(X, old, -1, F.handle);
      await $(C.wait(500));
      bob(run, old.a, [0, 4, 0], 300, "X");
      await $(C.wait(450));
    }
    pose(X, old, F.empty);
    await $(C.wait(400));
    for (let i = 0; i < 2; i++) { pose(X, old, F.nod); await $(C.wait(450)); pose(X, old, F.empty); await $(C.wait(350)); }
    old.rub = true;
    old.a.speed = 60;
    face(X, old, 1);
    await $(walkOff(X, [old], card.r - 14, 1));
  }
  await $(C.wait(1500));
}
// The small hours and dawn: the boy far too early on the step; at dawn the lanky lad asleep against the post.
async function waiting(X) {
  const { C, card, y, P, run } = X, door = card.l + doorAt(card.width);
  porchFor(run, X.st, card, { f: 0, hat: false, lamp: P.fog });
  X.empty = true;
  const lad = P.phase === "dawn" ? figure(X, "b2", 1) : null, boy = figure(X, "boy", 1);
  if (lad) { C.place(lad.a, door - 24, y, 1); pose(X, lad, F.asleep); }
  C.place(boy.a, door + 30, y, 1);
  pose(X, boy, 7);
  const all = [lad, boy].filter(Boolean);
  all.forEach((m) => { m.a.el.style.opacity = "0"; });
  await $(Promise.all(all.map((m) => fade(X, m.a.el, 0, 1, 900))));
  await $(C.wait(2000));
  pose(X, boy, 8);
  notes(X, boy, 18, 50);
  await $(C.wait(800));
  pose(X, boy, 7);
  if (lad) { await $(C.wait(300)); pose(X, lad, F.wake); }
  await $(C.wait(900));
  if (lad) pose(X, lad, F.sit);
  for (let i = 0; i < 2; i++) {
    pose(X, boy, 9);
    await $(C.wait(1100));
    pose(X, boy, 7);
    await $(C.wait(800));
  }
  await $(C.wait(1800));
  await $(Promise.all(all.map((m) => fade(X, m.a.el, 1, 0, 800))));
}
// No card for it: by day one white, one brown and the boy walk in file along the bottom; else the boy alone.
async function bottom(X) {
  const { C, P } = X, w = innerWidth, y = X.y;
  if (P.stroll) {
    const list = ["w1", "b2", "boy"].map((id) => figure(X, id, 1));
    const speed = Math.max(P.speed, (w + 100) / 22);
    list.forEach((m) => { m.a.speed = speed; });
    await $(enter(X, list.map((m, i) => [m, 100 - i * 40, y]), 4, 1));
    await $(walkOff(X, list, w - 4, 1));
  } else {
    const boy = figure(X, "boy", 1);
    C.place(boy.a, Math.round(w * 0.3), y, 1);
    boy.a.el.style.opacity = "0";
    await $(fade(X, boy.a.el, 0, 1, 600));
    for (let i = 0; i < 3; i++) {
      await $(C.wait(1800));
      pose(X, boy, 5);
      notes(X, boy, 18, 40);
      await $(C.wait(700));
      pose(X, boy, 6);
      await $(C.wait(900));
      pose(X, boy, 4);
    }
    await $(fade(X, boy.a.el, 1, 0, 600));
  }
}
const PLAYS = { door: waiting, fetch: fetching, line: winding, rows, field, back, shut };

async function play(run, ctx) {
  const S = sprites(), st = run.hd || (run.hd = {});
  if (!(await run.settle(900))) return;
  const D = diaryOf(run, "hornDate"), P = planOf(ctx, D.st);
  const card = cardFor(run, st);
  diaryMark(D, P.phase, (D.st[P.phase] || 0) + 1); // seen: it starts now
  const porchScene = card && ["door", "fetch", "back", "shut"].includes(P.scene);
  if (!porchScene && st.door && !st.door.dead) await DECOR.retire(st.door); // gone before anybody stands there
  if (run.dead) return;
  const y = card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2;
  await castPass(run, { legs: card ? [{ c: card, x0: card.l + 14, x1: card.r - 14, y }] : null, speed: P.speed, cycle: P.cycle }, async (C) => {
    const X = { run, ctx, S, P, D, st, C, card, y, look: LOOKS.of(ctx), n: 0 };
    try { await (card ? PLAYS[P.scene](X) : bottom(X)); }
    finally { if (st.farm && !st.farm.dead) DECOR.retire(st.farm); }
  });
  await run.sleep(900);
}

defineSeason({
  id: "horn-dance-gb",
  name: "Abbots Bromley Horn Dance",
  since: "0.3.4",
  version: 2,
  cultures: ["uk"],
  date: DATE.weekdayOnOrAfter(9, 6, 1),
  region: "Staffordshire",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "dusk" },
    actor: { name: "a horn dancer", select: '[data-sf-actor="dancer"]' },
  },
  internals: { ART, HD_PAL, DANCERS, CAST, F, FIGS, WEAR, PORCH, sceneOf, planOf, tierOf, rowsOn, farmLayout, hornsOf, doorAt },
});

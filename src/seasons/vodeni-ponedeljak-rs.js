// vodeni-ponedeljak-rs: Vodeni ponedeljak (Bunjevac and Croat communities, Easter Monday: young men come by carriage with harness bells and musicians, one dips a small glass jug at the yard well and sprinkles a few drops on a laughing girl, who pins a flower on him and gives him an egg and cakes; older men bring buckets for the women of the house; a round dance; the carriage goes home)
//
// One main day, Easter Monday by the western calendar. A yard stands on one
// card: the well with a bucket and the glass jug on its rim, and a table
// with a white cloth (or, for the buckets, the house door). Before it is
// light the hostess sets the jug by the well; at dawn the cloth and the
// gifts are laid. In the morning the carriage pulls up with its bells, a
// young man steps down, dips the jug, sprinkles the girl and is given a
// flower, an egg and cakes, all in one scene; in the afternoon the round
// goes on, with a short round dance, and an older man brings a bucket to
// the hostess, who gives him gifts back; from dusk the carriage drives home,
// flowers on every lapel. Rain: an umbrella over the two, and the same few
// drops; frost: the jug breaks a skin of ice; heat: the girl asks for more;
// cold or wind: collars up, hats held, and a dance to warm up; a storm: no
// music and no dance, and everyone hurries. The dress is plain: nothing here
// claims to be the girls' costume.

// ---- colours
const VP_PAL = {
  ...PAL, m: "#2f3a5c", M: "#6b4f38", G: "#b9bcc2", t: "#2f8f86", T: "#5fbab0", p: "#7a3f6d", h: "#9a5f35", H: "#5e3a24",
  q: "#7cc8ff", Q: "#3f8fd8", c: "#dce2ea", i: "#9aa3ad", x: "#59616e", z: "#c3bbab", Z: "#8f877a", f: "#ec3b52", F: "#ff9ab8",
  E: "#d8342c", C: "#d9a14e", R: "#b5533c", W: "#a87b50", I: "#e6f5fd", P: "#e8b23c",
};

// ---- a man, facing right, 20 × 22 (rows 0-2 free for a raised jug): a young
// man in a dark suit and hat, the musician, and (older) a grey moustache.
// p: legs [a, b] | "tuck", dy (bent), arm (a path from the front shoulder),
// back (the other arm), hold. x: what is laid over a pose: flower, egg, cake,
// collar (turned up).
const MARM = {
  down: [[1, 1], [1, 2], [1, 3], [1, 4]], hat: [[1, 0], [2, -1], [1, -3], [0, -4]], dip: [[2, 0], [3, 0], [4, 0]],
  raise: [[1, -2], [2, -4], [3, -6]], tip: [[1, -3], [2, -5], [2, -7]], reach: [[2, 1], [3, 1], [4, 1]],
  hold: [[2, 2], [3, 2], [4, 1]], wave: [[2, -1], [3, -2], [3, -4]], carry: [[2, 1], [2, 2], [2, 3]], swing: [[-1, 1], [-3, 1], [-4, 0]],
  fling: [[2, 0], [3, -1], [4, -2]], back: [[-1, 1], [-1, 2], [-1, 3], [-1, 4]],
};
// a small glass jug at (x, y): rim, glass, the water in it, a handle
function jugAt(P, H, x, y, low = false) {
  H(x, x + 2, y, "n"); P(x, y + 1, "I"); P(x + 1, y + 1, "g"); P(x + 2, y + 1, "I"); P(x + 3, y + 1, "v");
  if (low) return;
  H(x, x + 2, y + 2, "q"); P(x + 3, y + 2, "v"); H(x, x + 2, y + 3, "q"); H(x, x + 2, y + 4, "Q");
}
// tipped: the belly up behind, the neck and white mouth down and forward, a
// handle on top, the first drops leaving
function jugTipped(P, H, x, y) {
  H(x + 1, x + 2, y - 3, "I"); P(x, y - 2, "I");
  H(x + 1, x + 3, y - 2, "g"); H(x, x + 4, y - 1, "q"); P(x, y - 1, "g"); H(x + 1, x + 4, y, "q"); H(x + 2, x + 4, y + 1, "Q");
  P(x + 5, y, "n"); P(x + 5, y + 1, "n"); P(x + 4, y + 2, "n");
  P(x + 5, y + 3, "q"); P(x + 5, y + 5, "q");
}
function bucketHeld(P, H, x, y) {
  P(x + 2, y - 1, "x"); P(x + 1, y, "x"); P(x + 3, y, "x");
  H(x, x + 4, y + 1, "i"); H(x + 1, x + 3, y + 1, "q");
  for (let k = 2; k < 5; k++) H(x, x + 4, y + k, k === 3 ? "x" : "W");
  H(x + 1, x + 3, y + 5, "W");
}
function bucketTipped(P, H, x, y) {
  for (let k = 0; k < 5; k++) { H(x, x + 3, y + k - 2, k === 2 ? "x" : "W"); P(x + 4, y + k - 2, "q"); }
  P(x + 5, y - 1, "q"); P(x + 5, y + 1, "q"); P(x + 5, y + 3, "Q"); P(x + 6, y + 4, "q");
}
function man(p = {}, x = {}, who = "lad") {
  const g = grid(20, 22), [P, H, V] = pen(g), dy = p.dy || 0;
  const suit = who === "older" ? "M" : who === "band" ? "x" : "m", band = who === "older" ? "a" : "d";
  // the hat: crown, band, brim
  H(7, 10, 2 + dy, "k"); H(6, 10, 3 + dy, "k"); H(6, 10, 4 + dy, band); H(4, 12, 5 + dy, "k");
  // the face (profile): hair behind, eye, a moustache on the older man
  for (let y = 6; y <= 8; y++) { H(7, 10, y + dy, "s"); P(6, y + dy, who === "older" ? "G" : "a"); }
  P(9, 6 + dy, "k"); P(11, 7 + dy, "s");
  if (who === "older") { H(9, 11, 8 + dy, "G"); P(8, 8 + dy, "G"); }
  H(8, 9, 9 + dy, "s");
  // the jacket, the shirt front
  for (let y = 10 + dy; y <= 16; y++) H(5, 11, y, suit);
  V(10, 10 + dy, 13 + dy, "n"); P(9, 10 + dy, "n"); P(9, 11 + dy, "n");
  // the legs and shoes
  const lg = p.legs || [0, 0], trousers = who === "older" ? "M" : "x";
  H(5, 11, 17, suit);
  if (lg === "tuck") { H(5, 11, 18, trousers); H(5, 6, 19, trousers); H(9, 10, 19, trousers); H(4, 6, 20, "k"); H(9, 11, 20, "k"); }
  else {
    const [a, b] = lg;
    for (let y = 18; y <= 20; y++) { const t = (y - 18) / 2, A = Math.round(a * t), B = Math.round(b * t); H(5 + A, 6 + A, y, trousers); H(9 + B, 10 + B, y, trousers); }
    H(4 + a, 6 + a, 21, "k"); H(9 + b, 11 + b, 21, "k");
  }
  if (x.collar) for (const [cx, cy] of [[6, 8], [6, 9], [7, 9], [7, 10], [11, 8], [11, 9], [10, 9]]) P(cx, cy + dy, "c");
  // the arms: sleeve, then the hand
  const sleeve = suit;
  const arm = (sh, path) => { path.forEach(([ax, ay], i) => P(sh[0] + ax, sh[1] + ay + dy, i === path.length - 1 ? "s" : sleeve)); const e = path[path.length - 1]; return [sh[0] + e[0], sh[1] + e[1] + dy]; };
  const [bx, by] = arm([6, 11], MARM[p.back || "back"]);
  const [hx, hy] = arm([10, 11], MARM[p.arm || "down"]);
  if (p.hold === "jug") jugAt(P, H, hx, hy - 1);
  if (p.hold === "dip") jugAt(P, H, hx, hy, true);
  if (p.hold === "raise") jugAt(P, H, hx, hy - 4);
  if (p.hold === "tip") jugTipped(P, H, hx + 1, hy);
  if (p.hold === "bucket") bucketHeld(P, H, hx - 1, hy + 1);
  if (p.hold === "swing") bucketHeld(P, H, bx - 3, by + 1);
  if (p.hold === "fling") bucketTipped(P, H, hx + 1, hy);
  if (p.hold === "box") {
    // the accordion: two red boxes and the bellows, wider on the pull
    const w = p.wide ? 2 : 0;
    for (let y = 11; y <= 15; y++) { H(8, 9, y, "r"); for (let k = 0; k <= w + 1; k++) P(10 + k, y, k % 2 ? "c" : "x"); H(12 + w, 13 + w, y, "r"); }
    P(8, 12, "n"); P(8, 14, "n"); P(13 + w, 13, "s"); P(8, 13, "s");
  }
  if (x.egg) { H(hx + 1, hx + 2, hy - 4, "E"); H(hx, hx + 3, hy - 3, "E"); H(hx, hx + 3, hy - 2, "n"); H(hx, hx + 3, hy - 1, "E"); H(hx + 1, hx + 2, hy, "E"); }
  if (x.cake) { H(bx - 2, bx, by + 1, "C"); H(bx - 3, bx + 1, by + 2, "C"); P(bx - 1, by + 1, "P"); }
  if (x.flower) { H(9, 10, 11 + dy, "f"); H(8, 11, 12 + dy, "f"); P(9, 12 + dy, "y"); H(9, 10, 13 + dy, "f"); P(9, 14 + dy, "e"); P(8, 14 + dy, "e"); P(9, 15 + dy, "e"); }
  return out(g);
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
// 0-3 walk, 4 jump, 5 slip, 6 stand, 7 the hat held, 8 the jug carried, 9
// dipping it, 10 raised, 11 tipped, 12 the hand out, 13 the gifts held, 14
// a wave, 15-16 the accordion, 17 a bucket carried, 18 swung back, 19 flung,
// 20 dancing
const MPOSE = [
  ...W4.map((legs) => ({ legs })),
  { legs: "tuck", arm: "wave", back: "swing" }, { legs: [-2, 2], arm: "reach" }, {}, { arm: "hat" },
  { arm: "carry", hold: "jug" }, { legs: [-1, 1], dy: 2, arm: "dip", hold: "dip" }, { legs: [-1, 1], arm: "raise", hold: "raise" }, { legs: [-1, 1], arm: "tip", hold: "tip" },
  { arm: "reach" }, { arm: "hold" }, { arm: "wave" },
  { arm: "carry", hold: "box" }, { legs: [-1, 1], arm: "carry", hold: "box", wide: 1 },
  { arm: "carry", hold: "bucket" }, { legs: [-1, 1], arm: "swing", hold: "swing" }, { legs: [-2, 2], arm: "fling", hold: "fling" },
  { legs: [-2, 2], arm: "wave", back: "swing" },
];
const M = { jump: 4, slip: 5, stand: 6, hat: 7, carry: 8, dip: 9, raise: 10, tip: 11, reach: 12, gifts: 13, wave: 14, play: 15, bucket: 17, swing: 18, fling: 19, dance: 20 };
const mans = (who, x = {}) => MPOSE.map((p) => man(p, x, who));
// only what x adds, on the outlined grid (one pixel more each side)
const added = (with_, without) => with_.map((f, i) => [".".repeat(f[0].length + 2), ...f.map((r, y) => `.${[...r].map((ch, k) => (ch !== without[i][y][k] ? ch : ".")).join("")}.`), ".".repeat(f[0].length + 2)]);
const BARE = mans("lad");
const layer = (x, who = "lad") => added(mans(who, x), who === "lad" ? BARE : mans(who));

// ---- a woman, facing right, 18 × 20: the girl (plain festive dress, a braid,
// bare head) and the hostess (grey hair under a head kerchief).
const WARM = {
  down: [[1, 1], [1, 2], [1, 3]], pin: [[2, 0], [3, 0], [4, -1]], give: [[2, 1], [3, 1], [4, 1]], laugh: [[2, 0], [2, -1], [1, -2]],
  wave: [[2, -1], [3, -2], [3, -4]], open: [[2, -1], [3, -2], [4, -2]], low: [[2, 1], [3, 2], [4, 2]], carry: [[2, 1], [3, 1], [3, 0]], backopen: [[-2, -1], [-3, -2], [-4, -2]],
};
function woman(p = {}, x = {}, who = "girl") {
  const g = grid(18, 20), [P, H, V] = pen(g), dy = p.dy || 0, host = who === "host";
  const dress = host ? "p" : "t", light = host ? "p" : "T";
  // hair, the face; the girl's braid down her back, the hostess's kerchief
  H(6, 9, 2 + dy, host ? "u" : "a"); H(5, 10, 3 + dy, host ? "u" : "a");
  for (let y = 4; y <= 6; y++) { H(7, 10, y + dy, "s"); H(5, 6, y + dy, host ? "u" : "a"); }
  if (p.shut) { H(8, 9, 4 + dy, "k"); P(10, 6 + dy, "d"); P(9, 6 + dy, "d"); }
  else P(9, 4 + dy, "k");
  if (host) { P(7, 4 + dy, "G"); H(6, 7, 7 + dy, "u"); P(4, 5 + dy, "u"); P(3, 6 + dy, "u"); P(4, 6 + dy, "u"); P(3, 7 + dy, "u"); P(11, 4 + dy, "s"); for (const [kx, ky] of [[7, 2], [5, 4], [9, 3], [3, 7]]) P(kx, ky + dy, "n"); }
  else { P(8, 2 + dy, "a"); P(4, 6 + dy, "a"); P(4, 7 + dy, "a"); P(3, 8 + dy, "a"); P(3, 9 + dy, "a"); P(3, 10 + dy, "f"); P(11, 5 + dy, "s"); }
  H(7, 8, 7 + dy, "s");
  // the dress: a white collar, the bodice, the skirt
  H(6, 10, 8 + dy, "n");
  for (let y = 9 + dy; y <= 11; y++) H(6, 10, y, dress);
  for (let y = 12; y <= 16; y++) H(6 - Math.floor((y - 10) / 2), 10 + Math.floor((y - 10) / 2), y, dress);
  if (!host) H(3, 13, 16, light);
  const lg = p.legs || [0, 0];
  if (lg === "tuck") { H(6, 7, 17, "s"); H(9, 10, 17, "s"); H(5, 7, 18, "k"); H(9, 11, 18, "k"); }
  else { const [a, b] = lg; H(6 + a, 7 + a, 17, "s"); H(9 + b, 10 + b, 17, "s"); H(6 + a, 7 + a, 18, "s"); H(9 + b, 10 + b, 18, "s"); H(5 + a, 7 + a, 19, "k"); H(9 + b, 11 + b, 19, "k"); }
  const arm = (sh, path) => { path.forEach(([ax, ay], i) => P(sh[0] + ax, sh[1] + ay + dy, i === path.length - 1 ? "s" : light)); const e = path[path.length - 1]; return [sh[0] + e[0], sh[1] + e[1] + dy]; };
  if (p.back) arm([7, 9], WARM[p.back]);
  const [hx, hy] = arm([9, 9], WARM[p.arm || "down"]);
  if (p.hold === "flower") { H(hx + 1, hx + 2, hy - 3, "f"); H(hx, hx + 3, hy - 2, "f"); P(hx + 1, hy - 2, "y"); H(hx + 1, hx + 2, hy - 1, "f"); P(hx + 1, hy, "e"); P(hx + 1, hy + 1, "e"); }
  if (p.hold === "egg") { H(hx + 1, hx + 2, hy - 4, "E"); H(hx, hx + 3, hy - 3, "E"); H(hx, hx + 3, hy - 2, "n"); H(hx, hx + 3, hy - 1, "E"); H(hx + 1, hx + 2, hy, "E"); }
  if (p.hold === "tray") { H(hx - 2, hx + 3, hy, "l"); H(hx - 1, hx, hy - 1, "C"); P(hx + 2, hy - 1, "E"); P(hx + 2, hy - 2, "E"); P(hx + 3, hy - 1, "y"); }
  if (p.hold === "cloth") { for (let k = 0; k < 4; k++) H(hx, hx + 3, hy + k, k % 2 ? "c" : "n"); }
  if (p.hold === "jug") jugAt(P, H, hx, hy - 2);
  if (x.wet) { P(6, 1, "q"); P(9, 2 + dy, "q"); P(11, 6 + dy, "q"); P(5, 9, "q"); }
  return out(g);
}
// 0-3 walk, 4 jump, 5 slip, 6 stand, 7 laughing, 8 pinning a flower, 9 giving
// an egg, 10 a wave, 11 face up, arms open, 12 the tray, 13 the cloth, 14 the
// jug, 15 dancing, 16 laughing with her head ducked under the drops
const WPOSE = [
  ...W4.map((legs) => ({ legs })),
  { legs: "tuck", arm: "wave" }, { legs: [-2, 2], arm: "open" }, {}, { arm: "laugh", back: "laugh", shut: 1 },
  { arm: "pin", hold: "flower" }, { arm: "give", hold: "egg" }, { arm: "wave" }, { arm: "open", back: "backopen", shut: 1 },
  { arm: "carry", hold: "tray" }, { arm: "low", hold: "cloth", dy: 1 }, { arm: "carry", hold: "jug" }, { legs: [-2, 2], arm: "open", back: "backopen" },
  { legs: [-1, 1], arm: "laugh", back: "laugh", shut: 1, dy: 2 },
];
const G = { jump: 4, slip: 5, stand: 6, laugh: 7, pin: 8, egg: 9, wave: 10, up: 11, tray: 12, cloth: 13, jug: 14, dance: 15, duck: 16 };
const womans = (who, x = {}) => WPOSE.map((p) => woman(p, x, who));

// ---- the open carriage and its horse, facing right, 52 × 28. riders: 0-2
// young men in hats; flower: on every lapel; collar: turned up, a hand on the
// hat. k: the step of the horse and the wheels (0-3).
function wheel(gr, cx, cy, r, turn) {
  const [P] = pen(gr);
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x, y); if (d <= r + 0.3 && d > r - 0.9) P(cx + x, cy + y, "a"); }
  for (let t = 1; t < r; t++) for (const [sx, sy] of turn ? [[1, 1], [-1, 1], [1, -1], [-1, -1]] : [[1, 0], [-1, 0], [0, 1], [0, -1]]) P(cx + sx * (turn ? Math.round(t * 0.75) : t), cy + sy * (turn ? Math.round(t * 0.75) : t), "l");
  P(cx, cy, "y");
}
function carriage({ riders = 2, flower = false, collar = false } = {}, k = 0) {
  const gr = grid(52, 28), [P, H, V] = pen(gr);
  // the young men, seated, above the side of the carriage
  [[12, "m"], [20, "x"]].slice(0, riders).forEach(([x, suit]) => {
    H(x, x + 3, 3, "k"); H(x, x + 3, 4, "k"); H(x, x + 3, 5, "d"); H(x - 2, x + 5, 6, "k");
    for (let y = 7; y <= 9; y++) { H(x, x + 3, y, "s"); P(x - 1, y, "a"); }
    P(x + 2, 7, "k");
    for (let y = 10; y <= 15; y++) H(x - 1, x + 4, y, suit);
    V(x + 3, 10, 13, "n");
    if (collar) { for (const [cx, cy] of [[-1, 8], [-1, 9], [0, 9], [3, 9], [4, 9], [4, 8]]) P(x + cx, cy, "c"); P(x + 4, 7, "s"); P(x + 5, 6, "s"); P(x + 4, 10, suit); P(x + 5, 10, suit); P(x + 5, 9, suit); P(x + 5, 8, suit); P(x + 5, 7, suit); }
    if (flower) { H(x + 1, x + 2, 11, "f"); H(x, x + 3, 12, "f"); P(x + 1, 12, "y"); P(x + 1, 13, "e"); P(x + 1, 14, "e"); }
  });
  // the open body: a high curled back, the low side, the footboard
  V(4, 9, 16, "a"); H(5, 6, 9, "a"); V(5, 10, 16, "R");
  for (let y = 14; y <= 19; y++) H(6, 29, y, y === 14 ? "P" : y === 19 ? "a" : "R");
  H(9, 25, 16, "P"); V(30, 16, 19, "a"); H(30, 32, 16, "a");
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
  // the legs: the near hind and fore leg, the far ones (darker) out in step
  const step = (x, to, y0, y1, w, ch) => { for (let y = y0; y <= y1; y++) { const at = x + Math.round(to * (y - y0) / (y1 - y0)); H(at, at + w - 1, y, ch); } };
  const [[near], [far]] = legs;
  if (far) { step(39, far * 2, 21, 26, 1, "H"); step(42, -far * 2, 21, 26, 1, "H"); }
  step(36, near * 2, 21, 26, 2, "h"); step(44, -near * 2, 21, 26, 2, "h");
  H(36 + near * 2, 37 + near * 2, 27, "k"); H(44 - near * 2, 45 - near * 2, 27, "k");
  // the harness: the collar and the back strap, with their bells
  line(gr, 41, 11, 45, 17, "k"); line(gr, 39, 12, 39, 20, "k"); H(32, 39, 16, "k"); H(47, 50, 9, "k");
  for (const [x, y] of [[42, 15], [44, 18], [39, 21], [46, 11]]) { P(x, y, "y"); P(x + 1, y, "y"); P(x, y + 1, "P"); P(x + 1, y + 1, "y"); }
  return out(gr);
}
const carriages = (o) => [0, 1, 2, 3].map((k) => carriage(o, k));
const CART_KEYS = [1, 2].flatMap((riders) => [false, true].flatMap((flower) => [false, true].map((collar) => ({ riders, flower, collar }))));
const cartName = ({ riders, flower, collar }) => `cart${riders}${flower ? "f" : ""}${collar ? "c" : ""}`;

// ---- the yard: the well, the table, the house door
// The well (22 × 22): two posts and a beam, a low stone curb, the bucket on
// its rim and the glass jug beside it. jug: it stands there; water: "full",
// "ice" (a skin of ice), "cracked"; snow on the beam and the rim.
function well(jug, water, snow) {
  const gr = grid(22, 22), [P, H, V] = pen(gr);
  H(2, 16, 1, "a"); H(2, 16, 2, "W"); V(3, 3, 15, "W"); V(15, 3, 15, "W"); V(9, 3, 7, "l"); H(8, 10, 8, "x");
  H(1, 20, 16, "z");
  for (let y = 17; y <= 21; y++) { H(2, 18, y, "Z"); for (let x = 2 + ((y % 2) * 2); x <= 17; x += 4) H(x, x + 2, y, "z"); }
  // the bucket on the rim, to the right
  H(14, 20, 11, "i"); H(15, 19, 11, water === "full" ? "q" : "I");
  if (water === "ice") H(15, 19, 11, "n");
  if (water === "cracked") { P(16, 11, "k"); P(18, 11, "k"); P(15, 10, "I"); P(20, 9, "I"); P(13, 9, "I"); }
  for (let y = 12; y <= 15; y++) H(14, 20, y, y === 13 ? "x" : "W");
  if (jug) jugAt(P, H, 5, 11);
  if (snow) { H(3, 8, 0, "n"); H(11, 14, 0, "n"); H(1, 4, 15, "n"); H(9, 12, 15, "n"); }
  return out(gr);
}
const WELLS = [false, true].flatMap((jug) => ["full", "ice", "cracked"].flatMap((w) => [false, true].map((snow) => well(jug, w, snow))));
const wellFrame = (jug, water, snow) => (jug ? 6 : 0) + ["full", "ice", "cracked"].indexOf(water) * 2 + (snow ? 1 : 0);
// The table (28 × 17): 0 bare boards, 1 the white cloth, 2 the gifts laid:
// flowers in a pot, decorated eggs, cakes. flap: the cloth lifted by the wind.
function table(stage, flap, snow) {
  const gr = grid(28, 17), [P, H, V] = pen(gr);
  H(2, 25, 8, "l"); H(2, 25, 9, "W"); V(5, 10, 16, "a"); V(22, 10, 16, "a");
  if (stage) { H(1, 26, 8, "n"); for (let y = 9; y <= 12; y++) H(1 + (flap && y > 10 ? y - 10 : 0), 26, y, "n"); H(1 + (flap ? 2 : 0), 26, 12, "c"); if (flap) { P(27, 9, "n"); P(27, 10, "c"); } }
  if (stage === 2) {
    // the flowers, in a plain pot
    H(3, 6, 6, "R"); H(3, 6, 7, "R"); V(4, 3, 5, "e"); V(6, 3, 5, "e"); P(3, 4, "e");
    H(3, 4, 1, "f"); H(3, 4, 2, "f"); H(6, 7, 2, "F"); H(6, 7, 3, "F"); P(5, 0, "y"); P(5, 1, "y");
    // eggs, each with its band
    for (const [x, c] of [[9, "E"], [13, "u"], [17, "P"]]) { H(x + 1, x + 1, 4, c); H(x, x + 2, 5, c); H(x, x + 2, 6, "n"); H(x, x + 2, 7, c); }
    // cakes
    H(21, 25, 7, "C"); H(21, 25, 6, "C"); H(22, 24, 5, "C"); P(23, 4, "P"); P(22, 5, "P");
  }
  if (snow) { H(1, 2, 7, "n"); H(24, 26, 7, "n"); }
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
  H(19, 20, 12, "u"); H(19, 20, 13, "u"); H(3, 4, 12, "u"); H(3, 4, 13, "u");
  H(3, 20, 28, "z"); H(1, 22, 29, "Z");
  if (snow) { H(3, 20, 0, "n"); H(1, 3, 1, "n"); H(20, 22, 1, "n"); }
  return out(gr);
}
const DOORS = [door(false), door(true)];

// ---- the small pictures
const DROP = [[".q.", "qqq", "qqQ", ".Q."]];
const SPLASH = [["..q....q..", "q..q..q..q", ".q.qqqq.q.", "..qqQQqq..", "...QQQQ..."]];
const HEART = [[".f.f.", "fffff", ".fff.", "..f.."]];
const NOTE = [["..kk", "..k.", "..k.", "kkk.", "kk.."], [".kkk", ".k.k", ".k.k", "kk.k", "k.kk"]];
const BELL = [[".y.", "yyy", "yPy", "PPP", ".y."]];
const FLOWERS = [["..ff..", ".ffff.", ".fyff.", "..ff..", ".eee..", "..e..."]];

// ---- the art
const art = (frames) => ({ frames, pal: VP_PAL });
const over = (frames) => ({ frames, pal: VP_PAL, ring: false });
const LAD = BARE, GIRL = womans("girl"), HOST = womans("host");
const SNOW = (frames) => over(snowTop(frames, { rel: true }));
const SHADES = (frames) => over(shadesOn(frames, shadesAt([], true)));
const ART = {
  lad: art(LAD), older: art(mans("older")), band: art(mans("band")), girl: art(GIRL), host: art(HOST),
  ladFlower: over(layer({ flower: true })), ladEgg: over(layer({ egg: true })), ladCake: over(layer({ cake: true })), ladCollar: over(layer({ collar: true })),
  olderFlower: over(layer({ flower: true }, "older")), olderEgg: over(layer({ egg: true }, "older")),
  girlWet: over(added(womans("girl", { wet: true }), GIRL)), hostWet: over(added(womans("host", { wet: true }), HOST)),
  ladSnow: SNOW(LAD), girlSnow: SNOW(GIRL), ladShades: SHADES(LAD), girlShades: SHADES(GIRL),
  ...Object.fromEntries(CART_KEYS.map((k) => [cartName(k), art(carriages(k))])),
  cartSnow1: SNOW(carriages({ riders: 1 })), cartSnow2: SNOW(carriages({ riders: 2 })),
  well: art(WELLS), table: art(TABLES), door: art(DOORS),
  drop: over(DROP), splash: over(SPLASH), heart: art(HEART), note: art(NOTE), bell: art(BELL), flower: art(FLOWERS),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scenes of each cell of the day (the small hours, dawn, morning,
// afternoon, dusk, the evening); a window's sequences go round them.
const CYCLE = [["rest"], ["lay"], ["sprinkle"], ["round", "buckets"], ["home"], ["home"]];
const sceneOf = (ctx) => CYCLE[cell(ctx)];
// One sequence, n of the window: its scene, its beats in order, and what
// the weather changes. narrow: a phone's width.
function beatOf(ctx, n = 0, narrow = false) {
  const list = sceneOf(ctx), scene = list[n % list.length], f = ctx.family, wind = windOf(ctx);
  const rain = f === "rain" || f === "storm", frost = ctx.band === "freezing", hot = ctx.band === "hot";
  const wild = WILD(f), chill = !hot && (frost || ctx.band === "cold" || wind >= 2);
  const visit = scene === "sprinkle" || scene === "round";
  const dance = !wild && (scene === "round" || (scene === "sprinkle" && chill));
  const beats = {
    rest: ["out", "jug", "look", "in"],
    lay: ["cloth", "gifts", "jug", "look"],
    home: ["bells", "drive", "wave", "leave"],
    buckets: ["door", "older", "swing", "douse", "laugh", "flower", "gifts", "leave"],
    sprinkle: ["bells", "arrive", "down", "greet", "dip", "pour", "laugh", "flower", "egg", "show", "board", "leave"],
  }[scene === "round" ? "sprinkle" : scene].slice();
  if (visit && frost) beats.splice(beats.indexOf("dip"), 0, "ice");
  if (visit && hot) beats.splice(beats.indexOf("laugh") + 1, 0, "again");
  if (dance) beats.splice(beats.indexOf("board"), 0, "dance");
  // who is wetted, with what, and how much
  const water = visit ? { on: "girl", vessel: "jug", drops: 5 }
    : scene === "buckets" ? { on: "host", vessel: frost || wild ? "hand" : "bucket", drops: frost || wild ? 4 : 9 } : null;
  return {
    scene, beats, water, rain, frost, hot, chill, wild, snow: f === "snow", wind,
    music: !wild && !narrow, riders: 2, speed: wild ? 1.6 : 1,
    well: frost ? "ice" : "full",
    table: scene === "rest" ? 0 : 2,
    flap: wind >= 2,
  };
}
// The yard's places, px from its left, on a stage w wide.
function placesOf(w) {
  return { cart: 52, band: 118, well: 150, man: 176, girl: 192, side: Math.min(w - 30, 262), table: w >= 280 };
}
const STAGE = 296, LEAST = 236;

// ---- the yard (a decoration for the window)
function yardOn(run, S, P, card, w) {
  if (!card) return null;
  const st = run.vp;
  if (!st.yard || st.yard.dead) {
    st.yard = run.decorate({
      id: "vp-yard", zone: "top-left", w, h: S.door.h, inset: 4, sink: 2,
      data: { el: card.el, well: 0, table: 0, side: "table" },
      pick: (cards, d) => cards.filter((c) => c.el === d.data.el),
      draw(box) {
        const q = placesOf(box.w), D = box.data, put = (sp, f, cx, cls) => frameHtml(sp, f, cx - sp.w / 2, box.h - sp.h, { cls, foot: true });
        // the doorstep has the door alone
        box.el.innerHTML = (D.side === "door" ? "" : put(S.well, D.well, q.well, "vp-well"))
          + (D.side === "door" ? put(S.door, D.snow ? 1 : 0, q.side, "vp-door") : D.side === "table" && q.table ? put(S.table, D.table, q.side, "vp-table") : "");
      },
      grow: (box) => fadeIn(box, 600),
    });
  }
  const d = st.yard;
  // (from dusk the table is carried in: the carriage has the yard to cross)
  setYard(d, { side: P.scene === "buckets" ? "door" : P.scene === "home" ? "none" : "table", snow: P.snow });
  return d;
}
function setYard(d, o) {
  if (!d || d.dead) return;
  const D = d.data, keys = Object.keys(o);
  if (keys.every((k) => D[k] === o[k])) return;
  Object.assign(D, o);
  DECOR.redraw(d);
}

// ---- the people
const LADS = ["young-man", "older-man", "musician"];
function actor(X, sheet, name, o = {}) {
  const { C, S, run, look, P } = X;
  const male = LADS.includes(name), k = P.speed;
  return C.actor(S[sheet], name, {
    speed: (o.speed || 46) * k, cycle: 520 / k,
    dress: (el) => LOOKS.dress(run, el, look, {
      // the young man's umbrella reaches forward, over the girl too
      umbrella: o.umbrella || null, sweat: true,
      strips: { snow: male ? S.ladSnow : S.girlSnow, shades: male ? S.ladShades : S.girlShades },
      glow: 90, mouth: male ? [5, 16] : [4, 12],
    }),
  });
}
const fade = (X, a, from, to, ms = 500) => $(X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: from }, { ...X.C.at(a, a.x, a.y), opacity: to }], ms));
// a figure appears where it stands (fading in)
async function comeOut(X, a, x, d, f, ms = 450) {
  X.C.place(a, x, X.y, d);
  X.C.pose(a, f, d);
  return fade(X, a, 0, 1, ms);
}
async function walk(X, a, x, stand) {
  await $(X.C.walk(a, X.L, x));
  if (stand != null) X.C.pose(a, stand);
  return true;
}
const rest = (X, ms) => $(X.C.wait(ms));
const hold = (X, list, ms, every) => $(X.C.hold(list, ms, every));
// a small picture rising from above an actor
function above(X, a, sp, o = {}) {
  if (!shown(a.el)) return;
  rise(X.run, X.run.stage, sp, a.x + (o.x || 0), a.y - a.h - (o.y || 0), { frame: o.frame || 0, up: o.up || 18, dx: o.dx || 0, ms: o.ms || 1500, cls: o.cls, clear: true });
}
// the harness bells: small bells ringing above the horse's collar
async function ring(X, n = 3) {
  for (let i = 0; i < n; i++) {
    above(X, X.cart, X.S.bell, { x: X.cart.d * (16 + (i % 2) * 14), y: -8 - (i % 2) * 8, up: 16, dx: (i % 2 ? 6 : -6), ms: 1300, cls: "vp-bell" });
    await rest(X, 260);
  }
}
// the accordion: the bellows in and out and notes, until X.music is off
async function play(X) {
  const a = X.band;
  for (let i = 0; a && X.music && !X.C.halted && !X.run.dead; i++) {
    if (X.dancing !== a) X.C.pose(a, M.play + (i % 2));
    if (i % 3 === 0) above(X, a, X.S.note, { x: 6 * a.d, frame: i % 2, up: 14, dx: 8, cls: "vp-note" });
    if (!(await X.C.wait(360))) return;
  }
}
// drops one after another from (from) to the head of a, then the little crown
async function drops(X, from, a, n) {
  const { C, S, run } = X, all = [];
  for (let i = 0; i < n; i++) {
    const to = { x: a.x + ((i % 3) - 1) * 6, y: a.y - a.h + 14 + (i % 2) * 4 };
    all.push(C.toss(S.drop, 0, { x: from.x + ((i % 2) * 4 - 2), y: from.y }, to, 3, 460, { attrs: `data-vp="drop"${X.fixed ? " data-sf-fixed" : ""}` }));
    await rest(X, 210);
    if (i === 2) {
      const el = frameEl(S.splash, 0, a.x - S.splash.w / 2, a.y - a.h - 2, { attrs: `data-vp="splash"${X.fixed ? " data-sf-fixed" : ""}` });
      run.stage.appendChild(el);
      run.fx(el, [{ opacity: 1 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], { duration: 900, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
    }
  }
  await Promise.all(all);
  return true;
}
// (data-vp-cart on the carriage says which sheet it shows)
const swapCart = (X, riders) => { const name = sheetCart(X, riders); X.C.swap(X.cart, X.S[name]); X.cart.el.dataset.vpCart = name;
  // the snow on the hats goes with the hats
  const snow = X.cart.el.querySelector('[data-look="snow"]');
  if (snow) snow.src = X.S[`cartSnow${riders}`].url;
};
const sheetCart = (X, riders) => cartName({ riders, flower: X.flowered, collar: X.P.chill });
const seats = (X) => (X.cart ? { x: X.cart.x - X.cart.d * 16, y: X.cart.y - 18 } : { x: X.at(X.q.cart), y: X.y - 18 });
function newCart(X, riders, d) {
  const name = sheetCart(X, riders);
  const a = X.C.actor(X.S[name], "carriage", {
    speed: 62 * X.P.speed, cycle: 440 / X.P.speed,
    dress: (el) => LOOKS.dress(X.run, el, { ...X.look, acc: X.look.acc === "snow" ? "snow" : null, sweat: false, breath: false }, { strips: { snow: X.S[`cartSnow${riders}`] }, glow: 110 }),
  });
  a.el.dataset.vpCart = name;
  return a;
}
// the carriage rolls from x0 to x1 (stage px), fading in at the start
async function roll(X, x0, x1, d, o = {}) {
  const { C, cart } = X, a0 = X.at(x0), a1 = X.at(x1), ms = (Math.abs(a1 - a0) / cart.speed) * 1000;
  C.place(cart, a0, X.y, d);
  C.pose(cart, -1, d);
  cart.x = a1;
  const kf = [{ ...C.at(cart, a0, X.y), opacity: o.in ? 0 : 1 }, ...(o.in ? [{ ...C.at(cart, a0 + (a1 - a0) * 0.25, X.y), opacity: 1, offset: 0.25 }] : []), ...(o.out ? [{ ...C.at(cart, a0 + (a1 - a0) * 0.6, X.y), opacity: 1, offset: 0.6 }] : []), { ...C.at(cart, a1, X.y), opacity: o.out ? 0 : 1 }];
  await $(C.move(cart.el, kf, ms));
  C.pose(cart, 0, d);
  return true;
}

// ---- the beats
// how a young man stands: in the cold or the wind, a hand on his hat
const standing = (X) => (X.P.chill ? M.hat : M.stand);
// where the water leaves the tipped jug
const mouthOf = (lad) => ({ x: lad.x + 16, y: lad.y - lad.h + 14 });
const VISIT = {
  bells: async (X) => {
    X.cart = newCart(X, 2, 1);
    X.C.place(X.cart, X.at(-30), X.y, 1);
    X.cart.el.style.opacity = "0";
    // heard before it is seen
    for (let i = 0; i < 2; i++) { rise(X.run, X.run.stage, X.S.bell, X.at(14 + i * 16), X.y - 30 - i * 8, { up: 14, ms: 1000, cls: "vp-bell", clear: true }); await rest(X, 250); }
  },
  arrive: async (X) => {
    await Promise.all([roll(X, -20, X.q.cart, 1, { in: true }), ring(X, 5)]);
  },
  down: async (X) => {
    const { C, S, q, P } = X, seat = seats(X);
    swapCart(X, 1);
    const lad = X.lad = actor(X, "lad", "young-man", { umbrella: X.look.acc === "umbrella" ? [16, -20] : null });
    C.place(lad, seat.x, seat.y, 1);
    if (P.chill) C.wear(lad, S.ladCollar, "collar");
    const landing = C.jump(lad, X.at(q.cart + 56), X.y, 16, M.jump, 520);
    await $(landing);
    C.pose(lad, standing(X), 1);
    if (P.music && q.table) {
      const band = X.band = actor(X, "band", "musician");
      C.place(band, seat.x, seat.y, 1);
      if (P.chill) C.wear(band, S.ladCollar, "collar");
      await $(C.jump(band, X.at(q.band), X.y, 16, M.jump, 520));
      X.music = true;
      X.playing = play(X);
    }
  },
  greet: async (X) => {
    // she comes out to the well, waiting for him, and he greets her
    const girl = X.girl = actor(X, "girl", "girl", { umbrella: X.look.acc === "umbrella" ? [10, -16] : null });
    await comeOut(X, girl, X.at(X.q.girl + 26), -1, G.stand);
    await walk(X, girl, X.at(X.q.girl), G.stand);
    X.C.pose(girl, G.wave, -1);
    await walk(X, X.lad, X.at(X.q.man), standing(X));
    X.C.pose(X.lad, M.wave, 1);
    await rest(X, 500);
    X.C.pose(girl, G.stand, -1);
    // her own umbrella is put away: she steps under his
    if (X.look.acc === "umbrella") LOOKS.inside(girl.el);
  },
  ice: async (X) => {
    X.C.pose(X.lad, M.carry, -1);
    await rest(X, 400);
    setYard(X.yard, { well: wellFrame(false, "ice", X.P.snow) });
    X.C.pose(X.lad, M.dip, -1);
    await rest(X, 500);
    setYard(X.yard, { well: wellFrame(false, "cracked", X.P.snow) });
    puff(X.run, X.at(X.q.well + 12), X.y - 22, { n: 5, spread: 10, colour: "#e6f5fd", fixed: X.fixed });
    await rest(X, 500);
  },
  dip: async (X) => {
    setYard(X.yard, { well: wellFrame(false, X.P.frost ? "cracked" : "full", X.P.snow) });
    X.C.pose(X.lad, M.carry, -1);
    await rest(X, 250);
    X.C.pose(X.lad, M.dip, -1);
    puff(X.run, X.at(X.q.well + 12), X.y - 22, { n: 3, spread: 6, colour: "#7cc8ff", fixed: X.fixed });
    await rest(X, 1400);
    X.C.pose(X.lad, M.carry, -1);
    await rest(X, 350);
  },
  pour: async (X) => {
    const { C, q, lad, girl, P } = X;
    // the jug is in front of her, over her head: he stands nearest
    lad.el.style.zIndex = "2";
    C.pose(lad, M.raise, 1);
    await rest(X, 450);
    C.pose(lad, M.tip, 1);
    C.pose(girl, G.duck, -1);
    await $(drops(X, mouthOf(lad), girl, P.water.drops));
    await rest(X, 700);
    C.pose(girl, G.laugh, -1);
    C.wear(girl, X.S.girlWet, "wet");
    await rest(X, 1100);
    C.pose(lad, standing(X), 1);
  },
  laugh: async (X) => {
    const { C, girl, run } = X;
    C.pose(girl, G.laugh, -1);
    above(X, girl, X.S.heart, { up: 20, cls: "vp-heart" });
    for (let i = 0; i < 2; i++) { run.fx(girl.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-5px)" }, { transform: "translateY(0)" }], { duration: 300 }); await rest(X, 380); }
    C.pose(X.lad, M.wave, 1);
    await rest(X, 400);
  },
  // the heat: she asks for more, face up and arms open
  again: async (X) => {
    const { C, lad, girl, P } = X;
    C.pose(girl, G.up, -1);
    C.pose(lad, M.tip, 1);
    await $(drops(X, mouthOf(lad), girl, P.water.drops));
    await rest(X, 500);
    C.pose(girl, G.laugh, -1);
    C.pose(lad, standing(X), 1);
  },
  flower: async (X) => {
    const { C, girl, lad, q, S } = X;
    setYard(X.yard, { well: wellFrame(true, X.P.frost ? "cracked" : "full", X.P.snow) });
    C.pose(lad, M.stand, 1);
    C.pose(girl, G.pin, -1);
    await walk(X, girl, X.at(q.man + 20), null);
    C.pose(girl, G.pin, -1);
    await rest(X, 1100);
    C.wear(lad, S.ladFlower, "flower");
    C.pose(girl, G.laugh, -1);
    puff(X.run, lad.x + 3, lad.y - 24, { n: 4, spread: 8, colour: "#ff9ab8", fixed: X.fixed });
    await rest(X, 900);
    if (X.band) C.wear(X.band, S.ladFlower, "flower");
    X.flowered = true;
    swapCart(X, 1);
  },
  egg: async (X) => {
    const { C, girl, lad, S } = X;
    C.pose(girl, G.egg, -1);
    C.pose(lad, M.reach, 1);
    await rest(X, 1300);
    C.pose(girl, G.stand, -1);
    C.wear(lad, S.ladEgg, "egg");
    C.wear(lad, S.ladCake, "cake");
    C.pose(lad, M.gifts, 1);
  },
  // the whole exchange seen at once: the flower on his lapel, the egg in his hand
  show: async (X) => {
    const { C, girl, lad, q } = X;
    await walk(X, girl, X.at(q.man + 34), G.stand);
    // her own umbrella again, out from under his
    LOOKS.inside(girl.el, false);
    C.pose(girl, G.stand, -1);
    C.pose(lad, M.gifts, 1);
    await rest(X, 1800);
    C.pose(girl, G.laugh, -1);
    await rest(X, 1400);
  },
  // the round dance: they change places hand in hand
  dance: async (X) => {
    const { C, girl, lad, q } = X;
    for (const k of ["egg", "cake"]) lad.el.querySelectorAll(`[data-look="${k}"]`).forEach((el) => { el.style.visibility = "hidden"; });
    const spots = [X.at(q.man - 6), X.at(q.man + 26), X.at(q.man + 58)];
    const who = [lad, girl, ...(X.band ? [X.band] : [])];
    const host = X.band ? null : actor(X, "host", "hostess");
    if (host) { who.push(host); await comeOut(X, host, spots[2], -1, G.stand, 250); }
    X.dancing = X.band;
    await Promise.all(who.map((a, i) => C.jump(a, spots[i], X.y, 8, a === girl || a === host ? G.dance : M.dance, 420)));
    for (let t = 1; t <= 4; t++) {
      await Promise.all(who.map((a, i) => C.jump(a, spots[(i + t) % 3], X.y, 12, a === girl || a === host ? G.dance : M.dance, 520)));
      above(X, lad, X.S.note, { frame: t % 2, up: 14, cls: "vp-note" });
    }
    await Promise.all(who.map((a) => C.jump(a, a === lad ? X.at(q.man) : a === girl ? X.at(q.man + 34) : a.x, X.y, 6, a === girl || a === host ? G.stand : M.stand, 380)));
    if (host) await fade(X, host, 1, 0, 300);
    X.dancing = null;
    for (const k of ["egg", "cake"]) lad.el.querySelectorAll(`[data-look="${k}"]`).forEach((el) => { el.style.visibility = ""; });
    C.pose(lad, M.gifts, 1);
  },
  board: async (X) => {
    const { C, q, S } = X;
    X.music = false;
    if (X.playing) await X.playing;
    C.pose(X.girl, G.wave, -1);
    const up = async (a) => {
      await walk(X, a, X.at(q.cart + 44), null);
      const seat = seats(X);
      await $(C.jump(a, seat.x, seat.y, 16, M.jump, 480));
      await fade(X, a, 1, 0, 200);
    };
    if (X.band) await up(X.band);
    await up(X.lad);
    swapCart(X, 2);
  },
  leave: async (X) => {
    // on to the next farm
    await rest(X, 400);
    await Promise.all([roll(X, X.q.cart, -40, -1, { out: true }), ring(X, 4)]);
    X.C.pose(X.girl, G.wave, -1);
    await rest(X, 500);
    await fade(X, X.girl, 1, 0, 500);
  },
};
const BUCKETS = {
  door: async (X) => {
    const host = X.host = actor(X, "host", "hostess");
    await comeOut(X, host, X.at(X.q.side - 10), -1, G.stand);
    await walk(X, host, X.at(X.q.man + 26), G.stand);
    X.C.pose(host, G.stand, -1);
  },
  older: async (X) => {
    const older = X.older = actor(X, "older", "older-man", { speed: 40 });
    older.carry = null;
    await comeOut(X, older, X.at(20), 1, M.bucket);
    older.still = M.bucket;
    await walk(X, older, X.at(X.q.man - 22), M.bucket);
    older.still = null;
    X.C.pose(older, M.bucket, 1);
    await rest(X, 400);
  },
  swing: async (X) => {
    X.C.pose(X.older, M.swing, 1);
    X.C.pose(X.host, G.up, -1);
    await rest(X, 700);
  },
  douse: async (X) => {
    const { C, older, host, P } = X;
    const bucket = P.water.vessel === "bucket";
    C.pose(older, bucket ? M.fling : M.reach, 1);
    await $(drops(X, { x: older.x + 22, y: older.y - (bucket ? 34 : 28) }, host, P.water.drops));
    if (bucket) puff(X.run, host.x, host.y - 30, { n: 9, spread: 18, colour: "#7cc8ff", fixed: X.fixed });
    C.wear(host, X.S.hostWet, "wet");
    await rest(X, 500);
    C.pose(older, M.stand, 1);
  },
  laugh: async (X) => {
    X.C.pose(X.host, G.laugh, -1);
    above(X, X.host, X.S.heart, { up: 20, cls: "vp-heart" });
    X.C.pose(X.older, M.hat, 1);
    await rest(X, 1100);
  },
  // and she gives as good: the flower, the egg and cakes
  flower: async (X) => {
    const { C, host, older, S } = X;
    C.pose(older, M.stand, 1);
    C.pose(host, G.pin, -1);
    await walk(X, host, older.x + 20, null);
    C.pose(host, G.pin, -1);
    await rest(X, 900);
    C.wear(older, S.olderFlower, "flower");
    C.pose(host, G.laugh, -1);
    await rest(X, 600);
  },
  gifts: async (X) => {
    const { C, host, older, S } = X;
    C.pose(host, G.egg, -1);
    C.pose(older, M.reach, 1);
    await rest(X, 1200);
    C.pose(host, G.laugh, -1);
    C.wear(older, S.olderEgg, "egg");
    C.pose(older, M.gifts, 1);
    await rest(X, 2400);
  },
  leave: async (X) => {
    const { C, older, host, q } = X;
    C.pose(host, G.wave, -1);
    await walk(X, older, X.at(40), null);
    await fade(X, older, 1, 0, 400);
    await walk(X, host, X.at(q.side - 14), null);
    await fade(X, host, 1, 0, 400);
  },
};
const HOME = {
  bells: async (X) => {
    X.flowered = true;
    X.cart = newCart(X, 2, -1);
    X.C.place(X.cart, X.at(X.w), X.y, -1);
    X.cart.el.style.opacity = "0";
    const girl = X.girl = actor(X, "girl", "girl", { umbrella: X.look.acc === "umbrella" ? [10, -16] : null });
    await comeOut(X, girl, X.at(X.q.man + 10), 1, G.stand);
  },
  drive: async (X) => {
    await Promise.all([roll(X, X.w - 20, X.q.cart + 24, -1, { in: true }), ring(X, 5)]);
  },
  wave: async (X) => {
    X.C.pose(X.girl, G.wave, -1);
    await ring(X, 2);
    await hold(X, [[X.girl, [G.wave, G.stand], -1]], 2400, 450);
  },
  leave: async (X) => {
    await Promise.all([roll(X, X.q.cart + 24, -50, -1, { out: true }), ring(X, 5), rest(X, 600).then(() => X.C.pose(X.girl, G.wave, -1))]);
    await fade(X, X.girl, 1, 0, 500);
  },
};
const YARD = {
  out: async (X) => {
    const host = X.host = actor(X, "host", "hostess", { speed: 30, umbrella: X.look.acc === "umbrella" ? [10, -16] : null });
    await comeOut(X, host, X.at(X.q.girl + 44), -1, G.jug, 700);
    host.still = G.jug;
    await walk(X, host, X.at(X.q.well + 30), null);
    host.still = null;
  },
  jug: async (X) => {
    X.C.pose(X.host, G.give, -1);
    await rest(X, 700);
    setYard(X.yard, { well: wellFrame(true, X.P.well, X.P.snow) });
    X.C.pose(X.host, G.stand, -1);
  },
  look: async (X) => {
    const a = X.host || X.girl;
    await rest(X, 500);
    X.C.pose(a, X.P.scene === "rest" ? G.stand : G.laugh, -a.d);
    await rest(X, 1600);
    X.C.pose(a, G.stand, -a.d);
    await rest(X, 1400);
  },
  in: async (X) => {
    await walk(X, X.host, X.at(X.q.girl + 44), null);
    await fade(X, X.host, 1, 0, 700);
  },
  // dawn: the hostess spreads the white cloth, the girl brings the gifts
  cloth: async (X) => {
    setYard(X.yard, { table: tableFrame(0, false, X.P.snow) });
    const host = X.host = actor(X, "host", "hostess", { speed: 34, umbrella: X.look.acc === "umbrella" ? [10, -16] : null });
    const x = X.at(X.q.table ? X.q.side - 36 : X.q.man + 24);
    await comeOut(X, host, x - 40, 1, G.cloth);
    host.still = G.cloth;
    await walk(X, host, x, null);
    host.still = null;
    X.C.pose(host, G.cloth, 1);
    await rest(X, 900);
    setYard(X.yard, { table: tableFrame(1, X.P.flap, X.P.snow) });
    X.C.pose(host, G.stand, 1);
    await rest(X, 500);
  },
  gifts: async (X) => {
    const girl = X.girl = actor(X, "girl", "girl", { speed: 34, umbrella: X.look.acc === "umbrella" ? [10, -16] : null });
    const x = X.at(X.q.table ? X.q.side - 34 : X.q.man + 14);
    await walk(X, X.host, X.host.x - 30, G.stand);
    X.C.pose(X.host, G.stand, 1);
    await comeOut(X, girl, x - 66, 1, G.tray);
    girl.still = G.tray;
    await walk(X, girl, x, null);
    girl.still = null;
    X.C.pose(girl, G.tray, 1);
    await rest(X, 900);
    setYard(X.yard, { table: tableFrame(2, X.P.flap, X.P.snow) });
    X.C.pose(girl, G.laugh, 1);
    await rest(X, 1200);
    X.C.pose(girl, G.stand, 1);
  },
};
const BEATS = { sprinkle: VISIT, round: VISIT, buckets: BUCKETS, home: HOME, rest: YARD, lay: YARD };

// what stands on the card when a scene opens
function setStage(X) {
  const { P, yard } = X;
  setYard(yard, {
    well: wellFrame(P.scene !== "rest", P.well, P.snow),
    table: tableFrame(P.table, P.flap, P.snow),
  });
}

// ---- one sequence: one scene in the yard
async function show(run, ctx) {
  const S = sprites(), st = run.vp || (run.vp = { n: 0, yard: null, card: null });
  const narrow = innerWidth < 500, P = beatOf(ctx, st.n, narrow);
  st.n++;
  const look = LOOKS.of(ctx);
  if (!(await run.settle(1500))) return;
  const pass = DECOR.forPass(run.owner);
  let card = st.card && pass.find((c) => c.el === st.card);
  if (!card) card = pickCard(pass, LEAST + 12, { own: ownCard(run), room: 80 }) || null;
  if (card && card.width < LEAST + 12) card = null;
  st.card = card && card.el;
  const w = card ? Math.min(STAGE, Math.round(card.width) - 8) : Math.min(STAGE, innerWidth - 8);
  // the yard stands on the card; with no card for people, on the stand-ins
  const deco = card ? null : DECOR.forDecor(run.owner).find((c) => c.width >= LEAST + 12);
  const yard = yardOn(run, S, P, card || deco, w);
  const box = yard && yard.boxes.get((card || deco || {}).el);
  const left = card ? (box ? box.x : card.left + 4) : Math.round((innerWidth - w) / 2);
  const y = card ? card.top : innerHeight - 2;
  const L = { c: card || null, x0: left, x1: left + w, y };
  await castPass(run, { side: 1, legs: card ? [L] : null }, async (C) => {
    const q = placesOf(w), X = { run, S, C, P, L, q, w, y, look, yard: card ? yard : null, fixed: !card, at: (x) => left + x, flowered: false, music: false };
    // without a card the well stands along the bottom edge too
    if (!card && P.scene !== "home") {
      const well = C.actor(S.well, "well", {});
      C.place(well, X.at(q.well), y, 1);
      C.pose(well, wellFrame(true, P.well, P.snow), 1);
    }
    if (X.yard) setStage(X);
    try {
      for (const beat of P.beats) {
        if (run.dead || C.halted) return false;
        st.beat = beat;
        await BEATS[P.scene][beat](X);
      }
    } finally { X.music = false; }
    return true;
  });
  if (yard) setStage({ P, yard });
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
    ART, sprites, VP_PAL, CYCLE, STAGE, LEAST, M, G, MPOSE, WPOSE, man, woman, carriage, well, table, door, wellFrame, tableFrame, placesOf,
    sceneOf, beatOf, BEATS: Object.fromEntries(Object.entries(BEATS).map(([k, v]) => [k, Object.keys(v)])),
  },
});

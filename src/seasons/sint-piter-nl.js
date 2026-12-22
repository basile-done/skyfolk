// sint-piter-nl: Sint Piter in Grou, Friesland, 21 February (the two days before: the white-cloaked rider on a black Frisian horse goes through the village with children beside him, comes to the school door, and a child finds its boot in a shop window; on the day: balloons with name cards, at dusk the village waves his boat off from the quay, at night the shoe and the sack at the door)
//
// What the research entry "sint-piter" records, nothing else: the rider in a
// white cloak on a black Frisian horse with children beside him; a small
// child's boot with a present in a shop window among others; his visit to the
// classrooms; on the 21st the balloons with name cards (one source, a small
// beat), the village walking with him to the quay, the small children on one
// long rope (one source), and waving as his boat leaves; in the evening the
// shoe set out with a sack of presents at the door (spice nuts beside). The
// mitre, the staff and the long white beard are in one source only and drawn
// plain. Nobody accompanies him but the children and the horse; no official
// waits on the quay; the arrival by boat falls on a Saturday with no fixed
// day and is not shown. The stable, the empty quay and every answer to the
// weather are the show's own.
//
// The rider is his own sprite worn on the horse (RIDER, PITER_ON_FOOT): set
// PITER to false and the horse goes riderless, led by a villager, and nobody
// steps aboard the boat.

const PITER = true;

// ---- art
const SP_PAL = {
  ...PAL,
  K: "#201e26", M: "#3a3b52", h: "#565a74", T: "#8a5a34", // the black horse, its mane, its sheen; the bridle
  W: "#f6f4ee", V: "#cfd2dd", z: "#8f96ab", F: "#d9a520", // the white cloak and its shade, the beard's shade, the mitre's band
  U: "#8d97ab", j: "#7a4f28", // the robe under the cloak; the staff's wood
  P: "#3a6ea8", Q: "#2c5482", R: "#c2503a", G: "#4e8a4a", Y: "#e3b23c", O: "#d9772f", C: "#7a3b62", // coats and balloons
  L: "#3a3a48", N: "#6a4a32", D: "#c9a063", E: "#2a2a30", // trousers, hair, rope and straw, boots
  B: "#22606c", I: "#163f49", A: "#e8e6df", g: "#9fc4d8", f: "#ffd98a", // the boat's hull, its shade, the cabin, glass, lamp light
  S: "#8b8f98", t: "#6b7079", w: "#4a80ac", v: "#8fbfe0", // stone, its joints; water, a ripple
  X: "#a8533c", x: "#87402f", Z: "#e6dfd0", H: "#5a3d28", q: "#2f5d46", i: "#3a3540", // brick, mortar, frame, dark wood, door, inside
  J: "#b08d57", m: "#8a6a3a", p: "#c49a5c", // the sack, its seam; spice nuts
};
const rows = (g) => out(g);

// ---- the black Frisian horse, 34 × 28, facing right. Frames: walk 0-3, 4
// stand, 5 jump, 6 head lowered, 7 stand (the rider's hand raised).
const HW = 34, HH = 28;
const HORSE_PAL = { ...SP_PAL, o: "#6e7189" }; // a slate outline: the black horse reads on a night sky
function horse(legs, o = {}) {
  const g = grid(HW, HH), [P, H, V] = pen(g);
  // the tail, long and wavy, to the ground
  H(4, 6, 15, "K"); H(2, 5, 16, "K"); for (let y = 17; y <= 20; y++) H(1, 4, y, "K");
  for (let y = 21; y <= 24; y++) H(1, 3, y, "K"); H(1, 2, 25, "K"); P(2, 26, "K");
  V(2, 18, 23, "M");
  // the body
  H(8, 22, 15, "K"); H(6, 25, 16, "K"); for (let y = 17; y <= 19; y++) H(5, 26, y, "K"); H(6, 25, 20, "K"); H(8, 24, 21, "K");
  H(7, 10, 16, "h"); P(6, 17, "h"); P(24, 18, "M");
  if (!o.down) {
    // the high arched neck and the long head
    H(26, 28, 8, "K"); H(25, 29, 9, "K"); H(24, 29, 10, "K"); H(23, 29, 11, "K"); H(23, 28, 12, "K"); H(22, 28, 13, "K"); H(22, 27, 14, "K"); H(22, 26, 15, "K");
    V(26, 6, 7, "K"); V(28, 6, 7, "K"); H(29, 30, 9, "K"); H(29, 31, 10, "K"); H(29, 32, 11, "K"); H(29, 33, 12, "K"); H(30, 33, 13, "K"); H(31, 32, 14, "K");
    P(29, 10, "n"); P(32, 13, "h");
    line(g, 30, 9, 31, 13, "T"); P(32, 12, "T"); P(33, 12, "T");
    // the mane, long and waving
    for (const [x0, x1, y] of [[25, 26, 8], [23, 25, 9], [23, 25, 10], [22, 24, 11], [21, 24, 12], [21, 23, 13], [20, 23, 14], [21, 22, 15], [20, 22, 16], [21, 22, 17]]) H(x0, x1, y, "M");
    P(24, 10, "h"); P(22, 13, "h"); P(21, 16, "h"); P(27, 8, "M");
  } else {
    // the head lowered to the straw
    H(23, 26, 15, "K"); H(24, 28, 16, "K"); H(25, 29, 17, "K"); H(26, 30, 18, "K"); H(27, 31, 19, "K");
    V(28, 15, 16, "K"); V(30, 16, 17, "K"); H(28, 32, 20, "K"); H(29, 33, 21, "K"); H(29, 33, 22, "K"); H(30, 33, 23, "K"); H(31, 32, 24, "K");
    P(30, 20, "n"); line(g, 29, 22, 33, 23, "T");
    for (const [x0, x1, y] of [[22, 25, 15], [23, 25, 16], [23, 26, 17], [24, 26, 18], [25, 26, 19], [26, 27, 20]]) H(x0, x1, y, "M");
  }
  // the legs with their feathered feet: hind far, hind near, fore far, fore near
  [[11, "M"], [8, "K"], [23, "M"], [20, "K"]].forEach(([x, c], i) => {
    const [a, lift] = legs[i];
    for (let y = 21; y <= 24 - lift; y++) { const dx = Math.round((a * (y - 21)) / 4); H(x + dx, x + 1 + dx, y, c); }
    H(x - 1 + a, x + 2 + a, 25 - lift, c); H(x - 1 + a, x + 2 + a, 26 - lift, c); if (c === "K") P(x - 1 + a, 25 - lift, "h"); H(x + a, x + 2 + a, 27 - lift, "E");
  });
  return rows(g);
}
const STILL = [[0, 0], [0, 0], [0, 0], [0, 0]];
const GAIT = [[[1, 0], [-1, 0], [-1, 0], [1, 0]], [[0, 0], [0, 2], [0, 2], [0, 0]], [[-1, 0], [1, 0], [1, 0], [-1, 0]], [[0, 2], [0, 0], [0, 0], [0, 2]]];
const HORSE = [...GAIT.map((l) => horse(l)), horse(STILL), horse([[-1, 2], [-2, 2], [1, 2], [0, 2]]), horse(STILL, { down: true }), horse(STILL)];

// The rider on his own sheet, the horse's grid: a plain white mitre, a long
// white beard, a white cloak falling over the saddle, a plain wooden staff
// held upright, a dark boot. wind: the cloak streams back.
function rider(o = {}) {
  const g = grid(HW, HH), [P, H, V] = pen(g);
  // the mitre
  P(15, 0, "W"); H(14, 16, 1, "W"); H(13, 17, 2, "W"); H(13, 17, 3, "W"); V(15, 1, 3, "V"); H(13, 17, 4, "F");
  // the face
  for (let y = 5; y <= 7; y++) H(13, 17, y, "s"); P(13, 5, "n"); P(13, 6, "n"); P(16, 5, "k");
  // the cloak, down from the shoulders and back over the saddle
  H(12, 16, 8, "W"); H(11, 17, 9, "W"); H(11, 17, 10, "W"); H(11, 17, 11, "W"); H(10, 17, 12, "W"); H(10, 17, 13, "W");
  H(9, 16, 14, "W"); H(9, 16, 15, "W"); H(8, 16, 16, "W"); H(8, 15, 17, "W"); H(8, 14, 18, "W");
  line(g, 12, 10, 9, 17, "V"); line(g, 14, 12, 12, 18, "V"); H(8, 13, 18, "V");
  if (o.wind) { H(6, 10, 12, "W"); H(4, 10, 13, "W"); H(3, 9, 14, "W"); H(4, 8, 15, "W"); H(3, 5, 13, "V"); P(2, 14, "V"); H(5, 8, 16, "W"); }
  // the robe under the cloak at the front, and the leg over the horse's side
  for (let y = 13; y <= 17; y++) H(15, 17, y, "U"); H(16, 18, 18, "U"); V(17, 19, 20, "U"); V(18, 19, 20, "U"); H(17, 19, 21, "T"); H(17, 20, 22, "T");
  // the beard over the cloak
  H(14, 18, 8, "W"); H(14, 19, 9, "W"); H(15, 19, 10, "W"); H(16, 18, 11, "W"); P(17, 12, "W");
  V(13, 8, 9, "z"); P(14, 10, "z"); P(15, 11, "z"); P(16, 12, "z"); H(17, 18, 12, "z"); P(19, 11, "z"); P(20, 9, "z"); P(20, 10, "z"); P(16, 9, "z"); P(17, 10, "z"); H(16, 17, 7, "W");
  // the arm to the staff; a greeting is the other hand, raised behind
  H(17, 19, 12, "V"); P(20, 12, "s"); P(20, 13, "s");
  if (o.wave) { H(10, 11, 10, "V"); H(9, 10, 9, "V"); H(8, 9, 8, "V"); H(7, 8, 7, "V"); P(7, 6, "s"); P(8, 6, "s"); P(7, 5, "s"); }
  // the staff: a plain crook
  V(21, 3, 19, "j"); H(22, 23, 2, "j"); P(23, 3, "j"); P(23, 4, "j");
  return rows(g);
}
const RIDER_OF = (wind) => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => rider({ wind, wave: i === 7 }));
const RIDER = RIDER_OF(false), RIDER_WIND = RIDER_OF(true);
// The horse cloth under the saddle, in rain: an overlay on the horse's frames.
const BLANKET = HORSE.map(() => { const g = grid(HW, HH), [, H] = pen(g); for (let y = 15; y <= 21; y++) H(9, 21, y, y === 21 ? "Y" : "P"); H(10, 20, 22, "Y"); return rows(g); });

// The same man on foot, 16 × 27: walk 0-3, 4 stand, 5 jump, 6 wave.
function piterFoot(legs, o = {}) {
  const g = grid(16, 27), [P, H, V] = pen(g);
  P(7, 0, "W"); H(6, 8, 1, "W"); H(5, 9, 2, "W"); H(5, 9, 3, "W"); V(7, 1, 3, "V"); H(5, 9, 4, "F");
  for (let y = 5; y <= 7; y++) H(5, 9, y, "s"); P(5, 5, "n"); P(5, 6, "n"); P(8, 5, "k");
  for (let y = 8; y <= 23; y++) { const w = Math.min(3, (y - 8) >> 2); H(4 - w, 10 + Math.min(1, w), y, "W"); }
  V(3, 13, 23, "V"); V(10, 12, 23, "U"); V(9, 14, 23, "U");
  H(6, 10, 8, "W"); H(6, 11, 9, "W"); H(7, 11, 10, "W"); H(8, 10, 11, "W"); P(9, 12, "W");
  V(5, 8, 9, "z"); P(6, 10, "z"); P(7, 11, "z"); P(7, 12, "z"); P(8, 13, "z"); P(9, 13, "z"); P(10, 12, "z"); P(11, 11, "z"); P(12, 9, "z"); P(12, 10, "z"); P(8, 9, "z"); P(9, 10, "z");
  if (o.wave) { H(10, 11, 10, "W"); H(11, 12, 9, "W"); H(12, 13, 8, "W"); P(13, 7, "s"); P(13, 6, "s"); P(14, 6, "s"); V(2, 4, 25, "j"); H(0, 1, 3, "j"); P(0, 4, "j"); }
  else { H(10, 12, 12, "W"); H(11, 12, 13, "W"); P(13, 13, "s"); P(13, 14, "s"); V(14, 4, 25, "j"); H(12, 13, 3, "j"); P(12, 4, "j"); }
  const [a, b] = legs;
  if (o.jump) { H(4, 6, 24, "E"); H(9, 11, 24, "E"); }
  else { H(4 + a, 6 + a, 24, "E"); H(8 + b, 10 + b, 24, "E"); H(4 + a, 7 + a, 25, "E"); H(8 + b, 11 + b, 25, "E"); }
  return rows(g);
}
const PITER_ON_FOOT = [...[[-1, 1], [0, 0], [1, -1], [0, 0]].map((l) => piterFoot(l)), piterFoot([0, 0]), piterFoot([0, 0], { jump: true }), piterFoot([0, 0], { wave: true })];

// A child, 14 × 18, facing right: 0-3 walk, 4 jump, 5 slip, 6 stand, 7
// pointing, 8 the boot held up, 9-10 carrying the boot with its present, 11
// wave, 12 bent down, 13-14 carrying the empty boot.
const KIDS = {
  kidA: { c: "R", p: "Q", h: "N", s: "Y" }, kidB: { c: "G", p: "L", h: "D", s: "R" }, kidC: { c: "Y", p: "Q", h: "H", s: "P" },
};
// a boot with its present: the red parcel with a gold ribbon stands in it
const BOOT = [".rFr.", "rrFrr", "FFFFF", "TTTT..", ".TTT..", ".TTTTT", ".EEEEE"];
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
function child(k, o = {}) {
  const g = grid(14, 18), [P, H, V] = pen(g), X = (x) => x + 1, d = o.bend ? 2 : 0;
  H(X(3), X(6), d, k.s); H(X(2), X(7), 1 + d, k.s); P(X(4), d, "n");
  for (let y = 2; y <= 5; y++) H(X(3), X(7), y + d, "s");
  V(X(2), 2 + d, 4 + d, k.h); P(X(5), 3 + d, "k"); P(X(7), 3 + d, "k");
  H(X(3), X(6), 6 + d, k.s);
  for (let y = 7 + d; y <= 12; y++) H(X(2), X(6), y, k.c);
  const lg = o.legs || [0, 0];
  if (lg === "tuck") { H(X(3), X(5), 13, k.p); H(X(2), X(3), 14, "E"); H(X(5), X(6), 14, "E"); }
  else {
    const [a, b] = lg;
    for (let y = 13; y <= 16; y++) { const t = (y - 13) / 3; P(X(3 + Math.round(a * t)), y, k.p); P(X(5 + Math.round(b * t)), y, k.p); }
    H(X(2 + a), X(3 + a), 17, "E"); H(X(5 + b), X(6 + b), 17, "E");
  }
  if (o.arm === "up") { P(X(7), 8, k.c); P(X(8), 7, k.c); P(X(9), 6, "s"); }
  else if (o.arm === "point") { H(X(6), X(8), 8, k.c); H(X(9), X(10), 8, "s"); }
  else if (o.arm === "carry") { H(X(5), X(7), 10, k.c); P(X(8), 10, "s"); }
  else if (o.arm === "low") { P(X(7), 11, k.c); P(X(8), 12, k.c); P(X(9), 13, "s"); }
  else V(X(6), 8, 11, k.c);
  if (o.arm !== "up" && o.arm !== "point" && o.arm !== "carry" && o.arm !== "low") P(X(6), 12, "s");
  let r = rows(g);
  if (o.boot === "up") r = stamp(r, BOOT, 8, 0);
  if (o.boot === "carry") r = stamp(r, BOOT, 8, 6);
  if (o.boot === "empty") r = stamp(r, BOOT.slice(3), 8, 9);
  return r;
}
const KF = { stand: 6, point: 7, hold: 8, carry: 9, wave: 11, bend: 12, empty: 13 };
const childFrames = (k) => [
  ...W4.map((legs) => child(k, { legs })), child(k, { legs: "tuck", arm: "up" }), child(k, { legs: [-2, 2], arm: "up" }), child(k),
  child(k, { arm: "point" }), child(k, { arm: "up", boot: "up" }), child(k, { legs: [-1, 1], arm: "carry", boot: "carry" }), child(k, { legs: [1, -1], arm: "carry", boot: "carry" }),
  child(k, { arm: "up" }), child(k, { bend: 1, arm: "low" }),
  child(k, { legs: [-1, 1], arm: "carry", boot: "empty" }), child(k, { legs: [1, -1], arm: "carry", boot: "empty" }),
];
const CHILD = Object.fromEntries(Object.entries(KIDS).map(([n, k]) => [n, childFrames(k)]));

// Three small children holding on to one long rope, 44 × 18: 0-3 walk, 4
// jump, 5 slip, 6 stand, 7-8 waving.
function onRope(f) {
  const frames = Object.values(KIDS).map((k, i) => CHILD[["kidA", "kidB", "kidC"][i]][f < 4 ? (f + (i % 2) * 2) % 4 : f === 4 ? 4 : f === 7 && i !== 1 ? KF.wave : f === 8 && i === 1 ? KF.wave : 6]);
  let g = blank(44, 18);
  g = stamp(g, ["D".repeat(44)], 0, 11);
  frames.forEach((fr1, i) => { g = stamp(g, fr1, i * 15, 0); });
  // the rope passes in front of them, through their hands
  return dots(g, Array.from({ length: 44 }, (_, x) => [x, 11, "D"]).concat([[7, 11, "s"], [22, 11, "s"], [37, 11, "s"], [7, 12, "D"], [37, 12, "D"]]));
}
const ROPE = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(onRope);
const RF = { stand: 6, waveA: 7, waveB: 8 };

// A villager, 14 × 22: 0-3 walk, 4 jump, 5 slip, 6 stand, 7-8 wave.
function adult(k, o = {}) {
  const g = grid(14, 22), [P, H, V] = pen(g);
  H(5, 8, 0, k.s); H(4, 9, 1, k.s); H(4, 9, 2, k.s);
  for (let y = 3; y <= 6; y++) H(5, 9, y, "s"); V(4, 3, 5, k.h); P(7, 4, "k"); P(9, 4, "k");
  H(5, 8, 7, k.s);
  for (let y = 8; y <= 15; y++) H(3, 9, y, k.c);
  V(3, 8, 15, k.p);
  const lg = o.legs || [0, 0];
  if (lg === "tuck") { H(4, 8, 16, "L"); H(4, 5, 17, "E"); H(8, 9, 17, "E"); }
  else {
    const [a, b] = lg;
    for (let y = 16; y <= 20; y++) { const t = (y - 16) / 4; H(4 + Math.round(a * t), 5 + Math.round(a * t), y, "L"); H(7 + Math.round(b * t), 8 + Math.round(b * t), y, "L"); }
    H(4 + a, 6 + a, 21, "E"); H(7 + b, 9 + b, 21, "E");
  }
  if (o.arm === "wave") { P(10, 8, k.c); P(11, 7, k.c); P(12, 6, k.c); P(12, 5, "s"); P(o.alt ? 13 : 11, 4, "s"); P(12, 4, "s"); }
  else if (o.arm === "lead") { H(9, 11, 10, k.c); P(12, 10, "s"); H(12, 13, 11, "T"); }
  else { V(9, 9, 13, k.p); P(9, 14, "s"); }
  return rows(g);
}
const adultFrames = (k) => [
  ...W4.map((legs) => adult(k, { legs })), adult(k, { legs: "tuck", arm: "wave" }), adult(k, { legs: [-2, 2], arm: "wave" }), adult(k),
  adult(k, { arm: "wave" }), adult(k, { arm: "wave", alt: 1 }),
];
const AF = { stand: 6, waveA: 7, waveB: 8 };
const VILLAGER = {
  manA: adultFrames({ c: "P", p: "Q", h: "N", s: "R" }), womanB: adultFrames({ c: "C", p: "i", h: "D", s: "Y" }),
};

// The small passenger boat, 50 × 30, facing right (out): a plain hull, a
// white cabin aft, a lamp on a short mast. Frames: 3 × lamp (unlit, lit) by
// who is aboard: nobody, Sint Piter standing, Sint Piter waving. Snow is an
// overlay on the same frames.
const BOAT_AT = [34, 22]; // where the man stands on deck (art: his feet)
function boat(aboard, lit) {
  let g = blank(50, 30);
  if (aboard) g = stamp(g, PITER_ON_FOOT[aboard === 2 ? 6 : 4].slice(0, 22), BOAT_AT[0] - 7, BOAT_AT[1] - 22);
  const c = g.map((r) => [...r]), [P, H, V] = pen(c);
  V(7, 4, 13, "H"); H(6, 8, 2, lit ? "f" : "g"); H(6, 8, 3, lit ? "f" : "g"); H(6, 8, 1, "E");
  H(5, 22, 13, "E"); H(6, 21, 14, "A"); for (let y = 15; y <= 20; y++) H(6, 21, y, "A");
  for (const x of [8, 13, 18]) for (let y = 16; y <= 18; y++) H(x, x + 2, y, lit ? "f" : "g");
  for (let y = 21; y <= 22; y++) H(1, 48, y, "A");
  H(2, 47, 23, "B"); H(2, 46, 24, "B"); H(3, 45, 25, "B"); H(3, 44, 26, "B"); H(4, 42, 27, "I"); H(5, 40, 28, "I");
  H(3, 45, 25, "r"); P(46, 20, "A"); P(47, 20, "A"); P(48, 20, "A"); V(2, 17, 20, "H"); V(30, 19, 20, "H"); H(30, 46, 18, "H"); V(46, 19, 20, "H");
  H(2, 47, 29, "w");
  return rows(c);
}
const BOAT = [0, 1].flatMap((lit) => [0, 1, 2].map((a) => boat(a, lit)));

// The water, a tile 16 × 8, two ripple frames; the quay: stone blocks with
// two bollards and a lamp post, 22 × 30 (0 unlit, 1 lit, 2-3 under snow).
function water(r) {
  const g = grid(16, 8), [P, H] = pen(g);
  for (let y = 3; y <= 7; y++) H(0, 15, y, "w");
  for (let x = r * 4; x < 16; x += 8) { H(x, x + 2, 3, "v"); P((x + 5) % 16, 5, "v"); }
  return rows(g);
}
const WATER = [water(0), water(1)];
function quay(lit, snow) {
  const g = grid(22, 30), [P, H, V] = pen(g);
  H(0, 21, 24, "S"); for (let y = 25; y <= 29; y++) H(0, 21, y, "S"); H(0, 21, 26, "t"); for (let x = 3; x < 22; x += 7) { V(x, 24, 25, "t"); V(x + 3, 27, 29, "t"); }
  for (const x of [9, 18]) { H(x, x + 2, 20, "i"); for (let y = 21; y <= 23; y++) P(x + 1, y, "i"); H(x, x + 2, 23, "i"); }
  V(3, 6, 23, "i"); H(2, 4, 23, "i"); H(1, 5, 2, "i"); for (let y = 3; y <= 5; y++) { P(1, y, "i"); P(5, y, "i"); H(2, 4, y, lit ? "f" : "g"); } H(2, 4, 1, "i");
  if (snow) { H(1, 5, 1, "n"); H(9, 11, 19, "n"); H(18, 20, 19, "n"); H(0, 21, 24, "n"); }
  return rows(g);
}
const QUAY = [quay(0, 0), quay(1, 0), quay(0, 1), quay(1, 1)];

// A boat's lamp in fog is a steady glow; a duck on the water, 11 × 8.
const DUCK = [0, 1].map((k) => {
  const g = grid(11, 8), [P, H] = pen(g);
  H(6, 8, 0, "G"); H(6, 8, 1, "G"); P(7, 1, "k"); H(9, 10, 2, "O"); H(6, 7, 2, "n"); H(1, 7, 3, "T"); H(0, 8, 4, "T"); H(1, 8, 5, "N"); H(2, 7, 6, "N"); H(3, 5, 4, "A");
  H(k ? 1 : 0, k ? 9 : 10, 7, "v");
  return rows(g);
});

// The shop window, 46 × 34: a shelf of boots and shoes, each with a small
// parcel; the child's (red parcel, gold ribbon) in the middle. Frames: 0 its
// boot there, 1 taken; + 2 lit.
const SHOE_A = ["..GFG..", ".GGFGG.", ".PPP...", ".PPPPPP", ".PPPPPP", ".EEEEEE"];
const BOOT_B = [".yPy..", ".PPP..", ".QQQ..", ".QQQ..", ".QQQQQ", ".QQQQQ", ".EEEEE"];
const SHOE_C = [".yYy...", "YYYYY..", "CCCC...", "CCCCCCC", "CCCCCCC", "EEEEEEE"];
function shop(taken, lit) {
  const g = grid(46, 34), [P, H, V] = pen(g);
  H(0, 45, 0, "H"); H(0, 45, 1, "H");
  for (let x = 0; x < 46; x++) { P(x, 2, x % 6 < 3 ? "q" : "Z"); P(x, 3, x % 6 < 3 ? "q" : "Z"); P(x, 4, x % 6 < 3 ? "q" : "Z"); if (x % 6 < 3) P(x, 5, "q"); }
  for (let y = 6; y <= 33; y++) { H(1, 2, y, "H"); H(43, 44, y, "H"); }
  for (let y = 6; y <= 26; y++) H(3, 42, y, lit ? "f" : "g");
  H(3, 42, 6, "H"); H(3, 42, 27, "H"); H(3, 42, 28, "T"); for (let y = 29; y <= 33; y++) H(3, 42, y, "X"); H(3, 42, 31, "x");
  let r = rows(g);
  r = stamp(r, SHOE_A, 4, 21); r = stamp(r, BOOT_B, 13, 20);
  r = stamp(r, SHOE_C, 32, 21);
  if (!taken) r = stamp(r, ["..rFr..", ".rrFrr.", ".rrFrr.", ".FFFFF.", ".TTTT..", "..TTT..", "..TTT..", "..TTTTT", "..TTTTT", "..EEEEE"], 22, 17);
  return r;
}
const SHOP = [shop(0, 0), shop(1, 0), shop(0, 1), shop(1, 1)];

// The school front, 40 × 38: a brick gable, a wide window, a double door.
// Frames: 0 door shut, nobody at the window; 1 children at the window; 2 the
// door open with children; 3 open, nobody. + 4 lit.
const FACE = [".NNN.", "NsssN", ".sksk", ".sss.", "CCCCC"];
function school(open, faces, lit) {
  const g = grid(40, 38), [P, H, V] = pen(g);
  for (let y = 0; y <= 8; y++) { const w = 3 + y * 2; H(20 - w, 19 + w, y, "H"); }
  for (let y = 9; y <= 37; y++) { H(2, 37, y, "X"); if (y % 3 === 0) for (let x = 4 + (y % 2) * 2; x < 36; x += 5) P(x, y, "x"); }
  H(17, 22, 4, "Z"); H(17, 22, 5, lit ? "f" : "g"); H(17, 22, 6, lit ? "f" : "g"); H(17, 22, 7, "Z");
  H(4, 23, 16, "Z"); for (let y = 17; y <= 27; y++) { H(4, 23, y, "Z"); H(5, 22, y, lit ? "f" : "g"); } V(13, 17, 27, "Z"); H(4, 23, 28, "Z");
  H(25, 36, 17, "Z"); for (let y = 18; y <= 36; y++) { P(25, y, "Z"); P(36, y, "Z"); H(26, 35, y, open ? "i" : "q"); }
  if (!open) { V(30, 18, 36, "H"); P(29, 28, "F"); P(32, 28, "F"); } else { V(26, 18, 36, "q"); V(27, 18, 36, "q"); V(34, 18, 36, "q"); V(35, 18, 36, "q"); }
  H(1, 38, 37, "S");
  let r = rows(g);
  if (faces) { r = stamp(r, FACE, 6, 23); r = stamp(r, FACE.map((x) => x.replace(/N/g, "D").replace(/C/g, "G")), 15, 23); }
  return r;
}
const SCHOOL = [0, 1].flatMap((lit) => [school(0, 0, lit), school(0, 1, lit), school(1, 1, lit), school(1, 0, lit)]);

// The stable, 46 × 36: a roof on two posts, a lit wooden back wall (so the
// black horse stands out), straw on the floor, a hay rack. 0 the lamp out, 1 lit.
function stable(lit) {
  const g = grid(46, 36), [P, H, V] = pen(g);
  for (let y = 0; y <= 4; y++) H(8 - y * 2, 37 + y * 2, y, y % 2 ? "x" : "X");
  H(0, 45, 5, "H");
  for (let y = 6; y <= 33; y++) { H(3, 42, y, "J"); for (let x = 8; x < 43; x += 7) P(x, y, "m"); }
  for (let y = 6; y <= 35; y++) { H(1, 3, y, "H"); H(42, 44, y, "H"); }
  H(32, 41, 17, "H"); H(33, 40, 25, "H"); for (let x = 33; x <= 41; x += 3) V(x, 17, 25, "H"); for (let y = 19; y <= 23; y += 2) H(34, 39, y, "y");
  H(4, 41, 34, "D"); H(4, 41, 35, "D"); for (let x = 5; x < 42; x += 4) { P(x, 33, "D"); P(x + 1, 35, "y"); }
  V(8, 6, 8, "E"); H(7, 9, 9, "E"); H(7, 9, 10, lit ? "f" : "g"); H(7, 9, 11, lit ? "f" : "g"); H(7, 9, 12, "E");
  return rows(g);
}
const STABLE = [stable(0), stable(1)];

// The doorstep, 44 × 34: a house wall with a window and its door; beside
// the door the shoe (a boot with spice nuts), then the sack. Frames: door
// (shut, open) × what stands there (nothing, the boot and nuts, with the
// sack) + 6 lit (the window).
const SACK = ["...mm....", "..J..J...", "...mm....", "..JJJJJ..", ".JJJJJJJ.", "JJJJmJJJJ", "JJJJJJJJJ", "JJmJJJJJJ", "JJJJJJmJJ", ".JJJJJJJ."];
const STEP_BOOT = ["TTTT....", "DDDD....", ".TTT....", ".TTT....", ".TTTTT..", ".TTTTTTT", ".TTTTTTT", ".EEEEEEE"];
function door(open, items, lit) {
  const g = grid(44, 34), [P, H, V] = pen(g);
  for (let y = 0; y <= 33; y++) { H(0, 21, y, "X"); if (y % 3 === 0) for (let x = (y % 2) * 2; x < 21; x += 5) P(x, y, "x"); }
  H(0, 21, 0, "H"); H(0, 21, 1, "H");
  H(2, 8, 9, "Z"); for (let y = 10; y <= 17; y++) { P(2, y, "Z"); P(8, y, "Z"); H(3, 7, y, lit ? "f" : "g"); } V(5, 10, 17, "Z"); H(2, 8, 18, "Z");
  H(10, 20, 8, "Z"); for (let y = 9; y <= 31; y++) { P(10, y, "Z"); P(20, y, "Z"); H(11, 19, y, open ? (lit ? "f" : "i") : "q"); }
  if (!open) { H(13, 17, 12, "g"); H(13, 17, 13, "g"); P(18, 21, "F"); } else V(11, 9, 31, "q");
  H(9, 23, 32, "S"); H(8, 25, 33, "t");
  let r = rows(g);
  if (items >= 1) { r = stamp(r, STEP_BOOT, 22, 26); r = stamp(r, ["..pp.", "pp.pp", "pp.pp"], 30, 31); }
  if (items >= 2) r = stamp(r, SACK, 35, 24);
  return r;
}
const DOOR = [0, 1].flatMap((lit) => [0, 1].flatMap((open) => [0, 1, 2].map((items) => door(open, items, lit))));
const doorFrame = (open, items, lit) => (lit ? 6 : 0) + open * 3 + items;

// A balloon on its string with a name card (a blank card: no writing), 7 × 17.
const balloon = (c) => [".ccccc.", "cnccccc", "cnccccc", "ccccccc", ".ccccc.", "..ccc..", "...c...", "...k...", "..k....", "..k....", "...k...", "...k...", ".nnnnn.", ".nnnnn."].map((r) => r.replace(/c/g, c));
const BALLOONS = ["r", "Y", "G", "P", "C"].map(balloon);

const art = (frames, o = {}) => ({ frames, pal: SP_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const faceShades = (frames, at) => over(shadesOn(frames, (f, i) => at(f, i)));
const ART = {
  horse: art(HORSE, { pal: HORSE_PAL }), horseSnow: over(snowTop(HORSE, { rel: true, maxRow: 9 })), blanket: art(BLANKET),
  rider: art(RIDER), riderWind: art(RIDER_WIND), riderSnow: over(snowTop(RIDER, { maxRow: 14, skip: "j" })),
  piter: art(PITER_ON_FOOT), piterSnow: over(snowTop(PITER_ON_FOOT, { rel: true, maxRow: 9, skip: "j" })),
  ...Object.fromEntries(Object.entries(CHILD).flatMap(([k, f]) => [
    [k, art(f)], [`${k}Snow`, over(snowTop(f, { rel: true, maxRow: 2, skip: "rF" }))], [`${k}Shades`, faceShades(f, (fr1, i) => (i === KF.bend ? [5, 5, 9] : [3, 5, 9]))],
  ])),
  rope: art(ROPE), ropeSnow: over(snowTop(ROPE, { rel: true, maxRow: 2, skip: "D" })),
  ropeShades: over(shadesOn(ROPE, () => null).map((f) => { const g = f.map((r) => [...r]); for (const x of [6, 21, 36]) for (let dx = 0; dx < 5; dx++) g[4][x + dx] = "k"; return out(g); })),
  ...Object.fromEntries(Object.entries(VILLAGER).flatMap(([k, f]) => [
    [k, art(f)], [`${k}Snow`, over(snowTop(f, { rel: true, maxRow: 2 }))], [`${k}Shades`, faceShades(f, () => [4, 6, 10])],
  ])),
  boat: art(BOAT), boatSnow: over(snowTop(BOAT, { rel: true, maxRow: 20, skip: "wHFr" })),
  water: art(WATER, { ring: false }), quay: art(QUAY), duck: art(DUCK), shop: art(SHOP), school: art(SCHOOL), stable: art(STABLE), door: art(DOOR),
  ...Object.fromEntries(BALLOONS.map((f, i) => [`balloon${i}`, art([f])])),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SCENES = ["stable", "quay", "school", "ride", "window", "balloons", "farewell", "shoe"];
const DAY_OF = ["stable", "quay", "school", "balloons", "farewell", "shoe"];
// the two days before, by the six cells of the day: [opener, scene] (they
// take turns); the 19th's morning is the school, the 20th's the ride
const LEAD_OF = [[null, "stable"], [null, "stable"], null, ["ride", "window"], ["window", "ride"], [null, "window"]];
function plan(ctx, st = {}) {
  const c = cell(ctx), f = ctx.family, wind = windOf(ctx);
  let opener = null, scene;
  if (ctx.part === "lead") [opener, scene] = c === 2 ? [null, ctx.dayIndex ? "ride" : "school"] : LEAD_OF[c];
  else if (DAY_OF[c] === "balloons") [opener, scene] = [st.balloons ? null : "balloons", "ride"];
  else scene = DAY_OF[c];
  return {
    scene, opener,
    rain: f === "rain" || f === "storm", snow: f === "snow", fog: f === "fog",
    windy: wind >= 2, hurry: WILD(f), lit: lampsLit(ctx),
    breath: ctx.band === "freezing" || ctx.band === "cold", slip: !!LOOKS.of(ctx).slip,
  };
}

// ---- the scene's card and its places
const NEED = { stable: [130, 72], quay: [200, 64], school: [150, 80], ride: [160, 64], window: [160, 72], balloons: [160, 80], farewell: [240, 64], shoe: [150, 72] };
function sceneCard(run, scene, st) {
  const cards = DECOR.forPass(run.owner), own = ownCard(run), [need, room] = NEED[scene];
  const wide = scene === "farewell" || scene === "quay";
  // the quay needs the widest card; an empty spot first (blankFirst)
  const widest = () => blankFirst(cards.filter((c) => c.width >= need && c.room >= room && c.el !== own && c.top < innerHeight * 0.8).sort((a, b) => b.width - a.width || a.top - b.top), { w: need, up: room })[0];
  const pick = (o) => (wide && widest()) || pickCard(cards, need, { room, own, ...o }) || pickCard(cards, Math.min(need, 130), { room, own });
  return pick({ avoid: st.last ? [st.last] : [] }) || pick({});
}
// u: px from the card's end the scene enters at (s: 1 from the left)
const at = (X, u) => (X.s > 0 ? X.card.l + u : X.card.r - u);
function deco(X, id, sp, u, data, draw, o = {}) {
  const { run, card, s } = X, cx = s > 0 ? u : card.width - u;
  const d = run.decorate({ id, zone: "centre-top", at: cx / card.width, inset: 2, sink: 2, w: o.w || sp.w, h: sp.h, pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, data, draw, ...(o.slide === false ? { slide: false } : {}) });
  X.decos.push(d);
  return d;
}
// u of a decoration's middle where the core put it (it may have slid)
const decoU = (X, d, u) => { const b = firstBox(d); return b ? (X.s > 0 ? b.x + b.w / 2 - X.card.l : X.card.r - b.x - b.w / 2) : u; };
// a picture drawn mirrored when the scene enters from the right
const pic = (X, sp, f) => frameHtml(sp, f, 0, 0, { flip: X.s < 0 });
// px from a picture's far edge to art column ax (ringed, 2×), in u
const artU = (sp, ax) => (ax + 1) * 2 + 1 - sp.w / 2;

// ---- the figures
const speedOf = (X, v) => v * (X.P.hurry ? LOOKS.HURRY : 1);
function breathe(X, el, mouth) { if (X.P.breath) follow(X.run, el, breather(X.run, mouth, { every: 1300 }), 150); }
// a walker on foot: the card's looks on it (an umbrella, snow, shades, glow, breath)
function walker(X, kind, name = kind, speed = 46) {
  const { C, S, run, look } = X, kid = kind in CHILD, rope = kind === "rope";
  const a = C.actor(S[kind], name, {
    speed: speedOf(X, speed), cycle: 520 / (X.P.hurry ? LOOKS.HURRY : 1),
    dress: (el) => LOOKS.dress(run, el, look, {
      umbrella: rope ? [12, -18] : [6, -14], strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] },
      glow: rope ? 90 : kid ? 50 : 60, mouth: kid ? [8, 10] : [10, 11],
    }),
  });
  return a;
}
const HORSE_ACTOR = { name: "horse" }; // data-sf-actor: the live self-test looks for it
// The black horse, and on it Sint Piter (PITER): the blanket in rain, snow
// on its back, its breath in the cold. It never carries an umbrella.
function mount(X, name = HORSE_ACTOR.name) {
  const { C, S, run, P, look } = X;
  const a = C.actor(S.horse, name, {
    speed: speedOf(X, 40), cycle: 640 / (P.hurry ? LOOKS.HURRY : 1),
    dress: (el) => {
      if (P.rain) run.wear(el, S.blanket, null, null, "blanket");
      if (P.snow) run.wear(el, S.horseSnow, null, null, "snow");
      if (PITER) {
        run.wear(el, P.windy ? S.riderWind : S.rider, null, null, "rider");
        if (P.snow) run.wear(el, S.riderSnow, null, null, "snow-rider");
      }
      if (look.glow) run.glow(el, 90, S.horse.w / 2, S.horse.h / 2);
      breathe(X, el, [34, 28]);
    },
  });
  return a;
}
// he gets down: the rider's pictures come off the horse; → the man on foot
function dismount(X, h, x) {
  for (const k of ["rider", "snow-rider"]) propDrop(h, k);
  h.strips = h.el.querySelectorAll("img.st");
  const { C, S, run, P } = X;
  const m = C.actor(S.piter, "piter", { speed: speedOf(X, 36), cycle: 600, dress: (el) => { if (P.snow) run.wear(el, S.piterSnow, null, null, "snow"); } });
  C.place(m, x, X.L.y, X.s); C.pose(m, 4, X.s);
  return m;
}
function remount(X, h, m) {
  m.el.remove();
  const { S, run, P } = X;
  run.wear(h.el, P.windy ? S.riderWind : S.rider, null, null, "rider");
  if (P.snow) run.wear(h.el, S.riderSnow, null, null, "snow-rider");
  h.strips = h.el.querySelectorAll("img.st");
}
const hold = (X, a, f, ms, d) => $(X.C.hold([[a, f, d]], ms, 300));
const walkTo = (X, a, x) => $(walkRoute(X.C, [X.L], { a, g: 0 }, 0, x, { slip: () => X.slip && !(X.slip = false) }));
const arrive = (X, a, x, d = X.s) => $(X.C.drop(a, X.L, x, d));
const later = (X, ms, f) => X.C.wait(ms).then((ok) => ok && f());

// ---- the scenes
function scene(X0, act) {
  const { run, card, s } = X0, L = cardLeg(card, s, 8);
  return castPass(run, { side: s, legs: [L], stand: 6 }, async (C) => {
    const X = { ...X0, C, L, slip: X0.P.slip };
    await act(X);
  });
}
const PLAY = {
  // the horse in its stable, warm light behind it; it lowers its head to the straw
  stable: (X0) => scene(X0, async (X) => {
    const { C, S, P, run, s } = X, T = S.stable, u = Math.max(T.w / 2 + 6, X.card.width * 0.5);
    const st = deco(X, "sp-stable", T, u, { f: P.lit ? 1 : 0 }, (box) => {
      box.el.innerHTML = (box.data.f ? steadyGlowHtml(56, s > 0 ? 18 : T.w - 18, 22, { opacity: 0.55 }) : "") + pic(X, T, box.data.f);
    });
    const uc = decoU(X, st, u);
    const h = C.actor(S.horse, HORSE_ACTOR.name, { dress: (el) => { if (P.rain) run.wear(el, S.blanket, null, null, "blanket"); breathe(X, el, [34, 28]); } });
    C.place(h, at(X, uc - 4), X.L.y - 1, s); C.pose(h, 4, s);
    await $(C.move(h.el, [{ ...C.at(h, h.x, h.y), opacity: 0 }, { ...C.at(h, h.x, h.y), opacity: 1 }], 900));
    await hold(X, h, 4, 2500, s);
    await hold(X, h, 6, 3200, s);
    nod(run, h);
    await hold(X, h, 4, 2200, s);
    await hold(X, h, 6, 3200, s);
    await hold(X, h, 4, 1800, s);
    return $(C.move(h.el, [{ ...C.at(h, h.x, h.y), opacity: 1 }, { ...C.at(h, h.x, h.y), opacity: 0 }], 900));
  }),
  // the empty quay, the show's own: the water, the stones, a duck swimming by
  quay: (X0) => scene(X0, async (X) => {
    const { C, S, P, L, s } = X, W = X.card.width, ww = Math.round(W * 0.55);
    quayScene(X, W - ww, ww);
    const d = C.actor(S.duck, "duck", { speed: 20 });
    const x0 = at(X, W - ww + 16), x1 = at(X, W - 18);
    C.place(d, x0, L.y, s); C.cycle(d, 0, 2, P.windy ? 500 : 1000, s);
    await $(C.move(d.el, [{ ...C.at(d, x0, L.y), opacity: 0 }, { ...C.at(d, x0 + s * 20, L.y), opacity: 1, offset: 0.12 }, { ...C.at(d, x1, L.y), opacity: 1 }], 9000));
    d.x = x1;
    C.cycle(d, 0, 2, 1000, -s);
    const x2 = at(X, W - ww * 0.6);
    await $(C.move(d.el, [C.at(d, x1, L.y), C.at(d, x2, L.y)], 5000));
    return $(C.move(d.el, [{ ...C.at(d, x2, L.y), opacity: 1 }, { ...C.at(d, x2, L.y), opacity: 0 }], 900));
  }),
  // he rides through the village over the cards, the children beside him:
  // one ahead of the horse, one behind, together from card to card
  ride: (X0) => {
    const { run, s } = X0, cards = DECOR.forPass(run.owner);
    const found = routeVia(run, { cards, side: s, room: 66, max: 3 }) || [];
    const wide = found.filter((L) => Math.abs(L.x1 - L.x0) >= 150).slice(0, 2);
    const legs = wide.length ? wide : [cardLeg(X0.card, s, 8)];
    return castPass(run, { side: s, legs, stand: 6 }, async (C) => {
      const X = { ...X0, C, L: legs[0], slip: X0.P.slip };
      const h = mount(X), kids = ["kidA", "kidB"].map((k) => walker(X, k, "child", 40));
      const group = [[h, 0], [kids[0], 44], [kids[1], -46], ...(PITER ? [] : [[walker(X, "womanB", "villager", 40), 74]])];
      // where each stands with the horse u px along leg L
      const spot = (L, u, off) => onLeg(L, L.x0 + legDir(L) * (u + off));
      const go = (L, u) => $(Promise.all(group.map(([a, off]) => C.walk(a, L, spot(L, u, off), h.speed))));
      for (let k = 0; k < legs.length; k++) {
        const L = legs[k], len = Math.abs(L.x1 - L.x0), d = legDir(L), u0 = 54, u1 = Math.max(u0, len - 80);
        if (!k) await $(Promise.all(group.map(([a, off], i) => later(X, i * 200, () => C.drop(a, L, spot(L, u0, off), d)))));
        else {
          await $(Promise.all(group.map(([a, off]) => C.jump(a, spot(L, u0, off), L.y, 30 + Math.abs(spot(L, u0, off) - a.x) * 0.15))));
          group.forEach(([a]) => { C.land(a, L); C.pose(a, 6, d); });
        }
        if (!k) {
          // on the way the horse stops: he raises his hand and the children wave
          await go(L, (u0 + u1) / 2);
          await $(C.hold([[h, 7, d], ...kids.map((a) => [a, [KF.wave, KF.stand], d])], 2200, 450));
          C.pose(h, 4, d);
        }
        await go(L, u1);
      }
      const d = legDir(legs[legs.length - 1]);
      await $(Promise.all(group.map(([a]) => routeStepOut({ C, L: legs[legs.length - 1] }, a, d, 24))));
    });
  },
  // a child finds its own boot, with a present in it, among the others in a shop window
  window: (X0) => scene(X0, async (X) => {
    const { C, S, P, run, s, L } = X, W = S.shop, u = Math.min(X.card.width - W.w / 2 - 4, Math.max(W.w / 2 + 70, X.card.width * 0.62));
    const f = P.lit ? 2 : 0;
    const shp = deco(X, "sp-window", W, u, { f }, (box) => {
      box.el.innerHTML = (box.data.f >= 2 ? steadyGlowHtml(W.w, W.w / 2, 30, { opacity: 0.4 }) : "") + pic(X, W, box.data.f);
    });
    const uc = decoU(X, shp, u), ub = uc + artU(W, 24.5);
    const kid = walker(X, "kidA", "child", 46), mum = walker(X, "womanB", "villager", 40);
    await arrive(X, mum, at(X, 14));
    await arrive(X, kid, at(X, 32));
    await Promise.all([walkTo(X, kid, at(X, ub - 14)), later(X, 300, () => walkTo(X, mum, at(X, Math.max(16, uc - W.w / 2 - 16))))]);
    await hold(X, kid, KF.stand, 900, s);
    await hold(X, kid, KF.point, 1200, s);
    await $(C.jump(kid, kid.x, L.y, 12, 4, 420));
    setDecor(shp, "f", f + 1);
    await hold(X, kid, KF.hold, 1800, s);
    nod(run, mum);
    await $(C.hold([[kid, KF.hold, -s], [mum, [AF.waveA, AF.waveB], s]], 1500, 420));
    kid.carry = KF.carry;
    await $(Promise.all([routeStepOut(X, kid, -s, 60), later(X, 500, () => routeStepOut(X, mum, -s, 30))]));
    await $(C.wait(600));
    setDecor(shp, "f", f);
    return $(C.wait(600));
  }),
  // a classroom visit: the horse waits at the school door while he is inside
  school: (X0) => scene(X0, async (X) => {
    const { C, S, P, run, s, L } = X, W = S.school, u = Math.min(X.card.width - W.w / 2 - 4, Math.max(W.w / 2 + 70, X.card.width * 0.66));
    const base = P.lit ? 4 : 0;
    const sch = deco(X, "sp-school", W, u, { f: base }, (box) => {
      box.el.innerHTML = (box.data.f >= 4 ? steadyGlowHtml(W.w, W.w / 2, 44, { opacity: 0.4 }) : "") + pic(X, W, box.data.f);
    });
    const uc = decoU(X, sch, u), door = uc + artU(W, 30.5);
    const h = mount(X), leader = PITER ? null : walker(X, "womanB", "villager", 38);
    const stop = Math.max(34, uc - W.w / 2 - 18);
    await arrive(X, h, at(X, 34));
    if (leader) await arrive(X, leader, at(X, 60));
    await $(Promise.all([C.walk(h, L, at(X, stop)), ...(leader ? [C.walk(leader, L, at(X, stop + 30))] : [])]));
    setDecor(sch, "f", base + 1);
    if (PITER) {
      const m = dismount(X, h, at(X, stop + 6));
      await $(C.wait(600));
      await $(C.walk(m, L, at(X, door)));
      setDecor(sch, "f", base + 2);
      await $(C.wait(500));
      await $(C.move(m.el, [{ ...C.at(m, m.x, m.y), opacity: 1 }, { ...C.at(m, m.x, m.y), opacity: 0 }], 600));
      setDecor(sch, "f", base + 1);
      await hold(X, h, 4, 1500, s);
      await hold(X, h, 6, 2000, s);
      await hold(X, h, 4, 1500, s);
      setDecor(sch, "f", base + 2);
      C.pose(m, -1, -s);
      await $(C.move(m.el, [{ ...C.at(m, m.x, m.y), opacity: 0 }, { ...C.at(m, m.x, m.y), opacity: 1 }], 500));
      await $(C.walk(m, L, at(X, stop + 6)));
      setDecor(sch, "f", base + 1);
      remount(X, h, m);
      await hold(X, h, 7, 1600, s);
    } else {
      await hold(X, h, 4, 2500, s);
      setDecor(sch, "f", base + 2);
      await hold(X, h, 6, 2500, s);
      await hold(X, h, 4, 1500, s);
    }
    await $(Promise.all([routeStepOut(X, h, -s, stop + 10), ...(leader ? [later(X, 300, () => routeStepOut(X, leader, -s, stop))] : [])]));
    setDecor(sch, "f", base);
    return $(C.wait(500));
  }),
  // by day, one small beat: two children let their balloons go, each with a name card
  balloons: (X0) => scene(X0, async (X) => {
    const { C, S, P, run, s, L } = X, mid = X.card.width * 0.5;
    const kids = [walker(X, "kidB", "child", 50), walker(X, "kidC", "child", 50)];
    // they come in with them in their hands
    const held = kids.flatMap((k, i) => [0, 1].map((n) => run.wear(k.el, S[`balloon${i * 2 + n}`], 16 + n * 12, -32 + n * 5, "balloon")));
    await arrive(X, kids[0], at(X, 16));
    await arrive(X, kids[1], at(X, 46));
    await $(Promise.all([C.walk(kids[0], L, at(X, mid - 30)), C.walk(kids[1], L, at(X, mid + 24))]));
    kids.forEach((k) => C.pose(k, KF.wave, s));
    await $(C.wait(1600));
    diaryMark(X.D, "balloons");
    // let go: up and, in a wind, away sideways
    for (const b of held) b.remove();
    const drift = P.windy ? 150 : 34;
    const up = [0, 1, 2, 3, 4].map((n) => later(X, n * 220, async () => {
      const k = kids[n % 2], from = { x: k.x + s * (8 + n * 3), y: k.y - 24 }, to = { x: from.x + s * (drift + n * 12 - 24), y: from.y - 80 - n * 6 };
      const el = await C.toss(S[`balloon${n}`], 0, from, to, 0, P.windy ? 3200 : 4600, { keep: true });
      if (!el) return;
      // off into the distance
      run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 900, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
    }));
    await $(C.hold(kids.map((k) => [k, [KF.wave, KF.stand], s]), 3600, 500));
    await Promise.all(up);
    return $(Promise.all([routeStepOut(X, kids[0], -s, 30), later(X, 300, () => routeStepOut(X, kids[1], -s, 40))]));
  }),
  // dusk: the village walks with him to the quay; the small children hold on
  // to one long rope; he steps aboard and they wave as the boat leaves
  farewell: (X0) => scene(X0, async (X) => {
    const { C, S, P, run, s, L } = X, W = X.card.width, B = S.boat;
    const ww = Math.min(Math.max(B.w + 30, Math.round(W * 0.42)), B.w + 90), edge = W - ww;
    quayScene(X, edge, ww);
    const lit = P.lit ? 3 : 0;
    const boatAt = C.actor(B, "boat", { dress: (el) => {
      if (P.snow) run.wear(el, S.boatSnow, null, null, "snow");
      if (P.lit || P.fog) run.glow(el, P.fog ? 74 : 34, s > 0 ? 16 : B.w - 16, 8);
    } });
    const ub = edge + B.w / 2 + 2;
    C.place(boatAt, at(X, ub), L.y, s); C.pose(boatAt, lit, s);
    const rock = run.fx(boatAt.el.sq, [0, P.windy ? 3 : 1, 0, P.windy ? -3 : -1, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: P.windy ? 1100 : 2400, iterations: Infinity });
    await $(C.move(boatAt.el, [{ ...C.at(boatAt, boatAt.x, boatAt.y), opacity: 0 }, { ...C.at(boatAt, boatAt.x, boatAt.y), opacity: 1 }], 800));
    const narrow = edge < 190;
    const h = mount(X), rope = walker(X, "rope", "kids", 36);
    const man = narrow ? null : walker(X, "manA", "villager", 36), lead = PITER ? null : walker(X, "womanB", "villager", 36);
    const hx = edge - h.w / 2 - 2, rx = Math.max(rope.w / 2 - 6, hx - (h.w + rope.w) / 2 + 2);
    await arrive(X, h, at(X, Math.max(34, Math.min(hx, rope.w + 30))));
    await arrive(X, rope, at(X, 20));
    if (man) await arrive(X, man, at(X, 10));
    if (lead) await arrive(X, lead, at(X, 56));
    await $(Promise.all([
      C.walk(h, L, at(X, hx)), later(X, 300, () => C.walk(rope, L, at(X, rx))),
      ...(man ? [later(X, 700, () => C.walk(man, L, at(X, Math.max(14, rx - rope.w / 2 - 8))))] : []),
      ...(lead ? [C.walk(lead, L, at(X, edge - 6))] : []),
    ]));
    await $(C.wait(500));
    if (PITER) {
      const m = dismount(X, h, at(X, hx + 6));
      await $(C.wait(500));
      const deck = ub - B.w / 2 + (BOAT_AT[0] + 1) * 2 + 1;
      await $(C.walk(m, L, at(X, edge - 4)));
      await $(C.jump(m, at(X, deck), L.y - (B.h - (BOAT_AT[1] + 1) * 2), 22, 5, 800));
      m.el.remove();
      C.pose(boatAt, lit + 1, s);
    }
    // the horse steps back, the children come to the water's edge
    const hb = Math.max(h.w / 2 - 6, rx - rope.w / 2 - (man ? 52 : 20));
    await $(Promise.all([
      C.walk(h, L, at(X, narrow ? 30 : hb)).then((ok) => ok && (C.pose(h, 4, s), true)),
      later(X, 400, () => C.walk(rope, L, at(X, edge - rope.w / 2 + 2))),
    ]));
    if (PITER) C.pose(boatAt, lit + 2, s);
    const wave = [[rope, [RF.waveA, RF.waveB], s], ...(man ? [[man, [AF.waveA, AF.waveB], s]] : []), ...(lead ? [[lead, [AF.waveA, AF.waveB], s]] : [])];
    await $(C.hold(wave, 2000, 450));
    // the boat leaves in the fading light, the village still waving
    rock.cancel();
    const from = C.at(boatAt, boatAt.x, boatAt.y), ux = W + 6, to = C.at(boatAt, at(X, ux), boatAt.y);
    const far = P.fog ? 0.35 : 1;
    await $(Promise.all([
      C.move(boatAt.el, [{ ...from, opacity: 1 }, { ...C.at(boatAt, at(X, (ub + ux) / 2), boatAt.y), opacity: 0.8 * far, offset: 0.55 }, { ...to, opacity: 0 }], 7500, "ease-in"),
      C.hold(wave, 8000, 450),
    ]));
    return $(Promise.all([
      routeStepOut(X, rope, -s, 40), later(X, 700, () => routeStepOut(X, h, -s, 40)),
      ...(man ? [later(X, 300, () => routeStepOut(X, man, -s, 30))] : []), ...(lead ? [later(X, 900, () => routeStepOut(X, lead, -s, 30))] : []),
    ]));
  }),
  // night: a child sets a boot out with spice nuts and goes in; a plain sack
  // stands by the door; the child comes out and finds it (nobody is seen)
  shoe: (X0) => scene(X0, async (X) => {
    const { C, S, P, run, s } = X, D = S.door, u = Math.min(X.card.width - D.w / 2 - 4, Math.max(D.w / 2 + 40, X.card.width * 0.6));
    const lit = P.lit;
    const step = deco(X, "sp-door", D, u, { open: 0, items: 0 }, (box) => {
      box.el.innerHTML = (lit ? steadyGlowHtml(46, s > 0 ? 12 : D.w - 12, 28, { opacity: 0.5 }) : "") + pic(X, D, doorFrame(box.data.open, box.data.items, lit ? 1 : 0));
    });
    const set = (k, v) => setDecor(step, k, v);
    const uc = decoU(X, step, u), udoor = uc + artU(D, 15), ushoe = uc + artU(D, 27);
    const kid = walker(X, "kidC", "child", 44);
    await arrive(X, kid, at(X, 14));
    kid.carry = KF.empty;
    await walkTo(X, kid, at(X, ushoe - 16));
    await hold(X, kid, KF.bend, 900, s);
    set("items", 1);
    kid.carry = null;
    await hold(X, kid, KF.stand, 1100, s);
    await walkTo(X, kid, at(X, udoor));
    set("open", 1);
    await $(C.wait(300));
    await $(C.move(kid.el, [{ ...C.at(kid, kid.x, kid.y), opacity: 1 }, { ...C.at(kid, kid.x, kid.y), opacity: 0 }], 500));
    set("open", 0);
    await $(C.wait(1800));
    set("items", 2);
    await $(C.wait(1500));
    set("open", 1);
    C.pose(kid, KF.stand, s);
    await $(C.move(kid.el, [{ ...C.at(kid, kid.x, kid.y), opacity: 0 }, { ...C.at(kid, kid.x, kid.y), opacity: 1 }], 500));
    set("open", 0);
    await $(C.jump(kid, at(X, uc + artU(D, 33)), X.L.y, 18, 4, 650));
    await hold(X, kid, [KF.wave, KF.stand], 2400, -s);
    await hold(X, kid, KF.bend, 1400, s);
    await hold(X, kid, KF.wave, 1200, -s);
    return $(routeStepOut(X, kid, -s, 40));
  }),
};
// The water along the card from u = edge, the quay stones with a post at its edge.
function quayScene(X, edge, ww) {
  const { S, P, s } = X, Q = S.quay;
  deco(X, "sp-water", S.water, edge + ww / 2, {}, (box) => {
    box.el.innerHTML = tilesHtml(S.water, 0, ww, 0, 0);
    cycleTiles(box.el.firstChild, S.water, 0, 2, P.windy ? 700 : 1400);
  }, { w: ww, slide: false });
  const f = (P.lit ? 1 : 0) + (P.snow ? 2 : 0);
  deco(X, "sp-quay", Q, edge - Q.w / 2 + 8, {}, (box) => {
    box.el.innerHTML = (P.lit ? steadyGlowHtml(P.fog ? 46 : 30, s > 0 ? 9 : Q.w - 9, 9, { opacity: 0.55 }) : "") + pic(X, Q, f);
  }, { slide: false });
}
// No card to play on: the horse (with its rider) walks along the bottom.
function stroll(X0) {
  const { run, side, P } = X0;
  return castPass(run, { side, legs: null }, async (C) => {
    const X = { ...X0, C };
    const h = P.scene === "window" || P.scene === "shoe" ? walker(X, "kidA", "child", 46) : P.scene === "quay" ? C.actor(X.S.duck, "duck") : mount(X);
    await C.stroll(h, side, 12000);
  });
}

// ---- one sequence: one scene on one card
async function show(run, ctx) {
  const S = sprites(), D = diaryOf(run, "sintPiter"), st = run.sp || (run.sp = { seq: 0, last: null });
  const side = st.seq % 2 ? -1 : 1, P0 = plan(ctx, D.st);
  const key = P0.opener && (st.seq % 2 === 0 || P0.opener === "balloons") ? P0.opener : P0.scene, P = { ...P0, scene: key };
  st.seq++;
  const X0 = { run, S, ctx, P, D, side, s: side, look: LOOKS.of(ctx), decos: [] };
  if (!(await run.settle(1500))) return;
  const card = sceneCard(run, P.scene, st);
  if (!card) { await stroll(X0); return run.sleep(1200); }
  st.last = card.el;
  try {
    await PLAY[P.scene]({ ...X0, card });
    await run.sleep(1200);
  } finally {
    for (const d of X0.decos) if (d && !d.dead) DECOR.retire(d);
  }
}

defineSeason({
  id: "sint-piter-nl",
  name: "Sint Piter",
  aka: ["Sint Piterfeest", "Sint-Piter"],
  since: "0.3.4",
  cultures: ["netherlands"],
  date: DATE.fixed(2, 21),
  region: "Friesland",
  parts: { lead: { days: 2 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dusk" },
    actor: { name: "the horse", select: '[data-sf-actor="horse"]' },
    decor: { name: "the water at the quay", id: "sp-water", min: 1 },
  },
  internals: {
    ART, sprites, PITER, HORSE, RIDER, RIDER_WIND, BLANKET, PITER_ON_FOOT, CHILD, KF, ROPE, RF, VILLAGER, AF, BOAT, BOAT_AT, WATER, QUAY, DUCK,
    SHOP, SCHOOL, STABLE, DOOR, BALLOONS, SCENES, DAY_OF, LEAD_OF, NEED, PLAY, plan,
  },
});

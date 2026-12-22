// pfingsten-de: Pfingsten, the young birch with coloured ribbons beside a front door (lead-up Saturday: birches carried home and ribbons tied on, then at night a young man stands the birch by the door; Whit Sunday: the birches stand, she finds hers, people walk and sit on the grass, a garlanded ox is led by; Whit Monday: the birches stand on and the Pfingstl, a boy covered in fresh leaves, walks through the village)
//
// A small story over three days (folk custom only: no church scene, no
// dove, no well, no children's procession; the ox is led and garlanded and
// nothing more):
//   lead (Saturday)  small hours (still Friday's night): a lantern walk.
//                    Dawn and morning: the young man carries a young birch
//                    home on his shoulder, the young woman beside him with
//                    ribbons. Afternoon and dusk: the two tie ribbons on a
//                    birch standing on a card. Night: he carries it to a
//                    front door and stands it there, later he comes by it.
//   day 1 (Sunday)   small hours: the same fastening. Dawn: she comes out of
//                    the door and finds it. Morning: a farmer leads a
//                    garlanded ox down the street, then a walk. Afternoon:
//                    the ox, then a cloth on the grass. Dusk: a walk. Night:
//                    a lantern walk. Ribboned birches stand beside the doors.
//   day 2 (Monday)   the birches stand; the Pfingstl walks through in the
//                    morning and afternoon, the rest as quiet walks and a
//                    cloth on the grass.
// Weather (the show's own, nothing is sourced): the ribbons answer the real
// wind (limp in rain, flutter, stream); in rain and storm people carry
// umbrellas and shelter at the birch's door, the ox walks on; snow lies on
// birch, roof and heads; in a freeze the leaves hang limp; in the heat people
// rest in the birch's shade. No cloth on the grass in rain, storm, snow,
// frost or exceptional weather.

// ---- art
const PF_PAL = {
  ...PAL,
  G: "#4f9a32", // birch leaf
  J: "#8fce45", // fresh birch leaf
  L: "#c3e66a", // the youngest leaf
  P: "#f06ca8", // a pink ribbon
  p: "#8e5bd0", // a violet ribbon
  O: "#f08a1d", // an orange ribbon
  R: "#b8503a", // a roof tile
  X: "#8f3a2c", // a roof tile's shade
  H: "#f4eedd", // whitewash
  h: "#ded5bd", // whitewash in the shade
  T: "#6b4a2f", // timber
  t: "#4a321f", // timber's shade
  D: "#3f7f6a", // the door
  d: "#2f6150",
  Y: "#ffd867", // a lit window
  c: "#a85a33", // the ox
  C: "#7d3f22",
  e: "#efe4c2", // horn
  M: "#d8c3a0", // muzzle
  F: "#3f74c4", // a farmer's blue smock
  f: "#2e5894",
  V: "#3f7a45", // a waistcoat
  z: "#cfd6dd", // grey shadow
  q: "#33622a", // the outline round the leaves
  m: "#5d5a63", // the outline round the bark
};
const hash = (x, y) => (x * 7 + y * 13 + ((x * y) % 5)) % 6;

// The young birch (19 × 34, its own outline: none round the ribbons, or
// they would close into one dark mass): a slender white trunk with dark marks, an airy
// crown of small leaves on drooping twigs, coloured ribbons hanging from the
// lower branches. o: rib (0 bare, 1 ribboned), leaf (0 fresh, 1 limp, 2
// snow), wind (0 limp, 1 breeze, 2 windy, 3 storm), flip (the flutter).
const BW = 17, BH = 32;
// Leaf clusters [x, y, radius]: an open crown, gaps between.
const CLUSTERS = [[8, 1, 1], [8, 3, 2], [5, 6, 2], [11, 5, 2], [3, 10, 2], [8, 8, 1], [13, 10, 2], [2, 14, 1], [11, 13, 2], [5, 13, 1], [14, 15, 1]];
// Ribbons: [x of the knot, y, length, colour].
const RIBBONS = [[2, 15, 10, "r"], [5, 14, 13, "O"], [12, 15, 12, "u"], [15, 16, 9, "P"]];
function birch({ rib = 1, leaf = 0, wind = 1, flip = 0 } = {}) {
  const g = grid(BW, BH), [P] = pen(g);
  // branches, out and up, then down
  const limb = (pts) => pts.slice(1).forEach((p, i) => line(g, pts[i][0], pts[i][1], p[0], p[1], "a"));
  limb([[8, 9], [5, 7], [3, 10]]);
  limb([[8, 8], [11, 6], [13, 9]]);
  limb([[8, 14], [5, 12], [2, 14]]);
  limb([[9, 15], [11, 13], [14, 15]]);
  // the trunk: two pixels of white bark, one at the top, with dark marks
  for (let y = 4; y < BH; y++) { P(8, y, "n"); if (y > 12) P(9, y, y > 24 ? "w" : "n"); }
  [[8, 11], [9, 17], [8, 20], [9, 20], [8, 24], [9, 27], [8, 28]].forEach(([x, y]) => P(x, y, "k"));
  P(7, 31, "w"); P(10, 31, "k"); P(8, 31, "a"); P(9, 30, "a");
  // leaves
  for (const [cx, cy, r] of CLUSTERS) {
    const drop = leaf === 1 ? 2 : 0;
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (Math.abs(dx) + Math.abs(dy) > r) continue;
      if (r > 1 && hash(cx + dx, cy + dy) === 0) continue;
      const k = hash(cx + dx + 1, cy + dy + 2), c = leaf === 1 ? (k < 3 ? "G" : "J") : k < 2 ? "G" : k < 5 ? "J" : "L";
      P(cx + dx, cy + dy + (leaf === 1 ? Math.abs(dx) : 0), c);
    }
    // a hanging twig below the cluster
    for (let i = 1; i <= 1 + drop; i++) P(cx + (cx < 8 ? -1 : 1) * (r - 1), cy + r + i, i % 2 ? "G" : "J");
  }
  if (leaf === 2) for (let x = 0; x < BW; x++) {
    const y = g.findIndex((row) => "GJL".includes(row[x]));
    if (y >= 0 && y < 18) P(x, y, "n");
  }
  // the outline, dark green round the leaves and grey round the bark
  const framed = grid(BW + 2, BH + 2), [Q] = pen(framed);
  const is = (x, y) => (g[y] && g[y][x]) || ".";
  for (let y = -1; y <= BH; y++) for (let x = -1; x <= BW; x++) {
    let ch = is(x, y);
    if (ch === ".") {
      const near = is(x - 1, y) + is(x + 1, y) + is(x, y - 1) + is(x, y + 1);
      ch = /[GJL]/.test(near) ? "q" : /[nwka]/.test(near) ? "m" : ".";
    }
    if (ch !== ".") Q(x + 1, y + 1, ch);
  }
  if (rib) RIBBONS.forEach(([x0, y0, len, ch], i) => {
    const P = (x, y, c) => Q(x + 1, y + 1, c);
    P(x0, y0 - 1, ch);
    for (let k = 0; k < len; k++) {
      let x = x0, y = y0 + k;
      if (wind === 1) x += Math.round(Math.sin((k + i * 2 + flip * 3) / 2) * (k / len) * 1.4);
      else if (wind === 2) { x += Math.round(k * 0.55 + Math.sin((k + i + flip * 3) / 1.6) * 0.8); y = y0 + Math.round(k * 0.7); }
      else if (wind === 3) { x += Math.round(k * 0.9); y = y0 + Math.round(k * 0.22 + Math.sin((k + i + flip * 3) / 1.3)); }
      else if (k >= len - 1) continue; // wet: straight down and shorter
      P(x, y, ch);
    }
  });
  return out(framed);
}
// Every frame of the birch: ribbons × leaves × wind × flutter.
const birchFrame = (rib, leaf, wind, flip) => rib * 24 + leaf * 8 + wind * 2 + flip;
const BIRCH = [];
for (let rib = 0; rib < 2; rib++) for (let leaf = 0; leaf < 3; leaf++) for (let wind = 0; wind < 4; wind++) for (let flip = 0; flip < 2; flip++) BIRCH.push(birch({ rib, leaf, wind, flip }));

// The house front (22 × 24): a half-timbered cottage, the front door at its
// left, a window at its right. Frames: 0 day, 1 the window lit, 2 snow on
// the roof, 3 snow and lit.
function house(lit, snow) {
  const g = grid(22, 24), [P, H, V] = pen(g);
  for (let y = 0; y < 8; y++) H(Math.max(0, 6 - y), Math.min(21, 15 + y), y, (y % 2) ? "X" : "R");
  H(0, 21, 8, "t");
  for (let y = 9; y < 23; y++) { H(1, 20, y, "H"); P(20, y, "h"); }
  H(1, 20, 9, "T");
  V(1, 9, 22, "T"); V(20, 9, 22, "t"); V(10, 9, 22, "T");
  // the door, arched, with a knob and two boards
  H(4, 7, 11, "T"); V(3, 12, 22, "T"); V(8, 12, 22, "T");
  for (let y = 12; y <= 22; y++) { H(4, 7, y, "D"); P(6, y, "d"); }
  P(7, 17, "y");
  // the window with its frame, a cross bar and a flower box
  H(12, 18, 12, "T"); H(12, 18, 19, "T"); V(12, 12, 19, "T"); V(18, 12, 19, "T");
  for (let y = 13; y <= 18; y++) H(13, 17, y, lit ? "Y" : "v");
  V(15, 13, 18, "n"); H(13, 17, 15, "n");
  H(12, 18, 20, "b"); [13, 15, 17].forEach((x) => { P(x, 19, "r"); P(x + 1, 19, "G"); });
  H(2, 9, 23, "z"); H(11, 20, 23, "T");
  if (snow) { H(6, 15, 0, "n"); H(5, 16, 1, "n"); for (let y = 2; y < 8; y += 1) { P(6 - y < 0 ? 0 : 6 - y, y, "n"); P(Math.min(21, 15 + y), y, "n"); } H(0, 4, 7, "n"); H(17, 21, 7, "n"); H(12, 18, 11, "n"); }
  return out(g);
}
const HOUSE = [house(0, 0), house(1, 0), house(0, 1), house(1, 1)];

// ---- the people (12 × 19, facing right). o: legs [a, b] | "tuck" | "sit",
// arm, hat ("cap" | "straw" | null), skirt.
function person(o) {
  const g = grid(12, 19), [P, H] = pen(g), { W, Wd, Lc, F = "k", N, skirt, hat } = o;
  const dy = o.legs === "sit" ? 3 : 0;
  if (hat === "cap") { H(4, 8, dy, "k"); H(3, 9, 1 + dy, "k"); H(9, 10, 2 + dy, "k"); }
  else if (hat === "straw") { H(4, 8, dy, "y"); H(4, 8, 1 + dy, "a"); H(2, 10, 2 + dy, "y"); }
  else { H(4, 8, dy, N); H(3, 9, 1 + dy, N); }
  for (let y = 2; y <= 5; y++) if (!(hat === "straw" && y === 2)) H(4, 8, y + dy, "s");
  H(3, 3, 2 + dy, N); H(3, 3, 3 + dy, N);
  P(6, 3 + dy, "k"); P(8, 3 + dy, "k");
  if (skirt) { for (let y = 2; y <= 8; y++) P(2, y + dy, y % 2 ? "a" : N); P(3, 4 + dy, N); P(3, 5 + dy, N); P(2, 9 + dy, "r"); }
  H(5, 7, 6 + dy, "s");
  for (let y = 7; y <= 11; y++) { H(4, 8, y + dy, W); P(3, y + dy, Wd); }
  if (o.vest) { for (let y = 7; y <= 11; y++) { P(4, y + dy, o.vest); P(5, y + dy, o.vest); P(8, y + dy, o.vest); } }
  if (skirt) { H(3, 8, 12 + dy, "n"); H(3, 9, 13 + dy, skirt); if (dy === 0) { H(2, 9, 14, skirt); H(2, 9, 15, skirt); } }
  const foot = (x) => H(x, x + 2, 18, F);
  if (o.legs === "sit") {
    if (skirt) { H(2, 11, 16, skirt); H(2, 11, 17, skirt); H(10, 11, 18, F); }
    else { H(3, 10, 15, Lc); H(3, 10, 16, Lc); H(9, 10, 17, Lc); foot(9); }
  } else if (o.legs === "tuck") { H(3, 5, 15, Lc); H(7, 9, 15, Lc); H(3, 4, 16, F); H(8, 9, 16, F); if (skirt) H(2, 9, 14, skirt); }
  else {
    const [a, b] = o.legs || [0, 0], y0 = skirt ? 16 : 12;
    for (let y = y0; y <= 17; y++) { const t = (y - y0) / Math.max(1, 17 - y0); H(4 + Math.round(a * t), 5 + Math.round(a * t), y, skirt ? "s" : Lc); H(7 + Math.round(b * t), 8 + Math.round(b * t), y, skirt ? "s" : Lc); }
    foot(3 + a); foot(7 + b);
  }
  const d = dy;
  switch (o.arm) {
    case "up": H(9, 10, 8 + d, W); P(10, 7 + d, W); P(11, 6 + d, "s"); H(2, 2, 7 + d, W); P(1, 6 + d, "s"); break;
    case "reach": P(9, 8 + d, W); P(10, 8 + d, W); P(10, 7 + d, W); P(11, 7 + d, "s"); break;
    case "front": H(9, 10, 9 + d, W); P(11, 9 + d, "s"); break;
    case "wave": P(9, 7 + d, W); P(10, 6 + d, W); P(10, 5 + d, W); P(10, 4 + d, "s"); break;
    case "out": H(9, 10, 7 + d, W); P(11, 7 + d, "s"); H(1, 2, 7 + d, W); P(0, 7 + d, "s"); break;
    default: for (let y = 7; y <= 10; y++) P(9, y + d, W); P(9, 11 + d, "s");
  }
  return out(g);
}
// Frames: 0–3 walk, 4 jump, 5 slip, 6 stand, 7 reach, 8 hands forward, 9
// sit, 10 wave.
const cast12 = (o) => [
  ...[[-1, 1], [0, 0], [1, -1], [0, 0]].map((legs) => person({ ...o, legs })),
  person({ ...o, legs: "tuck", arm: "up" }), person({ ...o, legs: [-2, 2], arm: "out" }), person(o),
  person({ ...o, arm: "reach" }), person({ ...o, arm: "front" }), person({ ...o, legs: "sit", arm: "front" }), person({ ...o, arm: "wave" }),
];
const FR = { stand: 6, jump: 4, slip: 5, reach: 7, front: 8, sit: 9, wave: 10 };
const LAD = cast12({ W: "n", Wd: "w", Lc: "a", N: "b", hat: "cap", vest: "V" });
const LASS = cast12({ W: "n", Wd: "w", Lc: "s", N: "l", skirt: "r" });
const FARMER = cast12({ W: "F", Wd: "f", Lc: "a", N: "a", hat: "straw" });

// The Pfingstl (14 × 22): a boy inside a bush of fresh leaves from head to
// foot, only his eyes peeping out and his feet below. Frames: 0–3 walk, 4
// jump, 5 slip, 6 stand, 7 shaking his leaves.
function pfingstl(legs = [0, 0], shake = 0) {
  const g = grid(14, 22), [P, H] = pen(g);
  const half = [1, 2, 3, 3, 4, 4, 5, 5, 4, 5, 5, 6, 5, 6, 6, 5, 6, 6, 6, 5];
  half.forEach((w, y) => {
    for (let x = 7 - w; x < 7 + w; x++) {
      const k = hash(x + shake * 2, y + shake), edge = x === 7 - w || x === 6 + w;
      if (edge && (k + y) % 3 === 0) continue;
      P(x, y, k < 2 ? "G" : k < 5 ? "J" : "L");
    }
  });
  for (let y = 3; y < 19; y += 3) { P(0 + ((y + shake) % 2), y + 8 > 21 ? 19 : y + 8 > 19 ? 19 : y + 8, "J"); }
  H(5, 9, 5, "s"); H(5, 9, 6, "s"); P(6, 5, "k"); P(8, 5, "k"); H(6, 8, 7, "s");
  H(4 + legs[0], 5 + legs[0], 20, "a"); H(8 + legs[1], 9 + legs[1], 20, "a");
  H(4 + legs[0], 6 + legs[0], 21, "k"); H(8 + legs[1], 10 + legs[1], 21, "k");
  return out(g);
}
const PFINGSTL = [pfingstl([-1, 1], 0), pfingstl(), pfingstl([1, -1], 1), pfingstl([0, 0], 1), pfingstl([-1, 1], 1), pfingstl([-2, 2], 0), pfingstl(), pfingstl([0, 0], 2)];

// The ox (24 × 17, facing right): brown, standing, pale horns, a garland of
// leaves and flowers round its neck and horns. Frames 0–3 walk.
function ox(step) {
  const g = grid(24, 17), [P, H, V] = pen(g);
  // the body
  for (let y = 5; y <= 11; y++) H(y === 5 || y === 11 ? 4 : 3, y === 5 ? 15 : 17, y, y > 9 ? "C" : "c");
  H(4, 14, 4, "c");
  V(2, 6, 11, "C"); V(1, 8, 13, "C"); P(1, 14, "a");
  // neck and head
  for (let y = 4; y <= 9; y++) H(16, 19, y, "c");
  for (let y = 3; y <= 8; y++) H(18, 22, y, "c");
  H(19, 23, 8, "M"); H(20, 23, 9, "M"); P(23, 8, "k");
  P(21, 5, "k"); P(17, 3, "C"); P(17, 4, "C");
  // horns
  P(19, 2, "e"); P(18, 1, "e"); P(18, 0, "e"); P(22, 2, "e"); P(23, 1, "e"); P(23, 0, "e");
  // legs
  const s = [[0, 1], [0, 0], [1, 0], [0, 0]][step];
  [[4, s[0]], [7, s[1]], [13, s[1]], [16, s[0]]].forEach(([x, lift]) => { V(x, 12, 15 - lift, "C"); V(x + 1, 12, 15 - lift, "c"); H(x, x + 1, 16 - lift, "k"); });
  // the garland: round the neck, and across the brow
  [[14, 4], [15, 5], [15, 6], [16, 7], [16, 8], [17, 9], [17, 10], [18, 11], [19, 11], [20, 10]].forEach(([x, y], i) => {
    P(x, y, i % 3 === 1 ? "y" : "G"); P(x + 1, y, i % 4 === 2 ? "r" : "J");
  });
  H(18, 22, 3, "J"); P(19, 3, "r"); P(21, 3, "y"); P(20, 2, "G");
  return out(g);
}
const OX = [0, 1, 2, 3].map(ox);

// The cloth on the grass (26 × 9): a checked cloth, a basket with a loaf,
// tufts of grass round it.
const CLOTH = (() => {
  const g = grid(26, 9), [P, H, V] = pen(g);
  for (let y = 6; y <= 7; y++) for (let x = 2; x <= 23; x++) P(x, y, ((x >> 1) + y) % 2 ? "n" : "r");
  H(3, 22, 8, "d");
  // the basket with its handle and the loaf
  H(10, 15, 3, "b"); H(10, 15, 4, "l"); H(10, 15, 5, "b"); P(9, 3, "a"); P(16, 3, "a"); H(11, 14, 0, "a"); P(10, 1, "a"); P(15, 1, "a"); P(10, 2, "a"); P(15, 2, "a");
  H(11, 14, 2, "l"); H(12, 13, 1, "l"); P(12, 2, "y");
  [[0, 6], [1, 5], [1, 7], [24, 6], [25, 5], [24, 8], [0, 8]].forEach(([x, y]) => { P(x, y, "G"); P(x, y + 1 > 8 ? y : y + 1, "J"); });
  return out(g);
})();

// The birch carried on the shoulder (30 × 17): the butt in the hand before
// him, the white trunk over his shoulder, the crown high behind. Frames: 0
// bare (just cut), 1 with its ribbons.
function carried(rib) {
  const g = grid(30, 17), [P, H] = pen(g);
  line(g, 29, 14, 9, 5, "n");
  line(g, 29, 15, 9, 6, "w");
  [[26, 13], [22, 12], [18, 9], [13, 8]].forEach(([x, y]) => P(x, y, "k"));
  P(29, 15, "a");
  for (const [cx, cy, r] of [[2, 3, 2], [6, 2, 2], [10, 4, 2], [5, 6, 3], [1, 7, 1], [11, 7, 1]]) {
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      const k = hash(cx + dx, cy + dy);
      if (Math.abs(dx) + Math.abs(dy) <= r && k !== 0) P(cx + dx, cy + dy, k < 2 ? "G" : k < 5 ? "J" : "L");
    }
  }
  if (rib) [[3, 9, 6, "r"], [6, 10, 7, "O"], [9, 9, 7, "u"], [12, 9, 5, "P"]].forEach(([x, y, n, ch]) => { for (let i = 0; i < n; i++) P(x - (i > 3 ? 1 : 0), y + i, ch); });
  return out(g);
}
const CARRIED = [carried(0), carried(1)];
// Ribbons held in the hand (5 × 9).
const BUNCH = [".y...", ".ry..", "uryP.", "u.y.P", "ur.yP", "u.r.P", "u.ry.", "..r..", "..r.."];
// A heart, the sign of affection.
const HEART = [".r.r.", "rrrrr", "rrrrr", ".rrr.", "..r.."];
// The farmer leading the ox on its rope, one picture so the ox stays on its
// lead (42 × 19): frames 0–3 walk, 4 jump, 5 slip.
function leading(step, man) {
  const g = grid(42, 19);
  line(g, 23, 11, 27, 14, "a");
  line(g, 27, 14, 31, 11, "a");
  return stamp(stamp(out(g), OX[step], 0, 2), man, 30, 0);
}
const LED = [0, 1, 2, 3, 4, 5].map((k) => leading(k > 3 ? 1 : k, FARMER[k]));

const ART = {
  birch: { frames: BIRCH, ring: false, pal: PF_PAL },
  house: { frames: HOUSE, pal: PF_PAL },
  lad: { frames: LAD, pal: PF_PAL },
  lass: { frames: LASS, pal: PF_PAL },
  oxled: { frames: LED, pal: PF_PAL },
  ladSnow: { frames: snowTop(LAD, { rel: true, maxRow: 2 }), ring: false, pal: PF_PAL },
  lassSnow: { frames: snowTop(LASS, { rel: true, maxRow: 2 }), ring: false, pal: PF_PAL },
  oxledSnow: { frames: snowTop(LED, { rel: true, maxRow: 6 }), ring: false, pal: PF_PAL },
  ladShades: { frames: shadesOn(LAD, shadesAt([])), ring: false, pal: PF_PAL },
  lassShades: { frames: shadesOn(LASS, shadesAt([])), ring: false, pal: PF_PAL },
  oxledShades: { frames: shadesOn(LED, shadesAt([])), ring: false, pal: PF_PAL },
  pfingstl: { frames: PFINGSTL, pal: PF_PAL },
  pfingstlSnow: { frames: snowTop(PFINGSTL, { rel: true, maxRow: 4 }), ring: false, pal: PF_PAL },
  cloth: { frames: [CLOTH], pal: PF_PAL },
  carried: { frames: CARRIED, pal: PF_PAL },
  bunch: { frames: [BUNCH], pal: PF_PAL },
  heart: { frames: [HEART], pal: PF_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The birch's leaves: snow on them, limp in a freeze, else fresh.
const leafOf = (ctx) => (ctx.family === "snow" ? 2 : ctx.band === "freezing" ? 1 : 0);
// The house front's frame: the window lit when lamps are, snow on the roof.
const houseFrame = (ctx) => (ctx.family === "snow" ? 2 : 0) + (lampsLit(ctx) ? 1 : 0);
// May a cloth be laid on the grass?
const sitsOut = (ctx) => !["rain", "storm", "snow", "exceptional"].includes(ctx.family) && ctx.band !== "freezing";
// How a walk goes: to the birch's door out of the rain, to its shade in the
// heat, else straight on.
const walkWay = (ctx) => (ctx.family === "rain" || ctx.family === "storm" ? "shelter" : ctx.band === "hot" ? "shade" : "stroll");
// One sequence's scene. → { scene, opener?, way, birch }: opener plays in
// the window's first sequence, scene in the later ones. birch: the door's
// birch: "none" (not yet there), "fasten" (put up in this window), "stands".
function plan(ctx) {
  const c = cell(ctx); // 0 small hours, 1 dawn, 2 morning, 3 afternoon, 4 dusk, 5 night
  const rest = (scene) => (scene === "picnic" && !sitsOut(ctx) ? "walk" : scene);
  const p = { scene: "walk", opener: null, way: walkWay(ctx), birch: "stands" };
  if (ctx.part === "lead") {
    p.scene = ["lantern", "carry", "carry", "tie", "tie", "admire"][c];
    p.birch = "none";
    if (c === 5) Object.assign(p, { opener: "fasten", birch: "fasten" });
  } else if (!ctx.dayIndex) {
    if (c === 0) Object.assign(p, { scene: "admire", opener: "fasten", birch: "fasten" });
    else if (c === 1) p.scene = "greet";
    else if (c === 2) Object.assign(p, { scene: "walk", opener: "ox" });
    else if (c === 3) Object.assign(p, { scene: rest("picnic"), opener: "ox" });
    else if (c === 5) p.scene = "lantern";
  } else {
    if (c === 0 || c === 5) p.scene = "lantern";
    else if (c === 2) p.opener = "pfingstl";
    else if (c === 3) Object.assign(p, { scene: rest("picnic"), opener: "pfingstl" });
  }
  return p;
}

// ---- decorations
const PAD = 24, DOOR_AT = 0.62;
const HOUSE_DX = 32; // px from the birch box to the house box (the birch beside the door)
const DOOR_W = HOUSE_DX + 48, DOOR_H = 68;
// The birch drawn in a box at (x, y), its ribbons stirring with the wind.
function birchHtml(S, ctx, x, y, rib, cls = "birch") {
  return frameHtml(S.birch, birchFrame(rib, leafOf(ctx), windOf(ctx), 0), x, y, { cls });
}
function stir(run, el, ctx, rib) {
  const w = windOf(ctx);
  if (!el || w === 0 || !rib) return;
  run.loop(el.querySelector("img"), sprites().birch.w, [0, 1400, 700, 380][w], 2, birchFrame(rib, leafOf(ctx), w, 0));
}
// A house front with the birch beside its door. data.birch: it stands there.
function doorDecor(run, S, shown) {
  return run.decorate({
    id: "pfingsten-door", zone: "centre-top", at: DOOR_AT, w: DOOR_W, h: DOOR_H, inset: 4, sink: 3,
    data: { cards: new Set(), birch: shown },
    pick: pickWide,
    draw: (box) => {
      const ctx = box.ctx || {};
      const lamp = lampsLit(ctx) ? glowHtml(44, HOUSE_DX + 12, DOOR_H - 26) : "";
      box.el.innerHTML = `${lamp}${frameHtml(S.house, houseFrame(ctx), HOUSE_DX, DOOR_H - S.house.h, { cls: "house" })}${box.data.birch ? birchHtml(S, ctx, 0, DOOR_H - S.birch.h, 1) : ""}`;
      if (box.data.birch) stir(run, box.el.querySelector(".birch"), ctx, 1);
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
}
// The widest platform with a blank spot above it, kept for the window.
function pickWide(cards, d) {
  const kept = cards.filter((c) => d.data.cards.has(c.el));
  if (kept.length) return kept.slice(0, 1);
  const best = blankFirst(cards.filter((c) => c.width >= DOOR_W + 40 && c.top < innerHeight * 0.85).sort((a, b) => b.width - a.width || a.top - b.top), d)[0];
  if (!best) return [];
  d.data.cards.add(best.el);
  return [best];
}
const held = (st, own) => new Set([st.door, st.village, st.stand, st.cloth].filter((d) => d && d !== own && !d.dead).flatMap((d) => [...d.data.cards]));
const pickOther = (st, minW) => (cards, d) => keepChoice(cards, d.data.cards, 1, (c) => c.width >= minW && !held(st, d).has(c.el));
// A birch standing on its own on a card: for the ribbons to be tied on (the
// eve), or elsewhere in the village (the days).
function standDecor(run, st, S, id, rib) {
  return run.decorate({
    id, zone: "centre-top", at: 0.3, w: S.birch.w, h: S.birch.h, inset: 8, sink: 3,
    data: { cards: new Set(), rib },
    pick: (cards, d) => {
      const own = pickOther(st, 120)(cards, d);
      return own.length ? own : cards.slice(0, 1);
    },
    draw: (box) => {
      const ctx = box.ctx || {};
      box.el.innerHTML = birchHtml(S, ctx, 0, 0, box.data.rib);
      stir(run, box.el.querySelector(".birch"), ctx, box.data.rib);
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
}
function clothDecor(run, st, S) {
  const sp = S.cloth;
  return run.decorate({
    id: "pfingsten-cloth", zone: "centre-top", at: 0.35, w: sp.w, h: sp.h, inset: 8, sink: 4,
    data: { cards: new Set() },
    pick: pickOther(st, sp.w + 60),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, 0, 0, 0); },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
}
function showBirch(st) {
  const d = st.door;
  if (!d || d.dead || d.data.birch) return;
  d.data.birch = true;
  DECOR.redraw(d);
  const el = firstBox(d) && firstBox(d).el.querySelector(".birch");
  if (el) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" });
}

// ---- the people
const KINDS = {
  lad: { umbrella: [6, -14], mouth: [6, 12] },
  lass: { umbrella: [6, -14], mouth: [6, 12] },
  oxled: { umbrella: [57, -12], mouth: [34, 12] },
  pfingstl: { umbrella: null, mouth: null },
};
function dressAs(run, S, kind, look, o = {}) {
  return (el) => {
    const k = KINDS[kind];
    if (o.carry) {
      wearFrame(el, S.carried, -36, -2, "carried", o.carry === "ribboned" ? 1 : 0);
    }
    if (o.bunch) run.wear(el, S.bunch, 20, 20, "bunch");
    LOOKS.dress(run, el, look, { umbrella: k.umbrella || undefined, strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] }, glow: 76, mouth: k.mouth || undefined });
  };
}
const speedOf = (look, v) => ({ speed: v * (look.hurry ? LOOKS.HURRY : 1), cycle: 480 / (look.hurry ? LOOKS.HURRY : 1) });
// A walk of `who` ([{ kind, sprite?, o, stop(geo) → x }]) from `side`: on the
// card `on` (a decoration) when it stands on a platform, stopping by it for
// beat(C, A, geo); else over the usual route, else along the bottom edge
// (no stops there). o: speed, gap, stroll(C, A).
async function walkTo(run, ctx, side, who, on, beat, o = {}) {
  const S = sprites(), look = LOOKS.of(ctx), sp = speedOf(look, o.speed || 58);
  const box = firstBox(on), cards = DECOR.forPass(run.owner);
  const c = box && cards.length >= 2 ? cards.find((q) => q.el === box.card.el) : null;
  const legs = c ? [cardLeg(c, side, PAD)] : undefined;
  return castPass(run, { side, legs, ...sp, halt: (C) => C.actors.forEach((a) => C.pose(a, FR.jump)) }, async (C, route) => {
    const A = {};
    for (const m of who) A[m.kind] = C.actor(S[m.kind], m.kind, { dress: dressAs(run, S, m.kind, look, m.o) });
    const M = who.map((m) => ({ a: A[m.kind] }));
    if (!route) {
      if (o.stroll) o.stroll(C, A);
      await Promise.all(M.map((m, i) => C.wait(i * 900).then((ok) => ok && C.stroll(m.a, side, Math.min(16000, ((C.vw + 80) / sp.speed) * 1000)))));
      return;
    }
    const stops = [];
    if (c && box && beat) {
      const geo = { c, box, side, x: box.x };
      const clampX = (x) => Math.min(c.r - 16, Math.max(c.l + 16, x));
      stops.push({ leg: 0, x: clampX(who[0].stop(geo)), spots: who.map((m) => ({ leg: 0, x: clampX(m.stop(geo)) })), action: () => beat(C, A, geo) });
    }
    await groupPass(C, route, M, { stops, stand: FR.stand, gap: o.gap || 30, side });
  });
}
// The x of a point `dx` px into the door decoration's box.
const at = (geo, dx) => geo.x + dx;
const heart = (run, S, a) => rise(run, a.el, S.heart, a.w / 2, 2, { up: 24, ms: 1800 });

// ---- the scenes
// Stroll past the birches; in rain to the door's shelter, in the heat to the
// birch's shade.
function walk(run, st, ctx, side, way) {
  const who = [
    { kind: "lass", stop: (g) => at(g, way === "shade" ? 0 : HOUSE_DX + 14) },
    { kind: "lad", stop: (g) => at(g, way === "shade" ? -30 : HOUSE_DX + 40) },
  ];
  return walkTo(run, ctx, side, who, st.door, way === "stroll" ? null : async (C, A) => {
    const list = [A.lass, A.lad];
    if (way === "shade") return C.hold(list.map((a) => [a, FR.sit, 1]), 5000);
    return C.hold(list.map((a) => [a, FR.stand, -1]), 4500);
  });
}
// A slow lantern walk by the door at night (the glow is the shared look).
function lantern(run, st, ctx, side) {
  return walkTo(run, ctx, side, [{ kind: ctx.part === "lead" ? "lad" : "lass", stop: (g) => at(g, HOUSE_DX + 34) }], st.door, (C, A) => {
    const a = Object.values(A)[0];
    return C.hold([[a, FR.stand, -1]], 1800);
  }, { speed: 40 });
}
// The eve's morning: a young birch carried home, she with the ribbons.
function carry(run, st, ctx, side) {
  return walkTo(run, ctx, side, [{ kind: "lad", o: { carry: true } }, { kind: "lass", o: { bunch: true } }], st.door, null, { speed: 48, gap: 46 });
}
// The eve's afternoon: the two tie ribbons on the standing birch.
function tie(run, st, ctx, side) {
  const d = st.stand;
  return walkTo(run, ctx, side, [
    { kind: "lass", o: { bunch: true }, stop: (g) => at(g, g.box.w + 6) },
    { kind: "lad", stop: (g) => at(g, -10) },
  ], d, async (C, A) => {
    const a = A.lass, b = A.lad;
    for (let k = 0; k < 4; k++) if (!(await C.hold([[a, k % 2 ? FR.front : FR.reach, -1], [b, k % 2 ? FR.reach : FR.front, 1]], 600))) return false;
    if (d && !d.dead && !d.data.rib) {
      d.data.rib = 1;
      DECOR.redraw(d);
      const box = firstBox(d);
      if (box) for (const colour of ["#d8262c", "#f2c40f", "#3b6fd4"]) puff(run, box.x + box.w / 2, box.y + box.h / 2, { n: 2, spread: 22, colour, parent: d.g });
    }
    const bunch = a.el.querySelector('[data-look="bunch"]');
    if (bunch) bunch.remove();
    return C.hold([[a, FR.wave, -1], [b, FR.wave, 1]], 1400);
  });
}
// The night: he brings the birch to the door and stands it beside it.
function fasten(run, st, ctx, side) {
  return walkTo(run, ctx, side, [{ kind: "lad", o: { carry: "ribboned" }, stop: (g) => at(g, -8) }], st.door, async (C, A) => {
    const a = A.lad, carried = a.el.querySelector('[data-look="carried"]');
    C.pose(a, FR.reach, 1);
    if (!(await C.wait(600))) return false;
    if (carried) carried.remove();
    showBirch(st);
    for (let k = 0; k < 3; k++) if (!(await C.hold([[a, FR.reach, 1]], 450)) || !(await C.hold([[a, FR.front, 1]], 350))) return false;
    if (!(await C.hold([[a, FR.stand, 1]], 900))) return false;
    heart(run, sprites(), a);
    return C.hold([[a, FR.wave, 1]], 1500);
  }, { speed: 46, stroll: () => showBirch(st) });
}
// He comes by the birch he stood there and looks up at it.
function admire(run, st, ctx, side) {
  return walkTo(run, ctx, side, [{ kind: "lad", stop: (g) => at(g, -8) }], st.door, (C, A) => C.hold([[A.lad, FR.stand, 1], [A.lad, FR.stand, 1]], 1200).then((ok) => ok && C.hold([[A.lad, FR.wave, 1]], 1400)), { speed: 44 });
}
// Sunday's dawn: she steps out of the door, finds the birch and is glad.
async function greet(run, st, ctx) {
  const S = sprites(), look = LOOKS.of(ctx), box = firstBox(st.door), cards = DECOR.forPass(run.owner);
  const c = box && cards.length >= 2 ? cards.find((q) => q.el === box.card.el) : null;
  if (!c) return walk(run, st, ctx, 1, "stroll");
  const door = box.x + HOUSE_DX + 14, leg = cardLeg(c, -1, PAD);
  return castPass(run, { side: -1, legs: [leg], ...speedOf(look, 36), halt: (C) => C.actors.forEach((a) => C.pose(a, FR.jump)) }, async (C) => {
    const a = C.actor(S.lass, "lass", { dress: dressAs(run, S, "lass", look) });
    C.place(a, door + 8, leg.y, -1);
    a.el.style.opacity = "0";
    if (!(await throughDoor(C, a, door, true, { d: -1, stand: FR.stand, ms: 700 }))) return;
    if (!(await C.wait(700))) return;
    // out past the birch, a look back up at it, a little hop for joy
    if (!(await C.walk(a, leg, box.x - 14))) return;
    if (!(await C.hold([[a, FR.stand, 1]], 900))) return;
    C.pose(a, FR.jump, 1);
    heart(run, S, a);
    if (!(await C.move(a.el, [C.at(a, a.x, a.y), C.at(a, a.x, a.y - 10), C.at(a, a.x, a.y)], 480, "ease-in-out"))) return;
    if (!(await C.hold([[a, FR.reach, 1]], 1800))) return;
    if (!(await C.hold([[a, FR.wave, 1]], 1400))) return;
    if (!(await C.walk(a, leg, door))) return;
    await throughDoor(C, a, door, false, { stand: FR.stand, ms: 600 });
  });
}
// The farmer leads the garlanded ox down the street, over the cards.
function leadOx(run, st, ctx, side) {
  const S = sprites(), look = LOOKS.of(ctx);
  return cardPass(run, { sprite: S.oxled, name: "oxled", side, look: { ...look, slip: false }, speed: 40, cycle: 720, dress: dressAs(run, S, "oxled", look) });
}
// The Pfingstl walks through; at the door he shakes his leaves.
function pfingstlWalk(run, st, ctx, side) {
  return walkTo(run, ctx, side, [{ kind: "pfingstl", stop: (g) => at(g, HOUSE_DX + 44) }], st.door, async (C, A) => {
    const a = A.pfingstl;
    for (let k = 0; k < 6; k++) {
      if (!(await C.hold([[a, k % 2 ? 6 : 7, -1]], 300))) return false;
      if (k % 2 === 0) puff(run, a.x, a.y - 24, { n: 3, spread: 30, colour: "#8fce45", dy: 14, ms: 900 });
    }
    return C.wait(900);
  }, { speed: 40 });
}
// The cloth on the grass: they walk up and sit on it a while.
function picnic(run, st, ctx, side) {
  return walkTo(run, ctx, side, [
    { kind: "lass", stop: (g) => at(g, side > 0 ? g.box.w - 4 : 4) },
    { kind: "lad", stop: (g) => at(g, side > 0 ? 4 : g.box.w - 4) },
  ], st.cloth, async (C, A) => {
    const a = A.lass, b = A.lad, face = (m) => Math.sign(st.cloth && firstBox(st.cloth) ? firstBox(st.cloth).x + firstBox(st.cloth).w / 2 - m.x : 1) || 1;
    if (!(await C.hold([[a, FR.sit, face(a)], [b, FR.sit, face(b)]], 3000))) return false;
    heart(run, sprites(), a);
    return C.hold([[a, FR.sit, face(a)], [b, FR.sit, face(b)]], 4000);
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites();
  const st = run.pf || (run.pf = { step: 0 });
  const step = st.step++, side = step % 2 ? -1 : 1;
  const p = plan(ctx);
  let scene = !step && p.opener ? p.opener : p.scene;
  // the decorations of this window (the birch at the door arrives with the fastening)
  const up = st.door && !st.door.dead && st.door.data.birch;
  if (!st.door || st.door.dead) st.door = doorDecor(run, S, p.birch === "stands");
  if (p.birch === "stands") showBirch(st);
  else if (p.birch === "fasten" && !up && scene === "admire") scene = "fasten";
  if (ctx.part !== "lead" && !st.village) st.village = standDecor(run, st, S, "pfingsten-village", 1);
  if (scene === "tie" && !st.stand) st.stand = standDecor(run, st, S, "pfingsten-stand", 0);
  if (scene === "picnic" && !st.cloth) st.cloth = clothDecor(run, st, S);
  if (scene !== "picnic" && st.cloth && !sitsOut(ctx)) { DECOR.retire(st.cloth); st.cloth = null; }
  if (!(await run.settle(1500))) return;
  if (scene === "carry") await carry(run, st, ctx, side);
  else if (scene === "tie") await tie(run, st, ctx, side);
  else if (scene === "fasten") await fasten(run, st, ctx, side);
  else if (scene === "admire") await admire(run, st, ctx, side);
  else if (scene === "greet") await greet(run, st, ctx);
  else if (scene === "ox") await leadOx(run, st, ctx, side);
  else if (scene === "pfingstl") await pfingstlWalk(run, st, ctx, side);
  else if (scene === "picnic") await picnic(run, st, ctx, side);
  else if (scene === "lantern") await lantern(run, st, ctx, side);
  else await walk(run, st, ctx, side, p.way);
  await run.sleep(1600);
}

defineSeason({
  id: "pfingsten-de",
  name: "Pfingsten",
  since: "0.3.4",
  aka: ["Pfingstbaum", "Pfingstbirke"],
  cultures: ["germany"],
  date: DATE.westernEaster(49, 2),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the farmer with his ox", select: '[data-sf-actor="oxled"]' },
    decor: { name: "the house with the birch", id: "pfingsten-door", min: 1 },
  },
  internals: { PF_PAL, ART, BIRCH, HOUSE, LAD, LASS, FARMER, PFINGSTL, OX, LED, CARRIED, CLOTH, FR, RIBBONS, birch, birchFrame, plan, leafOf, houseFrame, sitsOut, walkWay, sprites },
});

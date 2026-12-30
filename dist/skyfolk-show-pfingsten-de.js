// Skyfolk 0.3.5, show file "pfingsten-de": built from src/seasons/pfingsten-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "pfingsten-de";
export const helpers = ["diary","doors","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, NAMES, PAL, blank, blankFirst, bob, boxesOf, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeFrame, firstBox, follow, frameEl, frameHtml, glowHtml, grid, inkCost, keepChoice, lampsLit, lazyArt, line, out, pen, px, quietX, setDecor, setFrame, shadesOn, shown, snowTop, stamp, sweat, throughDoor, trailing, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// pfingsten-de: Pfingsten, the young birch with coloured ribbons beside a front door (lead-up Saturday: a birch is carried home, ribbons are tied on it, and at night a young man swings it down beside the girl's door; Whit Sunday: she finds it, people walk past, a garlanded ox is led by, a cloth is laid on the grass; Whit Monday: the Pfingstl, a boy covered in fresh leaves, walks through)
//
// A small story over three days (folk custom only: no church scene, no dove,
// no well, no children's procession; the ox is led and garlanded and nothing
// more). One sequence plays at a time, by part and time of day:
//   lead (Saturday)  small hours: the quiet house, no birch yet. Dawn and
//                    morning: he carries a young birch on his shoulder, she
//                    walks behind with four ribbons and skips once to catch
//                    up. Afternoon: he stands a birch up, she ties the ribbons
//                    on one at a time (then people walk past). Dusk: the
//                    tying, then the ribboned birch is carried off. Night: he
//                    swings it from his shoulder beside the door, the window
//                    lights, he freezes and hurries off; later he comes by
//                    and looks up at it.
//   day 1 (Sunday)   small hours: the fastening if not yet seen, else the
//                    quiet house. Dawn: she steps out, both hands at her
//                    face, a ribbon lifted from the branch (once), then walkers
//                    who point at the birch. Morning: the ox (once), then a
//                    walk. Afternoon: the ox (once), then a cloth on the
//                    grass, carried in and out. Dusk: a walk. Night: a lantern
//                    held up to the birch.
//   day 2 (Monday)   small hours: the quiet house. Dawn: a walk. Morning:
//                    the Pfingstl with a child behind (once), then a walk.
//                    Afternoon: the Pfingstl (once), then the cloth. Dusk: a
//                    walk. Night: the lantern.
// Where no night comes (the far north: ctx.lastPhase), the birch goes up in
// the last light of Saturday, once the ribbons are on, beside a window that
// stays dark, and she finds it at Sunday's dawn or, not seen then, in its morning.
// What the date has seen is kept from window to window. All walks go along
// the top of one card (in from its side of the screen, or faded in at its
// end); on a page with nothing wide enough, along the bottom edge.
// Weather (the show's own, nothing is sourced): the ribbons answer the real
// wind (hanging still in calm, lifted in a breeze,
// streaming in a strong wind, by its speed; straight and dark in rain); in rain and storm
// walkers carry umbrellas and shelter by the door (never the man with the
// birch, the farmer or the Pfingstl, whose leaves drip); in a storm the birch
// is held with both hands until the gust is past; snow lies on birch, roof and
// heads and people wear coats and caps; in a freeze the leaves hang limp; in
// the heat walkers rest in the birch's shade, the ox stops twice and the cloth
// waits for dusk. No cloth in rain, storm, snow, frost or exceptional weather.

// ---- art
const PF_PAL = {
  ...PAL,
  G: "#4f9a32", // birch leaf
  J: "#8fce45", // fresh birch leaf
  L: "#c3e66a", // the youngest leaf
  P: "#f06ca8", // a pink ribbon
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
  B: "#8a8f45", // a limp leaf
  q: "#33622a", // the outline round the leaves
  m: "#5d5a63", // the outline round the bark
  1: "#8c3d62", // the ribbons, wet and dark
  2: "#8c520f",
  3: "#94772a",
  4: "#1c3560",
};
const hash = (x, y) => (x * 7 + y * 13 + ((x * y) % 5)) % 6;

// The young birch (29 × 34, its own outline: none round the ribbons, or
// they would close into one dark mass): a slender white trunk with dark marks, an airy
// crown of small leaves on drooping twigs, coloured ribbons hanging from the
// lower branches; ML free columns at its left, where the wind blows them
// (away from the house). o: rib (0 bare, 1 ribboned), leaf (0 fresh, 1 limp,
// 2 snow), wind (0 limp, 1 breeze, 2 windy, 3 storm), flip (the flutter).
const BW = 17, BH = 32, ML = 10;
// Leaf clusters [x, y, radius]: an open crown, gaps between.
const CLUSTERS = [[8, 1, 1], [8, 3, 2], [5, 6, 2], [11, 5, 2], [3, 10, 2], [8, 8, 1], [13, 10, 2], [2, 14, 1], [11, 13, 2], [5, 13, 1], [14, 15, 1]];
// The strands of limp leaves [x, y, length].
const STRANDS = [[0, 10, 9], [2, 7, 6], [4, 5, 15], [6, 5, 4], [10, 4, 5], [12, 5, 13], [14, 7, 6], [16, 10, 11], [2, 15, 4], [14, 15, 6]];
// Ribbons, in the order they are tied: [x of the knot, y, length (a
// forearm), colour, how far it falls before a strong wind takes it (each
// streams on rows of its own), the colour wet].
const RIBBONS = [[15, 9, 7, "P", 4, "1"], [12, 8, 7, "O", 3, "2"], [5, 8, 7, "y", 0, "3"], [2, 9, 7, "u", 4, "4"]];
// A tree drawn on g (no outline) in a frame one pixel wider all round (left
// free columns more at its left): dark green round the leaves, grey round
// the bark. airy: the gaps between two strands of leaves stay open. → the
// frame's grid
function outlined(g, left = 0, airy = false) {
  const w = g[0].length, h = g.length, framed = grid(w + 2 + left, h + 2), [Q] = pen(framed);
  const is = (x, y) => (g[y] && g[y][x]) || ".";
  for (let y = -1; y <= h; y++) for (let x = -1; x <= w; x++) {
    let ch = is(x, y);
    if (ch === ".") {
      const near = is(x - 1, y) + is(x + 1, y) + is(x, y - 1) + is(x, y + 1);
      if (airy && /[GB]/.test(is(x - 1, y)) && /[GB]/.test(is(x + 1, y))) continue;
      ch = /[GJLB]/.test(near) ? "q" : /[nwka]/.test(near) ? "m" : ".";
    }
    if (ch !== ".") Q(x + 1 + left, y + 1, ch);
  }
  return framed;
}
// One cluster of fresh leaves at (cx, cy).
function leaves(P, cx, cy, r) {
  for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
    if (Math.abs(dx) + Math.abs(dy) > r) continue;
    const k = hash(cx + dx + 1, cy + dy + 2);
    if (r > 1 && hash(cx + dx, cy + dy) === 0) continue;
    P(cx + dx, cy + dy, k < 2 ? "G" : k < 5 ? "J" : "L");
  }
}
function birch({ rib = 1, leaf = 0, wind = 1, flip = 0 } = {}) {
  const g = grid(BW, BH), [P] = pen(g), limp = leaf === 1;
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
  // the leaves, each cluster with a hanging twig below it; limp, the twigs
  // hang down as slack strands from the arch of the branches, air between
  if (limp) {
    limb([[8, 5], [5, 3], [2, 6], [1, 9]]);
    limb([[8, 5], [11, 3], [14, 6], [15, 9]]);
    limb([[8, 4], [8, 1], [10, 1], [11, 3]]);
    for (const [x, y, len] of STRANDS) for (let k = 0; k < len; k++) P(x, y + k, (k + x) % 3 ? "B" : "G");
  } else for (const [cx, cy, r] of CLUSTERS) {
    leaves(P, cx, cy, r);
    P(cx + (cx < 8 ? -1 : 1) * (r - 1), cy + r + 1, "G");
  }
  if (leaf === 2) for (let x = 0; x < BW; x++) {
    const y = g.findIndex((row) => "GJL".includes(row[x]));
    if (y >= 0 && y < 18) P(x, y, "n");
  }
  const framed = outlined(g, ML, limp), [Q] = pen(framed), R = (x, y, c) => Q(x + 1 + ML, y + 1, c);
  // 5: all but the first, which she holds in her fingers
  (rib === 5 ? RIBBONS.slice(1) : RIBBONS.slice(0, rib)).forEach(([x0, y0, len, dry, fall, wet], i) => {
    const ch = !wind && flip ? wet : dry;
    R(x0, y0 - 1, ch);
    for (let k = 0; k < len; k++) {
      let x = x0, y = y0 + k;
      if (wind === 1) { // a breeze: the ends lifted to the wind's side
        x -= Math.round((k * k) / len * 0.8) + (flip && k > len - 3 ? 1 : 0);
        y -= Math.round((k * k) / len * 0.2);
      }
      else if (wind === 2) { x -= Math.round(k * 1.6); y = y0 + Math.round(fall * 0.4 + k * 0.2 + Math.sin((k + i + flip * 3) / 1.6) * 0.6); }
      else if (wind === 3) { x -= Math.round(k * 1.7); y = y0 + Math.round(fall + Math.sin((k + i + flip * 3) / 1.4) * 0.8); }
      R(x, y, ch);
      if (wind >= 2) R(x + 1, y, ch); // no holes between the steps
      if (wind >= 2) R(x, y + 1, ch); // spread out by the wind: two pixels wide
      else R(x + (x0 < 8 ? -1 : 1), y, ch); // as broad hanging, to show on the leaves
    }
    // down from the knot to where the wind takes it
    if (wind >= 2) for (let y = y0; y < y0 + fall * (wind === 3 ? 1 : 0.5); y++) R(x0, y, ch);
  });
  return out(framed);
}
// Every frame of the birch: ribbons (0 to 4 tied) × leaves × wind × flutter.
const birchFrame = (rib, leaf, wind, flip) => rib * 24 + leaf * 8 + wind * 2 + flip;
const BIRCH = [];
for (let rib = 0; rib <= 5; rib++) for (let leaf = 0; leaf < 3; leaf++) for (let wind = 0; wind < 4; wind++) for (let flip = 0; flip < 2; flip++) BIRCH.push(birch({ rib, leaf, wind, flip }));

// The house front (26 × 32): the door's part of a half-timbered cottage, the
// tiles of its eaves above, a door a figure fits through, a small lamp on the
// wall beside it, a window at its right. Frames: 1 the lamp lit + 2 snow on
// the eaves + 4 the door open + 8 the window lit + 16 no window (a card of
// less than 200 px).
function house(lit, snow, open, win, blind, night) {
  const glass = win ? "Y" : night ? "4" : "v";
  const g = grid(26, 32), [P, H, V] = pen(g);
  for (let y = 0; y < 6; y++) for (let x = Math.max(0, 3 - y); x <= Math.min(25, 22 + y); x++) P(x, y, y % 2 ? ((x + y) % 4 === 0 ? "X" : "R") : "X");
  H(0, 25, 6, "t");
  for (let y = 7; y < 31; y++) { H(1, 24, y, "H"); P(23, y, "h"); }
  H(1, 24, 7, "T");
  V(1, 7, 30, "T"); V(24, 7, 30, "t"); V(14, 7, 30, "T"); H(15, 23, 24, "T");
  // the door with its frame, a pane, two boards and a knob
  H(3, 12, 9, "T"); H(3, 12, 10, "T"); V(3, 10, 30, "T"); V(12, 10, 30, "T");
  for (let y = 11; y <= 30; y++) { H(4, 11, y, open ? "t" : "D"); if (!open) P(8, y, "d"); }
  if (open) V(4, 11, 30, "D");
  else { H(6, 9, 13, glass); H(6, 9, 14, glass); H(5, 10, 18, "d"); P(10, 21, "y"); }
  // the lamp on its bracket
  H(15, 17, 10, "k"); P(17, 11, "k"); H(16, 18, 12, "k"); H(16, 18, 13, lit ? "Y" : "z"); H(16, 18, 14, lit ? "Y" : "z"); H(16, 18, 15, "k");
  // the window with its frame, a cross bar and a flower box
  if (!blind) {
    H(17, 22, 17, "T"); V(17, 17, 23, "T"); V(22, 17, 23, "T");
    for (let y = 18; y <= 22; y++) H(18, 21, y, glass);
    H(18, 21, 20, "n");
    H(17, 22, 23, "b"); [18, 20].forEach((x) => { P(x, 22, "r"); P(x + 1, 22, "G"); });
  }
  H(2, 13, 31, "z"); H(14, 24, 31, "T");
  if (snow) { H(3, 22, 0, "n"); H(2, 23, 1, "n"); [2, 3, 4].forEach((y) => { P(3 - y, y, "n"); P(22 + y, y, "n"); }); H(0, 25, 5, "n"); if (!blind) H(17, 22, 16, "n"); H(16, 18, 11, "n"); }
  return out(g);
}
const HOUSE = Array.from({ length: 64 }, (_, f) => house(f & 1, f & 2, f & 4, f & 8, f & 16, f & 32));
// The window alone, lit: laid over the dark one, so that only it changes.
const WINLIT = ((rows) => ["", ...rows, ""].map((r) => `.${r || ".".repeat(rows[0].length)}.`))( // a pixel wider all round, as the house's ring is
  HOUSE[8].map((row, y) => [...row].map((ch, x) => (x > 14 && ch !== HOUSE[0][y][x] ? ch : ".")).join("")));

// ---- the people (12 × 19, facing right). o: legs [a, b] | "tuck" | "sit",
// arm, hat ("straw" | null), skirt, long (long hair), up (the head thrown
// back, looking up), jacket or cardigan (top: its colour), coat and cap
// (their colours, in the cold).
function person(o) {
  const g = grid(12, 19), [P, H] = pen(g), { Lc, F = "k", N, skirt, hat, up, coat, cap } = o;
  const W = coat || o.top || o.W, Wd = coat || o.top || o.Wd;
  const dy = o.legs === "ground" ? 5 : o.legs === "sit" ? 3 : 0;
  const eyes = up ? 2 : 3, back = up ? 1 : 0;
  if (cap) { H(4 - back, 8 - back, dy, cap); H(3 - back, 9 - back, 1 + dy, cap); }
  else if (hat === "straw") { H(4, 8, dy, "y"); H(4, 8, 1 + dy, "a"); H(2, 10, 2 + dy, "y"); }
  else { H(4 - back, 8 - back, dy, N); H(3 - back, 9 - back, 1 + dy, N); }
  for (let y = 2; y <= 5; y++) if (!(hat === "straw" && !cap && y === 2)) H(4, 8, y + dy, "s");
  H(3, 3, 2 + dy, N); H(3, 3, 3 + dy, N);
  if (o.long && !up) { H(4, 6, 2 + dy, N); P(4, 3 + dy, N); } // her fringe
  P(6, eyes + dy, "k"); P(8, eyes + dy, "k");
  if (o.long) { for (let y = 2; y <= 8; y++) P(2, y + dy, y % 3 ? N : "a"); P(3, 4 + dy, N); P(3, 5 + dy, N); P(2, 9 + dy, "r"); }
  H(5, 7, 6 + dy, "s");
  for (let y = 7; y <= 11; y++) { H(4, 8, y + dy, W); P(3, y + dy, Wd); }
  if (o.top && !coat) for (let y = 7; y <= 9; y++) P(7, y + dy, o.W); // the shirt under the open jacket
  if (skirt && o.legs !== "ground") { H(3, 9, 12 + dy, skirt); H(3, 9, 13 + dy, skirt); if (dy === 0) { H(2, 9, 14, skirt); H(2, 9, 15, skirt); } }
  if (coat && !dy) { H(3, 9, 12, coat); H(3, 9, 13, coat); H(3, 9, 14, coat); }
  const foot = (x) => H(x, x + 2, 18, F);
  if (o.legs === "ground") { // seated on the ground, the legs stretched out
    H(3, 9, 17, skirt || Lc); H(3, 9, 18, skirt || Lc); H(10, 11, 17, F); H(10, 11, 18, F);
  } else if (o.legs === "toeA" || o.legs === "toeB") { // on tiptoe: the heels up, the soles slanting
    const [a, b] = o.legs === "toeA" ? [-1, 1] : [0, 0], y0 = coat ? 15 : 12;
    for (let y = y0; y <= 15; y++) { H(4 + (y > 13 ? a : 0), 5 + (y > 13 ? a : 0), y, Lc); H(7 + (y > 13 ? b : 0), 8 + (y > 13 ? b : 0), y, Lc); }
    for (const x of [3 + a, 7 + b]) { P(x, 16, F); P(x + 1, 16, F); P(x + 1, 17, F); P(x + 2, 17, F); P(x + 2, 18, F); }
  } else if (o.legs === "sit") {
    if (skirt) { H(2, 11, 16, skirt); H(2, 11, 17, skirt); H(10, 11, 18, F); }
    else { H(3, 10, 15, Lc); H(3, 10, 16, Lc); H(9, 10, 17, Lc); foot(9); }
  } else if (o.legs === "tuck") { H(3, 5, 15, Lc); H(7, 9, 15, Lc); H(3, 4, 16, F); H(8, 9, 16, F); if (skirt) H(2, 9, 14, skirt); }
  else {
    const [a, b] = o.legs || [0, 0], y0 = skirt ? 16 : coat ? 15 : 12;
    for (let y = y0; y <= 17; y++) { const t = (y - y0) / Math.max(1, 17 - y0); H(4 + Math.round(a * t), 5 + Math.round(a * t), y, skirt ? "s" : Lc); H(7 + Math.round(b * t), 8 + Math.round(b * t), y, skirt ? "s" : Lc); }
    foot(3 + a); foot(7 + b);
  }
  const d = dy, pts = (list) => list.forEach(([x, y]) => P(x, y + d, W)), hand = (x, y) => P(x, y + d, "s");
  switch (o.arm) {
    case "up": H(9, 10, 8 + d, W); P(10, 7 + d, W); hand(11, 6); H(2, 2, 7 + d, W); hand(1, 6); break;
    case "reach": pts([[9, 8], [10, 8], [10, 7]]); hand(11, 7); break;
    case "front": H(9, 10, 9 + d, W); hand(11, 9); break;
    case "wave": pts([[9, 7], [10, 6], [10, 5]]); hand(10, 4); break;
    case "out": H(9, 10, 7 + d, W); hand(11, 7); H(1, 2, 7 + d, W); hand(0, 7); break;
    case "high": pts([[9, 8], [10, 7], [10, 6], [11, 5], [11, 4], [9, 7], [9, 6], [9, 5], [10, 4], [10, 3], [10, 2]]); hand(11, 3); hand(11, 2); hand(10, 1); hand(10, 0); break;
    case "face": pts([[9, 9], [10, 8], [10, 7], [10, 6], [9, 6], [2, 9], [1, 8], [1, 7], [2, 6], [3, 6]]); [[8, 5], [9, 5], [9, 4], [9, 3], [3, 5], [4, 5], [3, 4], [3, 3]].forEach(([x, y]) => P(x, y + d, "l")); break;
    case "point": pts([[9, 8], [10, 7]]); hand(11, 6); break;
    case "push": H(9, 10, 8 + d, W); hand(11, 8); H(9, 10, 10 + d, W); hand(11, 10); break;
    case "raise": pts([[9, 8], [10, 7], [10, 6]]); hand(11, 5); break;
    default: for (let y = 7; y <= 10; y++) P(9, y + d, W); hand(9, 11);
  }
  return out(g);
}
// Frames: 0–3 walk, 4 jump, 5 slip, 6 stand, 7 reach, 8 hands forward, 9
// sit, 10 wave, 11 looking up, 12 both hands up, 13 both hands at the face,
// 14 pointing, 15 both hands to the wall, 16 a hand raised high, 17-18 on
// tiptoe, 19 sitting on the ground. arm: the arm
// while walking and standing.
const cast12 = (o, arm) => [
  ...[[-1, 1], [0, 0], [1, -1], [0, 0]].map((legs) => person({ ...o, legs, arm })),
  person({ ...o, legs: "tuck", arm: "up" }), person({ ...o, legs: [-2, 2], arm: "out" }), person({ ...o, arm }),
  person({ ...o, arm: "reach" }), person({ ...o, arm: "front" }), person({ ...o, legs: "sit", arm: "front" }), person({ ...o, arm: "wave" }),
  person({ ...o, up: true }), person({ ...o, arm: "high" }), person({ ...o, up: true, arm: "face" }), person({ ...o, arm: "point" }),
  person({ ...o, arm: "push" }), person({ ...o, up: true, arm: "raise" }),
  person({ ...o, legs: "toeA", arm }), person({ ...o, legs: "toeB", arm }), person({ ...o, legs: "ground", arm: "front" }),
];
const FR = { stand: 6, jump: 4, slip: 5, reach: 7, front: 8, sit: 9, wave: 10, look: 11, high: 12, face: 13, point: 14, push: 15, raise: 16, toe: 17, ground: 19 };
// The clothes: each kind, and what the hour or the cold puts on it.
const WEAR = {
  lad: { W: "n", Wd: "w", Lc: "a", N: "b" },
  ladJ: { W: "n", Wd: "w", Lc: "a", N: "b", top: "f" },
  ladW: { W: "n", Wd: "w", Lc: "a", N: "b", coat: "f", cap: "r" },
  lass: { W: "n", Wd: "w", Lc: "s", N: "b", long: true, skirt: "v" },
  lassC: { W: "n", Wd: "w", Lc: "s", N: "b", long: true, skirt: "v", top: "V" },
  lassW: { W: "n", Wd: "w", Lc: "s", N: "b", long: true, skirt: "v", coat: "V", cap: "u" },
  wm: { W: "r", Wd: "d", Lc: "u", N: "a" },
  wmW: { W: "r", Wd: "d", Lc: "u", N: "a", coat: "a", cap: "e" },
  ww: { W: "y", Wd: "l", Lc: "f", N: "a", long: true },
  wwW: { W: "y", Wd: "l", Lc: "f", N: "a", long: true, coat: "d", cap: "y" },
};
// Every sheet of a kind: its walk with the arm down, and (…H) with a hand
// held forward (carrying, under an umbrella).
const PEOPLE = {};
for (const [k, o] of Object.entries(WEAR)) { PEOPLE[k] = cast12(o); PEOPLE[`${k}H`] = cast12(o, "front"); }
const LAD = PEOPLE.lad, LADEN = PEOPLE.ladH, LASS = PEOPLE.lass;
const FARMER = cast12({ W: "F", Wd: "f", Lc: "a", N: "a", hat: "straw" });
const FARMER_W = cast12({ W: "F", Wd: "f", Lc: "a", N: "a", coat: "T", cap: "r" });

// A walker's child (9 × 13, facing right): 0–3 walk, 4 jump, 5 slip, 6 stand,
// 7 shaking like the Pfingstl (both arms out).
function child(legs, arms, cap) {
  const g = grid(11, 13), [P, H] = pen(g);
  H(3, 7, 0, cap || "b"); H(2, 8, 1, cap || "b");
  for (let y = 2; y <= 4; y++) H(3, 7, y, "s");
  H(2, 2, 2, "b"); P(5, 3, "k"); P(7, 3, "k");
  for (let y = 5; y <= 8; y++) H(3, 7, y, cap ? "u" : "e");
  if (arms) { H(0, 2, 5 + (arms > 1 ? 1 : 0), "s"); H(8, 10, 5 + (arms > 1 ? 0 : 1), "s"); } else { H(2, 2, 6, "s"); H(8, 8, 7, "s"); }
  H(3, 7, 9, "a");
  H(3 + legs[0], 4 + legs[0], 10, "s"); H(6 + legs[1], 7 + legs[1], 10, "s"); H(3 + legs[0], 4 + legs[0], 11, "s"); H(6 + legs[1], 7 + legs[1], 11, "s");
  H(3 + legs[0], 5 + legs[0], 12, "k"); H(6 + legs[1], 8 + legs[1], 12, "k");
  return out(g);
}
const childSheet = (cap) => [child([-1, 1], 0, cap), child([0, 0], 0, cap), child([1, -1], 0, cap), child([0, 0], 0, cap), child([-1, 1], 1, cap), child([-1, 1], 1, cap), child([0, 0], 0, cap), child([0, 0], 1, cap), child([0, 0], 2, cap)];
const CHILD = childSheet(null), CHILD_W = childSheet("r");

// The Pfingstl (14 × 22): a boy inside a bush of fresh leaves from head to
// foot, no face and no hands, only his two feet below. Frames: 0–3 walk, 4
// jump, 5 slip, 6 stand, 7 shaking his leaves.
function pfingstl(legs = [0, 0], shake = 0) {
  const g = grid(14, 22), [P, H] = pen(g);
  const half = [2, 4, 5, 5, 6, 6, 6, 7, 6, 7, 6, 7, 6, 7, 6, 6, 6, 5, 5, 4]; // a round heap, not a fir, down to his ankles
  half.forEach((w, y) => {
    for (let x = 7 - w; x < 7 + w; x++) {
      const k = hash(x + shake * 2, y + shake), edge = x === 7 - w || x === 6 + w;
      if (edge && (k + y) % 3 === 0) continue;
      P(x, y, k < 2 ? "G" : k < 5 ? "J" : "L");
    }
  });
  for (const [l, x] of [[legs[0], 3], [legs[1], 8]]) { H(x + l, x + 1 + l, 20, "k"); H(x + l, x + 2 + l, 21, "k"); } // only his feet
  return out(g);
}
const PFINGSTL = [pfingstl([-1, 1], 0), pfingstl(), pfingstl([1, -1], 1), pfingstl([0, 0], 1), pfingstl([-1, 1], 1), pfingstl([-2, 2], 0), pfingstl(), pfingstl([0, 0], 2)];

// The ox (24 × 17, facing right): brown, standing, pale horns (bare), a ring
// of green leaves round its neck, a halter. Frames 0–3 walk, 4 head down to
// the grass.
function ox(step, down) {
  const g = grid(24, 17), [P, H, V] = pen(g);
  // the body
  for (let y = 5; y <= 11; y++) H(y === 5 || y === 11 ? 4 : 3, y === 5 ? 15 : 17, y, y > 9 ? "C" : "c");
  H(4, 14, 4, "c");
  V(2, 6, 11, "C"); V(1, 8, 13, "C"); P(1, 14, "a");
  // legs
  const s = [[0, 1], [0, 0], [1, 0], [0, 0]][step];
  [[4, s[0]], [7, s[1]], [13, s[1]], [16, s[0]]].forEach(([x, lift]) => { V(x, 12, 15 - lift, "C"); V(x + 1, 12, 15 - lift, "c"); H(x, x + 1, 16 - lift, "k"); });
  if (down) {
    // the neck down and forward, the muzzle in the grass
    for (let y = 6; y <= 11; y++) H(14 + (y - 6), 18 + Math.min(3, y - 6), y, "c");
    for (let y = 10; y <= 13; y++) H(18, 22, y, "c");
    H(19, 23, 14, "M"); H(19, 23, 15, "M"); P(23, 14, "k"); P(21, 11, "k"); P(17, 10, "C"); P(18, 10, "C");
    P(19, 9, "e"); P(18, 8, "e"); P(18, 7, "e"); P(22, 9, "e"); P(23, 8, "e"); P(23, 7, "e");
    H(19, 22, 13, "a"); // the halter
    H(20, 23, 16, "J"); P(19, 16, "G"); P(22, 15, "G");
  } else {
    for (let y = 4; y <= 9; y++) H(16, 19, y, "c");
    for (let y = 3; y <= 8; y++) H(18, 22, y, "c");
    H(19, 23, 8, "M"); H(20, 23, 9, "M"); P(23, 8, "k");
    P(21, 5, "k"); P(17, 3, "C"); P(17, 4, "C");
    P(19, 2, "e"); P(18, 1, "e"); P(18, 0, "e"); P(22, 2, "e"); P(23, 1, "e"); P(23, 0, "e");
    H(19, 22, 7, "a"); V(20, 5, 7, "a"); // the halter
  }
  // the ring of green leaves round the neck
  const ring = down ? [[18, 6], [17, 7], [16, 8], [15, 9], [15, 10], [15, 11]] : [[15, 3], [15, 4], [16, 5], [16, 6], [17, 7], [17, 8], [18, 9], [19, 10]];
  ring.forEach(([x, y], i) => { P(x, y, i % 2 ? "J" : "G"); P(x + 1, y, i % 2 ? "G" : "J"); if (i % 3 === 1) P(x - 1, y, "L"); });
  return out(g);
}
const OX = [0, 1, 2, 3].map((k) => ox(k)).concat([ox(1, true)]);

// The checked cloth on the grass (40 × 4), the basket with
// its handle, the folded cloth, the loaf and one half of it.
// Frame 0 lies on the grass, tufts at its ends; 1 to 3 wave in the air, held
// by the left end.
const CLOTH = [null, 0, 2.1, 4.2].map((phase) => {
  const g = grid(40, 9), [P, H] = pen(g);
  const dy = (x) => (phase === null ? 4 : 4 + Math.round(Math.sin(x / 4 - phase) * (x / 40) * 2.4));
  for (let y = 1; y <= 3; y++) for (let x = 4 - y; x <= 35 + y; x++) P(x, y + dy(x), ((x >> 1) + y) % 2 ? "n" : "r");
  for (let x = 3; x <= 36; x++) P(x, 4 + dy(x), "d");
  if (phase === null) [[0, 3], [1, 4], [38, 4], [39, 3], [0, 4], [39, 4]].forEach(([x, y]) => P(x, y + 4, x % 2 ? "J" : "G"));
  return out(g);
});
const FOLDED = ["rnrnrnrn", "nrnrnrnr", "rnrnrnrn", "dddddddd"];
const BASKET = ["...aaaa...", "..a....a..", ".a......a.", "bbbbbbbbbb", "blblblblbb", "bblblblblb", ".bbbbbbbb."];
const LOAF = ["..llll..", ".lyllyl.", "llllllll", ".bbbbbb."];
const HALF = [".ll.", "lyll", "llll", ".bb."];

// The birch carried on the shoulder and swung down: its butt in his hand, the
// trunk leaning back deg degrees from upright over the shoulder (it is pinned
// behind his body), the whole crown above and behind him, ribbons hanging
// straight down. Frames: 0 bare at 60°, then ribboned at 60, 45, 30, 15 and 0.
const CARRY_BUTT = [35, 34];
function carried(rib, deg = 60) {
  const g = grid(45, 36), [P] = pen(g), [bx, by] = [CARRY_BUTT[0] - 1, CARRY_BUTT[1] - 1];
  const sn = Math.sin((deg * Math.PI) / 180), cs = Math.cos((deg * Math.PI) / 180);
  // (x, y) of the standing birch, leaning back
  const at = (x, y) => { const t = BH - 1 - y, s = x - 8; return [Math.round(bx - t * sn + s * cs), Math.round(by - t * cs - s * sn)]; };
  const stick = (a, b, ch) => line(g, ...at(...a), ...at(...b), ch);
  for (const [x, y] of [[3, 10], [13, 9], [2, 14], [14, 15]]) stick([8, y - 1], [x, y], "a");
  stick([9, 12], [9, BH - 1], "w");
  stick([8, 4], [8, BH - 1], "n");
  [11, 17, 20, 24, 28].forEach((y) => P(...at(8, y), "k"));
  P(...at(8, BH - 1), "a");
  for (const [cx, cy, r] of CLUSTERS) leaves(P, ...at(cx, cy), r);
  const framed = outlined(g), [Q] = pen(framed);
  if (rib) RIBBONS.forEach(([x0, y0, len, ch]) => {
    const [x, y] = at(x0, y0);
    for (let k = -1; k < len; k++) Q(x + 1, y + 1 + k, ch);
  });
  return out(framed);
}
const SWING = [60, 45, 30, 15, 0];
const CARRIED = [0, 1].flatMap((rib) => SWING.map((deg) => carried(rib, deg)));
// The lantern in the hand after dark (5 × 7).
const LANTERN = ["..k..", ".kkk.", "kYYYk", "kYnYk", "kYYYk", "kYYYk", ".kkk."];
// The ribbons still in her hand: 1 to 4 of them, each one colour.
const BUNCH = [1, 2, 3, 4].map((n) => {
  const g = grid(11, 9), [P, H] = pen(g);
  H(3, 6, 0, "a");
  // fanned out from her fist, air between, the ends apart
  RIBBONS.slice(RIBBONS.length - n).forEach(([, , len, ch], i) => { for (let y = 1; y <= len; y++) P(3 + i + Math.round((i - 1.5) * (y / len) * 2), y, ch); });
  return out(g);
});
// The same bunch tucked through her belt (1 to 4 ribbons), her hands free.
for (let n = 1; n <= 4; n++) {
  const g = grid(11, 9), [P, H] = pen(g);
  H(1, 9, 0, "k"); H(5, 6, 1, "a");
  RIBBONS.slice(RIBBONS.length - n).forEach(([, , , ch], i) => { for (let y = 1; y <= 5; y++) P(4 + i + (y > 2 && i > 1 ? 1 : 0), y + (i === 1 || i === 2 ? 1 : 0), ch); });
  BUNCH.push(out(g));
}
// The first ribbon on its own, knot at (3, 0), as she takes it: 0 hanging in
// calm, 1 in a breeze, 2 and 3 drawn out to her hand.
const KNOT = (() => { const f = BIRCH[birchFrame(1, 0, 0, 0)], y = f.findIndex((r) => r.includes(RIBBONS[0][3])); return [f[y].indexOf(RIBBONS[0][3]), y]; })();
const STRAND = [0, 1, [1, 9], [4, 10]].map((v) => {
  const g = grid(12, 13), [P] = pen(g), [, , len, ch] = RIBBONS[0], dot = (x, y) => { P(3 + x, y, ch); P(4 + x, y, ch); };
  dot(0, 0);
  if (Array.isArray(v)) for (let k = 1; k <= v[1]; k++) dot(Math.round((v[0] * k) / v[1]), k);
  else for (let k = 0; k < len; k++) dot(-v * Math.round((k * k) / len * 0.8), 1 + k - v * Math.round((k * k) / len * 0.2));
  return out(g);
});
// A falling leaf (3 × 3).
const LEAF = [".J.", "JLG", ".G."];
// The farmer leading the ox on its rope, one picture so the ox stays on its
// lead (42 × 19): frames 0–3 walk, 4 jump, 5 slip, 6 the ox grazing while he
// waits, 7 a gentle tug.
function leading(k, man) {
  const g = grid(42, 19), down = k > 5, step = k > 3 ? 1 : k;
  if (k === 7) line(g, 22, 15, 31, 11, "a");
  else if (down) { line(g, 22, 15, 27, 17, "a"); line(g, 27, 17, 31, 11, "a"); }
  else { const [x, y] = k === 4 ? [31, 7] : k === 5 ? [30, 8] : [31, 11]; line(g, 22, 9, 27, 13, "a"); line(g, 27, 13, x, y, "a"); }
  const f = stamp(stamp(out(g), down ? OX[4] : OX[step], 0, 2), man[k === 7 ? 0 : k > 5 ? FR.stand : k], 30, 0);
  // his near hand closed round the rope's end (leaping, that hand is up already)
  return k === 4 || k === 5 ? f : f.map((row, y) => (y === 11 || y === 12 ? `${row.slice(0, 32)}ss${row.slice(34)}` : row));
}
const ledSheet = (man) => [0, 1, 2, 3, 4, 5, 6, 7].map((k) => leading(k, man));
const LED = ledSheet(FARMER), LED_W = ledSheet(FARMER_W);

// Dark glasses over the eyes, on every frame with a face.
const shadesRow = (f) => { const y = f.findIndex((r) => r.includes("sksk")); return y < 0 ? null : [y, f[y].indexOf("sksk"), f[y].indexOf("sksk") + 3]; };

// every figure's sheet, by name
const BODIES = { ...PEOPLE, child: CHILD, childW: CHILD_W, oxled: LED, oxledW: LED_W, pfingstl: PFINGSTL };
const ART = {
  birch: { frames: BIRCH, ring: false, pal: PF_PAL },
  house: { frames: HOUSE, pal: PF_PAL },
  cloth: { frames: CLOTH, pal: PF_PAL },
  folded: { frames: [FOLDED], pal: PF_PAL },
  basket: { frames: [BASKET], pal: PF_PAL },
  loaf: { frames: [LOAF], pal: PF_PAL },
  half: { frames: [HALF], pal: PF_PAL },
  winlit: { frames: [WINLIT], ring: false, pal: PF_PAL },
  carried: { frames: CARRIED, ring: false, pal: PF_PAL },
  lantern: { frames: [LANTERN], pal: PF_PAL },
  bunch: { frames: BUNCH, ring: false, pal: PF_PAL },
  strand: { frames: STRAND, ring: false, pal: PF_PAL },
  leaf: { frames: [LEAF], ring: false, pal: PF_PAL },
};
for (const [name, frames] of Object.entries(BODIES)) {
  ART[name] = { frames, pal: PF_PAL };
  const oxled = name.startsWith("oxled"), bush = name === "pfingstl";
  ART[`${name}Snow`] = { frames: snowTop(frames, { rel: true, maxRow: oxled ? 6 : bush ? 4 : 2 }), ring: false, pal: PF_PAL };
  if (!bush && !name.startsWith("child")) ART[`${name}Shades`] = { frames: shadesOn(frames, shadesRow), ring: false, pal: PF_PAL };
}
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The birch's leaves: snow on them, limp in a freeze, else fresh.
const leafOf = (ctx) => (ctx.family === "snow" ? 2 : ctx.band === "freezing" ? 1 : 0);
// The house front's frame: the lamp lit when lamps are, snow on the eaves,
// the window lit in the evening and in fog (at night the house sleeps), but
// not in Saturday's last light, when the birch goes up.
const bright = (ctx) => (ctx.lastPhase || "night") !== "night"; // no night comes
const lastLight = (ctx) => ctx.part === "lead" && bright(ctx) && ctx.phase === ctx.lastPhase;
const houseFrame = (ctx) => (ctx.family === "snow" ? 2 : 0) + (lampsLit(ctx) ? 1 : 0) + ((ctx.phase === "dusk" || ctx.family === "fog") && !lastLight(ctx) ? 8 : 0) + (ctx.phase === "night" ? 32 : 0);
// Cold enough for coats and caps.
const winter = (ctx) => ctx.family === "snow" || ctx.band === "freezing";
// What the weather and the light change on a birch, and on the house with its
// birch: another key, another picture.
// The ribbons' wind, [level, the second picture]: by the condition (rain
// hangs them wet, a storm and "windy" stream them), else by the wind's speed:
// still in calm, lifted in a breeze, streaming from 8 m/s.
function ribWind(ctx) {
  const w = windOf(ctx), ms = ctx.windMs;
  if (w === 0) return [0, 1];
  if (w === 1 && Number.isFinite(ms)) return [ms < 1.5 ? 0 : ms >= 8 ? 2 : 1, 0];
  return [w, 0];
}
// The context with the wind speed the card has read.
const withWind = (run, ctx) => ({ ...ctx, windMs: run.owner && run.owner._sc ? run.owner._sc.windMs : NaN });
const birchLook = (ctx) => `${leafOf(ctx)}${ribWind(ctx)}`;
const doorLook = (ctx) => `${houseFrame(ctx)}${birchLook(ctx)}`;
// May a cloth be laid on the grass?
const sitsOut = (ctx) => !["rain", "storm", "snow", "exceptional"].includes(ctx.family) && ctx.band !== "freezing";
// The heat of the day: hot, by day, and dry.
const heatOfDay = (ctx) => ctx.band === "hot" && (ctx.phase === "morning" || ctx.phase === "afternoon") && sitsOut(ctx);
// How a walk goes: to the birch's door out of the rain, to a rest in its
// shade in the heat of the day, else straight on.
const walkWay = (ctx) => (ctx.family === "rain" || ctx.family === "storm" ? "shelter" : heatOfDay(ctx) ? "shade" : "stroll");
// The mark of an opener seen: the birch once for the night, her finding it
// once for the dawn, the ribbons once for the day, the ox and the Pfingstl once a morning and once an afternoon.
const markOf = (opener, phase) => ({ fasten: "birch", tie: "tied", greet: "found" }[opener] || `${opener}-${phase}`);
// One sequence's scene. seen: the marks of the date so far.
// → { scene, opener?, way, birch, stand }: opener plays first, until it
// was seen, then scene. birch: the door's birch: "none" (not yet there),
// "fasten" (being put up), "stands". stand: the birch the ribbons are tied on
// is out.
function plan(ctx, seen = {}) {
  const c = cell(ctx); // 0 small hours, 1 dawn, 2 morning, 3 afternoon, 4 dusk, 5 night
  const picnic = !sitsOut(ctx) || heatOfDay(ctx) ? "walk" : "picnic";
  const p = { scene: "walk", opener: null, way: walkWay(ctx), birch: "stands", stand: false };
  if (ctx.part === "lead") {
    p.scene = ["quiet", "carry", "carry", "walk", "carry", "admire"][c];
    p.birch = "none";
    if (c === 3) Object.assign(p, { opener: "tie", stand: true });
    if (c === 4) Object.assign(p, seen.tied ? { stand: false } : { opener: "tie", stand: true });
    // the night, or the last of the light where none comes, after the tying
    if (c === 5 || (lastLight(ctx) && (seen.tied || seen.birch))) Object.assign(p, { opener: "fasten", scene: "admire", birch: "fasten", stand: false });
  } else if (!ctx.dayIndex) {
    if (c === 0) Object.assign(p, { scene: "quiet", opener: "fasten", birch: "fasten" });
    else if (c === 1) p.opener = "greet";
    else if (c === 2) p.opener = bright(ctx) && !seen.found ? "greet" : "ox";
    else if (c === 3) Object.assign(p, { scene: picnic, opener: "ox" });
    else if (c === 4 && ctx.band === "hot" && sitsOut(ctx)) p.scene = "picnic"; // the heat of the day over
    else if (c === 5) p.scene = "lantern";
  } else {
    if (c === 0) p.scene = "quiet";
    else if (c === 5) p.scene = "lantern";
    else if (c === 2) p.opener = "pfingstl";
    else if (c === 3) Object.assign(p, { scene: picnic, opener: "pfingstl" });
    else if (c === 4 && ctx.band === "hot" && sitsOut(ctx)) p.scene = "picnic";
  }
  if (p.opener && seen[markOf(p.opener, ctx.phase)]) {
    if (p.opener === "fasten") p.birch = "stands";
    p.opener = null;
  }
  return p;
}
// The date's record; the small hours of Whit Sunday go on from Saturday's
// evening (one night, two dates).
function dateOf(run, ctx) {
  const had = run.owner.pfDate, night = had && had.day === run.day - 1 && ctx.part === "day" && !ctx.dayIndex && had.st.birch;
  return diaryOf(run, "pfDate", { st: night ? { birch: true } : {} });
}

// ---- decorations
const DOOR_AT = 0.62;
// The narrowest card for the house with its window, and for the door without.
const WINDOW_MIN = 200, HOUSE_MIN = 170;
// px in the door decoration's box (and the birch's own): the trunk, the
// house's box (the birch beside the door), the middle of the door, the lamp.
const TRUNK = (ML + 1 + 9) * 2, HOUSE_DX = 52, DOOR_C = HOUSE_DX + 17, LAMP_X = HOUSE_DX + 36, LAMP_Y = 28;
const DOOR_W = HOUSE_DX + 56, DOOR_H = 68, DOOR_IN = 2;
// The birch drawn in a box at (x, y), its ribbons stirring with the wind.
function birchHtml(S, ctx, x, y, rib, cls = "birch") {
  const [w, flip] = ribWind(ctx);
  return frameHtml(S.birch, birchFrame(rib, leafOf(ctx), w, flip), x, y, { cls });
}
function stir(run, el, ctx, rib) {
  const [w] = ribWind(ctx);
  if (!el || w === 0 || !rib) return;
  run.loop(el.querySelector("img"), sprites().birch.w, [0, 1400, 700, 380][w], 2, birchFrame(rib, leafOf(ctx), w, 0));
}
// A house front with the birch beside its door, or on a page whose every card
// is too narrow for it the birch alone. data.birch: it stands there.
function doorDecor(run, S, ctx, shown) {
  const cards = DECOR.forPass(run.owner), house = !cards.length || cards.some((c) => c.width >= HOUSE_MIN);
  return run.decorate({
    id: "pfingsten-door", zone: "centre-top", at: DOOR_AT, w: house ? DOOR_W : S.birch.w, h: DOOR_H, inset: DOOR_IN, sink: 3,
    data: { cards: new Set(), birch: shown, open: false, window: false, lift: false, house, look: doorLook(ctx) },
    pick: pickWide,
    draw: (box) => {
      const ctx = withWind(run, box.ctx || {}), blind = box.card && box.card.width < WINDOW_MIN ? 16 : 0;
      const f = houseFrame(ctx) + (box.data.open ? 4 : 0) + blind;
      const front = !house ? "" : (lampsLit(ctx) ? glowHtml(48, LAMP_X, LAMP_Y) : "") + frameHtml(S.house, f, HOUSE_DX, DOOR_H - S.house.h, { cls: "house" })
        + (blind ? "" : frameHtml(S.winlit, 0, HOUSE_DX, DOOR_H - S.house.h, { cls: "winlit", style: `opacity:${box.data.window ? 1 : 0};` }));
      const rib = box.data.lift ? 5 : 4, y = DOOR_H - S.birch.h;
      box.el.innerHTML = `${front}${box.data.birch ? birchHtml(S, ctx, 0, y, rib) : ""}`
        + (box.data.lift ? frameHtml(S.strand, Math.min(1, ribWind(ctx)[0]), (KNOT[0] - 3) * 2, y + KNOT[1] * 2, { cls: "strand" }) : "");
      if (box.data.birch) stir(run, box.el.querySelector(".birch"), ctx, rib);
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
}
// The widest platform with a blank spot above it, kept for the window: one
// with room beside the door, else any it fits on.
function pickWide(cards, d) {
  const kept = cards.filter((c) => d.data.cards.has(c.el));
  if (kept.length) return kept.slice(0, 1);
  const from = (w) => blankFirst(cards.filter((c) => c.width >= w && c.top < innerHeight * 0.85).sort((a, b) => b.width - a.width || a.top - b.top), d)[0];
  const best = (d.data.house && (from(WINDOW_MIN) || from(HOUSE_MIN))) || from(d.w + 2 * d.inset);
  if (!best) return [];
  d.data.cards.add(best.el);
  return [best];
}
const held = (st, own) => new Set([st.door, st.village, st.stand].filter((d) => d && d !== own && !d.dead).flatMap((d) => [...d.data.cards]));
const pickOther = (st, minW) => (cards, d) => keepChoice(cards, d.data.cards, 1, (c) => c.width >= minW && !held(st, d).has(c.el));
// A birch standing on its own on a card: for the ribbons to be tied on (the
// eve), or elsewhere in the village (the days); on a narrower card when no
// other is free.
function standDecor(run, st, S, ctx, id, rib) {
  return run.decorate({
    id, zone: "centre-top", at: 0.3, w: S.birch.w, h: S.birch.h, inset: 8, sink: 3,
    data: { cards: new Set(), rib, look: birchLook(ctx), planted: id !== "pfingsten-stand" || !!st.D.st.tied },
    pick: (cards, d) => {
      const own = pickOther(st, 120)(cards, d);
      return own.length ? own : pickOther(st, S.birch.w + 16)(cards, d);
    },
    draw: (box) => {
      const ctx = withWind(run, box.ctx || {});
      box.el.innerHTML = box.data.planted ? birchHtml(S, ctx, 0, 0, box.data.rib) : "";
      stir(run, box.el.querySelector(".birch"), ctx, box.data.rib);
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
}
// The birch at the door, from now on and for the rest of the date; fade:
// false when the one swung into place stands there already.
function showBirch(st, fade = true) {
  const d = st.door;
  diaryMark(st.D, "birch");
  if (!d || d.dead || d.data.birch) return;
  d.data.birch = true;
  DECOR.redraw(d);
  const el = fade && firstBox(d) && firstBox(d).el.querySelector(".birch");
  if (el) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" });
}
// The birch in his hand, at its place in the decoration's box (x + TRUNK),
// swung from his shoulder to upright there, or (up) lifted back; a: facing
// right.
function carriedAt(run, a, box) {
  return [box.x + TRUNK - (a.x - a.w / 2 + 32), box.y + box.h - 2 - (a.y - a.h + 2 + 26)];
}
async function swing(C, run, a, tree, box, ribbed, up) {
  const S = sprites(), [dx, dy] = carriedAt(run, a, box), n = SWING.length - 1, first = ribbed ? SWING.length : 0;
  const at = (j) => ({ transform: `translate(${Math.round((dx * j) / n)}px,${Math.round((dy * j) / n - 8 * Math.sin((Math.PI * j) / n))}px)` });
  for (let i = 1; i <= n; i++) {
    const k = up ? n - i : i;
    setFrame(tree, S.carried, first + k);
    if (i === 2) C.pose(a, FR.push, 1);
    run.fx(tree, [at(up ? k + 1 : k - 1), at(k)], { duration: 220, fill: "forwards" });
    if (!(await C.wait(220))) return false;
  }
  return true;
}
// The birch for the tying stands there from now on.
const plant = (st) => setDecor(st.stand, "planted", true);
// The ribbons on the standing birch (n of them tied by now).
function tieRibbons(run, st, n) {
  const d = st.stand;
  if (n >= 4) diaryMark(st.D, "tied");
  if (!d || d.dead || d.data.rib >= n) return;
  fadeFrame(run, d, n, 140, "rib");
}
// Mark an opener as seen once its actor is on view.
function markSeen(run, st, el, mark) {
  follow(run, el, (pos) => {
    if (!st.D.st[mark] && shown(el) && pos.left >= 0 && pos.left + pos.w <= innerWidth && pos.top < innerHeight - pos.h / 2) diaryMark(st.D, mark);
  });
}

// ---- the people (name: their actor's, written out for the self-test's descriptor)
const KINDS = {
  lad: { name: "lad", umbrella: [7, -16], mouth: [6, 12] },
  lass: { name: "lass", umbrella: [7, -16], mouth: [6, 12] },
  wm: { name: "walkerm", umbrella: [7, -16], mouth: [6, 12] },
  ww: { name: "walkerw", umbrella: [7, -16], mouth: [6, 12] },
  child: { name: "child", umbrella: [-2, -16], mouth: [4, 8] },
  oxled: { name: "oxled", umbrella: null, mouth: [34, 12] },
  pfingstl: { name: "pfingstl", umbrella: null, mouth: null },
};
// The sheet a kind wears now: coats in the cold, his jacket at night, her
// cardigan at dawn; hold: a hand forward (carrying something, an umbrella).
function bodyOf(kind, ctx, hold) {
  if (kind === "pfingstl") return kind;
  if (kind === "child" || kind === "oxled") return kind + (winter(ctx) ? "W" : "");
  const extra = winter(ctx) ? "W" : kind === "lad" && ctx.phase === "night" ? "J" : kind === "lass" && ctx.phase === "dawn" ? "C" : "";
  return kind + extra + (hold ? "H" : "");
}
// m: { kind, carry ("bare" | "ribboned"), lantern, bunch, basket, folded }.
// Whoever carries the birch has no hand free for an umbrella.
const wet = (ctx) => ctx.family === "rain" || ctx.family === "storm";
const bodyFor = (m, ctx) => bodyOf(m.kind, ctx, m.carry || m.bunch || m.basket || m.folded || m.lantern || (wet(ctx) && !!KINDS[m.kind].umbrella));
function dressAs(run, S, ctx, m, look) {
  return (el) => {
    const k = KINDS[m.kind], body = bodyFor(m, ctx);
    if (m.carry) { // behind his body, over the shoulder; the butt just past his hand
      const [bx, by] = CARRY_BUTT;
      el.fl.insertBefore(frameEl(S.carried, m.carry === "ribboned" ? SWING.length : 0, 30 - 2 * bx, 24 - 2 * by, { attrs: 'data-look="carried"' }), el.fl.firstChild);
    }
    if (m.lantern) wearFrame(el, S.lantern, 13, 22, "lantern");
    if (m.bunch) wearFrame(el, S.bunch, 13, 19, "bunch", 3);
    if (m.basket) wearFrame(el, S.basket, 17, 18, "basket");
    if (m.folded) wearFrame(el, S.folded, 16, 18, "folded");
    LOOKS.dress(run, el, look, { umbrella: (!m.carry && k.umbrella) || undefined, strips: { snow: S[`${body}Snow`], shades: S[`${body}Shades`] }, glow: 76, mouth: k.mouth || undefined });
  };
}
const addActor = (C, run, ctx, m, look) => C.actor(sprites()[bodyFor(m, ctx)], KINDS[m.kind].name, { dress: dressAs(run, sprites(), ctx, m, look) });
const speedOf = (look, v) => ({ speed: v * (look.hurry ? LOOKS.HURRY : 1), cycle: 480 / (look.hurry ? LOOKS.HURRY : 1) });

// ---- coming and going along one card
// The card a decoration stands on, to walk along; null (the bottom edge) on a
// page with nothing wide enough, or one row of cards.
function cardOf(run, st, on) {
  const box = firstBox(on), cards = DECOR.forPass(run.owner);
  return st.door.data.house && box && cards.length >= 2 ? cards.find((q) => q.el === box.card.el) || null : null;
}
// Where a walker going dir starts, lag px behind: off the screen where the
// card reaches its side of it, else at the card's end, fading in.
function entry(C, a, c, dir) {
  const off = a.w + trailing(a.el) + 2;
  if (dir > 0) return c.l <= 40 ? { x: -off, off: true } : { x: c.l + 12, off: false };
  return c.r >= C.vw - 40 ? { x: C.vw + off, off: true } : { x: c.r - 12, off: false };
}
async function comeIn(C, a, L, dir, to, o = {}) {
  const e = entry(C, a, L.c, dir), lag = o.lag || 0, speed = o.speed || a.speed;
  if (!e.off && lag && !(await C.wait((lag / speed) * 1000))) return false;
  C.place(a, e.off ? e.x - dir * lag : e.x, L.y, dir);
  C.pose(a, -1, dir);
  if (!e.off) C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 500);
  return C.walk(a, L, to, speed);
}
async function goOut(C, a, L, dir, speed) {
  const e = entry(C, a, L.c, -dir);
  if (e.off) return C.walk(a, L, e.x, speed);
  if (!(await C.walk(a, L, e.x, speed))) return false;
  return C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 450);
}
// A scene along card c, coming from side: script(C, L).
function onCard(run, ctx, c, side, v, script, o = {}) {
  const look = LOOKS.of(ctx);
  return castPass(run, { side, legs: [cardLeg(c, side, 0)], ...speedOf(look, v), stand: FR.stand, halt: (C) => { if (o.halt) o.halt(C); C.actors.forEach((a) => C.pose(a, FR.jump)); } }, (C, [L]) => script(C, L, look));
}
// The same people along the bottom edge, one behind the other (no stops);
// o.pass(A) halfway; o.mark: the date has seen it.
function along(run, st, ctx, side, who, o = {}) {
  const look = LOOKS.of(ctx), sp = speedOf(look, o.speed || 48);
  return castPass(run, { side, legs: null, ...sp }, async (C) => {
    const A = {};
    for (const m of who) A[m.kind] = addActor(C, run, ctx, m, look);
    if (o.mark) markSeen(run, st, A[who[0].kind].el, o.mark);
    const ms = Math.min(16000, ((C.vw + 80) / sp.speed) * 1000);
    if (o.pass) C.wait(ms / 2).then((ok) => ok && o.pass(A));
    await Promise.all(who.map((m, i) => C.wait((i * 1000 * (o.gap || 45)) / sp.speed).then((ok) => ok && C.stroll(A[m.kind], side, ms))));
  });
}
// The x of a point `dx` px into the door decoration's box (or the stand's).
const spot = (run, on, dx) => firstBox(on).x + dx;

// ---- the scenes
// Two walkers stroll past the house and one points at the birch; in rain to
// the door's shelter, one on each side of it (the door and its lamp stay in
// view), in the heat of the day to sit in the birch's shade.
function walk(run, st, ctx, side, way) {
  const who = [{ kind: "ww" }, { kind: "wm" }], c = cardOf(run, st, st.door);
  if (!c) return along(run, st, ctx, side, who);
  return onCard(run, ctx, c, side, 44, async (C, L, look) => {
    const A = addActor(C, run, ctx, who[0], look), B = addActor(C, run, ctx, who[1], look);
    const at = (dx) => spot(run, st.door, dx), room = at(TRUNK - 62) >= c.l;
    let spots = way === "shade" ? [at(TRUNK - (room ? 16 : 24)), at(TRUNK + (room ? -46 : 24))]
      : way === "shelter" ? [at(TRUNK - 46) >= c.l + 8 ? at(TRUNK - 46) : at(DOOR_C + 76), at(DOOR_C + 48)]
      : room ? [at(TRUNK - 22), at(TRUNK - 54)] : [at(DOOR_C + 40), at(DOOR_C + 66)];
    // whoever leads takes the farther place: nobody walks through the other
    const [lo, hi] = [...spots].sort((p, q) => p - q), lead = side > 0 ? [hi, lo] : [lo, hi];
    const both = await Promise.all([comeIn(C, A, L, side, lead[0]), comeIn(C, B, L, side, lead[1], { lag: 30 })]);
    if (!both.every(Boolean)) return;
    const near = A.x > B.x ? A : B, far = near === A ? B : A;
    if (way === "shade") { if (!(await C.hold([[A, FR.ground, A.x < at(TRUNK) ? 1 : -1], [B, FR.ground, B.x < at(TRUNK) ? 1 : -1]], 5000))) return; }
    else if (way === "shelter") { if (!(await C.hold([[A, FR.stand, 1], [B, FR.stand, -1]], 4500))) return; }
    else if (room) { if (!(await C.hold([[near, FR.point, 1], [far, FR.look, 1]], 2200))) return; }
    else if (!(await C.hold([[near, FR.look, -1], [far, FR.point, -1]], 2200))) return;
    await Promise.all([goOut(C, A, L, side), goOut(C, B, L, side)]);
  });
}
// The house at night, or before anything has happened: nothing else.
const quiet = (run) => run.sleep(10000);
// A walker with a lantern stops by the door and holds it up to the birch.
function lantern(run, st, ctx, side) {
  const who = { kind: "ww", lantern: true }, c = cardOf(run, st, st.door);
  if (!c) return along(run, st, ctx, side, [who], { speed: 40 });
  return onCard(run, ctx, c, side, 40, async (C, L, look) => {
    const a = addActor(C, run, ctx, who, look), lamp = a.el.querySelector('[data-look="lantern"]');
    const x = spot(run, st.door, TRUNK - 26);
    if (!(await comeIn(C, a, L, side, x >= c.l + 14 ? x : spot(run, st.door, DOOR_C + 40)))) return;
    const d = x >= c.l + 14 ? 1 : -1, lift = (up) => run.fx(lamp, [{ transform: `translate(${up ? 0 : 5}px,${up ? 0 : -12}px)` }, { transform: `translate(${up ? 5 : 0}px,${up ? -12 : 0}px)` }], { duration: 450, fill: "forwards", easing: "ease-in-out" });
    C.pose(a, FR.raise, d);
    lift(true);
    if (!(await C.hold([[a, FR.raise, d]], 2600))) return;
    lift(false);
    if (!(await C.hold([[a, FR.front, d]], 600))) return;
    await goOut(C, a, L, side);
  });
}
// The eve by day: he carries a young birch on his shoulder (the ribboned one
// once the ribbons are tied), she two steps behind with the ribbons, skipping
// once to catch up.
function carry(run, st, ctx, side) {
  const tied = !!st.D.st.tied, stand = st.stand;
  const at = tied && stand && !stand.dead && stand.data.planted ? cardOf(run, st, stand) : null;
  if (at) return takeUp(run, st, ctx, at);
  const who = [{ kind: "lad", carry: tied ? "ribboned" : "bare" }, { kind: "lass", bunch: !tied }], c = cardOf(run, st, st.door);
  if (!c) return along(run, st, ctx, side, who, { gap: 74 });
  return onCard(run, ctx, c, side, 40, async (C, L, look) => {
    const a = addActor(C, run, ctx, who[0], look), b = addActor(C, run, ctx, who[1], look);
    const walking = comeIn(C, a, L, side, entry(C, a, c, -side).x).then((ok) => ok && goOut(C, a, L, side));
    const her = async () => {
      const mid = (c.l + c.r) / 2 - side * 30;
      if (!(await comeIn(C, b, L, side, mid, { lag: 94 }))) return false;
      // the skip: a little hop forward
      if (!(await C.jump(b, b.x + side * 22, L.y, 12, FR.jump, 380))) return false;
      return goOut(C, b, L, side);
    };
    await Promise.all([walking, her()]);
  });
}
// The ribboned birch from where it was tied: he lifts it to his shoulder and
// carries it off, she behind him.
function takeUp(run, st, ctx, c) {
  return onCard(run, ctx, c, 1, 40, async (C, L, look) => {
    const S = sprites(), a = addActor(C, run, ctx, { kind: "lad" }, look), b = addActor(C, run, ctx, { kind: "lass" }, look);
    const stop = spot(run, st.stand, TRUNK - 14);
    let lifted;
    const up = new Promise((done) => { lifted = done; });
    const him = async () => {
      if (!(await comeIn(C, a, L, 1, stop))) return lifted(false);
      C.pose(a, FR.reach, 1);
      if (!(await C.wait(500))) return lifted(false);
      const box = firstBox(st.stand), [bx, by] = CARRY_BUTT;
      const tree = frameEl(S.carried, 2 * SWING.length - 1, 30 - 2 * bx, 24 - 2 * by, { attrs: 'data-look="carried"' });
      const [dx, dy] = carriedAt(run, a, box);
      tree.style.transform = `translate(${Math.round(dx)}px,${Math.round(dy)}px)`;
      a.el.fl.insertBefore(tree, a.el.fl.firstChild);
      setDecor(st.stand, "planted", false);
      C.swap(a, S[bodyFor({ kind: "lad", carry: "ribboned" }, ctx)]);
      if (!(await swing(C, run, a, tree, box, true, true))) return lifted(false);
      lifted(true);
      return goOut(C, a, L, 1);
    };
    const her = async () => {
      if (!(await comeIn(C, b, L, 1, stop - 44, { lag: 74 })) || !(await up)) return false;
      if (!(await C.wait(900)) || !(await C.jump(b, b.x + 22, L.y, 12, FR.jump, 380))) return false;
      return goOut(C, b, L, 1);
    };
    await Promise.all([him(), her()]);
  });
}
// What he or she holds fades out where it is (no longer marked as held).
function dropLook(run, a, name) {
  const e = a && a.el.querySelector(`[data-look="${name}"]`);
  if (!e) return;
  e.removeAttribute("data-look");
  const gone = () => e.remove();
  run.fx(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, easing: "ease-in-out", fill: "forwards" }).finished.then(gone, gone);
}
// The eve's afternoon: he holds the trunk, she ties the four ribbons on one
// after another, a reach up with both hands each; the bunch in her hand is one
// shorter each time. Then both step back and look.
function tie(run, st, ctx, side) {
  const stands = !!(st.stand && st.stand.data.planted), c = cardOf(run, st, st.stand);
  const who = [{ kind: "lass", bunch: true }, { kind: "lad", carry: stands ? undefined : "bare" }];
  if (!c) return along(run, st, ctx, side, who, { pass: (A) => { plant(st); tieRibbons(run, st, 4); dropLook(run, A.lass, "bunch"); } });
  return onCard(run, ctx, c, 1, 50, async (C, L, look) => {
    const a = addActor(C, run, ctx, who[0], look), b = addActor(C, run, ctx, who[1], look);
    const hers = spot(run, st.stand, TRUNK + 19), his = spot(run, st.stand, TRUNK - 14), away = hers + 14;
    // he brings the young birch from one side, she the ribbons from the other
    const him = async () => {
      if (!(await comeIn(C, b, L, 1, his))) return false;
      const tree = b.el.querySelector('[data-look="carried"]');
      if (!tree) return true;
      C.pose(b, FR.reach, 1);
      if (!(await C.wait(300)) || !(await swing(C, run, b, tree, firstBox(st.stand), false, false))) return false;
      plant(st);
      tree.remove();
      C.swap(b, sprites()[bodyFor({ kind: "lad" }, ctx)]);
      return true;
    };
    const both = await Promise.all([comeIn(C, a, L, -1, away), him()]);
    if (!both.every(Boolean)) return;
    C.pose(b, FR.sit, 1); // on one knee, the trunk in his hand
    const bunch = a.el.querySelector('[data-look="bunch"]');
    for (let k = 1; k <= 4; k++) {
      if (!(await C.walk(a, L, hers, 30))) return;
      setFrame(bunch, sprites().bunch, 8 - k); // through her belt: both hands are busy
      bunch.style.transform = "translate(-9px,6px)";
      if (!(await C.hold([[a, FR.high, -1]], 800))) return;
      tieRibbons(run, st, k);
      if (!(await C.wait(300))) return;
      bunch.style.transform = "";
      if (k < 4) setFrame(bunch, sprites().bunch, 3 - k);
      else bunch.remove();
      // a step back: the new ribbon hangs in full view
      if (!(await C.walk(a, L, away, 30)) || !(await C.hold([[a, FR.front, -1]], 900))) return;
    }
    if (!(await C.walk(b, L, his - 14, 30))) return;
    if (!(await C.hold([[a, FR.look, -1], [b, FR.look, 1]], 2200))) return;
    await Promise.all([goOut(C, a, L, 1), goOut(C, b, L, 1)]);
  });
}
// The night: he comes with the ribboned birch, on tiptoe for the last steps,
// swings it down from his shoulder beside the door and presses it to the
// wall; the window lights, he freezes, hurries off and looks back once.
function fasten(run, st, ctx) {
  const who = { kind: "lad", carry: "ribboned" }, c = cardOf(run, st, st.door);
  const put = (A) => { dropLook(run, A.lad, "carried"); showBirch(st); };
  if (!c) return along(run, st, ctx, 1, [who], { pass: put });
  const lit = lampsLit(ctx) && !lastLight(ctx), light = (on) => {
    const d = st.door;
    if (!d || d.dead || d.data.window === on) return;
    d.data.window = on;
    for (const b of boxesOf(d)) {
      const w = b.el.querySelector(".winlit");
      if (w) run.fx(w, [{ opacity: on ? 0 : 1 }, { opacity: on ? 1 : 0 }], { duration: 300, fill: "forwards" });
    }
  };
  const set = () => onCard(run, ctx, c, 1, 46, async (C, L, look) => {
    const S = sprites(), a = addActor(C, run, ctx, who, look), stop = spot(run, st.door, TRUNK - 14);
    if (!(await comeIn(C, a, L, 1, stop - 44))) return;
    // slow steps, heels up
    C.pose(a, FR.toe, 1);
    a.strips.forEach((img) => a.walk.push(run.loop(img, a.w, 900, 2, FR.toe)));
    const toe = bob(run, a, [0, -3, 0], { duration: 450, iterations: Infinity }), from = a.x;
    const there = await C.move(a.el, [C.at(a, from, a.y), C.at(a, stop, a.y)], ((stop - from) / 13) * 1000);
    a.x = stop;
    if (toe) toe.cancel();
    if (!there) return;
    C.pose(a, FR.reach, 1);
    if (!(await C.wait(400))) return;
    // the swing: from the shoulder to upright in one arc, its foot to its place
    const tree = a.el.querySelector('[data-look="carried"]'), box = firstBox(st.door);
    if (tree && box) {
      if (!(await swing(C, run, a, tree, box, true, false))) return;
      showBirch(st, false);
      tree.remove();
    } else showBirch(st);
    C.swap(a, S[bodyFor({ kind: "lad" }, ctx)]);
    // pressed to the wall with both hands (in a storm until the gust is past)
    const gust = ctx.family === "storm";
    for (let k = 0; k < (gust ? 5 : 2); k++) {
      if (!(await C.hold([[a, FR.push, 1]], 450))) return;
      run.fx(a.el.sq, [{ transform: "translateX(0px)" }, { transform: "translateX(2px)" }, { transform: "translateX(0px)" }], { duration: 300 });
    }
    if (!(await C.wait(300))) return;
    if (lit) light(true);
    if (!(await C.hold([[a, FR.stand, 1]], 1100))) return; // he freezes
    if (!(await C.walk(a, L, stop - 58, 90))) return;
    if (!(await C.hold([[a, FR.look, 1]], 1300))) return; // one look back
    if (!(await goOut(C, a, L, -1, 80))) return;
    if (lit) light(false);
  }, { halt: () => light(false) });
  // still standing where it was tied (no night came between): he fetches it
  const at = st.stand && !st.stand.dead && st.stand.data.planted ? cardOf(run, st, st.stand) : null;
  return at ? takeUp(run, st, ctx, at).then(set) : set();
}
// He passes once more, stops, looks up at the birch and goes.
function admire(run, st, ctx, side) {
  const who = { kind: "lad" }, c = cardOf(run, st, st.door);
  if (!c) return along(run, st, ctx, side, [who], { speed: 40 });
  return onCard(run, ctx, c, -1, 40, async (C, L, look) => {
    const a = addActor(C, run, ctx, who, look), x = spot(run, st.door, TRUNK - 24);
    if (!(await comeIn(C, a, L, -1, x >= c.l + 14 ? x : spot(run, st.door, DOOR_C + 40)))) return;
    if (!(await C.hold([[a, FR.look, x >= c.l + 14 ? 1 : -1]], 2800))) return;
    await goOut(C, a, L, -1);
  });
}
// Sunday's dawn: the door opens, she steps out, sees the birch and raises
// both hands to her face, lets one ribbon run through her fingers, looks up
// and down the street and goes in.
async function greet(run, st, ctx) {
  const look = LOOKS.of(ctx), c = cardOf(run, st, st.door);
  if (!c) return walk(run, st, ctx, 1, walkWay(ctx));
  const open = (v) => setDecor(st.door, "open", v), m = { kind: "lass" };
  try {
    return await onCard(run, ctx, c, -1, 30, async (C, L) => {
      const S = sprites(), a = addActor(C, run, ctx, m, look), door = spot(run, st.door, DOOR_C), by = spot(run, st.door, KNOT[0] * 2 + 19);
      C.place(a, door + 8, L.y, -1);
      a.el.style.opacity = "0";
      if (!(await C.wait(1800))) return;
      open(true);
      if (!(await C.wait(600)) || !(await throughDoor(C, a, door, true, { d: -1, stand: FR.stand, ms: 700 }))) return;
      if (!(await C.wait(500))) return;
      if (!(await C.hold([[a, FR.face, -1]], 2400))) return;
      diaryMark(st.D, markOf("greet"));
      if (!(await C.walk(a, L, by))) return;
      if (!(await C.hold([[a, FR.reach, -1]], 500))) return;
      // she takes the hanging ribbon, lifts it and lets it fall back
      const calm = Math.min(1, ribWind(withWind(run, ctx))[0]), show = (f) => { for (const b of boxesOf(st.door)) setFrame(b.el.querySelector(".strand"), S.strand, f); };
      setDecor(st.door, "lift", true);
      for (const [f, pose, ms] of [[calm, FR.reach, 250], [2, FR.raise, 250], [3, FR.raise, 2200], [2, FR.reach, 250], [calm, FR.reach, 300]]) {
        show(f);
        if (!(await C.hold([[a, pose, -1]], ms))) return;
      }
      setDecor(st.door, "lift", false);
      // up and down the street
      if (!(await C.hold([[a, FR.stand, -1]], 900)) || !(await C.hold([[a, FR.stand, 1]], 900))) return;
      if (!(await C.walk(a, L, door))) return;
      await throughDoor(C, a, door, false, { stand: FR.stand, ms: 600 });
    });
  } finally { open(false); setDecor(st.door, "lift", false); }
}
// The farmer leads the garlanded ox along the card by the rope, at the ox's
// pace; it stops to graze (in the heat twice, in a storm not at all), he
// waits, tugs gently.
function leadOx(run, st, ctx, side) {
  const m = { kind: "oxled" }, c = cardOf(run, st, st.door), mark = markOf("ox", ctx.phase);
  if (!c) return along(run, st, ctx, side, [m], { speed: 34, mark });
  return onCard(run, ctx, c, side, 30, async (C, L, look) => {
    const a = addActor(C, run, ctx, m, { ...look, slip: false });
    a.cycle = 720;
    markSeen(run, st, a.el, mark);
    const stops = ctx.family === "storm" ? [] : ctx.band === "hot" ? [0.3, 0.68] : [0.45];
    let first = true;
    if (!stops.length && !(await comeIn(C, a, L, side, (c.l + c.r) / 2))) return;
    for (const u of stops) {
      const x = side > 0 ? c.l + (c.r - c.l) * u : c.r - (c.r - c.l) * u;
      if (!(await (first ? comeIn(C, a, L, side, x) : C.walk(a, L, x)))) return;
      first = false;
      if (!(await C.hold([[a, 6, side]], 3000)) || !(await C.hold([[a, 7, side]], 800)) || !(await C.hold([[a, 6, side]], 300))) return;
    }
    await goOut(C, a, L, side);
  });
}
// Leaves shaken off (or drops running off) fall and drift.
function fallLeaf(run, x, y, ground) {
  const S = sprites(), el = frameEl(S.leaf, 0, 0, 0), dx = (Math.random() - 0.5) * 40, x0 = x + (Math.random() - 0.5) * 18;
  el.dataset.sfTied = "";
  run.stage.appendChild(el);
  const at = (u, v) => `translate(${Math.round(x0 + u)}px,${Math.round(y + v)}px)`;
  const gone = () => el.remove();
  const drop = Math.max(0, Math.min(34, ground - 7 - y)); // never through the ground
  run.fx(el, [{ transform: at(0, 0), opacity: 1 }, { transform: at(dx * 0.7, Math.min(14, drop)), opacity: 1, offset: 0.5 }, { transform: at(dx, drop), opacity: 0 }], { duration: 1600 + Math.random() * 500, fill: "both" }).finished.then(gone, gone);
}
// The Pfingstl walks with short steps, stops in the middle and shakes
// himself; a child three steps behind copies the shake.
function pfingstlWalk(run, st, ctx, side) {
  const who = [{ kind: "pfingstl" }, { kind: "child" }], c = cardOf(run, st, st.door), mark = markOf("pfingstl", ctx.phase);
  if (!c) return along(run, st, ctx, side, who, { speed: 34, mark });
  return onCard(run, ctx, c, side, 30, async (C, L, look) => {
    const a = addActor(C, run, ctx, who[0], look), k = addActor(C, run, ctx, who[1], look);
    a.cycle = 360; k.cycle = 360;
    markSeen(run, st, a.el, mark);
    if (ctx.family === "rain" || ctx.family === "storm") follow(run, a.el, (pos) => { if (Math.random() < 0.5) sweat(run, pos.x + (Math.random() - 0.5) * 22, pos.top + 14 + Math.random() * 14, { n: 1 }); }, 250);
    // in the middle of the free side of the card, clear of the door
    const mid = Math.max(c.l + 70, Math.min((c.l + c.r) / 2, spot(run, st.door, TRUNK - 50)));
    const both = await Promise.all([comeIn(C, a, L, side, mid + side * 26), comeIn(C, k, L, side, mid - side * 26, { lag: 52 })]);
    if (!both.every(Boolean)) return;
    const wiggle = (b, n) => run.fx(b.el.sq, Array.from({ length: n * 2 + 1 }, (_, i) => ({ transform: `rotate(${i % 2 ? (i % 4 === 1 ? 8 : -8) : 0}deg)` })), { duration: n * 260 });
    wiggle(a, 6);
    for (let i = 0; i < 6; i++) {
      for (let n = 0; n < 3; n++) fallLeaf(run, a.x, a.y - 30 + n * 6, a.y);
      if (!(await C.hold([[a, i % 2 ? 6 : 7, side]], 260))) return;
    }
    C.pose(a, FR.stand, side);
    if (!(await C.wait(300))) return;
    wiggle(k, 5);
    for (let i = 0; i < 5; i++) if (!(await C.hold([[k, wet(ctx) ? FR.stand : i % 2 ? 7 : 8, side]], 260))) return; // wet: a hand stays on the umbrella
    if (!(await C.hold([[k, FR.stand, side]], 500))) return;
    await Promise.all([goOut(C, a, L, side), goOut(C, k, L, side)]);
  });
}
// Where the cloth goes: the place along a card where the two sitting cover
// least of what is drawn above it (the house's card first), the house and the
// other birches counted as drawn.
const SPREAD_W = 104, SPREAD_UP = 40;
// The words of the page (and, lighter, its icons), as rects to keep clear of:
// a slider or a graph may be sat in front of, a name or a value not.
const ICON_TAGS = new Set(["ha-icon", "ha-state-icon", "ha-svg-icon", "svg", "img"]);
function textRects(run) {
  const out = [], stack = [document.body], range = document.createRange();
  const add = (b, k) => { if (b.width > 1 && b.height > 1) out.push({ l: b.left - 4, t: b.top, r: b.right + 4, b: b.bottom, k }); };
  for (let seen = 0; stack.length && seen < 8000; seen++) {
    const n = stack.pop();
    if (n.nodeType === 3) {
      if (n.data.trim()) { range.selectNodeContents(n); for (const b of range.getClientRects()) add(b, 1); }
      continue;
    }
    if (n.nodeType !== 1 && n.nodeType !== 11) continue;
    const tag = n.localName;
    if (n === run.owner || tag === "style" || tag === "script" || tag === "template" || (n.id && [NAMES.decor, NAMES.show, NAMES.layer].includes(n.id))) continue;
    if (ICON_TAGS.has(tag)) { const b = n.getBoundingClientRect(); if (b.width <= 48) add(b, 0.2); continue; }
    if (n.shadowRoot) stack.push(n.shadowRoot);
    for (let c = n.lastChild; c; c = c.previousSibling) stack.push(c);
  }
  return out;
}
function quietPlace(run, st) {
  const words = textRects(run);
  let best = null;
  const own = cardOf(run, st, st.door), cards = DECOR.forPass(run.owner).filter((c) => c.width >= SPREAD_W + 12 && c.top < innerHeight - 8 && c.room >= SPREAD_UP);
  for (const c of cards) {
    const busy = [st.door, st.village].flatMap((d) => boxesOf(d)).filter((b) => b.card.el === c.el).map((b) => ({ l: b.x - 6, r: b.x + b.w + 6, t: b.y, b: b.y + b.h, k: 1 }));
    const page = { top: c.top, ink: words };
    const lo = c.l + 4, hi = c.r - SPREAD_W - 4, q = quietX(page, c === own ? lo : (lo + hi) / 2, SPREAD_W, SPREAD_UP, lo, hi, busy);
    // and what the way in and out covers: from the side that covers less
    const left = inkCost(page, c.l, q.x + SPREAD_W - c.l, 42), right = inkCost(page, q.x, c.r - q.x, 42);
    const cost = q.cost * 10 + Math.min(left, right) * 0.3 + (c === own ? 0 : 1);
    if (!best || cost < best.cost) best = { c, x: q.x + SPREAD_W / 2, from: left <= right ? 1 : -1, cost };
  }
  return best;
}
// The cloth on the grass: the two walk up with basket and folded cloth, she
// shakes it out and lays it, they sit at its ends, he breaks the loaf and
// hands her half; they fold it and carry it out.
function picnic(run, st, ctx, side) {
  const who = [{ kind: "ww", folded: true }, { kind: "wm", basket: true }];
  const place = st.door.data.house && DECOR.forPass(run.owner).length >= 2 ? quietPlace(run, st) : null;
  if (!place) return along(run, st, ctx, side, who);
  const { c, x: mid, from } = place, props = new Set(), clear = () => { for (const e of props) e.remove(); props.clear(); };
  return onCard(run, ctx, c, from, 46, async (C, L, look) => {
    const S = sprites(), ww = addActor(C, run, ctx, who[0], look), wm = addActor(C, run, ctx, who[1], look);
    // the leader goes on to the far end
    const lead = from > 0 ? [wm, ww] : [ww, wm], far = mid + from * 30, near = mid - from * 30;
    const both = await Promise.all([comeIn(C, lead[0], L, from, far), comeIn(C, lead[1], L, from, near, { lag: 34 })]);
    if (!both.every(Boolean)) return;
    const face = (a) => (a.x < mid ? 1 : -1), ground = L.y + 4;
    // a thing on the grass or in the air: its bottom centre at (x, y)
    const thing = (sp, x, y, before) => {
      const el = frameEl(sp, 0, 0, 0, { attrs: sp === S.cloth ? "data-sf-cloth" : "" });
      el.dataset.sfTied = "";
      Object.assign(el.style, { transform: `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - sp.h)}px)` });
      if (before) run.stage.insertBefore(el, before); else run.stage.appendChild(el);
      props.add(el);
      return el;
    };
    const to = (sp, x, y) => `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - sp.h)}px)`;
    const handOf = (a) => [a.x + face(a) * 12, a.y - 14];
    const first = ww.el.compareDocumentPosition(wm.el) & Node.DOCUMENT_POSITION_FOLLOWING ? ww.el : wm.el;
    const worn = (a, name) => a.el.querySelector(`[data-look="${name}"]`);
    const away = (a, name) => { const e = worn(a, name); if (e) e.style.visibility = "hidden"; };
    const back = (a, name) => { const e = worn(a, name); if (e) e.style.visibility = ""; };
    // the shake and the laying, and backwards the folding: it waves from her
    // hand, its far end last, and lies flat on the grass
    const spread = () => {
      const [hx, hy] = handOf(ww), sp = S.cloth, s = face(ww), k = (v) => `scale(${v * s},1)`;
      return [{ transform: `${to(sp, hx + s * 8, hy + 6)} ${k(0.2)}` }, { transform: `${to(sp, hx + s * 22, hy)} ${k(0.55)}` }, { transform: `${to(sp, hx + s * 30, hy + 4)} ${k(0.75)}` },
        { transform: `${to(sp, mid, ground - 8)} ${k(1)}` }, { transform: `${to(sp, mid, ground)} ${k(1)}` }];
    };
    const flap = (cloth) => run.loop(cloth.querySelector("img"), S.cloth.w, 150, 3, 1);
    const flat = (cloth, wave) => { if (wave) wave.cancel(); setFrame(cloth, S.cloth, 0); };
    C.pose(ww, FR.front, face(ww)); C.pose(wm, FR.front, face(wm));
    if (!(await C.wait(300))) return;
    away(ww, "folded");
    const cloth = thing(S.cloth, mid, ground, first), wave = flap(cloth);
    const laid = C.move(cloth, spread(), 2000, "ease-in-out");
    if (!(await C.hold([[ww, [FR.front, FR.reach], face(ww)]], 1300, 300))) return;
    if (!(await laid)) return;
    flat(cloth, wave);
    // he sets the basket down beside him, never out of his hand until it stands
    const beside = [{ transform: "translate(0px,0px)" }, { transform: "translate(-6px,-6px)", offset: 0.3 }, { transform: "translate(-30px,10px)" }];
    const bx = () => wm.x - face(wm) * 15, fade = (el, on) => C.move(el, [{ opacity: on ? 0 : 1 }, { opacity: on ? 1 : 0 }], 350);
    run.fx(worn(wm, "basket"), beside, { duration: 700, fill: "forwards" });
    if (!(await C.wait(700))) return;
    const basket = thing(S.basket, bx(), ground - 2, first);
    away(wm, "basket");
    const loaf = thing(S.loaf, mid, ground - 4, first);
    if (!(await fade(loaf, true))) return;
    if (!(await C.hold([[ww, FR.sit, face(ww)], [wm, FR.sit, face(wm)]], 2000))) return;
    // he breaks the loaf and holds one half out; both lean in until her hand
    // is on it beside his; he lets go and she draws it to her
    loaf.style.visibility = "hidden";
    const one = thing(S.half, mid - face(wm) * 6, ground - 4), two = thing(S.half, mid + face(wm) * 6, ground - 4, first);
    const lap = (a, x = a.x) => [x + face(a) * 9, a.y - 10], tip = (a, x = a.x) => [x + face(a) * 11, a.y - a.h + 35];
    const slide = (el, from, to_, ms) => C.move(el, [{ transform: to(S.half, ...from) }, { transform: to(S.half, ...to_) }], ms);
    if (!(await slide(two, [mid + face(wm) * 6, ground - 4], tip(wm), 500)) || !(await C.wait(400))) return;
    const shift = (a, x, ms = 700) => { const from = a.x; a.x = x; return C.move(a.el, [C.at(a, from, a.y), C.at(a, x, a.y)], ms); };
    const meet = [tip(wm)[0], tip(wm)[1]], close = (a) => mid - face(a) * 17, rest = new Map([[wm, wm.x], [ww, ww.x]]);
    meet[0] = mid;
    // his own half stays on the cloth: only the other is in their hands
    const leaned = await Promise.all([slide(two, tip(wm), meet, 700), shift(wm, close(wm)), shift(ww, close(ww))]);
    if (!leaned.every(Boolean) || !(await C.wait(1100))) return;
    if (!(await shift(wm, rest.get(wm))) || !(await C.wait(500))) return;
    if (!(await Promise.all([slide(two, meet, lap(ww, rest.get(ww)), 700), shift(ww, rest.get(ww)), slide(one, [mid - face(wm) * 6, ground - 4], lap(wm, rest.get(wm)), 700)])).every(Boolean)) return;
    if (!(await C.wait(3000))) return;
    // up, the basket into his hand, the cloth folded into hers
    fade(one, false); fade(two, false); fade(loaf, false);
    C.pose(ww, FR.front, face(ww)); C.pose(wm, FR.front, face(wm));
    back(wm, "basket");
    run.fx(worn(wm, "basket"), [...beside].reverse().map((f) => ({ transform: f.transform })), { duration: 700, fill: "forwards" });
    basket.remove();
    if (!(await C.wait(700))) return;
    for (const e of [one, two, loaf]) { e.remove(); props.delete(e); }
    const fold = flap(cloth);
    if (!(await C.move(cloth, spread().reverse(), 1600, "ease-in-out"))) return;
    fold.cancel();
    cloth.remove(); back(ww, "folded");
    if (!(await C.wait(300))) return;
    await Promise.all([goOut(C, ww, L, -from), goOut(C, wm, L, -from)]);
  }, { halt: clear }).finally(clear);
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites();
  const st = run.pf || (run.pf = { step: 0 });
  st.D = dateOf(run, ctx);
  const side = st.step++ % 2 ? -1 : 1;
  ctx = withWind(run, ctx);
  const p = plan(ctx, st.D.st), scene = p.opener || p.scene;
  // the decorations of this window (the birch at the door arrives with the fastening)
  if (!st.door || st.door.dead) st.door = doorDecor(run, S, ctx, p.birch === "stands");
  if (p.birch === "stands") showBirch(st);
  if (ctx.part !== "lead" && !st.village && st.door.data.house) st.village = standDecor(run, st, S, ctx, "pfingsten-village", 4);
  if (p.stand && !st.stand) st.stand = standDecor(run, st, S, ctx, "pfingsten-stand", st.D.st.tied ? 4 : 0);
  const taken = (scene === "carry" || scene === "fasten") && st.stand && st.stand.data.planted; // he takes it from there
  if (!p.stand && st.stand && !taken) { DECOR.retire(st.stand); st.stand = null; }
  // the weather or the light has changed since they were drawn: they follow
  fadeFrame(run, st.door, doorLook(ctx), 900, "look");
  for (const d of [st.village, st.stand]) fadeFrame(run, d, birchLook(ctx), 900, "look");
  if (!(await run.settle(1500))) return;
  if (scene === "carry") await carry(run, st, ctx, side);
  else if (scene === "fasten") await fasten(run, st, ctx);
  else if (scene === "tie") await tie(run, st, ctx, side);
  else if (scene === "admire") await admire(run, st, ctx, side);
  else if (scene === "greet") await greet(run, st, ctx);
  else if (scene === "ox") await leadOx(run, st, ctx, side);
  else if (scene === "pfingstl") await pfingstlWalk(run, st, ctx, side);
  else if (scene === "picnic") await picnic(run, st, ctx, side);
  else if (scene === "lantern") await lantern(run, st, ctx, side);
  else if (scene === "quiet") await quiet(run);
  else await walk(run, st, ctx, side, p.way);
  if (taken && st.stand) { DECOR.retire(st.stand); st.stand = null; }
  await run.sleep(1600);
}

defineSeason({
  id: "pfingsten-de",
  name: "Pfingsten",
  since: "0.3.4",
  version: 4,
  aka: ["Pfingstbaum", "Pfingstbirke", "Pfingstmaien"],
  cultures: ["germany"],
  date: DATE.westernEaster(49, 2),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "dusk" },
    caps: true,
    actor: { name: "a woman on her walk", select: '[data-sf-actor="walkerw"]' }, // in every sequence of the dusk, not an opener
    decor: { name: "the house with the birch", id: "pfingsten-door", min: 1 },
  },
  internals: { PF_PAL, ART, BIRCH, HOUSE, WINLIT, STRAND, LAD, LADEN, LASS, FARMER, PFINGSTL, OX, LED, CARRIED, CLOTH, LANTERN, CHILD, FR, RIBBONS, birch, birchFrame, ribWind, bodyOf, plan, markOf, leafOf, houseFrame, doorLook, birchLook, sitsOut, heatOfDay, walkWay, sprites },
});
} // end of the show's own code
}

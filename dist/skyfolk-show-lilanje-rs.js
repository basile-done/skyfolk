// Skyfolk 0.3.4, show file "lilanje-rs": built from src/seasons/lilanje-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "lilanje-rs";
export const helpers = ["diary","embers","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, LOOKS, PAL, blank, blankFirst, bob, byTop, cardLeg, cast, castPass, defineSeason, diaryMark, diaryOf, dots, edgeLeg, emberFire, evening, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, groupPass, hl, lazyArt, legDir, line, mirror, nod, onCardEl, onLeg, out, ownCard, paint, pen, pickCard, propLive, propSet, puff, px, quietX, rise, route, routeStepIn, routeToCard, routeVia, shadesAt, shadesOn, smallHours, snowTop, stamp, steadyGlowHtml, stretchLeg, tint, trailSpot, walkOff, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// lilanje-rs: Lilanje, the bark torches of St Peter's Eve in Western Serbia (9 and 10 July: lilas in bundles at a stall, a grandparent buys one for a child, who carries it home unlit; 11 July, dusk and night only: children light their lilas and run in a line past a cattle pen, then a fire burns at a crossroads with singing and dancing while the last torches burn down; 12 July: burnt sticks by a door, and at dusk the youngest light one or two kept-back lilas)
//
// A lila is long strips of cherry or birch bark bent into rings, like a small
// windmill, on a hazel stick. The flame stays at the end of a stick held
// high and forward, clear of faces, hair and clothes; a grown-up is always
// close to the smallest child: behind it in the line, beside it at the fire. Nobody trips, nothing is thrown, and nobody is
// on or close to the crossroads fire. Fires glow steadily; the smoke is pale.
//   lead (9, 10 July)  Dawn: the stall is set up. By day and at dusk a
//                  grandparent buys a child a lila, carried off unlit like a
//                  windmill. Evening: the two walk home and the child spins
//                  it. Small hours: the covered stall, a late walker. The
//                  two bundles on the stall hold three lilas each on the
//                  9th, two on the 10th.
//   day  (11 July, dusk and night only)  Dusk: the lilas are lit and the
//                  line runs, whirling them, past a pen where cows wear
//                  flower wreaths. Evening: the crossroads fire, grown-ups
//                  dancing, the torches burning low and out. Small hours
//                  (before the eve): unlit lilas wait by the door.
//   after (12 July)  Dusk: the youngest light one or two kept-back lilas at
//                  the door. Otherwise burnt sticks lean there.
// Weather (the show's own): in rain and snow the line is short, the torches
// hiss with steam and are lit at a porch; in wind the flames lean away and
// the sticks are held higher; on a hot still evening the smoke stands
// straight up.

// ---- art
const LL_PAL = {
  ...PAL, ...EMBER,
  R: "#93402a", // cherry bark
  q: "#c8754a", // its lighter side
  P: "#e6b890", // the pale marks across it
  i: "#4e2119", // the shade inside a bent strip
  Z: "#a0814e", // hazel
  O: "#ef6a2c", // the flame's edge
  z: "#8d939b", // grey hair
  c: "#cfc6b4", // cloth, cover
  G: "#3f7d45", // leaves
  T: "#d8c39a", // a trodden track
  t: "#b39b6d", // its edge
  S: "#bcc6d1", // the edge of a puff of steam
};

// An outline round the outside of a drawing only, so the holes inside the
// bark rings stay open (paint it with ring: false; leave a clear margin), or filled with `fill`.
function rim(rows, fill) {
  const H = rows.length, W = rows[0].length, out1 = new Set(), todo = [];
  const clear = (x, y) => x >= 0 && y >= 0 && x < W && y < H && rows[y][x] === ".";
  const see = (x, y) => { if (clear(x, y) && !out1.has(y * W + x)) { out1.add(y * W + x); todo.push([x, y]); } };
  for (let x = 0; x < W; x++) { see(x, 0); see(x, H - 1); }
  for (let y = 0; y < H; y++) { see(0, y); see(W - 1, y); }
  while (todo.length) { const [x, y] = todo.pop(); see(x - 1, y); see(x + 1, y); see(x, y - 1); see(x, y + 1); }
  const full = (x, y) => y >= 0 && y < H && x >= 0 && x < W && !".o".includes(rows[y][x]);
  return rows.map((r, y) => [...r].map((c, x) => (c === "." && out1.has(y * W + x) && (full(x - 1, y) || full(x + 1, y) || full(x, y - 1) || full(x, y + 1)) ? "o" : c === "." && fill && !out1.has(y * W + x) ? fill : c)).join(""));
}
// The lila, 21 × 34: its head (15 × 15) on a slanting hazel stick; the grip
// is at GRIP, the hub at HUB. Frames: 0 unlit, 1–2 burning, 3–4 burning in
// wind (the flames lean away from whoever holds it), 5–6 burning low, 7
// burnt out.
// The head: four flat strips of bark two pixels wide, each bent into a ring
// with a straight side and square corners, dark inside, all leaning the same
// way round like the sails of a windmill. SAIL is the upper one, standing on
// the hub; the others are it turned by a quarter each.
const SAIL = ["qqPqqR", "qqiiiR", "PqiiR.", "qqiiR.", "qqiR..", "PqR...", "qR...."];
// Burnt: what is left of each strip, broken off at a different length.
const STUBS = [["......", "kk..k.", "akakk.", "kakk..", "aAk...", "ak....", "kk...."], ["......", "......", "......", "k.k...", "akk...", "kA....", "ak...."],
  ["......", "......", "k..k..", "akkk..", "kaak..", "Ak....", "ka...."], ["......", "a.....", "kk....", "ak....", "ka....", "kk....", "ak...."]];
function headOf(sails) {
  const g = grid(15, 15);
  sails.forEach((rows, turn) => rows.forEach((r, j) => [...r].forEach((c, i) => {
    let x = i, y = j - 7;
    for (let k = 0; k < turn; k++) [x, y] = [-y, x];
    if (c !== ".") px(g, 7 + x, 7 + y, c);
  })));
  px(g, 7, 7, "Z");
  return out(g);
}
const HEAD = headOf([SAIL, SAIL, SAIL, SAIL]), BURNT = headOf(STUBS);
const LW = 21, LH = 34, GRIP = [2, 30], HUB = [10, 15];
// The stick runs a little past the hand; a twine binds the head to it.
function stick(g) {
  line(g, GRIP[0] - 1, GRIP[1] + 2, HUB[0], HUB[1], "Z");
  px(g, 5, 24, "c"); px(g, 6, 24, "c"); px(g, 6, 23, "c");
}
// Flame tongues as [x, top, bottom, half width]; `lean` moves the tips forward.
const TONGUES = [[10, 2, 10, 2], [7, 6, 10, 0], [13, 5, 10, 0]];
function lilaFrame(kind, flip = false, lean = 0) {
  const g = grid(LW, LH), burning = kind === "full" || kind === "low", low = kind === "low";
  stick(g);
  (kind === "burnt" ? BURNT : HEAD).forEach((r, y) => [...r].forEach((c, x) => {
    if (c !== ".") px(g, x + HUB[0] - 7, y + HUB[1] - 7, burning && y < 3 ? "E" : c);
  }));
  if (burning) {
    for (const [cx, top, base, w] of TONGUES) {
      const t0 = low ? Math.round((top + base) / 2) : top, h = base - t0;
      for (let y = t0; y <= base; y++) {
        const t = (y - t0) / Math.max(1, h), half = Math.round(w * Math.sin(Math.PI * (0.1 + 0.68 * t)));
        const x = cx + Math.round(Math.sin(t * Math.PI * 1.5) * (flip ? -1 : 1) * (1 - t) * 1.3) + Math.round(lean * (1 - t));
        for (let i = -half; i <= half; i++) px(g, x + i, y, Math.abs(i) === half && half > 0 ? "O" : t > 0.5 && Math.abs(i) < half ? "F" : "E");
      }
    }
  }
  return rim(out(g), burning ? "O" : undefined);
}
const LILA = [lilaFrame("off"), lilaFrame("full"), lilaFrame("full", true), lilaFrame("full", false, 3), lilaFrame("full", true, 3),
  lilaFrame("low"), lilaFrame("low", true), lilaFrame("burnt")];
const LILA_FR = { off: 0, lit: 1, wind: 3, low: 5, burnt: 7 };
// The unlit lila in two parts, so that its head can turn: the stick alone,
// and the head with a pixel of room for its outline.
const STICK = (() => { const g = grid(LW, LH); stick(g); return rim(out(g)); })();
const TURNING = rim(stamp(blank(17, 17), HEAD, 1, 1));
// Over a burning torch: smoke of a still evening, a thin column straight up,
// and the steam of a hissing one, small round puffs at both sides of the
// flame. Pale with a darker edge, so that they read on a white card too.
const SMOKE = [0, 1].map((k) => Array.from({ length: 13 }, (_, y) => (y < 2 ? (k ? "..H.." : ".H...") : (y + 3 * k) % 6 < 3 ? ".zHH." : "zHHz.")));
const PUFFS = [[".SS.", "SnnS", "SnnS", ".SS."], ["..SS..", ".SnnS.", "SnnnnS", "SnnnnS", ".SnnS.", "..SS.."]];
const STEAM = [[[0, 6, 0], [14, 6, 1]], [[1, 3, 1], [15, 3, 0]], [[0, 0, 0], [14, 0, 1]]]
  .map((list) => list.reduce((g, [x, y, big]) => stamp(g, PUFFS[big], x, y), blank(20, 12)));
// One short sheet for each state: the windmill turns on its stick with its
// whole sheet, so a sheet is no longer than the two pictures it swaps.
const LILA_SHEETS = { lilaOff: [0], lilaLit: [1, 2], lilaWind: [3, 4], lilaLow: [5, 6], lilaBurnt: [7] };
// frame f as [sheet, its place in the sheet]
const lilaAt = (f) => { for (const [key, list] of Object.entries(LILA_SHEETS)) if (list.includes(f)) return [key, list.indexOf(f)]; };

// Figures facing right. Children, 12 × 16 (the youngest 12 × 13), in
// everyday summer clothes: H hair, J shirt, L shorts or skirt, B shoes.
// Frames: 0–3 run, 4 jump, 5 slip, 6 stand. The near arm is drawn per sheet:
// "carry" (the hand before the chest), "high" (stretched up and forward) or
// "top" (higher still, for a windy evening).
const KID_TOP = [
  "...HHHH.....", "..HHHHHH....", "..HHssss....", "..Hsskss....", "..Hsssss....", "....ss......",
  "...JJJJ.....", "..JJJJJJ....", "..JJJJJJ....", "..JJJJJJ....", "..sJJJJ.....",
];
const KID_HIPS = ["...LLLL.....", "...LLLL....."];
const KID_LEGS = {
  stand: ["...s..s.....", "...s..s.....", "..BB..BB...."],
  stride: ["...s...s....", "..s.....s...", ".BB.....BB.."],
  tuck: ["..ss..ss....", "..BB..BB....", "............"],
  splay: ["..s....s....", ".s......s...", "BB......BB.."],
};
const ARM = {
  carry: [[8, 8, "J"], [9, 9, "J"], [10, 9, "s"]],
  high: [[8, 7, "J"], [9, 6, "J"], [9, 5, "J"], [10, 4, "J"], [10, 3, "J"], [10, 2, "s"]],
  top: [[8, 7, "J"], [9, 6, "J"], [9, 5, "J"], [9, 4, "J"], [10, 3, "J"], [10, 2, "J"], [10, 1, "s"]],
  reach: [[8, 7, "J"], [9, 6, "J"], [9, 5, "J"], [9, 4, "J"], [10, 3, "J"], [10, 2, "J"], [10, 1, "J"], [10, 0, "s"]],
};
const HAND = { carry: [10, 9], high: [10, 2], top: [10, 1], reach: [10, 0] };
// The youngest are shorter and stretch the arm further, so that their
// torches pass over the others' heads too.
const armOf = (arm, small) => (small && arm !== "carry" ? "reach" : arm);
function kidFrames(arm, small) {
  return ["stride", "stand", "stride", "stand", "tuck", "splay", "stand"].map((legs) => {
    // the youngest: a shorter body and legs, the same head
    const body = small ? [...KID_TOP.slice(0, 9), KID_TOP[10], KID_HIPS[0], ...KID_LEGS[legs].slice(1)] : [...KID_TOP, ...KID_HIPS, ...KID_LEGS[legs]];
    const pts = small && arm === "carry" ? ARM.carry.map(([x, y, c]) => [x, y - 1, c]) : ARM[armOf(arm, small)];
    return dots(body, pts);
  });
}
const ARMS = ["carry", "high", "top"];
const handOf = (arm, small) => (small && arm === "carry" ? [10, 8] : HAND[armOf(arm, small)]);
const KIDS = {
  kidA: { H: "a", J: "r", L: "u", B: "k" }, kidB: { H: "b", J: "e", L: "a", B: "k" },
  kidC: { H: "y", J: "u", L: "l", B: "a" }, kidD: { H: "k", J: "y", L: "d", B: "a" },
};
const SMALL = { young: { H: "b", J: "v", L: "r", B: "a" }, young2: { H: "a", J: "w", L: "e", B: "k" } };

// Grown-ups, 13 × 20. Frames: 0–3 walk, 4 jump, 5 slip, 6 stand, 7 an arm
// up, 8 both arms up, 9–10 the dance: hands held out to the neighbours', the
// feet stepping.
const MAN_TOP = [
  "....HHHH.....", "...HHHHHH....", "...Hssss.....", "...Hsskss....", "....ssss.....", ".....ss......",
  "...JJJJJ.....", "..JJJJJJJ....", "..JJJJJJJ....", "..JJJJJJJ....", "..JJJJJJJ....", "..sJJJJJs....",
];
const MAN_LEGS = { stand: ["...LL.LL.....", "...LL.LL.....", "...LL.LL....."], stride: ["..LL...LL....", "..LL....LL...", ".LL.....LL..."] };
const WOMAN_LEGS = { stand: ["..LLLLLLL....", "....s.s......", "....s.s......"], stride: ["..LLLLLLL....", "...s...s.....", "..s.....s...."] };
function adultFrames(woman) {
  const L = woman ? WOMAN_LEGS : MAN_LEGS;
  const hips = woman ? ["..LLLLL......", "..LLLLLL.....", "..LLLLLLL...."] : ["...LLLLL.....", "...LL.LL.....", "...LL.LL....."];
  const top = woman ? fr(MAN_TOP, { 1: "..HHHHHHH....", 2: "..HHssss.....", 3: ".HHHsskss....", 4: ".HH.ssss....." }) : MAN_TOP;
  const make = (legs, extra = [], cut = []) => {
    const rows = dots([...top, ...hips, ...L[legs], legs === "stride" ? ".BB.....BB..." : "...BB.BBB...."], cut);
    return dots(rows, extra);
  };
  const held = [[9, 7, "J"], [10, 8, "J"], [11, 9, "J"], [12, 9, "s"], [1, 7, "J"], [1, 8, "J"], [0, 9, "s"]];
  const dance = (legs) => dots(make(legs, held), [[2, 11, "."], [8, 11, "."]]);
  const up = [[9, 8, "J"], [10, 7, "J"], [11, 6, "J"], [11, 5, "s"]];
  return [make("stride"), make("stand"), make("stride"), make("stand"), make("stride"), make("stride"), make("stand"),
    make("stand", up), make("stand", [...up, [1, 8, "J"], [0, 7, "J"], [0, 6, "J"], [0, 5, "s"]]), dance("stand"), dance("stride")];
}
const ADULTS = {
  granny: [true, { H: "z", J: "e", L: "a", B: "k" }], grandpa: [false, { H: "z", J: "l", L: "a", B: "k" }],
  seller: [false, { H: "a", J: "w", L: "u", B: "k" }], woman: [true, { H: "a", J: "r", L: "u", B: "k" }],
  man: [false, { H: "b", J: "g", L: "a", B: "k" }], girl: [true, { H: "k", J: "y", L: "e", B: "a" }],
};
const ELDERS = ["granny", "grandpa"];
const DANCE = 9; // the first of the two dance frames

// Cows with a wreath of flowers round the neck, behind a plank fence.
// 26 × 19; `up`: the head lifted. They stand low behind it, so that a torch
// carried past goes over their horns.
function cow(up, hide, patch) {
  const g = grid(26, 19), [P, H] = pen(g);
  for (let y = 6; y <= 12; y++) H(y === 6 || y === 12 ? 3 : 2, 16, y, hide);
  for (const [x, y] of [[4, 7], [5, 7], [6, 7], [4, 8], [5, 8], [6, 8], [7, 8], [5, 9], [11, 9], [12, 9], [10, 10], [11, 10], [12, 10], [13, 7]]) P(x, y, patch);
  P(1, 7, "a"); P(1, 8, "a"); P(1, 9, "a"); P(1, 10, "a"); P(1, 11, "k"); P(0, 11, "k");
  for (const x of [3, 6, 12, 15]) for (let y = 13; y <= 18; y++) { P(x, y, y === 18 ? "k" : hide); P(x + 1, y, y === 18 ? "k" : hide); }
  P(8, 13, "s"); P(9, 13, "s");
  const dy = up ? -1 : 0;
  for (let y = 6; y <= 9; y++) H(15, 18, y + dy, hide);
  for (let y = 3; y <= 9; y++) H(18, 23, y + dy, hide);
  H(21, 25, 8 + dy, "s"); H(21, 25, 9 + dy, "s"); H(21, 24, 10 + dy, "s"); P(24, 8 + dy, "k");
  P(21, 5 + dy, "k"); P(18, 2 + dy, "c"); P(18, 1 + dy, "c"); P(22, 2 + dy, "c"); P(22, 1 + dy, "c"); P(16, 3 + dy, patch); P(17, 3 + dy, patch); P(17, 4 + dy, patch);
  // the wreath: leaves with red, yellow and white blooms round the neck
  [[15, 4, "G"], [16, 5, "r"], [16, 6, "G"], [17, 7, "y"], [17, 8, "G"], [18, 9, "n"], [19, 10, "r"], [20, 11, "G"], [21, 11, "y"], [16, 4, "n"], [17, 6, "r"], [18, 10, "G"]].forEach(([x, y, c]) => P(x, y + dy, c));
  return out(g);
}
function penFrame(up) {
  let g = stamp(blank(60, 18), cow(false, "b", "w"), 2, 1);
  g = stamp(g, mirror(cow(up, "w", "k")), 32, 1);
  const G = g.map((r) => [...r]), [, H, V] = pen(G);
  H(0, 59, 12, "l"); H(0, 59, 13, "a"); H(0, 59, 16, "l");
  for (const x of [0, 29, 58]) { V(x, 9, 17, "l"); V(x + 1, 9, 17, "a"); }
  return out(G);
}
const PEN = [penFrame(false), penFrame(true)];

// The stall, 74 × 27: a low plank counter with a tied bundle of lilas leaning
// on each end of it. Frames: 0 bare, 1 two lilas in a bundle (the 10th), 2
// three (the 9th), 3 covered with a cloth, 4-7 one lila sold (soldFrame).
const headAt = (g, hx, hy, head = HEAD) => {
  // each head with its own outline, so that one in front of another reads
  rim(stamp(blank(17, 17), head, 1, 1)).forEach((r, y) => [...r].forEach((c, x) => c !== "." && px(g, hx + x - 1, hy + y - 1, c)));
};
function bundle(g, x, n) {
  const heads = [[], [[7, 2]], [[2, 3], [11, 5]], [[7, 1], [1, 6], [12, 6]]][n];
  for (const [hx, hy] of heads) line(g, x + 14, 26, x + hx + 7, hy + 7, "Z");
  for (const [hx, hy] of heads) headAt(g, x + hx, hy);
  for (let i = 12; i <= 16; i++) px(g, x + i, 23, "c");
}
function stallFrame(left, right, covered = false) {
  const g = grid(74, 27), [, H, V] = pen(g);
  H(24, 49, 15, "l"); H(24, 49, 16, "a");
  for (let y = 17; y <= 22; y++) H(27, 46, y, y % 3 === 0 ? "a" : "b");
  for (const x of [26, 46]) { V(x, 17, 26, "a"); V(x + 1, 17, 26, "a"); }
  if (covered) {
    H(29, 44, 11, "c");
    for (let y = 12; y <= 21; y++) H(y < 14 ? 27 : 24, y < 14 ? 46 : 49, y, y % 4 === 1 ? "g" : "c");
  }
  if (left) bundle(g, 0, left);
  if (right) bundle(g, 46, right);
  return rim(out(g));
}
const STALL = [stallFrame(0, 0), stallFrame(2, 2), stallFrame(3, 3), stallFrame(0, 0, true), stallFrame(2, 3), stallFrame(3, 2), stallFrame(1, 2), stallFrame(2, 1)];
const COVERED = 3;
// The stall with frame full (1 or 2) once a lila is sold from the bundle on
// the buyer's side (d: the way the buyer faces it): one less there only.
const soldFrame = (full, d) => (full === 2 ? 4 : 6) + (d > 0 ? 0 : 1);

// A porch, 40 × 49: a tiled roof on two posts, just wide enough for a child
// with a raised torch, the flame well under the roof.
function porchArt() {
  const g = grid(40, 49), [P, H, V] = pen(g);
  for (let y = 0; y < 4; y++) for (let x = 3 - y; x <= 36 + y; x++) P(x, y, y === 3 ? "d" : (x + (y >> 1) * 2) % 5 === 0 ? "d" : "R");
  H(1, 38, 4, "a");
  for (const x of [2, 36]) { V(x, 5, 48, "l"); V(x + 1, 5, 48, "a"); }
  for (let i = 0; i < 4; i++) { P(4 + i, 8 - i, "a"); P(35 - i, 8 - i, "a"); }
  H(0, 39, 48, "a");
  return out(g);
}
const PORCH = porchArt();

// A front door under a small eave, 58 × 35, with room beside it for sticks.
// Frames: 0 two unlit lilas lean there; 1 two burnt sticks; 2 one.
function doorFrame(n) {
  const g = grid(58, 35), [P, H, V] = pen(g);
  for (let y = 1; y < 5; y++) H(5 - y, 20 + y, y, y === 4 ? "d" : "R");
  for (let y = 5; y < 34; y++) H(3, 21, y, "w");
  for (let y = 10; y < 33; y++) H(7, 18, y, y % 7 === 3 ? "a" : "b");
  H(7, 18, 9, "a"); V(6, 9, 32, "a"); V(19, 9, 32, "a"); P(16, 22, "y"); H(2, 22, 33, "c");
  const lean = (x, top, burnt) => {
    line(g, x - 2, 34, x + 9, top + 7, "Z");
    headAt(g, x + 2, top, burnt ? BURNT : HEAD);
  };
  if (n === 0) { lean(24, 9, false); lean(39, 14, false); }
  if (n === 1 || n === 2) lean(24, 12, true);
  if (n === 1) lean(39, 16, true);
  return rim(out(g));
}
const DOOR = [doorFrame(0), doorFrame(1), doorFrame(2)];
const DOOR_X = 26; // the middle of the door in its box (px)

// The crossroads fire, 24 × 20: logs, two shapes of the same steady blaze,
// embers; and the signpost beside it, its blank arms pointing three ways.
function fireFrame(kind, flip) {
  const g = grid(24, 20), [P, H] = pen(g);
  if (kind === "flame") {
    for (const [cx, top, w] of [[11, 0, 6], [6, 6, 3], [17, 5, 3]]) for (let y = top; y <= 16; y++) {
      const t = (y - top) / (16 - top), half = Math.round(w * Math.pow(t, 0.7)), dx = Math.round(Math.sin(t * Math.PI * 1.6) * 1.6 * (1 - t));
      for (let i = -half; i <= half; i++) P(cx + dx + i, y, Math.abs(i) >= half - 0 && half > 1 ? "O" : t > 0.5 && Math.abs(i) < half - 2 ? "F" : "E");
    }
  }
  line(g, 2, 18, 17, 14, "a"); line(g, 2, 19, 17, 15, "b"); line(g, 6, 14, 21, 18, "a"); line(g, 6, 15, 21, 19, "b");
  H(3, 20, 19, "a");
  if (kind === "embers") for (const [x, y, c] of [[9, 16, "E"], [10, 17, "F"], [12, 16, "E"], [13, 18, "E"], [7, 18, "E"], [15, 17, "F"], [11, 15, "A"], [14, 15, "A"]]) P(x, y, c);
  const rows = out(g);
  return flip ? mirror(rows) : rows;
}
const FIRE = [fireFrame("flame"), fireFrame("flame", true), fireFrame("embers")];
const FIRE_FRAMES = { flames: [0, 2], embers: 2 };
const SIGN = (() => {
  const g = grid(14, 30), [P, H, V] = pen(g);
  V(6, 2, 29, "l"); V(7, 2, 29, "a");
  const board = (x0, x1, y, dir) => { for (let i = 0; i < 4; i++) H(x0, x1, y + i, i === 3 ? "b" : "l"); const tip = dir > 0 ? x1 + 1 : x0 - 1; P(tip, y + 1, "l"); P(tip, y + 2, "l"); };
  board(7, 12, 3, 1); board(1, 6, 9, -1); board(4, 9, 15, 1);
  H(4, 9, 29, "a");
  return out(g);
})();
// The two roads that cross under the fire: one along the card's top edge,
// the other, wider as it comes nearer, down from it.
const TRACKS = (() => {
  const W = 60, H = 9, g = grid(W, H), mid = W / 2;
  for (let x = 1; x < W - 1; x++) { px(g, x, 0, "T"); px(g, x, 1, "T"); px(g, x, 2, "t"); }
  for (let y = 0; y < H; y++) {
    const w = 9 + Math.round(y * 1.3);
    hl(g, mid - w, mid + w - 1, y, "T");
    if (y > 1) { px(g, mid - w, y, "t"); px(g, mid + w - 1, y, "t"); px(g, mid - 5 - (y >> 1), y, "t"); px(g, mid + 4 + (y >> 1), y, "t"); }
  }
  return out(g);
})();
const NOTE = ["...kk", "...kn", "...k.", "...k.", ".kkk.", "kkkk.", ".kk.."];
const COIN = [["yy", "yy"]];

const sheet = (frames) => ({ frames, pal: LL_PAL });
const over = (frames) => ({ frames, pal: LL_PAL, ring: false });
const figures = () => {
  const art = {};
  for (const [who, map] of Object.entries(KIDS)) for (const arm of ARMS) art[`${who}_${arm}`] = sheet(tint(kidFrames(arm, false), map));
  for (const [who, map] of Object.entries(SMALL)) for (const arm of ARMS) art[`${who}_${arm}`] = sheet(tint(kidFrames(arm, true), map));
  for (const [who, [woman, map]] of Object.entries(ADULTS)) art[who] = sheet(tint(adultFrames(woman), map));
  return art;
};
const LOOK_FRAMES = { kid: kidFrames("carry", false), young: kidFrames("carry", true), man: adultFrames(false), woman: adultFrames(true) };
const ART = {
  ...figures(),
  ...Object.fromEntries(Object.entries(LOOK_FRAMES).flatMap(([k, f]) => [
    [`${k}Snow`, over(snowTop(f, { rel: true, maxRow: 2 }))], [`${k}Shades`, over(shadesOn(f, shadesAt([], true)))],
  ])),
  ...Object.fromEntries(Object.entries(LILA_SHEETS).map(([key, list]) => [key, over(list.map((i) => LILA[i]))])),
  pen: sheet(PEN), stall: over(STALL), porch: sheet([PORCH]), door: over(DOOR),
  fire: sheet(FIRE), sign: sheet([SIGN]), tracks: over([TRACKS]), stick: over([STICK]), turning: over([TURNING]), smoke: over(SMOKE), steam: over(STEAM), note: over([NOTE]), coin: sheet(COIN),
};
const sprites = lazyArt(ART);
const lookKey = (who) => (who in SMALL ? "young" : who in KIDS ? "kid" : ADULTS[who][0] ? "woman" : "man");

// ---- the story's choices (pure; unit-tested)
// Room a child with a raised lila needs over a card (px).
const ROOM = 100;
function sceneOf(ctx) {
  const ph = ctx.phase, small = smallHours(ctx);
  if (ctx.part === "lead") return small ? "rest" : ph === "dawn" ? "setup" : ph === "night" ? "home" : "buy";
  if (ctx.part === "after") return ph === "dusk" ? "again" : "sticks";
  if (small) return "ready";
  return ph === "night" ? "fire" : ph === "dusk" ? "run" : "ready";
}
function plan(ctx, width = 1280) {
  const scene = sceneOf(ctx), f = ctx.family, wet = f === "rain" || f === "storm" || f === "snow", short = wet || f === "exceptional";
  const wind = windOf(ctx), windy = wind >= 2;
  const kids = scene === "run" ? (short ? 2 : width >= 1000 ? 5 : width >= 700 ? 4 : 3)
    : scene === "fire" ? (short || width < 700 ? 1 : 2)
    : scene === "again" ? (short || width < 700 ? 1 : 2) : 0;
  return {
    scene, kids, wet, short, windy,
    arm: windy ? "top" : "high",
    flame: windy ? "wind" : "lit",
    hiss: wet,
    smoke: ctx.band === "hot" && !windy && !wet,
    porch: scene === "run" && wet,
    pen: scene === "run" && !short,
    stall: ctx.daysToDay >= 2 ? 2 : 1, // the full stall's frame: bundles of three lilas, then of two
    room: ctx.band === "hot" ? 118 : ROOM, // px free over a card: the smoke needs more
    glow: f === "fog" ? 62 : 44,
    fireScale: ctx.band === "hot" || wet ? 0.85 : 1,
    back: ctx.band === "hot" ? 14 : 0,
  };
}

// The line. Every child keeps GAP px behind the one before it on one route
// that only ever goes forward, so no torch reaches the head in front, in a
// hop either; on level ground the torches are above every child's head too.
const GAP = 70, TAIL = 34, PAD = 18; // px: child to child; the grown-up behind the youngest; in from a card's end
const PEN_W = 124; // the pen with its outline
// Which cards the line runs over (pure): from side to side along cards that
// lie one after another the same way. The torches are lit on the first card
// and the pen stands on the second, so the whole line passes it with every
// torch lit; with one card in reach (a phone) the pen stands at its far end
// and the line, made shorter if it must be, waits before it.
// cards { el, l, r, top }, the ones with an empty spot first; want: how many children; o: side, pen (wanted),
// penEl, firstEl (the cards the pen or the porch already stand on), rnd.
// → { cards, kids, pen (the index of its card, -1: none) } or null.
function lineRoute(cards, want, o = {}) {
  const side = o.side || 1, rnd = o.rnd || Math.random, wide = (c) => c.r - c.l;
  const ahead = (a, b) => (side > 0 ? b.l - a.r : a.l - b.r);
  const fit = (c, extra = 0) => Math.min(want, Math.floor((wide(c) - 2 * PAD - TAIL - extra) / GAP) + 1);
  let best = null, top = -Infinity;
  for (const first of cards) {
    if (o.firstEl && first.el !== o.firstEl) continue;
    const chain = [first];
    while (chain.length < 4) { // on a very wide screen too the line runs out at its edge
      const at = chain[chain.length - 1];
      let next = null, step = Infinity; // the nearest card ahead, across and up or down
      for (const c of cards) {
        const across = ahead(at, c), up = Math.abs(c.top - at.top);
        if (wide(c) >= 150 && across >= -2 && across <= 90 && up <= 130 && across + up < step) { next = c; step = across + up; }
      }
      if (!next) break;
      chain.push(next);
    }
    let kids = fit(first), pen = -1;
    if (o.pen) {
      if (chain.length > 1 && wide(chain[1]) >= PEN_W + 80) pen = 1;
      else {
        chain.length = 1;
        const n = fit(first, PEN_W + 14 - PAD);
        if (n >= 2) { kids = n; pen = 0; }
      }
      if (o.penEl && (pen < 0 || chain[pen].el !== o.penEl)) continue;
    }
    if (kids < 2) continue;
    const score = kids * 1000 + (pen >= 0 ? 1500 : 0) + chain.length * 200 - first.top * 1.5 + rnd() * 120 - cards.indexOf(chain[Math.max(0, pen)]) * 15
      - chain.reduce((t, c, i) => t + (i ? Math.abs(c.top - chain[i - 1].top) : 0), 0);
    if (score > top) { top = score; best = { cards: chain, kids, pen, side }; }
  }
  return best;
}

// Who stands where at the crossroads fire (pure): nobody nearer than `near`
// px to its middle. The dancers in a row on the side with more room; on the
// other the grandmother with the youngest right beside her, turned away from
// the fire, and an older child beyond them. Where one side is too narrow
// (the fire stands off the card's middle) they stand beyond the dancers. The
// youngest never comes without her: with no room for both, no child comes.
// free: { [-1]: [px to the card's end, px to where a torch would leave the
// screen], 1: … } → [[who, side, px out from `near`]]
const STEP = 14, APART = 26, BESIDE = 34, KIDS_APART = 66; // px: a dance step; dancer to dancer, hand in hand; the grandmother to the youngest; child to child
function fireCast(near, free, kids) {
  const wide = free[1][0] >= free[-1][0] ? 1 : -1, room = (s) => Math.min(...free[s]) - near;
  const most = Math.max(1, Math.min(3, Math.floor((free[wide][0] - near - 2 * STEP) / APART) + 1));
  const row = (n) => ["woman", "man", "girl"].slice(0, n).map((who, i) => [who, wide, i * APART]);
  const family = (s, at) => [["granny", s, at], ...["young", "kidB"].slice(0, kids).map((who, i) => [who, s, at + BESIDE + i * KIDS_APART]).filter(([, , out1]) => out1 <= room(s))];
  if (room(-wide) >= BESIDE) return [...row(most), ...family(-wide, 0)];
  for (let n = most; n > 0; n--) {
    const at = (n - 1) * APART + 2 * STEP + 30;
    if (at + BESIDE <= room(wide)) return [...row(n), ...family(wide, at)];
  }
  return row(most);
}

// ---- figures and their lilas
const px2 = (v) => 2 * v;
const CHILD = { name: "child" }; // the actor the self-test looks for

function member(X, who, o = {}) {
  const { C, run, S, look } = X, kid = who in KIDS || who in SMALL, key = lookKey(who), arm = o.arm || "carry";
  const sp = kid ? S[`${who}_${arm}`] : S[who];
  // hands full (a child's of the lila, o.bare a dancer's of the others' hands): no umbrella
  const l = look.acc === "umbrella" && (kid || o.bare) ? { ...look, acc: null } : look;
  const name = o.name || (kid ? CHILD.name : ELDERS.includes(who) ? "grandparent" : who === "seller" ? "seller" : "villager");
  const a = C.actor(sp, name, {
    speed: o.speed, cycle: o.cycle,
    dress: (el) => LOOKS.dress(run, el, l, { umbrella: [0, -22], strips: { snow: S[`${key}Snow`], shades: S[`${key}Shades`] }, mouth: kid ? [5, 9] : [5, 10] }),
  });
  return { a, who, kid, small: who in SMALL, arm };
}
// Where the lila's box sits on a child: the grip in the hand.
function rigAt(m, arm) {
  const [hx, hy] = handOf(arm, m.small);
  return [px2(hx + 1 - GRIP[0]), px2(hy + 1 - GRIP[1])];
}
const HUB_PX = [2 * HUB[0], 2 * HUB[1]];
function giveLila(X, m, f = LILA_FR.off) {
  const { run, S } = X, sp = S.lilaOff, [x, y] = rigAt(m, m.arm);
  m.a.el.fl.insertAdjacentHTML("beforeend", `<div data-look="lila" style="position:absolute;left:${x}px;top:${y}px;width:${sp.w}px;height:${sp.h}px;transform-origin:${2 * GRIP[0]}px ${2 * GRIP[1]}px"></div>`);
  m.rig = m.a.el.fl.lastElementChild;
  drawLila(X, m, f);
  run.fx(m.rig, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, fill: "backwards" });
  return m.rig;
}
const isLit = (f) => f >= LILA_FR.lit && f < LILA_FR.burnt;
function lilaHtml(X, f) {
  const { S, P } = X, [key, i] = lilaAt(f), sp = S[key], lit = isLit(f), dy = f >= LILA_FR.low ? 8 : 0;
  const over1 = !lit ? "" : P.hiss ? frameHtml(S.steam, 0, HUB_PX[0] - S.steam.w / 2, dy - 6, { cls: "ll-steam" })
    : P.smoke ? frameHtml(S.smoke, 0, HUB_PX[0] - S.smoke.w / 2, dy + 4 - S.smoke.h, { cls: "ll-smoke" }) : "";
  return `<div class="ll-t" style="position:absolute;inset:0">${lit ? steadyGlowHtml(f >= LILA_FR.low ? P.glow - 12 : P.glow, HUB_PX[0], HUB_PX[1] - 6, { opacity: 0.85 }) : ""}${frameHtml(sp, i, 0, 0, { cls: "ll-l" })}${over1}</div>`;
}
function animateLila(X, el, f) {
  if (!isLit(f)) return;
  const { run, S } = X, img = (cls) => el.querySelector(`.${cls} img`);
  run.loop(img("ll-l"), S[lilaAt(f)[0]].w, 1500, 2, 0);
  if (img("ll-steam")) run.loop(img("ll-steam"), S.steam.w, 1800, 3);
  if (img("ll-smoke")) run.loop(img("ll-smoke"), S.smoke.w, 1600, 2);
}
function drawLila(X, m, f) {
  m.f = f;
  m.rig.innerHTML = lilaHtml(X, f);
  animateLila(X, m.rig, f);
}
// The lila to another frame by a slow cross-fade: a flame comes up, sinks or
// goes out without any jump in brightness.
async function lilaTo(X, m, f, ms = 900) {
  if (!m.rig || m.f === f) return true;
  const old = m.rig.querySelector(".ll-t");
  m.f = f;
  m.rig.insertAdjacentHTML("beforeend", lilaHtml(X, f));
  const nu = m.rig.lastElementChild;
  animateLila(X, nu, f);
  X.run.fx(nu, [{ opacity: 0 }, { opacity: 1 }], { duration: ms, fill: "backwards" });
  X.run.fx(old, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: "forwards" }).finished.then(() => old.remove(), () => {});
  return X.C.wait(ms);
}
// Raise the arm (the other sheet of the same child), the lila with it.
function raise(X, m, arm) {
  m.arm = arm;
  X.C.swap(m.a, X.S[`${m.who}_${arm}`]);
  if (m.rig) { const [x, y] = rigAt(m, arm); m.rig.style.left = `${x}px`; m.rig.style.top = `${y}px`; }
}
// The stick waved gently (hardly at all on a still evening, whose smoke
// stands straight up), or whirled: the head goes round in a circle forward
// of the face, turned at the hand and slid through it (whirlPath, pure), and
// never lower than it is held at rest.
const WHIRL = { r: 9, up: 5 }; // half the circle's width and height, px
function whirlPath(n = 12) {
  const bx = px2(HUB[0] - GRIP[0]), by = px2(GRIP[1] - HUB[1]), len = Math.hypot(bx, by), rest1 = Math.atan2(bx, by);
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = (i / n) * 2 * Math.PI, x = bx - 2 + WHIRL.r * Math.sin(t), y = by + WHIRL.up * (1 + Math.cos(t));
    const turn = ((Math.atan2(x, y) - rest1) * 180) / Math.PI, out1 = Math.hypot(x, y) - len;
    return { x, y, turn, dx: (out1 * bx) / len, dy: (-out1 * by) / len };
  });
}
function wave(X, m, wide = false) {
  if (!m.rig) return;
  if (m.anim) m.anim.cancel();
  const still = X.P.smoke ? 0.4 : 1;
  const kf = wide ? whirlPath().map((k) => ({ transform: `rotate(${k.turn.toFixed(2)}deg) translate(${k.dx.toFixed(2)}px,${k.dy.toFixed(2)}px)` }))
    : [-6, 2, -6].map((v) => ({ transform: `rotate(${v * still}deg)` }));
  if (wide) m.a.el.dataset.sfReach = String(Math.max(+m.a.el.dataset.sfReach || 0, X.P.room - 36));
  m.anim = X.run.fx(m.rig, kf, { duration: wide ? 1100 : 1300, iterations: Infinity, easing: wide ? "linear" : "ease-in-out" });
}
// The unlit lila's head turned on its stick like a windmill, for ms.
async function turnHead(X, m, ms) {
  if (!m.rig) return true;
  const { S, run } = X, sp = S.turning;
  m.rig.innerHTML = frameHtml(S.stick, 0, 0, 0) + `<div class="ll-turn" style="position:absolute;left:${HUB_PX[0] + 1 - sp.w / 2}px;top:${HUB_PX[1] + 1 - sp.h / 2}px;width:${sp.w}px;height:${sp.h}px">${frameHtml(sp, 0, 0, 0)}</div>`;
  run.fx(m.rig.lastElementChild, [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }], { duration: 1300, iterations: Infinity });
  const ok = await X.C.wait(ms);
  if (ok) drawLila(X, m, LILA_FR.off);
  return ok;
}
async function light(X, m) {
  if (!m.rig) return true;
  const ok = await lilaTo(X, m, LILA_FR[X.P.flame]);
  wave(X, m);
  return ok;
}

// ---- things that stay on the cards, one of each for the window
function roomy(run, need, room = ROOM) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.width >= need && c.room >= room);
  return pickCard(cards, need, { room, own: ownCard(run) });
}
function stand(X, key, sp, o = {}) {
  const { run, st } = X;
  if (propLive(st[key])) return st[key];
  const c = o.card || roomy(run, o.need || sp.w + 60, o.room || Math.max(ROOM, sp.h));
  if (!c) return null;
  st[key] = run.decorate({
    id: `lile-${key}`, zone: "centre-top", at: o.at, slide: o.slide, w: sp.w, h: sp.h, inset: 8, sink: 2, pick: onCardEl(c.el),
    data: { f: o.f || 0, ...o.data }, grow: fadeIn, leave: fadeOut,
    draw: o.draw ? (box) => o.draw(box) : (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { cls: `ll-${key}` }); },
  });
  return st[key];
}
const KEEPS = { buy: ["stall"], setup: ["stall"], home: [], rest: ["stall"], run: ["pen", "porch"], fire: ["fire"], ready: ["door"], sticks: ["door"], again: ["door"] };
// What the plan keeps standing: after the weather turned, the pen makes room
// for the porch and the other way round.
const keepsOf = (P) => KEEPS[P.scene].filter((k) => !(k in P) || P[k]);
function tidy(st, P) {
  const keep = keepsOf(P);
  for (const k of ["stall", "pen", "porch", "fire", "door"]) if (!keep.includes(k) && st[k]) { if (!st[k].dead) DECOR.retire(st[k]); st[k] = null; }
}
// A thing just put on a card may not have its box yet: wait a moment for it,
// so that the route and the places are taken from where it really stands.
async function boxed(X, d) {
  for (let i = 0; i < 12 && d && !d.dead && !firstBox(d); i++) if (!(await X.run.sleep(150))) return false;
  return !X.run.dead;
}
// The route through the card a thing stands on (or any route with room).
function routeFor(X, d, o = {}) {
  const b = d && firstBox(d);
  const r = b && routeToCard(X.run, b.card.el, X.side, { room: ROOM, whole: o.whole });
  if (r) return { legs: r.legs, k: r.k, box: b };
  const legs = routeVia(X.run, { side: X.side, room: ROOM, max: 3 });
  return { legs, k: 0, box: null };
}
const scene = (X, legs, speed, script) => castPass(X.run, { side: X.side, legs, stand: 6, speed, cycle: speed > 75 ? 340 : 480 },
  (C, walked) => script({ ...X, C }, walked));

// ---- 9 and 10 July
const coinToss = (X, from, to) => X.C.toss(X.S.coin, 0, from, to, 18, 500);
// Beside the stall on one side: the grandmother at its end, the child behind her.
const BUYERS = 60;
// The stall on a card with room for them at either end of it; on a narrow
// one, flush with the card's far end (at: where along a wide one).
function stallStand(X, at, o = {}) {
  const sp = X.S.stall, wide = roomy(X.run, sp.w + 2 * BUYERS + 30);
  return stand(X, "stall", sp, { ...o, ...(wide ? { card: wide, at } : { need: sp.w + 70, at: X.side > 0 ? 1 : 0, slide: false }) });
}
async function buy(X) {
  const { run, S, P, side } = X, sp = S.stall, full = P.stall;
  const d = stallStand(X, side > 0 ? 0.7 : 0.3, {
    f: full, data: { seller: true },
    draw: (box) => {
      const b = box.data;
      box.el.innerHTML = (b.seller ? frameHtml(S.seller, 6, sp.w / 2 - S.seller.w / 2, sp.h - S.seller.h - 2, { cls: "ll-seller" }) : "")
        + frameHtml(sp, b.f, 0, 0, { cls: "ll-stall" });
    },
  });
  if (d) { d.data.seller = true; d.data.f = full; DECOR.redraw(d); }
  if (!(await boxed(X, d))) return;
  let { legs, k, box } = routeFor(X, d);
  // Where the stall leaves no room at the end they would come to, they come
  // along its card from the other.
  const atStall = (L) => (legDir(L) > 0 ? box.x : box.x + box.w), free = (L) => (atStall(L) - L.x0) * legDir(L);
  if (box && free(legs[k]) < BUYERS) {
    const other = [1, -1].map((d1) => cardLeg(box.card, d1, 14)).sort((a, b) => free(b) - free(a))[0];
    legs = [other]; k = 0;
  }
  if (box) stretchLeg(legs[k], legs[k].x0, atStall(legs[k]), 14); // a route's leg may end short of the stall
  return scene(X, legs, 60, async (Y, walked) => {
    const { C } = Y;
    const gran = member(Y, "granny", { speed: 60 }), kid = member(Y, "kidA", { speed: 60 });
    if (!walked || !box) { // no stall on a card: the two walk by with the lila
      giveLila(Y, kid);
      await Promise.all([C.stroll(kid.a, side, 11000), C.wait(900).then((ok) => ok && C.stroll(gran.a, side, 11000))]);
      return;
    }
    const L = walked[k], d0 = legDir(L), edge = atStall(L);
    const come = await Promise.all([walkRoute(C, walked, gran, k, onLeg(L, edge - d0 * 10)), C.wait(700).then((ok) => ok && walkRoute(C, walked, kid, k, onLeg(L, edge - d0 * 44)))]);
    if (!come.every(Boolean)) return;
    C.pose(kid.a, 6, d0); C.pose(gran.a, 6, d0);
    if (!(await C.wait(900))) return;
    C.pose(gran.a, 7, d0);
    if (!(await coinToss(Y, { x: gran.a.x + d0 * 12, y: L.y - 26 }, { x: box.x + box.w / 2, y: L.y - 26 }))) return;
    C.pose(gran.a, 6, d0);
    if (d) propSet(run, d, { f: soldFrame(full, d0) });
    if (!(await C.wait(500))) return;
    // The child turns to go, so the lila points away from her and the stall.
    C.pose(gran.a, 6, -d0);
    C.pose(kid.a, 6, -d0);
    giveLila(Y, kid);
    bob(run, kid.a, [0, -3, 0, -3, 0], 700);
    if (!(await C.wait(1800))) return;
    wave(Y, kid);
    if (!(await C.wait(1400))) return;
    // Back the way they came, the child in front.
    const back = async (m) => (await C.walk(m.a, L, L.x0)) && C.exit(m.a, -d0);
    await Promise.all([back(kid), C.wait(500).then((ok) => ok && back(gran))]);
  });
}
async function setup(X) {
  const { run, P, side } = X;
  const d = stallStand(X, side > 0 ? 0.6 : 0.4);
  if (d) { d.data.seller = false; propSet(run, d, 0, false); }
  if (!(await boxed(X, d))) return;
  const { legs, k, box } = routeFor(X, d, { whole: true });
  return scene(X, legs, 60, async (Y, walked) => {
    const { C } = Y, m = member(Y, "seller", { speed: 60 });
    if (!walked || !box) { await C.stroll(m.a, side, 11000); return; }
    const L = walked[k], d0 = legDir(L), edge = d0 > 0 ? box.x : box.x + box.w;
    stretchLeg(L, L.x0, edge, 14);
    if (!(await walkRoute(C, walked, m, k, onLeg(L, edge - d0 * 2)))) return;
    for (let n = 1; n <= P.stall; n++) {
      C.pose(m.a, 7, d0);
      if (!(await C.wait(900))) return;
      if (d) propSet(run, d, n);
      C.pose(m.a, 6, d0);
      if (!(await C.wait(900))) return;
    }
    if (!(await C.wait(1800))) return;
    await walkOff(C, walked, m);
  });
}
async function home(X) {
  const { run, side } = X;
  const legs = routeVia(run, { side, room: ROOM, max: 3 });
  return scene(X, legs, 55, async (Y) => {
    const { C } = Y;
    const kid = member(Y, "kidA", { speed: 55 }), gran = member(Y, "granny", { speed: 55 });
    giveLila(Y, kid);
    const g = legs ? legs[0] : null, len = g ? Math.abs(g.x1 - g.x0) : innerWidth;
    const stops = [{ leg: 0, x: g ? g.x0 + legDir(g) * len * 0.6 : innerWidth / 2, action: async () => {
      await turnHead(Y, kid, 3000);
    } }];
    await groupPass(C, legs, [kid, gran], { side, gap: 34, stops, stand: 6 });
  });
}
async function rest(X) {
  const { run, side } = X;
  const d = stallStand(X, side > 0 ? 0.6 : 0.4, { f: COVERED });
  if (d) { d.data.seller = false; propSet(run, d, COVERED, false); }
  if (!(await boxed(X, d))) return;
  // along the whole card, so that he passes all of the stall
  const b = d && firstBox(d), legs = b ? [cardLeg(b.card, side, 14)] : routeFor(X, null).legs;
  return scene(X, legs, 40, async (Y) => {
    const m = member(Y, "grandpa", { speed: 40 });
    await groupPass(Y.C, legs, [m], { side, stand: 6 });
  });
}

// ---- 11 July
const LINE = ["kidA", "kidB", "kidC", "kidD"];
// The line, biggest first, the youngest last with a grandparent close behind.
const lineOf = (n) => [...LINE.slice(0, n - 1), "young"];
async function runLine(X) {
  const { run, S, P, st } = X;
  const cards = blankFirst(DECOR.forPass(run.owner).filter((c) => c.room >= P.room && c.top < innerHeight - 20), { w: S.pen.w, up: S.pen.h });
  const old = propLive(st.pen) || propLive(st.porch), o = { pen: P.pen };
  // The way back only where the pen stands between two other cards; never past
  // the porch, where the torches are lit first.
  let R = null;
  for (const side of old ? (st.three && P.pen ? [X.side, -X.side] : [st.way]) : [X.side, -X.side]) {
    const r = lineRoute(cards, P.kids, { ...o, side, [P.pen ? "penEl" : "firstEl"]: old && old.data.on });
    if (r && (!R || r.kids > R.kids)) R = r;
  }
  if (!R && old) { DECOR.retire(old); st.pen = st.porch = null; R = lineRoute(cards, P.kids, { ...o, side: X.side }); }
  const side = R ? R.side : X.side, d = side, c0 = R && R.cards[0];
  if (R) { st.way = side; st.three = R.cards.length > 2 && c0.r - c0.l < R.cards[2].r - R.cards[2].l + 30; }
  // One card for all: the pen at its far end. Else where its card has a blank place.
  const pen = R && R.pen >= 0 ? stand(X, "pen", S.pen, { card: R.cards[R.pen], data: { on: R.cards[R.pen].el }, ...(R.pen ? { at: 0.5 } : { at: d > 0 ? 1 : 0, slide: false }) }) : null;
  // The porch: room behind it for the youngest and the grown-up to wait.
  const wait1 = PAD + TAIL + GAP + 15;
  const porch = P.porch && c0 ? stand(X, "porch", S.porch, { card: c0, data: { on: c0.el }, at: (d > 0 ? wait1 : c0.r - c0.l - wait1) / (c0.r - c0.l) }) : null;
  if (!(await boxed(X, porch || pen))) return;
  const legs = R ? R.cards.map((c) => cardLeg(c, side, PAD)) : null, speed = P.short ? 80 : 100;
  return scene({ ...X, side }, legs, speed, async (Y) => {
    const { C } = Y;
    // They land without the toolkit's squat, which would dip a torch to the
    // height of the heads in front.
    C.land = (a, L) => { if (L && L.c && L.c.cap) puff(run, a.x, a.y); C.pose(a, 6); };
    const g = legs ? legs[0] : edgeLeg(side), len = Math.abs(g.x1 - g.x0);
    const n = R ? R.kids : Math.max(2, Math.min(P.kids, Math.floor((innerWidth - 120) / GAP) + 1));
    const M = lineOf(n).map((who) => member(Y, who, { speed, cycle: 340 }));
    M.forEach((m) => giveLila(Y, m));
    const gran = member(Y, "grandpa", { speed, cycle: 340 });
    // how far behind the leader each one is
    const back = (i) => (i < n ? i * GAP : (n - 1) * GAP + TAIL), whole1 = back(n);
    // a torch held up stays on the screen where the line stands
    const inside = (x) => Math.max(d > 0 ? 0 : 58, Math.min(d > 0 ? innerWidth - 58 : innerWidth, x));
    const start = g.x0 + (legs ? 0 : d * 40), b = porch && firstBox(porch);
    const whirl = async () => {
      M.forEach((m) => wave(Y, m, true));
      const ok = await C.wait(3300);
      M.forEach((m) => wave(Y, m));
      return ok;
    };
    const set = async (list) => {
      for (const m of list) {
        raise(Y, m, P.arm);
        light(Y, m);
        if (!(await C.wait(260))) return false;
      }
      return C.wait(1100);
    };
    const stops = [], last = legs ? legs.length - 1 : 0, away = last > 0 && last !== R.pen && !P.short;
    if (b) { // one after the other under the porch
      const x = onLeg(g, b.x + b.w / 2 - d * 15);
      stops.push({ leg: 0, x, action: () => set([M[0]]) }, { leg: 0, x: onLeg(g, x + d * GAP), action: async () => (await set(M.slice(1))) && C.wait(1500) });
    } else stops.push({ leg: 0, x: inside(onLeg(g, start + d * whole1)), action: async () => {
      if (!(await set(M))) return false;
      if (propLive(pen)) propSet(run, pen, 1, false); // a cow looks up
      return away || P.short || whirl();
    } });
    if (away) {
      const L = legs[last];
      stops.push({ leg: last, x: inside(onLeg(L, L.x0 + d * Math.min(Math.abs(L.x1 - L.x0), whole1 + 20))), action: whirl });
    }
    await groupPass(C, legs, [...M, gran], { side, gap: GAP, stops, stand: 6, wait: 20000, lift: 0, // hardly a hop: nobody rises into the torch behind
      spot: (s, m, i) => trailSpot(legs || [g], s.leg, s.x, back(i)), lag: (i) => (back(i) / speed) * 1000 });
    if (propLive(pen)) propSet(run, pen, 0, false);
  });
}
// The card for the fire: where it will stand (the core slides it to the least
// drawn-over place) with room for people on both sides, a blank place first;
// else as for anything else.
function fireCard(run, P, w, h, near) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.width >= w + 80 && c.room >= P.room && c.top < innerHeight * 0.75);
  const both = blankFirst(byTop(cards, (c) => {
    const lo = c.left + 6, hi = c.left + c.width - 6 - w, x = quietX(c, (lo + hi) / 2, w, h, lo, hi).x + w / 2;
    return Math.min(x - Math.max(c.l + 14, 54), Math.min(c.r - 14, innerWidth - 54) - x) >= near + BESIDE;
  }), { w, up: h });
  return both[0] || roomy(run, w + 220, P.room) || roomy(run, w + 80, P.room);
}
async function crossroads(X) {
  const { run, S, P, st } = X, fire = S.fire, sign = S.sign, tracks = S.tracks, w = fire.w + 2 * (sign.w + 2), near = w / 2 + 12 + P.back;
  if (!propLive(st.fire)) {
    const c = fireCard(run, P, w, Math.max(sign.h, fire.h + 24), near);
    if (c) st.fire = emberFire(run, c, {
      id: "lile-fire", sprite: fire, frames: FIRE_FRAMES, lit: FIRE, state: "flames", w, h: Math.max(sign.h, fire.h + 24), glow: 84, scale: P.fireScale,
      glowAt: [fire.w / 2, fire.h * 0.7], smokeAt: [fire.w / 2, 8], grow: fadeIn, leave: fadeOut, step: 900,
      more: (box) => frameHtml(tracks, 0, (w - tracks.w) / 2, box.h - 4, { cls: "ll-tracks" }) + frameHtml(sign, 0, 0, box.h - sign.h, { cls: "ll-sign" }),
    });
  }
  if (!(await boxed(X, st.fire))) return;
  const b = firstBox(st.fire);
  const c = b && b.card;
  const legs = c ? [cardLeg(c, 1, 14)] : null;
  return scene(X, legs, 55, async (Y) => {
    const { C } = Y, cx = b ? b.x + b.w / 2 : innerWidth / 2, L = c ? c.l + 14 : 14, Rt = c ? c.r - 14 : innerWidth - 14;
    const free = (s) => (s > 0 ? [Rt - cx, innerWidth - 54 - cx] : [cx - L, cx - 54]);
    const cast = fireCast(near, { [-1]: free(-1), 1: free(1) }, P.kids);
    const M = [];
    for (const [who, s, out1] of cast) {
      const x = cx + s * (near + out1), kid = who in KIDS || who in SMALL;
      const m = member(Y, who, { speed: 55, arm: kid ? P.arm : undefined, bare: !kid && !ELDERS.includes(who) });
      m.side = s;
      m.x = x;
      if (kid) { giveLila(Y, m, LILA_FR[P.flame]); wave(Y, m); }
      M.push(m);
    }
    const g = legs && legs[0];
    const ys = g ? g.y : innerHeight - 2;
    // The grown-ups walk up from the card's ends, the inner ones first. Only
    // when the grandmother stands in her place do the children come down, the
    // youngest last, right beside her, turned away from the fire.
    const land = async (m, x, face) => {
      if (g) return C.drop(m.a, g, x, face);
      C.place(m.a, x, ys, face);
      return true;
    };
    const enter = async (m, i) => {
      if (!(await C.wait(i * 450)) || !(await land(m, g ? (m.side < 0 ? g.x0 : g.x1) : (m.side < 0 ? -20 : innerWidth + 20), -m.side))) return false;
      if (!(await C.walk(m.a, g, m.x))) return false;
      C.pose(m.a, 6, -m.side);
      if (m.who !== "granny") return true;
      for (const k of M.filter((q) => q.kid).reverse()) {
        if (!(await land(k, k.x, k.side))) return false;
        C.pose(k.a, 6, k.side);
      }
      C.pose(m.a, 6, m.side); // her eyes on them
      return true;
    };
    if (!(await Promise.all(M.filter((m) => !m.kid).map(enter))).every(Boolean)) return;
    const dancers = M.filter((m) => !m.kid && !ELDERS.includes(m.who)), kids = M.filter((m) => m.kid);
    // Hand in hand, a few steps out from the fire and back, never nearer to
    // it than where they stood.
    const at = [1, 2, 1, 0];
    for (let beat = 0; beat < 12; beat++) {
      const steps = dancers.map((m) => {
        const x0 = m.a.x, x1 = m.x + m.side * STEP * at[beat % 4];
        C.cycle(m.a, DANCE, 2, 400, -m.side);
        m.a.x = x1;
        return C.move(m.a.el, [C.at(m.a, x0, m.a.y), C.at(m.a, x1, m.a.y)], 800);
      });
      // the notes rise in the fire's group, whose place the core knows
      if (beat % 2 === 0 && propLive(st.fire)) dancers.forEach((m, i) => (beat / 2 + i) % 2 === 0 && rise(run, st.fire.g, S.note, m.a.x, m.a.y - m.a.h - 2, { cls: "ll-note", up: 22, dx: m.side * 8, ms: 1500 }));
      if (beat === 5) kids.forEach((m) => lilaTo(Y, m, LILA_FR.low, 1500));
      if (beat === 9) kids.forEach((m) => lilaTo(Y, m, LILA_FR.burnt, 1800));
      if (!(await Promise.all([C.wait(850), ...steps])).every(Boolean)) return;
    }
    dancers.forEach((m) => C.pose(m.a, 6, -m.side));
    if (!(await C.wait(900))) return;
    // the children first, their lilas burnt out, she right behind them
    const order = [...kids.slice().reverse(), ...M.filter((m) => m.who === "granny"), ...dancers.slice().reverse()];
    await Promise.all(order.map(async (m, i) => {
      if (!(await C.wait(i * 350))) return false;
      return C.exit(m.a, m.side);
    }));
  });
}
// The door: the lilas waiting, or the burnt sticks.
function doorStand(X, f) {
  const d = stand(X, "door", X.S.door, { need: X.S.door.w + 120, at: X.side > 0 ? 0.2 : 0.8 });
  if (d) propSet(X.run, d, f, false);
  return d;
}
async function atDoor(X, frame, who, act, o = {}) {
  const d = doorStand(X, frame), { side } = X;
  if (!(await boxed(X, d))) return;
  const { legs, k, box } = routeFor(X, d, { whole: true });
  return scene(X, legs, 45, async (Y, walked) => {
    const { C } = Y, m = member(Y, who, { speed: 45 });
    if (!walked || !box) { await C.stroll(m.a, side, 12000); return; }
    const L = walked[k], d0 = legDir(L), edge = d0 > 0 ? box.x : box.x + box.w;
    // up to the door; to take a stick, on to where the sticks lean, right of it
    const face = o.take ? -1 : d0, x = o.take ? box.x + box.w + 4 : edge - d0 * 6;
    stretchLeg(L, L.x0, x, 14); // a route's leg may end short of it
    if (!(await walkRoute(C, walked, m, k, onLeg(L, x)))) return;
    C.pose(m.a, 6, face);
    if (!(await C.wait(1800))) return;
    if ((await act(Y, m, face, d)) === false) return;
    await walkOff(C, walked, m);
  });
}
const ready = (X) => atDoor(X, 0, "granny", async (Y, m) => {
  nod(Y.run, m.a);
  return Y.C.wait(2400);
});
// The day after: in the morning one of the two burnt sticks is carried off;
// from then on one is left.
const stickFrame = (ctx, took) => (took || ["afternoon", "dusk"].includes(ctx.phase) || (ctx.phase === "night" && !smallHours(ctx)) ? 2 : 1);
const sticks = (X) => {
  // the date remembers it (diaryOf), window after window
  const D = diaryOf(X.run, "lileDate"), tidyUp = X.ctx.phase === "morning" && !D.st.took;
  return atDoor(X, stickFrame(X.ctx, D.st.took), tidyUp ? "granny" : "grandpa", async (Y, m, d0, d) => {
    if (!tidyUp) { nod(Y.run, m.a); return Y.C.wait(2200); }
    Y.C.pose(m.a, 7, d0);
    if (!(await Y.C.wait(900))) return false;
    propSet(Y.run, d, 2);
    diaryMark(D, "took");
    wearFrame(m.a.el, Y.S.lilaBurnt, px2(11 - GRIP[0]), px2(HAND.carry[1] + 1 - GRIP[1]), "stick");
    Y.C.pose(m.a, 6, d0);
    return Y.C.wait(1200);
  }, { take: tidyUp });
};
// The evening after, at dusk: the youngest light what was kept back, out in
// front of the door, the grandmother between them and the house.
async function again(X) {
  const { P, side } = X, d = doorStand(X, stickFrame(X.ctx));
  if (!(await boxed(X, d))) return;
  const { legs, k, box } = routeFor(X, d);
  const door = box && legs && legs[k].c.el === box.card.el;
  return scene(X, door ? [cardLeg(box.card, side, 14)] : legs, 50, async (Y, walked) => {
    const { C } = Y;
    // Out on the side of the door with more room, on the card and with the
    // torches on the screen; as many children as stand there, 58 px apart
    // (all on level ground, the torches above every head).
    const apart = 58, L = door && walked ? walked[0] : null, room1 = (s, from) => (s < 0 ? from - Math.max(box.card.l + 14, 58) : Math.min(box.card.r - 14, innerWidth - 58) - from);
    const left = L ? box.x + DOOR_X : 0, right = L ? box.x + box.w - 12 : 0;
    const out1 = L && room1(-1, left) >= room1(1, right) ? -1 : 1, from = out1 < 0 ? left : right, room = L ? room1(out1, from) : Infinity;
    const who = ["young", "young2"].slice(0, Math.max(1, Math.min(P.kids, Math.floor((room - TAIL) / apart))));
    const M = who.map((w) => member(Y, w, { speed: 50 })), gran = member(Y, "granny", { speed: 50 });
    M.forEach((m) => giveLila(Y, m));
    if (!L) {
      for (const m of M) { raise(Y, m, P.arm); drawLila(Y, m, LILA_FR[P.flame]); wave(Y, m); }
      await Promise.all([...M, gran].map((m, i) => C.wait(i * 1500).then((ok) => ok && C.stroll(m.a, side, 13000))));
      return;
    }
    const X0 = { C, L }, spot = (i) => onLeg(L, from + out1 * (TAIL + i * apart));
    const all = [...M, gran], spots = [...M.map((m, i) => spot(M.length - i)), spot(1 - 36 / apart)]; // the grandmother close to the youngest
    const come = await Promise.all(all.map(async (m, i) => {
      await routeStepIn(X0, m.a, onLeg(L, from), out1, 700);
      if (!(await C.wait(i * 300))) return false;
      if (!(await C.walk(m.a, L, spots[i]))) return false;
      C.pose(m.a, 6, out1);
      return true;
    }));
    if (!come.every(Boolean) || !(await C.wait(900))) return;
    for (const m of M) {
      raise(Y, m, P.arm);
      if (!(await light(Y, m))) return;
    }
    if (!(await C.wait(1200))) return;
    M.forEach((m) => wave(Y, m, true));
    if (!(await C.wait(3000))) return;
    M.forEach((m) => wave(Y, m));
    const step = Math.min(60, room - TAIL - M.length * apart);
    if (!P.short && step > 20) { // a few steps on, all together
      if (!(await Promise.all(all.map((m) => C.walk(m.a, L, m.a.x + out1 * step)))).every(Boolean)) return;
      if (!(await C.wait(1500))) return;
    }
    await Promise.all(M.map((m) => lilaTo(Y, m, LILA_FR.burnt, 1800)));
    if (!(await C.wait(400))) return;
    await Promise.all(all.map((m, i) => C.wait(i * 200).then((ok) => ok && C.exit(m.a, out1))));
  });
}

const SCENES = { buy, setup, home, rest, run: runLine, fire: crossroads, ready, sticks, again };
async function play(run, ctx) {
  const S = sprites(), st = run.lile || (run.lile = { seq: 0 });
  const P = plan(ctx, innerWidth);
  tidy(st, P);
  if (!(await run.settle(1500))) return;
  st.seq++;
  const side = st.seq % 2 ? 1 : -1;
  await SCENES[P.scene]({ run, ctx, S, P, st, side, look: LOOKS.of(ctx) });
  await run.sleep(900);
}

defineSeason({
  id: "lilanje-rs",
  name: "Lilanje",
  since: "0.3.4",
  aka: ["Лилање", "Petrovdanske lile"],
  cultures: ["serbia"],
  region: ["Western Serbia"],
  date: DATE.fixed(7, 11),
  parts: { lead: { days: 2 }, day: { phases: ["dusk", "night"] }, after: { days: 1 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "dusk" },
    actor: { name: "a child with a lila", select: '[data-sf-actor="child"]' },
  },
  internals: { ART, LL_PAL, rim, LILA, LILA_FR, HEAD, BURNT, GRIP, HUB, KIDS, SMALL, ADULTS, kidFrames, handOf, HAND, FIRE, FIRE_FRAMES, PEN, STALL, soldFrame, COVERED, SMOKE, STEAM, DOOR, PORCH, SIGN, ROOM, GAP, TAIL, PAD, PEN_W, keepsOf, tidy, whirlPath, lineRoute, fireCast, STEP, BESIDE, stickFrame, lineOf, sceneOf, plan },
});
} // end of the show's own code
}

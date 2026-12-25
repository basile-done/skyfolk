// Skyfolk 0.3.3, show file "saint-martin-fr": built from src/seasons/saint-martin-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "saint-martin-fr";
export const helpers = ["route","spots"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KF, LOOKS, PAL, WILD, blank, bob, cardSpots, castPass, defineSeason, dots, evening, footsteps, fr, frameEl, grid, lazyArt, line, onActor, onLeg, out, pen, puff, px, quietX, setFrame, shown, smallHours, snowTop, spotFrame, stamp, steadyGlowHtml, sweat, upperCards, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// saint-martin-fr: La Saint-Martin in Dunkirk and French Flanders, 10 Nov and the day before (the beet carved by day and a lantern on a windowsill by night; on the 10th the lanterns in a row by day and, at dusk and at night, children with beet lanterns who find a lost grey donkey among the dunes and are each given a sweet bun)
//
// The children's lantern walk of the coast. Legend says the children found
// Saint Martin's lost donkey in the dunes and that he thanked them by turning
// its droppings into sweet buns. The saint is not drawn: nobody plays him in
// the walk, so the children and the donkey carry the story. The lanterns are
// fodder beets, hollowed and carved; their light is a steady glow and what
// lights them is not shown.
//   lead (9 Nov)  Small hours: whole beets wait on a card and a cat sits down
//                 beside them. Dawn, morning, afternoon: a child hollows out a
//                 beet and cuts a star into it at a table, a stage further
//                 each phase. Dusk and night: one finished lantern glows on a
//                 windowsill and the child comes to look.
//   day  (10 Nov) Small hours: before the evening walk, one lantern on a
//                 windowsill, softly lit and steady, and the cat. Dawn,
//                 morning, afternoon: the carved lanterns stand in a row
//                 and children come to look. Dusk and night: a line of
//                 children holds up glowing lanterns and searches: the first
//                 goes up to the dune, the others look about. The donkey's
//                 ears come up over the crest and it walks out from behind;
//                 a neighbour comes in among the children and hands each a
//                 bun; the first child eats its own, takes the donkey's lead rope and they
//                 all go back together, a figure's width and more apart.
//   after         none.
// Weather: in wind each child cups a hand round the lantern and the dune
// grass leans over; in rain hoods go up and the walk goes on; in a storm or
// exceptional weather they hurry and skip the search; in fog the lanterns are
// wide soft discs and they search twice, quicker; snow lies on the dune and on heads;
// on a dry freezing day the last child slips. The indoor carving takes no
// weather wear and no hurry.
// Places: a scene plays on one "street", a card and the cards beside it in the
// same row, long enough for every figure to have a place of its own; where no
// street is, fewer figures play, or they stroll along the bottom of the screen.

// ---- art
const SM_PAL = {
  ...PAL,
  M: "#8a3358", H: "#c4703a", F: "#fff0a0", // beet: purple shoulder, orange skin, lit cut
  D: "#9a9da4", E: "#6d7078", P: "#e4e0d8", // donkey grey, shade, muzzle
  T: "#e3cd97", t: "#c4a86c", G: "#7d8f4a", J: "#a9b46a", // sand, marram grass
  c: "#e0a04a", C: "#a4652a", // bun crust
  i: "#3d2a24", q: "#7a5238", // window dusk inside, its warm lower half
};

// The beet, 11 × 14: leaf stubs, a lid cut off the purple shoulders, the orange
// body, the root. cuts: [x, y] pixels of the shape cut into it, solid shapes that
// read as no letter from either side.
const BEET_BODY = [
  "....e.e....", ".....e.....", "...MMMMM...", ".MMMMMMMMM.", ".MMMMMMMMM.", ".HHHHHHHHH.",
  "HHHHHHHHHHH", "HHHHHHHHHHH", "HHHHHHHHHHH", ".HHHHHHHHH.", "..HHHHHHH..", "...HHHHH...", ".....l.....", "......l....",
];
const span = (y, ...xs) => xs.map((x) => [x, y]);
const CUTS = {
  star: [...span(6, 5), ...span(7, 3, 4, 5, 6, 7), ...span(8, 4, 5, 6), ...span(9, 3, 7)],
  heart: [...span(6, 3, 4, 6, 7), ...span(7, 3, 4, 5, 6, 7), ...span(8, 3, 4, 5, 6, 7), ...span(9, 4, 5, 6), ...span(10, 5)],
  diamond: [...span(6, 5), ...span(7, 4, 5, 6), ...span(8, 3, 4, 5, 6, 7), ...span(9, 4, 5, 6), ...span(10, 5)],
  window: [6, 7, 9, 10].flatMap((y) => span(y, 3, 4, 6, 7)),
};
const KINDS = Object.keys(CUTS);
// cut colour: F lit, i dark (unlit); the lid's cut line has it too.
const beet = (kind, cut = "F") => dots(BEET_BODY, [...CUTS[kind].map(([x, y]) => [x, y, cut]), ...[1, 3, 5, 7, 9].map((x) => [x, 5, cut])]);
// The held lantern, 14 × 14: the beet with the child's two hands under it;
// frames 0-3 the four cuts, 4-7 the same against the wind: the child's forearm
// goes round under the beet and the open hand stands up on its far side, the
// light left clear.
const held = (kind, shield) => {
  const g = stamp(blank(14, 14), beet(kind), 1, 0);
  if (!shield) return dots(g, [[1, 9, "s"], [2, 10, "s"], [2, 9, "s"], [10, 9, "s"], [9, 10, "s"], [10, 10, "s"]]);
  const row = (y, x0, x1, c) => Array.from({ length: x1 - x0 + 1 }, (_, i) => [x0 + i, y, c]);
  return dots(g, [...row(11, 0, 11, "k"), ...row(10, 0, 1, "Q"), ...row(11, 0, 2, "Q"), ...row(12, 0, 11, "Q"), ...row(13, 1, 10, "Q"), ...row(11, 10, 12, "Q"),
    ...[5, 6, 7, 8, 9, 10].flatMap((y) => [[12, y, "s"], [13, y, "s"]]), [13, 4, "s"], [11, 10, "s"]]);
};
const HELD = [...KINDS.map((k) => held(k, false)), ...KINDS.map((k) => held(k, true))];

// A child, 16 × 18, facing right: bobble hat (R), coat (Q), scarf (V).
const KID_PALS = [["r", "u", "y"], ["y", "r", "e"], ["e", "d", "w"]].map(([R, Q, V]) => ({ ...SM_PAL, R: PAL[R], Q: PAL[Q], V: PAL[V] }));
const LEGS = [
  ["....aaaa....", "....aa.aa...", "...aa...aa..", "..kk....kk.."], ["....aaaa....", "....aaaa....", ".....aaa....", ".....kkk...."],
  ["....aaaa....", "...aa.aa....", "..aa...aa...", "..kk...kk..."], ["....aaaa....", "....aaaa....", "....aaa.....", "....kkk....."],
  ["...aaaaaa...", "...aa..aa...", "...kk..kk...", "............"], ["...aaaaaa...", "..aa....aa..", ".aa......aa.", ".kk......kk."],
  ["....aaaa....", "....aa.aa...", "....aa.aa...", "....kk.kk..."],
];
const knife = (y, x = 13) => [[x, y, "E"], [x + 1, y, "w"], [x + 2, y, "w"]];
const BACK_ARM = [[2, 9, "Q"], [1, 10, "Q"], [0, 11, "s"]]; // stretched behind: the lantern's handhold, the lead rope
const FRONT = [[8, 9, "Q"], [9, 9, "Q"], [8, 10, "Q"], [9, 10, "Q"]];
const ARMS = { // [x, y, colour]
  hold: FRONT,
  raise: [[8, 9, "Q"], [9, 8, "Q"], [10, 7, "Q"], [10, 6, "Q"]],
  take: [...BACK_ARM, [9, 9, "Q"], [10, 9, "Q"], [11, 9, "Q"], [12, 9, "s"], [13, 9, "s"]],
  eat: [...BACK_ARM, [9, 10, "Q"], [10, 9, "Q"], [11, 8, "s"], [10, 8, "s"]],
  lead: [...BACK_ARM, ...FRONT],
  down: [[9, 9, "Q"], [9, 10, "Q"], [9, 11, "Q"], [9, 12, "s"]],
  hollowA: [[9, 8, "Q"], [10, 7, "Q"], [11, 6, "Q"], [12, 5, "s"], ...knife(4), [9, 10, "Q"], [10, 9, "Q"], [11, 9, "Q"], [12, 9, "s"]],
  hollowB: [[9, 8, "Q"], [10, 7, "Q"], [11, 7, "Q"], [12, 6, "s"], ...knife(5), [9, 10, "Q"], [10, 9, "Q"], [11, 9, "Q"], [12, 9, "s"]],
  carveA: [[9, 9, "Q"], [10, 8, "Q"], [11, 7, "Q"], [12, 7, "s"], ...knife(7), [9, 11, "Q"], [10, 11, "Q"], [11, 11, "Q"], [12, 10, "s"]],
  carveB: [[9, 9, "Q"], [10, 8, "Q"], [11, 8, "Q"], [12, 9, "s"], ...knife(9), [9, 11, "Q"], [10, 11, "Q"], [11, 11, "Q"], [12, 11, "s"]],
  point: [[9, 9, "Q"], [10, 8, "Q"], [11, 8, "Q"], [12, 7, "s"]],
  cheer: [[9, 8, "Q"], [10, 7, "Q"], [10, 6, "s"], [2, 8, "Q"], [1, 7, "Q"], [1, 6, "s"]],
  slip: [[9, 9, "Q"], [10, 9, "Q"], [11, 9, "s"], [2, 9, "Q"], [1, 9, "Q"], [0, 9, "s"]],
};
function kidFrame(arm, legs) {
  const g = grid(16, 18), [P, H] = pen(g);
  H(5, 6, 0, "R"); H(4, 7, 1, "R"); H(3, 8, 2, "R"); H(3, 8, 3, "V");
  for (let y = 4; y <= 6; y++) H(3, 8, y, "s");
  P(3, 4, "a"); P(3, 5, "a"); P(7, 4, "k"); P(8, 6, "d");
  H(3, 8, 7, "V"); P(2, 8, "V"); P(2, 9, "V");
  for (let y = 8; y <= 13; y++) H(3, 8, y, "Q");
  LEGS[legs].forEach((row, i) => { [...row].forEach((c, x) => { if (c !== ".") P(x, 14 + i, c); }); });
  for (const [x, y, c] of ARMS[arm]) P(x, y, c);
  return out(g);
}
// with a lantern: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 raised, 8 a hand out for
// the bun, 9 eating it, 10-11 walking with it, 12-13 walking with the lead
// rope, 14 standing with it
const KID = [...[0, 1, 2, 3, 4, 5, 6].map((l) => kidFrame("hold", l)), kidFrame("raise", 6), kidFrame("take", 6), kidFrame("eat", 6),
  kidFrame("eat", 0), kidFrame("eat", 1), kidFrame("lead", 0), kidFrame("lead", 1), kidFrame("lead", 6)];
// empty-handed: 0-3 walk, 4 jump, 5 slip, 6 stand, 7-8 carving, 9 point,
// 10 cheer, 11-12 hollowing
const FREE = [...[0, 1, 2, 3, 4].map((l) => kidFrame("down", l)), kidFrame("slip", 5), ...["down", "carveA", "carveB", "point", "cheer", "hollowA", "hollowB"].map((a) => kidFrame(a, 6))];
const KF = { jump: 4, slip: 5, stand: 6, raise: 7, take: 8, eat: 9, bunWalk: 10, leadWalk: 12, lead: 14, carve: [7, 8], point: 9, cheer: 10, hollow: [11, 12] };
// The hood over the hat in rain, on the ringed grid (18 × 20), the face left clear.
const hoodFrame = () => {
  const g = grid(18, 20), [, H] = pen(g);
  H(6, 7, 0, "Q"); H(5, 9, 1, "Q"); H(4, 10, 2, "Q"); H(3, 10, 3, "Q"); H(3, 10, 4, "Q");
  for (let y = 5; y <= 7; y++) H(3, 4, y, "Q");
  H(4, 6, 8, "Q");
  return out(g);
};
const hood = (n) => Array.from({ length: n }, hoodFrame);

// The neighbour with the basket of buns, 20 × 22 (an ordinary coat and cap):
// 0-3 walk, 4 jump, 5 stand, 6 an arm held out over the basket.
const NEIGH = { jump: 4, stand: 5, give: 6 };
const ADULT_LEGS = [[[5, 4], [10, 11]], [[7, 7], [9, 9]], [[6, 5], [9, 10]], [[7, 7], [8, 8]], [[6, 5], [10, 10]], [[7, 7], [10, 10]]];
const adultFrame = (legs, give) => {
  const g = grid(20, 22), [P, H] = pen(g);
  H(7, 10, 0, "u"); H(6, 11, 1, "u"); H(6, 12, 2, "v");
  for (let y = 3; y <= 6; y++) H(6, 11, y, "s");
  P(6, 3, "a"); P(6, 4, "a"); P(6, 5, "a"); P(10, 4, "k"); H(6, 11, 7, "r"); P(5, 8, "r"); P(5, 9, "r");
  for (let y = 8; y <= 16; y++) H(6, 11, y, "e");
  for (const [a, b] of ADULT_LEGS[legs]) { P(a, 17, "k"); P(a, 18, "k"); P(b, 19, "k"); P(b, 20, "k"); H(b, b + 1, 21, "a"); }
  // the basket
  H(11, 15, 12, "c"); P(12, 11, "c"); P(14, 11, "c"); P(13, 12, "C"); P(15, 12, "C");
  for (let y = 13; y <= 15; y++) for (let x = 10; x <= 16; x++) P(x, y, (x + y) % 2 ? "b" : "l");
  if (give) { H(9, 11, 9, "v"); H(12, 14, 9, "e"); H(14, 15, 10, "e"); H(16, 17, 10, "s"); } else { H(9, 10, 10, "v"); H(10, 11, 11, "v"); P(10, 13, "s"); }
  return out(g);
};
const ADULT = [...[0, 1, 2, 3, 4, 5].map((l) => adultFrame(l, false)), adultFrame(5, true)];

// The donkey, 30 × 25, facing right: 0-3 walk, 4 jump, 5 stand, 6 head up,
// 7 lying low behind the dune, 8 lying with its head and ears up.
const donkeyHead = (g, hy, back) => {
  const [P, H, V] = pen(g);
  H(21, 26, hy, "D"); H(21, 27, hy + 1, "D"); H(21, 28, hy + 2, "D"); H(22, 28, hy + 3, "D"); H(24, 28, hy + 4, "D");
  H(26, 28, hy + 2, "P"); H(25, 28, hy + 3, "P"); H(25, 27, hy + 4, "P"); P(28, hy + 3, "k"); P(24, hy + 1, "k");
  if (back) { H(17, 21, hy, "D"); H(17, 21, hy + 1, "E"); return; } // the ears laid back
  for (const x of [20, 23]) { V(x, hy - 6, hy - 1, "D"); V(x + 1, hy - 5, hy - 1, "E"); P(x, hy - 6, "k"); }
};
const donkeyFrame = (legs, up) => {
  const g = grid(30, 25), [P, H, V] = pen(g), hy = up ? 6 : 7;
  const X = [[5, 8, 17, 20], [6, 7, 18, 19], [4, 9, 16, 21], [6, 7, 18, 19], [6, 9, 18, 21], [5, 8, 17, 20]][legs];
  X.forEach((x, i) => { V(x, 18, 23, i % 2 ? "D" : "E"); V(x + 1, 18, 23, i % 2 ? "D" : "E"); H(x, x + 1, 24, "k"); });
  H(6, 20, 12, "D"); for (let y = 13; y <= 17; y++) H(5, 21, y, "D"); H(7, 19, 18, "P");
  V(3, 13, 17, "D"); P(4, 12, "D"); V(2, 17, 19, "k"); V(3, 18, 20, "k");
  for (let i = 0; i < 6; i++) H(18 + Math.floor(i / 2), 23 + Math.floor(i / 2), hy + 5 - i, "D");
  for (let i = 0; i < 7; i++) P(17 + Math.floor(i / 2), hy + 5 - i, "k");
  donkeyHead(g, hy, false);
  return out(g);
};
const donkeyLying = (up) => {
  const g = grid(30, 25), [P, H] = pen(g), hy = up ? 10 : 17;
  H(10, 18, 17, "D"); for (let y = 18; y <= 23; y++) H(8, 21, y, "D"); H(9, 21, 24, "E");
  for (let y = hy; y <= 20; y++) H(18, 24, y, "D");
  donkeyHead(g, hy, !up);
  P(17, 17, "k");
  return out(g);
};
const DONKEY = [...[0, 1, 2, 3, 4, 5].map((l) => donkeyFrame(l, false)), donkeyFrame(5, true), donkeyLying(false), donkeyLying(true)];
const DK = { jump: 4, stand: 5, up: 6, low: 7, peek: 8 };
// The halter and lead rope, pinned on the donkey: from its muzzle to the hand
// of the child LEAD px in front of it.
const ROPE = ["b..........", "b..........", "bb.........", ".bb........", "..b........", "..bb.......", "...bb......", "....bbb....", "......bbb..", "........bb."];
const LEAD = 58;

// The dune with marram grass, 44 × 25 (0 upright, 1 the grass leaning): the
// crest is 15 px high, enough to hide the lying donkey.
const duneTop = (x) => 24 - Math.round(14 * Math.max(0, Math.sin((Math.PI * (x + 1)) / 45)) ** 0.6);
const duneFrame = (lean, snow) => {
  const g = grid(44, 25), [P, , V] = pen(g);
  for (let x = 0; x < 44; x++) {
    const y = duneTop(x);
    V(x, y, 24, "T");
    for (let r = y + 3; r <= 24; r += 3) if ((x + r) % 5 === 0) P(x, r, "t");
    if (snow) V(x, y, Math.min(24, y + 1), "n");
  }
  for (const [x, h] of [[4, 6], [8, 8], [12, 5], [31, 5], [35, 8], [39, 6]]) {
    const y = duneTop(x);
    for (let i = 0; i < h; i++) {
      const o = lean ? Math.round((i * i) / (h * 0.75)) : 0;
      P(x + o, y - i, "G");
      if (i < h - 1) { P(x - 2 + o + (i > h / 2 && !lean ? -1 : 0), y - i, "J"); P(x + 2 + o + (i > h / 2 && !lean ? 1 : 0), y - i, i % 2 ? "G" : "J"); }
    }
  }
  return out(g);
};
const DUNE = [duneFrame(false, false), duneFrame(true, false)];
const DUNE_SNOW = [duneFrame(false, true), duneFrame(true, true)];

// The sweet bun, 5 × 3: a small round brioche, smaller than a child's head;
// whole, and half eaten.
const BUN = [[".cyc.", "ccccc", ".CCC."], [".cy..", "ccc..", ".CC.."]];

// A low table with the beet being made, 32 × 24, the beet at the near (left)
// end: 0 whole, 1 the top cut off and hollowed, 2 one shape cut, 3 finished
// (lid on, unlit).
const TABLE_BEET = [3, 5]; // where the beet stands in it
const tableFrame = (stage) => {
  const g = grid(32, 24), [, H, V] = pen(g);
  H(0, 31, 18, "l"); H(0, 31, 19, "b"); for (const x of [3, 27]) { V(x, 20, 23, "b"); V(x + 1, 20, 23, "a"); }
  let rows = g.map((r) => r.join(""));
  const whole = ["..e.ee.e...", "...eeee....", ...BEET_BODY.slice(2)];
  const open = [...blank(11, 2), "..PPPPPPP..", ".PPiiiiiPP.", ".MPPPPPPPM.", ".HHHHHHHHH.", ...BEET_BODY.slice(6)];
  const b = stage === 0 ? whole : stage === 1 ? open : stage === 2 ? dots(open, CUTS.star.map(([x, y]) => [x, y, "i"])) : beet("star", "i");
  rows = stamp(rows, b.slice(0, 13), ...TABLE_BEET);
  if (stage === 1 || stage === 2) rows = stamp(rows, [".e.e..", "..e...", "MMMMMM"], 15, 15); // the lid beside it
  if (stage > 0) rows = stamp(rows, [".PTPT..", "vvvvvvv", "uuuuuuu", ".uuuuu."], 23, 14); // the bowl of scooped beet
  return out(rows.map((r) => [...r]));
};
const TABLE = [0, 1, 2, 3].map(tableFrame);

// The window with the finished lantern on its sill, 24 × 26.
const windowFrame = () => {
  const g = grid(24, 26), [P, H, V] = pen(g);
  H(0, 23, 0, "a");
  for (let y = 1; y <= 20; y++) { H(0, 1, y, "a"); H(22, 23, y, "a"); H(2, 21, y, y < 12 ? "i" : "q"); }
  for (let y = 1; y <= 15; y++) { const w = y < 8 ? 3 : 2; H(2, 1 + w, y, "r"); H(22 - w, 21, y, "r"); P(2, y, "d"); P(21, y, "d"); }
  V(11, 1, 6, "a"); H(2, 21, 6, "a");
  H(0, 23, 21, "l"); H(0, 23, 22, "b"); H(2, 21, 23, "a");
  return stamp(out(g), beet("star"), 7, 8);
};

// The carved lanterns in a row on a trestle, 58 × 20, unlit.
const rowFrame = () => {
  const g = grid(58, 20), [, H, V] = pen(g);
  H(0, 57, 14, "l"); H(0, 57, 15, "b"); for (const x of [3, 53]) V(x, 16, 19, "a");
  let rows = g.map((r) => r.join(""));
  KINDS.forEach((k, i) => { rows = stamp(rows, beet(k, "i").slice(0, 13), 2 + i * 14, 1); });
  return out(rows.map((r) => [...r]));
};

// Three whole beets waiting, 37 × 20, the leaves still on.
const LEAVES = ["..J.....J..", ".JeJ.J.JeJ.", ".JeeJeJeeJ.", "..JeeeeeJ..", "...JeeeJ...", "....rer....", "....rrr...."];
const beetsFrame = () => {
  let rows = blank(37, 20);
  const whole = [...LEAVES, ...BEET_BODY.slice(2, 14)];
  [[0, 0], [13, 1], [26, 0]].forEach(([x, y]) => { rows = stamp(rows, whole.slice(0, 20 - y), x, y); });
  return out(rows.map((r) => [...r]));
};

// A cat, 16 × 11, facing right: 0-3 walk, 4 jump, 5 sit.
const catFrame = (legs, sit) => {
  const g = grid(16, 11), [P, H, V] = pen(g);
  if (sit) {
    for (let y = 5; y <= 10; y++) H(5, y < 7 ? 9 : 10, y, "a"); H(1, 4, 10, "a"); P(10, 10, "w");
    H(8, 12, 2, "a"); H(8, 12, 3, "a"); H(9, 11, 4, "a"); P(8, 1, "a"); P(12, 1, "a"); P(11, 3, "y"); P(9, 6, "w"); P(9, 7, "w");
  } else {
    H(3, 10, 5, "a"); H(3, 10, 6, "a"); H(3, 10, 7, "a"); V(2, 2, 5, "a"); P(3, 1, "a");
    H(10, 14, 3, "a"); H(10, 14, 4, "a"); H(11, 13, 5, "a"); P(10, 2, "a"); P(14, 2, "a"); P(13, 4, "y");
    const X = [[3, 5, 8, 10], [4, 4, 9, 9], [2, 6, 7, 11], [4, 4, 9, 9], [3, 4, 9, 10]][legs];
    X.forEach((x) => V(x, 8, 10, "a"));
  }
  return out(g);
};
const CAT = [0, 1, 2, 3, 4].map((l) => catFrame(l)).concat([catFrame(0, true)]);

const art = (frames, o) => ({ frames, pal: SM_PAL, ...o });
const over = (frames, o) => art(frames, { ring: false, ...o });
const ART = {
  ...Object.fromEntries(KID_PALS.flatMap((pal, i) => [
    [`kid${i}`, { frames: KID, pal }], [`free${i}`, { frames: FREE, pal }], [`lantern${i}`, { frames: HELD, pal }],
    [`hood${i}`, { frames: hood(KID.length), pal, ring: false }], [`freeHood${i}`, { frames: hood(FREE.length), pal, ring: false }],
  ])),
  kidSnow: over(snowTop(KID, { rel: true, maxRow: 2 })), freeSnow: over(snowTop(FREE, { rel: true, maxRow: 2 })),
  adult: art(ADULT), adultSnow: over(snowTop(ADULT, { rel: true, maxRow: 2 })),
  donkey: art(DONKEY), donkeySnow: over(snowTop(DONKEY, { maxRow: 12 })), rope: over([ROPE]), dune: art(DUNE), duneSnow: art(DUNE_SNOW),
  bun: art(BUN), table: art(TABLE), window: art([windowFrame()]), row: art([rowFrame()]), beets: art([beetsFrame()]),
  cat: art(CAT), catSnow: over(snowTop(CAT, { rel: true, maxRow: 3 })),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check them)
// The scene of a sequence.
function sceneOf(ctx) {
  const dark = ctx.phase === "dusk" || ctx.phase === "night";
  if (ctx.part === "lead") return smallHours(ctx) ? "beets" : dark ? "windowsill" : "carving";
  return smallHours(ctx) ? "sill" : dark ? "walk" : "row";
}
const CARVE = { dawn: [0, 1], morning: [1, 2], afternoon: [2, 3] };
function plan(ctx) {
  const scene = sceneOf(ctx), indoor = scene === "carving", look = LOOKS.of(ctx, { indoor });
  const f = ctx.family, windy = windOf(ctx) >= 2, fog = f === "fog";
  return {
    scene, indoor,
    carve: CARVE[ctx.phase] || CARVE.afternoon,
    hood: !indoor && (f === "rain" || WILD(f)),
    shield: windy, lean: windy, snow: f === "snow", hurry: look.hurry, slip: look.slip,
    search: WILD(f) ? 0 : fog ? 2 : 1, // rounds of the search before the donkey shows
    pace: fog ? 0.6 : 1, // the looking about, quicker when there are two rounds
    glow: fog ? { size: 64, op: 0.75 } : { size: 40, op: 0.9 },
  };
}
// Who plays the walk and where they stand, px from the dune's middle towards
// the side the children came from, on a street with `room` px on that side:
// { kids: [the first child's place, …], neighbour, donkey }, or null (no room
// for two children, the neighbour and the donkey). Everyone has a place of its
// own: nobody ever stands on somebody else's. On a short street everybody stands
// closer up, and the donkey comes only half out from behind the dune.
const WALK = { donkey: 58, kids: [116, 200, 248], neighbour: 156, short: { donkey: 28, kids: [86, 162], neighbour: 124 }, end: 10 };
function placesOf(room) {
  const fits = (x) => room >= x + WALK.end, n = WALK.kids.filter(fits).length;
  if (n >= 2) return { donkey: WALK.donkey, kids: WALK.kids.slice(0, n), neighbour: WALK.neighbour };
  return fits(WALK.short.kids[1]) ? WALK.short : null;
}
// When each figure sets off for home, ms: from holds how far along the way home
// each one stands, the furthest first; it waits until the one in front is APART
// px ahead of it. All walk at one speed, so they stay that far apart.
const APART = 66;
const setOff = (from, speed) => {
  let t = 0;
  return from.map((x, i) => (t += i ? (Math.max(0, APART - (from[i - 1] - x)) / speed) * 1000 : 0));
};

// ---- the street: where a scene plays
const STREET = { gap: 20, pad: 12, far: 380 };
// The card of element el and its neighbours in the same row: { c, cards, l, r,
// y }, the stretch the figures walk (a gap of STREET.gap px is stepped over).
function streetOf(cards, el) {
  const c = cards.find((k) => k.el === el);
  if (!c) return null;
  const row = cards.filter((k) => Math.abs(k.top - c.top) <= 2), S = { c, cards: [c], l: c.l, r: c.r };
  for (let hit = true; hit;) {
    hit = false;
    for (const k of row) {
      if (S.cards.includes(k) || k.l > S.r + STREET.gap || k.r < S.l - STREET.gap) continue;
      S.cards.push(k); S.l = Math.min(S.l, k.l); S.r = Math.max(S.r, k.r); hit = true;
    }
  }
  return { ...S, l: S.l + STREET.pad, r: S.r - STREET.pad, y: c.top - (c.cap ? 2 : 0) };
}
// The px a street has on its longer side of x.
const roomAt = (street, x) => (street ? Math.max(x - street.l, street.r - x) : 0);
// The card for a picture sp of this scene and the wish for its place along it:
// { el, frac }. needs: the room its figures want beside the picture's middle,
// best first. The pictures's place is where cardSpots will slide it, so the
// cards with a blank spot for it come first (#81), then the least bad place.
function chooseCard(run, sp, needs) {
  const cards = DECOR.forDecor(run.owner), walks = DECOR.forPass(run.owner), up = sp.h - 2, all = [];
  const wide = upperCards(cards, sp.w + 12, 0.85), pool = wide.length ? wide : upperCards(cards, 60, 0.95);
  for (const c of pool) {
    const street = streetOf(walks, c.el), lo = c.left + 6, hi = lo + Math.max(0, c.width - 12 - sp.w);
    const at = [0.5, 0, 1].map((frac) => { const q = quietX(c, lo + frac * (hi - lo), sp.w, up, lo, hi); return { el: c.el, frac, cost: q.cost, room: roomAt(street, q.x + sp.w / 2) }; });
    all.push(...at);
  }
  for (const blankOnly of [true, false]) for (const need of needs) {
    const hit = all.find((q) => q.room >= need && (!blankOnly || !q.cost));
    if (hit) return hit;
  }
  return all.reduce((best, q) => (!best || q.room > best.room ? q : best), null);
}
// One decoration picture on a card, kept on the run for the window.
function onCardAt(X, key, needs, frame = 0, drawn) {
  const { run, S, st, P } = X;
  let d = st[key];
  if (!d || d.dead) {
    const at = chooseCard(run, S[key], needs);
    if (!at) return null;
    const sp = () => (key === "dune" && P.snow ? S.duneSnow : S[key]);
    d = st[key] = cardSpots(run, key, [{ el: at.el, frac: at.frac, frame }], { h: S[key].h + 2, sink: 2, sprite: sp, drawn });
  } else spotFrame(d, d.data.spots[0], frame);
  return d;
}
// The way to a drawn picture along its street: { L (one leg, from the far end
// of the longer side past the picture), cx (the picture's middle), d, room },
// or null (no street).
function wayTo(X, d) {
  const s = d && !d.dead && d.data.spots[0], street = s && s.cx != null && streetOf(DECOR.forPass(X.run.owner), s.el);
  if (!street) return null;
  const dir = s.cx - street.l >= street.r - s.cx ? 1 : -1, start = dir > 0 ? Math.max(street.l, s.cx - STREET.far) : Math.min(street.r, s.cx + STREET.far);
  return { s, cx: s.cx, d: dir, room: Math.abs(s.cx - start), L: { c: street.c, cards: street.cards, x0: start, x1: dir > 0 ? street.r : street.l, y: street.y } };
}

// ---- helpers inside the show
const wrap = (X) => (a) => (X.P.hurry ? a * LOOKS.HURRY : a);
function dressKid(X, el, i, free) {
  const { run, S, look, P } = X;
  LOOKS.dress(run, el, look, { strips: { snow: free ? S.freeSnow : S.kidSnow }, mouth: [4, 11] });
  if (P.hood) run.wear(el, S[`${free ? "freeHood" : "hood"}${i}`], null, null, "hood");
}
// the actor's name, written out for the self-test's conformance check
const LANTERN_CHILD = { name: "lantern-child" };
// A child with a lantern in its hands: the lantern pinned (and its glow) in front.
function lanternKid(X, i) {
  const { C, S, P } = X;
  const a = C.actor(S[`kid${i}`], LANTERN_CHILD.name, { speed: wrap(X)(64), dress: (el) => {
    dressKid(X, el, i, false);
    el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(P.glow.size, 32, 16, { opacity: P.glow.op, attrs: "data-glow" }));
    wearFrame(el, S[`lantern${i}`], 18, 0, "lantern", i + (P.shield ? KINDS.length : 0));
  } });
  return { a, i, g: null };
}
// Where the lantern is held: at the chest, high, or in the hand behind (the
// other one is free for the bun).
const HOLD = { chest: [0, 0], up: [0, -8], back: [-38, 4] };
function hold(X, m, where) {
  const { P, S, run } = X, [x, y] = HOLD[where], glide = where !== "back" && m.at !== "back";
  m.at = where;
  for (const e of m.a.el.querySelectorAll('[data-look="lantern"],[data-glow]')) {
    const from = e.style.transform || "translate(0px,0px)";
    e.style.transform = `translate(${x}px,${y}px)`;
    if (glide) run.fx(e, [{ transform: from }, { transform: e.style.transform }], { duration: 350, easing: "ease-out" });
  }
  setFrame(m.a.el.querySelector('[data-look="lantern"]'), S[`lantern${m.i}`], m.i + (P.shield && where !== "back" ? KINDS.length : 0));
}
// The lantern held high (up) or back at the chest, facing d.
function raise(X, m, up, d) {
  X.C.pose(m.a, up ? KF.raise : KF.stand, d);
  hold(X, m, up ? "up" : "chest");
}
const freeKid = (X, i, speed = 56) => {
  const a = X.C.actor(X.S[`free${i}`], `child-${i}`, { speed: wrap(X)(speed), dress: (el) => dressKid(X, el, i, true) });
  return { a, i, g: null };
};
const catActor = (X) => X.C.actor(X.S.cat, "cat", { speed: wrap(X)(40), cycle: 520, dress: (el) => LOOKS.dress(X.run, el, X.look, { strips: { snow: X.S.catSnow }, sweat: false }) });
const donkeyActor = (X) => X.C.actor(X.S.donkey, "donkey", { speed: wrap(X)(64), cycle: 620, dress: (el) => LOOKS.dress(X.run, el, X.look, { strips: { snow: X.S.donkeySnow }, sweat: false }) });

// a walks to x along leg L; its footprints go into the snow of every card it
// passes.
function walkTo(X, a, L, x, speed = a.speed) {
  const { C, run } = X, ms = (Math.abs(x - a.x) / speed) * 1000, d = Math.sign(x - a.x) || a.d;
  for (const c of L.cards) footsteps(run, c, a.x, x, ms, a.cycle / 2, d, () => C.halted);
  return C.walk(a, null, x, speed);
}
// m drops in at the start of the way and walks to x, standing in f facing d;
// slip: it slips once on the ice on the way.
async function arrive(X, way, m, x, f, d, slip) {
  let once = slip;
  await $(walkRoute(X.C, [way.L], m, 0, x, { walk: (q, L, to) => walkTo(X, q.a, L, to), frame: KF.jump, slip: () => { const s = once; once = false; return s; } }));
  X.C.pose(m.a, f, d);
}
// Off the screen the way it came.
async function goHome(X, way, m) {
  await $(walkTo(X, m.a, way.L, way.L.x0));
  await $(X.C.exit(m.a, -way.d));
}
// Several things at once; one stopped stops the scene.
const together = (list) => Promise.all(list).then(() => true);

// Run a scene's script on the way to a picture. Without a street (no cards, or
// no room for it: script.fits) the figures stroll along the bottom edge of the
// screen, each px apart (the px from the middle of the one before it).
async function onWay(X, d, actors, script, fits = () => true) {
  if (d) await X.run.sleep(160); // the picture is drawn
  const found = wayTo(X, d), way = found && fits(found) ? found : null;
  const front = []; // the scene's own pictures on the stage
  try {
    return await castPass(X.run, { legs: way ? [way.L] : null, speed: 60, cycle: 480, halt: () => front.forEach((e) => e.remove()) }, async (C) => {
      X.C = C;
      if (way) return script(way, front);
      const list = actors(), v = wrap(X)(innerWidth < 600 ? 44 : 70);
      let behind = 0;
      return together(list.map(({ a, gap = 0 }, i) => {
        if (i) behind += gap + (a.w - list[i - 1].a.w) / 2 - (a.w - list[i - 1].a.w); // the walk starts each at its own width past the edge
        return C.wait((behind / v) * 1000).then((ok) => ok && C.stroll(a, 1, ((innerWidth + a.w) / v) * 1000));
      }));
    });
  } finally { front.forEach((e) => e.remove()); }
}

// ---- the scenes
// The walk: the lanterns, the search, the donkey out from behind the dune, the
// buns, and everybody back with the donkey on its lead rope.
async function walkScene(X) {
  const { run, S, P } = X, needs = [WALK.kids[2], WALK.kids[1], WALK.short.kids[1]].map((x) => x + WALK.end);
  const spot = onCardAt(X, "dune", needs, P.lean ? 1 : 0);
  const rope = (donkey) => wearFrame(donkey.el, S.rope, 52, 2 * (DONKEY_MUZZLE + 1), "rope");
  return onWay(X, spot, () => {
    const kids = [2, 1, 0].map((i) => lanternKid(X, i)), donkey = donkeyActor(X);
    leadBy(X, kids[2]); rope(donkey);
    return [...kids.map((m) => ({ a: m.a, gap: 50 })), { a: donkey, gap: LEAD }];
  }, async (way, front) => {
    const { C } = X, { L, d, cx } = way, at = placesOf(way.room), X0 = (px) => cx - d * px, home = -d;
    // the donkey lies behind the dune: the dune's picture once more in front of it
    const donkey = donkeyActor(X), hide = frameEl(P.snow ? S.duneSnow : S.dune, P.lean ? 1 : 0, way.s.x0, way.s.y0, { attrs: "data-front" });
    front.push(hide);
    run.stage.append(donkey.el, hide);
    C.place(donkey, X0(-14), L.y, home);
    C.pose(donkey, P.search ? DK.low : DK.peek, home);
    const kids = at.kids.map((_, i) => lanternKid(X, i)), place = at.kids.map(X0), [first] = kids;
    await $(together(kids.map(async (m, i) => {
      await $(C.wait((i * 46 * 1000) / m.a.speed));
      await arrive(X, way, m, place[i], KF.stand, d, P.slip && i === kids.length - 1);
      return true;
    })));
    for (let r = 0; r < P.search; r++) await searchRound(X, way, kids, place);
    // the ears come up behind the first child's back; another child sees them
    if (P.search) { C.pose(donkey, DK.peek, home); await $(C.wait(900)); }
    raise(X, kids[1], true, d);
    bob(run, kids[1].a, [0, -8, 0, -4, 0], 520);
    await $(C.wait(420));
    kids.forEach((m) => raise(X, m, true, d));
    C.pose(donkey, DK.stand, home);
    await $(C.wait(600));
    // out from behind the dune to the first child
    await $(walkTo(X, donkey, L, X0(at.donkey), wrap(X)(44)));
    C.pose(donkey, DK.up, home);
    kids.forEach((m, i) => { raise(X, m, false, d); run.later(i * 130, () => bob(run, m.a, [0, -7, 0], 380)); });
    await $(C.wait(800));
    C.pose(donkey, DK.stand, home);
    const neighbour = await buns(X, way, kids, at, X0);
    // the first child takes the lead rope, and they all go back together
    leadBy(X, first);
    C.pose(first.a, KF.lead, home);
    rope(donkey);
    await $(C.wait(700));
    // whoever stands furthest along sets off first, the one with the donkey last
    const order = [...kids.slice(1).map((m) => m.a), neighbour].sort((p, q) => home * (q.x - p.x)), v = first.a.speed;
    const at0 = setOff([...order, first.a].map((a) => home * a.x), v);
    const go = async (a, i) => { await $(C.wait(at0[i])); await $(walkTo(X, a, L, L.x0, v)); return C.exit(a, home); };
    const pair = async () => {
      const stop = L.x0 - first.a.x;
      await $(C.wait(at0[order.length]));
      await $(together([walkTo(X, first.a, L, first.a.x + stop), walkTo(X, donkey, L, donkey.x + stop, v)]));
      const far = (home > 0 ? C.vw - donkey.x : -donkey.x) + home * donkey.w; // side by side off the screen
      return together([first.a, donkey].map((a) => C.jump(a, a.x + far, a.y + 100, 90, a === donkey ? DK.jump : KF.lead).then((ok) => $(ok))));
    };
    return together([...order.map(go), pair()]);
  }, (way) => !!placesOf(way.room));
}
const DONKEY_MUZZLE = 8; // the row of the halter on the standing donkey
// m walks with the lantern in front and the other hand behind it, on the rope.
function leadBy(X, m) {
  m.a.carry = KF.leadWalk;
  hold(X, m, "chest");
}
// One round of the search: the first child goes up to the dune, holds the
// lantern high, turns and holds it the other way; the others look back the
// way they came, then ahead a few steps on, so no lantern is held into another.
async function searchRound(X, way, kids, place) {
  const { C, P } = X, { d, L } = way, STEP = 34;
  const look = async (m, dir, ms) => { raise(X, m, true, dir); await $(C.wait(ms * P.pace)); raise(X, m, false, dir); await $(C.wait(180 * P.pace)); };
  await $(together(kids.map(async (m, i) => {
    const there = i ? onLeg(L, place[i] + d * (i === 1 ? 24 : -16)) : place[0] + d * STEP;
    await $(C.wait(i * 260 * P.pace));
    if (i) await look(m, -d, 620);
    await $(walkTo(X, m.a, L, there));
    await look(m, d, 760);
    if (!i) await look(m, -d, 620);
    await $(walkTo(X, m.a, L, place[i]));
    C.pose(m.a, KF.stand, i ? d : -d);
    return true;
  })));
}
// The buns: the neighbour comes in between the first child and the others and
// puts one into each child's hand; a child with a bun steps back for the next.
async function buns(X, way, kids, at, X0) {
  const { C, S, run, look } = X, { L, d } = way;
  const n = C.actor(S.adult, "neighbour", { speed: kids[0].a.speed, dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S.adultSnow }, mouth: [6, 11] }) });
  await $(C.drop(n, L, X0(at.neighbour), d));
  C.pose(n, NEIGH.stand, d);
  await $(C.wait(300));
  const give = async (m, dir) => { // the neighbour turns to m (dir), who turns to the neighbour
    C.pose(m.a, KF.take, -dir);
    hold(X, m, "back");
    C.pose(n, NEIGH.give, dir);
    const bun = wearFrame(n.el, S.bun, 34, 14, "offer");
    await $(C.wait(750));
    bun.remove();
    wearFrame(m.a.el, S.bun, 18, 10, "bun");
    m.a.carry = KF.bunWalk;
    C.pose(m.a, KF.eat, -dir);
    C.pose(n, NEIGH.stand, dir);
    await $(C.wait(300));
  };
  await give(kids[0], d);
  await give(kids[1], -d);
  if (kids[2]) {
    const [, b, c] = kids, xb = b.a.x, xc = c.a.x;
    await $(together([walkTo(X, b.a, L, xc), walkTo(X, c.a, L, xb)]));
    C.pose(b.a, KF.eat, d);
    await give(c, -d);
  }
  kids.forEach((m, i) => run.later(i * 160, () => bob(run, m.a, [0, -2, 0, -2, 0], 700)));
  // the first child eats its bun up: both its hands are needed for what follows
  const bun = kids[0].a.el.querySelector('[data-look="bun"]');
  await $(C.wait(450));
  setFrame(bun, S.bun, 1);
  await $(C.wait(600));
  bun.remove();
  return n;
}
// The row of carved lanterns by day: two children come to look (one where the
// street is short).
async function rowScene(X) {
  const near = X.S.row.w / 2 + 16, spot = onCardAt(X, "row", [near + 52, near + 14]);
  return onWay(X, spot, () => [{ a: freeKid(X, 0).a }, { a: freeKid(X, 1).a, gap: 60 }], async (way) => {
    const { C } = X, { L, d, cx } = way, list = [freeKid(X, 0), ...(way.room >= near + 52 ? [freeKid(X, 1)] : [])];
    await $(together(list.map(async (m, i) => {
      await $(C.wait(i * 800));
      await arrive(X, way, m, onLeg(L, cx - d * (near + i * 38)), KF.stand, d, X.P.slip && i === list.length - 1);
      return true;
    })));
    await $(C.wait(600));
    for (const m of list) { C.pose(m.a, KF.point, d); await $(C.wait(1400)); }
    list.forEach((m) => C.pose(m.a, KF.cheer, d));
    await $(C.wait(900));
    list.forEach((m) => C.pose(m.a, KF.stand, d));
    await $(C.wait(1200));
    return together([...list].reverse().map(async (m, i) => { await $(C.wait(i * 700)); await goHome(X, way, m); return true; }));
  });
}
// The carving: a child at the table's near end, knife and hand on the beet,
// which goes a stage further. The table is mirrored when the child comes from
// the right.
async function carveScene(X) {
  const { run, P, S } = X, half = S.table.w / 2, spot = onCardAt(X, "table", [half + 60, half + 20], P.carve[0]);
  return onWay(X, spot, () => [{ a: freeKid(X, 1).a }], async (way) => {
    const { C } = X, { L, d, cx } = way, m = freeKid(X, 1), first = P.carve[0] === 0, frames = first ? KF.hollow : KF.carve;
    spotFrame(spot, way.s, P.carve[0], d < 0);
    await arrive(X, way, m, cx - d * (half + 9 - 2 * TABLE_BEET[0]), KF.stand, d);
    await $(C.wait(400));
    const carve = async (ms) => {
      for (let t = 0; t < ms; t += 640) {
        run.later(160, () => { const p = onActor(m.a, [33, first ? 12 : 18]); puff(run, p.x, p.y, { n: 3, spread: 9, colour: "#e8c98a" }); });
        await $(C.hold([[m.a, frames, d]], Math.min(640, ms - t), 320));
      }
    };
    await carve(2600);
    spotFrame(spot, way.s, P.carve[1]);
    await carve(1900);
    C.pose(m.a, KF.cheer, d);
    await $(C.wait(1100));
    C.pose(m.a, KF.stand, d);
    await $(C.wait(1600));
    await goHome(X, way, m);
    return true;
  });
}
// The lantern on the windowsill: the child comes to look.
const SILL_GLOW = 0.45; // the small hours' soft light on the sill
async function windowScene(X) {
  const { P, S } = X, near = S.window.w / 2 + 18, spot = onCardAt(X, "window", [near + 50, near + 14], 0, (box, s) => {
    box.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(P.glow.size + 10, s.x0 - box.x + S.window.w / 2, box.h - S.window.h + 32, { opacity: P.glow.op }));
  });
  return onWay(X, spot, () => [{ a: freeKid(X, 0, 46).a }], async (way) => {
    const { C } = X, { L, d, cx } = way, m = freeKid(X, 0, 46);
    await arrive(X, way, m, onLeg(L, cx - d * near), KF.stand, d, P.slip);
    await $(C.wait(2400));
    C.pose(m.a, KF.point, d);
    await $(C.wait(1600));
    C.pose(m.a, KF.stand, d);
    await $(C.wait(2600));
    await goHome(X, way, m);
    return true;
  });
}
// The small hours: the cat by the beets (the day before), or by the window
// (the day), where the lantern waits for the evening's walk on its sill,
// softly lit: a smaller, fainter glow than the evening before's, as steady.
async function catScene(X, key) {
  const { P, S } = X, near = S[key].w / 2 + 14, spot = onCardAt(X, key, [near + 50, near + 14], 0, key === "window" ? (box, s) => {
    box.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(P.glow.size - 8, s.x0 - box.x + S.window.w / 2, box.h - S.window.h + 32, { opacity: SILL_GLOW }));
  } : null);
  return onWay(X, spot, () => [{ a: catActor(X) }], async (way) => {
    const { C } = X, { L, d, cx } = way, m = { a: catActor(X), g: null };
    await arrive(X, way, m, onLeg(L, cx - d * near), 5, d);
    await $(C.wait(3200));
    bob(X.run, m.a, [0, -2, 0], 500);
    await $(C.wait(2500));
    await goHome(X, way, m);
    return true;
  });
}

async function play(run, ctx) {
  const S = sprites(), P = plan(ctx);
  if (!(await run.settle(1500))) return;
  const st = run.sm || (run.sm = {}); // the pictures, kept for the window
  const X = { run, ctx, P, S, st, look: LOOKS.of(ctx, { indoor: P.indoor }) };
  if (P.scene === "walk") await walkScene(X);
  else if (P.scene === "row") await rowScene(X);
  else if (P.scene === "carving") await carveScene(X);
  else if (P.scene === "windowsill") await windowScene(X);
  else await catScene(X, P.scene === "sill" ? "window" : "beets");
  await run.sleep(1200);
}

defineSeason({
  id: "saint-martin-fr",
  name: "La Saint-Martin",
  since: "0.3.4",
  aka: ["Sint-Maarten"],
  cultures: ["france"],
  date: DATE.fixed(11, 10),
  region: ["Hauts-de-France"],
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "cloudy", phase: "dusk" },
    actor: { name: "a child with a beet lantern", select: '[data-sf-actor="lantern-child"]' },
    decor: { name: "the dune", id: "dune", min: 1 },
  },
  internals: { ART, KF, DK, KID, FREE, DONKEY, DUNE, BUN, ROPE, LEAD, HELD, KINDS, TABLE_BEET, WALK, APART, CUTS, plan, sceneOf, placesOf, setOff, streetOf, sprites },
});
} // end of the show's own code
}

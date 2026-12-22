// saint-martin-fr: La Saint-Martin in Dunkirk and French Flanders, 10 Nov and the day before (the beet carved by day and a lantern on a windowsill by night; on the 10th the lanterns in a row by day and, at dusk and at night, children with beet lanterns who find a lost grey donkey among the dunes and are each given a sweet bun)
//
// The children's lantern walk of the coast. Legend says the children found
// Saint Martin's lost donkey in the dunes and that he thanked them by turning
// its droppings into sweet buns. The saint is not drawn: nobody plays him in
// the walk, so the children and the donkey carry the story. The lanterns are
// fodder beets, hollowed and carved; their light is a steady glow and what
// lights them is not shown.
//   lead (9 Nov)  Small hours: whole beets wait on a card and a cat noses at
//                 them. Dawn, morning, afternoon: a child hollows out a beet
//                 and cuts shapes into it at a table, a stage further each
//                 phase. Dusk and night: one finished lantern glows on a
//                 windowsill and the child comes to look.
//   day  (10 Nov) Small hours: burned-low lanterns on doorsteps, the cat.
//                 Dawn, morning, afternoon: the carved lanterns stand in a
//                 row and two children come to look. Dusk and night: a line of
//                 children holds up glowing lanterns, searches, finds the
//                 donkey behind a dune at the card's end; a neighbour hands
//                 each child a bun; they lead the donkey back.
//   after         none.
// Weather: in wind each child cups a hand round the lantern and the dune
// grass leans; in rain hoods go up and the walk goes on; in a storm or
// exceptional weather they hurry and skip the search; in fog the lanterns are
// wide soft discs and the donkey is found later; snow lies on the dunes and
// on heads. The indoor carving takes no weather wear.

// ---- art
const SM_PAL = {
  ...PAL,
  M: "#8a3358", H: "#c4703a", F: "#fff0a0", L: "#e8963c", // beet: purple shoulder, orange skin, lit cut, low cut
  D: "#9a9da4", E: "#6d7078", P: "#e4e0d8", // donkey grey, shade, muzzle
  T: "#e3cd97", t: "#c4a86c", G: "#7d8f4a", J: "#a9b46a", // sand, marram grass
  c: "#e0a04a", C: "#a4652a", // bun crust
  i: "#3d2a24", q: "#7a5238", // window dusk inside, its warm lower half
};

// The beet, 11 × 14: leaf stubs, a lid cut off the purple shoulders, the orange
// body, the root. cuts: [x, y] pixels of the shape cut into it.
const BEET_BODY = [
  "....e.e....", ".....e.....", "...MMMMM...", ".MMMMMMMMM.", ".MMMMMMMMM.", ".HHHHHHHHH.",
  "HHHHHHHHHHH", "HHHHHHHHHHH", "HHHHHHHHHHH", ".HHHHHHHHH.", "..HHHHHHH..", "...HHHHH...", ".....l.....", "......l....",
];
const span = (y, ...xs) => xs.map((x) => [x, y]);
const CUTS = {
  star: [...span(6, 5), ...span(7, 3, 4, 5, 6, 7), ...span(8, 4, 5, 6), ...span(9, 3, 7)],
  moon: [...span(6, 4, 5, 6), ...span(7, 3, 4), ...span(8, 3, 4), ...span(9, 4, 5, 6)],
  diamonds: [...span(6, 3, 7), ...span(7, 2, 3, 4, 6, 7, 8), ...span(8, 3, 7), ...span(9, 5)],
  slits: [6, 7, 8, 9].flatMap((y) => span(y, 3, 5, 7)),
};
const KINDS = Object.keys(CUTS);
// cut colour: F lit, L burned low, i dark (unlit); zig: the lid's cut line.
const beet = (kind, cut = "F") => dots(BEET_BODY, [...CUTS[kind].map(([x, y]) => [x, y, cut]), ...[1, 3, 5, 7, 9].map((x) => [x, 5, cut === "i" ? "i" : cut])]);
// The held lantern, 14 × 14: the beet with the child's two hands under it;
// frames 0-3 the four cuts, 4-7 the same with the front hand cupped round it
// against the wind.
const held = (kind, shield) => {
  const g = stamp(blank(14, 14), beet(kind), 1, 0);
  const d = [[1, 9, "s"], [2, 10, "s"], [2, 9, "s"], [10, 9, "s"], [9, 10, "s"], [10, 10, "s"]];
  if (shield) for (let y = 4; y <= 9; y++) d.push([11, y, "i"], [12, y, "s"], ...(y > 5 ? [[13, y, "s"]] : []));
  if (shield) d.push([11, 3, "s"], [10, 3, "s"]);
  return dots(g, d);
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
const ARMS = { // [x, y, colour]
  hold: [[8, 9, "Q"], [9, 9, "Q"], [8, 10, "Q"], [9, 10, "Q"]],
  raise: [[8, 9, "Q"], [9, 8, "Q"], [10, 7, "Q"], [10, 6, "Q"]],
  down: [[9, 9, "Q"], [9, 10, "Q"], [9, 11, "Q"], [9, 12, "s"]],
  carveA: [[9, 9, "Q"], [10, 10, "Q"], [11, 10, "Q"], [12, 10, "s"], [13, 9, "E"]],
  carveB: [[9, 9, "Q"], [10, 10, "Q"], [11, 11, "Q"], [12, 11, "s"], [13, 11, "E"]],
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
  for (const [x, y, c] of ARMS[arm]) P(x, y, c);
  LEGS[legs].forEach((row, i) => { [...row].forEach((c, x) => { if (c !== ".") P(x, 14 + i, c); }); });
  return out(g);
}
// with a lantern: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 raised
const KID = [...[0, 1, 2, 3, 4].map((l) => kidFrame("hold", l)), kidFrame("hold", 5), kidFrame("hold", 6), kidFrame("raise", 6)];
// empty-handed: 0-3 walk, 4 jump, 5 slip, 6 stand, 7-8 carving, 9 point, 10 cheer
const FREE = [...[0, 1, 2, 3, 4].map((l) => kidFrame("down", l)), kidFrame("slip", 5), kidFrame("down", 6),
  kidFrame("carveA", 6), kidFrame("carveB", 6), kidFrame("point", 6), kidFrame("cheer", 6)];
const KF = { jump: 4, stand: 6, raise: 7, carve: [7, 8], point: 9, cheer: 10 };
// The hood over the hat in rain, on the ringed grid (18 × 20), the face left clear.
const hoodFrame = () => {
  const g = grid(18, 20), [, H] = pen(g);
  H(6, 7, 0, "Q"); H(5, 9, 1, "Q"); H(4, 10, 2, "Q"); H(3, 10, 3, "Q"); H(3, 10, 4, "Q");
  for (let y = 5; y <= 7; y++) H(3, 4, y, "Q");
  H(4, 6, 8, "Q");
  return out(g);
};
const hood = (n) => Array.from({ length: n }, hoodFrame);

// The neighbour with the basket of buns, 16 × 22 (an ordinary coat and cap).
const basket = (g) => {
  const [P, H] = pen(g);
  H(9, 14, 11, "c"); P(10, 10, "c"); P(11, 10, "c"); P(13, 10, "c"); P(11, 11, "C"); P(14, 11, "C");
  for (let y = 12; y <= 15; y++) for (let x = 9; x <= 14; x++) P(x, y, (x + y) % 2 ? "b" : "l");
  H(8, 15, 12, "a");
};
const adultFrame = (give) => {
  const g = grid(16, 22), [P, H] = pen(g);
  H(5, 8, 0, "u"); H(4, 9, 1, "u"); H(4, 9, 2, "v");
  for (let y = 3; y <= 6; y++) H(4, 9, y, "s");
  P(4, 3, "a"); P(4, 4, "a"); P(4, 5, "a"); P(8, 4, "k"); H(4, 9, 7, "r"); P(3, 8, "r"); P(3, 9, "r");
  for (let y = 8; y <= 16; y++) H(4, 9, y, "e");
  for (let y = 17; y <= 20; y++) { P(5, y, "k"); P(8, y, "k"); }
  H(4, 5, 21, "a"); H(8, 9, 21, "a");
  if (give) { basket(g); P(10, 9, "e"); P(11, 8, "e"); P(12, 7, "e"); P(13, 6, "s"); } else { H(8, 10, 10, "e"); P(10, 11, "s"); basket(g); }
  return out(g);
};
const ADULT = [adultFrame(false), adultFrame(true)];

// The donkey, 30 × 22, facing right: 0-3 walk, 4 jump, 5 stand, 6 head up.
const donkeyFrame = (legs, up) => {
  const g = grid(30, 22), [P, H, V] = pen(g), dy = up ? -1 : 0;
  const X = [[5, 8, 17, 20], [6, 7, 18, 19], [4, 9, 16, 21], [6, 7, 18, 19], [6, 9, 18, 21], [5, 8, 17, 20]][legs];
  X.forEach((x, i) => { V(x, 15, 20, i % 2 ? "D" : "E"); V(x + 1, 15, 20, i % 2 ? "D" : "E"); H(x, x + 1, 21, "k"); });
  H(6, 20, 9, "D"); for (let y = 10; y <= 14; y++) H(5, 21, y, "D"); H(7, 19, 15, "P");
  V(3, 10, 14, "D"); P(4, 9, "D"); V(2, 14, 16, "k"); V(3, 15, 17, "k");
  for (let i = 0; i < 6; i++) H(18 + Math.floor(i / 2), 23 + Math.floor(i / 2), 9 - i + dy, "D");
  for (let i = 0; i < 7; i++) P(17 + Math.floor(i / 2), 9 - i + dy, "k");
  H(21, 26, 4 + dy, "D"); H(21, 27, 5 + dy, "D"); H(21, 28, 6 + dy, "D"); H(22, 28, 7 + dy, "D"); H(24, 28, 8 + dy, "D");
  H(26, 28, 6 + dy, "P"); H(25, 28, 7 + dy, "P"); H(25, 27, 8 + dy, "P"); P(28, 7 + dy, "k"); P(24, 5 + dy, "k");
  const ear = (x, top) => { V(x, top, 3 + dy, "D"); V(x + 1, top, 3 + dy, "E"); P(x, top - 1, "k"); };
  ear(20, up ? 0 : 1); ear(23, up ? 0 : 1);
  return out(g);
};
const DONKEY = [...[0, 1, 2, 3, 4, 5].map((l) => donkeyFrame(l, false)), donkeyFrame(5, true)];
const DK = { jump: 4, stand: 5, up: 6 };

// The dune with marram grass, 48 × 22. 0 dune, 1 grass leaning, 2 the donkey's
// ears behind the crest, 3 the same leaning, 4 ears and head, 5 leaning.
const duneFrame = (lean, peek, snow) => {
  const g = grid(48, 22), [P, H, V] = pen(g);
  const top = (x) => 21 - Math.round(9 * Math.max(0, Math.sin((Math.PI * (x + 1)) / 49)) ** 0.8 + 1);
  if (peek) {
    const y = peek === 2 ? 6 : 7;
    V(20, y - 4, y + 3, "D"); V(21, y - 4, y + 3, "E"); V(27, y - 4, y + 3, "D"); V(28, y - 4, y + 3, "E"); P(20, y - 5, "k"); P(27, y - 5, "k");
    for (let r = y + 2; r <= 14; r++) H(20, 28, r, "D");
    if (peek === 2) { P(22, y + 4, "k"); P(26, y + 4, "k"); H(22, 26, y + 6, "P"); H(22, 26, y + 7, "P"); }
  }
  for (let x = 0; x < 48; x++) {
    const y = top(x);
    if (!peek || x < 19 || x > 29) V(x, y, 21, "T"); else V(x, peek === 2 ? 15 : 13, 21, "T");
    for (let r = y + 3; r <= 21; r += 3) if ((x + r) % 5 === 0) P(x, r, "t");
    if (snow) { P(x, Math.max(y, peek && x >= 19 && x <= 29 ? 13 : y), "n"); P(x, Math.max(y + 1, peek && x >= 19 && x <= 29 ? 14 : y + 1), "n"); }
  }
  for (const [x, h] of [[4, 5], [9, 7], [14, 5], [34, 6], [40, 8], [44, 4]]) {
    const y = top(x);
    for (let i = 0; i < h; i++) {
      const o = lean ? Math.round((i * i) / (h * 1.4)) : 0;
      P(x + o, y - i, "G");
      if (i < h - 1) { P(x - 2 + o + (i > h / 2 ? -1 : 0) * (lean ? 0 : 1), y - i, "J"); P(x + 2 + o + (i > h / 2 && !lean ? 1 : 0), y - i, i % 2 ? "G" : "J"); }
    }
  }
  return out(g);
};
const DUNE_OF = [[false, 0], [true, 0], [false, 1], [true, 1], [false, 2], [true, 2]];
const DUNE = DUNE_OF.map(([l, p]) => duneFrame(l, p, false));
const DUNE_SNOW = DUNE_OF.map(([l, p]) => duneFrame(l, p, true));

// The sweet bun, 7 × 5: a round brioche with a small knob on top.
const BUN = ["..cc...", ".cyccC.", "cyccccC", "ccccccC", ".CCCCC."];

// A table with the beet being made, 32 × 24: 0 whole, 1 the top cut off and
// hollowed, 2 one shape cut, 3 finished (lid on, shapes cut, unlit).
const tableFrame = (stage) => {
  const g = grid(32, 24), [P, H, V] = pen(g);
  H(0, 31, 16, "l"); H(0, 31, 17, "b"); for (const x of [3, 27]) { V(x, 18, 23, "b"); V(x + 1, 18, 23, "a"); }
  let rows = g.map((r) => r.join(""));
  const whole = ["..e.ee.e...", "...eeee....", ...BEET_BODY.slice(2)];
  const open = [...blank(11, 2), "..PPPPPPP..", ".PPiiiiiPP.", ".MPPPPPPPM.", ".HHHHHHHHH.", ...BEET_BODY.slice(6)];
  const b = stage === 0 ? whole : stage === 1 ? open : stage === 2 ? dots(open, CUTS.star.map(([x, y]) => [x, y, "i"])) : beet("star", "i");
  rows = stamp(rows, b.slice(0, 13), 8, 3);
  if (stage === 1 || stage === 2) rows = stamp(rows, [".e.e..", "..e...", "MMMMMM"], 0, 13); // the lid beside it
  if (stage > 0) rows = stamp(rows, [".PTPT..", "vvvvvvv", "uuuuuuu", ".uuuuu."], 22, 12); // the bowl of scooped beet
  else rows = stamp(rows, ["EEEEEbbb"], 22, 15); // the tool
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

// Three whole beets waiting, 36 × 14.
const beetsFrame = () => {
  let rows = blank(36, 14);
  const whole = ["..e.ee.e...", "...eeee....", ...BEET_BODY.slice(2, 14)];
  [[0, 0], [12, 1], [24, 0]].forEach(([x, y]) => { rows = stamp(rows, whole.slice(0, 14 - y), x, y); });
  return out(rows.map((r) => [...r]));
};

// A doorstep with a lantern burned low, 28 × 26.
const doorFrame = () => {
  const g = grid(28, 26), [P, H, V] = pen(g);
  for (let y = 1; y <= 22; y++) H(2, 13, y, "e"); V(1, 0, 22, "w"); V(14, 0, 22, "w"); H(1, 14, 0, "w");
  H(4, 11, 3, "a"); H(4, 11, 10, "a"); H(4, 11, 19, "a"); V(4, 3, 19, "a"); V(11, 3, 19, "a"); P(12, 13, "y");
  H(0, 27, 23, "E"); H(0, 27, 24, "D"); H(0, 27, 25, "D");
  return stamp(out(g), beet("moon", "L").slice(0, 12), 15, 11);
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
    [`kid${i}`, { frames: KID, pal }], [`free${i}`, { frames: FREE, pal }],
    [`hood${i}`, { frames: hood(KID.length), pal, ring: false }], [`freeHood${i}`, { frames: hood(FREE.length), pal, ring: false }],
  ])),
  kidSnow: over(snowTop(KID, { rel: true, maxRow: 2 })), freeSnow: over(snowTop(FREE, { rel: true, maxRow: 2 })),
  lantern: art(HELD), adult: art(ADULT), adultSnow: over(snowTop(ADULT, { rel: true, maxRow: 2 })),
  donkey: art(DONKEY), donkeySnow: over(snowTop(DONKEY, { maxRow: 9 })), dune: art(DUNE), duneSnow: art(DUNE_SNOW),
  bun: art([BUN]), table: art(TABLE), window: art([windowFrame()]), row: art([rowFrame()]), beets: art([beetsFrame()]),
  door: art([doorFrame()]), cat: art(CAT), catSnow: over(snowTop(CAT, { rel: true, maxRow: 3 })),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check them)
// The scene of a sequence.
function sceneOf(ctx) {
  const dark = ctx.phase === "dusk" || ctx.phase === "night";
  if (ctx.part === "lead") return smallHours(ctx) ? "beets" : dark ? "windowsill" : "carving";
  return smallHours(ctx) ? "doorsteps" : dark ? "walk" : "row";
}
const CARVE = { dawn: [0, 1], morning: [1, 2], afternoon: [2, 3] };
function plan(ctx) {
  const scene = sceneOf(ctx), wild = WILD(ctx.family), f = ctx.family, windy = windOf(ctx) >= 2, fog = f === "fog";
  return {
    scene,
    carve: CARVE[ctx.phase] || CARVE.afternoon,
    hood: f === "rain" || f === "storm" || f === "exceptional",
    shield: windy, lean: windy, snow: f === "snow", hurry: wild,
    search: wild ? 0 : fog ? 2 : 1, // rounds of raised lanterns before the donkey shows
    glow: fog ? { size: 64, op: 0.75 } : { size: 40, op: 0.9 },
    indoor: scene === "carving",
  };
}

// ---- helpers inside the show
// One decoration picture on a card, kept on the run for the window.
function onCardAt(X, id, key, frac, need, frame = 0, drawn) {
  const { run, S, st, P } = X;
  let d = st[id];
  if (!d || d.dead) {
    const cards = DECOR.forDecor(run.owner);
    const pool = upperCards(cards, need, 0.85);
    const list = keepChoice(pool.length ? pool : upperCards(cards, 100, 0.95), (st[`${id}Els`] = st[`${id}Els`] || new Set()), 1);
    if (!list.length) return null;
    const sp = () => (key === "dune" && P.snow ? S.duneSnow : S[key]);
    d = st[id] = cardSpots(run, id, [{ el: list[0].el, frac, frame }], { h: S[key].h + 2, sink: 2, sprite: sp, drawn });
  } else spotFrame(d, d.data.spots[0], frame);
  return d;
}
const pictureSpot = (d) => d && !d.dead && d.data.spots[0];
// The route to the card of a picture: { legs, k } or null (no platform).
function visitRoute(X, d, side) {
  const s = pictureSpot(d);
  return s ? routeToCard(X.run, s.el, side, { room: 56 }) : null;
}
// Where a picture stands, once drawn (else the fallback).
const centreOf = (d, else_) => { const s = pictureSpot(d); return s && s.cx != null ? s.cx : else_; };
const wrap = (X) => (a) => (X.P.hurry ? a * LOOKS.HURRY : a);
function dressKid(X, el, i, free) {
  const { run, S, look, P } = X;
  LOOKS.dress(run, el, look, { strips: { snow: free ? S.freeSnow : S.kidSnow }, mouth: [4, 11] });
  if (P.hood && !look.indoor) run.wear(el, S[`${free ? "freeHood" : "hood"}${i}`], null, null, "hood");
}
// the actor's name, written out for the self-test's conformance check
const LANTERN_CHILD = { name: "lantern-child" };
// A child with a lantern in its hands: the lantern pinned (and its glow) in front.
function lanternKid(X, i) {
  const { C, S, P } = X;
  const a = C.actor(S[`kid${i}`], LANTERN_CHILD.name, { speed: wrap(X)(64), dress: (el) => {
    dressKid(X, el, i, false);
    el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(P.glow.size, 30, 14, { opacity: P.glow.op, attrs: "data-glow" }));
    wearFrame(el, S.lantern, 18, 0, "lantern", (i % 4) + (P.shield ? 4 : 0));
  } });
  return { a, i, g: null };
}
// The lantern held high (up) or back at the chest.
function raise(X, m, up) {
  const { C, run } = X, a = m.a;
  C.pose(a, up ? KF.raise : KF.stand);
  for (const e of a.el.querySelectorAll('[data-look="lantern"],[data-glow]')) {
    const y = up ? -8 : 0, from = e.style.transform || "translateY(0px)";
    e.style.transform = `translateY(${y}px)`;
    run.fx(e, [{ transform: from }, { transform: `translateY(${y}px)` }], { duration: 350, easing: "ease-out" });
  }
}
const freeKid = (X, i, speed = 56) => {
  const a = X.C.actor(X.S[`free${i}`], `child-${i}`, { speed: wrap(X)(speed), dress: (el) => dressKid(X, el, i, true) });
  return { a, i, g: null };
};
// Walk to x on leg L and stand in frame f facing d.
async function go(X, a, L, x, f, d) {
  const { C } = X;
  await $(C.walk(a, L, x));
  C.pose(a, f, d);
}
const catActor = (X) => X.C.actor(X.S.cat, "cat", { speed: wrap(X)(40), cycle: 520, dress: (el) => LOOKS.dress(X.run, el, X.look, { strips: { snow: X.S.catSnow }, sweat: false }) });

// Run a scene's script on a route to a picture's card; without cards the
// figures stroll along the bottom edge of the screen.
function onRoute(X, d, side, actors, script) {
  const r = visitRoute(X, d, side);
  return castPass(X.run, { side, legs: r ? r.legs.slice(0, r.k + 1) : null, speed: 60, cycle: 480 }, async (C, legs) => {
    X.C = C;
    if (!legs) {
      const list = actors().map((m) => m.a);
      await Promise.all(list.map((a, i) => C.wait(i * 900).then((ok) => ok && C.stroll(a, side, 11000))));
      return true;
    }
    await $(C.wait(120)); // the picture is drawn
    return script(legs, legs.length - 1);
  });
}
// From the leg's start (or across the route) to x on the last leg, standing.
async function arrive(X, legs, m, x, f, d) {
  await $(walkRoute(X.C, legs, m, legs.length - 1, x, { speed: m.a.speed, frame: KF.jump }));
  X.C.pose(m.a, f, d);
}
// Off the screen the way it came.
async function goHome(X, L, m, d) {
  await $(X.C.walk(m.a, L, d > 0 ? L.x1 : L.x0));
  await $(X.C.exit(m.a, d));
}
const room = (L) => Math.abs(L.x1 - L.x0);

// ---- the scenes
// The walk: the lanterns, the search, the donkey behind the dune, the buns,
// and everybody back with the donkey.
async function walkScene(X, side) {
  const { run, S, P } = X;
  const spot = onCardAt(X, "dune", "dune", 1, 300, 0);
  // the children come from the side of the card where the dune leaves them the most room
  const at0 = pictureSpot(spot);
  if (at0 && at0.cx != null) { const r = at0.el.getBoundingClientRect(); side = at0.cx >= r.left + r.width / 2 ? 1 : -1; }
  const GAP = 44, DONKEY_AT = 14, FIRST = 56, ADULT_AT = 38;
  let kids = null;
  const make = (n) => (kids = kids || Array.from({ length: n }, (_, i) => lanternKid(X, i)));
  return onRoute(X, spot, side, () => {
    const list = make(3);
    const donkey = X.C.actor(S.donkey, "donkey", { speed: wrap(X)(64), dress: (el) => LOOKS.dress(run, el, X.look, { strips: { snow: S.donkeySnow }, sweat: false }) });
    return [...list, { a: donkey }];
  }, async (legs, k) => {
    // the last leg takes the whole card: room for the line, the donkey and the neighbour
    stretchLeg(legs[k], legs[k].x0 - legDir(legs[k]) * innerWidth, legs[k].x1 + legDir(legs[k]) * innerWidth);
    const { C } = X, L = legs[k], d = legDir(L), frame = P.lean ? 1 : 0, set = (f) => spot && !spot.dead && spotFrame(spot, spot.data.spots[0], f + frame);
    set(0);
    const cx = centreOf(spot, L.x1), at = onLeg(L, cx - d * DONKEY_AT);
    const total = room(L) + legs.slice(0, k).reduce((s, l) => s + room(l), 0);
    const n = total >= FIRST + 2 * GAP + ADULT_AT ? 3 : 2;
    const list = make(n);
    const lead = at - d * FIRST;
    const places = list.map((m, i) => trailSpot(legs, k, lead, i * GAP));
    await $(Promise.all(list.map(async (m, i) => {
      await $(C.wait(i * (GAP / m.a.speed) * 1000 + i * 150));
      await $(walkRoute(C, legs, m, places[i].leg, places[i].x, { speed: m.a.speed, frame: KF.jump }));
      C.pose(m.a, KF.stand, legDir(legs[places[i].leg]));
      return true;
    })).then(() => true));
    // the search: the lanterns held high, one after another
    for (let r = 0; r < P.search; r++) {
      for (const m of list) { raise(X, m, true); await $(C.wait(220)); }
      await $(C.wait(700));
      if (r + 1 < P.search) { list.forEach((m) => raise(X, m, false)); await $(C.wait(600)); }
    }
    set(2); await $(C.wait(900));
    set(4); await $(C.wait(700));
    const donkey = C.actor(S.donkey, "donkey", { speed: wrap(X)(64), cycle: 620, dress: (el) => LOOKS.dress(run, el, X.look, { strips: { snow: S.donkeySnow }, sweat: false }) });
    C.pose(donkey, DK.up, -d);
    C.place(donkey, at, L.y, -d);
    donkey.el.style.opacity = "0";
    set(0);
    await $(C.move(donkey.el, [{ ...C.at(donkey, at, L.y), opacity: 0 }, { ...C.at(donkey, at, L.y), opacity: 1 }], 500));
    donkey.el.style.opacity = "";
    list.forEach((m, i) => { raise(X, m, false); run.later(i * 130, () => bob(run, m.a, [0, -7, 0], 380)); });
    await $(C.wait(700));
    C.pose(donkey, DK.stand, -d);
    // a neighbour with a basket of buns, at the end of the walk
    const rear = list[list.length - 1], last = places[list.length - 1], RL = legs[last.leg];
    const ax = onLeg(RL, last.x - legDir(RL) * ADULT_AT), dr = legDir(RL);
    const adult = C.actor(S.adult, "neighbour", { dress: (el) => LOOKS.dress(run, el, X.look, { strips: { snow: S.adultSnow } }) });
    C.place(adult, ax, RL.y, dr);
    C.pose(adult, 0, dr);
    await $(C.move(adult.el, [{ ...C.at(adult, ax, RL.y), opacity: 0 }, { ...C.at(adult, ax, RL.y), opacity: 1 }], 500));
    for (const m of [...list].reverse()) {
      C.pose(adult, 1, dr);
      const from = onActor(adult, [27, 14]), to = onActor(m.a, [6, 26]);
      await $(C.toss(S.bun, 0, { x: from.x, y: from.y + 7 }, { x: to.x, y: to.y + 7 }, 26, 520));
      wearFrame(m.a.el, S.bun, -2, 20, "bun");
      C.pose(adult, 0, dr);
      await $(C.wait(220));
    }
    await $(C.wait(900));
    // back the way they came, the donkey led behind them
    await $(C.move(adult.el, [{ ...C.at(adult, ax, RL.y), opacity: 1 }, { ...C.at(adult, ax, RL.y), opacity: 0 }], 600));
    const line = [...list].reverse().map((m) => ({ a: m.a })).concat([{ a: donkey }]);
    donkey.speed = list[0].a.speed;
    return Promise.all(line.map(async (m, i) => {
      await $(C.wait(i * 650));
      const lg = m.a === donkey ? L : legs[places[list.findIndex((q) => q.a === m.a)].leg];
      await $(C.walk(m.a, lg, lg.x0));
      await $(C.exit(m.a, -legDir(lg)));
      return true;
    })).then(() => true);
  });
}
// The row of carved lanterns by day: two children come to look.
async function rowScene(X, side) {
  const spot = onCardAt(X, "row", "row", 0.5, 190);
  let kids = null;
  const make = () => (kids = kids || [freeKid(X, 0), freeKid(X, 1)]);
  return onRoute(X, spot, side, make, async (legs, k) => {
    const { C } = X, L = legs[k], d = legDir(L), half = X.S.row.w / 2, cx = centreOf(spot, (L.x0 + L.x1) / 2);
    const list = make(), x0 = cx - d * (half + 14);
    await $(Promise.all(list.map(async (m, i) => {
      await $(C.wait(i * 800));
      await arrive(X, legs, m, onLeg(L, x0 - d * i * 32), KF.stand, d);
      return true;
    })).then(() => true));
    await $(C.wait(600));
    C.pose(list[0].a, KF.point, d);
    await $(C.wait(1500));
    C.pose(list[1].a, KF.point, d);
    await $(C.wait(1200));
    list.forEach((m) => C.pose(m.a, KF.cheer, d));
    await $(C.wait(900));
    list.forEach((m) => C.pose(m.a, KF.stand, d));
    await $(C.wait(1200));
    return Promise.all([...list].reverse().map(async (m, i) => { await $(C.wait(i * 700)); await goHome(X, L, m, -d); return true; })).then(() => true);
  });
}
// The carving: a child at a table, the beet a stage further.
async function carveScene(X, side) {
  const { run, P } = X, spot = onCardAt(X, "table", "table", 0.5, 130, P.carve[0]);
  let kids = null;
  const make = () => (kids = kids || [freeKid(X, 1)]);
  return onRoute(X, spot, side, make, async (legs, k) => {
    const { C } = X, L = legs[k], d = legDir(L), m = make()[0], cx = centreOf(spot, (L.x0 + L.x1) / 2);
    await arrive(X, legs, m, onLeg(L, cx - d * (X.S.table.w / 2 + 8)), KF.stand, d);
    await $(C.wait(400));
    const carve = async (ms) => {
      for (let t = 0; t < ms; t += 640) {
        run.later(160, () => { const p = onActor(m.a, [28, 22]); puff(run, p.x, p.y, { n: 3, spread: 9, colour: "#e8c98a" }); });
        await $(C.hold([[m.a, KF.carve, d]], Math.min(640, ms - t), 320));
      }
    };
    await carve(2600);
    spotFrame(spot, spot.data.spots[0], P.carve[1]);
    await carve(1900);
    C.pose(m.a, KF.cheer, d);
    await $(C.wait(1100));
    C.pose(m.a, KF.stand, d);
    await $(C.wait(1600));
    await goHome(X, L, m, -d);
    return true;
  });
}
// The lantern on the windowsill: the child comes to look.
async function windowScene(X, side) {
  const { P } = X, spot = onCardAt(X, "window", "window", 0.55, 100, 0, (box, s) => {
    box.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(P.glow.size + 10, s.x0 - box.x + X.S.window.w / 2, box.h - X.S.window.h + 32, { opacity: 0.85 }));
  });
  let kids = null;
  const make = () => (kids = kids || [freeKid(X, 0, 46)]);
  return onRoute(X, spot, side, make, async (legs, k) => {
    const { C } = X, L = legs[k], d = legDir(L), m = make()[0], cx = centreOf(spot, (L.x0 + L.x1) / 2);
    await arrive(X, legs, m, onLeg(L, cx - d * (X.S.window.w / 2 + 16)), KF.stand, d);
    await $(C.wait(2400));
    C.pose(m.a, KF.point, d);
    await $(C.wait(1600));
    C.pose(m.a, KF.stand, d);
    await $(C.wait(2600));
    await goHome(X, L, m, -d);
    return true;
  });
}
// The small hours: the cat by the doorsteps (the day), or by the beets (the day before).
async function catScene(X, side, id, key, need, frac) {
  const { P } = X, spot = onCardAt(X, id, key, frac, need, 0, key === "door" ? (box, s) => {
    box.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(P.glow.size - 12, s.x0 - box.x + 42, box.h - X.S.door.h + 36, { opacity: 0.5 }));
  } : null);
  let cat = null;
  const make = () => (cat = cat || [{ a: catActor(X), g: null }]);
  return onRoute(X, spot, side, make, async (legs, k) => {
    const { C } = X, L = legs[k], d = legDir(L), m = make()[0], cx = centreOf(spot, (L.x0 + L.x1) / 2);
    await arrive(X, legs, m, onLeg(L, cx - d * (X.S[key].w / 2 + 14)), 5, d);
    await $(C.wait(3200));
    bob(X.run, m.a, [0, -2, 0], 500);
    await $(C.wait(2500));
    await goHome(X, L, m, -d);
    return true;
  });
}

async function play(run, ctx) {
  const S = sprites(), P = plan(ctx);
  if (!(await run.settle(1500))) return;
  const st = run.sm || (run.sm = { turn: 0 });
  st.turn++;
  // the side stays the window's: the dune keeps to the end the children walk towards
  const side = 1, look = LOOKS.of(ctx, { indoor: P.indoor });
  const X = { run, ctx, P, S, st, look };
  if (P.scene === "walk") await walkScene(X, side);
  else if (P.scene === "row") await rowScene(X, side);
  else if (P.scene === "carving") await carveScene(X, side);
  else if (P.scene === "windowsill") await windowScene(X, side);
  else if (P.scene === "doorsteps") await catScene(X, side, "door", "door", 130, 0.6);
  else await catScene(X, side, "beets", "beets", 130, 0.5);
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
  internals: { ART, SM_PAL, KID, FREE, KF, HELD, CUTS, KINDS, DUNE, DONKEY, TABLE, BUN, BEET_BODY, plan, sceneOf, sprites },
});

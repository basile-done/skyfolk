// nawrez-ro: Nawrez (21 Mar, the spring new year of the Tatars of Dobrogea: three children in plain new clothes carry a budding branch hung with snowdrops from gate to gate; the hosts give an egg, a coin or two sweets and tie a white cloth to the branch, and get three snowdrops back; a whitewashed trunk, a dish of green wheat on each sill, the gifts shared out at dusk, a cat at a lit window at night)
//
// The careful version: no costume of any people, no fire, nothing of worship, no flag.
// Scenes by the part of the day (sceneOf; the unit tests pin it): sill at
// night, dress at dawn, round in the morning, round and clean in turn in the
// afternoon, share at dusk. Where no card holds a gate, the three walk in
// file along the bottom edge (walk); at night a cat crosses.
// The date's record (diaryOf): rounds made (one cloth more each, up to five),
// the gate that is next, the turn of the afternoon, the trunk once whitewashed.
// No umbrellas: hoods in rain and snow.

// ---- art
const NW_PAL = {
  ...PAL,
  R: "#c8413b", Q: "#96302c", // the eldest's coat and its fold
  U: "#3172b8", V: "#22548a", // the girl's
  Y: "#e3a82b", J: "#ac7c16", // the smallest's
  p: "#3a4260", q: "#7b4a78", i: "#5b4632", // trousers, skirt
  G: "#4f8a5c", H: "#35623f", // the woman's cardigan
  M: "#8a6f56", N: "#65503e", // the old man's jacket
  A: "#2f8f8a", B: "#206662", // the young woman's coat
  z: "#c9cbd0", // grey hair
  h: "#f1ece0", c: "#d8d1bd", // whitewash, the white's shade
  X: "#a8503a", x: "#c46a4c", // roof tiles
  t: "#a9adb4", T: "#83878f", // stone
  W: "#4a5b7a", L: "#ffe2a0", // glass, lit
  f: "#7fd04a", // the wheat's bright green
  E: "#b9bfcc", // the breath's edge
  I: "#8b93a8", // the edge of a white cloth or bell
  C: "#8d8f96", D: "#6c6e76", // the cat
  S: "#d98a3a", // onion-skin brown
  F: "#dfe2ea", // the soft fold of a white cloth
};

// The people, facing right: a child is 14 x 17, a grown-up 14 x 21.
// Child frames: walk 0-3, stand 4, mouth 5, hold 6, reach 7, low 8, hair 9,
// peer 10, sit 11, sitReach 12, sitLaugh 13, over 14, two 15, sitHold 16,
// (17, 18 the storm's walk), give 19, tie 20, level 21.
const K = { walk: 0, stand: 4, mouth: 5, hold: 6, reach: 7, low: 8, hair: 9, peer: 10, sit: 11, sitReach: 12, laugh: 13, over: 14, two: 15, sitHold: 16, give: 19, tie: 20, toe: 21 };
// Grown-up frames: stand 0, reach 1, tie 2, pocket 3, mouth 4, high 5, low 6, sweep 7 and 8, walk 9-12.
const A = { stand: 0, reach: 1, tie: 2, pocket: 3, mouth: 4, high: 5, down: 6, sweepA: 7, sweepB: 8, walk: 9 };
const KIDS = {
  eldest: { hair: "a", coat: "R", fold: "Q", leg: "p", carry: true },
  girl: { hair: "k", coat: "U", fold: "V", leg: "q", long: true, skirt: true },
  small: { hair: "b", coat: "Y", fold: "J", leg: "i", short: true },
};
const HOSTS = {
  woman: { hair: "a", coat: "G", fold: "H", leg: "q", skirt: true, bun: true },
  oldman: { hair: "z", coat: "M", fold: "N", leg: "p" },
  young: { hair: "k", coat: "A", fold: "B", leg: "i", skirt: true, long: true },
};
const LEGS = [
  ["....LL.LL....", "...LL...LL...", "..kk.....kk.."], [".....LLL.....", ".....LLL.....", ".....kkk....."],
  ["....LL.LL....", "....L...LL...", "...kk....kk.."], [".....LLL.....", ".....LL.L....", "....kk..kk..."],
  [".....L.L.....", ".....L.L.....", ".....kk.kk..."],
];
const CHILD_ARMS = {
  down: [[[6, 1], [6, 2]], [[6, 3]]],
  hold: [[[6, 1], [7, 2], [8, 2], [9, 2]], [[10, 2], [11, 2]]],
  reach: [[[7, 0], [8, 0], [9, 0], [10, 0], [11, 0]], [[12, 0], [13, 0]]],
  low: [[[7, 1], [8, 2], [9, 3], [10, 3]], [[11, 4], [12, 4]]],
  hair: [[[4, 1], [3, 0], [2, -1], [2, -2], [2, -3]], [[2, -4], [3, -4]]],
  // the branch arm: held out forward, well clear of the head
  carry: [[[6, 1], [7, 2], [8, 2], [9, 2], [10, 2], [11, 2]], [[12, 2], [13, 2]]],
  over: [[[7, 0], [8, 0], [9, -1], [10, -2], [11, -3], [12, -3]], [[12, -4], [13, -4], [12, -5], [13, -5]]],
  two: [[[6, 1], [7, 2], [8, 2], [9, 2], [10, 2], [6, 3], [7, 3]], [[11, 2], [12, 2], [8, 3], [9, 3]]],
  // reaching up to the bunch, on her toes
  up: [[[7, 0], [8, -1], [9, -2], [10, -3], [11, -4]], [[12, -5], [13, -5], [12, -6], [13, -6]]],
  tie: [[[7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [7, 3], [8, 4], [9, 4], [10, 4]], [[12, 1], [13, 1], [11, 3], [12, 3]]],
};
const ADULT_ARMS = {
  down: [[[6, 1], [6, 2], [6, 3], [6, 4]], [[6, 5]]],
  reach: [[[7, 0], [8, 1], [9, 1], [10, 2], [11, 2]], [[12, 2], [13, 2]]],
  tie: [[[7, 0], [8, 1], [9, 2], [10, 3], [11, 3], [7, 2], [8, 3], [9, 4], [10, 5]], [[12, 4], [13, 4], [11, 6], [12, 6]]],
  pocket: [[[5, 1], [4, 2], [4, 3], [5, 4]], [[6, 5], [7, 5]]],
  high: [[[7, 0], [8, 0], [9, -1], [10, -2], [11, -2]], [[12, -2], [13, -3]]],
  down2: [[[7, 1], [8, 2], [9, 3], [10, 3]], [[11, 4], [12, 4]]],
};
// One frame. o: arm, legs (0-4), mouth (open), headDy/headDx, sit; v: the
// weather's look ("" plain, "h" hood, "s" scarf, "hs" both, "o" coat open).
function figure(who, grown, o = {}, v = "") {
  const h = grown ? 21 : 17, g = grid(14, h), [P, H] = pen(g);
  const drop = (o.sit ? (who.short ? 4 : 3) : who.short ? 2 : 0) - (o.toe ? 1 : 0), top = 1 + drop; // on the toes: one pixel taller
  const hx = o.headDx || 0, hy = top + (o.headDy || 0), neck = hy + 6, coat0 = (grown ? 9 : 8) + drop;
  const coat1 = grown ? 15 : (o.sit ? 14 : who.short ? 14 : 12) - (o.toe ? 1 : 0);
  // legs
  if (o.sit) {
    H(6, 11, 15, who.leg); H(6, 11, 16, who.leg); H(12, 13, 15, "k"); H(12, 13, 16, "k");
  } else {
    const L = LEGS[o.legs == null ? 4 : o.legs], y0 = coat1 + 1, n = h - y0;
    for (let i = 0; i < n; i++) {
      const row = L[i < n - 1 ? (i === 0 ? 0 : 1) : 2];
      [...row].forEach((c, x) => { if (c !== ".") P(x, y0 + i, c === "L" ? who.leg : "k"); });
    }
  }
  // the coat
  for (let y = coat0; y <= coat1; y++) {
    const wide = y > coat0 + 1 ? 1 : 0;
    H(4 - wide, 8 + wide, y, who.skirt && y > coat0 + (grown ? 3 : 2) ? who.leg : who.coat);
    P(4 - wide, y, who.fold);
  }
  if (v === "o") for (let y = coat0; y <= Math.min(coat1, coat0 + 3); y++) P(7, y, "w");
  // head
  H(5 + hx, 8 + hx, neck, "s");
  H(4 + hx, 8 + hx, hy, who.hair); H(3 + hx, 9 + hx, hy + 1, who.hair);
  for (let y = hy + 2; y <= hy + 5; y++) { H(4 + hx, 9 + hx, y, "s"); P(3 + hx, y, who.hair); }
  P(4 + hx, hy + 2, who.hair); P(5 + hx, hy + 2, who.hair);
  if (who.long) for (let y = hy + 2; y <= hy + 7; y++) { P(2 + hx, y, who.hair); P(3 + hx, y, who.hair); }
  if (who.bun) { P(2 + hx, hy + 1, who.hair); P(2 + hx, hy + 2, who.hair); P(1 + hx, hy + 2, who.hair); }
  P(6 + hx, hy + 3, "k"); P(8 + hx, hy + 3, "k");
  P(7 + hx, hy + 5, "d");
  if (o.mouth) { P(7 + hx, hy + 5, "d"); P(8 + hx, hy + 5, "d"); P(7 + hx, hy + 4, "s"); }
  if (v === "h" || v === "hs") {
    H(3 + hx, 9 + hx, hy - 1, who.coat); H(2 + hx, 10 + hx, hy, who.coat); H(2 + hx, 10 + hx, hy + 1, who.fold);
    for (let y = hy + 2; y <= hy + 6; y++) { P(2 + hx, y, who.coat); P(3 + hx, y, who.fold); P(10 + hx, y, who.coat); }
  }
  if (v === "s" || v === "hs") { H(3 + hx, 9 + hx, neck, "w"); const y = coat0 + (o.headDy || 0); H(3, 8, y, "E"); P(3, y + 1, "w"); P(3, y + 2, "E"); } // a bowed head: the scarf stays under the chin
  // the near arm
  const arm = (grown ? ADULT_ARMS : CHILD_ARMS)[o.arm || "down"], sy = coat0 + (grown ? 1 : 0);
  for (const [x, y] of arm[0]) P(x, sy + y - (grown ? 1 : 0), who.fold);
  for (const [x, y] of arm[1]) P(x, sy + y - (grown ? 1 : 0), "s");
  return out(g);
}
function childFrames(who, v) {
  const f = (o) => figure(who, false, o, v), rest = who.carry ? "carry" : "down", hold = who.carry ? "carry" : "hold";
  return [
    ...[0, 1, 2, 3].map((legs) => f({ legs, arm: rest })),
    f({ arm: "down" }), f({ arm: "down", mouth: true }), f({ arm: hold }), f({ arm: "reach" }), f({ arm: "low" }), f({ arm: "hair" }),
    f({ arm: "hold", headDy: 2, headDx: 1 }), f({ sit: true, arm: "down" }), f({ sit: true, arm: "reach" }),
    f({ sit: true, arm: "hair", mouth: true, headDx: -1 }), f({ arm: "over" }), f({ arm: "two" }), f({ sit: true, arm: "hold" }),
    f({ legs: 0, arm: "two" }), f({ legs: 2, arm: "two" }), // 17, 18: the storm's walk, both hands
    f({ arm: "carry" }), f({ arm: "tie" }), f({ arm: "up", toe: true }), // 19-21: a hand held out; both hands at the tip; on the toes, reaching up
  ];
}
function grownFrames(who, v) {
  const f = (o) => figure(who, true, o, v);
  return [
    f({ arm: "down" }), f({ arm: "reach" }), f({ arm: "tie" }), f({ arm: "pocket" }), f({ arm: "down", mouth: true }),
    f({ arm: "high" }), f({ arm: "down2" }), f({ arm: "reach", headDx: 1 }), f({ arm: "down2", headDx: 1 }),
    ...[0, 1, 2, 3].map((legs) => f({ legs, arm: "down" })),
  ];
}
const LOOK_V = ["", "h", "s", "hs", "o"];

// The branch: a thin brown stem, forked from its middle up into bare twigs of
// different lengths, from the child's hand to one head above the child's head.
// 40 x 40 plus a clear border; the holding hand at (HX, HY). Frames: combo * 7
// + pose (0 up, 1 and 2 swaying, 3 tilted, 4 and 6 on the way there, 5 low and
// forward in a storm). Upright it leans forward only, so neither wood nor cloth comes back
// over the head. A combo is [cloths, drops]: drops -1 bare, else SNOW[drops]
// snowdrops.
const HX = 4, HY = 19, BW = 40, BH = 40;
const SNOW = [5, 4, 4, 3, 3, 3];
const COMBOS = [[0, -1], [0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2], [3, 3], [4, 3], [4, 4], [5, 4], [5, 5]];
const comboOf = (cloths, drops) => Math.max(0, COMBOS.findIndex(([c, d]) => c === cloths && d === drops));
// The wood, as runs of [right, down] from the hand; the knot each cloth is
// tied at (one a twig, each at its own height); the twig's end that carries
// the snowdrops, and where each bell hangs from it.
const UP = {
  wood: [
    [[0, 3], [0, 0], [1, -4], [2, -7]],
    [[2, -7], [3, -11], [3, -16]],
    [[1, -5], [-1, -9], [-1, -11]],
    [[2, -7], [5, -11], [8, -13], [10, -15]],
    [[2, -7], [7, -8], [13, -12], [15, -14]],
    [[1, -4], [8, -5], [18, -8], [21, -11]],
  ],
  buds: [[-1, -12], [1, -9], [5, -12], [10, -16], [15, -15], [21, -12], [6, -9], [12, -6], [1, -3], [4, -14]],
  knots: [[3, -8], [9, -4], [14, -13], [8, -13], [22, -11]],
  tie: [3, -13],
  bells: [[-2, -1], [3, -2], [-1, -5], [-2, 4], [4, 2]],
};
// The tilted branch: the same wood, bunch and cloths leaning towards the
// host, the lower end by the eldest's hip, the twigs turned up so that every
// cloth hangs clear of the ground. Run for run and point for point the
// upright one, so that the drawings between them are a blend of the two.
const TILT = {
  wood: [
    [[-3, 3], [0, 0], [2, -2], [4, -5]],
    [[4, -5], [8, -9], [13, -15]],
    [[2, -3], [2, -7], [3, -10]],
    [[4, -5], [6, -8], [7, -10], [8, -12]],
    [[4, -5], [9, -7], [15, -9], [19, -11]],
    [[2, -2], [11, -6], [21, -7], [22, -8]],
  ],
  buds: [[3, -11], [4, -8], [8, -13], [14, -16], [20, -12], [22, -10], [13, -8], [17, -8], [1, 1], [6, -3]],
  knots: [[3, -5], [11, -6], [15, -9], [7, -10], [21, -7]],
  tie: [13, -13],
};
// Where the host ties the next cloth on the tilted branch: its left edge and
// knot row, at the fifth cloth's twig, the one nearest to her and still free.
const SPOT = [19, -7];
const blend = (t) => {
  const m = (a, b) => [0, 1].map((i) => Math.round(a[i] + (b[i] - a[i]) * t));
  const list = (k) => UP[k].map((p, i) => m(p, TILT[k][i]));
  return { wood: UP.wood.map((w, r) => w.map((p, i) => m(p, TILT.wood[r][i]))), buds: list("buds"), knots: list("knots"), tie: m(UP.tie, TILT.tie), bells: UP.bells };
};
// The upright wood swung forward by deg (the aslant and storm poses).
const swung = (deg) => {
  const c = Math.cos((deg * Math.PI) / 180), n = Math.sin((deg * Math.PI) / 180);
  const t = ([x, y]) => [Math.round(x * c - y * n), Math.round(x * n + y * c)];
  return { wood: UP.wood.map((w) => w.map(t)), buds: UP.buds.map(t), knots: UP.knots.map(t), tie: t(UP.tie), bells: UP.bells };
};
// The tips bend a pixel in the swaying.
const swayed = (d) => {
  const t = ([x, y]) => [x + (y < -8 ? d : 0), y];
  return { wood: UP.wood.map((w) => w.map(t)), buds: UP.buds.map(t), knots: UP.knots.map(t), tie: t(UP.tie), bells: UP.bells };
};
const SHAPES = [UP, swayed(-1), swayed(1), blend(1), blend(1 / 3), swung(20), blend(2 / 3)];
// The cloths in the order they are tied: handkerchief, handkerchief, towel,
// handkerchief, headscarf-sized cloth. Each is white, tied by one corner, and
// has a thin line at its lower end (the towel at both), blue and green by turns.
const CLOTHS = [
  { rows: ["F..", "Fn.", "Fnn", "Fnn", "xxx"], ink: "u" },
  { rows: ["F...", "Fn..", "Fnn.", "Fnnn", "Fnnn", "Fnnn", "xxxx"], ink: "e" },
  { rows: ["F..", "xxx", "Fnn", "Fnn", "Fnn", "Fnn", "Fnn", "Fnn", "Fnn", "Fnn", "xxx"], ink: "u" }, // the towel: a line at each end
  { rows: ["F..", "Fn.", "Fnn", "Fnn", "Fnn", "xxx"], ink: "e" },
  { rows: ["..F..", ".Fnn.", ".Fnn.", "Fnnnn", "Fxxxn", "Fnnnn"], ink: "u" }, // the headscarf: a triangle by one corner
];
const KNOT = [0, 0, 0, 0, 2]; // the tie point's column on each cloth
// White things get a soft dark edge, so that they are seen on a white card.
function edged(g, cells, sides = [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
  for (const [x, y] of cells) for (const [i, j] of sides) if (g[y + j] && g[y + j][x + i] === ".") g[y + j][x + i] = "I";
  const [P] = pen(g);
  for (const [x, y, ch] of cells) P(x, y, ch);
}
// A cloth hung with its left edge at x from the row y; wind only ever carries
// it forward, never past the column max.
function hang(g, i, x, y, wind, max = Infinity) {
  const c = CLOTHS[i], cells = [];
  c.rows.forEach((row, k) => [...row].forEach((ch, j) => {
    if (ch === ".") return;
    const off = wind === 2 ? k >> 1 : wind === 1 && k > 2 ? 1 : 0;
    cells.push([Math.min(x + j + off, Math.max(max, x + j)), y + k, ch === "x" ? c.ink : ch]);
  }));
  // a shadow on one side only, so that a gap stays between two
  edged(g, cells, i === 4 ? [[1, 0], [-1, 0], [0, 1]] : [[1, 0], [0, 1]]);
}
// A single drooping bell under its own short green stalk, from (tx, ty).
function bell(g, tx, ty, x, y) {
  line(g, tx, ty, x, y - 2, "a"); // a thin sprig, then the bell's own green stalk
  const [P] = pen(g);
  P(x, y - 2, "e");
  P(x, y - 1, "e");
  edged(g, [[x, y, "n"], [x - 1, y + 1, "n"], [x, y + 1, "n"], [x + 1, y + 1, "n"]]);
}
function branch(cloths, drops, pose, wind) {
  const g = grid(BW + 2, BH + 2), [P] = pen(g), sh = SHAPES[pose], at = ([x, y]) => [HX + 1 + x, HY + 1 + y];
  sh.wood.forEach((run) => run.slice(1).forEach((p, i) => line(g, ...at(run[i]), ...at(p), "a")));
  sh.buds.forEach((p) => P(...at(p), "f"));
  for (let i = 0; i < cloths; i++) {
    // never nearer than 2 art pixels to the ground; tilted, no wind takes it on to the host
    const [kx, ky] = sh.knots[i], [x, y] = at([kx, Math.min(ky, 4 - CLOTHS[i].rows.length)]);
    hang(g, i, x - KNOT[i], y, wind, pose === 3 ? HX + 1 + SPOT[0] + 4 : Infinity);
    P(x, y, "a"); // the knot round the twig
  }
  if (drops >= 0) {
    const [tx, ty] = at(sh.tie);
    sh.bells.slice(0, SNOW[drops]).forEach(([dx, dy]) => bell(g, tx, ty, tx + dx, ty + dy));
  }
  return out(g);
}
// One list a wind: straight, fluttering, streaming.
const BRANCH = [0, 1, 2].map((w) => COMBOS.flatMap(([c, d]) => [0, 1, 2, 3, 4, 5, 6].map((pose) => branch(c, d, pose, w))));
// A cloth alone, in the host's hand: its left edge at (1, 1).
const CLOTH = CLOTHS.map((c, i) => { const g = grid(9, 14); hang(g, i, 1, 1, 0); return out(g); });
// A hand, laid over whatever it holds.
const HAND = [["ss", "ss"]];
const BAG = [
  ["..a.....", "..a.....", "..a.....", ".lll....", ".lll....", "........"],
  ["..a.....", "..a.....", ".lll....", "lllll...", ".lll....", "........"],
  ["..a.....", "..a.....", "lllll...", "llllll..", "lllll...", "........"],
  ["..a.....", ".lyll...", "llrlll..", "lllllll.", "llllll..", ".llll..."],
  ["a.....a.", ".a...a..", "lllllll.", "lkkkkkl.", "lkkkkkl.", ".lllll.."],
];
// Gifts: plain eggs, an oval wider below, one colour with one lighter spot: 0
// red, 1 blue, 2 green; 3 red lying, 4 blue lying, 5 blue cracked. A coin; two
// sweets; three snowdrops in the hand, each bell on its own stalk.
const EGG = [
  [".rr..", "rnrr.", "rrrr.", "rrrr.", ".rr.."], [".uu..", "unuu.", "uuuu.", "uuuu.", ".uu.."], [".ee..", "enee.", "eeee.", "eeee.", ".ee.."],
  ["rrr..", "rnrrr", "rrrrr", "rrr..", "....."], ["..uuu", "uuunu", "uuuuu", "..uuu", "....."], ["..ukk", "uuknu", "uukuu", "..uuu", "....."],
];
const COIN = [["yy.", "yy."]];
const SWEETS = [["rr.ee", "....."]];
const FLOWERS = [(() => {
  const g = grid(13, 9);
  for (const [x, y] of [[2, 3], [6, 1], [10, 3]]) { line(g, 6, 8, x, y - 1, "e"); edged(g, [[x, y, "n"], [x - 1, y + 1, "n"], [x, y + 1, "n"], [x + 1, y + 1, "n"]]); }
  return out(g);
})()];
// two snowdrops over the girl's ear, side by side, her hair between them
const HAIRFLOWER = [["f...f", "nn.nn", "n...n"]];
const NOTE = [["..n..", "..nn.", "..n.n", "..n..", "nnn..", "nnn.."], [".nnnn", ".n..n", ".n..n", ".n..n", "nn.nn", "nn.nn"]];
const BREATH = [[".EEE.", "EnnnE", ".EEE."]];
const BRUSH = [["......nnn", "......nnn", "bbbbbbnnn", "......nnn", "......nnn"]];
const BROOM = [0, 1].map((f) => { const g = grid(12, 8), [, H] = pen(g); line(g, 1, 0, 5 + f * 2, 4, "b"); H(4 + f * 2, 8 + f * 2, 5, "a"); H(3 + f * 2, 8 + f * 2, 6, "y"); H(3 + f * 2, 9 + f * 2, 7, "y"); return out(g); });

// The house: a gate under a small tiled roof, a whitewashed wall with a
// window and its sill. 44 x 34; the gate's middle at column 14. Frames:
// open + 2 * lit.
const HW = 44, HH = 34, GATE_MID = 14;
function house(open, lit) {
  const g = grid(HW, HH), [P, H, V] = pen(g);
  for (let y = 0; y < 7; y++) H(Math.max(0, 6 - y), Math.min(27, 21 + y), y, y % 2 ? "X" : "x");
  for (let y = 3; y < HH; y++) H(28, 43, y, y > 30 ? "t" : "h");
  V(43, 3, 30, "c");
  H(27, 43, 2, "X");
  for (let y = 4; y <= 17; y++) H(30, 41, y, "a");
  for (let y = 5; y <= 16; y++) H(31, 40, y, lit ? "L" : "W");
  V(35, 5, 16, "a");
  H(29, 42, 18, "T"); H(29, 42, 19, "t");
  V(2, 7, 33, "b"); V(3, 7, 33, "a"); V(24, 7, 33, "b"); V(25, 7, 33, "a");
  if (!open) for (let y = 14; y < HH; y++) { for (let x = 4; x < 24; x++) P(x, y, x % 4 === 3 ? "a" : "l"); if (y === 17 || y === 30) H(4, 23, y, "a"); }
  else { for (let y = 14; y < HH; y++) H(4, 6, y, "a"); }
  return out(g);
}
const HOUSE = [house(false, false), house(true, false), house(false, true), house(true, true)];
// The dish of sprouted wheat that stands on the sill.
const DISH = [["f.f.f.f.f", "fefefefef", "eeeeeeeee", "lllllllll", ".lllllll."]];
// A tree at one gate: a bare spring crown with small buds, the trunk white to the waist (0, half, whole).
function tree(white) {
  const g = grid(17, 34), [P, H] = pen(g);
  for (const [x0, y0, x1, y1] of [[8, 16, 2, 5], [8, 15, 14, 4], [8, 16, 8, 1], [5, 10, 1, 11], [11, 9, 15, 11], [8, 7, 4, 2], [8, 9, 11, 2]]) { line(g, x0, y0, x1, y1, "a"); P(x1, y1 - 1, "f"); }
  for (const [x, y] of [[3, 7], [12, 7], [6, 3], [10, 4], [14, 9], [4, 12]]) P(x, y, "f");
  for (let y = 15; y < 34; y++) H(6, 10, y, y >= 34 - white ? (y % 5 === 0 ? "c" : "n") : "a");
  return out(g);
}
const TREE = [0, 6, 11].map(tree);
const STEP_ART = [["t".repeat(44), "t".repeat(44), "TTTTTTTTTTt".repeat(4), "T".repeat(44)]];
// The cat: in the window 0 sitting, 1 smelling, 2 sneezing; on foot 0, 1.
const CAT_SIT = [
  ["..C...C...", "..CC.CC...", "..CCCCC...", "..CkCkC...", "..CCdCC...", "...CCC....", "..CCCCC...", ".CCCCCCC..", ".CCCCCCCDD"],
  ["..........", "..........", "......C.C.", "......CCC.", "..CCCCCkCk", ".CCCCCCCdC", ".CCCCCCCC.", ".CCCCCCC..", ".CCCCCCCDD"],
  ["C...C.....", "CC.CC.....", "CCCCC.....", "CkkCk.....", "CCdCC.....", ".CdCC.....", "..CCCCC...", ".CCCCCCC..", ".CCCCCCCDD"],
];
const CAT_WALK = [
  ["..........C.C", ".D........CCC", ".D.......CCkC", "..DCCCCCCCCCd", "..CCCCCCCCC..", "..CC....CC...", "..C.C...C.C.."],
  ["..........C.C", "D.........CCC", ".D.......CCkC", "..DCCCCCCCCCd", "..CCCCCCCCC..", "...CC..CC....", "...C.....C..."],
];

const art = (frames, o) => ({ frames, pal: NW_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const people = (map, make) => Object.fromEntries(Object.entries(map).flatMap(([n, who]) => LOOK_V.map((v) => [`${n}${v}`, art(make(who, v))])));
const snows = (map, make) => Object.fromEntries(Object.entries(map).flatMap(([n, who]) => ["h", "hs"].map((v) => [`${n}${v}Snow`, over(snowTop(make(who, v), { rel: true, maxRow: 2 }))])));
const ART = {
  ...people(KIDS, childFrames), ...people(HOSTS, grownFrames), ...snows(KIDS, childFrames), ...snows(HOSTS, grownFrames),
  branch0: over(BRANCH[0]), branch1: over(BRANCH[1]), branch2: over(BRANCH[2]), cloth: art(CLOTH, { ring: false }),
  bag: art(BAG), hand: art(HAND), egg: art(EGG), coin: art(COIN), sweets: art(SWEETS), flowers: over(FLOWERS), hairflower: over(HAIRFLOWER),
  note0: art([NOTE[0]]), note1: art([NOTE[1]]), breath: art(BREATH, { ring: false }), brush: art(BRUSH), broom: art(BROOM),
  house: art(HOUSE), dish: art(DISH), tree: art(TREE), step: art(STEP_ART), houseSnow: over(snowTop([HOUSE[1]], { maxRow: 8 })),
  catSit: art(CAT_SIT), catWalk: art(CAT_WALK),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scenes of this part of the day, in the order they take turns.
function sceneOf(ctx) {
  if (ctx.phase === "night") return ["sill"];
  if (ctx.phase === "dawn") return ["dress"];
  if (ctx.phase === "dusk") return ["share"];
  return ctx.phase === "afternoon" ? ["round", "clean"] : ["round"];
}
// Cloths on the branch when a scene starts, from the part of the day and the rounds made.
function clothsAt(ctx, rounds = 0) {
  if (ctx.phase === "dawn" || smallHours(ctx)) return 0;
  if (ctx.phase === "dusk" || ctx.phase === "night") return 5;
  return Math.min(5, Math.max(ctx.phase === "afternoon" ? 2 : 0, rounds));
}
const bagAt = (ctx, rounds = 0) => (ctx.phase === "dawn" ? 0 : ctx.phase === "dusk" ? 3 : Math.min(3, Math.max(ctx.phase === "afternoon" ? 2 : 0, rounds)));
const whiteAt = (ctx, st = {}) => (st.white || ctx.phase === "dusk" || ctx.phase === "night" ? 2 : 0);
function planOf(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm" || f === "exceptional", snow = f === "snow", cold = ctx.band === "freezing";
  const hood = wet || snow, hot = ctx.temperature >= 25 && !hood;
  return {
    wet, snow, hurry: WILD(f), breath: cold, hot, v: hood ? (cold ? "hs" : "h") : cold ? "s" : hot ? "o" : "",
    wind: Math.max(0, windOf(ctx) - 1), lit: ctx.phase === "night" || f === "fog",
  };
}
// The gate's place along a card w px wide (px from its left edge).
const gateX = (w) => Math.round(Math.min(Math.max(w * 0.55, 100), w - 90, 250));
const WIDE = 200, NARROW = 160, ROOM = 72;

// ---- the figures
const HOST_IDS = ["woman", "oldman", "young"];
const ACTOR = { eldest: { name: "eldest" }, girl: { name: "girl" }, small: { name: "small" }, woman: { name: "woman" }, oldman: { name: "oldman" }, young: { name: "young" } }; // data-sf-actor
// The centre of an art pixel of a figure, on the screen.
const artSpot = (a, col, row) => ({ x: a.x + a.d * (2 * col + 3 - a.w / 2), y: a.y - a.h + 2 + 2 * row + 3 });
// A thing in a figure's hand (or on it), its middle on art pixel (col, row).
const put = (a, sp, col, row, look, f = 0) => wearFrame(a.el, sp, 2 * col + 3 - Math.round(sp.w / 2), 2 * row + 3 - Math.round(sp.h / 2), look, f);
const mine = (p) => { if (p && p.catch) p.catch(() => {}); };
function frost(X, a, grown) {
  const { run, S } = X;
  mine(follow(run, a.el, breather(run, [11, grown ? 15 : 13], {
    every: 1200,
    fx: (r, x, y) => {
      if (a.hush) return; // someone stands right before this mouth
      const at = actorAt(a.el), d = at ? at.d : a.d, el = frameEl(S.breath, 0, 0, 0, { cls: "sf-breath" });
      if (!X.C.tied) el.dataset.sfFixed = "";
      r.stage.appendChild(el);
      // level with the mouth; a walker's breath travels on ahead of him, never into his face
      const ahead = at ? Math.min(52, Math.abs(a.x - at.x)) : 0;
      const k = (dx, dy) => `translate(${Math.round(x + d * dx - 7)}px,${Math.round(y - 1 + dy)}px)`;
      r.fx(el, [{ transform: k(4, 0), opacity: 0 }, { transform: k(5 + ahead * 0.3, 0), opacity: 1, offset: 0.3 }, { transform: k(7 + ahead, 2), opacity: 0 }], { duration: 900, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
    },
  }), 150));
}
function person(X, id) {
  const { C, S, run, look, P } = X, grown = !KIDS[id];
  const a = C.actor(S[`${id}${P.v}`], ACTOR[id].name, {
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, strips: { snow: id === "eldest" ? null : S[`${id}${P.v}Snow`] }, glow: 70, sweat: false }),
  });
  if (id === "eldest" && P.hurry) a.carry = 17;
  if (P.breath) frost(X, a, grown);
  if (P.hot) mine(follow(run, a.el, breather(run, [5, grown ? 12 : 10], { every: 1500, fx: sweat }), 150));
  return a;
}
const show = (X, el, ms = 500) => X.run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: ms });
async function hide(X, a, ms = 450) {
  if (!(await X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms))) throw STOP;
  a.el.remove();
}

// A thing with the hand that holds it drawn over it.
const grip = (X, a, col, row) => put(a, X.S.hand, col, row, "hand");
// The branch in the eldest's hand: the poses as listed above.
// Where the hands are on the child: one held out, one raised (the branch lifted
// high), two at the belly (tilted, and on the way) or two low (storm).
const handsOf = (B) => (B.pose === 3 || B.pose === 6 ? [[11.5, 10], [8.5, 11]] : B.high ? [[12.5, 3.5]] : B.pose === 5 ? [[8.5, 11], [11.5, 10]] : B.pose === 4 ? [[12, 10]] : [[12.5, 10]]);
const gripOf = (B) => (B.pose === 3 ? [11, 10] : B.pose === 6 ? [11.5, 10] : B.pose === 4 ? [12, 10] : B.high ? [12.5, 3.5] : B.pose === 5 ? [10.5, 10] : [12.5, 10]);
function holdBranch(X, a, cloths, drops, pose, high = false) {
  const sp = X.S[`branch${X.P.wind}`];
  const B = { a, sp, cloths, drops, pose, high, hands: [], el: null, remove() { this.el.remove(); this.hands.forEach((h) => h.remove()); } };
  const [col, row] = gripOf(B);
  B.el = wearFrame(a.el, sp, 2 * col + 3 - (2 * HX + 2), 2 * row + 3 - (2 * HY + 2), "branch", comboOf(cloths, drops) * 7 + pose);
  B.at = `${col},${row}`;
  B.hands = handsOf(B).map(([c, r]) => grip(X, a, c, r));
  a.el.dataset.sfReach = String(high ? 44 : 28);
  return B;
}
function setBranch(X, B, o = {}) {
  Object.assign(B, o);
  setFrame(B.el, B.sp, comboOf(B.cloths, B.drops) * 7 + B.pose);
  // the grip moves with the pose: the branch and its hands are laid anew
  if (`${gripOf(B)}` !== B.at) { B.remove(); Object.assign(B, holdBranch(X, B.a, B.cloths, B.drops, B.pose, B.high), { remove: B.remove }); }
}
// Upright: in a storm it is held low in both hands.
const restPose = (X) => (X.P.hurry ? 5 : 0);
const restFrame = (X) => (X.P.hurry ? K.two : K.hold);
// Where the eldest stands at a gate (on a narrow card as far off the gate as
// the card allows), and where the host stands beyond the tilted branch: it
// ends just short of her face, only her arm reaches its nearest twig.
const standAt = (c, wet) => Math.max(Math.round(c.left) + 18, hOf(c) - (wet ? 68 : 80));
const hostAt = (ex) => ex + 67;
// Where the picker or the one who dresses the branch stands to reach the bunch.
const bunchAt = (ex) => ex + 43;
// The branch tilted towards the host (down) or upright again, through the
// drawings between; step(t) follows it (t: 0 upright, 1 tilted).
async function tilt(X, B, e, down, step) {
  const way = down ? [[4, 1 / 3], [6, 2 / 3], [3, 1]] : [[6, 2 / 3], [4, 1 / 3], [restPose(X), 0]];
  for (const [pose, t] of way) {
    setBranch(X, B, { pose });
    X.C.pose(e, t > 0.5 ? K.two : restFrame(X), 1);
    if (step) step(t);
    await $(X.C.wait(220));
  }
}
// A note of the verses over a singer's head.
function note(X, a, k) {
  const sp = X.S[`note${k % 2}`];
  mine(rise(X.run, a.el, sp, a.w / 2 + a.d * 10, 6, { cls: "sf-note", up: 20, ms: 1400, dx: a.d * 6 }));
}
async function verses(X, M, B, ms) {
  const { C } = X;
  for (let k = 0; k * 420 < ms; k++) {
    M.forEach((a) => C.pose(a, B && a === B.a ? restFrame(X) : k % 2 ? K.stand : K.mouth, a.d));
    if (k % 2 === 0) M.forEach((a, i) => note(X, a, i + (k >> 1)));
    if (B && !X.P.hurry && !B.high) setBranch(X, B, { pose: [1, 0, 2, 0][k % 4] });
    await $(C.wait(420));
  }
  if (B) setBranch(X, B, { pose: B.high ? 0 : restPose(X) });
  M.forEach((a) => C.pose(a, B && a === B.a ? (B.high ? K.over : restFrame(X)) : K.stand, a.d));
}

// ---- where the scenes stand
const allCards = (run) => DECOR.forPass(run.owner).filter((c) => c.room >= ROOM);
// The gate cards: up to three wide ones, else one narrow one, else none.
function gateCards(X) {
  const { run, st } = X, list = allCards(run);
  const wide = list.filter((c) => c.width >= WIDE);
  const spot = { w: 150, up: 68 }, free = wide.filter((c) => !blankCost(c, spot)); // no gate over another card's text while a free card holds one
  if (wide.length) return keepChoice(free.length ? free : wide, (st.chosen = st.chosen || new Set()), 3, () => true, spot);
  return byTop(list, (c) => c.width >= NARROW).slice(0, 1);
}
const hOf = (c) => Math.round(c.left) + gateX(c.width);
const treeSide = (c) => (gateX(c.width) + 98 <= c.width ? 1 : -1);
const treeAt = (c) => hOf(c) + (treeSide(c) > 0 ? 82 : -86);
// The houses on the cards: the gate, the window with the wheat, and the tree at the old man's.
function gatesFor(X) {
  const { run, S, st } = X;
  if (st.gates && !st.gates.dead) return st.gates;
  st.gates = run.decorate({
    id: "sf-nawrez", zone: "top", h: S.house.h, inset: 0, sink: 2, data: { els: [], open: null, lit: false, white: 0, treeEl: null, snow: false },
    pick: (cards, d) => cards.filter((c) => d.data.els.includes(c.el)),
    draw(box) {
      const d = box.data, c = box.card, H = hOf(c), left = H - 2 * (GATE_MID + 1) - box.x, f = (d.open === c.el ? 1 : 0) + (d.lit ? 2 : 0);
      let html = frameHtml(S.house, f, left, box.h - S.house.h, { attrs: "data-house" }) + imgHtml(S.dish, left + 62, box.h - S.house.h + 30 - S.dish.h + 8, { attrs: "data-dish" });
      if (d.lit) html += steadyGlowHtml(56, left + 72, box.h - 42, { opacity: 0.45 });
      if (d.snow) html += frameHtml(S.houseSnow, 0, left, box.h - S.house.h, { attrs: "data-snow" });
      if (d.treeEl === c.el) html += frameHtml(S.tree, d.white, treeAt(c) - box.x - S.tree.w / 2, box.h - S.tree.h, { attrs: "data-tree" });
      box.el.innerHTML = html;
    },
    grow: (box) => mine(fadeIn(box).finished),
  });
  return st.gates;
}
function setGates(X, o) {
  const d = X.st.gates;
  if (!d || d.dead) return;
  Object.assign(d.data, o);
  DECOR.redraw(d);
}
const legOf = (c) => ({ c, x0: Math.round(c.left) + 16, x1: Math.round(c.left + c.width) - 16, y: Math.round(c.top) });

// ---- walking
// A child fades in standing at the card's end and walks to x.
async function enter(X, a, L, x, wait, rest, speed) {
  const { C } = X;
  if (!(await C.wait(wait))) return false;
  C.place(a, L.x0, L.y, 1);
  C.pose(a, K.stand, 1);
  a.el.style.opacity = "";
  show(X, a.el, 400);
  if (!(await C.walk(a, L, x, speed))) return false;
  C.pose(a, rest, a.d);
  return true;
}
async function walkAway(X, a, L, wait, speed) {
  const { C } = X;
  if (!(await C.wait(wait))) return false;
  if (!(await C.walk(a, L, L.x1, speed))) return false;
  C.pose(a, K.stand, 1);
  await hide(X, a);
  return true;
}
const paceFor = (X, dist) => Math.max(X.P.hurry ? 80 : 52, dist / (X.P.hurry ? 3.5 : 5.5));
const invisible = (a) => (a.el.style.opacity = "0");

// The host steps out of the opened gate, and in again.
async function comeOut(X, a, x, y, d) {
  const { C } = X;
  C.place(a, x, y, d);
  C.pose(a, A.stand, d);
  a.el.style.opacity = "";
  show(X, a.el, 600);
  await $(C.wait(700));
}
async function goIn(X, a) {
  await hide(X, a, 500);
  setGates(X, { open: null });
}

// ---- the gifts
// The two snowdrops over the girl's ear (drop: sitting); under a hood none are seen.
const flowerIn = (X, g, drop = 0) => (/h/.test(X.P.v) ? null : put(g, X.S.hairflower, 3, 2 + drop, "hairflower"));
const GIFTS = [{ sp: "egg", f: 1 }, { sp: "coin", f: 0 }, { sp: "sweets", f: 0 }];

// ---- the round
async function round(X, c) {
  const { run, S, C, P, st, D, ctx } = X, L = legOf(c), H = hOf(c), narrow = c.width < WIDE;
  const rounds = D.st.rounds || 0, gate = (D.st.gate || 0) % 3, cloths = clothsAt(ctx, rounds), full = bagAt(ctx, rounds);
  // the two or three children, the last one in front
  // the eldest is made first, so the others' hands lie over the branch
  const e = person(X, "eldest"), s = person(X, "small"), g = narrow ? null : person(X, "girl");
  const picker = g || s;
  [s, g, e].forEach((a) => a && invisible(a));
  const bag = put(s, S.bag, 1, 11, "bag", full);
  if (g) flowerIn(X, g);
  const B = holdBranch(X, e, cloths, cloths, restPose(X));
  setGates(X, { open: null });
  const ex = standAt(c, P.wet), hx = hostAt(ex), sx = Math.min(hx + (narrow ? 34 : 38), Math.round(c.left + c.width) - 17), gx = Math.min(sx + 32, Math.round(c.left + c.width) - 18);
  const speed = paceFor(X, (narrow ? sx : gx) - L.x0);
  const walkers = narrow ? [[s, sx], [e, ex]] : [[g, gx], [s, sx], [e, ex]];
  const gap = (34 / speed) * 1000;
  const came = await Promise.all(walkers.map(([a, x], i) => enter(X, a, L, x, i * gap + (a === e && X.P.hurry ? gap : 0), a === e ? restFrame(X) : K.stand, speed)));
  if (came.includes(false)) throw STOP;
  C.pose(s, K.stand, -1);
  if (g) C.pose(g, K.stand, -1);
  // the gate opens and the host comes out
  const host = person(X, HOST_IDS[gate]);
  invisible(host);
  setGates(X, { open: c.el });
  await comeOut(X, host, H, L.y, -1);
  const M = narrow ? [s, e] : [s, g, e];
  await verses(X, M, B, P.hurry ? 1600 : 3400);
  // 3: the gift, hand to hand, into the bag
  const gift = GIFTS[gate], sp = S[gift.sp];
  C.pose(host, A.stand, 1);
  await $(C.walk(host, L, sx - 26, 30));
  C.pose(host, A.stand, 1);
  C.pose(host, A.pocket, 1);
  await $(C.wait(600));
  C.pose(host, A.reach, 1);
  let held = put(host, sp, 13, 11.5, "gift", gift.f);
  C.pose(s, K.reach, -1);
  await $(C.wait(600));
  held.remove();
  held = put(s, sp, 13, 10.5, "gift", gift.f);
  await $(C.wait(500));
  C.pose(host, A.stand, 1);
  C.pose(s, K.hold, -1);
  const from = artSpot(s, 11, 13);
  held.remove();
  await $(C.toss(sp, gift.f, from, artSpot(s, 2, 13), 2, 500, { attrs: "data-sf-gift" }));
  setFrame(bag, S.bag, Math.min(3, full + 1));
  C.pose(s, K.stand, -1);
  // 4: the host steps to her place beyond the tip, the eldest tilts the branch
  // towards her, and she reaches up and ties the next cloth to its nearest twig
  const tie = cloths < 5, next = Math.min(cloths, 4);
  await $(C.walk(host, L, hx, 30));
  C.pose(host, A.stand, -1);
  host.el.parentNode.appendChild(host.el);
  await tilt(X, B, e, true);
  C.pose(host, A.pocket, -1);
  let cloth = tie ? put(host, S.cloth, 8, 16, "cloth", cloths) : null;
  await $(C.wait(700));
  C.pose(host, A.high, -1);
  if (cloth) {
    cloth.remove();
    cloth = put(host, S.cloth, 15.5, 12, "cloth", cloths);
  }
  await $(C.wait(450));
  // onto the twig: the cloth where her hand is, her other hand under it
  if (cloth) {
    cloth.remove();
    cloth = put(e, S.cloth, 11 + SPOT[0] + 3, 10 + SPOT[1] + 5.5, "cloth", cloths);
  }
  let far = null;
  const knot = async (ms) => {
    for (let k = 0; k * 300 < ms; k++) {
      if (far) far.remove();
      far = grip(X, host, 13, 8.5 - (k % 2) / 2);
      await $(C.wait(300));
    }
  };
  await knot(2400);
  diaryMark(D, "rounds", Math.max(rounds, cloths) + 1);
  far.remove();
  C.pose(host, A.stand, -1);
  await $(C.wait(700));
  // 5: three snowdrops from the branch into the host's hand: the picker comes
  // between the two, reaches up on the toes and turns to the host
  const px = bunchAt(ex), up = g ? 1.5 : 3.5;
  picker.el.parentNode.appendChild(picker.el);
  host.el.parentNode.appendChild(host.el);
  host.hush = true;
  await $(C.walk(picker, L, px, 60));
  C.pose(picker, K.toe, -1);
  await $(C.wait(700));
  let bunch = put(picker, S.flowers, 13, up - 1, "flowers"), mine1 = grip(X, picker, 12.5, up);
  setBranch(X, B, { drops: B.cloths });
  if (cloth) {
    // the branch was laid anew: its new cloth lies over it again
    cloth.remove();
    cloth = put(e, S.cloth, 11 + SPOT[0] + 3, 10 + SPOT[1] + 5.5, "cloth", cloths);
  }
  await $(C.wait(900));
  C.pose(picker, K.give, 1);
  C.pose(host, A.down, -1);
  // from here they are drawn on the host, who is the front one: the bunch and
  // both hands are seen before the two of them
  bunch.remove();
  mine1.remove();
  bunch = put(host, S.flowers, 11, 12, "flowers");
  mine1 = grip(X, host, 11, 13);
  await $(C.wait(1200));
  // both hands on the stalks, then she lets go
  const theirs = grip(X, host, 11, 14);
  await $(C.wait(900));
  mine1.remove();
  await $(C.wait(700));
  C.pose(picker, K.stand, 1);
  await $(C.wait(700));
  // 6: the branch goes up again, the new cloth swinging to its own twig; the
  // host goes in, the children walk on
  await tilt(X, B, e, false, (t) => {
    if (!cloth) return;
    cloth.remove();
    const own = [UP.knots[next][0] - KNOT[next], UP.knots[next][1]], [x, y] = [0, 1].map((i) => own[i] + (SPOT[i] - own[i]) * t);
    cloth = null;
    if (t === 0) setBranch(X, B, { cloths: cloths + 1 });
    else cloth = put(e, S.cloth, gripOf(B)[0] + x + 3, 10 + y + 5.5, "cloth", cloths);
  });
  await goIn(X, host);
  diaryMark(D, "gate", gate + 1);
  const out = paceFor(X, L.x1 - ex);
  const gapOut = (34 / out) * 1000;
  const went = await Promise.all((narrow ? [s, e] : [s, g, e]).map((a, i) => walkAway(X, a, L, i * gapOut, out)));
  if (went.includes(false)) throw STOP;
}

// ---- dawn: the branch is dressed with snowdrops at a house door
async function dress(X, c) {
  const { S, C, P } = X, L = legOf(c), H = hOf(c), narrow = c.width < WIDE;
  const e = person(X, "eldest"), s = person(X, "small"), g = narrow ? null : person(X, "girl");
  const tier = g || s;
  [s, g, e].forEach((a) => a && invisible(a));
  const bag = put(s, S.bag, 1, 11, "bag", 0);
  const B = holdBranch(X, e, 0, -1, restPose(X));
  setGates(X, { open: null });
  // the tying hand brings the bunch along
  let bunch = put(tier, S.flowers, 7, 10, "flowers"), hands = [grip(X, tier, 7, 11)];
  const ex = standAt(c, P.wet), tx = narrow ? H + 20 : H + 2;
  const speed = paceFor(X, H + 30 - L.x0), gap = (34 / speed) * 1000;
  const walkers = narrow ? [[s, tx], [e, ex]] : [[s, H + 36], [g, tx], [e, ex]];
  const came = await Promise.all(walkers.map(([a, x], i) => enter(X, a, L, x, i * gap + (a === e && X.P.hurry ? gap : 0), a === e ? restFrame(X) : K.stand, speed)));
  if (came.includes(false)) throw STOP;
  C.pose(tier, K.stand, -1);
  C.pose(s, K.stand, -1);
  await $(C.wait(400));
  await tilt(X, B, e, true);
  tier.el.parentNode.appendChild(tier.el);
  await $(C.walk(tier, L, bunchAt(ex), 34)); // between the eldest and the branch's end, in front of it
  const up = g ? 1.5 : 3.5;
  // both hands on the stalks, up at the bunch's place
  const tying = (k) => {
    bunch.remove();
    hands.forEach((h) => h.remove());
    C.pose(tier, K.toe, -1);
    bunch = put(tier, S.flowers, 13, up - 4 + (k % 2) / 2, "flowers");
    hands = [grip(X, tier, 12, up + 0.5), grip(X, tier, 14.5, up + 0.5)];
  };
  for (let k = 0; k < 7; k++) {
    tying(k);
    await $(C.wait(320));
  }
  setBranch(X, B, { drops: 0 });
  bunch.remove();
  hands.forEach((h) => h.remove());
  C.pose(tier, K.stand, -1);
  await $(C.wait(700));
  if (g && !/h/.test(P.v)) {
    C.pose(g, K.give, -1);
    bunch = put(g, S.hairflower, 12.5, 9, "picked");
    await $(C.wait(700));
    C.pose(g, K.hair, -1);
    bunch.remove();
    flowerIn(X, g);
    await $(C.wait(1500));
    C.pose(g, K.stand, -1);
  }
  await tilt(X, B, e, false);
  // the smallest holds the bag open and looks into it: empty
  bag.remove();
  C.pose(s, K.peer, -1);
  const open = put(s, S.bag, 11, 14, "bag", 4);
  await $(C.wait(P.hurry ? 1600 : 3000));
  open.remove();
  C.pose(s, K.stand, -1);
  put(s, S.bag, 1, 11, "bag", 0);
  await $(C.wait(600));
  const out = paceFor(X, L.x1 - ex), gapOut = (34 / out) * 1000;
  const order = narrow ? [s, e] : [s, g, e];
  const went = await Promise.all(order.map((a, i) => walkAway(X, a, L, i * gapOut, out)));
  if (went.includes(false)) throw STOP;
}

// ---- afternoon: the whitewash and the broom
async function clean(X, cards) {
  const { S, C, D, run } = X, c1 = cards[1 % cards.length], c2 = cards[2 % cards.length];
  const tc = treeAt(c1), side = treeSide(c1), L1 = legOf(c1), L2 = legOf(c2);
  setGates(X, { white: D.st.white ? 2 : 0 });
  const man = person(X, "oldman"), woman = person(X, "young");
  invisible(man); invisible(woman);
  const paint = async () => {
    await comeOut(X, man, hOf(c1), L1.y, side);
    await $(C.walk(man, L1, tc - side * 28, 34));
    let brush = put(man, S.brush, 16, 13, "brush");
    C.pose(man, A.down, side);
    await $(C.wait(700));
    for (let k = 0; k < 2; k++) {
      // a stroke: up and down, the white climbing
      for (let j = 0; j < 4; j++) {
        const up = j % 2 === 0;
        brush.remove();
        C.pose(man, up ? A.high : A.down, side);
        brush = put(man, S.brush, 16, up ? 6 : 13, "brush");
        await $(C.wait(420));
      }
      setGates(X, { white: k + 1 });
      await $(C.wait(300));
    }
    diaryMark(D, "white");
    brush.remove();
    await $(C.walk(man, L1, tc - side * 40, 20));
    C.pose(man, A.down, side);
    brush = put(man, S.brush, 16, 13, "brush");
    await $(C.wait(2200));
    brush.remove();
    await hide(X, man);
  };
  const sweep = async () => {
    const x = c1 === c2 ? hOf(c2) - 46 : hOf(c2) - 6;
    await comeOut(X, woman, c1 === c2 ? hOf(c2) - 30 : hOf(c2), L2.y, 1);
    if (x !== woman.x) await $(C.walk(woman, L2, x, 34));
    let broom = put(woman, S.broom, 17, 17, "broom", 0);
    for (let k = 0; k < 16; k++) {
      C.pose(woman, k % 2 ? A.sweepB : A.sweepA, 1);
      setFrame(broom, S.broom, k % 2);
      if (k % 4 === 1) puff(run, woman.x + 30, L2.y - 1, { n: 3, spread: 12, colour: "#c9b48f" });
      await $(C.wait(520));
    }
    broom.remove();
    await hide(X, woman);
  };
  const r = await Promise.all([safe(paint), safe(sweep)]);
  if (r.includes(false)) throw STOP;
}

// ---- dusk: the gifts shared out on a doorstep
async function share(X, c) {
  const { S, C, P, run } = X, L = legOf(c), H = hOf(c), narrow = c.width < WIDE;
  setGates(X, { open: null });
  const step = C.actor(S.step, "step");
  C.place(step, H - 4, L.y, 1);
  show(X, step.el, 700);
  const wall = C.actor(S.branch0, "leaning");
  invisible(wall);
  const g = person(X, "girl"), s = person(X, "small"), e = person(X, "eldest");
  const kids = narrow ? [e, s] : [e, s, g];
  [g, s, e].forEach((a) => invisible(a));
  let flower = null;
  if (narrow) g.el.remove();
  else flower = flowerIn(X, g);
  let bag = put(s, S.bag, 1, 11, "bag", 3);
  const B = holdBranch(X, e, 5, 5, restPose(X));
  const xs = narrow ? [H + 24, H] : [H + 24, H, H - 24];
  // a thing laid on the step, at x on the screen
  const onStep = (sp, x, f = 0) => put(step, sp, (x - step.x + 43) / 2, 1, "dealt", f);
  const speed = paceFor(X, H + 36 - L.x0), gap = (34 / speed) * 1000;
  const came = await Promise.all(kids.map((a, i) => enter(X, a, L, xs[i], i * gap, a === e ? restFrame(X) : K.stand, speed)));
  if (came.includes(false)) throw STOP;
  // the full branch against the wall
  C.pose(e, K.hold, 1);
  await $(C.walk(e, L, H + 36, 30));
  C.pose(e, K.hold, 1);
  // its butt where the hand holds it, its foot on the ground
  C.place(wall, H + 47 - (2 * HX + 2) + wall.w / 2, L.y + 2 * (BH - HY) - 8, 1);
  C.pose(wall, comboOf(5, 5) * 7 + 2, 1);
  wall.el.style.opacity = "";
  show(X, wall.el, 300);
  B.remove();
  C.pose(e, K.reach, 1);
  await $(C.wait(400));
  C.pose(e, K.stand, -1);
  await $(C.walk(e, L, xs[0], 30));
  const sitY = L.y - 8;
  const dirs = narrow ? [-1, 1] : [-1, 1, 1];
  kids.forEach((a, i) => { C.place(a, a.x, sitY, dirs[i]); C.pose(a, K.sit, dirs[i]); });
  if (flower) { flower.remove(); flower = flowerIn(X, g, 3); }
  // the bag between them, in the smallest's lap
  bag.remove();
  C.pose(s, K.sitHold, -1);
  bag = put(s, S.bag, 9, 15, "bag", 3);
  await $(C.wait(800));
  const lap = {}, handRow = (a) => (a === s ? 12 : 11);
  // out of the bag in the smallest's hand, into the other's hand, down to the lap
  const deal = async (to, sp, f, col, i) => {
    const d = to === s ? s.d : Math.sign(to.x - s.x) || -1;
    C.pose(s, K.sitReach, d);
    let item = put(s, sp, 13, handRow(s), "dealt", f);
    await $(C.wait(260));
    if (to !== s) {
      C.pose(to, K.sitReach, -d);
      await $(C.wait(220));
      item.remove();
      item = put(to, sp, 13, handRow(to), "dealt", f);
      await $(C.wait(220));
      C.pose(to, K.sit, to.d);
    }
    C.pose(s, K.sitHold, d);
    item.remove();
    if (i === 0) lap[`${kids.indexOf(to)}${i}`] = put(to, sp, col, 14, "dealt", f);
    else {
      // set down on the step beside them: a coin before, sweets behind
      const down = (lap[`${kids.indexOf(to)}${i}`] = onStep(sp, to.x + col, f));
      run.fx(down, [{ transform: "translateY(-12px)" }, { transform: "translateY(0)" }], { duration: 220 });
    }
    await $(C.wait(120));
  };
  const order = narrow ? [e, s] : [g, e, s];
  for (let i = 0; i < order.length; i++) await deal(order[i], S.egg, i % 2 ? 0 : 1, 11, 0);
  for (const a of order) await deal(a, S.coin, 0, -7, 1);
  for (const a of order) await deal(a, S.sweets, 0, 7, 2);
  await deal(s, S.sweets, 0, -15, 3); // what is left over goes to the smallest
  setFrame(bag, S.bag, 0);
  await $(C.wait(500));
  // two eggs knocked together, end to end
  const one = narrow ? e : g;
  const d1 = Math.sign(s.x - one.x) || 1;
  C.pose(one, K.sitReach, d1);
  C.pose(s, K.sitReach, -d1);
  for (const a of [one, s]) if (lap[`${kids.indexOf(a)}0`]) lap[`${kids.indexOf(a)}0`].remove();
  const end = (Math.abs(s.x - one.x) / 2 + 9) / 2; // each egg's tip half way between the two
  const e1 = put(one, S.egg, end, 11, "knock", 3), e2 = put(s, S.egg, end, 11.5, "knock", 4);
  await $(C.wait(1100));
  setFrame(e2, S.egg, 5);
  puff(run, (one.x + s.x) / 2, sitY - 12, { n: 5, spread: 16, colour: "#fff3c4" });
  await $(C.wait(900));
  for (let k = 0; k < 6; k++) {
    C.pose(one, k % 2 ? K.laugh : K.sit, d1);
    C.pose(s, k % 2 ? K.sit : K.laugh, -d1);
    await $(C.wait(P.hurry ? 200 : 340));
  }
  // everything into the pockets before they get up
  C.pose(one, K.sit, d1);
  C.pose(s, K.sit, -d1);
  const things = [e1, e2, ...Object.values(lap)].filter((el) => el.isConnected);
  things.forEach((el) => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }));
  await $(C.wait(700));
  things.forEach((el) => el.remove());
  // up, the branch taken again, and away
  kids.forEach((a) => { C.place(a, a.x, L.y, 1); C.pose(a, K.stand, 1); });
  if (flower) { flower.remove(); flowerIn(X, g); }
  bag.remove();
  put(s, S.bag, 1, 11, "bag", 0);
  await $(C.walk(e, L, H + 36, 30));
  C.pose(e, restFrame(X), 1);
  holdBranch(X, e, 5, 5, restPose(X));
  await hide(X, wall, 300);
  const out = paceFor(X, L.x1 - (H - 24)), gapOut = (34 / out) * 1000;
  const went = await Promise.all(kids.map((a, i) => walkAway(X, a, L, i * gapOut, out)));
  if (went.includes(false)) throw STOP;
}

// ---- night: the cat at the lit window
async function sill(X, c) {
  const { S, C, run, ctx, st } = X, L = legOf(c), H = hOf(c);
  setGates(X, { open: null, lit: true });
  // the branch by the door: bare in the small hours, full at night
  const bare = smallHours(ctx), combo = bare ? comboOf(0, -1) : comboOf(5, 5);
  const lean = C.actor(S.branch0, "leaning");
  C.place(lean, H - 30 - (2 * HX + 2) + lean.w / 2, L.y + 2 * (BH - HY) - 8, 1);
  C.pose(lean, combo * 7 + 2, 1);
  show(X, lean.el, 900);
  const cat = C.actor(S.catSit, "cat"), dish = C.actor(S.dish, "dish");
  C.place(cat, H + 42, L.y - 40, 1);
  C.pose(cat, 0, 1);
  C.place(dish, H + 43, L.y - 34, 1);
  show(X, cat.el, 900);
  if (ctx.family !== "snow" && LOOKS.of(ctx).glow) run.glow(cat.el, 60, cat.w / 2, cat.h / 2);
  await $(C.wait(2200));
  C.pose(cat, 1, 1);
  await $(C.wait(1000));
  C.pose(cat, 0, 1);
  await $(C.wait(500));
  C.pose(cat, 1, 1);
  await $(C.wait(1200));
  C.pose(cat, 2, 1);
  puff(run, cat.x - 6, cat.y - 10, { n: 9, spread: 30, colour: "#dfe8f4", dx: -10 });
  await $(C.wait(1100));
  C.pose(cat, 0, 1);
  await $(C.wait(2600));
  await Promise.all([hide(X, cat, 700), hide(X, lean, 700)]);
  dish.el.remove();
}

// ---- no card holds a gate: along the bottom edge
async function walk(X) {
  const { S, C, D, ctx } = X, W = innerWidth, y = innerHeight - 1;
  const cloths = clothsAt(ctx, D.st.rounds || 0), full = bagAt(ctx, D.st.rounds || 0);
  const s = person(X, "small"), g = person(X, "girl"), e = person(X, "eldest");
  put(s, S.bag, 1, 11, "bag", full);
  flowerIn(X, g);
  let B = holdBranch(X, e, cloths, cloths, restPose(X));
  const speed = Math.max(X.P.hurry ? 80 : 52, W / 14), M = [e, g, s], mid = Math.round(W / 2);
  M.forEach((a, i) => { C.place(a, -24 - i * 40, y, 1); C.pose(a, K.stand, 1); });
  const to = async (x) => {
    const r = await Promise.all(M.map((a, i) => C.walk(a, null, x - i * 40, speed).then((ok) => { if (ok) C.pose(a, a === e ? restFrame(X) : K.stand, 1); return ok; })));
    if (r.includes(false)) throw STOP;
  };
  await to(mid + 40);
  if (ctx.phase !== "dawn") {
    await $(C.wait(300));
    C.pose(e, K.over, 1);
    B.remove();
    B = holdBranch(X, e, cloths, cloths, 0, true);
    await verses(X, M, B, 3000);
    B.remove();
    C.pose(e, restFrame(X), 1);
    B = holdBranch(X, e, cloths, cloths, restPose(X));
    await $(C.wait(300));
  }
  await to(W + 120);
}
async function catCross(X) {
  const { S, C } = X, a = C.actor(S.catWalk, "cat"), y = innerHeight - 1;
  C.place(a, -20, y, 1);
  C.cycle(a, 0, 2, 420, 1);
  if (X.look.glow) X.run.glow(a.el, 60, a.w / 2, a.h / 2);
  await $(C.move(a.el, [C.at(a, -20, y), C.at(a, innerWidth + 30, y)], Math.min(30000, (innerWidth + 50) / 0.055)));
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), P = planOf(ctx), st = run.sf || (run.sf = {});
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "sfNawrez", {}), look = LOOKS.of(ctx);
  const X = { run, ctx, S, P, st, D, look };
  const list = sceneOf(ctx), turn = D.st.turn || 0, scene = list[list.length > 1 ? turn % list.length : 0];
  if (list.length > 1) diaryMark(D, "turn", turn + 1);
  const cards = gateCards(X);
  // the tree needs a wide card; without one there is no tree and no whitewashing, and that turn is the walk
  const treeCard = cards.length && cards[1 % cards.length].width >= WIDE ? cards[1 % cards.length] : null;
  if (cards.length && !(scene === "clean" && !treeCard)) {
    gatesFor(X);
    setGates(X, { els: cards.map((c) => c.el), treeEl: treeCard && treeCard.el, white: whiteAt(ctx, D.st), lit: P.lit, snow: P.snow });
    const c = cards[(D.st.gate || 0) % cards.length];
    const legs = [legOf(scene === "clean" ? cards[1 % cards.length] : c)];
    await castPass(run, { side: 1, legs, speed: 52, cycle: P.hurry ? 320 : 500, stand: K.stand }, async (C) => {
      X.C = C;
      // a grown-up's walk frames are its own, and it stands in frame 0
      const walkIt = C.walk;
      C.walk = (a, L, x, speed = a.speed) => {
        const grown = a.h > 40;
        if (!grown) return walkIt(a, L, x, speed);
        const x0 = a.x, ms = (Math.abs(x - x0) / speed) * 1000, d = Math.sign(x - x0) || a.d;
        if (ms < 30) return Promise.resolve(true);
        C.cycle(a, A.walk, 4, a.cycle, d);
        a.x = x;
        return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], ms).then((ok) => { if (ok) C.pose(a, A.stand, d); return ok; });
      };
      if (scene === "round") await round(X, c);
      else if (scene === "dress") await dress(X, c);
      else if (scene === "clean") await clean(X, cards);
      else if (scene === "share") await share(X, c);
      else await sill(X, c);
    });
  } else {
    await castPass(run, { side: 1, legs: null, speed: 52, cycle: P.hurry ? 320 : 500, stand: K.stand }, async (C) => {
      X.C = C;
      if (ctx.phase === "night") await catCross(X);
      else await walk(X);
    });
  }
  await run.sleep(1500);
}

defineSeason({
  id: "nawrez-ro",
  name: "Nawrez",
  aka: ["Nevruz"],
  since: "0.3.7",
  cultures: ["romania"],
  date: DATE.fixed(3, 21),
  region: "Dobrogea",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the eldest with the branch", select: '[data-sf-actor="eldest"]' },
    decor: { name: "the gates", id: "sf-nawrez", min: 1 },
  },
  internals: { ART, sprites, sceneOf, planOf, SHAPES, SPOT, KNOT, clothsAt, bagAt, whiteAt, gateX, comboOf, COMBOS, SNOW, CLOTHS, BRANCH, KIDS, HOSTS, K, A, WIDE, NARROW, HX, HY },
});

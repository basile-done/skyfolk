// dia-de-reyes-mx: Día de Reyes, 6 January, and its eve (a family at home: the letter, the shoe on the window sill, the toys, the rosca de Reyes)
//
// The same family and room as the other winter shows of the calendar. The room
// is one decoration (window with its wide sill, nativity corner, floor) on one
// card; the table stands in front of those at it. The Kings are never people:
// at most three tiny far riders in the night window. The tiny figure is a thing
// held or lying at the table's edge; the finder is always the uncle. Indoors:
// no umbrellas, no weather clothes; the weather is seen in the window.

// ---- art: colours
const RY_PAL = {
  ...PAL, s: "#b57c52", S: "#9a6641", c: "#5a3826", m: "#7a3f34", H: "#3a2a22", G: "#c3beb8",
  A: "#c94f6d", B: "#9e3a54", C: "#3f8f7a", D: "#2f6c5c", E: "#7b5ea7", F: "#5d467f", I: "#4d6a8f", J: "#3a516e",
  M: "#8a6a45", N: "#68502f", P: "#b0503a", Q: "#86392a", U: "#5f7f3a", V: "#46602a",
  j: "#3f4456", q: "#5a3d33", t: "#6b6257",
  // pyjamas (the girl's sea blue, the boy's leaf green) and the blanket
  Y: "#6fb7d6", Z: "#3f88a8", K: "#6f9a4e", L: "#4f7536", O: "#6d5f7c",
  n: "#f4f2ea", v: "#9db8dc", a: "#6a4a2a", b: "#7b4e2c", x: "#a7663f", d: "#6f3f27", l: "#c99a63",
  r: "#d63a33", u: "#3f6fd0", e: "#4f8f3a", f: "#ffd23a", h: "#a4a4aa", y: "#f2c443", w: "#e8c68a",
  1: "#b9ab92", 6: "#d9d3c2", 7: "#f0dcc0", 9: "#e2ac84",
  // the bread and its crust, sugar paste, red fruit and the red shoe, the tip of a tongue
  // ("o" stays the core's: the dark line round every figure and thing)
  T: "#e0a04a", z: "#b87526", p: "#f6e3b4", R: "#c8342f", 5: "#f590a4",
  // the grey-brown wood of the board, far from the bread's gold
  2: "#8f7f68", 3: "#99896f", 4: "#6f6250",
};

// ---- art: one person, facing right (the family's looks, as in Navidad)
const PW = 32, PTOP = 10, HX = 11;
const BODY = { adult: { h: 23, torso: 8 }, child: { h: 19, torso: 5 }, small: { h: 17, torso: 4 } };
const ARM = {
  down: [[5, 12], [5, 14]], fwd: [[6, 12], [7, 14]], chest: [[7, 12], [9, 11]], out: [[8, 11], [11, 11]], low: [[7, 12], [9, 14]],
  carry: [[7, 12], [10, 11]], hold: [[8, 11], [10, 9]], up: [[8, 10], [10, 7]], high: [[9, 9], [12, 4]], lip: [[7, 12], [8, 9]],
  deep: [[8, 13], [11, 15]], point: [[8, 9], [12, 9]], pocket: [[5, 12], [4, 13]], over: [[9, 12], [13, 13]],
  both: [[8, 11], [10, 13]], join: [[8, 12], [8, 11]], near: [[7, 9], [10, 9]], bear: [[8, 12], [11, 14]], bearLow: [[8, 14], [11, 17]], clapA: [[8, 10], [10, 9]], clapB: [[8, 12], [9, 11]], shrug: [[8, 12], [11, 10]],
};
// the other hand: behind, at the forehead (beside the face, never over it), on a second shoulder
const BACK = { down: [[1, 12], [1, 14]], carry: [[4, 13], [7, 12]], point: [[4, 12], [6, 13]], bear: [[5, 11], [11, 10]], bearLow: [[5, 12], [11, 13]] };
const NEAR = {
  brow: [[5, 11], [9, 9], [9, 4], [6, 2]], both: [[0, 11], [-2, 14]], shrug: [[-1, 11], [-4, 7]],
  clapA: [[5, 11], [9, 12]], clapB: [[4, 12], [8, 13]], half: [[1, 12], [2, 12]], join: [[2, 12], [5, 12]], keep: [[1, 12], [2, 13]],
};
const REACH = { adult: 1, child: 0.75, small: 0.55 };
const shorten = (path, k) => path.map(([x, y]) => [x, y > 9 ? Math.round(9 + (y - 9) * k) : y]);
// Rows of letters drawn onto a grid.
const stamp = (g, x, y, rows) => { const [P] = pen(g); rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") P(x + i, y + j, c); })); };

function head(g, o, x0, y0, look) {
  const [P, Hl] = pen(g), X = (x) => x0 + x, Y = (y) => y0 + y, h = look.grey ? "G" : "H";
  const row = (a, b, y, c) => Hl(X(a), X(b), Y(y), c);
  row(1, 6, 0, h); row(0, 7, 1, h); row(0, 7, 2, h); row(2, 7, 2, "s"); P(X(2), Y(2), h);
  for (let y = 3; y <= 5; y++) { row(0, 7, y, "s"); row(0, y < 5 ? 1 : 0, y, h); }
  row(0, 6, 6, "s"); P(X(0), Y(6), "S"); row(1, 5, 7, "s");
  if (o.eyes === "shut" || o.eyes === "smile") { Hl(X(2), X(3), Y(4), "c"); Hl(X(5), X(6), Y(4), "c"); }
  else { P(X(3), Y(4), "k"); P(X(6), Y(4), "k"); }
  if (o.mouth === "o") { P(X(4), Y(6), "m"); P(X(5), Y(6), "m"); P(X(4), Y(7), "m"); P(X(5), Y(7), "m"); }
  else if (o.mouth === "smile") { P(X(3), Y(5), "m"); P(X(4), Y(6), "m"); P(X(5), Y(6), "m"); }
  else { P(X(4), Y(6), "m"); P(X(5), Y(6), "m"); }
  // (the tip of the tongue at the corner of the mouth)
  if (o.mouth === "tongue") P(X(6), Y(6), "5");
  // (a moustache under the nose, a row of skin between it and the eyes)
  if (look.moustache) { row(1, 5, 7, "s"); row(3, 6, 5, "s"); row(3, 6, 6, "H"); if (o.mouth) row(4, 5, 7, "m"); }
  if (look.hair === "bun") { P(X(-1), Y(4), h); P(X(-1), Y(5), h); P(X(-2), Y(5), h); P(X(-1), Y(6), h); }
  if (look.hair === "braid") { for (let y = 5; y <= 10; y++) P(X(-1), Y(y), h); P(X(-1), Y(11), "r"); P(X(-2), Y(10), h); P(X(-2), Y(1), "r"); P(X(-1), Y(1), "r"); P(X(-1), Y(2), "r"); P(X(-2), Y(2), "r"); }
}
function arm(g, x0, y0, from, path, sleeve, short) {
  const [P] = pen(g), pts = [from, ...path], last = pts[pts.length - 1];
  for (let k = 1; k < pts.length; k++) {
    const c = short && k > 1 ? "s" : sleeve;
    line(g, x0 + pts[k - 1][0], y0 + pts[k - 1][1], x0 + pts[k][0], y0 + pts[k][1], c);
    line(g, x0 + pts[k - 1][0], y0 + pts[k - 1][1] + 1, x0 + pts[k][0], y0 + pts[k][1] + 1, c);
  }
  for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) P(x0 + last[0] + dx, y0 + last[1] + dy, "s");
  return [x0 + last[0], y0 + last[1]];
}
// the shoe, the toys and the little things, as rows (also drawn as things)
// a child's shoe from the side: its dark opening, laces, a pale sole, the toe to the right
const SHOE = [".........", ".qqq.....", ".RRRn....", ".RRRRn...", "RRRRRRRR.", "RRRRRRRRR", "666666666"];
const SHOE_LETTER = [".nnnn....", ".nhhn....", ...SHOE.slice(2)];
// a cloth doll: yarn hair, a face, a yellow dress with arms and two legs
const DOLL = [".PPP.", "PsssP", "sksks", "ssmss", ".yny.", "syyys", "yyyyy", ".d.d."];
const JUG = ["..xxxxx", "xxxdddx", "x.xxxxx", "x.pxpxp", ".xxxxxx", "..xxxxx"]; // its handle on the left
// a wooden chair from the side, its back to the left
const CHAIR = ["ll........", "ll........", "lb........", "ll........", "lb........", ...Array(6).fill("ll........"), "llllllllll", "MMMMMMMMMM", ...Array(3).fill(".M......M.")];
const CAR = ["..uuu....", ".uvuvu...", "uuuuuuuuf", "uuuuuuuuu", ".kk...kk.", ".kk...kk."];
const FOLD = ["nnnnn", "hhhhh", "nnnnn"]; // the letter folded, in a hand or on the table
// the tiny baby figure three times its size: a round head, a swaddled body that tapers
const FIG = [".nn..", "n99n.", "n99n.", ".nn..", "nnnn.", "nvnn.", ".nv..", ".nn.."];
const SLICE = ["pTTRT.", "zTTTTz", ".7777."]; // a slice: crust and strips, its cut side pale
const BROKEN = ["pT.TR", "zT.Tz", "77.77"]; // the slice in its two halves, in one hand
const HALF = ["pTR", "zTT", "777"], FOUND = ["pTR", "znn", "zn7"]; // FOUND: something white in the cut side
// what a hand holds, at (x, y) the hand's top left
function held(g, x, y, o) {
  const [P, Hl, V] = pen(g), k = o.hold;
  if (k === "shoe") stamp(g, x - 7, y - 4, mirror(SHOE)); // (the toe to her: she turns it round on the sill)
  if (k === "straw") { for (const [dx, dy] of [[-1, -2], [0, -1], [1, -3], [2, -1], [3, -2], [1, -1]]) P(x + dx, y + dy, "f"); Hl(x - 1, x + 3, y, "y"); }
  if (k === "letter") stamp(g, x - 1, y - 3, FOLD);
  if (k === "car") stamp(g, x - 7, y - 2, CAR);
  if (k === "doll") { stamp(g, x - 3, y - 3, DOLL); stamp(g, x - 4, y + 2, ["ss", "ss"]); } // (at the chest, under the chin, an arm round it)
  if (k === "pencil") stamp(g, x - 1, y - 2, ["f....", ".f...", "..f..", "...7."]);
  if (k === "jug") stamp(g, x - 3, y - 3, JUG);
  if (k === "chair") stamp(g, x - 1, y - 7, CHAIR);
  if (k === "broken") stamp(g, x - 1, y - 2, BROKEN);
  if (k === "slice") stamp(g, x - 2, y - 2, SLICE);
  if (k === "halves") stamp(g, x - 1, y - 2, o.found ? FOUND : HALF);
  if (k === "fig") stamp(g, x - 1, y - 8, FIG);
  if (k === "cup") stamp(g, x - 1, y - 2, ["nbbn", "nnnn", "IIII"]);
}
// o: look, and the pose
function person(o) {
  const look = o.look, kind = look.kind, B = BODY[kind], pj = o.pj && look.pj, [C, D] = pj ? look.pj : look.c;
  const rows = PTOP + B.h, g = grid(PW, rows), [P, Hl, V] = pen(g);
  const low = o.crouch || o.sit, legRows = B.h - 8 - B.torso, dy = o.chair ? 1 : low ? Math.max(1, legRows - 2) : 0;
  const x0 = HX + (o.lean || 0), y0 = PTOP + dy;
  const X = (x) => x0 + x, Y = (y) => y0 + y, wide = kind === "adult" ? [1, 6] : [1, 5];
  const bot = 7 + B.torso, footY = rows - 1, short = o.hot && !pj;
  arm(g, x0, y0, [2, 9], shorten(BACK[o.bk || "down"], REACH[kind]), D, short);
  const skirt = look.skirt && !pj, leg = skirt ? "s" : pj ? C : "j", shoe = pj ? "a" : "k";
  if (o.chair) { // on a chair: the thighs level, the shins down, or both legs held straight out, level with the seat
    const seat = PTOP + dy + bot;
    for (const r of [0, 1]) Hl(HX + 2, HX + 9, seat + r, skirt ? "q" : leg);
    if (o.feet) { for (const r of [0, 1]) Hl(HX + 10, HX + 14, seat + r, skirt ? "s" : leg); for (const r of [0, 1, 2]) Hl(HX + 15, HX + 16, seat + r, shoe); }
    else { for (let y = seat + 2; y < footY; y++) Hl(HX + 8, HX + 9, y, skirt ? "s" : leg); Hl(HX + 8, HX + 11, footY, shoe); }
  } else if (o.sit) {
    for (let r = 2; r >= 1; r--) Hl(HX + 2, HX + 10, footY - r, skirt ? "q" : leg);
    Hl(HX + 10, HX + 11, footY - 1, shoe); Hl(HX + 9, HX + 11, footY, shoe);
  } else if (o.crouch) {
    Hl(HX + 1, HX + 7, footY - 2, skirt ? "q" : leg); Hl(HX + 4, HX + 7, footY - 1, leg); Hl(HX + 1, HX + 3, footY, shoe); Hl(HX + 5, HX + 8, footY, shoe);
  } else {
    const [a, b] = o.legs || [0, 0], n = footY - (PTOP + bot + 1);
    for (let i = 0; i < n; i++) { const y = PTOP + bot + 1 + i, t = n > 1 ? i / (n - 1) : 1; Hl(HX + 2 + Math.round(a * t), HX + 3 + Math.round(a * t), y, leg); Hl(HX + 4 + Math.round(b * t), HX + 5 + Math.round(b * t), y, leg); }
    Hl(HX + 1 + a, HX + 3 + a, footY, shoe); Hl(HX + 4 + b, HX + 6 + b, footY, shoe);
  }
  for (let y = 8; y <= bot; y++) { Hl(X(wide[0]), X(wide[1]), Y(y), C); P(X(wide[0]), Y(y), D); }
  if (skirt) for (let y = bot + 1; y <= bot + (kind === "adult" ? 4 : 2) && Y(y) < footY - (low ? 2 : 0); y++) { const s = y - bot > 2 ? 1 : 0; Hl(X(wide[0] - s), X(wide[1] + s), Y(y), "q"); }
  else if (!low) Hl(X(wide[0]), X(wide[1]), Y(bot), pj ? D : "t");
  // pyjamas: a dotted cloth with a buttoned front; a day's clothes: a collar
  if (pj) { for (const [x, y] of [[2, 9], [4, 11], [2, 12]]) if (y < bot) P(X(x), Y(y), "n"); P(X(4), Y(8), "n"); P(X(4), Y(9), D); if (!low) { P(HX + 2, footY - 3, "n"); P(HX + 5, footY - 2, "n"); } }
  else if (!look.shawl) { P(X(3), Y(8), "n"); P(X(5), Y(8), "n"); P(X(4), Y(9), "n"); }
  if (look.shawl) { Hl(X(0), X(7), Y(8), "1"); Hl(X(0), X(7), Y(9), "1"); Hl(X(1), X(4), Y(10), "1"); Hl(X(0), X(2), Y(11), "1"); P(X(0), Y(12), "1"); P(X(1), Y(12), "6"); P(X(3), Y(11), "6"); }
  // (in the cold a plain blanket round the shoulders, over the pyjamas)
  if (o.blanket && pj) for (let y = 8; y <= bot + 1 && Y(y) < footY - 1; y++) { Hl(X(wide[0] - 1), X(y < 10 ? wide[1] : wide[0] + 2), Y(y), "O"); P(X(wide[0] - 1), Y(y), "F"); }
  // (o.back: the head alone is turned to the other side)
  const hx = x0 + (o.head || 0), skull = o.back ? grid(PW, rows) : g;
  head(skull, o, hx, y0 + (o.nodHead || 0), look);
  if (o.back) skull.forEach((r, y) => r.forEach((c, x) => { if (c !== ".") P(2 * hx + 7 - x, y, c); }));
  if (o.f === "none") return out(g);
  const h = arm(g, x0, y0, [5, 9], shorten(ARM[o.f || "down"], REACH[kind]), D, short);
  held(g, h[0], h[1], o);
  if (o.near) {
    const k = arm(g, x0, y0, [2, 9], shorten(NEAR[o.near], REACH[kind]), D, short);
    if (o.hold === "halves") held(g, k[0], k[1], o);
    if (o.nearHold) held(g, k[0], k[1], { hold: o.nearHold });
    if (o.near === "brow") { Hl(k[0], k[0] + 1, k[1] + 2, "c"); V(k[0] - 1, k[1], k[1] + 1, "c"); } // (the hand's edge against the face)
  }
  return out(g);
}
// where a pose's front hand is, from the figure's middle (px, ahead) and above its feet
function handOf(kind, o = {}) {
  const B = BODY[kind], dy = o.crouch || o.sit ? Math.max(1, B.h - 8 - B.torso - 2) : 0, p = shorten(ARM[o.f || "down"], REACH[kind]), [lx, ly] = p[p.length - 1];
  return [(HX + (o.lean || 0) + lx + 1 - 15) * 2, (PTOP + B.h - (PTOP + dy + ly + 1)) * 2];
}

// ---- the people
const PEOPLE = {
  girl: { kind: "child", c: ["A", "B"], pj: ["Y", "Z"], hair: "braid", skirt: true },
  brother: { kind: "small", c: ["C", "D"], pj: ["K", "L"] },
  mother: { kind: "adult", c: ["E", "F"], hair: "bun", skirt: true },
  grandma: { kind: "adult", c: ["I", "J"], hair: "bun", skirt: true, grey: true, shawl: true },
  father: { kind: "adult", c: ["M", "N"] },
  uncle: { kind: "adult", c: ["P", "Q"], moustache: true },
};
const POSES = {
  stand: {}, smile: { mouth: "smile" }, laugh: { mouth: "smile", eyes: "smile", head: -1, nodHead: -1 },
  free: { f: "none" }, freeSmile: { f: "none", mouth: "smile" }, freeDown: { f: "none", nodHead: 2, head: 1 }, freeTongue: { f: "none", mouth: "tongue", nodHead: 1, head: 1 },
  pocket: { f: "pocket", nodHead: 2 }, shoe: { f: "carry", bk: "carry", hold: "shoe" }, letter: { f: "hold", hold: "letter" },
  straw: { f: "up", hold: "straw" }, openHand: { f: "out", nodHead: 2, head: 1 }, open: { f: "out" },
  glass: { head: 2, nodHead: -1, lean: 2, mouth: "o" }, glassL: { head: -2 }, turn: { head: 2 }, lookUp: { nodHead: -1, head: 1, mouth: "o" },
  both: { f: "both", near: "both", mouth: "smile" }, point: { f: "point", mouth: "smile" }, pointDown: { f: "over", nodHead: 2, lean: 2 }, pointWalk: { f: "point", bk: "point", mouth: "smile" },
  over: { f: "over", lean: 3, nodHead: 1, mouth: "smile" }, reach: { f: "out", lean: 2 },
  carry: { f: "carry", bk: "carry" }, car: { f: "carry", bk: "carry", hold: "car" }, sitDoll: { sit: 1, f: "chest", hold: "doll", mouth: "smile" }, sitCar: { sit: 1, f: "low", hold: "car", mouth: "smile" },
  oh: { mouth: "o", head: 1 }, doll: { f: "chest", hold: "doll", mouth: "smile" }, dollL: { f: "chest", hold: "doll", head: 1, nodHead: -1 }, dollR: { f: "chest", hold: "doll", back: 1, nodHead: -1 },
  sit: { sit: 1, f: "low" }, sitSmile: { sit: 1, f: "low", mouth: "smile" }, pencil: { f: "hold", hold: "pencil" }, sitPencil: { sit: 1, f: "hold", hold: "pencil" }, sitLetter: { sit: 1, f: "hold", hold: "letter" }, sitPocket: { sit: 1, f: "pocket", nodHead: 2 }, sitWrite: { sit: 1, f: "none", mouth: "tongue", nodHead: 1, head: 1 }, sitCup: { sit: 1, f: "chest", hold: "cup" },
  feetUp: { chair: 1, feet: 1, f: "low", mouth: "o", nodHead: -1 }, chair: { chair: 1, f: "low", mouth: "smile" }, chairWalk: { f: "carry", bk: "carry", hold: "chair" }, jug: { f: "both", bk: "carry", hold: "jug", mouth: "smile" },
  // (on the floor, an arm free; with the doll in the other)
  sitFree: { sit: 1, f: "none", mouth: "smile" }, sitDollFree: { sit: 1, f: "none", near: "keep", nearHold: "doll", mouth: "smile" },
  crouch: { crouch: 1, f: "deep" }, crouchFree: { crouch: 1, f: "none" },
  slice: { f: "hold", hold: "slice" }, look: { f: "hold", hold: "slice", nodHead: 2, head: 1 },
  // (a slice kept in the other hand while this one is busy; "two": a slice in each)
  freeS: { f: "none", near: "keep", nearHold: "slice", mouth: "smile" }, smileS: { f: "hold", hold: "slice", mouth: "smile" }, laughS: { f: "hold", hold: "slice", mouth: "smile", eyes: "smile", head: -1, nodHead: -1 }, pointS: { f: "point", near: "keep", nearHold: "slice", mouth: "smile" }, // (the brother's: close to him, off the table)
  heldS: { near: "keep", nearHold: "broken", mouth: "smile" }, heldLaugh: { near: "keep", nearHold: "broken", mouth: "smile", eyes: "smile", head: -1, nodHead: -1 }, two: { f: "hold", hold: "broken", near: "keep", nearHold: "slice", mouth: "smile" },
  join: { f: "join", near: "join", hold: "halves", nodHead: 2 }, halves: { f: "hold", near: "half", hold: "halves", nodHead: 2 }, halvesUp: { f: "hold", near: "half", hold: "halves", mouth: "o", nodHead: -1 }, found: { f: "hold", near: "half", hold: "halves", found: 1, mouth: "o", nodHead: 1, head: 1 },
  bear: { f: "bear", bk: "bear" }, bearLow: { f: "bearLow", bk: "bearLow" }, pointNear: { f: "near", mouth: "smile" }, sip: { f: "lip", hold: "cup" },
  figS: { f: "high", hold: "fig", mouth: "o", near: "keep", nearHold: "broken" }, fig: { f: "high", hold: "fig", mouth: "o" }, figBrow: { f: "high", hold: "fig", near: "brow", eyes: "shut", nodHead: 1 }, figShrug: { f: "high", hold: "fig", near: "shrug", mouth: "smile", eyes: "smile", head: -1, nodHead: -1 },
  clapA: { f: "clapA", near: "clapA", mouth: "smile" }, clapB: { f: "clapB", near: "clapB", mouth: "smile" },
  figLow: { f: "out", hold: "fig", mouth: "smile" },
};
const WALKS = ["stand", "smile", "free", "shoe", "straw", "carry", "car", "doll", "pointWalk", "fig", "bear", "freeSmile", "smileS", "heldS", "two", "jug", "chairWalk"];
const LEGS = [[-1, 1], [0, 0]];
const NAMES = Object.keys(POSES).flatMap((n) => (WALKS.includes(n) ? [n, `${n}.w`, `${n}.w2`] : [n]));
const frameOpts = (name) => { const [n, w] = name.split("."); return w ? { ...POSES[n], legs: LEGS[w === "w" ? 0 : 1] } : POSES[n]; };
// what a person wears: day clothes (short sleeves in the heat), pyjamas, a blanket over them
const WEARS = { plain: {}, hot: { hot: 1 }, pj: { pj: 1 }, wrap: { pj: 1, blanket: 1 } };
const KIDS = ["girl", "brother"];
const personDef = (who, wear) => ({ frames: NAMES.map((n) => person({ ...frameOpts(n), ...WEARS[wear], look: PEOPLE[who] })), pal: RY_PAL });

// ---- the dog: short-haired, brown, curled on the floor facing right
function dog(o) {
  const g = grid(20, 12), [P, Hl] = pen(g);
  Hl(4, 10, 5, "l"); Hl(3, 11, 6, "l"); Hl(2, 11, 7, "l"); Hl(2, 11, 8, "l"); Hl(2, 12, 9, "l"); Hl(3, 12, 10, "b");
  Hl(13, 16, 5, "l"); Hl(12, 17, 6, "l"); Hl(12, 17, 7, "l"); Hl(12, 19, 8, "l"); Hl(12, 19, 9, "l");
  // (an ear: hanging, or lifted)
  if (o.up) { P(12, 1, "a"); Hl(11, 12, 2, "a"); Hl(11, 13, 3, "a"); Hl(11, 13, 4, "a"); Hl(12, 13, 5, "a"); }
  else { Hl(11, 13, 5, "a"); Hl(11, 12, 6, "a"); Hl(11, 12, 7, "a"); P(11, 8, "a"); }
  Hl(15, 16, 7, "k"); P(19, 8, "k"); P(18, 8, "k");
  Hl(12, 18, 11, "l"); Hl(12, 18, 10, "b"); Hl(1, 9, 11, "a"); P(1, 10, "a"); P(1, 9, "a");
  return out(g);
}

// on its feet, two steps
function dogWalks(k) {
  const g = grid(20, 12), [P, Hl, V] = pen(g);
  Hl(13, 17, 1, "l"); Hl(13, 18, 2, "l"); Hl(13, 19, 3, "l"); Hl(13, 19, 4, "l"); Hl(12, 15, 5, "l"); V(12, 1, 4, "a"); V(13, 2, 4, "a");
  P(16, 2, "k"); P(19, 3, "k"); P(1, 2, "l"); P(1, 3, "l"); P(2, 4, "l");
  for (let y = 4; y <= 7; y++) Hl(3, 13, y, y === 7 ? "b" : "l");
  for (const x of k ? [3, 6, 10, 13] : [4, 5, 11, 12]) V(x, 8, 11, x % 2 ? "l" : "b");
  return out(g);
}

// curled up small, its nose at its tail: under the table at night
const CURL = ["....lllll.....", "..llllllaal...", ".lllllllaalll.", "llllllllalkkl.", "llllllllllllll", "blllllllllllkk", "bbaaaaaallllb.", ".bbbaaaaaabb.."];

// ---- the rosca, seen from slightly above: a wide low oval ring of golden
// bread, its hole, red, green and pale strips; w art px long, 7 rows, the
// dark wood of its board round it (painted without a line of its own: the
// board is seen through the hole and the gaps). gaps: slices cut from the front (each a place along it, 0..1),
// the crumb pale at both sides; third: only the last third is left
const INSET = [null, 5, 1, 0, 1, 4], GAP = 1; // how far each row's end is from the ring's; half a gap
const cutAt = (w, f) => Math.round(f * (w - 1));
function roscaArt(w, gaps, third) {
  const g = grid(w, 7), [P] = pen(g), from = third ? Math.round(w * 0.6) : 0, cuts = gaps.map((f) => cutAt(w, f)), SIDE = Math.round(w * 0.24);
  const hole = (x, y) => (y === 2 || y === 3) && x >= SIDE + (y === 2 ? 1 : 0) && x < w - SIDE - (y === 2 ? 1 : 0);
  const gap = (x, y) => y >= 4 && cuts.some((c) => Math.abs(x - c) <= GAP);
  const oval = (x, y) => y >= 1 && y <= 5 && x >= INSET[y] && x < w - INSET[y];
  const bread = (x, y) => x >= from && oval(x, y) && !hole(x, y) && !gap(x, y);
  for (let y = 0; y < 7; y++) for (let x = from; x < w; x++) {
    if (bread(x, y)) {
      const face = y >= 4 && cuts.some((c) => Math.abs(x - c) === GAP + 1), end = third && x === from, s = (x + (y > 3 ? 4 : 0)) % 14;
      P(x, y, face || end ? "7" : y === 5 ? "z" : s < 2 ? "R" : s >= 4 && s < 6 ? "p" : s >= 7 && s < 9 ? "e" : s >= 11 && s < 13 ? "p" : "T");
    }
  }
  return out(g);
}
// its board: an oval plate of wood; hands: carried, two hands at either end
function boardArt(w, hands) {
  const g = grid(w, 8), [P, Hl] = pen(g), ins = [5, 2, 1, 0, 0, 1, 2, 5];
  ins.forEach((i, y) => { Hl(i, w - 1 - i, y, y === 6 ? "4" : y === 2 || y === 4 ? "3" : "2"); });
  const wood = g.map((r) => r.slice()), on = (x, y) => wood[y] && wood[y][x] !== undefined && wood[y][x] !== ".";
  for (let y = 0; y < 8; y++) for (let x = 0; x < w; x++) if (on(x, y) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([i, j]) => !on(x + i, y + j))) P(x, y, "o");
  if (hands) for (const y of [1, 5]) for (const x of [2, w - 4]) { Hl(x, x + 1, y, "s"); Hl(x, x + 1, y + 1, "S"); }
  return out(g);
}
// the gaps along the ring, in the order they are cut (full: father, girl, grandmother, uncle)
const CUTS = { full: [0.16, 0.38, 0.66, 0.85], mid: [0.4, 0.75], narrow: [0.28, 0.72], tiny: [0.33, 0.67] };
const RING_W = { full: 42, mid: 28, narrow: 24, tiny: 18 };
const RIM = 4; // the board's edge round the ring, px at each end
const ringDef = (size) => {
  const w = RING_W[size], cuts = CUTS[size];
  return { frames: [...Array(cuts.length + 1).keys()].map((n) => roscaArt(w, cuts.slice(0, n))).concat([roscaArt(w, [], true)]), pal: RY_PAL, ring: false };
};
const boardDef = (size) => ({ frames: [boardArt(RING_W[size] + RIM), boardArt(RING_W[size] + RIM, true)], pal: RY_PAL, ring: false });

// ---- a curtain's sway: its hem goes k px aside (the wind goes one way for both)
const curtainArt = (k) => Array.from({ length: 16 }, (_, y) => { const d = Math.round((k * y * y) / 225), r = y % 3 === 2 ? "AABA" : "AAAB"; return ".".repeat(d) + r + ".".repeat(5 - d); });
// ---- an open wing of the window (its hinge on the right): taller where it comes nearer
const WING = Array.from({ length: 19 }, (_, y) => Array.from({ length: 7 }, (__, x) => { const t = Math.floor(x / 3), b = 18 - Math.floor(x / 2); return y < t || y > b ? "." : y === t || y === b || x === 0 || x === 6 || y === 9 ? "b" : (x + y) % 9 === 3 ? "n" : "g"; }).join(""));

// ---- the nacimiento of the family's Navidad, the figure in its manger
const NAT_W = 46, NAT_H = 30, MANGER_X = 18, LAID = 7;
const DONKEY = [".hh......", "..hhj....", "...jhhh..", "..jhhkhh.", ".jhhhhh66", "hhhhh..66", "hhhhh....", "hhhhh....", ".h.hh....", ".j..j...."];
const OX = ["..w..w...", "..wxxw...", ".xxxxxx..", "xkxxxxxx.", "77xxxxxxx", "77.xxxxxx", "...xxxxxx", "...x.x.xx", "...d.d.d."];
const SHEEP = [".nnn.a.", "nnnna77", "nnnn7k7", "6nn6.77", "H..H..."];
const HERDS = [
  [".nnn..", "nnnn.t", "nssk.t", ".sss.t", ".PPPPs", "PPPPPt", "PQPPPt", "PQPPPt", "PQPPPt", "PQPPPt", ".j.j.t"],
  [".HHH.", "HHsss", "Hsskt", ".ssst", ".xxxs", "bxxxt", "bxxxt", "bxxxt", ".j.jt"],
  ["..xxx.", "t.xxxx", "t.kssx", "t.sss.", "sEEEE.", "tEEEEE", "tEEEFE", "tEEEFE", "tEEEFE", "tEEEFE", "t.j.j."],
];
const BABY = [".dd..nnnnn...", "dd99.nnnnnnn.", "d999vnnvnnnnn", "d999vnnnvnnnn", ".99.vnnnnvnv.", ".....vvvvv..."];
function nativityArt() {
  const g = grid(NAT_W, NAT_H), [P, Hl, V] = pen(g);
  for (let y = 7; y <= 19; y++) { const w = Math.min(12, (y - 5) * 3); Hl(24 - w, 24 + w, y, "H"); }
  for (let k = 0; k <= 4; k++) { Hl(24 - 3 * k - 2, 24 - 3 * k + 1, 6 + k, "b"); Hl(24 + 3 * k - 1, 24 + 3 * k + 2, 6 + k, "b"); }
  Hl(23, 25, 5, "a");
  for (const x of [12, 36]) V(x, 11, 19, "b");
  P(24, 0, "f"); Hl(23, 25, 1, "f"); Hl(21, 27, 2, "f"); Hl(23, 25, 3, "f"); P(22, 4, "f"); P(26, 4, "f"); P(24, 2, "y");
  for (let y = 20; y <= 24; y++) for (let x = 0; x < NAT_W; x++) P(x, y, (x * 3 + y * 5) % 7 < 2 ? "e" : y > 23 ? "L" : "K");
  for (let x = 2; x < NAT_W; x += 5) P(x, 19, "e");
  Hl(0, NAT_W - 1, 25, "l"); Hl(0, NAT_W - 1, 26, "b");
  for (let y = 27; y <= 29; y++) for (let x = 0; x < NAT_W; x++) P(x, y, x % 9 === 5 && y > 27 ? "1" : "7");
  stamp(g, 19, 10, [".uuu.", "uusss", "uusss", "uuuuu", "uuuuu", "uuuuu", "uuuuu", "uuuuu", "uuuuu", "uuuuu"]);
  stamp(g, 26, 9, [".ddd.", "sssdd", "sssdd", "dddMM", "MMMMM", "MMMMM", "MMMMM", "MMMMM", "MMMMM", "MMMMM", "MMMMM"]);
  stamp(g, 9, 10, DONKEY); stamp(g, 32, 11, OX);
  stamp(g, 0, 9, HERDS[0]); stamp(g, 5, 15, HERDS[1]); stamp(g, 40, 9, HERDS[2]);
  stamp(g, 10, 20, SHEEP); stamp(g, 33, 20, SHEEP.map((r) => [...r].reverse().join("")));
  Hl(20, 28, 20, "y"); Hl(18, 30, 21, "y"); Hl(17, 31, 22, "y"); Hl(17, 31, 23, "b"); Hl(18, 30, 24, "a");
  for (const [x, y] of [[17, 21], [31, 21], [22, 19], [27, 19], [19, 20]]) P(x, y, "y");
  stamp(g, MANGER_X, 16, BABY); // (the figure has lain here since the night of the 24th)
  return out(g);
}

// ---- the things
const WISPS = ["f....y...", ".ff...yy.", "...f...yf"];
const STRAW = ["..f..y..", ".y.fy.f.", "fyyfyyyf"];
const THING_ART = {
  shoe: [SHOE, mirror(SHOE), SHOE_LETTER],
  straw: [STRAW], wisps: [WISPS], blade: [["..f", ".y.", "f.."]],
  top: [["...a...", "...a...", ".xxxxx.", "xuuxuux", ".lllll.", "..xxx..", "...a..."], ["...a...", "...a...", ".xxxxx.", "uxuuxuu", ".lllll.", "..xxx..", "...a..."]],
  doll: [DOLL], car: [CAR, mirror(CAR)], ball: [[".rrrry.", "rnnrryy", "rnrryyr", "rrryyrr", "rryyrrr", "ryyrrrr", ".yrrrr."]],
  // the letter: blank, lines of scribble, a ball, two balls, folded
  paper: [
    Array(6).fill("n".repeat(16)),
    ["nnnnnnnnnnnnnnnn", "nhnhhnhnnnnnnnnn", "nnnnnnnnnnnnnnnn", "nhhnhnhnnnnnnnnn", "nnnnnnnnnnnnnnnn", "nnnnnnnnnnnnnnnn"],
    ["nnnnnnnnnnnnnnnn", "nhnhhnhnnrrnnnnn", "nnnnnnnnrnnrnnnn", "nhhnhnhnrnnrnnnn", "nnnnnnnnnrrnnnnn", "nnnnnnnnnnnnnnnn"],
    ["nnnnnnnnnnnnnnnn", "nhnhhnhnnrrnnnnn", "nnnnnnnnrnnrnnun", "nhhnhnhnrnnrnuvu", "nnnnnnnnnrrnnnun", "nnnnnnnnnnnnnnnn"],
    ["................", "................", "................", ...FOLD.map((r) => `.....${r}......`)],
  ],
  fold: [FOLD],
  chair: [CHAIR, mirror(CHAIR)],
  // (the pencil: writing, and lying flat)
  pencil: [["f....", ".f...", "..f..", "...7."], [".....", ".....", ".....", "ffff7"]], slice: [SLICE], broken: [BROKEN],
  // the knife: down into the bread, and across with its handle to the left or the right
  knife: [["..........", "....aa....", "....aa....", "....vv....", "....nn....", "....nn....", "....n....."], ["..........", "..........", "..........", "..........", "..........", "aaaavvnnnn", "....nnnnn."], ["..........", "..........", "..........", "..........", "..........", "nnnnvvaaaa", ".nnnnn...."]],
  speck: [["n9", "nn", "n."]],
  // (the cup full, and nearly empty)
  cup: [["nbbn.", "nnnnn", "IIII."], ["nhhn.", "nnnnn", "IIII."]],
  jug: [JUG, ["..xxx..", "xxxxxxx", "x.pxpxd", ".xxxxxd", "..xxxx.", "......."]],
  pour: [["b.", "b.", "b.", "b.", "b.", "b."]],
  water: [["nvn", "ggg", "gng", "ggg"]], crumbcup: [["nhhn.", "nnnnn", "IIII."]],
  // (camel, horse and elephant, a point of a rider on each: screen pixels)
  rider: [[
    "..w......w.....w....",
    ".ww..w...w.w.wwwww..",
    "wwwwww.wwwww.wwwwww.",
    ".wwww...www..wwww.ww",
    ".w..w...w.w..w..w..w",
    ".w..w...w.w..w..w...",
  ]],
  curtain: [0, 1, 2, 4].map(curtainArt), wing: [WING, mirror(WING)],
};
const things = {
  ...Object.fromEntries(Object.entries(THING_ART).map(([k, f]) => [k, { frames: f.map((r) => (["wisps", "blade", "pour", "rider"].includes(k) ? r : out(r.map((x) => [...x.padEnd(Math.max(...r.map((y) => y.length)), ".")])))), pal: RY_PAL, ring: !["wisps", "blade", "pour", "rider"].includes(k), ...(k === "rider" ? { scale: 1 } : {}) }])),
  ...Object.fromEntries(Object.keys(RING_W).flatMap((k) => [[`rosca_${k}`, ringDef(k)], [`board_${k}`, boardDef(k)]])),
  nativity: { frames: [nativityArt()], pal: RY_PAL },
  dog: { frames: [dog({}), dog({ up: 1 }), dogWalks(0), dogWalks(1)], pal: RY_PAL }, curl: { frames: [CURL], pal: RY_PAL },
};
const THINGS = lazyArt(things);
const people = {}; // painted on first use, by person and wear
for (const who of Object.keys(PEOPLE)) for (const wear of Object.keys(WEARS)) {
  if ((wear === "pj" || wear === "wrap") && !KIDS.includes(who)) continue;
  people[`${who}-${wear}`] = lazyArt({ [who]: personDef(who, wear) });
}
const ART = { ...things, ...Object.fromEntries(Object.keys(people).map((k) => { const [who, wear] = k.split("-"); return [k, personDef(who, wear)]; })) };

// ---- the story's choices (pure; unit-tested)
const LEAD = [["turn", ["sill"]], ["turn", ["sill"]], ["turn", ["letter"]], ["turn", ["letter"]], ["turn", ["shoe"]], ["then", ["shoe", "sill"]]];
const DAY = [["turn", ["sill"]], ["turn", ["toys"]], ["turn", ["toys", "play"]], ["turn", ["rosca", "play"]], ["turn", ["rosca"]], ["turn", ["crumbs"]]];
const slotOf = (ctx) => (ctx.part === "lead" ? LEAD : DAY)[cell(ctx)];
const sceneOf = (ctx) => slotOf(ctx)[1];
// which scene goes on from where the last one ended, in the same room; before
// any other the whole room fades out, and the next is told from its start
const GOES_ON = { sill: ["sill"], shoe: ["sill"], letter: ["letter"], toys: ["play"], rosca: ["play"], crumbs: ["crumbs"] };
const goesOn = (last, next) => (GOES_ON[last] || []).includes(next);
const pickScene = (ctx, n) => { const [kind, list] = slotOf(ctx); return list[kind === "then" ? Math.min(n, list.length - 1) : n % list.length]; };
// what lies on the sill as a scene begins: nothing, the shoe with its letter and
// straw, or the toys round the shoe with three wisps
function sillOf(ctx, scene) {
  if (ctx.part === "lead") return scene !== "shoe" && scene !== "letter" && ["dusk", "night"].includes(ctx.phase) && !(ctx.phase === "night" && ctx.rising === true) ? "shoe" : "empty";
  return ctx.phase === "night" && ctx.rising === true ? "shoe" : "toys";
}
function planOf(ctx) {
  const f = ctx.family, t = ctx.temperature;
  const storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, snow = f === "snow";
  const wind = !rain && (windOf(ctx) >= 2 || /windy/.test(ctx.condition || ""));
  const cold = t != null ? t < 4 : ctx.band === "freezing", hot = t != null ? t >= 26 : ctx.band === "hot";
  return { lead: ctx.part === "lead", phase: ctx.phase, rain, storm, snow, wind, fog: f === "fog", clear: f === "clear", cold, hot, cloudy: f === "cloud" };
}
const wearFor = (P, who, scene) => (KIDS.includes(who) && (scene === "shoe" || (["sill", "toys", "play"].includes(scene) && !["afternoon", "dusk"].includes(P.phase))) ? (P.cold ? "wrap" : "pj") : P.hot ? "hot" : "plain");

// ---- the stage's places, from its width
// The table is seen from slightly above: a cloth DEPTH px deep behind its
// front edge, FRONT px over the floor. Who is behind it stands FAR px up the
// picture, at the back of the floor; BACKROW: what stands further back on it.
const FULL = 330, MID = 250, SLIM = 200, LEAST = 170, ROOM = 96;
const FRONT = 12, DEPTH = 18, FAR = 13, ON = FRONT + 1, BACKROW = FRONT + 7, NIGHT_FRONT = 22;
function placesOf(W, corner) {
  const size = W >= FULL ? "full" : W >= MID ? "mid" : "narrow", ringName = W < SLIM ? "tiny" : size;
  // (the children's corner on a card of its own: the window in the middle, no table)
  const win = corner ? Math.min(W - 52, Math.round(W / 2) + 12) : W - 52, sill = [win - 44, win + 44];
  const nat = W >= 370 && !corner ? 0 : null;
  const r = win - 46, l = nat != null ? Math.max(108, r - 196) : size === "full" ? r - 196 : size === "mid" ? Math.max(18, r - 160) : W < SLIM ? 4 : Math.max(18, r - 130);
  const order = size === "full" ? ["father", "girl", "mother", "grandma", "uncle", "brother"] : size === "mid" ? ["mother", "girl", "uncle", "brother"] : ["girl", "uncle"];
  // from left to right on the table: a cup, the knife, the ring on its board,
  // a place where the knife is laid down after the last cut, the uncle's cup,
  // and by itself at the free end the place of the figure. (A narrow card has
  // no cups: the knife lies on the board's right from the start.)
  const ringW = RING_W[ringName] * 2, half = ringW / 2 + RIM, slim = size === "narrow";
  const ring = l + (slim ? (ringName === "tiny" ? 1 : 2) : 28) + half, past = ring + half;
  const cups = slim ? [] : [l + 9, past + 17], knife = [slim ? past + (ringName === "tiny" ? 5 : 6) : l + 21, past + (ringName === "narrow" ? 6 : 5)];
  const edge = r - (ringName === "tiny" ? 5 : slim ? 7 : size === "mid" ? 8 : 9);
  const uncle = slim ? past + 9 : cups[1] + 14, seats = { uncle };
  if (size === "full") Object.assign(seats, { father: l + 24, girl: l + 55, mother: l + 85, grandma: l + 115, brother: r + 12 });
  else if (size === "mid") Object.assign(seats, { mother: l + 24, girl: l + 62, brother: r + 12 });
  else seats.girl = l + 15;
  return { size, ringName, W, win, sill, nat, l, r, seats, order, ring, ringW, half, edge, cups, knife, jug: past + 20 };
}
// the glasses of water of a hot day: two by each cup, further back on the cloth
const glassesOf = (Q) => Q.cups.flatMap((x) => [x - 4, x + 4]);

// ---- the room: one drawing, W px wide, everything standing on its bottom edge
const SET_H = 96, SILL = 18, FLOOR = 14;
const box = (x, y, w, h, style) => `<div style="position:absolute;left:${Math.round(x)}px;bottom:${Math.round(y)}px;width:${Math.round(w)}px;height:${Math.round(h)}px;box-sizing:border-box;${style}"></div>`;
const tag = (h, name) => h.replace("></div>", ` data-nv="${name}"></div>`);
const pic = (sp, f, cx, y, attrs = "", flip = false) => frameHtml(sp, f, 0, 0, { attrs, flip, style: `left:${Math.round(cx - sp.w / 2)}px;top:auto;bottom:${Math.round(y)}px` });
const SKY = { night: "#1d2a55", dawn: "linear-gradient(#8a86c0,#f4b58a)", morning: "#a8d4f4", afternoon: "#8cc4ee", dusk: "linear-gradient(#57528e,#f09a6a)" };
const skyOf = (D) => (D.fog ? "#e6eaed" : D.rain ? "#68768f" : D.snow ? "#aab6c8" : D.cloudy ? (D.phase === "night" ? "#333d58" : "#b9c2cf") : SKY[D.phase] || SKY.afternoon);
const GLASS = { w: 56, y: SILL, h: 34 }, RIDGE = 12; // RIDGE: the far skyline over the window's foot
const FRAME = "#7a4f2c";
function windowHtml(x, D) {
  const { w, y, h: gh } = GLASS, l = x - w / 2;
  let h = tag(box(l, y, w, gh, `background:${skyOf(D)};border:3px solid ${FRAME}`), "window");
  const dot = (dx, dy, s, c) => box(l + dx, y + dy, s, s, `background:${c};border-radius:${s}px`);
  if (D.clear && D.phase === "night") h += dot(8, 24, 3, "#fff") + dot(38, 22, 2, "#fff") + dot(46, 26, 2, "#fff4b0") + dot(20, 21, 2, "#fff");
  if (D.clear && D.phase !== "night") h += dot(38, 21, 9, "#ffd23a");
  // (the far skyline the riders cross: one level line)
  if (!D.fog) h += tag(box(l + 3, y + 3, w - 6, RIDGE, `background:${D.snow ? "#dfe6f2" : D.phase === "night" ? "#0f1732" : "#56766b"}`), "ridge");
  if (D.rain) for (const [dx, dy] of [[6, 22], [14, 8], [34, 7], [49, 11], [29, 21]]) h += tag(box(l + dx, y + dy, 2, 6, "background:#dcebff"), "rain");
  // (snow on the outer sill: outside, at the foot of the panes, higher in their corners)
  if (D.snow) h += tag(box(l + 3, y + 3, w - 6, 4, "background:#fff;border-top:1px solid #b9c8de"), "sillsnow") + box(l + 3, y + 3, 11, 10, "background:#fff;border-radius:0 100% 0 0") + box(l + w - 14, y + 3, 11, 10, "background:#fff;border-radius:100% 0 0 0");
  if (D.cold) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) h += tag(box(a ? l + w - 15 : l + 3, b ? y + gh - 15 : y + 3, 12, 12, `background:linear-gradient(${b ? (a ? 225 : 135) : a ? 315 : 45}deg,rgba(255,255,255,.95),rgba(225,240,255,.8) 45%,rgba(255,255,255,0) 55%)`), "frost");
  // (the bar between the panes; the open window of a hot day has none: its wings stand in the room)
  if (!D.hot) h += tag(box(x - 1, y, 2, gh, `background:${FRAME}`), "bar");
  return h + box(x - 44, SILL - 4, 88, 4, "background:#d9d3c2;border:1px solid #8f887a");
}
// the floor: pale tiles, high enough that the snow on the card's edge never lies in the room
function floorHtml(D, W) {
  const sink = D.snow ? 3 : 0;
  let h = tag(box(0, -sink, W, FLOOR + sink, "background:#bda583;border-top:2px solid #8f7654;border-radius:0 0 4px 4px"), "floor");
  for (let x = 20; x < W - 6; x += 26) h += box(x, -sink, 1, FLOOR + sink - 2, "background:#a58c69");
  return h;
}
// the table: its cloth from above, the front edge, and legs
const CLOTH = "#8dbcc4", FALL = "#6f9fae";
const tableIn = (w, front = FRONT) => box(4, 0, 5, front - 2, "background:#6a4226;border:1px solid #33201f") + box(w - 9, 0, 5, front - 2, "background:#6a4226;border:1px solid #33201f")
  + tag(box(0, front - 1, w, DEPTH + 1, `background:${CLOTH};border:1px solid #3f6a74;border-radius:3px 3px 0 0`), "cloth") + box(4, front + 3, w - 8, DEPTH - 6, "border:1px solid #a9d0d6;border-radius:2px")
  + box(0, front - 3, w, 4, `background:${FALL};border:1px solid #3f6a74`);
// what stays between two scenes, drawn into the room
function keptHtml(S, D, Q) {
  const list = [
    ...(D.people || []).map((p) => [p.z, pic(people[`${p.who}-${p.wear}`]()[p.who], frameOf(p.pose), p.x, p.up - 2, `data-nv="still" data-who="${p.who}"`, p.d < 0)]),
    ...(D.table ? [[3, `<div data-nv="walltable" style="position:absolute;left:${Q.l}px;bottom:${D.cap || 0}px;width:${Q.r - Q.l}px;height:${(D.front || FRONT) + DEPTH}px">${tableIn(Q.r - Q.l, D.front || FRONT)}</div>`]] : []),
    ...(D.things || []).map((t) => [t.z, pic(S[t.n], t.f, t.x, t.up + (D.cap || 0), `data-nv="kept" data-pm="${t.n}"`)]),
  ];
  return list.sort((a, b) => a[0] - b[0]).map((i) => i[1]).join("");
}
const LEDGE = 64; // the low sill on the screen's edge reaches further left than the window's: all the toys stand on it
function roomHtml(S, D, W) {
  const Q = placesOf(W, D.corner);
  let h = "";
  if (D.low) {
    // no wide card: only a low sill on its two feet, at the edge
    const x0 = Q.win - LEDGE, lw = LEDGE + 44;
    h += box(x0 + 4, 0, 5, SILL - 4, "background:#8a5a34") + box(Q.sill[1] - 9, 0, 5, SILL - 4, "background:#8a5a34");
    h += tag(box(x0, SILL - 6, lw, 6, "background:#d9d3c2;border:1px solid #8f887a"), "ledge");
    if (D.snow) h += tag(box(x0 + 2, SILL - 2, lw - 4, 3, "background:#fff;border:1px solid #8fa4c4"), "sillsnow");
  } else {
    // (D.quiet: the window is the children's corner, on another card)
    h += (D.quiet ? "" : windowHtml(Q.win, D)) + floorHtml(D, W);
    if (Q.nat != null) h += pic(S.nativity, 0, Q.nat + NAT_W + 2, 0, 'data-nv="nativity"');
    // (the lamp over the table's free end, at night)
    if (D.lamp) {
      const x = Q.edge;
      // (a wall lamp: its plate, its arm, the shade)
      h += box(x + 14, 58, 5, 11, "background:#5a3018;border-radius:2px") + box(x, 65, 16, 2, "background:#3a2616") + box(x - 24, 22, 50, 36, "background:radial-gradient(ellipse at 50% 0,rgba(255,214,110,.6),rgba(255,214,110,0) 70%)") + tag(box(x - 9, 56, 20, 10, "background:#a7663f;border:1px solid #33201f;border-radius:10px 10px 1px 1px"), "lamp") + box(x - 3, 52, 8, 4, "background:#ffe58a;border-radius:0 0 4px 4px");
    }
  }
  return h + keptHtml(S, D, Q);
}

// ---- the stage: where a scene plays
const roomOfCard = (c) => (c.room != null ? c.room : c.top - KEEP.y);
function chooseCard(run, last) {
  const own = ownCard(run), fit = DECOR.forPass(run.owner).filter((c) => c.el !== own && c.r - c.l >= LEAST && c.top > 0 && c.top < innerHeight * 0.92 && roomOfCard(c) >= ROOM);
  const score = (c) => (c.r - c.l >= FULL ? 1000 : c.r - c.l >= MID ? 500 : 0) + Math.min(SET_H, roomOfCard(c)) * 3 + (c.el === last ? 40 : 0) + Math.min(400, c.r - c.l) / 10 - Math.min(450, inkCost(c, c.l, c.r - c.l, 64) / 20);
  return fit.sort((a, b) => score(b) - score(a))[0] || null;
}
// A second free card for the children's corner (its window, sill and shoe), at
// night and at dawn; the room with its table then stays on the first card.
const CORNER = ["sill", "shoe", "toys"], CORNER_W = 200;
const cornerTime = (ctx, scene) => CORNER.includes(scene) && ["night", "dawn"].includes(ctx.phase);
function chooseCorner(run, main) {
  const own = ownCard(run), apart = (c) => Math.abs(c.top - main.top) > SET_H + 14 || c.l >= main.r || c.r <= main.l;
  const fit = DECOR.forPass(run.owner).filter((c) => c.el !== own && c.el !== main.el && c.r - c.l >= CORNER_W && c.top > 0 && c.top < innerHeight * 0.92 && roomOfCard(c) >= ROOM && apart(c));
  const cost = (c) => inkCost(c, c.l, c.r - c.l, 64) - Math.min(300, c.r - c.l);
  return fit.sort((a, b) => cost(a) - cost(b))[0] || null;
}
// The family's nacimiento stays on the wide card while the children are in
// their corner on another (card: null: none). No table: nobody is at it.
function quietRoom(run, card, S, set) {
  if (card && placesOf(Math.round(card.r - card.l)).nat == null) card = null;
  const was = run.ryQuiet, cap = card && card.cap ? 2 : 0;
  if (was && card && was.card === card.el && !was.decor.dead && !was.decor.leaving) { Object.assign(was.D, set, { cap, corner: false }); DECOR.redraw(was.decor); return; }
  if (was) DECOR.retire(was.decor);
  run.ryQuiet = null;
  if (!card) return;
  const D = { ...set, people: [], things: [], table: false, quiet: true, corner: false, cap };
  const decor = run.decorate({
    id: "reyes-room", zone: "top", inset: 0, sink: 0, h: SET_H, data: { D },
    pick: (cards) => cards.filter((c) => c.el === card.el),
    grow: (b) => fadeIn(b, 600), leave: (g) => fadeOut(g, 700),
    draw: (b) => { b.el.innerHTML = roomHtml(S, b.data.D, Math.round(card.r - card.l)); },
  });
  if (decor) run.ryQuiet = { card: card.el, D, decor };
}
// The room stays while one scene goes on from the last, on the same card and
// as wide (run.ryRoom). Else the whole room fades out, people and things with
// it, and a new one comes up with everything its scene starts with already in
// it (first(D, Q) -> { people, things, table, front }).
async function makeStage(run, card, S, set, scene, first) {
  const W = card ? Math.round(card.r - card.l) : Math.min(innerWidth, 560), was = run.ryRoom;
  const same = was && !was.halted && goesOn(was.scene, scene) && was.W === W && !was.D.corner === !set.corner && (card ? was.card && was.card.el === card.el && was.decor && !was.decor.dead && !was.decor.leaving : !was.card && was.el && was.el.isConnected);
  const at = { card, scene, x0: card ? card.l : 0, y: card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2, fresh: !same, halted: false };
  if (same) {
    Object.assign(was.D, set, { cap: card && card.cap ? 2 : 0 });
    Object.assign(was, at);
    was.paint();
    return was;
  }
  if (was) { closeStage(was); run.ryRoom = null; if (!(await run.sleep(900))) return null; }
  const D = { people: [], things: [], table: false, low: !card, ...set, cap: card && card.cap ? 2 : 0 }, st = (run.ryRoom = { W, D, el: null, decor: null, ...at });
  Object.assign(D, first(st));
  if (card) {
    st.decor = run.decorate({
      id: "reyes", zone: "top", inset: 0, sink: 0, h: SET_H, data: { D },
      pick: (cards) => cards.filter((c) => c.el === card.el),
      grow: (b) => fadeIn(b, 600), leave: (g) => fadeOut(g, 700),
      draw: (b) => { st.el = b.el; b.el.innerHTML = roomHtml(S, b.data.D, st.W); },
    });
    st.paint = () => { if (st.decor && !st.decor.dead) DECOR.redraw(st.decor); };
  } else {
    const el = document.createElement("div");
    el.dataset.sfFixed = "";
    el.dataset.sfDecor = "reyes";
    el.style.cssText = `position:absolute;left:0;top:${st.y - SET_H}px;width:${W}px;height:${SET_H}px`;
    el.innerHTML = roomHtml(S, D, W);
    run.stage.appendChild(el);
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
    st.el = el;
    st.paint = () => { el.innerHTML = roomHtml(S, D, W); };
    run.atEnd(() => (el.isConnected ? fadeOut(el, 700) : null));
  }
  return st;
}
const closeStage = (st) => { if (st.decor) DECOR.retire(st.decor); else if (st.el) { const el = st.el; fadeOut(el, 700).then(() => el.remove(), () => el.remove()); } };

// ---- the people and the things on the stage
const SPEED = 60;
const GIRL = { name: "girl" }; // the one the live self-test looks for
const wait = (X, ms) => $(X.C.wait(ms));
const at = (X, sx) => X.st.x0 + sx;
const relX = (X, a) => a.x - X.st.x0;
function actor(X, who, wear = wearFor(X.P, who, X.scene), speed = SPEED) {
  const a = X.C.actor(people[`${who}-${wear}`]()[who], who, { speed, cycle: 440 });
  a.who = who; a.wear = wear;
  a.el.sq.style.opacity = 0;
  a.el.style.zIndex = BEFORE;
  X.C.place(a, -999, X.st.y, 1);
  return a;
}
const frameOf = (name) => Math.max(0, NAMES.indexOf(name));
const pose = (X, a, name, d = a.d) => { if (!a) return; a.pose = name; a.el.dataset.pose = name; X.C.pose(a, frameOf(name), d); };
const dress = (X, a, wear) => { a.wear = wear; X.C.swap(a, people[`${a.who}-${wear}`]()[a.who]); };
const unhide = (X, a, ms = 200) => { a.el.sq.style.opacity = 1; X.run.fx(a.el.sq, [{ opacity: 0 }, { opacity: 1 }], { duration: ms }); };
async function go(X, a, sx, name = "stand", speed = a.speed) {
  const w = NAMES.indexOf(`${name}.w`);
  a.carry = w > 0 ? w : null;
  a.el.dataset.pose = name;
  await $(X.C.walk(a, X.L, at(X, sx), speed));
  pose(X, a, name);
  return true;
}
// backwards, still turned to where she was looking
async function backs(X, a, sx, name, speed = a.speed) {
  const x0 = a.x, x1 = at(X, sx), d = a.d;
  X.C.pose(a, { from: NAMES.indexOf(`${name}.w`) > 0 ? NAMES.indexOf(`${name}.w`) : NAMES.indexOf("free.w"), n: 2, ms: 300 }, d);
  a.x = x1;
  await $(X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x1, a.y)], (Math.abs(x1 - x0) / speed) * 1000));
  pose(X, a, name, d);
}
// where the card ends: the left end (from: -1) or the right (1), and a walker
// coming in from there, or going out at it
// (the nativity fills the left corner: there the floor ends beside it, and
// nobody walks through it)
const endOf = (X, side) => (side < 0 ? (X.Q.nat != null && !X.st.D.low ? X.Q.nat + NAT_W * 2 + 14 : 8) : X.st.W - 8);
// a goes in front of (or behind) the things after s seconds
const layer = (X, a, z, s) => { safe(async () => { if (s > 0) await wait(X, s * 1000); a.el.style.zIndex = z; }).catch(() => {}); };
async function enter(X, a, sx, side, name = "stand", speed = a.speed, delay = 0) {
  if (delay) await wait(X, delay);
  X.C.place(a, at(X, endOf(X, side)), X.st.y - (a.up || 0), -side);
  if (side > 0 && a.up >= FAR) { a.el.style.zIndex = BEFORE - 1; layer(X, a, BEHIND, (endOf(X, side) - X.Q.r - 12) / speed); }
  unhide(X, a);
  return go(X, a, sx, name, speed);
}
async function walkOff(X, a, side, name = "stand", speed = a.speed, delay = 0) {
  if (delay) await wait(X, delay);
  if (side > 0 && X.st.y - a.y >= FAR) layer(X, a, BEFORE - 1, (X.Q.r + 12 - relX(X, a)) / speed);
  const sx = endOf(X, side), ms = (Math.abs(at(X, sx) - a.x) / speed) * 1000, fade = Math.min(450, ms);
  X.run.fx(a.el.sq, [{ opacity: 1 }, { opacity: 0 }], { duration: fade, delay: Math.max(0, ms - fade), fill: "forwards" }).finished.then(() => { a.el.sq.style.opacity = 0; }, () => {});
  await go(X, a, sx, name, speed);
  a.gone = true;
  return true;
}
// a thing on the stage: its middle at sx, its bottom edge `up` px above the floor
function put(X, name, sx, up, f = 0, z = 4) {
  const sp = X.T[name], el = frameEl(sp, f, 0, 0, { attrs: `data-pm="${name}"` });
  if (!X.st.card) el.dataset.sfFixed = "";
  el.dataset.nv = "prop";
  el.sp = sp; el.pm = name; el.f = f;
  el.style.zIndex = z;
  el.style.transform = propAt(X, el, sx, up);
  el.at = [sx, up];
  X.run.stage.appendChild(el);
  X.loose.push(el);
  return el;
}
const face = (el, f) => { el.f = f; setFrame(el, el.sp, f); };
const propAt = (X, el, sx, up) => `translate(${Math.round(at(X, sx) - el.sp.w / 2)}px,${Math.round(X.st.y - up - el.sp.h)}px)`;
function slide(X, el, sx, up, ms) {
  const from = el.style.transform;
  el.at = [sx, up];
  return $(X.C.move(el, [{ transform: from }, { transform: propAt(X, el, sx, up) }], ms));
}
const comeUp = (X, el, ms = 500) => { X.run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: ms }); return el; };
const fadeAway = (X, el, ms = 450) => { if (!el || el.going) return; el.going = true; X.run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove()); };
const gone = (el) => { el.going = true; el.remove(); };
// ---- a hand and its arm as a thing of their own, from the shoulder to
// wherever the hand is: over the table, on the bread, at the sill. The pose
// leaves that arm out (free). Drawn pixel by pixel like the figures.
const sleeveOf = (a) => (a.wear === "pj" || a.wear === "wrap" ? PEOPLE[a.who].pj[1] : a.wear === "hot" ? "s" : PEOPLE[a.who].c[1]);
function shoulder(X, a) {
  const B = BODY[PEOPLE[a.who].kind], o = POSES[a.pose] || {}, low = o.sit || o.crouch ? 2 * Math.max(1, B.h - 8 - B.torso - 2) : 0;
  return [relX(X, a) + a.d * 2, X.st.y - a.y + (B.h - 10) * 2 - low];
}
// No arm is longer than a real one: the height of the body without the head.
// armOf: px; standFor: where somebody at sx (shoulder su up, facing d) has to
// stand so that the hand gets to (hx, up): where they are, or a step nearer.
const armOf = (kind) => (BODY[kind].h - 8) * 2;
function standFor(kind, sx, su, d, hx, up) {
  const wide = Math.sqrt(Math.max(0, armOf(kind) ** 2 - (up - su) ** 2)), off = hx - (sx + d * 2);
  return Math.abs(off) <= wide ? sx : sx + Math.sign(off) * (Math.abs(off) - wide);
}
// the arm's pixels: dx, dy from the shoulder to the hand (dy down), in art px;
// finger: 1 or -1, a finger held out to that side
function armArt(dx, dy, c, finger = 0) {
  const x0 = Math.max(0, -dx) + 3, y0 = Math.max(0, -dy) + 2, w = Math.abs(dx) + 8, h = Math.abs(dy) + 6, g = grid(w, h), [P] = pen(g);
  line(g, x0, y0, x0 + dx, y0 + dy, c); line(g, x0, y0 + 1, x0 + dx, y0 + dy + 1, c);
  if (Math.abs(dy) > Math.abs(dx)) line(g, x0 + 1, y0, x0 + dx + 1, y0 + dy, c);
  for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) P(x0 + dx + i, y0 + dy + j, "s");
  if (finger) { const fx = x0 + dx + (finger > 0 ? 2 : -1); P(fx, y0 + dy + 1, "s"); }
  const edge = g.map((r) => r.slice());
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (g[y][x] !== "." || Math.hypot(x - x0 - 0.5, y - y0 - 0.5) < 2.4) continue;
    if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([i, j]) => g[y + j] && g[y + j][x + i] && g[y + j][x + i] !== ".")) edge[y][x] = "o";
  }
  return { rows: out(edge), hand: [x0 + dx, y0 + dy] };
}
function drawArm(X, a) {
  const g = a.grip, [sx, su] = shoulder(X, a), art = armArt(Math.round((g.x - sx) / 2), Math.round((su - g.up) / 2), g.sleeve, g.finger), { rows } = art, w = rows[0].length, h = rows.length;
  const paths = {};
  rows.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") paths[c] = `${paths[c] || ""}M${x} ${y}h1v1h-1z`; }));
  const html = `<svg width="${w * 2}" height="${h * 2}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" style="display:block">${Object.entries(paths).map(([c, d]) => `<path d="${d}" fill="${RY_PAL[c]}"/>`).join("")}</svg>`;
  if (g.html !== html) { g.arm.innerHTML = g.html = html; g.arm.style.width = `${w * 2}px`; g.arm.style.height = `${h * 2}px`; }
  g.arm.dataset.line = [sx, su, g.x, g.up, armOf(PEOPLE[a.who].kind), relX(X, a)].map(Math.round).join();
  g.arm.style.transform = `translate(${Math.round(at(X, g.x)) - art.hand[0] * 2 - 2}px,${Math.round(X.st.y - g.up) - art.hand[1] * 2 - 2}px)`;
}
// a's hand to (hx, up) in ms: the arm is made at the body, or moved on. next:
// the pose under it; along(k): what goes with the hand, k 0..1. Who cannot
// reach takes a step (stay: the place to go back to).
async function hand(X, a, hx, up, ms = 220, d = Math.sign(hx - relX(X, a)) || a.d, next = a.under || "free", along = null, finger = 0, stay = null) {
  const { kind } = PEOPLE[a.who];
  a.under = next;
  if (!a.grip) {
    pose(X, a, next, d);
    const arm = document.createElement("div"), [, su] = shoulder(X, a);
    arm.dataset.nv = "prop"; arm.dataset.pm = `arm${sleeveOf(a)}`; arm.dataset.of = a.who;
    if (!X.st.card) arm.dataset.sfFixed = "";
    arm.style.cssText = `position:absolute;left:0;top:0;z-index:${Math.max(6, +a.el.style.zIndex + 1)}`;
    X.run.stage.appendChild(arm);
    X.loose.push(arm);
    a.seat = relX(X, a);
    a.grip = { arm, sleeve: sleeveOf(a), x: relX(X, a) + d * 8, up: su - 6 };
  } else if (a.pose !== next || a.d !== d) pose(X, a, next, d);
  const g = a.grip, x0 = g.x, u0 = g.up, su = shoulder(X, a)[1], b0 = relX(X, a), b1 = stay != null ? stay : standFor(kind, b0, su, d, hx, up);
  const time = Math.max(ms, Math.abs(b1 - b0) * 11), n = Math.max(1, Math.round(time / 65)), steps = Math.abs(b1 - b0) > 5 ? NAMES.indexOf(`${next}.w`) : -1;
  g.finger = finger;
  for (let k = 1; k <= n; k++) {
    g.x = x0 + ((hx - x0) * k) / n; g.up = u0 + ((up - u0) * k) / n;
    const bx = standFor(kind, b0 + ((b1 - b0) * k) / n, su, d, g.x, g.up);
    if (Math.abs(bx - relX(X, a)) > 0.01) X.C.place(a, at(X, bx), a.y, d);
    if (steps > 0) X.C.pose(a, k === n ? frameOf(next) : steps + (Math.floor(k / 3) % 2), d);
    drawArm(X, a);
    if (along) along(k / n);
    await wait(X, time / n);
  }
  return true;
}
// the hand comes back to the body, who goes back to the place, and the pose has its arm again
async function home(X, a, name = "stand", ms = 200) {
  const g = a.grip;
  if (!g) { a.under = null; pose(X, a, name); return; }
  await hand(X, a, a.seat + a.d * 8, shoulder(X, a)[1] - 4, ms, a.d, a.under, null, 0, a.seat);
  gone(g.arm);
  a.grip = a.under = null;
  pose(X, a, name);
}
// a thing goes to (sx, up) step by step: the function for hand()'s along
function towards(X, el, sx, up) {
  const [x0, u0] = el.at;
  return (k) => { el.at = [x0 + (sx - x0) * k, u0 + (up - u0) * k]; el.style.transform = propAt(X, el, ...el.at); };
}
// a thing and the hand that holds it go together; (dx, dy): the thing from the hand
const holds = (X, a, el, hx, up, ms, dx = 0, dy = -2, d) => hand(X, a, hx, up, ms, d, undefined, towards(X, el, hx + dx, up + dy));
// where a's front hand is on the stage, in a pose: [sx, up]
const handAt = (X, a, name, d = a.d) => { const [dx, up] = handOf(PEOPLE[a.who].kind, POSES[name]); return [relX(X, a) + d * dx, X.st.y - a.y + up]; };
// a thin wisp of steam over a cup, as long as the cup stands there
const STEAM = { w: 6, h: 12, rise: 8 };
async function steam(X, cup) {
  while (!X.over && cup.isConnected && !cup.going) {
    if (!cup.lifted) {
      const el = document.createElement("div"), [sx, up] = cup.at;
      el.dataset.pm = "steam";
      el.style.cssText = `position:absolute;left:0;top:0;width:${STEAM.w}px;height:${STEAM.h}px;opacity:0;z-index:5`;
      el.innerHTML = ["#7f92b0;stroke-width:3", "#fff;stroke-width:1.5"].map((c) => `<svg width="6" height="12" viewBox="0 0 6 12" style="position:absolute;left:0;top:0;fill:none;stroke-linecap:round;stroke:${c}"><path d="M3 11C1 8 5 7 3 4C2 3 3 2 4 1"/></svg>`).join("");
      X.run.stage.appendChild(el);
      const x = Math.round(at(X, sx - 1) - STEAM.w / 2), y = Math.round(X.st.y - up - cup.sp.h - STEAM.h);
      X.run.fx(el, [{ transform: `translate(${x}px,${y}px)`, opacity: 0 }, { opacity: 0.95, offset: 0.3 }, { transform: `translate(${x - 1}px,${y - STEAM.rise}px)`, opacity: 0 }], { duration: 1500, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
    }
    if (!(await X.C.wait(900))) return;
  }
}
// what moves behind the window's panes: a box as large as the glass, with the
// bar between the panes in front of what it shows
function pane(X, name, html) {
  const { st, Q } = X, w = GLASS.w - 6, h = GLASS.h - 6, el = document.createElement("div");
  el.dataset.pm = name;
  el.style.cssText = `position:absolute;left:0;top:0;width:${w}px;height:${h}px;overflow:hidden;z-index:1;transform:translate(${Math.round(at(X, Q.win - w / 2))}px,${Math.round(st.y - SILL - 3 - h)}px)`;
  el.innerHTML = html + (st.D.hot ? "" : `<div data-nv="panebar" style="position:absolute;left:${w / 2 - 1}px;top:0;width:2px;height:${h}px;background:${FRAME}"></div>`);
  X.run.stage.appendChild(el);
  return el;
}
// rain runs and snow falls outside
function weather(X) {
  const { P, st } = X;
  if (st.D.low || !(P.rain || P.snow)) return;
  const spots = P.rain ? [4, 11, 17, 29, 35, 41, 47] : [5, 13, 21, 31, 38, 45], h = GLASS.h - 6;
  const el = pane(X, "pane", spots.map((x) => `<div style="position:absolute;left:${x}px;top:0;${P.rain ? "width:2px;height:7px;background:#dcebff" : "width:3px;height:3px;border-radius:2px;background:#fff"}"></div>`).join(""));
  spots.forEach((_, i) => {
    const ms = P.rain ? 620 : 3200, dx = P.rain ? -3 : i % 2 ? 4 : -4;
    X.run.fx(el.children[i], [{ transform: "translate(0px,-8px)" }, { transform: `translate(${dx}px,${h}px)` }], { duration: ms, iterations: Infinity, delay: -((i * 3) % 7) * (ms / 7) });
  });
}
function tableEl(X) {
  const { Q } = X, front = X.st.D.front || FRONT, high = front + DEPTH, el = document.createElement("div");
  el.dataset.nv = "table";
  if (!X.st.card) el.dataset.sfFixed = "";
  el.style.cssText = `position:absolute;left:0;top:0;width:${Q.r - Q.l}px;height:${high}px;z-index:3;transform:translate(${Math.round(at(X, Q.l))}px,${Math.round(X.st.y - high)}px)`;
  el.innerHTML = tableIn(Q.r - Q.l, front);
  X.run.stage.appendChild(el);
  X.loose.push(el);
  return el;
}
// What the room holds (from the last scene, or what this one starts with)
// becomes this scene's, at the same place. A new room is waited for first.
async function takeOver(X) {
  const { st } = X, D = st.D;
  X.here = {};
  if (st.fresh) {
    for (let i = 0; i < 60 && !(st.el && st.el.isConnected); i++) await wait(X, 50);
    await wait(X, 650);
  }
  if (D.table) X.table = tableEl(X);
  for (const t of D.things) put(X, t.n, t.x, t.up, t.f, t.z);
  for (const p of D.people) {
    const a = (X.here[p.who] = actor(X, p.who, p.wear));
    X.C.place(a, at(X, p.x), st.y - p.up, p.d);
    a.el.style.zIndex = p.z;
    a.el.sq.style.opacity = 1;
    pose(X, a, p.pose, p.d);
  }
  if (!(D.people.length || D.things.length || D.table)) return;
  await wait(X, 140);
  Object.assign(D, { people: [], things: [], table: false });
  st.paint();
}
// The scene is over: everybody and everything stays where it is, drawn into
// the room, until the next scene takes it over (or the window ends).
async function rest(X) {
  const { st } = X, D = st.D;
  for (const a of X.C.actors) if (a.grip) await home(X, a);
  await wait(X, 200);
  if (X.C.halted || X.run.dead) return;
  X.over = true;
  D.people = X.C.actors.filter((a) => !a.gone && +a.el.sq.style.opacity !== 0).map((a) => ({ who: a.who, wear: a.wear, pose: a.pose, d: a.d, x: relX(X, a), up: st.y - a.y, z: +a.el.style.zIndex }));
  D.things = X.loose.filter((el) => el.isConnected && el.sp && !el.going && !/^(blade|pour|rider)$/.test(el.pm)).map((el) => ({ n: el.pm, f: el.f, x: el.at[0], up: el.at[1], z: +el.style.zIndex }));
  D.table = !!X.table;
  X.rested = true;
  st.paint();
  await wait(X, 160);
}
// a thing of this scene by its name; all of a name
const its = (X, name) => X.loose.find((el) => el.pm === name && el.isConnected && !el.going);
const allOf = (X, name) => X.loose.filter((el) => el.pm === name && el.isConnected && !el.going);
// what stands in the window and on its sill: [name, x, up, frame, z]. Every
// toy has one place in all scenes; floor: the car stands on the floor already
const HEM = 5; // a curtain's picture has room for the sway on one side: its middle from the cloth's
function sillThings(X, state, floor) {
  const { Q, P } = X, w = Q.win, low = X.st.D.low;
  // (open wings of a hot day stand in the room, before the curtains drawn aside)
  const list = low ? [] : P.hot ? [["curtain", w - 44 + HEM, SILL - 1, 0, 2], ["curtain", w + 44 + HEM, SILL - 1, 0, 2], ["wing", w - 36, SILL - 2, 0, 3], ["wing", w + 36, SILL - 2, 1, 3]] : [["curtain", w - 33 + HEM, SILL - 1, 0, 2], ["curtain", w + 33 + HEM, SILL - 1, 0, 2]];
  if (state === "shoe") list.push(["straw", w + 13, SILL, 0, 4], ["shoe", w - 2, SILL, 2, 5]);
  if (state === "toys") list.push(["doll", w + 4, SILL, 0, 5], ["shoe", w - 14, SILL, 0, 4], ["wisps", w + 18, SILL, 0, 4], ["ball", w + 35, SILL, 0, 4], floor ? ["car", CAR_AT(X), low ? 0 : UNDER, 1, low ? 8 : 2] : ["car", w - 34, SILL, 0, 4], ["top", TOP_AT(X), low ? SILL : 0, 0, low ? 4 : 8]);
  return list;
}
// where the top spins: on the floor under the window's far side (on the screen's edge at the ledge's near end)
const UNDER = 3; // the car on the floor stands a little further back: it goes under the table
const BOY_AT = (X) => X.Q.win + (X.st.D.low ? -84 : 12), CAR_AT = (X) => BOY_AT(X) - 24; // who pushes the car, and the car before him
const TOP_AT = (X) => X.Q.win + (X.st.D.low ? -54 : 35);
// the curtain breathes (and blows in the wind, both one way); the wisps move along the sill
function breathe(X, curtains) {
  const [list, ms] = X.P.wind ? [[1, 2, 3, 2], 260] : [[0, 1], X.P.hot ? 900 : 1600];
  if (curtains.length) safe(async () => { for (let i = 0; !X.over; i++) { for (const el of curtains) if (el.isConnected) face(el, list[i % list.length]); await wait(X, ms); } }).catch(() => {});
}
function stir(X, wisps) {
  if (!X.P.wind || !wisps) return;
  const t = wisps.style.transform;
  X.run.fx(wisps, [{ transform: `${t} translateX(-4px)` }, { transform: `${t} translateX(6px)` }], { duration: 1300, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
}
// the curtains and the wisps move from the scene's start
function stirAll(X) { breathe(X, allOf(X, "curtain")); stir(X, its(X, "wisps")); }
// ---- who comes, who stays, who goes
const BEHIND = 1, BEFORE = 7;
// how somebody walks off: with what they hold
const leaving = (name) => (/S$|^laughS/.test(name) ? "smileS" : /^held/.test(name) ? "heldS" : name === "two" ? "two" : /[dD]oll/.test(name) ? "doll" : /[cC]ar$/.test(name) ? "car" : "smile");
// everybody who is here and not wanted walks off, the one nearest to the way
// out first: who is behind the table to the right, others at the nearer end
function clearOut(X, keep = []) {
  const off = Object.keys(X.here).filter((n) => !keep.includes(n)).map((n) => X.here[n]);
  const side = (a) => (X.st.y - a.y > 0 || relX(X, a) >= X.st.W / 2 ? 1 : -1), far = (a) => Math.abs(relX(X, a) - endOf(X, side(a)));
  off.sort((a, b) => far(a) - far(b));
  const n = { "-1": 0, 1: 0 };
  X.left = {}; // (who has to come back in comes after this)
  const jobs = off.map((a) => (X.left[a.who] = walkOff(X, a, side(a), leaving(a.pose), 110, n[side(a)]++ * 200).then(() => a.el.remove())));
  for (const a of off) delete X.here[a.who];
  return Promise.all(jobs);
}
// a person of this scene: who is here stays (changing clothes only by a walk out), else a new one
function need(X, who) {
  const a = X.here[who];
  if (a && a.wear === wearFor(X.P, who, X.scene)) return a;
  if (a) { a.el.remove(); a.gone = true; }
  return (X.here[who] = actor(X, who));
}

// who is here walks to the place, who is not comes in at the card's end
function come(X, who, sx, side, name = "stand", speed = SPEED, delay = 0) {
  const a = need(X, who);
  if (+a.el.sq.style.opacity === 0) return enter(X, a, sx, side, name, speed, delay);
  if (a.y !== X.st.y) X.C.place(a, a.x, X.st.y);
  return go(X, a, sx, name, speed);
}
// ---- the scenes
// What a scene starts with, all of it in the room as it comes up: things
// [name, x, up, frame, z] and people.
function startOf(X, scene) {
  const { Q, P } = X, low = X.st.D.low, w = Q.win, toys = (floor) => sillThings(X, "toys", floor), table = !low && !X.st.D.corner;
  const all = (things, people = []) => ({ table, front: scene === "crumbs" ? NIGHT_FRONT : FRONT, people, things: things.map(([n, x, up = ON, f = 0, z = 4]) => ({ n, x, up, f, z })) });
  if (scene === "sill") { const state = sillOf(X.ctx, "sill"); return all([...sillThings(X, state), ["dog", DOG_AT(X, state), 0, 0, 5]]); }
  if (scene === "letter") {
    const { girlX, px, pup, sits } = letterAt(X);
    return all([...sillThings(X, "empty"), ["paper", px, pup, 0, 4], ["pencil", px - 6, pup + 4, 1, 6]], [{ who: "girl", wear: wearFor(P, "girl", "letter"), pose: sits ? "sitSmile" : "smile", d: 1, x: girlX, up: sits ? SILL - 2 : FAR, z: BEHIND }]);
  }
  if (scene === "shoe") return all(sillThings(X, "empty"));
  if (scene === "toys") return all(toys(false));
  if (scene === "play") return all(toys(true));
  if (scene === "crumbs") {
    const row = [["top", low ? -54 : -35], ["doll", -20], ["shoe", -3], ["car", 17], ["ball", 35]].map(([n, x]) => [n, w + x, SILL, 0, 4]), up = NIGHT_FRONT;
    return all([...(low ? [] : sillThings(X, "empty")), ...row, ...(low ? [["speck", w - 37, SILL, 0, 5]]
      : [[`board_${Q.ringName}`, Q.ring, up, 0, 4], [`rosca_${Q.ringName}`, Q.ring, up + 2, CUTS[Q.ringName].length + 1, 4], ...Q.cups.map((x) => ["crumbcup", x, up + 1, 0, 5]), ["speck", Q.edge, up + 2, 0, 5], ["curl", Math.round(Q.l + (Q.r - Q.l) * 0.3), 0, 0, 2]])]);
  }
  // the rosca: on the screen's edge the two children with their toys
  if (low) {
    const wear = wearFor(P, "girl", "rosca"), kid = (who, x, pose) => ({ who, wear, pose, d: -1, x: w + x, up: 0, z: BEFORE });
    return all(toys(true).filter(([n]) => n !== "doll" && n !== "car"), [kid("girl", -126, "sitDoll"), kid("brother", -88, "sitCar")]);
  }
  // (on a narrow card the ring is on the table already)
  const bread = Q.size === "narrow" ? [[`board_${Q.ringName}`, Q.ring, FRONT, 0, 4], [`rosca_${Q.ringName}`, Q.ring, FRONT + 2, 0, 4]] : [];
  return all([...toys(true), ...Q.cups.map((x, i) => ["cup", x, ON, i, 5]), ...(P.hot ? glassesOf(Q).map((x) => ["water", x, BACKROW, 0, 4]) : []), ...bread, ["knife", Q.knife[0], ON, 0, 5]]);
}
const DOG_AT = (X, state) => X.Q.win - (state === "shoe" ? 22 : 18);
// the children are gone: the dog comes and lies down under the shoe
async function dogComes(X, state) {
  const x0 = endOf(X, -1) + 14, x1 = DOG_AT(X, state), dogEl = comeUp(X, put(X, "dog", x0, 0, 2, 5), 250);
  let there = false;
  safe(async () => { for (let i = 0; !there; i++) { face(dogEl, 2 + (i % 2)); await wait(X, 170); } }).catch(() => {});
  await slide(X, dogEl, x1, 0, ((x1 - x0) / 65) * 1000);
  there = true;
  face(dogEl, 2);
  await wait(X, 500);
  face(dogEl, 0);
  return dogEl;
}
async function sill(X) {
  const { Q, P } = X, state = sillOf(X.ctx, "sill");
  await clearOut(X);
  let dogEl = its(X, "dog");
  if (!dogEl) dogEl = await dogComes(X, state);
  await wait(X, 2000);
  // (the three riders, far off, once: on wide cards, not in fog)
  if (state === "shoe" && !X.st.D.low && X.st.W >= 300 && !P.fog) ride(X).catch(() => {});
  await wait(X, 2400);
  face(dogEl, 1);
  await wait(X, 900);
  face(dogEl, 0);
  await wait(X, 4100);
  return rest(X);
}
async function ride(X) {
  const sp = X.T.rider, w = GLASS.w - 6;
  // (their feet on the skyline, behind the bar)
  const el = pane(X, "riders", `<div style="position:absolute;left:0;bottom:${RIDGE - 1}px;width:${sp.w}px;height:${sp.h}px">${frameHtml(sp, 0, 0, 0, { flip: true })}</div>`);
  await X.run.fx(el.firstElementChild, [{ transform: `translateX(${w}px)` }, { transform: `translateX(${-sp.w}px)` }], { duration: 7000, fill: "both" }).finished.catch(() => {});
  el.remove();
}

// where she writes: behind the table, the sheet before her; on the screen's
// edge she sits on the ledge
function letterAt(X) {
  const { Q } = X, low = X.st.D.low, full = Q.size !== "narrow" && !low, girlX = low ? Q.win - 20 : Q.l + (full ? 30 : 15), px = girlX + (low ? 30 : 24);
  return { full, girlX, px, pup: low ? SILL : ON, boyX: px + 27, sits: low };
}
async function letter(X) {
  const { full, girlX, px, pup, boyX, sits } = letterAt(X), girl = X.here.girl, boy = full ? need(X, "brother") : null, write1 = sits ? "sitWrite" : "freeTongue";
  let paper = its(X, "paper"), pencil = its(X, "pencil");
  // (sitting, or standing at the table)
  const posed = (name) => (sits ? `sit${name[0].toUpperCase()}${name.slice(1)}` : name);
  const inPocket = async (ms) => { pose(X, girl, posed("pocket"), 1); await wait(X, ms); };
  await wait(X, 300);
  if (!paper) { // the last one is in her pocket: a new sheet, folded, out of it
    await inPocket(600);
    pose(X, girl, posed("letter"), 1);
    await wait(X, 500);
    const [lx, ly] = handAt(X, girl, posed("letter"), 1);
    paper = put(X, "paper", lx + 2, ly - 4, 4, 6);
    await hand(X, girl, lx, ly, 1, 1, write1);
    await holds(X, girl, paper, px - 6, pup + 4, 450, 6, -4, 1);
    face(paper, 0);
    paper.style.zIndex = 4;
    await wait(X, 300);
    await home(X, girl, posed("pocket"));
    await wait(X, 400);
    pose(X, girl, posed("pencil"), 1);
    await wait(X, 400);
    const [hx, hy] = handAt(X, girl, posed("pencil"), 1);
    pencil = put(X, "pencil", hx + 3, hy - 10, 0, 7);
    await hand(X, girl, hx, hy, 1, 1, write1);
  } else {
    await hand(X, girl, px - 6, pup + 9, 300, 1, write1);
    pencil.style.zIndex = 7;
  }
  face(pencil, sits ? 1 : 0);
  // the pencil's point at (x, up); the hand holds its other end (sitting, she
  // holds it level: the hand stays under her chin)
  const tip = (x, up, ms) => (sits ? holds(X, girl, pencil, x - 10, up - 1, ms, 5, -2, 1) : holds(X, girl, pencil, x - 8, up + 9, ms, 3, -10, 1));
  const write = async (dx, up, n, w = 5) => { for (let i = 0; i < n; i++) await tip(px + dx + (i % 2) * w, pup + up + (i % 2), 240); };
  await write(-13, 11, 5);
  face(paper, 1);
  await write(-12, 7, 5);
  await write(1, 7, 4, 7);
  face(paper, 2); // a ball
  await tip(px - 12, pup + 5, 250);
  await wait(X, 400);
  if (boy) {
    if (+boy.el.sq.style.opacity === 0) { boy.up = FAR; await enter(X, boy, boyX, 1, "stand", 110); boy.el.style.zIndex = BEHIND; }
    // his hand on the drawing
    await hand(X, boy, px + 9, pup + 9, 350, -1, "freeSmile", null, -1);
    await wait(X, 1300);
    await hand(X, boy, px + 21, pup + 14, 250, -1, "freeSmile", null, -1);
    await write(11, 6, 5, 3);
    face(paper, 3); // a second, smaller ball for him
    await tip(px - 12, pup + 5, 250);
    await wait(X, 300);
    await home(X, boy, "laugh");
    await wait(X, 800);
    await hand(X, boy, px + 17, pup + 9, 350, -1, "freeSmile", null, -1);
  } else { await write(11, 6, 5, 3); face(paper, 3); }
  await write(-12, 5, 3);
  await wait(X, 700);
  if (boy) await home(X, boy, "smile");
  // the pencil goes into her pocket; the letter is folded and goes there too
  const [qx, qy] = handAt(X, girl, posed("pencil"), 1);
  await holds(X, girl, pencil, qx, qy, 300, 3, -10, 1);
  gone(pencil);
  await home(X, girl, posed("pencil"), 1);
  await wait(X, 200);
  await inPocket(400);
  await hand(X, girl, px + 4, pup + 8, 350, 1, write1);
  await hand(X, girl, px - 4, pup + 7, 250, 1);
  face(paper, 4);
  await wait(X, 600);
  paper.style.zIndex = 6;
  const [lx, ly] = handAt(X, girl, posed("letter"), 1);
  await holds(X, girl, paper, lx, ly, 400, 2, -4, 1);
  gone(paper);
  await home(X, girl, posed("letter"), 1);
  await wait(X, 1000);
  await inPocket(500);
  pose(X, girl, posed("smile"), 1);
  return rest(X);
}

async function shoe(X) {
  const { Q } = X, w = Q.win, low = X.st.D.low, narrow = Q.size === "narrow" || low;
  const girl = (X.here.girl = actor(X, "girl")), boy = narrow ? null : (X.here.brother = actor(X, "brother"));
  const gx = w - 25, bx = w + 32;
  // in pyjamas, the shoe in both hands, her brother behind her
  const come = enter(X, girl, gx, -1, "shoe", 95);
  const come2 = boy ? enter(X, boy, gx - 34, -1, "straw", 95, 400) : null;
  await come;
  pose(X, girl, "shoe", 1);
  await wait(X, 300);
  const [hx, hy] = handAt(X, girl, "shoe", 1);
  const sh = put(X, "shoe", hx - 6, hy - 6, 1, 5);
  pose(X, girl, "free", 1);
  await holds(X, girl, sh, hx, SILL + 3, 300, -6, -2, 1);
  await holds(X, girl, sh, w - 10, SILL + 3, 600, 8, -3, 1);
  await wait(X, 600);
  // its toe to the window
  face(sh, 0);
  await holds(X, girl, sh, w - 10, SILL + 2, 200, 8, -2, 1);
  await wait(X, 700);
  await home(X, girl, "stand");
  // the folded letter out of her pocket and into the shoe
  pose(X, girl, "pocket", 1);
  await wait(X, 700);
  pose(X, girl, "letter", 1);
  await wait(X, 800);
  const [lx, ly] = handAt(X, girl, "letter", 1), lt = put(X, "fold", lx + 2, ly - 2, 0, 6);
  pose(X, girl, "free", 1);
  await holds(X, girl, lt, w - 13, SILL + 4, 500, 6, 1, 1);
  await slide(X, lt, w - 3, SILL + 5, 300);
  gone(lt);
  face(sh, 2);
  await home(X, girl, "smile");
  await wait(X, 500);
  // straw: from his fist (on a narrow card from hers)
  const who = boy || girl;
  if (boy) await come2;
  let sx;
  if (boy) {
    // (he goes round behind her to her other side)
    boy.el.style.zIndex = BEFORE - 1;
    await go(X, boy, bx, "straw", 60);
    pose(X, boy, "straw", -1);
    sx = handAt(X, boy, "straw", -1);
  } else { pose(X, girl, "straw", 1); await wait(X, 500); sx = handAt(X, girl, "straw", 1); }
  await wait(X, 600);
  const heapX = w + 13;
  pose(X, who, "openHand", boy ? -1 : 1);
  const blades = [0, 1, 2, 3, 4, 5].map((i) => put(X, "blade", sx[0] + (i % 3) * 3 - 3, sx[1] + 4, 0, 5));
  await Promise.all(blades.map(async (b, i) => { await wait(X, i * 120); await slide(X, b, heapX + (i % 3) * 4 - 4, SILL, 600); }));
  comeUp(X, put(X, "straw", heapX, SILL, 0, 4), 300);
  for (const b of blades) fadeAway(X, b, 300);
  await wait(X, 600);
  // both look out of the window, noses at the glass, two seconds
  pose(X, girl, "glass", 1);
  if (boy) pose(X, boy, "glass", -1);
  await wait(X, 2300);
  // mother comes, a hand on each shoulder, and they go
  if (boy) {
    // (away from the glass to meet her, so that nothing of the shoe is hidden)
    const m = w - 54;
    await Promise.all([go(X, girl, m - 18, "smile", 60), go(X, boy, m + 18, "smile", 90)]);
    const mom = (X.here.mother = actor(X, "mother"));
    mom.el.style.zIndex = BEFORE - 2;
    await enter(X, mom, m, -1, "stand", 150);
    pose(X, mom, "both", 1);
    pose(X, girl, "smile", 1);
    pose(X, boy, "smile", -1);
    await wait(X, 1600);
    // off together, the three keeping their places
    pose(X, girl, "smile", -1);
    await Promise.all([walkOff(X, girl, -1, "smile", 70), walkOff(X, mom, -1, "stand", 70), walkOff(X, boy, -1, "smile", 70)]);
    delete X.here.mother; delete X.here.girl; delete X.here.brother;
  } else {
    await wait(X, 500);
    pose(X, girl, "smile", -1);
    await walkOff(X, girl, -1, "stand", low ? 32 : 55); // (on the screen's edge she tiptoes off)
    delete X.here.girl;
  }
  if (goesOn("shoe", X.next)) await dogComes(X, "shoe");
  return rest(X);
}

async function toys(X) {
  const { Q, P } = X, w = Q.win, low = X.st.D.low, narrow = Q.size === "narrow" || low;
  const els = { car: its(X, "car"), doll: its(X, "doll") };
  await wait(X, 300);
  const girl = (X.here.girl = actor(X, "girl")), boy = narrow ? null : (X.here.brother = actor(X, "brother"));
  // (she runs ahead to the straw's side, so that nobody passes the other)
  const runs = [enter(X, girl, w + 36, -1, "stand", 140)];
  if (boy) runs.push(enter(X, boy, w - 58, -1, "stand", 130, 700));
  await Promise.all(runs);
  // the straw is gone: she stops, and points at the three wisps
  const wisps = (ms = 300) => hand(X, girl, w + 25, SILL + 9, ms, -1, "freeSmile", null, -1);
  pose(X, girl, "oh", -1);
  await wait(X, 900);
  await wisps();
  await wait(X, 2000);
  if (P.rain) { // from the straw's place to the rain on the glass, and back
    await home(X, girl, "lookUp");
    await wait(X, 1400);
    await wisps();
    await wait(X, 900);
    await home(X, girl, "lookUp");
    await wait(X, 900);
  }
  await home(X, girl, "laugh");
  await wait(X, 800);
  if (boy) {
    // he takes the car in both hands and sits down on the floor with it
    pose(X, boy, "free", 1);
    await hand(X, boy, w - 41, SILL + 9, 300, 1);
    await holds(X, boy, els.car, w - 46, SILL + 5, 350, 5, -9, 1);
    gone(els.car);
    await home(X, boy, "car", 1);
    await wait(X, 900);
    pose(X, boy, "sitCar", 1);
    await wait(X, 900);
  }
  // she lifts the doll out of the shoe and looks out of the window, left and right
  await go(X, girl, w + 22, "smile", 40);
  await hand(X, girl, w + 9, SILL + 10, 300, -1);
  const dx = handAt(X, girl, "doll", -1);
  els.doll.style.zIndex = BEFORE;
  await holds(X, girl, els.doll, w + 9, SILL + 16, 400, -5, -10, -1);
  await holds(X, girl, els.doll, dx[0], dx[1], 400, 0, -10, -1);
  gone(els.doll);
  await home(X, girl, "doll", 1);
  await wait(X, 1400);
  for (const [name, ms] of [["dollL", 1100], ["dollR", 1300], ["dollL", 1100], ["dollR", 1100], ["doll", 800]]) { pose(X, girl, name, -1); await wait(X, ms); }
  await wait(X, 500);
  return rest(X);
}

async function play(X) {
  const { Q } = X, low = X.st.D.low, narrow = Q.size === "narrow";
  // (who stood behind the table walks out first; who is before it stays, with the toy in hand)
  const out = clearOut(X, ["girl", "brother"].filter((n) => X.here[n] && X.here[n].y === X.st.y));
  const { left } = X;
  out.catch(() => {});
  const has = (who, what) => !!X.here[who] && what.test(X.here[who].pose), doll = has("girl", /[dD]oll/);
  let holdsCar = has("brother", /[cC]ar$/), car = its(X, "car");
  const top = its(X, "top");
  // the boy on the floor at the table's right end, the girl before its left end
  const girlX = low ? Q.win - 190 : Q.l + 26, boyX = BOY_AT(X), mid = Math.round((Q.l + Q.r) / 2) + 6;
  const from = CAR_AT(X), to = low ? girlX + 26 : Q.l - 4, under = low ? 0 : UNDER, carZ = low ? 8 : 2, grandma = narrow || low ? null : need(X, "grandma"), gd = low ? 1 : -1;
  const girl = need(X, "girl"), boy = need(X, "brother");
  girl.el.style.zIndex = boy.el.style.zIndex = BEFORE;
  const sits = async () => { // she brings a chair, sets it down and sits on it
    grandma.el.style.zIndex = BEFORE;
    await left.grandma;
    await enter(X, grandma, mid + 24, 1, "chairWalk", 90, 300);
    const [cx, cy] = handAt(X, grandma, "chairWalk", -1), chair = put(X, "chair", cx - 8, cy - 16, 1, 6);
    await hand(X, grandma, cx, cy, 1, -1, "freeSmile");
    await holds(X, grandma, chair, cx, 16, 350, -8, -16, -1);
    chair.at = [cx - 8, 0];
    await home(X, grandma, "stand");
    await Promise.all([slide(X, chair, mid + 3, 0, 200), go(X, grandma, mid, "stand", 70)]);
    pose(X, grandma, "chair", -1);
  };
  // (the car still on the sill: he takes it from there on his way)
  const boyComes = async () => {
    await left.brother;
    if (holdsCar || !(car.at[1] > UNDER)) return come(X, "brother", boyX, 1, holdsCar ? "car" : "stand", 100, doll ? 0 : 500);
    await come(X, "brother", Q.win - 16, 1, "stand", 100, 700);
    await hand(X, boy, car.at[0] + 7, SILL + 9, 300, -1, "freeSmile");
    car.style.zIndex = 8;
    await holds(X, boy, car, Q.win - 28, SILL + 6, 300, -6, -8, -1);
    gone(car);
    holdsCar = true;
    await home(X, boy, "car", 1);
    return go(X, boy, boyX, "car", 80);
  };
  const girlComes = async () => { await left.girl; return come(X, "girl", girlX, 1, doll ? "doll" : "stand", 110); };
  await Promise.all([girlComes(), boyComes(), grandma ? sits() : 0, out]);
  pose(X, girl, doll ? "sitDoll" : "sitSmile", gd);
  if (holdsCar) { // the car out of his hands, onto the floor
    const [cx, cy] = handAt(X, boy, "car", -1);
    car = put(X, "car", cx + 6, cy - 8, 1, carZ);
    await hand(X, boy, cx, cy, 1, -1, "crouchFree");
    await holds(X, boy, car, from + 9, under + 9, 400, -9, -9, -1);
  } else { pose(X, boy, "crouchFree", -1); await hand(X, boy, from + 9, under + 9, 300, -1, "crouchFree"); }
  await wait(X, 300);
  // a twist of his fingers, and the top spins
  await home(X, boy, "stand");
  const tx = TOP_AT(X);
  await hand(X, boy, tx - 4, (low ? SILL : 0) + 15, 350, 1, low ? "freeSmile" : "crouchFree");
  await wait(X, 250);
  safe(async () => { for (let i = 0; !X.over; i++) { face(top, i % 2); if (i % 6 === 0) { top.at = [tx + (i % 12 ? 2 : -2), top.at[1]]; top.style.transform = propAt(X, top, ...top.at); } if (!(await X.C.wait(110))) return; } }).catch(() => {});
  await home(X, boy, low ? "stand" : "crouchFree");
  await wait(X, 300);
  // grandmother's feet are up while the car is under her
  const lift = async (x0, x1, ms) => { if (!grandma) return; const near = (Math.abs(x0 - mid) - 34) / Math.abs(x1 - x0); await wait(X, near * ms); pose(X, grandma, "feetUp", -1); await wait(X, (60 / Math.abs(x1 - x0)) * ms); pose(X, grandma, "chair", -1); };
  const roll = (x0, x1) => { const ms = (Math.abs(x1 - x0) / 66) * 1000; return Promise.all([slide(X, car, x1, under, ms), lift(x0, x1, ms)]); };
  // his hand pushes the car under the table, and it rolls out at the other side
  await hand(X, boy, from + 9, under + 9, 300, -1, "crouchFree");
  await wait(X, 300);
  await holds(X, boy, car, from - 9, under + 9, 270, -9, -9, -1);
  const back = home(X, boy, "crouchFree");
  await roll(from - 18, to);
  await back;
  // she stops it, laughs, and pushes it back
  const free = doll ? "sitDollFree" : "sitFree", grab = low ? -9 : 8;
  await hand(X, girl, to + grab, under + 10, 280, gd, free);
  await wait(X, 900);
  await holds(X, girl, car, to + grab + 14, under + 10, 230, -grab, -10, gd);
  const rests = home(X, girl, doll ? "sitDoll" : "sitSmile");
  await roll(to + 14, from);
  await rests;
  await hand(X, boy, from + 9, under + 9, 250, -1, "crouchFree");
  await wait(X, 500);
  await home(X, boy, "laugh");
  await wait(X, 600);
  return rest(X);
}

// what one has in the other hand keeps its place in every pose: "S" poses
const withSlice = (a, name) => (a.twoSlices ? "two" : a.slice && a.who === "brother" ? (name === "laugh" ? "heldLaugh" : "heldS") : a.slice ? `${name}S` : name);
const JUG_UP = FRONT + 12; // the jug stands at the back of the cloth
const PASS = 31; // how high the knife goes from hand to hand: before the chest, under the faces
async function rosca(X) {
  const { Q, P } = X;
  if (X.st.D.low) return along(X);
  const full = Q.size === "full", narrow = Q.size === "narrow", cuts = CUTS[Q.ringName];
  const cups = allOf(X, "cup"), knife = its(X, "knife");
  cups.forEach((c, i) => safe(async () => { await wait(X, i * 400); await steam(X, c); }).catch(() => {}));
  const cutX = (i) => Math.round(Q.ring - Q.ringW / 2 + (cutAt(Q.ringW / 2, cuts[i]) + 0.5) * 2);
  const ringUp = FRONT + 2;
  const M = {};
  const make = (who) => { const a = (M[who] = X.here[who] = actor(X, who)); a.up = FAR; a.el.style.zIndex = BEHIND; return a; };
  // (her small brother stands beside the table's end, where he is seen whole)
  const makeBoy = () => { const a = make("brother"); a.up = 6; a.el.style.zIndex = BEFORE; return a; };
  let ring = its(X, `rosca_${Q.ringName}`), jug = null;
  if (narrow) {
    const girl = make("girl"), uncle = make("uncle");
    await Promise.all([enter(X, girl, Q.seats.girl, 1, "smile", 110), enter(X, uncle, Q.seats.uncle, 1, "stand", 90, 700)]);
  } else {
    // mother and grandmother carry it in together on its board, two hands each
    // at either end: from the card's right end, mother backwards ahead
    const mom = make("mother"), gran = make("grandma"), reach = Q.half + 12, lift = 27, door = endOf(X, 1), start = door + reach, v = 78, late = (2 * reach) / v;
    for (const [a, x, d] of [[mom, start - reach, 1], [gran, start + reach, -1]]) { X.C.place(a, at(X, x), X.st.y - FAR, d); pose(X, a, "bear", d); a.el.style.zIndex = BEFORE - 1; }
    layer(X, mom, BEHIND, (door - Q.r - 12) / v); layer(X, gran, BEHIND, late + (door - Q.r - 12) / v);
    // (what is carried is seen from the card's edge on)
    const clip = document.createElement("div"), y0 = X.st.y - SET_H;
    clip.style.cssText = `position:absolute;left:0;top:0;width:${X.st.W}px;height:${SET_H}px;overflow:hidden;z-index:6;transform:translate(${Math.round(X.st.x0)}px,${Math.round(y0)}px)`;
    clip.innerHTML = `<div style="position:absolute;left:${-Math.round(X.st.x0)}px;top:${-Math.round(y0)}px"></div>`;
    X.run.stage.appendChild(clip);
    X.loose.push(clip);
    const board = put(X, `board_${Q.ringName}`, start, lift, 1, 5);
    ring = put(X, `rosca_${Q.ringName}`, start, lift + 2, 0, 5);
    const load = [[board, 0], [ring, 2]];
    for (const [el] of load) clip.firstChild.appendChild(el);
    unhide(X, mom);
    safe(async () => { await wait(X, late * 1000); unhide(X, gran); }).catch(() => {});
    await Promise.all([go(X, gran, Q.ring + reach, "bear", v), backs(X, mom, Q.ring - reach, "bear", v), ...load.map(([el, dy]) => slide(X, el, Q.ring, lift + dy, ((start - Q.ring) / v) * 1000))]);
    for (const [el] of load) X.run.stage.appendChild(el);
    gone(clip);
    // set down on the table: both bend, and let go
    await wait(X, 300);
    pose(X, mom, "bearLow", 1); pose(X, gran, "bearLow", -1);
    await Promise.all(load.map(([el, dy]) => slide(X, el, Q.ring, FRONT + dy, 600)));
    await wait(X, 300);
    face(board, 0);
    for (const [el] of load) el.style.zIndex = 4;
    // they step to their places, and everybody comes and stands round
    await Promise.all([go(X, mom, Q.seats.mother, "smile", 70), full ? go(X, gran, Q.seats.grandma, "smile", 70) : 0]);
    if (!full) { await walkOff(X, gran, 1, "smile", 120); gran.el.remove(); delete X.here.grandma; delete M.grandma; }
    const father = full ? make("father") : null, girl = make("girl"), uncle = make("uncle"), boy = makeBoy();
    // (the uncle brings the jug of chocolate and sets it down behind the cups)
    const brings = async () => {
      await enter(X, uncle, Q.seats.uncle, 1, full ? "jug" : "stand", 125, 750);
      if (!full) return;
      const [jx, jy] = handAt(X, uncle, "jug", -1);
      jug = put(X, "jug", jx, jy - 8, 0, 6);
      await hand(X, uncle, jx, jy, 1, -1, "freeSmile");
      await holds(X, uncle, jug, Q.jug + 2, JUG_UP + 10, 400, -2, -10, -1);
      jug.style.zIndex = 3;
      await home(X, uncle, "smile");
    };
    await Promise.all([father && enter(X, father, Q.seats.father, 1, "stand", 140), enter(X, girl, Q.seats.girl, 1, "smile", 130, full ? 350 : 0), brings(), enter(X, boy, Q.seats.brother, 1, "smile", 100, 1100)]);
  }
  const { girl, uncle: u, father, mother, grandma: gran, brother: boy } = M;
  const toward = (a, b) => Math.sign(relX(X, b) - relX(X, a)) || 1;
  for (const a of Object.values(M)) pose(X, a, "smile", relX(X, a) < Q.ring ? 1 : -1);
  await wait(X, 600);
  // ---- each cuts a slice; the knife goes from hand to hand, handle first
  const order = full ? [father, girl, gran, u] : [girl, u];
  // the knife is taken up from the cloth beside the board
  const takeUp = async (a) => { await hand(X, a, knife.at[0], knife.at[1] + 13, 280); knife.style.zIndex = 6; };
  // the giver holds the blade, the handle points to the taker
  const pass = async (a, next) => {
    const nd = toward(a, next), mx = Math.round((relX(X, a) + relX(X, next)) / 2);
    face(knife, nd > 0 ? 2 : 1);
    await holds(X, a, knife, mx - nd * 9, PASS, 380, nd * 9, -5, nd);
    await hand(X, next, mx + nd * 9, PASS, 300, -nd);
    await wait(X, 450);
  };
  const take = async (a, el, d) => { // the slice out of its gap, up to the chest
    const [sx, su] = handAt(X, a, "slice", d);
    await hand(X, a, el.at[0], el.at[1] + 5, 260, d);
    await holds(X, a, el, sx, su, 320, 0, -5, d);
    gone(el);
    a.slice = true;
    await home(X, a, "look", 1);
  };
  // (who is by the knife hands it to the girl, where she is the first)
  const near = full ? null : mother || u;
  if (near) { await takeUp(near); await pass(near, girl); } else await takeUp(father);
  for (let i = 0; i < order.length; i++) {
    const a = order[i], gx = cutX(i), d = Math.sign(gx - relX(X, a)) || 1, low = ringUp + 17, high = ringUp + 20, mom = a === girl && mother ? mother : null;
    const other = i === 0 && near ? home(X, near, "smile") : null;
    face(knife, 0);
    await holds(X, a, knife, gx, high, 300, 0, -13, d);
    if (other) await other;
    // (her mother's hand over hers)
    const md = mom ? toward(mom, girl) : 1, mgx = gx - md * 4;
    const both = (up, ms) => Promise.all([holds(X, a, knife, gx, up, ms, 0, -13, d), mom ? hand(X, mom, mgx, up, ms, md, "freeSmile") : 0]);
    if (mom) await hand(X, mom, mgx, high, 350, md, "freeSmile");
    for (let k = 0; k < 2; k++) { await both(low, 200); await both(high, 240); }
    await both(low, 200);
    face(ring, i + 1);
    const slice = put(X, "slice", gx, ringUp, 0, 5);
    await both(high, 200);
    if (mom) await home(X, mom, "smile");
    if (order[i + 1]) await pass(a, order[i + 1]);
    else { // the last lays it down on the cloth, beside the board
      await holds(X, a, knife, Q.knife[1], ON + 13, 400, 0, -13, -1);
      knife.style.zIndex = 5;
    }
    // (grandmother makes room for the uncle, who steps nearer to cut his)
    if (a === gran) a.seat -= 14;
    await take(a, slice, d);
    await wait(X, 550);
    if (a !== u) pose(X, a, "smileS", a.d);
  }
  // ---- the uncle breaks his slice in two, stops, and looks up: something white is in it
  const ud = -1, others = Object.values(M).filter((a) => a !== u);
  for (const [name, ms] of [["join", 500], ["halves", 1200], ["halvesUp", 1400], ["found", 900]]) { pose(X, u, name, ud); await wait(X, ms); }
  // ---- he lifts out something tiny and white and holds it up between two fingers
  pose(X, u, "figS", ud);
  const pointing = () => { for (const a of others) pose(X, a, a === boy ? "pointNear" : withSlice(a, "point"), toward(a, u)); };
  pointing();
  if (boy) safe(async () => { for (let i = 0; i < 6 && !X.over; i++) { X.C.place(boy, boy.x, X.st.y - boy.up - (i % 2 ? 0 : 7), boy.d); await wait(X, 260); } X.C.place(boy, boy.x, X.st.y - boy.up, boy.d); }).catch(() => {});
  await wait(X, 1600);
  if (mother) { for (let i = 0; i < 6; i++) { pose(X, mother, i % 2 ? "clapB" : "clapA", toward(mother, u)); await wait(X, 240); } pose(X, mother, "point", toward(mother, u)); }
  await wait(X, 600);
  // (the two halves go to the one beside him: he needs that hand)
  const to = boy || girl, td = toward(u, to), mx = Math.round((relX(X, u) + relX(X, to)) / 2), by = relX(X, u) + 4;
  const piece = put(X, "broken", by, PASS - 5, 0, 8);
  await hand(X, u, by, PASS, 1, ud, "fig");
  await holds(X, u, piece, mx - td * 2, PASS, 350, td * 2, -5, ud);
  await hand(X, to, mx + td * 5, PASS, 300, -td, to.slice ? "freeS" : "freeSmile");
  await wait(X, 300);
  await home(X, u, "fig", 200);
  const [px, pu] = handAt(X, to, "slice", -td);
  await holds(X, to, piece, px, pu, 250, 0, -5, -td);
  gone(piece);
  if (to.slice) to.twoSlices = true;
  to.slice = true;
  await home(X, to, withSlice(to, "smile"), 1);
  // ---- a hand on his forehead, a shrug, a laugh, and it goes on the table's edge
  pose(X, u, "figBrow", ud);
  await wait(X, 1800);
  pose(X, u, "figShrug", ud);
  for (const a of others) pose(X, a, withSlice(a, "laugh"), toward(a, u));
  await wait(X, 1500);
  // (down to his chest first: no arm crosses his face)
  pose(X, u, "figLow", ud);
  await wait(X, 450);
  const [fx, fy] = handAt(X, u, "figLow", ud), speck = put(X, "speck", fx, fy, 0, 9);
  await hand(X, u, fx, fy, 1, ud, "free");
  await holds(X, u, speck, relX(X, u) + 8, fy - 2, 350, 0, 0, 1);
  await holds(X, u, speck, Q.edge, ON + 14, 500, 0, -4, 1);
  await holds(X, u, speck, Q.edge, ON + 5, 350, 0, -4, 1);
  speck.style.zIndex = 5;
  await wait(X, 500);
  await home(X, u, "smile");
  await wait(X, 300);
  // ---- grandmother fills his cup, on the table between them, and he drinks
  if (gran) {
    const cup = cups[1], cx = cup.at[0], ux = relX(X, u), d = 1, grip = 11, free = withSlice(gran, "free") === "free" ? "freeSmile" : "freeS", [jx, ju] = jug.at;
    await hand(X, gran, jx - 5, ju + grip, 300, d, free);
    await wait(X, 200);
    jug.style.zIndex = 7;
    cup.lifted = true;
    await holds(X, gran, jug, cx - 14, 25 + grip, 400, 5, -grip, d);
    face(jug, 1);
    const stream = put(X, "pour", cx, ON + cup.sp.h - 2, 0, 6);
    await wait(X, 1400);
    face(cup, 0);
    gone(stream);
    cup.lifted = false;
    face(jug, 0);
    await holds(X, gran, jug, jx - 5, ju + grip, 400, 5, -grip, d);
    jug.style.zIndex = 3;
    await home(X, gran, withSlice(gran, "smile"));
    // and a sip: the cup to his mouth for a moment, his eyes free
    await hand(X, u, cx + 5, ON + 5, 300, -1);
    cup.lifted = true;
    await wait(X, 900);
    cup.style.zIndex = 8;
    await holds(X, u, cup, ux - 12, 38, 450, -5, -5, -1);
    cup.style.opacity = 0;
    await home(X, u, "sip", 1);
    await wait(X, 1000);
    cup.style.opacity = 1;
    await hand(X, u, ux - 12, 38, 1, -1);
    await holds(X, u, cup, cx + 5, ON + 5, 450, -5, -5, -1);
    cup.style.zIndex = 5;
    cup.lifted = false;
    await home(X, u, "smile");
  }
  await wait(X, 200);
  return rest(X);
}

async function crumbs(X) {
  await wait(X, 11000);
  return rest(X);
}

// one row of cards, no cards, a narrow phone: on the screen's edge
async function along(X) {
  const { Q } = X, w = Q.win;
  // (side by side on the edge from the start, clear of the ledge and what lies on it)
  const { girl, brother: boy } = X.here;
  await wait(X, 1500);
  // the uncle walks past holding up the tiny figure, the family pointing after him
  const file = ["uncle", "father", "mother", "grandma"].filter((_, i) => i < Math.max(2, Math.floor((X.st.W - 172) / 50)));
  const walkers = file.map((n) => (X.here[n] = actor(X, n)));
  const from = -1, to = w - 172, gap = 38;
  await Promise.all(walkers.map((a, i) => (async () => {
    a.el.style.zIndex = BEFORE;
    await enter(X, a, Math.max(14, to - i * gap), from, i === 0 ? "fig" : i === 1 ? "pointWalk" : "smile", 34, i * (gap / 34) * 1000);
    pose(X, a, i === 0 ? "fig" : i === 1 ? "point" : "laugh", 1);
  })()));
  // (one points, one claps, one laughs; the children look round at it)
  pose(X, girl, "sitDoll", -1); pose(X, boy, "sitCar", -1);
  const claps = async () => { for (let i = 0; i < 9; i++) { if (walkers[2]) pose(X, walkers[2], i % 2 ? "clapB" : "clapA", 1); await wait(X, 260); } };
  await claps();
  pose(X, walkers[0], "figShrug", 1);
  await claps();
  for (const a of walkers) pose(X, a, a === walkers[0] ? "fig" : "smile", -1);
  await Promise.all(walkers.map((a, i) => walkOff(X, a, -1, i ? "smile" : "fig", 60)));
  for (const n of file) delete X.here[n];
  await wait(X, 600);
  return rest(X);
}

const SCENES = { sill, letter, shoe, toys, play, rosca, crumbs };

// ---- one sequence: one scene
const DIARY = () => ({ day: "", n: {} });
// how many sequences this time of this day has had
function countOf(run, ctx) { const { st } = diaryOf(run, "reyes", DIARY); return (st.day === `${ctx.part}:${ctx.dayIndex}` && st.n[`${cell(ctx)}`]) || 0; }
async function show(run, ctx) {
  const last = run.ryRoom && !run.ryRoom.halted ? run.ryRoom.scene : null;
  // (a scene that goes on from the last one follows at once)
  if (!(await run.settle(last && goesOn(last, pickScene(ctx, countOf(run, ctx))) ? 200 : 1500))) return;
  const P = planOf(ctx), D = diaryOf(run, "reyes", DIARY);
  const key = `${ctx.part}:${ctx.dayIndex}`;
  if (D.st.day !== key) D.st = { day: key, n: {} };
  const slot = `${cell(ctx)}`, n = D.st.n[slot] || 0, scene = pickScene(ctx, n);
  // (no time left to tell another from its start: what is there stays till the window ends)
  if (run.ryRoom && !run.ryRoom.halted && !goesOn(run.ryRoom.scene, scene) && run.left() < 5000) { await run.sleep(run.left() + 200); return; }
  diaryMark(D, "n", { ...D.st.n, [slot]: n + 1 });
  const T = THINGS(), next = pickScene(ctx, n + 1);
  const main = chooseCard(run, D.st.card), corner = main && cornerTime(ctx, scene) ? chooseCorner(run, main) : null, card = corner || main;
  if (main) diaryMark(D, "card", main.el);
  const set = {
    phase: ctx.phase, rain: P.rain, storm: P.storm, snow: P.snow, fog: P.fog, clear: P.clear, cloudy: P.cloudy, hot: P.hot, cold: P.cold,
    lamp: scene === "crumbs", corner: !!corner,
  };
  quietRoom(run, corner ? main : null, T, set);
  const X = { run, ctx, P, T, scene, next, left: {}, loose: [], here: {}, over: false };
  const st = await makeStage(run, card, T, set, scene, (fresh) => { X.st = fresh; X.Q = placesOf(fresh.W, !!corner); return startOf(X, scene); });
  if (!st) return;
  run.stage.dataset.pmScene = scene;
  run.stage.dataset.nvTurn = st.turn = (run.ryTurn = (run.ryTurn || 0) + 1);
  const L = { c: card, x0: st.x0 + 8, x1: st.x0 + st.W - 8, y: st.y };
  Object.assign(X, { st, Q: placesOf(st.W, !!corner), L: card ? L : null });
  try {
    await castPass(run, { side: 1, legs: card ? [L] : null, stand: 0 }, async (C) => {
      X.C = C;
      await takeOver(X);
      weather(X);
      stirAll(X);
      return SCENES[scene](X);
    });
  } finally {
    X.over = true;
    if (!X.rested && !run.dead) {
      // (a scroll or a dialog: nobody is kept, the room and its table are)
      st.halted = true;
      Object.assign(st.D, { people: [], things: [], table: !st.D.low && !st.D.corner });
      st.paint();
    }
    for (const el of [...X.loose, ...run.stage.querySelectorAll('[data-pm="pane"]'), ...(X.rested ? [] : run.stage.querySelectorAll('[data-pm="steam"], [data-pm="riders"]'))]) el.remove();
  }
  // what does not go on fades out now, people and things together, not after the
  // core's pause (unless the window ends first: it stays till then)
  const room = run.ryRoom;
  if (X.rested && room && !run.dead && !goesOn(scene, next) && run.left() >= 5000) { closeStage(room); run.ryRoom = null; }
  await run.sleep(300);
}

defineSeason({
  id: "dia-de-reyes-mx",
  name: "Día de Reyes",
  aka: ["Día de los Reyes Magos", "Santos Reyes"],
  since: "0.3.7",
  cultures: ["mexico"],
  date: DATE.fixed(1, 6),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the girl", select: '[data-sf-actor="girl"]' },
    decor: { name: "the room with the window sill", id: "reyes", min: 1 },
  },
  internals: {
    ART, THINGS, people, PEOPLE, POSES, NAMES, ARM, BACK, NEAR, SCENES, LEAD, DAY, sceneOf, goesOn, startOf, letterAt, standFor, armOf, shorten, REACH, leaving, pickScene, planOf, sillOf, wearFor, sillThings,
    person, handOf, placesOf, glassesOf, chooseCard, chooseCorner, cornerTime, roomHtml, roscaArt, boardArt, cutAt, armArt, CUTS, RING_W, RIM, BODY, FRONT, DEPTH, FAR, ON, BACKROW, STEAM, DOLL, SHOE, THING_ART, RY_PAL, SILL, GLASS, LEDGE, nativityArt, PW, HX, PTOP, skyOf,
  },
});

// posadas-mx: Las Posadas, 16 to 24 December (neighbours with thin candles carry the two clay figures to a door, sing and are let in; then a seven-pointed star piñata, hot punch and little bags of sweets; by day the piñata is made, filled and hung)
//
// The cast is one family and their neighbours (the girl, her small brother,
// mother, grandmother, father, the uncle with the moustache and the dog come
// back in the other shows of the family). Each scene plays on one card: a set
// (house front, door, yard branch and rope) drawn as a decoration, and the
// people as walkers on the card's top edge, who always walk in and out. Mary
// and Joseph are small faceless clay figures on a level board and are never
// moved but carried. Nobody is within reach of the stick. No umbrellas.

// ---- art: colours
// s S skin, c a shut eye, m mouth, k dark, H black-brown hair, G grey hair.
// Each person keeps two colours (coat and sleeve) in every weather.
const PM_PAL = {
  ...PAL, s: "#b57c52", S: "#9a6641", c: "#5a3826", m: "#7a3f34", H: "#3a2a22", G: "#c3beb8",
  A: "#c94f6d", B: "#9e3a54", C: "#3f8f7a", D: "#2f6c5c", E: "#7b5ea7", F: "#5d467f", I: "#4d6a8f", J: "#3a516e",
  M: "#8a6a45", N: "#68502f", P: "#b0503a", Q: "#86392a", R: "#d08a2e", T: "#a2681c", U: "#5f7f3a", V: "#46602a",
  X: "#7a8fb5", Z: "#596b90", K: "#b56a8f", L: "#8a4d6d", O: "#6b6b5a", W: "#4e4e3e",
  j: "#3f4456", q: "#5a3d33", t: "#6b6257",
  f: "#ffd23a", g: "#ff8a1e", n: "#f4f2ea", v: "#9db8dc", p: "#e8d7ad", x: "#a7663f", d: "#6f3f27",
  r: "#d63a33", u: "#3f6fd0", b: "#7b4e2c", h: "#a4a4aa", e: "#5f8a3c", l: "#c99a63", a: "#6a4a2a",
  i: "#f08a1f", y: "#f2c443", w: "#d4ac6c", z: "#dfa24c",
  1: "#b9ab92", 2: "#e0b84a", 3: "#a9b53f", 4: "#e8609c", 5: "#f2d13e", 6: "#46a85a", 7: "#3f7fd8", 8: "#f0842a", 9: "#b79b74",
};

// ---- art: one person, facing right
// The grid is 32 wide with the body's middle at column 15, and has 10 clear
// rows above the head for a raised stick or hand. o: kind "adult" | "child"
// (about eight to twelve) | "small" (about five), who (PEOPLE), wx ("mild" |
// "hot" | "cold" | "snow" | "rain"), and the pose.
const PW = 32, PTOP = 10, HX = 11;
const BODY = { adult: { h: 23, torso: 8 }, child: { h: 19, torso: 5 }, small: { h: 17, torso: 4 } };
// the front arm from its shoulder (5, 9): elbow, hand (from the head's left)
const ARM = {
  down: [[5, 12], [5, 14]], fwd: [[6, 12], [7, 14]], chest: [[7, 12], [9, 11]], out: [[8, 11], [11, 11]],
  low: [[7, 12], [9, 14]], high: [[7, 8], [9, 6]], head: [[8, 9], [9, 7]], up: [[8, 10], [10, 7]],
  welcome: [[7, 13], [10, 12]], shoulder: [[8, 10], [11, 12]], small: [[8, 11], [11, 14]], tie: [[8, 10], [11, 9]],
  over: [[8, 7], [10, 3]], raise: [[7, 7], [9, 4]], top: [[8, 6], [11, 1]], mid: [[8, 9], [11, 8]], body: [[8, 8], [11, 5]], deep: [[8, 13], [11, 15]],
  dip: [[8, 9], [11, 8]], lift: [[8, 8], [11, 6]], pocket: [[7, 12], [6, 14]], lip: [[7, 12], [9, 9]], sip: [[8, 12], [6, 8]],
};
// the back arm from its shoulder (2, 9); "behind" reaches back to a child's hand
const BACK = { down: [[1, 12], [1, 14]], behind: [[0, 13], [-3, 15]], fwd: [[4, 12], [7, 11]], basket: [[1, 12], [2, 13]], aside: [[0, 12], [-2, 14]], sip: [[5, 12], [8, 10]] };

function head(g, o, x0, y0, look) {
  const [P, Hl] = pen(g), X = (x) => x0 + x, Y = (y) => y0 + y, h = look.grey ? "G" : "H";
  const row = (a, b, y, c) => Hl(X(a), X(b), Y(y), c);
  row(1, 6, 0, h); row(0, 7, 1, h);
  if (o.view === "back") { for (let y = 2; y <= 5; y++) row(0, 7, y, h); row(1, 6, 6, h); row(2, 5, 7, "s"); }
  else {
    row(0, 7, 2, h); row(2, 7, 2, "s"); P(X(2), Y(2), h);
    for (let y = 3; y <= 5; y++) { row(0, 7, y, "s"); row(0, y < 5 ? 1 : 0, y, h); }
    row(0, 6, 6, "s"); P(X(0), Y(6), "S"); row(1, 5, 7, "s");
    if (o.eyes === "shut" || o.eyes === "smile") { P(X(2), Y(4), "c"); P(X(5), Y(4), "c"); }
    else if (o.eyes !== "blind") { P(X(3), Y(4), "k"); P(X(6), Y(4), "k"); }
    // (the moustache: one row, a row of skin under the eyes, and the mouth shut below it)
    if (look.moustache) { row(3, 6, 6, "H"); if (o.mouth === "smile") { P(X(4), Y(7), "m"); P(X(5), Y(7), "m"); } }
    else if (o.mouth === "sing" || o.mouth === "blow") { P(X(4), Y(6), "m"); P(X(5), Y(6), "m"); P(X(4), Y(7), "m"); P(X(5), Y(7), "m"); }
    else if (o.mouth === "smile") { P(X(3), Y(5), "m"); P(X(4), Y(6), "m"); P(X(5), Y(6), "m"); }
    else { P(X(4), Y(6), "m"); P(X(5), Y(6), "m"); }
  }
  // the hair's shapes: a low bun, a braid, long hair
  if (look.hair === "bun") { P(X(-1), Y(4), h); P(X(-1), Y(5), h); P(X(-2), Y(5), h); P(X(-1), Y(6), h); }
  if (look.hair === "braid") { for (let y = 5; y <= 10; y++) P(X(-1), Y(y), h); P(X(-1), Y(11), "r"); P(X(-2), Y(10), h); }
  if (look.hair === "long") for (let y = 3; y <= 9; y++) { P(X(-1), Y(y), h); if (y > 6) P(X(0), Y(y), h); }
  // the blindfold: a folded cloth over the eyes, knotted behind; or pushed up
  if (o.eyes === "blind") { row(0, 7, 3, "n"); row(0, 7, 4, "v"); P(X(-1), Y(4), "n"); P(X(-2), Y(5), "n"); P(X(-2), Y(6), "v"); }
  if (o.eyes === "up") { row(0, 7, 1, "n"); row(0, 7, 2, "v"); P(X(-1), Y(2), "n"); P(X(-2), Y(3), "n"); }
}

// a limb from a through b to c, two thick, the hand two by two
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

// a child's arm is shorter: what hangs below the shoulder is drawn in
const REACH = { adult: 1, child: 0.75, small: 0.55 };
const shorten = (path, k) => path.map(([x, y]) => [x, y > 9 ? Math.round(9 + (y - 9) * k) : y]);

// what a hand holds, at (x, y) the hand's top left
function held(g, x, y, o) {
  const [P, Hl, V] = pen(g), k = o.hold;
  if (k === "candle") { V(x + 1, y - 4, y - 1, "n"); V(x, y - 3, y - 1, "n"); Hl(x - 1, x + 2, y - 1, "p"); if (o.lit) { P(x, y - 5, "g"); P(x + 1, y - 5, "f"); P(x + 1, y - 6, "f"); P(x, y - 6, "g"); P(x + 1, y - 7, "g"); } }
  if (k === "bag") { P(x + 1, y - 3, "p"); P(x + 3, y - 3, "p"); P(x + 2, y - 2, "d"); Hl(x + 1, x + 3, y - 1, "p"); Hl(x, x + 4, y, "p"); Hl(x, x + 4, y + 1, "p"); Hl(x + 1, x + 3, y + 2, "p"); P(x + 1, y, "r"); P(x + 3, y + 1, "w"); }
  if (k === "cup") { Hl(x - 1, x + 3, y - 2, "x"); Hl(x - 1, x + 3, y - 1, "x"); Hl(x, x + 2, y, "d"); P(x + 1, y - 2, "i"); }
  if (k === "plate") { Hl(x - 1, x + 5, y, "n"); Hl(x, x + 4, y + 1, "v"); for (let i = 0; i < (o.discs == null ? 3 : o.discs); i++) Hl(x - 2 + (i % 2), x + 5 + (i % 2), y - 1 - i, i % 2 ? "y" : "z"); }
  if (k === "disc") { Hl(x - 1, x + 3, y - 3, "z"); Hl(x - 3, x + 5, y - 2, "z"); P(x - 1, y - 2, "y"); P(x + 2, y - 2, "y"); Hl(x - 1, x + 3, y - 1, "x"); }
  if (k === "orange") { Hl(x, x + 1, y - 4, "i"); Hl(x - 1, x + 2, y - 3, "i"); Hl(x - 1, x + 2, y - 2, "i"); Hl(x, x + 1, y - 1, "i"); P(x, y - 5, "e"); }
  if (k === "bowl") { Hl(x - 2, x + 5, y - 2, "x"); Hl(x - 1, x + 4, y - 1, "x"); Hl(x, x + 3, y, "d"); P(x - 1, y - 3, "i"); P(x, y - 3, "i"); P(x + 2, y - 3, "w"); P(x + 3, y - 3, "r"); P(x + 4, y - 3, "3"); }
  // the ladle: its bowl down in the pot, or lifted out of it, full
  if (k === "dip") V(x + 1, y + 2, y + 3, "a");
  if (k === "ladle") { line(g, x + 2, y + 1, x + 5, y + 2, "a"); Hl(x + 5, x + 8, y + 3, "a"); Hl(x + 5, x + 8, y + 2, "r"); P(x + 6, y + 1, "i"); }
  if (k === "brush") { line(g, x + 1, y, x + 4, y + 1, "a"); P(x + 5, y + 1, "n"); P(x + 6, y + 1, "n"); P(x + 5, y + 2, "n"); }
  // a strip of fringed paper, hanging from the fingers
  if (k === "strip") { for (let i = -1; i <= 3; i++) Hl(x + 1, x + 7, y + i, i === 1 ? "n" : "4"); for (let k = 1; k <= 7; k += 2) V(x + k, y + 4, y + 5, "4"); }
  if (k === "rope") { line(g, x + 1, y, x + 2, y - 2, "p"); V(x, y + 2, y + 5, "p"); }
  // the stick, a forearm and a half, a ribbon wound on it
  if (o.stick) {
    const [sx, sy] = o.stick;
    line(g, x + 1, y, x + 1 + sx, y + sy, "a"); line(g, x + 1, y + 1, x + 1 + sx, y + 1 + sy, "l");
    for (const t of [0.4, 0.7]) { P(Math.round(x + 1 + sx * t), Math.round(y + sy * t), "r"); P(Math.round(x + 1 + sx * t), Math.round(y + 1 + sy * t), "5"); }
  }
}

function person(o) {
  const look = o.look, kind = look.kind, B = BODY[kind], [C, D] = look.c;
  const rows = PTOP + B.h, g = grid(PW, rows), [P, Hl, V] = pen(g);
  const crouch = o.crouch || o.sit, legRows = B.h - 8 - B.torso, dy = crouch ? Math.max(1, legRows - 2) : 0;
  const x0 = HX + (o.lean || 0), y0 = PTOP + dy, wx = o.wx || "mild";
  const coat = wx === "cold" || wx === "snow" || wx === "rain", short = wx === "hot";
  const X = (x) => x0 + x, Y = (y) => y0 + y, wide = kind === "adult" ? [1, 6] : [1, 5];
  const bot = 7 + B.torso, footY = rows - 1;
  // the back arm, behind the body
  const bk = shorten(BACK[o.bk || "down"], REACH[kind]);
  const behind = arm(g, x0, y0, [2, 9], bk, D, short);
  if (o.hold2) held(g, behind[0], behind[1], { hold: o.hold2 });
  // the stick at rest: upright in her lowered hand, clear of the skirt
  if (o.rest) { const [x, y] = behind; V(x, y - 2, y + 7, "l"); P(x, y + 3, "r"); P(x, y + 4, "5"); P(x, y + 6, "r"); P(x, y, "s"); P(x, y + 1, "s"); }
  // the legs
  const leg = look.skirt ? "s" : "j", shoe = "k";
  if (o.sit) {
    Hl(HX + 2, HX + 10, footY - 2, look.skirt ? "q" : "j"); Hl(HX + 2, HX + 10, footY - 1, look.skirt ? "q" : "j"); Hl(HX + 10, HX + 11, footY - 1, shoe); Hl(HX + 9, HX + 11, footY, shoe);
  } else if (o.crouch) {
    Hl(HX + 1, HX + 7, footY - 2, look.skirt ? "q" : "j"); Hl(HX + 4, HX + 7, footY - 1, look.skirt ? "s" : "j"); Hl(HX + 1, HX + 3, footY, shoe); Hl(HX + 5, HX + 8, footY, shoe);
  } else {
    const [a, b] = o.legs || [0, 0], n = footY - (PTOP + bot + 1);
    for (let i = 0; i < n; i++) {
      const y = PTOP + bot + 1 + i, t = n > 1 ? i / (n - 1) : 1, A = Math.round(a * t), Bb = Math.round(b * t);
      Hl(HX + 2 + A, HX + 3 + A, y, leg); Hl(HX + 4 + Bb, HX + 5 + Bb, y, leg);
    }
    Hl(HX + 1 + a, HX + 3 + a, footY, shoe); Hl(HX + 4 + b, HX + 6 + b, footY, shoe);
  }
  // the body: a shirt or a dress, a coat when it is cold or wet
  for (let y = 8; y <= bot; y++) { Hl(X(wide[0]), X(wide[1]), Y(y), C); P(X(wide[0]), Y(y), D); }
  if (look.skirt) for (let y = bot + 1; y <= bot + (kind === "adult" ? 4 : 2) && Y(y) < footY - (o.crouch || o.sit ? 2 : 0); y++) { const s = y - bot > 2 ? 1 : 0; Hl(X(wide[0] - s), X(wide[1] + s), Y(y), "q"); }
  else if (!crouch) Hl(X(wide[0]), X(wide[1]), Y(bot), "t");
  if (coat) for (let y = bot; y <= bot + (kind === "adult" ? 3 : 2) && Y(y) < footY - 1; y++) { Hl(X(wide[0] - 1), X(wide[1] + 1), Y(y), C); P(X(wide[0] - 1), Y(y), D); P(X(wide[1] - 1), Y(y), D); }
  if (look.shawl && !short) { Hl(X(0), X(7), Y(8), "1"); Hl(X(0), X(7), Y(9), "1"); Hl(X(1), X(4), Y(10), "1"); Hl(X(0), X(2), Y(11), "1"); P(X(0), Y(12), "1"); }
  if (wx === "cold" || wx === "snow") { Hl(X(1), X(6), Y(8), "2"); P(X(1), Y(9), "2"); P(X(0), Y(9), "2"); P(X(0), Y(10), "2"); P(X(-1), Y(11), "2"); }
  // the head; in rain the coat's hood, the face and the fringe free
  head(g, o, x0 + (o.head || 0), y0 + (o.nodHead || 0), look);
  if (wx === "rain" && o.view === "back") {
    // from behind the hood covers the whole head; the blindfold's knot on it
    for (let y = -1; y <= 7; y++) Hl(x0 - (y > -1 ? 1 : 0), x0 + (y > -1 ? 8 : 7), y0 + y, C);
    Hl(x0 + 3, x0 + 4, y0 + 4, "n"); P(x0 + 3, y0 + 5, "v"); P(x0 + 4, y0 + 6, "n");
  } else if (wx === "rain") {
    const hx = x0 + (o.head || 0);
    Hl(hx, hx + 7, y0 - 1, C); Hl(hx - 1, hx + 8, y0, C); Hl(hx - 1, hx + 8, y0 + 1, C); Hl(hx - 1, hx + 1, y0 + 2, C);
    for (let y = 2; y <= 7; y++) { P(hx - 1, y0 + y, C); P(hx, y0 + y, C); P(hx + 1, y0 + y, y > 2 && y < 7 ? D : C); }
    P(hx + 8, y0 + 2, C); Hl(hx, hx + 2, y0 + 8, C);
  }
  // the front arm and what it holds
  const path = o.f === "hold" ? [[7, 10], [9, 8]] : shorten(ARM[o.f || "down"], REACH[kind]), hand = arm(g, x0, y0, [5, 9], path, D, short);
  held(g, hand[0], hand[1], o);
  // the other hand cupped before the flame
  if (o.hand2) { const [hx, hy] = hand; for (let y = hy - 7; y <= hy - 4; y++) Hl(hx + 3, hx + 4, y, "s"); P(hx + 2, hy - 4, "s"); line(g, X(7), Y(12), hx + 3, hy - 3, D); }
  // snow lies on the shoulders, never on a head
  if (wx === "snow") { Hl(X(-1), X(1), Y(8), "n"); Hl(X(6), X(8), Y(8), "n"); P(X(-1), Y(9), "v"); P(X(0), Y(9), "n"); P(X(7), Y(9), "v"); }
  // the aunt's basket on her back arm
  if (o.basket) { Hl(X(-3), X(1), Y(11), "a"); P(X(-4), Y(12), "a"); P(X(2), Y(12), "a"); for (let y = 13; y <= 15; y++) Hl(X(-4), X(2), Y(y), y % 2 ? "l" : "a"); for (const [k, c] of [[-3, "p"], [-1, "p"], [1, "p"]]) P(X(k), Y(12), c); }
  // what was gathered, in the shirt front
  if (o.full) { Hl(X(3), X(7), Y(11), "i"); P(X(4), Y(10), "i"); P(X(6), Y(10), "w"); P(X(5), Y(11), "r"); Hl(X(3), X(7), Y(12), C); Hl(X(3), X(7), Y(13), D); }
  return out(g);
}

// ---- the people, each one's look (the family keeps these in the other shows)
const PEOPLE = {
  girl: { kind: "child", c: ["A", "B"], hair: "braid", skirt: true },     // the girl, about eight
  brother: { kind: "small", c: ["C", "D"] },                              // her small brother, about five
  mother: { kind: "adult", c: ["E", "F"], hair: "bun", skirt: true },     // their mother
  grandma: { kind: "adult", c: ["I", "J"], hair: "bun", skirt: true, grey: true, shawl: true }, // their grandmother
  father: { kind: "adult", c: ["M", "N"] },                               // their father
  uncle: { kind: "adult", c: ["P", "Q"], moustache: true },               // the uncle with the moustache
  aunt: { kind: "adult", c: ["R", "T"], hair: "long", skirt: true },      // an aunt
  cousin: { kind: "child", c: ["U", "V"] },                               // a cousin of twelve
  neighbour: { kind: "child", c: ["X", "Z"] },                            // the older neighbour child
  neighbour2: { kind: "child", c: ["K", "L"], hair: "long", skirt: true },// the other neighbour child
  old: { kind: "adult", c: ["O", "W"], grey: true },                      // an old neighbour
};

// ---- the poses, by name; a name in WALKS also has its two walking frames
const POSES = {
  stand: {},
  candle: { f: "chest", hold: "candle", lit: 1 }, cupped: { f: "chest", hold: "candle", lit: 1, hand2: 1 },
  low: { f: "low", hold: "candle", lit: 1, hand2: 1 }, singLow: { f: "low", hold: "candle", lit: 1, hand2: 1, mouth: "sing" },
  unlit: { f: "chest", hold: "candle" }, give: { f: "out", hold: "candle", lit: 1 }, take: { f: "out", hold: "candle" },
  sing: { f: "chest", hold: "candle", lit: 1, mouth: "sing" }, singCupped: { f: "chest", hold: "candle", lit: 1, hand2: 1, mouth: "sing" },
  blow: { f: "chest", hold: "candle", lit: 1, mouth: "blow" },
  shake: { f: "chest", hold: "candle", lit: 1, eyes: "smile", mouth: "smile", head: -2 }, shake2: { f: "chest", hold: "candle", lit: 1, eyes: "smile", mouth: "smile", head: 2 },
  link: { bk: "behind", f: "chest", hold: "candle", lit: 1 }, linkUnlit: { bk: "behind", f: "chest", hold: "candle" }, linkTake: { bk: "behind", f: "out", hold: "candle" },
  linkSing: { bk: "behind", f: "chest", hold: "candle", lit: 1, mouth: "sing" }, linkCupped: { f: "chest", hold: "candle", lit: 1, hand2: 1 },
  little: { f: "hold" }, littleSing: { f: "hold", mouth: "sing", eyes: "shut", nodHead: -1 },
  bag: { f: "chest", hold: "bag" }, reach: { f: "out" }, got: { f: "out", hold: "bag" }, pocket: { f: "pocket" }, thanks: { f: "up", hold: "bag", mouth: "smile" },
  // at the piñata
  point: { f: "out", mouth: "sing" }, cheer: { f: "up", mouth: "sing" },
  blind: { eyes: "blind" }, blindBack: { view: "back" }, blindStick: { eyes: "blind", f: "chest", stick: [6, -5] },
  listen: { eyes: "blind", f: "chest", stick: [6, -5], head: 2, nodHead: 1 },
  wind: { eyes: "blind", f: "high", stick: [0, -9], lean: -1 }, swing: { eyes: "blind", f: "high", stick: [7, -7], lean: 1, legs: [-1, 1] },
  hit: { eyes: "blind", f: "raise", stick: [7, -8], lean: 1, legs: [-1, 1] },
  crouch: { crouch: 1, f: "low" }, crouchFull: { crouch: 1, f: "low", full: 1 },
  sit: { sit: 1, f: "low" }, sitReach: { sit: 1, f: "out", lean: 3 }, sitPass: { sit: 1, f: "out", lean: 3, hold: "disc" }, sitOne: { sit: 1, f: "chest", hold: "disc", mouth: "smile" },
  sitFull: { sit: 1, f: "chest", full: 1, mouth: "smile" }, sitOffer: { sit: 1, f: "up", hold: "orange", full: 1, mouth: "smile" },
  upStand: { eyes: "up" }, upReach: { eyes: "up", f: "out" }, upCrouch: { eyes: "up", crouch: 1, f: "up" }, upOrange: { eyes: "up", crouch: 1, f: "up", hold: "orange", mouth: "smile" },
  // the aunt
  // (the stick waits in her other hand while she ties and turns)
  withStick: { bk: "aside", rest: 1 }, tie: { f: "tie", bk: "aside", rest: 1 }, handStick: { f: "out", stick: [4, -8] }, onShoulder: { f: "shoulder" }, turnSmall: { f: "small", bk: "aside", rest: 1 },
  basket: { bk: "basket", basket: 1 }, basketGive: { bk: "basket", basket: 1, f: "out", hold: "bag" },
  // making and filling
  dab: { f: "out", hold: "brush" }, fixTop: { f: "top" }, fixMid: { f: "mid" }, fixLow: { f: "deep", lean: 2 }, steady: { f: "out", eyes: "open", mouth: "smile" },
  paste: { f: "chest", hold: "strip" }, paste2: { f: "body", hold: "strip" },
  bowl: { f: "chest", hold: "bowl", bk: "fwd" }, pour: { f: "over", hold: "bowl", bk: "fwd" },
  rope: { f: "chest", hold: "rope" }, throwR: { f: "up", hold: "rope" }, tieR: { f: "out", hold: "rope" }, pull: { f: "high", bk: "fwd", hold: "rope" }, pull2: { f: "chest", bk: "fwd", hold: "rope" },
  // the door, the punch and the buñuelos
  welcome: { f: "welcome", mouth: "smile" },
  ladle: { f: "dip", hold: "dip", bk: "fwd", hold2: "cup" }, ladle2: { f: "lift", hold: "ladle", bk: "fwd", hold2: "cup" }, serve: { f: "out", hold: "cup" },
  cup: { f: "chest", hold: "cup", bk: "fwd" }, cupBlow: { f: "lip", hold: "cup", bk: "fwd", mouth: "blow", nodHead: 1 }, sip: { f: "sip", hold: "cup", bk: "sip", eyes: "shut" },
  plate: { f: "chest", hold: "plate", discs: 4, bk: "fwd" }, offer4: { f: "out", hold: "plate", discs: 4, bk: "fwd" }, offer3: { f: "out", hold: "plate", discs: 3, bk: "fwd" }, offer2: { f: "low", hold: "plate", discs: 2, bk: "fwd" }, offer1: { f: "low", hold: "plate", discs: 1, bk: "fwd" }, plate1: { f: "chest", hold: "plate", discs: 1, bk: "fwd" }, plate0: { f: "chest", hold: "plate", discs: 0, bk: "fwd" },
  one: { f: "out", hold: "disc" }, two: { f: "chest", hold: "disc", bk: "behind", hold2: "disc" },
};
const WALKS = ["stand", "candle", "cupped", "unlit", "link", "linkUnlit", "linkCupped", "sing", "little", "bag", "basket", "rope", "welcome", "low", "withStick", "upStand"];
const CARRY = ["candle", "cupped", "unlit", "stand", "bag"];
const LEGS = [[-1, 1], [0, 0]];
const POSE_LIST = {
  girl: ["stand", "bag", "little", "got", "reach", "pocket", "point", "cheer", "blind", "blindBack", "blindStick", "listen", "wind", "swing", "hit", "crouch", "crouchFull", "upStand", "upReach", "upCrouch", "upOrange", "steady", "sit"],
  neighbour: ["stand", "bag", "got", "reach", "pocket", "point", "cheer", "blind", "blindBack", "blindStick", "listen", "wind", "swing", "hit", "crouch", "crouchFull", "upStand", "upReach", "upCrouch", "upOrange", "sit", "sitReach", "sitPass", "sitOne"],
  brother: ["stand", "little", "littleSing", "got", "reach", "bag", "point", "blind", "blindBack", "blindStick", "wind", "swing", "sit", "sitFull", "sitOffer", "one", "two", "cheer"],
  mother: ["stand", "candle", "unlit", "cupped", "link", "linkUnlit", "linkTake", "linkSing", "linkCupped", "sing", "singCupped", "low", "singLow", "blow", "take", "give", "got", "reach", "bag", "plate", "offer4", "offer3", "offer2", "offer1", "plate1", "plate0"],
  grandma: ["stand", "candle", "unlit", "cupped", "sing", "singCupped", "low", "singLow", "blow", "take", "give", "got", "reach", "bag", "cup", "cupBlow", "sip"],
  neighbour2: ["stand", "candle", "unlit", "cupped", "sing", "singCupped", "low", "singLow", "blow", "take", "give", "got", "reach", "bag"],
  old: ["stand", "candle", "unlit", "cupped", "sing", "singCupped", "low", "singLow", "blow", "take", "give", "got", "reach", "bag", "shake", "shake2", "thanks", "cup", "sip"],
  aunt: ["stand", "withStick", "tie", "handStick", "onShoulder", "turnSmall", "basket", "basketGive", "dab", "fixTop", "fixMid", "fixLow", "reach"],
  uncle: ["stand", "welcome", "ladle", "ladle2", "serve", "bowl", "pour"],
  cousin: ["stand", "point", "cheer", "crouch", "crouchFull", "sit", "sitReach", "sitOne", "reach", "paste", "paste2", "fixLow"],
  father: ["stand", "rope", "throwR", "tieR", "pull", "pull2"],
};
// A sheet's frame names: each pose, and after a walking one its two steps.
const NAMES = Object.fromEntries(Object.entries(POSE_LIST).map(([who, list]) => [who, list.flatMap((n) => (WALKS.includes(n) ? [n, `${n}.w`, `${n}.w2`] : [n]))]));
const frameOpts = (name) => { const [n, w] = name.split("."); return w ? { ...POSES[n], legs: LEGS[w === "w" ? 0 : 1] } : POSES[n]; };
const personFrames = (who, wx) => NAMES[who].map((n) => person({ ...frameOpts(n), look: PEOPLE[who], wx }));
// In fog the candles are seen first: a sheet with the flames alone.
// (padded as wide as an outlined one, for the swap to the walker)
const flames = (frames) => frames.map((f) => { const blankRow = ".".repeat(f[0].length + 2); return [blankRow, ...f.map((r) => `.${r.replace(/[^fg.]/g, ".")}.`), blankRow]; });

// ---- the board: carried between two children who face each other
// The clay figures on it: Mary a blue shape seated on the grey donkey, Joseph
// a brown shape with a staff beside them; no faces. cover: a plain cloth over
// the figures in the rain.
const BOARD = 22; // its length
function board(g, x, y, cover) {
  const [P, Hl, V] = pen(g);
  Hl(x, x + BOARD, y, "l"); Hl(x + 1, x + BOARD - 1, y + 1, "a");
  Hl(x - 2, x - 1, y, "a"); Hl(x + BOARD + 1, x + BOARD + 2, y, "a");
  for (let i = 2; i <= 19; i += 3) { P(x + i, y - 1, "e"); P(x + i + 1, y - 1, "e"); }
  if (cover) { for (let k = 0; k < 8; k++) Hl(x + 4 + Math.max(0, 5 - k), x + 19 - Math.max(0, 3 - k), y - 8 + k, k === 7 ? "v" : "n"); return; }
  // the donkey
  Hl(x + 1, x + 7, y - 3, "h"); Hl(x + 1, x + 7, y - 2, "h"); P(x + 1, y - 1, "h"); P(x + 3, y - 1, "h"); P(x + 6, y - 1, "h");
  Hl(x + 7, x + 9, y - 5, "h"); Hl(x + 7, x + 9, y - 4, "h"); P(x + 7, y - 6, "h"); P(x, y - 2, "h");
  // Mary, seated on it
  Hl(x + 3, x + 4, y - 8, "u"); Hl(x + 3, x + 4, y - 7, "u"); Hl(x + 2, x + 5, y - 6, "u"); Hl(x + 2, x + 5, y - 5, "u"); Hl(x + 2, x + 6, y - 4, "u");
  // Joseph, as tall as she is: a head on a plain cone; his staff stands by itself
  Hl(x + 12, x + 13, y - 8, "x"); Hl(x + 12, x + 13, y - 7, "x"); for (let k = y - 6; k < y; k++) Hl(x + (k > y - 3 ? 11 : 12), x + (k > y - 5 ? 14 : 13), k, "b");
  V(x + 18, y - 9, y - 1, "l");
}
const BW = 52;
function pair(o) {
  const rows = PTOP + BODY.child.h, g = grid(BW, rows), low = o.low ? 2 : 0;
  const kid = (who) => person({ look: PEOPLE[who], wx: o.wx, legs: o.legs, f: low ? "low" : "chest", bk: "fwd", crouch: low });
  const left = kid("neighbour"), right = mirror(kid("girl"));
  // person() has the body's middle at column 15; mirrored, at PW - 1 - 15
  const put = (f, dx) => f.forEach((r, y) => [...r].forEach((c, x) => { if (c !== "." && g[y] && x + dx >= 0 && x + dx < BW) g[y][x + dx] = c; }));
  put(left, 12 - 15); put(right, 40 - (PW - 16));
  const y = PTOP + (low ? 14 : 11);
  board(g, 15, y, o.wx === "rain");
  const [P] = pen(g);
  for (const x of [13, 14, 38, 39]) { P(x, y, "s"); P(x, y + 1, "s"); }
  return out(g);
}
const PAIR_NAMES = ["stand", "stand.w", "stand.w2", "low"];
const pairFrames = (wx) => PAIR_NAMES.map((n) => pair({ wx, low: n === "low", legs: n.includes(".") ? LEGS[n.endsWith(".w") ? 0 : 1] : undefined }));
// the board alone (on its stool, and on the table inside the door)
const boardArt = (cover) => { const g = grid(BOARD + 5, 12); board(g, 2, 10, cover); return out(g); };

// ---- the family's dog: short-haired, brown
function dog(o) {
  const g = grid(20, 13), [P, Hl, V] = pen(g), sit = o.sit;
  const hx = o.sniff ? 13 : 12, hy = o.sniff ? 7 : o.up ? 1 : 2;
  if (sit) { for (let y = 6; y <= 10; y++) Hl(4 + Math.max(0, 8 - y), 11, y, "b"); Hl(3, 12, 11, "b"); V(10, 7, 11, "a"); V(12, 8, 11, "b"); P(2, 11, "b"); P(1, 10, "b"); }
  else {
    Hl(4, 13, 6, "b"); Hl(3, 13, 7, "b"); Hl(3, 12, 8, "b"); P(2, 5, "b"); P(2, 6, "b"); P(1, 4, "b");
    const [a, b] = o.legs || [0, 0];
    V(4 + a, 9, 11, "b"); V(6 - a, 9, 11, "a"); V(11 + b, 9, 11, "b"); V(13 - b, 9, 11, "a");
  }
  if (o.raised) {
    // the nose up towards the rope
    Hl(15, 16, 0, "b"); P(17, 0, "k"); Hl(14, 17, 1, "b"); Hl(11, 16, 2, "b"); Hl(10, 16, 3, "b"); Hl(10, 14, 4, "b"); P(14, 2, "k"); V(10, 3, 6, "a"); V(9, 4, 6, "a");
  } else {
  for (let y = 0; y < 4; y++) Hl(hx, hx + (y > 1 ? 6 : 4), hy + y, "b");
  Hl(hx - 1, hx, hy, "a"); V(hx - 1, hy + 1, hy + 2, "a"); P(hx + 3, hy + 1, "k"); P(hx + 6, hy + 2, "k"); P(hx + 4, hy + 3, o.chew ? "m" : "a");
  }
  // the neck joins the head to the chest
  if (sit) { Hl(10, 14, 5, "b"); Hl(11, 13, 6, "b"); Hl(11, 12, 7, "b"); } else Hl(11, 13, 5, "b");
  return out(g);
}
const DOG = { stand: {}, walk: { legs: [-1, 1] }, walk2: { legs: [1, -1] }, sniff: { sniff: 1 }, chew: { chew: 1 }, look: { sit: 1, up: 1 }, lookUp: { sit: 1, raised: 1 } };
const DOG_NAMES = Object.keys(DOG);

// ---- the star piñata: a round body in fringed paper and seven paper cones
// mix: 0..8 (the evening's colours); n: cones on it; cover: 0 to 4 strips of
// paper on its right half (4: covered); cut: cones knocked off; open: the body
// burst; turn: how wide it shows as it turns on its rope (1: from the front,
// -1: from behind); wind: the tassels stream to one side; snow on top.
const PINATA_COLOURS = ["4", "5", "6", "7", "8"];
const mixOf = (k) => { const off = k % 5, step = k < 5 ? 1 : 2; return Array.from({ length: 7 }, (_, i) => PINATA_COLOURS[(off + i * step) % 5]); };
const CONE_DEG = Array.from({ length: 7 }, (_, i) => -90 + (i * 360) / 7);
const CONE_ORDER = [0, 1, 2, 6, 5, 4, 3], CUT = [3, 2]; // the order they are fixed on in; the two knocked off
const STAR_R = 6, STAR_L = 9;
// where cone i's middle is, in px from the star's middle (y down)
const coneMid = (i) => { const a = (CONE_DEG[i] * Math.PI) / 180, k = 2 * (STAR_R + STAR_L / 2 + 0.5); return [Math.cos(a) * k, Math.sin(a) * k]; };
function pinata(o) {
  const R = o.r || STAR_R, L = o.len || STAR_L, S = 2 * (R + L) + 13, c = (S - 1) / 2, g = grid(S, S), [P] = pen(g);
  const col = mixOf(o.mix || 0), n = o.n == null ? 7 : o.n, turn = o.turn == null ? 1 : o.turn;
  const on = o.only != null ? [o.only] : CONE_ORDER.slice(0, n).filter((i) => !(o.cut || []).includes(i));
  const at = (x, y, ch) => P(Math.round(x), Math.round(y), ch);
  for (const i of on) {
    const a = (CONE_DEG[i] * Math.PI) / 180, dx = Math.cos(a), dy = Math.sin(a);
    for (let t = R; t <= R + L; t += 0.5) {
      const half = Math.max(0, (1 - (t - R) / L) * R * 0.5);
      for (let w = -half; w <= half; w += 0.5) at(c + (dx * t - dy * w) * turn, c + dy * t + dx * w, [2, 5].includes(Math.round(t - R)) ? "n" : col[i]);
    }
    // the tassel: loose streamers hanging from the tip (blown to the left in the wind)
    const tx = c + dx * (R + L) * turn, ty = c + dy * (R + L), second = col[(i + 3) % 7], third = col[(i + 1) % 7];
    if (o.wind) { for (let k = 0; k <= 6; k++) { const d = k > 4 ? 1 : 0; at(tx - k, ty + d, second); if (k < 6) at(tx - k, ty + 2 + d, third); } }
    else if (i) for (let k = 0; k < (o.r ? 4 : 7); k++) { at(tx, ty + k, second); if (k < 5 && !o.r) at(tx + 1, ty + k, third); }
    else for (const [x, y] of [[-1, 0], [-2, 1], [1, 0], [2, 1], [3, 2], [3, 3], [4, 4], [4, 5]]) at(tx + x, ty + y, second);
  }
  // the body: a ball, its rim dark against the cones, its rows of fringe bowed
  if (o.only == null) for (let y = -R - 1; y <= R + 1; y++) for (let x = -R - 1; x <= R + 1; x++) {
    const d2 = x * x + y * y, tear = x + y - ((x - y + 40) % 4 < 2 ? 2 : 5);
    if (d2 > (R + 1) * (R + 1) + 2) continue;
    if (o.open && tear > 0) { if (tear < 4) at(c + x, c + y, "d"); else P(Math.round(c + x), Math.round(c + y), "."); continue; }
    if (d2 > R * R + 1) { at(c + x, c + y, "q"); continue; }
    const band = y + R + Math.round((x * x) / (R * 2.4)), bare = o.cover != null && x > o.cover * (R / 4);
    at(c + x, c + y, bare ? "9" : x < -1 && y < -2 && d2 > 14 && d2 < 26 && x + y > -7 ? "n" : band % 3 === 2 ? "n" : col[((band / 3) | 0) % 7]);
  }
  // snow lies on whatever is uppermost
  if (o.snow) for (let x = 0; x < S; x++) { const y = g.findIndex((r) => r[x] !== "."); if (y >= 0 && y < c) { g[y][x] = "n"; if (x % 3) P(x, y + 1, "n"); } }
  return out(g);
}
// one fallen cone, in each of the five colours
const CONE = PINATA_COLOURS.map((ch) => ["......KKK", "...KKnKKK", "KKKKKnKKK", "...KKnKKK", "......KKK"].map((r) => r.replace(/K/g, ch)));
const coneFrame = (mix, i) => PINATA_COLOURS.indexOf(mixOf(mix)[i]);
// one knocked off lies with its two streamers, in the colours they have on the star
const FALLEN = [1, 2].flatMap((step) => CONE.map((rows, c) => [".....", "sss..", "...ss", "..ttt", "ttt.."].map((t, y) => t.replace(/s/g, PINATA_COLOURS[(c + 3 * step) % 5]).replace(/t/g, PINATA_COLOURS[(c + step) % 5]) + rows[y])));
// as it drops: upright, its base down and the streamers trailing above, so narrow that it passes nobody's face
const DROP = FALLEN.map((rows) => Array.from({ length: rows[0].length }, (_, y) => rows.map((r, x) => rows[rows.length - 1 - x][y]).join("")));
const fallenFrame = (mix, i) => coneFrame(mix, i) + (mix < 5 ? 0 : 5);
const FRUIT = [
  [".ie.", "iiii", "iiii", ".ii."],                // an orange
  [".e.", "iii", "iii"],                          // a mandarin
  ["3333333", "33a33a3"],                         // sugar cane
  [".www..ww.", "pwwwwwwww", "wwwwwwwww", ".www..ww."], // a peanut in its shell, its waist seen
  ["r.44.r", "rr44rr", "r.44.r"],                 // a wrapped sweet
];
const COIL = [".ppp...", "p...p..", "p...p..", ".ppp.p.", "...p..p"]; // the rope's end, as it is thrown
const NOTE = (ch) => ["...KK", "...K.K", "...K..", ".KKK..", "KKKK..", ".KK..."].map((r) => r.padEnd(6, ".").replace(/K/g, ch));
const BANG = [".y.", ".y.", ".y.", ".y.", "...", "...", "...", ".y."]; // (one pixel wide, the background seen between stroke and dot)

// ---- the art sets: one per weather, painted on first use
const VARIANTS = ["mild", "hot", "cold", "snow", "rain"];
const peopleArt = (wx) => ({
  ...Object.fromEntries(Object.keys(PEOPLE).map((who) => [who, { frames: personFrames(who, wx), pal: PM_PAL }])),
  pair: { frames: pairFrames(wx), pal: PM_PAL },
});
const ARTS = Object.fromEntries(VARIANTS.map((wx) => [wx, peopleArt(wx)]));
// An evening's star in its three states of weather: whole, two cones off, open,
// then turning on its rope; its making (cones on, strips of paper); its single cones.
const TURN = [1, 0.8, 0.45, 0.1, -0.45, -0.8, -1], STAR_N = 2 + TURN.length;
const starFrames = (o) => [pinata(o), pinata({ ...o, cut: CUT }), pinata({ ...o, cut: CUT, open: true }), ...TURN.slice(1).map((turn) => pinata({ ...o, turn }))];
const MAKING = [[3, 0], [3, 1], [4, 1], [4, 2], [5, 2], [5, 3], [6, 3], [6, 4], [7, 4]];
const LOOK3 = [{}, { wind: 1 }, { snow: 1 }];
const starDefs = (mix) => ({
  star: { frames: LOOK3.flatMap((w) => starFrames({ mix, ...w })), pal: PM_PAL },
  making: { frames: LOOK3.flatMap((w) => MAKING.map(([n, cover]) => pinata({ mix, ...w, n, cover }))), pal: PM_PAL },
  part: { frames: Array.from({ length: 7 }, (_, i) => pinata({ mix, only: i })), pal: PM_PAL },
});
const STARS = Array.from({ length: 9 }, (_, m) => starDefs(m));
const THINGS = {
  small: { frames: starFrames({ mix: 2, r: 4, len: 6 }).slice(0, 3), pal: PM_PAL },
  cone: { frames: CONE, pal: PM_PAL }, fallen: { frames: FALLEN, pal: PM_PAL }, drop: { frames: DROP, pal: PM_PAL },
  ...Object.fromEntries(FRUIT.map((f, i) => [`fruit${i}`, { frames: [f], pal: PM_PAL }])),
  coil: { frames: [COIL], pal: PM_PAL }, note: { frames: [NOTE("y")], pal: PM_PAL }, noteIn: { frames: [NOTE("u")], pal: PM_PAL }, bang: { frames: [BANG], pal: PM_PAL },
  board: { frames: [boardArt(false), boardArt(true)], pal: PM_PAL },
  dog: { frames: DOG_NAMES.map((n) => dog(DOG[n])), pal: PM_PAL },
};
const lights = Object.fromEntries(["mother", "grandma", "neighbour2", "old"].map((who) => [who, { frames: flames(ARTS.mild[who].frames), pal: PM_PAL, ring: false }]));
const stars = STARS.map((d) => lazyArt(d)); // only the evening's own is painted
const things = lazyArt(THINGS), lamps = lazyArt(lights);
const crowd = Object.fromEntries(VARIANTS.map((wx) => [wx, lazyArt(ARTS[wx])]));
const ART = { ...THINGS, ...Object.fromEntries(STARS.flatMap((d, m) => Object.entries(d).map(([k, v]) => [`${k}${m}`, v]))), ...Object.fromEntries(VARIANTS.flatMap((wx) => Object.entries(ARTS[wx]).map(([k, d]) => [`${k}-${wx}`, d]))), ...Object.fromEntries(Object.entries(lights).map(([k, d]) => [`${k}-lights`, d])) };

// ---- the story's choices (pure; unit-tested)
// [kind, scenes] by time of day: "turn" A, B, A…; "then" A first, B after.
const TABLE = [["turn", ["yard-after"]], ["turn", ["yard-after"]], ["turn", ["make-pinata"]], ["turn", ["fill-and-hang"]], ["then", ["walk", "door"]], ["turn", ["pinata", "ponche", "aguinaldos"]]];
const LAST = ["turn", ["door", "pinata"]];
const slotOf = (ctx) => (ctx.phase === ctx.lastPhase && ctx.phase !== "night" ? LAST : TABLE[cell(ctx)]);
const sceneOf = (ctx) => slotOf(ctx)[1];
const pickScene = (ctx, n) => { const [kind, list] = slotOf(ctx); return list[kind === "then" ? Math.min(n, list.length - 1) : n % list.length]; };
function planOf(ctx) {
  const f = ctx.family, t = ctx.temperature, mix = Math.max(0, Math.min(8, ctx.dayIndex || 0));
  const rain = f === "rain" || f === "storm" || f === "exceptional", storm = f === "storm" || f === "exceptional", snow = f === "snow";
  const wind = !rain && (windOf(ctx) >= 2 || /windy/.test(ctx.condition || ""));
  const cold = t != null ? t < 6 : ["freezing", "cold"].includes(ctx.band), hot = t != null ? t >= 26 : ctx.band === "hot";
  const wx = rain ? "rain" : snow ? "snow" : cold ? "cold" : hot ? "hot" : "mild";
  const hits = mix === 0 || mix === 8 ? "girl" : "neighbour";
  return { scenes: sceneOf(ctx), mix, wx, rain, storm, snow, wind, fog: f === "fog", cold: cold || snow, hot, cup: rain || storm || wind, breaker: hits, toucher: hits === "girl" ? "neighbour" : "girl", bare: mix === 0 && (ctx.phase === "dawn" || (ctx.phase === "night" && ctx.rising === true)) };
}

// ---- the set: one drawing, W px wide, everything standing on its bottom edge
const SET_H = 128;
const DOORS = ["#8a4f2a", "#2f6f8f", "#3f7a4a", "#9a3a34", "#6a4a8a", "#b0762a", "#33617f", "#7a5a3a", "#4a7a74"];
const box = (x, y, w, h, style) => `<div style="position:absolute;left:${Math.round(x)}px;bottom:${Math.round(y)}px;width:${Math.round(w)}px;height:${Math.round(h)}px;${style}"></div>`;
const pic = (sp, f, x, y, attrs = "") => frameHtml(sp, f, 0, 0, { attrs, style: `left:${Math.round(x - sp.w / 2)}px;top:auto;bottom:${Math.round(y)}px` });
const svg = (W, body, attrs = "") => `<svg ${attrs} width="${W}" height="${SET_H + 20}" viewBox="0 ${-(SET_H + 20)} ${W} ${SET_H + 20}" style="position:absolute;left:0;bottom:0;overflow:visible" shape-rendering="crispEdges" fill="none">${body}</svg>`;
const rope = (d) => `<path d="${d}" stroke="#5a4028" stroke-width="4"/><path d="${d}" stroke="#e2c78c" stroke-width="2"/>`;
function houseHtml(S, D) {
  const x = D.door, w0 = x - 44, panel = DOORS[D.mix % 9];
  let h = box(w0, 0, 70, 78, "background:rgba(224,178,122,.4);border:2px solid #8a5a38;box-sizing:border-box");
  h += box(w0 - 4, 78, 78, 7, "background:rgba(160,72,46,.85);border:1px solid #6a2e1e;box-sizing:border-box");
  if (D.snow) h += box(w0 - 4, 85, 74 + 4, 4, "background:#fff;border:1px solid #9fb4d0;border-radius:3px");
  // the lit window beside the door
  h += box(w0 + 5, 46, 20, 24, "background:#ffd86a;border:2px solid #6a4a2a;box-sizing:border-box") + box(w0 + 14, 46, 2, 24, "background:#6a4a2a") + box(w0 + 5, 57, 20, 2, "background:#6a4a2a");
  // the doorway: lit within; the table and the board, once carried in
  h += box(x - 18, 0, 36, 60, "background:#f6c766;border:3px solid #5a3a22;border-bottom:0;box-sizing:border-box");
  if (D.board) h += box(x - 15, 14, 30, 4, "background:#7a4f2c") + box(x - 13, 0, 3, 14, "background:#7a4f2c") + box(x + 10, 0, 3, 14, "background:#7a4f2c") + pic(S.board, D.cover ? 1 : 0, x, 16, 'data-pm="inside"').replace("width:" + S.board.w + "px", "width:" + S.board.w + "px;transform:scale(.56);transform-origin:50% 100%");
  // the door itself: it swings inward, to its hinge
  h += `<div data-pm="panel" data-open="${D.open ? 1 : 0}" style="position:absolute;left:${x - 15}px;bottom:0;width:30px;height:57px;background:${panel};border:2px solid #3a2616;box-sizing:border-box;transform-origin:100% 50%;transform:scaleX(${D.open ? 0.14 : 1})">`
    + box(4, 6, 18, 20, "border:2px solid rgba(0,0,0,.3)") + box(4, 30, 18, 20, "border:2px solid rgba(0,0,0,.3)") + box(3, 28, 3, 3, "background:#f2c443") + "</div>";
  return h;
}
// the overhanging roof of a stormy evening, on its posts, over all who wait
const eavesHtml = (x, l) => box(l, 66, x - 44 - l, 7, "background:rgba(160,72,46,.7);border:1px solid #6a2e1e;box-sizing:border-box") + box(l + 3, 0, 4, 66, "background:rgba(106,70,42,.7)");
const lightHtml = (x) => box(x - 110, 0, 128, 60, "background:linear-gradient(100deg,rgba(255,214,110,0),rgba(255,214,110,.5));clip-path:polygon(0 100%,100% 100%,100% 0,78% 0)");
function setHtml(S, D, W) {
  let h = "";
  if (D.door != null) h += (D.eaves != null ? eavesHtml(D.door, D.eaves) : "") + houseHtml(S, D) + (D.open ? `<div data-pm="light" style="position:absolute;inset:0">${lightHtml(D.door)}</div>` : "");
  if (D.yard) {
    const Y = D.yard, bh = Y.beam, x = D.pinX, end = Y.post != null ? Y.post : W + 6;
    // the branch the rope runs over, with its post
    let s = `<path d="M${x - 26} ${-bh - 3} Q${(x + end) / 2} ${-bh - 7} ${end} ${-bh - 3}" stroke="#6a4a2a" stroke-width="5"/>`;
    for (const k of [-24, -14, 20, 46]) s += `<path d="M${x + k} ${-bh - 7} h7 v-4 h-7 z" fill="#5f8a3c"/>`;
    if (Y.post != null) s += `<path d="M${end} 0 V${-bh - 4}" stroke="#6a4a2a" stroke-width="5"/>`;
    h += svg(W, s);
  }
  const sh = Math.max(0, (D.yard ? D.yard.beam : 0) - 110); // the sheet keeps over a higher beam
  if (D.sheet) h += svg(W, `<path data-pm="sheet" d="M${D.pinX - 80} ${-116 - sh} Q${D.pinX} ${-103 - sh} ${D.pinX + 80} ${-116 - sh} L${D.pinX + 80} ${-121 - sh} Q${D.pinX} ${-108 - sh} ${D.pinX - 80} ${-121 - sh} Z" fill="#e9eef2" stroke="#7f93a8" stroke-width="1"/><path d="M${D.pinX - 80} 0 V${-122 - sh} M${D.pinX + 80} 0 V${-122 - sh}" stroke="#8a6a45" stroke-width="3"/>`, 'data-pm="sheet"');
  if (D.chair != null) h += box(D.chair - 12, 16, 24, 4, "background:#8a5a34") + box(D.chair - 11, 0, 3, 16, "background:#6a4226") + box(D.chair + 8, 0, 3, 16, "background:#6a4226") + box(D.chair + 9, 20, 3, 22, "background:#6a4226") + box(D.chair + 2, 34, 10, 4, "background:#8a5a34");
  if (D.stool != null) h += box(D.stool - 16, 2, 32, 4, "background:#8a5a34") + box(D.stool - 13, 0, 3, 2, "background:#6a4226") + box(D.stool + 10, 0, 3, 2, "background:#6a4226") + (D.stoolBoard ? pic(S.board, D.cover ? 1 : 0, D.stool, 4, 'data-pm="stoolBoard"') : "");
  // a narrow stand under a piñata that is being made
  if (D.stand != null) h += box(D.stand - 3, 0, 6, 30, "background:#8a5a34;border:1px solid #4a2c16;box-sizing:border-box") + box(D.stand - 11, 0, 22, 4, "background:#6a4226");
  if (D.crate != null) h += box(D.crate - 12, 0, 24, 16, "background:#b08350;border:2px solid #6a4226;box-sizing:border-box") + box(D.crate - 10, 7, 20, 2, "background:#6a4226");
  if (D.step != null) h += box(D.step[0], 0, D.step[1], 7, "background:#b8b0a2;border:1px solid #77706a;box-sizing:border-box");
  if (D.pot != null) {
    const x = D.pot;
    h += box(x - 14, 0, 28, 8, "background:#4a3a34;border-radius:2px") + box(x - 7, 2, 14, 5, "background:#ff8a1e;border-radius:3px");
    h += box(x - 14, 8, 28, 16, "background:#a7663f;border:2px solid #5a3018;border-radius:6px 6px 12px 12px;box-sizing:border-box") + box(x - 12, 23, 24, 4, "background:#c98255;border:1px solid #5a3018;box-sizing:border-box");
    for (const [dx, c] of [[-8, "#f08a1f"], [-1, "#d63a33"], [5, "#a9b53f"]]) h += box(x + dx, 24, 5, 4, `background:${c};border-radius:2px`);
  }
  // what lies on the ground or on the step: [kind, x, y, a cone's colour]
  for (const [k, x, y, f] of D.litter || []) {
    if (k === "cone" || k === "fallen") h += pic(S[k], f || 0, x, y || 0, 'data-pm="cone"');
    else if (k === "wrapper") h += box(x - 5, y || 0, 10, 5, "background:#e8609c;border:1px solid #8a2f5a;transform:skewX(30deg)");
    else if (k === "scrap") h += box(x - 4, y, 9, 13, "background:#f2d13e;border:1px solid #8a6a10;clip-path:polygon(0 0,100% 0,100% 100%,70% 60%,45% 100%,25% 60%,0 90%)");
    else h += pic(S[`fruit${k}`], 0, x, y || 0, 'data-pm="pile"');
  }
  // the rope over the beam, straight down through its holder's hands, and the
  // star on it: they hang, and swing, as one from the beam
  let hang = "";
  if (D.rope) {
    const bh = D.yard.beam, x = D.pinX, top = D.pinY != null ? D.pinY + D.pinH : D.rope.end;
    const [hx, hy] = D.rope.hand || [W + 8, bh - 30];
    h += svg(W, rope(`M${x} ${-bh - 3} Q${(x + hx) / 2} ${-bh - 5} ${hx - 4} ${-bh - 3} Q${hx} ${-bh - 3} ${hx} ${-bh + 4} V${-hy}`));
    hang += box(x - 2, top - 2, 4, bh - top + 5, "background:#e2c78c;border:1px solid #5a4028;box-sizing:border-box;transform-origin:50% 0").replace("<div ", '<div data-pm="cord" ');
  }
  if (D.star) {
    const sp = S[D.star], y = D.pinY - sp.h / 2;
    hang += `<div data-pm="pin" data-frame="${D.frame}" style="position:absolute;left:${Math.round(D.pinX - sp.w / 2)}px;bottom:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px;transform-origin:50% ${Math.round(sp.h / 2 - (D.pinH || 0))}px">${frameHtml(sp, D.frame, 0, 0, { attrs: 'data-pm="star"' })}</div>`;
  }
  if (hang) h += `<div data-pm="hang" style="position:absolute;left:0;bottom:0;width:${W}px;height:${SET_H}px;transform-origin:${D.pinX}px ${SET_H - (D.yard ? D.yard.beam : 0)}px">${hang}</div>`;
  // the opening in the top it is filled through
  if (D.hole) h += box(D.pinX - 16, D.pinY + 8, 11, 5, "background:#3a2616;border:1px solid #6f3f27;border-radius:3px;box-sizing:border-box");
  return h;
}

// ---- the stage: where a scene plays
const FULL = 280, LEAST = 180, ROOM = 96;
const roomOfCard = (c) => (c.room != null ? c.room : c.top - KEEP.y);
function chooseCard(run, last) {
  const own = ownCard(run), fit = DECOR.forPass(run.owner).filter((c) => c.el !== own && c.r - c.l >= LEAST && c.top > 0 && c.top < innerHeight * 0.92 && roomOfCard(c) >= ROOM);
  const score = (c) => (c.r - c.l >= FULL ? 1000 : 0) + Math.min(SET_H, roomOfCard(c)) * 3 + (c.el === last ? 40 : 0) + Math.min(400, c.r - c.l) / 10;
  return fit.sort((a, b) => score(b) - score(a))[0] || null;
}
// The set drawn on the card (a decoration) or, without one, along the bottom
// of the screen. D is the set's state; paint() draws it again.
function makeStage(run, card, S, D) {
  const W = card ? Math.round(card.r - card.l) : Math.min(innerWidth, 560);
  const st = { card, W, D, x0: card ? card.l : 0, y: card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2, el: null, decor: null };
  if (card) {
    st.decor = run.decorate({
      id: "posadas", zone: "top", inset: 0, sink: 0, h: SET_H, data: { D },
      pick: (cards) => cards.filter((c) => c.el === card.el),
      grow: (b) => fadeIn(b, 600), leave: (g) => fadeOut(g, 700),
      draw: (b) => { st.el = b.el; b.el.innerHTML = setHtml(S, b.data.D, b.w); },
    });
    st.paint = () => { if (st.decor && !st.decor.dead) DECOR.redraw(st.decor); };
  } else {
    const el = document.createElement("div");
    el.dataset.sfFixed = "";
    el.dataset.sfDecor = "posadas";
    el.style.cssText = `position:absolute;left:0;top:${st.y - SET_H}px;width:${W}px;height:${SET_H}px`;
    el.innerHTML = setHtml(S, D, W);
    run.stage.appendChild(el);
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
    st.el = el;
    st.paint = () => { el.innerHTML = setHtml(S, D, W); };
  }
  st.q = (name) => { const b = st.decor ? boxesOf(st.decor)[0] : null; const root = b ? b.el : st.el; return root && root.isConnected ? root.querySelector(`[data-pm="${name}"]`) : null; };
  return st;
}

// ---- the people on the stage
const SPEED = 55;
const GIRL = { name: "girl" }; // the one the live self-test looks for
// a breath in the cold: 10 × 6 with a blue-grey edge, ahead of the mouth
function breathAt(X, a) {
  const p = actorAt(a.el);
  if (!p || !shown(a.el) || +getComputedStyle(a.el.sq).opacity < 0.9) return;
  const d = p.d, el = document.createElement("div"), x = p.x + d * 11 - 5, y = p.y - a.h + 2 * (PTOP + 6) + (a.low || 0);
  el.dataset.pm = "breath";
  if (!X.st.card) el.dataset.sfFixed = "";
  el.style.cssText = "position:absolute;left:0;top:0;width:10px;height:6px;border-radius:4px;background:#f2f6fc;border:1px solid #8497b4;box-sizing:border-box;opacity:0";
  X.run.stage.appendChild(el);
  const go = d * (8 + (a.moving ? SPEED * 0.8 : 0));
  X.run.fx(el, [{ transform: `translate(${x}px,${y}px)`, opacity: 0 }, { opacity: 0.95, offset: 0.25 }, { transform: `translate(${x + go}px,${y - 5}px)`, opacity: 0 }], { duration: 800, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
function actor(X, who, o = {}) {
  const { C, S, P } = X, sp = who === "dog" ? X.T.dog : o.lights && lights[who] ? lamps()[who] : S[who];
  const a = C.actor(sp, who, { speed: o.speed || SPEED, cycle: o.cycle || 440 });
  a.who = who;
  a.el.sq.style.opacity = 0;
  // in fog only the candles are seen at first: their flames, each with its glow
  if (o.lights && lights[who]) { a.el.fl.insertAdjacentHTML("afterbegin", `<div data-pm="lamp">${steadyGlowHtml(30, 2 * (HX + 11), 2 * (PTOP + 6))}</div>`); a.lamp = true; }
  else a.fogged = !!o.lights;
  C.place(a, -999, X.st.y, 1);
  if (P.cold && who !== "dog" && who !== "pair") follow(X.run, a.el, () => { if (Math.random() < 0.3) breathAt(X, a); }, 450);
  return a;
}
const names = (who) => (who === "pair" ? PAIR_NAMES : who === "dog" ? DOG_NAMES : NAMES[who]);
const frameOf = (who, name) => Math.max(0, names(who).indexOf(name));
const pose = (X, a, name, d = a.d) => { a.pose = name; a.el.dataset.pose = name; X.C.pose(a, frameOf(a.who, name), d); };
const at = (X, sx) => X.st.x0 + sx;
// walk to sx holding `name`, its two steps in turn
async function go(X, a, sx, name = "stand", speed = a.speed) {
  const w = frameOf(a.who, `${name}.w`);
  a.carry = a.who === "dog" ? 1 : w || null;
  a.el.dataset.pose = name;
  a.moving = true;
  await $(X.C.walk(a, X.L, at(X, sx), speed));
  a.moving = false;
  pose(X, a, name);
  return true;
}
const unhide = (X, a, ms = 450) => { if (a.fogged) return; a.el.sq.style.opacity = 1; X.run.fx(a.el.sq, [{ opacity: 0 }, { opacity: 1 }], { duration: ms }); };
// out of the fog: the walkers themselves, around the lights
async function reveal(X, actors) {
  await wait(X, 900);
  for (const a of actors) {
    if (a.lamp) { X.C.swap(a, X.S[a.who]); const g = a.el.querySelector('[data-pm="lamp"]'); if (g) X.run.fx(g, [{ opacity: 1 }, { opacity: 0 }], { duration: 900, fill: "forwards" }).finished.then(() => g.remove(), () => {}); }
    if (a.fogged) { a.fogged = false; unhide(X, a, 700); }
  }
  await wait(X, 600);
}
// in at a card's end (or out of a door) at from, walking to sx
async function enter(X, a, from, sx, name = "stand", speed = a.speed, delay = 0) {
  if (delay) await $(X.C.wait(delay));
  X.C.place(a, at(X, from), X.st.y, Math.sign(sx - from) || 1);
  unhide(X, a);
  return go(X, a, sx, name, speed);
}
// off at sx, fading as it still walks
async function walkOff(X, a, sx, name = "stand", speed = a.speed) {
  const ms = (Math.abs(at(X, sx) - a.x) / speed) * 1000, fade = Math.min(500, ms);
  X.run.fx(a.el.sq, [{ opacity: 1 }, { opacity: 0 }], { duration: fade, delay: Math.max(0, ms - fade), fill: "forwards" }).finished.then(() => { a.el.sq.style.opacity = 0; }, () => {});
  await go(X, a, sx, name, speed);
  a.el.sq.style.opacity = 0;
  return true;
}
// In at a door whose right jamb is at jx, and out of it: the walker passes
// behind the jamb, bit by bit, and nobody fades in front of the wall.
const jamb = (X, a, x, jx) => `inset(-20px ${Math.max(0, Math.round(x + a.w / 2 - at(X, jx)))}px -20px -20px)`;
const halfOf = (a) => (a.who === "pair" ? 46 : 18);
async function throughDoor(X, a, x1, jx, name, speed) {
  const sq = a.el.sq, x0 = a.x, xe = at(X, x1), ms = (Math.abs(xe - x0) / speed) * 1000, meet = at(X, jx) - a.w / 2;
  const kf = [{ clipPath: jamb(X, a, x0, jx) }, { clipPath: jamb(X, a, xe, jx) }], u = (meet - x0) / (xe - x0);
  if (u > 0 && u < 1) kf.splice(1, 0, { clipPath: jamb(X, a, meet, jx), offset: u });
  X.run.fx(sq, kf, { duration: ms, fill: "forwards" });
  return go(X, a, x1, name, speed);
}
async function intoDoor(X, a, jx, name = "stand", speed = a.speed) {
  // gone just before only a sliver of the back is left at the jamb
  const ms = Math.max(0, ((at(X, jx - 7) + (a.who === "pair" ? 38 : 12) - a.x) / speed) * 1000);
  X.run.fx(a.el.sq, [{ opacity: 1 }, { opacity: 0 }], { duration: 110, delay: ms, fill: "forwards" }).finished.then(() => { a.el.sq.style.opacity = 0; }, () => {});
  await throughDoor(X, a, jx + halfOf(a), jx, name, speed);
  a.el.sq.style.opacity = 0;
  return true;
}
async function outOfDoor(X, a, jx, sx, name = "stand", speed = a.speed) {
  X.C.place(a, at(X, jx + halfOf(a)), X.st.y, -1);
  a.el.sq.style.opacity = 1;
  // seen only once more than a sliver of the front is past the jamb
  X.run.fx(a.el.sq, [{ opacity: 0 }, { opacity: 1 }], { duration: 110, delay: Math.max(0, ((halfOf(a) - (a.who === "pair" ? 31 : 5)) / speed) * 1000), fill: "both" });
  return throughDoor(X, a, sx, jx, name, speed);
}
// a thing lying or held on the stage, its middle at (sx, up) of the set; it
// stays until the scene's end or its remove()
function prop(X, sp, f, sx, up) {
  const el = frameEl(sp, f, 0, 0, { attrs: 'data-pm="prop"' });
  if (!X.st.card) el.dataset.sfFixed = "";
  el.sp = sp;
  el.style.transform = propAt(X, el, sx, up);
  X.run.stage.appendChild(el);
  return el;
}
const propAt = (X, el, sx, up) => `translate(${Math.round(at(X, sx) - el.sp.w / 2)}px,${Math.round(X.st.y - up - el.sp.h / 2)}px)`;
const slide = (X, el, sx, up, ms, hop = 0) => {
  const from = el.style.transform, to = propAt(X, el, sx, up), [a, b] = [from, to].map((t) => t.match(/-?\d+/g).map(Number));
  return $(X.C.move(el, [{ transform: from }, ...(hop ? [{ transform: `translate(${(a[0] + b[0]) / 2}px,${Math.min(a[1], b[1]) - hop}px)` }] : []), { transform: to }], ms));
};
// a file of walkers in at the left end, the front one first, keeping their
// places: list [{ a, to, name, from }], front first
function file(X, list, speed = SPEED) {
  const front = list[0], D0 = front.to - (front.from || 16);
  return Promise.all(list.map((m) => enter(X, m.a, m.from || 16, m.to, m.name, speed, Math.max(0, ((D0 - (m.to - (m.from || 16))) / speed) * 1000))));
}
// the whole picture fades at a scene's end
async function curtain(X) {
  X.over = true;
  // nothing that lay on the ground stays for the next scene
  for (const el of [...(X.loose || []), ...X.run.stage.querySelectorAll('[data-pm="prop"]')]) if (el && el.isConnected) X.run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 650, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
  for (const a of X.C.actors) if (+a.el.sq.style.opacity !== 0) X.run.fx(a.el.sq, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" });
  const b = X.st.decor ? boxesOf(X.st.decor)[0] : null, el = b ? b.el : X.st.el;
  if (el) X.run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" });
  return $(X.C.wait(720));
}
const note = (X, x, y, sp = X.T.note, o = {}) => rise(X.run, X.run.stage, sp, x, y, { up: 26, ms: 1500, hold: 0.7, dx: 5, ...o });
const over = (a, dx = 0, dy = 0) => [a.x + dx, a.y - a.h + 2 * PTOP - 2 + dy];
const wait = (X, ms) => $(X.C.wait(ms));
// a part of the set in motion: its own animation (its place inside the set is
// the show's, never moved out from under the strip), gone with the set
const anim = (el, kf, ms, o = {}) => (el ? el.animate(kf, { duration: ms, easing: "ease-in-out", fill: "forwards", ...o }) : null);

// ---- the scenes
// who walks in the procession: the board at the front, then the candles
const holding = (P, who) => (who === "mother" ? (P.storm ? "low" : P.cup ? "linkCupped" : "link") : who === "brother" ? "little" : P.storm ? "low" : P.cup ? "cupped" : "candle");
const singing = (P, who) => (who === "brother" ? "littleSing" : P.storm ? "singLow" : P.cup ? "singCupped" : who === "mother" ? "linkSing" : "sing");
// places before a door at dX, back from it (the brother holds the mother's hand)
const PLACES = [["pair", 54], ["grandma", 105], ["neighbour2", 132], ["old", 160], ["mother", 190], ["brother", 215]];
const FEW = [["pair", 58], ["mother", 114]];
// in coats everybody is wider: the file behind the board stands further back,
// as far as the card has room
const placesAt = (full, coats, dX) => { const list = full ? PLACES : FEW, more = coats ? Math.max(0, Math.min(8, dX - list[list.length - 1][1] - 14)) : 0; return list.map(([n, b]) => [n, n === "pair" ? b : b + more]); };
const JAMB = 15; // from the door's middle to its right jamb

async function door(X) {
  const { P, st, C } = X, W = st.W, full = W >= FULL, dX = W - (full ? 48 : 34), close = P.storm ? 3 : 0; // in a storm all stand closer to the wall
  Object.assign(st.D, { door: dX, open: false, board: false, cover: P.rain, eaves: P.storm ? Math.max(1, dX - (full ? 230 : 134)) : null });
  st.paint();
  const who = placesAt(full, P.wx !== "mild" && P.wx !== "hot", dX), M = who.map(([n, back], i) => ({ n, a: actor(X, n, { lights: P.fog }), to: dX - back + close * 2, name: n === "pair" ? "stand" : holding(P, n), from: n === "pair" ? 52 : 16 }));
  await file(X, M);
  // in the fog the candles came first; now the walkers themselves
  if (P.fog) await reveal(X, M.map((m) => m.a));
  const people = M.filter((m) => m.n !== "pair");
  const sing = async (ms) => {
    for (const m of people) pose(X, m.a, singing(P, m.n));
    for (let t = 0; t < ms; t += 600) {
      for (const m of people) if (Math.random() < 0.6) note(X, ...over(m.a, 10, 4));
      const b = M.find((m) => m.n === "brother") || people[0];
      note(X, ...over(b.a, 6, 2), X.T.note, { dx: -6, up: 34 });
      await wait(X, 600);
    }
    for (const m of people) pose(X, m.a, holding(P, m.n));
  };
  const answer = async (ms) => {
    for (let t = 0; t < ms; t += 500) { note(X, at(X, dX - 8 + ((t / 500) % 2) * 14), st.y - 64, X.T.noteIn, { dx: -12, up: 32 }); await wait(X, 500); }
  };
  await wait(X, 900);
  await sing(2400);
  await wait(X, 300);
  const old = M.find((m) => m.n === "old");
  const shake = async () => {
    if (!old) return;
    for (let i = 0; i < 6; i++) { pose(X, old.a, i % 2 ? "shake2" : "shake"); await wait(X, 280); }
    pose(X, old.a, holding(P, "old"));
  };
  await Promise.all([answer(2000), wait(X, 500).then(shake)]);
  await sing(1800);
  await answer(1000);
  await wait(X, 500);
  // the door opens inward; the uncle stands aside
  st.D.open = true;
  st.paint();
  anim(st.q("panel"), [{ transform: "scaleX(1)" }, { transform: "scaleX(.14)" }], 900);
  anim(st.q("light"), [{ opacity: 0 }, { opacity: 1 }], 900);
  const uncle = actor(X, "uncle", { speed: 30 });
  await enter(X, uncle, dX, dX + (full ? 28 : 22), "stand", 30, 500);
  pose(X, uncle, "welcome", -1);
  await wait(X, 1500);
  // the board goes in first, carried level; each blows out its candle at the threshold
  await Promise.all(M.map(async (m, i) => {
    await wait(X, i * 750);
    if (m.n === "pair") { await intoDoor(X, m.a, dX + JAMB, "stand", 40); st.D.board = true; st.paint(); anim(st.q("inside"), [{ opacity: 0 }, { opacity: 1 }], 400); return; }
    if (m.n === "brother") return intoDoor(X, m.a, dX + JAMB, "little", 45);
    const lit = holding(P, m.n);
    await go(X, m.a, dX - 24, lit, 45);
    pose(X, m.a, "blow");
    await wait(X, 300);
    pose(X, m.a, "unlit");
    return intoDoor(X, m.a, dX + JAMB, "unlit", 45);
  }));
  await wait(X, 1200);
  return curtain(X);
}

async function walk(X) {
  const { P, st, C } = X, W = st.W, full = W >= FULL, stool = W - (full ? 68 : 52);
  Object.assign(st.D, { stool, stoolBoard: true, cover: P.rain });
  st.paint();
  const back = full ? [["grandma", 75], ["neighbour2", 102], ["old", 130], ["mother", 160], ["brother", 185]] : [["mother", 62], ["grandma", 90]];
  const first = back[full ? 0 : 1][0];
  const cand = back.map(([n, b]) => ({ n, a: actor(X, n, { speed: 60, lights: P.fog }), to: stool - b, name: n === "brother" ? "little" : n === first ? holding(P, n) : n === "mother" ? "linkUnlit" : "unlit" }));
  const girl = actor(X, GIRL.name, { speed: 60, lights: P.fog }), nb = actor(X, "neighbour", { speed: 60, lights: P.fog });
  await file(X, [{ a: girl, to: stool + 28, name: "stand" }, { a: nb, to: stool - 28, name: "stand" }, ...cand], 80);
  pose(X, girl, "stand", -1);
  pose(X, nb, "stand", 1);
  if (P.fog) await reveal(X, [girl, nb, ...cand.map((m) => m.a)]);
  // the flame passes from the lit candle along the others
  const order = full ? cand.filter((m) => m.n !== "brother") : [cand[1], cand[0]];
  for (let i = 1; i < order.length; i++) {
    const from = order[i - 1], to = order[i], mom = to.n === "mother";
    // the giver turns to the next one and both candles meet
    pose(X, from.a, "give", Math.sign(to.a.x - from.a.x));
    pose(X, to.a, mom ? "linkTake" : "take", Math.sign(from.a.x - to.a.x));
    await wait(X, 600);
    pose(X, to.a, "give");
    await wait(X, 600);
    pose(X, from.a, holding(P, from.n), 1);
    pose(X, to.a, holding(P, to.n), 1);
    await wait(X, 200);
  }
  // the two lift the board from the stool
  const pr = actor(X, "pair", { speed: 38, cycle: 520 });
  X.C.place(pr, at(X, stool), st.y, 1);
  pose(X, girl, "crouch"); pose(X, nb, "crouch");
  await wait(X, 400);
  pose(X, pr, "low");
  // (the pair stands over the two at once, in the same place and crouch, and only
  // then the stool is drawn empty: the board is never out of sight)
  pr.el.sq.style.opacity = 1;
  await wait(X, 120);
  for (const a of [girl, nb]) a.el.sq.style.opacity = 0;
  st.D.stoolBoard = false;
  st.paint();
  await wait(X, 600);
  pose(X, pr, "stand");
  await wait(X, 700);
  st.D.stool = null;
  st.paint();
  // they set off, slowly, the board at the front
  await Promise.all([walkOff(X, pr, W - 18, "stand", 32), ...cand.map(async (m, i) => { await wait(X, 300 + Math.min(i, full ? 3 : 1) * 250); return walkOff(X, m.a, W - 14, m.n === "brother" ? "little" : holding(P, m.n), 34); })]);
  await wait(X, 400);
  return curtain(X);
}

// a thing thrown or let fall to the ground of the stage, left lying there
function tumble(X, sp, from, to, lift, ms, f = 0) { return X.C.toss(sp, f, from, to, lift, ms, { keep: true }); }

// Who stands where round the star: the child at the star, the aunt beside it
// (near) and out of the stick's reach (back), two waiting behind her, the ring
// on the other side two arm lengths off, the father on his chair.
const ACROSS = 28;
// how far beside the star the one with the stick stands: its streamers hang
// clear of the head, the stick reaches it
const ASIDE = 34;
// where the two knocked-off cones land, from under the star's middle: straight
// down, clear of the one who hit and of the first child of the ring
const coneLands = (ring) => (ring ? [-6, 12] : [-3, 25]);
function ringOf(W, storm) {
  const strike = Math.round(Math.max(134, W * 0.46)) - 16, pinX = strike + ASIDE, back = strike - (W >= 340 ? 66 : 58);
  const near = strike + (storm ? 72 : 76), gap = storm ? 19 : 24, wait = storm ? 19 : 22, dad = Math.min(W - 36, strike + 166);
  return { pinX, strike, back, waiting: [back - wait, back - 2 * wait + 2], ring: [near, near + gap, near + 2 * gap], dad, post: dad + 26, cousin: near + 2 * gap + 26 <= dad };
}

async function pinataScene(X) {
  const { P, st, C, T } = X, W = st.W, ring = !!st.card && W >= FULL, low = !st.card;
  const star = low ? "small" : "star", base = low ? 0 : P.wind ? STAR_N : P.snow ? 2 * STAR_N : 0;
  const R = ringOf(W, P.storm), strikeX = ring ? R.strike : Math.round(W * (low ? 0.55 : 0.6)) - 16, pinX = strikeX + (low ? 26 : ASIDE), fallX = strikeX + 16;
  const pinY = low ? 56 : 66, pinH = low ? 20 : 30, beam = low ? 104 : Math.max(110, Math.min(124, roomOfCard(st.card) - 6)), dad = ring ? R.dad : null, backX = ring ? R.back : strikeX - 58;
  X.loose = [];
  Object.assign(st.D, {
    yard: { beam, post: ring ? R.post : null }, pinX, pinY, pinH, rope: { hand: ring ? [dad - 10, 34] : null }, star, frame: base, chair: dad, sheet: P.rain, litter: [],
  });
  st.paint();
  if (low) anim(st.q("pin"), [{ transform: "translateY(-90px)", opacity: 0 }, { transform: "translateY(0px)", opacity: 1 }], 1400);
  // wind and storm: the star swings with its rope, from the beam; whole, the
  // wind turns it round by itself
  const sway = () => { if (P.wind || P.storm) anim(st.q("hang"), [{ transform: `rotate(${P.storm ? -8 : 2}deg)` }, { transform: `rotate(${P.storm ? 8 : 5}deg)` }], P.storm ? 800 : 1300, { direction: "alternate", iterations: Infinity }); };
  sway();
  const turning = P.wind && !low ? safe(() => spin(X, base, () => X.over || st.D.frame !== base)) : null;
  const frame = (k) => { st.D.frame = base + k; st.paint(); sway(); };
  const jerk = (dy, ms = 500) => { anim(st.q("pin"), [{ transform: "translateY(0px)" }, { transform: `translateY(${dy}px)`, offset: 0.35 }, { transform: "translateY(0px)" }], ms); anim(st.q("cord"), [{ transform: "scaleY(1)" }, { transform: `scaleY(${Math.max(0.3, 1 + dy / (beam - pinY - pinH))})`, offset: 0.35 }, { transform: "scaleY(1)" }], ms); };
  const splash = (x) => { if (P.rain) puff(X.run, at(X, x), st.y, { n: 5, spread: 14, colour: "#7fb0e0", fixed: !st.card }); };
  const drop = async (...o) => { const el = await tumble(X, ...o); if (el && el.animate) X.loose.push(el); return el; };
  // Two children wait behind the aunt, the small one and the cousin stand
  // across; who has had a turn goes across, so that nobody passes the aunt:
  // she goes round the child she turns, behind it, and is on the other side.
  const turns = ["brother", P.toucher, P.breaker], kid = {};
  const aunt = actor(X, "aunt", { speed: 90 });
  let father = null, cousin = null;
  const look = (a, d) => pose(X, a, "stand", d);
  // the children's arms go up with a shout and come down again
  const shout = (a) => { pose(X, a, "cheer"); safe(() => wait(X, 1100).then(() => { if (a.pose === "cheer" && !X.over) pose(X, a, "stand"); })); };
  if (ring) {
    if (R.cousin) cousin = actor(X, "cousin", { speed: 110 });
    father = actor(X, "father", { speed: 80 });
    for (const n of [P.toucher, P.breaker, "brother"]) kid[n] = actor(X, n, { speed: 100 });
    await Promise.all([
      file(X, [{ a: aunt, to: strikeX - ACROSS, name: "withStick" }, { a: kid[P.toucher], to: R.waiting[0], name: "stand" }, { a: kid[P.breaker], to: R.waiting[1], name: "stand" }], 100).then(() => { look(kid[P.toucher], 1); look(kid[P.breaker], 1); }),
      enter(X, kid.brother, W - 12, R.ring[1], "stand", 90).then(() => look(kid.brother, -1)),
      cousin ? enter(X, cousin, W - 12, R.ring[2], "stand", 90, 500).then(() => look(cousin, -1)) : null,
      enter(X, father, W - 10, dad, "rope", 60, 1100).then(() => $(C.move(father.el, [C.at(father, father.x, st.y), C.at(father, father.x, st.y - 20)], 350))).then(() => { C.place(father, father.x, st.y - 20); pose(X, father, "pull2", -1); }),
    ]);
  } else await enter(X, aunt, 14, strikeX - ACROSS, "withStick", 80);
  const pullUp = async () => {
    if (father) pose(X, father, "pull", -1);
    const el = st.q("pin"), cord = st.q("cord"), up = low ? -24 : pinY + pinH - beam, k = 1 + up / (beam - pinY - pinH + 5);
    anim(el, [{ transform: "translateY(0px)" }, { transform: `translateY(${up}px)`, offset: 0.18 }, { transform: `translateY(${up}px)`, offset: 0.82 }, { transform: "translateY(0px)" }], 2600);
    anim(cord, [{ transform: "scaleY(1)" }, { transform: `scaleY(${k})`, offset: 0.18 }, { transform: `scaleY(${k})`, offset: 0.82 }, { transform: "scaleY(1)" }], 2600);
    await wait(X, 2600);
    if (father) pose(X, father, "pull2", -1);
  };
  const marks = () => { for (const a of [cousin, ...turns.map((n) => kid[n])]) if (a && !a.moving && a.pose === "stand" && +a.el.sq.style.opacity) { shout(a); note(X, ...over(a, 2, -4), T.bang, { up: 10, dx: 0, ms: 900 }); } };
  for (let i = 0; i < 3; i++) {
    const name = turns[i], round = ring && i > 0;
    let a = kid[name];
    pose(X, aunt, "withStick", 1);
    if (!ring) { a = kid[name] = actor(X, name, { speed: 100 }); await enter(X, a, W - 14, strikeX, "stand", 100); }
    else await Promise.all([go(X, a, strikeX, "stand", 90), round ? go(X, aunt, strikeX + ACROSS, "withStick", 90) : null]);
    const side = round ? 1 : -1;
    // the aunt ties the blindfold and turns the child round three times
    pose(X, a, "stand", side);
    pose(X, aunt, "tie", -side);
    await wait(X, 400);
    pose(X, a, "blind", side);
    await wait(X, 350);
    pose(X, aunt, name === "brother" ? "turnSmall" : "tie", -side);
    const three = async () => { for (let k = 0; k < 3; k++) for (const [f, d] of [["blindBack", 1], ["blind", 1], ["blind", -1]]) { pose(X, a, f, d); await wait(X, 130); } };
    await Promise.all([three(), round ? go(X, aunt, strikeX - ACROSS, "withStick", 50) : null]);
    // the stick from her hand into the child's, and she steps back out of its reach
    pose(X, a, "blind", -1);
    pose(X, aunt, "handStick", 1);
    await wait(X, 350);
    pose(X, a, "blindStick", -1);
    pose(X, aunt, "reach", 1);
    await wait(X, 200);
    if (i) pose(X, a, i === 2 ? "listen" : "blindStick", 1);
    await go(X, aunt, backX, "stand", 90);
    pose(X, aunt, "stand", 1);
    if (i === 0) {
      // the small one swings at the air on the wrong side; the star is hauled up
      pose(X, a, "wind", -1);
      await wait(X, 300);
      pose(X, a, "swing", -1);
      marks();
      const up = pullUp();
      await wait(X, 1100);
      pose(X, a, "wind", -1);
      await wait(X, 300);
      pose(X, a, "swing", -1);
      await up;
    } else if (i === 1) {
      pose(X, a, "wind", 1);
      await wait(X, 300);
      pose(X, a, "swing", 1);
      anim(st.q("pin"), [0, -9, 7, -4, 0].map((r) => ({ transform: `rotate(${r}deg)` })), 900);
      note(X, at(X, pinX + 16), st.y - pinY + 20, T.bang, { up: 8, dx: 4, ms: 700 });
      await wait(X, 900);
    } else {
      // still, head tilted, listening; then a square hit
      await wait(X, 900);
      pose(X, a, "wind", 1);
      await wait(X, 350);
      pose(X, a, "hit", 1);
      jerk(-9);
      frame(1);
      marks();
      // the two cones on that side fall, in their own colours
      const k2 = low ? 2 / 3 : 1, mix = low ? 2 : P.mix, lie = CUT.map((c, k) => [c, pinX + coneLands(ring)[k]]);
      const cones = await Promise.all(lie.map(([c, x]) => { const [cx, cy] = coneMid(c); return tumble(X, T.drop, { x: at(X, pinX + cx * k2), y: st.y - pinY + cy * k2 + 14 }, { x: at(X, x), y: st.y }, 0, 700, fallenFrame(mix, c)); }));
      // and each topples onto its side
      for (const c of cones) if (c && c.firstChild) c.firstChild.style.transformOrigin = "50% 50%";
      await Promise.all(cones.map((c) => (c && c.firstChild ? $(C.move(c.firstChild, [{ transform: "translateY(0px) rotate(0deg)" }, { transform: `translateY(${(T.drop.h - T.fallen.h) / 2}px) rotate(-90deg)` }], 200)) : null)));
      st.D.litter = lie.map(([c, x]) => ["fallen", x, 0, fallenFrame(mix, c)]);
      st.paint();
      sway();
      for (const c of cones) if (c && c.remove) c.remove();
      await wait(X, 400);
      pose(X, a, "wind", 1);
      await wait(X, 350);
      pose(X, a, "hit", 1);
      jerk(-7);
      frame(2);
      marks();
    }
    if (i < 2) {
      // the aunt comes back for the stick, and the blindfold comes off
      pose(X, a, "blindStick", -1);
      await go(X, aunt, strikeX - ACROSS, "stand", 90);
      pose(X, aunt, "reach", 1);
      await wait(X, 200);
      pose(X, aunt, "handStick", 1);
      pose(X, a, "blind", -1);
      await wait(X, 250);
      pose(X, aunt, "tie");
      await wait(X, 300);
      pose(X, a, "stand", 1);
      pose(X, aunt, "withStick", 1);
      if (!ring) await walkOff(X, a, W - 14, "stand", 130);
      else if (!i) { safe(() => go(X, a, R.ring[1], "stand", 110).then(() => look(a, -1))); await wait(X, 450); }
      else {
        // the small one moves up as the second comes across
        safe(() => go(X, a, R.ring[1], "stand", 110).then(() => look(a, -1)));
        safe(() => wait(X, ((R.ring[0] - 14 - strikeX) / 110) * 1000).then(() => go(X, kid.brother, R.ring[0], "stand", 110)).then(() => look(kid.brother, -1)));
        await wait(X, 450);
      }
    }
  }
  // the rain of fruit and sweets
  const fruit = [], n = low ? 9 : 14, spread = ring ? 33 : 46; // on the open side, past the one who broke it
  for (let k = 0; k < n; k++) {
    const x = fallX + ((k * 37) % spread), kind = k % 5;
    fruit.push(wait(X, (k % 7) * 70).then(() => drop( T[`fruit${kind}`], { x: at(X, pinX + 10 + ((k % 3) - 1) * 4), y: st.y - pinY + 14 }, { x: at(X, x), y: st.y }, 8 + (k % 4) * 7, 850)).then((el) => {
      if (!el || !el.animate) return el;
      splash(x);
      X.run.fx(el.firstChild, [{ transform: "translateY(0px)" }, { transform: "translateY(-7px)" }, { transform: "translateY(0px)" }], { duration: 320, easing: "ease-out" });
      return el;
    }));
  }
  const a = kid[P.breaker];
  // the aunt's hand on the shoulder before anybody goes in: no more swinging
  const [lying] = await Promise.all([Promise.all(fruit), (async () => {
    await wait(X, 500);
    pose(X, a, "blindStick", 1);
    await go(X, aunt, strikeX - 24, "stand", 90);
    pose(X, aunt, "onShoulder", 1);
  })()]);
  await wait(X, 700);
  pose(X, a, "blindStick", -1);
  pose(X, aunt, "reach", 1);
  await wait(X, 350);
  pose(X, aunt, "withStick", 1);
  pose(X, a, "blind", -1);
  await wait(X, 300);
  // everybody dives; the blindfold is pushed up and its wearer is last down
  pose(X, a, "upReach", -1);
  const gathered = (from) => lying.forEach((el, k) => { if (el && el.remove && el.isConnected && k % 3 === from) X.run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: "forwards" }).finished.then(() => el.remove(), () => {}); });
  const dive = async (b, x, d) => {
    if (!b) return;
    if (+b.el.sq.style.opacity) await go(X, b, x, "stand", 80);
    pose(X, b, "crouch", d);
  };
  const small = kid.brother;
  if (ring) {
    await Promise.all([wait(X, 250).then(() => dive(kid[P.toucher], fallX + 46, -1)), wait(X, 400).then(() => dive(cousin, fallX + 74, -1)), (async () => {
      await go(X, small, fallX + 14, "stand", 90);
      pose(X, small, "sit", -1);
    })()]);
    await wait(X, 500);
    gathered(0);
    pose(X, kid[P.toucher], "crouchFull"); if (cousin) pose(X, cousin, "crouchFull");
    await wait(X, 600);
    gathered(1); gathered(2);
    pose(X, small, "sitFull", -1);
    await wait(X, 500);
    // he holds an orange up to the one who broke it, who comes down last
    pose(X, small, "sitOffer", -1);
    await wait(X, 300);
    await go(X, a, fallX - 18, "upStand", 40);
    pose(X, a, "upCrouch", 1);
    await wait(X, 900);
    pose(X, a, "upOrange", 1);
    pose(X, small, "sitFull", -1);
    await wait(X, 1800);
  } else {
    pose(X, a, "upCrouch", 1);
    await wait(X, 500);
    gathered(0); gathered(1);
    await wait(X, 1100);
  }
  X.over = true;
  if (turning) await turning;
  return curtain(X);
}

// Who stands where round the pot: the uncle beside it, then the grandmother, the
// old neighbour (where there is room), the small brother, the mother with the
// plate, and two children sitting on a step, what they gathered between them.
function punchOf(W) {
  const full = W >= FULL, door = W - (full ? 44 : 34), pot = door - 32, uncle = pot - 26, gran = uncle - 26, old = W >= 324 ? gran - 26 : null;
  const small = W >= 240 ? (old || gran) - 26 : null, mother = small ? small - 30 : null, near = full ? mother - 34 : null, far = full && W >= 292 ? Math.max(14, near - 58) : null;
  return { full, door, pot, uncle, gran, old, small, mother, near, far };
}

// where a filled cup is in each pose, from its holder's middle: ahead, and its
// rim from the head's top (a cup at the lips shows no steam over the face)
const CUP_AT = { serve: [14, 19], cup: [8, 19], cupBlow: [10, 15] };
async function ponche(X) {
  const { P, st, C, T } = X, Q = punchOf(st.W), dX = Q.door, pot = Q.pot, UP = 7;
  const left = Q.far || (Q.near || 0) - 40, heap = Q.near ? (Q.near + left) / 2 : 0;
  Object.assign(st.D, { door: dX, open: true, board: true, cover: P.rain, pot, step: Q.near ? [left - 12, Q.near - left + 26] : null });
  st.paint();
  // what the two gathered, mandarins and peanuts in one heap, to be sorted
  let piece = [];
  const heapUp = () => { piece = [[1, -5, 0], [3, 5, 0], [1, -4, 8], [3, 4, 8]].map(([k, dx, h]) => { const el = prop(X, T[`fruit${k}`], 0, heap + dx, UP + 5 + h); X.run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 400 }); return el; }); };
  let on = true;
  const steam = async () => {
    while (on) {
      const el = document.createElement("div");
      el.dataset.pm = "steam";
      if (!st.card) el.dataset.sfFixed = "";
      el.style.cssText = "position:absolute;left:0;top:0;width:12px;height:20px;opacity:0";
      el.innerHTML = ["#8fa0bb;stroke-width:4", "#fff;stroke-width:2"].map((c) => `<svg width="12" height="20" viewBox="0 0 12 20" style="position:absolute;left:0;top:0;fill:none;stroke-linecap:round;stroke:${c}"><path d="M6 18 C1 13 10 11 6 7 C4 5 6 3 7 2"/></svg>`).join("");
      X.run.stage.prepend(el); // behind whoever passes the pot
      const x = at(X, pot - 15 + Math.random() * 18), y = st.y - 46;
      X.run.fx(el, [{ transform: `translate(${x}px,${y}px)`, opacity: 0 }, { opacity: 0.9, offset: 0.3 }, { transform: `translate(${x + (P.wind ? -18 : 3)}px,${y - 24}px)`, opacity: 0 }], { duration: 1600, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
      if (!(await C.wait(520))) return;
    }
  };
  const steaming = safe(steam);
  // a small wisp over every filled cup, for as long as somebody holds it
  const wisp = (a) => {
    const c = a && !a.turns && CUP_AT[a.pose];
    if (!c) return;
    const el = document.createElement("div");
    el.dataset.pm = "cupSteam";
    if (!st.card) el.dataset.sfFixed = "";
    el.style.cssText = "position:absolute;left:0;top:0;width:8px;height:12px;opacity:0";
    el.innerHTML = ["#7f92b0;stroke-width:4", "#fff;stroke-width:2"].map((k) => `<svg width="8" height="12" viewBox="0 0 8 12" style="position:absolute;left:0;top:0;fill:none;stroke-linecap:round;stroke:${k}"><path d="M4 10 C1 7 7 6 4 2"/></svg>`).join("");
    X.run.stage.appendChild(el);
    const x = a.x + a.d * c[0] - 4, y = a.y - a.h + 2 * c[1] - 12;
    X.run.fx(el, [{ transform: `translate(${x}px,${y}px)`, opacity: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 0.9, offset: 0.6 }, { transform: `translate(${x + (P.wind ? -6 : 0)}px,${y - 12}px)`, opacity: 0 }], { duration: 1100, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
  };
  const uncle = actor(X, "uncle"), one = (who, x) => (x ? actor(X, who) : null);
  const gran = actor(X, "grandma"), old = one("old", Q.old), small = one("brother", Q.small), mother = one("mother", Q.mother), near = one("neighbour", Q.near), far = one("cousin", Q.far);
  const cupsSteam = safe(async () => { while (on) { for (const a of [uncle, gran, old]) wisp(a); if (!(await C.wait(600))) return; } });
  const list = [[gran, Q.gran], [old, Q.old], [small, Q.small], [mother, Q.mother], [near, Q.near], [far, Q.far]].filter(([a]) => a).map(([a, to]) => ({ a, to, name: "stand" }));
  await Promise.all([file(X, list, 90), wait(X, 300).then(() => outOfDoor(X, uncle, dX + JAMB, Q.uncle, "stand", 40))]);
  // the two sit down on the step, facing each other over the heap
  const sitDown = async (a, d) => {
    if (!a) return;
    pose(X, a, "sit", d);
    await $(C.move(a.el, [C.at(a, a.x, st.y), C.at(a, a.x, st.y - UP)], 250));
    C.place(a, a.x, st.y - UP, d);
  };
  await Promise.all([sitDown(near, -1), sitDown(far, 1)]);
  if (near) heapUp();
  // a cup filled from the pot and given to the grandmother
  const fill = async () => {
    pose(X, uncle, "ladle", 1);
    await wait(X, 600);
    pose(X, uncle, "ladle2");
    await wait(X, 450);
    pose(X, uncle, "ladle");
    await wait(X, 450);
    pose(X, uncle, "ladle2");
    await wait(X, 400);
    pose(X, uncle, "serve", -1);
  };
  const toGran = async () => {
    await fill();
    pose(X, gran, "reach", 1);
    await wait(X, 600);
    pose(X, gran, "cup");
    pose(X, uncle, "stand");
  };
  // the cup raised to the mouth in both hands, and down again
  const sip = async (a, ms = 900) => { pose(X, a, "sip"); await wait(X, ms); pose(X, a, "cup"); };
  const cups = async () => {
    let drinking = null;
    gran.turns = !!old; // she turns round with the first cup: no wisp to turn into
    await toGran();
    if (old) {
      // the first cup goes on to the old neighbour
      await wait(X, 250);
      pose(X, gran, "cup", -1);
      pose(X, old, "reach", 1);
      await wait(X, 600);
      pose(X, old, "cup");
      pose(X, gran, "stand", 1);
      gran.turns = false;
      drinking = safe(async () => { await wait(X, 1700); await sip(old); await wait(X, 1900); await sip(old); });
      await toGran();
    }
    for (let k = 0; k < 2; k++) {
      pose(X, gran, "cupBlow");
      breathAt(X, gran);
      await wait(X, 700);
      pose(X, gran, "cup");
      await wait(X, 450);
    }
    await sip(gran, 1000);
    if (drinking) await drinking;
  };
  // a hand takes a piece off the heap and lays it on its own side
  const sortOne = async (a, k, dx, h) => {
    if (!a) return;
    pose(X, a, "sitReach");
    await wait(X, 300);
    safe(() => slide(X, piece[k], heap + dx, UP + 5 + h, 450, 6));
    await wait(X, 150);
    pose(X, a, "sit");
    await wait(X, 500);
  };
  const buns = async () => {
    if (!mother) return;
    pose(X, small, "stand", -1);
    pose(X, mother, "plate", 1);
    await Promise.all([wait(X, 500), sortOne(far, 3, -13, 0)]);
    pose(X, small, "reach");
    pose(X, mother, "offer4");
    await Promise.all([wait(X, 600), sortOne(near, 2, 13, 0)]);
    pose(X, small, "one");
    pose(X, mother, "offer3");
    await Promise.all([wait(X, 950), sortOne(far, 1, -6, 10)]);
    pose(X, small, "two");
    if (!near) { pose(X, mother, "offer2"); return; }
    await sortOne(near, 0, 4, 0);
    // then she turns to the two on the step and keeps the plate: the near one
    // takes a disc and passes it on, then takes one to keep
    pose(X, mother, "offer2", -1);
    pose(X, near, "sit", 1);
    await wait(X, 300);
    pose(X, near, "sitReach");
    await wait(X, 500);
    pose(X, near, "sitOne");
    pose(X, mother, far ? "offer1" : "plate1");
    await wait(X, 500);
    if (!far) return;
    pose(X, near, "sitPass", -1);
    pose(X, far, "sitReach");
    await wait(X, 700);
    pose(X, far, "sitOne");
    pose(X, near, "sit", 1);
    await wait(X, 300);
    pose(X, near, "sitReach");
    await wait(X, 500);
    pose(X, near, "sitOne");
    pose(X, mother, "plate0");
    await wait(X, 1000);
    pose(X, near, "sitOne", -1);
    await wait(X, 600);
  };
  await Promise.all([cups(), buns()]);
  pose(X, uncle, "ladle", 1);
  await wait(X, 1000);
  on = false;
  await steaming;
  await cupsSteam;
  return curtain(X);
}

async function aguinaldos(X) {
  const { P, st, C } = X, W = st.W, full = W >= FULL, dX = W - (full ? 48 : 40);
  Object.assign(st.D, { door: dX, open: true, board: true, cover: P.rain });
  st.paint();
  const aunt = actor(X, "aunt");
  await enter(X, aunt, dX, dX + 26, "basket", 30);
  pose(X, aunt, "basket", -1);
  // each comes out of the door, gets a bag, and goes
  const give = async (a) => {
    await outOfDoor(X, a, dX + JAMB, dX - 2, "stand", 50);
    pose(X, a, "reach", 1);
    pose(X, aunt, "basketGive");
    await wait(X, 450);
    pose(X, a, "got");
    pose(X, aunt, "basket");
    await wait(X, 200);
  };
  const goers = full ? ["old", "grandma", "neighbour2", "mother", "brother"] : ["mother"], offs = [];
  for (const n of goers) {
    const a = actor(X, n);
    await give(a);
    if (n === "old") { pose(X, a, "thanks"); await wait(X, 700); }
    offs.push(safe(() => walkOff(X, a, 14, "bag", 90)));
    await wait(X, 420);
  }
  // the two carriers pocket their bags and take up the board again
  const two = [actor(X, "neighbour"), actor(X, "girl")];
  for (let i = 0; i < 2; i++) {
    const a = two[i];
    await give(a);
    pose(X, a, "pocket");
    await wait(X, 450);
    await intoDoor(X, a, dX + JAMB, "stand", 40);
  }
  // it goes from its table, and they come out with it, between them
  anim(st.q("inside"), [{ opacity: 1 }, { opacity: 0 }], 400);
  await wait(X, 450);
  st.D.board = false;
  st.paint();
  const pr = actor(X, "pair", { speed: 40, cycle: 520 });
  await outOfDoor(X, pr, dX + JAMB, dX - 50, "stand", 45);
  await walkOff(X, pr, 40, "stand", 60);
  await Promise.all(offs);
  await wait(X, 500);
  return curtain(X);
}

// the whole star turning on its rope, seen from the front, the side and behind
async function spin(X, base, stop, rounds = Infinity, ms = 330) {
  const seq = [0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1];
  for (let k = 0; k < rounds * seq.length && !stop(); k++) {
    const i = seq[k % seq.length];
    setFrame(X.st.q("star"), X.T.star, base + (i ? i + 2 : 0));
    await wait(X, ms);
  }
  if (!stop()) setFrame(X.st.q("star"), X.T.star, base);
}

const ON_STAND = 42; // the star's middle while it is made and filled
async function makePinata(X) {
  const { P, st, C, T } = X, W = st.W, pinX = Math.round(Math.max(W / 2, Math.min(104, W * 0.56))), base = (P.wind ? 1 : P.snow ? 2 : 0) * MAKING.length;
  const auntX = pinX - 42, girlX = auntX - 34, giveX = girlX + 17, sideX = pinX + 42;
  // the cones still to go on: three beside the girl, one beside the cousin
  const heap = CONE_ORDER.slice(3).map((c, k) => ["cone", k < 3 ? girlX - 24 + (k - 1) * 7 : sideX + 24, 0, coneFrame(P.mix, c)]);
  Object.assign(st.D, { pinX, pinY: ON_STAND, pinH: 30, star: "making", frame: base, stand: pinX, litter: heap });
  st.paint();
  const aunt = actor(X, "aunt", { speed: 60 }), cousin = actor(X, "cousin", { speed: 80 }), girl = actor(X, "girl", { speed: 80 });
  await Promise.all([file(X, [{ a: aunt, to: auntX, name: "stand" }, { a: girl, to: girlX, name: "stand" }], 80), enter(X, cousin, W - 14, sideX, "stand", 80, 300)]);
  pose(X, cousin, "paste", -1);
  const show = (k) => { st.D.frame = base + k; st.paint(); };
  // the cousin lays a strip of fringed paper on the body
  const strip = async (k) => {
    pose(X, cousin, "paste", -1);
    await wait(X, 900);
    pose(X, cousin, "paste2");
    await wait(X, 700);
    show(2 * k + 1);
    await wait(X, 200);
    pose(X, cousin, "reach");
  };
  // (a cone is drawn where it sits on the star: where the star's middle would
  // be for the cone's own middle to be at sx, up)
  const mid = (k, sx, up) => { const [cx, cy] = coneMid(CONE_ORDER[3 + k]); return [sx - cx, up + cy]; };
  // a cone off the heap, its own colour and its own slant all the way
  const pick = async (a, k, d, hold) => {
    pose(X, a, "crouch", d);
    await wait(X, 350);
    st.D.litter = st.D.litter.filter((l) => l !== heap[k]);
    st.paint();
    const el = prop(X, T.part, CONE_ORDER[3 + k], ...mid(k, heap[k][1], 8));
    const sx = (a.x - st.x0) - d * 17;
    await wait(X, 150);
    pose(X, a, hold, -d);
    await slide(X, el, ...mid(k, sx, 20), 250);
    return el;
  };
  const place = (el) => slide(X, el, pinX, ON_STAND, 400);
  for (let k = 0; k < 3; k++) {
    let cone = null;
    await Promise.all([strip(k), (async () => {
      // the girl holds it steady while the aunt puts on the glue, and takes it
      cone = await pick(girl, k, -1, "steady");
      pose(X, aunt, "dab", -1);
      await wait(X, 450);
      pose(X, aunt, "reach", -1);
      await wait(X, 250);
      await slide(X, cone, ...mid(k, giveX + 6, 25), 150);
      pose(X, girl, "stand");
    })()]);
    pose(X, aunt, ["fixTop", "fixMid", "fixLow"][k], 1);
    await place(cone);
    await wait(X, 350);
    show(2 * k + 2);
    cone.remove();
    await wait(X, 250);
    pose(X, aunt, "stand");
  }
  // the last strip, and the seventh cone on the cousin's own side
  await strip(3);
  const cone = await pick(cousin, 3, 1, "fixLow");
  await place(cone);
  await wait(X, 350);
  show(8);
  cone.remove();
  await wait(X, 300);
  pose(X, cousin, "stand", -1);
  await wait(X, 1600);
  return curtain(X);
}

async function fillAndHang(X) {
  const { P, st, C, T } = X, W = st.W, full = W >= FULL, pinX = Math.round(Math.max(76, W * 0.45)), base = P.wind ? STAR_N : P.snow ? 2 * STAR_N : 0;
  const low = ON_STAND, high = 66, pinH = 30, dad = Math.min(W - 24, pinX + 84), beam = 110, CRATE = 16, step = pinX - 41;
  X.loose = [];
  Object.assign(st.D, { yard: { beam, post: full ? Math.min(W - 6, pinX + 132) : null }, pinX, pinY: low, pinH, star: "star", frame: base, stand: pinX, crate: step, hole: true, sheet: P.rain });
  st.paint();
  // the uncle steps up on a crate and pours it in through the top
  const uncle = actor(X, "uncle", { speed: 70 });
  const stepTo = async (h, h1) => { await $(C.move(uncle.el, [C.at(uncle, uncle.x, st.y - h), C.at(uncle, uncle.x, st.y - h1)], 300)); C.place(uncle, uncle.x, st.y - h1); };
  await enter(X, uncle, 14, step, "stand", 80);
  await stepTo(0, CRATE);
  pose(X, uncle, "bowl", 1);
  await wait(X, 500);
  pose(X, uncle, "pour");
  await wait(X, 200);
  for (let k = 0; k < 10; k++) {
    safe(() => C.toss(T[`fruit${k % 5}`], 0, { x: at(X, pinX - 22 + (k % 2) * 3), y: st.y - 62 }, { x: at(X, pinX - 11), y: st.y - low - 10 }, 3, 260));
    await wait(X, 220);
  }
  await wait(X, 400);
  pose(X, uncle, "stand");
  await wait(X, 200);
  await stepTo(CRATE, 0);
  const off = safe(() => walkOff(X, uncle, 14, "stand", 70));
  // the father throws the rope over the branch, ties it on and hauls it up
  const father = actor(X, "father", { speed: 60 });
  await enter(X, father, W - 14, dad, "rope", 80);
  pose(X, father, "throwR", -1);
  await wait(X, 400);
  await $(C.toss(T.coil, 0, { x: at(X, dad - 18), y: st.y - 40 }, { x: at(X, pinX), y: st.y - beam - 2 }, 26, 600));
  st.D.rope = { hand: [dad - 10, 14], end: low + pinH };
  st.paint();
  anim(st.q("cord"), [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], 700);
  await wait(X, 800);
  await off;
  await go(X, father, pinX + 40, "stand", 60);
  pose(X, father, "tieR", -1);
  st.D.hole = false;
  st.paint();
  await wait(X, 900);
  await go(X, father, dad, "stand", 70);
  pose(X, father, "pull", -1);
  // up it goes, hand over hand
  st.D.pinY = high;
  st.paint();
  const dy = high - low, ms = 2600;
  anim(st.q("pin"), [{ transform: `translateY(${dy}px)` }, { transform: "translateY(0px)" }], ms);
  anim(st.q("cord"), [{ transform: `scaleY(${(beam - low - pinH + 5) / (beam - high - pinH + 5)})` }, { transform: "scaleY(1)" }], ms);
  for (let k = 0; k < 6; k++) { pose(X, father, k % 2 ? "pull2" : "pull"); await wait(X, ms / 6); }
  pose(X, father, "pull2");
  await wait(X, 300);
  // it turns slowly on its rope, all seven points to be seen
  await spin(X, base, () => false, 1, 360);
  await wait(X, 500);
  return curtain(X);
}

async function yardAfter(X) {
  const { P, st, C } = X, W = st.W, pinX = Math.round(Math.max(60, W * 0.42)), beam = 104;
  const fell = CUT.map((i) => fallenFrame(Math.max(0, P.mix - 1), i)); // last evening's two
  const full = W >= FULL, peanut = pinX + 30;
  Object.assign(st.D, { yard: { beam, post: full ? Math.min(W - 6, pinX + 120) : null }, pinX, pinH: 0, rope: { end: 62, hand: full ? [pinX + 108, 30] : null }, sheet: P.rain, litter: P.bare ? [] : [["scrap", pinX, 52], ["fallen", pinX - 40, 0, fell[0]], ["fallen", pinX + 62, 0, fell[1]], ["wrapper", pinX - 14, 0], [3, peanut, 0]] });
  st.paint();
  const dogA = actor(X, "dog", { speed: 34, cycle: 420 });
  const trot = async (from, to, fade) => {
    if (from != null) { C.place(dogA, at(X, from), st.y, Math.sign(to - from)); unhide(X, dogA); }
    dogA.n = 2;
    X.C.pose(dogA, { from: 1, n: 2, ms: 420 }, Math.sign(at(X, to) - dogA.x) || dogA.d);
    const x0 = dogA.x, x1 = at(X, to), ms = (Math.abs(x1 - x0) / 34) * 1000;
    if (fade) X.run.fx(dogA.el.sq, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, delay: Math.max(0, ms - 600), fill: "forwards" });
    dogA.x = x1;
    await $(C.move(dogA.el, [C.at(dogA, x0, dogA.y), C.at(dogA, x1, dogA.y)], ms));
    pose(X, dogA, "stand");
  };
  if (P.bare) {
    await trot(W - 14, pinX + 30);
    pose(X, dogA, "look", -1);
    await wait(X, 1000);
    // up at the rope, down and up again
    pose(X, dogA, "lookUp");
    await wait(X, 1900);
    pose(X, dogA, "look");
    await wait(X, 500);
    pose(X, dogA, "lookUp");
    await wait(X, 1100);
    await trot(null, W - 14, true);
  } else {
    await trot(W - 14, peanut + 22);
    pose(X, dogA, "sniff", -1);
    await wait(X, 1400);
    st.D.litter = st.D.litter.filter(([k]) => k !== 3);
    st.paint();
    for (let k = 0; k < 4; k++) { pose(X, dogA, k % 2 ? "stand" : "chew"); await wait(X, 300); }
    await wait(X, 600);
    pose(X, dogA, "look", -1);
    await wait(X, 1400);
    await trot(null, W - 14, true);
  }
  await wait(X, 600);
  return curtain(X);
}

const SCENES = { "yard-after": yardAfter, "make-pinata": makePinata, "fill-and-hang": fillAndHang, walk, door, pinata: pinataScene, ponche, aguinaldos };

// ---- one sequence: one scene
async function show(run, ctx) {
  if (!(await run.settle(1500))) return;
  const P = planOf(ctx), D = diaryOf(run, "posadas", () => ({ day: "", n: {} }));
  const key = `${ctx.part}:${ctx.dayIndex}`;
  if (D.st.day !== key) D.st = { day: key, n: {} };
  const slot = slotOf(ctx)[1].join("+"), n = D.st.n[slot] || 0, scene = pickScene(ctx, n);
  diaryMark(D, "n", { ...D.st.n, [slot]: n + 1 });
  const S = crowd[P.wx](), T = { ...things(), ...stars[P.mix]() };
  const card = chooseCard(run, D.st.card);
  if (card) diaryMark(D, "card", card.el);
  const st = makeStage(run, card, T, { mix: P.mix, snow: P.snow });
  run.stage.dataset.pmScene = scene;
  const L = { c: card, x0: st.x0 + 14, x1: st.x0 + st.W - 14, y: st.y };
  try {
    await castPass(run, { side: 1, legs: card ? [L] : null, stand: 0 }, (C) => SCENES[scene]({ run, ctx, P, S, T, C, st, L: card ? L : null }));
  } finally {
    if (st.decor) DECOR.retire(st.decor);
    else if (st.el) st.el.remove();
    for (const el of run.stage.querySelectorAll('[data-pm="steam"], [data-pm="cupSteam"], [data-pm="breath"], [data-pm="prop"]')) el.remove();
  }
  await run.sleep(1200);
}

defineSeason({
  id: "posadas-mx",
  name: "Las Posadas",
  aka: ["Posadas navideñas"],
  since: "0.3.7",
  cultures: ["mexico"],
  date: DATE.fixed(12, 16, 12, 24),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "dusk" },
    actor: { name: "the girl", select: '[data-sf-actor="girl"]' },
    decor: { name: "the door and the yard", id: "posadas", min: 1 },
  },
  internals: {
    ART, things, crowd, PEOPLE, POSES, POSE_LIST, NAMES, PAIR_NAMES, DOG_NAMES, SCENES, TABLE, LAST, sceneOf, pickScene, planOf,
    person, pair, pinata, mixOf, coneFrame, fallenFrame, CONE_DEG, CONE_ORDER, CUT, MAKING, STAR_N, boardArt, chooseCard, holding, singing, ringOf, punchOf, CUP_AT, PLACES, placesAt, coneLands, STAR_R,
  },
});

// fronleichnam-de: Fronleichnam (Corpus Christi, Germany; the day before helpers pluck and sort petals by colour and lay the main picture on boards outdoors, and on the Thursday at dawn pedal pictures grow petal by petal on a grass bed and in the later morning the procession crosses the finished carpet under its canopy)

// ---- art
const FL_PAL = { ...PAL, p: "#e58bb0", P: "#c94f78", G: "#d9a521", g: "#b9c4c9", H: "#5a3d24", T: "#b04a32", B: "#4a4a52", C: "#e8dcc0", F: "#24471e" };
const FL_PALS = {
  makerW: { ...FL_PAL, H: "#6e4525", T: "#b04a32", B: "#33526e" },
  makerM: { ...FL_PAL, H: "#2e2522", T: "#3e6b7a", B: "#5e4a33" },
  child: { ...FL_PAL, H: "#7a5230", T: "#d9a03c", B: "#7a8a4a" },
  server: { ...FL_PAL, H: "#4a3421" },
  folW: { ...FL_PAL, H: "#8a6a4a", T: "#2f6e6a", B: "#2f6e6a" },
  folM: { ...FL_PAL, H: "#221a16", T: "#6e5136", B: "#3c3630" },
  canopy: { ...FL_PAL, H: "#4a3421", T: "#33415e", B: "#2c2c34" },
};

// One adult figure facing right (14 x 20), built frame by frame.
// Frames: 0-3 walk, 4 jump, 5 slip, 6 sit-pluck, 7 sit-sort, 8 kneel-trickle,
// 9 kneel-press, 10 stand, 11 kneel-watch, 12 carry (walk legs, crate held).
function figure(o = {}) {
  const skirt = !!o.skirt, bun = !!o.bun, long = !!o.long;
  const frame = (kind) => {
    const g = grid(14, 20), [P, H, V] = pen(g);
    // head and hair (back is left)
    H(5, 9, 2, "s"); H(5, 9, 3, "s"); H(6, 9, 4, "s"); H(6, 8, 5, "s"); P(9, 3, "k");
    H(5, 9, 1, "H"); P(5, 2, "H"); P(4, 2, "H");
    if (bun) { P(4, 1, "H"); P(3, 1, "H"); P(3, 2, "H"); }
    if (long) { V(4, 3, 7, "H"); P(5, 6, "H"); P(5, 7, "H"); }
    H(6, 8, 6, "s");
    const torso = (y0) => { H(4, 10, y0, "T"); for (let y = y0 + 1; y <= y0 + 5; y++) H(5, 9, y, "T"); };
    const legWalk = (f) => {
      if (f === 0) { H(8, 9, 17, "B"); P(9, 18, "B"); H(10, 10, 19, "a"); H(5, 6, 17, "B"); H(5, 5, 18, "B"); P(4, 19, "a"); }
      else if (f === 2) { H(7, 8, 17, "B"); P(7, 18, "B"); P(7, 19, "a"); H(5, 6, 17, "B"); P(6, 18, "B"); H(11, 11, 19, "a"); P(10, 18, "B"); }
      else { H(6, 7, 17, "B"); H(8, 9, 17, "B"); H(6, 6, 19, "a"); H(9, 9, 19, "a"); if (f === 1) { P(7, 18, "B"); P(8, 18, "B"); } }
      if (skirt) { H(4, 10, 13, "B"); H(4, 11, 14, "B"); H(4, 11, 15, "B"); H(5, 10, 16, "s"); }
    };
    const armDown = (fx) => { V(9, 8, 11, "T"); P(10, 12, "s"); if (fx) P(4, 12, "s"); };
    if (kind <= 3) {
      torso(7); legWalk(kind);
      if (kind === 0) { H(9, 11, 9, "T"); P(11, 10, "s"); P(4, 11, "s"); }
      else if (kind === 2) { H(3, 5, 9, "T"); P(3, 10, "s"); P(10, 12, "s"); }
      else armDown(true);
    } else if (kind === 4) {
      torso(7); H(4, 10, 13, "B"); H(5, 6, 17, "B"); P(5, 18, "a"); H(8, 9, 17, "B"); P(9, 17, "a");
      P(3, 5, "s"); P(3, 6, "T"); P(11, 5, "s"); P(11, 6, "T");
    } else if (kind === 5) {
      torso(7); H(4, 10, 13, "B"); H(3, 5, 18, "B"); P(2, 19, "a"); H(9, 11, 18, "B"); P(12, 19, "a");
      H(1, 4, 8, "T"); P(1, 8, "s"); H(10, 13, 8, "T"); P(13, 8, "s");
    } else if (kind === 6 || kind === 7) {
      torso(7); H(5, 9, 13, "T"); H(4, 10, 14, skirt ? "B" : "T");
      H(3, 11, 17, "B"); H(4, 10, 18, "B"); H(3, 4, 19, "a"); H(10, 11, 19, "a"); P(7, 19, "B");
      if (kind === 6) { H(9, 10, 13, "s"); P(11, 12, "s"); P(11, 13, "p"); P(10, 14, "r"); P(5, 13, "s"); }
      else { H(9, 12, 12, "T"); P(12, 13, "s"); P(13, 14, "y"); P(5, 14, "s"); }
    } else if (kind === 8 || kind === 9 || kind === 11) {
      torso(7); H(5, 9, 13, "T");
      H(7, 9, 16, "B"); H(7, 9, 17, "B"); P(8, 18, "B"); H(3, 6, 19, "B"); P(2, 19, "a"); P(9, 18, "a");
      if (skirt) { H(4, 10, 15, "B"); H(4, 10, 16, "B"); }
      if (kind === 8) { H(9, 12, 10, "T"); P(12, 11, "s"); P(13, 12, "s"); P(6, 13, "s"); }
      else if (kind === 9) { H(9, 11, 12, "T"); P(11, 13, "s"); P(12, 14, "s"); P(6, 13, "s"); P(7, 14, "s"); }
      else { H(7, 9, 13, "s"); P(7, 14, "s"); }
    } else if (kind === 10) {
      torso(7); H(5, 9, 13, "B"); if (skirt) { H(4, 11, 14, "B"); H(5, 10, 15, "B"); H(6, 9, 16, "s"); }
      H(6, 7, 17, "B"); H(9, 10, 17, "s"); if (!skirt) H(9, 10, 17, "B");
      H(6, 6, 19, "a"); H(10, 10, 19, "a"); armDown(true);
    } else { // 12 carry
      torso(7); legWalk(1);
      H(9, 12, 9, "b"); H(9, 12, 10, "b"); H(9, 12, 11, "b"); H(9, 12, 12, "b");
      H(9, 13, 9, "r"); P(11, 9, "p"); P(12, 9, "n"); P(10, 13, "s"); P(11, 13, "s");
    }
    return out(g);
  };
  return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(frame);
}
const MAKER_W = figure({ skirt: true, bun: true, long: true });
const MAKER_M = figure({});
const FOL_W = figure({ skirt: true, long: true });
const FOL_M = figure({});

function childFigure() {
  const frame = (kind) => {
    const g = grid(10, 13), [P, H] = pen(g);
    H(3, 6, 1, "s"); H(3, 6, 2, "s"); H(4, 6, 3, "s"); P(6, 2, "k");
    H(3, 6, 0, "H"); P(3, 1, "H");
    H(3, 7, 4, "T"); H(3, 7, 5, "T"); H(3, 7, 6, "T"); H(3, 7, 7, "T");
    if (kind <= 3) {
      if (kind === 0) { H(6, 7, 9, "B"); P(7, 10, "B"); P(8, 11, "a"); H(3, 4, 9, "B"); P(3, 11, "a"); }
      else if (kind === 2) { H(5, 6, 9, "B"); P(5, 11, "a"); H(3, 4, 9, "B"); P(4, 10, "B"); P(2, 11, "a"); }
      else { H(4, 5, 9, "B"); H(6, 7, 9, "B"); P(4, 11, "a"); P(7, 11, "a"); }
      P(8, 6, "T"); P(8, 7, "s"); P(2, 7, "s");
    } else if (kind === 4) { H(3, 7, 8, "B"); P(3, 10, "a"); P(7, 10, "a"); P(1, 3, "s"); P(8, 3, "s"); }
    else if (kind === 5) { H(2, 3, 10, "B"); P(1, 11, "a"); H(6, 7, 10, "B"); P(8, 11, "a"); P(1, 5, "s"); P(8, 5, "s"); }
    else if (kind === 6) { H(2, 8, 9, "B"); H(3, 7, 10, "B"); P(2, 11, "a"); P(7, 11, "a"); P(7, 8, "s"); P(8, 8, "p"); P(3, 8, "s"); }
    else if (kind === 7) { H(4, 5, 9, "B"); H(6, 7, 9, "B"); P(4, 11, "a"); P(7, 11, "a"); P(7, 8, "s"); P(2, 8, "s"); }
    else { H(5, 7, 9, "B"); H(2, 5, 11, "B"); P(2, 12, "a"); P(7, 8, "s"); P(8, 9, "s"); }
    return out(g);
  };
  return [0, 1, 2, 3, 4, 5, 6, 7, 8].map(frame);
}
const CHILD = childFigure();

// Server in a pale alb (12 x 16), hand bell raised in every frame.
// Frames: 0-3 walk, 4 jump, 5 slip, 6 stand.
function serverFigure() {
  const frame = (kind) => {
    const g = grid(12, 16), [P, H, V] = pen(g);
    H(4, 7, 1, "s"); H(4, 7, 2, "s"); H(5, 7, 3, "s"); P(7, 2, "k");
    H(4, 7, 0, "H"); P(4, 1, "H");
    H(3, 8, 4, "w"); H(3, 8, 5, "w"); H(3, 8, 6, "w"); H(3, 8, 7, "w");
    H(3, 8, 8, "l"); H(3, 8, 9, "w"); H(3, 8, 10, "w"); H(3, 8, 11, "w"); H(3, 8, 12, "w");
    V(3, 4, 12, "g"); V(8, 4, 12, "g");
    H(8, 9, 5, "w"); P(10, 5, "s"); P(10, 4, "G"); H(9, 11, 5, "G"); P(10, 6, "y"); P(3, 8, "s");
    if (kind === 0) { H(5, 6, 14, "w"); P(7, 15, "a"); H(3, 4, 14, "w"); P(3, 15, "a"); }
    else if (kind === 2) { H(6, 7, 14, "w"); P(6, 15, "a"); H(3, 4, 14, "w"); P(2, 15, "a"); }
    else if (kind === 4) { H(4, 7, 13, "w"); P(4, 15, "a"); P(7, 15, "a"); }
    else if (kind === 5) { H(2, 5, 14, "w"); P(1, 15, "a"); H(7, 9, 14, "w"); P(10, 15, "a"); }
    else { H(4, 5, 14, "w"); H(6, 7, 14, "w"); P(4, 15, "a"); P(7, 15, "a"); }
    return out(g);
  };
  return [0, 1, 2, 3, 4, 5, 6].map(frame);
}
const SERVER = serverFigure();

// The canopy group as ONE wide actor (48 x 27), facing right: cream cloth on
// four poles, two bearers behind the priest and two ahead, the priest between
// them in a white cope holding the golden sunburst high in veiled hands.
// Frames 0-3: the bearers' legs step (offset per bearer), the priest's hem sways.
function canopyFigure() {
  const bearer = (g, cx, top, coat, skirt, phase, armDir) => {
    const [P, H] = pen(g);
    H(cx - 2, cx + 1, top + 1, "s"); H(cx - 2, cx + 1, top + 2, "s"); P(cx + 1, top + 2, "k");
    H(cx - 2, cx + 1, top, "H"); P(cx - 2, top + 1, "H");
    if (skirt) { P(cx - 3, top + 3, "H"); }
    H(cx - 2, cx + 2, top + 4, coat); H(cx - 2, cx + 2, top + 5, coat); H(cx - 2, cx + 2, top + 6, coat);
    H(cx - 2, cx + 2, top + 7, coat); H(cx - 2, cx + 2, top + 8, coat); H(cx - 2, cx + 2, top + 9, coat);
    if (skirt) { H(cx - 3, cx + 3, top + 10, coat); H(cx - 3, cx + 3, top + 11, coat); H(cx - 2, cx + 2, top + 12, "s"); }
    else H(cx - 2, cx + 2, top + 10, "k");
    const feet = top + 17, legCh = skirt ? "s" : "k";
    const hem = top + (skirt ? 12 : 10);
    for (let y = hem + 1; y < feet; y++) { P(cx - 1, y, legCh); P(cx + 1, y, legCh); }
    if (phase === 0) { P(cx + 2, feet - 1, legCh); P(cx + 3, feet, "a"); P(cx - 3, feet, "a"); }
    else if (phase === 2) { P(cx - 2, feet - 1, legCh); P(cx - 3, feet, "a"); P(cx + 3, feet, "a"); }
    else { P(cx - 1, feet, "a"); P(cx + 2, feet, "a"); }
    // one arm up to its pole (armDir side), the other down
    P(cx + 3 * armDir, top + 5, armDir > 0 ? coat : "s"); P(cx + 3 * armDir, top + 6, "s");
    P(cx - 3 * armDir, top + 6, coat); P(cx - 3 * armDir, top + 8, "s");
  };
  const frame = (f) => {
    const g = grid(48, 27), [P, H, V] = pen(g);
    // bearers behind (far pair first, then near pair offset), far = smaller shift
    bearer(g, 9, 8, "T", false, (f + 0) % 4, 1);
    bearer(g, 15, 9, "P", true, (f + 1) % 4, 1);
    // priest (centre 22): white cope, gold clasp, hem sways with the step
    H(20, 24, 8, "s"); H(20, 24, 9, "s"); H(21, 24, 10, "s"); P(24, 9, "k");
    H(20, 24, 7, "H"); P(20, 8, "H");
    H(19, 26, 11, "n"); H(19, 26, 12, "n"); H(19, 26, 13, "n");
    P(23, 11, "G");
    H(19, 26, 14, "w"); H(19, 26, 15, "w"); H(19, 26, 16, "w"); H(19, 26, 17, "w"); H(19, 26, 18, "w");
    const sway = f % 2 ? 1 : 0;
    H(19 - sway, 26 + sway, 19, "w"); H(19, 26 + sway, 20, "w"); H(20, 26, 21, "w"); H(20, 25, 22, "w");
    P(21, 23, "a"); P(24, 23, "a");
    // veiled hands and the sunburst held at face height, front-right of the priest
    H(24, 28, 14, "w"); H(25, 28, 15, "w"); P(27, 16, "G");
    V(28, 13, 15, "G");
    H(27, 30, 9, "G"); H(26, 31, 10, "G"); H(26, 31, 11, "G"); H(27, 30, 12, "G");
    P(29, 8, "G"); P(26, 9, "G"); P(32, 10, "G"); P(32, 11, "G"); P(29, 13, "G"); P(26, 12, "G");
    H(28, 29, 10, "n"); H(28, 29, 11, "n");
    // bearers ahead
    bearer(g, 34, 8, "l", false, (f + 2) % 4, -1);
    bearer(g, 41, 9, "T", true, (f + 3) % 4, -1);
    // canopy cloth and poles over all (poles drawn last so hands meet them)
    H(23, 26, 0, "C"); H(12, 38, 1, "C"); H(11, 39, 2, "C"); H(11, 39, 3, "C"); H(11, 39, 4, "C");
    H(11, 39, 5, "G");
    V(12, 6, 14, "b"); V(18, 6, 15, "b"); V(31, 6, 14, "b"); V(38, 6, 15, "b");
    return out(g);
  };
  return [0, 1, 2, 3].map(frame);
}
const CANOPY = canopyFigure();

// Petal pictures on the grass bed (16 x 12 each), five growth steps:
// frame 0 is grass only, each later frame adds more petals of the shape.
function motifFrame(kind, f) {
  const g = grid(16, 12), [P] = pen(g);
  const on = (x, y) => ((x * 3 + y * 7) % 9) < [-1, 2, 4, 7, 9][f];
  const put = (x, y, ch) => { if (on(x, y)) P(x, y, ch); };
  if (kind === "cross") {
    for (let y = 1; y <= 10; y++) for (const x of [7, 8]) put(x, y, (x + y) % 3 ? "n" : "w");
    for (let y = 4; y <= 6; y++) for (let x = 3; x <= 12; x++) put(x, y, (x * 2 + y) % 3 ? "n" : "w");
    put(7, 5, "G"); put(8, 5, "G");
  } else if (kind === "heart") {
    const rows = [[2, 4, 6], [2, 9, 11], [3, 1, 13], [4, 2, 13], [5, 3, 12], [6, 3, 12], [7, 4, 11], [8, 5, 10], [9, 6, 9], [10, 7, 8]];
    for (const [y, a, b] of rows) for (let x = a; x <= b; x++) put(x, y, (x + y) % 4 === 0 ? "P" : (x + y) % 3 ? "r" : "p");
    put(5, 4, "n"); put(6, 4, "n");
  } else if (kind === "lamb") {
    const body = [[4, 2, 11], [5, 1, 12], [6, 1, 12], [7, 1, 12], [8, 2, 11]];
    for (const [y, a, b] of body) for (let x = a; x <= b; x++) put(x, y, (x + y) % 3 ? "w" : "n");
    put(1, 4, "w"); put(2, 5, "w");
    for (let x = 12; x <= 15; x++) put(x, 3, "s"); for (let x = 12; x <= 15; x++) put(x, 4, "s");
    put(12, 3, "w"); put(15, 5, "s"); put(14, 4, "k"); put(13, 3, "w");
    for (const x of [4, 6, 9, 11]) { put(x, 9, "w"); put(x, 10, "w"); put(x, 11, "k"); }
    put(8, 1, "y"); put(9, 1, "y"); put(10, 1, "y"); put(11, 2, "y"); put(12, 2, "y"); put(13, 1, "y");
  } else { // chalice and host
    for (const [x, y] of [[8, 1], [7, 2], [8, 2], [9, 2], [7, 3], [8, 3], [9, 3], [8, 4]]) put(x, y, "n");
    put(8, 1, "y"); put(6, 2, "G"); put(10, 2, "G"); put(6, 4, "G"); put(10, 4, "G");
    for (let x = 4; x <= 11; x++) put(x, 5, x >= 6 && x <= 9 ? "d" : "G");
    for (let x = 4; x <= 11; x++) put(x, 6, "G");
    for (let x = 5; x <= 10; x++) put(x, 7, "G");
    for (let x = 6; x <= 9; x++) put(x, 8, "G");
    put(7, 9, "G"); put(8, 9, "G"); put(7, 10, "G"); put(8, 10, "G");
    for (let x = 4; x <= 11; x++) put(x, 11, "G");
  }
  return out(g);
}
const MOTIF_KINDS = ["heart", "cross", "lamb", "chalice"];
const MOTIFS = MOTIF_KINDS.map((k) => [0, 1, 2, 3, 4].map((f) => motifFrame(k, f)));

// Sorting table (42 x 20): frame 0 two crates of sorted petals, frame 1 three
// crates and a posy bowl; a stem bucket stands at the right leg.
function tableFrame(f) {
  const g = grid(42, 20), [P, H, V] = pen(g);
  const crate = (x, cols) => {
    H(x, x + 9, 5, cols[0]); H(x + 1, x + 8, 4, cols[1]); P(x + 2, 4, cols[2]); P(x + 5, 4, cols[0]); P(x + 7, 4, cols[1]);
    H(x, x + 9, 6, "b"); H(x, x + 9, 7, "l"); H(x, x + 9, 8, "b"); H(x, x + 9, 9, "l"); H(x, x + 9, 10, "b"); H(x, x + 9, 11, "b");
    V(x, 6, 11, "a"); V(x + 9, 6, 11, "a");
  };
  crate(2, ["r", "P", "y"]);
  crate(14, ["p", "n", "r"]);
  if (f >= 1) { crate(26, ["y", "n", "r"]); H(36, 39, 9, "u"); P(37, 7, "p"); P(38, 6, "r"); P(36, 8, "y"); }
  H(1, 40, 12, "l"); H(1, 40, 13, "b");
  V(4, 14, 19, "b"); V(37, 14, 19, "b"); H(3, 5, 19, "a"); H(36, 38, 19, "a");
  H(32, 35, 16, "g"); H(32, 35, 19, "u"); P(33, 14, "e"); P(34, 13, "e"); P(33, 12, "p");
  return out(g);
}
const TABLE = [tableFrame(0), tableFrame(1)];

// Boards with the main picture, on trestles (38 x 16): frames are the petal
// steps 0 (bare planks), 2 and 4 (half and finished heart picture).
function boardsFrame(step) {
  const g = grid(38, 16), [P, H, V] = pen(g);
  for (let y = 3; y <= 10; y++) H(1, 36, y, y % 3 ? "l" : "b");
  H(1, 36, 3, "a"); H(1, 36, 10, "a"); V(1, 3, 10, "a"); V(36, 3, 10, "a");
  V(5, 11, 15, "b"); V(32, 11, 15, "b"); H(3, 7, 15, "a"); H(30, 34, 15, "a");
  const rows = out(g);
  return step > 0 ? stamp(rows, MOTIFS[0][step], 11, 1) : rows;
}
const BOARDS = [boardsFrame(0), boardsFrame(2), boardsFrame(4)];

// Young birch in leaf (9 x 22): white trunk with dark dashes, green tuft.
function birchFrame() {
  const g = grid(9, 22), [P, H] = pen(g);
  H(1, 3, 2, "e"); H(5, 7, 1, "e"); H(2, 6, 3, "e"); H(0, 2, 4, "e"); H(6, 8, 4, "e");
  P(2, 2, "y"); P(6, 2, "y"); P(4, 4, "e"); P(3, 5, "e"); P(5, 5, "e");
  const V = (x, y0, y1, ch) => { for (let y = y0; y <= y1; y++) P(x, y, ch); };
  V(4, 5, 21, "n"); P(3, 9, "k"); P(5, 13, "k"); P(3, 17, "k"); P(5, 20, "k");
  P(4, 21, "a"); P(3, 21, "b"); P(5, 21, "b");
  return out(g);
}
const BIRCH = [birchFrame()];

// Fern frond (10 x 7) for the carpet frame; tarpaulin on sticks (34 x 15).
function fernFrame() {
  const g = grid(10, 7), [P, H] = pen(g);
  P(4, 0, "F"); H(3, 5, 1, "F"); H(2, 6, 2, "e"); H(1, 7, 3, "e"); H(0, 8, 4, "F"); H(1, 7, 5, "e");
  P(2, 3, "F"); P(7, 3, "F"); P(3, 2, "F"); P(6, 2, "F");
  return out(g);
}
const FERN = [fernFrame()];
function tarpFrame() {
  const g = grid(34, 15), [P, H, V] = pen(g);
  H(0, 33, 1, "g"); H(0, 33, 2, "g"); H(0, 33, 3, "g"); H(0, 33, 4, "k");
  V(1, 5, 14, "b"); V(32, 5, 14, "b"); H(25, 33, 5, "g");
  P(8, 2, "n"); P(20, 3, "n");
  return out(g);
}
const TARP = [tarpFrame()];

const ART = {
  makerW: { frames: MAKER_W, pal: FL_PALS.makerW },
  makerM: { frames: MAKER_M, pal: FL_PALS.makerM },
  child: { frames: CHILD, pal: FL_PALS.child },
  server: { frames: SERVER, pal: FL_PALS.server },
  folW: { frames: FOL_W, pal: FL_PALS.folW },
  folM: { frames: FOL_M, pal: FL_PALS.folM },
  canopy: { frames: CANOPY, pal: FL_PALS.canopy },
  heart: { frames: MOTIFS[0], pal: FL_PAL, ring: false },
  cross: { frames: MOTIFS[1], pal: FL_PAL, ring: false },
  lamb: { frames: MOTIFS[2], pal: FL_PAL, ring: false },
  chalice: { frames: MOTIFS[3], pal: FL_PAL, ring: false },
  table: { frames: TABLE, pal: FL_PAL },
  boards: { frames: BOARDS, pal: FL_PAL },
  birch: { frames: BIRCH, pal: FL_PAL },
  fern: { frames: FERN, pal: FL_PAL, ring: false },
  tarp: { frames: TARP, pal: FL_PAL },
  makerWSnow: { frames: snowTop(MAKER_W, { rel: true }), pal: FL_PALS.makerW, ring: false },
  makerMSnow: { frames: snowTop(MAKER_M, { rel: true }), pal: FL_PALS.makerM, ring: false },
  childSnow: { frames: snowTop(CHILD, { rel: true }), pal: FL_PALS.child, ring: false },
  serverSnow: { frames: snowTop(SERVER, { rel: true }), pal: FL_PALS.server, ring: false },
  folWSnow: { frames: snowTop(FOL_W, { rel: true }), pal: FL_PALS.folW, ring: false },
  folMSnow: { frames: snowTop(FOL_M, { rel: true }), pal: FL_PALS.folM, ring: false },
  canopySnow: { frames: snowTop(CANOPY, { rel: true }), pal: FL_PALS.canopy, ring: false },
};
const sprites = lazyArt(ART);
const MOTIF_SPRITES = ["heart", "cross", "lamb", "chalice"];

// ---- the story's choices (pure; unit-tested)
// st: what the date has seen ({ carpet: petal-steps seen, passed }).
function plan(ctx, st = {}) {
  const c = cell(ctx), f = ctx.family, wind = windOf(ctx);
  if (ctx.part === "lead") {
    return {
      scene: c >= 4 ? "boards" : "sort", cell: c,
      child: c >= 2, crates: c >= 1 ? 1 : 0,
      boardFrame: c >= 5 ? 2 : 1, lamp: lampsLit(ctx), wind,
      tarp: false, stray: false, fogSlow: f === "fog",
    };
  }
  if (ctx.part === "day" && c === 1) {
    const total = Math.max(0, Math.min(16, Math.floor(+st.carpet || 0)));
    const pic = Math.min(3, Math.floor(Math.min(total, 15) / 4));
    const from = total >= 16 ? 4 : total - pic * 4;
    return {
      scene: "lay", cell: c, pic, from, total, wind,
      tarp: f === "rain", stray: wind >= 2, fogSlow: f === "fog", lamp: lampsLit(ctx),
    };
  }
  if (ctx.part === "day" && c === 2) {
    return { scene: "procession", cell: c, passed: !!st.passed, wind, tarp: false, stray: false, fogSlow: false, lamp: lampsLit(ctx) };
  }
  return { scene: null, cell: c, wind };
}

// ---- geometry from the decoration's real box (pure)
function freeSegs(leg, box) {
  if (!leg || !box) return [];
  return [{ x0: leg.x0, x1: box.x - 8 }, { x0: box.x + box.w + 8, x1: leg.x1 }].filter((s) => s.x1 - s.x0 >= 16);
}
function zoneX(box, i) { return box.x + ((i + 0.5) * box.w) / 4; }
// Centres for two figures flanking a box: one at each end when the card has
// room, otherwise both on the roomier side (never clamped onto the box).
function flankSpots(box, card, gap = 18) {
  const l = box.x - gap, r = box.x + box.w + gap;
  const lok = l - 16 >= card.l - 8, rok = r + 16 <= card.r + 8;
  if (lok && rok) return [l, r];
  if (rok) return [r, r + 34];
  if (lok) return [l, l - 34];
  return [l];
}
// Procession slots in px from the canopy centre, ahead positive.
function procSlots(minimal) {
  return minimal
    ? [{ k: "server", slot: 66 }, { k: "canopy", slot: 0, name: "canopy" }]
    : [{ k: "server", slot: 92 }, { k: "server", slot: 66 }, { k: "canopy", slot: 0, name: "canopy" }, { k: "folW", slot: -66 }, { k: "folM", slot: -92 }];
}
function carpetStepsFor(P) {
  const steps = [0, 0, 0, 0];
  for (let i = 0; i < P.pic; i++) steps[i] = 4;
  steps[P.pic] = P.scene === "procession" ? 4 : P.from;
  if (P.scene === "procession") return [4, 4, 4, 4];
  return steps;
}

const PETAL_COLOURS = [["#c93a3a", "#e58bb0", "#c94f78"], ["#f2eee2", "#e8dcc0", "#d9a521"], ["#f2eee2", "#e8e4da"], ["#d9a521", "#f2c94c", "#f2eee2"]];
function pickWideCard(run, minW, minRoom) {
  const cards = DECOR.forPass(run.owner).filter((cd) => cd.width >= minW && (cd.room != null ? cd.room : cd.top - KEEP.y) >= minRoom);
  if (!cards.length) return null;
  return blankFirst(cards.slice().sort((a, b) => b.width - a.width), { w: minW, up: minRoom })[0];
}
function dressOf(run, S, look, snowKey, umbrella) {
  return (el) => {
    const o = { glow: 84 };
    if (snowKey) o.strips = { snow: S[snowKey] };
    if (umbrella) o.umbrella = umbrella;
    LOOKS.dress(run, el, look, o);
  };
}
const fadeA = async (C, a, ms = 900) => {
  const ok = await C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms);
  if (ok) a.el.style.opacity = "";
  return ok;
};
const fadeOutA = async (C, a, ms = 1100) => {
  const ok = await C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms);
  if (ok) a.el.style.opacity = "0";
  return ok;
};
function carpetHtml(S, box, d) {
  let h = `<div style="position:absolute;left:0;right:0;bottom:0;height:30px;background:#477d35;border-top:3px solid #2f5b24"></div>`;
  for (const fx of [0.02, 0.26, 0.5, 0.74, 0.96]) h += frameHtml(S.fern, 0, Math.round(fx * Math.max(0, box.w - S.fern.w)), 1, { attrs: "data-fern" });
  for (let i = 0; i < 4; i++) {
    const x = Math.round(((i + 0.5) * box.w) / 4 - S[MOTIF_SPRITES[i]].w / 2);
    h += frameHtml(S[MOTIF_SPRITES[i]], d.steps[i], x, 7, { cls: "motif", attrs: `data-pic="${i}" data-step="${d.steps[i]}"` });
  }
  if (d.tarp) h += frameHtml(S.tarp, 0, Math.round(((d.pic + 0.5) * box.w) / 4 - S.tarp.w / 2), -16, { attrs: "data-tarp" });
  if (d.lamp) h += steadyGlowHtml(38, box.w - 16, 4, { opacity: 0.5 });
  return h;
}
function makeCarpet(run, S, P, steps) {
  if (propLive(run.flCarpetD)) {
    propSet(run, run.flCarpetD, { steps: steps.slice(), tarp: P.tarp ? 1 : 0, pic: P.pic || 0, lamp: P.lamp ? 1 : 0, wind: P.wind }, false);
    return run.flCarpetMade;
  }
  const card = pickWideCard(run, 150, 46) || pickWideCard(run, 110, 40);
  if (!card) return null;
  const w = Math.max(104, Math.min(card.width - 16, Math.max(150, Math.round(card.width * 0.66))));
  const spec = {
    id: "fl-carpet", zone: "centre-top", at: 0.5, w, h: 34, inset: 8, sink: 3,
    pick: onCardEl(card.el), grow: (b) => fadeIn(b, P.fogSlow ? 2200 : 900), leave: fadeOut,
    data: { steps: steps.slice(), tarp: P.tarp ? 1 : 0, pic: P.pic || 0, lamp: P.lamp ? 1 : 0, wind: P.wind },
    draw: (box) => {
      box.el.innerHTML = carpetHtml(S, box, box.data);
      if (box.data.wind >= 2) for (const el of box.el.querySelectorAll("[data-fern]")) sway(el, box.data.wind, { origin: "50% 100%", k: 0.4 });
    },
  };
  const d = run.decorate(spec);
  const birches = [];
  if (card.width >= w + 44) {
    for (const zone of ["top-left", "top-right"]) {
      birches.push(run.decorate({
        id: "fl-birch", zone, slide: false, w: S.birch.w, h: S.birch.h, inset: 4, sink: 2,
        pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, data: { wind: P.wind },
        draw: (box) => {
          box.el.innerHTML = frameHtml(S.birch, 0, 0, 0);
          if (box.data.wind >= 2) sway(box.el.firstChild, box.data.wind, { origin: "50% 100%", k: 0.3 });
        },
      }));
    }
  }
  const made = { d, card, spec, birches };
  run.flCarpetD = d;
  run.flCarpetMade = made;
  return made;
}
function strayPetal(run, C, x, y, dir, wind) {
  const el = document.createElement("div");
  el.style.cssText = `position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:4px;height:4px;background:#e58bb0`;
  run.stage.appendChild(el);
  const drift = dir * (14 + wind * 5);
  return (async () => {
    const ok1 = await run.fx(el, [{ transform: "translate(0,0)" }, { transform: `translate(${drift}px,2px)` }], { duration: 800, easing: "ease-out", fill: "forwards" }).finished.then(() => true, () => false);
    const ok2 = ok1 && await run.fx(el, [{ transform: `translate(${drift}px,2px)` }, { transform: "translate(0,4px)" }], { duration: 700, easing: "ease-in", fill: "forwards" }).finished.then(() => true, () => false);
    el.remove();
    return ok2 && !C.halted;
  })();
}

// ---- scenes (one per play call)
function trickle(run, x, y, pic, fixed) {
  const cols = PETAL_COLOURS[pic] || PETAL_COLOURS[0];
  puff(run, x, y, { n: 3, spread: 5, colour: cols[Math.floor(Math.random() * cols.length)], ms: 560, dy: 22, fixed: !!fixed });
}

async function sortScene(run, ctx, P, side, D) {
  const S = sprites(), look = LOOKS.of(ctx, { indoor: true });
  const card = pickWideCard(run, 200, 50) || pickWideCard(run, 130, 44);
  let d = null, leg = null, box = null, spec = null;
  if (propLive(run.flTableD)) {
    d = run.flTableD;
    propSet(run, d, { f: P.crates, lamp: P.lamp ? 1 : 0 }, false);
    leg = propLeg(run, d, 50);
  } else if (card) {
    spec = {
      id: "fl-table", zone: "centre-top", at: 0.5, w: S.table.w, h: S.table.h, inset: 8, sink: 2,
      pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, data: { f: P.crates, lamp: P.lamp ? 1 : 0 },
      draw: (b) => { b.el.innerHTML = frameHtml(S.table, b.data.f, 0, 0) + (b.data.lamp ? steadyGlowHtml(34, 8, 10, { opacity: 0.5 }) : ""); },
    };
    d = run.decorate(spec);
    run.flTableD = d;
    leg = propLeg(run, d, 50);
  }
  const stageEl = leg ? null : stagePic(run, S, "table", P.crates, P.lamp);
  try {
    return await castPass(run, { side, legs: leg ? [leg.leg] : null, speed: 60, cycle: 520 }, async (C, legs) => {
      const fixed = !legs;
      const y = legs ? legs[0].y : innerHeight;
      box = !fixed ? (firstBox(d) || zoneBox(spec, leg.leg.c)) : null;
      const cx = fixed ? stageEl.getBoundingClientRect().left + stageEl.offsetWidth / 2 : box.x + box.w / 2;
      const cardRef = fixed ? { l: 0, r: innerWidth } : leg.leg.c;
      const bx = fixed ? { x: cx - S.table.w / 2, w: S.table.w } : box;
      const spots = fixed ? [cx - 66, cx + 66] : flankSpots(bx, cardRef);
      const dirFor = (x) => (x < bx.x + bx.w / 2 ? 1 : -1);
      const mk = (sp, name, snow, frame) => {
        const a = C.actor(sp, name, { speed: 60, dress: dressOf(run, S, look, snow, null) });
        a.el.style.opacity = "0";
        const x = spots[mk.n++];
        C.place(a, x, y, dirFor(x));
        a.d = dirFor(x);
        C.pose(a, frame, a.d);
        return a;
      };
      mk.n = 0;
      const w = mk(S.makerW, "makerW", "makerWSnow", 6);
      const m = mk(S.makerM, "makerM", "makerMSnow", 7);
      let kid = null;
      if (P.child) {
        const roomy = spots.length > 1 && spots[0] < bx.x ? spots[0] : spots[spots.length - 1];
        const away = roomy < bx.x + bx.w / 2 ? -1 : 1;
        kid = C.actor(S.child, "child", { speed: 60, dress: dressOf(run, S, look, "childSnow", null) });
        kid.el.style.opacity = "0";
        C.place(kid, roomy + away * 30, y, away < 0 ? 1 : -1);
        C.pose(kid, 6, kid.d);
      }
      { const fades = await Promise.all([fadeA(C, w, 800), fadeA(C, m, 800), ...(kid ? [fadeA(C, kid, 800)] : [])]);
        if (!fades.every(Boolean)) return; }
      for (let k = 0; k < 3; k++) {
        trickle(run, w.x + w.d * 14, w.y - 14, 0, fixed);
        if (!await C.hold([[w, 6, w.d], [m, k % 2 ? 6 : 7, m.d], ...(kid ? [[kid, 6, kid.d]] : [])], 1100, 550)) return;
        trickle(run, m.x + m.d * 16, m.y - 14, 2, fixed);
        if (!await C.hold([[w, 6, w.d], [m, 7, m.d], ...(kid ? [[kid, 6, kid.d]] : [])], 1100, 550)) return;
      }
      return true;
    });
  } finally { if (stageEl) stageEl.remove(); }
}

async function boardsScene(run, ctx, P, side, D) {
  const S = sprites(), look = LOOKS.of(ctx, { indoor: true });
  const card = pickWideCard(run, 200, 44) || pickWideCard(run, 130, 38);
  let d = null, leg = null, spec = null;
  if (propLive(run.flBoardsD)) {
    d = run.flBoardsD;
    propSet(run, d, { f: P.boardFrame, lamp: P.lamp ? 1 : 0 }, false);
    leg = propLeg(run, d, 44);
  } else if (card) {
    spec = {
      id: "fl-boards", zone: "centre-top", at: 0.5, w: S.boards.w, h: S.boards.h, inset: 8, sink: 2,
      pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, data: { f: P.boardFrame, lamp: P.lamp ? 1 : 0 },
      draw: (b) => { b.el.innerHTML = frameHtml(S.boards, b.data.f, 0, 0) + (b.data.lamp ? steadyGlowHtml(34, 8, 8, { opacity: 0.5 }) : ""); },
    };
    d = run.decorate(spec);
    run.flBoardsD = d;
    leg = propLeg(run, d, 44);
  }
  const stageEl = leg ? null : stagePic(run, S, "boards", P.boardFrame, P.lamp);
  try {
    return await castPass(run, { side, legs: leg ? [leg.leg] : null, speed: 55, cycle: 520 }, async (C, legs) => {
      const fixed = !legs;
      const y = legs ? legs[0].y : innerHeight;
      const box = !fixed ? (firstBox(d) || zoneBox(spec, leg.leg.c)) : null;
      const cx = fixed ? stageEl.getBoundingClientRect().left + stageEl.offsetWidth / 2 : box.x + box.w / 2;
      const bx = fixed ? { x: cx - S.boards.w / 2, w: S.boards.w } : box;
      const cardRef = fixed ? { l: 0, r: innerWidth } : leg.leg.c;
      const spots = fixed ? [cx - 58, cx + 58] : flankSpots(bx, cardRef);
      const dirFor = (x) => (x < bx.x + bx.w / 2 ? 1 : -1);
      const mk = (sp, name, snow, frame) => {
        const a = C.actor(sp, name, { speed: 55, dress: dressOf(run, S, look, snow, null) });
        a.el.style.opacity = "0";
        const x = spots[mk.n++];
        C.place(a, x, y, dirFor(x));
        C.pose(a, frame, a.d);
        return a;
      };
      mk.n = 0;
      const w = mk(S.makerW, "makerW", "makerWSnow", 9);
      const m = mk(S.makerM, "makerM", "makerMSnow", 8);
      let kid = null;
      if (P.child) {
        const roomy = spots[0] < bx.x + bx.w / 2 ? spots[0] : spots[spots.length - 1];
        const away = roomy < bx.x + bx.w / 2 ? -1 : 1;
        kid = C.actor(S.child, "child", { speed: 55, dress: dressOf(run, S, look, "childSnow", null) });
        kid.el.style.opacity = "0";
        C.place(kid, roomy + away * 30, y, away < 0 ? 1 : -1);
        C.pose(kid, 8, kid.d);
      }
      { const fades = await Promise.all([fadeA(C, w, 800), fadeA(C, m, 800), ...(kid ? [fadeA(C, kid, 800)] : [])]);
        if (!fades.every(Boolean)) return; }
      for (let k = 0; k < 3; k++) {
        trickle(run, m.x + m.d * 16, m.y - 16, 0, fixed);
        if (!await C.hold([[w, 9, w.d], [m, 8, m.d], ...(kid ? [[kid, 8, kid.d]] : [])], 1200, 600)) return;
        if (!await C.hold([[w, 8, w.d], [m, 9, m.d], ...(kid ? [[kid, 8, kid.d]] : [])], 1200, 600)) return;
      }
      return true;
    });
  } finally { if (stageEl) stageEl.remove(); }
}

function stagePic(run, S, kind, f, lamp) {
  const sp = S[kind];
  const el = document.createElement("div");
  el.dataset.sfFixed = "";
  el.style.cssText = `position:fixed;left:50%;bottom:0;width:${sp.w}px;height:${sp.h}px;transform:translateX(-50%);pointer-events:none`;
  el.innerHTML = frameHtml(sp, f, 0, 0) + (lamp ? steadyGlowHtml(34, 8, 10, { opacity: 0.5 }) : "");
  run.stage.appendChild(el);
  return el;
}

async function growPicture(run, C, D, P, x, y, fixed, d, steps, onStep) {
  const per = P.fogSlow ? 1500 : 950;
  for (let step = P.from + 1; step <= 4; step++) {
    trickle(run, x, y, P.pic, fixed);
    if (!await C.wait(420)) return false;
    trickle(run, x, y, P.pic, fixed);
    if (!await C.wait(per - 420)) return false;
    steps[P.pic] = step;
    if (d) propSet(run, d, { steps: steps.slice() }, false); else if (onStep) onStep(step);
    diaryMark(D, "carpet", P.pic * 4 + step);
    trickle(run, x, y, P.pic, fixed);
    if (!await C.wait(P.fogSlow ? 700 : 420)) return false;
    if (P.stray && step === 2) {
      if (!await strayPetal(run, C, x + 10, y + 8, 1, P.wind)) return false;
      if (!await C.wait(300)) return false;
    }
  }
  return true;
}

async function layScene(run, ctx, P, side, D) {
  const S = sprites(), look = LOOKS.of(ctx);
  const made = makeCarpet(run, S, P, carpetStepsFor(P));
  const leg = made ? propLeg(run, made.d, 46) : null;
  const stageEl = leg ? null : stageCarpet(run, S, P);
  try {
    return await castPass(run, { side, legs: leg ? [leg.leg] : null, speed: 60, cycle: 520 }, async (C, legs) => layScript(run, C, legs, S, look, P, D, made, leg, stageEl));
  } finally { if (stageEl) stageEl.remove(); }
}

function stageCarpet(run, S, P) {
  const w = Math.max(180, Math.min(460, innerWidth - 16));
  const el = document.createElement("div");
  el.dataset.sfFixed = "";
  el.style.cssText = `position:fixed;left:50%;bottom:0;width:${w}px;height:34px;transform:translateX(-50%);pointer-events:none`;
  el.innerHTML = carpetHtml(S, { w }, { steps: carpetStepsFor(P), tarp: P.tarp ? 1 : 0, pic: P.pic, lamp: P.lamp ? 1 : 0 });
  run.stage.appendChild(el);
  return el;
}

async function layScript(run, C, legs, S, look, P, D, made, legObj, stageEl) {
  const fixed = !legs;
  const steps = carpetStepsFor(P);
  let Z, y, holderX = null, holderDir = 1;
  if (!fixed) {
    const leg = legs[0];
    const box = firstBox(made.d) || zoneBox(made.spec, leg.c);
    Z = zoneX(box, P.pic);
    y = leg.y;
    const lx = box.x - 26, rx = box.x + box.w + 26;
    if (sideHasRoom(lx, leg) && (lx >= leg.x0 + 14 || rx > leg.x1 - 14)) { holderX = lx; holderDir = 1; }
    else if (sideHasRoom(rx, leg)) { holderX = rx; holderDir = -1; }
  } else {
    const r = stageEl.getBoundingClientRect();
    Z = r.left + ((P.pic + 0.5) * r.width) / 4;
    y = innerHeight;
    holderX = r.left - 26; holderDir = 1;
  }
  const mk = (sp, name, snow, x, dir, frame) => {
    const a = C.actor(sp, name, { speed: 60, dress: dressOf(run, S, look, snow, null) });
    a.el.style.opacity = "0";
    C.place(a, x, y, dir);
    C.pose(a, frame, dir);
    return a;
  };
  const t = mk(S.makerW, "makerW", "makerWSnow", Z - 24, 1, 8);
  const pr = mk(S.makerM, "makerM", "makerMSnow", Z + 24, -1, 9);
  const holder = holderX != null && Math.abs(holderX - Z) > 44 ? mk(S.folM, "folM", "folMSnow", holderX, holderDir, 10) : null;
  { const fades = await Promise.all([fadeA(C, t, 800), fadeA(C, pr, 800), ...(holder ? [fadeA(C, holder, 800)] : [])]);
    if (!fades.every(Boolean)) return; }
  const handX = t.x + 14, handY = t.y - 16;
  let growing = true;
  const holds = (async () => {
    while (growing && !C.halted) {
      if (!await C.hold([[t, [8, 9], 1], [pr, 9, -1], ...(holder ? [[holder, 10, holderDir]] : [])], 850, 425)) return false;
    }
    return true;
  })();
  let ok = true;
  if (P.from < 4) {
    ok = await growPicture(run, C, D, P, handX, handY, fixed, fixed ? null : made.d, steps, (step) => {
      const wrap = stageEl && stageEl.querySelector(`[data-pic="${P.pic}"]`);
      if (wrap) { setFrame(wrap, S[MOTIF_SPRITES[P.pic]], step); wrap.dataset.step = step; }
    });
  } else {
    trickle(run, handX, handY, P.pic, fixed);
    ok = await C.wait(2600);
  }
  growing = false;
  const holdsOk = await holds;
  return ok && holdsOk;
}
function sideHasRoom(x, leg) { return x >= leg.x0 + 12 && x <= leg.x1 - 12; }

async function processionScene(run, ctx, P, side, D) {
  const S = sprites(), look = LOOKS.of(ctx);
  const made = makeCarpet(run, S, P, [4, 4, 4, 4]);
  const leg = made ? propLeg(run, made.d, 46) : null;
  return castPass(run, { side, legs: leg ? [leg.leg] : null, speed: 40, cycle: 850 }, async (C, legs) => {
    const minimal = innerWidth < 620 || !legs || (legs[0].x1 - legs[0].x0) < 210;
    const slots = procSlots(minimal).map((s, i) => ({ ...s, i, name: s.name || (s.k === "server" ? (s.slot > 80 || minimal ? "serverA" : "serverB") : s.k) }));
    const aheadMax = Math.max(...slots.map((s) => s.slot));
    const speed = 36;
    const members = slots.map((s) => {
      const sp = s.k === "canopy" ? S.canopy : s.k === "server" ? S.server : S[s.k];
      const snow = s.k === "canopy" ? "canopySnow" : s.k === "server" ? "serverSnow" : `${s.k}Snow`;
      const a = C.actor(sp, s.name, { speed, cycle: s.k === "canopy" ? 900 : 700, dress: dressOf(run, S, look, snow, (s.k === "folW" || s.k === "folM") ? [7, -11] : null) });
      a.el.style.opacity = "0";
      return { ...s, a, stand: s.k === "server" ? 6 : 1 };
    });
    const chains = members.map(async (m) => {
      const lag = legs ? m.i * 250 : ((aheadMax - m.slot) / speed) * 1000;
      if (lag > 0 && !(await C.wait(lag))) return false;
      if (legs) {
        const leg0 = legs[0], len = leg0.x1 - leg0.x0;
        const scale = Math.min(1, Math.max(0.35, (len - 40) / 184));
        const slot = m.slot * scale, ahead = aheadMax * scale;
        const c0 = side > 0 ? leg0.x0 + ahead + 10 : leg0.x1 - ahead - 10;
        const c1 = side > 0 ? leg0.x1 - ahead - 10 : leg0.x0 + ahead + 10;
        C.place(m.a, c0 + side * slot, leg0.y, side);
        const wp = C.walk(m.a, leg0, c1 + side * slot);
        if (!(await fadeA(C, m.a, 1100))) return false;
        if (m.k === "canopy") diaryMark(D, "passed", true);
        if (!(await wp)) return false;
      } else {
        const ms = ((innerWidth + m.a.w) / speed) * 1000;
        const wp = C.stroll(m.a, side, ms);
        if (!(await fadeA(C, m.a, 1100))) return false;
        if (m.k === "canopy") diaryMark(D, "passed", true);
        if (!(await wp)) return false;
        return true;
      }
      C.pose(m.a, m.stand, side);
      return fadeOutA(C, m.a, 1100);
    });
    let watchChain = null;
    if (legs && !minimal) {
      const below = byTop(DECOR.forPass(run.owner)).find((cd) => cd.top > legs[0].y + 12 && cd.width >= 150 && (cd.room != null ? cd.room : cd.top - KEEP.y) >= 40);
      if (below) {
        watchChain = (async () => {
          const w1 = C.actor(S.folW, "watchW", { speed, dress: dressOf(run, S, look, "folWSnow", null) });
          w1.el.style.opacity = "0";
          const w2 = C.actor(S.folM, "watchM", { speed, dress: dressOf(run, S, look, "folMSnow", null) });
          w2.el.style.opacity = "0";
          C.place(w1, below.l + 70, below.top, side); C.pose(w1, P.passed ? 11 : 10, side);
          C.place(w2, below.r - 70, below.top, side); C.pose(w2, 11, side);
          if (!(await fadeA(C, w1, 1200)) || !(await fadeA(C, w2, 1200))) return false;
          const len = legs[0].x1 - legs[0].x0;
          const total = ((len + aheadMax * 2) / speed) * 1000;
          if (!(await C.hold([[w1, P.passed ? 11 : 10, side], [w2, 11, side]], Math.max(1500, total - 2400), 800))) return false;
          return (await fadeOutA(C, w1, 1100)) && (await fadeOutA(C, w2, 1100));
        })();
      }
    }
    const all = await Promise.all(watchChain ? [...chains, watchChain] : chains);
    return all.every(Boolean);
  });
}

async function play(run, ctx) {
  const D = diaryOf(run, "fronleichnamDate", { st: { carpet: 0, passed: false } });
  const P = plan(ctx, D.st);
  if (!P.scene) return;
  run.flSeq = (run.flSeq || 0) + 1;
  const side = run.flSeq % 2 ? 1 : -1;
  if (!(await run.settle(1500))) return;
  if (P.scene === "sort") await sortScene(run, ctx, P, side, D);
  else if (P.scene === "boards") await boardsScene(run, ctx, P, side, D);
  else if (P.scene === "lay") await layScene(run, ctx, P, side, D);
  else if (P.scene === "procession") await processionScene(run, ctx, P, side, D);
}

defineSeason({
  id: "fronleichnam-de",
  name: "Fronleichnam",
  since: "0.3.3",
  aka: ["Prangertag", "Blumenteppich"],
  cultures: ["germany"],
  date: DATE.westernEaster(60),
  region: ["Baden-Württemberg", "Bavaria", "Hesse", "North Rhine-Westphalia", "Rhineland-Palatinate", "Saarland"],
  parts: { lead: { days: 1 }, day: { phases: ["dawn", "morning"] }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the canopy group", select: '[data-sf-actor="canopy"]' },
    decor: { name: "the petal carpet", id: "fl-carpet", min: 1 },
  },
  internals: {
    ART, sprites, FL_PAL, FL_PALS, MAKER_W, MAKER_M, CHILD, SERVER, CANOPY, MOTIFS, MOTIF_KINDS, TABLE, BOARDS, BIRCH, FERN, TARP,
    plan, freeSegs, flankSpots, zoneX, procSlots, carpetStepsFor, PETAL_COLOURS,
  },
});

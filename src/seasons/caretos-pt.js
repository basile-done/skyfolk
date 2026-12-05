// caretos-pt: Caretos de Podence (Carnival Sunday to Shrove Tuesday, Western Easter −49 to −47; Trás-os-Montes): bands in fringed red, yellow and green wool with tin masks and cowbells run and leap along the cards, the children copy them, a neighbour's door lets them in, a scroll is read from a balcony on Monday night, the mask comes off on Tuesday at dusk and the suit is hung on its peg; no lead-up, no afterglow
//
// For three days the Caretos of Podence run and leap through the village in
// suits of thick wool fringes, with a plain tin mask and cowbells on the
// belt that ring with a swing of the hips; small children in the same dress
// run behind them and copy every jump. They call at the houses of
// neighbours; on Monday night a mock list is read out to laughter; on
// Tuesday the masks come off and the suits are put away for a year.
//
// The Careto is a mask and nothing more: a pale tin face with a pointed
// nose under a rounded wool hood. The cast is the Caretos, the children, an
// older neighbour in his doorway and a village lad on the balcony and at the
// peg. Nobody is chased, nothing is burned, and every bare face is plain.

// ---- art
const WOOL = { R: "#d63a33", M: "#8e2320", O: "#f2c443", Y: "#c79a1e", V: "#3f9a4a", E: "#2f7a3a" };
const WOOL_WET = { R: "#a8322c", M: "#6e1b18", O: "#b98f1c", Y: "#8f6e12", V: "#2f7a3a", E: "#225a2a" };
const CT_PAL = {
  ...PAL, ...WOOL, T: "#b9c0c8", t: "#e6eaee", G: "#b8862b", q: "#8b9098", h: "#c9ccd1", F: "#ffd98a", p: "#efe6cf", c: "#9a958a",
};
// The three suits: the same frames with the wool colours turned round
// (red-yellow-green, green-red-yellow, yellow-green-red).
const TURN = [["R", "O", "V"], ["V", "R", "O"], ["O", "V", "R"]];
const DARK = { R: "M", O: "Y", V: "E" };
function suitPal(v, wet) {
  const src = wet ? WOOL_WET : WOOL, p = { ...CT_PAL };
  ["R", "O", "V"].forEach((k, i) => { const to = TURN[v][i]; p[k] = src[to]; p[DARK[k]] = src[DARK[to]]; });
  return p;
}
const pen = (g) => [(x, y, c) => px(g, x, y, c), (x0, x1, y, c) => hl(g, x0, x1, y, c)];
// The wool: every "W" cell becomes a fringe row; deep 2: rows two pixels
// deep from row `top`, the lower one ragged (every other pixel dark).
function wool(g, top, deep, lift, shift) {
  g.forEach((row, y) => row.forEach((ch, x) => {
    if (ch !== "W") return;
    const k = y - top + lift, i = ((Math.floor(k / deep) % 3) + 3) % 3, c = ["R", "O", "V"][i];
    row[x] = deep > 1 && ((k % 2) + 2) % 2 === 1 && (x + shift) % 2 === 0 ? DARK[c] : c;
  }));
}
const shiftRow = (g, y, d) => { if (!g[y] || !d) return; const r = g[y]; g[y] = d > 0 ? [".", ...r.slice(0, -1)] : [...r.slice(1), "."]; };

// The Careto, 16 × 22, facing right. Frames 0-3 run, 4 leap, 5 slip, 6
// stand, 7 hips left, 8 hips right, 9 knock, 10 mask off, 11 wiping the
// brow. `bare`: the same with the face shown and the mask in the hand.
const CF = { leap: 4, slip: 5, stand: 6, hipL: 7, hipR: 8, knock: 9, off: 10, wipe: 11 };
const C_LEGS = {
  r0: [[5, 4, 3, 2, 1], [8, 9, 10, 11, 12]], r1: [[6, 6, 6, 6, 6], [7, 7, 7, 7, 7]], r2: [[5, 4, 4, 3, 2], [8, 8, 9, 10, 11]],
  r3: [[5, 5, 4, 3], [7, 7, 7, 7, 7]], leap: [[4, 5, 6], [8, 9, 10]], slip: [[4, 3, 2, 1, 0], [8, 9, 10, 11, 12]], stand: [[4, 4, 4, 4, 4], [8, 8, 8, 8, 8]],
};
// arms: [near pixels, near glove, far pixels, far glove]
const C_ARMS = {
  down: [[[12, 9], [12, 10], [12, 11], [12, 12]], [12, 13], [[2, 9], [2, 10], [2, 11]], [2, 12]],
  fwd: [[[12, 9], [13, 10], [13, 11], [14, 12]], [14, 13], [[2, 9], [1, 10], [1, 11]], [1, 12]],
  back: [[[12, 9], [12, 10], [11, 11]], [11, 12], [[2, 9], [2, 10], [3, 11]], [3, 12]],
  up: [[[12, 8], [13, 8], [14, 8], [15, 7]], [15, 6], [[2, 8], [1, 7], [1, 6], [0, 5]], [0, 4]],
  out: [[[12, 9], [13, 9], [14, 9]], [15, 9], [[2, 9], [1, 9]], [0, 9]],
  knock: [[[12, 9], [13, 8], [14, 7]], [15, 6], [[2, 9], [2, 10], [2, 11]], [2, 12]],
  hold: [[[12, 9], [12, 10], [12, 11]], [12, 12], [[2, 9], [2, 10], [2, 11]], [2, 12]],
  wipe: [[[12, 9], [12, 10], [12, 11]], [12, 12], [[8, 4], [9, 3], [10, 3], [11, 3]], [12, 3]],
};
const MINI_MASK = ["tT.", "TkT", "TTt", "TT."];
function caretoFrame(legs, arm, o = {}) {
  const g = grid(16, 22), [P, H] = pen(g), hip = o.hip || 0;
  H(4, 9, 0, "W"); H(3, 10, 1, "W");
  for (let y = 2; y <= 7; y++) H(2, 8, y, "W");
  H(4, 10, 8, "W");
  for (let y = 9; y <= 13; y++) H(3, 11, y, "W");
  for (let y = 14; y <= 15; y++) H(2, 12, y, "W");
  const [back, front] = C_LEGS[legs];
  for (const xs of [back, front]) {
    xs.forEach((x, i) => H(x, x + 2, 16 + i, "W"));
    H(xs[xs.length - 1], xs[xs.length - 1] + 3, 16 + xs.length, "a");
  }
  const [near, ng, far, fg] = C_ARMS[arm];
  for (const [x, y] of far) P(x, y, "W");
  for (const [x, y] of near) P(x, y, "W");
  wool(g, 8, 2, o.lift || 0, o.bounce || 0);
  P(fg[0], fg[1], "k"); P(ng[0], ng[1], "k");
  H(3, 11, 13, "k");
  // the face: the tin mask, or a plain face with a lock of hair
  if (o.face) {
    H(9, 10, 2, "b"); H(11, 13, 2, "s");
    for (let y = 3; y <= 7; y++) H(9, 13, y, "s");
    P(9, 3, "b"); P(12, 4, "k"); P(14, 5, "s"); P(11, 6, "k"); P(12, 6, "k");
  } else {
    P(9, 2, "T"); H(10, 12, 2, "t"); P(13, 2, "T");
    for (let y = 3; y <= 7; y++) H(9, 13, y, "T");
    P(12, 4, "k"); P(14, 4, "T"); P(14, 5, "T"); P(15, 5, "t"); H(11, 12, 7, "k");
  }
  if (arm === "wipe") { for (const [x, y] of far) P(x, y, "R"); P(fg[0], fg[1], "k"); }
  if (o.mask) MINI_MASK.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") P(13 + x, 11 + y, c); }));
  for (let y = 12; y <= 17; y++) shiftRow(g, y, hip);
  // three cowbells on the belt: brass, a highlight, a clapper
  const [bx, by] = o.bells || [0, 0];
  for (const x0 of [4, 7, 10]) { const x = x0 + bx, y = 14 + by; H(x, x + 1, y, "G"); H(x, x + 1, y + 1, "G"); P(x, y, "y"); P(x, y + 2, "k"); }
  return out(g);
}
const caretoFrames = (bare) => {
  const f = (legs, arm, o = {}) => caretoFrame(legs, arm, bare ? { ...o, face: true, mask: true } : o);
  return [
    f("r0", "fwd", { bells: [-1, 0] }), f("r1", "back", { bells: [-1, 0], bounce: 1 }), f("r2", "fwd", { bells: [-1, 0] }), f("r3", "back", { bells: [-1, 0], bounce: 1 }),
    f("leap", "up", { lift: 1, bells: [-3, -1] }), f("slip", "out", {}), f("stand", "down", {}),
    f("stand", "down", { hip: -1, bells: [2, 0] }), f("stand", "down", { hip: 1, bells: [-2, 0] }), f("stand", "knock", {}),
    caretoFrame("stand", "hold", { face: true, mask: true }), caretoFrame("stand", "wipe", { face: true, mask: true }),
  ];
};
const CARETO = caretoFrames(false), CARETO_BARE = caretoFrames(true);

// The child, 11 × 14: the same dress, one small bell, the small mask pushed
// up on the forehead. 0-3 run, 4 leap, 5 wobble, 6 stand, 7-8 hips, 9 looking
// up, 10 cheer.
const KF = { leap: 4, wobble: 5, stand: 6, hipL: 7, hipR: 8, up: 9, cheer: 10 };
const K_LEGS = { r0: [2, 7], r1: [4, 5], r2: [3, 6], r3: [4, 6], slip: [1, 8], stand: [3, 6] };
const K_ARMS = {
  down: [[[8, 7], [8, 8]], [8, 9], [], null], fwd: [[[8, 7], [9, 8]], [9, 9], [], null],
  up: [[[8, 6], [9, 5]], [9, 4], [[2, 7], [1, 6], [1, 5]], [1, 4]], out: [[[8, 8], [9, 8]], [10, 8], [[2, 8], [1, 8]], [0, 8]],
};
function kidFrame(legs, arm, o = {}) {
  const g = grid(11, 14), [P, H] = pen(g), hip = o.hip || 0;
  H(3, 6, 0, "W");
  for (let y = 1; y <= 6; y++) H(2, 4, y, "W");
  H(3, 7, 7, "W"); H(3, 7, 8, "W"); H(3, 7, 9, "W"); H(2, 8, 10, "W"); H(2, 8, 11, "W");
  if (legs === "leap") { H(3, 5, 12, "a"); H(6, 8, 12, "a"); } else {
    const [b, f] = K_LEGS[legs];
    for (const x of [b, f]) { H(x, x + 1, 12, "W"); H(x, x + 2, 13, "a"); }
  }
  const [near, ng, far, fg] = K_ARMS[arm];
  for (const [x, y] of [...far, ...near]) P(x, y, "W");
  wool(g, 7, 1, 0, 0);
  if (fg) P(fg[0], fg[1], "s");
  P(ng[0], ng[1], "s");
  H(5, 8, 1, "T"); H(5, 8, 2, "T"); P(9, 1, "t"); P(6, 2, "t");
  for (let y = 3; y <= 6; y++) H(5, 8, y, "s");
  if (o.look) { P(7, 3, "k"); P(8, 5, "k"); } else { P(7, 4, "k"); P(7, 6, "k"); P(8, 6, "k"); }
  for (let y = 9; y <= 12; y++) shiftRow(g, y, hip);
  const bx = 3 - 2 * hip;
  H(bx, bx + 1, 10, "G"); H(bx, bx + 1, 11, "G");
  return out(g);
}
const FACANITO = [
  kidFrame("r0", "fwd"), kidFrame("r1", "down"), kidFrame("r2", "fwd"), kidFrame("r3", "down"), kidFrame("leap", "up"), kidFrame("slip", "out"),
  kidFrame("stand", "down"), kidFrame("stand", "down", { hip: -1 }), kidFrame("stand", "down", { hip: 1 }), kidFrame("stand", "down", { look: true }), kidFrame("stand", "up"),
];

// The village lad, 12 × 20: 0-3 walk, 4 jump, 5 slip, 6 near arm up (at the
// peg), 7 stand, 8 the rolled scroll in both hands, 9 reading, 10 laughing.
const RF = { up: 6, stand: 7, hold: 8, read: 9, laugh: 10 };
const R_LEGS = {
  r0: [[4, 3, 3, 2], [6, 7, 7, 8]], r1: [[5, 5, 5, 5], [6, 6, 6, 6]], r2: [[4, 4, 3, 3], [6, 6, 7, 7]], r3: [[5, 5, 4], [6, 6, 6, 6]],
  jump: [[4, 5], [6, 7]], slip: [[3, 2, 1, 0], [7, 8, 9, 10]], stand: [[4, 4, 4, 4], [6, 6, 6, 6]],
};
const R_ARMS = {
  down: [[9, 7], [9, 8], [9, 9], [9, 10], [9, 11, "s"]], up: [[9, 6], [9, 5], [10, 4], [10, 3, "s"]],
  out: [[9, 8], [10, 8], [11, 8, "s"], [2, 8], [1, 8], [0, 8, "s"]], jump: [[9, 6], [10, 5], [10, 4, "s"], [2, 6], [1, 5], [1, 4, "s"]],
  hold: [[9, 7], [10, 8], [11, 8, "s"], [10, 10, "s"]], read: [[9, 7], [10, 6], [11, 5], [11, 4, "s"], [10, 9, "s"]],
};
function rapazFrame(legs, arm, laugh) {
  const g = grid(12, 20), [P, H] = pen(g);
  H(4, 8, 0, "k"); H(3, 10, 1, "k");
  for (let y = 2; y <= 5; y++) H(4, 8, y, "s");
  P(4, 2, "a"); P(4, 3, "a"); P(7, 3, "k");
  if (laugh) { P(8, 4, "k"); P(8, 5, "k"); }
  for (let y = 6; y <= 12; y++) H(3, 8, y, "u");
  H(4, 7, 13, "l"); H(4, 7, 14, "l");
  const [b, f] = R_LEGS[legs];
  for (const xs of [b, f]) { xs.forEach((x, i) => H(x, x + 1, 15 + i, "l")); H(xs[xs.length - 1], xs[xs.length - 1] + 2, 15 + xs.length, "a"); }
  for (const [x, y, c] of R_ARMS[arm]) P(x, y, c || "u");
  return out(g);
}
const RAPAZ = [
  rapazFrame("r0", "down"), rapazFrame("r1", "down"), rapazFrame("r2", "down"), rapazFrame("r3", "down"), rapazFrame("jump", "jump"), rapazFrame("slip", "out"),
  rapazFrame("stand", "up"), rapazFrame("stand", "down"), rapazFrame("stand", "hold"), rapazFrame("stand", "read"), rapazFrame("stand", "hold", true),
];

// The sound of a cowbell (no outline), a wisp of wool, the folded suit, the mask alone.
const CLANG = [[".....", ".G.G.", ".G.G.", "..y..", "....."], ["G...G", ".G.G.", "..y..", ".....", "....."]];
const TUFT = [["RR.", ".MR"], ["OO.", ".YO"], ["VV.", ".EV"]];
const BUNDLE = [".RRRRRRR.", "OOOOOOOOY", "VVVVVVVVE", "RRRRRRRRM", "OOOOOOOOY", ".VVVVVVV."];
const MASCARA = ["TttT..", "TTTT..", "TTkTT.", "TTTTTt", "TTTT..", "TkkT.."];

// A slice of a granite house, 26 × 24: 0 door shut, 1 open, 2 the
// neighbour in it, 3 waving, 4 laughing, 5 ajar, his head looking out.
// The window pane (18-20, 10-12) is dark: its light is a layer of its own.
function granite(P, x0, x1, y0, y1) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const r = (y - y0) % 4, b = Math.floor((y - y0) / 4);
    P(x, y, r === 0 ? "h" : (x + (b % 2) * 3) % 6 === 0 ? "k" : "q");
  }
}
function casa(f) {
  const g = grid(26, 24), [P, H] = pen(g);
  for (let x = 0; x < 26; x++) { P(x, 0, x % 2 ? "d" : "r"); P(x, 1, x % 2 ? "r" : "d"); }
  granite(P, 0, 25, 2, 23);
  H(1, 11, 4, "h"); H(1, 11, 5, "h"); H(1, 11, 6, "k");
  H(16, 22, 8, "h"); for (let y = 9; y <= 13; y++) { P(15, y, "b"); P(16, y, "b"); H(17, 21, y, "h"); P(22, y, "b"); P(23, y, "b"); }
  for (let y = 10; y <= 12; y++) H(18, 20, y, "k");
  H(16, 22, 14, "h");
  for (let y = 7; y <= 23; y++) H(2, 10, y, f ? "a" : "b");
  if (f === 0) { for (let y = 7; y <= 23; y++) { P(4, y, "a"); P(7, y, "a"); } P(9, 15, "k"); }
  if (f >= 1 && f <= 4) { for (let y = 7; y <= 23; y++) P(2, y, "b"); H(3, 10, 23, "F"); H(5, 10, 22, "F"); }
  if (f >= 2 && f <= 4) {
    const up = f === 4 ? 1 : 0;
    H(5, 8, 9, "k"); H(4, 9, 10, "k");
    for (let y = 11; y <= 13; y++) H(5, 8, y, "s");
    P(6, 12, "k"); P(8, 12, "k"); H(6, 7, 13, "h");
    for (let y = 14 - up; y <= 19; y++) H(4, 9, y, "b");
    for (let y = 20; y <= 22; y++) { H(5, 6, y, "q"); H(7, 8, y, "q"); }
    if (f === 3) { P(10, 13, "b"); P(10, 12, "b"); P(10, 11, "b"); P(10, 10, "s"); }
    if (f === 4) { P(5, 17, "s"); P(8, 17, "s"); H(6, 7, 14, "k"); }
  }
  if (f === 5) {
    for (let y = 7; y <= 23; y++) { H(2, 7, y, "b"); P(4, y, "a"); }
    H(8, 10, 10, "k"); for (let y = 11; y <= 13; y++) H(8, 10, y, "s");
    P(9, 12, "k"); for (let y = 14; y <= 16; y++) H(9, 10, y, "b");
  }
  return out(g);
}
const CASA = [0, 1, 2, 3, 4, 5].map(casa);
// The balcony, 26 × 30: granite above and below, a doorway (0 shut, 1 open
// and dark) and the floor beam; the lad stands at x 7, the railing (`grade`,
// 26 × 8) goes over him at row 12.
function varanda(f) {
  const g = grid(26, 30), [P, H] = pen(g);
  granite(P, 0, 25, 0, 19); granite(P, 0, 25, 22, 29);
  H(7, 18, 0, "h");
  for (let y = 1; y <= 19; y++) H(8, 17, y, f ? "k" : "b");
  if (!f) for (let y = 1; y <= 19; y++) { P(12, y, "a"); P(13, y, "a"); }
  H(0, 25, 20, "b"); H(0, 25, 21, "a");
  return out(g);
}
const VARANDA = [varanda(0), varanda(1)];
const GRADE = (() => { const g = grid(26, 8), [P, H] = pen(g); H(0, 25, 0, "b"); for (let y = 1; y < 8; y++) for (const x of [1, 6, 11, 14, 19, 24]) P(x, y, "a"); return out(g); })();
// The scroll, 6 × 22: 0 rolled, 1 a hand's length, 2 to the rail's foot, 3
// down to the card top with the end curled. Grey dashes, no letters.
function rolo(n) {
  const g = grid(6, 22), [P, H] = pen(g), end = [2, 7, 13, 19][n];
  H(1, 4, 0, "p"); P(0, 1, "c"); H(1, 4, 1, "p"); P(5, 1, "c"); H(1, 4, 2, "p");
  for (let y = 3; y <= end; y++) { H(1, 4, y, "p"); if (y % 2) H(2, 3, y, "c"); }
  if (n === 3) { H(1, 5, 20, "p"); H(2, 4, 21, "c"); }
  return out(g);
}
const ROLO = [0, 1, 2, 3].map(rolo);
// The peg board, 14 × 24, hung on a card's face: 0 bare, 1 the empty suit,
// 2 with the mask and the bell belt.
function cabide(f) {
  const g = grid(14, 24), [P, H] = pen(g);
  H(0, 13, 0, "b"); H(0, 13, 1, "b"); H(0, 13, 2, "a");
  for (const x of [2, 7, 11]) P(x, 3, "a");
  if (f >= 1) {
    H(6, 8, 4, "W");
    for (let y = 5; y <= 8; y++) H(5, 9, y, "W");
    for (let y = 9; y <= 17; y++) H(5, 9, y, "W");
    for (let y = 9; y <= 15; y++) { P(4, y, "W"); P(10, y, "W"); }
    for (let y = 18; y <= 23; y++) { H(5, 6, y, "W"); H(8, 9, y, "W"); }
    wool(g, 9, 2, 0, 0);
    H(8, 9, 6, "a"); H(8, 9, 7, "a");
  }
  if (f === 2) {
    MASCARA.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") P(x, 4 + y, c); }));
    for (let y = 4; y <= 8; y++) P(11, y, "k");
    for (const [x, y] of [[11, 9], [12, 11], [11, 13]]) { H(x, x + 1, y, "G"); P(x, y + 1, "G"); P(x + 1, y + 1, "y"); }
  }
  return out(g);
}
const CABIDE = [0, 1, 2].map(cabide);

const art = (frames, o) => ({ frames, pal: CT_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const SUITS = ["careto", "careto2", "careto3"];
const KIDS = ["facanito", "facanito2"];
const sheets = {};
for (const wet of [false, true]) {
  SUITS.forEach((n, v) => { for (const bare of [false, true]) sheets[`${n}${bare ? "Bare" : ""}${wet ? "Wet" : ""}`] = { frames: bare ? CARETO_BARE : CARETO, pal: suitPal(v, wet) }; });
  KIDS.forEach((n, v) => { sheets[`${n}${wet ? "Wet" : ""}`] = { frames: FACANITO, pal: suitPal(v, wet) }; });
}
const eyeRow = (f) => { for (let y = 0; y < f.length; y++) { const x = f[y].indexOf("sk"); if (x >= 0) return y; } return -1; };
const ART = {
  ...sheets,
  rapaz: art(RAPAZ),
  caretoSnow: over(snowTop(CARETO, { rel: true, thick: 2 })), facanitoSnow: over(snowTop(FACANITO, { rel: true, thick: 2 })), rapazSnow: over(snowTop(RAPAZ, { rel: true, thick: 2 })),
  facanitoShades: over(shadesOn(FACANITO, (f, i) => (i === KF.up ? null : [4, 6, 8]))),
  rapazShades: over(shadesOn(RAPAZ, (f) => { const y = eyeRow(f); return y < 0 ? null : [y, 6, 8]; })),
  clang: over(CLANG), tuft: over(TUFT), bundle: art([BUNDLE]), mascara: art([MASCARA]),
  casa: art(CASA), varanda: art(VARANDA), grade: art([GRADE]), rolo: art(ROLO), cabide: art(CABIDE),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SCENES = [
  { small: "home", dawn: "maskOn", morning: "run", afternoon: "visit", dusk: "lamps", evening: "glow" },
  { small: "scrollHome", dawn: "outDoor", morning: "visitIn", afternoon: "leapIn", dusk: "gathering", evening: "scroll" },
  { small: "pegQuiet", dawn: "knockOut", morning: "run2", afternoon: "lastRound", dusk: "unmask", evening: "peg" },
];
const BAND_SCENES = { run: "greet", visit: "in", lamps: "greet", glow: "peek", visitIn: "in", leapIn: "stay", run2: "greet", lastRound: "in" };
const LEAPS = { run: 1, visit: 1, visitIn: 1, leapIn: 1, run2: 2, lastRound: 1 };
const WALK = { home: 55, scrollHome: 55, maskOn: 60, unmask: 60, peg: 60, pegQuiet: 60 };
const cellOf = (ctx) => (ctx.phase === "night" || !["dawn", "morning", "afternoon", "dusk"].includes(ctx.phase) ? (ctx.rising === true ? "small" : "evening") : ctx.phase);
const sceneOf = (ctx) => SCENES[Math.max(0, Math.min(2, ctx.dayIndex || 0))][cellOf(ctx)];
function plan(ctx, w) {
  const f = ctx.family, scene = sceneOf(ctx), cell = cellOf(ctx), wide = typeof w === "number" ? w : typeof innerWidth === "number" ? innerWidth : 1280;
  const storm = f === "storm", wild = storm || f === "exceptional", night = cell === "small" || cell === "evening";
  const last = scene === "lastRound" && wide >= 600, big = (scene === "visit" || scene === "leapIn") && wide >= 900;
  let visit = BAND_SCENES[scene] || null;
  if (storm && (visit || scene === "gathering" || scene === "scroll" || scene === "unmask")) visit = "shelter";
  else if (f === "exceptional" && visit) visit = night ? "shelter" : "pass";
  return {
    scene, cell,
    band: wild ? 2 : last || big ? 3 : 2,
    kids: storm || cell === "small" || scene === "glow" ? 0 : last ? 2 : 1,
    pegKid: scene === "peg" && !wild,
    speed: WALK[scene] || (ctx.band === "hot" ? 75 : scene === "lamps" ? 88 : 110),
    leaps: wild ? 0 : LEAPS[scene] || 0,
    visit,
    noRead: storm || (f === "exceptional" && night),
    marks: f === "rain" ? 0.5 : 1,
    wet: f === "rain" || storm,
    hurry: wild,
    lamp: ctx.phase === "dusk" || ctx.phase === "night" || f === "fog",
    wipe: ctx.band === "hot" ? "every" : ctx.band === "warm" ? "last" : null,
    shake: f === "snow",
    slip: ctx.band === "freezing" && f !== "snow",
    stamp: ctx.band === "freezing",
    open: f === "fog" || (ctx.band === "hot" && f !== "rain" && !storm && f !== "snow"),
    windy: windOf(ctx) === 2, still: windOf(ctx) === 0,
    lengths: f === "rain" ? 2 : 3,
  };
}
// Tuesday at dusk, after the masks are off, the real sky has the last word.
function skyWord(ctx) {
  if ((ctx.dayIndex || 0) !== 2 || ctx.phase !== "dusk") return null;
  if (ctx.family === "snow" || ctx.band === "freezing") return "winter";
  if ((ctx.family === "clear" || ctx.family === "partly") && ["mild", "warm", "hot"].includes(ctx.band)) return "fan";
  return null;
}

// ---- small helpers
const STOP = {}, $ = async (p) => { if (!(await p)) throw STOP; return true; };
const safe = (fn) => fn().catch((e) => { if (e !== STOP) throw e; return false; });
const DOOR_X = 14, LINTEL = [14, 10], PANE = [38, 22], WIN = [40, 24]; // px in the house box
// the actor and decoration names the self-test looks for
const CARETO_ACTOR = { name: "careto" }, DOOR_DECOR = { id: "door" }, DECOR_IDS = { door: DOOR_DECOR.id, balcony: "balcony", peg: "peg" };
const boxCx = (d) => { const b = firstBox(d); return b ? b.x + b.w / 2 : null; };
const casaEl = (b) => b.el.querySelector("[data-casa]");
// A picture of a sprite's frame floating up in a parent (rise draws frame 0).
function mark(X, parent, f, x, y, o = {}) {
  rise(X.run, parent, X.S.clang, x, y, { up: 16, ms: 900, cls: "ct-clang", ...o });
  if (f) setFrame(parent.lastElementChild, X.S.clang, f);
}
// One bell sound from a member's hip.
function clang(X, m, f) {
  if (X.quiet) return;
  const a = m.a, hx = m.kind === "kid" ? 9 : 14, hy = m.kind === "kid" ? 22 : 30;
  mark(X, a.el, m.kind === "kid" ? 0 : f, a.d > 0 ? hx : a.w - hx, hy, { dx: -a.d * 6 });
}
// A wisp of wool thrown off by a leap in the wind, drifting downwind.
function tuftOff(X, m, f) {
  const sp = X.S.tuft, el = frameEl(sp, f, 0, 0), a = m.a, x = a.x - a.d * 4, y = a.y - a.h / 2;
  X.run.stage.appendChild(el);
  X.run.fx(el, [{ transform: `translate(${Math.round(x)}px,${Math.round(y)}px)`, opacity: 1 }, { transform: `translate(${Math.round(x - 18 - Math.random() * 10)}px,${Math.round(y + 12)}px)`, opacity: 0 }],
    { duration: 1100, easing: "ease-out", fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
}

// ---- the decorations
// Cards for a decoration the band can reach: on its route's platforms with
// room above them, else (one row of cards under the strip) the stand-ins.
function decorCards(run, minW, room) {
  const walk = DECOR.forPass(run.owner).filter((c) => c.room == null || c.room >= room);
  return upperCards(walk.length ? walk : DECOR.forDecor(run.owner), minW);
}
function doorDecor(X) {
  const { run, S, st, P } = X, base = P.open ? 1 : 0, lit = X.lit != null ? X.lit : P.lamp ? 1 : 0;
  if (!st.door || st.door.dead) {
    const own = ownCard(run), c = decorCards(run, 150, 62).find((k) => k.el !== own && k.el !== st.balEl && k.el !== st.pegEl);
    if (!c) return null;
    st.doorEl = c.el;
    st.door = run.decorate({
      id: DECOR_IDS.door, zone: "centre-top", at: 0.7, w: S.casa.w, h: S.casa.h, inset: 6, sink: 2,
      pick: (cards) => cards.filter((k) => k.el === st.doorEl), data: { f: base, lit },
      draw: (box) => {
        box.el.innerHTML = frameHtml(S.casa, box.data.f, 0, 0, { attrs: "data-casa" })
          + `<div class="ct-pane" style="position:absolute;left:${PANE[0]}px;top:${PANE[1]}px;width:6px;height:6px;background:${CT_PAL.F};opacity:${box.data.lit}">${glowHtml(40, 3, 3)}</div>`;
      },
    });
    return st.door;
  }
  setDoor(X, base);
  setLit(X, lit);
  return st.door;
}
function setDoor(X, f) {
  const d = X.st.door;
  if (!d || d.dead) return;
  d.data.f = f;
  for (const b of boxesOf(d)) setFrame(casaEl(b), X.S.casa, f);
}
function setLit(X, v, ms = 2000) {
  const d = X.st.door;
  if (!d || d.dead || d.data.lit === v) return;
  const from = d.data.lit;
  d.data.lit = v;
  for (const b of boxesOf(d)) { const p = b.el.querySelector(".ct-pane"); if (p) X.run.fx(p, [{ opacity: from }, { opacity: v }], { duration: ms, fill: "forwards" }); }
}
// The door nudged by a knock, or the house rocked by the bells inside.
function nudge(X, n = 2, ms = 120) {
  for (const b of boxesOf(X.st.door)) {
    const kf = [{ transform: "translateX(0)" }];
    for (let i = 0; i < n; i++) kf.push({ transform: `translateX(${i % 2 ? -1 : 1}px)` }, { transform: "translateX(0)" });
    X.run.fx(casaEl(b), kf, { duration: ms * 2 * n });
  }
}
function ringHouse(X, n, every) {
  const b = firstBox(X.st.door);
  if (!b) return;
  for (let i = 0; i < n; i++) X.run.later(i * every, () => { if (b.el.isConnected) mark(X, b.el, i % 2, i % 2 ? WIN[0] : LINTEL[0], i % 2 ? WIN[1] : LINTEL[1], { dx: 0 }); });
}
function balconyDecor(X, data) {
  const { run, S, st, ctx } = X;
  if (!st.bal || st.bal.dead) {
    const own = ownCard(run), sp = S.varanda;
    const c = decorCards(run, 150, sp.h + 4).find((k) => k.el !== own && k.el !== st.doorEl);
    if (!c) return null;
    st.balEl = c.el;
    st.bal = run.decorate({
      id: DECOR_IDS.balcony, zone: "centre-top", at: 0.5, w: sp.w, h: sp.h, inset: 6, sink: 2,
      pick: (cards) => cards.filter((k) => k.el === st.balEl), data: { ...data },
      draw: (box) => {
        const d = box.data;
        box.el.innerHTML = frameHtml(sp, d.door, 0, 0) + (d.lit ? glowHtml(40, 27, 22) : "")
          + (d.lad != null ? frameHtml(S.rapaz, d.lad, 14, 0, { attrs: "data-lad" }) : "") + frameHtml(S.grade, 0, 0, 24)
          + (d.rolo != null ? frameHtml(S.rolo, d.rolo, d.lad != null || d.rolo ? 32 : 24, d.lad != null || d.rolo ? 16 : 18, { attrs: "data-rolo", style: "transform-origin:50% 0%" }) : "");
        const r = box.el.querySelector("[data-rolo]"), w = windOf(box.ctx || ctx);
        if (r && d.rolo >= 2 && w > 0) sway(r, w, { origin: "50% 0%", k: 0.4 });
      },
    });
    return st.bal;
  }
  Object.assign(st.bal.data, data);
  DECOR.redraw(st.bal);
  return st.bal;
}
const setBal = (X, data) => { const d = X.st.bal; if (d && !d.dead) { Object.assign(d.data, data); DECOR.redraw(d); } };
function pegDecor(X, f) {
  const { run, S, st, ctx } = X, sp = S.cabide;
  if (!st.peg || st.peg.dead) {
    const own = ownCard(run), c = decorCards(run, 120, 62).find((k) => k.el !== own && k.el !== st.doorEl);
    if (!c) return null;
    st.pegEl = c.el;
    st.peg = run.decorate({
      id: DECOR_IDS.peg, zone: "top-right", w: sp.w, h: sp.h, inset: 16, sink: sp.h - 8,
      pick: (cards) => cards.filter((k) => k.el === st.pegEl), data: { f },
      draw: (box) => {
        box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { attrs: "data-cabide", style: "transform-origin:50% 8px" });
        const w = windOf(box.ctx || ctx);
        if (box.data.f && w > 0) sway(box.el.firstChild, w, { origin: "50% 8px", k: 0.5 });
      },
    });
    return st.peg;
  }
  st.peg.data.f = f;
  DECOR.redraw(st.peg);
  return st.peg;
}
const setPeg = (X, f) => { const d = X.st.peg; if (d && !d.dead) { d.data.f = f; DECOR.redraw(d); } };

// ---- the cast
function sheetOf(X, m, bare) { return X.S[`${m.suit}${bare ? "Bare" : ""}${X.P.wet ? "Wet" : ""}`]; }
function dressOf(X, o) {
  const { run, look, ctx } = X;
  return (el) => {
    LOOKS.dress(run, el, look, o);
    if (ctx.phase === "dusk" && !look.glow && o.glow) run.glow(el, o.glow, parseFloat(el.style.width) / 2, parseFloat(el.style.height) / 2);
  };
}
function caretoM(X, i, bare) {
  const m = { kind: "careto", i, suit: SUITS[X.order[i % 3]], stand: CF.stand };
  m.a = X.C.actor(sheetOf(X, m, bare), CARETO_ACTOR.name, { dress: dressOf(X, { strips: { snow: X.S.caretoSnow }, glow: 90, mouth: [8, 15], brow: [8, 8] }) });
  m.bare = !!bare;
  return m;
}
function kidM(X, i) {
  const m = { kind: "kid", i, suit: KIDS[i % 2], stand: KF.stand };
  m.a = X.C.actor(X.S[`${m.suit}${X.P.wet ? "Wet" : ""}`], "facanito", { dress: dressOf(X, { strips: { snow: X.S.facanitoSnow, shades: X.S.facanitoShades }, glow: 64, mouth: [4, 13] }) });
  return m;
}
function rapazM(X) {
  const m = { kind: "rapaz", i: 0, stand: RF.stand };
  m.a = X.C.actor(X.S.rapaz, "rapaz", { dress: dressOf(X, { umbrella: [2, -14], strips: { snow: X.S.rapazSnow, shades: X.S.rapazShades }, glow: 70, mouth: [4, 10] }) });
  return m;
}
const bigOf = (M) => M.filter((m) => m.kind === "careto");
const kidsOf = (M) => M.filter((m) => m.kind === "kid");
function bareOn(X, m, bare) { if (m.bare !== bare) { m.bare = bare; X.C.swap(m.a, sheetOf(X, m, bare)); } }
// The bells: while a member runs, a mark rises from its hip now and then.
function bells(X) {
  const { run, C, P } = X;
  let t = 0;
  (async () => {
    while (!C.done && !C.halted && !run.dead) {
      t++;
      if ((P.marks >= 1 || t % 2 === 0) && t % (X.every || 1) === 0) for (const m of X.M) if (m.moving && m.kind !== "rapaz" && shown(m.a.el)) clang(X, m, t % 2);
      if (!(await run.sleep(520))) return;
    }
  })();
}
// What a swing of the hips throws off: snow, or drops from wet wool.
function shakeOff(X, m, k) {
  const { run, P } = X, a = m.a, kid = m.kind === "kid";
  if (P.shake) puff(run, a.x, a.y - a.h / 2, { n: kid ? 3 : 6, spread: kid ? 8 : 16 });
  else if (P.wet) puff(run, a.x, a.y - a.h / 3, { n: 3, spread: 6, colour: "#a8d4ff", dx: k % 2 ? 14 : -14 });
}
async function swing(X, list, n) {
  const { C } = X;
  for (let k = 0; k < n; k++) {
    for (const m of list) { C.pose(m.a, k % 2 ? CF.hipR : CF.hipL); clang(X, m, k % 2); shakeOff(X, m, k); }
    await $(C.wait(260));
  }
  list.forEach((m) => C.pose(m.a, m.stand));
  return true;
}
const legAt = (X, a) => (X.legs ? X.legs.find((L) => Math.abs(L.y - a.y) < 3 && a.x >= Math.min(L.x0, L.x1) - 2 && a.x <= Math.max(L.x0, L.x1) + 2) : null);
// The heat: each Careto in turn lifts the mask, wipes the brow, puts it back.
async function wipe(X, list) {
  const { C, run } = X;
  for (const m of list) {
    await $(C.hold([[m.a, CF.off]], 400));
    await $(C.hold([[m.a, CF.wipe]], 700));
    sweat(run, m.a.x + m.a.d * 8, m.a.y - m.a.h + 12);
    await $(C.hold([[m.a, m.stand]], 250));
  }
  return true;
}
const afterStop = (X, last) => (X.P.wipe === "every" ? wipe(X, bigOf(X.M)) : X.P.wipe === "last" && last ? wipe(X, bigOf(X.M).slice(0, 1)) : true);

// ---- the beats at the stops
// The copied leap: the Caretos leap, the children watch and copy them.
async function copiedLeap(X) {
  const { C, M, P } = X, big = bigOf(M), kids = kidsOf(M);
  await swing(X, M, 2);
  kids.forEach((m) => C.pose(m.a, KF.up));
  await $(C.wait(80));
  const land = (m, f) => { C.land(m.a, legAt(X, m.a)); C.pose(m.a, m.stand); if (P.windy && f) for (let i = 0; i < 3; i++) tuftOff(X, m, i); };
  await $(Promise.all(big.map((m) => C.jump(m.a, m.a.x, m.a.y, 26, CF.leap, 520).then((ok) => { if (ok) land(m, true); return ok; }))).then((r) => r.every(Boolean)));
  await $(C.wait(180));
  await $(Promise.all(kids.map((m, i) => C.wait(i * 250).then((ok) => ok && C.jump(m.a, m.a.x, m.a.y, 12, KF.leap, 420)).then((ok) => { if (ok) land(m, false); return ok; }))).then((r) => r.every(Boolean)));
  await swing(X, M, 2);
  const last = kids[kids.length - 1];
  if (last && Math.random() < 0.5) {
    await $(C.jump(last.a, last.a.x, last.a.y, 12, KF.leap, 420));
    land(last, false);
    await $(C.hold([[last.a, KF.cheer]], 450));
    C.pose(last.a, last.stand);
    last.a.speed *= 1.3;
  }
  return true;
}
// The knock: the leader's raised hand, the door nudged twice.
async function knock(X, who) {
  const { C } = X;
  C.pose(who.a, who.kind === "kid" ? KF.cheer : CF.knock);
  nudge(X, 2);
  await $(C.wait(700));
  C.pose(who.a, who.stand);
  return true;
}
async function openDoor(X, who) {
  const { C, st } = X;
  if (st.door.data.f !== 1) await knock(X, who);
  setDoor(X, 1);
  await $(C.wait(250));
  setDoor(X, 2);
  return true;
}
const doorPt = (X) => { const b = firstBox(X.st.door); return b ? b.x + DOOR_X : null; };
// Into the house and out: a step through the door while fading.
async function through(X, m, inside) {
  const { C } = X, a = m.a, x = doorPt(X), L = legAt(X, a);
  if (x == null) return true;
  if (!inside) {
    const d = a.d;
    await $(C.move(a.el, [{ ...C.at(a, x + d * 8, a.y), opacity: 0 }, { ...C.at(a, x, a.y), opacity: 1 }], 300));
    a.x = x;
    C.pose(a, m.stand, -d);
    return true;
  }
  if (L) await $(C.walk(a, L, onLeg(L, x)));
  const d = Math.sign(x - a.x) || a.d;
  C.pose(a, m.stand, d);
  await $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + d * 8, a.y), opacity: 0 }], 300));
  a.d = d;
  a.x += d * 8;
  return true;
}
async function goIn(X, list, ring) {
  const { C, P } = X;
  setDoor(X, 1);
  for (const m of list) { m.moving = false; await through(X, m, true); await $(C.wait(250)); }
  setDoor(X, 0);
  if (ring) { ringHouse(X, ring, 350); nudge(X, 5, 240); setLit(X, 1); }
  return true;
}
async function comeOut(X, list) {
  setDoor(X, 1);
  for (const m of list.slice().reverse()) { await through(X, m, false); await $(X.C.wait(150)); }
  return true;
}
// The visits.
const VISITS = {
  async greet(X) {
    const { C, M, P, run } = X;
    await openDoor(X, M[0]);
    const n = P.hurry ? 2 : 4, next = P.stamp ? [2, 4] : [4, 3];
    setDoor(X, next[0]);
    run.later(500, () => setDoor(X, next[1]));
    if (P.stamp) run.later(1000, () => setDoor(X, 2));
    await swing(X, M, n);
    run.later(1200, () => setDoor(X, 1));
    run.later(1500, () => setDoor(X, P.open ? 1 : 0));
    return true;
  },
  async in(X) {
    const { C, M } = X, big = bigOf(M), kids = kidsOf(M);
    await openDoor(X, M[0]);
    await $(C.wait(400));
    await goIn(X, big, 6);
    await $(C.hold(kids.map((m) => [m.a, [KF.hipL, KF.hipR, KF.cheer]]), 2400, 300));
    await comeOut(X, big);
    setDoor(X, 3);
    await $(C.wait(700));
    X.run.later(1200, () => setDoor(X, X.P.open ? 1 : 0));
    return true;
  },
  async stay(X) {
    const { C, M } = X, big = bigOf(M), kids = kidsOf(M);
    await openDoor(X, M[0]);
    await $(C.wait(400));
    await goIn(X, big, 6);
    await $(C.hold(kids.map((m) => [m.a, [KF.hipL, KF.hipR, KF.cheer]]), 2400, 300));
    if (kids.length) { await goIn(X, kids, 3); await $(C.wait(1200)); }
    return true;
  },
  async shelter(X) {
    const { C, M } = X;
    await openDoor(X, M[0]);
    setDoor(X, 3);
    await $(C.wait(500));
    await goIn(X, M, 3);
    await $(C.wait(1100));
    return true;
  },
  async peek(X) {
    const { C, M, run } = X;
    run.later(300, () => setDoor(X, 5));
    await swing(X, M, 3);
    await $(C.wait(600));
    setDoor(X, 0);
    return true;
  },
};

// ---- the band on its route
// o: leaps, visit, order ("leapFirst" | "doorFirst"), finale (swings on the
// last card), at: [{ el, x(box), act }] (more stops), quiet.
async function bandPass(X, o) {
  const { run, P, st } = X;
  const door = doorDecor(X), side = (st.side = -(st.side || 1));
  const want = new Set([door && st.doorEl, o.at && o.at.el].filter(Boolean));
  const legs = routeVia(run, { side, want, room: 60, max: 4 });
  const k = X.look.hurry ? LOOKS.HURRY : 1, speed = (o.speed || P.speed) * k;
  return castPass(run, { side, legs, pad: 26, speed, cycle: (P.speed < 80 ? 440 : 320) / k, stand: CF.stand }, async (C, legs) => {
    Object.assign(X, { C, legs });
    X.order = [0, 1, 2].sort(() => Math.random() - 0.5);
    const M = (X.M = [...Array.from({ length: o.band != null ? o.band : P.band }, (_, i) => caretoM(X, i, o.bare)), ...Array.from({ length: o.kids != null ? o.kids : P.kids }, (_, i) => kidM(X, i))]);
    bells(X);
    if (!legs && door) standInWave(X);
    const stops = legs ? stopsFor(X, legs, o) : [{ leg: 0, x: innerWidth / 2, action: () => safe(() => (o.edge ? o.edge(X) : copiedLeap(X))) }];
    const lag = (24 / speed) * 1000;
    const dk = legOnCard(legs, st.doorEl);
    return groupPass(C, legs, M, {
      side, gap: 24, stops, stand: (m) => m.stand, lag: (i, m) => i * lag * (m.kind === "kid" ? 1.4 : 1),
      slip: P.slip && { who: (m) => m.i === 0 && m.kind === "careto", frame: CF.slip, min: 90 },
      legStart: (m, g) => { if (o.visit === "pass" && g === dk && m === M[0]) { run.later(600, () => setDoor(X, 5)); run.later(2400, () => setDoor(X, 0)); } },
    });
  });
}
// The stops of a band's route: the door, the copied leaps, any others.
function stopsFor(X, legs, o) {
  const { st, M } = X, dk = legOnCard(legs, st.doorEl), stops = [];
  const lineSpots = (g, x) => M.map((m, i) => ({ leg: g, x: onLeg(legs[g], x - legDir(legs[g]) * i * 24) }));
  const act = (fn, last) => () => safe(async () => (await fn(X)) && afterStop(X, last));
  if (o.visit && o.visit !== "pass" && dk >= 0 && firstBox(st.door)) {
    const L = legs[dk], d = legDir(L), dx = doorPt(X);
    stretchLeg(L, dx - d * (40 + M.length * 24), dx + d * 30);
    const x = onLeg(L, dx - d * 30);
    stops.push({ leg: dk, x, spots: lineSpots(dk, x), end: o.visit === "stay" || o.visit === "shelter" || o.endAtDoor, fn: o.door || VISITS[o.visit] });
  }
  if (o.at) {
    const g = legOnCard(legs, o.at.el), b = firstBox(o.at.d);
    if (g >= 0 && b) {
      const L = legs[g], d = legDir(L), near = d > 0 ? b.x : b.x + b.w;
      stretchLeg(L, near - d * (30 + M.length * 24), o.at.x(b) + d * 30);
      const x = onLeg(L, near - d * 12); // just before it, so the band hides neither the lad nor the scroll
      stops.push({ leg: g, x, spots: lineSpots(g, x), fn: o.at.act, end: o.at.end });
    }
  }
  const used = new Set(stops.map((s) => s.leg)), cand = legs.map((L, g) => g).filter((g) => !used.has(g) && Math.abs(legs[g].x1 - legs[g].x0) >= 90);
  const pref = o.order === "doorFirst" ? cand.filter((g) => dk < 0 || g > dk) : cand.filter((g) => dk < 0 || g < dk);
  const pick = [...pref, ...cand.filter((g) => !pref.includes(g))].slice(0, o.leaps != null ? o.leaps : X.P.leaps).sort((a, b) => a - b);
  for (const g of pick) stops.push({ leg: g, x: (legs[g].x0 + legs[g].x1) / 2, fn: copiedLeap });
  if (o.finale && legs.length > 1) {
    const g = legs.length - 1, L = legs[g];
    if (!stops.some((s) => s.leg === g)) stops.push({ leg: g, x: L.x0 + (L.x1 - L.x0) * 0.6, fn: (X2) => { X2.M.forEach((m) => X2.C.pose(m.a, m.stand, -m.a.d)); return swing(X2, X2.M, o.finale); } });
  }
  const ordered = routeStops(legs, stops);
  return ordered.map((s, i) => ({ ...s, action: act(s.fn, i === ordered.length - 1) }));
}
// One row of cards under the strip: the door opens and the neighbour waves while the band passes below.
async function standInWave(X) {
  const { run } = X;
  if (!(await run.sleep(2500))) return;
  setDoor(X, 1);
  if (!(await run.sleep(300))) return;
  setDoor(X, 3);
  if (!(await run.sleep(2200))) return;
  setDoor(X, X.P.open ? 1 : 0);
}

// ---- the scenes
// The small hours: one Careto walks home, takes the mask off and goes in.
async function homeScene(X) {
  const { P, C } = X;
  X.lit = 1;
  if (P.scene === "scrollHome") balconyDecor(X, { door: 0, lad: null, rolo: 3, lit: false });
  X.every = 3;
  const look = X.st.bal && !X.st.bal.dead && P.scene === "scrollHome";
  return bandPass(X, {
    band: 1, kids: 0, leaps: 0, visit: "home", endAtDoor: true,
    door: async (X2) => {
      const m = X2.M[0];
      await $(X2.C.hold([[m.a, CF.off]], 700));
      await $(X2.C.hold([[m.a, CF.wipe]], 900));
      bareOn(X2, m, true);
      await goIn(X2, [m], 0);
      setLit(X2, 0.4);
      await $(X2.C.wait(1500));
      return true;
    },
    at: look && { el: X.st.balEl, d: X.st.bal, x: (b) => b.x + b.w / 2, act: async (X2) => $(X2.C.hold([[X2.M[0].a, CF.stand]], 1200)) },
    edge: async (X2) => { await $(X2.C.hold([[X2.M[0].a, CF.off]], 700)); await $(X2.C.hold([[X2.M[0].a, CF.wipe]], 900)); bareOn(X2, X2.M[0], true); return true; },
  });
}
// Dawn on Sunday: the mask goes on at the door; a child copies the first swing.
async function maskOnScene(X) {
  return bandPass(X, {
    band: 1, kids: X.P.kids ? 1 : 0, leaps: 0, visit: "mask", bare: true,
    door: async (X2) => {
      const { C, M, P } = X2, m = M[0], kid = kidsOf(M)[0];
      await $(C.hold([[m.a, CF.off]], 500));
      bareOn(X2, m, false);
      await $(C.hold([[m.a, CF.stand]], 400));
      for (let i = 0; i < 3; i++) X2.run.later(i * 200, () => clang(X2, m, i % 2));
      await swing(X2, [m], 1);
      if (kid) { await $(C.hold([[kid.a, KF.up]], 700)); await swing(X2, [kid], 2); }
      M.forEach((q) => { q.a.speed = 110 * (X2.look.hurry ? LOOKS.HURRY : 1); });
      return true;
    },
    edge: async (X2) => { bareOn(X2, X2.M[0], false); return swing(X2, X2.M, 2); },
  });
}
// Dawn on Monday and Tuesday: a Careto comes out of the door, a child waiting
// (on Tuesday the child knocks, and the mask goes on after).
async function outScene(X) {
  const { P, run, st } = X, tue = P.scene === "knockOut";
  const door = doorDecor(X), side = (st.side = -(st.side || 1));
  const legs = door ? routeVia(run, { side, want: new Set([st.doorEl]), room: 60, max: 3 }) : null;
  const dk = legOnCard(legs, st.doorEl);
  if (dk < 0 || !firstBox(door)) return bandPass(X, { band: 1, kids: P.kids ? 1 : 0, leaps: 1, visit: null });
  const k = X.look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side, legs, pad: 26, speed: 110 * k, cycle: 320 / k, stand: CF.stand }, async (C, legs) => {
    Object.assign(X, { C, legs });
    X.order = [0, 1, 2].sort(() => Math.random() - 0.5);
    const kid = P.kids ? kidM(X, 0) : null, m = caretoM(X, 0, tue);
    X.M = kid ? [kid, m] : [m];
    bells(X);
    const L = legs[dk], d = legDir(L), dx = doorPt(X);
    stretchLeg(L, dx - d * 60, dx + d * 40);
    m.a.el.style.opacity = "0";
    C.place(m.a, dx, L.y, d);
    const out = async () => {
      if (tue) { if (kid) await knock(X, kid); else nudge(X, 2); }
      setDoor(X, 1);
      if (kid) C.pose(kid.a, KF.cheer);
      await $(C.wait(400));
      m.a.d = -d;
      await through(X, m, false);
      C.pose(m.a, CF.stand, d);
      run.later(900, () => setDoor(X, P.open ? 1 : 0));
      if (tue) { await $(C.hold([[m.a, CF.off]], 500)); bareOn(X, m, false); await $(C.hold([[m.a, CF.stand]], 400)); }
      await swing(X, kid ? [m, kid] : [m], 2);
      // he runs on along the route; the child follows in the group
      X.runner = (async () => {
        m.moving = true;
        for (let g = dk; g < legs.length; g++) {
          const Lg = legs[g];
          if (g > dk && !(await C.jump(m.a, Lg.x0, Lg.y, 30 + Math.abs(Lg.x0 - m.a.x) * 0.15))) return;
          if (g > dk) C.land(m.a, Lg);
          if (!(await C.walk(m.a, Lg, Lg.x1))) return;
        }
        m.moving = false;
        C.exit(m.a, legDir(legs[legs.length - 1]));
      })();
      await $(C.wait(500));
      return true;
    };
    if (!kid) { if (await C.wait(1200)) await safe(out); return X.runner; }
    const r = await groupPass(C, legs, [kid], { side, gap: 24, stand: (q) => q.stand, stops: [{ leg: dk, x: onLeg(L, dx - d * 34), action: () => safe(out) }] });
    await X.runner;
    return r;
  });
}
// Monday's dusk and night: the scroll read from the balcony.
async function scrollScene(X) {
  const { P } = X, night = P.cell === "evening";
  if (P.noRead) {
    balconyDecor(X, { door: 0, lad: null, rolo: 0, lit: false });
    return bandPass(X, { leaps: 0, visit: P.visit });
  }
  const bal = balconyDecor(X, { door: 1, lad: RF.hold, rolo: 0, lit: night });
  if (!bal) return bandPass(X, { leaps: 0, visit: P.visit || "greet" });
  return bandPass(X, {
    leaps: 0, visit: null,
    at: { el: X.st.balEl, d: bal, x: (b) => b.x + 39, act: (X2) => (night ? readAll(X2) : readSome(X2)) },
    edge: (X2) => swing(X2, X2.M, 4),
  });
}
const laugh = async (X) => {
  const { C, M } = X, kids = kidsOf(M);
  kids.forEach((m) => C.jump(m.a, m.a.x, m.a.y, 6, KF.cheer, 300).then((ok) => ok && C.pose(m.a, m.stand)));
  await swing(X, bigOf(M), 1);
  return $(C.wait(150));
};
async function readSome(X) {
  const { C } = X;
  setBal(X, { lad: RF.read, rolo: 1 });
  await $(C.wait(700));
  setBal(X, { rolo: 2 });
  await $(C.wait(900));
  await laugh(X);
  await $(C.wait(900));
  await laugh(X);
  await $(C.wait(500));
  setBal(X, { lad: RF.hold, rolo: 0 });
  return $(C.wait(500));
}
async function readAll(X) {
  const { C, M, P, legs } = X, t0 = performance.now(), at = async (ms) => $(C.wait(Math.max(0, ms - (performance.now() - t0))));
  setBal(X, { lad: RF.read });
  for (const [n, ms] of [[1, 1000], [2, 3000], [3, 5000]].slice(0, P.lengths)) {
    await at(ms);
    setBal(X, { rolo: n, lad: n === 2 ? RF.laugh : n % 2 ? RF.read : RF.hold });
    await laugh(X);
  }
  const kid = kidsOf(M)[0], b = firstBox(X.st.bal);
  if (kid && b && P.lengths === 3) {
    await at(5800);
    const L = legAt(X, kid.a) || legs[legOnCard(legs, X.st.balEl)];
    if (L) await $(C.walk(kid.a, L, onLeg(L, b.x + 39)));
    await $(C.hold([[kid.a, KF.cheer]], 1300));
  }
  setBal(X, { lad: RF.read });
  await at(8000);
  await swing(X, M, 2);
  setBal(X, { lad: null, door: 1 });
  return $(C.wait(300));
}
// Tuesday at dusk: the masks come off at the door; the real sky is judged.
async function unmaskScene(X) {
  const { P } = X;
  if (P.visit === "shelter") {
    return bandPass(X, { leaps: 0, visit: "shelter", endAtDoor: true, door: async (X2) => {
      await VISITS.shelter(X2);
      const { C } = X2, m = X2.M[0], a = m.a, x = doorPt(X2), d = a.d;
      if (x == null) return true;
      setDoor(X2, 2);
      bareOn(X2, m, true);
      a.x = x;
      C.pose(a, CF.off, -d);
      await $(C.move(a.el, [{ ...C.at(a, x, a.y), opacity: 0 }, { ...C.at(a, x - d * 12, a.y), opacity: 1 }], 500));
      await $(C.wait(900));
      C.pose(a, CF.off, d);
      await $(C.move(a.el, [{ ...C.at(a, x - d * 12, a.y), opacity: 1 }, { ...C.at(a, x, a.y), opacity: 0 }], 500));
      setDoor(X2, 0);
      return true;
    } });
  }
  return bandPass(X, { leaps: 0, visit: "unmask", door: unmask, edge: unmask });
}
async function unmask(X) {
  const { C, M, run, ctx } = X, big = bigOf(M), kids = kidsOf(M);
  if (X.st.door && !X.st.door.dead && X.legs) { setDoor(X, 1); run.later(250, () => setDoor(X, 2)); }
  const order = [big[0], ...big.slice(1).sort(() => Math.random() - 0.5)];
  for (const m of order) {
    await $(C.hold([[m.a, CF.off]], 500));
    await $(C.hold([[m.a, [CF.wipe, CF.off]]], 1400, 700));
    sweat(run, m.a.x + m.a.d * 8, m.a.y - m.a.h + 12);
  }
  setDoor(X, 3);
  await $(C.hold(kids.map((m) => [m.a, KF.cheer]), 800));
  kids.forEach((m) => C.pose(m.a, m.stand));
  const lead = order[0], word = skyWord(ctx);
  if (word === "winter") {
    await $(C.hold([[lead.a, CF.knock]], 900));
    await $(C.hold([[lead.a, CF.off]], 500));
    await swing(X, [lead], 1);
  } else if (word === "fan") await $(C.hold([[lead.a, [CF.off, CF.wipe]]], 1800, 300));
  setDoor(X, X.P.open ? 1 : 0);
  X.quiet = true;
  big.forEach((m) => bareOn(X, m, true));
  return true;
}
// Tuesday night: the suit hung on its peg (and, in the small hours, left there).
async function pegScene(X) {
  const { P, run, st } = X, quiet = P.scene === "pegQuiet";
  X.lit = quiet ? 0 : 1;
  const door = doorDecor(X), peg = pegDecor(X, quiet || P.noRead ? 2 : 0);
  if (quiet) X.quiet = true;
  if (quiet && door) { run.later(1500, () => setDoor(X, 5)); run.later(4200, () => setDoor(X, 0)); }
  const side = (st.side = -(st.side || 1));
  const legs = routeVia(run, { side, want: new Set([peg && st.pegEl].filter(Boolean)), room: 60, max: 3 });
  const k = X.look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side, legs, pad: 26, speed: 60 * k, cycle: 460 / k, stand: RF.stand }, async (C, legs) => {
    Object.assign(X, { C, legs });
    const lad = rapazM(X), M = (X.M = [lad]);
    if (P.pegKid && !quiet) { X.order = [0, 1, 2]; M.push(kidM(X, 0)); }
    const full = peg && peg.data.f === 2;
    const bundle = full ? null : wearFrame(lad.a.el, X.S.bundle, 14, 18, "bundle");
    const g = legOnCard(legs, st.pegEl), b = firstBox(peg);
    const stops = [];
    if (g >= 0 && b) {
      const L = legs[g], d = legDir(L), cx = b.x + b.w / 2;
      stretchLeg(L, cx - d * 70, cx + d * 30);
      stops.push({ leg: g, x: onLeg(L, cx), action: () => safe(async () => {
        if (full) {
          await $(C.hold([[lad.a, RF.up]], quiet ? 700 : 400));
          if (quiet) for (const bx of boxesOf(peg)) run.fx(bx.el.firstChild, [{ transform: "translateX(0)" }, { transform: "translateX(1px)" }, { transform: "translateX(0)" }], { duration: 300 });
          return $(C.hold([[lad.a, RF.stand]], 300));
        }
        await $(C.hold([[lad.a, RF.up]], 600));
        setPeg(X, 1);
        if (bundle) bundle.remove();
        await $(C.hold([[lad.a, RF.stand]], 300));
        await $(C.hold([[lad.a, RF.up]], 600));
        setPeg(X, 2);
        const kid = kidsOf(M)[0];
        if (kid) {
          await $(C.jump(kid.a, kid.a.x, kid.a.y, 10, KF.cheer, 360));
          C.pose(kid.a, kid.stand);
          const pb = firstBox(X.st.peg);
          if (pb) mark(X, pb.el, 0, 26, 30, { dx: 0 });
        }
        return $(C.hold([[lad.a, RF.stand]], 1000));
      }) });
    }
    return groupPass(C, legs, M, { side, gap: 26, stops, stand: (m) => m.stand, lag: (i) => i * 700, slip: P.slip && { who: (m) => m === lad, frame: 5, min: 90 } });
  });
}
const SCENE_PLAY = {
  home: homeScene, scrollHome: homeScene, maskOn: maskOnScene, outDoor: outScene, knockOut: outScene,
  gathering: scrollScene, scroll: scrollScene, unmask: unmaskScene, peg: pegScene, pegQuiet: pegScene,
};

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.ct || (run.ct = {}), P = plan(ctx);
  if (!(await run.settle(1500))) return;
  const X = { run, ctx, P, S, st, look: LOOKS.of(ctx) };
  const fn = SCENE_PLAY[P.scene];
  await (fn ? fn(X) : bandPass(X, { visit: P.visit, order: P.scene === "visitIn" || P.scene === "lastRound" ? "doorFirst" : "leapFirst", finale: P.scene === "lastRound" ? 6 : 0 }));
  await run.sleep(1000);
}

defineSeason({
  id: "caretos-pt",
  name: "Caretos de Podence",
  cultures: ["portugal"],
  date: DATE.westernEaster(-49, 3),
  region: "Trás-os-Montes",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the Caretos", select: '[data-sf-actor="careto"]' },
    decor: { name: "the neighbour's door", id: "door", min: 1 },
  },
  internals: { ART, CARETO, CARETO_BARE, FACANITO, RAPAZ, CASA, ROLO, CABIDE, MASCARA, SUITS, KIDS, CF, KF, RF, SCENES, plan, skyWord, sceneOf: (ctx) => plan(ctx).scene, suitPal },
});

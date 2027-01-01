// kristi-himmelsfardsdag-se: Kristi himmelsfärdsdag, the gökotta on Ascension Day (Western Easter + 39, Sweden): three people walk out before sunrise, stand still under a birch and listen for the cuckoo, count its seven calls and have coffee from a basket; in the afternoon an old woman fishes and gets back an empty hook
//
// The outing is the show: nothing of the church day is drawn. No umbrellas
// (a hand behind an ear, another holding something): rain brings hooded rain
// coats, drawn here.
//   small hours  walk (in file, two yawns and then the third)
//   dawn         cuckoo (the heart: listening, then seven calls counted)
//   morning      coffee and cuckoo in turn (the crumb, once: the record)
//   afternoon    fishing and stroll in turn (stroll where no card holds water)
//   dusk         stroll
//   night        still (the birch, the sleeping bird, a leaf opens)
// Without a card wide enough for the birch the three walk along the bottom of
// the screen, stop and listen.

const KH_PAL = {
  ...PAL,
  G: "#3f8a4a", H: "#2c6436", // the father's jacket
  Q: "#c9961f", // the yellow jacket's shade
  T: "#a8734c", // the grandmother's skin
  Z: "#c3c6cf", B: "#27211f", // grey hair; black hair and beard
  h: "#d9c27a", // straw
  F: "#8fa3b8", f: "#dfe8f0", // steel
  c: "#c98a4b", // bun
  C: "#8791a0", D: "#4f5a68", P: "#e4e8ec", // the cuckoo
  V: "#98a2ae", // the cuckoo in fog
  W: "#f7f5ee", E: "#77675a", // birch bark, twigs
  L: "#b4dc72", M: "#86bb4e", // new leaves
  I: "#c4d8ee", // snow's blue-grey edge
  N: "#f1f5fb", O: "#93a8c2", // breath
  q: "#4f7ba8", p: "#8fbadf", // water
  S: "#9d9c97", J: "#c9c8c2", // stone
  m: "#3f5470", // the call's marks
  j: "#7a5236", // a brown cardigan
};

// ---- the figures
// One figure, facing right, from a pose. Every look is the same drawing with
// other letters; a pose gives legs, the head's lean and the two arms
// (elbow and hand, from the shoulder).
const PEOPLE = {
  gran: { name: "gran", W: 24, H: 28, legs: 6, torso: 8, head: 7, half: 3, skin: "T", hair: "Z", coat: "r", shade: "d", pants: "a", shirt: "g", long: 2 },
  father: { W: 24, H: 30, legs: 7, torso: 9, head: 7, half: 3, skin: "s", hair: "B", coat: "G", shade: "H", pants: "u", shirt: "w", beard: true, long: 0 },
  girl: { W: 32, H: 22, legs: 4, torso: 6, head: 6, half: 2, skin: "s", hair: "B", coat: "y", shade: "Q", pants: "u", shirt: "v", curls: true, long: 0 },
};
// the poses, shared by all three (frame numbers in F)
const F = {
  walk: 0, stand: 6, ear: 7, up: 8, finger: 9, lower: 10, nod: 11, yawn: 12, stoop: 13, kneel: 14, under: 15, out: 16, pour: 17,
  hold: 18, call: 19, drink: 20, cup: 21, give: 22, nose: 23, storm: 24, warm: 25, carry: 26, // carry: 26, 27 (two steps)
  count: 28, // count: 28…34 (1…7 fingers)
};
const HANG = { n: [1, 4, 2, 7], f: [-2, 4, -2, 7] };
const POSES = [
  { legs: "strideA", n: [0, 4, -1, 7], f: [0, 4, 2, 6] }, { legs: "stand" },
  { legs: "strideB", n: [2, 4, 3, 6], f: [-2, 4, -3, 7] }, { legs: "stand" },
  { legs: "stand", n: [3, 2, 4, -1], f: [-3, 2, -4, -1] }, { legs: "strideA" }, { legs: "stand" },
  { legs: "stand", ear: true },
  { legs: "stand", ear: true, eyes: "up", hy: -1 },
  { legs: "stand", n: [5, 0, 6, -7], finger: true },
  { legs: "stand", n: [4, 2, 7, 0], finger: true },
  { legs: "stand", hx: 2, hy: 3, eyes: "closed" },
  { legs: "stand", hy: -1, eyes: "closed", mouth: "open", n: [4, 2, 4, -3], f: [-6, -2, -6, -9], stretch: true },
  { legs: "crouch", dy: 4, lean: 1, hx: 1, n: [3, 3, 5, 5] },
  { legs: "kneel", dy: 4 },
  { legs: "kneel", dy: 4, lean: 1, hx: 1, n: [3, 3, 6, 6] },
  { legs: "kneel", dy: 4, n: [3, 3, 7, 2] },
  { legs: "kneel", dy: 4, n: [3, 2, 7, -1] },
  { legs: "stand", n: [3, 3, 6, 2], f: [2, 4, 5, 3] },
  { legs: "stand", hy: -1, mouth: "open", n: [4, 2, 5, -3], f: [2, 2, 4, -3] },
  { legs: "stand", n: [4, 2, 4, -3] },
  { legs: "stand", n: [2, 4, 5, 2] },
  { legs: "stand", n: [4, 2, 7, 2] },
  { legs: "stand", eyes: "closed", n: [4, 2, 4, -4] },
  { legs: "stand", ear: true, reach: true },
  { legs: "stand", n: [2, 4, 4, 2], f: [4, 4, 8, 2], both: true }, // both hands round a cup
  { legs: "strideA", n: [4, 2, 7, 2] }, { legs: "stand", n: [4, 2, 7, 2] },
];
// The girl's counting hands: fingers 1 px apart (the outline between them
// keeps them apart), a thumb out to the side for the fifth.
function hand(P, x, y, n, skin) {
  for (let i = 0; i < Math.min(4, n); i++) for (let k = 0; k < 4; k++) P(x + i * 2, y - 3 - k, skin);
  for (let dx = 0; dx < 7; dx++) for (let dy = -2; dy <= 0; dy++) P(x + dx, y + dy, skin);
  if (n >= 5) { P(x + 8, y - 2, skin); P(x + 8, y - 1, skin); P(x + 7, y, skin); }
}
// → { rows, hand: [x, y] (the near hand), head: [x, y] (its top), mouth, shoulder }
function figure(who, frame, o = {}) {
  const k = PEOPLE[who], counting = frame >= F.count, pose = counting ? { legs: "stand", count: frame - F.count + 1 } : POSES[frame];
  const g = grid(k.W, k.H), [P, Hl] = pen(g), L = (a, b, c, d, ch) => line(g, a, b, c, d, ch);
  const cx = k.W / 2 - 1, dy = pose.dy ? Math.min(pose.dy, k.legs - 2) : 0, lean = pose.lean || 0;
  const hipY = k.H - k.legs + dy, top = hipY - k.torso, bx = cx + lean, hx = bx + (pose.hx || 0), hy = top - k.head + (pose.hy || 0);
  const outfit = o.outfit || "coat", bare = outfit === "bare" || outfit === "hat", sleeve = bare ? k.shirt : k.shade;
  const sx = bx, sy = top + 1;
  // arms: [elbow dx, elbow dy, hand dx, hand dy]
  let n = pose.n || HANG.n, f = pose.f || HANG.f;
  if (who === "gran" && frame <= F.stand && frame !== 4) n = [1, 4, 6, 3];
  if (pose.ear) n = [-6, 2, -5, -4];
  if (pose.ear) f = HANG.f;
  if (pose.reach) { f = [-6, 2, -5, -4]; n = [7, -4, 12, -10]; } // high on the trunk, over a child's hood
  const arm = (a, back) => {
    const ex = sx + a[0], ey = sy + a[1], x = sx + a[2], y = sy + a[3];
    for (const d of [0, 1]) { L(sx + d, sy, ex + d, ey, sleeve); L(ex + d, ey, x + d, y, bare ? k.skin : sleeve); }
    for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) P(x + i, y + j, k.skin);
    return [x, y];
  };
  if (!pose.count && !pose.reach && !pose.stretch && !pose.both) arm(f, true);
  // legs
  const boot = "a", leg = (x0, x1) => { for (const d of [0, 1]) L(x0 + d, hipY, x1 + d, k.H - 2, k.pants); Hl(x1, x1 + 2, k.H - 1, who === "gran" ? "k" : boot); };
  if (pose.legs === "kneel") {
    for (let y = hipY; y < k.H; y++) Hl(bx - 2, bx + 2, y, k.pants);
    Hl(cx - 5, cx - 2, k.H - 1, "k"); Hl(cx - 2, cx + 4, k.H - 1, k.pants);
  } else if (pose.legs === "crouch") {
    for (const d of [0, 1]) { L(cx - 1 + d, hipY, cx + 3 + d, hipY + 1, k.pants); L(cx + 3 + d, hipY + 1, cx + d, k.H - 2, k.pants); }
    Hl(cx - 3, cx + 2, k.H - 1, "k");
  } else if (pose.legs === "strideA") { leg(cx - 1, cx - 4); leg(cx + 1, cx + 3); }
  else if (pose.legs === "strideB") { leg(cx - 1, cx - 2); leg(cx + 1, cx + 1); }
  else { leg(cx - 2, cx - 3); leg(cx + 1, cx + 1); }
  // the body: a coat or rain coat; or the shirt with the jacket round the waist
  const half = k.half, bottom = hipY + (bare || pose.legs !== "stand" ? 0 : k.long);
  for (let y = top; y < bottom; y++) Hl(bx - half, bx + half, y, bare ? (y >= hipY - 3 ? k.coat : k.shirt) : k.coat);
  if (bare) {
    Hl(bx - half, bx + half, hipY - 3, k.coat);
    // the knot, and the two sleeves hanging from it
    for (const [x, y] of [[0, -3], [1, -3], [0, -2], [1, -2]]) P(bx + x, hipY + y, k.shade);
    for (let i = 0; i < 4; i++) { P(bx - (i >> 1), hipY - 1 + i, k.coat); P(bx + 1 + (i >> 1), hipY - 1 + i, k.coat); }
  } else for (let y = top + 1; y < bottom; y++) P(bx + 1, y, k.shade);
  if (o.flap) {
    const e = bx + o.flap * half;
    for (let y = bottom - 4; y < bottom; y++) { P(e + o.flap, y, k.coat); P(e + o.flap * 2, y + 1, k.coat); P(e + o.flap * 3, y + 1, k.coat); }
  }
  // the head
  const s = k.skin, h = k.head;
  for (let y = 1; y < h; y++) Hl(hx - 2, hx + (y === h - 1 ? 2 : 3), hy + y, s);
  Hl(hx - 2, hx + 2, hy, k.hair); Hl(hx - 3, hx + 3, hy + 1, k.hair);
  for (let y = 2; y < h - 2; y++) P(hx - 3, hy + y, k.hair);
  P(hx - 2, hy + 2, k.hair);
  if (k.curls) {
    for (const x of [-3, -1, 1, 3]) P(hx + x, hy - 1, k.hair);
    for (let y = 1; y < h; y++) { P(hx - 4 + (y % 2 ? 0 : -1), hy + y, k.hair); P(hx - 3, hy + y, k.hair); }
    Hl(hx - 2, hx + 3, hy, k.hair); P(hx + 4, hy + 1, k.hair); P(hx + 4, hy + 3, k.hair);
  }
  const eyeY = hy + (pose.eyes === "up" ? 2 : 3);
  if (pose.eyes === "closed") { Hl(hx - 0, hx, eyeY, "a"); Hl(hx + 2, hx + 3, eyeY, "a"); }
  else { P(hx, eyeY, "k"); P(hx + 2, eyeY, "k"); }
  if (k.beard) {
    for (let y = h - 3; y < h + 1; y++) Hl(hx - (y === h - 3 ? 2 : 1), hx + (y === h ? 2 : 3), hy + y, k.hair);
    P(hx - 2, hy + h - 3, k.hair); Hl(hx, hx + 2, hy + h - 3, s); P(hx + 1, hy + h - 2, "d");
    if (pose.mouth === "open") for (const y of [h - 2, h - 1]) Hl(hx + 1, hx + 2, hy + y, "d");
  } else if (pose.mouth === "open") { for (const y of [h - 2, h - 1]) Hl(hx + 1, hx + 2, hy + y, "d"); }
  else P(hx + 1, hy + h - 2, "d");
  if (o.flap) for (let i = 4; i <= 5; i++) { P(hx + o.flap * i, hy + 2, k.hair); P(hx + o.flap * i, hy + 4, k.hair); }
  if (outfit === "hood") {
    Hl(hx - 2, hx + 2, hy - 2, k.coat); Hl(hx - 4, hx + 3, hy - 1, k.coat); Hl(hx - 4, hx + 4, hy, k.coat); P(hx + 4, hy + 1, k.coat);
    for (let y = 1; y <= h; y++) { P(hx - 5, hy + y, k.coat); P(hx - 4, hy + y, k.shade); }
    // the ear left free of the hood
    for (const [x, y] of [[-3, 2], [-2, 2], [-3, 3], [-2, 3]]) P(hx + x, hy + y, s);
    P(hx - 2, hy + 3, "d");
    Hl(hx - 1, hx + 3, hy, k.shade); P(hx + 4, hy + 2, k.shade);
    if (k.curls) { P(hx + 1, hy + 1, k.hair); P(hx + 3, hy + 1, k.hair); P(hx + 3, hy + 2, k.hair); }
  }
  if (outfit === "hat") {
    Hl(hx - 2, hx + 3, hy - 2, "h"); Hl(hx - 3, hx + 3, hy - 1, "h"); Hl(hx - 3, hx + 3, hy, "b"); Hl(hx - 6, hx + 6, hy + 1, "h");
  }
  if (o.snow) {
    const t = outfit === "hood" ? hy - 2 : outfit === "hat" ? hy - 2 : hy - (k.curls ? 1 : 0);
    Hl(hx - 2, hx + 2, t, "n"); Hl(hx - 1, hx + 1, t - 1, "I"); P(hx - 3, t + 1, "I"); P(hx + 3, t + 1, "I");
    Hl(bx - half, bx - half + 1, top, "n"); Hl(bx + half - 1, bx + half, top, "n");
  }
  let at;
  if (pose.count) {
    const c = pose.count, narrow = o.narrow, x1 = narrow ? sx + 3 : sx + 6, x2 = narrow ? sx - 10 : sx - 13, y = sy + (narrow ? 3 : -1);
    const right = Math.min(5, c), left = Math.max(0, c - 5);
    for (const d of [0, 1]) L(sx + d, sy + 1, x1 + 2, y + 1 + d, sleeve);
    hand(P, x1, y, right, s);
    if (c > 5) { for (const d of [0, 1]) L(sx + d, sy + 1, x2 + 4, y + 2 + d, sleeve); hand(P, x2, y, left, s); }
    else arm(f);
    at = [x1 + 2, y];
  } else {
    at = arm(n);
    if (pose.reach || pose.stretch || pose.both) arm(f);
  }
  // a whole hand laid on the trunk
  if (pose.reach) for (let i = -1; i <= 2; i++) for (let j = -1; j <= 1; j++) P(at[0] + i, at[1] + j, k.skin);
  if (pose.finger) { P(at[0] + 1, at[1] - 1, s); P(at[0] + 1, at[1] - 2, s); P(at[0] + 1, at[1] - 3, s); }
  if (pose.ear) { const a = pose.reach ? f : n, x = sx + a[2], y = sy + a[3]; for (let d = -2; d <= 2; d++) { P(x, y + d, s); P(x + 1, y + d, s); } P(x + 2, y - 2, s); }
  return { rows: out(g), hand: at, head: [hx, hy], mouth: [hx + 2, hy + h - 2], shoulder: [sx, top] };
}
const FRAMES = F.count + 7;
const framesOf = (who, o) => Array.from({ length: FRAMES }, (_, i) => figure(who, i, o));

// What is worn: the outfit, snow on it, the flap of the wind (art side).
const LOOKS_KH = ["coat", "coatS", "coatR", "coatL", "coatSR", "coatSL", "hood", "hoodR", "hoodL", "hoodN", "hoodRN", "hoodLN", "bare", "bareR", "bareL", "bareS", "hat", "hatR", "hatL", "hatS"];
const lookOpts = (key) => ({ outfit: key.replace(/[SRLN]+$/, ""), snow: /S[RL]?$/.test(key), flap: /R/.test(key) ? 1 : /L/.test(key) ? -1 : 0, narrow: /N$/.test(key) });
const sheetDef = (who, key) => ({ pal: KH_PAL, get frames() { return framesOf(who, lookOpts(key)).map((f) => f.rows); } });

// Strips worn over a figure: the basket on the grandmother's arm, the folded
// blanket on the father's shoulder or under his arm.
const BASKET = [
  "...aaaa...",
  "..a....a..",
  ".bbbbbbbb.",
  "blllllllll",
  "bbbbbbbbbb",
  "lblblblblb",
  "blblblblbl",
  ".bbbbbbbb.",
];
const checks = (w, h) => Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => ((x >> 1) + (y >> 1)) % 2 ? "w" : "r").join(""));
function strip(who, kind) {
  const k = PEOPLE[who];
  return Array.from({ length: FRAMES }, (_, i) => {
    const m = figure(who, i), g = grid(k.W + 2, k.H + 2);
    let rows = out(g);
    // (a gesture takes one hand away: the basket stays where it hung, on the other arm)
    if (kind === "basket") { const at = i <= F.stand && i !== 4 ? m.hand : figure(who, F.stand).hand; rows = stamp(rows, BASKET, at[0] - 3, at[1] + 1); }
    else if (kind === "shoulder") rows = stamp(stamp(rows, checks(6, 3), m.shoulder[0] - 5, m.shoulder[1] - 1), checks(4, 6), m.shoulder[0] - 6, m.shoulder[1] + 2);
    else rows = stamp(stamp(rows, ["kkkkkkkkkkk"], m.shoulder[0] - 6, m.shoulder[1] + 3), checks(11, 4), m.shoulder[0] - 6, m.shoulder[1] + 4);
    return rows;
  });
}

// ---- the things
const FLASK = [["..kk..", "..FF..", ".FffF.", ".FfFF.", ".FfFF.", ".FfFF.", ".FfFF.", ".FFFF.", "......"], ["......", "......", "......", ".FFFFFkk", "FfffffFF", "FFFFFFFk", "......", "......", "......"]].map((f) => padTo(f, 9));
const CUP = ["ffff.", "uuuuk", "ffff.", ".ff.."];
const BUN = [".ccc.", "cblcc", "ccccc"];
const CRUMB = ["cc.", "ccc"];
const STONE = [".JJJJJ..", "JJJSSSS.", "SSSSSSSS"];
const STEAM = [["O..", ".I.", "O..", ".I."], [".I.", "O..", ".I.", "..O"]];
// the blanket: held between two (0), laid with the basket under it (1)
// held open (0), laid with the basket under it (1), half open (2), folded (3)
function blanketRows() {
  const held = grid(46, 12), laid = grid(46, 12), half = grid(46, 12), folded = grid(46, 12);
  const c = checks(46, 12);
  for (let x = 0; x < 46; x++) {
    const sag = Math.round(3 * Math.sin((Math.PI * x) / 45));
    for (let y = sag; y < sag + 8; y++) px(held, x, y, c[y - sag][x]);
    const hump = x >= 17 && x <= 30 ? Math.min(7, Math.round(10 * Math.sin((Math.PI * (x - 16)) / 16))) : 0;
    for (let y = 9 - hump; y < 12; y++) px(laid, x, y, c[y][x]);
  }
  for (let x = 10; x < 36; x++) {
    const sag = Math.round(3 * Math.sin((Math.PI * (x - 10)) / 25));
    for (let y = sag; y < sag + 9; y++) px(half, x, y, c[y - sag][x]);
  }
  for (let x = 18; x < 28; x++) for (let y = 4; y < 12; y++) px(folded, x, y, y === 7 ? "k" : c[y][x]);
  return [out(held), out(laid), out(half), out(folded)];
}
// A call's mark: a short plain stroke.
const MARK = ["....mm", ".mmm..", "mm...."];
const BREATH = [".OOO.", "ONNNO", ".OOO."];
const LUMP = [".nI.", "nnnI", ".II."];
const NOSNOW = [".n.", "nIn"];

// The cuckoo (18 × 12, faces right): slim and grey, a pale barred chest, a
// long tail. 0 sits, 1 looks down, 2 calls, 3 its head on one side, 4 asleep
// and fluffed, 5 and 6 shaking.
const CUCKOO = [
  ["..................", "..........CCC.....", ".........CCCkC....", ".........CCCCCyy..", "........CCCPPC....", ".......CCCPDPP....", "......CDDCPPDP....", ".....CDDDCPDPP....", "....CCDDCCPPP.....", "..DDCCCCCCPP......", "DDDD.....y.y......", "DD................"],
  ["..................", "..................", "..........CCC.....", ".........CCCCC....", "........CCCPCkC...", ".......CCCPDCCCy..", "......CDDCPPDP.y..", ".....CDDDCPDPP....", "....CCDDCCPPP.....", "..DDCCCCCCPP......", "DDDD.....y.y......", "DD................"],
  ["...........CCC....", "..........CCCkCyy.", "..........CCCCC...", "..........CCCCCyy.", "DD......CCCPPC....", "DDD....CCCPDPP....", ".DDD..CDDCPPDP....", "..DDDCDDDCPDPP....", "...DCCDDCCPPP.....", "....CCCCCCPP......", ".........y.y......", ".................."],
  ["..................", "..........CCCCC...", ".........CCCCCCC..", ".........CCkkCCCy.", "........CCCCCCCyy.", ".......CCCPDCC....", "......CDDCPPDP....", ".....CDDDCPDPP....", "....CCDDCCPPP.....", "..DDCCCCCCPP......", "DDDD.....y.y......", "DD................"],
  ["..................", "..................", "..................", ".........CCCCC....", "......CCCCCCCCC...", ".....CCCCCCkkCCy..", "....CCDDDCCCCPP...", "...CCDDDDCCPDPPC..", "...CCCDDCCPPPPDC..", "..DCCCCCCCPDPPC...", "DDDD.CCCCCCCCC....", "DD................"],
  ["..................", "..C.......CCC.....", "..CC.....CCCkC..C.", "...CC....CCCCCyCC.", "....CCD.CCCPPCCC..", ".....CDCCCPDPPC...", "......CDDCPPDP....", "....CCDDDCPDPPCC..", "...CC.DDCCPPP..CC.", "..DDCCCCCCPP......", "DDDD.....y.y......", "DD................"],
  ["..................", "..........CCC.....", ".C.......CCCkC....", "..CC.....CCCCCyy..", "...CC...CCCPPC..C.", ".....CCCCCPDPPCCC.", "......CDDCPPDPC...", ".....CDDDCPDPP....", "..CCCCDDCCPPPCC...", "..DDCCCCCCPP..CC..", "DDDD.....y.y......", "DD................"],
];
const BIRD = { sit: 0, down: 1, call: 2, side: 3, sleep: 4, shake: 5 };
const FOG_BIRD = CUCKOO.map((f) => f.map((r) => r.replace(/[CDPky]/g, "V")));
const LEAF = [["........", "...M....", "...LM...", "........", "........", "........"], ["...LLL..", ".LLLMLL.", "LLLMLLLL", "LLMLLLL.", ".MLLLL..", "M......."]];
const HAZE = Array.from({ length: 16 }, (_, y) => Array.from({ length: 30 }, (_, x) => ((x - 14.5) / 15) ** 2 + ((y - 7.5) / 8) ** 2 < 1 && (x + y) % 2 ? "J" : ".").join(""));

// The birch: a white trunk with dark marks, one clear branch out to the right
// at branch rows from the top, small pale leaves in loose tufts and hanging
// strands. Frames: 0 still, 1 wind, 2 snow, 3 wind and snow.
function birch(w, h, tx, by, end, slim) {
  return [0, 1, 2, 3].map((f) => {
    const g = grid(w, h), [P, Hl] = pen(g), wind = f % 2, snow = f >= 2;
    for (let y = 4; y < h; y++) {
      const wide = y > h * 0.55 ? 2 : y > h * 0.25 ? 1 : 0, x = tx + (y < h * 0.3 ? 1 : 0);
      Hl(x - wide - 1, x + wide, y, "W");
      P(x - wide - 1, y, "J");
      if (y % 6 === 2) Hl(x - wide, x - wide + 1, y, "k");
      if (y % 7 === 5) Hl(x + wide - 1, x + wide, y, "k");
    }
    Hl(tx - 4, tx + 3, h - 1, "E");
    // the side branch, and twigs
    line(g, tx + 1, by + 6, tx + 8, by + 2, "W"); line(g, tx + 1, by + 7, tx + 8, by + 3, "E");
    Hl(tx + 8, end, by + 1, "W"); Hl(tx + 8, end - 4, by + 2, "E"); line(g, end, by + 1, end + 4, by - 2, "E");
    // (the small tree's crown keeps to the right of its trunk: the card above
    // has its name on the left)
    const west = (d) => tx - (slim ? Math.round(d * 0.2) : d);
    line(g, tx, 12, west(8), 6, "E"); line(g, tx + 1, 10, tx + 12, 4, "E"); line(g, tx, 22, west(10), 17, "E");
    const leaf = (x, y, c) => { Hl(x, x + 1, y, c); P(x, y + 1, c); };
    const tuft = (x, y, rx, ry, seed) => {
      for (let i = 0; i < rx * ry / 2.2; i++) {
        const a = (i * 2.39996 + seed), r = Math.sqrt((i + 0.5) / (rx * ry / 2.2));
        // (in wind the leaves stream to one side, the higher the farther)
        const ly = Math.round(y + Math.sin(a) * r * ry), lx = Math.round(x + Math.cos(a) * r * rx) + (wind ? 3 + Math.round(Math.max(0, by - ly) / 7) : 0);
        leaf(lx, ly, i % 3 ? "L" : "M");
        if (snow && i % 4 === 0) Hl(lx, lx + 1, ly - 1, "n");
      }
    };
    const top = Math.max(6, Math.round(by * 0.28));
    tuft(slim ? tx + 5 : tx + 1, 6, slim ? 6 : 9, 5, 0); tuft(west(8), top, slim ? 4 : 8, 6, 2); tuft(tx + 11, top - 3, 9, 5, 4);
    tuft(west(9), Math.round(by * 0.62), slim ? 4 : 6, 6, 1); tuft(tx + 22, top, 7, 4, 3);
    tuft(end + 3, by - 4, 4, 4, 5);
    for (const [x, y, n] of [[west(13), top + 6, 9], [tx + 16, top + 3, 5], [tx + 26, top + 2, 4], [end + 4, by + 2, 4]]) {
      for (let i = 0; i < n; i++) { const sx = x + (wind ? Math.round(i * 1.2) : 0); P(sx, y + i, "E"); if (i % 2) leaf(sx + (i % 4 === 1 ? 1 : -2), y + i, "L"); }
    }
    // snow on the branch: heaps with a blue-grey edge above and below, so that
    // white snow shows on the white bark and on a white card
    if (snow) {
      for (let x = tx + 6; x <= end; x += 1) {
        const up = x % 9 < 6 ? (x % 9 % 5 ? 3 : 2) : 1;
        P(x, by, "I");
        for (let k = 1; k <= up; k++) P(x, by - k, k === up ? "I" : "n");
      }
      Hl(tx - 1, tx + 2, 3, "n"); Hl(tx - 5, tx + 6, 2, "n"); Hl(tx - 5, tx + 6, 1, "I");
    }
    return out(g);
  });
}
// trunk x, the branch's row, the branch's end (art px)
const TREE = { big: { w: 76, h: 62, tx: 18, by: 28, end: 66 }, small: { w: 58, h: 54, tx: 16, by: 23, end: 50 } };

// The angler (60 × 44, faces right): an old woman in a sun hat and a brown
// cardigan, sitting on a stone, the rod twice as long as she is tall, its
// float on the water. 0 waits, 1 the float dips, 2 the rod is lifted: an
// empty hook, 3 her hat raised to the water, 4 the rod back to cast.
function angler(f, look = "coat") {
  const g = grid(60, 44), [P, Hl] = pen(g), L = (a, b, c, d, ch) => line(g, a, b, c, d, ch), bare = look === "bare" || look === "hat", hood = look === "hood";
  const coat = hood ? "b" : "j", sleeve = bare ? "w" : hood ? "a" : "a";
  for (const [y, a, b] of [[38, 4, 12], [39, 3, 14], [40, 2, 15], [41, 2, 16], [42, 1, 16], [43, 1, 17]]) { Hl(a, b, y, "S"); Hl(a + 1, a + 5, y, y < 41 ? "J" : "S"); }
  for (const d of [0, 1, 2]) { L(9, 35 + d, 19, 35 + d, "u"); } // lap
  for (const d of [0, 1]) L(18 + d, 36, 19 + d, 41, "u"); Hl(18, 22, 42, "k");
  for (let y = 26; y <= 37; y++) Hl(5, 11, y, bare && y < 34 ? "w" : coat);
  if (bare) Hl(5, 12, 35, coat);
  for (let y = 20; y <= 25; y++) Hl(6, 11, y, "s");
  Hl(6, 10, 19, "Z"); for (let y = 20; y <= 24; y++) Hl(5, y < 22 ? 7 : 6, y, "Z");
  P(9, 22, "k"); P(11, 22, "k"); P(10, 24, "d");
  const hat = (x, y) => { Hl(x + 2, x + 8, y, "h"); Hl(x + 2, x + 8, y + 1, "h"); Hl(x + 2, x + 8, y + 2, "r"); Hl(x - 1, x + 11, y + 3, "h"); };
  if (hood) { Hl(5, 11, 18, coat); Hl(4, 12, 19, coat); for (let y = 20; y <= 26; y++) Hl(3, 5, y, coat); }
  if (f !== 3) hat(3, 16);
  if (look === "coatS") { Hl(5, 11, 15, "n"); Hl(5, 6, 26, "n"); Hl(10, 11, 26, "n"); }
  const armTo = (x, y) => { for (const d of [0, 1]) L(8, 28 + d, x, y + d, sleeve); for (const d of [0, 1]) { Hl(x, x + 1, y + d, "s"); } };
  const rod = (x, y, tx, ty) => { L(x - 3, y + Math.round((y - ty) * 0.08), tx, ty, "a"); };
  const float = (x, y, under) => { if (!under) { Hl(x - 1, x + 1, y - 2, "r"); Hl(x - 1, x + 1, y - 1, "r"); } Hl(x - 1, x + 1, y, under ? "r" : "n"); };
  // an empty hook: an eye, a shank and a wide bend with its point up
  const hook = (x, y) => { Hl(x - 1, x + 1, y, "f"); for (let i = 1; i < 8; i++) P(x, y + i, "f"); Hl(x - 4, x, y + 8, "f"); P(x - 5, y + 7, "f"); for (let i = 3; i < 7; i++) P(x - 5, y + i, "f"); P(x - 4, y + 4, "f"); };
  if (f === 0 || f === 1) { rod(17, 30, 52, f ? 18 : 13); L(52, f ? 18 : 13, 52, f ? 42 : 39, "F"); float(52, 42, f === 1); armTo(16, 30); }
  else if (f === 2) { rod(17, 30, 40, 2); L(40, 2, 33, 14, "F"); hook(33, 15); armTo(16, 30); }
  else if (f === 3) { rod(17, 34, 40, 14); L(40, 14, 40, 26, "F"); hook(40, 26); armTo(16, 34); hat(14, 9); for (const d of [0, 1]) L(8, 28 + d, 17, 13 + d, sleeve); for (const d of [0, 1]) Hl(17, 18, 13 + d, "s"); }
  else { rod(14, 26, 1, 3); L(1, 3, 20, 2, "F"); hook(20, 2); armTo(13, 27); }
  return out(g);
}
const ANGLER_LOOKS = ["coat", "coatS", "hood", "bare", "hat"];
const anglerDef = (look) => ({ pal: KH_PAL, get frames() { return [0, 1, 2, 3, 4].map((f) => angler(f, look === "hat" ? "bare" : look)); } });
// a ring spreading on the water (40 × 8)
const RING = [6, 12, 18].map((r) => { const g = grid(40, 8); for (let i = 0; i < 80; i++) { const t = (i / 80) * Math.PI * 2; px(g, Math.round(20 + Math.cos(t) * r), Math.round(4 + Math.sin(t) * (1 + r / 8)), Math.sin(t) < 0 ? "g" : "n"); } return out(g); });
const WATER = [["..nn......nn....", "ppppppnnpppppppp", "qqppqqqqppqqqqpp", "qqqqqqqqqqqqqqqq", "qqqqqqqqqqqqqqqq", "qqqqqqqqqqqqqqqq"], ["......nn......nn", "nnpppppppppnnppp", "ppqqqqppqqqqppqq", "qqqqqqqqqqqqqqqq", "qqqqqqqqqqqqqqqq", "qqqqqqqqqqqqqqqq"]];

const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => LOOKS_KH.map((key) => [`${who}_${key}`, sheetDef(who, key)]))),
  ...Object.fromEntries(ANGLER_LOOKS.map((look) => [`angler_${look}`, anglerDef(look)])),
  basketStrip: { pal: KH_PAL, ring: true, get frames() { return strip("gran", "basket").map((f) => f.slice(1, -1).map((r) => r.slice(1, -1))); } },
  shoulderStrip: { pal: KH_PAL, get frames() { return strip("father", "shoulder").map((f) => f.slice(1, -1).map((r) => r.slice(1, -1))); } },
  armStrip: { pal: KH_PAL, get frames() { return strip("father", "arm").map((f) => f.slice(1, -1).map((r) => r.slice(1, -1))); } },
  basket: { frames: [BASKET], pal: KH_PAL }, flask: { frames: FLASK, pal: KH_PAL }, cup: { frames: [CUP], pal: KH_PAL }, bun: { frames: [BUN], pal: KH_PAL },
  crumb: { frames: [CRUMB], pal: KH_PAL }, stone: { frames: [STONE], pal: KH_PAL }, steam: { frames: STEAM, ring: false, pal: KH_PAL },
  blanket: { pal: KH_PAL, ring: false, get frames() { return blanketRows(); } },
  mark: { frames: [MARK], pal: KH_PAL }, breath: { frames: [BREATH], ring: false, pal: KH_PAL }, lump: { frames: [LUMP], pal: KH_PAL }, flake: { frames: [NOSNOW], pal: KH_PAL },
  cuckoo: { frames: CUCKOO, pal: KH_PAL }, fogBird: { frames: FOG_BIRD, ring: false, pal: KH_PAL }, leaf: { frames: LEAF, pal: KH_PAL }, haze: { frames: [HAZE], ring: false, pal: KH_PAL },
  birch: { pal: KH_PAL, get frames() { const t = TREE.big; return birch(t.w, t.h, t.tx, t.by, t.end); } },
  birchSmall: { pal: KH_PAL, get frames() { const t = TREE.small; return birch(t.w, t.h, t.tx, t.by, t.end, true); } },
  angleRing: { frames: RING, ring: true, pal: KH_PAL }, water: { frames: WATER, ring: false, pal: KH_PAL },
};
// One sheet set per look, painted when it is first worn.
const SHEETS = Object.fromEntries(Object.keys(ART).map((k) => [k, lazyArt({ s: ART[k] })]));
const art = (name) => SHEETS[name]().s;

// ---- the story's choices (pure; unit-tested)
// The scenes of this time of day, in turn.
function sceneOf(ctx) {
  if (ctx.phase === "night") return ctx.rising ? ["walk"] : ["still"];
  if (ctx.phase === "dawn") return ["cuckoo"];
  if (ctx.phase === "morning") return ["coffee", "cuckoo"];
  if (ctx.phase === "dusk") return ["stroll"];
  return ["fishing", "stroll"];
}
// What the weather and the warmth change.
function weatherOf(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm", t = Number.isFinite(ctx.temperature) ? ctx.temperature : 10;
  const hot = t >= 25, outfit = hot ? "hat" : wet ? "hood" : t >= 15 && f !== "snow" ? "bare" : "coat";
  const wind = windOf(ctx) >= 2;
  return { outfit, snow: f === "snow", wind, storm: f === "storm", wet, fog: f === "fog", freezing: ctx.band === "freezing", near: wet };
}
// The sheet's key for a figure facing d: the wind blows to the right.
function lookKey(W, d, narrow) {
  let key = W.outfit;
  if (W.snow && key !== "hood") key += "S";
  if (W.wind && !(W.snow && key === "hatS")) key += d > 0 ? "R" : "L";
  if (narrow && key.startsWith("hood")) key += "N";
  return LOOKS_KH.includes(key) ? key : key.replace(/[RL]$/, "");
}
const planOf = (ctx, n = 0, water = true) => {
  const list = sceneOf(ctx), s = list[n % list.length];
  return s === "fishing" && !water ? "stroll" : s;
};
const CALLS = 7; // the same all day
// the birch's picture: 0 still, 1 wind, 2 snow, 3 both
const birchFrame = (W) => (W.wind ? 1 : 0) + (W.snow ? 2 : 0);
// what the standing birch must change for this weather; true: draw it again.
// (The tree's data is the very object its boxes draw from: write it once.)
function freshen(data, W) {
  const next = { f: birchFrame(W), fog: W.fog, near: W.near };
  const changed = Object.keys(next).some((k) => data[k] !== next[k]);
  Object.assign(data, next);
  return changed;
}

// ---- the stage
const rootOf = (a) => ({ left: a.x - a.w / 2, top: a.y - a.h + 2 });
// The screen point of art pixel (x, y) of a figure facing d.
const pointOf = (a, x, y) => { const o = rootOf(a); return { x: o.left + (a.d < 0 ? a.w - (x + 1) * 2 - 1 : (x + 1) * 2 + 1), y: o.top + (y + 1) * 2 }; };
const metaCache = new Map();
const meta = (who, f) => { const k = `${who}:${f}`; if (!metaCache.has(k)) metaCache.set(k, figure(who, f)); return metaCache.get(k); };
const handOf = (a, f) => pointOf(a, meta(a.who, f).hand[0] + 0.5, meta(a.who, f).hand[1] + 1);
const mouthOf = (a, f) => pointOf(a, meta(a.who, f).mouth[0], meta(a.who, f).mouth[1]);
const headOf = (a) => pointOf(a, meta(a.who, F.stand).head[0], meta(a.who, F.stand).head[1]);

// A cast of this pass: figures that fade in standing on the card's end, walk,
// and fade out at the other end; things in their hands.
function stage(run, C, ctx, W, edge) {
  const look = LOOKS.of(ctx);
  const $ = async (p) => { const v = await p; if (v === false) throw STOP; return v; };
  const X = { C, W, $, look };
  X.person = (who, d = 1) => {
    const key = lookKey(W, d, W.storm);
    const a = C.actor(art(`${who}_${key}`), who, { who, speed: edge.speed, dress: (el) => LOOKS.dress(run, el, look, {}) });
    a.key = key;
    return a;
  };
  X.pose = (a, f, d = a.d) => {
    if (W.wind) { const key = lookKey(W, d, W.storm); if (key !== a.key) { a.key = key; C.swap(a, art(`${a.who}_${key}`)); } }
    C.pose(a, f, d);
    a.f = f;
    for (const t of a.holds || []) X.place(t.p, handOf(a, f), t.dy, t.dx);
  };
  X.place = (p, at, dy = 4, dx = 0) => C.place(p, at.x + dx, at.y + dy);
  X.thing = (name, at, dy = 0) => { const p = C.actor(art(name), name); C.place(p, at.x, at.y + dy, 1); return p; };
  X.take = (a, p, dy = 4, dx = 0) => { (a.holds || (a.holds = [])).push({ p, dy, dx }); X.place(p, handOf(a, a.f), dy, dx); };
  X.give = (a, p) => { a.holds = (a.holds || []).filter((t) => t.p !== p); };
  // a thing goes to a place, seen all the way
  X.shift = async (p, x, y, ms) => { await $(C.move(p.el, [C.at(p, p.x, p.y), C.at(p, x, y)], ms)); C.place(p, x, y); };
  // from where it is into a hand: the hand goes to it first (from), then holds it
  X.lift = async (a, p, f, d, dy = 4, dx = 0, from = F.under) => {
    X.pose(a, from, 1);
    const low = handOf(a, from);
    await X.shift(p, low.x, low.y + dy, 250);
    X.take(a, p, dy, dx);
    X.pose(a, f, d);
  };
  // a step or a shuffle that keeps the facing: the figure and all it holds
  X.slide = async (a, x, ms) => {
    const by = x - a.x;
    a.x = x;
    await Promise.all([
      $(C.move(a.el, [C.at(a, x - by, a.y), C.at(a, x, a.y)], ms)),
      ...(a.holds || []).map((t) => X.shift(t.p, t.p.x + by, t.p.y, ms)),
    ]);
  };
  X.fade = (a, from, to, ms = 500) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: from }, { ...C.at(a, a.x, a.y), opacity: to }], ms);
  X.enter = async (a, x, to, y, f = F.stand) => {
    C.place(a, x, y, 1);
    X.pose(a, f, 1);
    await $(X.fade(a, 0, 1));
    await $(C.walk(a, edge.leg, to));
    X.pose(a, f);
  };
  X.leave = async (a) => {
    if (edge.leg) { await $(C.walk(a, edge.leg, edge.end)); await $(X.fade(a, 1, 0)); }
    else { await $(C.walk(a, null, innerWidth + 40)); await $(X.fade(a, 1, 0, 100)); }
  };
  // with something in the hand the arm stays out, and the thing walks along
  X.walkTo = async (a, to, f = F.stand, d) => {
    const held = a.holds || [], by = to - a.x, way = Math.sign(by) || a.d, ms = (Math.abs(by) / a.speed) * 1000;
    if (held.length) { a.carry = F.carry; X.pose(a, F.carry, way); }
    await Promise.all([$(C.walk(a, edge.leg, to)), ...held.map((t) => X.shift(t.p, t.p.x + by, t.p.y, ms))]);
    a.carry = 0;
    X.pose(a, f, d != null ? d : a.d);
  };
  // the file sets off: the first given leads, each a body width behind
  X.fileIn = (list, spots, y) => Promise.all(list.map((a, i) => safe(async () => { await $(C.wait(i * (44 / edge.speed) * 1000)); await X.enter(a, edge.from, spots[i], y); })));
  X.fileOut = (list) => Promise.all(list.map((a, i) => safe(async () => { await $(C.wait(i * (30 / edge.speed) * 1000)); await X.leave(a); })));
  // breath in the cold, from beside each mouth and away from the face
  X.breathe = (list) => {
    if (!W.freezing) return;
    list.forEach((a, i) => follow(run, a.el, (() => {
      let next = performance.now() + i * 400;
      return (pos) => {
        if (performance.now() < next || !shown(a.el)) return;
        next = performance.now() + 1600;
        const m = meta(a.who, a.f != null ? a.f : F.stand).mouth, x = pos.left + (pos.d < 0 ? pos.w - (m[0] + 1) * 2 : (m[0] + 1) * 2) + pos.d * 10, y = pos.top + (m[1] + 1) * 2 + 4;
        rise(run, run.stage, art("breath"), x, y, { up: 8, dx: pos.d * 10, ms: 1200, hold: 0.6 });
      };
    })(), 150));
  };
  return X;
}

// ---- the birch and the bird
const HOT = { id: "kh-birch" };
// The card of the wood: 260 px or more (the big birch), else 200 (the small).
function woodCard(run, st) {
  const cards = DECOR.forDecor(run.owner), kept = st.card && cards.find((c) => c.el === st.card);
  const room = (c) => c.room == null || c.room >= 126;
  if (kept && room(kept)) return kept;
  const list = blankFirst(byTop(cards, (c) => c.width >= 200 && c.top < innerHeight - 20), { w: 160, up: 124 });
  const c = list.find((q) => q.width >= 260 && room(q)) || list.find((q) => q.width >= 260) || list.find(room) || list[0] || null;
  st.card = c ? c.el : null;
  return c;
}
const treeOf = (card) => (card && card.width < 260 ? "small" : "big");
// Where the trunk stands, px from the card's left end: at the right part of the
// card, as far as the three under its branch allow, so that the crown leaves
// the name of the card above (at its left) free.
const trunkAt = (card) => (treeOf(card) === "big" ? Math.max(44, card.width - 180) : Math.max(36, card.width - 96));
function tree(run, st, ctx, W) {
  const card = woodCard(run, st);
  if (!card) return null;
  if (st.tree && !st.tree.dead && st.tree.data.size === treeOf(card)) return st.tree;
  const size = treeOf(card), sp = art(size === "big" ? "birch" : "birchSmall"), t = TREE[size], trunk = (t.tx + 1) * 2;
  st.tree = run.decorate({
    id: HOT.id, zone: "centre-top", at: (trunkAt(card) - trunk + sp.w / 2) / card.width, w: sp.w, h: sp.h, inset: 0, sink: 2, slide: false,
    pick: (cards) => cards.filter((c) => c.el === st.card),
    data: { size, f: birchFrame(W), bird: ctx.phase === "night" && !ctx.rising ? BIRD.sleep : BIRD.sit, flip: false, near: W.near, fog: W.fog, leaf: 0 },
    draw: (box) => {
      const d = box.data, b = art(d.fog ? "fogBird" : "cuckoo"), bx = birdX(d), by = (t.by + 2) * 2 - b.h + 4;
      box.el.innerHTML = frameHtml(sp, d.f, 0, 0) + (d.fog ? imgHtml(art("haze"), bx - 12, by - 4) : "") + frameHtml(b, d.bird, bx, by, { flip: d.flip, cls: "bird" }) +
        frameHtml(art("leaf"), d.leaf, (t.tx + 10) * 2, (t.by + 2) * 2, { cls: "bud" });
    },
    grow: (box) => fadeIn(box, 700),
  });
  return st.tree;
}
// the bird's left edge in the box: out over the three, or close to the trunk
const birdX = (d) => { const t = TREE[d.size]; return (d.near ? t.tx + 4 : d.size === "big" ? t.tx + 25 : t.tx + 21) * 2; };
// the bird's pose (kept for redraws)
function bird(st, pose, flip) {
  const d = st.tree;
  if (!d || d.dead) return;
  d.data.bird = pose;
  if (flip != null) d.data.flip = flip;
  for (const b of boxesOf(d)) {
    const el = b.el.querySelector(".bird");
    if (!el) continue;
    setFrame(el, art(d.data.fog ? "fogBird" : "cuckoo"), pose);
    el.firstChild.style.transform = d.data.flip ? "scaleX(-1)" : "";
  }
}
// the bird's place on the screen: { x (its beak), y (its head) }
function beak(st) {
  const d = st.tree, b = d && !d.dead && boxesOf(d)[0], el = b && b.el.querySelector(".bird");
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { x: d.data.flip ? r.left + 2 : r.right - 2, y: r.top + 8, mid: (r.left + r.right) / 2, top: r.top, bottom: r.bottom, d: d.data.flip ? -1 : 1 };
}
// two plain marks from a beak or a mouth: one higher, then one lower
function marks(run, at, W, d = 1) {
  const o = (more) => ({ up: W.storm ? 8 : 12, dx: W.storm ? 46 : d * 6, ms: 1100, hold: 0.7, ...more });
  rise(run, run.stage, art("mark"), at.x + d * 8, at.y - 2, o({ cls: "mk" }));
  rise(run, run.stage, art("mark"), at.x + d * 12, at.y + 12, o({ delay: 260, up: W.storm ? 4 : 6, cls: "mk" }));
}
// one call: the beak opens and the two marks come out
async function call(run, st, X, ms = 900) {
  bird(st, BIRD.call);
  const at = beak(st);
  if (at) marks(run, at, X.W, at.d);
  await X.$(X.C.wait(ms * 0.55));
  bird(st, BIRD.sit);
  await X.$(X.C.wait(ms * 0.45));
}
function birdBreath(run, st, W, X) {
  if (!W.freezing) return;
  safe(async () => {
    for (;;) {
      await X.$(X.C.wait(2100));
      const at = beak(st);
      if (at) rise(run, run.stage, art("breath"), at.x + at.d * 7, at.y + 4, { up: 6, dx: at.d * 10, ms: 1100, hold: 0.6 });
    }
  });
}

// ---- the scenes on the wood's card
// where each stands under the birch, px from the trunk
function places(card, W) {
  const small = treeOf(card) === "small";
  if (W.storm) return { gran: 24, girl: 0, father: -24 };
  return small ? { gran: 30, girl: 72 } : { gran: 34, father: 72, girl: 122 };
}
const whoOf = (card) => (treeOf(card) === "small" ? ["gran", "girl"] : ["gran", "father", "girl"]);
function makeCast(X, card) {
  const M = Object.fromEntries(whoOf(card).map((w) => [w, X.person(w)]));
  const list = Object.values(M);
  X.breathe(list);
  return M;
}
// the leader of a file is the one who stops farthest along
const inFile = (M, spot) => Object.keys(M).sort((a, b) => spot[b] - spot[a]);
function sceneGeo(run, st, card) {
  const box = st.tree && firstBox(st.tree), t = TREE[treeOf(card)];
  const T = box ? box.x + (t.tx + 1) * 2 : card.left + trunkAt(card);
  return { T, y: card.top, from: card.left + 16, end: card.left + card.width - 18, leg: { c: card, x0: card.left + 16, x1: card.left + card.width - 18, y: card.top } };
}
async function onWood(run, st, ctx, W, scene) {
  const card = woodCard(run, st);
  const geo = sceneGeo(run, st, card);
  const speed = Math.max(46, card.width / 9);
  return castPass(run, { side: 1, legs: [geo.leg], speed, stand: F.stand }, async (C) => {
    const X = stage(run, C, ctx, W, { ...geo, speed });
    X.geo = geo;
    await PLAYS[scene](run, st, ctx, X, card);
  });
}

// walk: in file, two yawns, then the one who had the idea
async function walkScene(run, st, ctx, X, card) {
  const { C, $, W, geo } = X, M = makeCast(X, card), P = places(card, { ...W, storm: false });
  const names = inFile(M, P), mid = names.map((n) => geo.T + P[n] - 24);
  bird(st, BIRD.sit, true);
  armBasket(X, M.gran);
  if (M.father) C.wear(M.father, art("shoulderStrip"), "blanket");
  await X.fileIn(names.map((n) => M[n]), mid, geo.y);
  await $(C.wait(600));
  const yawn = async (a, ms) => { X.pose(a, F.yawn); await $(C.wait(ms)); X.pose(a, F.stand); };
  await yawn(M.girl, 1500);
  if (M.father) await yawn(M.father, 1500);
  X.pose(M.gran, F.stand, 1);
  await $(C.wait(1200));
  await yawn(M.gran, 1900);
  await Promise.all(names.map((n) => safe(() => X.walkTo(M[n], geo.T + P[n], F.stand, 1))));
  for (const n of names) X.pose(M[n], F.up);
  bird(st, BIRD.down, true);
  await $(C.wait(2600));
  for (const n of names) X.pose(M[n], F.stand);
  await X.fileOut(names.map((n) => M[n]));
}

// the basket: on her arm, set down, taken up again
const armBasket = (X, gran) => X.C.wear(gran, art("basketStrip"), "basket");
const unwear = (a, look) => a.el.querySelectorAll(`[data-look="${look}"]`).forEach((w) => w.remove());
async function setBasket(X, gran) {
  X.pose(gran, F.stoop, 1);
  const at = handOf(gran, F.stoop);
  const basket = X.thing("basket", { x: at.x + 2, y: X.geo.y });
  unwear(gran, "basket");
  gran.strips = gran.el.querySelectorAll("img.st");
  await X.$(X.C.wait(900));
  X.pose(gran, F.stand);
  return basket;
}
async function takeBasket(X, gran, basket) {
  await X.walkTo(gran, basket.x - 13, F.stoop, 1);
  await X.$(X.C.wait(500));
  armBasket(X, gran);
  X.pose(gran, F.stand, 1);
  basket.el.remove();
}

async function cuckooScene(run, st, ctx, X, card) {
  const { C, $, W, geo } = X, M = makeCast(X, card), P = places(card, W), names = inFile(M, P);
  const list = names.map((n) => M[n]), lead = M.father || M.gran;
  bird(st, BIRD.sit, false);
  armBasket(X, M.gran);
  if (M.father) C.wear(M.father, art("shoulderStrip"), "blanket");
  birdBreath(run, st, W, X);
  await X.fileIn(list, names.map((n) => geo.T + P[n]), geo.y);
  if (M.father) X.pose(M.father, F.stand, 1);
  // the basket down, beside her
  const basket = await setBasket(X, M.gran);
  await $(C.wait(300));
  // storm: they hold on to the birch
  const rest = (a) => (W.storm && a.who !== "girl" ? F.storm : F.stand);
  const face = (a) => (W.storm ? (a.who === "gran" ? -1 : 1) : 1);
  for (const a of list) X.pose(a, rest(a), face(a));
  if (W.storm && M.girl) X.pose(M.girl, F.count, 1);
  // 1: the finger: all stand quite still
  X.pose(lead, F.finger, face(lead));
  await $(C.wait(2000));
  if (W.snow) await snowFall(run, st, X, lead);
  // 2: nothing; heads to one side, then the other
  const listen = (d) => { for (const a of list) X.pose(a, W.storm ? (a.who === "girl" ? F.up : F.storm) : F.ear, W.storm ? face(a) : d); };
  listen(1);
  bird(st, BIRD.down, false);
  await $(C.wait(2600));
  if (!W.storm) listen(-1);
  bird(st, BIRD.down, true);
  await $(C.wait(2600));
  if (!W.storm) listen(1);
  bird(st, BIRD.down, false);
  await $(C.wait(2200));
  bird(st, BIRD.sit, false);
  // 3: the hand sinks, and it calls
  for (const a of list) if (a !== lead) X.pose(a, rest(a), face(a));
  X.pose(lead, F.lower, face(lead));
  await $(C.wait(700));
  X.pose(lead, rest(lead), face(lead));
  // 4: seven calls, a finger each
  for (let i = 1; i <= CALLS; i++) {
    if (M.girl) X.pose(M.girl, F.count + i - 1, 1);
    await call(run, st, X, 1250);
  }
  await $(C.wait(700));
  // 5: shown to the grandmother, who nods
  if (M.girl) X.pose(M.girl, F.count + CALLS - 1, W.storm ? 1 : -1);
  X.pose(M.gran, F.stand, W.storm ? -1 : 1);
  await $(C.wait(900));
  bird(st, BIRD.side, false);
  for (let i = 0; i < 2; i++) {
    X.pose(M.gran, F.nod);
    await $(C.wait(800));
    X.pose(M.gran, F.stand);
    await $(C.wait(450));
  }
  await $(C.wait(1200));
  for (const a of list) X.pose(a, F.stand, 1);
  await takeBasket(X, M.gran, basket);
  await X.fileOut(list);
}
// the cuckoo shakes itself: a little snow on the father's nose
async function snowFall(run, st, X, a) {
  const { C, $ } = X;
  for (let i = 0; i < 5; i++) { bird(st, BIRD.shake + (i % 2)); await $(C.wait(160)); }
  bird(st, BIRD.sit);
  const at = beak(st), nose = pointOf(a, meta(a.who, F.stand).mouth[0] + 1, meta(a.who, F.stand).mouth[1] - 1);
  if (at) {
    const lump = X.thing("lump", { x: at.mid, y: at.bottom });
    X.pose(a, F.up);
    await $(C.move(lump.el, [C.at(lump, at.mid, at.bottom), C.at(lump, nose.x, nose.y)], 800, "ease-in"));
    lump.el.remove();
    puff(run, nose.x, nose.y, { n: 7, spread: 20, colour: "#b9d0ea", fixed: false });
    X.pose(a, F.nose);
    await $(C.wait(1400));
    X.pose(a, F.stand);
  }
}

async function coffeeScene(run, st, ctx, X, card) {
  const { C, $, W, geo } = X, small = treeOf(card) === "small", D = diaryOf(run, "khDate");
  const P = small ? { gran: 52, girl: 130 } : { father: 26, gran: 62, girl: 138 };
  const T = Math.min(geo.T, card.left + card.width - (small ? 178 : 180));
  const M = makeCast(X, card), names = inFile(M, P), list = names.map((n) => M[n]);
  const spreadL = M.father || M.gran, stoneX = T + P.girl + (small ? 24 : 26);
  bird(st, BIRD.sit, false);
  const stone = X.thing("stone", { x: stoneX, y: geo.y });
  run.fx(stone.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
  birdBreath(run, st, W, X);
  armBasket(X, M.gran);
  if (M.father) C.wear(M.father, art("shoulderStrip"), "blanket");
  await X.fileIn(list, names.map((n) => T + P[n]), geo.y);
  if (M.father) X.pose(M.father, F.stand, 1);
  const basket = await setBasket(X, M.gran);
  const bx = basket.x;
  // the blanket: folded it leaves his shoulder (or the basket), two take its
  // corners and walk it open, and lay it over the basket
  if (small) await X.walkTo(M.gran, T + 30, F.stand, 1);
  const girl = M.girl;
  X.pose(spreadL, F.hold, 1);
  const hand0 = handOf(spreadL, F.hold), reachOf = (a, f) => Math.abs(handOf(a, f).x - a.x);
  // the folded bundle's place on the shoulder
  const onShoulder = () => { const m = meta(spreadL.who, F.hold).shoulder, q = pointOf(spreadL, m[0] - 3, m[1] + 3); return { x: q.x, y: q.y + 8 }; };
  const near = hand0.x + 6 + reachOf(girl, F.give), far = T + P.girl;
  await X.walkTo(girl, near, F.give, -1);
  const blanket = X.thing("blanket", M.father ? onShoulder() : { x: basket.x, y: geo.y - 4 });
  C.pose(blanket, 3);
  if (M.father) { unwear(spreadL, "blanket"); spreadL.strips = spreadL.el.querySelectorAll("img.st"); }
  await X.shift(blanket, hand0.x + 2, hand0.y + 8, 450);
  await $(C.wait(300));
  const high = { x: (hand0.x + far - reachOf(girl, F.hold)) / 2, y: hand0.y + 12 };
  // she steps back with her corner: the cloth opens between the two
  const open = async (to, frames, dest) => {
    girl.carry = F.carry;
    C.pose(girl, -1, -1);
    const ms = 900, step = async () => { for (const f of frames) { C.pose(blanket, f); await $(C.wait(ms / frames.length)); } };
    await Promise.all([X.slide(girl, to, ms), X.shift(blanket, dest.x, dest.y, ms), step()]);
    girl.carry = 0;
  };
  await open(far, [2, 0, 0], high);
  X.pose(girl, F.hold, -1);
  await $(C.wait(1000));
  const mid = bx + 2;
  await X.shift(blanket, mid, geo.y, 800);
  C.pose(blanket, 1);
  X.pose(spreadL, F.stand, 1);
  X.pose(girl, F.stand, -1);
  await $(C.wait(700));
  // she feels under it and brings out the flask from below
  const gran = M.gran;
  if (small) await X.walkTo(gran, bx - 30, F.stand, 1);
  X.pose(gran, F.kneel, 1);
  await $(C.wait(300));
  const under = () => ({ x: bx - 6, y: geo.y - 2 });
  const reach = async (ms) => { X.pose(gran, F.under, 1); await $(C.wait(ms)); };
  const bring = async (thing, f, dy) => {
    const p = X.thing(thing, under());
    run.stage.insertBefore(p.el, blanket.el);
    const to = handOf(gran, f);
    X.pose(gran, f, 1);
    await $(C.move(p.el, [C.at(p, p.x, p.y), C.at(p, to.x, to.y + dy)], 500));
    C.place(p, to.x, to.y + dy);
    run.stage.appendChild(p.el);
    return p;
  };
  await reach(2000);
  const flask = await bring("flask", F.out, 8);
  await $(C.wait(1200));
  // set down by her hand, while the same hand brings the cups
  X.pose(gran, F.under, 1);
  const gx = gran.x, low = handOf(gran, F.under), stand = { x: low.x - 8, y: geo.y - 2 };
  await X.shift(flask, stand.x, stand.y, 350);
  // three small cups in a row; she shuffles along and sets each one down
  const cups = [], step = 12;
  for (let i = 0; i < 3; i++) {
    if (i) await X.slide(gran, gx + i * step, 250);
    await reach(250);
    const cup = await bring("cup", F.out, 4);
    X.pose(gran, F.under, 1);
    await X.shift(cup, low.x + 9 + i * step, geo.y - 2, 300);
    cups.push(cup);
  }
  // she pours: the flask never leaves her hand, she goes from cup to cup
  await X.slide(gran, gx, 350);
  await X.lift(gran, flask, F.pour, 1, 8);
  C.pose(flask, 1);
  const steam = (p, ms = 1600) => rise(run, run.stage, art("steam"), p.x, p.y - 12, { up: 14, ms, hold: 0.6 });
  for (let i = 0; i < 3; i++) {
    if (i) await X.slide(gran, gx + i * step, 300);
    await $(C.wait(550));
    steam(cups[i]);
  }
  safe(async () => { for (;;) { await $(C.wait(900)); for (const p of cups) if (shown(p.el)) steam(p, 1300); } });
  await X.slide(gran, gx, 350);
  C.pose(flask, 0);
  X.give(gran, flask);
  X.pose(gran, F.under, 1);
  await X.shift(flask, stand.x, stand.y, 300);
  // a cup to the father: both hands on it, then hers lets go
  const stands = W.wet, cupAt = W.freezing ? F.warm : F.cup, round = W.freezing ? 5 : 0, rim = W.freezing ? 0 : 4; // in the cold the cup sits in both hands
  if (M.father) {
    const cup = cups.shift();
    await X.lift(gran, cup, F.give, -1);
    await $(C.wait(500));
    await X.walkTo(M.father, handOf(gran, F.give).x - (handOf(M.father, F.give).x - M.father.x), F.give, 1);
    await $(C.wait(700));
    X.give(gran, cup);
    X.pose(gran, stands ? F.stand : F.kneel, 1);
    X.take(M.father, cup, rim, round);
    X.pose(M.father, cupAt);
    await $(C.wait(W.freezing ? 1800 : 500));
    X.give(M.father, cup);
    X.take(M.father, cup, 4);
    X.pose(M.father, F.drink);
    await $(C.wait(900));
    X.give(M.father, cup);
    X.take(M.father, cup, rim, round);
    X.pose(M.father, cupAt);
  }
  // a bun for the girl
  X.pose(gran, F.kneel, 1);
  await reach(400);
  const bun = await bring("bun", F.out, 4);
  X.take(gran, bun, 4);
  X.pose(girl, F.stand, -1);
  await X.walkTo(girl, handOf(gran, F.out).x + reachOf(girl, F.give), F.give, -1);
  await $(C.wait(900));
  X.give(gran, bun);
  X.take(girl, bun, 4);
  X.pose(gran, stands ? F.stand : F.kneel, 1);
  await $(C.wait(500));
  const cup2 = cups.shift();
  if (cup2) await X.lift(gran, cup2, W.freezing ? F.warm : stands ? F.cup : F.out, 1, rim, round);
  // a crumb on a stone
  const spot = { x: stoneX, y: geo.y - 6 };
  await X.walkTo(girl, stoneX - reachOf(girl, F.stoop), F.stoop, 1);
  let crumb = null;
  if (!D.st.crumb) {
    await $(C.wait(400));
    crumb = X.thing("crumb", { x: handOf(girl, F.stoop).x, y: handOf(girl, F.stoop).y }, 2);
    await $(C.move(crumb.el, [C.at(crumb, crumb.x, crumb.y), C.at(crumb, spot.x, spot.y)], 500));
    C.place(crumb, spot.x, spot.y);
    diaryMark(D, "crumb");
  }
  await $(C.wait(600));
  X.pose(girl, F.stand, -1);
  // the cuckoo looks at the crumb, and at her
  bird(st, BIRD.down, false);
  await $(C.wait(2200));
  bird(st, BIRD.side, false);
  await $(C.wait(1800));
  X.pose(girl, F.drink);
  await $(C.wait(1400));
  X.pose(girl, F.stand);
  // packed up: the cups and the flask under the blanket, the bun eaten
  X.give(girl, bun);
  C.place(bun, mouthOf(girl, F.drink).x, mouthOf(girl, F.drink).y + 6);
  await $(X.fade(bun, 1, 0, 500));
  // packed away by her hand: her cup, his (he hands it back), the rest
  const away = [...(M.father ? M.father.holds || [] : []), ...(gran.holds || [])].map((t) => t.p);
  if (M.father) { M.father.holds = []; X.pose(M.father, F.stand, 1); }
  gran.holds = [];
  for (const p of [...away, ...cups, flask]) {
    X.pose(gran, F.under, 1);
    run.stage.insertBefore(p.el, blanket.el);
    const h = handOf(gran, F.under);
    await X.shift(p, h.x, h.y + 4, 300);
    await X.shift(p, under().x, under().y, 250);
    p.el.remove();
  }
  X.pose(gran, F.stand, 1);
  // the blanket up, walked together, and folded over his shoulder
  if (M.father) await X.walkTo(M.father, T + P.father, F.stand, 1);
  await X.walkTo(girl, far, F.hold, -1);
  X.pose(spreadL, F.hold, 1);
  C.pose(blanket, 0);
  await X.shift(blanket, high.x, high.y, 700);
  await $(C.wait(400));
  const h1 = handOf(spreadL, F.hold);
  await open(h1.x + 6 + reachOf(girl, F.give), [0, 2, 3], { x: h1.x + 2, y: h1.y + 8 });
  C.pose(blanket, 3);
  X.pose(girl, F.give, -1);
  await $(C.wait(500));
  X.pose(girl, F.stand, -1);
  await $(C.wait(300));
  if (M.father) {
    const q = onShoulder();
    await X.shift(blanket, q.x, q.y, 500);
    C.wear(M.father, art("shoulderStrip"), "blanket");
    blanket.el.remove();
  } else {
    await X.shift(blanket, basket.x, geo.y - 4, 500);
    await $(X.fade(blanket, 1, 0, 300));
    blanket.el.remove();
  }
  X.pose(spreadL, F.stand, 1);
  await takeBasket(X, gran, basket);
  await Promise.all([stone, crumb].filter(Boolean).map((t) => safe(() => $(X.fade(t, 1, 0, 400)))));
  await X.fileOut(list);
}

// stroll: home, the girl behind calling like a cuckoo, two who listen
async function strollOn(run, ctx, X, card) {
  const { C, $, W, geo } = X, names = ["gran", "father", "girl"].filter((n) => !card || card.width >= 260 || n !== "father");
  const list = names.map((n) => X.person(n)), M = Object.fromEntries(names.map((n, i) => [n, list[i]]));
  X.breathe(list);
  armBasket(X, M.gran);
  if (M.father) C.wear(M.father, art("armStrip"), "blanket");
  const mid = Math.min(geo.end - 130, Math.max(geo.from + (geo.end - geo.from) * 0.3, geo.T + 40));
  const spots = names.map((n) => mid + (n === "gran" ? (M.father ? 100 : 66) : n === "father" ? 54 : 0));
  await X.fileIn(list, spots, geo.y);
  await $(C.wait(500));
  const g = M.girl;
  for (let i = 0; i < 2; i++) {
    X.pose(g, F.call, 1);
    const m = mouthOf(g, F.call);
    marks(run, { x: m.x + 6, y: m.y }, W, 1);
    await $(C.wait(900));
    for (const a of list) if (a !== g) X.pose(a, F.ear, 1);
    await $(C.wait(1100));
    X.pose(g, F.stand);
    await $(C.wait(500));
  }
  for (const a of list) if (a !== g) X.pose(a, F.up, 1);
  await $(C.wait(1500));
  await X.fileOut(list);
}

// still: the night, the birch and the sleeping bird; one small leaf opens
async function stillScene(run, st, W) {
  bird(st, BIRD.sleep, false);
  if (!(await run.sleep(5000))) return;
  const d = st.tree;
  if (d && !d.dead) {
    d.data.leaf = 1;
    for (const b of boxesOf(d)) {
      const el = b.el.querySelector(".bud");
      if (!el) continue;
      setFrame(el, art("leaf"), 1);
      run.fx(el.firstChild, [{ transform: "scale(.2)" }, { transform: "scale(1)" }], { duration: 2400, easing: "ease-out" });
    }
  }
  await run.sleep(9000);
}

const PLAYS = { walk: walkScene, cuckoo: cuckooScene, coffee: coffeeScene, stroll: (run, st, ctx, X, card) => strollOn(run, ctx, X, card) };

// ---- no card for the wood: along the bottom of the screen
async function alongBottom(run, ctx, W, scene) {
  const speed = Math.max(55, innerWidth / 14);
  return castPass(run, { side: 1, legs: null, speed, stand: F.stand }, async (C) => {
    const X = stage(run, C, ctx, W, { speed, leg: null, from: -30, end: innerWidth + 40 });
    const { $ } = X, names = ["girl", "father", "gran"], list = names.map((n) => X.person(n)), M = Object.fromEntries(names.map((n, i) => [n, list[i]]));
    X.breathe(list);
    armBasket(X, M.gran);
    C.wear(M.father, art(scene === "stroll" ? "armStrip" : "shoulderStrip"), "blanket");
    const x0 = Math.min(innerWidth / 2 - 80, innerWidth - 220), y = innerHeight - 2;
    const spots = { gran: x0 + 30, father: x0 + 84, girl: x0 + 150 };
    await Promise.all(names.map((n, i) => safe(async () => {
      await $(C.wait(i * 800));
      C.place(M[n], -30, y, 1);
      await $(C.walk(M[n], null, spots[n]));
      X.pose(M[n], F.stand, 1);
    })));
    if (scene === "stroll") {
      X.pose(M.girl, F.call, 1);
      marks(run, mouthOf(M.girl, F.call), W, 1);
    }
    for (const n of ["gran", "father"]) X.pose(M[n], F.ear, 1);
    if (scene !== "stroll") X.pose(M.girl, F.ear, 1);
    await $(C.wait(1800));
    if (scene !== "stroll") {
      for (let i = 0; i < 2; i++) {
        marks(run, { x: M.father.x - 8, y: y - 100 + i * 8 }, W, 1);
        await $(C.wait(1200));
      }
      X.pose(M.girl, F.finger, 1);
      await $(C.wait(1600));
    } else await $(C.wait(1200));
    for (const a of list) X.pose(a, F.stand, 1);
    await X.fileOut([M.girl, M.father, M.gran]);
  });
}

// ---- fishing
function waterCard(run, st) {
  const cards = DECOR.forDecor(run.owner).filter((c) => c.el !== st.card && c.width >= 200 && c.top < innerHeight - 10);
  const kept = st.water && cards.find((c) => c.el === st.water);
  if (kept) return kept;
  const c = byTop(cards, (q) => q.room == null || q.room >= 70)[0] || null;
  st.water = c ? c.el : null;
  return c;
}
async function fishingScene(run, st, ctx, W, card) {
  if (!st.sea || st.sea.dead) {
    st.sea = edgeStrip(run, "kh-water", { h: 12, inset: 6, sink: 4, sprite: () => art("water"), frames: () => [0, 2], ms: 1600, pick: (cards) => cards.filter((c) => c.el === st.water) });
  }
  const look = W.outfit === "hood" ? "hood" : W.outfit === "bare" || W.outfit === "hat" ? "bare" : W.snow ? "coatS" : "coat";
  return castPass(run, { side: 1, legs: [{ c: card, x0: card.left, x1: card.left + card.width, y: card.top }] }, async (C) => {
    const $ = async (p) => { const v = await p; if (v === false) throw STOP; return v; };
    const sp = art(`angler_${look}`), a = C.actor(sp, "angler");
    const left = card.left + Math.max(8, Math.min(card.width * 0.2, card.width - 150));
    C.place(a, left + sp.w / 2, card.top, 1);
    C.pose(a, 0, 1);
    const fade = (from, to) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: from }, { ...C.at(a, a.x, a.y), opacity: to }], 900);
    await $(fade(0, 1));
    await $(C.wait(4000));
    for (let i = 0; i < 6; i++) { C.pose(a, (i + 1) % 2); await $(C.wait(i < 4 ? 260 : 500)); }
    C.pose(a, 1);
    await $(C.wait(700));
    C.pose(a, 2);
    await $(C.wait(1500));
    // something under the water makes a ring and is gone
    const ring = C.actor(art("angleRing"), "ring");
    C.place(ring, left + 112, card.top + 2);
    for (let i = 0; i < 2; i++) for (const f of [0, 1, 2]) { C.pose(ring, f); await $(C.wait(420)); }
    C.pose(a, 3);
    await $(C.wait(1200));
    for (const f of [2, 0]) { C.pose(ring, f); await $(C.wait(500)); }
    ring.el.remove();
    await $(C.wait(1200));
    C.pose(a, 2);
    await $(C.wait(600));
    C.pose(a, 4);
    await $(C.wait(1000));
    C.pose(a, 0);
    await $(C.wait(4000));
    await $(fade(1, 0));
  });
}

// ---- one sequence
// Test switch (browser tests): the sequence's turn.
const FORCE = { turn: null };
async function play(run, ctx) {
  const st = run.kh || (run.kh = { tree: null, card: null, water: null, sea: null });
  const W = weatherOf(ctx), D = diaryOf(run, "khDate");
  if (!(await run.settle(1500))) return;
  const wood = woodCard(run, st);
  const cell = `n_${ctx.phase}_${ctx.rising ? 1 : 0}`, turn = FORCE.turn != null ? FORCE.turn : D.st[cell] || 0;
  diaryMark(D, cell, turn + 1);
  const water = wood && waterCard(run, st);
  const scene = planOf(ctx, turn, !!water);
  // the birch stands all day
  if (wood) tree(run, st, ctx, W);
  if (wood && st.tree) {
    if (freshen(st.tree.data, W)) DECOR.redraw(st.tree);
  }
  if (scene === "still") { if (wood) await stillScene(run, st, W); }
  else if (scene === "fishing") await fishingScene(run, st, ctx, W, water);
  else if (!wood) await alongBottom(run, ctx, W, scene);
  else await onWood(run, st, ctx, W, scene);
  await run.sleep(1500);
}

defineSeason({
  id: "kristi-himmelsfardsdag-se",
  name: "Kristi himmelsfärdsdag",
  since: "0.3.7",
  aka: ["Gökotta", "Barärmsdagen", "Metardagen"],
  cultures: ["sweden"],
  region: "nationwide",
  date: DATE.westernEaster(39),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dawn" },
    actor: { name: "the grandmother", select: '[data-sf-actor="gran"]' },
    decor: { name: "the birch", id: "kh-birch", min: 1 },
  },
  internals: { KH_PAL, ART, F, BIRD, TREE, CALLS, FORCE, PEOPLE, LOOKS_KH, sceneOf, planOf, weatherOf, lookKey, figure, birchFrame, freshen, trunkAt },
});

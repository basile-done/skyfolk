// stir-up-sunday-gb: Stir-up Sunday, the last Sunday before Advent (in the kitchen a family stirs the Christmas pudding in turn, each with a wish, the smallest on a stool; a silver coin goes in; the pudding is put to steam and set up on a high shelf)
//
// An indoor scene on one card: window and stove at one end, the table in the
// middle, the high shelf at the free end. On a card of 180 to 300 px only the
// table, the bowl, the grandmother and the boy; with no card for it the
// grandmother carries the bowl along the bottom of the screen, the boy behind
// her with the spoon. The bowl stands still in the middle of the table and the
// people change places to come to it, so nobody stands before it. The layers at
// the table are always the same: the people behind it, the bowl whole and in
// front of them, then only the spoon and the hands that hold it. The
// prayer is not acted, nobody drinks and nothing is counted out. The family,
// the kitchen, the hours and the weather are the show's own.

// ---- art
const SU_PAL = {
  ...PAL, S: "#a96f4b", q: "#6b4029", m: "#a4544c", M: "#5a2620", G: "#b9bdc8", h: "#3a2418", K: "#221a1f",
  D: "#453a66", A: "#f3ead6", f: "#d2455a", F: "#4a78c0", R: "#b6532c", r: "#8e3c1f", V: "#3f7d4c", v: "#2a5635", i: "#d3e3ef",
  Y: "#f0c22e", I: "#c28f12", T: "#3b7f8e", E: "#cf372d", Q: "#96241e", c: "#ece4cf", L: "#3d4256", B: "#33241f",
  W: "#ffffff", x: "#4f2c19", z: "#30180c", O: "#ee8a24", p: "#e8cc92", j: "#642446", J: "#a5641f", 8: "#8e3a22",
  N: "#ecdba9", n: "#fbf2d2", U: "#c0a468", t: "#6e451d", l: "#c9985a", Z: "#d7dee9", X: "#8793a8",
  C: "#8f949f", d: "#656a76", P: "#e79a9a", H: "#565c68", 9: "#8b93a3", 7: "#3a3c46", a: "#ffdc7a",
  1: "#74addc", 2: "#41719f", 3: "#3a5480", 4: "#6e4c3a", 5: "#d9d2c2", 6: "#a9998b", b: "#a9713d",
};
const SU_H = 46, FLOOR = 45, TOP = 36; // the stage's height; the row the feet stand on; the table's top row
const SU_W = { wide: 150, mid: 90, walk: 46 };

// ---- the five people and the cat. Each is drawn by one function of its own,
// standing with its middle at x and its feet on row `feet`, facing the viewer
// or turned (face -1 left, 1 right). p: face, eyes ("o" open, "s" shut, "t"
// shut tight), mouth ("n", "o", "flat", "smile"), lean (px the head and
// shoulders go sideways), dip (px they go down), legs ("st", "w1", "w2",
// "sit", "tip", "kick"), tip (px on tiptoe), wx. The arms are not part of
// the body: each function returns where its shoulders are, how long its arm
// is and what colours it has, and suArm draws them after the things.
function suFace(g, cx, top, p, dark) {
  const [P, H] = pen(g), f = p.face || 0, skin = dark ? "S" : "s", line0 = dark ? "K" : "q", mouth = dark ? "M" : "m";
  H(cx - 3, cx + 2, top + 1, skin);
  for (let y = 2; y <= 5; y++) H(cx - 4, cx + 3, top + y, skin);
  H(cx - 3, cx + 2, top + 6, skin); H(cx - 2, cx + 1, top + 7, skin);
  const a = cx - 2 + f, b = cx + 1 + f;
  if (p.eyes === "s") { H(a - 1, a, top + 4, line0); H(b, b + 1, top + 4, line0); }
  else if (p.eyes === "t") { // screwed shut: two chevrons
    P(a - 1, top + 2, line0); P(a, top + 3, line0); P(a - 1, top + 4, line0);
    P(b + 1, top + 2, line0); P(b, top + 3, line0); P(b + 1, top + 4, line0);
  } else { P(a, top + 3, "K"); P(a, top + 4, "K"); P(b, top + 3, "K"); P(b, top + 4, "K"); }
  const mx = cx - 1 + f;
  if (p.mouth === "o") { H(mx, mx + 1, top + 5, mouth); H(mx, mx + 1, top + 6, mouth); }
  else if (p.mouth === "flat") H(mx - 1, mx + 2, top + 6, line0);
  else if (p.mouth === "smile") { P(mx - 1, top + 5, mouth); H(mx, mx + 1, top + 6, mouth); P(mx + 2, top + 5, mouth); }
  else H(mx, mx + 1, top + 6, mouth);
}
// Legs from row y0 down to the feet; o: ch (leg colour), shoe, wide, p (the pose), wx.
function suLegs(g, cx, y0, feet, p, o) {
  const [P, H] = pen(g), pose = p.legs || "st", wx = p.wx || {};
  const shoe = wx.hot ? o.skin : wx.cold ? "5" : o.shoe || "B", sock = wx.cold ? "5" : null;
  if (pose === "sit") { // sitting on the floor, knees drawn up in front, facing p.face
    const d = p.face || 1;
    for (const w of [0, 1]) { line(g, cx, feet - 1 - w, cx + d * 6, feet - 7 - w, o.ch); line(g, cx + d * 6, feet - 7 - w, cx + d * 8, feet - 1 - w, o.ch); }
    H(cx - 3, cx + 2, feet - 1, o.ch); H(cx - 3, cx + 2, feet, o.ch);
    H(Math.min(cx + d * 7, cx + d * 10), Math.max(cx + d * 7, cx + d * 10), feet, shoe);
    return;
  }
  const step = pose === "w1" ? 2 : pose === "w2" ? 0 : 1, up = p.tip || 0, n = feet - y0;
  [-1, 1].forEach((side) => {
    let base = side < 0 ? cx - 3 : cx + 1, end = feet;
    for (let k = 0; k <= n - up; k++) {
      const y = y0 + k, d = pose === "w1" ? Math.round((side * step * k) / n) : 0;
      let x = base + d, c = o.ch;
      if (pose === "kick" && side > 0) { x = base + Math.round(k * 0.7); if (k > n - 3) break; }
      if (sock && k > n - 5) c = sock;
      H(x, x + 1, y, c);
      end = y;
      if (k >= n - up - 1) { H(x - (side < 0 ? 1 : 0), x + 1 + (side > 0 ? 1 : 0), y, shoe); }
    }
    if (up) H(base, base + 1, end + 1, shoe); // the toes it stands on
    if (up > 1) for (let y = end + 2; y <= feet; y++) H(base, base + 1, y, shoe);
    if (pose === "kick" && side > 0) H(base + Math.round((n - 3) * 0.7), base + Math.round((n - 3) * 0.7) + 2, y0 + n - 2, shoe);
  });
}
const suHead = (top, p) => ({ top: top + (p.dip || 0) - (p.tip || 0), lean: p.lean || 0 });
const suCoat = (g, x0, x1, y0, y1, ch) => { const [, H, V] = pen(g); for (let y = y0; y <= y1; y++) H(x0, x1, y, ch); V(Math.round((x0 + x1) / 2), y0, y1, "K"); };
function suGrandmother(g, x, feet, p = {}) {
  const [P, H] = pen(g), { top, lean } = suHead(feet - 26, p), hx = x + lean, wx = p.wx || {};
  if (p.legs !== "sit") suLegs(g, x, feet - 6, feet, p, { ch: "D", skin: "s" });
  for (let y = top + 8; y <= feet - 6; y++) {
    const d = Math.round((lean * (feet - 6 - y)) / 12), w = y < top + 10 ? 4 : y < top + 19 ? 6 : 5;
    H(x + d - w, x + d + w - 1, y, "D");
    if (y >= top + 11) { H(x + d - 4, x + d + 3, y, "A"); for (let k = x + d - 4; k <= x + d + 3; k++) if ((k + y * 2) % 4 === 0) P(k, y, y % 2 ? "f" : "F"); }
    else if (y >= top + 8) { P(x + d - 2, y, "A"); P(x + d + 1, y, "A"); }
  }
  if (wx.coat) suCoat(g, x - 6, x + 5, top + 9, feet - 5, "4");
  H(hx - 3, hx + 2, top - 2, "G"); H(hx - 3, hx + 2, top - 1, "G"); // the bun
  H(hx - 4, hx + 3, top, "G"); H(hx - 5, hx + 4, top + 1, "G");
  suFace(g, hx, top, p, false);
  H(hx - 4, hx + 3, top + 1, "G"); P(hx - 5, top + 2, "G"); P(hx + 4, top + 2, "G"); P(hx - 5, top + 3, "G"); P(hx + 4, top + 3, "G");
  return { sl: [x + Math.round(lean / 2) - 5, top + 10], sr: [x + Math.round(lean / 2) + 4, top + 10], len: 13, sleeve: wx.coat ? "4" : "D", skin: "s", flour: true, short: !!wx.hot };
}
function suMother(g, x, feet, p = {}) {
  const [P, H, V] = pen(g), { top, lean } = suHead(feet - 28, p), hx = x + lean, wx = p.wx || {};
  if (p.legs !== "sit") suLegs(g, x, feet - 10, feet, p, { ch: "L", skin: "s" });
  for (let y = top + 8; y <= feet - 10; y++) { const d = Math.round((lean * (feet - 10 - y)) / 10); H(x + d - (y < top + 10 ? 3 : 4), x + d + (y < top + 10 ? 2 : 3), y, y === feet - 10 ? "r" : "R"); }
  H(hx - 1, hx, top + 8, "s");
  if (wx.coat) suCoat(g, x - 5, x + 4, top + 9, feet - 7, "3");
  H(hx - 3, hx + 2, top - 1, "h"); H(hx - 4, hx + 3, top, "h");
  suFace(g, hx, top, p, false);
  H(hx - 4, hx + 3, top + 1, "h"); H(hx - 1 + (p.face || 0), hx + 3, top + 2, "h"); V(hx - 5, top + 1, top + 5, "h"); V(hx + 4, top + 1, top + 5, "h"); P(hx - 4, top + 2, "h");
  return { sl: [x + Math.round(lean / 2) - 4, top + 10], sr: [x + Math.round(lean / 2) + 3, top + 10], len: 13, sleeve: wx.coat ? "3" : "R", skin: "s", short: !!wx.hot };
}
function suFather(g, x, feet, p = {}) {
  const [P, H, V] = pen(g), { top, lean } = suHead(feet - 29, p), hx = x + lean, f = p.face || 0;
  if (p.legs !== "sit") suLegs(g, x, feet - 11, feet, p, { ch: "L", skin: "S" });
  for (let y = top + 8; y <= feet - 11; y++) {
    const d = Math.round((lean * (feet - 11 - y)) / 10), w = y < top + 10 ? 4 : 5;
    H(x + d - w, x + d + w - 1, y, "V"); P(x + d - 1, y, y < top + 13 ? "i" : "v"); P(x + d, y, y < top + 13 ? "i" : "V");
    if (y > top + 12 && y % 3 === 0) P(x + d, y, "n");
  }
  H(hx - 4, hx + 3, top, "K"); H(hx - 3, hx + 2, top - 1, "K");
  suFace(g, hx, top, p, true);
  H(hx - 4, hx + 3, top + 1, "K"); P(hx - 5, top + 2, "K"); P(hx + 4, top + 2, "K");
  // the beard round the chin, with a small mouth of its own
  V(hx - 5, top + 4, top + 5, "h"); V(hx + 4, top + 4, top + 5, "h");
  H(hx - 4, hx - 3, top + 5, "h"); H(hx + 2, hx + 3, top + 5, "h"); H(hx - 4, hx + 3, top + 6, "h"); H(hx - 3, hx + 2, top + 7, "h"); H(hx - 2, hx + 1, top + 8, "h");
  if (p.mouth === "o") { H(hx - 1 + f, hx + f, top + 6, "m"); H(hx - 1 + f, hx + f, top + 7, "m"); } else H(hx - 1 + f, hx + f, top + 6, "m");
  // glasses: two clear lenses in thin silver rims, the eyes seen through them; white with flour after the cloud
  for (const [x0, eye, out1] of [[hx - 3 + f, 1, -1], [hx + 1 + f, 0, 2]]) {
    H(x0, x0 + 1, top + 2, "X"); H(x0, x0 + 1, top + 5, "X"); P(x0 + out1, top + 3, "X"); P(x0 + out1, top + 4, "X");
    for (let y = 3; y <= 4; y++) {
      H(x0, x0 + 1, top + y, p.flour ? "W" : "i");
      if (!p.flour && (p.eyes !== "s" || y === 4)) { P(x0 + eye, top + y, "K"); if (p.eyes === "s") P(x0 + 1 - eye, top + y, "K"); }
    }
  }
  H(hx - 1 + f, hx + f, top + 3, "X");
  return { sl: [x + Math.round(lean / 2) - 5, top + 10], sr: [x + Math.round(lean / 2) + 4, top + 10], len: 14, sleeve: "V", skin: "S", short: !!(p.wx && p.wx.hot) || !!p.rolled };
}
function suDaughter(g, x, feet, p = {}) {
  const [P, H, V] = pen(g), { top, lean } = suHead(feet - 24, p), hx = x + lean, f = p.face || 0;
  if (p.legs !== "sit") suLegs(g, x, feet - 7, feet, p, { ch: "T", skin: "S" });
  for (let y = top + 8; y <= feet - 6; y++) {
    const d = Math.round((lean * (feet - 6 - y)) / 10), w = y < top + 13 ? 3 : y < feet - 9 ? 4 : 5;
    H(x + d - w, x + d + w - 1, y, "Y");
    if (y === feet - 6) H(x + d - w, x + d + w - 1, y, "I");
  }
  H(hx - 2, hx + 1, top + 8, "T"); H(hx - 3, hx - 3, top + 9, "T"); H(hx + 2, hx + 2, top + 9, "T");
  H(hx - 4, hx + 3, top, "h"); H(hx - 3, hx + 2, top - 1, "h");
  suFace(g, hx, top, p, true);
  H(hx - 4, hx + 3, top + 1, "h"); V(hx - 5, top + 1, top + 5, "h"); V(hx + 4, top + 1, top + 5, "h");
  // one long plait over the shoulder away from the way she looks: three wide, pinched at every third row, tied in red
  const side = f > 0 ? -1 : 1, px = hx + (side > 0 ? 4 : -5), braid = (y, a0, a1, c) => H(px + Math.min(a0 * side, a1 * side), px + Math.max(a0 * side, a1 * side), y, c);
  for (let k = 0; k < 12; k++) {
    const y = top + 6 + k;
    if (k % 3 === 2) braid(y, 1, 1, "h");
    else { braid(y, 0, 2, "h"); P(px + side * (k % 3 === 0 ? 0 : 1) + side * (k % 6 < 3 ? 0 : 1), y, "4"); }
  }
  braid(top + 18, 0, 2, "f"); braid(top + 19, 1, 1, "h");
  return { sl: [x + Math.round(lean / 2) - 4, top + 10], sr: [x + Math.round(lean / 2) + 3, top + 10], len: 12, sleeve: "T", skin: "S", short: !!(p.wx && p.wx.hot) };
}
// The boy's body as he sits, facing left (the head is drawn as always).
const SU_SIT = [
  ".....EEE...FFFF..",
  "....QEEEE..FFFFF.",
  "....QQ.EEE.FFFFF.",
  "...QQ...EEEFFFFF.",
  "...QQ....EEEFFFF.",
  "..QQ......EEEFFF.",
  "..QQ.......EEEEE.",
  ".BBB.......EEEEE.",
  "BBBB.......EEEEE.",
];
function suSon(g, x, feet, p = {}) {
  const [P, H, V] = pen(g), pj = !!p.pyjamas, sit = p.legs === "sit", { top, lean } = suHead(feet - (sit ? 16 : 19), p), hx = x + lean, wx = p.wx || {};
  const trousers = pj ? "1" : "E", shirt = pj ? "1" : "F", d = p.face || 1;
  if (sit) { // on the floor, seen from the side: the back upright, a knee raised under the chin, the shin down to a shoe
    const rows = (pj ? SU_SIT.map((r) => r.replace(/[EF]/g, "1").replace(/Q/g, "2").replace(/B/g, "S")) : SU_SIT);
    suPlace(g, rows, d < 0 ? x - 10 : x - 6, feet - 8, d > 0);
  } else {
    suLegs(g, x, feet - 6, feet, p, { ch: trousers, skin: "S", shoe: pj ? "S" : "B" });
    for (let y = top + 8; y <= feet - 6; y++) {
      const off = Math.round((lean * (feet - 6 - y)) / 8);
      H(x + off - 4, x + off + 3, y, y >= top + 11 ? trousers : shirt);
      if (pj && y % 3 === 0) H(x + off - 4, x + off + 3, y, "2");
      if (!pj && y < top + 11) { P(x + off - 3, y, "E"); P(x + off + 2, y, "E"); }
    }
    if (wx.coat) suCoat(g, x - 5, x + 4, top + 9, feet - 4, "2");
    else if (!pj) { P(x - 2, top + 11, "a"); P(x + 1, top + 11, "a"); }
  }
  H(hx - 3, hx + 2, top, "K");
  suFace(g, hx, top, p, true);
  // black curls, a bumpy head of them
  H(hx - 4, hx + 3, top, "K"); H(hx - 5, hx + 4, top + 1, "K");
  for (const k of [-4, -2, 0, 2]) { P(hx + k, top - 1, "K"); P(hx + k + 1, top - 1, "K"); if (k !== 0) P(hx + k, top - 2, "K"); }
  V(hx - 5, top + 2, top + 3, "K"); V(hx + 4, top + 2, top + 3, "K"); P(hx - 4, top + 2, "K");
  const sleeve = wx.coat && !sit ? "2" : shirt;
  if (sit) return { sl: [x - d * 3, top + 9], sr: [x - d * 3, top + 9], len: 12, sleeve, skin: "S", short: !!wx.hot };
  return { sl: [x + Math.round(lean / 2) - 4, top + 10], sr: [x + Math.round(lean / 2) + 3, top + 10], len: 12, sleeve, skin: "S", short: !!wx.hot };
}
// The grey cat: "sleep" curled up, "sit" (turned to face), "yawn".
const SU_CAT = {
  sleep: ["................", "..C...C.........", "..CC.CC.CCCCC...", "..CCCCCCCCCCCCC.", "..CkkCkkCCdCCdC.", "..CCPCCCCCCCCCCC", "..CCCCCCCCCCCCCd", "...CCCddddddddd."],
  sit: [".C....C.....", ".CC..CC.....", ".CCCCCC.....", ".CkCCkC.....", ".CCPPCC.....", "..CCCC......", "..CCCCCC....", ".CCCdCCCC...", ".CCCCCCCCd..", ".CC.CC.CCCdd"],
  yawn: [".CC..CC.....", ".CCCCCC.....", ".CqqCqq.....", ".CmmmmC.....", ".CmPPmC.....", "..CmmC......", "..CCCCCC....", ".CCCdCCCC...", ".CCCCCCCCd..", ".CC.CC.CCCdd"],
};
function suCat(g, x, feet, pose = "sit", flip = false) {
  const rows = SU_CAT[pose] || SU_CAT.sit;
  suPlace(g, rows, x - (rows[0].length >> 1), feet - rows.length + 1, flip);
}
const suPlace = (g, rows, x0, y0, flip) => {
  const w = rows[0].length;
  rows.forEach((row, y) => { for (let i = 0; i < w; i++) { const ch = row[flip ? w - 1 - i : i]; if (ch !== "." && g[y0 + y] && x0 + i >= 0 && x0 + i < g[0].length) g[y0 + y][x0 + i] = ch; } });
};
const SU_FIGS = { grandmother: suGrandmother, mother: suMother, father: suFather, daughter: suDaughter, son: suSon };

// An arm of one length from the shoulder to the hand, the elbow bent outward
// and down; two px thick, the hand 2 × 2. up: the sleeve pushed up.
function suArm(g, s, h, a, o = {}) {
  const [P, H] = pen(g), len = a.len, dx = h[0] - s[0], dy = h[1] - s[1], d = Math.min(len, Math.hypot(dx, dy)) || 1;
  const mx = s[0] + dx / 2, my = s[1] + dy / 2, bend = Math.sqrt(Math.max(0, (len / 2) ** 2 - (d / 2) ** 2)), n = Math.hypot(dx, dy) || 1;
  let ex = -dy / n, ey = dx / n;
  const side = o.side || 1, raised = dy < -Math.abs(dx);
  if (raised ? ex * side < 0 : ey * 1 + ex * side * 0.6 < 0) { ex = -ex; ey = -ey; }
  const straight = dy > 0 && Math.abs(dx) <= 3, b = straight ? 0 : bend * 0.8;
  const el = [Math.round(mx + ex * b), Math.round(my + ey * b)];
  const fore = a.short ? a.skin : a.sleeve;
  for (const [k, l] of [[0, 0], [1, 0], [0, 1]]) { line(g, s[0] + k, s[1] + l, el[0] + k, el[1] + l, a.sleeve); line(g, el[0] + k, el[1] + l, h[0] + k, h[1] + l, fore); }
  if (o.fist === false) return;
  H(h[0], h[0] + 1, h[1], a.skin); H(h[0], h[0] + 1, h[1] + 1, a.skin);
  if (a.flour) { P(h[0], h[1], "W"); P(h[0] + 1, h[1] + 1, "W"); }
}

// ---- things
const SU_BOWL = [
  ".nnnnnnnnnnnnnnnnnnnn.",
  "nnUUUUUUUUUUUUUUUUUUnn",
  "nnnUUUUUUUUUUUUUUUUnnn",
  "nnnnnnnnnnnnnnnnnnnnnn",
  ".NNNNNNNNNNNNNNNNNNUU.",
  "..NNNNNNNNNNNNNNNNUU..",
  "....NNNNNNNNNNNNUU....",
  ".......UUUUUUUU.......",
];
// Upside down on the table: nothing of its inside to be seen.
const SU_BOWL_DOWN = [
  ".......UUUUUUUU.......",
  "....NNNNNNNNNNNNUU....",
  "..NNNNNNNNNNNNNNNNUU..",
  "..NNNNNNNNNNNNNNNNUU..",
  ".NNNNNNNNNNNNNNNNNNUU.",
  ".UUUUUUUUUUUUUUUUUUUU.",
  "nNNNNNNNNNNNNNNNNNNNNn",
  "nnnnnnnnnnnnnnnnnnnnnn",
];
// The bowl with its far rim on row y, its middle at cx; fill 0 (empty) to 3 (full).
// The mixture stays inside the rim.
function suBowl(g, cx, y, fill) {
  const [P] = pen(g);
  suPlace(g, SU_BOWL, cx - 11, y);
  if (fill <= 0) return;
  const bits = ["O", "p", "j", "O", "p"];
  for (let row = fill > 1 ? 1 : 2; row <= 2; row++) for (let i = row; i < 22 - row; i++) {
    const x = cx - 11 + i;
    if (i === 1 && row === 1) continue;
    if (i === 20 && row === 1) continue;
    const k = (i * 7 + row * 5) % 11;
    P(x, y + row, k === 0 ? bits[(i + row) % bits.length] : fill > 2 && k === 5 ? "J" : "x");
  }
  if (fill > 2) for (const [dx, ch] of [[-6, "x"], [-5, "x"], [-4, "O"], [-1, "x"], [0, "x"], [1, "p"], [4, "x"], [5, "j"]]) P(cx + dx, y, ch);
}
// The same bowl upside down, its rim on the table; tilt lifts its right edge.
function suBowlDown(g, cx, tilt = 0) {
  SU_BOWL_DOWN.forEach((row, y) => { for (let i = 0; i < row.length; i++) if (row[i] !== ".") { const x = cx - 11 + i, yy = TOP - 8 + y - Math.round((tilt * i) / 21); if (g[yy]) g[yy][x] = row[i]; } });
}
// The white basin: n px of mixture, cloth 0 none, 1 laid on, 2 tied; knot: 0 none,
// 1 seen from the side (one ear), 2 both ears forward. (x, y) its middle and its foot.
const SU_BASIN = ["nnnnnnnnnnnn", "WWWWWWWWWWWn", ".WWWWWWWWWn.", ".WWWWWWWWWn.", "..WWWWWWWn..", "...ZZZZZZ..."];
function suBasin(g, x, y, o) {
  const [P, H] = pen(g);
  suPlace(g, SU_BASIN, x - 6, y - 5);
  if (!o.cloth) {
    if (o.fill > 0) H(x - 5, x + 4, y - 5, "x");
    if (o.fill > 1) { H(x - 4, x + 3, y - 6, "x"); P(x - 2, y - 6, "O"); P(x + 2, y - 5, "p"); }
    if (o.fill > 2) { H(x - 2, x + 1, y - 7, "x"); P(x, y - 6, "j"); P(x + 1, y - 7, "O"); }
    return;
  }
  H(x - 4, x + 3, y - 8, "i"); H(x - 6, x + 5, y - 7, "c"); H(x - 7, x + 6, y - 6, "i"); P(x - 7, y - 5, "i"); P(x + 6, y - 5, "i"); P(x - 7, y - 4, "c"); P(x + 6, y - 4, "c");
  if (o.cloth > 1) H(x - 6, x + 5, y - 4, "E"); // the string under the rim
  if (o.knot === 2) { // two ears, forward
    H(x - 1, x, y - 9, "c"); for (const [dx, d] of [[-2, -1], [1, 1]]) { P(x + dx, y - 9, "i"); P(x + dx + d, y - 10, "i"); P(x + dx + d * 2, y - 11, "i"); P(x + dx + d * 2, y - 10, "c"); P(x + dx + d, y - 9, "c"); }
  } else if (o.knot === 1) { H(x + 2, x + 3, y - 9, "c"); P(x + 3, y - 10, "i"); P(x + 4, y - 11, "i"); P(x + 4, y - 10, "c"); }
}
// A little dish with what is in it (colour), its foot on row y.
function suDish(g, x, y, ch, level = 2) {
  const [P, H] = pen(g);
  H(x - 4, x + 3, y - 1, "Z"); H(x - 3, x + 2, y, "X");
  if (level > 0) H(x - 3, x + 2, y - 2, ch);
  if (level > 1) { H(x - 2, x + 1, y - 3, ch); H(x - 1, x, y - 4, ch); P(x - 1, y - 2, ch === "O" ? "Y" : "p"); P(x + 1, y - 3, ch === "O" ? "Y" : "x"); }
}
function suSpoon(g, s) {
  const [P, H] = pen(g);
  line(g, s[0], s[1], s[2], s[3], "l"); line(g, s[0] + 1, s[1], s[2] + 1, s[3], "b");
  H(s[0] - 1, s[0] + 2, s[1], "b"); H(s[0] - 1, s[0] + 2, s[1] + 1, "b"); H(s[0], s[0] + 1, s[1] + 2, "t");
}
const suCoin = (g, x, y, glint) => { const [P, H] = pen(g); H(x - 1, x + 1, y, "Z"); H(x - 1, x + 1, y + 1, "X"); P(x - (glint ? 0 : 1), y, "W"); if (glint) P(x, y - 1, "W"); };
function suStool(g, x, y) { // the seat on row y
  const [, H, V] = pen(g);
  H(x - 6, x + 5, y, "l"); H(x - 6, x + 5, y + 1, "b");
  V(x - 5, y + 2, FLOOR, "t"); V(x + 4, y + 2, FLOOR, "t"); if (FLOOR - y > 6) H(x - 5, x + 4, y + 5, "t");
}
// A steam puff with its blue-grey edge, about 10 × 8 px on screen.
const SU_PUFF = ["..XX...", ".XWWX..", "XWWWWXX", "XWWWWWX", ".XXWWX.", "...XX.."];
// A small mouse, facing left.
const SU_MOUSE = ["......66....", ".....6PP6...", "...666666...", ".66k666666..", "P6666666666P", "..6..6..6.PP"];
// An open hand held up, n fingers raised (0–5): big enough to count.
function suFingers(g, x, y, n) {
  const [, H, V] = pen(g);
  H(x, x + 10, y, "S"); H(x, x + 10, y + 1, "S"); H(x + 1, x + 9, y + 2, "S");
  [5, 7, 7, 5].slice(0, Math.min(4, n)).forEach((h, k) => { V(x + k * 3, y - h, y - 1, "S"); V(x + k * 3 + 1, y - h, y - 1, "S"); });
  if (n > 4) { H(x + 11, x + 13, y + 1, "S"); H(x + 12, x + 13, y, "S"); H(x + 13, x + 14, y - 1, "S"); }
}
const SU_ART = Object.fromEntries(Object.entries(SU_FIGS).map(([name, fig]) => [name, {
  pal: SU_PAL,
  frames: ["st", "w1", "st", "w2"].map((legs) => { const g = grid(22, 36); fig(g, 11, 34, { legs }); return out(g); }),
}]));
SU_ART.cat = { pal: SU_PAL, frames: [SU_CAT.sit, SU_CAT.yawn] };
SU_ART.basin = { pal: SU_PAL, frames: [SU_BASIN] };
lazyArt(SU_ART);

// ---- the story (pure; the unit tests pin it down)
const suWeather = (ctx) => {
  const f = ctx.family, storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, snow = f === "snow", fog = f === "fog";
  const hot = ctx.temperature >= 25, cold = ctx.band === "freezing", wind = windOf(ctx);
  return { rain, storm, snow, fog, wind: wind >= 2 && !storm, hot, cold, frost: cold, lamp: lampsLit(ctx), coat: rain || storm || wind >= 2 || cold || ctx.band === "cold", phase: ctx.phase };
};
// The scenes of a part of the day, in their order (the first opens).
function sceneOf(ctx) {
  if (ctx.phase === "night") return smallHours(ctx) ? ["mouse"] : ["shelf", "wait"];
  if (ctx.phase === "dawn") return ["mouse"];
  if (ctx.phase === "morning") return ["mixture"];
  if (ctx.phase === "dusk") return ctx.lastPhase === "dusk" ? ["steam", "shelf", "wait"] : ["steam"];
  return ["stir", "coin", "basin"];
}
// The k-th sequence (from 0) of this part of the day. On a narrower card the
// shelf is not there: from dusk on the wait plays in every sequence.
function planOf(ctx, k = 0, mode = "wide") {
  const list = sceneOf(ctx);
  if (mode === "walk") return "walk";
  const scene = ctx.phase === "afternoon" || list.length > 3 ? (k === 0 ? list[0] : list[1 + ((k - 1) % (list.length - 1))]) : list[Math.min(k, list.length - 1)];
  return mode === "mid" && (scene === "steam" || scene === "shelf") ? "wait" : scene;
}
const SU_SECONDS = { mouse: 12, mixture: 28, stir: 38, coin: 24, basin: 26, steam: 22, shelf: 26, wait: 18 };
const secondsOf = (scene, mode, wx = {}) => (mode === "mid" && scene === "stir" ? 24 : scene === "shelf" && wx.snow ? 31 : SU_SECONDS[scene]);

// A value along [time, value] points: numbers and arrays of numbers slide.
function at(t, ...pts) {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const [t1, v1] = pts[i], [t0, v0] = pts[i - 1];
    if (t > t1) continue;
    const k = t1 === t0 ? 1 : (t - t0) / (t1 - t0);
    return Array.isArray(v0) ? v0.map((v, j) => Math.round(v + (v1[j] - v) * k)) : typeof v0 === "number" ? Math.round(v0 + (v1 - v0) * k) : k < 1 ? v0 : v1;
  }
  return pts[pts.length - 1][1];
}
const between = (t, a, b) => t >= a && t < b;
// How far round the bowl the spoon is (radians): it only ever grows, so it goes
// one way for everyone: clockwise seen from above, from the right to the front
// to the left to the back.
const spoonTurn = (t, from, to, turns = 1) => (Math.max(0, Math.min(1, (t - from) / (to - from))) * turns) * Math.PI * 2;
// The spoon in the bowl at cx: [foot x, foot y, top x, top y] for the angle.
const spoonAt = (cx, a, top = 17) => [Math.round(cx + 3 * Math.cos(a)), 29 + Math.round(Math.sin(a)), Math.round(cx + 4 * Math.cos(a)), top + Math.round(2 * Math.sin(a))];
const gripOf = (s, k) => [Math.round(s[2] + (s[0] - s[2]) * k), Math.round(s[3] + (s[1] - s[3]) * k)];
// Where a figure's shoulders are, for a pose (the same numbers the figure draws with).
function shoulders(who, pose) {
  const g = grid(8, 8);
  return SU_FIGS[who](g, pose.x, pose.feet, pose);
}
const person = (x, o = {}) => ({ x, feet: FLOOR, face: 0, eyes: "o", mouth: "n", legs: "st", lean: 0, dip: 0, tip: 0, l: null, r: null, ...o });
// A hand at rest at its side.
const restOf = (who, pose) => { const a = shoulders(who, pose); return { l: [a.sl[0] - 1, a.sl[1] + a.len - 2], r: [a.sr[0] + 1, a.sr[1] + a.len - 2] }; };
const lookAt = (from, to) => (to > from + 3 ? 1 : to < from - 3 ? -1 : 0);

// ---- the scenes: each gives the whole picture at time t (s). mode "wide" or "mid".
// The bowl stands at `bowl`; `L` and `R` are where one stands to stir it.
const PLACE = {
  wide: { father: 38, mother: 79, daughter: 93, grandmother: 24, son: 108, cat: 138, table: [31, 101], shelf: 137, pot: 11, bowl: 66, L: 52, R: 79, over: 60 },
  mid: { grandmother: 28, son: 59, cat: 81, table: [12, 74], bowl: 44, L: 28, R: 59, over: 38 },
};
const SU_STOOL = 10;
const family = (mode) => (mode === "mid" ? ["grandmother", "son"] : ["father", "mother", "daughter", "grandmother", "son"]);
function room(mode, people) {
  return { people, bowl: null, basin: null, spoon: null, dishes: [], bits: [], coin: null, stool: null, cat: { x: PLACE[mode].cat, pose: "sit" }, pot: { lid: 0, steam: 0 }, mouse: null, fingers: null, mist: 0, draw: 0, dim: 0, lamp: false, door: false, kids: {} };
}
const standing = (mode, over = {}) => Object.fromEntries(family(mode).map((n) => [n, person(PLACE[mode][n], over[n])]));

// A person on the way along [time, x] points: the legs go while the place changes.
function walkTo(p, t, ...pts) {
  p.x = at(t, ...pts);
  if (at(t + 0.15, ...pts) !== p.x) { p.legs = Math.floor(t * 5) % 2 ? "w1" : "w2"; p.face = at(t + 0.15, ...pts) > p.x ? 1 : -1; }
}
function sceneMouse(t, mode, wx, mem = {}) {
  const s = room(mode, {}), cx = PLACE[mode].bowl, pad = mem.pad || 0, end = PLACE[mode].table[0] + 4;
  const tilt = at(t, [1.5, 0], [2, 3], [2.6, 0], [3.8, 0], [4.3, 4], [4.9, 1], [5.4, 4], [8, 4], [8.6, 0]);
  s.bowl = { x: cx, kind: "down", tilt };
  s.cat = { x: PLACE[mode].cat, pose: "sleep" };
  s.dim = 0.2;
  if (t >= 5.2) {
    // out from under the bowl, a look at the cat, along the table, down its leg and away: behind the stove, or off the card
    const away = mode === "mid" ? -pad - 10 : 10;
    const x = at(t, [5.2, cx + 6], [6.2, cx + 14], [7.8, cx + 14], [9.9, end], [10.6, end], [11.9, away]);
    const y = at(t, [9.9, TOP], [10.6, FLOOR]);
    s.mouse = { x, y: y - (between(t, 7.8, 9.9) && Math.floor(t * 6) % 2 ? 1 : 0), flip: t < 7.8, a: 1, low: t >= 10.4 };
  }
  return s;
}

const DISH_X = { wide: { j: 46, p: 77, peel: 89, J: 97, 8: 36, egg: 41 }, mid: { j: 18, p: 24, peel: 68 } };
// The morning: raisins, breadcrumbs (a white cloud), the peel piece by piece.
function sceneMixture(t, mode, wx) {
  const wide = mode !== "mid", bx = PLACE[mode].bowl, D = DISH_X[mode];
  const P = standing(mode, wide ? { mother: { x: 34 }, daughter: { x: 49 }, father: { x: 66 }, son: { x: 81, feet: FLOOR - SU_STOOL }, grandmother: { x: 101 } } : { grandmother: { x: 27 }, son: { x: 59, feet: FLOOR - SU_STOOL } });
  const s = room(mode, P);
  s.stool = P.son.x;
  const fill = t < 5.4 ? 0 : t < 12.2 ? 1 : t < 20 ? 2 : 3;
  s.bowl = { x: bx, fill };
  const pour = wide ? "daughter" : "grandmother", flourer = wide ? "father" : "grandmother";
  // the raisins
  const rest = [D.j, TOP - 1], high = [bx - 9, 26];
  const dj = at(t, [2, rest], [3.6, high], [6.6, high], [8, rest]);
  const tipped = between(t, 4.6, 6.6);
  s.dishes.push({ x: dj[0], y: dj[1], ch: "j", level: t < 5.4 ? 2 : t < 6.2 ? 1 : 0, tip: tipped });
  if (between(t, 1, 8.6)) { const g = P[pour], grip = [dj[0] - 3, dj[1] - 1]; const hand = wide ? "r" : "l", r0 = restOf(pour, g)[hand]; g[hand] = at(t, [1, r0], [2, grip], [8, grip], [8.6, r0]); g.face = 1; }
  if (tipped) for (let k = 0; k < 5; k++) s.bits.push([bx - 7 + ((k * 3) % 6), 25 + ((k * 2 + Math.floor(t * 9)) % 6), "j"]);
  // the breadcrumbs, from above
  const crumbs = [D.p, TOP - 1], over = [bx + (wide ? 1 : -7), 28];
  const dc = at(t, [8.6, crumbs], [10.2, over], [12.8, over], [14.4, crumbs]);
  const falling = between(t, 10.4, 12.6);
  s.dishes.push({ x: dc[0], y: dc[1], ch: "p", level: t < 11.4 ? 2 : t < 12.4 ? 1 : 0, tip: falling });
  if (between(t, 8.2, 15)) {
    const g = P[flourer], r0 = restOf(flourer, g), k = (a, b) => at(t, [8.2, b], [8.6, a], [14.4, a], [15, b]);
    g.r = k([dc[0] + (wide ? 3 : -3), dc[1] - 1], r0.r);
    if (wide) g.l = k([dc[0] - 4, dc[1] - 1], r0.l);
  }
  if (falling) for (let k = 0; k < 7; k++) s.bits.push([dc[0] - 4 + ((k * 5) % 9), dc[1] - 2 + ((k * 3 + Math.floor(t * 10)) % 5), k % 2 ? "p" : "W"]);
  if (between(t, 11.2, 15)) s.cloud = { x: bx, y: 21, r: at(t, [11.2, 3], [12.2, 9], [14, 9], [15, 3]) };
  if (wide && t >= 11.8) P.father.flour = true;
  if (wide && between(t, 11.6, 14)) P.father.mouth = "o";
  // the peel: piece by piece; every third piece goes into the boy
  const peel = { x: at(t, [22.4, D.peel], [23.6, D.peel + (wide ? 5 : 4)]), y: TOP - 1 };
  s.dishes.push({ x: peel.x, y: peel.y, ch: "O", level: t < 19 ? 2 : 1 });
  const son = P.son, mouth = [son.x, son.feet - 19 + 7], drop = [bx + (wide ? 8 : 7), 26];
  if (between(t, 14.6, 23)) {
    const k = (t - 14.6) / 2, n = Math.floor(k), u = k - n, eat = n % 3 === 2, to = eat ? mouth : drop, from = [D.peel - 2, TOP - 5];
    const h = t < 22.6 ? at(u, [0, from], [0.2, from], [0.6, to], [0.75, to], [1, from]) : at(t, [22.6, from], [23, restOf("son", son).r]);
    son.r = h;
    if (u > 0.15 && u < 0.68 && t < 22.6) s.bits.push([h[0], h[1] - 1, "O", 2]);
    if (!eat && u >= 0.68 && u < 0.9 && t < 22.6) s.bits.push([drop[0], 27 + Math.round((u - 0.68) * 14), "O", 2]);
    son.face = eat && u > 0.35 && u < 0.85 ? 0 : -1;
    if (eat && u > 0.55 && u < 0.95) son.mouth = "o";
  }
  // the grandmother moves the dish a hand's width, looking the other way
  const gm = P.grandmother;
  if (!wide) walkTo(gm, t, [17, 27], [21.2, 75]);
  if (between(t, 21.6, 24.8)) {
    const grip = [peel.x + 3, peel.y - 1], r0 = restOf("grandmother", gm).l;
    gm.l = at(t, [21.6, r0], [22.4, grip], [23.6, grip], [24.8, r0]);
  }
  if (t >= 21.2) gm.face = 1;
  if (wide) { for (const k of ["J", "8"]) s.dishes.push({ x: D[k], y: TOP - 1, ch: k, level: 2 }); s.eggs = D.egg - 6; }
  for (const n of Object.keys(P)) if (!P[n].face && n !== pour) P[n].face = lookAt(P[n].x, bx);
  if (between(t, 23.6, 28)) son.mouth = "smile";
  return s;
}

// The heart: the spoon stands, they stir one after another, the boy's turn.
// The bowl does not move: each comes to it from the side, and takes the spoon
// out of the hand of the one before.
function sceneStir(t, mode, wx) {
  const wide = mode !== "mid", M = PLACE[mode], bx = M.bowl;
  const P = standing(mode), s = room(mode, P), son = P.son, gm = P.grandmother;
  const b = wide ? 22 : 6, first = wide ? "mother" : "grandmother", up = wide ? 20.4 : 4.4;
  s.bowl = { x: bx, fill: 3 };
  s.stool = M.R;
  s.cat = { x: M.cat, pose: "sit" };
  // where everybody is
  if (wide) {
    walkTo(P.father, t, [3.2, M.father], [4.8, M.L], [12, M.L], [13.6, M.father]);
    walkTo(P.mother, t, [18, M.R], [19.6, 96]);
    walkTo(P.daughter, t, [13.6, M.daughter], [16.4, M.L + 2], [24.4, M.L + 2], [26.6, 22]);
    walkTo(gm, t, [24.4, M.grandmother], [27.4, M.over]);
    walkTo(son, t, [18.6, M.son], [20.4, M.R]);
  } else walkTo(gm, t, [8.2, M.L], [9.8, M.over]);
  // the spoon leans towards whoever holds it
  // (it tips over only when the one before has let go)
  const toSon = [[b + 1.2, -4], [b + 1.8, 0], [b + 1.9, 0], [b + 2, 3]];
  const tiltAt = (u) => (wide ? at(u, [5, 4], [5.6, -4], [10.9, -4], [11.4, 0], [11.7, 0], [12.2, 4], [16.9, 4], [17.4, 0], [17.7, 0], [18.2, -4], ...toSon) : at(u, [b + 1.9, -4], [b + 2, 3]));
  const tilt = tiltAt(t);
  const sink = at(t, [0.6, -2], [2, 0]);
  const spoonOn = (a, lean = tilt) => { const sp = spoonAt(bx, a); return [sp[0], sp[1] + sink, sp[2] + lean, sp[3] + sink]; };
  let angle = -Math.PI / 2;
  const turns = wide ? [["father", 5], ["mother", 11], ["daughter", 17]] : [];
  for (const [who, from] of turns) if (between(t, from, from + 6)) angle = -Math.PI / 2 + spoonTurn(t, from + 0.6, from + 3.4);
  if (t >= b + 1) angle = -Math.PI / 2 + spoonTurn(t, b + 7, b + 10);
  const wishing = t >= b + 10.6;
  if (wishing) angle = -Math.PI / 2;
  const spoon = spoonOn(angle);
  // a hand on the spoon from `from` until the next has it, at `till`
  const hold = (who, side, from, till, k) => {
    if (!between(t, from, till + 0.4)) return;
    const g = P[who], r0 = restOf(who, g)[side], grip = gripOf(t < till ? spoon : spoonOn(angle, tiltAt(till)), k);
    g[side] = t < from + 0.6 ? at(t, [from, r0], [from + 0.6, grip]) : t < till ? grip : at(t, [till, grip], [till + 0.4, r0]);
    g.face = side === "r" ? 1 : -1;
  };
  hold(first, wide ? "l" : "r", 0, wide ? 2.6 : b + 1.9, wide ? 0.25 : 0.35);
  for (const [who, from] of turns) {
    const g = P[who], side = who === "mother" ? "l" : "r", till = who === "daughter" ? b + 1.9 : from + 6.7;
    hold(who, side, from, till, who === "daughter" ? 0.65 : 0.25);
    if (between(t, from + 0.6, from + 3.4)) g.lean = Math.round(Math.cos(angle));
    if (between(t, from + 3.5, from + 4.6)) { g.eyes = "s"; g.face = 0; }
    if (who === "daughter" && between(t, from, from + 5.5)) g.mouth = "flat";
    if (between(t, from, from + 6)) { s.turner = who; s.angle = angle; }
  }
  if (wide) P.father.rolled = t >= 4.2;
  // 3: the boy climbs on the stool and takes the spoon
  son.feet = at(t, [up, FLOOR], [up + 0.4, FLOOR - 5], [up + 0.8, FLOOR - 5], [up + 1.2, FLOOR - SU_STOOL]);
  if (between(t, up, up + 1.2)) son.legs = Math.floor(t * 5) % 2 ? "w1" : "st";
  if (t >= up + 1.2) son.face = -1;
  if (t >= b + 1) {
    const grip = gripOf(spoon, wide ? 0.55 : 0.6), under = [Math.max(grip[0] + 2, son.x - 9), grip[1] + 2];
    son.l = at(t, [b + 1, restOf("son", son).l], [b + 1.8, grip]);
    son.r = at(t, [b + 1, restOf("son", son).r], [b + 1.8, under]);
    s.angle = wishing ? Math.PI * 1.5 : angle; // gone round once and stood again: the same place on the circle
    s.turner = "son";
    // pulling, then the whole body against it
    if (between(t, b + 2, b + 3.4)) { son.lean = Math.floor(t * 4) % 2; son.mouth = "flat"; }
    if (between(t, b + 3.4, b + 6.6)) { son.lean = at(t, [b + 3.4, 0], [b + 4, -5]); son.dip = at(t, [b + 3.4, 0], [b + 4, 1]); son.legs = t > b + 3.8 ? "kick" : "st"; son.eyes = "s"; son.mouth = "flat"; s.lean = son.lean; }
    // 4: the grandmother's hands over his
    if (between(t, b + 6, b + 11)) {
      const over = [grip[0], grip[1] - 1], side = [over[0] - 3, over[1] + 2], r0 = restOf("grandmother", gm);
      const reach = (a, rest) => (t < b + 7 ? at(t, [b + 6, rest], [b + 7, a]) : t < b + 10.2 ? a : at(t, [b + 10.2, a], [b + 11, rest]));
      gm.r = reach(over, r0.r); gm.l = reach(side, r0.l);
      gm.lean = at(t, [b + 6, 0], [b + 7, 2], [b + 10.2, 2], [b + 11, 0]); gm.face = 1;
    }
    // 5: the wish: eyes screwed shut, everybody waits
    if (wishing) { son.eyes = "t"; son.mouth = "flat"; son.face = 0; son.dip = 1; s.wish = true; } // both hands stay on the spoon
    if (t >= b + 11) for (const n of Object.keys(P)) if (n !== "son" && P[n].legs === "st") P[n].face = lookAt(P[n].x, son.x);
  }
  if (t >= b + 12.6 && t < b + 15) s.cat.pose = "yawn";
  s.spoon = spoon;
  for (const n of Object.keys(P)) if (!P[n].face && n !== "son" && P[n].eyes === "o") P[n].face = lookAt(P[n].x, bx);
  return s;
}

// The coin: out of the apron pocket, rubbed, dropped in, pushed under.
function sceneCoin(t, mode, wx, mem = {}) {
  const wide = mode !== "mid", bx = PLACE[mode].bowl;
  const P = standing(mode, wide ? { mother: { x: 35 }, daughter: { x: 48 }, father: { x: 63 }, son: { x: PLACE.wide.R, feet: FLOOR - SU_STOOL }, grandmother: { x: 95 } } : { grandmother: { x: 27 }, son: { x: 59, feet: FLOOR - SU_STOOL } });
  const s = room(mode, P), son = P.son, gm = P.grandmother;
  s.stool = son.x;
  s.bowl = { x: bx, fill: 3 };
  let spoon = [bx - 5, 31, bx - 10, 19];
  // the hand that meets the boy's: the grandmother stands to one side of him
  const near = wide ? "l" : "r", gside = wide ? -1 : 1;
  const pocket = [gm.x + (wide ? -4 : 3), 36], chest = [gm.x + gside * 5, 29], give = wide ? [son.x + 7, 27] : [44, 26];
  const hold = wide ? [bx + 6, 25] : [bx + 3, 23]; // beside the father, never before his face
  s.coin = null;
  if (between(t, 1.6, 9.6)) {
    const h = at(t, [1.6, restOf("grandmother", gm)[near]], [2.6, pocket], [3.6, pocket], [4.6, chest], [8, chest], [9, give]);
    gm[near] = h;
    if (t >= 3.4) s.coin = [h[0], h[1] - 2];
    if (between(t, 5, 8)) { // rubbed bright with the other hand
      const other = near === "l" ? "r" : "l";
      gm[other] = [h[0] + (Math.floor(t * 7) % 2 ? 2 : -1) * gside, h[1] - 1];
      s.rub = true;
    }
    gm.face = between(t, 2.4, 3.8) ? 0 : gside;
  }
  const got = wide ? "r" : "l";
  if (between(t, 8.4, 9.6)) son[got] = at(t, [8.4, restOf("son", son)[got]], [9, give]);
  if (between(t, 9.6, 13.4)) son.l = at(t, [9.6, give], [10.8, hold], [12.8, hold], [13.4, restOf("son", son).l]);
  if (between(t, 9.6, 10.4) && wide) son.r = at(t, [9.6, give], [10.4, restOf("son", son).r]);
  if (between(t, 9.2, 12.6)) { const h = t < 9.6 ? son[got] : son.l; s.coin = [h[0], h[1] - 2]; }
  if (between(t, 8.4, 13.4)) son.face = t < 10 ? (wide ? 1 : -1) : -1;
  if (between(t, 9.6, 10.4)) gm[near] = at(t, [9.6, give], [10.4, restOf("grandmother", gm)[near]]);
  // from his fingers over the rim into the mixture
  const lies = [bx + 2, 29];
  if (t >= 12.6) s.coin = at(t, [12.6, [hold[0], hold[1] - 2]], [13.3, lies]);
  if (between(t, 13.3, 17)) s.glint = Math.floor(t * 3) % 2 === 0;
  // all bend over it
  if (between(t, 13.4, 16.6)) for (const n of Object.keys(P)) {
    const g = P[n], d = lookAt(g.x, lies[0]), k = at(t, [13.4, 0], [14, 1000], [16, 1000], [16.6, 0]) / 1000;
    g.lean = Math.round(d * (n === "son" ? 2 : 3) * k); g.dip = n === "daughter" ? 0 : Math.round(2 * k); g.face = d;
  }
  // pushed under with the spoon
  const pusher = wide ? "daughter" : "grandmother", w = P[pusher];
  if (between(t, 16.6, 21)) {
    const stand = [bx - 10, 19], top = at(t, [16.6, stand], [17.6, [bx - 7, 19]], [18.4, [bx - 4, 20]], [19.4, [bx - 4, 22]], [20.2, stand]);
    const foot = at(t, [16.6, [bx - 5, 31]], [17.6, [bx + 2, 29]], [18.4, [bx + 2, 30]], [19.4, [bx + 2, 32]], [20.2, [bx - 5, 31]]);
    spoon = [foot[0], foot[1], top[0], top[1]];
    const grip = gripOf(spoon, 0.45);
    w.r = t < 17.2 ? at(t, [16.6, restOf(pusher, w).r], [17.2, grip]) : t < 20.2 ? grip : at(t, [20.2, grip], [21, restOf(pusher, w).r]);
    w.lean = at(t, [16.6, 0], [17.4, 3], [20.2, 3], [21, 0]);
    w.face = 1;
  }
  // it sinks: down into the mixture, then nothing of it
  if (t >= 18.4) s.coin = t < 19.4 ? [lies[0], at(t, [18.4, lies[1]], [19.4, 30])] : null;
  if (t >= 18.9) s.sinking = true;
  if (t >= 19.4) s.sunk = true;
  // a finger on the outside of the bowl, where the coin is thought to be
  const pointer = mem.coins && wide ? "daughter" : "son", p = P[pointer];
  if (t >= 20.6) {
    const side = p.x < bx ? "r" : "l", spot = [p.x < bx ? bx - 8 : bx + 7, 33];
    p[side] = at(t, [20.6, restOf(pointer, p)[side]], [21.6, spot]);
    p.face = lookAt(p.x, bx);
    s.finger = pointer;
    if (t >= 21.6) s.point = [spot[0], spot[1]];
    p.dip = pointer === "son" ? 1 : 0; p.lean = side === "r" ? 1 : -1;
  }
  s.spoon = spoon;
  for (const n of Object.keys(P)) if (!P[n].face && P[n].eyes === "o") P[n].face = lookAt(P[n].x, bx);
  return s;
}

// The basin: spoon by spoon, the cloth and the knot, into the pot; the boy and the empty bowl.
function sceneBasin(t, mode, wx, mem = {}) {
  const wide = mode !== "mid", pad = mem.pad || 0;
  const P = standing(mode, wide ? { father: { x: 37 }, mother: { x: 57 }, daughter: { x: 93 }, grandmother: { x: 81 }, son: { x: 119 } } : { grandmother: { x: 39 }, son: { x: 68 } });
  const s = room(mode, P), son = P.son;
  const bowl0 = wide ? PLACE.wide.bowl : 26, basinX = wide ? 47 : 52;
  const spooner = wide ? "mother" : "grandmother", sp = P[spooner];
  s.pot = { lid: between(t, wide ? 17.6 : 99, 21) ? 1 : 0, steam: 0 };
  const fill = Math.max(0, 3 - Math.floor(Math.max(0, t - 1) / 2.2)), inBasin = Math.min(3, Math.floor(Math.max(0, t - 1.4) / 2.2));
  let basin = { x: basinX, y: TOP - 1, fill: inBasin, cloth: 0, knot: 0 };
  let bowl = { x: bowl0, fill };
  if (between(t, 1, 9.6)) {
    // spoon by spoon: low over the table, the hand under the chin
    const u = ((t - 1) / 2.2) % 1, side = wide ? 1 : -1;
    const from = [bowl0 - side * 6, 30], to = [basinX + side * 3, 30], mid = [Math.round((from[0] + to[0]) / 2), 28];
    const tip = at(u, [0, from], [0.2, from], [0.45, mid], [0.7, to], [0.85, to], [1, from]);
    const top = [tip[0] + (tip[0] > sp.x ? -4 : 4), tip[1] - 3];
    s.spoon = [tip[0], tip[1], top[0], top[1]];
    sp[top[0] >= sp.x ? "r" : "l"] = [top[0], top[1] + 1];
    sp.face = lookAt(sp.x, tip[0]) || 1;
    if (u > 0.15 && u < 0.85 && t < 9.2) s.bits.push([tip[0] - 1, tip[1], "x", 3]);
  }
  if (wide) {
    walkTo(P.mother, t, [9.6, 57], [11.8, 93]);
    walkTo(P.daughter, t, [10, 93], [11.8, 58]);
  }
  // the cloth and the string
  const tier = wide ? "father" : "grandmother", ti = P[tier];
  if (t >= 9.8) basin.cloth = t < 12.4 ? 1 : 2;
  if (between(t, 9.6, 15.4)) {
    const k = Math.floor(t * 4) % 2;
    ti.r = [basinX - 6 + (between(t, 11, 14.2) ? k : 0), 28];
    ti.l = wide ? [basinX - 9 - k, 31] : [basinX - 11, 30];
    ti.face = 1;
  }
  const lender = wide ? "daughter" : "son", le = P[lender];
  if (between(t, 12.2, 14.8)) {
    const side = le.x > basinX ? "l" : "r", spot = [basinX + (side === "l" ? 2 : -2), 27];
    le[side] = at(t, [12.2, restOf(lender, le)[side]], [13, spot], [14.2, spot], [14.8, restOf(lender, le)[side]]);
    le.face = lookAt(le.x, basinX);
    if (between(t, 13, 14.2)) s.knotFinger = lender;
  }
  if (t >= 14) basin.knot = 2;
  if (wide) {
    // the father carries the basin to the stove, lifts the lid, and in it goes
    const fa = P.father, pot = PLACE.wide.pot;
    if (t >= 15.4) {
      fa.x = at(t, [15.8, 37], [17.6, 22]);
      fa.legs = between(t, 15.8, 17.6) ? (Math.floor(t * 5) % 2 ? "w1" : "w2") : "st";
      fa.face = -1;
      const held = at(t, [15.4, [basinX, TOP - 1]], [16, [fa.x - 2, 33]], [17.6, [17, 30]], [18.4, [pot, 23]], [19.4, [pot, 23]], [20.4, [pot, 32]]);
      if (t < 20.4) {
        basin.x = t < 16 ? held[0] : t < 17.6 ? fa.x - 4 : held[0];
        basin.y = held[1];
        basin.carried = true;
        fa.l = [basin.x - 6, basin.y - 3];
        fa.r = t < 18.4 ? [basin.x + 4, basin.y - 2] : [basin.x + 5, basin.y - 4];
      } else basin = null;
      if (between(t, 20.4, 21)) { fa.l = [pot - 2, 24]; }
      if (t >= 17.6 && t < 21) s.potHand = true;
      if (t >= 21) { fa.x = at(t, [21, 22], [22, 24]); }
    }
    s.lidOff = between(t, 17.6, 21);
  } else if (t >= 15.8) {
    // the grandmother carries the basin off, past the card's edge
    const gm = P.grandmother;
    walkTo(gm, t, [17, 39], [21.4, -pad - 12]);
    gm.face = -1;
    basin.x = t < 17 ? at(t, [15.8, basinX], [17, 32]) : gm.x - 7;
    basin.y = at(t, [15.8, TOP - 1], [17, 33]);
    basin.carried = true;
    gm.l = [basin.x - 6, basin.y - 3];
    gm.r = [basin.x + (t < 17 ? 4 : 5), basin.y - 2];
    if (t >= 21.4) basin = null;
  }
  // the empty bowl goes to the boy, never by itself
  const lapX = wide ? 119 : 36;
  if (wide) s.cat.x = 143;
  if (t >= 9.6) bowl.fill = 0;
  if (wide) walkTo(P.grandmother, t, [15, 81], [15.8, bowl0], [18, 105]);
  if (wide && t >= 15.8) {
    const mo = P.grandmother; // she takes it up in both hands and carries it to him
    bowl = { x: at(t, [15.8, bowl0], [18, 105], [18.4, 105], [19.6, lapX - 2]), y: at(t, [18.4, TOP - 8], [19.6, 35]), fill: 0 };
    if (t < 19.8) { mo.l = [Math.min(mo.x + 6, bowl.x - 9), bowl.y + 3]; mo.r = [Math.min(mo.x + 12, bowl.x + 9), bowl.y + 3]; s.holdBowl = ["grandmother"]; }
    if (t >= 18) mo.face = 1;
  }
  // the boy goes to it, and sits down on the floor with it
  const t0 = wide ? 16 : 18.6, t1 = wide ? 17.4 : 20;
  if (t >= t0) {
    walkTo(son, t, [t0, son.x], [t1, lapX]);
    if (t >= t1) { son.face = -1; }
  }
  if (t >= (wide ? 18.4 : 20.6)) { son.legs = "sit"; son.front = true; son.face = -1; }
  if (wide && t >= 19.4) {
    son.l = [bowl.x - 6, Math.min(40, bowl.y + 4)];
    son.r = [bowl.x + 8, Math.min(40, bowl.y + 4)];
    (s.holdBowl = s.holdBowl || []).push("son");
  }
  if (!wide && t >= 20) {
    bowl = { x: at(t, [20, bowl0], [20.6, lapX - 3]), y: at(t, [20, TOP - 8], [20.6, 31], [21.2, 35]), fill: 0 };
    son.l = [bowl.x - 4, Math.min(40, bowl.y + 3)];
    son.r = [bowl.x + 8, Math.min(40, bowl.y + 3)];
    s.holdBowl = ["son"];
  }
  if (t >= 22) {
    // his head in the bowl: he bends down into it until only the curls show
    son.lean = at(t, [22, 0], [23.2, -3]);
    son.dip = at(t, [22, 0], [23.2, 4]);
    const cx = son.x + son.lean, rim = son.feet - 16 + son.dip + 3;
    bowl = { x: at(t, [22, wide ? lapX - 2 : lapX - 3], [23.2, cx]), y: at(t, [22, 35], [23.2, rim]), fill: 0 };
    son.l = [bowl.x - 7, bowl.y + 4]; son.r = [bowl.x + 8, bowl.y + 4];
    if (t >= 23.2) s.headInBowl = true;
  }
  s.basin = basin;
  s.bowl = bowl;
  for (const n of Object.keys(P)) if (!P[n].face && P[n].eyes === "o") P[n].face = lookAt(P[n].x, n === "son" ? basinX : basin ? basin.x : basinX);
  return s;
}

const SU_DRAWN = [28, 17, 4]; // the pudding on the pane: its middle and radius
// Dusk: the pot rattles, the daughter draws on the misted pane, the boy watches the pot.
function sceneSteam(t, mode) {
  const P = { daughter: person(40, { feet: FLOOR - SU_STOOL }), son: person(35, { legs: "sit", face: -1, front: true }) };
  const s = room(mode, P);
  const rattle = t % 3 < 0.8 && Math.floor(t * 8) % 2;
  s.pot = { lid: rattle ? 1 : 0, steam: 1 + (Math.floor(t * 4) % 6), rattle: !!rattle };
  s.mist = 1;
  s.stool = P.daughter.x;
  s.lamp = true;
  s.cat = { x: PLACE[mode].cat, pose: "sleep" };
  const son = P.son;
  son.lean = -1;
  son.l = [son.x + 5, FLOOR - 1]; son.r = [son.x + 5, FLOOR - 1]; // the hands on the floor beside him: the knee, shin and shoe stay free
  const d = P.daughter;
  d.face = -1;
  s.draw = Math.max(0, Math.min(1, (t - 3) / 10));
  const a = -Math.PI / 2 + s.draw * Math.PI * 2, [px, py, pr] = SU_DRAWN, tip = [Math.round(px + pr * Math.cos(a)), Math.round(py + pr * Math.sin(a))];
  if (between(t, 1.6, 15.5)) d.l = t < 3 ? at(t, [1.6, restOf("daughter", d).l], [3, tip]) : t < 13.4 ? tip : at(t, [14.2, tip], [15.5, restOf("daughter", d).l]);
  if (t >= 15.5) d.mouth = "smile";
  s.finger = "daughter";
  return s;
}

// Night: up on to the shelf, and five weeks to count.
function sceneShelf(t, mode, wx) {
  const P = { father: person(100), son: person(103, { front: true }) };
  const s = room(mode, P), fa = P.father, son = P.son;
  son.x = 109;
  s.cat = { x: 27, pose: "sit" };
  s.lamp = true;
  const from = [97, TOP - 1], shelf = [PLACE.wide.shelf, 11];
  let basin = { x: from[0], y: from[1], fill: 3, cloth: 2, knot: 1 };
  fa.x = at(t, [3.4, 88], [6, 132]);
  if (between(t, 3.4, 6)) fa.legs = Math.floor(t * 5) % 2 ? "w1" : "w2";
  fa.face = 1;
  if (t >= 1.6) {
    const p = at(t, [2.2, from], [3.4, [fa.x + 3, 32]]);
    if (t < 3.4) basin.x = p[0], basin.y = p[1];
    else if (t < 6) basin.x = fa.x + 3, basin.y = 32;
    else { const q = at(t, [6.4, [135, 32]], [8.6, [137, 11]], [9.4, shelf]); basin.x = q[0]; basin.y = q[1]; }
    if (t < 6) { fa.l = [basin.x - 7, basin.y - 3]; fa.r = [basin.x + 4, basin.y - 3]; }
    else if (t < 12.6) { fa.l = [basin.x - 6, basin.y]; fa.r = [basin.x + 4, basin.y]; }
  }
  fa.tip = t >= 6 ? at(t, [6, 0], [7, 2], [13, 2], [14, 0]) : 0;
  s.tiptoe = fa.tip > 0;
  if (between(t, 6, 12.6)) {
    const k = between(t, 10, 12.4) && Math.floor(t * 3) % 2 ? 1 : 0;
    fa.l = [basin.x - 6 + k, basin.y]; fa.r = [basin.x + 4 - k, basin.y + k];
  }
  if (t >= 11.2) basin.knot = 2;
  if (t >= 13) { fa.x = at(t, [13.6, 132], [15, 124]); fa.face = 1; if (between(t, 13.6, 15)) fa.legs = Math.floor(t * 5) % 2 ? "w1" : "w2"; if (t < 13.6) { const rest = restOf("father", fa); fa.l = at(t, [13, [basin.x - 6, basin.y]], [13.6, rest.l]); fa.r = at(t, [13, [basin.x + 4, basin.y]], [13.6, rest.r]); } }
  s.basin = basin;
  // five weeks, counted on his fingers
  const count = (from0) => Math.max(0, Math.min(5, Math.floor((t - from0) / 1.1) + 1));
  if (t >= 14) {
    const again = wx.snow && t >= 22;
    const n = again ? count(22.6) : count(15);
    const hand = [son.x - 18, 28];
    son.l = [hand[0] + 8, hand[1] + 2];
    s.fingers = { x: hand[0], y: hand[1], n };
    son.face = -1;
    if (between(t, 20.8, 21.8) || (wx.snow && t >= 28.4 && t < 29.4)) { son.face = -1; son.lean = -1; }
    if ((t >= 21.8 && !wx.snow) || (wx.snow && t >= 29.4)) { son.face = 1; son.lean = 2; s.looks = "basin"; }
    else s.looks = "hand";
  } else { son.face = 1; }
  return s;
}

// The pyjamas: he only smells; so does she.
function sceneWait(t, mode, wx, mem = {}) {
  const wide = mode !== "mid";
  const stoolX = wide ? 119 : 77, basin = wide ? { x: PLACE.wide.shelf, y: 11 } : { x: 62, y: TOP - 1 };
  const edge = wide ? [126, 14] : [70, 34];
  const P = { son: person(stoolX, { pyjamas: true, front: true }), grandmother: person(wide ? 104 : 14) };
  const s = room(mode, P), son = P.son, gm = P.grandmother;
  s.cat = { x: wide ? 27 : 38, pose: "sleep" };
  s.lamp = true;
  s.dim = 0.25;
  s.door = wide;
  s.stool = stoolX;
  s.basin = { ...basin, fill: 3, cloth: 2, knot: 2 };
  const start = wide ? 101 : SU_W.mid + (mem.pad || 0) + 8, stand = wide ? FLOOR - 12 : FLOOR - SU_STOOL;
  s.stoolY = wide ? 12 : SU_STOOL;
  son.x = at(t, [0.8, start], [3.4, stoolX], [13, stoolX], [15.6, wide ? 128 : start]);
  son.feet = at(t, [3.4, FLOOR], [4.2, FLOOR - 6], [5, stand], [11, stand], [11.8, FLOOR - 6], [12.6, FLOOR]);
  const walking = between(t, 0.8, 3.4) || between(t, 13, 15.6);
  son.legs = walking || between(t, 3.4, 5) || between(t, 11, 12.6) ? (Math.floor(t * 5) % 2 ? "w1" : "w2") : "st";
  son.face = between(t, 0.8, 3.4) ? (wide ? 1 : -1) : between(t, 13, 15.6) ? 1 : wide ? 1 : -1;
  if (between(t, 5, 11)) {
    const side = wide ? "r" : "l";
    son[side] = at(t, [5, restOf("son", son)[side]], [5.8, edge], [10.4, edge], [11, restOf("son", son)[side]]);
    if (between(t, 6, 10)) { son.eyes = "s"; son.dip = -1; son.lean = wide ? 2 : -2; s.smell = ["son"]; }
  }
  // the grandmother in the door; on a narrow card she comes in over its edge
  s.fade = wide ? { son: at(t, [0, 0], [0.8, 1]), grandmother: at(t, [6.8, 0], [7.8, 1]) } : null;
  if (!wide) walkTo(gm, t, [5.4, -(mem.pad || 0) - 10], [8.4, 14]);
  gm.face = 1;
  if (t >= 13) { gm.eyes = "s"; gm.dip = -1; gm.lean = 3; gm.face = 1; (s.smell = s.smell || []).push("grandmother"); }
  if (t >= 15.6) son.face = wide ? -1 : 1;
  return s;
}
const SU_SCENES = { mouse: sceneMouse, mixture: sceneMixture, stir: sceneStir, coin: sceneCoin, basin: sceneBasin, steam: sceneSteam, shelf: sceneShelf, wait: sceneWait };
// The picture of `scene` at t seconds. Pure.
function frameOf(scene, t, mode = "wide", wx = {}, mem = {}) {
  const s = SU_SCENES[scene](t, mode, wx, mem);
  for (const [n, p] of Object.entries(s.people)) {
    p.wx = { hot: wx.hot, cold: wx.cold }; // indoors: no coat
    const r = restOf(n, p);
    if (!p.l) p.l = r.l;
    if (!p.r) p.r = r.r;
    if (wx.snow && scene === "shelf" && n === "son") p.snowCount = true;
  }
  if (wx.lamp && scene !== "mouse") s.lamp = true;
  return s;
}

// ---- painting
const SU_SKY = { night: "#1c2744", dawn: "#e9ab8c", morning: "#a5d4f6", afternoon: "#bfe0f6", dusk: "#8a6c9e" };
const suCells = (w) => grid(w, SU_H);
// A narrow card's canvas is as wide as the card, so that whoever leaves goes
// past its edge: the whole stage moves in by `d` px at each side.
function suShift(s, d) {
  const x = (v) => v + d, pt = (p) => p && [p[0] + d, ...p.slice(1)];
  const out = { ...s, people: Object.fromEntries(Object.entries(s.people).map(([n, p]) => [n, { ...p, x: x(p.x), l: pt(p.l), r: pt(p.r) }])) };
  for (const k of ["bowl", "basin", "cat", "mouse", "cloud", "fingers"]) if (s[k]) out[k] = { ...s[k], x: x(s[k].x) };
  if (s.stool != null) out.stool = x(s.stool);
  if (s.eggs != null) out.eggs = x(s.eggs);
  if (s.spoon) out.spoon = [x(s.spoon[0]), s.spoon[1], x(s.spoon[2]), s.spoon[3]];
  out.dishes = s.dishes.map((i) => ({ ...i, x: x(i.x) }));
  out.bits = s.bits.map(pt);
  out.coin = pt(s.coin); out.point = pt(s.point);
  return out;
}
function suPut(c, layer, o = {}) {
  const w = layer[0].length, shade = o.shade || 0;
  c.globalAlpha = o.a == null ? 1 : o.a;
  const get = (x, y) => (layer[y] && layer[y][x]) || ".";
  for (let y = 0; y < SU_H; y++) for (let x = 0; x < w; x++) {
    let ch = get(x, y);
    if (ch === "." && o.ring !== false && (get(x - 1, y) !== "." || get(x + 1, y) !== "." || get(x, y - 1) !== "." || get(x, y + 1) !== ".")) ch = "o";
    if (ch === "." || (o.under && y >= TOP && x >= o.under[0] && x <= o.under[1]) || (o.cut && y >= o.cut[2] && x >= o.cut[0] && x <= o.cut[1])) continue;
    let v = SF.hex2rgb(SU_PAL[ch]);
    if (shade) v = v.map((k, i) => Math.round(k * (1 - shade) + [16, 20, 44][i] * shade));
    c.fillStyle = `rgb(${v.join()})`;
    c.fillRect(x, y, 1, 1);
  }
  c.globalAlpha = 1;
}
// The window over the stove: the weather outside, the steam inside.
function suWindow(c, s, wx, t) {
  const fill = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
  const x0 = 4, x1 = 38, y0 = 7, y1 = 30, w = x1 - x0, open = wx.hot && s.scene !== "steam", k = Math.floor(t * 6);
  const sky = wx.fog ? (wx.phase === "night" ? "#565d6e" : "#c3c8ce") : wx.storm ? "#3c4256" : wx.phase === "night" ? SU_SKY.night : wx.rain ? "#7d8a9c" : wx.snow ? "#7f8fac" : SU_SKY[wx.phase] || SU_SKY.afternoon;
  fill(x0 - 2, y0 - 2, w + 4, y1 - y0 + 4, "#3a2a20"); fill(x0 - 1, y0 - 1, w + 2, y1 - y0 + 2, "#f4ecdc");
  fill(x0, y0, w, y1 - y0, sky);
  if (wx.phase === "night" && !wx.fog && !wx.rain && !wx.snow) for (const [sx, sy] of [[4, 3], [13, 6], [24, 2], [30, 8]]) fill(x0 + sx, y0 + sy, 1, 1, "#e8ecff");
  if (wx.storm || wx.wind) { // a bare branch outside
    const bend = wx.storm ? [0, 3, -1, 4][k % 4] : Math.round(Math.sin(t * 2.4) * 2);
    for (const [ax, ay, bx, by] of [[34, 16, 24, 11], [24, 11, 14, 9 + bend], [14, 9 + bend, 6, 10 + bend], [24, 11, 20, 4 + bend], [14, 9 + bend, 10, 3 + bend]]) {
      const n = Math.max(Math.abs(bx - ax), Math.abs(by - ay), 1);
      for (let i = 0; i <= n; i++) fill(x0 + Math.round(ax + ((bx - ax) * i) / n), y0 + Math.round(ay + ((by - ay) * i) / n), 2, 2, "#171210");
    }
  }
  if (wx.rain) for (let i = 0; i < 16; i++) { const x = x0 + ((i * 13 + 3) % w), y = y0 + ((i * 7 + Math.floor(k / (1 + (i % 3)))) % (y1 - y0 - 4)); fill(x, y, 1, 4, "#d6ebff"); fill(x, y + 3, 2, 2, "#ffffff"); fill(x, y + 5, 2, 1, "#3f5f86"); }
  if (wx.snow) {
    for (let i = 0; i < 18; i++) fill(x0 + ((i * 13 + 2 + Math.floor((k + i) / 6) % 2) % (w - 1)), y0 + ((i * 5 + Math.floor(k / 3)) % (y1 - y0 - 4)), 2, 2, "#ffffff");
    fill(x0, y1 - 3, w, 3, "#ffffff"); for (let x = 2; x < w - 6; x += 10) fill(x0 + x, y1 - 4, 6, 1, "#ffffff");
    fill(x0, y1 - 1, w, 1, "#c3d0e6");
  }
  if (s.mist) { // misted over from the steam
    c.globalAlpha = 0.72; fill(x0, y0, w, y1 - y0, "#dde4ea"); c.globalAlpha = 1;
    // the pudding drawn with a finger: round, with what runs down over its top
    const n = Math.round(s.draw * 40), [px, py, pr] = SU_DRAWN;
    for (let i = 0; i <= n && s.draw > 0; i++) { const a = -Math.PI / 2 + (i / 40) * Math.PI * 2; fill(Math.round(px + pr * Math.cos(a)), Math.round(py + pr * Math.sin(a)), 2, 2, "#44597a"); }
    if (s.draw >= 1) for (const [dx, dy] of [[-4, -1], [-3, 0], [-2, 1], [-1, 0], [0, -1], [1, 0], [2, 1], [3, 0], [4, -1]]) fill(px + dx, py + dy - 1, 1, 1, "#44597a");
  }
  if (wx.frost) {
    for (let i = 0; i < 9; i++) for (let j = 0; j < 9 - i; j++) {
      const col = (i + j) % 3 === 2 ? "#a9cfe8" : "#f4fbff";
      for (const [fx, fy] of [[x0 + j, y0 + i], [x1 - 1 - j, y0 + i], [x0 + j, y1 - 1 - i], [x1 - 1 - j, y1 - 1 - i]]) {
        if ((fx - 10) ** 2 + (fy - y1) ** 2 < 64) continue; // melted in a round over the stove
        fill(fx, fy, 1, 1, col);
      }
    }
  }
  if (open) { // the left leaf stands open: the air outside, and the leaf swung in
    fill(x0, y0, 8, y1 - y0, wx.phase === "night" ? "#0b1020" : "#eaf7ff");
    fill(x0, y1 - 4, 8, 4, "#4f7a4a");
    fill(x0 + 8, y0 - 1, 1, y1 - y0 + 3, "#3a2a20"); fill(x0 + 9, y0 - 2, 4, y1 - y0 + 5, "#f4ecdc"); fill(x0 + 10, y0, 2, y1 - y0 + 1, "#bfe0f6"); fill(x0 + 13, y0 - 2, 1, y1 - y0 + 5, "#3a2a20");
  } else { fill(x0 + (w >> 1), y0, 2, y1 - y0, "#f4ecdc"); }
  fill(x0 - 3, y1 + 1, w + 6, 2, "#6e451d");
  if (wx.snow) { fill(x0 - 3, y1, w + 6, 2, "#ffffff"); fill(x0 - 3, y1 + 1, w + 6, 1, "#c3d0e6"); }
  if (wx.hot) { // a fly walking along the sill
    const fx = x0 + 14 + Math.round(9 + 9 * Math.sin(t * 0.7));
    fill(fx, y1 - 1, 3, 2, "#201810"); fill(fx - 1, y1 - 2, 2, 1, "#dfeaff"); fill(fx + 2, y1 - 2, 2, 1, "#dfeaff");
  }
}
// Paint the picture s of the stage into the 2d context c.
function paintRoom(c, scene, mode, wx, t, pad = 0) {
  const s = pad ? suShift(scene, pad) : scene, W = SU_W[mode] + 2 * pad, wide = mode === "wide", shade = s.dim || 0;
  const table_ = PLACE[mode].table.map((v) => v + pad);
  c.clearRect(0, 0, W, SU_H);
  const layer = (draw, o = {}) => { const g = suCells(W); draw(g, ...pen(g)); suPut(c, g, { shade, ...o }); };
  if (wide) {
    suWindow(c, s, wx, t);
    if (s.door) layer((g, P, H, V) => { for (let y = 12; y <= FLOOR; y++) H(96, 112, y, y === 12 ? "b" : "7"); V(96, 12, FLOOR, "b"); V(112, 12, FLOOR, "b"); });
    // the shelf, a jar at each end and the empty place in the middle
    layer((g, P, H, V) => {
      H(124, 149, 12, "l"); H(124, 149, 13, "b");
      for (const [x, d] of [[126, 1], [147, -1]]) { V(x, 14, 19, "t"); line(g, x, 19, x + d * 5, 14, "t"); }
      for (const [x, ch] of [[124, "j"], [145, "O"]]) { H(x + 1, x + 3, 6, "f"); H(x, x + 4, 7, "f"); for (let y = 8; y <= 11; y++) H(x + 1, x + 3, y, ch); P(x + 1, 9, "n"); }
    });
    // the stove and the tall pot
    layer((g, P, H) => { for (let y = 36; y <= FLOOR; y++) H(2, 21, y, y === 36 ? "9" : "7"); H(5, 18, 39, "9"); for (let y = 40; y <= 43; y++) H(6, 17, y, "K"); H(8, 10, 42, "O"); H(13, 14, 43, "O"); });
  }
  // the lamp: it hangs still
  const lx = (wide ? 64 : 45) + pad;
  if (s.lamp) { c.fillStyle = "rgba(255,200,90,0.16)"; for (const r of [15, 10]) for (let dy = -r; dy <= r; dy++) { const w = Math.round(Math.sqrt(r * r - dy * dy) * 1.5); c.fillRect(lx - w, 10 + dy, w * 2 + 1, 1); } }
  layer((g, P, H, V) => { V(lx, 0, 4, "k"); H(lx - 1, lx + 1, 5, "V"); H(lx - 2, lx + 2, 6, "V"); H(lx - 3, lx + 3, 7, "V"); H(lx - 4, lx + 4, 8, "v"); H(lx - 1, lx + 1, 9, s.lamp ? "a" : "g"); }, { shade: 0 });
  // the stool, behind whoever stands on it
  if (s.stool != null) layer((g) => suStool(g, s.stool, FLOOR - (s.stoolY || SU_STOOL) + 1));
  const table = () => layer((g, P, H, V) => {
    const [a, b] = table_;
    H(a, b, TOP, "l"); H(a, b, TOP + 1, "l"); for (let y = TOP + 2; y <= TOP + 4; y++) H(a + 1, b - 1, y, "b"); H(a + 1, b - 1, TOP + 3, "t");
    for (const x of [a + 2, b - 3]) for (let y = TOP + 5; y <= FLOOR; y++) H(x, x + 1, y, "t");
  });
  // people: those behind the table first
  const names = Object.keys(s.people).filter((n) => !(s.fade && s.fade[n] === 0));
  const anchors = {};
  const body = (n) => {
    const p = s.people[n], g = suCells(W);
    anchors[n] = SU_FIGS[n](g, p.x, p.feet, p);
    if (s.scene === "walk" && wx.snow) suSnowOn(g);
    suPut(c, g, { shade, a: s.fade && s.fade[n] != null ? s.fade[n] : 1 });
  };
  const arms = (n) => {
    const p = s.people[n], a = anchors[n], o = { a: s.fade && s.fade[n] != null ? s.fade[n] : 1, shade, under: p.front ? null : table_ }; // behind the table, an arm that hangs is hidden by it
    for (const [side, key, sh] of [[-1, "l", a.sl], [1, "r", a.sr]]) layer((g) => suArm(g, sh, p[key], a, { side, fist: !(s.fingers && n === "son" && key === "l") }), o);
  };
  const walking = (n) => (/^w/.test(s.people[n].legs) ? 0 : 1); // who is on the way passes behind who stands
  const back = names.filter((n) => !s.people[n].front).sort((a, b) => walking(a) - walking(b)), front = names.filter((n) => s.people[n].front);
  back.forEach(body);
  table();
  // what stands on the table
  layer((g, P, H) => {
    if (s.eggs != null) for (const dx of [0, 4]) { H(s.eggs + dx, s.eggs + dx + 1, TOP - 3, "A"); H(s.eggs + dx - 1, s.eggs + dx + 2, TOP - 2, "A"); H(s.eggs + dx, s.eggs + dx + 1, TOP - 1, "c"); }
    for (const d of s.dishes) if (d.y >= TOP - 1) suDish(g, d.x, d.y, d.ch, d.level);
  });
  const inPot = wide && s.basin && s.basin.y > 25 && s.basin.x < 18, carried = s.basin && s.basin.carried;
  if (s.basin && !inPot && !carried) layer((g) => suBasin(g, s.basin.x, s.basin.y, s.basin));
  // the mouse on the floor goes behind the stove
  const mouse = () => layer((g) => suPlace(g, SU_MOUSE, s.mouse.x - 6, s.mouse.y - 6, s.mouse.flip), { shade: 0 });
  if (s.mouse && s.mouse.low && wide) {
    mouse();
    layer((g, P, H) => { for (let y = 36; y <= FLOOR; y++) H(2, 21, y, y === 36 ? "9" : "7"); H(5, 18, 39, "9"); for (let y = 40; y <= 43; y++) H(6, 17, y, "K"); H(8, 10, 42, "O"); H(13, 14, 43, "O"); });
  }
  if (wide) {
    if (inPot) layer((g) => suBasin(g, s.basin.x, s.basin.y, s.basin));
    // the pot, in front of the basin that goes into it
    layer((g, P, H, V) => {
      for (let y = 27; y <= 35; y++) H(5, 17, y, y === 27 ? "9" : "H");
      V(7, 28, 34, "9"); P(4, 29, "H"); P(18, 29, "H");
      if (!s.lidOff) { const ly = 26 - (s.pot.lid ? 2 : 0); H(5, 17, ly, "9"); H(7, 15, ly - 1, "H"); H(10, 12, ly - 2, "7"); }
    });
    if (s.lidOff) layer((g, P, H) => { H(20, 30, 35, "9"); H(22, 28, 34, "H"); H(24, 26, 33, "7"); });
    if (s.pot.steam) {
      const k = s.pot.steam;
      layer((g) => { for (const [x, d] of [[2, 0], [11, 3]]) { const u = (k + d) % 6; suPlace(g, SU_PUFF, x + Math.floor(u / 2), 20 - u * 2); } }, { ring: false, shade: 0 });
    }
  }
  // arms and hands; then the bowl whole and in front of them all
  const over = [...back].sort((a, b) => (a === "grandmother" ? 1 : 0) - (b === "grandmother" ? 1 : 0));
  over.forEach(arms);
  const lap = s.bowl && s.bowl.y > 30 && s.people.son && s.people.son.front;
  if (s.bowl && !lap) {
    const b = s.bowl;
    if (b.kind === "down") layer((g) => suBowlDown(g, b.x, b.tilt));
    else layer((g) => suBowl(g, b.x, b.y || TOP - 8, b.fill));
  }
  if (carried && !inPot) layer((g) => suBasin(g, s.basin.x, s.basin.y, s.basin));
  layer((g) => {
    for (const d of s.dishes) if (d.y < TOP - 1) {
      suDish(g, d.x, d.y, d.ch, d.level);
      if (d.tip) for (let y = 0; y < 3; y++) if (g[d.y - 1 + y]) g[d.y - 1 + y][d.x + 3] = "Z";
    }
  });
  // the spoon's end is down in the bowl, behind its near rim
  const rim = s.bowl && !lap && s.scene !== "basin" ? [s.bowl.x - 11, s.bowl.x + 10, TOP - 5] : null;
  if (s.spoon) layer((g) => suSpoon(g, s.spoon), { cut: rim });
  // the hands again, over what they hold
  for (const n of over) {
    const p = s.people[n], a = anchors[n];
    if (s.spoon || s.basin || s.dishes.length || s.holdBowl) layer((g, P, H) => {
      for (const h of [p.l, p.r]) {
        const held = (s.holdBowl && s.holdBowl.includes(n)) || (s.spoon && suNear(h, s.spoon)) || s.dishes.some((d) => Math.abs(h[0] - d.x) < 3 && Math.abs(h[1] - d.y) < 3) || (s.basin && Math.abs(h[0] - s.basin.x) < 10 && Math.abs(h[1] - s.basin.y + 3) < 5);
        if (held) { H(h[0], h[0] + 1, h[1], a.skin); H(h[0], h[0] + 1, h[1] + 1, a.skin); }
      }
    }, { a: s.fade && s.fade[n] != null ? s.fade[n] : 1 });
  }
  // who is in front of the table: the boy on the floor, or in his pyjamas
  front.forEach(body);
  if (lap) layer((g) => suBowl(g, s.bowl.x, s.bowl.y, s.bowl.fill));
  front.forEach(arms);
  if (s.fingers) layer((g) => suFingers(g, s.fingers.x, s.fingers.y, s.fingers.n));
  // loose things: what falls, the coin, the mouse
  if (s.bits.length) layer((g, P, H) => { for (const [x, y, ch, n = 1] of s.bits) for (let j = 0; j < n; j++) H(x, x + n - 1, y + j, ch); }, { ring: false });
  if (s.coin) layer((g, P, H) => {
    if (!s.sinking) suCoin(g, s.coin[0], s.coin[1], s.glint || s.rub);
    else P(s.coin[0], s.coin[1], "Z"); // only an edge of it left above the mixture
  }, { ring: !s.sinking && s.coin[1] < TOP - 8 });
  if (s.point) layer((g, P, H) => { H(s.point[0], s.point[0] + 1, s.point[1], "S"); H(s.point[0], s.point[0] + 1, s.point[1] + 1, "S"); });
  if (s.cloud) { // the white cloud of crumbs
    const { x, y, r } = s.cloud;
    layer((g, P, H) => {
      for (const [dx, dy, k] of [[0, 0, 1], [-0.9, 0.2, 0.7], [0.9, 0.1, 0.7], [-0.3, -0.6, 0.6], [0.5, -0.5, 0.55]]) {
        const rr = Math.max(1, Math.round(r * k * 0.7));
        for (let j = -rr; j <= rr; j++) { const w = Math.round(Math.sqrt(rr * rr - j * j)); H(Math.round(x + dx * r) - w, Math.round(x + dx * r) + w, Math.round(y + dy * r) + j, "W"); }
      }
    }, { a: 0.85, ring: true });
  }
  if (s.cat) layer((g) => suCat(g, s.cat.x, FLOOR, s.cat.pose));
  if (s.mouse && !s.mouse.low) mouse();
  if (s.mouse && s.mouse.low && !wide) mouse();
  if (s.smell) { // what comes off the pudding, to each nose
    const k = Math.floor(t * 4) % 4;
    layer((g, P, H) => {
      for (const n of s.smell) {
        const p = s.people[n], nose = [p.x + p.lean + (s.basin.x > p.x ? 6 : -7), p.feet - (n === "son" ? 14 : 22)];
        for (let i = 0; i < 4; i++) { const u = (i * 4 + k) / 16, x = Math.round(s.basin.x + (nose[0] - s.basin.x) * u), y = Math.round(s.basin.y - 8 + (nose[1] - s.basin.y + 8) * u + (i % 2 ? 2 : -1)); H(x, x + 1, y, "J"); H(x + 1, x + 2, y + 1, "J"); }
      }
    }, { ring: false, shade: 0 });
  }
}
const suNear = (h, s) => { const x = h[0] + 0.5, y = h[1] + 0.5, [ax, ay, bx, by] = s, dx = bx - ax, dy = by - ay, k = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - ax - k * dx, y - ay - k * dy) <= 2.5; };
// Snow lying on whoever is out of doors: the top px of every column.
function suSnowOn(g) {
  for (let x = 0; x < g[0].length; x++) for (let y = 0; y < g.length; y++) if (g[y][x] !== ".") { if (y < 30) { g[y][x] = "i"; if (g[y + 1][x] !== ".") g[y + 1][x] = "W"; } break; }
}
// Along the bottom of the screen: the grandmother with the bowl, the boy behind with the spoon.
function walkFrame(t, wx) {
  const legs = Math.floor(t * 4) % 2 ? "w1" : "w2";
  const P = { grandmother: person(31, { face: 1, legs, wx }), son: person(12, { face: 1, legs: legs === "w1" ? "w2" : "w1", wx }) };
  const s = room("mid", P);
  s.scene = "walk";
  s.cat = null;
  const gm = P.grandmother, son = P.son;
  s.bowl = { x: 32, y: 31, fill: 3 };
  gm.l = [20, 34]; gm.r = [43, 34];
  s.spoon = [6, 17, 20, 34];
  son.r = [15, 30]; son.l = [son.x - 6, son.feet - 4];
  if (wx.cold) s.breath = [[38, 23], [19, 30]];
  return s;
}
function paintWalk(c, t, wx) {
  const s = walkFrame(t, wx);
  c.clearRect(0, 0, SU_W.walk, SU_H);
  const anchors = {};
  const put = (draw, o) => { const g = grid(SU_W.walk, SU_H); draw(g); suPut(c, g, o || {}); };
  for (const n of ["son", "grandmother"]) { const p = s.people[n]; put((g) => { anchors[n] = SU_FIGS[n](g, p.x, p.feet, p); if (wx.snow) suSnowOn(g); }); }
  put((g) => suSpoon(g, s.spoon));
  put((g) => suArm(g, anchors.son.sr, s.people.son.r, anchors.son, { side: 1 }));
  put((g) => suArm(g, anchors.son.sl, s.people.son.l, anchors.son, { side: -1 }));
  put((g) => suArm(g, anchors.grandmother.sl, s.people.grandmother.l, anchors.grandmother, { side: -1 }));
  put((g) => suArm(g, anchors.grandmother.sr, s.people.grandmother.r, anchors.grandmother, { side: 1 }));
  put((g) => suBowl(g, s.bowl.x, s.bowl.y, 3));
  put((g) => { const [, H] = pen(g); for (const h of [s.people.grandmother.l, s.people.grandmother.r]) { H(h[0], h[0] + 1, h[1], "s"); H(h[0], h[0] + 1, h[1] + 1, "s"); } });
  if (s.breath && Math.floor(t * 2) % 3 !== 2) put((g) => { for (const [x, y] of s.breath) suPlace(g, SU_PUFF, x, y - (Math.floor(t * 4) % 2)); }, { ring: false });
  return s;
}

// ---- the stage on a card, or along the bottom of the screen
const suPad = (cardWidth) => Math.max(0, Math.floor((Math.min(300, cardWidth) / 2 - SU_W.mid) / 2));
function suPick(run) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 2 * SU_H + 4);
  for (const [mode, w] of [["wide", 2 * SU_W.wide], ["mid", 2 * SU_W.mid]]) {
    const list = blankFirst(upperCards(cards, w, 0.9), { w, up: 2 * SU_H });
    if (list.length) return { mode, el: list[0].el, pad: mode === "mid" ? suPad(list[0].el.getBoundingClientRect().width) : 0 };
  }
  return { mode: "walk", el: null, pad: 0 };
}
const suCanvas = (w) => {
  const cv = document.createElement("canvas");
  cv.width = w; cv.height = SU_H;
  cv.style.cssText = `display:block;width:${2 * w}px;height:${2 * SU_H}px;image-rendering:pixelated`;
  return cv;
};
const canvasIn = (parent, w) => {
  let cv = parent.querySelector("canvas");
  if (!cv || cv.width !== w) { parent.textContent = ""; cv = suCanvas(w); parent.appendChild(cv); }
  return cv;
};
// What the canvas says it shows, for the tests.
function saysOf(s, mode, wx, t) {
  const P = s.people;
  return {
    su: "kitchen", mode, scene: s.scene, t: t.toFixed(1),
    who: Object.keys(P).filter((n) => !(s.fade && s.fade[n] === 0)).join(" "),
    bowl: s.bowl ? (s.bowl.kind || "up") : "", fill: s.bowl && s.bowl.fill != null ? s.bowl.fill : "", turner: s.turner || "", angle: s.angle == null ? "" : s.angle.toFixed(2),
    eyes: Object.entries(P).filter(([, p]) => p.eyes !== "o").map(([n, p]) => `${n}:${p.eyes}`).join(" "),
    stool: P.son && P.son.feet < FLOOR ? 1 : 0, lean: P.son ? P.son.lean : 0, wish: s.wish ? 1 : 0, cat: s.cat ? s.cat.pose : "",
    coin: s.coin ? s.coin.join() : "", finger: s.finger || "", cloud: s.cloud ? 1 : 0, flour: P.father && P.father.flour ? 1 : 0,
    basin: s.basin ? `${s.basin.x},${s.basin.y}` : "", knot: s.basin ? s.basin.knot : "", head: s.headInBowl ? 1 : 0, draw: s.draw ? s.draw.toFixed(1) : "", mist: s.mist || 0,
    fingers: s.fingers ? s.fingers.n : "", smell: (s.smell || []).join(" "), mouse: s.mouse ? 1 : 0, lamp: s.lamp ? 1 : 0, window: mode === "wide" ? (wx.hot && s.scene !== "steam" ? "open" : "shut") : "",
    wx: Object.keys(wx).filter((k) => wx[k] === true).join(" "),
  };
}
// Draw the stage as it is now; R.was fades out over it for a moment.
function suShow(run) {
  const R = run.su;
  if (!R.scene) return;
  const targets = R.d ? boxesOf(R.d).map((b) => b.el) : [];
  for (const el of targets) {
    const w = SU_W[R.mode] + 2 * R.pad, cv = canvasIn(el, w), c = cv.getContext("2d");
    const s = frameOf(R.scene, R.t, R.mode, R.wx, R.mem);
    s.scene = R.scene;
    const k = R.was ? Math.min(1, R.t / 0.8) : 1;
    if (k < 1) { // a cross-fade: what both pictures share stays solid
      const next = suCanvas(w);
      paintRoom(next.getContext("2d"), s, R.mode, R.wx, R.t, R.pad);
      c.clearRect(0, 0, cv.width, cv.height);
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = 1 - k; c.drawImage(R.was, 0, 0);
      c.globalAlpha = k; c.drawImage(next, 0, 0);
      c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
    } else paintRoom(c, s, R.mode, R.wx, R.t, R.pad);
    Object.assign(cv.dataset, saysOf(s, R.mode, R.wx, R.t));
    R.last = cv;
  }
}
function suStage(run, at0) {
  const R = run.su;
  if (R.d && !R.d.dead) return;
  R.d = run.decorate({
    id: "su-kitchen", zone: "centre-top", at: 0.5, w: 2 * (SU_W[R.mode] + 2 * R.pad), h: 2 * SU_H, inset: 0, sink: 2, data: { el: at0.el },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) { canvasIn(box.el, SU_W[R.mode] + 2 * R.pad); suShow(run); },
    grow: (box) => fadeIn(box, 700),
  });
}
// No card for the kitchen: the two go along the bottom of the screen.
async function suWalk(run, wx) {
  const el = document.createElement("div"), cv = suCanvas(SU_W.walk), w = 2 * SU_W.walk;
  el.dataset.sfActor = "kitchen-walk";
  el.dataset.sfFixed = "1";
  el.style.cssText = `position:fixed;left:0;bottom:0;width:${w}px;height:${2 * SU_H}px;pointer-events:none;transform:translate(${-w}px,0px)`;
  el.appendChild(cv);
  run.stage.appendChild(el);
  const ms = Math.round(Math.min(18000, ((innerWidth + w) / 45) * 1000));
  let done = false;
  run.move(el, [{ transform: `translate(${-w}px, 0px)` }, { transform: `translate(${innerWidth}px, 0px)` }], ms, "linear").then(() => { done = true; }, () => { done = true; });
  for (let t = 0; !done; t += 0.125) {
    paintWalk(cv.getContext("2d"), t, wx);
    Object.assign(cv.dataset, { su: "kitchen", mode: "walk", scene: "walk", wx: Object.keys(wx).filter((k) => wx[k] === true).join(" ") });
    if (!(await run.sleep(125))) return;
  }
  el.remove();
}

// ---- one sequence
async function stirUp(run, ctx) {
  if (!(await run.settle(1500))) return;
  const R = run.su || (run.su = { d: null, scene: null, mode: null, was: null, last: null });
  if (!R.mode) { const found = suPick(run); R.mode = found.mode; R.el = found.el; R.pad = found.pad; }
  const wx = suWeather(ctx);
  if (R.mode === "walk") { await suWalk(run, wx); await run.sleep(800); return; }
  const D = diaryOf(run, "stirUp"), key = `n${cell(ctx)}`, k = D.st[key] || 0;
  const scene = planOf(ctx, k, R.mode);
  diaryMark(D, key, k + 1);
  R.mem = { coins: D.st.coins || 0, pad: R.pad };
  if (scene === "coin") diaryMark(D, "coins", (D.st.coins || 0) + 1);
  let was = null;
  if (R.last) { was = suCanvas(SU_W[R.mode] + 2 * R.pad); was.getContext("2d").drawImage(R.last, 0, 0); }
  Object.assign(R, { scene, t: 0, wx, was });
  suStage(run, { el: R.el });
  if (!R.d || R.d.dead) return;
  const total = secondsOf(scene, R.mode, wx);
  for (let t = 0; t < total; t += 0.125) {
    R.t = t;
    suShow(run);
    if (!(await run.sleep(125))) return;
  }
}

defineSeason({
  id: "stir-up-sunday-gb",
  name: "Stir-up Sunday",
  since: "0.3.4",
  version: 2,
  cultures: ["uk"],
  date: DATE.weekdayOnOrAfter(11, 20, 0),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: stirUp,
  art: SU_ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    decor: { name: "the kitchen with the pudding bowl", id: "su-kitchen", min: 1 },
  },
  internals: {
    SU_ART, SU_PAL, SU_W, SU_H, FLOOR, TOP, PLACE, sceneOf, planOf, frameOf, walkFrame, paintRoom, paintWalk, shoulders, secondsOf, suWeather, spoonTurn, spoonAt, saysOf,
    suGrandmother, suMother, suFather, suDaughter, suSon, suCat,
  },
});

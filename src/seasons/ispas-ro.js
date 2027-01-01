// ispas-ro: Înălțarea Domnului (Ispas), the Thursday 39 days after Orthodox Easter (the house is quiet in the small hours and at night with a cat on the step; at dawn branches go up by the door and lovage on the sill; in the morning eggs are dyed red and a child carries them to two neighbours' gates; in the afternoon the round and a greeting take turns; at dusk two old neighbours greet)
//
// A feast of the Lord and a day of the dead, drawn in the careful version:
// red eggs given away and walnut leaves at the belt. The Ascension is never
// shown; no church, priest, grave, candle, monument or soldier. The eggs are
// not knocked: that belongs to Easter. Who carries the eggs and the cat are
// the show's own. No umbrellas: hands are busy, people wear hoods.

// ---- art
const IS_PAL = {
  ...PAL, H: "#7a3b50", V: "#455a7c", B: "#eee6d2", Q: "#8fa382", K: "#3a3044", A: "#c9a86a", D: "#30323f", J: "#6a5a4a",
  C: "#2d2a33", U: "#3f78b8", T: "#3b4766", a: "#6a4426", G: "#c6c3bb", z: "#3a2412", m: "#a8574c", R: "#c8452f", j: "#46674c",
  e: "#2f6b2c", i: "#63b044", E: "#9bd06a", P: "#f1ece0", p: "#cbc3b0", t: "#a4502f", h: "#7d3a24", F: "#8a5a32", f: "#b98a4c",
  Y: "#ffd76a", S: "#d8a628", v: "#9fc4e4", M: "#4a4d58", N: "#73798a", x: "#b8702a", q: "#e7b456", I: "#f7d98a", c: "#b78a55", g: "#d7e3f1",
};
const FW = 30, FH = 28, CX = 14, GROUND = FH - 1;
// A pose: [name, legs (-1 standing), a grown-up's hands, a child's hands,
// extra]; hands are [near, far], each [px from the body's middle (forward),
// px above the ground]. extra.elb: an elbow of its own [near, far].
const POSES = [
  ["w0", 0], ["w1", 1], ["w2", 2], ["w3", 3], ["stand", -1],
  // an armful or a basket on the arm
  ["arm", -1, [[5, 12], null], [[7, 9], null]], ["a0", 0, [[5, 12], null], [[7, 9], null]], ["a1", 2, [[5, 12], null], [[7, 9], null]],
  // the basket held at its rim in both hands
  ["both", -1, null, [[15, 7], [1, 7]]], ["b0", 0, null, [[15, 7], [1, 7]]], ["b1", 2, null, [[15, 7], [1, 7]]],
  ["reach", -1, null, [[10, 11], [8, 11]]], ["offer", -1, null, [[13, 12], [11, 12]], { elb: [[5, 8], [3, 8]] }],
  ["crumb", -1, null, [[13, 10], [11, 10]], { elb: [[5, 8], [3, 8]] }],
  ["take", -1, [[14, 12], [12, 12]]], ["recv", -1, [[14, 10], [7, 12]]], ["bow", -1, [[10, 10], [8, 10]], null, { hd: [2, 2], eye: "down" }],
  // walking away with an egg and a piece of bread
  ["keep", -1, [[9, 10], [-5, 12]]], ["hw0", 0, [[9, 10], [-5, 12]]], ["hw1", 2, [[9, 10], [-5, 12]]],
  // a hand laid on a child's hair, from above
  ["bless", -1, [[15, 18], [-6, 12]], null, { elb: [[8, 21], null] }],
  ["extend", -1, [[9, 12], null], [[10, 11], null]], ["tuck", -1, [[-4, 10], [9, 11]], [[-3, 7], [7, 9]]],
  ["sill", -1, [[9, 13], null]], ["fix", -1, [[9, 19], [9, 11]]],
  ["dip", -1, [[12, 10], null]], ["lift", -1, [[11, 14], null]], ["lay", -1, [[10, 13], null]], ["pick", -1, [[12, 11], [10, 10]]],
  ["lidDip", -1, [[12, 10], [11, 15]]], ["lidLift", -1, [[11, 14], [11, 15]]], ["lidPick", -1, [[12, 11], [11, 15]]], ["lidLay", -1, [[10, 13], [11, 15]]],
  // the egg at the hip, the other arm hanging
  ["home", -1, [[2, 8], [-5, 12]]], ["ho0", 0, [[2, 8], [-5, 12]]], ["ho1", 2, [[2, 8], [-5, 12]]],
  // the greeting: a hand on one's own chest and a bow, or the hat lifted
  ["hail", -1, [[2, 13], null], null, { hd: [1, 1], eye: "down", elb: [[5, 10], null] }],
  ["hat", -1, [[6, 24], null], null, { hd: [0, 1], hat: true, elb: [[7, 12], null] }],
  ["nodded", -1, null, [[7, 9], null], { hd: [1, 2], eye: "down" }],
];
const POSE = Object.fromEntries(POSES.map((p, i) => [p[0], i]));
const STRIDE = [[[-3, -1], [2, 1]], [[-1, -1], [1, 1]], [[2, 1], [-3, -1]], [[0, -1], [1, 1]]];
const isKid = (who) => who === "kid";
const handSpec = (who, pose, far) => {
  const kid = isKid(who), pair = POSES[POSE[pose]][kid ? 3 : 2];
  const own = pair && pair[far ? 1 : 0];
  return own || (kid ? [far ? -3 : 2, 5] : [far ? -3 : 2, 8]);
};
// One arm of a pose, as [x, height] points: shoulder, elbow (null: the arm
// hangs straight down) and hand. No hand is ever raised on a straight arm.
function armOf(who, name, far) {
  const kid = isKid(who), o = POSES[POSE[name]][4] || {}, hand = handSpec(who, name, far);
  const sh = [far ? -2 : 1, GROUND - (kid ? 17 : 12)];
  const own = !kid || POSES[POSE[name]][3] ? o.elb && o.elb[far ? 1 : 0] : null;
  const bent = hand[1] > sh[1] - 3 || Math.abs(hand[0] - sh[0]) > 7;
  const elbow = own || (bent ? [Math.round((sh[0] + hand[0]) / 2), Math.min(sh[1] - 2, hand[1] - 3)] : null);
  return { sh, elbow, hand };
}
// A figure facing right. v: "", Hood (a rain coat, the hood up), Short
// (sleeves up), each also with Apron (the grandmother dyeing).
// arms: only what lies over a carried basket.
function person(who, v, name, arms) {
  const [, legs, , , o = {}] = POSES[POSE[name]], kid = isKid(who), g = grid(FW, FH), [P, H, V] = pen(g);
  const top = kid ? 8 : 2, hipY = kid ? 20 : 17, neck = kid ? 16 : 11;
  const hood = v.startsWith("Hood"), short = v.startsWith("Short"), apron = v.endsWith("Apron");
  const woman = who === "gran" || who === "ow";
  const coat = hood ? { kid: "S", gran: "j", gpa: "J", om: "J", ow: "j" }[who] : { kid: "U", gran: "B", gpa: "n", om: "J", ow: "Q" }[who];
  const hd = o.hd || [0, 0], hx = CX + hd[0], hy = top + hd[1];
  const pt = ([x, h]) => [CX + x, GROUND - h];
  const seg = (from, to, c, k) => { for (let i = 0; i < k; i++) line(g, from[0], from[1] + i, to[0], to[1] + i, i > 1 ? "p" : c); };
  const arm = (far) => {
    const a = armOf(who, name, far), from = pt(a.sh), to = pt(a.hand), elb = a.elbow && pt(a.elbow);
    const c = far && coat === "n" ? "p" : coat, thick = coat === "n" ? 3 : 2;
    if (elb) seg(from, elb, c, thick);
    const start = elb || from;
    seg(start, to, c, thick);
    if (short) seg(elb || [(from[0] + to[0]) >> 1, (from[1] + to[1]) >> 1], to, "s", 2);
    hand(to);
  };
  const hand = (to) => { H(to[0], to[0] + 1, to[1], "s"); H(to[0], to[0] + 1, to[1] + 1, "s"); };
  if (arms) {
    // over the basket: the hands on it; the whole near arm where it reaches out
    if (["reach", "offer", "crumb"].includes(name)) arm(false); else hand(pt(armOf(who, name, false).hand));
    hand(pt(armOf(who, name, true).hand));
    return out(g);
  }
  arm(true);
  // legs and shoes
  const st = legs < 0 ? [[-1, 0], [1, 0]] : STRIDE[legs];
  [CX - 3, CX + 1].forEach((x0, i) => {
    const dx = legs < 0 ? 0 : st[i][0];
    for (let y = hipY; y <= GROUND; y++) {
      const x = Math.round(x0 + dx * ((y - hipY) / (GROUND - hipY)));
      if (y >= GROUND - 1) H(x, x + (y === GROUND ? 3 : 2), y, "k"); else H(x, x + 1, y, woman ? "s" : kid ? "T" : "D");
    }
  });
  if (woman) for (let y = hipY; y <= GROUND - 3; y++) { const s = y > hipY + 2 ? 1 : 0; H(CX - 4 - s, CX + 3 + s, y, "K"); }
  // the body, the belt at the hip
  for (let y = neck; y < hipY; y++) H(CX - 4, CX + 3, y, coat);
  H(hx - 1, hx + 1, neck - 1, "s");
  if (coat === "n") V(CX + 3, neck, hipY - 2, "p");
  if (who === "om" && !hood) { V(CX + 1, neck, hipY - 1, "n"); V(CX + 2, neck, hipY - 2, "n"); }
  if (who === "kid" && !hood) V(CX + 2, neck, hipY - 2, "v");
  if (hood) { for (let y = hipY; y <= hipY + 2; y++) H(CX - 4, CX + 3, y, coat); V(CX + 2, neck + 1, hipY + 1, "k"); }
  H(CX - 4, CX + 3, hipY - 1, "z");
  if (apron) { for (let y = hipY; y <= GROUND - 4; y++) H(CX, CX + 3 + (y > hipY + 2 ? 1 : 0), y, "A"); H(CX, CX + 3, hipY - 1, "A"); }
  // the head: a flat face, two eyes, a small mouth
  const rows = kid ? 8 : 9, ey = hy + 4, my = hy + 6;
  for (let y = 2; y < rows - 1; y++) H(hx - 2, hx + 3, hy + y, "s");
  H(hx - 1, hx + 2, hy + rows - 1, "s");
  if (o.eye === "down") { P(hx, ey + 1, "a"); P(hx + 2, ey + 1, "a"); } else { P(hx, ey, "k"); P(hx + 2, ey, "k"); }
  H(hx + 1, hx + 2, o.eye === "down" ? my + 1 : my, "m");
  if (who === "gpa") { H(hx, hx + 3, my, "G"); H(hx + 1, hx + 2, my + 1, "m"); }
  if (hood) {
    H(hx - 2, hx + 1, hy - 1, coat); H(hx - 3, hx + 2, hy, coat); H(hx - 4, hx + 3, hy + 1, coat);
    H(hx - 1, hx + 3, hy + 2, who === "gpa" || who === "om" ? "G" : "a");
    for (let y = 2; y < rows; y++) { H(hx - 4, hx - 3, hy + y, coat); P(hx + 4, hy + y, coat); }
    H(hx - 3, hx + 3, hy + rows, coat);
  } else if (woman) {
    const c = who === "gran" ? "H" : "V";
    H(hx - 2, hx + 2, hy, c); H(hx - 3, hx + 3, hy + 1, c); H(hx - 4, hx + 4, hy + 2, c);
    for (let y = 3; y <= 7; y++) H(hx - 4, hx - 3, hy + y, c);
    H(hx - 4, hx - 1, hy + 8, c); P(hx - 5, hy + 8, c); P(hx - 5, hy + 9, c);
  } else if (kid) {
    H(hx - 2, hx + 2, hy, "a"); H(hx - 3, hx + 3, hy + 1, "a"); H(hx - 3, hx + 4, hy + 2, "a");
    for (let y = 3; y <= 5; y++) H(hx - 3, hx - 2, hy + y, "a");
  } else if (who === "om") {
    const top2 = o.hat ? 0 : hy;
    if (o.hat) { H(hx - 2, hx + 2, hy + 1, "G"); H(hx - 3, hx + 2, hy + 2, "G"); }
    H(hx - 2, hx + 2, top2, "C"); H(hx - 3, hx + 3, top2 + 1, "C"); H(hx - 3, hx + 5, top2 + 2, "C");
    for (let y = 3; y <= 6; y++) H(hx - 3, hx - 2, hy + y, "G");
  } else {
    H(hx - 2, hx + 2, hy, "G"); H(hx - 3, hx + 3, hy + 1, "G"); H(hx - 3, hx + 2, hy + 2, "G");
    for (let y = 3; y <= 6; y++) H(hx - 3, hx - 2, hy + y, "G");
  }
  arm(false);
  return out(g);
}
const CAST = { gran: ["", "Hood", "Short", "Apron", "HoodApron", "ShortApron"], gpa: ["", "Hood", "Short"], kid: ["", "Hood", "Short"], om: ["", "Short"], ow: ["", "Short"] };
const SHEETS = Object.fromEntries(Object.entries(CAST).flatMap(([who, vs]) => vs.map((v) => [`${who}${v}`, POSES.map((p) => person(who, v, p[0]))])));
const ARMS = Object.fromEntries(CAST.kid.map((v) => [`kid${v}`, POSES.map((p) => person("kid", v, p[0], true))]));
// Snow on the shoulders, never on a head (an overlay on the outlined grid).
const shoulderSnow = (frames, who) => frames.map((f) => {
  const g = grid(f[0].length + 2, f.length + 2), y = (isKid(who) ? 16 : 11) + 1;
  for (const x of [CX - 4, CX - 3, CX + 2, CX + 3]) { px(g, x + 1, y, "n"); px(g, x + 1, y + 1, "g"); }
  return out(g);
});
// Snow on the top of a branch, with a pale blue edge (an overlay).
const snowOn = (frames, maxRow) => frames.map((f) => {
  const g = grid(f[0].length + 2, f.length + 2);
  for (let x = 0; x < f[0].length; x++) {
    const y = f.findIndex((r) => r[x] !== ".");
    if (y >= 0 && y <= maxRow) { px(g, x + 1, y + 1, "n"); px(g, x + 1, y, "n"); px(g, x + 1, y - 1, "g"); }
  }
  return out(g);
});

// ---- things
// two fingers' worth of hand, drawn over the edge of what is held
const lay = (w, h, f) => { const g = grid(w, h); f(g, ...pen(g)); return out(g); };
// A walnut sprig under the belt: one stalk, three narrow leaves hanging; the
// stalk's top at (5, 0). Frames: hanging, blown right, blown left.
const sprigFrame = (s) => lay(11, 7, (g) => {
  const leaf = (x1, y1, c) => { line(g, 5, 1, x1, y1, c); line(g, 5, 2, x1, y1 - 1, "e"); };
  px(g, 5, 0, "e");
  leaf(2 + s * 2, 4 - (s ? 1 : 0), "i"); leaf(5 + s * 3, 6 - (s ? 1 : 0), "E"); leaf(8 + s * 2, 4 - (s ? 1 : 0), "i");
});
const SPRIG = [sprigFrame(0), sprigFrame(1), sprigFrame(-1)];
// A maple branch, 9 × 18: a stem with broad pointed leaves. Frames: still,
// leaning right.
const MAPLE = ["...i...", ".i.ii..", ".iiEiii", "..iiii.", ".ii.i.."];
const branchFrame = (lean) => lay(12, 18, (g) => {
  for (let y = 17; y >= 1; y--) px(g, 5 + Math.round((17 - y) * lean / 7), y, "F");
  [[2, 0], [0, 3], [4, 5], [1, 8], [3, 11]].forEach(([x, y]) => stampOn(g, MAPLE, x + Math.round((17 - y) * lean / 7), y));
});
const stampOn = (g, rows, x, y) => rows.forEach((r, dy) => [...r].forEach((c, dx) => c !== "." && px(g, x + dx, y + dy, c)));
const BRANCH = [branchFrame(0), branchFrame(1.6), branchFrame(-0.8)];
const BRANCH_SNOW = snowOn(BRANCH, 12);
// A stalk of lovage, laid flat, 13 × 5.
const LOVAGE = ["..i....i...EE", ".ii...ii..iEi", "eeeeeeeeeeee.", "....ii...ii..", "....i....i..."];
// The basket, 16 × 10: eggs n (0 to 6), plain red ovals, each with its own
// dark edge, over a white cloth, and the bread with `gone` pieces broken off
// (0 to 4; 5: no bread); the last frame with the cloth drawn over.
const OVAL = [".hh.", "hwrh", "hrrh", ".hh."];
const basketFrame = (n, gone, cover) => lay(16, 10, (g, P, H) => {
  line(g, 2, 3, 5, 0, "F"); H(5, 10, 0, "F"); line(g, 10, 0, 13, 3, "F");
  if (cover) { H(4, 11, 3, "P"); H(2, 13, 4, "P"); }
  H(0, 15, 5, "P"); H(0, 15, 6, "P");
  if (cover) { H(4, 7, 4, "p"); H(8, 11, 5, "p"); }
  for (let y = 7; y <= 9; y++) { const s = y > 8 ? 2 : 1; H(s, 15 - s, y, "c"); for (let x = s + (y % 2); x <= 15 - s; x += 3) P(x, y, "F"); }
  if (cover) return;
  if (gone < 5) {
    const end = 16 - gone;
    H(12, Math.min(14, end), 3, "q"); H(12, Math.min(15, end), 4, "I"); H(12, Math.min(15, end), 5, "q"); H(12, Math.min(15, end), 6, "x");
  }
  // (the back row first, the front row before it)
  for (let i = n - 1; i >= 0; i--) stampOn(g, OVAL, i < 3 ? i * 4 : 2 + (i - 3) * 4, i < 3 ? 3 : 1);
});
const BASKET = [];
for (let gone = 0; gone <= 5; gone++) for (let n = 0; n <= 6; n++) BASKET.push(basketFrame(n, gone, false));
BASKET.push(basketFrame(0, 5, true));
const COVERED = BASKET.length - 1;
const basketAt = (n, gone) => gone * 7 + n;
const CRUMB = [lay(6, 4, (g, P, H) => { H(1, 4, 0, "I"); H(0, 5, 1, "q"); H(0, 5, 2, "q"); H(1, 4, 3, "x"); P(2, 1, "x"); P(4, 2, "x"); })];
const GRIP = [lay(2, 2, (g, P, H) => { H(0, 1, 0, "s"); H(0, 1, 1, "s"); })];
const LOAF = [lay(9, 5, (g, P, H) => { H(2, 6, 0, "q"); H(1, 7, 1, "I"); H(0, 8, 2, "q"); H(0, 8, 3, "q"); H(1, 7, 4, "x"); for (const x of [2, 4, 6]) { P(x, 1, "x"); P(x + 1, 2, "x"); P(x, 3, "x"); } })];
const egg = (g, x, y, red) => {
  const c = red ? "r" : "n", d = red ? "d" : "p";
  stampOn(g, [`.${c}${c}.`, `${c}w${c}${c}`, `${c}${c}${c}${c}`, `${c}${c}${c}${d}`, `.${d}${d}.`], x, y);
};
// The spoon, 14 × 8, grip at (0, 4): empty, with a white egg, with a red one,
// dipped (the bowl under the water).
const SPOON = [0, 1, 2, 3].map((k) => lay(14, 8, (g, P, H) => {
  line(g, 0, 4, 8, 6, "f");
  if (k === 3) return;
  H(8, 13, 6, "f"); H(9, 12, 7, "F");
  if (k) egg(g, 9, 1, k === 2);
}));
// The dye pot on a three-legged iron stand over a small fire of embers,
// 14 × 11; the lid, 7 × 10, held as a shield.
const POT = [lay(14, 11, (g, P, H, V) => {
  H(1, 12, 0, "N"); H(2, 11, 1, "d"); H(2, 11, 0, "d"); P(1, 0, "N"); P(12, 0, "N");
  for (let y = 2; y <= 5; y++) H(y > 4 ? 2 : 1, y > 4 ? 11 : 12, y, "M");
  H(2, 2, 2, "N"); P(2, 3, "N"); P(0, 2, "M"); P(13, 2, "M");
  H(2, 11, 6, "C");
  line(g, 3, 6, 1, 10, "C"); line(g, 10, 6, 12, 10, "C");
  H(4, 9, 10, "a"); H(4, 9, 9, "R"); P(5, 9, "x"); P(8, 9, "x"); H(5, 8, 8, "x"); P(6, 8, "Y"); P(7, 7, "Y"); P(6, 7, "x");
})];
const LID = [lay(9, 11, (g, P, H, V) => {
  [[3, 5], [1, 7], [1, 7], [0, 8], [0, 8], [0, 8], [0, 8], [0, 8], [1, 7], [1, 7], [3, 5]].forEach(([a, b], y) => H(a, b, y, "N"));
  [[3, 5], [2, 6], [2, 6], [1, 7], [1, 7], [1, 7], [1, 7], [1, 7], [2, 6], [2, 6], [3, 5]].forEach(([a, b], y) => { if (y && y < 10) H(a, b, y, "M"); });
  H(3, 5, 4, "f"); H(3, 5, 5, "F"); H(3, 5, 6, "F");
})];
const LIDFLAT = [lay(14, 3, (g, P, H) => { H(6, 7, 0, "F"); H(3, 10, 1, "N"); H(1, 12, 2, "M"); })]; // lying on the pot
// The stool with the bowl of white eggs and the loaf beside it, 22 × 12.
const stoolFrame = (n, loaf) => lay(22, 12, (g, P, H, V) => {
  H(0, 21, 7, "f"); H(0, 21, 8, "F"); V(2, 9, 11, "F"); V(19, 9, 11, "F"); V(10, 9, 11, "F");
  for (let i = 0; i < n; i++) egg(g, i < 3 ? 1 + i * 3 : 2 + (i - 3) * 3, i < 3 ? 0 : 1, false);
  H(0, 11, 4, "v"); H(0, 11, 5, "U"); H(2, 9, 6, "U");
  if (loaf) stampOn(g, LOAF[0], 13, 2);
});
const STOOL = [];
for (let l = 0; l < 2; l++) for (let n = 0; n <= 6; n++) STOOL.push(stoolFrame(n, l));
// The house front, 46 × 38: a tiled roof, whitewash, a wooden door (x 10–20)
// and a window (x 32–43) with its sill. Bits of the frame: 1 the door open,
// 2 the window open, 4 lit, 8 snow on the roof.
const HOUSE_W = 46, HOUSE_H = 38;
const houseFrame = (bits) => lay(HOUSE_W, HOUSE_H, (g, P, H, V) => {
  for (let y = 8; y < HOUSE_H; y++) H(1, 44, y, y >= 34 ? "p" : "P");
  V(44, 8, 33, "p");
  for (let y = 0; y < 8; y++) { const a = Math.max(0, 5 - y), b = Math.min(45, 40 + y); H(a, b, y, y % 3 === 2 ? "h" : "t"); for (let x = a + (y % 2) * 2; x <= b; x += 4) P(x, y, "h"); }
  H(0, 45, 8, "z");
  for (let y = 11; y <= 35; y++) H(9, 21, y, "F");
  for (let y = 12; y <= 35; y++) H(10, 20, y, bits & 1 ? "z" : "f");
  if (bits & 1) for (let y = 12; y <= 35; y++) H(10, 12, y, "f");
  else { for (const x of [13, 17]) V(x, 13, 34, "c"); P(18, 24, "y"); }
  H(7, 23, 36, "G"); H(6, 24, 37, "N");
  const lit = bits & 4;
  for (let y = 15; y <= 26; y++) H(32, 43, y, "F");
  for (let y = 16; y <= 25; y++) H(33, 42, y, bits & 2 ? "z" : lit ? "Y" : "v");
  if (bits & 2) for (let y = 15; y <= 26; y++) { H(29, 31, y, "c"); H(44, 45, y, "c"); }
  else { V(37, 16, 25, "F"); V(38, 16, 25, "F"); H(33, 42, 20, "F"); }
  H(30, 45, 27, "f"); H(31, 44, 28, "F");
  if (bits & 8) { for (let x = 0; x <= 45; x++) { const y = x < 5 ? 5 - x : x > 40 ? x - 40 : 0; P(x, y, "n"); P(x, y + 1, "n"); P(x, y + 2, x % 3 ? "n" : "g"); if (y) P(x, y - 1, "g"); } H(5, 40, 0, "n"); H(30, 45, 27, "n"); }
});
const HOUSE = Array.from({ length: 16 }, (_, b) => houseFrame(b));
// The eave that covers the stove in the rain, 36 × 6.
const EAVE = [lay(36, 6, (g, P, H) => { for (let y = 0; y < 5; y++) { H(0, 31 + y, y, y % 3 === 2 ? "h" : "t"); for (let x = (y % 2) * 2; x < 31 + y; x += 4) P(x, y, "h"); } H(0, 35, 5, "z"); })];
// A gate with its small roof, 28 × 34 (with snow on it: frame 1).
const gateFrame = (snow) => lay(28, 34, (g, P, H, V) => {
  for (let y = 0; y < 6; y++) { H(Math.max(0, 5 - y), Math.min(27, 22 + y), y, y % 2 ? "h" : "t"); }
  H(0, 27, 6, "z");
  for (const x of [1, 24]) for (let y = 7; y < 34; y++) { H(x, x + 2, y, "F"); P(x, y, "f"); }
  H(4, 23, 8, "F");
  for (let y = 24; y < 33; y++) for (let x = 4; x <= 23; x++) if (y === 25 || y === 30) P(x, y, "F"); else if (x % 4 < 3) P(x, y, "f");
  if (snow) for (let x = 0; x <= 27; x++) { const y = x < 5 ? 5 - x : x > 22 ? x - 22 : 0; P(x, y, "n"); P(x, y + 1, x % 3 ? "n" : "g"); }
});
const GATE = [gateFrame(0), gateFrame(1)];
// A plain cat, facing right, 16 × 11: walk (0–3), sitting (4), sniffing (5),
// curled up (6).
const CAT_HEAD = ["c...c", "ccccc", "cckck", "ccccm", ".ccc."];
const catFrame = (k) => lay(16, 11, (g, P, H, V) => {
  if (k === 6) {
    // curled up: the back, the head with two ears and shut eyes, the tail round
    H(4, 8, 3, "c"); H(2, 8, 4, "c"); H(1, 8, 5, "c"); H(1, 8, 6, "c"); H(1, 8, 7, "c"); H(2, 8, 8, "c");
    stampOn(g, ["c.....c", "cc...cc", "ccccccc", "caacaac", "cccmccc", ".ccccc."], 9, 2);
    V(8, 4, 7, "F");
    H(2, 14, 9, "F"); H(3, 13, 10, "F"); P(1, 8, "F"); P(1, 7, "F"); P(14, 8, "F"); P(15, 8, "P");
    return;
  }
  if (k === 4) { for (let y = 5; y <= 10; y++) H(y > 7 ? 5 : 6, y > 7 ? 11 : 10, y, "c"); stampOn(g, CAT_HEAD, 7, 0); line(g, 5, 10, 2, 8, "F"); P(11, 10, "n"); P(9, 10, "n"); return; }
  for (let y = 4; y <= 7; y++) H(3, 11, y, "c");
  P(5, 4, "F"); P(7, 4, "F"); line(g, 3, 5, 1, 1, "c");
  [[3, 5], [9, 11]].forEach(([a, b], i) => { const s = k < 4 && (k + i) % 2 ? 1 : 0; V(a - s, 8, 10, "c"); V(b + s, 8, 10, "c"); });
  stampOn(g, CAT_HEAD, 11, k === 5 ? 5 : 1);
});
const CAT = Array.from({ length: 7 }, (_, k) => catFrame(k));
const LEAF = [["..ee..", ".eiie.", "eiiEie", ".eiie.", "..e..."]];
const MARKS = [lay(6, 9, (g, P, H) => { line(g, 1, 2, 4, 0, "y"); H(2, 5, 4, "y"); line(g, 1, 6, 4, 8, "y"); })];
const PUFF = [lay(5, 3, (g, P, H) => { H(1, 3, 0, "g"); H(0, 4, 1, "n"); H(1, 3, 2, "g"); })];

const art = (frames, o) => ({ frames, pal: IS_PAL, ...o });
// the egg in a hand: the eggs family's small one, white and plain red
const HAND_EGG = { colours: [PAL.w, PAL.r], size: "small" };
const ART = {
  ...Object.fromEntries(Object.entries(SHEETS).map(([n, f]) => [n, art(f)])),
  ...Object.fromEntries(Object.entries(SHEETS).map(([n, f]) => [`${n}Snow`, art(shoulderSnow(f, n.startsWith("kid") ? "kid" : n), { ring: false })])),
  ...Object.fromEntries(Object.entries(ARMS).map(([n, f]) => [`${n}Arms`, art(f)])),
  grip: art(GRIP),
  sprig: art(SPRIG), branch: art(BRANCH), branchSnow: art(BRANCH_SNOW, { ring: false }), lovage: art([LOVAGE]), basket: art(BASKET), crumb: art(CRUMB),
  loaf: art(LOAF), spoon: art(SPOON), pot: art(POT), lid: art(LID), lidFlat: art(LIDFLAT), stool: art(STOOL), house: art(HOUSE), eave: art(EAVE),
  gate: art(GATE), cat: art(CAT), leaf: art(LEAF), marks: art(MARKS), puff: art(PUFF, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
const DAY_SCENES = [["quiet"], ["green"], ["dye", "give"], ["give", "greet"], ["greet"], ["quiet"]];
const cell = (ctx) => (ctx.phase === "night" ? (ctx.rising === true ? 0 : 5) : Math.max(1, ["dawn", "morning", "afternoon", "dusk"].indexOf(ctx.phase) + 1));
const sceneOf = (ctx) => DAY_SCENES[cell(ctx)].slice();
// The n-th sequence (from 0) of its part of the day: the morning keeps the
// last, the afternoon takes turns.
function planOf(ctx, n = 0) {
  const list = sceneOf(ctx);
  return list[cell(ctx) === 2 ? Math.min(n, list.length - 1) : n % list.length];
}
const tempOf = (ctx) => (Number.isFinite(ctx.temperature) ? ctx.temperature : { freezing: -5, cold: 2, cool: 8, mild: 14, warm: 22, hot: 32 }[ctx.band]);
function weatherOf(ctx) {
  const f = ctx.family, storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm;
  const t = tempOf(ctx);
  return {
    rain, storm, snow: f === "snow", wind: storm || ctx.condition === "windy" || ctx.condition === "windy-variant",
    breath: ctx.band === "freezing" || t <= 0, hot: t >= 25, glow: ctx.phase === "night" || f === "fog",
  };
}
// Which sheet someone wears.
function sheetOf(who, W, apron) {
  const v = W.rain && who !== "om" && who !== "ow" ? "Hood" : W.hot ? "Short" : "";
  return `${who}${v}${apron ? "Apron" : ""}`;
}
// What is on the house: put on in the dawn's scene, there from the morning on.
const dressed = (ctx) => cell(ctx) >= 2;
// Eggs in the basket at the start of a round, and pieces already gone.
const roundStart = (ctx) => (cell(ctx) === 3 ? { eggs: 4, gone: 2 } : { eggs: 6, gone: 0 });
// What each stage width holds: "house" (220 px or more), "narrow" (160 to 220:
// the door and one egg, the morning and the afternoon only), "meet" (a card
// for the greeting) or "walk" (along the bottom of the screen).
function formOf(scene, width, ctx) {
  if (scene === "greet") return width >= 160 ? "meet" : "walk";
  if (width >= 220) return "house";
  const day = cell(ctx) === 2 || cell(ctx) === 3;
  return width >= 160 && day && (scene === "give" || scene === "dye") ? "narrow" : "walk";
}

// ---- the decorations
const HW = (HOUSE_W + 2) * 2, HH = (HOUSE_H + 2) * 2, DH = HH + 8;
// x: the px of art column c on the house, from its left edge
const hx = (c) => (c + 1) * 2;
const BRANCH_AT = [4, 26], SILL = 38;
function drawHouse(box) {
  const S = sprites(), D = box.data, x0 = D.x + (box.card.l - box.x), foot = box.h;
  const top = foot - HH, bits = (D.door ? 1 : 0) | (D.win ? 2 : 0) | (D.lit ? 4 : 0) | (D.snow ? 8 : 0);
  let html = frameHtml(S.house, bits, x0, top, { attrs: `data-house="${bits}"` });
  BRANCH_AT.forEach((c, i) => {
    if (!D[`b${i}`]) return;
    const x = x0 + hx(c) + 1 - S.branch.w / 2, y = foot - 40 - S.branch.h / 2, f = D.wind ? 1 : 0;
    html += `<div data-branch="${i}" data-lean="${f}" style="position:absolute;left:${x}px;top:${y}px;width:${S.branch.w}px;height:${S.branch.h}px;transform-origin:50% 100%">${frameHtml(S.branch, f, 0, 0)}${D.snow ? frameHtml(S.branchSnow, f, -2, -2) : ""}</div>`;
  });
  if (D.lovage) html += frameHtml(S.lovage, 0, x0 + hx(SILL) - S.lovage.w / 2, foot - 24 - S.lovage.h / 2 - 2, { attrs: "data-lovage" });
  if (D.glow) html += steadyGlowHtml(60, x0 + hx(30), foot - 34, { opacity: 0.8, attrs: "data-glow" });
  box.el.innerHTML = html;
  if (D.storm) box.el.querySelectorAll("[data-branch]").forEach((el, i) => el.animate([{ transform: "rotate(-9deg)" }, { transform: "rotate(11deg)" }, { transform: "rotate(-9deg)" }], { duration: 520, delay: -i * 170, iterations: Infinity }));
}
function drawStove(box) {
  const S = sprites(), D = box.data, x0 = D.x + (box.card.l - box.x), foot = box.h;
  let html = D.eave ? frameHtml(S.eave, 0, x0 + HW - 6, foot - 74, { attrs: "data-eave" }) : "";
  html += frameHtml(S.pot, 0, x0 + 108 - S.pot.w / 2, foot - S.pot.h, { attrs: "data-pot" });
  if (D.lid) html += frameHtml(S.lidFlat, 0, x0 + 108 - S.lidFlat.w / 2, foot - S.pot.h - 4, { attrs: "data-lid" });
  html += frameHtml(S.stool, D.loaf * 7 + D.eggs, x0 + 124, foot - S.stool.h, { attrs: `data-bowl="${D.eggs}"` });
  box.el.innerHTML = html;
}
function drawGate(box) {
  const S = sprites(), D = box.data;
  box.el.innerHTML = frameHtml(S.gate, D.snow ? 1 : 0, D.x - S.gate.w / 2 + (box.card.l - box.x), box.h - S.gate.h, { attrs: "data-gate" });
}
const HOUSE_DECOR = { id: "ispas-house" };
function stand(run, id, card, data, draw, h) {
  let d = run.is.d[id];
  if (d && !d.dead && d.data.el === card.el) { Object.assign(d.data, data); DECOR.redraw(d); return d; }
  retire(run, id);
  d = run.is.d[id] = run.decorate({
    id: id === "house" ? HOUSE_DECOR.id : `ispas-${id}`, zone: "top", h, inset: 0, sink: 2, slide: false, data: { el: card.el, ...data },
    pick: (cards, dd) => cards.filter((c) => c.el === dd.data.el), draw, grow: (box) => fadeIn(box, 600), leave: fadeOut,
  });
  return d;
}
function retire(run, id) { const d = run.is.d[id]; if (d && !d.dead) DECOR.retire(d); delete run.is.d[id]; }
const set = (d, o) => { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } };
const change = (X, d, k, v) => fadeFrame(X.run, d, v, 300, k);

// ---- the figures
const WHO = { kid: { name: "child" }, gran: { name: "grandmother" }, gpa: { name: "grandfather" }, om: { name: "old-man" }, ow: { name: "old-woman" } };
const GROUND_PX = (h) => h * 2 + 2; // px above the card of a hand h art px up
function figure(X, who, x, d, o = {}) {
  const { C, S, run, W, y } = X, { name } = WHO[who];
  const sheet = sheetOf(who, W, o.apron);
  const a = C.actor(S[sheet], name, {
    speed: o.speed || X.speed, cycle: 560,
    dress: (el) => {
      LOOKS.dress(run, el, X.look, { umbrella: null, strips: { snow: S[`${sheet}Snow`] }, glow: 90, brow: [who === "kid" ? 6 : 8, who === "kid" ? 16 : 6] });
      el.dataset.fig = sheet;
    },
  });
  a.who = who; a.pose = "stand"; a.sheet = sheet;
  C.place(a, x, y, d);
  C.pose(a, POSE.stand, d);
  if (o.sprig) sprig(X, a);
  if (W.breath) breathe(X, a);
  if (W.hot && X.ctx.band !== "hot") follow(run, a.el, breather(run, [6, who === "kid" ? 18 : 8], { every: 1400, fx: sweat }), 150);
  return a;
}
const mouthUp = (a) => (a.who === "kid" ? 28 : 40);
// how high the sound marks' foot is: clear of the face and of what is held
const marksUp = (a) => (a.who === "kid" ? 35 : 37);
function breathe(X, a) {
  const { run, S } = X;
  const tick = () => {
    if (!a.el.isConnected || run.dead) return;
    const p = shown(a.el) && actorAt(a.el);
    if (p) rise(run, run.stage, S.puff, p.x + p.d * 15, p.y - mouthUp(a) + 5, { dx: p.d * 14, up: 5, ms: 1200, hold: 0.7, clear: true });
    run.later(1500, tick);
  };
  run.later(600, tick);
}
// the marks of someone speaking, beside the mouth (dx px ahead of the body)
async function say(X, a, dx = 18) {
  for (let i = 0; i < 2; i++) {
    rise(X.run, X.run.stage, X.S.marks, a.x + a.d * dx, X.y - marksUp(a), { up: 3, dx: a.d * 4, ms: 850, hold: 0.8, clear: true });
    const marks = X.run.stage.lastElementChild;
    if (marks && a.d < 0) marks.style.scale = "-1 1";
    await $(X.C.wait(450));
  }
}
// pin a picture on a figure, centred on a hand of its pose (dx, dy px)
function put(a, sp, name, at, dx = 0, dy = 0, f = 0) {
  const [x, h] = at;
  return wearFrame(a.el, sp, (CX + x + 1) * 2 - sp.w / 2 + dx, (FH + 1 - h) * 2 - sp.h / 2 + dy, name, f);
}
const onHand = (a, sp, name, pose, far, dx, dy, f) => put(a, sp, name, handSpec(a.who, pose, far), dx, dy, f);
// a thing at the point `at` with hands drawn over its edge (grips: px from its
// middle) → { remove() }
const UNDER = [[-5, 5], [5, 5]], SIDES = [[-6, -1], [6, -1]], ENDS = [[-7, 3], [7, 3]];
function hold(a, sp, name, at, grips = UNDER, f = 0, dx = 0, dy = 0) {
  const parts = [put(a, sp, name, at, dx, dy, f), ...grips.map(([gx, gy]) => put(a, sprites().grip, "hand", at, dx + gx, dy + gy))];
  return { el: parts[0], remove: () => parts.forEach((p) => p.remove()) };
}
// the sprig under the belt at the back hip
function sprig(X, a) {
  const S = sprites(), sp = S.sprig, [x, h] = isKid(a.who) ? [-3, 7] : [-4, 10];
  a.sprig = wearFrame(a.el, sp, (CX + x + 1) * 2 - sp.w / 2, (FH + 1 - h) * 2 - 4, "sprig", 0);
  lean(X, a);
}
function lean(X, a) { if (a.sprig) setFrame(a.sprig, sprites().sprig, X.W.wind ? (a.d > 0 ? 1 : 2) : 0); }
const arms = (a, name) => { if (a.arms) setFrame(a.arms, sprites()[`${a.sheet}Arms`], POSE[name]); };
const pose = (X, a, name, d) => { a.pose = name; X.C.pose(a, POSE[name], d == null ? a.d : d); arms(a, name); lean(X, a); };
const showUp = (X, a, ms = 450) => { a.el.style.opacity = "0"; return X.C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms); };
const vanish = async (X, a, ms = 450) => { const ok = await X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms); a.el.style.opacity = "0"; return ok; };
// walk to x (carry: the first of two poses with laden hands), then stand in rest
async function go(X, a, x, carry, rest, L = X.L) {
  const d = x >= a.x ? 1 : -1;
  a.carry = carry ? POSE[carry] : null;
  a.d = d;
  lean(X, a);
  arms(a, carry || "w0");
  const ok = await X.C.walk(a, L, x);
  a.carry = null;
  if (ok) pose(X, a, rest || "stand", d);
  return $(ok);
}
const wait = (X, ms) => $(X.C.wait(ms));
// in and out only while walking: faded in on the first steps, out on the last
const comeIn = (X, a, x, carry, rest, L) => Promise.all([$(showUp(X, a)), go(X, a, x, carry, rest, L)]);
async function goOut(X, a, x, carry, L) {
  const ms = (Math.abs(x - a.x) / a.speed) * 1000, fade = Math.min(450, ms);
  const out = async () => { await wait(X, ms - fade); await $(vanish(X, a, fade)); };
  await Promise.all([go(X, a, x, carry, null, L), out()]);
}

// ---- the basket
const basketSprite = (B) => (B.cover ? COVERED : basketAt(B.eggs, B.gone));
// on the child's arm (or held in both hands: pose "both"), the hands over it
function basketOn(X, kid, B, held) {
  const S = sprites();
  B.box = held ? put(kid, S.basket, "basket", [8, 7], -1, 4, basketSprite(B)) : put(kid, S.basket, "basket", [7, 9], 0, 10, basketSprite(B));
  B.box.dataset.eggs = B.cover ? "covered" : B.eggs;
  kid.arms = wearFrame(kid.el, S[`${kid.sheet}Arms`], 0, 0, "arms", POSE[kid.pose]);
}
function refill(B) { setFrame(B.box, sprites().basket, basketSprite(B)); B.box.dataset.eggs = B.cover ? "covered" : B.eggs; }

// ---- giving: one egg and a piece of bread
// The child stands GAP px before the neighbour; what is held meets half way.
const GAP = 46, NEAR = 32;
async function giveTo(X, kid, who, B) {
  const { S } = X, woman = who.who === "ow", egg = (a, at, grips) => hold(a, S.handEgg, "egg", at, grips, 1);
  const bread = (a, at, grips) => hold(a, S.crumb, "bread", at, grips);
  who.el.style.zIndex = "2"; // the taker's hands over what the child holds out
  const face = kid.d; // the child's way, towards the neighbour
  pose(X, who, "stand", -face);
  pose(X, kid, "reach", face);
  await wait(X, 550);
  B.eggs -= 1;
  if (!B.cover) refill(B);
  const from = egg(kid, [9, 12]);
  await wait(X, 450);
  from.remove();
  pose(X, kid, "offer");
  const held = egg(kid, [12, 13]);
  X.mark("offer");
  await say(X, kid);
  await wait(X, 500);
  pose(X, who, "take");
  const theirs = egg(who, [13, 13], SIDES);
  await wait(X, 550); // both hands at the egg
  held.remove();
  await wait(X, 250);
  pose(X, kid, "arm");
  await say(X, who);
  pose(X, who, "bow");
  theirs.remove();
  let mine = egg(who, [9, 11]);
  X.mark("bow");
  await wait(X, 900);
  if (woman) {
    // she lays a hand on the child's hair, her egg at her chest on the far
    // side; the child steps closer
    mine.remove();
    pose(X, who, "bless");
    mine = egg(who, [-6, 13]);
    await go(X, kid, who.x - face * NEAR, "a0", "nodded");
    X.mark("bless");
    await wait(X, 1400);
    pose(X, who, "recv");
    await go(X, kid, who.x - face * GAP, "a0", "arm");
  }
  // a piece of the bread, broken off
  mine.remove();
  pose(X, who, "recv", -face);
  mine = egg(who, [7, 13]);
  pose(X, kid, "reach", face);
  if (B.cover) { B.cover = false; refill(B); }
  await wait(X, 450);
  B.gone += 1;
  refill(B);
  const bit = bread(kid, [9, 12], UNDER);
  await wait(X, 450);
  bit.remove();
  pose(X, kid, "crumb");
  const out = bread(kid, [12, 11], UNDER);
  await wait(X, 300);
  const got = bread(who, [13, 11], [[5, -2]]);
  X.mark("bread");
  await wait(X, 650);
  out.remove();
  pose(X, kid, "arm");
  await wait(X, 600);
  // he draws them in to him
  pose(X, who, "keep");
  got.remove();
  mine.remove();
  bread(who, [9, 11], [[4, 2]]);
  egg(who, [-5, 13]);
  if (X.W.rain) { B.cover = true; refill(B); }
}

// ---- the scenes
// Gates on two other cards, a neighbour at each; the child's round.
async function giveScene(X, st) {
  const { C, W, run, S } = X, side = 1, start = roundStart(X.ctx), B = { ...start, cover: W.rain };
  const stops = st.gates.map((g, i) => {
    const L = cardLeg(g.card, side, 4), lo = Math.min(L.x0, L.x1), len = Math.abs(L.x1 - L.x0);
    const gx = Math.round(Math.max(lo + 62, Math.min(lo + len - 40, lo + len * g.frac)));
    const deco = stand(run, `gate${i}`, g.card, { x: gx - g.card.l, snow: W.snow }, drawGate, 72);
    return { L, gx, deco };
  });
  const folk = stops.map((s, i) => {
    const who = i ? "ow" : "om", X2 = { ...X, y: s.L.y };
    const a = figure(X2, who, s.L.x1 + 2, -side, { sprig: who === "om" });
    a.el.style.opacity = "0";
    return { a, X2, end: s.L.x1 + 2, gx: s.gx, L: s.L };
  });
  await wait(X, 300);
  await Promise.all(folk.map((f) => comeIn(f.X2, f.a, f.gx, null, "stand", f.L)));
  const L0 = stops[0].L, kid = figure({ ...X, y: L0.y }, "kid", L0.x0, side, { sprig: true, speed: Math.max(70, Math.abs(stops[0].gx - L0.x0) / 3) });
  kid.el.style.opacity = "0";
  pose(X, kid, "arm");
  basketOn(X, kid, B, false);
  // the child never walks past a neighbour: back the way it came
  for (let i = 0; i < stops.length; i++) {
    const s = stops[i], K = { ...X, y: s.L.y, L: s.L };
    kid.speed = Math.max(70, Math.abs(s.gx - s.L.x0) / 3) * (W.storm ? 1.4 : 1); // hurry in a storm
    let fresh = !i;
    if (i && stops[i - 1].L.c.el !== s.L.c.el) {
      // off at this card's end, on again at the next one's
      await goOut(X, kid, stops[i - 1].L.x0, "a0", stops[i - 1].L);
      C.place(kid, s.L.x0, s.L.y, side);
      fresh = true;
    }
    if (fresh) await comeIn(K, kid, s.gx - side * GAP, "a0", "arm", s.L);
    else await go(K, kid, s.gx - side * GAP, "a0", "arm", s.L);
    await giveTo({ ...K, mark: X.mark }, kid, folk[i].a, B);
    await wait(X, 300);
  }
  const last = stops[stops.length - 1];
  await goOut({ ...X, y: last.L.y }, kid, last.L.x0, "a0", last.L);
  await Promise.all(folk.map((f) => goOut(f.X2, f.a, f.end, "hw0", f.L)));
  stops.forEach((s, i) => retire(run, `gate${i}`));
}
// A card of 160 to 220 px: the door with its branches, one egg to one neighbour.
async function narrowScene(X, st) {
  const { card, W } = X, l = card.l, B = { ...roundStart(X.ctx), cover: W.rain }, house = st.house;
  const nx = l + Math.min(card.width - 40, 150), door = l + hx(15) + 1, end = l + card.width - 4;
  const om = figure(X, "om", end, -1, { sprig: true });
  om.el.style.opacity = "0";
  await comeIn(X, om, nx, null, "stand");
  await $(change(X, house, "door", true));
  const kid = figure(X, "kid", door, 1, { sprig: true });
  pose(X, kid, "arm");
  basketOn(X, kid, B, false);
  await $(showUp(X, kid, 350));
  await go(X, kid, nx - GAP, "a0", "arm");
  await giveTo(X, kid, om, B);
  await wait(X, 900);
  await go(X, kid, door, "a0", "arm");
  await $(vanish(X, kid, 350));
  await $(change(X, house, "door", false));
  await goOut(X, om, end, "hw0");
}
// The stove before the house: six white eggs come out red into the basket.
async function dyeScene(X, st) {
  const { C, W, S, card, run } = X, l = card.l, x0 = l + st.at;
  const stove = stand(run, "stove", card, { x: st.at, eggs: 6, loaf: 1, eave: W.rain }, drawStove, DH);
  const end = l + card.width - 14, speed = Math.max(70, (end - x0 - 150) / 3);
  const gran = figure(X, "gran", end, -1, { apron: true, sprig: true, speed }), kid = figure(X, "kid", end, -1, { sprig: true, speed });
  gran.el.style.opacity = kid.el.style.opacity = "0";
  await comeIn(X, gran, x0 + 160, null, "stand");
  pose(X, kid, "both", -1);
  const B = { eggs: 0, gone: 5, cover: false };
  basketOn(X, kid, B, true);
  await comeIn(X, kid, x0 + 206, "b0", "both");
  pose(X, gran, "stand", -1);
  await wait(X, 300);
  const P = (n) => (W.storm ? { pick: "lidPick", dip: "lidDip", lift: "lidLift", lay: "lidLay" }[n] : n);
  let spoon = null, lid = null;
  const spoonAt = (p, f, dx = 13) => { if (spoon) spoon.remove(); spoon = onHand(gran, S.spoon, "spoon", p, false, dx, -1, f); spoon.dataset.egg = f; };
  pose(X, gran, P("pick"));
  if (W.storm) lid = hold(gran, S.lid, "lid", handSpec("gran", "lidDip", true), [[-2, 3]]);
  spoonAt(P("pick"), 0);
  await wait(X, 500);
  for (let i = 0; i < 6; i++) {
    const k = i < 3 ? 1 : 0.55;
    pose(X, gran, P("pick"), -1);
    spoonAt(P("pick"), 0);
    await wait(X, 300 * k);
    set(stove, { eggs: 5 - i });
    spoonAt(P("pick"), 1);
    await wait(X, 500 * k);
    pose(X, gran, P("dip"));
    spoonAt(P("dip"), 1);
    X.mark("white");
    await wait(X, 450 * k);
    spoonAt(P("dip"), 3);
    await wait(X, 500 * k);
    pose(X, gran, P("lift"));
    spoonAt(P("lift"), 2);
    X.mark("red");
    await wait(X, 750 * k);
    // she turns with it; in front of everybody it goes from the spoon into
    // the basket
    gran.el.style.zIndex = "2";
    pose(X, gran, P("lay"), 1);
    spoon.remove();
    spoon = onHand(gran, S.spoon, "spoon", "lay", false, 6, -1, 2);
    spoon.dataset.egg = 2;
    await wait(X, 400 * k);
    spoonAt("lay", 0, 6);
    const falling = onHand(gran, S.handEgg, "egg", "lay", false, 13, -1, 1);
    await $(run.move(falling, [{ transform: "translate(0px,0px)" }, { transform: "translate(0px,0px)", offset: 0.2 }, { transform: "translate(0px,14px)" }], 550 * k + 150));
    B.eggs = i + 1;
    refill(B);
    falling.remove();
    await wait(X, 300 * k);
    gran.el.style.zIndex = "";
  }
  spoon.remove();
  // the bread on top, the cloth over it, and the child sets off
  if (lid) { // the lid first goes flat onto the pot
    pose(X, gran, "lidPick", -1);
    await wait(X, 300);
    lid.remove();
    set(stove, { lid: 1 });
  }
  pose(X, gran, "pick", -1);
  await wait(X, 300);
  set(stove, { loaf: 0 });
  const loaf = hold(gran, S.loaf, "bread", [12, 11], ENDS);
  await wait(X, 450);
  gran.el.style.zIndex = "2";
  loaf.remove();
  pose(X, gran, "lay", 1);
  const loaf2 = hold(gran, S.loaf, "bread", [13, 12], ENDS);
  await wait(X, 600);
  B.gone = 0;
  refill(B);
  loaf2.remove();
  gran.el.style.zIndex = "";
  X.mark("bread");
  await wait(X, 600);
  B.cover = true;
  refill(B);
  X.mark("cover");
  await wait(X, 700);
  pose(X, gran, "stand", 1);
  pose(X, kid, "both", 1);
  await goOut(X, kid, end, "b0");
  await goOut(X, gran, end);
  retire(run, "stove");
}
// At dawn: branches by the door, lovage on the sill, the sprigs tucked in.
async function greenScene(X, st) {
  const { S, card, W, run } = X, l = card.l, x0 = l + st.at, house = st.house;
  const end = l + card.width - 14, speed = Math.max(70, (end - x0 - 40) / 3);
  const gpa = figure(X, "gpa", end, -1, { speed });
  pose(X, gpa, "arm", -1);
  const held = [onHand(gpa, S.branch, "branch", "arm", false, 2, 8), onHand(gpa, S.branch, "branch", "arm", false, 9, 10)];
  gpa.el.style.opacity = "0";
  await comeIn(X, gpa, end - 36, "a0", "arm");
  for (let i = 0; i < 2; i++) {
    const bx = x0 + hx(BRANCH_AT[i]) + 1;
    await go(X, gpa, bx + 17, "a0", "arm");
    if (gpa.d > 0) pose(X, gpa, "arm", -1);
    held[i].remove();
    pose(X, gpa, "fix", -1);
    const one = onHand(gpa, S.branch, "branch", "fix", false, 0, -2 + 2);
    X.mark("fix");
    await wait(X, 900);
    await $(change(X, house, `b${i}`, true));
    one.remove();
    await wait(X, 700);
    pose(X, gpa, "arm");
  }
  // he steps back before the door, to leave her the window
  await go(X, gpa, x0 + 40, "a0", "arm");
  // she comes to the window with the lovage
  const gran = figure(X, "gran", end, -1, { speed });
  pose(X, gran, "sill", -1);
  const stalk = onHand(gran, S.lovage, "lovage", "sill", false, -6, 0);
  gran.el.style.opacity = "0";
  await comeIn(X, gran, x0 + hx(SILL) + 17, null, "sill");
  pose(X, gran, "sill", -1);
  await wait(X, 300);
  await $(change(X, house, "win", true));
  X.mark("open");
  await wait(X, 600);
  await $(change(X, house, "lovage", true));
  stalk.remove();
  X.mark("sill");
  await wait(X, 900);
  pose(X, gran, "stand", -1);
  await Promise.all([go(X, gran, x0 + 112, null, "stand"), go(X, gpa, x0 + 74, "a0", "arm")]);
  pose(X, gran, "stand", -1);
  // he tucks one, hands her one, she tucks hers
  const tuck = async (a, d) => {
    pose(X, a, "tuck", d);
    const s = onHand(a, S.sprig, "walnut", "tuck", false, -2, 4);
    X.mark("tuck");
    await wait(X, 800);
    s.remove();
    sprig(X, a);
    await wait(X, 400);
    pose(X, a, "stand", d);
  };
  const handTo = async (to, toD, fromD) => {
    pose(X, gpa, "extend", fromD);
    const s = onHand(gpa, S.sprig, "walnut", "extend", false, 2, 4);
    pose(X, to, "extend", toD);
    X.mark("hand");
    await wait(X, 800);
    s.remove();
    const t = hold(to, S.sprig, "walnut", handSpec(to.who, "extend", false), [[1, -3]], 0, 2, 4);
    await wait(X, 400);
    pose(X, gpa, "stand", fromD);
    return t;
  };
  pose(X, gpa, "stand", 1);
  await tuck(gpa, 1);
  const hers = await handTo(gran, -1, 1);
  hers.remove();
  await tuck(gran, -1);
  // the child runs out of the door
  await $(change(X, house, "door", true));
  const kid = figure(X, "kid", x0 + hx(15) + 1, 1, { speed: 110 });
  await $(showUp(X, kid, 350));
  await go(X, kid, x0 + 40, null, "stand");
  pose(X, gpa, "stand", -1);
  const its = await handTo(kid, 1, -1);
  await wait(X, 600); // the sprig in the child's own hand
  its.remove();
  await tuck(kid, 1);
  await wait(X, 600);
  await go(X, kid, x0 + hx(15) + 1, null, "stand");
  await $(vanish(X, kid, 350));
  await $(change(X, house, "door", false));
  await Promise.all([goOut(X, gpa, end), goOut(X, gran, end)]);
}
// Two old neighbours meet, greet, look out over the cards and part.
async function greetScene(X, st) {
  const { card } = X, l = card.l, lo = l + 16, hi = l + card.width - 16, speed = Math.max(60, card.width / 7);
  // before a house: to the right of its door and window
  const mid = l + (st.house ? Math.max(card.width / 2, st.at + 148) : card.width / 2);
  const a = figure(X, "gpa", lo, 1, { sprig: true, speed }), b = figure(X, "om", hi, -1, { sprig: true, speed });
  a.el.style.opacity = b.el.style.opacity = "0";
  await Promise.all([comeIn(X, a, mid - 22, null, "stand"), comeIn(X, b, mid + 22, null, "stand")]);
  await wait(X, 400);
  pose(X, a, "hail", 1);
  X.mark("greet");
  await say(X, a, 20);
  await wait(X, 500);
  pose(X, b, "hat", -1);
  await say(X, b, 25);
  await wait(X, 900);
  pose(X, a, "stand"); pose(X, b, "stand");
  await wait(X, 500);
  await go(X, b, mid + 10, null, "stand");
  pose(X, a, "stand", 1); pose(X, b, "stand", 1);
  X.mark("look");
  await wait(X, 2200);
  await Promise.all([goOut(X, a, lo), goOut(X, b, hi)]);
}
// The house at night or in the small hours: a cat on the doorstep.
async function quietScene(X, st) {
  const { C, S, card, run } = X, l = card.l, x0 = l + st.at, end = l + card.width - 18, night = cell(X.ctx) === 5;
  const cat = C.actor(S.cat, "cat", { speed: Math.max(50, (end - x0) / 4), cycle: 500, dress: (el) => LOOKS.dress(run, el, X.look, { umbrella: null, glow: 60 }) });
  C.place(cat, end, X.y, -1);
  C.pose(cat, 4, -1);
  cat.el.style.opacity = "0";
  const fallen = night ? C.actor(S.leaf, "leaf") : null;
  if (fallen) { C.place(fallen, x0 + 18, X.y, 1); C.pose(fallen, 0, 1); run.fx(fallen.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 }); }
  await Promise.all([$(showUp(X, cat)), $(C.walk(cat, X.L, x0 + (night ? 40 : 42)))]);
  for (let i = 0; i < 3; i++) {
    C.pose(cat, 5, -1);
    await wait(X, 500);
    C.pose(cat, 4, -1);
    await wait(X, 350);
  }
  C.pose(cat, 5, -1);
  await wait(X, 600);
  C.pose(cat, 6, -1);
  X.mark("curl");
  await wait(X, 5000);
  // it gets up and goes the way it came
  C.pose(cat, 4, -1);
  await wait(X, 500);
  const ms = ((end - cat.x) / cat.speed) * 1000;
  const out = async () => { await wait(X, Math.max(0, ms - 500)); await Promise.all([vanish(X, cat, 500), ...(fallen ? [vanish(X, fallen, 500)] : [])]); };
  await Promise.all([$(C.walk(cat, X.L, end)), out()]);
}

// ---- no card wide enough: along the bottom of the screen
async function walkScene(X) {
  const { C, S, W } = X, w = innerWidth, d = X.side, c = cell(X.ctx), L = null;
  const at = (u) => (d > 0 ? u : w - u), speed = Math.max(70, w / 8);
  if (c === 0 || c === 5) {
    const cat = C.actor(S.cat, "cat", { speed, cycle: 500 });
    C.place(cat, at(-20), X.y, d);
    await $(C.walk(cat, L, at(w + 40)));
    return;
  }
  if (c === 1) {
    const gpa = figure(X, "gpa", at(-24), d, { speed });
    pose(X, gpa, "arm", d);
    onHand(gpa, S.branch, "branch", "arm", false, 2, 8);
    onHand(gpa, S.branch, "branch", "arm", false, 9, 10);
    await go(X, gpa, at(w + 40), "a0", "arm", L);
    return;
  }
  const B = { ...roundStart(X.ctx), cover: W.rain };
  const kid = figure(X, "kid", at(-24), d, { sprig: true, speed }), om = figure(X, "om", at(w + 24), -d, { sprig: true, speed });
  pose(X, kid, "arm", d);
  basketOn(X, kid, B, false);
  const mid = w / 2 - 20;
  await Promise.all([go(X, kid, at(mid), "a0", "arm", L), go(X, om, at(mid + GAP), null, "stand", L)]);
  om.el.style.zIndex = "2";
  pose(X, kid, "reach");
  await wait(X, 500);
  B.eggs -= 1;
  if (!B.cover) refill(B);
  pose(X, kid, "offer");
  const e = hold(kid, S.handEgg, "egg", [12, 13], UNDER, 1);
  X.mark("offer");
  await say(X, kid);
  pose(X, om, "take");
  const theirs = hold(om, S.handEgg, "egg", [13, 13], SIDES, 1);
  await wait(X, 600);
  e.remove();
  await say(X, om);
  pose(X, kid, "arm");
  pose(X, om, "home");
  theirs.remove();
  hold(om, S.handEgg, "egg", [-5, 13], UNDER, 1);
  await wait(X, 600);
  // nobody walks through anybody: each goes back the way they came
  await Promise.all([go(X, kid, at(-60), "a0", "arm", L), go(X, om, at(w + 60), "ho0", "home", L)]);
}

// ---- one sequence
const cardsNow = (run) => DECOR.forPass(run.owner);
function pickCard(run, key, cards, minW, w, up) {
  const st = run.is, had = st[key] && cards.find((c) => c.el === st[key] && c.width >= minW && c.room >= up);
  if (had) return had;
  const list = blankFirst(upperCards(cards.filter((c) => c.room >= up), minW, 0.92), { w, up });
  if (list[0]) st[key] = list[0].el;
  return list[0] || null;
}
// the cards of a scene: → { card, form, gates } or null (the walk)
function layStage(run, scene, ctx, W) {
  const cards = cardsNow(run), day = cell(ctx) === 2 || cell(ctx) === 3;
  const greet = scene === "greet";
  let card = pickCard(run, "home", cards, 220, HW + 8, 72);
  if (greet && !card) {
    const meet = pickCard(run, "meet", cards, 160, 150, 60);
    return meet ? { card: meet, form: "meet" } : null;
  }
  if (!card) card = day ? pickCard(run, "narrow", cards, 160, 150, 72) : null;
  if (!card) return null;
  const form = formOf(scene, card.width, ctx);
  if (form === "walk") return null;
  const on = dressed(ctx) && scene !== "green", at = form === "narrow" ? 0 : Math.max(0, Math.min(8, card.width - 220));
  const house = stand(run, "house", card, { x: at, b0: on, b1: on, lovage: on, win: false, door: false, lit: cell(ctx) === 0 || cell(ctx) === 5 || cell(ctx) === 4, glow: W.glow, snow: W.snow, wind: W.wind, storm: W.storm }, drawHouse, DH);
  const st = { card, form, at, house, gates: [] };
  if (scene === "give" && form === "house") {
    const free = (min) => cards.filter((c) => c.el !== card.el && c.width >= min && c.room >= 66 && Math.abs(c.top - card.top) + Math.abs(c.left - card.left) > 8);
    const others = blankFirst(free(220).length > 1 ? free(220) : free(110), { w: 60, up: 68 });
    const two = others.slice(0, 2).sort((a, b) => a.top - b.top || a.left - b.left);
    if (!two.length) st.gates = [{ card, frac: 0.95 }];
    else st.gates = two.map((c) => ({ card: c, frac: 0.95 }));
    if (two.length === 1 && two[0].width >= 250) st.gates = [{ card: two[0], frac: 0.42 }, { card: two[0], frac: 0.95 }];
  }
  return st;
}
async function play(run, ctx) {
  run.is = run.is || { side: -1, d: {} };
  run.is.side = -run.is.side;
  if (!(await run.settle(1200))) return;
  const D = diaryOf(run, "isDate", {}), c = cell(ctx), n = D.st[`n${c}`] || 0;
  diaryMark(D, `n${c}`, n + 1);
  const W = weatherOf(ctx), scene = planOf(ctx, n), st = layStage(run, scene, ctx, W);
  if (!st) { retire(run, "house"); retire(run, "stove"); }
  const card = st && st.card;
  const L = card ? cardLeg(card, 1, 4) : edgeLeg(run.is.side, 40);
  const act = !st ? "walk" : st.form === "narrow" ? "narrow" : scene;
  run.stage.dataset.isScene = act;
  await castPass(run, { legs: card ? [L] : null, side: run.is.side, speed: 70, cycle: 560, stand: POSE.stand }, async (C) => {
    const X = { run, ctx, W, C, L, card, S: { ...sprites(), handEgg: eggArt(HAND_EGG) }, look: LOOKS.of(ctx), speed: W.storm ? 100 : 70, y: L.y, side: run.is.side, mark: (m) => { run.stage.dataset.isBeat = m; } };
    if (!st) return walkScene(X);
    await wait(X, 500);
    await { green: greenScene, dye: dyeScene, give: giveScene, greet: greetScene, quiet: quietScene, narrow: narrowScene }[act](X, st);
    return true;
  });
  await run.sleep(900);
}

defineSeason({
  id: "ispas-ro",
  name: "Înălțarea Domnului (Ispas)",
  aka: ["Ziua Eroilor"],
  since: "0.3.7",
  cultures: ["romania"],
  region: "nationwide",
  date: DATE.orthodoxEaster(39),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
    decor: { name: "the house", id: "ispas-house", min: 1 },
  },
  internals: { ART, IS_PAL, POSES, POSE, SHEETS, armOf, BASKET, HOUSE, sceneOf, planOf, weatherOf, sheetOf, dressed, roundStart, formOf, basketAt },
});

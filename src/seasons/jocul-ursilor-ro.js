// jocul-ursilor-ro: Jocul Urșilor, 31 December in Moldova (dancers in whole brown bear costumes with red tassels by the ears go from gate to gate behind a keeper with a drum; in the yard they stamp and sway, the keeper lifts his cap and wishes a good year, a braided loaf is handed over; in the morning the keeper takes down the drum, in the small hours a dog lies under it)
//
// The bears are people in costume: upright, two legs, the bear's head on top
// of the wearer's, dark shadow where the wearer looks out, dark boots under
// the fur. Nobody is seen getting into a costume or out of one. The keeper
// wears a plain coat and fur cap and carries a drum; no rope, no chain, no
// live bear. The loaf, the late cub, the dog and the rest on the wall are the
// show's own.

// ---- art
const UR_PAL = {
  ...PAL,
  x: "#6b4428", X: "#4c2f1a", q: "#b98b5e", H: "#1d1411", B: "#221e1e", E: "#55504d", c: "#eadfc4",
  D: "#5a3a1e", S: "#ecdcb2", C: "#3d4150", V: "#4b5d4a", F: "#8c7760", f: "#66543f", M: "#a35a4a", T: "#8b6b45",
  O: "#8a8766", o: "#5f5d44", j: "#7d3f3a", J: "#46364a", m: "#c59a3c", N: "#9fb6d6", Z: "#8f8b86", z: "#6d6863", h: "#5b3a22", G: "#9a9a9a",
  Q: "#48291a", Y: "#d3d6e0", I: "#4f75aa", 1: "#e9cf94", 2: "#f6eed6",
};
const UR_WET = { ...UR_PAL, x: "#54351f", X: "#392314", q: "#9a724b", C: "#30333f", V: "#3a4a3a", j: "#62312e" };

// A bear costume's measures: W × H on the grid, half widths about the middle.
const BIG = { W: 30, H: 30, ear: [4, 6], head: [5, 6, 6, 6, 6, 5], eye: 3, muz: [4, 6, 3], dark: [9, 10, 4], side: 6, sh: 8, torso: [14, 21, 7], arm: 10, leg: [22, 25], boot: 26, tas: 9, sit: 2 };
const CUB = { W: 26, H: 24, ear: [3, 5], head: [4, 5, 5, 5, 4], eye: 2, muz: [4, 5, 2], dark: [8, 9, 3], side: 5, sh: 6, torso: [12, 16, 5], arm: 8, leg: [17, 19], boot: 20, tas: 8, sit: 1 };
const TASSEL = [".rrr.", "rrrrr", "rdrdr", "rdrdr", "rdrdr", "r.r.r"];
const TASSEL_S = [".rr.", "rrrr", "drdr", "drdr", "r.r."];
// o: lean (px of the upper body), drop (px down), lift ["L" | "R", px], tx
// (tassels' swing), wind (tassels and hem), arm ("up" | "low"), staff, sit,
// only ("tassels", or "snow": what lies on the shoulders in this pose).
function bear(m, o = {}) {
  const g = grid(m.W, m.H), mid = m.W / 2, lean = o.lean || 0, sit = o.sit ? m.sit : 0, drop = (o.drop || 0) + sit;
  const P = (x, y, ch) => px(g, x + lean, y + drop, ch), R = (a, b, y, ch) => { for (let x = a; x <= b; x++) P(x, y, ch); };
  const sym = (half, y, ch) => R(mid - half, mid + half - 1, y, ch);
  const cub = m === CUB, [d0, d1, dh] = m.dark, [t0, t1, th] = m.torso, wind = o.wind || 0;
  const tassel = (x, y) => (cub ? TASSEL_S : TASSEL).forEach((row, j) => [...row].forEach((c, i) => c !== "." && P(x + i + (o.tx || 0) + (wind && j > 1 ? wind * 2 : wind), y + j, c)));
  const tassels = () => { tassel(mid - m.tas - (cub ? 1 : 2), 2); tassel(mid + m.tas - 3, 2); };
  if (o.only === "tassels") { tassels(); return out(g); }
  if (o.only === "snow") { // a little on the two shoulders, none on the head
    const [, top] = m.dark;
    for (const side of [-1, 1]) for (let i = 0; i < 3; i++) {
      const x = side < 0 ? mid - m.sh - 1 + i : mid + m.sh - i;
      P(x, top + 2, "N"); if (i) P(x, top + 3, "n");
    }
    return out(g);
  }
  // legs and boots (drawn first: the fur hem lies over the legs); sitting
  // they are drawn last, the knees forward and apart
  const legAt = (side) => (side < 0 ? [mid - (cub ? 5 : 6), mid - 2] : [mid + 1, mid + (cub ? 4 : 5)]);
  const boot = (a, b, by) => {
    hl(g, a, b, by, "E");
    for (let y = by + 1; y < by + 3; y++) hl(g, a, b, y, "B");
    hl(g, a, b + 2, by + 3, "B");
  };
  if (!o.sit) for (const side of [-1, 1]) {
    const lift = o.lift && (o.lift[0] === "L" ? -1 : 1) === side ? o.lift[1] : 0, [a, b] = legAt(side), out2 = lift > 2 ? side * 2 : 0;
    for (let y = m.leg[0]; y <= m.leg[1] - lift; y++) hl(g, a + out2, b + out2, y, "x");
    boot(a + out2, b + out2, m.boot - lift);
  }
  // arms behind the body's edge
  const arm = (side) => {
    const x = side < 0 ? mid - m.arm : mid + m.arm - 3, top = d1 + 2, bot = t1;
    const which = side > 0 ? (o.staff ? "staff" : o.arm) : null;
    if (which === "up" || which === "low") {
      const py = which === "up" ? d0 - 1 : d0 + 1, ex = mid + m.arm;
      for (let i = 0; i < 3; i++) R(mid + m.side - 1 + i, mid + m.side + 1 + i, top + 1 - i, "x");
      for (let y = py + 2; y <= top; y++) R(ex - 1, ex + 1, y, "x");
      for (let y = py; y <= py + 2; y++) R(ex - 1, ex + 2, y, "q");
      for (const i of [0, 2]) P(ex + i - 1, py - 1, "c");
      return;
    }
    if (which === "staff") {
      const hy = t0 + 1;
      for (let y = top; y <= hy + 1; y++) R(x, x + 2, y, "x");
      R(x + 1, x + 4, hy, "x");
      R(x + 2, x + 4, hy + 1, "x");
      return;
    }
    for (let y = top; y <= bot; y++) R(x + (y === top && side < 0 ? 1 : 0), x + 2 - (y === top && side > 0 ? 1 : 0), y, "x");
    R(x, x + 2, bot - 1, "q");
    R(x, x + 2, bot, "q");
    for (const i of [0, 2]) P(x + i, bot + 1, "c");
  };
  arm(-1); arm(1);
  // the fur body: shoulders, torso, ragged hem
  sym(m.sh - 1, d1 + 1, "x");
  for (let y = d1 + 2; y < t0; y++) sym(m.sh, y, "x");
  for (let y = t0; y <= t1; y++) sym(th, y, "x");
  for (let x = mid - th; x < mid + th; x += 2) P(x + wind, t1 + 1, "x");
  for (let y = t0; y <= t1; y++) { P(mid - th, y, "X"); P(mid + th - 1, y, "X"); }
  for (const [dx, dy] of [[-4, 0], [2, 1], [-1, 3], [3, 4], [-5, 5], [0, 6], [4, 7]]) if (t0 + dy <= t1) { P(mid + dx, t0 + dy, "X"); P(mid + dx + wind, t0 + dy + 1, "X"); }
  // the fur of the bear's neck falling beside the wearer's face, and the face: only shadow
  for (let y = d0 - 1; y <= d1; y++) sym(m.side, y, "x");
  // where the wearer looks out: a low soft shadow, the fur's edge at both
  // its sides (no lips, no teeth)
  for (let y = d0; y <= d1; y++) sym(y === d0 ? dh : dh - 1, y, "Q");
  for (let y = d0 - 1; y <= d1 + 1; y++) { P(mid - dh - 1, y, "T"); P(mid + dh, y, "T"); }
  // the costume's laced front
  for (let y = t0 + 2; y <= t1 - 1; y++) { P(mid - 1, y, y % 2 ? "T" : "X"); P(mid, y, y % 2 ? "X" : "T"); }
  // the bear's head on top, like a hood: round ears, skull, two small eyes,
  // a lighter muzzle with the dark nose on it
  const [e0, e1] = m.ear;
  for (const side of [-1, 1]) {
    const a = side < 0 ? mid - e1 : mid + e0 - 1, b = side < 0 ? mid - e0 : mid + e1 - 1;
    R(a + 1, b - 1, 0, "x"); R(a, b, 1, "x"); R(a + 1, b - 1, 1, "q"); R(a, b, 2, "x");
  }
  m.head.forEach((h, i) => sym(h, 2 + i, "x"));
  P(mid - m.eye - 1, m.eye, "H"); P(mid + m.eye, m.eye, "H");
  for (let y = m.muz[0]; y <= m.muz[1]; y++) sym(m.muz[2] - (y === m.muz[0] ? 1 : 0), y, "q");
  sym(1, m.muz[0], "H");
  tassels();
  if (o.sit) { // the thighs out to both sides, the shins down and apart
    const top = t1 + drop, far = cub ? 7 : 9, w = cub ? 3 : 4;
    for (const side of [-1, 1]) {
      const a = side < 0 ? mid - far : mid + far - 1 - w, b = a + w;
      const ta = side < 0 ? a : mid + 1, tb = side < 0 ? mid - 2 : b;
      hl(g, ta, tb, top, "X"); hl(g, ta, tb, top + 1, "q"); hl(g, ta, tb, top + 2, "x");
      for (let y = top + 3; y < m.boot; y++) hl(g, a, b, y, "x");
      boot(a, b, m.boot);
    }
  }
  // the stout stick he leans on, its foot on the ground
  if (o.staff && !o.sit) {
    const x = mid + m.arm + 1, hy = t0 + 1 + (o.drop || 0);
    for (let y = hy - 1; y < m.H; y++) { px(g, x, y, "l"); px(g, x + 1, y, "D"); }
    hl(g, x - 1, x + 2, hy, "q"); hl(g, x - 1, x + 2, hy + 1, "q");
    px(g, x - 1, hy - 1, "c");
  }
  if (o.staff && o.sit) for (let y = t0 + 1 + drop; y < m.H; y++) { px(g, mid + m.arm + 1 + lean, y, "l"); px(g, mid + m.arm + 2 + lean, y, "D"); }
  return out(g);
}
// Frames: 0–3 walk (a heavy roll), 4, 5 and 6 standing, 7 left foot raised,
// 8 stamped left, 9 right raised, 10 stamped right, 11 and 12 a paw lifted,
// 13 the shoulders up (out of breath), 14 and 15 sitting, 16 and 17 sitting
// with a paw fanning.
const BEAR_POSES = [
  { lean: -1, lift: ["R", 2], tx: 1 }, {}, { lean: 1, lift: ["L", 2], tx: -1 }, {}, {}, {}, {},
  { lean: 1, lift: ["L", 4], tx: -1 }, { lean: -2, drop: 1, tx: 2 }, { lean: -1, lift: ["R", 4], tx: 1 }, { lean: 2, drop: 1, tx: -2 },
  { arm: "up" }, { arm: "low", tx: 1 }, { drop: -1 }, { sit: true }, { sit: true, tx: 1 }, { sit: true, arm: "up" }, { sit: true, arm: "low" },
];
const bearSheet = (m, more = {}) => BEAR_POSES.map((p) => bear(m, { ...p, ...more }));
// Snow on the shoulders, following each pose's own lean and drop (an overlay
// on the outlined grid); none while the bear sits.
const bearSnow = (m) => BEAR_POSES.map((p) => {
  const g = grid(m.W + 2, m.H + 2);
  if (!p.sit) bear(m, { ...p, only: "snow" }).forEach((row, y) => [...row].forEach((c, x) => c !== "." && px(g, x + 1, y + 1, c)));
  return out(g);
});

// The people, 30 × 24, facing right. o: coat, drum, raise (the drum pulled
// up on its strap), stick, bag, loaves, hood, open, cap lifted, arms, legs
// (0 stand, 1, 2), sit.
const PW = 30, PH = 24;
// A braided loaf, 8 × 5, drawn into the hands that hold it.
const LOAF = ["..DDDD..", ".DmymyD.", "DymymymD", "DmymymyD", ".DDDDDD."];
const loafAt = (g, x, y) => LOAF.forEach((row, j) => [...row].forEach((c, i) => c !== "." && px(g, x + i, y + j, c)));
// A round drum seen a little from the side: light skin, dark rim, its depth behind.
function drumOn(g, cx, cy) {
  for (let y = -5; y <= 5; y++) for (let x = -7; x <= 5; x++) {
    const d = x * x + y * y, back = (x + 2) * (x + 2) + y * y;
    if (d <= 22) px(g, cx + x, cy + y, d <= 13 ? "2" : "D");
    else if (back <= 22) px(g, cx + x, cy + y, "T");
  }
}
// His hood, in the coat's cloth, a light edge round the face, a point behind.
function hoodOn(g, sit, coat) {
  const [P, H, V] = pen(g);
  P(5, 8 + sit, coat); H(5, 6, 9 + sit, coat);
  H(8, 13, 1 + sit, coat); H(7, 14, 2 + sit, coat); H(6, 15, 3 + sit, coat);
  for (let y = 4; y <= 9; y++) H(6, 7, y + sit, coat);
  H(6, 15, 10 + sit, coat);
  V(8, 4 + sit, 9 + sit, "Y"); H(9, 13, 3 + sit, "Y"); V(14, 4 + sit, 9 + sit, "Y");
}
function person(o = {}) {
  const g = grid(PW, PH), [P, H, V] = pen(g), sit = o.sit ? 2 : 0, up = o.sit ? -1 : 0;
  const coat = o.coat || "C", cap = o.cap || "F", capD = o.capD || "f";
  const arm = (pts, ...hands) => {
    for (let i = 1; i < pts.length; i++) { line(g, pts[i - 1][0], pts[i - 1][1] + sit, pts[i][0], pts[i][1] + sit, coat); line(g, pts[i - 1][0], pts[i - 1][1] + 1 + sit, pts[i][0], pts[i][1] + 1 + sit, coat); }
    for (const hand of hands) { H(hand[0], hand[0] + 1, hand[1] + sit, "s"); H(hand[0], hand[0] + 1, hand[1] + 1 + sit, "s"); }
  };
  // legs and boots
  if (o.sit) {
    H(9, 20, 19, "B"); H(9, 20, 20, "B");
    H(17, 20, 21, "B"); H(17, 20, 22, "k"); H(17, 21, 23, "k");
  } else {
    const [a, b] = [[0, 0], [-2, 2], [1, -1]][o.legs || 0];
    for (let y = 19; y <= 23; y++) {
      const k = (y - 19) / 4, xa = 8 + Math.round(a * k), xb = 12 + Math.round(b * k), ch = y >= 22 ? "k" : "B";
      H(xa, xa + 2 + (y === 23 ? 1 : 0), y, ch); H(xb, xb + 2 + (y === 23 ? 1 : 0), y, ch);
    }
  }
  // the coat
  for (let y = 10; y <= 18 - (o.sit ? 2 : 0); y++) H(y < 11 ? 8 : 7, y > 15 ? 15 : 14, y + sit, coat);
  if (o.open) V(12, 11 + sit, 17, "w");
  else for (const y of [12, 14, 16]) P(12, y + sit, "k");
  // the head: face forward of the hair, two eyes, a small mouth
  for (let y = 4; y <= 9; y++) H(8, y > 7 ? 13 : 14, y + sit, "s");
  V(7, 4 + sit, 8 + sit, "h"); V(8, 4 + sit, 7 + sit, "h");
  P(11, 5 + sit + up, "k"); P(13, 5 + sit + up, "k");
  H(12, 13, 8 + sit + up, "M");
  const fur = (x, y) => { H(x + 1, x + 6, y, cap); H(x, x + 7, y + 1, cap); H(x, x + 7, y + 2, cap); H(x, x + 7, y + 3, capD); for (const [dx, dy] of [[2, 1], [5, 2], [3, 0], [6, 1]]) P(x + dx, y + dy, capD); };
  if (o.lifted) { for (let y = 2; y <= 3; y++) H(8, 14, y + sit, "h"); H(9, 12, 1 + sit, "h"); }
  else if (o.hood) hoodOn(g, sit, coat);
  else fur(7, sit);
  // the bag on the far shoulder, hanging at the hip, its top open
  const low = sit - (o.sit ? 2 : 0);
  const pouch = () => {
    for (let y = 15; y <= 19; y++) H(y === 19 ? 3 : 2, y === 19 ? 6 : 7, y + low, "O");
    H(2, 7, 17 + low, "o");
    P(2, 14 + low, "O"); H(3, 6, 14 + low, "B"); P(7, 14 + low, "O");
  };
  if (o.bag) { line(g, 13, 10 + sit, 6, 14 + sit, "T"); pouch(); }
  if (o.bag && o.loaves) for (let i = 0; i < Math.min(3, o.loaves); i++) { H(2 + i * 2, 3 + i * 2, 12 + low, "m"); H(2 + i * 2, 3 + i * 2, 13 + low, "y"); H(2 + i * 2, 3 + i * 2, 14 + low, "D"); }
  const [dx, dy] = o.sit ? [17, 16] : [19, 18 - (o.raise || 0)];
  const a = o.arms || "rest";
  if (o.drum) { if (a !== "pull") line(g, 9, 10 + sit, dx - 1, dy - 5, "T"); drumOn(g, dx, dy); }
  // a light wooden stick with a round head
  const stick = (x0, y0, x1, y1) => { line(g, x0, y0, x1, y1, "1"); H(x1, x1 + 1, y1 - 1, "2"); H(x1, x1 + 1, y1, "2"); };
  const tucked = () => line(g, 2, 15, 13, 12, "1");
  if (o.whistle) {
    const held = a === "rest";
    if (held) { line(g, 13, 8 + sit, 20, 12 + sit, "l"); line(g, 13, 9 + sit, 20, 13 + sit, "D"); arm([[9, 11], [12, 14], [15, 11]], [15, 10]); arm([[12, 11], [16, 14], [18, 13]], [18, 11]); }
    else { arm([[10, 11], [12, 15]], [12, 15]); line(g, 13, 16 + sit, 19, 14 + sit, "l"); line(g, 13, 17 + sit, 19, 15 + sit, "D"); }
  } else if (a === "rest") { arm([[10, 11], [12, 14], [14, 12]], [14, 11]); if (o.drum) stick(16, 12 + sit, 20, 10 + sit); }
  else if (a === "ready") { arm([[10, 11], [13, 14], [17, 12]], [17, 12]); if (o.drum) stick(19, 12 + sit, 23, 8 + sit); }
  else if (a === "beat") {
    arm([[10, 11], [12, 14], [14, 12]], [14, 11]); stick(16, 12 + sit, 20, 15);
    for (const [x, y] of [[25, 14], [26, 15], [26, 16], [26, 17], [25, 18]]) P(x, y, "y");
  } else if (a === "atcap") { arm([[10, 11], [15, 12], [16, 7], [14, 3]], [13, 1]); tucked(); }
  else if (a === "lifted") { arm([[11, 11], [16, 12], [18, 8]], [18, 5]); fur(16, 1); H(18, 19, 5, "s"); tucked(); }
  // the loaf: his hands out under her end of it, then his, into the bag
  else if (a === "recv") { tucked(); arm([[10, 11], [16, 15], [21, 14]], [21, 14], [25, 14]); }
  else if (a === "hold") { tucked(); loafAt(g, 20, 9); arm([[10, 11], [16, 15], [21, 14]], [21, 14], [25, 14]); }
  else if (a === "carry") { tucked(); loafAt(g, 9, 9); arm([[9, 11], [7, 15], [10, 14]], [10, 14], [14, 14]); }
  else if (a === "over") { tucked(); loafAt(g, 1, 9); arm([[10, 11], [9, 15], [5, 14]], [3, 14], [6, 14]); }
  else if (a === "in") { tucked(); loafAt(g, 1, 12); pouch(); arm([[10, 11], [10, 15], [7, 13]], [6, 12]); }
  else if (a === "strap") { line(g, 9, 10, 15, 11, "T"); arm([[10, 11], [12, 15], [14, 12]], [14, 11]); }
  else if (a === "pull") { line(g, 9, 10, 17, 12, "T"); line(g, 17, 12, dx, dy - 5, "T"); arm([[10, 11], [13, 14], [17, 12]], [17, 11]); }
  else if (a === "tassel") { arm([[11, 11], [16, 13], [22, 12]], [22, 11]); }
  else if (a === "up") { arm([[11, 11], [18, 11], [23, 7]], [23, 5]); }
  else if (a === "down") { arm([[10, 11], [9, 15]], [9, 16]); }
  return out(g);
}
// The keeper's frames: 0–3 walk (beating as he goes), 4, 5, 6 standing, 7 the
// stick a little up, 8 the beat, 9 his hand at his cap, 10 the cap lifted,
// 11 his hands under the loaf, 12 the loaf in his hands, 13 carried back, 14
// sitting, looking up, 15 a hand on the strap, 16 a hand to a tassel, 17
// reaching up for the drum, 18 the strap pulled, the drum coming up, 19 the
// loaf over the bag, 20 going in.
const KEEPER_POSES = [
  { legs: 1, arms: "ready" }, { arms: "ready" }, { legs: 2, arms: "beat" }, { arms: "rest" }, {}, {}, {},
  { arms: "ready" }, { arms: "beat" }, { arms: "atcap" }, { arms: "lifted", lifted: true }, { arms: "recv" }, { arms: "hold" }, { arms: "carry" },
  { sit: true }, { arms: "strap" }, { arms: "tassel" }, { arms: "up" }, { arms: "pull", raise: 2 }, { arms: "over" }, { arms: "in" },
];
const keeperSheet = (o) => KEEPER_POSES.map((p) => person({ bag: true, drum: true, ...p, ...o }));
// The keeper before he has taken the drum down: the same frames without drum and stick.
const bareSheet = (o) => KEEPER_POSES.map((p) => person({ bag: true, ...p, ...o, drum: false, arms: ["ready", "beat", "rest"].includes(p.arms) || !p.arms ? "down" : p.arms }));
// The whistle player: 0–3 walk playing, 4–6 playing, 7 the pipe lowered, 14 sitting.
const PIPER_POSES = [{ legs: 1 }, {}, { legs: 2 }, {}, {}, {}, {}, { arms: "low" }, {}, {}, {}, {}, {}, {}, { sit: true, arms: "low" }];
const piperSheet = (o) => PIPER_POSES.map((p) => person({ whistle: true, coat: "V", cap: "Z", capD: "z", ...p, ...o }));
// Snow on the shoulders of a person (an overlay on the outlined grid).
const manSnow = KEEPER_POSES.map((p) => {
  const g = grid(PW + 2, PH + 2), [, H] = pen(g), s = p.sit ? 2 : 0;
  for (const [a, b] of [[7, 9], [15, 16]]) { H(a, b, 10 + s, "N"); H(a, b, 11 + s, "n"); H(a, b, 12 + s, "N"); }
  return out(g);
});

// The woman at the gate, 24 × 22, the loaf in both hands at her belt: 0 held
// close, 1 empty hands, 2 held out, 3 hands out, empty. shawl: over her head
// and shoulders in the wet.
const WOMAN = (shawl) => ["hold", "down", "give", "out"].map((m) => woman(m, shawl));
const CHILD = (hood) => [0, 1, 2].map((w) => child(w, hood));
function woman(mode, shawl) {
  const g = grid(24, 22), [P, H, V] = pen(g);
  for (let y = 12; y <= 19; y++) H(y > 16 ? 5 : 6, y > 16 ? 14 : 13, y, "J");
  H(7, 8, 20, "B"); H(11, 12, 20, "B"); H(7, 9, 21, "k"); H(11, 13, 21, "k");
  for (let y = 8; y <= 13; y++) H(6, 13, y, "j");
  H(8, 12, 1, "u"); H(7, 13, 2, "u");
  for (let y = 3; y <= 6; y++) { H(6, 8, y, "u"); H(9, 13, y, "s"); }
  P(13, 3, "u"); P(10, 4, "k"); P(12, 4, "k"); H(11, 12, 6, "M");
  H(7, 12, 7, "u");
  if (shawl) { H(8, 13, 0, "z"); H(6, 14, 1, "z"); H(5, 14, 2, "z"); V(6, 3, 8, "z"); V(5, 3, 11, "z"); for (let y = 8; y <= 12; y++) H(5, 9, y, "z"); for (let y = 3; y <= 7; y++) H(6, 8, y, "z"); P(13, 3, "z"); V(8, 3, 7, "Y"); H(9, 13, 2, "Y"); V(14, 3, 6, "Y"); }
  const arm = (x, y, hx, hy) => { line(g, 9, 9, x, y, "j"); line(g, 9, 10, x, y + 1, "j"); line(g, x, y, hx, hy, "j"); };
  const hands = (y, ...xs) => { for (const x of xs) { H(x, x + 1, y, "s"); H(x, x + 1, y + 1, "s"); } };
  if (mode === "hold") { arm(10, 13, 14, 12); loafAt(g, 9, 7); hands(12, 9, 14); }
  else if (mode === "give") { arm(12, 13, 17, 12); loafAt(g, 14, 7); hands(12, 14, 18); }
  else if (mode === "out") { arm(12, 13, 17, 12); hands(12, 14, 18); }
  else { V(9, 9, 14, "j"); V(10, 9, 14, "J"); P(9, 15, "s"); P(12, 15, "s"); V(12, 9, 14, "j"); }
  return out(g);
}
// The child, 18 × 17: 0 standing, 1 and 2 waving with the outer arm (the
// elbow bent, the hand clear of the head).
function child(wave, hood) {
  const g = grid(18, 17), [P, H, V] = pen(g);
  H(5, 7, 14, "J"); H(9, 11, 14, "J"); H(5, 7, 15, "J"); H(9, 11, 15, "J"); H(5, 8, 16, "k"); H(9, 12, 16, "k");
  for (let y = 8; y <= 13; y++) H(5, 11, y, "m");
  for (let y = 4; y <= 7; y++) { P(5, y, "h"); H(6, 11, y, "s"); }
  P(8, 5, "k"); P(10, 5, "k"); H(9, 10, 7, "M");
  if (hood) { // a blue cloth hood, a light edge round the face, a point behind
    P(3, 1, "I"); H(3, 4, 2, "I"); H(6, 10, 1, "I"); H(5, 11, 2, "I"); H(4, 11, 3, "I");
    for (let y = 4; y <= 7; y++) H(4, 5, y, "I");
    H(4, 11, 8, "I"); V(6, 4, 7, "Y"); H(7, 11, 3, "Y"); V(12, 4, 7, "Y");
  } else { H(6, 10, 1, "e"); H(5, 11, 2, "e"); H(5, 11, 3, "e"); P(8, 0, "e"); }
  V(11, 9, 12, "T"); P(11, 13, "s");
  if (wave) {
    const d = wave === 2 ? 1 : 0;
    line(g, 5, 10, 2, 11, "m"); line(g, 5, 11, 2, 12, "m"); V(2, 7, 11, "m"); V(1, 8, 11, "m"); H(1 - d, 2 - d, 5, "s"); H(1 - d, 2 - d, 6, "s");
  } else { V(6, 9, 12, "T"); P(6, 13, "s"); }
  return out(g);
}
// The dog, 20 × 12, facing right: 0 and 1 trotting, 2 lying head down, 3 head up.
function dog(f) {
  const g = grid(20, 12), [P, H, V] = pen(g), lie = f > 1;
  const y = lie ? 6 : 3;
  for (let r = 0; r < 4; r++) H(3, 13, y + r, "T");
  P(2, y, "T"); P(1, y - 1, "T"); P(1, y - 2, "T");
  const hy = f === 2 ? 6 : f === 3 ? 2 : 1;
  for (let r = 0; r < 4; r++) H(13, 16, hy + r, "T");
  H(16, 18, hy + 2, "l"); H(16, 18, hy + 3, "l"); P(18, hy + 2, "k"); P(15, hy + 1, "k"); V(13, hy - 1, hy + 2, "h");
  if (f === 3) V(12, 4, 6, "T");
  if (lie) { H(11, 17, 10, "l"); H(3, 6, 10, "h"); H(1, 5, 11, "T"); }
  else { const s = f ? 1 : 0; for (const [x, dx] of [[3, -s], [6, s], [10, -s], [13, s]]) { V(x, 7, 8, "T"); V(x + dx, 9, 10, "T"); H(x + dx, x + dx + 1, 11, "h"); } }
  return out(g);
}
// The drum hung by its strap and in the hand, 12 × 16.
const drumHung = (strap) => { const g = grid(12, 16); if (strap) { line(g, 8, 2, 8, 8, "1"); line(g, 6, 0, 3, 7, "T"); line(g, 6, 0, 9, 7, "T"); } drumOn(g, 6, 11); return out(g); };
// A gate with its leaf swung open and a piece of fence, 58 × 32. rail: the
// high rail the drum hangs on; snow: lying on the posts, the fence, the ground.
function gate(rail, snow) {
  const g = grid(58, 32), [P, H, V] = pen(g);
  const post = (x) => { for (let y = 2; y < 32; y++) { P(x, y, "l"); P(x + 1, y, "b"); P(x + 2, y, "a"); } H(x - 1, x + 3, 2, "a"); H(x, x + 2, 1, "b"); P(x + 1, 0, "b"); };
  const picket = (x, top) => { V(x, top + 1, 31, "b"); V(x + 1, top + 1, 31, "a"); P(x, top, "b"); if (snow) { H(x, x + 1, top, "N"); } };
  for (const x of [5, 8, 11]) picket(x, 22);
  H(5, 12, 25, "a");
  post(1); post(37);
  for (let x = 42; x <= 54; x += 4) picket(x, 23);
  H(40, 57, 26, "a"); H(40, 57, 29, "a");
  if (rail) { V(55, 8, 31, "b"); V(56, 8, 31, "a"); H(40, 56, 8, "l"); H(40, 56, 9, "a"); if (snow) H(40, 56, 7, "N"); }
  if (snow) { for (const x of [1, 37]) { H(x - 1, x + 3, 1, "N"); H(x, x + 2, 0, "N"); } H(13, 35, 31, "N"); H(16, 30, 30, "N"); H(44, 57, 31, "N"); }
  return out(g);
}
// The costume laid ready, empty, on a plain bench: the fur folded flat, its
// wavy hem hanging over the front edge, the two red tassels lying side by side
// on top and the belt beside it. 34 × 28; f 0: the left tassel askew, 1:
// straightened.
const LYING = [".rrr....", "rrrrdrrr", "rrrrrr..", "rrrrdrrr", ".rrr...."];
function heap(f) {
  const g = grid(34, 28), [P, H, V] = pen(g);
  // the bench, in pale wood so that the fur stands out: a plank on two legs
  for (const x of [2, 30]) { V(x, 20, 27, "l"); V(x + 1, 20, 27, "T"); }
  H(1, 32, 20, "l"); H(1, 32, 21, "T");
  // the fur, folded flat on the seat and hanging over its front edge in a
  // wavy hem
  H(6, 23, 16, "q");
  for (let y = 17; y <= 23; y++) H(5, 24, y, "x");
  for (let x = 5; x <= 24; x++) { const d = [0, 1, 2, 2, 1, 0][(x - 5) % 6]; V(x, 23, 23 + d, "x"); P(x, 24 + d, "X"); }
  H(5, 24, 20, "q"); H(5, 24, 21, "X");
  H(8, 13, 18, "X"); H(17, 22, 18, "X");
  // the belt beside it, its buckle end hanging
  H(25, 29, 19, "B"); V(27, 20, 24, "B"); V(28, 20, 24, "B"); H(26, 29, 25, "y"); H(26, 29, 26, "y"); P(27, 26, "B"); P(28, 26, "B");
  const tassel = (x, y) => LYING.forEach((row, j) => [...row].forEach((c, i) => c !== "." && P(x + i, y + j, c)));
  if (f) tassel(7, 12); else tassel(3, 14);
  tassel(17, 12);
  return out(g);
}
// A low stone wall, w art px long and 6 high.
const wall = (w) => { const g = grid(w, 6), [P, H] = pen(g); H(0, w - 1, 0, "G"); for (let y = 1; y < 6; y++) H(0, w - 1, y, "Z"); H(0, w - 1, 3, "z"); for (let x = 5; x < w; x += 10) { for (let y = 1; y < 3; y++) P(x, y, "z"); for (let y = 4; y < 6; y++) P((x + 5) % w, y, "z"); } return out(g); };
const CAPOFF = [".NNNN.", "NwwwwN", "NwwwwN", ".NNNN."];
const CLOUD = [["..NNN...", ".NwwwNN.", "NwwwwwwN", "NwwwwwN.", ".NNNNN.."]];
const SAY = [["yy.....", "..yy...", "....y..", ".......", "yyyy.y.", ".......", "....y..", "..yy...", "yy....."]];
const NOTE = [["..kk.", "..k.k", "..k..", "..k..", ".kk..", "kkk..", ".k..."]];
const DROP = [[".u.", ".v.", "uvu", "vgv", ".v."]];
const PRINT = [[".NNNNNN.", "NzNNNNzN", ".NNNNNN."]];
const SNOWPUFF = [["..N.....N..", ".NnN...NnN.", "..N..N..N..", "....NnN....", ".N...N...N.", "NnN.....NnN", ".N.......N."]];

const art = (frames, o) => ({ frames, pal: UR_PAL, ...o });
const wet = (frames) => ({ frames, pal: UR_WET });
const over = (frames) => art(frames, { ring: false });
// Each bear costume in: still air ("", dry or Wet), the wind blowing to the
// screen's left for a figure facing right (R) or left (L, mirrored on screen).
const BEARS = { big: [BIG, { staff: true }], mid: [BIG, {}], cub: [CUB, {}] };
const BEAR_ART = Object.fromEntries(Object.entries(BEARS).flatMap(([k, [m, o]]) => {
  const plain = bearSheet(m, o), r = bearSheet(m, { ...o, wind: -1 }), l = bearSheet(m, { ...o, wind: 1 });
  return [
    [k, art(plain)], [`${k}R`, art(r)], [`${k}L`, art(l)], [`${k}Wet`, wet(plain)], [`${k}WetR`, wet(r)], [`${k}WetL`, wet(l)],
    [`${k}Red`, art(bearSheet(m, { only: "tassels" }))], [`${k}Snow`, over(bearSnow(m))],
  ];
}));
const ART = {
  ...BEAR_ART,
  keeper: art(keeperSheet({})), keeperHood: wet(keeperSheet({ hood: true })), keeperOpen: art(keeperSheet({ open: true })),
  keeper1: art(keeperSheet({ loaves: 1 })), keeper2: art(keeperSheet({ loaves: 2 })), keeper3: art(keeperSheet({ loaves: 3 })),
  keeperHood1: wet(keeperSheet({ hood: true, loaves: 1 })), keeperHood2: wet(keeperSheet({ hood: true, loaves: 2 })), keeperHood3: wet(keeperSheet({ hood: true, loaves: 3 })),
  keeperOpen1: art(keeperSheet({ open: true, loaves: 1 })), keeperOpen2: art(keeperSheet({ open: true, loaves: 2 })), keeperOpen3: art(keeperSheet({ open: true, loaves: 3 })),
  bare: art(bareSheet({})), bareHood: wet(bareSheet({ hood: true })), bareOpen: art(bareSheet({ open: true })),
  piper: art(piperSheet({})), piperHood: wet(piperSheet({ hood: true })), piperOpen: art(piperSheet({ open: true })),
  manSnow: over(manSnow),
  woman: art(WOMAN()), womanShawl: wet(WOMAN(true)),
  child: art(CHILD()), childHood: wet(CHILD(true)),
  dog: art([0, 1, 2, 3].map(dog)), drum: art([drumHung(true), drumHung(false)]), gate: art([gate(), gate(false, true), gate(true), gate(true, true)]), heap: art([heap(0), heap(1)]),
  wall: art([wall(120)]), wallShort: art([wall(84)]),
  breath: over(CLOUD), puffs: over([CAPOFF]), say: art(SAY), note: over(NOTE), drop: over(DROP), print: over(PRINT), snowpuff: over(SNOWPUFF),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
// The scenes of this time of day, in their order: at night they take turns,
// in the afternoon too; at dusk the dance is every sequence after the first.
function sceneOf(ctx) {
  if (smallHours(ctx) || ctx.phase === "dawn") return ["quiet"];
  if (ctx.phase === "morning") return ["ready"];
  if (ctx.phase === "afternoon") return ["ready", "road"];
  if (ctx.phase === "dusk") return ["road", "dance"];
  return ["dance", "road", "rest"];
}
// The scene of the nth sequence (from 0) of this time of day.
function turnOf(ctx, n) {
  const list = sceneOf(ctx);
  return ctx.phase === "dusk" ? list[Math.min(n, 1)] : list[n % list.length];
}
function planOf(ctx) {
  const f = ctx.family, t = Number.isFinite(ctx.temperature) ? ctx.temperature : null;
  const mild = t != null ? t >= 8 : ["mild", "warm", "hot"].includes(ctx.band);
  const storm = f === "storm" || f === "exceptional";
  return {
    scenes: sceneOf(ctx),
    wet: f === "rain" || storm,
    storm,
    beats: storm ? 4 : 8,
    late: storm ? 3 : 5,
    snow: f === "snow" && !mild,
    wind: windOf(ctx) >= 2,
    fog: f === "fog",
    frost: ctx.band === "freezing",
    mild,
    hot: t != null ? t >= 25 : ctx.band === "hot",
    // what the walk along the bottom of the screen is at this time of day
    walk: smallHours(ctx) || ctx.phase === "dawn" ? "dog" : ctx.phase === "morning" ? "keeper" : "band",
  };
}
// Places on a card w px wide, px from its left end (pure): the whole dance
// from 280, the narrow form (no household) from 180, else null. The gateway
// is at the left end: the household stands in it, the keeper next to them,
// the bears beyond him; the band comes and goes at the right end.
function stageOn(w) {
  if (w < 180) return null;
  if (w < 280) { const cub = Math.round(Math.max(96, w * 0.45)); return { kind: "narrow", cub, big: Math.round(Math.min(w - 34, cub + Math.max(50, w * 0.24))), keeper: 44 }; }
  const s = { kind: "full", child: 30, woman: 62, keeper: 92, cub: 144 };
  if (w < 340) { const g = Math.round((w - 174) / 2); return { ...s, mid: s.cub + g, big: s.cub + 2 * g }; }
  const g = Math.min(60, Math.floor((w - 170) / 3.3));
  return { ...s, mid: s.cub + g, big: s.cub + 2 * g, piper: s.cub + 3 * g + 2 };
}
const ORDER = ["piper", "keeper", "big", "mid", "cub"]; // the file: the whistle, the keeper, the bears
// the keeper's name, written out for the self-test's conformance check
const URSAR = { name: "keeper" };

// ---- the figures
const FEET = { big: 30, mid: 30, cub: 24 };
const KEEP_Y = (c) => c.top - (c.cap ? 2 : 0);
// A breath in the cold: from in front of a mouth out into free air (a bear's
// from beside the shadow under its jaw, down past the shoulder). Where a
// neighbour is in the way, while he holds his cap, and as a walk begins, none.
const HALF = { bear: 18, keeper: 12, piper: 12, woman: 12, child: 10, heap: 34 };
function breathing(X, a, dx, dy) {
  X.folk.push(a);
  if (!X.P.frost) return;
  let next = performance.now() + Math.random() * 900, was = null, since = 0, puff = null, at = null;
  // breathed standing: it is gone with its owner's first step or turn
  follow(X.run, a.el, (pos) => {
    if (puff && at && (Math.abs(pos.x - at.x) > 0.5 || pos.d !== at.d)) { puff.style.display = "none"; puff = null; }
    at = { x: pos.x, d: pos.d };
  }, 16);
  follow(X.run, a.el, (pos, el) => {
    const now = performance.now(), step = was != null ? Math.abs(pos.x - was) : 0;
    was = pos.x;
    if (step > 2) since = since || now; else since = 0;
    if (now < next || !shown(el)) return;
    if (a.kind && step) return; // a bear breathes where it stands
    if ((since && now - since < 1000) || a.capOff) return;
    next = now + 1300;
    const x = pos.x + pos.d * dx, drift = pos.d * (a.kind ? 6 : 8 + (step > 2 ? a.speed * 1.1 : 0));
    const l = Math.min(x, x + drift) - 8, r = Math.max(x, x + drift) + 8;
    const taken = X.folk.some((b) => {
      if (b === a || !b.el.isConnected || !shown(b.el)) return false;
      const q = actorAt(b.el), h = HALF[b.kind ? "bear" : b.who] || 12;
      return q && Math.abs(q.y - pos.y) < 20 && q.x + h > l && q.x - h < r;
    });
    if (taken) return;
    rise(X.run, X.run.stage, X.S.breath, x, pos.y - dy, { dx: drift, up: a.kind ? -6 : 5, ms: 1100 });
    puff = step > 2 ? null : X.run.stage.lastElementChild;
  }, 100);
}
function bearOf(X, kind, d = 1) {
  const { C, S, P, run } = X, sheet = () => S[`${kind}${P.wet ? "Wet" : ""}${P.wind ? (a.d < 0 ? "L" : "R") : ""}`];
  let snow = null; // worn as the figure is made, so that it follows the pose
  const a = C.actor(S[kind], "bear", { dress: (el) => { if (P.snow) snow = run.wear(el, S[`${kind}Snow`], null, null, "snowcap"); } });
  a.snow = snow;
  a.d = d;
  a.el.dataset.bear = kind;
  a.kind = kind;
  a.sheet = sheet;
  if (P.wet || P.wind) C.swap(a, sheet());
  breathing(X, a, kind === "cub" ? 21 : 23, kind === "cub" ? 22 : 30);
  return a;
}
// The wind stays on one side of the screen whichever way the figure turns.
const turn = (X, a, frame, d) => { a.d = d; if (a.sheet) X.C.swap(a, a.sheet()); X.C.pose(a, frame, d); };
function manOf(X, who, sheet, o = {}) {
  const { C, S, run, P, look } = X;
  const suffix = P.wet ? "Hood" : P.hot ? "Open" : "";
  const n = who === "keeper" && o.loaves ? o.loaves : "";
  const a = C.actor(S[`${sheet}${suffix}${sheet === "keeper" ? n : ""}`], who === "keeper" ? URSAR.name : who, { dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, glow: 52, sweat: false });
    if (P.snow) run.wear(el, S.manSnow, null, null, "snowcap");
  } });
  a.suffix = suffix;
  a.who = who;
  breathing(X, a, 8, 28);
  return a;
}
function homeOf(X, sheet, who, glow) {
  const { C, S, run, look } = X;
  const a = C.actor(S[sheet], who, { dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, glow: glow || 44, sweat: false }) });
  a.who = who;
  return a;
}
const fade = (X, a, from, to, ms = 500, delay = 0) => { a.el.style.opacity = String(from); return X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms, "linear", delay).then((ok) => { if (ok) a.el.style.opacity = String(to); return ok; }); };
const fadeLater = (X, a, ms, from, to, dur) => X.run.later(Math.max(0, ms), () => { if (a.el.isConnected && !X.C.halted) X.run.fx(a.el, [{ opacity: from }, { opacity: to }], { duration: dur, fill: "forwards" }); });
const prop = (X, sp, name, x, y, f = 0) => { const a = X.C.actor(sp, name); X.C.place(a, x, y, 1); X.C.pose(a, f, 1); a.el.style.opacity = "0"; return a; };
const show = (X, list, ms = 600) => Promise.all(list.map((a) => fade(X, a, 0, 1, ms)));
const hide = (X, list, ms = 600) => Promise.all(list.map((a) => fade(X, a, 1, 0, ms)));
// A figure comes in at x0 on the card's top, fading in as it starts to walk
// (after wait ms), to x1.
async function enter(X, a, x0, x1, y, wait) {
  const { C, L, P, S } = X, d = Math.sign(x1 - x0) || 1;
  C.place(a, x0, y, d);
  a.el.style.opacity = "0";
  turn(X, a, a.still || 6, d);
  if (wait && !(await C.wait(wait))) return false;
  if (P.fog && a.kind) { // the tassels first, then the shape
    const full = a.el.querySelector("img.st").src;
    C.swap(a, S[`${a.kind}Red`]);
    X.run.later(1500, () => { if (a.el.isConnected && !C.halted) C.swap(a, { url: full }); });
  }
  fadeLater(X, a, 0, 0, 1, 500);
  const ok = await C.walk(a, L, x1);
  if (ok) a.el.style.opacity = "1";
  return ok;
}
// Out the way they go: walking on, fading only near the card's end.
async function walkOut(X, a, x1, wait) {
  const { C, L } = X;
  if (wait && !(await C.wait(wait))) return false;
  turn(X, a, a.still || 6, Math.sign(x1 - a.x) || a.d);
  const ms = (Math.abs(x1 - a.x) / a.speed) * 1000;
  fadeLater(X, a, ms - 500, 1, 0, 500);
  const ok = await C.walk(a, L, x1);
  if (ok) a.el.style.opacity = "0";
  return ok;
}
// One beat of the drum: every bear raises a foot, then stamps as the stick
// lands; i counts the beats (from 1), the side changing each time.
async function beat(X, keeper, bears, i, o = {}) {
  const { C, S, run, P } = X, left = i % 2 === 1;
  const up = left ? 7 : 9, down = left ? 8 : 10, late = (b) => b.kind === "cub" && i === P.late;
  C.pose(keeper, 7);
  for (const b of bears) C.pose(b, up);
  if (!(await C.wait(420))) return false;
  C.pose(keeper, 8);
  const stamp = (b) => {
    C.pose(b, down);
    if (b.snow) {
      const s = b.snow;
      b.snow = null;
      run.fx(s, [{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: "forwards" });
      for (const dx of [-18, 18]) rise(run, run.stage, S.snowpuff, b.x + dx, b.y - b.h + 34, { dx: dx * 0.8, up: 16, ms: 1200 });
    }
    if (P.snow && o.prints) { const p = prop(X, S.print, "print", b.x + (left ? -9 : 9) + (i % 4 > 1 ? 4 : 0), b.y + 5); p.el.style.opacity = "1"; o.prints.push(p); }
  };
  for (const b of bears) if (!late(b)) stamp(b);
  if (P.wet) {
    const x = keeper.x + keeper.d * 14, y = keeper.y - 20;
    for (const dx of [-14, 12]) C.toss(S.drop, 0, { x, y }, { x: x + dx, y: y + 8 }, 20, 500).catch(() => {});
  }
  if (bears.some(late)) { if (!(await C.wait(330))) return false; for (const b of bears) if (late(b)) stamp(b); return C.wait(150); }
  return C.wait(480);
}
async function drumming(X, keeper, bears, n, o) {
  for (let i = 1; i <= n; i++) await $(beat(X, keeper, bears, i, o));
  for (const b of bears) X.C.pose(b, 6);
  X.C.pose(keeper, 6);
  return true;
}

// ---- the scenes on a card
async function dance(X, card, st, D) {
  const { C, S, P, run } = X, y = KEEP_Y(card), x = (v) => card.l + v, full = st.kind === "full";
  const gateA = prop(X, S.gate, "gate", x(58), y, P.snow ? 1 : 0);
  const loaves = Math.min(3, D.st.loaves || 0);
  const keeper = manOf(X, "keeper", "keeper", { loaves });
  const piper = full && st.piper ? manOf(X, "piper", "piper") : null;
  const bears = (full ? ["big", "mid", "cub"] : ["big", "cub"]).map((k) => bearOf(X, k));
  const home = full ? [homeOf(X, P.wet ? "childHood" : "child", "child", 40), homeOf(X, P.wet ? "womanShawl" : "woman", "woman")] : [];
  const [kid, mum] = home;
  // the household stands in the gateway, out of the band's way
  home.forEach((a, i) => { breathing(X, a, i ? 14 : 14, i ? 30 : 18); C.place(a, x(i ? st.woman : st.child), y, 1); C.pose(a, 0, 1); a.el.style.opacity = "0"; });
  // the file in the order of the places, the one who goes farthest first
  const file = [keeper, ...[...bears].reverse(), piper].filter(Boolean), at = (a) => x(a.kind ? st[a.kind] : a === keeper ? st.keeper : st.piper);
  file.forEach((a) => { a.speed = P.storm ? 100 : 78; C.place(a, -999, y, -1); a.el.style.opacity = "0"; });
  await $(show(X, [gateA, ...home]));
  // in from the card's end, away from the gateway, each behind the one before
  const came = file.map((a, i) => enter(X, a, card.r - 20, at(a), y, i * (P.storm ? 520 : 780)).then((ok) => {
    if (ok) turn(X, a, 6, -1);
    return ok;
  }));
  if (piper) piper.el.dataset.playing = "";
  if ((await Promise.all(came)).some((ok) => !ok)) throw STOP;
  const notes = tune(X, piper); // once he stands: no note flies ahead of him into the bears
  await $(C.wait(400));
  const prints = [];
  await drumming(X, keeper, bears, P.beats, { prints });
  notes.stop();
  if (piper) C.pose(piper, 7);
  if (P.mild) for (let i = 0; i < 4; i++) { for (const b of bears) C.pose(b, i % 2 ? 6 : 13); await $(C.wait(380)); }
  // the wish: the stick under his arm, the cap lifted, the marks over his
  // own head on the side away from the bears
  keeper.capOff = true;
  C.pose(keeper, 9);
  await $(C.wait(450));
  C.pose(keeper, 10);
  for (let i = 0; i < 4; i++) {
    rise(run, run.stage, S.say, keeper.x + 5, keeper.y - 42, { dx: 5, up: 7, ms: 900 });
    await $(C.wait(600));
  }
  C.pose(keeper, 9);
  await $(C.wait(350));
  C.pose(keeper, 6);
  keeper.capOff = false;
  if (full) { // the loaf, from her hands into his, then into his bag
    C.pose(keeper, 11);
    await $(C.wait(500));
    C.pose(mum, 2);
    C.pose(kid, 1);
    C.pose(bears[2], 11);
    for (let i = 0; i < 2; i++) { await $(C.wait(450)); C.pose(kid, i % 2 ? 1 : 2); C.pose(bears[2], i % 2 ? 11 : 12); } // both hold it
    C.pose(keeper, 12);
    C.pose(mum, 3);
    await $(C.wait(450));
    C.pose(mum, 1);
    for (let i = 0; i < 3; i++) { C.pose(kid, i % 2 ? 1 : 2); C.pose(bears[2], i % 2 ? 11 : 12); await $(C.wait(400)); }
    // back across to the bag and down into its open top
    for (const [f, ms] of [[13, 450], [19, 500], [20, 550]]) { C.pose(keeper, f); await $(C.wait(ms)); }
    D.st = { ...D.st, loaves: loaves + 1 };
    C.swap(keeper, S[`keeper${keeper.suffix}${Math.min(3, loaves + 1)}`]);
    C.pose(keeper, 6);
    C.pose(kid, 0);
    C.pose(bears[2], 6);
    await $(C.wait(300));
  }
  // and on: off to the card's end, the drum going, the nearest first
  const out = [piper, ...bears, keeper].filter(Boolean);
  if (piper) C.pose(piper, 6);
  const more = tune(X, piper);
  const gone = await Promise.all(out.map((a, i) => walkOut(X, a, card.r - 14, i * (P.storm ? 380 : 560))));
  more.stop();
  if (gone.some((ok) => !ok)) throw STOP;
  await $(hide(X, [gateA, ...home, ...prints], 700));
  return true;
}
// Notes rise from the pipe while he plays: they start above and in front of
// its end and, while he walks, travel ahead at his pace; one blown standing
// goes as he sets off.
function tune(X, piper) {
  let on = !!piper, was = null, ticks = 0, still = [];
  (async () => {
    while (on && piper.el.isConnected && !X.C.halted && !X.run.dead) {
      const pos = actorAt(piper.el);
      if (pos && shown(piper.el)) {
        const moving = was != null && Math.abs(pos.x - was) > 2;
        if (moving) { for (const n of still) if (n.isConnected) X.run.fx(n, [{ opacity: 1 }, { opacity: 0 }], { duration: 150, fill: "forwards" }); still = []; }
        if (was != null && ticks++ % 7 === 0) {
          rise(X.run, X.run.stage, X.S.note, pos.x + pos.d * 22, pos.y - 30, { dx: pos.d * (14 + (moving ? piper.speed * 0.9 : 0)), up: 22, ms: moving ? 900 : 1400 });
          if (!moving) still = [...still.slice(-2), X.run.stage.lastElementChild];
        }
        was = pos.x;
      } else was = null;
      if (!(await X.C.wait(100))) return;
    }
  })().catch(() => {});
  return { stop: () => { on = false; } };
}
async function quiet(X, card) {
  const { C, S } = X, y = KEEP_Y(card), x0 = card.l + Math.max(58, Math.min(card.width - 60, Math.round(card.width * 0.3)));
  const gateA = prop(X, S.gate, "gate", x0, y, X.P.snow ? 3 : 2);
  const drum = prop(X, S.drum, "drum", x0 + 35, y - 16); // on the fence's high rail
  const hound = prop(X, S.dog, "dog", x0 + 24, y, 2);
  await $(show(X, [gateA, drum, hound], 900));
  await $(C.wait(2800));
  C.pose(hound, 3, 1); // lifts its head at nothing
  await $(C.wait(2200));
  C.pose(hound, 2, 1);
  await $(C.wait(2800));
  await $(hide(X, [gateA, drum, hound], 900));
  return true;
}
async function ready(X, card) {
  const { C, S, L, P } = X, y = KEEP_Y(card), w = card.width, near = card.l + 14;
  const gx = card.l + 58, hung = gx + 35, bx = card.l + Math.round(Math.max(180, Math.min(w - 40, w * 0.62)));
  const gateA = prop(X, S.gate, "gate", gx, y, P.snow ? 3 : 2);
  const drum = prop(X, S.drum, "drum", hung, y - 16);
  const skin = prop(X, S.heap, "heap", bx, y);
  X.folk.push({ el: skin.el, who: "heap" }); // no breath onto the costume
  await $(show(X, [gateA, drum, skin]));
  const keeper = manOf(X, "keeper", "bare");
  keeper.speed = 80;
  await $(enter(X, keeper, near, hung - 24, y, 0));
  turn(X, keeper, 6, 1);
  await $(C.wait(300));
  // up to the rail, down with the drum in his hand, onto his hip
  C.pose(keeper, 17);
  await $(C.wait(700));
  C.pose(drum, 1, 1);
  await $(C.move(drum.el, [C.at(drum, hung, y - 16), C.at(drum, keeper.x + 12, y - 16)], 500));
  C.place(drum, keeper.x + 12, y - 16);
  C.pose(keeper, 15);
  await $(C.wait(300));
  await $(C.move(drum.el, [C.at(drum, keeper.x + 12, y - 16), C.at(drum, keeper.x + 8, y - 2)], 500));
  C.place(drum, keeper.x + 8, y - 2);
  C.swap(keeper, S[`keeper${keeper.suffix}`]);
  C.pose(keeper, 6);
  await $(fade(X, drum, 1, 0, 300));
  // he tightens the strap and taps twice
  for (let i = 0; i < 4; i++) { C.pose(keeper, i % 2 ? 15 : 18); await $(C.wait(550)); }
  for (let i = 0; i < 2; i++) {
    C.pose(keeper, 7);
    await $(C.wait(450));
    C.pose(keeper, 8);
    await $(C.wait(450));
  }
  C.pose(keeper, 6);
  // across to the bench: a tassel set straight
  await $(C.walk(keeper, L, bx - 31));
  turn(X, keeper, 6, 1);
  await $(C.wait(300));
  C.pose(keeper, 16);
  await $(C.wait(800));
  C.pose(skin, 1, 1);
  await $(C.wait(1200));
  C.pose(keeper, 6);
  await $(C.wait(400));
  await $(walkOut(X, keeper, near - 4, 0));
  await $(hide(X, [gateA, skin], 700));
  return true;
}
async function rest(X, card, st) {
  const { C, S, P } = X, y = KEEP_Y(card), full = st.kind === "full", far = card.r - 14;
  // seats from the card's end, the last of the file nearest it
  const seats = full ? { cub: 42, mid: 88, big: 138, keeper: 188, piper: 214 } : { cub: 36, big: 88, keeper: 142 };
  const k = full ? Math.min(1, (card.width - 30) / 250) : 1;
  const low = prop(X, full ? S.wall : S.wallShort, "wall", far + 6 - (full ? 120 : 84), y);
  await $(show(X, [low]));
  const keeper = manOf(X, "keeper", "keeper"), piper = full ? manOf(X, "piper", "piper") : null;
  const bears = (full ? ["big", "mid", "cub"] : ["big", "cub"]).map((n) => bearOf(X, n, -1));
  const file = [piper, keeper, ...bears].filter(Boolean), name = (a) => a.kind || (a === keeper ? "keeper" : "piper");
  file.forEach((a) => { a.speed = 90; C.place(a, -999, y, -1); a.el.style.opacity = "0"; });
  const came = await Promise.all(file.map((a, i) => enter(X, a, far, far - Math.round(seats[name(a)] * k), y, i * 620)));
  if (came.some((ok) => !ok)) throw STOP;
  // turn and sit
  for (const a of file) turn(X, a, 6, a === keeper ? -1 : 1);
  await $(C.wait(400));
  for (const a of file) { C.land(a); C.pose(a, 14); }
  const swinger = bears[1];
  for (let i = 0; i < 12; i++) {
    if (P.hot) C.pose(swinger, i % 2 ? 16 : 17);
    else if (i < 9) C.pose(swinger, i % 2 ? 14 : 15);
    await $(C.wait(550));
  }
  for (const a of file) C.pose(a, 6);
  await $(C.wait(500));
  if ((await Promise.all([...file].reverse().map((a, i) => walkOut(X, a, far, i * 450)))).some((ok) => !ok)) throw STOP;
  await $(hide(X, [low], 600));
  return true;
}
// The band on its way: the whole file over two cards, the cub falling behind
// and hurrying to catch up.
async function road(X, legs) {
  const { C, P } = X, keeper = manOf(X, "keeper", "keeper"), piper = manOf(X, "piper", "piper");
  const bears = ["big", "mid", "cub"].map((k) => bearOf(X, k, Math.sign(legs[0].x1 - legs[0].x0)));
  const file = [piper, keeper, ...bears];
  const total = legs.reduce((s, g) => s + Math.abs(g.x1 - g.x0), 0);
  const speed = Math.max(P.storm ? 80 : 56, total / 24), gap = P.storm ? 48 : 70;
  file.forEach((a) => { a.speed = speed; C.place(a, -999, legs[0].y, 1); a.el.style.opacity = "0"; });
  const notes = tune(X, piper);
  const cub = bears[2];
  const went = await Promise.all(file.map(async (a, i) => {
    for (let k = 0; k < legs.length; k++) {
      const g = legs[k], d = Math.sign(g.x1 - g.x0) || 1;
      X.L = g;
      if (!k) {
        C.place(a, g.x0, g.y, d);
        a.el.style.opacity = "0";
        turn(X, a, 6, d);
        if (i && !(await C.wait((i * gap / speed) * 1000))) return false;
        if (P.fog && a.kind) {
          const full = a.el.querySelector("img.st").src;
          C.swap(a, X.S[`${a.kind}Red`]);
          X.run.later(1800, () => { if (a.el.isConnected && !C.halted) C.swap(a, { url: full }); });
        }
        fadeLater(X, a, 0, 0, 1, 500);
      } else {
        if (!(await legHop(C, a, g, 4))) return false;
        turn(X, a, 6, d);
      }
      if (a === cub && !k) { // a step behind, then after them
        if (!(await C.walk(a, g, g.x0 + (g.x1 - g.x0) * 0.45, speed * 0.7))) return false;
        if (!(await C.walk(a, g, g.x0 + (g.x1 - g.x0) * 0.75, speed * 1.7))) return false;
      }
      if (k === legs.length - 1) fadeLater(X, a, (Math.abs(g.x1 - a.x) / speed) * 1000 - 500, 1, 0, 500);
      if (!(await C.walk(a, g, g.x1))) return false;
    }
    a.el.style.opacity = "0";
    return true;
  }));
  notes.stop();
  if (went.some((ok) => !ok)) throw STOP;
  return true;
}
// Nothing wide enough: along the bottom of the screen.
async function along(X) {
  const { C, L, P, S } = X, y = L.y, w = innerWidth;
  const speed = Math.max(70, w / 9);
  if (P.walk === "dog") {
    const hound = C.actor(S.dog, "dog", { speed: 70, cycle: 360, n: 2 });
    C.place(hound, -30, y, 1);
    if (!(await C.walk(hound, L, w + 30))) throw STOP;
    return true;
  }
  const keeper = manOf(X, "keeper", "keeper");
  const bears = P.walk === "band" ? [bearOf(X, "big", -1), bearOf(X, "cub", -1)] : [];
  const file = [keeper, ...bears], dx = [0, 52, 100];
  file.forEach((a, i) => { a.speed = speed; C.place(a, w + 30 + dx[i], y, -1); turn(X, a, 6, -1); });
  const go = (to) => Promise.all(file.map((a, i) => C.walk(a, L, to + dx[i])));
  const halt = Math.round(w / 2 - 55);
  if ((await go(halt)).some((ok) => !ok)) throw STOP;
  await $(C.wait(300));
  await drumming(X, keeper, bears, 4, {});
  await $(C.wait(300));
  if ((await go(-40 - dx[2])).some((ok) => !ok)) throw STOP;
  return true;
}

// What is written in the band above a card: the narrow boxes of what is
// drawn there (lines of text and icons; a slider or a bar is wider).
function written(c) {
  return (Array.isArray(c.ink) ? c.ink : []).reduce((s, q) => {
    const w = Math.min(c.r, q.r) - Math.max(c.l, q.l), h = Math.min(c.top, q.b) - Math.max(c.top - 62, q.t);
    return s + (w > 0 && h > 0 && q.r - q.l < 220 ? w * h * q.k : 0);
  }, 0);
}
// The cards a scene may play on: wide enough, those with an empty band above
// first, then those with the least written there.
function cardsFor(run, minW) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 62 && c.top < innerHeight - 4);
  return blankFirst(upperCards(cards, minW, 0.95).sort((a, b) => written(a) - written(b) || a.top - b.top), { w: Math.min(minW, 240), up: 62 });
}
async function jocul(run, ctx) {
  const P = planOf(ctx);
  if (!(await run.settle(800))) return;
  const S = sprites(), D = diaryOf(run, "sfJocul");
  const key = smallHours(ctx) ? "small" : ctx.phase;
  const n = D.st[key] || 0, scene = turnOf(ctx, n);
  D.st = { ...D.st, [key]: n + 1 };
  const all = DECOR.forPass(run.owner).filter((c) => c.room >= 62 && c.top < innerHeight - 4);
  const rows = new Set(all.map((c) => Math.round(c.top / 20))).size;
  let pool = cardsFor(run, 280);
  if (!pool.length) pool = cardsFor(run, 180);
  if (rows < 2) pool = [];
  let card = pool[0], legs = null;
  if (pool.length && scene === "dance") { // the next gate each time
    const g = D.st.gate || 0;
    const free = pool.filter((c) => written(c) <= written(pool[0]) + 600).slice(0, 3); // the gates
    card = free[g % free.length];
    D.st = { ...D.st, gate: g + 1 };
  }
  if (pool.length && scene === "road") {
    const first = pool[0], second = pool.find((c) => Math.abs(c.top - first.top) > 30);
    const two = [first, second].filter(Boolean).sort((a, b) => a.top - b.top);
    legs = two.map((c, i) => cardLeg(c, i % 2 ? -1 : 1, 24));
  }
  const L = !card ? edgeLeg(-1, 40) : legs ? legs[0] : cardLeg(card, -1, 14);
  return castPass(run, { legs: card ? legs || [L] : null, speed: 70, cycle: 520, stand: 6 }, async (C) => {
    const X = { run, ctx, P, S, C, L, look: LOOKS.of(ctx), folk: [] };
    if (!card) return along(X);
    const st = stageOn(card.width);
    if (scene === "quiet") await quiet(X, card);
    else if (scene === "ready") await ready(X, card);
    else if (scene === "road") await road(X, legs);
    else if (scene === "rest") await rest(X, card, st);
    else await dance(X, card, st, D);
    return true;
  });
}

defineSeason({
  id: "jocul-ursilor-ro",
  name: "Jocul Urșilor",
  since: "0.3.7",
  aka: ["Jocul Ursului", "Umblatul cu Ursul", "Urșii de la Comănești"],
  cultures: ["romania"],
  date: DATE.fixed(12, 31),
  region: "Moldova",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: jocul,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    actor: { name: "the keeper with his drum", select: '[data-sf-actor="keeper"]' },
  },
  internals: { ART, UR_PAL, BEAR_POSES, KEEPER_POSES, ORDER, FEET, sceneOf, turnOf, planOf, stageOn, bear, BIG, CUB, sprites },
});

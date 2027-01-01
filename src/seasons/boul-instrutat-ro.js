// boul-instrutat-ro: Boul înstruțat, Rusalii Sunday in a few villages of the Someș valley: the girls bind a crown of purple flowers at dawn, the lads wash the oxen and stand the crown on the yoke in the morning, the yoked pair walks the street with riders, fiddlers and villagers while girls reach for the crown, at dusk the crown is danced and pulled apart, and the oxen rest in their stall at night
//
// One day (DATE.orthodoxEaster(49)), a scene for each part of the day:
//   dawn       crown (the bare hazel frame, two lobes covered)
//   morning    crown, then wash, then yoke
//   afternoon  walk and stand in turn
//   dusk       petals
//   night      stall (after midnight: plain; in the evening with a flower on a
//              horn and the bare frame by the wall)
// A scene takes the widest card that has room for it; without one the pair
// walks along the bottom edge of the screen. The oxen only ever walk, stand,
// drink, graze or lie: nothing is held near them but a rope, a bucket, a
// cloth, a brush, a hat and a hand. No umbrellas: hoods and jackets.

// ---- art
const OX_PAL = {
  ...PAL,
  s: "#e3a982", h: "#5a3418", i: "#a96a58", // skin, hair, mouth
  m: "#a4441d", M: "#7c3114", q: "#f7f1e4", c: "#e9d7a2", v: "#c99b8b", // ox coat (near, far), white, horn, muzzle
  P: "#8d46c9", Q: "#6a2ba0", R: "#d9233b", O: "#f28c22", e: "#3f8a36", z: "#d6b878", // flowers, leaves, hazel
  J: "#33344a", K: "#1f1d22", S: "#2b2a38", H: "#84501f", G: "#b8c6d8", N: "#b7793c", // jacket, black, skirt, horse, snow shade, wood
  T: "#8d8a86", U: "#5f5c59", V: "#a9d8f2", // blanket grey and its edge, the ribbons' blue
  W: "#fbfaf6", B: "#3f78b8", C: "#c9d3e4", F: "#e8c35a", L: "#fff2b0",
};
const sheetOf = (frames, pal = OX_PAL, o = {}) => ({ frames, pal, ...o });
const ART = {};
const LAZY = {};
function sheet(key, def) {
  ART[key] = def;
  LAZY[key] = lazyArt({ s: def });
}
const S = (key) => LAZY[key]().s;

// ---- a person, facing right, 22 × 30: feet on the bottom row, hat from row 6
const PW = 22, PH = 30;
// poses (frame numbers): 0–3 walk
const STAND_F = 4, REACH = 5, LOWREACH = 6, MOUTH = 7, CLAP = 8, BACK = 10, OUT = 11, UP = 12, LOW = 13, KNEEL = 14, KNEELLOW = 15, FIDDLE = 16, BRUSH = 18, POUR = 20, CATCH = 21, WFAN = 22, WLEAN = 26, WCARRY = 30, FAN = 34, HOLD = 36;
// a hand on the crown's frame, the washing rag, a lead rope (two heights), a
// hand raised to slow the pair, a hand on a neck; in the wind both hands on the rope and leaning into it
const WGRIP = 37, GRIP = 41, WIPE = 42, WROPEA = 44, ROPEA = 48, WROPEB = 49, ROPEB = 53, SLOW = 54, NECK = 55;
// walking with the rose in her hand; the crown on both hands in front of the
// chest (walking, standing), half lifted, lifted; a flower thrown underhand
const WROSE = 56, WCRADLE = 60, CRADLE = 64, LIFTMID = 65, LIFT = 66, TOSSLOW = 67, TOSS = 68;
const walkOf = (pose) => [0, WFAN, WLEAN, WCARRY, WGRIP, WROPEA, WROPEB, WROSE, WCRADLE].find((b) => pose >= b && pose < b + 4);
const KINDS = {
  leadRed: { hat: 1, dress: "lad", shawl: 1 },
  lad: { hat: 1, dress: "lad" },
  fiddler: { hat: 1, dress: "lad", vest: 1, fiddle: 1 },
  oldman: { hat: 1, dress: "old" },
  girl0: { dress: "girl", hair: "h" },
  girl1: { dress: "girl", hair: "k" },
  girl2: { dress: "girl", hair: "a", small: 2 },
  woman: { dress: "woman" },
  child: { dress: "child", small: 3 },
};
const WX = ["", "r", "c", "rc", "s", "sc"]; // rain, cold, snow

// where the arms of a pose go: [shoulder, elbow or null, hand] for each; a
// raised hand is always on a bent elbow
function armsOf(kind, pose) {
  const K = KINDS[kind], base = walkOf(pose), step = base != null ? pose - base : null;
  const tip = pose === REACH ? 2 : 0;
  const dy = (K.small || 0) + (pose === KNEEL || pose === KNEELLOW ? 5 : 0) - tip + (pose === KNEELLOW ? 1 : 0);
  const T0 = 15 + dy, Y = (y) => y + dy;
  let Fe = null, Be = null;
  const swing = step === 0 ? 2 : step === 2 ? -2 : 0;
  let F = [13 + swing, Y(22)], Bk = [6 - swing, Y(22)];
  if (pose === STAND_F) { F = [14, Y(22)]; Bk = [5, Y(22)]; }
  if (pose === REACH) { F = [18, Y(9)]; Fe = [17, Y(15)]; }
  if (pose === LOWREACH) F = [18, Y(13)];
  if (pose === MOUTH) F = [13, Y(13)];
  if (pose === CLAP) { F = [16, Y(16)]; Bk = [14, Y(19)]; }
  if (pose === CLAP + 1) { F = [16, Y(13)]; Bk = [15, Y(17)]; }
  if (pose === BACK) Bk = [0, Y(15)];
  if (pose === OUT) { F = [18, Y(18)]; }
  if (pose >= WCARRY && pose < WCARRY + 4 && K.dress === "girl") { F = [17, Y(19)]; Bk = [15, Y(20)]; }
  if (pose === LOW) { F = [17, Y(21)]; Bk = [15, Y(22)]; }
  if (pose === KNEEL) { F = [18, Y(17)]; Bk = [15, Y(19)]; }
  if (pose === KNEELLOW) { F = [17, Y(21)]; Bk = [13, Y(22)]; }
  if (pose === BRUSH) { F = [18, Y(19)]; }
  if (pose === BRUSH + 1) { F = [18, Y(22)]; }
  if (pose === POUR) { F = [18, Y(15)]; Bk = [16, Y(18)]; }
  if (pose === CATCH) { F = [16, Y(18)]; Bk = [13, Y(19)]; }
  // the child holds a flower out in front, one hand over it and one under
  if (pose === CATCH && K.dress === "child") { F = [17, Y(16)]; Bk = [16, Y(22)]; }
  if (pose === HOLD) { F = [17, Y(18)]; Bk = [15, Y(19)]; }
  if (pose >= WFAN && pose < WFAN + 4) { Bk = [2, Y(pose % 2 ? 11 : 14)]; Be = [4, Y(18)]; }
  if (base === WGRIP || pose === GRIP) { F = [18, Y(9)]; Fe = [17, Y(15)]; }
  if (base === WLEAN) { F = [6, Y(21)]; Bk = [3, Y(21)]; }
  if (base === WROSE) F = [18, Y(18)];
  if (base === WCRADLE || pose === CRADLE) { F = [18, Y(19)]; Fe = [13, Y(20)]; Bk = [15, Y(20)]; Be = [9, Y(21)]; }
  if (pose === LIFTMID) { F = [19, Y(16)]; Fe = [16, Y(19)]; Bk = [16, Y(18)]; Be = [12, Y(20)]; }
  if (pose === LIFT) { F = [19, Y(12)]; Fe = [17, Y(18)]; Bk = [16, Y(14)]; Be = [12, Y(19)]; }
  if (pose === TOSSLOW) { F = [15, Y(21)]; Fe = [13, Y(20)]; Bk = [13, Y(22)]; }
  if (pose === TOSS) { F = [17, Y(17)]; Fe = [13, Y(20)]; }
  if (pose === WIPE) F = [20, Y(13)];
  if (pose === WIPE + 1) F = [20, Y(15)];
  if (base === WROPEA || pose === ROPEA) Bk = [3, Y(21)];
  if (base === WROPEB || pose === ROPEB) Bk = [3, Y(19)];
  if (pose === SLOW) { F = [18, Y(21)]; Bk = [17, Y(13)]; Be = [13, Y(19)]; }
  if (pose === NECK) { Bk = [0, Y(15)]; F = [4, Y(21)]; }
  if (pose === FAN) { Bk = [2, Y(11)]; Be = [4, Y(18)]; }
  if (pose === FAN + 1) Bk = [2, Y(15)];
  if (K.fiddle) { F = [16, Y(pose === FIDDLE + 1 || pose % 2 ? 19 : 16)]; Bk = [15, Y(14)]; }
  return { front: [[12, T0 + 1], Fe, F], back: [[8, T0 + 1], Be, Bk] };
}

function person(kind, pose, wx) {
  const K = KINDS[kind], g = grid(PW, PH), [P, H, V] = pen(g);
  const rain = wx.includes("r"), cold = wx.includes("c"), snow = wx.includes("s");
  const kneel = pose === KNEEL || pose === KNEELLOW;
  const base = walkOf(pose), walking = base != null, step = walking ? pose - base : null;
  const tip = pose === REACH ? 2 : 0;
  const dy = (K.small || 0) + (kneel ? 5 : 0) - tip + (pose === KNEELLOW ? 1 : 0);
  const skirt = K.dress === "girl" || K.dress === "woman";
  const body = cold ? "J" : K.dress === "old" ? "w" : "W";
  const leg = K.dress === "child" ? "b" : "K";
  const T0 = 15 + dy, tr = K.dress === "child" ? 4 : 6; // top of the torso, its height
  // legs
  if (kneel) {
    H(7, 14, 26, skirt ? "S" : leg); H(6, 15, 27, skirt ? "S" : leg); H(6, 15, 28, skirt ? "S" : leg); H(5, 9, 29, "a"); H(13, 16, 29, "a");
  } else if (skirt) {
    for (let y = T0 + tr + 1; y <= 27 - tip; y++) { const w = Math.min(3, Math.floor((y - T0 - 6) / 2)); H(8 - w, 13 + w - 1, y, "S"); }
    const a = step === 0 ? [7, 13] : step === 2 ? [9, 11] : [8, 12];
    for (const x of a) { if (tip) V(x + 1, 28 - tip, 29, "s"); else { V(x, 28, 28, "s"); H(x, x + 1, 29, "a"); } }
  } else {
    const top = T0 + tr + 1, split = step === 0 ? 3 : step === 2 ? -3 : 0;
    for (const side of [-1, 1]) for (let y = top; y <= 27; y++) {
      const t = (y - top) / Math.max(1, 27 - top), x = 10 + side * 2 - (side < 0 ? 1 : 0) + Math.round(side * split * t);
      H(x, x + 1, y, leg);
    }
    const lx = 7 - split, rx = 12 + split;
    H(lx, lx + 2, 28, "a"); H(rx, rx + 2, 28, "a");
    if (step === 1 || step === 3) { H(9, 13, 28, "a"); }
    V(step === 1 || step === 3 ? 10 : lx + 1, 29, 29, "a"); H(step === 1 || step === 3 ? 10 : rx, step === 1 || step === 3 ? 12 : rx + 2, 29, "a");
    H(lx, lx + 2, 29, "a");
  }
  // torso
  for (let y = T0; y <= T0 + tr; y++) H(7, 13, y, body);
  if (K.vest && !cold) { V(7, T0 + 1, T0 + 5, "J"); V(8, T0 + 1, T0 + 5, "J"); V(13, T0 + 1, T0 + 5, "J"); }
  if (K.dress === "lad") { H(9, 12, T0, "K"); H(7, 13, T0 + 6, "K"); }
  if (K.shawl) { for (let i = 0; i < 6; i++) { P(7 + i, T0 + i, "R"); P(8 + i, T0 + i, "R"); P(13 - i, T0 + i, "R"); P(12 - i, T0 + i, "R"); } P(9, T0 + 2, "F"); P(11, T0 + 1, "n"); P(11, T0 + 4, "F"); }
  if (K.dress === "child") H(7, 13, T0 + tr, "B");
  if (skirt) H(8, 12, T0 + 6, "S");
  // head
  const hy = 8 + dy, hair = K.hair || (K.dress === "old" ? "G" : K.dress === "child" ? "b" : K.dress === "woman" ? "a" : "h");
  H(9, 12, hy, hair); H(8, 13, hy + 1, hair); H(8, 13, hy + 2, "s"); V(8, hy + 2, hy + 4, hair);
  H(9, 13, hy + 3, "s"); H(9, 13, hy + 4, "s"); H(9, 12, hy + 5, "s"); H(10, 11, hy + 6, "s");
  P(10, hy + 3, "k"); P(12, hy + 3, "k"); P(11, hy + 5, "i");
  if (K.dress === "old") { H(10, 12, hy + 4, "G"); }
  if (K.dress === "girl") { V(8, hy + 5, hy + 8, hair); V(7, hy + 4, hy + 9, hair); P(7, hy + 10, "R"); P(7, hy + 2, "R"); P(6, hy + 2, "O"); P(7, hy + 1, "R"); }
  if (K.dress === "woman") { V(7, hy + 2, hy + 4, hair); P(7, hy + 5, hair); }
  const scarf = rain && (skirt || K.dress === "child");
  const slipped = scarf && (pose === REACH || pose === LOWREACH);
  if (scarf && !slipped) {
    const c = K.dress === "woman" ? "d" : K.dress === "child" ? "B" : "R";
    H(9, 12, hy - 1, c); H(8, 13, hy, c); H(7, 13, hy + 1, c); V(7, hy + 2, hy + 8, c); V(8, hy + 2, hy + 7, c); H(9, 10, hy + 7, c);
  }
  if (slipped) { H(6, 9, T0, "R"); H(5, 9, T0 + 1, "R"); H(5, 7, T0 + 2, "R"); P(5, T0 + 3, "R"); }
  const fanOff = pose >= WFAN && pose < WFAN + 4 || pose === FAN || pose === FAN + 1;
  if (K.hat && !fanOff) { H(9, 12, hy - 2, "K"); H(9, 12, hy - 1, "K"); H(7, 14, hy, "K"); H(9, 12, hy + 1, hair); }
  if (snow) { H(6, 7, T0, "n"); H(13, 14, T0, "n"); P(6, T0 + 1, "G"); P(14, T0 + 1, "G"); } // on the shoulders only
  // arms: shoulder to elbow to hand, a sleeve two pixels thick
  const Y = (y) => y + dy;
  const { front, back } = armsOf(kind, pose);
  const part = (p, q) => { line(g, p[0], p[1], q[0], q[1], body); line(g, p[0], p[1] + 1, q[0], q[1] + 1, body); };
  const arm = ([from, elbow, to]) => { const mid = elbow || from; if (elbow) part(from, elbow); part(mid, to); if (K.dress === "lad") P(to[0] - Math.sign(to[0] - mid[0]), to[1] - Math.sign(to[1] - mid[1]), "K"); H(to[0], to[0] + 1, to[1], "s"); H(to[0], to[0] + 1, to[1] + 1, "s"); };
  const F = front[2], Bk = back[2];
  arm(back);
  arm(front);
  if (K.fiddle) { // the fiddle under the chin, the bow in the front hand
    H(13, 17, Y(15), "N"); H(12, 16, Y(16), "N"); H(13, 15, Y(17), "N"); P(15, Y(16), "a"); H(17, 20, Y(14), "a"); P(21, Y(13), "a");
    line(g, F[0], F[1], 12, Y(13), "k"); H(F[0], F[0] + 1, F[1], "s");
    H(15, 16, Y(14), "s");
  }
  if (fanOff && K.hat) { const [x, y] = Bk; H(x - 2, x + 3, y - 1, "K"); H(x - 1, x + 1, y - 3, "K"); H(x - 1, x + 1, y - 2, "K"); }
  // leaning into the wind: the body a pixel forward above the waist, the head two
  if (base === WLEAN) for (let y = 0; y < T0 + tr; y++) { const by = y < T0 ? 2 : 1; for (let x = PW - 1; x >= 0; x--) g[y][x] = x >= by ? g[y][x - by] : "."; }
  return out(g);
}
const POSES = 69;
// the top left of a hand on a person's picture (unmirrored), for a thing held
const handAt = (x, y, small = 0) => [2 * (x + 1), 2 * (y + small + 1)];
for (const kind of Object.keys(KINDS)) for (const wx of WX) sheet(`p_${kind}_${wx}`, sheetOf(Array.from({ length: POSES }, (_, i) => person(kind, i, wx))));

// ---- an ox, facing right, 40 × 24, feet on the bottom row
const OW = 40, OH = 24;
// o: step 0–3 (walking), head "up"|"nod"|"drink"|"graze", lie, blink, eye, tail,
// ear, lean, coat (m | M), dull, part ("body" | "head" | null: both)
function ox(o = {}) {
  const g = grid(OW, OH), [P, H, V] = pen(g);
  const c = o.coat || "m", white = o.dull ? "c" : "q", coat = o.dull ? "a" : c, lean = o.lean ? 1 : 0;
  const drop = o.lie ? 5 : 0;
  const blob = (cx, cy, rx, ry, ch) => { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1.05) P(x, y, ch); };
  if (o.part !== "head") {
    // tail
    V(3 + lean, 8 + drop, Math.min(22, 17 + drop), coat); V(4 + lean, 8 + drop, 9 + drop, coat);
    if (!o.lie) { const tx = o.tail ? 1 : 3; H(tx, tx + 1, 17, "a"); H(tx, tx + 1, 18, "a"); P(tx + 1, 19, "a"); }
    // legs
    const st = o.step, off = [st === 0 ? 2 : st === 2 ? -2 : 0, st === 0 ? -2 : st === 2 ? 2 : 0];
    if (!o.lie) {
      [[7, 0, "M"], [12, 1, coat], [22, 1, "M"], [26, 0, coat]].forEach(([x, k, col]) => {
        const lift = (st === 1 && k === 0) || (st === 3 && k === 1) ? 1 : 0, dx = st == null ? 0 : off[k];
        for (let y = 15; y <= 22 - lift; y++) { const t = (y - 15) / 7, xx = x + Math.round(dx * t) + (y < 18 ? lean : 0); H(xx, xx + 2, y, o.dull && col === coat ? "a" : col); }
        H(x + dx, x + dx + 2, 22 - lift, "a"); H(x + dx, x + dx + 2, 23 - lift, "a");
        if (x === 12 || x === 26) { H(x + dx, x + dx + 1, 20, white); H(x + dx, x + dx + 1, 21, white); }
      });
    } else { H(20, 30, 22, coat); H(20, 31, 23, "a"); H(6, 13, 22, coat); H(8, 16, 23, "a"); }
    blob(16 + lean, 12 + drop, 13, 5.6, coat);
    blob(8 + lean, 11 + drop, 5, 5, coat);
    blob(25 + lean, 12 + drop, 6, 5.8, coat);
    // white patches
    blob(13 + lean, 10 + drop, 4, 3, white); blob(16 + lean, 11 + drop, 2.5, 2, white); blob(22 + lean, 15 + drop, 5, 2, white); blob(7 + lean, 13 + drop, 2.5, 2.5, white);
    if (o.dull) { for (const [x, y] of [[9, 9], [19, 13], [12, 11], [24, 10], [15, 15], [6, 12], [27, 13]]) { P(x, y, "l"); P(x + 1, y, "b"); } }
    else { H(9 + lean, 12 + lean, 7 + drop, c === "M" ? "m" : "l"); H(22, 25, 8 + drop, c === "M" ? "m" : "l"); }
  }
  if (o.part !== "body") {
    const low = o.head === "drink" ? 7 : o.head === "graze" ? 10 : o.lie ? 5 : o.head === "nod" ? 1 : 0;
    const fx = (o.head === "drink" || o.head === "graze" ? 1 : 0) + lean, y = (v) => v + low;
    // the neck
    for (let i = 0; i < 6; i++) { const x = 26 + i + lean, top = 7 + drop + Math.round((low - drop) * (i / 6)) - (i > 1 ? 1 : 0); for (let yy = top; yy <= Math.min(22, top + 7 - Math.floor(i / 3)); yy++) P(x, yy, coat); }
    const X = (v) => v + fx;
    // the white face
    H(X(30), X(34), y(4), white); for (let r = 5; r <= 10; r++) H(X(29), X(35), y(r), white);
    V(X(29), y(5), y(9), coat); V(X(30), y(8), y(10), coat);
    H(X(31), X(36), y(11), "v"); H(X(31), X(36), y(12), "v"); H(X(32), X(35), y(13), "v"); P(X(35), y(11), "a"); H(X(33), X(35), y(13), "a");
    // short curved horns
    P(X(30), y(3), "c"); P(X(30), y(2), "c"); P(X(31), y(1), "c"); P(X(31), y(3), "c");
    P(X(35), y(3), "c"); P(X(36), y(2), "c"); P(X(36), y(1), "c"); P(X(34), y(3), "c");
    // the ear
    const ey = o.ear ? 5 : 6;
    H(X(26), X(28), y(ey), coat); H(X(27), X(28), y(ey + 1), coat); P(X(27), y(ey), "v");
    // the eye
    if (o.blink) H(X(32), X(33), y(7), "M");
    else if (o.eye) { P(X(31), y(7), "k"); P(X(31), y(8), "k"); P(X(32), y(7), "n"); P(X(32), y(8), "n"); }
    else { P(X(33), y(7), "k"); P(X(33), y(8), "k"); P(X(32), y(7), "n"); }
  }
  return out(g);
}
// single ox frames
const O_STAND = 4, O_BLINK = 5, O_GRAZE = 6, O_LIE = 7, O_EAR = 9, O_LEAN = 10, O_EYE = 11;
for (const dull of [0, 1]) for (const wx of ["", "s"]) {
  const f = (o) => { const r = ox({ ...o, dull }); return wx ? snowOn(r, 4, 14) : r; };
  sheet(`ox_${dull}_${wx}`, sheetOf([f({ step: 0 }), f({ step: 1, head: "nod" }), f({ step: 2 }), f({ step: 3, head: "nod" }), f({}), f({ blink: 1 }), f({ head: "graze" }), f({ lie: 1 }), f({ lie: 1, blink: 1 }), f({ ear: 1, tail: 1 }), f({ lean: 1, blink: 1 }), f({ eye: 1 })]));
}
// a thin white along the back and poll
function snowOn(rows, from, to) {
  const g = rows.map((r) => r.split(""));
  for (let x = from; x < g[0].length - to; x++) { const y = g.findIndex((r) => r[x] !== "."); if (y >= 0 && y < g.length - 10 && g[y][x] !== "c") { g[y][x] = "n"; if (y > 0) g[y - 1][x] = x % 3 ? "." : "n"; } }
  return g.map((r) => r.join(""));
}

// ---- the crown: a flat upright ornament of five rounded lobes on a fan of
// hazel rods, w × h, the foot on the bottom row. lobes: how many are covered
// (a half for the one begun); rose: where the girl's red rose sits.
const LOBE_ORDER = [1, 2, 3, 0, 4];
function crown(w, h, o = {}) {
  const g = grid(w, h), [P, H] = pen(g);
  const r = Math.min(w * 0.135, h * 0.27);
  const lobes = [[r, h * 0.6, r], [w * 0.25, h * 0.31, r + 0.3], [(w - 1) / 2, r + 0.4, r + 0.6], [w - 1 - w * 0.25, h * 0.31, r + 0.3], [w - 1 - r, h * 0.6, r]];
  const covered = o.lobes == null ? 5 : o.lobes;
  const inLobe = (x, y, [cx, cy, rr]) => (x - cx) ** 2 + (y - cy) ** 2 <= rr * rr + 1;
  // the stalk of a lobe, narrowing down to the foot
  const inStalk = (x, y, [cx, cy, rr]) => {
    const t = (y - cy) / (h - 1 - cy);
    return t >= 0 && t <= 1 && Math.abs(x - (cx + ((w - 1) / 2 - cx) * t)) <= rr * (0.85 - t * 0.25);
  };
  const full = new Set(LOBE_ORDER.slice(0, Math.floor(covered))), half = covered % 1 ? LOBE_ORDER[Math.floor(covered)] : -1;
  const foot = (x, y) => y >= h * 0.68 && Math.abs(x - (w - 1) / 2) <= w * 0.3 - (y - h * 0.68) * 0.5;
  // the rods
  if (covered < 5) {
    lobes.forEach(([cx, cy, rr]) => {
      line(g, Math.round((w - 1) / 2), h - 1, Math.round(cx), Math.round(cy - rr + 1), "z");
      for (let a = 0; a <= 16; a++) { const t = Math.PI * (a / 16); P(Math.round(cx - Math.cos(t) * (rr - 0.4)), Math.round(cy - Math.sin(t) * (rr - 0.4)), "z"); }
    });
    H(Math.round(w * 0.2), Math.round(w * 0.78), h - 4, "z"); H(Math.round(w * 0.2), Math.round(w * 0.78), Math.round(h * 0.55), "l");
  }
  const leaf = (x, y) => { P(x, y, (x * 7 + y * 5) % 13 < 3 ? "Q" : o.wet && (x * 3 + y * 11) % 17 === 0 ? "C" : "P"); };
  // outer lobes first, the middle one in front: each rimmed dark, so the five read
  for (const i of [0, 4, 1, 3, 2]) {
    if (!full.has(i) && half !== i) continue;
    const L = lobes[i], has = (x, y) => (inLobe(x, y, L) || inStalk(x, y, L)) && (half !== i || y > L[1]);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (!has(x, y)) continue;
      const rim = y < h * 0.66 && (!has(x - 1, y) || !has(x + 1, y) || !has(x, y - 1));
      if (rim) P(x, y, "Q"); else leaf(x, y);
    }
  }
  if (covered >= 3) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (foot(x, y)) leaf(x, y);
  // the dips between the lobes
  if (covered >= 5) for (const u of [0.15, 0.36, 0.63, 0.84]) { const x = Math.round(u * (w - 1)); for (let y = 0; y < h * (u < 0.2 || u > 0.8 ? 0.55 : 0.34); y++) g[y][x] = "."; }
  // green at the foot, roses and peonies dotted through
  if (covered > 0) for (let x = Math.round(w * 0.22); x < w * 0.8; x += 2) { P(x, h - 1, "e"); P(x + 1, h - 2, "e"); }
  const dot = (x, y, c) => { if (g[y] && g[y][x] !== "." && g[y][x] !== "z" && g[y + 1] && g[y + 1][x] !== ".") { H(x, x + 1, y, c); H(x, x + 1, y + 1, c); P(x, y, c === "n" ? "n" : "F"); } };
  const at = (u, v, c) => dot(Math.round(u * (w - 2)), Math.round(v * (h - 2)), c);
  [[0.5, 0.12, "R"], [0.24, 0.24, "n"], [0.74, 0.24, "O"], [0.1, 0.66, "O"], [0.9, 0.66, "R"], [0.38, 0.5, "O"], [0.64, 0.52, "n"], [0.24, 0.72, "R"], [0.76, 0.76, "n"], [0.5, 0.74, "R"]].forEach(([u, v, c]) => at(u, v, c));
  if (o.rose != null) { const x = o.rose ? 21 : 17, y = Math.round(h * 0.45) - 1; [".RR.", "RdRR", "RRdR", ".ee."].forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== ".") P(x + i, y + j, ch); })); }
  if (o.snow) for (let x = 0; x < w; x++) { const y = g.findIndex((rr) => rr[x] !== "."); if (y >= 0 && y < h - 4) P(x, y, x % 3 ? "n" : "G"); } // a thin rim
  return out(g);
}
const CW = 28, CH = 19, LW = 32, LH = 13;
const STAGES = [{ lobes: 0 }, { lobes: 1 }, { lobes: 2 }, { lobes: 3 }, { lobes: 4 }, { lobes: 4.5 }, { lobes: 4.5, rose: 0 }, { lobes: 4.5, rose: 1 }];
for (const wx of ["", "r", "s"]) {
  const o = { wet: wx === "r", snow: wx === "s" };
  sheet(`crown_${wx}`, sheetOf([crown(CW, CH, o), crown(CW, CH, { ...o, lobes: 3 }), crown(CW, CH, { ...o, lobes: 1 }), crown(CW, CH, { lobes: 0 })]));
  sheet(`crownLow_${wx}`, sheetOf([crown(LW, LH, o), crown(LW, LH, { ...o, lobes: 3 }), crown(LW, LH, { ...o, lobes: 1 }), crown(LW, LH, { lobes: 0 })]));
}
sheet("stages", sheetOf(STAGES.map((o) => crown(CW, CH, o))));

// ---- the yoked pair: the far ox a step in depth and ahead, the yoke across
// both necks, the crown standing on it between the heads, ropes slack to the
// leaders' hands
const GW = 68;
const PAIR = { name: "pair" };
const PAIR_H = { tall: 39, low: 33 };
const CROWN_AT = { tall: { x: 13, y: 1 }, low: { x: 11, y: 1 } };
const FAR = 11; // how far ahead the far ox stands
// top: crown | low (crown) | yoke | bare; ropes 0–2; wx "" | r | s | b (blankets)
function pair(f, top, wx, ropes) {
  const H = top === "low" ? PAIR_H.low : PAIR_H.tall, g = blank(GW, H);
  const walk = f < 4 ? f : null, head = f === 8 ? "graze" : walk != null && walk % 2 ? "nod" : "up";
  const far = { coat: "M", step: walk != null ? (walk + 2) % 4 : null, head: f === 6 ? "drink" : head };
  const near = { step: walk, head: f === 5 ? "drink" : head, tail: walk === 1 || f === 7, eye: f === 7 };
  const dress = (r) => wx === "s" ? snowOn(r, 4, 14) : wx === "b" ? blanket(r) : r;
  let out_ = g;
  const add = (r, dx, dy) => { out_ = stamp(out_, r, dx, dy); };
  const yF = H - OH - 3, yN = H - OH;
  add(dress(ox({ ...far, part: "body" })), FAR, yF);
  if (top !== "bare") { const y = H - 19; for (const [x0, y0, x1, y1, c] of [[26, y, 43, y - 3, "N"], [26, y + 1, 43, y - 2, "a"], [38, y, 38, y + 4, "a"], [39, y + 5, 41, y + 5, "a"], [42, y - 1, 42, y + 4, "a"]]) { const L = blank(GW, H).map((s) => s.split("")); line(L, x0, y0, x1, y1, c); add(L.map((s) => s.join("")), 0, 0); } }
  if (top === "crown" || top === "low") {
    const at = CROWN_AT[top === "low" ? "low" : "tall"], low = top === "low";
    add(crown(low ? LW : CW, low ? LH : CH, { wet: wx === "r", snow: wx === "s" }), at.x + (walk === 1 ? 1 : 0), at.y);
  }
  add(ox({ ...far, part: "head" }), FAR, yF);
  add(dress(ox({ ...near, part: "body" })), 0, yN);
  add(ox({ ...near, part: "head" }), 0, yN);
  if (top !== "bare") add(yokeFront(H, wx), 0, 0);
  if (ropes) {
    const L = blank(GW, H).map((s) => s.split(""));
    const rope = (x0, y0, x1, y1) => { const mx = Math.round((x0 + x1) / 2), my = Math.max(y0, y1) + 2; line(L, x0, y0, mx, my, "z"); line(L, mx, my, x1, y1, "z"); };
    const nearLow = f === 5 ? 7 : f === 8 ? 9 : 0, farLow = f === 6 ? 7 : f === 8 ? 9 : 0;
    if (ropes !== 3) rope(36, H - 12 + nearLow + (walk % 2 ? 1 : 0), 52, H - 8);
    if (ropes > 1) rope(47, H - 15 + farLow + (walk % 2 ? 1 : 0), 67, H - 10);
    add(L.map((s) => s.join("")), 0, 0);
  }
  return out_;
}
// the part of the yoke in front of the near neck
function yokeFront(H, wx) {
  const L = blank(GW, H).map((s) => s.split(""));
  for (const [x0, y0, x1, y1, c] of [[25, H - 18, 33, H - 19, "N"], [25, H - 17, 33, H - 18, "a"], [26, H - 16, 26, H - 13, "a"], [27, H - 12, 30, H - 12, "a"], [31, H - 17, 31, H - 13, "a"]]) line(L, x0, y0, x1, y1, c);
  if (wx === "s") line(L, 25, H - 19, 33, H - 20, "n");
  return L.map((s) => s.join(""));
}
// the two heads of the standing pair alone: a crown being lifted passes behind
// them, so that both faces and all four horns stay free
function heads(H, wx) {
  let g = stamp(blank(GW, H), ox({ coat: "M", step: null, head: "up", part: "head" }), FAR, H - OH - 3);
  g = stamp(g, ox({ step: null, head: "up", part: "head" }), 0, H - OH);
  return stamp(g, yokeFront(H, wx), 0, 0);
}
for (const [k, h] of Object.entries(PAIR_H)) for (const wx of ["", "s"]) sheet(`heads_${k}_${wx}`, sheetOf([heads(h, wx)]));
// a blanket over the back
function blanket(rows) {
  return rows.map((r, y) => [...r].map((ch, x) => (x >= 9 && x <= 21 && y >= 5 && y <= 14 && ch !== "." ? (y === 14 ? "U" : "T") : ch)).join(""));
}
for (const top of ["crown", "low", "yoke", "bare"]) for (const wx of ["", "r", "s", "b"]) for (const ropes of [0, 1, 2, 3]) {
  sheet(`pair_${top}_${wx}_${ropes}`, sheetOf(Array.from({ length: 9 }, (_, f) => pair(f, top, wx, ropes))));
}

// ---- riders on brown horses, 34 × 34
function horse(step, wx) {
  const g = grid(34, 34), [P, H, V] = pen(g);
  const off = [step === 0 ? 2 : step === 2 ? -2 : 0, step === 0 ? -2 : step === 2 ? 2 : 0];
  [[6, 0, "a"], [10, 1, "H"], [20, 1, "a"], [24, 0, "H"]].forEach(([x, k, c]) => {
    const lift = (step === 1 && k === 0) || (step === 3 && k === 1) ? 1 : 0;
    for (let y = 25; y <= 32 - lift; y++) { const xx = x + Math.round(off[k] * ((y - 25) / 7)); H(xx, xx + 1, y, c); }
    H(x + off[k], x + off[k] + 2, 33 - lift, "K");
  });
  for (let y = 20; y <= 26; y++) H(y === 20 || y === 26 ? 7 : 5, y === 20 || y === 26 ? 25 : 27, y, "H");
  V(3, 21, 30, "a"); V(4, 20, 27, "a");
  for (let i = 0; i < 8; i++) H(22 + Math.floor(i * 0.7), 27 + Math.floor(i * 0.5), 20 - i, "H");
  // a long head carried down, small ears, a mane and a full tail
  H(27, 30, 11, "H"); H(27, 31, 12, "H"); H(27, 32, 13, "H"); H(27, 32, 14, "H"); H(29, 33, 15, "H"); H(29, 33, 16, "H"); H(30, 33, 17, "H"); H(31, 33, 18, "K"); H(31, 32, 19, "K");
  V(27, 9, 10, "H"); V(29, 10, 10, "a");
  for (let i = 0; i < 9; i++) H(22 + Math.floor(i * 0.6), 23 + Math.floor(i * 0.6), 19 - i, "a");
  V(28, 11, 12, "a"); P(30, 13, "K"); P(32, 17, "a");
  V(2, 23, 31, "a");
  let r = out(g);
  r = stamp(r, person("lad", HOLD, wx).slice(0, 22), 3, 0);
  const h = r.map((s) => s.split(""));
  for (let y = 21; y <= 28; y++) { h[y][14] = "K"; h[y][15] = "K"; }
  h[29][14] = "a"; h[29][15] = "a"; h[29][16] = "a";
  line(h, 20, 19, 31, 15, "a");
  return h.map((s) => s.join(""));
}
for (const wx of WX) sheet(`horse_${wx}`, sheetOf([0, 1, 2, 3, null].map((s) => horse(s, wx))));

// ---- things
const FLOWER = (c) => [`.${c}.`, `${c}F${c}`, `.${c}.`];
sheet("bloom", sheetOf([FLOWER("P"), FLOWER("R"), FLOWER("O"), FLOWER("n")]));
sheet("peony", sheetOf([[".RRR.", "RRnRR", "RnRnR", "RRnRR", ".eRe."]]));
sheet("rose", sheetOf([[".RR.", "RdRR", "RRdR", ".ee."]]));
sheet("stem", sheetOf([[".PP.", "PQPP", ".ee.", "..e.", "..e."]]));
sheet("basket", sheetOf([["..RR.nn.OO..", ".PPPRPPnPOP.", "PQPPPPQPPPQP", "NaNaNaNaNaNa", "aNaNaNaNaNaN", ".NaNaNaNaNa.", "..aaaaaaaa.."]]));
sheet("armful", sheetOf([[".PP.PP..", "PQPPPQP.", "PPPQPPPP", ".eePPee.", "..eeee..", "...ee..."]]));
sheet("bucket", sheetOf([["..aaaa..", ".a....a.", "a......a", "NBBBBBBN", "NNNNNNNN", "aaaaaaaa", "NNNNNNNN", "aaaaaaaa"], ["aaa.....", "NNNaa...", "BaNNNaa.", "BBaNNNNa", ".BBaNNNa", "...BaNNa", ".....aa.", "........"]]));
sheet("brush", sheetOf([["NNNNNN", "aaaaaa", "FFFFFF", "F.F.F."]]));
sheet("cloth", sheetOf([["BBBBBB", "BCBBBB", "BBBBCB", ".B..B."]]));
// a slack lead rope, muzzle to hand
sheet("rope", sheetOf([["z......z", ".z....z.", "..zzzz.."]]));
sheet("drop", sheetOf([[".B.", "BvB", "BnB", ".B."]], OX_PAL, { ring: false }));
sheet("tune", sheetOf([["..kkk", "..k.k", "..k..", "kkk..", "kkk.."]], OX_PAL, { ring: false }));
const MIST = ["..GGGG....", ".GnnnnGGG.", "GnnnnnnnnG", "GnnnnnnnG.", ".GGnnnGG..", "...GGG...."];
sheet("mist", sheetOf([MIST], OX_PAL, { ring: false, scale: 1 }));
sheet("ribbon", sheetOf([["VV..VV", "VVVVVV", "VV..VV", ".V..V.", "V....V"]]));
sheet("shine", sheetOf([["..n..", "..F..", "nFnFn", "..F..", "..n.."]]));
sheet("spark", sheetOf([["..F..", "..L..", "FLnLF", "..L..", "..F.."]], OX_PAL, { ring: false }));
sheet("fly", sheetOf([["k.k", ".k."]], OX_PAL, { ring: false }));
const rep = (s, n) => s.repeat(n);
// the yoke: a beam with a curved bow under it for each neck
sheet("beam", sheetOf([["N..............N", "NNNNNNNNNNNNNNNN", ".aaaaaaaaaaaaaa.", "..z..z....z..z..", "..z..z....z..z..", "...zz......zz..."]]));
// a low stand by the door for the crown
sheet("stand", sheetOf([["NNNNNNNNNNNNNN", "aaaaaaaaaaaaaa", ".aa........aa.", ".aa........aa.", ".aaaaaaaaaaaa.", ".aa........aa."]]));
sheet("bench", sheetOf([[rep("N", 30), rep("a", 30), "..aa" + rep(".", 22) + "aa..", "..aa" + rep(".", 22) + "aa..", "..aa" + rep(".", 22) + "aa..", "..aa" + rep(".", 22) + "aa.."]]));
// the stall: a low plank wall with its posts, straw on the floor
sheet("wall", sheetOf([Array.from({ length: 16 }, (_, y) => Array.from({ length: 100 }, (_, x) => (x < 3 || x > 96 || (x > 48 && x < 52) ? "a" : y < 4 ? "." : y === 4 || y === 10 ? "a" : x % 9 === 0 ? "a" : "N")).join(""))]));
sheet("straw", sheetOf([Array.from({ length: 4 }, (_, y) => Array.from({ length: 96 }, (_, x) => ((x * 7 + y * 5) % 11 < y * 3 + 2 ? (x + y) % 3 ? "F" : "z" : ".")).join(""))], OX_PAL, { ring: false }));
// a barn roof or eave on two posts: a strip of shingles, the posts below it.
// Two pictures of one size: the shingles, shown half see-through so that the
// words behind stay readable, and over them the solid edges and posts
// side: one half of a long roof ("l" or "r"), open where the two halves meet
const roofArt = (w, h, fill, side) => Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => {
  if (y < 7) {
    const slope = Math.max(0, 6 - y), l = side === "r" ? 0 : slope, r = side === "l" ? 0 : slope;
    if (x < l || x >= w - r) return ".";
    const edge = y === 0 || y === 6 || (side !== "r" && x === l) || (side !== "l" && x === w - r - 1);
    return fill ? (edge ? "." : (x + (y % 2) * 3) % 6 === 0 ? "a" : "b") : edge ? "a" : ".";
  }
  return !fill && ((side !== "r" && x >= 5 && x < 8) || (side !== "l" && x >= w - 8 && x < w - 5)) ? "N" : ".";
}).join(""));
const HALF = 84; // art pixels of each half of the long roof
for (const [key, w, h, side] of [["roof", 120, 41], ["roofLeft", HALF, 41, "l"], ["roofRight", HALF, 41, "r"], ["roofSmall", 84, 41], ["eave", 112, 29]]) {
  sheet(key, sheetOf([roofArt(w, h, false, side)], OX_PAL, { ring: false }));
  sheet(`${key}Fill`, sheetOf([roofArt(w, h, true, side)], OX_PAL, { ring: false }));
}
const SEE_THROUGH = 0.45;
// a tree for the street's shade: a soft crown on a trunk
sheet("tree", sheetOf([Array.from({ length: 36 }, (_, y) => Array.from({ length: 30 }, (_, x) => {
  const d = ((x - 14.5) / 14) ** 2 + ((y - 11) / 11) ** 2;
  if (d <= 1) return (x * 5 + y * 3) % 7 < 2 ? "e" : (x + y * 2) % 9 === 0 ? "F" : "e";
  return y > 18 && x >= 13 && x <= 16 ? "a" : ".";
}).join(""))]));

// ---- the story
const SCENES = { dawn: ["crown"], morning: ["crown", "wash", "yoke"], afternoon: ["walk", "stand"], dusk: ["petals"], night: ["stall"] };
const sceneOf = (ctx) => SCENES[ctx.phase] || SCENES.afternoon;
// n: the sequence of this part of the day, from 0. In turn in the afternoon,
// elsewhere the last one stays.
const planOf = (ctx, n = 0) => { const l = sceneOf(ctx); return l === SCENES.afternoon ? l[n % l.length] : l[Math.min(n, l.length - 1)]; };
// where a crown on one lad's hands is, from him
const CHEST = { dx: 26, up: 24, mid: 31 };
// the walk's two girls of the three, the pairs changing; the smallest is second
const GIRLS = [[0, 1], [0, 2], [1, 2]];
const girlsOf = (n) => GIRLS[n % GIRLS.length];
// the evening after the day (not the small hours)
const afterDay = (ctx) => ctx.phase === "night" && ctx.rising !== true;
const lookOf = (ctx) => {
  const storm = ctx.family === "storm" || ctx.family === "exceptional", rain = ctx.family === "rain", snow = ctx.family === "snow";
  const cold = ctx.temperature != null ? ctx.temperature < 10 : ctx.band === "cold" || ctx.band === "freezing";
  const hot = ctx.temperature != null ? ctx.temperature >= 25 : ctx.band === "hot";
  const wind = ctx.condition === "windy" || ctx.condition === "windy-variant";
  return { storm, rain, snow, cold, hot, wind, fog: ctx.family === "fog", dark: ctx.phase === "night" || ctx.family === "fog", wet: rain || storm };
};
// what a scene needs: its width, and the px above the card
const NEED = { walk: 200, stand: 200, petals: 200, crown: 240, wash: 240, yoke: 260, stall: 210 };
function stageFor(run, need) {
  const all = DECOR.forPass(run.owner).filter((c) => c.width >= need);
  for (const room of [80, 66]) {
    const fit = all.filter((c) => c.room == null || c.room >= room);
    if (!fit.length) continue;
    const max = Math.max(...fit.map((c) => c.width));
    // the card whose neighbour above has the least text where people stand
    const wide = fit.filter((c) => c.width >= max * 0.85), cost = wide.map((c) => inkCost(c, c.l, c.width, 72));
    const card = wide[cost.indexOf(Math.min(...cost))];
    return { card, low: room < 80 };
  }
  return null;
}

// The set of a scene: its actors, and what is said of them.
function setOf(run, C, ctx, leg, low) {
  const L = lookOf(ctx);
  const wp = (L.wet ? "r" : L.snow ? "s" : "") + (L.cold ? "c" : "");
  const T = { run, C, ctx, L, leg, low, x0: leg.x0, x1: leg.x1, y: leg.y, W: leg.x1 - leg.x0 };
  T.alive = () => !run.dead && !C.halted;
  const mk = (sp, name, x, up = 0, d = 1, frame = STAND_F, shown = true, o = {}) => {
    const a = C.actor(sp, name, { cycle: o.cycle || 560, dress: (el) => { if (L.dark && o.glow !== false) run.glow(el, o.glow || 76, sp.w / 2, sp.h * 0.6); } });
    C.place(a, x, leg.y - up, d);
    C.pose(a, frame, d);
    if (!shown) a.el.style.opacity = "0";
    return a;
  };
  T.mk = mk;
  T.person = (kind, x, o = {}) => {
    const key = `p_${kind}_${wp}`;
    const a = mk(S(key), kind, x, o.up || 0, o.d || 1, o.f != null ? o.f : STAND_F, o.shown !== false, { cycle: 520 });
    a.el.dataset.sfKind = kind;
    a.mouth = [KINDS[kind].small || 0, 0];
    T.folk.push(a);
    return a;
  };
  T.folk = [];
  T.oxen = [];
  T.pairSheet = (top, ropes, blanket_) => S(`pair_${top}_${blanket_ && L.cold ? "b" : L.wet ? "r" : L.snow ? "s" : ""}_${ropes}`);
  T.pair = (x, top, ropes, o = {}) => {
    const t = top === "crown" && low ? "low" : top;
    const a = mk(T.pairSheet(t, ropes, o.blanket), PAIR.name, x, 0, 1, 4, o.shown !== false, { cycle: 900, glow: 130 });
    a.el.dataset.sfTop = t;
    a.top = t;
    a.ropes = ropes;
    a.mouths = [[10, 22], [32, 29]];
    T.oxen.push(a);
    return a;
  };
  T.heads = (x) => mk(S(`heads_${low ? "low" : "tall"}_${L.snow ? "s" : ""}`), "ox-heads", x, 0, 1, 0, false, { glow: false });
  // a lad with the crown on his two hands: its middle CHEST.dx px ahead of him
  T.cradle = async (lad, crownA, x, v = 30) => {
    const ms = Math.max(500, (Math.abs(x - crownA.x) / v) * 1000);
    C.place(lad, crownA.x - CHEST.dx, lad.y, 1);
    C.pose(lad, { from: WCRADLE, n: 4, ms: 520 }, 1);
    await $(Promise.all([
      C.move(lad.el, [C.at(lad, lad.x, lad.y), C.at(lad, x - CHEST.dx, lad.y)], ms),
      C.move(crownA.el, [C.at(crownA, crownA.x, crownA.y), C.at(crownA, x, T.y - CHEST.up)], ms),
    ]));
    C.place(lad, x - CHEST.dx, lad.y, 1);
    C.place(crownA, x, T.y - CHEST.up, 1);
    C.pose(lad, CRADLE, 1);
  };
  // the crown up or down between the chest and the yoke, his hands under it
  T.hoist = async (lad, crownA, up, pose) => {
    C.pose(lad, pose, 1);
    await $(C.move(crownA.el, [C.at(crownA, crownA.x, crownA.y), C.at(crownA, crownA.x, T.y - up)], 500));
    C.place(crownA, crownA.x, T.y - up, 1);
  };
  T.single = (x, o = {}) => {
    const a = mk(S(`ox_${o.dull ? 1 : 0}_${L.snow && !o.indoor ? "s" : ""}`), "ox", x, o.up || 0, o.d || 1, o.f != null ? o.f : O_STAND, o.shown !== false, { cycle: 900, glow: 100 });
    a.mouths = [[32, 22]];
    T.oxen.push(a);
    return a;
  };
  // a roof: its shingles half see-through, its edges and posts over them
  T.roof = (key, x, fade = 0) => {
    if (key === "roofLong") { T.roof("roofLeft", x - HALF, fade); T.roof("roofRight", x + HALF, fade); return; }
    const parts = [[T.thing(`${key}Fill`, x, 0, `${key}-fill`), SEE_THROUGH], [T.thing(key, x), 1]];
    for (const [a, to] of parts) { a.el.style.opacity = fade ? "0" : String(to); if (fade) T.fade(a, to, fade); }
  };
  // a thing standing or lying on the card: its bottom centre at (x, y - up)
  T.thing = (key, x, up = 0, name = key, frame = 0) => {
    const a = mk(S(key), name, x, up, 1, frame, true, { glow: false });
    return a;
  };
  T.crownActor = (name, x, up, shown, glow = false) => { const a = mk(T.crownSheet(), name, x, up, 1, 0, shown, { glow }); a.still = 0; return a; };
  T.crownSheet = () => S(`${low ? "crownLow" : "crown"}_${L.wet ? "r" : L.snow ? "s" : ""}`);
  T.fade = (a, to, ms = 500) => C.move(a.el, [{ opacity: getComputedStyle(a.el).opacity }, { opacity: to }], ms);
  T.wait = (ms) => $(C.wait(ms));
  T.pose = (a, f, d) => C.pose(a, f, d);
  // walk to x (at v px/s), then stand in f
  T.go = async (a, x, v, f = STAND_F, walk = null) => {
    const p = C.walk(a, leg, x, v || a.speed);
    if (walk != null && a.x === x) C.pose(a, { from: walk, n: 4, ms: a.cycle }, a.d);
    const ok = await p;
    if (ok) C.pose(a, f, a.d);
    return ok;
  };
  // in walking from the card's end (fading in on the move) to x
  T.come = (a, x, v = 55, f = STAND_F, from) => {
    const half = a.w / 2, start = from != null ? from : x < (leg.x0 + leg.x1) / 2 ? leg.x0 + Math.min(half, 16) : leg.x1 - Math.min(half, 16);
    C.place(a, start, a.y, Math.sign(x - start) || a.d);
    T.fade(a, 1, 500);
    return T.go(a, x, v, f);
  };
  // a little picture worn at (x, y) px of the actor's box (mirrored with it)
  T.worn = (a, key, x, y, f = 0, look = key) => wearFrame(a.el, S(key), x, y, look, f);
  T.fx = (key, frame, x, y, kf, ms, o = {}) => {
    const sp = S(key), el = frameEl(sp, frame, 0, 0, { attrs: `data-sf-bit="${o.name || key}"` });
    const at = (dx, dy, op) => ({ transform: `translate(${Math.round(x + dx - sp.w / 2)}px,${Math.round(y + dy - sp.h / 2)}px)`, opacity: op });
    if (!leg.c) el.dataset.sfFixed = "";
    el.style.transform = at(0, 0).transform;
    run.stage.appendChild(el);
    return run.move(el, kf.map(([dx, dy, op]) => at(dx, dy, op)), ms).then(() => el.remove());
  };
  T.spray = (x, y, n = 5) => { for (let i = 0; i < n; i++) T.fx("bloom", i % 4 === 3 ? 1 + (i % 3) : i % 4, x, y, [[0, 0, 1], [(i - n / 2) * 13, -30 - (i % 3) * 9, 1], [(i - n / 2) * 24, 22 + (i % 2) * 14, 0]], 1900 + i * 90); };
  // The small weather of the scene: breath in the cold, drops off the
  // crown in rain, single flowers off it in the wind.
  T.weather = () => {
    let n = 0;
    const tick = () => {
      if (!T.alive()) return;
      n++;
      const shownA = (a) => a.el.isConnected && +getComputedStyle(a.el).opacity > 0.5;
      if (L.cold) {
        // a puff goes ahead of a walker at the walker's own pace
        // and never over anybody's face: a puff whose way crosses one is left out
        const onFace = (x, y, d, go) => {
          const a = x + d * 10, b = a + d * 5 + go * 2, l = Math.min(a, b) - 18, r = Math.max(a, b) + 18;
          return T.folk.some((f) => { const p = shownA(f) && actorAt(f.el); return p && p.x !== x - d * 4 && p.x + 8 > l && p.x - 8 < r && y > p.y - 56 && y - 22 < p.y - 20; });
        };
        const puffAt = (x, y, d, go) => !onFace(x, y, d, go) && T.fx("mist", 0, x + d * 10, y, [[0, 0, 0.95], [d * 3 + go, -7, 0.9], [d * 5 + go * 2, -15, 0]], 1200, { name: "breath" });
        const who = [...T.oxen.filter(shownA).map((a) => [a, actorAt(a.el)]), ...T.folk.filter((a, i) => (i + n) % 2 === 0 && shownA(a)).map((a) => [a, actorAt(a.el)])];
        run.later(90, () => {
          if (!T.alive()) return;
          for (const [a, was] of who) {
            const at = a.el.isConnected && actorAt(a.el);
            if (!at || !was) continue;
            const go = Math.max(-40, Math.min(40, ((at.x - was.x) / 0.09) * 0.6)); // half the way walked in its life
            if (a.mouths) for (const [mx, my] of a.mouths) puffAt(at.x + at.d * mx, at.y - (a.el.sfDown ? 12 : my), at.d, go);
            else puffAt(at.x + at.d * 4, at.y - 34 + a.mouth[0] * 2, at.d, go);
          }
        });
      }
      const p = T.crownOn && shownA(T.crownOn) ? actorAt(T.crownOn.el) : null;
      if (p && L.wet) T.fx("drop", 0, p.x - 34 + ((n * 23) % 50), p.y - 38, [[0, 0, 1], [0, 22, 1], [0, 34, 0]], 800, { name: "drip" });
      if (p && L.wind && n % 2) T.fx("bloom", 0, p.x - 20, p.y - 62, [[0, 0, 1], [-38, -20, 1], [-90, -26, 0]], 1700, { name: "blown" });
      run.later(900, tick);
    };
    run.later(400, tick);
  };
  return T;
}

// Everything still there goes at once, the whole picture.
async function curtain(T) {
  const left = T.C.actors.filter((a) => a.el.isConnected && +getComputedStyle(a.el).opacity > 0.05);
  await Promise.all(left.map((a) => T.fade(a, 0, 700)));
}

// ---- walk: the procession, and its narrow and bottom forms
// form: "full" (riders, fiddlers, villagers), "small" (one leader, one girl),
// "roof" (the storm), "plain" (the morning's pair), "girls" (dawn), "one"
// (the night's ox)
async function walkScene(T, form, D) {
  const { C, L, x0, x1, W, run, ctx } = T;
  const roof = form === "roof", small = form === "small" || (roof && W < 340), full = !small && (form === "full" || roof);
  // where the pair halts for the reaching: far enough along that the girls and
  // villagers behind it are on the card (in a storm: the fiddlers before it too)
  const A = Math.round(roof ? Math.max(x0 + 118, Math.min(x1 - 180, x0 + W * 0.55)) : Math.max(x0 + 118, Math.min(x1 - 128, x0 + W * 0.7)));
  // in a storm everybody stands under the roof, inside the card
  const wide = roof && W >= 340;
  if (roof) T.roof(wide ? "roofLong" : "roofSmall", wide ? Math.round(x0 + W / 2) : A + 14, 700);
  if (form === "girls") {
    const g = [0, 1].map((i) => T.person(`girl${i}`, x0, { shown: false }));
    const arm = g.map((a) => T.worn(a, "armful", 26, 26));
    const v = Math.max(34, W / 14);
    await Promise.all(g.map(async (a, i) => {
      await T.wait(i * 1300);
      C.place(a, x0 + 14, a.y, 1); T.fade(a, 1, 500);
      const p = C.walk(a, T.leg, x1 - 16, v);
      C.pose(a, { from: WCARRY, n: 4, ms: a.cycle });
      await $(T.wait(Math.max(0, ((x1 - 16 - x0 - 14) / v) * 1000 - 600)));
      T.fade(a, 0, 600);
      await $(p);
    }));
    return;
  }
  if (form === "one") {
    const o = T.single(x0, { shown: false }), lead = T.person("lad", x0, { shown: false });
    const v = Math.max(28, W / 18), GAP = 62, from = x0 + 44, to = x1 - 16 - GAP;
    const rope = T.worn(lead, "rope", -6, 38);
    rope.dataset.sfRope = "1";
    C.place(o, from, o.y, 1); C.place(lead, from + GAP, lead.y, 1);
    T.fade(o, 1, 700); T.fade(lead, 1, 700);
    T.weather();
    const p = Promise.all([C.walk(o, T.leg, to, v), C.walk(lead, T.leg, to + GAP, v)]);
    C.pose(lead, { from: WROPEB, n: 4, ms: 520 }, 1);
    await T.wait(Math.max(0, ((to - from) / v) * 1000 - 700));
    T.fade(o, 0, 700); T.fade(lead, 0, 700);
    await $(p);
    return;
  }
  // the members, each at its place behind or ahead of the pair
  const M = [], add = (a, off, o = {}) => { const m = { a, off, ...o }; M.push(m); return m; };
  const withCrown = form !== "plain", P0 = x0;
  const ropes = full ? 2 : 1;
  let fog = null, pairA;
  if (full && !L.storm && W >= 320) [196, 256].forEach((off) => add(T.mk(S(`horse_${(L.wet ? "r" : L.snow ? "s" : "") + (L.cold ? "c" : "")}`), "rider", P0, 0, 1, 4, false, { cycle: 620, glow: 90 }), off, { rider: true }));
  const fids = full && !small ? (wide || !roof ? [118, 152] : []).map((off) => add(T.person("fiddler", P0, { shown: false }), off, { fid: true })) : [];

  const farLead = full ? add(T.person("lad", P0, { shown: false, up: 2 }), 82, { walk: WROPEB, rest: ROPEB, tie: true }) : null;
  pairA = add(T.pair(P0, withCrown ? "crown" : "yoke", ropes, { shown: false }), 0, { tie: true });
  const pairSp = pairA.a;
  if (withCrown) T.crownOn = pairSp;
  const nearLead = add(T.person("leadRed", P0, { shown: false }), 52, { walk: L.wind ? WLEAN : L.hot ? WFAN : WROPEA, rest: L.wind ? WLEAN + 1 : L.hot ? FAN : ROPEA, tie: true });
  const bucketLad = form === "plain" ? add(T.person("lad", P0, { shown: false }), -90) : null;
  if (bucketLad) T.worn(bucketLad.a, "bucket", 25, 38);
  if (L.fog && withCrown) {
    const low = pairSp.top === "low", at = CROWN_AT[low ? "low" : "tall"];
    const dx = (at.x + (low ? LW : CW) / 2 - GW / 2) * 2, up = (PAIR_H[low ? "low" : "tall"] - at.y - (low ? LH : CH)) * 2;
    fog = add(T.crownActor("fog-crown", P0, up, false), dx, { first: true });
  }
  let villagers = [], girls = [];
  if (roof && full) {
    girls = [0, 1, 2].map((i) => add(T.person(`girl${i}`, P0, { shown: false }), -90 - i * 25, { girl: i }));
  } else if (full) {
    villagers = [["oldman", -176], ["woman", -203], ["child", -229]].map(([k, off]) => add(T.person(k, P0, { shown: false }), off));
    girls = [0, 1, 2].map((i) => add(T.person(`girl${i}`, P0, { shown: false }), -92 - i * 28, { girl: i }));
  } else if (form === "small") {
    const i = girlsOf(D.st.walks || 0)[1];
    girls = [];
    girls[i] = add(T.person(`girl${i}`, x0 + 16, { shown: false }), 0, { girl: i, apart: true });
  }
  const march = M.filter((m) => !m.apart);
  T.weather();
  if (L.cold) pairSp.cycle = 900;
  const front = Math.max(...march.map((m) => m.off)), back = Math.min(...march.map((m) => m.off));
  const v = Math.max(34, Math.min(110, (W + front - back) / (full ? 16 : 13)));
  const hw = (m) => Math.min(m.a.w / 2, 30);
  let px = x0 + hw(pairA) - (roof ? 0 : front - 20);
  if (roof) px = wide ? Math.round(x0 + Math.max(156, Math.min(W * 0.46, W - 168))) : Math.max(x0 + 50, A - 70);
  const ahead = Math.max(...march.filter((m) => m.tie).map((m) => m.off));
  // the pair and those who hold its ropes come into the picture together, once
  // the whole pair is on it
  const inside = (x, m) => m.tie ? px >= x0 + pairA.a.w / 2 - 1 && x <= x1 - 15 : x >= x0 + Math.min(hw(m), 16) - 1 && x <= x1 - Math.min(hw(m), 16) + 1;
  for (const m of march) {
    C.place(m.a, px + m.off, m.a.y, 1);
    m.in = false;
    if (inside(px + m.off, m) || roof) { m.in = true; T.fade(m.a, 1, roof ? 700 : m.first ? 500 : L.fog && m === pairA ? 2200 : 700); }
  }
  // all of them d px on, together
  const roll = async (d, speed = v, skip = []) => {
    const ms = (d / speed) * 1000, all = [];
    px += d;
    for (const m of march) {
      if (skip.includes(m)) continue;
      const from = m.a.x, to = from + d, lo = x0 + Math.min(hw(m), 16), hi = x1 - Math.min(hw(m), 16);
      const short = m.tie ? x0 + pairA.a.w / 2 - (px - d) : lo - from;
      if (!m.in && !m.gone && short <= d) { m.in = true; run.later(Math.max(0, (short / speed) * 1000), () => T.alive() && T.fade(m.a, 1, L.fog && m === pairA ? 2200 : 500)); }
      // the pair and those who hold its ropes leave the picture together
      const over = m.tie ? px - d + ahead + d - (x1 - 16) : to - hi;
      if (m.in && !m.gone && over > 0) { m.gone = true; run.later(Math.max(0, ((d - over) / speed) * 1000 - 450), () => T.alive() && T.fade(m.a, 0, 600)); }
      all.push(C.walk(m.a, T.leg, to, speed));
      if (m.walk != null) C.pose(m.a, { from: m.walk, n: 4, ms: m.a.cycle });
      if (m.rider) C.pose(m.a, { from: 0, n: 4, ms: m.a.cycle });
    }
    const ok = await Promise.all(all);
    for (const m of march) if (!skip.includes(m)) C.pose(m.a, m.rider ? 4 : m.rest != null ? m.rest : STAND_F);
    if (!ok.every(Boolean)) throw STOP;
  };
  // notes from the fiddles
  const tunes = () => {
    if (!T.alive()) return;
    for (const m of fids) if (+getComputedStyle(m.a.el).opacity > 0.5) { const at = actorAt(m.a.el); if (at) rise(run, run.stage, S("tune"), at.x + 12, at.y - 46, { up: 26, clear: true, dx: 10 }); }
    run.later(1100, tunes);
  };
  if (fids.length) run.later(900, tunes);
  const show = (m) => { if (!m.in && !m.apart) { m.in = true; T.fade(m.a, 1, 400); } };
  const stop = A - px;
  if (form === "plain") {
    await roll(x1 - px - back + 10);
    return;
  }
  if (form === "one") return;
  if (stop > 0) await roll(stop);
  if (roof) {
    for (const m of fids) C.pose(m.a, FIDDLE);
    C.pose(nearLead.a, NECK);
    await T.wait(2500);
  }
  {
    const pairs = girlsOf(D.st.walks || 0);
    diaryMark(D, "walks", (D.st.walks || 0) + 1);
    const HAND = -50; // where a girl stands to touch the crown's lowest lobe
    // beat 4: the first girl walks beside the near ox and reaches on tiptoe
    const g1 = girls[full ? pairs[0] : pairs[1]];
    if (g1) {
      if (g1.apart) {
        C.place(g1.a, x0 + 16, g1.a.y, 1); T.fade(g1.a, 1, 500);
        await $(T.go(g1.a, px + HAND, 55));
      } else {
        const j = T.go(g1.a, px + 24 + HAND, v + Math.max(20, (px + 24 + HAND - g1.a.x) / 2.4));
        show(g1);
        if (full && !roof) await roll(24, 16, [g1]);
        await $(j);
        if (roof) await $(T.go(g1.a, px + HAND, 40));
      }
      g1.a.el.dataset.sfReaching = "1";
      C.pose(g1.a, REACH, 1);
      await T.wait(2600);
      delete g1.a.el.dataset.sfReaching;
      // back to her place, her hand to her mouth; the other two clap
      const back = T.go(g1.a, full ? px + g1.off : g1.a.x - 18, 40, MOUTH);
      C.pose(g1.a, { from: 0, n: 4, ms: 520 }, 1);
      await $(back);
      C.pose(g1.a, MOUTH, 1);
      if (full) for (const m of girls) if (m !== g1) { show(m); safe(() => C.hold([[m.a, [CLAP, CLAP + 1], 1]], 1800, 260)); }
      await T.wait(1800);
    }
    // beat 5: the second cannot reach; her leader stays the pair with a word
    const g2 = full ? girls[pairs[1]] : null;
    if (g2) {
      if (g1) C.pose(g1.a, STAND_F, 1);
      const small2 = pairs[1] === 2;
      show(g2);
      g2.a.el.dataset.sfSecond = "1";
      await $(T.go(g2.a, px + HAND, 55));
      C.pose(g2.a, LOWREACH, 1);
      await T.wait(1100);
      if (nearLead) { nearLead.a.el.dataset.sfStays = "1"; if (nearLead.tie) C.pose(nearLead.a, SLOW, -1); else C.pose(nearLead.a, OUT, 1); }
      await T.wait(900);
      if (small2) {
        const friend = girls[0] === g2 ? girls[1] : girls[0];
        show(girls.find((m) => m.a === friend.a));
        await $(T.go(friend.a, px + HAND - 20, 50, HOLD));
        C.pose(friend.a, HOLD, 1);
        await $(C.move(g2.a.el, [C.at(g2.a, g2.a.x, T.y), C.at(g2.a, g2.a.x, T.y - 8)], 500));
        g2.a.y = T.y - 8;
      }
      C.pose(g2.a, REACH, 1);
      await T.wait(2400);
      if (g2.a.y !== T.y) { await $(C.move(g2.a.el, [C.at(g2.a, g2.a.x, g2.a.y), C.at(g2.a, g2.a.x, T.y)], 400)); g2.a.y = T.y; }
      // back among the others
      await Promise.all(girls.filter((m) => m.a.x !== px + m.off).map((m) => T.go(m.a, px + m.off, 40)).map($));
      for (const m of girls) C.pose(m.a, STAND_F, 1);
      if (nearLead) { delete nearLead.a.el.dataset.sfStays; C.pose(nearLead.a, nearLead.rest, 1); }
    }
    // beat 6: the child waves, the near ox turns an eye
    const child = villagers[2];
    if (child) {
      // a flower the wind took off the crown, caught
      if (L.wind) { await $(C.toss(S("bloom"), 0, { x: px - 30, y: T.y - 64 }, { x: child.a.x + 10, y: T.y - 20 }, 24, 900)); T.worn(child.a, "bloom", 25, 40); C.pose(child.a, CATCH, 1); await T.wait(700); }
      safe(() => C.hold([[child.a, [REACH, LOWREACH], 1]], 1400, 300));
      C.pose(pairSp, 7, 1);
      await T.wait(1500);
    }
    if (g1 && g1.apart) { run.later(900, () => T.alive() && T.fade(g1.a, 0, 500)); g1.a.d = -1; await $(T.go(g1.a, x0 + 14, 45)); await T.wait(100); }
  }
  if (roof) return;
  await roll(x1 - px - back + 10, Math.min(110, v * 1.4), march.filter((m) => m.gone));
}

// ---- stand: both drink in the shade
async function standScene(T) {
  const { C, L, x0, x1, W } = T;
  const roof = L.storm;
  const px = Math.round(Math.max(x0 + 70, Math.min(x0 + W * 0.45, x1 - 135)));
  if (roof) T.roof(W >= 300 ? "roof" : "roofSmall", px + 14);
  else T.thing("tree", Math.max(x0 + 32, px - 94));
  const pairA = T.pair(px, "crown", 3, { shown: false, blanket: true });
  T.crownOn = pairA;
  if (L.cold) pairA.el.dataset.sfBlanket = "1";
  const old = T.person("oldman", x0, { shown: false });
  const lad = T.person("lad", x1, { shown: false, d: -1 });
  const bucket = T.worn(lad, "bucket", 26, 36);
  const holder = T.person("lad", x0, { shown: false });
  T.weather();
  const from = Math.max(x0 + 30, px - 50);
  T.fade(holder, 1, 500); C.place(holder, from + 82, holder.y, 1);
  const led = C.walk(holder, T.leg, px + 82, 40);
  C.pose(holder, { from: WROPEB, n: 4, ms: 520 }, 1);
  await Promise.all([T.come(pairA, px, 40, 4, from), led].map($));
  C.pose(holder, ROPEB, 1);
  await $(T.come(lad, px + 30, 60, LOW, x1 - 14));
  C.pose(lad, LOW, -1);
  C.pose(pairA, 5, 1);
  pairA.el.dataset.sfDrink = "near";
  const flies = () => { if (!T.alive() || !pairA.el.isConnected) return; if (!L.cold && !L.wet) T.fx("fly", 0, px - 56, T.y - 34, [[0, 0, 1], [-8, -9, 1], [4, -14, 1], [-18, -6, 0]], 1400); T.run.later(1500, flies); };
  flies();
  await T.wait(L.hot ? 3600 : 2400);
  C.pose(pairA, 4, 1);
  await $(T.go(lad, px + 46, 30, LOW));
  C.pose(lad, LOW, -1);
  C.pose(pairA, 6, 1);
  pairA.el.dataset.sfDrink = "far";
  await $(T.come(old, px - 22, 60, STAND_F, x0 + 14));
  C.pose(old, OUT, 1);
  old.el.dataset.sfStrokes = "1";
  for (let i = 0; i < (L.hot ? 6 : 4); i++) {
    await $(C.move(old.el, [C.at(old, px - 22, T.y), C.at(old, px - 19, T.y - 2), C.at(old, px - 22, T.y)], 900));
    if (i % 2) C.pose(pairA, i % 4 === 1 ? 7 : 6, 1);
  }
  // his hand comes down before the ox puts its head to the water again
  C.pose(old, STAND_F, 1);
  bucket.dataset.sfUsed = "1";
  C.pose(pairA, 5, 1);
  pairA.el.dataset.sfDrink = "near";
  await $(T.go(lad, px + 30, 30, LOW));
  C.pose(lad, LOW, -1);
  await T.wait(2200);
}

// ---- crown: the girls bind the flowers on, in the yard
async function crownScene(T) {
  const { C, L, x0, x1, W, ctx } = T;
  const mid = Math.round(x0 + W * 0.5), dawn = ctx.phase === "dawn";
  if (L.wet) T.roof("eave", mid);
  T.thing("bench", mid, 0, "bench");
  let stage = dawn ? 0 : 2;
  const put = (s) => T.mk(S("stages"), "frame", mid, 4, 1, s, false, { glow: false });
  let frame = put(stage);
  frame.el.style.opacity = "1";
  const to = async (s) => {
    const next = put(s);
    next.el.dataset.sfStage = String(s);
    // over the old one, the hands in front
    frame.el.after(next.el);
    await $(T.fade(next, 1, 700));
    frame.el.remove();
    frame = next;
    stage = s;
  };
  frame.el.dataset.sfStage = String(stage);
  T.thing("basket", mid - 58, 0, "basket");
  T.thing("basket", mid + 58, 0, "basket");
  const girls = [T.person("girl0", x0, { shown: false }), T.person("girl1", x1, { shown: false, d: -1 }), T.person("girl2", x0, { shown: false })];
  const at = [mid - 38, mid + 38, mid - 82 >= x0 + 14 ? mid - 82 : mid + 82];
  T.weather();
  await Promise.all([T.come(girls[0], at[0], 60, KNEEL, x0 + 14), T.come(girls[1], at[1], 60, STAND_F, x1 - 14), T.come(girls[2], at[2], 60, KNEELLOW, at[2] < mid ? x0 + 14 : x1 - 14)].map($));
  C.pose(girls[0], KNEEL, 1); C.pose(girls[1], OUT, -1); C.pose(girls[2], KNEELLOW, at[2] < mid ? 1 : -1);
  const stems = girls.map((a) => T.worn(a, "stem", 31, 40));
  // the stalk's end lies in the hand of the pose
  const hold = (el, i, x, y, low = 0) => { const [hx, hy] = handAt(x, y, (i === 2 ? 2 : 0) + low); el.style.left = `${hx - 5}px`; el.style.top = `${hy - 10}px`; };
  const bind = async (i, ms) => {
    const a = girls[i], s = stems[i], end = performance.now() + ms;
    while (performance.now() < end) {
      C.pose(a, KNEELLOW); hold(s, i, 17, 21, 6);
      await T.wait(500);
      if (i === 1) { C.pose(a, OUT); hold(s, i, 18, 18); } else { C.pose(a, KNEEL); hold(s, i, 18, 17, 5); }
      await T.wait(700);
    }
  };
  const work = async (ms) => { await Promise.all([0, 1, 2].map((i) => safe(() => bind(i, ms + i * 200)))); if (!T.alive()) throw STOP; };
  for (const s of dawn ? [1, 2] : [3, 4, 5]) { await work(2400); await to(s); }
  if (!dawn) {
    // one red rose set in; she leans back to look, and moves it a hand's width
    stems[1].remove();
    const a = girls[1];
    const held = () => { const [hx, hy] = handAt(18, 18), r = T.worn(a, "rose", hx - 4, hy - 8); a.el.dataset.sfRose = "1"; return r; };
    // a few steps with it, facing the frame, the hand held out
    const step = async (x, v) => {
      const ms = (Math.abs(x - a.x) / v) * 1000;
      C.place(a, a.x, a.y, -1);
      C.pose(a, { from: WROSE, n: 4, ms: 520 }, -1);
      await $(C.move(a.el, [C.at(a, a.x, a.y), C.at(a, x, a.y)], ms));
      C.place(a, x, a.y, -1);
      C.pose(a, OUT, -1);
    };
    const let_ = (r) => { r.remove(); delete a.el.dataset.sfRose; };
    // the rose goes where her hand takes it, and stays there
    let rose = held();
    C.pose(a, OUT, -1);
    await T.wait(700);
    await step(mid + 25, 18);
    await T.wait(300);
    await to(6);
    let_(rose);
    await T.wait(300);
    await $(T.go(a, at[1] + 14, 22, MOUTH));
    a.el.dataset.sfLooks = "1";
    C.pose(a, MOUTH, -1);
    await T.wait(1300);
    await $(T.go(a, mid + 25, 22, OUT));
    C.pose(a, OUT, -1);
    await T.wait(300);
    rose = held();
    await to(5);
    await step(mid + 33, 10);
    await T.wait(300);
    await to(7);
    let_(rose);
    await T.wait(900);
  }
  await work(1400);
}

// ---- wash: two oxen washed until they shine
async function washScene(T) {
  const { C, L, x0, x1, W } = T;
  const off = Math.max(0, Math.round((W - 240) / 2)), X = (u) => x0 + off + u;
  const o1 = T.single(X(72), { dull: 1 }), o2 = T.single(X(180), { dull: 1 });
  const pour = T.person("lad", x0, { shown: false }), brush = T.person("lad", x0, { shown: false });
  const bucket = T.worn(pour, "bucket", 26, 36);
  const br = T.worn(brush, "brush", 31, 40);
  T.weather();
  await Promise.all([T.come(pour, X(30), 55, STAND_F, x0 + 14), T.come(brush, X(132), 80, BRUSH, x0 + 30)].map($));
  // one pours along a back, the other brushes a flank in long strokes
  const doPour = async () => {
    C.pose(pour, POUR, 1);
    bucket.style.left = "30px"; bucket.style.top = "20px"; setFrame(bucket, S("bucket"), 1);
    pour.el.dataset.sfPours = "1";
    for (let i = 0; i < 14; i++) {
      T.fx("drop", 0, X(30) + 24, T.y - 30, [[0, 0, 1], [10 + (i % 3) * 7, -2, 1], [16 + (i % 4) * 9, 13, 1], [18 + (i % 4) * 9, 30, 0]], 800, { name: "water" });
      await T.wait(220);
      if (i % 2) T.fx("drop", 0, X(30) + 30, T.y - 27, [[0, 0, 1], [14 + (i % 5) * 6, 8, 1], [18 + (i % 5) * 6, 20, 0]], 700, { name: "water" });
    }
    C.pose(pour, LOW, 1);
    bucket.style.left = "26px"; bucket.style.top = "36px"; setFrame(bucket, S("bucket"), 0);
    delete pour.el.dataset.sfPours;
  };
  const doBrush = async (n) => {
    for (let i = 0; i < n; i++) {
      C.pose(brush, i % 2 ? BRUSH + 1 : BRUSH, 1);
      br.style.left = i % 2 ? "33px" : "31px"; br.style.top = i % 2 ? "42px" : "34px";
      if (i === 2) { C.pose(o2, O_LEAN); o2.el.dataset.sfLeans = "1"; }
      await T.wait(450);
    }
  };
  await Promise.all([safe(doPour), safe(() => doBrush(10))]);
  if (!T.alive()) throw STOP;
  await Promise.all([safe(doPour), safe(() => doBrush(8))]);
  if (!T.alive()) throw STOP;
  C.swap(o2, S(`ox_0_${L.snow ? "s" : ""}`));
  C.pose(o2, O_STAND);
  br.remove();
  // a wet rag over the white face; the ox blinks
  T.thing("bucket", X(142), 0, "rag-bucket");
  await $(T.go(brush, X(117), 30, WIPE));
  C.pose(brush, WIPE, -1);
  const [hx, hy] = handAt(20, 13), cloth = T.worn(brush, "cloth", hx - 2, hy - 1);
  brush.el.dataset.sfCloth = "1";
  for (let i = 0; i < 6; i++) {
    C.pose(brush, i % 2 ? WIPE + 1 : WIPE, -1);
    cloth.style.top = `${hy - 1 + (i % 2) * 4}px`;
    C.pose(o1, i % 2 ? O_BLINK : O_STAND);
    T.fx("drop", 0, X(117) - 20, T.y - 26 + (i % 2) * 4, [[0, 0, 1], [0, 12, 1], [0, 22, 0]], 800, { name: "water" });
    await T.wait(550);
  }
  C.swap(o1, S(`ox_0_${L.snow ? "s" : ""}`));
  C.pose(o1, O_BLINK);
  await T.wait(500);
  C.pose(o1, O_STAND);
  for (const [o, i] of [[o1, 0], [o2, 1], [o1, 2], [o2, 3]]) { T.fx("shine", 0, o.x - 20 + i * 10, T.y - 32 - (i % 2) * 6, [[0, 0, 0], [0, -2, 1], [0, -4, 0]], 900); await T.wait(300); }
  await T.wait(1200);
}

// ---- yoke: the yoke over the necks, the crown stood on it
async function yokeScene(T) {
  const { C, x0, x1, W, low, run } = T;
  const px = Math.round(Math.max(x0 + 80, Math.min(x0 + W * 0.45, x1 - 150)));
  const pairA = T.pair(px, "bare", 1, { shown: false });
  const top = low ? "low" : "crown", cw = low ? LW : CW, at = CROWN_AT[low ? "low" : "tall"];
  const cx = px + (at.x + cw / 2 - GW / 2) * 2, up = (PAIR_H[low ? "low" : "tall"] - at.y - (low ? LH : CH)) * 2;
  const leader = T.person("leadRed", x0, { shown: false });
  const old = T.person("oldman", x0, { shown: false });
  T.weather();
  // both are led in, and the leader keeps the rope
  const from = Math.max(x0 + 44, px - 60);
  T.fade(leader, 1, 500); C.place(leader, from + 52, leader.y, 1);
  const led = C.walk(leader, T.leg, px + 52, 36);
  C.pose(leader, { from: WROPEA, n: 4, ms: 520 }, 1);
  await Promise.all([T.come(pairA, px, 36, 4, from), led].map($));
  C.pose(leader, ROPEA, 1);
  // the yoke is carried to the necks in the old man's hands and laid over them
  const [hx, hy] = handAt(18, 18), beam = T.worn(old, "beam", hx - 22, hy - 6);
  await $(T.come(old, px - 22, 60, OUT, x0 + 14));
  await T.wait(500);
  C.pose(old, LOWREACH, 1);
  beam.style.top = `${handAt(18, 13)[1] - 6}px`;
  await T.wait(600);
  C.swap(pairA, T.pairSheet("yoke", 1));
  pairA.el.dataset.sfTop = "yoke";
  beam.remove();
  await T.wait(500);
  run.later(Math.max(0, ((old.x - x0 - 14) / 60) * 1000 - 600), () => T.alive() && T.fade(old, 0, 600));
  await $(T.go(old, x0 + 12, 60));
  // two lads carry the crown across the yard by its frame; before the oxen one
  // takes it on both hands and stands it on the yoke, from beside the near ox's
  // shoulder, and the other goes back
  const gap = 40, far = Math.max(x0 + 14 + gap, cx - 110), meet = Math.max(far, cx - 56);
  const crownA = T.crownActor("carried", far, 30, false);
  const over = T.heads(px);
  const l1 = T.person("lad", x0, { shown: false }), l2 = T.person("lad", x0, { shown: false, d: -1 });
  C.place(l1, far - gap, l1.y, 1); C.place(l2, far + gap, l2.y, -1);
  for (const a of [crownA, l1, l2]) T.fade(a, 1, 600);
  over.el.style.opacity = "1";
  const carry = async (a, x, d) => { const p = C.walk(a, T.leg, x, 34); C.pose(a, { from: WGRIP, n: 4, ms: 520 }, d); await $(p); C.pose(a, GRIP, d); };
  C.pose(l1, GRIP, 1); C.pose(l2, GRIP, -1);
  await Promise.all([$(C.move(crownA.el, [C.at(crownA, far, crownA.y), C.at(crownA, meet, crownA.y)], Math.max(500, ((meet - far) / 34) * 1000))), carry(l1, meet - gap, 1), carry(l2, meet + gap, -1)]);
  C.place(crownA, meet, crownA.y, 1);
  // the first takes it on both hands, then the second lets go
  C.pose(l1, CRADLE, 1);
  await $(Promise.all([
    C.move(l1.el, [C.at(l1, l1.x, l1.y), C.at(l1, meet - CHEST.dx, l1.y)], 700),
    C.move(crownA.el, [C.at(crownA, meet, crownA.y), C.at(crownA, meet, T.y - CHEST.up)], 700),
  ]));
  C.place(l1, meet - CHEST.dx, l1.y, 1);
  C.place(crownA, meet, T.y - CHEST.up, 1);
  await T.wait(400);
  const aside = Math.max(x0 + 14, px - 136);
  run.later(Math.max(0, ((l2.x - aside) / 60) * 1000), () => T.alive() && C.pose(l2, STAND_F, 1));
  const left = T.go(l2, aside, 60);
  await T.cradle(l1, crownA, cx, 34);
  await $(left);
  C.pose(l2, STAND_F, 1);
  l1.el.dataset.sfLifts = "1";
  await T.wait(300);
  await T.hoist(l1, crownA, CHEST.mid, LIFTMID);
  await T.hoist(l1, crownA, up, LIFT);
  C.swap(pairA, T.pairSheet(top, 1));
  pairA.el.dataset.sfTop = top;
  T.crownOn = pairA;
  await T.wait(350);
  crownA.el.remove();
  over.el.remove();
  // he steps back; a girl ties it at both sides
  C.pose(l1, STAND_F, 1);
  await $(T.go(l1, Math.max(x0 + 14, cx - cw - 62), 40));
  C.pose(l1, STAND_F, 1);
  const girl = T.person("girl0", x0, { shown: false });
  await $(T.come(girl, cx - cw - 16, 70, LOWREACH, x0 + 14));
  girl.el.dataset.sfTies = "1";
  C.pose(girl, LOWREACH, 1);
  const tie = (dx) => { const a = T.mk(S("ribbon"), "ribbon", cx + dx, up + 8, 1, 0, false, { glow: false }); T.fade(a, 1, 400); return a; };
  await T.wait(600);
  tie(-18);
  await T.wait(1000);
  await $(T.go(girl, cx + cw + 16, 60));
  C.pose(girl, LOWREACH, -1);
  await T.wait(500);
  tie(18);
  await T.wait(1000);
  // everybody steps back to look
  await $(T.go(girl, Math.max(x0 + 40, cx - cw - 34), 50));
  C.pose(girl, MOUTH, 1);
  await T.wait(2000);
}

// ---- petals: the crown lifted off, carried to its stand, pulled apart
async function petalsScene(T) {
  const { C, L, x0, x1, W, low, run } = T;
  const oxen = W >= 300;
  const cw = low ? LW : CW, at = CROWN_AT[low ? "low" : "tall"], up = (PAIR_H[low ? "low" : "tall"] - at.y - (low ? LH : CH)) * 2;
  const gap = low ? 44 : 40, SET = 12, HELD = 30;
  // the stand by the door, left of the pair; the pair comes in led, by the far end
  const cx = Math.round(oxen ? x0 + Math.max(100, Math.min(124, W - 240)) : x0 + W / 2);
  // in a storm they come in to where they stay
  const away = Math.round(x1 - 100), px = L.storm ? away : Math.round(x1 - 150);
  if (L.storm) T.roof(W >= 340 ? "roofLong" : "roofSmall", Math.round(x0 + W / 2));
  T.thing("stand", cx, 0, "stand");
  let pairA = null, leaders = [];
  if (oxen) {
    pairA = T.pair(px, "crown", 2, { shown: false });
    T.crownOn = pairA;
    leaders = [["oldman", 52, WROPEA, ROPEA], ["woman", 82, WROPEB, ROPEB]].map(([k, off, walk, rest]) => ({ a: T.person(k, x0, { shown: false }), off, walk, rest }));
  }
  // the pair and those who hold its ropes, together
  const lead = async (from, to, v) => {
    const all = leaders.map((m) => { C.place(m.a, from + m.off, m.a.y, 1); const p = C.walk(m.a, T.leg, to + m.off, v); C.pose(m.a, { from: m.walk, n: 4, ms: 520 }, 1); return p; });
    C.place(pairA, from, pairA.y, 1);
    all.push(C.walk(pairA, T.leg, to, v));
    await $(Promise.all(all));
    for (const m of leaders) C.pose(m.a, m.rest, 1);
    C.pose(pairA, 4, 1);
  };
  const crownX = oxen ? px + (at.x + cw / 2 - GW / 2) * 2 : x0 + 56;
  const crownA = T.crownActor("carried", crownX, oxen ? up : CHEST.up, false, 110);
  const over = oxen ? T.heads(px) : null;
  const l1 = T.person("lad", x0, { shown: false });
  const l2 = oxen ? T.person("lad", x0, { shown: false, d: -1 }) : null;
  const lads = [l1, l2].filter(Boolean), side = (a) => (a === l1 ? -gap : gap);
  const pose = (f) => lads.forEach((a) => C.pose(a, f, a === l1 ? 1 : -1));
  // the crown and the lads who hold it, to x, its foot at h
  const carry = async (x, h, v = 30) => {
    const all = lads.map((a) => { const p = C.walk(a, T.leg, x + side(a), v); C.pose(a, { from: WGRIP, n: 4, ms: 520 }, a === l1 ? 1 : -1); return p; });
    all.push(C.move(crownA.el, [C.at(crownA, crownA.x, crownA.y), C.at(crownA, x, T.y - h)], Math.max(500, (Math.abs(x - crownA.x) / v) * 1000)));
    await $(Promise.all(all));
    C.place(crownA, x, T.y - h, 1);
    pose(GRIP);
  };
  T.weather();
  if (oxen) {
    const from = px - 40;
    for (const a of [pairA, ...leaders.map((m) => m.a)]) T.fade(a, 1, 600);
    await lead(from, px, 30);
    // one lad waits by the stand, the other goes to the near ox's shoulder
    const waits = Math.max(x0 + 14, cx - gap - 30);
    await Promise.all([T.come(l2, waits, 120, STAND_F, x0 + 14), (async () => { await T.wait(500); await $(T.come(l1, crownX - CHEST.dx, 90, LIFT, x0 + 14)); return true; })()].map($));
    C.pose(l2, STAND_F, -1);
    C.pose(l1, LIFT, 1);
    await T.wait(500);
    // the crown comes off the yoke into his hands
    over.el.style.opacity = "1";
    crownA.el.style.opacity = "1";
    C.swap(pairA, T.pairSheet("yoke", 2));
    pairA.el.dataset.sfTop = "yoke";
    T.crownOn = null;
    await T.hoist(l1, crownA, CHEST.mid, LIFTMID);
    await T.hoist(l1, crownA, CHEST.up, CRADLE);
    // off to the stand with it, and then the oxen are led aside (not in a storm)
    await T.cradle(l1, crownA, cx, 40);
    over.el.remove();
    // as the oxen go, the other takes the far side of the frame
    await Promise.all([L.storm ? T.wait(600) : lead(px, away, 30), (async () => { await T.wait(900); await $(T.go(l2, cx + gap, 60)); C.pose(l2, GRIP, -1); })()]);
    await T.wait(300);
    await carry(cx, HELD, 30);
    // unyoked, and they graze, each rope still in a hand
    C.swap(pairA, T.pairSheet("bare", 2));
    pairA.el.dataset.sfTop = "bare";
    C.pose(pairA, L.storm ? 4 : 8, 1);
    pairA.el.dataset.sfGrazes = "1";
    pairA.el.sfDown = !L.storm;
  } else {
    // one lad brings it in on his two hands
    C.place(l1, crownX - CHEST.dx, l1.y, 1);
    C.pose(l1, CRADLE, 1);
    for (const a of [l1, crownA]) T.fade(a, 1, 600);
    await T.cradle(l1, crownA, cx, 34);
  }
  // once round with the crown held up, to the fiddle
  const fid = T.person("fiddler", x0, { shown: false });
  await $(T.come(fid, x0 + 16, 60, FIDDLE, x0 + 14));
  const play = () => { if (!T.alive() || !fid.el.isConnected) return; C.pose(fid, FIDDLE + (Math.random() < 0.5 ? 1 : 0), 1); rise(run, run.stage, S("tune"), fid.x + 14, T.y - 46, { up: 26, clear: true }); run.later(700, play); };
  play();
  crownA.el.dataset.sfDanced = "1";
  const h = oxen ? HELD : CHEST.up;
  for (const dx of [oxen ? 12 : 8, -8, 0]) await (oxen ? carry(cx + dx, h, 24) : T.cradle(l1, crownA, cx + dx, 20));
  // set down on the stand, in their hands until it stands there
  pose(oxen ? LOWREACH : LOW);
  await $(C.move(crownA.el, [C.at(crownA, cx, T.y - h), C.at(crownA, cx, T.y - SET)], 900));
  C.place(crownA, cx, T.y - SET, 1);
  crownA.el.dataset.sfStands = "1";
  await T.wait(500);
  const gone = (a, to, v) => { run.later(Math.max(0, (Math.abs(a.x - to) / v) * 1000 - 600), () => T.alive() && T.fade(a, 0, 600)); return T.go(a, to, v); };
  const out_ = [];
  if (oxen) {
    // one lad goes off, the other stands back
    C.pose(l1, STAND_F, 1); C.pose(l2, STAND_F, -1);
    out_.push(gone(l1, x0 + 12, 80));
    await $(T.go(l2, cx + 76, 40));
    C.pose(l2, STAND_F, -1);
  }
  if (!oxen) { await $(T.go(l1, cx - gap, 30)); C.pose(l1, STAND_F, 1); }
  // everybody reaches in and pulls: a girl at each side, the child beside
  const g1 = T.person("girl1", x0, { shown: false });
  const g0 = oxen ? T.person("girl0", x0, { shown: false }) : null;
  const child = T.person("child", x0, { shown: false });
  const come = async (a, x, wait, f, from) => { await T.wait(wait); await $(T.come(a, x, 100, f, from)); };
  if (oxen) await Promise.all([...out_.map($), come(g1, cx + gap, 0, STAND_F, x0 + 14), come(g0, cx - gap, 500, STAND_F, x0 + 14), come(child, cx - gap - 34, 900, STAND_F, x0 + 14)]);
  else await Promise.all([come(g1, cx + gap, 0, STAND_F, x1 - 14), come(child, Math.min(x1 - 14, cx + gap + 34), 500, STAND_F, x1 - 14)]);
  C.pose(child, STAND_F, cx > child.x ? 1 : -1);
  const pullers = oxen ? [[g0, 1], [g1, -1]] : [[l1, 1], [g1, -1]];
  crownA.el.dataset.sfPulled = "1";
  const handX = (a, d, x) => a.x + d * (2 * (x + 1) + 2 - 24);
  for (let s = 1; s <= 3; s++) {
    // a hand on the frame, a flower comes out in it; down to the waist, and
    // thrown underhand from chest height
    for (const [a, d] of pullers) C.pose(a, LOWREACH, d);
    await T.wait(450);
    const blooms = pullers.map(([a], i) => { const [hx, hy] = handAt(18, 13); return T.worn(a, "bloom", hx - 3, hy - 5, (s + i) % 4); });
    C.pose(crownA, s);
    await T.wait(350);
    const move = (f, x, y) => pullers.forEach(([a, d], i) => { C.pose(a, f, d); const [hx, hy] = handAt(x, y); blooms[i].style.left = `${hx - 3}px`; blooms[i].style.top = `${hy - 5}px`; });
    move(CATCH, 16, 18);
    await T.wait(300);
    move(TOSSLOW, 15, 21);
    await T.wait(250);
    move(TOSS, 17, 17);
    await T.wait(150);
    pullers.forEach(([a, d], i) => { blooms[i].remove(); T.spray(handX(a, d, 17), T.y - 28, 5); });
    await T.wait(200);
    for (const [a, d] of pullers) C.pose(a, STAND_F, d);
    await T.wait(500);
  }
  // the child catches a peony with both hands
  const [a, d] = pullers[oxen ? 0 : 1], dc = a.x > child.x ? 1 : -1;
  C.pose(child, CATCH, dc);
  const pe = await $(C.toss(S("peony"), 0, { x: handX(a, d, 17), y: T.y - 28 }, { x: child.x + dc * 12, y: T.y - 12 }, 26, 900, { keep: true }));
  pe.remove();
  T.worn(child, "peony", 30, 34);
  child.el.dataset.sfHas = "peony";
  // the bare frame is left standing
  crownA.el.dataset.sfBare = "1";
  C.pose(g1, CLAP, -1);
  C.pose(g0 || l1, MOUTH, 1);
  await T.wait(2600);
}

// ---- stall: the oxen by night
async function stallScene(T) {
  const { C, x0, W, ctx } = T;
  const mid = Math.round(x0 + W / 2);
  T.thing("wall", mid, 0, "wall");
  const frame = afterDay(ctx) ? T.thing("stages", mid, 6, "bare-frame", 0) : null;
  const lie = T.single(mid - 46, { f: O_LIE, indoor: true }), stand = T.single(mid + 48, { f: O_STAND, indoor: true, d: -1 });
  T.thing("straw", mid, 0, "straw");
  if (frame) {
    wearFrame(stand.el, S("bloom"), 63, 0, "horn-flower", 0);
    stand.el.dataset.sfFlower = "1";
  }
  T.weather();
  for (let i = 0; i < 12; i++) {
    C.pose(lie, i % 2 ? O_LIE + 1 : O_LIE);
    C.pose(stand, i % 5 === 3 ? O_EAR : i % 7 === 6 ? O_BLINK : O_STAND, -1);
    await T.wait(780);
  }
}

async function play(run, ctx) {
  const L = lookOf(ctx);
  const D = diaryOf(run, "boulDate", { phase: null, n: 0, walks: 0 });
  if (D.phase !== ctx.phase) { D.phase = ctx.phase; D.n = 0; }
  const name = planOf(ctx, D.n++);
  if (!(await run.settle(1500))) return;
  const st = stageFor(run, NEED[name]);
  let form = null;
  if (!st) {
    // no card for it: the walk along the bottom of the screen
    form = ctx.phase === "morning" ? "plain" : ctx.phase === "dawn" ? "girls" : ctx.phase === "night" ? "one" : "small";
    if (innerWidth < 160) return;
  }
  const leg = st ? { c: st.card, x0: st.card.l, x1: st.card.r, y: st.card.top } : { c: null, x0: 0, x1: innerWidth, y: innerHeight };
  const scene = st ? name : "walk";
  await castPass(run, { legs: st ? [leg] : null, stand: STAND_F }, async (C) => {
    const T = setOf(run, C, ctx, leg, st ? st.low : false);
    run.stage.dataset.sfScene = scene;
    if (scene === "walk") await walkScene(T, form || (L.storm ? "roof" : T.W >= 300 ? "full" : "small"), D);
    else if (scene === "stand") await standScene(T);
    else if (scene === "crown") await crownScene(T);
    else if (scene === "wash") await washScene(T);
    else if (scene === "yoke") await yokeScene(T);
    else if (scene === "petals") await petalsScene(T);
    else await stallScene(T);
    await curtain(T);
  });
}

defineSeason({
  id: "boul-instrutat-ro",
  name: "Boul înstruțat",
  aka: ["Împănatul boului", "Înstruțatul boului"],
  since: "0.3.7",
  cultures: ["romania"],
  region: "Transilvania",
  date: DATE.orthodoxEaster(49),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    actor: { name: "the oxen", select: '[data-sf-actor="pair"]' },
  },
  internals: { ART, armsOf, sceneOf, planOf, girlsOf, afterDay, lookOf, person, pair, crown, ox, SCENES, KINDS },
});

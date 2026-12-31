// samernas-nationaldag-se: Samernas nationaldag (Sámi National Day), 6 February: the Sámi flag goes up a white pole in the morning, is sung to, kept company over coffee and caught before it reaches the ground at dusk
//
// The flag is drawn from its own specification, which the Sámi information
// centre (samer.se/flaggan) links: 2020 × 1500 mm; from the hoist red 645,
// green 140, yellow 140, blue 1095; a ring of outer diameter 960 and inner
// 800, centred on the line between green and yellow, its hoist half blue (the
// moon) and its fly half red (the sun); PMS 485, 286, 356 and 116. It is
// never tinted, filtered or dimmed. No Sámi dress: people wear plain winter
// coats and plain round hats. No umbrellas.

// ---- the flag
const SF_FLAG_PAL = { ...PAL, R: "#da291c", B: "#0033a0", G: "#007a33", Y: "#ffcd00" };
// the colour at (u, v) mm of the flag
function flagAt(u, v) {
  const d = Math.hypot(u - 785, v - 750);
  if (d <= 480 && d >= 400) return u < 785 ? "B" : "R";
  return u < 645 ? "R" : u < 785 ? "G" : u < 925 ? "Y" : "B";
}
// fields as whole pixels (green and yellow equal), the ring round their seam
const FLAG_SIZES = { L: { w: 54, h: 40, r: 17, g: 4 }, M: { w: 40, h: 30, r: 13, g: 3 }, S: { w: 27, h: 20, r: 9, g: 2 } };
function flagRows(S) {
  const { w, h, r, g } = S, cx = r + g, cy = h / 2, k = h / 1500;
  return Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => {
    const px0 = x + 0.5 - cx, py = y + 0.5 - cy, d = Math.hypot(px0, py);
    if (d <= 480 * k + 0.1 && d >= 400 * k - 0.1) return px0 < 0 ? "B" : "R";
    return x < r ? "R" : x < r + g ? "G" : x < r + 2 * g ? "Y" : "B";
  }).join(""));
}
// Frames: 0 whole and flat, 1–2 a light ripple, 3 calm (hanging), 4 wet and
// heavy, 5–6 wind, 7 storm (stiff), 8 the top half (folded lengthwise)
const DROOP = 0.3;
function flagFrames(S) {
  const flat = flagRows(S), { w, h } = S, H = h + Math.ceil(h * DROOP * 1.25) + 3;
  const bent = (dy, rows = flat) => {
    const gr = grid(w, H);
    for (let x = 0; x < w; x++) { const d = 2 + Math.round(dy(x / (w - 1))); for (let y = 0; y < rows.length; y++) px(gr, x, y + d, rows[y][x]); }
    return out(gr);
  };
  const wave = (a, p, n = 1.3) => (t) => a * Math.sin(t * Math.PI * 2 * n + p) * Math.min(1, t * 2.5);
  const gust = h < 30 ? 1 : 2; // on the smallest flag more would break the ring
  return [
    bent(() => 0), bent(wave(1, 0)), bent(wave(1, Math.PI)),
    bent((t) => h * DROOP * t * t), bent((t) => h * DROOP * 1.25 * Math.pow(t, 1.4)),
    bent(wave(gust, 0, 1.6)), bent(wave(gust, Math.PI, 1.6)), bent((t) => -(t > 0.75 ? 1 : 0)),
    bent(() => 0, flat.slice(0, h >> 1)),
  ];
}
// folded small: the fields in their order, a fold line along it
const BUNDLE = (() => {
  const g = grid(26, 9);
  for (let x = 0; x < 26; x++) for (let y = 0; y < 9; y++) px(g, x, y, x < 8 ? "R" : x < 10 ? "G" : x < 12 ? "Y" : "B");
  hl(g, 0, 25, 4, "k");
  return [out(g)];
})();

// ---- the people: one grid for all (20 × 22), feet on the last row
const PW = 20, PH = 22;
// poses: walk 0–3, stand, carry, reach, pull high, pull low, look up, sing,
// hand front, hand back, sing front, sing back, tiptoe, arms out, stamp,
// carry walking (2), hand back walking (2), sit, pour, cup, cake
const F = { stand: 4, carry: 5, reach: 6, high: 7, low: 8, up: 9, sing: 10, front: 11, back: 12, singF: 13, singB: 14, tip: 15, out: 16, stamp: 17, carryW: 18, underW: 20, sit: 22, pour: 23, cup: 24, cake: 25, brush: 26, under: 27, linkS: 28, linkU: 29, brushNear: 30, linkBackS: 31, linkBackU: 32 };
const LEGS = { a: [-1, 1], p: [0, 0], b: [1, -1], s: [0, 0] };
function person(who, look, pose) {
  const g = grid(PW, PH), kid = who === "girl", inside = look === "in", rain = look === "rain", hot = look === "hot";
  const hatted = !inside && !hot && !rain;
  const sit = pose >= F.sit && pose <= F.cake;
  const drop = sit ? (kid ? 1 : 2) : 0;
  const up = [F.up, F.sing, F.singF, F.singB, F.tip, F.out, F.high, F.linkS, F.linkU, F.linkBackS, F.linkBackU].includes(pose);
  const open = [F.sing, F.singF, F.singB, F.linkS, F.linkBackS].includes(pose);
  const top = (kid ? 6 : 1) + drop, faceY = top + 3, faceH = kid ? 4 : 5, neck = faceY + faceH, bx = kid ? 7 : 6, bw = kid ? 6 : 8;
  const hem = neck + (kid ? 5 : 7);
  const sx = up ? -1 : 0;
  // head
  const P = (x, y, c) => px(g, x, y, c), H = (a, b, y, c) => hl(g, a, b, y, c);
  if (up) {
    // the head tipped back: the hat slid to the back of it, the eyes high under
    // the sky, the chin up and its underside and the throat shown
    const chin = faceY + faceH - 3;
    H(8, 12, faceY - 1, "s");
    for (let y = faceY; y < chin; y++) H(7, 12, y, "s");
    H(8, 12, chin, "s");
    H(9, 11, chin + 1, "q");
    for (let y = chin + 2; y <= neck; y++) H(9, 10, y, "s");
    for (let y = faceY; y <= faceY + faceH - 2; y++) H(6, 7, y, "R");
    if (kid) for (let y = 1; y < 7; y++) { P(6 - (y > 3 ? 1 : 0), faceY + y, "R"); P(6 + (y > 3 ? 0 : 1), faceY + y, y % 2 ? "R" : "r"); }
    if (who === "fair") for (let y = 2; y < 7; y++) H(5, 6, faceY + y, "R");
    if (who === "grey" && !rain) H(5, 6, faceY + 1, "R"), H(5, 6, faceY + 2, "R");
    P(9, faceY - 1, "k"); P(11, faceY - 1, "k");
    const c = hatted ? "H" : rain ? "J" : "R";
    H(7, 10, faceY - 3, c); H(6, 11, faceY - 2, c); H(5, 7, faceY - 1, c); H(5, 6, faceY, c);
    if (rain) for (let y = 0; y <= faceH; y++) H(5, 6, faceY + y, "J"), P(13, faceY + y - 1, "J");
    // a row of skin lies between the eyes and the mouth
    const my = chin - 1;
    if (who === "man") { H(7, 12, chin - 1, "W"); H(7, 13, chin, "W"); H(8, 12, chin + 1, "W"); H(10, 11, my, open ? "k" : "s"); if (open) H(10, 11, my + 1, "k"); else P(11, my + 1, "d"); }
    else if (kid) { if (open) H(10, 11, chin, "k"); else P(11, chin, "d"); }
    else if (open) { H(10, 11, my, "k"); H(10, 11, my + 1, "k"); }
    else P(11, my + 1, "d");
  } else {
    for (let y = 0; y < faceH; y++) H(7 + sx, 12 + sx, faceY + y, "s");
    if (!kid) H(8 + sx, 12 + sx, neck, "s");
    // hair behind
    for (let y = 0; y < faceH - 1; y++) H(6 + sx, 7 + sx, faceY + y, "R");
    if (kid) for (let y = 1; y < 7; y++) { P(6 + sx - (y > 3 ? 1 : 0), faceY + y, "R"); P(6 + sx + (y > 3 ? 0 : 1), faceY + y, y % 2 ? "R" : "r"); }
    if (who === "fair") for (let y = 2; y < 7; y++) H(5 + sx, 6 + sx, faceY + y, "R");
    if (who === "grey" && !rain) H(5 + sx, 6 + sx, faceY + 1, "R"), H(5 + sx, 6 + sx, faceY + 2, "R");
    const eye = faceY + (up ? 0 : 1);
    P(9 + sx, eye, "k"); P(11 + sx, eye, "k");
    if (hatted) { H(8 + sx, 11 + sx, top, "H"); H(7 + sx, 12 + sx, top + 1, "H"); H(6 + sx, 13 + sx, top + 2, "H"); }
    else if (rain) { H(8 + sx, 11 + sx, top, "J"); H(7 + sx, 12 + sx, top + 1, "J"); H(6 + sx, 13 + sx, top + 2, "J"); for (let y = 0; y <= faceH; y++) { H(5 + sx, 7 + sx, faceY + y, "J"); P(13 + sx, faceY + y, "J"); } }
    else { H(8 + sx, 11 + sx, top + 1, "R"); H(7 + sx, 12 + sx, top + 2, "R"); P(12 + sx, faceY, "R"); }
    // a mouth, and the old man's beard round it
    const my = faceY + faceH - 2;
    if (who === "man") { for (let y = my - 0; y <= neck + 1; y++) H(8 + sx + (y > neck ? 1 : 0), 13 + sx - (y > neck ? 1 : 0), y, "W"); H(7 + sx, 8 + sx, my - 1, "W"); H(10 + sx, 11 + sx, my, open ? "k" : "s"); if (open) H(10 + sx, 11 + sx, my + 1, "k"); else P(11 + sx, my, "d"); }
    else if (open) { H(10 + sx, 11 + sx, my, "k"); H(10 + sx, 11 + sx, my + 1, "k"); }
    else P(11 + sx, my, "d");
  }
  // body
  for (let y = neck + (kid ? 0 : 1); y <= hem; y++) H(bx, bx + bw - 1, y, "J");
  if (hot && !inside) for (let y = neck + 1; y <= hem; y++) H(9, 10, y, "n");
  if (who === "grey" || who === "fair") { H(7, 12, neck + 1, "S"); H(8, 11, neck, "S"); if (!hot && !inside) { P(12, neck + 2, "S"); P(12, neck + 3, "S"); } }
  // legs
  const legTop = hem + 1;
  if (sit) {
    for (let y = hem - 1; y <= hem; y++) H(bx + 2, bx + bw + 3, y, "T");
    for (let y = legTop; y < PH - 1; y++) H(bx + bw + 2, bx + bw + 3, y, "T");
    H(bx + bw + 2, bx + bw + 4, PH - 1, "a");
  } else {
    const step = pose < 4 ? ["a", "p", "b", "p"][pose] : pose === F.carryW || pose === F.underW ? "a" : pose === F.carryW + 1 || pose === F.underW + 1 ? "b" : "p";
    const tip = pose === F.tip, lx = [bx + 1, bx + bw - 3];
    lx.forEach((x, k) => {
      const lift = pose === F.stamp && k === 1 ? 2 : 0, f = x + LEGS[step][k];
      for (let y = legTop; y < PH - 1 - lift - (tip ? 1 : 0); y++) { const at = y > legTop ? f : x; H(at, at + 1, y, "T"); }
      if (tip) { H(f, f + 1, PH - 2, "a"); P(f + 1, PH - 1, "a"); P(f + 2, PH - 1, "a"); }
      else H(f, f + 2, PH - 1 - lift, "a");
    });
  }
  // arms: from the shoulder to a mitten, always the same length
  const shY = neck + 2, L = kid ? 5 : 6;
  const arm = (dx, dy, sh = 9) => {
    const k = L / Math.hypot(dx, dy), ex = Math.round(sh + dx * k), ey = Math.round(shY + dy * k);
    line(g, sh, shY + 1, ex, ey + 1, "A"); line(g, sh, shY, ex, ey, "A");
    const hx = ex + Math.sign(Math.round(dx)), hy = ey;
    H(hx, hx + 1, hy, "M"); H(hx, hx + 1, hy + 1, "M");
  };
  const down = () => arm(0, 1);
  if (pose < 4) arm([0.3, 0, -0.3, 0][pose], 1);
  else if (pose === F.carry || pose === F.carryW || pose === F.carryW + 1) { arm(6, kid ? 0 : 2, 8); arm(6, kid ? 0.5 : 2.5, 10); }
  else if (pose === F.reach) { arm(6, 0, 8); arm(6, 1.5, 10); }
  else if (pose === F.high) { arm(6, 0, 10); arm(6, -3, 11); }
  else if (pose === F.low) { arm(6, 2, 10); arm(4, 4, 11); }
  else if (pose === F.front || pose === F.singF) { arm(4, 3, 10); }
  else if (pose === F.back || pose === F.singB) arm(-4, 3, 9);
  else if (pose >= F.linkS && pose !== F.brushNear) {
    // linked to the neighbour in front or behind: that elbow bent out, the
    // forearm hooked round the other's arm, well under the chin; the other arm down
    const k = pose >= F.linkBackS ? -1 : 1, sh = k < 0 ? 8 : 11;
    for (const dy of [0, 1]) line(g, sh, shY + dy, sh + 2 * k, shY + 4 + dy, "A"), line(g, sh + 2 * k, shY + 4 + dy, sh + 5 * k, shY + 2 + dy, "A");
    const hx = sh + 5 * k + (k < 0 ? -1 : 0);
    H(hx, hx + 1, shY + 2, "M"); H(hx, hx + 1, shY + 3, "M");
    arm(0, 1, k < 0 ? 11 : 8);
  }
  else if (pose === F.tip) arm(5, -3, 11);
  else if (pose === F.out) { arm(6, -0.5, 9); arm(6, 1.5, 10); }
  else if (pose === F.underW || pose === F.underW + 1 || pose === F.under) arm(-6, 0, 8);
  else if (pose === F.pour) arm(4, -5, 10);
  else if (pose === F.cup) arm(5, 1, 10);
  else if (pose === F.cake) arm(5, -1.5, 10);
  else if (pose === F.brush) arm(-6, -2, 8);
  else if (pose === F.brushNear) arm(-3, -3, 8);
  else if (pose === F.sit) arm(3, 3, 9);
  else down();
  return out(g);
}
const POSES = 33;
const WHO = ["man", "girl", "grey", "fair"], LOOKS_OF = ["dry", "rain", "hot", "in"];
const COMMON = { ...PAL, T: "#3b3b42", a: "#2c2118", s: "#f1c9a0", d: "#8c4a3c", q: "#c99470" };
const DRESS = {
  man: { J: "#7a5233", A: "#5a3b23", H: "#8c9098", M: "#3f2a1d", R: "#d8d8d4", W: "#f4f4ee", rain: ["#8d8172", "#6f6457"], in: ["#8a6a4a", "#6d5238"] },
  girl: { J: "#e8802a", A: "#bd6016", H: "#f6f6f0", M: "#5a5a62", R: "#2a1d18", r: "#4a352c", rain: ["#cf6a1c", "#a65212"], in: ["#d98a4a", "#b56c30"] },
  grey: { J: "#2f5540", A: "#213d2e", H: "#5a4636", M: "#6b6b70", R: "#c3c5ca", S: "#9a9ea8", rain: ["#5b6340", "#444a2f"], in: ["#4d6b52", "#3a523f"] },
  fair: { J: "#7d4b93", A: "#5e376f", H: "#76777f", M: "#3f2a1d", R: "#e2bd6e", S: "#d4d4da", rain: ["#6b4a70", "#503654"], in: ["#9a6a96", "#7a5077"] },
};
const palOf = (who, look) => {
  const d = DRESS[who], p = { ...COMMON, ...d };
  delete p.rain; delete p.in;
  if (d[look]) { p.J = d[look][0]; p.A = d[look][1]; }
  return p;
};
const PEOPLE = {};
for (const who of WHO) for (const look of LOOKS_OF) {
  const frames = Array.from({ length: POSES }, (_, i) => person(who, look, i));
  PEOPLE[who + "_" + look] = { frames, pal: palOf(who, look) };
  if (look === "dry" || look === "rain") PEOPLE[who + "_" + look + "Snow"] = { frames: snowTop(frames, { rel: true, maxRow: 2, thick: 2 }), ring: false };
}

// ---- things
const NOTE = [["...kk", "...k.k", "...k..", ".kkk..", "kkkk..", ".kk..."].map((r) => r.padEnd(6, "."))];
const BREATH = [[".vvv.", "vnnnv", ".vvv."]];
const BREATH_BIG = [[".vvvvv.", "vnnnnnv", "vnnnnnv", ".vvvvv."]]; // in hard frost
const FLAKES = [[".nn.", "nnnn"]];
// a scarf's loose end: short, broad, fringed
const TAIL = [["SS..", ".SSS", "..S."], ["SSS.", "..SS", "...."]];
// the pot, tipped to pour: the spout low on the left, the handle on the right
const POT = [["....kk..", "...kxxk.", ".kkxxxxk", ".kxxxxxk", "kk.kxxk.", "k...kk.."]];
const STOOL = [["bbbbbbbbb", ".b.....b.", ".b.....b."]];
const SLAB = [["nnnnn", "lllll", "nnnnn", "lllll"]];
// what is left of her piece after each bite, eaten from the mouth's side
const BITES = [1, 2, 3].map((n) => [SLAB[0].map((r, y) => ".".repeat(n + (y > 1 ? 0 : 1) - 1) + r.slice(n + (y > 1 ? 0 : 1) - 1))]);
// a plain wooden house: a gable, boards, a window (art x 5–30, y 17–29) and a door
const HW = 46, HH = 38;
function houseRows(snow, open) {
  const g = grid(HW, HH);
  for (let y = 0; y < 12; y++) { const half = Math.round(6 + y * 1.45); hl(g, 23 - half, 22 + half, y, y < (snow ? 4 : 0) ? "n" : "V"); if (snow && y < 11) { px(g, 23 - half, y, "n"); px(g, 22 + half, y, "n"); } }
  if (snow) hl(g, 2, 43, 11, "n");
  for (let y = 12; y < HH; y++) hl(g, 3, 42, y, y % 4 === 3 ? "j" : "K");
  for (let y = 12; y < HH; y++) { px(g, 3, y, "n"); px(g, 42, y, "n"); }
  for (let y = 16; y <= 30; y++) hl(g, 4, 31, y, "n");
  for (let y = 17; y <= 29; y++) hl(g, 5, 30, y, "y");
  for (let y = 21; y < HH; y++) hl(g, 33, 41, y, "n");
  for (let y = 22; y < HH; y++) hl(g, 34, 40, y, open ? "k" : "e");
  if (!open) px(g, 35, 30, "y");
  return out(g);
}
const HOUSE_PAL = { ...PAL, K: "#a5673f", j: "#7a4628", V: "#5b6069", y: "#ffd98a", e: "#4f5a52" };
// a face at the window (dawn): looking at the pole (left), and up at the sky
const FACE = [
  // eyes to the left, at the pole
  ["..nnnnnn..", ".nnnnnnnn.", "nnnnnnnnnn", "hsssssssh.", "hsksskssh.", "hsssssssh.", "h.sddsssh.", "h.ssssss.h", "h...ss...h", "OOOOssOOOO", "OOOOOOOOOO"].map((r) => r.padEnd(10, ".")),
  // the head tipped back: the hat slips back, the eyes high, the chin up
  ["..........", "nnnnnnnnnn", "hsssssssh.", "hsksssksh.", "hsssddssh.", "h.sssssshh", "h..ssss..h", "h...ss...h", "h...ss...h", "OOOOssOOOO", "OOOOOOOOOO"].map((r) => r.padEnd(10, ".")),
];
const FACE_PAL = { ...PAL, h: "#2a1d18", O: "#d98a4a", d: "#8c4a3c" };
// four at the table behind the window, small (scale 1)
const bust = (hair, coat, beard) => {
  const g = grid(11, 15);
  for (let y = 2; y < 9; y++) hl(g, 2, 8, y, "s");
  hl(g, 2, 8, 0, "H"); hl(g, 1, 9, 1, "H"); hl(g, 1, 9, 2, "H"); px(g, 1, 3, "H"); px(g, 1, 4, "H"); px(g, 9, 3, "H");
  px(g, 3, 4, "k"); px(g, 7, 4, "k");
  if (beard) { for (let y = 6; y < 10; y++) hl(g, 2, 8, y, "n"); }
  hl(g, 4, 6, 7, "d");
  for (let y = beard ? 10 : 9; y < 15; y++) hl(g, 1, 9, y, "J");
  return { frames: [out(g)], scale: 1, pal: { ...PAL, s: "#f1c9a0", d: "#8c4a3c", H: hair, J: coat } };
};
const TABLE = (() => {
  const g = grid(36, 12);
  for (let y = 0; y < 5; y++) hl(g, 0, 35, y, y === 4 ? "g" : "n");
  for (let x = 1; x < 35; x += 4) px(g, x, 5, "n");
  for (let y = 5; y < 12; y++) { hl(g, 4, 5, y, "b"); hl(g, 30, 31, y, "b"); }
  return [out(g)];
})();
const CAKE = [[".....nn.....", "..llllllll..", ".llllllllll.", "nnnnnnnnnnnn", "llllllllllll", "nnnnnnnnnnnn"]];
const CUP = [["nnnn..", "nnnnnn", "nnnn.n", ".nnnn."]];
const STEAM = [[".g..", "..g.", ".g..", "g..."], ["..g.", ".g..", "g...", ".g.."]];
const CHAIR = [["b.........", "b.........", "b.........", "bbbbbbbbbb", "b.......b.", "b.......b.", "b.......b."]];

const ART = {
  ...PEOPLE,
  flagL: { frames: flagFrames(FLAG_SIZES.L), scale: 1, ring: false, pal: SF_FLAG_PAL },
  flagM: { frames: flagFrames(FLAG_SIZES.M), scale: 1, ring: false, pal: SF_FLAG_PAL },
  flagS: { frames: flagFrames(FLAG_SIZES.S), scale: 1, ring: false, pal: SF_FLAG_PAL },
  bundle: { frames: BUNDLE, scale: 1, pal: SF_FLAG_PAL },
  bundleBack: { frames: BUNDLE.map(mirror), scale: 1, pal: SF_FLAG_PAL },
  note: { frames: NOTE.map((f) => f.map((r) => r.replace(/k/g, "n"))), scale: 2 },
  breath: { frames: BREATH, scale: 2, ring: false, pal: { ...PAL, v: "#8ea6c2" } },
  breathBig: { frames: BREATH_BIG, scale: 2, ring: false, pal: { ...PAL, v: "#7f98b6" } },
  flakes: { frames: FLAKES, pal: PAL },
  stool: { frames: STOOL, pal: PAL },
  tailGrey: { frames: TAIL, pal: { ...PAL, S: "#9a9ea8", s: "#9a9ea8" } },
  tailFair: { frames: TAIL, pal: { ...PAL, S: "#d4d4da", s: "#d4d4da" } },
  pot: { frames: POT, pal: { ...PAL, x: "#b9c2cc" } },
  slab: { frames: SLAB, pal: { ...PAL, l: "#c98d4f" } },
  ...Object.fromEntries(BITES.map((frames, i) => ["slab" + (i + 1), { frames, pal: { ...PAL, l: "#c98d4f" } }])),
  house: { frames: [houseRows(false, false), houseRows(false, true), houseRows(true, false), houseRows(true, true)], pal: HOUSE_PAL },
  face: { frames: FACE, pal: FACE_PAL },
  bustMan: bust("#8c9098", "#8a6a4a", true), bustGirl: bust("#2a1d18", "#d98a4a"), bustGrey: bust("#c3c5ca", "#4d6b52"), bustFair: bust("#e2bd6e", "#9a6a96"),
  table: { frames: TABLE, pal: { ...PAL, g: "#c5d2e0" } },
  cake: { frames: CAKE, pal: { ...PAL, l: "#c98d4f" } },
  cup: { frames: CUP, pal: PAL },
  steam: { frames: STEAM, ring: false, pal: { ...PAL, g: "#e8eef6" } },
  chair: { frames: CHAIR, pal: PAL },
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
const smallSn = (ctx) => ctx.phase === "night" && ctx.rising === true;
function sceneOf(ctx) {
  const p = ctx.phase;
  if (smallSn(ctx) || p === "dawn") return ["bare"];
  if (p === "night") return ["window"];
  if (p === "morning") return ["raise", "song"];
  if (p === "dusk") return ["lower", "window"];
  return ["song", "coffee"];
}
// which of them this sequence is, from the date's record
function nextScene(ctx, st = {}) {
  const L = sceneOf(ctx);
  if (L[0] === "raise") return st.raised ? "song" : "raise";
  if (L[0] === "lower") return st.lowered ? "window" : "lower";
  return L[(st.turn || 0) % L.length];
}
function planOf(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm", wind = windOf(ctx), t = ctx.temperature;
  const hot = t != null && t >= 25;
  return {
    wind, wet, storm: f === "storm", fog: f === "fog",
    snow: f === "snow" && !hot,
    freeze: ctx.band === "freezing" && !hot,
    stamp: t != null && t < -15,
    hot,
    look: wet ? "rain" : hot ? "hot" : "dry",
  };
}
// The flag's frames: [first, how many, ms a round]; `open`: seen whole
function flagLoop(P, open) {
  if (P.wind >= 3) return [7, 1, 0];
  if (P.wind === 2) return [5, 2, 420];
  if (open) return P.wet ? [0, 1, 0] : [1, 2, 1500];
  return P.wind === 0 ? [4, 1, 0] : [3, 1, 0];
}
// the card where the flag and the house cover least of what is drawn above it
const coverOf = (c) => {
  const Y = layoutOf(c.width, c.room);
  return inkCost(c, c.left + Y.poleX - 5, FLAG_SIZES[Y.size].w + 8, Y.pole + 8) + (Y.house ? inkCost(c, c.left + c.width - HOUSE_W - 2, HOUSE_W, HOUSE_H) : 0);
};
// The pole's place: where the pole and its flag cover least of the card above,
// towards two thirds of the way across; the flag may fly before the house's
// roof (it is drawn over it, never under).
function poleAt(card, Y) {
  const fw = FLAG_SIZES[Y.size].w, hi = Y.house ? card.width - fw - 60 : card.width - 76, want = Math.min(hi, card.width * 0.65);
  const cost = (x) => inkCost(card, card.left + x - 5, 10, Y.pole + 8) + inkCost(card, card.left + x + 3, fw, Y.pole + 8);
  let best = Y.poleX, least = cost(best);
  for (let x = Y.poleX + 6; x <= hi; x += 6) {
    const c = cost(x);
    if (c < least - 1 || (c <= least + 1 && Math.abs(x - want) < Math.abs(best - want))) { best = x; least = Math.min(least, c); }
  }
  return best;
}
const quietest = (list) => list.reduce((best, c) => (!best || coverOf(c) < coverOf(best) - 1 ? c : best), null);
// The yard on a card w px wide with room px above it; null: no card for it.
function layoutOf(w, room) {
  if (w < 200 || room < 92) return null;
  const pole = Math.max(80, Math.min(160, Math.floor(room - 12)));
  const size = pole >= 116 ? "L" : pole >= 94 ? "M" : "S";
  const house = w >= 300;
  const small = w < 220;
  const poleX = Math.round(Math.min(w / 3, house ? w - 96 - 112 : w));
  return { pole: small ? 80 : pole, size: small ? "S" : size, house, small, poleX: Math.max(50, poleX), cast: small ? ["man", "girl"] : WHO };
}

// ---- the yard: the pole, the flag, the house (one decoration)
const HOUSE_W = 96, HOUSE_H = 80, BUNDLE_AT = 18; // the folded flag's foot above the card, in his arms
function drawYard(box, S, K) {
  const d = box.data, Y = d.Y, P = d.P, H = box.h, X = Y.poleX, el = box.el;
  const bar = (x, y, w, h, c, extra = "") => `<div ${extra} style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${c}"></div>`;
  let html = "";
  if (P.snow || P.freeze) html += bar(Math.max(4, X - 70), H - 3, Math.min(box.w - 8, 190), 3, "#e4ecf6", 'data-k="trodden" data-part="trodden"')
    + Array.from({ length: 9 }, (_, i) => bar(Math.max(8, X - 60 + i * 19), H - 3, 5, 2, "#aabbd2")).join("");
  if (Y.house) {
    const hx = box.w - HOUSE_W - 2, hy = H - HOUSE_H + 2, frame = (P.snow ? 2 : 0) + (d.door ? 1 : 0);
    let win = "";
    if (d.face != null) win += `<div data-k="face" style="position:absolute;left:${hx + 24}px;top:${hy + 36}px;width:${S.face.w}px;height:${S.face.h}px">${frameHtml(S.face, d.face, 0, 0)}</div>`;
    if (d.four) win += ["bustMan", "bustGirl", "bustFair", "bustGrey"].map((n, i) => frameHtml(S[n], 0, hx + 12 + i * 13, hy + 36 + (i === 1 ? 4 : 0), { attrs: 'data-bust=""' })).join("")
      + bar(hx + 12, hy + 52, 52, 4, "#f4f4ee", 'data-part="table"') + imgHtml(S.bundle, hx + 24, hy + 54, { attrs: 'data-k="sill"' });
    html += `<div data-k="house" style="position:absolute;left:0;top:0;opacity:${P.fog ? 0.55 : 1}">${frameHtml(S.house, frame, hx, hy)}${win}</div>`;
  }
  // the pole, its knob and its line
  const top = H - Y.pole;
  html += bar(X - 3, top, 6, Y.pole, "#f8fafc", 'data-k="pole"') + bar(X - 4, top, 1, Y.pole, "#7b8798") + bar(X + 3, top, 1, Y.pole, "#7b8798")
    + bar(X - 5, top - 7, 10, 8, "#f8fafc;border:1px solid #6d798a;border-radius:5px;box-sizing:border-box", 'data-k="knob"')
    + (P.snow ? bar(X - 5, top - 10, 10, 4, "#fff;border:1px solid #9fb2cc;border-radius:4px 4px 0 0;box-sizing:border-box") : "")
    + bar(X + 5, top + 2, 1, Y.pole - 16, "#66707e") + bar(X - 1, H - 15, 8, 2, "#66707e");
  if (d.rope) { // the line in his hands, from the cleat
    const x = X + 5, y = H - 6, dx = 25, dy = -16;
    html += bar(x, y, Math.round(Math.hypot(dx, dy)), 1, "#66707e", 'data-part="haul"').replace('style="', `style="transform-origin:0 0;transform:rotate(${Math.round((Math.atan2(dy, dx) * 180) / Math.PI)}deg);`);
  }
  const sp = S["flag" + Y.size], h = FLAG_SIZES[Y.size].h;
  if (d.mode === "open" || d.mode === "half") {
    // its top edge d.at px above the card (the sheet keeps 2 px above it)
    const f = d.mode === "half" ? 8 : d.loop[0];
    html += `<div data-k="flag" style="position:absolute;left:${d.fx != null ? d.fx : X + 3}px;top:${H - d.at - 2}px;width:${sp.w}px;height:${sp.h}px;transform-origin:0 0" data-h="${h}">${frameHtml(sp, f, 0, 0)}</div>`;
  } else if (d.mode === "bundle") html += `<div data-k="bundle" style="position:absolute;left:${X + 3}px;top:${H - d.at - 1}px;width:${S.bundle.w}px;height:${S.bundle.h}px">${frameHtml(S.bundle, 0, 0, 0)}</div>`;
  el.innerHTML = html;
  const img = el.querySelector('[data-k="flag"] img');
  if (img && d.mode === "open" && d.loop[1] > 1) loopFlag(K.run, img, sp.w, d.loop);
}
const loopFlag = (run, img, w, [from, n, ms]) => run.loop(img, w, ms, n, from);
function yardOn(run, S, K, card, Y, data) {
  if (K.yard && K.card === card.el) { Object.assign(K.yard.data, data); DECOR.redraw(K.yard); return K.yard; }
  K.card = card.el;
  K.yard = run.decorate({
    id: "sn-yard", zone: "top", inset: 0, sink: 0, h: Y.pole + 10,
    pick: (cards) => cards.filter((c) => c.el === card.el),
    data: { Y, mode: "none", at: 0, rope: false, door: false, face: null, four: false, loop: [3, 1, 0], ...data },
    draw: (box) => drawYard(box, S, K),
    grow: (box) => fadeIn(box, 900),
  });
  return K.yard;
}
const put = (K, o) => { if (K.yard) { Object.assign(K.yard.data, o); DECOR.redraw(K.yard); } };
const part = (K, k) => { const b = K.yard && firstBox(K.yard); return b ? b.el.querySelector(`[data-k="${k}"]`) : null; };
// move the flag (or the bundle) on the line to `at` px above the card, in ms
function hoist(run, C, K, at, ms, easing = "ease-in-out") {
  const from = K.yard.data.at;
  put(K, { at });
  const el = part(K, K.yard.data.mode === "bundle" ? "bundle" : "flag");
  return el ? C.move(el, [{ transform: `translateY(${at - from}px)` }, { transform: "translateY(0px)" }], ms, easing) : C.wait(ms);
}
// ---- the people on the card
function dismiss(run, K) {
  if (!K.C) return;
  const C = K.C;
  K.C = null;
  C.done = true;
  if (K.unwatch) K.unwatch();
  for (const a of C.actors) {
    const gone = () => { a.walk.forEach((w) => w.cancel()); a.el.remove(); };
    if (C.halted || run.dead || !a.el.isConnected) gone();
    else run.fx(a.el, [{ opacity: 0 }], { duration: 500, fill: "forwards" }).finished.then(gone, gone);
    a.el.removeAttribute("data-sf-actor");
  }
  run.tied = false;
}
function troupe(run, K) {
  if (K.C && !K.C.halted) return K.C;
  dismiss(run, K);
  const C = cast(run, true, { speed: 42, cycle: 640 });
  K.C = C; K.who = {};
  run.tied = true;
  K.unwatch = C.watch();
  return C;
}
// a figure: fades in standing at x
function arrive(run, S, K, C, who, x, y, d, P, frame = F.stand) {
  const look = P.look, a = C.actor(S[who + "_" + look], who, {
    dress: (el) => { if (P.snow && look !== "hot") run.wear(el, S[who + "_" + look + "Snow"], null, null, "snow"); },
  });
  K.who[who] = a;
  C.place(a, x, y, d);
  C.pose(a, frame, d);
  if (P.wind === 2 && !P.hot && !P.wet && (who === "grey" || who === "fair")) { // under a hood nothing blows
    const t = frameEl(S[who === "grey" ? "tailGrey" : "tailFair"], 0, a.w / 2 + 2, 18, { attrs: 'data-tail=""' });
    a.el.appendChild(t);
    run.loop(t.querySelector("img"), S.tailGrey.w, 420, 2);
  }
  if (P.freeze) breathe(run, S, a, P.stamp);
  C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 500).catch(() => {});
  a.el.style.opacity = 1;
  return a;
}
// every flag on screen: on the line, folded, in arms, in the window
const flagsOn = () => [...document.querySelectorAll('[data-sf-decor] [data-k="flag"], [data-sf-decor] [data-k="bundle"], [data-sf-decor] [data-k="winflag"], [data-look="flag"]')].map((e) => e.getBoundingClientRect());
const meets = (r, x0, x1, y0, y1) => r.right > x0 && r.left < x1 && r.bottom > y0 && r.top < y1;
// the other figures' faces
const facesBut = (run, el) => [...run.stage.querySelectorAll("[data-sf-actor]")].filter((e) => e !== el).map((e) => {
  const b = e.getBoundingClientRect(), c = b.left + b.width / 2, kid = e.dataset.sfActor === "girl";
  return { left: c - 7, right: c + 7, top: b.top + (kid ? 18 : 8), bottom: b.top + (kid ? 30 : 22) };
});
// breath starts beside the mouth, on the side the face looks to, and drifts off;
// where a flag is that way it goes the other way, and never over it; where
// another's face is in its way, that puff is left out
function breathe(run, S, a, hard) {
  let next = performance.now() + 500 + Math.random() * 1200;
  follow(run, a.el, (at) => {
    if (!at || performance.now() < next || !shown(a.el)) return;
    next = performance.now() + 1500 + Math.random() * 900;
    const kid = a.sp === sprites().girl_dry || a.sp === sprites().girl_rain || a.sp === sprites().girl_hot;
    const sp = hard ? S.breathBig : S.breath, r = a.el.getBoundingClientRect(), cx = r.left + r.width / 2, up = r.top + (kid ? 24 : 16);
    const flags = flagsOn(), free = (d) => { const x = cx + d * 9, e = x + d * (16 + sp.w); return !flags.some((f) => meets(f, Math.min(x, e) - 3, Math.max(x, e) + 3, up - 22, up + sp.h + 16)); };
    const d = free(at.d) ? at.d : free(-at.d) ? -at.d : 0;
    if (!d) return;
    const x = at.x + d * (d === at.d ? 9 : 13), y = at.top + (kid ? 24 : 16), end = x + d * (10 + sp.w);
    if (facesBut(run, a.el).some((f) => meets(f, Math.min(x, end), Math.max(x, end), y - 5, y + sp.h))) return;
    const p = frameEl(sp, 0, 0, 0, { attrs: 'data-breath=""' });
    run.stage.appendChild(p);
    follow(run, p, () => {
      const b = p.getBoundingClientRect();
      if (flagsOn().some((f) => meets(f, b.left - 2, b.right + 2, b.top - 4, b.bottom + 4)) || facesBut(run, null).some((f) => meets(f, b.left, b.right, b.top, b.bottom))) p.remove(); // nor walked into
    }, 60).catch(() => {});
    const tr = (dx, dy) => ({ transform: `translate(${Math.round(x + d * dx - (d < 0 ? sp.w : 0))}px,${Math.round(y - dy)}px)` });
    run.fx(p, [{ ...tr(0, 0), opacity: 0 }, { ...tr(4, 1), opacity: 0.95, offset: 0.3 }, { ...tr(14, 5), opacity: 0 }], { duration: 1100, fill: "both" })
      .finished.then(() => p.remove(), () => p.remove());
  }, 150).catch(() => {});
}
// walk to x, then take a frame and facing
async function go(C, a, x, frame = F.stand, d, speed) {
  if (Math.abs(x - a.x) > 1) await $(C.walk(a, null, x, speed || a.speed));
  C.pose(a, frame, d != null ? d : a.d);
  return true;
}
async function goIn(run, C, a, x, speed) {
  await $(go(C, a, x, F.stand, null, speed));
  await $(C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 500));
  a.el.remove();
  return true;
}
const speedFor = (dist) => Math.max(40, Math.abs(dist) / 6);
const doorX = (card, Y) => (Y.house ? card.left + card.width - HOUSE_W - 2 + 76 : card.left + card.width - 14);
// the flag's full height above the card
const topAt = (Y) => Y.pole - 2;
// the folded flag in somebody's arms: on the forearms, below the chin
const armsAt = (who) => (who === "girl" ? [6, 28] : [8, 22]);
// At dusk the lower edge of the flag stays 16 px above the card: let down
// whole to lowAt, folded to its top half at halfAt. foldClip: the px cut from
// the foot of the sheet (it is taller than the cloth, which begins 2 px down).
const lowAt = (S0) => S0.h + 16, halfAt = (S0) => 16 + (S0.h >> 1);
const foldClip = (S0, sheetH) => [sheetH - 2 - S0.h, sheetH - 2 - (S0.h >> 1)];
const BRUSH_DIP = 4; // he holds it down to her while she brushes
// it is one flag: it comes into a hand and leaves it at once, with no fade, so that it is never seen twice
function hold(run, S, a, who) {
  const img = run.wear(a.el, a.d < 0 ? S.bundleBack : S.bundle, armsAt(who)[0] + 10, armsAt(who)[1] + 1, "flag");
  img.getAnimations().forEach((x) => x.finish());
  return img;
}
// turned round with it: still the same way up and the same way about
const turn = (run, S, C, a, who, frame, d) => { C.pose(a, frame, d); const img = a.el.querySelector('[data-look="flag"]'); if (img) img.src = (d < 0 ? S.bundleBack : S.bundle).url; };
const letGo = (a) => a.el.querySelectorAll('[data-look="flag"]').forEach((e) => Element.prototype.remove.call(e));
const door = (K, open) => { if (K.yard && K.yard.data.door !== open) put(K, { door: open }); };
function sing(run, S, C, K, X) {
  const list = Object.entries(K.who).filter(([, a]) => a.el.isConnected);
  return async (ms, P) => {
    const t0 = performance.now();
    for (let i = 0; performance.now() - t0 < ms; i++) {
      for (const [who, a] of list) {
        // (linked: the young woman and the girl, the old man and the older woman)
        const other = K.who[{ man: "grey", grey: "man", girl: "fair", fair: "girl" }[who]] || K.who[who === "man" ? "girl" : "man"];
        const behind = other && (other.x - a.x) * a.d < 0;
        const base = P.storm ? (behind ? [F.linkBackU, F.linkBackS] : [F.linkU, F.linkS]) : a.hand === "back" ? [F.back, F.singB] : a.hand === "front" ? [F.front, F.singF] : [F.up, F.sing];
        C.pose(a, base[i % 2], a.d);
      }
      // notes rise only left of the pole, away from the flag, and drift off from it
      const left = list.filter(([, a]) => a.x < X);
      if (i % 2 && left.length) { const a = left[(i >> 1) % left.length][1]; rise(run, run.stage, S.note, a.x - 8, a.y - a.h - 2, { up: 34, ms: 2200, dx: -8, clear: true }); }
      await $(C.wait(700));
    }
  };
}

// ---- the scenes on the card
async function raise(run, S, K, P, card, Y) {
  dismiss(run, K);
  const C = troupe(run, K), x0 = card.left, y = card.top, X = x0 + Y.poleX, dx = doorX(card, Y), flagH = FLAG_SIZES[Y.size].h;
  K.apart = true; // two on each side of the pole
  yardOn(run, S, K, card, Y, { P, mode: "none", door: false, face: null, four: false });
  await $(C.wait(900));
  door(K, true);
  const sp = speedFor(dx - X);
  // the girl first, her hand back under the flag on his arms
  const girl = arrive(run, S, K, C, "girl", dx - 32, y, -1, P, F.under);
  const man = arrive(run, S, K, C, "man", dx, y, -1, P, F.carry);
  hold(run, S, man, "man");
  await $(C.wait(600));
  if (P.snow) {
    // flakes lie along its top edge; he lowers it to her, and she brushes them off, her mitten over them
    const flakes = [34, 29, 24].map((x) => run.wear(man.el, S.flakes, x, armsAt("man")[1] - 5, "flakes"));
    const held = man.el.querySelector('[data-look="flag"]'), down = [{ transform: "translateY(0px)" }, { transform: `translateY(${BRUSH_DIP}px)` }];
    await $(C.wait(1200));
    C.pose(man, F.low, -1);
    girl.el.style.zIndex = 2;
    for (const e of [held, ...flakes]) run.fx(e, down, { duration: 500, fill: "forwards" });
    await $(C.wait(600));
    for (let i = 0; i < 6; i++) {
      C.pose(girl, i % 2 ? F.brush : F.brushNear, -1);
      await $(C.wait(420));
      if (i % 2) { const k = i >> 1; flakes[k].remove(); puff(run, dx - 22 + k * 5, y - 28, { n: 4, spread: 14, colour: "#cfdcee" }); }
    }
    C.pose(girl, F.stand, -1);
    girl.el.style.zIndex = "";
    C.pose(man, F.carry, -1);
    held.getAnimations().forEach((a) => a.cancel());
    await $(C.move(held, [...down].reverse(), 500));
    C.pose(girl, F.under, -1);
  }
  man.carry = F.carryW; girl.carry = F.underW;
  const women = [];
  if (!Y.small) {
    // the young woman comes from the other end, the older one from the door
    const fair = arrive(run, S, K, C, "fair", x0 + 16, y, 1, P);
    fair.hand = "front";
    women.push(go(C, fair, X - 50, F.stand, 1, speedFor(X - 50 - x0 - 16)));
  }
  // side by side the whole way, her hand under it: the same distance for both
  const walk = Promise.all([go(C, man, X + 27, F.carry, -1, sp), go(C, girl, X - 5, F.under, -1, sp)]);
  if (!Y.small) {
    await $(C.wait(1800));
    const grey = arrive(run, S, K, C, "grey", dx, y, -1, P);
    women.push(go(C, grey, X + 66, F.stand, -1, sp));
  }
  await $(walk);
  door(K, false);
  await $(Promise.all(women).then((r) => r.every(Boolean)));
  man.carry = girl.carry = 0;
  // 2: clipped to the line, both his hands on it, she holds the free corner
  await $(go(C, girl, X - 12, F.reach, 1, 14));
  C.pose(girl, F.reach, 1);
  await $(C.wait(500));
  letGo(man);
  put(K, { mode: "bundle", at: 24 });
  C.pose(man, F.reach, -1);
  await $(go(C, man, X + 44, F.reach, -1, 18));
  await $(C.wait(2000));
  // 3: hand over hand; she reaches up with it, her mitten on the corner, and lets go at the top of her reach
  const pullers = P.storm ? [man, girl] : [man];
  const pull = async (n) => {
    for (let i = 0; i < n; i++) {
      for (const a of pullers) C.pose(a, i % 2 ? F.low : F.high, a.d);
      await $(C.wait(420));
    }
  };
  C.pose(man, F.high, -1);
  C.pose(girl, F.high, 1);
  await $(hoist(run, C, K, 28, 500));
  C.pose(man, F.low, -1);
  C.pose(girl, F.tip, 1);
  await $(hoist(run, C, K, 34, 600));
  await $(C.wait(500));
  put(K, { rope: true });
  await $(Promise.all([hoist(run, C, K, 46, 1100, "linear"), pull(3)]).then((r) => r[0] !== false));
  if (!P.storm) {
    C.pose(girl, F.tip, 1);
    await $(C.wait(700));
    C.pose(girl, F.up, 1);
  }
  // 4: up it goes, opens, and every head goes with it
  const openAt = Math.min(topAt(Y), flagH + 48);
  const heads = () => { for (const a of C.actors) if (!pullers.includes(a)) C.pose(a, F.up, a.d); };
  await $(Promise.all([hoist(run, C, K, openAt, 2200, "linear"), pull(5)]).then((r) => r[0] !== false));
  heads();
  put(K, { mode: "open", at: openAt, loop: flagLoop(P, true) });
  // it falls open from the fold: nothing is stretched, only more of it is seen
  const flag = part(K, "flag"), sheet = S["flag" + Y.size];
  if (flag) run.fx(flag, [{ clipPath: `inset(0px ${sheet.w - 28}px ${sheet.h - 13}px 0px)` }, { clipPath: "inset(0px 0px 0px 0px)" }], { duration: 900, easing: "ease-out" });
  await $(C.wait(900));
  await $(Promise.all([hoist(run, C, K, topAt(Y), 3200, "linear"), pull(7)]).then((r) => r[0] !== false));
  // 5: at the top: the line made fast, all stand and look
  put(K, { rope: false });
  await $(go(C, man, X + 22, F.reach, -1));
  for (let i = 0; i < 4; i++) { C.pose(man, i % 2 ? F.reach : F.low, -1); await $(C.wait(450)); }
  for (const a of pullers) C.pose(a, F.up, a.d);
  heads();
  man.hand = girl.hand = null;
  await $(C.wait(6000));
}
// Where each stands to sing: what is left from the raising, else on the wider
// side of the pole.
async function song(run, S, K, P, card, Y) {
  const fresh = !(K.C && !K.C.halted && K.card === card.el && K.who.man && K.who.man.el.isConnected);
  if (fresh) { dismiss(run, K); K.apart = false; }
  const C = troupe(run, K), x0 = card.left, y = card.top, X = x0 + Y.poleX, dx = doorX(card, Y);
  yardOn(run, S, K, card, Y, { P, mode: "open", at: topAt(Y), loop: flagLoop(P, false), door: false, face: null, four: false });
  if (fresh) {
    await $(C.wait(900));
    door(K, true);
    // two on each side of the pole; the girl and the young woman on the left
    const order = Y.small ? [["girl", -22], ["man", 22]] : [["fair", P.storm ? -44 : -50], ["girl", P.storm ? -22 : -24], ["man", 22], ["grey", P.storm ? 42 : 52]];
    const walks = [];
    for (const [who, at] of order) {
      const a = arrive(run, S, K, C, who, dx, y, -1, P);
      a.hand = Y.small ? null : who === "girl" ? "back" : who === "fair" ? "front" : null;
      walks.push(go(C, a, X + at, F.stand, who === "girl" || who === "fair" ? 1 : -1, speedFor(dx - X)));
      await $(C.wait(Math.max(700, 30000 / speedFor(dx - X))));
    }
    await $(Promise.all(walks).then((r) => r.every(Boolean)));
    door(K, false);
  } else if (K.apart) {
    K.apart = false;
    const { girl, fair, grey, man } = K.who;
    const walks = [];
    if (fair) {
      walks.push(go(C, fair, X - (P.storm ? 44 : 50), F.front, 1));
      walks.push(go(C, girl, X - (P.storm ? 22 : 24), F.back, 1));
      girl.hand = "back"; fair.hand = "front";
      C.pose(girl, F.back, 1);
      walks.push(go(C, man, X + 22, F.up, -1), go(C, grey, X + (P.storm ? 42 : 52), F.up, -1));
    } else { walks.push(go(C, man, X + 22, F.up, -1), go(C, girl, X - 22, F.up, 1)); girl.hand = null; }
    await $(Promise.all(walks).then((r) => r.every(Boolean)));
  }
  for (const a of C.actors) C.pose(a, F.up, a.d);
  await $(C.wait(1200));
  if (P.stamp) {
    for (let i = 0; i < 8; i++) { for (const a of C.actors) C.pose(a, i % 2 ? F.stamp : F.stand, a.d); await $(C.wait(320)); }
  }
  // in calm air a breath of wind comes with the song and opens the flag
  const opening = async () => {
    await $(C.wait(2500));
    put(K, { loop: flagLoop(P, true) });
  };
  opening().catch((e) => { if (e !== STOP) throw e; });
  await $(sing(run, S, C, K, X)(16000, P));
  for (const a of C.actors) C.pose(a, F.up, a.d);
  await $(C.wait(3000));
}
async function lower(run, S, K, P, card, Y) {
  dismiss(run, K);
  const C = troupe(run, K), x0 = card.left, y = card.top, X = x0 + Y.poleX, dx = doorX(card, Y), S0 = FLAG_SIZES[Y.size];
  yardOn(run, S, K, card, Y, { P, mode: "open", at: topAt(Y), loop: flagLoop(P, true), door: false, face: null, four: false, fx: null });
  await $(C.wait(900));
  door(K, true);
  const sp = speedFor(dx - X);
  const man = arrive(run, S, K, C, "man", dx, y, -1, P);
  const w1 = go(C, man, X - 18, F.reach, 1, sp);
  await $(C.wait(1100));
  const girl = arrive(run, S, K, C, "girl", dx, y, -1, P);
  const w2 = go(C, girl, X + S0.w + 18, F.out, -1, sp);
  await $(Promise.all([w1, w2]).then((r) => r.every(Boolean)));
  door(K, false);
  // hand over hand; she catches the corner before it comes near the ground
  const low = lowAt(S0), half = halfAt(S0);
  const pull = async (n) => { for (let i = 0; i < n; i++) { C.pose(man, i % 2 ? F.low : F.high, 1); await $(C.wait(450)); } };
  await $(Promise.all([hoist(run, C, K, low, 7000, "linear"), pull(15)]).then((r) => r[0] !== false));
  C.pose(man, F.reach, 1);
  C.pose(girl, F.out, -1);
  put(K, { loop: [0, 1, 0] }); // held: it hangs still and flat
  await $(C.wait(1800));
  // folded along its length, the lower edge staying in her hands
  const full = part(K, "flag");
  if (full) {
    const [whole, folded] = foldClip(S0, S["flag" + Y.size].h).map((n) => `inset(0px 0px ${n}px 0px)`);
    full.style.clipPath = folded; // where the move ends (it keeps only the place)
    await $(C.move(full, [{ transform: "translateY(0px)", clipPath: whole }, { transform: `translateY(${low - half}px)`, clipPath: folded }], 1000, "linear"));
  }
  put(K, { mode: "half", at: half });
  await $(C.wait(900));
  // then end to end: she walks to him and the fly half is laid under
  const flag = part(K, "flag"), cut = Math.max(0, S0.w - 28);
  if (flag && cut) {
    const ms = (cut / 14) * 1000;
    girl.carry = F.carryW; // her hands stay at its end
    flag.style.clipPath = `inset(0px ${cut}px 0px 0px)`; // stays folded when the move ends
    await $(Promise.all([
      C.move(flag, [{ clipPath: "inset(0px 0px 0px 0px)" }, { clipPath: `inset(0px ${cut}px 0px 0px)` }], ms, "linear"),
      C.walk(girl, null, girl.x - cut, 14).then((ok) => { if (ok) C.pose(girl, F.out, -1); return ok; }),
    ]).then((r) => r.every(Boolean)));
    girl.carry = 0;
  }
  // he has it folded: he steps to the pole, takes it at its lower edge and draws it into his arms
  await $(C.wait(500));
  await $(go(C, man, X - 8, F.reach, 1, 14));
  await $(C.wait(300));
  const there = part(K, "flag");
  const from = there && there.getBoundingClientRect();
  C.pose(man, F.carry, 1);
  const his = hold(run, S, man, "man");
  const to = his.getBoundingClientRect();
  put(K, { mode: "none" });
  if (from) await $(C.move(his, [{ transform: `translate(${Math.round(from.left - to.left)}px, ${Math.round(from.top + 2 - to.top)}px)` }, { transform: "translate(0px, 0px)" }], 600));
  await $(C.wait(500));
  // he holds it low, below her chin, and she brings her forearms under it
  C.pose(man, F.low, 1);
  await $(C.move(his, [{ transform: "translateY(0px)" }, { transform: "translateY(6px)" }], 700));
  his.style.transform = "translateY(6px)";
  C.pose(man, F.carry, 1);
  C.pose(girl, F.carry, -1);
  man.el.style.zIndex = 2; // she comes up behind the flag in his arms, never before it
  girl.carry = F.carryW;
  await $(go(C, girl, man.x + 18, F.carry, -1, 14));
  await $(C.wait(900));
  hold(run, S, girl, "girl");
  letGo(man);
  man.el.style.zIndex = "";
  await $(C.wait(700));
  C.pose(man, F.stand, 1);
  await $(C.wait(800));
  // she carries it in, very slowly
  door(K, true);
  girl.carry = F.carryW;
  turn(run, S, C, girl, "girl", F.carry, 1);
  const inAt = doorX(card, Y);
  await $(goIn(run, C, girl, inAt, Math.max(24, (inAt - girl.x) / 8)));
  await $(goIn(run, C, man, inAt, speedFor(inAt - man.x)));
  door(K, false);
  await $(C.wait(1000));
}
async function quiet(run, S, K, P, card, Y, scene) {
  dismiss(run, K);
  const x0 = card.left, X = x0 + Y.poleX;
  yardOn(run, S, K, card, Y, { P, mode: "none", door: false, face: null, four: Y.house && scene === "window", loop: [3, 1, 0] });
  if (!Y.house) {
    // no house: the girl beside the bare pole, looking up
    const C = troupe(run, K), girl = arrive(run, S, K, C, "girl", card.left + card.width - 14, card.top, -1, P);
    await $(go(C, girl, X + 24, F.up, -1, speedFor(card.width)));
    await $(C.wait(10000));
    await $(goIn(run, C, girl, card.left + card.width - 14, speedFor(card.width)));
    return;
  }
  if (scene === "window") return void (await run.sleep(16000));
  if (!(await run.sleep(1500))) return;
  // the girl's face comes up in the window: the pole, the sky, the pole
  put(K, { face: 0 });
  const face = part(K, "face");
  if (face) run.fx(face, [{ transform: "translateY(16px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 900 });
  for (const [f, ms] of [[0, 4500], [1, 4500], [0, 4500]]) {
    put(K, { face: f });
    if (!(await run.sleep(ms))) return;
  }
}

// ---- coffee: indoors, the flag in the window
const ROOM_W = 236, ROOM_H = 92;
function drawRoom(box, S, K) {
  const P = box.data.P, rx = Math.max(0, Math.round((box.w - ROOM_W) / 2)), H = box.h;
  const bar = (x, y, w, h, c, extra = "") => `<div ${extra} style="position:absolute;left:${rx + x}px;top:${H - ROOM_H + y}px;width:${w}px;height:${h}px;background:${c}"></div>`;
  const fl = S.flagM, loop = flagLoop(P, true);
  box.el.innerHTML = bar(0, 8, ROOM_W, ROOM_H - 8, "#d9b98f;border:2px solid #8a6444;box-sizing:border-box", 'data-part="room"')
    + bar(6, 14, 52, 52, `${P.snow ? "#c9d3e2" : P.wet || P.fog ? "#aab6c6" : "#a9d2f2"};border:3px solid #fff;outline:1px solid #6d798a;box-sizing:border-box`, 'data-part="window"')
    + bar(10, 18, 3, 45, "#fff;outline:1px solid #8b96a8")
    + `<div data-k="winflag" style="position:absolute;left:${rx + 13}px;top:${H - ROOM_H + 17}px;width:${fl.w}px;height:${fl.h}px">${frameHtml(fl, loop[0], 0, 0)}</div>`
    + bar(4, 66, 56, 4, "#8a6444") + bar(2, ROOM_H - 4, ROOM_W - 4, 3, "#8a6444")
    + [[60, 0], [166, 0], [212, 1]].map(([x, flip], i) => frameHtml(S.chair, 0, rx + x, H - S.chair.h - 1, { flip: !!flip, attrs: `data-chair="${i}"` })).join("");
  const img = box.el.querySelector('[data-k="winflag"] img');
  if (loop[1] > 1) loopFlag(K.run, img, fl.w, loop);
}
async function coffee(run, S, K, P, card) {
  dismiss(run, K);
  if (K.yard) { DECOR.retire(K.yard); K.yard = null; }
  if (!(await run.sleep(900))) return;
  const C = troupe(run, K), y = card.top - 3, rx = card.left + Math.max(0, Math.round((card.width - ROOM_W) / 2));
  const room = run.decorate({
    id: "sn-room", zone: "top", inset: 0, sink: 0, h: ROOM_H,
    pick: (cards) => cards.filter((c) => c.el === card.el), data: { P },
    draw: (box) => drawRoom(box, S, K), grow: (box) => fadeIn(box, 900),
  });
  // the table is a decoration of its own, in front of those behind it
  const over = [];
  const stage = (sp, f, x, top, attrs) => { const e = frameEl(sp, f, Math.round(rx + x), Math.round(card.top - top), { attrs }); run.stage.appendChild(e); e.dataset.sfTied = ""; over.push(e); C.move(e, [{ opacity: 0 }, { opacity: 1 }], 900).catch(() => {}); return e; };
  const clear = () => over.forEach((e) => e.remove());
  run.onHalt.add(clear);
  try {
    const sit = (who, x, d, frame) => {
      const a = C.actor(S[who + "_in"], who);
      K.who[who] = a;
      C.place(a, rx + x, y, d); C.pose(a, frame, d);
      C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 900).catch(() => {});
      return a;
    };
    const fair = sit("fair", 104, -1, F.sit), girl = sit("girl", 68, 1, F.sit), man = sit("man", 170, 1, F.sit), grey = sit("grey", 218, -1, F.sit);
    C.place(fair, rx + 104, y - 10, -1);
    stage(S.table, 0, 84, 29, 'data-part="table"');
    stage(S.cake, 0, 122, 41, 'data-part="cake"');
    // his cup stands on a stool between the two old ones
    stage(S.stool, 0, 186, 10, 'data-part="stool"');
    const cup = stage(S.cup, 0, 187, 21, 'data-part="cup"');
    const s2 = stage(S.steam, 1, 108, 41);
    run.loop(s2.querySelector("img"), S.steam.w, 900, 2);
    stage(S.cup, 0, 106, 33);
    await $(C.wait(1800));
    // the old woman pours for the old man: the pot in her hand, above the cup
    C.pose(grey, F.pour, -1);
    const pot = stage(S.pot, 0, 191, 45, 'data-part="pot"');
    await $(C.wait(900));
    const jet = document.createElement("div");
    jet.dataset.part = "pour";
    jet.dataset.sfTied = "";
    jet.style.cssText = `position:absolute;left:0;top:0;width:3px;height:13px;background:#7a3f16;outline:1px solid #3f2008;transform:translate(${Math.round(rx + 193)}px,${Math.round(card.top - 31)}px)`;
    run.stage.appendChild(jet);
    over.push(jet);
    await $(C.wait(3000));
    jet.remove();
    await $(C.wait(500));
    C.pose(grey, F.sit, -1); pot.remove();
    const s1 = stage(S.steam, 0, 189, 33);
    run.loop(s1.querySelector("img"), S.steam.w, 900, 2);
    await $(C.wait(900));
    // a piece of cake for the girl
    C.pose(fair, F.cup, -1);
    const slab = run.wear(fair.el, S.slab, fair.w / 2 + 10, 24, "slab");
    await $(C.wait(900));
    C.pose(girl, F.cake, 1);
    const got = run.wear(girl.el, S.slab, girl.w / 2 + 10, 26, "slab");
    await $(C.wait(400));
    slab.remove(); C.pose(fair, F.sit, -1);
    await $(C.wait(1600));
    // she sees the flag in the window, turns her chair round and eats facing it
    C.pose(girl, F.cake, -1);
    const chair = firstBox(room) && firstBox(room).el.querySelector('[data-chair="0"]');
    if (chair) chair.style.transform = "scaleX(-1)";
    for (let i = 0; i < 12; i++) {
      C.pose(girl, i % 3 === 2 ? F.cup : F.cake, -1);
      if (i && i % 3 === 0) got.src = S["slab" + i / 3].url; // a bite gone
      // he lifts his cup from the stool and puts it back
      if (i % 4 === 0) {
        C.pose(man, F.cup, 1);
        const c = run.wear(man.el, S.cup, 34, 24, "cup");
        c.getAnimations().forEach((x) => x.finish());
        cup.style.opacity = 0; s1.style.opacity = 0;
      } else if (i % 4 === 2) {
        man.el.querySelectorAll('[data-look="cup"]').forEach((e) => Element.prototype.remove.call(e));
        cup.style.opacity = 1; s1.style.opacity = 1;
        C.pose(man, F.sit, 1);
      }
      await $(C.wait(1000));
    }
  } finally {
    run.onHalt.delete(clear);
    for (const e of over) run.fx(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }).finished.then(() => e.remove(), () => e.remove());
    for (const a of C.actors) run.fx(a.el, [{ opacity: 0 }], { duration: 600, fill: "forwards" });
    DECOR.retire(room);
    await run.sleep(600);
    dismiss(run, K);
  }
}
// ---- no card: the folded flag carried along the bottom, not unfolded
async function walkBy(run, S, P) {
  const C = cast(run, false, { speed: 45, cycle: 640 });
  run.tied = false;
  const d = 1, vw = innerWidth;
  const make = (who, off, frame) => {
    const a = C.actor(S[who + "_" + P.look], who, { dress: (el) => { if (P.snow) run.wear(el, S[who + "_" + P.look + "Snow"], null, null, "snow"); } });
    a.carry = frame;
    C.pose(a, -1, d);
    return [a, off];
  };
  const list = [make("man", 0, F.carryW), make("girl", 32, F.underW)];
  hold(run, S, list[0][0], "man");
  list[0][0].el.style.zIndex = 2; // her arm passes under the flag, never over it
  const ms = Math.min(32000, ((vw + 130) / 45) * 1000);
  try {
    await Promise.all(list.map(([a, off]) => {
      const at = (x) => ({ transform: `translate(calc(${x[0]}vw + ${Math.round(x[1] + off - a.w / 2)}px),calc(100vh - ${a.h - 2}px))` });
      return C.move(a.el, [at([0, -60]), at([100, 40])], ms);
    }));
  } finally {
    for (const a of C.actors) { a.walk.forEach((w) => w.cancel()); a.el.remove(); }
  }
}

async function play(run, ctx) {
  const S = sprites(), P = planOf(ctx), D = diaryOf(run, "snDate"), K = run.sn || (run.sn = { run });
  if (!(await run.settle(1500))) return;
  run.halted = false;
  if (K.C && K.C.halted) dismiss(run, K);
  let scene = nextScene(ctx, D.st);
  const cards = DECOR.forPass(run.owner);
  const fits = (c, w) => c.width >= w && c.room >= 92;
  const chosen = K.set || (K.set = new Set());
  let card = cards.find((c) => chosen.has(c.el) && c.width >= 200 && c.room >= 92);
  if (!card) {
    chosen.clear();
    card = quietest(byTop(cards, (c) => fits(c, 300))) || quietest(byTop(cards, (c) => fits(c, 200)));
    if (card) chosen.add(card.el);
  }
  let room = null;
  if (scene === "coffee") {
    room = cards.find((c) => card && c.el === card.el && fits(c, 260)) || byTop(cards, (c) => fits(c, 260))[0];
    if (!room) scene = "song";
  }
  if (sceneOf(ctx)[0] === "raise") diaryMark(D, "raised");
  if (scene === "lower") diaryMark(D, "lowered");
  if (sceneOf(ctx)[0] === "song") diaryMark(D, "turn", (D.st.turn || 0) + 1);
  let Y = card && layoutOf(card.width, card.room);
  if (Y) {
    // the same place as long as the card and its size stay
    const key = `${card.width}x${Y.pole}`;
    if (!K.pole || K.pole.el !== card.el || K.pole.key !== key) K.pole = { el: card.el, key, x: poleAt(card, Y) };
    Y = { ...Y, poleX: K.pole.x };
  }
  run.stage.dataset.scene = scene;
  if (!Y) { dismiss(run, K); return walkBy(run, S, P); }
  if (K.card && K.card !== card.el) { dismiss(run, K); if (K.yard) { DECOR.retire(K.yard); K.yard = null; } }
  if (!K.ending) { K.ending = true; run.atEnd(() => Promise.all(K.C ? K.C.actors.filter((a) => a.el.isConnected).map((a) => run.fx(a.el, [{ opacity: 0 }], { duration: 700, fill: "forwards" }).finished.catch(() => {})) : [])); }
  try {
    if (scene === "coffee") await coffee(run, S, K, P, room);
    else if (scene === "raise") await raise(run, S, K, P, card, Y);
    else if (scene === "song") await song(run, S, K, P, card, Y);
    else if (scene === "lower") await lower(run, S, K, P, card, Y);
    else await quiet(run, S, K, P, card, Y, scene);
  } catch (e) {
    if (e !== STOP) throw e;
  }
  if (run.halted) { dismiss(run, K); run.halted = false; }
}

defineSeason({
  id: "samernas-nationaldag-se",
  name: "Samernas nationaldag",
  since: "0.3.7",
  cultures: ["sweden"],
  date: DATE.fixed(2, 6),
  region: ["Lappland", "Norrbotten", "Västerbotten", "Jämtland", "Härjedalen"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    decor: { name: "the pole", id: "sn-yard", min: 1 },
  },
  internals: { ART, lowAt, halfAt, foldClip, BRUSH_DIP, armsAt, sceneOf, nextScene, planOf, flagAt, flagRows, flagFrames, flagLoop, layoutOf, FLAG_SIZES, palOf, DRESS, person, F },
});

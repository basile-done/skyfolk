// convite-de-locos-mx: the parade of the locos in San Miguel de Allende: clowns and scarecrows dance and throw sweets to bags, an apron and an upturned umbrella
// Research: research/mexico/holidays.json, convite-de-locos-mx. The scarecrows,
// the clowns with cardboard masks, the floats, the sweets, the bags and the
// onlookers pulled into the dance are sourced; the rest (the dressing, the
// rest on the step, the counting, the chair at night, all weather) is ours.
{
const CL_PAL = {
  ...PAL, d: "#5c2420", s: "#b57c52", S: "#9a6641", m: "#7a3f34", H: "#33251d", G: "#c3beb8", k: "#2b2424",
  r: "#d63a33", y: "#f4c531", u: "#2f6fd0", n: "#f6f4ec", e: "#37a05a", i: "#f0862a",
  T: "#96632f", C: "#f1dfb6", P: "#e8857a", F: "#c9a368", W: "#e8c14e", M: "#8a5f3a", N: "#5e3f26",
  J: "#41475c", A: "#c94f6d", B: "#9e3a54", D: "#3f8f7a", E: "#2f6c5c", I: "#7b5ea7", K: "#5d467f",
  L: "#5f86b0", O: "#486a90", p: "#e8d7ad", q: "#b59a66", b: "#6b4a2a", h: "#8d929c", v: "#a8c4e8", g: "#dfe8f5",
  R: "#c85a45", x: "#b0503a", z: "#8a8a6a",
  U: "#f4c3c0", X: "#e6a0a4", Y: "#f2dc8c", V: "#8fb2dd", // the masks' paint, wet
};

// ---- one figure, seen from the front. The grid is GW wide, the head's left
// column at HX; the body is H rows high under PTOP rows for hats and hands.
const GW = 52, HX = 22, PTOP = 9;
const TALL = { adult: 23, child: 18 };
const KIND = { c1: "adult", c2: "adult", c3: "adult", s1: "adult", s2: "child", kid1: "child", kid2: "child", grandma: "adult", man: "adult", teen: "adult", father: "adult", captain: "adult", puller: "adult", drummer: "adult", daughter: "child" };
const LOCOS = ["c1", "c2", "c3", "s1", "s2"];
// shirt, shade, legs, hair, skirt
const CLOTHES = {
  kid1: { c: ["D", "E"], legs: "J" }, kid2: { c: ["A", "B"], legs: "s", skirt: "K", hair: "tails" }, daughter: { c: ["L", "O"], legs: "s", skirt: "x", hair: "tails" },
  grandma: { c: ["I", "K"], legs: "s", skirt: "N", grey: true, hair: "bun", apron: true }, man: { c: ["n", "h"], legs: "J", moustache: true },
  teen: { c: ["y", "i"], legs: "s", skirt: "u", hair: "long" }, father: { c: ["L", "O"], legs: "N" },
  captain: { c: ["n", "h"], legs: "N", hat: "cap" }, puller: { c: ["z", "N"], legs: "J" }, drummer: { c: ["x", "N"], legs: "J" },
};
// arms: elbow and hand, from the head's top left corner (the adult's)
const REST_L = [-2, 13, -3, 15], REST_R = [9, 13, 10, 15];
const POSES = {
  stand: {}, w1: { legs: "l" }, w2: { legs: "r" },
  // each loco's own dance
  a1: { L: [-5, 8, -5, 3], R: [11, 13, 12, 14], legs: "l", lean: -1 }, a2: { L: [-4, 13, -5, 14], R: [12, 8, 12, 3], legs: "r", lean: 1 },
  b1: { L: [-5, 12, -7, 7], R: [10, 8, 13, 10], legs: "wide", lean: -2 }, b2: { L: [-3, 8, -6, 10], R: [12, 12, 14, 7], legs: "wide", lean: 2 },
  k1: { L: [-4, 13, -1, 11], R: [12, 11, 13, 8], legs: "kickL" }, k2: { L: [-5, 11, -6, 8], R: [11, 13, 8, 11], legs: "kickR" },
  f1: { L: [-5, 10, -8, 13], R: [8, 12, 4, 13], legs: "l", lean: -2 }, f2: { L: [-1, 12, 3, 13], R: [12, 10, 15, 13], legs: "r", lean: 2 },
  h1: { L: [-5, 9, -4, 4], R: [11, 12, 13, 9], legs: "l" }, h2: { L: [-4, 12, -6, 9], R: [12, 9, 11, 4], legs: "r" },
  fling: { L: [-2, 13, -2, 15], R: [13, 7, 15, 0], legs: "wide" }, low: { L: [-2, 13, -2, 15], R: [12, 10, 14, 8], legs: "wide" },
  dig: { R: [12, 13, 10, 15] }, hat: { R: [13, 4, 8, -3] }, tip: { R: [13, 8, 12, 1], off: true }, pinch: { R: [11, 12, 14, 11] },
  offer: { L: [5, 12, 13, 8], R: [12, 13, 16, 13] }, peer: { L: [1, 14, 0, 17], R: [11, 14, 10, 17], bow: 2, turn: 1 }, bow: { L: [-3, 13, -4, 16], R: [9, 13, 11, 11], bow: true }, swing: { L: [-5, 12, -7, 10], R: [12, 10, 14, 13] },
  // on the step
  sit: { sit: true }, jug: { sit: true, R: [11, 11, 12, 9] }, jugLow: { sit: true, R: [12, 13, 14, 15] }, pourOver: { sit: true, R: [12, 8, 14, 7] }, cup: { sit: true, L: [-3, 13, -5, 11] }, drink: { sit: true, L: [-5, 12, -2, 9] },
  pull: { sit: true, L: [-5, 10, -8, 9] }, scratch: { sit: true, L: [-6, 12, -1, 10] }, wet: { sit: true, L: [-5, 9, -5, 5], R: [12, 9, 12, 5] },
  // the onlookers
  bag: { L: [-3, 13, -1, 12], R: [10, 13, 8, 12] }, bagUp: { L: [5, 13, 10, 11], R: [14, 13, 19, 11] },
  crouch: { crouch: true, L: [-3, 13, -4, 16], R: [11, 13, 13, 17] }, sort: { crouch: true, L: [-3, 13, -4, 16], R: [11, 12, 14, 14] }, push: { L: [-4, 11, -8, 11], R: [4, 12, -6, 13], lean: -1, set: true }, tipBag: { L: [-4, 12, -6, 12], R: [4, 13, -3, 14], lean: -1 },
  apron: { L: [-4, 13, -4, 14], R: [12, 13, 17, 14] }, bend: { L: [-5, 13, -10, 14], R: [10, 13, 10, 15], bow: -1 }, bend3: { L: [-5, 13, -10, 14], R: [10, 13, 10, 15], bow: -1, heap: 3 }, bend2: { L: [-5, 13, -10, 14], R: [10, 13, 6, 16], bow: -1, heap: 2 },
  palm: { L: [-5, 13, -7, 11], R: [10, 13, 10, 15], heap: 3 }, pick: { L: [-5, 13, -7, 11], R: [3, 14, -3, 10], heap: 2, one: true }, pocket: { L: [-5, 13, -7, 11], R: [10, 13, 5, 15], heap: 2, one: true }, delve: { L: [-4, 13, -5, 15], R: [10, 13, 5, 15] }, empty: { L: [-5, 12, -8, 13], R: [4, 13, -4, 15], bow: -1 },
  umbDown: { R: [12, 13, 10, 11] }, umbSide: { R: [12, 12, 13, 11] }, umbUp: { R: [12, 11, 17, 10], bowl: true }, umbW1: { R: [12, 11, 17, 10], bowl: true, legs: "l" }, umbW2: { R: [12, 11, 17, 10], bowl: true, legs: "r" }, umbLow: { R: [11, 14, 15, 17], bowl: true }, umbPour: { R: [12, 11, 16, 10], lean: -1, bowl: true, tilt: true }, umbPour2: { R: [12, 10, 16, 9], bowl: true, tilt: true },
  no1: { head: -2 }, no2: { head: 2 }, d1: { L: [-5, 10, -6, 6], R: [11, 13, 12, 14], legs: "l", lean: -1, laugh: true }, d2: { L: [-4, 13, -5, 14], R: [12, 10, 13, 6], legs: "r", lean: 1, laugh: true },
  button: { L: [-3, 10, -4, 7], R: [11, 10, 12, 7] }, cuff: { L: [-4, 11, -8, 11], R: [9, 13, 10, 15] },
  whistle: { R: [12, 11, 9, 7] }, haul: { L: [-4, 13, -7, 12], R: [9, 13, 7, 15], legs: "l" }, haul2: { L: [-4, 13, -7, 12], R: [9, 13, 7, 15], legs: "r" }, beat: { R: [11, 11, 14, 9] }, up: { R: [12, 9, 12, 4] }, beatW: { R: [11, 11, 14, 9], legs: "l" }, upW: { R: [12, 9, 12, 4], legs: "r" },
  lookUp: { nod: -1, eyes: -1 }, lookDn: { nod: 2, eyes: 1 }, suit0: { suit: 0 }, suit1: { suit: 1, L: [-3, 12, -1, 14], R: [10, 12, 8, 14] },
};
const DANCE = ["a1", "a2", "b1", "b2", "k1", "k2", "f1", "f2", "h1", "h2"];
const COMMON = ["stand", "w1", "w2"];
const SIT = ["sit", "jug", "jugLow", "pourOver", "cup", "drink", "pull", "scratch", "wet"];
const LOCO_POSES = [...COMMON, ...DANCE, "fling", "low", "dig", "hat", "tip", "pinch", "offer", "peer", "bow", "swing", ...SIT];
const POSE_LIST = {
  c1: [...LOCO_POSES, "suit0", "suit1"], c2: LOCO_POSES, c3: LOCO_POSES, s1: LOCO_POSES, s2: [...LOCO_POSES, "cuff"],
  kid1: [...COMMON, "bag", "bagUp", "crouch", "sort", "push", "tipBag", "lookUp", "lookDn"], kid2: [...COMMON, "bag", "bagUp", "crouch", "sort", "push", "tipBag"],
  daughter: [...COMMON, "button"], grandma: [...COMMON, "apron", "d1", "d2", "bend", "bend3", "bend2", "palm", "pick", "pocket", "delve", "empty"], man: [...COMMON, "umbDown", "umbSide", "umbUp", "umbW1", "umbW2", "umbLow", "umbPour", "umbPour2"],
  teen: [...COMMON, "no1", "no2", "d1", "d2", "bow"], father: COMMON, captain: [...COMMON, "whistle"], puller: ["haul", "haul2"], drummer: ["stand", "beat", "up", "beatW", "upW"],
};

const SWEET_INK = ["r", "y", "e", "u", "n"];
// what a loco wears, a pixel of it: x from the head's left, y from its top
const suitAt = (who, x, y) => {
  if (who === "c1") return x < 4 ? "y" : "r"; // in halves, sleeve to shoe
  if (who === "c2") return (x + 20) % 3 === 1 && y % 3 === 1 ? "n" : "u";
  if (who === "c3") return Math.floor((x + 20) / 2) % 2 ? "e" : "i";
  // a faded shirt and other trousers, a rope for a belt, two patches
  const small = who === "s2", belt = small ? 12 : 15;
  if (y === belt) return "q";
  if (y < belt) return x >= 1 && x <= 3 && y >= belt - 3 && y < belt - 1 ? "y" : small ? "x" : "D";
  return x >= 0 && x <= 1 && y >= belt + 2 && y <= belt + 3 ? "i" : small ? "z" : "L";
};

function person(who, pose, o = {}) {
  const P = POSES[pose] || {}, kind = KIND[who], H = TALL[kind], loco = LOCOS.includes(who), scare = who === "s1" || who === "s2", clown = loco && !scare;
  const wx = o.wx || "mild", bagLv = o.bag == null ? 2 : o.bag, fill = o.fill || 0;
  const rows = PTOP + H, g = grid(GW, rows), [Px, Hl, Vl] = pen(g), child = kind === "child";
  const hips = child ? 12 : 15, legRows = H - 1 - hips, sit = P.sit || P.crouch, dy = P.crouch ? legRows - 2 : P.sit ? 2 : 0;
  const lean = P.lean || 0, bow = P.bow || 0, bx = bow ? bow * 2 : 0, by = bow ? 3 : 0;
  const Y0 = PTOP + dy, T = (x, y, c) => Px(HX + x + lean, Y0 + y, c), row = (a, b, y, c) => { for (let x = a; x <= b; x++) T(x, y, c); };
  const look = CLOTHES[who] || {}, foot = rows - 1;
  const ink = (x, y, side) => (loco ? suitAt(who, x, y) : x <= (child ? 0 : -1) ? look.c[1] : look.c[0]);
  // ---- legs (the feet stay on the ground; a raised knee takes its foot up)
  const suit = P.suit == null ? 2 : P.suit; // the father stepping into the suit: 0 at the ankles, 1 to the waist
  const dressed = loco && suit > 0;
  const legC = (x, y, k) => (dressed ? suitAt(who, x, y) : loco ? "N" : look.legs);
  if (P.sit) {
    for (const s of [0, 1]) {
      const out = (x) => HX + (s ? 4 + x : 3 - x);
      for (let x = 0; x <= 7; x++) for (const y of [foot - 4, foot - 3]) Px(out(x), y, legC(s ? 5 : scare ? 3 : 1, y - PTOP, s));
      for (let x = 5; x <= 7; x++) for (const y of [foot - 2, foot - 1]) Px(out(x), y, legC(s ? 5 : scare ? 3 : 1, y - PTOP, s));
      for (let x = 4; x <= 9; x++) Px(out(x), foot, "k");
      if (scare) { Px(out(4), foot - 1, "W"); Px(out(8), foot - 1, "W"); }
    }
  } else if (P.crouch) {
    for (const s of [0, 1]) { const x = s ? 5 : 0; for (let y = foot - 2; y < foot; y++) { Px(HX + x + (s ? 1 : -1), y, legC(x, y - PTOP, s)); Px(HX + x + 1 + (s ? 1 : -1), y, legC(x + 1, y - PTOP, s)); Px(HX + x + 2 + (s ? 1 : -1), y, legC(x + 2, y - PTOP, s)); } Hl(HX + (s ? 5 : -2), HX + (s ? 10 : 2), foot, "k"); }
  } else {
    for (const s of [0, 1]) {
      const up = (P.legs === "l" && !s) || (P.legs === "r" && s) ? 2 : (P.legs === "kickL" && !s) || (P.legs === "kickR" && s) ? 4 : 0;
      const spread = (P.legs === "wide" ? 2 : up ? up : 0) * (s ? 1 : -1), w = loco ? 3 : 2, x0 = s ? (loco ? 5 : 4) : (loco ? 0 : 2), n = legRows - up;
      for (let i = 0; i < n; i++) {
        const dx = Math.round((spread * (i + 1)) / Math.max(1, n)), y = PTOP + hips + 1 + i;
        for (let k = 0; k < w; k++) Px(HX + x0 + k + dx, y, y >= foot ? "k" : legC(x0 + k, hips + 1 + i, s));
      }
      const fy = PTOP + hips + n, sx = x0 + spread;
      if (loco && suit > 0) Hl(HX + sx - (s ? 0 : 2), HX + sx + w - 1 + (s ? 2 : 0), fy, who === "c2" ? "r" : scare ? "N" : "u");
      else Hl(HX + sx - (s ? 0 : 1), HX + sx + w - 1 + (s ? 1 : 0), fy, "k");
      if (scare && suit === 2) { Px(HX + sx - 1, fy - 1, "W"); Px(HX + sx + w, fy - 1, "W"); Px(HX + sx, fy - 2, "W"); }
    }
  }
  if (loco && suit === 0) { for (let y = foot - 3; y < foot; y++) for (let x = -2; x <= 9; x++) if (y < foot - 1 ? x > -2 && x < 9 : true) Px(HX + x, y, suitAt(who, x, y - PTOP)); Hl(HX - 2, HX + 2, foot, "k"); Hl(HX + 5, HX + 9, foot, "k"); }
  // ---- the body
  const wide = dressed ? [-2, 9] : child ? [1, 6] : [0, 7];
  const bent = (y) => (y < 13 ? Math.round(bx * Math.min(1, (14 - y) / 3)) : 0);
  for (let y = 8; y <= hips; y++) for (let x = wide[0]; x <= wide[1]; x++) {
    if (dressed && (y === 8 || y === hips) && (x === -2 || x === 9)) continue;
    T(x + bent(y), y + (y < 13 ? by : 0), dressed && suit === 2 ? ink(x, y, 0) : loco && suit === 1 && y >= 12 ? ink(x, y, 0) : loco ? (x < 0 || x > 7 ? "." : "n") : ink(x, y, 0));
  }
  if (loco && suit === 1) row(-2, 9, 12, suitAt(who, 2, 12));
  if (dressed && suit === 2) { for (let y = 11; y < hips; y += 2) T(3 + bx, y, clown ? "k" : "q"); if (wx === "rain") for (let x = -1; x <= 8; x += 3) { T(x, hips + 1, "v"); T(x, hips + 2, "v"); T(x + 1, 13, "v"); } }
  if (look.skirt) { const len = child ? 2 : 4; for (let i = 1; i <= len && hips + i < H - 1; i++) row(-(i > 1) + (child ? 1 : 0), 7 + (i > 1) - (child ? 1 : 0), hips + i - (sit ? 2 : 0), look.skirt); }
  if (look.apron) for (let y = 12; y <= 18 && Y0 + y < foot; y++) row(1, 6, y + (bow ? 1 : 0), y === 12 ? "v" : "n");
  if (wx === "cold" && !loco) { row(0 + bx, 7 + bx, 8 + by, "R"); row(0 + bx, 2 + bx, 9 + by, "R"); Vl(HX + lean + bx, Y0 + 10 + by, Y0 + 11 + by, "R"); }
  // ---- the head
  const hx = (P.head || 0) + bx, hy = (P.nod || 0) + by, h = look.grey ? "G" : "H";
  const Q = (x, y, c) => T(x + hx, y + hy, c), qr = (a, b, y, c) => row(a + hx, b + hx, y + hy, c);
  const masked = loco && o.mask !== "up" && o.mask !== "none";
  qr(1, 6, 0, h); qr(0, 7, 1, h); qr(0, 7, 2, h); qr(1, 6, 2, "s"); Q(1, 2, h);
  for (let y = 3; y <= 5; y++) { qr(0, 7, y, "s"); Q(0, y, h); if (y < 5) Q(7, y, h); }
  qr(1, 6, 6, "s"); qr(2, 5, 7, "s");
  const ey = 4 + (P.eyes || 0);
  if (o.flush || P.laugh) { // a wide open laugh, the cheeks up
    Q(2, 3, "k"); Q(5, 3, "k"); Q(1, 4, o.flush ? "R" : "P"); Q(6, 4, o.flush ? "R" : "P");
    Q(1, 5, o.flush ? "R" : "P"); Q(6, 5, o.flush ? "R" : "P"); qr(2, 5, 5, "d"); Q(2, 6, "d"); Q(5, 6, "d"); qr(3, 4, 6, "P"); qr(3, 4, 7, "d");
    if (o.flush) { Q(0, 4, "R"); Q(7, 4, "R"); for (const [x, y] of [[9, 4], [9, 5], [-2, 6], [-2, 7]]) Q(x, y, "v"); }
  } else
  if (o.wide) { Q(2, 3, "k"); Q(2, 4, "k"); Q(5, 3, "k"); Q(5, 4, "k"); qr(3, 4, 6, "m"); qr(3, 4, 7, "m"); }
  else {
    Q(2, ey, "k"); Q(5, ey, "k");
    if (look.moustache) { qr(2, 5, 6, "H"); qr(3, 4, 7, "m"); } else qr(3, 4, 6, "m");
  }
  if (look.hair === "bun") { qr(2, 5, -1, h); qr(3, 4, -2, h); }
  if (look.hair === "long") for (let y = 3; y <= 10; y++) { Q(-1, y, h); Q(8, y, h); }
  if (look.hair === "tails") for (let y = 3; y <= 7; y++) { Q(-1, y, h); Q(8, y, h); if (y > 4) { Q(-2, y, h); Q(9, y, h); } }
  if (look.hat === "cap") { qr(1, 6, -1, "M"); qr(0, 7, 0, "M"); qr(-1, 8, 1, "N"); }
  // a hood in the rain, plainly a coat's: the face and the fringe stay free
  if (wx === "rain" && !loco && who !== "man" && who !== "drummer" && who !== "captain") {
    const hc = who === "kid2" || who === "daughter" ? "e" : who === "kid1" ? "y" : who === "grandma" ? "u" : who === "teen" ? "D" : "z";
    qr(1, 6, -2, hc); qr(0, 7, -1, hc); qr(-1, 8, 0, hc);
    for (let y = 1; y <= 8; y++) { Q(-1, y, hc); Q(8, y, hc); }
    Q(0, 1, hc); Q(7, 1, hc); qr(0, 1, 8, hc); qr(6, 7, 8, hc);
    for (let y = 9; y <= hips; y++) { T(wide[0] + bx, y + by, hc); T(wide[1] + bx, y + by, hc); T(wide[0] + 1 + bx, y + by, hc); T(wide[1] - 1 + bx, y + by, hc); }
  }
  if (loco && suit === 2 && o.collar !== "none") {
    // the ruffled collar; one of them sits crooked
    if (clown) { const cr = who === "c1" || o.crooked; for (let x = -3; x <= 10; x++) { const k = cr ? (x > 4 ? 1 : 0) : 0; T(x + bx, 10 + k + by, "n"); if (x % 3 !== 0) T(x + bx, 11 + k + by, "g"); } }
    else if (o.straw !== false) for (const x of [-2, 0, 2, 5, 7, 9]) { T(x + bx, 10 + by, "W"); T(x + (x < 4 ? -1 : 1) + bx, 11 + by, "W"); }
    if (wx === "cold") { row(-1 + bx, 8 + bx, 11 + by, who === "c1" ? "D" : "R"); Vl(HX + lean - 1 + bx, Y0 + 12 + by, Y0 + 14 + by, who === "c1" ? "D" : "R"); }
  }
  // ---- the cardboard mask, its string, the hats
  if (masked) {
    // wet card: its edge and cheeks go soft; the nose and the mouth keep their paint
    const soft = wx === "rain", low = () => 9, rim = "T";
    for (let x = -1; x <= 8; x++) for (let y = 1; y <= low(x); y++) {
      const side = x < 1 || x > 6;
      if (side && (y === 1 || y === low(x))) continue;
      Q(x, y, x === -1 || x === 8 || y === 1 || y === low(x) || ((y === 2 || y === 8) && (x === 0 || x === 7)) ? (soft && (x + y) % 3 === 0 ? "q" : rim) : scare ? "F" : "C");
    }
    Q(-2, 4, "b"); Q(9, 4, "b"); Q(-3, 3, "b"); Q(10, 3, "b");
    const tn = P.turn || 0, f = (x, y, c) => { if (x + tn < 8) Q(x + tn, y + tn, c); }, fr = (x0, x1, y, c) => { for (let x = x0; x <= x1; x++) f(x, y, c); };
    if (scare) {
      for (const x of [1, 5]) { f(x, 3, "u"); f(x + 1, 3, "g"); f(x, 4, "u"); f(x + 1, 4, "u"); }
      fr(3, 4, 5, "x"); f(1, 6, "b"); fr(2, 5, 7, "b"); f(6, 6, "b"); // a patch of a nose, one thin stitched line
    } else {
      const red = "r", rose = soft ? "U" : "P";
      f(2, 3, "k"); f(5, 3, "k"); f(2, 2, "u"); f(5, 2, "u");
      fr(3, 4, 4, red); fr(3, 4, 5, red);
      fr(0, 1, 5, rose); fr(6, 7, 5, rose);
      f(1, 6, red); f(6, 6, red); fr(2, 5, 7, red); fr(3, 4, 8, rose);
      if (soft) {
        // one smile runs: smudged sideways over the cheek, in its own red
        if (who === "c2") for (const [x, y, c] of [[7, 6, red], [6, 7, red], [7, 7, red], [7, 5, red], [8, 6, red], [9, 6, "X"], [8, 5, "X"], [8, 7, "X"]]) Q(x, y + (P.turn || 0), c);
        Q(-1, 10, "u"); Q(-1, 11, "V"); Q(8, 9, "y"); Q(8, 10, "Y"); // drops of colour off the card's edge
      }
    }
  }
  if (loco && o.mask === "up") {
    // pushed up: tipped back on the hair, so only its blank back and its cut
    // edge show, and its string round the head
    const c = scare ? "F" : "C";
    ["...TTTT...", "..TccccT..", ".TccccccT.", ".TTTTTTTT."].forEach((l, y) => [...l].forEach((q, x) => { if (q !== ".") Q(x - 1, y - 4, q === "c" ? c : q); }));
    for (let y = 0; y <= 3; y++) { Q(-1, y, "b"); Q(8, y, "b"); }
  }
  const hatAt = (cx, cy) => { // the cone hat, or the straw one; cy its bottom row
    if (scare) { for (let x = -5; x <= 6; x++) T(cx + x, cy, "W"); for (let y = 1; y <= 3; y++) for (let x = -3; x <= 4; x++) if (y < 3 || (x > -3 && x < 4)) T(cx + x, cy - y, y === 1 ? "x" : "W"); T(cx - 6, cy + 1, "W"); T(cx + 7, cy + 1, "W"); return; }
    const c = who === "c1" ? "u" : who === "c2" ? "y" : "r";
    [[-3, 4], [-2, 3], [-2, 3], [-1, 2], [-1, 2], [0, 1]].forEach(([a, b], i) => { for (let x = a; x <= b; x++) T(cx + x, cy - i, i === 2 ? "n" : c); });
    T(cx, cy - 6, "n"); T(cx + 1, cy - 6, "n");
  };
  if (loco && suit === 2 && !P.off && o.hatless !== true && o.mask !== "up") hatAt(3 + hx, (scare ? 1 : 0) + hy);
  // ---- the arms
  const shoulder = child ? 9 : 10, sy = (y) => (child && y > 8 ? Math.round(9 + (y - 9) * 0.72) : y);
  const arms = [[who === "father" ? [-2, 13, -2, 16] : P.L || REST_L, dressed ? -2 : wide[0], 0], [P.R || REST_R, dressed ? 9 : wide[1], 1]];
  const hands = [];
  for (const [[ex, ey2, hxx, hyy], sx, side] of arms) {
    const pts = [[sx, shoulder], [ex, sy(ey2)], [hxx, sy(hyy)]].map(([x, y], i) => [x + (child && i ? (side ? -1 : 1) : 0) + (y < 14 ? bx : 0), y + (y < 14 ? by : 0)]);
    const colour = loco ? (dressed && suit === 2 ? suitAt(who, side ? 6 : 1, 11) : "n") : look.c[wx === "rain" ? 0 : side ? 0 : 1];
    for (let k = 1; k < 3; k++) {
      const [x0, y0] = pts[k - 1], [x1, y1] = pts[k], flat = Math.abs(x1 - x0) > Math.abs(y1 - y0);
      line(g, HX + lean + x0, Y0 + y0, HX + lean + x1, Y0 + y1, colour);
      line(g, HX + lean + x0 + (flat ? 0 : 1), Y0 + y0 + (flat ? 1 : 0), HX + lean + x1 + (flat ? 0 : 1), Y0 + y1 + (flat ? 1 : 0), colour);
    }
    const [hxp, hyp] = pts[2];
    for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) T(hxp + a, hyp + b, "s");
    if (scare && suit === 2 && o.straw !== false) { T(hxp - 1, hyp - 1, "W"); T(hxp + 2, hyp - 1, "W"); T(hxp + (side ? -1 : 2), hyp, "W"); T(hxp + (side ? 3 : -2), hyp - 2, "W"); }
    if (loco && wx === "rain" && suit === 2) { T(hxp, hyp + 3, "v"); T(hxp, hyp + 4, "v"); } // the wet suit drips
    hands.push([hxp, hyp]);
  }
  const [lh, rh] = hands;
  if (P.off) hatAt(rh[0] + 1, rh[1] - 1);
  // ---- what is carried
  if (loco && suit === 2 && o.noBag !== true) {
    const bX = 7, bY = hips - 1, w = [5, 5, 6][bagLv], ht = [2, 4, 5][bagLv];
    for (let y = 0; y < ht; y++) for (let x = 0; x < w; x++) T(bX + x, bY + 5 - ht + y, y === 0 ? "q" : "p");
    for (let x = 0; x < w; x++) T(bX + x, bY + 5 - ht - 1, x % 2 && bagLv ? SWEET_INK[x % 5] : ".");
    if (bagLv === 2) for (let x = 1; x < w - 1; x += 2) T(bX + x, bY + 5 - ht - 2, SWEET_INK[(x + 2) % 5]);
    T(bX, bY - 1, "b"); T(bX - 1, bY - 2, "b");
  }
  if ((who === "kid1" || who === "kid2") && ["bag", "bagUp", "tipBag", "crouch", "sort"].includes(pose)) {
    const down = P.crouch;
    const cx = pose === "tipBag" ? lh[0] - 2 : down ? lh[0] - 5 : Math.round((lh[0] + rh[0]) / 2) - 3, cy = down ? lh[1] - 3 : Math.max(lh[1], rh[1]) - (pose === "bagUp" ? 1 : 0), c = who === "kid1" ? ["p", "q"] : ["i", "b"];
    for (let y = 0; y <= 6; y++) for (let x = 0; x <= 8; x++) if (!(y === 6 && (x === 0 || x === 8))) T(cx + x, cy + y, y === 0 || x === 0 ? c[1] : c[0]);
    for (let x = 1; x <= 7 && fill; x++) { T(cx + x, cy - 1, SWEET_INK[x % 5]); if (fill > 1 && x > 1 && x < 7) T(cx + x, cy - 2, SWEET_INK[(x + 2) % 5]); }
    for (const [a, b] of hands) { T(a, b, "s"); T(a + 1, b, "s"); }
  }
  else if (who === "kid1" || who === "kid2") { // the bag hangs from a hand, or stands by the foot while both push
    const [x0, y0] = P.set ? [10, 13] : rh, c = who === "kid1" ? ["p", "q"] : ["i", "b"];
    for (let y = 2; y <= 5; y++) for (let x = -1; x <= 4; x++) T(x0 + x, y0 + y, y === 2 || x === -1 ? c[1] : c[0]);
    for (let x = 0; x <= 3 && fill; x++) T(x0 + x, y0 + 1, SWEET_INK[x % 5]);
    if (!P.set) { T(x0, y0, "s"); T(x0 + 1, y0, "s"); }
  }
  if (P.heap) { // a small handful, heaped on the open hand
    const [a, b] = lh;
    for (let x = -1; x <= 2; x++) T(a + x, b - 1, SWEET_INK[(x + 1) % 4]);
    if (P.heap > 2) { T(a, b - 2, "y"); T(a + 1, b - 2, "r"); }
    for (let x = -1; x <= 2; x++) T(a + x, b, "s");
  }
  if (P.one) { const [a, b] = rh; T(a - 1, b - 1, "r"); T(a, b - 1, "r"); T(a + 1, b - 1, "r"); T(a + 2, b - 1, "r"); T(a, b, "s"); T(a + 1, b, "s"); }
  if (pose === "apron") {
    const y0 = lh[1] + 1;
    for (let i = 0; i <= 5; i++) { const a = lh[0] + 2 + Math.floor(i / 3), b = rh[0] - 1 - Math.floor(i / 3); for (let x = a; x <= b; x++) T(x, y0 + i, i === 5 || x === a || x === b ? "v" : "n"); }
    for (let x = lh[0] + 3; x < rh[0] - 2 && fill; x++) { T(x, y0, SWEET_INK[(x + 25) % 5]); if (fill > 1 && x % 2) T(x, y0 - 1, SWEET_INK[(x + 27) % 5]); }
    T(lh[0] + 1, y0, "n"); T(rh[0], y0, "n");
  }
  if (who === "man" && o.umbrella !== false) {
    const [hx0, hy0] = rh;
    if (P.bowl) {
      // upside down, a bowl: the ferrule in his hand, the hooked handle out of the middle
      const tilt = P.tilt ? 1 : 0, cx = hx0 + (tilt ? 4 : 2), top = hy0 - 7, W = [9, 9, 8, 7, 5, 2];
      const at = (x, i) => [cx + x + (tilt ? Math.round((i - 3) * 0.6) : 0), top + i + (tilt ? Math.round(x / 4) : 0)];
      for (let i = 0; i <= 5; i++) for (let x = -W[i]; x <= W[i]; x++) {
        if (i === 0 && (x + 45) % 6 === 3) continue;
        const rib = [-0.75, -0.25, 0.25, 0.75].some((k) => Math.abs(x - Math.round(k * W[i])) < 1 && i < 5);
        T(...at(x, i), rib || i === 0 ? "h" : "k");
      }
      T(hx0, hy0 - 1, "h"); T(hx0 + 1, hy0 - 1, "h");
      for (let y = 1; y <= 7; y++) { T(...at(0, -y), "b"); T(...at(1, -y), "b"); }
      for (const [x, y] of [[2, -7], [3, -7], [4, -6], [4, -5]]) T(...at(x, y), "b");
      for (let x = -7; x <= 7 && fill; x += fill > 1 ? 1 : 2) if (x < -1 || x > 2) { T(...at(x, -1), SWEET_INK[(x + 10) % 5]); if (fill > 1 && x % 3 === 0) T(...at(x, -2), SWEET_INK[(x + 12) % 5]); }
      T(hx0, hy0, "s"); T(hx0 + 1, hy0, "s");
    } else if (pose === "umbSide") {
      for (let x = 0; x <= 8; x++) T(hx0 + x, hy0, "b");
      for (let i = 0; i <= 4; i++) for (let y = -i - 2; y <= i + 2; y++) T(hx0 + 7 + i, hy0 + y, y % 3 === 0 ? "h" : "k");
    } else if (pose === "umbDown" || wx === "rain") {
      const [ax, ay] = pose === "umbDown" ? rh : [10, 15], top = -7;
      for (let y = top + 5; y <= ay + 1; y++) T(ax + 1, y, "b");
      for (let i = 0; i <= 4; i++) { const w = [2, 5, 7, 8, 9][i]; for (let x = -w; x <= w; x++) T(6 + x, top + i, x % 4 === 0 || i === 4 ? "h" : "k"); }
      T(ax, ay, "s"); T(ax + 1, ay, "s");
    } else { // rolled up, the hook over his hand, the point down
      T(hx0 + 1, hy0 - 1, "b"); T(hx0 + 2, hy0 - 2, "b"); T(hx0 + 3, hy0 - 1, "b"); T(hx0 + 1, hy0 + 2, "b");
      for (let y = 3; y <= 7; y++) for (let x = 0; x < (y < 6 ? 3 : 2); x++) T(hx0 + x, hy0 + y - 1, x === 1 ? "h" : "k");
    }
  }
  if (who === "captain") { T(9, 6, "h"); if (pose === "whistle") { T(5, 6, "h"); T(6, 6, "h"); T(6, 7, "h"); } }
  if (who === "drummer" && pose !== "stand") { // the beater, up and then on the skin
    const up = pose[0] === "u", [a, b] = rh, ex = a + (up ? 4 : 6), ey3 = b + (up ? -5 : 1);
    line(g, HX + a + 1, Y0 + b, HX + ex, Y0 + ey3, "W"); for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) T(ex + i, ey3 + j, "r");
  }
  if (who === "father") {
    // the toddler on his arm, always with both eyes to the front; o.toddler:
    // "reach" (the cupped hands out), "got" (a handful in them), "ast" and
    // "held" (both hands hold it before the chest; astonished, then not)
    const ox = -10, oy = 5, tod = o.toddler, far = tod === "reach" || tod === "got";
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if (!((y === 0 || y === 7) && (x < 2 || x > 5)) && !(y === 6 && (x === 0 || x === 7))) T(ox + x, oy + y, y < 1 || (y < 5 && (x === 0 || x === 7)) || (y === 1 && (x === 1 || x === 6)) ? "H" : "s");
    T(ox + 2, oy + 4, "k"); T(ox + 5, oy + 4, "k");
    if (tod === "ast") { for (const x of [1, 2, 5, 6]) T(ox + x, oy + 2, "b"); for (const x of [3, 4]) { T(ox + x, oy + 5, "d"); T(ox + x, oy + 6, "d"); } } else { T(ox + 3, oy + 6, "m"); T(ox + 4, oy + 6, "m"); }
    if (wx === "rain") { for (let x = 1; x < 7; x++) T(ox + x, oy - 1, "r"); for (const x of [0, 1, 6, 7]) T(ox + x, oy, "r"); for (let y = 0; y < 8; y++) { T(ox - 1, oy + y, "r"); T(ox + 8, oy + y, "r"); } }
    for (let y = 8; y <= 13; y++) for (let x = 2; x < 7; x++) T(ox + x, oy + y, y < 12 ? "e" : x === 4 ? "." : "s");
    if (wx === "cold") for (let x = 2; x < 7; x++) T(ox + x, oy + 8, "R");
    for (let x = 2; x < 7; x++) if (x !== 4) { T(ox + x, 19, "s"); T(ox + x, 20, "k"); }
    const TOD_INK = ["r", "y", "u", "n"], cup = far ? -15 : -8, cy = 16; // the hands' left end
    for (let x = cup; x < cup + 5; x++) T(x, cy, "s"); T(cup - 1, cy - 1, "s"); T(cup + 5, cy - 1, "s");
    if (far) for (let x = -9; x <= -8; x++) { T(x, cy - 2, "e"); T(x, cy - 1, "e"); } else for (const x of [-10, -2]) { T(x + (x < -5 ? 1 : 0), cy - 2, "e"); T(x + (x < -5 ? 1 : 0), cy - 1, "e"); }
    if (tod && tod !== "reach") for (let y = 1; y <= 3; y++) for (let x = y > 2 ? 1 : 0; x < (y > 2 ? 4 : 5); x++) T(cup + x, cy - y, TOD_INK[((x + y) >> 1) % 2 + (y % 2) * 2]);
    for (let x = -7; x <= 1; x++) { T(x, 17, x < 0 ? "L" : "O"); T(x, 18, "O"); } T(-9, 17, "S"); T(-8, 17, "S"); T(-9, 18, "S"); T(-8, 18, "S"); // his arm under the child
  }
  return out(g);
}

// ---- the float: a flat hand cart in paper streamers and flowers, a plain
// speaker box and a bass drum on it, the handle out to the front
function floatCart(spoke, cover, short) {
  const g = grid(58, 27), [Px, Hl, Vl] = pen(g), disc = (cx, cy, r, c) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + (r > 3 ? 4 : 1)) Px(cx + x, cy + y, c); };
  // the speaker box (slats) and the drum, side on
  for (let y = 4; y <= 16; y++) Hl(17, 29, y, y === 4 || y === 16 ? "h" : "k");
  for (let y = 6; y <= 14; y += 2) Hl(19, 27, y, "h");
  disc(9, 11, 6, "x"); disc(9, 11, 4, "n");
  for (let k = -3; k <= 3; k += 3) { Px(9 + k, 5 + Math.abs(k) / 3, "y"); Px(9 + k, 17 - Math.abs(k) / 3, "y"); }
  // the bed, the streamers and the flowers
  Hl(1, 33, 17, "b"); Hl(1, 33, 18, "M"); Hl(33, short ? 39 : 56, 16, "b"); // the shaft, long enough for two
  for (let x = 2; x <= 32; x += 2) { const c = ["r", "y", "e", "u", "A"][(x / 2) % 5]; Vl(x, 19, 20 + ((x / 2 + spoke) % 2) * 2, c); }
  for (const [x, c] of [[3, "A"], [13, "y"], [24, "r"], [31, "i"]]) { Px(x, 15, c); Px(x - 1, 16, c); Px(x + 1, 16, c); Px(x, 16, "n"); Px(x, 14, "e"); }
  for (const cx of [8, 27]) { disc(cx, 22, 4, "N"); disc(cx, 22, 2, "p"); if (spoke) { Px(cx - 2, 20, "N"); Px(cx + 2, 24, "N"); Px(cx, 22, "N"); Px(cx + 2, 20, "N"); Px(cx - 2, 24, "N"); } else { Vl(cx, 19, 25, "N"); Hl(cx - 3, cx + 3, 22, "N"); } }
  if (cover === "sheet") for (let y = 2; y <= 16; y++) { Hl(15, 31, y, y === 2 || (y + 40) % 5 === 0 ? "g" : "v"); if (y > 5 && y < 15) Hl(19, 27, y, y % 2 ? "v" : "h"); Px(15, y, "g"); Px(31, y, "g"); }
  if (cover === "tarp") { for (let y = 1; y <= 19; y++) { const a = y < 5 ? 15 - y * 3 : 1, b = y < 5 ? 29 + y : 34; for (let x = Math.max(1, a); x <= b; x++) if (y < 18 || (x % 8) >= 19 - y) Px(x, y, x % 8 === 4 ? "L" : x % 8 === 5 ? "v" : "O"); } line(g, 1, 12, 34, 9, "p"); }
  return out(g);
}
const CART = [false, true].flatMap((short) => ["", "sheet", "tarp"].flatMap((cover) => [floatCart(0, cover, short), floatCart(1, cover, short)]));
// ---- the dog, facing left
function dog(kind) {
  const g = grid(22, 14), [Px, Hl, Vl] = pen(g), lie = kind === "lie";
  const by = lie ? 9 : 6, head = kind === "sniff" ? [2, 8] : kind === "up" ? [3, 0] : lie ? [2, 7] : [2, 2];
  for (let y = by; y < by + 4; y++) Hl(6, 17, y, "l");
  Hl(17, 19, by - 1, "l"); Px(19, by - 2, "l"); Px(20, by - 3, "l");
  if (!lie) { const a = kind === "w2" ? 1 : 0; for (const x of [7, 10, 13, 16]) Vl(x + (x % 2 ? a : -a), 10, 13, "l"); } else Hl(3, 8, 13, "l");
  const [x, y] = head;
  for (let j = 0; j < 5; j++) Hl(x, x + 5, y + j, "l");
  Hl(x - 2, x, y + 3, "l"); Px(x - 2, y + 3, "k"); Px(x + 2, y + 1, "k"); Vl(x + 5, y - 1, y + 2, "b"); Vl(x + 6, y, y + 2, "b");
  line(g, x + 4, y + 4, 8, by + 1, "l"); line(g, x + 5, y + 4, 9, by + 1, "l");
  return out(g);
}
// ---- the chair by night: a back with a rail and slats, four legs; the suit
// slung limp over the back, the cone hat on the chair's corner, the mask
// propped on the seat, the bag on the floor
function chairArt(after) {
  const g = grid(52, 40), [Px, Hl, Vl] = pen(g), at = (x, y, c) => Px(x, y, after && (x * 7 + y * 3) % 8 === 0 ? "q" : c);
  // the far legs, the back, the seat, the near legs
  for (const x of [13, 31]) { Vl(x, 27, 36, "N"); Vl(x + 1, 27, 36, "N"); }
  for (const x of [10, 33]) { Vl(x, 6, 25, "M"); Vl(x + 1, 6, 25, "N"); }
  Hl(10, 34, 8, "M"); Hl(10, 34, 9, "N"); Hl(12, 32, 15, "M"); Hl(12, 32, 20, "M");
  for (let y = 24; y <= 26; y++) Hl(y === 24 ? 10 : 8, y === 24 ? 34 : 36, y, y === 26 ? "N" : "M");
  for (const x of [8, 35]) { Vl(x, 27, 39, "M"); Vl(x + 1, 27, 39, "N"); }
  // the suit: folded over the rail, creased, a little askew, its sleeves limp
  for (let x = 15; x <= 24; x++) for (let y = 7; y <= 21 + ((x + 1) % 4 === 0 ? -1 : 0); y++) at(x, y, x < 20 ? "y" : "r");
  for (let y = 10; y <= 20; y += 3) Px(20, y, "k");
  for (let y = 8; y <= 18; y++) { const d = y > 13 ? 1 : 0; for (let k = 0; k < 2; k++) { at(13 - k - d + (y < 10 ? 1 : 0), y, "y"); at(26 + k + d - (y < 10 ? 1 : 0), y + 1, "r"); } }
  for (let x = 14; x <= 25; x++) { const sag = x > 16 && x < 23 ? 2 : x > 15 && x < 24 ? 1 : 0; at(x, 7 + sag, "n"); if (x % 3) at(x, 8 + sag, "g"); }
  // the mask, tipped against the back
  const M = ["..TTTTTT..", ".TCCCCCCT.", "TCuCCCCuCT", "TCkCrrCkCT", "TPPCrrCPPT", "TCrCCCCrCT", "TCCrrrrCCT", ".TCCPPCCT.", "..TTTTTT.."];
  M.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") Px(25 + x + Math.round((8 - y) / 4), 14 + y, c); }));
  // the cone hat, hung tilted on the back's corner
  [[-3, 4], [-2, 3], [-2, 3], [-1, 2], [-1, 2], [0, 1]].forEach(([a, b], i) => { for (let x = a; x <= b; x++) at(10 + x, 6 - i, i === 2 ? "n" : "u"); });
  // the bag on the floor
  const ht = after ? 3 : 9;
  for (let y = 40 - ht; y <= 39; y++) for (let x = 41; x <= 50; x++) if (!(y === 40 - ht && (x === 41 || x === 50))) Px(x, y, y === 40 - ht ? "q" : "p");
  if (!after) for (let x = 42; x <= 49; x++) { Px(x, 30, SWEET_INK[x % 5]); if (x % 3) Px(x, 29, SWEET_INK[(x + 2) % 5]); }
  else for (const [x, c] of [[12, "r"], [17, "e"], [22, "u"]]) { Hl(x - 1, x + 2, 23, c); Px(x - 1, 22, c); Px(x + 2, 22, c); }
  return out(g);
}

// ---- small things
const SWEET = ["r", "y", "e", "u", "n"].map((c) => ["C..C", "CCCC", "C..C"].map((r, y) => (y === 1 ? "C" + c + c + c + c + "C" : "C." + c + c + ".C")).map((r) => r.replace(/C/g, c)));
const THING_DEFS = {
  sweet: { frames: SWEET, pal: CL_PAL },
  note: { frames: [["...II", "...I.I", "...I..", ".III..", "IIII..", ".II..."].map((r) => r.padEnd(6, "."))], pal: CL_PAL },
  mark: { frames: [["k..k..k", ".k.k.k.", ".......", "kk...kk", "......."]], pal: CL_PAL },
  cart: { frames: CART, pal: CL_PAL },
  dog: { frames: ["w1", "w2", "sniff", "up", "lie"].map(dog), pal: CL_PAL },
  chair: { frames: [chairArt(false), chairArt(true)], pal: CL_PAL },
  jug: { frames: [[".TTTTT...", "..TTT....", "..TTTtt..", ".TTTTT.t.", "TffTTTTt.", "TfTTTTTt.", "TTTTTTt..", ".TTTTt...", "..ttt...."]], pal: { ...CL_PAL, T: "#b9693c", t: "#8a4a28", f: "#e0a070" } },
  cupT: { frames: [["n.....n", "nnnnnnn", ".nnnnn.", ".vvvvv.", "..nnn.."]], pal: CL_PAL },
  straw: { frames: [["WWWW.....", ".....WWW.", "..WWWW...", "......WW."]], pal: CL_PAL },
  stalks: { frames: [["WW.........", "..WW.......", "....WWW....", ".......WWWW", "...WWWWW...", "WWW........"]], pal: CL_PAL },
  cone: { frames: [["...nn...", "...uu...", "..uuuu..", "..uuuu..", ".nnnnnn.", ".uuuuuu.", "uuuuuuuu"]], pal: CL_PAL },
  strawHat: { frames: [["...WWWWWW...", "..WWWWWWWW..", "..xxxxxxxx..", "WWWWWWWWWWWW"]], pal: CL_PAL },
  drop: { frames: [[".v.", ".v.", "vvv", "vgv", ".v."]], pal: CL_PAL },
};
const things = lazyArt(THING_DEFS);

// ---- the sheets: one for each figure, its weather, what its bag or what it
// holds has, and the look of the scene (each built only when painted)
const VARIANTS = ["mild", "cold", "rain"];
const LEVELS = [0, 1, 2];
const framesOf = (who, opts) => POSE_LIST[who].map((p) => person(who, p, opts));
const defsFor = (wx) => {
  const d = {};
  for (const who of LOCOS) {
    for (const b of LEVELS) d[`${who}_${b}`] = { frames: framesOf(who, { wx, bag: b }), pal: CL_PAL };
    if (who === "c1" || who === "s1") for (const b of LEVELS) d[`${who}_up${b}`] = { frames: framesOf(who, { wx, bag: b, mask: "up", flush: true }), pal: CL_PAL };
  }
  for (const who of ["kid1", "kid2", "grandma"]) for (const f of LEVELS) d[`${who}_${f}`] = { frames: framesOf(who, { wx, fill: f }), pal: CL_PAL };
  for (const f of LEVELS) d[`man_${f}`] = { frames: framesOf("man", { wx, fill: f }), pal: CL_PAL };
  for (const who of ["teen", "captain", "puller", "drummer", "daughter"]) d[who] = { frames: framesOf(who, { wx }), pal: CL_PAL };
  d.father = { frames: framesOf("father", { wx }), pal: CL_PAL };
  d.fatherHeld = { frames: framesOf("father", { wx, toddler: "held" }), pal: CL_PAL };
  for (const k of ["reach", "got"]) d[`father_${k}`] = { frames: framesOf("father", { wx, toddler: k }), pal: CL_PAL };
  d.fatherAst = { frames: framesOf("father", { wx, toddler: "ast" }), pal: CL_PAL };
  return d;
};
// the dressing at dawn (indoors)
const DRESS_DEFS = {
  dad: { frames: framesOf("c1", { mask: "none", hatless: true, noBag: true, collar: "none" }), pal: CL_PAL },
  dadSuit: { frames: framesOf("c1", { mask: "none", hatless: true, noBag: true, crooked: true }), pal: CL_PAL },
  son: { frames: framesOf("s2", { mask: "none", straw: false }), pal: CL_PAL },
  sonStraw: { frames: framesOf("s2", { mask: "none" }), pal: CL_PAL },
};
const DEFS = { mild: defsFor("mild"), cold: defsFor("cold"), rain: defsFor("rain") };
const crowd = { mild: lazyArt(DEFS.mild), cold: lazyArt(DEFS.cold), rain: lazyArt(DEFS.rain) };
const dressing = lazyArt(DRESS_DEFS);
const ART = { ...THING_DEFS, ...DRESS_DEFS, ...Object.fromEntries(VARIANTS.flatMap((wx) => Object.entries(DEFS[wx]).map(([k, d]) => [`${k}-${wx}`, d]))) };

// ---- which scene, and what the weather changes
const SEQ = {
  small: ["costume-on-chair"], dawn: ["dressing"], morning: ["setting-out", "sweets", "pulled-in"],
  afternoon: ["sweets", "pulled-in", "rest"], dusk: ["counting"], night: ["costume-on-chair"],
};
const slotOf = (ctx) => (ctx.phase === "night" ? (ctx.rising ? "small" : "night") : ctx.phase in SEQ ? ctx.phase : "morning");
const sceneOf = (ctx) => SEQ[slotOf(ctx)];
// the n-th sequence of the date in this part of the day (from 0)
const pickScene = (ctx, n) => {
  const list = sceneOf(ctx);
  return slotOf(ctx) === "morning" ? (n ? list[1 + ((n - 1) % 2)] : list[0]) : list[n % list.length];
};
function planOf(ctx) {
  const f = ctx.family, t = ctx.temperature;
  const storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, snow = f === "snow";
  const wind = !rain && (windOf(ctx) >= 2 || /windy/.test(ctx.condition || ""));
  const cold = snow || (t != null ? t < 8 : ["freezing", "cold"].includes(ctx.band)), hot = t != null ? t >= 28 : ctx.band === "hot";
  return { storm, rain, snow, wind, cold, hot, fog: f === "fog", wx: rain ? "rain" : cold ? "cold" : "mild", after: slotOf(ctx) !== "small", phase: slotOf(ctx) };
}
// the locos' bags: full at setting-out, flatter with every sweets of the date,
// half full at the start of the afternoon, empty from dusk
const bagOf = (phase, thrown) => (phase === "morning" ? Math.max(0, 2 - thrown) : phase === "afternoon" ? Math.max(0, 1 - thrown) : phase === "dawn" ? 2 : 0);
const fillOf = (thrown) => Math.min(2, thrown);

// ---- the stage: one wide card (or the bottom of the screen)
const SET_H = 136, DEPTH = 44, FULL = 260, LEAST = 180, NARROW = 120;
const castOf = (W, card) => (!card ? "bottom" : W >= FULL ? "full" : W >= LEAST ? "mid" : "narrow");
const roomOfCard = (c) => (c.room != null ? c.room : c.top - KEEP.y);
function chooseCard(run, last) {
  const own = ownCard(run), min = innerWidth >= 600 ? NARROW : LEAST;
  const fit = DECOR.forPass(run.owner).filter((c) => c.el !== own && c.r - c.l >= min && c.top > 0 && c.top < innerHeight * 0.94 && roomOfCard(c) >= 104);
  const score = (c) => (c.r - c.l >= FULL ? 2000 : c.r - c.l >= LEAST ? 1000 : 0) + Math.min(SET_H, roomOfCard(c)) * 3 + (c.el === last ? 40 : 0) + Math.min(420, c.r - c.l);
  return fit.sort((a, b) => score(b) - score(a))[0] || null;
}
const box = (x, y, w, h, style) => `<div style="position:absolute;left:${Math.round(x)}px;bottom:${Math.round(y)}px;width:${Math.round(w)}px;height:${Math.round(h)}px;box-sizing:border-box;${style}"></div>`;
const svg = (W, body) => `<svg width="${W}" height="${SET_H}" viewBox="0 ${-SET_H} ${W} ${SET_H}" style="position:absolute;left:0;bottom:0;overflow:visible" shape-rendering="crispEdges">${body}</svg>`;
// (solid: a card's own text never reads through a house, a window or the street)
const WARM = [["#e8bd7a", "#b57a2c"], ["#e0a298", "#b05c56"], ["#cc9078", "#8c4a32"]]; // ochre, rose, rust
function streetHtml(W, D) {
  let b = "";
  // the cobbles: the street runs back from the card's edge
  b += `<rect x="0" y="${-DEPTH - 2}" width="${W}" height="${DEPTH + 2}" fill="${D.snow ? "#eef2fa" : "#d8cec4"}"/>`;
  for (let r = 0; r < 5; r++) for (let x = (r % 2) * 9; x < W - 8; x += 18) b += `<rect x="${x + 1}" y="${-DEPTH + r * 9}" width="${Math.min(14, W - x - 2)}" height="7" rx="3" fill="none" stroke="${D.snow ? "#b9c5da" : "#a89a8e"}"/>`;
  if (D.arcade) {
    // under the arcade: a shaded wall with two doors (its front: arcade())
    b += `<rect x="0" y="${-DEPTH - 76}" width="${W}" height="76" fill="#94816f"/><rect x="0" y="${-DEPTH - 76}" width="${W}" height="16" fill="#7c6a5b"/><rect x="0" y="${-DEPTH - 3}" width="${W}" height="3" fill="#75645a"/>`;
    for (let x = 34; x < W - 30; x += 96) b += `<rect x="${x}" y="${-DEPTH - 42}" width="22" height="42" fill="#6a4a36" stroke="#54392a" stroke-width="2"/>`;
  } else for (let x = 46, k = 0; x < W; x += 66, k++) {
    // house fronts in ochre, rose and rust
    const h = 66 + [0, 8, 4][k % 3], w = Math.min(64, W - x), [c, e] = WARM[k % 3];
    b += `<rect x="${x}" y="${-DEPTH - h}" width="${w + (x + 66 < W ? 2 : 0)}" height="${h}" fill="${c}" stroke="${e}" stroke-width="2"/><rect x="${x - 1}" y="${-DEPTH - h - 4}" width="${w + 2}" height="5" fill="${e}"/>`;
    if (w > 50) b += `<rect x="${x + 10}" y="${-DEPTH - 30}" width="15" height="30" fill="#8b5d40" stroke="${e}"/><rect x="${x + 36}" y="${-DEPTH - h + 14}" width="15" height="17" fill="#8fa3bd" stroke="${e}" stroke-width="2"/>`;
  }
  if (D.church) {
    // a plain church front: gable, door, round window and the small cross
    b += `<path d="M2 ${-DEPTH}V${-DEPTH - 64}L24 ${-DEPTH - 80}L46 ${-DEPTH - 64}V${-DEPTH}Z" fill="#ecd3a4" stroke="#9a6a3a" stroke-width="2"/><path d="M15 ${-DEPTH}v-22q9 -12 18 0v22z" fill="#8b5d40"/><circle cx="24" cy="${-DEPTH - 50}" r="6" fill="#8fa3bd" stroke="#9a6a3a" stroke-width="2"/><path d="M23 ${-DEPTH - 92}h3v4h4v3h-4v6h-3v-6h-4v-3h4z" fill="#6b4a2a"/>`;
  } else if (!D.arcade) b += `<rect x="1" y="${-DEPTH - 62}" width="44" height="62" fill="${WARM[2][0]}" stroke="${WARM[2][1]}" stroke-width="2"/><rect x="0" y="${-DEPTH - 66}" width="46" height="5" fill="${WARM[2][1]}"/><rect x="14" y="${-DEPTH - 30}" width="15" height="30" fill="#8b5d40"/>`;
  if (D.fog) for (let x = 10; x < W; x += 70) b += `<ellipse cx="${x}" cy="${-DEPTH - 20}" rx="56" ry="18" fill="rgba(200,206,214,.35)"/>`;
  return svg(W, b);
}
// the arcade's front, before whoever stands under it: pillars at xs, an arch
// from each to the next
function arcade(X, xs) {
  const W = X.st.W, el = document.createElement("div"), y = -DEPTH, n = 4;
  let holes = "", caps = "";
  xs.slice(1).forEach((x1, i) => { const a = xs[i] + n, b = x1 - n, m = (a + b) / 2; holes += `M${a} ${y}V${y - 48}Q${a} ${y - 67} ${m} ${y - 67}Q${b} ${y - 67} ${b} ${y - 48}V${y}Z`; });
  for (const x of xs) caps += `<rect x="${x - n - 2}" y="${y - 50}" width="${2 * n + 4}" height="4" fill="#a8693c"/><rect x="${x - n - 2}" y="${y - 5}" width="${2 * n + 4}" height="5" fill="#a8693c"/>`;
  el.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${SET_H}px;transform:translate(${X.st.x0}px,${X.st.y - SET_H}px)`;
  el.innerHTML = svg(W, `<path fill-rule="evenodd" d="M0 ${y - 76}H${W}V${y}H0Z${holes}" fill="#e2b273" stroke="#8a5a30" stroke-width="2"/>${caps}<rect x="0" y="${y - 80}" width="${W}" height="6" fill="#a8693c"/>`);
  el.dataset.cl = "arcade";
  X.run.fx(free(X, el, true), [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
}
const paving = (W) => `<rect x="0" y="-17" width="${W}" height="17" fill="#b9ab98"/>` + Array.from({ length: Math.ceil(W / 28) }, (_, i) => `<path d="M${i * 28} -17v9h${Math.min(28, W - i * 28)}${i * 28 + 14 < W ? `M${i * 28 + 14} -8v8` : ""}" stroke="#8d7f70" stroke-width="2" fill="none"/>`).join("") + `<rect x="0" y="-18" width="${W}" height="2" fill="#7d6f60"/>`;
function doorwayHtml(W, D) {
  const x = Math.round(W * 0.5), h = Math.min(84, x - 2);
  return svg(W, `<rect x="${x - h}" y="-70" width="${2 * h}" height="70" fill="#e8bd7a" stroke="#a8692c" stroke-width="2"/><rect x="${x - 40}" y="-58" width="80" height="58" fill="#a48f7e"/><rect x="${x - h - 2}" y="-76" width="${2 * h + 4}" height="7" fill="#a85f45"/><rect x="${x - h + 2}" y="-11" width="${2 * h - 4}" height="11" fill="#b9ab98" stroke="#7d6f60" stroke-width="2"/>${D.pave ? paving(W) : ""}`
    + (D.snow ? `<rect x="${x - h - 2}" y="-79" width="${2 * h + 4}" height="4" fill="#eef3fb" stroke="#a9bcd8"/>` : ""));
}
function roomHtml(W, D) {
  const x = Math.round(W * 0.5), sky = D.dawn ? "#f9cda8" : "#34406a";
  return svg(W, `<rect x="${x - 110}" y="-78" width="34" height="32" fill="${sky}" stroke="#7a5a3a" stroke-width="3"/><path d="M${x - 93} -78v32M${x - 110} -62h34" stroke="#7a5a3a" stroke-width="2"/>${D.dawn ? "" : `<circle cx="${x - 101}" cy="-70" r="4" fill="#f4f0d8"/>`}<rect x="${Math.max(0, x - 124)}" y="-4" width="${Math.min(W, 248)}" height="4" fill="rgba(140,96,60,.8)"/>`);
}
const SETS = { street: streetHtml, door: doorwayHtml, room: roomHtml };
function makeStage(run, card, kind, D) {
  const W = card ? Math.round(card.r - card.l) : Math.min(innerWidth, 560);
  const st = { card, W, D, x0: card ? card.l : Math.round((innerWidth - W) / 2), y: card ? card.top - (card.cap ? 2 : 0) : innerHeight - 4, el: null, decor: null };
  const html = (w) => SETS[kind](w, D);
  if (card) {
    st.decor = run.decorate({
      id: "convite", zone: "top", inset: 0, sink: 0, h: SET_H, data: { D },
      pick: (cards) => cards.filter((c) => c.el === card.el),
      grow: (b) => fadeIn(b, 600), leave: (g) => fadeOut(g, 600),
      draw: (b) => { st.el = b.el; b.el.innerHTML = html(b.w); },
    });
  } else {
    const el = document.createElement("div");
    el.dataset.sfFixed = "";
    el.dataset.sfDecor = "convite";
    el.style.cssText = `position:absolute;left:${st.x0}px;top:${st.y - SET_H}px;width:${W}px;height:${SET_H}px`;
    el.innerHTML = html(W);
    run.stage.appendChild(el);
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
    st.el = el;
  }
  return st;
}

// ---- the people on the stage
const $ = async (p) => { const v = await p; if (v === false) throw STOP; return v; };
const wait = (X, ms) => $(X.C.wait(ms));
// a job run beside the script: a halt must not leave its rejection unheard
const heard = (p) => { p.catch(() => {}); return p; };
const FIRST = { name: "clown1" }; // the one the live self-test looks for
const NAME = { c1: FIRST.name, c2: "clown2", c3: "clown3", s1: "scarecrow1", s2: "scarecrow2" };
const sheetName = (X, a) => (LOCOS.includes(a.who) ? `${a.who}_${a.up ? "up" : ""}${a.bag}` : /^(kid1|kid2|grandma|man)$/.test(a.who) ? `${a.who}_${a.fill}` : a.who === "father" && a.held ? (a.held === "ast" ? "fatherAst" : a.held === "held" ? "fatherHeld" : `father_${a.held}`) : a.who);
const sheet = (X, a) => X.S[sheetName(X, a)];
function actor(X, who, o = {}) {
  const a0 = { who, bag: o.bag != null ? o.bag : X.bag, fill: o.fill != null ? o.fill : X.fill, up: o.up, held: o.held };
  const sp = o.sp || sheet(X, a0), a = X.C.actor(sp, NAME[who] || who, { speed: 60 });
  Object.assign(a, a0, { poses: POSE_LIST[o.list || who], pose: "stand", tick: 0, dance: null });
  a.el.sq.style.opacity = 0;
  mark(a);
  X.C.place(a, -999, X.st.y, 1);
  follow(X.run, a.el, () => { if (a.dance) { const p = a.dance[a.tick++ % a.dance.length]; show1(X, a, p); } }, 330);
  if (X.P.cold && !X.indoor) follow(X.run, a.el, () => { if (Math.random() < 0.16 && shown(a.el) && +getComputedStyle(a.el.sq).opacity > 0.9) puffBreath(X, a); }, 400);
  return a;
}
const show1 = (X, a, name, d = a.d) => { a.pose = name; a.el.dataset.pose = name; X.C.pose(a, Math.max(0, a.poses.indexOf(name)), d); };
const pose = (X, a, name, d = a.d) => { a.dance = null; show1(X, a, name, d); };
const dance = (a, frames) => { a.dance = frames; a.tick = 0; };
const resheet = (X, a, o) => { Object.assign(a, o); mark(a); X.C.swap(a, sheet(X, a)); };
// what a figure carries, readable on its element
const mark = (a) => Object.assign(a.el.dataset, { fill: a.fill, bag: a.bag, held: a.held || "", up: a.up ? "1" : "" });
const sx = (X, x) => X.st.x0 + x;
const front = (X) => X.st.y;
const back = (X) => X.st.y - DEPTH;
const place = (X, a, x, y = front(X), d = 1) => { X.C.place(a, sx(X, x), y, d); };
const fadeUp = (X, a, ms = 500) => { a.el.sq.style.opacity = 1; X.run.fx(a.el.sq, [{ opacity: 0 }, { opacity: 1 }], { duration: ms }); };
// walk (or dance) from where it stands to x at height y
async function go(X, a, x, y = a.y, o = {}) {
  const x1 = sx(X, x), dist = Math.hypot(x1 - a.x, y - a.y), ms = o.ms || (dist / (o.speed || 60)) * 1000, d = o.face || a.d;
  if (dist < 1) return true;
  const was = a.dance;
  dance(a, o.steps || ["w1", "w2"]);
  a.d = d;
  const from = X.C.at(a, a.x, a.y), to = X.C.at(a, x1, y);
  a.x = x1; a.y = y;
  await $(X.C.move(a.el, [from, to], ms));
  a.dance = was && o.keep ? was : null;
  if (!a.dance) show1(X, a, o.end || "stand", d);
  return true;
}
// Whoever walks on or off goes solid behind the card's edge: the figures (and
// what stands among them) are children of one layer that ends at the card's
// two sides, so nobody has to fade on the way.
function wings(run, st, C) {
  const el = document.createElement("div"), l = st.x0 - 6, r = st.x0 + st.W + 6, make = C.actor;
  el.dataset.clLayer = "";
  el.style.cssText = `position:absolute;left:0;top:0;width:0;height:0;clip-path:polygon(${l}px -4000px,${r}px -4000px,${r}px 8000px,${l}px 8000px)`;
  run.stage.appendChild(el);
  C.actor = (...o) => { const a = make(...o); el.appendChild(a.el); return a; };
  return el;
}
// in at a card's end, on foot
async function enter(X, a, from, x, y, o = {}) {
  if (o.delay) await wait(X, o.delay);
  const d = Math.sign(x - from) || 1;
  place(X, a, from, y, d);
  a.el.sq.style.opacity = 1;
  if (o.fade) X.run.fx(a.el.sq, [{ opacity: 0 }, { opacity: 1 }], { duration: o.fade }); // out of the fog
  return go(X, a, x, y, { face: d, ...o });
}
async function goOff(X, a, x, o = {}) {
  const x1 = sx(X, x);
  await go(X, a, x, a.y, { face: Math.sign(x1 - a.x) || 1, ...o });
  a.el.sq.style.opacity = 0;
  a.dance = null;
  return true;
}
// where a pixel of a figure is on the screen: x from the head's left column,
// y from the head's top
const spot = (a, x, y) => {
  const H = TALL[KIND[a.who]];
  return { x: a.x + (x - 4) * 2 * a.d, y: a.y - (H - y) * 2 };
};
// (among: it stands among the figures, in the order it is made)
function free(X, el, among) { el.dataset.cl = el.dataset.cl || "bit"; if (!X.st.card) el.dataset.sfFixed = ""; X.bits.add(el); (among ? X.layer : X.run.stage).appendChild(el); return el; }
// a small picture on the stage, its middle at p
function thing(X, sp, f, p, attrs, among) {
  const el = frameEl(sp, f, 0, 0, { attrs });
  el.sp = sp;
  el.style.transform = `translate(${Math.round(p.x - sp.w / 2)}px,${Math.round(p.y - sp.h / 2)}px)`;
  return free(X, el, among);
}
const unbit = (X, el) => { el.remove(); X.bits.delete(el); };
// one thing through the air from p to q (their middles), lift px over the line
async function arc(X, el, p, q, lift, ms, bend = 0) {
  // no higher than the set, so the sweets stay in the street's band
  const top = Math.max(KEEP.y + 10, X.st.y - SET_H + 6), mid = Math.min(p.y, q.y) - lift, up = Math.max(0, (p.y + q.y) / 2 - Math.max(top, mid));
  const kf = Array.from({ length: 9 }, (_, i) => {
    const t = i / 8, x = p.x + (q.x - p.x) * t + bend * 4 * t * (1 - t), y = p.y + (q.y - p.y) * t - up * 4 * t * (1 - t);
    return { transform: `translate(${Math.round(x - el.sp.w / 2)}px,${Math.round(Math.max(KEEP.y + 4, y) - el.sp.h / 2)}px)` };
  });
  el.style.transform = kf[8].transform;
  await $(X.C.move(el, kf, ms));
  return el;
}
const note = (X, x, y, sp = X.T.note, o = {}) => rise(X.run, X.run.stage, sp, x, y, { up: 22, ms: 1400, hold: 0.7, dx: 6, ...o });
function puffBreath(X, a) {
  const p = actorAt(a.el);
  if (!p || p.x < sx(X, 12) || p.x > sx(X, X.st.W - 12)) return;
  const el = document.createElement("div"), d = p.d, H = TALL[KIND[a.who]], x = p.x + d * 10 - 5, y = p.y - (H - 7) * 2 - 3;
  el.dataset.cl = "breath";
  el.style.cssText = "position:absolute;left:0;top:0;width:10px;height:6px;border-radius:4px;background:#f2f6fc;border:1px solid #8497b4;box-sizing:border-box;opacity:0";
  free(X, el);
  X.run.fx(el, [{ transform: `translate(${x}px,${y}px)`, opacity: 0 }, { opacity: 0.95, offset: 0.25 }, { transform: `translate(${x + d * (a.dance ? 44 : 9)}px,${y - 5}px)`, opacity: 0 }], { duration: 800, fill: "both" }).finished.then(() => unbit(X, el), () => unbit(X, el));
}
// the whole picture fades at once at the scene's end
async function curtain(X) {
  for (const a of X.C.actors) { a.dance = null; if (+a.el.sq.style.opacity !== 0) X.run.fx(a.el.sq, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }); }
  for (const el of X.bits) X.run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" });
  const b = X.st.decor ? boxesOf(X.st.decor)[0] : null, el = b ? b.el : X.st.el;
  if (el) X.run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" });
  return $(X.C.wait(640));
}

// ---- the parade's pieces
const LOOP = { c1: ["a1", "a2"], c2: ["b1", "b2"], c3: ["k1", "k2"], s1: ["f1", "f2"], s2: ["h1", "h2"] };
// in wind the cone hats are held on: one beat of the dance with a hand up
const loopOf = (X, who) => (X.P.wind && who[0] === "c" ? [LOOP[who][0], "hat", LOOP[who][1], "hat"] : LOOP[who]);
function wisps(X, a) {
  if (!X.P.wind) return;
  follow(X.run, a.el, () => {
    if (!shown(a.el) || +getComputedStyle(a.el.sq).opacity < 0.9) return;
    const p = actorAt(a.el);
    if (!p || p.x < sx(X, 12) || p.x > sx(X, X.st.W - 40)) return;
    const q = { x: p.x + 26, y: p.y - (a.who === "s2" ? 20 : 28) }, el = thing(X, X.T.straw, 0, q, 'data-cl="wisp"');
    X.run.fx(el, [{ transform: el.style.transform, opacity: 1 }, { transform: `translate(${q.x + 40}px,${q.y - 14}px)`, opacity: 0 }], { duration: 900, fill: "forwards" }).finished.then(() => unbit(X, el), () => unbit(X, el));
  }, 700);
}
function loco(X, who, o) {
  const a = actor(X, who, o);
  if (who[0] === "s") wisps(X, a);
  return a;
}
// the float and its people: the drummer behind it, two who pull, each with a
// hand on the shaft (one on a narrow card, none where it stands); x: the drummer
function floatGroup(X, parked = false) {
  const cart = X.C.actor(X.T.cart, "float", { speed: 60 });
  cart.el.sq.style.opacity = 0;
  X.C.place(cart, -999, back(X), 1);
  // (the drummer before the cart, so that his arm and beater are seen on the drum)
  const two = !parked && X.st.W >= LEAST, drummer = actor(X, "drummer"), p1 = parked ? null : actor(X, "puller"), p2 = two ? actor(X, "puller") : null;
  const F = [[drummer, 0], [cart, 70], ...(p1 ? [[p1, 102]] : []), ...(p2 ? [[p2, 140]] : [])];
  const base = (X.P.storm ? 4 : X.P.rain ? 2 : 0) + (two ? 0 : 6);
  let spoke = 0, rolling = false;
  follow(X.run, cart.el, () => { if (rolling) spoke ^= 1; X.C.pose(cart, base + spoke, 1); }, 240);
  if (p1) pose(X, p1, "haul"); if (p2) pose(X, p2, "haul");
  const put = (x) => F.forEach(([a, dx]) => { X.C.place(a, sx(X, x + dx), back(X), 1); a.el.sq.style.opacity = 1; });
  // all at one pace, so nobody lets go and they leave together
  const roll = async (to, speed) => {
    rolling = true;
    if (p1) dance(p1, ["haul", "haul2"]); if (p2) dance(p2, ["haul2", "haul"]); dance(drummer, ["beatW", "upW"]);
    const jobs = F.map(([a, dx]) => {
      const x1 = sx(X, to + dx), ms = (Math.abs(x1 - a.x) / speed) * 1000, from = X.C.at(a, a.x, a.y);
      a.x = x1;
      return X.C.move(a.el, [from, X.C.at(a, x1, a.y)], ms);
    });
    const ok = (await Promise.all(jobs)).every(Boolean);
    rolling = false;
    if (!ok) throw STOP;
    for (const [a] of F) { a.dance = null; a.el.sq.style.opacity = 0; }
  };
  const beats = (ms) => { let t = 0; follow(X.run, cart.el, () => { t += 450; const p = t < ms && actorAt(cart.el); // where it is now, on its way
    if (p && shown(cart.el) && +getComputedStyle(cart.el.sq).opacity > 0.4 && p.x > sx(X, 8) && p.x < sx(X, X.st.W - 24)) note(X, p.x - 10, p.y - 46, X.T.note, { dx: rolling ? 34 : 6 }); }, 450); };
  return { drummer, cart, p1, p2, F, put, roll, beats };
}
// the onlookers walk in from the far end, the one who goes furthest first
async function gather(X, list) {
  const W = X.st.W, order = [...list].sort((a, b) => a[1] - b[1]);
  return Promise.all(order.map(([a, x], i) => enter(X, a, W + 40, x, front(X), { delay: i * 420, speed: 110 }).then(() => pose(X, a, "stand", 1))));
}
// where the onlookers stand, by the cast
function crowdSpots(k, W) {
  if (k === "full") {
    const man = W - 92, dad = W >= 330, a = 30, b = man - (dad ? 100 : 46), n = Math.min(4, Math.floor((b - a) / 44) + 1);
    return [...["kid1", "grandma", "kid2", "teen"].slice(0, n).map((w, i) => [w, Math.round(a + ((b - a) * i) / Math.max(1, n - 1))]), ...(dad ? [["father", man - 40]] : []), ["man", man]];
  }
  if (k === "mid") return [["kid1", 26], ["grandma", Math.max(65, Math.round(W * 0.34))], ["man", W - 76]];
  if (k === "narrow") return [["kid1", 22], ["kid2", Math.max(70, W - 36)]];
  return [["kid1", Math.round(W * 0.1)], ["kid2", Math.round(W * 0.31)], ["grandma", Math.round(W * 0.52)], ["man", Math.round(W * 0.72)]];
}
const CATCH = { kid1: "bagUp", kid2: "bagUp", grandma: "apron", man: "umbUp" };
// (each thing is held out beside its holder, so nothing falls past a face)
const catchAt = (a) => (a.who === "man" ? (a.pose === "umbLow" ? spot(a, 16, 10) : spot(a, 19, 3)) : a.who === "grandma" ? spot(a, 13, 15) : spot(a, 15, 9));
// what comes down where: the x of every falling column, from the onlookers' places
const FALL = { kid1: 22, kid2: 22, grandma: 18, man: 30, father: -34 };
// each wanted place moved to the nearest one with no column in front of a
// face (gap) and no neighbour inside it (space)
function clearOf(wanted, cols, W, gap = 21, space = 44) {
  const put = [];
  for (const w of wanted) {
    let x = null;
    for (const [g, sp] of [[gap, space], [gap, 34], [gap - 2, 34], [0, 34]]) for (let d = 0; x == null && d < W; d++) for (const t of [w - d, w + d]) if (x == null && t >= 24 && t <= W - 24 && !cols.some((c) => Math.abs(c - t) < g) && !put.some((q) => Math.abs(q - t) < sp)) x = t;
    put.push(x == null ? w : x);
  }
  return put;
}
// where old sweets may lie: on the cobbles' edge, clear of everybody's feet
function guttersOf(list, busy, W) {
  const all = [];
  for (let x = 20; x <= W - 20; x++) if (!busy.some((b) => Math.abs(b - x) < 24) && !list.some(([n, at]) => x > at - (n === "father" ? 42 : 23) && x < at + 23) && !all.some((b) => x - b < 17)) all.push(x);
  return all.length > 3 ? [all[0], all[all.length >> 1], all[all.length - 1]] : all;
}
const gutters = (X, list, busy = []) => { if (X.worn) guttersOf(list, busy, X.st.W).forEach((x, i) => thing(X, X.T.sweet, i, { x: sx(X, x), y: front(X) - 5 }, 'data-cl="gutter"', true)); };
// one sweet lobbed from p over everybody's heads, straight down at q
function lob(X, el, p, q, drop, ms, bend) {
  // (under the keep-clear line, and never lower than the heads of the second row)
  const top = Math.max(KEEP.y + 7, Math.min(Math.max(KEEP.y + 7, X.st.y - SET_H + 6) + drop, X.st.y - 98)), N = 18;
  const kf = Array.from({ length: N + 1 }, (_, i) => {
    const t = i / N, u = Math.min(1, t / 0.8), e = u * u * (3 - 2 * u), // over the place before it drops below the heads
       y0 = p.y + (q.y - p.y) * t, h = 1 - Math.abs(2 * t - 1) ** 3.5;
    return { transform: `translate(${Math.round(p.x + (q.x - p.x) * e + bend * 5 * t * (1 - t) * (1 - e) - el.sp.w / 2)}px,${Math.round(y0 - Math.max(0, (p.y + q.y) / 2 - top) * h - el.sp.h / 2)}px)` };
  });
  el.style.transform = kf[N].transform;
  return $(X.C.move(el, kf, ms));
}
async function umbrellaTurn(X, man, to) {
  pose(X, man, "umbSide");
  await wait(X, 260);
  pose(X, man, to);
}
// the point his umbrella pours over when it is tipped
const rimOf = (man) => spot(man, 26, 6);
// the child goes round behind the others to him, and he tips it all into the bag
async function pourInto(X, man, kid) {
  const x = Math.min(X.st.W - 18, man.x - X.st.x0 + 72);
  await go(X, kid, kid.x - X.st.x0, back(X), { speed: 130 });
  await go(X, kid, x, back(X), { speed: 130, face: 1 });
  await go(X, kid, x, front(X), { speed: 130, face: -1, end: "bagUp" });
  await wait(X, 300);
  const jobs = [];
  for (let k = 0; k < 8; k++) {
    pose(X, man, k % 2 ? "umbPour2" : "umbPour");
    await wait(X, 120);
    const el = thing(X, X.T.sweet, k % 5, rimOf(man), 'data-cl="sweet" data-into="bag"');
    jobs.push(heard(arc(X, el, rimOf(man), spot(kid, 15, 10), 2, 420).then(() => unbit(X, el))));
    if (k === 3 || k === 6) resheet(X, man, { fill: k === 3 ? 1 : 0 });
    await wait(X, 130);
  }
  await Promise.all(jobs);
  resheet(X, kid, { fill: 2 });
  await wait(X, 500);
  pose(X, man, "umbUp");
  pose(X, kid, "stand", -1);
  await wait(X, 400);
}
// a handful leaves the hand at from: into the catchers' things or to the street
function handful(X, from, targets, o = {}) {
  const bend = X.P.wind ? 26 : 0;
  return Promise.all(targets.map(async (t, i) => {
    await wait(X, i * 110);
    const el = thing(X, X.T.sweet, i % 5, from, 'data-cl="sweet"');
    const q = t.a ? catchAt(t.a) : t.q;
    await lob(X, el, from, { x: q.x + (t.dx || 0), y: q.y }, ((i * 7) % 4) * 4, o.ms || 1300, bend);
    if (t.a) { unbit(X, el); if (t.a.who !== "father") X.caught.add(t.a); } else X.lying.push(el);
  }));
}

// ---- the scenes
async function settingOut(X) {
  const { st, P } = X, W = st.W, full = X.cast === "full";
  const float = floatGroup(X), cap = actor(X, "captain");
  const who = full ? ["c1", "s2", "c2", "s1", "c3"] : X.cast === "mid" ? ["c1", "s1", "c2"] : X.cast === "narrow" ? ["c1"] : ["c1", "s1", "c2"];
  // the float stands ready before the church, the captain ahead of it, the
  // locos waiting below on the street, out of one another's way
  const fx = Math.min(50, Math.max(W < LEAST ? 16 : 20, W - 250));
  float.put(fx);
  // ahead of the pullers, or where that is too narrow down on the street
  const ahead = fx + 180 <= W - 16, capX = ahead ? fx + 180 : W - 24, last = ahead ? W - 40 : W - 70;
  place(X, cap, capX, ahead ? back(X) : front(X), 1);
  for (const a of [cap]) fadeUp(X, a);
  const L = who.map((n, i) => {
    const a = loco(X, n);
    place(X, a, Math.round(26 + (i * (last - 26)) / Math.max(1, who.length - 1)), front(X), 1);
    fadeUp(X, a);
    return a;
  });
  await wait(X, 1600);
  pose(X, cap, "whistle", -1);
  note(X, cap.x - 16, cap.y - 44, X.T.mark, { up: 12, ms: 1100, dx: -8 });
  await wait(X, 900);
  note(X, cap.x - 16, cap.y - 44, X.T.mark, { up: 12, ms: 1100, dx: -8 });
  await wait(X, 700);
  float.beats(20000);
  dance(float.drummer, ["beat", "up"]);
  await wait(X, 800);
  // they shake themselves loose, each in his own way, and set off
  for (const a of L) { dance(a, loopOf(X, a.who)); await wait(X, 260); }
  await wait(X, 1800);
  const speed = Math.max(34, W / 9);
  const jobs = [heard(goOff(X, cap, W + 40, { speed, steps: ["w1", "w2"] })), heard(float.roll(W + 40, speed))];
  await wait(X, 900);
  jobs.push(...[...L].reverse().map((a) => goOff(X, a, W + 40, { speed: speed * 0.9, steps: loopOf(X, a.who) })));
  await Promise.all(jobs);
  return curtain(X);
}

async function sweets(X) {
  const { st, P, T } = X, W = st.W, kind = X.cast;
  const float = P.storm || kind === "narrow" ? null : floatGroup(X);
  // in a storm the float stands at the far end under its tarpaulin, where there is room for it beside them
  const parked = P.storm && (kind === "full" || kind === "bottom");
  const names = P.storm && kind === "full" ? ["c1", "s1", "c2"] : kind === "full" ? ["c1", "s2", "s1", "c3", "c2"] : kind === "mid" ? ["c1", "s1", "c2"] : kind === "narrow" ? ["c1"] : ["c1", "s1", "c2"];
  // in a storm they stand under the arches beside the float
  const x1s = parked ? W - 205 : W - 40;
  const places = crowdSpots(kind, W), xOf = Object.fromEntries(places), stand = xOf.man + 62;
  const ground = [...(P.storm ? [] : ["kid1", "kid2"].filter((n) => xOf[n]).map((n) => xOf[n] + 25)), ...(xOf.grandma ? [xOf.grandma + 31] : [])];
  const spots = clearOf(names.map((_, i) => (names.length === 1 ? Math.round(W / 2) : Math.round(28 + (i * (x1s - 28)) / (names.length - 1)))), [...places.filter(([n]) => FALL[n] && !(P.storm && n[0] === "k")).map(([n, x]) => x + FALL[n] + (P.wind ? 6 : 0)), ...ground, ...(P.storm && names.length > 1 ? [78] : [])], parked ? W - 172 : W); // (78: where the darting child holds its bag)
  gutters(X, places, [...ground, ...(xOf.man ? [stand] : [])]);
  // (in a storm the children run up behind the others, so they are made first)
  if (P.storm) places.sort(([a], [b]) => (b[0] === "k") - (a[0] === "k"));
  // under the arches, in the order of what stands before what: the locos, the
  // covered float, the pillars, then the onlookers out in the street
  const L = P.storm ? names.map((n) => loco(X, n)) : [];
  const cover = parked ? floatGroup(X, true) : null;
  if (P.storm) arcade(X, [5, ...spots.slice(1).map((x, i) => Math.round((x + spots[i]) / 2)), ...(parked ? [W - 168] : []), W - 5]);
  const crowdList = places.map(([n, x]) => [actor(X, n), x]);
  const by = (n) => (crowdList.find(([a]) => a.who === n) || [])[0];
  if (P.fog && float) { float.beats(3000); note(X, sx(X, 10), back(X) - 44); }
  // the float first, the crowd from the other end
  const jobs = [];
  if (float) {
    if (P.fog) await wait(X, 1400);
    float.put(-180);
    float.beats(8000);
    jobs.push(heard(float.roll(W + 40, Math.max(96, (W + 220) / 6))));
  }
  if (cover) { cover.put(W - 150); for (const [a] of cover.F) fadeUp(X, a, 600); }
  const came = heard(gather(X, crowdList));
  await wait(X, float ? 2700 : 300);
  if (!P.storm) L.push(...names.map((n) => loco(X, n)));
  const walked = Promise.all([...L.keys()].reverse().map((i, k) => enter(X, L[i], -40, spots[i], back(X), { delay: k * 600, speed: 80, steps: loopOf(X, names[i]), fade: P.fog ? 1600 : 0, end: "stand" }).then(() => dance(L[i], loopOf(X, names[i])))));
  await Promise.all([came, walked]);
  await Promise.all(jobs);
  // beat 2: the crowd holds out what it brought
  const catchers = crowdList.map(([a]) => a).filter((a) => CATCH[a.who] && !(P.storm && a.who[0] === "k"));
  for (const a of catchers) {
    if (a.who === "man") await umbrellaTurn(X, a, "umbUp"); else pose(X, a, CATCH[a.who]);
    await wait(X, 220);
  }
  if (P.wind) await Promise.all(crowdList.map(([a, x]) => go(X, a, x + 6, front(X), { speed: 24, face: 1, end: a.pose, steps: [a.pose] })));
  await wait(X, 700);
  const kids = [by("kid1"), by("kid2")].filter(Boolean);
  // beat 3: the first clown digs into his bag and flings a handful
  const first = L[0];
  pose(X, first, "dig", 1);
  await wait(X, 550);
  pose(X, first, "fling", 1);
  const hand = spot(first, 15, -2);
  // (on the cobbles at the children's own feet, and one between the others)
  const street = ground.map((x) => ({ q: { x: sx(X, x), y: front(X) - 5 } }));
  const targets = [...catchers.flatMap((a) => [{ a, dx: -3 }, { a, dx: 4 }]), ...street];
  const flight = heard(handful(X, hand, targets, { ms: 1400 }));
  // in a storm the children dart up under the arches for them
  const darts = P.storm ? [(async () => {
    await flight;
    for (const a of kids) {
      const x = a.x - st.x0;
      await go(X, a, spots[0] + 28, back(X) + 6, { speed: 130, end: "bagUp", face: 1 });
      pose(X, first, "fling", 1);
      await handful(X, hand, [{ a, dx: 0 }], { ms: 900 });
      dance(first, loopOf(X, first.who));
      resheet(X, a, { fill: Math.min(2, a.fill + 1) });
      await go(X, a, x, front(X), { speed: 110, end: "stand", face: 1 });
    }
  })()].map(heard) : [];
  await wait(X, 500);
  resheet(X, first, { bag: Math.max(0, first.bag - 1) });
  await wait(X, 300);
  dance(first, loopOf(X, first.who));
  await flight;
  // beat 4: into bags, apron, umbrella and onto the cobbles
  for (const a of X.caught) resheet(X, a, { fill: Math.min(2, a.fill + 1) });
  await Promise.all([...darts, ...(P.storm ? [] : kids.slice(0, 2).map(async (a, i) => {
    const el = X.lying[i];
    if (!el) return;
    pose(X, a, "bag", 1); // (the bag goes over to the other hand in sight)
    await wait(X, 260);
    pose(X, a, "crouch", 1);
    await wait(X, 1100);
    unbit(X, el);
    X.lying[i] = null;
    resheet(X, a, { fill: Math.min(2, a.fill + 1) });
    await wait(X, 900);
    pose(X, a, "bag", 1);
    await wait(X, 260);
    pose(X, a, "bagUp", 1);
  }))]);
  await wait(X, 900);
  // beat 5: high and short, straight into the toddler's cupped hands
  const dad = by("father"), scare = L[names.indexOf("s1")];
  if (dad && scare) {
    const cup = spot(dad, -13, 13);
    resheet(X, dad, { held: "reach" });
    // (in a storm they throw from where they dance, under the arches)
    if (!P.storm) await go(X, scare, Math.max(28, dad.x - st.x0 - 60), back(X), { speed: 60, steps: loopOf(X, "s1") });
    pose(X, scare, "dig", 1);
    await wait(X, 450);
    pose(X, scare, "fling", 1);
    await handful(X, spot(scare, 15, -2), [{ q: cup, dx: -2 }, { q: cup, dx: 0 }, { q: cup, dx: 2 }], { ms: 1100 });
    const got = X.lying.splice(-3);
    resheet(X, dad, { held: "got" });
    got.forEach((el) => unbit(X, el));
    await wait(X, 600);
    resheet(X, dad, { held: "ast" });
    dance(scare, loopOf(X, "s1"));
    await wait(X, 2400);
  }
  // beat 6: the second clown looks into the umbrella, tips his hat, adds one
  const man = by("man"), second = L[names.indexOf("c2")];
  if (man && second && !P.storm) {
    await go(X, second, Math.min(W - 6, stand), back(X), { speed: 70, steps: loopOf(X, "c2") });
    await go(X, second, Math.min(W - 6, stand), front(X), { speed: 60, face: -1 });
    // the man lowers the bowl for him, and he bends and looks in
    pose(X, man, "umbLow");
    await wait(X, 350);
    pose(X, second, "peer", -1);
    await wait(X, 1500);
    pose(X, second, "tip", -1);
    await wait(X, 1300);
    pose(X, second, "pinch", -1);
    const pinch = spot(second, 15, 10), one = thing(X, T.sweet, 2, pinch, 'data-cl="sweet"');
    await wait(X, 800);
    await arc(X, one, pinch, catchAt(man), 12, 600);
    unbit(X, one);
    resheet(X, man, { fill: 2 });
    await wait(X, 900);
    pose(X, man, "umbUp");
    await go(X, second, Math.min(W - 6, stand), back(X), { speed: 60, face: 1 });
  }
  if (!man && kind !== "narrow") await wait(X, 1500);
  // what is left on the street is gathered, but a few stay in the gutters
  for (const [i, el] of X.lying.filter(Boolean).entries()) if (i > 0) X.run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, delay: 900, fill: "forwards" });
  // and they dance on down the street
  await Promise.all([...L].sort((a, b) => b.x - a.x).map((a, i) => wait(X, i * 320).then(() => goOff(X, a, W + 40, { speed: 75, steps: loopOf(X, a.who) }))));
  // in the rain the umbrella is wanted again: what it caught goes into a child's bag first
  if (man && P.rain) {
    const kid = by("kid2") || by("kid1");
    if (kid) await pourInto(X, man, kid);
    await umbrellaTurn(X, man, "umbDown");
  }
  await wait(X, 500);
  return curtain(X);
}

async function pulledIn(X) {
  const { st, P } = X, W = st.W, full = X.cast === "full";
  const gx = Math.round(W * (full ? 0.2 : 0.18)), tx = Math.round(W * (full ? 0.56 : 0.6));
  const narrow = X.cast === "narrow"; // room for one loco at a time
  const pal2 = full && tx - 38 > gx + 40 ? tx - 38 : 0; // where there is room, a second friend on her other side
  gutters(X, [...(pal2 ? [["kid1", pal2]] : []), ["grandma", gx], ["teen", tx], ["teen", tx + 14], ["kid2", Math.min(W - 18, tx + 36)]], [tx + 56]);
  // (the locos first: they dance in the street behind the onlookers)
  const clown = loco(X, "c1"), scare = loco(X, "s1");
  const grandma = actor(X, "grandma"), teen = actor(X, "teen"), friend = actor(X, "kid2"), other = pal2 ? actor(X, "kid1") : null;
  const came = gather(X, [[grandma, gx], ...(other ? [[other, pal2]] : []), [teen, tx], [friend, Math.min(W - 18, tx + 36)]]);
  const cx = tx - 32, sxx = gx + 10;
  const scarecrowIn = (delay) => enter(X, scare, -40, 34, back(X), { delay, speed: 60, steps: loopOf(X, "s1") }).then(() => dance(scare, loopOf(X, "s1")));
  await Promise.all([came, enter(X, clown, -40, cx, back(X), { speed: 80, steps: loopOf(X, "c1") }).then(() => dance(clown, loopOf(X, "c1"))),
    narrow ? null : scarecrowIn(500)]);
  // he holds out both hands; she shakes her head; her friends push
  pose(X, clown, "offer", 1);
  await wait(X, 900);
  for (let k = 0; k < 4; k++) { pose(X, teen, k % 2 ? "no1" : "no2"); await wait(X, 380); }
  pose(X, teen, "stand");
  pose(X, friend, "push", 1);
  if (other) pose(X, other, "push", -1);
  await wait(X, 700);
  await go(X, teen, tx + 14, back(X), { speed: 60 });
  pose(X, friend, "stand");
  if (other) pose(X, other, "stand", -1);
  // four bars, both the same way, then the other
  const bars = async (loco1, her, a, b, step, herSteps) => {
    dance(loco1, LOOP[loco1.who]); dance(her, herSteps);
    for (let k = 0; k < 4; k++) {
      const s = k % 2 ? -step : step;
      await Promise.all([go(X, loco1, a + s, back(X), { ms: 900, steps: LOOP[loco1.who], keep: true }), go(X, her, b + s, back(X), { ms: 900, steps: herSteps, keep: true })]);
    }
    pose(X, loco1, "bow", 1);
    await wait(X, 900);
    pose(X, loco1, "stand", 1);
    pose(X, her, "stand");
  };
  await bars(clown, teen, cx, tx + 14, 10, ["d1", "d2"]);
  await go(X, teen, tx, front(X), { speed: 60 });
  if (narrow) { await goOff(X, clown, W + 40, { speed: 80, steps: loopOf(X, "c1") }); await scarecrowIn(0); }
  else { await go(X, clown, Math.min(W - 24, tx + 70), back(X), { speed: 80, steps: loopOf(X, "c1"), keep: false }); dance(clown, loopOf(X, "c1")); }
  // the scarecrow and the grandmother, who needs no pushing
  await go(X, scare, Math.max(34, sxx - 22), back(X), { speed: 60, steps: loopOf(X, "s1") });
  pose(X, scare, "offer", 1);
  await wait(X, 600);
  await go(X, grandma, Math.max(48, sxx - 22) + 46, back(X), { speed: 60 });
  await bars(scare, grandma, Math.max(48, sxx - 22), Math.max(48, sxx - 22) + 46, 14, ["d1", "d2"]);
  await go(X, grandma, gx, front(X), { speed: 60 });
  await Promise.all([narrow ? null : goOff(X, clown, W + 40, { speed: 80, steps: loopOf(X, "c1") }), wait(X, 500).then(() => goOff(X, scare, W + 40, { speed: 80, steps: loopOf(X, "s1") }))]);
  return curtain(X);
}

// who sits where, with the hats' places
function restSpots(W) {
  const mid = Math.round(W / 2), child = Math.max(22, mid - 92), clown = Math.max(54, mid - 30);
  const scare = Math.max(clown + 44, Math.min(clown + 60, W - 48)), straw = Math.min(W - 14, scare + 36);
  return { child, clown, scare, straw, cone: clown - child >= 50 ? clown - 30 : straw };
}
async function rest(X) {
  const { st, P, T } = X, W = st.W;
  // the hats on the step beside them: each by its owner, or on a narrow card one upon the other
  const at = restSpots(W), hat = (sp, x, y) => X.run.fx(thing(X, sp, 0, { x: sx(X, x), y: front(X) - y - sp.h / 2 }, 'data-cl="hat"', true), [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
  hat(T.strawHat, at.straw, 9); hat(T.cone, at.cone, at.cone === at.straw ? 15 : 9);
  const clown = actor(X, "c1", { up: true }), scare = actor(X, "s1", { up: true }), child = actor(X, "kid1", { fill: X.fill });
  place(X, clown, at.clown, front(X), 1);
  place(X, scare, at.scare, front(X), 1);
  place(X, child, at.child, front(X), at.child < 30 ? -1 : 1);
  pose(X, clown, "jugLow"); pose(X, scare, "cup"); pose(X, child, "lookUp");
  for (const a of [clown, scare, child]) fadeUp(X, a);
  const jugAt = () => spot(clown, 14, 8), jugDown = () => spot(clown, 16, 18), jug = thing(X, T.jug, 0, jugDown(), 'data-cl="jug"'), cup = thing(X, T.cupT, 0, spot(scare, -5, 10), 'data-cl="cup"');
  for (const el of [jug, cup]) X.run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
  const put = (el, p, deg = 0) => { el.style.transform = `translate(${Math.round(p.x - el.sp.w / 2)}px,${Math.round(p.y - el.sp.h / 2)}px) rotate(${deg}deg)`; };
  const carry = async (el, p) => { const from = { transform: el.style.transform }; put(el, p); await $(X.C.move(el, [from, { transform: el.style.transform }], 300)); };
  // (the jug stays tilted until the last drop has landed)
  const pour = async (from, to, n) => { const jobs = []; for (let k = 0; k < n; k++) { const d = thing(X, T.drop, 0, from, 'data-cl="water"'); jobs.push(heard(arc(X, d, from, to, 2, 420).then(() => unbit(X, d)))); await wait(X, 170); } await Promise.all(jobs); };
  await wait(X, 1200);
  const gaze = follow(X.run, child.el, (() => { let k = 0; return () => { if (++k % 2 === 0) pose(X, child, child.pose === "lookUp" ? "lookDn" : "lookUp"); }; })(), 800);
  gaze.catch(() => {});
  // water from the jug into his friend's cup; then it stands on the step again
  pose(X, clown, "jug");
  await carry(jug, jugAt());
  put(jug, jugAt(), 55);
  await pour({ x: jugAt().x + 8, y: jugAt().y + 2 }, spot(scare, -4, 9), 8);
  put(jug, jugAt());
  pose(X, clown, "jugLow");
  await carry(jug, jugDown());
  pose(X, scare, "drink"); put(cup, spot(scare, -2, 8), -35);
  await wait(X, 1400);
  // the cup goes down on the step, and he pulls straw out of his collar
  pose(X, scare, "cup"); put(cup, spot(scare, -5, 10));
  await wait(X, 300);
  unbit(X, cup);
  pose(X, scare, "scratch");
  await wait(X, 600);
  pose(X, scare, "pull");
  const straw = thing(X, T.straw, 0, spot(scare, -8, 8), 'data-cl="straw"');
  await wait(X, 1200);
  await arc(X, straw, spot(scare, -8, 8), { x: scare.x - 20, y: front(X) - 4 }, 4, 700);
  for (let k = 0; k < 6; k++) { pose(X, scare, k % 2 ? "sit" : "scratch"); await wait(X, 300); }
  if (P.hot) {
    // hot: his friend pours it down the scarecrow's collar
    pose(X, clown, "pourOver"); await carry(jug, spot(clown, 15, 6)); put(jug, spot(clown, 15, 6), 70);
    await pour(spot(clown, 18, 7), spot(scare, 0, 11), 10);
    pose(X, scare, "wet");
    await wait(X, 1300);
    put(jug, spot(clown, 15, 6)); pose(X, clown, "jugLow"); await carry(jug, jugDown());
    pose(X, scare, "sit");
  }
  await wait(X, 1500);
  return curtain(X);
}

async function counting(X) {
  const { st, T } = X, W = st.W, full = X.cast === "full", mid = Math.round(W * (full ? 0.52 : 0.5));
  // the grown-ups in the second row, on the paving behind the children
  const small = X.cast === "narrow", row2 = front(X) - 14;
  const gran = small ? null : actor(X, "grandma", { fill: 2 }), man = actor(X, "man", { fill: 2 });
  const dad = full ? actor(X, "father", { held: "held" }) : null, k1 = actor(X, "kid1", { fill: 2 }), k2 = actor(X, "kid2", { fill: 2 });
  const granX = Math.max(18, mid - (full ? 100 : 88));
  place(X, k1, mid - 56, front(X), 1);
  place(X, k2, mid + 56, front(X), -1);
  if (gran) place(X, gran, granX, row2, 1);
  place(X, man, Math.min(W - 20, mid + (full ? 110 : 92)), row2, -1);
  if (dad) { place(X, dad, 44, front(X), 1); pose(X, dad, "stand"); }
  const all = [gran, man, dad, k1, k2].filter(Boolean);
  all.forEach((a) => fadeUp(X, a));
  pose(X, k1, "bag"); pose(X, k2, "bag"); pose(X, man, "umbUp");
  await wait(X, 1200);
  const heap = [0, 0, 0, 0, 0];
  const pileAt = (c) => ({ x: sx(X, mid + (c - 2) * 15 + [0, -3, 3, -1, 2][heap[c] % 5]), y: front(X) - 4 - heap[c] * 3 });
  const sort = async (from, c, lift = 14) => {
    const el = thing(X, T.sweet, c, from, `data-cl="sweet" data-pile="${c}"`);
    const q = pileAt(c);
    heap[c]++;
    await arc(X, el, from, q, lift, 550);
  };
  // the children tip their bags out between them
  for (const [a, n] of [[k1, 0], [k2, 1]]) {
    pose(X, a, "tipBag", n ? 1 : -1); // (its mouth to the heap)
    await wait(X, 300);
    for (let i = 0; i < 5; i++) { sort(spot(a, -11, 14), (i + n * 2) % 5).catch(() => {}); await wait(X, 220); }
    resheet(X, a, { fill: 0 });
    await wait(X, 500);
    pose(X, a, "crouch", n ? -1 : 1);
  }
  // the grandmother comes round behind them and empties her apron pocket over it
  if (gran) {
    await go(X, gran, mid - 24, row2, { speed: 60, face: 1 });
    // (a hand into the pocket, and out over the piles, twice)
    for (let i = 0; i < 4; i++) {
      if (i % 2 === 0) { pose(X, gran, "delve", -1); await wait(X, 600); pose(X, gran, "empty", -1); await wait(X, 200); }
      heard(sort(spot(gran, -5, 17), (i + 1) % 5, 1));
      await wait(X, 260);
    }
    await wait(X, 600);
    pose(X, gran, "stand");
    await go(X, gran, granX, row2, { speed: 60, face: -1 });
    pose(X, gran, "stand", 1);
  }
  // the man shakes his umbrella out over it, in his hand all the way
  await go(X, man, Math.min(W - 20, mid + 72), row2, { speed: 40, face: -1, steps: ["umbW1", "umbW2"], end: "umbUp" });
  const falling = [];
  for (let k = 0; k < 8; k++) {
    pose(X, man, k % 2 ? "umbPour2" : "umbPour", -1);
    await wait(X, 120);
    falling.push(heard(sort(rimOf(man), k % 5, 1)));
    if (k === 3 || k === 7) resheet(X, man, { fill: k === 3 ? 1 : 0 });
    await wait(X, 180);
  }
  await Promise.all(falling); // (level again only when the last one lies)
  pose(X, man, "umbUp", -1);
  for (let k = 0; k < 6; k++) { pose(X, k1, k % 2 ? "crouch" : "sort", 1); pose(X, k2, k % 2 ? "sort" : "crouch", -1); await wait(X, 500); }
  await wait(X, 900);
  return curtain(X);
}

async function dressingScene(X) {
  const { st } = X, W = st.W, mid = Math.round(W / 2), S = dressing();
  X.indoor = true;
  const part = (who, sp, list) => actor(X, who, { sp, list });
  const dad = part("c1", S.dad, "c1"), girl = actor(X, "daughter"), son = part("s2", S.son, "s2"), gran = actor(X, "grandma", { fill: 0 });
  const narrow = W < FULL;
  place(X, girl, mid - (narrow ? 70 : 100), front(X), 1);
  place(X, dad, mid - (narrow ? 26 : 40), front(X), 1);
  place(X, son, mid + (narrow ? 20 : 28), front(X), 1);
  place(X, gran, mid + (narrow ? 72 : 90), front(X), -1);
  pose(X, dad, "suit0");
  for (const a of [girl, dad, son, gran]) fadeUp(X, a);
  await wait(X, 1300);
  pose(X, dad, "suit1");
  await wait(X, 1200);
  pose(X, dad, "stand");
  await wait(X, 600);
  await go(X, girl, dad.x - st.x0 - 30, front(X), { face: 1, end: "button" });
  await wait(X, 900);
  X.C.swap(dad, S.dadSuit);
  await wait(X, 900);
  pose(X, girl, "stand");
  // straw pushed into the small scarecrow's cuffs
  await go(X, gran, son.x - st.x0 + 42, front(X), { face: -1 });
  pose(X, son, "cuff", -1);
  pose(X, gran, "bend", 1); // (her reach is to the left, to him)
  const straw = thing(X, X.T.stalks, 0, spot(gran, -9, 14), 'data-cl="straw"');
  await arc(X, straw, spot(gran, -9, 14), spot(son, -7, 10), 2, 500);
  await wait(X, 400);
  pose(X, son, "stand"); X.C.swap(son, S.sonStraw); pose(X, son, "cuff", -1);
  unbit(X, straw);
  await wait(X, 900);
  pose(X, son, "stand", 1);
  // a handful from his bag: one into her apron pocket, the rest back
  pose(X, gran, "bend", 1);
  await wait(X, 600);
  for (const [p, ms] of [["bend3", 600], ["palm", 1100], ["pick", 700], ["pocket", 900], ["bend2", 700], ["bend", 500]]) { pose(X, gran, p, 1); await wait(X, ms); }
  pose(X, gran, "stand", -1);
  await wait(X, 900);
  return curtain(X);
}

async function chairScene(X) {
  const { st, T, P } = X, W = st.W, mid = Math.round(W / 2);
  const chair = thing(X, T.chair, P.after ? 1 : 0, { x: sx(X, mid), y: front(X) - T.chair.h / 2 }, 'data-cl="chair"', true);
  X.run.fx(chair, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
  const d = X.C.actor(T.dog, "dog", { speed: 38 });
  d.el.sq.style.opacity = 0;
  let mode = "w", k = 0;
  X.C.place(d, sx(X, W), front(X), 1);
  follow(X.run, d.el, () => X.C.pose(d, mode === "w" ? (k ^= 1) : mode === "sniff" ? 2 : mode === "up" ? 3 : 4, 1), 220);
  const walk = async (x, speed = 38) => { const x1 = sx(X, x), from = X.C.at(d, d.x, d.y), ms = (Math.abs(x1 - d.x) / speed) * 1000; d.x = x1; mode = "w"; await $(X.C.move(d.el, [from, X.C.at(d, x1, d.y)], ms)); };
  await wait(X, 900);
  X.C.place(d, sx(X, W + 24), front(X), 1);
  d.el.sq.style.opacity = 1;
  // in, to the bag, and up at the mask
  await walk(mid + 66, 60);
  mode = "sniff";
  await wait(X, 1600);
  mode = "up";
  await wait(X, 1800);
  await walk(mid - 6);
  mode = "lie";
  await wait(X, 2600);
  return curtain(X);
}

const SCENES = { "costume-on-chair": chairScene, dressing: dressingScene, "setting-out": settingOut, sweets, "pulled-in": pulledIn, rest, counting };
const SETTING = { "costume-on-chair": "room", dressing: "room", "setting-out": "street", sweets: "street", "pulled-in": "street", rest: "door", counting: "door" };

// ---- one sequence: one scene
async function show(run, ctx) {
  if (!(await run.settle(1500))) return;
  const P = planOf(ctx), R = diaryOf(run, "convite", { n: {}, thrown: 0 });
  const n = R.n[P.phase] || 0, scene = pickScene(ctx, n);
  R.n[P.phase] = n + 1;
  const thrown = R.thrown;
  if (scene === "sweets") R.thrown++;
  const card = chooseCard(run, R.card);
  if (card) R.card = card.el;
  const kind = SETTING[scene];
  const st = makeStage(run, card, kind, { snow: P.snow, church: scene === "setting-out" || (scene === "sweets" && !P.storm), arcade: scene === "sweets" && P.storm, fog: P.fog && kind === "street", dawn: scene === "dressing", pave: scene === "counting" });
  run.stage.dataset.clScene = scene;
  run.stage.dataset.clWx = P.wx;
  const L = { c: card, x0: st.x0 + 14, x1: st.x0 + st.W - 14, y: st.y };
  const bits = new Set();
  let layer = null;
  try {
    await castPass(run, { side: 1, legs: card ? [L] : null, stand: 0 }, async (C) => {
      layer = wings(run, st, C);
      const X = { run, ctx, P, C, st, layer, bits, T: things(), S: crowd[P.wx](), cast: castOf(st.W, card), bag: bagOf(P.phase, thrown), fill: fillOf(thrown), lying: [], caught: new Set(), worn: thrown > 0 || P.phase === "afternoon" }; // worn: a few sweets from earlier lie in the gutters
      await SCENES[scene](X);
    });
  } finally {
    if (st.decor) DECOR.retire(st.decor);
    else if (st.el) st.el.remove();
    for (const el of bits) el.remove();
    if (layer) layer.remove();
  }
  await run.sleep(1200);
}

defineSeason({
  id: "convite-de-locos-mx",
  name: "Convite de Locos",
  aka: ["Desfile de los Locos"],
  since: "0.3.7",
  cultures: ["mexico"],
  date: DATE.weekdayOnOrAfter(6, 13, 0, 1),
  region: "Guanajuato",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the first clown", select: '[data-sf-actor="clown1"]' },
    decor: { name: "the street", id: "convite", min: 1 },
  },
  internals: { ART, SEQ, SCENES, POSES, POSE_LIST, person, sceneOf, pickScene, planOf, bagOf, fillOf, castOf, chooseCard, KIND, TALL, CART, chairArt, suitAt, crowdSpots, clearOf, guttersOf, restSpots, FALL },
});
}

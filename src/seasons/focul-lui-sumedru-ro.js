// focul-lui-sumedru-ro: Focul lui Sumedru (Muntenia, Oltenia, Transilvania; 25 and 26 October: a brushwood fire on a hill, baskets for the children, an ember for the orchard, and the flocks coming down)
//
// A fox on the bare rise, then the young carry brushwood to a pile that grows
// with the day; at dusk it is lit and called to the village; at night old women
// give ring pretzels, apples and nuts and a child carries one ember home. On
// the 26th: grey ash, the flocks coming down, sheep counted home, a coat laid
// among them, and the fold at night. Nobody comes near a burning fire, nothing
// upright stands in it, and no umbrella is used: hoods and caps are up.

// ---- art
const FS_PAL = {
  ...PAL,
  m: "#a05a48", // mouth
  H: "#6b4a30", // hair
  h: "#c9c3ba", // grey hair
  c: "#8a5a36", z: "#65401f", // the lad's coat
  i: "#6f7d3c", q: "#525c2a", // the girl's coat
  K: "#4a4358", x: "#322d3d", // dark coats
  M: "#6d4f68", N: "#3f5872", // plain headscarves
  D: "#b4553f", // the girl's scarf
  t: "#1f9d8b", T: "#14705f", f: "#ec8a25", F: "#b96412", // children's coats
  P: "#54463a", // trousers
  Q: "#46392f", J: "#2f251e", // shepherds' coat
  O: "#2b2523", U: "#6a5c54", // fur cap
  W: "#ece6d6", V: "#c9c0ab", // shirt
  j: "#3f3936", // the black fleece, dark face
  S: "#f4efe2", Z: "#cdc4b3", // fleece
  I: "#b9b4ad", // ash, grey
  R: "#e0561f", Y: "#ffc04a", X: "#fff0b0", // fire
  G: "#2f5c34", E: "#4a7d45", // fir
  A: "#7a5230", B: "#a57a48", C: "#dcb45f", // wood, wicker, straw
  L: "#e3b23c", // yellow leaf, pear
  v: "#a9c8dd",
};

// A person facing right. Frames: 0-3 walk, 4 stand, 5 a hand forward at the
// waist, 6 both hands forward, 7 reaching, 8 hands cupped before the mouth,
// 9 looking up, 10 bent, 11 a hand at the chest, 12-13 walking with a hand
// forward, 14-15 walking with both, 16 an arm straight out, 17 a finger,
// 18 food at the mouth, 19 a hand back (dragging), 20 one hand on the other wrist,
// 21-22 pulling the headscarf's end.
const POSE = { stand: 4, arm: 5, both: 6, reach: 7, cup: 8, up: 9, bend: 10, chest: 11, walkArm: 12, walkBoth: 14, long: 16, point: 17, eat: 18, drag: 19, wrist: 20, snug: 21, tug: 22 };
const HANDS_A = { 4: [[13, 15], [6, 15]], 5: [[15, 12], [6, 15]], 6: [[16, 12], [14, 12]], 7: [[16, 11], [6, 15]], 8: [[15, 7], [15, 9]], 9: [[13, 15], [6, 15]], 10: [[17, 19], [15, 19]], 11: [[12, 11], [6, 15]], 16: [[17, 11], [6, 15]], 17: [[16, 11], [6, 15]], 18: [[15, 7], [6, 15]], 19: [[4, 15], [13, 15]], 20: [[8, 13], [10, 14]], 21: [[11, 10], [6, 15]], 22: [[11, 12], [6, 15]] };
const HANDS_K = { 4: [[13, 12], [6, 12]], 5: [[15, 11], [6, 12]], 6: [[16, 10], [14, 10]], 7: [[16, 9], [6, 12]], 8: [[15, 6], [15, 8]], 9: [[13, 12], [6, 12]], 10: [[16, 15], [14, 15]], 11: [[12, 10], [6, 12]], 16: [[17, 9], [6, 12]], 17: [[16, 9], [6, 12]], 18: [[15, 7], [6, 12]], 19: [[4, 12], [13, 12]], 20: [[8, 11], [10, 11]], 21: [[11, 9], [6, 12]], 22: [[11, 10], [6, 12]] };
const handOf = (kid, pose) => {
  const table = kid ? HANDS_K : HANDS_A;
  const p = pose === 12 || pose === 13 ? 5 : pose === 14 || pose === 15 ? 6 : pose < 4 ? 4 : pose;
  return table[p] || table[4];
};
function personFrame(w, pose) {
  const kid = !!w.kid, H = kid ? 18 : 24, g = grid(20, H), [P, hl_, V] = pen(g);
  const walk = pose < 4 ? pose : pose >= 12 && pose <= 15 ? (pose % 2 ? 1 : 3) : -1;
  const bent = pose === 10, up = pose === 9;
  const hip = kid ? 13 : 17, foot = H - 1;
  const [near, far] = handOf(kid, pose);
  const sh = kid ? 9 : 10;
  const sleeve = w.coat, shade = w.shade;
  const arm = (sx, sy, [hx, hy], col) => {
    line(g, sx, sy, hx, hy, col); line(g, sx, sy + 1, hx, hy + 1, col);
    P(hx, hy, "s"); P(hx + 1, hy, "s"); P(hx, hy + 1, "s"); P(hx + 1, hy + 1, "s");
  };
  const bx = bent ? 3 : 0, by = bent ? (kid ? 3 : 5) : 0;
  // far arm behind the body
  arm(8 + bx, sh + by, far, shade);
  // legs and shoes
  const legs = walk === 0 ? [[7, -1], [12, 1]] : walk === 2 ? [[8, -1], [11, 1]] : walk >= 0 ? [[9, 0], [10, 0]] : [[8, 0], [11, 0]];
  const hem = w.long ? foot - 2 : hip;
  legs.forEach(([x, d], n) => {
    for (let y = hem + 1; y < foot; y++) { const xx = x + (y > foot - 3 ? d : 0); P(xx, y, w.legs); P(xx + 1, y, w.legs); }
    const xx = x + d;
    if (!(walk === 1 && n) && !(walk === 3 && !n)) hl_(xx, xx + 2, foot, "k");
    else hl_(xx, xx + 2, foot - 1, "k");
  });
  // the body
  const top = 8;
  for (let y = top; y <= hem; y++) {
    const flare = w.long && y > hip - 1 ? 1 : 0;
    const lean = bent ? Math.max(0, Math.round((hip - y) * 0.5)) : 0;
    const yy = bent && y < hip ? Math.min(hip, y + Math.round((hip - y) * (kid ? 0.4 : 0.5))) : y;
    const a = (y === top ? 8 : 7) - flare + lean, b = (y === top ? 12 : 13) + flare + lean;
    hl_(a, b, yy, w.coat);
    P(a, yy, shade);
    if (w.belt && y === hip - 3 && !bent) hl_(a, b, yy, shade);
  }
  // the head
  const hx = bent ? (kid ? 3 : 4) : 0, hy = bent ? (kid ? 4 : 6) : 0;
  // looking up, the head tips back: its top goes back, the chin forward
  const tilt = (y) => (up ? -Math.max(0, Math.round((6 - y) * 0.75)) : 0);
  const R = (x0, x1, y, c) => hl_(x0 + hx + tilt(y), x1 + hx + tilt(y), y + hy, c);
  const D = (x, y, c) => P(x + hx + tilt(y), y + hy, c);
  R(9, 11, 7, "s");
  for (let y = 3; y <= 6; y++) R(8, 12, y, "s");
  D(7, 3, w.hair); D(7, 4, w.hair); D(7, 5, w.hair);
  if (up) { D(10, 3, "k"); D(12, 3, "k"); D(11, 5, "m"); D(13, 5, "s"); }
  else { D(10, 4, "k"); D(12, 4, "k"); D(11, 6, "m"); }
  const tip = 0;
  if (w.hood) {
    R(8, 12, 1, w.hood); R(7, 13, 2, w.hood);
    for (let y = 3; y <= 6; y++) { D(6, y, w.hood); D(7, y, w.hood); D(13, y, w.hood); }
    R(7, 9, 7, w.hood); R(11, 13, 7, w.hood);
  } else if (w.scarf) {
    R(8 + tip, 11 + tip, 1, w.scarf); R(7, 12, 2, w.scarf); D(8, 3, w.hair);
    for (let y = 3; y <= 6; y++) { D(6, y, w.scarf); D(7, y, w.scarf); }
    R(7, 9, 7, w.scarf); D(5, 7, w.scarf); D(5, 8, w.scarf);
  } else if (w.fur) {
    R(8 + tip, 11 + tip, 0, "O"); R(7 + tip, 12 + tip, 1, "O"); R(7, 13, 2, "O");
    D(8, 1, "U"); D(11, 1, "U"); D(9, 2, "U"); D(12, 2, "U");
    D(7, 3, "H"); D(7, 6, "H");
  } else if (w.cap) {
    R(8 + tip, 11 + tip, 1, w.cap); R(7, 12, 2, w.cap); D(13, 2, w.cap); D(14, 2, w.cap);
  } else {
    R(8, 11, 1, w.hair); R(7, 12, 2, w.hair);
  }
  if (pose >= 21 && (w.hood || w.scarf)) { // the scarf drawn close round the face, its end in her hand
    const c = w.hood || w.scarf;
    for (let y = 2; y <= 6; y++) D(13, y, c);
    R(7, 13, 7, c); R(9, 13, 8, c);
    for (let y = 9; y <= near[1]; y++) { P(near[0], y, c); P(near[0] + 1, y, c); }
  }
  // near arm over the body
  arm((pose === 19 ? 9 : 11) + bx, sh + by, near, shade === sleeve ? "k" : shade);
  if (pose === 17) { P(near[0] + 2, near[1], "s"); P(near[0] + 3, near[1], "s"); }
  if (w.drape) { // the coat off, over the far forearm
    const [fx, fy] = far;
    for (let y = fy; y < fy + (kid ? 4 : 6); y++) { P(fx - 1, y, w.drape); P(fx, y, w.drape); P(fx + 1, y, w.drape); }
    P(fx, fy, "s"); P(fx + 1, fy, "s");
  }
  return out(g);
}
// Snow on the two shoulders (an overlay on the outlined grid).
function shoulderSnow(frames, w) {
  return frames.map((f) => {
    const g = grid(f[0].length + 2, f.length + 2);
    for (const x of [6, 7, 8, 12, 13]) {
      for (let y = 8; y < 16; y++) {
        const c = f[y] && f[y][x + 1];
        if (c !== w.coat && c !== w.shade) continue;
        px(g, x + 2, y + 1, "n"); px(g, x + 2, y + 2, "g");
        break;
      }
    }
    return out(g);
  });
}
const WHO = {
  lad: { coat: "c", shade: "z", legs: "P", hair: "H", cap: "P", belt: true },
  girl: { coat: "i", shade: "q", legs: "x", hair: "H", scarf: "D", long: true },
  old1: { coat: "K", shade: "x", legs: "x", hair: "h", scarf: "M", long: true },
  old2: { coat: "K", shade: "x", legs: "x", hair: "h", scarf: "N", long: true },
  kid1: { kid: true, coat: "f", shade: "F", legs: "P", hair: "H", cap: "u" },
  kid2: { kid: true, coat: "t", shade: "T", legs: "P", hair: "a", cap: "r" },
  herd1: { coat: "Q", shade: "J", legs: "J", hair: "H", fur: true, long: true },
  herd2: { coat: "Q", shade: "J", legs: "J", hair: "h", fur: true, long: true },
  owner: { coat: "c", shade: "z", legs: "P", hair: "h", cap: "x", belt: true },
};
// base: as above; hood: rain and storm; hot: coats off (shepherds also carry the
// cap); shirt: a shepherd whose coat lies on the ground.
function lookOf(who, v) {
  const w = WHO[who];
  if (v === "hood") return { ...w, hood: w.fur ? "J" : w.scarf || w.shade };
  if (v === "hot" || v === "shirt") return { ...w, coat: "W", shade: "V", long: w.scarf ? w.long : false, legs: w.fur ? "J" : w.legs, drape: v === "hot" ? w.coat : null, fur: w.fur && v !== "hot" };
  return w;
}
const personArt = (who, v) => Array.from({ length: 23 }, (_, p) => personFrame(lookOf(who, v), p));

// The sheep of Sâmbra oilor, facing right: 0 stand, 1-2 graze, 3-6 walk,
// 7 jump, 8 lie, 9 lie with the head up, 10 lie with the chin stretched out,
// 11-14 walk with the head low, 15 stand panting.
const EWE_TOP = ["..........ff.", "...fffff.fqqq", ".fffffffffqqq", "ffffffffffqqq", "fffffffffffq.", ".fffffffffi..", ".iffffffffi..", ".i.i.ii.i.i.."];
const EWE_LEGS = [["..q.q..q.q...", "..q.q..q.q..."], ["..q..q.q..q..", ".q...q..q..q."], ["...qq...qq...", "...qq...qq..."], [".q..q..q..q..", "q...q..q...q."]];
const B13 = ".".repeat(13);
const EWE_GRAZE = [B13, "...fffff.....", ".ffffffffff..", "ffffffffffff."];
const EWE_LOW = [B13, "...fffff.....", ".fffffffffff.", "ffffffffffqqq", "fffffffffqqqq", ".fffffffffqqq", ".iffffffffi..", ".i.i.ii.i.i.."];
const LIE = [B13, B13, B13, ...EWE_TOP.slice(0, 5), "iffffffffffi.", ".iiiiiiiiii.."];
const EWE_ROWS = [
  [...EWE_TOP, ...EWE_LEGS[0]],
  [...EWE_GRAZE, "fffffffffffqq", ".fffffffffqqq", ".iffffffffiqq", ".i.i.ii.i.i..", ...EWE_LEGS[0]],
  [...EWE_GRAZE, "fffffffffffff", ".ffffffffffqq", ".iffffffffiqq", ".i.i.ii.i.iqe", ...EWE_LEGS[0]],
  ...EWE_LEGS.map((l) => [...EWE_TOP, ...l]),
  [...EWE_TOP, "..qq...qq....", B13],
  LIE,
  [B13, "..........ff.", "..........qqq", "...fffff.fqqq", ".fffffffffqqq", "ffffffffffqq.", "fffffffffffq.", ".fffffffffi..", "iffffffffffi.", ".iiiiiiiiii.."],
  [B13, B13, B13, B13, "...fffff.....", ".ffffffffff..", "ffffffffffff.", "ffffffffffffq", "ifffffffffqqq", ".iiiiiiiiiqqq"],
  ...EWE_LEGS.map((l) => [...EWE_LOW, ...l]),
  fr([...EWE_TOP, ...EWE_LEGS[0]], { 4: "fffffffffffqr" }),
];
const EF = { stand: 0, graze: 1, walk: 3, jump: 7, lie: 8, up: 9, chin: 10, low: 11, pant: 15 };
const sheepRows = EWE_ROWS.map((f) => f.map((r) => r.replace(/f/g, "S").replace(/i/g, "Z").replace(/q/g, "j")));
const blackRows = sheepRows.map((f) => f.map((r) => r.replace(/S/g, "j").replace(/Z/g, "k").replace(/j(?=j*$)/g, "j")));

// The rise (a low mound), the pile of brushwood, straw and fir on it (nothing
// upright in it), the fire. Frames: 0 bare, 1-4 the pile (low, half, two
// thirds, full), 5 catching at the foot, 6 climbing, 7-8 burning, 9-10 lower,
// 11-12 low and smoky (rain), 13-14 flat (storm), 15 the red heap, 16 ash.
const FIRE_W = 36, FIRE_H = 34, MOUND_Y = 30;
const PILE = [null, { h: 4, w: 16 }, { h: 7, w: 18 }, { h: 10, w: 20 }, { h: 14, w: 22 }];
function mound(g, snow) {
  const [, hl_] = pen(g);
  [[10, 25], [5, 30], [2, 33], [0, 35]].forEach(([a, b], k) => hl_(a, b, MOUND_Y + k, snow ? (k < 2 ? "n" : "g") : k < 2 ? "E" : "G"));
  if (snow) hl_(6, 29, MOUND_Y, "a"); // the dark melted ring
}
function pile(g, lv) {
  const { h, w } = PILE[lv], cx = 18, base = MOUND_Y - 1;
  for (let k = 0; k < h; k++) {
    const half = Math.max(2, Math.round((w / 2) * (1 - (k / h) * 0.75)));
    for (let x = cx - half; x < cx + half; x++) {
      const v = (x * 7 + k * 5) % 11, d = (x + k) % 5;
      px(g, x, base - k, v < 2 ? "G" : v < 3 ? "E" : d === 0 ? "C" : d < 3 ? "A" : "B");
    }
    px(g, cx - half - 1, base - k, k % 3 === 0 ? "G" : k % 3 === 1 ? "A" : ".");
    px(g, cx + half, base - k, k % 3 === 2 ? "G" : k % 3 === 1 ? "." : "C");
  }
  // slanting sticks, none upright
  line(g, cx - w / 2 + 1, base, cx + 2, base - h + 2, "a"); line(g, cx + w / 2 - 2, base, cx - 2, base - h + 2, "a");
}
function flame(g, x, y, h, w) {
  for (let k = 0; k < h; k++) {
    const half = Math.max(0, Math.round((w / 2) * (1 - k / h)));
    const lean = k > h / 2 ? 1 : 0;
    for (let dx = -half; dx <= half; dx++) px(g, x + dx + lean, y - k, Math.abs(dx) < half - 1 && k < h * 0.6 ? (k < h * 0.35 ? "X" : "Y") : Math.abs(dx) < half ? "Y" : "R");
  }
}
// A bound bundle of straw, its foot at (cx, y).
const SHEAF_X = 9;
function sheaf(g, cx, y) {
  for (let k = 0; k < 9; k++) {
    const half = k < 2 ? 3 : k < 4 ? 2 : k === 4 ? 1 : k < 7 ? 2 : 3;
    for (let dx = -half; dx <= half; dx++) px(g, cx + dx, y - k, k === 4 ? "a" : (dx + k) % 2 ? "C" : "L");
  }
}
function fireFrame(n, snow) {
  const g = grid(FIRE_W, FIRE_H), base = MOUND_Y - 1;
  mound(g, snow);
  if (n >= 1 && n <= 4) pile(g, n);
  if (n === 5) { pile(g, 4); flame(g, 10, base, 6, 5); flame(g, 13, base, 4, 3); }
  if (n === 6) { pile(g, 4); flame(g, 11, base - 2, 7, 6); flame(g, 17, base - 5, 7, 6); flame(g, 24, base - 2, 5, 5); }
  if (n === 7 || n === 8) { const o = n - 7; pile(g, 4); flame(g, 11, base - 4, 8 + o, 7); flame(g, 18, base - 7, 9 - o, 8); flame(g, 25, base - 4, 7 + o, 6); flame(g, 15, base - 2, 5, 5); flame(g, 22, base - 1, 5 - o, 4); }
  if (n === 9 || n === 10) { const o = n - 9; pile(g, 3); flame(g, 13, base - 3, 6 + o, 6); flame(g, 19, base - 5, 7 - o, 7); flame(g, 24, base - 2, 5 + o, 4); }
  // 17-20 the pile (low..full) with the child's straw bundle on its left slope, 21-24 on its right
  if (n >= 17) { pile(g, ((n - 17) % 4) + 1); sheaf(g, n < 21 ? SHEAF_X : FIRE_W - 1 - SHEAF_X, base); }
  if (n === 11 || n === 12) { pile(g, 3); flame(g, 14 + (n - 11), base - 3, 5, 5); flame(g, 21, base - 3, 4, 4); }
  if (n === 13 || n === 14) { pile(g, 3); const o = n - 13; for (const [x, y] of [[11, 3], [16, 5], [21, 6], [26, 3]]) flame(g, x + o, base - y + 2, 4, 7); }
  if (n === 15 || n === 16) {
    const [, hl_] = pen(g);
    const col = n === 15 ? ["R", "a", "R", "a"] : ["I", "I", "I", "I"];
    [[9, 27], [11, 25], [13, 23], [16, 20]].forEach(([a, b], k) => { hl_(a, b, base - k, col[k]); for (let x = a + 1; x < b; x += 3) px(g, x + (k % 2), base - k, n === 15 ? (k % 2 ? "Y" : "k") : k % 2 ? "w" : "k"); });
  }
  return out(g);
}
const FIRE_N = 25;
const FS = { bare: 0, low: 1, half: 2, two: 3, full: 4, catch: 5, climb: 6, burn: 7, lower: 9, smoky: 11, flat: 13, red: 15, ash: 16 };
const FIRE_LOOP = { 7: 2, 9: 2, 11: 2, 13: 2 };

// Things. Each is held at its anchor (ITEM_AT) in a hand.
function draw(w, h, f) { const g = grid(w, h); f(g, ...pen(g)); return out(g); }
// a golden ring pretzel, open in the middle; the small one lies in the basket
const RING = [".CLC.", "C...C", "C...a", "a...a", ".aaa."];
const RING_HALF = [".....", "C....", "C...a", "a...a", ".aaa."];
const RING_S = [".LL.", "L..L", "C..C", ".CC."];
const APPLE = ["..G.", "rrrr", "rwrr", ".rr."];
const BITTEN = ["..G.", "rrw.", "rww.", ".rr."];
const NUT = ["zz", "zz"];
// three separate nuts on the open palm
const NUTS = [".zz..zz.", ".zz..zz.", "ssssssss"];
function basket(fill, cloth) {
  return draw(12, 11, (g, P, hl_) => {
    const put = (rows, x, y) => rows.forEach((r, j) => [...r].forEach((c, i) => c !== "." && P(x + i, y + j, c)));
    line(g, 1, 6, 2, 2, "A"); line(g, 2, 2, 5, 0, "A"); line(g, 5, 0, 8, 2, "A"); line(g, 8, 2, 9, 6, "A");
    if (fill) {
      put(RING_S, 0, fill > 1 ? 3 : 4); put(["rr", "wr"], 4, fill > 1 ? 4 : 5); put(["rr", "wr"], 9, 5);
      if (fill > 1) { put([".L", "LL", "LL"], 6, 2); put(RING_S, 7, 3); put(["rr", "rr"], 3, 2); put(NUT, 5, 5); }
    }
    for (let y = 7; y < 11; y++) { const a = y > 8 ? y - 8 : 0; hl_(a, 11 - a, y, y % 2 ? "C" : "B"); }
    hl_(0, 11, 6, "a");
    if (cloth === 1) { hl_(2, 9, 3, "v"); hl_(1, 10, 4, "v"); hl_(0, 11, 5, "r"); hl_(0, 11, 6, "v"); hl_(0, 2, 7, "v"); hl_(9, 11, 7, "v"); }
    if (cloth === 2) { hl_(0, 3, 5, "v"); hl_(0, 2, 6, "r"); hl_(0, 1, 7, "v"); }
  });
}
// 0 heaped, 1 half, 2 heaped under a cloth, 3 half under a cloth, 4 heaped and turned back, 5 empty
const BASKET = [basket(2), basket(1), basket(2, 1), basket(1, 1), basket(2, 2), basket(0)];
const BRUSH = draw(15, 9, (g) => {
  [[0, 6, 14, 2, "A"], [0, 3, 13, 6, "B"], [1, 7, 12, 4, "B"], [2, 1, 13, 7, "A"], [0, 5, 14, 5, "a"], [3, 8, 14, 1, "C"], [1, 2, 11, 3, "C"]].forEach(([a, b, c, d, ch]) => line(g, a, b, c, d, ch));
});
const BOUGH = draw(15, 9, (g) => {
  line(g, 0, 4, 14, 4, "a");
  for (const [x, up] of [[5, 4], [8, 3], [11, 2]]) { line(g, x, 3, x - 3, 4 - up, "G"); line(g, x, 5, x - 3, 4 + up, "G"); line(g, x + 1, 3, x - 1, 5 - up, "E"); }
  line(g, 12, 3, 14, 4, "E"); line(g, 12, 5, 14, 4, "G");
});
const SHEAF = draw(7, 9, (g) => sheaf(g, 3, 8));
const STICK = draw(13, 7, (g) => { line(g, 0, 6, 9, 4, "a"); flame(g, 10, 4, 5, 4); });
// A short wooden scoop, held by its end: 0-1 reaching down and forward (empty,
// with an ember), 2-3 pointing steeply down (empty, with an ember).
function scoop(steep, ember) {
  return draw(11, 8, (g, P) => {
    const [x, y] = steep ? [2, 5] : [8, 4];
    line(g, 0, 0, x, y, "B"); line(g, 0, 1, x, y + 1, "a");
    for (let i = 0; i < 3; i++) { P(x + i - (steep ? 1 : 0), y + 2, "A"); P(x + i - (steep ? 1 : 0), y + 1, "B"); }
    if (ember) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) P(x + a, y + b, a + b ? "R" : "Y");
  });
}
const SCOOP = [scoop(false, false), scoop(false, true), scoop(true, false), scoop(true, true)];
const LID = [["AAAAAA", "aaaaaa"], ["IIIIII", "kkkkkk"]];
// 0 open and empty, 1 open with the ember, 2 under its wooden lid (a glow in the
// slits), 3 tipped over, 4 under a flat stone (rain), 5 and 6 as 2 and 4 but empty
function pot(v) {
  return draw(7, 7, (g, P, hl_) => {
    if (v === 3) {
      for (let y = 2; y < 7; y++) hl_(0, 4, y, "D");
      hl_(0, 4, 1, "k"); for (let y = 2; y < 7; y++) { P(5, y, "k"); P(0, y, "k"); }
      hl_(0, 4, 6, "k"); P(4, 3, "a"); P(4, 4, "a"); P(4, 5, "a"); P(6, 2, "k"); P(6, 6, "k");
      return;
    }
    line(g, 1, 3, 2, 0, "k"); line(g, 2, 0, 4, 0, "k"); line(g, 4, 0, 5, 3, "k");
    for (let y = 4; y < 6; y++) { hl_(1, 5, y, "D"); P(0, y, "k"); P(6, y, "k"); }
    hl_(1, 5, 6, "k");
    hl_(1, 5, 3, v === 0 ? "a" : v === 1 ? "R" : v === 2 || v === 5 ? "A" : "I");
    if (v === 1) { P(3, 3, "Y"); P(3, 2, "Y"); }
    if (v === 5 || v === 6) hl_(0, 6, 3, v === 5 ? "A" : "I");
    if (v === 2 || v === 4) { hl_(0, 6, 3, v === 2 ? "A" : "I"); P(2, 4, "Y"); P(4, 4, "Y"); P(2, 5, "R"); P(4, 5, "R"); }
  });
}
const POT = [pot(0), pot(1), pot(2), pot(3), pot(4), pot(5), pot(6)];
const EMBER_S = [[".RR.", "RYYR", "aRRa"], [".aa.", "akka", "aaaa"]];
const ROD = draw(15, 2, (g, P, hl_) => { hl_(0, 14, 0, "B"); hl_(0, 14, 1, "a"); });
const STAFF = draw(2, 14, (g) => { line(g, 0, 0, 0, 13, "B"); px(g, 1, 0, "B"); });
const COAT = draw(14, 12, (g, P, hl_) => {
  hl_(5, 8, 0, "U"); hl_(3, 10, 1, "Q");
  for (let y = 2; y < 12; y++) hl_(4 - (y > 7 ? 1 : 0), 9 + (y > 7 ? 1 : 0), y, "Q");
  line(g, 3, 2, 0, 9, "J"); line(g, 2, 2, 0, 7, "J"); line(g, 10, 2, 13, 9, "J"); line(g, 11, 2, 13, 7, "J");
  for (let y = 2; y < 12; y++) P(7, y, "J");
});
const COAT_FLAT = draw(28, 5, (g, P, hl_) => {
  hl_(0, 5, 3, "J"); hl_(22, 27, 3, "J"); hl_(1, 4, 2, "J"); hl_(23, 26, 2, "J");
  hl_(7, 20, 1, "Q"); hl_(6, 21, 2, "Q"); hl_(5, 22, 3, "Q"); hl_(5, 22, 4, "Q"); hl_(11, 16, 0, "U"); hl_(12, 15, 1, "U");
});
const CAP_HELD = draw(7, 5, (g, P, hl_) => { hl_(1, 5, 0, "O"); hl_(0, 6, 1, "O"); hl_(0, 6, 2, "U"); hl_(0, 6, 3, "O"); });
const SNOWDOT = [["kk.kk", ".....", "kk.kk"]][0];
const CLOUD = draw(5, 3, (g, P, hl_) => { hl_(1, 3, 0, "n"); hl_(0, 4, 1, "n"); hl_(1, 3, 2, "n"); });
const BREATH = [".vvvv.", "vgggnv", "vggggv", ".vvvv."];
const SMOKE = [".gg..", "gnngg", "gnnng", ".ggg."];
const SPARK = [".Y.", "YXY", ".Y."];
const CALL = ["kk...kk..", ".kk...kk.", "..kk...kk", "..kk...kk", "..kk...kk", ".kk...kk.", "kk...kk.."];
const MAGPIE_BODY = ["........kk.", "........kkk", "kk....kkkk.", ".kkkkkkkk..", "..kknnnkk..", "....nnnk...", ".....k.k...", ".....k.k..."];
const MAGPIE = [MAGPIE_BODY, fr(MAGPIE_BODY, { 0: "...nn...kk.", 1: "...nnk..kkk", 2: "kk..kkkkkk." }), fr(MAGPIE_BODY, { 5: "...nnnnkk..", 6: "..nnkk.k...", 7: "..kk...k..." })];
const FOX_TOP = ["..........R..R", "..........RRRR", "w.........RkRR", "wRR.......RRwk", "wRRRRRRRRRRww.", ".wRRRRRRRRww..", "..RRRRRRRRR..."];
const FOX = [
  [...FOX_TOP, "..k.k...k.k..", "..k.k...k.k.."],
  [...FOX_TOP, ".k...k.k...k.", "k....k.k....k"],
  [...FOX_TOP, "...kk....kk..", "...kk....kk.."],
].map((f) => f.map((r) => r.padEnd(14, ".")));

// The apple tree (twice a person's height): half bare, a few yellow leaves,
// two red apples.
const TREE = draw(26, 46, (g, P, hl_) => {
  for (let y = 20; y < 46; y++) hl_(11, y > 42 ? 15 : 13, y, y % 3 ? "a" : "A");
  for (const [a, b, c, d] of [[12, 24, 3, 12], [12, 22, 21, 9], [12, 20, 12, 1], [8, 18, 2, 20], [18, 14, 25, 17], [7, 16, 7, 5], [17, 13, 19, 3], [12, 8, 7, 2]]) { line(g, a, b, c, d, "a"); line(g, a + 1, b, c + 1, d, "a"); }
  for (const [x, y] of [[2, 10], [6, 4], [11, 0], [18, 2], [22, 8], [23, 16], [1, 19], [8, 12], [16, 10], [4, 14]]) { hl_(x, x + 2, y, "L"); hl_(x - 1, x + 2, y + 1, "y"); hl_(x, x + 1, y + 2, "L"); }
  for (const [x, y] of [[3, 16], [19, 18]]) { hl_(x, x + 2, y, "r"); hl_(x - 1, x + 3, y + 1, "r"); hl_(x - 1, x + 3, y + 2, "r"); hl_(x, x + 2, y + 3, "d"); P(x, y + 1, "w"); }
});
// A house: 0 the door shut, 1 open, 2 shut with a lit window.
function house(k) {
  return draw(26, 32, (g, P, hl_) => {
    for (let y = 0; y < 11; y++) hl_(Math.max(0, 10 - y), Math.min(25, 15 + y), y, y % 3 === 2 ? "d" : "D");
    for (let y = 11; y < 32; y++) hl_(2, 23, y, y > 28 ? "B" : "w");
    for (let y = 2; y < 7; y++) hl_(19, 21, y, "a");
    for (let y = 16; y < 32; y++) hl_(5, 12, y, k === 1 ? (y < 18 ? "a" : "x") : y === 16 ? "a" : "A");
    if (k !== 1) { P(11, 24, "y"); hl_(5, 5, 20, "a"); }
    else { for (let y = 16; y < 32; y++) { P(3, y, "A"); P(4, y, "A"); } hl_(7, 10, 25, "y"); }
    for (let y = 16; y < 23; y++) hl_(15, 21, y, k === 2 ? (y % 2 ? "y" : "Y") : "u");
    for (let y = 16; y < 23; y++) P(18, y, "a"); hl_(15, 21, 19, "a"); hl_(14, 22, 23, "a");
  });
}
const HOUSE = [house(0), house(1), house(2)];
const GATE = draw(28, 18, (g, P, hl_) => {
  for (const x of [1, 13]) for (let y = 2; y < 18; y++) { P(x, y, "A"); P(x + 1, y, "a"); }
  // the leaf swung open beside the gateway
  for (const y of [7, 11, 15]) hl_(15, 27, y, "B");
  for (const x of [20, 27]) for (let y = 6; y < 17; y++) P(x, y, "A");
  line(g, 15, 15, 27, 7, "B");
});
const FENCE = draw(16, 11, (g, P, hl_) => { for (const x of [1, 9]) for (let y = 0; y < 11; y++) { P(x, y, "a"); P(x + 1, y, "A"); } hl_(0, 15, 3, "B"); hl_(0, 15, 7, "A"); });

const FP = (frames, o = {}) => ({ frames, pal: FS_PAL, ...o });
const PEOPLE_ART = Object.fromEntries(Object.keys(WHO).flatMap((who) => ["base", "hood", "hot", ...(who === "herd1" ? ["shirt"] : [])].map((v) => [`${who}_${v}`, null])));
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE_ART).map((k) => [k, FP(personArt(...k.split("_")))])),
  ...Object.fromEntries(Object.keys(WHO).map((who) => [`${who}Snow`, FP(shoulderSnow(personArt(who, "base"), WHO[who]), { ring: false })])),
  ewe: FP(sheepRows), black: FP(blackRows),
  eweSnow: FP(snowTop(sheepRows, { rel: true, maxRow: 2 }), { ring: false }),
  fire: FP(Array.from({ length: FIRE_N }, (_, n) => fireFrame(n, false))),
  fireSnow: FP(Array.from({ length: FIRE_N }, (_, n) => fireFrame(n, true))),
  basket: FP(BASKET), ring: FP([RING, RING_HALF], { ring: false }), apple: FP([APPLE, BITTEN]), nut: FP([NUT]), nuts: FP([NUTS], { ring: false }),
  brush: FP([BRUSH]), bough: FP([BOUGH], { ring: false }), sheaf: FP([SHEAF]), stick: FP([STICK]), scoop: FP(SCOOP, { ring: false }), lid: FP(LID, { ring: false }), pot: FP(POT, { ring: false }),
  ember: FP(EMBER_S), staff: FP([STAFF]), rod: FP([ROD]), coat: FP([COAT]), coatFlat: FP([COAT_FLAT]), cap: FP([CAP_HELD]),
  breath: FP([BREATH], { ring: false }), smoke: FP([SMOKE], { ring: false }), spark: FP([SPARK], { scale: 1, ring: false }), print: FP([SNOWDOT], { scale: 1, ring: false }),
  call: FP([CALL.map((r) => r.replace(/k/g, "x"))], { pal: { ...FS_PAL, x: "#3a332f", k: "#f4efe2" } }),
  magpie: FP(MAGPIE), fox: FP(FOX), tree: FP([TREE]), house: FP(HOUSE), gate: FP([GATE]), fence: FP([FENCE]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const WET = (ctx) => ctx.family === "rain" || WILD(ctx.family);
const stormy = (ctx) => WILD(ctx.family);
// The scenes of this part of the day in their order; how = what follows.
function sceneOf(ctx) {
  const small = ctx.phase === "night" && ctx.rising, day = ctx.dayIndex || 0;
  if (!day) {
    if (small) return ["hill"];
    return { dawn: ["gather"], morning: ["gather"], afternoon: ["gather", "baskets-ready"], dusk: ["light", "call"], night: ["gifts", "call", "gifts", "ember"] }[ctx.phase] || ["gather"];
  }
  if (small) return ["ember"];
  return { dawn: ["ash"], morning: ["down"], afternoon: ["down", "home"], dusk: ["coat"], night: ["fold"] }[ctx.phase] || ["down"];
}
// The n-th sequence of this part of the day: in the afternoon the two take
// turns, else the last one stays.
const sceneAt = (ctx, n) => { const l = sceneOf(ctx); return l[ctx.phase === "afternoon" ? n % l.length : Math.min(n, l.length - 1)]; };
const PILE_OF = { dawn: 1, morning: 2, afternoon: 3 };
const pileOf = (ctx) => (ctx.phase === "night" && ctx.rising ? 0 : PILE_OF[ctx.phase] || 4);
function variantOf(ctx) { return WET(ctx) ? "hood" : (ctx.temperature || 0) >= 25 ? "hot" : "base"; }
const burnState = (ctx, second) => (stormy(ctx) ? FS.flat : ctx.family === "rain" ? FS.smoky : second ? FS.lower : FS.burn);
const coldOf = (ctx) => ctx.band === "freezing" || ((ctx.dayIndex || 0) === 1 && (ctx.temperature ?? 10) < 5);
const foldOf = (ctx) => { const t = ctx.temperature ?? 8; return t < 5 || ctx.band === "freezing" ? "huddled" : t < 12 ? "loose" : "scattered"; };
function planOf(ctx, n = 0, st = {}) {
  const scene = sceneAt(ctx, n);
  return {
    scene, pile: pileOf(ctx), variant: variantOf(ctx), wet: WET(ctx), storm: stormy(ctx), snow: ctx.family === "snow", fog: ctx.family === "fog",
    wind: windOf(ctx) >= 2, cold: coldOf(ctx), hot: (ctx.temperature || 0) >= 25, sheep: 5,
    fire: burnState(ctx, !!st.gifts), basket: st.gifts ? 1 : 0, sky: ctx.phase === "night" ? (["clear", "partly"].includes(ctx.family) ? "stars" : ["cloudy", "rain", "snow", "storm"].includes(ctx.family) ? "scarf" : null) : null,
    fold: foldOf(ctx), smoke: foldOf(ctx) === "huddled" ? 2 : foldOf(ctx) === "loose" ? 1 : 0,
  };
}
// Which walk plays along the bottom of the screen when no card fits.
function walkOf(ctx) {
  const day = ctx.dayIndex || 0, small = ctx.phase === "night" && ctx.rising;
  if (!day && small) return "fox";
  if (!day && (ctx.phase === "dusk" || ctx.phase === "night")) return ctx.phase === "dusk" ? "gifts" : "giftsPot";
  if (!day) return "brush";
  return small ? "giftsPot" : "sheep";
}
const FIRE_W_PX = FIRE_W * 2;
// Where on a card of width w the pile's near edge lies, measured from the
// inner end; the fire stands at the outer end.
const PILE_EDGE = (w) => w - 6 - FIRE_W_PX + 14;
// The clear strip before the fire: two body widths.
const CLEAR = 56, HALF = 10;
// gifts places (from the inner end) on a wide card: old2, kid1, old1, kid2.
function giftSpots(w) {
  const max = PILE_EDGE(w) - CLEAR - HALF, g = Math.min(48, Math.max(34, Math.floor((max - 24) / 3)));
  return [24, 24 + g, 24 + 2 * g, 24 + 3 * g];
}

// ---- the stage
// What a thing from x0 to x1, up px above card c, would hide of names, values
// and icons (px2): of what the card says is drawn there, the small things.
function writing(c, x0, x1, up) {
  let s = 0;
  for (const q of c.ink || []) {
    if (q.k < 1 || q.b - q.t <= 8 || q.r - q.l > 220) continue;
    const ox = Math.min(x1, q.r) - Math.max(x0, q.l), oy = Math.min(c.top, q.b) - Math.max(c.top - up, q.t);
    if (ox > 0 && oy > 0) s += ox * oy;
  }
  return s;
}
const FAINT = 150; // less than this hides nothing worth reading
// The first of the list that hides nothing, else the one that hides least.
function quietest(list, cost) {
  let best = null, least = Infinity;
  for (const v of list) {
    const k = cost(v);
    if (k < FAINT) return v;
    if (k < least) { best = v; least = k; }
  }
  return best;
}
const dirOf = (c) => (c.left + c.width / 2 >= innerWidth / 2 - 20 ? 1 : -1);
const fireSpot = (c) => (dirOf(c) > 0 ? c.r - 6 - FIRE_W_PX : c.l + 6);
const fireWriting = (c) => writing(c, fireSpot(c), fireSpot(c) + FIRE_W_PX, 48);
const peopleWriting = (c) => { const n = Math.min(210, c.width); return writing(c, dirOf(c) > 0 ? c.l : c.r - n, dirOf(c) > 0 ? c.l + n : c.r, 48); };
// Where along card a house or a tree (w wide, up px tall) hides least.
function quietU(card, dir, shares, w, up) {
  const cost = (u) => { const x = dir > 0 ? card.l + u : card.r - u; return writing(card, x - w / 2, x + w / 2, up); };
  const u = quietest(shares.map((k) => Math.round(card.width * k)), cost);
  return { u, thin: cost(u) >= FAINT };
}
const needsFire = { gather: 1, light: 1, call: 1, ember: 1 };
const boxOf = (d) => (d && !d.dead ? firstBox(d) : null);
function fireCard(run, cards, minW) {
  const D = run.fs.D, kept = D.el && cards.find((c) => c.el === D.el && c.width >= minW);
  if (kept) return kept;
  const list = byTop(cards, (c) => c.width >= minW && c.top < innerHeight * 0.92);
  const c = quietest(list, (k) => fireWriting(k) + peopleWriting(k));
  if (c) D.el = c.el;
  return c || null;
}
// A decoration on one card, its picture at `at` (px from the card's inner end,
// the box's middle), never slid.
function prop(run, id, card, sp, at, dir, o = {}) {
  const key = `${id}`, old = run.fs.props[key];
  if (old && !old.dead && old.el === card.el) return old.d;
  const w = sp.w, h = o.h || sp.h;
  const left = Math.max(0, Math.min(card.width - w, Math.round(dir > 0 ? at - w / 2 : card.width - at - w / 2)));
  const d = run.decorate({
    id, zone: "centre-top", at: (left + w / 2) / card.width, w, h, inset: 0, sink: o.sink != null ? o.sink : 2, slide: false,
    pick: onCardEl(card.el), data: { f: o.f || 0, dir, ...o.data },
    draw: (box) => {
      box.el.innerHTML = (o.under ? o.under(box) : "") + frameHtml(sp, box.data.f, 0, h - sp.h, { cls: "pr", flip: o.flip, style: o.thin ? "opacity:.55" : "" }) + (o.over ? o.over(box) : "");
      if (o.drawn) o.drawn(box);
    },
    grow: fadeIn, leave: fadeOut,
  });
  run.fs.props[key] = { d, el: card.el, get dead() { return d.dead; } };
  return d;
}
const GLOW = 84;
function fireDecor(run, card, p, dir, state) {
  const S = sprites(), sp = p.snow ? S.fireSnow : S.fire;
  const old = run.fs.fire;
  if (old && !old.dead) {
    if (old.data.f !== state) fadeFrame(run, old, state, 1600);
    return old;
  }
  const d = run.decorate({
    id: "sumfire", zone: dir > 0 ? "top-right" : "top-left", w: FIRE_W_PX, h: sp.h + 6, inset: 6, sink: 2, slide: false,
    pick: onCardEl(card.el), data: { f: state, thin: fireWriting(card) >= FAINT },
    draw: (box) => {
      const f = box.data.f, lit = f >= FS.catch && f <= FS.red, y = box.h - sp.h;
      const k = f === FS.red ? 0.45 : f === FS.catch ? 0.35 : f >= FS.smoky && f < FS.red ? 0.5 : 0.75;
      box.el.innerHTML = (lit ? `<div class="fg" style="position:absolute;left:0;top:0;width:${box.w}px;height:${box.h}px;opacity:${p.fog ? Math.min(1, k + 0.25) : k}">${steadyGlowHtml(p.fog ? GLOW + 16 : GLOW, FIRE_W, box.h - 30, { opacity: 0.85 })}</div>` : "")
        + frameHtml(sp, f, 0, y, { cls: "fi", style: p.fog && lit ? "filter:blur(1px);opacity:.75" : box.data.thin ? "opacity:.55" : "" });
      if (FIRE_LOOP[f]) run.loop(box.el.querySelector(".fi img"), sp.w, 1900, FIRE_LOOP[f], f);
    },
    grow: fadeIn, leave: fadeOut,
  });
  run.fs.fire = d;
  const tick = () => {
    if (d.dead || d.leaving || run.dead) return;
    const b = boxOf(d), f = d.data.f;
    if (b && DECOR.state === "shown") {
      const x = b.x + FIRE_W, lean = p.wind ? 22 : 3;
      if (f === FS.ash) for (let i = 0; i < 3; i++) run.later(i * 300, () => puff(run, x, b.y + b.h - 18 - i * 3, { n: 2, spread: 3, colour: "#6f7380", dy: -26, dx: lean + 2, ms: 2000, parent: d.g }));
      else if (f === FS.red) puff(run, x, b.y + b.h - 20, { n: 2, spread: 8, colour: "#c9c4c0", dy: -12, dx: lean, ms: 2000, parent: d.g });
      else if (f >= FS.burn) {
        rise(run, d.g, S.spark, x + ((run.fs.spark = (run.fs.spark || 0) + 7) % 17) - 8, b.y + 34, { up: 14, dx: p.wind ? 30 : 4, ms: 2000, clear: true });
        if (f === FS.smoky || f === FS.smoky + 1 || p.storm) puff(run, x, b.y + 30, { n: 7, spread: 18, colour: "#858894", dy: -24, dx: lean, ms: 2400, parent: d.g });
      }
    }
    run.later(1100, tick);
  };
  run.later(900, tick);
  return d;
}

// ---- the cast
// m = { a, who, kid, pose, items }.
function member(X, who, v = X.p.variant) {
  const { C, S, run, p } = X, kid = !!WHO[who].kid;
  const a = C.actor(S[`${who}_${v}`] || S[`${who}_base`], who, {
    speed: p.storm || p.wet ? 95 : kid ? 72 : 60, cycle: p.storm ? 340 : 520,
    dress: (el) => {
      el.dataset.who = who;
      el.style.opacity = "0";
      if (p.snow && v !== "hood") run.wear(el, S[`${who}Snow`], undefined, undefined, "snow");
    },
  });
  const m = { a, who, kid, pose: POSE.stand, items: {}, v };
  C.pose(a, POSE.stand, 1);
  if (p.cold) breathes(X, C, m);
  return m;
}
// Breath beside the mouth of whoever breathes: it goes along at the walker's
// own pace, and none where somebody stands in its way.
function breathes(X, C, m) {
  const { run, S } = X, a = m.a;
  const puffs = () => {
    if (run.dead || !a.el.isConnected || C.halted) return;
    const was = actorAt(a.el);
    run.later(100, () => {
      const at = a.el.isConnected && actorAt(a.el);
      if (at && was && shown(a.el) && m.pose !== POSE.bend) {
        const walk = Math.max(-60, Math.min(60, (at.x - was.x) * 11));
        const inWay = C.actors.some((o) => {
          if (o === a || !o.el.isConnected || !o.el.dataset.who || !shown(o.el)) return false;
          const b = actorAt(o.el), d = b && (b.x - at.x) * at.d;
          return b && Math.abs(b.y - at.y) < 20 && d > 0 && d < (m.sheep ? 28 : 34) && (m.sheep ? o.el.dataset.who !== "ewe" && o.el.dataset.who !== "black" : o.el.dataset.who !== "ewe" && o.el.dataset.who !== "black");
        });
        if (!inWay) {
          // just off the muzzle, a little high so that it passes over the back ahead; beside a mouth
          const x = at.x + at.d * (m.sheep ? 17 : 13), y = m.sheep ? at.y - 14 : at.y - at.h + 24;
          rise(run, run.stage, S.breath, x, y, { dx: walk + at.d * (m.sheep ? 3 : 10), up: m.sheep ? 6 : 4, ms: 1100, clear: true, cls: "fs-breath" });
        }
      }
    });
    run.later(m.sheep ? 1700 : 1500, puffs);
  };
  run.later(500, puffs);
}
// An item in a hand: sp, frame, the point of it that sits in the hand (ax, ay
// in its art px), the hand (0 near, 1 far) and an offset.
function pin(X, m, name) {
  const it = m.items[name], [hx, hy] = handOf(m.kid, m.pose)[it.hand || 0];
  if (it.ground) it.ay = hy - 8 + (it.lift || 0); // its foot on the floor, whatever the hand does
  const old = it.el;
  it.el = wearFrame(m.a.el, it.sp, (hx + 1 - it.ax + (it.dx || 0)) * 2, (hy + 1 - it.ay + (it.dy || 0)) * 2, name, it.f || 0);
  it.el.dataset.f = it.f || 0;
  if (old) old.remove();
}
function give(X, m, name, sp, o) { m.items[name] = { sp: X.S[sp], ax: 0, ay: 0, ...o, el: m.items[name] && m.items[name].el }; pin(X, m, name); }
function take(m, name) { const it = m.items[name]; if (it) { it.el.remove(); delete m.items[name]; } }
function change(X, m, name, o) { if (m.items[name]) { Object.assign(m.items[name], o); pin(X, m, name); } }
function pose(X, m, f, dir = m.a.d) {
  const same = m.pose === f;
  m.pose = f;
  X.C.pose(m.a, f, dir);
  if (!same) for (const k of Object.keys(m.items)) pin(X, m, k);
}
// What the hands hold makes the walk: a hand forward, both, or neither.
function walkPose(X, m, kind) {
  m.a.carry = kind === "both" ? POSE.walkBoth : kind === "arm" ? POSE.walkArm : null;
  m.a.still = null;
  const f = kind === "both" ? POSE.both : kind === "arm" ? POSE.arm : POSE.stand;
  if (m.pose !== f) { m.pose = f; for (const k of Object.keys(m.items)) pin(X, m, k); }
}
const need = async (p) => { if (!(await p)) throw STOP; return true; };
const fadeTo = (X, m, to, ms = 380) => X.C.move(m.a.el, [{ opacity: to ? 0 : 1 }, { opacity: to }], ms);
// Appear at the card's end, walking, then stop at x.
async function come(X, m, leg, x, kind, from) {
  const a = m.a, x0 = from != null ? from : leg.x0, d = x >= x0 ? 1 : -1;
  walkPose(X, m, kind);
  X.C.place(a, x0, leg.y, d);
  fadeTo(X, m, 1);
  await need(X.C.walk(a, leg, x));
  pose(X, m, kind === "both" ? POSE.both : kind === "arm" ? POSE.arm : POSE.stand, d);
}
// Walk to x and fade while still moving.
async function go(X, m, leg, x, kind) {
  walkPose(X, m, kind);
  const ms = (Math.abs(x - m.a.x) / m.a.speed) * 1000;
  const walk = X.C.walk(m.a, leg, x);
  const fade = X.C.wait(Math.max(0, ms - 420)).then((ok) => ok && fadeTo(X, m, 0, 420));
  await need(Promise.all([walk, fade]).then((r) => r.every(Boolean)));
}
const wait = (X, ms) => need(X.C.wait(ms));
const leg = (card, dir, pad = 14) => ({ c: card, x0: dir > 0 ? card.l + pad : card.r - pad, x1: dir > 0 ? card.r - pad : card.l + pad, y: card.top });
const atU = (card, dir, u) => (dir > 0 ? card.l + u : card.r - u);
const pileEdge = (card, dir) => atU(card, dir, PILE_EDGE(card.width));
// A thing flying or falling a short way on the stage (card-tied with the run).
const toss = (X, sp, from, to, lift, ms, o = {}) => need(X.C.toss(X.S[sp], o.f || 0, from, to, lift, ms, o));
const handAt = (m, hand = 0) => { const [hx, hy] = handOf(m.kid, m.pose)[hand]; const at = onActor(m.a, [(hx + 1) * 2, (hy + 1) * 2]); return { x: at.x, y: at.y }; };

const onScene = (X, card, script) => castPass(X.run, { side: 1, legs: card ? [leg(card, X.dir)] : null, cards: X.cards }, async (C, legs) => {
  X.C = C;
  await script(C, legs && legs[0]);
});

// ---- the scenes
async function hill(X, card) {
  fireDecor(X.run, card, X.p, X.dir, FS.bare);
  await onScene(X, card, async (C, L) => {
    const a = C.actor(X.S.fox, "fox", { speed: 66, cycle: 420, n: 3 });
    a.el.style.opacity = "0";
    const m = { a, items: {} };
    const crest = atU(card, X.dir, card.width - 6 - FIRE_W), foot = atU(card, X.dir, card.width - 6 - FIRE_W_PX - 8);
    const far = atU(card, X.dir, card.width - 12);
    C.place(a, atU(card, X.dir, 14), L.y, X.dir);
    fadeTo(X, m, 1);
    await need(C.walk(a, L, foot));
    const climb = async (x, y, ms, dir) => {
      C.cycle(a, 0, 3, 420, dir);
      await need(C.move(a.el, [C.at(a, a.x, a.y), C.at(a, x, y)], ms));
      a.x = x; a.y = y; C.pose(a, 0, dir);
    };
    await climb(crest, card.top - 6, 900, X.dir);
    await wait(X, 900);
    C.pose(a, 0, -X.dir); await wait(X, 1200);
    C.pose(a, 0, X.dir); await wait(X, 900);
    const leave = climb(far, card.top, 900, X.dir);
    await wait(X, 450);
    await need(fadeTo(X, m, 0, 450));
    await leave;
  });
}

async function gather(X, card) {
  const to = X.p.pile, from = to - 1;
  const d = fireDecor(X.run, card, X.p, X.dir, from);
  if (d.data.f !== from) fadeFrame(X.run, d, from, 600);
  await onScene(X, card, async (C, L) => {
    const edge = pileEdge(card, X.dir), at = (back) => edge - X.dir * back;
    const lad = member(X, "lad"), girl = member(X, "girl"), kid = member(X, "kid1");
    give(X, lad, "brush", "brush", { ax: 5, ay: 5 });
    give(X, girl, "bough", "bough", { ax: 1, ay: 4 });
    give(X, kid, "sheaf", "sheaf", { ax: 4, ay: 4 });
    const lay = async (m) => { pose(X, m, POSE.bend, X.dir); await wait(X, 700); };
    lad.a.speed = girl.a.speed = kid.a.speed = X.p.wet ? 120 : 95;
    const out = atU(card, X.dir, 14);
    await come(X, lad, L, at(38), "both");
    await lay(lad);
    take(lad, "brush"); await Promise.all([need(fadeFrame(X.run, d, Math.max(from, to - (to > 1 ? 1 : 0)), 900)), wait(X, 600)]);
    pose(X, lad, POSE.stand, -X.dir);
    await go(X, lad, L, out);
    await come(X, girl, L, at(36), "arm");
    await lay(girl);
    take(girl, "bough"); await Promise.all([need(fadeFrame(X.run, d, to, 900)), wait(X, 600)]);
    pose(X, girl, POSE.stand, -X.dir);
    await go(X, girl, L, out);
    // the child carries the bundle right up to the pile and lays it against it
    const b = boxOf(d), art = X.dir > 0 ? SHEAF_X : FIRE_W - 1 - SHEAF_X;
    const foot = b ? { x: b.x + (art + 1) * 2, y: b.y + b.h - X.S.fire.h + (MOUND_Y + 1) * 2 } : { x: edge, y: card.top - 6 };
    await come(X, kid, L, foot.x - X.dir * 14, "both", out);
    await wait(X, 300);
    const straw = frameEl(X.S.sheaf, 0, Math.round(foot.x - X.S.sheaf.w / 2), Math.round(foot.y - X.S.sheaf.h + 2), { attrs: 'data-fs="sheaf"' });
    X.run.stage.appendChild(straw);
    C.actors.push({ el: straw, walk: [] });
    take(kid, "sheaf");
    pose(X, kid, POSE.bend, X.dir);
    await need(fadeFrame(X.run, d, (X.dir > 0 ? 16 : 20) + to, 900));
    straw.remove();
    await wait(X, 500);
    pose(X, kid, POSE.stand, -X.dir);
    await go(X, kid, L, out);
  });
}

async function basketsReady(X, card) {
  const S = X.S, { u, thin } = quietU(card, X.dir, [0.3, 0.45, 0.6, 0.75], 52, 64);
  const house = prop(X.run, "sumhouse", card, S.house, u, X.dir, { thin });
  await onScene(X, card, async (C, L) => {
    const old = member(X, "old1"), kid = member(X, "kid2");
    const door = atU(card, X.dir, u - 8);
    const b = boxOf(house);
    if (b) fadeFrame(X.run, house, 1, 500);
    const out1 = come(X, kid, L, atU(card, X.dir, u + 66), null, door);
    out1.catch(() => {}); // a halt reaches it at its await
    await wait(X, 900);
    await come(X, old, L, atU(card, X.dir, u + 32), "arm", door);
    await out1;
    const d = X.dir;
    pose(X, old, POSE.reach, d); pose(X, kid, POSE.reach, -d);
    give(X, kid, "rod", "rod", { ax: 0, ay: 0 });
    // the basket on the ground beside her, and the rings threaded on the stick
    give(X, old, "basket", "basket", { ax: 5, ay: 0, f: 5, dx: -13, dy: 2 });
    for (let i = 0; i < 3; i++) {
      give(X, old, "one", "ring", { ax: 2, ay: 0 });
      await wait(X, 700);
      take(old, "one");
      give(X, kid, `r${i}`, "ring", { ax: 0, ay: 1, dx: 2 + i * 4 });
      await wait(X, 500);
    }
    for (let i = 2; i >= 0; i--) {
      take(kid, `r${i}`);
      give(X, old, "one", "ring", { ax: 2, ay: 0 });
      await wait(X, 450);
      take(old, "one");
      change(X, old, "basket", { f: 1 });
      await wait(X, 250);
    }
    give(X, old, "one", "apple", { ax: 2, ay: 2 });
    await wait(X, 700);
    take(old, "one");
    change(X, old, "basket", { f: 0 });
    await wait(X, 600);
    take(kid, "rod");
    change(X, old, "basket", { ax: 5, ay: 2, dx: 0, dy: 0 });
    pose(X, old, POSE.arm, -d);
    await Promise.all([go(X, old, L, door, "arm"), wait(X, 700).then(() => go(X, kid, L, door))]);
    if (b) await need(fadeFrame(X.run, house, 0, 500));
  });
}

async function light(X, card) {
  const d = fireDecor(X.run, card, X.p, X.dir, FS.full);
  if (d.data.f !== FS.full) await fadeFrame(X.run, d, FS.full, 600);
  await onScene(X, card, async (C, L) => {
    const edge = pileEdge(card, X.dir), at = (back) => edge - X.dir * back;
    const lad = member(X, "lad"), girl = member(X, "girl");
    give(X, lad, "stick", "stick", { ax: 0, ay: 6 });
    const coming = come(X, lad, L, at(36), "arm");
    const watch = wait(X, 1100).then(() => come(X, girl, L, atU(card, X.dir, 34), null));
    watch.catch(() => {}); // a halt reaches it at the await below
    await coming;
    pose(X, lad, POSE.long, X.dir);
    await wait(X, 1300);
    pose(X, lad, POSE.bend, X.dir);
    await wait(X, 900);
    take(lad, "stick");
    fadeFrame(X.run, d, FS.catch, 900);
    await wait(X, 700);
    pose(X, lad, POSE.stand, -X.dir);
    await need(C.walk(lad.a, L, at(CLEAR + HALF + 30)));
    pose(X, lad, POSE.stand, X.dir);
    await wait(X, 1600);
    await need(fadeFrame(X.run, d, FS.climb, 2200));
    await wait(X, 1200);
    await need(fadeFrame(X.run, d, X.p.fire, 2200));
    await watch;
    pose(X, girl, POSE.stand, X.dir);
    await wait(X, 2200);
    await Promise.all([go(X, girl, L, atU(card, X.dir, 14)), wait(X, 900).then(() => go(X, lad, L, atU(card, X.dir, 14)))]);
  });
}

const belowOf = (X, card) => {
  const rest = X.cards.filter((c) => c.el !== card.el && c.width >= 170);
  return byTop(rest, (c) => c.top > card.top + 20)[0] || byTop(rest)[0] || null;
};
async function call(X, card) {
  fireDecor(X.run, card, X.p, X.dir, X.p.fire);
  const S = X.S, low = belowOf(X, card), late = X.ctx.phase === "night";
  let house = null, hu = 0;
  if (low) { const q = quietU(low, X.dir, [0.5, 0.4, 0.6, 0.7], 52, 64); hu = q.u; house = prop(X.run, "sumhouse", low, S.house, hu, X.dir, { thin: q.thin }); }
  await onScene(X, card, async (C, L) => {
    const lad = member(X, "lad"), girl = member(X, "girl");
    const a = wait(X, 900).then(() => come(X, lad, L, atU(card, X.dir, 30), null));
    const b = come(X, girl, L, atU(card, X.dir, 66), null);
    await Promise.all([a, b]);
    const hx = low ? atU(low, X.dir, hu) : atU(card, X.dir, 0) - X.dir * 60;
    const out = hx >= lad.a.x ? 1 : -1;
    pose(X, lad, POSE.cup, out); pose(X, girl, POSE.cup, out);
    const mark = S.call;
    const shout = () => {
      for (let i = 0; i < 3; i++) X.run.later(i * 330, () => {
        const from = handAt(out > 0 ? girl : lad, 0);
        const to = { x: from.x + (hx - from.x) * (0.55 + i * 0.15) + (X.p.wind ? 40 : 0), y: low ? Math.max(from.y + 30, low.top - 44) : from.y + 50 };
        C.toss(mark, 0, { x: from.x + out * 12, y: from.y }, to, X.p.wind ? 70 : 46, X.p.wind ? 1300 : 1700, { mid: true, attrs: 'data-fs="mark"', spin: X.p.wind ? out * 35 : 0 });
      });
    };
    await wait(X, 700); shout(); await wait(X, 2000); shout();
    if (low && house) {
      await wait(X, late ? 2600 : 600);
      fadeFrame(X.run, house, 1, 500);
      const L2 = leg(low, X.dir), kid = member(X, late ? "kid2" : "kid1"), old = member(X, late ? "old2" : "old1");
      give(X, old, "basket", "basket", { ax: 5, ay: 2, f: X.p.wet ? 2 : 0 });
      const door = atU(low, X.dir, hu - 8), end = atU(low, X.dir, low.width - 14);
      kid.a.speed = 110;
      const runner = (async () => {
        await come(X, kid, L2, atU(low, X.dir, hu + 40), null, door);
        await go(X, kid, L2, end);
      })();
      runner.catch(() => {}); // a halt reaches it at the await below
      await wait(X, 1500);
      await come(X, old, L2, atU(low, X.dir, hu + 24), "arm", door);
      fadeFrame(X.run, house, 0, 500);
      await go(X, old, L2, end, "arm");
      await runner;
    }
    pose(X, lad, POSE.stand, out); pose(X, girl, POSE.stand, out);
    await wait(X, 500);
    await Promise.all([go(X, lad, L, atU(card, X.dir, 12)), go(X, girl, L, atU(card, X.dir, 12))]);
  });
}

// Every face to the same side, each looks for itself.
async function gifts(X, card, narrow) {
  const { p, run, D } = X, second = !!D.gifts, dir = X.dir;
  D.gifts = (D.gifts || 0) + 1;
  if (!narrow) {
    const d = fireDecor(run, card, p, dir, p.fire);
    if (d.data.f !== p.fire) fadeFrame(run, d, p.fire, 1200);
  }
  await onScene(X, card, async (C, L) => {
    const w = card.width;
    const u = narrow ? [null, 62, 106, null] : giftSpots(w);
    const X_ = (i) => atU(card, dir, u[i]);
    const old1 = member(X, "old1"), a = member(X, "kid1"), old2 = narrow ? null : member(X, "old2"), b = narrow ? null : member(X, "kid2");
    // in the narrow form the child stands on the inner side of the old woman
    if (narrow) { u[1] = 56; u[2] = 100; }
    const full = second ? 1 : 0, wet = p.wet;
    give(X, old1, "basket", "basket", { ax: 5, ay: 2, f: full + (wet ? 2 : 0) });
    if (old2) give(X, old2, "basket", "basket", { ax: 5, ay: 2, f: full + (wet ? 2 : 0) });
    const enter = [];
    if (b) enter.push(come(X, b, L, X_(3), null));
    enter.push(wait(X, b ? 650 : 0).then(() => come(X, old1, L, X_(2), "arm")));
    enter.push(wait(X, b ? 1900 : 900).then(() => come(X, a, L, X_(1), null)));
    if (old2) enter.push(wait(X, 2700).then(() => come(X, old2, L, X_(0), "arm")));
    await Promise.all(enter);
    if (b) pose(X, b, POSE.stand, -dir);
    pose(X, a, POSE.stand, dir);
    await wait(X, 500);
    // the basket held out; the child takes a ring for each wrist
    pose(X, old1, POSE.both, -dir);
    change(X, old1, "basket", { ax: 6, ay: 5, f: wet ? 4 : full });
    await wait(X, 800);
    pose(X, a, POSE.reach, dir);
    for (const hand of [1, 0]) {
      give(X, a, `w${hand}`, "ring", { ax: 2, ay: 0, hand: 0 });
      await wait(X, 800);
      pose(X, a, POSE.wrist, dir);
      change(X, a, `w${hand}`, { hand, ay: 5 });
      await wait(X, 900);
      if (!hand) break;
      pose(X, a, POSE.reach, dir);
    }
    pose(X, a, POSE.stand, dir);
    await wait(X, 1800);
    if (narrow) {
      pose(X, old1, POSE.arm, -dir); change(X, old1, "basket", { ax: 5, ay: 2, f: wet ? 3 : 1 });
      pose(X, a, POSE.eat, dir); give(X, a, "bite", "ring", { ax: 1, ay: 2, f: 1 }); take(a, "w0");
      await wait(X, 2600);
      pose(X, old1, POSE.up, dir); await wait(X, 1200);
    } else {
      change(X, old1, "basket", { f: 1 + (wet ? 2 : 0) });
      // the basket back on her arm, an apple from hand to hand
      pose(X, old1, POSE.reach, dir);
      change(X, old1, "basket", { ax: 5, ay: 2, hand: 1 });
      give(X, old1, "apple", "apple", { ax: 1, ay: 2 });
      b.a.speed = 40;
      walkPose(X, b, null);
      await need(C.walk(b.a, L, X_(2) + dir * 30));
      pose(X, b, POSE.reach, -dir);
      await wait(X, 900);
      give(X, b, "apple", "apple", { ax: 2, ay: 2 });
      take(old1, "apple");
      await wait(X, 400);
      pose(X, old1, POSE.arm, dir);
      change(X, old1, "basket", { hand: 0 });
      pose(X, b, POSE.eat, -dir);
      await wait(X, 600);
      change(X, b, "apple", { f: 1 });
      // nuts poured into cupped hands
      walkPose(X, a, null);
      a.a.speed = 40;
      pose(X, a, POSE.stand, -dir);
      await need(C.walk(a.a, L, X_(0) + dir * 46));
      change(X, a, "w1", { dx: 2 }); // both hands forward: the two rings hang together
      pose(X, a, POSE.both, -dir);
      pose(X, old2, POSE.reach, dir);
      change(X, old2, "basket", { hand: 1, f: wet ? 4 : full });
      await wait(X, 500);
      for (let i = 0; i < 5; i++) {
        const from = handAt(old2, 0), to = handAt(a, 0);
        C.toss(X.S.nut, 0, { x: from.x + dir * 2, y: from.y + 2 }, { x: to.x - dir * 2, y: to.y }, 8, 420, { mid: true, attrs: 'data-fs="nut"' });
        await wait(X, 260);
        if (i === 1) give(X, a, "nuts", "nuts", { ax: 1, ay: 2 });
      }
      await wait(X, 700);
      // one drops from the hands and rolls, and the second child picks it up
      const h = handAt(a, 0), nutX = a.a.x + dir * 20;
      const fell = await C.toss(X.S.nut, 0, h, { x: h.x, y: card.top }, 4, 420, { keep: true });
      if (!fell) throw STOP;
      fell.remove();
      const roll = C.toss(X.S.nut, 0, { x: h.x, y: card.top }, { x: nutX, y: card.top }, 4, 800, { keep: true, spin: dir * 360, attrs: 'data-fs="rolled"' });
      pose(X, old2, POSE.arm, dir); change(X, old2, "basket", { hand: 0, f: 1 + (wet ? 2 : 0) });
      change(X, b, "apple", { hand: 1 });
      walkPose(X, b, null);
      await need(C.walk(b.a, L, nutX + dir * 14));
      const el = await roll;
      if (!el) throw STOP;
      pose(X, b, POSE.bend, -dir);
      await wait(X, 500);
      el.remove();
      give(X, b, "nut", "nut", { ax: 1, ay: 1 });
      await wait(X, 500);
      pose(X, b, POSE.arm, -dir);
      await wait(X, 900);
      take(b, "nut"); change(X, b, "apple", { hand: 0 });
      take(a, "nuts"); change(X, a, "w1", { dx: 0 });
    }
    // all turn to the fire and stand looking at it, the children eating
    const all = [old2, a, old1, b].filter(Boolean);
    for (const m of all) {
      if (m === a && !narrow) { pose(X, a, POSE.eat, dir); give(X, a, "bite", "ring", { ax: 1, ay: 2, f: 1 }); take(a, "w0"); }
      else if (m === b) pose(X, b, POSE.eat, dir);
      else if (m === a) pose(X, a, POSE.eat, dir);
      else pose(X, m, m === old1 || m === old2 ? POSE.arm : POSE.stand, dir);
    }
    // in the heat nobody stands towards the fire for long
    await wait(X, p.hot ? 500 : 2200);
    const who = old2 || old1;
    if (p.sky && !p.hot) {
      pose(X, who, POSE.up, dir);
      await wait(X, 1400);
      if (p.sky === "stars") { for (let i = 0; i < 2; i++) { pose(X, who, POSE.arm, dir); await wait(X, 450); pose(X, who, POSE.up, dir); await wait(X, 450); } }
      else { // she takes the end of her headscarf and pulls it tighter
        change(X, who, "basket", { hand: 1 });
        for (let i = 0; i < 2; i++) { pose(X, who, POSE.snug, dir); await wait(X, 600); pose(X, who, POSE.tug, dir); await wait(X, 600); }
        change(X, who, "basket", { hand: 0 });
      }
      pose(X, who, POSE.arm, dir);
    }
    await wait(X, p.hot ? 200 : 1600);
    // back the way they came, the nearest to the end first
    await Promise.all([...all].sort((m, n) => (m.a.x - n.a.x) * dir).map((m, i) => wait(X, i * 550).then(() => go(X, m, L, atU(card, dir, 12), m === old1 || m === old2 ? "arm" : null))));
  });
}

async function ember(X, card) {
  const { p, run, D, dir } = X;
  const d = fireDecor(run, card, p, dir, FS.red);
  if (d.data.f !== FS.red) fadeFrame(run, d, FS.red, 1600);
  const low = belowOf(X, card) || card, S = X.S;
  const house = low !== card ? quietU(low, dir, [0.4, 0.3, 0.2], 52, 64) : null;
  const orchard = quietU(low, dir, low === card ? [0.15, 0.25] : [0.66, 0.78, 0.55], 52, 92), tu = orchard.u;
  if (house) prop(run, "sumhouse", low, S.house, house.u, dir, { thin: house.thin });
  const tree = prop(run, "sumtree", low, S.tree, tu, dir, { h: S.tree.h, thin: orchard.thin, data: { dot: D.ember ? 1 : 0 }, over: (box) => (box.data.dot === 1 ? frameHtml(S.ember, 1, S.tree.w / 2 - 12, S.tree.h - S.ember.h + 2, { cls: "dot" }) : "") });
  await onScene(X, card, async (C, L) => {
    const edge = pileEdge(card, dir), lx = edge - dir * (CLEAR - 4);
    const lidded = p.wet ? 4 : 2;
    // things on the ground: the pot and the ember
    const put = (sp, f, x, y, name) => {
      const el = frameEl(sp, f, Math.round(x - sp.w / 2), Math.round(y - sp.h + 2), { attrs: `data-fs="${name}"`, flip: dir < 0 });
      run.stage.appendChild(el);
      C.actors.push({ el, walk: [] });
      return el;
    };
    const ember1 = put(S.ember, 0, lx + dir * 32, card.top, "edge");
    let potX = lx + dir * 19, potEl = put(S.pot, 0, potX, card.top, "pot");
    run.fx(ember1, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 });
    run.fx(potEl, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 });
    const potTo = (f, y = card.top) => { potEl.remove(); potEl = put(S.pot, f, potX, y, "pot"); };
    const lad = member(X, "lad"), kid = member(X, "kid1");
    lad.a.speed = kid.a.speed = p.wet ? 95 : 70;
    const sc = (f, o = {}) => ({ ax: 0, ay: 1, dx: 0, dy: 0, f, ...o });
    give(X, lad, "scoop", "scoop", sc(2, { ay: 0 }));
    give(X, lad, "lid", "lid", { ax: 2, ay: 1, hand: 1, f: p.wet ? 1 : 0 });
    // the child stands two steps back and waits
    const kx = lx - dir * 56;
    await come(X, lad, L, lx, "arm");
    await come(X, kid, L, kx, null);
    await wait(X, 300);
    // one ember from the edge, into the pot, the lid on it
    change(X, lad, "scoop", sc(0));
    pose(X, lad, POSE.bend, dir);
    await wait(X, 900);
    ember1.remove();
    change(X, lad, "scoop", sc(1));
    await wait(X, 700);
    change(X, lad, "scoop", sc(1, { dy: -3 }));
    await wait(X, 500);
    change(X, lad, "scoop", sc(3));
    await wait(X, 700);
    change(X, lad, "scoop", sc(2));
    potTo(1);
    await wait(X, 900);
    take(lad, "lid");
    potTo(lidded);
    await wait(X, 900);
    pose(X, lad, POSE.arm, dir);
    change(X, lad, "scoop", sc(2, { ay: 0 }));
    await wait(X, 300);
    walkPose(X, lad, "arm");
    await need(C.walk(lad.a, L, kx - dir * 34));
    pose(X, lad, POSE.arm, dir);
    // now the child comes and takes the lidded pot by its handle
    walkPose(X, kid, null);
    await need(C.walk(kid.a, L, potX - dir * 11));
    pose(X, kid, POSE.arm, dir);
    await wait(X, 500);
    potEl.remove();
    give(X, kid, "pot", "pot", { ax: 3, ay: 0, f: lidded });
    await wait(X, 300);
    change(X, kid, "pot", { dx: 1, dy: -1 });
    // down to the house with the orchard, the grown lad behind
    const stopU = Math.max(44, tu - 30), L2 = leg(low, dir);
    const downTo = async (m, u) => {
      walkPose(X, m, "arm");
      if (low !== card) {
        await need(C.walk(m.a, L, atU(card, dir, 14)));
        const nx = atU(low, dir, Math.max(14, Math.min(u - 60, low.width - 14)));
        C.pose(m.a, POSE.arm, dir);
        await need(C.jump(m.a, nx, low.top, 24, POSE.arm, 700));
        walkPose(X, m, "arm");
        await need(C.walk(m.a, L2, atU(low, dir, u)));
      } else await need(C.walk(m.a, L, atU(card, dir, u)));
      pose(X, m, POSE.arm, dir);
    };
    await Promise.all([downTo(kid, stopU), wait(X, 900).then(() => downTo(lad, Math.max(14, stopU - 50)))]);
    await wait(X, 500);
    // the child sets it down and steps back; the lad tips it out
    potX = kid.a.x + dir * 11;
    change(X, kid, "pot", { dx: 0, dy: 0 });
    await wait(X, 300);
    take(kid, "pot");
    potTo(lidded, low.top);
    await wait(X, 300);
    walkPose(X, kid, null);
    await need(C.walk(kid.a, L2, atU(low, dir, Math.max(14, stopU - 36))));
    pose(X, kid, POSE.stand, dir);
    walkPose(X, lad, "arm");
    await need(C.walk(lad.a, L2, potX - dir * 16));
    take(lad, "scoop");
    pose(X, lad, POSE.bend, dir);
    await wait(X, 500);
    potTo(1, low.top);
    give(X, lad, "lid", "lid", { ax: 2, ay: 1, hand: 1, f: p.wet ? 1 : 0 });
    await wait(X, 500);
    potTo(3, low.top);
    const spot = { x: atU(low, dir, tu - 7), y: low.top + 2 };
    const coal = await C.toss(S.ember, 0, { x: potX + dir * 8, y: low.top - 4 }, spot, 6, 600, { keep: true, attrs: 'data-fs="coal"' });
    if (!coal) throw STOP;
    coal.remove();
    const glow = document.createElement("div");
    glow.dataset.fs = "coalGlow";
    glow.style.cssText = `position:absolute;left:${Math.round(spot.x - 16)}px;top:${Math.round(spot.y - 20)}px;width:32px;height:32px`;
    glow.innerHTML = steadyGlowHtml(36, 16, 16, { opacity: 0.8 });
    run.stage.appendChild(glow);
    const dot = frameEl(S.ember, 0, Math.round(spot.x - S.ember.w / 2), Math.round(spot.y - S.ember.h), { attrs: 'data-fs="dot"' });
    run.stage.appendChild(dot);
    C.actors.push({ el: glow, walk: [] }, { el: dot, walk: [] });
    await wait(X, 700);
    potTo(0, low.top);
    await wait(X, 400);
    // he takes up the empty pot and the lid and steps out of the way
    potEl.remove();
    pose(X, lad, POSE.arm, dir);
    take(lad, "lid");
    give(X, lad, "pot", "pot", { ax: 3, ay: 0, f: p.wet ? 6 : 5, dy: 0 });
    walkPose(X, lad, "arm");
    await need(C.walk(lad.a, L2, atU(low, dir, Math.max(14, stopU - 56))));
    pose(X, lad, POSE.arm, dir);
    await wait(X, 600);
    run.fx(glow, [{ opacity: 1 }, { opacity: 0 }], { duration: 2000, fill: "forwards" });
    await wait(X, 2100);
    D.ember = 1;
    if (!tree.dead) setDecor(tree, "dot", 1);
    dot.remove();
    // two pats on the trunk with the empty hand
    walkPose(X, kid, null);
    await need(C.walk(kid.a, L2, atU(low, dir, tu - 15)));
    for (let i = 0; i < 2; i++) { pose(X, kid, POSE.reach, dir); await wait(X, 600); pose(X, kid, POSE.chest, dir); await wait(X, 450); }
    pose(X, kid, POSE.stand, dir);
    await wait(X, 500);
    await Promise.all([go(X, lad, L2, atU(low, dir, 12), "arm"), wait(X, 700).then(() => go(X, kid, L2, atU(low, dir, 12), null))]);
  });
}

async function ash(X, card) {
  fireDecor(X.run, card, X.p, X.dir, FS.ash);
  await onScene(X, card, async (C) => {
    const a = C.actor(X.S.magpie, "magpie", { n: 3 });
    a.el.dataset.who = "magpie";
    a.el.style.opacity = "0";
    const m = { a };
    const land = atU(card, X.dir, card.width - 6 - FIRE_W_PX - 10), from = { x: land - X.dir * 110, y: card.top - 60 };
    await wait(X, 2200);
    C.place(a, from.x, from.y, X.dir);
    fadeTo(X, m, 1, 500);
    C.cycle(a, 0, 2, 260, X.dir);
    await need(C.move(a.el, [C.at(a, from.x, from.y), C.at(a, land, card.top)], 1600, "ease-out"));
    a.x = land; a.y = card.top; C.pose(a, 0, X.dir);
    await wait(X, 900);
    C.pose(a, 2, X.dir); await wait(X, 600);
    C.pose(a, 0, X.dir); await wait(X, 600);
    C.pose(a, 2, -X.dir); await wait(X, 600);
    C.pose(a, 0, -X.dir); await wait(X, 700);
    C.cycle(a, 0, 2, 260, -X.dir);
    const away = C.move(a.el, [C.at(a, land, card.top), C.at(a, land - X.dir * 130, card.top - 56)], 1600, "ease-in");
    await wait(X, 900);
    await need(fadeTo(X, m, 0, 700));
    await need(away);
  });
}

// ---- the flock
const sheepActor = (X, black, o = {}) => {
  const { C, S, run, p } = X;
  const a = C.actor(black ? S.black : S.ewe, black ? "black" : "ewe", {
    speed: 60, cycle: p.storm ? 360 : 520,
    dress: (el) => { el.dataset.who = black ? "black" : "ewe"; el.style.opacity = "0"; if (p.snow) run.wear(el, S.eweSnow, undefined, undefined, "snow"); },
  });
  const m = { a, sheep: true, items: {}, black };
  C.pose(a, EF.stand, o.dir || 1);
  if (p.cold) breathes(X, C, m);
  if (p.hot) { // panting: the flanks go quickly in and out
    let up = false;
    const pant = () => {
      if (run.dead || !a.el.isConnected || C.halted) return;
      up = !up;
      if (a.el.sq) a.el.sq.style.transform = up ? "translateY(-1px)" : "";
      run.later(260, pant);
    };
    run.later(600, pant);
  }
  return m;
};
const walkSheep = (X, m, g, x) => {
  m.a.still = null;
  m.a.carry = null;
  X.C.cycle(m.a, X.p.storm ? EF.low : EF.walk, 4, m.a.cycle, x >= m.a.x ? 1 : -1);
  const ms = (Math.abs(x - m.a.x) / m.a.speed) * 1000;
  return X.C.move(m.a.el, [X.C.at(m.a, m.a.x, g.y), X.C.at(m.a, x, g.y)], ms).then((ok) => { if (ok) { m.a.x = x; m.a.y = g.y; } return ok; });
};
const walkOn = (X, m, g, x) => (m.sheep ? walkSheep(X, m, g, x) : (walkPose(X, m, m.kind), X.C.walk(m.a, g, x)));
const stand = (X, m, dir) => (m.sheep ? X.C.pose(m.a, EF.stand, dir) : pose(X, m, m.kind === "arm" ? POSE.arm : POSE.stand, dir));
// The staff upright on a shepherd's own side: ahead of him (leading), or behind
// him where the sheep or the other shepherd are before him.
const staffAt = (ahead) => ({ ground: true, ax: 0, lift: 0, hand: ahead ? 0 : 1, dx: ahead ? 0 : -3 });
function shepherd(X, who, ahead) {
  const m = member(X, who);
  m.kind = "arm";
  if (X.p.hot) { give(X, m, "cap", "cap", { ax: 3, ay: 2, hand: ahead ? 1 : 0 }); }
  give(X, m, "staff", "staff", staffAt(ahead));
  return m;
}
// The legs down the cards, from the top card to the bottom, turning about.
function downLegs(cards, dir) {
  const list = byTop(cards, (c) => c.width >= 170).slice(0, 3);
  let d = dir;
  return list.map((c) => { const L = leg(c, d); d = -d; return L; });
}
async function down(X) {
  const { p, run, S } = X;
  const legs = downLegs(X.cards, X.dir);
  if (!legs.length) return walkAlong(X, "sheep");
  const n = legs[0].c.width < 260 ? 3 : 5;
  const total = legs.reduce((s, L) => s + Math.abs(L.x1 - L.x0), 0) + n * 50;
  const speed = Math.max(p.storm || p.wet ? 95 : 66, total / 32);
  await castPass(run, { side: 1, legs, cards: X.cards }, async (C) => {
    X.C = C;
    const gapMs = ((p.storm ? 30 : p.fog ? 80 : 34) / speed) * 1000;
    const M = [shepherd(X, "herd1", true), ...Array.from({ length: n }, (_, i) => sheepActor(X, i === Math.min(2, n - 2))), shepherd(X, "herd2", false)];
    M.forEach((m) => { m.a.speed = speed; });
    const straggler = n, rear = n + 1;
    const stopLeg = Math.min(1, legs.length - 1), G = legs[stopLeg];
    const stopX = G.x0 + (G.x1 - G.x0) * 0.6, gdir = Math.sign(G.x1 - G.x0);
    let tuft = null;
    if (p.snow) {
      const prints = (m) => {
        if (run.dead || !m.a.el.isConnected || C.halted) return;
        const at = actorAt(m.a.el);
        if (at && shown(m.a.el) && legs.some((L) => Math.abs(at.y - L.y) < 2)) { const e = frameEl(S.print, 0, Math.round(at.x - 5), Math.round(at.y - 2), { attrs: 'data-fs="print"' }); run.stage.appendChild(e); run.fx(e, [{ opacity: 1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: 6000, fill: "forwards" }); run.later(6000, () => e.remove()); }
        run.later(260, () => prints(m));
      };
      M.filter((m) => m.sheep).forEach((m) => run.later(900, () => prints(m)));
    }
    let tapped = null;
    const tappedP = new Promise((res) => { tapped = res; });
    const path = async (m, i) => {
      // the rear shepherd waits until the straggler has trotted on
      await need(C.wait(i * gapMs * (p.fog && m.sheep ? 1.5 : 1) + (i ? 0.2 * gapMs : 0)));
      for (let k = 0; k < legs.length; k++) {
        const L = legs[k], dir = Math.sign(L.x1 - L.x0);
        if (!k) { C.place(m.a, L.x0, L.y, dir); stand(X, m, dir); fadeTo(X, m, 1, p.fog ? 1400 : 380); }
        else {
          C.pose(m.a, m.sheep ? EF.jump : POSE.arm, dir);
          await need(C.jump(m.a, L.x0, L.y, 14, m.sheep ? EF.jump : POSE.arm, 520));
        }
        if (k === stopLeg && i === straggler) {
          await need(walkOn(X, m, L, stopX));
          tuft = frameEl(S.print, 0, -99, -99);
          C.pose(m.a, { from: EF.graze, n: 2, ms: 700 }, dir);
          await need(Promise.race([tappedP, C.wait(9000)]).then(() => !C.halted));
          await need(C.wait(700));
          m.a.speed = speed * 1.7;
        }
        if (k === stopLeg && i === rear) {
          await need(walkOn(X, m, L, stopX - gdir * 34));
          // the staff comes round in both hands and is knocked on the ground beside it
          pose(X, m, POSE.both, gdir);
          change(X, m, "staff", { hand: 1, dx: 0 });
          await need(C.wait(350));
          pose(X, m, POSE.arm, gdir);
          change(X, m, "staff", staffAt(true));
          for (let t = 0; t < 2; t++) {
            change(X, m, "staff", { lift: 3 });
            await need(C.wait(320));
            change(X, m, "staff", { lift: 0 });
            puff(run, m.a.x + gdir * 14, L.y - 2, { n: 6, spread: 10, colour: "#b9a27a", dy: -8, ms: 700 });
            await need(C.wait(420));
          }
          tapped(true);
          await need(C.wait(700));
          pose(X, m, POSE.both, gdir);
          change(X, m, "staff", { hand: 1, dx: 0 });
          await need(C.wait(300));
          pose(X, m, POSE.arm, gdir);
          change(X, m, "staff", staffAt(false));
        }
        if (k === legs.length - 1) {
          const ms = (Math.abs(L.x1 - m.a.x) / m.a.speed) * 1000;
          await need(Promise.all([walkOn(X, m, L, L.x1), C.wait(Math.max(0, ms - 420)).then((ok) => ok && fadeTo(X, m, 0, 420))]).then((r) => r.every(Boolean)));
        } else await need(walkOn(X, m, L, L.x1));
        m.a.speed = i === straggler && k === stopLeg ? speed : m.a.speed;
      }
    };
    await Promise.all(M.map(path));
  });
}

async function home(X, card) {
  const { p, S, dir } = X, w = card.width;
  const gu = Math.max(74, Math.round(w * 0.38));
  prop(X.run, "sumgate", card, S.gate, gu, dir, { flip: dir < 0 });
  await onScene(X, card, async (C, L) => {
    const owner = member(X, "owner");
    const end = atU(card, dir, w - 14);
    await come(X, owner, L, atU(card, dir, gu - 44), null);
    pose(X, owner, POSE.stand, dir);
    const herd = shepherd(X, "herd1", false);
    const s = [sheepActor(X, false, { dir: -dir }), sheepActor(X, true, { dir: -dir })];
    const spots = [gu + 14, gu + 44];
    const bring = async (m, i) => {
      await wait(X, i * 800);
      C.place(m.a, end, L.y, -dir);
      fadeTo(X, m, 1);
      await need(walkSheep(X, m, L, atU(card, dir, spots[i])));
      C.pose(m.a, EF.stand, -dir);
    };
    const herdX = atU(card, dir, Math.min(w - 20, gu + 80));
    await Promise.all([bring(s[0], 0), bring(s[1], 1), wait(X, 1600).then(() => come(X, herd, L, herdX, "arm", end))]);
    await wait(X, 500);
    for (let i = 0; i < 2; i++) {
      pose(X, owner, POSE.point, dir);
      const hand = handAt(owner, 0);
      C.toss(S.spark, 0, { x: hand.x + dir * 8, y: hand.y }, { x: s[i].a.x - dir * 4, y: card.top - 22 }, 6, 400, { mid: true });
      if (s[i].a.el.sq) s[i].a.el.sq.style.transform = "translateY(-3px)";
      await wait(X, 900);
      pose(X, owner, POSE.stand, dir);
      if (s[i].a.el.sq) s[i].a.el.sq.style.transform = "";
      await wait(X, 500);
    }
    // through the gate they go, and off at the card's end
    const through = async (m, i) => {
      await wait(X, i * 500);
      const x = atU(card, dir, 12), ms = (Math.abs(x - m.a.x) / m.a.speed) * 1000;
      await need(Promise.all([walkSheep(X, m, L, x), C.wait(Math.max(0, ms - 420)).then((ok) => ok && fadeTo(X, m, 0, 420))]).then((r) => r.every(Boolean)));
    };
    await Promise.all(s.map(through));
    // the count is right: they shake hands
    walkPose(X, herd, "arm");
    await need(C.walk(herd.a, L, atU(card, dir, gu - 44 + 32)));
    pose(X, herd, POSE.reach, -dir);
    pose(X, owner, POSE.reach, dir);
    for (let i = 0; i < 5; i++) { await wait(X, 260); owner.a.el.sq.style.transform = i % 2 ? "" : "translateY(1px)"; herd.a.el.sq.style.transform = i % 2 ? "" : "translateY(1px)"; }
    await wait(X, 700);
    pose(X, owner, POSE.stand, -dir);
    pose(X, herd, POSE.arm, dir);
    await Promise.all([go(X, owner, L, atU(card, dir, 12)), go(X, herd, L, end, "arm")]);
  });
}

async function coat(X, card) {
  const { p, S, dir } = X, w = card.width;
  await onScene(X, card, async (C, L) => {
    const a = member(X, "herd1"), b = member(X, "herd2");
    a.kind = b.kind = null;
    give(X, b, "staff", "staff", staffAt(false));
    b.kind = "arm";
    // 0: beyond the coat (the one that will lie on it), 1 and 2: at the ends
    const wide = w >= 300;
    const s = [sheepActor(X, false), ...(wide ? [sheepActor(X, true), sheepActor(X, false)] : [])];
    const coatU = Math.round(w * 0.46);
    const inner = atU(card, dir, 14), outer = atU(card, dir, w - 14);
    const rest = async (m, from, u, f) => {
      C.place(m.a, from, L.y, from === inner ? dir : -dir);
      fadeTo(X, m, 1);
      await need(walkSheep(X, m, L, atU(card, dir, u)));
      C.pose(m.a, EF.lie, f);
    };
    await rest(s[0], outer, coatU + 48, -dir);
    const herdA = atU(card, dir, coatU - 30);
    await come(X, a, L, herdA, null, inner);
    if (wide) await Promise.all([rest(s[1], outer, w - 20, -dir), rest(s[2], inner, 24, dir)]);
    pose(X, a, POSE.stand, dir);
    await wait(X, 600);
    // the coat comes off into his hands and is laid on the ground
    pose(X, a, POSE.both, dir);
    C.swap(a.a, S[`herd1_${p.wet ? "hood" : "shirt"}`]);
    give(X, a, "coat", "coat", { ax: 5, ay: 5 });
    await wait(X, 1300);
    pose(X, a, POSE.bend, dir);
    await wait(X, 900);
    const h = handAt(a, 0), ground = { x: atU(card, dir, coatU), y: card.top + 2 };
    const flat = frameEl(S.coatFlat, 0, Math.round(ground.x - S.coatFlat.w / 2), Math.round(card.top - S.coatFlat.h + 2), { attrs: 'data-fs="coat"' });
    run_append(X, flat, h);
    take(a, "coat");
    await wait(X, 700);
    pose(X, a, POSE.stand, -dir);
    walkPose(X, a, null);
    await need(C.walk(a.a, L, atU(card, dir, coatU - 40)));
    pose(X, a, POSE.stand, dir);
    // the second shepherd comes to watch
    await come(X, b, L, atU(card, dir, Math.min(w - 46, coatU + 112)), "arm", outer);
    pose(X, b, POSE.arm, -dir);
    // a sheep walks over and lies down on it
    const m = s[0];
    m.a.speed = 24;
    // in front of the coat, so that it lies on it and not under it
    X.run.stage.appendChild(m.a.el);
    await need(walkSheep(X, m, L, atU(card, dir, coatU)));
    await need(C.move(m.a.el, [C.at(m.a, m.a.x, card.top), C.at(m.a, m.a.x, card.top - 4)], 300));
    C.pose(m.a, EF.stand, dir);
    await wait(X, 600);
    C.pose(m.a, EF.lie, dir);
    await wait(X, 1400);
    pose(X, a, POSE.point, dir); pose(X, a, POSE.stand, dir);
    await wait(X, 1400);
    pose(X, a, POSE.chest, dir); pose(X, b, POSE.chest, -dir);
    await wait(X, 1400);
    pose(X, a, POSE.up, dir); pose(X, b, POSE.up, -dir);
    await wait(X, 2600);
    await Promise.all([...C.actors.map((x) => C.move(x.el, [{ opacity: +getComputedStyle(x.el).opacity }, { opacity: 0 }], 900))]);
  });
}
function run_append(X, el) {
  X.run.stage.appendChild(el);
  X.C.actors.push({ el, walk: [] });
  X.run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
}

async function fold(X, card) {
  const { p, S, dir, run } = X, w = card.width;
  const hu = w - 34;
  const house = prop(run, "sumhouse", card, S.house, hu, dir, { f: 2, h: S.house.h });
  const yard = [house, prop(run, "sumfence", card, S.fence, 18, dir),
    prop(run, "sumfence2", card, S.fence, hu - 46, dir)];
  const smoke = () => {
    const b = boxOf(house);
    if (b && DECOR.state === "shown" && p.smoke) rise(run, house.g, S.smoke, b.x + 41, b.y + 4, { dx: p.wind ? 30 : 8, up: p.smoke === 2 ? 30 : 18, ms: p.smoke === 2 ? 2600 : 2000, clear: true, cls: "fs-smoke" });
    if (!house.dead && !run.dead) run.later(p.smoke === 2 ? 550 : 1800, smoke);
  };
  run.later(800, smoke);
  await onScene(X, card, async (C) => {
    const room = hu - 46 - 60;
    const n = Math.max(2, Math.min(5, Math.floor(room / 30) + 1));
    const spots = p.fold === "huddled" ? Array.from({ length: n }, (_, i) => 44 + i * 21)
      : p.fold === "loose" ? Array.from({ length: n }, (_, i) => 44 + i * Math.min(34, room / (n - 0.5)))
        : Array.from({ length: n }, (_, i) => 40 + i * (room / Math.max(1, n - 1)));
    const M = spots.map((u, i) => sheepActor(X, i === 2 || (n < 3 && i === 1)));
    const face = M.map((m, i) => (p.fold === "scattered" && i % 2 ? -dir : dir));
    M.forEach((m, i) => { C.place(m.a, atU(card, dir, spots[i]), card.top, face[i]); C.pose(m.a, EF.lie, face[i]); fadeTo(X, m, 1, 900); });
    await wait(X, 2600);
    const m = M[0];
    C.pose(m.a, EF.up, dir); await wait(X, 1400);
    C.pose(m.a, EF.up, -dir); await wait(X, 900);
    C.pose(m.a, EF.up, dir); await wait(X, 900);
    // the chin on the next one's back
    const next = M[1];
    const chinX = atU(card, dir, Math.max(spots[0], spots[1] - 18));
    if (p.fold === "huddled" || p.fold === "loose") {
      C.pose(m.a, EF.up, dir);
      await need(C.move(m.a.el, [C.at(m.a, m.a.x, card.top), C.at(m.a, chinX, card.top - 2)], 900));
      m.a.x = chinX;
    }
    C.pose(m.a, EF.chin, dir);
    m.a.el.style.zIndex = 3; next.a.el.style.zIndex = 1;
    await wait(X, 3000);
    await Promise.all([...M.map((x) => C.move(x.a.el, [{ opacity: 1 }, { opacity: 0 }], 2000)), ...yard.map((y) => DECOR.retire(y))]);
  });
}

// ---- the walk along the bottom of the screen
function walkAlong(X, kind) {
  const side = 1;
  return castPass(X.run, { side, legs: null }, async (C) => {
    X.C = C;
    const list = [];
    if (kind === "fox") { const a = C.actor(X.S.fox, "fox", { n: 3, cycle: 420, speed: 70 }); list.push({ a }); }
    else if (kind === "sheep") {
      const h = shepherd(X, "herd1", true);
      list.push(h, sheepActor(X, false), sheepActor(X, true), sheepActor(X, false));
    } else if (kind === "brush") {
      const a = member(X, "lad"), b = member(X, "girl");
      give(X, a, "brush", "brush", { ax: 5, ay: 5 }); give(X, b, "bough", "bough", { ax: 1, ay: 4 });
      a.kind = "both"; b.kind = "arm"; list.push(a, b);
    } else {
      const child = member(X, "kid1"), old = member(X, "old1");
      child.kind = "arm"; old.kind = "arm";
      give(X, child, "w0", "ring", { ax: 2, ay: 5, dx: kind === "giftsPot" ? -4 : 0, dy: kind === "giftsPot" ? -2 : 0 });
      give(X, child, "w1", "ring", { ax: 2, ay: 5, hand: 1 });
      if (kind === "giftsPot") give(X, child, "pot", "pot", { ax: 3, ay: 0, dx: 1, dy: -1, f: X.p.wet ? 4 : 2 });
      give(X, old, "basket", "basket", { ax: 5, ay: 2, f: X.p.wet ? 2 : 0 });
      list.push(child, old);
    }
    await Promise.all(list.map((m, i) => C.wait(i * (kind === "brush" ? 1500 : 900)).then((ok) => {
      if (!ok) return false;
      if (m.sheep) { m.a.el.style.opacity = "1"; m.a.carry = null; C.cycle(m.a, EF.walk, 4, m.a.cycle, side); }
      else { m.a.el.style.opacity = "1"; if (m.kind) walkPose(X, m, m.kind); }
      const ms = Math.min(22000, (innerWidth + 120) / 55 * 1000);
      return C.stroll(m.a, side, ms);
    })));
  });
}

const SCENES = { hill, gather, "baskets-ready": basketsReady, light, call, gifts, ember, ash, down, home, coat, fold };
const MIN_W = { hill: 170, gather: 280, "baskets-ready": 170, light: 280, call: 280, gifts: 170, ember: 280, ash: 170, home: 170, coat: 200, fold: 170, down: 170 };

async function play(run, ctx) {
  const W = run.fs || (run.fs = { props: {}, n: {} });
  W.D = diaryOf(run, "sumedruDate", { n: {}, el: null });
  if (!(await run.settle(1500))) return;
  const D = W.D, key = `${ctx.dayIndex || 0}-${ctx.phase}-${ctx.rising ? 1 : 0}`;
  const n = D.n[key] || 0;
  const p = planOf(ctx, n, D);
  D.n[key] = n + 1;
  const cards = DECOR.forPass(run.owner);
  const X = { run, ctx, p, D, S: sprites(), cards, dir: 1 };
  const min = MIN_W[p.scene];
  let card = needsFire[p.scene] || p.scene === "hill" || p.scene === "ash" ? fireCard(run, cards, min) : null;
  let narrow = false;
  if (p.scene === "gifts") {
    card = fireCard(run, cards, 280);
    if (!card) { card = quietest(byTop(cards, (c) => c.width >= 170), peopleWriting); narrow = !!card; }
  } else if (!card && !needsFire[p.scene] && p.scene !== "down") card = quietest(byTop(cards, (c) => c.width >= min && c.top < innerHeight * 0.92), (c) => writing(c, c.l, c.r, 48)) || byTop(cards, (c) => c.width >= min)[0] || null;
  if (card) X.dir = dirOf(card);
  if (p.scene === "down") await down(X);
  else if (card) await SCENES[p.scene](X, card, narrow);
  else await walkAlong(X, walkOf(ctx));
  await run.sleep(900);
}

defineSeason({
  id: "focul-lui-sumedru-ro",
  name: "Focul lui Sumedru",
  aka: ["Focul de Sâmedru", "Sâmedru", "Sfântul Dumitru"],
  since: "0.3.7",
  cultures: ["romania"],
  region: ["Muntenia", "Oltenia", "Transilvania"],
  date: DATE.fixed(10, 25, 10, 26),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    decor: { name: "the fire", id: "sumfire", min: 1 },
  },
  internals: { ART, WHO, POSE, EF, FS, CLEAR, sceneOf, sceneAt, planOf, walkOf, pileOf, variantOf, burnState, foldOf, giftSpots, PILE_EDGE, handOf },
});

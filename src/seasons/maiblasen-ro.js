// maiblasen-ro: Maiblasen, 1 May (five bandsmen climb a round hill before sunrise, play the spring in facing the roofs, march through the street with children on ribboned bicycles behind and play short serenades at a window and a door; in the afternoon the instruments rest by a house wall)
//
// The Saxon brass band's morning in a few villages of Transylvania. The
// clothes are plain (nothing is sourced), there is no tower or castle, no song
// and no May tree, and nobody drinks: the glasses stay on the tray. The climb
// and the resting instruments are the show's own.

// ---- art
const MB_PAL = {
  ...PAL,
  1: "#3d475c", 2: "#5a4c43", 3: "#3b4a3c", 4: "#4a4a50", 5: "#36405a",
  6: "#596682", 7: "#7b6a5d", 8: "#586b58", 9: "#68686f", 0: "#526089",
  G: "#a9a7a3", W: "#f1efe6", R: "#9c4038", L: "#33343c", B: "#e3b330", D: "#9c7415", C: "#4a5161", H: "#646d80",
  V: "#5d7f9b", U: "#c3d3e8", I: "#9fb5d2", T: "#c98f52", Q: "#efd39a", M: "#8f4f62", P: "#c7766c", J: "#7a9a6a", K: "#5a6f9a", S: "#b5573f", F: "#3f8f4a", Z: "#d8d2c4", X: "#6e3436", N: "#8d4b4b",
};
const MW = 40, MH = 30, OY = 4; // a man's grid, facing right; OY rows of headroom for the lifted cap
const XR = 8; // room beside that grid, the same on both sides, for the trombone's long slide
const limb = (g, x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); line(g, x0 + 1, y0, x1 + 1, y1, ch); };
const hand = (g, x, y) => { hl(g, x, x + 1, y, "s"); hl(g, x, x + 1, y + 1, "s"); };

// The instruments, in the man's grid: "play" (to the mouth, forward) and "carry" (under the arm).
const disc = (g, cx, cy, rx, ry, ch) => {
  for (let y = cy - ry; y <= cy + ry; y++) for (let x = cx - rx; x <= cx + rx; x++) if (((x - cx) / (rx + 0.3)) ** 2 + ((y - cy) / (ry + 0.3)) ** 2 <= 1) px(g, x, y, ch);
};
const bellUp = (g, cx, y, w) => { hl(g, cx - w, cx + w, y, "B"); hl(g, cx - w + 1, cx + w - 1, y + 1, "D"); hl(g, cx - w + 2, cx + w - 2, y + 2, "B"); hl(g, cx - w + 3, cx + w - 3, y + 3, "B"); };
// Every playing pose puts the mouthpiece (MOUTH) where the mouth is.
const MOUTH = [19, OY + 6];
const lead = (g, x1) => { const [x, y] = MOUTH; hl(g, x + 1, x1, y, "B"); hl(g, x + 1, x1, y + 1, "D"); px(g, x, y, "D"); };
const INST = {
  trumpet: {
    play(g, o, out2) {
      const y = MOUTH[1];
      lead(g, 30); hl(g, 23, 29, y + 2, "B"); px(g, 23, y + 1, "B"); for (const x of [25, 27, 29]) for (let k = -1; k <= 2; k++) px(g, x, y + k + (out2 && x === 27 ? 1 : 0), "D");
      for (let k = -1; k <= 1; k++) px(g, 31, y + k, "B"); for (let k = -2; k <= 2; k++) { px(g, 32, y + k, "B"); px(g, 33, y + k, "D"); }
      return [[24, y + 1], [28, y + 2]];
    },
    carry(g) {
      const y = OY + 12;
      limb(g, 13, y - 1, 24, y + 4, "B"); line(g, 16, y + 2, 22, y + 5, "B"); for (const k of [17, 19, 21]) line(g, k, y - 1, k, y + 3, "D");
      for (let k = -1; k <= 1; k++) px(g, 26, y + 5 + k, "B"); for (let k = -2; k <= 2; k++) { px(g, 27, y + 5 + k, "B"); px(g, 28, y + 5 + k, "D"); }
      return [[19, y + 1]];
    },
  },
  horn: {
    play(g, o, out2) {
      const y = OY + (out2 ? 8 : 9);
      disc(g, 26, y + 3, 4, 4, "B"); disc(g, 26, y + 3, 2, 2, "D"); disc(g, 26, y + 3, 1, 1, "B");
      for (let k = y - 5; k <= y; k++) hl(g, 28, 29, k, "B"); bellUp(g, 29, y - 9, 4);
      hl(g, MOUTH[0] + 1, 23, MOUTH[1], "B"); line(g, 23, MOUTH[1], 25, y, "B");
      return [[23, y + 3], [28, y + 2]];
    },
    carry(g) {
      const y = OY + 13;
      disc(g, 17, y + 2, 5, 3, "B"); disc(g, 17, y + 2, 3, 1, "D"); line(g, 13, y + 1, 11, y - 2, "B"); line(g, 14, y + 1, 12, y - 2, "B"); bellUp(g, 11, y - 5, 3);
      return [[18, y + 1]];
    },
  },
  trombone: {
    // two thin straight tubes far forward from the mouth, joined by a bend at the front end, a hand on
    // the slide's brace; the bell a narrow flare at the level of the head, facing forward like the slide
    play(g, o, out2) {
      const y = MOUTH[1], end = out2 ? 45 : 40, grip = out2 ? 36 : 31, bell = y - 4;
      hl(g, MOUTH[0] + 1, end, y, "B"); hl(g, 23, end, y + 4, "B"); px(g, MOUTH[0], y, "D");
      for (let k = y + 1; k < y + 4; k++) { px(g, end + 1, k, "B"); px(g, grip, k, "D"); }
      for (let k = bell; k < y + 4; k++) if (k !== y) px(g, 23, k, "D");
      hl(g, 23, 30, bell, "B");
      [[31, 1], [32, 1], [33, 2], [34, 3]].forEach(([x, r]) => { for (let k = -r; k <= r; k++) px(g, x, bell + k, x === 34 ? "D" : "B"); });
      return [[22, y + 3], [grip - 1, y + 3]];
    },
    carry(g) {
      const y = OY + 9;
      line(g, 10, y, 31, y + 10, "B"); line(g, 10, y + 4, 31, y + 14, "B"); line(g, 32, y + 10, 32, y + 14, "D");
      for (let k = -1; k <= 1; k++) px(g, 8, y - 1 + k, "B"); for (let k = -3; k <= 2; k++) { px(g, 7, y - 1 + k, "B"); px(g, 6, y - 1 + k, "D"); }
      return [[19, y + 4]];
    },
  },
  tuba: {
    play(g, o, out2) {
      const y = OY + (out2 ? 10 : 11);
      disc(g, 25, y + 3, 6, 5, "B"); disc(g, 25, y + 3, 3, 2, "D"); disc(g, 25, y + 3, 1, 1, "B");
      for (let k = y - 7; k <= y; k++) { hl(g, 28, 30, k, "B"); px(g, 30, k, "D"); } bellUp(g, 30, y - 11, 6);
      hl(g, MOUTH[0] + 1, 23, MOUTH[1], "B"); line(g, 23, MOUTH[1], 26, y - 2, "B");
      return [[20, y + 2], [29, y + 5]];
    },
    carry(g) {
      const y = OY + 12;
      disc(g, 24, y + 2, 5, 5, "B"); disc(g, 24, y + 2, 2, 2, "D"); for (let k = y - 6; k <= y - 1; k++) hl(g, 27, 29, k, "B"); bellUp(g, 29, y - 10, 5);
      return [[20, y + 2]];
    },
  },
};
const legsM = (g, f, wide) => {
  const [a, b] = [[-2, 3], [0, 1], [2, -3], [0, -1]][f] || [0, 0];
  for (let i = 0; i < 9; i++) {
    const k = i / 8, xa = Math.round(16 + a * k), xb = Math.round(19 + b * k), ch = i === 8 ? "k" : "L", y = OY + 17 + i;
    hl(g, xa - (wide ? 1 : 0), xa + (i === 8 ? 3 : 1), y, ch);
    hl(g, xb, xb + (i === 8 ? 3 : 1) + (wide ? 1 : 0), y, ch);
  }
};
// A head at column hx, rows from top: three-quarter face with two eyes and a mouth; "back": half turned away.
const headM = (g, o, hx, top, view, blowing) => {
  const [P, H] = pen(g), at = (a, b, r, ch) => H(hx + a, hx + b, top + r, ch), dot = (a, r, ch) => P(hx + a, top + r, ch);
  if (view === "back") { // half turned away, looking off: hair and ear towards us, the face in profile
    for (let r = 3; r <= 7; r++) at(r < 6 ? 0 : 1, 7, r, "s");
    at(0, 3, 3, "G"); at(0, 2, 4, "G"); at(0, 1, 5, "G"); at(0, 1, 6, "G"); // short hair, clear of the ear and the jaw
    dot(3, 5, "N"); dot(6, 4, "k");
    if (o.tash) { at(5, 7, 6, "G"); dot(6, 7, "N"); } else dot(6, 6, "N");
  } else {
    for (let r = 3; r <= 7; r++) at(1, 7, r, "s");
    for (let r = 3; r <= 5; r++) dot(0, r, "G");
    dot(3, 4, "k"); dot(6, 4, "k");
    if (o.tash) { at(3, 7, 6, "G"); dot(3, 7, "G"); dot(7, 7, "G"); if (!blowing) dot(5, 7, "N"); } else if (!blowing) dot(5, 6, "N");
    if (blowing) { dot(2, 5, "P"); dot(2, 6, "s"); } // round cheeks
  }
  at(1, 6, 0, o.cap); at(0, 7, 1, o.cap); at(0, 7, 2, "k");
  at(8, 9, 2, o.cap);
  if (o.tweed) { dot(2, 0, o.tweed); dot(5, 1, o.tweed); dot(1, 1, o.tweed); }
  if (o.hood) { // pushed back over the crown; the cap's front and peak stay in view
    for (let r = 1; r <= 7; r++) { dot(-1, r, o.hood); dot(0, r, o.hood); }
    at(0, 4, 0, o.hood); at(1, 3, -1, o.hood); at(0, 2, 1, o.hood); dot(1, 2, o.hood);
    if (view === "back") for (let r = 2; r <= 7; r++) at(0, 3, r, o.hood);
  }
};
// One man. o: inst (or none), jacket, sleeve, cap, tash, stout, rain, hot, cold. p: the pose.
const manFrame = (o, p) => {
  const g = grid(MW + XR, MH), [P, H] = pen(g);
  const coat = o.rain ? o.wet[0] : o.hot ? "U" : o.jacket, arm = o.rain ? o.wet[1] : o.hot ? "I" : o.sleeve;
  const lean = p.lean || 0, w = o.stout ? 2 : 0;
  legsM(g, p.legs == null ? -1 : p.legs, o.stout);
  for (let r = 8; r <= (o.rain ? o.wet[2] : o.cold ? 20 : 16); r++) {
    const d = r < 13 ? Math.round((lean * (13 - r)) / 3) : 0, belly = r >= 10 ? w : Math.min(1, w);
    H(15 - belly + d, 22 + belly + d, OY + r, coat);
  }
  if (p.view === "back") { for (let r = 9; r <= 16; r++) P(18, OY + r, "L"); H(16, 21, OY + 8, o.rain ? arm : o.hot ? "I" : "W"); }
  if (o.rain && p.view !== "back") { for (let r = 9; r <= o.wet[2]; r++) P(19, OY + r, "k"); for (const r of [10, 13, 16]) P(20, OY + r, "Z"); }
  if (!o.rain && !o.hot && p.view !== "back") for (let r = 8; r <= 11; r++) { H(19 + (r > 9 ? 1 : 0), 20, OY + r, "W"); }
  if (o.hot) { for (let r = 8; r <= 16; r++) { P(17, OY + r, "2"); P(21, OY + r, "2"); } H(15 - w, 22 + w, OY + 16, "L"); H(18, 20, OY + 8, "s"); }
  if (o.cold) { const sc = o.scarf || "S"; H(15, 22, OY + 8, sc); H(16, 22, OY + 9, sc); for (let r = 10; r <= 14; r++) H(16, 17, OY + r, sc); }
  const hx = 15 + (p.hx || 0) + Math.round(lean * 1.4), top = OY + (p.hy || 0);
  headM(g, o, hx, top, p.view, p.inst === "play");
  if (p.capUp) { // the cap in the raised hand, grey hair on the bare head
    H(hx + 1, hx + 6, top, "."); H(hx, hx + 7, top + 1, "."); H(hx + 1, hx + 6, top + 2, "G"); H(hx, hx + 9, top + 2, "."); H(hx + 2, hx + 6, top + 1, "G"); H(hx + 1, hx + 6, top + 2, "G");
    H(hx + 7, hx + 12, OY - 4, o.cap); H(hx + 6, hx + 11, OY - 3, o.cap); H(hx + 6, hx + 13, OY - 2, "k");
  }
  let hands = [];
  const inst = o.inst && INST[o.inst];
  if (inst && p.inst === "play") hands = inst.play(g, o, p.out);
  else if (inst && p.inst !== "none") hands = inst.carry(g);
  const sh = [17 + Math.round(lean * 1.2), OY + 9];
  const draw = (hx2, hy2, ex, ey) => { limb(g, sh[0], sh[1], ex, ey, arm); limb(g, ex, ey, hx2, hy2, arm); hand(g, hx2, hy2); };
  const palm = () => { H(27, 31, OY + 13, "s"); H(28, 31, OY + 14, "k"); }; // an open hand under a pastry
  const a = p.arm;
  if (a === "play") for (const [x, y] of hands) draw(x, y, Math.round((sh[0] + x) / 2), Math.max(sh[1] + 3, y + 3));
  else {
    const HANDS = {
      carry: [22, OY + 14, 16, OY + 13], down: [19, OY + 15, 16, OY + 13], count: [28, OY + 5, 25, OY + 11], cap: [hx + 11, OY - 2, hx + 10, OY + 7], greet: [29, OY + 2, 26, OY + 10],
      fwd: [29, OY + 12, 23, OY + 13], back: [8, OY + 12, 13, OY + 13], both: [29, OY + 12, 23, OY + 13], hold: [29, OY + 12, 23, OY + 14], knee: [21, OY + 20, 22, OY + 15],
      brow: [hx + 7, top + 2, 28, OY + 11], brow2: [hx + 5, top + 3, 28, OY + 11], pocket: [17, OY + 16, 15, OY + 13], blow: [hx + 8, top + 7, 25, OY + 12], valves: [22, OY + 13, 17, OY + 15], capHold: [hx + 5, top - 1, 27, OY + 8],
    };
    const h = HANDS[a];
    if (h) draw(h[0], h[1], h[2], h[3]);
    if (a === "fwd" || a === "hold") palm();
    if (a === "both") { limb(g, 16, OY + 9, 12, OY + 13, arm); limb(g, 12, OY + 13, 8, OY + 12, arm); hand(g, 8, OY + 12); }
    if (a === "count") { for (let y = OY + 1; y <= OY + 4; y++) { P(28, y, "s"); P(30, y - 1, "s"); } P(29, OY + 5, "s"); }
    if (a === "brow" || a === "brow2") { const x = h[0], y = h[1] - 1; H(x - 1, x + 2, y - 1, "n"); H(x - 1, x + 2, y, "n"); H(x, x + 2, y + 1, "Z"); }
    if (a === "blow") hand(g, h[0], h[1] - 2);
  }
  return out(g).map((r) => ".".repeat(XR) + r);
};
// The poses, by frame.
const walk = (inst, arm, more) => [0, 1, 2, 3].map((f) => ({ legs: f, inst, arm, ...more }));
const POSES = [
  ...walk("carry", "carry"), // 0-3 walking, the instrument under the arm
  { inst: "carry", arm: "carry" }, // 4 standing
  { inst: "carry", view: "back" }, // 5 half turned away, at the horizon
  { inst: "carry", arm: "down" }, // 6 lowered, facing
  { inst: "play", arm: "play" }, { inst: "play", arm: "play", out: true }, // 7 8 playing
  ...walk("play", "play").map((p, i) => ({ ...p, out: i > 1 })), // 9-12 playing on the march
  { inst: "carry", arm: "count" }, // 13 two fingers
  { inst: "carry", arm: "carry", hx: 2, hy: 3 }, // 14 a nod
  { inst: "carry", arm: "brow" }, { inst: "carry", arm: "brow2" }, // 15 16 the brow mopped
  { inst: "carry", arm: "knee", lean: 3, hy: 2 }, // 17 a hand on the knee
  { inst: "carry", arm: "cap", capUp: true }, // 18 the cap lifted
  { inst: "carry", arm: "greet" }, // 19 a hand raised
  { inst: "carry", arm: "fwd" }, { inst: "carry", arm: "back" }, { inst: "carry", arm: "both" }, // 20-22 handing on
  { inst: "carry", arm: "hold" }, // 23 a pastry held
  ...walk("carry", "hold"), // 24-27 walking with it
  { inst: "carry", arm: "blow", hx: 1, hy: 1 }, { inst: "carry", arm: "valves" }, // 28 29
  { inst: "carry", arm: "capHold" }, // 30 the cap held on
  { inst: "carry", arm: "pocket" }, // 31 the handkerchief out of the pocket
];
const F = { stand: 4, back: 5, low: 6, play: 7, march: 9, count: 13, nod: 14, brow: 15, knee: 17, cap: 18, greet: 19, fwd: 20, rear: 21, both: 22, hold: 23, carryWalk: 24, blow: 28, valves: 29, capHold: 30, pocket: 31 };
const snowTop = (frame) => { // pale snow on the cap and the shoulders, on the outlined grid
  const w = frame[0].length, g = grid(w + 2, MH + 2);
  for (let x = 0; x < w; x++) for (let y = 0; y < OY + 12; y++) {
    const ch = frame[y][x];
    if (typeof ch === "string" && ch !== "." && (x * 7 + y * 3) % 9 < 2 && (y === 0 || frame[y - 1][x] === "." || frame[y - 1][x] === "k")) px(g, x + 1, y + 1, "n");
  }
  return out(g);
};
// snow on a child's head: the top pixel of each column above the shoulders
const snowKid = (frame) => {
  const g = grid(BW + 2, BH + 2);
  for (let x = 0; x < BW; x++) {
    const y = [...Array(11).keys()].find((r) => typeof frame[r][x] === "string" && frame[r][x] !== ".");
    if (y != null && x % 3 === 1) px(g, x + 1, y + 1, "n");
  }
  return out(g);
};
// wet: the rain coat, its sleeve, its hem row; wool: the cap in the cold, its fleck and the scarf.
const MEN = [
  { inst: "trumpet", jacket: "1", sleeve: "6", cap: "4", tash: true, wet: ["5", "6", 20], wool: ["7", "a", "S"] },
  { inst: "trumpet", jacket: "2", sleeve: "7", cap: "1", wet: ["2", "7", 17], wool: ["8", "3", "V"] },
  { inst: "horn", jacket: "3", sleeve: "8", cap: "2", wet: ["3", "8", 21], wool: ["9", "4", "M"] },
  { inst: "trombone", jacket: "4", sleeve: "9", cap: "3", wet: ["9", "G", 18], wool: ["2", "a", "J"] },
  { inst: "tuba", jacket: "5", sleeve: "0", cap: "4", stout: true, wet: ["X", "N", 19], wool: ["K", "5", "T"] },
];
const VARIANTS = ["", "rain", "hot", "cold"];
const dressed = (o, v) => {
  if (!v) return o;
  const w = o.wool;
  if (v === "rain") return { ...o, rain: true, hood: o.wet[0], cap: o.wet[0] === "9" ? "2" : "9" };
  if (v === "cold") return { ...o, cold: true, cap: w[0], tweed: w[1], scarf: w[2] };
  return { ...o, [v]: true };
};
const sheet = (o, v) => POSES.map((p) => manFrame(dressed(o, v), p));
const OLDMAN = { jacket: "2", sleeve: "7", cap: "3", tash: true, wet: ["4", "9", 19], wool: ["9", "4", "V"] };
const HOST = { jacket: "3", sleeve: "8", cap: "G", wet: ["2", "7", 18], wool: ["7", "a", "M"] };

// ---- the people at the house
const WW = 40, WH = 30;
// The woman of the house, front view: 0 standing, holding the tray at both ends; 1-2 walking with it.
const womanFrame = (f, o = {}) => {
  const g = grid(WW, WH), [P, H] = pen(g), top = o.rain ? "C" : "V";
  const step = f === 1 ? 1 : f === 2 ? -1 : 0;
  for (let y = 24; y <= 29; y++) { H(16 - step, 17 - step, y, y > 27 ? "k" : "s"); H(22 + step, 23 + step, y, y > 27 ? "k" : "s"); }
  for (let y = 12; y <= 24; y++) H(15 - (y > 18 ? 1 : 0), 24 + (y > 18 ? 1 : 0), y, y > 17 ? "7" : top);
  H(15, 24, 5, "a"); H(15, 24, 6, "a"); for (let y = 7; y <= 11; y++) { H(16, 23, y, "s"); P(15, y, "a"); P(24, y, "a"); }
  H(16, 23, 4, "a"); P(18, 8, "k"); P(21, 8, "k"); P(20, 10, "N");
  if (o.rain) { H(15, 24, 3, "C"); H(14, 25, 4, "C"); for (let y = 5; y <= 11; y++) { P(14, y, "C"); P(25, y, "C"); } }
  limb(g, 15, 13, 9, 17, top); limb(g, 23, 13, 29, 17, top);
  // two glasses at one end of the tray, the jug (brown-red) at the other, its lip and handle
  for (const x of [10, 13]) { H(x, x + 1, 15, "n"); H(x, x + 1, 16, "g"); H(x, x + 1, 17, "g"); }
  // the jug: a narrow neck with a lip, a round belly, a loop for a handle, a dark line round it
  H(25, 28, 9, "k"); P(24, 10, "k"); H(25, 27, 10, "S"); P(28, 10, "k");
  for (let y = 11; y <= 12; y++) { P(25, y, "k"); H(26, 27, y, "S"); P(28, y, "k"); }
  for (let y = 13; y <= 17; y++) { const in1 = y === 13 || y === 17 ? 1 : 0; P(23 + in1, y, "k"); H(24 + in1, 29 - in1, y, "S"); P(30 - in1, y, "k"); }
  P(25, 14, "P"); P(25, 15, "P"); H(29, 31, 10, "k"); P(31, 11, "k"); P(31, 12, "k"); P(30, 13, "k"); P(29, 11, "S"); P(30, 11, "S"); P(30, 12, "S");
  H(8, 31, 18, "Z"); H(9, 30, 19, "b");
  if (o.cold) { H(15, 24, 11, "S"); H(16, 23, 12, "S"); P(16, 13, "S"); P(16, 14, "S"); }
  hand(g, 7, 17); hand(g, 31, 17);
  return out(g);
};
// The old woman at the window, from the waist up: 0 hands apart, 1 hands together (clapping).
const granFrame = (f) => {
  const g = grid(22, 20), [P, H] = pen(g);
  H(8, 14, 1, "G"); H(7, 15, 2, "G"); for (let y = 3; y <= 8; y++) { P(6, y, "G"); P(7, y, "G"); P(15, y, "G"); P(16, y, "G"); H(8, 14, y, "s"); }
  H(8, 14, 3, "G"); P(9, 5, "k"); P(13, 5, "k"); P(11, 7, "N");
  for (let y = 9; y <= 19; y++) H(6, 16, y, "J"); H(10, 12, 9, "s"); H(10, 12, 10, "W");
  const d = f ? 0 : 4;
  limb(g, 7, 11, 5, 16, "F"); limb(g, 5, 16, 9 - d, 13, "F"); limb(g, 15, 11, 16, 16, "F"); limb(g, 16, 16, 12 + d, 13, "F");
  hand(g, 9 - d, 11); hand(g, 11 + d, 11);
  return out(g);
};
// A child on a bicycle (0-3 riding, 4 the bell rung), pushing it (5-8), facing right.
const BW = 32, BH = 28;
const wheel = (g, cx, cy, turn) => {
  for (let a = 0; a < 24; a++) { const t = (a / 24) * 2 * Math.PI; px(g, Math.round(cx + 3.4 * Math.cos(t)), Math.round(cy + 3.4 * Math.sin(t)), "9"); }
  const t = (turn * Math.PI) / 8;
  for (const q of [0, Math.PI / 2]) line(g, Math.round(cx - 2 * Math.cos(t + q)), Math.round(cy - 2 * Math.sin(t + q)), Math.round(cx + 2 * Math.cos(t + q)), Math.round(cy + 2 * Math.sin(t + q)), "G");
  px(g, cx - 1, cy - 1, "e"); px(g, cx + 2, cy + 1, "F");
};
// A big child's head, its top left at (x, y).
const kidHead = (g, x, y, o) => {
  const [P, H] = pen(g);
  H(x + 1, x + 6, y, o.hair); H(x, x + 7, y + 1, o.hair); for (let r = 2; r <= 5; r++) { H(x + 1, x + 7, y + r, "s"); P(x, y + r, o.hair); }
  P(x + 3, y + 3, "k"); P(x + 6, y + 3, "k"); P(x + 5, y + 5, "N");
  if (o.girl) { for (let r = 3; r <= 5; r++) { P(x - 1, y + r, o.hair); P(x - 2, y + r, o.hair); } P(x - 1, y + 2, "y"); H(x + 1, x + 7, y + 2, o.hair); H(x + 2, x + 7, y + 2, "s"); }
  else { H(x + 1, x + 6, y, "r"); H(x, x + 7, y + 1, "r"); H(x + 8, x + 9, y + 1, "r"); } // a boy's cap with its peak
  if (o.rain) { H(x, x + 7, y - 1, "V"); H(x - 1, x + 8, y, "V"); for (let r = 1; r <= 5; r++) { P(x - 1, y + r, "V"); P(x, y + r, "V"); } H(x, x + 7, y + 1, "V"); }
};
const ribbons = (g, x, y, f, wind) => { // three bright strands from the handlebar
  const s = f % 2;
  ["y", "v", "n"].forEach((c, i) => {
    if (wind) for (let k = 0; k < 8; k++) px(g, x - k, y - 2 + i * 2 + Math.round(Math.sin((k + f * 2 + i * 2) / 1.3) + k / 4), c);
    else line(g, x + 2 * i, y, x + 2 * i - 2 - s, y + 5 - i, c);
  });
};
const bikeFrame = (o, f) => {
  const g = grid(BW, BH), [P, H] = pen(g), push = f >= 5, turn = push ? f - 5 : f % 4, coat = o.cold ? o.coat : o.rain ? "y" : o.shirt;
  const leg = o.girl && !o.cold ? "s" : "L";
  wheel(g, 9, 24, turn); wheel(g, 23, 24, turn);
  line(g, 9, 24, 12, 21, "r"); line(g, 12, 21, 20, 20, "r"); line(g, 12, 21, 15, 24, "r"); line(g, 15, 24, 20, 20, "r"); line(g, 23, 24, 20, 18, "r"); line(g, 9, 24, 15, 24, "r");
  H(10, 13, 21, "k"); H(19, 21, 17, "k");
  for (let y = 20; y <= 22; y++) H(24, 27, y, "l"); H(24, 27, 20, "a"); for (const [x, y] of [[25, 18], [26, 19], [27, 17]]) { P(x, y, "F"); P(x, y - 1, "e"); }
  if (!push) {
    const [fx, fy] = [[16, 24], [15, 25], [13, 24], [15, 22]][turn];
    limb(g, 12, 20, 16, 21, "L"); limb(g, 16, 21, fx, fy, leg); H(fx, fx + 2, fy + 1, "k");
    for (let y = 16; y <= 20; y++) H(11, 15, y, coat);
    kidHead(g, 9, 10, o);
    limb(g, 14, 17, 17, 19, coat); limb(g, 17, 19, 19, 18, coat); hand(g, 19, 17);
    if (o.cold) { H(11, 16, 16, "S"); H(10, 11, 17, "S"); }
  } else {
    const [a, b] = [[-1, 1], [0, 0], [1, -1], [0, 0]][turn];
    limb(g, 7, 21, 7 + a, 25, leg); limb(g, 10, 21, 10 + b, 25, leg); H(7 + a, 9 + a, 26, "k"); H(10 + b, 12 + b, 26, "k");
    for (let y = 16; y <= 21; y++) H(6, 11, y, coat);
    kidHead(g, 4, 10, o);
    limb(g, 10, 17, 15, 19, coat); limb(g, 15, 19, 19, 18, coat); hand(g, 19, 17);
    if (o.cold) { H(6, 11, 16, "S"); H(5, 6, 17, "S"); }
  }
  ribbons(g, 20, 19, f, o.wind);
  if (f === 4) { H(21, 22, 15, "Z"); H(20, 23, 16, "B"); }
  return out(g);
};
const scootFrame = (o, f) => {
  const g = grid(BW, BH), [P, H] = pen(g), push = f >= 5, coat = o.cold ? o.coat : o.rain ? "y" : o.shirt, turn = f % 4;
  const small = (cx) => { for (let a = 0; a < 12; a++) { const t = (a / 12) * 2 * Math.PI; px(g, Math.round(cx + 1.8 * Math.cos(t)), Math.round(25 + 1.8 * Math.sin(t)), "9"); } };
  small(9); small(24);
  const leg = o.cold ? "L" : "s";
  H(9, 22, 25, "r"); line(g, 24, 25, 22, 16, "k"); line(g, 23, 25, 21, 16, "k"); H(20, 23, 15, "k");
  for (const [x, y] of [[23, 20], [24, 22]]) { P(x, y, "F"); P(x + 1, y - 1, "e"); }
  // standing on the deck: two legs under the skirt, the back one pushing off
  const back = push ? [-1, 0, 1, 0][turn] : [0, -2, -4, -1][turn], step = push || turn === 0 ? 24 : 26;
  for (const x of [14, 15]) line(g, x, 21, x, 23, leg); H(14, 17, 24, "k");
  line(g, 11, 21, 11 + back, step - 1, leg); line(g, 10, 21, 10 + back, step - 1, leg); H(10 + back, 12 + back, step, "k");
  for (let y = 17; y <= 19; y++) H(10, 15, y, coat);
  H(10, 15, 20, "K");
  kidHead(g, 7, 11, o);
  limb(g, 14, 18, 17, 19, coat); limb(g, 17, 19, 19, 16, coat); hand(g, 20, 15);
  if (o.cold) { H(10, 16, 17, "S"); H(9, 10, 18, "S"); }
  ribbons(g, 24, 16, f, o.wind);
  if (f === 4) { H(22, 23, 12, "Z"); H(21, 24, 13, "B"); }
  return out(g);
};
const KIDS = [
  { make: bikeFrame, hair: "a", shirt: "J", coat: "5" },
  { make: bikeFrame, hair: "Y", shirt: "V", coat: "X", girl: true },
  { make: scootFrame, hair: "b", shirt: "P", coat: "3", girl: true },
];
const kidSheet = (k, o = {}) => Array.from({ length: 9 }, (_, f) => k.make({ ...k, ...o }, f));
MB_PAL.Y = "#b8793a";

// ---- small things
const NOTE = ["...kk", "...k.k", "...k..", "...k..", ".kkk..", "kkkk..", ".kk..."].map((r) => r.slice(0, 6).padEnd(6, "."));
const NOTE_PAL = { ...PAL, o: "#ffffff", k: "#33324a" };
const PASTRY = ["TQT", "TTT"]; // a small bun
const PUFF = [".nnn..", "nnnnnn", ".nnnn."];
const ROOSTER = (f) => {
  const g = grid(14, 12), [P, H] = pen(g), up = f === 2 ? 2 : 0;
  for (let y = 5; y <= 8; y++) H(3, 9, y, "w"); line(g, 3, 5, 0, 1, "e"); line(g, 3, 6, 0, 3, "u"); line(g, 4, 5, 2, 2, "e");
  for (let y = 3 - up; y <= 5; y++) H(8, 10, y, "w");
  H(8, 9, 1 - up + (f === 2 ? 1 : 1), "r"); P(9, 2 - up, "r"); P(10, 5, "r");
  if (f === 0) H(9, 10, 3, "k"); else P(9, 3 - up, "k");
  if (f === 2) { P(11, 1, "y"); P(12, 0, "y"); P(11, 3, "y"); P(12, 4, "y"); } else { H(11, 12, 3, "y"); P(11, 4, "y"); }
  for (const x of [5, 7]) { P(x, 9, "y"); P(x, 10, "y"); H(x, x + 1, 11, "y"); }
  return out(g);
};
const CAT = (f) => { // 0 asleep, 1 awake, 2 stretch, 3 4 walking, 5 looking into a bell
  const g = grid(20, 12), [P, H] = pen(g), head = (x, y, shut) => {
    for (let r = 0; r <= 4; r++) H(x, x + 5, y + r, "Y"); P(x, y - 1, "Y"); P(x + 5, y - 1, "Y");
    if (shut) { H(x + 1, x + 2, y + 2, "k"); H(x + 4, x + 5, y + 2, "k"); } else { P(x + 1, y + 2, "k"); P(x + 4, y + 2, "k"); }
    H(x + 2, x + 3, y + 3, "P");
  };
  if (f === 0) { for (let y = 7; y <= 11; y++) H(3, 14, y, "Y"); H(5, 12, 6, "Y"); line(g, 2, 11, 9, 11, "a"); head(11, 7, true); }
  else if (f === 1) { for (let y = 7; y <= 11; y++) H(3, 13, y, "Y"); line(g, 2, 10, 0, 6, "Y"); head(12, 3, false); }
  else if (f === 2) { line(g, 3, 5, 2, 1, "Y"); for (let y = 4; y <= 7; y++) H(3, 7, y, "Y"); for (let y = 6; y <= 9; y++) H(7, 12, y, "Y"); H(3, 4, 11, "Y"); for (let y = 8; y <= 11; y++) H(3, 4, y, "Y"); H(11, 18, 11, "Y"); head(12, 5, true); }
  else if (f === 5) { for (let y = 6; y <= 9; y++) H(3, 10, y, "Y"); for (let y = 9; y <= 11; y++) { H(3, 4, y, "Y"); H(8, 9, y, "Y"); } line(g, 3, 6, 0, 2, "Y"); line(g, 10, 6, 14, 2, "Y"); line(g, 10, 7, 14, 3, "Y"); head(13, 1, false); }
  else { for (let y = 5; y <= 8; y++) H(3, 12, y, "Y"); line(g, 3, 5, 1, 0, "Y"); const s = f === 3 ? 1 : -1; for (let y = 9; y <= 11; y++) { P(4 + s, y, "Y"); P(6 - s, y, "Y"); P(10 + s, y, "Y"); P(12 - s, y, "Y"); } head(12, 2, false); }
  return out(g);
};
// The instruments at rest, lying flat, and the tuba standing on its bow with the bell up.
const lying = (w, h, draw) => { const g = grid(w, h); draw(g, pen(g)[1]); return out(g); };
const LYING = {
  trumpet: lying(16, 6, (g, H) => { H(0, 11, 2, "B"); H(3, 10, 4, "B"); for (const x of [4, 6, 8]) for (let y = 0; y <= 4; y++) px(g, x, y, "D"); for (let x = 12; x <= 15; x++) for (let y = 3 - (x - 11); y <= 2 + (x - 11); y++) px(g, x, Math.min(5, Math.max(0, y)), x === 15 ? "D" : "B"); }),
  horn: lying(16, 8, (g, H) => { disc(g, 6, 4, 5, 3, "B"); disc(g, 6, 4, 3, 1, "."); H(3, 9, 4, "D"); for (let x = 11; x <= 15; x++) for (let y = 4 - (x - 11) + 1; y <= 4 + (x - 11) - 1; y++) px(g, x, y, x === 15 ? "D" : "B"); H(10, 11, 4, "B"); }),
  trombone: lying(30, 9, (g, H) => { H(3, 20, 2, "B"); [[0, 4], [1, 3], [2, 2], [3, 1]].forEach(([x, r]) => { for (let y = 2 - Math.min(2, r); y <= 2 + r; y++) px(g, x, y, x ? "B" : "D"); }); px(g, 20, 3, "B"); px(g, 20, 4, "B"); H(10, 28, 5, "B"); H(8, 28, 8, "B"); for (let y = 5; y <= 8; y++) px(g, 29, y, "D"); px(g, 15, 6, "D"); px(g, 15, 7, "D"); }),
  tuba: lying(18, 24, (g, H) => {
    for (const [y, a, b] of [[0, 1, 16], [1, 2, 15], [2, 4, 13], [3, 5, 12]]) H(a, b, y, y ? "B" : "D");
    for (let y = 4; y <= 10; y++) { H(7, 10, y, "B"); px(g, 10, y, "D"); }
    disc(g, 8, 16, 6, 6, "B"); disc(g, 8, 16, 3, 3, "D"); disc(g, 8, 16, 2, 2, "B"); H(6, 11, 23, "D"); line(g, 2, 8, 2, 14, "D"); line(g, 2, 8, 6, 6, "D");
  }),
};
const CAP = [".44444.", "4444444", "kkkkkkkkk".slice(0, 7)];
const CLOTH = ["..VVVVVVVVV..", "VVVVVVVVVVVVV", "VV.........VV"]; // hanging over the bell's rim

const art = (frames, o) => ({ frames, pal: MB_PAL, ...o });
const ART = {
  ...Object.fromEntries(MEN.flatMap((o, i) => VARIANTS.map((v) => [`m${i}${v}`, art(sheet(o, v))]))),
  snow: art(POSES.map((p) => snowTop(manFrame(MEN[1], p))), { ring: false }),
  snowStout: art(POSES.map((p) => snowTop(manFrame(MEN[4], p))), { ring: false }),
  old: art(sheet(OLDMAN, "")), oldrain: art(sheet(OLDMAN, "rain")), oldcold: art(sheet(OLDMAN, "cold")),
  host: art(sheet(HOST, "")), hostrain: art(sheet(HOST, "rain")),
  hostcold: art(sheet(HOST, "cold")), womancold: art([0, 1, 2].map((f) => womanFrame(f, { cold: true }))),
  woman: art([0, 1, 2].map((f) => womanFrame(f))), womanrain: art([0, 1, 2].map((f) => womanFrame(f, { rain: true }))),
  gran: art([0, 1].map(granFrame)),
  ...Object.fromEntries(KIDS.flatMap((k, i) => [["", {}], ["rain", { rain: true }], ["wind", { wind: true }], ["cold", { cold: true }]].map(([v, o]) => [`k${i}${v}`, art(kidSheet(k, o))]))),
  ...Object.fromEntries(KIDS.map((k, i) => [`ksnow${i}`, art(kidSheet(k, { cold: true }).map(snowKid), { ring: false })])),
  note: art([NOTE], { pal: NOTE_PAL }), bigNote: art([NOTE], { pal: NOTE_PAL, scale: 3 }),
  pastry: art([PASTRY]), puff: art([PUFF], { pal: { ...PAL, o: "#8fa6bd" } }),
  rooster: art([0, 1, 2].map(ROOSTER)), cat: art([0, 1, 2, 3, 4, 5].map(CAT)),
  lyingTrumpet: art([LYING.trumpet]), lyingHorn: art([LYING.horn]), lyingTrombone: art([LYING.trombone]), tubaRest: art([LYING.tuba]),
  capHung: art([CAP]), cloth: art([CLOTH]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
// The scenes of a window, the one that opens first.
function sceneOf(ctx) {
  if (ctx.part !== "day") return [];
  if (ctx.phase === "dawn") return ["climb", "sunrise"];
  if (ctx.phase === "morning") return ["sunrise", "march", "serenade"];
  if (ctx.phase === "afternoon") return ["rest"];
  return [];
}
function planOf(ctx, st = {}) {
  const f = ctx.family, t = ctx.temperature, storm = WILD(f), rain = f === "rain" || storm, frost = ctx.band === "freezing";
  let scene = "none";
  const list = sceneOf(ctx);
  if (ctx.phase === "dawn" && list.length) scene = st.dawns ? "sunrise" : "climb";
  else if (ctx.phase === "morning" && list.length) scene = !st.seen ? "sunrise" : (st.turns || 0) % 2 ? "serenade" : "march";
  else if (list.length) scene = "rest";
  const hot = Number.isFinite(t) ? t >= 25 : ctx.band === "hot";
  return {
    scene, morning: ctx.phase === "morning", door: (st.serenades || 0) % 2 ? "door" : "window",
    rain, storm, wind: windOf(ctx) >= 2, fog: f === "fog", snow: f === "snow", frost,
    coat: rain ? "rain" : f === "snow" || frost ? "cold" : hot ? "hot" : "", hot: hot && !rain, dim: ctx.phase === "dawn",
  };
}
// How far each man's instrument reaches ahead of him and his back behind him, in px from his middle.
const REACH = [28, 28, 28, 54, 34], BACK = [10, 10, 10, 10, 14];
// Places in a row: all facing the same way, no bell, slide or elbow in the next man.
const rowOf = (who) => who.reduce((xs, i, k) => { if (k) xs.push(xs[k - 1] + REACH[who[k - 1]] + BACK[i] + 4); return xs; }, [0]);
// The same in a file (each one reaches towards the man ahead of him).
const fileOf = (who) => who.reduce((xs, i, k) => { if (k) xs.push(xs[k - 1] + REACH[i] + BACK[who[k - 1]] + 4); return xs; }, [0]);
// Where the band stands on a card w px wide (pure): five where they fit (three under 300 px, none under
// 180), each one's place right of the first and the room the whole row takes.
function bandOn(w) {
  if (w < 180) return null;
  const who = w < 300 ? [0, 2, 4] : [0, 1, 2, 3, 4], xs = rowOf(who), span = xs[xs.length - 1];
  return { who, xs, mid: Math.round(w / 2 - 12), span };
}
// The hill (pure): HH high at the plateau from `a` to `b`, rounded down over RAMP px to the card's edge.
const HH = 26, RAMP = 46;
const hillUp = (x, a, b) => {
  const d = x < a ? a - x : x > b ? x - b : 0;
  if (d >= RAMP) return 0;
  const crown = d ? 0 : Math.sin((Math.PI * (x - a)) / Math.max(1, b - a)) * 5; // a round top
  return Math.round(HH * Math.cos((d / RAMP) * (Math.PI / 2)) ** 1.2 + crown);
};

// ---- the scenery, drawn as shapes
const svg = (w, h, body) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" style="position:absolute;left:0;top:0;overflow:visible">${body}</svg>`;
const rect = (x, y, w, h, fill, more = "") => `<rect x="${Math.round(x)}" y="${Math.round(y)}" width="${Math.round(w)}" height="${Math.round(h)}" fill="${fill}" ${more}/>`;
const cockAt = (a) => Math.max(0, a - 44);
const house = (x, base, lit, dawn, glow) => {
  const win = lit ? (dawn ? "#ffd76a" : "#9fd0ee") : dawn ? "#3b4150" : "#6f8f52";
  return rect(x, base - 10, 22, 10, "#efe3c6", 'stroke="#5a4636"') + `<path d="M${x - 3} ${base - 10}L${x + 11} ${base - 18}L${x + 25} ${base - 10}Z" fill="#b5533c" stroke="#5a2c22"/>` +
    (lit && dawn ? `<circle cx="${x + 11}" cy="${base - 5}" r="9" fill="#ffd76a" opacity="${glow}"/>` : "") +
    rect(x + 7, base - 8, 8, 6, win, `data-win="${lit ? "lit" : "shut"}"`) + (lit ? rect(x + 10, base - 8, 2, 6, "#8a6a40") : rect(x + 10, base - 8, 1, 6, "#2f3a24"));
};
function drawHill(box) {
  const S = sprites(), d = box.data, w = box.w, base = box.h - 2, a = d.a - box.x, b = d.b - box.x;
  let path = `M${a - RAMP} ${base}`;
  for (let x = a - RAMP; x <= b + RAMP; x += 4) path += `L${x} ${base - hillUp(x, a, b)}`;
  path += `L${b + RAMP} ${base}Z`;
  let s = `<path d="${path}" fill="#6f9d48" fill-opacity="0.5" stroke="#3f6230" stroke-width="2" data-hill/>`;
  for (let x = a; x < b; x += 23) s += rect(x, base - 12 + (x % 3) * 2, 4, 2, "#8fbb5c");
  if (d.snow) s += `<path d="M${a - 14} ${base - HH + 5}L${a} ${base - HH}L${(a + b) / 2} ${base - HH - 5}L${b} ${base - HH}L${b + 14} ${base - HH + 5}" fill="none" stroke="#eef4fb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" data-snowhill/>`;
  const left = Math.max(2, a - RAMP - 14), right = Math.min(w - 26, b + 6);
  s += house(left + 2, base, d.lit > 0, d.dawn, 0.3) + house(right - 28, base, false, d.dawn, 0) + house(right, base, d.lit > 1, d.dawn, 0.3);
  // the rooster's fence, on the slope left of the band
  const fx = cockAt(a);
  s += rect(fx, base - 9, 30, 2, "#8b5a2e") + [0, 10, 20, 28].map((k) => rect(fx + k, base - 12, 3, 12, "#8b5a2e")).join("");
  let html = svg(w, box.h, s);
  html += frameHtml(S.rooster, d.cock, fx + 2, base - 11 - S.rooster.h + 2, { attrs: 'data-rooster' });
  if (d.fog) {
    let m = `<defs><radialGradient id="mb-fog"><stop offset="0.35" stop-color="#eef2f6" stop-opacity="0.95"/><stop offset="1" stop-color="#eef2f6" stop-opacity="0"/></radialGradient></defs>`;
    for (let x = left - 20, i = 0; x < right + 40; x += 22, i++) m += `<ellipse cx="${x}" cy="${base - 4 - ((i * 7) % 9)}" rx="${30 + ((i * 11) % 17)}" ry="${11 + ((i * 5) % 7)}" fill="url(#mb-fog)" data-fog/>`;
    for (const [x, on] of [[left + 13, d.lit > 0], [right + 11, d.lit > 1]]) if (on) m += `<circle cx="${x}" cy="${base - 5}" r="5" fill="#ffd76a" opacity="0.55"/>`;
    html += svg(w, box.h, m);
  }
  box.el.innerHTML = html;
}
// The barn's doorway (a storm): the row stands inside it.
function drawBarn(box) {
  const d = box.data, w = box.w, base = box.h - 2, a = d.a - box.x, b = d.b - box.x, top = base - 66;
  box.el.innerHTML = svg(w, box.h,
    `<path d="M${a - 14} ${top + 8}L${(a + b) / 2} ${top - 10}L${b + 14} ${top + 8}Z" fill="#6a3d2a" stroke="#3a2016"/>` +
    rect(a, top + 8, b - a, base - top - 8, "rgba(40,28,18,0.4)", "data-doorway") +
    [a - 10, b].map((x) => rect(x, top + 6, 10, base - top - 6, "#8a5a36", 'stroke="#4a2c18"')).join("") + rect(a - 10, top + 6, b - a + 20, 6, "#5a3820"));
}
// A house front at the serenade: the wall in a light wash, its window or door, and eaves in rain.
function drawHome(box) {
  const S = sprites(), d = box.data, w = box.w, base = box.h - 2, c = d.cx - box.x;
  const dl = d.kind === "door" ? 62 : 34, dr = d.kind === "door" ? 38 : 34, top = (dr - dl) / 2;
  let s = rect(c - dl, base - 64, dl + dr, 64, "rgba(231,214,176,0.45)", 'stroke="#8a6f4a"') + `<path d="M${c - dl - 6} ${base - 63}L${c + top} ${base - 80}L${c + dr + 6} ${base - 63}Z" fill="#a9503a" stroke="#5a2c22"/>`;
  if (d.kind === "door") { // a wide double door, from jamb to jamb
    const jl = c - 52, jr = c + 28;
    if (d.open) s += rect(jl, base - 58, jr - jl, 58, "rgba(60,38,20,0.45)", 'data-door="open"') + [jl - 7, jr].map((x) => rect(x, base - 58, 7, 58, "#7a4a2a", 'stroke="#3c2414"')).join("");
    else s += rect(jl, base - 58, jr - jl, 58, "#7a4a2a", 'data-door="shut" stroke="#3c2414"') + rect((jl + jr) / 2 - 1, base - 58, 2, 58, "#3c2414") + [-9, 5].map((k) => rect((jl + jr) / 2 + k, base - 28, 4, 4, "#f2c443")).join("");
    s += rect(jl - 8, base - 62, jr - jl + 16, 4, "#6a4a2a");
  } else {
    s += rect(c - 18, base - 58, 36, 32, d.open ? "rgba(60,38,20,0.5)" : "#86a9c4", `data-window="${d.open ? "open" : "shut"}" stroke="#6a4a2a" stroke-width="2"`);
    if (d.open) s += rect(c - 30, base - 58, 11, 32, "#5c8a66") + rect(c + 19, base - 58, 11, 32, "#5c8a66");
    else s += rect(c - 1, base - 58, 3, 32, "#f1efe6") + rect(c - 18, base - 44, 36, 3, "#f1efe6");
  }
  let html = svg(w, box.h, s);
  if (d.open && d.kind === "window") html += frameHtml(S.gran, d.clap, c - S.gran.w / 2, base - 26 - S.gran.h + 2, { attrs: 'data-gran' });
  if (d.kind === "window") html += svg(w, box.h, rect(c - 22, base - 26, 44, 5, "#b98a5a", 'stroke="#6a4a2a"'));
  if (d.eaves) html += svg(w, box.h, [d.a, d.b - 4].map((p) => rect(p - box.x, base - 66, 4, 66, "rgba(122,74,42,0.75)")).join("") + rect(d.a - box.x - 4, base - 72, d.b - d.a + 8, 8, "#a9503a", 'data-eaves stroke="#5a2c22"'));
  box.el.innerHTML = html;
}
function drawGate(box) { // a tall courtyard gate under its little roof, the leaf open
  const base = box.h - 2, x = box.data.x - box.x;
  box.el.innerHTML = svg(box.w, box.h,
    rect(x, base - 60, 28, 60, "rgba(60,38,20,0.5)", "data-gate") +
    [x - 7, x + 28].map((k) => rect(k, base - 62, 7, 62, "#8b5a2e", 'stroke="#4a2c18"')).join("") +
    `<path d="M${x - 13} ${base - 60}L${x + 14} ${base - 70}L${x + 41} ${base - 60}Z" fill="#a9503a" stroke="#5a2c22"/>`);
}
// The instruments resting by a wall: the wall with its eaves, the bench, four on it and the tuba beside it.
function drawRest(box) {
  const S = sprites(), d = box.data, w = box.w, base = box.h - 2, x = d.x - box.x;
  let s = rect(x - 8, base - 62, 240, 62, "rgba(231,214,176,0.45)", 'stroke="#8a6f4a"') + rect(x - 16, base - 70, 256, 8, "#a9503a", 'data-eaves stroke="#5a2c22"');
  s += rect(x, base - 25, 198, 4, "#a9743f", 'stroke="#4a2c18"') + [x + 4, x + 190].map((k) => rect(k, base - 21, 4, 21, "#6a4220")).join("");
  let html = svg(w, box.h, s);
  const put = (sp, px0, y, name) => imgHtml(sp, px0, y, { attrs: `data-rest="${name}"` });
  const on = (sp, at, name) => put(sp, x + at, base - 25 - sp.h + 2, name);
  html += on(S.lyingTrombone, 0, "trombone") + on(S.lyingTrumpet, 72, "trumpet") + on(S.lyingTrumpet, 116, "trumpet2") + on(S.lyingHorn, 160, "horn");
  const tx = x + 206, ty = base - S.tubaRest.h + 2;
  html += put(S.tubaRest, tx, ty, "tuba") + put(S.capHung, tx + S.tubaRest.w - 18, ty - 3, "cap");
  box.el.innerHTML = html;
}
// A piece of scenery on card el: → the decoration.
const scenery = (run, id, card, h, data, draw) => run.decorate({
  id, zone: "top", h, inset: 0, sink: 2, slide: false, data, pick: (cs) => cs.filter((c) => c.el === card.el), draw,
  grow: (box) => fadeIn(box, 600), leave: fadeOut,
});
// Take the scenery away (all but keep).
const strike = (run, keep) => DECOR.list.slice().forEach((d) => { if (d.run === run && /^mb-/.test(d.id) && d.id !== keep) DECOR.retire(d); });
const set = (d, o) => { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } };

// ---- the band
const inView = (x) => Math.max(20, Math.min(innerWidth - 20, x));
// the names the self-test looks for, written out for the conformance check
const BANDSMAN = { name: "bandsman" };
const HILL = { id: "mb-hill" };
function bandsman(X, i) {
  const { C, S, run, P } = X;
  const a = C.actor(S[`m${i}${P.coat}`], BANDSMAN.name, { dress: (el) => {
    const look = LOOKS.of(X.ctx);
    LOOKS.dress(run, el, { ...look, acc: look.acc === "snow" ? "snow" : null, sweat: false }, { umbrella: null, mouth: [8, 22], strips: { snow: i === 4 ? S.snowStout : S.snow }, glow: 90 });
  } });
  a.el.dataset.n = i;
  a.i = i;
  return a;
}
// The others in the cold: breath at the mouth, snow on the head.
function weathered(X, el, mouth, snow) {
  const look = LOOKS.of(X.ctx);
  LOOKS.dress(X.run, el, { ...look, acc: look.acc === "snow" ? "snow" : null, sweat: false }, { umbrella: null, mouth, strips: { snow } });
}
// Rising notes from the bells, and in a frost their breath, until stop() is called.
const bellAt = (i) => [[26, 14], [26, 14], [20, 2], [24, 2], [22, -2]][i];
function playNotes(X, list, clear) {
  let on = true, beat = 0;
  const { run, S, P } = X, tick = () => {
    if (!on || run.dead || X.C.halted) return;
    list.forEach((a, k) => {
      const tuba = a.i === 4;
      if ((beat + k) % (tuba ? 4 : 2)) return;
      const p = actorAt(a.el);
      if (!p || !shown(a.el)) return;
      const [dx, dy] = bellAt(a.i), x = p.x + p.d * dx, y = p.top + dy + 8;
      const sink = P.fog && (beat + k * 2) % 4 === 0; // in fog some go down into the white
      rise(run, run.stage, tuba ? S.bigNote : S.note, x, y, { up: sink ? -44 : 34, ms: sink ? 2800 : tuba ? 2600 : 1700, dx: P.wind ? 34 : sink ? p.d * 22 : p.d * 4, clear: sink || clear });
      if (P.frost) rise(run, run.stage, S.puff, x, y + 10, { up: 8, ms: 900, dx: p.d * 8, clear });
    });
    beat++;
    run.later(420, tick);
  };
  tick();
  return () => { on = false; };
}
// Fade a figure in or out, never waiting on it.
const fadeAfter = (X, a, ms, from, to, over = 500) => X.run.later(Math.max(0, ms), () => { if (!X.C.halted) X.run.fx(a.el, [{ opacity: from }, { opacity: to }], { duration: over, fill: "forwards" }); });
// Walk along a path over the hill (feet follow it), or flat.
function go(X, a, x1, frames = null) {
  const { C } = X, x0 = a.x, d = Math.sign(x1 - x0) || a.d, ms = (Math.abs(x1 - x0) / a.speed) * 1000;
  if (ms < 30) return Promise.resolve(!C.halted);
  if (frames) C.cycle(a, frames, 4, a.cycle, d); else C.pose(a, -1, d);
  const n = Math.max(2, Math.ceil(Math.abs(x1 - x0) / 8)), kf = [];
  for (let k = 0; k <= n; k++) { const x = x0 + ((x1 - x0) * k) / n; kf.push(C.at(a, x, X.yAt(x))); }
  a.x = x1; a.y = X.yAt(x1);
  return C.move(a.el, kf, ms);
}
// In at the card's end, fading in on its edge, after `delay` ms.
function comeIn(X, a, x0, x1, delay, frames) {
  a.x = x0; a.y = X.yAt(x0);
  X.C.place(a, x0, a.y, x1 > x0 ? 1 : -1);
  X.C.pose(a, F.stand);
  a.el.style.opacity = "0";
  return X.C.wait(delay).then((ok) => { if (!ok) return false; fadeAfter(X, a, 0, 0, 1); return go(X, a, x1, frames); });
}
// Out at the other end: fade as the end comes near.
function goOff(X, a, x1, delay, frames) {
  return X.C.wait(delay).then((ok) => {
    if (!ok) return false;
    fadeAfter(X, a, (Math.abs(x1 - a.x) / a.speed) * 1000 - 450, 1, 0, 450);
    return go(X, a, x1, frames);
  });
}
// a walks to x1 out of a doorway or back into it: whatever of it is beyond the jamb at `cut` is not there
// (side -1: the jamb is on its left, +1: on its right). `keep`: stay cut there (it ends behind the jamb).
function through(X, a, x1, cut, side, ms, frames, keep = false) {
  const { C } = X, x0 = a.x, n = Math.ceil(ms / 80), kf = [];
  const clip = (x) => {
    const cover = Math.round(side < 0 ? cut - (x - a.w / 2) : x + a.w / 2 - cut);
    return side < 0 ? `inset(-60px -60px -60px ${cover}px)` : `inset(-60px ${cover}px -60px -60px)`;
  };
  for (let k = 0; k <= n; k++) { const x = x0 + ((x1 - x0) * k) / n; kf.push({ ...C.at(a, x, a.y), clipPath: clip(x) }); }
  C.cycle(a, ...frames);
  a.el.style.clipPath = clip(x0);
  a.x = x1;
  return C.move(a.el, kf, ms).then((ok) => { if (ok) a.el.style.clipPath = keep ? clip(x1) : "none"; return ok; });
}
const pose = (X, list, f, dir) => list.forEach((a) => X.C.pose(a, f, dir));
const capsOn = (X, list) => { if (X.P.wind) pose(X, list, F.capHold, 1); };
const cloth = (X, a) => (X.P.rain && a.i === 4 ? X.run.wear(a.el, X.S.cloth, 45 + XR * 2, 10, "cloth") : null);
const uncloth = (a) => a.el.querySelector('[data-look="cloth"]')?.remove();

// ---- the hill: the climb and the sunrise
function hillStage(X, card, B) {
  const a = card.left + B.mid - B.span / 2, left = Math.round(a), b = left + B.span;
  const storm = X.P.storm, edge = card.top;
  X.yAt = storm ? () => edge : (x) => edge - hillUp(x, left - 16, b + 20);
  const d = scenery(X.run, storm ? "mb-barn" : HILL.id, card, storm ? 90 : 62, { a: storm ? left - 28 : left - 16, b: storm ? b + 30 : b + 20, lit: 0, cock: 0, dawn: X.P.dim, snow: X.P.snow || X.P.frost, fog: X.P.fog }, storm ? drawBarn : drawHill);
  return { d, a: left - 16, xs: B.xs.map((x) => left + x), left, b, R: inView(card.left + card.width - 16), L: inView(card.left + 10) };
}
async function climb(X, card, B) {
  const { C } = X, H = hillStage(X, card, B);
  const men = B.who.map((i) => bandsman(X, i));
  const R = H.R;
  C.wait(3000).then((ok) => ok && set(H.d, { cock: 1 }));
  await Promise.all(men.map(async (a, k) => {
    const last = a.i === 4;
    if (!(await comeIn(X, a, R, last ? H.b + 20 : H.xs[k], ((k * 52) / a.speed) * 1000))) return;
    if (last) {
      C.pose(a, F.knee, -1);
      if (!(await C.wait(2200))) return;
      await go(X, a, H.xs[k]);
    }
    C.pose(a, F.stand, -1);
  }));
  return (await C.wait(1500)) ? { H, men } : null;
}
// came: the climb's own men on their hill, who stay for the sunrise.
async function sunrise(X, card, B, D, came) {
  const { C, S, run, P } = X, H = came ? came.H : hillStage(X, card, B);
  const men = came ? came.men : B.who.map((i) => bandsman(X, i)), first = men[0], tuba = men[men.length - 1];
  if (!came) { // from both of the card's ends, up over the hill's sides (or into the barn), the farthest first
    const half = Math.ceil(men.length / 2);
    await Promise.all(men.map((a, k) => {
      const onLeft = k < half, speed = a.speed;
      a.speed = 60;
      return comeIn(X, a, onLeft ? Math.min(H.L, H.xs[k] - 34) : Math.max(H.R, H.xs[k] + 34), H.xs[k], (onLeft ? half - 1 - k : k - half) * 800).then((ok) => { a.speed = speed; if (ok) C.pose(a, F.stand, 1); });
    }));
    if (C.halted) return false;
  }
  men.forEach((a) => { C.pose(a, F.back, 1); cloth(X, a); });
  if (!(await C.wait(came ? 2200 : 1200))) return false;
  C.pose(first, F.count, 1);
  if (!(await C.wait(2000))) return false;
  pose(X, men, F.low, 1);
  if (P.frost) {
    pose(X, men, F.blow, 1);
    if (!(await C.wait(1400))) return false;
    pose(X, men, F.valves, 1);
    if (!(await C.wait(900))) return false;
  } else if (!(await C.wait(600))) return false;
  men.forEach(uncloth);
  diaryMark(D, "seen");
  men.forEach((a, k) => C.cycle(a, F.play, 2, a.i === 3 ? 1400 : 900 + k * 40, 1));
  const stop = playNotes(X, men, false);
  try {
    if (!(await C.wait(2600))) return false;
    set(H.d, { lit: 1 });
    if (!(await C.wait(1600))) return false;
    set(H.d, { lit: 2 });
    if (!(await C.wait(900))) return false;
    set(H.d, { cock: 2 });
    run.later(1700, () => set(H.d, { cock: 1 }));
    if (!P.storm) {
      rise(run, run.stage, S.note, card.left + cockAt(H.a - card.left) + 30, card.top - 34, { up: 18, ms: 1400, dx: 8 });
    }
    if (!(await C.wait(2800))) return false;
  } finally { stop(); }
  pose(X, men, F.low, 1);
  capsOn(X, men);
  men.forEach((a) => cloth(X, a));
  if (!(await C.wait(1200))) return false;
  C.pose(first, F.nod, 1);
  if (!(await C.wait(500))) return false;
  C.pose(first, F.low, 1);
  if (!(await C.wait(400))) return false;
  C.pose(first, F.nod, 1);
  if (!(await C.wait(500))) return false;
  C.pose(first, F.low, 1);
  for (let n = 0; n < (P.hot ? 2 : 1); n++) {
    C.pose(tuba, F.pocket, 1);
    if (!(await C.wait(500))) return false;
    for (let k = 0; k < 4; k++) { C.pose(tuba, F.brow + (k % 2), 1); if (!(await C.wait(400))) return false; }
    C.pose(tuba, F.pocket, 1);
    if (!(await C.wait(400))) return false;
  }
  C.pose(tuba, F.stand, 1);
  await Promise.all(men.map((a, k) => goOff(X, a, Math.min(H.L, a.x - 34), ((k * 48) / a.speed) * 1000)));
  return true;
}

// ---- the street: the march and the serenade
function kids(X) {
  const { C, S, run, P } = X;
  return KIDS.map((_, i) => {
    const a = C.actor(S[`k${i}${P.rain ? "rain" : P.coat === "cold" ? "cold" : P.wind ? "wind" : ""}`], "child", { speed: 36, cycle: 560, dress: (el) => weathered(X, el, [4, 16], S[`ksnow${i}`]) });
    a.el.dataset.kid = i;
    a.i = i;
    return a;
  });
}
// Walk the legs [y, x0, x1] one after the other, leftwards: in at each card's right end, off at its left.
async function over(X, a, legs, delay, frames) {
  const { C } = X;
  if (!(await C.wait(delay))) return false;
  for (const [y, x0, x1] of legs) {
    const ms = ((x0 - x1) / a.speed) * 1000;
    C.place(a, x0, y, -1);
    C.cycle(a, frames, 4, a.cycle, -1);
    fadeAfter(X, a, 0, 0, 1, 400);
    fadeAfter(X, a, ms - 400, 1, 0, 400);
    if (!(await C.move(a.el, [C.at(a, x0, y), C.at(a, x1, y)], ms))) return false;
    a.x = x1;
  }
  return true;
}
// next: a second card further down, where the file walks on.
async function march(X, card, next) {
  const { C, S, run, P } = X, speed = 38;
  const B = bandOn(card.width) || bandOn(180), on = next ? [card, next] : [card], last = on[on.length - 1];
  // the gate stands a little in from the card's end: the file passes it and goes off the end
  const gx = Math.round(last.left + Math.max(20, Math.min(60, last.width * 0.12))), door = gx + 44;
  const legs = on.map((c, i) => [c.top, inView(c.left + c.width - 14), inView(c.left + (i < on.length - 1 ? 14 : 2))]);
  scenery(run, "mb-gate", last, 72, { x: gx }, drawGate);
  const old = C.actor(S[P.rain ? "oldrain" : P.coat === "cold" ? "oldcold" : "old"], "old-man", { dress: (el) => weathered(X, el, [8, 22], S.snow) });
  C.place(old, gx - 14, last.top, 1); C.pose(old, F.stand);
  old.el.style.opacity = "0";
  const arrived = C.wait(700).then((ok) => { if (!ok) return false; old.el.style.opacity = "1"; const done = through(X, old, door, gx, -1, 1800, [0, 4, 520, 1]); return done.then((k) => { if (k) C.pose(old, F.stand, 1); return k; }); });
  const men = B.who.map((i) => bandsman(X, i)), kid = kids(X);
  men.forEach((a) => { a.speed = speed; a.cycle = 600; a.el.style.opacity = "0"; });
  kid.forEach((a) => { a.speed = speed; a.el.style.opacity = "0"; });
  const stop = playNotes(X, men, false);
  try {
    // when the first one gets near, the old man lifts his cap
    const before = legs.slice(0, -1).reduce((s, [, x0, x1]) => s + (x0 - x1), 0), [, R] = legs[legs.length - 1];
    C.wait(Math.max(0, ((before + R - door - 76) / speed) * 1000)).then(async (ok) => {
      if (!ok) return;
      C.pose(old, F.cap, 1);
      if (await C.wait(2600)) C.pose(old, F.stand, 1);
    });
    const file = fileOf(B.who), after = ((file[file.length - 1] + 58) / speed) * 1000, kgap = (52 / speed) * 1000;
    const band = men.map((a, k) => over(X, a, legs, (file[k] / speed) * 1000, F.march));
    const rest = kid.map((a, k) => {
      C.place(a, legs[0][1], legs[0][0], -1);
      if (k === 2 && !P.storm) [1.6, 3, 4.4].forEach((s) => X.run.later(after + k * kgap + s * 1000, () => {
        if (C.halted || !shown(a.el)) return;
        C.pose(a, 4, -1);
        const p = actorAt(a.el);
        if (p) rise(run, run.stage, S.note, p.x - 14, p.top + 24, { up: 20, ms: 900, dx: -8 });
        X.run.later(500, () => { if (!C.halted) C.cycle(a, 0, 4, a.cycle, -1); });
      }));
      return over(X, a, legs.map(([y, x0, x1], i) => [y, i ? x0 : x0 - 8, x1]), after + k * kgap, P.storm ? 5 : 0);
    });
    await Promise.all([...band, ...rest]);
  } finally { stop(); }
  if (!(await arrived) || !(await through(X, old, gx - 14, gx, -1, 1800, [0, 4, 520, -1], true))) return false;
  old.el.style.opacity = "0"; // already wholly inside
  return C.wait(300);
}

// A pastry is pinned on a figure at a hand: (col, row) of its grid.
const atHand = (X, a, col, row) => { const img = X.run.wear(a.el, X.S.pastry, (col + 1) * 2 - X.S.pastry.w / 2, (row + 1) * 2 - X.S.pastry.h / 2, "pastry"); return img; };
const TRAY = [[20, 13], [18, 15], [22, 15], [16, 17], [20, 17], [24, 17]]; // a little pile on the woman's tray (her grid): the top first
// Each takes one from the tray and hands it on down the row; the tuba player, last, ends with two.
async function handOn(X, chain, woman, count, left) {
  const { C } = X;
  for (let n = 0; n < count; n++) {
    const target = chain.length - 1 - Math.max(0, n - 1); // the farthest twice, then one nearer each time
    const tray = woman.el.querySelector(`[data-look="pastry"][data-slot="${left[n]}"]`);
    let img = null;
    for (let k = 0; k <= target; k++) {
      const a = chain[k];
      C.pose(a, F.fwd); // reaching towards the tray or the one before
      if (k) C.pose(chain[k - 1], F.rear);
      if (!(await C.wait(380))) return false;
      if (img) img.remove(); else tray?.remove();
      img = atHand(X, a, XR + 30, OY + 11);
      if (!(await C.wait(220))) return false;
      if (k) C.pose(chain[k - 1], chain[k - 1].got ? F.hold : F.stand);
    }
    const a = chain[target], held = a.got || 0;
    C.pose(a, F.hold);
    img.remove();
    atHand(X, a, XR + 30 + held * 4, OY + 11); // a second one beside it
    a.got = held + 1;
    if (!(await C.wait(150))) return false;
  }
  return true;
}
async function serenade(X, card, D) {
  const { C, S, run, P } = X, speed = 45;
  const B = bandOn(card.width) || bandOn(180), n = B.who.length, cx = Math.round(card.left + card.width / 2);
    // the band in a half circle: the left ones (the first two, or one) face right, the rest face left
  const nLeft = n === 5 ? 2 : 1, lefts0 = B.who.slice(0, nLeft), rights0 = B.who.slice(nLeft);
  const mid = cx - (n === 5 ? 22 : 10), inner = [mid - 76, mid + 44]; // the door or window at mid
  const xl = rowOf(lefts0), xr = fileOf(rights0);
  const xs = [...xl.map((x) => inner[0] - xl[xl.length - 1] + x), ...xr.map((x) => inner[1] + x)];
  const kind = P.door;
  diaryMark(D, "serenades", (D.st.serenades || 0) + 1);
  X.yAt = () => card.top;
  const a0 = Math.max(card.left + 4, xs[0] - 22), a1 = Math.min(card.left + card.width - 4, xs[n - 1] + 26);
  const home = scenery(run, "mb-home", card, 86, { cx: mid, kind, open: false, clap: 0, eaves: P.rain, a: a0, b: a1 }, drawHome);
  const men = B.who.map((i) => bandsman(X, i)), R = inView(card.left + card.width - 14), L = inView(card.left + 10);
  men.forEach((a) => { a.speed = speed; });
  const gap = fileOf(B.who); // playing as they come: no slide in the man ahead
  await Promise.all(men.map((a, i) => comeIn(X, a, R, xs[i], (gap[i] / speed) * 1000, F.march)));
  if (C.halted) return false;
  const face = (i) => (i < nLeft ? 1 : -1);
  men.forEach((a, i) => { cloth(X, a); C.pose(a, F.low, face(i)); });
  if (!(await C.wait(500))) return false;
  men.forEach((a, i) => { uncloth(a); C.cycle(a, F.play, 2, a.i === 3 ? 1400 : 900 + i * 40, face(i)); });
  const stop = playNotes(X, men, false);
  try { if (!(await C.wait(3600))) return false; } finally { stop(); }
  men.forEach((a, i) => { C.pose(a, P.wind ? F.capHold : F.low, face(i)); cloth(X, a); });
  set(home, { open: true });
  const first = men[0];
  if (kind === "window") {
    for (let i = 0; i < 8; i++) { if (!(await C.wait(280))) return false; set(home, { clap: (i + 1) % 2 }); }
    C.pose(first, P.rain ? F.greet : F.cap, 1);
    for (let i = 0; i < 6; i++) { if (!(await C.wait(280))) return false; set(home, { clap: (i + 1) % 2 }); }
    set(home, { clap: 0 });
    C.pose(first, F.low, 1);
  } else {
    const v = P.rain ? "rain" : P.coat === "cold" ? "cold" : "";
    const woman = C.actor(S[`woman${v}`], "woman", { dress: (el) => weathered(X, el, [2, 24]) }), host = C.actor(S[`host${v}`], "host", { dress: (el) => weathered(X, el, [8, 22], S.snow) });
    C.place(woman, mid, card.top, 1); C.pose(woman, 0);
    C.place(host, mid - 14, card.top, 1); C.pose(host, F.stand);
    TRAY.forEach(([c, r], i) => { const img = atHand(X, woman, c, r); img.dataset.slot = i; });
    woman.el.style.opacity = host.el.style.opacity = "0";
    // the door is open: the two step out of it, one from each side, and end side by side
    const hx = mid - 40, jl = mid - 52, jr = mid + 28;
    C.place(woman, jr + 30, card.top, 1); C.place(host, jl - 14, card.top, 1);
    if (!(await C.wait(500))) return false;
    woman.el.style.opacity = host.el.style.opacity = "1";
    const came = await Promise.all([through(X, woman, mid, jr, 1, 1500, [1, 2, 360, 1]), through(X, host, hx, jl, -1, 900, [0, 4, 480, 1])]);
    if (came.includes(false)) return false;
    C.pose(woman, 0, 1);
    C.pose(host, F.stand, 1);
    C.pose(first, P.rain ? F.greet : F.cap, 1);
    if (!(await C.wait(900))) return false;
    C.pose(first, F.stand, 1);
    const rights = men.slice(nLeft), lefts = [host, ...men.slice(0, nLeft).reverse()];
    const rn = rights.length + 1, ok = await Promise.all([
      handOn(X, rights, woman, rn, [2, 3, 4, 5]),
      (async () => { // the left side: from the tray to the man of the house and on
        for (let t = 0; t < nLeft; t++) {
          const tray = woman.el.querySelector(`[data-look="pastry"][data-slot="${t}"]`), target = lefts.length - 1 - t;
          let img = null;
          for (let m = 0; m <= target; m++) {
            const a = lefts[m];
            C.pose(a, F.fwd, 1);
            if (m) C.pose(lefts[m - 1], F.rear, 1);
            if (!(await C.wait(420))) return false;
            if (img) img.remove(); else tray?.remove();
            img = atHand(X, a, XR + 30, OY + 11);
            if (!(await C.wait(220))) return false;
            if (m) C.pose(lefts[m - 1], F.stand, 1);
          }
          C.pose(lefts[target], F.hold, 1);
          img.remove();
          atHand(X, lefts[target], XR + 30, OY + 11);
          lefts[target].got = 1;
        }
        return true;
      })(),
    ]);
    if (ok.includes(false) || !(await C.wait(2000))) return false;
    // the couple go back in the way they came
    const went = await Promise.all([through(X, woman, jr + 30, jr, 1, 1500, [1, 2, 360, 1], true), through(X, host, jl - 14, jl, -1, 900, [0, 4, 480, -1], true)]);
    if (went.includes(false)) return false;
    woman.el.style.opacity = host.el.style.opacity = "0"; // already wholly behind the jambs
    woman.el.querySelectorAll('[data-look="pastry"]').forEach((e) => e.remove());
    set(home, { open: false });
  }
  set(home, { open: false });
  men.forEach((a) => uncloth(a));
  if (!(await C.wait(400))) return false;
  const carry = (a) => (a.got ? F.carryWalk : F.march);
  await Promise.all(men.map((a, i) => goOff(X, a, L, ((i * 44) / speed) * 1000, carry(a))));
  return true;
}

// ---- without a card wide enough: along the bottom of the screen
async function along(X) {
  const { C, S, run, P } = X, y = innerHeight - 2, right = P.morning;
  X.yAt = () => y;
  if (P.scene === "rest") {
    const cat = C.actor(S.cat, "cat", { speed: 60, cycle: 400 });
    cat.x = innerWidth + 20; C.place(cat, cat.x, y, -1); C.cycle(cat, 3, 2, 400, -1);
    return C.move(cat.el, [C.at(cat, innerWidth + 20, y), C.at(cat, -40, y)], 9000);
  }
  const men = [0, 1, 2, 3, 4].map((i) => bandsman(X, i)), playing = P.morning;
  const speed = 60, x0 = innerWidth + 22, x1 = -30;
  men.forEach((a) => { a.speed = speed; a.cycle = 600; C.place(a, x0, y, -1); a.el.style.opacity = "0"; });
  let kid = null;
  if (playing) {
    kid = C.actor(S[`k0${P.rain ? "rain" : ""}`], "child", { speed, cycle: 560 });
    kid.el.dataset.sfReach = "8";
    kid.el.style.opacity = "0";
    C.place(kid, x0, y, -1);
    kid.el.sq.style.transformOrigin = "50% 100%";
    run.fx(kid.el.sq, [{ transform: "rotate(-6deg)" }, { transform: "rotate(6deg)" }], { duration: 500, iterations: Infinity, direction: "alternate" });
  }
  const stop = playing ? playNotes(X, men, true) : () => {};
  try {
    const gap = fileOf([0, 1, 2, 3, 4]);
    await Promise.all([...men, ...(kid ? [kid] : [])].map((a, i) => C.wait(((i < 5 ? gap[i] : gap[4] + 52) / speed) * 1000).then((ok) => {
      if (!ok) return false;
      a.el.style.opacity = "1";
      C.cycle(a, a === kid ? 0 : playing ? F.march : 0, 4, a.cycle, -1);
      return C.move(a.el, [C.at(a, x0, y), C.at(a, x1, y)], ((x0 - x1) / speed) * 1000);
    })));
  } finally { stop(); }
  return true;
}

// A second card for the march, further down than the first.
const nextCard = (run, card) => upperCards(DECOR.forPass(run.owner).filter((c) => c.room >= 78 && c.width >= 180), 180, 0.95).find((c) => c.top > card.top + 60) || null;
// The card a scene plays on (null: along the bottom).
function cardFor(run, scene, n) {
  const need = scene === "rest" ? 260 : 180, room = scene === "rest" ? 74 : scene === "serenade" ? 82 : 78;
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= room && c.width >= need);
  const wide = upperCards(cards, 280, 0.95);
  const pool = wide.length ? wide : upperCards(cards, need, 0.95);
  if (!pool.length) return null;
  if (scene === "serenade") return pool[n % Math.min(2, pool.length)];
  return pool[0];
}
async function restScene(X, card) {
  const { C, S, run } = X;
  const x = Math.round(card.left + Math.max(16, (card.width - 236) / 2));
  scenery(run, "mb-rest", card, 80, { x }, drawRest);
  const cat = C.actor(S.cat, "cat", { speed: 24, cycle: 400 }), y = card.top;
  const home = x + 66, bell = x + 196; // the bench's end, beside the tuba's bell
  cat.x = home; C.place(cat, home, y, 1); C.pose(cat, 0);
  cat.el.style.opacity = "0"; fadeAfter(X, cat, 0, 0, 1, 600);
  const step = async (f, ms) => { C.pose(cat, f, 1); return C.wait(ms); };
  if (!(await step(0, 2500)) || !(await step(1, 1200)) || !(await step(2, 1600))) return false;
  if (!(await C.walk(cat, null, bell - 22))) return false;
  if (!(await C.jump(cat, bell, y - 24, 14, 3, 600))) return false;
  if (!(await step(5, 2400))) return false;
  C.pose(cat, 3, -1);
  if (!(await C.jump(cat, bell - 22, y, 10, 3, 500))) return false;
  if (!(await C.walk(cat, null, home))) return false;
  if (!(await step(1, 600))) return false;
  if (!(await step(0, 2000))) return false;
  // the sleeping cat fades with the bench and the wall, as one picture
  strike(run);
  fadeAfter(X, cat, 0, 1, 0, 2000);
  return C.wait(2000);
}

async function maiblasen(run, ctx) {
  const D = diaryOf(run, "maiblasen", {}), P = planOf(ctx, D.st), S = sprites();
  if (P.scene === "none") return false;
  await run.settle(1200);
  const card = cardFor(run, P.scene, D.st.serenades || 0);
  const B = card && bandOn(card.width);
  if (ctx.phase === "dawn") diaryMark(D, "dawns", (D.st.dawns || 0) + 1);
  const next = card && P.scene === "march" ? nextCard(run, card) : null;
  return castPass(run, { legs: card ? [card, next].filter(Boolean).map((c) => cardLeg(c, -1, 10)) : null, speed: 40, cycle: 600, stand: F.stand }, async (C) => {
    const X = { run, ctx, P, S, C };
    if (!card) {
      if (P.scene === "sunrise") diaryMark(D, "seen");
      else if (P.scene === "march" || P.scene === "serenade") diaryMark(D, "turns", (D.st.turns || 0) + 1);
      await along(X);
      return true;
    }
    strike(run, P.scene === "sunrise" ? (P.storm ? "mb-barn" : "mb-hill") : null);
    if (P.scene === "climb") { const came = await climb(X, card, B); if (came) await sunrise(X, card, B, D, came); }
    else if (P.scene === "sunrise") await sunrise(X, card, B, D);
    else if (P.scene === "rest") await restScene(X, card);
    else {
      diaryMark(D, "turns", (D.st.turns || 0) + 1);
      if (P.scene === "march") await march(X, card, next);
      else await serenade(X, card, D);
    }
    strike(run);
    return true;
  });
}

defineSeason({
  id: "maiblasen-ro",
  name: "Maiblasen",
  since: "0.3.7",
  aka: ["Maisingen"],
  cultures: ["romania"],
  date: DATE.fixed(5, 1),
  region: "Transilvania",
  parts: { lead: { days: 0 }, day: { phases: ["dawn", "morning", "afternoon"] }, after: { days: 0 } },
  snowCaps: true,
  play: maiblasen,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dawn" },
    actor: { name: "a bandsman", select: '[data-sf-actor="bandsman"]' },
    decor: { name: "the hill", id: "mb-hill", min: 1 },
  },
  internals: { ART, MB_PAL, F, POSES, MEN, REACH, BACK, sceneOf, planOf, bandOn, rowOf, fileOf, hillUp, HH, RAMP, sprites },
});

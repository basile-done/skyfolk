// sveti-trifun-rs: Sveti Trifun, 14 February (in a bare winter vineyard an old grower chooses the first vine, makes one cut and gives it wine, his granddaughter listening at the stock; bread carried in, glasses held up to the sky, a low cellar door, the hosting handed on)
//
// The winegrowers' day of Serbia's wine districts. The saint is not drawn, the
// blessing and cutting of the bread are not acted, no clergy are drawn and
// nobody drinks. The bread is whole and only on the hands of the year's host
// and on the small table. The people, their clothes and tools, the goat, the
// listening at the vine, the cellar and the handed-on cloth are the show's own.

// ---- art: the people
const ST_PAL = {
  ...PAL,
  K: "#86572f", C: "#31333d", J: "#3b6fb6", R: "#c8372d", P: "#e7bd4f", G: "#3f8550", W: "#f6f6f1", Y: "#cf9b1c",
  O: "#c9641c", Q: "#8b8f9b", Z: "#b9302a", H: "#2b2430", B: "#a4a4a8", V: "#e4e4ea", t: "#55463b", z: "#2c1e14",
  q: "#aebfd8", m: "#8e2430", h: "#5c636e", x: "#7a4a22", X: "#a9702f", L: "#e9a63a", A: "#f2c56a", T: "#ab5b36", i: "#cfe4ee",
  j: "#8e8a84", M: "#b2ada4", D: "#6b4526", E: "#8d6035", F: "#d9d4c8", f: "#d8742a", I: "#f3dcb2",
};
const FW = 40, FH = 40, CX = 19; // the figures' grid: the feet on the bottom row, facing right
const WHO = {
  grower: { lh: 6, th: 8, tw: 10, hw: 8, hh: 7, coat: "K", leg: "t", hair: "B", beard: "B", hat: "cap" },
  girl: { lh: 4, th: 5, tw: 6, hw: 7, hh: 6, coat: "J", leg: "C", hair: "P", hat: "red", plaits: true },
  host: { lh: 9, th: 9, tw: 8, hw: 7, hh: 6, coat: "G", leg: "C", hair: "H", hat: "tall", long: true },
  next: { lh: 5, th: 8, tw: 12, hw: 8, hh: 7, coat: "Y", leg: "t", hair: "O", beard: "O" },
  fid: { lh: 8, th: 8, tw: 6, hw: 7, hh: 6, coat: "Q", leg: "C", hair: "V", scarf: true },
};
// A pose: f / b the front and back hand from their shoulders (art px), lean (bend
// forward), head ("up", "back": looking over the shoulder, "down", "tilt"),
// legs ("stand", 0…3, "kneel", "sit"), hat ("off", "low", "eyes"), thing.
const DOWN = { f: [2, 7], b: [-2, 7] };
const WALK = [{ legs: 0, f: [4, 6], b: [-4, 6] }, { legs: 1, ...DOWN }, { legs: 2, f: [-1, 7], b: [1, 7] }, { legs: 3, ...DOWN }];
const carry = (o) => [{ ...o, legs: 0 }, { ...o, legs: 2 }];
const HOLD = { // what is held while walking or standing: two steps and a stand
  shears: { f: [4, 6], thing: "shearsDown" }, bread: { f: [8, 3], b: [8, 4], thing: "bread" }, cap: { f: [3, 4], b: [3, 5], thing: "cap", hat: "off" },
  glass: { f: [6, 3], thing: "glass" }, lantern: { f: [7, 3], thing: "lantern" }, cloth: { f: [8, 3], b: [7, 4], thing: "cloth3" },
  jug: { f: [7, 2], b: [2, 3], thing: "jugArms" }, jugOne: { f: [7, 3] }, rope: { f: [2, 7], b: [-6, 3] }, cane: { f: [5, 0] }, redhat: { f: [3, 3], b: [3, 4], thing: "redhat", hat: "off" },
  fiddle: { f: [9, -1], b: [6, 5], thing: "fiddle" }, onhead: { f: [10, -2], thing: "lantern2" },
};
const POSES = {
  stand: { ...DOWN },
  look: { lean: 4, f: [5, 4], b: [-2, 6] },
  duck: { lean: 8, legs: "crouch", f: [4, 5], b: [0, 6] },
  duckLow: { lean: 7, legs: "kneel", f: [4, 4], b: [0, 5] },
  side: { lean: 4, legs: "crouch", narrow: true, f: [1, 6], b: [-1, 6] },
  shearsBend: { lean: 5, f: [6, 3], b: [-3, 5], thing: "shearsOpen" },
  shake1: { lean: 3, f: [6, 3], b: [-2, 6], thing: "shears", head: "back" },
  shake2: { lean: 3, f: [6, 3], b: [-2, 6], thing: "shears" },
  cutOpen: { lean: 7, f: [8, 5], b: [-7, -2], thing: "shearsOpen", onBack: true },
  cutShut: { lean: 7, f: [8, 5], b: [-7, -2], thing: "shears", onBack: true },
  pocket: { f: [0, 6], b: [-2, 7], thing: "shearsTip" },
  blow: { f: [4, 6], b: [7, -3], thing: "shearsDown", mouth: true },
  hand: { f: [8, 2], b: [-2, 7] },
  handShears: { f: [9, 1], b: [-2, 7], thing: "shears" },
  handLow: { lean: 2, f: [8, -1], b: [-2, 7] },
  nod: { f: [8, 2], b: [-2, 7], head: "down" },
  sky: { head: "up", ...DOWN },
  skyShake: { head: "back", ...DOWN },
  palms: { head: "up", f: [8, 0], b: [-8, 0] },
  wide: { head: "up", f: [9, -9], b: [-9, -9], hat: "off", thing: "capB" },
  wideHat: { head: "up", f: [9, -8], b: [-9, -8] },
  capUp: { f: [2, -5], b: [-2, 7], thing: "cap" , hat: "off" },
  capEyes: { f: [6, -5], b: [-2, 7], hat: "eyes" },
  brush: { lean: 5, f: [8, 0], b: [-2, 6], thing: "cap", hat: "off" },
  brush2: { lean: 5, f: [8, 3], b: [-2, 6], thing: "cap", hat: "off" },
  pourIn: { f: [8, -3], b: [-2, 7] },
  pourOn: { f: [8, 0], b: [3, 7], lean: 2 },
  takeJug: { lean: 3, f: [7, 6], b: [6, 6] },
  patA: { lean: 2, f: [8, -3], b: [8, 3] },
  patB: { lean: 3, f: [8, -3], b: [8, 6] },
  listen: { legs: "kneel", lean: 1, head: "tilt", f: [-5, -2], b: [4, 2], finger: true },
  kneel: { legs: "kneel", lean: 3, f: [4, 3], b: [2, 4] },
  point: { f: [11, -9], b: [-2, 4] },
  pick: { legs: "kneel", lean: 3, f: [6, 3], b: [2, 4] },
  spy: { head: "up", f: [3, -4], b: [7, -4] },
  glassUp: { head: "up", f: [6, -10], b: [-2, 7], thing: "glass" },
  glassSet: { lean: 4, f: [7, 4], b: [-2, 6], thing: "glass" },
  setEmpty: { lean: 4, f: [7, 4], b: [-2, 6] },
  lay: { lean: 2, f: [10, 4], b: [9, 4], thing: "bread" },
  smooth1: { lean: 2, f: [10, 5], b: [8, 5] },
  smooth2: { lean: 1, f: [8, 5], b: [6, 5] },
  holdCloth: { lean: 2, f: [6, 3], b: [3, 6] },
  take: { lean: 4, f: [8, 3], b: [7, 4] },
  fold1: { f: [10, 0], b: [5, 0], thing: "fold1" },
  fold2: { f: [10, 0], b: [5, 0], thing: "fold2" },
  fold3: { f: [8, 0], b: [7, 0], thing: "fold3" },
  give: { f: [9, 2], b: [8, 2], thing: "cloth3" },
  gave: { f: [9, 2], b: [8, 2] },
  reach2: { f: [9, -3], b: [9, -3] },
  holdBoth: { f: [9, -3], b: [9, -3], thing: "cloth3b" },
  wipeA: { f: [1, 4], b: [2, 4] },
  wipeB: { f: [-1, 6], b: [-4, 5] },
  look2: { head: "back", ...DOWN },
  apart1: { f: [8, 1], b: [-8, 1] },
  apart2: { f: [10, 1], b: [-10, 1] },
  mid: { f: [5, 2], b: [-5, 2] },
  push1: { f: [9, -4], b: [-9, -4] },
  push2: { f: [6, -4], b: [-6, -4] },
  peer: { lean: 1, f: [3, 6], b: [-2, 7] },
  glow: { f: [7, 3], b: [-2, 7], thing: "lantern", head: "back" },
  lantLook: { f: [7, 3], b: [-2, 7], thing: "lantern" },
  lantPat: { lean: 3, f: [8, 3], b: [6, 5], thing: "lantern2b" },
  pat: { lean: 1, f: [8, -2], b: [-1, 6] },
  pat2: { lean: 1, f: [8, 0], b: [-1, 6] },
  sitOpen: { legs: "sit", f: [8, -1], b: [-1, 6], thing: "shearsUpOpen" },
  sitShut: { legs: "sit", f: [8, -1], b: [-1, 6], thing: "shearsUp" },
  bowA: { f: [9, -1], b: [6, 4], thing: "fiddle", bow: 0 },
  bowB: { f: [9, -1], b: [7, 6], thing: "fiddle", bow: 2 },
};
for (const [k, h] of Object.entries(HOLD)) {
  const [a, b] = carry({ ...DOWN, ...h });
  POSES[k + "0"] = a;
  POSES[k + "1"] = b;
  POSES[k] = { ...DOWN, ...h };
}
const PLAIN = ["stand", "look2", "sky"];
// The girl's arms are short: her hands never reach lower than this.
const ARM_LOW = { girl: 4 };
function poseOf(who, name) {
  const p = name[0] === "w" && name.length === 2 ? WALK[+name[1]] : POSES[name], low = ARM_LOW[who];
  return low == null ? p : { ...p, f: [p.f[0], Math.min(p.f[1], low)], b: [p.b[0], Math.min(p.b[1], low)] };
}
const SETS = {
  grower: [...PLAIN, "look", "shears", "shears0", "shears1", "shearsBend", "shake1", "shake2", "cutOpen", "cutShut", "pocket", "blow", "hand", "handShears", "handLow", "nod", "takeJug", "jugOne", "jugOne0", "jugOne1", "skyShake", "palms", "wide", "wideHat", "capUp", "capEyes", "brush", "brush2",
    "pourIn", "pourOn", "patA", "patB", "cap", "cap0", "cap1", "glass", "glass0", "glass1", "glassUp", "glassSet", "setEmpty", "duck", "sitOpen", "sitShut", "apart1", "apart2", "mid", "glow", "lantLook", "lantPat", "lantern0", "lantern1", "lantern", "onhead", "onhead0", "onhead1"],
  girl: [...PLAIN, "look", "rope", "rope0", "rope1", "cane", "cane0", "cane1", "jug", "jug0", "jug1", "listen", "kneel", "point", "spy", "capUp", "redhat", "redhat0", "redhat1", "pat", "pat2", "hand", "duckLow", "push1", "push2", "handLow", "pick"],
  host: [...PLAIN, "bread", "bread0", "bread1", "lay", "smooth1", "smooth2", "holdCloth", "take", "fold1", "fold2", "fold3", "cloth0", "cloth1", "give", "gave", "reach2", "cloth", "glass", "glass0", "glass1", "glassUp", "glassSet", "setEmpty", "duck"],
  next: [...PLAIN, "look", "peer", "wipeA", "wipeB", "reach2", "holdBoth", "cloth", "cloth0", "cloth1", "give", "glass", "glass0", "glass1", "glassUp", "glassSet", "setEmpty", "side", "take"],
  fid: [...PLAIN, "fiddle", "fiddle0", "fiddle1", "bowA", "bowB", "glass", "glass0", "glass1", "glassUp", "glassSet", "setEmpty"],
};
// The frames: a walk of four first, then the poses by name (frameOf).
const FRAMES = Object.fromEntries(Object.entries(SETS).map(([w, s]) => [w, ["w0", "w1", "w2", "w3", ...new Set(s)]]));
const frameIx = (who, name) => FRAMES[who].indexOf(name);

function thing(g, kind, F, B, o = {}) {
  const [P, H, V] = pen(g), [x, y] = F;
  const rect = (x0, y0, w, h, c) => { for (let j = 0; j < h; j++) H(x0, x0 + w - 1, y0 + j, c); };
  // two red loops for grips, two dark blades
  const loop = (a, b) => { H(a, a + 2, b, "R"); P(a, b + 1, "R"); H(a, a + 2, b + 2, "R"); };
  if (kind === "shears" || kind === "shearsOpen") {
    loop(x - 3, y - 3); loop(x - 3, y + 2); P(x, y, "R"); P(x, y + 1, "R"); P(x + 1, y, "h");
    if (kind === "shearsOpen") { line(g, x + 2, y, x + 6, y - 3, "h"); line(g, x + 2, y + 1, x + 6, y + 4, "h"); }
    else { H(x + 2, x + 6, y - 1, "h"); H(x + 2, x + 6, y + 1, "h"); }
  } else if (kind === "shearsDown") {
    loop(x - 2, y - 1); loop(x + 2, y - 1); P(x + 1, y + 2, "R");
    V(x, y + 3, y + 6, "h"); V(x + 2, y + 3, y + 6, "h");
  } else if (kind === "shearsUp" || kind === "shearsUpOpen") {
    const open = kind === "shearsUpOpen" ? 3 : 0;
    loop(x - 3, y + 2); loop(x + 2, y + 2); P(x, y + 1, "R"); P(x + 1, y + 1, "R");
    if (open) { line(g, x, y, x - open, y - 7, "h"); line(g, x + 1, y, x + 1 + open, y - 7, "h"); }
    else { V(x - 1, y - 7, y, "h"); V(x + 1, y - 7, y, "h"); }
  } else if (kind === "shearsTip") { P(x, y - 1, "R"); P(x + 1, y - 1, "R"); }
  else if (kind === "bread") {
    H(x - 4, x + 5, y - 1, "W"); H(x - 3, x + 4, y, "q");
    H(x - 2, x + 3, y - 5, "L"); H(x - 3, x + 4, y - 4, "A"); H(x - 4, x + 5, y - 3, "L"); H(x - 4, x + 5, y - 2, "X");
    P(x - 1, y - 4, "I"); P(x + 2, y - 4, "I");
  } else if (kind === "cap" || kind === "capB") {
    const [a, b] = kind === "capB" ? B : F;
    H(a - 1, a + 2, b - 1, "C"); H(a - 2, a + 3, b, "C"); H(a, a + 3, b + 1, "C");
  } else if (kind === "redhat") { H(x - 1, x + 2, y - 2, "R"); H(x - 2, x + 3, y - 1, "R"); H(x - 2, x + 3, y, "W"); P(x, y - 3, "W"); }
  else if (kind === "glass") { V(x + 1, y - 3, y, "i"); V(x + 2, y - 3, y, "i"); V(x + 3, y - 3, y, "i"); H(x + 1, x + 3, y - 1, "m"); H(x + 1, x + 3, y, "m"); }
  else if (kind === "lantern" || kind === "lantern2" || kind === "lantern2b") {
    const [a, b] = kind === "lantern" ? F : B;
    H(a, a + 3, b + 1, "h"); P(a + 1, b, "h"); P(a + 2, b, "h"); rect(a, b + 2, 4, 3, "y"); V(a, b + 2, b + 4, "h"); V(a + 3, b + 2, b + 4, "h"); H(a, a + 3, b + 5, "h");
  } else if (kind === "jugArms") { // the jug before her chest, its handle forward
    JUG[0].forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== "." && j < 7) P(B[0] + i, F[1] - 3 + j, r[i]); });
  } else if (kind === "fold1") { // hanging open from the two hands
    rect(B[0], y + 2, x - B[0] + 2, 11, "W"); H(B[0], x + 1, y + 12, "q"); V(B[0], y + 2, y + 12, "q");
  } else if (kind === "fold2") { // once folded: half as long
    rect(B[0], y + 2, x - B[0] + 2, 6, "W"); H(B[0], x + 1, y + 7, "q"); H(B[0], x + 1, y + 5, "q");
  } else if (kind === "fold3") { // twice: half as wide
    rect(B[0], y + 2, x - B[0] + 2, 6, "W"); H(B[0], x + 1, y + 7, "q"); H(B[0], x + 1, y + 5, "q"); V(x + 1, y + 2, y + 7, "q");
  } else if (kind === "cloth3" || kind === "cloth3b") { // folded small, flat on the hands
    rect(x - 4, y - 2, 9, 2, "W"); H(x - 4, x + 4, y, "q"); P(x - 1, y - 1, "q");
  } else if (kind === "fiddle") { // under the chin, its neck out to the front hand, the bow across it
    const vx = CX + 3, vy = y - 1;
    H(vx + 1, vx + 4, vy, "x"); H(vx, vx + 5, vy + 1, "X"); H(vx + 1, vx + 4, vy + 2, "X"); H(vx, vx + 5, vy + 3, "X"); H(vx + 1, vx + 4, vy + 4, "x"); P(vx + 2, vy + 2, "z"); P(vx + 3, vy + 2, "z");
    H(vx + 6, x + 2, vy + 1, "D"); P(x + 2, vy, "D");
    const k = o.bow || 0; line(g, B[0] + 1, B[1], B[0] + 5 - k, B[1] - 8, "I");
  }
}
// One figure. look: hood (rain: hoods up, the grower's cap pulled down), snow,
// hot (sleeves rolled, jacket open), blow (1 wind to the figure's back, -1 to
// its front), bare (no hat).
function figure(who, name, look = {}) {
  const w = WHO[who], p = poseOf(who, name);
  const g = grid(FW, FH), [P, H, V] = pen(g), ground = FH - 1, legs = p.legs != null ? p.legs : "stand";
  const coat = w.coat, lean = p.lean || 0, tw = p.narrow ? w.tw - 4 : w.tw;
  const lh = legs === "kneel" ? 2 : legs === "crouch" || legs === "sit" ? Math.ceil(w.lh * 0.6) : w.lh;
  const waist = ground - lh, L = CX - (tw >> 1), R = L + tw - 1, blow = look.blow || 0;
  // legs and boots
  const leg = (x0, x1, col) => { for (let y = waist + 1; y <= ground; y++) { const t = (y - waist) / lh, x = Math.round(x0 + (x1 - x0) * t); H(x, x + 1, y, y === ground ? "z" : col); } P(Math.round(x1) + 2, ground, "z"); };
  if (legs === "kneel") { H(L - 1, R, ground - 1, w.leg); H(L - 3, R, ground, w.leg); H(L - 3, L - 2, ground, "z"); }
  else if (legs === "sit") {
    for (let y = waist + 1; y <= ground; y++) H(CX - 7, CX - 2, y, y < waist + 3 ? "j" : "M"); // the stone
    H(CX - 2, CX + 6, waist + 1, w.leg); H(CX - 2, CX + 6, waist + 2, w.leg);
    for (let y = waist + 3; y <= ground; y++) H(CX + 5, CX + 6, y, y === ground ? "z" : w.leg);
    P(CX + 7, ground, "z");
  } else if (legs === "crouch") { leg(CX - 2, CX - 4, w.leg); leg(CX + 1, CX + 3, w.leg); }
  else {
    const at = { stand: [[-3, -3], [1, 1]], 0: [[-2, -5], [0, 3]], 1: [[-2, -2], [0, 0]], 2: [[-2, 2], [0, -4]], 3: [[-2, -1], [0, 1]] }[legs];
    for (const [a, b] of at) leg(CX + a, CX + b, w.leg);
  }
  // the torso, bent forward row by row
  const shift = (i) => [Math.round((lean * (i + 1)) / w.th), Math.round((lean * 0.55 * (i + 1) ** 2) / w.th ** 2)];
  const [sx, sy] = shift(w.th - 1), top = waist - w.th + 1 + sy;
  const sh = { f: [CX + 1 + sx, top + 1], b: [CX - 2 + sx, top + 1] };
  const hand = (s, d) => [s[0] + d[0], s[1] + d[1]];
  const F = hand(sh.f, p.f), B = hand(sh.b, p.b);
  const arm = (s, h, col) => {
    line(g, s[0], s[1], h[0], h[1], col); line(g, s[0] + 1, s[1], h[0] + 1, h[1], col);
    if (look.hot) { const m = [Math.round((s[0] + h[0]) / 2), Math.round((s[1] + h[1]) / 2)]; line(g, m[0], m[1], h[0], h[1], "s"); line(g, m[0] + 1, m[1], h[0] + 1, h[1], "s"); }
    H(h[0], h[0] + 1, h[1], "s"); H(h[0], h[0] + 1, h[1] + 1, "s");
  };
  const armsBack = () => arm(sh.b, B, coat);
  armsBack();
  for (let i = w.th - 1; i >= 0; i--) {
    const [dx, dy] = shift(i), y = waist - i + dy, narrow = i === w.th - 1 ? 1 : 0;
    const belly = who === "next" && i > 1 && i < 5 ? 1 : 0, flare = w.long && i < 2 ? 1 : 0;
    for (let yy = y; yy <= (i ? y + 1 : y); yy++) H(L + dx + narrow - flare, R + dx - narrow + belly + flare, yy, coat);
    if (look.hot && i > 1) H(CX + dx, CX + dx + 1, y, "W");
  }
  if (w.long) for (let y = waist + 1; y <= waist + 3 && legs !== "kneel"; y++) H(L - (blow ? 1 : 0) + (blow > 0 ? -1 : 0), R + (blow < 0 ? 2 : 0), y, coat);
  if (look.blow && !w.long && legs !== "sit") H(blow > 0 ? L - 2 : R + 1, blow > 0 ? L - 1 : R + 2, waist + 1, coat);
  if (who === "grower") H(L + 1, R - 1, waist - 1 + shift(1)[1], "D");
  // the head
  const tilt = p.head === "tilt" ? 3 : 0, hx = CX - (w.hw >> 1) + 1 + sx + tilt + (lean > 4 ? 1 : 0) - (p.head === "up" ? 1 : 0);
  const hy = top - w.hh + (p.head === "down" ? 2 : 0) + (p.head === "tilt" ? 2 : 0) + (lean > 4 ? 2 : 0);
  const back = p.head === "back", up = p.head === "up" ? 1 : 0, X = (i) => (back ? hx + w.hw - 1 - i : hx + i), row = (i0, i1, y, c) => { for (let i = i0; i <= i1; i++) P(X(i), y, c); };
  for (let y = hy; y < hy + w.hh; y++) row(y === hy || y === hy + w.hh - 1 ? 1 : 0, y === hy || y === hy + w.hh - 1 ? w.hw - 2 : w.hw - 1, y, "s");
  row(1, w.hw - 2, hy, w.hair); row(0, 1, hy + 1, w.hair); row(0, 0, hy + 2, w.hair); row(0, 0, hy + 3, w.hair);
  const ey = hy + 3 - up;
  P(X(w.hw - 4), ey, "k"); P(X(w.hw - 2), ey, "k");
  if (w.beard) {
    for (let y = ey + 1; y < hy + w.hh + (who === "grower" ? 2 : 1); y++) row(y < hy + w.hh ? 1 : 2, y < hy + w.hh ? w.hw - 1 : w.hw - 2, y, w.beard);
    row(w.hw - 4, w.hw - 3, ey + 2, "m");
  } else row(w.hw - 4, w.hw - 3, hy + w.hh - 1 - up, "m");
  if (w.plaits) for (let y = hy + 2; y < hy + w.hh + 3; y++) {
    const k = Math.max(0, y - hy - 2), out = blow ? -blow * Math.ceil(k * 0.9) : 0;
    P(X(0) + (back ? -out : out), blow ? Math.min(y, hy + w.hh - 1) + (k > 3 ? 1 : 0) : y, y % 2 ? "P" : "X");
    P(X(0) - (back ? -1 : 1) + (back ? -out : out), blow ? Math.min(y, hy + w.hh - 1) : y, "P");
  }
  if (w.long) { V(X(0), hy + 2, hy + w.hh + 1, "H"); if (blow) H(Math.min(X(0), X(0) - blow * 3), Math.max(X(0), X(0) - blow * 3), hy + 4, "H"); }
  if (w.scarf) { H(hx, hx + w.hw - 1, top, "Z"); H(hx + 1, hx + w.hw - 2, top + 1, "Z"); const d = blow ? -blow : 1; if (blow) H(Math.min(hx + 2, hx + 2 + d * 7), Math.max(hx + 2, hx + 2 + d * 7), top + 1, "Z"); else V(hx + w.hw - 2, top + 2, top + 5, "Z"); }
  // hats, hoods
  const hat = p.hat === "off" || look.bare ? "off" : p.hat;
  if (look.hood && who !== "grower") {
    row(1, w.hw - 2, hy - 1, coat); row(0, w.hw - 1, hy, coat); row(0, 1, hy + 1, coat);
    for (let y = hy + 2; y <= hy + w.hh; y++) row(-1, 0, y, coat);
    row(w.hw, w.hw, hy + 1, coat);
    if (w.hat === "red" && hat !== "off") row(2, w.hw - 2, hy + 1, "R");
    if (w.hat === "tall" && hat !== "off") { row(1, w.hw - 2, hy - 2, "W"); row(2, w.hw - 3, hy - 3, "W"); row(1, w.hw - 2, hy - 4, "W"); }
  } else if (hat !== "off" && w.hat === "cap") {
    const d = hat === "low" || look.hood ? 1 : 0, eyes = hat === "eyes";
    row(1, w.hw - 2, hy - 2 + d, "C"); row(0, w.hw - 1, hy - 1 + d, "C"); row(0, w.hw - 1, hy + d, "C");
    if (eyes) { row(2, w.hw - 1, hy + 1, "C"); row(3, w.hw - 1, hy + 2, "C"); row(w.hw - 4, w.hw + 2, ey, "z"); }
    else row(w.hw - 2, w.hw + 2, hy + 1 + d, "C");
  } else if (hat !== "off" && w.hat === "red") {
    row(2, w.hw - 3, hy - 2, "R"); row(1, w.hw - 2, hy - 1, "R"); row(0, w.hw - 1, hy, "R"); row(0, w.hw - 1, hy + 1, "Z"); P(X(3), hy - 3, "W"); P(X(4), hy - 3, "W");
  } else if (hat !== "off" && w.hat === "tall") {
    for (let y = hy - 6; y <= hy; y++) row(y === hy - 6 ? 2 : 1, y === hy - 6 ? w.hw - 3 : w.hw - 2, y, "W");
    row(0, w.hw - 1, hy, "F"); row(1, w.hw - 2, hy - 2, "F");
  }
  if (look.snow) { // snow on hats and shoulders, with a pale blue-grey edge
    for (let x = 0; x < FW; x++) for (let y = 1; y <= top + 2; y++) if (g[y][x] !== ".") { if (g[y][x] !== "s" && g[y][x] !== "k") { g[y][x] = "n"; g[y - 1][x] = "q"; } break; }
  }
  if (p.onBack) { // the free hand on his back, the elbow up
    const E = [sh.b[0] - 3, sh.b[1] - 4];
    line(g, sh.b[0], sh.b[1], E[0], E[1], "D"); line(g, E[0], E[1], B[0], B[1], "D");
    H(B[0] - 1, B[0] + 1, B[1], "s"); H(B[0] - 1, B[0] + 1, B[1] + 1, "s");
  }
  arm(sh.f, F, coat);
  if (p.mouth) arm(sh.b, B, coat);
  if (p.finger) V(F[0] + 1, F[1] - 5, F[1] - 1, "s"); // one thin finger above the fist
  if (p.thing) thing(g, p.thing, F, B, p);
  const hands = (c) => { H(c[0], c[0] + 1, c[1], "s"); H(c[0], c[0] + 1, c[1] + 1, "s"); };
  if (p.thing === "bread") { H(F[0], F[0] + 1, F[1], "s"); H(B[0], B[0] + 1, B[1] + 1, "s"); }
  if (p.thing && /^(cloth|fold|jugArms)/.test(p.thing)) { hands(F); hands(B); }
  if (look.hood && who === "grower" && (name === "wide" || name === "wideHat")) for (const [x, y] of [[hx + w.hw - 2, hy + w.hh + 3], [hx + 3, hy + w.hh + 4], [hx + w.hw + 1, hy + w.hh + 2]]) { P(x, y, "v"); P(x, y + 1, "u"); }
  return out(g);
}
// Where the hands and the mouth of a pose are: screen px from the figure's
// centre (towards the way it faces) and above its feet.
function handAt(who, name, which = "f") {
  const w = WHO[who], p = poseOf(who, name), lean = p.lean || 0, legs = p.legs != null ? p.legs : "stand";
  const lh = legs === "kneel" ? 2 : legs === "crouch" || legs === "sit" ? Math.ceil(w.lh * 0.6) : w.lh;
  const top = FH - 1 - lh - w.th + 1 + Math.round(lean * 0.55);
  return { dx: 2 * ((which === "f" ? 1 : -2) + lean + p[which][0]), up: 2 * (FH - 1 - (top + 1 + p[which][1])) };
}
const mouthOf = (who) => [2 * ((WHO[who].hw >> 1) + 2), 2 * (FH - WHO[who].lh - WHO[who].th - 1)];

const lookKey = (l) => `${l.hood ? "h" : ""}${l.snow ? "s" : ""}${l.hot ? "t" : ""}${l.blow > 0 ? "b" : l.blow < 0 ? "f" : ""}${l.bare ? "n" : ""}`;
const LOOK_LIST = [];
for (const hood of [false, true]) for (const snow of [false, true]) for (const hot of [false, true]) for (const blow of [0, 1, -1]) for (const bare of [false, true]) {
  if ((hood && (snow || hot)) || (snow && hot) || (bare && blow)) continue;
  LOOK_LIST.push({ hood, snow, hot, blow, bare });
}
const lazyFrames = (make, pal = ST_PAL, ring = true) => { let f; return { get frames() { return f || (f = make()); }, pal, ring }; };
const ART = {};
for (const who of Object.keys(WHO)) for (const l of LOOK_LIST) {
  if (l.bare && who !== "host" && who !== "grower" && who !== "girl") continue;
  ART[who + lookKey(l)] = lazyFrames(() => FRAMES[who].map((n) => figure(who, n, l)));
}

// ---- art: the vines and the things
// A vine: 26 x 24, the stock's foot at column 12. o: chosen (thicker, bent, the
// long cane to the right), cut, snow, frost, lean (wind).
function vine(o) {
  const g = grid(30, 24), [P, H, V] = pen(g), s = o.lean || 0;
  line(g, 5, 23, 5 - (o.sway || 0), 8, "j"); // the plain stake
  const stock = o.chosen ? [[12, 23], [11, 20], [12, 18], [14, 16], [14, 14]] : [[13, 23], [12, 20], [13, 17], [13, 15]];
  stock.forEach(([x, y], i) => { if (!i) return; const [a, b] = stock[i - 1]; for (let k = 0; k < (o.chosen ? 4 : 3); k++) line(g, a + k, b, x + k, y, k ? "x" : "a"); });
  const [tx, ty] = stock[stock.length - 1];
  P(tx - 1, ty + 1, "a"); P(tx + (o.chosen ? 3 : 2), ty + 3, "a"); P(tx - 1, ty + 5, "a"); // knobs
  const cane = (pts) => pts.forEach(([x, y], i) => { if (i) line(g, pts[i - 1][0] - (i > 1 ? s : 0), pts[i - 1][1], x - s * (i > 1 ? 2 : 1), y, "x"); });
  cane([[tx, ty], [tx - 3, ty - 5], [tx - 4, ty - 10]]);
  cane([[tx + 1, ty], [tx + 1, ty - 5], [tx + 3, ty - 11]]);
  if (o.chosen && !o.cut) cane([[tx + 2, ty], [tx + 6, ty - 4], [tx + 11, ty - 8]]);
  else if (o.chosen) { line(g, tx + 2, ty, tx + 4, ty - 2, "a"); H(tx + 4, tx + 5, ty - 3, "I"); H(tx + 4, tx + 5, ty - 2, "I"); }
  else cane([[tx + 1, ty], [tx + 5, ty - 4], [tx + 6, ty - 8]]);
  if (o.snow || o.frost) for (let x = 0; x < 30; x++) for (let y = 1; y < 22; y++) if (g[y][x] !== ".") { if (o.snow || (x + y) % 2) { g[y - 1][x] = o.snow ? "n" : "W"; if (o.snow && y > 1) g[y - 2][x] = "q"; else g[y][x] = "q"; } break; }
  return out(g);
}
for (const chosen of [false, true]) for (const cut of [false, true]) for (const wx of ["", "snow", "frost"]) {
  if (cut && !chosen) continue;
  ART[`vine${chosen ? "C" : ""}${cut ? "X" : ""}${wx}`] = lazyFrames(() => [0, 1, 2].map((lean) => vine({ chosen, cut, lean, sway: lean, snow: wx === "snow", frost: wx === "frost" })), ST_PAL);
}
const caneArt = () => { const g = grid(14, 14); line(g, 1, 12, 7, 8, "x"); line(g, 7, 8, 12, 4, "x"); px(g, 1, 12, "I"); return out(g); };

const caneFlat = () => { const g = grid(14, 14); line(g, 0, 12, 7, 11, "x"); line(g, 7, 11, 13, 12, "x"); px(g, 0, 12, "I"); return out(g); };
ART.cane = lazyFrames(() => [caneArt(), caneFlat()], ST_PAL, false);
// the jug: 0 upright, 1 tilted to the left (pouring), 2 upside down
const JUG = [
  ["..TTTT..", "...TT...", "..TTTTaa", ".TTTTT.a", ".ITTTT.a", ".TTTTTaa", "..TTTT..", "..TTTT.."],
  ["....aa..", "...aTTa.", "...TTTTT", "..TTTTTT", "..TITTTT", ".TTTTTT.", "TT.TTT..", "TT......"],
  ["..TTTT..", ".TTTTTaa", ".TTTTT.a", ".ITTTT.a", "..TTTTaa", "...TT...", "...TT...", "..TTTT.."],
];
ART.jug = { frames: JUG, pal: ST_PAL };
// a thin dark red line of wine, from the lip to the patch
ART.stream = { frames: [Array(10).fill("m."), Array.from({ length: 10 }, (_, i) => (i % 4 === 1 ? "d." : "m."))], pal: { ...ST_PAL, m: "#7c1c30", d: "#a33246" }, ring: false };
// a white breath with a blue-grey edge (10 x 6 px)
ART.huff = { frames: [[".qqq.", "qnnnq", ".qqq."]], pal: ST_PAL, ring: false };
ART.note = { frames: [["..kk", "..k.", "..k.", "kkk.", "kk.."]], pal: ST_PAL, ring: false };
// the goat (white, one bent horn): 0/1 walking, 2 standing, 3 head down
function goatArt(f, rope) { // led: the slack rope to the hand ahead; loose: hanging from the neck
  const g = grid(30, 18), [P, H, V] = pen(g);
  for (let y = 8; y <= 12; y++) H(y === 8 || y === 12 ? 6 : 5, y === 8 || y === 12 ? 15 : 16, y, "n");
  H(6, 15, 12, "F"); P(4, 7, "n"); P(4, 8, "n"); // tail
  const feet = f === 0 ? [4, 9, 12, 17] : f === 1 ? [7, 6, 15, 14] : [6, 8, 13, 15];
  [6, 8, 13, 15].forEach((x, i) => { line(g, x, 13, feet[i], 17, "F"); P(feet[i], 17, "h"); });
  const hy = f === 3 ? 10 : 3;
  line(g, 15, 9, 18, hy + 3, "n"); line(g, 16, 9, 19, hy + 3, "n"); line(g, 17, 9, 19, hy + 4, "n");
  for (let y = 0; y < 4; y++) H(17, y > 1 ? 23 : 21, hy + y, "n");
  P(20, hy + 1, "k"); P(23, hy + 3, "m"); P(19, hy + 4, "n"); P(20, hy + 5, "n"); // eye, mouth, beard
  P(16, hy + 1, "F"); P(15, hy + 2, "F"); // ear
  P(18, hy - 1, "j"); P(18, hy - 2, "j"); P(17, hy - 3, "j"); // one straight horn
  P(20, hy - 1, "j"); P(21, hy - 2, "j"); P(22, hy - 1, "j"); // one bent horn
  H(17, 18, hy + 5, "D");
  const tie = (pts) => pts.forEach(([x, y], i) => { if (i) line(g, pts[i - 1][0], pts[i - 1][1], x, y, "D"); });
  H(17, 19, hy + 7, "R"); // the collar
  if (rope === "led") tie([[18, hy + 8], [22, 14], [25, 15], [29, 14]]);
  else tie([[18, hy + 8], [19, hy + 12]]); // a short end
  return out(g);
}
ART.goat = lazyFrames(() => [0, 1, 2, 3].map((f) => goatArt(f, "led")));
ART.goatLoose = lazyFrames(() => [0, 1, 2, 3].map((f) => goatArt(f, "trail")));
// the fox: 0/1 trotting, 2 sniffing, 3 sitting, 4 sitting, looking up
function foxArt(f) {
  const g = grid(26, 18), [P, H, V] = pen(g);
  const head = (x, y) => { H(x + 1, x + 3, y, "f"); H(x, x + 4, y + 1, "f"); H(x, x + 6, y + 2, "f"); H(x + 1, x + 4, y + 3, "n"); P(x + 3, y + 1, "k"); P(x + 6, y + 2, "k"); P(x, y - 1, "f"); P(x, y - 2, "a"); P(x + 3, y - 1, "f"); P(x + 3, y - 2, "a"); };
  if (f < 3) {
    for (let y = 9; y <= 12; y++) H(7, 17, y, "f");
    H(1, 7, 8, "f"); H(0, 6, 9, "f"); H(0, 3, 10, "f"); P(0, 9, "n"); P(0, 10, "n");
    const feet = f === 0 ? [6, 11, 13, 19] : f === 1 ? [9, 8, 16, 15] : [8, 10, 15, 17];
    [8, 10, 15, 17].forEach((x, i) => { line(g, x, 13, feet[i], 17, "a"); });
    head(f === 2 ? 17 : 16, f === 2 ? 11 : 6);
  } else {
    for (let y = 9; y <= 16; y++) H(12 - Math.min(4, (y - 9) >> 1) - 1, 15, y, "f");
    H(3, 8, 16, "f"); H(1, 7, 15, "f"); P(1, 15, "n"); P(2, 15, "n"); H(14, 17, 17, "a"); V(16, 12, 16, "a"); V(14, 11, 13, "n");
    head(f === 4 ? 12 : 13, f === 4 ? 4 : 6);
  }
  return out(g);
}
ART.fox = lazyFrames(() => [0, 1, 2, 3, 4].map(foxArt));
ART.arm = lazyFrames(() => { const g = grid(14, 13); for (let d = 0; d < 3; d++) line(g, 3 + d, 3, 11 + d, 12, "G"); for (const [x, y] of [[2, 1], [3, 1], [2, 2], [3, 2], [4, 2], [3, 3], [4, 3], [1, 0]]) px(g, x, y, "s"); return [out(g)]; });
ART.tallhat = lazyFrames(() => { const g = grid(7, 8); for (let y = 0; y < 8; y++) hl(g, y ? 0 : 1, y ? 5 : 4, y, y === 7 || y === 5 ? "F" : "W"); return [out(g)]; });
// the long table of the cellar, with bowls
ART.long = lazyFrames(() => {
  const g = grid(80, 11), [P, H, V] = pen(g);
  H(0, 79, 2, "E"); H(0, 79, 3, "D");
  for (let y = 4; y <= 6; y++) H(2, 77, y, "x");
  for (const x of [5, 6, 73, 74]) V(x, 7, 10, "D");
  for (const x of [8, 25, 50, 67]) { H(x - 1, x + 5, 0, "F"); H(x, x + 4, 1, "T"); }
  return [out(g)];
});

const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check them)
// The scenes of a part of the day in the order they come: the first opens;
// after it `loop` takes turns.
function orderOf(ctx) {
  if (ctx.phase === "night") return ctx.rising === true ? { first: ["fox"], loop: ["fox"] } : { first: ["table"], loop: ["goodnight", "table"] };
  if (ctx.phase === "dawn") return { first: ["music"], loop: ["music"] };
  if (ctx.phase === "morning") return { first: ["bread"], loop: ["cut", "wine"] };
  if (ctx.phase === "afternoon") return { first: ["glass"], loop: ["door", "glass"] };
  return ctx.lastPhase === "dusk" ? { first: ["nextyear", "table"], loop: ["goodnight"] } : { first: ["nextyear"], loop: ["nextyear"] };
}
const sceneOf = (ctx) => { const o = orderOf(ctx); return [...new Set([...o.first, ...o.loop])]; };
// The n-th sequence (from 0) of this part of the day.
const sceneAt = (ctx, n) => { const o = orderOf(ctx); return n < o.first.length ? o.first[n] : o.loop[(n - o.first.length) % o.loop.length]; };
// What the weather changes. The upper row wins; freezing and hot add to it.
function wxOf(ctx) {
  const f = ctx.family, storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm;
  const windy = !rain && (ctx.condition === "windy" || ctx.condition === "windy-variant"), snow = !rain && !windy && f === "snow";
  const freezing = ctx.band === "freezing", hot = Number.isFinite(ctx.temperature) && ctx.temperature >= 25;
  return {
    rain, storm, wind: windy, snow, freezing, hot, fog: !rain && !windy && f === "fog",
    clear: !rain && !windy && (ctx.condition === "sunny" || ctx.condition === "clear-night"),
    sky: rain ? "rain" : snow ? "snow" : !windy && (ctx.condition === "sunny" || ctx.condition === "clear-night") ? "clear" : "other",
  };
}
// The state of the first vine and the small table in a scene (pure).
const stateOf = (scene) => ({
  cut: ["wine", "glass", "nextyear", "goodnight"].includes(scene),
  patch: ["glass", "nextyear", "goodnight"].includes(scene),
  table: scene === "bread" ? "empty" : scene === "glass" ? "g0" : scene === "nextyear" ? "cloth" : "",
  set: scene === "table" ? "room" : scene === "music" || scene === "door" ? "cellar" : "vine",
});
// The layout on a card w px wide (pure): the chosen vine's x, the row's, the
// cellar's left edge. Under 300 px two vines.
function stageOn(w) {
  if (w < 180) return null;
  const narrow = w < 300, span = Math.min(w, 520), V = narrow ? Math.round(Math.min(84, w * 0.36)) : 140;
  const row = narrow ? [w - 26] : [1, 2, 3, 4].map((k) => Math.round(V + (k * (span - 24 - V)) / 4));
  return { w, narrow, span, V, row, table: 26, cellar: (narrow ? w : span) - 84 };
}

// ---- the stage on the card
const VH = 84; // the decoration's height
const vineName = (chosen, cut, wx) => `vine${chosen ? "C" : ""}${chosen && cut ? "X" : ""}${wx}`;
const VINE_FOOT = 26; // px from a vine picture's left edge to the stock's foot
function tableHtml(x, kind, rain) {
  const d = (l, b, w, h, bg, r = 0) => `<div style="position:absolute;left:${l}px;bottom:${b}px;width:${w}px;height:${h}px;background:${bg};border-radius:${r}px"></div>`;
  let s = d(x - 18, 14, 36, 4, "#8d6035") + d(x - 15, 0, 4, 14, "#6b4526") + d(x + 11, 0, 4, 14, "#6b4526");
  if (kind === "cloth" || kind === "bread") s += d(x - 15, 18, 30, 3, "#f8f8f4") + d(x - 16, 12, 3, 9, "#e1e6ee") + `<span data-cloth></span>`;
  if (kind === "bread") {
    s += `<div data-bread style="position:absolute;left:${x - 11}px;bottom:21px;width:22px;height:9px;background:#e9a63a;border:1px solid #7a4a22;border-bottom:3px solid #a9702f;border-radius:10px 10px 3px 3px;box-sizing:border-box"></div>`;
    if (rain) s += d(x, 22, 15, 9, "#f4f6fa", 6).replace("<div", '<div data-cover') + d(x + 11, 14, 5, 9, "#e1e6ee");
  }
  const n = kind[0] === "g" ? +kind.slice(1) : 0;
  for (let i = 0; i < n; i++) s += `<div data-glass style="position:absolute;left:${x - 15 + i * 8}px;bottom:18px;width:6px;height:9px;background:linear-gradient(#dcecf4 50%,#8e2430 50%);border:1px solid #31333d;box-sizing:border-box"></div>`;
  return s;
}
function cellarHtml(x) {
  const d = (l, b, w, h, style) => `<div style="position:absolute;left:${l}px;bottom:${b}px;width:${w}px;height:${h}px;${style}"></div>`;
  // the door is as high as the grower's chin (30 px)
  return d(x, 0, 78, 52, "background:repeating-linear-gradient(#aaa59c 0 9px,#8e8a84 9px 11px);border:1px solid #6e6a64;box-sizing:border-box")
    + d(x - 5, 50, 88, 7, "background:repeating-linear-gradient(90deg,#a4512f 0 8px,#7d3a22 8px 10px)")
    + d(x + 8, 0, 30, 36, "background:#c9c4ba") + d(x + 11, 0, 24, 32, "background:#2c1c10")
    + d(x + 33, 0, 7, 32, "background:repeating-linear-gradient(90deg,#8d6035 0 3px,#6b4526 3px 4px)").replace("<div", "<div data-door");
}
function roomHtml(w, span) {
  const d = (l, b, wd, h, style) => `<div style="position:absolute;left:${l}px;bottom:${b}px;width:${wd}px;height:${h}px;${style}"></div>`;
  const x0 = 4, x1 = Math.min(w, span) - 4;
  return d(x0, 0, x1 - x0, 66, "background:rgba(96,62,36,.34);border-radius:6px 6px 0 0").replace("<div", "<div data-room")
    + d((x0 + x1) / 2 - 1, 62, 2, 12, "background:#31333d") + d((x0 + x1) / 2 - 7, 55, 14, 8, "background:#ffd978;border:2px solid #31333d;border-radius:6px 6px 2px 2px")
    + d(x1 - 34, 0, 28, 34, "background:linear-gradient(#8d6035 0 5px,#31333d 5px 8px,#8d6035 8px 25px,#31333d 25px 28px,#8d6035 28px);border-radius:9px").replace("<div", "<div data-barrel");
}
function drawStage(box) {
  const S = sprites(), s = JSON.parse(box.data.f), c = box.card, at = stageOn(c.width), H = box.h;
  if (!at) { box.el.innerHTML = ""; return; }
  let html = "";
  const x0 = c.l - box.x;
  const vineAt = (x, chosen, back, i) => {
    const sp = S[vineName(chosen, s.cut, chosen && s.brushed ? "" : s.wx)], f = s.sway ? (i % 2 ? 1 : 2) : s.wind ? 2 : 0;
    const style = back ? "opacity:.38;" : "";
    return frameHtml(sp, f, x0 + x - VINE_FOOT, H - sp.h - (back ? 7 : 0) - 0, { attrs: `data-vine="${back ? "back" : chosen ? "first" : "row"}"${chosen ? ` data-cut="${s.cut ? 1 : 0}"` : ""}`, style });
  };
  if (s.set === "vine") {
    if (!s.fog) at.row.slice(0, at.narrow ? 0 : -1).forEach((x, i) => { html += vineAt(Math.round((x + at.row[i + 1]) / 2), false, true, i); });
    html += vineAt(at.V, true, false, 0);
    at.row.forEach((x, i) => { html += vineAt(x, false, false, i + 1); });
  } else if (s.set === "cellar") {
    html += vineAt(at.narrow ? 20 : at.V, true, false, 0);
    at.row.filter((x) => x < at.cellar - 16).forEach((x, i) => { if (!at.narrow) html += vineAt(x, false, false, i + 1); });
    html += cellarHtml(x0 + at.cellar);
  } else if (s.set === "room") html += roomHtml(c.width, at.span).replace(/left:(-?[\d.]+)px/g, (m, v) => `left:${x0 + +v}px`);
  const Vx = x0 + (s.set === "cellar" && at.narrow ? 20 : at.V);
  if (s.patch && s.set === "vine") html += `<div data-patch style="position:absolute;left:${Vx - 9}px;bottom:0;width:22px;height:4px;border-radius:50%;background:#6e2530"></div>`;
  if (s.table && s.set === "vine") html += tableHtml(x0 + at.table, s.table, s.rain);
  if (s.fog && s.set !== "room") html += `<div data-fog style="position:absolute;left:${x0 + Math.round(at.span * 0.6)}px;bottom:0;width:${Math.round(at.span * 0.4)}px;height:64px;background:radial-gradient(100% 100% at 100% 100%,rgba(198,204,212,.9) 30%,rgba(198,204,212,0) 96%)"></div>`;
  if (s.snow && s.set === "cellar") html += `<div style="position:absolute;left:${x0 + at.cellar - 5}px;bottom:57px;width:88px;height:4px;background:#fff;border-top:1px solid #aebfd8;border-radius:3px"></div>`;
  box.el.innerHTML = html;
}
// The card: a wide one where there is one, else one of 180 px; none: the bottom edge.
function cardFor(run) {
  const st = run.st || (run.st = { els: new Set(), d: null });
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 72);
  let pool = upperCards(cards, 300, 0.92);
  if (!pool.length) pool = upperCards(cards, 180, 0.92);
  if (!pool.length) return null;
  const low = pool.filter((c) => c.room >= 110);
  return keepChoice(low.length ? low : pool, st.els, 1, () => true, { w: 200, up: 72 })[0] || null;
}
function stageFor(run, card, state) {
  const st = run.st, f = JSON.stringify(state);
  if (st.d && !st.d.dead && st.el === card.el) return fadeFrame(run, st.d, f, 900).then(() => st.d);
  st.el = card.el;
  st.d = run.decorate({ id: "trifun-vineyard", zone: "top", h: VH, inset: 0, sink: 2, data: { f }, pick: onCardEl(card.el), draw: drawStage, grow: fadeIn, leave: fadeOut });
  return Promise.resolve(st.d);
}
const stageSet = (X, o, ms) => {
  Object.assign(X.state, o);
  const d = X.run.st.d;
  if (!d || d.dead) return;
  const f = JSON.stringify(X.state);
  if (ms) fadeFrame(X.run, d, f, ms).catch(() => {});
  else if (d.data.f !== f) { d.data.f = f; DECOR.redraw(d); }
};

// ---- the people
const GROWER = { name: "grower" }; // written out for the self-test's conformance check
function person(X, who, name = "p") {
  const { C, S, run, W } = X;
  const look = { hood: W.rain && !X.indoor, snow: W.snow && !X.indoor, hot: W.hot, blow: (W.wind || W.storm) && !X.indoor ? 1 : 0, bare: X.indoor && (who === "grower" || who === "girl") };
  const sheet = (l) => S[who + lookKey(l)];
  const a = C.actor(sheet(look), who === "fid" ? "fiddler" : who === "grower" ? GROWER.name : who, { speed: X.speed, cycle: 520 });
  Object.assign(a, { who, look, sheet, base: frameIx(who, "stand") });
  a.el.style.opacity = "0";
  a.el.dataset.pose = "stand";
  C.pose(a, a.base, 1);
  if (W.freezing && !X.indoor) follow(run, a.el, breather(run, mouthOf(who), { every: 1600, fx: (r, x, y) => huff(X, a, x, y) }), 120);
  return a;
}
function huff(X, a, x, y) {
  const sp = X.S.huff, d = a.d, el = frameEl(sp, 0, x - sp.w / 2 + d * 3, y - sp.h / 2, { attrs: 'data-huff' });
  if (X.fixed) el.dataset.sfFixed = "";
  X.run.stage.appendChild(el);
  X.run.fx(el, [{ transform: "translate(0px,0px)", opacity: 0 }, { transform: `translate(${d * 3}px,-1px)`, opacity: 1, offset: 0.25 }, { transform: `translate(${d * 11}px,-7px)`, opacity: 0 }], { duration: 900, fill: "both" })
    .finished.then(() => el.remove(), () => el.remove());
}
// Put figure a into the pose, facing d; in the wind the sheet goes with the way it faces.
function set(X, a, name, d = a.d) {
  if (a.who) {
    if (a.look.blow && Math.sign(a.look.blow) !== d) { a.look = { ...a.look, blow: d }; X.C.swap(a, a.sheet(a.look)); }
    a.el.dataset.pose = name;
    a.carry = null;
    a.still = null;
    X.C.pose(a, frameIx(a.who, name), d);
  } else X.C.pose(a, name, d);
}
// Walk to x (px from the card's left), holding `hold` (a HOLD name) or empty-handed.
function go(X, a, x, hold, speed) {
  const to = X.x0 + x, d = Math.sign(to - a.x) || a.d;
  if (a.who) {
    if (a.look.blow && Math.sign(a.look.blow) !== d) { a.look = { ...a.look, blow: d }; X.C.swap(a, a.sheet(a.look)); }
    a.still = null;
    a.carry = hold ? frameIx(a.who, hold + "0") : null;
    a.el.dataset.pose = "walk";
  }
  return X.C.walk(a, X.L, to, speed || a.speed).then((ok) => {
    if (ok && a.who) set(X, a, hold || "stand", d);
    else if (ok && a.rest != null) X.C.pose(a, a.rest, d);
    return ok;
  });
}
const put = (X, a, x, up = 0, d = a.d) => { X.C.place(a, X.x0 + x, X.y - up, d); };
const show = (X, a, from = 0, to = 1, ms = 500) => X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
// In at the card's end `from`, walking to x.
function enter(X, a, from, x, hold, speed, up = 0) {
  put(X, a, from, up, Math.sign(x - from) || 1);
  show(X, a).catch(() => {});
  return go(X, a, x, hold, speed);
}
// Off towards x, fading out as it gets there.
function goOff(X, a, x, hold, speed) {
  const ms = (Math.abs(X.x0 + x - a.x) / (speed || a.speed)) * 1000;
  X.run.later(Math.max(0, ms - 500), () => { if (!X.C.halted) show(X, a, 1, 0, 450).catch(() => {}); });
  return go(X, a, x, hold, speed);
}
const all = async (list) => { if ((await Promise.all(list)).some((ok) => !ok)) throw STOP; return true; };
const wait = (X, ms) => $(X.C.wait(ms));
const front = (a) => a.el.parentNode && a.el.parentNode.appendChild(a.el);
// A thing that is its own figure (the jug, the cane, the hat, the arm).
function prop(X, sp, name, frame = 0) {
  const a = X.C.actor(sp, name, { speed: X.speed });
  a.rest = frame;
  a.still = frame;
  X.C.pose(a, frame, 1);
  return a;
}
// Put thing t so that its point (px, py: from its centre, from its bottom) is
// at the hand of figure a in pose `name`.
const atHand = (X, a, name, which = "f") => { const h = handAt(a.who, name, which); return { x: a.x + a.d * h.dx, y: a.y - h.up }; };
const glide = (X, t, x, y, ms) => { const from = X.C.at(t, t.x, t.y); t.x = x; t.y = y; return X.C.move(t.el, [from, X.C.at(t, x, y)], ms, "ease-in-out"); };

function goatFor(X, led = true) {
  const a = prop(X, X.S[led ? "goat" : "goatLoose"], "goat", 2);
  a.n = 2;
  a.still = null;
  a.rest = 2;
  a.el.style.opacity = "0";
  return a;
}
const GOAT_BACK = 44; // the goat walks this far behind whoever leads it: its rope reaches her hand

// ---- the scenes
async function fox(X) {
  const { at, S } = X, a = prop(X, S.fox, "fox", 3);
  a.still = null;
  a.n = 2;
  a.rest = 2;
  a.el.style.opacity = "0";
  const span = at.span, speed = 66;
  await $(enter(X, a, span - 14, at.V + 30, null, speed));
  await wait(X, 500);
  X.C.pose(a, 2, -1); // sniffs at the first vine
  await wait(X, 1800);
  X.C.pose(a, 3, -1);
  a.el.dataset.pose = "sit";
  await wait(X, 2200);
  X.C.pose(a, 4, -1);
  await wait(X, 2600);
  X.C.pose(a, 3, -1);
  await wait(X, 800);
  a.el.dataset.pose = "trot";
  await $(goOff(X, a, 12, null, speed));
}

async function music(X) {
  const { at, C, S, run, W } = X, n = at.narrow, c = at.cellar;
  const fiddler = person(X, "fid"), g = person(X, "grower"), girl = person(X, "girl"), goat = n ? null : goatFor(X);
  const gx = W.rain ? c - 56 : c - 28, fx = W.rain ? c - 4 : n ? c - 68 : c - 80, girlX = n ? c + 48 : W.rain ? c + 20 : c + 18;
  // in the rain the cellar's roof is at the card's end: the goat keeps a shorter rope
  const goatX = girlX + (W.rain ? GOAT_BACK - 4 : GOAT_BACK);
  const gn = n ? Math.max(20, gx - 44) : gx;
  const fid = n && !W.rain ? c + 16 : fx;
  await all([
    enter(X, g, 12, n && !W.rain ? gn : gx, "shears", 80),
    enter(X, girl, at.w - 10, n ? c + 56 : girlX, goat ? "rope" : null, 60),
    goat && enter(X, goat, at.w + 34, goatX, null, 60),
    (async () => { await wait(X, 1200); return enter(X, fiddler, 12, fid, "fiddle", 70); })(),
  ].filter(Boolean));
  set(X, girl, goat ? "rope" : "stand", -1);
  set(X, fiddler, "fiddle", W.rain ? -1 : n ? -1 : 1);
  set(X, g, "sitShut", W.rain ? 1 : n ? 1 : -1);
  await wait(X, 800);
  for (let i = 0; i < 16; i++) {
    const open = i % 2 === 0;
    set(X, g, open ? "sitOpen" : "sitShut");
    set(X, fiddler, open ? "bowA" : "bowB");
    if (goat && i % 4 === 1) bob(run, girl, [0, 3, 0], 500);
    if (i % 2 === 0) rise(run, run.stage, S.note, fiddler.x + fiddler.d * 8, fiddler.y - 46, { up: 26, ms: 1500, cls: "trifun-note" });
    await wait(X, 800);
  }
  set(X, g, "shears");
  set(X, fiddler, "fiddle");
  await wait(X, 600);
  await all([goOff(X, fiddler, 12, "fiddle", 80), goOff(X, g, 12, "shears", 70), goOff(X, girl, at.w - 10, goat ? "rope" : null, 60), goat && goOff(X, goat, at.w + 34, null, 60)].filter(Boolean));
}

async function bread(X) {
  const { at, C, W } = X, n = at.narrow;
  const g = person(X, "grower"), girl = person(X, "girl"), next = n ? null : person(X, "next"), host = person(X, "host");
  const gx = n ? at.V + 30 : at.V + 34, step = n ? 36 : 50, end = at.span - 14;
  await all([enter(X, g, end + 2 * step, gx, "cap", 90), enter(X, girl, end + 2 * step + step, gx + step, null, 90), next && enter(X, next, end + 2 * step + 2 * step, gx + 2 * step, null, 90)].filter(Boolean));
  for (const a of [g, girl, next]) if (a) set(X, a, a === g ? "cap" : "stand", -1);
  await wait(X, 600);
  const lay = handAt("host", "lay"), hx = at.table + lay.dx;
  front(host);
  await $(enter(X, host, at.span - 10, hx, "bread", 46, -5));
  set(X, host, "bread", -1);
  await wait(X, 800);
  set(X, host, "lay", -1);
  await wait(X, 800);
  stageSet(X, { table: "bread" });
  set(X, host, "smooth1");
  await wait(X, 600);
  for (let i = 0; i < 4; i++) { set(X, host, i % 2 ? "smooth1" : "smooth2"); await wait(X, 550); }
  if (W.wind || W.storm) set(X, host, "smooth1");
  else {
    set(X, host, "stand");
    const back = n ? 8 : 16;
    await $(C.move(host.el, [C.at(host, host.x, host.y), C.at(host, host.x + back, host.y)], 700, "ease-in-out"));
    C.place(host, host.x + back, host.y);
  }
  await wait(X, 1200);
  set(X, girl, "capUp");
  await wait(X, 800);
  set(X, girl, "redhat");
  await wait(X, 3600);
  const off = at.span - 6 + 3 * step;
  if (W.wind || W.storm) set(X, host, "stand", -1);
  await all([goOff(X, host, at.span + 10, null, 80), goOff(X, g, off - 2 * step, "cap", 80), goOff(X, girl, off - step, "redhat", 80), next && goOff(X, next, off, null, 80)].filter(Boolean));
}

async function cut(X) {
  const { at, C, S, run, W } = X, n = at.narrow, V = at.V, later = !!X.D.st.chosen;
  // the goat first, so that in the file it walks behind the people's coats
  const goat = n ? null : goatFor(X), g = person(X, "grower"), girl = person(X, "girl"), host = n ? null : person(X, "host"), next = n ? null : person(X, "next");
  const home = V + 30;
  // the file's places behind him; in a storm all stand closer
  const places = W.storm ? [22, 72, 90] : [28, 92, 118];
  // beat 1: into the free ground before the first vine, the grower ahead
  const others = [girl, host, next];
  const waits = later || n;
  // who only waits stands clear of the chosen vine, one of them beyond him
  const startAt = n ? [V - 36] : later ? [V - 36, V - 126, V + 66] : [V - 34, V - 88, V - 112];
  const jobs = [enter(X, g, 12, home, "shears", 80)];
  others.forEach((a, i) => { if (a) jobs.push(enter(X, a, later && i === 2 ? at.w - 12 : 12 - (i + 1) * 30, startAt[i], a === girl && goat ? "rope" : null, 70)); });
  if (goat) jobs.push(enter(X, goat, -60, startAt[0] - GOAT_BACK, null, 70));
  front(girl);
  await all(jobs);
  set(X, g, "shears", -1);
  await wait(X, 900);
  set(X, g, "shears", 1); // turns his back on it
  const followers = others.filter(Boolean);
  // the file walks behind him: each keeps its place
  const file = (x, places, speed) => {
    const out = [go(X, g, x, "shears", speed)];
    if (!waits) {
      followers.forEach((a, i) => out.push(go(X, a, x - places[i], a === girl ? "rope" : null, speed)));
      out.push(go(X, goat, x - places[0] - GOAT_BACK, null, speed));
    }
    return all(out);
  };
  const fade = (to) => { if (W.fog) C.move(g.el, [{ opacity: +g.el.style.opacity }, { opacity: to }], 1500).catch(() => {}); };
  // he stops far enough on that nobody behind him stands before the chosen vine
  const first = Math.max(at.row[1] - 22, V + 142), stops = n ? [at.row[0] - 26] : later ? [at.row[2] - 22, at.row[3] - 22] : [first, Math.max(at.row[2] - 22, first + 40)];
  for (const [i, x] of stops.entries()) {
    if (!n && later && i === 0) C.place(g, g.x, X.y + 5); // passes before the one who waits there
    await file(x, places, 46);
    C.place(g, g.x, X.y);
    set(X, g, "shearsBend", 1);
    await wait(X, 1300);
    set(X, g, "shake1");
    await wait(X, 420);
    set(X, g, "shake2");
    await wait(X, 420);
    set(X, g, "shake1");
    await wait(X, 420);
    set(X, g, "shake2");
    await wait(X, 420);
    if (i === 0 && !n && !waits) await wait(X, 200);
  }
  if (!n && !waits) { // he stops so suddenly that the file closes up
    const close = [places[0] - 8, places[1] - 14, places[2] - 24];
    await all([go(X, girl, g.x - X.x0 - close[0], "rope", 80), go(X, host, g.x - X.x0 - close[1], null, 80), go(X, next, g.x - X.x0 - close[2], null, 80), go(X, goat, g.x - X.x0 - close[0] - GOAT_BACK, null, 80)]);
    for (const a of [girl, host, next]) bob(run, a, [0, 5, 0], 300, "X");
    await wait(X, 1400);
  }
  // beat 3: to the end of the row, and back between them and us
  const endX = n ? at.row[0] - 22 : at.span - 14;
  fade(0.3);
  await $(go(X, g, endX, "shears", 70));
  await wait(X, 500);
  front(g);
  C.place(g, g.x, X.y + 5);
  fade(1);
  const jobs2 = [go(X, g, home, "shears", 72)];
  if (!waits) {
    jobs2.push((async () => {
      await wait(X, ((endX - (next.x - X.x0)) / 72) * 1000 + 500);
      const back = W.storm ? [60, 80, 102] : [60, 92, 122];
      return all([go(X, next, V + back[0], null, 72), go(X, host, V + back[1], null, 72), go(X, girl, V + back[2], "rope", 72).then((ok) => { if (ok) set(X, girl, "rope", -1); return ok; }),
        // the goat comes round past her and turns back to her: the rope runs to her hand
        go(X, goat, V + back[2] + GOAT_BACK, null, 72).then((ok) => { if (ok) C.pose(goat, goat.rest, -1); return ok; })]);
    })());
  }
  await all(jobs2);
  C.place(g, g.x, X.y);
  set(X, g, "hand", -1); // his free hand on the vine
  await wait(X, 900);
  set(X, g, "nod");
  await wait(X, 450);
  set(X, g, "hand");
  await wait(X, 450);
  set(X, g, "nod");
  await wait(X, 450);
  set(X, g, "hand");
  X.D.st = { ...X.D.st, chosen: true };
  if (next) {
    if (!waits) set(X, next, "look2", -1);
    else set(X, next, "stand", -1);
    set(X, host, "stand", waits ? 1 : -1);
  }
  await wait(X, 1200);
  if (W.snow) { // brushes the vine clean with his cap
    for (let i = 0; i < 4; i++) { set(X, g, i % 2 ? "brush2" : "brush", -1); await wait(X, 450); if (i === 1) stageSet(X, { brushed: true }, 500); }
    set(X, g, "capUp");
    await wait(X, 600);
  }
  if (W.freezing) { set(X, g, "blow", -1); await wait(X, 1600); }
  // beat 4: one cut
  set(X, g, "cutOpen", -1);
  await wait(X, 1600);
  set(X, g, "cutShut");
  const cane = prop(X, S.cane, "cane", 0);
  put(X, cane, V + 14, 14, 1);
  stageSet(X, { cut: true });
  X.D.st = { ...X.D.st, cuts: (X.D.st.cuts || 0) + 1 };
  await $(glide(X, cane, X.x0 + V + 2, X.y - 8, 500));
  cane.rest = 1;
  C.pose(cane, 1, 1);
  await $(glide(X, cane, X.x0 + V - 8, X.y + 1, 350));
  await wait(X, 700);
  set(X, g, "pocket");
  await wait(X, 900);
  // beat 5: the sky
  set(X, g, "stand");
  await wait(X, 300);
  if (X.W.sky === "rain" || X.W.sky === "snow") {
    set(X, g, "capUp");
    await wait(X, 600);
    set(X, g, "wide");
    await wait(X, 2600);
    set(X, g, "capUp");
    await wait(X, 600);
    set(X, g, "stand");
  } else if (W.clear) {
    set(X, g, "sky");
    await wait(X, 1300);
    for (let i = 0; i < 4; i++) { set(X, g, i % 2 ? "stand" : "skyShake"); await wait(X, 350); }
    set(X, g, "capEyes");
    await wait(X, 2200);
  } else {
    set(X, g, "sky");
    await wait(X, 900);
    set(X, g, "palms");
    await wait(X, 2200);
  }
  if (n) { // the girl picks up the cane and keeps it
    set(X, g, "stand", -1);
    const reach = handAt("girl", "pick");
    await $(go(X, girl, cane.x - X.x0 - 14 - reach.dx, null, 60));
    front(girl);
    set(X, girl, "pick", 1);
    await wait(X, 900);
    front(cane);
    const hold = (d) => { set(X, girl, "cane", d); const h = atHand(X, girl, "cane"); C.pose(cane, 0, 1); C.place(cane, h.x, h.y + 12); };
    cane.rest = cane.still = 0;
    hold(1);
    cane.el.dataset.held = "girl";
    await wait(X, 1600);
    hold(-1);
    await wait(X, 600);
  } else {
    // the goat has the end of the cane
    front(goat);
    C.place(goat, goat.x, X.y + 5); // passes in front of them, not through them
    const reach = handAt("grower", "handLow"), hx = g.x - reach.dx;
    set(X, girl, "stand");
    C.swap(goat, X.S.goatLoose); // she has let go of the rope
    await $(go(X, goat, hx - X.x0 - 44, null, 90));
    C.place(goat, goat.x, X.y);
    X.C.pose(goat, 3, 1);
    await wait(X, 700);
    const mouth = () => ({ x: goat.x + 18, y: goat.y - 22 });
    set(X, g, "handLow", -1);
    X.C.pose(goat, 2, 1);
    cane.rest = cane.still = 1;
    await $(glide(X, cane, mouth().x + 14, mouth().y + 5, 500));
    front(cane);
    cane.el.dataset.held = "both";
    g.el.dataset.tug = "1";
    await wait(X, 700);
    for (let i = 0; i < 3; i++) {
      for (const t of [goat, cane, g]) bob(run, t, [0, -5, 0], 500, "X");
      await wait(X, 700);
    }
    delete g.el.dataset.tug;
    set(X, g, "stand"); // he lets him have it
    cane.el.dataset.held = "goat";
    await wait(X, 900);
    const off = at.span + 30, gd = goat.x - (X.x0 - 40);
    C.pose(goat, 2, -1); // turns with it
    await $(glide(X, cane, goat.x - 32, mouth().y + 4, 250));
    X.run.later((gd / 70) * 1000 - 500, () => { if (!C.halted) show(X, cane, 1, 0, 450).catch(() => {}); });
    await all([goOff(X, goat, -40, null, 70), C.walk(cane, null, cane.x - gd, 70),
      goOff(X, g, off, null, 70), goOff(X, girl, off + 40, null, 70), goOff(X, host, off + 80, null, 70), goOff(X, next, off + 110, null, 70)]);
    return;
  }
  await all([goOff(X, g, 12, null, 70), goOff(X, girl, 12, "cane", 70), C.walk(cane, null, cane.x - (girl.x - X.x0 - 12), 70), show(X, cane, 1, 0, ((girl.x - X.x0 - 12) / 70) * 1000)]);
}

async function wine(X) {
  const { at, C, S, run } = X, n = at.narrow, V = at.V;
  const next = n ? null : person(X, "next"), host = n ? null : person(X, "host"), g = person(X, "grower"), girl = person(X, "girl");
  const jug = prop(X, S.jug, "jug", 0), gx = V + 32, far = at.span - 12;
  jug.el.style.opacity = "0";
  // the jug at the grower's hand, its handle towards him: 0 upright, 1 tipped, 2 upside down
  const JUG_AT = [[6, 8], [3, 14], [6, 9]];
  const holdJug = (pose, d, f) => {
    set(X, g, pose, d);
    const h = atHand(X, g, pose);
    jug.rest = jug.still = f;
    C.pose(jug, f, -d);
    C.place(jug, h.x + d * JUG_AT[f][0], h.y + JUG_AT[f][1], -d);
  };
  await all([next && enter(X, next, 12, V - 60, null, 80), host && enter(X, host, -24, V - 94, null, 80), enter(X, g, far, gx, null, 90)].filter(Boolean));
  set(X, g, "stand", -1);
  // the girl brings the jug in both arms before her chest, taking small steps
  girl.cycle = 360;
  const to = gx + 35, speed = Math.max(30, (far - to) / 7);
  await $(enter(X, girl, far, to, "jug", speed));
  set(X, girl, "jug", -1);
  set(X, g, "takeJug", 1); // takes it by the handle
  await wait(X, 900);
  // she lets go: the jug is his
  C.pose(jug, 0, -1);
  C.place(jug, girl.x - 7, girl.y - 2, -1);
  front(jug);
  jug.el.style.opacity = "1";
  jug.el.dataset.held = "both";
  set(X, girl, "stand", -1);
  await wait(X, 600);
  jug.el.dataset.held = "grower";
  holdJug("jugOne", 1, 0);
  await wait(X, 500);
  holdJug("pourIn", -1, 0);
  const pour = async (ms) => {
    holdJug("pourIn", -1, 1);
    const stream = prop(X, S.stream, "stream", 0);
    C.place(stream, jug.x - 6, X.y + 1);
    C.cycle(stream, 0, 2, 260);
    stageSet(X, { patch: true }); // where the line ends
    g.el.dataset.pouring = "1";
    await wait(X, ms);
    stream.el.remove();
    delete g.el.dataset.pouring;
    holdJug("pourIn", -1, 0);
  };
  await wait(X, 500);
  await pour(2800);
  await wait(X, 700);
  // she listens at the vine
  front(girl);
  await all([go(X, girl, V - 14, null, 56)]);
  set(X, girl, "kneel", 1);
  await wait(X, 600);
  set(X, girl, "listen", 1);
  await wait(X, 3600);
  set(X, girl, "stand", 1);
  await wait(X, 500);
  await $(C.move(girl.el, [C.at(girl, girl.x, girl.y), C.at(girl, girl.x - 16, girl.y)], 600, "ease-in-out"));
  C.place(girl, girl.x - 16, girl.y);
  set(X, girl, "point", 1);
  await wait(X, 2000);
  set(X, girl, "stand", 1);
  await pour(2200);
  // upside down to show her; the free hand pats the stock
  holdJug("pourIn", -1, 2);
  await wait(X, 1800);
  for (let i = 0; i < 6; i++) { holdJug(i % 2 ? "patB" : "patA", -1, 2); await wait(X, 420); }
  holdJug("pourIn", -1, 0);
  await wait(X, 500);
  // off with the jug in his hand
  const off = far + 20, jd = X.x0 + off - g.x;
  holdJug("jugOne", 1, 0);
  await wait(X, 300);
  await all([
    (async () => { X.run.later((jd / 70) * 1000 - 500, () => { if (!C.halted) { show(X, g, 1, 0, 450).catch(() => {}); show(X, jug, 1, 0, 450).catch(() => {}); } }); return go(X, g, off, "jugOne", 70); })(),
    C.move(jug.el, [C.at(jug, jug.x, jug.y), C.at(jug, jug.x + jd, jug.y)], (jd / 70) * 1000),
    goOff(X, girl, off, null, 60), next && goOff(X, next, 12, null, 80), host && goOff(X, host, -10, null, 80),
  ].filter(Boolean));
}

async function glass(X) {
  const { at, C } = X, n = at.narrow, V = at.V;
  const whos = n ? ["grower", "next"] : ["grower", "host", "next", "fid"];
  const people = whos.map((w) => person(X, w)), girl = person(X, "girl");
  const step = n ? 44 : Math.min(52, (at.span - 38 - V) / 4);
  const xs = people.map((_, i) => Math.round(V + 30 + i * step));
  const gx = n ? Math.min(at.w - 16, xs[1] + 44) : Math.round(V + 30 + 4 * step);
  const end = at.span - 8;
  await all([...people.map((a, i) => enter(X, a, end + i * 34, xs[i], "glass", 90)), enter(X, girl, end + people.length * 34, gx, null, 90)]);
  people.forEach((a) => set(X, a, "glass", -1));
  set(X, girl, "stand", -1);
  await wait(X, 1200);
  for (const a of people) { set(X, a, "glassUp", -1); await wait(X, 1100); }
  await wait(X, 600);
  set(X, girl, "spy", -1);
  await wait(X, 4000);
  set(X, girl, "stand", -1);
  for (const a of people) set(X, a, "glass", -1);
  await wait(X, 800);
  for (const [i, a] of people.entries()) {
    const x = at.table + handAt(a.who, "glassSet").dx - 4 + i * 3;
    await $(go(X, a, x, "glass", 130));
    set(X, a, "glassSet", -1);
    await wait(X, 450);
    stageSet(X, { table: "g" + (i + 1) });
    set(X, a, "setEmpty", -1);
    await wait(X, 300);
    await $(goOff(X, a, -14, null, 130));
  }
  await $(goOff(X, girl, end, null, 90));
  await wait(X, 800);
}

async function door(X) {
  const { at, C, S, run } = X, n = at.narrow, c = at.cellar, D = c + 23;
  const g = person(X, "grower"), next = n ? null : person(X, "next"), host = person(X, "host"), girl = person(X, "girl"), goat = n ? null : goatFor(X, false);
  const line = [g, next, host, girl, goat].filter(Boolean), gap = n ? 34 : 42;
  const xs = line.map((_, i) => c - 16 - i * gap);
  await all(line.map((a, i) => enter(X, a, 12 - i * 34, Math.max(12, xs[i]), null, 80)));
  await wait(X, 600);
  // on to the door, each the next place up
  const up = () => all(line.map((a, i) => go(X, a, Math.max(12, c - 16 - i * gap), null, 60)));
  // the opening's right edge (the open leaf) and, for one that does not duck, its lintel
  const edge = X.x0 + c + 33;
  const cutAt = (a, x, top = -20) => ({ ...C.at(a, x, a.y), clipPath: `inset(${top}px ${Math.round(x + a.w / 2 - edge)}px -20px -20px)` });
  const through = async (a, from, to, ms, top) => {
    await $(C.move(a.el, [cutAt(a, from, top), cutAt(a, to, top)], ms));
    a.x = to;
  };
  const inside = async (a, pose, ms = 1100) => {
    await wait(X, 500);
    set(X, a, pose, 1);
    await wait(X, 700);
    await through(a, a.x, edge + 30, ms);
    a.el.style.opacity = "0";
  };
  const enterDoor = async (a, pose) => {
    await $(go(X, a, D - 16, null, 50));
    await inside(a, pose);
    line.shift();
  };
  await enterDoor(g, "duck");
  await up();
  if (next) { await enterDoor(next, "side"); await up(); }
  // the tall host: her high hat is brushed off on the lintel
  await $(go(X, host, D - 20, null, 50));
  set(X, host, "duck", 1);
  await wait(X, 900);
  const hat = prop(X, S.tallhat, "hat", 0);
  const hy = handAt("host", "duck");
  C.place(hat, host.x + hy.dx - 4, host.y - 38);
  host.look = { ...host.look, bare: true, blow: 0 };
  C.swap(host, host.sheet(host.look));
  await $(glide(X, hat, X.x0 + c + 10, X.y - 34, 500));
  await through(host, host.x, edge + 30, 1200);
  host.el.style.opacity = "0";
  line.shift();
  await wait(X, 800);
  const arm = prop(X, S.arm, "arm", 0);
  arm.el.style.opacity = "0";
  C.place(arm, X.x0 + D + 6, X.y - 4);
  await all([show(X, arm, 0, 1, 300), glide(X, arm, X.x0 + D - 1, X.y - 14, 900)]);
  await wait(X, 1100);
  await all([glide(X, arm, X.x0 + D + 6, X.y - 4, 900), glide(X, hat, X.x0 + D + 2, X.y - 18, 900), show(X, arm, 1, 0, 900), show(X, hat, 1, 0, 900)]);
  hat.el.remove();
  arm.el.remove();
  await up();
  // the girl, who would fit under it twice, ducks lower than anybody
  await enterDoor(girl, "duckLow");
  if (goat) {
    await $(go(X, goat, D - 14, null, 50));
    const lintel = goat.h - 2 - 34;
    await through(goat, goat.x, edge + 30, 1200, lintel);
    goat.el.style.opacity = "0";
    await wait(X, 1600);
    C.pose(goat, { from: 0, n: 2, ms: 520 }, 1); // and out again, backwards
    goat.el.dataset.pose = "back";
    goat.el.style.opacity = "1";
    await through(goat, edge + 30, X.x0 + c - 44, 2200, lintel);
    goat.el.style.clipPath = "";
    C.place(goat, X.x0 + c - 44, goat.y);
    C.pose(goat, 2, 1);
    await wait(X, 1400);
    await $(goOff(X, goat, 12, null, 80));
  } else await wait(X, 2000);
}

async function nextyear(X) {
  const { at, C } = X;
  const host = person(X, "host"), next = person(X, "next"), T = at.table;
  const hx = T + handAt("host", "take").dx - 4, V = at.V;
  // on a narrow card the two meet beyond the chosen vine
  const meet = at.narrow ? V + 30 : hx;
  await all([enter(X, host, at.span - 10, hx, null, 80), (async () => { await wait(X, 700); return enter(X, next, at.span - 10, meet + 66, null, 80); })()]);
  set(X, host, "stand", -1);
  set(X, next, "stand", -1);
  await wait(X, 700);
  set(X, host, "take", -1);
  await wait(X, 900);
  stageSet(X, { table: "bare" });
  set(X, host, "fold1", -1); // hanging open from her two hands
  await wait(X, 1800);
  set(X, host, "fold2"); // corner to corner
  await wait(X, 1600);
  set(X, host, "fold3"); // and once again
  await wait(X, 1600);
  set(X, host, "cloth");
  await wait(X, 1000);
  if (at.narrow) await $(go(X, host, meet, "cloth", 60));
  set(X, host, "give", 1);
  await wait(X, 800);
  // he wipes his hands, front and back
  for (const p of ["wipeA", "wipeB", "wipeA", "wipeB"]) { set(X, next, p); await wait(X, 600); }
  set(X, next, "stand");
  await wait(X, 300);
  await $(go(X, next, host.x - X.x0 + 42, null, 40));
  front(next);
  set(X, next, "reach2", -1);
  await wait(X, 1000); // both with both hands on it
  set(X, host, "gave", 1);
  set(X, next, "holdBoth", -1);
  await wait(X, 1100);
  set(X, host, "stand", 1);
  await wait(X, 400);
  set(X, next, "cloth", -1);
  await wait(X, 800);
  // off as upright as she came, a little too fast; then slower
  set(X, next, "cloth", 1);
  const mid = next.x - X.x0 + 60;
  front(next);
  await $(go(X, next, mid, "cloth", 96));
  await $(goOff(X, next, Math.max(mid + 40, at.span - 8), "cloth", 36));
  await $(goOff(X, host, -14, null, 70));
}

async function table(X) {
  const { at, C, S } = X;
  X.indoor = true;
  const mid = Math.round(at.span / 2), gap = at.narrow ? 46 : 54;
  const g = person(X, "grower"), next = person(X, "next"), girl = person(X, "girl");
  put(X, g, mid - gap, 9, 1);
  put(X, next, mid + gap, 9, -1);
  put(X, girl, mid, 12, -1);
  set(X, g, "stand", 1);
  set(X, next, "stand", -1);
  set(X, girl, "stand", -1);
  const board = prop(X, S.long, "board", 0);
  C.place(board, X.x0 + mid, X.y);
  if (at.narrow) board.el.sq.style.transform = `scaleX(${Math.min(1, (at.w - 20) / S.long.w)})`;
  board.el.style.opacity = "0";
  await all([g, next, girl, board].map((a) => show(X, a, 0, 1, 700)));
  await wait(X, 1200);
  set(X, g, "mid", 1);
  await wait(X, 1400);
  set(X, g, "apart1");
  await wait(X, 2600);
  set(X, next, "peer", -1);
  await wait(X, 2400);
  set(X, g, "apart2");
  await wait(X, 3200);
  // she takes hold of them and pushes them together
  set(X, girl, "stand", -1);
  front(girl);
  front(board);
  await $(C.move(girl.el, [C.at(girl, girl.x, girl.y), C.at(girl, g.x, X.y - 8)], 1200, "ease-in-out"));
  C.place(girl, g.x, X.y - 8);
  set(X, girl, "push1", 1); // both his hands, from outside
  g.el.dataset.pushed = "1";
  await wait(X, 2200);
  set(X, girl, "push2");
  set(X, g, "apart1");
  await wait(X, 1000);
  set(X, g, "mid");
  await wait(X, 2600);
  set(X, girl, "stand", 1);
  await $(C.move(girl.el, [C.at(girl, girl.x, girl.y), C.at(girl, X.x0 + mid, X.y - 12)], 900, "ease-in-out"));
  C.place(girl, X.x0 + mid, X.y - 12);
  for (let i = 0; i < 4; i++) { bob(X.run, g, [0, 6, 0], 500); await wait(X, 600); }
  set(X, next, "stand", -1);
  await wait(X, 3200);
  await all([g, next, girl, board].map((a) => show(X, a, 1, 0, 700)));
}

async function goodnight(X) {
  const { at, C, S, run } = X, V = at.V, last = at.row[at.row.length - 1];
  const g = person(X, "grower"), girl = person(X, "girl");
  const shine = run.glow(g.el.fl, 46, g.w / 2 + 20, g.h - 14);
  // she stands half behind the last vine
  const hide = prop(X, S[vineName(false, false, X.state.wx)], "screen-vine", 0);
  hide.el.style.opacity = "0";
  put(X, girl, last - 6, 0, -1);
  set(X, girl, "stand", -1);
  C.place(hide, X.x0 + last - VINE_FOOT + hide.w / 2, X.y);
  await all([show(X, girl, 0, 1, 900), show(X, hide, 0, 1, 900)]);
  await $(enter(X, g, at.narrow ? 12 : at.span - 10, V + 26, "lantern", 56));
  set(X, g, "lantLook", -1);
  await wait(X, 900);
  set(X, g, "glow", -1); // looks round, sees nobody
  await wait(X, 1400);
  set(X, g, "lantLook", -1);
  await wait(X, 700);
  for (let i = 0; i < 5; i++) { set(X, g, i % 2 ? "lantLook" : "lantPat", -1); await wait(X, 450); }
  set(X, g, "lantern", -1);
  await wait(X, 500);
  front(girl);
  await $(go(X, girl, V - 24, null, 62));
  set(X, girl, "stand", 1);
  for (let i = 0; i < 5; i++) { set(X, girl, i % 2 ? "pat2" : "pat", 1); await wait(X, 450); }
  set(X, girl, "stand", -1);
  // they go, his free hand on her hat
  front(g);
  const hand = handAt("grower", "onhead").dx;
  await $(go(X, g, V - 24 + hand + 2, "lantern", 50));
  set(X, g, "onhead", -1);
  shine.style.left = `${g.w / 2 - 8 - 23}px`; // in his other hand now
  await wait(X, 700);
  const dist = Math.max(20, V - 24 - 10), ms = (dist / 34) * 1000;
  run.later(Math.max(0, ms - 500), () => { if (!C.halted) { show(X, g, 1, 0, 450).catch(() => {}); show(X, girl, 1, 0, 450).catch(() => {}); } });
  show(X, hide, 1, 0, 700).catch(() => {});
  await all([go(X, g, g.x - X.x0 - dist, "onhead", 34), go(X, girl, girl.x - X.x0 - dist, null, 34)]);
}

// No card wide enough: along the bottom of the screen.
async function walkBy(X, scene) {
  const { C, S } = X, w = innerWidth, speed = 60;
  const P = (who, hold) => ({ a: person(X, who), hold });
  let list;
  if (scene === "fox") { const a = prop(X, S.fox, "fox", 0); a.still = null; a.n = 2; a.el.style.opacity = "0"; list = [{ a }]; }
  else if (scene === "music") list = [P("grower", "shears"), P("girl")];
  else if (scene === "bread" || scene === "cut" || scene === "wine") list = [P("host", "bread"), P("grower", "cap")];
  else if (scene === "glass" || scene === "door") { const goat = goatFor(X); list = [P("grower"), P("girl", "rope"), { a: goat }]; }
  else if (scene === "nextyear") list = [P("next", "cloth")];
  else { list = [P("grower", "lantern")]; X.run.glow(list[0].a.el.fl, 46, list[0].a.w / 2 + 20, list[0].a.h - 14); }
  const gaps = [0, 48, GOAT_BACK + 48];
  await all(list.map(({ a, hold }, i) => {
    put(X, a, w + 20 + gaps[i], 0, -1);
    show(X, a).catch(() => {});
    return go(X, a, -50 + gaps[i], hold, speed);
  }));
}

const SCENES = { fox, music, bread, cut, wine, glass, door, nextyear, table, goodnight };
const SPEEDS = 70; // px a second, unless a walk says otherwise

async function svetiTrifun(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "stDate", {});
  const key = "n_" + ctx.phase + (ctx.phase === "night" && ctx.rising === true ? "s" : "");
  const n = D.st[key] || 0, scene = sceneAt(ctx, n);
  const S = sprites(), W = wxOf(ctx);
  const card = cardFor(run), at = card && stageOn(card.width);
  const state = { ...stateOf(scene), brushed: false, wx: W.snow ? "snow" : W.freezing ? "frost" : "", snow: W.snow, rain: W.rain, fog: W.fog, wind: W.wind || W.storm, sway: 0 };
  if (card) await stageFor(run, card, state);
  if (run.dead) return;
  diaryMark(D, key, n + 1);
  const y = card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2;
  const L = card ? { c: card, x0: card.l, x1: card.r, y } : edgeLeg(-1, 40);
  return castPass(run, { legs: card ? [L] : null, speed: SPEEDS }, async (C) => {
    const X = { run, ctx, C, S, W, D, L, at, state, scene, y, x0: card ? card.l : 0, speed: SPEEDS, indoor: false, fixed: !card };
    // in a storm the canes and stakes sway
    const gale = { on: W.storm && !!card };
    const sway = () => { if (!gale.on || C.halted) return; stageSet(X, { sway: (X.state.sway % 2) + 1 }); run.later(420, sway); };
    if (gale.on && state.set === "vine") sway();
    try {
      await (card ? SCENES[scene](X) : walkBy(X, scene));
    } finally { gale.on = false; }
    await $(C.wait(700));
    return true;
  });
}

defineSeason({
  id: "sveti-trifun-rs",
  name: "Sveti Trifun",
  since: "0.3.4",
  version: 2,
  aka: ["Свети Трифун", "Trifundan", "Трифундан"],
  cultures: ["serbia"],
  date: DATE.fixed(2, 14),
  region: "Wine-growing districts",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: svetiTrifun,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the old grower", select: '[data-sf-actor="grower"]' },
    decor: { name: "the vineyard", id: "trifun-vineyard", min: 1 },
  },
  internals: { ART, ST_PAL, WHO, POSES, FRAMES, orderOf, sceneOf, sceneAt, wxOf, stateOf, stageOn, figure, handAt, sprites },
});

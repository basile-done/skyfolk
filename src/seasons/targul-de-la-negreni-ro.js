// targul-de-la-negreni-ro: Târgul de la Negreni, the big autumn fair on the second weekend of October by the Crișul Repede (Thursday the sellers arrive and lay their things out on blankets, Friday the rest, Saturday and Sunday buyers look, turn plates over and bargain and shake hands while a train rolls through the middle of the fair, Sunday dusk everything is packed)
//
// Nobody is drawn as a type: everyone wears plain autumn clothes. The goods
// are plain household things of the show's own choosing: no icon, no folk
// costume, nothing with letters. No umbrellas: hoods in rain and storm. The
// scenes are actors on one card (the blanket), the table stall on a second,
// the rails on a third (castPass); without a card wide enough, three buyers,
// the seller with his blanket or a hedgehog cross the bottom of the screen.
// The date's record (diaryOf) counts the sequences of each part of the day
// (scenes take turns), the plates sold, the clock, and the gingerbread beads.

// ---- art
const NG_PAL = {
  ...PAL,
  s: "#efc09a", h: "#3a2a22", m: "#b0685a", k: "#2a2424",
  C: "#6d5844", c: "#54422f", // coat (recoloured per person)
  T: "#47454e", t: "#35333c", K: "#231f22", // trousers, shoes
  Y: "#5c5a66", // hat, scarf
  M: "#8a4a3a", // mittens
  w: "#f2ecdc", n: "#ffffff", R: "#c2433a", u: "#3f66a8", y: "#e8b84a", e: "#4f8a4a",
  X: "#6e4a2a", x: "#b07f4a", z: "#d8b36a", a: "#8a5a2e", // wood, brass, gingerbread
  V: "#e8ddc4", v: "#c8574a", // blanket checks
  P: "#b8996c", p: "#8f7350", // brown paper
  G: "#7f8873", g: "#66705c", // tarpaulin
  q: "#9aa0a8", Q: "#6d7280", // stone, metal
  D: "#2d2a30", r: "#8f7230", // shadow, the clock's dull brass rod
  L: "#94561f", l: "#e0c58a", // bead, string
};
const ngPal = (o) => ({ ...NG_PAL, ...o });
const ngBox = (g, x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };
const ngPut = (g, rows, x, y) => rows.forEach((r, j) => [...r].forEach((ch, i) => ch !== "." && px(g, x + i, y + j, ch)));
const ngThick = (g, x0, y0, x1, y1, ch, n = 2) => { for (let i = 0; i < n; i++) line(g, x0 + i, y0, x1 + i, y1, ch); };

// ---- the people: one figure drawn side on, facing right, ground row 27
// A pose: legs ("stand" | 0…3 | "crouch" | "sit"), hip, sh, head, near / far
// (the hand), back (the head turned the other way), eyes ("shut"), wrap (a
// blanket round him), prop (a thing under the near arm). Every hand is the
// same few skin pixels.
const NG_POSES = {};
const NG_NAMES = [];
const ngPose = (name, o) => { NG_POSES[name] = o; NG_NAMES.push(name); };
const STAND = { legs: "stand", hip: [12, 19], sh: [12, 12], head: [13, 7] };
const CROUCH = { legs: "crouch", hip: [10, 22], sh: [12, 16], head: [13, 11] };
const SIT = { legs: "sit", hip: [12, 20], sh: [12, 14], head: [13, 9] };
ngPose("stand", { ...STAND, near: [14, 19] });
for (const k of [0, 1, 2, 3]) ngPose(`walk${k}`, { ...STAND, legs: k, sh: [12, 12 + (k % 2 ? 0 : 1)], head: [13, 7 + (k % 2 ? 0 : 1)], near: [[10, 18], [13, 19], [17, 18], [13, 19]][k] });
ngPose("carry", { ...STAND, near: [18, 16], far: [22, 16] });
for (const k of [0, 1, 2, 3]) ngPose(`carry${k}`, { ...STAND, legs: k, near: [18, 16], far: [22, 16] });
// the parcel and the clock under the near arm, the forearm across them
// (the arm crosses the clock below its face)
const NG_ARM = { parcel: { near: [17, 17], elbow: [9, 16] }, clock: { near: [17, 21], elbow: [9, 18] } };
for (const [n, prop] of [["bag", "parcel"], ["clk", "clock"]]) {
  ngPose(n, { ...STAND, ...NG_ARM[prop], prop });
  for (const k of [0, 1, 2, 3]) ngPose(`${n}${k}`, { ...STAND, legs: k, ...NG_ARM[prop], prop });
}
ngPose("bend", { legs: "stand", hip: [11, 20], sh: [14, 15], head: [17, 12], near: [20, 22], far: [23, 22] });
ngPose("dust1", { legs: "stand", hip: [11, 20], sh: [14, 15], head: [17, 12], near: [19, 20] });
ngPose("dust2", { legs: "stand", hip: [11, 20], sh: [14, 15], head: [17, 12], near: [23, 21] });
ngPose("ear", { legs: "stand", hip: [10, 20], sh: [14, 15], head: [19, 15], near: [15, 22], eyes: "shut" });
ngPose("back", { ...STAND, near: [14, 19], back: true });
ngPose("look", { ...STAND, sh: [12, 12], head: [15, 8], near: [14, 19] });
ngPose("point", { ...STAND, near: [21, 15] });
ngPose("nod", { ...STAND, head: [15, 9], near: [14, 19], eyes: "shut" });
ngPose("pay", { ...STAND, near: [21, 15] });
// a forearm held out at waist height: an offer, and the two of a handshake
ngPose("offer", { ...STAND, near: [20, 16], elbow: [14, 17] });
ngPose("offer2", { ...STAND, near: [20, 17], elbow: [14, 17] });
ngPose("shake1", { ...STAND, head: [12, 7], near: [14, 19], eyes: "shut" });
ngPose("shake2", { ...STAND, head: [14, 7], near: [14, 19], eyes: "shut" });
ngPose("tilt", { ...STAND, head: [12, 8], near: [14, 19] });
ngPose("crank1", { ...STAND, near: [20, 17] });
ngPose("crank2", { ...STAND, near: [23, 17] });
ngPose("hold", { ...STAND, near: [21, 19] });
ngPose("spread", { ...STAND, near: [20, 11], far: [21, 17] });
ngPose("wave1", { ...STAND, near: [19, 12], elbow: [16, 18] });
ngPose("wave2", { ...STAND, near: [21, 13], elbow: [16, 18] });
ngPose("fan1", { ...STAND, near: [18, 15] });
ngPose("fan2", { ...STAND, near: [18, 17] });
ngPose("hang", { ...STAND, sh: [13, 13], head: [15, 8], near: [21, 17], far: [23, 18] });
ngPose("crouch", { ...CROUCH, near: [17, 21] });
ngPose("reach", { ...CROUCH, sh: [13, 17], head: [14, 12], near: [19, 23], far: [23, 25] });
ngPose("chest", { ...CROUCH, near: [18, 19], far: [23, 21] });
ngPose("up", { ...CROUCH, head: [13, 11], near: [18, 10], far: [23, 12], elbow: [17, 16] });
ngPose("give", { ...CROUCH, near: [21, 19], far: [25, 21] });
ngPose("cnod", { ...CROUCH, head: [15, 13], near: [17, 21], eyes: "shut" });
ngPose("sit", { ...SIT, near: [18, 20] });
ngPose("sitNod", { ...SIT, sh: [13, 14], head: [16, 11], near: [18, 20], eyes: "shut" });
ngPose("sitShake1", { ...SIT, head: [11, 9], near: [18, 20], eyes: "shut" });
ngPose("sitShake2", { ...SIT, head: [13, 9], near: [18, 20], eyes: "shut" });
ngPose("sitTake", { ...SIT, near: [20, 17], far: [25, 19] });
ngPose("sitWrap", { ...SIT, near: [16, 18], far: [21, 18] });
ngPose("sitWrap2", { ...SIT, near: [19, 15], far: [22, 19] });
ngPose("sitGive", { ...SIT, near: [20, 17], far: [25, 19] });
ngPose("sleep1", { ...SIT, sh: [13, 15], head: [15, 11], near: [17, 21], eyes: "shut", wrap: true });
ngPose("sleep2", { ...SIT, sh: [14, 16], head: [18, 14], near: [17, 21], eyes: "shut", wrap: true });
ngPose("wake", { ...SIT, near: [17, 21], wrap: true });
ngPose("clap1", { ...SIT, near: [16, 17], far: [23, 16] });
ngPose("clap2", { ...SIT, near: [19, 17], far: [20, 17] });
ngPose("sitFan1", { ...SIT, near: [18, 16] });
ngPose("sitFan2", { ...SIT, near: [20, 18] });
ngPose("foot", { legs: "foot", hip: [12, 19], sh: [13, 13], head: [15, 8], near: [19, 20], far: [22, 21] });
const NG_F = Object.fromEntries(NG_NAMES.map((n, i) => [n, i]));

function ngLegs(g, o, w) {
  const [hx, hy] = o.hip, T = "T", t = "t";
  const shoe = (x, y) => { hl(g, x, x + 3, y, "K"); };
  if (o.legs === "crouch") {
    ngThick(g, hx - 2, hy + 1, hx - 4, 26, t, 3); shoe(hx - 7, 27);
    ngThick(g, hx, hy, hx + 4, hy + 1, T, 3); ngBox(g, hx + 3, hy - 1, hx + 5, hy + 2, T);
    ngThick(g, hx + 3, hy + 2, hx + 1, 26, T, 3); shoe(hx + 1, 27);
    return;
  }
  if (o.legs === "sit") {
    ngThick(g, hx, hy, hx + 5, hy, t, 2); ngThick(g, hx + 5, hy, hx + 5, 26, t, 2); shoe(hx + 5, 27);
    ngBox(g, hx - 2, hy - 1, hx + 6, hy + 1, T); ngBox(g, hx + 5, hy, hx + 7, 26, T); shoe(hx + 6, 27);
    return;
  }
  if (o.legs === "foot") {
    ngThick(g, hx - 1, hy, hx - 2, 26, t, 3); shoe(hx - 2, 27);
    ngThick(g, hx + 1, hy, hx + 7, 24, T, 3); hl(g, hx + 7, hx + 11, 25, "K"); hl(g, hx + 7, hx + 11, 26, "K");
    return;
  }
  const feet = typeof o.legs === "number" ? [[[-5, 0], [4, 0]], [[-1, 1], [1, 0]], [[3, 0], [-4, 0]], [[1, 0], [-1, 1]]][o.legs] : [[-3, 0], [1, 0]];
  feet.forEach(([dx, up], i) => {
    ngThick(g, hx - 1 + i * 2, hy, hx + dx, 26 - up, i ? T : t, 3);
    shoe(hx + dx, 27 - up);
  });
}
function ngHead(g, o, w) {
  const [cx, cy] = o.head, d = o.back ? -1 : 1;
  const X = (k) => cx + d * k;
  const row = (a, b, y, ch) => hl(g, Math.min(X(a), X(b)), Math.max(X(a), X(b)), y, ch);
  const rows = w.kid ? [[-2, 2], [-3, 3], [-3, 3], [-3, 3], [-3, 3], [-2, 2]] : [[-2, 2], [-3, 3], [-3, 3], [-3, 3], [-3, 3], [-3, 3], [-2, 2]];
  rows.forEach(([a, b], i) => row(a, b, cy - 3 + i, "s"));
  row(-2, 2, cy - 3, "h"); row(-3, 2, cy - 2, "h");
  for (let y = cy - 1; y <= cy + 1; y++) row(-3, -2, y, "h");
  if (o.eyes === "shut") { row(-1, 0, cy, "E"); row(2, 3, cy, "E"); }
  else { px(g, X(0), cy, "k"); px(g, X(2), cy, "k"); }
  px(g, X(1), cy + 2, "m");
  if (w.old) px(g, X(-1), cy - 2, "h");
  if (w.hat === "cap") { row(-3, 2, cy - 4, "Y"); row(-3, 3, cy - 3, "Y"); row(3, 5, cy - 2, "Y"); }
  if (w.hat === "scarf") {
    row(-2, 2, cy - 4, "Y"); row(-3, 3, cy - 3, "Y"); row(-4, 1, cy - 2, "Y");
    for (let y = cy - 1; y <= cy + 3; y++) row(-4, -3, y, "Y");
    row(-3, 0, cy + 4, "Y");
  }
  if (w.hat === "bun") { for (let y = cy; y <= cy + 2; y++) row(-5, -4, y, "h"); }
  if (w.hood) {
    row(-3, 2, cy - 5, "C"); row(-4, 3, cy - 4, "C"); row(-4, -1, cy - 3, "C");
    for (let y = cy - 2; y <= cy + 4; y++) row(-5, -3, y, "C");
    row(-3, -2, cy + 5, "c"); px(g, X(3), cy - 3, "c");
  }
}
function ngFig(name, w) {
  const o = NG_POSES[name], g = grid(w.W || 30, 28);
  const K = w.kid;
  let p = o;
  if (K) {
    const dy = 7;
    p = { ...o, hip: [o.hip[0] - 1, 23], sh: [o.sh[0] - 1, o.sh[1] + dy], head: [o.head[0] - 1, o.head[1] + dy + 1], near: o.near && [o.near[0] - 2, Math.min(25, o.near[1] + 4)], far: o.far && [o.far[0] - 2, Math.min(25, o.far[1] + 4)], elbow: o.elbow && [o.elbow[0] - 2, o.elbow[1] + 5] };
  }
  const arm = (sh, hand, elbow, sleeve, shade, fill) => {
    const el = elbow || [Math.round((sh[0] + hand[0]) / 2) - 1, Math.round((sh[1] + hand[1]) / 2) + 1];
    line(g, sh[0], sh[1] + 2, el[0], el[1] + 1, "c");
    ngThick(g, sh[0], sh[1] + 1, el[0], el[1], sleeve);
    ngThick(g, el[0], el[1], hand[0], hand[1], shade);
    ngBox(g, hand[0], hand[1], hand[0] + 1, hand[1] + 1, fill);
  };
  const skin = w.mit ? "M" : "s";
  const [hx, hy] = p.hip, [sx, sy] = p.sh;
  if (w.pack) { ngBox(g, sx - 7, sy + 1, sx - 3, sy + 6, "P"); ngBox(g, sx - 6, sy - 1, sx - 3, sy, "p"); hl(g, sx - 7, sx - 3, sy + 3, "p"); }
  if (p.far) arm([sx + 1, sy], p.far, null, "c", "c", skin);
  ngLegs(g, p, w);
  const n = Math.max(1, Math.abs(hy - sy), Math.abs(hx - sx));
  for (let i = 0; i <= n; i++) {
    const x = Math.round(sx + ((hx - sx) * i) / n), y = Math.round(sy + ((hy - sy) * i) / n);
    hl(g, x - (K ? 2 : 3), x + (K ? 2 : 3), y, "C"); px(g, x - (K ? 2 : 3), y, "c");
    if (w.open) { px(g, x + 1, y, "w"); px(g, x + 2, y, "w"); }
  }
  // the coat's hem, or the skirt
  if (p.legs !== "sit" && p.legs !== "crouch") {
    hl(g, hx - (K ? 2 : 3), hx + (K ? 2 : 4), hy + 1, "C"); hl(g, hx - (K ? 2 : 4), hx + (K ? 3 : 4), hy + 2, w.skirt ? "C" : "c");
    if (w.skirt) for (let y = hy + 3; y <= hy + 4 && y < 26; y++) hl(g, hx - 4, hx + 4, y, "c");
  }
  ngBox(g, p.head[0] - 1, p.head[1] + 3, p.head[0], p.head[1] + 4, "s");
  ngHead(g, p, w);
  if (p.prop === "parcel") ngPut(g, NG_PARCEL, sx - 2, sy + 3);
  if (p.prop === "clock") ngPut(g, NG_CLOCK[2], sx - 1, sy + 1);
  if (w.pack) line(g, sx - 3, sy, sx + 1, sy + 4, "p");
  if (p.wrap) {
    for (let y = sy + 1; y <= hy + 2; y++) for (let x = sx - 5; x <= hx + 7 - (y < sy + 4 ? 3 : 0); x++) px(g, x, y, (x + y) % 4 < 2 ? "q" : "Q");
    return out(g);
  }
  if (p.near) arm([sx, sy], p.near, p.elbow, "C", p.prop ? "c" : "C", skin);
  return out(g);
}

// ---- the things
const NG_PLATE = ["..nnn..", ".nuuun.", "nunRnun", "nuRyRun", "nunenun", ".nuuun.", "..nnn.."];
const NG_PLATE_BACK = ["..nnn..", ".nnnnn.", "nnqqqnn", "nnqnqnn", "nnqqqnn", ".nnnnn.", "..nnn.."];
// the clock: a plain round brass disc on a thin rod inside the case, swinging
// (frames: left, right, at rest)
const NG_CLOCK = [["XzzzDDX", "XzzzDDX"], ["XDDzzzX", "XDDzzzX"], ["XDzzzDX", "XDzzzDX"]].map((bob) => [".XXXXX.", "XxxxxxX", "XnnknnX", "XnnknnX", "XnnkkkX", "XnnnnnX", "XxxxxxX", "XDDrDDX", "XDDrDDX", ...bob, "XXXXXXX"]);
const NG_CLOTH = [".nnnnnnnn", "nnnnnnnnn", "RRRRRRRRR", "kkkkkkkkk", "nnnnnnnnn", "wwwwwwwww"];
const NG_CLOTH_OPEN = ["nnnnnnnnnnnnn", "nnnnnnnnnnnnn", "nnnnnnnnnnnnn", "nnnnnnnnnnnnn", "nnnnnnnnnnnnn", "RRRRRRRRRRRRR", "kRkRkRkRkRkRk", "nnnnnnnnnnnnn", "wwwwwwwwwwwww"];
// the coffee mill: a box with a drawer, a domed brass top, a thin crank with a
// light knob (frames: the knob out, the knob in)
const NG_MILL = [[".........ll", ".........ll", ".....QQQQQ.", ".....Q....."], ["......ll...", "......ll...", ".....QQ....", ".....Q....."]].map((crank) => [...crank, "..yyyyyyy..", "xxxxxxxxxxx", ".XXXzzzXXX.", ".XXXXzXXXX.", "xxxxxxxxxxx"]);
// the chair's back is on the right: whoever sits on it faces left
const NG_CHAIR = ["XX.........", "XX.........", "XXx........", "XX.........", "XXx........", "XX.........", "XX.........", "XXxxxxxxxx.", "XXXXXXXXXX.", "XX......XX.", "XX......XX.", "XX......XX.", "XX......XX.", "XX......XX."].map((r) => [...r].reverse().join(""));
const NG_STOOL = ["xxxxxxxxx", "XXXXXXXXX", ".X.....X.", ".X.....X.", ".XXXXXXX.", ".X.....X.", ".X.....X."];
const NG_BOX = ["XXXXXXXXXXXXXX", "xxxxxxxxxxxxxx", "XXXXXXXXXXXXXX", "xxxxXxxxxXxxxx", "xxxxXxxxxXxxxx", "XXXXXXXXXXXXXX", "xxxxxxxxxxxxxx", "XXXXXXXXXXXXXX"];
const NG_PARCEL = [".PPPPPP.", "PPPpPPPP", "pppppppp", "PPPpPPPP", "PPPpPPPP", ".PPPPPP."];
const NG_ROLL = [".DDD..........", "DVvVDvvvDvvvv.", "DvDvDVVVDVVVVD", "DVvVDvvvDvvvvD", "DvvvDVVVDVVVV.", ".DDD.........."];
const NG_COIN = ["yy", "zy"];
const NG_STRAP = ["K....", ".K...", "..K..", "...K.", "....K"];
const NG_STONE = [".qq.", "qqqQ", "QQQQ"];
const NG_CRUMB = [["aza", "aaa"], ["a..", "aa."]];
const NG_NOTE = ["..kk", "..k.k", "..k..", "kkk..", "kkk.."].map((r) => r.padEnd(5, "."));
const NG_PUFF = [".nnn..", "nnnnnn", ".nnnn."];

// the blanket lying flat: checks, a fringe at both ends; up: its right
// corner lifted by the wind
function ngBlanket(w, up = false, snow = false) {
  const g = grid(w, 9);
  for (let y = 4; y <= 8; y++) for (let x = y === 4 ? 2 : 0; x < w - (y === 4 ? 2 : 0); x++) {
    px(g, x, y, (Math.floor(x / 3) + Math.floor(y / 2)) % 2 ? "v" : "V");
  }
  for (const y of [5, 7]) { px(g, 0, y, "."); px(g, w - 1, y, "."); }
  if (up) {
    for (let i = 0; i < 12; i++) for (let y = 4; y <= 8; y++) px(g, w - 12 + i, y, ".");
    for (let i = 0; i < 12; i++) { const top = 7 - Math.round((i * 7) / 11); for (let y = top; y <= top + 2; y++) px(g, w - 12 + i, y, (Math.floor(i / 3) + y) % 2 ? "v" : "V"); }
  }
  return out(g);
}
// the blanket shaken out, held up by two corners (hands at the left)
function ngBillow() {
  const g = grid(30, 16);
  for (let x = 0; x < 30; x++) {
    const top = Math.round(1 + 3 * Math.sin(x / 5) + (x * 7) / 30), bot = Math.min(15, top + 9);
    for (let y = top; y <= bot; y++) px(g, x, y, (Math.floor(x / 3) + Math.floor(y / 3)) % 2 ? "v" : "V");
  }
  return out(g);
}
// the cloth over the goods, w wide: it follows them (a bump for every plate,
// a slope down from the clock, whose face looks out at the top), falls in short slanting folds to a wavy
// hem, and its left corner is turned up over the first plate's rim; snow: how
// far its dusting reaches; from: folded back to here
function ngTarp(w, { snow = 0, from = 0, clock = 0, plates = [], cloth = 0 } = {}) {
  const g = grid(w, 16);
  const top = (x) => Math.min(12 + Math.max(0, 2 - Math.min(x, w - 1 - x)),
    ...plates.map((p) => 6 + [0, 0, 1, 2, 4, 6, 9][Math.min(6, Math.abs(x - p - 3))]),
    cloth && x >= cloth && x <= cloth + 8 ? 9 : 12,
    7 + (x < clock ? clock - x : x > clock + 6 ? Math.round((x - clock - 6) * 0.45) : 0));
  const hem = (x) => (x % 11 < 6 ? 15 : 14);
  for (let x = from; x < w; x++) for (let y = top(x); y <= hem(x); y++) px(g, x, y, "G");
  // folds: between the plates, and down from the clock
  const fold = (x, y, dx) => { for (let k = 0; y + k <= 13; k++) { const fx = x + Math.round((k * dx) / 4); if (fx > from && g[y + k][fx] === "G") px(g, fx, y + k, "g"); } };
  for (const p of plates) fold(p + 7, 10, -2);
  fold(clock + 2, 9, -2); fold(clock + 6, 9, 3); fold(clock + 11, 10, 3);
  if (!from && plates.length) {
    const a = plates[0];
    for (let x = a + 1; x <= a + 6; x++) for (let y = 11 + (x > a + 4 ? 1 : 0); y <= 15; y++) px(g, x, y, ".");
    ngPut(g, NG_PLATE.slice(4).map((row) => row.slice(1)), a + 1, 11);
    for (let x = a; x <= a + 6; x++) px(g, x, 10 + (x > a + 4 ? 1 : 0), "g");
  }
  // the clock stands out of it, the cloth tucked round its case
  if (from <= clock) { ngPut(g, NG_CLOCK[2].slice(0, 6), clock, 1); hl(g, clock - 1, clock + 7, 7, "g"); }
  for (let x = from; x < snow; x++) { px(g, x, top(x), "n"); if (x % 3) px(g, x, top(x) + 1, "n"); if (top(x) > 0) px(g, x, top(x) - 1, "1"); }
  if (from > 0) ngBox(g, from, top(from) + 1, from + 3, 14, "g");
  return out(g);
}
// the clear plastic sheet of a rainy day: see-through with a bright edge, its
// left corner folded back
function ngSheet(w) {
  const g = grid(w, 16);
  const top = (x) => 2 + (x > w - 5 ? 5 : 0);
  for (let x = 0; x < w; x++) for (let y = top(x); y <= 15; y++) px(g, x, y, "1");
  for (let x = 0; x < w; x++) px(g, x, top(x), "2");
  for (let k = 0; k < w - 6; k += 13) line(g, k + 5, 4, k + 2, 10, "2");
  for (let y = top(0); y <= 15; y++) { px(g, 0, y, "2"); px(g, w - 1, Math.max(y, top(w - 1)), "2"); }
  for (let i = 0; i < 6; i++) { hl(g, 0, 5 - i, top(0) + i, "."); px(g, 6 - i, top(0) + i, "2"); }
  return g.map((r) => r.join(""));
}
// the train: one plain colour, no letters; faces are dots in the windows
function ngWheels(g, xs, y) { for (const x of xs) { ngBox(g, x, y, x + 4, y + 2, "D"); hl(g, x + 1, x + 3, y + 3, "D"); px(g, x + 2, y + 1, "q"); } }
function ngEngine() {
  const g = grid(36, 20);
  ngBox(g, 1, 2, 13, 14, "B"); hl(g, 0, 14, 1, "J");
  ngBox(g, 14, 6, 32, 14, "B"); hl(g, 14, 32, 5, "J"); ngBox(g, 24, 2, 27, 5, "J");
  ngBox(g, 3, 4, 11, 8, "v"); ngBox(g, 5, 5, 8, 8, "s"); px(g, 6, 6, "k"); px(g, 8, 6, "k");
  for (const x of [18, 22]) hl(g, x, x + 2, 9, "J");
  ngBox(g, 33, 9, 34, 11, "y"); hl(g, 0, 35, 15, "D"); ngWheels(g, [2, 9, 19, 27], 16);
  return out(g);
}
function ngCarriage(wave) {
  const g = grid(34, 20);
  ngBox(g, 1, 3, 32, 14, "B"); hl(g, 2, 31, 2, "J");
  [3, 10, 17, 24].forEach((x, i) => {
    ngBox(g, x, 5, x + 5, 10, "v");
    if (i !== 1) { ngBox(g, x + 1, 7, x + 4, 10, "s"); hl(g, x + 1, x + 4, 6, "h"); px(g, x + 2, 8, "k"); px(g, x + 4, 8, "k"); }
  });
  // the one who waves: a face, a bent elbow, a small hand beside it
  if (wave) { const y = wave === 1 ? 6 : 7; ngBox(g, 10, 7, 12, 10, "s"); hl(g, 10, 12, 6, "h"); px(g, 10, 8, "k"); px(g, 12, 8, "k"); line(g, 13, 10, 15, 10, "C"); line(g, 15, 10, 15, y + 1, "C"); ngBox(g, 14, y, 15, y + 1, "s"); }
  else { ngBox(g, 11, 7, 14, 10, "s"); hl(g, 11, 14, 6, "h"); px(g, 12, 8, "k"); px(g, 14, 8, "k"); }
  hl(g, 0, 33, 15, "D"); ngWheels(g, [3, 10, 19, 26], 16);
  return out(g);
}
// the table stall: the second seller at its outer (right) end, facing the
// low goods on the side towards the fair
function ngStall({ woman = true, hood = false, turned = false, table = true } = {}) {
  const g = grid(36, 28);
  if (woman) {
    const fig = ngFig(turned ? "back" : "stand", { hat: "scarf", hood, W: 30 });
    ngPut(g, fig.slice(0, 20).map((r) => [...r].reverse().join("")), 5, 0);
  }
  ngBox(g, 0, 18, 35, 19, "x"); hl(g, 0, 35, 20, "X");
  for (const x of [3, 29]) { line(g, x, 21, x - 2, 27, "X"); line(g, x + 1, 21, x - 1, 27, "X"); line(g, x + 2, 21, x + 4, 27, "X"); line(g, x + 3, 21, x + 5, 27, "X"); }
  ngPut(g, NG_PLATE, 1, 11);
  ngPut(g, ["..y..", ".yyy.", ".wzw.", ".www.", "..w..", ".xxx.", "xxxxx"], 10, 11);
  return out(g);
}
// the rails seen a little from above: sleepers under two rails
function ngRails() {
  const g = grid(120, 7);
  for (let x = 1; x < 120; x += 6) ngBox(g, x, 1, x + 2, 6, "X");
  hl(g, 0, 119, 2, "q"); hl(g, 0, 119, 3, "Q"); hl(g, 0, 119, 5, "q"); hl(g, 0, 119, 6, "Q");
  return g.map((row) => row.join(""));
}
const NG_WATER = (() => {
  const g = grid(56, 7);
  for (let x = 0; x < 56; x++) {
    const top = 2 + Math.round(Math.sin(x / 3.4)) + (x < 6 || x > 49 ? 1 : 0), bot = x < 3 || x > 52 ? 5 : 6;
    for (let y = top; y <= bot; y++) px(g, x, y, y === top ? "v" : "u");
  }
  for (let x = 6; x < 48; x += 11) hl(g, x, x + 3, 4, "v");
  for (const x of [1, 4, 51, 54]) { line(g, x, 6, x - 1, 0, "e"); line(g, x, 6, x + 1, 1, "e"); }
  return g.map((row) => row.join(""));
})();
const NG_GRASS = [".e.....e..e.......e....e..", "eeee.eeeeee.eeeeeeeeeeeee."];
const ngHedgehog = (k) => {
  const g = grid(13, 8);
  for (let x = 1; x <= 8; x++) {
    const top = (x < 3 || x > 7 ? 2 : 0) + (x % 2 ? 0 : 2);
    for (let y = top; y <= 5; y++) px(g, x, y, y === top || (x + y) % 3 === 0 ? "a" : "X");
  }
  ngBox(g, 9, 3, 10, 5, "z"); px(g, 11, 4, "z"); px(g, 12, 4, "k"); px(g, 10, 3, "k");
  for (const x of k ? [2, 7] : [3, 8]) px(g, x, 6, "K");
  return out(g);
};

// ---- the sheets
const NG_ART = {};
const ngDef = (name, frames, pal = NG_PAL, ring = true) => { NG_ART[name] = { frames, pal, ring }; };
// every person: plain autumn clothes in their own colour
const NG_WHO = {
  seller: { look: { hat: "cap", old: true }, pal: { C: "#6d5238", c: "#523c28", h: "#a8a29a", Y: "#4c4a52" } },
  wife: { look: { hat: "bun", skirt: true }, pal: { C: "#b0713a", c: "#89572b", h: "#5a3420" } },
  husband: { look: {}, pal: { C: "#3f5577", c: "#2f405c", h: "#3a2a22", T: "#5a4d40", t: "#463b31" } },
  young: { look: { pack: true }, pal: { C: "#6f7a45", c: "#545c33", h: "#7a4a22", P: "#8c3f35", p: "#5f2b25" } },
  gran: { look: { hat: "scarf", skirt: true, old: true }, pal: { C: "#7a4d70", c: "#5c3a54", h: "#b8b2aa", Y: "#8d8478" } },
  kid: { look: { hat: "cap", kid: true, W: 24 }, pal: { C: "#3d8a8a", c: "#2c6666", h: "#6a3c20", Y: "#c99a3a" } },
};
const NG_KID_POSES = ["stand", "walk0", "walk1", "walk2", "walk3", "carry", "back", "look", "nod", "wave1", "wave2", "point", "pay", "crank1", "crank2"];
const ngKidName = (n) => (NG_KID_POSES.includes(n) ? n : "stand");
for (const [who, W] of Object.entries(NG_WHO)) {
  for (const [sfx, extra] of [["", {}], ["H", { hood: true }], ["O", { open: true }], ["M", { mit: true }]]) {
    if (sfx === "M" && who !== "seller") continue;
    const names = who === "kid" ? NG_KID_POSES : NG_NAMES;
    const look = { ...W.look, ...extra };
    const frames = names.map((n) => ngFig(n, look));
    const pal = ngPal({ ...W.pal, E: "#8a6050" });
    ngDef(who + sfx, frames, pal);
    ngDef(`${who + sfx}Snow`, snowTop(frames, { on: "C", thick: 2 }).map((f, i) => { const x = NG_POSES[names[i]].head[0] + (who === "kid" ? 0 : 1); return f.map((row) => `${row.slice(0, x - 1)}...${row.slice(x + 2)}`); }), { ...PAL, n: "#ffffff", o: "#8fa3bd" }, false);
  }
}
// the beads on the child's chest: n of them left on the string
function ngBeads(n) {
  return NG_KID_POSES.map((name) => {
    const o = NG_POSES[name], sx = o.sh[0] - 1, sy = o.sh[1] + 7;
    const g = grid(24, 28);
    const at = [[-2, 0], [4, 0], [1, 3], [-1, 2], [3, 2]];
    line(g, sx - 2, sy - 1, sx + 1, sy + 3, "X"); line(g, sx + 1, sy + 3, sx + 4, sy - 1, "X");
    for (const [dx, dy] of at.slice(0, n)) { px(g, sx + dx, sy + dy, "L"); px(g, sx + dx, sy + dy + 1, "L"); }
    return out(g);
  });
}
for (const n of [0, 1, 2, 3, 4, 5]) ngDef(`beads${n}`, ngBeads(n).map((f) => [".".repeat(26), ...f.map((r) => `.${r}.`), ".".repeat(26)]), NG_PAL, false);
// the string of beads, a small closed loop hanging from the grandmother's hand
ngDef("string", [["..X..", ".L.L.", "X...X", "L...L", "X...X", ".LXL."]]);
for (const [name, rows] of Object.entries({ plate: NG_PLATE, plateBack: NG_PLATE_BACK, cloth: NG_CLOTH, clothOpen: NG_CLOTH_OPEN, chair: NG_CHAIR, stool: NG_STOOL, box: NG_BOX, parcel: NG_PARCEL, roll: NG_ROLL, coin: NG_COIN, stone: NG_STONE, strap: NG_STRAP, grass: NG_GRASS })) ngDef(name, [rows]);
ngDef("mill", NG_MILL);
ngDef("clock", NG_CLOCK);
ngDef("crumb", NG_CRUMB);
for (const [name, w] of [["blanket", 84], ["blanketShort", 48]]) { ngDef(name, [ngBlanket(w), ngBlanket(w, true), ngBlanket(Math.round(w / 2)).map((r) => r.padEnd(w, "."))]); }
ngDef("folded", [["vVVvvVVvvVVvvV", "VvvVVvvVVvvVVv", "vVVvvVVvvVVvvV", "VvvVVvvVVvvVVv"]]);
ngDef("billow", [ngBillow()]);
const NG_TARP_PAL = { ...NG_PAL, "1": "#c3ced8", G: "#cdb78c", g: "#9c8354" };
// how wide, and where the clock stands under it
for (const [name, w, clock, plates, cloth] of [["tarp", 96, 74, [5, 30, 36, 43, 50, 57], 64], ["tarpShort", 52, 33, [3, 11], 0]]) {
  const t = (o) => ngTarp(w, { clock, plates, cloth, ...o });
  // frames: whole; folded back in three steps; the corner lifted; snow on all
  // of it, on two thirds, on one third
  ngDef(name, [t(), t({ from: Math.round(w * 0.3) }), t({ from: Math.round(w * 0.65) }), t({ from: w - 8 }), t({ from: 10 }), ...[w, Math.round((w * 2) / 3), Math.round(w / 3)].map((snow) => t({ snow }))], NG_TARP_PAL);
}
for (const [name, w] of [["sheet", 82], ["sheetShort", 38]]) ngDef(name, [ngSheet(w)], { ...NG_PAL, "1": "#bfdcff", "2": "#6f93b8" }, false);
const NG_TRAIN_PAL = { ...NG_PAL, B: "#5f7686", J: "#465866", v: "#dbe9f2", C: "#8a5a40", h: "#4a3020" };
ngDef("engine", [ngEngine()], NG_TRAIN_PAL);
ngDef("carriage", [ngCarriage(0), ngCarriage(1), ngCarriage(2)], NG_TRAIN_PAL);
for (const [name, o] of [["stall", {}], ["stallH", { hood: true }], ["stallEmpty", { woman: false }]]) {
  ngDef(name, [ngStall(o), ngStall({ ...o, turned: true })], ngPal({ C: "#3f6b55", c: "#2f5040", Y: "#9a7a4a", h: "#3a2a22", E: "#8a6050" }));
}
ngDef("rails", [ngRails()], NG_PAL, false);
ngDef("water", [NG_WATER], { ...NG_PAL, u: "#4f86b8", v: "#a9d0ec" }, false);
ngDef("hedgehog", [ngHedgehog(0), ngHedgehog(1)]);
ngDef("note", [NG_NOTE], { ...NG_PAL, k: "#fff3c4" }, true);
ngDef("breath", [NG_PUFF], { ...NG_PAL, o: "#7d93ad", n: "#eef3fb" });
const ngArt = lazyArt(NG_ART);

// ---- the story
// The scenes of a part of the day, in their order (they take turns).
const NG_TABLE = {
  thu: { small: ["field"], dawn: ["arrive"], morning: ["lay-out"], afternoon: ["lay-out", "first-buyer"], dusk: ["covered"], night: ["covered"] },
  fri: { small: ["covered"], dawn: ["uncover"], morning: ["lay-out"], afternoon: ["lay-out", "first-buyer"], dusk: ["covered"], night: ["covered"] },
  sat: { small: ["covered"], dawn: ["uncover"], morning: ["fair"], afternoon: ["fair", "train", "beads"], dusk: ["fair"], night: ["covered"] },
  sun: { small: ["covered"], dawn: ["uncover"], morning: ["fair"], afternoon: ["fair", "train", "beads"], dusk: ["pack"], night: ["field"] },
};
const ngDay = (ctx) => (ctx.part === "lead" ? (ctx.dayIndex ? "fri" : "thu") : ctx.dayIndex ? "sun" : "sat");
const ngCell = (ctx) => (smallHours(ctx) ? "small" : ctx.phase || "morning");
const ngSceneOf = (ctx) => NG_TABLE[ngDay(ctx)][ngCell(ctx)];
const ngPlanOf = (ctx, n = 0) => { const l = ngSceneOf(ctx); return l[n % l.length]; };
// What lies on the blanket when a lay-out begins and when it ends; on the
// weekend the plates and the clock come from the date's record.
function ngRow(ctx, st = {}) {
  const day = ngDay(ctx), cell = ngCell(ctx), late = cell === "afternoon" || cell === "dusk" || cell === "night";
  const none = { plates: 0, clock: false, cloth: false, chair: false, mill: false };
  const thu1 = { ...none, plates: 2 }, thu2 = { ...none, plates: 4, clock: true };
  const fri1 = { ...thu2, cloth: true, chair: true }, fri2 = { ...fri1, plates: 6, mill: true };
  if (day === "thu") return cell === "morning" ? { from: none, to: thu1 } : cell === "afternoon" ? { from: thu1, to: thu2 } : { from: thu2, to: thu2 };
  if (day === "fri") return cell === "morning" ? { from: thu2, to: fri1 } : cell === "afternoon" ? { from: fri1, to: fri2 } : cell === "dawn" || cell === "small" ? { from: thu2, to: thu2 } : { from: late ? fri2 : thu2, to: late ? fri2 : thu2 };
  const plates = Math.max(2, Math.min(6, st.plates == null ? 6 : st.plates));
  const to = { ...fri2, plates, clock: day === "sat" || (!st.clockSold && cell !== "dusk") };
  return { from: to, to };
}
// Which walk crosses the bottom of the screen when there is no room for a scene.
function ngWalkOf(ctx) {
  const day = ngDay(ctx), cell = ngCell(ctx), weekend = day === "sat" || day === "sun";
  if (cell === "dawn") return "seller";
  if (weekend) return ["morning", "afternoon", "dusk"].includes(cell) ? "buyers" : "hedgehog";
  return ["morning", "afternoon"].includes(cell) ? "seller" : "hedgehog";
}
function ngLooks(ctx) {
  const look = LOOKS.of(ctx), storm = ctx.family === "storm" || ctx.family === "exceptional", rain = ctx.family === "rain" || storm;
  const windy = windOf(ctx) >= 2 || /^windy/.test(ctx.condition || "");
  const hot = (ctx.temperature || 0) >= 25 && !rain;
  return { look, rain, storm, windy, hot, snow: ctx.family === "snow", frost: ctx.band === "freezing", fog: ctx.family === "fog" };
}

// The cards of a scene: the blanket's (a), the table stall's (b), the rails'
// (r: between the two, else one of its own of 300 px).
function ngCards(run) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 40 && c.top < innerHeight * 0.92 && c.width >= 170);
  const cost = (c) => blankCost(c, { w: c.width, up: 56 });
  const best = (list) => blankFirst(list.slice().sort((p, q) => cost(p) - cost(q) || q.width - p.width || q.top - p.top), { w: 268, up: 56 })[0] || null;
  const full = cards.filter((c) => c.width >= 280), mid = cards.filter((c) => c.width >= 220);
  let pick = null;
  for (const a of full.length ? full : cards) {
    for (const b of mid.filter((c) => c !== a && Math.abs(c.top - a.top) > 40)) {
      const lo = Math.min(a.top, b.top), hi = Math.max(a.top, b.top);
      const between = mid.filter((c) => c !== a && c !== b && c.top > lo + 40 && c.top < hi - 40);
      const own = cards.filter((c) => c !== a && c !== b && c.width >= 300 && ngClear(c, a) && ngClear(c, b));
      const r = best(between.filter((c) => ngClear(c, a) && ngClear(c, b))) || best(own);
      const score = cost(a) + cost(b) + (r ? cost(r) : 1e7) - a.top / 1000;
      if (!pick || score < pick.score) pick = { a, b, r, score };
    }
  }
  if (pick) return pick;
  const a = best(full) || best(cards);
  const r = a && best(cards.filter((c) => c !== a && c.width >= 300 && ngClear(c, a)));
  return a ? { a, b: null, r } : { a: null, b: null, r: null };
}
const ngTopOf = (c) => c.top - (c.cap ? 2 : 0);
// the rails' card: no person (up to 56 px over a card's top) and no train
// (44 px over the rails) may meet
const ngClear = (r, c) => !c || r.r <= c.l || r.l >= c.r || Math.abs(r.top - c.top) > 70;

// The stage of a sequence: actors on the cards (or the screen's bottom edge).
function ngStage(run, C, ctx, y, at) {
  const S = ngArt(), W = ngLooks(ctx);
  let alive = true;
  const extra = [];
  const T = {
    S, W, y, run, ctx, at,
    stop: () => { alive = false; extra.forEach((e) => e.remove()); },
    own: (e) => extra.push(e),
    // a thing goes behind a person, so that the hands lie on it
    under(a, th) { a.el.before(th.el); },
    front(a) { a.el.parentNode.appendChild(a.el); },
    // a thing moves, in a hand, to a point
    async to(a, p, ms = 400) {
      const x0 = a.x, y0 = a.y, yy = p.y + a.h / 2 - 2;
      const ok = await C.move(a.el, [C.at(a, x0, y0), C.at(a, p.x, yy)], ms);
      if (ok) C.place(a, p.x, yy, a.d);
      return ok;
    },
    add(name, key, o = {}) {
      const a = C.actor(S[key], name);
      a.el.style.opacity = "0";
      a.key = key;
      a.gy = o.gy != null ? o.gy : y;
      return a;
    },
    // a thing: put with its left edge at art column `left` from X, its foot
    // `lift` art px above the ground
    thing(name, key, X, left, lift = 0, o = {}) {
      const a = T.add(name, key, o);
      T.put(a, X + left * 2 + a.w / 2 - 2, lift);
      if (o.frame) C.pose(a, o.frame);
      return a;
    },
    put(a, x, lift = 0) { C.place(a, x, a.gy - lift * 2, 1); return a; },
    // a thing by its middle (a hand's point)
    hold(a, p) { C.place(a, p.x, p.y + a.h / 2 - 2, a.d); return a; },
    // the screen point of art (col, row) in a person's frame
    pt(a, col, row) { const wd = a.w / 2 - 2; return { x: a.x + a.d * (2 * col + 1 - wd), y: a.y - 56 + 2 * row + 1 }; },
    // where a person stands so that art column col lands at x
    standFor(a, col, x, d) { return x - d * (2 * col + 1 - (a.w / 2 - 2)); },
    person(name, who, o = {}) {
      const sfx = who === "seller" && W.frost ? "M" : W.rain ? "H" : W.hot ? "O" : "";
      const a = T.add(name, who + sfx, o);
      a.who = who;
      LOOKS.dress(run, a.el, { ...W.look, acc: W.snow ? "snow" : null }, { strips: { snow: S[`${who + sfx}Snow`] }, glow: 80, sweat: false });
      a.strips = a.el.querySelectorAll("img.st");
      T.breathe(a);
      T.heat(a, 5, who === "kid" ? 26 : 10);
      return a;
    },
    f: (a, name) => (a.who === "kid" ? NG_KID_POSES.indexOf(ngKidName(name)) : NG_F[name]),
    pose(a, name, d = a.d) { C.pose(a, T.f(a, name), d); a.now = name; },
    show(a, x, d = 1, name, ms = 450) {
      C.place(a, x, a.gy, d);
      C.pose(a, name ? T.f(a, name) : 0, d);
      return C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms);
    },
    up: (a) => { a.el.style.opacity = "1"; return a; },
    gone(a) { a.el.style.opacity = "0"; },
    hide: (a, ms = 450) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms),
    hideAll: (ms = 700) => Promise.all([...C.actors.filter((a) => a.el.style.opacity !== "0").map((a) => T.hide(a, ms)), ...extra.map((e) => C.move(e, [{ opacity: 1 }, { opacity: 0 }], ms))]).then((r) => r.every(Boolean)),
    // walk to x1 (kind: "walk", "carry", "bag" or "clk"), then stand in `end`;
    // things (an actor and its hand col/row) go with the walker
    async go(a, x1, o = {}) {
      const { speed = 46, kind = "walk", end = kind === "walk" ? "stand" : kind, held = [] } = o;
      const x0 = a.x, d = o.d || Math.sign(x1 - x0) || a.d, ms = (Math.abs(x1 - x0) / speed) * 1000;
      if (ms > 30) {
        C.cycle(a, T.f(a, `${kind}0`), 4, 560, d);
        a.x = x1;
        a.pace = speed;
        const moves = [C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], ms)];
        for (const [th, col, row] of held) {
          const p0 = T.pt({ ...a, x: x0, d }, col, row), p1 = T.pt({ ...a, x: x1, d }, col, row);
          const k = (p) => C.at(th, p.x, p.y + th.h / 2 - 2);
          C.place(th, p0.x, p0.y + th.h / 2 - 2, th.d);
          th.x = p1.x; th.y = p1.y + th.h / 2 - 2;
          moves.push(C.move(th.el, [k(p0), k(p1)], ms));
        }
        const ok = (await Promise.all(moves)).every(Boolean);
        a.pace = 0;
        if (!ok) return false;
      }
      T.pose(a, end, o.face || d);
      for (const [th, col, row] of held) T.hold(th, T.pt(a, col, row));
      return true;
    },
    // walk in from a card's end, fading in on the way
    async enter(a, from, to, o = {}) {
      C.place(a, from, a.gy, Math.sign(to - from) || 1);
      const fade = C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 500);
      for (const [th] of o.held || []) C.move(th.el, [{ opacity: 0 }, { opacity: 1 }], 500).catch(() => {});
      const walk = T.go(a, to, o);
      return (await Promise.all([fade, walk])).every(Boolean);
    },
    // walk out to a card's end, fading while still walking
    async leave(a, to, o = {}) {
      const ms = (Math.abs(to - a.x) / (o.speed || 46)) * 1000;
      const out = [a.el, ...(o.held || []).map((h) => h[0].el)].map((el) => C.move(el, [{ opacity: 1 }, { opacity: 1, offset: Math.max(0, 1 - 600 / Math.max(601, ms)) }, { opacity: 0 }], ms));
      const walk = T.go(a, to, o);
      return (await Promise.all([...out, walk])).every(Boolean);
    },
    rise(key, x, yy, o = {}) { rise(run, run.stage, S[key], x, yy, { up: 14, ms: 1300, dx: 6, hold: 0.6, ...o }); },
    every(ms, fn, first = 0) {
      (async () => {
        if (first && !(await C.wait(first))) return;
        while (alive) {
          fn();
          if (!(await C.wait(ms + Math.random() * 250))) return;
        }
      })().catch(() => {});
    },
    // the mouth of the pose that is shown
    mouth(a) {
      const o = NG_POSES[a.now || "stand"], kid = a.who === "kid";
      const col = o.head[0] + (o.back ? -1 : 1) - (kid ? 1 : 0), row = o.head[1] + 2 + (kid ? 8 : 0);
      return [col, row];
    },
    breathe(a) {
      if (!W.frost) return;
      T.every(1600, () => {
        const p = actorAt(a.el);
        if (a.quiet || !p || !shown(a.el)) return;
        const [col, row] = T.mouth(a), m = T.pt({ x: p.x, y: p.y, d: p.d, w: p.w }, col, row);
        // beside the mouth, drifting away; walking, ahead at the same pace
        T.rise("breath", m.x + p.d * 11, m.y + 6, { up: 3, ms: 1100, dx: p.d * Math.min(60, 7 + (a.pace || 0) * 1.1) });
      }, 500);
    },
    heat(a, dx, dy) {
      if (!W.hot) return;
      T.every(2300, () => { const p = actorAt(a.el); if (p && shown(a.el)) sweat(run, p.x + p.d * dx, p.top + dy); }, 900);
    },
  };
  return T;
}

// ---- the stall: the blanket, the seller behind it, the goods
// The places of things, in art px from the scene's left end; the seller sits in
// the gap between the first plate and the second.
const NG_AT = {
  full: { w: 136, blanket: 18, seller: 21, slots: [22, 47, 53, 60, 67, 74], cloth: 81, clock: 91, mill: 100, box: 113, chair: 125, wife: 3 },
  short: { w: 66, blanket: 12, seller: 21, slots: [14, 22], cloth: 0, clock: 44, mill: 52, box: 52, chair: 0, wife: -1 },
};
function ngSpot(c) {
  const short = c.width < 280, P = NG_AT[short ? "short" : "full"];
  return { short, P, X: Math.round(Math.max(c.l + 2, Math.min(c.r - P.w * 2 - 2, (c.l + c.r) / 2 - P.w))) };
}
const ngSlot = (P, i) => P.slots[i];
function ngGoods(T, spot, row, o = {}) {
  const { X, P, short } = spot, { W } = T, sfx = short ? "Short" : "";
  const G = { plates: [], all: [] };
  const keep = (a) => { G.all.push(a); return a; };
  G.stool = keep(T.thing("stool", "stool", X, P.seller + 15, 0));
  G.seller = keep(T.person("seller", "seller"));
  ngPlace(G.seller, X + (P.seller + 17) * 2, -1);
  T.pose(G.seller, "sit", -1);
  if (o.blanket !== false) G.blanket = keep(T.thing("blanket", `blanket${sfx}`, X, P.blanket, -3));
  // he and the stool are drawn over its back edge: seat and legs show
  if (G.blanket) G.stool.el.before(G.blanket.el);
  const n = short ? Math.min(2, row.plates) : row.plates;
  G.plate = (i) => keep(T.thing("plate", "plate", X, ngSlot(P, i), 1));
  for (let i = 0; i < n; i++) G.plates.push(G.plate(i));
  if (row.clock) G.clock = keep(T.thing("clock", "clock", X, P.clock, 1));
  if (!short && row.cloth) G.cloth = keep(T.thing("cloth", "cloth", X, P.cloth, 0));
  if (row.mill && (!short || o.mill)) G.mill = keep(T.thing("mill", "mill", X, o.millAt || P.mill, 0));
  if (!short && row.chair) G.chair = keep(T.thing("chair", "chair", X, P.chair, 0));
  // the clock's disc swings for as long as it stands there
  if (G.clock) { let k = 0; T.every(600, () => { k += 1; T.C.pose(G.clock, k % 2); }); }
  // rain and storm: the cover is there with the goods from the start
  if (W.storm) G.cover = keep(T.thing("tarp", `tarp${sfx}`, X, P.blanket - 1, -1));
  else if (W.rain) { G.cover = keep(T.thing("sheet", `sheet${sfx}`, X, short ? P.blanket + 3 : ngSlot(P, 0) + 6, -1)); G.cover.el.fr.style.opacity = "0.5"; }
  // its stones hold it down at the edge
  if (W.storm) ngStones(T, spot).forEach(keep);
  // he sits in front of a cover, never under it
  G.seat = () => (G.cover ? G.cover.el.after(G.stool.el, G.seller.el) : G.stool.el.after(G.seller.el));
  G.seat();
  return G;
}
// a person put at x, facing d, before it is posed
function ngPlace(a, x, d) { a.x = x; a.y = a.gy; a.d = d; a.el.style.transform = `translate(${Math.round(x - a.w / 2)}px,${Math.round(a.gy - a.h + 2)}px)`; }
// the table stall of the second seller, on her own card
function ngStallOn(T, b, o = {}) {
  if (!b) return null;
  const key = o.empty ? "stallEmpty" : T.W.rain ? "stallH" : "stall";
  const a = T.add("stall", key, { gy: ngTopOf(b) });
  T.put(a, Math.round(b.r - a.w / 2 - 10), 0);
  if (T.W.look.glow || o.lamp) T.run.glow(a.el.fl, 70, 14, 33); // at the lamp on the table
  return a;
}

// ---- the fair
async function ngFair(T, c, D, G, spot) {
  const { W, S, C } = T, { X, P, short } = spot, sun = ngDay(T.ctx) === "sun" && T.ctx.phase === "afternoon";
  const first = sun && !D.st.sunFair;
  if (sun) diaryMark(D, "sunFair");
  const seller = G.seller, sellerHome = seller.x;
  const sit = () => { T.pose(seller, "sit", -1); G.seat(); };
  const endL = c.l + 18, endR = c.r - 20;
  // who comes
  const wife = T.person("wife", "wife");
  // in rain only the couple comes; on Sunday afternoon the young man is there in
  // the husband's place (in the first fair as the one who buys the clock)
  const other = short || (W.rain && first) ? null : W.rain && sun ? "young" : "husband";
  const husband = other ? T.person("husband", other) : null;
  const third = short || (W.rain && !first) ? null : sun && !first ? "kid" : "young";
  const young = third ? T.person(third === "kid" ? "child" : "young", third) : null;
  const gran = third === "kid" ? T.person("gran", "gran") : null;
  const tarp = W.storm ? G.cover : null;
  // 1. a new plate from the box where only two are left
  if (G.plates.length === 2 && !short && !W.storm) {
    const box = T.thing("box", "box", X, P.box, 0);
    await $(T.fadeIn(box, 300));
    T.front(seller);
    await $(T.go(seller, T.standFor(seller, 22, box.x, 1), { speed: 90, face: 1 }));
    T.pose(seller, "bend", 1);
    const p = G.plate(2), tx = p.x;
    T.under(seller, p);
    T.hold(p, T.pt(seller, 21, 20));
    await $(T.fadeIn(p, 300));
    T.pose(seller, "carry", 1);
    T.hold(p, T.pt(seller, 21, 16));
    await $(T.go(seller, T.standFor(seller, 21, tx, -1), { speed: 90, kind: "carry", d: -1, held: [[p, 21, 16]] }));
    T.pose(seller, "bend", -1);
    T.put(p, X + ngSlot(P, 2) * 2 + p.w / 2 - 2, 8);
    await $(T.to(p, { x: p.x, y: p.y + 14 - p.h / 2 + 2 }, 400));
    T.put(p, X + ngSlot(P, 2) * 2 + p.w / 2 - 2, 1);
    G.plates.push(p);
    D.st.plates = 3;
    await $(T.go(seller, sellerHome, { speed: 70, face: -1 }));
    sit();
    await $(T.hide(box, 300));
  }
  // the buyers stroll in from both ends
  const wx = X + (P.wife + 15) * 2;
  const chairX = short || !G.chair ? 0 : G.chair.x;
  const yx = third === "kid" && G.mill ? G.mill.x + 22 : X + (P.clock + 17) * 2;
  await $(Promise.all([
    T.enter(wife, Math.max(endL, wx - 90), wx),
    // the one who goes furthest comes in first
    husband ? C.wait(young ? 1400 : 0).then((go) => go && T.enter(husband, endR, chairX ? chairX - 4 : yx + 40, { speed: 54, face: -1 })) : true,
    young ? T.enter(young, endR, yx, { speed: 54, face: -1 }) : true,
    gran ? C.wait(400).then((go) => go && T.enter(gran, endR, G.mill.x - 24, { speed: 52, face: 1 })) : true,
  ]));
  // 2. she crouches, lifts the first plate with both hands, turns it over and
  // holds it to the light
  T.pose(wife, "crouch", 1);
  await $(C.wait(400));
  if (tarp) {
    // storm: the goods stay covered; he takes the corner, lifts it and holds
    // it down with his foot
    T.front(seller);
    const edge = X + (P.blanket + 11) * 2;
    await $(T.go(seller, T.standFor(seller, 20, edge, -1), { speed: 40, face: -1 }));
    T.pose(seller, "bend", -1);
    await $(C.wait(700));
    C.pose(tarp, 4);
    await $(C.wait(700));
    T.pose(seller, "foot", -1);
    await $(C.wait(900));
    T.pose(wife, "reach", 1);
    await $(C.wait(1500));
    T.pose(wife, "give");
    await $(C.wait(1300));
    T.pose(wife, "crouch");
    T.pose(seller, "nod", -1);
    await $(C.wait(1000));
    T.pose(wife, "cnod");
    await $(C.wait(1200));
    T.pose(seller, "bend", -1);
    await $(C.wait(500));
    C.pose(tarp, 0);
    await $(C.wait(500));
    T.pose(seller, "stand", -1);
    await $(Promise.all([T.leave(wife, Math.max(endL, wx - 90)), husband ? T.leave(husband, endR) : true]));
    await $(T.go(seller, sellerHome, { d: 1, face: -1 }));
    sit();
    await $(C.wait(500));
    return true;
  }
  const plate = G.plates.shift(), slot0 = { x: plate.x, y: plate.y - plate.h / 2 + 2 };
  T.pose(wife, "reach");
  await $(C.wait(450));
  const held = (a, col, row, th = plate) => T.hold(th, T.pt(a, col, row));
  const pass = (a, col, row, th = plate, ms = 350) => T.to(th, T.pt(a, col, row), ms);
  await $(pass(wife, 22, 22));
  await $(C.wait(300));
  // husband sits to try the chair meanwhile; the young man listens to the clock
  const chairBit = (async () => {
    if (!husband || !G.chair) return true;
    await $(C.wait(900));
    T.pose(husband, "sit", -1);
    await $(C.wait(900));
    for (let k = 0; k < 2; k++) {
      await $(C.move(husband.el, [C.at(husband, husband.x, husband.y), C.at(husband, husband.x, husband.y - 4), C.at(husband, husband.x, husband.y)], 340));
    }
    await $(C.wait(900));
    T.pose(husband, "stand", -1);
    return true;
  })();
  chairBit.catch(() => {});
  const listen = (async () => {
    if (!young) return true;
    await $(C.wait(600));
    if (third === "kid") {
      // the child turns the coffee mill's crank
      for (let k = 0; k < 10; k++) { T.pose(young, k % 2 ? "crank2" : "crank1", -1); C.pose(G.mill, k % 2); await $(C.wait(300)); }
      T.pose(young, "stand", -1);
    } else if (G.clock) {
      T.pose(young, "ear", -1);
      await $(C.wait(2600));
      T.pose(young, "stand", -1);
    }
    return true;
  })();
  listen.catch(() => {});
  T.pose(wife, "chest"); held(wife, 22, 18);
  await $(C.wait(700));
  C.swap(plate, S.plateBack);
  await $(C.wait(1100));
  C.swap(plate, S.plate);
  await $(C.wait(600));
  T.pose(wife, "up"); held(wife, 21, 10);
  await $(C.wait(1800));
  // 3. she hands it back, he sets it in its place
  T.pose(wife, "chest"); held(wife, 22, 18);
  await $(C.wait(400));
  T.pose(wife, "give"); held(wife, 25, 18);
  T.pose(seller, "sitTake", -1);
  await $(C.wait(700));
  T.pose(wife, "crouch");
  await $(pass(seller, 22, 17));
  await $(T.to(plate, slot0, 450));
  T.pose(seller, "sit", -1);
  await $(C.wait(300));
  // both stand and bargain: she holds out her hand, he shakes his head and
  // holds out his, she tries once more, he thinks and nods, they shake on it
  T.pose(wife, "stand", 1);
  T.pose(seller, "stand", -1);
  T.front(seller);
  // face to face: no puff of breath drifts into the other's face
  wife.quiet = seller.quiet = true;
  await $(T.go(seller, wx + 26, { speed: 30, face: -1 }));
  T.pose(wife, "offer", 1);
  await $(C.wait(1300));
  for (let k = 0; k < 4; k++) { T.pose(seller, k % 2 ? "shake2" : "shake1", -1); await $(C.wait(300)); }
  T.pose(wife, "stand", 1);
  T.pose(seller, "offer", -1);
  await $(C.wait(1400));
  T.pose(seller, "stand", -1);
  T.pose(wife, "offer", 1);
  await $(C.wait(900));
  T.pose(seller, "tilt", -1);
  await $(C.wait(900));
  for (let k = 0; k < 4; k++) { T.pose(seller, k % 2 ? "stand" : "nod", -1); await $(C.wait(300)); }
  for (let k = 0; k < 6; k++) {
    T.pose(wife, k % 2 ? "offer2" : "offer", 1);
    T.pose(seller, k % 2 ? "offer2" : "offer", -1);
    await $(C.wait(k ? 240 : 500));
  }
  await $(C.wait(300));
  T.pose(wife, "stand", 1);
  // 4. he takes the plate up, wraps it in brown paper in his hands and hands
  // it over, hands meeting
  T.pose(seller, "bend", -1);
  await $(C.wait(300));
  T.under(seller, plate);
  await $(pass(seller, 21, 20, plate, 250));
  T.pose(seller, "carry", -1);
  await $(pass(seller, 21, 16));
  await $(C.wait(300));
  const parcel = T.add("parcel", "parcel");
  T.under(seller, parcel);
  held(seller, 21, 16, parcel);
  await $(T.fadeIn(parcel, 500));
  T.gone(plate);
  await $(C.wait(500));
  T.pose(wife, "offer", 1);
  await $(C.wait(700));
  T.under(wife, parcel);
  T.pose(seller, "stand", -1);
  D.st.plates = Math.max(2, D.st.plates - 1);
  await $(C.wait(500));
  // she tucks it under her arm
  await $(pass(wife, 14, 17, parcel, 400));
  T.pose(wife, "bag", 1);
  T.gone(parcel);
  wife.quiet = seller.quiet = false;
  await $(T.go(seller, sellerHome, { d: 1, face: -1, speed: 40 }));
  sit();
  await $(chairBit);
  await $(listen);
  // Sunday's first afternoon: the young man buys the clock
  const buys = first && young && third === "young" && !!G.clock;
  if (buys) {
    for (let k = 0; k < 4; k++) { T.pose(young, k % 2 ? "stand" : "nod", -1); await $(C.wait(300)); }
    T.front(seller);
    T.pose(seller, "stand", 1);
    await $(T.go(seller, young.x - 26, { d: 1, face: 1, speed: 70 }));
    T.pose(young, "offer", -1);
    const coin = T.add("coin", "coin");
    held(young, 21, 16, coin);
    await $(T.fadeIn(coin, 300));
    T.pose(seller, "offer", 1);
    await $(C.wait(800));
    T.pose(young, "stand", -1);
    T.pose(seller, "carry", 1);
    await $(pass(seller, 18, 16, coin, 300));
    await $(T.go(seller, sellerHome, { d: -1, kind: "carry", face: -1, speed: 70, held: [[coin, 18, 16]] }));
    T.pose(seller, "stand", -1);
    await $(pass(seller, 13, 18, coin, 300));
    await $(T.hide(coin, 200));
    sit();
    T.pose(young, "bend", -1);
    await $(pass(young, 20, 22, G.clock, 500));
    await $(C.wait(400));
    T.pose(young, "stand", -1);
    await $(pass(young, 15, 18, G.clock, 350));
    T.pose(young, "clk", -1);
    T.gone(G.clock);
    D.st.clockSold = true;
    await $(C.wait(900));
  }
  // 5/6. the buyers stroll on
  await $(C.wait(600));
  await $(Promise.all([
    T.leave(wife, Math.max(endL, wx - 100), { kind: "bag" }),
    husband ? T.leave(husband, endR, { speed: 44 }) : true,
    young ? T.leave(young, endR + 6, buys ? { kind: "clk", speed: 34 } : { speed: 36 }) : true,
    gran ? T.leave(gran, endR + 10, { speed: 38 }) : true,
  ]));
  await $(C.wait(500));
  return true;
}

// ---- the train
// the rails carry only the train; the people stand on the blanket's card c
async function ngTrain(T, c, r) {
  const { W, S, C } = T, ry = ngTopOf(r);
  // [name, who, beside the blanket, stepped back, the side]
  const people = [["wife", "wife", c.l + 34, c.l + 16, -1], ["husband", "husband", c.l + 62, c.l + 42, -1], ["child", "kid", c.r - 36, c.r - 24, 1], ["gran", "gran", c.r - 18, c.r - 8, 1]].map(([name, who, near, back, side]) => ({ a: T.person(name, who), near, back, side }));
  const child = people[2].a, gran = people[3].a;
  await $(Promise.all(people.map((p) => T.enter(p.a, p.side < 0 ? c.l + 4 : c.r - 4, p.near, { speed: 30, face: -p.side }))));
  await $(C.wait(800));
  // the soft double mark from the card's edge
  T.rise("note", r.l + 12, ry - 12, { dx: 8 });
  await $(C.wait(420));
  T.rise("note", r.l + 22, ry - 16, { dx: 8 });
  await $(C.wait(700));
  await $(Promise.all(people.map((p) => T.go(p.a, p.back, { speed: 24, d: p.side, face: -p.side }))));
  // she stands behind the child, a hand on the shoulder
  T.pose(gran, "hold", -1);
  // the train, cut off at the card's ends
  const box = document.createElement("div"), run_ = document.createElement("div");
  const H = S.engine.h, LEN = S.engine.w + 2 * S.carriage.w;
  box.dataset.sfActor = "train";
  box.dataset.sfTied = "";
  box.style.cssText = `position:fixed;left:0;top:0;width:${Math.round(r.r - r.l)}px;height:${H}px;overflow:hidden;transform:translate(${Math.round(r.l)}px,${Math.round(ry - H + 4)}px)`;
  run_.style.cssText = `position:absolute;left:0;top:0;width:${LEN}px;height:${H}px`;
  const cars = [[S.carriage, 0], [S.carriage, S.carriage.w], [S.engine, 2 * S.carriage.w]].map(([sp, x]) => {
    const el = frameEl(sp, 0, x, H - sp.h);
    run_.appendChild(el);
    return el;
  });
  run_.style.transform = `translate(${-LEN - 4}px,0px)`;
  box.appendChild(run_);
  T.run.stage.insertBefore(box, people[0].a.el);
  T.own(box);
  const speed = W.storm ? 40 : 62, dist = r.r - r.l + LEN + 8, ms = (dist / speed) * 1000;
  if (W.fog) {
    // a lamp on the engine's front: it comes out of the fog first, the train
    // behind it
    const lamp = document.createElement("div");
    lamp.dataset.sfActor = "lamp";
    lamp.dataset.sfTied = "";
    lamp.style.cssText = `position:absolute;left:${2 * S.carriage.w + S.engine.w - 21}px;top:${H - S.engine.h + 7}px;width:30px;height:30px;border-radius:50%;background:radial-gradient(circle,#fff6c8 0,#ffe27acc 25%,#ffe27a00 70%)`;
    run_.appendChild(lamp);
    for (const el of cars) C.move(el, [{ opacity: 0 }, { opacity: 0.35, offset: 0.25 }, { opacity: 1, offset: 0.6 }, { opacity: 1 }], ms).catch(() => {});
  }
  const roll = C.move(run_, [{ transform: `translate(${-LEN - 4}px,0px)` }, { transform: `translate(${Math.round(r.r - r.l + 4)}px,0px)` }], ms);
  roll.catch(() => {});
  await $(C.wait(ms * 0.3));
  const car = cars[1];
  for (let k = 0; k < 9; k++) {
    T.pose(child, k % 2 ? "wave2" : "wave1", -1);
    setFrame(car, S.carriage, 1 + (k % 2));
    await $(C.wait(Math.max(260, ms * 0.04)));
  }
  setFrame(car, S.carriage, 0);
  T.pose(child, "stand", -1);
  await $(roll);
  await $(Promise.all(people.map((p) => T.go(p.a, p.near, { speed: 30, face: -p.side }))));
  await $(C.wait(700));
  await $(Promise.all(people.map((p) => T.leave(p.a, p.side < 0 ? c.l + 4 : c.r - 4, { speed: 30 }))));
  return true;
}

// ---- the gingerbread beads
async function ngBeadsScene(T, c, D, G, spot) {
  const { S, C } = T, endR = c.r - 18, mill = G.mill;
  const first = !D.st.hung;
  const cx = mill.x + 22, gx = cx + 28;
  const kid = T.person("child", "kid"), gran = T.person("gran", "gran");
  const n = D.st.beads == null ? 5 : D.st.beads;
  const wear = (m) => {
    kid.el.querySelectorAll('[data-look="beads"]').forEach((e) => e.remove());
    C.wear(kid, S[`beads${m}`], "beads");
  };
  if (!first) wear(n);
  const str = first ? T.add("string", "string") : null, held = str ? [[str, 21, 20]] : [];
  await $(Promise.all([T.enter(kid, endR, cx, { speed: 48, face: -1 }), C.wait(800).then((go) => go && T.enter(gran, endR, gx, { speed: 48, face: -1, kind: str ? "carry" : "walk", held }))]));
  if (first) {
    // she shows him the string, a small loop in her hand, steps up behind him,
    // and the child wears it
    await $(C.wait(1200));
    await $(T.go(gran, cx + 22, { speed: 20, d: -1, face: -1, kind: "carry", held }));
    T.pose(gran, "hold", -1);
    wear(n);
    T.gone(str);
    D.st.hung = true;
    await $(C.wait(1200));
    T.pose(gran, "stand", -1);
  }
  // the child turns the crank, then holds the beads up at its chest
  T.pose(kid, "stand", -1);
  for (let k = 0; k < 10; k++) {
    T.pose(kid, k % 2 ? "crank2" : "crank1", -1);
    C.pose(mill, k % 2);
    await $(C.wait(320));
  }
  T.pose(kid, "carry", -1);
  await $(C.wait(1400));
  D.st.beads = Math.max(0, n - 1); // one bead fewer the next time
  T.pose(kid, "nod", -1);
  await $(C.wait(700));
  await $(Promise.all([T.leave(kid, endR, { speed: 40 }), T.leave(gran, Math.min(c.r - 4, endR + 30), { speed: 40 })]));
  return true;
}

// ---- the first buyer
async function ngFirst(T, c, G, spot) {
  const { C } = T, { X, short } = spot, endR = c.r - 20, x = X + (short ? 74 : 112) * 2;
  const young = T.person("young", "young");
  await $(T.enter(young, endR, x, { speed: 44, face: -1 }));
  await $(C.wait(700));
  T.pose(young, "look", -1);
  await $(C.wait(1200));
  await $(T.go(young, x - 12, { speed: 20, face: -1 }));
  T.pose(young, "point", -1);
  await $(C.wait(1800));
  for (let k = 0; k < 6; k++) { T.pose(G.seller, k % 2 ? "sitShake2" : "sitShake1", -1); await $(C.wait(320)); }
  T.pose(G.seller, "sit", -1);
  await $(C.wait(500));
  T.pose(young, "stand", -1);
  T.pose(G.seller, "sit", -1);
  await $(C.wait(500));
  for (let k = 0; k < 4; k++) { T.pose(young, k % 2 ? "stand" : "nod", -1); await $(C.wait(320)); }
  await $(C.wait(400));
  await $(T.leave(young, endR, { speed: 38 }));
  return true;
}

// ---- the lay-out: things from the box, one at a time
async function ngLayOut(T, c, G, spot, row) {
  const { C, S } = T, { X, P, short } = spot, seller = G.seller;
  const home = seller.x;
  const box = T.thing("box", "box", X, P.box, 0);
  await $(T.fadeIn(box, 300));
  const items = [];
  const n0 = short ? Math.min(2, row.from.plates) : row.from.plates, n1 = short ? Math.min(2, row.to.plates) : row.to.plates;
  for (let i = n0; i < n1; i++) items.push(["plate", ngSlot(P, i), 1]);
  if (row.to.clock && !row.from.clock) items.push(["clock", P.clock, 1]);
  if (!short && row.to.cloth && !row.from.cloth) items.push(["cloth", P.cloth, 0]);
  if (!short && row.to.mill && !row.from.mill) items.push(["mill", P.mill, 0]);
  T.pose(seller, "stand", 1);
  const boxX = box.x - 22;
  const made = {};
  for (const [kind, left, lift] of items) {
    await $(T.go(seller, boxX, { speed: 70, face: 1 }));
    T.pose(seller, "bend", 1);
    const a = T.add(kind, kind);
    if (G.cover) G.cover.el.before(a.el);
    T.hold(a, T.pt(seller, 22, 20));
    await $(T.fadeIn(a, 250));
    await $(C.wait(200));
    T.pose(seller, "carry", 1);
    T.hold(a, T.pt(seller, 21, 15));
    await $(C.wait(250));
    const tx = X + left * 2 + a.w / 2 - 2, d = -1;
    await $(T.go(seller, T.standFor(seller, 21, tx, d), { speed: 70, d: Math.sign(T.standFor(seller, 21, tx, d) - seller.x) || d, kind: "carry", face: d, held: [[a, 21, 15]] }));
    T.pose(seller, "carry", d);
    T.hold(a, T.pt(seller, 21, 15));
    await $(C.wait(150));
    if (kind === "cloth") {
      // opened between his two hands, and folded again
      T.front(seller);
      T.under(seller, a);
      C.swap(a, S.clothOpen);
      await $(C.wait(1600));
      C.swap(a, S.cloth);
      await $(C.wait(300));
      G.seat();
    }
    T.pose(seller, "bend", d);
    await $(C.move(a.el, [C.at(a, a.x, a.y), C.at(a, tx, a.gy - lift * 2)], 400));
    T.put(a, tx, lift);
    if (kind === "clock") T.every(600, () => C.pose(a, a.tick = a.tick ? 0 : 1));
    made[kind] = made[kind] || [];
    made[kind].push(a);
    await $(C.wait(300));
  }
  // the chair comes from the card's end in his hands
  if (!short && row.to.chair && !row.from.chair) {
    await $(T.go(seller, c.r - 40, { speed: 80, face: 1 }));
    const chair = T.add("chair", "chair");
    T.pose(seller, "carry", -1);
    T.hold(chair, T.pt(seller, 22, 18));
    await $(T.fadeIn(chair, 300));
    const tx = X + P.chair * 2 + chair.w / 2 - 2;
    await $(T.go(seller, T.standFor(seller, 22, tx, -1), { speed: 40, kind: "carry", d: -1, held: [[chair, 22, 18]] }));
    T.pose(seller, "bend", -1);
    await $(C.move(chair.el, [C.at(chair, chair.x, chair.y), C.at(chair, tx, chair.gy)], 400));
    T.put(chair, tx, 0);
    await $(C.wait(300));
  }
  // one step back, then a plate moved a hand to the left
  const first = (made.plate && made.plate[0]) || G.plates[0];
  if (first) {
    await $(T.go(seller, X + (ngSlot(P, 0) + 24) * 2, { speed: 60, face: -1 }));
    await $(C.wait(700));
    const fx = first.x;
    await $(T.go(seller, T.standFor(seller, 22, fx + 4, -1), { speed: 50, face: -1 }));
    T.pose(seller, "bend", -1);
    await $(C.wait(500));
    await $(C.move(first.el, [C.at(first, fx, first.y), C.at(first, fx - 8, first.y)], 800));
    T.put(first, fx - 8, 1);
    await $(C.wait(500));
    T.pose(seller, "stand", -1);
  }
  await $(T.go(seller, home, { speed: 60, face: -1 }));
  T.pose(seller, "sit", -1);
  await $(C.wait(2200));
  return true;
}

// ---- the arrival
async function ngArrive(T, c, spot) {
  const { C } = T, { X, P, short } = spot, sfx = short ? "Short" : "";
  const endL = c.l + 18;
  const stool = T.add("stool", "stool"), seller = T.person("seller", "seller"), strap = T.add("strap", "strap"), roll = T.add("roll", "roll"), box = T.add("box", "box");
  const hx = X + (P.seller + 17) * 2;
  const back = [[stool, 5, 12], [strap, 12, 14]];
  const held = [...back, [roll, 11, 17], [box, 26, 19]];
  ngPlace(seller, endL, 1);
  for (const [th, col, row] of held) { T.hold(th, T.pt(seller, col, row)); C.move(th.el, [{ opacity: 0 }, { opacity: 1 }], 500).catch(() => {}); }
  await $(T.enter(seller, endL, hx, { speed: 40, kind: "carry", held }));
  await $(C.wait(500));
  // he sets the box down at the blanket's end
  const bx = X + P.box * 2 + box.w / 2 - 2;
  await $(T.go(seller, T.standFor(seller, 22, bx, 1), { speed: 40, kind: "carry", face: 1, held }));
  T.pose(seller, "bend", 1);
  await $(Promise.all([T.to(stool, T.pt(seller, 8, 13), 250), T.to(strap, T.pt(seller, 14, 17), 250)]));
  await $(C.move(box.el, [C.at(box, box.x, box.y), C.at(box, bx, box.gy)], 500));
  T.put(box, bx, 0);
  await $(C.wait(400));
  // and shakes the blanket out, an end in each hand
  await $(T.go(seller, X + (P.blanket + 2) * 2, { speed: 60, face: 1, held: [...back, [roll, 11, 17]] }));
  await $(C.wait(400));
  const billow = T.add("billow", "billow");
  T.pose(seller, "spread", 1);
  T.hold(billow, T.pt(seller, 36, 16));
  // the roll is gone from under his arm before the cloth comes
  await $(T.hide(roll, 200));
  await $(T.fadeIn(billow, 300));
  for (let k = 0; k < 6; k++) {
    T.hold(billow, T.pt(seller, 36, k % 2 ? 18 : 15));
    T.pose(seller, k % 2 ? "carry" : "spread", 1);
    await $(C.wait(380));
  }
  const blanket = T.thing("blanket", `blanket${sfx}`, X, P.blanket, -3);
  C.pose(blanket, 2);
  T.pose(seller, "bend", 1);
  await $(Promise.all([T.to(stool, T.pt(seller, 8, 13), 250), T.to(strap, T.pt(seller, 14, 17), 250)]));
  await $(Promise.all([T.fadeIn(blanket, 450), T.hide(billow, 450)]));
  await $(C.wait(300));
  C.pose(blanket, 0);
  await $(C.wait(700));
  // the stool off his back, and he sits down behind it
  await $(T.go(seller, hx, { speed: 40, face: -1, held: back }));
  await $(T.hide(strap, 250));
  const sx = X + (P.seller + 15) * 2 + stool.w / 2 - 2;
  await $(C.move(stool.el, [C.at(stool, stool.x, stool.y), C.at(stool, sx, stool.gy)], 600));
  T.put(stool, sx, 0);
  await $(C.wait(300));
  T.pose(seller, "sit", -1);
  await $(C.wait(2200));
  return true;
}

// ---- covered for the night
function ngStones(T, spot) {
  const { X, P, short } = spot;
  // all four on its hem, well apart
  return (short ? [-3, 12, 27, 46] : [-3, 24, 58, 90]).map((at) => [P.blanket + at, -2]).map(([left, lift]) => {
    const a = T.thing("stone", "stone", X, left, lift);
    a.lift = lift;
    return a;
  });
}
async function ngCovered(T, c, G, spot) {
  const { C, W } = T, { X, P, short } = spot;
  const tarp = T.thing("tarp", short ? "tarpShort" : "tarp", X, P.blanket - 1, -1, { frame: W.snow ? 5 : 0 });
  const stones = ngStones(T, spot);
  // the blanket's edge shows below the hem
  const blanket = T.thing("blanket", short ? "blanketShort" : "blanket", X, P.blanket, -3);
  tarp.el.before(blanket.el);
  T.pose(G.seller, "wake", -1);
  await $(Promise.all([G.stool, G.seller, blanket, tarp, ...stones].map((a) => T.fadeIn(a, 600))));
  await $(C.wait(1400));
  for (let k = 0; k < 2; k++) {
    T.pose(G.seller, "sleep1", -1);
    await $(C.wait(1300));
    T.pose(G.seller, "sleep2", -1);
    await $(C.wait(1700));
    T.pose(G.seller, "wake", -1);
    await $(C.wait(1100));
  }
  T.pose(G.seller, "sleep1", -1);
  await $(C.wait(900));
  return true;
}
async function ngUncover(T, c, G, spot, D) {
  const { C, W } = T, { X, P, short } = spot, seller = G.seller, home = seller.x;
  const key = short ? "tarpShort" : "tarp";
  const tarp = T.thing("tarp", key, X, P.blanket - 1, -1, { frame: W.snow ? 5 : 0 });
  const stones = ngStones(T, spot);
  T.pose(seller, "stand", -1);
  await $(Promise.all([G.seller, ...G.goods, tarp, ...stones].map((a) => T.fadeIn(a, 600))));
  if (W.snow) {
    // the dusting is brushed off first, in three steps behind his mitten
    T.front(seller);
    const at = short ? [38, 22, 8] : [78, 46, 16];
    for (let step = 0; step < 3; step++) {
      await $(T.go(seller, T.standFor(seller, 21, X + (P.blanket + at[step]) * 2, -1), { speed: 60, face: -1 }));
      for (let k = 0; k < 5; k++) {
        T.pose(seller, k % 2 ? "dust1" : "dust2", -1);
        if (k % 2) puff(T.run, T.pt(seller, 22, 20).x - 4, seller.gy - 14, { n: 4, spread: 16, colour: "#eef3fb" });
        await $(C.wait(300));
      }
      C.pose(tarp, step < 2 ? 6 + step : 0);
    }
    await $(C.wait(300));
  }
  return ngFold(T, G, spot, tarp, stones, home, D);
}
async function ngFold(T, G, spot, tarp, stones, home) {
  const { C } = T, { X, P } = spot, seller = G.seller;
  T.front(seller);
  stones.forEach((st) => T.front(st));
  // the stones come off, into a heap beside the box
  const heap = X + (P.blanket - 12) * 2;
  let k = 0;
  for (const st of stones) {
    await $(T.go(seller, T.standFor(seller, 22, st.x, -1), { speed: 95, face: -1 }));
    T.pose(seller, "bend", -1);
    await $(C.wait(220));
    T.pose(seller, "carry", -1);
    T.hold(st, T.pt(seller, 22, 14));
    await $(C.wait(220));
    const hx = heap + (k % 2) * 8;
    await $(T.go(seller, T.standFor(seller, 22, hx, -1), { speed: 95, kind: "carry", face: -1, held: [[st, 22, 14]] }));
    T.pose(seller, "bend", -1);
    T.hold(st, T.pt(seller, 22, 21));
    await $(C.move(st.el, [C.at(st, st.x, st.y), C.at(st, hx, st.gy - Math.floor(k / 2) * 5)], 300));
    T.put(st, hx, Math.floor(k / 2) * 2.5);
    k += 1;
  }
  // the tarpaulin is folded back, a step at a time
  for (const f of [1, 2, 3]) {
    const edge = X + (P.blanket + Math.round((spot.short ? 52 : 96) * [0, 0.3, 0.65, 0.88][f])) * 2;
    await $(T.go(seller, edge - 6, { speed: 70, face: -1 }));
    T.pose(seller, "bend", -1);
    C.pose(tarp, f);
    await $(C.wait(550));
  }
  T.pose(seller, "carry", 1);
  await $(T.hide(tarp, 600));
  // and he dusts the first plate with his sleeve
  const plate = G.plates[0];
  if (plate) {
    await $(T.go(seller, T.standFor(seller, 22, plate.x, -1), { speed: 80, face: -1 }));
    for (let i = 0; i < 8; i++) { T.pose(seller, i % 2 ? "dust1" : "dust2", -1); await $(C.wait(340)); }
    T.pose(seller, "stand", -1);
  }
  await $(T.go(seller, home, { speed: 60, face: -1 }));
  T.pose(seller, "sit", -1);
  await $(C.wait(1200));
  return true;
}

// ---- the packing on Sunday dusk
async function ngPack(T, c, G, spot) {
  const { C, W } = T, { X, P } = spot, seller = G.seller;
  const box = T.thing("box", "box", X, P.box, 0);
  await $(Promise.all([...G.goods, G.stool, seller, box].map((a) => T.fadeIn(a, 500))));
  const grass = T.thing("grass", "grass", X, P.blanket + 12, -1);
  G.blanket.el.before(grass.el);
  T.up(grass);
  await $(C.wait(900));
  T.front(seller);
  T.pose(seller, "stand", 1);
  const into = box.x;
  // a thing is taken up into his hands; what he holds already comes along
  const take = async (a, held = []) => {
    await $(T.go(seller, T.standFor(seller, 21, a.x, -1), { speed: 120, face: -1, kind: held.length ? "carry" : "walk", end: held.length ? "carry" : "stand", held }));
    T.pose(seller, "bend", -1);
    for (const [th] of held) T.hold(th, T.pt(seller, 21, 19));
    await $(C.wait(250));
    T.under(seller, a);
    await $(T.to(a, T.pt(seller, 21, 20), 200));
    T.pose(seller, "carry", -1);
    for (const [th, col, row] of held) T.hold(th, T.pt(seller, col, row));
    await $(T.to(a, T.pt(seller, 21, 16 - held.length), 250));
  };
  const toBox = async (held) => {
    await $(T.go(seller, T.standFor(seller, 21, into, 1), { speed: 80, kind: "carry", d: 1, held }));
    T.pose(seller, "bend", 1);
    box.el.parentNode.appendChild(box.el);
    await $(Promise.all(held.map(([th]) => C.move(th.el, [C.at(th, th.x, th.y), C.at(th, into, th.gy - 14), C.at(th, into, th.gy)], 600))));
    await $(Promise.all(held.map(([th]) => T.hide(th, 200))));
  };
  // two plates go in paper, one at a time
  for (const p of G.plates.slice(-2).reverse()) {
    await take(p);
    const paper = T.add("parcel", "parcel");
    T.under(seller, paper);
    T.hold(paper, T.pt(seller, 21, 16));
    await $(T.fadeIn(paper, 450));
    T.gone(p);
    await $(C.wait(300));
    await toBox([[paper, 21, 16]]);
  }
  // the rest in one stack in both hands
  const stack = [];
  for (const p of G.plates.slice(0, -2).reverse()) {
    await take(p, stack);
    stack.push([p, 21, 16 - stack.length]);
  }
  if (stack.length) await toBox(stack);
  for (const a of [G.cloth, G.mill]) {
    if (!a) continue;
    await take(a);
    await toBox([[a, 21, 16]]);
  }
  // in rain or storm the cover comes off by his hands, once the goods are in
  if (G.cover) {
    await $(T.go(seller, X + (P.blanket + 40) * 2, { speed: 80, face: -1 }));
    T.pose(seller, "bend", -1);
    await $(C.wait(500));
    if (W.storm) for (const f of [1, 2, 3]) { C.pose(G.cover, f); await $(C.wait(450)); }
    await $(T.hide(G.cover, 500));
  }
  // the blanket is folded, an end to an end
  await $(T.go(seller, X + (P.blanket - 2) * 2, { speed: 70, face: 1 }));
  T.pose(seller, "bend", 1);
  await $(C.wait(500));
  C.pose(G.blanket, 2);
  await $(C.wait(700));
  const folded = T.add("folded", "folded");
  T.under(seller, folded);
  T.pose(seller, "carry", 1);
  T.hold(folded, T.pt(seller, 22, 16));
  await $(Promise.all([T.fadeIn(folded, 400), T.hide(G.blanket, 400)]));
  await $(T.go(seller, T.standFor(seller, 22, into, 1), { speed: 70, kind: "carry", face: 1, held: [[folded, 22, 16]] }));
  T.pose(seller, "bend", 1);
  box.el.after(folded.el);
  const top = box.gy - box.h + 4;
  await $(C.move(folded.el, [C.at(folded, folded.x, folded.y), C.at(folded, into, top)], 500));
  C.place(folded, into, top, 1);
  // the stool on top
  await $(T.go(seller, T.standFor(seller, 22, G.stool.x, -1), { speed: 70, face: -1 }));
  T.pose(seller, "bend", -1);
  await $(C.wait(250));
  T.under(seller, G.stool);
  T.pose(seller, "carry", -1);
  await $(T.to(G.stool, T.pt(seller, 21, 15), 300));
  await $(T.go(seller, T.standFor(seller, 22, into, 1), { speed: 60, kind: "carry", d: 1, held: [[G.stool, 21, 15]] }));
  T.pose(seller, "carry", 1);
  folded.el.after(G.stool.el);
  await $(C.move(G.stool.el, [C.at(G.stool, G.stool.x, G.stool.y), C.at(G.stool, into, top - folded.h + 6)], 600));
  C.place(G.stool, into, top - folded.h + 6, 1);
  await $(C.wait(300));
  // he looks back over the trodden grass
  await $(T.go(seller, into - 36, { speed: 40, face: -1 }));
  T.pose(seller, "look", -1);
  await $(C.wait(3200));
  return true;
}

// ---- the empty meadow and the hedgehog
async function ngField(T, c, crumbs) {
  const { C, W } = T, y = ngTopOf(c), x0 = c.l + 20, endX = c.r - 18;
  const hog = T.add("hedgehog", "hedgehog", { gy: y + 2 });
  if (W.look.glow) T.run.glow(hog.el.fl, 60, hog.w / 2, hog.h / 2);
  const crumbX = x0 + Math.round((endX - x0) * 0.55);
  const crumb = crumbs ? T.add("crumb", "crumb", { gy: y + 1 }) : null;
  if (crumb) { T.put(crumb, crumbX, 0); await $(T.fadeIn(crumb, 500)); }
  C.place(hog, x0, hog.gy, 1);
  await $(T.fadeIn(hog, 600));
  // a sleeper at a time; at the card's end it fades while still walking
  let i = 0;
  const walk = async (to, out = false) => {
    while (hog.x < to) {
      i += 1;
      C.cycle(hog, 0, 2, 200, 1);
      const from = hog.x;
      hog.x = Math.min(to, from + 14);
      const moves = [C.move(hog.el, [C.at(hog, from, hog.y), C.at(hog, hog.x, hog.y)], 300)];
      if (out && to - hog.x < 28) moves.push(C.move(hog.el, [{ opacity: to - from >= 28 ? 1 : (to - from) / 28 }, { opacity: (to - hog.x) / 28 }], 300));
      await $(Promise.all(moves));
      if (out && hog.x >= to) break;
      C.pose(hog, 0);
      if (!out || to - hog.x > 42) await $(C.wait(i % 4 === 0 ? 600 : 150));
    }
    return true;
  };
  if (crumb) {
    // its nose on the crumb, two bites
    await walk(crumbX - 12);
    await $(C.wait(700));
    for (let k = 0; k < 2; k++) {
      await $(C.move(hog.el, [C.at(hog, hog.x, hog.y), C.at(hog, hog.x + 2, hog.y + 2), C.at(hog, hog.x, hog.y)], 600));
      if (k) T.gone(crumb);
      else C.pose(crumb, 1);
      await $(C.wait(500));
    }
  }
  await walk(endX, true);
  T.gone(hog);
  await $(C.wait(1200));
  return true;
}

// ---- the walks along the bottom of the screen
async function ngRoad(T, kind) {
  const { C, S, W } = T, vw = innerWidth, speed = Math.max(40, (vw + 160) / 14);
  if (kind === "hedgehog") {
    const hog = T.add("hedgehog", "hedgehog");
    if (W.look.glow) T.run.glow(hog.el.fl, 60, hog.w / 2, hog.h / 2);
    C.place(hog, -30, hog.gy, 1);
    T.up(hog);
    C.cycle(hog, 0, 2, 240, 1);
    const ms = Math.min(20000, ((vw + 60) / 34) * 1000);
    await $(C.move(hog.el, [C.at(hog, -30, hog.y), C.at(hog, vw + 30, hog.y)], ms));
    return true;
  }
  if (kind === "seller") {
    const seller = T.person("seller", "seller"), roll = T.add("roll", "roll"), box = T.add("box", "box");
    const held = [[roll, 11, 17], [box, 26, 19]];
    ngPlace(seller, -50, 1);
    T.up(seller); T.up(roll); T.up(box);
    await $(T.go(seller, vw / 2, { speed, kind: "carry", held }));
    await $(C.wait(1500));
    await $(T.go(seller, vw + 60, { speed, kind: "carry", held }));
    return true;
  }
  // three buyers with what they bought
  const wife = T.person("wife", "wife"), husband = T.person("husband", "husband"), kid = T.person("child", "kid");
  const parcel = T.add("parcel", "parcel"), chair = T.add("chair", "chair");
  C.wear(kid, S.beads5, "beads");
  const file = [[wife, -40, "bag", []], [husband, -110, "carry", [[chair, 22, 17]]], [kid, -175, "walk", []]];
  for (const [a, off, , held] of file) {
    ngPlace(a, off, 1);
    T.up(a);
    for (const [th, col, row] of held) { T.hold(th, T.pt(a, col, row)); T.up(th); }
  }
  const leg = async (dist) => (await Promise.all(file.map(([a, , k, held]) => T.go(a, a.x + dist, { speed, kind: k, held, end: k === "walk" ? "stand" : k })))).every(Boolean);
  await $(leg(Math.round(vw / 2 + 110)));
  // they stop and compare
  T.pose(wife, "bag", -1);
  T.hold(parcel, T.pt(wife, 14, 17));
  T.up(parcel);
  T.pose(wife, "carry", -1);
  T.under(wife, parcel);
  await $(T.to(parcel, T.pt(wife, 21, 16), 300));
  T.pose(kid, "look", 1);
  await $(C.wait(1400));
  T.pose(husband, "carry", 1);
  T.hold(chair, T.pt(husband, 22, 17));
  await $(C.wait(1400));
  for (let k = 0; k < 4; k++) { T.pose(husband, k % 2 ? "carry" : "nod", 1); await $(C.wait(300)); }
  T.pose(husband, "carry", 1);
  await $(T.to(parcel, T.pt(wife, 14, 17), 300));
  T.pose(wife, "bag", 1);
  T.gone(parcel);
  await $(leg(Math.round(vw / 2 + 150)));
  return true;
}

// ---- the rails and the water, up for the whole window
function ngGround(run, cards) {
  const S = ngArt();
  if (cards.r && !run.ngRails) {
    const el = cards.r.el;
    run.ngRails = run.decorate({
      id: "rails", zone: "top", h: 14, sink: 8, pick: (cs) => cs.filter((c) => c.el === el),
      draw: (box) => { box.el.innerHTML = `<div style="width:${Math.round(box.w)}px;height:${S.rails.h}px;background:url(${S.rails.url}) repeat-x;background-size:${S.rails.w}px ${S.rails.h}px;image-rendering:pixelated"></div>`; },
      grow: fadeIn, leave: fadeOut,
    });
  }
  const b = cards.b || cards.a;
  if (b && !run.ngWater) {
    const el = b.el;
    run.ngWater = run.decorate({
      id: "water", zone: "top-left", w: S.water.w, h: S.water.h, inset: 6, sink: 6, slide: false, pick: (cs) => cs.filter((c) => c.el === el),
      draw: (box) => { box.el.innerHTML = `<img alt="" src="${S.water.url}" width="${S.water.w}" height="${S.water.h}">`; },
      grow: fadeIn, leave: fadeOut,
    });
  }
}

async function ngPlay(run, ctx) {
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "sfNegreni");
  if (D.st.plates == null) D.st.plates = 6;
  const mark = `n-${ngDay(ctx)}-${ngCell(ctx)}`, n = D.st[mark] || 0;
  let scene = ngPlanOf(ctx, n);
  diaryMark(D, mark, n + 1);
  const cards = ngCards(run);
  if (scene === "train" && !cards.r) scene = "fair";
  if (scene === "uncover" && ngLooks(ctx).storm) scene = "covered";
  // in a storm the goods stay covered: no turn that handles them bare
  if ((scene === "beads" || scene === "first-buyer") && ngLooks(ctx).storm) scene = "fair";
  const fieldCard = cards.r || cards.a;
  const c = scene === "field" ? fieldCard : cards.a;
  if (cards.a) ngGround(run, cards);
  const y = c ? ngTopOf(c) : innerHeight - 2;
  await castPass(run, { legs: c ? [{ c, x0: c.l, x1: c.r, y }] : null }, async (C) => {
    const T = ngStage(run, C, ctx, y);
    T.C = C;
    T.fadeIn = (a, ms) => C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms);
    try {
      if (!c) await ngRoad(T, ngWalkOf(ctx));
      else if (scene === "field") await ngField(T, c, ngDay(ctx) === "sun");
      else {
        const spot = ngSpot(c), row = ngRow(ctx, D.st);
        const stall = ngStallOn(T, cards.b, { empty: scene === "covered", lamp: scene === "covered" });
        if (stall) T.fadeIn(stall, 500).catch(() => {});
        if (scene === "arrive") await ngArrive(T, c, spot);
        else if (scene === "covered") {
          // he sits past the tarpaulin's end, wrapped, where all of him shows
          const k = spot.P.blanket + (spot.short ? 59 : 106), X = spot.short ? Math.max(c.l + 2, spot.X - 32) : spot.X;
          const G = { stool: T.thing("stool", "stool", X, k - 2, 0), seller: T.person("seller", "seller") };
          ngPlace(G.seller, X + k * 2, -1);
          await ngCovered(T, c, G, { ...spot, X });
        } else {
          const start = scene === "lay-out" ? row.from : row.to;
          const wind = T.W.windy && !T.W.storm && !spot.short && !["lay-out", "uncover", "pack"].includes(scene);
          const G = ngGoods(T, spot, scene === "pack" ? { ...start, clock: false } : start, { mill: scene === "beads", millAt: wind ? spot.P.box : 0 });
          G.goods = G.all.filter((a) => a !== G.seller && a !== G.stool);
          if (scene === "beads" && !G.mill) G.mill = T.thing("mill", "mill", spot.X, spot.P.mill, 0);
          if (scene === "beads") G.all.includes(G.mill) || G.all.push(G.mill);
          if (scene === "uncover") await ngUncover(T, c, G, spot, D);
          else if (scene === "pack") await ngPack(T, c, G, spot);
          else {
            await $(Promise.all(G.all.map((a) => T.fadeIn(a, 600))));
            if (scene !== "lay-out") await $(ngWind(T, G, spot));
            if (scene === "lay-out") await ngLayOut(T, c, G, spot, row);
            else if (scene === "first-buyer") await ngFirst(T, c, G, spot);
            else if (scene === "beads") await ngBeadsScene(T, c, D, G, spot);
            else if (scene === "train") await ngTrain(T, c, cards.r);
            else await ngFair(T, c, D, G, spot);
          }
          // small weather doings of the seller
          await $(ngIdle(T, G, scene, spot));
        }
      }
      await $(T.hideAll());
    } finally { T.stop(); }
  });
}
// wind: the free corner of the blanket lifts, and the seller weights it with
// the coffee mill
async function ngWind(T, G, spot) {
  const { C, W } = T, { X, P } = spot, seller = G.seller, home = seller.x, mill = G.mill;
  if (!W.windy || W.storm || !mill || !G.blanket) return true;
  const tx = X + P.mill * 2 + mill.w / 2 - 2;
  C.pose(G.blanket, 1);
  T.front(seller);
  await $(T.go(seller, T.standFor(seller, 21, mill.x, 1), { speed: 70, face: 1 }));
  T.pose(seller, "bend", 1);
  await $(C.wait(300));
  T.under(seller, mill);
  await $(T.to(mill, T.pt(seller, 21, 20), 250));
  T.pose(seller, "carry", 1);
  await $(T.to(mill, T.pt(seller, 21, 14), 300));
  await $(T.go(seller, T.standFor(seller, 21, tx, -1), { speed: 30, kind: "carry", d: -1, held: [[mill, 21, 14]] }));
  T.pose(seller, "bend", -1);
  await $(C.move(mill.el, [C.at(mill, mill.x, mill.y), C.at(mill, tx, mill.gy)], 600));
  T.put(mill, tx, 0);
  C.pose(G.blanket, 0);
  await $(C.wait(700));
  await $(T.go(seller, home, { speed: 50, face: -1 }));
  T.pose(seller, "sit", -1);
  G.seat();
  return true;
}
// after the scene: frost and heat show in what the seller does
async function ngIdle(T, G, scene, spot) {
  const { C, W } = T, seller = G.seller;
  if (!["fair", "first-buyer"].includes(scene)) return true;
  const plate = W.hot && G.plates[0];
  if (W.frost) for (let k = 0; k < 8; k++) { T.pose(seller, k % 2 ? "clap2" : "clap1", -1); await $(C.wait(300)); }
  else if (plate) {
    // he takes a plate from the row, fans himself and puts it back
    const home = { x: plate.x, y: plate.y - plate.h / 2 + 2 };
    T.front(seller);
    T.pose(seller, "sitTake", -1);
    await $(C.wait(300));
    T.under(seller, plate);
    await $(T.to(plate, T.pt(seller, 22, 18), 400));
    for (let k = 0; k < 8; k++) { T.pose(seller, k % 2 ? "sitFan2" : "sitFan1", -1); T.hold(plate, T.pt(seller, 21, k % 2 ? 17 : 14)); await $(C.wait(320)); }
    T.pose(seller, "sitTake", -1);
    await $(T.to(plate, home, 500));
    G.seat();
  }
  T.pose(seller, "sit", -1);
  return true;
}

defineSeason({
  id: "targul-de-la-negreni-ro",
  name: "Târgul de la Negreni",
  aka: ["Târgul de la Fechetău", "Târgul de toamnă"],
  since: "0.3.7",
  date: DATE.weekdayOnOrAfter(10, 8, 0, 2, -1),
  parts: { lead: { days: 2 }, after: { days: 0 } },
  cultures: ["romania"],
  region: ["Crișana", "Transilvania"],
  art: NG_ART,
  selftest: { part: "day", weather: { condition: "sunny" }, actor: { name: "seller", select: '[data-sf-actor="seller"]' } },
  internals: { sceneOf: ngSceneOf, planOf: ngPlanOf, rowOf: ngRow, walkOf: ngWalkOf, looksOf: ngLooks, sprites: ngArt },
  play: ngPlay,
});

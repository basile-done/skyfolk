// buna-vestire-ro: Buna Vestire, 25 March, the Day of the Cuckoo (a young woman in clean clothes, a coin in her pocket, hears the first call from the budding tree in front of her and counts the calls on her fingers; a lad asks the bird; fish on the table in the fast; at night the cuckoo sleeps)
//
// The feast is the Annunciation and is not pictured at all: no angel, no
// Virgin, no lily, no church, no icon, no ray. The show keeps the cheerful
// half of the folk day: the call always comes from in front and finds her
// ready. The tree stands at a card's left end, the walker comes in from the
// right and never turns her back to the bird. In the small hours a hawk sits
// there (the saying), and turns back into the cuckoo before the first call.
// With no card wide enough she walks along the bottom of the screen; after
// dark only the bird flies over. No umbrellas: hoods and collars. No fire.

// ---- art
const BV_PAL = {
  ...PAL,
  C: "#e2674c", S: "#b8442f", P: "#6e2418", H: "#4fa878", K: "#3d5a86", x: "#6b564a", m: "#8e2f33", i: "#9be06c", e: "#4f8a3f",
  T: "#7a5636", t: "#5a3c24", G: "#7f8a98", D: "#56606e", W: "#e6e8ea", B: "#8a5a32", q: "#5b3418", c: "#c89a62", f: "#eab13c", F: "#b9781f",
  z: "#b9bfc8", j: "#5d6f52", J: "#42503b", h: "#5a3b22", M: "#4b3f52", Q: "#d8c7a8", R: "#5a4038", E: "#a9a9a9", L: "#f6e7a6",
  1: "#8f86c0", 2: "#eaa3a6", 3: "#fbd3a0", 4: "#d8483a", 5: "#c23b45", 6: "#82242e",
};
const NIGHT_PAL = { ...BV_PAL, T: "#4a3a34", t: "#382b28", i: "#5f9a58", e: "#33603a", n: "#c9d4ea" };

const DOOR_COL = { ...BV_PAL, X: "#a8523a", x: "#7f3a2a", h: "#f1ead8", H: "#d6ccb4", D: "#3f6b4a", G: "#6a9774", B: "#9a7a55", t: "#9a958a" };
// The figures, facing right, feet on the last row. Pose numbers (P) are the same for all of them.
const FW = 24, FH = 26;
const P = { stand: 4, pocket: 5, chest: 6, f1: 7, f4: 10, up: 11, nod: 12, back: 13, shy: 14, laugh: 15, take: 16, mid: 17, coin: 18, f4take: 19, f4toss: 20, f4pat: 21, brushA: 22, brushB: 23, reach: 24, bread: 25, eat: 26, forkDown: 27, forkUp: 28, carry: 29, lower: 30, ask: 31 };
const count = (n) => ({ near: [15, 11], elbow: [15, 15], fingers: n, far: [8, 14] });
const POSES = [
  { legs: 0, near: [15, 15], far: [4, 15] }, { legs: 1, near: [13, 16], far: [5, 16] }, { legs: 2, near: [10, 16], far: [9, 16] }, { legs: 3, near: [13, 16], far: [5, 16] },
  { near: [14, 16], far: [3, 16] },
  { near: [14, 16], far: [8, 14], mouth: "smile" },
  { near: [9, 11], far: [8, 14], mouth: "smile", head: [0, 1] },
  count(1), count(2), count(3), count(4),
  { near: [14, 16], far: [8, 14], look: "up", head: [-2, 0] },
  { near: [14, 16], far: [8, 14], mouth: "smile", head: [1, 3], eyes: "shut" },
  { near: [14, 16], far: [8, 14], mouth: "smile", look: "back" },
  { near: [10, 13], far: [8, 14], mouth: "smile", look: "view", head: [1, 2], eyes: "shut" },
  { near: [15, 12], far: [3, 12], mouth: "open", look: "up", head: [-1, -1] },
  { near: [10, 14], far: [4, 16], head: [0, 1] },
  { near: [15, 13], far: [4, 16] },
  { near: [16, 9], far: [4, 16], pinch: true },
  { ...count(4), far: [9, 14] }, { ...count(4), far: [19, 17] }, { ...count(4), far: [8, 14], mouth: "smile" },
  { near: [6, 12], far: [4, 16], head: [0, 1] }, { near: [5, 15], far: [4, 16], head: [0, 1] },
  { near: [18, 13], far: [4, 16], mouth: "smile" },
  { near: [14, 13], far: [4, 16], mouth: "smile" },
  { near: [15, 9], far: [4, 16], mouth: "open" },
  { near: [17, 14], far: [4, 16], fork: "down", head: [1, 1] },
  { near: [14, 9], far: [4, 16], fork: "up", mouth: "open" },
  { near: [20, 14], far: [6, 14] },
  { near: [20, 16], far: [6, 16], head: [1, 2] },
  { near: [18, 12], far: [4, 16], look: "up", head: [-2, 0], open: true },
];

const person = (o, po) => {
  const g = grid(FW, FH), [Q, Hl, V] = pen(g);
  const coat = o.coat, sleeve = o.sleeve, [hx, hy] = po.head || [0, 0];
  const limb = (x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); line(g, x0, y0 + 1, x1, y1 + 1, ch); };
  const hand = (x, y) => { Hl(x, x + 1, y, "s"); Hl(x, x + 1, y + 1, "s"); };
  // legs and shoes
  const L = [[-3, 3, 0, 0], [-1, 1, 1, 0], [3, -3, 0, 0], [1, -1, 0, 1]][po.legs != null ? po.legs : -1] || [0, 0, 0, 0];
  [[8, L[0], L[2]], [11, L[1], L[3]]].forEach(([x, dx, lift]) => {
    const fx = x + dx;
    for (let y = 19; y <= 24 - lift; y++) { const q = Math.round(x + (dx * (y - 19)) / 5); Hl(q, q + (o.trousers ? 1 : 0), y, o.trousers ? o.trousers : "x"); }
    Hl(fx, fx + 2, 25 - lift, "a");
  });
  // the far arm, behind the body
  // (the lad holds his cap to his chest in one hand: the other hangs at his side, or opens as he asks)
  const far = o.cap ? [10, 12] : po.far, near = o.cap ? (po.open ? [17, 18] : [7, 16]) : po.near;
  const farFront = far[0] > 6 && far[0] < 18;
  // blown back: the coat's back swells out in three soft waves from the shoulder down (behind the arm and the legs)
  if (o.hem) {
    [6, 5, 4, 5, 4, 3, 4, 3].forEach((x, i) => Hl(x, 7, 11 + i, coat));
    if (o.skirt) { Hl(3, 5, 19, o.skirt); Hl(4, 5, 20, o.skirt); }
  }
  if (!farFront) { limb(7, 11, far[0] + (far[0] < 7 ? 1 : 0), far[1] - 1, sleeve); hand(far[0], far[1]); }
  // body
  for (let y = 10; y <= 18; y++) { const a = y < 12 ? 7 : y < 16 ? 6 : 5, b = y < 12 ? 12 : y < 16 ? 13 : 13; Hl(a, b, y, coat); }
  if (o.skirt) for (let y = 19; y <= 21; y++) Hl(6 - (y > 19 ? 1 : 0), 13, y, o.skirt);
  // open in the heat: the blouse in a V above the pocket, then between the two fronts
  if (o.open) { for (let y = 10; y <= 13; y++) { Hl(y < 12 ? 9 : 10, 12, y, "n"); Q(y < 12 ? 8 : 9, y, sleeve); } for (let y = 14; y <= 18; y++) { Q(12, y, "n"); Q(13, y, sleeve); } }
  if (o.apron) for (let y = 14; y <= 21; y++) Hl(9, 12, y, "n");
  if (o.pocket) { Hl(7, 11, 14, "P"); V(7, 15, 17, "P"); V(11, 15, 17, "P"); Hl(7, 11, 17, "P"); }
  // a collar turned up, behind the chin
  if (o.collar) { V(5, 8, 11, coat); V(6, 9, 11, sleeve); V(14, 8, 11, coat); V(13, 9, 11, sleeve); }
  // head
  const back = po.look === "back", view = po.look === "view", up = po.look === "up";
  const X = 7 + hx, Y = 4 + hy;
  Hl(8, 10, 9 + Math.max(0, hy - 1), "s");
  for (let y = Y; y <= Y + 4; y++) Hl(X + (y === Y + 4 ? 1 : 0), X + 5 - (y === Y + 4 ? 1 : 0), y, "s");
  const ey = Y + (up ? 0 : 1), eyes = back ? [X + 1, X + 3] : view ? [X + 1, X + 4] : [X + 2, X + 4];
  eyes.forEach((x) => { Q(x, ey, po.eyes === "shut" ? "a" : "k"); if (po.eyes === "shut") Q(x, ey, "a"); });
  const mx = back ? X + 1 : view ? X + 2 : X + 3, my = ey + 2;
  // a smile turns up at both corners, well under the eyes
  // (in profile the front corner stays inside the face)
  if (po.mouth === "smile") { const front = back || view ? mx + 2 : mx + 1; Q(mx - 1, my, "m"); Q(front, my, "m"); Hl(mx, front - 1, my + 1, "m"); }
  else Hl(mx, mx + 1, my, "m");
  if (po.mouth === "open") Hl(mx, mx + 1, my + 1, "m");
  const flip = (a) => (back ? 2 * X + 5 - a : a), F = (a, b, y, ch) => Hl(Math.min(flip(a), flip(b)), Math.max(flip(a), flip(b)), y, ch);
  if (o.head === "scarf" || o.head === "gran") {
    const c = o.scarf;
    F(X, X + 5, Y - 2, c); F(X - 1, X + 5, Y - 1, c);
    // short at the back, with a loose corner and a knot under the chin, and dots: cloth, not hair
    for (let y = Y; y <= Y + 3; y++) F(X - 2, X - 1, y, c);
    F(X - 3, X - 1, Y + 4, c); F(X + 1, X + 2, Y + 5, c); F(X + 2, X + 2, Y + 6, c);
    if (o.head === "scarf") for (const [a, b] of [[1, -2], [-1, 0], [-2, 3], [3, -2]]) F(X + a, X + a, Y + b, "n");
    F(X, X + 4, Y - 1 + (o.head === "gran" ? 1 : 0), o.head === "gran" ? "E" : c);
    if (o.head === "scarf") F(X + 3, X + 5, Y - 1, "h");
  } else if (o.head === "hood") {
    F(X - 1, X + 4, Y - 3, coat); F(X - 2, X + 6, Y - 2, coat); F(X - 2, X + 5, Y - 1, coat);
    F(X + 1, X + 5, Y - 1, "h");
    for (let y = Y; y <= Y + 4; y++) { F(X - 2, X - 1, y, coat); F(X + 6, X + 6, y, coat); }
    F(X - 2, X + 1, Y + 5, coat); F(X + 4, X + 6, Y + 5, coat);
  } else {
    F(X, X + 4, Y - 2, "h"); F(X - 1, X + 5, Y - 1, "h");
    for (let y = Y; y <= Y + 2; y++) F(X - 1, X - 1, y, "h");
  }
  if (o.snow) { Hl(X, X + 4, Y - (o.head === "hair" ? 3 : 3), "n"); Hl(X - 1, X + 5, Y - (o.head === "hair" ? 2 : 2), "n"); Hl(6, 7, 10, "n"); Hl(12, 13, 10, "n"); }
    // arms in front
  if (farFront) { limb(7, 11, far[0], far[1] - 1, sleeve); hand(far[0], far[1]); }
    if (po.fingers) {
    const [ex, ey2] = po.elbow;
    limb(11, 11, ex, ey2, sleeve); limb(ex, ey2, near[0] + 1, near[1] + 1, sleeve);
    const w = Math.max(3, po.fingers * 2 - 1);
    for (let y = near[1] - 1; y <= near[1] + 1; y++) Hl(near[0], near[0] + w - 1, y, "s");
    for (let i = 0; i < po.fingers; i++) V(near[0] + 2 * i, near[1] - 5, near[1] - 2, "s");
  } else {
    limb(11, 11, near[0] - (near[0] > 11 ? 1 : 0), near[1] - 1, sleeve); hand(near[0], near[1]);
    if (po.open) { Hl(near[0], near[0] + 3, near[1], "s"); Q(near[0] + 2, near[1] - 1, "s"); Q(near[0] + 3, near[1] - 1, "s"); }
    if (po.pinch) { V(near[0], near[1] - 2, near[1] - 1, "s"); Hl(near[0] + 2, near[0] + 2, near[1] - 1, "s"); }
  }
  // a soft round cap seen from the side: the round crown, its dark band and the flat peak below it, his hand on the crown
  if (o.cap) { Hl(11, 13, 10, "5"); Hl(10, 14, 11, "5"); Hl(9, 14, 12, "5"); Hl(9, 14, 13, "6"); Hl(11, 12, 10, "4"); Q(10, 11, "4"); Q(10, 10, "q"); Q(14, 10, "q"); Q(9, 11, "q"); Q(15, 11, "q"); V(8, 12, 13, "q"); V(15, 12, 13, "q"); Hl(9, 12, 14, "q"); Hl(13, 16, 14, "6"); Q(17, 14, "q"); Hl(13, 16, 15, "q"); hand(10, 12); }
  if (po.fork) {
    const [x, y] = near;
    if (po.fork === "down") { line(g, x + 1, y + 1, x + 3, y + 3, "E"); } else { line(g, x, y, x - 2, y - 1, "E"); }
  }
  if (!o.lean) return out(g);
  return out(g).map((r, y) => { const s = Math.max(0, Math.min(3, Math.round((20 - y) * 0.2))); return ".".repeat(s) + r.slice(0, FW - s); });
};
const sheet = (o) => POSES.map((po) => person(o, po));
const GIRL = { coat: "C", sleeve: "S", skirt: "K", head: "scarf", scarf: "H", pocket: true };
const LAD = { coat: "j", sleeve: "J", trousers: "M", head: "hair", cap: true };
const GRAN = { coat: "Q", sleeve: "c", skirt: "R", head: "gran", scarf: "M", apron: true };
const kinds = (base) => ({ "": sheet(base), Rain: sheet({ ...base, ...(base.cap ? { collar: true } : { head: "hood" }) }), Storm: sheet({ ...base, lean: true, hem: true, ...(base.cap ? { collar: true } : { head: "hood" }) }), Wind: sheet({ ...base, hem: true }), Snow: sheet({ ...base, snow: true }), Hot: sheet({ ...base, open: !base.cap }) });
const GIRLS = kinds(GIRL), LADS = kinds(LAD);
const HOMEGIRL = sheet({ coat: "n", sleeve: "z", skirt: "K", head: "scarf", scarf: "H" });
const GRANS = sheet(GRAN);

// ---- the bird, facing right, its feet on row 10 at column 11
const BIRD_W = 22, BIRD_H = 13;
const bird = (o = {}) => {
  const g = grid(BIRD_W, BIRD_H), [Q, Hl, V] = pen(g);
  if (o.hawk && !o.fly) {
    // the hawk sits upright: broad in the chest, a short barred tail, a hooked beak
    const w = o.fat ? 1 : 0;
    for (const [y, x0, x1] of [[3, 9, 13], [4, 8, 15], [5, 7, 16], [6, 7, 16], [7, 7, 15], [8, 8, 15], [9, 9, 13]]) Hl(x0 - w, x1 + w, y, "B");
    for (let y = 4; y <= 8; y++) for (let x = 12; x <= 15 + w - (y > 6 ? 1 : 0); x++) Q(x, y, y % 2 ? "q" : "c");
    line(g, 9, 4, 7, 9, "q"); line(g, 10, 4, 8, 9, "q"); line(g, 11, 5, 10, 7, "q");
    for (let y = 9; y <= 12; y++) Hl(6 - (y > 10 ? 1 : 0), 9 - (y > 10 ? 1 : 0), y, y % 2 ? "q" : "c");
    V(11, 10, 10, "y"); V(13, 10, 10, "y");
    Hl(10, 13, 0, "B"); Hl(9, 14, 1, "B"); Hl(9, 14, 2, "B"); Hl(9, 10, 1, "q");
    Q(13, 1, "k"); Q(12, 1, "y");
    Hl(15, 16, 1, "y"); Hl(15, 17, 2, "y"); Q(17, 3, "y"); Q(17, 4, "k");
    if (o.ruffle) for (const [x, y] of [[8, 0], [15, 0], [6, 3], [5, 6], [17, 6], [16, 8], [12, 11], [7, 2]]) Q(x, y, "B");
    return out(g);
  }
  const body = o.hawk ? "B" : "G", dark = o.hawk ? "q" : "D", pale = o.hawk ? "c" : "W";
  const w = o.fat ? 1 : 0;
  // slim and level, with a long tail
  for (const [y, x0, x1] of [[4, 8, 13], [5, 6, 15], [6, 5, 15], [7, 6, 14], [8, 8, 12]]) Hl(x0, x1, y, body);
  if (o.fat) { Hl(7, 12, 3, body); Hl(4, 16, 5, body); Hl(4, 16, 6, body); Hl(5, 15, 7, body); Hl(7, 14, 8, body); Hl(9, 12, 9, body); }
  for (let y = 6; y <= 8 + w; y++) for (let x = 11; x <= 15 - (y - 6) + w; x++) Q(x, y, y % 2 ? dark : pale);
  Hl(0, 6, 6, body); Hl(0, 6, 7, dark); Hl(0, o.hawk ? 2 : 3, 8, dark); Q(1, 7, pale);
  if (o.fly) { // stretched out, the feet drawn up
    Hl(13, 15, 3, body); Hl(12, 16, 4, body); Hl(13, 16, 5, body); Q(15, 4, "k"); Q(14, 4, "y");
    if (o.hawk) { Hl(17, 18, 4, "y"); Q(18, 5, "y"); Q(18, 6, "k"); } else Hl(17, 19, 5, "f");
    return out(g);
  }
  // the wing's tips hang below the tail
  line(g, 11, 5, 7, 7, dark); line(g, 10, 6, 5, 10, dark); line(g, 9, 6, 4, 10, dark);
  V(10, 9, 10, "y"); V(12, 9, 10, "y");
  if (o.asleep) {
    // the head sunk between the shoulders: a shut eye, the beak down on the breast
    Hl(7, 10, 3, body); Hl(8, 10, 2, body);
    Hl(12, 14, 0, body); Hl(11, 15, 1, body); Hl(11, 16, 2, body); Hl(11, 16, 3, body); Hl(11, 15, 4, body); Hl(12, 14, 5, body);
    line(g, 11, 2, 10, 4, dark); line(g, 11, 4, 13, 6, dark);
    Hl(13, 14, 2, "k"); Hl(13, 14, 1, "W");
    Hl(15, 17, 4, "f"); Hl(15, 16, 5, "f"); Q(15, 6, "f"); Q(16, 3, "f");
    // the tips of a raised wing lie over the end of the beak
    line(g, 11, 7, 17, 5, dark); line(g, 12, 8, 17, 6, body); line(g, 14, 5, 18, 4, body);
  } else {
    Hl(13, 15, 1, body); Hl(12, 16, 2, body); Hl(12, 16, 3, body); Hl(13, 16, 4, body); Hl(14, 15, 5, pale);
    Q(15, 2, "k"); Q(14, 2, "y");
    if (o.call) { line(g, 17, 2, 20, 0, "f"); line(g, 17, 4, 20, 6, "f"); }
    else Hl(17, 19, 3, "f");
  }
  return out(g);
};
// frames: 0 cuckoo, 1 calling, 2 hawk, 3 hawk ruffled, 4 fluffed, 5 fluffed calling, 6 asleep, 7 asleep fluffed
const BIRD = [bird(), bird({ call: true }), bird({ hawk: true }), bird({ hawk: true, fat: true, ruffle: true }), bird({ fat: true }), bird({ fat: true, call: true }), bird({ asleep: true }), bird({ asleep: true, fat: true })];
const wing = (up, hawk) => { const g = bird({ hawk, fly: true }).map((r) => r.split("")), [, Hl] = pen(g); const d = hawk ? "q" : "D"; if (up) { Hl(6, 10, 0, d); Hl(7, 11, 1, d); Hl(8, 11, 2, d); } else { Hl(8, 11, 9, d); Hl(7, 10, 10, d); Hl(6, 9, 11, d); } return out(g); };
const FLY = [wing(true), wing(false), wing(true, true), wing(false, true)];

// ---- the tree: bare, small buds, one long side branch towards the walker. Frames: still, wind, storm; then the same in snow.
const TREE = { big: { w: 34, h: 62, by: 29, bx: 24 }, small: { w: 26, h: 47, by: 22, bx: 18 } };
const tree = (T, wind, dip, snow) => {
  const { w, h, by } = T, g = grid(w, h), [Q, Hl] = pen(g), k = h / 62, y = (v) => Math.round(v * k);
  const foot = Math.round(w * 0.22);
  for (let r = y(8); r < h; r++) { const t = r > h - 3 ? 5 : r > y(40) ? 3 : r > y(22) ? 2 : 1; Hl(foot - (t >> 1), foot - (t >> 1) + t, r, "T"); Q(foot - (t >> 1), r, "t"); }
  const br = (x0, y0, x1, y1, thick) => { line(g, x0, y0, x1, y1, "T"); if (thick) line(g, x0, y0 + 1, x1, y1 + 1, "t"); };
  const end = w - 2, sag = dip ? 5 : 0;
  br(foot, by + 3, w - 13, by + (dip ? 3 : 1), true); br(w - 13, by + (dip ? 3 : 1), end, by + sag, true); br(end - 3, by + sag, end, by - 4 + sag, false);
  const twigs = [[foot, 48, 1, 38], [foot, 44, foot + 10, 38], [foot, 24, 0, 13], [foot, 20, foot + 13, 7], [foot, 12, 2, 2], [foot, 9, foot + 5, 0], [foot, 36, 0, 27]];
  const tips = [];
  for (const [x0, y0, x1, y1] of twigs) {
    const X1 = Math.min(w - 2, Math.max(0, Math.round(x1 * (w > 30 ? 1 : 0.76)))), mx = Math.round((x0 + X1) / 2), my = Math.round((y(y0) + y(y1)) / 2);
    const lean = wind ? 3 : 0;
    br(x0, y(y0), mx, my, false); br(mx, my, Math.min(w - 1, X1 + lean), y(y1) + (wind ? 2 : 0), false); br(mx, my, Math.min(w - 1, mx + lean), Math.max(0, my - 4), false);
    tips.push([Math.min(w - 2, X1 + lean), y(y1) + (wind ? 2 : 0)], [Math.min(w - 2, mx + lean), Math.max(0, my - 4)]);
  }
  if (snow) for (let r = 1; r < h - 3; r++) for (let x = 0; x < w; x++) if (/[Tt]/.test(g[r][x]) && g[r - 1][x] === "." && (/[Tt]/.test(g[r][x - 1] || "") || /[Tt]/.test(g[r][x + 1] || ""))) Q(x, r - 1, "n");
  for (const [x, r] of [...tips, [end, by - 4 + sag], [w - 5, by + sag - 1], [foot + 4, by + 1]]) { Hl(x, x + 1, Math.max(0, r - 1), "i"); Hl(x, x + 1, Math.max(0, r), "i"); Q(x + 1, Math.max(0, r), "e"); }
  return out(g);
};
const trees = (T) => [false, true].flatMap((snow) => [tree(T, false, false, snow), tree(T, true, false, snow), tree(T, true, true, snow)]);
const TREES = { big: trees(TREE.big), small: trees(TREE.small) };

// ---- small things
const MARKS = [["....FFF", "..FFFyy", "FFFyy..", "yy.....", ".......", ".......", ".......", ".......", "FF.....", "yyFFF..", "..yyFFF", "....yyF"]];
const MARKSMALL = [["...FF", "..FFy", "FFy..", "yy..."]];
const COIN = [[".yy.", "ynyy", "yyyy", ".yy."]];
const BREAD = [[".cccc.", "cLccBc", "cccccB", ".BBBB."], ["......", "..cc..", ".cccB.", "..BB.."]];
const PUFF = [[".zzzz.", "zwwwwz", "zwwwwz", "zwwwwz", ".zzzz."]];
const SLICE = (g, y) => { hl(g, 2, 17, y, "n"); hl(g, 0, 19, y + 1, "n"); hl(g, 3, 16, y + 2, "z"); };
// the fish on its oval plate: whole, half eaten, bones (head and tail stay)
const plate = (kind) => {
  const g = grid(16, 9), [Q, Hl, V] = pen(g);
  Hl(1, 14, 6, "n"); Hl(0, 15, 7, "n"); Hl(2, 13, 8, "z");
  Hl(2, 4, 2, "f"); Hl(1, 5, 3, "f"); Hl(1, 5, 4, "f"); Hl(2, 5, 5, "f"); Q(2, 3, "k"); V(5, 2, 5, "F"); // the head
  V(12, 3, 4, "F"); V(13, 2, 5, "f"); V(14, 1, 2, "f"); V(14, 5, 5, "f"); // the tail
  if (kind === 0) { Hl(6, 9, 1, "F"); for (let y = 2; y <= 5; y++) Hl(6, y === 2 || y === 5 ? 10 : 11, y, "f"); for (const x of [7, 9]) { Q(x, 3, "F"); Q(x + 1, 4, "F"); } }
  else if (kind === 1) { for (let y = 2; y <= 5; y++) Hl(6, y < 4 ? 7 : 8, y, "f"); Hl(9, 11, 4, "E"); Q(9, 3, "E"); Q(11, 3, "E"); Q(10, 5, "E"); }
  else { Hl(6, 11, 4, "E"); for (const x of [7, 9, 11]) { V(x, 2, 3, "E"); Q(x, 5, "E"); } }
  return out(g);
};
const FISH = [plate(0)], HALF = [plate(1)], BONES = [plate(2)];
// the table: a plain cloth, two small plates, bread and a bowl of green onions
const table = () => {
  const g = grid(62, 13), [Q, Hl, V] = pen(g);
  Hl(1, 60, 4, "n"); Hl(0, 61, 5, "n");
  for (let y = 6; y <= 9; y++) Hl(1, 60, y, "w");
  Hl(1, 60, 9, "z"); V(5, 10, 12, "a"); V(56, 10, 12, "a");
  for (const x of [14, 41]) { Hl(x, x + 6, 3, "z"); Hl(x + 1, x + 5, 4, "z"); }
  Hl(1, 6, 3, "c"); Hl(2, 5, 2, "c"); Hl(1, 6, 4, "B"); Q(3, 2, "L");
  Hl(54, 59, 3, "B"); Hl(55, 58, 4, "q"); for (const [x, t] of [[54, 0], [56, 1], [58, 0]]) { V(x, t, 2, "e"); Q(x + 1, t, "i"); Q(x, 2, "n"); }
  return out(g);
};
const TABLE = [table()];
// the window: two panes with the sky in them, by the light (day, dawn, dusk, night) and the weather (clear, cloud, rain, snow, fog)
const LIGHTS = { day: "v", dawn: "L", dusk: "f", night: "M" }, WEATHERS = ["clear", "cloud", "rain", "snow", "fog", "partly"];
const windowPane = (light, wx) => {
  const g = grid(24, 19), [Q, Hl, V] = pen(g), grey = wx === "cloud" || wx === "rain" || wx === "snow";
  const sky = (y) => (grey ? (light === "night" ? "D" : "z") : wx === "fog" ? "W" : light === "dusk" ? (y < 5 ? "1" : y < 11 ? "2" : "3") : LIGHTS[light]);
  for (let y = 0; y <= 16; y++) Hl(2, 21, y, "n");
  for (let y = 1; y <= 15; y++) Hl(3, 20, y, sky(y));
  const sunny = wx === "clear" || wx === "partly";
  if (sunny && light === "night") for (const [x, y] of [[5, 3], [8, 12], [16, 4], [18, 11]]) Q(x, y, "n");
  else if (sunny && light !== "dusk") { // a yellow sun; at dusk the panes hold the evening colours alone
    Hl(15, 17, 2, "y"); Hl(14, 18, 3, "y"); Hl(14, 18, 4, "y"); Hl(15, 17, 5, "y");
  }
  if (wx === "cloud") { Hl(5, 8, 3, "n"); Hl(4, 9, 4, "n"); Hl(14, 17, 10, "n"); Hl(13, 18, 11, "n"); }
  if (wx === "partly") { Hl(5, 7, 3, "n"); Hl(4, 9, 4, "n"); Hl(3, 10, 5, "n"); Hl(4, 9, 6, "z"); }
  if (wx === "rain") for (const x of [4, 7, 15, 18]) { V(x, 2 + (x % 3), 4 + (x % 3), "u"); V(x + 1, 10 + (x % 2), 12 + (x % 2), "u"); }
  if (wx === "snow") for (const [x, y] of [[4, 3], [7, 6], [5, 12], [15, 2], [18, 5], [14, 11], [8, 14], [19, 13]]) Q(x, y, "n");
  if (wx === "fog") { Hl(3, 20, 4, "z"); Hl(3, 20, 12, "z"); }
  // the glazing bars, the wooden frame and the sill
  V(11, 1, 15, "c"); V(12, 1, 15, "c"); Hl(3, 20, 8, "c");
  V(2, 0, 16, "c"); V(21, 0, 16, "c"); Hl(2, 21, 0, "c"); Hl(2, 21, 16, "c");
  Hl(0, 23, 16, "c"); Hl(0, 23, 17, "n"); Hl(1, 22, 18, "B");
  return out(g);
};
const WINDOWS = ["day", "dawn", "dusk", "night"].flatMap((l) => WEATHERS.map((w) => windowPane(l, w)));
// the house front: a head taller than a person, its doorway wider than one; frames shut, ajar, open on the dark inside
const LEAF_W = 16, LEAF_H = 27;
const leaf = () => {
  const g = grid(LEAF_W, LEAF_H), [Q, Hl, V] = pen(g);
  for (let y = 0; y < LEAF_H; y++) Hl(0, LEAF_W - 1, y, "D");
  for (const [a, b] of [[3, 10], [14, 23]]) { Hl(3, 12, a, "G"); Hl(3, 12, b, "G"); V(3, a, b, "G"); V(12, a, b, "G"); }
  Hl(13, 14, 12, "y"); Hl(13, 14, 13, "y");
  return g.map((r) => r.join(""));
};
const front = (f) => {
  const g = grid(26, 36), [Q, Hl, V] = pen(g);
  Hl(1, 24, 0, "X"); for (let y = 1; y <= 3; y++) for (let x = 0; x < 26; x++) Q(x, y, (x + y) % 3 ? "X" : "x");
  for (let y = 4; y < 36; y++) { Hl(0, 25, y, y >= 32 ? "B" : "h"); Q(25, y, y >= 32 ? "B" : "H"); }
  Hl(4, 21, 6, "G"); V(4, 7, 33, "G"); V(21, 7, 33, "G");
  leaf().forEach((r, y) => [...r].forEach((ch, x) => Q(5 + x, 7 + y, f === 2 ? "k" : ch)));
  if (f === 1) for (let y = 7; y <= 33; y++) Hl(17, 20, y, "k");
  if (f === 2) for (let y = 7; y <= 33; y++) Hl(5, 6, y, "D");
  Hl(4, 21, 34, "t"); Hl(4, 21, 35, "t");
  return out(g);
};
const DOORS = [front(0), front(1), front(2)];
const LEAF = [out(leaf().map((r) => r.split("")))];

const art = (frames, o) => ({ frames, pal: BV_PAL, ...o });
const figures = (prefix, set) => Object.fromEntries(Object.entries(set).map(([k, f]) => [prefix + k, art(f)]));
const ART = {
  ...figures("girl", GIRLS), ...figures("lad", LADS), home: art(HOMEGIRL), gran: art(GRANS),
  bird: art(BIRD), fly: art(FLY),
  tree: art(TREES.big), treeSmall: art(TREES.small), treeNight: art(TREES.big, { pal: NIGHT_PAL }), treeSmallNight: art(TREES.small, { pal: NIGHT_PAL }),
  marks: art(MARKS), marksSmall: art(MARKSMALL), coin: art(COIN), bread: art(BREAD), puff: art(PUFF, { ring: false }),
  fish: art(FISH), half: art(HALF), bones: art(BONES), table: art(TABLE), window: art(WINDOWS), door: art(DOORS, { pal: DOOR_COL }), leaf: art(LEAF, { pal: DOOR_COL }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
// The scenes of each time of day, in order: 0 small hours … 5 night (cell()).
const LISTS = [["hawk"], ["ready"], ["first-call", "count"], ["count", "ask", "fish"], ["fish"], ["fish", "perch"]];
const sceneOf = (ctx) => LISTS[cell(ctx)];
// morning: the first call once, then the counting; night: the fish once, then the sleeping bird; afternoon: in turn
const pick = (ctx, n) => { const c = cell(ctx), l = LISTS[c]; return c === 2 || c === 5 ? l[Math.min(n, 1)] : l[n % l.length]; };
function planOf(ctx, st = {}, turn = 0) {
  const f = ctx.family, storm = f === "storm" || f === "exceptional", rain = f === "rain", snow = f === "snow";
  const wind = storm || windOf(ctx) >= 2, hot = ctx.temperature >= 25, c = cell(ctx);
  const scene = pick(ctx, turn);
  return {
    scene, cell: c, storm, rain, snow, wind, hot,
    wear: storm ? "Storm" : rain ? "Rain" : snow ? "Snow" : wind ? "Wind" : hot ? "Hot" : "",
    fluff: snow || ctx.band === "freezing",
    frost: ctx.band === "freezing",
    fog: f === "fog",
    clear: f === "clear",
    close: rain || storm,
    night: c === 0 || c === 5,
    coin: !!st.coin || c >= 3,
    toss: c === 2 && !st.coin,
    walk: c === 2 || c === 3 ? "call" : c === 1 || c === 4 ? "cross" : "fly",
    pane: (c === 1 ? 1 : c === 4 ? 2 : c === 0 || c === 5 ? 3 : 0) * WEATHERS.length + (rain || storm ? 2 : snow ? 3 : f === "fog" ? 4 : f === "clear" ? 0 : f === "partly" ? 5 : 1),
  };
}
// The tree a card w px wide with `room` px above it takes (pure): "big", "small" or null.
function treeOn(w, room) {
  if (w >= 220 && room >= TREE.big.h * 2 + 4) return "big";
  return w >= 150 && room >= TREE.small.h * 2 + 4 ? "small" : null;
}

// ---- on the cards
const dead = (d) => !d || d.dead || d.leaving;
const birdFrame = (o, plan) => (o === "hawk" ? 2 : o === "ruffle" ? 3 : o === "asleep" ? (plan.fluff ? 7 : 6) : o === "call" ? (plan.fluff ? 5 : 1) : plan.fluff ? 4 : 0);
// Where the bird's feet are on the tree, in art px.
const perchOf = (size, plan) => { const T = TREE[size]; return { x: plan.close ? Math.round(T.w * 0.5) : T.bx, y: T.by + (plan.storm ? 3 : 0) }; };
function drawTree(run, box) {
  const S = sprites(), o = box.data, plan = o.plan, size = o.size, glows = plan.night || plan.fog;
  const sp = S[size === "big" ? (plan.night ? "treeNight" : "tree") : plan.night ? "treeSmallNight" : "treeSmall"];
  const f = (plan.snow ? 3 : 0) + (plan.storm ? 2 : plan.wind ? 1 : 0), at = perchOf(size, plan);
  let html = frameHtml(sp, f, 0, box.h - sp.h + 2, { attrs: `data-spot data-tree="${size}" data-frame="${f}"` });
  const ty = box.h - sp.h + 2, bx = at.x * 2 - 22, by = ty + at.y * 2 - 22;
  html += frameHtml(S.bird, birdFrame(o.bird, plan), bx, by, { attrs: `data-bird="${o.bird}" data-x="${at.x}"`, style: plan.fog ? "opacity:.55" : "" });
  if (o.coinLies) html += frameHtml(S.coin, 0, (TREE[size].w - 4) * 2, box.h - S.coin.h + 2, { attrs: "data-coin" });
  box.el.innerHTML = html;
  if (glows) run.glow(box.el, 60, bx + 22, by + 12);
}
function treeOnCard(run, card, size, plan, birdName, coinLies) {
  const W = run.bv, T = TREE[size];
  if (!dead(W.tree) && (W.tree.data.el !== card.el || W.tree.data.size !== size)) { DECOR.retire(W.tree); W.tree = null; }
  if (dead(W.tree)) {
    W.tree = run.decorate({
      id: "bv-tree", zone: "top-left", slide: false, w: (T.w + 8) * 2, h: T.h * 2, inset: 4, sink: 2,
      data: { el: card.el, size, plan, bird: birdName, coinLies },
      pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
      draw: (box) => drawTree(run, box), grow: (box) => fadeIn(box, 600), leave: fadeOut,
    });
  } else setData(W.tree, { plan, bird: birdName, coinLies });
  return W.tree;
}
const setData = (d, o) => { if (!dead(d) && Object.entries(o).some(([k, v]) => d.data[k] !== v)) { Object.assign(d.data, o); DECOR.redraw(d); } };
const setBird = (X, name) => setData(X.tree, { bird: name });
// Takes them away; resolves when the last has faded from the card (0: there was none).
const clearAway = (W, ...keys) => {
  const gone = keys.map((k) => { const d = W[k]; W[k] = null; return d && !d.dead ? DECOR.retire(d) : null; }).filter(Boolean);
  return gone.length && Promise.all(gone);
};
const DOOR_W = 120, DOOR_H = 76; // the house and the ground before it, so that the core finds a blank spot for both
function doorOn(run, card) {
  const W = run.bv;
  if (dead(W.door)) {
    W.door = run.decorate({
      id: "bv-door", zone: "top-left", w: DOOR_W, h: DOOR_H, inset: 6, sink: 2, data: { el: card.el, f: 0 },
      pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
      draw: (box) => { const sp = sprites().door; box.el.innerHTML = frameHtml(sp, box.data.f, 0, box.h - sp.h + 2, { attrs: `data-spot data-door="${box.data.f}"` }); },
      grow: (box) => fadeIn(box, 500), leave: fadeOut,
    });
  }
  return W.door;
}
const ROOM_W = 176, ROOM_H = 80;
// Where a decoration came to stand on its card.
const leftOf = (d, card, w, h, inset) => { const b = d && [...d.boxes.values()][0], z = zoneBox({ zone: "top-left", w, h, inset, sink: 2 }, card); return b ? b.el.getBoundingClientRect().left : z ? z.x : card.left + inset; };
function roomOn(run, card, pane) {
  const W = run.bv;
  if (dead(W.room)) {
    W.room = run.decorate({
      id: "bv-room", zone: "top-left", w: ROOM_W, h: ROOM_H, inset: 4, sink: 2, data: { el: card.el, pane },
      pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
      draw: (box) => {
        const sp = sprites().window;
        box.el.innerHTML = `<div data-spot style="position:absolute;inset:0 0 2px 0;background:rgba(214,166,104,0.42);border:2px solid rgba(110,74,42,0.6);border-bottom:0;border-radius:6px 6px 0 0"></div>`
          + frameHtml(sp, box.data.pane, ROOM_W / 2 - sp.w / 2, 3, { attrs: `data-window="${box.data.pane}"` });
      },
      grow: (box) => fadeIn(box, 500), leave: (g) => fadeOut(g, 600),
    });
  } else setData(W.room, { pane });
  return W.room;
}

// ---- the figures
const pt = (a, x, y) => { const p = onActor(a, [(x + 1) * 2 + (a.lean ? 4 : 0), (y + 1) * 2]); return [p.x, p.y]; };
const pose = (X, a, f, d = a.d) => { a.el.dataset.pose = f; X.C.pose(a, f, d); };
const fade = (X, a, to, ms = 500) => {
  const from = a.el.style.opacity === "" ? 1 : +a.el.style.opacity;
  a.el.style.opacity = String(from);
  return X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms).then((ok) => { if (ok) a.el.style.opacity = String(to); return ok; });
};
const MOUTH_AT = [22, 18];
function breathes(X, a) {
  if (!X.plan.frost) return;
  let next = 0, last = null;
  follow(X.run, a.el, (pos) => {
    const now = performance.now(), was = last;
    last = { x: pos.x, now };
    if (now < next || !shown(a.el) || a.el.dataset.pose === String(P.back)) return;
    next = now + 1400;
    const pace = was && now > was.now ? Math.min(60, Math.abs(pos.x - was.x) / (now - was.now) * 1100) : 0;
    rise(X.run, X.run.stage, X.S.puff, pos.x + pos.d * (10 + (a.lean ? 4 : 0)), pos.top + 24, { dx: pos.d * (14 + pace), up: 6, ms: 1100, clear: true });
  }, 200);
}
// A figure: a sheet by the weather, placed at x facing d, not yet seen. indoor: nothing of the weather.
function figure(X, sheetName, name, x, d, o = {}) {
  const { C, S, run, plan } = X, indoor = o.indoor, look = LOOKS.of(X.ctx, { indoor: !!indoor });
  const a = C.actor(S[sheetName], name, { speed: X.speed, cycle: 560, dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, glow: o.glow === false ? 0 : 90, sweat: false }) });
  a.lean = !indoor && plan.storm;
  a.el.style.opacity = "0";
  C.place(a, x, o.y != null ? o.y : X.y, d);
  pose(X, a, P.stand, d);
  if (!indoor) breathes(X, a);
  if (plan.hot) follow(run, a.el, breather(run, [8, 14], { every: 1300, fx: sweat }), 150);
  return a;
}
const walk = async (X, a, x) => {
  delete a.el.dataset.pose;
  const ok = await X.C.walk(a, null, x);
  if (ok) pose(X, a, P.stand);
  return ok;
};
// Walks on to x and fades over the last `over` px of the way, still walking.
async function leaves(X, a, x, over = 40) {
  delete a.el.dataset.pose;
  const ms = (Math.abs(x - a.x) / a.speed) * 1000, tail = Math.min(ms, (over / a.speed) * 1000);
  await $(Promise.all([X.C.walk(a, null, x), X.C.wait(ms - tail).then((ok) => ok && fade(X, a, 0, tail))]));
}
// out under the branch, past the tree and off at the card's left end
const pastTree = (X, a) => leaves(X, a, Math.round(X.card.left) - 30, 36);
// A small thing of its own on the stage, moved with the hand that holds it.
function thing(X, sp, f, at, name) {
  const el = frameEl(sp, f, 0, 0, { attrs: `data-thing="${name}"` });
  if (!X.tied) el.dataset.sfFixed = "";
  X.run.stage.appendChild(el);
  const t = {
    el,
    at: ([x, y]) => { el.style.transform = `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - sp.h / 2)}px)`; },
    move: (from, to, ms) => { t.at(to); return X.C.move(el, [from, to].map(([x, y]) => ({ transform: `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - sp.h / 2)}px)` })), ms); },
    fade: (a, b, ms = 300) => { el.style.opacity = String(b); return X.C.move(el, [{ opacity: a }, { opacity: b }], ms); },
  };
  t.at(at);
  X.things.push(el);
  return t;
}
// One pair of call marks from the beak, drifting towards her.
const marks = (X, x, y, small) => rise(X.run, X.run.stage, small ? X.S.marksSmall : X.S.marks, x, y + (small ? 5 : 8), { dx: small ? 10 : 26, up: 5, ms: 2200, hold: 0.7, cls: "bv-call", clear: true });
const beak = (X) => {
  const T = X.size && TREE[X.size], at = perchOf(X.size, X.plan);
  return [X.left + at.x * 2 + 26, X.y + 2 - T.h * 2 + at.y * 2 - 14];
};
async function call(X, ms = 800) {
  setBird(X, "call");
  marks(X, ...beak(X));
  if (!(await X.C.wait(ms))) throw STOP;
  setBird(X, "cuckoo");
}
const HERO = { name: "walker" }; // written out for the self-test's conformance check
// She comes in at the card's far end and walks, facing the tree, to her place.
async function comesIn(X) {
  const { C } = X, a = figure(X, `girl${X.plan.wear}`, HERO.name, X.start, -1);
  a.speed = X.speed;
  await $(fade(X, a, 1, 450));
  await $(walk(X, a, X.stop));
  return a;
}
const wait = async (X, ms) => $(X.C.wait(ms));
const step = async (X, a, f, ms, d) => { pose(X, a, f, d != null ? d : a.d); await wait(X, ms); };

// ---- the scenes
async function hawk(X) {
  await wait(X, 2500);
  setBird(X, "ruffle"); await wait(X, 800);
  setBird(X, "hawk"); await wait(X, 2000);
  await $(fadeFrame(X.run, X.tree, "cuckoo", 1400, "bird")); await wait(X, 900);
  await $(fadeFrame(X.run, X.tree, "hawk", 1400, "bird")); await wait(X, 3000);
}
async function firstCall(X) {
  await wait(X, 1200);
  await $(fadeFrame(X.run, X.tree, "cuckoo", 1600, "bird"));
  const a = await comesIn(X);
  await step(X, a, P.pocket, 2200);
  await call(X);
  await step(X, a, P.chest, 2000);
  await step(X, a, P.f1, 900);
  await call(X);
  await step(X, a, P.f1 + 1, 1600);
  await call(X);
  await step(X, a, P.f1 + 2, 2200);
  if (X.plan.clear) {
    await step(X, a, P.up, 1600);
    await step(X, a, P.nod, 500); await step(X, a, P.pocket, 300); await step(X, a, P.nod, 500);
  }
  await step(X, a, P.pocket, 2400);
  await pastTree(X, a);
}
async function counting(X) {
  const a = await comesIn(X);
  await step(X, a, P.pocket, 800);
  for (let i = 0; i < 4; i++) {
    await call(X);
    await step(X, a, P.f1 + i, i < 3 ? 1300 : 1000);
  }
  if (X.plan.toss) {
    await step(X, a, P.f4take, 600);
    const from = pt(a, 10, 15), coin = thing(X, X.S.coin, 0, from, "coin");
    await $(coin.fade(0, 1, 250));
    await wait(X, 300);
    const hand = pt(a, 20, 17);
    pose(X, a, P.f4toss);
    coin.at(hand);
    await wait(X, 200);
    // it lands where the tree then shows it: before its foot
    const land = [X.left + (TREE[X.size].w - 4) * 2 + 4, X.y + 2 - X.S.coin.h / 2];
    await $(X.C.move(coin.el, arcFrames({ x: hand[0], y: hand[1] }, { x: land[0], y: land[1] }, 26, (x, y) => ({ transform: `translate(${Math.round(x - X.S.coin.w / 2)}px,${Math.round(y - X.S.coin.h / 2)}px)` })), 1100));
    diaryMark(X.D, "coin");
    setData(X.tree, { coinLies: true });
    coin.el.remove();
    await wait(X, 300);
    await step(X, a, P.f4pat, 500); await step(X, a, P.f4 , 300); await step(X, a, P.f4pat, 900);
  } else {
    await step(X, a, P.f4pat, 2200);
  }
  await wait(X, 800);
  await pastTree(X, a);
}
async function ask(X) {
  const a = await comesIn(X);
  await step(X, a, P.pocket, 400);
  const lad = figure(X, `lad${X.plan.wear === "Hot" ? "" : X.plan.wear}`, "lad", X.start, -1);
  await $(fade(X, lad, 1, 450));
  await $(walk(X, lad, X.stop + 42));
  await step(X, lad, P.ask, 2200);
  await wait(X, 2000); // the cuckoo says nothing
  pose(X, a, P.back); await step(X, lad, P.stand, 1500);
  pose(X, a, P.shy); await step(X, lad, P.shy, 2000, 1);
  await call(X, 900);
  pose(X, lad, P.laugh, -1); pose(X, a, P.shy);
  for (let i = 0; i < 3; i++) {
    await step(X, a, P.laugh, 400); pose(X, lad, P.stand, -1); await wait(X, 200); pose(X, lad, P.laugh, -1);
  }
  await wait(X, 800);
  lad.speed = a.speed;
  await Promise.all([pastTree(X, a), pastTree(X, lad)]);
}
async function shuts(X, inside) {
  const b = X.door && [...X.door.boxes.values()][0], img = b && b.el.querySelector("[data-door]");
  if (img) {
    const r = img.getBoundingClientRect(), door = thing(X, X.S.leaf, 0, [0, 0], "leaf");
    const at = (k) => ({ transform: `translate(${Math.round(r.left + 10)}px,${Math.round(r.top + 14)}px) scaleX(${k})` });
    door.el.style.transformOrigin = "0 0";
    Object.assign(door.el.style, at(0.1));
    await $(X.C.move(door.el, [at(0.1), at(1)], 900));
    setData(X.door, { f: 0 });
    inside.el.style.opacity = "0";
    door.el.remove();
  } else {
    setData(X.door, { f: 0 });
    await $(fade(X, inside, 0, 300));
  }
}
async function ready(X) {
  const { C, S } = X, x0 = X.doorLeft + 32;
  await wait(X, 500);
  setData(X.door, { f: 1 }); await wait(X, 400);
  setData(X.door, { f: 2 });
  const a = figure(X, `girl${X.plan.wear}`, "walker", x0, 1);
  a.speed = 32;
  await $(fade(X, a, 1, 600));
  await $(walk(X, a, x0 + 56));
  for (let i = 0; i < 3; i++) { await step(X, a, P.brushA, 300); await step(X, a, P.brushB, 300); }
  await step(X, a, P.take, 600);
  const coin = thing(X, S.coin, 0, pt(a, 11, 14), "coin");
  await $(coin.fade(0, 1, 250));
  await wait(X, 300);
  pose(X, a, P.mid); coin.at(pt(a, 16, 12)); await wait(X, 250);
  pose(X, a, P.coin); coin.at(pt(a, 17, 7)); await wait(X, 2400);
  pose(X, a, P.mid); coin.at(pt(a, 16, 12)); await wait(X, 250);
  pose(X, a, P.take); coin.at(pt(a, 11, 14)); await wait(X, 250);
  await $(coin.fade(1, 0, 300)); coin.el.remove();
  await step(X, a, P.pocket, 250); await step(X, a, P.take, 250); await step(X, a, P.pocket, 900);
  // the bread, at the door
  const gran = figure(X, "gran", "grandmother", x0 + 2, 1, { indoor: true });
  pose(X, gran, P.bread, 1);
  const bread = thing(X, S.bread, 0, pt(gran, 16, 13), "bread");
  bread.el.style.opacity = "0";
  await $(Promise.all([fade(X, gran, 1, 500), bread.fade(0, 1, 500)]));
  await $(walk(X, a, x0 + 34));
  pose(X, a, P.stand, -1); await wait(X, 300);
  pose(X, gran, P.reach, 1);
  await $(bread.move(pt(gran, 16, 13), pt(gran, 20, 13), 300));
  pose(X, a, P.reach, -1); // both hands on it
  await wait(X, 600);
  pose(X, gran, P.stand, 1);
  pose(X, a, P.bread, -1);
  await $(bread.move(pt(gran, 20, 13), pt(a, 16, 12), 350));
  // she steps back in and the door swings shut in front of her
  await wait(X, 300);
  gran.speed = 20;
  await $(walk(X, gran, x0 - 3));
  pose(X, gran, P.stand, 1);
  await shuts(X, gran);
  for (let i = 0; i < 2; i++) {
    await wait(X, 500);
    pose(X, a, P.eat, 1); bread.at(pt(a, 14, 8)); await wait(X, 700);
    if (i === 0) { setFrame(bread.el, S.bread, 1); pose(X, a, P.bread, 1); bread.at(pt(a, 16, 12)); }
  }
  await $(bread.fade(1, 0, 400)); bread.el.remove();
  await step(X, a, P.pocket, 1200, 1);
  a.speed = 40;
  await leaves(X, a, Math.round(Math.max(a.x + 60, X.card.left + X.card.width - 8)));
}
async function fish(X) {
  const { C, S, plan } = X, y = X.y;
  const x = leftOf(roomOn(X.run, X.card, plan.pane), X.card, ROOM_W, ROOM_H, 4);
  const girl = figure(X, "home", "walker", x + 53, 1, { indoor: true, glow: false });
  const gran = figure(X, "gran", "grandmother", x + ROOM_W - 16, -1, { indoor: true, glow: false });
  const tableEl = C.actor(S.table, "table");
  tableEl.el.style.opacity = "0";
  C.place(tableEl, x + ROOM_W / 2, y, 1);
  pose(X, gran, P.carry, -1);
  // the plate stays in her two hands all the way, then goes down with them
  const held = pt(gran, 14, 11);
  const dish = thing(X, S.fish, 0, held, "fish");
  dish.el.style.opacity = "0";
  await $(Promise.all([fade(X, girl, 1, 500), fade(X, tableEl, 1, 500), fade(X, gran, 1, 500), dish.fade(0, 1, 500)]));
  await wait(X, 500);
  const goal = x + ROOM_W / 2 + 8, dx = goal - gran.x, ms = (Math.abs(dx) / 28) * 1000;
  gran.speed = 28;
  await $(Promise.all([C.walk(gran, null, goal).then((ok) => { if (ok) pose(X, gran, P.carry, -1); return ok; }), dish.move(held, [held[0] + dx, held[1]], ms)]));
  await wait(X, 500);
  const onto = [held[0] + dx, y - 27];
  pose(X, gran, P.lower, -1);
  await $(dish.move([onto[0], held[1]], onto, 600));
  await wait(X, 500);
  pose(X, gran, P.stand, -1);
  await wait(X, 300);
  await $(walk(X, gran, x + ROOM_W / 2 + 31));
  pose(X, gran, P.stand, -1);
  await wait(X, 400);
  const bites = async (n) => {
    for (let i = 0; i < n; i++) {
      pose(X, girl, P.forkDown, 1); pose(X, gran, P.forkUp, -1); await wait(X, 650);
      pose(X, girl, P.forkUp, 1); pose(X, gran, P.forkDown, -1); await wait(X, 650);
    }
  };
  const next = async (sp) => {
    const t = thing(X, sp, 0, onto, "fish");
    await $(t.fade(0, 1, 500));
    dish.el.remove();
    dish.el = t.el;
    return t;
  };
  await bites(2);
  await next(S.half);
  await bites(3);
  await next(S.bones);
  pose(X, girl, P.stand, 1); pose(X, gran, P.stand, -1);
  await wait(X, 2200);
  const gone = clearAway(X.run.bv, "room"); // the room, its table and its people leave together
  await $(Promise.all([fade(X, girl, 0, 600), fade(X, gran, 0, 600), fade(X, tableEl, 0, 600), ...X.things.map((el) => C.move(el, [{ opacity: 1 }, { opacity: 0 }], 600))]));
  await gone;
}
async function perch(X) {
  await wait(X, 2500);
  marks(X, ...beak(X), true);
  await wait(X, 4500);
  marks(X, ...beak(X), true);
  await wait(X, 2500);
}

// ---- with no card wide enough: along the bottom of the screen, or the bird alone
async function alongBottom(run, ctx, plan) {
  const S = sprites();
  if (plan.walk === "fly") {
    const hawkNow = plan.cell === 0;
    return flyby(run, { sprite: S.fly, name: hawkNow ? "hawk" : "cuckoo", dir: -1, frames: 2, frameFrom: hawkNow ? 2 : 0, frameMs: 420, ms: Math.min(40000, Math.max(9000, innerWidth * 22)), path: (t) => ({ u: 1 - t, yv: 83 + 0.6 * Math.sin(t * 9) }) });
  }
  const speed = Math.max(46, innerWidth / 18) * (plan.storm ? LOOKS.HURRY : 1);
  return castPass(run, { legs: null, speed, cycle: 560, stand: P.stand }, async (C) => {
    const X = { run, ctx, plan, S, C, speed, y: innerHeight - 2, things: [], tied: false };
    run.stage.dataset.bvScene = "walk";
    const a = figure(X, `girl${plan.wear}`, "walker", innerWidth - 26, -1);
    await $(fade(X, a, 1, 400));
    await $(walk(X, a, Math.round(innerWidth * 0.55)));
    if (plan.walk === "call") {
      for (let i = 0; i < 3; i++) {
        marks(X, 22, innerHeight - 40);
        await wait(X, 900);
        await step(X, a, P.f1 + i, 1100);
      }
      await step(X, a, P.pocket, 500); await step(X, a, P.stand, 250);
      await step(X, a, P.pocket, 800);
    } else {
      for (let i = 0; i < 2; i++) { await step(X, a, P.pocket, 450); await step(X, a, P.stand, 250); }
      await step(X, a, P.pocket, 600);
    }
    await leaves(X, a, -30, 46);
    return true;
  });
}

// ---- the cards of a sequence
function cardsFor(run, scene) {
  const W = run.bv, cards = DECOR.forPass(run.owner);
  const need = scene === "fish" ? { w: ROOM_W, up: ROOM_H, ok: (c) => c.width >= 220 && c.room >= ROOM_H + 4 }
    : scene === "ready" ? { w: DOOR_W, up: DOOR_H, ok: (c) => c.width >= 200 && c.room >= DOOR_H + 4 } : null;
  const best = (ok, spot) => blankFirst(upperCards(cards.filter(ok), 150, 0.95), spot)[0];
  if (need) {
    const card = cards.find((c) => c.el === W.el && need.ok(c)) || best(need.ok, need);
    return card ? { card } : null;
  }
  for (const size of ["big", "small"]) {
    const T = TREE[size], ok = (c) => treeOn(c.width, c.room) === size || (size === "small" && treeOn(c.width, c.room) === "big");
    const card = cards.find((c) => c.el === W.el && ok(c)) || best(ok, { w: (T.w + 8) * 2, up: T.h * 2 });
    if (card) return { card, size };
  }
  return null;
}
async function day(run, ctx) {
  if (!(await run.settle(800))) return;
  run.bv = run.bv || {};
  const W = run.bv, D = diaryOf(run, "bvDate", { turn: {} }), c = cell(ctx), n = D.turn[c] || 0;
  const plan = planOf(ctx, D.st, n), scene = plan.scene, S = sprites();
  D.turn[c] = n + 1;
  // what the scene before left on the card is gone completely before this one's comes
  const treed = !["ready", "fish"].includes(scene);
  await clearAway(W, ...[!treed && "tree", scene !== "ready" && "door", scene !== "fish" && "room"].filter(Boolean));
  if (run.dead) return;
  const on = cardsFor(run, scene);
  if (!on) {
    await clearAway(W, "tree", "door", "room");
    return run.dead ? undefined : alongBottom(run, ctx, plan);
  }
  const card = on.card;
  W.el = card.el;
  const y = card.top - (card.cap ? 2 : 0), left = card.left + 4;
  let tree = null, stop = 0, start = 0;
  if (treed) {
    const was = scene === "hawk" || scene === "first-call" ? "hawk" : scene === "perch" ? "asleep" : "cuckoo";
    tree = treeOnCard(run, card, on.size, plan, was, plan.coin);
    const T = TREE[on.size];
    stop = Math.round(left + Math.min(190, Math.max(on.size === "big" ? T.w * 2 + 36 : T.w * 2 + 28, card.width / 3 + 20)));
    start = Math.round(card.left + card.width - 24);
    stop = Math.min(stop, start - (scene === "ask" ? 46 : 16));
  }
  const speed = Math.min(110, Math.max(38, (start - stop) / 5)) * (plan.storm ? LOOKS.HURRY : 1);
  const door = scene === "ready" ? doorOn(run, card) : null, doorLeft = door ? leftOf(door, card, DOOR_W, DOOR_H, 6) : 0;
  const L = cardLeg(card, 1, 8);
  return castPass(run, { legs: [L], speed, cycle: 560, stand: P.stand }, async (C) => {
    const X = { run, ctx, plan, S, C, D, y, left, speed, stop, start, tree, door, doorLeft, card, size: on.size, things: [], tied: true };
    const play = { hawk, ready, "first-call": firstCall, count: counting, ask, fish, perch }[scene];
    run.stage.dataset.bvScene = scene;
    try {
      if (!(await C.wait(250))) return false;
      await play(X);
    } finally { X.things.forEach((el) => el.remove()); }
    return true;
  });
}

defineSeason({
  id: "buna-vestire-ro",
  name: "Buna Vestire",
  since: "0.3.7",
  aka: ["Blagoveștenia", "Ziua Cucului"],
  cultures: ["romania"],
  date: DATE.fixed(3, 25),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: day,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the walker", select: '[data-sf-actor="walker"]' },
    decor: { name: "the tree", id: "bv-tree", min: 1 },
  },
  internals: { ART, BV_PAL, P, POSES, BIRD, TREE, TREES, LISTS, sceneOf, planOf, treeOn, sprites },
});

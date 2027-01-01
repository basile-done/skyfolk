// forsta-april-se: Första april (Sweden, 1 April, one day): a girl pushes a false note under her neighbour's door, he goes to the shop for a thing that does not exist and comes back with empty hands, she jumps out with a paper herring and says the rhyme; later he gets his own back, and at dusk the two set off together to fool the next one
//
// Sourced: harmless fooling on 1 April, the errand for a thing that does not
// exist, the false note and the rhyme about the herring. The paper herring on
// its stick, the hours, the neighbour's revenge and the two going off together
// are the show's own. Nothing false is ever said about the weather, the house
// or the dashboard: the joke stays between the figures. No umbrellas.
//
// Scenes by time of day: the small hours and dawn "plot", morning "errand",
// afternoon "swap" and "errand" in turn, dusk and night "friends". The house
// stands on one card with its window on the far side and its door towards the
// shop; the shop on another card, or at the far end of one wide card. One
// narrow card: the house alone, and he goes off at the far edge. No card:
// along the bottom of the screen.

// ---- art
const FA_PAL = {
  ...PAL,
  N: "#a8724a", // her skin
  R: "#c8362f", Q: "#8f2420", Y: "#f2c62e", // red jacket, its shade, yellow cap
  K: "#22191a", // her hair
  G: "#4f8a57", g: "#376541", J: "#6f7d3c", j: "#525e2b", // green cardigan and its shade, rain coat and shade
  V: "#4b4a58", // trousers
  A: "#a9a8ac", a: "#7d7c82", // grey hair and moustache
  H: "#6e4b30", h: "#4a3220", // his hat, its band
  W: "#f1f1ee", C: "#8a5c36", c: "#644023", // white hair, brown shop coat
  P: "#fbfaf2", p: "#c3c6cf", // the note's paper and its fold
  F: "#a9c6de", f: "#5f86b0", q: "#b98d52", // the paper herring, the stick
  z: "#3f6fb0", Z: "#e8a23c", // scarf, pencil
  m: "#5a2a22", // a mouth
  n: "#eef4fb", u: "#a9b8cc", // snow and its edge
};

// One figure, facing right. o: head [w, h], torso [w, h], legs, skin, coat,
// shade, arm (sleeve colour), and the look switches hood, short, scarf.
// A pose: legs (name), f and b (front and back arm: [elbow x, y, hand x, y]
// from the shoulder), head [dx, dy], mouth ("o" open, "w" wide, "l" laugh,
// "u" moustache up), lean (the upper body forward), turn (looks back), dy (the
// upper body lower: a bend or a shrug), eye ("shut").
const MAN = { W: 30, H: 32, cx: 13, head: [7, 7], torso: [9, 10], legs: 10, legW: 2, skin: "s", coat: "G", shade: "g", kind: "man" };
const GIRL = { W: 24, H: 33, cx: 11, head: [6, 6], torso: [6, 6], legs: 5, legW: 2, skin: "N", coat: "R", shade: "Q", kind: "girl" };
const KEEPER = { W: 24, H: 25, cx: 10, head: [6, 6], torso: [7, 8], legs: 5, legW: 2, skin: "s", coat: "C", shade: "c", kind: "keeper" };
const LEG = { // [back foot dx, front foot dx, back lift, front lift]
  stand: [-1, 1, 0, 0], a: [-3, 3, 0, 0], b: [0, 0, 1, 0], c: [-2, 2, 0, 0], d: [0, 0, 0, 1],
  foot: [-2, 6, 0, 0], tuck: [-3, 3, 2, 2], bigA: [-4, 5, 0, 2], bigB: [0, 1, 3, 0],
};
const thick = (g, x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); if (Math.abs(x1 - x0) > Math.abs(y1 - y0)) line(g, x0, y0 + 1, x1, y1 + 1, ch); else line(g, x0 + 1, y0, x1 + 1, y1, ch); };
// Where a pose puts the figure's parts (grid cells).
function spots(o, q) {
  const [hw, hh] = o.head, [tw, th] = o.torso, dy = q.dy || 0, lean = q.lean || 0;
  const feet = o.H - 2, hip = feet - o.legs + 1, neck = hip - th + dy, sx = o.cx + lean, sy = neck + 1;
  const [hdx, hdy] = q.head || [0, 0];
  const hx = o.cx - (hw >> 1) + 1 + lean * 1 + hdx, hy = neck - hh + hdy;
  const hand = (p) => [sx + p[2], sy + p[3]];
  return { hw, hh, tw, th, feet, hip, neck, sx, sy, hx, hy, lean, front: hand(q.f), back: hand(q.b) };
}
function figure(o, q, v = {}) {
  const g = grid(o.W, o.H), [P, H, V] = pen(g), S = spots(o, q), { hx, hy, hw, hh, sx, sy, hip, feet, neck } = S;
  const coat = v.wet ? (o.kind === "man" ? "J" : o.coat) : o.coat, shade = v.wet ? (o.kind === "man" ? "j" : o.shade) : o.shade;
  const arm = (p, ch) => {
    const ex = sx + p[0], ey = sy + p[1], x = sx + p[2], y = sy + p[3];
    thick(g, sx, sy, ex, ey, v.short ? o.skin : ch);
    thick(g, ex, ey, x, y, v.short ? o.skin : ch);
    if (v.short) thick(g, sx, sy, sx + Math.round(p[0] / 2), sy + Math.round(p[1] / 2), ch);
    H(x, x + 1, y, o.skin); H(x, x + 1, y + 1, o.skin);
  };
  if (o.kind === "girl" && !v.wet) { // the ponytail, behind
    const t = q.turn ? 1 : -1, bx = q.turn ? hx + hw - 1 : hx;
    for (const [i, j, y] of [[2, 1, 2], [3, 1, 3], [3, 2, 4], [3, 2, 5], [3, 3, 6]]) H(Math.min(bx + t * i, bx + t * j), Math.max(bx + t * i, bx + t * j), hy + y, "K");
  }
  if (!q.high) arm(q.b, shade);
  // legs
  const [a, b, la, lb] = LEG[q.legs || "stand"], L = o.legs;
  for (const [dx, lift, front] of q.toes ? [] : [[a, la, 0], [b, lb, 1]]) {
    const x0 = o.cx - 2 + front * 3, x1 = x0 + dx;
    for (let i = 0; i < L - lift; i++) {
      const x = Math.round(x0 + ((x1 - x0) * i) / Math.max(1, L - 1)), shoe = i >= L - lift - 2;
      H(x, x + o.legW - 1 + (i === L - lift - 1 ? 1 : 0), hip + i + (q.dy > 0 ? 0 : 0), shoe && i === L - lift - 1 ? "k" : o.kind === "keeper" ? "h" : "V");
    }
  }
  // on tiptoe: one foot on its toes, heel up, knee bent; the other lifted high,
  // toes down. The neighbour's shoes are much the larger.
  if (q.toes) for (const front of [0, 1]) {
    const x = o.cx - 2 + front * 3, big = o.kind === "man", up = q.toes - 1 === front;
    const knee = up ? [x + (big ? 4 : 3), hip + (big ? 1 : 0)] : [x + 2, hip + (L >> 1)];
    const ankle = up ? [x + (big ? 3 : 2), feet - (big ? 5 : 3)] : [x, feet - (big ? 3 : 2)];
    thick(g, x, hip, ...knee, "V");
    thick(g, ...knee, ...ankle, "V");
    const [ax, ay] = ankle, toe = big ? 4 : 2;
    H(ax, ax + 1, ay + 1, "k");
    H(ax + 1, ax + 2, ay + 2, "k");
    H(ax + 2, ax + 1 + toe, ay + 3, "k");
  }
  // torso (the upper rows follow the lean)
  const long = o.kind === "keeper" ? 3 : v.wet ? 2 : 0;
  for (let y = neck; y < hip + 1 + long; y++) {
    const k = Math.min(1, Math.max(0, (hip - y) / S.th)), x = o.cx - (S.tw >> 1) + Math.round(S.lean * k);
    H(x + (y === neck ? 1 : 0), x + S.tw - 1 - (y === neck ? 1 : 0), y, coat);
    if (y > neck + 1) P(x + S.tw - 2, y, shade);
  }
  if (o.kind === "man" && !v.wet) { P(sx + 2, neck, "w"); P(sx + 1, neck, "w"); P(sx + 2, neck + 1, "w"); }
  if (o.kind === "girl") P(sx + 1, neck, shade);
  // head
  const t = q.turn ? -1 : 1, X = (i) => (t > 0 ? hx + i : hx + hw - 1 - i);
  for (let y = 0; y < hh; y++) for (let i = 0; i < hw; i++) if (!((y === 0 || y === hh - 1) && (i === 0 || i === hw - 1))) P(X(i), hy + y, o.skin);
  const hair = o.kind === "man" ? "A" : o.kind === "girl" ? "K" : "W";
  for (let y = 0; y < hh - 2; y++) { P(X(0), hy + y, hair); if (o.kind !== "man" || y > 1) P(X(1), hy + y, y < 3 ? hair : o.skin); }
  H(Math.min(X(1), X(hw - 2)), Math.max(X(1), X(hw - 2)), hy, o.kind === "man" ? "s" : hair);
  if (o.kind === "man") { P(X(1), hy + 1, "A"); P(X(0), hy + 4, "A"); }
  if (o.kind === "keeper") { H(Math.min(X(-1), X(0)), Math.max(X(-1), X(0)), hy, "W"); P(X(-1), hy + 1, "W"); H(Math.min(X(1), X(hw - 2)), Math.max(X(1), X(hw - 2)), hy + 1, "W"); H(Math.min(X(0), X(hw - 3)), Math.max(X(0), X(hw - 3)), hy - 1, "W"); P(X(-1), hy + 2, "W"); P(X(-1), hy + 3, "W"); }
  const ey = hy + 2 + (o.kind === "man" ? 0 : 0);
  if (q.eye === "shut") H(Math.min(X(hw - 3), X(hw - 2)), Math.max(X(hw - 3), X(hw - 2)), ey + 1, "m");
  else { P(X(hw - 2), ey, "k"); P(X(hw - 2), ey + 1, "k"); }
  if (o.kind === "man") {
    P(X(hw), hy + 3, o.skin); // the nose
    const up = q.mouth === "u" ? -1 : 0;
    H(Math.min(X(hw - 3), X(hw)), Math.max(X(hw - 3), X(hw)), hy + 4 + up, "A");
    P(X(hw - 3), hy + 5 + up, "a"); P(X(hw), hy + 5 + up, "a");
    if (q.mouth === "w" || q.mouth === "l") { H(Math.min(X(hw - 2), X(hw - 1)), Math.max(X(hw - 2), X(hw - 1)), hy + 5, "m"); H(Math.min(X(hw - 2), X(hw - 1)), Math.max(X(hw - 2), X(hw - 1)), hy + 6, "m"); }
    else P(X(hw - 2), hy + 5, "m");
  } else {
    const my = hy + hh - 2;
    if (q.mouth === "o" || q.mouth === "w") { P(X(hw - 2), my, "m"); P(X(hw - 2), my + 1, "m"); P(X(hw - 3), my, "m"); }
    else if (q.mouth === "l") { H(Math.min(X(hw - 3), X(hw - 1)), Math.max(X(hw - 3), X(hw - 1)), my, "m"); P(X(hw - 2), my + 1, "m"); if (o.kind === "girl") { P(X(hw - 1), my, "w"); P(X(hw - 3), my, "w"); } }
    else P(X(hw - 2), my, "m");
  }
  if (v.wet && o.kind !== "keeper") { // the hood
    H(Math.min(X(0), X(hw - 2)), Math.max(X(0), X(hw - 2)), hy - 1, coat);
    for (let y = 0; y <= hh; y++) { P(X(-1), hy + y, coat); P(X(0), hy + y, coat); if (y < 2) P(X(1), hy + y, coat); }
    H(Math.min(X(2), X(hw - 1)), Math.max(X(2), X(hw - 1)), hy, coat);
  }
  if (o.kind === "girl") { // the yellow cap, its peak forward
    H(Math.min(X(0), X(hw - 2)), Math.max(X(0), X(hw - 2)), hy - 1, "Y");
    H(Math.min(X(1), X(hw - 3)), Math.max(X(1), X(hw - 3)), hy - 2, "Y");
    H(Math.min(X(0), X(hw + 1)), Math.max(X(0), X(hw + 1)), hy, "Y");
  }
  if (v.scarf && o.kind !== "keeper") { H(sx - 2, sx + 2, neck, "z"); H(sx - 2, sx + 2, neck + 1, "z"); V(sx - 2, neck + 2, neck + 4, "z"); }
  if (q.high) arm(q.b, shade); // the hand on the hat, seen behind the head
  arm(q.f, v.wet ? coat : o.kind === "girl" ? "Q" : shade);
  if (q.palms) for (const [x, y] of [S.front, S.back]) H(x - 1, x + 2, y + 1, o.skin);
  if (q.fold) { H(sx - 3, sx + 3, sy + 1, "Q"); H(sx - 3, sx + 3, sy + 2, "Q"); line(g, sx - 3, sy + 2, sx + 3, sy + 1, "k"); H(sx + 3, sx + 4, sy, o.skin); H(sx + 3, sx + 4, sy + 1, o.skin); H(sx - 4, sx - 3, sy + 2, o.skin); H(sx - 4, sx - 3, sy + 3, o.skin); }
  return out(g);
}

// ---- the poses
const DOWN = [0, 4, 0, 8], BACK = [-1, 4, -2, 8], FWD = [1, 4, 3, 7], HOLD = [2, 4, 5, 4], READ = [2, 4, 6, 3], BOTH = [1, 4, 3, 3];
const po = (legs, f, b, more) => ({ legs, f, b, ...more });
const walk4 = (f, b, more) => [po("a", f || BACK, b || FWD, more), po("b", f || DOWN, b || DOWN, more), po("c", f || FWD, b || BACK, more), po("d", f || DOWN, b || DOWN, more)];
// The neighbour. note: where the note is ("f" the front hand); hat: on, hand
// (in the back hand), both (held before him); her: the herring ("up", "shoulder").
const M_POSES = {
  walk0: walk4()[0], walk1: walk4()[1], walk2: walk4()[2], walk3: walk4()[3],
  read0: po("a", READ, BOTH, { note: 1, both: 1 }), read1: po("c", READ, BOTH, { note: 1, both: 1 }),
  stand: po("stand", DOWN, DOWN),
  read: po("stand", READ, BOTH, { note: 1, both: 1 }),
  nod: po("stand", READ, BOTH, { head: [1, 3], note: 1, both: 1 }),
  turned: po("stand", [2, 3, 6, -1], [1, 3, 3, -1], { note: 2, both: 1 }),
  takeHat: po("stand", DOWN, [-3, 2, -5, 5], { turn: false, hat: "back" }),
  hatOn: po("stand", [2, -2, 1, -8], DOWN, { hatLift: 1 }),
  show: po("stand", [4, 3, 9, 2], [3, 5, 6, 2], { note: 1, both: 1 }),
  bigger: po("stand", [5, -1, 10, -3], [2, 5, 7, 8], { head: [0, -1], mouth: "o" }),
  empty: po("stand", [3, 5, 7, 3], [-4, 4, -8, 2], { head: [-1, 1], dy: -1, palms: true }),
  peek: po("stand", [3, 4, 6, 2], [1, 5, 5, 4], { head: [1, 2], lean: 1, hat: "front" }),
  pocket: po("stand", [1, 4, 0, 7], DOWN, { note: 1 }),
  look: po("stand", DOWN, DOWN, { head: [1, 2] }),
  shoulders: po("stand", [3, 2, 3, 6], [-3, 2, -3, 6], { dy: -1, eye: "shut", mouth: "u" }),
  stache: po("stand", [3, 3, 4, 7], [-3, 3, -4, 7], { eye: "shut", mouth: "u" }),
  laugh: po("stand", [3, 3, 3, 8], [-3, 3, -3, 8], { head: [-2, -1], lean: -1, eye: "shut", mouth: "l" }),
  point: po("stand", [5, -1, 9, -2], BACK, { mouth: "w", lean: 1 }),
  grab: po("stand", [4, 1, 8, 0], DOWN, { lean: 1 }),
  grabbed: po("stand", [4, 1, 8, 0], DOWN, { lean: 1, her: "front" }),
  shake: po("stand", [5, 3, 10, 1], [-3, 2, -3, 6], { her: "up", dy: -1, eye: "shut", mouth: "u" }),
  flag: po("stand", [5, 3, 10, 2], DOWN, { her: "up", mouth: "l" }),
  hop: po("tuck", [5, 2, 10, 1], [-3, 2, -6, 0], { her: "up", mouth: "l" }),
  sh0: po("a", HOLD, FWD, { her: "shoulder" }), sh1: po("c", HOLD, BACK, { her: "shoulder" }), shStand: po("stand", HOLD, DOWN, { her: "shoulder" }),
  lean: po("stand", HOLD, [-1, 4, 0, 8], { her: "shoulder", lean: 3, dy: 3, head: [2, 2] }),
  whisper: po("stand", HOLD, [3, 2, 7, -1], { her: "shoulder", lean: 3, dy: 3, head: [2, 2], mouth: "o" }),
  hatOut: po("stand", HOLD, [3, 3, 6, 2], { her: "shoulder", hat: "back" }),
  noteOut: po("stand", [3, 4, 7, 4], [3, 3, 6, 2], { her: "shoulder2", hat: "back", note: 1 }),
  noteUp: po("stand", [3, 3, 7, 1], DOWN, { her: "shoulder2", note: 1 }),
  tip0: po("stand", HOLD, [-3, 2, -6, 1], { her: "shoulder", lean: 3, dy: 3, head: [1, 1], toes: 1 }),
  tip1: po("stand", HOLD, [-3, 1, -5, -2], { her: "shoulder", lean: 3, dy: 1, head: [1, 1], toes: 2 }),
  wind0: po("a", READ, [-4, -2, -3, -8], { note: 1, high: true }), wind1: po("c", READ, [-4, -2, -3, -8], { note: 1, high: true }),
  fan0: po("stand", [4, 2, 6, -4], DOWN, { note: 1 }), fan1: po("stand", [4, 2, 8, 1], DOWN, { note: 1 }),
};
const G_POSES = {
  walk0: walk4()[0], walk1: walk4()[1], walk2: walk4()[2], walk3: walk4()[3],
  tip0: po("stand", [3, 2, 5, 0], [1, 2, 3, 1], { lean: 2, dy: 2, head: [1, 0], note: 1, toes: 1 }),
  tip1: po("stand", [3, 2, 5, -1], [1, 2, 3, 0], { lean: 2, dy: 0, head: [1, 0], note: 1, toes: 2 }),
  toe0: po("stand", [3, 2, 5, 0], [-3, 1, -5, -1], { lean: 2, dy: 2, head: [1, 0], toes: 1 }),
  toe1: po("stand", [3, 2, 5, -1], [-3, 1, -5, -2], { lean: 2, dy: 0, head: [1, 0], toes: 2 }),
  stand: po("stand", DOWN, DOWN),
  note: po("stand", HOLD, DOWN, { note: 1 }),
  push: po("stand", [2, 4, 5, 7], [0, 4, 2, 7], { dy: 3, lean: 2, head: [1, 1], note: 1 }),
  foot: po("foot", [1, 3, 3, 6], [-3, 2, -5, 4], { lean: -1 }),
  behind: po("stand", [-2, 3, -3, 6], [-2, 3, -3, 6], { her: "behind" }),
  jump: po("tuck", [4, -1, 6, -7], [-3, 0, -6, -2], { her: "high", mouth: "l" }),
  up: po("stand", [4, -1, 6, -7], DOWN, { her: "high", mouth: "l" }),
  say: po("stand", [4, -1, 6, -7], [-2, 2, -4, 4], { her: "high", mouth: "o" }),
  hold: po("stand", [1, 4, 3, 5], DOWN, { her: "front" }),
  away: po("stand", HOLD, [-3, 2, -5, 1], { turn: true, her: "front" }),
  gone: po("stand", DOWN, [-3, 2, -5, 1], { turn: true }),
  back: po("stand", DOWN, DOWN, { head: [0, -1], mouth: "o" }),
  fold: po("stand", [4, 3, 1, 3], [-4, 3, -1, 3], { fold: true, head: [-1, -1], eye: "shut" }),
  laugh0: po("stand", [3, 2, 1, 1], [-3, 2, -4, 4], { eye: "shut", mouth: "l", dy: -1 }),
  laugh1: po("stand", [3, 2, 2, 3], [-3, 2, -4, 4], { eye: "shut", mouth: "l", head: [-1, -1], lean: -1 }),
  lookUp: po("stand", DOWN, DOWN, { head: [1, -1] }),
  hop: po("tuck", [3, 1, 5, -2], [-3, 1, -5, -2], { mouth: "l" }),
};
const K_POSES = {
  stand: po("stand", DOWN, DOWN),
  read: po("stand", [2, 3, 5, 0], [1, 3, 4, 2], { head: [1, 1], note: 1 }),
  look: po("stand", [2, 3, 5, 2], DOWN, { head: [1, -1], note: 1 }),
  pencil: po("stand", [2, 3, 5, 2], [-1, -3, 0, -6], { note: 1, pencil: "hand" }),
  size: po("stand", [4, -1, 8, -3], [4, 4, 9, 4], { pencil: "hand", head: [0, -1], mouth: "o" }),
  no0: po("stand", [3, 4, 6, 5], DOWN, { head: [-2, 0], turn: true, pencil: "ear" }),
  no1: po("stand", [3, 4, 6, 5], DOWN, { head: [2, 0], pencil: "ear" }),
  give: po("stand", [3, 2, 7, 2], DOWN, { note: 1, pencil: "ear" }),
  idle: po("stand", DOWN, DOWN, { pencil: "ear" }),
};
const M_NAMES = Object.keys(M_POSES), G_NAMES = Object.keys(G_POSES), K_NAMES = Object.keys(K_POSES);
const MF = Object.fromEntries(M_NAMES.map((n, i) => [n, i])), GF = Object.fromEntries(G_NAMES.map((n, i) => [n, i])), KF = Object.fromEntries(K_NAMES.map((n, i) => [n, i]));

// ---- the things, each drawn on the figure's own grid at its hand
const noteOn = (g, x, y, flipped) => {
  const [, H] = pen(g);
  H(x, x + 3, y, "P"); H(x, x + 3, y + 1, "P"); H(x, x + 3, y + 2, "a");
  if (flipped) { px(g, x, y, "p"); px(g, x + 1, y + 1, "p"); } else { px(g, x + 3, y, "a"); px(g, x + 2, y, "p"); px(g, x + 3, y + 1, "p"); }
};
// The paper herring, its middle at (x, y): flat, a forked tail, one crease; dir: the way its head points.
const fishOn = (g, x, y, dir = 1) => {
  const at = (i, j, ch) => px(g, x + i * dir, y + j, ch);
  for (let i = -2; i <= 3; i++) { at(i, -1, "F"); at(i, 0, "F"); at(i, 1, i > -1 ? "f" : "F"); }
  at(4, 0, "F"); at(-1, -2, "f"); at(0, -2, "f"); at(1, -2, "F");
  at(-3, 0, "f"); at(-4, -1, "f"); at(-4, 0, "f"); at(-4, 1, "f"); at(-5, -2, "f"); at(-5, 2, "f");
  at(2, -1, "k"); at(0, 0, "f"); at(-1, 1, "f");
};
// wind: 0 none; 1 2 streaming to the sprite's left, -1 -2 to its right (two beats of its swimming).
function herring(o, q, wind = 0) {
  const g = grid(o.W, o.H), S = spots(o, q), mode = q.her;
  if (!mode) return out(g);
  const stick = (x0, y0, x1, y1) => {
    if (!wind) { line(g, x0, y0, x1, y1, "q"); fishOn(g, x1, y1 - 2); return; }
    const t = wind > 0 ? -1 : 1, flap = Math.abs(wind) === 2 ? 1 : 0;
    line(g, x0, y0, x1, y1, "q");
    fishOn(g, x1 + t * 5, y1 + flap, -t);
    px(g, x1 + t, y1, "q");
  };
  if (mode === "high") stick(S.front[0], S.front[1], S.front[0] + 1, Math.max(4, S.front[1] - 5));
  else if (mode === "up") stick(S.front[0], S.front[1] + 1, S.front[0] + 2, Math.max(4, S.front[1] - 6));
  else if (mode === "front") stick(S.front[0], S.front[1] + 1, S.front[0] + 4, S.front[1] - 1);
  else if (mode === "shoulder" || mode === "shoulder2") {
    const x = mode === "shoulder" ? S.front[0] : S.sx + 3, y = mode === "shoulder" ? S.front[1] : S.sy + 5;
    stick(x, y, Math.max(6, S.sx - 7), S.sy - 1);
  } else if (mode === "behind") {
    stick(S.back[0], S.back[1], S.back[0] - 2, S.back[1] - 5);
    const body = figure(o, q);
    body.forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") g[y][x] = "."; }));
  }
  return out(g);
}
// (no ring of their own: these two are drawn on the figure's outlined grid,
// one cell more each side)
function noteLayer(o, q) {
  const g = grid(o.W + 2, o.H + 2), S = spots(o, q);
  // (both: held between his two hands, above them)
  if (q.note) noteOn(g, S.front[0] + (q.both ? -1 : 2), S.front[1] - (q.both ? 1 : 0), q.note === 2);
  return out(g);
}
const hatOn = (g, x, y, w) => { const [, H] = pen(g); H(x + 1, x + w - 2, y - 3, "H"); H(x + 1, x + w - 2, y - 2, "H"); H(x + 1, x + w - 2, y - 1, "h"); H(x - 2, x + w + 1, y, "H"); };
function hatPlace(q) {
  const S = spots(MAN, q);
  if (q.hat === "back") return [S.back[0] - 3, S.back[1] + 1];
  if (q.hat === "front") return [S.front[0] - 3, S.front[1] + 1];
  return [S.hx, S.hy - (q.hatLift ? 2 : 0)];
}
function hatLayer(q) {
  const g = grid(MAN.W, MAN.H), [x, y] = hatPlace(q);
  if (q.hat === "front") { const [, H] = pen(g); H(x - 1, x + 7, y - 1, "H"); H(x, x + 6, y - 1, "h"); H(x + 1, x + 5, y, "H"); H(x + 1, x + 5, y + 1, "H"); H(x + 2, x + 4, y + 2, "H"); }
  else hatOn(g, x, y, 7);
  return out(g);
}
function pencilLayer(q) {
  const g = grid(KEEPER.W + 2, KEEPER.H + 2), S = spots(KEEPER, q), [bx, by] = [S.back[0] + 1, S.back[1] + 1], [hx, hy] = [S.hx + 1, S.hy + 1];
  if (q.pencil === "hand") { line(g, bx + 1, by, bx + 1, by - 3, "Z"); px(g, bx + 1, by - 4, "k"); }
  else if (q.pencil === "ear") { // slanting up behind the ear
    const t = q.turn ? -1 : 1, x = q.turn ? hx + S.hw - 1 : hx;
    line(g, x + t * 2, hy + 3, x - t, hy, "Z"); px(g, x - t * 2, hy - 1, "k");
  }
  return out(g);
}
// Snow on the hat or the cap: an overlay on the outlined grid (one cell more each side).
function snowLayer(o, q) {
  const g = grid(o.W + 2, o.H + 2), [, H] = pen(g), S = spots(o, q);
  if (o.kind === "man") { if (!q.hat) { const [x, y] = hatPlace(q).map((v) => v + 1); H(x + 1, x + 5, y - 3, "n"); H(x + 1, x + 5, y - 2, "n"); H(x - 2, x - 1, y, "n"); H(x + 7, x + 8, y, "n"); } }
  else { H(S.hx + 2, S.hx + 4, S.hy - 1, "n"); H(S.hx + 2, S.hx + 4, S.hy, "u"); }
  H(S.sx - 1, S.sx, S.neck + 2, "n"); H(S.sx - 1, S.sx, S.neck + 3, "u");
  return out(g);
}

// The house: the shared front, taller and wider, with a window of our own on
// its far (left) side. state: shut, open (the doorway, lit).
const HOUSE_PAL = { X: "#8a3f32", x: "#a8513e", h: "#e4dcc8", H: "#c7bea8", B: "#8b9099", D: "#7a4a2a", G: "#9a6a44", t: "#9b9a94", v: "#bcd6ea", L: "#f4c765", l: "#fbe29a", I: "#4a3226", i: "#6e4c34" };
const tall = (rows) => {
  const wide = rows.map((r) => r.slice(0, 2) + r[2].repeat(12) + r.slice(2, 9) + r[9].repeat(4) + r.slice(9));
  return [...wide.slice(0, 10), ...Array(20).fill(wide[9]), ...wide.slice(10)];
};
function houseRows(open, snow, light) {
  const g = tall(houseFront(0)).map((r) => [...r]), [P, H, V] = pen(g);
  if (snow) { H(0, g[0].length - 1, 0, "n"); H(0, g[0].length - 1, 1, "n"); for (let x = 1; x < g[0].length; x += 4) P(x, 1, "x"); }
  // the window: a frame, warm or daylight glass, a cross, a lamp on the sill
  const glass = light === "day" ? "v" : "L";
  for (let y = 18; y <= 28; y++) H(3, 12, y, glass);
  H(2, 13, 17, "G"); H(2, 13, 29, "G"); V(2, 17, 29, "G"); V(13, 17, 29, "G"); V(8, 18, 28, "G"); H(3, 12, 22, "G");
  H(4, 6, 25, "Z"); H(5, 5, 26, "q"); H(5, 5, 27, "q"); H(4, 6, 28, "h"); H(4, 6, 24, "l");
  if (snow) H(2, 13, 16, "n");
  if (open) {
    for (let y = 4; y <= 37; y++) { H(17, 28, y, light === "day" ? "I" : "i"); }
    V(29, 4, 37, "D"); V(28, 4, 37, "D"); V(27, 5, 36, "G");
  }
  return g.map((r) => r.join(""));
}
const HOUSE_W = houseRows(false, false, "day")[0].length, DOOR_X = 2 * 23 + 2; // the door's middle, px from the house's left
// The shop: a wide window of jars and tools and a door, no sign. fog: the window a pale square.
function shopRows(snow, light, fog, open) {
  const g = grid(34, 41), [P, H, V] = pen(g);
  for (let y = 0; y < 5; y++) H(0, 33, y, y % 2 ? "x" : "X");
  for (let x = 0; x < 33; x += 4) { H(x, x + 1, 5, "X"); }
  for (let y = 6; y < 41; y++) H(1, 32, y, y >= 37 ? "B" : "h");
  if (snow) H(0, 33, 0, "n");
  const glass = fog ? "W" : light === "day" ? "v" : "L";
  for (let y = 17; y <= 33; y++) H(3, 19, y, glass);
  H(2, 20, 16, "G"); H(2, 20, 34, "G"); V(2, 16, 34, "G"); V(20, 16, 34, "G");
  if (!fog) {
    H(3, 19, 24, "q"); H(3, 19, 33, "q"); // two shelves
    for (const [x, c] of [[4, "R"], [8, "G"], [12, "f"], [16, "Z"]]) { H(x, x + 2, 20, "c"); for (let y = 21; y <= 23; y++) H(x, x + 2, y, c); P(x, 21, "w"); } // jars
    V(5, 26, 32, "q"); H(4, 6, 26, "V"); H(4, 6, 27, "V"); // a hammer
    H(8, 13, 28, "V"); H(9, 13, 29, "V"); H(10, 13, 30, "V"); H(14, 15, 28, "c"); H(14, 15, 29, "c"); // a saw
    V(17, 28, 32, "V"); H(16, 18, 26, "V"); P(16, 27, "V"); P(18, 27, "V"); // a wrench
  }
  H(22, 31, 11, "G"); V(22, 11, 38, "G"); V(31, 11, 38, "G");
  for (let y = 12; y <= 38; y++) H(23, 30, y, open ? "i" : "D");
  if (!open) { for (let y = 15; y <= 23; y++) H(25, 28, y, glass); P(24, 28, "y"); }
  H(21, 32, 39, "t"); H(21, 32, 40, "t");
  if (snow) H(2, 20, 15, "n");
  return out(g);
}
// Her footprints from the door to the wall's edge: dark, in pairs, on the
// snow that lies before the house.
const PRINTS = (() => {
  const g = grid(28, 5), [P, H] = pen(g);
  H(3, 24, 0, "n");
  H(1, 26, 1, "n"); H(0, 27, 2, "n"); H(0, 27, 3, "n"); H(1, 26, 4, "u");
  // sole and heel, one foot above the other in turn
  for (let x = 2, i = 0; x < 24; x += 5, i++) { const y = i % 2 ? 3 : 1; H(x, x + 1, y, "V"); P(x + 3, y, "V"); }
  return out(g);
})();
// The note on the ground: whole, half under the door, its corner.
const LYING = [["PPPP....", "pppp....", "PPPP...."], ["PP......", "pp......", "PP......"], ["........", "PPP.....", "PPPP...."]];
// (to the right and to the left)
const MARKS = [["...ww", "..w..", ".....", "wwww.", ".....", "..w..", "...ww"], ["ww...", "..w..", ".....", ".wwww", ".....", "..w..", "ww..."]];

const art = (frames, o) => ({ frames, pal: FA_PAL, ...o });
const VARIANTS = { "": {}, Wet: { wet: true }, Hot: { short: true }, Cold: { scarf: true }, WetCold: { wet: true, scarf: true } };
const sheetOf = (o, poses, v) => Object.values(poses).map((q) => figure(o, q, v));
const itemSheet = (poses, draw, o) => art(Object.values(poses).map(draw), o);
const ART = {
  ...Object.fromEntries(Object.entries(VARIANTS).map(([n, v]) => [`man${n}`, art(sheetOf(MAN, M_POSES, v))])),
  ...Object.fromEntries(Object.entries(VARIANTS).map(([n, v]) => [`girl${n}`, art(sheetOf(GIRL, G_POSES, v))])),
  keeper: art(sheetOf(KEEPER, K_POSES, {})),
  manNote: itemSheet(M_POSES, (q) => noteLayer(MAN, q), { ring: false }),
  girlNote: itemSheet(G_POSES, (q) => noteLayer(GIRL, q), { ring: false }),
  keeperNote: itemSheet(K_POSES, (q) => noteLayer(KEEPER, q), { ring: false }),
  hat: itemSheet(M_POSES, hatLayer),
  pencil: itemSheet(K_POSES, pencilLayer, { ring: false }),
  ...Object.fromEntries([["", 0], ["L1", 1], ["L2", 2], ["R1", -1], ["R2", -2]].flatMap(([n, w]) => [
    [`manFish${n}`, itemSheet(M_POSES, (q) => herring(MAN, q, w))], [`girlFish${n}`, itemSheet(G_POSES, (q) => herring(GIRL, q, w))],
  ])),
  manSnow: art(Object.values(M_POSES).map((q) => snowLayer(MAN, q)), { ring: false }),
  girlSnow: art(Object.values(G_POSES).map((q) => snowLayer(GIRL, q)), { ring: false }),
  ...Object.fromEntries(["day", "dusk"].flatMap((l) => [false, true].map((s) => [`house-${l}-${s ? "snow" : "dry"}`, art([houseRows(false, s, l), houseRows(true, s, l)], { pal: { ...FA_PAL, ...HOUSE_PAL }, ring: false })]))),
  ...Object.fromEntries(["day", "dusk"].flatMap((l) => ["dry", "snow", "fog"].map((k) => [`shop-${l}-${k}`, art([shopRows(k === "snow", l, k === "fog", false), shopRows(k === "snow", l, k === "fog", true)], { pal: { ...FA_PAL, ...HOUSE_PAL }, ring: false })]))),
  prints: art([PRINTS], { ring: false }),
  lying: art(LYING),
  marks: art(MARKS),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
const SCENES = [["plot"], ["plot"], ["errand"], ["swap", "errand"], ["friends"], ["friends"]];
const sceneOf = (ctx) => SCENES[cell(ctx)];
function planOf(ctx) {
  const f = ctx.family, hot = Number.isFinite(ctx.temperature) ? ctx.temperature >= 25 : ctx.band === "hot";
  const wet = (f === "rain" || f === "storm") && !hot, cold = ctx.band === "freezing";
  return {
    scenes: sceneOf(ctx), hot, wet, cold,
    storm: f === "storm", wind: windOf(ctx) === 2, snow: f === "snow", fog: f === "fog",
    coat: wet ? (cold ? "WetCold" : "Wet") : hot ? "Hot" : cold ? "Cold" : "",
    light: ctx.phase === "dusk" || ctx.phase === "night" ? "dusk" : "day",
  };
}
// Which cards (pure): cards as { width, room, left, top }, in order of
// preference; cost(card, "house" | "shop", d) says how much a front would
// cover there (d: the way from the house to the shop).
// → { mode: "two" | "one" | "house" | "bottom", house, shop }
const toShop = (h, s) => Math.sign(s.left + s.width / 2 - h.left - h.width / 2) || 1;
function stageOf(cards, cost = () => 0) {
  const roomy = cards.filter((c) => c.room >= 80);
  const houses = roomy.filter((c) => c.width >= 200);
  let best = null;
  for (const h of houses) for (const s of roomy) {
    if (s === h || s.width < 150) continue;
    const d = toShop(h, s), sum = cost(h, "house", d) + cost(s, "shop", d) + Math.abs(h.top - s.top);
    if (!best || sum < best.sum) best = { sum, mode: "two", house: h, shop: s };
  }
  if (best) return { mode: best.mode, house: best.house, shop: best.shop };
  const one = houses.find((c) => c.width >= 360);
  if (one) return { mode: "one", house: one, shop: one };
  if (houses.length) return { mode: "house", house: houses[0], shop: null };
  return { mode: "bottom", house: null, shop: null };
}

// ---- the decorations
const HOUSE_DECOR = "fa-house", SHOP_DECOR = "fa-shop";
const SHOP_W = 36 * 2;
function frontOf(run, id, card, left, sheet, data) {
  const d = run.decorate({
    id, zone: "top", h: 88, inset: 0, sink: 2,
    data: { el: card.el, left, open: 0, prints: 0, ...data },
    pick: onCardEl(card.el),
    draw: (box) => {
      const s = box.data, S = sprites(), sp = S[sheet()], c = box.card;
      const x = Math.max(box.x, Math.min(box.x + box.w - sp.w, Math.round(c.left + s.left))), l = x - box.x, up = sp.h - (box.y + box.h - c.top);
      if (up > 0) box.held = [{ l: x, r: x + sp.w, t: c.top - up, b: c.top, k: HELD_K }];
      let html = s.lamp ? steadyGlowHtml(34, l + (s.flip ? sp.w - 16 : 16), box.h - sp.h + 46, { opacity: 0.8 }) : "";
      html += frameHtml(sp, s.open, l, box.h - sp.h, { foot: true, attrs: `data-spot data-open="${s.open}"`, flip: s.flip });
      if (s.prints) html += imgHtml(S.prints, l + (s.flip ? sp.w - 56 : -2), box.h - S.prints.h, { attrs: 'data-fa="prints"' });
      box.el.innerHTML = html;
    },
    grow: (box) => fadeIn(box, 500), leave: fadeOut,
  });
  return d;
}

// ---- the figures
const WHO = { girl: { name: "girl" } };
function person(X, C, who, o = {}) {
  const { S, P, run } = X, man = who === "man", girl = who === "girl";
  const sheet = who === "keeper" ? S.keeper : S[who + P.coat];
  const a = C.actor(sheet, (WHO[who] || { name: who }).name, { speed: o.speed || (girl ? 60 : 55), cycle: man ? 640 : 440, dress: (el) => {
    if (who === "keeper") { run.wear(el, S.pencil, null, null, "pencil"); return; }
    LOOKS.dress(run, el, X.look, { umbrella: null, sweat: false, mouth: man ? [12, 24] : [9, 22] });
    if (man && o.hat !== false) run.wear(el, S.hat, null, null, "hat");
    // (his only once the hat is on: see give)
    if (P.snow && !(man && o.hat === false)) run.wear(el, S[who + "Snow"], null, null, "snowcap");
  } });
  a.who = who;
  if (P.storm && who !== "keeper") a.el.dataset.sfReach = "8";
  return a;
}
const wearing = (a, look) => a.el.querySelector(`[data-look="${look}"]:not([data-sf-leaving])`);
function give(X, C, a, thing) {
  if (wearing(a, thing)) return;
  const name = thing === "hat" ? "hat" : a.who + (thing === "note" ? "Note" : "Fish");
  C.wear(a, X.S[name], thing);
  if (thing === "hat" && X.P.snow) C.wear(a, X.S.manSnow, "snowcap");
  if (thing === "fish" && X.P.wind) swim(X, a);
}
const take = (a, look) => propDrop(a, look);
// In a wind the herring swims on its stick, its tail downwind whichever way it is held.
function swim(X, a) {
  let k = 0;
  follow(X.run, a.el, () => {
    const img = wearing(a, "fish");
    if (img) img.src = X.S[`${a.who}Fish${a.d > 0 ? "L" : "R"}${(k++ % 2) + 1}`].url;
  }, 260);
}
const POSES = { man: MF, girl: GF, keeper: KF };
const pose = (X, a, name, d = a.d) => X.C.pose(a, POSES[a.who][name], d);
const wait = (X, ms) => $(X.C.wait(ms));
const fade = (X, a, from, to, ms = 500) => $(X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: from }, { ...X.C.at(a, a.x, a.y), opacity: to }], ms));
async function enter(X, a, x, y, d, name = "stand", ms = 500) {
  X.C.place(a, x, y, d);
  pose(X, a, name, d);
  a.el.style.opacity = "0";
  return fade(X, a, 0, 1, ms);
}
// Walk in a gait of two or four frames (names), then stand in `end`.
async function go(X, a, x, names, o = {}) {
  const { C } = X, d = Math.sign(x - a.x) || a.d, ms = (Math.abs(x - a.x) / (o.speed || a.speed)) * 1000;
  if (ms > 30) {
    a.n = names.length;
    a.carry = null;
    const first = POSES[a.who][names[0]];
    C.pose(a, names.length > 1 ? { from: first, n: names.length, ms: o.cycle || a.cycle } : first, d);
    const x0 = a.x;
    if (o.cap && o.leg && o.leg.c) footsteps(X.run, o.leg.c, x0, x, ms, a.cycle / 2, d, () => C.halted);
    a.x = x;
    await $(C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], ms));
  }
  pose(X, a, o.end || "stand", d);
  return true;
}
const WALK = ["walk0", "walk1", "walk2", "walk3"];
const manWalk = (X) => (X.P.wind ? ["wind0", "wind1"] : ["read0", "read1"]);
const lean = (X, a, deg) => { a.el.sq.style.transformOrigin = "50% 100%"; a.el.sq.style.transform = deg ? `rotate(${deg}deg)` : ""; };
// A hop of h px on the spot (or to x), ms long.
async function hop(X, a, x, h, ms, up, down) {
  pose(X, a, up);
  await $(X.C.jump(a, x, a.y, h, POSES[a.who][up], ms));
  pose(X, a, down);
  return true;
}
// at: the mouth, [px ahead of the figure's middle, px under its top]
function say(X, a, at) {
  for (let i = 0; i < 2; i++) rise(X.run, a.el, X.S.marks, a.w / 2 + a.d * (at[0] + i * 4), at[1] + 7, { up: 3, ms: 800, dx: a.d * 5, delay: i * 200, frame: a.d > 0 ? 0 : 1 });
}
// The girl, half behind the wall's edge at x (her side towards the house clipped); out: all of her.
function hide(X, a, edge, d, on = true) {
  const w = a.w, cut = Math.max(0, Math.round(d > 0 ? a.x + w / 2 - edge : edge - (a.x - w / 2)));
  const to = on ? (d > 0 ? `inset(-20px ${cut}px -4px -20px)` : `inset(-20px -20px -4px ${cut}px)`) : "inset(-20px -20px -4px -20px)";
  const from = a.el.style.clipPath || "inset(-20px -20px -4px -20px)";
  a.el.style.clipPath = to;
  X.run.fx(a.el, [{ clipPath: from }, { clipPath: to }], { duration: 250 });
}
// Two cards side by side at one height: he steps straight over the gap.
const beside = (a, b) => Math.abs(a.top - b.top) <= 2 && Math.max(a.l, b.l) - Math.min(a.r, b.r) <= 40;
// Where a card is left for the other and come to from it, px inside: the
// house's card at its end towards the shop, the shop's card at its other end.
const endOf = (st, leg, px) => ((leg === st.houseLeg ? st.d : -st.d) > 0 ? leg.c.r - px : leg.c.l + px);
// To another card. Not beside this one: to the end of this card, fading there,
// and in again at the other card's end, then on. o: end (the pose standing),
// cycle, out and in (px inside the two ends).
async function cross(X, a, from, to, x, gait, o = {}) {
  const walk = (leg, tx, end) => go(X, a, tx, gait, { leg, cap: true, speed: speedFor(a, tx - a.x), end, cycle: o.cycle });
  if (from.c !== to.c && !beside(from.c, to.c)) {
    await walk(from, endOf(X.st, from, o.out || 32), o.end);
    await fade(X, a, 1, 0);
    await wait(X, 300);
    let at = endOf(X.st, to, o.in || 32);
    const d = Math.sign(x - at) || a.d;
    if (Math.abs(x - endOf(X.st, to, 0)) < (o.in || 32)) at = x;
    await enter(X, a, at, to.y, d, o.end || "stand");
  } else if (from.c !== to.c) a.y = to.y;
  return walk(to, x, o.end);
}
// A long way is walked faster: never more than 8 s.
const speedFor = (a, dist) => Math.max(a.speed, Math.abs(dist) / 8);

// ---- the stage: where everything is
function setUp(X) {
  const { run, P } = X, keep = run.fa || (run.fa = { k: 0, house: null, shop: null, el: null });
  const cards = DECOR.forPass(run.owner);
  const stored = keep.st && cards.find((c) => c.el === keep.st.house) ? keep.st : null;
  const sorted = blankFirst(upperCards(cards, 150, 0.95), { w: 80, up: 82 });
  const HW = HOUSE_W * 2;
  let S = stageOf(sorted, (c, what, d) => {
    const w = what === "house" ? HW : 130;
    const x = what === "house" ? (d > 0 ? c.left + 34 : c.left + c.width - 34 - HW) : d > 0 ? c.left + c.width - w - 6 : c.left + 6;
    return inkCost(c, x, w, 80);
  });
  if (stored) {
    const house = cards.find((c) => c.el === stored.house), shop = stored.shop && cards.find((c) => c.el === stored.shop);
    if (!stored.shop || shop) S = { mode: stored.mode, house, shop };
  }
  if (S.mode === "bottom") return { mode: "bottom", d: 1, y: innerHeight - 2 };
  keep.st = { mode: S.mode, house: S.house.el, shop: S.shop && S.shop.el };
  const h = S.house, s = S.shop, two = S.mode === "two";
  const d = two ? toShop(h, s) : 1; // towards the shop
  const left = d > 0 ? 34 : h.width - 34 - HW;
  const st = { mode: S.mode, d, y: h.top - (h.cap ? 2 : 0), house: h, shop: s };
  st.houseLeg = cardLeg(h, d, 10);
  st.hx = h.left + left; // the house's left
  st.door = st.hx + (d > 0 ? DOOR_X : HW - DOOR_X);
  st.edge = d > 0 ? st.hx : st.hx + HW; // the wall's far edge, where she hides
  st.farEnd = d > 0 ? h.l + 12 : h.r - 12;
  st.nearEnd = d > 0 ? h.r - 12 : h.l + 12;
  if (!keep.house || keep.house.dead || keep.house.data.el !== h.el) {
    keep.house = frontOf(run, HOUSE_DECOR, h, left, () => `house-${X.run.fa.light}-${X.run.fa.snow ? "snow" : "dry"}`, { flip: d < 0 });
  }
  st.houseD = keep.house;
  if (s) {
    const sleft = d > 0 ? s.width - SHOP_W - 6 : 6;
    st.shopLeg = cardLeg(s, d, 10);
    st.sx = s.left + sleft;
    st.keeper = st.sx + (d > 0 ? 6 : SHOP_W - 6);
    st.sy = s.top - (s.cap ? 2 : 0);
    if (!keep.shop || keep.shop.dead || keep.shop.data.el !== s.el) {
      keep.shop = frontOf(run, SHOP_DECOR, s, sleft, () => `shop-${X.run.fa.light}-${X.run.fa.fog ? "fog" : X.run.fa.snow ? "snow" : "dry"}`, { flip: d < 0 });
    }
    st.shopD = keep.shop;
  }
  setHouse(st, { open: 0, prints: 0, lamp: P.light !== "day" });
  return st;
}
function setHouse(st, o) {
  const d = st.houseD;
  if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); }
}

// ---- the scenes
// Dawn: she tiptoes up with the note and pushes it under the door; the draught
// pushes it back; in again, her foot against the gap; to the wall's edge.
async function plot(X) {
  const { C, S, st, P } = X, onCard = st.mode !== "bottom", y = st.y, d = st.d;
  const door = onCard ? st.door : innerWidth * 0.55, start = onCard ? st.nearEnd : innerWidth + 20;
  const girl = person(X, C, "girl");
  give(X, C, girl, "note");
  await enter(X, girl, onCard ? start : innerWidth * 0.85, y, -d, "note");
  await go(X, girl, door + d * 20, ["tip0", "tip1"], { speed: speedFor({ speed: 30 }, start - door), cycle: 700, end: "note", leg: st.houseLeg, cap: true });
  await wait(X, 500);
  pose(X, girl, "push", -d);
  await wait(X, 800);
  // the note leaves her hand for the threshold and goes under the door
  const lie = C.actor(S.lying, "note");
  const gap = door + d * 4;
  lie.el.style.opacity = "0";
  C.place(lie, gap + d * 3, y, d);
  C.pose(lie, 0, d);
  take(girl, "note");
  await fade(X, lie, 0, 1, 200);
  const slide = async (x, f, ms) => {
    await $(C.move(lie.el, [C.at(lie, lie.x, y), C.at(lie, x, y)], ms));
    lie.x = x;
    C.pose(lie, f, d);
  };
  await slide(gap - d * 2, 1, 700);
  await wait(X, 300);
  C.pose(lie, 2, d);
  pose(X, girl, "stand", -d);
  await wait(X, 900);
  C.pose(lie, 1, d);
  await wait(X, 200);
  C.pose(lie, 0, d);
  await slide(gap + d * 3, 0, 250); // out again: the draught
  pose(X, girl, "back", -d);
  await wait(X, 900);
  pose(X, girl, "push", -d);
  await wait(X, 600);
  await slide(gap + d * 2, 1, 600);
  C.pose(lie, 2, d);
  // her foot against the gap until it stays
  pose(X, girl, "foot", -d);
  girl.el.parentNode.appendChild(girl.el);
  await wait(X, 2600);
  await fade(X, lie, 1, 0, 400);
  pose(X, girl, "stand", -d);
  await wait(X, 500);
  if (P.snow && onCard) X.run.later(1600, () => setHouse(st, { prints: 1 }));
  const edge = onCard ? st.edge : door - d * 70;
  await go(X, girl, edge - d * 2, ["toe0", "toe1"], { speed: 30, cycle: 700, leg: st.houseLeg, cap: true });
  if (onCard) { pose(X, girl, "stand", d); hide(X, girl, st.edge, d); }
  await wait(X, 2200);
  await fade(X, girl, 1, 0, 600);
}

// The neighbour reads, nods, turns it over, puts on his hat.
async function reading(X, man) {
  const { st } = X;
  pose(X, man, "read");
  await wait(X, 800);
  pose(X, man, "nod"); await wait(X, 450); pose(X, man, "read"); await wait(X, 500);
  pose(X, man, "turned"); await wait(X, 800);
  pose(X, man, "nod"); await wait(X, 450); pose(X, man, "read"); await wait(X, 500);
  pose(X, man, "takeHat"); give(X, X.C, man, "hat"); take(man, "note");
  await wait(X, 600);
  pose(X, man, "hatOn");
  await wait(X, 500);
  pose(X, man, "stand");
  give(X, X.C, man, "note");
  if (st.houseD) setHouse(st, { open: 0 });
  await wait(X, 400);
}
async function fanning(X, a, ms) {
  for (let t = 0; t < ms; t += 250) { pose(X, a, t % 500 ? "fan1" : "fan0"); await wait(X, 250); }
}
// The shop: he shows the note; she reads it, looks at him, takes her pencil,
// shows a size; he shows a bigger one; she shakes her head.
async function atShop(X, man, keeper) {
  const { C, P } = X, d = man.d;
  pose(X, man, "show", d);
  await wait(X, 900);
  pose(X, keeper, "read");
  give(X, C, keeper, "note"); take(man, "note");
  pose(X, man, "stand");
  await wait(X, 1000);
  pose(X, keeper, "look"); await wait(X, 800);
  pose(X, keeper, "pencil"); await wait(X, 600);
  take(keeper, "note");
  pose(X, keeper, "size"); await wait(X, 1500);
  pose(X, man, "bigger"); await wait(X, 1500);
  pose(X, keeper, "idle"); await wait(X, 300);
  for (let i = 0; i < 4; i++) { pose(X, keeper, i % 2 ? "no1" : "no0"); await wait(X, 450); }
  pose(X, man, "stand");
  give(X, C, keeper, "note");
  pose(X, keeper, "give"); await wait(X, 600);
  give(X, C, man, "note"); pose(X, man, "show"); take(keeper, "note");
  pose(X, keeper, "idle");
  await wait(X, 600);
  if (P.hot) await fanning(X, man, 1800);
}
// Empty hands; a look into the hat; she jumps out with the herring and says the
// rhyme; he looks, and laughs from the shoulders down.
async function emptyHanded(X, man, girl, hideAt) {
  const { C, S, P, st, run } = X, d = st.d;
  pose(X, man, "pocket", -d);
  await wait(X, 600);
  take(man, "note");
  await wait(X, 300);
  if (P.hot) { give(X, C, man, "note"); await fanning(X, man, 1500); take(man, "note"); }
  pose(X, man, "empty", -d);
  await wait(X, 2000);
  pose(X, man, "peek", -d);
  await wait(X, 1400);
  pose(X, man, "hatOn", -d);
  await wait(X, 500);
  pose(X, man, "empty", -d);
  await wait(X, 900);
  // out she comes
  const spot = man.x - d * 36;
  give(X, C, girl, "fish");
  if (P.fog) {
    const body = girl.el.querySelector("img.st");
    girl.el.style.opacity = "1";
    run.fx(body, [{ opacity: 0.25 }, { opacity: 1 }], { duration: 1400 });
  }
  hide(X, girl, hideAt, d, false);
  await hop(X, girl, spot, 24, 700, "jump", "up");
  await wait(X, 200);
  await hop(X, girl, spot, 16, 600, "jump", "say");
  for (let i = 0; i < 5; i++) { pose(X, girl, i % 2 ? "up" : "say"); if (i % 2 === 0) say(X, girl, [16, 40]); await wait(X, 420); }
  pose(X, girl, "up");
  // he looks at her, at the note, at the herring
  pose(X, man, "look", -d); await wait(X, 900);
  give(X, C, man, "note"); pose(X, man, "read", -d); await wait(X, 900);
  pose(X, man, "stand", -d); take(man, "note"); await wait(X, 700);
  for (let i = 0; i < 6; i++) { pose(X, man, i % 2 ? "stand" : "shoulders", -d); await wait(X, 190); }
  for (let i = 0; i < 6; i++) { pose(X, man, i % 2 ? "shoulders" : "stache", -d); await wait(X, 190); }
  say(X, man, [18, 22]);
  for (let i = 0; i < 10; i++) {
    pose(X, man, i % 2 ? "shoulders" : "laugh", -d);
    pose(X, girl, i % 2 ? "up" : "say");
    await wait(X, 220);
  }
}
async function errand(X) {
  const { C, P, st, run } = X, d = st.d;
  if (st.mode === "bottom") return errandBelow(X);
  const y = st.y, man = person(X, C, "man", { hat: false }), girl = person(X, C, "girl");
  const home = st.door + d * 4;
  // she is at the wall's edge before the door opens
  if (P.snow) setHouse(st, { prints: 1 });
  const hideAt = st.edge, gx = st.edge - d * 2;
  await enter(X, girl, st.farEnd, y, d);
  await go(X, girl, gx, WALK, { leg: st.houseLeg, cap: true });
  hide(X, girl, hideAt, d);
  await wait(X, 300);
  setHouse(st, { open: 1 });
  give(X, C, man, "note");
  await wait(X, 250);
  await enter(X, man, home, y, d, "read", 600);
  await reading(X, man);
  const gait = manWalk(X), held = P.wind ? "wind0" : "read";
  if (P.storm) lean(X, man, d * 10);
  if (st.mode === "house") {
    await go(X, man, st.nearEnd, gait, { leg: st.houseLeg, cap: true, speed: speedFor(man, st.nearEnd - man.x), end: held });
    lean(X, man, 0);
    await fade(X, man, 1, 0);
    await wait(X, 3500);
    await enter(X, man, st.nearEnd, y, -d, held);
  } else {
    const keeper = person(X, C, "keeper");
    await enter(X, keeper, st.keeper, st.sy, -d, "idle");
    await cross(X, man, st.houseLeg, st.shopLeg, st.keeper - d * 38, gait, { end: held });
    lean(X, man, 0);
    pose(X, man, "show", d);
    await atShop(X, man, keeper);
    fade(X, keeper, 1, 0, 900).catch(() => {});
  }
  if (P.storm) lean(X, man, -d * 10);
  man.speed = P.storm ? 95 : 55;
  const back = st.door + d * 8;
  if (st.mode === "house") await go(X, man, back, gait, { leg: st.houseLeg, cap: true, speed: speedFor(man, back - man.x), end: held });
  else await cross(X, man, st.shopLeg, st.houseLeg, back, gait, { end: held });
  lean(X, man, 0);
  await emptyHanded(X, man, girl, hideAt);
  // she skips off, he goes in
  pose(X, man, "stand", d);
  setHouse(st, { open: 1 });
  await wait(X, 300);
  await Promise.all([
    (async () => { await go(X, man, st.door + d * 4, WALK, { speed: 30 }); await fade(X, man, 1, 0, 600); setHouse(st, { open: 0, prints: 0 }); })(),
    (async () => { await go(X, girl, st.farEnd, ["walk0", "hop", "walk2", "hop"], { end: "hold", cycle: 600 }); await fade(X, girl, 1, 0); })(),
  ]);
}
// No card for it: along the bottom, reading; the empty hands; she runs in.
async function errandBelow(X) {
  const { C } = X, y = X.st.y, w = innerWidth;
  const man = person(X, C, "man"), girl = person(X, C, "girl");
  give(X, C, man, "note");
  C.place(man, -30, y, 1);
  await go(X, man, w * 0.62, manWalk(X), { speed: speedFor(man, w * 0.62), end: "read" });
  await wait(X, 1500);
  pose(X, man, "pocket", 1); await wait(X, 500); take(man, "note");
  pose(X, man, "empty", -1);
  await wait(X, 2200);
  C.place(girl, -30, y, 1);
  give(X, C, girl, "fish");
  await go(X, girl, man.x - 40, ["walk0", "walk1", "walk2", "walk3"], { speed: speedFor({ speed: 120 }, man.x), end: "up" });
  await hop(X, girl, girl.x, 20, 700, "jump", "say");
  say(X, girl, [16, 40]);
  await wait(X, 800);
  await hop(X, girl, girl.x, 14, 600, "jump", "up");
  for (let i = 0; i < 12; i++) { pose(X, man, i % 2 ? "shoulders" : "laugh", -1); pose(X, girl, i % 2 ? "up" : "say"); await wait(X, 220); }
  pose(X, man, "stand", -1);
  await Promise.all([fade(X, man, 1, 0, 800), fade(X, girl, 1, 0, 800)]);
}
// Afternoon: he points past her, she turns, he has the herring and hops once.
async function swap(X) {
  const { C, P, st } = X, onCard = st.mode !== "bottom", d = st.d, y = st.y;
  const home = onCard ? st.door + d * 4 : innerWidth * 0.6, gx = onCard ? st.door - d * 38 : home - 44;
  const girl = person(X, C, "girl"), man = person(X, C, "man");
  give(X, C, girl, "fish");
  if (onCard) {
    await enter(X, girl, st.farEnd, y, d, "hold");
    await go(X, girl, gx, WALK, { leg: st.houseLeg, cap: true, end: "hold" });
  } else await enter(X, girl, gx, y, 1, "hold");
  await wait(X, 1500);
  if (onCard) setHouse(st, { open: 1 });
  await enter(X, man, home, y, -d, "stand", 600);
  await wait(X, 700);
  if (onCard) setHouse(st, { open: 0 });
  // he points far past her, his mouth wide open
  pose(X, man, "point", -d);
  pose(X, girl, "hold", d);
  await wait(X, 1600);
  pose(X, girl, "away", d); // she looks: nothing
  await wait(X, 1500);
  await go(X, man, girl.x + d * 24, WALK, { speed: 40, end: "grab" });
  await wait(X, 500);
  pose(X, man, "grabbed");
  give(X, C, man, "fish");
  take(girl, "fish");
  await wait(X, 500);
  pose(X, man, "flag", -d);
  pose(X, girl, "gone", d);
  await go(X, man, gx + d * 42, ["sh0", "shStand", "sh1", "shStand"], { speed: 45, end: "flag" });
  man.d = -d;
  pose(X, man, "flag", -d);
  await wait(X, 800);
  pose(X, girl, "back", d);
  await wait(X, 800);
  await hop(X, man, man.x, 7, 800, "hop", "flag");
  X.C.land(man, null);
  await wait(X, 1400);
  pose(X, girl, "fold", d);
  await wait(X, 2400);
  for (let i = 0; i < 16; i++) { pose(X, girl, i % 2 ? "laugh1" : "laugh0", d); pose(X, man, i > 7 && i % 2 ? "shake" : "flag", -d); await wait(X, 230); }
  pose(X, man, "shStand", -d);
  await wait(X, 800);
  await Promise.all([fade(X, man, 1, 0, 800), fade(X, girl, 1, 0, 800)]);
}
// Dusk: side by side over the cards, a whisper, a new note out of his hat, and off on tiptoe.
async function friends(X) {
  const { C, P, st } = X, onCard = st.mode !== "bottom", d = st.d, y = st.y;
  const man = person(X, C, "man"), girl = person(X, C, "girl");
  give(X, C, man, "fish");
  const x0 = onCard ? st.farEnd : -20, mid = onCard ? st.door + d * 26 : innerWidth * 0.4;
  await enter(X, man, x0 + d * 4, y, d, "shStand");
  await enter(X, girl, x0 + d * 40, y, d, "stand", 300);
  const sp = speedFor({ speed: 34 }, mid - x0);
  await Promise.all([
    go(X, man, mid - d * 18, ["sh0", "shStand", "sh1", "shStand"], { speed: sp, end: "shStand", leg: st.houseLeg, cap: true }),
    go(X, girl, mid + d * 18, WALK, { speed: sp, leg: st.houseLeg, cap: true }),
  ]);
  await wait(X, 800);
  pose(X, girl, "lookUp", -d);
  pose(X, man, "lean", d);
  await wait(X, 800);
  for (let i = 0; i < 8; i++) { pose(X, man, i % 3 === 2 ? "lean" : "whisper", d); await wait(X, 350); }
  pose(X, girl, "laugh0", -d);
  await wait(X, 500);
  pose(X, man, "hatOut", d);
  await wait(X, 900);
  pose(X, man, "noteOut", d);
  give(X, C, man, "note");
  await wait(X, 1500);
  pose(X, man, "noteUp", d);
  pose(X, girl, "lookUp", -d);
  await wait(X, 1400);
  // the new note goes into her hand
  pose(X, girl, "note", -d);
  await wait(X, 300);
  give(X, C, girl, "note"); take(man, "note");
  await wait(X, 700);
  pose(X, man, "shStand", d);
  await wait(X, 400);
  // off on tiptoe to the shop's side
  const two = onCard && st.mode === "two", end = onCard ? (two ? st.keeper - d * 16 : st.nearEnd) : innerWidth + 30;
  // (on two cards apart: she ahead of him, at both ends)
  const tip = (who, x, names) => {
    const end = who === man ? "shStand" : "note", cycle = who === man ? 900 : 600;
    if (two) return cross(X, who, st.houseLeg, st.shopLeg, x, names, { end, cycle, out: who === man ? 80 : 32, in: who === man ? 32 : 80 });
    return go(X, who, x, names, { speed: who.speed, cycle, end });
  };
  man.speed = girl.speed = two ? 40 : Math.max(40, Math.abs(end - girl.x) / 7);
  await Promise.all([
    tip(girl, end, ["tip0", "tip1"]),
    C.wait(200).then((ok) => ok && tip(man, end - d * 52, ["tip0", "tip1"])),
  ]);
  await Promise.all([fade(X, man, 1, 0, 700), fade(X, girl, 1, 0, 700)]);
}
const PLAYS = { plot, errand, swap, friends };

async function play(run, ctx) {
  const S = sprites();
  if (!(await run.settle(800))) return;
  const P = planOf(ctx), X = { run, ctx, P, S, look: LOOKS.of(ctx) };
  const keep = run.fa || (run.fa = { k: 0, house: null, shop: null });
  Object.assign(keep, { light: P.light, snow: P.snow, fog: P.fog });
  const scene = P.scenes[keep.k++ % P.scenes.length];
  X.st = setUp(X);
  const L = X.st.mode === "bottom" ? edgeLeg(1, 40) : X.st.houseLeg;
  await castPass(run, { legs: X.st.mode === "bottom" ? null : [L], speed: 55 }, async (C) => {
    X.C = C;
    if (X.st.mode !== "bottom" && !(await C.wait(400))) return;
    await PLAYS[scene](X);
  });
  if (!run.dead) setHouse(X.st, { open: 0, prints: 0 });
  return run.sleep(1500);
}

defineSeason({
  id: "forsta-april-se",
  name: "Första april",
  since: "0.3.7",
  aka: ["Aprilskämt"],
  cultures: ["sweden"],
  region: "nationwide",
  date: DATE.fixed(4, 1),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the girl", select: '[data-sf-actor="girl"]' },
    decor: { name: "the neighbour's house", id: "fa-house", min: 1 },
  },
  internals: { ART, sprites, sceneOf, planOf, stageOf, beside, endOf, MF, GF, KF, M_POSES, G_POSES, K_POSES, MAN, GIRL, KEEPER, HOUSE_W, DOOR_X },
});

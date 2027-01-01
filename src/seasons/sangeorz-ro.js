// sangeorz-ro: Sângeorz, 23 April (the man of the house puts green willow branches at the gateposts, the door, the windows and the stable; two young people play at touching each other with a nettle stalk; nobody should sleep by day)
//
// The time of day chooses the scene: the night's household (still), the willow
// cut at dawn, the gate and then the house in the morning, the nettles and the
// dozing grandmother in turn, the stable at dusk. What is dressed follows the
// part of the day and, in the morning, the date's record. The household spreads
// over cards of 200 px or more (gate, house, stable); a scene without its card
// gives its turn to a walk along the bottom of the screen. The saint is named
// and never drawn. No umbrellas: caps, hoods and a turned-up collar.

// ---- art
const SG_PAL = {
  ...PAL,
  K: "#2f2a30", p: "#46414f", c: "#6a5a48", h: "#6b4426", H: "#b9b4ac", M: "#a0413a", E: "#231a18",
  R: "#a82c28", G: "#3f9a4a", g: "#2c6e36", V: "#8a6a9a", W: "#6b5078", q: "#4a4456", z: "#8a3f5c", Z: "#662c44",
  L: "#3c7d2c", f: "#6db544", T: "#7a5a30", i: "#7d93ad", I: "#b9cbe0", S: "#9aa2ac", Y: "#c99a2a",
  X: "#efe2c4", J: "#b25a40", j: "#86402c", Q: "#2a1f1a", P: "#e4a79a", C: "#9a5a30", D: "#6f3f20", m: "#9cc3e6", B: "#b57a55",
};
const dim = (hex) => {
  const n = (i) => parseInt(hex.slice(i, i + 2), 16);
  const v = (c, k) => Math.round(c * k).toString(16).padStart(2, "0");
  return `#${v(n(1), 0.42)}${v(n(3), 0.45)}${v(n(5), 0.62)}`;
};
const NIGHT_PAL = Object.fromEntries(Object.entries(SG_PAL).map(([k, v]) => [k, /^#([0-9a-f]{6})$/i.test(v) ? dim(v) : v]));

const rect = (g, x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };
const limb = (g, pts, ch) => {
  for (let i = 0; i + 1 < pts.length; i++) {
    const [[x0, y0], [x1, y1]] = [pts[i], pts[i + 1]];
    line(g, x0, y0, x1, y1, ch); line(g, x0 + 1, y0, x1 + 1, y1, ch);
  }
};

// ---- the people: one body in four sets of clothes, 18 × 28, facing right, the ground on the last row
const FW = 18, FH = 28;
const LOOK = {
  man: { top: "w", sleeve: "w", shade: "I", hair: "h", legs: "p", skirt: null },
  girl: { top: "r", sleeve: "R", hair: "h", legs: "s", skirt: "u", hood: "R" },
  lad: { top: "G", sleeve: "g", hair: "a", legs: "b", skirt: null, hood: "g" },
  granny: { top: "V", sleeve: "W", hair: "H", legs: "p", skirt: "q", hood: "W" },
};
function legs(g, who, type) {
  const L = LOOK[who], ch = L.legs;
  if (type === "sit") {
    rect(g, 7, 21, 13, 22, L.skirt || ch); rect(g, 12, 22, 13, 26, L.skirt ? L.skirt : ch); rect(g, 12, 25, 13, 26, ch);
    hl(g, 12, 15, 27, "k");
    return;
  }
  const from = L.skirt ? 24 : 20;
  const leg = (x0, x1, up = 0) => { limb(g, [[x0, from], [x1, 26 - up]], ch); hl(g, x1, x1 + 2, 27 - up, "k"); };
  if (type === "crouch") { rect(g, 6, 22, 12, 24, L.skirt || ch); limb(g, [[11, 23], [9, 26]], ch); limb(g, [[7, 23], [5, 26]], ch); hl(g, 9, 11, 27, "k"); hl(g, 5, 7, 27, "k"); return; }
  if (type === "S") { leg(6, 6); leg(10, 10); }
  else if (type === "A") { leg(7, 4); leg(9, 12); }
  else if (type === "B") { leg(8, 10, 1); leg(8, 6); }
  else if (type === "toeA") { leg(6, 6, 1); leg(10, 12, 2); }
  else { leg(6, 5, 2); leg(10, 10, 1); } // toeB
}
function torso(g, who, dy, wet) {
  const L = LOOK[who];
  rect(g, 6, 12 + dy, 11, 19 + dy, L.top);
  if (who === "man") { // waistcoat over the white shirt, belt
    rect(g, 6, 13 + dy, 7, 19 + dy, "K"); rect(g, 11, 13 + dy, 11, 19 + dy, "K"); rect(g, 8, 17 + dy, 11, 19 + dy, "K"); hl(g, 6, 11, 19 + dy, "p");
    if (wet) { rect(g, 5, 10 + dy, 6, 12 + dy, "K"); rect(g, 12, 11 + dy, 12, 12 + dy, "K"); }
  }
  if (who === "lad") hl(g, 6, 11, 19 + dy, "a");
  if (L.skirt) {
    for (let y = 18; y <= 23; y++) hl(g, y < 20 ? 6 : 5, y < 20 ? 11 : y < 22 ? 12 : 13, y + dy, L.skirt);
    if (who === "girl") hl(g, 5, 13, 22 + dy, "y");
    if (who === "granny") rect(g, 9, 18 + dy, 11, 22 + dy, "w");
  }
}
// o: eyes "open" | "shut" | "up" | "down" | "wide"; mouth "smile" | "laugh" | "o" | "flat".
function head(g, who, ox, oy, o, wet) {
  const L = LOOK[who], P = (x, y, ch) => px(g, x + ox, y + oy, ch), R = (x0, y0, x1, y1, ch) => rect(g, x0 + ox, y0 + oy, x1 + ox, y1 + oy, ch);
  R(6, 5, 11, 11, "s"); P(6, 11, "."); P(11, 11, ".");
  R(7, 4, 10, 4, L.hair); R(6, 5, 11, 6, L.hair); R(6, 7, 6, 9, L.hair); P(11, 6, L.hair);
  if (who === "girl") { R(4, 6, 5, 9, L.hair); R(4, 10, 5, 16, L.hair); R(4, 17, 5, 17, "y"); }
  if (who === "lad") { P(12, 5, L.hair); }
  const eyes = o.eyes || "open", ey = eyes === "up" ? 7 : eyes === "down" ? 9 : 8;
  if (eyes === "shut") { R(7, 8, 8, 8, "B"); R(10, 8, 11, 8, "B"); }
  else { P(8, ey, "E"); P(10, ey, "E"); }
  const m = o.mouth || "flat", my = eyes === "up" ? 9 : 10;
  if (m === "laugh") { R(8, my, 10, my, "M"); P(9, my + 1, "M"); }
  else if (m === "o") { P(10, my, "M"); P(11, my, "M"); }
  else if (m === "smile") R(8, my, 10, my, "M");
  else R(9, my, 10, my, "M");
  if (who === "man") { R(6, 3, 11, 4, "c"); R(7, 2, 10, 2, "c"); R(6, 5, 13, 5, "c"); R(6, 6, 6, 8, L.hair); P(11, 6, "s"); if (wet) R(5, 4, 5, 7, "c"); }
  if (who === "granny") { R(6, 3, 11, 5, "z"); R(5, 5, 6, 11, "z"); R(7, 2, 10, 2, "z"); P(11, 5, "z"); P(4, 12, "Z"); P(5, 12, "Z"); R(7, 6, 8, 6, "H"); }
  if (wet && L.hood) { const h = who === "granny" ? "W" : L.hood; R(6, 2, 11, 4, h); R(5, 3, 5, 12, h); R(4, 5, 4, 11, h); R(11, 4, 12, 6, h); R(12, 7, 12, 9, h); R(6, 12, 7, 12, h); R(7, 5, 10, 5, L.hair); }
}
const ARM = { // [near: elbow, hand], [far: elbow, hand]
  down: [[[11, 16], [11, 19]], [[5, 16], [5, 19]]],
  carry: [[[11, 16], [11, 19]], [[6, 17], [12, 18]]],
  reach: [[[13, 15], [15, 13]], [[11, 18], [15, 17]]],
  up: [[[14, 12], [15, 7]], [[12, 14], [15, 11]]],
  hips: [[[14, 16], [11, 19]], [[2, 16], [5, 19]]],
  point: [[[13, 13], [16, 11]], [[5, 16], [5, 19]]],
  wag: [[[13, 16], [14, 12]], [[5, 16], [5, 19]]],
  fwd: [[[12, 16], [15, 15]], [[5, 16], [5, 19]]],
  high: [[[13, 15], [16, 13]], [[5, 16], [5, 19]]],
  near: [[[11, 17], [12, 16]], [[5, 16], [5, 19]]],
  tap: [[[13, 15], [16, 15]], [[5, 16], [5, 19]]],
  pockets: [[[13, 15], [11, 18]], [[3, 15], [5, 18]]],
  shakeA: [[[11, 16], [11, 19]], [[3, 14], [1, 12]]],
  shakeB: [[[11, 16], [11, 19]], [[3, 15], [1, 15]]],
  cut: [[[13, 15], [16, 13]], [[6, 17], [12, 18]]],
  rest: [[[13, 17], [16, 17]], [[5, 16], [5, 19]]], // the fan sunk beside her, clear of the face
  // at the willow: the hook raised to the stem, the other hand holding the branch under it
  lop: [[[13, 13], [15, 8]], [[12, 14], [14, 10]]],
  // the nettle game, all at chest height: the lad's hand stretched out behind
  // him, or held out before him (give), and the same hand shaken
  offer: [[[11, 16], [11, 19]], [[3, 14], [0, 13]]],
  give: [[[12, 14], [15, 13]], [[5, 16], [5, 19]]],
  shakeNA: [[[13, 13], [16, 11]], [[5, 16], [5, 19]]],
  shakeNB: [[[13, 15], [16, 14]], [[5, 16], [5, 19]]],
  stalk: [[[13, 14], [15, 12]], [[5, 16], [5, 19]]],
  hold: [[[11, 16], [12, 12]], [[5, 16], [5, 19]]],
  chase: [[[13, 13], [15, 8]], [[5, 16], [5, 19]]],
  flee: [[[13, 14], [15, 12]], [[3, 14], [1, 12]]],
  low: [[[13, 20], [14, 23]], [[10, 21], [14, 23]]],
};
const POSES = [
  ["down", {}], ["carry", { arms: "carry" }], ["reach", { arms: "reach" }], ["up", { arms: "up", eyes: "up" }],
  ["hips", { arms: "hips", mouth: "smile" }], ["point", { arms: "point" }], ["wag", { arms: "wag", mouth: "smile" }],
  ["fwd", { arms: "fwd" }], ["tap", { arms: "tap", mouth: "smile" }], ["high", { arms: "high" }], ["near", { arms: "near", mouth: "smile" }],
  ["pockets", { arms: "pockets" }], ["whistle", { arms: "pockets", mouth: "o" }],
  ["shakeA", { arms: "shakeA", eyes: "wide", mouth: "o" }], ["shakeB", { arms: "shakeB", eyes: "wide", mouth: "laugh" }],
  ["cut", { arms: "cut" }], ["lop", { arms: "lop" }], ["offer", { arms: "offer", mouth: "smile" }], ["give", { arms: "give", mouth: "smile" }],
  ["shakeNA", { arms: "shakeNA", eyes: "wide", mouth: "o" }], ["shakeNB", { arms: "shakeNB", eyes: "wide", mouth: "laugh" }],
  ["stalk", { arms: "stalk", mouth: "smile" }], ["hold", { arms: "hold", mouth: "smile" }], ["chase", { arms: "chase", mouth: "smile" }], ["flee", { arms: "flee", mouth: "laugh" }],
  ["low", { arms: "low", legs: "crouch", body: 2, dy: 3, dx: 1, eyes: "down" }],
  ["lookUp", { dy: -1, dx: -1, eyes: "up" }], ["lookDown", { dy: 2, dx: 1, eyes: "down" }],
  ["noL", { arms: "carry", dx: -2, mouth: "smile", eyes: "shut" }], ["noR", { arms: "carry", dx: 2, mouth: "smile", eyes: "shut" }],
  ["laugh", { arms: "give", mouth: "laugh", eyes: "shut", dy: -1 }], ["laughDown", { arms: "give", mouth: "laugh", eyes: "shut", dy: 1 }],
  ["laughUp", { arms: "chase", mouth: "laugh", eyes: "shut", dy: -1 }], ["laughUpDown", { arms: "chase", mouth: "laugh", eyes: "shut", dy: 1 }],
  ["toe", { arms: "stalk", toe: true, mouth: "smile" }],
  ["sit", { sit: true }], ["sitNod", { sit: true, dy: 2, dx: 2, eyes: "shut" }], ["sitStart", { sit: true, dy: -1, eyes: "wide", mouth: "o" }],
  ["sitWag", { sit: true, arms: "wag", mouth: "smile" }], ["sitFanLow", { sit: true, arms: "fwd" }], ["sitFan", { sit: true, arms: "high", mouth: "o" }], ["sitFanNod", { sit: true, arms: "rest", dy: 2, dx: 2, eyes: "shut" }],
  ["holdLaugh", { arms: "hold", mouth: "laugh", eyes: "shut", dy: -1 }], ["holdLaughDown", { arms: "hold", mouth: "laugh", eyes: "shut", dy: 1 }],
];
const AT = Object.fromEntries(POSES.map(([n], i) => [n, i * 4]));
// The hands of a pose (near, far), in the frame's cells, and how far the head sits from its place.
const handsOf = (name) => {
  const o = POSES[AT[name] / 4][1], [n, f] = ARM[o.arms || "down"], d = o.sit ? 2 : 0;
  return { n: [n[1][0], n[1][1] + d], f: [f[1][0], f[1][1] + d], dx: o.dx || 0, dy: (o.dy || 0) + d };
};
function figure(who, o, leg, wet) {
  const g = grid(FW, FH), L = LOOK[who], d = o.sit ? 2 : o.body || 0, [near, far] = ARM[o.arms || "down"];
  const walk = o.sit ? "sit" : o.legs || (o.toe ? (leg % 2 ? "toeB" : "toeA") : ["A", "S", "B", "S"][leg]);
  const arm = ([elbow, hand], x, dark) => {
    const s = [x, 13 + d], e = [elbow[0], elbow[1] + (o.sit ? 2 : 0)], h = [hand[0], hand[1] + (o.sit ? 2 : 0)];
    limb(g, [s, e, h], dark);
    rect(g, h[0], h[1], h[0] + 1, h[1] + 1, "s");
  };
  const across = o.arms === "carry" || o.arms === "cut" || o.arms === "lop";
  if (!across) arm(far, 6, L.shade || L.sleeve);
  legs(g, who, walk);
  torso(g, who, d, wet);
  if ((o.dy || 0) < 0) rect(g, 7 + (o.dx || 0), 11 + d, 10 + (o.dx || 0), 11 + d, "s"); // the neck, under a raised head
  head(g, who, o.dx || 0, (o.dy || 0) + (o.sit ? 2 : 0), o, wet);
  if (across) arm(far, 6, L.shade || L.sleeve);
  arm(near, 10, who === "man" ? "I" : L.sleeve);
  if (o.arms === "wag") px(g, near[1][0], near[1][1] - 1 + (o.sit ? 2 : 0), "s");
  return out(g);
}
const sheet = (who, wet) => POSES.flatMap(([, o]) => [0, 1, 2, 3].map((leg) => figure(who, o, leg, wet)));
// Snow on heads and shoulders, on the outlined grid, with a blue-grey edge.
const snowOver = (frames) => frames.map((f) => {
  const g = grid(FW + 2, FH + 2);
  for (let x = 0; x < FW; x++) {
    const y = f.findIndex((r) => r[x] !== ".");
    if (y < 0 || y > 14) continue;
    px(g, x + 1, y + 1, "n"); px(g, x + 1, y, "I");
  }
  return out(g);
});

// ---- the things
// A willow branch, an arm long: the stem in column 4, narrow leaves up and out in pairs.
const branchRows = (() => {
  const g = grid(9, 16);
  line(g, 4, 2, 4, 15, "T");
  for (const y of [2, 5, 8, 11]) for (const s of [-1, 1]) { px(g, 4 + s, y + 1, "L"); px(g, 4 + s, y + 2, "f"); px(g, 4 + s * 2, y, "f"); px(g, 4 + s * 3, y - 1, "f"); px(g, 4 + s * 2, y + 1, "L"); px(g, 4 + s * 3, y, "L"); }
  px(g, 4, 0, "f"); px(g, 4, 1, "f"); px(g, 3, 1, "L");
  return out(g);
})();
// The armful: n stems from the grip, up and forward, leaves along them.
const bundleRows = (n) => {
  const g = grid(16, 17);
  const tips = [[13, 1], [14, 6], [9, 0], [14, 11]].slice(0, n);
  for (const [tx, ty] of tips) {
    line(g, 1, 16, tx, ty, "T");
    for (const k of [0.4, 0.55, 0.7, 0.85, 1]) {
      const x = Math.round(1 + (tx - 1) * k), y = Math.round(16 + (ty - 16) * k);
      px(g, x - 1, y - 1, "f"); px(g, x + 1, y, "L"); px(g, x, y - 1, "f"); px(g, x + 1, y + 1, "L");
    }
  }
  return out(g);
};
const BUNDLE = [1, 2, 3, 4].map(bundleRows);
const HOOK = [".SSS.", "SS.SS", "S....", "S....", ".a...", ".a...", ".a..."];
// A nettle: one straight thin stalk that hangs a little, with pairs of pointed,
// saw-edged leaves; the hand's end on the left, the tip on the last column.
const NETTLE = [
  "...G.....G.......",
  "..GG....GG.......",
  ".GGGG..GGGG......",
  "..GGG...GGG..G...",
  "gggggggg....GG...",
  "..GGG..gggggGGGGG",
  ".GGGG...GGGGGG...",
  "..GG...GGGG......",
  "...G....GG.......",
];
const NETTLE_TIP = [16, 5]; // the cell that touches
// A folding fan: a half round of cream paper on brown ribs, a red rim.
const FAN = [
  "..RRRRR..",
  "RRXXaXXRR",
  "XaXXaXXaX",
  "XXaXaXaXX",
  ".XXaaaXX.",
  "...aaa...",
  "....a....",
];
const NOTE = [["..EE", "..E.", "..E.", "EEE.", "EE.."]];
const PUFF = [[".iii.", "iwwwi", ".iii."]];

// ---- the dog: 16 × 10, brown, small, facing right
const dogRows = (pose) => {
  const g = grid(16, 10), lie = pose === "lie", low = pose === "nose" || lie, dy = lie ? 2 : 0;
  rect(g, 2, 4 + dy, 10, 6 + dy, "b");
  line(g, 2, 4 + dy, 0, 2 + dy, "b");
  if (!lie) for (const x of pose === "walkB" ? [3, 5, 7, 10] : [2, 4, 9, 11]) line(g, x, 7, x, 9, "a");
  else { hl(g, 10, 13, 9, "a"); hl(g, 2, 4, 9, "a"); }
  const hy = low ? (lie ? 5 : 4) : 1;
  rect(g, 10, hy, 13, hy + 3, "b"); rect(g, 13, hy + 2, 15, hy + 3, "l"); px(g, 15, hy + 2, "K");
  px(g, 10, hy - 1, "a"); px(g, 11, hy - 1, "a"); px(g, 10, hy, "a"); px(g, 12, hy + 1, "E");
  return out(g);
};
const DOG = ["walkA", "walkB", "nose", "lie"].map(dogRows);

// ---- the household (their own outlines; the walls only tinted)
const GW = 54, GH = 34;
const posts = (g, snow) => {
  for (const x of [20, 47]) {
    rect(g, x, 2, x + 4, GH - 1, "b"); rect(g, x, 2, x, GH - 1, "a"); rect(g, x + 4, 2, x + 4, GH - 1, "a"); rect(g, x + 2, 4, x + 2, GH - 3, "l");
    hl(g, x + 1, x + 3, 1, "a"); px(g, x + 2, 0, "a"); hl(g, x, x + 4, 3, "a");
    if (snow) { hl(g, x, x + 4, 1, "n"); hl(g, x + 1, x + 3, 0, "n"); hl(g, x, x + 4, 2, "I"); }
  }
};
const leafCells = (g, x0, y0, snow) => { // the leaf in a 22 × 9 box whose last row is the ground: a low gate, open under it
  for (let x = 1; x < 22; x += 4) { rect(g, x0 + x, y0 + 2, x0 + x + 1, y0 + 5, "l"); if (snow) hl(g, x0 + x, x0 + x + 1, y0 + 2, "n"); }
  hl(g, x0, x0 + 21, y0 + 3, "b"); hl(g, x0, x0 + 21, y0 + 5, "a");
};
const gateRows = (leaf, snow) => {
  const g = grid(GW, GH);
  for (let x = 3; x < 19; x += 4) { rect(g, x, 23, x + 1, GH - 1, "b"); px(g, x, 22, "a"); if (snow) hl(g, x, x + 1, 22, "n"); }
  hl(g, 2, 19, 25, "a"); hl(g, 2, 19, 30, "a");
  posts(g, snow);
  if (leaf) leafCells(g, 25, 25, snow);
  return out(g);
};
const leafRows = (open, snow) => {
  const g = grid(22, 9);
  if (!open) leafCells(g, 0, 0, snow);
  else { rect(g, 0, 2, 1, 5, "l"); rect(g, 3, 3, 4, 6, "a"); hl(g, 0, 4, 3, "b"); hl(g, 0, 4, 5, "b"); }
  return out(g);
};
const HW = 70, HH = 42;
const houseRows = (open, snow) => {
  const g = grid(HW, HH);
  for (const x of [14, 67]) rect(g, x, 10, x, HH - 1, "a");
  for (let y = 0; y < 10; y++) { hl(g, 20 - y - Math.floor(y / 2), 61 + y + Math.floor(y / 2), y, y % 3 === 2 ? "j" : "J"); if (snow && y < 3) hl(g, 20 - y - Math.floor(y / 2), 61 + y + Math.floor(y / 2), y, y < 2 ? "n" : "I"); }
  hl(g, 8, 69, 9, snow ? "I" : "j");
  for (const x of [17, 55]) {
    rect(g, x, 14, x + 10, 23, "a"); rect(g, x + 1, 15, x + 9, 22, "m"); rect(g, x + 5, 15, x + 5, 22, "a"); hl(g, x + 1, x + 9, 18, "a"); hl(g, x - 1, x + 11, 24, "b");
    if (snow) hl(g, x - 1, x + 11, 24, "n");
  }
  rect(g, 32, 14, 52, HH - 1, "a");
  if (open) { rect(g, 34, 16, 50, HH - 1, "Q"); rect(g, 50, 16, 51, HH - 1, "b"); }
  else { rect(g, 34, 16, 50, HH - 1, "b"); for (const x of [38, 42, 46]) rect(g, x, 17, x, HH - 2, "a"); px(g, 47, 29, "y"); px(g, 47, 30, "y"); }
  // the bench by the wall, knee high
  rect(g, 53, 36, 67, 37, "l"); hl(g, 53, 67, 36, "y"); hl(g, 53, 67, 38, "a"); rect(g, 54, 38, 55, HH - 1, "b"); rect(g, 65, 38, 66, HH - 1, "b");
  return out(g);
};
const SW_ = 46, SH = 34;
// cow: 0 inside, 1 her ears and eyes over the half door, 2 her head over it, 3 her muzzle stretched out to the left
const stableRows = (cow, snow) => {
  const g = grid(SW_, SH);
  for (const x of [14, 43]) rect(g, x, 8, x, SH - 1, "a");
  for (let y = 2; y < 8; y++) hl(g, 12 - (y - 2) + 4, 41 + (y - 2) - 0, y, y % 2 ? "a" : "b");
  hl(g, 10, 45, 8, "a");
  if (snow) { hl(g, 16, 41, 2, "n"); hl(g, 15, 42, 3, "n"); hl(g, 14, 43, 4, "I"); }
  rect(g, 21, 11, 39, SH - 1, "a"); rect(g, 22, 12, 38, SH - 1, "Q");
  const head = (x, y) => { // x: the muzzle's left, y: the crown
    rect(g, x + 10, y + 5, x + 15, y + 12, "C"); rect(g, x + 11, y + 8, x + 13, y + 12, "w");
    rect(g, x + 4, y + 1, x + 11, y + 7, "C"); rect(g, x + 6, y + 1, x + 7, y + 6, "w");
    rect(g, x, y + 5, x + 5, y + 9, "P"); px(g, x + 1, y + 7, "D"); px(g, x + 3, y + 7, "D");
    px(g, x + 5, y + 3, "E"); px(g, x + 9, y + 3, "E");
    rect(g, x + 2, y + 1, x + 3, y + 2, "D"); rect(g, x + 12, y + 1, x + 13, y + 2, "D");
    px(g, x + 4, y, "l"); px(g, x + 11, y, "l");
  };
  if (cow === 1) head(22, 19);
  else if (cow === 2) head(22, 13);
  else if (cow === 3) head(17, 12);
  rect(g, 22, 23, 38, SH - 1, "b"); hl(g, 22, 38, 23, "l"); for (const x of [26, 30, 34]) rect(g, x, 24, x, SH - 1, "a");
  line(g, 23, 25, 37, 32, "a");
  if (snow) hl(g, 22, 38, 23, "n");
  return out(g);
};
const WW_ = 46, WH_ = 44;
const willowRows = (snow) => {
  const g = grid(WW_, WH_);
  for (let x = 3; x < 17; x += 4) { rect(g, x, 33, x + 1, WH_ - 1, "b"); px(g, x, 32, "a"); }
  hl(g, 2, 17, 35, "a"); hl(g, 2, 17, 40, "a");
  rect(g, 35, 14, 39, WH_ - 1, "a"); rect(g, 36, 14, 37, WH_ - 1, "b"); line(g, 36, 20, 28, 10, "b"); line(g, 38, 18, 43, 9, "b");
  for (let y = 0; y < 14; y++) { const r = Math.round(16 * Math.sqrt(1 - ((y - 12) / 13) ** 2)) || 3; for (let x = 35 - r; x <= Math.min(WW_ - 1, 35 + r); x++) if ((x * 3 + y * 5) % 7) px(g, x, y, (x + y) % 3 ? "f" : "L"); }
  for (const [x, n] of [[21, 10], [24, 14], [29, 8], [42, 16], [45, 12]]) for (let i = 0; i < n; i++) { px(g, x, 11 + i, "T"); px(g, x + (i % 2 ? 1 : -1), 11 + i, i % 2 ? "f" : "L"); }
  if (snow) for (let x = 0; x < WW_; x++) { const y = g.findIndex((r) => r[x] !== "."); if (y >= 0 && y < 12) { px(g, x, y, "n"); px(g, x, y + 1, "I"); } }
  return out(g);
};

// The walls are their own layer, drawn as a light tint: the text behind stays readable.
const wallRows = (w, h, x0, x1, y0) => { const g = grid(w, h); rect(g, x0, y0, x1, h - 1, "X"); return out(g); };
// The house door shut, frame and all, to swing over whoever stands in the doorway.
const doorRows = (() => {
  const g = grid(17, 28);
  rect(g, 0, 0, 16, 1, "a"); rect(g, 0, 2, 16, 27, "b");
  for (const x of [4, 8, 12]) rect(g, x, 3, x, 26, "a");
  rect(g, 13, 15, 13, 16, "y");
  return out(g);
})();
const art = (frames, o) => ({ frames, pal: SG_PAL, ...o });
const flat = (frames, o) => art(frames, { ring: false, ...o });
const bordered = (rows) => { const e = ".".repeat(rows[0].length + 2); return [e, ...rows.map((r) => `.${r}.`), e]; };
const HOUSEHOLD = {
  gate: [0, 1].flatMap((snow) => [gateRows(true, snow), gateRows(false, snow)]),
  leaf: [0, 1].flatMap((snow) => [leafRows(false, snow), leafRows(true, snow)]),
  house: [0, 1].flatMap((snow) => [houseRows(false, snow), houseRows(true, snow)]),
  stable: [0, 1].flatMap((snow) => [0, 1, 2, 3].map((cow) => stableRows(cow, snow))),
  willow: [willowRows(false), willowRows(true)],
  door: [doorRows],
  houseWall: [wallRows(HW, HH, 14, 67, 10)],
  stableWall: [wallRows(SW_, SH, 14, 43, 8)],
};
const ART = {
  ...Object.fromEntries(Object.keys(LOOK).flatMap((who) => [[who, art(sheet(who, false))], [`${who}Wet`, art(sheet(who, true))]])),
  snowHead: flat(snowOver(sheet("man", false))), snowHair: flat(snowOver(sheet("lad", false))),
  ...Object.fromEntries(Object.entries(HOUSEHOLD).flatMap(([k, f]) => [[k, flat(f)], [`${k}Night`, flat(f, { pal: NIGHT_PAL })]])),
  // leaves without the dark outline, so that they stay narrow leaves; a clear border keeps the outlined size
  branch: flat([bordered(branchRows)]), branchNight: flat([bordered(branchRows)], { pal: NIGHT_PAL }),
  bundle: flat(BUNDLE.map(bordered)), bundleNight: flat(BUNDLE.map(bordered), { pal: NIGHT_PAL }),
  hook: art([HOOK]), nettle: flat([bordered(NETTLE)]), fan: art([FAN]), dog: art(DOG), note: flat(NOTE), breath: flat(PUFF),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
const HERO = { name: "man" };
// The scenes of a time of day, in their order (first the one that opens).
const ROWS = [["still"], ["cut"], ["gate", "house"], ["nettle", "awake"], ["stable"], ["still"]];
const sceneOf = (ctx) => ROWS[cell(ctx)];
// st: the date's record ({ gate, house (times), turn }).
function planOf(ctx, st = {}) {
  const c = cell(ctx), f = ctx.family, t = ctx.temperature, row = ROWS[c];
  const wet = f === "rain" || f === "storm" || f === "exceptional";
  const scene = c === 2 ? (st.gate ? "house" : "gate") : c === 3 ? row[(st.turn || 0) % 2] : row[0];
  return {
    scene, cell: c, wet, storm: f === "storm" || f === "exceptional", snow: f === "snow",
    dry: f === "clear" || f === "partly", frost: ctx.band === "freezing", hot: Number.isFinite(t) ? t >= 25 : ctx.band === "hot",
    // along the bottom of the screen: the chase by day, the man alone in the half light, the dog in the dark
    walk: c === 2 || c === 3 ? "chase" : c === 1 || c === 4 ? "alone" : "dog",
  };
}
// Which places are dressed as a scene starts: gate (posts, 0 to 2), door, window1, window2, stable.
function dressedOf(ctx, st = {}, scene = planOf(ctx, st).scene) {
  const c = cell(ctx), all = { gate: 2, door: 1, win1: 1, win2: 1, stable: 0 };
  if (c < 2) return { gate: 0, door: 0, win1: 0, win2: 0, stable: 0 };
  if (c === 2) {
    const n = st.house || 0;
    return { gate: st.gate ? 2 : 0, door: n ? 1 : 0, win1: n ? 1 : 0, win2: n > 1 ? 1 : 0, stable: 0 };
  }
  if (c === 5) return { ...all, stable: scene === "stable" ? 0 : 1 };
  return all;
}
const BLOCK = { gate: 196, house: 140, stable: 92, willow: 92 };
// Where the household stands, on cards of the given widths (in their order): the card of each place, or null.
function layoutOf(widths) {
  const ok = widths.map((w, i) => [w, i]).filter(([w]) => w >= 200).map(([, i]) => i);
  if (!ok.length) return { gate: null, house: null, stable: null, single: false };
  const [g, h = null, s = null] = ok;
  const W = (i) => widths[i];
  const house = h != null ? h : W(g) >= BLOCK.gate + BLOCK.house + 12 ? g : null;
  const stable = s != null ? s : house != null && house !== g && W(house) >= BLOCK.house + BLOCK.stable + 12 ? house : W(g) >= BLOCK.gate + BLOCK.stable + 12 && house !== g ? g : null;
  return { gate: g, house, stable, single: ok.length === 1 };
}

// ---- the household on the cards
const H_PX = { gate: GH * 2, house: HH * 2, stable: SH * 2, willow: WH_ * 2 };
const W_PX = { gate: BLOCK.gate, house: HW * 2, stable: SW_ * 2, willow: WW_ * 2 };
// A branch standing with its stem at x (px in the block) and its foot b art rows over the ground.
const branchHtml = (o, H, x, b, tilt, attr) => {
  const sp = sprites()[o.night ? "branchNight" : "branch"];
  return frameHtml(sp, 0, x - 10, H - b * 2 - 34, { foot: true, attrs: `data-branch="${attr}"`, style: tilt ? `transform:rotate(${tilt}deg)` : "" });
};
const wallHtml = (o, kind) => frameHtml(sprites()[kind + (o.night ? "Night" : "")], 0, 0, 0, { style: "opacity:.45" });
const LOW_B = 7, HIGH_B = 13;
const SPOT = { post1: [42, LOW_B], post2: [96, LOW_B], door: [62, LOW_B], win1: [32, HIGH_B], win2: [132, HIGH_B], jamb: [36, LOW_B], jambHigh: [36, HIGH_B], cut: [46, 64, 82] };
// The willow's three branches hang from the crown: each on its stem, the place
// of the hand (px over the ground) under the cut.
const STEM_TOP = 24, GRIP = 36;
const hangHtml = (o, H, x) => {
  const sp = sprites()[o.night ? "branchNight" : "branch"];
  return frameHtml(sp, 0, x - 11, H - GRIP - 29, { foot: true, style: "transform-origin:11px 29px;transform:rotate(180deg)" });
};
function drawPlace(kind, box) {
  const S = sprites(), o = box.data, H = H_PX[kind], n = o.night ? "Night" : "", snow = o.snow ? 1 : 0, top = box.h - H;
  let html = "";
  const b = (key, attr = key) => {
    const v = o[key];
    if (v) html += branchHtml(o, H, SPOT[attr][0], SPOT[attr][1], v === 2 ? 14 : 0, key);
  };
  if (kind === "gate") {
    html += frameHtml(S[`gate${n}`], snow * 2 + (o.leaf ? 0 : 1), 0, 0);
    b("post1"); b("post2");
    if (o.bundle) html += frameHtml(S[`bundle${n}`], o.bundle - 1, o.bx, H + o.by, { attrs: `data-bundle="${o.bundle}"` });
  } else if (kind === "house") {
    html += wallHtml(o, "houseWall");
    html += frameHtml(S[`house${n}`], snow * 2 + (o.open ? 1 : 0), 0, 0);
    b("door"); b("win1"); b("win2");
    if (o.bundle) html += frameHtml(S[`bundle${n}`], o.bundle - 1, o.bx, H + o.by, { attrs: `data-bundle="${o.bundle}"` });
  } else if (kind === "stable") {
    html += wallHtml(o, "stableWall");
    html += frameHtml(S[`stable${n}`], snow * 4 + o.cow, 0, 0, { attrs: `data-cow="${o.cow}"` });
    if (o.jamb) html += branchHtml(o, H, SPOT.jamb[0], o.jamb === 3 ? HIGH_B : LOW_B, 0, "jamb");
  } else {
    html += frameHtml(S[`willow${n}`], snow, 0, 0);
    SPOT.cut.forEach((x, i) => { // the stem from the crown; a stub stays when the branch is cut
      const gone = i < o.cut, bottom = gone ? H - GRIP - 12 : H - GRIP + 2;
      html += `<div data-stem="${i}" style="position:absolute;left:${x - 1}px;top:${STEM_TOP}px;width:2px;height:${bottom - STEM_TOP}px;background:${SG_PAL.T}"></div>`;
      if (!gone) html += `<div data-branch="willow${i}">${hangHtml(o, H, x)}</div>`;
    });
    if (o.bundle) html += frameHtml(S[`bundle${n}`], o.bundle - 1, 4, H - 38, { attrs: `data-bundle="${o.bundle}"` });
  }
  box.el.innerHTML = `<div style="position:absolute;left:0;top:${top}px;width:${W_PX[kind]}px;height:${H}px">${html}</div>`;
  if (o.wind) for (const el of box.el.querySelectorAll("[data-branch]")) {
    el.style.transformOrigin = "50% 100%";
    el.animate([{ transform: "rotate(0deg)" }, { transform: "rotate(11deg)", offset: 0.45 }, { transform: "rotate(-3deg)", offset: 0.7 }, { transform: "rotate(0deg)" }], { duration: 2200, iterations: Infinity, easing: "ease-in-out" });
  }
}
// The decoration of one place, on the card el, in the given state. → it, or null when the card has no room for it.
function placeOn(run, kind, card, data) {
  const W = run.sg, id = `sg-${kind}`;
  let d = W[kind];
  if (!d || d.dead || d.data.el !== card.el) {
    if (d && !d.dead) DECOR.remove(d);
    d = W[kind] = run.decorate({
      id, zone: kind === "willow" || kind === "stable" ? "top-right" : "top-left", w: W_PX[kind], h: H_PX[kind], inset: 2, sink: 0, reach: 4,
      data: { el: card.el, ...data },
      pick: (cs, me) => cs.filter((c) => c.el === me.data.el),
      draw: (box) => drawPlace(kind, box), grow: (box) => fadeIn(box, 500), leave: fadeOut,
    });
  } else if (Object.entries(data).some(([k, v]) => d.data[k] !== v)) {
    Object.assign(d.data, data);
    DECOR.redraw(d);
  }
  return d;
}
const setPlace = (d, o) => { if (d && !d.dead && Object.entries(o).some(([k, v]) => d.data[k] !== v)) { Object.assign(d.data, o); DECOR.redraw(d); } };

// ---- the figures
const ITEM = { branch: ["n", 4, 8], bundle: ["f", 2, 14], hook: ["n", 1, 6], nettle: ["n", 0, 4], fan: ["n", 2, 6] };
// Where a held thing's picture is, in the figure's box, in a pose.
const heldAt = (kind, pose) => {
  const [hand, ac, ar] = ITEM[kind], h = handsOf(pose)[hand];
  return [(h[0] - ac) * 2, (h[1] - ar) * 2];
};
function person(X, who, name = who) {
  const { C, S, P, run, look } = X;
  const a = C.actor(S[who + (P.wet ? "Wet" : "")], name, { speed: X.speed, cycle: 560, dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, glow: 70 });
    if (P.snow) run.wear(el, who === "man" || who === "granny" ? S.snowHead : S.snowHair, null, null, "snow");
  } });
  a.el.style.opacity = "0";
  const p = { a, pose: "down", items: {}, who };
  if (P.frost) breathes(X, p);
  return p;
}
function pose(X, p, name, d = p.a.d) {
  p.pose = name;
  p.a.el.dataset.pose = name;
  X.C.pose(p.a, AT[name] + 1, d);
  for (const it of Object.values(p.items)) {
    const [x, y] = heldAt(it.kind, name);
    it.box.style.left = `${x}px`; it.box.style.top = `${y}px`;
  }
}
// A thing in the figure's hand (f: its frame); a thing already held changes its frame only.
function hold(X, p, kind, f = 0) {
  const sp = X.S[kind];
  if (p.items[kind]) { setFrame(p.items[kind].box, sp, f); p.items[kind].box.dataset.n = f + 1; return; }
  const [x, y] = heldAt(kind, p.pose), box = wearFrame(p.a.el, sp, x, y, kind, f);
  box.dataset.n = f + 1;
  p.items[kind] = { kind, box };
}
function let_(p, kind) { const it = p.items[kind]; if (it) { delete p.items[kind]; it.box.remove(); } }
const armful = (X, p, n) => (n > 0 ? hold(X, p, "bundle", n - 1) : let_(p, "bundle"));
const fade = (X, a, from, to, ms = 500) => { a.el.style.opacity = String(from); return X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms).then((ok) => { if (ok) a.el.style.opacity = String(to); return ok; }); };
// Nobody fades in or out standing or sitting: only on the way.
const gone = (X, p, ms = 500) => fade(X, p.a, 1, 0, ms);
// Into the picture from x0, walking to x.
function arrive(X, p, x0, x, y, d, name = p.pose, speed) {
  X.C.place(p.a, x0, y, d);
  pose(X, p, name, d);
  return Promise.all([walk(X, p, x, name, { speed }), fade(X, p.a, 0, 1, 600)]).then((r) => r.every(Boolean));
}
// Out of the picture on the way to x: the last 500 ms of the walk.
function walkOff(X, p, x, name = "down", speed = p.a.speed) {
  const far = Math.abs(x - p.a.x), v = Math.max(speed, far / 5);
  return Promise.all([walk(X, p, x, name, { speed: v }), X.C.wait(Math.max(0, (far / v) * 1000 - 500)).then((ok) => ok && gone(X, p))]).then((r) => r.every(Boolean));
}
// A walk to x with the arms of a pose; toe: on tiptoe. A long way is walked faster.
async function walk(X, p, x, name = "down", o = {}) {
  const { C } = X, a = p.a, x0 = a.x, d = x > x0 ? 1 : -1;
  if (Math.abs(x - x0) < 1) { pose(X, p, name, d); return true; }
  const speed = o.speed || Math.max(a.speed, Math.abs(x - x0) / 5), ms = (Math.abs(x - x0) / speed) * 1000;
  pose(X, p, name, d);
  C.cycle(a, AT[name], 4, a.cycle, d);
  a.x = x;
  if (!(await C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], ms))) return false;
  pose(X, p, name, d);
  return true;
}
const act = async (X, p, name, ms, d = p.a.d) => { pose(X, p, name, d); return X.C.wait(ms); };
// A breath in the frost: a small cloud beside the mouth, drifting the way the face looks.
function breathes(X, p) {
  let next = 0, last = null;
  follow(X.run, p.a.el, (pos) => {
    const now = performance.now(), was = last;
    last = { x: pos.x, now };
    if (now < next || !shown(p.a.el)) return;
    next = now + 1600;
    const h = handsOf(p.pose), pace = was && now > was.now ? Math.min(60, (Math.abs(pos.x - was.x) / (now - was.now)) * 1100) : 0;
    rise(X.run, X.run.stage, X.S.breath, pos.x + pos.d * (13 + h.dx * 2), pos.top + 30 + h.dy * 2, { dx: pos.d * (10 + pace), up: 7, ms: 1100, clear: true });
  }, 200);
}
// The cow's breath in the frost, at her muzzle.
function cowBreath(X, x, y) {
  if (X.P.frost) rise(X.run, X.run.stage, X.S.breath, x, y, { dx: -8, up: -4, ms: 1100, clear: true });
}
const push = (X, p) => X.C.move(p.a.el.sq, [{ transform: "translateX(0px)" }, { transform: `translateX(${p.a.d * 4}px)` }, { transform: "translateX(0px)" }, { transform: `translateX(${p.a.d * 4}px)` }, { transform: "translateX(0px)" }], 1300);
// In rain he shakes the branch once before it goes up.
async function shake(X, p) {
  const it = p.items.branch;
  if (!X.P.wet || !it) return true;
  puff(X.run, p.a.x + p.a.d * 14, p.a.y - 40, { n: 8, spread: 30, colour: "#5f9fd8" });
  it.box.dataset.shaken = "1";
  return X.C.move(it.box, [0, -6, 5, -6, 5, 0].map((v) => ({ transform: `translateX(${v}px)` })), 900);
}
// The branch in his hands goes up at its place: both hands on it, pressed, then it is the place's.
async function fix(X, p, d, key, v = 1) {
  await $(shake(X, p));
  await $(push(X, p));
  setPlace(d, { [key]: v });
  let_(p, "branch");
  return X.C.wait(700);
}

// ---- the scenes
// The house door, drawn over the figures: it swings open from them or shut before them.
const DOOR_X = 85; // the middle of the doorway, px from the house block's left
async function door(X, shut, who = []) {
  const { C, S, run } = X, { d, box } = X.at("house");
  const r = box.el.getBoundingClientRect(), o = run.stage.getBoundingClientRect();
  const el = frameEl(S[X.night ? "doorNight" : "door"], 0, Math.round(r.left - o.left) + 68, Math.round(r.top - o.top + box.h) - 56, { attrs: "data-door" });
  const [from, to] = shut ? [0, 1] : [1, 0];
  el.style.transformOrigin = "100% 50%";
  el.style.transform = `scaleX(${from})`;
  run.stage.appendChild(el);
  if (!shut) {
    setPlace(d, { open: true });
    for (const p of who) p.a.el.style.opacity = "1";
    await $(C.wait(150));
  }
  await $(C.move(el, [{ transform: `scaleX(${from})` }, { transform: `scaleX(${to})` }], 700).then((ok) => { if (ok) el.style.transform = `scaleX(${to})`; return ok; }));
  if (shut) {
    for (const p of who) p.a.el.style.opacity = "0";
    setPlace(d, { open: false });
    await $(C.wait(150));
  }
  el.remove();
  return true;
}

// `gate`: the armful against the fence, a branch at each post, the gate, and the two young ones behind his back.
async function gate(X) {
  const { C, P, S, D } = X, { d, box, y, card } = X.at("gate");
  const gx = box.x, m = person(X, "man", HERO.name), lean = gx + 18;
  armful(X, m, 4); pose(X, m, "carry", 1);
  await $(arrive(X, m, lean - 44, lean, y, 1, "carry"));
  await $(act(X, m, "low", 700, 1));
  const [, iy] = heldAt("bundle", "low");
  const laid = (n) => setPlace(d, { bundle: n, bx: 0, by: iy - 58 });
  laid(4); let_(m, "bundle");
  await $(C.wait(300));
  // one branch out of it
  const take = async (n) => {
    await $(walk(X, m, lean, "down"));
    await $(act(X, m, "low", 500, 1));
    laid(n); hold(X, m, "branch");
    return act(X, m, "reach", 500, 1);
  };
  await $(take(3));
  await $(walk(X, m, gx + SPOT.post1[0] - 12, "reach"));
  pose(X, m, "reach", 1);
  await $(fix(X, m, d, "post1", 2)); // set a little askew
  await $(walk(X, m, m.a.x - 10, "down", { speed: 24 }));
  pose(X, m, "down", 1);
  await $(C.wait(900));
  await $(walk(X, m, gx + SPOT.post1[0] - 12, "reach", { speed: 24 }));
  pose(X, m, "reach", 1);
  await $(C.wait(300));
  setPlace(d, { post1: 1 });
  await $(push(X, m));
  if (P.dry) { await $(act(X, m, "lookUp", 1200, 1)); await $(act(X, m, "lookDown", 1200, 1)); }
  await $(take(2));
  const second = (async () => {
    await $(walk(X, m, gx + SPOT.post2[0] - 12, "reach"));
    pose(X, m, "reach", 1);
    await $(fix(X, m, d, "post2", 1));
    diaryMark(D, "gate");
    await $(C.wait(1200));
    return true;
  })();
  const chase = (async () => { // at the card's other end, past the second post
    const edge = Math.min(card.r - 18, gx + BLOCK.gate - 14);
    const lad = person(X, "lad"), girl = person(X, "girl");
    pose(X, girl, "stalk", 1); hold(X, girl, "nettle");
    const lx = edge, sx = lx - TOUCH.back;
    await $(C.wait(300));
    await $(arrive(X, lad, lx - 36, lx, y, 1, "pockets"));
    await $(act(X, lad, "offer", 200, 1)); // he stretches, one hand held out behind him
    await $(arrive(X, girl, sx - 16, sx, y, 1, "toe", 12));
    pose(X, girl, "toe", 1);
    await $(C.wait(700));
    await $(act(X, lad, "shakeA", 300, 1));
    await $(jumpUp(X, lad));
    await $(act(X, lad, "shakeB", 300, 1));
    await $(act(X, lad, "shakeA", 300, 1));
    const end = card.r + 14;
    await $(Promise.all([
      walkOff(X, lad, Math.max(end, lad.a.x + 40), "flee", 60),
      C.wait(200).then((ok) => ok && walkOff(X, girl, Math.max(end - TOUCH.back, girl.a.x + 40), "stalk", 60)),
    ]).then((r) => r.every(Boolean)));
    return true;
  })();
  if (!(await Promise.all([safe(second), safe(chase)])).every(Boolean)) throw STOP;
  // through the gate: the leaf stands before him
  const leaf = gateActor(X, gx, y);
  setPlace(d, { leaf: false });
  await $(C.wait(300));
  C.pose(leaf.a, leaf.f + 1, 1);
  await $(C.wait(500));
  await $(walk(X, m, gx + 72, "down", { speed: 30 }));
  pose(X, m, "down", 1);
  C.pose(leaf.a, leaf.f, 1);
  await $(C.wait(500));
  await $(act(X, m, "hips", 3200, 1));
  await $(walkOff(X, m, gx + 134, "down", 30));
  setPlace(d, { leaf: true });
  return true;
}
function gateActor(X, gx, y) {
  const a = X.C.actor(X.S[X.night ? "leafNight" : "leaf"], "gate-leaf"), f = X.P.snow ? 2 : 0;
  X.C.place(a, gx + 25 * 2 + a.w / 2, y - 2, 1);
  X.C.pose(a, f, 1);
  return { a, f };
}
const jumpUp = (X, p) => X.C.move(p.a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-14px)" }, { transform: "translateY(0px)" }, { transform: "translateY(-6px)" }, { transform: "translateY(0px)" }], 700);

// `house`: beside the door and at the first window; the next time the second window; after that a straightening.
async function house(X) {
  const { C, D } = X, { d, box, y, card } = X.at("house");
  const hx = box.x, times = D.st.house || 0, m = person(X, "man", HERO.name);
  const jobs = times === 0 ? ["door", "win1"] : times === 1 ? ["win2"] : [];
  const lean = Math.max(card.l + 20, hx + 2), [ix, iy] = heldAt("bundle", "low");
  const laid = (n) => setPlace(d, { bundle: n, bx: lean - hx - 20 + ix, by: iy - 58 });
  let n = jobs.length + 1;
  armful(X, m, n); pose(X, m, "carry", 1);
  await $(arrive(X, m, lean - 44, lean, y, 1, "carry"));
  await $(act(X, m, "low", 600, 1));
  laid(n); let_(m, "bundle");
  await $(C.wait(300));
  for (const key of jobs) {
    await $(walk(X, m, lean, "down"));
    await $(act(X, m, "low", 500, 1));
    laid(--n); hold(X, m, "branch");
    await $(act(X, m, "reach", 400, 1));
    await $(walk(X, m, hx + SPOT[key][0] - 12, "reach"));
    await $(act(X, m, key === "door" ? "reach" : "up", 500, 1));
    await $(fix(X, m, d, key, 1));
    await $(act(X, m, "down", 300, 1));
  }
  if (jobs.length) diaryMark(D, "house", times + 1);
  else {
    for (const key of ["door", "win1"]) {
      await $(walk(X, m, hx + SPOT[key][0] - 12, "down"));
      setPlace(d, { [key]: 2 });
      await $(C.wait(500));
      await $(act(X, m, key === "door" ? "reach" : "up", 600, 1));
      setPlace(d, { [key]: 1 });
      await $(push(X, m));
    }
  }
  if (times === 0) {
    await $(walk(X, m, hx + SPOT.win1[0] - 12, "down"));
    pose(X, m, "down", 1);
    const old = person(X, "granny");
    C.place(old.a, hx + DOOR_X, y, 1); pose(X, old, "down", 1);
    await $(door(X, false, [old]));
    await $(C.wait(600));
    await $(act(X, old, "point", 2800, 1));
    await $(act(X, m, "lookUp", 700, 1));
    await $(act(X, old, "down", 500, 1));
    await $(door(X, true, [old]));
  } else await $(C.wait(900));
  await $(walk(X, m, lean, "down"));
  await $(act(X, m, "low", 500));
  let_(m, "bundle"); armful(X, m, n); setPlace(d, { bundle: 0 });
  await $(act(X, m, "carry", 300));
  return walkOff(X, m, card.l - 20, "carry");
}
// The stretch of a card free of what stands on it (the wider side), else the whole card.
function stretch(X, card) {
  const boxes = [...document.querySelectorAll('[data-sf-decor^="sg-"]')].flatMap((g) => [...g.children]).map((e) => e.getBoundingClientRect()).filter((r) => r.width && Math.abs(r.bottom - card.top) < 6 && r.right > card.l && r.left < card.r);
  let l = card.l, r = card.r;
  for (const b of boxes) {
    if (b.left - l >= r - b.right) r = Math.min(r, b.left);
    else l = Math.max(l, b.right);
  }
  return r - l >= 210 ? [l, r] : [card.l, card.r];
}
const lies = (X, x, y) => {
  const el = frameEl(X.S.nettle, 0, Math.round(x), Math.round(y), { attrs: "data-nettle" });
  X.run.stage.appendChild(el);
  return el;
};
// One note at the whistler's own mouth: it is part of him, so it goes along.
function note(X, p) {
  const box = wearFrame(p.a.el, X.S.note, 28, 12, "note");
  box.animate([{ transform: "translate(0px,0px)" }, { transform: "translate(6px,-8px)" }], { duration: 2600, fill: "forwards" });
  return box;
}
// The stalk in her hand touches the back of his: their middles this far apart.
const TOUCH = { back: 60, front: 54, sleeve: 60 };
// `nettle`: a touch on the back of his hand, a chase to the card's end, a touch on her sleeve.
async function nettle(X) {
  const { C, S } = X, { y, card } = X.on(X.nettleCard);
  const [l, r] = stretch(X, card), a = l + 20;
  let far = Math.min(r - 20, a + Math.max(150, (r - l) * 0.72));
  // short of the stable on its own card: its roof clear of his head, the cow in sight
  if (X.stableX != null && X.stableX > a + 60) far = Math.min(far, X.stableX + 2);
  const lad = person(X, "lad"), girl = person(X, "girl");
  pose(X, lad, "whistle", 1);
  const tune = note(X, lad);
  await $(arrive(X, lad, a, far, y, 1, "whistle", Math.max(28, (far - a) / 5)));
  tune.remove();
  await $(act(X, lad, "pockets", 300, 1));
  pose(X, lad, "offer", 1); // he stretches, one hand held out behind him
  pose(X, girl, "stalk", 1); hold(X, girl, "nettle");
  await $(arrive(X, girl, a, far - TOUCH.back - 12, y, 1, "toe", Math.max(26, (far - TOUCH.back - 12 - a) / 5)));
  pose(X, girl, "toe", 1);
  await $(C.wait(800));
  await $(walk(X, girl, far - TOUCH.back, "toe", { speed: 10 }));
  pose(X, girl, "toe", 1);
  await $(C.wait(1000));
  pose(X, lad, "shakeA", 1);
  // she lets the stalk fall, between the two of them
  const [nx, ny] = heldAt("nettle", "toe"), at = { x: girl.a.x - 20 + nx, y: y - 58 + ny };
  const fallen = lies(X, at.x, at.y);
  let_(girl, "nettle");
  pose(X, girl, "down", 1);
  const down = y - 20;
  const falls = safe(C.move(fallen, [{ transform: "translateY(0px)" }, { transform: `translateY(${down - at.y}px)` }], 450, "ease-in").then((ok) => { fallen.style.transform = `translateY(${down - at.y}px)`; return ok; }));
  await $(jumpUp(X, lad));
  await $(falls);
  await $(act(X, lad, "shakeB", 300, 1));
  await $(act(X, lad, "shakeA", 300, 1));
  await $(act(X, lad, "shakeB", 300, 1));
  const run = Math.max(70, (far - a) / 3), hers = a + 4;
  const she = safe(walk(X, girl, hers, "down", { speed: run }));
  const he = safe((async () => {
    await $(C.wait(300));
    await $(walk(X, lad, at.x + 48, "down", { speed: 20 })); // to its near end: never over it
    await $(act(X, lad, "low", 600, -1));
    fallen.remove();
    hold(X, lad, "nettle");
    await $(act(X, lad, "low", 200, -1));
    await $(act(X, lad, "stalk", 200, -1));
    await $(walk(X, lad, hers + TOUCH.sleeve + 14, "stalk", { speed: run }));
    pose(X, lad, "stalk", -1);
    return true;
  })());
  if (!(await Promise.all([she, he])).every(Boolean)) throw STOP;
  await $(act(X, girl, "give", 300, 1)); // she turns, an arm held out to stop him
  await $(walk(X, lad, hers + TOUCH.sleeve, "stalk", { speed: 20 }));
  pose(X, lad, "stalk", -1);
  await $(C.wait(1300));
  pose(X, girl, "laugh", 1);
  pose(X, lad, "laughUp", -1);
  await $(C.wait(300));
  for (let i = 0; i < 5; i++) {
    pose(X, girl, i % 2 ? "laugh" : "laughDown", 1);
    pose(X, lad, i % 2 ? "laughUp" : "laughUpDown", -1);
    await $(C.wait(420));
  }
  // they run off along the card: to its left end, or past what stands there to the right one
  const end = l > card.l + 10 ? card.r + 14 : card.l - 14;
  const [first, then] = end > girl.a.x ? [[lad, "chase"], [girl, "flee"]] : [[girl, "flee"], [lad, "chase"]];
  return (await Promise.all([
    walkOff(X, first[0], end, first[1], 80),
    C.wait(200).then((ok) => ok && walkOff(X, then[0], end, then[1], 80)),
  ])).every(Boolean);
}
// In a storm the two stand in the doorway.
async function porch(X) {
  const { C } = X, { d, box, y } = X.at("house");
  const hx = box.x, at = hx + 58;
  setPlace(d, { open: true });
  const lad = person(X, "lad"), girl = person(X, "girl");
  pose(X, girl, "hold", -1); hold(X, girl, "nettle");
  await $(Promise.all([
    arrive(X, lad, at - 44, at, y, 1, "down"),
    arrive(X, girl, at + TOUCH.front + 56, at + TOUCH.front + 12, y, -1, "hold"),
  ]).then((r) => r.every(Boolean)));
  await $(C.wait(600));
  await $(act(X, lad, "give", 700, 1)); // he holds his hand out to her
  await $(walk(X, girl, at + TOUCH.front, "hold", { speed: 10 }));
  pose(X, girl, "hold", -1);
  await $(C.wait(1000));
  pose(X, lad, "shakeNA", 1);
  pose(X, girl, "hold", 1); // she turns the stalk away from him
  await $(jumpUp(X, lad));
  await $(act(X, lad, "shakeNB", 300, 1));
  await $(act(X, lad, "shakeNA", 300, 1));
  await $(act(X, lad, "shakeNB", 300, 1));
  for (let i = 0; i < 6; i++) {
    pose(X, lad, i % 2 ? "laugh" : "laughDown", 1);
    pose(X, girl, i % 2 ? "holdLaugh" : "holdLaughDown", 1);
    await $(C.wait(450));
  }
  // she lets the stalk fall, and they go in at the open door
  pose(X, girl, "down", -1);
  const held = girl.items.nettle.box.getBoundingClientRect(), o = X.run.stage.getBoundingClientRect();
  const fallen = lies(X, held.left - o.left, held.top - o.top), drop = y - 20 - (held.top - o.top);
  let_(girl, "nettle");
  fallen.style.transform = "scaleX(-1)";
  await $(C.move(fallen, [{ transform: "translateY(0px) scaleX(-1)" }, { transform: `translateY(${drop}px) scaleX(-1)` }], 450, "ease-in").then((ok) => { fallen.style.transform = `translateY(${drop}px) scaleX(-1)`; return ok; }));
  const away = C.move(fallen, [{ opacity: 1 }, { opacity: 0 }], 900).then((ok) => { fallen.remove(); return ok; });
  await $(Promise.all([
    walk(X, lad, hx + DOOR_X - 2, "down", { speed: 30 }),
    walk(X, girl, hx + DOOR_X + 2, "down", { speed: 30 }),
    away,
  ]).then((r) => r.every(Boolean)));
  return door(X, true, [lad, girl]);
}
// `awake`: she nods off on the bench; a tap on the shoulder.
async function awake(X) {
  const { C, P } = X, { box, y, card } = X.at("house");
  const old = person(X, "granny"), gx = box.x + 118, home = box.x + DOOR_X;
  C.place(old.a, home, y, 1); pose(X, old, "down", 1);
  await $(C.wait(300));
  await $(door(X, false, [old])); // out of the house
  await $(walk(X, old, gx, "down", { speed: 28 }));
  await $(door(X, true));
  pose(X, old, "sit", -1);
  if (P.hot) {
    hold(X, old, "fan");
    for (let i = 0; i < 6; i++) await $(act(X, old, i % 2 ? "sitFanLow" : "sitFan", 400, -1));
    await $(act(X, old, "sitFanNod", 2600, -1));
  } else {
    await $(C.wait(1200));
    await $(act(X, old, "sit", 300, -1));
    await $(act(X, old, "sitNod", 2600, -1));
  }
  const girl = person(X, "girl"), from = Math.min(card.r - 18, gx + 70), tap = Math.min(card.r - 18, gx + 22);
  await $(arrive(X, girl, Math.max(from, tap + 36), tap, y, -1, "down", 40));
  await $(act(X, girl, "tap", 200, -1));
  await $(push(X, girl));
  let_(old, "fan");
  pose(X, old, "sitStart", -1);
  await $(C.move(old.a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0px)" }], 300)); // a start, on the bench
  await $(C.wait(300));
  await $(act(X, girl, "down", 100, -1));
  const off = safe(walkOff(X, girl, Math.max(girl.a.x + 40, card.r + 14), "down", 34));
  for (let i = 0; i < 4; i++) { await $(act(X, old, "sitWag", 350, -1)); await $(act(X, old, "sit", 250, -1)); }
  await $(act(X, old, "sitWag", 900, -1));
  await $(off);
  await $(act(X, old, "down", 500, -1)); // up, and in at the door
  await $(door(X, false));
  await $(walk(X, old, home, "down", { speed: 28 }));
  pose(X, old, "down", -1);
  return door(X, true, [old]);
}
// `stable`: the last branch; the cow reaches for it; he sets it a hand higher and pats her neck.
async function stable(X) {
  const { C } = X, { d, box, y, card } = X.at("stable");
  const sx = box.x, m = person(X, "man", HERO.name), at = sx + SPOT.jamb[0] - 12;
  pose(X, m, "reach", 1); hold(X, m, "branch");
  await $(arrive(X, m, at - 60, at, y, 1, "reach", 30));
  pose(X, m, "reach", 1);
  await $(fix(X, m, d, "jamb", 1));
  await $(walk(X, m, at - 18, "down", { speed: 24 })); // back, so that the branch is seen
  pose(X, m, "down", 1);
  for (const cow of [1, 2]) { setPlace(d, { cow }); await $(C.wait(700)); }
  await $(C.wait(600));
  setPlace(d, { cow: 3 });
  await $(C.wait(1400));
  await $(walk(X, m, at, "reach", { speed: 24 }));
  await $(act(X, m, "reach", 400, 1));
  hold(X, m, "branch");
  setPlace(d, { jamb: 0 });
  await $(C.wait(500));
  await $(act(X, m, "up", 900, 1));
  setPlace(d, { jamb: 3 });
  let_(m, "branch");
  await $(C.wait(700));
  setPlace(d, { cow: 2 });
  await $(walk(X, m, sx + 44, "high", { speed: 22 }));
  pose(X, m, "high", 1);
  for (let i = 0; i < 2; i++) await $(C.move(m.a.el.sq, [{ transform: "translate(0px,0px)" }, { transform: "translate(3px,3px)" }, { transform: "translate(0px,0px)" }], 700));
  await $(C.wait(600));
  await $(walkOff(X, m, Math.max(card.l - 10, at - 90), "down", 34));
  cowBreath(X, sx + 48, y - 20); // with him out of the way
  await $(C.wait(900));
  cowBreath(X, sx + 48, y - 20);
  await $(C.wait(900));
  return true;
}
// `cut`: the billhook at the willow, each branch on his arm, and off to the gate.
async function cut(X) {
  const { C } = X, { d, box, y, card } = X.on(X.willowCard, "willow");
  const wx = box.x, m = person(X, "man", HERO.name);
  pose(X, m, "cut", 1); hold(X, m, "hook");
  await $(arrive(X, m, wx + SPOT.cut[0] - 56, wx + SPOT.cut[0] - 12, y, 1, "cut", 24));
  for (let i = 0; i < 3; i++) {
    const bx = SPOT.cut[i];
    await $(walk(X, m, wx + bx - 12, "cut", { speed: 24 }));
    pose(X, m, "lop", 1); // one hand on the branch, the hook at its stem
    await $(C.wait(300));
    const hook = m.items.hook.box;
    for (let k = 0; k < 2; k++) await $(C.move(hook, [{ transform: "rotate(0deg)" }, { transform: "rotate(-30deg)" }, { transform: "rotate(20deg)" }, { transform: "rotate(0deg)" }], 600));
    // cut through: the branch stays in that hand, comes down and turns upright into the armful
    const loose = frameEl(X.S.branch, 0, 0, 0, { attrs: "data-cutting" });
    loose.style.transformOrigin = "11px 29px";
    const held = (x, h, turn) => { loose.style.left = `${Math.round(x - 11)}px`; loose.style.top = `${Math.round(y - h - 29)}px`; loose.style.transform = `rotate(${turn}deg)`; };
    held(wx + bx, GRIP, 180);
    X.run.stage.appendChild(loose);
    setPlace(d, { cut: i + 1 });
    await $(C.wait(400));
    pose(X, m, "cut", 1); // the hand goes down to the armful, the branch in it
    for (const [k, turn] of [[0.35, 140], [0.65, 80], [1, 30]]) {
      held(wx + bx + (m.a.x + 8 - wx - bx) * k, GRIP + (20 - GRIP) * k, turn);
      await $(C.wait(160));
    }
    armful(X, m, i + 1);
    loose.remove();
    await $(C.wait(500));
  }
  await $(C.wait(500));
  return walkOff(X, m, Math.min(card.l - 10, m.a.x - 60), "cut");
}
function dogActor(X) {
  const a = X.C.actor(X.S.dog, "dog", { speed: 24, cycle: 420, dress: (el) => LOOKS.dress(X.run, el, X.look, { umbrella: null, glow: 60 }) });
  a.el.style.opacity = "0";
  return a;
}
const trot = async (X, a, x, speed) => {
  const { C } = X, x0 = a.x, d = x > x0 ? 1 : -1;
  C.cycle(a, 0, 2, 360, d);
  a.x = x;
  if (!(await C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], (Math.abs(x - x0) / speed) * 1000))) return false;
  C.pose(a, 0, d);
  return true;
};
// `still`: the household by night; a dog puts its nose under the gate and lies down there.
async function still(X) {
  const { C } = X, { d, box, y } = X.at("gate");
  const gx = box.x, dog = dogActor(X);
  C.place(dog, gx + 20, y, 1);
  const leaf = gateActor(X, gx, y);
  setPlace(d, { leaf: false });
  await $(C.wait(1000));
  await $(Promise.all([fade(X, dog, 0, 1, 600), trot(X, dog, gx + 60, 20)]).then((r) => r.every(Boolean)));
  await $(C.wait(300));
  C.pose(dog, 2, 1);
  dog.el.dataset.pose = "nose";
  for (let i = 0; i < 4; i++) await $(C.move(dog.el.sq, [{ transform: "translateX(0px)" }, { transform: "translateX(3px)" }, { transform: "translateX(0px)" }], 500));
  await $(C.wait(700));
  C.pose(dog, 3, 1);
  dog.el.dataset.pose = "lie";
  await $(C.wait(2800));
  dog.el.dataset.pose = "trot"; // up, and off
  await $(Promise.all([trot(X, dog, gx + 130, 28), C.wait(1900).then((ok) => ok && fade(X, dog, 1, 0, 600))]).then((r) => r.every(Boolean)));
  setPlace(d, { leaf: true });
  return leaf;
}
// No card for the scene: along the bottom of the screen.
async function along(X) {
  const { C, P, L } = X, w = innerWidth, y = L.y;
  const speed = Math.max(45, w / 18) * (P.storm ? LOOKS.HURRY : 1);
  if (P.walk === "dog") {
    const dog = dogActor(X);
    C.place(dog, -30, y, 1);
    dog.el.style.opacity = "1";
    return trot(X, dog, w + 40, speed);
  }
  const m = person(X, "man", HERO.name);
  armful(X, m, 3); pose(X, m, "carry", 1);
  C.place(m.a, -40, y - 8, 1);
  m.a.el.style.opacity = "1";
  if (P.walk === "alone") return walk(X, m, w + 40, "carry", { speed });
  await $(walk(X, m, Math.round(w * 0.55), "carry", { speed }));
  pose(X, m, "carry", 1);
  const lad = person(X, "lad"), girl = person(X, "girl");
  pose(X, girl, "chase", 1); hold(X, girl, "nettle");
  const runPast = (p, name, late) => safe((async () => {
    await $(C.wait(late));
    C.place(p.a, -30, y, 1);
    p.a.el.style.opacity = "1";
    await $(walk(X, p, w + 60, name, { speed: Math.max(140, w / 6) }));
    return gone(X, p, 100);
  })());
  if (!(await Promise.all([runPast(lad, "flee", 0), runPast(girl, "chase", 450)])).every(Boolean)) throw STOP;
  for (let i = 0; i < 3; i++) { await $(act(X, m, "noL", 300, 1)); await $(act(X, m, "noR", 300, 1)); }
  await $(act(X, m, "carry", 300, 1));
  armful(X, m, 2);
  pose(X, m, "cut", 1); hold(X, m, "branch");
  await $(C.wait(1800));
  let_(m, "branch"); armful(X, m, 3);
  await $(act(X, m, "carry", 300, 1));
  return walk(X, m, w + 40, "carry", { speed });
}

// ---- the cards of a sequence
const roomy = (run) => DECOR.forPass(run.owner).filter((c) => c.room >= 86);
function cardsFor(run) {
  const all = roomy(run), W = run.sg;
  const known = (W.cards || []).map((el) => all.find((c) => c.el === el)).filter(Boolean);
  const rest = blankFirst(upperCards(all, 200, 0.92), { w: BLOCK.gate, up: 70 }).filter((c) => !known.includes(c));
  const list = known.length && known.length === W.cards.length ? known : [...known, ...rest].slice(0, 3);
  W.cards = list.map((c) => c.el);
  return list;
}
const groundOf = (card) => card.top - (card.cap ? 2 : 0);

async function day(run, ctx) {
  if (!(await run.settle(800))) return;
  const W = run.sg || (run.sg = {}), D = diaryOf(run, "sgDate"), P = planOf(ctx, D.st), S = sprites();
  const list = cardsFor(run), lay = layoutOf(list.map((c) => c.width));
  const at = (kind) => (lay[kind] != null ? list[lay[kind]] : null);
  const night = ctx.phase === "night", wind = windOf(ctx) >= 2;
  const now = dressedOf(ctx, D.st, P.scene);
  const common = { night, snow: P.snow, wind };
  let scene = P.scene;
  // the scene's own card, else the walk; one card alone has the gate, and only in the morning
  const need = { still: "gate", gate: "gate", house: "house", awake: "house", stable: "stable", nettle: "house", cut: "gate" }[scene];
  if (!at(need) || (lay.single && list[0].width <= 300 && scene !== "gate")) scene = "walk";
  if (scene === "nettle" && P.storm) scene = "porch";
  const willowCard = scene === "cut" ? at("stable") || at("house") || at("gate") : null;
  // the household as it stands now
  const places = {};
  if (at("gate")) places.gate = { post1: scene === "gate" ? 0 : now.gate > 0 ? 1 : 0, post2: scene === "gate" ? 0 : now.gate > 1 ? 1 : 0, leaf: true, bundle: 0, bx: 0, by: 0 };
  if (at("house")) places.house = { door: now.door, win1: now.win1, win2: now.win2, open: false, bundle: 0, bx: 0, by: 0 };
  if (at("stable")) places.stable = { jamb: scene === "stable" ? 0 : now.stable, cow: scene === "stable" ? 0 : 2 };
  if (scene === "cut") places.willow = { cut: 0, bundle: 3 };
  for (const [k, o] of Object.entries(places)) {
    if (scene === "cut" && k !== "willow" && at(k).el === willowCard.el) continue;
    placeOn(run, k, k === "willow" ? willowCard : at(k), { ...o, ...common });
  }
  // a box for the scene's card, or the walk
  const boxOf = (kind) => { const d = W[kind], b = d && !d.dead ? firstBox(d) : null; return b ? { d, box: b } : null; };
  if (scene !== "walk" && !boxOf(scene === "cut" ? "willow" : need)) scene = "walk";
  if (P.cell === 3) D.st.turn = (D.st.turn || 0) + 1;
  if (scene === "walk") { // its turn is taken all the same
    if (P.scene === "gate") diaryMark(D, "gate");
    if (P.scene === "house") diaryMark(D, "house", (D.st.house || 0) + 1);
  }
  const speed = 34 * (P.storm ? LOOKS.HURRY : 1);
  const on = scene === "walk" ? null : scene === "cut" ? willowCard : at(need);
  const L = on ? cardLeg(on, 1, 8) : { ...edgeLeg(1, 40), y: innerHeight - 2 };
  const look = { ...LOOKS.of(ctx) };
  look.sweat = P.hot && !P.wet && !P.snow;
  return castPass(run, { legs: on ? [L] : null, speed, cycle: 560, stand: 1 }, async (C) => {
    const onCard = (card) => ({ card, y: groundOf(card) });
    const X = {
      run, ctx, P, S, C, L, D, look, speed, night, willowCard,
      at: (kind) => ({ ...boxOf(kind), ...onCard(at(kind)) }),
      on: (card, kind) => ({ ...(kind ? boxOf(kind) : {}), ...onCard(card) }),
      nettleCard: at("stable") || at("house"), stableX: boxOf("stable")?.box.x ?? null,
    };
    if (!(await C.wait(250))) return false;
    run.stage.dataset.sgScene = scene;
    const play = { still, cut, gate, house, nettle, porch, awake, stable, walk: along }[scene];
    await play(X);
    return true;
  });
}

defineSeason({
  id: "sangeorz-ro",
  name: "Sângeorz",
  since: "0.3.7",
  aka: ["Sfântul Gheorghe", "Sân-George"],
  cultures: ["romania"],
  date: DATE.fixed(4, 23),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: day,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the man of the house", select: '[data-sf-actor="man"]' },
    decor: { name: "the gate", id: "sg-gate", min: 1 },
  },
  internals: { ART, SG_PAL, POSES, AT, ARM, ITEM, NETTLE_TIP, TOUCH, handsOf, heldAt, ROWS, sceneOf, planOf, dressedOf, layoutOf, SPOT, sprites },
});

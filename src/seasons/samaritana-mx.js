// samaritana-mx: La Samaritana, the fourth Friday of Lent in Oaxaca (a school's stall under a palm arch gives away cold fruit water from five clay pots to whoever passes: at dawn the arch goes up, in the morning the pots are filled, from then on a queue with glasses from home, at dusk the last drops)
//
// The Gospel scene is not acted: the little well beside the stall stays empty.
// Nobody pays, nothing is written on the stall, everybody wears ordinary
// clothes. The dog, the cat, the plain water for small children and the dawn,
// dusk and night scenes are the show's own. The stall with its three servers is
// one decoration on a card (it stands through the window); the people who
// come to it are actors. With no card wide enough a girl with a clay jug and a
// boy with a tray go along the bottom of the screen.

// ---- art
const SM_PAL = {
  ...PAL,
  S: "#b47b52", T: "#96603d", h: "#2b1e19", i: "#bcb7ae", K: "#20140f", E: "#6b412c", M: "#6e342a",
  1: "#3f6ea8", 2: "#2c4f7c", 3: "#4f8a5a", 4: "#35633f", 5: "#c46b3c", 6: "#8f4a28", 7: "#e2b844", 8: "#a98526", 9: "#6d7486", 0: "#4b5162",
  A: "#f4f1e8", C: "#d8c7a0", L: "#37384a", H: "#57493f", Y: "#d9b56a", N: "#8a7f72", B: "#7c5230", P: "#7b3f98", Q: "#5c2a75",
  R: "#a5112f", W: "#f8f4ea", G: "#cfe4ea", F: "#f07a9e", O: "#8a4a1c", V: "#b9dc86", U: "#9aa2ac", J: "#6b7078", I: "#cdefff",
  X: "#c06a44", Z: "#9a4d2e", q: "#e09064", D: "#3a2018", m: "#a9a49a", j: "#7f7a72", z: "#d2cec4", f: "#2f6b34", c: "#79a83c", x: "#e33f8f", t: "#f598c4",
};
const DRINK = { red: "R", brown: "O", white: "W", green: "V", pink: "F", water: "I", petal: "x" };
const COLOURS = ["pink", "green", "white", "brown", "red"]; // the pots from the left

// A small clay jug with a white band in the hand at (hx, hy); to: tipped, its drink c running down to that row.
function jug(g, hx, hy, c, to) {
  if (to == null) { box_(g, hx, hx + 4, hy, hy + 4, "X"); box_(g, hx + 1, hx + 3, hy - 2, hy - 1, "X"); box_(g, hx + 1, hx + 3, hy - 2, hy - 2, c); box_(g, hx, hx + 4, hy + 2, hy + 2, "A"); }
  else { box_(g, hx - 1, hx + 2, hy - 1, hy + 2, "X"); box_(g, hx, hx, hy - 1, hy + 2, "A"); box_(g, hx + 3, hx + 3, hy, hy + 1, "X"); box_(g, hx + 3, hx + 4, hy, hy, c); box_(g, hx + 4, hx + 4, hy + 1, to, c); }
  box_(g, hx, hx + 1, hy + 1, hy + 2, "S");
}
// One person, facing right, on a grid 20 wide. K_: rows of the face's top, the torso's and the legs'.
// A child is 21 px tall under 3 free rows for its raised arms; its eyes are at a grown-up's shoulder.
const KIND = { adult: { face: 3, T: 9, legs: 18, h: 27 }, child: { face: 5, T: 11, legs: 18, h: 25 }, toddler: { face: 1, T: 7, legs: 11, h: 15 } };
// arm → [elbow x, elbow y, hand x, hand y], y from the torso's top
const ARMS = {
  down: [10, 4, 10, 6], hold: [12, 4, 13, 3], out: [12, 3, 15, 2], point: [13, 1, 17, 0], pocket: [13, 4, 11, 8],
  cap: [15, 2, 14, -4], low: [13, 5, 15, 7], give: [13, 0, 15, -1], pour: [12, -2, 14, -3], dip: [13, 3, 15, 2],
  up: [14, -2, 14, -7], show: [13, 0, 15, -3], upglass: [14, -1, 15, -2], wave1: [14, 2, 15, -3], wave2: [14, 2, 17, -2], pat: [13, 5, 16, 7],
  wash: [12, 4, 15, 5], tip: [14, 1, 15, 1], carry: [12, 4, 13, 5], top: [14, -3, 14, -8], tilt: [13, 2, 13, 1], mouthing: [14, 4, 12, 1], drink: [13, 3, 14, 0], chip: [13, 4, 15, 6], two: [12, 4, 14, 3], wipe: [12, 5, 12, 7], wipeb: [11, 4, 10, 7],
};
// A child's own: up to the pots, the arch and a grown-up's glass, never across its face.
const KID_ARMS = {
  pour: [13, 1, 13, -2], dip: [13, 0, 15, -2], give: [13, 1, 15, -1], tip: [14, -1, 15, -3], up: [14, -3, 14, -9], top: [14, -4, 14, -10],
  upglass: [14, -2, 14, -4], carry: [12, 3, 13, 3],
};
const put = (g, x, y, ch) => { if (y >= 0 && y < g.length && x >= 0 && x < g[0].length) g[y][x] = ch; };
const box_ = (g, x0, x1, y0, y1, ch) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) put(g, x, y, ch); };
const seg = (g, x0, y0, x1, y1, ch) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) put(g, Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), ch); };
const arm = (g, sx, sy, ex, ey, hx, hy, ch, skin, lower = ch) => { // lower: the forearm, bare under a short sleeve
  for (const d of [0, 1]) { seg(g, ex, ey + d, hx, hy + d, lower); seg(g, sx, sy + d, ex, ey + d, ch); }
  box_(g, hx, hx + 1, hy, hy + 1, skin);
};
// A glass or a cup from home, its foot at (x, y); fill: a palette letter or none.
function vessel(g, kind, x, y, fill) {
  if (kind === "mug") { box_(g, x, x + 2, y - 2, y, "U"); put(g, x - 1, y - 1, "J"); if (fill) box_(g, x, x + 2, y - 2, y - 2, fill); else box_(g, x, x + 2, y - 2, y - 2, "J"); }
  else if (kind === "cup") { box_(g, x, x + 2, y - 2, y, "A"); put(g, x + 1, y - 1, "u"); put(g, x, y, "x"); put(g, x + 2, y, "x"); box_(g, x, x + 2, y - 3, y - 3, fill || "j"); }
  else { // a plain tumbler, or a jam jar with its screw rim
    box_(g, x, x + 2, y - 3, y, "G"); box_(g, x, x, y - 3, y - 1, "A");
    if (fill) box_(g, x, x + 2, y - 2, y - 1, fill);
    if (kind === "jar") box_(g, x, x + 2, y - 3, y - 3, "Y"); else if (fill) box_(g, x, x + 2, y - 3, y - 3, fill);
  }
}
// o: kind, skin, hair, top, sleeve, legs, hat, woman, apron, pack, bag, net, variant ("", "hood", "cold"), coat.
// p: arm, item, fill, walk (0..3), shut, open (mouth), bend (px the body goes down on bent knees), under (the row of a water line the glass is dipped through).
function person(o, p = {}) {
  const K0 = KIND[o.kind || "adult"], bend = o.kind === "child" ? Math.min(1, p.bend || 0) : p.bend || 0, K = { ...K0, face: K0.face + bend, T: K0.T + bend, legs: K0.legs + bend }, { face, T, h } = K, tod = o.kind === "toddler", kid = o.kind === "child";
  const g = grid(20, h), skin = o.skin || "S", hair = o.hair || "h";
  const hood = o.variant === "hood", coat = hood || o.variant === "cold";
  const top = coat ? o.coat : o.top, sleeve = coat ? o.coat : o.sleeve;
  const x0 = tod || kid ? 8 : 7, x1 = tod ? 11 : 12;
  // legs and feet; a child's: shorts or a skirt, bare knees, white socks
  const leg = (y) => (!kid ? o.legs || "L" : o.variant === "cold" ? "L" : y < K.legs + 2 ? o.legs : y < K.legs + 4 ? skin : "n");
  const step = p.walk == null ? [0, 0] : [[-2, 2], [0, 0], [2, -2], [0, 0]][p.walk];
  [[x0, step[0]], [x1 - 1, step[1]]].forEach(([x, d]) => {
    for (let y = K.legs; y < h; y++) { const k = (y - K.legs) / (h - 1 - K.legs), xx = x + Math.round(d * k + Math.sin(Math.PI * k) * Math.min(2, bend)); box_(g, xx, xx + 1, y, y, y === h - 1 ? "k" : leg(y)); }
    put(g, x + d + 2, h - 1, "k");
  });
  if (o.pack) { box_(g, 3, 6, T, T + 7, "B"); box_(g, 3, 6, T + 3, T + 3, "k"); box_(g, 4, 5, T - 1, T - 1, "Y"); }
  box_(g, x0, x1, T, K.legs - 1, top);
  if (o.woman && !coat) box_(g, x0 - 1, x1 + 1, K.legs - 1, K.legs + (kid ? 1 : 3), o.skirt || top);
  if (coat) box_(g, x0, x1, K.legs, K.legs + (tod ? 0 : 2), top);
  if (o.apron && !coat) { box_(g, x0 + 1, x1, T + 3, K.legs + (o.skirt ? 1 : 0), o.apron); seg(g, x0 + 1, T + 3, x0 + 1, T, o.apron); put(g, x1, T + 2, o.apron); }
  if (o.vest && !coat) { box_(g, x0 + 1, x0 + 3, T + 1, K.legs - 2, "7"); }
  if (o.bag) { seg(g, x1 - 1, T, x0, T + 7, "B"); box_(g, x0 - 2, x0 + 2, T + 7, T + 10, "B"); put(g, x0, T + 8, "Y"); }
  if (o.variant === "cold" && o.shawl) { box_(g, x0 - 1, x1 + 1, T, T + 2, o.shawl); box_(g, x0 - 1, x0 + 1, T + 3, T + 4, o.shawl); }
  // head
  const fx0 = kid ? 8 : x0 + 1, fx1 = tod ? 12 : x1, fy1 = face + (tod ? 4 : 5);
  box_(g, fx0 - 1, fx1, face, fy1, skin);
  box_(g, fx0, fx1 - 1, fy1 + 1, fy1 + 1 > T - 1 ? T - 1 : fy1 + 1, skin);
  box_(g, fx0 - 1, fx1, face - 1, face, hair);
  box_(g, fx0, fx1 - 1, Math.max(0, face - 2), face - 2 < 0 ? 0 : face - 2, hair);
  box_(g, o.crop ? fx0 - 1 : fx0 - 2, fx0 - 1, face, face + (tod || o.crop ? 1 : 2), hair);
  if (o.braid && !hood) { box_(g, 5, 6, face + 2, T + 3, hair); box_(g, 5, 6, T + 2, T + 2, "x"); } // tied with a ribbon
  else if (o.woman && !o.bun) box_(g, fx0 - 2, fx0 - 1, face + 3, T + 1, hair);
  if (o.bun) box_(g, fx0 - 3, fx0 - 2, face + 2, face + 4, hair);
  const ey = face + 2, e1 = tod ? 9 : 9, e2 = tod ? 11 : 11;
  if (p.shut) { box_(g, e1 - 1, e1, ey, ey, "E"); box_(g, e2, e2 + (tod ? 0 : 1), ey, ey, "E"); } else { put(g, e1, ey, "K"); put(g, e2, ey, "K"); }
  const my = face + 4;
  put(g, 10, my, "M");
  if (p.open) { put(g, 10, my + 1, "M"); put(g, 11, my, "M"); }
  if (hood) {
    box_(g, fx0 - 1, fx1, face - 2 < 0 ? 0 : face - 2, face - 1, o.coat);
    box_(g, fx0 - 2, tod ? fx0 - 2 : fx0 - 1, face, T, o.coat);
    if (o.rim) { box_(g, fx0 - 1, fx1, face, face, o.rim); box_(g, fx0 - 1, fx0 - 1, face, T, o.rim); } // its edge round the face
    put(g, fx1 + 1, face - 1, o.coat); put(g, fx1 + 1, face, o.coat);
  } else if (o.hat === "cap") { box_(g, fx0 - 1, fx1, face - 2, face - 1, o.cap || "J"); box_(g, fx1, fx1 + 2, face - 1, face - 1, o.cap || "J"); }
  // what the back hand carries
  if (o.net) { seg(g, x0, T + 2, 5, T + 7, sleeve); box_(g, 4, 5, T + 7, T + 8, skin); for (let y = T + 9; y <= T + 13; y++) for (let x = 2; x <= 6; x++) if ((x + y) % 2) put(g, x, y, "C"); box_(g, 3, 5, T + 12, T + 13, "c"); }
  // the near arm and what is in its hand
  const A = (kid && KID_ARMS[p.arm]) || ARMS[p.arm || "down"];
  let [ex, ey2, hx, hy] = A;
  ey2 += T; hy += T;
  if (p.arm === "drink") hy = my + 2;
  if (p.arm === "cap") hy = face - 1;
  if (p.arm === "mouthing") hy = my + 1;
  if (tod && p.arm) { ex = Math.min(ex, 11); hx = Math.min(hx, 13); hy = T + 1; ey2 = T + 2; }
  const sy = T + 1, second = !p.off && (p.arm === "two" || ["pot", "bucket", "tray", "broom", "letter", "jug"].includes(p.item));
  if (p.off) { // the glass waits in the other hand
    const oy = T + (p.item === "letter" ? 8 : p.arm === "pat" ? 4 : 6);
    arm(g, x0 + 3, sy + 1, 11, oy - 1, 12, oy - 1, o.far || sleeve, skin);
    vessel(g, o.vessel, 14, oy, p.fill ? DRINK[p.fill] : null);
  }
  if (second) arm(g, x0 + 1, sy, x0 + 3, sy + 4, hx - 3, hy + (p.item === "broom" ? 4 : 1), o.far || sleeve, skin);
  arm(g, 9, sy, ex, ey2, hx, hy, sleeve, skin, kid && !coat ? skin : sleeve);
  const it = p.item, c = p.fill ? DRINK[p.fill] : null;
  if (it === "dipped") { // the glass goes down through the water: only what is above it is seen
    vessel(g, "tumbler", hx + 1, p.under + 1, null); for (let y = p.under + 1; y < h; y++) for (let x = hx + 1; x <= hx + 3; x++) put(g, x, y, ".");
    box_(g, hx - 1, hx + 4, p.under + 1, p.under + 1, "I"); put(g, hx, hy + 1, skin);
  }
  if (p.drip) { put(g, hx + 1, hy + 3, "I"); put(g, hx + 3, hy + 2, "I"); put(g, hx + 2, hy + 4, "I"); }
  if (it === "glass" || it === "tumbler" || it === "mug" || it === "cup" || it === "jar") vessel(g, it === "glass" ? o.vessel || "tumbler" : it, hx + (tod ? -1 : 1), hy + (tod ? 0 : 1), c);
  if (it === "glass" || it === "tumbler" || it === "mug" || it === "cup" || it === "jar") put(g, hx, hy + 1, skin);
  if (it === "ladle") { // a gourd ladle, its bowl to the front
    const dy = p.arm === "pour" ? -3 : p.arm === "up" ? -1 : 3, by = Math.max(1, hy + dy);
    seg(g, hx + 1, hy, hx + 2, by, "Y"); box_(g, hx + 1, hx + 4, by, by + 1, "B"); box_(g, hx + 2, hx + 3, by, by, c || "Y");
    if (p.arm === "pour") box_(g, hx + 4, hx + 4, by + 2, hy + 3, c);
  }
  if (it === "spoon") { seg(g, hx + 1, hy - 5, hx + 2, hy + 6, "B"); box_(g, hx + 1, hx + 3, hy + 6, hy + 7, "Y"); }
  if (it === "bucket") { // tipped: its mouth to the front, the drink falling into the pot's mouth
    box_(g, hx - 2, hx + 2, hy - 3, hy + 1, "U"); box_(g, hx, hx, hy - 3, hy + 1, "J"); box_(g, hx + 2, hx + 3, hy - 2, hy + 1, "U"); box_(g, hx + 3, hx + 3, hy - 1, hy + 1, c);
    box_(g, hx + 3, hx + 4, hy + 1, h - 13, c); box_(g, hx - 1, hx, hy + 1, hy + 2, skin);
  }
  if (it === "pail") { seg(g, hx, hy + 1, hx - 2, hy + 4, "J"); seg(g, hx + 1, hy + 1, hx + 3, hy + 4, "J"); box_(g, hx - 2, hx + 3, hy + 4, hy + 8, "U"); box_(g, hx - 2, hx + 3, hy + 6, hy + 6, "J"); box_(g, hx, hx + 1, hy, hy + 1, skin); } // carried upright by its handle
  if (it === "paper") { box_(g, hx, hx + 4, hy - 2, hy + 1, "x"); box_(g, hx, hx + 4, hy - 1, hy - 1, "y"); box_(g, hx, hx + 4, hy, hy, "e"); box_(g, hx, hx, hy, hy + 1, skin); } // the cut paper, folded
  if (it === "cord") { // a coil, its end to the front
    box_(g, hx + 1, hx + 3, hy - 1, hy - 1, "Y"); box_(g, hx, hx, hy, hy + 3, "Y"); box_(g, hx + 4, hx + 4, hy, hy + 3, "Y"); box_(g, hx + 1, hx + 3, hy + 4, hy + 4, "Y"); box_(g, hx + 1, hx + 3, hy, hy + 3, "."); box_(g, hx, hx + 1, hy, hy + 1, skin);
    seg(g, hx + 3, hy + 4, hx + 5, hy + 7, "Y");
  }
  if (it === "pick") { seg(g, hx + 1, hy, hx + 2, hy + 4, "B"); box_(g, hx + 1, hx + 3, hy + 4, hy + 4, "U"); put(g, hx + 3, hy + 5, "I"); }
  if (it === "ice") { box_(g, hx + 1, hx + 3, hy - 1, hy + 1, "I"); put(g, hx + 2, hy - 1, "n"); }
  if (it === "pot") { // an empty pot turned towards the latecomer: its round mouth, dark to the bottom
    const cx = 15, cy = kid ? 13 : 4; // before the chest, so that the face stays free
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const r = x * x + y * y; if (r <= 18) put(g, cx + x, cy + y, r <= 6 ? "D" : r <= 10 ? "q" : "X"); }
    for (const x of [-2, 0, 2]) put(g, cx + x, cy + 4, x ? "A" : "V");
    box_(g, cx - 4, cx - 3, cy + 2, cy + 3, skin); box_(g, cx + 3, cx + 4, cy + 2, cy + 3, skin);
  }
  if (it === "cloth") { box_(g, hx - 1, hx + 3, hy, hy + 3, "P"); box_(g, hx - 1, hx + 3, hy + 2, hy + 2, "Q"); box_(g, hx, hx + 1, hy, hy, skin); }
  if (it === "rag") { box_(g, hx, hx + 3, hy + 1, hy + 1, "v"); box_(g, hx + 1, hx + 3, hy, hy, "n"); }
  if (it === "coin") { box_(g, hx + 1, hx + 2, hy - 2, hy - 1, "y"); }
  if (it === "flower") { box_(g, hx, hx + 2, hy - 2, hy, "x"); put(g, hx + 1, hy - 1, "t"); put(g, hx, hy + 1, skin); }
  if (it === "letter") { box_(g, hx, hx + 4, hy - 3, hy, "A"); seg(g, hx, hy - 3, hx + 2, hy - 2, "C"); seg(g, hx + 4, hy - 3, hx + 2, hy - 2, "C"); box_(g, hx - 1, hx, hy, hy + 1, skin); }
  if (it === "jug") jug(g, hx, hy, c, p.to);
  if (it === "pinktip") { put(g, hx, hy + 2, skin); put(g, hx, hy + 3, "F"); }
  if (p.arm === "mouthing") { put(g, 11, my + 1, skin); put(g, 11, my, "F"); }
  if (it === "tray") { box_(g, hx - 4, hx + 4, hy, hy, "B"); [-3, 0, 3].forEach((d) => box_(g, hx + d, hx + d + 1, hy - 3, hy - 1, "G")); box_(g, hx, hx + 1, hy + 1, hy + 1, skin); box_(g, hx - 4, hx - 3, hy + 1, hy + 1, skin); }
  if (it === "broom") { seg(g, hx - 1, hy - 4, hx + 3, h - 5, "Y"); box_(g, hx + 1, hx + 4, h - 4, h - 1, "l"); box_(g, hx + 1, hx + 4, h - 4, h - 4, "d"); box_(g, hx, hx + 1, hy, hy + 1, skin); }
  return out(g);
}

// The people who come to the stall: their looks, and each one's glass from home.
const GUESTS = {
  traveller: { top: "3", sleeve: "4", legs: "1", pack: true, hat: "cap", cap: "2", vessel: "tumbler", drink: "red", coat: "3" },
  old: { top: "9", sleeve: "0", legs: "H", woman: true, skirt: "0", hair: "i", bun: true, net: true, vessel: "cup", drink: "white", coat: "5", skin: "T" },
  mother: { top: "5", sleeve: "6", legs: "L", woman: true, skirt: "2", vessel: "jar", drink: "green", coat: "1" },
  postman: { top: "C", sleeve: "Y", legs: "0", bag: true, hat: "cap", cap: "2", vessel: "mug", drink: "red", coat: "9" },
  builder: { top: "N", sleeve: "H", legs: "1", vest: true, hat: "cap", cap: "Y", vessel: "jar", drink: "brown", coat: "8", skin: "T" },
  sweeper: { top: "8", sleeve: "H", legs: "L", hat: "cap", cap: "4", vessel: "mug", drink: "red", coat: "4", skin: "T" },
};
// The frames of a guest: 0-3 walk, then these.
const GF = { stand: 4, out: 5, drink: 6, point: 7, pocket: 8, cap: 9, low: 10, coin: 11, read: 12, turn: 13, pat: 14, take: 15, dip: 16, lift: 17, stroke: 18 };
const guestFrames = (o, fill) => {
  const it = fill === "none" ? null : "glass", c = fill === "none" || fill === "empty" ? null : fill;
  const P = (arm, x = {}) => person(o, { arm, item: it, fill: c, ...x }), off = { item: null, off: !!it };
  return [
    ...[0, 1, 2, 3].map((walk) => P(it ? "hold" : "down", { walk })),
    P(it ? "hold" : "down"), P("out"), P("drink", { shut: true }), P("point", off), P("pocket", off), P("cap", off),
    P("low"), P("out", { ...off, item: "coin" }), P(it ? "show" : "two", { ...off, item: "letter" }),
    P("two"), P("pat", off), person(o, { arm: "out" }),
    // down at the bucket, the glass in the water and out of it; down to the dog
    person(o, { arm: "wash", item: "dipped", bend: 4, under: 20 }), person(o, { arm: "wash", item: "glass", bend: 1, drip: true }), P("pat", { ...off, bend: 2 }),
  ];
};
const TODDLER = { kind: "toddler", top: "7", sleeve: "8", legs: "1", coat: "e", vessel: "tumbler" };
const toddlerFrames = (o, fill) => {
  const p = { arm: "two", item: "glass", fill: fill === "empty" ? null : fill };
  return [...[0, 1, 2, 3].map((walk) => person(o, { ...p, walk })), person(o, p), person(o, { ...p, arm: "two" })];
};
// The two pupils in white shirts with short sleeves, navy skirt and shorts, white socks and an apron each.
// The stall's people (and the builder who helps with the arch).
const SERVERS = {
  t: { top: "P", sleeve: "Q", legs: "H", woman: true, bun: true, coat: "9", shawl: "6" },
  g: { kind: "child", top: "A", sleeve: "A", legs: "2", woman: true, braid: true, skirt: "2", apron: "7", coat: "R", rim: "M", shawl: "3" },
  b: { kind: "child", top: "A", sleeve: "A", legs: "2", crop: true, apron: "1", coat: "1", rim: "2", shawl: "5", skin: "T" },
  m: { ...GUESTS.builder },
};
const SPOSES = {
  idle: { arm: "down" }, call: { arm: "up", item: "ladle" }, hold: { arm: "hold", item: "ladle" }, stir: { arm: "show", item: "spoon" },
  chip: { arm: "chip", item: "pick" }, ice: { arm: "show", item: "ice" }, pinkup: { arm: "show", item: "pinktip" }, mouth: { arm: "mouthing", shut: true }, top: { arm: "top" }, fish: { arm: "up", item: "ladle", fill: "petal" },
  upglass: { arm: "upglass", item: "tumbler" }, give: { arm: "give", item: "tumbler" }, hand: { arm: "give" }, jug: { arm: "hold", item: "jug", fill: "water" }, jugpour: { arm: "tilt", item: "jug", fill: "water", to: 15 },
  low: { arm: "low" }, wave1: { arm: "wave1" }, wave2: { arm: "wave2" }, tie: { arm: "up" }, paper: { arm: "hold", item: "paper" }, string: { arm: "up", item: "paper" }, hook: { arm: "top" }, coil: { arm: "hold", item: "cord" }, cord: { arm: "up", item: "cord" }, cordlow: { arm: "out", item: "cord" },
  carry: { arm: "carry", item: "pail" }, carry0: { arm: "carry", item: "pail", walk: 0 }, carry1: { arm: "carry", item: "pail", walk: 2 }, setdown: { arm: "carry", item: "pail", bend: 4 }, crouch: { arm: "carry", bend: 4 },
  flower: { arm: "up", item: "flower" }, flowerlow: { arm: "out", item: "flower" }, cloth: { arm: "show", item: "cloth" }, finger: { arm: "show" }, pot: { arm: "show", item: "pot" }, wipe: { arm: "wipe" }, wipe0: { arm: "wipe", item: "rag" }, wipe1: { arm: "wipeb", item: "rag" },
  fold: { arm: "low", item: "cloth" }, laugh: { arm: "hold", item: "ladle", open: true, shut: true }, reach: { arm: "out" }, walk0: { arm: "down", walk: 0 }, walk1: { arm: "down", walk: 2 },
  ...Object.fromEntries(COLOURS.flatMap((c) => [[`pour-${c}`, { arm: "pour", item: "ladle", fill: c }], [`dip-${c}`, { arm: "dip", item: "ladle", fill: c }], [`bucket-${c}`, { arm: "tip", item: "bucket", fill: c }]])),
};
const SNAMES = Object.keys(SPOSES);
const serverFrames = (o) => SNAMES.map((n) => person(o, SPOSES[n]));
const VARIANTS = ["", "hood", "cold"];
// (the postman is also the latecomer at dusk, who is given pink, or green)
const FILLS = (n) => [...new Set(["none", "empty", "red", GUESTS[n].drink, ...(n === "postman" ? ["pink", "green"] : [])])];
// the stand-in along the bottom edge: the girl with the jug, the boy with the tray
const roundFrames = (o, item) => [
  ...[0, 1, 2, 3].map((walk) => person(o, { arm: "hold", item, fill: "red", walk })), person(o, { arm: "hold", item, fill: "red" }),
  person(o, item === "jug" ? { arm: "show", item, fill: "red", to: 12 } : { arm: "out", item }),
];

// ---- things
const sheet = (w, h, n, f) => Array.from({ length: n }, (_, i) => { const g = grid(w, h); f(g, i); return out(g); });
// A pot (mouth, painted band), as high on the low table as a child can look into; frames 0..4 the level (0 brim full, 4 half), 5 empty; +6 with its gourd ladle.
const potFrames = (c) => sheet(11, 11, 12, (g, i) => {
  const lv = i % 6, ch = DRINK[c];
  box_(g, 2, 8, 3, 3, "q"); box_(g, 1, 9, 4, 6, "X"); box_(g, 2, 8, 4, 5, ch);
  const dark = lv === 5 ? 14 : [0, 3, 5, 7, 10][lv];
  for (let k = 0; k < dark; k++) put(g, 2 + (k % 7), 4 + Math.floor(k / 7), "D");
  box_(g, 2, 8, 6, 6, "q"); box_(g, 1, 9, 7, 8, "X"); box_(g, 2, 8, 9, 9, "X"); box_(g, 3, 7, 10, 10, "Z");
  for (let x = 1; x <= 9; x++) put(g, x, 7 + (x % 2), x % 4 === 1 ? "y" : x % 4 === 3 ? "t" : "f");
  put(g, 2, 9, "Z"); put(g, 8, 9, "Z");
  if (i >= 6) { seg(g, 5, 4, 8, 2, "Y"); box_(g, 9, 10, 1, 2, "Y"); } // low enough to leave the eyes behind it free
});
const LID = sheet(11, 3, 1, (g) => { box_(g, 1, 9, 1, 2, "A"); box_(g, 4, 6, 0, 0, "U"); box_(g, 2, 8, 2, 2, "v"); });
// The table: 1 px top board and legs; the purple cloth along its front.
const tableRows = (w, cloth) => sheet(w, 6, 1, (g) => {
  box_(g, 0, w - 1, 0, 1, "l"); box_(g, 0, w - 1, 1, 1, "b"); box_(g, 1, 2, 2, 5, "b"); box_(g, w - 3, w - 2, 2, 5, "b");
  if (cloth) { box_(g, 0, w - 1, 2, 4, "P"); for (let x = 2; x < w; x += 6) { box_(g, x, x, 2, 4, "Q"); box_(g, x - 1, x + 1, 5, 5, "P"); } }
});
const WELL = sheet(13, 27, 2, (g, snow) => {
  seg(g, 0, 4, 6, 0, "Z"); seg(g, 6, 0, 12, 4, "Z"); box_(g, 3, 9, 2, 3, "Z"); box_(g, 1, 11, 4, 4, "Z"); box_(g, 5, 7, 1, 1, "Z");
  if (snow) { seg(g, 0, 3, 6, 0, "n"); seg(g, 6, 0, 12, 3, "n"); box_(g, 4, 8, 1, 2, "n"); }
  box_(g, 1, 1, 5, 16, "B"); box_(g, 11, 11, 5, 16, "B"); box_(g, 2, 10, 6, 6, "B"); box_(g, 9, 9, 7, 10, "Y"); box_(g, 8, 10, 11, 13, "b"); box_(g, 8, 10, 11, 11, "U");
  box_(g, 0, 12, 17, 26, "m"); box_(g, 0, 12, 17, 17, "z");
  for (let y = 20; y < 27; y += 3) box_(g, 0, 12, y, y, "j");
  [[3, 18], [9, 18], [6, 21], [1, 21], [11, 24], [4, 24], [8, 24]].forEach(([x, y]) => box_(g, x, x, y, y + 1, "j"));
});
const TUB = sheet(11, 8, 2, (g, half) => {
  const top = half ? 3 : 0;
  box_(g, 2, 8, top, 5, "I"); box_(g, 3, 4, top + 1, top + 1, "n"); box_(g, 8, 8, top, 5, "g");
  box_(g, 0, 10, 5, 7, "b"); box_(g, 0, 10, 5, 5, "l"); box_(g, 3, 3, 6, 7, "a"); box_(g, 7, 7, 6, 7, "a");
});
const PAIL = sheet(9, 7, 1, (g) => { box_(g, 0, 8, 1, 2, "U"); box_(g, 1, 7, 1, 1, "v"); box_(g, 1, 7, 3, 6, "U"); box_(g, 1, 7, 4, 4, "J"); put(g, 3, 0, "n"); put(g, 5, 0, "g"); });
const BOWL = sheet(7, 3, 1, (g) => { box_(g, 0, 6, 0, 0, "X"); box_(g, 1, 5, 0, 0, "I"); box_(g, 1, 5, 1, 2, "X"); });
// The spare glasses: six tumblers upside down on a white cloth that hangs over the table's edge; frame n: how many are off it.
const SHELF = sheet(11, 12, 3, (g, off) => {
  box_(g, 0, 10, 7, 10, "A"); box_(g, 0, 10, 7, 7, "n"); box_(g, 0, 10, 9, 9, "v"); for (let x = 0; x < 11; x += 2) put(g, x, 11, "A");
  for (let k = 0; k < 6; k++) if (k >= off) { const x = (k % 3) * 4, y = k < 3 ? 0 : 4; box_(g, x, x + 2, y, y + 3, "G"); box_(g, x, x + 2, y, y, "U"); box_(g, x, x, y + 1, y + 3, "n"); put(g, x + 2, y + 3, "U"); }
});
// The small clay jug of plain water, for children who want none of the colours.
const JUG = sheet(6, 7, 1, (g) => { box_(g, 0, 4, 3, 5, "X"); box_(g, 1, 3, 0, 6, "X"); box_(g, 1, 3, 0, 0, "I"); box_(g, 0, 4, 4, 4, "A"); box_(g, 5, 5, 1, 3, "Z"); put(g, 4, 1, "Z"); });
// A finger in the drink, with the ring it makes.
const FINGER = sheet(5, 5, 1, (g) => { box_(g, 2, 3, 0, 3, "T"); box_(g, 0, 4, 4, 4, "t"); });
// The bucket of bougainvillea at dawn; frame n: how many bunches are left.
const BLOOMS = sheet(13, 12, 4, (g, n) => {
  box_(g, 1, 11, 6, 7, "U"); box_(g, 2, 10, 8, 11, "U"); box_(g, 2, 10, 9, 9, "J"); box_(g, 2, 10, 6, 6, "f");
  [[1, 3], [8, 3], [4, 1]].slice(0, n).forEach(([x, y]) => { box_(g, x, x + 3, y, y + 3, "x"); box_(g, x + 1, x + 2, y - 1, y + 4, "x"); put(g, x + 1, y + 1, "t"); put(g, x + 2, y + 2, "W"); put(g, x, y + 4, "c"); });
});
const CUPREST = sheet(5, 5, 1, (g) => vessel(g, "cup", 1, 4, null));
// Half of the palm arch (the left one; mirrored for the right): frames 0 lying, 1 raised straight, 2 half bent, 3 bent over.
// flowers: how many clusters are tied on (frame 3 + n).
const archPoints = (half, k) => { // k: 0 upright, 1 bent to the middle
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const s = i / 40, up = Math.min(1, s / 0.6), over = Math.max(0, (s - 0.6) / 0.4);
    const x = 3 + k * (half - 3) * Math.sin((over * Math.PI) / 2), y = 43 - up * 35 - over * 7 * (1 - k) - k * 5 * Math.sin((over * Math.PI) / 2);
    pts.push([Math.round(x), Math.round(y)]);
  }
  return pts;
};
const frond = (g, pts, flowers) => {
  pts.forEach(([x, y], i) => { box_(g, x, x + 1, y, y, "f"); if (i % 3 === 1 && i > 4) { seg(g, x, y, x - 3, y + 2, "c"); seg(g, x + 1, y, x + 4, y - 2, "c"); } });
  [8, 20, 33, 39].slice(0, flowers).forEach((i, k) => { const [x, y] = pts[i]; box_(g, x - 1, x + 2, y - 1, y + 1, "x"); box_(g, x, x + 1, y - 2, y + 2, "x"); put(g, x, y, "t"); put(g, x + 1, y + 1, k % 2 ? "y" : "W"); });
};
const halfArch = (half) => sheet(half + 5, 44, 8, (g, f) => {
  if (f === 0) { const pts = []; for (let i = 0; i <= half; i++) pts.push([2 + i, 42 - (i % 9 === 4 ? 1 : 0)]); frond(g, pts, 0); return; }
  frond(g, archPoints(half, f === 1 ? 0 : f === 2 ? 0.45 : 1), Math.max(0, f - 3));
});
const BUNDLE = sheet(34, 7, 1, (g) => { for (const y of [2, 4]) { box_(g, 2, 31, y, y, "f"); for (let x = 4; x < 30; x += 3) { seg(g, x, y, x + 3, y - 2, "c"); seg(g, x + 1, y, x + 4, y + 2, "c"); } } for (const x of [8, 25]) box_(g, x, x + 1, 0, 6, "Y"); });
// A string of cut paper w px long: frames 0 hung right, 1 the wrong way up, 2 3 streaming in the wind, 4 edge on, as it is turned round.
// Each square: one flower cut in its middle and a toothed hem.
const FLAG = ["x", "y", "v", "e", "5"], FLAG_CUT = ["#######", "###.###", "##.#.##", "###.###", "#.###.#"];
const flags = (w) => sheet(w, 12, 5, (g, f) => {
  box_(g, 0, w - 1, 5, 5, "H");
  const n = Math.floor((w - 2) / 9), x0 = Math.round((w - n * 9 + 2) / 2);
  if (f === 4) { for (let k = 0; k < n; k++) { box_(g, x0 + k * 9, x0 + k * 9 + 6, 4, 4, FLAG[k % 5]); box_(g, x0 + k * 9, x0 + k * 9 + 6, 6, 6, FLAG[k % 5]); } return; }
  for (let k = 0; k < n; k++) for (let r = 0; r < 5; r++) {
    const y = f === 1 ? 4 - r : 6 + r - (f > 1 ? Math.floor(r / 2) : 0), dx = f > 1 ? Math.round(r * (f === 2 ? 0.7 : 1.2)) : 0;
    for (let i = 0; i < 7; i++) if (FLAG_CUT[r][i] === "#") put(g, x0 + k * 9 + i + dx, y, FLAG[k % 5]);
  }
});
const wallRows = (w) => sheet(w, 20, 1, (g) => { box_(g, 0, w - 1, 0, 19, "z"); box_(g, 0, w - 1, 0, 1, "m"); for (let y = 6; y < 20; y += 5) box_(g, 0, w - 1, y, y, "m"); for (let x = 5; x < w; x += 10) { box_(g, x, x, 2, 5, "m"); box_(g, x + 4, x + 4, 7, 10, "m"); box_(g, x, x, 12, 15, "m"); } });
const CAT = sheet(11, 10, 4, (g, f) => { // sits, its head bent to look down to the left; 1 the tail up, 2 eyes shut, 3 an ear turned
  box_(g, 4, 8, 4, 9, "H"); box_(g, 5, 9, 6, 9, "H"); seg(g, 9, 9, 10, f === 1 ? 4 : 7, "H");
  box_(g, 1, 5, 2, 5, "H"); put(g, 1, 1, "H"); put(g, f === 3 ? 6 : 5, f === 3 ? 2 : 1, "H"); put(g, 2, 3, f === 2 ? "o" : "y"); put(g, 4, 3, f === 2 ? "o" : "y"); put(g, 2, 5, "t");
});
const DOG = sheet(17, 12, 4, (g, f) => { // facing right: 0 1 walk, 2 head up, 3 drinking
  const low = f === 3, hy = low ? 5 : 1;
  box_(g, 3, 11, 4, 8, "l"); seg(g, 3, 4, 1, f % 2 ? 2 : 1, "l");
  const s = f === 1 ? 1 : 0;
  for (const x of [3 + s, 5 - s, 9 + s, 11 - s]) box_(g, x, x, 9, 11, "b");
  box_(g, 11, 14, hy + 2, hy + 5, "l"); box_(g, 10, 12, 4, 7, "l"); box_(g, 14, 16, hy + 4, hy + 5, "l"); put(g, 16, hy + 4, "k"); box_(g, 11, 12, hy + 1, hy + 4, "b"); put(g, 13, hy + 3, "k");
});
const DOOR = (w) => sheet(w, 42, 1, (g) => {
  const r = (w - 1) / 2;
  for (let x = 0; x < w; x++) {
    const y = Math.round(11 - 11 * Math.sqrt(Math.max(0, 1 - ((x - r) / r) ** 2)));
    box_(g, x, x, y, y + 3, "C");
    if (x < 4 || x > w - 5) box_(g, x, x, y, 41, "C");
  }
  for (let y = 14; y < 42; y += 6) { box_(g, 0, 3, y, y, "Y"); box_(g, w - 4, w - 1, y, y, "Y"); }
});
const PUFF = [[".ooo.", "oAAAo", ".ooo."]]; // 10 by 6 px with its edge
const PUFF_PAL = { o: "#7e93ad", A: "#f3f9ff" };
const SHOUT = sheet(7, 5, 1, (g) => { seg(g, 0, 2, 1, 4, "y"); seg(g, 3, 0, 3, 3, "y"); seg(g, 6, 2, 5, 4, "y"); });
const ASK = sheet(3, 5, 1, (g) => { box_(g, 0, 2, 0, 0, "y"); put(g, 2, 1, "y"); put(g, 1, 2, "y"); put(g, 1, 4, "y"); });
const PETAL = sheet(2, 2, 1, (g) => { box_(g, 0, 1, 0, 1, "x"); put(g, 1, 0, "t"); });
// The cord wound round the arch's foot, tied with two loose ends.
const CORD = sheet(10, 8, 2, (g, f) => { box_(g, 3, 7, 0, 3, "Y"); box_(g, 3, 7, 2, 2, "8"); if (f) { box_(g, 2, 4, 0, 2, "y"); box_(g, 1, 1, 2, 7, "Y"); seg(g, 3, 3, 3, 6, "Y"); } });
// The plastic sheet's end tied down to the arch's post (the left one; mirrored for the right).
const GUY = sheet(6, 10, 1, (g) => { seg(g, 0, 0, 4, 7, "A"); box_(g, 3, 5, 7, 8, "Y"); put(g, 3, 9, "Y"); });
const AFLOAT = sheet(4, 2, 1, (g) => { box_(g, 0, 2, 0, 1, "x"); put(g, 1, 0, "W"); put(g, 3, 1, "x"); });
const SPLASH = sheet(9, 5, 1, (g) => { [[0, 2], [2, 0], [4, 3], [6, 0], [8, 2]].forEach(([x, y]) => box_(g, x, x, y, y + 1, "v")); });

// ---- the layout on a card (art px from the scene's left)
const STAGES = {
  wide: { w: 146, well: 0, table: [19, 94], arch: [18, 96], pots: { pink: 18, green: 27, white: 36, brown: 45, red: 72 }, home: { t: 22, b: 59, g: 89 }, front: 103, tub: 72, pail: 42, shelf: 62, bowl: 63, jug: 82, blooms: 52 },
  mid: { w: 91, well: 0, table: [17, 69], arch: [18, 70], pots: { green: 27, white: 36, red: 45 }, home: { g: 64 }, front: 78, tub: 28, pail: 53, shelf: 17, bowl: 45, jug: 55, blooms: 38 },
  small: { w: 48, table: [1, 29], arch: [2, 30], pots: { red: 2 }, home: { g: 21 }, front: 35, bowl: 16, jug: 12, blooms: 9 },
};
const OFF = 6; // art px free at either side of the scene, inside the box
const BOXH = 92;
const stageFor = (w) => (w >= 262 ? "wide" : w >= 180 ? "mid" : w >= 130 ? "small" : null);
// Art px free behind the front of the queue on a card w px wide; the queue's spacing there.
const roomFor = (w, front = STAGES.wide.front) => (w - 22) / 2 - front;
const spacing = (w) => Math.max(8, Math.min(12, Math.floor((roomFor(w) - 9) / 3)));

const art = (frames, o) => ({ frames, pal: SM_PAL, ...o });
const pad = (f) => [...f, ...Array(19 - f.length).fill(f[4])]; // as many frames as a guest has: the sweeper changes between the two sheets
const over = (frames) => art(frames, { ring: false });
const ART = {};
for (const v of VARIANTS) {
  for (const [n, o] of Object.entries(GUESTS)) for (const f of FILLS(n)) ART[`${n}_${f}_${v}`] = art(guestFrames({ ...o, variant: v }, f));
  for (const [n, o] of Object.entries(SERVERS)) ART[`s${n}_${v}`] = art(serverFrames({ ...o, variant: v }));
  for (const f of ["empty", "water"]) ART[`toddler_${f}_${v}`] = art(toddlerFrames({ ...TODDLER, variant: v }, f));
  ART[`jug_${v}`] = art(roundFrames({ ...SERVERS.g, variant: v }, "jug"));
  ART[`tray_${v}`] = art(roundFrames({ ...SERVERS.b, variant: v }, "tray"));
}
Object.assign(ART, {
  ...Object.fromEntries(VARIANTS.map((variant) => {
    const o = { ...GUESTS.sweeper, variant }, P = (arm, x) => person(o, { arm, item: "broom", ...x });
    return [`broomer_${variant}`, art(pad([...[0, 1, 2, 3].map((walk) => P("hold", { walk })), P("hold"), P("low")]))];
  })),
  ...Object.fromEntries(COLOURS.map((c) => [`pot_${c}`, art(potFrames(c))])),
  step: art(sheet(58, 5, 1, (g) => { box_(g, 0, 57, 0, 4, "m"); box_(g, 0, 57, 0, 0, "z"); for (let x = 9; x < 58; x += 10) box_(g, x, x, 1, 4, "j"); })), jug: art(JUG), finger: art(FINGER), blooms: art(BLOOMS), lid: art(LID), well: art(WELL), tub: art(TUB), pail: art(PAIL), bowl: art(BOWL), shelf: art(SHELF), cupRest: art(CUPREST),
  broom: art(sheet(8, 24, 1, (g) => { seg(g, 6, 0, 3, 19, "Y"); box_(g, 1, 4, 19, 19, "d"); box_(g, 0, 4, 20, 23, "l"); })),
  ...Object.fromEntries(Object.entries(STAGES).flatMap(([k, s]) => {
    const half = (s.arch[1] - s.arch[0]) >> 1, w = s.table[1] - s.table[0];
    return [[`arch_${k}`, art(halfArch(half))], [`flags_${k}`, art(flags(2 * half - 4))], [`table_${k}`, art(tableRows(w, false))], [`cloth_${k}`, art(tableRows(w, true))], [`door_${k}`, art(DOOR(2 * half + (k === "wide" ? 24 : 8)))]];
  })),
  bundle: art(BUNDLE), wall: art(wallRows(58)), guy: art(GUY), cat: art(CAT), dog: art(DOG), petal: art(PETAL), cord: art(CORD), afloat: over(AFLOAT), splash: over(SPLASH),
  puffb: { frames: PUFF, pal: PUFF_PAL, ring: false }, shout: art(SHOUT), ask: art(ASK),
});
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
const SCENES = { small: ["street-night"], dawn: ["arch"], morning: ["making", "first-glass"], afternoon: ["giving", "queue"], dusk: ["last-drops"], night: ["street-night"] };
const slot = (ctx) => (smallHours(ctx) ? "small" : SCENES[ctx.phase] ? ctx.phase : "afternoon");
const sceneOf = (ctx) => SCENES[slot(ctx)];
// n: how many sequences of this part of the day came before. The morning: making once, then first-glass; the afternoon in turn.
const sceneAt = (ctx, n) => { const l = sceneOf(ctx); return slot(ctx) === "morning" ? l[Math.min(n, l.length - 1)] : l[n % l.length]; };
function planOf(ctx) {
  const f = ctx.family, storm = f === "storm", rain = f === "rain", snow = f === "snow";
  const t = Number.isFinite(ctx.temperature) ? ctx.temperature : null;
  const cold = snow || (t != null ? t < 10 : ctx.band === "cold" || ctx.band === "freezing");
  const hot = !cold && (t != null ? t >= 28 : ctx.band === "hot");
  return {
    slot: slot(ctx), rain, storm, snow, cold, hot, fog: f === "fog", wind: windOf(ctx) === 2 && !storm,
    variant: rain || storm ? "hood" : cold ? "cold" : "",
    speed: storm ? 110 : 60,
    queue: cold ? 2 : hot ? 6 : 4,
  };
}
// Which of the queue comes to the front in the giving that follows `n` earlier ones; every fourth is the traveller again.
const TRAVELLER = { name: "traveller" }; // the stranger of the day
const firstOf = (n) => [TRAVELLER.name, "postman", "builder", "sweeper"][n % 4];
// The pots' level after n givings: 0 brim full, never more than 4 (half).
const levelAfter = (n) => Math.min(4, n);

// ---- the stall (one decoration; its people are drawn in it)
const fresh = (P, st) => ({
  st, arch: P.slot === "small" ? "bundle" : P.slot === "night" ? "none" : P.slot === "dawn" ? 0 : 3, fl: P.slot === "dawn" ? [0, 0] : [4, 4], sheet: P.slot === "dawn" ? 0 : 1, flags: P.slot === "dawn" || P.slot === "night" || P.slot === "small" ? -1 : P.wind ? 2 : 0,
  pots: P.slot === "morning" || P.slot === "afternoon" || P.slot === "dusk", level: {}, fill: 5, tipped: false, noLadle: null, open: null, busy: {}, petals: {}, jug: true, dipped: null, lean: 7, blooms: P.slot === "dawn" ? 3 : null,
  cloth: P.slot === "small" || P.slot === "night" || P.slot === "dawn" ? 0 : 1, table: P.slot !== "small", well: P.slot !== "small", cup: P.slot === "night",
  ties: 0, tying: false, wall: P.slot === "small" || P.slot === "night" || P.slot === "morning" || (P.hot && P.slot === "afternoon" && st === "wide"), dark: P.slot === "small" || P.slot === "night", cat: 0, bare: {}, shelfOff: 0, ice: P.hot && P.slot === "afternoon" ? 1 : 0, broom: false,
  tub: P.slot === "morning" || P.slot === "afternoon", pail: P.slot === "afternoon" || P.slot === "morning", bowl: P.slot === "afternoon" || P.slot === "dusk",
  sv: {}, shade: P.hot && P.slot === "afternoon",
});
const px2 = (a) => (OFF + a) * 2;
function drawStall(box) {
  const S = sprites(), d = box.data, s = d.spots.find((k) => k.el === box.card.el);
  if (!s) { box.el.innerHTML = ""; return; }
  const P = d.P, v = s.v, G = STAGES[v.st], H = box.h, Q = [];
  s.x0 = box.x; s.top = box.card.top;
  const at = (sp, f, x, y, o) => Q.push(frameHtml(sp, f, x, H - sp.h - y * 2, o));
  const thing = (name, ax, y = 0, f = 0, o) => at(S[name], f, px2(ax) - 2, y, o);
  const div = (ax, y, w, h, css, what) => Q.push(`<div data-sm="${what}" style="position:absolute;left:${px2(ax)}px;top:${H - (y + h) * 2}px;width:${w * 2}px;height:${h * 2}px;${css}"></div>`);
  const [a0, a1] = G.arch, half = (a1 - a0) >> 1, end = Math.floor(box.w / 2) - OFF - 2; // the last art px on the card
  // the street's wall, in one place: behind where people wait
  const wx = G.front + 8, ww = Math.min(58, end - wx);
  if (v.wall && ww > 7) {
    const cut = `clip-path:inset(0 ${ww < 58 ? (59 - ww) * 2 : 0}px 0 0)`;
    thing("wall", wx, 0, 0, { attrs: 'data-sm="wall"', style: `${cut}${v.dark ? ";filter:brightness(.8)" : ""}` });
    if (ww < 58) div(wx + ww, 0, 1, 21, "background:#33201f", "wallend");
    if (v.dark) thing("cat", wx + Math.min(22, ww - 12), 20, v.cat, { attrs: `data-sm="cat" data-f="${v.cat}"` });
    if (v.shade) { div(wx - 1, 0, ww + 2, 28, "background:rgba(40,40,90,.18)", "shade"); thing("step", wx, 0, 0, { attrs: 'data-sm="step"', style: cut }); }
  }
  if (v.arch === "bundle") thing("bundle", Math.min(wx + 4, end - 36), 0, 0, { attrs: 'data-sm="bundle"' });
  const arch = (l, k, lean) => { // on stage k's measure; lean: bent by the storm
    const sp = S[`arch_${k}`], w = STAGES[k].arch[1] - STAGES[k].arch[0], n = Q.length, f = v.arch < 3 ? [v.arch, v.arch] : v.fl.map((c) => 3 + c);
    at(sp, f[0], px2(l) - 6, 0, { attrs: 'data-sm="arch"' });
    at(sp, f[1], px2(l + w) + 6 - sp.w, 0, { flip: true, attrs: 'data-sm="arch"' });
    if (lean) Q.push(`<div data-sm="outside" style="position:absolute;inset:0;transform-origin:0 100%;transform:skewX(${-lean}deg)">${Q.splice(n).join("")}</div>`);
  };
  if (P.storm && typeof v.arch === "number") {
    const sp = S[`door_${v.st}`], w = sp.from ? sp.from.frames[0][0].length : sp.w / 2 - 2;
    // the palm arch left outside, beside the doorway, bending
    if (v.arch === 3 && P.slot !== "dawn") { const k = v.st === "wide" && end > 166 ? "mid" : "small", aw = STAGES[k].arch[1] - STAGES[k].arch[0]; arch(Math.min(a0 + w, end - aw - 12), k, v.lean); }
    div(a0 - 2, 0, w - 4, 40, "background:rgba(70,55,45,.35);border-radius:50% 50% 0 0/22px 22px 0 0", "inside");
    at(sp, 0, px2(a0 - 4) - 2, 0, { attrs: 'data-sm="door"' });
    if (P.slot === "dawn" && v.arch > 0) arch(a0, v.st);
  } else if (typeof v.arch === "number" && v.arch > 0) arch(a0, v.st);
  if (v.flags >= 0) {
    // while it is strung across, the string runs from the left post to the hand of the one who carries it
    const by = v.strung && v.sv[v.strung], l = by ? Math.max(4, by.x + 5 - (a0 + 2)) : 0, full = 2 * half - 4;
    const drop = by ? Math.max(0, 32 - (by.y + (by.pose === "hook" ? 23 : 22))) * (v.sag != null ? v.sag : 1) : 0;
    const style = by ? `transform-origin:0 13px;transform:skewY(${(Math.atan(drop / l) * 180 / Math.PI).toFixed(1)}deg);clip-path:inset(0 ${Math.max(0, full - l) * 2}px 0 0)` : "";
    thing(`flags_${v.st}`, a0 + 2, 26, v.flags, { attrs: `data-sm="flags" data-f="${v.flags}" data-w="${by ? Math.min(1, l / full).toFixed(2) : 1}"`, style });
  }
  for (let i = 0; i < v.ties; i++) thing("cord", a0 - 5, 27 + i * 5, v.tying && i === v.ties - 1 ? 0 : 1, { attrs: `data-sm="cord" data-tied="${v.tying && i === v.ties - 1 ? 0 : 1}"` });
  if (P.rain && typeof v.arch === "number" && v.sheet > 0) {
    const w = (2 * half + 12) * 2;
    Q.push(`<div data-sm="sheet" style="position:absolute;left:${px2(a0 - 6)}px;top:${H - 92}px;width:${Math.round(w * v.sheet)}px;height:18px;overflow:hidden"><div style="box-sizing:border-box;width:${w}px;height:18px;background:rgba(140,190,235,.5);border:2px solid #7da7cf;clip-path:polygon(0 45%,12% 0,88% 0,100% 45%,100% 100%,94% 65%,80% 100%,64% 65%,50% 100%,36% 65%,20% 100%,6% 65%,0 100%)"></div></div>`);
    thing("guy", a0 - 6, 28, 0, { attrs: 'data-sm="guy"' });
    if (v.sheet === 1) thing("guy", a1 + 1, 28, 0, { flip: true, attrs: 'data-sm="guy"' });
  }
  if (v.well && G.well != null) thing("well", G.well, 0, P.snow ? 1 : 0, { attrs: `data-sm="well" data-snow="${P.snow ? 1 : 0}"` });
  // the stall's people, behind the table; the one who walks past another goes behind
  const people = (front) => Object.entries(v.sv).filter(([, m]) => !!m.front === front).sort((a, b) => (b[1].back ? 1 : 0) - (a[1].back ? 1 : 0)).forEach(([k, m]) => {
    const sp = S[`s${k}_${m.variant != null ? m.variant : P.variant}`];
    at(sp, SNAMES.indexOf(m.pose), px2(m.x) - sp.w / 2, m.y || 0, { flip: m.d < 0, attrs: `data-sm="server" data-k="${k}" data-y="${m.y || 0}" data-pose="${m.pose}"`, style: m.op != null ? `opacity:${m.op}` : "" });
  });
  people(false);
  if (v.table) {
    thing(`table_${v.st}`, G.table[0], 0, 0, { attrs: `data-sm="table" data-cloth="${v.cloth}"` });
    // the cloth, as far as it is spread from whoever draws it along: the teacher at the left end, the girl at the right
    const off = Math.round((1 - v.cloth) * (G.table[1] - G.table[0])) * 2;
    if (v.cloth) thing(`cloth_${v.st}`, G.table[0], 0, 0, { attrs: 'data-sm="cloth"', style: off ? `clip-path:inset(0 ${v.st === "wide" ? off : 0}px 0 ${v.st === "wide" ? 0 : off}px)` : "" });
  }
  if (v.pots) Object.entries(G.pots).forEach(([c, x]) => {
    if (v.held === c) return; // in the boy's hands
    const empty = v.tipped && c === "white", lv = v.level[c] != null ? v.level[c] : v.fill, f = empty ? 5 : lv;
    const tip = v.tipped ? "transform-origin:80% 100%;transform:rotate(34deg)" : "";
    thing(`pot_${c}`, x, 6, f + (v.noLadle === c || v.busy[c] ? 0 : 6), { attrs: `data-sm="pot" data-c="${c}" data-level="${f}" data-tip="${v.tipped ? 1 : 0}"`, style: tip });
    if (P.rain && v.open !== c && !v.bare[c]) thing("lid", x, 10, 0, { attrs: 'data-sm="lid"' });
    if (v.petals[c]) thing("afloat", x + 4, 12, 0, { attrs: 'data-sm="petal"' });
    if (v.dipped === c) thing("finger", x + 3, 11, 0, { attrs: 'data-sm="finger"' });
  });
  if (v.table && G.shelf != null && (v.st === "wide" || v.st === "mid") && P.slot === "afternoon") thing("shelf", G.shelf, 2, v.shelfOff, { attrs: `data-sm="shelf" data-off="${v.shelfOff}"` });
  if (v.pots && v.jug) thing("jug", G.jug, 6, 0, { attrs: 'data-sm="jug"' });
  if (v.blooms != null) thing("blooms", G.blooms, 6, v.blooms, { attrs: `data-sm="blooms" data-n="${v.blooms}"` });
  if (v.cup) thing("cupRest", G.well + 5, 10, 0, { attrs: 'data-sm="cup"' });
  if (v.arch === 0) arch(a0, v.st);
  if (v.tub && G.tub != null) thing("tub", G.tub, 0, v.ice, { attrs: `data-sm="tub" data-half="${v.ice}"` });
  if (v.pail && G.pail != null) thing("pail", G.pail, 0, 0, { attrs: 'data-sm="pail"' });
  if (v.bowl) thing("bowl", G.bowl, 0, 0, { attrs: 'data-sm="bowl"' });
  if (v.broom) thing("broom", v.broom - 2, 0, 0, { attrs: 'data-sm="broom"', style: "transform-origin:50% 100%;transform:rotate(14deg)" });
  people(true);
  box.el.style.filter = P.fog ? "saturate(1.7) contrast(1.15)" : "";
  box.el.dataset.seq = v.seq || "";
  box.el.innerHTML = Q.join("");
}
// The stall on a card: → the decoration, or null.
function stallFor(run, P) {
  const st = run.sm || (run.sm = { els: new Set() });
  if (!st.d || st.d.dead) {
    const cards = DECOR.forDecor(run.owner).filter((c) => c.width >= 130 && c.room >= BOXH);
    if (!cards.length) return null;
    const wide = cards.filter((c) => c.width >= 262), mid = cards.filter((c) => c.width >= 180), pool = wide.length ? wide : mid.length ? mid : cards;
    const kind = stageFor(pool[0].width), spot = { w: (STAGES[kind].w + 2 * OFF) * 2, up: BOXH - 2 };
    // the card where the stall covers the least of what is drawn above it
    const cost = (c) => blankCost(c, spotNeed(spot)), seen = upperCards(pool, 130, 0.95);
    const had = pool.find((c) => st.els.has(c.el)), c = had || blankFirst((seen.length ? seen : pool).slice().sort((a, b) => cost(a) - cost(b)), spot)[0];
    if (!c) return null;
    st.els.add(c.el);
    const k = stageFor(c.width);
    st.d = run.decorate({
      id: "sam-stall", zone: "top", h: BOXH, inset: 0, sink: 2,
      data: { P, spots: [{ el: c.el, v: fresh(P, k), width: c.width }] },
      pick: (cs, d) => cs.filter((x) => d.data.spots.some((s) => s.el === x.el)),
      draw: drawStall, grow: (box) => fadeIn(box, 600), leave: fadeOut,
    });
  }
  return st.d;
}

// ---- the scenes on a card
const redraw = (X) => { if (X.d && !X.d.dead) DECOR.redraw(X.d); };
const set = (X, o) => { Object.assign(X.v, o); redraw(X); };
const sv = (X, k, o) => { if (!X.v.sv[k]) return; Object.assign(X.v.sv[k], o); redraw(X); };
const pose = (X, k, p, d) => sv(X, k, d ? { pose: p, d } : { pose: p });
const server = (X, k, x, o) => ({ x: x != null ? x : X.G.home[k], pose: "idle", d: 1, y: 0, ...o });
const TABLE_TOP = 6; // at dawn, on the bare boards, whoever ties things high up stands on the table
const wait = async (X, ms) => { await $(X.C.wait(ms)); };
// One of the stall's people walks to x, in steps.
async function step(X, k, x, o = {}) {
  const m = X.v.sv[k];
  if (!m) return;
  const x0 = m.x, n = Math.max(1, Math.round(Math.abs(x - x0) / 3));
  for (let i = 1; i <= n; i++) {
    sv(X, k, { x: Math.round(x0 + ((x - x0) * i) / n), pose: o.walk ? o.walk + (i % 2) : o.pose || (i % 2 ? "walk0" : "walk1"), d: Math.sign(x - x0) || m.d, back: !!o.back });
    await wait(X, 90);
  }
  sv(X, k, { pose: o.pose || "idle", back: false });
}
// screen x of a scene's art x
const sx = (X, a) => X.s.x0 + px2(a);
// Up onto the table and down again, a little at a time.
async function raise(X, k, y) {
  for (const m = X.v.sv[k]; m && m.y !== y;) { sv(X, k, { y: m.y + Math.sign(y - m.y) * Math.min(2, Math.abs(y - m.y)) }); await wait(X, 60); }
}
const mark = (X, name, a, y, o) => rise(X.run, X.run.stage, sprites()[name], sx(X, a), X.y - y * 2, { up: 2, dx: 0, ms: 1100, ...o });
// the cut paper streams in the wind; the arch left outside bends in the storm
function streaming(X) {
  if (!X.P.wind && !X.P.storm) return;
  const flap = () => {
    if (X.over || X.C.halted || X.run.dead) return;
    if (X.P.storm) set(X, { lean: 20 - X.v.lean });
    else if (X.v.flags === 2 || X.v.flags === 3) set(X, { flags: 5 - X.v.flags });
    X.run.later(420, flap);
  };
  flap();
}
// While a card's picture v stays as it is: tick() every now and then, each time giving the pause to the next.
function whileStill(X, tick) {
  const { run, d, s, v } = X;
  const go_ = () => { if (run.dead || d.dead || s.v !== v) return; run.later(tick(), go_); };
  go_();
}
// The cat on the wall: a blink, an ear, the tail.
const CAT_LIFE = [[0, 1900], [2, 180], [0, 1500], [1, 420], [0, 380], [1, 420], [0, 1700], [3, 260], [0, 240], [3, 260]];
function catLife(X) { let i = 0; whileStill(X, () => { const [cat, ms] = CAT_LIFE[i++ % CAT_LIFE.length]; set(X, { cat }); return ms; }); }
// Nobody at the front: the girl wipes the table's end, until the next scene has people for her.
const WIPES = ["wipe", "wipe0", "wipe1", "wipe0", "wipe1", "wipe0", "wipe", "idle", "idle", "idle"];
function wiping(X) { let i = 0; whileStill(X, () => { pose(X, "g", WIPES[i++ % WIPES.length], 1); return 380; }); }
// Breath in the freezing cold: a small puff that starts beside the mouth (x, y in parent), towards d, and goes up between the heads.
function puffOut(X, parent, x, y, d) {
  const sp = sprites().puffb, el = frameEl(sp, 0, x + d * 13 - sp.w / 2, y - sp.h / 2, { attrs: 'data-sm="breath"' });
  parent.appendChild(el);
  const at = (k) => `translate(${Math.round(d * 3 * k)}px,${Math.round(-14 * k)}px)`;
  X.run.fx(el, [{ transform: at(0), opacity: 0 }, { transform: at(0.2), opacity: 1, offset: 0.2 }, { transform: at(0.7), opacity: 1, offset: 0.7 }, { transform: at(1), opacity: 0 }], { duration: 1100, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
const mouthOf = (kind) => (kind === "toddler" ? 13 : kind === "child" ? 21 : 17); // px under the top of the figure
// the stall's people
function breathing(X) {
  if (X.ctx.band !== "freezing") return;
  let i = 0;
  const puffs = () => {
    if (X.over || X.C.halted || X.run.dead) return;
    const ks = Object.keys(X.v.sv), k = ks[i++ % Math.max(1, ks.length)], m = X.v.sv[k];
    if (m && !m.hush && !["mouth", "pot", "walk0", "walk1"].includes(m.pose) && !/^(bucket|carry|setdown)/.test(m.pose)) {
      const kind = SERVERS[k].kind || "adult";
      puffOut(X, X.run.stage, sx(X, m.x), X.y - (m.y + KIND[kind].h + 1) * 2 + mouthOf(kind), m.d);
    }
    X.run.later(700, puffs);
  };
  puffs();
}
// a guest's goes along with him as he walks; none while he drinks
function exhales(X, a) {
  if (X.ctx.band !== "freezing") return;
  let next = performance.now() + Math.random() * 900;
  follow(X.run, a.el, () => {
    const now = performance.now();
    if (now < next || a.mute || !shown(a.el)) return;
    next = now + 1500;
    puffOut(X, a.el, a.w / 2, mouthOf(a.name), a.d);
  }, 200);
}
// A guest: an actor who walks in at the card's end.
function guest(X, name, fill = "empty") {
  const S = X.S, P = X.P, tod = name === "toddler";
  const sheetOf = (f) => S[`${name}_${f}_${P.variant}`];
  const a = X.C.actor(sheetOf(fill), name, {
    speed: tod ? P.speed * 0.8 : P.speed,
    dress: (el) => { LOOKS.dress(X.run, el, X.look, { umbrella: P.rain && (name === "postman" || name === "builder") ? [-4, -8] : null, sweat: false }); },
  });
  a.name = name; a.fill = fill; a.sheetOf = sheetOf;
  exhales(X, a);
  return a;
}
const refill = (X, a, fill) => { a.fill = fill; X.C.swap(a, a.sheetOf(fill)); };
const fade = (X, a, from, to, ms = 450) => X.run.fx(a.el, [{ opacity: from }, { opacity: to }], { duration: ms, fill: "forwards" });
// Enter at the card's right end and walk to px x.
async function enter(X, a, x, delay = 0) {
  const far = Math.max(x + 14, Math.min(X.card.r - 10, x + 90));
  X.C.place(a, far, X.y - (a.lift || 0), -1);
  a.el.style.opacity = "0";
  await wait(X, delay);
  fade(X, a, 0, 1);
  await $(X.C.walk(a, null, x));
  X.C.pose(a, a.name === "toddler" ? 4 : GF.stand, -1);
}
// Walk to px x, then face d.
async function go(X, a, x, d = -1) {
  await $(X.C.walk(a, null, x));
  X.C.pose(a, a.name === "toddler" ? 4 : GF.stand, d);
}
// Off along the pavement, behind those who wait, and gone at the card's right end (short: px before it, for one who walks behind another).
async function goOff(X, a, delay = 0, short = 0) {
  await wait(X, delay);
  const to = Math.max(a.x + 20, Math.min(X.card.r - 8, sx(X, X.G.front) + 330) - short), ms = (Math.abs(a.x - to) / a.speed) * 1000;
  X.run.later(Math.max(0, ms - 350), () => fade(X, a, 1, 0, 350));
  await $(X.C.walk(a, null, to));
  fade(X, a, 0, 0, 1);
}
// Served: a few steps on to px x, where the glass is drunk, then off.
async function sipOff(X, a, x) {
  await go(X, a, Math.max(a.x + 10, x), 1);
  face(X, a, GF.out, 1);
  await wait(X, 300);
  await drink(X, a, 1500, 1);
  await wait(X, 300);
  await goOff(X, a);
}
const face = (X, a, f, d = -1) => X.C.pose(a, f, d);
// A short step to (x, y): down off the kerb along the wall, or up onto it.
async function shift(X, a, x, y) {
  if (a.y === y) return;
  await $(X.C.move(a.el, [X.C.at(a, a.x, a.y), X.C.at(a, x, y)], 260));
  X.C.place(a, x, y, a.d);
}
// The girl (or whoever ladles) dips at the pot of colour c and pours into the guest's glass.
async function ladle(X, a, c, o = {}) {
  const G = X.G, home = o.home != null ? o.home : G.home.g, x = G.pots[c] != null ? G.pots[c] : G.pots.red;
  const dipAt = x + 11, aside = c === "brown" && X.v.sv.b; // the boy makes room at the brown pot beside him
  if (aside) step(X, "b", 68, { back: true }).catch(() => {});
  pose(X, "g", "hold", -1);
  if (Math.abs(dipAt - X.v.sv.g.x) > 5) await step(X, "g", dipAt, { pose: "hold", back: true });
  set(X, { noLadle: c, open: c });
  sv(X, "g", { pose: `dip-${c}`, d: -1, back: false });
  await wait(X, 550);
  pose(X, "g", "hold");
  if (Math.abs(home - X.v.sv.g.x) > 2) await step(X, "g", home, { pose: "hold", back: true });
  pose(X, "g", "hold", 1);
  if (aside) step(X, "b", G.home.b, { back: true }).then(() => pose(X, "b", "idle", 1)).catch(() => {});
  face(X, a, GF.low); // held down to her, for she is small
  await wait(X, 250);
  pose(X, "g", `pour-${c}`, 1);
  await wait(X, 450);
  refill(X, a, c);
  face(X, a, GF.low);
  await wait(X, o.hold || 650);
  pose(X, "g", "idle", 1);
  set(X, { noLadle: null, open: null });
}
// The glass is emptied while it is at the mouth.
async function drink(X, a, ms = 1300, d = -1) {
  a.mute = true;
  face(X, a, GF.drink, d);
  await wait(X, ms * 0.6);
  refill(X, a, "empty");
  await wait(X, ms * 0.4);
  face(X, a, GF.stand, d);
  a.mute = false;
}
// The stall's people for a scene.
const staff = (X, o) => {
  const G = X.G;
  X.v.sv = Object.fromEntries(Object.entries(o || { t: {}, g: {}, b: {} }).filter(([k]) => G.home[k] != null).map(([k, m]) => [k, server(X, k, m.x, m)]));
};
// Who works at a pot with a bucket or a spoon stands dx to its left, facing right, or (side -1) to its right: on the smallest stage, where the
// pot is at the table's end, and on the widest from the second pot on, so that nobody works beside the model well.
const sideOf = (X, c) => (X.v.st === "small" || (X.v.st === "wide" && c !== "red") ? -1 : 1);
const beside = (X, c, dx, side = sideOf(X, c)) => X.G.pots[c] + (side > 0 ? -dx : 11 + dx);
// What stands on the stage as a scene opens; n: how many of its part of the day came before. Set in one go, so that nothing blinks between two scenes.
function opening(X, scene, n) {
  const { P, G, v } = X, wide = v.st === "wide", given = X.D.st.giving || 0;
  if (scene === "street-night") { staff(X, {}); return; }
  if (scene === "arch") {
    staff(X, wide ? { t: { x: 32, d: -1 }, g: { x: 45 }, b: { x: 68, pose: "paper" } } : { g: { x: G.arch[0] + 10 } });
    v.sv.m = { pose: "idle", x: G.arch[1] + 22, d: -1, y: 0, variant: P.variant };
  } else if (scene === "making") {
    Object.assign(v, { level: {}, fill: 5, ice: 0, pail: false, bare: Object.fromEntries(Object.keys(G.pots).map((c) => [c, true])) }); // no plates on them before they are ready
    if (wide) staff(X, { t: { pose: "carry", x: G.pots.red - 9, front: true }, g: { x: beside(X, "brown", 5, 1) }, b: P.cold ? {} : { x: G.tub + 16, front: true, d: -1 } });
    else staff(X, { g: { pose: "carry", x: beside(X, "red", 9), d: sideOf(X, "red"), front: true } }); // whoever pours stands in front of the table
  } else {
    staff(X);
    if (P.wind && P.slot === "afternoon") v.ties = Math.min(2, n); // tied again by those before
    v.fill = scene === "first-glass" ? 0 : scene === "last-drops" ? 4 : levelAfter(given);
    if (scene === "last-drops") { v.tipped = true; v.cloth = n === 0 || !wide ? 1 : 0; }
  }
}
// Petals off the bougainvillea fall into the pots and are fished out with the ladle; the arch tied again.
async function blown(X) {
  const { G, v } = X, sp = sprites().petal;
  const jobs = v.sv.t && v.sv.b ? [["t", "pink"], ["b", "brown"], ["g", "red"]] : Object.keys(G.pots).map((c) => ["g", c]);
  const fall = async (c, delay) => {
    const el = frameEl(sp, 0, sx(X, G.pots[c] + 5) - sp.w / 2, X.y - 25 - sp.h / 2, { attrs: 'data-sm="falling"' });
    el.style.opacity = "0";
    X.run.stage.appendChild(el);
    await wait(X, delay);
    await X.run.fx(el, [{ transform: "translate(-34px,-46px)", opacity: 0 }, { transform: "translate(-26px,-36px)", opacity: 1, offset: 0.2 }, { transform: "translate(-4px,-18px)", opacity: 1, offset: 0.65 }, { transform: "translate(0px,0px)", opacity: 1 }], { duration: 1500, fill: "both" }).finished.then(() => {}, () => {});
    set(X, { petals: { ...v.petals, [c]: true } });
    el.remove();
  };
  await Promise.all(jobs.map(([, c], i) => fall(c, i * 350)));
  await wait(X, 500);
  const fish = async (k, c) => {
    const d = -1;
    await step(X, k, G.pots[c] + 11, { back: true });
    set(X, { busy: { ...v.busy, [c]: true }, open: c });
    pose(X, k, `dip-${c}`, d);
    await wait(X, 600);
    set(X, { petals: { ...v.petals, [c]: false } });
    pose(X, k, "fish", d);
    await wait(X, 900);
    pose(X, k, "hold", d);
    await wait(X, 300);
    set(X, { busy: { ...v.busy, [c]: false }, open: null });
    await step(X, k, G.home[k], { back: true });
    pose(X, k, "idle", 1);
  };
  if (new Set(jobs.map(([k]) => k)).size > 1) await Promise.all(jobs.map(([k, c]) => fish(k, c)));
  else for (const [k, c] of jobs) await fish(k, c);
  // the arch tied a second time: a cord from under the table, wound round its foot and knotted
  const k = v.sv.t ? "t" : "g";
  pose(X, k, "low", 1);
  await wait(X, 400);
  pose(X, k, "coil", -1);
  await wait(X, 300);
  await step(X, k, G.arch[0] + 6, { pose: "coil", back: true });
  sv(X, k, { pose: "cord", d: -1 });
  await wait(X, 400);
  set(X, { ties: v.ties + 1, tying: true });
  for (let i = 0; i < 3; i++) { pose(X, k, "cordlow"); await wait(X, 300); pose(X, k, "cord"); await wait(X, 300); }
  set(X, { tying: false });
  pose(X, k, "reach");
  await wait(X, 600);
  await step(X, k, G.home[k], { back: true });
  pose(X, k, "idle", 1);
}

// ---- giving: the heart
async function giving(X) {
  const { P, G } = X, n = X.D.st.giving || 0, v = X.v;
  diaryMark(X.D, "giving", n + 1);
  const who = firstOf(n), first = who === "traveller", lv = levelAfter(n);
  const wide = v.st === "wide", at = (c) => sx(X, G.front + c);
  // the queue: the front, then those behind; the toddler beside its mother
  const room = roomFor(X.card.width), names = [who, "old", "mother", who === "postman" ? "traveller" : "postman"].slice(0, !wide ? 1 : P.cold || room < (P.hot ? 33 : 25) ? 2 : room < (P.hot ? 60 : 33) ? 3 : 4);
  if (names.length === 2) names[1] = "mother";
  if (wide && P.rain && room >= 46 && who !== "builder") names.push("builder");
  const sp = P.cold && room >= 24 ? 15 : names.length > 4 ? 9 : P.hot ? (room < 60 ? 8 : 10) : X.sp;
  const extra = wide && P.hot ? ["builder", "sweeper"].slice(0, room < 60 ? 1 : 2).map((nm) => guest(X, nm === who ? "postman" : nm)) : [];
  const Q = names.map((nm) => guest(X, nm, nm === "traveller" && first ? "none" : "empty"));
  // in the heat two more stand in the shade, on the wall's step, beyond the others; one where the card has no room for two
  const back = (i) => Math.min(X.card.r - 20 - (extra.length > 1 ? 2 - i : 0) * 21, at(3 * sp + 20) + i * 21);
  extra.forEach((a) => { a.lift = 10; });
  const mother = Q.find((a) => a.name === "mother"), kid = mother ? guest(X, "toddler") : null;
  // where each of a list stands, art px behind the front
  const places = (list) => { let c = 0; return new Map(list.flatMap((a) => { const was = c; c += sp; if (a !== mother) return [[a, was]]; c += 9; return [[a, was], [kid, was + 9]]; })); };
  const line = [...places(Q)];
  await Promise.all([
    ...line.map(([a, c], i) => enter(X, a, at(c), i * 120)),
    ...extra.map((a, i) => enter(X, a, back(i), 500 + i * 150)),
  ]);
  if (P.wind) await blown(X);
  await wait(X, 500);
  const main = Q[0];
  // the front one
  if (first && wide) {
    // a glass from the spare shelf: which one?
    main.mute = true; sv(X, "b", { hush: true });
    pose(X, "b", "upglass", 1); set(X, { shelfOff: 1 });
    await wait(X, 350);
    mark(X, "ask", v.sv.b.x - 7, 19);
    await wait(X, 550);
    face(X, main, GF.point);
    await wait(X, 900);
    pose(X, "b", "give", 1);
    face(X, main, GF.stand);
    await go(X, main, sx(X, v.sv.b.x + 12));
    face(X, main, GF.take);
    await wait(X, 500);
    refill(X, main, "empty");
    face(X, main, GF.out);
    pose(X, "b", "hand");
    await wait(X, 250);
    sv(X, "b", { pose: "idle", hush: false });
    await go(X, main, at(0));
  } else {
    if (first) {
      if (G.shelf != null) { await step(X, "g", G.shelf + 9, { back: true }); set(X, { shelfOff: 1 }); await step(X, "g", G.home.g, { pose: "upglass", back: true }); }
      pose(X, "g", "upglass", 1);
      mark(X, "ask", v.sv.g.x - 7, 19);
      await wait(X, 500);
    }
    face(X, main, GF.point);
    await wait(X, 800);
    if (first) { pose(X, "g", "give", 1); await wait(X, 300); face(X, main, GF.take); await wait(X, 300); refill(X, main, "empty"); await wait(X, 200); pose(X, "g", "idle"); }
  }
  await ladle(X, main, GUESTS[who].drink, { hold: 400 });
  await drink(X, main, 1700);
  // the coin: waved away
  const waver = wide ? "t" : "g";
  const washX = wide ? G.pail + 17 : G.front;
  const toWash = go(X, main, sx(X, washX));
  if (wide) step(X, "b", 76, { back: true }).catch(() => {}); // out from behind him
  const out_ = async () => { await step(X, "t", 18, { back: true }); sv(X, "t", { front: true }); await step(X, "t", washX - 18); pose(X, "t", "idle", 1); };
  if (wide) await Promise.all([toWash, out_()]);
  else await toWash;
  face(X, main, GF.pocket);
  await wait(X, 700);
  if (!first) { face(X, main, GF.coin); await wait(X, 500); }
  for (let i = 0; i < 4; i++) { pose(X, waver, i % 2 ? "wave2" : "wave1", 1); await wait(X, 300); }
  face(X, main, GF.cap);
  await wait(X, 800);
  pose(X, waver, "idle");
  face(X, main, GF.stand);
  if (first) {
    // washes the tumbler himself and sets it back upside down
    if (G.pail != null) {
      const make = wide ? (async () => { await step(X, "t", washX - 28); pose(X, "t", "idle", 1); })() : step(X, "g", G.pail - 14, { back: true }); // room at the bucket
      await Promise.all([go(X, main, sx(X, G.pail + 12)), make]);
      main.mute = true;
      for (let i = 0; i < 3; i++) { face(X, main, GF.dip); await wait(X, 200); mark(X, "splash", G.pail + 4, 5, { up: 4, ms: 500 }); await wait(X, 400); face(X, main, GF.lift); await wait(X, 350); }
      main.mute = false;
      if (!wide) { await go(X, main, sx(X, washX)); await step(X, "g", G.home.g, { back: true }); }
    }
    if (wide) {
      face(X, main, GF.stand);
      main.mute = true; sv(X, "t", { hush: true }); // face to face: no breath on each other
      await go(X, main, sx(X, G.shelf - 6), 1);
      face(X, main, GF.low, 1);
      await wait(X, 600);
      set(X, { shelfOff: 0 });
      refill(X, main, "none");
      face(X, main, GF.low, 1);
      await wait(X, 400);
    } else {
      // or hands it back over the table
      face(X, main, GF.out);
      await wait(X, 300);
      pose(X, "g", "give", 1);
      refill(X, main, "none");
      await wait(X, 300);
      if (G.shelf != null) await step(X, "g", G.shelf + 9, { pose: "upglass", back: true });
      else { pose(X, "g", "low"); await wait(X, 300); }
      set(X, { shelfOff: 0 });
      pose(X, "g", "low", -1);
      await wait(X, 300);
    }
  }
  const home_ = async () => { await step(X, "t", 18); sv(X, "t", { front: false, hush: false }); await step(X, "t", G.home.t, { back: true }); pose(X, "t", "idle", 1); };
  const gone = [goOff(X, main)];
  X.run.later(1500, () => { main.mute = false; });
  if (wide) gone.push(home_(), step(X, "b", G.home.b, { back: true }).then(() => pose(X, "b", "idle", 1)));
  else gone.push(step(X, "g", G.home.g, { back: true }));
  // the queue moves up; each is served and goes
  const rest = [...Q.slice(1), ...extra];
  for (let i = 0; i < rest.length; i++) {
    const a = rest[i], more = rest.slice(i).filter((b) => b === a || !b.lift);
    await shift(X, a, a.x - 6, X.y);
    a.lift = 0;
    const where = [...places(more)];
    await Promise.all(where.map(async ([b, c], k) => { await wait(X, k * 130); await go(X, b, at(c)); })); // one after the other
    const tail = at(where[where.length - 1][1]), last = i === rest.length - 1;
    if (i < 2) { face(X, a, GF.point); await wait(X, 600); }
    await ladle(X, a, GUESTS[a.name].drink, { hold: i < 2 ? 500 : 250 });
    if (i) set(X, { fill: levelAfter(n + 1) });
    if (a === mother) {
      // plain water for the child, from the small jug on the table
      kid.mute = true;
      await Promise.all([go(X, a, at(10)), go(X, kid, sx(X, G.home.g + 11))]);
      set(X, { jug: false });
      pose(X, "g", "jug", 1);
      await wait(X, 500);
      X.C.pose(kid, 5, -1);
      pose(X, "g", "jugpour", 1);
      await wait(X, 600);
      refill(X, kid, "water");
      await wait(X, 600);
      pose(X, "g", "jug", 1);
      await wait(X, 350);
      set(X, { jug: true });
      pose(X, "g", "idle", 1);
      await wait(X, 900);
      if (last) { // the two drink side by side and leave together
        a.speed = kid.speed;
        const by = Math.max(a.x + 10, at(20));
        const sip = async () => { await go(X, a, by, 1); face(X, a, GF.out, 1); await wait(X, 300); await drink(X, a, 1500, 1); };
        await Promise.all([sip(), go(X, kid, by - 20, 1)]);
        await wait(X, 300);
        await Promise.all([goOff(X, a), goOff(X, kid, 0, 20)]);
      } else gone.push(goOff(X, a), goOff(X, kid));
      await wait(X, 400);
    } else if (P.hot && a.name === "old" && extra.length > 1 && !a.again) {
      // drinks, and joins the end again, in the shade
      a.again = true;
      await drink(X, a, 1300);
      rest.push(a);
      gone.push((async () => { await go(X, a, back(2) - 6); await shift(X, a, back(2), X.y - 10); a.lift = 10; })());
      a.lift = 10;
      await wait(X, 300);
    } else if (last) gone.push(sipOff(X, a, at(2 * sp)));
    else if (!extra.length && tail + 26 <= X.card.r - 24) { gone.push(sipOff(X, a, tail + 26)); await wait(X, 500); }
    else { gone.push(goOff(X, a)); await wait(X, 500); }
  }
  if (n === 0 && wide && !P.cold && !P.hot && !P.rain) {
    // two more join its end
    await Promise.all(gone);
    const more = ["builder", "sweeper"].map((nm) => guest(X, nm));
    await Promise.all(more.map((a, i) => enter(X, a, at(i * sp), i * 200)));
    for (let i = 0; i < more.length; i++) {
      await go(X, more[i], at(0));
      await ladle(X, more[i], GUESTS[more[i].name].drink, { hold: 200 });
      gone.push(goOff(X, more[i]));
      await wait(X, 600);
    }
  }
  await Promise.all(gone);
  set(X, { fill: levelAfter(n + 1) });
}

// ---- the queue alone
async function queue(X) {
  const { P, G, C, S } = X, wide = X.v.st === "wide";
  const sp = wide ? X.sp : 12;
  const names = wide ? ["postman", "builder", "old", "mother"].slice(0, P.cold ? 2 : Math.min(4, 1 + Math.floor(roomFor(X.card.width) / X.sp))) : ["postman"];
  const Q = names.map((n) => guest(X, n));
  const at = (i) => sx(X, G.front + i * sp);
  await Promise.all(Q.map((a, i) => enter(X, a, at(i), i * 150)));
  if (P.wind) await blown(X);
  face(X, Q[0], GF.read);
  const dog = C.actor(S.dog, "dog", { speed: 30, n: 2 });
  const dogX = (i) => at(i) - 18, far = Math.min(X.card.r - 12, at(names.length - 1) + 30);
  const turn = async () => {
    if (!Q[1]) return;
    for (let k = 0; k < 10; k++) { face(X, Q[1], k % 2 ? GF.turn : GF.stand); await wait(X, 700); }
  };
  const walk = async () => {
    C.place(dog, far, X.y, -1);
    dog.el.style.opacity = "0";
    fade(X, dog, 0, 1);
    for (let i = names.length - 1; i >= 0; i--) {
      await $(C.walk(dog, null, dogX(i)));
      C.pose(dog, 2, 1);
      face(X, Q[i], GF.pat);
      await wait(X, 500);
      for (let k = 0; k < 3; k++) { face(X, Q[i], GF.stroke); await wait(X, 260); face(X, Q[i], GF.pat); await wait(X, 200); }
      face(X, Q[i], i === 0 ? GF.read : GF.stand);
      await wait(X, 300);
    }
    // and to its bowl of plain water
    await $(C.walk(dog, null, sx(X, G.bowl - 6)));
    C.pose(dog, 3, 1);
  };
  await Promise.all([walk(), turn()]);
  await wait(X, 600);
  const gone = [];
  for (let i = 0; i < Q.length; i++) {
    const a = Q[i];
    await Promise.all(Q.slice(i).map((b, k) => go(X, b, at(k))));
    const c = GUESTS[a.name].drink;
    await ladle(X, a, c, { hold: 200 });
    C.pose(dog, i % 2 ? 3 : 2, 1);
    gone.push(i === Q.length - 1 ? sipOff(X, a, at(2)) : goOff(X, a));
    await wait(X, 500);
  }
  dog.speed = 55;
  gone.push(goOff(X, dog));
  await Promise.all(gone);
}

// ---- the morning: the pots filled
async function making(X) {
  const { G, P } = X, wide = X.v.st === "wide", cs = Object.keys(G.pots).reverse();
  const pourer = wide ? "t" : "g";
  await wait(X, 700);
  const fill = async (c, slow) => {
    const x = beside(X, c, 4);
    await step(X, pourer, x, { walk: "carry", back: true }); // upright, until she is at the pot
    sv(X, pourer, { pose: "carry", d: sideOf(X, c) });
    set(X, { noLadle: c, open: c });
    await wait(X, 200);
    sv(X, pourer, { pose: `bucket-${c}`, d: sideOf(X, c), front: true }); // in front of the table, so the pouring is seen
    for (const lv of [4, 2, 0]) { await wait(X, slow ? 600 : 220); set(X, { level: { ...X.v.level, [c]: lv } }); }
    await wait(X, slow ? 500 : 150);
    pose(X, pourer, "carry");
    await wait(X, 150);
    set(X, { noLadle: null, open: null });
  };
  await fill(cs[0], true);
  for (const c of cs.slice(1)) await fill(c, false);
  // the bucket set down in front of the table
  if (G.pail != null) await step(X, pourer, G.pail - 1, { walk: "carry" });
  pose(X, pourer, "setdown", 1);
  await wait(X, 350);
  set(X, { pail: true });
  pose(X, pourer, "crouch");
  await wait(X, 250);
  pose(X, pourer, "idle");
  if (!wide) { // round the table's end, behind it
    await step(X, "g", G.table[1] + 5);
    sv(X, "g", { front: false });
    await step(X, "g", G.home.g, { back: true });
  }
  // the girl stirs the brown one (the white where there is no brown)
  const stirC = G.pots.brown != null ? "brown" : cs[0], side = wide ? 1 : -1;
  const stir = async () => {
    await step(X, "g", beside(X, stirC, 5, side), { back: true });
    set(X, { noLadle: stirC, open: stirC });
    for (let i = 0; i < 7; i++) { sv(X, "g", { pose: "stir", d: side, x: beside(X, stirC, 4 - (i % 2) * 2, side) }); await wait(X, 330); }
    pose(X, "g", "idle");
    set(X, { noLadle: null, open: null });
  };
  // in the rain the plates go on, pot by pot
  const plates = async () => { for (const c of P.rain ? cs : []) { set(X, { bare: { ...X.v.bare, [c]: false } }); await wait(X, 220); } };
  if (!wide) {
    await stir();
    await plates();
    await step(X, "g", G.home.g);
    await wait(X, 600);
    return;
  }
  // ice chipped from the block at the stall's end
  const chip = async () => {
    for (let i = 0; i < 6; i++) { pose(X, "b", i % 2 ? "reach" : "chip", -1); if (i % 2 === 0) mark(X, "splash", G.tub + 6, 7, { up: 8, ms: 500 }); await wait(X, 320); }
    pose(X, "b", "ice", -1);
    await wait(X, 200);
  };
  const round_ = async () => { await step(X, "t", 18); sv(X, "t", { front: false }); await step(X, "t", G.home.t, { back: true }); pose(X, "t", "idle", 1); };
  const aside = async () => { await step(X, "t", 18, { back: true }); sv(X, "t", { front: true }); await step(X, "t", 101); pose(X, "t", "idle", -1); }; // out of the boy's way
  await Promise.all([round_(), stir(), ...(P.cold ? [] : [chip()])]);
  const drops = async () => {
    if (P.cold) return plates();
    // behind the table, and along it from pot to pot
    sv(X, "b", { front: false });
    for (const c of cs) {
      await step(X, "b", G.pots[c] + 12, { pose: "ice", back: true });
      sv(X, "b", { pose: "ice", d: -1 });
      await wait(X, 200);
      set(X, { open: c });
      await wait(X, 120);
      pose(X, "b", "hand");
      mark(X, "splash", G.pots[c] + 5, 12, { up: 4, ms: 500 });
      await wait(X, 300);
      set(X, { open: null, bare: { ...X.v.bare, [c]: c === "pink" } }); // in the rain its plate goes on, but for the one he has a plan for
    }
  };
  await Promise.all([step(X, "g", G.home.g, { back: true }), drops(), aside()]);
  pose(X, "g", "idle", 1);
  // a finger in the pink, then in the mouth
  await step(X, "b", G.pots.pink + 12, { back: true });
  sv(X, "b", { pose: "finger", d: -1 });
  set(X, { dipped: "pink", busy: { pink: true }, open: "pink" });
  await wait(X, 1400);
  set(X, { dipped: null, busy: {}, open: null });
  pose(X, "b", "pinkup", -1);
  await wait(X, 500);
  pose(X, "b", "mouth", 1);
  await step(X, "t", G.pots.pink + 29); // she has seen him
  for (let i = 0; i < 3; i++) { pose(X, "t", i % 2 ? "reach" : "wave1", -1); await wait(X, 330); }
  set(X, { bare: {} });
  sv(X, "b", { pose: "idle", d: 1 });
  await wait(X, 600);
  await Promise.all([round_(), step(X, "b", G.home.b, { back: true })]);
  pose(X, "b", "idle", 1);
  await wait(X, 400);
}

// ---- the first glass of the day
async function firstGlass(X) {
  const { G, P, C, S } = X, k = X.D.st.first || 0;
  diaryMark(X.D, "first", k + 1);
  const who = (X.v.st === "small" ? ["sweeper", "postman"] : ["sweeper", "postman", "old", "builder"])[k % (X.v.st === "small" ? 2 : 4)], sweep = who === "sweeper";
  const front = sx(X, G.front), broomer = S[`broomer_${P.variant}`];
  const a = sweep ? C.actor(broomer, "sweeper", { speed: 24, dress: (el) => LOOKS.dress(X.run, el, X.look, { umbrella: null, sweat: false }) }) : guest(X, who);
  a.name = who;
  if (sweep) {
    exhales(X, a);
    // sweeping nearer and nearer
    const from = Math.max(front + 40, Math.min(X.card.r - 10, front + 80));
    C.place(a, from, X.y, -1);
    a.el.style.opacity = "0";
    fade(X, a, 0, 1);
    for (let i = 1; i <= 3; i++) {
      await $(C.walk(a, null, Math.round(from + ((front + 10 - from) * i) / 3)));
      for (let n = 0; n < 2; n++) { C.pose(a, 5, -1); await wait(X, 350); C.pose(a, 4, -1); await wait(X, 300); }
    }
  } else await enter(X, a, front);
  pose(X, "g", "call", 1);
  mark(X, "shout", G.home.g - 7, 19);
  await wait(X, 900);
  pose(X, "g", "idle");
  if (sweep) {
    C.pose(a, 4, 1);
    await wait(X, 500);
    C.pose(a, 5, 1);
    await wait(X, 300);
    set(X, { broom: G.front + 15 });
    a.sheetOf = (f) => S[`sweeper_${f}_${P.variant}`];
    C.swap(a, a.sheetOf("none"));
    if (a.old) a.old.done(); // the broom is at the wall now, not in two places
    C.pose(a, GF.low, 1);
    await wait(X, 600);
    await go(X, a, front);
    face(X, a, GF.pocket);
    await wait(X, 800);
    refill(X, a, "empty");
  }
  const pot = GUESTS[who].drink;
  await ladle(X, a, pot, { hold: 400 });
  await drink(X, a, 2400);
  face(X, a, GF.out);
  await wait(X, 700);
  pose(X, "g", "laugh", 1);
  await wait(X, 900);
  await ladle(X, a, pot, { hold: 700 });
  if (sweep) await drink(X, a, 1400);
  face(X, a, GF.stand);
  if (sweep) {
    // the broom taken up again
    await go(X, a, front + 10, 1);
    face(X, a, GF.low, 1);
    await wait(X, 400);
    C.swap(a, broomer);
    if (a.old) a.old.done();
    C.pose(a, 5, 1);
    set(X, { broom: false });
    await wait(X, 500);
    a.speed = 40;
  }
  await goOff(X, a);
  await wait(X, 600);
}

// ---- dawn: the arch
async function archScene(X) {
  const { G, P } = X, v = X.v, wide = v.st === "wide", [a0, a1] = G.arch, mid = (a0 + a1) >> 1, UP = TABLE_TOP;
  await wait(X, 600);
  const left = wide ? "t" : "g";
  await Promise.all([step(X, left, a0 + 8, { back: true }), step(X, "m", a1 + 5)]);
  // up, over, tied at the top and to the table's legs
  const both = (p) => { sv(X, left, { pose: p, d: -1 }); sv(X, "m", { pose: p, d: -1 }); };
  both("low");
  await wait(X, 700);
  both("reach");
  set(X, { arch: 1 });
  await wait(X, 800);
  both("tie");
  set(X, { arch: 2 });
  await wait(X, 800);
  set(X, { arch: 3 });
  await wait(X, 700);
  if (P.rain) for (let i = 1; i <= 8; i++) { set(X, { sheet: i / 8 }); await wait(X, 110); } // the plastic sheet drawn over it
  for (const p of ["low", "reach", "low"]) { both(p); await wait(X, 400); }
  pose(X, left, "idle");
  const off = (async () => {
    // along the pavement, gone at the card's end
    const end = Math.min(a1 + 130, Math.floor((X.card.r - X.s.x0) / 2) - OFF - 5);
    await step(X, "m", end - 12);
    const go_ = step(X, "m", end);
    for (let i = 4; i >= 0; i--) { sv(X, "m", { op: i / 5 }); await wait(X, 70); }
    await go_;
    delete v.sv.m;
    redraw(X);
  })();
  // bougainvillea from the bucket: each bunch is tied where somebody stands
  const pick = async (k, d) => {
    await step(X, k, G.blooms + 6 - d * 6, { back: true });
    pose(X, k, "flowerlow", d);
    await wait(X, 300);
    set(X, { blooms: v.blooms - 1 });
    pose(X, k, "flower", d);
    await wait(X, 200);
  };
  const flowers = (side, n) => { const fl = v.fl.slice(); fl[side] = n; set(X, { fl }); };
  const leg = async (k, side) => {
    const d = side ? 1 : -1;
    await step(X, k, side ? a1 - 9 : a0 + 9, { pose: "flower", back: true });
    pose(X, k, "flowerlow", d);
    await wait(X, 300);
    flowers(side, 1);
    await wait(X, 300);
    pose(X, k, "flower");
    await raise(X, k, UP);
    await wait(X, 200);
    flowers(side, 2);
    pose(X, k, "top", d);
    await wait(X, 400);
    pose(X, k, "idle");
    await raise(X, k, 0);
  };
  const crown = async (k) => {
    for (const side of [1, 0]) {
      await step(X, k, side ? mid + 12 : mid - 12, { pose: "flower", back: true });
      pose(X, k, "flower", side ? -1 : 1);
      await raise(X, k, UP);
      await wait(X, 200);
      flowers(side, 4);
      pose(X, k, "top", side ? -1 : 1);
      await wait(X, 450);
      await raise(X, k, 0);
    }
    pose(X, k, "idle");
  };
  if (wide) {
    await Promise.all([
      (async () => { await pick("g", 1); await leg("g", 0); await step(X, "g", a0 + 20, { back: true }); pose(X, "g", "idle", 1); })(),
      (async () => { await wait(X, 300); await pick("t", 1); await leg("t", 1); await pick("t", -1); await crown("t"); })(),
      step(X, "b", a1 - 20, { pose: "paper", back: true }),
    ]);
    await step(X, "t", mid + 4, { back: true });
  } else { await pick("g", 1); await leg("g", 0); await pick("g", -1); await leg("g", 1); await pick("g", -1); await crown("g"); }
  await off;
  // the cut paper, the wrong way up first
  const s = wide ? "b" : "g";
  if (!wide) { await step(X, s, G.blooms + 12, { back: true }); pose(X, s, "low", -1); await wait(X, 400); pose(X, s, "paper"); await wait(X, 300); } // from beside the bucket
  // up on the table: one end at the left post, then across with it, and the other end at the right post
  await step(X, s, a0 + 9, { pose: "paper", back: true });
  sv(X, s, { pose: "string", d: -1 });
  await raise(X, s, UP);
  await wait(X, 500);
  set(X, { flags: 1, strung: s, sag: 1 });
  await step(X, s, a1 - 8, { pose: "string", back: true });
  sv(X, s, { pose: "hook", d: 1 });
  for (const sag of [0.75, 0.5, 0.25, 0]) { set(X, { sag }); await wait(X, 90); }
  set(X, { strung: null });
  await wait(X, 300);
  // it stands on its head: he looks, and turns it round
  pose(X, s, "idle", -1);
  await wait(X, 1900);
  const right = P.wind ? 2 : 0;
  for (const [p, f] of [["tie", 1], ["hook", 4], ["tie", 4], ["reach", right], ["tie", right]]) { pose(X, s, p, 1); set(X, { flags: f }); await wait(X, 260); }
  await wait(X, 300);
  pose(X, s, "idle");
  await wait(X, 300);
  await raise(X, s, 0);
  await Promise.all(Object.keys(v.sv).map((k) => step(X, k, G.home[k], { back: true })));
  Object.keys(v.sv).forEach((k) => pose(X, k, "idle", 1));
  // the boards are free again: the purple cloth is spread along them
  const by = wide ? "t" : "g", d = wide ? 1 : -1;
  await wait(X, 200);
  pose(X, by, "fold", d);
  for (const k of [0.2, 0.4, 0.6, 0.8, 1]) { set(X, { cloth: k }); await wait(X, 260); }
  pose(X, by, "low", d);
  await wait(X, 300);
  pose(X, by, "idle", 1);
  await wait(X, 1000);
}

// ---- dusk: the last drops
async function lastDrops(X) {
  const { G, C, S, P } = X, wide = X.v.st === "wide";
  const dog = C.actor(S.dog, "dog", { speed: 55, n: 2 });
  C.place(dog, Math.min(X.card.r - 14, sx(X, G.front) + 70), X.y, -1);
  dog.el.style.opacity = "0";
  fade(X, dog, 0, 1);
  const lap = async () => {
    await $(C.walk(dog, null, sx(X, G.bowl - 6))); for (let i = 0; i < 16; i++) { C.pose(dog, i % 3 === 2 ? 2 : 3, 1); await wait(X, 500); } };
  const act = async () => {
    const pot = G.pots.pink != null ? "pink" : "green";
    const a = guest(X, "postman");
    await enter(X, a, sx(X, G.front), 900);
    face(X, a, GF.point);
    await wait(X, 900);
    const b = wide ? "b" : "g";
    set(X, { held: "white" });
    sv(X, b, { pose: "pot", d: 1 });
    await wait(X, 2000);
    pose(X, b, "idle");
    set(X, { held: null });
    face(X, a, GF.stand);
    await wait(X, 300);
    await ladle(X, a, pot, { hold: 500 });
    if (wide && X.v.cloth) {
      // the purple cloth untied
      await step(X, "t", G.table[0] + 3, { back: true });
      pose(X, "t", "low", 1);
      await wait(X, 800);
      pose(X, "t", "fold", 1); // drawn in towards her hands
      for (const k of [0.8, 0.6, 0.4, 0.2, 0]) { set(X, { cloth: k }); await wait(X, 300); }
      pose(X, "t", "cloth", 1);
    }
    await drink(X, a, 1600);
    await goOff(X, a);
    if (wide && X.v.sv.t.pose === "cloth") { pose(X, "t", "fold", 1); await wait(X, 900); pose(X, "t", "low", 1); await wait(X, 500); pose(X, "t", "idle", 1); await step(X, "t", G.home.t, { back: true }); pose(X, "t", "idle", 1); }
  };
  await Promise.all([lap(), act()]);
  await goOff(X, dog);
}

async function night(X) {
  catLife(X);
  for (let i = 0; i < 4; i++) { await wait(X, 2000); }
}

const ACTS = { "street-night": night, arch: archScene, making, "first-glass": firstGlass, giving, queue, "last-drops": lastDrops };

// ---- no card wide enough: the girl with her jug and the boy with the tray, along the bottom of the screen
async function round(X, scene) {
  const { C, S, P, run } = X, y = innerHeight - 2, w = innerWidth;
  const quiet = scene === "street-night" || scene === "arch";
  const arch = run.actor(S.arch_small, "edgearch");
  const parts = [arch];
  arch.dataset.sfFixed = "";
  const at = (x, sp) => `translate(${Math.round(x)}px,${y - sp.h + 2}px)`;
  arch.style.transform = at(w - S.arch_small.w * 2 + 2, S.arch_small);
  const img = arch.querySelector("img.st");
  img.style.transform = `translateX(${-(scene === "arch" ? 3 : 7) * S.arch_small.w}px)`;
  const other = run.actor(S.arch_small, "edgearch");
  other.dataset.sfFixed = "";
  other.style.transform = at(w - S.arch_small.w - 2, S.arch_small);
  other.fl.style.transform = "scaleX(-1)";
  other.querySelector("img.st").style.transform = img.style.transform;
  parts.push(other);
  parts.forEach((el) => run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 }));
  try {
    if (quiet) { await wait(X, 7000); return; }
    const mk = (name, nm) => C.actor(S[`${name}_${P.variant}`], nm, { speed: P.speed });
    const girl = mk("jug", "girl"), boy = mk("tray", "boy");
    const people = (scene === "queue" ? ["postman", "builder", "old"] : ["traveller", "old", "mother"]).map((n) => guest(X, n));
    const spots = [0.1, 0.42, 0.74].map((k) => Math.round(w * k));
    C.place(girl, w + 24, y, -1); C.place(boy, w + 58, y, -1); // in from the screen's edge, and out by it
    people.forEach((a, i) => { C.place(a, -20, y, 1); a.el.style.opacity = "0"; });
    // one at a time, so that nobody passes through anybody: each comes up, is served and goes back
    for (let i = 2; i >= 0; i--) {
      const a = people[i];
      fade(X, a, 0, 1);
      await Promise.all([
        (async () => { await $(C.walk(a, null, spots[i])); C.pose(a, GF.stand, 1); })(),
        $(C.walk(girl, null, spots[i] + 34)), $(C.walk(boy, null, spots[i] + 68)),
      ]);
      C.pose(girl, 4, -1); C.pose(boy, 4, -1);
      C.pose(a, GF.low, 1); // held down to her, for she is small
      await wait(X, 400);
      C.pose(girl, 5, -1);
      await wait(X, 600);
      refill(X, a, "red"); // her jug holds the red
      await wait(X, 800);
      C.pose(girl, 4, -1);
      await wait(X, 300);
      await drink(X, a, 1300, 1);
      const ms = ((a.x + 20) / a.speed) * 1000;
      run.later(Math.max(0, ms - 500), () => fade(X, a, 1, 0, 500));
      await $(C.walk(a, null, -10));
    }
    await Promise.all([C.walk(girl, null, w + 24), C.walk(boy, null, w + 58)].map($));
  } finally { parts.forEach((el) => el.remove()); }
}

async function samaritana(run, ctx) {
  const P = planOf(ctx);
  if (!(await run.settle(600))) return;
  const S = sprites(), D = diaryOf(run, "smDate", {});
  const key = `seq_${P.slot}`, n = D.st[key] || 0, scene = sceneAt(ctx, n);
  diaryMark(D, key, n + 1);
  const d = stallFor(run, P), s = d && d.data.spots[0];
  const card = s && DECOR.forDecor(run.owner).find((c) => c.el === s.el);
  const st = card && stageFor(card.width), X0 = { run, ctx, P, S, D, look: LOOKS.of(ctx), d, s, card, n };
  if (card) {
    const wiped = s.v.sv.g && /^wipe/.test(s.v.sv.g.pose) && s.v.sv.g.pose; // the girl still at it as the last scene ended
    const was = d.boxes.get(s.el), again = scene === "arch" && s.v.arch === 3 && was; // the dawn from its start again: the stall goes and comes by a fade
    if (again) await run.fx(was.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).finished.then(() => {}, () => {});
    if (run.dead || d.dead) return;
    d.data.P = P;
    s.v = fresh(P, st);
    s.v.seq = `${n}:${scene}`;
    Object.assign(X0, { v: s.v, G: STAGES[st] });
    opening(X0, scene, n);
    if (wiped && (scene === "giving" || scene === "queue")) {
      s.v.sv.g.pose = wiped;
      run.later(1300, () => { if (/^wipe/.test(s.v.sv.g.pose)) pose(X0, "g", "wipe", 1); });
      run.later(1700, () => { if (s.v.sv.g.pose === "wipe") pose(X0, "g", "idle", 1); });
    }
    DECOR.redraw(d);
    if (again && d.boxes.get(s.el)) fadeIn(d.boxes.get(s.el), 500);
  }
  return castPass(run, { legs: card ? [cardLeg(card, -1, 14)] : null, speed: P.speed, cycle: 480, stand: GF.stand }, async (C) => {
    const X = Object.assign(X0, { C });
    if (!card) { await round(X, scene); return true; }
    if (!(await C.wait(300)) || s.x0 == null) return false;
    const people = DECOR.forPass(run.owner).some((c) => c.el === s.el); // a stand-in card holds the stall only
    X.y = card.top - (card.cap ? 2 : 0); X.sp = spacing(card.width);
    if (!people) { await C.wait(8000); return true; }
    try {
      breathing(X);
      streaming(X);
      await ACTS[scene](X);
    } finally { X.over = true; }
    if (!C.halted && P.slot === "afternoon") wiping(X);
    return true;
  });
}

defineSeason({
  id: "samaritana-mx",
  name: "La Samaritana",
  since: "0.3.7",
  aka: ["Día de la Samaritana", "Viernes de Samaritana"],
  cultures: ["mexico"],
  date: DATE.westernEaster(-23),
  region: ["Oaxaca"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: samaritana,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the traveller with a pack", select: '[data-sf-actor="traveller"]' },
    decor: { name: "the stall", id: "sam-stall", min: 1 },
  },
  internals: { ART, KIND, SM_PAL, GUESTS, SERVERS, SNAMES, STAGES, GF, SCENES, sceneOf, sceneAt, planOf, firstOf, levelAfter, stageFor, spacing, roomFor, sprites },
});

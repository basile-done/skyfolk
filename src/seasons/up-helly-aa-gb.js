// up-helly-aa-gb: Up Helly Aa in Lerwick, the last Tuesday of January (a painted board goes up, a squad in Viking dress marches with a wooden longship, laughs at the board and calls at a school; after dark torch-bearers follow the ship, ring it and throw their torches in, it burns, and they go on to the halls)
//
// The plain design of the research's fallback: a galley of plain wood, simple
// helmets, tunics and cloaks, no horns, no wings, no raven, no year's own
// emblem, a board with a picture and no words, a steady flame and no rocket.
// The clothes' colours, the picture on the board, the girl with the helmet,
// the weather and the dog are the show's own.

// ---- art
const UH_PAL = {
  ...PAL,
  H: "#8d96a0", h: "#c9d0d8", R: "#b23a30", Q: "#7e2620", B: "#6e839b", V: "#4f6078", T: "#7b5537", t: "#3b3542",
  L: "#2b221e", O: "#402d20", G: "#b9b9b2", W: "#e6e6de", Y: "#e8c064", N: "#5e3f26", D: "#2f3747", C: "#20242d",
  E: "#d04a3c", F: "#3f8f58", I: "#e0a92c", J: "#4a7ac0", P: "#d8ae70", p: "#b58a52", q: "#765132", M: "#54402c",
  Z: "#e4571f", z: "#ff922b", y: "#ffd23a", c: "#fff0a0", x: "#56585c", m: "#a8744a", j: "#8a5a36", A: "#c0392b",
  U: "#9aa4ae", X: "#5d6a78", f: "#f4c04a", 3: "#f8ab66", 4: "#8c4c2e",
};
const FW = 18, FH = 24; // a grown-up's grid, facing right

// Two pixels of arm from a shoulder to a hand, the hand two by two.
function uhaArm(g, sx, sy, hx, hy, col, bare) {
  const mx = Math.round((sx + hx) / 2), my = Math.round((sy + hy) / 2);
  if (bare) {
    line(g, sx, sy, mx, my, col); line(g, sx + 1, sy, mx + 1, my, col);
    line(g, mx, my, hx, hy, "s"); line(g, mx + 1, my, hx + 1, hy, "s");
  } else { line(g, sx, sy, hx, hy, col); line(g, sx + 1, sy, hx + 1, hy, col); }
  for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) px(g, hx + x, hy + y, "s");
}
// The plain round helmet with a nose bar, its top at (cx, top); w: half width.
function uhaHelmet(g, cx, top, bar = true) {
  const [P, H] = pen(g);
  H(cx - 1, cx + 1, top, "H"); H(cx - 3, cx + 3, top + 1, "H"); H(cx - 3, cx + 3, top + 2, "H"); H(cx - 4, cx + 4, top + 3, "x");
  P(cx - 1, top + 1, "h"); P(cx - 2, top + 2, "h");
  if (bar) { P(cx + 1, top + 3, "H"); P(cx + 1, top + 4, "H"); P(cx + 1, top + 5, "x"); }
}
// The squad's looks: cloak and its shade, tunic, hair, beard, half width of the body.
const UH_WHO = {
  chief: { cloak: "R", dark: "Q", tunic: "t", beard: "G", hair: "G", half: 4, shield: true },
  broad: { cloak: "B", dark: "V", tunic: "T", beard: "N", hair: "N", half: 6, belly: true },
  thin: { cloak: "B", dark: "V", tunic: "T", beard: "", hair: "Y", half: 3, down: true },
  woman: { cloak: "B", dark: "V", tunic: "T", beard: "", hair: "Y", half: 3, plait: true },
  old: { cloak: "B", dark: "V", tunic: "T", beard: "W", hair: "W", half: 4 },
};
// The head: face 7 wide about cx, rows top..top+6. o: back (turned to look
// behind), up (chin raised), mouth ("", "open", "grin"), eyes shut.
function uhaFace(g, cx, top, o) {
  const [P, H] = pen(g), t = o.back ? -1 : 1;
  for (let y = top + 1; y <= top + 6; y++) H(cx - 3, cx + 3, y, "s");
  H(cx - 2, cx + 2, top + 7, "s");
  const ey = top + (o.up ? 1 : 3);
  P(cx + (o.back ? -2 : 0), ey + 1, "k"); P(cx + (o.back ? 0 : 2), ey + 1, "k");
  P(cx + 3 * t, top + 5 - (o.up ? 2 : 0), "s");
  const my = top + 6 - (o.up ? 1 : 0), mx = cx + t;
  if (o.mouth === "open") { P(mx - 1, my, "o"); P(mx, my, "o"); P(mx, my + 1, "o"); P(mx - 1, my + 1, "o"); }
  else if (o.mouth === "grin") { H(mx - 2, mx + 1, my, "o"); P(mx - 1, my + 1, "A"); P(mx, my + 1, "A"); }
  else H(mx - 1, mx, my, "A");
}
// One figure of the squad (or the chief). p: legs 0..3 (walk) or "stand" |
// "kneel" | "tip"; near, far (hand [x, y]); head { dx, dy }, back, up,
// mouth; lean; bare (no helmet); held [x, y] (a helmet in the hands);
// bob; o: stream ("", "back", "front"), hood, hot.
function uhaViking(kind, p = {}, o = {}) {
  const k = UH_WHO[kind], g = grid(FW, FH), [P, H, V] = pen(g);
  const kneel = p.legs === "kneel", dy = (kneel ? 4 : 0) + (p.bob || 0), lx = p.lean || 0;
  const cx = 8, top = 1 + dy, sy = 11 + dy, half = k.half, hx = cx + (p.head && p.head.dx || 0) + lx, hy = top + (p.head && p.head.dy || 0);
  // the cloak, behind everything
  const cl = o.hot ? 0 : 1;
  for (let y = sy; y <= 20 + (kneel ? 1 : 0); y++) {
    const s = Math.min(3, Math.floor((y - sy) / 3));
    if (o.hot) { if (y < sy + 5) H(cx - half - 1, cx - half, y, k.cloak); continue; }
    const back = o.stream === "back" ? s + Math.floor((y - sy) / 2) : Math.floor(s / 2);
    H(cx - half - 1 - back, cx - half + 1, y, k.cloak); P(cx - half - 1 - back, y, k.dark);
    if (o.stream === "front" && y > sy + 1) { H(cx + half, cx + half + Math.floor((y - sy) / 2), y, k.cloak); P(cx + half + Math.floor((y - sy) / 2), y, k.dark); }
  }
  // the legs
  const leg = (x, foot, lift) => { for (let y = 18 + dy; y <= 23 - lift; y++) { const f = (y - 18 - dy) / (5 - lift - dy || 1), xx = Math.round(x + (foot - x) * f); P(xx, y, y >= 22 - lift ? "O" : "t"); P(xx + 1, y, y >= 22 - lift ? "O" : "t"); if (y === 23 - lift) P(xx + 2, y, "O"); } };
  if (kneel) { H(cx - 4, cx + 3, 20, "t"); H(cx - 5, cx - 1, 21, "t"); V(cx + 3, 19, 23, "t"); V(cx + 4, 19, 23, "t"); H(cx + 3, cx + 6, 23, "O"); H(cx - 6, cx - 1, 23, "O"); H(cx - 6, cx - 2, 22, "t"); }
  else {
    const L = p.legs === "tip" ? [[-2, -3, 1], [2, 4, 0]] : typeof p.legs === "number" ? [[[-2, -5, 0], [1, 4, 0]], [[-2, -2, 1], [1, 1, 0]], [[-2, 3, 0], [1, -4, 0]], [[-2, -2, 0], [1, 1, 1]]][p.legs] : [[-3, -3, 0], [1, 2, 0]];
    for (const [a, b, lift] of L) leg(cx + a, cx + b, lift);
  }
  // the body
  for (let y = sy; y <= 18 + dy && y < FH; y++) {
    const w = k.belly && y >= sy + 2 && y <= sy + 6 ? half + 1 : half, l = Math.round(lx * (18 + dy - y) / 8);
    H(cx - w + 1 + l, cx + w - 1 + l, y, k.tunic);
  }
  H(cx - half + 1, cx + half - 1, 15 + dy, "L"); P(cx + 1, 15 + dy, "y");
  V(cx - half + 1 + lx, sy, sy + 4, k.cloak);
  H(cx - 2 + lx, cx + 2 + lx, sy - 1, k.cloak);
  if (kind === "chief" && !o.hot) { H(cx - half + lx, cx + half + lx, sy, k.cloak); V(cx + half - 1 + lx, sy, sy + 7, k.cloak); V(cx + half + lx, sy + 1, sy + 8, k.dark); V(cx - half + lx, sy, sy + 7, k.cloak); V(cx - half + 1 + lx, sy, sy + 7, k.cloak); }
  // the chief's round shield on his back, a plain boss
  if (k.shield && !kneel) {
    const ox = 3 + lx, oy = 14 + dy;
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const r = x * x + y * y; if (r <= 17) px(g, ox + x, oy + y, r > 9 ? "M" : r <= 1 ? "h" : "p"); }
  }
  // the far hand, then the head
  const near = p.near || [12, 17], far = p.far || [2, 17];
  uhaArm(g, cx - half + 1 + lx, sy + 1, far[0], far[1] + (p.bob || 0), kind === "chief" ? k.cloak : k.tunic, o.hot);
  if (o.hood) { for (let y = hy + 2; y <= hy + 9; y++) H(hx - 5, hx + 4, y, k.cloak); H(hx - 4, hx + 4, hy + 1, k.cloak); }
  uhaFace(g, hx, hy + 1, p);
  if (k.plait) { V(hx - 4, hy + 4, hy + 8, "Y"); for (let y = hy + 9; y <= hy + 16; y++) { P(hx - 4 - (y % 2), y, "Y"); P(hx - 3 - (y % 2), y, "Y"); } P(hx - 4, hy + 17, "R"); }
  if (k.hair && !k.plait) { V(hx - 4, hy + 4, hy + 6, k.hair); }
  if (k.beard) { const b = k.beard; V(hx - 3, hy + 5, hy + 8, b); V(hx + 3, hy + 6, hy + 8, b); H(hx - 3, hx + 3, hy + 9, b); H(hx - 2, hx + 2, hy + 10, b); if (kind === "chief") H(hx - 1, hx + 1, hy + 11, b); H(hx - 2, hx - 1, hy + 7, b); }
  if (k.down) { P(hx - 1, hy + 8, "Y"); P(hx + 1, hy + 8, "Y"); P(hx, hy + 8, "Y"); }
  if (p.bare) { H(hx - 3, hx + 3, hy + 1, k.hair); H(hx - 2, hx + 2, hy, kind === "old" ? "s" : k.hair); V(hx - 3, hy + 2, hy + 3, k.hair); }
  else uhaHelmet(g, hx, hy - (p.up ? 1 : 0), !p.back);
  uhaArm(g, cx + half - 1 + lx, sy + 1, near[0], near[1] + (p.bob || 0), kind === "chief" ? k.cloak : k.tunic, o.hot);
  // the light from below: warm skin under the eyes and a warm chest; cloak and beard keep their colours
  if (o.lit) for (let y = hy + 5; y <= hy + 13; y++) for (let x = hx - 3; x <= hx + 3; x++) {
    if (g[y][x] === "s" && y <= hy + 9) g[y][x] = "3";
    else if (g[y][x] === "t") g[y][x] = "4";
  }
  if (p.held) uhaHelmet(g, p.held[0], p.held[1] + (p.bob || 0), false);
  if (p.slant) for (let y = 0; y < 18; y++) { const n = Math.round((18 - y) * p.slant); if (n) g[y] = [...Array(n).fill("."), ...g[y]].slice(0, FW); }
  // the head tipped to one side: turned about the neck
  if (p.tip) {
    const was = g.map((r) => [...r]), c = Math.cos(0.42), s = Math.sin(0.42), ay = sy - 1;
    for (let y = 0; y < ay; y++) for (let x = 0; x < FW; x++) {
      const dx = x - hx, up = y - ay, row = was[Math.round(ay - dx * s + up * c)];
      g[y][x] = (row && row[Math.round(hx + dx * c + up * s)]) || ".";
    }
  }
  return out(g);
}
// The poses of the squad; the index of a name is its frame.
const UH_POSES = {
  w0: { legs: 0, near: [12, 17], far: [3, 16] }, w1: { legs: 1, near: [11, 17], far: [2, 17], bob: -1 }, w2: { legs: 2, near: [10, 17], far: [1, 16] }, w3: { legs: 3, near: [11, 17], far: [2, 17], bob: -1 },
  stand: {},
  // leaning into the ropes; in a storm (gale) farther still
  ...Object.fromEntries([0, 1, 2, 3].map((i) => ["pull" + i, { legs: i, near: [13, 13], far: [11, 13], lean: 1, slant: 0.26 }])),
  up0: { legs: 0, near: [15, 13], far: [13, 13], back: true, up: true, head: { dx: -3, dy: 0 } }, up1: { legs: 2, near: [15, 13], far: [13, 13], back: true, up: true, head: { dx: -3, dy: 0 } },
  shoulder: { legs: 1, near: [16, 10], far: [13, 13], lean: 2 }, shoulder2: { legs: 3, near: [16, 10], far: [13, 13], lean: 2 },
  tilt: { head: { dx: 0, dy: 1 }, tip: true },
  laugh0: { near: [10, 15], far: [6, 15], mouth: "grin", head: { dx: -2, dy: 1 }, lean: -1 }, laugh1: { near: [10, 14], far: [6, 14], mouth: "grin", head: { dx: 2, dy: 2 }, lean: 1, bob: 1 },
  point: { near: [9, 12], far: [3, 16], mouth: "grin" },
  arms: { near: [14, 3], far: [0, 3], mouth: "open" },
  lift: { near: [15, 2], far: [2, 17] },
  palm: { near: [16, 13], far: [2, 17], legs: "stand", lean: 1 },
  helm: { near: [15, 14], far: [2, 17] },
  sing0: { mouth: "open" }, sing1: { mouth: "open", head: { dy: -1 }, up: true },
  off: { near: [12, 3], far: [3, 3] }, bare: { near: [12, 14], far: [6, 14], bare: true, held: [10, 12] }, bareSing: { near: [12, 14], far: [6, 14], bare: true, held: [10, 12], mouth: "open" },
  kneel: { legs: "kneel", near: [13, 19], far: [3, 19] },
  kneelOff: { legs: "kneel", near: [12, 7], far: [3, 7] },
  kneelGive: { legs: "kneel", near: [15, 13], far: [13, 13], bare: true, held: [15, 10] },
  kneelBare: { legs: "kneel", near: [13, 19], far: [3, 19], bare: true, mouth: "grin" },
  bareStand: { bare: true, mouth: "grin" },
  kneelBack: { legs: "kneel", near: [15, 13], far: [13, 13], bare: true },
  dance0: { legs: "tip", near: [15, 10], far: [0, 12], bob: -1 }, dance1: { legs: 1, near: [15, 8], far: [1, 8], bob: -1 }, dance2: { legs: 3, near: [14, 12], far: [0, 10] },
  // in a storm they lean far into the ropes, from the hips up
  ...Object.fromEntries([0, 1, 2, 3].map((i) => ["gale" + i, { legs: i, near: [13, 13], far: [11, 13], lean: 1, slant: 0.32, head: { dx: 0, dy: 1 } }])),
};
const UH_F = Object.fromEntries(Object.keys(UH_POSES).map((k, i) => [k, i]));
const uhaSheet = (kind, o) => Object.values(UH_POSES).map((p) => uhaViking(kind, p, o));

// A torch-bearer: a dark coat, a cap, a coloured scarf.
function uhaBearer(scarf, p = {}, o = {}) {
  const g = grid(FW, FH), [P, H, V] = pen(g), dy = p.bob || 0, cx = 8, top = 3 + dy, lx = p.lean || 0;
  const L = p.legs === "tip" ? [[-2, -3, 1], [2, 4, 0]] : typeof p.legs === "number" ? [[[-2, -5, 0], [1, 4, 0]], [[-2, -2, 1], [1, 1, 0]], [[-2, 3, 0], [1, -4, 0]], [[-2, -2, 0], [1, 1, 1]]][p.legs] : [[-3, -3, 0], [1, 2, 0]];
  for (const [a, b, lift] of L) for (let y = 19 + dy; y <= 23 - lift; y++) { const x = Math.round(cx + a + (b - a) * ((y - 19 - dy) / 4)); P(x, y, y >= 22 - lift ? "O" : "C"); P(x + 1, y, y >= 22 - lift ? "O" : "C"); if (y === 23 - lift) P(x + 2, y, "O"); }
  for (let y = 11 + dy; y <= 19 + dy; y++) H(cx - 3 - (y > 16 + dy ? 1 : 0) + (y < 14 + dy ? lx : 0), cx + 3 + (y > 16 + dy ? 1 : 0) + (y < 14 + dy ? lx : 0), y, "D");
  if (o.hot) H(cx - 2, cx + 2, 11 + dy, "D");
  V(cx + 1 + lx, 13 + dy, 18 + dy, "C");
  uhaArm(g, cx - 3 + lx, 12 + dy, (p.far || [2, 17])[0], (p.far || [2, 17])[1] + dy, "D", o.hot);
  const hx = cx + (p.head && p.head.dx || 0) + lx, hy = top + (p.head && p.head.dy || 0);
  if (o.hood) for (let y = hy + 1; y <= hy + 8; y++) H(hx - 5, hx + 4, y, "D");
  uhaFace(g, hx, hy, p);
  H(hx - 3, hx + 2, hy, "C"); H(hx - 4, hx + 3, hy + 1, "C"); H(hx - 4, hx + 4, hy + 2, "C");
  if (o.hood) H(hx - 4, hx + 3, hy, "D");
  H(hx - 2, hx + 3, hy + 8, scarf); H(hx - 3, hx + 3, hy + 9, scarf);
  if (o.stream === "front") { H(hx + 4, hx + 7, hy + 9, scarf); H(hx + 6, hx + 8, hy + 10, scarf); }
  else if (o.stream === "back") { H(hx - 7, hx - 3, hy + 9, scarf); H(hx - 9, hx - 6, hy + 10, scarf); }
  else V(hx - 3, hy + 10, hy + 13, scarf);
  uhaArm(g, cx + 3 + lx, 12 + dy, (p.near || [12, 17])[0], (p.near || [12, 17])[1] + dy, "D", o.hot);
  return out(g);
}
const UH_HOLD = [15, 7]; // where the torch hand is
const UH_GPOSES = {
  w0: { legs: 0, near: UH_HOLD }, w1: { legs: 1, near: UH_HOLD, bob: -1 }, w2: { legs: 2, near: UH_HOLD }, w3: { legs: 3, near: UH_HOLD, bob: -1 },
  stand: { near: UH_HOLD }, sing0: { near: UH_HOLD, mouth: "open" }, sing1: { near: UH_HOLD, mouth: "open", head: { dy: -1 }, up: true },
  reach: { near: [16, 8] }, back: { near: [3, 8], far: [15, 12], lean: -2 }, cast: { near: [15, 7], far: [3, 14], lean: 2 },
  empty: {}, emptySing: { mouth: "open" },
  e0: { legs: 0 }, e1: { legs: 1, bob: -1 }, e2: { legs: 2 }, e3: { legs: 3, bob: -1 },
};
const UH_G = Object.fromEntries(Object.keys(UH_GPOSES).map((k, i) => [k, i]));
const UH_SCARF = ["E", "F", "I", "J"];
const uhaBearerSheet = (i, o) => Object.values(UH_GPOSES).map((p) => uhaBearer(UH_SCARF[i], p, o));

// The man with the board: a working jacket, a woolly hat.
function uhaMan(p = {}) {
  const g = grid(FW, FH), [P, H, V] = pen(g), dy = p.bend ? 4 : (p.bob || 0), lx = p.bend ? 4 : 0, cx = 8;
  const L = typeof p.legs === "number" ? [[[-2, -5], [1, 4]], [[-2, -2], [1, 1]], [[-2, 3], [1, -4]], [[-2, -2], [1, 1]]][p.legs] : [[-3, -3], [1, 2]];
  for (const [a, b] of L) for (let y = 18 + (p.bend ? 2 : dy); y <= 23; y++) { const x = Math.round(cx + a + (b - a) * ((y - 18) / 5)); P(x, y, y >= 22 ? "O" : "X"); P(x + 1, y, y >= 22 ? "O" : "X"); if (y === 23) P(x + 2, y, "O"); }
  for (let y = 11 + dy; y <= 18 + dy && y < 22; y++) { const s = Math.round(lx * (18 + dy - y) / 8); H(cx - 3 + s, cx + 3 + s, y, "j"); P(cx + 1 + s, y, "M"); }
  uhaArm(g, cx - 3 + lx, 12 + dy, (p.far || [2, 17])[0], (p.far || [2, 17])[1], "j");
  const hx = cx + lx + (p.head || 0), hy = 3 + dy + (p.bend ? 1 : 0);
  uhaFace(g, hx, hy, p);
  H(hx - 2, hx + 2, hy - 1, "A"); H(hx - 3, hx + 3, hy, "A"); H(hx - 3, hx + 3, hy + 1, "A"); H(hx - 4, hx + 4, hy + 2, "M"); P(hx, hy - 2, "w");
  uhaArm(g, cx + 3 + lx, 12 + dy, (p.near || [12, 17])[0], (p.near || [12, 17])[1], "j");
  if (p.stone) { const [x, y] = p.stone; H(x - 1, x + 2, y, "x"); H(x, x + 1, y - 1, "U"); }
  return out(g);
}
const UH_MPOSES = {
  w0: { legs: 0, near: [15, 14], far: [13, 14] }, w1: { legs: 1, near: [15, 14], far: [13, 14], bob: -1 }, w2: { legs: 2, near: [15, 14], far: [13, 14] }, w3: { legs: 3, near: [15, 14], far: [13, 14], bob: -1 },
  stand: {}, hold: { near: [15, 14], far: [13, 14] }, tilt: { head: 2, near: [10, 9] }, pocket: { near: [9, 17], stone: [10, 17] },
  show: { near: [15, 13], stone: [16, 12] }, bend: { bend: true, near: [15, 20], far: [4, 18], stone: [16, 21] }, reach: { bend: true, near: [15, 20], far: [4, 18] },
  grin: { mouth: "grin", head: -1, near: [12, 17] }, carry0: { legs: 0, near: [12, 13] }, carry2: { legs: 2, near: [12, 13] },
};
const UH_M = Object.fromEntries(Object.keys(UH_MPOSES).map((k, i) => [k, i]));

// The children, 14 x 18: a girl with a gap in her teeth, a small boy. o:
// dusk (coat and a small round helmet) else a school jumper.
function uhaChild(girl, p = {}, o = {}) {
  const g = grid(14, 20), [P, H, V] = pen(g), cx = 6, dy = (girl ? 0 : 1) + (p.bob || 0), coat = o.dusk ? (girl ? "F" : "J") : girl ? "A" : "u";
  const L = typeof p.legs === "number" ? [[[-2, -4], [1, 3]], [[-2, -2], [1, 1]], [[-2, 2], [1, -3]], [[-2, -2], [1, 1]]][p.legs] : p.legs === "step" ? [[-2, -2], [1, 5]] : [[-2, -2], [1, 1]];
  for (const [a, b] of L) for (let y = 15; y <= 19; y++) { const x = Math.round(cx + a + (b - a) * ((y - 15) / 4)); P(x, y, y === 19 ? "O" : "t"); P(x + 1, y, y === 19 ? "O" : "t"); }
  for (let y = 10 + dy; y <= 15; y++) H(cx - 2 - (girl && y > 12 ? 1 : 0), cx + 2 + (girl && y > 12 ? 1 : 0), y, coat);
  H(cx - 1, cx + 1, 10 + dy, "w");
  const far = p.far || [1, 14], near = p.near || [10, 14];
  uhaArm(g, cx - 2, 11 + dy, far[0], far[1], coat);
  const hy = 3 + dy + (p.tall ? -1 : 0), t = 1;
  for (let y = hy; y <= hy + 6; y++) H(cx - 3, cx + 3, y, "s");
  if (girl) { H(cx - 3, cx + 3, hy - 1, "b"); V(cx - 4, hy, hy + 7, "b"); V(cx - 3, hy, hy + 1, "b"); } else { H(cx - 3, cx + 3, hy - 1, "N"); H(cx - 3, cx + 3, hy, "N"); }
  P(cx, hy + 2, "k"); P(cx + 2, hy + 2, "k");
  if (girl) { H(cx + t - 1, cx + t + 1, hy + 4, "n"); P(cx + t, hy + 4, "o"); H(cx + t - 1, cx + t + 1, hy + 5, "A"); } else H(cx + t - 1, cx + t, hy + 4, "A");
  if (o.dusk) uhaHelmet(g, cx, hy - 3, false);
  // looking round: the whole head turned the other way, the nose out
  if (p.back) { for (let y = Math.max(0, hy - 3); y <= hy + 7; y++) for (let k = 1; k <= 6; k++) { const a = g[y][cx - k]; g[y][cx - k] = g[y][cx + k]; g[y][cx + k] = a; } P(cx - 4, hy + 3, "s");
    for (let y = Math.max(0, hy - 3); y < hy + 7; y++) g[y] = [...g[y].slice(2), ".", "."]; // and leaning back to him, clear of the torch
  }
  uhaArm(g, cx + 2, 11 + dy, near[0], near[1], coat);
  // the chief's helmet, too big: down to her nose
  if (p.helm === "on") { H(cx - 3, cx + 3, hy - 3, "H"); H(cx - 4, cx + 4, hy - 2, "H"); for (let y = hy - 1; y <= hy + 2; y++) H(cx - 5, cx + 5, y, "H"); H(cx - 5, cx + 5, hy + 3, "x"); P(cx - 2, hy - 1, "h"); P(cx - 3, hy, "h"); }
  else if (p.helm) uhaHelmet(g, p.helm[0], p.helm[1], false);
  return out(g);
}
const UH_GRIP = { near: [11, 12], far: [11, 15] }; // both hands on the torch's pole
const UH_CPOSES = {
  w0: { legs: 0, ...UH_GRIP }, w1: { legs: 1, ...UH_GRIP }, w2: { legs: 2, ...UH_GRIP }, w3: { legs: 3, ...UH_GRIP },
  stand: {}, reach: { near: [11, 11], far: [9, 11] }, take: { near: [11, 11], far: [8, 11], helm: [10, 8] }, raise: { near: [10, 2], far: [1, 2], helm: [6, 0] },
  on: { helm: "on" }, up: { near: [12, 3], far: [0, 3], helm: "on" }, hands: { near: [12, 3], far: [0, 3] },
  step: { legs: "step", ...UH_GRIP }, look: { back: true, ...UH_GRIP }, carry: { ...UH_GRIP },
};
const UH_C = Object.fromEntries(Object.keys(UH_CPOSES).map((k, i) => [k, i]));
const uhaChildSheet = (girl, o) => Object.values(UH_CPOSES).map((p) => uhaChild(girl, p, o));

// The dog: small, shaggy, brown, facing right.
const UH_DOG = [0, 1].map((f) => {
  const g = grid(15, 10), [P, H, V] = pen(g);
  H(2, 9, 4, "m"); H(1, 10, 5, "m"); H(1, 10, 6, "m"); H(2, 9, 7, "j");
  V(0, 2, 4, "m"); P(1, 3, "j");
  H(9, 13, 2, "m"); H(9, 14, 3, "m"); H(9, 13, 4, "m"); V(9, 1, 3, "j"); P(12, 2, "k"); P(14, 3, "k"); P(13, 4, "j");
  for (const x of f ? [1, 4, 7, 10] : [3, 4, 9, 8]) V(x, 8, 9, "j");
  return out(g);
});

// ---- the galley: plain light wood on low wheels, a dragon's head at the prow (right), a curled tail, shields, a mast
const GW = 88, GH = 50;
// bare: without mast and stays, for the narrow cut where only the prow comes in.
function uhaGalley(char = false, wheel = 0, bare = false) {
  const g = grid(GW, GH), [P, H, V] = pen(g);
  const wood = char ? "M" : "P", mid = char ? "O" : "p", dark = char ? "L" : "q";
  // the mast and its yard, without a sail
  if (!bare) {
    V(43, 3, 30, mid); V(44, 3, 30, dark); H(31, 57, 8, mid); H(31, 57, 9, dark); P(43, 2, dark);
    line(g, 44, 4, 20, 29, "x"); line(g, 44, 4, 68, 29, "x");
  }
  // the hull: ends swept up
  for (let x = 6; x <= 80; x++) {
    const end = Math.max(0, 14 - Math.min(x - 6, 80 - x)), top = 29 - Math.floor((end * end) / 24), bot = 42 - Math.floor((end * end) / 30);
    for (let y = top; y <= bot; y++) P(x, y, y === top || y === bot ? dark : y === 34 || y === 39 ? mid : wood);
  }
  // the curled tail
  const thick = (pts, c) => { for (let i = 1; i < pts.length; i++) for (let d = 0; d < 4; d++) line(g, pts[i - 1][0] + d, pts[i - 1][1], pts[i][0] + d, pts[i][1], d === 0 ? dark : c); };
  thick([[7, 28], [3, 22], [2, 15], [4, 10], [8, 8], [11, 10], [11, 14], [8, 16], [7, 14]], wood);
  // the dragon's neck and head, looking forward: no horns, a curl behind it
  thick([[72, 29], [75, 22], [74, 15], [71, 10]], wood); thick([[75, 29], [78, 22], [77, 15], [74, 10]], wood);
  for (let y = 4; y <= 13; y++) H(72 + (y < 6 ? 1 : 0), 82 - (y < 6 ? 1 : 0), y, wood);
  H(80, 87, 7, wood); H(80, 87, 8, wood); H(80, 87, 9, mid); H(79, 85, 12, wood); H(79, 86, 13, mid);
  H(73, 81, 3, dark); H(82, 87, 6, dark); P(87, 7, dark); P(86, 8, "k"); H(80, 86, 10, "k"); P(84, 11, "A"); P(85, 11, "A"); P(86, 11, "A");
  H(76, 79, 6, "n"); P(78, 7, "k"); P(79, 7, "k"); P(78, 6, "k"); H(75, 80, 5, dark);
  thick([[72, 6], [68, 5], [66, 8], [68, 10]], mid);
  H(72, 79, 14, dark);
  for (const y of [15, 19, 23]) line(g, 71, y - 1, 74, y + 1, dark);
  // a row of round shields
  const cols = ["A", "f", "J", "w", "F", "A", "f"];
  cols.forEach((c, i) => {
    const ox = 15 + i * 9;
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const r = x * x + y * y; if (r <= 17) px(g, ox + x, 34 + y, r > 10 ? "M" : r <= 2 ? "h" : char ? "x" : c); }
  });
  // low wheels
  for (const ox of [20, 66]) for (let y = -5; y <= 4; y++) for (let x = -5; x <= 5; x++) { const r = x * x + y * y; if (r <= 24) px(g, ox + x, 45 + y, r > 12 ? "L" : (wheel ? x === y || x === -y : !x || !y) ? "q" : "p"); }
  return out(g);
}
// The small galley of the children's procession, as long as two of them.
function uhaPeerie(wheel = 0) {
  const g = grid(40, 26), [P, H, V] = pen(g);
  V(19, 4, 17, "q"); H(13, 26, 6, "p");
  for (let x = 4; x <= 33; x++) { const end = Math.max(0, 7 - Math.min(x - 4, 33 - x)), top = 14 - Math.floor(end / 2), bot = 20 - Math.floor(end / 3); for (let y = top; y <= bot; y++) P(x, y, y === top || y === bot ? "q" : "P"); }
  V(3, 8, 13, "p"); V(4, 8, 13, "P"); H(4, 6, 7, "P"); V(6, 8, 9, "p");
  V(33, 6, 14, "p"); V(34, 6, 14, "P"); H(33, 38, 4, "P"); H(33, 39, 5, "P"); H(35, 39, 7, "p"); H(34, 37, 3, "q"); P(35, 4, "k"); P(36, 6, "A");
  for (const [x, c] of [[10, "A"], [16, "f"], [22, "J"], [28, "F"]]) { H(x - 1, x + 1, 15, c); H(x - 2, x + 2, 16, c); H(x - 1, x + 1, 17, c); P(x, 16, "h"); }
  for (const ox of [11, 27]) for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) { const r = x * x + y * y; if (r <= 10) px(g, ox + x, 22 + y, r > 4 ? "L" : (wheel ? x === y : !x) ? "q" : "p"); }
  return out(g);
}

// ---- the torch, its flame, the fire and the rest
// A stout pole with a thick round head (w 6); lean: the flame's tip to a side; cold: not yet lit.
function uhaTorch(lean = 0, cold = false) {
  const g = grid(9, 17), [P, H, V] = pen(g);
  V(3, 9, 16, "q"); V(4, 9, 16, "p");
  H(3, 4, 6, "j"); H(2, 5, 7, "L"); H(2, 5, 8, "j"); H(2, 5, 9, "L"); H(3, 4, 10, "j");
  if (cold) return out(g);
  const d = lean;
  H(2, 5, 5, "z"); H(2, 5, 4, "z"); H(2 + d, 5 + d, 3, "z"); H(3 + d, 4 + d, 2, "z"); P(3 + 2 * d + (d > 0 ? 1 : 0), 1, "Z"); P(3 + 2 * d + (d > 0 ? 1 : 0), 0, "Z");
  H(3, 4, 5, "y"); H(3, 4, 4, "y"); P(3 + d, 3, "y");
  return out(g);
}
function uhaTongue(g, cx, base, h, w, lean, col) {
  for (let i = 0; i < h; i++) {
    const t = i / h, half = Math.round((w / 2) * Math.sqrt(Math.max(0, 1 - t)) * (t < 0.2 ? 0.8 + t : 1)), x = Math.round(cx + lean * t * t);
    hl(g, x - half, x + half, base - i, col);
  }
}
// The fire over the hull: a tall steady flame, 92 x 72; lean at the tip.
function uhaFire(lean = 0) {
  const g = grid(116, 72);
  const T = [[24, 34, 22], [40, 52, 26], [58, 70, 34], [76, 56, 26], [92, 38, 22]];
  for (const [x, h, w] of T) uhaTongue(g, x, 71, h, w, lean, "Z");
  for (const [x, h, w] of T) uhaTongue(g, x, 71, Math.round(h * 0.7), Math.round(w * 0.65), lean * 0.7, "z");
  for (const [x, h, w] of T) uhaTongue(g, x, 71, Math.round(h * 0.42), Math.round(w * 0.38), lean * 0.4, "y");
  uhaTongue(g, 58, 71, 18, 12, 0, "c");
  return out(g);
}
function uhaFlamelet(lean = 0) {
  const g = grid(10, 9);
  uhaTongue(g, 4, 8, 9, 7, lean, "Z"); uhaTongue(g, 4, 8, 6, 4, lean, "y");
  return out(g);
}
// The embers: a low red heap with the dark prow, the dragon's head, still standing.
function uhaEmbers() {
  const g = grid(40, 36), [P, H] = pen(g);
  const prow = uhaGalley(true);
  for (let y = 2; y <= 31; y++) for (let x = 62; x <= 87; x++) { const ch = prow[y][x]; if (ch !== "." && (x >= 66 || y < 18)) P(x - 52, y + 1, ch === "A" ? "A" : ch === "n" ? "x" : "L"); }
  for (let y = 0; y < 7; y++) H(4 + (6 - y), 34 - (6 - y), 29 + y, y < 2 ? "A" : y < 4 ? "Z" : "d");
  for (const x of [9, 14, 20, 26, 31]) { P(x, 32, "y"); P(x + 1, 33, "z"); P(x - 1, 30, "z"); }
  return out(g);
}
// The Bill: a tall board on two legs, a painted boat on waves, grey lines, no letters.
function uhaBill() {
  const g = grid(30, 48), [P, H, V] = pen(g);
  V(4, 33, 43, "q"); V(5, 33, 43, "p"); V(24, 33, 47, "q"); V(25, 33, 47, "p");
  for (let y = 1; y <= 34; y++) H(1, 28, y, y === 1 || y === 34 ? "q" : "w");
  V(1, 1, 34, "q"); V(28, 1, 34, "q");
  for (let y = 3; y <= 17; y++) H(3, 26, y, y < 12 ? "g" : "v");
  for (let x = 3; x <= 26; x += 4) { H(x, x + 1, 13, "n"); H(x + 2, x + 3, 16, "u"); }
  V(14, 4, 11, "o"); for (let i = 0; i < 6; i++) H(15, 15 + i, 4 + i, "A");
  H(9, 20, 11, "b"); H(10, 19, 12, "b"); H(11, 18, 13, "a"); P(8, 10, "b"); P(21, 10, "b");
  for (const [y, b] of [[21, 25], [24, 22], [27, 26], [30, 19]]) for (let x = 4; x <= b; x++) if (x % 7 !== 2) P(x, y, "x");
  return out(g);
}
const UH_STONE = [".UUUUU.", "xUUUUUx", "xxxxxxx"];
// A plain long building with a wide door; windows: "day" or "lit"; open door.
function uhaHall(lit, open) {
  const g = grid(72, 46), [P, H, V] = pen(g);
  for (let y = 0; y < 12; y++) H(12 - y, 59 + y, y + 1, y === 0 ? "L" : "X");
  for (let y = 13; y <= 45; y++) H(2, 69, y, "U");
  H(1, 70, 13, "L"); V(2, 13, 45, "x"); V(69, 13, 45, "x"); H(2, 69, 45, "x");
  for (const x of [6, 18, 50, 62]) { for (let y = 21; y <= 30; y++) H(x - 1, x + 6, y, "x"); for (let y = 22; y <= 29; y++) H(x, x + 5, y, lit ? "f" : "g"); V(x + 2, 22, 29, "x"); H(x, x + 5, 25, "x"); }
  for (let y = 16; y <= 45; y++) H(26, 45, y, "x");
  for (let y = 17; y <= 45; y++) H(27, 44, y, open ? (lit ? "y" : "t") : "q");
  if (!open) { V(35, 17, 45, "M"); V(36, 17, 45, "M"); P(33, 31, "y"); P(38, 31, "y"); }
  else { for (let y = 17; y <= 45; y++) { H(27, 29, y, "q"); H(42, 44, y, "q"); } }
  return out(g);
}
// Two hands closed on a child's torch, drawn over the pole.
const UH_HANDS = out(grid(2, 5).map((r, y) => r.map(() => (y === 2 ? "." : "s"))));
const UH_STEAM = ["...VVVV...", ".VVnnnnVV.", "VnnnnnnnnV", "VnnnwwnnnV", ".VnnnnnnV.", "..VVVVVV.."];
const UH_NOTE = ["...kk", "...k.k", "...k..", ".kkk..", "kkkk..", ".kk..."].map((r) => r.padEnd(6, "."));
const UH_BREATH = ["..VVV.", ".VnnnV", "VnnnnV", ".VVVV."];
const uhaDisc = (w, h, rim, core, edge) => { const g = grid(w, h); for (let y = 0; y < h; y++) { const t = (y - (h - 1) / 2) / (h / 2), x = Math.round((w / 2) * (1 - Math.sqrt(Math.max(0, 1 - t * t)))); hl(g, x, w - 1 - x, y, y === 0 || y === h - 1 ? edge : core); px(g, x, y, rim); px(g, w - 1 - x, y, rim); } return out(g); };
const UH_FIELD = uhaDisc(120, 10, "g", "n", "g");
const UH_MELT = uhaDisc(112, 8, "j", "M", "j");
// ---- the sheets: one group per look of a figure (painted when first used)
const art = (frames, o) => ({ frames, pal: UH_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const UH_LOOKS = ["", "Back", "Front", "Hood", "HoodBack", "HoodFront", "Hot", "HotBack", "HotFront"];
const lookOpts = (l) => ({ hood: l.startsWith("Hood"), hot: l.startsWith("Hot"), stream: l.endsWith("Back") ? "back" : l.endsWith("Front") ? "front" : "" });
const UH_PEOPLE = Object.keys(UH_WHO);
const UH_DEFS = Object.fromEntries(UH_LOOKS.map((l) => [l, Object.fromEntries([
  ...UH_PEOPLE.map((k) => [k + l, art(uhaSheet(k, lookOpts(l)))]),
  ...[0, 1, 2, 3].map((i) => ["bearer" + i + l, art(uhaBearerSheet(i, lookOpts(l)))]),
  ["chiefLit" + l, art(uhaSheet("chief", { ...lookOpts(l), lit: true }))],
])]));
const UH_DRESS = Object.fromEntries(UH_LOOKS.map((l) => [l, lazyArt(UH_DEFS[l])]));
const UH_SNOWS = {
  ...Object.fromEntries(UH_PEOPLE.map((k) => ["snow" + k, over(snowTop(uhaSheet(k, {}), { rel: true, maxRow: 8 }))])),
  ...Object.fromEntries([0, 1, 2, 3].map((i) => ["snowbearer" + i, over(snowTop(uhaBearerSheet(i, {}), { rel: true, maxRow: 8 }))])),
  snowman: over(snowTop(Object.values(UH_MPOSES).map(uhaMan), { rel: true, maxRow: 6 })),
};
const frostRows = (() => { const g = grid(GW + 2, GH + 2), [P, H] = pen(g); H(74, 82, 4, "n"); H(81, 88, 7, "n"); H(73, 76, 7, "g"); H(80, 87, 13, "n"); for (const [x, y] of [[84, 14], [84, 15], [87, 14], [81, 14], [76, 22], [78, 18], [70, 7]]) P(x, y, "n"); P(84, 16, "g"); return out(g); })();
const shieldSnow = (() => { const g = grid(GW + 2, GH + 2); for (let i = 0; i < 7; i++) for (let y = -4; y <= -2; y++) for (let x = -4; x <= 4; x++) if (x * x + y * y <= 17) px(g, 16 + i * 9 + x, 35 + y, y === -2 ? "g" : "n"); return g.map((r) => r.join("")); })();
const galleySnow = snowTop([uhaGalley()], { rel: true, maxRow: 40 });
const UH_REST = {
  galley: art([uhaGalley(false, 0), uhaGalley(false, 1)]), burnt: art([uhaGalley(true, 0), uhaGalley(true, 1)]),
  gsnow: over(galleySnow), shields: over([shieldSnow]), prow: art([uhaGalley(false, 0, true), uhaGalley(false, 1, true)]), psnow: over(snowTop([uhaGalley(false, 0, true)], { rel: true, maxRow: 40 })), frost: over([frostRows]), peerie: art([uhaPeerie(0), uhaPeerie(1)]),
  man: art(Object.values(UH_MPOSES).map(uhaMan)), dog: art(UH_DOG),
  girlDay: art(uhaChildSheet(true, {})), boyDay: art(uhaChildSheet(false, {})), girlDusk: art(uhaChildSheet(true, { dusk: true })), boyDusk: art(uhaChildSheet(false, { dusk: true })),
  torch: art([uhaTorch(0)]), pole: art([uhaTorch(0, true)]), kidTorch: art([uhaTorch(0)]), hands: art([UH_HANDS]), torchR: art([uhaTorch(1)]), torchL: art([uhaTorch(-1)]),
  fire: art([uhaFire(0)], { ring: false }), fireR: art([uhaFire(14)], { ring: false }),
  flamelet: art([uhaFlamelet(0)]), flameletR: art([uhaFlamelet(2)]), embers: art([uhaEmbers()], { scale: 1 }),
  bill: art([uhaBill()]), billSnow: over(snowTop([uhaBill()], { rel: true, maxRow: 1, thick: 2 })), stone: art([UH_STONE]),
  hall: art([uhaHall(false, false), uhaHall(false, true)]), hallLit: art([uhaHall(true, false), uhaHall(true, true)]),
  note: art([UH_NOTE], { ring: false }), steam: art([UH_STEAM], { ring: false }), breath: art([UH_BREATH], { ring: false }), field: art([UH_FIELD], { ring: false }), melt: art([UH_MELT], { ring: false }),
  river: art([uhaFlamelet(0)], { scale: 1 }),
};
const sprites = lazyArt({ ...UH_SNOWS, ...UH_REST });
const ART = { ...Object.assign({}, ...UH_LOOKS.map((l) => UH_DEFS[l])), ...UH_SNOWS, ...UH_REST };

// ---- the story's choices (pure; the unit tests check them)
// The scenes of a phase in order: the first opens, the others follow.
function sceneOf(ctx) {
  if (smallHours(ctx)) return ["board"];
  const night = ["procession", "ring", "halls"];
  if (ctx.phase === "dawn") return ["march"];
  if (ctx.phase === "morning") return ["march", "bill"];
  if (ctx.phase === "afternoon") return ["visits"];
  if (ctx.phase === "dusk") return ctx.lastPhase === "dusk" ? night : ["junior"];
  return night;
}
// The scene of this window and the weather's choices; st: what the date has seen.
function planOf(ctx, st = {}) {
  const list = sceneOf(ctx);
  let scene = list[0];
  if (list.length === 2) scene = st.marched ? "bill" : "march";
  else if (list.length === 3) scene = !st.walked ? "procession" : !st.burnt ? "ring" : "halls";
  const f = ctx.family, t = Number.isFinite(ctx.temperature) ? ctx.temperature : null;
  const rain = f === "rain" || f === "storm" || f === "exceptional", storm = f === "storm" || f === "exceptional";
  const hot = t != null ? t >= 25 : ctx.band === "hot";
  const wind = windOf(ctx) >= 2 || storm;
  return {
    scene, rain, storm, wind, snow: f === "snow", fog: f === "fog", freezing: ctx.band === "freezing", hot,
    look: rain ? "Hood" : hot ? "Hot" : "",
  };
}
// The kind of stage a card w px wide gives a scene ("full", "small" or null: the bottom of the screen).
const UH_NEED = { board: [100, 100], bill: [260, 160], visits: [220, 140], junior: [220, 140], halls: [260, 160], march: [340, 200], procession: [340, 200], ring: [340, 200] };
function stageFor(scene, w) {
  const [full, small] = UH_NEED[scene];
  return w >= full ? "full" : w >= small ? "small" : null;
}
// The ring's figures on a card w px wide: kinds by name, "bearer<i>".
const ringCast = (w) => (w >= 480 ? ["chief", "broad", "thin", "bearer0", "bearer1", "woman", "old", "bearer2", "bearer3"] : ["chief", "bearer0", "old", "bearer1", "broad", "bearer2"]);
// Their places beside a ship from sl to sr (px on the card): both sides, or all to windward (left); far: px farther off.
function ringPlaces(w, n, sl, sr, windward, far = 0) {
  const spread = (a, b, k) => Array.from({ length: k }, (_, i) => (k === 1 ? (a + b) / 2 : a + ((b - a) * i) / (k - 1)));
  const lim = (a, b, k) => { const s = Math.min(29, (b - a) / Math.max(1, k - 1)); return [a, a + s * (k - 1)]; };
  if (windward) { const b = sl - 6 - far, [, e] = lim(12, b, n); const x0 = Math.max(12, b - (e - 12)); return spread(x0, b, n).map((x) => ({ x, side: 1 })); }
  const nl = Math.ceil(n / 2), nr = n - nl;
  const lb = sl - 6 - far, ls = Math.min(29, (lb - 12) / Math.max(1, nl - 1)), ra = sr + 6 + far, rs = Math.min(29, (w - 12 - ra) / Math.max(1, nr - 1));
  return [...Array.from({ length: nl }, (_, i) => ({ x: lb - ls * (nl - 1 - i), side: 1 })), ...Array.from({ length: nr }, (_, i) => ({ x: ra + rs * i, side: -1 }))];
}

// ---- playing
const CHIEF = { name: "chief" };
const half = (a) => a.w / 2;
const lit = (X, a, from, to, ms) => X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
const show = (X, a, ms = 600) => { a.el.style.opacity = "0"; return lit(X, a, 0, 1, ms); };
const hide = (X, a, ms = 600) => lit(X, a, +a.el.style.opacity || 1, 0, ms);
const put = (X, a, x, d = 1, up = 0) => { X.C.place(a, x, X.y - up, d); X.C.pose(a, a.still != null ? a.still : 0, d); };
const front = (a) => a.el.parentNode.appendChild(a.el);
// A loop beside the scene, every ms until the scene ends.
function every(X, ms, fn) {
  (async () => { for (let i = 0; await X.C.wait(i ? ms : ms / 2); i++) { if (X.done) break; fn(i); } })().catch(() => {});
}
// Where the mouth or hand is now, also in the middle of a walk.
const atActor = (a, p) => { const q = actorAt(a.el) || a; return { x: q.x + q.d * (p[0] - a.w / 2), y: q.y - a.h + 2 + p[1] }; };
const onCard = (X, x) => x >= X.l && x <= X.r;
// A layer cut off at the card's two ends: who walks in it comes on and goes off there.
function cut(X) {
  const el = document.createElement("div");
  el.style.cssText = `position:absolute;left:0;top:0;width:0;height:0;clip-path:polygon(${X.l}px -3000px,${X.r}px -3000px,${X.r}px 3000px,${X.l}px 3000px)`;
  X.run.stage.appendChild(el);
  X.boxes.push(el);
  return (list) => list.forEach((a) => el.appendChild(a.el));
}
const artPx = (c, r) => [(c + 1) * 2, (r + 1) * 2]; // a grid cell's px in the outlined sprite

// Breath in the cold: a puff with a blue-grey edge at the mouth.
function breathes(X, a, mouthRow = 8) {
  if (!X.P.freezing || X.indoors) return;
  every(X, 2100, () => {
    if (a.quiet || !a.el.isConnected || +getComputedStyle(a.el).opacity < 0.5) return;
    const m = atActor(a, artPx(12, mouthRow));
    if (onCard(X, m.x)) rise(X.run, X.run.stage, X.S.breath, m.x + a.d * 11, m.y + 5, { dx: a.d * 14, up: 1, ms: 1300, clear: true });
  });
}
function singsNow(X, a) {
  const m = atActor(a, artPx(12, 3));
  if (onCard(X, m.x)) rise(X.run, X.run.stage, X.S.note, m.x + a.d * 4, m.y - 6, { up: 26, ms: 1700, clear: true });
}
const flip = (X, d) => (X.P.wind ? (d > 0 ? "Front" : "Back") : "");
// Facing d, in the wind (which blows to the right): the sheet for that way.
const dressOf = (X, name, d) => {
  const l = X.P.look + flip(X, d), key = name + (UH_LOOKS.includes(l) ? l : X.P.look);
  return UH_DRESS[UH_LOOKS.includes(l) ? l : X.P.look]()[key];
};
function person(X, name, d = 1, o = {}) {
  const who = name === "chiefLit" ? "chief" : name;
  const bearer = name.startsWith("bearer");
  const a = X.C.actor(dressOf(X, name, d), who === "chief" ? CHIEF.name : bearer ? "bearer" : "squad", {
    dress: (el) => { el.dataset.who = who; if (X.P.snow) X.run.wear(el, X.S["snow" + who], null, null, "snowcap"); },
  });
  a.name = who;
  a.d = d;
  a.still = bearer ? UH_G.stand : UH_F.stand;
  if (o.walk) a.walkFrom = o.walk;
  breathes(X, a, bearer ? 9 : 8);
  X.all.push(a);
  return a;
}
const F = UH_F, G = UH_G;
function faceTo(X, a, d) { X.C.pose(a, a.still, d); }
const poseF = (X, a, f, d = a.d) => X.C.pose(a, f, d);
// A torch in a bearer's hand; o.cold: the pole alone, to be lit (light).
function torch(X, a, o = {}) {
  const lean = X.P.wind ? (a.d > 0 ? X.S.torchR : X.S.torchL) : X.S.torch;
  const sp = o.cold ? X.S.pole : lean;
  const [hx, hy] = artPx(o.col || UH_HOLD[0], o.row || UH_HOLD[1]);
  const x = hx + 2 - sp.w / 2, y = hy - 24;
  const box = wearFrame(a.el, sp, x, y, o.cold ? "pole" : "torch");
  a.torch = { box, sp, x, y, lit: !o.cold, flame: lean };
  if (!o.cold) burns(X, a);
  return box;
}
// The pole takes a flame.
function light(X, a) {
  const t = a.torch, old = t.box;
  t.box = wearFrame(a.el, t.flame, parseFloat(old.style.left), parseFloat(old.style.top), "torch");
  t.sp = t.flame;
  t.lit = true;
  X.C.wait(700).then(() => old.remove()).catch(() => {});
  burns(X, a);
}
// A lit torch's disc in fog, its hiss and steam in rain.
function burns(X, a) {
  const t = a.torch;
  if (X.P.fog) t.box.insertAdjacentHTML("beforebegin", steadyGlowHtml(36, t.x + t.sp.w / 2, t.y + 7, { opacity: 1, bg: "radial-gradient(circle, rgba(255,176,80,.75) 0 48%, rgba(255,176,80,0) 72%)", attrs: 'data-uha="disc"' }));
  if (X.P.rain) every(X, 1100 + Math.random() * 500, () => { if (a.torch) { const q = atActor(a, [a.torch.x + a.torch.sp.w / 2, a.torch.y + 4]); if (onCard(X, q.x)) steam(X, q.x, q.y); } });
}
const steam = (X, x, y) => rise(X.run, X.run.stage, X.S.steam, x, y, { up: 30, ms: 1600, clear: true, hold: 0.55 });
const note = (X, a) => every(X, 1500 + Math.random() * 600, () => { if (X.singing) singsNow(X, a); });

// The torch moves with the hand that holds it, to the grid cell (col, row).
function torchTo(a, col, row) {
  const t = a.torch, [hx, hy] = artPx(col, row);
  t.box.style.left = `${hx + 2 - t.sp.w / 2}px`;
  t.box.style.top = `${hy - 24}px`;
}
// The group walks together by dx (px, the same for all), the walk frames chosen by each.
function march(X, list, dx, ms) {
  return Promise.all(list.map((a) => {
    const from = a.x, to = from + dx;
    if (a.walkFrom !== null) X.C.pose(a, a.walkFrom || (a.name && a.name.startsWith("bearer") ? { from: 0, n: 4, ms: 800 } : { from: 0, n: 4, ms: 800 }), a.d);
    a.x = to;
    return X.C.move(a.el, [X.C.at(a, from, a.y), X.C.at(a, to, a.y)], ms);
  }));
}
const fadeAll = (X, list, ms = 700) => Promise.all(list.filter(Boolean).map((a) => hide(X, a, ms)));

// The galley: the hull actor, with its snow and frost.
function galleyActor(X, x, d, o = {}) {
  const sp = o.peerie ? X.S.peerie : o.prow ? X.S.prow : X.S.galley;
  const a = X.C.actor(sp, o.peerie ? "peerie" : "galley", { n: 2 });
  a.still = 0;
  a.walkFrom = { from: 0, n: 2, ms: 500 };
  put(X, a, x, d);
  if (!o.peerie && X.P.snow) { X.run.wear(a.el, o.prow ? X.S.psnow : X.S.gsnow, null, null, "snowcap"); X.run.wear(a.el, X.S.shields, null, null, "snowcap"); }
  if (!o.peerie && X.P.freezing) X.run.wear(a.el, X.S.frost, null, null, "frost");
  return a;
}
// Ropes from the prow out to the leading hauler's hand: their own actor, in front of the haulers, moved with the ship.
function ropes(X, gal, len) {
  const r = X.C.actor(X.S.stone, "ropes");
  r.still = 0;
  r.walkFrom = null;
  put(X, r, gal.x - gal.w / 2 + 16 - len / 2, 1);
  r.el.fr.style.visibility = "hidden";
  const mid = r.h - 2 - 24;
  for (const [dy, c] of [[-2, "#8a6a40"], [2, "#5c4327"]]) r.el.fl.insertAdjacentHTML("beforeend", `<div data-uha="rope" style="position:absolute;left:${Math.round(r.w / 2 - len / 2)}px;top:${mid + dy}px;width:${Math.round(len)}px;height:2px;background:${c}"></div>`);
  return r;
}
// The galley's stern (where the chief stands), px right of its centre when it faces d.
const helmX = (gal, d) => gal.x - d * 42;
const DECK = 34; // how far the chief's feet are above the card's edge, aboard

// The Bill, standing: its board actor; o.lean: degrees.
function billAt(X, x, o = {}) {
  const b = X.C.actor(X.S.bill, "bill");
  b.still = 0;
  put(X, b, x, 1);
  b.el.dataset.sfReach = "8";
  if (!o.bare) {
    const st = X.C.actor(X.S.stone, "stone");
    st.still = 0;
    put(X, st, x - 21, 1);
    b.stone = st;
    if (o.hidden !== true) show(X, st, 900);
  }
  if (X.P.snow) X.run.wear(b.el, X.S.billSnow, null, null, "snowcap");
  return b;
}

// ---- small hours: the board goes up
async function boardScene(X) {
  const { C, S } = X, w = X.w;
  const man = C.actor(S.man, "man", { speed: 24 });
  man.still = UH_M.stand;
  X.all.push(man);
  if (X.P.snow) X.run.wear(man.el, S.snowman, null, null, "snowcap");
  breathes(X, man);
  const bx = X.l + Math.min(w - 34, Math.max(70, w * 0.55)), x0 = bx - 40 - Math.min(40, Math.max(0, bx - 40 - X.l - 14)), mx = bx - 40;
  const b = billAt(X, x0 + 40, { bare: true });
  front(man);
  put(X, man, x0, 1);
  C.pose(man, UH_M.hold, 1);
  await Promise.all([show(X, man), show(X, b)]);
  const ms = Math.max(1, ((mx - x0) / 16) * 1000);
  C.pose(man, { from: UH_M.w0, n: 4, ms: 800 }, 1);
  const carried = C.walk(b, null, bx, 16);
  man.x = mx;
  await $(Promise.all([carried, C.move(man.el, [C.at(man, x0, X.y), C.at(man, mx, X.y)], ms)]).then((r) => r.every(Boolean)));
  C.pose(man, UH_M.hold, 1);
  await $(C.wait(700));
  // he steps back; the board leans
  C.pose(man, UH_M.stand, 1);
  b.el.fr.style.transformOrigin = "80% 100%";
  X.run.fx(b.el.fr, [{ transform: "rotate(0deg)" }, { transform: "rotate(-9deg)" }], { duration: 500, fill: "forwards" });
  b.el.fr.dataset.uha = "lean";
  const back = Math.max(X.l + 14, mx - 16);
  C.pose(man, { from: UH_M.w0, n: 4, ms: 900 }, 1);
  man.x = back;
  await $(C.move(man.el, [C.at(man, mx, X.y), C.at(man, back, X.y)], 900));
  C.pose(man, UH_M.tilt, 1);
  await $(C.wait(1500));
  C.pose(man, UH_M.pocket, 1);
  await $(C.wait(900));
  C.pose(man, UH_M.show, 1);
  await $(C.wait(800));
  const sx = bx - 21;
  C.pose(man, { from: UH_M.w0, n: 4, ms: 900 }, 1);
  const near = sx - 19;
  man.x = near;
  await $(C.move(man.el, [C.at(man, back, X.y), C.at(man, near, X.y)], 900));
  C.pose(man, UH_M.bend, 1);
  await $(C.wait(900));
  const stone = C.actor(S.stone, "stone");
  put(X, stone, sx, 1);
  front(man);
  C.pose(man, UH_M.reach, 1);
  X.run.fx(b.el.fr, [{ transform: "rotate(-9deg)" }, { transform: "rotate(0deg)" }], { duration: 600, fill: "forwards" });
  b.el.fr.dataset.uha = "straight";
  await $(C.wait(1000));
  const look = Math.max(X.l + 14, bx - 46);
  C.pose(man, { from: UH_M.w0, n: 4, ms: 900 }, 1);
  man.x = look;
  await $(C.move(man.el, [C.at(man, near, X.y), C.at(man, look, X.y)], 800));
  C.pose(man, UH_M.tilt, 1);
  await $(C.wait(1100));
  C.pose(man, UH_M.grin, 1);
  await $(C.wait(2000));
  await $(fadeAll(X, [man, b, stone]).then(() => true));
}

const GAP = 31;
// The squad along two ropes, the galley behind, the chief at the helm (d -1: travelling left).
function galleyTeam(X, gx, o = {}) {
  const d = -1, pull = pullOf(X);
  const chief = person(X, o.lit ? "chiefLit" : "chief", d);
  chief.still = F.helm;
  chief.walkFrom = null;
  const gal = galleyActor(X, gx, d);
  put(X, chief, helmX(gal, d), d, DECK);
  chief.el.parentNode.insertBefore(chief.el, gal.el);
  C_pose(X, chief, F.helm, d);
  // the leading two, then the two nearer the prow: the thin one, the old one behind him
  const names = o.names || ["broad", "woman", "thin", "old"];
  const prow = gx - gal.w / 2 + 14;
  const ha = names.map((n, i) => {
    const a = person(X, n, d);
    a.walkFrom = { from: pull, n: 4, ms: 820 };
    a.still = pull + 1;
    put(X, a, prow - 14 - (names.length - 1 - i) * GAP, d);
    C_pose(X, a, a.still, d);
    return a;
  });
  const rope = ropes(X, gal, gal.x - gal.w / 2 + 16 - ha[0].x + 8);
  return { chief, gal, haulers: ha, rope };
}
const C_pose = (X, a, f, d) => X.C.pose(a, f, d);
const pullOf = (X) => (X.P.storm ? F.gale0 : F.pull0);

// ---- dawn and morning: the march
// Comes on at the card's right end, ropes first, and walks to the left end.
async function marchScene(X) {
  const { C, S } = X, small = X.kind === "small";
  if (small) return prowScene(X, false);
  const n = 4;
  const end = X.l + 14 + 90 + (n - 1) * GAP, gx0 = X.r + 20 + 90 + (n - 1) * GAP;
  const dx = end - gx0;
  const inside = cut(X);
  const T = galleyTeam(X, gx0);
  const dog = C.actor(S.dog, "dog", { n: 2 });
  dog.still = 0;
  put(X, dog, gx0 + 90 + 18, -1);
  const [, , thin, old] = T.haulers;
  thin.walkFrom = { from: F.up0, n: 2, ms: 560 };
  C.pose(thin, F.up0, -1);
  const movers = [T.chief, T.gal, ...T.haulers, T.rope, dog];
  inside(movers);
  const pull = { from: pullOf(X), n: 4, ms: 820 };
  dog.walkFrom = { from: 0, n: 2, ms: 300 };
  T.chief.walkFrom = F.helm;
  const ms = Math.min(24000, (Math.abs(dx) / 17) * 1000), part = (k) => march(X, movers, dx * k, ms * k).then((r) => r.every(Boolean));
  await $(part(0.55));
  // the old one touches his shoulder; he looks ahead and falls in
  old.walkFrom = F.shoulder;
  C.pose(old, F.shoulder, -1);
  await $(part(0.12));
  thin.walkFrom = pull;
  old.walkFrom = pull;
  await $(part(0.33));
  movers.forEach((a) => C.pose(a, a === dog || a === T.gal || a === T.rope ? 0 : a === T.chief ? F.helm : pullOf(X) + 1, -1));
  await $(C.wait(Math.max(1500, 24000 - ms)));
  await fadeAll(X, movers);
  return true;
}
// A card too narrow for the ship: the chief and two of the squad walk in from the card's right end,
// the ropes behind them leading to the prow, which is all of the ship that comes on; at night the
// bearers walk ahead with their torches.
async function prowScene(X, night) {
  const { C } = X, d = -1, SHOWN = 54; // the front of the ship, the part that comes on
  const inside = cut(X);
  const count = night ? Math.max(0, Math.min(2, Math.floor((X.w - SHOWN - 3 * 29 - 16) / 29))) : 0;
  const names = ["old", "broad", "chief"]; // from the prow outwards
  const first = X.r - SHOWN - 18, leftmost = first - (names.length + count - 1) * 29;
  const way = X.r - leftmost + 20;
  const prow = galleyActor(X, X.r - SHOWN + 90 + way, d, { prow: true });
  prow.el.dataset.sfProw = "";
  const P = names.map((n, i) => {
    const a = person(X, n, d);
    a.walkFrom = { from: n === "chief" ? F.w0 : pullOf(X), n: 4, ms: 820 };
    a.still = n === "chief" ? F.stand : pullOf(X) + 1;
    put(X, a, first - i * 29 + way, d);
    C.pose(a, a.still, d);
    return a;
  });
  const [old, broad, chief] = P;
  const rope = ropes(X, prow, prow.x - prow.w / 2 + 16 - broad.x + 8);
  const B = Array.from({ length: count }, (_, i) => {
    const a = person(X, "bearer" + i, d);
    a.walkFrom = { from: G.w0, n: 4, ms: 820 };
    put(X, a, first - (names.length + i) * 29 + way, d);
    C.pose(a, G.stand, d);
    torch(X, a);
    return a;
  });
  const all = [prow, ...P, rope, ...B];
  inside(all);
  const glow = night ? glowAt(X, X.r - 4) : null;
  if (glow) show(X, glow, 1500);
  await $(march(X, all, -way, (way / 12) * 1000).then((r) => r.every(Boolean)));
  all.forEach((a) => C.pose(a, a.still, a.d));
  C.pose(chief, F.lift, d);
  C.pose(broad, F.laugh0, d);
  await $(C.wait(2200));
  C.pose(chief, F.stand, d);
  C.pose(broad, pullOf(X) + 1, d);
  await $(C.wait(2200));
  await fadeAll(X, [...all, glow]);
  return true;
}

// ---- morning: the board
async function billScene(X) {
  const { C } = X, small = X.kind === "small";
  const bx = small ? X.l + 34 : X.l + 32;
  const bill = billAt(X, bx);
  const names = small ? ["broad", "chief"] : ["woman", "broad", "thin", "old", "chief"];
  const prow = !small && X.w >= 320 ? galleyActor(X, X.r + 12, -1, { prow: true }) /* its cut side lies on the card's end */ : null;
  if (prow) prow.el.fr.style.clipPath = "inset(0 0 0 100px)";
  const lim = prow ? X.r - 92 : X.r - 16;
  const gap = Math.min(36, (lim - bx - 44) / Math.max(1, names.length - 1));
  const P = Object.fromEntries(names.map((n, i) => {
    const a = person(X, n, -1);
    put(X, a, bx + 44 + i * gap, -1);
    C.pose(a, F.stand, -1);
    return [n, a];
  }));
  await $(Promise.all([bill, prow, ...Object.values(P)].filter(Boolean).map((a) => show(X, a, 900))).then(() => true));
  await $(C.wait(1200));
  for (const a of Object.values(P)) { C.pose(a, F.tilt, -1); await $(C.wait(350)); }
  await $(C.wait(1800));
  const order = small ? ["broad", "chief"] : ["broad", "woman", "thin", "old", "chief"];
  const shake = (a) => C.pose(a, { from: F.laugh0, n: 2, ms: 440 }, -1);
  for (const n of order) {
    shake(P[n]);
    if (n === "chief") break;
    await $(C.wait(n === "broad" ? 2600 : 1300));
  }
  await $(C.wait(2000));
  C.pose(P.chief, F.point, -1);
  await $(C.wait(2600));
  C.pose(P.chief, { from: F.laugh0, n: 2, ms: 440 }, -1);
  await $(C.wait(2600));
  for (const a of Object.values(P)) C.pose(a, F.stand, -1);
  await $(C.wait(1500));
  await fadeAll(X, [bill, prow, ...Object.values(P)]);
  return true;
}

// ---- afternoon: the school
async function visitsScene(X) {
  const { C, S } = X, small = X.kind === "small";
  let hall = null;
  const bx = X.l + 76;
  if (!small) { hall = C.actor(S.hall, "school"); hall.still = 0; put(X, hall, bx, 1); }
  const left = small ? X.l + 24 : X.l + 72 + 10;
  const kid = (name, sp, x) => { const a = C.actor(sp, name); a.still = UH_C.stand; put(X, a, x, 1); C.pose(a, UH_C.stand, 1); X.all.push(a); breathes(X, a, 10); return a; };
  const girl = kid("girl", S.girlDay, small ? left : left + 22), boy = small ? null : kid("boy", S.boyDay, left - 8);
  const cx = girl.x + 30;
  const chief = person(X, "chief", -1);
  put(X, chief, cx, -1);
  C.pose(chief, F.stand, -1);
  const names = small ? [] : X.w >= 400 ? ["broad", "woman", "thin", "old"] : ["broad", "old"];
  const gap = Math.min(29, (X.r - 14 - cx - 30) / Math.max(1, names.length - 1));
  const squad = names.map((n, i) => { const a = person(X, n, -1); put(X, a, cx + 30 + i * gap, -1); C.pose(a, F.stand, -1); return a; });
  await $(Promise.all([hall, girl, boy, chief, ...squad].filter(Boolean).map((a) => show(X, a, 900))).then(() => true));
  await $(C.wait(2000));
  C.pose(chief, F.kneel, -1);
  await $(C.wait(1500));
  C.pose(chief, F.kneelOff, -1);
  await $(C.wait(900));
  // the helmet travels in his hands to hers: both hold it for a moment
  C.pose(chief, F.kneelGive, -1);
  C.pose(girl, UH_C.reach, 1);
  await $(C.wait(1400));
  C.pose(girl, UH_C.take, 1);
  await $(C.wait(150));
  C.pose(chief, F.kneelBack, -1);
  await $(C.wait(500));
  C.pose(chief, F.kneelBare, -1);
  C.pose(girl, UH_C.raise, 1);
  await $(C.wait(900));
  C.pose(girl, UH_C.on, 1);
  await $(C.wait(1800));
  C.pose(girl, UH_C.up, 1);
  await $(C.wait(700));
  squad.forEach((a) => C.pose(a, F.arms, -1));
  C.pose(chief, F.bareStand, -1);
  if (boy) C.pose(boy, UH_C.hands, 1);
  await $(C.wait(4200));
  C.pose(girl, UH_C.on, 1);
  squad.forEach((a) => C.pose(a, F.stand, -1));
  if (boy) C.pose(boy, UH_C.stand, 1);
  await $(C.wait(3000));
  await fadeAll(X, [hall, girl, boy, chief, ...squad]);
  return true;
}

// ---- dusk: the children's procession
async function juniorScene(X) {
  const { C, S } = X, small = X.kind === "small";
  const d = 1;
  const kid = (name, sp, x) => {
    const a = C.actor(sp, name); a.still = UH_C.carry; put(X, a, x, d); C.pose(a, UH_C.carry, d); X.all.push(a); breathes(X, a, 10);
    wearFrame(a.el, S.kidTorch, 16, 2, "torch");
    wearFrame(a.el, S.hands, 22, 24, "hands");
    a.torch = { box: null };
    return a;
  };
  const dx = Math.max(20, Math.min(X.w - (small ? 90 : 210), 260));
  const enter = Math.max(0, 150 - dx); // a short card: they walk in from its left end, so that the walk lasts
  const x0 = X.l + 16 - enter;
  const boy = kid("boy", S.boyDusk, x0), girl = kid("girl", S.girlDusk, x0 + 32);
  let gal = null, man = null;
  if (!small) {
    gal = galleyActor(X, x0 + 32 + 22 + 40, d, { peerie: true });
    man = person(X, "bearer1", d);
    put(X, man, gal.x + 40 + 14, d);
    man.walkFrom = { from: G.e0, n: 4, ms: 900 };
    man.still = G.empty;
    C.pose(man, G.empty, d);
    // his hand on the rope of the small galley
    man.el.fl.insertAdjacentHTML("beforeend", `<div data-uha="rope" style="position:absolute;left:-18px;top:${man.h - 16}px;width:${32}px;height:2px;background:#5c4327"></div>`);
  }
  const all = [boy, girl, gal, man].filter(Boolean);
  if (enter) cut(X)(all);
  await $(Promise.all(all.map((a) => show(X, a, 900))).then(() => true));
  const walk = (a) => (a === man ? { from: G.e0, n: 4, ms: 900 } : a === gal ? { from: 0, n: 2, ms: 500 } : { from: UH_C.w0, n: 4, ms: 800 });
  all.forEach((a) => (a.walkFrom = walk(a)));
  const speed = 11;
  const step = (list, px1) => march(X, list, px1, (px1 / speed) * 1000).then((r) => r.every(Boolean));
  await $(step(all, enter + dx * 0.5));
  // the boy steps on her heel; she looks round; he takes one step back
  C.pose(girl, UH_C.carry, d);
  all.filter((a) => a !== boy).forEach((a) => C.pose(a, a.still, d));
  C.pose(boy, UH_C.step, d);
  boy.x += 12;
  await $(C.move(boy.el, [C.at(boy, boy.x - 12, X.y), C.at(boy, boy.x, X.y)], 700));
  await $(C.wait(500));
  C.pose(girl, UH_C.look, d);
  girl.el.dataset.uha = "looked";
  await $(C.wait(1600));
  C.pose(boy, UH_C.w2, d);
  boy.x -= 12;
  await $(C.move(boy.el, [C.at(boy, boy.x + 12, X.y), C.at(boy, boy.x, X.y)], 800));
  C.pose(boy, UH_C.carry, d);
  await $(C.wait(900));
  C.pose(girl, UH_C.carry, d);
  await $(step(all, dx * 0.5));
  all.forEach((a) => C.pose(a, a.still, d));
  await $(C.wait(Math.max(1000, 15000 - ((enter + dx) / speed) * 1000)));
  await fadeAll(X, all);
  return true;
}

// ---- night: the procession
async function procession(X) {
  const { C, D } = X;
  if (X.kind === "small") { const ok = await prowScene(X, true); diaryMark(D, "walked"); return ok; }
  const big = X.w >= 480, d = -1;
  const count = big ? 4 : 2;
  const names = big ? ["broad", "woman", "thin", "old"] : ["broad", "old"];
  // the file: the haulers, the galley, then the bearers, all to come on at the right end and go off at the left
  const gx0 = X.r + 20 + 90 + (names.length - 1) * GAP;
  const gx1 = X.l - 30 - 106 - 29 * (count - 1);
  const inside = cut(X);
  const T = galleyTeam(X, gx0, { names, lit: true });
  const team = [T.chief, T.gal, ...T.haulers, T.rope];
  inside(team);
  // the bearers wait at the kerb, poles cold; the ship passes behind them and they fall in
  const gs = Array.from({ length: count }, (_, i) => {
    const a = person(X, "bearer" + i, d);
    put(X, a, X.r - 16 - (count - 1 - i) * 29, d);
    C.pose(a, G.stand, d);
    a.el.style.opacity = "0";
    torch(X, a, { cold: true });
    return a;
  });
  inside(gs);
  await $(Promise.all(gs.map((a) => show(X, a, 800))).then(() => true));
  // the dark street: one flame, and from it the next, down the line
  await $(C.wait(500));
  light(X, gs[0]);
  await $(C.wait(900));
  for (let i = 1; i < count; i++) {
    const from = gs[i - 1], to = gs[i];
    C.pose(from, G.reach, 1);
    torchTo(from, 16, 8);
    C.pose(to, G.reach, d);
    torchTo(to, 16, 8);
    await $(C.wait(700));
    light(X, to);
    await $(C.wait(800));
    for (const a of [from, to]) { C.pose(a, G.stand, d); torchTo(a, ...UH_HOLD); }
    await $(C.wait(200));
  }
  const river = riverOf(X);
  const way = gx0 - gx1, ms = Math.min(32000, (way / 23) * 1000);
  T.chief.walkFrom = F.helm;
  X.singing = true;
  gs.forEach((a, i) => { note(X, a); C.pose(a, { from: G.sing0, n: 2, ms: 900 + i * 40 }, d); });
  const fall = gs.map(async (a, i) => {
    const x0 = a.x, x1 = gx1 + 106 + i * 29, after = ((gx0 + 106 + i * 29 - x0) / way) * ms;
    if (!(await C.wait(after))) return false;
    C.pose(a, { from: G.w0, n: 4, ms: 820 }, d);
    a.x = x1;
    return C.move(a.el, [C.at(a, x0, X.y), C.at(a, x1, X.y)], Math.max(400, ms - after));
  });
  await $(Promise.all([march(X, team, -way, ms), ...fall]).then((r) => r.flat().every(Boolean)));
  X.singing = false;
  diaryMark(D, "walked");
  await fadeAll(X, [...team, ...gs, ...river]);
  return true;
}
// Small still flames far off on another card, moving slowly the same way (in fog one soft band).
function riverOf(X) {
  const far = X.far;
  if (!far) return [];
  const { C, S } = X, y = far.top - (far.cap ? 2 : 0), n = Math.min(12, Math.floor((far.width - 40) / 18));
  if (X.P.fog) {
    const band = C.actor(S.river, "river");
    put(X, band, far.l + far.width / 2, 1);
    band.el.fr.style.visibility = "hidden";
    band.el.fl.insertAdjacentHTML("beforeend", `<div data-uha="band" style="position:absolute;left:${-n * 9}px;top:-6px;width:${n * 18}px;height:14px;background:radial-gradient(ellipse, rgba(255,160,60,.85), rgba(255,160,60,0) 70%)"></div>`);
    show(X, band, 1500);
    C.move(band.el, [C.at(band, band.x, y), C.at(band, band.x - 30, y)], 26000);
    return [band];
  }
  return Array.from({ length: n }, (_, i) => {
    const a = C.actor(S.river, "river");
    const x = far.r - 20 - i * 18;
    C.place(a, x, y, 1);
    a.el.style.opacity = "0";
    lit(X, a, 0, 1, 900 + i * 260);
    C.move(a.el, [C.at(a, x, y), C.at(a, x - 40, y)], 30000, "linear", 0);
    return a;
  });
}

// ---- night: the ring and the burning
async function ring(X) {
  const { C, S, D, P } = X;
  if (X.kind === "small") return ringSmall(X);
  const d = 1, windward = P.wind;
  const gx = windward ? X.r - 96 : X.l + X.w / 2;
  const snowField = P.snow ? C.actor(S.field, "field") : null;
  if (snowField) { snowField.still = 0; put(X, snowField, gx, 1, -10); snowField.el.fr.style.transform = "scaleX(1.45)"; }
  const melt = P.snow ? C.actor(S.melt, "melt") : null;
  if (melt) { melt.still = 0; put(X, melt, gx, 1, -9); melt.el.fr.style.transform = "scaleX(.1)"; melt.el.style.opacity = "0"; }
  // the fire stands behind the ship; the chief aboard
  const fireSp = P.wind ? S.fireR : S.fire;
  const fire = C.actor(fireSp, "fire");
  fire.still = 0;
  const gal = galleyActor(X, gx, d);
  const chief = person(X, "chief", -1);
  put(X, chief, helmX(gal, d), d, DECK);
  chief.el.parentNode.insertBefore(chief.el, gal.el);
  C.pose(chief, F.helm, d);
  // flame: as tall as the room allows, three persons' height where it can
  const tall = Math.min(1, Math.max(0.5, (X.room - 32) / fireSp.h));
  put(X, fire, gx, d, 24); // its foot inside the hull, never under it
  fire.el.style.opacity = "0";
  const names = ringCast(X.w);
  const ringAt = (half) => ringPlaces(X.w, names.length, gx - X.l - half, gx - X.l + half, windward, P.hot ? 16 : 0);
  const spots = ringAt(90), wide = ringAt(122); // close about the ship, then back from the fire
  // the chief (first) takes the place nearest the ship, so that he passes through nobody on his way there
  const near = spots.reduce((best, p, i) => (p.side === 1 && p.x > spots[best].x ? i : best), 0);
  [spots[0], spots[near]] = [spots[near], spots[0]];
  [wide[0], wide[near]] = [wide[near], wide[0]];
  const R = names.map((n, i) => {
    const s = spots[i];
    const a = n === "chief" ? chief : person(X, n, s.side);
    if (n !== "chief") { put(X, a, X.l + s.x, s.side); C.pose(a, a.still, s.side); a.el.style.opacity = "0"; }
    a.spot = X.l + s.x;
    a.back = X.l + wide[i].x;
    a.side = s.side;
    return a;
  });
  const bearers = R.filter((a) => a.name.startsWith("bearer")), squad = R.filter((a) => a !== chief && !bearers.includes(a));
  const everyone = [gal, chief, snowField].filter(Boolean);
  await $(Promise.all(everyone.map((a) => show(X, a, 1200))).then(() => true));
  await $(C.wait(1400));
  // the ring comes in; the chief climbs down
  const others = R.filter((a) => a !== chief);
  bearers.forEach((a) => torch(X, a));
  await $(Promise.all(others.map((a) => show(X, a, 900))).then(() => true));
  const down = gal.x - 92;
  front(chief);
  await $(C.jump(chief, down + 8, X.y, 26, F.arms, 900));
  C.pose(chief, F.palm, 1);
  chief.x = down + 14;
  await $(C.move(chief.el, [C.at(chief, down + 8, X.y), C.at(chief, down + 14, X.y)], 500));
  chief.el.dataset.uha = "palm";
  await $(C.wait(1800));
  C.pose(chief, { from: F.w0, n: 4, ms: 900 }, chief.side);
  const from = chief.x;
  chief.x = chief.spot;
  await $(C.move(chief.el, [C.at(chief, from, X.y), C.at(chief, chief.spot, X.y)], Math.max(900, Math.abs(chief.spot - from) * 25)));
  C.pose(chief, F.stand, chief.side);
  // all sing, torches upright
  X.singing = true;
  R.forEach((a) => {
    const isB = bearers.includes(a);
    C.pose(a, { from: isB ? G.sing0 : F.sing0, n: 2, ms: 1000 + Math.random() * 200 }, a.side);
    note(X, a);
  });
  await $(C.wait(4500));
  X.singing = false;
  R.forEach((a) => C.pose(a, a.still, a.side));
  C.pose(chief, F.lift, chief.side);
  chief.el.dataset.uha = "lift";
  await $(C.wait(900));
  // the torches fly in low arcs into the hull
  const lie = [];
  const flame = P.wind ? S.flameletR : S.flamelet;
  const order = [...bearers];
  for (let i = 0; i < order.length; i++) {
    const a = order[i];
    C.pose(a, G.back, a.side);
    if (a.torch) torchTo(a, 3, 8);
    await $(C.wait(i === order.length - 1 ? 1100 : 320));
    if (!a.torch) continue;
    const t = a.torch, hand = atActor(a, artPx(3, 8)), from1 = { x: hand.x, y: hand.y + 8 };
    const land = { x: gal.x - 48 + ((i * 37) % 96), y: X.y - 40 };
    a.torch = null;
    C.pose(a, G.cast, a.side);
    t.box.remove();
    X.thrown++;
    C.toss(t.sp, 0, from1, land, 34, 900, { spin: 100 * a.side }).then((ok) => {
      if (!ok || C.halted || X.run.dead || X.done) return;
      const f = C.actor(flame, "flamelet");
      f.still = 0;
      C.place(f, land.x, land.y + 8, 1);
      lie.push(f);
    }).catch(() => {});
    C.wait(500).then((ok) => { if (ok) C.pose(a, G.empty, a.side); }).catch(() => {});
    await $(C.wait(520));
  }
  await $(C.wait(900));
  // they all step back before the fire takes hold, their faces to the ship
  await $(Promise.all(R.map((a) => {
    const from = a.x, isB = bearers.includes(a);
    C.pose(a, { from: isB ? G.e0 : F.w0, n: 4, ms: 800 }, a.side);
    a.x = a.back;
    return C.move(a.el, [C.at(a, from, X.y), C.at(a, a.back, X.y)], 1500).then((ok) => { if (ok) C.pose(a, isB ? G.empty : F.stand, a.side); return ok; });
  })).then((r) => r.every(Boolean)));
  // small flames where they lie, then the whole ship, steadily
  D.st.burnt || diaryMark(D, "burnt");
  fire.el.sq.style.transformOrigin = "50% 100%";
  fire.el.sq.style.transform = `scale(${tall * 0.2})`;
  show(X, fire, 1500);
  X.run.fx(fire.el.sq, [{ transform: `scale(${tall * 0.2})` }, { transform: `scale(${tall})` }], { duration: 7000, easing: "ease-in-out", fill: "forwards" });
  lie.forEach((f) => hide(X, f, 6000)); // the flames where they lie become part of the one fire
  if (melt) { show(X, melt, 2000); X.run.fx(melt.el.fr, [{ transform: "scaleX(.1)" }, { transform: "scaleX(1.25)" }], { duration: 7000, fill: "forwards" }); }
  if (P.rain) every(X, 450, () => steam(X, gal.x + (Math.random() - 0.5) * 130, X.y - 70 - Math.random() * 40));
  await $(C.wait(2500));
  // the wood chars slowly, the black ship coming up over the light one as the fire climbs
  const char = C.actor(S.burnt, "galley", { n: 2 });
  char.still = 0;
  put(X, char, gx, d);
  gal.el.after(char.el);
  gal.el.dataset.uha = "burning";
  show(X, char, 5000);
  await $(C.wait(4900));
  // empty hands; the old one takes off his helmet; they sing again, quieter
  R.forEach((a) => C.pose(a, bearers.includes(a) ? G.empty : F.stand, a.side));
  await $(C.wait(1500));
  const oldOne = R.find((a) => a.name === "old");
  if (oldOne) {
    C.pose(oldOne, F.off, oldOne.side);
    await $(C.wait(900));
    C.pose(oldOne, F.bare, oldOne.side);
    oldOne.el.dataset.uha = "bare";
  }
  await $(C.wait(1500));
  R.forEach((a, i) => { C.pose(a, a === oldOne ? F.bareSing : bearers.includes(a) ? G.emptySing : F.sing0, a.side); });
  X.singing = false;
  every(X, 1300, (i) => singsNow(X, R[(i * 2) % R.length]));
  await $(C.wait(6000));
  gal.el.style.opacity = "0";
  await fadeAll(X, [...R, char, fire, snowField, melt], 1500);
  return true;
}
// The ship's glow from beyond a card's end.
function glowAt(X, x) {
  const a = X.C.actor(X.S.stone, "glow");
  a.still = 0;
  put(X, a, x, 1);
  a.el.fr.style.visibility = "hidden";
  X.run.stage.prepend(a.el); // behind the people: it lights the air, not their faces and cloaks
  a.el.fl.insertAdjacentHTML("beforeend", `<div data-uha="beyond" style="position:absolute;left:-48px;top:-60px;width:110px;height:100px;background:radial-gradient(closest-side, rgba(255,140,40,.8), rgba(255,110,30,0))"></div>`);
  return a;
}
// A narrow card: the bearers in a glow from beyond its end, their torches flying out of the picture.
async function ringSmall(X) {
  const { C, S, D, P } = X, d = 1;
  const n = Math.min(4, Math.max(3, Math.floor((X.w - 80) / 34)));
  const glow = glowAt(X, X.r - 4);
  const R = Array.from({ length: n }, (_, i) => {
    const a = person(X, "bearer" + i, d);
    put(X, a, X.l + 20 + i * Math.min(34, (X.w - 90) / n), d);
    C.pose(a, G.stand, d);
    a.el.style.opacity = "0";
    torch(X, a);
    return a;
  });
  await $(Promise.all([glow, ...R].map((a) => show(X, a, 1200))).then(() => true));
  await $(C.wait(1200));
  X.singing = true;
  R.forEach((a) => { C.pose(a, { from: G.sing0, n: 2, ms: 1100 }, d); note(X, a); });
  await $(C.wait(6000));
  X.singing = false;
  R.forEach((a) => C.pose(a, G.stand, d));
  for (let i = R.length - 1; i >= 0; i--) {
    const a = R[i];
    C.pose(a, G.back, d);
    torchTo(a, 3, 8);
    await $(C.wait(i === 0 ? 1100 : 350));
    const t = a.torch, hand = atActor(a, artPx(3, 8));
    a.torch = null;
    C.pose(a, G.cast, d);
    t.box.remove();
    X.thrown++;
    C.toss(t.sp, 0, { x: hand.x, y: hand.y + 8 }, { x: X.r + 10, y: X.y - 26 }, 40, 1000, { spin: 100 }).catch(() => {});
    C.wait(500).then((ok) => { if (ok) C.pose(a, G.empty, d); }).catch(() => {});
    await $(C.wait(600));
  }
  diaryMark(D, "burnt");
  await $(C.wait(3000));
  X.singing = true;
  R.forEach((a) => C.pose(a, G.emptySing, d));
  every(X, 1400, (i) => singsNow(X, R[i % R.length]));
  await $(C.wait(7000));
  await fadeAll(X, [glow, ...R], 1200);
  return true;
}

// ---- night: the halls
async function halls(X) {
  const { C, S } = X, small = X.kind === "small";
  const hx = small ? X.r - 74 : X.r - 78;
  let embers = null;
  // far off: small, on a higher card where there is one
  if (!small) {
    embers = C.actor(S.embers, "embers");
    embers.still = 0;
    const far = X.far && X.far.top < X.y - 60 ? X.far : null;
    if (far) C.place(embers, far.l + 40, far.top - (far.cap ? 2 : 0), 1);
    else put(X, embers, X.l + 26, 1);
  }
  const hall = C.actor(S.hallLit, "hall");
  hall.still = 0;
  put(X, hall, hx, 1);
  const names = small ? ["broad"] : ["broad", "bearer0", "woman", "bearer1"];
  const gap = Math.min(33, (X.w - 190) / 3);
  const door = hx;
  const R = names.map((n, i) => { const a = person(X, n, 1); a.speed = 20; if (n.startsWith("bearer")) a.still = G.empty; return a; });
  const start = R.map((a, i) => Math.max(X.l + (small ? 20 : 96) + (names.length - 1 - i) * gap, door - 120 - i * gap));
  const stop = R.map((a, i) => door - 6 - i * gap);
  R.forEach((a, i) => { put(X, a, start[i], 1); C.pose(a, a.still, 1); });
  await $(Promise.all([embers, hall, ...R].filter(Boolean).map((a) => show(X, a, 1200))).then(() => true));
  await $(C.wait(1200));
  const dx = Math.max(0, stop[0] - start[0]);
  R.forEach((a) => (a.walkFrom = a.name.startsWith("bearer") ? { from: G.e0, n: 4, ms: 850 } : { from: F.w0, n: 4, ms: 850 }));
  if (dx > 2) await $(march(X, R, dx, (dx / 20) * 1000).then((r) => r.every(Boolean)));
  R.forEach((a) => C.pose(a, a.still, 1));
  // before the door, three steps with great lightness
  const broad = R[0];
  broad.el.dataset.uha = "dance";
  for (const [f, step] of [[F.dance0, -10], [F.dance1, -10], [F.dance2, 12], [F.dance0, 8]]) {
    C.pose(broad, f, 1);
    const from = broad.x;
    broad.x = from + step;
    await $(C.jump(broad, from + step, X.y, 14, f, 800));
    await $(C.wait(500));
  }
  C.pose(broad, F.stand, 1);
  await $(C.wait(900));
  C.pose(hall, 1, 1);
  hall.el.dataset.uha = "open";
  hall.el.fl.insertAdjacentHTML("beforeend", `<div data-uha="light" style="position:absolute;left:${54}px;top:36px;width:40px;height:62px;background:radial-gradient(ellipse at 50% 70%, rgba(255,214,110,.7), rgba(255,214,110,0) 70%)"></div>`);
  await $(C.wait(1500));
  // in at the door, one after another
  const gone = [];
  for (const a of R) {
    a.walkFrom = a.name.startsWith("bearer") ? { from: G.e0, n: 4, ms: 800 } : { from: F.w0, n: 4, ms: 800 };
    C.pose(a, a.walkFrom, 1);
    a.quiet = true; // no puff is left beside the door
    const from = a.x;
    a.x = door;
    gone.push(C.move(a.el, [C.at(a, from, X.y), C.at(a, door, X.y)], Math.max(400, (Math.abs(door - from) / 24) * 1000)).then((ok) => ok && hide(X, a, 600)));
    await $(C.wait(1100));
  }
  await $(Promise.all(gone).then((r) => r.every(Boolean))); // all inside before the night goes
  await $(C.wait(1200));
  await fadeAll(X, [embers, hall], 1200);
  return true;
}

// ---- no card for it: along the bottom of the screen
async function bottom(X) {
  const { C, S, P } = X, w = innerWidth;
  const phase = X.ctx.phase, dusky = phase === "dusk" || phase === "night";
  const small = smallHours(X.ctx);
  let list;
  if (small) {
    const man = C.actor(S.man, "man");
    man.still = UH_M.stand;
    list = [man];
    man.walkFrom = { from: UH_M.carry0, n: 1, ms: 1 };
    const b = billAt(X, 0, { bare: true });
    b.el.fr.style.transform = "rotate(64deg) scale(.6)";
    b.el.dataset.uha = "carried";
    b.walkFrom = null; // one picture: it has no walking frames
    list.push(b);
  } else if (dusky) list = [0, 1, 2].map((i) => person(X, "bearer" + i, -1));
  else list = ["chief", "broad", "old"].map((n) => person(X, n, -1));
  const off = [0, 34, 68];
  list.forEach((a, i) => {
    a.d = -1;
    a.speed = 1;
    C.place(a, w + 30 + (small ? (i ? -2 : 0) : off[i]), X.y - (small && i ? 16 : 0), -1);
    if (dusky && !small) torch(X, a);
  });
  const dist = w + 60 + (small ? 30 : off[2]), ms = Math.min(28000, (dist / 42) * 1000);
  await $(march(X, list, -dist, ms).then((r) => r.every(Boolean)));
  return true;
}

const UH_PLAY = { board: boardScene, march: marchScene, bill: billScene, visits: visitsScene, junior: juniorScene, procession, ring, halls };
const UH_TALL = { board: 100, march: 104, bill: 100, visits: 96, junior: 64, procession: 106, ring: 112, halls: 92 };

// The card for a scene: the widest that holds it, the one with a clear band first.
function uhaCard(run, scene, cards) {
  const [full, small] = UH_NEED[scene], tall = UH_TALL[scene];
  const fit = (w) => cards.filter((c) => c.width >= w && c.room >= (scene === "junior" ? 64 : Math.min(tall, 100)) && c.top < innerHeight * 0.95);
  for (const w of [full, small]) {
    const l = fit(w);
    if (!l.length) continue;
    const need = { w: Math.min(w, 200), up: scene === "ring" ? 140 : tall };
    const ranked = blankFirst(byTop(l), need);
    const roomy = ranked.filter((c) => c.room >= (scene === "ring" ? 150 : tall));
    return roomy[0] || ranked.find((c) => c.room >= tall) || ranked[0];
  }
  return null;
}

async function upHellyAa(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "uhaDate", { card: null });
  const P = planOf(ctx, D.st);
  const S = sprites();
  const cards = DECOR.forPass(run.owner);
  let card = uhaCard(run, P.scene, cards);
  const need = UH_NEED[P.scene];
  if (card && stageFor(P.scene, card.width) == null) card = null;
  const L = card ? cardLeg(card, 1, 14) : edgeLeg(-1, 40);
  const far = card ? cards.find((c) => c.el !== card.el && c.top < card.top - 40 && c.width >= 100) || cards.find((c) => c.el !== card.el && c.width >= 120) : null;
  const boxes = []; // the cut layers, gone with the pass
  const done = await castPass(run, { legs: card ? [L] : null, speed: 40, cycle: 800 }, async (C) => {
    const y = card ? L.y : innerHeight - 2;
    const X = {
      run, ctx, P, S, C, D, far, all: [], boxes, singing: false, thrown: 0, done: false, y,
      l: card ? card.l : 0, r: card ? card.r : innerWidth, w: card ? card.width : innerWidth, room: card ? card.room : innerHeight,
      kind: card ? stageFor(P.scene, card.width) : null,
    };
    try {
      if (!card) await bottom(X);
      else await UH_PLAY[P.scene](X);
    } finally { X.done = true; X.singing = false; }
    if (P.scene === "march" && ctx.phase === "morning") diaryMark(D, "marched");
    return true;
  });
  boxes.forEach((b) => b.remove());
  return done;
}

defineSeason({
  id: "up-helly-aa-gb",
  name: "Up Helly Aa",
  since: "0.3.4",
  version: 2,
  cultures: ["uk"],
  date: DATE.nthWeekday(1, 2, -1),
  region: "Scotland",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: upHellyAa,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dawn" },
    actor: { name: "the Guizer Jarl", select: '[data-sf-actor="chief"]' },
  },
  internals: { ART, UH_PAL, UH_F, UH_G, UH_C, UH_M, sceneOf, planOf, stageFor, ringCast, ringPlaces, uhaViking, uhaBearer, sprites, UH_DRESS },
});

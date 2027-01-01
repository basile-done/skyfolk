// melanca-ro: Malanca, the Ukrainians' old-calendar New Year, 13 and 14 January (the eve: a woman cools ring loaves, children fill their pockets with grain, call wishes at a door and are given loaves, a family finds a coin in the cheese pie; the 14th: a boy sows grain at a door before dawn, three callers sow in the morning, an old man keeps the grain, the hens take the rest)
//
// Callers in plain winter clothes throwing grain at a doorstep; nobody is
// masked or costumed. No umbrellas: hoods in rain and storm. Grain leaves a
// hand low and forward, never at a face, falls and lies. Each scene is actors
// on one card (castPass); without a card wide enough, a walk along the
// bottom of the screen takes its turn. The date's record (diaryOf) counts the
// sequences of each part of the day, which door is next, and what lies on the
// thresholds.

// ---- art
const ML_PAL = {
  ...PAL,
  s: "#efc096", h: "#4a2f22", q: "#c9c6bd", m: "#9c5f52", k: "#2a2424", e: "#7a5140",
  W: "#f1ead9", V: "#c8bfa9", // shirt, cloth
  B: "#3f6a4c", b: "#2d4d37", // boy: coat
  G: "#86456a", g: "#63314e", // girl
  J: "#74803f", j: "#566030", // small boy
  P: "#8c3f3c", p: "#692d2b", // woman
  C: "#8b7d69", c: "#665a4a", // old man
  T: "#3d3a40", K: "#2b2422", // trousers, boots
  R: "#b5483a", r: "#8a3328", // boy's cap
  L: "#4f8f7e", l: "#356a5d", // girl's cap, small boy's cap
  F: "#54382a", f: "#3a261d", // fur cap
  A: "#e7dfc8", a: "#bfb49a", // apron
  D: "#7d6a3a", // cloth bag
  Y: "#f0b721", y: "#fbe38a", O: "#b57a14", // grain
  N: "#b9c9da", n: "#ffffff", // snow edge, snow
  X: "#7a5232", x: "#a87a4c", z: "#5a3a24", // wood
  Q: "#a34a3a", Z: "#7f362b", // roof
  U: "#e8ddc4", u: "#cdbf9f", // wall
  I: "#241c1a", i: "#4a3527", // dark doorway
  M: "#8f8a80", // stone
  E: "#ffd878", d: "#4a566b", // lit and dark window
  "1": "#e6a92f", "2": "#b67820", "3": "#f7d277", // bread
  "4": "#a9631f", "5": "#c9903f", // nut, hen brown
  "6": "#ffd23f", // the coin, bright
};
const mlBox = (g, x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };
const mlPut = (g, rows, x, y) => rows.forEach((r, j) => [...r].forEach((ch, i) => ch !== "." && px(g, x + i, y + j, ch)));

const ML_LOAF = [".1331.", "31..13", "12..21", ".2112."];
const ML_NUT = [".44.", "4554", ".44."];
const ML_BUNDLE = [".WW..", "..X..", ".WWW.", "WWWWV", "WWVVV"];

// ---- a person seen from the side, facing right: 36 × 32, feet on row 31
const ML_W = 36, ML_G = 31, ML_CX = 17;
const ML_WHO = {
  boy: { leg: 7, torso: 7, coat: "B", shade: "b", cap: "R", capS: "r" },
  girl: { leg: 6, torso: 7, coat: "G", shade: "g", cap: "L", capS: "l", skirt: true },
  small: { leg: 5, torso: 5, coat: "J", shade: "j", cap: "L", capS: "l" },
  woman: { leg: 8, torso: 9, coat: "P", shade: "p", skirt: true, apron: true },
  old: { leg: 8, torso: 9, coat: "C", shade: "c", cap: "F", capS: "f", fur: true },
};
// the clothes by the weather
const ML_LOOKS = ["cold", "open", "hot", "hood", "snow"];
const mlWalk = (k) => [[[-4, 0], [4, 0]], [[-1, 1], [1, 0]], [[3, 0], [-3, 0]], [[1, 0], [-1, 1]]][k];
// an arm: sleeve from the shoulder through a bent elbow, a hand of 2 × 2
function mlArm(g, sh, hand, sleeve, shade, elbow) {
  const el = elbow || [Math.round((sh[0] + hand[0]) / 2) - 1, Math.round((sh[1] + hand[1]) / 2) + 2];
  for (const [a, b] of [[sh, el], [el, hand]]) {
    line(g, a[0], a[1] + 1, b[0], b[1] + 1, shade);
    line(g, a[0], a[1], b[0], b[1], sleeve);
    line(g, a[0] + 1, a[1], b[0] + 1, b[1], sleeve);
  }
  mlBox(g, hand[0], hand[1], hand[0] + 1, hand[1] + 1, "s");
}
// A pose: n, f (the hands: [columns ahead of the middle, rows above the
// ground]), lean (the shoulders ahead), drop (they sink), legs (0…3),
// open (mouth), bare (the cap is not on the head), thing(g, at).
function mlFig(who, look, P) {
  // in a hood nobody has a cap to hold: the old man holds a cloth, the small boy his hands
  const g = grid(ML_W, 32), W = look === "hood" ? { ...ML_WHO[who], held: who === "old" ? "W" : "s" } : ML_WHO[who], lean = P.lean || 0, drop = P.drop || 0;
  const hipY = ML_G - W.leg + Math.min(drop, W.leg - 3), shY = ML_G - W.leg - W.torso + drop, cx = ML_CX;
  const at = (h) => [cx + h[0], ML_G - h[1]];
  const near = at(P.n || [1, W.leg - 1]), far = at(P.f || [4, W.leg]);
  const coat = look === "hot" ? "W" : W.coat, shade = look === "hot" ? "V" : W.shade;
  const sh = [cx + lean, shY + 1];
  mlArm(g, [sh[0] + 1, sh[1]], far, shade, shade, P.fe && at(P.fe));
  // legs
  const feet = P.legs == null ? [[-2, 0], [2, 0]] : mlWalk(P.legs);
  if (W.skirt) {
    for (const [dx, up] of feet) { px(g, cx + dx, ML_G - 1 - up, "s"); hl(g, cx + dx, cx + dx + 2, ML_G - up, "K"); }
    for (let y = hipY; y <= ML_G - 2; y++) {
      const t = Math.round(((y - hipY) / Math.max(1, ML_G - 2 - hipY)) * 2);
      hl(g, cx - 3 - t, cx + 3 + t, y, W.coat);
      px(g, cx - 1, y, W.shade);
    }
  } else feet.forEach(([dx, up], i) => {
    for (const o of [0, 1]) line(g, cx - 2 + i * 3 + o, hipY, cx + dx - 1 + o, ML_G - 1 - up, i ? "T" : "K");
    hl(g, cx + dx - 1, cx + dx + 2, ML_G - up, "K");
  });
  // torso
  const n = Math.max(1, hipY - shY);
  for (let i = 0; i <= n; i++) {
    const x = Math.round(sh[0] + ((cx - sh[0]) * i) / n), y = shY + i;
    hl(g, x - 3, x + 3, y, coat); px(g, x - 3, y, shade);
    if (look === "open") px(g, x + 2, y, "W");
    if (P.shawl && i < 10) { hl(g, x - 4, x + 4, y, "C"); px(g, x - 4, y, "c"); }
  }
  if (W.apron) for (let y = hipY - 2; y <= ML_G - 4; y++) hl(g, cx + 1 + (lean > 2 && y < hipY ? lean - 2 : 0), cx + 4 + (y > hipY + 2 ? 1 : 0), y, "A");
  if (W.apron) hl(g, cx - 3, cx + 4, hipY - 2, "a");
  if (who === "girl") { mlBox(g, cx - 6, hipY - 2, cx - 3, hipY + 2, "D"); px(g, cx - 5, hipY - 2, "Y"); line(g, cx - 4, hipY - 3, cx, shY, "D"); }
  if (who === "boy") { mlBox(g, cx - 1, hipY - 2, cx + 3, hipY, W.shade); hl(g, cx, cx + 2, hipY - 3, "Y"); }
  // head
  const hx = cx + lean + 1, cy = shY - 4;
  [[-2, 2], [-3, 3], [-3, 3], [-3, 3], [-3, 3], [-3, 3], [-2, 2]].forEach(([a, b], i) => hl(g, hx + a, hx + b, cy - 3 + i, "s"));
  const hair = who === "old" ? "q" : "h";
  hl(g, hx - 2, hx + 2, cy - 3, hair); hl(g, hx - 3, hx + 1, cy - 2, hair);
  mlBox(g, hx - 3, cy - 1, hx - 2, cy + 1, hair);
  if (who === "girl") mlBox(g, hx - 4, cy + 1, hx - 3, cy + 5, "h");
  if (who === "woman") mlBox(g, hx - 5, cy, hx - 4, cy + 2, "h");
  if (P.shut) { px(g, hx, cy + 1, "e"); px(g, hx + 2, cy + 1, "e"); } else { px(g, hx, cy, "k"); px(g, hx + 2, cy, "k"); }
  px(g, hx + 1, cy + 2, P.open ? "Z" : "m"); if (P.open) px(g, hx + 1, cy + 3, "m");
  if (look === "hood") {
    mlBox(g, hx - 3, cy - 4, hx + 2, cy - 3, W.shade); hl(g, hx - 4, hx + 3, cy - 2, W.shade);
    mlBox(g, hx - 4, cy - 1, hx - 3, cy + 4, W.shade); px(g, hx - 2, cy - 1, hair);
    // the lining round the face: a coat's hood, not hair
    hl(g, hx - 1, hx + 3, cy - 2, "a"); mlBox(g, hx - 3, cy, hx - 3, cy + 3, "a");
  } else if (W.cap && !P.bare) {
    mlCap(g, W, hx, cy - 2);
  }
  if (who !== "woman") { hl(g, sh[0] - 2, sh[0] + 2, shY, "W"); if (who === "boy") mlBox(g, sh[0] + 2, shY + 1, sh[0] + 3, shY + 3, "W"); }
  // snow lies on the shoulders, over the collar
  if (look === "snow") { hl(g, sh[0] - 3, sh[0] - 1, shY, "n"); hl(g, sh[0] + 1, sh[0] + 3, shY, "n"); px(g, sh[0] - 3, shY + 1, "N"); px(g, sh[0] - 2, shY + 1, "n"); px(g, sh[0] + 3, shY + 1, "N"); }
  if (P.under) P.under(g, { near, far, cx, shY, hipY, hx, cy, W });
  // in the heat the coat hangs folded over the far arm, held across
  if (look === "hot" && !P.f) {
    mlArm(g, [sh[0] + 1, sh[1]], [cx + 5, hipY - 1], "V", "V");
    mlBox(g, cx + 2, hipY, cx + 5, hipY + 4, W.coat); hl(g, cx + 2, cx + 5, hipY, W.shade); mlBox(g, cx + 4, hipY + 1, cx + 4, hipY + 4, W.shade);
    mlBox(g, cx + 5, hipY - 1, cx + 6, hipY, "s");
  }
  mlArm(g, sh, near, P.shawl ? "C" : coat, P.shawl ? "c" : shade, P.ne && at(P.ne));
  if (P.thing) P.thing(g, { near, far, cx, shY, hipY, hx, cy, W });
  return out(g);
}
// a cap over the brow, its foot on row y (a fur cap is taller)
function mlCap(g, W, hx, y) {
  if (!W.cap) W = ML_WHO.old; // a pose nobody without a cap takes
  if (W.fur) { mlBox(g, hx - 3, y - 3, hx + 2, y - 2, W.cap); mlBox(g, hx - 4, y - 1, hx + 3, y, W.cap); hl(g, hx - 4, hx + 3, y, W.capS); }
  else { hl(g, hx - 2, hx + 1, y - 2, W.cap); hl(g, hx - 3, hx + 3, y - 1, W.cap); hl(g, hx - 3, hx + 4, y, W.capS); }
}
// a cap held by its rim, open side up (x, y: the hand), with grain in it
function mlHeldCap(g, W, x, y, grain) {
  if (W.held === "s") { // cupped hands
    mlBox(g, x - 1, y, x + 3, y + 1, "s");
    if (grain) { hl(g, x, x + 2, y - 1, "Y"); px(g, x + 1, y - 2, "y"); }
    return;
  }
  if (W.held) W = { cap: "W", capS: "V" }; // a cloth
  else if (!W.cap) W = ML_WHO.old;
  hl(g, x - 1, x + 5, y, W.capS); hl(g, x - 1, x + 5, y + 1, W.cap); hl(g, x, x + 4, y + 2, W.cap); hl(g, x + 1, x + 3, y + 3, W.cap);
  if (grain) { hl(g, x, x + 4, y - 1, "Y"); px(g, x + 1, y - 2, "y"); px(g, x + 3, y - 2, "Y"); }
  mlBox(g, x - 1, y, x, y + 1, "s");
}
const mlBoard = (g, x, y) => {
  hl(g, x, x + 16, y, "x"); hl(g, x, x + 16, y + 1, "X");
  for (const k of [0, 6, 11]) mlPut(g, ML_LOAF, x + k, y - 4);
};
const mlFist = (g, at) => { mlBox(g, at.near[0], at.near[1], at.near[0] + 1, at.near[1] + 1, "s"); mlPut(g, [".yY.", "YYYO"], at.near[0], at.near[1] - 2); };
const mlNutIn = (g, h) => mlPut(g, ML_NUT, h[0], h[1] - 2);
// every pose, by name: a function of the person (its heights)
const ML_POSES = (() => {
  const L = (W) => W.leg, S = (W) => W.leg + W.torso;
  const P = {
    stand: () => ({}),
    w0: () => ({ legs: 0 }), w1: (W) => ({ legs: 1, n: [2, L(W)], f: [2, L(W)] }), w2: () => ({ legs: 2 }), w3: (W) => ({ legs: 3, n: [2, L(W)], f: [2, L(W)] }),
    knock: () => ({ n: [9, 11], ne: [4, 9] }),
    knock2: () => ({ n: [7, 11], ne: [3, 9] }),
    pocket: (W) => ({ n: [1, L(W) + 1], ne: [-4, L(W) + 4] }),
    fist: (W) => ({ n: [4, L(W) + 1], ne: [-1, L(W) + 1], thing: mlFist }),
    wind: (W) => ({ n: [-6, L(W)], ne: [-4, L(W) + 4], thing: mlFist, lean: -1 }),
    throw: (W) => ({ n: [9, L(W) + 2], ne: [3, L(W) + 1], lean: 1 }),
    talk: (W) => ({ open: true, n: [6, L(W) + 3], ne: [1, L(W) + 1] }),
    hips: (W) => ({ n: [0, L(W) + 1], ne: [-5, L(W) + 4], f: [4, L(W) + 1], fe: [7, L(W) + 4] }),
    stoop: () => ({ lean: 5, drop: 5, n: [10, 1], ne: [9, 5] }),
    stoop2: () => ({ lean: 5, drop: 5, n: [7, 1], ne: [8, 5] }),
    apron: (W) => ({ n: [6, L(W) + 2], ne: [1, L(W) + 2], f: [4, L(W) + 2], thing: (g, a) => { hl(g, a.cx + 2, a.cx + 7, a.near[1], "A"); hl(g, a.cx + 3, a.cx + 6, a.near[1] - 1, "Y"); px(g, a.cx + 4, a.near[1] - 2, "y"); mlBox(g, a.near[0], a.near[1], a.near[0] + 1, a.near[1] + 1, "s"); } }),
    give: () => ({ n: [9, 11], ne: [4, 9], thing: (g, a) => mlNutIn(g, a.near) }),
    reach: () => ({ n: [9, 11], ne: [4, 9] }),
    take: () => ({ n: [7, 11], ne: [2, 9] }),
    got: () => ({ n: [7, 11], ne: [2, 9], thing: (g, a) => mlNutIn(g, a.near) }),
    back: () => ({ n: [8, 11], ne: [3, 9] }),
    backNut: () => ({ n: [8, 11], ne: [3, 9], thing: (g, a) => mlNutIn(g, a.near) }),
    hold: (W) => ({ n: [6, L(W) + 2], ne: [1, L(W) + 2], thing: (g, a) => mlNutIn(g, a.near) }),
    blow: (W) => ({ n: [7, S(W)], f: [8, S(W) - 1], ne: [4, S(W) - 5] }),
    cup: (W) => ({ open: true, n: [6, S(W) + 1], ne: [3, S(W) - 4], f: [7, S(W)] }),
    clapA: (W) => ({ n: [7, L(W) + 4], f: [8, L(W) + 5] }),
    // the shawl of the night: an arm's pat with a coat over the shoulders
    nStand: () => ({ shawl: true }), nWalk0: () => ({ shawl: true, legs: 0 }), nWalk1: () => ({ shawl: true, legs: 1 }), nWalk2: () => ({ shawl: true, legs: 2 }), nWalk3: () => ({ shawl: true, legs: 3 }),
    nPat: () => ({ shawl: true, n: [8, 11], ne: [3, 10], thing: (g, a) => mlBox(g, a.near[0], a.near[1], a.near[0] + 2, a.near[1], "s") }), nPat2: () => ({ shawl: true, n: [6, 8], ne: [1, 9] }),
    // sweeping the grain, pouring it into a cloth, tying it
    pour: () => ({ lean: 4, drop: 5, f: [9, 4], n: [9, 7], fe: [6, 4], ne: [6, 8], thing: (g, a) => { hl(g, a.cx + 7, a.cx + 13, a.far[1] + 1, "W"); hl(g, a.cx + 8, a.cx + 12, a.far[1] + 2, "V"); px(g, a.cx + 10, a.near[1] + 2, "Y"); px(g, a.cx + 11, a.near[1] + 3, "y"); hl(g, a.cx + 9, a.cx + 11, a.far[1], "Y"); mlBox(g, a.far[0], a.far[1], a.far[0] + 1, a.far[1] + 1, "s"); } }),
    tie: () => ({ lean: 3, drop: 4, f: [7, 7], n: [11, 7], thing: (g, a) => { mlPut(g, ML_BUNDLE, a.cx + 7, a.near[1] - 2); mlBox(g, a.near[0], a.near[1], a.near[0] + 1, a.near[1] + 1, "s"); mlBox(g, a.far[0], a.far[1], a.far[0] + 1, a.far[1] + 1, "s"); } }),
    carry: () => ({ n: [7, 11], ne: [2, 9], thing: (g, a) => { mlPut(g, ML_BUNDLE, a.near[0] - 1, a.near[1] - 4); mlBox(g, a.near[0], a.near[1], a.near[0] + 1, a.near[1] + 1, "s"); } }),
    sill: () => ({ n: [9, 16], ne: [4, 13], thing: (g, a) => { mlPut(g, ML_BUNDLE, a.near[0] - 1, a.near[1] - 4); mlBox(g, a.near[0], a.near[1], a.near[0] + 1, a.near[1] + 1, "s"); } }),
    sillEmpty: () => ({ n: [9, 16], ne: [4, 13] }),
    // the old man's fur cap: lifted off, held for the grain
    capUp: (W) => ({ bare: true, n: [6, S(W) + 8], ne: [7, S(W) + 2], thing: (g, a) => { mlCap(g, a.W, a.hx, a.near[1] + 1); mlBox(g, a.near[0], a.near[1], a.near[0] + 1, a.near[1] + 1, "s"); } }),
    capStoop: () => ({ bare: true, lean: 5, drop: 5, f: [9, 4], n: [9, 1], fe: [6, 5], ne: [9, 5], thing: (g, a) => mlHeldCap(g, a.W, a.far[0], a.far[1], true) }),
    capHold: (W) => ({ bare: true, f: [6, L(W) + 2], fe: [1, L(W) + 1], thing: (g, a) => mlHeldCap(g, a.W, a.far[0], a.far[1], true) }),
    capPocket: (W) => ({ bare: true, n: [0, L(W)], ne: [-4, L(W) + 5], f: [6, L(W) + 2], fe: [1, L(W) + 1], thing: (g, a) => mlHeldCap(g, a.W, a.far[0], a.far[1], true) }),
    capGive: (W) => ({ bare: true, n: [9, 11], ne: [4, 10], f: [2, L(W) + 2], fe: [-2, L(W) + 3], thing: (g, a) => { mlHeldCap(g, a.W, a.far[0], a.far[1], true); mlNutIn(g, a.near); } }),
    cw0: (W) => ({ bare: true, legs: 0, f: [-2, L(W) + 2], fe: [-5, L(W) + 2], thing: (g, a) => mlHeldCap(g, a.W, a.far[0], a.far[1], true) }),
    cw1: (W) => ({ bare: true, legs: 2, f: [-2, L(W) + 2], fe: [-5, L(W) + 2], thing: (g, a) => mlHeldCap(g, a.W, a.far[0], a.far[1], true) }),
    // the small boy's cap, held out for grain and thrown from
    out: (W) => ({ bare: true, n: [7, L(W) + 3], ne: [2, L(W) + 2], thing: (g, a) => mlHeldCap(g, a.W, a.near[0], a.near[1], false) }),
    outFull: (W) => ({ bare: true, n: [7, L(W) + 3], ne: [2, L(W) + 2], thing: (g, a) => mlHeldCap(g, a.W, a.near[0], a.near[1], true) }),
    tip: (W) => ({ bare: true, n: [6, L(W)], ne: [1, L(W) + 1], lean: 2, thing: (g, a) => mlHeldCap(g, a.W, a.near[0], a.near[1], false) }),
    fw0: (W) => ({ bare: true, legs: 0, n: [7, L(W) + 3], thing: (g, a) => mlHeldCap(g, a.W, a.near[0], a.near[1], true) }),
    fw1: (W) => ({ bare: true, legs: 2, n: [7, L(W) + 3], thing: (g, a) => mlHeldCap(g, a.W, a.near[0], a.near[1], true) }),
    capOn: (W) => ({ bare: true, n: [5, S(W) + 8], ne: [7, S(W) + 1], thing: (g, a) => { mlCap(g, a.W, a.hx, a.near[1] + 1); mlBox(g, a.near[0], a.near[1], a.near[0] + 1, a.near[1] + 1, "s"); } }),
    // a ring loaf over the forearm
    arm: () => ({ n: [9, 11], ne: [3, 9], thing: (g, a) => { mlPut(g, ML_LOAF, a.near[0] - 4, a.near[1] - 1); mlBox(g, a.near[0], a.near[1], a.near[0] + 1, a.near[1] + 1, "s"); } }),
    piece: () => ({ n: [8, 11], ne: [3, 9], thing: (g, a) => mlPut(g, ["13", "21"], a.near[0], a.near[1] - 1) }),
    armBreak: () => ({ n: [9, 11], ne: [3, 9], f: [7, 10], thing: (g, a) => { mlPut(g, ML_LOAF, a.near[0] - 6, a.near[1] - 1); mlBox(g, a.near[0], a.near[1], a.near[0] + 1, a.near[1] + 1, "s"); mlPut(g, ["13", "21"], a.near[0] + 1, a.near[1] - 2); } }),
    // the host's two loaves on her forearm, one offered
    two: (W) => ({ f: [8, L(W) + 3], fe: [2, L(W) + 2], n: [4, L(W) + 2], thing: (g, a) => { mlPut(g, ML_LOAF, a.far[0] - 5, a.far[1]); mlPut(g, ML_LOAF, a.far[0] - 1, a.far[1]); } }),
    twoGive: (W) => ({ f: [5, L(W) + 3], fe: [0, L(W) + 2], n: [9, 11], ne: [4, 10], thing: (g, a) => { mlPut(g, ML_LOAF, a.far[0] - 4, a.far[1]); mlPut(g, ML_LOAF, a.near[0] - 1, a.near[1] - 1); mlBox(g, a.near[0], a.near[1], a.near[0] + 1, a.near[1] + 1, "s"); } }),
    one: (W) => ({ f: [5, L(W) + 3], fe: [0, L(W) + 2], thing: (g, a) => mlPut(g, ML_LOAF, a.far[0] - 4, a.far[1]) }),
    oneGive: () => ({ n: [9, 11], ne: [4, 10], thing: (g, a) => { mlPut(g, ML_LOAF, a.near[0] - 1, a.near[1] - 1); mlBox(g, a.near[0], a.near[1], a.near[0] + 1, a.near[1] + 1, "s"); } }),
    // the board of three loaves, in both hands
    board: () => ({ n: [3, 9], f: [15, 9], ne: [-2, 11], fe: [7, 10], thing: (g, a) => { mlBoard(g, a.cx + 2, ML_G - 9); mlBox(g, a.near[0], a.near[1], a.near[0] + 1, a.near[1] + 1, "s"); mlBox(g, a.far[0], a.far[1] + 1, a.far[0] + 1, a.far[1] + 2, "s"); } }),
    boardLow: () => ({ lean: 3, drop: 3, n: [3, 7], f: [15, 7], fe: [9, 10], thing: (g, a) => { mlBoard(g, a.cx + 2, ML_G - 7); mlBox(g, a.near[0], a.near[1], a.near[0] + 1, a.near[1] + 1, "s"); mlBox(g, a.far[0], a.far[1] + 1, a.far[0] + 1, a.far[1] + 2, "s"); } }),
    low: () => ({ lean: 3, drop: 3, n: [6, 7], f: [13, 7] }),
    shooA: (W) => ({ n: [7, L(W) + 1], f: [8, L(W) + 2], thing: (g, a) => { mlBox(g, a.cx + 3, a.near[1], a.cx + 9, a.near[1] + 3, "A"); hl(g, a.cx + 3, a.cx + 9, a.near[1] + 3, "a"); mlBox(g, a.near[0], a.near[1], a.near[0] + 1, a.near[1] + 1, "s"); } }),
    shooB: (W) => ({ n: [10, L(W) + 4], f: [11, L(W) + 5], lean: 1, thing: (g, a) => { for (let i = 0; i < 5; i++) hl(g, a.cx + 3, a.near[0], a.near[1] + i + (i > 2 ? 1 : 0), i === 4 ? "a" : "A"); mlBox(g, a.near[0], a.near[1], a.near[0] + 1, a.near[1] + 1, "s"); } }),
    // grain from a sack, into a pocket or a bag
    dip: () => ({ lean: 2, drop: 1, n: [9, 8], ne: [4, 7] }),
    dipped: (W) => ({ n: [8, L(W) + 4], ne: [3, L(W) + 3], thing: mlFist }),
    bag: (W) => ({ n: [-3, L(W) + 1], ne: [-1, L(W) + 5], thing: mlFist }),
    pour2: () => ({ n: [9, 10], ne: [4, 9], thing: mlFist }),
  };
  // the walks with a load: four frames in a row each
  for (const [walk, pose] of [["aw", "arm"], ["pw", "piece"], ["bw", "board"], ["tw", "carry"]]) for (const k of [0, 1, 2, 3]) P[`${walk}${k}`] = (W) => ({ ...P[pose](W), legs: k });
  return P;
})();
const ML_F = Object.fromEntries(Object.keys(ML_POSES).map((k, i) => [k, i]));
const mlPerson = (who, look) => Object.values(ML_POSES).map((p) => mlFig(who, look, p(ML_WHO[who])));

// ---- hens, facing right: 12 × 10
function mlHen(body, f) {
  const g = grid(12, 10);
  const [c, d] = body === "brown" ? ["5", "4"] : ["W", "V"];
  if (f >= 4) { // roosting or lying: a round shape
    mlBox(g, 2, 4, 8, 8, c); hl(g, 3, 7, 3, c); hl(g, 3, 7, 9, d); mlBox(g, 7, 2, 10, 4, c); px(g, 1, 4, d); px(g, 1, 3, d);
    px(g, 8, 1, "R"); px(g, 11, 4, "Y"); if (f === 4) hl(g, 8, 9, 3, "e"); else px(g, 9, 3, "k"); hl(g, 3, 6, 6, d);
    return out(g);
  }
  const dip = f === 3;
  mlBox(g, 2, 4, 7, 7, c); hl(g, 3, 6, 3, c); px(g, 1, 3, d); px(g, 1, 4, d); px(g, 2, 2, d); hl(g, 3, 5, 6, d);
  if (dip) { mlBox(g, 8, 6, 10, 8, c); px(g, 9, 7, "k"); px(g, 11, 9, "Y"); px(g, 8, 5, "R"); }
  else { mlBox(g, 7, 2, 9, 5, c); px(g, 8, 3, "k"); px(g, 8, 1, "R"); px(g, 9, 1, "R"); px(g, 10, 3, "Y"); px(g, 10, 4, "R"); }
  const legs = [[4, 6], [3, 7], [5, 5], [4, 6]][f];
  for (const x of legs) { px(g, x, 8, "O"); px(g, x, 9, "O"); px(g, x + 1, 9, "O"); }
  return out(g);
}

// ---- the house: 40 × 40, the door's opening at columns 5…20, a window right
const ML_H = 40;
const mlWall = (snow) => {
  const g = grid(40, ML_H);
  mlBox(g, 1, 5, 38, ML_H - 1, "U");
  mlBox(g, 21, 5, 22, ML_H - 1, "u");
  mlBox(g, 5, 8, 20, ML_H - 3, ".");
  mlBox(g, 28, 15, 35, 23, ".");
  return out(g);
};
// door 0 shut, 1 ajar, 2 open inward; lit: the window; bundle: on the sill
function mlHouse(door, lit, bundle, snow) {
  const g = grid(40, ML_H);
  // the small roof over the door
  for (let y = 0; y <= 4; y++) hl(g, 4 - y, 22 + y, y, y % 2 ? "Q" : "Z");
  if (snow) { hl(g, 4, 22, 0, "n"); hl(g, 2, 3, 1, "N"); hl(g, 23, 25, 1, "N"); }
  hl(g, 27, 39, 5, "Q"); hl(g, 27, 39, 4, snow ? "n" : "Z");
  // frame
  mlBox(g, 3, 6, 22, 7, "X"); mlBox(g, 3, 8, 4, ML_H - 3, "X"); mlBox(g, 21, 8, 22, ML_H - 3, "X");
  if (door === 0) {
    mlBox(g, 5, 8, 20, ML_H - 3, "x"); for (const x of [9, 13, 17]) mlBox(g, x, 8, x, ML_H - 3, "X"); mlBox(g, 17, 24, 18, 25, "Y");
  } else if (door === 1) {
    mlBox(g, 5, 8, 20, ML_H - 3, "I"); mlBox(g, 13, 8, 20, ML_H - 3, "x"); mlBox(g, 13, 8, 13, ML_H - 3, "z"); mlBox(g, 15, 24, 16, 25, "Y");
  } else {
    mlBox(g, 5, 8, 20, ML_H - 3, "I"); mlBox(g, 18, 8, 20, ML_H - 3, "x"); mlBox(g, 18, 8, 18, ML_H - 3, "z"); hl(g, 5, 17, ML_H - 3, "i");
  }
  mlBox(g, 2, ML_H - 2, 23, ML_H - 1, "M"); if (snow) hl(g, 2, 23, ML_H - 2, "N");
  // the window, its sill, the tied cloth
  mlBox(g, 27, 14, 36, 14, "X"); mlBox(g, 27, 15, 27, 23, "X"); mlBox(g, 36, 15, 36, 23, "X");
  mlBox(g, 28, 15, 35, 23, lit ? "E" : "d"); mlBox(g, 31, 15, 31, 23, "X"); hl(g, 28, 35, 18, "X");
  mlBox(g, 26, 24, 37, 25, "x"); if (snow) hl(g, 26, 37, 24, "n");
  if (bundle) mlPut(g, ML_BUNDLE, 27, 19);
  return out(g);
}
const mlHouseFrames = (snow) => [0, 1].flatMap((b) => [0, 1].flatMap((l) => [0, 1, 2].map((d) => mlHouse(d, l, b, snow))));
const mlHouseFrame = (door, lit = 0, bundle = 0) => door + 3 * lit + 6 * bundle;

// the strip of ground before the door; tracks in the snow
function mlGround(snow) {
  const g = grid(76, 2);
  if (snow) { hl(g, 0, 75, 0, "n"); hl(g, 0, 75, 1, "N"); for (let x = 40; x < 75; x += 6) { px(g, x, 0, "M"); px(g, x + 2, 1, "M"); } }
  else { hl(g, 1, 74, 0, "a"); hl(g, 0, 75, 1, "D"); for (let x = 5; x < 75; x += 9) px(g, x, 0, "D"); }
  return out(g);
}
function mlPerch(snow) {
  const g = grid(28, 7);
  mlBox(g, 0, 0, 27, 1, "x"); hl(g, 0, 27, 1, "X"); mlBox(g, 2, 2, 3, 6, "X"); mlBox(g, 24, 2, 25, 6, "X");
  if (snow) { hl(g, 0, 1, 0, "n"); hl(g, 26, 27, 0, "n"); }
  return out(g);
}
// the bench for the loaves; frame 1 with the board on it
function mlBench(full) {
  const g = grid(22, 12);
  hl(g, 0, 21, 6, "X"); hl(g, 0, 21, 7, "z"); mlBox(g, 2, 8, 3, 11, "X"); mlBox(g, 18, 8, 19, 11, "X");
  if (full) { hl(g, 2, 18, 4, "x"); hl(g, 2, 18, 5, "X"); for (const k of [0, 6, 11]) mlPut(g, ML_LOAF, 2 + k, 0); }
  return out(g);
}
// the barn's boards behind the sack
function mlBarn() {
  const g = grid(36, 34);
  for (let x = 0; x < 36; x++) mlBox(g, x, 3, x, 33, x % 6 ? "x" : "X");
  return out(g);
}
const mlBarnRoof = (snow) => { const g = grid(36, 34); mlBox(g, 0, 1, 35, 2, snow ? "n" : "z"); hl(g, 0, 35, 3, "z"); mlBox(g, 0, 3, 0, 33, "z"); mlBox(g, 35, 3, 35, 33, "z"); return out(g); };
function mlSack() {
  const g = grid(14, 12);
  mlBox(g, 2, 3, 11, 11, "D"); mlBox(g, 1, 5, 12, 10, "D"); hl(g, 2, 11, 2, "a"); hl(g, 3, 10, 2, "Y"); hl(g, 4, 9, 1, "Y"); px(g, 6, 0, "y"); px(g, 5, 1, "y"); hl(g, 3, 10, 3, "X"); mlBox(g, 4, 5, 4, 9, "X");
  return out(g);
}

// ---- the family's room, 62 × 40: the door leaf open inward, the table
const mlRoomBack = () => { const g = grid(62, 40); mlBox(g, 2, 3, 59, 39, "U"); mlBox(g, 2, 30, 59, 39, "u"); return out(g); };
// a small front-facing person behind the table; x its middle, y the head's top
function mlSitter(g, x, y, coat, shade, hair, big, mouth) {
  const r = big ? 4 : 3;
  mlBox(g, x - r, y + 1, x + r, y + 7, "s"); hl(g, x - r + 1, x + r - 1, y, hair); hl(g, x - r, x + r, y + 1, hair); mlBox(g, x - r, y + 2, x - r, y + 4, hair); mlBox(g, x + r, y + 2, x + r, y + 4, hair);
  px(g, x - 1 - (big ? 1 : 0), y + 4, "k"); px(g, x + 1 + (big ? 1 : 0), y + 4, "k"); px(g, x, y + 6, mouth || "m");
  mlBox(g, x - r - 1, y + 8, x + r + 1, 30, coat); mlBox(g, x - r - 1, y + 8, x - r - 1, 30, shade); mlBox(g, x - 1, y + 8, x + 1, y + 8, "W");
}
function mlRoom(f) {
  const g = grid(62, 40);
  // the doorway's frame and the leaf swung in
  mlBox(g, 0, 0, 61, 2, "X"); mlBox(g, 0, 3, 1, 39, "X"); mlBox(g, 60, 3, 61, 39, "X");
  mlBox(g, 2, 4, 6, 39, "x"); mlBox(g, 6, 4, 6, 39, "z"); px(g, 5, 22, "Y");
  const clap = f === 4 || f === 5, gap = f === 5 ? 4 : 1;
  mlSitter(g, 15, 13, "L", "l", "h", false, f >= 3 ? "Z" : "");
  mlSitter(g, 48, 9, "P", "p", "h", true);
  mlSitter(g, 31, 12, "B", "b", "h", false);
  // the table and its cloth
  mlBox(g, 8, 27, 55, 28, "W"); mlBox(g, 8, 29, 55, 30, "V"); mlBox(g, 10, 31, 11, 39, "X"); mlBox(g, 52, 31, 53, 39, "X");
  // the pie, round, golden at the rim, cut in wedges from its middle
  hl(g, 27, 36, 23, "3"); hl(g, 24, 39, 24, "1"); hl(g, 23, 40, 25, "1"); hl(g, 25, 38, 26, "2");
  for (const [x0, x1] of [[31, 27], [32, 36], [31, 31]]) line(g, x0, 25, x1, 23, "4");
  if (f >= 2) { mlBox(g, 30, 23, 33, 26, "W"); px(g, 30, 23, "4"); px(g, 33, 23, "4"); }
  const hand = (x, y) => mlBox(g, x, y, x + 1, y + 1, "s");
  if (f === 0) { hand(26, 22); hand(37, 22); }
  if (f === 1) { line(g, 28, 21, 30, 23, "B"); line(g, 35, 21, 33, 23, "B"); hand(29, 23); hand(33, 23); mlBox(g, 30, 25, 33, 26, "3"); }
  if (f === 2) { line(g, 28, 21, 26, 24, "B"); line(g, 35, 21, 37, 24, "B"); hand(25, 24); hand(37, 24); mlBox(g, 27, 21, 28, 23, "3"); mlBox(g, 35, 21, 36, 23, "3"); }
  if (f >= 3) {
    // the wedge stays on the cloth, the coin high between two fingers
    mlBox(g, 30, 25, 33, 26, "3"); hand(26, 23);
    line(g, 35, 21, 38, 21, "B"); line(g, 35, 22, 38, 22, "B");
    // an open palm well clear of the face, the round coin lying on it
    hl(g, 37, 41, 19, "s"); hl(g, 38, 40, 20, "s");
    hl(g, 38, 40, 15, "6"); hl(g, 37, 41, 16, "6"); hl(g, 37, 41, 17, "6"); hl(g, 38, 40, 18, "6"); px(g, 38, 16, "n");
  }
  if (clap) {
    for (const [x, y, c] of [[15, 24, "L"], [48, 23, "P"]]) { line(g, x - 4, y + 2, x - gap - 1, y, c); line(g, x + 4, y + 2, x + gap, y, c); hand(x - gap - 1, y - 1); hand(x + gap, y - 1); }
  } else { hand(13, 25); hand(18, 25); hand(45, 25); hand(51, 25); }
  return out(g);
}

const ML_GRAIN = ["..", "Y."], ML_GRAIN2 = ["..", "O."]; // one pixel each
const ML_NOTE = ["..kkk", "..k.k", "..k..", "..k..", "kkk..", "kkk.."];
const ML_PUFF = [".nn..", "nnnnn", ".nnn."];

const ML_ART = {};
const mlDef = (name, frames, ring = true, pal = ML_PAL) => { ML_ART[name] = { frames, pal, ring }; };
// the people, one lazy set for each weather's clothes: only the one worn is painted
const ML_PEOPLE = {};
for (const look of ML_LOOKS) {
  const set = {};
  for (const who of Object.keys(ML_WHO)) set[`${who}_${look}`] = ML_ART[`${who}_${look}`] = { frames: mlPerson(who, look), pal: ML_PAL, ring: true };
  ML_PEOPLE[look] = lazyArt(set);
}
for (const body of ["brown", "white"]) mlDef(`hen_${body}`, [0, 1, 2, 3, 4, 5].map((f) => mlHen(body, f)));
for (const s of ["", "Snow"]) {
  mlDef(`house${s}`, mlHouseFrames(!!s));
  mlDef(`ground${s}`, [mlGround(!!s)], false);
  mlDef(`perch${s}`, [mlPerch(!!s)]);
  mlDef(`barnRoof${s}`, [mlBarnRoof(!!s)], false);
}
mlDef("wall", [mlWall()], false);
mlDef("barn", [mlBarn()], false);
mlDef("sack", [mlSack()]);
mlDef("bench", [mlBench(false), mlBench(true)]);
mlDef("roomBack", [mlRoomBack()], false);
mlDef("room", [0, 1, 2, 3, 4, 5].map(mlRoom));
mlDef("grain", [ML_GRAIN], false);
mlDef("grain2", [ML_GRAIN2], false);
mlDef("note", [ML_NOTE], true, { ...ML_PAL, o: "#ffffff" });
mlDef("breath", [ML_PUFF], true, { ...ML_PAL, o: "#7d93ad", n: "#eef3fb" });
const mlArt = lazyArt(Object.fromEntries(Object.entries(ML_ART).filter(([k]) => !ML_LOOKS.includes(k.split("_").pop()) || k.startsWith("hen"))));

// ---- the story
// The scenes of a part of the day, in their order. ctx.dayIndex 0: the eve.
function mlSceneOf(ctx) {
  const eve = !ctx.dayIndex, p = smallHours(ctx) ? "small" : ctx.phase || "morning";
  if (eve) return { small: ["yard"], dawn: ["bake"], morning: ["bake"], afternoon: ["pockets"], dusk: ["wishes"], night: ["wishes", "pie"] }[p];
  return { small: ["first-sower"], dawn: ["first-sower"], morning: ["sow"], afternoon: ["sow", "gather"], dusk: ["hens"], night: ["yard"] }[p];
}
function mlPlanOf(ctx, n = 0) {
  const list = mlSceneOf(ctx);
  return list[n % list.length];
}
// The walk along the bottom of the screen, by the day and the part of it.
function mlRoadOf(ctx) {
  const p = smallHours(ctx) ? "small" : ctx.phase || "morning";
  if (ctx.dayIndex) return ["dusk", "night"].includes(p) ? "hens" : "sower";
  if (p === "dusk" || p === "night") return "children";
  return p === "small" ? "hens" : "woman";
}
// What the weather does to everybody.
function mlLooks(ctx) {
  const storm = ctx.family === "storm" || ctx.family === "exceptional", rain = ctx.family === "rain" || storm;
  const t = ctx.temperature ?? 0, snow = ctx.family === "snow", hot = t >= 25, mild = t >= 8;
  return {
    look: LOOKS.of(ctx), rain, storm, snow, hot, mild, hood: rain,
    wind: windOf(ctx) >= 2 || /^windy/.test(ctx.condition || ""),
    frost: ctx.band === "freezing",
    wear: rain ? "hood" : snow ? "snow" : hot ? "hot" : mild ? "open" : "cold",
  };
}
// How the grain lies on the two thresholds (0 the woman's, 1 the old man's)
// and whether the tied cloth is on the old man's sill.
function mlLeft(ctx, st = {}) {
  const p = smallHours(ctx) ? "small" : ctx.phase || "morning";
  if (!ctx.dayIndex) return { grain: [0, 0], tied: false };
  if (p === "small" || p === "dawn") return { grain: [0, 0], tied: false };
  const night = p === "night", late = night || p === "dusk";
  const n = night ? 4 : 6;
  return {
    grain: [late || st.g0 ? n : 0, late || p === "afternoon" || st.g1 ? n : 0],
    tied: late || !!st.tied,
  };
}
// The door the next sowing goes to: the two in turn.
const mlDoorOf = (st = {}) => (st.sows || 0) % 2;

// The least card width each scene needs, the widest form first.
const ML_NEED = { yard: [170], bake: [170], pockets: [170], wishes: [200], pie: [170], "first-sower": [170], sow: [220, 170], gather: [170], hens: [170] };

const mlEmptiest = (cards, w) => cards.reduce((best, c) => (!best || blankCost(c, { w, up: 78 }) < blankCost(best, { w, up: 78 }) ? c : best), null);
function mlCard(run, scene, not) {
  const cards = DECOR.forPass(run.owner).filter((c) => !not || c.el !== not.el);
  for (const need of ML_NEED[scene]) {
    const c = mlEmptiest(cards.filter((c) => c.width >= need && c.room >= 78 && c.top < innerHeight * 0.85), need) || pickCard(cards, need, { room: 78 });
    if (c) return { c, need };
  }
  return null;
}

// The stage of a scene: actors on one card (or the screen's bottom edge).
function mlStage(run, C, ctx, y) {
  const W = mlLooks(ctx), S = { ...mlArt(), ...ML_PEOPLE[W.wear]() };
  let alive = true;
  const T = {
    S, W, y,
    speed: W.storm ? 63 : 42,
    stop: () => { alive = false; },
    add(name, key, o = {}) {
      const a = C.actor(S[key], name);
      a.el.style.opacity = "0";
      if (o.glow && W.look.glow) LOOKS.dress(run, a.el, { ...W.look, acc: null, sweat: false, breath: false }, { glow: o.glow, sweat: false });
      a.strips = a.el.querySelectorAll("img.st");
      return a;
    },
    async show(a, x, d = 1, frame = 0, ms = 500, yy = y) {
      C.place(a, x, yy, d);
      C.pose(a, frame, d);
      return C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms);
    },
    // a thing that stands: at x, over what was there
    put(name, key, x, o = {}) {
      const a = T.add(name, key, o);
      C.place(a, x, o.y || y, 1);
      C.pose(a, o.frame || 0, 1);
      if (o.see) a.el.fr.style.opacity = o.see;
      return a;
    },
    up: (a, ms = 500) => C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms),
    hideAll: (ms = 700) => Promise.all(C.actors.filter((a) => a.el.style.opacity !== "0").map((a) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms))).then((r) => r.every(Boolean)),
    // walk to x1 in the frames from…from+n, then stand in `stand`
    async go(a, x1, stand, o = {}) {
      const speed = o.speed || T.speed, x0 = a.x, d = o.d || Math.sign(x1 - x0) || a.d, ms = (Math.abs(x1 - x0) / speed) * 1000;
      if (ms > 30) {
        C.cycle(a, o.from ?? ML_F.w0, o.n || 4, o.ms || 640, d);
        a.x = x1; a.pace = speed;
        const done = await C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], ms);
        a.pace = 0;
        if (!done) return false;
      }
      C.pose(a, stand, o.face || d);
      return true;
    },
    // come in at x0 walking to x1, fading in as it walks
    async come(a, x0, x1, stand, o = {}) {
      C.place(a, x0, y, Math.sign(x1 - x0) || 1);
      return (await Promise.all([T.up(a, 450), T.go(a, x1, stand, o)])).every(Boolean);
    },
    // walk on to x1 and fade on the way, still walking
    async leave(a, x1, o = {}) {
      const ms = (Math.abs(x1 - a.x) / (o.speed || T.speed)) * 1000, fade = Math.min(500, ms);
      return (await Promise.all([
        T.go(a, x1, o.stand || 0, o),
        C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], Math.max(1, fade), "linear", Math.max(0, ms - fade)),
      ])).every(Boolean);
    },
    rise(key, x, yy, o = {}) {
      rise(run, run.stage, S[key], x, yy, { up: 14, ms: 1300, dx: 6, hold: 0.6, ...o });
    },
    every(ms, fn, first = 0) {
      (async () => {
        if (first && !(await C.wait(first))) return;
        while (alive) {
          fn();
          if (!(await C.wait(ms + Math.random() * 250))) return;
        }
      })().catch(() => {});
    },
    // sound marks from the mouth rise straight up above their owner's head,
    // onto nobody's face
    notes(a, h, n = 3) {
      for (let i = 0; i < n; i++) C.wait(i * 520).then((ok) => ok && T.rise("note", a.x + a.d * (2 + i * 3), y - h - 18, { up: 16, dx: 0 })).catch(() => {});
    },
    // somebody stands close before this one's face
    crowded(a, p) {
      return C.actors.some((b) => { if (b === a || !b.who || !shown(b.el)) return false; const q = actorAt(b.el), gap = q && (q.x - p.x) * p.d; return gap > 0 && gap < 44; });
    },
    breathe(a, h, first = 500) {
      if (W.frost) T.every(1700, () => {
        const p = actorAt(a.el);
        if (p && shown(a.el) && !a.hush && !T.crowded(a, p)) T.rise("breath", p.x + p.d * 13, p.y - h + 8, { up: 11, ms: 950, dx: p.d * (a.pace ? Math.min(60, 6 + a.pace * 0.95) : 3) });
      }, first);
    },
    hush(list, on = true) { for (const a of list) a.hush = on; },
    person(name, who) {
      const a = T.add(name, `${who}_${W.wear}`, { glow: 60 });
      const h = (ML_WHO[who].leg + ML_WHO[who].torso + 2) * 2;
      a.mouth = h;
      a.who = who;
      T.breathe(a, h);
      if (W.hot) T.every(2400, () => { const p = actorAt(a.el); if (p && shown(a.el)) sweat(run, p.x + p.d * 9, p.y - h - 10); }, 900);
      return a;
    },
    hen(name, body = "brown") { return T.add(name, `hen_${body}`, { glow: 46 }); },
    async run(a, x1, stand = 0, speed = 70) {
      return T.go(a, x1, stand, { from: 1, n: 2, ms: 260, speed });
    },
    async peck(a, k = 3) {
      for (let i = 0; i < k; i++) {
        C.pose(a, 3); if (!(await C.wait(260))) return false;
        C.pose(a, 0); if (!(await C.wait(220))) return false;
      }
      return true;
    },
    // a hop along an arc to (x1, y1)
    async hop(a, x1, y1, lift = 8, ms = 520) {
      const from = { x: a.x, y: a.y };
      C.pose(a, 1, Math.sign(x1 - a.x) || a.d);
      a.x = x1; a.y = y1;
      return C.move(a.el, arcFrames(from, { x: x1, y: y1 }, lift, (x, yy) => C.at(a, x, yy)), ms);
    },
    // grain lying: dots at the places [x, h px above the ground]
    lie(places) {
      return places.map(([x, h], i) => {
        const g = T.put("grain", i % 3 === 2 ? "grain2" : "grain", x, { y: y - h });
        g.el.style.opacity = "1";
        return g;
      });
    },
    // a few grains on the threshold at x
    left(x, n) { return T.lie(Array.from({ length: n }, (_, i) => [x - 15 + ((i * 11) % 31), (i * 3) % 4])); },
    // the k grains lying nearest x, taken out of the list
    nearest(list, x, k = 2, reach = 16) {
      const out = list.filter((g) => Math.abs(g.x - x) <= reach).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x)).slice(0, k);
      for (const g of out) list.splice(list.indexOf(g), 1);
      return out;
    },
    // a hen runs in from past the card's end / runs off there
    henIn(a, from, to, stand = 0, speed = 60) { return T.come(a, from, to, stand, { from: 1, n: 2, ms: 260, speed }); },
    henOut(a, to, speed = 60) { return T.leave(a, to, { from: 1, n: 2, ms: 260, speed }); },
    // a handful thrown from the hand (fx, fy) to the places: all leave at
    // once in a low fan, and it lies where it falls
    async fan(fx, fy, places, o = {}) {
      const dots = places.map(([x, h], i) => {
        const a = T.add("grain", i % 3 === 2 ? "grain2" : "grain");
        a.to = [x, y - h];
        return a;
      });
      const ms = o.ms || (W.storm ? 800 : 1000);
      const ok = await Promise.all(dots.map(async (a, i) => {
        if (!(await C.wait(i * 11))) return false;
        const [x1, y1] = a.to, lift = -4 + ((i * 5) % 14), bend = W.wind ? 10 : 0;
        a.x = x1; a.y = y1;
        a.el.style.opacity = "1";
        return C.move(a.el, Array.from({ length: 11 }, (_, k) => {
          const t = k / 10;
          // in the wind the fan leaves forward and is blown back low down
          const along = bend ? t * t : t;
          return C.at(a, fx + (x1 - fx) * along - bend * Math.sin(t * Math.PI), fy + (y1 - fy) * t * t - (bend ? 3 : lift) * Math.sin(t * Math.PI));
        }), ms, "linear");
      }));
      return ok.every(Boolean) && dots;
    },
    // grains that go into a hand at (x, yy) and are gone
    async gather(dots, x, yy, ms = 500) {
      return (await Promise.all(dots.map(async (a) => {
        const x0 = a.x, y0 = a.y;
        a.x = x; a.y = yy;
        if (!(await C.move(a.el, [C.at(a, x0, y0), C.at(a, x, yy)], ms))) return false;
        return C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 150);
      }))).every(Boolean);
    },
  };
  return T;
}
// the house at x (its door's middle), shut or as given
function mlAtDoor(T, D, o = {}) {
  const snow = T.W.snow ? "Snow" : "";
  const wall = T.put("wall", "wall", D + 14, { see: "0.5" });
  const house = T.put("house", `house${snow}`, D + 14, { frame: mlHouseFrame(o.door || 0, o.lit || 0, o.bundle || 0) });
  return { wall, house, D };
}
const mlGroundAt = (T, D) => T.put("ground", `ground${T.W.snow ? "Snow" : ""}`, D - 56);
// the door swings: shut → ajar → open and back
async function mlSwing(C, h, from, to, extra = 0) {
  C.pose(h.house, mlHouseFrame(1, extra ? 1 : 0, h.bundle || 0), 1);
  if (!(await C.wait(320))) return false;
  C.pose(h.house, mlHouseFrame(to, extra ? 1 : 0, h.bundle || 0), 1);
  return true;
}
// the host steps out of the dark doorway / back into it, walking
async function mlOut(T, C, a, D, stand, o = {}) {
  return T.come(a, D + 12, D + 2, stand, { speed: 16, face: -1, ...o });
}
const mlIn = (T, C, a, D, o = {}) => T.leave(a, D + (o.to || 14), { speed: 18, ...o });

// ---- 14 January: the sowing of the three callers
async function mlSow(T, C, c, need, door, other) {
  const { W, y } = T, full = need >= 220, w = W.storm ? 12 : W.rain ? 6 : 0;
  const D = Math.min(c.r - 58, Math.max(c.l + 162, Math.min(c.r - 82, c.l + 210)));
  const ground = mlGroundAt(T, D);
  const h = mlAtDoor(T, D);
  h.bundle = door.which === 1 && door.tied ? 1 : 0;
  C.pose(h.house, mlHouseFrame(0, 0, h.bundle), 1);
  await $(Promise.all([ground, h.wall, h.house, ...T.left(D, door.n)].map((a) => T.up(a))));
  // each in an own lane: a handful falls between its thrower and the next
  const X = { boy: D - 46 + w, girl: D - 96 + w, small: D - 136 + w };
  const boy = T.person("boy", "boy"), girl = full ? T.person("girl", "girl") : null, small = full ? T.person("small", "small") : null;
  const hens = full && !W.storm ? [T.hen("hen", "brown"), T.hen("hen", "white"), T.hen("hen", "brown")] : [];
  // they wait a hen's length apart; one with no room on the card comes later
  const homeX = [D + 26, D + 48, D + 70], edge = c.r + 14, home = (i) => homeX[i] <= c.r + 2;
  if (hens.length && (W.mild || W.rain)) await $(Promise.all(hens.map(async (a, i) => !home(i) || ((await C.wait(i * 500)) && T.henIn(a, edge, homeX[i], W.hot ? 4 : 0)))));
  const in0 = c.l + 8;
  const kids = [[boy, X.boy], [girl, X.girl], [small, X.small]].filter(([a]) => a);
  await $(Promise.all(kids.map(async ([a, x], i) => (await C.wait(i * 800)) && T.come(a, in0, x, ML_F.stand))));
  // 1: the boy steps up and knocks
  await $(T.go(boy, D - 24, ML_F.knock));
  for (const f of [ML_F.knock2, ML_F.knock, ML_F.knock2, ML_F.knock]) { await $(C.wait(220)); C.pose(boy, f); }
  await $(C.wait(300));
  // 2: the host opens and stands in the doorway, hands on hips
  const who = door.which ? "old" : "woman";
  const back = T.go(boy, X.boy, ML_F.stand, { speed: 34, face: 1 });
  back.catch(() => {});
  await $(mlSwing(C, h, 0, 2));
  const host = T.person("host", who);
  await $(mlOut(T, C, host, D, ML_F.hips));
  await $(back);
  await $(C.wait(800));
  // 3: grain from the pocket, thrown underhand at the threshold
  const handful = (n, x0, spread, hs = 3) => Array.from({ length: n }, (_, i) => [x0 + Math.round((i * spread) / (n - 1)), (i * 5) % (hs + 1)]);
  const throwFrom = async (a, places, shoulder) => {
    C.pose(a, ML_F.pocket); await $(C.wait(450));
    C.pose(a, ML_F.fist); await $(C.wait(350));
    C.pose(a, ML_F.wind); await $(C.wait(300));
    C.pose(a, ML_F.throw);
    return T.fan(a.x + 18, y - shoulder, places);
  };
  // in the wind every other grain falls short, beside the threshold
  const first = handful(14, D - 22, 32).map((p, i) => (W.wind && i % 2 ? [D - 30 + (i % 7), p[1]] : p));
  const flown = throwFrom(boy, first, 19);
  const dots = await $(flown);
  await $(C.wait(700));
  // 4: the verse, and the other two throw theirs
  C.pose(boy, ML_F.talk);
  T.notes(boy, boy.mouth, 4);
  const more = [];
  // between the girl and the boy, between the small boy and the girl
  const hers = (n) => handful(n, X.girl + 22, 14);
  const boots = (n) => Array.from({ length: n }, (_, i) => (i < 7 ? [small.x - 6 + ((i * 7) % 17), (i * 3) % 6] : [small.x + 22 + (i - 7) * 3, 0]));
  if (girl) {
    more.push(...(await $(throwFrom(girl, hers(W.storm ? 7 : 10), 17))));
    C.pose(girl, ML_F.stand);
    if (W.hood) {
      // in hoods there is no cap: from his hand
      more.push(...(await $(throwFrom(small, boots(W.storm ? 5 : 10), 12))));
    } else {
      C.pose(small, ML_F.out);
      await $(C.wait(700));
      C.pose(small, ML_F.tip);
      more.push(...(await $(T.fan(small.x + 18, y - 12, boots(10), { ms: 800 }))));
      C.pose(small, ML_F.out);
      await $(C.wait(1200));
      C.pose(small, ML_F.capOn); await $(C.wait(500));
    }
    C.pose(small, ML_F.stand);
  } else await $(C.wait(1500));
  C.pose(boy, ML_F.stand);
  if (W.storm) await $(C.wait(700));
  else {
    // 5: the host laughs, stoops and gathers a handful
    C.pose(host, ML_F.talk); await $(C.wait(700));
    if (W.frost) { C.pose(host, ML_F.blow); await $(C.wait(1400)); }
    const mine = dots.slice(0, 6);
    T.hush([host]);
    if (door.which) {
      C.pose(host, W.hood ? ML_F.pocket : ML_F.capUp); await $(C.wait(600));
      C.pose(host, ML_F.capStoop);
    } else C.pose(host, ML_F.stoop);
    await $(C.wait(700));
    await $(T.gather(mine, host.x - 18, y - 3));
    if (!door.which) C.pose(host, ML_F.stoop2);
    await $(C.wait(900));
    C.pose(host, door.which ? ML_F.capHold : ML_F.apron);
    T.hush([host], false);
    await $(C.wait(1400));
    // 6: a nut each from her apron pocket, passed back along the line
    const pocket = door.which ? ML_F.capPocket : ML_F.pocket, give = door.which ? ML_F.capGive : ML_F.give, idle = door.which ? ML_F.capHold : ML_F.stand;
    await $(Promise.all([
      T.go(boy, D - 28, ML_F.take, { speed: 30 }),
      girl ? T.go(girl, D - 60, ML_F.stand, { speed: 30 }) : true,
      small ? T.go(small, D - 90, ML_F.stand, { speed: 30 }) : true,
    ]));
    const nut = async () => {
      C.pose(host, pocket); await $(C.wait(450));
      C.pose(boy, ML_F.take, 1);
      C.pose(host, give); await $(C.wait(750));
      C.pose(host, idle); C.pose(boy, ML_F.got, 1); await $(C.wait(500));
    };
    await nut();
    if (girl) {
      C.pose(girl, ML_F.back); C.pose(boy, ML_F.backNut, -1); await $(C.wait(750));
      C.pose(girl, ML_F.got); C.pose(boy, ML_F.stand, 1); await $(C.wait(300));
      C.pose(small, ML_F.take); C.pose(girl, ML_F.backNut, -1); await $(C.wait(750));
      C.pose(small, ML_F.got); C.pose(girl, ML_F.stand, 1); await $(C.wait(300));
      await nut();
      C.pose(girl, ML_F.back); C.pose(boy, ML_F.backNut, -1); await $(C.wait(750));
      C.pose(girl, ML_F.got); C.pose(boy, ML_F.stand, 1); await $(C.wait(400));
      await nut();
      C.pose(boy, ML_F.hold); C.pose(girl, ML_F.hold); C.pose(small, ML_F.hold);
    } else C.pose(boy, ML_F.hold);
    C.pose(host, door.which ? ML_F.capHold : ML_F.talk);
    await $(C.wait(1400));
    kids.forEach(([a]) => C.pose(a, ML_F.pocket));
    await $(C.wait(500));
  }
  door.sown();
  // 7: the callers go on, the host goes in, the hens run up
  const gone = Promise.all([[small, 0], [girl, 600], [boy, 1200]].filter(([a]) => a).map(async ([a, ms]) => (await C.wait(ms)) && T.leave(a, c.l + 8)));
  gone.catch(() => {});
  await $(C.wait(700));
  await $(mlIn(T, C, host, D, door.which && !W.storm ? { from: ML_F.cw0, n: 2, to: 8 } : {}));
  await $(mlSwing(C, h, 2, 0));
  if (hens.length) {
    // one who waited stands up; the others run in from the card's end
    const spot = [D - 52, D - 24, D + 4], lying = [...dots.slice(6), ...more];
    const waited = (i) => (W.mild || W.rain) && home(i);
    if (W.hot) { hens.forEach((a, i) => waited(i) && C.pose(a, 0)); await $(C.wait(500)); }
    await $(Promise.all(hens.map(async (a, i) => (await C.wait(i * 420)) && (waited(i) ? T.run(a, spot[i], 0, 60) : T.henIn(a, edge, spot[i])))));
    // they take the grain that fell outside
    await $(Promise.all(hens.map(async (a, i) => {
      if (!(await C.wait(i * 200))) return false;
      for (let k = 0; k < 5; k++) {
        if (!(await T.peck(a, 1))) return false;
        const beak = a.x - 11;
        if (!(await T.gather(T.nearest(lying, beak), beak, y - 1, 150))) return false;
      }
      return true;
    })));
    // in the rain back under the eaves, else off the way they came
    await $(Promise.all([2, 1, 0].map(async (i, k) => (await C.wait(k * 420)) && (W.rain && home(i) ? T.run(hens[i], homeX[i], 0) : T.henOut(hens[i], c.r + 4)))));
  }
  await $(gone);
  await $(C.wait(400));
  return T.hideAll();
}

// ---- 14 January before dawn: one boy, the first sower
async function mlFirst(T, C, c) {
  const { y } = T, D = Math.min(c.r - 58, c.l + 140);
  const ground = mlGroundAt(T, D);
  const h = mlAtDoor(T, D);
  await $(Promise.all([ground, h.wall, h.house].map((a) => T.up(a))));
  const boy = T.person("boy", "boy");
  await $(T.come(boy, c.l + 10, D - 24, ML_F.knock));
  for (const f of [ML_F.knock2, ML_F.knock, ML_F.knock2, ML_F.knock, ML_F.knock2, ML_F.knock]) { await $(C.wait(240)); C.pose(boy, f); }
  C.pose(boy, ML_F.stand);
  await $(C.wait(700));
  C.pose(h.house, mlHouseFrame(0, 1), 1);
  await $(C.wait(1200));
  await $(Promise.all([mlSwing(C, h, 0, 2, 1), T.go(boy, D - 52, ML_F.stand, { speed: 34, face: 1 })]));
  const woman = T.person("host", "woman");
  await $(T.come(woman, D + 12, D + 2, ML_F.nStand, { speed: 16, from: ML_F.nWalk0, face: -1 }));
  await $(C.wait(500));
  C.pose(boy, ML_F.pocket); await $(C.wait(500));
  C.pose(boy, ML_F.fist); await $(C.wait(400));
  C.pose(boy, ML_F.wind); await $(C.wait(300));
  C.pose(boy, ML_F.throw);
  await $(T.fan(boy.x + 18, y - 19, Array.from({ length: 13 }, (_, i) => [T.W.wind && i % 2 ? D - 40 + i : D - 24 + i * 3, (i * 5) % 4])));
  C.pose(boy, ML_F.talk);
  T.notes(boy, boy.mouth, 4);
  await $(C.wait(2600));
  C.pose(boy, ML_F.stand);
  T.hush([boy, woman]);
  await $(C.wait(900));
  await $(T.go(boy, D - 23, ML_F.stand, { speed: 30 }));
  for (let k = 0; k < 6; k++) { C.pose(woman, k % 2 ? ML_F.nPat2 : ML_F.nPat); await $(C.wait(340)); }
  C.pose(woman, ML_F.nStand);
  await $(C.wait(600));
  T.hush([boy, woman], false);
  const gone = T.leave(boy, c.l + 8);
  gone.catch(() => {});
  await $(C.wait(900));
  await $(T.leave(woman, D + 14, { speed: 18, from: ML_F.nWalk0, stand: ML_F.nStand }));
  await $(mlSwing(C, h, 2, 0, 1));
  await $(gone);
  return T.hideAll();
}

// ---- 14 January afternoon: the old man keeps the grain
async function mlGather(T, C, c, door) {
  const { y } = T, D = Math.min(c.r - 58, c.l + 120);
  const ground = mlGroundAt(T, D);
  const h = mlAtDoor(T, D);
  const grain = T.lie(Array.from({ length: 12 }, (_, i) => [D - 22 + ((i * 13) % 32), (i * 3) % 4]));
  h.bundle = door.tied ? 1 : 0;
  C.pose(h.house, mlHouseFrame(0, 0, h.bundle), 1);
  await $(Promise.all([ground, h.wall, h.house, ...grain].map((a) => T.up(a))));
  await $(mlSwing(C, h, 0, 2));
  const man = T.person("host", "old");
  await $(T.come(man, D + 12, D + 8, ML_F.stand, { speed: 16, face: -1 }));
  await $(C.wait(600));
  // sweeping them together with the side of the hand; bent down, no puff
  // stands over his cap
  T.hush([man]);
  const heap = D - 12;
  for (let k = 0; k < 5; k++) {
    C.pose(man, k % 2 ? ML_F.stoop2 : ML_F.stoop);
    const part = grain.filter((_, i) => i % 5 === k);
    await $(Promise.all(part.map((g, i) => {
      const x0 = g.x, y0 = g.y;
      g.x = heap + ((i * 5) % 9) - 4; g.y = y - (i % 3);
      return C.move(g.el, [C.at(g, x0, y0), C.at(g, g.x, g.y)], 520);
    })));
  }
  await $(C.wait(500));
  if (h.bundle) {
    // the cloth tied before comes down from the sill for this grain too
    await $(T.go(man, D + 14, ML_F.sillEmpty, { speed: 24, d: 1 }));
    await $(C.wait(500));
    h.bundle = 0;
    C.pose(h.house, mlHouseFrame(2, 0, 0), 1);
    C.pose(man, ML_F.sill, 1);
    await $(C.wait(600));
    await $(T.go(man, D + 8, ML_F.carry, { speed: 20, from: ML_F.tw0 }));
    await $(C.wait(400));
  }
  C.pose(man, ML_F.pour);
  await $(C.wait(600));
  await $(T.gather(grain, man.x - 20, y - 8, 800));
  await $(C.wait(900));
  C.pose(man, ML_F.tie);
  await $(C.wait(1500));
  C.pose(man, ML_F.carry);
  T.hush([man], false);
  await $(C.wait(900));
  // to the window: the bundle goes down on the sill
  C.pose(man, ML_F.carry, 1);
  await $(T.go(man, D + 14, ML_F.sill, { speed: 20, d: 1, from: ML_F.tw0 }));
  await $(C.wait(900));
  h.bundle = 1;
  C.pose(h.house, mlHouseFrame(2, 0, 1), 1);
  C.pose(man, ML_F.sillEmpty, 1);
  door.tie();
  await $(C.wait(900));
  await $(T.go(man, D + 4, ML_F.stand, { speed: 24 }));
  await $(mlIn(T, C, man, D));
  await $(mlSwing(C, h, 2, 0));
  await $(C.wait(1200));
  return T.hideAll();
}

// ---- 13 January: the loaves to cool
async function mlBake(T, C, c) {
  const { W } = T, D = Math.min(c.r - 58, c.l + 120), bx = D - 60;
  const ground = mlGroundAt(T, D);
  const h = mlAtDoor(T, D);
  const bench = T.put("bench", "bench", bx);
  await $(Promise.all([ground, h.wall, h.house, bench].map((a) => T.up(a))));
  await $(mlSwing(C, h, 0, 2));
  const woman = T.person("host", "woman");
  await $(T.come(woman, D + 12, bx + 21, ML_F.board, { from: ML_F.bw0, speed: 24, face: -1 }));
  await $(C.wait(900));
  C.pose(woman, ML_F.boardLow);
  await $(C.wait(700));
  C.pose(bench, 1); C.pose(woman, ML_F.low);
  await $(C.wait(500));
  C.pose(woman, ML_F.stand);
  await $(C.wait(800));
  const hen = T.hen("hen", "brown");
  await $(T.henIn(hen, c.r + 14, woman.x + 28, 0, 40));
  await $(T.peck(hen, 2));
  C.pose(woman, ML_F.shooA, 1);
  await $(C.wait(400));
  for (let k = 0; k < 3; k++) { C.pose(woman, ML_F.shooB); await $(C.wait(330)); C.pose(woman, ML_F.shooA); await $(C.wait(330)); }
  C.pose(woman, ML_F.shooB);
  await $(T.henOut(hen, c.r + 4, 90));
  await $(C.wait(700));
  C.pose(woman, ML_F.stand);
  await $(C.wait(W.frost ? 1600 : 1000));
  await $(mlIn(T, C, woman, D));
  await $(mlSwing(C, h, 2, 0));
  await $(C.wait(1500));
  return T.hideAll();
}

// ---- 13 January: grain into pockets
async function mlPockets(T, C, c) {
  const { W } = T, S = Math.min(c.r - 56, c.l + 106);
  const barn = T.put("barn", "barn", S, { see: "0.5" });
  const roof = T.put("barnRoof", `barnRoof${W.snow ? "Snow" : ""}`, S);
  const sack = T.put("sack", "sack", S);
  await $(Promise.all([barn, roof, sack].map((a) => T.up(a))));
  const boy = T.person("boy", "boy"), girl = T.person("girl", "girl"), small = T.person("small", "small");
  await $(Promise.all([
    T.come(boy, c.l + 10, S - 24, ML_F.stand),
    T.come(girl, c.r - 8, S + 26, ML_F.stand, { speed: Math.max(T.speed, Math.min(80, (c.r - S - 34) / 5)) }),
    C.wait(900).then((ok) => ok && T.come(small, c.l + 10, S - 56, ML_F.stand)),
  ]));
  C.pose(girl, ML_F.stand, -1);
  for (let k = 0; k < 3; k++) {
    C.pose(boy, ML_F.dip); await $(C.wait(550));
    C.pose(girl, ML_F.bag);
    C.pose(boy, ML_F.dipped); await $(C.wait(450));
    C.pose(girl, ML_F.dip);
    C.pose(boy, ML_F.pocket); await $(C.wait(550));
    C.pose(girl, ML_F.dipped);
    await $(C.wait(250));
  }
  C.pose(girl, ML_F.bag);
  C.pose(boy, ML_F.dip); await $(C.wait(500));
  C.pose(small, ML_F.out);
  await $(C.wait(700));
  C.pose(boy, ML_F.pour2, -1);
  await $(C.wait(900));
  C.pose(small, ML_F.outFull);
  await $(C.wait(300));
  C.pose(boy, ML_F.stand);
  C.pose(girl, ML_F.stand);
  await $(C.wait(1500));
  await $(Promise.all([
    T.leave(small, c.l + 8, { from: ML_F.fw0, n: 2, stand: ML_F.outFull }),
    C.wait(700).then((ok) => ok && T.leave(boy, c.l + 8)),
    T.leave(girl, c.r - 8),
  ]));
  return T.hideAll();
}

// ---- 13 January: wishes at a door, and the ring loaves
async function mlWishes(T, C, c) {
  const D = Math.min(c.r - 84, c.l + 170);
  const ground = mlGroundAt(T, D);
  const h = mlAtDoor(T, D);
  await $(Promise.all([ground, h.wall, h.house].map((a) => T.up(a))));
  const boy = T.person("boy", "boy"), girl = T.person("girl", "girl"), small = T.person("small", "small");
  const in0 = c.l + 10;
  await $(Promise.all([
    T.come(small, in0, D + 66, ML_F.stand, { speed: 52, face: -1 }),
    C.wait(900).then((ok) => ok && T.come(girl, in0, D + 34, ML_F.stand, { speed: 52, face: -1 })),
    C.wait(2000).then((ok) => ok && T.come(boy, in0, D - 30, ML_F.stand)),
  ]));
  for (const a of [boy, girl, small]) { C.pose(a, ML_F.cup); T.notes(a, a.mouth, 4); }
  await $(C.wait(2600));
  await $(mlSwing(C, h, 0, 2));
  const host = T.person("host", "woman");
  await $(mlOut(T, C, host, D, ML_F.two));
  for (const a of [boy, girl, small]) C.pose(a, ML_F.stand);
  await $(C.wait(700));
  // the first loaf over the eldest's arm
  C.pose(boy, ML_F.take);
  C.pose(host, ML_F.twoGive);
  await $(C.wait(900));
  C.pose(host, ML_F.one); C.pose(boy, ML_F.arm);
  await $(C.wait(900));
  C.pose(host, ML_F.one, 1);
  await $(C.wait(500));
  C.pose(girl, ML_F.take);
  C.pose(host, ML_F.oneGive);
  await $(C.wait(900));
  C.pose(host, ML_F.stand); C.pose(girl, ML_F.arm);
  await $(C.wait(1200));
  C.pose(host, ML_F.talk, -1);
  // a piece broken off hers for the small boy
  await $(T.go(small, D + 62, ML_F.stand, { speed: 30, face: -1 }));
  C.pose(girl, ML_F.armBreak, 1);
  await $(C.wait(800));
  C.pose(small, ML_F.take);
  await $(C.wait(700));
  C.pose(girl, ML_F.arm); C.pose(small, ML_F.piece);
  await $(C.wait(1500));
  await $(mlIn(T, C, host, D));
  await $(mlSwing(C, h, 2, 0));
  await $(Promise.all([
    T.leave(boy, c.l + 8, { from: ML_F.aw0 }),
    T.leave(small, c.r - 8, { from: ML_F.pw0 }),
    C.wait(500).then((ok) => ok && T.leave(girl, c.r - 8, { from: ML_F.aw0 })),
  ]));
  return T.hideAll();
}

// ---- 13 January night: the cheese pie and its coin
async function mlPie(T, C, c) {
  const x = Math.round(Math.min(c.r - 66, c.l + 140));
  const back = T.put("roomBack", "roomBack", x, { see: "0.55" });
  const room = T.put("room", "room", x);
  await $(Promise.all([back, room].map((a) => T.up(a, 800))));
  for (const [f, ms] of [[0, 2600], [1, 2000], [2, 2200], [3, 2200]]) { C.pose(room, f); await $(C.wait(ms)); }
  for (let k = 0; k < 10; k++) { C.pose(room, k % 2 ? 5 : 4); await $(C.wait(300)); }
  C.pose(room, 3);
  await $(C.wait(1500));
  return T.hideAll(900);
}

// ---- the yard at night
async function mlYard(T, C, c, door) {
  const { W, y } = T, D = Math.min(c.r - 58, c.l + 118);
  const ground = mlGroundAt(T, D);
  const h = mlAtDoor(T, D);
  h.bundle = door.which === 1 && door.tied ? 1 : 0;
  C.pose(h.house, mlHouseFrame(0, 0, h.bundle), 1);
  const perch = T.put("perch", `perch${W.snow ? "Snow" : ""}`, D - 66);
  const grain = door.n ? T.left(D, door.n) : [];
  const hens = [T.hen("hen", "brown"), T.hen("hen", "white"), T.hen("hen", "brown")];
  hens.forEach((a, i) => { C.place(a, D - 88 + i * 21, y - 14, 1); C.pose(a, 4); });
  await $(Promise.all([ground, h.wall, h.house, perch, ...grain, ...hens].map((a) => T.up(a, 900))));
  await $(C.wait(2400));
  // one shuffles along until the next opens an eye
  for (let k = 1; k <= 3; k++) {
    const x0 = hens[0].x;
    hens[0].x = x0 + 4;
    C.pose(hens[0], k % 2 ? 5 : 4);
    await $(C.move(hens[0].el, [C.at(hens[0], x0, y - 14), C.at(hens[0], x0 + 2, y - 17), C.at(hens[0], x0 + 4, y - 14)], 450));
    await $(C.wait(350));
  }
  C.pose(hens[0], 4);
  C.pose(hens[1], 5);
  await $(C.wait(2600));
  C.pose(hens[1], 4);
  await $(C.wait(1200));
  return T.hideAll(900);
}

// ---- 14 January dusk: the hens finish and go to their perch
async function mlHens(T, C, c, door) {
  const { W, y } = T, D = Math.min(c.r - 58, c.l + 118);
  const ground = mlGroundAt(T, D);
  const h = mlAtDoor(T, D);
  h.bundle = door.tied ? 1 : 0;
  C.pose(h.house, mlHouseFrame(0, 0, h.bundle), 1);
  const perch = T.put("perch", `perch${W.snow ? "Snow" : ""}`, D - 66);
  const spot = W.storm || W.rain ? [D - 24, D, D + 24] : [D - 36, D - 10, D + 16];
  const grain = spot.map((x) => T.lie([[x - 11, 0], [x - 14, 2], [x - 8, 1]]));
  const hens = [T.hen("hen", "brown"), T.hen("hen", "white"), T.hen("hen", "brown")];
  await $(Promise.all([ground, h.wall, h.house, perch, ...grain.flat()].map((a) => T.up(a))));
  await $(Promise.all(hens.map(async (a, i) => (await C.wait(i * 500)) && T.henIn(a, c.r + 14, spot[i]))));
  for (let i = 0; i < 3; i++) {
    await $(T.peck(hens[i], 2));
    await $(T.gather(grain[i], hens[i].x - 11, y - 1, 200));
    await $(T.peck(hens[i], 1));
  }
  const gap = 22, seats = [D - 88, D - 88 + gap, D - 88 + 2 * gap];
  await $(Promise.all(hens.map(async (a, i) => {
    if (!(await C.wait(i * 900))) return false;
    if (!(await T.run(a, seats[i] + 16, 0, 32))) return false;
    if (!(await T.hop(a, seats[i], y - 14, 10))) return false;
    C.pose(a, 5, 1);
    if (!(await C.wait(500))) return false;
    C.pose(a, 4, 1);
    return true;
  })));
  await $(C.wait(2200));
  return T.hideAll(900);
}

// ---- along the bottom of the screen
async function mlRoad(T, C, ctx) {
  const { W, y } = T, vw = innerWidth, kind = mlRoadOf(ctx), speed = Math.max(45, (vw + 160) / 11);
  if (kind === "hens") {
    const hens = [T.hen("hen", "brown"), T.hen("hen", "white"), T.hen("hen", "brown")];
    await $(Promise.all(hens.map(async (a, i) => (await C.wait(i * 700)) && T.come(a, -14, vw + 20, 0, { speed, from: 1, n: 2, ms: 260 }))));
    return true;
  }
  if (kind === "children") {
    const kids = [["boy", "boy", ML_F.aw0], ["girl", "girl", ML_F.aw0], ["small", "small", ML_F.pw0]];
    await $(Promise.all(kids.map(async ([n, who, from], i) => {
      const a = T.person(n, who);
      return (await C.wait(i * (40 / speed) * 1000)) && T.come(a, 12, vw + 30, 0, { speed, from });
    })));
    return true;
  }
  if (kind === "woman") {
    const w = T.person("host", "woman");
    await $(T.come(w, -10, vw + 60, 0, { speed, from: ML_F.bw0 }));
    return true;
  }
  const mid = Math.round(vw / 2);
  const boy = T.person("boy", "boy"), woman = T.person("host", "woman");
  await $(Promise.all([
    T.come(boy, 12, mid - 44, ML_F.stand, { speed }),
    T.come(woman, vw - 12, mid + 34, ML_F.hips, { speed }),
  ]));
  await $(C.wait(500));
  C.pose(boy, ML_F.pocket); await $(C.wait(450));
  C.pose(boy, ML_F.fist); await $(C.wait(350));
  C.pose(boy, ML_F.wind); await $(C.wait(300));
  C.pose(boy, ML_F.throw);
  const dots = await $(T.fan(boy.x + 18, y - 19, Array.from({ length: 13 }, (_, i) => [W.wind && i % 2 ? mid - 22 + (i % 7) : mid - 10 + i * 2, (i * 5) % 3])));
  C.pose(boy, ML_F.talk);
  T.notes(boy, boy.mouth, 4);
  await $(C.wait(2200));
  // the host shakes his hand
  T.hush([boy, woman]);
  await $(C.wait(900));
  await $(Promise.all([T.go(boy, mid - 11, ML_F.take), T.go(woman, mid + 17, ML_F.take, { face: -1 })]));
  for (let k = 0; k < 6; k++) {
    C.pose(boy, k % 2 ? ML_F.back : ML_F.take); C.pose(woman, k % 2 ? ML_F.take : ML_F.back);
    await $(C.wait(260));
  }
  C.pose(boy, ML_F.stand); C.pose(woman, ML_F.talk);
  await $(C.wait(700));
  const hen = T.hen("hen", "brown");
  const left = Promise.all([T.leave(boy, 8, { speed }), T.leave(woman, vw - 8, { speed })]);
  left.catch(() => {});
  await $(left);
  // the walk is empty: a hen runs in, pecks and runs off
  const lying = [...dots];
  await $(T.henIn(hen, 10, mid - 12, 0, 90));
  for (let k = 0; k < 4; k++) {
    await $(T.peck(hen, 1));
    await $(T.gather(T.nearest(lying, hen.x + 11), hen.x + 11, y - 1, 150));
  }
  await $(T.henOut(hen, 8, 90));
  return T.hideAll();
}

async function mlPlay(run, ctx) {
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "sfMelancaDate");
  const mark = `n-${ctx.dayIndex || 0}-${smallHours(ctx) ? "small" : ctx.phase}`, n = D.st[mark] || 0;
  const scene = mlPlanOf(ctx, n);
  diaryMark(D, mark, n + 1);
  let spot = mlCard(run, scene), two = null;
  if (spot && (scene === "sow" || scene === "gather")) {
    // the other door, only where nothing is written in the band above it
    const free = (c) => !blankCost(c, { w: c.width, up: 82 });
    const other = mlCard(run, "gather", spot.c);
    two = other && free(other.c) ? other.c : null;
    // it stands on the left, where the callers come from and go back to
    if (two && two.l >= spot.c.r - 1 && two.width >= spot.need && free(spot.c)) [spot, two] = [{ c: two, need: spot.need }, spot.c];
  }
  const c = spot ? spot.c : null;
  const y = c ? c.top - (c.cap ? 2 : 0) : innerHeight - 2;
  const leg = c ? [{ c, x0: c.l, x1: c.r, y }] : null;
  const left = mlLeft(ctx, D.st);
  // from dusk on the door shown is the old man's, with the cloth on its sill
  const which = scene === "sow" ? mlDoorOf(D.st) : scene === "gather" || (ctx.dayIndex && (scene === "hens" || scene === "yard")) ? 1 : 0;
  const door = {
    which, n: left.grain[which], tied: left.tied,
    sown: () => { diaryMark(D, "sows", (D.st.sows || 0) + 1); diaryMark(D, `g${which}`); },
    tie: () => diaryMark(D, "tied"),
  };
  await castPass(run, { legs: leg }, async (C) => {
    const T = mlStage(run, C, ctx, y);
    try {
      if (!c) return await mlRoad(T, C, ctx);
      // the other door stands shut on another card
      if (two) {
        const o = 1 - which, X = Math.round(Math.min(two.r - 58, two.l + 120)), ty = two.top - (two.cap ? 2 : 0), snow = T.W.snow ? "Snow" : "";
        const wall = T.put("wall2", "wall", X + 14, { see: "0.5", y: ty });
        const house = T.put("house2", `house${snow}`, X + 14, { y: ty, frame: mlHouseFrame(0, 0, o === 1 && left.tied ? 1 : 0) });
        const grains = T.lie(Array.from({ length: left.grain[o] }, (_, i) => [X - 15 + ((i * 11) % 31), y - ty + ((i * 3) % 4)]));
        for (const a of [wall, house, ...grains]) T.up(a).catch(() => {});
      }
      if (scene === "sow") return await mlSow(T, C, c, spot.need, door);
      if (scene === "gather") return await mlGather(T, C, c, door);
      if (scene === "yard") return await mlYard(T, C, c, door);
      if (scene === "hens") return await mlHens(T, C, c, door);
      const play = { "first-sower": mlFirst, bake: mlBake, pockets: mlPockets, wishes: mlWishes, pie: mlPie }[scene];
      return await play(T, C, c);
    } finally { T.stop(); }
  });
}

defineSeason({
  id: "melanca-ro",
  name: "Malanca",
  aka: ["Melanca", "Malanka", "Semănatul", "Anul Nou pe stil vechi"],
  since: "0.3.7",
  date: DATE.fixed(1, 13, 1, 14),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  cultures: ["romania"],
  region: ["Dobrogea", "Maramureș"],
  art: ML_ART,
  selftest: { part: "day", weather: { condition: "sunny" }, actor: { name: "boy", select: '[data-sf-actor="boy"]' } },
  internals: { sceneOf: mlSceneOf, planOf: mlPlanOf, roadOf: mlRoadOf, looksOf: mlLooks, leftOf: mlLeft, doorOf: mlDoorOf, need: ML_NEED, poses: ML_F, sprites: mlArt },
  play: mlPlay,
});

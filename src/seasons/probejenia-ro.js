// probejenia-ro: Probejenia, 6 August (a family carries the first grapes, with apples, pears and plums, through a plain gate and shares them out with two neighbours; storks get ready to leave and the first leaves turn yellow)
//
// The church feast of the day is never shown: a plain gate stands for where
// the fruit is taken. Nobody eats a grape before the sharing. The picking at
// dawn and the two neighbours are the show's own. No umbrellas: in rain and
// storm everybody wears a hooded cape and a cloth lies over the basket.

// ---- art
const PB_PAL = {
  ...PAL, m: "#a4624e", z: "#5e2b22", j: "#a8793f", q: "#5d3f1c", P: "#6a2a8c", t: "#d5d9e2", S: "#2f3844", Q: "#c79be0", G: "#a6c94f", H: "#e4f3a4",
  F: "#4f8a3c", E: "#6fa84a", x: "#8d99a8", R: "#d8432f", M: "#b4553c", N: "#7e3526", T: "#8c6a42", U: "#5f4428",
  I: "#e9e2d2", V: "#5a6f8f", J: "#f7d774", Z: "#6fb6e0", X: "#b9def2", Y: "#e6b422", L: "#cfd8e2", O: "#93a6bd",
};
const AW = 28, AH = 26; // a figure's grid, facing right; feet on the last row
const MID = 13.5; // the column over the actor's centre
const LOOK = { // per person: C top, D skirt or trousers, K hair or scarf, B the rain cape
  grandma: { C: "#c9d6e8", D: "#4a4f77", K: "#2f4a78", B: "#3f6f73" },
  mother: { C: "#e6b1a2", D: "#8a5a6d", K: "#5a3620", B: "#5d7d4d" },
  child: { C: "#7fbfa4", D: "#3f78a8", K: "#8a5526", B: "#d9a92c" },
  man: { C: "#e8e4d6", D: "#6d5f4c", K: "#c9cbd0", B: "#60708a" },
  woman: { C: "#8fc0a0", D: "#c26a4e", K: "#2e2622", B: "#8a6aa0" },
};
const pal = (who) => ({ ...PB_PAL, ...LOOK[who] });

// A small picture laid on a grid that is drawn on in place.
const pbLay = (g, rows, x, y) => rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") px(g, x + i, y + j, ch); }));
// Things held, drawn at a hand (x, y: the hand's left top pixel).
const BUNCH = ["..a.", "PPPP", "PQPP", ".PPP", ".PQ.", "..P."];
const HALF = [".a.", "PPP", "PQP", ".P."];
const SHOES = ["aa..aa.", "aaa.aaa", "kkk.kkk"]; // a pair side by side, toes forward
// Small shears: two dark blades crossing at a pivot, two round grips at the hand.
const SHEARS = ["MMM......SS", "M.M....SS..", "MMMSSSS....", ".....n.....", "MMMSSSS....", "M.M....SS..", "MMM......SS"];
const ITEM = {
  grape: (g, x, y) => pbLay(g, ["q.", "PQ", "PP"], x + 2, y - 2),
  bunch: (g, x, y) => pbLay(g, BUNCH, x - 1, y + 1),
  half: (g, x, y) => pbLay(g, HALF, x - 1, y + 1),
  shears: (g, x, y) => pbLay(g, SHEARS, x + 1, y - 3),
  shoes: (g, x, y) => pbLay(g, SHOES, x, y + 2),
};

// A figure. p: legs (0-3 walk, 4 stand, "dip"), f and b (hands, front and
// back: [x, y], with fe and be an elbow), dx, dy (the head), eyes ("o", "u"
// up, "c" shut), mouth ("m", "o" open, "s" smile), bend (the upper body down
// that many rows), fi and bi (what the hand holds).
function figure(who, p, o = {}) {
  const g = grid(AW, AH), [P, H] = pen(g), child = who === "child", cape = !!o.cape;
  // at the water the child's top half sits a row higher: room for trousers to the knee
  const up = o.bare ? 1 : 0, high = (v) => v && [v[0], v[1] - up];
  const bend = p.bend || 0, top = child ? 18 - up : 8, hip = child ? 22 - 2 * up : 17, legs = p.legs == null ? 4 : p.legs;
  const arm = (sx, sy, hand, elbow, col) => {
    const [x, y] = hand;
    if (elbow) { line(g, sx, sy, elbow[0], elbow[1], col); line(g, sx, sy + 1, elbow[0], elbow[1] + 1, col); line(g, elbow[0], elbow[1], x, y, col); line(g, elbow[0], elbow[1] + 1, x, y + 1, col); }
    else { line(g, sx, sy, x, y, col); line(g, sx, sy + 1, x, y + 1, col); }
    H(x, x + 1, y, "s"); H(x, x + 1, y + 1, "s");
  };
  // legs
  const step = legs === "dip" ? [0, 0] : [[-2, 2], [0, 0], [2, -2], [0, 0], [0, 0]][legs];
  const skirt = who === "grandma" || who === "mother" || who === "woman";
  if (skirt) {
    for (let y = hip; y <= 23; y++) { const w = y - hip > 2 ? 1 : 0; H(11 - w, 17 + w, y, "D"); }
    for (const [x0, s] of [[12, step[0]], [15, step[1]]]) { const x = x0 + Math.round(s / 2); H(x, x + 1, 24, "s"); H(x, x + 2, 25, "k"); }
  } else if (child) {
    H(11, 15, hip, "D");
    for (const [x0, s, k] of [[11, step[0], 0], [14, step[1], 1]]) {
      if (legs === "dip" && k) { // the front leg out, its bare foot down into the water
        line(g, 14, 21, 17, 21, "D"); line(g, 14, 22, 17, 22, "D"); line(g, 18, 21, 18, 22, "t"); line(g, 19, 21, 22, 23, "s"); line(g, 19, 22, 21, 23, "s"); H(21, 23, 24, "s"); H(21, 24, 25, "s"); continue;
      }
      // in the water scene: cloth to the knee, a light roll at its edge, bare shins
      for (let y = hip + 1; y <= 25; y++) { const x = x0 + Math.round((s * (y - 22)) / 3); H(x, x + 1, y, o.bare ? (y <= 22 ? "D" : y === 23 ? "t" : "s") : y < 25 ? "D" : "k"); }
      if (o.bare) P(x0 + s + 2, 25, "s");
    }
  } else {
    H(12, 16, hip, "D");
    for (const [x0, s] of [[11, step[0]], [15, step[1]]]) {
      for (let y = hip + 1; y <= 25; y++) { const x = x0 + Math.round((s * (y - hip)) / 8); H(x, x + 1, y, y > 23 ? "k" : "D"); }
      H(x0 + s + 2, x0 + s + 2, 25, "k");
    }
  }
  // the back arm, behind the body
  const sl = cape ? "B" : "C", sy = top + 1 + bend;
  const bh = high(p.b || (child ? [10, 21] : [10, 15]));
  arm(child ? 12 : 12, sy, bh, high(p.be), sl);
  // the body
  for (let y = top + bend; y <= hip - 1; y++) H(11, child ? 15 : 17, y, "C");
  if (bend) for (let y = hip - 1; y <= hip; y++) H(11, child ? 15 : 17, y, skirt ? "D" : "C");
  if (cape) {
    const end = child ? 22 - 2 * up : 19;
    for (let y = top + bend; y <= Math.min(23, end + bend); y++) { const w = y - top - bend > 3 ? 1 : 0; H(11 - w, (child ? 15 : 17) + w, y, "B"); }
  }
  // the head
  const dx = p.dx || 0, dy = (p.dy || 0) + bend, hx = 11 + dx, hy = (child ? 11 - up : 1) + dy, w = child ? 6 : 7, rows = 7;
  const hair = cape ? "B" : "K";
  const face = child ? [[1, 4], [1, 5], [1, 5], [1, 5], [1, 5], [1, 5], [2, 4]] : [[2, 5], [2, 6], [2, 6], [2, 6], [2, 6], [2, 6], [2, 5]];
  H(hx + 1, hx + w - 2, hy, hair); H(hx, hx + w - 1, hy + 1, hair);
  for (let r = 2; r < rows; r++) {
    const [a, b] = face[r];
    H(hx + a, hx + b, hy + r, "s");
    if (r < 5 || cape || who === "grandma") H(hx, hx + a - 1, hy + r, hair);
  }
  if (cape) { H(hx + 1, hx + w - 2, hy - 1, "B"); H(hx + 2, hx + w - 2, hy + 1, who === "grandma" ? "x" : "K"); P(hx - 1, hy + 3, "B"); P(hx - 1, hy + 4, "B"); }
  else if (who === "grandma") { H(hx + 2, hx + w - 2, hy + 2, "x"); H(hx + 2, hx + 3, hy + 7, "K"); }
  else if (who === "mother") { for (let r = 5; r <= 8; r++) H(hx, hx + 1, hy + r, "K"); H(hx + 2, hx + 5, hy + 1, "K"); }
  else if (who === "woman") { H(hx - 1, hx + 1, hy + 5, "K"); H(hx - 1, hx, hy + 4, "K"); }
  else if (child) H(hx + 3, hx + w - 1, hy + 1, "K");
  const ex = child ? [hx + 2, hx + 4] : [hx + 3, hx + 5], ey = hy + 3 - (p.eyes === "u" ? 1 : 0);
  for (const x of ex) P(x, ey, p.eyes === "c" ? "b" : "k");
  const mx = child ? hx + 3 : hx + 4, my = hy + 5;
  // one muted pixel inside the face, above the jaw; open: a small dark square
  if (p.mouth === "o") { H(mx, mx + 1, my - 1, "z"); H(mx, mx + 1, my, "z"); }
  else P(mx, my, "m");
  // the front arm and what it holds
  const fh = high(p.f || (child ? [15, 21] : [16, 15]));
  if (!p.noF) arm(child ? 14 : 16, sy, fh, high(p.fe), sl);
  if (p.flat) H(fh[0] - 1, fh[0] + 2, fh[1], "s"); // a flat hand over the eyes
  if (p.cross) { line(g, 12, 20 - up, 15, 22 - up, "q"); line(g, 11, 22 - up, 14, 20 - up, "q"); }
  if (p.finger) { P(fh[0] + 1, fh[1] - 1, "s"); P(fh[0] + 1, fh[1] - 2, "s"); }
  if (p.bi) ITEM[p.bi](g, bh[0], bh[1]);
  // the shears are out of the basket for the snip only: never carried open
  if (o.shears && p.snip) ITEM.shears(g, fh[0], fh[1]);
  if (p.fi) ITEM[p.fi](g, fh[0], fh[1]);
  if (o.pillow) { pbLay(g, PILLOW, p.px || 14, (p.py || 17)); H(fh[0], fh[0] + 1, fh[1], "s"); H(12, 13, fh[1] + 1, "s"); }
  if (o.blanket) { const [x, y] = fh; pbLay(g, DRAPE, x - 4, y); H(x, x + 1, y, "s"); }
  return out(g);
}
const PILLOW = [".nnnnnnn.", "nnnnnnnnn", "nnLLLLLnn", "nnnnnnnnn", ".nnnnnnn."];
const DRAPE = ["rrrrr", "rrrrr", "rIrIr", "rrrrr", "rrrrr", "rIrIr", "rrrr."];

const walkPoses = (extra) => [0, 1, 2, 3].map((i) => ({ legs: i, ...extra }));
// The grandmother's basket arm, and the places of the basket (its handle's top).
const ARM = { b: [8, 13], be: [9, 10] }, ON = [1, 11], LOW = [1, 14];
const GP = {
  w0: { legs: 0, ...ARM, bk: ON }, w1: { legs: 1, ...ARM, bk: ON }, w2: { legs: 2, ...ARM, bk: ON }, w3: { legs: 3, ...ARM, bk: ON },
  stand: { ...ARM, bk: ON },
  pluck: { ...ARM, bk: ON, f: [10, 15], fe: [14, 13], fi: "grape", over: true },
  give: { ...ARM, bk: ON, f: [20, 14], fe: [18, 13], fi: "grape" },
  gone: { ...ARM, bk: ON, f: [20, 14], fe: [18, 13] },
  shade: { ...ARM, bk: ON, f: [21, 2], fe: [22, 8], eyes: "u", flat: true },
  nod: { ...ARM, bk: ON, f: [21, 5], fe: [22, 10], flat: true, dy: 3, eyes: "c" },
  tiltL: { ...ARM, bk: ON, dx: -2, eyes: "u" }, tiltR: { ...ARM, bk: ON, dx: 2, dy: 1, eyes: "u" },
  cut: { ...ARM, bk: ON, f: [15, 12], fe: [15, 14], snip: true },
  cutB: { ...ARM, bk: ON, f: [17, 11], fe: [16, 13], fi: "bunch" },
  bring: { ...ARM, bk: ON, f: [19, 13], fe: [17, 14], fi: "bunch" },
  lay: { ...ARM, bk: ON, f: [9, 13], fe: [15, 12], fi: "bunch", over: true, dy: 1 },
  laid: { ...ARM, bk: ON, f: [9, 13], fe: [15, 12], over: true, dy: 1 },
  finger: { ...ARM, bk: ON, f: [20, 10], fe: [20, 14], finger: true },
  setDown: { bend: 3, b: [7, 14], be: [9, 13], bk: LOW },
  up: { bend: 1, b: [10, 14] },
  free: {},
  freeW0: { legs: 0 }, freeW1: { legs: 1 }, freeW2: { legs: 2 }, freeW3: { legs: 3 },
  // back into the basket behind her, and the bunch out to the man at chest height
  reach: { bend: 3, f: [9, 17], fe: [13, 15] },
  reachB: { bend: 3, f: [9, 15], fe: [13, 14], fi: "bunch" },
  offer: { f: [21, 10], fe: [18, 13], fi: "bunch" },
  offerE: { f: [21, 10], fe: [18, 13] },
  watch: {},
};
const NP = { // the two neighbours
  w0: { legs: 0 }, w1: { legs: 1 }, w2: { legs: 2 }, w3: { legs: 3 },
  stand: {},
  take: { f: [22, 10], fe: [19, 13] }, takeB: { f: [22, 10], fe: [19, 13], fi: "bunch" }, takeH: { f: [22, 10], fe: [19, 13], fi: "half" },
  pass: { f: [16, 14], b: [15, 14], fi: "bunch" }, passH: { f: [16, 14], b: [15, 14], fi: "half" },
  keep: { b: [9, 14], bi: "bunch" }, keepH: { b: [9, 14], bi: "half" },
  pick: { b: [9, 14], bi: "bunch", f: [11, 13], fe: [16, 13] }, pickH: { b: [9, 14], bi: "half", f: [11, 13], fe: [16, 13] },
  eat: { b: [9, 14], bi: "bunch", f: [19, 10], fe: [19, 14], fi: "grape", mouth: "o" }, eatH: { b: [9, 14], bi: "half", f: [19, 10], fe: [19, 14], fi: "grape", mouth: "o" },
  say: { b: [9, 14], bi: "bunch", mouth: "o" }, sayH: { b: [9, 14], bi: "half", mouth: "s" },
  split: { f: [21, 12], fe: [19, 14], b: [13, 13], fi: "half", bi: "half", dy: 1 },
  offer: { b: [9, 14], bi: "half", f: [22, 13], fe: [19, 13], fi: "half" },
  offerE: { b: [9, 14], bi: "half", f: [22, 13], fe: [19, 13] },
  shake: { b: [9, 14], bi: "half", f: [22, 12], fe: [19, 14], mouth: "s" }, shake2: { b: [9, 14], bi: "half", f: [22, 14], fe: [19, 15], mouth: "s" },
  apart: {}, // each looks away from the other, in profile
};
const MP = { // the mother
  w0: { legs: 0 }, w1: { legs: 1 }, w2: { legs: 2 }, w3: { legs: 3 },
  stand: {},
  shoes: { f: [20, 12], fe: [18, 14], fi: "shoes" },
  noL: { f: [20, 12], fe: [18, 14], fi: "shoes", dx: -2 }, noR: { f: [20, 12], fe: [18, 14], fi: "shoes", dx: 2 },
  hand: { f: [22, 20], fe: [19, 15], b: [8, 15], bi: "shoes" },
  fold: { bend: 3, f: [22, 18], fe: [19, 14] },
  arm: { f: [20, 13], fe: [16, 15] },
};
const CP = { // the child
  w0: { legs: 0 }, w1: { legs: 1 }, w2: { legs: 2 }, w3: { legs: 3 },
  stand: {},
  open: { mouth: "o", eyes: "u" },
  chew: {}, chew2: { dy: 1, mouth: "s" },
  beam: { eyes: "c", mouth: "s", f: [19, 19], fe: [17, 21], b: [8, 19], be: [9, 21] },
  nod: { dy: 2, eyes: "c", mouth: "s" },
  reach: { f: [20, 18], fe: [17, 20] },
  dip: { legs: "dip", b: [7, 19] },
  hug: { f: [10, 18], fe: [16, 21], b: [15, 18], be: [9, 21], eyes: "c", cross: true, dy: 1 },
  back: { b: [6, 20] },
  look: { eyes: "u", dy: -1 },
  take: { bend: 2, f: [18, 20], b: [12, 21], px: 13, py: 17 },
};
const idx = (P) => Object.fromEntries(Object.keys(P).map((k, i) => [k, i]));
const G = idx(GP), N = idx(NP), M = idx(MP), K = idx(CP);
const sheet = (who, P, o) => ({ frames: Object.values(P).map((p) => figure(who, p, o)), pal: pal(who) });
// The mother at the water carries the child's shoes from the moment she comes
// until she is gone: in her front hand, or behind her in a storm.
const carried = (extra) => Object.fromEntries(Object.entries(MP).map(([k, p]) => [k, /^(w\d|stand)$/.test(k) ? { ...p, ...extra } : p]));
const SHOES_FRONT = carried({ f: [19, 15], fe: [17, 15], fi: "shoes" }), SHOES_BACK = carried({ b: [8, 15], bi: "shoes" });
// Holding the pillow or the blanket, every pose holds it.
const armed = (P, f, fe) => Object.fromEntries(Object.entries(P).map(([k, p]) => [k, k === "take" || k === "fold" ? p : { ...p, f, fe }]));

// The basket: a hoop handle, grape bunches (level 0 fruit only, 1, 2, 3
// heaped; 4: three bunches, a step lower), two red apples, a yellow pear and
// three blue plums along the rim.
function basketOn(g, x, y, lv, cloth, shine) {
  const [P, H] = pen(g);
  H(x + 4, x + 8, y, "q"); H(x + 2, x + 3, y + 1, "q"); H(x + 9, x + 10, y + 1, "q");
  for (const yy of [2, 3, 4, 5]) { P(x + 1, y + yy, "q"); P(x + 11, y + yy, "q"); }
  const grapes = (bx, by, c, hi) => { pbLay(g, [`.${c}${c}.`, `${c}${c}${c}${c}`, `${c}${hi}${c}${c}`, `.${c}${c}.`], x + bx, y + by); if (shine) P(x + bx + 1, y + by + 1, "n"); };
  if (lv === 3) { grapes(2, 2, "P", "Q"); grapes(5, 1, "G", "H"); grapes(8, 2, "P", "Q"); grapes(4, 3, "P", "Q"); }
  else if (lv === 4) { grapes(1, 3, "P", "Q"); grapes(5, 3, "G", "H"); grapes(8, 3, "P", "Q"); }
  else if (lv === 2) { grapes(2, 3, "P", "Q"); grapes(6, 3, "G", "H"); }
  else if (lv === 1) grapes(3, 3, "P", "Q");
  // the fruit on the rim: apple, plum, pear, plum, apple, plum
  pbLay(g, ["rr", "rr"], x, y + 6); P(x, y + 6, "n");
  pbLay(g, ["uu", "uu"], x + 2, y + 6);
  pbLay(g, [".y", "yy", "yy"], x + 4, y + 5);
  pbLay(g, ["uu", "uu"], x + 6, y + 6);
  pbLay(g, ["rr", "rr"], x + 8, y + 6); P(x + 8, y + 6, "n");
  pbLay(g, ["uu", "uu"], x + 10, y + 6);
  H(x, x + 12, y + 8, "a");
  for (let r = 9; r <= 11; r++) for (let i = r === 11 ? 2 : 1; i <= (r === 11 ? 10 : 11); i++) P(x + i, y + r, (i + r) % 2 ? "j" : "T");
  if (cloth === 1) { // the cloth over it all
    for (let r = 2; r <= 7; r++) H(x + Math.max(0, 4 - r), x + Math.min(12, 8 + r), y + r, r === 7 ? "O" : "I");
    for (const i of [3, 6, 9]) { P(x + i, y + 4, "O"); P(x + i, y + 6, "O"); }
  } else if (cloth === 2) pbLay(g, ["III..", "IOII.", ".IIII", "..OOO"], x, y + 4); // folded back
}
const basketFrames = (lv, cloth, shine) => Object.values(GP).map((p) => {
  const g = grid(AW, AH);
  if (p.bk) {
    basketOn(g, p.bk[0], p.bk[1], lv, cloth, shine);
    if (p.over) { // the hand in the basket lies over it
      const [x, y] = p.f, [, H] = pen(g);
      line(g, p.fe[0], p.fe[1], x, y, "C"); H(x, x + 1, y, "s"); H(x, x + 1, y + 1, "s");
      if (p.fi) ITEM[p.fi](g, x, y);
    }
  }
  return out(g);
});
const groundBasket = (lv, cloth, shine) => { const g = grid(AW, AH); basketOn(g, LOW[0], LOW[1], lv, cloth, shine); return [out(g)]; };
const BASKETS = {};
for (const lv of [0, 1, 2, 3, 4]) for (const cloth of [0, 1, 2]) for (const shine of [0, 1]) {
  BASKETS[`arm${lv}${cloth}${shine}`] = { frames: basketFrames(lv, cloth, shine), pal: pal("grandma") };
  BASKETS[`ground${lv}${cloth}${shine}`] = { frames: groundBasket(lv, cloth, shine), pal: PB_PAL };
}
// Snow on the shoulders (an overlay on the figure's grid, one pixel more each side).
const snowOn = (who, P) => ({ ring: false, pal: PB_PAL, frames: Object.values(P).map((p) => {
  const g = grid(AW + 2, AH + 2), [, H] = pen(g), y = (who === "child" ? 18 : 8) + (p.bend || 0) + 1;
  H(11, 13, y, "n"); H(who === "child" ? 16 : 17, who === "child" ? 17 : 19, y, "n"); H(11, 12, y + 1, "L");
  return out(g);
}) });

// The stork: white, black wing edge, long thin neck, long straight red beak
// (half as long again as its head), long red legs. Frames: 0 standing, 1 its head
// tucked, 2 the beak open (clapping), 3 the head drawn in.
const SW = 19;
const STORK_BODY = (g) => {
  const [P, H] = pen(g);
  H(4, 8, 8, "n"); H(2, 9, 9, "n"); H(1, 9, 10, "n"); H(1, 8, 11, "n"); H(3, 7, 12, "n");
  H(3, 6, 9, "L"); H(0, 5, 10, "k"); H(0, 4, 11, "k"); H(0, 2, 12, "k");
  for (const x of [4, 7]) { for (let y = 13; y <= 16; y++) P(x, y, "R"); H(x, x + 1, 17, "R"); }
};
const storkFrame = (f) => {
  const g = grid(SW, 18), [P, H] = pen(g);
  STORK_BODY(g);
  if (f === 1) { H(7, 10, 6, "n"); H(8, 10, 7, "n"); H(8, 9, 5, "n"); P(9, 6, "k"); line(g, 11, 7, 13, 12, "R"); }
  else if (f === 3) { H(8, 11, 6, "n"); H(8, 10, 7, "n"); H(9, 10, 5, "n"); P(10, 6, "k"); H(12, 17, 7, "R"); }
  else {
    for (let y = 3; y <= 8; y++) H(8, 9, y, "n");
    H(8, 11, 2, "n"); H(8, 11, 3, "n"); P(10, 2, "k");
    if (f === 2) { line(g, 12, 2, 17, 0, "R"); line(g, 12, 3, 17, 6, "R"); } else H(12, 17, 3, "R");
  }
  return out(g);
};
const STORK = [0, 1, 2, 3].map(storkFrame);
const flyFrame = (up) => {
  const g = grid(22, 12), [P, H] = pen(g);
  H(6, 14, 6, "n"); H(7, 13, 7, "n"); H(14, 17, 5, "n"); P(16, 4, "n"); P(17, 4, "k"); H(18, 21, 5, "R"); H(0, 5, 7, "R"); H(3, 5, 6, "n");
  if (up) { H(8, 11, 5, "n"); H(7, 10, 4, "n"); H(6, 9, 3, "n"); H(5, 8, 2, "k"); H(4, 7, 1, "k"); H(3, 5, 0, "k"); }
  else { H(8, 12, 8, "n"); H(7, 10, 9, "n"); H(5, 8, 10, "k"); H(4, 6, 11, "k"); }
  return out(g);
};
const FLY = [flyFrame(true), flyFrame(false)];
const BREATH = [["OOOO.", "OnnnO", ".OOO."]];
const DROPS = [["...X.", "X....", ".....", "ZXZXZ", ".ZXZ."]];
const TALK = [["...q", "..q.", "....", "qqq.", "....", "..q.", "...q"]];
const LEAF = [[".yy.", "yYyy", ".yYa"]];
// A child at a lit window, head and shoulders, looking up; waving (the hand well clear of the head).
const winChild = (f) => {
  const g = grid(16, 13), [P, H] = pen(g);
  H(3, 7, 1, "K"); H(2, 8, 2, "K"); for (let y = 3; y <= 6; y++) { H(2, 2, y, "K"); H(3, 8, y, "s"); } H(4, 7, 7, "s");
  P(5, 2, "k"); P(7, 2, "k"); H(3, 8, 2, "s"); P(5, 2, "k"); P(7, 2, "k"); P(6, 4, "m"); H(2, 8, 8, "C"); H(1, 9, 9, "C"); H(1, 9, 10, "C"); H(1, 9, 11, "C");
  if (f) { const x = f === 1 ? 14 : 15, y = f === 1 ? 3 : 6; line(g, 9, 9, 12, 10, "C"); line(g, 12, 10, x, y + 2, "C"); H(x - 1, x, y, "s"); H(x - 1, x, y + 1, "s"); }
  return out(g);
};
const ART = {
  grandma: sheet("grandma", GP), grandmaRain: sheet("grandma", GP, { cape: true }),
  grandmaCut: sheet("grandma", GP, { shears: true }), grandmaCutRain: sheet("grandma", GP, { cape: true, shears: true }),
  mother: sheet("mother", MP), motherRain: sheet("mother", MP, { cape: true }),
  motherShoes: sheet("mother", SHOES_FRONT), motherShoesRain: sheet("mother", SHOES_FRONT, { cape: true }), motherBackRain: sheet("mother", SHOES_BACK, { cape: true }),
  motherArm: sheet("mother", armed(MP, [20, 13], [16, 15]), { blanket: true }), motherArmRain: sheet("mother", armed(MP, [20, 13], [16, 15]), { blanket: true, cape: true }),
  child: sheet("child", CP), childRain: sheet("child", CP, { cape: true }),
  childBare: sheet("child", CP, { bare: true }), childBareRain: sheet("child", CP, { bare: true, cape: true }),
  childPillow: sheet("child", armed(CP, [20, 20], [17, 21]), { pillow: true }), childPillowRain: sheet("child", armed(CP, [20, 20], [17, 21]), { pillow: true, cape: true }),
  man: sheet("man", NP), manRain: sheet("man", NP, { cape: true }),
  woman: sheet("woman", NP), womanRain: sheet("woman", NP, { cape: true }),
  grandmaSnow: snowOn("grandma", GP), motherSnow: snowOn("mother", MP), childSnow: snowOn("child", CP), manSnow: snowOn("man", NP), womanSnow: snowOn("woman", NP),
  ...BASKETS,
  stork: { frames: STORK, pal: PB_PAL }, storkPale: { frames: STORK, pal: { ...PB_PAL, n: "#dde3ea", k: "#8d96a3", R: "#d59a93", L: "#c9d1da", o: "#a9b4c2" } },
  fly: { frames: FLY, pal: PB_PAL }, flyPale: { frames: FLY, pal: { ...PB_PAL, n: "#dde3ea", k: "#8d96a3", R: "#d59a93" } },
  breath: { frames: BREATH, pal: PB_PAL, ring: false }, drops: { frames: DROPS, pal: PB_PAL, ring: false }, talk: { frames: TALK, pal: PB_PAL, ring: false },
  leaf: { frames: LEAF, pal: PB_PAL }, window: { frames: [0, 1, 2].map(winChild), pal: { ...PB_PAL, K: LOOK.child.K, C: LOOK.child.C } },
};

// ---- what stands on the cards (pure rows)
// A tree, a few leaves only yellow; snow on its crown when it snows.
function treeRows(snow) {
  const g = grid(24, 30), [P, H] = pen(g);
  for (let y = 17; y <= 29; y++) H(11, 13, y, y % 3 ? "U" : "T");
  line(g, 12, 20, 7, 15, "U"); line(g, 12, 19, 17, 14, "U");
  const blob = (cx, cy, r) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + 1) P(cx + x, cy + y, (x * 3 + y * 5 + cx) % 7 ? "F" : "E"); };
  blob(12, 7, 7); blob(6, 12, 5); blob(18, 12, 5); blob(12, 13, 6);
  for (const [x, y] of [[8, 6], [16, 10], [5, 13], [13, 15]]) { P(x, y, "y"); P(x + 1, y, "y"); P(x, y + 1, "y"); }
  if (snow) for (let x = 0; x < 24; x++) for (let y = 0; y < 20; y++) if (g[y][x] !== "." && g[y][x] !== undefined) { P(x, y, "n"); P(x, y + 1, "L"); break; }
  return out(g);
}
// A deep round bowl of twigs, wide enough for the two.
const NEST_ROWS = (snow) => {
  const g = grid(44, 9), [P, H] = pen(g);
  const row = [[2, 41], [0, 43], [1, 42], [1, 41], [3, 40], [5, 38], [8, 35], [12, 31]];
  row.forEach(([a, b], i) => H(a, b, i + 1, i >= 6 ? "a" : i % 2 ? "j" : "q"));
  // twigs lying across each other, and ends sticking out
  row.forEach(([a, b], i) => { for (let x = a + 1 + (i * 3) % 5; x < b; x += 5) { P(x, i + 1, "U"); if (x + 1 < b) P(x + 1, i + 1, i % 2 ? "q" : "j"); } });
  for (const x of [1, 5, 20, 24, 38, 42]) P(x, 0, "q");
  P(0, 4, "j"); P(43, 5, "j"); P(2, 6, "q"); P(41, 7, "j");
  if (snow) { H(1, 6, 0, "n"); H(37, 42, 0, "n"); H(2, 41, 1, "n"); }
  return out(g);
};
const chimneyRows = (h) => {
  const g = grid(24, h), [, H] = pen(g);
  H(0, 23, 0, "x"); H(0, 23, 1, "x");
  for (let y = 2; y < h; y++) { H(1, 22, y, "M"); if (y % 3 === 1) H(1, 22, y, "N"); }
  return out(g);
};
const TREES = [treeRows(false), treeRows(true)], NESTS = [NEST_ROWS(false), NEST_ROWS(true)], CHIMNEY = [chimneyRows(10), chimneyRows(7)];
const vineRows = (cut) => {
  const g = grid(22, 30), [P, H, V] = pen(g);
  V(3, 2, 29, "q"); V(19, 2, 29, "q");
  for (const y of [4, 12, 22]) H(1, 21, y, "T");
  line(g, 3, 29, 9, 5, "a"); line(g, 9, 5, 20, 4, "a");
  for (const [x, y] of [[4, 2], [9, 1], [14, 2], [18, 3], [7, 6], [16, 7], [12, 5]]) pbLay(g, [".EE.", "EFEE", ".EF."], x, y);
  // three bunches, left to right; `cut` of them are gone
  [[0, 15], [7, 15], [14, 15]].forEach(([x, y], i) => { if (i >= cut) { V(x + 2, 5, y, "F"); pbLay(g, BUNCH, x, y + 1); } });
  return out(g);
};
const VINES = [0, 1, 2, 3].map(vineRows);
const gateRows = () => {
  const g = grid(17, 31), [P, H, V] = pen(g);
  H(3, 13, 0, "a"); H(1, 15, 1, "q"); H(0, 16, 2, "q"); H(1, 15, 3, "j");
  for (const x of [1, 14]) for (let y = 4; y <= 30; y++) { P(x, y, "j"); P(x + 1, y, "q"); }
  H(3, 13, 5, "T");
  // the wicket, swung open against the far post
  V(12, 13, 29, "T"); V(13, 13, 29, "j"); H(11, 13, 16, "q"); H(11, 13, 26, "q");
  return out(g);
};
const GATE = gateRows();
const STILL = (rows, p = PB_PAL, scale = 2) => ({ frames: [rows], pal: p, scale });
Object.assign(ART, {
  gate: STILL(GATE), vine: { frames: VINES, pal: PB_PAL }, tree: { frames: TREES, pal: PB_PAL }, nest: { frames: NESTS, pal: PB_PAL },
  chimney: STILL(CHIMNEY[0]), chimneyLow: STILL(CHIMNEY[1]),
});
const sprites = lazyArt(ART);

// ---- the day (pure)
const wet = (ctx) => ctx.family === "rain" || ctx.family === "storm" || ctx.family === "exceptional";
const storm = (ctx) => ctx.family === "storm" || ctx.family === "exceptional";
const LISTS = [["nest"], ["pick"], ["carry", "share"], ["share", "river"], ["porch"], ["nest"]]; // by cell(ctx)
const LEAVES = [0, 1, 2, 4, 5, 6];
const sceneOf = (ctx) => LISTS[cell(ctx)];
// turn: the sequences this part of the day has had; shares: the sharings the date has had.
function planOf(ctx, turn = 0, shares = 0) {
  const c = cell(ctx), list = LISTS[c], t = ctx.temperature, wind = windOf(ctx);
  const scene = c === 2 ? list[turn ? 1 : 0] : list[turn % list.length];
  return {
    scene, cell: c,
    wet: wet(ctx), storm: storm(ctx), snow: ctx.family === "snow", fog: ctx.family === "fog",
    clear: ctx.family === "clear", windy: wind === 2,
    cold: Number.isFinite(t) ? t < 10 : ["freezing", "cold"].includes(ctx.band),
    hot: Number.isFinite(t) ? t >= 25 : ctx.band === "hot",
    storks: c <= 3 || wet(ctx), // on the nest: until the afternoon; from dusk only in rain and storm
    flying: !wet(ctx),
    leaves: LEAVES[c], fall: wind === 2 ? 2 : 1,
    basket: [3, 4, 2, 1][Math.min(shares, 3)], // heaped, then a step emptier, never empty
    walk: c === 0 || c === 5 ? "pillow" : c === 1 || (c === 2 && !turn) ? "notyet" : c === 4 ? "sharedusk" : "share",
  };
}
// The stage a card w px wide gives: "wide" from 240 px, "narrow" from 160, else none.
const formOf = (w) => (w >= 240 ? "wide" : w >= 160 ? "narrow" : null);
// Where the sharing stands (x of each one's centre, px from the card's left).
const GIVE = 31, MEET = 36, BACK = 14; // BACK: the child makes room for the basket
function spotsOf(w, form, storm) {
  if (form === "narrow") { const man = w - 30; return { man, grandma: man - MEET, child: man - MEET - GIVE }; }
  const child = storm ? 90 : w - 50 - 40 - MEET - GIVE, man = child + GIVE + MEET;
  return { mother: child - BACK - 28, child, grandma: child + GIVE, man, woman: man + 40 };
}

// ---- the decorations
const H_STAGE = 100, SINK = 8, GROUND = H_STAGE - SINK;
const put = (sp, f, x, y, attrs) => frameHtml(sp, f, x, y, { attrs });
const foot = (sp, f, x, attrs, up = 0) => put(sp, f, x, GROUND - sp.h + 2 - up, attrs);
const rect = (x, y, w, h, bg, o = "", attrs = "") => `<i ${attrs} style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${bg};${o}"></i>`;
const EDGE = "box-sizing:border-box;border:2px solid #4b3526";
// A house front: a see-through wall, a door (open: dark inside), a window.
function houseHtml(x, w, v, post = 10) {
  const roofY = GROUND - 72;
  let h = rect(x, roofY + 8, 52, 64, "rgba(232,214,176,.4)", EDGE);
  h += rect(x - 2, roofY, w, 9, "rgba(150,80,56,.6)", EDGE, 'data-pb="roof"');
  h += rect(x + w - post, roofY + 8, 5, 64, "rgba(140,106,66,.4)", EDGE, 'data-pb="post"'); // see-through: words behind it stay
  h += rect(x + 6, GROUND - 54, 22, 54, v.open ? "#2b1e16" : "#8c6a42", EDGE, `data-pb="door" data-open="${v.open ? 1 : 0}"`);
  if (!v.open) h += rect(x + 22, GROUND - 28, 3, 3, "#e6b422");
  h += rect(x + 33, GROUND - 50, 15, 17, v.lit ? "#ffd766" : "#5a6f8f", EDGE + (v.lit ? ";box-shadow:0 0 10px 3px rgba(255,205,90,.7)" : ""), `data-pb="window" data-lit="${v.lit ? 1 : 0}"`);
  return h;
}
function drawStage(box) {
  const S = sprites(), v = box.data.v, snow = box.data.snow, w = box.w;
  let h = "";
  if (v.set === "gate") h += foot(S.gate, 0, 0, 'data-pb="gate"');
  if (v.set === "door") h += houseHtml(2, v.roof, v);
  if (v.set === "vine") h += foot(S.vine, v.cut, v.x, `data-pb="vine" data-cut="${v.cut}"`);
  if (v.set === "porch") {
    h += houseHtml(2, 54, v, 5); // narrow: the post stays left of the writing
    const bx = v.bed, by = GROUND - 14;
    h += rect(bx, by, 40, 7, "#b4553c", EDGE, 'data-pb="bed"') + rect(bx + 2, by + 6, 4, 8, "#5f4428") + rect(bx + 34, by + 6, 4, 8, "#5f4428");
    if (v.blanket) h += rect(bx, by - 5, 22, 8, "#d8432f", EDGE, 'data-pb="blanket"');
    if (v.pillow) h += rect(bx + 22, by - 8, 18, 10, "#fff", "box-sizing:border-box;border:2px solid #7d8796;border-radius:4px", 'data-pb="pillow"');
  }
  if (v.set === "river") {
    h += rect(v.x, GROUND - 7, v.len, 10, "#6fb6e0", "border-radius:6px;box-sizing:border-box;border:2px solid #2f6f9e", 'data-pb="water"');
    for (let x = v.x + 10; x < v.x + v.len - 14; x += 22) h += rect(x, GROUND - 4 + ((x / 22) & 1) * 2, 10, 2, "#e4f4fc");
  }
  if (snow && (v.set === "door" || v.set === "porch")) h += rect(2, GROUND - 75, 60, 4, "#fff", "border-radius:3px;border-bottom:1px solid #9fb2c8");
  box.el.innerHTML = h;
}
function stageOnCard(run, card, snow, v) {
  const W = run.pb;
  if (W.stage && !W.stage.dead && W.stage.data.el === card.el) return W.stage;
  W.stage = run.decorate({
    id: "pb-stage", zone: "top", h: H_STAGE, inset: 0, sink: SINK,
    data: { el: card.el, snow, v },
    pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
    draw: drawStage, grow: (box) => fadeIn(box, 500), leave: fadeOut,
  });
  return W.stage;
}
const setStage = (d, o) => { if (d && !d.dead) { d.data.v = { ...d.data.v, ...o }; DECOR.redraw(d); } };
const toStage = (run, d, v) => (d && !d.dead ? fadeFrame(run, d, v, 700, "v") : null);

// The chimney with its nest (at night on the house with the lit window), and the tree.
// The two stand back to back; the third comes down on the card beside the chimney, on the side of the nearer
// screen edge (side: 1 right, -1 left) and leaves that way, crossing nobody.
const NW = 128, NH = 104, NG = NH - 4, THIRD = 90, SECOND = 46;
function drawNest(box) {
  const S = sprites(), o = box.data, house = o.house;
  o.side = box.x + NW / 2 > innerWidth / 2 ? 1 : -1;
  const px0 = o.side > 0 ? 2 : 38, hx = px0 + 10, cx = px0 + 18; // the pair, the house and the chimney under it
  let h = "", top;
  if (house) {
    h += rect(hx + 4, NG - 30, 56, 30, "rgba(232,214,176,.5)", EDGE, 'data-pb="house"');
    h += rect(hx, NG - 38, 64, 9, "rgba(150,80,56,.75)", EDGE);
    h += rect(hx + 8, NG - 30, 40, 29, "#ffd766", EDGE, 'data-pb="lit"');
    h += put(S.window, o.wave, hx + 10, NG - 29, `data-pb="atwindow" data-wave="${o.wave}"`);
    h += put(S.chimneyLow, 0, cx, NG - 38 - S.chimneyLow.h + 2);
    top = NG - 38 - S.chimneyLow.h + 4;
  } else {
    h += put(S.chimney, 0, cx, NG - S.chimney.h + 2);
    top = NG - S.chimney.h + 4;
  }
  const ny = top - S.nest.h + 4;
  h += put(S.nest, o.snow ? 1 : 0, px0 - 2, ny, `data-pb="nest" data-snow="${o.snow ? 1 : 0}"`);
  if (o.storks) {
    const sp = o.fog ? S.storkPale : S.stork, y = ny - sp.h + 8;
    h += frameHtml(sp, o.wet ? 3 : 0, px0, y, { attrs: 'data-pb="stork"', flip: true });
    h += put(sp, o.wet ? 3 : o.tuck ? 1 : 0, px0 + SECOND, y, `data-pb="stork" data-tuck="${o.tuck ? 1 : 0}"`);
  }
  box.el.innerHTML = h;
}
// Lying places of the yellow leaves under the tree.
const LIE = [4, 34, 14, 26, 0, 40];
const TW = 52, TH = 66, TG = TH - 4;
function drawTree(box) {
  const S = sprites(), o = box.data;
  let h = put(S.tree, o.snow ? 1 : 0, 0, TG - S.tree.h + 2, `data-pb="tree" data-snow="${o.snow ? 1 : 0}"`);
  for (let i = 0; i < Math.min(6, o.leaves + o.fallen); i++) h += put(S.leaf, 0, LIE[i], TG - S.leaf.h + 4, 'data-pb="lying"');
  box.el.innerHTML = h;
}
// The nest on its card and the tree at a card's end; made once a window.
function yardOn(run, P, card, fam) {
  const W = run.pb;
  if (!W.nest || W.nest.dead) {
    const narrow = card.width < NW + TW + 8;
    const data = { el: card.el, storks: P.storks, wet: P.wet, fog: P.fog, snow: P.snow, house: P.cell === 5, tuck: P.cell === 0, wave: 0 };
    W.nest = run.decorate({
      id: "pb-yard", zone: "top-left", w: NW, h: NH, inset: 6, sink: 4, data,
      pick: (cs, d) => cs.filter((c) => c.el === d.data.el), draw: drawNest, grow: (box) => fadeIn(box, 600), leave: fadeOut,
    });
    const tc = narrow ? fam : card;
    W.tree = run.decorate({
      id: "pb-tree", zone: "top-right", w: TW, h: TH, inset: 4, sink: 4, data: { el: tc.el, leaves: P.leaves, fallen: 0, snow: P.snow },
      pick: (cs, d) => cs.filter((c) => c.el === d.data.el), draw: drawTree, grow: (box) => fadeIn(box, 600), leave: fadeOut,
    });
  }
  return W;
}
const setBox = (d, o) => { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } };

// ---- the cards
function cardsOf(run) {
  const all = DECOR.forPass(run.owner), W = run.pb;
  const rows = new Set(all.map((c) => Math.round(c.top / 12))).size;
  const has = (el) => all.find((c) => c.el === el);
  let fam = W.fam && has(W.fam);
  if (!fam && rows > 1) {
    const wide = all.filter((c) => c.width >= 240), some = wide.length ? wide : all.filter((c) => c.width >= 160);
    const need = wide.length ? 240 : 160;
    fam = (some.length && (pickCard(some, need, { room: 76, rnd: () => 0 }) || byTop(some)[0])) || null;
  }
  if (!fam) return null;
  W.fam = fam.el;
  let nest = W.yard && has(W.yard);
  if (!nest) {
    const rest = all.filter((c) => c.el !== fam.el && c.width >= NW + 8);
    nest = (rest.length && (pickCard(rest, 130, { room: 96, rnd: () => 0 }) || pickCard(rest, NW + 8, { room: 60, rnd: () => 0 }) || byTop(rest)[0])) || fam;
  }
  W.yard = nest.el;
  return { fam, nest };
}
const yOf = (c) => c.top - (c.cap ? 2 : 0);

// ---- the figures
const HERO = { name: "grandmother" };
const NAMES = { grandma: HERO.name, mother: "mother", child: "child", man: "old-man", woman: "young-woman" };
function person(X, kind, sp = kind, o = {}) {
  const { C, S, P, run, look } = X, child = kind === "child";
  const name = sp + (P.wet ? "Rain" : "");
  const a = C.actor(S[name], NAMES[kind], {
    speed: X.speed, cycle: child ? 400 : 520,
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: null, glow: o.glow || 80, sweat: false, strips: { snow: S[`${kind}Snow`] } });
    },
  });
  a.kind = kind;
  a.el.dataset.pbKind = kind;
  a.el.style.opacity = "0";
  if (P.hot) follow(run, a.el, breather(run, [6, child ? 36 : 12], { every: 1500, fx: sweat }), 150);
  if (P.cold) breathes(X, a);
  return a;
}
// A breath in the cold, from beside the mouth to where the face looks; a walker's travels ahead.
function breathes(X, a) {
  let next = Math.random() * 500, last = null;
  follow(X.run, a.el, (pos) => {
    const now = performance.now(), was = last;
    last = { x: pos.x, now };
    if (now < next || !shown(a.el)) return;
    next = now + 1500;
    const pace = was && now > was.now ? Math.min(60, (Math.abs(pos.x - was.x) / (now - was.now)) * 1100) : 0;
    rise(X.run, X.run.stage, X.S.breath, pos.x + pos.d * 15, pos.top + (a.kind === "child" ? 40 : 18), { dx: pos.d * (10 + pace), up: 5, ms: 1100, clear: true });
  }, 200);
}
const pose = (X, a, f, d = a.d) => X.C.pose(a, f, d);
const STAND = { grandma: G.stand, mother: M.stand, child: K.stand, man: N.stand, woman: N.stand };
const fade = (X, a, to, ms = 500) => {
  const from = +a.el.style.opacity;
  return X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms).then((ok) => { if (ok) a.el.style.opacity = String(to); return ok; });
};
// Put a figure somewhere, facing d, in frame f.
const at = (X, a, x, d, f = STAND[a.kind]) => { X.C.place(a, x, X.y, d); pose(X, a, f, d); };
// Walk to x, then stand in frame f facing fd. The walk cycle is the sheet's first four frames.
async function walk(X, a, x, f = STAND[a.kind], speed = a.speed) {
  const d = Math.sign(x - a.x) || a.d;
  if (!(await X.C.walk(a, X.leg, x, speed))) return false;
  pose(X, a, f, d);
  return true;
}
// In from the card's end (or off to it): fading only while walking.
const comeIn = (X, a, x, f, speed) => Promise.all([walk(X, a, x, f, speed), fade(X, a, 1, 500)]).then((r) => r.every(Boolean));
async function goOff(X, a, x, speed = a.speed) {
  const ms = (Math.abs(x - a.x) / speed) * 1000;
  const r = await Promise.all([X.C.walk(a, X.leg, x, speed), X.C.wait(Math.max(0, ms - 550)).then((ok) => ok && fade(X, a, 0, 500))]);
  return r.every(Boolean);
}
// Through the gate or the door: what is left of the line (screen px) is not seen.
const clipAt = (a, line, x) => `inset(-60px -60px -60px ${Math.max(0, Math.min(a.w + 60, Math.round(line - (x - a.w / 2))))}px)`;
async function throughLine(X, a, x, line, f, speed = a.speed) {
  const x0 = a.x, ms = (Math.abs(x - x0) / speed) * 1000;
  X.run.fx(a.el.sq, Array.from({ length: 13 }, (_, i) => ({ clipPath: clipAt(a, line, x0 + ((x - x0) * i) / 12) })), { duration: ms });
  a.el.sq.style.clipPath = clipAt(a, line, x);
  const ok = await walk(X, a, x, f, speed);
  if (ok && (x - a.w / 2 > line)) a.el.sq.style.clipPath = "";
  return ok;
}
const mark = (X, a) => { const el = X.run.wear(a.el, X.S.talk, 40, 6, "talk"); return el; };
const unmark = (el) => el && el.remove();
const say = async (X, a, ms = 1300) => { const m = mark(X, a); const ok = await X.C.wait(ms); unmark(m); return ok; };

// The basket on her arm: a level, a cloth (0 none, 1 over it, 2 folded back), the shine of a clear day.
const bkey = (X, lv, cloth) => `${lv}${cloth}${X.P.clear ? 1 : 0}`;
function basket(X, a, lv, cloth = X.P.wet ? 1 : 0) {
  const old = a.basket;
  a.level = lv;
  a.cloth = cloth;
  a.basket = lv == null ? null : X.C.wear(a, X.S[`arm${bkey(X, lv, cloth)}`], "basket");
  if (old) old.remove();
  a.strips = a.el.querySelectorAll("img.st:not([data-sf-leaving])");
  if (a.basket) a.basket.style.transform = a.strips[0].style.transform;
}
const cloth = (X, a, v) => { if (X.P.wet && a.basket) basket(X, a, a.level, v); };
// Down by her hand onto the card, and up again.
async function setDown(X, a) {
  pose(X, a, G.setDown);
  if (!(await X.C.wait(700))) return null;
  const b = X.C.actor(X.S[`ground${bkey(X, a.level, a.cloth)}`], "basket");
  X.C.place(b, a.x, X.y, a.d);
  X.C.pose(b, 0, a.d);
  b.lv = a.level;
  basket(X, a, null);
  pose(X, a, G.setDown);
  if (!(await X.C.wait(250))) return null;
  pose(X, a, G.up);
  if (!(await X.C.wait(250))) return null;
  pose(X, a, G.free);
  return b;
}
async function takeUp(X, a, b) {
  pose(X, a, G.setDown, b.d);
  if (!(await X.C.wait(500))) return false;
  basket(X, a, b.lv);
  pose(X, a, G.setDown);
  if (!(await X.C.wait(450))) return false;
  b.el.remove(); // only when the one on her arm is fully there
  pose(X, a, G.stand);
  return X.C.wait(250);
}
// A yellow leaf from the tree: down to the card, where it lies.
async function leafFalls(X) {
  const W = X.run.pb, d = W.tree;
  const box = d && !d.dead ? firstBox(d) : null;
  if (!box) return true;
  const n = Math.min(5, d.data.leaves + d.data.fallen), drift = X.P.windy ? 30 : 0;
  const drops = [];
  for (let i = 0; i < X.P.fall; i++) {
    const a = X.C.actor(X.S.leaf, "leaf"), k = Math.min(5, n + i);
    const x0 = box.x + 14 + i * 16, y0 = box.y + TG - 40, x1 = box.x + LIE[k] + a.w / 2 + (X.P.windy ? 6 : 0), y1 = box.y + TG + 2;
    X.C.place(a, x0, y0, 1);
    const kf = Array.from({ length: 9 }, (_, j) => { const u = j / 8; return { ...X.C.at(a, x0 + (x1 - x0) * u + Math.sin(u * 7) * 6 + drift * u * (1 - u) * 2, y0 + (y1 - y0) * u) }; });
    drops.push(X.C.move(a.el, kf, X.P.windy ? 1900 : 2800).then((ok) => { if (ok) { setBox(d, { fallen: d.data.fallen + 1 }); a.el.remove(); } return ok; }));
  }
  return (await Promise.all(drops)).every(Boolean);
}
// A third stork comes down beside the two, claps its beak and flies on.
async function thirdStork(X) {
  const W = X.run.pb, box = W.nest && firstBox(W.nest);
  if (!box || !X.P.flying || !X.P.storks) return true;
  const { C, S, run } = X, f = C.actor(X.P.fog ? S.flyPale : S.fly, "stork-flying"), s = C.actor(X.P.fog ? S.storkPale : S.stork, "stork");
  const side = W.nest.data.side || 1, edge = side > 0 ? innerWidth + 30 : -40;
  const x = box.x + (side > 0 ? THIRD : 0) + S.stork.w / 2, y = box.y + NG;
  const flap = () => run.loop(f.el.querySelector("img.st"), f.w, 420, 2);
  s.el.style.opacity = "0";
  C.place(s, x, y + 2, side);
  C.place(f, edge, y - 50, -side);
  C.pose(f, 0, -side);
  let an = flap();
  if (!(await C.move(f.el, [C.at(f, edge, y - 50), C.at(f, x, y - 12)], 2000, "ease-out"))) return false;
  an.cancel();
  s.el.style.opacity = "1";
  f.el.style.opacity = "0";
  for (let i = 0; i < 4; i++) { C.pose(s, i % 2 ? 0 : 2, side); if (!(await C.wait(260))) return false; }
  C.pose(s, 0, side);
  if (!(await C.wait(300))) return false;
  s.el.style.opacity = "0";
  C.place(f, x, y - 12, side);
  C.pose(f, 0, side);
  f.el.style.opacity = "1";
  an = flap();
  return C.move(f.el, [C.at(f, x, y - 12), C.at(f, edge, y - 90)], 2200, "ease-in").then((ok) => { f.el.remove(); s.el.remove(); return ok; });
}
// n storks across the upper part of the screen, in a slanting line.
async function flight(X, n) {
  if (!X.P.flying) return true;
  const { C, S, run } = X, y = KEEP.y + 22, all = [];
  for (let i = 0; i < n; i++) {
    const a = C.actor(X.P.fog ? S.flyPale : S.fly, "stork-flying");
    const dx = i * 46, dy = i * 6;
    C.place(a, -30 - dx, y + dy + 8, 1);
    C.pose(a, i % 2, 1);
    run.loop(a.el.querySelector("img.st"), a.w, 520, 2);
    all.push(C.move(a.el, [C.at(a, -30 - dx, y + dy + 8), C.at(a, innerWidth + 30 + (n - 1) * 46 - dx, y + dy)], 7000).then((ok) => { a.el.remove(); return ok; }));
  }
  return (await Promise.all(all)).every(Boolean);
}

// ---- the scenes (x: from the card's left)
async function nest(X) {
  const { C } = X, W = X.run.pb, d = W.nest;
  setBox(d, { house: X.P.cell === 5, storks: X.P.storks, tuck: X.P.cell === 0, wave: 0 });
  await $(C.wait(1500));
  if (X.P.cell === 5) {
    for (let i = 0; i < 2; i++) {
      for (const f of [1, 2, 1, 2, 1]) { setBox(d, { wave: f }); await $(C.wait(420)); }
      setBox(d, { wave: 0 });
      await $(C.wait(2200));
    }
    return;
  }
  await $(leafFalls(X));
  await $(C.wait(6500));
}
async function pick(X) {
  const { C } = X, form = X.form, w = X.card.width;
  const vx = w - 50; // the vine at the card's right end; her hand reaches its bunches
  const stage = X.stage;
  toStage(X.run, stage, { set: "vine", x: vx, cut: 0 });
  const g = person(X, "grandma", "grandmaCut"), c = person(X, "child");
  const spot = (i) => X.card.l + vx - 13 + i * 14;
  const door = X.card.l + 12; // the card's end: both come and go there
  at(X, g, door, 1);
  at(X, c, door, 1);
  basket(X, g, 0, 0);
  if (X.P.wet) basket(X, g, 0);
  const pace = Math.max(40, (spot(0) - door) / 4);
  await $(Promise.all([comeIn(X, g, spot(0), G.stand, pace), C.wait(1200).then((ok) => ok && comeIn(X, c, spot(0) - 40, K.stand, pace))]).then((r) => r.every(Boolean)));
  for (let i = 0; i < 3; i++) {
    if (i) await $(Promise.all([walk(X, g, spot(i), G.stand, 20), walk(X, c, spot(i) - 40, K.stand, 20)]).then((r) => r.every(Boolean)));
    pose(X, g, G.cut, 1);
    await $(C.wait(800));
    setStage(stage, { cut: i + 1 });
    pose(X, g, G.cutB, 1);
    await $(C.wait(400));
    pose(X, g, G.bring, 1);
    await $(C.wait(300));
    cloth(X, g, 2);
    pose(X, g, G.lay, 1);
    await $(C.wait(500));
    basket(X, g, i + 1);
    pose(X, g, G.laid, 1);
    await $(C.wait(300));
    pose(X, g, G.stand, 1);
    cloth(X, g, 1);
    await $(C.wait(250));
  }
  pose(X, c, K.reach, 1);
  await $(C.wait(900));
  pose(X, g, G.finger, -1); // she turns: the basket goes to her far side, a finger lifted
  await $(C.wait(1600));
  pose(X, c, K.stand, 1);
  await $(C.wait(700));
  pose(X, g, G.stand, -1);
  await $(Promise.all([goOff(X, c, door), goOff(X, g, door)]).then((r) => r.every(Boolean)));
  toStage(X.run, stage, { set: "none" });
}
async function carry(X) {
  const { C } = X, w = X.card.width, l = X.card.l, line = l + 20;
  toStage(X.run, X.stage, { set: "gate" });
  const g = person(X, "grandma"), m = X.form === "wide" ? person(X, "mother") : null, c = person(X, "child");
  const file = [g, m, c].filter(Boolean), offs = m ? [0, 48, 82] : [0, 44], r = l + w - 14;
  file.forEach((a) => at(X, a, r, -1)); // one after another from the card's end
  basket(X, g, 3);
  const speed = Math.max(34, Math.min(110, (r - line) / 6));
  await $(Promise.all(file.map((a, i) => C.wait((offs[i] / speed) * 1000).then((ok) => ok && Promise.all([throughLine(X, a, line - 34, line, STAND[a.kind], speed), fade(X, a, 1, 500)]).then((res) => res.every(Boolean))))).then((res) => res.every(Boolean)));
  for (const a of file) a.el.style.opacity = "0";
  await $(C.wait(500));
}
async function share(X) {
  const { C, P } = X, l = X.card.l, w = X.card.width, wide = X.form === "wide";
  const s = spotsOf(w, X.form, P.storm), line = P.storm ? l + 19 : l + 20;
  const roof = (wide ? s.woman : s.man) + 22;
  toStage(X.run, X.stage, P.storm ? { set: "door", open: 1, lit: 0, roof: Math.min(w - 2, roof) } : { set: "gate" });
  const g = person(X, "grandma"), c = person(X, "child"), m = wide ? person(X, "mother") : null;
  const man = person(X, "man"), woman = wide ? person(X, "woman") : null;
  const r = l + w - 14, hurry = P.storm ? 1.5 : 1;
  basket(X, g, P.basket);
  // the neighbours from the card's end, the three from the gate
  if (woman) {
    at(X, woman, r, -1);
    at(X, man, r, -1);
  } else at(X, man, r, -1);
  const inward = (a, x, f) => Promise.all([walk(X, a, x, f, Math.max(a.speed, Math.abs(a.x - x) / 4) * hurry), fade(X, a, 1)]).then((res) => res.every(Boolean));
  const arrive = [inward(man, l + s.man, N.stand)];
  if (woman) arrive.push(C.wait(900).then((ok) => ok && inward(woman, l + s.woman, N.stand)));
  const out = (a, x, f, wait) => C.wait(wait).then(async (ok) => {
    if (!ok) return false;
    at(X, a, line - 34, 1);
    a.el.sq.style.clipPath = clipAt(a, line, a.x);
    a.el.style.opacity = "1";
    return throughLine(X, a, x, line, f, Math.max(a.speed, (x - a.x) / 4.5) * hurry);
  });
  arrive.push(out(g, l + s.grandma, G.stand, 100), out(c, l + s.child, K.stand, 900));
  if (m) arrive.push(out(m, l + s.mother, M.stand, 1700));
  await $(Promise.all(arrive).then((res) => res.every(Boolean)));
  for (const a of [g, c, m].filter(Boolean)) a.el.sq.style.clipPath = "";
  if (woman) { pose(X, man, N.apart, -1); pose(X, woman, N.apart, 1); } // the two stand apart, backs half turned
  // 2: the first grape
  pose(X, g, G.stand, -1);
  await $(C.wait(600));
  cloth(X, g, 2);
  pose(X, g, G.pluck, -1);
  await $(C.wait(800));
  pose(X, g, G.give, -1);
  pose(X, c, K.open, 1);
  await $(say(X, g, 1600));
  pose(X, g, G.gone, -1);
  for (let i = 0; i < 2; i++) { pose(X, c, K.chew2, 1); await $(C.wait(300)); pose(X, c, K.chew, 1); await $(C.wait(300)); }
  pose(X, g, G.stand, -1);
  cloth(X, g, 1);
  pose(X, c, K.beam, 1);
  await $(C.move(c.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-5px)" }, { transform: "translateY(0px)" }, { transform: "translateY(-5px)" }, { transform: "translateY(0px)" }], 900));
  await $(C.wait(300));
  pose(X, c, K.stand, 1);
  await $(walk(X, c, l + s.child - BACK, K.stand, 24));
  pose(X, c, K.stand, 1);
  if (P.clear) {
    for (const [f, ms] of [[G.shade, 1300], [G.nod, 320], [G.shade, 320], [G.nod, 320], [G.shade, 500]]) { pose(X, g, f, -1); await $(C.wait(ms)); }
    pose(X, g, G.stand, -1);
  } else if (P.wet) {
    for (const f of [G.tiltL, G.tiltR, G.tiltL, G.tiltR]) { pose(X, g, f, -1); await $(C.wait(550)); }
    pose(X, g, G.stand, -1);
  }
  // 3: the basket down, a bunch to the old man
  pose(X, g, G.stand, 1); // turned to him: the basket goes down behind her, nothing between them
  await $(C.wait(250));
  const b = await $(setDown(X, g));
  g.el.style.zIndex = "1"; // her hand and the bunch lie over the basket
  pose(X, man, N.stand, -1);
  await $(C.wait(300));
  pose(X, g, G.free, 1);
  if (P.wet) C.swap(b, X.S[`ground${bkey(X, b.lv, 2)}`]);
  await $(C.wait(300));
  pose(X, g, G.reach, 1);
  await $(C.wait(450));
  pose(X, g, G.reachB, 1);
  await $(C.wait(450));
  pose(X, g, G.offer, 1);
  pose(X, man, N.take, -1);
  await $(C.wait(1000));
  pose(X, man, N.takeB, -1);
  pose(X, g, G.offerE, 1);
  await $(C.wait(400));
  pose(X, g, G.free, 1);
  if (P.wet) C.swap(b, X.S[`ground${bkey(X, b.lv, 1)}`]);
  pose(X, man, N.pass, -1);
  await $(C.wait(450));
  pose(X, man, N.keep, -1);
  await $(C.wait(350));
  pose(X, man, N.pick, -1);
  await $(C.wait(550));
  pose(X, man, N.eat, -1);
  await $(say(X, man, 1200));
  pose(X, man, N.say, -1);
  await $(C.wait(350));
  pose(X, man, N.keep, -1);
  await $(C.wait(400));
  // 4: the peace between the two
  if (woman) {
    pose(X, man, N.keep, 1);
    await $(C.wait(700));
    pose(X, woman, N.stand, -1);
    await $(C.wait(600));
    await $(walk(X, woman, man.x + MEET, N.stand, 16));
    pose(X, woman, N.stand, -1);
    pose(X, man, N.split, 1);
    await $(C.wait(900));
    pose(X, man, N.offer, 1);
    pose(X, woman, N.take, -1);
    await $(C.wait(900));
    pose(X, woman, N.takeH, -1);
    pose(X, man, N.offerE, 1);
    await $(C.wait(450));
    pose(X, man, N.keepH, 1);
    pose(X, woman, N.passH, -1);
    await $(C.wait(450));
    pose(X, woman, N.pickH, -1);
    await $(C.wait(500));
    pose(X, woman, N.eatH, -1);
    await $(C.wait(900));
    pose(X, woman, N.keepH, -1);
    await $(C.wait(300));
    X.run.stage.dataset.pbShake = "1";
    for (let i = 0; i < 6; i++) { pose(X, man, i % 2 ? N.shake2 : N.shake, 1); pose(X, woman, i % 2 ? N.shake2 : N.shake, -1); await $(C.wait(330)); }
    pose(X, man, N.sayH, 1);
    pose(X, woman, N.sayH, -1);
  }
  // 5: a third stork and a leaf
  await $(Promise.all([thirdStork(X), leafFalls(X), C.wait(800)]).then((res) => res.every(Boolean)));
  delete X.run.stage.dataset.pbShake;
  // home: the basket up again, the three in at the gate, the neighbours to the card's end
  pose(X, g, G.free, 1);
  await $(takeUp(X, g, b));
  g.el.style.zIndex = "";
  const speed = Math.max(40, Math.min(110, (s.grandma - 20) / 4.5));
  const leave = [goOff(X, man, r + 10, speed)];
  if (woman) leave.push(goOff(X, woman, r + 24, speed));
  for (const a of [m, c, g].filter(Boolean)) leave.push(throughLine(X, a, line - 34, line, STAND[a.kind], speed));
  await $(Promise.all(leave).then((res) => res.every(Boolean)));
  for (const a of [g, c, m].filter(Boolean)) a.el.style.opacity = "0";
  if (P.storm) toStage(X.run, X.stage, { set: "none" });
}
async function river(X) {
  const { C, P, S, run } = X, l = X.card.l, w = X.card.width;
  const cx = l + Math.min(w - 70, Math.max(80, Math.round(w * 0.55)));
  toStage(X.run, X.stage, { set: "river", x: cx - l + 7, len: Math.min(110, l + w - cx - 12) });
  await $(C.wait(800)); // the gate is gone before anybody comes
  const m = person(X, "mother", P.storm ? "motherBack" : "motherShoes"), c = person(X, "child", "childBare");
  const mx = P.storm ? cx - 30 : cx - 40;
  const end = l + 12, pace = Math.max(40, (cx - end) / 4);
  at(X, c, end, 1);
  at(X, m, end, 1);
  await $(Promise.all([comeIn(X, c, cx, K.stand, pace), C.wait(1200).then((ok) => ok && comeIn(X, m, mx, P.storm ? M.hand : M.stand, pace))]).then((res) => res.every(Boolean)));
  if (P.storm) { pose(X, c, K.back, 1); pose(X, m, M.hand, 1); }
  const birds = flight(X, 5);
  await $(C.wait(900));
  pose(X, c, K.dip, 1);
  const drops = run.wear(c.el, S.drops, 42, 42, "splash");
  await $(C.wait(1100));
  drops.remove();
  pose(X, c, P.storm ? K.back : K.stand, 1);
  if (!P.hot) {
    pose(X, c, K.hug, 1);
    await $(C.move(c.el.sq, Array.from({ length: 17 }, (_, i) => ({ transform: `translateX(${i % 2 ? 3 : i ? -3 : 0}px)` })).concat({ transform: "translateX(0px)" }), 1800));
    await $(C.wait(900));
  } else await $(C.wait(700));
  if (!P.storm) {
    if (P.hot) for (const f of [M.noL, M.noR, M.noL, M.noR]) { pose(X, m, f, 1); await $(C.wait(380)); }
    pose(X, m, M.shoes, 1);
  }
  await $(C.wait(1500));
  await $(birds);
  if (!P.storm) pose(X, m, M.stand, -1);
  await $(Promise.all([goOff(X, m, end, pace), goOff(X, c, end, pace)]).then((res) => res.every(Boolean)));
  toStage(X.run, X.stage, { set: "none" });
}
async function porch(X) {
  const { C } = X, l = X.card.l, w = X.card.width;
  const bed = Math.min(w - 66, 96), door = l + 19;
  toStage(X.run, X.stage, { set: "porch", bed, pillow: 1, blanket: 1, open: 1, lit: 0 });
  const c = person(X, "child"), m = person(X, "mother"), r = l + w - 14;
  const cx = l + bed + 48; // he stands beside the bed's right end, facing it
  at(X, c, r, -1); // in from the card's end, the child first
  at(X, m, r, -1);
  const pace = Math.max(40, (r - cx) / 4);
  await $(Promise.all([comeIn(X, c, cx, K.stand, pace), C.wait(1200).then((ok) => ok && comeIn(X, m, Math.min(r - 10, cx + 30), M.stand, pace))]).then((res) => res.every(Boolean)));
  await $(C.wait(700));
  pose(X, c, K.take, -1);
  await $(C.wait(600));
  const S = X.S, rain = X.P.wet ? "Rain" : "";
  setStage(X.stage, { pillow: 0 });
  C.swap(c, S[`childPillow${rain}`]);
  pose(X, c, K.take, -1);
  await $(C.wait(500));
  pose(X, c, K.stand, -1);
  await $(C.wait(700));
  await $(throughLine(X, c, door - 30, door, K.stand, 34));
  c.el.style.opacity = "0";
  await $(walk(X, m, l + bed + 38, M.stand, 30));
  pose(X, m, M.fold, -1);
  await $(C.wait(800));
  setStage(X.stage, { blanket: 0 });
  C.swap(m, S[`motherArm${rain}`]);
  pose(X, m, M.fold, -1);
  await $(C.wait(500));
  pose(X, m, M.stand, -1);
  await $(C.wait(500));
  await $(throughLine(X, m, door - 30, door, M.stand, 34));
  m.el.style.opacity = "0";
  await $(C.wait(500));
  setStage(X.stage, { open: 0 });
  await $(C.wait(700));
  setStage(X.stage, { lit: 1 });
  await $(C.wait(2200));
  toStage(X.run, X.stage, { set: "none" });
}
const SCENES = { nest, pick, carry, share, river, porch };

// ---- the walk along the bottom of the screen
async function bottom(X) {
  const { C, P, run } = X, mid = innerWidth / 2, off = 40;
  X.y = innerHeight - 2;
  X.leg = null;
  if (P.walk === "pillow") {
    const c = person(X, "child", "childPillow", { glow: 110 });
    at(X, c, -off, 1);
    c.el.style.opacity = "1";
    await $(walk(X, c, mid, K.stand, 34));
    pose(X, c, K.look, 1);
    await $(C.wait(900));
    await $(walk(X, c, innerWidth + off, K.stand, 34));
    return;
  }
  const g = person(X, "grandma"), c = person(X, "child");
  basket(X, g, P.basket);
  const speed = Math.max(40, innerWidth / 14);
  // she walks ahead, the child a step behind: nobody passes through anybody
  at(X, g, -off, 1);
  at(X, c, -off - 46, 1);
  c.el.style.opacity = g.el.style.opacity = "1";
  const gx = mid - 10;
  if (P.walk === "notyet") {
    // the child behind, by the basket
    await $(Promise.all([walk(X, g, gx, G.stand, speed), walk(X, c, gx - 46, K.stand, speed)]).then((r) => r.every(Boolean)));
    // the child steps up to the basket
    await $(walk(X, c, gx - 30, K.stand, 30));
    await $(C.wait(300));
    pose(X, c, K.reach, 1);
    await $(C.wait(900));
    pose(X, g, G.finger, -1);
    await $(C.wait(1800));
    pose(X, c, K.stand, 1);
    await $(C.wait(700));
    pose(X, g, G.stand, 1);
    await $(Promise.all([walk(X, g, innerWidth + off + 46, G.stand, speed), C.wait(500).then((ok) => ok && walk(X, c, innerWidth + off, K.stand, speed))]).then((r) => r.every(Boolean)));
    return;
  }
  await $(Promise.all([walk(X, g, gx + 26, G.stand, speed), walk(X, c, gx - 34, K.stand, speed)]).then((r) => r.every(Boolean)));
  pose(X, g, G.stand, -1);
  await $(walk(X, c, gx - 10, K.stand, 30)); // an arm and a grape between her and the child
  await $(C.wait(500));
  cloth(X, g, 2);
  pose(X, g, G.pluck, -1);
  await $(C.wait(800));
  pose(X, g, G.give, -1);
  pose(X, c, K.open, 1);
  await $(say(X, g, 1500));
  pose(X, g, G.gone, -1);
  for (let i = 0; i < 2; i++) { pose(X, c, K.chew2, 1); await $(C.wait(300)); pose(X, c, K.chew, 1); await $(C.wait(300)); }
  cloth(X, g, 1);
  pose(X, g, G.stand, -1);
  const birds = P.walk === "share" && P.flying ? flight(X, 3) : null;
  for (let i = 0; i < 2; i++) { pose(X, c, K.nod, 1); await $(C.wait(350)); pose(X, c, K.stand, 1); await $(C.wait(300)); }
  if (birds) await $(birds);
  else await $(C.wait(1500));
  await $(Promise.all([walk(X, g, innerWidth + off + 46, G.stand, speed), C.wait(600).then((ok) => ok && walk(X, c, innerWidth + off, K.stand, speed))]).then((r) => r.every(Boolean)));
}

// ---- the sequence
async function play(run, ctx0) {
  if (!(await run.settle(1500))) return;
  const ctx = run.ctx ? run.ctx() : ctx0, S = sprites();
  const D = diaryOf(run, "pbDate", {}), k = `n${cell(ctx)}`, turn = D.st[k] || 0;
  const P = planOf(ctx, turn, D.st.shares || 0);
  diaryMark(D, k, turn + 1);
  run.pb = run.pb || {};
  const cards = cardsOf(run), look = LOOKS.of(ctx);
  run.stage.dataset.pbScene = cards ? P.scene : `walk-${P.walk}`;
  const X = { run, S, P, look, speed: 40 * (look.hurry ? 1.5 : 1) };
  if (!cards) {
    await castPass(run, { legs: null, cards: [] }, async (C) => { X.C = C; await bottom(X); });
    return;
  }
  const { fam, nest: yard } = cards;
  yardOn(run, P, yard, fam);
  if (run.pb.tree && run.pb.tree.data.fallen) fadeFrame(run, run.pb.tree, 0, 700, "fallen");
  setBox(run.pb.nest, { house: P.cell === 5, storks: P.storks, wave: 0 });
  X.card = fam;
  X.form = formOf(fam.width);
  X.y = yOf(fam);
  X.leg = { c: fam, x0: fam.l, x1: fam.r, y: X.y };
  if (P.scene !== "nest") X.stage = stageOnCard(run, fam, P.snow, { set: "none" });
  if (P.scene === "share") diaryMark(D, "shares", (D.st.shares || 0) + 1);
  await castPass(run, { legs: [X.leg] }, async (C) => { X.C = C; await SCENES[P.scene](X); });
}

defineSeason({
  id: "probejenia-ro",
  name: "Probejenia",
  aka: ["Schimbarea la Față a Domnului", "Pobrejenia", "Probojenia"],
  since: "0.3.7",
  cultures: ["romania"],
  region: "nationwide",
  date: DATE.fixed(8, 6),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny" },
    decor: { name: "the stork nest", id: "pb-yard", min: 1 },
  },
  internals: { ART, GP, NP, MP, CP, SHEARS, sceneOf, planOf, formOf, spotsOf, LEAVES },
});

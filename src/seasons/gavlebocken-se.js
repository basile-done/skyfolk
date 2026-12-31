// gavlebocken-se: Gävlebocken, the first Sunday of Advent (a straw goat as tall as a house stands on a card; people come, tip their heads back, and he lifts his chin)
//
// The goat moves chin, head, eye and ear only, and is never harmed. His chin,
// the last sheaf, the girl who copies him, the fence, the clothes and every
// change in the weather are the show's own.

// ---- the goat. Drawn from shapes at three sizes (rows of height), facing right.
// Coordinates are parts of his height, y up from the ground he stands on.
const GV_PAL = {
  ...PAL,
  Y: "#e3b845", y: "#f5da7c", d: "#bd8c2c", D: "#8d5f1f", H: "#cf9c34", J: "#a67624", N: "#c3d3e8",
  p: "#ecdcb4", q: "#a98a55", E: "#fff3c4", m: "#8a3b34",
};
const GV_SIZES = [92, 76, 62];
const GV_M = 0.08; // room behind him for a streaming tail
// poses: chin degrees up (negative: down), the neck's drop, the view
const GV_POSES = [
  { a: -7 }, { a: 14 }, { a: 25 }, { a: -20 }, { a: -36, drop: 0.07 },
  { a: -19, view: "show" }, { a: -6, view: "turn" }, { a: 14, view: "turn" },
];
const GV = { level: 0, up: 1, high: 2, low: 3, sink: 4, show: 5, turn: 6, turnUp: 7 };
const gvInside = (pts, x, y) => {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
const gvGrid = (n) => ({ n, w: Math.round((1.02 + GV_M) * n), h: n + 4 });
const gvBlank = (n) => { const s = gvGrid(n); return grid(s.w, s.h); };
// Fill the cells of the box [x0, x1, y0, y1] whose centre passes test(x, y), with ch(px, py).
const gvFill = (g, n, [x0, x1, y0, y1], test, ch) => {
  const H = g.length, i1 = Math.min(g[0].length - 1, Math.ceil((x1 + GV_M) * n)), j1 = Math.min(H - 1, Math.ceil(H - y0 * n));
  for (let j = Math.max(0, Math.floor(H - y1 * n) - 1); j <= j1; j++) for (let i = Math.max(0, Math.floor((x0 + GV_M) * n)); i <= i1; i++) {
    const x = (i + 0.5) / n - GV_M, y = (H - j - 0.5) / n;
    if (test(x, y)) px(g, i, j, typeof ch === "function" ? ch(i, j) : ch);
  }
};
const gvPoly = (g, n, pts, ch) => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  gvFill(g, n, [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)], (x, y) => gvInside(pts, x, y), ch);
};
const gvOval = (g, n, cx, cy, rx, ry, ch) => gvFill(g, n, [cx - rx, cx + rx, cy - ry, cy + ry], (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1, ch);
// straw: short flat strokes in three yellows
const gvStraw = (base = "Y", light = "y", dark = "d") => (i, j) => {
  const k = (Math.floor((i + ((j * 5) % 7)) / 4) * 7 + j * 3) % 9;
  return k === 0 || k === 4 ? dark : k === 2 ? light : base;
};
const GV_DARK = gvStraw("H", "Y", "J");
const gvLeg = (g, n, x, ch) => {
  gvPoly(g, n, [[x, 0], [x + 0.072, 0], [x + 0.068, 0.45], [x - 0.004, 0.45]], ch);
  gvFill(g, n, [x - 0.006, x + 0.078, 0, 0.075], (a, b) => b < 0.075 && a >= x - 0.006 && a <= x + 0.078, gvStraw("D", "J", "D")); // the hoof's band
};
function gvBody(n, wind, fog) {
  const g = gvBlank(n), straw = gvStraw();
  gvLeg(g, n, 0.19, GV_DARK); gvLeg(g, n, 0.49, GV_DARK);
  gvLeg(g, n, 0.08, straw); gvLeg(g, n, 0.6, straw);
  if (fog) return out(g);
  const tail = [[[0.1, 0.6], [0.0, 0.73], [0.03, 0.78], [0.14, 0.66]], [[0.1, 0.57], [-0.05, 0.66], [-0.04, 0.72], [0.14, 0.66]], [[0.1, 0.55], [-0.08, 0.57], [-0.07, 0.65], [0.14, 0.65]]][wind];
  gvPoly(g, n, tail, straw);
  gvOval(g, n, 0.38, 0.505, 0.335, 0.165, straw);
  gvPoly(g, n, [[0.11, 0.37], [0.62, 0.36], [0.7, 0.52], [0.62, 0.65], [0.13, 0.64], [0.06, 0.52]], straw);
  gvFill(g, n, [0.32, 0.4, 0.3, 0.7], (x, y) => x >= 0.33 && x <= 0.395 && g[g.length - 1 - Math.floor(y * n)]?.[Math.floor((x + GV_M) * n)] !== ".", gvStraw("D", "J", "D")); // the belly's band
  return out(g);
}
// The head's points turned up by a degrees about the pivot.
function gvHeadAt(pose) {
  const P = GV_POSES[pose], r = (P.a * Math.PI) / 180, px0 = 0.7, py0 = 0.72 - (P.drop || 0);
  return ([x, y]) => [px0 + x * Math.cos(r) - y * Math.sin(r), py0 + x * Math.sin(r) + y * Math.cos(r)];
}
// the beard's points (head coordinates): tucked, shown from the side, turned; in wind and storm
// swept back and down in long locks, clear of the chin, where they show
function gvBeard(pose, wind) {
  const v = GV_POSES[pose].view;
  if (wind === 2) return [[0.05, -0.07], [0.18, -0.085], [0.15, -0.2], [0.04, -0.34], [0.07, -0.23], [-0.07, -0.33], [0.01, -0.2], [-0.08, -0.21], [0.03, -0.12]];
  if (wind === 1) return [[0.05, -0.07], [0.17, -0.085], [0.13, -0.21], [0.0, -0.31], [0.05, -0.2], [0.03, -0.13]];
  return v === "show" ? [[0.07, -0.07], [0.2, -0.075], [0.23, -0.2], [0.2, -0.31], [0.14, -0.23], [0.09, -0.17]]
    : v === "turn" ? [[0.05, -0.075], [0.14, -0.08], [0.11, -0.25], [0.07, -0.16]]
      : [[0.04, -0.07], [0.165, -0.085], [0.14, -0.27], [0.08, -0.18]];
}
// The beard's points where they are drawn: its two top points stay on the jaw,
// the rest hang from them as they do with the chin level, whatever the chin does.
// With the chin up the top is narrow, so no straight edge runs on from the nose.
function gvBeardAt(pose, wind) {
  const [back, front, ...locks] = gvBeard(pose, wind), at = gvHeadAt(pose), level = gvHeadAt(0);
  const top = [back, GV_POSES[pose].a > 0 && !wind ? [front[0] - 0.035, front[1] - 0.005] : front];
  const mid = [(back[0] + front[0]) / 2, (back[1] + front[1]) / 2], a = at(mid), b = level(mid);
  return [...top.map(at), ...locks.map((p) => { const q = level(p); return [a[0] + q[0] - b[0], a[1] + q[1] - b[1]]; })];
}
// a horn as a chain of circles round (cx, cy), thick at the skull
const gvHorn = (g, n, at, cx, cy, rad, a0, a1, ch) => {
  for (let k = 0; k <= 40; k++) {
    const t = k / 40, a = ((a0 + (a1 - a0) * t) * Math.PI) / 180;
    const [x, y] = at([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]), w = 0.036 - 0.024 * t;
    gvOval(g, n, x, y, Math.max(w, 0.9 / n), Math.max(w, 0.9 / n), k % 7 === 3 ? "D" : ch);
  }
};
function gvHead(n, pose, wind, fog) {
  const g = gvBlank(n), at = gvHeadAt(pose), v = GV_POSES[pose].view, straw = gvStraw();
  const poly = (pts, ch) => gvPoly(g, n, pts.map(at), ch);
  if (v === "turn") gvHorn(g, n, at, 0.11, 0.035, 0.14, 165, -15, "J");
  else gvHorn(g, n, at, -0.055, 0.02, 0.15, 25, 175, "J");
  if (!fog) {
    const [hx, hy] = at([0, 0]);
    gvPoly(g, n, [[0.5, 0.6], [0.66, 0.45], [hx + 0.075, hy - 0.04], [hx + 0.02, hy + 0.06], [hx - 0.07, hy + 0.03]], straw);
    // the neck's band
    gvPoly(g, n, [[0.575, 0.635], [0.705, 0.5], [0.735, 0.54], [0.605, 0.675]], gvStraw("D", "J", "D"));
    const beard = gvBeardAt(pose, wind), line1 = 1.3 / n;
    for (const [dx, dy] of [[-line1, 0], [line1, 0], [0, -line1], [0, line1]]) gvPoly(g, n, beard.map(([x, y]) => [x + dx, y + dy]), "D");
    gvPoly(g, n, beard, (i) => (i % 3 ? "y" : "Y")); // hanging strands
    gvOval(g, n, hx, hy, 0.088, 0.088, straw);
    const long = v === "turn" ? 0.66 : 1;
    poly([[0, 0.09], [0.14 * long, 0.055], [0.235 * long, -0.02], [0.22 * long, -0.09], [0.12 * long, -0.095], [-0.02, -0.075]], straw);
    poly(v === "turn" ? [[0.11, -0.01], [0.165, -0.015], [0.155, -0.085], [0.105, -0.085]] : [[0.195, 0.015], [0.24, -0.02], [0.225, -0.09], [0.19, -0.085]], "d"); // the nose
    poly([[0.12 * long, -0.058], [0.2 * long, -0.062], [0.2 * long, -0.078], [0.12 * long, -0.074]], "D"); // the mouth
  }
  if (v === "turn") gvHorn(g, n, at, -0.085, 0.035, 0.17, 20, 185, "H");
  else gvHorn(g, n, at, -0.105, 0.035, 0.17, 12, 195, "H");
  return out(g);
}
// snow lying on top of what is drawn: step rows thick, between x0 and x1
function gvSnowOn(rows, n, x0, x1, step, g) {
  for (let i = 0; i < rows[0].length; i++) {
    const x = (i + 0.5) / n - GV_M;
    if (x < x0 || x > x1) continue;
    const j = rows.findIndex((r) => r[i] !== ".");
    if (j < 0) continue;
    for (let k = 0; k <= step; k++) px(g, i, j + 1 - k, k === step ? "N" : "n");
  }
}
const gvHeadSnow = (n, heads = GV_POSES.map((_, p) => gvHead(n, p, 0))) => [1, 2, 3].flatMap((step) => GV_POSES.map((_, pose) => {
  const g = gvBlank(n), rows = heads[pose], nose = gvHeadAt(pose)([0.17, 0.03])[0];
  gvSnowOn(rows, n, 0.4, nose - 0.14, Math.max(1, step - 1), g); // horns
  gvSnowOn(rows, n, nose - 0.04, nose + 0.09, step, g); // the nose
  return g.map((r) => r.join(""));
}));
const gvBackSnow = (n, body = gvBody(n, 0)) => [1, 2, 3].map((step) => { const g = gvBlank(n); gvSnowOn(body, n, 0.06, 0.66, step, g); return g.map((r) => r.join("")); });
// where the eye, the ear and the beard's tip are in a pose: art px from the picture's top left (inside the outline)
function gvSpots(n, pose, wind = 0) {
  const at = gvHeadAt(pose), H = gvGrid(n).h, to = (p) => { const [x, y] = at(p); return [(x + GV_M) * n + 1, H - y * n + 1]; };
  const turn = GV_POSES[pose].view === "turn", tip = gvBeardAt(pose, wind).reduce((a, b) => (b[1] < a[1] ? b : a));
  const tipAt = [(tip[0] + GV_M) * n + 1, H - tip[1] * n + 1];
  return { eye: to([turn ? 0.04 : 0.055, 0.02]), ear: to([-0.06, -0.005]), tip: tipAt, nose: to([0.22, 0]) };
}
// the eye: 0 ahead, 1 to the left, 2 to the right, 3 down, 4 shut
const GV_EYE = [[1, 1], [0, 1], [2, 1], [1, 2], null].map((p) => {
  const g = grid(6, 5), [P, H] = pen(g);
  if (!p) { H(0, 5, 2, "k"); H(1, 4, 3, "D"); return out(g); }
  H(1, 4, 0, "E"); for (let y = 1; y <= 3; y++) H(0, 5, y, "E"); H(1, 4, 4, "E");
  for (let y = 0; y < 3; y++) H(p[0] + 1, p[0] + 3, p[1] + y, "k");
  P(p[0] + 1, p[1], "n");
  return out(g);
});
// the ear: 0 lying back, 1 flicked up
const GV_EAR = [
  [".....ddd", "..ddyyyd", "ddyyyddd", "dddddd..", "........", "........", "........"],
  ["ddd.....", "dyyd....", ".dyyd...", "..dyyd..", "...dyyd.", "....dddd", "......dd"],
];
const GV_DROP = [[".u.", "uvu", "uuu"]];
// the fence: a low rail on posts, w art px long
const gvFence = (w) => {
  const g = grid(w, 8), [, H, V] = pen(g);
  H(0, w - 1, 2, "a"); H(0, w - 1, 3, "l");
  for (let i = 0; i < w; i += 11) { V(Math.min(i, w - 2), 0, 7, "a"); V(Math.min(i, w - 2) + 1, 1, 7, "l"); }
  return out(g);
};
// the bare patch on his front leg (the frame shows) and the sheaf that covers it
const GV_PATCH = [".p.pp.p.", "ppqppppp", ".ppqppqp", "pppppqpp", ".pppqppp", "ppqqpqp.", "pqppppqp", ".ppppppp", "pppqppp.", ".p.pp.p."];
const GV_SHEAF = [
  "y.yy.yy.yy.y", "yYyYyYyYyYyY", ".YyYdYyYdYy.", ".dYyYyYyYyd.", "..DDDDDDDD..", "..JJJJJJJJ..", ".dYyYyYyYyd.", ".YyYdYyYdYy.", "yYyYyYyYyYyY", "d.yd.yd.yd.y",
];

// ---- the people. Drawn facing right on a 22 x 24 grid, feet on the bottom row.
// C coat, c its shade, H hat, h hair, s skin, T trousers, B boots, U shirt.
const GVP = { W: 22, H: 24, F: 11 }; // F: frames 0-3 walk, 4 stand, 5 head back, 6 7 the act, 8 more, 9 chin straight up, 10 sits
const gvHeads = {
  level: ["..HHHH..", ".HHHHHH.", "hHHHHHHH", "hhsssks.", "hhsssss.", ".hsssms.", "..sss..."],
  down: ["........", "..HHHH..", ".HHHHHH.", "hHHHHHHH", "hhsssss.", ".hssskss", "..ssssm."],
  up: ["..HHH...", ".HHHHss.", "HHHsskss", "HHsssss.", ".hssssm.", "..ssss..", "..ss...."],
  top: ["....s...", "...sssm.", "HHskssss", "HHHssss.", "HHHhss..", ".Hhss...", "..ss...."],
};
const gvKidHead = (rows) => rows.map((r) => r.replace(/H/g, "h"));
const GV_LEGS = [[-2, 2], [0, 0], [2, -2], [0, 0]];
function gvPerson(o, f, v) {
  const g = grid(GVP.W, GVP.H), [P, H] = pen(g), kid = o.kid, legs = kid ? 4 : o.legs || 6, body = o.body, sit = f === 10;
  const hot = v === "hot", hood = v === "wet" || v.startsWith("storm"), wind = v.endsWith("F") ? 1 : v.endsWith("B") ? -1 : 0;
  const coat = hot ? "U" : "C", shade = hot ? "u" : "c", wide = o.wide || 0;
  const base = 23, hip = base - legs + 1 + (sit ? legs - 2 : 0), neck = hip - body;
  // legs and boots
  if (sit) {
    H(9, 17, base - 1, o.T || "T"); H(9, 17, base, o.T || "T"); H(17, 18, base - 1, "B"); H(17, 18, base, "B"); H(18, 18, base - 2, "B");
  } else {
    const [a, b] = f < 4 ? GV_LEGS[f] : [0, 0];
    for (let i = 0; i < legs; i++) {
      const k = i / (legs - 1), foot = i === legs - 1, ch = foot || (!hot && i === legs - 2) ? "B" : hot && kid && i > 1 ? "s" : "T";
      H(8 + Math.round(a * k), 9 + Math.round(a * k) + (foot ? 1 : 0), hip + i, ch);
      H(11 + Math.round(b * k), 12 + Math.round(b * k) + (foot ? 1 : 0), hip + i, ch);
    }
  }
  // heads far back: the face to the sky (the child goes there a step at a time)
  const head = f >= 5 && f <= 8 ? (o.heads?.[f] || "top") : f === 9 || f === 10 ? "top" : "level";
  // the coat (or the shirt)
  for (let y = neck; y < hip; y++) {
    const low = y > neck + 1 ? 1 : 0;
    const lean = head === "top" && y < neck + 3 && !sit ? 1 : 0; // the shoulders go back with the head
    H(8 - low - wide - lean, 13 + wide + (y > neck + 2 ? wide : 0) - lean, y, coat);
    P(8 - low - wide - lean, y, shade);
  }
  if (!hot && !kid) for (let y = neck + 1; y < hip - 1; y += 2) P(12 + wide, y, "c");
  // the head
  const art = kid ? gvKidHead(gvHeads[head]) : gvHeads[head], top = neck - 7 + (head === "top" ? 1 : 0), x0 = 7;
  const back = head === "top" || head === "up" ? -1 : 0;
  const hooded = hood && back; // a head tipped back in a hood: the hood goes round the back of it, the face stays free
  art.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") P(x0 + i + back, top + j, hooded && /[Hh]/.test(ch) ? "C" : ch); }));
  if (hooded) {
    const hair = art.map((r) => r.search(/[Hh]/));
    hair.forEach((i, j) => { if (i >= 0) { P(x0 + back + i - 1, top + j, "C"); P(x0 + back + i - 1, top + j + 1, "c"); } });
    H(x0 + 1 + back, x0 + 2 + back, top + art.length - 1, "C");
    if (head === "top") H(x0 + back, x0 + back + 2, top + 1, "C"); // the rim stands up over the forehead
  }
  if (kid && !hood) { H(x0, x0 + 1, top - 1, "h"); H(x0 + 3, x0 + 4, top - 1, "h"); P(x0 - 1, top, "h"); P(x0 - 1, top + 1, "h"); }
  if (o.cap && !hood && head === "level") { H(x0 + 6, x0 + 8, top + 2, "H"); P(x0 + 5, top + 2, "H"); }
  if (hood && !hooded) {
    for (let j = 0; j < 6; j++) { P(x0 - 1, top + j + 1, "C"); P(x0, top + j + 1, "C"); }
    for (let j = 0; j < 3; j++) H(x0 + (j ? 0 : 1), x0 + (j === 2 ? 3 : 5), top + j, "C");
    H(x0, x0 + 3, top + 6, "C");
  }
  // the beard: hair round the chin that ends in a long point, under a small mouth of its own
  if (o.beard) {
    const up = head === "top", my = up ? top + 4 : head === "down" ? top + 7 : top + 6, bx = up ? x0 + 3 : x0 + 2;
    [[1, 4], [1, 4], [2, 5], [2, 5], [3, 5], [3, 5], [4, 5], [4, 4]].forEach(([a, b], k) => {
      const push = Math.round((wind * k) / 2);
      for (let i = a; i <= b; i++) P(bx + i + push, my + k, (i + push) % 2 ? "q" : "l");
    });
    if (!up) { P(x0 + 2, my - 1, "q"); P(x0 + 2, my - 2, "q"); } // to the ear
  }
  // the scarf in the wind
  if (wind && !hot) {
    H(8, 12, neck, "v");
    for (let k = 1; k < 5; k++) { const x = wind > 0 ? 12 + k : 8 - k, y = neck + (k > 2 ? 1 : 0); P(x, y, "v"); P(x, y + 1, "u"); }
  }
  // the arms: [elbow, hand] from the shoulder
  const sx = 10, sy = neck + 1, arm = (ex, ey, hx, hy) => {
    const c = hot ? "s" : "c";
    line(g, sx, sy, sx + ex, sy + ey, hot ? "U" : "c"); line(g, sx + ex, sy + ey, sx + hx, sy + hy, c);
    H(sx + hx, sx + hx + 1, sy + hy, "s");
  };
  const down = () => arm(1, 3, 1, kid ? 4 : 5);
  if (o.behind) arm(-3, 3, -5, 5); // the hands end at the back of the coat
  else if (o.carry || (o.act === "reach" && (f === 6 || f === 7))) { // both hands out to the sheaf
    const d = f === 7 ? 1 : 0;
    for (const [ey, hy] of [[1, d], [1, -3 + 2 * d]]) { arm(2, ey, 6, hy); H(sx + 6, sx + 7, sy + hy + 1, "s"); }
  }
  else if (o.act === "stroke" && (f === 6 || f === 7)) { // the hand lies on the beard and slides down it, a dark cuff round it
    const hx = f === 6 ? 2 : 3, hy = f === 6 ? 1 : 4;
    arm(1, 4, hx, hy);
    H(sx + hx, sx + hx + 1, sy + hy - 1, "s");
    H(sx + hx - 1, sx + hx + 1, sy + hy + 1, "c");
    P(sx + hx - 1, sy + hy, "c"); P(sx + hx - 1, sy + hy - 1, "c");
  }
  else if (o.act === "wave" && (f === 6 || f === 7)) arm(3, -1, f === 6 ? 4 : 7, -7);
  else if (o.act === "wave" && f === 8) arm(3, -2, 6, -6); // holding something high
  else if (o.act === "wave" && f === 11) arm(3, 2, 6, 0);
  else if (sit) arm(2, 3, 4, 5);
  else if (v.startsWith("storm") && !o.behind) { // the sleeve goes round the back, outside the hood, up to a hand on top of it
    const tx = back ? 5 : 7, ty = top + (back ? 1 : 0), ex = 3, ey = neck - 1;
    line(g, sx, sy + 1, ex, ey + 1, "c"); line(g, sx, sy, ex, ey, "C");
    line(g, ex - 1, ey, tx - 1, ty + 1, "c"); line(g, ex, ey, tx, ty + 1, "C"); line(g, ex + 1, ey, tx + 1, ty + 1, "c");
    H(tx, tx + 1, ty - 1, "s"); H(tx, tx + 1, ty, "s");
  }
  else if (v.startsWith("storm")) down();
  else down();
  if (hot && !kid) { const x = o.behind ? 6 : 10; H(x, x + 4, neck + 4, "C"); H(x, x + 4, neck + 5, "C"); H(x + 1, x + 2, neck + 6, "C"); H(x + 1, x + 2, neck + 7, "c"); } // the coat over the arm
  if (hot && kid) { H(12, 14, neck + 4, "l"); }
  return out(g);
}
const GV_CAST = {
  sheCarry: { body: 5, legs: 5, carry: true, heads: { 6: "level", 7: "level" }, pal: { C: "#c93a34", c: "#8d2420", H: "#7a1f2c", h: "#d9d9d6" } },
  she: { body: 5, legs: 5, act: "reach", heads: { 6: "level", 7: "level" }, pal: { C: "#c93a34", c: "#8d2420", H: "#7a1f2c", h: "#d9d9d6" } },
  he: { body: 5, legs: 4, act: "reach", heads: { 6: "level", 7: "level" }, pal: { C: "#3f8a4a", c: "#2a5f33", H: "#4a3526", h: "#cfcfc9" } },
  mother: { body: 7, pal: { C: "#3566b8", c: "#23457f", H: "#2a3a60", h: "#1d1614", s: "#b87a52" } },
  girl: { body: 4, kid: true, act: "wave", heads: { 5: "up", 6: "up", 7: "up" }, pal: { C: "#f08a24", c: "#b85f10", T: "#e07712", h: "#171211", s: "#a96d48", B: "#5b2f16" } },
  man: { body: 7, beard: true, act: "stroke", heads: { 6: "level", 7: "level" }, pal: { C: "#7a5232", c: "#523620", H: "#3a2a1e", h: "#7a5a34", q: "#c9a35a", l: "#ecd08a" } },
  watch: { body: 7, wide: 1, cap: true, behind: true, heads: { 5: "up", 6: "down", 7: "level" }, pal: { C: "#27365f", c: "#172240", H: "#1b2746", h: "#6a5440" } },
};
const GV_VARIANTS = ["", "wet", "stormF", "stormB", "windF", "windB", "hot"];
const gvSheet = (who, v) => Array.from({ length: 12 }, (_, f) => gvPerson(GV_CAST[who], f, v));
const gvCastPal = (who) => ({ ...GV_PAL, C: "#777777", c: "#555555", H: "#333333", h: "#4a3929", s: PAL.s, T: "#3d3a44", B: "#2b2320", U: "#e9e4d8", q: "#c9a35a", l: "#ecd08a", ...GV_CAST[who].pal });
// the dog: small and grey; 0 1 walk, 2 stand
const GV_DOG = [
  ["........ff..", ".f.....fFFf.", ".ff....FFkFk", "..FFFFFFFFF.", "..FFFFFFFF..", "..FFFFFFF...", ".f.f...f.f.."],
  ["........ff..", ".f.....fFFf.", ".ff....FFkFk", "..FFFFFFFFF.", "..FFFFFFFF..", "..FFFFFFF...", "..ff....ff.."],
  ["........ff..", "f......fFFf.", ".f.....FFkFk", "..FFFFFFFFF.", "..FFFFFFFF..", "..FFFFFFF...", "..f.f..f.f.."],
];
// good night: a small pale crescent moon at the mouth
const GV_SAY = [["..NN.", ".NN..", "NNn..", "NNn..", ".NNNN", "..NN."]];
// a flake of the snow he shakes off
const GV_FLAKE = [["nn.", "NN."], ["nnn", ".NN"], [".nn", "NNN"]]; // uneven lumps, pale blue underneath
// a breath in the cold
const GV_PUFF = [[".NNN..", "NnnnNN", "NnnnnN", ".NNNN."]];
// the small straw goat a child can carry: chin level, chin up
const GV_SMALL = [
  ["........JJ..", ".......J..J.", "........YYJ.", "d.......YkYY", "dYYYYYYYYYy.", ".YyYDYyYYy..", ".YYYDYYY.y..", ".d.d..d.d...", ".D.D..D.D..."],
  [".......JJ.y.", "......J.YYY.", "........YkY.", "d.......YY..", "dYYYYYYYYYy.", ".YyYDYyYYy..", ".YYYDYYY....", ".d.d..d.d...", ".D.D..D.D..."],
];

const gvArt = (frames, o) => ({ frames, pal: GV_PAL, ...o });
// the goat's sheets are drawn when first painted: a phone needs one size only
const gvLate = (make, o) => {
  let made = null;
  return { get frames() { return made || (made = make()); }, pal: GV_PAL, ...o };
};
// A picture is 80 rows at most: the biggest goat's body leaves out the empty
// rows above it, his head the empty rows under it.
const gvCut = (n) => Math.max(0, gvGrid(n).h - 80);
const gvLow = (n, frames) => frames.map((f) => f.slice(gvCut(n)));
const gvHigh = (n, frames) => frames.map((f) => f.slice(0, f.length - gvCut(n)));
const GV_ART = {};
for (const n of GV_SIZES) {
  for (const w of [0, 1, 2]) {
    GV_ART[`body${n}w${w}`] = gvLate(() => gvLow(n, [gvBody(n, w)]));
    GV_ART[`head${n}w${w}`] = gvLate(() => gvHigh(n, GV_POSES.map((_, p) => gvHead(n, p, w))));
  }
  GV_ART[`body${n}fog`] = gvLate(() => gvLow(n, [gvBody(n, 0, true)]));
  GV_ART[`head${n}fog`] = gvLate(() => gvHigh(n, GV_POSES.map((_, p) => gvHead(n, p, 0, true))));
  GV_ART[`backSnow${n}`] = gvLate(() => gvLow(n, gvBackSnow(n)), { ring: false });
  GV_ART[`headSnow${n}`] = gvLate(() => gvHigh(n, gvHeadSnow(n)), { ring: false });
}
for (const who of Object.keys(GV_CAST)) {
  for (const v of GV_VARIANTS) {
    const frames = gvSheet(who, v);
    GV_ART[who + v] = gvArt(frames, { pal: gvCastPal(who) });
    if (v === "") GV_ART[`${who}Snow`] = gvArt(snowTop(frames, { rel: true, maxRow: 3 }), { ring: false });
  }
}
Object.assign(GV_ART, {
  eye: gvArt(GV_EYE, { ring: false }), ear: gvArt(GV_EAR), drop: gvArt(GV_DROP), patch: gvArt([GV_PATCH]), sheaf: gvArt([GV_SHEAF]),
  dog: gvArt(GV_DOG, { pal: { ...GV_PAL, F: "#a4a8b0", f: "#6e737d" } }), say: gvArt(GV_SAY), flake: gvArt(GV_FLAKE, { ring: false, pal: { ...GV_PAL, N: "#93aeda" } }), puff: gvArt(GV_PUFF, { ring: false }), goatlet: gvArt(GV_SMALL),
});
const gvFences = Object.fromEntries(GV_SIZES.map((n) => [`fence${n}`, gvArt([gvFence(Math.round(0.56 * n) + 20)])]));
Object.assign(GV_ART, gvFences);
const gvSprites = lazyArt(GV_ART);

// ---- the story's choices (pure; the unit tests check it)
const gvCold = (ctx) => ctx.band === "freezing";
function sceneOf(ctx) {
  if (ctx.phase === "night") return ["watch"];
  if (ctx.phase === "dawn") return ["last-straw"];
  if (ctx.phase === "afternoon") return ["gather", "girl"];
  return ["gather"];
}
function planOf(ctx) {
  const f = ctx.family, hot = Number.isFinite(ctx.temperature) ? ctx.temperature >= 25 : ctx.band === "hot";
  const storm = f === "storm", wet = f === "rain" || storm;
  const wind = storm ? 2 : windOf(ctx) >= 2 ? 1 : 0;
  return {
    scenes: sceneOf(ctx), wet, storm, wind, hot: hot && !wet, snow: f === "snow", fog: f === "fog", cold: gvCold(ctx),
    smallHours: smallHours(ctx),
  };
}
// the sheet a figure wears, facing d (the wind always blows to the left of the screen)
function gvVariant(P, d) {
  if (P.storm) return d < 0 ? "stormF" : "stormB";
  if (P.wet) return "wet";
  if (P.hot) return "hot";
  if (P.wind) return d < 0 ? "windF" : "windB";
  return "";
}
// The stage on a card w px wide with room px above it (pure): the goat's size
// (rows), where he stands (left edge), the fence, the front leg and the places
// (px from the card's left); null: no card for him.
function stageOf(w, room, sizes = GV_SIZES) {
  if (w < 200) return null;
  const few = w < 260;
  for (const n of few ? GV_SIZES.slice(-1) : sizes) {
    const gw = 2 * (gvGrid(n).w + 2), h = 2 * (gvGrid(n).h + 2);
    if (h - 4 > room) continue;
    const fw = 2 * (Math.round(0.56 * n) + 22), rel = 2 * Math.round((GV_M + 0.04) * n); // the fence's left, from the goat's
    const L = few ? 46 : 96, R = few ? 40 : 50;
    if (L + fw + R > w || gw > w) continue;
    // right of the middle where there is room, so that the card's name stays free of his rump
    const mid = Math.max(L + fw / 2, Math.min(w - R - fw / 2, w / 2 + 36));
    const left = Math.round(Math.max(0, Math.min(w - gw, mid - fw / 2 - rel))), fl = left + rel, fr = fl + fw;
    const leg = left + Math.round(2 * (GV_M + 0.636) * n) + 2; // the middle of the front leg
    const at = few ? { girl: fl - 10, mother: fl - 33 } : { she: fl - 13, he: fl - 35, girl: fl - 58, mother: fl - 82 };
    return { n, few, w: gw, h, left, fl, fr, leg, at: { ...at, man: fr + (few ? 8 : 12), dog: fr + (few ? 28 : 36), girlAlone: fr + 10 } };
  }
  return null;
}

// ---- the goat on his card
function gvDraw(box) {
  const S = gvSprites(), s = box.data, at = s.at, n = at.n, sp = gvGrid(n);
  const top = box.h - at.h + 1, gx = at.left, foot = box.h - 2, wk = s.fog ? "fog" : `w${s.wind}`;
  const pose = s.pose, pt = gvSpots(n, pose, s.fog ? 0 : s.wind), scr = ([x, y]) => [gx + 2 * x, top + 2 * y];
  const [ex, ey] = scr(pt.eye), [ax, ay] = scr(pt.ear), [tx, ty] = scr(pt.tip);
  const low = top + 2 * gvCut(n);
  let g = imgHtml(S[`body${n}${wk}`], gx, low, { attrs: 'data-gv="body"' }) + frameHtml(S[`head${n}${wk}`], pose, gx, top, { attrs: 'data-gv="head"' });
  if (s.snow && !s.fog) g += frameHtml(S[`backSnow${n}`], s.snow - 1, gx, low, { attrs: `data-gv="back-snow" data-step="${s.snow}"` }) + frameHtml(S[`headSnow${n}`], (s.snow - 1) * GV_POSES.length + pose, gx, top, { attrs: 'data-gv="head-snow"' });
  if (!s.fog) {
    g += frameHtml(S.eye, s.eye, ex - S.eye.w / 2, ey - S.eye.h / 2, { attrs: 'data-gv="eye"' });
    g += frameHtml(S.ear, s.ear, ax - S.ear.w + 4, ay - S.ear.h / 2, { attrs: 'data-gv="ear"' });
    if (s.wet) g += imgHtml(S.drop, tx - S.drop.w / 2, ty - 2, { attrs: 'data-gv="drop"' });
  }
  const style = `${s.wet ? "filter:brightness(.82) saturate(.95);" : ""}${s.hot ? `transform:scaleX(1.1);transform-origin:${gx + at.w / 2}px 100%;` : ""}`;
  let html = `<div data-gv="goat" data-size="${n}" data-pose="${pose}" data-eye="${s.eye}" data-ear="${s.ear}" data-snow="${s.fog ? 0 : s.snow}" data-wind="${s.wind}" data-wet="${s.wet ? 1 : 0}" data-wide="${s.hot ? 1 : 0}" style="position:absolute;left:0;top:0;width:${box.w}px;height:${box.h}px;${style}">${g}</div>`;
  if (s.hot) html += `<div data-gv="shade" style="position:absolute;left:${Math.max(0, at.fl - (at.few ? 46 : 102))}px;top:${foot - 8}px;width:${Math.min(box.w, at.fr + 52) - Math.max(0, at.fl - (at.few ? 46 : 102))}px;height:11px;border-radius:50%;background:rgba(40,52,90,.5)"></div>`;
  const patch = S.patch, legX = gx + (at.leg - at.left);
  if (!s.fog && s.patch) html += imgHtml(patch, legX - patch.w / 2, foot - 36, { attrs: 'data-gv="patch"' });
  if (s.sheaf) html += imgHtml(S.sheaf, legX - S.sheaf.w / 2, foot - 36, { attrs: 'data-gv="sheaf"' });
  const fence = S[`fence${n}`];
  html += imgHtml(fence, at.fl, box.h - fence.h - 1, { attrs: 'data-gv="fence"' });
  box.el.innerHTML = html;
}
const gvSet = (d, o) => { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } };
// The stage on this very card: the tallest goat that hides little more of
// what is written above the card than the smallest one does.
const GV_PARTS = [[0.06, 0.7, 0.66], [0.56, 0.86, 0.8], [0.37, 0.93, 0.96]]; // his rump and belly, his face, his horns: from, to, top (parts of n)
function gvStage(card) {
  const all = GV_SIZES.map((n) => stageOf(card.width, card.room, [n])).filter(Boolean);
  const cost = (at) => GV_PARTS.reduce((s, [a, b, up]) => s + inkCost(card, card.left + at.left + 2 * (GV_M + a) * at.n, 2 * (b - a) * at.n, 2 * up * at.n), 0);
  const least = Math.min(...all.map(cost));
  return all.find((at) => cost(at) <= least + 60) || null;
}
// The goat: made once a window on a card with room for him; → { d, card, at } or null.
function gvGoat(run, state) {
  const chosen = run.gvCards || (run.gvCards = new Set());
  const cards = DECOR.forPass(run.owner).filter((c) => stageOf(c.width, c.room));
  const list = keepChoice(upperCards(cards, 200, 0.97), chosen, 1, (c) => !chosen.size || chosen.has(c.el), { w: 140, up: 130 });
  const card = list[0] || null;
  if (!card) return null;
  const old = run.gvDecor && !run.gvDecor.dead ? run.gvDecor.data : null;
  // while he stands he keeps his size, as long as the card has room for it
  const at = (old && old.el === card.el && stageOf(card.width, card.room, [old.at.n])) || gvStage(card);
  if (!run.gvDecor || run.gvDecor.dead) {
    run.gvDecor = run.decorate({
      id: "gv-goat", zone: "top", h: at.h, inset: 0, sink: 2,
      data: { ...state, at, el: card.el },
      pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
      draw: gvDraw,
      grow: (box) => fadeIn(box, 700), leave: fadeOut,
    });
  } else {
    const d = run.gvDecor, was = d.data.snow, patch = d.data.patch;
    Object.assign(d.data, state, { snow: was, patch, at, el: card.el });
    DECOR.redraw(d);
  }
  return { d: run.gvDecor, card, at };
}

// ---- the people
const GV_TURN = 40; // px of walking a second, at the least
function gvFace(X, a, frame, d) {
  if (a.who) X.C.swap(a, X.S[a.who + gvVariant(X.P, d)]);
  X.C.pose(a, frame, d);
}
function gvFigure(X, who, speed) {
  const { C, S, run, P, look } = X;
  const a = C.actor(S[who + gvVariant(P, 1)], who, { speed, cycle: 520, who, dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, sweat: false, ...(look.acc === "snow" || P.cold ? { strips: { snow: S[`${who}Snow`] } } : {}) });
  } });
  a.el.style.opacity = "0";
  a.el.dataset.variant = gvVariant(P, 1);
  if (P.storm) Object.assign(a.el.sq.style, { transformOrigin: "50% 100%", transform: "rotate(8deg)" });
  if (P.hot) a.el.sq.style.filter = "brightness(.9)";
  if (P.cold) gvBreath(X, a, who === "girl" ? 30 : who === "she" || who === "he" ? 24 : 18);
  return a;
}
// breath at the mouth, again and again while the figure is seen
function gvBreath(X, a, down) {
  let next = Math.random() * 500;
  follow(X.run, a.el, (p) => {
    const now = performance.now();
    if (now < next || a.mute || !shown(a.el)) return;
    next = now + 1300 + Math.random() * 300;
    // a head tipped back breathes upward, clear of the neighbour's face
    const tipped = /girl|she|he|mother/.test(a.el.dataset.sfActor);
    rise(X.run, X.run.stage, X.S.puff, p.x + p.d * (tipped ? 12 : 15), p.y - p.h + down + (tipped ? 8 : 12), { clear: true, up: tipped ? 12 : 6, dx: p.d * (tipped ? 3 : 7), ms: 1100, hold: 0.55 });
  }, 150).catch(() => {});
}
const gvFade = (X, el, to, ms = 450) => X.C.move(el, [{ opacity: +(el.style.opacity || 1) }, { opacity: to }], ms);
// Fade in standing at the card's end, walk to x, turn to face `face`.
async function gvCome(X, a, from, x, face, wait = 0) {
  const { C, L } = X, d = Math.sign(x - from) || face;
  await $(C.wait(wait));
  C.place(a, from, X.y, d);
  gvFace(X, a, 4, d);
  await $(gvFade(X, a.el, 1));
  if (a.who) gvFace(X, a, -1, d);
  await $(C.walk(a, L, x));
  gvFace(X, a, 4, face);
  return true;
}
async function gvGo(X, a, to, wait = 0) {
  const { C, L } = X, d = Math.sign(to - a.x) || 1;
  await $(C.wait(wait));
  gvFace(X, a, 4, d);
  if (a.who) gvFace(X, a, -1, d);
  await $(C.walk(a, L, to));
  gvFace(X, a, 4, d);
  await $(gvFade(X, a.el, 0));
  return true;
}
const gvDogGo = async (X, a, from, to, wait, dir, show) => {
  const { C, L } = X;
  await $(C.wait(wait));
  if (show) { C.place(a, from, X.y, dir); C.pose(a, 2, dir); await $(gvFade(X, a.el, 1)); }
  C.cycle(a, 0, 2, 300, dir);
  await $(C.walk(a, L, to));
  C.pose(a, 2, dir);
  if (!show) await $(gvFade(X, a.el, 0));
  return true;
};
// the chin, a step at a time, so it is seen to move
const GV_CHIN = [GV.sink, GV.low, GV.level, GV.up, GV.high]; // levels -2 … 2
async function gvChin(X, to, ms = 220) {
  const { d } = X;
  for (let k = X.chin; k !== to;) {
    k += Math.sign(to - k);
    gvSet(d, { pose: GV_CHIN[k + 2] });
    X.chin = k;
    await $(X.C.wait(ms));
  }
  return true;
}
async function gvEar(X, times) {
  for (let i = 0; i < times; i++) {
    gvSet(X.d, { ear: 1 });
    await $(X.C.wait(420));
    gvSet(X.d, { ear: 0 });
    await $(X.C.wait(330));
  }
  return true;
}

// The snow he shakes off: lumps from his back above the tail, over the heads and
// straight down just left of the girl, where they lie a moment and fade.
function gvShed(X, gx) {
  const { S, run, at } = X, sp = S.flake, back = X.x(at.left) + Math.round(2 * (GV_M + 0.06) * at.n), high = X.y - Math.round(1.32 * at.n);
  for (let i = 0; i < 9; i++) {
    const x = back + ((i * 17) % 40), y = high + ((i * 7) % 16), to = gx - 16 + (i % 3), down = X.y - sp.h - y - (i % 3) * 2;
    const el = frameEl(sp, i % 3, x, y), over = `translate(${to - x}px,${X.y - 62 - y}px)`, ground = `translate(${to - x}px,${down}px)`;
    el.dataset.gv = "flake";
    run.stage.appendChild(el);
    run.fx(el, [{ transform: "translate(0px,0px)", opacity: 0 }, { opacity: 1, offset: 0.08 }, { transform: over, opacity: 1, offset: 0.4 }, { transform: ground, opacity: 1, offset: 0.72 }, { transform: ground, opacity: 1, offset: 0.88 }, { transform: ground, opacity: 0 }],
      { duration: 2300, delay: i * 70, easing: "linear", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
  }
}

async function gvGather(X) {
  const { C, S, run, at, x, P } = X, speed = Math.max(GV_TURN, Math.min(150, (at.fl - 12) / 4));
  const from = x(14), end = x(at.cw - 14);
  const far = Math.max(GV_TURN, (at.cw - 28 - at.at.man) / 4.5);
  // 1: nobody; his eye goes to one end and to the other
  await $(C.wait(800));
  gvSet(X.d, { eye: 1 });
  await $(C.wait(1400));
  gvSet(X.d, { eye: 2 });
  await $(C.wait(1400));
  gvSet(X.d, { eye: 0 });
  // 2: the couple, then the mother and the girl
  const names = at.few ? ["girl", "mother"] : ["she", "he", "girl", "mother"];
  const F = Object.fromEntries(names.map((w) => [w, gvFigure(X, w, speed)]));
  const step = (34 / speed) * 1000;
  await $(Promise.all(names.map((w, i) => safe(() => gvCome(X, F[w], from, x(at.at[w]), 1, i * step + (i > 1 ? 500 : 0)).then(async (ok) => { await $(C.wait(300)); C.pose(F[w], 5, 1); return ok; })))));
  await $(C.wait(500));
  await $(gvChin(X, 1, 400));
  await $(C.wait(2600));
  // 3: the man with the beard, and his dog
  const man = gvFigure(X, "man", far), dog = C.actor(S.dog, "dog", { speed: far });
  dog.el.style.opacity = "0";
  await $(Promise.all([safe(() => gvCome(X, man, end, x(at.at.man), -1)), safe(() => gvDogGo(X, dog, end, x(at.at.dog), 36000 / far, -1, true))]));
  C.pose(man, 5, -1);
  await $(C.wait(500));
  for (let i = 0; i < 6; i++) {
    C.pose(man, i % 2 ? 7 : 6, -1);
    if (i === 1) { gvSet(X.d, { eye: 3, pose: GV.low }); X.chin = -1; }
    if (i === 3) gvSet(X.d, { pose: GV.show, eye: 3 });
    await $(C.wait(550));
  }
  await $(C.wait(900));
  C.pose(man, 5, -1);
  gvSet(X.d, { pose: GV.level, eye: 0 });
  X.chin = 0;
  await $(gvChin(X, 1));
  // 4: the girl waves; an ear twitches; in snow he shakes his head
  const girl = F.girl;
  for (let i = 0; i < 6; i++) {
    C.pose(girl, i % 2 ? 7 : 6, 1);
    if (i === 2) gvSet(X.d, { ear: 1 });
    if (i === 3) gvSet(X.d, { ear: 0 });
    await $(C.wait(420));
  }
  C.pose(girl, 5, 1);
  if (P.snow) {
    for (let i = 0; i < 6; i++) {
      gvSet(X.d, { pose: i % 2 ? GV.level : GV.turn });
      if (i === 1) gvShed(X, girl.x);
      await $(C.wait(230));
    }
    gvSet(X.d, { pose: GV.up });
  }
  await $(C.wait(900));
  // 5: they go, one after another, to both sides
  const out = [...names].reverse();
  await $(Promise.all([
    ...out.map((w, i) => safe(() => gvGo(X, F[w], from, i * step))),
    safe(() => gvDogGo(X, dog, 0, end, 300, 1, false)),
    safe(() => gvGo(X, man, end, 300 + 36000 / far)),
  ]));
  await $(gvChin(X, 0, 400));
  await $(C.wait(500));
  gvSet(X.d, { pose: GV.turn, eye: 2 });
  await $(C.wait(3200));
  gvSet(X.d, { pose: GV.level, eye: 0 });
  await $(C.wait(600));
  return true;
}

async function gvGirl(X) {
  const { C, at, x } = X, end = x(at.cw - 14), girl = gvFigure(X, "girl", Math.max(GV_TURN, (at.cw - at.at.girlAlone) / 4));
  await $(C.wait(1200));
  await $(gvCome(X, girl, end, x(at.at.girlAlone), -1));
  await $(C.wait(900));
  C.pose(girl, 5, -1); // she lifts her chin as he lifts his
  await $(gvChin(X, 1, 300));
  await $(C.wait(1600));
  await $(gvChin(X, 2, 300)); // a little more
  await $(C.wait(1200));
  C.pose(girl, 9, -1); // straight up at the sky
  await $(C.wait(2600));
  C.pose(girl, 10, -1); // and sits down
  C.run.fx(girl.el.sq, [{ transform: "translateY(-6px)" }, { transform: "translateY(0px)" }], { duration: 260, easing: "ease-in" });
  await $(C.wait(1000));
  await $(gvEar(X, 2));
  await $(C.wait(2000));
  C.pose(girl, 5, -1);
  await $(C.wait(900));
  await $(gvGo(X, girl, end));
  await $(gvChin(X, 0, 400));
  await $(C.wait(700));
  return true;
}

async function gvWatch(X) {
  const { C, S, run, at, x } = X, mid = (at.fl + at.fr) / 2;
  const speed = Math.max(24, (at.cw / 2) / 7), man = gvFigure(X, "watch", speed);
  man.cycle = 760;
  await $(C.wait(900));
  await $(gvCome(X, man, x(14), x(mid), 1));
  await $(C.wait(700));
  C.pose(man, 5, 1);
  await $(C.wait(1800));
  for (let i = 0; i < 2; i++) { // he nods
    C.pose(man, 6, 1);
    await $(C.wait(600));
    C.pose(man, 5, 1);
    await $(C.wait(450));
  }
  C.pose(man, 4, 1);
  man.mute = true; // no breath over the mark: the last wisp is gone first
  await $(C.wait(1100));
  run.wear(man.el, S.say, 34, 12, "say"); // good night
  C.pose(man, 4, 1);
  await $(C.wait(1500));
  man.el.querySelector('[data-look="say"]')?.remove();
  man.mute = false;
  await $(C.wait(400));
  await $(Promise.all([
    safe(() => gvGo(X, man, x(at.cw - 14))),
    safe(async () => { // behind him the goat lets his head sink and shuts his eye
      await $(C.wait(1200));
      await $(gvChin(X, -2, 600));
      gvSet(X.d, { eye: 4 });
      await $(C.wait(3500));
      return true;
    }),
  ]));
  await $(C.wait(1200));
  return true;
}

async function gvLastStraw(X) {
  const { C, S, at, x, L } = X, end = x(at.cw - 14), legX = x(at.leg), over = x(at.fr + 14), speed = Math.max(GV_TURN, (at.cw - at.leg) / 4.5);
  const he = gvFigure(X, "he", speed), she = gvFigure(X, "she", speed);
  she.who = "sheCarry"; // her arms are round the sheaf
  C.swap(she, S[she.who + gvVariant(X.P, 1)]);
  const carry = () => wearFrame(she.el, S.sheaf, she.w / 2 + 14 - S.sheaf.w / 2, she.h - 38, "sheaf");
  carry();
  const come = async (a, to, wait) => {
    await $(C.wait(wait));
    C.place(a, end, X.y, -1);
    gvFace(X, a, 4, -1);
    await $(gvFade(X, a.el, 1));
    gvFace(X, a, -1, -1);
    await $(C.walk(a, L, over));
    await $(C.jump(a, x(at.fr - 16), X.y, 18, 0, 620)); // over the fence
    gvFace(X, a, -1, -1);
    await $(C.walk(a, L, to));
    gvFace(X, a, 4, to > legX ? -1 : 1);
    return true;
  };
  await $(C.wait(600));
  await $(Promise.all([safe(() => come(he, legX - 16, 0)), safe(() => come(she, legX + 16, 44000 / speed))]));
  await $(C.wait(300));
  gvSet(X.d, { eye: 3, pose: GV.low });
  X.chin = -1;
  // the sheaf leaves her arms for his leg where it is, with four hands on it
  he.mute = she.mute = true; // no breath across the hands
  she.who = "she";
  C.swap(she, S[she.who + gvVariant(X.P, -1)]);
  C.pose(he, 6, 1);
  C.pose(she, 6, -1);
  she.el.querySelector('[data-look="sheaf"]')?.remove();
  gvSet(X.d, { sheaf: true });
  for (let i = 0; i < 9; i++) {
    C.pose(he, i % 2 ? 7 : 6, 1);
    C.pose(she, i % 2 ? 6 : 7, -1);
    await $(C.wait(700));
  }
  gvSet(X.d, { patch: false });
  let pressed = null;
  for (let i = 0; i < 6; i++) { // they pat it, and it goes flat into his leg under their hands
    if (i === 2) pressed = fadeFrame(X.run, X.d, false, 1600, "sheaf");
    C.pose(i % 2 ? he : she, 7, i % 2 ? 1 : -1);
    C.pose(i % 2 ? she : he, 6, i % 2 ? -1 : 1);
    await $(C.wait(400));
  }
  await $(pressed);
  await $(C.wait(500));
  const leave = async (a, wait) => {
    await $(C.wait(wait));
    gvFace(X, a, 4, 1);
    gvFace(X, a, -1, 1);
    await $(C.walk(a, L, x(at.fr - 16)));
    await $(C.jump(a, over, X.y, 18, 0, 620));
    return gvGo(X, a, end);
  };
  await $(Promise.all([safe(() => leave(she, 0)), safe(() => leave(he, 900))]));
  gvSet(X.d, { eye: 0 });
  await $(gvChin(X, 0, 300));
  await $(C.wait(600));
  return true;
}

// No card for him: the mother and the girl go along the bottom of the screen,
// the girl with a small straw goat; she holds it up high and its chin goes up.
async function gvStroll(X) {
  const { C, S, L } = X, vw = innerWidth, speed = Math.max(GV_TURN, vw / 13), mid = Math.round(vw * 0.52);
  const girl = gvFigure(X, "girl", speed), mother = gvFigure(X, "mother", speed);
  let box = null;
  const hold = (dx, dy, f) => { box?.remove(); box = wearFrame(girl.el, S.goatlet, girl.w / 2 + dx - S.goatlet.w / 2, girl.h - 2 - dy - S.goatlet.h, "goatlet", f); };
  hold(-11, 5, 0);
  [[girl, 0], [mother, -38]].forEach(([a, dx]) => { C.place(a, -30 + dx + 8, X.y, 1); a.el.style.opacity = "1"; gvFace(X, a, -1, 1); });
  await $(Promise.all([C.walk(girl, null, mid), C.walk(mother, null, mid - 38)]));
  gvFace(X, girl, 4, 1); gvFace(X, mother, 4, 1);
  await $(C.wait(800));
  C.pose(girl, 11, 1); hold(12, 14, 0);
  await $(C.wait(350));
  C.pose(girl, 8, 1); hold(12, 28, 0);
  C.pose(mother, 5, 1);
  await $(C.wait(1600));
  hold(12, 28, 1); // the little chin goes up
  await $(C.wait(3200));
  hold(12, 28, 0);
  await $(C.wait(600));
  C.pose(girl, 11, 1); hold(12, 14, 0);
  await $(C.wait(350));
  C.pose(girl, 4, 1); hold(-11, 5, 0);
  C.pose(mother, 4, 1);
  await $(C.wait(500));
  gvFace(X, girl, -1, 1); gvFace(X, mother, -1, 1);
  await $(Promise.all([C.walk(girl, null, vw + 68), C.walk(mother, null, vw + 30)]));
  return true;
}

async function gavlebocken(run, ctx) {
  if (!(await run.settle(800))) return;
  const P = planOf(ctx), S = gvSprites(), D = diaryOf(run, "gavlebocken", {});
  // in turn: the next of the phase's scenes; the snow grows with each sequence
  const turn = D.st.turn || 0, scene = P.scenes[P.scenes.length > 1 ? turn % P.scenes.length : 0];
  if (P.scenes.length > 1) diaryMark(D, "turn", turn + 1);
  const snow = P.snow ? Math.min(3, (D.st.snow || 0) + 1) : D.st.snow || 0;
  const patch = P.smallHours || scene === "last-straw";
  const state = { pose: GV.level, eye: 0, ear: 0, wind: P.wind, fog: P.fog, wet: P.wet, hot: P.hot, sheaf: false, patch, snow: P.hot ? 0 : snow };
  const had = run.gvDecor && !run.gvDecor.dead;
  const G = gvGoat(run, state);
  if (G) {
    // a change from the last sequence comes by a cross-fade
    if (had && G.d.data.patch !== patch) await fadeFrame(run, G.d, patch, 900, "patch");
    if (P.snow) diaryMark(D, "snow", snow);
    if (G.d.data.snow !== state.snow) await fadeFrame(run, G.d, state.snow, 1500, "snow");
  }
  const L = G ? cardLeg(G.card, 1, 8) : edgeLeg(1, 40);
  return castPass(run, { legs: G ? [L] : null, speed: GV_TURN, cycle: 520, stand: 4 }, async (C) => {
    const X = { run, ctx, P, S, C, L, y: L.y, look: LOOKS.of(ctx), chin: 0, d: G && G.d };
    if (!G) return gvStroll(X);
    X.at = { ...G.at, cw: G.card.width };
    X.x = (v) => G.card.l + v;
    try {
      await (scene === "watch" ? gvWatch(X) : scene === "girl" ? gvGirl(X) : scene === "last-straw" ? gvLastStraw(X) : gvGather(X));
    } finally {
      gvSet(G.d, { pose: GV.level, eye: 0, ear: 0, sheaf: false, patch: patch && scene !== "last-straw" });
    }
    return true;
  });
}

defineSeason({
  id: "gavlebocken-se",
  name: "Gävlebocken",
  since: "0.3.7",
  cultures: ["sweden"],
  region: "Gästrikland",
  date: DATE.weekdaysBefore(12, 25, 0, [4]),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: gavlebocken,
  art: GV_ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "morning" },
    decor: { name: "the straw goat", id: "gv-goat", min: 1 },
  },
  internals: { GV, GV_ART, GV_POSES, GV_SIZES, GV_CAST, sceneOf, planOf, stageOf, gvVariant, gvSpots, gvSprites },
});

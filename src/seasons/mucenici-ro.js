// mucenici-ro: Mucenicii (9 March: at dawn a grandmother shapes figures of eight from dough; in the morning the yard rubbish is swept into a small fire, then grandfather and child beat the ground with sticks to call the warmth; in the afternoon the plough comes to the gate with a braided loaf and the pastries are brushed or ladled into bowls; at dusk the three eat; at night the ash glows and a cat sits by)
//
// The beating, the fire, the plough and the pastries are the custom's; who does
// which, the meal, the cat and the oxen's sniff are the show's own. No drink, no
// church, no martyrs drawn; the pastries are food and have no faces; nobody
// jumps the fire and nobody stands near it once it burns.

// ---- art
const MU_PAL = {
  ...PAL, J: "#57525f", C: "#2d2a33", D: "#383a47", G: "#cfccc3", H: "#94485a", B: "#e9e3d3", K: "#41364f", A: "#d6c9a2",
  R: "#d2462f", T: "#3f4d6e", a: "#5a3a22", q: "#b98a4c", Q: "#6b4a2a", M: "#7d879c", m: "#d5dae4", F: "#ffd23a", E: "#ee7a2a",
  P: "#ece5d2", p: "#c4b597", X: "#b8684a", x: "#8c4632", V: "#8e8f96", v: "#6f7077", Z: "#c9bfae", z: "#9e9484",
  1: "#e0a03c", 2: "#f7cf72", 3: "#8a5522", 4: "#f3e6bd", 5: "#e8dcc4", 6: "#a9c9e8", 7: "#dfeaf6", 8: "#4a5573", 9: "#8d97a8", y: "#8f7f6c", Y: "#675a4b",
};

// ---- the people: one builder, facing right. Poses are hands (x, y) from the
// body's middle and the top of the head, a head tilt, the eyes and the legs.
const LEGS = [
  [[-2, -3], [2, 3]], [[0, -1], [0, 1]], [[2, 3], [-2, -3]], [[0, 1], [0, -1]],
];
// [name, legs (-1 standing), near hand, far hand, extra]
const POSES = [
  ["w0", 0], ["w1", 1], ["w2", 2], ["w3", 3],
  ["stand", -1],
  ["s0", 0, [6, 12], null, { stick: "rest" }], ["s1", 2, [6, 12], null, { stick: "rest" }],
  ["rest", -1, [6, 12], null, { stick: "rest" }],
  ["hit", -1, [6, 13], [4, 13], { stick: "hit", hd: [1, 1] }],
  ["raise", -1, [7, 8], [5, 9], { stick: "raise" }],
  ["over", -1, [8, -3], [-7, -3], { stick: "over" }],
  ["down", -1, [6, 12], null, { stick: "rest", hd: [2, 2], eye: "down" }],
  ["look", -1, [6, 12], [6, 0], { stick: "rest", hd: [-2, 0], eye: "up" }],
  ["nodA", -1, [6, 12], null, { stick: "rest", hd: [3, 3], eye: "down" }],
  ["shrug", -1, [9, 8], [-8, 8], { stick: "level", hd: [0, 1] }],
  ["laugh", -1, [4, 13], null, { hd: [-2, 0], eye: "shut", mouth: 1, stick: "behind" }],
  ["finger", -1, [8, 0], [-5, 13], { stick: "far", finger: 1, hd: [-1, 0], eye: "up" }],
  ["hood", -1, [5, 2], [-5, 2], { hd: [1, 2], eye: "down", stick: "behind" }],
  ["point", -1, [10, 8]],
  ["reach", -1, [9, 10]],
  ["hold", -1, [6, 11], [3, 12]],
  ["h0", 0, [6, 11]], ["h1", 2, [6, 11]],
  ["eat", -1, [5, 8], null, { mouth: 1 }],
  ["e0", 0, [5, 8], null, { mouth: 1 }], ["e1", 2, [5, 8], null, { mouth: 1 }],
  ["bend", -1, [9, 17], [7, 16], { hd: [3, 3], eye: "down" }],
  ["push", -1, [8, 12], [7, 12], { hd: [1, 1] }],
  ["p0", 0, [8, 12], [7, 12], { hd: [1, 1] }], ["p1", 2, [8, 12], [7, 12], { hd: [1, 1] }],
  ["swA", -1, [6, 12], [4, 10], { broom: 0, hd: [1, 1], eye: "down" }],
  ["swB", -1, [5, 13], [3, 11], { broom: 1, hd: [1, 1], eye: "down" }],
  ["b0", 0, [6, 11], null, { broom: 2 }], ["b1", 2, [6, 11], null, { broom: 2 }],
  ["broom", -1, [6, 11], null, { broom: 2 }],
  ["handsA", -1, [9, 9], [3, 9], { hd: [1, 1], eye: "down" }],
  ["handsB", -1, [8, 10], [2, 10], { hd: [1, 1], eye: "down" }],
  ["high", -1, [8, 9], [6, 10]],
  // a tray held at both its edges (standing, walking), and the ladle over a bowl
  ["carry", -1, [9, 14], [-9, 14]], ["c0", 0, [9, 14], [-9, 14]], ["c1", 2, [9, 14], [-9, 14]],
  ["pour", -1, [10, 6]],
  // the tray set down in front of her, to one side
  ["put", -1, [18, 13], [0, 13], { hd: [0, 1] }],
];
const POSE = Object.fromEntries(POSES.map((p, i) => [p[0], i]));
const DIMS = { gpa: { w: 26, h: 32, head: 0, sh: 9, hip: 16, k: 1 }, gran: { w: 26, h: 31, head: 0, sh: 9, hip: 15, k: 0.97 }, kid: { w: 22, h: 26, head: 0, sh: 8, hip: 12, k: 0.76 } };
function person(who, v, pose) {
  const [, legs, near0, far0, o = {}] = pose, d = DIMS[who], g = grid(d.w, d.h), [P, H, V] = pen(g);
  const kid = who === "kid", gran = who === "gran", cx = d.w >> 1, top = d.h - (kid ? 18 : gran ? 22 : 23);
  const scale = (p) => [Math.round(cx + p[0] * d.k), Math.round(top + p[1] * d.k)];
  const coat = v === "shirt" ? "B" : kid ? "R" : gran ? "B" : "J", sleeve = gran && v === "hood" ? "J" : coat;
  const hd = o.hd || [0, 0], hx = cx + Math.round(hd[0] * d.k), hy = top + Math.round(hd[1] * d.k);
  const near = scale(near0 || [1, d.hip - 2 + (kid ? 3 : 0)]), far = scale(far0 || [-4, d.hip - 2 + (kid ? 3 : 0)]);
  const sn = [cx + 2, top + d.sh], sf = [cx - 3, top + d.sh];
  const arm = (s, h) => {
    line(g, s[0], s[1], h[0], h[1], sleeve); line(g, s[0], s[1] + 1, h[0], h[1] + 1, sleeve);
    if (v === "shirt") line(g, (s[0] + h[0]) >> 1, ((s[1] + h[1]) >> 1) + 1, h[0], h[1], "s");
    H(h[0], h[0] + 1, h[1], "s"); H(h[0], h[0] + 1, h[1] + 1, "s");
  };
  // the stick: two pixels thick, hip height, always in a hand
  const len = kid ? 9 : 11, ground = d.h - 1, q = (x0, y0, x1, y1) => { line(g, x0, y0, x1, y1, "q"); line(g, x0 + 1, y0, x1 + 1, y1, "Q"); };
  const stick = () => {
    const n = near;
    if (o.stick === "rest") q(n[0], n[1] - 2, n[0] + 2, ground);
    else if (o.stick === "hit") q(n[0], n[1] - 1, n[0] + (kid ? 4 : 5), ground);
    else if (o.stick === "raise") q(n[0] - 1, n[1] + 2, n[0] + 4, n[1] - len + 3);
    else if (o.stick === "over") { const y = near[1]; H(far[0] - 2, near[0] + 3, y, "q"); H(far[0] - 2, near[0] + 3, y + 1, "Q"); }
    else if (o.stick === "level") q(n[0] - 2, n[1] + 1, n[0] + 4, n[1] - 2);
    else if (o.stick === "far") q(far[0], far[1] - 2, far[0] - 2, ground);
    else if (o.stick === "behind") q(cx - 6, top + d.sh + 2, cx - 8, ground);
  };
  arm(sf, far);
  if (o.stick === "far" || o.stick === "behind") stick();
  // legs and boots
  const hipY = top + d.hip, st = legs < 0 ? [[-1, -1], [1, 1]] : LEGS[legs];
  const leg = (x0, dx, ch) => {
    for (let y = hipY; y <= d.h - 1; y++) {
      const t = (y - hipY) / Math.max(1, d.h - 1 - hipY), x = Math.round(x0 + dx * t);
      if (y >= d.h - 2) H(x, x + (y === d.h - 1 ? 3 : 2), y, "k"); else H(x, x + 1, y, ch);
    }
  };
  const trou = kid ? "T" : "D";
  leg(cx - 3, legs < 0 ? -1 : st[0][0], trou); leg(cx + 1, legs < 0 ? 0 : st[1][0], trou);
  if (gran) { // the long dark skirt over the legs
    for (let y = hipY - 1; y <= d.h - 3; y++) { const s = y > hipY + 2 ? 1 : 0; H(cx - 4 - s, cx + 3 + s, y, "K"); }
  }
  // the body
  for (let y = top + 8 - (kid ? 1 : 0); y < hipY; y++) H(cx - 4, cx + 3, y, coat);
  if (!gran && v !== "shirt") { H(cx - 4, cx + 3, hipY, coat); V(cx + 1, top + d.sh, hipY, kid ? "d" : "C"); }
  if (v === "shirt" && !gran) { V(cx - 2, top + d.sh - 1, hipY - 1, "Q"); H(cx - 4, cx + 3, hipY - 1, "Q"); if (kid) for (let y = top + d.sh; y < hipY - 1; y++) H(cx - 4, cx + 3, y, "6"); }
  if (gran) {
    if (v === "hood") for (let y = top + 8; y < hipY; y++) H(cx - 4, cx + 3, y, "J");
    for (let y = hipY - 2; y <= d.h - 5; y++) H(cx - 1, cx + 3 + (y > hipY + 2 ? 1 : 0), y, "A");
    H(cx - 4, cx + 3, hipY - 2, "A");
  }
  // the head: two eyes and a mouth in every pose (a bowed one lies over the shoulder)
  const head = () => {
  for (let y = 3; y <= 7; y++) H(hx - 2, hx + 3, hy + y, "s");
  H(hx - 1, hx + 2, hy + 8, "s");
  const ey = hy + (o.eye === "up" ? 3 : o.eye === "down" ? 5 : 4);
  if (o.eye === "shut") { H(hx - 1, hx, ey, "a"); H(hx + 2, hx + 3, ey, "a"); }
  else { P(hx, ey, "k"); P(hx + 2, ey, "k"); }
  const my = hy + (o.eye === "up" ? 5 : 6) + (o.eye === "down" ? 1 : 0);
  H(hx, hx + 1, my, "d"); if (o.mouth) H(hx, hx + 2, my + 1, "d");
  if (v === "hood") {
    const c = gran ? "J" : coat;
    H(hx - 3, hx + 2, hy, c); H(hx - 4, hx + 3, hy + 1, c); H(hx - 4, hx + 4, hy + 2, c);
    for (let y = 3; y <= 8; y++) { H(hx - 4, hx - 3, hy + y, c); P(hx + 4, hy + y, c); }
    H(hx - 3, hx + 3, hy + 9, c);
  } else if (gran) {
    H(hx - 2, hx + 2, hy, "H"); H(hx - 3, hx + 3, hy + 1, "H"); H(hx - 4, hx + 4, hy + 2, "H");
    for (let y = 3; y <= 7; y++) H(hx - 4, hx - 3, hy + y, "H");
    H(hx - 4, hx - 2, hy + 8, "H"); P(hx - 5, hy + 8, "H"); P(hx - 5, hy + 9, "H");
  } else if (kid) {
    H(hx - 2, hx + 2, hy + 1, "a"); H(hx - 3, hx + 3, hy + 2, "a"); for (let y = 3; y <= 5; y++) H(hx - 3, hx - 2, hy + y, "a"); H(hx + 1, hx + 3, hy + 3, o.eye === "up" ? "s" : "a");
  } else {
    H(hx - 2, hx + 2, hy, "C"); H(hx - 3, hx + 3, hy + 1, "C"); H(hx - 3, hx + 5, hy + 2, "C");
    for (let y = 3; y <= 6; y++) H(hx - 3, hx - 2, hy + y, "G");
    H(hx - 1, hx + 3, hy + 8, "G");
  }
  };
  if (o.eye !== "down") head();
  // broom: handle in the hands, bristles on the ground (carried: upright)
  if (o.broom != null) {
    if (o.broom === 2) { line(g, near[0], near[1] + 4, near[0] + 1, near[1] - 8, "Q"); for (let y = 0; y < 5; y++) H(near[0] - 1 - (y > 1 ? 1 : 0), near[0] + 2 + (y > 1 ? 1 : 0), near[1] + 4 + y, y === 0 ? "Q" : "1"); }
    else { const bx = near[0] + 3 + o.broom * 3; line(g, far[0], far[1] - 2, bx, d.h - 6, "Q"); for (let y = 0; y < 5; y++) H(bx - 1 - (y >> 1), bx + 2 + (y >> 1), d.h - 5 + y, y === 0 ? "Q" : "1"); }
  }
  if (o.stick && o.stick !== "far" && o.stick !== "behind") stick();
  arm(sn, near);
  if (o.stick === "over") arm(sf, far);
  if (o.eye === "down") head();
  if (o.finger) { P(near[0] + 1, near[1] - 1, "s"); P(near[0] + 1, near[1] - 2, "s"); P(near[0] + 1, near[1] - 3, "s"); }
  return out(g);
}
const FIGS = { gpa: ["gpa", ""], gpaShirt: ["gpa", "shirt"], gpaHood: ["gpa", "hood"], kid: ["kid", ""], kidShirt: ["kid", "shirt"], kidHood: ["kid", "hood"], gran: ["gran", ""], granHood: ["gran", "hood"] };
const SHEETS = Object.fromEntries(Object.entries(FIGS).map(([n, [who, v]]) => [n, POSES.map((p) => person(who, v, p))]));
// where a pose's hand is, in the actor's box (screen px)
function handAt(who, name, far = false) {
  const p = POSES[POSE[name]], d = DIMS[who], kid = who === "kid", top = d.h - (kid ? 18 : who === "gran" ? 22 : 23);
  const h = (far ? p[3] : p[2]) || [far ? -4 : 1, d.hip - 2 + (kid ? 3 : 0)];
  return [(Math.round((d.w >> 1) + h[0] * d.k) + 2) * 2, (Math.round(top + h[1] * d.k) + 2) * 2];
}

// ---- things
const ring = (g, cx, cy, rx, ry, ch) => {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
    const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2, inner = ((x - cx) / Math.max(0.6, rx - 1.7)) ** 2 + ((y - cy) / Math.max(0.6, ry - 1.7)) ** 2;
    if (d <= 1.12 && inner > 1) px(g, x, y, ch);
  }
};
const lay = (w, h, f) => { const g = grid(w, h); f(g, ...pen(g)); return out(g); };
// a pastry standing (in a hand): two closed loops, one above the other
const mucUp = lay(9, 13, (g, P) => { ring(g, 4, 3, 3.6, 3, "1"); ring(g, 4, 9, 3.6, 3, "1"); P(2, 1, "2"); P(3, 1, "2"); P(2, 7, "2"); P(5, 6, "3"); P(1, 4, "3"); P(6, 11, "3"); });
// lying flat on the table, dough or baked
const eight = (g, x, y, c, hi, sp) => { ring(g, x + 3, y + 2, 3.2, 2.4, c); ring(g, x + 8, y + 2, 3.2, 2.4, c); px(g, x + 2, y, hi); px(g, x + 8, y, hi); if (sp) { px(g, x + 4, y + 4, sp); px(g, x + 9, y + 1, sp); px(g, x + 1, y + 2, sp); } };
const DOUGH = [
  lay(26, 9, (g, P, H) => { for (let y = 3; y <= 8; y++) H(8 + (y === 3 || y === 8 ? 2 : 0), 18 - (y === 3 || y === 8 ? 2 : 0), y, "4"); H(10, 13, 4, "n"); }),
  lay(26, 9, (g, P, H) => { H(2, 23, 5, "4"); H(1, 24, 6, "4"); H(1, 24, 7, "4"); H(2, 23, 8, "p"); H(3, 14, 5, "n"); }),
  lay(26, 9, (g) => { ring(g, 7.5, 4, 6, 4.2, "4"); ring(g, 18, 4, 6, 4.2, "4"); }),
];
// the tray, tilted towards us: count pastries on it in rows of four (the front
// row first), each a figure of eight lying, 7 px long
const TW = 39, TH = 22;
const trayBody = (g, P, H, count, c, lo, hi, sp) => {
  for (let y = 0; y < TH; y++) { H(2, 36, y, y === 0 || y === TH - 1 ? "V" : "C"); P(2, y, "V"); P(36, y, "V"); }
  const n = Math.min(20, count);
  for (let i = 0; i < n; i++) {
    const x = 4 + (i % 4) * 8, y = 17 - Math.floor(i / 4) * 4;
    H(x + 1, x + 2, y, c); H(x + 4, x + 5, y, c);
    for (const dx of [0, 3, 6]) P(x + dx, y + 1, c);
    H(x + 1, x + 2, y + 2, lo); H(x + 4, x + 5, y + 2, lo);
    if (hi) { P(x + 1, y, hi); P(x + 5, y, hi); }
    if (sp) { P(x + 3, y + 1, sp); P(x + 5, y + 2, "n"); }
  }
};
// a hand at each edge, through a folded cloth
const grips = (g, P, H) => {
  for (const x of [0, 35]) { for (let y = 8; y <= 15; y++) H(x, x + 3, y, y === 10 || y === 14 ? "H" : "n"); H(x + (x ? 0 : 1), x + (x ? 2 : 3), 11, "s"); H(x + (x ? 0 : 1), x + (x ? 2 : 3), 12, "s"); }
};
const tray = (count, c, lo, hi, sp) => lay(TW, TH, (g, P, H) => trayBody(g, P, H, count, c, lo, hi, sp));
const TRAY = [...Array.from({ length: 21 }, (_, n) => tray(n, "4", "4")), tray(20, "1", "1"), tray(20, "1", "1", "2"), tray(20, "1", "1", "2", "3")];
const BAKED = 21;
const TRAYHELD = lay(TW, TH, (g, P, H) => { trayBody(g, P, H, 20, "1", "1"); grips(g, P, H); });
const MITTS = lay(TW, TH, (g, P, H) => grips(g, P, H));
// a deep bowl seen a little from above: a flat pale broth, tiny eights in it
const bowl = (fill) => lay(18, 12, (g, P, H) => {
  H(4, 13, 0, "x"); H(2, 15, 1, "x"); H(1, 16, 2, "x"); H(1, 16, 3, "x"); H(1, 16, 4, "x"); H(2, 15, 5, "x"); H(4, 13, 6, "x");
  const b = fill ? "4" : "8";
  H(4, 13, 1, b); H(2, 15, 2, b); H(2, 15, 3, b); H(2, 15, 4, b); H(4, 13, 5, b);
  for (let y = 7; y <= 11; y++) { const s = [1, 1, 2, 3, 5][y - 7]; H(s, 17 - s, y, y === 11 ? "x" : "X"); }
  H(1, 1, 5, "X"); H(16, 16, 5, "X"); H(1, 3, 6, "X"); H(14, 16, 6, "X");
  const small = (x, y) => { H(x, x + 4, y, "1"); for (const dx of [0, 2, 4]) P(x + dx, y + 1, "1"); H(x, x + 4, y + 2, "1"); };
  if (fill) small(3, 2);
  if (fill > 1) { small(10, 2); for (const [x, y] of [[8, 1], [9, 4], [13, 5], [5, 5]]) P(x, y, "3"); }
});
const POT = lay(26, 16, (g, P, H, V) => { for (let y = 3; y <= 15; y++) H(3 + (y > 13 ? 2 : 0), 22 - (y > 13 ? 2 : 0), y, "C"); H(2, 23, 2, "v"); H(4, 21, 3, "4"); H(1, 2, 6, "v"); H(23, 24, 6, "v"); V(6, 6, 11, "v"); });
// in her hand: the ladle's handle runs forward to the cup, the brush slants down
const LADLE = lay(16, 10, (g, P, H) => { line(g, 0, 1, 11, 3, "v"); line(g, 0, 0, 11, 2, "V"); H(9, 15, 3, "V"); H(9, 15, 4, "4"); H(9, 15, 5, "v"); H(10, 14, 6, "v"); H(11, 13, 7, "v"); });
const BRUSH = lay(18, 12, (g, P, H) => { for (let i = 0; i < 2; i++) line(g, 0, i, 11, 6 + i, "q"); line(g, 0, 2, 11, 8, "n"); H(9, 15, 7, "x"); H(9, 16, 8, "X"); for (let y = 9; y <= 11; y++) H(9, 17, y, "n"); for (const x of [11, 14, 16]) P(x, 11, "C"); });
const SPOON = lay(7, 11, (g, P, H, V) => { V(3, 4, 10, "v"); H(2, 4, 0, "v"); H(1, 5, 1, "v"); H(1, 5, 2, "v"); H(2, 4, 3, "v"); });
const plate = (n) => lay(40, 20, (g, P, H) => {
  H(2, 37, 16, "n"); H(1, 38, 17, "n"); H(5, 34, 18, "6"); H(9, 30, 19, "6");
  [[4, 11], [16, 11], [27, 11], [10, 6], [21, 6], [16, 1]].slice(0, n).forEach(([x, y]) => eight(g, x, y, "1", "2", "3"));
});
const PLATE = [plate(6), plate(4), plate(3)];
const TABLE = lay(46, 10, (g, P, H, V) => { H(0, 45, 1, "q"); H(0, 45, 2, "q"); H(0, 45, 3, "Q"); for (const x of [3, 4, 41, 42]) V(x, 4, 9, "Q"); H(5, 40, 4, "n"); H(5, 40, 5, "H"); });
const oven = (open, full) => lay(20, 24, (g, P, H, V) => {
  for (let y = 4; y <= 23; y++) H(1, 18, y, "P"); H(0, 19, 3, "p"); H(0, 19, 23, "p"); H(6, 13, 0, "x"); for (let y = 0; y < 3; y++) H(7, 12, y, "X");
  H(4, 15, 9, "v"); for (let y = 10; y <= 17; y++) H(4, 15, y, open ? "C" : "V"); H(4, 15, 18, "v");
  if (open) { H(5, 14, 16, "E"); H(7, 12, 17, "F"); if (full) { H(4, 15, 13, "V"); H(4, 15, 14, "C"); for (const x of [5, 8, 11, 14]) { P(x, 12, "1"); P(x - 1, 13, "1"); } } } else { H(8, 11, 12, "k"); H(6, 13, 21, "p"); }
});
const OVEN = [oven(false), oven(true), oven(true, true)];
// the window: the real weather, by day and by evening
const WIN_FAMS = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog"];
const window_ = (fam, late) => lay(18, 16, (g, P, H, V) => {
  const sky = late ? "8" : fam === "storm" || fam === "rain" ? "9" : fam === "cloudy" || fam === "snow" ? "m" : fam === "fog" ? "5" : "6";
  for (let y = 0; y < 16; y++) H(0, 17, y, sky);
  const cloud = (x, y, c) => { H(x + 1, x + 4, y, c); H(x, x + 6, y + 1, c); };
  if (fam === "clear" || fam === "partly") { if (late) { P(4, 3, "F"); P(13, 5, "F"); P(11, 2, "n"); } else { H(11, 13, 3, "F"); H(10, 14, 4, "F"); H(11, 13, 5, "F"); } }
  if (fam === "partly" || fam === "cloudy") { cloud(2, 4, "n"); if (fam === "cloudy") cloud(9, 8, "n"); }
  if (fam === "rain" || fam === "storm") { cloud(2, 2, "v"); cloud(9, 3, "v"); for (let x = 2; x < 17; x += 3) { line(g, x, 7 + (x % 2), x - 1, 10 + (x % 2), "u"); line(g, x, 12, x - 1, 14, "u"); } }
  if (fam === "storm") { line(g, 12, 6, 9, 10, "F"); line(g, 9, 10, 11, 10, "F"); line(g, 11, 10, 8, 14, "F"); }
  if (fam === "snow") for (const [x, y] of [[2, 3], [6, 7], [11, 2], [14, 9], [4, 12], [12, 13], [15, 4]]) P(x, y, "n");
  if (fam === "fog") for (const y of [4, 8, 12]) H(1, 14, y, "n");
  H(0, 17, 0, "Q"); H(0, 17, 15, "Q"); V(0, 0, 15, "Q"); V(17, 0, 15, "Q"); V(8, 0, 15, "Q"); V(9, 0, 15, "Q");
});
const WINDOW = [false, true].flatMap((late) => WIN_FAMS.map((f) => window_(f, late)));
const LAMP = lay(8, 12, (g, P, H, V) => { V(3, 0, 2, "k"); H(2, 4, 3, "v"); H(2, 4, 4, "F"); H(1, 5, 5, "F"); H(1, 5, 6, "2"); H(2, 4, 7, "v"); H(1, 5, 8, "v"); });
const wall = (open) => lay(20, 30, (g, P, H, V) => {
  for (let y = 6; y < 30; y++) H(1, 18, y, "P"); for (let y = 0; y < 6; y++) H(Math.max(0, 2 - (y >> 1)), 19 - Math.max(0, 2 - (y >> 1)), y, y % 2 ? "x" : "X");
  V(1, 6, 29, "p"); V(18, 6, 29, "p"); H(1, 18, 29, "p");
  for (let y = 10; y < 30; y++) H(5, 14, y, open ? "C" : "Q"); H(4, 15, 9, "q"); V(4, 10, 29, "q"); V(15, 10, 29, "q");
  if (open) for (let y = 10; y < 30; y++) H(5, 6, y, "Q"); else { V(8, 11, 28, "a"); V(11, 11, 28, "a"); P(13, 20, "F"); }
});
const WALL = [wall(false), wall(true)];
const BROOM = lay(8, 22, (g, P, H) => { line(g, 5, 0, 3, 16, "Q"); H(2, 4, 16, "Q"); for (let y = 17; y < 22; y++) H(y > 18 ? 0 : 1, y > 18 ? 6 : 5, y, "1"); });
const TWIG = lay(9, 10, (g, P, H) => { line(g, 0, 9, 5, 5, "Q"); line(g, 0, 8, 5, 4, "Q"); H(5, 6, 0, "E"); H(4, 7, 1, "E"); H(4, 7, 2, "F"); H(4, 7, 3, "F"); H(5, 6, 4, "E"); P(3, 3, "a"); });
// the yard fire: 0 strewn twigs, 1 half swept, 2 heap, 3 burning, 4 low, 5 grey with a glow, 6 smoking
const FIRE_STATE = { none: -1, strewn: 0, half: 1, heap: 2, lit: 3, low: 4, grey: 5, smoke: 6 };
const fire = (s, lean) => lay(30, 32, (g, P, H) => {
  const G = 31, sticks = (x0, x1, y) => { line(g, x0, G, x1, y, "Q"); line(g, x1, G, x0, y + 1, "q"); };
  if (s === 0) for (const x of [1, 8, 17, 24]) { line(g, x, G, x + 5, G - 2, "Q"); line(g, x + 1, G - 2, x + 4, G, "q"); }
  if (s === 1) { sticks(6, 18, G - 3); line(g, 1, G, 6, G - 2, "q"); line(g, 22, G, 28, G - 1, "Q"); }
  if (s === 2 || s === 3 || s === 6) { sticks(8, 21, G - 3); sticks(11, 18, G - 4); H(8, 21, G, "a"); for (const x of [9, 13, 18, 21]) P(x, G - 4, "1"); }
  if (s === 3 || s === 4) {
    if (s === 4) { sticks(9, 21, G - 2); H(9, 21, G, "a"); }
    const h = s === 3 ? 6 : 3;
    for (const [x, k, w] of [[11, 0.7, 2], [15, 1, 3], [19, 0.6, 2]]) for (let j = 0; j < Math.round(h * k); j++) { const half = Math.max(0, Math.round(w * (1 - j / (h * k)))); H(x - half, x + half, G - 1 - j, "E"); if (half) H(x - half + 1, x + half - 1, G - 1 - j, "F"); }
  }
  if (s === 5) { for (let y = 0; y < 5; y++) H(7 + y * 1 - 0, 22 - y, G - y, y % 2 ? "V" : "v"); H(12, 14, G - 2, "E"); H(17, 18, G - 1, "E"); P(10, G, "F"); P(20, G, "E"); }
  if (s === 3 || s === 4 || s === 6 || s === 5) { // one thin line of smoke, leaning with the wind
    const from = s === 3 ? G - 8 : s === 4 ? G - 5 : s === 6 ? G - 5 : G - 6, to = s === 5 ? from - 6 : 2;
    for (let y = from; y >= to; y--) { const t = from - y, x = 14 + Math.round(Math.sin(t / 2.6) * 1.6 + t * (lean ? 0.55 : 0.08)); H(x, x + 1, y, t % 6 < 3 ? "m" : "9"); }
  }
});
const FIRE = [false, true].flatMap((lean) => Array.from({ length: 7 }, (_, s) => fire(s, lean)));
const LEANTO = lay(34, 34, (g, P, H, V) => { for (let y = 0; y < 4; y++) H(y > 1 ? 0 : 2 - y, y > 1 ? 33 : 31 + y, y, y % 2 ? "x" : "X"); H(0, 33, 4, "Q"); for (const x of [2, 30]) { V(x, 5, 33, "Q"); V(x + 1, 5, 33, "q"); } });
const plough = (snow) => lay(32, 16, (g, P, H, V) => {
  line(g, 4, 9, 24, 7, "Q"); line(g, 4, 10, 24, 8, "Q"); // the beam
  line(g, 22, 8, 31, 3, "q"); line(g, 23, 9, 31, 5, "q"); line(g, 17, 8, 27, 2, "Q"); H(29, 31, 3, "Q"); H(25, 28, 2, "Q"); // two handles
  for (let y = 9; y <= 15; y++) H(14 - (y - 9), 18, y, y === 15 ? "v" : "V"); V(18, 7, 12, "Q"); // the share
  ring(g, 4, 12, 3.2, 3.2, "a"); P(4, 12, "q"); // the small front wheel
  if (snow) { H(5, 22, 6, "n"); H(6, 20, 7, "7"); H(27, 31, 2, "n"); H(2, 6, 8, "n"); }
});
const PLOUGH = [plough(false), plough(true)];
const GATE = lay(20, 20, (g, P, H, V) => { for (const x of [1, 16]) { V(x, 1, 19, "Q"); V(x + 1, 1, 19, "q"); V(x + 2, 1, 19, "Q"); } H(4, 15, 6, "q"); H(4, 15, 7, "Q"); H(4, 15, 13, "q"); H(4, 15, 14, "Q"); line(g, 4, 13, 15, 7, "Q"); });
const LOAF = lay(11, 18, (g, P) => { ring(g, 5, 4, 4.6, 4.2, "1"); ring(g, 5, 12.5, 5, 4.8, "1"); for (const [x, y] of [[3, 0], [7, 1], [1, 3], [9, 5], [2, 7], [7, 8], [1, 11], [9, 14], [3, 16], [6, 17]]) P(x, y, "3"); for (const [x, y] of [[6, 0], [1, 5], [2, 9]]) P(x, y, "2"); });
// the yoked pair, facing left: the darker ox a step further off and ahead, the
// pale one nearer; each with its head, its horns and four legs. 0 and 1 the
// walk, 2 the leading head turned down to sniff
const oxen = (f) => lay(44, 24, (g, P, H, V) => {
  const ox = (bx, by, foot, body, shade, hx, hy) => {
    for (let y = 0; y < 7; y++) H(bx + (y === 0 ? 1 : 0), bx + 15 - (y === 0 || y === 6 ? 1 : 0), by + y, body);
    for (const [x, i] of [[1, 0], [5, 1], [10, 1], [14, 0]]) { const s = f === 2 ? 0 : (i + f) % 2; V(bx + x + s, by + 7, foot, i ? shade : body); H(bx + x + s - 1, bx + x + s, foot, "k"); }
    line(g, bx + 16, by + 1, bx + 17, by + 7, shade);
    for (let k = 0; k < 4; k++) line(g, hx + 5, hy + 1 + k, bx + 1, by + 1 + k, body);
    for (let y = 0; y < 7; y++) H(hx + (y > 4 ? 0 : 1), hx + (y > 4 ? 4 : 6), hy + y, body);
    P(hx + 3, hy + 2, "k"); H(hx, hx + 1, hy + 5, shade); P(hx + 1, hy + 6, "k");
    line(g, hx + 2, hy, hx, hy - 2, "5"); line(g, hx + 5, hy, hx + 7, hy - 2, "5"); H(hx + 6, hx + 8, hy + 2, shade);
  };
  ox(7, 4, 19, "y", "Y", 0, f === 2 ? 11 : 3);
  ox(25, 10, 23, "Z", "z", 17, 9);
  line(g, 7, 4, 25, 10, "Q"); line(g, 7, 5, 25, 11, "q");
});
const OXEN = [oxen(0), oxen(1), oxen(2)];
const CAT = [
  lay(14, 12, (g, P, H) => { for (let y = 5; y <= 11; y++) H(y < 7 ? 3 : 2, 10, y, "V"); for (let y = 2; y <= 6; y++) H(6, 12, y, "V"); P(6, 0, "V"); H(6, 7, 1, "V"); P(12, 0, "V"); H(11, 12, 1, "V"); H(8, 10, 1, "V"); H(7, 8, 4, "k"); H(10, 11, 4, "k"); P(9, 5, "d"); H(0, 3, 11, "v"); H(0, 1, 10, "v"); H(8, 9, 11, "m"); }),
];
const puffArt = (c, e) => lay(14, 9, (g, P, H) => { H(4, 9, 1, c); H(2, 11, 2, c); for (let y = 3; y <= 6; y++) H(1, 12, y, c); H(3, 10, 7, c); H(1, 3, 6, e); H(9, 12, 7, e); H(5, 8, 0, e); });
const PUFF = [puffArt("m", "9"), puffArt("n", "6")];
// a round puff of breath, white with a blue-grey edge
const BREATH = lay(11, 8, (g, P, H) => {
  H(3, 7, 0, "9"); H(1, 2, 1, "9"); H(3, 7, 1, "n"); H(8, 9, 1, "9");
  for (let y = 2; y <= 5; y++) { P(0, y, "9"); H(1, 9, y, y === 5 ? "7" : "n"); P(10, y, "9"); }
  H(1, 2, 6, "9"); H(3, 7, 6, "7"); H(8, 9, 6, "9"); H(3, 7, 7, "9");
});
const MARKS = lay(9, 9, (g) => { line(g, 1, 2, 6, 0, "8"); line(g, 2, 4, 8, 4, "8"); line(g, 1, 6, 6, 8, "8"); });
const FROST = ["7..n.7n..7.n.n7..n7.n..7", "nn7nnnn7nnnn7nnn7nnnnn7n", "6n6.n66n.6n6.6n6n.66n6.6"];
// the two coats laid aside: the old man's, and the child's folded on it, each with a sleeve out
const HEAP = lay(24, 10, (g, P, H) => {
  H(4, 17, 4, "J"); H(2, 19, 5, "J"); H(2, 19, 6, "J"); H(2, 19, 7, "C"); H(2, 19, 8, "J"); H(0, 4, 8, "J"); H(0, 3, 9, "J"); P(0, 9, "s");
  H(9, 17, 1, "R"); H(8, 19, 2, "R"); H(8, 19, 3, "R"); H(10, 16, 4, "d"); H(18, 22, 4, "R"); H(20, 23, 5, "R"); P(11, 2, "F"); P(11, 3, "F");
});
const art = (frames, o) => ({ frames, pal: MU_PAL, ...o });
const small = (frames, o) => art(frames, { scale: 1, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(SHEETS).map(([n, f]) => [n, art(f)])),
  ...Object.fromEntries(Object.entries(SHEETS).map(([n, f]) => [`${n}Snow`, art(snowTop(f, { rel: true, maxRow: 2, skip: "qQ1s" }), { ring: false })])),
  muc: small([mucUp]), dough: small(DOUGH), tray: small(TRAY), bowl: small([bowl(0), bowl(1), bowl(2)]), pot: small([POT]), ladle: small([LADLE]),
  brush: small([BRUSH]), trayHeld: small([TRAYHELD]), mitts: small([MITTS], { ring: false }), spoon: small([SPOON]), plate: small(PLATE), puff: small(PUFF), breath: small([BREATH], { ring: false }), marks: small([MARKS]),
  table: art([TABLE]), oven: art(OVEN), window: art(WINDOW), lamp: art([LAMP]), wall: art(WALL), broom: art([BROOM]), twig: art([TWIG]), fire: art(FIRE), leanto: art([LEANTO]),
  plough: art(PLOUGH), gate: art([GATE]), loaf: small([LOAF]), oxen: art(OXEN), cat: art(CAT), frost: art([FROST], { ring: false }), heap: art([HEAP]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
const DAY_SCENES = [["dough"], ["dough"], ["fire", "beat"], ["beat", "plough", "bake"], ["table"], ["table", "embers"]];
const sceneOf = (ctx) => DAY_SCENES[cell(ctx)].slice();
// the n-th sequence of this part of the day (from 0): "then" keeps the last, "in turn" goes round
function planOf(ctx, n = 0) {
  const list = sceneOf(ctx), c = cell(ctx);
  return c === 2 || c === 5 ? list[Math.min(n, list.length - 1)] : list[n % list.length];
}
const FAIR = ["clear", "partly", "cloudy"];
const tempOf = (ctx) => (Number.isFinite(ctx.temperature) ? ctx.temperature : { freezing: -5, cold: 2, cool: 8, mild: 14, warm: 22, hot: 32 }[ctx.band]);
function weatherOf(ctx) {
  const f = ctx.family, t = tempOf(ctx), storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, snow = f === "snow";
  return {
    storm, rain, snow, hot: t >= 25 && !rain && !snow, frost: t < 0 && FAIR.includes(f), breath: ctx.band === "freezing" || t < 0, wind: windOf(ctx) >= 2,
    answer: rain || snow ? "hood" : t < 0 && FAIR.includes(f) ? "frost" : t >= 8 && FAIR.includes(f) ? "warm" : t < 3 && FAIR.includes(f) ? "cold" : "nod",
    roof: f === "rain", fire: storm ? "smoke" : "lit", late: ctx.phase === "dusk" || ctx.phase === "night",
  };
}
const walksWithSticks = (ctx) => cell(ctx) === 2 || cell(ctx) === 3;
const rowsStart = (rows) => Math.min(4, rows || 0) * 4 + 2;
const NEEDS = { dough: "indoors", bake: "indoors", table: "indoors", fire: "yard", plough: "yard", embers: "yard", beat: "beat" };
// what a card w px wide can hold of a scene: "indoors", "yard", "narrow" (the beaters alone) or "walk"
function formOf(scene, w) {
  const need = NEEDS[scene];
  if (need === "indoors") return w >= 240 ? "indoors" : "walk";
  if (w >= 280) return "yard";
  return need === "beat" && w >= 170 ? "narrow" : "walk";
}
// the yard's places, px from the card's left edge (pure)
function yardOn(w, storm = false) {
  const own = w >= 400, base = own ? 168 : storm ? 56 : 70;
  return { own, wall: 2, door: 24, gp: base, kid: base + 46, fire: w - 34, gate: 44, plough: 86 };
}

// ---- decorations: the yard, the plough and indoors
const KINDS = ["yard", "plough", "indoors"];
function retire(run, kind) { const d = run.mu[kind]; if (d && !d.dead) DECOR.retire(d); run.mu[kind] = null; }
function stand(run, kind, card, data, draw, h) {
  for (const k of KINDS) { const o = run.mu[k]; if (o && !o.dead && k !== kind && o.data.el === card.el && (k === "indoors" || kind === "indoors")) retire(run, k); }
  let d = run.mu[kind];
  if (d && !d.dead && d.data.el === card.el) { Object.assign(d.data, data); DECOR.redraw(d); return d; }
  retire(run, kind);
  d = run.mu[kind] = run.decorate({
    id: `muc-${kind}`, zone: "top", h, inset: 0, sink: 2, slide: false, data: { el: card.el, ...data },
    pick: (cards, dd) => cards.filter((c) => c.el === dd.data.el), draw, grow: (box) => fadeIn(box, 500), leave: fadeOut,
  });
  return d;
}
const set = (d, o) => { Object.assign(d.data, o); if (!d.dead) DECOR.redraw(d); };
const put = (box, sp, f, x, o) => frameHtml(sp, f, x - sp.w / 2 + (box.card.l - box.x), box.h - sp.h, o);
function drawYard(box) {
  const S = sprites(), D = box.data, Y = D.at, off = box.card.l - box.x;
  let html = "";
  if (D.frost) for (let x = 0; x < box.card.width - 4; x += S.frost.w) html += `<div data-frost style="position:absolute;left:${off + x}px;top:${box.h - 4}px;width:${Math.min(S.frost.w, box.card.width - x)}px;height:${S.frost.h}px;overflow:hidden">${imgHtml(S.frost)}</div>`;
  if (Y) {
    html += put(box, S.wall, D.door ? 1 : 0, Y.wall + 20, { attrs: 'data-wall' });
    if (D.broom) html += put(box, S.broom, 0, Y.wall + 40, { attrs: "data-broom" });
    const s = FIRE_STATE[D.fire || "none"];
    if (D.roof && s >= 0) html += put(box, S.leanto, 0, Y.fire, { attrs: "data-leanto" });
    if (s >= 0) {
      if (s === 3 || s === 4 || s === 5) html += steadyGlowHtml(s === 3 ? 34 : 22, off + Y.fire, box.h - 8, { opacity: s === 5 ? 0.45 : 0.75 });
      html += put(box, S.fire, s + (D.lean ? 7 : 0), Y.fire, { attrs: `data-fire="${D.fire}"` });
    }
  }
  if (D.coats != null) html += put(box, S.heap, 0, D.coats, { attrs: "data-coats" });
  box.el.innerHTML = html;
}
function drawPlough(box) {
  const S = sprites(), D = box.data;
  let html = put(box, S.gate, 0, D.x - 42, { attrs: "data-gate" });
  if (D.shown) html += put(box, S.plough, D.snow ? 1 : 0, D.x, { attrs: "data-plough" });
  if (D.loaf) html += frameHtml(S.loaf, 0, D.x + 27 - S.loaf.w / 2 + box.card.l - box.x, box.h - 27, { attrs: `data-loaf`, style: `transform:rotate(${D.tilt || 0}deg)` });
  box.el.innerHTML = html;
}
function drawRoom(box) {
  const S = sprites(), D = box.data, R = D.at + (box.card.l - box.x), h = box.h;
  box.el.innerHTML = `<div data-room style="position:absolute;left:${R}px;top:${h - 68}px;width:240px;height:68px;background:rgba(190,150,110,.28);border-top:3px solid rgba(120,80,50,.45)"></div>`
    + frameHtml(S.window, D.win, R + 178, h - 66, { attrs: `data-window="${D.win}"` })
    + steadyGlowHtml(40, R + 66, h - 46, { opacity: 0.7 }) + frameHtml(S.lamp, 0, R + 66 - S.lamp.w / 2, h - 68, { attrs: "data-lamp" })
    + frameHtml(S.oven, D.open || 0, R + 4, h - S.oven.h, { attrs: `data-oven="${D.open || 0}"` });
}

// ---- the figures
// X: the scene. A figure, dressed for where it is.
const GRANDFATHER = { name: "grandfather" };
function figure(X, who, name, x, d, o = {}) {
  const { C, S, run, W, look, y } = X, indoor = !!o.indoor;
  const v = indoor ? "" : W.rain ? "Hood" : W.snow && who === "kid" ? "Hood" : W.hot && who !== "gran" ? "Shirt" : "";
  const sheet = `${who}${v}`, kid = who === "kid";
  const lk = indoor ? LOOKS.of(X.ctx, { indoor: true }) : look;
  const a = C.actor(S[sheet], name, {
    speed: o.speed || X.speed, cycle: 520,
    dress: (el) => {
      LOOKS.dress(run, el, lk, { umbrella: null, strips: { snow: S[`${sheet}Snow`] }, glow: 90, brow: [kid ? 6 : 8, kid ? 14 : 18] });
      el.dataset.fig = sheet;
    },
  });
  a.who = who; a.pose = "stand"; a.indoor = indoor;
  C.place(a, x, y, d);
  C.pose(a, POSE.stand, d);
  if (!indoor && W.wind) { a.el.sq.style.transformOrigin = "50% 100%"; a.el.sq.style.transform = "rotate(7deg)"; }
  if (!indoor && W.breath) breathe(X, a);
  if (!indoor && W.hot && X.ctx.band !== "hot") follow(run, a.el, breather(run, [kid ? 6 : 8, kid ? 14 : 18], { every: 1400, fx: sweat }), 150);
  return a;
}
function breathe(X, a) {
  const { run, S } = X;
  const tick = () => {
    if (!a.el.isConnected || run.dead) return;
    const p = shown(a.el) && actorAt(a.el);
    if (p) { const m = onActor(p, [p.w / 2 + 6, a.who === "kid" ? 26 : 30]); rise(run, run.stage, S.breath, m.x + p.d * 7, m.y + 4, { dx: p.d * 9, up: 5, ms: 1100, hold: 0.7, clear: true }); }
    run.later(1500, tick);
  };
  run.later(700, tick);
}
const pose = (X, a, name, d) => { a.pose = name; X.C.pose(a, POSE[name], d == null ? a.d : d); };
const showUp = (X, a, ms = 400) => { a.el.style.opacity = "0"; return X.C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms); };
const vanish = async (X, a, ms = 400) => { const ok = await X.C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms); a.el.style.opacity = "0"; return ok; };
// walk to x with a two-frame step (from "w": the plain walk)
async function go(X, a, x, walk, rest) {
  const d = x >= a.x ? 1 : -1;
  a.carry = walk ? POSE[walk] : null;
  const ok = await X.C.walk(a, X.L, x);
  a.carry = null;
  if (ok) pose(X, a, rest || "stand", d);
  return ok;
}
// a thing in an actor's hand (fades in and out); move it with its pose
function give(X, a, sp, name, poseName, o = {}) {
  const box = wearFrame(a.el, sp, 0, 0, name, o.f || 0);
  box.sp = sp; box.o = o;
  hold(a, box, poseName || a.pose, o);
  return box;
}
function hold(a, box, poseName, o = box.o) {
  const [hx, hy] = handAt(a.who, poseName, o.far);
  box.style.left = `${Math.round(hx + (o.dx || 0) - box.sp.w / 2)}px`;
  box.style.top = `${Math.round(hy + (o.dy || 0) - box.sp.h / 2)}px`;
}
// a loose thing on the stage, its bottom centre at (x, y)
function thing(X, sp, name, x, y, f = 0) {
  const a = X.C.actor(sp, name);
  X.C.place(a, x, y, 1);
  X.C.pose(a, f, 1);
  X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 350, fill: "backwards" });
  return a;
}
const slide = (X, a, x, y, ms = 700) => { const from = X.C.at(a, a.x, a.y), to = X.C.at(a, x, y); a.x = x; a.y = y; return X.C.move(a.el, [from, to], ms, "ease-in-out"); };
// the grandmother (or anyone) steps along with what is in the hand
const together = (X, list, dx, ms = 700) => Promise.all(list.map((a) => slide(X, a, a.x + dx, a.y, ms)));

// ---- the beating
function strike(X, a, raise = true) {
  const { run, S, y } = X;
  return (async () => {
    if (raise) { pose(X, a, "raise", 1); await $(X.C.wait(260)); }
    pose(X, a, "hit", 1);
    const tip = a.x + (a.who === "kid" ? 17 : 22);
    rise(run, run.stage, S.puff, tip, y + 3, { up: 6, dx: 3, ms: 1100, clear: true, frame: X.W.frost || X.W.snow ? 1 : 0 });
    X.strikes++;
    await $(X.C.wait(340));
  })();
}
const sing = (X, a) => rise(X.run, X.run.stage, X.S.marks, a.x + 17, X.y - (a.who === "kid" ? 16 : 22), { up: 3, dx: 5, ms: 700, clear: true });
async function beatRounds(X, gp, kid, n) {
  for (let i = 0; i < n; i++) for (const a of [gp, kid]) {
    await strike(X, a);
    pose(X, a, "rest", 1);
    sing(X, a);
    await $(X.C.wait(90));
  }
}
const both = (X, gp, kid, name, ms, d = 1) => { pose(X, gp, name, d); pose(X, kid, name, d); return $(X.C.wait(ms)); };
async function beatScene(X, card, narrow) {
  const { C, W } = X, l = card.l, Y = narrow ? { gp: 40, kid: 86 } : X.Y;
  const gp = figure(X, "gpa", GRANDFATHER.name, l + 16, 1), kid = figure(X, "kid", "child", l + 56, 1);
  pose(X, gp, "rest", 1); pose(X, kid, "rest", 1);
  await Promise.all([showUp(X, gp), showUp(X, kid)]);
  if (!(await Promise.all([go(X, gp, l + Y.gp, "s0", "rest"), go(X, kid, l + Y.kid, "s0", "rest")])).every(Boolean)) return;
  await $(C.wait(500));
  await beatRounds(X, gp, kid, 4); // beat 2: in turn, four each
  await both(X, gp, kid, "down", 1300); // beat 3
  await both(X, gp, kid, "look", 1500);
  if (W.storm) { pose(X, gp, "finger", 1); await $(C.wait(1600)); }
  X.mark = "answer";
  if (W.answer === "warm") await both(X, gp, kid, "over", 2600);
  else if (W.answer === "cold") {
    pose(X, gp, "shrug", 1); pose(X, kid, "shrug", -1);
    await $(C.wait(1600));
    await beatRounds(X, gp, kid, 2);
  } else if (W.answer === "frost" || W.answer === "hood") {
    if (W.answer === "hood") await both(X, gp, kid, "hood", 1100);
    for (let i = 0; i < 2; i++) {
      pose(X, gp, "nodA", 1); if (W.answer === "hood") pose(X, kid, "nodA", 1);
      await $(C.wait(W.answer === "frost" ? 800 : 450));
      pose(X, gp, "rest", 1); if (W.answer === "hood") pose(X, kid, "rest", 1);
      await $(C.wait(450));
    }
  } else {
    await both(X, gp, kid, "look", 700);
    for (let i = 0; i < 2; i++) { await both(X, gp, kid, "nodA", 420); await both(X, gp, kid, "rest", 320); }
  }
  pose(X, gp, "rest", 1);
  await $(C.wait(300));
  await strike(X, kid); // beat 5: once more, alone
  pose(X, gp, "laugh", 1);
  await $(C.wait(700));
  pose(X, kid, "rest", 1);
  await $(C.wait(900));
  pose(X, gp, "rest", -1); pose(X, kid, "rest", -1);
  await Promise.all([go(X, gp, l + 16, "s0", "rest"), go(X, kid, l + 56, "s0", "rest")]);
  await Promise.all([vanish(X, gp), vanish(X, kid)]);
}

// ---- the yard
async function fireScene(X, card) {
  const { C, W, S, run } = X, l = card.l, Y = X.Y, d = X.yard;
  const F = l + Y.fire, speed = Math.max(72, (card.width - 70) / 4.2);
  set(d, { fire: "strewn", broom: false });
  const gp = figure(X, "gpa", GRANDFATHER.name, l + 40, 1, { speed });
  pose(X, gp, "broom", 1);
  await showUp(X, gp);
  // 1: sweep the rubbish into a heap, lean the broom on the wall
  if (!(await go(X, gp, F - 38, "b0", "broom"))) return;
  for (let i = 0; i < 6; i++) {
    pose(X, gp, i % 2 ? "swB" : "swA", 1);
    if (i === 2) set(d, { fire: "half" });
    if (i === 4) set(d, { fire: "heap" });
    await $(C.wait(330));
  }
  pose(X, gp, "broom", -1);
  await $(go(X, gp, l + Y.wall + 40 + 17, "b0", "broom"));
  await $(C.wait(150));
  set(d, { broom: true }); pose(X, gp, "reach", -1);
  await $(C.wait(350));
  // 2: at the door for a burning twig
  set(d, { door: true });
  await $(go(X, gp, l + Y.door + 24, null, "reach"));
  await $(C.wait(350));
  const twig = give(X, gp, S.twig, "twig", "reach", { dx: 7, dy: -6 });
  await $(C.wait(650));
  set(d, { door: false });
  pose(X, gp, "point", 1); hold(gp, twig, "point");
  await $(C.wait(300));
  // the walk back, the twig held out at arm's length
  X.mark = "twig";
  gp.carry = POSE.p0; hold(gp, twig, "p0");
  if (!(await C.walk(gp, X.L, F - 40))) return;
  gp.carry = null;
  // 3: touch it to the heap, drop it on, step back
  pose(X, gp, "point", 1); hold(gp, twig, "point");
  await $(C.wait(900));
  pose(X, gp, "bend", 1); hold(gp, twig, "bend");
  await $(C.wait(700));
  set(d, { fire: W.fire === "lit" ? "low" : W.fire });
  twig.remove();
  await $(C.wait(450));
  set(d, { fire: W.fire });
  pose(X, gp, "stand", 1);
  await $(C.wait(200));
  await $(C.move(gp.el, [C.at(gp, gp.x, X.y), C.at(gp, F - 96, X.y)], 900));
  gp.x = F - 96; C.place(gp, gp.x, X.y, 1); pose(X, gp, "stand", 1);
  await $(C.wait(900));
  // 4: the child at the far end points; he walks over
  const kx = l + (Y.own ? 150 : 56), kid = figure(X, "kid", "child", kx, 1);
  await $(showUp(X, kid));
  pose(X, kid, "point", 1);
  await $(C.wait(800));
  pose(X, gp, "stand", -1);
  const beside = Math.min(F - 96, kx + 44);
  if (beside < gp.x - 4) await $(go(X, gp, beside, null, "stand"));
  pose(X, gp, "stand", -1);
  await $(C.wait(1200));
  pose(X, kid, "stand", -1);
  await Promise.all([go(X, gp, l + 56, null), go(X, kid, l + 22, null)]);
  await Promise.all([vanish(X, gp), vanish(X, kid)]);
}
async function ploughScene(X, card) {
  const { C, S, D, W } = X, d = X.ploughDecor, px0 = card.l + d.data.x, again = !!D.st.plough, handle = px0 + 28;
  const start = Math.min(card.r - 18, px0 + 150, X.fireAt ? X.fireAt - 80 : Infinity);
  let gp;
  if (!again) {
    // pushed to the gate by its handles, on its front wheel
    set(d, { shown: false, loaf: false });
    const startPlough = Math.max(px0, start - 46);
    gp = figure(X, "gpa", GRANDFATHER.name, startPlough + 46, -1, { speed: 40 });
    pose(X, gp, "push", -1);
    const pl = thing(X, S.plough, "plough", startPlough, X.y, W.snow ? 1 : 0);
    pl.speed = 40;
    await Promise.all([showUp(X, gp), showUp(X, pl)]);
    gp.carry = POSE.p0;
    if (!(await Promise.all([C.walk(gp, X.L, px0 + 46), slide(X, pl, px0, X.y, Math.max(1, (startPlough - px0) / 40) * 1000)])).every(Boolean)) return;
    gp.carry = null;
    pose(X, gp, "bend", -1);
    await $(C.wait(600));
    diaryMark(D, "plough");
    set(d, { shown: true });
    pl.el.remove();
    pose(X, gp, "stand", -1);
    await $(C.wait(500));
  } else {
    gp = figure(X, "gpa", GRANDFATHER.name, start, -1, { speed: 55 });
    await $(showUp(X, gp));
    if (!(await go(X, gp, px0 + 46, null, "push"))) return;
    for (let i = 0; i < 4; i++) { pose(X, gp, i % 2 ? "push" : "bend", -1); await $(C.wait(450)); }
  }
  pose(X, gp, "stand", 1);
  await $(go(X, gp, start, null));
  await $(vanish(X, gp));
  // the grandmother hangs the braided loaf, her hand on it until it hangs
  const gran = figure(X, "gran", "grandmother", start, -1, { speed: 55 });
  const loaf = again ? null : give(X, gran, S.loaf, "loaf", "hold", { dy: 6 });
  pose(X, gran, again ? "stand" : "hold", -1);
  await $(showUp(X, gran));
  if (loaf) { gran.carry = POSE.h0; if (!(await C.walk(gran, X.L, px0 + 44))) return; gran.carry = null; }
  else if (!(await go(X, gran, px0 + 44, null))) return;
  pose(X, gran, "high", -1);
  if (loaf) hold(gran, loaf, "high", { dy: 8 });
  await $(C.wait(1100));
  X.mark = "hang";
  if (loaf) { set(d, { loaf: true }); loaf.remove(); }
  else { for (const t of [9, -7, 0]) { set(d, { tilt: t }); await $(C.wait(350)); } }
  await $(C.wait(1000));
  pose(X, gran, "stand", -1);
  await $(C.wait(300));
  pose(X, gran, "stand", 1);
  await $(go(X, gran, start, null));
  await $(vanish(X, gran));
  if (card.width >= 320) {
    const ox = thing(X, S.oxen, "oxen", Math.min(card.r - 44, px0 + 150, X.fireAt ? X.fireAt - 100 : Infinity), X.y);
        await $(showUp(X, ox, 600));
    const to = px0 + 68, from = ox.x;
    if (from > to + 2) {
      for (let t = 0, n = Math.ceil(((from - to) / 34) * 1000 / 400); t < n; t++) { C.pose(ox, t % 2, 1); await $(slide(X, ox, from - ((from - to) * (t + 1)) / n, X.y, 400)); }
    }
    C.pose(ox, 0, 1);
    await $(C.wait(900));
    for (let i = 0; i < 2; i++) { C.pose(ox, 2, 1); await $(C.wait(900)); C.pose(ox, 0, 1); await $(C.wait(500)); }
    await $(vanish(X, ox, 700));
  }
  await $(C.wait(600));
}
async function embersScene(X, card) {
  const { C, S } = X, F = card.l + X.Y.fire;
  const cat = thing(X, S.cat, "cat", F - 92, X.y);
  C.pose(cat, 0, 1);
  await $(showUp(X, cat, 900));
  await $(C.wait(9500));
  await $(vanish(X, cat, 900));
}

// ---- indoors
const TOP = 16; // the table's top above the floor
const REST = 7, HELD = 6; // a tray's foot above the floor: on the table, in her hands
async function doughScene(X) {
  const { C, S, D, y, R } = X;
  const rows = Math.min(4, D.st.rows || 0);
  const gran = figure(X, "gran", "grandmother", R + 58, 1, { indoor: true, speed: 70 });
  thing(X, S.table, "table", R + 128, y);
  const tr = thing(X, S.tray, "tray", R + 150, y - REST, rowsStart(rows));
  await $(showUp(X, gran));
  if (!(await go(X, gran, R + 96, null))) return;
  let count = rowsStart(rows);
  for (let k = 0; k < 2; k++) {
    const dg = thing(X, S.dough, "dough", R + 110, y - TOP, 0);
    pose(X, gran, "handsA", 1);
    await $(showUp(X, dg, 250));
    for (let i = 0; i < 8; i++) {
      pose(X, gran, i % 2 ? "handsB" : "handsA", 1);
      await $(C.wait(k ? 160 : 260));
      if (i === 3) C.pose(dg, 1, 1);
    }
    X.mark = "bend";
    pose(X, gran, "handsB", 1); C.pose(dg, 2, 1);
    await $(C.wait(k ? 700 : 1500));
    // lifted to the tray, her hands on it all the way
    pose(X, gran, "reach", 1);
    await $(Promise.all([slide(X, dg, R + 142, y - TOP - 2, 700), slide(X, gran, R + 114, y, 700)]).then((r) => r.every(Boolean)));
    count++;
    C.pose(tr, count, 1);
    await $(vanish(X, dg, 200));
    dg.el.remove();
    pose(X, gran, "stand", 1);
    if (!k) await $(slide(X, gran, R + 96, y, 600));
  }
  diaryMark(D, "rows", rows + 1);
  await $(C.wait(900));
  await $(go(X, gran, R + 58, null));
  await $(vanish(X, gran));
}
// the tray (or the empty cloths) goes where she goes
const carryTo = (X, gran, list, x, ms) => Promise.all([slide(X, gran, x, X.y, ms), ...list.map((a) => slide(X, a, x, X.y - HELD, ms))]).then((r) => r.every(Boolean));
async function bakeScene(X) {
  const { C, S, D, y, R } = X, K = X.room, south = (D.st.bakes || 0) % 2 === 1;
  diaryMark(D, "bakes", (D.st.bakes || 0) + 1);
  const gran = figure(X, "gran", "grandmother", R + 62, south ? 1 : -1, { indoor: true, speed: 80 });
  thing(X, S.table, "table", R + 128, y);
  const bowls = south ? [0, 1, 2].map((i) => thing(X, S.bowl, "bowl", R + 100 + i * 20, y - REST - 1, 0)) : [];
  if (south) thing(X, S.pot, "pot", R + 164, y - REST - 1);
  await $(showUp(X, gran));
  if (!south) {
    // from the oven, a cloth in each hand, and onto the table
    pose(X, gran, "carry", -1);
    const mitts = thing(X, S.mitts, "cloth", gran.x, y - HELD);
    await $(C.wait(500));
    set(K, { open: 2 });
    await $(C.wait(700));
    if (!(await carryTo(X, gran, [mitts], R + 46, 600))) return;
    const held = thing(X, S.trayHeld, "tray", R + 24, y - 13);
    set(K, { open: 1 });
    await $(slide(X, held, R + 46, y - HELD, 700));
    mitts.el.remove();
    await $(C.wait(300));
    set(K, { open: 0 });
    await $(C.wait(400));
    gran.carry = POSE.c0;
    const walked = await Promise.all([C.walk(gran, X.L, R + 128), slide(X, held, R + 128, y - HELD, ((128 - 46) / gran.speed) * 1000)]);
    gran.carry = null;
    if (!walked.every(Boolean)) return;
    // set down to her side: she never goes behind it
    pose(X, gran, "put", 1);
    await $(slide(X, held, R + 148, y - REST, 600));
    await $(C.wait(300));
    const tr = thing(X, S.tray, "tray", R + 148, y - REST, BAKED);
    await $(C.wait(380)); // in full before the hands let go
    held.el.remove();
    pose(X, gran, "stand", 1);
    await $(slide(X, gran, R + 112, y, 400));
    // brushed: they shine, and the walnut specks show
    pose(X, gran, "high", 1);
    const br = thing(X, S.brush, "brush", gran.x + 24, y - 13);
    const stroke = (gx) => Promise.all([slide(X, gran, gx, y, 300), slide(X, br, gx + 24, y - 13, 300)]).then((r) => r.every(Boolean));
    await $(C.wait(300));
    for (let i = 0; i < 10; i++) {
      await $(stroke(R + (i % 2 ? 118 : 108)));
      if (i === 3) C.pose(tr, BAKED + 1, 1);
      if (i === 7) C.pose(tr, BAKED + 2, 1);
      await $(C.wait(80));
    }
    await $(stroke(R + 112));
    await $(vanish(X, br, 250));
    br.el.remove();
  } else {
    // dipped from the pot and poured into the bowls, the ladle in her hand
    if (!(await go(X, gran, R + 136, null))) return;
    pose(X, gran, "pour", 1);
    const ld = give(X, gran, S.ladle, "ladle", "pour", { dx: 7, dy: 4 });
    for (let i = 2; i >= 0; i--) {
      pose(X, gran, "pour", 1); hold(gran, ld, "pour");
      await $(slide(X, gran, R + 136, y, 450));
      pose(X, gran, "reach", 1); hold(gran, ld, "reach");
      await $(C.wait(500));
      pose(X, gran, "pour", 1); hold(gran, ld, "pour");
      await $(C.wait(250));
      await $(slide(X, gran, R + 70 + i * 20, y, 550));
      C.pose(bowls[i], 1, 1);
      await $(C.wait(300));
      C.pose(bowls[i], 2, 1);
      await $(C.wait(300));
    }
    await $(X.C.move(ld, [{ opacity: 1 }, { opacity: 0 }], 250));
    ld.remove();
    pose(X, gran, "stand", -1);
    await $(slide(X, gran, R + 78, y, 300));
  }
  // the child comes from the left, reaches; her hand taps it away once; then
  // she hands one over. s: the side the child is on
  const s = -1, from = R + 30, at = gran.x - 32;
  const kid = figure(X, "kid", "child", from, -s, { indoor: true, speed: 60 });
  pose(X, gran, "stand", s);
  await $(showUp(X, kid));
  if (!(await go(X, kid, at, null))) return;
  pose(X, kid, "reach", -s);
  await $(C.wait(600));
  for (const p of ["point", "reach", "point"]) { pose(X, gran, p, s); await $(C.wait(220)); }
  pose(X, kid, "stand", -s); pose(X, gran, "stand", s);
  await $(C.wait(700));
  // taken from the table by her hand, and into the child's
  const hx = gran.x + s * 17, up = y - (south ? 16 : 15);
  let gift;
  if (south) {
    gift = bowls[0];
    pose(X, gran, "reach", 1);
    await $(slide(X, gift, gran.x + 17, up, 500));
  } else {
    gift = thing(X, S.muc, "gift", R + 136, y - REST - 6);
    pose(X, gran, "reach", 1);
    await $(slide(X, gift, gran.x + 17, up, 500));
  }
  await $(C.wait(300));
  pose(X, gran, "reach", s);
  await $(slide(X, gift, hx, up, 500));
  await $(C.wait(300));
  pose(X, kid, "reach", -s);
  await $(C.wait(700));
  pose(X, gran, "stand", s);
  pose(X, kid, "hold", -s);
  await $(slide(X, gift, at - s * 13, up, 300));
  await $(C.wait(600));
  if (!south) for (let i = 0; i < 2; i++) {
    pose(X, kid, "eat", -s); await $(slide(X, gift, at - s * 10, y - 19, 250)); await $(C.wait(350));
    pose(X, kid, "hold", -s); await $(slide(X, gift, at - s * 13, up, 250)); await $(C.wait(250));
  }
  else await $(C.wait(700));
  pose(X, kid, "hold", s);
  await $(slide(X, gift, at + s * 13, up, 250));
  kid.carry = POSE.h0;
  const out = await Promise.all([C.walk(kid, X.L, from), slide(X, gift, from + s * 13, up, Math.max(0.2, Math.abs(from - at) / kid.speed) * 1000)]);
  kid.carry = null;
  if (!out.every(Boolean)) return;
  await $(Promise.all([vanish(X, kid), vanish(X, gift)]));
  await $(go(X, gran, R + 58, null));
  await $(vanish(X, gran));
}
async function tableScene(X) {
  const { C, S, D, y, R } = X, south = (D.st.tables || 0) % 2 === 1;
  diaryMark(D, "tables", (D.st.tables || 0) + 1);
  const gran = figure(X, "gran", "grandmother", R + 128, 1, { indoor: true });
  thing(X, S.table, "table", R + 128, y);
  const gp = figure(X, "gpa", GRANDFATHER.name, R + 74, 1, { indoor: true }), kid = figure(X, "kid", "child", R + 184, -1, { indoor: true });
  const food = south ? [0, 1, 2].map((i) => thing(X, S.bowl, "bowl", R + 104 + i * 24, y - TOP + 2, 2)) : [thing(X, S.plate, "plate", R + 128, y - TOP + 2, 0)];
  const all = [gran, gp, kid];
  await Promise.all([...all, ...food].map((a) => showUp(X, a, 700)));
  all.forEach((a) => pose(X, a, "hold"));
  const hand = [null, null, null];
  for (let i = 0; i < 9; i++) {
    const k = [1, 2, 0][i % 3], a = all[k];
    if (!hand[k]) {
      pose(X, a, "reach");
      await $(C.wait(300));
      hand[k] = give(X, a, south ? S.spoon : S.muc, "bite", "reach", { dx: 3, dy: south ? -5 : -2 });
      if (!south && i < 3) C.pose(food[0], i === 2 ? 2 : 1, 1);
    }
    pose(X, a, "eat"); hold(a, hand[k], "eat", { dx: 4, dy: south ? -2 : 3 });
    await $(C.wait(850));
    pose(X, a, "hold"); hold(a, hand[k], "hold");
    await $(C.wait(300));
  }
  await Promise.all([...all, ...food].map((a) => vanish(X, a, 600)));
}

// ---- no card wide enough: along the bottom of the screen
async function walkScene(X) {
  const { C, S, W } = X, w = innerWidth, sticks = walksWithSticks(X.ctx), d = X.side;
  const at = (u) => (d > 0 ? u : w - u), speed = Math.max(72, w / 8);
  const gp = figure(X, "gpa", GRANDFATHER.name, at(-20), d, { speed }), kid = figure(X, "kid", "child", at(-66), d, { speed });
  if (sticks) give(X, kid, S.muc, "muc", "rest", { far: true }); // the child's other hand
  const bits = sticks ? [] : [give(X, gp, S.muc, "muc", "h0", { dy: -4 }), give(X, kid, S.muc, "muc", "h0", { dy: -4 })];
  const walk = (a, u, frames, rest) => go(X, a, at(u), frames, rest);
  if (!sticks) {
    // eating on the way: the pastry goes up to the mouth and down again
    const each = [gp, kid];
    let u = w / 4, bite = false;
    for (let i = 0; i < 4; i++) {
      bite = i % 2 === 1;
      const f = bite ? "e0" : "h0";
      each.forEach((a, k) => hold(a, bits[k], f, { dx: bite ? 4 : 0, dy: bite ? 3 : -4 }));
      u = ((i + 1) * (w + 90)) / 4;
      if (!(await Promise.all([walk(gp, u - 20, f, bite ? "eat" : "hold"), walk(kid, u - 66, f, bite ? "eat" : "hold")])).every(Boolean)) return;
    }
    return;
  }
  const mid = Math.max(80, w / 2 - 20);
  pose(X, gp, "rest", d); pose(X, kid, "rest", d);
  if (!(await Promise.all([walk(gp, mid, "s0", "rest"), walk(kid, mid - 46, "s0", "rest")])).every(Boolean)) return;
  for (let i = 0; i < 3; i++) for (const a of [gp, kid]) {
    pose(X, a, "raise", d); await $(C.wait(240));
    pose(X, a, "hit", d);
    rise(X.run, X.run.stage, S.puff, a.x + d * (a.who === "kid" ? 17 : 22), X.y + 2, { up: 6, dx: d * 3, ms: 900, clear: true, frame: W.frost || W.snow ? 1 : 0 });
    X.strikes++;
    await $(C.wait(300));
    pose(X, a, "rest", d);
  }
  pose(X, gp, "look", d); pose(X, kid, "look", d);
  await $(C.wait(1400));
  pose(X, gp, "rest", d); pose(X, kid, "rest", d);
  await Promise.all([walk(gp, w + 100, "s0"), walk(kid, w + 54, "s0")]);
}

// ---- one sequence
function cardFor(run, key, cards, minW) {
  const st = run.mu, had = st[key] && cards.find((c) => c.el === st[key] && c.width >= minW);
  if (had) return had;
  const list = blankFirst(upperCards(cards, minW, 0.92), { w: Math.min(minW, 240), up: 66 });
  const card = list[0] || null;
  if (card) st[key] = card.el;
  return card;
}
const cardsNow = (run) => DECOR.forPass(run.owner).filter((c) => c.room >= 66);
// the cards of a scene and what stands on them; null: the walk
function layStage(run, scene, ctx, W, D) {
  const cards = cardsNow(run), need = NEEDS[scene];
  if (need === "indoors") {
    const card = cardFor(run, "roomEl", cards, 240);
    if (!card) return null;
    const at = Math.round((card.width - 240) / 2), win = WIN_FAMS.indexOf(ctx.family === "exceptional" ? "storm" : ctx.family);
    const room = stand(run, "indoors", card, { at, open: false, win: Math.max(0, win) + (W.late ? WIN_FAMS.length : 0) }, drawRoom, 72);
    // at dusk and night, and after its first visit, the plough waits outside
    if (D.st.plough || cell(ctx) >= 4) {
      const others = cards.filter((k) => k.el !== card.el && Math.abs(k.top - card.top) + Math.abs(k.left - card.left) > 8);
      const out = cardFor(run, "ploughEl", others, 320) || cardFor(run, "ploughEl", others, 170);
      if (out) stand(run, "plough", out, { x: 62, shown: true, loaf: true, snow: W.snow }, drawPlough, 44);
    }
    return { card, form: "indoors", room, at };
  }
  let card = cardFor(run, "yardEl", cards, 280);
  if (!card && need === "beat") card = cardFor(run, "narrowEl", cards, 170);
  if (!card) return null;
  const form = formOf(scene, card.width);
  if (form === "walk") return null;
  const Y = form === "yard" ? yardOn(card.width, W.storm) : null, c = cell(ctx);
  const state = scene === "fire" ? "strewn" : c === 2 ? W.fire : c === 3 ? (W.storm ? "smoke" : "low") : c >= 4 ? "grey" : "none";
  // the plough: from the first visit on (the record), and at dusk and night
  const wants = scene === "plough" || scene === "embers" || D.st.plough || c >= 4;
  let pcard = null;
  if (wants && form === "yard") {
    const others = cards.filter((k) => k.el !== card.el && Math.abs(k.top - card.top) + Math.abs(k.left - card.left) > 8);
    pcard = Y.own ? card : cardFor(run, "ploughEl", others, 320) || cardFor(run, "ploughEl", others, 170) || (scene === "plough" || scene === "embers" ? card : null);
  }
  const same = pcard && pcard.el === card.el, noFire = scene === "plough" && same && !Y.own;
  const coats = W.hot && scene === "beat" ? (Y ? Y.wall + 46 : 14) : null;
  const yard = stand(run, "yard", card, { at: Y, fire: noFire ? "none" : state, roof: W.roof, lean: W.wind, frost: W.frost, broom: c === 3 || (c === 2 && scene === "beat"), door: false, coats }, drawYard, 70);
  let ploughDecor = null;
  if (pcard) {
    const x = same ? Y.plough : 62;
    ploughDecor = stand(run, "plough", pcard, { x, shown: scene !== "plough" || !!D.st.plough, loaf: scene !== "plough" || !!D.st.plough, snow: W.snow }, drawPlough, 44);
  } else retire(run, "plough");
  return { card, form, yard, Y, ploughDecor, pcard };
}
const SCENES = {
  dough: (X) => doughScene(X), bake: (X) => bakeScene(X), table: (X) => tableScene(X),
  fire: (X, st) => fireScene(X, st.card), plough: (X, st) => ploughScene(X, st.pcard), embers: (X, st) => embersScene(X, st.card),
  beat: (X, st) => beatScene(X, st.card, st.form === "narrow"),
};
async function play(run, ctx) {
  run.mu = run.mu || { side: -1 };
  run.mu.side = -run.mu.side;
  if (!(await run.settle(1200))) return;
  const D = diaryOf(run, "muDate", {}), c = cell(ctx), n = D.st[`n${c}`] || 0;
  diaryMark(D, `n${c}`, n + 1);
  const W = weatherOf(ctx), scene = planOf(ctx, n), st = layStage(run, scene, ctx, W, D);
  const card = st && (scene === "plough" ? st.pcard : st.card);
  const L = card ? cardLeg(card, 1, 4) : edgeLeg(run.mu.side, 40);
  run.stage.dataset.muScene = st ? scene : "walk";
  await castPass(run, { legs: card ? [L] : null, side: run.mu.side, speed: 66, cycle: 520, stand: POSE.stand }, async (C) => {
    const X = { run, ctx, W, D, C, L, S: sprites(), look: LOOKS.of(ctx), speed: 66, y: L.y, side: run.mu.side, strikes: 0 };
    if (!st) return walkScene(X);
    if (st.form === "indoors") { X.R = card.l + st.at; X.room = st.room; }
    else {
      X.yard = st.yard; X.Y = st.Y; X.ploughDecor = st.ploughDecor;
      if (scene === "plough" && st.card.el === card.el && st.Y.own) X.fireAt = card.l + st.Y.fire;
      if (!(await C.wait(400))) return false;
    }
    await SCENES[scene](X, st);
    return true;
  });
  await run.sleep(700);
}

defineSeason({
  id: "mucenici-ro",
  name: "Mucenicii",
  aka: ["Măcinicii", "Sfinții 40 de Mucenici", "Sfințișorii", "Moșii de Mărțișor"],
  since: "0.3.7",
  cultures: ["romania"],
  region: "nationwide",
  date: DATE.fixed(3, 9),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the grandfather", select: '[data-sf-actor="grandfather"]' },
  },
  internals: { ART, MU_PAL, POSE, SHEETS, TRAY, FIRE, FIRE_STATE, sceneOf, planOf, weatherOf, walksWithSticks, rowsStart, formOf, yardOn },
});

// vodeni-ponedeljak-rs: Vodeni ponedeljak (Bunjevac and Croat families of Vojvodina, Easter Monday by the western calendar: a shy young man comes by carriage, sprinkles a girl from a small jug and gets a tulip, an egg and an orange)
//
// One main day. The yard (a well, a table, the front of a low white house)
// stands on one card and the scenes of the day play there in turn; at dusk
// the carriage drives home along the card. People walk in at the card's ends.
// No umbrellas: in rain, storm and snow the men wear overcoats and the women
// raincoats and headscarves. The young man, the dog, the horse's meal and every scene
// at dusk, at night and in the small hours are the show's own.

const VP_PAL = {
  ...PAL, m: "#30323c", M: "#1c1d24", j: "#8a5a34", J: "#6b4326", q: "#7b7f8a", Q: "#5c606b", G: "#2f7d4a", H: "#236038",
  x: "#b52f38", X: "#8c2029", t: "#ded9cd", c: "#f4f3ee", C: "#c9c6bb", h: "#e8c36a", i: "#b98f3e", p: "#dcefff", z: "#9a6b52",
  f: "#f08a2c", O: "#c8641c", T: "#3a3c48", P: "#efeadb", R: "#b4553a", D: "#7a5236", Y: "#ffe58a", Z: "#aab2bd", N: "#54657e", B: "#3d4a60", E: "#d8b277", F: "#b98d55", u: "#46281a", U: "#a8713f", I: "#a9cfe6", L: "#8ea7bc", V: "#4690cc",
};
// art px across and down of a figure; its centre column and its feet row
const W = 26, H = 28, MID = 13;

// ---- small pictures, outlined
const ringed = (rows) => {
  const w = rows[0].length + 2, src = [".".repeat(w), ...rows.map((r) => `.${r}.`), ".".repeat(w)];
  return src.map((r, y) => [...r].map((ch, x) => (ch !== "." ? ch : [src[y - 1], src[y + 1]].some((s) => s && s[x] !== "." && s[x] !== "o") || (r[x - 1] && r[x - 1] !== "." && r[x - 1] !== "o") || (r[x + 1] && r[x + 1] !== "." && r[x + 1] !== "o") ? "o" : ".")).join(""));
};
// the jug is glass and carries its own pale outline (no dark ring round it): L its
// edge, I the clear body, V the water in the lower half, one white glint
const JUG = ["..LLLL.", "...LIL.", ".LLLIL.", "L.LnIIL", "L.LIIIL", ".LLVVVL", "..LVVVL", "...LLL."];
const JUG_TIP = [".LLLLL.", "LIIIL.L", "LInIILL", "LVVIIL.", ".LVVIL.", "..LLVIL", "....LLL"];
// the same glass with no water in it
const empty = (rows) => rows.map((r) => r.replace(/V/g, "I"));
const JUG_E = empty(JUG), JUG_TIP_E = empty(JUG_TIP), JUG_OVER = [...JUG].reverse(), JUG_OVER_E = [...JUG_E].reverse();
const GLASSY = "LIV";
// the dark ring round a figure, left out where only glass meets the air
const ringBut = (rows) => {
  const pad = ".".repeat(rows[0].length + 2), src = [pad, ...rows.map((r) => `.${r}.`), pad];
  const solid = (x, y) => { const c = (src[y] || "")[x]; return !!c && c !== "." && !GLASSY.includes(c); };
  return src.map((r, y) => [...r].map((c, x) => (c === "." && (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1)) ? "o" : c)).join(""));
};
const EGG = [".x.", "xnx", "xxx"], EGG_BLUE = [".v.", "vnv", "vvv"];
const ORANGE = [".fff.", "fnfff", "fffff", "ffffO", ".OOO."];
const TULIP = ["x.x", "xxx", ".x.", ".e.", "ee.", ".e."];
const TULIP_Y = ["y.y", "yyy", ".y.", ".e.", ".ee", ".e."];
const JAR = [".x..y..x", "xxxyyyxx", "xxxyyyxx", ".e..e..e", ".e.e.e.e", "..eeeee.", "..EEEEE.", "..EEEEE.", "..FFFFF.", "...FFF.."];
const JAR_ONE = ["..x.x...", "..xxx...", "..xxx...", "...e....", "..ee....", "..EEEEE.", "..EEEEE.", "..EEEEE.", "..FFFFF.", "...FFF.."];
const JAR_NONE = ["..FFFFF.", "...aaa..", "..EEEEE.", "..EEEEE.", "..FFFFF.", "...FFF.."];
const BOWL = [".x.v.x.v.", "xxxvvxxvv", "PPPPPPPPP", ".FFFFFFF.", "..FFFFF.."];
const BOWL_FULL = ["...fff...", "..fnfff..", ".xfffff..", "xxxvvxxvv", "PPPPPPPPP", ".FFFFFFF.", "..FFFFF.."];
const GLASS = ["p.p", "xxx", "XXX", ".p.", "ppp"];
const BUCKET = ["..ZZZZZ..", ".Z.....Z.", "qppppppppq".slice(0, 9), "ZZZZZZZZZ", "qZZnZZZZq", ".qZZZZZq.", ".qqqqqqq."];
const BUCKET_EGG = [".qqqqqqq.", "qMxxxxMMq", "qMxnxxxMq", "qMMxxxxMq", ".qqqqqqq.", ".qZZZZZq.", "..qqqqq.."];
const BUCKET_TIP = ["..qq.....", ".qZZq....", "qZZZZq...", "qZZZZZq..", ".qZZZMMq.", "..qZMMMq.", "...qqqq.."];
const CLOTHFOLD = ["ccccccc", "cCCCCCc", "ccccccc", "CCCCCCC"];
const NOTE = ["..kk", "..k.k", "..k..", "kkk..", "kkk.."].map((r) => (r + "....").slice(0, 5));
const SOUND = ["..y..y", ".y..y.", "y..y..", "y..y..", ".y..y.", "..y..y"];
const DROP = [".v.", "vpv", "vgv", ".v."];
const ITEM = { jug: JUG, jugTip: JUG_TIP, jugE: JUG_E, jugTipE: JUG_TIP_E, jugOverE: JUG_OVER_E, egg: EGG, eggB: EGG_BLUE, orange: ORANGE, tulip: TULIP, jar: JAR, bowl: BOWL_FULL, bowlEggs: BOWL, bucket: BUCKET, bucketEgg: BUCKET_EGG, bucketTip: BUCKET_TIP, fold: CLOTHFOLD };

// ---- a person facing right: o says the clothes, the head and where the hands are
function hatOn(g, x, y, col, big) {
  const [, h] = pen(g);
  h(x + 1, x + 6, y, col); h(x, x + 6, y + 1, col); h(x, x + 6, y + 2, col === "m" ? "M" : "J");
  h(x - (big ? 3 : 2), x + (big ? 9 : 8), y + 3, col);
}
function person(o) {
  const g = grid(W, H), [P, hl, V] = pen(g), man = o.man, coat = !!o.coat;
  const up = o.up || 0, dy = o.dy || 0, lx = o.lx || 0, wide = o.wide ? 1 : 0;
  const top = 14 - up + dy, X0 = 10 + lx - wide, X1 = 15 + lx + wide;
  const J = coat ? (man ? "m" : o.coatCol) : o.J, K = coat ? (man ? "M" : o.coatShade) : o.K;
  // the arms: a sleeve from the shoulder (through an elbow) to a hand of 2 × 2
  const arm = (sh, hand, elbow, col) => {
    const pts = [sh, ...(elbow ? [elbow] : []), hand];
    for (let i = 1; i < pts.length; i++) for (const [ox, oy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) line(g, pts[i - 1][0] + ox, pts[i - 1][1] + oy, pts[i][0] + ox, pts[i][1] + oy, "o");
    for (let i = 1; i < pts.length; i++) for (const [ox, oy] of [[0, 0], [1, 0], [0, 1]]) line(g, pts[i - 1][0] + ox, pts[i - 1][1] + oy, pts[i][0] + ox, pts[i][1] + oy, col);
  };
  const fist = ([x, y]) => { hl(x, x + 1, y, "s"); hl(x, x + 1, y + 1, "s"); };
  const sf = [X1 - 1, top + 1 - (o.shrug ? 1 : 0)], sb = [X0 + 1, top + 1 - (o.shrug ? 1 : 0)];
  const front = o.f || [X1 + 1, top + 6], back = o.b === undefined ? [X0 - 2, top + 6] : o.b;
  if (back) { arm(sb, back, o.be, K); fist(back); }
  // legs
  const lg = o.legs || [0, 0], hip = 21 - up + (o.kneel ? 3 : 0);
  if (man) {
    for (let y = hip; y <= 26; y++) {
      const t = (y - hip) / Math.max(1, 26 - hip), bow = o.bow ? Math.round(Math.sin(t * Math.PI) * 1.4) : 0;
      const a = Math.round(lg[0] * t), b = Math.round(lg[1] * t);
      hl(X0 + a - bow, X0 + 1 + a - bow, y, "T"); hl(X1 - 1 + b + bow, X1 + b + bow, y, "T");
    }
    if (up) { hl(X0 + lg[0] + 1, X0 + lg[0] + 2, 27, "k"); hl(X1 + lg[1], X1 + 1 + lg[1], 27, "k"); }
    else { hl(X0 - 1 + lg[0], X0 + 2 + lg[0], 27, "k"); hl(X1 - 1 + lg[1], X1 + 2 + lg[1], 27, "k"); }
    const leg = coat ? "Q" : o.leg;
    if (leg) for (const row of g.slice(hip, 27)) row.forEach((c, x) => { if (c === "T") row[x] = leg; });
  } else {
    hl(10 + lg[0], 11 + lg[0], 26, "s"); hl(14 + lg[1], 15 + lg[1], 26, "s");
    // under a raincoat, which ends at the knee, the legs show
    if (coat) for (let y = 24; y < 26; y++) { hl(10 + lg[0], 11 + lg[0], y, "s"); hl(14 + lg[1], 15 + lg[1], y, "s"); }
    hl(10 + lg[0], 12 + lg[0], 27, "k"); hl(14 + lg[1], 16 + lg[1], 27, "k");
  }
  // body
  if (man) {
    for (let y = top; y <= (coat ? 22 : 20 - up); y++) hl(X0 - (coat && y > 20 ? 1 : 0), X1 + (coat && y > 20 ? 1 : 0), y, J);
    if (o.open && !coat) for (let y = top; y <= 20 - up; y++) hl(X1 - 2, X1 - 1, y, "w");
    else { P(X1 - 1, top, "w"); P(X1 - 2, top, "w"); P(X1 - 1, top + 1, "w"); V(X1 - 1, top + 3, 20 - up, K); }
    if (o.wind) { const s = o.wind > 0 ? X0 - 2 : X1 + 2; hl(Math.min(s, s + 1), Math.max(s, s + 1), 20 - up, J); P(o.wind > 0 ? s - 1 : s + 2, 19 - up, J); }
  } else {
    for (let y = top; y <= (coat ? 22 : 25); y++) {
      const flare = y < top + 6 ? 0 : Math.min(2, Math.floor((y - top - 4) / 3));
      hl(X0 - flare + (y > top + 5 ? -lx : 0), X1 + flare + (y > top + 5 ? -lx : 0), Math.min(y, 25), J);
    }
    hl(X0, X1, top + 6, K);
    if (o.apron && !coat) { for (let y = top + 6; y <= 24; y++) hl(X1 - 3, X1 + (y > top + 9 ? 1 : 0), y, "c"); V(X1 - 3, top + 7, 24, "C"); }
    if (coat) { hl(X0 - 2, X1 + 2, 23, o.hem); for (let y = top + 2; y <= 21; y += 2) P(X1 - 2, y, "k"); }
    else if (o.collar) { hl(X1 - 3, X1, top, "n"); P(X1 - 2, top + 1, "n"); }
  }
  // head: 6 wide, two eyes, a mouth
  const hx = 10 + lx + (o.hx || 0), hy = 8 - up + dy + (o.hy || 0), hair = o.hair || "a";
  for (let y = hy + 1; y <= hy + 5; y++) hl(hx, hx + 5, y, "s");
  hl(hx, hx + 5, hy, hair); hl(hx, hx + 4, hy + 1, hair); V(hx, hy + 2, hy + 3, hair);
  const eye = o.eyes === "shut" ? "z" : "k", lb = o.lookBack ? -1 : 0;
  P(hx + 2 + lb, hy + 2, eye); P(hx + 4 + lb, hy + 2, eye);
  if (lb) { V(hx + 5, hy + 1, hy + 4, hair); hl(hx + 4, hx + 5, hy + 1, hair); }
  if (o.mouth === "open") { hl(hx + 3, hx + 4, hy + 4, "d"); hl(hx + 3, hx + 4, hy + 5, "d"); }
  else if (o.mouth === "laugh") { hl(hx + 2, hx + 4, hy + 4, "d"); P(hx + 3, hy + 5, "d"); }
  else P(hx + 3 + lb, hy + 4, "d");
  if (o.ears) { P(hx - 1, hy + 2, "s"); P(hx - 1, hy + 3, "s"); P(hx - 2, hy + 2, "s"); P(hx - 2, hy + 3, "z"); P(hx - 1, hy + 4, "s"); }
  if (o.tache) { hl(hx + 2, hx + 5, hy + 3, o.tache); P(hx + 1, hy + 4, o.tache); P(hx + 5, hy + 4, o.tache); }
  // women's hair: plait, kerchief, hood, knot
  if (!man) {
    if (o.plait) {
      for (let y = hy + 2; y <= hy + 4; y++) V(hx - 1, hy + 1, y, hair);
      if (o.wind) { const d = o.wind > 0 ? -1 : 1, sx = o.wind > 0 ? hx - 1 : hx + 6; for (let i = 0; i < 7; i++) { P(sx + d * i, hy + 5 - (i >> 2), i % 2 ? "i" : hair); P(sx + d * i, hy + 6 - (i >> 2), i % 2 ? hair : "i"); } }
      else for (let i = 0; i < 9; i++) { P(hx - 1 - (i > 3 ? 1 : 0), hy + 4 + i, i % 2 ? "i" : hair); P(hx - (i > 3 ? 1 : 0), hy + 4 + i, i % 2 ? hair : "i"); }
      P(hx - 2, hy + 13, "x");
    }
    if (o.knot) { hl(hx - 2, hx - 1, hy + 2, hair); hl(hx - 2, hx - 1, hy + 3, hair); }
    if (o.kerchief) {
      hl(hx, hx + 5, hy - 1, "c"); hl(hx - 1, hx + 5, hy, "c"); hl(hx - 1, hx + 3, hy + 1, "c"); V(hx - 1, hy + 2, hy + 4, "c"); P(hx, hy + 1, "C");
      P(hx - 2, hy + 4, "c"); P(hx - 2, hy + 5, "C");
      if (o.soak) { hl(hx - 1, hx + 6, hy + 1, "Z"); hl(hx + 5, hx + 7, hy + 2, "Z"); V(hx + 7, hy + 2, hy + 3, "Z"); hl(hx - 3, hx - 2, hy + 6, "Z"); for (const [x, y] of [[7, 5], [7, 8], [-3, 8], [-2, 11], [8, 11]]) { P(hx + x, hy + y, "g"); P(hx + x, hy + y + 1, "v"); } }
    }
    // in the wet a headscarf tied under the chin, the hair seen under it; off
    // her head it lies round her neck (the older woman keeps her kerchief)
    if (coat && o.hood && o.scarf) { const S = o.scarf; hl(hx, hx + 5, hy - 1, S); hl(hx - 1, hx + 4, hy, S); hl(hx - 1, hx + 1, hy + 1, S); V(hx - 1, hy + 2, hy + 4, S); P(hx + 5, hy, hair); }
    else if (coat && o.scarf) { hl(X0 - 1, X0 + 2, top, o.scarf); P(X0 - 2, top + 1, o.scarf); }
    if (coat && o.hood) { const S = o.scarf || "c"; hl(hx + 1, hx + 4, hy + 6, S); P(hx + 2, hy + 7, S); P(hx + 4, hy + 7, S); }
    if (o.flower) { P(hx, hy + 1, "x"); P(hx - 1, hy, "x"); P(hx + 1, hy, "x"); P(hx, hy, "x"); P(hx, hy + 2, "e"); }
  }
  // hats
  if (o.hat && o.hat !== "none") {
    const low = (o.hat === "down" ? 2 : 0) + (o.wind ? 1 : 0), high = o.hat === "up" ? 4 : 0;
    hatOn(g, hx, hy - 3 + low - high, o.hatCol || "m", o.big);
    if (o.drip) { P(hx - 3, hy + 2 + low, "g"); P(hx + 9, hy + 3 + low, "g"); }
  } else if (o.drip && o.hood) { P(hx + 7, hy + 1, "g"); P(hx - 3, hy + 4, "g"); }
  // wet through: drops over hat and coat
  if (o.wet) for (const [x, y] of [[hx - 1, hy + 2], [hx + 6, hy + 4], [X0 - 1, top + 2], [X1 + 1, top + 4], [X0 + 1, top + 5], [X1 - 2, top + 3], [hx + 7, hy], [X0, 24], [X1 + 2, 22]]) { P(x, y, "g"); P(x, y + 1, "v"); }
  if (o.pin) { for (const [x, y, ch] of [[-4, 0, "x"], [-2, 0, "x"], [0, 0, "x"], [-4, 1, "x"], [-3, 1, "x"], [-2, 1, "x"], [-1, 1, "x"], [0, 1, "x"], [-3, 2, "x"], [-2, 2, "x"], [-1, 2, "x"], [-2, 3, "e"], [-2, 4, "e"], [-1, 4, "e"]]) P(X1 + x, top + 1 + y, ch); }
  if (o.accordion) {
    const a = o.accordion > 1 ? 1 : 0, x = X0 + 1;
    line(g, X0 + 1, top, X0 + 3, top + 3, "k"); line(g, X1, top, X1 - 1, top + 3, "k");
    for (let y = top + 3; y <= top + 8; y++) { hl(x - 1 - a, x + 1 - a, y, "x"); for (let k = x + 2 - a; k <= x + 5 + a; k++) P(k, y, (k + a) % 2 ? "k" : "n"); hl(x + 6 + a, x + 8 + a, y, "x"); }
    V(x + 7 + a, top + 4, top + 7, "n");
  }
  if (o.reins) { line(g, front[0] + 1, front[1], W - 1, front[1] + 2, "a"); }
  // what is carried, then the near arm and its hand over it
  let rows = out(g);
  const put = (list) => { for (const [name, x, y] of list || []) rows = stamp(rows, name.startsWith("jug") ? ITEM[name] : ringed(name === "hat" ? ["qqqqqqqqqqq", ".mmmmmmmmm.", "..qqqqqqq..", "...mmmmm..."].map((r) => r.replace(/m/g, o.hatCol || "m")) : ITEM[name]), x - 1, y - 1); };
  put(o.under);
  const g2 = rows.map((r) => [...r]);
  g.splice(0, g.length, ...g2);
  if (o.f !== null) { arm(sf, front, o.fe, K); }
  rows = out(g);
  put(o.items);
  g.splice(0, g.length, ...rows.map((r) => [...r]));
  if (o.f !== null) fist(front);
  if (back && o.grip) fist(back);
  if (o.over) for (const [x, y, ch] of o.over) P(x, y, ch);
  return out(g);
}

// ---- the poses. Walks first (0 to 3), then the two laden steps (4, 5).
const STEPS = [[-2, 2], [0, 0], [2, -2], [0, 0]];
const posesOf = (walk, laden, more) => {
  const all = { w0: { ...walk, legs: STEPS[0] }, w1: { ...walk, legs: STEPS[1] }, w2: { ...walk, legs: STEPS[2] }, w3: { ...walk, legs: STEPS[3] }, c0: { ...laden, legs: STEPS[0] }, c1: { ...laden, legs: STEPS[2] }, ...more };
  return { names: Object.keys(all), all };
};
// both hands on the jug in front of the chest
const JUG2 = { f: [18, 18], b: [16, 18], grip: 1, items: [["jug", 17, 15]] };
const HATOUT = { hat: "none", f: [21, 19], fe: [18, 19], b: [10, 19], grip: 1, items: [["hat", 11, 18]] };
const withIn = (more) => ({ ...HATOUT, items: [...more, ...HATOUT.items] });
const CHAIN = { f: [21, 18], b: [3, 18], grip: 1 };
const BOY = posesOf({}, JUG2, {
  stand: {}, reach: { f: [20, 16], items: [["jugE", 19, 15]] }, rimEmpty: { f: [20, 17] }, knuck: { lx: 3, hx: 1, dy: 1, hy: 1, f: [24, 14], fe: [19, 18] }, dip: { lx: 2, dy: 1, f: [22, 13], items: [["jugTip", 20, 13]] },
  hold: JUG2, holdOpen: { ...JUG2, mouth: "open" }, shake: { ...JUG2, f: [19, 17], b: [17, 17], items: [["jug", 18, 14]] },
  spill: { ...JUG2, mouth: "open", f: [19, 19], b: [17, 18], items: [["jugTipE", 19, 17]] }, upside: { ...JUG2, f: [19, 17], b: [17, 17], items: [["jugOverE", 18, 15]] },
  say: { ...JUG2, mouth: "open" }, nod: { ...JUG2, hy: 2 },
  tip: { up: 2, f: [21, 5], fe: [19, 12], items: [["jugTip", 20, 1]] },
  fix: { f: [16, 16], fe: [18, 19] }, down: { hy: 2, hx: 1, f: [16, 16], fe: [18, 19] }, back: { hy: 1, lx: -1 },
  hatlift: { hat: "none", f: [20, 7], fe: [20, 13], items: [["hat", 16, 5]] }, hatdown: { hat: "down" },
  hat: HATOUT, hatE: withIn([["eggB", 13, 14]]), hatEO: withIn([["eggB", 13, 14], ["orange", 18, 13]]),
  hatFace: { hat: "none", lx: 1, hx: 2, f: [22, 18], fe: [19, 19], b: [11, 18], grip: 1, items: [["eggB", 14, 14], ["orange", 19, 12], ["hat", 12, 17]] },
  chain: CHAIN, chainUp: { ...CHAIN, up: 2, f: [21, 14], b: [3, 14] }, chainPull: { ...CHAIN, lx: -2, f: [23, 15], b: [1, 15] }, chainHat: { ...CHAIN, up: 2, hat: "up", mouth: "open" },
  gone: { mouth: "laugh" },
});
const TALL = posesOf({}, {}, {
  stand: {}, hatlift: { hat: "none", f: [20, 7], fe: [20, 13], items: [["hat", 16, 5]] }, chain: CHAIN, chainUp: { ...CHAIN, up: 2, f: [21, 14], b: [3, 14] },
  pull: { lx: -1, f: [23, 17], reins: 0 }, reins: { f: [18, 18], reins: 1 }, reinsHat: { hat: "none", f: [20, 7], fe: [20, 13], b: [17, 18], items: [["hat", 16, 5]] },
});
const MUS = posesOf({ accordion: 1, f: [19, 19], b: [8, 19], grip: 1 }, { accordion: 2, f: [21, 19], b: [7, 19], grip: 1 }, {
  play1: { accordion: 1, f: [19, 19], b: [8, 19], grip: 1 }, play2: { accordion: 2, f: [21, 19], b: [7, 19], grip: 1 },
});
const BK = { f: [18, 19], b: [16, 19], grip: 1, items: [["bucket", 16, 19]] };
const OLD = posesOf({ bow: 1 }, { ...BK, bow: 1 }, {
  stand: { bow: 1 }, hold: { ...BK, bow: 1 }, nod: { ...BK, bow: 1, hy: 2, hx: 1 },
  swingBack: { bow: 1, lx: -1, f: [9, 19], b: [7, 19], grip: 1, items: [["bucket", 3, 18]] }, swing: { bow: 1, lx: 2, mouth: "open", f: [21, 14], b: [19, 15], grip: 1, items: [["bucketTip", 17, 10]] },
  empty: { ...BK, bow: 1 }, laugh: { ...BK, bow: 1, hx: -1, hy: -1, mouth: "laugh" },
  egg: { ...BK, bow: 1, under: [["egg", 19, 17]] }, show: { bow: 1, f: [23, 18], b: [16, 20], grip: 1, items: [["bucketEgg", 16, 14]] },
  bend: { bow: 1, dy: 4, lx: 2, f: [19, 22] }, flick: { bow: 1, lx: 1, f: [22, 13], fe: [19, 16], over: [[24, 11, "g"], [25, 10, "v"], [24, 13, "g"], [25, 14, "g"]] },
  palm: { bow: 1, f: [20, 17] }, palmEgg: { bow: 1, f: [20, 17], items: [["egg", 20, 14]] },
});
const HIPS = { f: [15, 20], fe: [19, 17], b: [10, 20], be: [6, 17] };
const CARRY = { f: [19, 19], b: [7, 19], grip: 1, under: [["jar", 2, 10]], items: [["bowl", 16, 16]] };
const BOWL2 = { f: [20, 19], b: [16, 19], grip: 1, items: [["bowl", 15, 16]] };
const GIRL = posesOf({ f: [17, 19] }, CARRY, {
  stand: {}, hips: HIPS, mouth: { f: [15, 12], fe: [18, 17] }, point: { f: [23, 17], b: [10, 20], be: [6, 17] },
  bend: { lx: 3, dy: 3, hy: 1, hx: 1 }, nod: { ...HIPS, hy: 2, hx: 1 }, hunch: { shrug: 1, hy: 2, eyes: "shut", f: [17, 17], b: [8, 17] },
  laugh: { hx: -2, hy: -2, lx: -1, mouth: "laugh", eyes: "shut", f: [19, 16], b: [6, 16] },
  jarReach: { f: [21, 16] }, tulip: { f: [20, 15], items: [["tulip", 19, 11]] }, pin: { lx: 1, f: [22, 16], items: [["tulip", 21, 13]] }, reach: { f: [21, 17] },
  egg: { lx: 1, f: [21, 16], items: [["egg", 21, 13]] }, orange: { lx: 1, f: [21, 16], items: [["orange", 20, 12]] },
  ear: { lx: 3, hx: 1, f: [12, 10], fe: [17, 15] }, set: { dy: 3, lx: 2, f: [21, 18], b: [16, 19], grip: 1, under: [["jar", 16, 11]], items: [["bowl", 18, 17]] },
  jar: { f: [19, 17], under: [["jar", 16, 10]] }, take: { lx: 2, dy: 2, f: [21, 18], items: [["orange", 20, 17]] }, both: BOWL2,
  jug: { f: [19, 18], items: [["jug", 18, 15]] }, jugE: { f: [19, 18], items: [["jugE", 18, 15]] }, dip: { lx: 2, dy: 2, f: [22, 14], items: [["jugTip", 20, 14]] },
  sneak: { up: 2, f: [21, 5], fe: [19, 12], items: [["jugTip", 20, 1]] }, give: { f: [22, 17], items: [["jugE", 21, 14]] },
  shut: { shrug: 1, hy: 2, eyes: "shut", f: [17, 18], b: [9, 18] }, shutJug: { shrug: 1, eyes: "shut", f: [22, 17], items: [["jugE", 21, 14]] },
  pickO: { lx: 2, dy: 2, f: [21, 18] }, gotO: { f: [20, 17], items: [["orange", 19, 13]] }, passO: { f: [18, 18], b: [13, 18], grip: 1, items: [["orange", 14, 14]] },
  pickE: { lx: 2, dy: 2, f: [21, 18], b: [5, 18], items: [["orange", 3, 14]] }, holdBoth: { f: [20, 17], b: [5, 18], items: [["orange", 3, 14], ["eggB", 20, 14]] },
  bring0: { legs: [-2, 2], f: [20, 17], b: [5, 18], items: [["orange", 3, 14], ["eggB", 20, 14]] }, bring1: { legs: [2, -2], f: [20, 17], b: [5, 18], items: [["orange", 3, 14], ["eggB", 20, 14]] },
  layEgg: { lx: 1, f: [21, 19], b: [5, 18], items: [["orange", 3, 14], ["eggB", 21, 16]] }, laid: { lx: 1, f: [21, 19], b: [5, 18], items: [["orange", 3, 14]] }, layO: { lx: 1, f: [21, 19], items: [["orange", 20, 15]] }, feel: { f: [12, 8], fe: [18, 13] },
  nose: { b: [2, 12], be: [5, 17], f: [18, 16] }, looktulip: { hx: -2, f: [20, 17], items: [["tulip", 19, 13]] },
  walktulip: { lookBack: 1, hx: -1, legs: [-2, 2], f: [20, 17], items: [["tulip", 19, 13]] }, walktulip2: { lookBack: 1, hx: -1, legs: [2, -2], f: [20, 17], items: [["tulip", 19, 13]] },
  chain: CHAIN, chainUp: { ...CHAIN, up: 2, f: [21, 14], b: [3, 14] }, chainPull: { ...CHAIN, lx: 1, f: [23, 15] },
});
const FOLD2 = { f: [20, 18], b: [16, 18], grip: 1, items: [["fold", 16, 17]] };
const OVERARM = { f: [18, 18], under: [], items: [["fold", 14, 18]] };
const sheet = (wave) => { const o = []; for (let x = 14; x <= 25; x++) for (let y = 15; y <= 22; y++) { const yy = y + Math.round(Math.sin((x + wave) / 1.7)); o.push([x, yy, x % 4 === wave % 4 ? "C" : "c"]); } return o; };
const HOST = posesOf({}, FOLD2, {
  stand: {}, arms: { f: [10, 18], fe: [19, 17], b: [15, 17], be: [7, 19] }, spread: { f: [23, 10], fe: [19, 15], b: [2, 10], be: [6, 15], mouth: "open" },
  fold: FOLD2, shake1: { f: [19, 14], b: [15, 14], over: sheet(0) }, shake2: { f: [19, 14], b: [15, 14], over: sheet(2) }, lay: { lx: 2, dy: 2, f: [22, 19], b: [18, 19], grip: 1 },
  nod: { f: [10, 18], fe: [19, 17], b: [15, 17], be: [7, 19], hy: 2, hx: 1 }, hunch: { shrug: 1, hy: 2, eyes: "shut", f: [17, 18], b: [9, 18] },
  laugh: { hx: -2, hy: -2, lx: -1, mouth: "laugh", eyes: "shut", f: [19, 17], b: [6, 17] }, pocket: { f: [16, 21], hy: 2 }, give: { lx: 2, f: [22, 17], items: [["egg", 22, 14]] },
  folding: { f: [20, 13], b: [17, 22], grip: 1, over: [[19, 15, "c"], [20, 15, "c"], [21, 15, "c"], [19, 16, "c"], [20, 16, "c"], [21, 16, "C"], [19, 17, "c"], [20, 17, "C"], [19, 18, "c"], [20, 18, "c"], [18, 19, "c"], [19, 19, "c"], [18, 20, "C"], [19, 20, "c"], [18, 21, "c"]] },
  over: OVERARM, hand: { ...OVERARM, b: [3, 17] }, turned: { f: [22, 17], b: [10, 20], items: [["fold", 8, 20]] }, jug: { f: [22, 17], b: [10, 20], under: [["fold", 8, 20]], items: [["jugE", 21, 14]] },
  put: { lx: 2, dy: 1, f: [22, 18], b: [10, 20], under: [["fold", 8, 20]], items: [["jugE", 21, 16]] }, pick: { lx: 2, f: [22, 16], b: [10, 20], under: [["fold", 8, 20]] },
  stick: { f: [22, 10], b: [10, 20], under: [["fold", 8, 20]], items: [["tulip", 22, 7]] },
  chain: CHAIN, chainUp: { ...CHAIN, up: 2, f: [21, 14], b: [3, 14] }, chainPull: { ...CHAIN, lx: -1, b: [1, 15] },
});

// ---- the sheets: who, in which clothes
const MAN = { man: true, hat: "on" };
const CAST = {
  boy: { base: { ...MAN, J: "m", K: "M", hair: "b", ears: 1, big: 1, hatCol: "m" }, poses: BOY, v: ["", "T", "C", "CT", "O", "OT"] },
  tall: { base: { ...MAN, J: "j", K: "J", leg: "J", hair: "a", tache: "a", hatCol: "j", wide: 1 }, poses: TALL, v: ["", "T", "C", "CT", "O", "OT"] },
  mus: { base: { ...MAN, J: "q", K: "Q", leg: "Q", hair: "a", hatCol: "q", wide: 1 }, poses: MUS, v: ["", "T", "C", "CT", "O", "OT"] },
  old: { base: { ...MAN, J: "M", K: "m", leg: "M", hair: "Z", tache: "n", hatCol: "m", bow: 1 }, poses: OLD, v: ["", "W", "C", "CW", "O", "OW"] },
  girl: { base: { J: "G", K: "H", coatCol: "x", coatShade: "X", hem: "G", scarf: "v", hair: "h", plait: 1, collar: 1 }, poses: GIRL, v: ["", "T", "U", "UT", "D", "DT"] },
  host: { base: { J: "x", K: "X", coatCol: "y", coatShade: "i", hem: "X", hair: "a", kerchief: 1, apron: 1, wide: 1 }, poses: HOST, v: ["", "U", "D", "K", "DK", "B", "DB", "KB"] },
};
const LOOKOF = { "": {}, T: { pin: 1 }, C: { coat: 1 }, CT: { coat: 1, pin: 1 }, O: { open: 1 }, OT: { open: 1, pin: 1 }, W: { wet: 1 }, CW: { coat: 1, wet: 1 }, OW: { open: 1, wet: 1 }, U: { coat: 1, hood: 1 }, UT: { coat: 1, hood: 1 }, D: { coat: 1 }, DT: { coat: 1, flower: 1 }, K: { soak: 1 }, DK: { coat: 1, soak: 1 }, B: { kerchief: 0, knot: 1 }, DB: { coat: 1, kerchief: 0, knot: 1 }, KB: {} };
const lookFor = (who, v) => (who === "girl" && v === "T" ? { flower: 1 } : LOOKOF[v]);
// the wind: "" still, "b" the cloth blown behind, "f" blown before (a figure looking the other way)
const WINDS = { "": 0, b: 1, f: -1 };
const framesOf = (who, v, wind, drip) => { const c = CAST[who]; return c.poses.names.map((n) => person({ ...c.base, ...c.poses.all[n], ...lookFor(who, v), wind: WINDS[wind], drip })); };
const fi = (who, name) => CAST[who].poses.names.indexOf(name);

// ---- the dog, facing right, 22 × 14
function dog(o = {}) {
  const g = grid(22, 14), [P, h] = pen(g), s = o.snow;
  const B = o.wet ? "F" : "E", S = o.wet ? "D" : "F";
  const head = (x, y, shut, ears) => {
    h(x + 1, x + 4, y, B); h(x, x + 5, y + 1, B); h(x, x + 5, y + 2, B); h(x + 1, x + 7, y + 3, B); h(x + 1, x + 6, y + 4, B);
    P(x + 3, y + 2, shut ? "a" : "k"); P(x + 7, y + 3, "k"); P(x + 6, y + 3, "k");
    if (ears) { h(x, x + 1, y - 2, S); h(x, x + 1, y - 1, S); P(x + 4, y - 1, S); P(x + 4, y - 2, S); }
    else { h(x - 1, x + 1, y + 1, S); h(x - 1, x, y + 2, S); P(x - 1, y + 3, S); }
  };
  if (o.sleep || o.lie) {
    for (let y = 9; y <= 13; y++) h(2, 13, y, y === 9 ? S : B); h(3, 11, 8, S); h(0, 2, 12, S);
    head(11, o.up ? 5 : 8, o.sleep, o.ears); h(14, 19, 13, B);
  } else if (o.flat) {
    for (let y = 10; y <= 13; y++) h(3, 14, y, y === 10 ? S : B); h(0, 3, 13, B); head(12, 9, 1); h(15, 21, 13, B); P(20, 13, "x");
  } else if (o.sit) {
    for (let y = 7; y <= 13; y++) h(4 + Math.max(0, 9 - y), 12, y, B); h(2, 7, 13, S); P(1, 12, S); h(11, 12, 12, S);
    head(9, 2 + (o.dip || 0), 0, o.ears);
  } else {
    const sx = o.sx || 0;
    for (let y = 6; y <= 10; y++) h(3 + sx, 14 + sx, y, y === 6 ? S : B);
    P(2 + sx, 5, S); P(1 + sx, 4, S); P(1 + sx, 3, S);
    const lg = o.legs || [0, 0];
    for (let y = 11; y <= 13; y++) { const t = (y - 10) / 3; for (const [x, k] of [[3, 0], [6, 1], [10, 1], [13, 0]]) h(x + Math.round(lg[k] * t), x + 1 + Math.round(lg[k] * t), y, k ? B : S); }
    head(12 + sx, 2, o.shake, 0);
    if (o.shake) { for (const [x, y] of [[0, 1], [5, 3], [9, 2], [2, 8], [18, 9], [21, 0], [11, 4], [0, 12]]) { P(x, y, "g"); P(x, y + 1, "v"); } }
  }
  // wet through: water hanging under the belly, the chin and the tail
  if (o.wet) for (const [x, y] of [[1, 5], [4, 11], [8, 11], [12, 11], [17, 8], [21, 6], [7, 7], [10, 9]]) { P(x, y, "g"); P(x, y + 1, "v"); }
  let rows = out(g);
  if (s) rows = rows.map((r, y) => [...r].map((c, x) => (x < 13 && (c === S || c === B) && (!rows[y - 1] || rows[y - 1][x] === "." || (rows[y - 2] || [])[x] === ".") ? "n" : c)).join(""));
  return rows;
}
const DOGS = { sleep: { sleep: 1 }, lift: { lie: 1, up: 1 }, liftEars: { lie: 1, up: 1, ears: 1 }, lie: { lie: 1 }, flat: { flat: 1 }, sit: { sit: 1 }, ears: { sit: 1, ears: 1 }, w0: { legs: [-2, 2] }, w1: {}, w2: { legs: [2, -2] }, w3: {}, stand: {}, shake1: { shake: 1, sx: -1 }, shake2: { shake: 1, sx: 1 } };
const DOG_N = Object.keys(DOGS);
const dogFrames = (snow, wet) => DOG_N.map((n) => dog({ ...DOGS[n], snow, wet }));

// ---- horses and the carriage
function horse(g, x, y, col, mane, step, blaze, fly, long = 0) {
  const [P, h, V] = pen(g), dx = [[-2, 2], [0, 0], [2, -2], [0, 0]][step], nd = step % 2;
  for (let i = 0; i <= 8 + long; i++) { const yy = y + 25 + i, t = i / (8 + long); for (const [lx, k] of [[x + 1, 0], [x + 4, 1], [x + 14, 0], [x + 17, 1]]) { const ox = Math.round(dx[k] * t); h(lx + ox, lx + 1 + ox, yy, i === 8 + long ? "k" : col); } }
  for (let yy = y + 18; yy <= y + 26; yy++) h(x + (yy === y + 18 ? 2 : 0), x + 19 - (yy === y + 26 ? 2 : 0), yy, col);
  V(x - 1, y + 19, y + 27, mane); V(x - 2, y + 21, y + 28, mane);
  for (let i = 0; i < 9; i++) h(x + 14 + (i >> 1), x + 20 + (i >> 1), y + 19 - i + nd, col);
  const hx = x + 19, hy = y + 8 + nd;
  h(hx, hx + 5, hy, col); h(hx, hx + 6, hy + 1, col); h(hx + 1, hx + 8, hy + 2, col); h(hx + 2, hx + 9, hy + 3, col); h(hx + 5, hx + 9, hy + 4, col); h(hx + 6, hx + 9, hy + 5, col);
  P(hx, hy - 1, col); P(hx, hy - 2, col); P(hx + 2, hy - 1, col);
  P(hx + 3, hy + 2, "k"); P(hx + 9, hy + 4, "k");
  if (blaze) { P(hx + 4, hy, "n"); P(hx + 5, hy + 1, "n"); P(hx + 6, hy + 2, "n"); P(hx + 7, hy + 3, "n"); P(hx + 8, hy + 4, "n"); }
  for (let i = 0; i < 9; i++) { P(x + 13 + (i >> 1), y + 18 - i + nd, mane); P(x + 14 + (i >> 1), y + 18 - i + nd, mane); if (fly && i % 2) { h(x + 10 + (i >> 1), x + 12 + (i >> 1), y + 18 - i + nd, mane); } }
  // the collar and its bells
  line(g, x + 15, y + 15, x + 20, y + 23, "k");
  for (const [bx, by] of [[x + 17, y + 19], [x + 19, y + 22]]) { P(bx, by, "y"); P(bx + 1, by, "y"); P(bx, by + 1, "y"); P(bx + 1, by + 1, "i"); }
}
// the men of the carriage: state → [young man, musician, tall friend], each a pose and whether he looks back
const CSTATE = { sit: ["stand", "play", "reins"], lift: ["hatlift", "play", "reinsHat"], down: ["hatdown", "play", "reins"], wave1: ["wave1", "play", "reins"], wave2: ["wave2", "play", "reins"], pull: ["wave2", "play", "pull"] };
const CNAMES = Object.keys(CSTATE);
const WAVE = (up) => ({ hat: "none", f: [21, up ? 6 : 10], fe: [20, 14], items: [["hat", 17, up ? 3 : 7]] });
function carriage(state, step, o = {}) {
  const g = grid(75, 34), [P, h, V] = pen(g), [bs, ms, ts] = CSTATE[state];
  // the far horse, dark, a head higher and further on; the near one, light, with the blaze
  horse(g, 45, -6, "u", "k", (step + 2) % 4, false, o.fly, 4);
  horse(g, 36, 0, "U", "a", step, true, o.fly);
  if (o.tulip) { for (const [x, y] of [[51, 16], [52, 16], [53, 16], [52, 15], [50, 15], [54, 15]]) P(x, y, "x"); P(52, 17, "e"); P(52, 18, "e"); }
  // the back of the carriage behind the men
  for (let y = 16; y <= 22; y++) h(1, 3, y, "H"); h(3, 36, 22, "H");
  let rows = out(g);
  const man = (who, v, pose, cx, flip, dy = 0) => {
    let r = person({ ...CAST[who].base, ...pose, ...lookFor(who, v), wind: flip ? -(o.wind || 0) : o.wind || 0 }).slice(0, 22);
    if (flip) r = mirror(r);
    rows = stamp(rows, r, cx - (flip ? W - 1 - MID : MID), 2 + dy);
  };
  const v = o.v || "";
  if (o.mus !== false) man("mus", v, MUS.all.play1 && { accordion: step % 2 + 1, f: [19 + 2 * (step % 2), 19], b: [8 - (step % 2), 19], grip: 1 }, 23, false, -2);
  const tallPose = ts === "pull" ? { f: [25, 19], fe: [19, 18], lx: 1 } : { ...TALL.all[ts], reins: 0 };
  man("tall", v, tallPose, ts === "pull" ? 27 : 33, ts === "pull");
  const kneel = bs.startsWith("wave");
  man("boy", v, kneel ? WAVE(bs === "wave1") : BOY.all[bs], 11, kneel, ts === "pull" ? 0 : kneel ? -3 : 0);
  g.splice(0, g.length, ...rows.map((r) => [...r]));
  // the side of the carriage, the wheels, the lamp, the shaft and the reins
  for (let y = 22; y <= 28; y++) h(3 + (y - 22 >> 2), 37 - (y - 22 >> 2), y, y === 22 ? "y" : "G");
  h(5, 35, 27, "H"); V(37, 18, 22, "G"); V(38, 17, 21, "G"); h(38, 47, 27, "a");
  if (ts !== "pull") line(g, 38, 20, 60, 14, "a");
  for (const cx of [9, 30]) {
    for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) { const r = Math.hypot(x, y); if (r <= 5.6 && r > 4.2) P(cx + x, 27 + y, "k"); else if (r <= 4.2) P(cx + x, 27 + y, (step % 2 ? Math.abs(x) === Math.abs(y) : !x || !y) ? "y" : "J"); }
  }
  // the lantern on the carriage's side, between the wheels
  h(19, 20, 19, "k"); h(17, 22, 20, "k"); for (let y = 21; y <= 25; y++) { P(17, y, "k"); h(18, 21, y, y === 25 ? "y" : "Y"); P(22, y, "k"); } h(18, 21, 26, "k");
  return out(g);
}
const carFrames = (o) => CNAMES.flatMap((s) => [0, 1, 2, 3].map((k) => carriage(s, k, o)));
// the horse's head over the card's end: 0 bare, 1 the tulip just taken, 2 chewing, 3 the stalk, 4 done
function muzzle(k) {
  const g = grid(26, 22), [P, h] = pen(g);
  for (let i = 0; i < 14; i++) h(Math.max(0, i - 2), i + 7, 19 - i, "U");
  for (let y = 20; y <= 21; y++) h(0, 7, y, "U");
  for (let i = 0; i < 13; i++) { h(Math.max(0, i - 3), Math.max(1, i - 1), 18 - i, "a"); }
  h(11, 17, 3, "U"); h(11, 19, 4, "U"); h(12, 21, 5, "U"); h(13, 22, 6, "U"); h(14, 22, 7, "U"); h(16, 22, 8, "U"); h(17, 22, 9, "U"); h(17, 21, 10, k === 2 ? "." : "U"); if (k === 2) h(17, 20, 11, "U");
  P(11, 2, "U"); P(11, 1, "U"); P(11, 0, "U"); P(14, 2, "U"); P(14, 1, "U");
  P(15, 5, "k"); P(21, 8, "k");
  for (const [x, y] of [[15, 3], [16, 4], [17, 5], [18, 5], [19, 6], [20, 7]]) P(x, y, "n");
  line(g, 9, 11, 14, 17, "k"); P(12, 16, "y"); P(13, 16, "y"); P(12, 17, "y"); P(13, 17, "i");
  if (k === 1) { for (const [x, y] of [[23, 9], [24, 9], [25, 9], [23, 8], [25, 8]]) P(x, y, "x"); P(22, 10, "e"); P(21, 11, "e"); P(20, 12, "e"); }
  if (k === 2) { P(23, 10, "x"); P(23, 9, "x"); P(22, 10, "e"); }
  if (k === 3) { P(22, 10, "e"); P(23, 11, "e"); P(24, 12, "e"); }
  return out(g);
}
const narrowHeads = () => { const g = grid(30, 34); horse(g, -4, -6, "u", "k", 0, false, false, 4); horse(g, -13, 0, "U", "a", 1, true); return out(g); };

// ---- the yard
// the well: low wall, two posts, a rope, the full bucket on the rim. o: ice, rain, snow, cloth (the kerchief on the rope), lamp
function well(o = {}) {
  const g = grid(22, 34), [P, h, V] = pen(g);
  V(1, 4, 27, "D"); V(2, 4, 27, "D"); V(19, 4, 27, "D"); V(20, 4, 27, "D"); h(0, 21, 3, "a");
  line(g, 3, 9, 10, 12, "F"); line(g, 10, 12, 18, 9, "F");
  if (o.cloth) { h(6, 12, 11, "c"); for (let y = 12; y <= 17; y++) h(7 + (y > 15 ? 1 : 0), 11 - (y > 16 ? 1 : 0), y, y % 3 ? "c" : "C"); }
  for (let y = 26; y <= 33; y++) h(0, 21, y, y === 26 ? "Z" : (y % 3 === 0 ? "q" : "Z"));
  for (let x = 2; x < 22; x += 5) for (let y = 27; y <= 33; y++) if (((y - 27) / 3 | 0) % 2 === (x / 5 | 0) % 2) P(x, y, "q");
  for (let y = 20; y <= 25; y++) h(5 + (y > 23 ? 1 : 0), 13 - (y > 23 ? 1 : 0), y, y === 21 || y === 24 ? "J" : "j");
  h(5, 13, 20, "Z"); h(6, 12, 19, "v");
  // a white skin of ice standing proud of the rim, cracked across
  if (o.ice) { h(5, 13, 19, "n"); h(6, 12, 18, "n"); P(8, 18, "v"); P(9, 19, "v"); P(11, 18, "p"); P(12, 19, "p"); }
  if (o.rain) { P(7, 19, "n"); P(10, 19, "n"); P(11, 19, "p"); }
  if (o.snow) { h(0, 4, 25, "n"); h(15, 21, 25, "n"); h(0, 21, 2, "n"); }
  if (o.lamp) { h(18, 21, 14, "k"); for (let y = 15; y <= 18; y++) { h(18, 21, y, "Y"); } h(18, 21, 19, "k"); }
  return out(g);
}
// the front of a low white house with its door and step
function house() {
  const g = grid(30, 34), [P, h, V] = pen(g);
  for (let y = 0; y < 5; y++) h(4 - y, 25 + y, y + 2, "R");
  for (let y = 7; y <= 33; y++) h(1, 28, y, "P");
  for (let y = 11; y <= 31; y++) h(9, 20, y, "D");
  V(8, 10, 31, "a"); V(21, 10, 31, "a"); h(8, 21, 10, "a"); V(14, 12, 30, "a"); P(18, 22, "y");
  h(6, 23, 32, "q"); h(6, 23, 33, "Z");
  return out(g);
}
const LAMP = [".qqq.", "qYYYq", "qYYYq", "qYYYq", ".qqq."];
// the table with its white cloth to the ground: 0 still, 1 blown far, 2 bare, 5 blown less.
// In a wind the cloth flies to the gate end and its hem lifts off the legs.
function table(k, snow) {
  const g = grid(30, 10), [P, h, V] = pen(g);
  if (k === 2) { h(5, 24, 1, "F"); h(5, 24, 2, "D"); V(7, 3, 9, "D"); V(22, 3, 9, "D"); }
  else {
    // [left, right] of each row of the cloth, from the second down: still, blown far, blown less
    const ROWS = k === 1 ? [[2, 24], [0, 23], [0, 23], [2, 22], [8, 22], [10, 22], [11, 21], [12, 21]]
      : k === 5 ? [[4, 24], [3, 24], [3, 24], [3, 23], [4, 23], [6, 23], [7, 23], [8, 23]] : Array(8).fill([5, 24]);
    if (k) { V(8, 3, 9, "D"); V(21, 3, 9, "D"); }
    h(5, 24, 1, "n");
    ROWS.forEach(([left, right], i) => h(left, right, 2 + i, "c"));
    if (k) { V(13, 3, k === 1 ? 7 : 8, "C"); V(18, 3, 9, "C"); }
    else { V(9, 3, 9, "C"); V(15, 3, 9, "C"); V(20, 3, 8, "C"); }
  }
  if (snow) h(5, 24, 1, "n");
  return out(g);
}
const grass = () => [0, 1, 2].map((k) => { const g = grid(16, 4), [P, h] = pen(g); h(0, 15, 3, "e"); for (let x = (k + 1); x < 16; x += 4) { P(x, 2, "e"); P(x, 1, "e"); P(x + 1, 2, "G"); } P(3 + k * 4, 0, k === 1 ? "y" : "n"); return out(g); })[0];
const fogRows = () => { const g = grid(60, 30), [P] = pen(g); for (let y = 0; y < 30; y++) for (let x = 0; x < 60; x++) { const e = Math.hypot((x - 10) / 44, (y - 18) / 15); if (e < 0.6 ? (x + y) % 2 === 0 : e < 1 && (x * 7 + y * 13) % 11 < 3) P(x, y, "Z"); } return out(g); };
// drops thrown by the bucket: a sheet of water; the puddle; drops flung by the dog
const SHEET = [".......vvvv.......", "....vvvpppgvvv....", "..vvppgggggggppvv.", ".vpggvv....vvgggpv", "vpgv..........vgpv", "vgv............vgv", ".v..............v."];
const PUDDLE = ["....vvvvvvvv....", "..vvggggppgggvv.", "vvggppggggggggvv", "..vvvvvvvvvvvv.."];
const SPRAY = [".g..........g.", "vg.g......g.gv", "....vg..gv....", "g............g", "v..g......g..v", "...v......v..."];

// ---- the art: every sheet painted on its first use
const ART = {}, SHEETS = {};
const art = (name, frames, o = {}) => { ART[name] = { frames, pal: VP_PAL, ...o }; SHEETS[name] = lazyArt({ [name]: ART[name] }); };
for (const who of Object.keys(CAST)) for (const v of CAST[who].v) for (const w of Object.keys(WINDS)) art(`${who}${v}_${w}`, framesOf(who, v, w, false).map(ringBut), { ring: false });
for (const who of ["boy", "tall", "mus", "old"]) for (const v of ["C", "CT", "CW"]) if (CAST[who].v.includes(v)) art(`${who}${v}_drip`, framesOf(who, v, "", true).map(ringBut), { ring: false });
for (const who of Object.keys(CAST)) art(`${who}Snow`, snowTop(framesOf(who, who === "girl" || who === "host" ? "U" : "C", "", false), { rel: true, thick: 2 }), { ring: false });
art("dog", dogFrames(false)); art("dogSnow", dogFrames(true)); art("dogWet", dogFrames(false, true));
for (const [k, o] of Object.entries({ car: {}, carC: { v: "C" }, carT: { v: "T", tulip: 1 }, carCT: { v: "CT", tulip: 1 }, carO: { v: "O" }, carOT: { v: "OT", tulip: 1 } })) {
  art(k, carFrames(o)); art(`${k}_narrow`, carFrames({ ...o, mus: false })); art(`${k}_wind`, carFrames({ ...o, wind: 1, fly: 1 }));
}
art("carSnow", snowTop(carFrames({ v: "C" }), { maxRow: 20 }), { ring: false });
art("muzzle", [0, 1, 2, 3, 4].map(muzzle)); art("heads", [narrowHeads()]);
for (const [k, rows] of Object.entries({ jar: JAR, jarOne: JAR_ONE, jarNone: JAR_NONE, bowl: BOWL, bowlFull: BOWL_FULL, orange: ORANGE, egg: EGG, glass: GLASS, fold: CLOTHFOLD, tulip: TULIP, tulipY: TULIP_Y, lamp: LAMP, bucket: BUCKET, sheet: SHEET, spray: SPRAY })) art(k, [rows]);
art("drop", [DROP], { ring: false }); art("jug", [JUG_E], { ring: false }); art("note", [NOTE], { ring: false }); art("sound", [SOUND], { ring: false }); art("puddle", [PUDDLE], { ring: false });
art("house", [house()]); art("fog", [fogRows()], { ring: false }); art("grass", [grass()], { ring: false });
const WELLS = [{}, { ice: 1 }, { rain: 1 }, { snow: 1 }, { snow: 1, ice: 1 }];
art("well", WELLS.flatMap((o) => [well(o), well({ ...o, cloth: 1 }), well({ ...o, lamp: 1 }), well({ ...o, cloth: 1, lamp: 1 })]));
art("table", [table(0), table(1), table(2), table(0, 1), table(2, 1), table(5)]);
const sprites = () => SHEETS;
const sp = (name) => SHEETS[name]()[name];

// ---- the story's choices (pure)
const LIST = { small: ["well"], dawn: ["cloth"], morning: ["arrive", "sprinkle", "horse"], afternoon: ["buckets", "dance"], dusk: ["home"], night: ["turnabout", "quiet"], last: ["home", "turnabout", "quiet"] };
const slotOf = (ctx) => (ctx.phase === "night" ? (ctx.rising ? "small" : "night") : ctx.phase === "dusk" && ctx.lastPhase === "dusk" ? "last" : LIST[ctx.phase] ? ctx.phase : "afternoon");
const sceneOf = (ctx) => LIST[slotOf(ctx)];
// the n-th sequence (from 0) of the part of the day
const turnOf = (slot, n) => {
  const l = LIST[slot];
  if (slot === "morning") return n === 0 ? l[0] : l[1 + ((n - 1) % 2)];
  if (slot === "afternoon") return l[n % 2];
  return l[Math.min(n, l.length - 1)];
};
function planOf(ctx, n = 0) {
  const f = ctx.family, t = Number.isFinite(ctx.temperature) ? ctx.temperature : null;
  const storm = f === "storm" || f === "exceptional", rain = f === "rain", snow = f === "snow";
  const hot = t != null ? t >= 25 : ctx.band === "hot";
  const wind = windOf(ctx) >= 2 || storm;
  return {
    scene: turnOf(slotOf(ctx), n), storm, rain, snow, wind, hot: hot && !rain && !storm && !snow,
    wet: rain || storm, coat: rain || storm || snow, freezing: ctx.band === "freezing", fog: f === "fog",
    lamp: lampsLit(ctx),
  };
}
// the yard on a card w px wide: where things stand, from the card's left
function stageOn(w) {
  if (w < 180) return null;
  if (w < 300) {
    const well = 24, him = 62, her = Math.min(w - 66, him + 40), tab = w - 40;
    return { narrow: true, w, well, him, her, table: tab, step: w - 24, door: null, between: her, free: 0 };
  }
  const door = w - 28, well = Math.max(156, door - 186), him = well + 30;
  const table = Math.max(him + 60, door - 78), her = Math.min(table - 26, him + 40);
  return { narrow: false, w, well, him, her, table, step: door, door, between: door - 40, free: well - 20 };
}

// ---- the yard as a decoration
const CARD_ROOM = 70;
function drawYard(box) {
  const s = box.data.st, at = stageOn(box.card.width);
  if (!at) { box.el.innerHTML = ""; return; }
  const base = box.h - 2, put = (name, x, up = 0, f = 0, o = {}) => { const k = sp(name); return frameHtml(k, f, x - k.w / 2, base - up - k.h + 2, o); };
  let html = "";
  if (s.road) {
    const g = sp("grass");
    for (let x = 0; x < box.w - g.w; x += g.w) html += put("grass", x + g.w / 2, -1);
    box.el.innerHTML = html;
    return;
  }
  if (at.door != null) {
    html += put("house", at.door, 0, 0, { style: "opacity:.45;", attrs: 'data-vp="house"' });
    if (s.lamp) html += steadyGlowHtml(34, at.door + 24, base - 40, {});
    html += put("lamp", at.door + 22, 34, 0, { style: s.lamp ? "" : "opacity:.45;", attrs: `data-vp="lamp" data-lit="${s.lamp ? 1 : 0}"` });
  } else if (s.lamp) html += steadyGlowHtml(30, at.well + 16, base - 34, {});
  const wf = (s.snow ? (s.ice ? 4 : 3) : s.ice ? 1 : s.rain ? 2 : 0) * 4 + (s.kerchief ? 1 : 0) + (at.door == null && s.lamp ? 2 : 0);
  html += put("well", at.well, 0, wf, { attrs: `data-vp="well" data-ice="${s.ice ? 1 : 0}" data-kerchief="${s.kerchief ? 1 : 0}"` });
  if (s.jug === "rim") html += put("jug", at.well + 14, 16, 0, { attrs: 'data-vp="jug" data-at="rim"' });
  const laid = s.cloth, t = at.table;
  html += put("table", t, 0, laid ? (s.beat === 1 ? 5 : s.beat ? 1 : s.snow ? 3 : 0) : s.snow ? 4 : 2, { attrs: `data-vp="table" data-laid="${laid ? 1 : 0}"` });
  const on = (name, x, extra = 0) => put(name, x, 16 + extra, 0, { attrs: `data-vp="${name}"` });
  if (s.jar === 2) html += on("jar", t - 14); else if (s.jar === 1) html += on("jarOne", t - 14); else if (s.jar === 0) html += on("jarNone", t - 14);
  if (s.bowl) html += on(s.bowl === 2 ? "bowlFull" : "bowl", t + 3);
  for (let i = 0; i < s.oranges; i++) html += s.storm && i < 2 ? on("orange", i ? t + 18 : t - 20, -2) : on("orange", t + 17 - (i === 2 ? 5 : i * 10), i === 2 ? 7 : 0);
  if (s.glasses) html += on("glass", t + 0) + on("glass", t + 11);
  if (s.jug === "table") html += put("jug", t + 2, 16, 0, { attrs: 'data-vp="jug" data-at="table"' });
  box.el.innerHTML = html;
}
// what stands in the yard as a scene begins
function yardFor(scene, P) {
  const laid = { cloth: true, jar: 2, bowl: 1, oranges: 3, glasses: false, jug: "rim", kerchief: false };
  const base = { road: false, snow: P.snow, ice: P.freezing && scene !== "turnabout", rain: P.wet, lamp: P.lamp || scene === "turnabout", beat: P.wind ? 2 : 0, storm: P.storm, ...laid };
  if (scene === "well" || scene === "cloth") return { ...base, cloth: false, jar: null, bowl: 0, oranges: 0 };
  if (scene === "turnabout") return { ...base, cloth: false, jar: 1, bowl: 0, oranges: 0, kerchief: true };
  if (scene === "quiet") return { ...base, cloth: false, jar: 0, bowl: 0, oranges: 0, jug: "table", kerchief: true };
  if (scene === "dance") return { ...base, glasses: true };
  if (scene === "home") return { ...base, road: true };
  return base;
}
const YARD = "vp-yard";
function yardOn(run, P) {
  const st = run.vp || (run.vp = { el: null, d: null });
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= CARD_ROOM && c.width >= 180);
  let c = cards.find((k) => k.el === st.el);
  if (!c) {
    const spot = { w: 160, up: 66 }, wide = cards.filter((k) => k.width >= 300);
    c = blankFirst(upperCards(wide.length ? wide : cards, 180, 0.9), spot)[0];
    if (!c) return null;
    st.el = c.el;
    if (st.d) { st.d.el && st.d.el.remove(); st.d = null; }
  }
  if (!st.d || st.d.dead) {
    st.d = run.decorate({
      id: YARD, zone: "top", h: 70, inset: 0, sink: 2, data: { st: yardFor(P.scene, P), el: st.el },
      pick: (cs, d) => cs.filter((k) => k.el === d.data.el),
      draw: drawYard, grow: (box) => fadeIn(box, 500), leave: fadeOut,
    });
    if (P.wind) { // the tablecloth flies (in a storm two oranges hold it)
      const decor = st.d, beat = () => {
        if (run.dead || decor.dead || st.d !== decor) return;
        const now = decor.data.st;
        if (now.beat && now.cloth) { now.beat = 3 - now.beat; DECOR.redraw(decor); }
        run.later(550, beat);
      };
      run.later(550, beat);
    }
  } else { st.d.data.st = yardFor(P.scene, P); st.d.data.el = st.el; DECOR.redraw(st.d); }
  return { d: st.d, card: c };
}
const set = (X, o) => { if (X.d && !X.d.dead) { Object.assign(X.d.data.st, o); DECOR.redraw(X.d); } };

// ---- the figures of a scene
const variantOf = (P, who, o = {}) => {
  if (who === "girl") return (P.coat ? (o.down ? "D" : "U") : "") + (o.tulip ? "T" : "");
  if (who === "host") return o.wetK ? (P.coat ? "DK" : "K") : (P.coat ? (o.down ? "D" : "U") : "") + (o.bare ? "B" : "");
  if (who === "old") return (P.coat ? "C" : P.hot ? "O" : "") + (o.wet ? "W" : "");
  return (P.coat ? "C" : P.hot ? "O" : "") + (o.tulip ? "T" : "");
};
const NAMES = { boy: { name: "boy" }, tall: { name: "tall" }, mus: { name: "musician" }, old: { name: "oldman" }, girl: { name: "girl" }, host: { name: "hostess" } };
const sheetName = (X, who, v, d) => (X.P.wind ? `${who}${v}_${d > 0 ? "b" : "f"}` : X.P.wet && SHEETS[`${who}${v}_drip`] ? `${who}${v}_drip` : `${who}${v}_`);
function actor(X, who, o = {}) {
  const { C, S, run, look, P } = X, v = variantOf(P, who, o);
  const a = C.actor(sp(sheetName(X, who, v, 1)), NAMES[who].name, {
    speed: o.speed || 44, cycle: 520,
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: null, mouth: [9, 26], brow: [8, 18] });
      if (P.snow) run.wear(el, sp(`${who}Snow`), null, null, "snow");
      el.dataset.look = v;
    },
  });
  Object.assign(a, { who, v, opts: o });
  a.el.style.opacity = "0";
  a.carry = 4;
  return a;
}
const dress = (X, a, more) => {
  Object.assign(a.opts, more);
  a.v = variantOf(X.P, a.who, a.opts);
  a.el.dataset.look = a.v;
  X.C.swap(a, sp(sheetName(X, a.who, a.v, a.dir || 1)));
};
// pose a figure, looking d (1 right, -1 left); in a wind the cloth goes the same way whichever way it looks
function pose(X, a, name, d) {
  const dir = d || a.dir || 1;
  if (X.P.wind && dir !== a.dir) X.C.swap(a, sp(sheetName(X, a.who, a.v, dir)));
  a.dir = dir;
  a.el.dataset.pose = name;
  X.C.pose(a, fi(a.who, name), dir);
}
const ax = (X, x) => X.left + Math.round(x);
// there when the scene opens: it stands where it is and fades in
function stand(X, a, x, d, name = "stand", ms = 500) {
  X.C.place(a, ax(X, x), X.y, d);
  pose(X, a, name, d);
  X.C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms);
  X.run.later(ms - 20, () => { a.el.style.opacity = "1"; });
}
// walks to x (from the card's left) and then stands in `name`; laden: with what it carries
async function go(X, a, x, name = "stand", o = {}) {
  const d = o.d || (ax(X, x) >= a.x ? 1 : -1);
  if (X.P.wind && d !== a.dir) X.C.swap(a, sp(sheetName(X, a.who, a.v, d)));
  a.dir = d;
  a.carry = o.laden ? 4 : undefined;
  a.el.dataset.pose = o.laden ? "carry" : "walk";
  await $(X.C.walk(a, X.L, ax(X, x)));
  pose(X, a, name, o.face || d);
  return true;
}
// fades in at the card's end, standing on its edge, and walks from there
async function enter(X, a, from, x, name, o = {}) {
  const d = x >= from ? 1 : -1;
  stand(X, a, from, d, o.laden ? "c0" : "w1", 450);
  return go(X, a, x, name, o);
}
const END = (X) => X.w - 24;

// ---- the dog
function dogActor(X) {
  const a = X.C.actor(sp(X.P.snow ? "dogSnow" : "dog"), "dog", { speed: 40, cycle: 420 });
  a.el.style.opacity = "0";
  return a;
}
const dogPose = (X, a, name, d) => { a.dir = d || a.dir || 1; a.el.dataset.pose = name; X.C.pose(a, DOG_N.indexOf(name), a.dir); };
function dogAt(X, a, x, name, d) { X.C.place(a, ax(X, x), X.y, d); dogPose(X, a, name, d); X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: "forwards" }); }
async function dogGo(X, a, x, name, d) {
  const dir = ax(X, x) >= a.x ? 1 : -1, n = DOG_N.indexOf("w0"), from = a.x, ms = (Math.abs(ax(X, x) - from) / 40) * 1000;
  X.C.cycle(a, n, 4, 420, dir);
  await $(X.C.move(a.el, [X.C.at(a, from, X.y), X.C.at(a, ax(X, x), X.y)], Math.max(60, ms)));
  X.C.place(a, ax(X, x), X.y, dir);
  dogPose(X, a, name, d || dir);
  return true;
}

// ---- drops, breath of the horses, little things
// drops falling one by one from (x0, y0) to (x1, y1), viewport px
async function drops(X, x0, y0, x1, y1, n, gap = 220, spread = 5, tag = "jug") {
  const all = [];
  for (let i = 0; i < n; i++) {
    const dx = n > 1 ? Math.round((i - (n - 1) / 2) * spread) : 0;
    all.push(X.C.toss(sp("drop"), 0, { x: x0, y: y0 }, { x: x1 + dx, y: y1 }, tag === "hand" ? 5 : 0, 460, { attrs: `data-vp="drop" data-from="${tag}"${X.tied ? "" : " data-sf-fixed"}` }));
    await $(X.C.wait(gap));
  }
  await Promise.all(all);
  return true;
}
// a picture on the stage that stays (a puddle, the fog); fades in
function thing(X, name, x, y, o = {}) {
  const a = X.C.actor(sp(name), o.actor || name);
  X.C.place(a, x, y, o.d || 1);
  a.el.style.opacity = "0";
  X.run.fx(a.el, [{ opacity: 0 }, { opacity: o.op || 1 }], { duration: o.ms || 500, fill: "forwards" });
  return a;
}
const gone = (X, a, ms = 500) => X.run.fx(a.el, [{ opacity: +getComputedStyle(a.el).opacity }, { opacity: 0 }], { duration: ms, fill: "forwards" });
const hop = (X, a, px, ms = 420) => X.run.fx(a.el.sq, [{ transform: "translateY(0px)" }, { transform: `translateY(${-px}px)` }, { transform: "translateY(0px)" }], { duration: ms });
const leanOf = (X, a, deg, ms = 300) => X.run.fx(a.el.sq, [{ transform: "rotate(0deg)" }, { transform: `rotate(${deg}deg)` }, { transform: "rotate(0deg)" }], { duration: ms });
const yardSound = (X, x, y) => rise(X.run, X.run.stage, sp("sound"), x, y, { up: 10, ms: 900, dx: 10 });
const noteAt = (X, x, y) => rise(X.run, X.run.stage, sp("note"), x, y, { up: 26, ms: 1500 });
// the grey at the gate end, over whatever has just come into it
const fogOver = (X) => { if (X.fog) X.fog.el.parentNode.appendChild(X.fog.el); };
// freezing: the little cloud in the bucket's ice goes with a knuckle
async function knuckle(X, him) {
  const back = X.at.him;
  await go(X, him, X.at.well + 20, "stand", { face: -1 });
  await $(X.C.wait(300));
  pose(X, him, "knuck", -1);
  await $(X.C.wait(900));
  set(X, { ice: false });
  puff(X.run, ax(X, X.at.well - 4), X.y - 30, { n: 6, spread: 12, colour: "#9fc4e8" });
  await $(X.C.wait(700));
  await go(X, him, back, "stand", { face: -1 });
  return true;
}

// ---- the scenes
async function wellScene(X) {
  const { C, at, P } = X, dg = dogActor(X), x = at.well + 10;
  dogAt(X, dg, x, P.hot ? "flat" : "sleep", -1);
  await $(C.wait(3200));
  const nose = { x: ax(X, x - 17), y: X.y - 5 };
  await drops(X, ax(X, at.well - 5), X.y - 20, nose.x, nose.y, 1, 100, 0, "bucket");
  puff(X.run, nose.x, nose.y, { n: 4, spread: 9, colour: "#9ad0ff" });
  if (!P.hot) {
    dogPose(X, dg, "lift", -1);
    await $(C.wait(1100));
    dogPose(X, dg, "stand", -1);
    await $(C.wait(500));
    await dogGo(X, dg, Math.max(20, x - 40), "lie", -1);
    await $(C.wait(600));
    dogPose(X, dg, "sleep", -1);
  } else { dogPose(X, dg, "lie", -1); await $(C.wait(1500)); dogPose(X, dg, "flat", -1); }
  await $(C.wait(3600));
  return true;
}
async function clothScene(X) {
  const { C, at, P } = X, n = at.narrow;
  const dg = n ? null : dogActor(X);
  if (dg) dogAt(X, dg, at.well + 4, "lie", -1);
  const host = actor(X, "host"), girl = actor(X, "girl");
  await enter(X, host, END(X), n ? at.table - 34 : at.table - 26, "fold", { laden: true, face: 1 });
  await $(C.wait(400));
  for (let i = 0; i < 6; i++) { pose(X, host, i % 2 ? "shake2" : "shake1", 1); await $(C.wait(230)); }
  pose(X, host, "lay", 1);
  set(X, { cloth: true, beat: P.wind ? 2 : 0 });
  await $(C.wait(800));
  pose(X, host, "stand", 1);
  await go(X, host, n ? at.her - 20 : at.him + 6, "stand", { face: 1 });
  const fd = n ? 1 : -1; // on a narrow card she comes to its gate side, so the table is before her
  await enter(X, girl, END(X), n ? at.table - 22 : at.between - 6, "both", { laden: true, face: fd });
  girl.el.dataset.pose = "carry";
  pose(X, girl, "c0", fd);
  await $(C.wait(500));
  pose(X, girl, "set", fd);
  await $(C.wait(450));
  pose(X, girl, "reach", fd);
  set(X, { jar: 2, bowl: 2 });
  await $(C.wait(700));
  for (let i = 1; i <= 3; i++) {
    pose(X, girl, "take", fd);
    set(X, i === 3 ? { bowl: 1 } : {});
    await $(C.wait(420));
    pose(X, girl, "reach", fd);
    set(X, { oranges: i });
    await $(C.wait(420));
  }
  await $(C.wait(300));
  pose(X, girl, "ear", -1);
  if (dg) dogPose(X, dg, "liftEars", -1);
  await $(C.wait(3200));
  pose(X, girl, "stand", -1);
  if (dg) dogPose(X, dg, "lie", -1);
  await $(C.wait(1500));
  return true;
}
// the carriage: its frames run while it moves or while somebody in it does something
function carriageOf(X, narrow) {
  const { C, P } = X, tul = X.tulips ? "T" : "";
  const name = P.coat ? (tul ? "carCT" : "carC") : P.hot ? (tul ? "carOT" : "carO") : tul ? "carT" : "car";
  const a = C.actor(sp(name + (P.wind ? "_wind" : narrow ? "_narrow" : "")), "carriage");
  a.el.style.opacity = "0";
  if (P.snow) X.run.wear(a.el, sp("carSnow"), null, null, "snow");
  const st = { s: "sit", moving: false, k: 0 };
  const show = () => { a.el.dataset.pose = st.s; C.pose(a, CNAMES.indexOf(st.s) * 4 + (st.k % 4), 1); };
  show();
  const tick = () => {
    if (C.halted || X.run.dead || !a.el.isConnected) return;
    st.k++;
    show();
    if (P.freezing && st.k % 7 === 0) { const p = actorAt(a.el); if (p && shown(a.el)) { breath(X.run, p.left + a.w - 20, p.top + 26); breath(X.run, p.left + a.w - 2, p.top + 14); } } // both horses
    if (st.moving && st.k % 5 === 0) { const p = actorAt(a.el); if (p && shown(a.el)) yardSound(X, p.left + a.w - 24, p.top + 40); }
    X.run.later(st.moving ? 170 : 330, tick);
  };
  X.run.later(200, tick);
  return { a, st, pose: (s) => { st.s = s; show(); } };
}
async function arriveScene(X) {
  const { C, at, P } = X, n = at.narrow;
  const girl = actor(X, "girl"), host = n ? null : actor(X, "host");
  stand(X, girl, n ? at.table - 22 : at.her, -1, "stand");
  const dg = n ? null : dogActor(X);
  if (dg) dogAt(X, dg, at.well + 22, "sit", -1);
  await $(C.wait(1400));
  if (dg) dogPose(X, dg, "ears", -1);
  for (let i = 0; i < 4; i++) { yardSound(X, ax(X, 10 + i * 3), X.y - 26 - (i % 2) * 10); await $(C.wait(420)); }
  if (n) {
    const h = thing(X, "heads", ax(X, 14), X.y, { actor: "horses", ms: 900 });
    fogOver(X);
    await $(C.wait(1400));
    const boy = actor(X, "boy");
    await enter(X, boy, 20, Math.max(74, at.her - 26), "stand");
    girl.el.dataset.seen = "1";
    pose(X, boy, "hatlift", 1);
    await $(C.wait(2200));
    pose(X, boy, "hatdown", 1);
    await $(C.wait(900));
    pose(X, girl, "mouth", -1);
    await $(C.wait(3500));
    gone(X, h);
    await $(C.wait(600));
    return true;
  }
  const car = carriageOf(X, false), w = car.a.w, stop = Math.max(w / 2 - 18, at.free - w / 2 - 8), from = -w / 2 - 20;
  X.car = car;
  fogOver(X);
  C.place(car.a, ax(X, from), X.y, 1);
  X.run.fx(car.a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, fill: "forwards" });
  car.st.moving = true;
  await $(C.move(car.a.el, [C.at(car.a, ax(X, from), X.y), C.at(car.a, ax(X, stop), X.y)], Math.min(9000, Math.max(4500, (stop - from) * 28)), "cubic-bezier(.3,.4,.6,1)"));
  C.place(car.a, ax(X, stop), X.y, 1);
  car.st.moving = false;
  await $(C.wait(1200));
  await enter(X, host, END(X), at.step, "stand");
  pose(X, host, "spread", -1);
  await $(C.wait(700));
  car.pose("lift");
  for (let i = 0; i < 6; i++) { noteAt(X, ax(X, stop - 16 + (i % 2) * 8), X.y - 60); await $(C.wait(620)); }
  car.pose("down");
  await $(C.wait(900));
  pose(X, girl, "mouth", -1);
  await $(C.wait(1200));
  noteAt(X, ax(X, stop - 14), X.y - 60);
  await $(C.wait(2600));
  return true;
}
async function sprinkleScene(X) {
  const { C, at, P } = X;
  const boy = actor(X, "boy"), girl = actor(X, "girl", { down: true });
  const hx = at.him, gx = at.narrow ? at.him + 46 : at.her;
  stand(X, boy, hx, 1);
  stand(X, girl, gx, -1, "hips");
  fogOver(X);
  await $(C.wait(1500));
  if (P.freezing) await knuckle(X, boy);
  // he takes the jug from the rim, dips it and holds it before him
  pose(X, boy, "rimEmpty", -1);
  await $(C.wait(500));
  pose(X, boy, "reach", -1);
  set(X, { jug: null });
  await $(C.wait(500));
  const fill = async () => { pose(X, boy, "dip", -1); await $(C.wait(900)); pose(X, boy, "hold", 1); return true; };
  await fill();
  await $(C.wait(900));
  pose(X, boy, "holdOpen", 1);
  await $(C.wait(900));
  pose(X, boy, "hold", 1);
  await $(C.wait(800));
  for (let i = 0; i < 8; i++) { pose(X, boy, i % 2 ? "shake" : "hold", 1); await $(C.wait(150)); }
  pose(X, boy, "spill", 1);
  const pud = thing(X, "puddle", ax(X, hx + 6), X.y + 3, { ms: 1100 });
  boy.el.parentNode.appendChild(boy.el);
  await drops(X, ax(X, hx + 21), X.y - 8, ax(X, hx + 12), X.y + 2, 5, 140, 5, "spill");
  pose(X, boy, "upside", 1);
  await $(C.wait(700));
  pose(X, girl, "bend", -1);
  await $(C.wait(2600));
  pose(X, girl, "point", -1);
  await $(C.wait(1400));
  await fill();
  pose(X, girl, "hips", -1);
  await $(C.wait(500));
  for (let i = 0; i < 6; i++) { pose(X, boy, i % 2 ? "hold" : "say", 1); await $(C.wait(240)); }
  pose(X, boy, "nod", 1);
  await $(C.wait(700));
  pose(X, boy, "hold", 1);
  pose(X, girl, "nod", -1);
  await $(C.wait(900));
  pose(X, girl, "hips", -1);
  // on his toes: a few drops on her hair
  const sprinkle = async () => {
    await go(X, boy, gx - 34, "tip", { laden: true, face: 1 });
    await $(C.wait(500));
    await drops(X, ax(X, gx - 34 + 25), X.y - 38, ax(X, gx - 2), X.y - 30, 4, 240, 4);
    pose(X, girl, "hunch", -1);
    await $(C.wait(700));
    pose(X, girl, "laugh", -1);
    hop(X, girl, 3);
    await $(C.wait(1900));
    pose(X, girl, "hips", -1);
    return true;
  };
  await sprinkle();
  if (P.hot) {
    pose(X, girl, "point", -1);
    pose(X, boy, "hold", 1);
    await $(C.wait(900));
    await go(X, boy, hx, "hold", { laden: true, face: -1 });
    await fill();
    await sprinkle();
  }
  // the jug back on the rim, the tulip from the jar, the egg and the orange into his hat
  await go(X, boy, hx, "reach", { laden: true, face: -1 });
  await $(C.wait(450));
  pose(X, boy, "rimEmpty", -1);
  set(X, { jug: "rim" });
  await $(C.wait(500));
  pose(X, boy, "stand", 1);
  gone(X, pud, 2500);
  // she takes the tulip out of the jar (on a narrow card she walks to it)
  if (at.narrow) await go(X, girl, at.table - 30, "stand", { face: 1 });
  pose(X, girl, "jarReach", 1);
  await $(C.wait(600));
  pose(X, girl, "tulip", 1);
  await $(C.wait(600));
  await go(X, girl, hx + 30, "tulip", { d: -1 });
  await go(X, boy, hx, "stand", { face: 1 });
  pose(X, girl, "pin", -1);
  await $(C.wait(1200));
  dress(X, boy, { tulip: true });
  pose(X, girl, "reach", -1);
  await $(C.wait(900));
  pose(X, boy, "hat", 1);
  await $(C.wait(600));
  // an orange from the heap and an egg from the bowl, one in each hand
  await go(X, girl, at.table - 20, "stand", { face: 1 });
  pose(X, girl, "pickO", 1);
  await $(C.wait(600));
  set(X, { oranges: 2 });
  pose(X, girl, "gotO", 1);
  await $(C.wait(500));
  pose(X, girl, "passO", 1);
  await $(C.wait(300));
  pose(X, girl, "pickE", 1);
  await $(C.wait(600));
  pose(X, girl, "holdBoth", 1);
  await $(C.wait(500));
  await bring(X, girl, hx + 30, "holdBoth", -1);
  await $(C.wait(700));
  pose(X, girl, "layEgg", -1);
  await $(C.wait(700));
  pose(X, boy, "hatE", 1);
  pose(X, girl, "laid", -1);
  await $(C.wait(800));
  pose(X, girl, "passO", -1);
  await $(C.wait(400));
  pose(X, girl, "layO", -1);
  await $(C.wait(700));
  pose(X, boy, "hatEO", 1);
  pose(X, girl, "stand", -1);
  await $(C.wait(1800));
  pose(X, boy, "hatFace", 1);
  await $(C.wait(2600));
  return true;
}
// walks with something in each hand
async function bring(X, a, x, end, d) {
  pose(X, a, "bring0", d);
  X.C.cycle(a, fi(a.who, "bring0"), 2, 520, d);
  const from = a.x;
  await $(X.C.move(a.el, [X.C.at(a, from, X.y), X.C.at(a, ax(X, x), X.y)], Math.max(400, (Math.abs(ax(X, x) - from) / 44) * 1000)));
  X.C.place(a, ax(X, x), X.y, d);
  pose(X, a, end, d);
  return true;
}
async function horseScene(X) {
  const { C, at, P } = X;
  const boy = actor(X, "boy", { tulip: true }), girl = actor(X, "girl", { tulip: false });
  const bx = 62, gx = at.narrow ? at.table - 16 : at.her;
  stand(X, boy, bx, -1);
  stand(X, girl, gx, -1);
  fogOver(X);
  await $(C.wait(900));
  pose(X, boy, "fix", -1);
  await $(C.wait(900));
  pose(X, boy, "down", -1);
  await $(C.wait(700));
  pose(X, boy, "stand", -1);
  const head = C.actor(sp("muzzle"), "horsehead");
  const hw = head.w, hx = hw / 2 - 2;
  C.place(head, ax(X, hx), X.y, 1);
  head.el.style.opacity = "0";
  fogOver(X);
  X.run.fx(head.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: "forwards" });
  await $(C.move(head.el, [C.at(head, ax(X, hx - 24), X.y), C.at(head, ax(X, hx), X.y)], 1100, "ease-out"));
  head.el.dataset.pose = "0";
  await $(C.wait(900));
  if (P.freezing) breath(X.run, ax(X, hx + 22), X.y - 22);
  // it takes the tulip
  dress(X, boy, { tulip: false });
  C.pose(head, 1, 1);
  head.el.dataset.pose = "1";
  await $(C.wait(800));
  pose(X, boy, "down", -1);
  await $(C.wait(900));
  pose(X, boy, "back", -1);
  await $(C.move(boy.el, [C.at(boy, ax(X, bx), X.y), C.at(boy, ax(X, bx + 26), X.y)], 600));
  C.place(boy, ax(X, bx + 26), X.y, -1);
  pose(X, boy, "down", -1);
  for (let i = 0; i < 12; i++) { C.pose(head, i % 2 ? 2 : 1, 1); await $(C.wait(260)); }
  C.pose(head, 3, 1);
  head.el.dataset.pose = "3";
  await $(C.wait(1200));
  C.pose(head, 4, 1);
  // the girl comes with another, and stands between them with her back to the horse
  pose(X, girl, "jarReach", 1);
  await $(C.wait(600));
  pose(X, girl, "tulip", 1);
  set(X, { jar: 2 });
  await $(C.wait(300));
  girl.el.parentNode.appendChild(girl.el);
  await go(X, girl, bx - 2, "tulip", { d: -1, face: 1 });
  if (X.P.wind) pose(X, girl, "tulip", 1);
  pose(X, boy, "stand", -1);
  await $(C.wait(500));
  pose(X, girl, "pin", 1);
  await $(C.wait(1100));
  dress(X, boy, { tulip: true });
  pose(X, girl, "reach", 1);
  await $(C.wait(800));
  await $(C.move(head.el, [C.at(head, ax(X, hx), X.y), C.at(head, ax(X, hx + 4), X.y - 8)], 700));
  await $(C.wait(700));
  pose(X, girl, "nose", 1);
  await $(C.wait(2800));
  C.pose(head, 0, 1);
  await $(C.wait(1200));
  return true;
}
async function bucketsScene(X) {
  const { C, at, P, run } = X, n = at.narrow;
  const hostAt = n ? at.w - 44 : at.door, oldAt = n ? at.w - 100 : at.between - 6;
  const host = actor(X, "host", { down: true }), old = actor(X, "old", { speed: 36 }), dg = dogActor(X);
  dogAt(X, dg, n ? at.well + 22 : at.table - 22, "sit", -1);
  if (!n) { host.el.style.opacity = "0"; }
  stand(X, host, hostAt, -1, "arms");
  host.el.parentNode.appendChild(host.el);
  await $(C.wait(700));
  // in with the full bucket, spilling at every step
  let spilling = true;
  const spill = () => {
    if (!spilling || C.halted || run.dead) return;
    const p = actorAt(old.el);
    if (p && shown(old.el)) safe(() => drops(X, p.x + 14, p.y - 14, p.x + 8, p.y, 1, 50, 0, "spill"));
    run.later(520, spill);
  };
  run.later(700, spill);
  const came = enter(X, old, 24, oldAt - 30, "hold", { laden: true });
  await $(C.wait(1600));
  // the dog sees the bucket and goes behind her
  dg.el.parentNode.insertBefore(dg.el, host.el);
  await dogGo(X, dg, hostAt + (n ? 22 : 14), "sit", 1);
  await came;
  await go(X, old, oldAt, "hold", { laden: true, face: 1 });
  spilling = false;
  await $(C.wait(600));
  pose(X, old, "nod", 1);
  await $(C.wait(900));
  pose(X, old, "hold", 1);
  pose(X, host, "nod", -1);
  await $(C.wait(800));
  pose(X, host, "hunch", -1);
  await $(C.wait(900));
  let bucket = null;
  if (P.freezing) {
    // too cold for the swing: the bucket down and a handful flicked
    pose(X, old, "bend", 1);
    bucket = thing(X, "bucket", ax(X, oldAt + 21), X.y + 2, { ms: 1, actor: "bucket" });
    await $(C.wait(800));
    pose(X, old, "flick", 1);
    await drops(X, ax(X, oldAt + 24), X.y - 28, ax(X, hostAt - 2), X.y - 36, 4, 90, 6, "hand");
    await drops(X, ax(X, oldAt + 24), X.y - 28, ax(X, hostAt + 14), X.y - 16, 2, 90, 6, "hand");
    C.swap(dg, sp("dogWet")); // and the dog has its share
  } else {
    pose(X, old, "swingBack", 1);
    await $(C.wait(600));
    pose(X, old, "swing", 1);
    const water = thing(X, "sheet", ax(X, (oldAt + hostAt) / 2), X.y - 24, { ms: 100, actor: "water" });
    water.el.dataset.vp = "sheet";
    await $(C.wait(260));
    dress(X, host, { wetK: true });
    C.swap(dg, sp("dogWet")); // the water runs down over the dog behind her
    await $(C.wait(450));
    gone(X, water, 250);
  }
  await $(C.wait(P.freezing ? 300 : 0));
  if (P.freezing) dress(X, host, { wetK: true });
  await $(C.wait(1200));
  if (!bucket) pose(X, old, "empty", 1); else pose(X, old, "stand", 1);
  // she steps back; the dog stands free before her and shakes itself
  pose(X, host, "stand", -1);
  await $(C.move(host.el, [C.at(host, ax(X, hostAt), X.y), C.at(host, ax(X, hostAt + (n ? 12 : 14)), X.y)], 500));
  C.place(host, ax(X, hostAt + (n ? 12 : 14)), X.y, -1);
  await dogGo(X, dg, hostAt - 22, "stand", -1);
  await $(C.wait(700));
  for (let i = 0; i < 12; i++) {
    dogPose(X, dg, i % 2 ? "shake1" : "shake2", -1);
    if (i % 4 === 0) rise(run, run.stage, sp("spray"), ax(X, hostAt - 22), X.y - 8, { up: 14, ms: 700, dx: 0 });
    if (i === 5) dress(X, old, { wet: true });
    await $(C.wait(170));
  }
  C.swap(dg, sp("dog")); // shaken off, the snow from its back with it
  dogPose(X, dg, "stand", -1);
  await $(C.wait(700));
  pose(X, host, "laugh", -1);
  pose(X, old, bucket ? "stand" : "laugh", 1);
  hop(X, host, 3); hop(X, old, 3);
  await $(C.wait(1800));
  // the dog goes off to the house end, out of the way of the bucket
  await dogGo(X, dg, n ? at.w - 16 : at.door + 14, "sit", -1);
  // the egg out of her apron pocket
  pose(X, old, bucket ? "palm" : "empty", 1);
  pose(X, host, "pocket", -1);
  await $(C.wait(800));
  await go(X, host, oldAt + 38, "give", { d: -1 });
  await $(C.wait(900));
  pose(X, old, bucket ? "palmEgg" : "egg", 1);
  pose(X, host, "stand", -1);
  await $(C.wait(1200));
  if (!bucket) pose(X, old, "show", 1);
  await $(C.wait(2600));
  return true;
}
async function danceScene(X) {
  const { C, at, P, run } = X, n = at.narrow;
  const D = diaryOf(run, "vodeni"), again = !!D.st.danced;
  diaryMark(D, "danced");
  const x0 = n ? at.w / 2 - 34 : Math.max(44, at.well - 70);
  const who = n ? ["girl", "boy", "host"] : ["tall", "girl", "boy", "host"];
  const L = who.map((k, i) => { const a = actor(X, k, { tulip: k === "boy" || k === "tall", down: false }); stand(X, a, x0 + i * 30, 1, "chain"); return { a, k, x: x0 + i * 30 }; });
  const mus = n ? null : actor(X, "mus", { tulip: true });
  if (mus) stand(X, mus, at.door, -1, "play1");
  if (mus && P.storm) { // back inside the door: higher, in its shade, cut off where the opening ends
    C.place(mus, ax(X, at.door), X.y - 5, -1);
    mus.el.style.filter = "brightness(.72)";
    mus.el.style.clipPath = "inset(0 calc(50% - 12px))";
  }
  const wrong = again ? "host" : "boy";
  let beat = 0;
  const music = () => {
    if (C.halted || run.dead || !mus || !mus.el.isConnected) return;
    pose(X, mus, beat % 2 ? "play2" : "play1", -1);
    if (beat % 3 === 0) noteAt(X, mus.x - 8, X.y - 48);
    beat++;
    run.later(330, music);
  };
  music();
  await $(C.wait(1200));
  const step = async (m, dx, ms = 420) => {
    const from = m.a.x;
    await $(C.move(m.a.el, [C.at(m.a, from, X.y), C.at(m.a, from + dx, X.y)], ms));
    C.place(m.a, from + dx, X.y, 1);
    return true;
  };
  const S = 12;
  for (let r = 0; r < 4; r++) {
    for (const [k, d] of [1, 1, -1, -1].entries()) {
      // the one who has not got the steps goes the other way, once
      const w = r === 0 && k === 0 ? L.find((m) => m.k === wrong) : null;
      // (the neighbour behind him is held back that beat, so that nobody runs into anybody)
      const back = w ? L[L.indexOf(w) - 1] : null;
      await Promise.all(L.filter((m) => m !== back).map((m) => step(m, m === w ? -6 : S * d)));
      if (w) {
        const i = L.indexOf(w);
        pose(X, w.a, "chainPull", 1);
        await $(C.wait(500));
        if (L[i - 1]) leanOf(X, L[i - 1].a, -10, 800);
        if (L[i + 1]) leanOf(X, L[i + 1].a, 10, 800);
        await Promise.all([step(w, 6 + S, 500), back && step(back, S, 500)]);
        pose(X, w.a, "chain", 1);
      }
      await $(C.wait(260));
    }
    const hi = P.wind ? 12 : 7;
    for (const m of L) pose(X, m.a, "chainUp", 1);
    if (r === 3) { const b = L.find((m) => m.k === "boy"); pose(X, b.a, "chainHat", 1); }
    L.forEach((m) => hop(X, m.a, hi, 520));
    await $(C.wait(560));
    for (const m of L) pose(X, m.a, "chain", 1);
    await $(C.wait(500));
  }
  await $(C.wait(1200));
  return true;
}
async function homeScene(X) {
  const { C, at, P, run } = X;
  X.tulips = true;
  const car = carriageOf(X, at ? at.narrow : false), w = car.a.w, a = car.a;
  const own = at && at.narrow, from = own ? w / 2 - 10 : -w / 2 + 20, to = own ? X.w - w / 2 + 6 : X.w + w / 2 - 30, speed = own ? (to - from) / 14 : Math.max(36, (to - from) / 20), ms = ((to - from) / speed) * 1000;
  C.place(a, ax(X, from), X.y, 1);
  run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, fill: "forwards" });
  run.glow(a.el, 28, 40, 48);
  car.st.moving = true;
  const drive = C.move(a.el, [C.at(a, ax(X, from), X.y), C.at(a, ax(X, to), X.y)], ms);
  run.later(ms - 900, () => { if (!C.halted) run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 900, fill: "forwards" }); });
  const acts = safe(async () => {
    const wave = async (n) => { for (let i = 0; i < n; i++) { car.pose(i % 2 ? "wave2" : "wave1"); await $(C.wait(330)); } return true; };
    await $(C.wait(ms * 0.1));
    await wave(Math.round(ms * 0.35 / 330));
    car.pose("pull");
    await $(C.wait(Math.max(1600, ms * 0.12)));
    car.pose("sit");
    await $(C.wait(900));
    await wave(Math.round(ms * 0.3 / 330));
    return true;
  });
  await $(drive);
  await acts;
  return true;
}
async function turnScene(X) {
  const { C, at, P } = X, n = at.narrow;
  const hostX = n ? at.table - 30 : at.her + 4;
  const host = actor(X, "host", { bare: true, down: true }), girl = actor(X, "girl", { down: true, tulip: false });
  stand(X, host, hostX, 1, "fold");
  for (let i = 0; i < 6; i++) { await $(C.wait(420)); pose(X, host, i % 2 ? "fold" : "folding", 1); }
  const wx = at.well + 26;
  await enter(X, girl, n ? at.well + 14 : 24, wx, "stand");
  pose(X, girl, "reach", -1);
  await $(C.wait(500));
  set(X, { jug: null });
  pose(X, girl, "jugE", -1);
  await $(C.wait(600));
  pose(X, girl, "dip", -1);
  await $(C.wait(1000));
  pose(X, girl, "jug", 1);
  await $(C.wait(300));
  girl.el.dataset.pose = "tiptoe";
  await go(X, girl, hostX - 38, "sneak", { face: 1 });
  await $(C.wait(700));
  await drops(X, ax(X, hostX - 38 + 25), X.y - 38, ax(X, hostX - 5), X.y - 32, 3, 280, 4);
  pose(X, girl, "jugE", 1);
  pose(X, host, "over", 1);
  await $(C.wait(1800));
  leanOf(X, host, 6, 900);
  pose(X, host, "turned", -1);
  await $(C.wait(1500));
  pose(X, girl, "give", 1);
  await $(C.wait(500));
  pose(X, host, "jug", -1);
  pose(X, girl, "shut", 1);
  await $(C.wait(900));
  pose(X, host, "put", 1);
  await $(C.wait(600));
  set(X, { jug: "table" });
  pose(X, host, "pick", 1);
  await $(C.wait(500));
  set(X, { jar: 0 });
  pose(X, host, "stick", 1);
  await $(C.wait(300));
  pose(X, host, "stick", -1);
  await $(C.wait(800));
  dress(X, girl, { tulip: true });
  pose(X, host, "over", -1);
  await $(C.wait(700));
  pose(X, girl, "stand", 1);
  await $(C.wait(500));
  pose(X, girl, "feel", 1);
  await $(C.wait(2600));
  return true;
}
async function quietScene(X) {
  const { C, at, P } = X, dg = dogActor(X);
  const x = at.narrow ? at.w - 34 : at.door - 4;
  dogAt(X, dg, x, P.hot ? "flat" : "lie", -1);
  await $(C.wait(3500));
  await drops(X, ax(X, at.well - 4), X.y - 20, ax(X, at.well - 4), X.y - 2, 1, 100, 0, "bucket");
  puff(X.run, ax(X, at.well - 4), X.y - 2, { n: 3, spread: 8, colour: "#9ad0ff" });
  await $(C.wait(700));
  dogPose(X, dg, "lift", -1);
  await $(C.wait(2600));
  dogPose(X, dg, "lie", -1);
  await $(C.wait(3500));
  return true;
}
const SCENES = { well: wellScene, cloth: clothScene, arrive: arriveScene, sprinkle: sprinkleScene, horse: horseScene, buckets: bucketsScene, dance: danceScene, home: homeScene, turnabout: turnScene, quiet: quietScene };

// ---- no card for it: a walk along the bottom of the screen
async function walk(X) {
  const { C, run } = X, vw = innerWidth, y = X.y, slot = slotOf(X.ctx);
  const speed = Math.max(44, (vw + 200) / 22);
  const list = [];
  const add = (who, back, name, o = {}) => { const a = actor(X, who, { ...o, speed }); a.carry = o.carry; a.back = back; a.name = name; list.push(a); return a; };
  const dogs = [];
  const addDog = (back) => { const d = dogActor(X); d.back = back; dogs.push(d); return d; };
  if (slot === "dusk" || (slot === "last" && X.n === 0)) {
    X.tulips = true;
    const car = carriageOf(X, true), a = car.a, w = a.w;
    C.place(a, -w / 2, y, 1);
    a.el.style.opacity = "1";
    car.st.moving = true;
    // as on a narrow card: the young man waves his hat, and is pulled down once
    const wave = (i) => {
      if (C.halted || run.dead || !a.el.isConnected) return;
      const k = i % 20;
      car.pose(k === 10 || k === 11 ? "pull" : k === 12 || k === 13 ? "sit" : i % 2 ? "wave2" : "wave1");
      run.later(330, () => wave(i + 1));
    };
    run.later(900, () => wave(0));
    await $(C.move(a.el, [C.at(a, -w / 2, y), C.at(a, vw + w / 2, y)], Math.min(20000, ((vw + w) / 40) * 1000)));
    return true;
  }
  if (slot === "small") addDog(0);
  else if (slot === "dawn") { add("host", 0, "over"); add("girl", 40, "both"); }
  else if (slot === "morning") { add("girl", 0, "walktulip"); add("boy", 38, "c0", { carry: 4 }); }
  else if (slot === "afternoon") { add("old", 0, "c0", { carry: 4 }); add("host", 36, "stand"); addDog(96); }
  else { add("girl", 0, "jug"); addDog(44); }
  const x0 = -24, x1 = vw + 30, ms = ((x1 - x0 + 100) / speed) * 1000;
  const legs = [];
  const L = { c: null, x0, x1: x1 + 100, y };
  for (const a of list) {
    C.place(a, x0 - a.back, y, 1);
    a.dir = 1;
    a.el.style.opacity = "1";
    if (a.name === "walktulip") {
      a.el.dataset.pose = "walktulip";
      C.cycle(a, fi("girl", "walktulip"), 2, 520, 1);
      legs.push(C.move(a.el, [C.at(a, x0 - a.back, y), C.at(a, x1 + 100 - a.back, y)], ms));
    } else if (a.name === "over" || a.name === "both" || a.name === "jug") {
      const f = fi(a.who, a.name);
      a.carry = f;
      const steps = () => { if (C.halted || run.dead || !a.el.isConnected) return; const p = actorAt(a.el); if (p) { C.pose(a, f, 1); hop(X, a, 2, 260); } run.later(300, steps); };
      steps();
      a.el.dataset.pose = a.name;
      legs.push(C.move(a.el, [C.at(a, x0 - a.back, y), C.at(a, x1 + 100 - a.back, y)], ms));
    } else {
      if (a.name === "c0") a.el.dataset.pose = "carry";
      legs.push(C.walk(a, L, x1 + 100 - a.back));
    }
  }
  for (const d of dogs) {
    C.place(d, x0 - d.back, y, 1);
    d.el.style.opacity = "1";
    C.cycle(d, DOG_N.indexOf("w0"), 4, 420, 1);
    legs.push(C.move(d.el, [C.at(d, x0 - d.back, y), C.at(d, x1 + 100 - d.back, y)], ms));
  }
  const ok = await Promise.all(legs);
  if (ok.some((v) => !v)) throw STOP;
  return true;
}

async function vodeni(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "vodeni"), slot = slotOf(ctx), key = `n_${slot}`, n = D.st[key] || 0;
  const P = planOf(ctx, n);
  const yard = yardOn(run, P);
  const card = yard && yard.card, at = card && stageOn(card.width);
  return castPass(run, { legs: card ? [cardLeg(card, 1, 0)] : null, speed: 44, cycle: 520 }, async (C) => {
    const X = { run, ctx, P, C, n, at, d: yard && yard.d, tied: !!card, look: LOOKS.of(ctx), tulips: false };
    if (card) {
      Object.assign(X, { left: card.l, w: card.width, y: card.top - (card.cap ? 2 : 0) });
      X.L = { c: card, x0: card.l, x1: card.r, y: X.y };
    } else Object.assign(X, { left: 0, w: innerWidth, y: innerHeight - 2 });
    if (!(await C.wait(350))) return false;
    diaryMark(D, key, n + 1);
    if (card) {
      if (P.fog && P.scene !== "home") X.fog = thing(X, "fog", ax(X, 40), X.y + 2, { op: 0.75 });
      await SCENES[P.scene](X);
      await $(C.wait(200));
      await Promise.all(C.actors.map((a) => (a.el.isConnected ? C.move(a.el, [{ opacity: +getComputedStyle(a.el).opacity }, { opacity: 0 }], 600) : true)));
    } else await walk(X);
    return true;
  });
}

defineSeason({
  id: "vodeni-ponedeljak-rs",
  name: "Vodeni ponedeljak",
  since: "0.3.4",
  version: 2,
  aka: ["Водени понедељак", "Vodeni ponedjeljak", "Polivači"],
  cultures: ["serbia"],
  region: "Bunjevac and Croat communities",
  date: DATE.westernEaster(1),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: vodeni,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the girl", select: '[data-sf-actor="girl"]' },
    decor: { name: "the yard", id: "vp-yard", min: 1 },
  },
  internals: { ART, VP_PAL, CAST, DOGS, CNAMES, LIST, sceneOf, slotOf, turnOf, planOf, stageOn, yardFor, variantOf, person, fi, sprites },
});

// Skyfolk 0.3.4, show file "sainte-catherine-fr": built from src/seasons/sainte-catherine-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "sainte-catherine-fr";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blankFirst, bob, breather, byTop, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, edgeLeg, evening, fadeIn, fadeOut, follow, fr, frameHtml, grid, keepChoice, lazyArt, line, nod, onCardEl, out, pen, puff, px, rise, shown, stamp, steadyGlowHtml, wearFrame, windOf } = K;
{ // the show's own code
// sainte-catherine-fr: La Sainte-Catherine, 25 November and the day before (friends build a tall yellow and green hat, set it on the head of a woman of twenty-five, feed her cakes, and she plants a young tree with the hat still on)
//
// The hat made by friends or workmates and worn all day, and the proverb that
// every wood takes root unless it freezes, are the research's; cakes and
// flowers have one source. The day of the making, the friends, the cat, the
// hat's trimmings, the garden and the weather are the show's own. No saint, no
// statue, nothing about marriage. No umbrellas.
// The workroom (window, door, table, hat stand) and the garden (fence, earth,
// hole) stand on cards as decorations; whatever moves is a figure, set down on
// exactly the same pixels as the decoration's picture of it.

// ---- art
const SC_PAL = {
  ...PAL,
  P: "#96305c", p: "#6e2044", B: "#4474b8", U: "#2f5288", O: "#e0802f", Q: "#ab5a1a", G: "#9295a0", g: "#6b6e79",
  H: "#c4c7ce", f: "#f1cf62", h: "#3a2316", E: "#3f9447", F: "#2b6b33", Y: "#ffd21f", C: "#c29b6a", c: "#96744a",
  T: "#9a673a", t: "#6b4423", K: "#33261f", Z: "#e8c66e", z: "#b8933f", M: "#8a3434", J: "#b29770", j: "#806a48",
  D: "#7a5232", q: "#43301f", x: "#56617a", X: "#3c455a", R: "#d94c7a", V: "#8b5cc0", I: "#bfe2ff",
  i: "#8fc4ee", W: "#e6dfd0", m: "#c9402f",
};
const FW = 30, FH = 34; // a figure's grid; feet on the last row, the body centred between columns 14 and 15
const P4 = (dx) => ({ l: [2, 7], r: [1, 7], ...dx });
// Poses: l, r = the hand [px outward from the shoulder, px down from it].
const POSES = {
  w0: P4({ legs: 0 }), w1: P4({ legs: 1 }), w2: P4({ legs: 2 }), w3: P4({ legs: 3 }), stand: P4({}),
  c0: { l: [-4, 2], r: [4, 2], legs: 0 }, c1: { l: [-4, 2], r: [4, 2], legs: 2 },
  s0: { l: [2, 7], r: [6, -6], legs: 0 }, s1: { l: [2, 7], r: [6, -6], legs: 2 },
  k0: { l: [3, -9], r: [3, -9], legs: 0 }, k1: { l: [3, -9], r: [3, -9], legs: 2 }, // both hands on the hat, walking
  hat: { l: [3, -9], r: [3, -9] },
  up: { l: [4, -12], r: [4, -12], mouth: "o" },
  reach: { l: [2, 7], r: [8, 0] }, reachL: { l: [8, 0], r: [1, 7] },
  high: { l: [2, 7], r: [8, -7] }, highL: { l: [8, -7], r: [1, 7] },
  low: { l: [1, 6], r: [8, 5] }, both: { l: [-5, 1], r: [9, 1] },
  lift: { l: [2, 7], r: [8, -10] }, liftL: { l: [8, -10], r: [1, 7] },
  higher: { l: [5, -12], r: [5, -6], mouth: "o", hy: -1 },
  frown: { l: [2, 7], r: [-4, -2], mouth: "frown", hx: 1, hy: 1 },
  clapA: { l: [3, -1], r: [3, -1] }, clapB: { l: [-4, 0], r: [-4, 0] },
  eyes: { l: [-2, -5], r: [-2, -5], eyes: "shut" },
  cheeks: { l: [1, -3], r: [1, -3], mouth: "o", hy: -1 },
  swayL: { l: [8, -3], r: [8, 0], lean: -3, mouth: "o" }, swayR: { l: [8, 0], r: [8, -3], lean: 3, mouth: "o" },
  proud: { l: [2, 6], r: [1, 6], hy: -1 },
  side: { l: [-3, 7], r: [-3, 7], face: "side" }, back: P4({ face: "back" }),
  sit: { l: [0, 6], r: [0, 6], sit: true }, sitR: { l: [0, 6], r: [8, 1], sit: true }, sitL: { l: [8, 1], r: [0, 6], sit: true },
  sitBoth: { l: [6, 1], r: [6, 1], sit: true }, sitNod: { l: [0, 6], r: [0, 6], sit: true, hy: 2, eyes: "shut" },
  thumb: { l: [-3, -2], r: [8, -3], sit: true, hy: 1 }, eat: { l: [-4, -2], r: [1, 6], sit: true, hy: 1, mouth: "o" },
  fanA: { l: [0, 6], r: [1, -4], sit: true }, fanB: { l: [0, 6], r: [6, -1], sit: true },
  hips: { l: [0, 6], r: [0, 6], elbow: true },
  bend: { l: [1, 7], r: [7, 6], bend: true }, bendB: { l: [-4, 6], r: [8, 5], bend: true },
  treadA: { l: [6, 1], r: [6, 1], legs: 1, hy: 1 }, treadB: { l: [6, 1], r: [6, 1], legs: 3, hy: -1 },
  tilt: { l: [2, 7], r: [1, 7], hx: 3, hy: 1 },
  shakeL: { l: [2, 7], r: [1, 7], hx: -3, mouth: "flat" }, shakeR: { l: [2, 7], r: [1, 7], hx: 3, mouth: "flat" },
  nod: { l: [2, 7], r: [1, 7], hy: 3, eyes: "shut" },
  // the yellow bow on his finger; her hand that takes it; the needle's two stitches
  showBow: { l: [2, 7], r: [8, -6], mouth: "o" }, showBow2: { l: [2, 7], r: [8, -8], mouth: "o" }, takeBow: { l: [2, 7], r: [8, -9] },
  sew: { l: [2, 7], r: [8, -4] }, sew2: { l: [2, 7], r: [8, -3] }, reachHi: { l: [2, 7], r: [8, -6] }, reachLow: { l: [2, 7], r: [8, 4] },
  tiltB: { l: [2, 7], r: [1, 7], hx: -3, hy: 1 },
  // the party: the flowers given, a cake taken, a bite
  giveF: { l: [2, 7], r: [6, 8] }, sitGet: { l: [0, 6], r: [6, 1], sit: true }, take: { l: [1, -3], r: [0, 6], sit: true }, cakeUp: { l: [-3, 0], r: [0, 6], sit: true },
  bite: { l: [2, 7], r: [-4, -2], mouth: "o" },
  // the cloth bird: off the top, in both hands, onto the bun
  takeTop: { l: [2, 7], r: [5, -13] }, holdC: { l: [-3, 2], r: [-3, 2] }, putBun: { l: [5, -13], r: [1, 7] },
  // the bird set on the hat from the chair; the hat held from behind
  setTop: { l: [2, 7], r: [1, -5] }, over: { l: [-1, 0], r: [-1, 0] },
  // the tree: both hands round the trunk; the ribbon and the scarf wound round it
  hugLow: { l: [-10, 6], r: [5, 6], bend: true }, pull: { l: [2, 7], r: [7, 0] },
  tie: { l: [-9, 5], r: [6, 5] }, tie2: { l: [-12, 4], r: [3, 6] }, wrap: { l: [-9, 0], r: [6, 0] }, wrap2: { l: [-11, -2], r: [3, 2] },
  // [name, then A and B on the walk]: both hands on the hat's brim at four heights, the third friend's hand on its side, both on the trunk
  ...Object.fromEntries([["cLo", [-13, 0], [8, 0]], ["cMid", [-13, -5], [8, -5]], ["cSet", [-13, -9], [8, -9]], ["cTop", [-13, -12], [8, -12]], ["steer", [2, 7], [5, -11]], ["hug", [-10, 2], [5, 2]]]
    .flatMap(([n, l, r]) => [[n, { l, r }], [`${n}A`, { l, r, legs: 1 }], [`${n}B`, { l, r, legs: 3 }]])),
  grip: { l: [-4, 3], r: [6, 3] }, dig: { l: [-5, 6], r: [7, 7], bend: true }, toss: { l: [-3, 1], r: [8, -2] },
  around: { l: [2, 7], r: [9, -1] },
};
const POSE = Object.fromEntries(Object.keys(POSES).map((k, i) => [k, i]));
const WHO = {
  cath: { name: "cath", hair: "h", style: "curls", top: "P", sleeve: "p", skirt: "P", leg: 8 },
  man: { hair: "a", style: "short", top: "B", sleeve: "U", legs: "K", leg: 11, glasses: true },
  blonde: { hair: "f", style: "bob", top: "O", sleeve: "Q", skirt: "T", leg: 7, wide: true },
  coll: { hair: "H", style: "bun", top: "G", sleeve: "g", skirt: "x", leg: 8, tape: true },
  gard: { hair: "H", style: "short", top: "T", sleeve: "t", legs: "x", leg: 9, apron: "E", boots: true, straw: true },
};
// Where a pose puts the head and hands of a figure (art cells; a hand is 2 × 2 from its cell).
function geom(who, name) {
  const w = WHO[who], p = POSES[name], drop = p.sit ? 4 : p.bend ? 4 : 0, fwd = p.bend ? 3 : p.lean || 0;
  const torso = FH - w.leg - 9 + drop, head = torso - 8 + (p.hy || 0), sy = torso + 1;
  const lx = (w.wide ? 10 : 11) + fwd, rx = (w.wide ? 19 : 18) + fwd;
  return {
    torso, head, sy, lx, rx, fwd, drop, hx: fwd + (p.hx || 0),
    l: [lx - p.l[0] - 1, sy + p.l[1]], r: [rx + p.r[0], sy + p.r[1]],
  };
}
function figure(who, name, v = {}) {
  const w = WHO[who], p = POSES[name], G = geom(who, name), g = grid(FW, FH), [P, H, V] = pen(g);
  const coat = v.coat || v.hood, top = coat ? (who === "gard" ? "E" : who === "cath" ? "p" : "x") : w.top, sl = coat ? (who === "gard" ? "F" : who === "cath" ? "K" : "X") : w.sleeve;
  const hipY = FH - w.leg + G.drop, legC = w.legs || "s";
  // legs and feet
  if (p.sit) {
    H(10, 19, hipY - 1, w.skirt || w.legs); H(10, 19, hipY, w.skirt || w.legs);
    for (const x of [11, 17]) { for (let y = hipY + 1; y < FH - 1; y++) H(x, x + 1, y, legC); H(x - (x < 15 ? 1 : 0), x + 1 + (x > 15 ? 1 : 0), FH - 1, "K"); }
  } else {
    const st = p.legs == null ? -1 : p.legs, legTop = FH - w.leg + (p.bend ? G.drop : 0);
    const spread = st === 0 || st === 2 ? 2 : 0;
    [[12, -1, 3], [16, 1, 1]].forEach(([x, dir, liftAt]) => {
      const dx = spread * dir, up = st === liftAt ? 2 : 0;
      for (let y = Math.min(legTop, FH - 4); y < FH - up; y++) {
        const k = (y - legTop) / Math.max(1, FH - 1 - legTop), xx = x + Math.round(dx * Math.max(0, k));
        H(xx, xx + 1, y, y >= FH - (w.boots ? 4 : 2) - up ? "K" : legC);
      }
      H(x + dx + (dir > 0 ? 0 : -1), x + dx + (dir > 0 ? 2 : 1), FH - 1 - up, "K");
    });
    if (w.skirt) for (let y = hipY - 1, i = 0; i < 6; y++, i++) H(11 - (i > 2 ? 1 : 0) + Math.round(G.fwd / 3), 18 + (i > 2 ? 1 : 0) + Math.round(G.fwd / 3), y, w.skirt);
    if (coat) for (let y = hipY; y < hipY + 5; y++) H(11, 18, y, top);
  }
  // torso
  const end = p.sit ? hipY - 2 : FH - w.leg + (p.bend ? 3 : -1);
  for (let y = G.torso; y <= end; y++) {
    const d = Math.round(G.fwd * Math.max(0, 1 - (y - G.torso) / 8));
    H((w.wide ? 10 : 11) + d, (w.wide ? 19 : 18) + d, y, top);
  }
  if (w.apron && !coat) for (let y = G.torso + 3; y <= Math.min(FH - 5, end + 4); y++) H(12 + Math.round(G.fwd / 3), 17 + Math.round(G.fwd / 3), y, w.apron);
  // head
  const x = 11 + G.hx, y = G.head, hair = w.hair, side = p.face === "side", back = p.face === "back";
  for (let j = 2; j <= 6; j++) H(x + (side ? 1 : 0), x + (side ? 6 : 7), y + j, back ? hair : "s");
  H(x + 1, x + 6, y + 7, back ? hair : "s");
  H(x + 1, x + 6, y, hair); H(x, x + 7, y + 1, hair); H(x, x + 7, y + 2, hair);
  if (w.style === "curls") { for (let j = 2; j <= 6; j++) { P(x - (j % 2), y + j, hair); if (!side) P(x + 7 + (j % 2), y + j, hair); else P(x + 1 - (j % 2), y + j, hair); } P(x + 2, y - 1, hair); P(x + 5, y - 1, hair); P(x, y, hair); P(x + 7, y, hair); P(x + 1, y + 3, hair); P(x + 6, y + 3, hair); }
  else if (w.style === "bob") { for (let j = 2; j <= 7; j++) { H(x - 1, x, y + j, hair); if (!side) H(x + 7, x + 8, y + j, hair); } }
  else if (w.style === "bun") { H(x + 2, x + 5, y - 3, hair); H(x + 1, x + 6, y - 2, hair); H(x + 2, x + 5, y - 1, hair); H(x + 2, x + 5, y - 1, "G"); P(x, y + 3, hair); if (!side) P(x + 7, y + 3, hair); }
  else { P(x, y + 3, hair); if (!side) P(x + 7, y + 3, hair); else H(x + 1, x + 2, y + 3, hair); }
  if (!back) {
    const ex = side ? [x + 5] : [x + 2, x + 5];
    for (const e of ex) { if (p.eyes === "shut") H(e - (e < x + 4 ? 1 : 0), e + (e < x + 4 ? 0 : 1), y + 4, "c"); else P(e, y + 4, "k"); }
    if (w.glasses) { for (const e of ex) { P(e - 1, y + 4, "G"); P(e + 1, y + 4, "G"); H(e - 1, e + 1, y + 5, "G"); } if (!side) H(x + 3, x + 4, y + 4, "G"); }
    if (side) P(x + 7, y + 5, "s");
    const mx = side ? x + 4 : x + 3;
    if (p.mouth === "o") { H(mx, mx + 1, y + 6, "M"); P(mx, y + 7, "M"); }
    else if (p.mouth === "frown") { H(mx, mx + 1, y + 6, "M"); P(mx - 1, y + 7, "M"); P(mx + 2, y + 7, "M"); P(x + 2, y + 3, "h"); P(x + 5, y + 3, "h"); }
    else if (p.mouth === "flat") H(mx, mx + 1, y + 6, "M");
    else { H(mx, mx + 1, y + 6, "M"); if (!side) { P(mx - 1, y + 5, "l"); P(mx + 2, y + 5, "l"); } }
  }
  if (v.hood) { H(x, x + 7, y - 1, top); H(x - 1, x + 8, y, top); H(x - 1, x + 8, y + 1, top); for (let j = 2; j <= 7; j++) { H(x - 1, x, y + j, top); H(x + 7, x + 8, y + j, top); } H(x + 1, x + 6, y + 8, top); }
  if (w.straw) { H(x - 3, x + 10, y + 1, "Z"); H(x - 2, x + 9, y + 2, "z"); H(x + 1, x + 6, y - 1, "Z"); H(x + 1, x + 6, y, "m"); H(x + 2, x + 5, y - 2, "Z"); }
  if (w.tape && !coat) { V(x + 2, G.torso, G.torso + 6, "Y"); V(x + 5, G.torso, G.torso + 4, "Y"); P(x + 2, G.torso + 2, "K"); P(x + 2, G.torso + 4, "K"); P(x + 5, G.torso + 2, "K"); }
  if (v.scarf) { H(x + 1, x + 6, y + 8, "m"); H(x + 1, x + 6, G.torso + 1, "m"); V(x + 5, G.torso + 1, G.torso + 5, "m"); V(x + 6, G.torso + 1, G.torso + 5, "d"); }
  // arms and hands (in front of everything)
  const arm = (sx, [hx, hy], out) => {
    const bare = v.hot;
    const seg = (x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); line(g, x0 + out, y0, x1 + out, y1, ch); };
    if (p.elbow) { const ex = sx + out * 6, ey = G.sy + 3; seg(sx, G.sy, ex, ey, sl); seg(ex, ey, hx, hy, bare ? "s" : sl); }
    else if (bare) { const mx = Math.round((sx + hx) / 2), my = Math.round((G.sy + hy) / 2); seg(sx, G.sy, mx, my, top); seg(mx, my, hx, hy, "s"); }
    else seg(sx, G.sy, hx, hy, sl);
    H(hx, hx + 1, hy, "s"); H(hx, hx + 1, hy + 1, "s");
  };
  arm(G.lx, G.l, -1);
  arm(G.rx - 1, G.r, 1);
  if (name === "showBow" || name === "showBow2") V(G.r[0], G.r[1] - 2, G.r[1], "s");
  if (name === "thumb") { V(G.r[0], G.r[1] - 3, G.r[1], "s"); V(G.r[0] + 1, G.r[1] - 2, G.r[1], "s"); }
  return out(g);
}
const sheetOf = (who, v) => Object.keys(POSES).map((n) => figure(who, n, v));
const VARS = { "": {}, Rain: { hood: true }, Coat: { coat: true }, Hot: { hot: true } };
const FIGS = {};
for (const who of Object.keys(WHO)) for (const [v, o] of Object.entries(VARS)) FIGS[who + v] = sheetOf(who, who === "cath" && v === "Rain" ? { coat: true } : o);
FIGS.gardScarf = sheetOf("gard", { coat: true, scarf: true });

// The hat: a tall crooked cone on a wide brim, its point bent over, in broad bands of yellow and green.
// n rows tall; stage 0 bare card, 1 half trimmed, 2 two thirds, 3 whole.
const HATW = 18;
const bend = (k) => Math.round(4 * Math.pow(1 - k, 2.4));
function hatFrame(n, stage) {
  const g = grid(HATW, n + 1), [P, H] = pen(g), done = [0, 0.5, 0.67, 1][stage];
  for (let r = 0; r < n - 1; r++) {
    const k = r / (n - 2), half = 1.8 + k * 4, c = 8.5 + bend(k);
    for (let x = Math.ceil(c - half); x <= Math.floor(c + half); x++) {
      const trimmed = r >= n * (1 - done);
      P(x, r + 1, trimmed ? (Math.floor((r + (x - c) * 0.45) / (n / 4.4) + 10) % 2 ? "E" : "Y") : x > c + half - 2 ? "c" : (r % 6 === 5 ? "c" : "C"));
    }
  }
  H(1, 16, n - 1, stage ? "Y" : "C"); H(0, 17, n, stage ? "E" : "c");
  return g;
}
// The trimmings, each [picture, x, y from the hat's top, as a share of its height].
const BOWY = ["YY...YY", "YYYkYYY", "YY.k.YY", "...Y.Y."], BOWG = ["EE...EE", "EEEkEEE", "EE.k.EE", "...E.E."], BOWR = ["RR...RR", "RRRkRRR", "RR.k.RR", "...R.R."];
const PAPER = [".EEE.", "EFYFE", "EYOYE", "EFYFE", ".EEE."], BLOOM = [".RRR.", "RRYRR", "RYnYR", "RRYRR", ".RRR."], BUTTONS = ["mm.BB.mm.BB", "mm.BB.mm.BB"];
const hatArt = (n) => [0, 1, 2, 3].map((s) => {
  let r = out(hatFrame(n, s));
  const put = (pic, x, k) => { r = stamp(r, pic, x, Math.round(1 + (n - 1) * k)); };
  if (s >= 2) put(BOWR, 0, n > 14 ? 0.62 : 0.5);
  if (s === 3) { put(BLOOM, 13, n > 14 ? 0.4 : 0.3); if (n > 14) put(BUTTONS, 4, 0.86); }
  return r;
});
const HAT_BIG = 19, HAT_SMALL = 11;
const BIRD = [".....uuu..", "....uukuOO", "uu..uuuu..", ".uuuuiiu..", "..uuiiiuu.", "...uuuuu..", "....m.m..."];
// The bows' ribbons flying from the hat in the wind (two frames, to the left, their knot at the right end).
const STREAM = [["YY.......", "..YYY....", ".....YYYY", "...EEEEEY", "EEE......"], ["......YY.", "YY..YY.YY", "..YY...YY", "E.....EEY", ".EEEEEE.."]];
// The clear cape over the hat, tied under her chin (on the hat's grid, 6 rows longer).
const capeArt = (n) => {
  const g = grid(HATW + 4, n + 9), [P, H, V] = pen(g);
  for (let r = 0; r <= n + 1; r++) {
    const k = Math.min(1, r / (n - 1)), half = 3 + k * 6.5, c = 10.5 + Math.round(3.4 * Math.pow(1 - k, 1.7));
    H(Math.ceil(c - half), Math.floor(c + half), r, "I"); P(Math.ceil(c - half), r, "i"); P(Math.floor(c + half), r, "i");
    if (r % 4 === 2) P(Math.floor(c + half) - 2, r, "n");
  }
  V(6, n + 2, n + 6, "i"); V(15, n + 2, n + 6, "i"); line(g, 6, n + 6, 10, n + 8, "i"); line(g, 15, n + 6, 11, n + 8, "i"); H(9, 12, n + 8, "u");
  return g.map((row) => row.join(""));
};
const snowOnHat = (n) => {
  const g = grid(HATW + 2, n + 3), [, H] = pen(g), at = (k) => Math.round(2 + (n - 1) * k);
  for (const [x, k, l] of [[11, 0, 3], [13, 0.38, 4], [1, 0.62, 4], [0, 0.95, 4], [6, 0.95, 3], [13, 0.95, 4]]) { H(x + 1, x + l, at(k), "n"); H(x + 1, x + l - 1, at(k) + 1, "g"); }
  return g.map((row) => row.join(""));
};
// The work table (48 × 19; its top is row 9): the lamp with a shade, a stem and a foot, scissors with two
// finger rings and two blades, the glue pot with its brush, the ribbon basket (full or empty).
const BASKET = ["TTTTTTTTTTTT", "CcCcCcCcCcCc", "cCcCcCcCcCcC", ".cccccccccc."];
const RIBBONS = [".RR..EYY..B.", "YYRREEBBYRRE"];
const tableFrame = (lit, full) => {
  const g = grid(48, 19), [P, H, V] = pen(g), put = (rows, x, y) => rows.forEach((r, j) => [...r].forEach((c, i) => c !== "." && P(x + i, y + j, c)));
  H(0, 47, 9, "T"); H(0, 47, 10, "t"); for (const x of [2, 44]) { V(x, 11, 18, "t"); V(x + 1, 11, 18, "T"); }
  [[3, 5], [2, 6], [1, 7]].forEach(([a, b], j) => H(a, b, 3 + j, lit ? (j === 2 ? "Z" : "Y") : j === 2 ? "d" : "m"));
  V(4, 6, 7, "z"); H(2, 6, 8, "z");
  put([".m...m.", "mnm.mnm", "mnm.mnm", ".m...m.", "..H.H..", "...G...", "..H.H..", ".H...H.", ".H...H."], 8, 0);
  H(32, 34, 6, "B"); H(32, 34, 7, "B"); H(32, 34, 8, "U"); V(33, 4, 5, "t"); P(33, 3, "a");
  if (full) put(RIBBONS, 36, 3);
  put(BASKET, 36, 5);
  return out(g);
};
const TABLE = [tableFrame(false, true), tableFrame(true, true), tableFrame(false, false), tableFrame(true, false)];
// The ribbon that hangs from the basket's end to the floor; the one the cat pulls down on itself.
const HANG = ["RR.", ".RR", "RR.", ".RR", "RR.", ".RR", "RR.", ".RR", "RR.", ".RR", "RR.", ".RR", "RR.", ".RR"];
const POUR = ["RR......", "YRR.....", ".YYRR...", "..EYYR..", "...EERR.", "....BEYY", ".....RBE", "......RY", ".....YY.", "......EE", ".....RR."];
// The cat (facing left): sitting, a paw out, pulling; a heap of ribbon on it; asleep.
const CAT_SIT = [".............", "..O...O......", "..OO.OO......", "..OOOOO......", "..OkOkO......", "..OOROO...O..", "...OOOO...OO.", "..OQOQOO...O.", "..OOOOOOO..O.", "..OQOQOOO.OO.", "..O.OO.OOOO.."];
const CAT = [
  CAT_SIT,
  fr(CAT_SIT, { 4: "OO.OkOkO.....", 5: "OOOOOROO...O.", 6: "..OOOOO...OO." }),
  fr(CAT_SIT, { 7: "OOOOOQOO...O.", 8: "OOOOOOOOO..O.", 9: "OOOQOQOOO.OO.", 10: "RR.O.OO.OOOO." }),
  [".............", "..O...O......", "..OO.OO......", ".YOOOOOYE....", ".YOkOkOEERR..", "RROOROORRREE.", "REEYYRREEYYR.", "EYYRREEBBRRYY", "RRBBYYRREEYYR", "YYRREEYYBBEER", "R.YY.RR.EE.Y."],
  // asleep, curled: two ears, the eyes shut, the back and the tail
  [".............", ".............", ".............", ".............", "..O...O......", "..OO.OO......", ".OOOOOOOQOQ..", ".OkkOkkOOQOQO", ".OOOROOOOOOOO", "..OOOOOOOOOOO", "...OOOOOOOOO."],
];
// the sleeping cat's tail, over the basket's rim
const TAIL = ["OO.", ".OO", ".QO", ".OO", "OO."];
const CHAIR = [".T.......", ".T.......", ".T.......", ".T.......", ".T.......", ".TtTtTt..", ".T.......", ".TTTTTTTT", ".tttttttt", ".T.....T.", ".T.....T.", ".T.....T.", ".T.....T."];
const QCHAIR = ["TT..........TT", "Tt.TTTTTTTT.tT", "Tt.tttttttt.tT", "Tt..........tT", "Tt.mmmmmmmm.tT", "Tt.mmmmmmmm.tT", "Tt.mmmmmmmm.tT", "Tt.mmmmmmmm.tT", "TtTTTTTTTTTTtT", "TTTTTTTTTTTTTT", "Tt..........tT", "Tt..........tT", "Tt..........tT", "Tt..........tT"];
const STAND = [".TTTTTT.", "TTTTTTTT", "...Tt...", "...Tt...", "...Tt...", "...Tt...", "...Tt...", "...Tt...", "...Tt...", "...Tt...", "...Tt...", "..TTtt..", ".TTttTt.", "TT....tt"];
// The young tree: bare, thin, a ball of roots in sacking (25 rows: a person high).
const treeFrame = () => {
  const g = grid(17, 33), [P, H, V] = pen(g);
  V(8, 1, 27, "t"); V(9, 9, 27, "T");
  for (const [a, b, c, d] of [[8, 16, 3, 10], [8, 13, 13, 7], [8, 10, 2, 3], [9, 8, 14, 2], [8, 5, 5, 0], [13, 7, 16, 4], [3, 10, 0, 8]]) line(g, a, b, c, d, "t");
  for (let y = 26; y <= 32; y++) { const h = y < 28 || y > 30 ? 3 : 4; H(9 - h, 8 + h, y, y % 3 ? "J" : "j"); }
  H(7, 10, 25, "j"); H(6, 11, 27, "a");
  return out(g);
};
const TREE = [treeFrame()];
// The hole and its earth: dug (a heap beside it), half filled, filled and trodden. Dry and wet.
const hole = (k, e, d) => {
  const g = grid(30, 9), [, H] = pen(g);
  if (k === 0) { H(9, 20, 7, "q"); H(10, 19, 8, "q"); for (const [y, a, b] of [[3, 3, 4], [4, 2, 5], [5, 1, 6], [6, 1, 7], [7, 0, 8], [8, 0, 8]]) H(a, b, y, y % 2 ? e : d); }
  if (k === 1) { H(9, 20, 5, e); H(8, 21, 6, e); H(8, 21, 7, d); H(9, 20, 8, d); for (const [y, a, b] of [[6, 2, 4], [7, 1, 6], [8, 0, 7]]) H(a, b, y, y % 2 ? e : d); }
  if (k === 2) { H(10, 19, 3, e); H(9, 20, 4, e); H(8, 21, 5, d); H(7, 22, 6, e); H(6, 23, 7, d); H(5, 24, 8, e); }
  return out(g);
};
const HOLE = [0, 1, 2].map((k) => hole(k, "D", "a")), HOLE_WET = [0, 1, 2].map((k) => hole(k, "q", "K"));
// The spade: upright, and slanted for digging (the blade down to the left).
const CAN = ["..GGG.......", ".G...G....GG", "GGGGGGG..GG.", "G.GGGGG.GG..", "GGGGGGGGG...", ".GGGGGG.....", ".GGGGGG....."];
const SPADE = ["..ttt..", "..t.t..", "...t...", "...T...", "...T...", "...T...", "...T...", "...T...", "...T...", ".GGGGG.", ".GGGGG.", ".GGGGG.", ".GGGGG.", ".GGGGG.", "..GGG.."];
const SPADE_DIG = ["..........tt", ".........t.t", ".........tt.", "........T...", ".......T....", "......T.....", ".....T......", "....T.......", "..GG........", ".GGGG.......", "GGGG........", ".GG........."];
// a flat plate of small square iced cakes, white and pink tops with one dot each
const CAKES = [".RRR..nnn..RRR.", ".RnR..nRn..RnR.", ".aaa..aaa..aaa.", "nnnnnnnnnnnnnnn", ".GGGGGGGGGGGGG."];
const CAKE = ["RRRR", "RnRR", "aaaa", "aaaa"];
const LAPFLOWERS = [".....OO.mm..", "EEyEOYOOmYm.", ".EEEEOOVVmm.", "..yEEEVYVOO."];
const SHOULDER = ["ss.", "sss"];
// the tall man's two arms from behind, over the hat: a sleeve from each shoulder, a hand on the cone and one on the brim
const OVER = ["......U......U", ".....UU.....UU", "....UU.....UU.", "..sUU.....UU..", ".sss.....UU...", ".ss.....UU....", "......sUU.....", ".....sss......", ".....ss.......", "..............", ".............."];
const FLOWERS = [".OO..mm.", "OYOOmYmm", ".OOVVmm.", "..VYVOO.", "..EVVYE.", "..EEOEE.", "...EEE..", "...yEy..", "...E.E.."];
const TAPE = ["YYYYYYYYYYYYYY", "YKYYKYYKYYKYYK"];
const HANDBOW = ["YY.k.YY", "YYYkYYY", "YY.k.YY"];
const LAMP = ["..K..", ".KKK.", "KYYYK", "KYnYK", "KYYYK", ".KKK."];
const NEEDLE = ["RR...", "..RR.", "...G.", "...G.", "...G."];
const RIB = ["YY.", ".YY", "YY.", ".YY", "YY.", "Y.Y"];
const TIED = ["YYYYYY", "Y.YY.Y", "Y....Y", "Y....."];
// one turn round the trunk, then two with the hanging end
const SCARF1 = ["mmmmmm", "mmmmmd"];
const SCARF = ["mmmmmm..", "mmmmmd..", "dddddd..", "mmmmmm..", "mmmmmmm.", "....mmm.", ".....md.", ".....mm.", ".....m.m"];
const STRAWSNOW = [".....nnnn.....", "nnn........nnn"];
const HEAP = [".RR..EE...YY.", "RREYYEERRYYEE", "EYYRREEBBRRYY", ".BBYYRREEYYR.", "..RREEYYBB..."];
const RING = ["y...y", ".y.y.", ".....", "yy.yy", ".....", ".y.y.", "y...y"];
const PUFF = [".ggg.", "gnnng", ".ggg."];

// The window: 24 × 24; sky by the phase, the weather in it.
const windowFrame = (o) => {
  const g = grid(24, 24), [P, H, V] = pen(g);
  const sky = o.dark ? "X" : o.phase === "dawn" || o.phase === "dusk" ? "O" : o.grey ? "H" : "v";
  for (let y = 2; y < 22; y++) H(2, 21, y, sky);
  for (let y = 19; y < 22; y++) H(2, 21, y, o.snow ? "n" : "F");
  if (o.tree) { const w = o.dark ? "J" : "t"; V(15, 5, 19, w); V(16, 5, 19, w); line(g, 15, 12, 12, 7, w); line(g, 16, 10, 20, 5, w); line(g, 15, 7, 13, 3, w); line(g, 16, 15, 20, 12, w); H(13, 18, 14, "Y"); H(13, 18, 15, "Y"); V(17, 16, 18, "Y"); V(14, 16, 17, "Y"); }
  if (o.rain) for (const [x, y] of [[5, 3], [8, 8], [4, 14], [16, 4], [19, 12], [15, 15], [8, 16], [18, 17]]) { line(g, x, y, x - 1, y + 3, "n"); }
  if (o.snow) for (const [x, y] of [[4, 5], [7, 11], [5, 16], [10, 3], [14, 8], [19, 4], [18, 13], [9, 14], [20, 17]]) P(x, y, "n");
  if (o.frost) for (let i = 0; i < 6; i++) { H(2, 7 - i, 2 + i, "n"); H(14 + i, 21, 21 - i, "n"); H(2, 4 - Math.floor(i / 2), 21 - i, "g"); }
  H(0, 23, 0, "T"); H(0, 23, 1, "t"); H(0, 23, 22, "T"); H(0, 23, 23, "t"); V(0, 0, 23, "T"); V(1, 1, 22, "t"); V(22, 1, 22, "t"); V(23, 0, 23, "T");
  V(11, 2, 21, "T"); H(2, 21, 11, "T");
  if (o.open) { for (let y = 2; y < 22; y++) H(12, 21, y, sky); for (let y = 19; y < 22; y++) H(12, 21, y, "F"); V(22, 0, 23, "T"); V(26 - 3, 0, 23, "t"); line(g, 21, 2, 17, 5, "T"); V(17, 5, 20, "T"); V(18, 5, 20, "i"); line(g, 17, 20, 21, 21, "T"); }
  return out(g);
};
const DOOR = (() => { const g = grid(15, 30), [P, H, V] = pen(g); for (let y = 0; y < 30; y++) H(1, 13, y, y ? "c" : "t"); V(0, 0, 29, "t"); V(14, 0, 29, "t"); V(4, 3, 27, "t"); V(10, 3, 27, "t"); H(4, 10, 3, "t"); H(4, 10, 27, "t"); H(4, 10, 14, "t"); P(12, 16, "Y"); P(12, 17, "Y"); return out(g); })();
const fence = (w, snow) => {
  const g = grid(w, 12), [P, H, V] = pen(g);
  H(0, w - 1, 4, "T"); H(0, w - 1, 8, "t");
  for (let x = 2; x < w - 2; x += 7) { V(x, 1, 11, "T"); V(x + 1, 1, 11, "t"); if (snow) { H(x, x + 1, 0, "n"); P(x, 1, "n"); } }
  if (snow) H(0, w - 1, 3, "n");
  return out(g);
};
const EARTH = (w, a, b) => { const g = grid(w, 3), [P, H] = pen(g); H(0, w - 1, 0, a); H(0, w - 1, 1, a); H(0, w - 1, 2, b); for (let x = 3; x < w; x += 5) P(x, 1, b); return out(g); };

const art = (frames, o) => ({ frames, pal: SC_PAL, ...o });
const flat = (rows, o) => art([rows], o);
const ART = {
  ...Object.fromEntries(Object.entries(FIGS).map(([n, f]) => [n, art(f)])),
  hat: art(hatArt(HAT_BIG), { ring: false }), hatS: art(hatArt(HAT_SMALL), { ring: false }),
  cape: flat(capeArt(HAT_BIG), { ring: false }), capeS: flat(capeArt(HAT_SMALL), { ring: false }),
  snow: flat(snowOnHat(HAT_BIG), { ring: false }), snowS: flat(snowOnHat(HAT_SMALL), { ring: false }),
  yellow: flat(hatArt(HAT_BIG)[3].map((r) => r.replace(/[^Y]/g, ".")), { ring: false }), yellowS: flat(hatArt(HAT_SMALL)[3].map((r) => r.replace(/[^Y]/g, ".")), { ring: false }),
  bowY: flat(BOWY), bowG: flat(BOWG), paper: flat(PAPER), buttons: flat(BUTTONS), bird: flat(BIRD), stream: art(STREAM, { ring: false }),
  table: art(TABLE), cat: art(CAT), chair: flat(CHAIR), qchair: flat(QCHAIR), stand: flat(STAND), tree: art(TREE),
  hole: art(HOLE), holeWet: art(HOLE_WET), spade: flat(SPADE), can: flat(CAN), dig: flat(SPADE_DIG), cakes: flat(CAKES), cake: flat(CAKE), lapflowers: flat(LAPFLOWERS), shoulder: flat(SHOULDER, { ring: false }), over: flat(OVER), scarf1: flat(SCARF1),
  basket: flat(BASKET), hang: flat(HANG), pour: flat(POUR), tail: flat(TAIL),
  flowers: flat(FLOWERS), tape: flat(TAPE), handbow: flat(HANDBOW), lamp: flat(LAMP), needle: flat(NEEDLE), rib: flat(RIB),
  tied: flat(TIED), scarf: flat(SCARF), strawsnow: flat(STRAWSNOW, { ring: false }), heap: flat(HEAP), ring: flat(RING), puff: flat(PUFF, { ring: false }), door: flat(DOOR),
};
const sprites = lazyArt(ART);
// The backdrops whose width or weather differ are painted on first use.
const SKIES = ["day", "dawn", "dusk", "grey", "dark"];
const WINDOWS = {};
for (const sky of SKIES) for (const wx of ["dry", "rain", "snow", "frost", "open"]) for (const tree of [0, 1]) {
  WINDOWS[`${sky}-${wx}-${tree}`] = { frames: [windowFrame({ dark: sky === "dark", grey: sky === "grey", phase: sky, rain: wx === "rain", snow: wx === "snow", frost: wx === "frost", open: wx === "open", tree })], pal: SC_PAL };
}
const windows = lazyArt(WINDOWS);
const GROUND = 100; // art px: the garden's fence and earth
const grounds = lazyArt({ fence: flat(fence(GROUND, false)), fenceSnow: flat(fence(GROUND, true)), earth: flat(EARTH(GROUND, "D", "a")), earthWet: flat(EARTH(GROUND, "q", "K")), earthSnow: flat(EARTH(GROUND, "n", "a")) });

// ---- the story's choices (pure; the unit tests check it)
const STAGE = [0, 0, 1, 2, 3, 3]; // the hat on the 24th, by the time of day
function plan(ctx, st = {}) {
  const f = ctx.family, cl = cell(ctx), wet = f === "rain" || f === "storm";
  // the ground goes by the thermometer, not by how cold the wind feels
  const freezing = Number.isFinite(ctx.temperature) ? ctx.temperature <= 0 : ctx.band === "freezing", wind = windOf(ctx) >= 2 && f !== "storm";
  let scene;
  if (ctx.part === "lead") scene = cl <= 1 ? "cone" : cl <= 3 ? "make" : "top";
  else if (cl <= 1) scene = "ready";
  else if (cl === 2) scene = st.crowned ? "party" : "crown";
  else if (cl === 3) scene = f === "storm" ? "party" : "plant";
  else scene = cl === 4 ? "party" : "evening";
  return {
    scene,
    stage: STAGE[cl],
    wet, wind,
    storm: f === "storm",
    snow: f === "snow",
    fog: f === "fog",
    hot: ctx.band === "hot",
    freezing,
    lit: cl === 0 ? false : scene === "evening" || cl >= 4 || ctx.phase === "dawn",
    sky: cl === 0 || ctx.phase === "night" ? "dark" : ctx.phase === "dawn" ? "dawn" : ctx.phase === "dusk" ? "dusk" : wet || f === "snow" || f === "fog" || f === "cloudy" ? "grey" : "day",
    // the tree stands in the garden once planted, and from dusk on seen or not
    planted: !freezing && ctx.part === "day" && (!!st.planted || cl >= 4),
    byDoor: ctx.part === "day" && f === "storm" && cl === 3,
  };
}
// Where things stand, px from the stage's left (200 wide).
const SW = 200;
const AT = { door: 18, window: 62, table: 96, basket: 132, chair: 112, sit: 148, stand: 164, hole: 67, wall: 30 };
const HAT_ON_TABLE = 20, HAT_ON_STAND = 24, HEAD = 46;
// Under one and a half persons' room above the card the hat is as tall as her head and a half.
const ROOM_FOR_HAT = 102;

// The stage's cards: the workroom and, where there is a second, the garden.
function stagesOn(list) {
  const wide = list.filter((c) => c.width >= SW);
  const room = wide.filter((c) => c.room >= 72);
  return room.length ? room : wide;
}
const SC_ROOM = { id: "sc-room" }, SC_GARDEN = { id: "sc-garden" };
const floorOf = (c) => c.top - (c.cap ? 2 : 0);
// A picture standing in a backdrop as an actor of the same sprite would: centred on x, its foot y px above the floor.
const still = (sp, x, y, base, f = 0, attrs = "", flip = false) => frameHtml(sp, f, x - sp.w / 2, base - y - sp.h + 2, { attrs, flip });
function drawRoom(box) {
  const S = sprites(), o = box.data, c = box.card, base = floorOf(c) - box.y, x0 = Math.round(c.left - box.x + Math.max(0, (c.width - SW) / 2));
  const win = windows()[o.window];
  let h = still(S.door, x0 + AT.door, 0, base) + still(win, x0 + AT.window, 26, base, 0, 'data-sc="window"');
  if (o.byDoor) h += still(S.tree, x0 + AT.door + 24, 0, base, 0, 'data-sc="doortree"');
  if (o.queen) h += still(S.qchair, x0 + AT.sit, 0, base);
  if (o.stand) h += still(S.stand, x0 + AT.stand, 0, base);
  h += still(S.table, x0 + AT.table, 0, base, (o.lit ? 1 : 0) + (o.hang ? 0 : 2), 'data-sc="table"');
  if (o.lit) h += steadyGlowHtml(48, x0 + AT.table - 38, base - 28, { opacity: 0.8 });
  if (o.cat != null) h += still(S.cat, x0 + o.catX, o.catY, base, o.cat, 'data-sc="cat"');
  // asleep in the basket: its rim in front of it, the tail over the rim
  if (o.cat === 4) h += still(S.basket, x0 + AT.basket, HAT_ON_TABLE, base, 0, 'data-sc="basket"') + still(S.tail, x0 + AT.basket + 11, HAT_ON_TABLE + 2, base);
  if (o.hang) h += still(S.hang, x0 + AT.basket + 12, 0, base);
  if (o.hat != null) {
    const x = x0 + (o.stand ? AT.stand : AT.table), y = o.stand ? HAT_ON_STAND : HAT_ON_TABLE, hat = S[o.small ? "hatS" : "hat"];
    h += still(hat, x, y, base, o.hat, `data-sc="hat" data-stage="${o.hat}"`);
    for (const [name, dx, dy] of o.trim || []) h += frameHtml(S[name], 0, x - hat.w / 2 + dx, base - y - hat.h + 2 + dy, { attrs: `data-sc="trim"` });
    if (o.bird) h += still(S.bird, x + 7, y + (o.small ? HAT_SMALL : HAT_BIG) * 2 - 6, base, 0, 'data-sc="bird"');
  }
  box.el.innerHTML = h;
}
function drawGarden(box) {
  const S = sprites(), G = grounds(), o = box.data, c = box.card, base = floorOf(c) - box.y, x0 = Math.round(c.left - box.x + Math.max(0, (c.width - SW) / 2));
  let h = still(G[o.snow ? "fenceSnow" : "fence"], x0 + SW / 2, 0, base) + still(G[o.wet ? "earthWet" : o.snow ? "earthSnow" : "earth"], x0 + SW / 2, -5, base, 0, `data-sc="earth" data-wet="${o.wet ? 1 : 0}"`);
  if (o.wall) h += still(S.tree, x0 + AT.wall, 0, base, 0, 'data-sc="walltree"') + (o.taken ? "" : still(S.spade, x0 + AT.wall + 18, 0, base));
  if (o.wall && o.scarf) h += still(S.scarf, x0 + AT.wall + 2, 20, base, 0, 'data-sc="scarf"');
  if (o.tree) {
    h += still(S.tree, x0 + AT.hole, 0, base, 0, 'data-sc="planted"') + still(S[o.wet ? "holeWet" : "hole"], x0 + AT.hole, -3, base, 2);
    h += still(S.tied, x0 + AT.hole, 22, base, 0, 'data-sc="ribbon"');
  } else if (!o.wall) h += still(S[o.wet ? "holeWet" : "hole"], x0 + AT.hole, -3, base, 0, 'data-sc="hole"');
  box.el.innerHTML = h;
}
// The backdrops for this window: → { room, garden, card (the room's), gcard }, or null without a wide card.
function backdrops(run) {
  const st = run.sc || (run.sc = { els: new Set(), room: null, garden: null });
  const cards = stagesOn(DECOR.forPass(run.owner));
  if (!cards.length) return null;
  const spot = { w: SW, up: 80 };
  const two = keepChoice(blankFirst(byTop(cards, (c) => c.top < innerHeight * 0.95), spot), st.els, 2, (c) => cards.some((k) => k.el === c.el), spot);
  const list = two.length ? two : cards.slice(0, 2);
  return { card: list[0], gcard: list[1] || list[0], shared: !list[1] };
}
function decorate(run, spec, el, data, draw) {
  return run.decorate({ id: spec.id, zone: "top", h: 80, inset: 0, sink: 8, slide: false, data, pick: onCardEl(el), draw, grow: (b) => fadeIn(b, 500), leave: fadeOut });
}
const setStage = (d, o) => { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } };

// ---- the figures
function makeStage(X) {
  const { C, run, S, P, look, outdoor } = X;
  const variant = (who) => {
    if (outdoor && P.freezing && who === "gard") return X.D && X.D.st.scarfed ? "Coat" : "Scarf";
    if (outdoor && P.wet) return "Rain";
    if (P.hot) return "Hot";
    return outdoor && (P.freezing || P.snow) ? "Coat" : "";
  };
  X.person = (who, o = {}) => {
    const a = C.actor(S[who + variant(who)], who, { speed: o.speed || 80, cycle: 480, dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: null });
    } });
    if (who === "gard" && outdoor && P.snow) a.straw = wearFrame(a.el, S.strawsnow, 18, 14, "snow");
    a.who = who;
    a.pose = "stand";
    a.held = [];
    a.el.dataset.pose = "stand";
    if (outdoor && P.freezing) follow(run, a.el, breather(run, [14, 40], { every: 1500, fx: (r, x, y) => rise(r, r.stage, S.puff, x, y, { up: 8, ms: 1100, dx: a.d * 7 }) }), 150);
    return a;
  };
  // where a hand is on the screen
  X.hand = (a, side = "r") => { const h = geom(a.who, a.pose)[side]; return { x: a.x + a.d * ((h[0] + 2) * 2 - a.w / 2), y: a.y - a.h + 2 + (h[1] + 2) * 2 }; };
  const settle = (a, k) => {
    const g = geom(a.who, a.pose)[k.side], x = (g[0] + 2) * 2 - k.gx, y = (g[1] + 2) * 2 - k.gy;
    k.box.style.left = `${x}px`;
    k.box.style.top = `${y}px`;
  };
  // what lies on the straw hat goes with the head
  const snowed = (a, pose) => {
    if (!a.straw) return;
    const G = geom(a.who, pose);
    a.straw.style.left = `${18 + G.hx * 2}px`;
    a.straw.style.top = `${14 + (G.head - geom(a.who, "stand").head) * 2}px`;
  };
  X.to = (a, pose, dir = a.d) => { a.pose = pose; a.el.dataset.pose = pose; C.pose(a, POSE[pose], dir); a.held.forEach((k) => settle(a, k)); snowed(a, pose); };
  // a thing in a hand: its point (gx, gy) at the hand's middle
  X.give = (a, name, side = "r", gx, gy, f = 0) => {
    const sp = S[name], k = { side, name, gx: gx == null ? sp.w / 2 : gx, gy: gy == null ? sp.h / 2 : gy };
    k.box = wearFrame(a.el, sp, 0, 0, name, f);
    a.held.push(k);
    settle(a, k);
    return k;
  };
  X.drop = (a, k) => { if (!k) return; a.held = a.held.filter((j) => j !== k); k.box.remove(); };
  X.walkPose = (a, two) => { a.pose = two || "w0"; a.still = null; a.carry = two ? POSE[two] : null; a.held.forEach((k) => settle(a, k)); snowed(a, a.pose); };
  // walk a figure to x (speed tied to the way it has to go)
  X.go = async (a, x, o = {}) => {
    const d = Math.sign(x - a.x) || a.d, ms = o.ms;
    // already there (a narrow card): nothing to walk
    if (Math.abs(x - a.x) < 2) { X.to(a, o.end || (o.pose === "k0" ? "hat" : "stand"), d); return true; }
    X.walkPose(a, o.pose);
    a.el.dataset.pose = "walk";
    const ok = await C.walk(a, o.leg || X.leg, x, ms ? Math.abs(x - a.x) / (ms / 1000) : a.speed);
    if (ok) X.to(a, o.end || (o.pose === "k0" ? "hat" : "stand"), d);
    return ok;
  };
  X.fade = (a, from, to, ms = 500) => { a.el.style.opacity = String(from); return C.move(a.el, [{ opacity: from }, { opacity: to }], ms); };
  // fade in standing at an end of the card, then walk
  X.enter = async (a, x, o = {}) => {
    const from = o.from != null ? o.from : X.endL;
    C.place(a, from, X.y, Math.sign(x - from) || 1);
    a.el.style.opacity = "0";
    X.to(a, o.pose === "k0" ? "hat" : "stand", a.d);
    if (o.wait && !(await C.wait(o.wait))) return false;
    if (!(await X.fade(a, 0, 1, 350))) return false;
    return X.go(a, x, { pose: o.pose, ms: Math.min(4000, Math.max(300, (Math.abs(x - from) / a.speed) * 1000)) });
  };
  X.leave = async (a, o = {}) => {
    const to = o.to != null ? o.to : X.endR;
    if (o.wait && !(await C.wait(o.wait))) return false;
    if (!(await X.go(a, to, { pose: o.pose, ms: Math.min(4000, Math.max(300, (Math.abs(to - a.x) / a.speed) * 1000)) }))) return false;
    return X.fade(a, 1, 0, 350);
  };
  // she walks to x with the hat on her head (wearOff: and both fade there)
  X.wearWalk = async (a, hat, x, o = {}) => {
    if (o.wait && !(await C.wait(o.wait))) return false;
    const ms = o.ms || Math.min(4500, Math.max(600, (Math.abs(x - a.x) / a.speed) * 1000)), from = hat.x, to = x + (hat.x - a.x);
    hat.x = to;
    const all = await Promise.all([X.go(a, x, { ms, pose: o.pose, end: o.end }), C.move(hat.el, [C.at(hat, from, hat.y), C.at(hat, to, hat.y)], ms)]);
    return all.every(Boolean);
  };
  X.wearOff = async (a, hat, x, o = {}) => (await X.wearWalk(a, hat, x, o)) && (await Promise.all([X.fade(a, 1, 0, 350), X.fade(hat, 1, 0, 350)])).every(Boolean);
  X.thing = (name, x, y, f = 0, dir = 1) => {
    const a = C.actor(S[name], name, {});
    C.place(a, x, X.y - y, dir);
    C.pose(a, f, dir);
    return a;
  };
  X.move = (a, x, y, ms, ease = "ease-in-out") => {
    const from = C.at(a, a.x, a.y);
    a.x = x;
    a.y = X.y - y;
    return C.move(a.el, [from, C.at(a, a.x, a.y)], ms, ease);
  };
  // hold poses, stepping through several where a list is given
  X.beat = (list, ms, every = 300) => (async () => {
    for (let k = 0, t = 0; t < ms; k++, t += every) {
      for (const [a, f, dir] of list) X.to(a, Array.isArray(f) ? f[k % f.length] : f, dir != null ? dir : a.d);
      if (!(await C.wait(Math.min(every, ms - t)))) return false;
    }
    return true;
  })();
}
// The hat as a figure of its own, with its weather on it.
function hatActor(X, x, y, stage, o = {}) {
  const { C, S, P, run, outdoor } = X, s = X.small ? "S" : "", n = X.small ? HAT_SMALL : HAT_BIG;
  const a = X.thing(`hat${s}`, x, y, stage);
  a.el.dataset.sfActor = "hat";
  a.el.dataset.stage = stage;
  a.rows = n;
  if (outdoor && P.wet) wearFrame(a.el, S[`cape${s}`], -2, 0, "cape").style.opacity = "0.36";
  if (P.snow && outdoor && stage === 3) wearFrame(a.el, S[`snow${s}`], 0, -2, "snowcap");
  if (outdoor && P.wind) {
    for (const [dx, dy] of [[-10, Math.round(n * 1.1)], [-14, n * 2 - 12]]) {
      const w = wearFrame(a.el, S.stream, dx, dy, "stream");
      run.loop(w.querySelector("img"), S.stream.w, 420, 2);
    }
  }
  // in fog the yellow comes out of the grey first (late: when the hat is shown)
  a.fog = () => {
    if (!P.fog) return;
    const img = a.strips[0];
    wearFrame(a.el, S[`yellow${s}`], 0, 0, "yellow").style.zIndex = "0";
    run.fx(img, [{ opacity: 0.08 }, { opacity: 0.08, offset: 0.6 }, { opacity: 1 }], { duration: 6500 });
  };
  if (!o.late) a.fog();
  return a;
}
const birdOn = (hat) => [7, hat.rows * 2 - 6];
function withBird(X, hat) { const [x, y] = birdOn(hat), w = hat.w / 2 + x - X.S.bird.w / 2; return wearFrame(hat.el, X.S.bird, w, hat.h - y - X.S.bird.h, "bird"); }
const front = (X) => X.thing("table", X.x(AT.table), 0, (X.P.lit ? 1 : 0) + (X.d.data.hang ? 0 : 2));

// ---- the scenes of the 24th
async function cone(X) {
  const { C, S, x, d, run } = X, cx = AT.basket + 26;
  setStage(d, { hat: 0, small: X.small, cat: 0, catX: cx, catY: 0, hang: true, trim: null });
  await $(C.wait(2500));
  const cat = X.thing("cat", x(cx), 0);
  setStage(d, { cat: null });
  // a paw taps the hanging ribbon
  for (let i = 0; i < 3; i++) { C.pose(cat, 1, 1); await $(C.wait(420)); C.pose(cat, 0, 1); await $(C.wait(380)); }
  await $(C.wait(700));
  C.pose(cat, 2, 1);
  await $(X.move(cat, x(cx + 4), 0, 600));
  await $(C.wait(400));
  // the ribbon comes out of the basket and runs down on the cat, which is soon under a heap of it
  const reveal = (el, ms) => run.fx(el, [{ clipPath: "inset(-10% -10% 110% -10%)" }, { clipPath: "inset(-10% -10% -10% -10%)" }], { duration: ms, fill: "both" });
  const pour = X.thing("pour", x(AT.basket + 16), 10);
  reveal(pour.el, 800);
  await $(C.wait(800));
  const heap = X.thing("cat", x(cx + 4), 0, 3);
  heap.el.dataset.sfActor = "heap";
  reveal(heap.el, 900);
  await $(C.wait(900));
  cat.el.style.opacity = "0";
  setStage(d, { hang: false });
  await $(X.fade(pour, 1, 0, 500));
  await $(C.wait(6000));
  // and there it stays
  setStage(d, { cat: 3, catX: cx + 4, catY: 0 });
  await $(C.wait(150));
}
async function make(X) {
  const { C, S, x, d, run, P } = X;
  setStage(d, { hat: P.stage, small: X.small, trim: null });
  const col = X.person("coll"), man = X.person("man"), bl = X.person("blonde");
  await $(Promise.all([X.enter(bl, x(184)), X.enter(man, x(134), { wait: 500 }), X.enter(col, x(54), { wait: 1000 })]));
  const table = front(X), hat = hatActor(X, x(AT.table), HAT_ON_TABLE, P.stage);
  setStage(d, { hat: null });
  const rows = hat.rows * 2, small = X.small;
  // hands at work come in front of the hat and the table
  const up = (a, on = true) => { a.el.style.zIndex = on ? "3" : ""; };
  // 1: the tape, a frown, "higher"
  X.to(col, small ? "reach" : "high", 1);
  const tape = X.give(col, "tape", "r", 3, S.tape.h / 2);
  X.to(man, "stand", -1);
  X.to(bl, "stand", -1);
  await $(C.wait(2600));
  X.to(col, "reach", 1);
  await $(C.wait(1200));
  X.drop(col, tape);
  await $(X.beat([[col, "frown"]], 1600));
  await $(X.beat([[col, ["higher", "up"]]], 2200, 500));
  X.to(col, "stand");
  const trim = [];
  const stick = (name, dx, k) => {
    const wx = hat.w / 2 + dx - S[name].w / 2, wy = Math.round(rows * k);
    trim.push([name, wx, wy, wearFrame(hat.el, S[name], wx, wy, name)]);
  };
  // 2: the yellow bow; it has caught his finger
  X.to(man, small ? "reach" : "high", -1);
  const bow = X.give(man, "handbow", "r", 4, 4);
  await $(C.wait(1200));
  await $(X.beat([[man, ["lift", "high"], -1]], 1900, 240));
  X.to(man, "showBow", 1);
  await $(X.beat([[man, ["showBow", "showBow2"], 1]], 1800, 260));
  X.to(man, "showBow", 1);
  X.to(bl, "stand", -1);
  await $(C.wait(500));
  // she takes it off his finger
  X.to(bl, "takeBow", -1);
  await $(C.wait(900));
  X.drop(man, bow);
  const hers = X.give(bl, "handbow", "r", 4, 5);
  await $(C.wait(600));
  X.to(man, "stand", 1);
  await $(Promise.all([X.go(bl, x(130), { end: "sew" }), X.go(man, x(176))]));
  X.to(man, "stand", -1);
  // and sews it on: the needle in her hand, point down
  up(bl);
  X.to(bl, "sew", -1);
  await $(C.wait(500));
  X.drop(bl, hers);
  stick("bowY", 8, small ? 0.35 : 0.55);
  const needle = X.give(bl, "needle", "r", 8, 2);
  await $(X.beat([[bl, ["sew", "sew2"], -1]], 2600, 320));
  X.drop(bl, needle);
  up(bl, false);
  // 3: each one thing more, from their own hand
  const add = async (a, dir, pose, name, dx, k) => {
    up(a);
    X.to(a, pose, dir);
    const it = X.give(a, name, "r");
    await $(C.wait(1100));
    X.drop(a, it);
    stick(name, dx, k);
    await $(C.wait(500));
    X.to(a, "stand", dir);
    up(a, false);
    return true;
  };
  await $(X.go(bl, x(182)));
  X.to(bl, "stand", -1);
  await $(X.go(col, x(66)));
  await $(add(col, 1, "reachHi", "paper", -6, 0.34));
  await $(Promise.all([X.go(col, x(46)), X.go(man, x(130))]));
  X.to(col, "stand", 1);
  await $(add(man, -1, "reachLow", "buttons", 10, small ? 0.66 : 0.8));
  await $(X.go(man, x(152)));
  X.to(man, "stand", -1);
  await $(X.go(bl, x(126)));
  await $(add(bl, -1, "takeBow", "bowG", 4, small ? 0.02 : 0.2));
  // they stand back, the heads all to one side
  await $(X.go(bl, x(182)));
  X.to(col, "stand", 1); X.to(man, "stand", -1); X.to(bl, "stand", -1);
  await $(C.wait(300));
  await $(X.beat([[col, "tilt", 1], [man, "tiltB", -1], [bl, "tiltB", -1]], 1800));
  // 4: no, more: they shake their heads and go for it
  await $(X.beat([[col, ["shakeL", "shakeR"]], [man, ["shakeL", "shakeR"]], [bl, ["shakeL", "shakeR"]]], 2100, 350));
  // what is on the hat stays on it
  setStage(d, { hat: P.stage, small: X.small, trim: trim.map((t) => t.slice(0, 3)) });
  await $(C.wait(150));
  hat.el.remove();
  await $(Promise.all([X.leave(bl), X.leave(man, { wait: 500 }), X.leave(col, { wait: 1000 })]));
}
async function topping(X) {
  const { C, S, x, d, run } = X;
  setStage(d, { hat: 3, small: X.small, bird: false, trim: null });
  const col = X.person("coll"), man = X.person("man"), bl = X.person("blonde");
  // who is in front of whom, the same all through: the table, the tall man on his chair, the hat, the two women
  man.el.style.zIndex = "1";
  col.el.style.zIndex = bl.el.style.zIndex = "3";
  const table = front(X);
  const chair = X.thing("chair", x(AT.chair), 0);
  chair.el.style.opacity = "0";
  await $(Promise.all([X.enter(man, x(150), { from: X.endR }), X.enter(bl, x(40), { wait: 1200 })]));
  const hat = hatActor(X, x(AT.table), HAT_ON_TABLE, 3);
  hat.el.style.zIndex = "2";
  setStage(d, { hat: null });
  await $(X.fade(chair, 0, 1, 400));
  X.to(man, "stand", -1);
  const bird = X.give(man, "bird", "r", 6, S.bird.h - 2);
  X.to(man, "reach", -1);
  await $(C.wait(700));
  X.to(man, "w1", -1);
  await $(C.jump(man, x(AT.chair), X.y - 14, 14, POSE.w1, 600));
  X.to(man, "stand", -1);
  await $(X.enter(col, x(130), { from: X.endR }));
  X.to(col, "low", -1);
  await $(C.wait(700));
  X.to(man, X.small ? "reach" : "setTop", -1);
  await $(C.wait(1300));
  X.drop(man, bird);
  const sits = withBird(X, hat);
  X.to(man, "stand", -1);
  await $(C.wait(900));
  // the whole hat leans over on the edge of its brim, away from the chair; three people catch it:
  // one at the left, one at the right, the tall man from behind with both hands over it
  hat.el.sq.style.transformOrigin = "0% 100%";
  hat.el.dataset.sfReach = "12";
  const lean = async (a, b, ms) => { run.fx(hat.el.sq, [{ transform: `rotate(${a}deg)` }, { transform: `rotate(${b}deg)` }], { duration: ms, fill: "forwards" }); return C.wait(ms); };
  await $(Promise.all([lean(0, -16, 900), X.go(bl, x(60), { ms: 700 })]));
  X.to(bl, X.small ? "reach" : "reachHi", 1);
  X.to(col, "reach", -1);
  X.to(man, "over", -1);
  const arms = X.thing("over", x(AT.chair - 6), 30);
  arms.el.style.zIndex = "2";
  await $(C.wait(1500));
  await $(Promise.all([lean(-16, 0, 900), X.go(bl, x(64), { ms: 700, end: X.small ? "reach" : "reachHi" })]));
  X.to(bl, X.small ? "reach" : "reachHi", 1);
  await $(C.wait(1400));
  // they let go one hand at a time
  arms.el.remove();
  X.to(man, "stand", -1);
  await $(C.wait(1000));
  X.to(col, "stand", -1);
  await $(C.wait(1000));
  X.to(bl, "stand", 1);
  await $(C.wait(1500));
  await $(X.go(col, x(182)));
  X.to(col, "stand", -1);
  X.to(man, "w1", 1);
  await $(C.jump(man, x(150), X.y, 10, POSE.w1, 600));
  X.to(man, "stand", 1);
  setStage(d, { hat: 3, small: X.small, bird: true });
  await $(C.wait(150));
  sits.remove();
  hat.el.remove();
  await $(X.fade(chair, 1, 0, 400));
  await $(Promise.all([X.leave(col), X.leave(man, { wait: 500 }), X.leave(bl, { wait: 1000 })]));
}

// ---- the scenes of the 25th
async function ready(X) {
  const { C, S, x, d, run } = X;
  setStage(d, { stand: true, hat: 3, small: X.small, bird: true, trim: null, cat: 4, catX: AT.basket, catY: HAT_ON_TABLE + 6 });
  await $(C.wait(1500));
  const col = X.person("coll", { speed: 55 });
  const enter = X.enter(col, x(194), { from: X.endR });
  const lamp = X.give(col, "lamp", "l", 6, 2);
  run.glow(lamp.box, 56, S.lamp.w / 2, S.lamp.h / 2);
  await $(enter);
  const at = X.small ? "reach" : "lift", to = X.small ? "low" : "high";
  X.to(col, at, -1);
  await $(C.wait(800));
  await $(X.beat([[col, [at, to], -1]], 1800, 450));
  X.to(col, "stand", -1);
  await $(C.wait(1200));
  await $(X.leave(col));
  await $(C.wait(1500));
}
// The catherinette with the hat on: where its foot belongs.
const headOf = (a) => { const g = geom(a.who, a.pose); return { x: a.x + a.d * g.hx * 2, dy: g.head - geom(a.who, "stand").head }; };
const onHead = (X, hat, a, down = 0) => { const h = headOf(a); X.C.place(hat, h.x, a.y - HEAD + h.dy * 2 + down, 1); };
async function crown(X) {
  const { C, S, x, d, run, D, P } = X;
  setStage(d, { stand: true, hat: 3, small: X.small, bird: true, queen: false, trim: null });
  // the man first: he stands behind the two who carry
  const man = X.person("man"), col = X.person("coll"), bl = X.person("blonde", { speed: 45 }), she = X.person("cath", { speed: 45 });
  await $(X.enter(man, x(188), { from: X.endR }));
  X.to(man, "stand", -1);
  // 1: led in, hands before her eyes
  const led = X.endL;
  C.place(bl, led + 36, X.y, 1); C.place(she, led, X.y, 1);
  X.to(bl, "reachL", 1); X.to(she, "eyes", 1);
  bl.el.style.opacity = she.el.style.opacity = "0";
  await $(Promise.all([X.fade(bl, 0, 1), X.fade(she, 0, 1)]));
  const ms = Math.min(5000, Math.max(1600, ((x(104) - led) / 45) * 1000));
  const step = async (a, to, pose, hold) => { X.to(a, pose, 1); const from = a.x; const bob = run.fx(a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-2px)" }, { transform: "translateY(0px)" }], { duration: 400, iterations: Math.ceil(hold / 400) }); a.x = to; const ok = await C.move(a.el, [C.at(a, from, a.y), C.at(a, to, a.y)], hold); bob.cancel(); return ok; };
  await $(Promise.all([step(bl, x(140), "reachL", ms), step(she, x(104), "eyes", ms)]));
  await $(C.wait(900));
  X.to(bl, "stand", 1);
  await $(X.enter(col, x(74)));
  X.to(col, "stand", 1);
  // 2: she sees it: both hands to her cheeks
  X.to(she, "cheeks", 1);
  await $(C.wait(2200));
  // 3: two take the brim with both hands, the third a hand on the hat, and carry it to her head
  const near = 36, side = 28;
  await $(Promise.all([X.go(col, x(AT.stand - near)), X.go(bl, x(AT.stand + near)), X.go(man, x(AT.stand + side))]));
  const hat = hatActor(X, x(AT.stand), HAT_ON_STAND, 3), bird = withBird(X, hat);
  setStage(d, { hat: null, bird: false });
  const team = [[col, 1], [bl, -1]], hold = (pose, step = "") => { team.forEach(([a, dir]) => X.to(a, pose + step, dir)); X.to(man, `steer${step}`, -1); };
  X.to(she, "stand", 1);
  hold("cLo");
  // the third friend's hand, on the hat's side
  const steering = wearFrame(hat.el, S.shoulder, hat.w / 2 + 6, hat.h - 14, "steering");
  await $(C.wait(1100));
  // the hat rises in their hands
  for (const [pose, h] of [["cMid", 36], ["cSet", HEAD], ["cTop", 52]]) { hold(pose); await $(X.move(hat, x(AT.stand), h, 380, "linear")); }
  // across, all three with it, step by step
  const from = AT.stand, to = 104, n = 8;
  for (let i = 1; i <= n; i++) {
    const at = from + ((to - from) * i) / n;
    hold("cTop", i % 2 ? "A" : "B");
    const slide = (a, v) => { const f = a.x; a.x = x(v); return C.move(a.el, [C.at(a, f, a.y), C.at(a, a.x, a.y)], 300, "linear"); };
    await $(Promise.all([X.move(hat, x(at), 52, 300, "linear"), slide(col, at - near), slide(bl, at + near), slide(man, at + side)]));
  }
  hold("cTop");
  await $(C.wait(500));
  hold("cSet");
  await $(X.move(hat, x(to), HEAD, 500));
  await $(C.wait(1200));
  D && diaryMark(D, "crowned");
  X.to(man, "stand", -1); X.to(bl, "stand", -1); X.to(col, "stand", 1);
  // they step back
  steering.remove();
  await $(Promise.all([X.go(col, x(58)), X.go(bl, x(152)), X.go(man, x(186))]));
  X.to(col, "stand", 1); X.to(bl, "stand", -1); X.to(man, "stand", -1);
  for (const [pose, k] of [["swayL", -1], ["swayR", 1], ["swayL", -1], ["swayR", 1]]) {
    X.to(she, pose, 1);
    onHead(X, hat, she);
    await $(C.wait(420));
  }
  X.to(she, "proud", 1);
  onHead(X, hat, she);
  await $(C.wait(900));
  // 4: once round, slowly, chin up
  for (const [pose, dir] of [["side", 1], ["back", 1], ["side", -1], ["proud", 1]]) {
    X.to(she, pose, dir);
    await $(C.wait(850));
  }
  await $(X.beat([[man, ["clapA", "clapB"]], [bl, ["clapA", "clapB"]], [col, ["clapA", "clapB"]]], 2400, 260));
  X.to(man, "stand"); X.to(bl, "stand"); X.to(col, "stand");
  if (P.hot) {
    // the window open: she fans herself with a paper flower
    const fan = X.give(she, "paper", "r", 6, 10);
    for (let i = 0; i < 10; i++) { X.to(she, i % 2 ? "reachHi" : "lift", 1); onHead(X, hat, she); await $(C.wait(300)); }
    X.drop(she, fan);
    X.to(she, "stand", 1);
    onHead(X, hat, she);
  }
  await $(Promise.all([X.leave(man), X.wearOff(she, hat, X.endR, { wait: 700 }), X.leave(bl, { wait: 1500 }), X.leave(col, { wait: 2300 })]));
}
async function party(X) {
  const { C, S, x, d, run, P } = X;
  setStage(d, { queen: true, hat: null, stand: false, byDoor: P.byDoor, trim: null });
  const col = X.person("coll"), man = X.person("man"), bl = X.person("blonde"), she = X.person("cath");
  const flowers = X.give(man, "flowers", "r", 10, 16), cakes = X.give(bl, "cakes", "r", 16, 8);
  const hat = hatActor(X, X.endL, HEAD, 3);
  withBird(X, hat);
  C.place(hat, X.endL, X.y - HEAD, 1);
  hat.el.style.opacity = "0";
  const shown = X.fade(hat, 0, 1, 350), walk = Math.min(3500, Math.max(600, ((x(AT.sit) - X.endL) / 80) * 1000));
  await $(Promise.all([
    shown.then((ok) => ok && C.move(hat.el, [C.at(hat, X.endL, X.y - HEAD), C.at(hat, x(AT.sit), X.y - HEAD)], walk)),
    (async () => { C.place(she, X.endL, X.y, 1); she.el.style.opacity = "0"; return (await X.fade(she, 0, 1, 350)) && X.go(she, x(AT.sit), { ms: walk }); })(),
  ]));
  hat.x = x(AT.sit);
  const sit = (pose, down = 0) => { X.to(she, pose, 1); onHead(X, hat, she, down); };
  sit("sit");
  await $(Promise.all([X.enter(man, x(188), { from: X.endR }), X.enter(bl, x(108)), X.enter(col, x(62), { wait: 900 })]));
  X.to(man, "stand", -1); X.to(bl, "stand", 1); X.to(col, "stand", 1);
  // the flowers, from his hand to hers
  X.to(man, "giveF", -1);
  sit("sitGet");
  await $(C.wait(1300));
  X.drop(man, flowers);
  const his = X.give(she, "flowers", "r", 9, 14);
  X.to(man, "stand", -1);
  await $(C.wait(1100));
  // she lays them in her lap
  sit("sit");
  await $(C.wait(500));
  X.drop(she, his);
  const lap = wearFrame(she.el, S.lapflowers, 32 - S.lapflowers.w / 2, 54, "lapflowers");
  await $(C.wait(900));
  // the plate; she takes a cake
  X.to(bl, "reach", 1);
  await $(C.wait(900));
  sit("take");
  await $(C.wait(1000));
  const cake = X.give(she, "cake", "l", 4, 6);
  await $(C.wait(300));
  sit("cakeUp");
  await $(C.wait(1000));
  // the blonde woman takes the plate round: to the older colleague, then to the man
  const guest = async (a, dir) => {
    X.to(a, "reach", dir);
    await $(C.wait(900));
    const it = X.give(a, "cake", "r", 4, 6);
    await $(C.wait(500));
    X.to(a, "bite", dir);
    await $(C.wait(700));
    X.to(a, "stand", dir);
    return it;
  };
  X.to(bl, "reach", -1);
  const c1 = await guest(col, 1);
  await $(X.go(bl, x(160), { end: "reach" }));
  X.to(bl, "reach", 1);
  const c2 = await guest(man, -1);
  await $(X.go(bl, x(108), { end: "stand" }));
  X.to(bl, "reach", 1);
  // thanks: she nods and the hat comes down over her eyes; she eats her cake under it
  sit("cakeUp");
  await $(C.wait(300));
  X.to(she, "sitNod", 1);
  onHead(X, hat, she, 2);
  await $(C.wait(700));
  const tumble = () => onHead(X, hat, she, 2);
  X.to(she, "eat", 1);
  tumble();
  await $(C.wait(1800));
  X.to(she, "thumb", 1);
  tumble();
  await $(C.wait(3000));
  X.drop(she, cake);
  sit("sit");
  if (P.hot) {
    const fan = X.give(she, "paper", "r", 6, 10);
    for (let i = 0; i < 10; i++) { sit(i % 2 ? "fanB" : "fanA"); await $(C.wait(300)); }
    X.drop(she, fan);
    sit("sit");
  }
  X.drop(col, c1); X.drop(man, c2);
  await $(X.beat([[man, ["clapA", "clapB"]], [col, ["clapA", "clapB"]]], 1500, 260));
  X.to(man, "stand"); X.to(col, "stand");
  // up again, the flowers from her lap into her hand
  X.to(she, "stand", 1);
  onHead(X, hat, she);
  lap.remove();
  X.give(she, "flowers", "r", 6, 14);
  await $(C.wait(500));
  await $(Promise.all([X.leave(man), X.wearOff(she, hat, X.endR, { wait: 700 }), X.leave(bl, { wait: 1500 }), X.leave(col, { wait: 2300 })]));
}
async function evening(X) {
  const { C, S, x, d, P } = X;
  setStage(d, { stand: true, hat: 3, small: X.small, bird: true, queen: false, trim: null });
  // the colleague first: her arm goes behind the young woman's back
  const col = X.person("coll", { speed: 70 }), she = X.person("cath", { speed: 70 });
  const herX = AT.stand - 11, colX = herX - 18;
  await $(Promise.all([X.enter(she, x(herX)), X.enter(col, x(colX), { wait: 600 })]));
  X.to(she, "stand", 1); X.to(col, "stand", 1);
  await $(C.wait(1500));
  X.to(col, "around", 1);
  const hand = wearFrame(she.el, S.shoulder, 34, 38, "shoulder");
  await $(C.wait(3500));
  // the cloth bird: off the top in her hand, to both hands, onto the grey bun
  const up = X.small ? "lift" : "takeTop";
  X.to(she, up, 1);
  await $(C.wait(1000));
  setStage(d, { bird: false });
  const bird = X.give(she, "bird", "r", S.bird.w / 2, S.bird.h - 3);
  await $(C.wait(900));
  X.to(she, "holdC", 1);
  await $(C.wait(1200));
  X.to(she, "putBun", 1);
  X.drop(she, bird);
  const high = X.give(she, "bird", "l", S.bird.w / 2, S.bird.h - 3);
  await $(C.wait(1400));
  X.drop(she, high);
  const g = geom("coll", "stand");
  const worn = wearFrame(col.el, S.bird, col.w / 2 - S.bird.w / 2, (g.head - 3) * 2 + 4 - S.bird.h, "bird");
  await $(C.wait(500));
  X.to(she, "stand", 1);
  await $(C.wait(1200));
  await $(X.beat([[she, ["clapA", "clapB"], 1]], 1800, 300));
  X.to(she, "stand", 1);
  await $(C.wait(2500));
  // they go, the bird with them
  hand.remove();
  X.to(col, "stand", 1);
  await $(Promise.all([X.leave(she), X.leave(col, { wait: 500 })]));
  setStage(d, { bird: true });
}
// ---- the garden
async function plant(X) {
  const { C, S, x, d, g, P, D, run } = X;
  const hx = AT.hole, dark = P.wet ? "holeWet" : "hole";
  const again = !P.freezing && D && D.st.planted;
  setStage(g, { tree: !!again, wall: P.freezing, taken: false });
  // made before the people: hands come in front of its trunk
  const carried = !P.freezing && !again ? X.thing("tree", X.endR, P.wind ? 0 : 18) : null;
  if (carried) carried.el.style.opacity = "0";
  const gard = X.person("gard", { speed: 60 }), she = X.person("cath", { speed: 55 }), man = X.person("man", { speed: 55 });
  const hat = hatActor(X, X.endR, HEAD, 3, { late: true });
  const bird = withBird(X, hat);
  hat.el.style.opacity = "0";
  const spadeIn = X.thing("spade", x(P.freezing ? AT.wall + 18 : hx - 46), 0);
  if (P.freezing) setStage(g, { taken: true });
  else await $(X.fade(spadeIn, 0, 1, 300));
  // in the wind the tree waits in its sacking for the gardener's two hands
  if (P.wind && carried) { C.place(carried, x(30), carried.y, 1); X.fade(carried, 0, 1, 350); }
  await $(X.enter(gard, x(P.freezing ? 2 : again ? 30 : P.wind ? 14 : 32)));
  X.to(gard, "stand", 1);
  const inPose = P.wind ? "k0" : again || P.freezing ? "s0" : "c0";
  const herX = again ? hx + 26 : P.freezing ? AT.wall + 44 : hx + 22, hisX = herX + 30;
  const ms = Math.min(4500, Math.max(1500, ((X.endR - x(herX)) / 55) * 1000));
  C.place(she, X.endR, X.y, -1);
  she.el.style.opacity = "0";
  C.place(hat, X.endR, X.y - HEAD, 1);
  // she comes in the hat, with the young tree in both arms
  const carry = inPose === "c0";
  let tree = carried;
  const tx = -14, mine = carry ? carried : null;
  if (again || P.freezing) X.walkPose(she, null);
  const walkHer = async () => {
    X.to(she, carry ? "c0" : inPose === "k0" ? "hat" : "stand", -1);
    hat.fog();
    await $(Promise.all([X.fade(she, 0, 1, 350), X.fade(hat, 0, 1, 350), mine ? X.fade(mine, 0, 1, 350) : true]));
    await $(Promise.all([
      X.go(she, x(herX), { ms, pose: carry ? "c0" : inPose === "k0" ? "k0" : null, end: carry ? "c0" : inPose === "k0" ? "hat" : "stand" }),
      C.move(hat.el, [C.at(hat, X.endR, hat.y), C.at(hat, x(herX), hat.y)], ms),
      mine ? C.move(mine.el, [C.at(mine, X.endR + tx, mine.y), C.at(mine, x(herX) + tx, mine.y)], ms) : true,
    ]));
    hat.x = x(herX);
    if (mine) mine.x = x(herX) + tx;
    return true;
  };
  // (no one holds the hat where nothing is planted)
  await $(Promise.all([walkHer(), P.freezing ? true : X.enter(man, x(hisX), { from: X.endR, wait: 900 })]));
  if (!P.freezing) X.to(man, "stand", -1);
  const her = (pose, down = 0) => { X.to(she, pose, -1); onHead(X, hat, she, down); };
  const hold = (pose) => { X.to(man, pose, -1); };
  await $(C.wait(900));
  if (P.freezing) {
    spadeIn.el.style.opacity = "0";
    const spade = X.give(she, "spade", "r", 7, 18);
    for (let i = 0; i < 3; i++) {
      her("grip");
      await $(C.wait(400));
      her("bend");
      const ring = X.thing("ring", x(herX - 32), 2);
      await $(C.wait(700));
      ring.el.remove();
    }
    her("stand");
    await $(C.wait(500));
    // back beside the tree
    X.drop(she, spade);
    spadeIn.el.style.opacity = "1";
    X.to(gard, "stand", 1);
    await $(X.beat([[gard, ["shakeL", "shakeR"], 1]], 1800, 350));
    if (D && D.st.scarfed) {
      // the trunk has its scarf already: it keeps it, he goes without
      await $(C.wait(3000));
    } else {
      // his own scarf, two turns round the thin trunk, by both his hands
      await $(X.go(gard, x(AT.wall - 16), { end: "stand" }));
      X.to(gard, "wrap", 1);
      const scarf = X.give(gard, "scarf", "r", 12, 6);
      C.swap(gard, S.gardCoat);
      X.to(gard, "wrap", 1);
      await $(C.wait(1000));
      X.drop(gard, scarf);
      const turn = X.thing("scarf1", x(AT.wall + 1), 28);
      await $(X.beat([[gard, ["wrap2", "wrap"], 1]], 1400, 350));
      const round = X.thing("scarf", x(AT.wall + 2), 20);
      turn.el.remove();
      await $(X.beat([[gard, ["wrap2", "wrap"], 1]], 1400, 350));
      D && diaryMark(D, "scarfed");
      // it stays on the trunk
      setStage(g, { scarf: true });
      await $(C.wait(150));
      round.el.remove();
      X.to(gard, "stand", 1);
      await $(C.wait(2500));
    }
  } else {
    let trunk = null;
    if (again) {
      // they water it, then tread the earth round it
      X.to(gard, "reach", 1);
      const can = X.give(gard, "can", "r", 1, 6);
      await $(C.wait(700));
      for (let k = 0; k < 5; k++) {
        const h = X.hand(gard);
        puff(run, h.x + 22, h.y + 6, { n: 5, spread: 8, colour: "#4f8fd0" });
        await $(C.wait(450));
      }
      X.drop(gard, can);
    } else {
      // she sets the tree in the hole; he holds the hat from behind
      if (P.wind) {
        // both his hands round the trunk, lifted, walked to the hole, set down
        await $(X.go(gard, x(30 - 16), { end: "hug" }));
        X.to(gard, "hug", 1);
        await $(C.wait(600));
        await $(X.move(tree, x(30), 6, 400));
        for (let i = 1; i <= 8; i++) {
          const at = 30 + ((hx - 30) * i) / 8, f = gard.x;
          X.to(gard, i % 2 ? "hugA" : "hugB", 1);
          gard.x = x(at - 16);
          await $(Promise.all([C.move(gard.el, [C.at(gard, f, gard.y), C.at(gard, gard.x, gard.y)], 280, "linear"), X.move(tree, x(at), 6, 280, "linear")]));
        }
        X.to(gard, "hugLow", 1);
        await $(X.move(tree, x(hx), 0, 700));
      } else {
        hold("high");
        await $(C.wait(300));
        her("bendB", 0);
        await $(X.move(tree, x(hx), 0, 1400));
      }
      tree.el.dataset.set = "1";
      await $(C.wait(2200));
      her(P.wind ? "hat" : "stand");
      hold("stand");
    }
    const earth = X.thing(dark, x(hx), -3, again ? 2 : 0);
    setStage(g, { tree: !!again });
    if (!again) {
      // the gardener shovels
      spadeIn.el.style.opacity = "0";
      X.to(gard, "grip", 1);
      const spade = X.give(gard, "dig", "r", 16, 14);
      for (let k = 0; k < 4; k++) {
        X.to(gard, "dig", 1);
        await $(C.wait(500));
        X.to(gard, "toss", 1);
        if (k === 1) C.pose(earth, 1, 1);
        if (k === 3) C.pose(earth, 2, 1);
        puff(run, x(hx - 4), X.y - 6, { n: 6, spread: 16, colour: "#7a5232" });
        await $(C.wait(450));
      }
      X.drop(gard, spade);
      spadeIn.el.style.opacity = "1";
    }
    X.to(gard, "stand", 1);
    // side by side they tread it down, a small dance
    await $(Promise.all([X.go(gard, x(hx - 16)), X.go(she, x(hx + 22), { pose: P.wind ? "k0" : null }), C.move(hat.el, [C.at(hat, hat.x, hat.y), C.at(hat, x(hx + 22), hat.y)], Math.max(1, (Math.abs(she.x - x(hx + 22)) / 55) * 1000))]));
    hat.x = x(hx + 22);
    for (let i = 0; i < 10; i++) {
      X.to(gard, i % 2 ? "treadA" : "treadB", 1);
      if (P.wind) her("hat", i % 2 ? 0 : -2); else her(i % 2 ? "treadB" : "treadA");
      await $(C.wait(340));
    }
    X.to(gard, "stand", 1);
    her(P.wind ? "hat" : "stand");
    // one yellow ribbon from her hat round the thin trunk: his hand takes it at the brim,
    // carries it in front of the tree and both hands tie it
    const loose = wearFrame(hat.el, S.rib, 2, hat.h - 8, "rib");
    await $(C.wait(1200));
    X.to(gard, "high", 1);
    await $(C.wait(900));
    loose.remove();
    const rib = X.give(gard, "rib", "r", 4, 3);
    await $(C.wait(700));
    X.to(gard, "pull", 1);
    await $(C.wait(700));
    X.to(gard, "tie", 1);
    await $(C.wait(800));
    await $(X.beat([[gard, ["tie2", "tie"], 1]], 1400, 350));
    X.drop(gard, rib);
    if (again) setStage(g, { tree: true }); else { trunk = X.thing("tied", x(hx), 22); }
    X.to(gard, "tie", 1);
    await $(C.wait(700));
    X.to(gard, "stand", 1);
    await $(C.wait(500));
    // back from the trunk, so that both look at it
    await $(X.go(gard, x(hx - 27)));
    X.to(gard, "hips", 1);
    her(P.wind ? "hat" : "hips");
    hold("hips");
    D && diaryMark(D, "planted");
    await $(C.wait(3500));
    setStage(g, { tree: true });
    await $(C.wait(150));
    earth.el.remove();
    if (tree) tree.el.remove();
    if (trunk) trunk.el.remove();
  }
  X.to(gard, "stand"); X.to(man, "stand");
  her(P.wind ? "hat" : "stand");
  const off = X.endL, walk = Math.min(4000, Math.max(900, ((she.x - off) / 60) * 1000));
  // she goes first, he after her, the gardener last
  await $(Promise.all([
    X.leave(gard, { to: off }),
    (async () => {
      if (!(await C.wait(600))) return false;
      const ok = await Promise.all([X.go(she, off, { ms: walk, pose: P.wind ? "k0" : null }), C.move(hat.el, [C.at(hat, hat.x, hat.y), C.at(hat, off, hat.y)], walk)]);
      return ok.every(Boolean) && (await Promise.all([X.fade(she, 1, 0, 350), X.fade(hat, 1, 0, 350)])).every(Boolean);
    })(),
    P.freezing ? true : X.leave(man, { to: off, wait: 1200 }),
  ]));
  if (!P.freezing) await $(X.fade(spadeIn, 1, 0, 300));
  else setStage(g, { wall: true, taken: false });
}
const SCENES = { cone, make, top: topping, ready, crown, party, plant, evening };
const INDOOR = (s) => s !== "plant";

// No card wide enough: along the bottom of the screen.
async function walk(X) {
  const { C, S, P } = X, w = innerWidth, speed = Math.max(40, (w + 120) / 14), ms = ((w + 120) / speed) * 1000;
  const y = X.y, go = (a, from, to) => { C.place(a, from, a.y, 1); return C.move(a.el, [C.at(a, from, a.y), C.at(a, to, a.y)], ms); };
  if (X.ctx.part === "lead") {
    const bl = X.person("blonde", { speed });
    C.place(bl, -40, y, 1);
    X.walkPose(bl, "c0");
    X.to(bl, "c0", 1);
    X.give(bl, "heap", "r", S.heap.w - 4, 6);
    C.cycle(bl, POSE.c0, 2, 420, 1);
    return $(go(bl, -40, w + 60));
  }
  const man = X.person("man", { speed }), she = X.person("cath", { speed });
  C.place(man, -70, y, 1); C.place(she, -40, y, 1);
  const hat = hatActor(X, -40, HEAD, 3);
  withBird(X, hat);
  C.cycle(she, 0, 4, 480, 1);
  if (P.wind) C.cycle(she, POSE.k0, 2, 420, 1);
  she.pose = "stand";
  man.pose = "s0";
  C.cycle(man, POSE.s0, 2, 420, 1);
  await $(Promise.all([go(man, -68, w + 42), go(she, -40, w + 70), go(hat, -40, w + 70)]));
  return true;
}

async function sainteCatherine(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "scDate"), P = plan(ctx, D.st), S = sprites();
  const B = backdrops(run), outdoor = !B || !INDOOR(P.scene);
  const look = LOOKS.of(ctx, outdoor ? {} : { indoor: true });
  if (!B) {
    const L = edgeLeg(1, 40);
    return castPass(run, { legs: null }, async (C) => {
      const X = { run, ctx, P, S, C, D, look, outdoor, y: L.y, leg: null, small: false };
      makeStage(X);
      await walk(X);
    });
  }
  const st = run.sc;
  const small = B.card.room != null && B.card.room < ROOM_FOR_HAT;
  const wx = P.freezing ? "frost" : P.hot ? "open" : P.wet ? "rain" : P.snow ? "snow" : "dry";
  const room = { window: `${P.sky}-${wx}-${P.scene === "evening" && P.planted ? 1 : 0}`, lit: P.lit, hang: true, hat: ctx.part === "lead" ? P.stage : P.scene === "plant" ? null : 3, small, bird: ctx.part === "day", stand: ctx.part === "day" && P.scene !== "plant", queen: P.scene === "party", cat: null, catX: AT.basket, catY: HAT_ON_TABLE + 6, byDoor: P.byDoor, trim: null };
  if (P.scene === "ready") Object.assign(room, { cat: 4 });
  if (P.scene === "cone") Object.assign(room, { cat: 0, catX: AT.basket + 26, catY: 0 });
  if (P.scene === "party" || P.scene === "crown") room.hat = P.scene === "party" ? null : 3, room.stand = P.scene === "crown";
  const garden = { tree: P.planted, wall: P.freezing && ctx.part === "day", wet: P.wet, snow: P.snow, scarf: !!(D && D.st.scarfed) };
  const plays = P.scene === "plant";
  // with one card the workroom and the garden take turns by scene
  const useRoom = !(B.shared && plays), useGarden = ctx.part === "day" && (!B.shared || plays);
  const ensure = (key, on, spec, card, data, draw) => {
    let d = st[key];
    if (!on) { if (d && !d.dead) { d.data.gone = true; DECOR.redraw(d); } st[key] = null; return null; }
    if (!d || d.dead) d = st[key] = decorate(run, spec, card.el, data, (box) => { if (box.data.gone) box.el.innerHTML = ""; else draw(box); });
    else setStage(d, data);
    return d;
  };
  const d = ensure("room", useRoom, SC_ROOM, B.card, room, drawRoom);
  const g = ensure("garden", useGarden, SC_GARDEN, B.gcard, garden, drawGarden);
  const card = plays ? B.gcard : B.card;
  const x0 = card.l + Math.round(Math.max(0, (card.width - SW) / 2)), y = floorOf(card);
  const L = cardLeg(card, 1, 12);
  run.halted = false;
  return castPass(run, { legs: [L], speed: 80 }, async (C) => {
    const X = { run, ctx, P, S, C, D, d, g, look, outdoor, small, leg: L, y, endL: card.l + 14, endR: card.r - 14, x: (v) => x0 + v };
    makeStage(X);
    if (!(await C.wait(400))) return;
    await SCENES[P.scene](X);
  });
}

defineSeason({
  id: "sainte-catherine-fr",
  name: "Sainte-Catherine",
  since: "0.3.4",
  version: 2,
  aka: ["Les Catherinettes", "Coiffer sainte Catherine"],
  cultures: ["france"],
  date: DATE.fixed(11, 25),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play: sainteCatherine,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the catherinette in her hat", select: '[data-sf-actor="cath"]' },
    decor: { name: "the workroom", id: "sc-room", min: 1 },
  },
  internals: { ART, SC_PAL, POSES, POSE, WHO, AT, ROOM_FOR_HAT, plan, geom, figure, hatFrame, stagesOn, sprites },
});
} // end of the show's own code
}

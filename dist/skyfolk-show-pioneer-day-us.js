// Skyfolk 0.3.6, show file "pioneer-day-us": built from src/seasons/pioneer-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "pioneer-day-us";
export const helpers = ["diary"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, PAL, STOP, arcFrames, blankFirst, breath, castPass, cell, defineSeason, diaryMark, diaryOf, follow, fr, grid, lazyArt, line, nod, out, pen, px, rise, shown, trailing, upperCards } = K;
{ // the show's own code
// pioneer-day-us: Pioneer Day, 24 July, Utah (a boy looks under the covered float in the small hours; a family of today pulls a handcart along a trail and over a stone at dawn; band, float and handcart parade in the morning; a rider in the afternoon, the trail again; supper by the parked cart at dusk; small far fireworks at night)
//
// The parade with floats, bands and horses, the handcarts, the rodeo (of which
// only a rider is shown) and the fireworks are the research's; the family of
// today and its plain dress, the stone, the supper, the hours and the weather
// are the show's own. No leader, prayer, temple or monument, no Native figure,
// no lasso or cattle, no flag and no letters. No umbrellas: in rain everybody
// wears a cape the show draws. Everybody travels left to right, so the wind
// blows one way. A scene stands on the top edge of one card, or along the
// bottom of the screen when no card is wide enough.

// ---- art
const PD_PAL = {
  ...PAL,
  m: "#9a4438", C: "#efe2c4", B: "#a9c6dd", L: "#3f6fb0", G: "#6f7f58", T: "#6b543d", N: "#2b3a5e", H: "#e6c56a", h: "#a87f30",
  R: "#c2582c", P: "#7a4a22", K: "#33261f", Y: "#f2c443", E: "#cfccc4", J: "#4f7d86", j: "#385c66", O: "#7b4a52", Z: "#cf3a32",
  D: "#c9a64e", Q: "#8d8f96", q: "#b9bbc1", M: "#93a6c4", I: "#eef2f8", V: "#a87440", U: "#5c3b1e", X: "#e8b53a", F: "#e57ba6",
  A: "#b23b34", W: "#b88a4a", f: "#e8b98a", c: "#d8c9a0", z: "#8a5a34", t: "#c3ced8", S: "#ded8c6", i: "#7f9cc0",
};
// Which clothes: d dry, h hot (hats low), w rain (cape and hood), x storm (and a far lean), v wind, s snow;
// a trailing c: freezing (coat and scarf); a trailing f: a figure that faces left, the wind drawn the other way.
const VARIANTS = ["d", "dc", "h", "w", "wc", "x", "xc", "v", "vc", "s", "sc", "vf", "vcf", "xf", "xcf"];
const lookOf = (v) => ({ w: v[0], cold: v.includes("c"), dir: v.endsWith("f") ? 1 : -1, windy: v[0] === "v" || v[0] === "x" });
const PW = 29, PH = 34, PC = 14; // a person's grid (facing right) and its middle column; "up" counts rows from the feet

const BODY = { adult: { leg: 9, torso: 8 }, kid: { leg: 7, torso: 6 }, small: { leg: 5, torso: 5 } };
const PEOPLE = {
  mother: { b: "adult", shirt: "C", skirt: "G", long: true, hat: "straw", hair: "P", braid: true },
  father: { b: "adult", shirt: "B", pants: "T", hat: "straw", hair: "R", beard: true },
  girl: { b: "kid", shirt: "L", skirt: "L", hair: "P", braid: true },
  boy: { b: "small", shirt: "C", pants: "T", braces: true, hair: "Y" },
  boyNight: { b: "small", shirt: "S", skirt: "S", long: true, gown: true, hair: "Y" },
  drummer: { b: "adult", shirt: "w", pants: "N", hat: "cap", hair: "K", braid: true, gear: "drum" },
  trumpeter: { b: "adult", shirt: "w", pants: "N", hat: "cap", hair: "a", gear: "trumpet" },
  rider: { b: "adult", shirt: "A", checks: "c", pants: "N", hair: "a", astride: true },
  old: { b: "adult", shirt: "c", pants: "Q", hair: "E", hat: "panama", keepHat: true }, // no hood: he has the hat to take off
  looker: { b: "kid", shirt: "Y", skirt: "Y", hair: "K" },
};

const thick = (g, x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); line(g, x0, y0 + 1, x1, y1 + 1, ch); };
// One person. p: lean, step [near foot, far foot], a / b [x from the middle, up] the near and far hand,
// face "front" | "down", drop (knees bent), sit, hold (what the hands hold).
function person(who, p, v) {
  const s = PEOPLE[who], bd = BODY[s.b], L = lookOf(v), g = grid(PW, PH), [P, H] = pen(g);
  const row = (u) => PH - 1 - u;
  // Against the wind the whole figure slants: the feet back, the head forward; far in a storm.
  const slant = L.windy && !p.sit ? (v[0] === "x" ? 5 : 2) * -L.dir : 0;
  const lean = p.lean || 0, drop = p.sit ? bd.leg - 1 : p.drop || 0, hip = bd.leg - drop;
  const sh = hip + bd.torso - 1, headTop = sh + 5 - (p.face === "down" ? 2 : 0), hx = PC + lean + (p.face === "down" ? 2 : 0);
  const wet = L.w === "w" || L.w === "x", coat = L.cold && !wet;
  const body = wet ? "J" : coat ? "O" : s.shirt, leg = s.pants || "s", boot = "U";
  const sx = PC + lean;
  const arm = (h, far) => {
    if (!h) return;
    const [ax, au, ex, eu] = h, x0 = sx + (far ? 1 : -1), y0 = row(sh - 1), x1 = PC + ax, y1 = row(au);
    // an elbow of its own takes a raised arm round the head
    const mx = ex == null ? Math.round((x0 + x1) / 2) : PC + ex, my = ex == null ? Math.round((y0 + y1) / 2) : row(eu);
    thick(g, x0, y0, mx, my, far && !wet && !coat ? (s.shirt === "w" ? "E" : body) : body);
    thick(g, mx, my, x1, y1, wet || coat || s.gown ? body : "s");
    H(x1, x1 + 1, y1, "s"); H(x1, x1 + 1, y1 + 1, "s");
  };
  arm(p.b, true);
  // legs
  if (p.sit) {
    const n = bd.leg - 1;
    H(PC, PC + n, row(1), s.pants || s.skirt); H(PC, PC + n - (s.pants ? 0 : 2), row(2), s.pants || s.skirt);
    if (!s.pants) H(PC + n - 1, PC + n, row(1), "s");
    if (p.sock) { H(PC + n + 1, PC + n + 2, row(1), "w"); H(PC + n + 1, PC + n + 2, row(2), "w"); } else { H(PC + n + 1, PC + n + 2, row(1), boot); P(PC + n + 1, row(2), boot); H(PC + n + 1, PC + n + 2, row(0), boot); }
    H(PC, PC + n - 1, row(0), s.pants || s.skirt);
  } else if (!s.astride) {
    const [fa, fb] = p.step || [2, -2];
    [[fb, true], [fa, false]].forEach(([f, far]) => {
      for (let u = 0; u < hip; u++) {
        const k = 1 - u / hip, x = Math.round(PC + lean * (1 - k) * 0.6 + f * k + (drop && u > hip / 2 - 1 ? 2 : 0)) + (far ? 0 : -1);
        H(x, x + 1, row(u), u < 1 ? boot : u < 2 ? boot : far && s.pants ? "K" : leg);
      }
      const x = Math.round(PC + f) + (far ? 0 : -1);
      H(x, x + 2, row(0), boot);
    });
  } else { // astride: the near leg bent down over the saddle
    thick(g, PC, row(hip), PC + 4, row(hip - 2), s.pants); thick(g, PC + 3, row(hip - 2), PC + 2, row(1), s.pants);
    H(PC + 1, PC + 4, row(0), boot); H(PC + 1, PC + 3, row(1), boot);
  }
  // skirt
  if (!p.sit && (s.skirt || coat || wet)) {
    const low = s.gown ? 0 : s.long ? 2 : wet || coat ? hip - 4 : hip - 3, c = wet ? "J" : coat && !s.long ? "O" : s.skirt || body;
    for (let u = hip + 1; u >= Math.max(0, low); u--) {
      const k = Math.min(1, (hip + 1 - u) / Math.max(1, hip)), half = 2.4 + k * (s.gown ? 1.5 : 2), blow = L.windy ? Math.round(L.dir * k * (v[0] === "x" ? 4 : 3)) : 0;
      const cx = PC + lean * (1 - k) * 0.8;
      H(Math.round(cx - half) + Math.min(0, blow), Math.round(cx + half) + Math.max(0, blow), row(u), c);
    }
  }
  // torso
  for (let u = hip; u <= sh; u++) {
    const d = Math.round((lean * (u - hip)) / Math.max(1, sh - hip)), w = u === sh ? 2 : 3;
    H(PC - w + d + 1, PC + w + d - 1, row(u), body);
    if (s.checks && !wet && !coat) for (let x = PC - w + d + 1; x <= PC + w + d - 1; x++) if ((x + u) % 3 === 0 || u % 3 === 0) P(x, row(u), s.checks);
    if (s.braces && !wet && !coat) { P(PC + d, row(u), "a"); }
    if (wet) P(PC - w + d + 1, row(u), "j");
  }
  if (s.braces && !wet && !coat) H(PC - 2, PC + 2, row(hip), "a");
  if (coat) { H(sx - 2, sx + 2, row(sh), "Z"); H(sx - 2, sx + 2, row(sh - 1), "Z"); const t = L.windy ? L.dir : -1; thick(g, sx + t * 2, row(sh - 1), sx + t * (L.windy ? 7 : 3), row(sh - (L.windy ? 1 : 5)), "Z"); }
  // head
  const top = row(headTop);
  for (let y = 0; y < 5; y++) H(hx - 2 + (y === 4 ? 1 : 0), hx + 2, top + y, "s");
  H(hx - 2, hx + 2, top, s.hair); H(hx - 2, hx - 1, top + 1, s.hair); P(hx - 2, top + 2, s.hair);
  if (p.face === "front") {
    P(hx + 2, top + 1, s.hair); P(hx - 2, top + 1, s.hair); P(hx - 1, top + 1, "s");
    P(hx - 1, top + 2, "k"); P(hx + 1, top + 2, "k"); H(hx - 1, hx + 1, top + 3, "s"); P(hx, top + 4, "m");
  } else {
    P(hx + 1, top + (p.face === "down" ? 3 : 2), "k"); P(hx + 3, top + 2 + (p.face === "down" ? 1 : 0), "s");
    P(hx + 2, top + 4, "m");
  }
  if (s.beard) { H(hx - 1, hx + 2, top + 4, "R"); P(hx - 1, top + 3, "R"); P(hx, top + 3, "R"); H(hx - 1, hx + 2, top + 5, "R"); P(p.face === "front" ? hx : hx + 2, top + 4, "K"); }
  // Hair down the back; in the wind it streams out level, clear of the face, whichever way they face.
  if ((s.braid || who === "girl" || who === "looker") && !wet) {
    if (L.windy) for (let i = 0; i < 6; i++) { const x = hx + L.dir * ((L.dir > 0 ? 3 : 2) + i), y = top + Math.floor(i / 3); P(x, y, s.hair); P(x, y + 1, s.braid && i % 3 === 2 ? "U" : s.hair); }
    else if (s.braid) for (let i = 0; i < 7; i++) { P(hx - 2 - (i > 2 ? 1 : 0), top + 2 + i, i % 3 === 2 ? "U" : s.hair); P(hx - 3, top + 2 + i, s.hair); }
    else for (let i = 1; i < 6; i++) H(hx - 3, hx - 2, top + i, s.hair);
  }
  if (wet) { // the hood, the face left open; the old man's hat goes on top of it
    H(hx - 2, hx + 2, top - 1, "J"); H(hx - 3, hx + 3, top, "J");
    for (let y = 1; y < 6; y++) { H(hx - 3, hx - 2, top + y, "J"); P(hx - 3, top + y, "j"); }
    if (p.face === "front") { for (let y = 1; y < 5; y++) P(hx + 3, top + y, "J"); }
  }
  if (s.hat && (!wet || s.keepHat)) {
    const low = L.w === "h" ? 1 : 0, y = top + low;
    if (s.hat === "cap") { H(hx - 2, hx + 2, y - 1, "N"); H(hx - 2, hx + 2, y, "N"); H(hx + 3, hx + 4, y, "K"); }
    else {
      const c = s.hat === "panama" ? "E" : "H";
      if (!p.doff) {
        H(hx - 2, hx + 2, y - 2, c); H(hx - 2, hx + 2, y - 1, s.hat === "panama" ? "K" : "h"); H(hx - 4, hx + 4, y, c);
        if (L.windy) { P(hx - 2, y + 3, "h"); P(hx - 1, y + 4, "h"); P(hx, y + 5, "h"); P(hx + L.dir * 5, y - 1, c); } // tied under the chin, the strap below the eyes
      }
    }
  }
  if (L.w === "s") {
    const y = top + (wet && !s.keepHat ? -1 : s.hat && !p.doff ? (s.hat === "cap" ? -1 : -2) : 0);
    H(hx - 2, hx + 2, y, "I"); H(hx - 1, hx + 1, y - 1, "I"); if (s.hat && s.hat !== "cap" && !p.doff) H(hx - 4, hx - 3, y + 1, "I"), H(hx + 3, hx + 4, y + 1, "I");
    H(sx - 3, sx - 2, row(sh) - 1, "I"); H(sx - 3, sx - 2, row(sh), "t"); P(sx + 2, row(sh), "I");
  }
  if (p.sorry) { P(hx + 1, top + 3, "s"); H(hx, hx + 2, top + 3, "k"); P(hx + 1, top + 4, "m"); P(hx + 2, top + 4, "s"); }
  arm(p.a, false);
  if (p.hold) p.hold(g, P, H, row, hx, top);
  if (slant) for (let y = 0; y < PH; y++) {
    const k = Math.round(slant * (Math.min(1, (PH - 1 - y) / headTop) - 0.5));
    g[y] = g[y].map((_, x) => g[y][x - k] || ".");
  }
  return out(g);
}
const hatIn = (x, u, c = "H", band = "h") => (g, P, H, row) => { const cx = PC + x, y = row(u); H(cx - 4, cx + 4, y, c); H(cx - 2, cx + 2, y - 1, band); H(cx - 2, cx + 2, y - 2, c); H(cx, cx + 1, y + 1, "s"); };
const shoeIn = (x, u, tipped) => (g, P, H, row) => {
  const cx = PC + x, y = row(u);
  if (tipped) { H(cx, cx + 3, y - 1, "U"); H(cx + 1, cx + 3, y - 2, "U"); H(cx + 2, cx + 4, y, "U"); P(cx + 4, y + 1, "U"); }
  else { H(cx, cx + 4, y - 1, "U"); H(cx, cx + 2, y - 2, "U"); H(cx, cx + 2, y - 3, "a"); }
  H(cx - 1, cx, y, "s"); H(cx - 1, cx, y + 1, "s");
};
const drum = (beat) => (g, P, H, row, hx) => {
  const cx = PC + 7, cy = row(11);
  for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const d = x * x + y * y; if (d <= 30) P(cx + x, cy + y, d > 17 ? "Z" : "I"); }
  P(cx, cy, "c"); line(g, PC - 1, row(16), cx - 2, cy - 5, "a");
  const stick = (x0, y0, x1, y1) => { line(g, x0, y0, x1, y1, "U"); H(x0, x0 + 1, y0, "s"); H(x0, x0 + 1, y0 + 1, "s"); };
  stick(PC + 2, beat ? cy - 10 : cy - 6, cx + 2, beat ? cy - 12 : cy - 5);
};
const trumpet = () => (g, P, H, row, hx, top) => {
  const y = top + 4;
  H(hx + 3, hx + 9, y, "X"); H(hx + 4, hx + 7, y + 2, "X"); P(hx + 4, y + 1, "X"); P(hx + 7, y + 1, "X");
  for (let k = -2; k <= 2; k++) P(hx + 11, y + k, "X"); H(hx + 9, hx + 10, y - 1, "X"); H(hx + 9, hx + 10, y + 1, "X"); P(hx + 10, y, "X");
  H(hx + 5, hx + 6, y + 1, "s");
};
// The steps of a walk: apart, passing, apart the other way, passing.
const GAIT = [[4, -4], [1, -1], [-4, 4], [-1, 1]];
const walk = (o) => GAIT.map((step, i) => ({ ...o, step, walk: i }));
const HANG = { a: [2, 9], b: [-4, 9] };
const BAR = { lean: 3, a: [6, 11], b: [5, 12] };
const ADULT = {
  ...Object.fromEntries(walk(BAR).map((p, i) => [`w${i}`, p])),
  stand: { ...HANG }, hold: { lean: 1, a: [5, 11], b: [4, 12], step: [2, -2] },
  push0: { lean: 5, a: [6, 11], b: [5, 12], step: [-2, -7] }, push1: { lean: 7, a: [6, 11], b: [5, 12], step: [-4, -9] },
  trip: { lean: 7, a: [9, 9], b: [8, 14], step: [6, -5] }, look: { a: [5, 11], b: [-4, 9], face: "front" },
  back: { a: [-7, 15], b: [4, 11] }, give: { a: [9, 14], b: [-4, 9] }, drink: { a: [5, 17], b: [-4, 9] },
  // The lift: the hands from a child's waist in front, up over the head, and back behind.
  l0: { a: [8, 9], b: [7, 9] }, l1: { a: [9, 14], b: [8, 14] }, l2: { a: [8, 19], b: [7, 19] }, l3: { a: [7, 23], b: [6, 23] },
  over: { a: [4, 25, 7, 18], b: [-4, 25, -7, 18] },
  l3b: { a: [7, 23], b: [5, 12] }, // the near hand to the child, the far one stays on the bar
  k3: { a: [-7, 23], b: [-6, 23] }, k2: { a: [-9, 20], b: [-8, 20] }, k1: { a: [-10, 17], b: [-9, 17] },
  load: { a: [8, 11], b: [7, 13] }, loadw1: { a: [8, 11], b: [7, 13], step: [3, -3] }, set: { drop: 4, lean: 4, a: [9, 3], b: [7, 4] },
  sit: { sit: true, a: [5, 4], b: [-4, 3] },
};
function armful(g, P, H, row) { // the stone, drawn over her, her hands round it
  STONE.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") P(PC + 2 + x, row(12 - y), y === STONE.length - 1 || x === 0 || x === r.length - 1 ? "T" : c); }));
  for (const x of [PC + 2, PC + 10]) { H(x, x + 1, row(8), "s"); H(x, x + 1, row(9), "s"); }
}
const GIRL = {
  ...Object.fromEntries(walk({ lean: 3, a: [8, 11], b: [7, 12] }).map((p, i) => [`w${i}`, p])),
  stand: { ...HANG, a: [3, 7], b: [-4, 7] }, push0: { lean: 4, a: [9, 14], b: [8, 15], step: [-2, -6] }, push1: { lean: 6, a: [9, 14], b: [8, 15], step: [-3, -7] },
  trip: { lean: 6, a: [8, 9], b: [7, 12], step: [5, -4] }, look: { a: [3, 7], b: [-4, 7], face: "front" },
  up: { a: [3, 19], b: [-4, 19] }, dangle: { a: [4, 16], b: [-4, 16], step: [1, -1] },
  bend: { drop: 3, lean: 5, a: [10, 2], b: [8, 2] },
  // The stone in both arms, before the chest.
  lift: { drop: 2, lean: 3, a: [9, 6], b: [8, 6] },
  ...Object.fromEntries(walk({ a: [6, 9], b: [3, 9] }).map((p, i) => [`c${i}`, { ...p, hold: armful }])),
  held: { a: [6, 9], b: [3, 9], hold: armful },
  ...Object.fromEntries(walk({ a: [3, 7], b: [-4, 7] }).map((p, i) => [`f${i}`, p])),
  drink: { a: [5, 13], b: [-4, 7] }, take: { a: [8, 15], b: [-4, 7] },
  sit: { sit: true, a: [4, 3], b: [-4, 3] }, wave: { a: [4, 18], b: [-4, 7] }, wave2: { a: [6, 16], b: [-4, 7] },
  shoe0: { sit: true, lean: 2, a: [6, 3], b: [4, 3] }, shoe1: { sit: true, a: [4, 8], b: [2, 7], sock: true, hold: shoeIn(5, 8) },
  shoe2: { sit: true, a: [6, 11], b: [3, 9], sock: true, hold: shoeIn(7, 11, true) },
};
const BOY = {
  ...Object.fromEntries(walk({ lean: 3, a: [6, 8], b: [5, 9] }).map((p, i) => [`w${i}`, p])),
  stand: { a: [3, 5], b: [-4, 5] }, push0: { lean: 3, a: [6, 8], b: [5, 9], step: [-1, -4] }, push1: { lean: 5, a: [6, 8], b: [5, 9], step: [-2, -5] },
  sit: { sit: true, a: [4, 3], b: [-4, 3] }, point: { sit: true, a: [10, 7], b: [-4, 3] },
  hop: { a: [6, 10], b: [-6, 10], step: [3, -3] },
  muscle: { face: "front", a: null, b: [-4, 5], hold: (g, P, H, row) => { // the small arm bent up, a little round muscle on it
    H(PC + 2, PC + 3, row(9), "C"); H(PC + 2, PC + 3, row(8), "C"); H(PC + 4, PC + 6, row(9), "s"); H(PC + 4, PC + 6, row(8), "s"); H(PC + 4, PC + 5, row(10), "s");
    for (let u = 10; u <= 12; u++) H(PC + 6, PC + 6, row(u), "s");
    H(PC + 5, PC + 6, row(13), "s"); H(PC + 5, PC + 6, row(12), "s");
  } },
  trip: { lean: 4, a: [7, 7], b: [-5, 8], step: [4, -3] },
  // head hung, a hand to the back of it
  sorry: { sit: true, lean: 1, a: [-1, 10, 5, 7], b: [-4, 3], face: "down", sorry: true },
  ...Object.fromEntries(walk({ a: [3, 5], b: [-4, 5] }).map((p, i) => [`f${i}`, p])),
  hand: { sit: true, a: [8, 3], b: [-4, 3] }, // holds a thing out and down from the top of the load
  tuck: { sit: true, lean: 1, a: [8, 1], b: [-4, 3] }, // reaches into the load
  shoe0: { sit: true, lean: 2, a: [5, 3], b: [3, 3] }, shoe1: { sit: true, a: [4, 7], b: [2, 6], sock: true, hold: shoeIn(5, 7) },
  shoe2: { sit: true, a: [6, 10], b: [3, 8], sock: true, hold: shoeIn(7, 10, true) },
};
// The boy at night, his lantern in the near hand from first to last; the far hand lifts the corner.
const lamp = (x, u) => (g, P, H, row) => { const cx = PC + x, y = row(u); P(cx, y + 1, "U"); H(cx - 1, cx + 1, y + 2, "U"); for (let k = 3; k < 6; k++) { H(cx - 1, cx + 1, y + k, "y"); P(cx, y + k, "I"); } H(cx - 1, cx + 1, y + 6, "U"); };
const night = (b, extra = {}) => ({ a: [5, 6], b, hold: lamp(5, 6), ...extra });
const BOYNIGHT = {
  ...Object.fromEntries(walk(night([-4, 5])).map((p, i) => [`w${i}`, p])),
  stand: night([-4, 5]), lift0: night([8, 9]), lift1: night([8, 12]), lift2: night([8, 15]),
};
const BAND = {
  ...Object.fromEntries(walk({ a: null, b: null }).map((p, i) => [`w${i}`, p])),
};
const DRUMMER = Object.fromEntries(walk({ b: [5, 14] }).map((p, i) => [`w${i}`, { ...p, hold: drum(i % 2) }]));
const TRUMPETER = Object.fromEntries(walk({ a: [6, 15], b: [8, 16] }).map((p, i) => [`w${i}`, { ...p, hold: trumpet() }]));
const RIDER = {
  lope0: { lean: 2, a: [4, 10], b: [-8, 23], hold: hatIn(-8, 24, "z", "U") }, lope1: { lean: 3, a: [4, 10], b: [-9, 20], hold: hatIn(-9, 21, "z", "U") },
  nodF: { lean: 6, a: [6, 10], b: [-6, 15], hold: hatIn(-7, 16, "z", "U") }, nodB: { lean: -4, a: [4, 11], b: [-9, 20], hold: hatIn(-9, 21, "z", "U") },
  sit: { a: [4, 10], b: [-7, 13], hold: hatIn(-8, 13, "z", "U") },
  pat0: { lean: 4, a: [11, 12], b: [-6, 13], hold: hatIn(-7, 13, "z", "U") }, pat1: { lean: 5, a: [11, 9], b: [-6, 13], hold: hatIn(-7, 13, "z", "U") },
};
const OLD = {
  stand: { ...HANG }, reach: { a: [4, 22], b: [-4, 9] },
  doff: { a: [7, 24], b: [-4, 9], doff: true, hold: hatIn(8, 25, "E", "K") },
  wave: { a: [10, 22], b: [-4, 9], doff: true, hold: hatIn(11, 23, "E", "K") },
};
const LOOKER = {
  stand: { a: [3, 7], b: [-4, 7] }, up: { a: [3, 20], b: [-5, 20] }, dangle: { a: [4, 16], b: [-4, 16], step: [1, -1] },
  sit: { sit: true, a: [5, 9], b: [-4, 3] }, wave: { a: [4, 19], b: [-4, 7] }, wave2: { a: [7, 16], b: [-4, 7] },
};
const POSES = { mother: ADULT, father: ADULT, girl: GIRL, boy: BOY, boyNight: BOYNIGHT, drummer: DRUMMER, trumpeter: TRUMPETER, rider: RIDER, old: OLD, looker: LOOKER };
const F = Object.fromEntries(Object.entries(POSES).map(([k, set]) => [k, Object.fromEntries(Object.keys(set).map((n, i) => [n, i]))]));

// Lying on their backs, the boots at the left end, the head at the right, face to the sky; point: an arm up.
function lying(who, v, point) {
  const s = PEOPLE[who], bd = BODY[s.b], L = lookOf(v), len = bd.leg + bd.torso, W = len + 10, g = grid(W, 18), [P, H] = pen(g), Y = 17;
  const wet = L.w === "w" || L.w === "x", body = wet ? "J" : L.cold ? "O" : s.shirt, legs = wet ? "J" : s.pants || s.skirt;
  for (let y = Y - 4; y <= Y; y++) H(0, 1, y, "U"); H(0, 2, Y - 4, "U");
  for (let y = Y - 1; y <= Y; y++) H(2, bd.leg, y, legs);
  if (s.pants) { thick(g, 3, Y - 2, Math.round(bd.leg * 0.6), Y - 5, legs); thick(g, Math.round(bd.leg * 0.6), Y - 5, bd.leg, Y - 3, legs); }
  else for (let y = Y - 3; y <= Y - 2; y++) H(3, bd.leg, y, legs);
  for (let y = Y - 3; y <= Y; y++) H(bd.leg + 1, len, y, body);
  if (L.cold && !wet) H(len - 1, len, Y - 3, "Z"), H(len - 1, len, Y - 2, "Z");
  H(len + 1, len + 1, Y - 1, "s"); H(len + 1, len + 1, Y - 2, "s");
  for (let y = Y - 5; y <= Y; y++) H(len + 2 + (y === Y - 5 || y === Y ? 1 : 0), len + 7 - (y === Y - 5 ? 1 : 0), y, "s");
  H(len + 7, len + 7, Y - 4, "s");
  const hair = wet ? "J" : s.hair;
  for (let y = Y - 5; y <= Y; y++) H(len + 6, len + 7 + (y > Y - 4 && y < Y ? 1 : 0), y, hair);
  H(len + 3, len + 6, Y, hair);
  P(len + 4, Y - 4, "k"); H(len + 4, len + 5, Y - 6, "s"); P(len + 2, Y - 3, "m"); P(len + 2, Y - 4, "m");
  if (s.beard) { for (let y = Y - 3; y <= Y - 1; y++) H(len + 2, len + 3, y, "R"); P(len + 2, Y - 4, "R"); P(len + 2, Y - 3, "K"); }
  if (L.w === "s") H(bd.leg + 2, len - 2, Y - 4, "I");
  if (point) { thick(g, len - 2, Y - 3, len + 2, Y - 13, body); thick(g, len - 1, Y - 3, len + 3, Y - 13, body); H(len + 2, len + 3, Y - 15, "s"); H(len + 2, len + 3, Y - 14, "s"); }
  else { H(len - 4, len - 2, Y - 4, "s"); H(len - 4, len - 2, Y - 5, "s"); }
  return out(g);
}

// The cart: the wheel's middle in the middle column (x = 0, forward positive), up from the ground.
// A high-sided open box with its far wall showing, the load over the rim, a big
// spoked wheel at its middle and two thin shafts with a crossbar.
const CW = 89, CH = 24, CC = 44;
const BAR_END = { long: 40, short: 27 };
function cartFrame(f, o = {}) {
  const g = grid(CW, CH), [, H] = pen(g), row = (u) => CH - 1 - u, end = o.short ? BAR_END.short : BAR_END.long;
  const P = (x, u, ch) => px(g, CC + x, row(u), ch);
  const stick = (x0, u0, x1, u1, ch) => line(g, CC + x0, row(u0), CC + x1, row(u1), ch);
  const wheel = (cx, cu, rim, spoke, mud) => {
    for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4 + (f * Math.PI) / 16; stick(cx, cu, Math.round(cx + Math.cos(a) * 5), Math.round(cu - Math.sin(a) * 5), spoke); }
    for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) { const d = Math.hypot(x, y); if (d <= 6.4 && d > 4.9) P(cx + x, cu + y, mud && d > 5.5 && (y <= -4 || (y === -3 && x % 2 === 0)) ? "W" : rim); }
    for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) P(cx + x, cu + y, "U");
    P(cx, cu, "l");
  };
  wheel(8, 7, "U", "z"); // the far wheel
  // the far wall
  for (let x = -11; x <= 17; x++) { P(x, 17, "U"); P(x, 16, "z"); P(x, 15, "z"); }
  stick(-11, 14, -11, 17, "U"); stick(17, 11, 17, 18, "U");
  // the load: two sacks and a rolled blanket, well over the rim
  const sack = (x0, x1, top, ch) => { for (let x = x0; x <= x1; x++) for (let u = 14; u <= top - (x === x0 || x === x1 ? 1 : 0); u++) P(x, u, x === x0 ? "T" : ch); };
  sack(-12, -3, 19, "c"); sack(-2, 6, 18, "S"); sack(7, 13, 19, "O"); H(CC - 9, CC - 6, row(20), "c"); P(-7, 21, "a"); H(CC + 8, CC + 11, row(20), "O");
  if (o.wet) { for (let x = -13; x <= 14; x++) for (let u = 15; u <= (Math.abs(x) > 11 ? 19 : 20); u++) P(x, u, u === 15 && (x & 3) === 0 ? "j" : "G"); }
  if (o.snow) for (let x = -12; x <= 13; x++) { P(x, x < -2 ? 20 : x < 7 ? 19 : 20, "I"); P(x, x < -2 ? 19 : x < 7 ? 18 : 19, "t"); }
  // the near wall: boards between stakes
  for (let x = -14; x <= 14; x++) for (let u = 9; u <= 15; u++) P(x, u, u === 9 || u === 15 ? "U" : u === 12 ? "z" : "V");
  for (const x of [-14, -8, 8, 14]) stick(x, 9, x, 16, "U");
  stick(10, 16, 10, 12, o.wet ? "G" : "Z"); stick(11, 16, 11, 11, o.wet ? "G" : "Z"); stick(12, 16, 12, 13, o.wet ? "j" : "A"); // a cloth over the rim
  // the shafts and their crossbar
  if (o.parked) {
    stick(14, 9, end - 4, 1, "U"); stick(16, 13, end - 1, 5, "z"); stick(end - 4, 0, end - 1, 5, "U"); stick(end - 3, 0, end, 5, "a");
    stick(14, 0, 14, 8, "a"); stick(15, 0, 15, 8, "U"); // the prop that keeps the box level
  } else {
    stick(15, 10, end, 10, "U"); stick(18, 14, end, 14, "z"); stick(end, 9, end, 14, "U"); stick(end + 1, 9, end + 1, 14, "a");
  }
  wheel(0, 6, "K", "c", o.wet);
  if (o.wet) for (const [x, u] of [[-7, 2], [-7, 3], [-6, 1], [7, 1], [7, 2], [8, 3], [-3, 0], [4, 0]]) P(x, u, "W");
  if (o.snow) for (let x = -3; x <= 3; x++) P(x, 13, "I");
  return out(g);
}
// Frames 0 to 3 rolling, 4 parked; 5 to 8 rolling with the short shafts of a narrow card.
const SHORT = 5;
const cartSheet = (o) => [0, 1, 2, 3].map((f) => cartFrame(f, o)).concat([cartFrame(0, { ...o, parked: true })], [0, 1, 2, 3].map((f) => cartFrame(f, { ...o, short: true })));

// The horse, facing right. pose: legs [hind, hind, fore, fore] foot offsets, head "up" | "look" | "drink".
const HW = 45, HH = 30, HC = 22;
function horseFrame(o, v) {
  const g = grid(HW, HH), [P, H] = pen(g), row = (u) => HH - 1 - u, L = lookOf(v);
  const leg = (x, dx, ch, lift = 0) => { thick(g, x, row(10), x + Math.round(dx * 0.4), row(6), ch); line(g, x + Math.round(dx * 0.4), row(6), x + dx, row(1 + lift), ch); line(g, x + 1 + Math.round(dx * 0.4), row(6), x + 1 + dx, row(1 + lift), ch); H(x + dx, x + 2 + dx, row(lift), "K"); };
  const l = o.legs || [0, 0, 0, 0], up = o.lift || [0, 0, 0, 0];
  leg(11, l[1], "U", up[1]); leg(28, l[3], "U", up[3]);
  for (let u = 9; u <= 17; u++) { const e = u === 9 || u === 17 ? 3 : u === 10 || u === 16 ? 1 : 0; H(7 + e, 31 - e, row(u), "b"); }
  leg(8, l[0], "b", up[0]); leg(26, l[2], "b", up[2]);
  // tail
  for (let i = 0; i < 9; i++) { const x = 6 - (L.windy ? i : Math.min(3, i)), y = row(16) + (L.windy ? Math.floor(i / 3) : i); H(x - 1, x + 1, y, "K"); }
  H(16, 24, row(17), "Z"); H(17, 23, row(16), "Z"); // the saddle blanket
  H(16, 22, row(18), "U");
  const mane = (x, y) => { H(x - (L.windy ? 4 : 1), x, y, "K"); };
  if (o.head === "drink") {
    for (let i = 0; i <= 8; i++) { H(29 + Math.round(i * 0.7), 33 + Math.round(i * 0.6), row(15 - i), "b"); mane(29 + Math.round(i * 0.7), row(16 - i)); }
    for (let u = 5; u <= 8; u++) H(34 + (8 - u), 38 + (8 - u), row(u), "b");
    H(38, 42, row(4), "b"); H(39, 42, row(3), "T"); P(36, row(7), "k"); P(34, row(10), "U");
  } else if (o.head === "look") { // the neck bent round: the face turned back to the rider
    for (let u = 16; u <= 23; u++) { H(28 + (u > 19 ? 1 : 0), 33 + (u > 19 ? 1 : 0), row(u), "b"); mane(28 + (u > 19 ? 1 : 0), row(u)); }
    for (let u = 22; u <= 26; u++) H(27, 33, row(u), "b"); for (let u = 21; u <= 23; u++) H(23, 27, row(u), "b");
    H(23, 25, row(21), "T"); P(29, row(25), "k"); P(30, row(25), "w"); P(32, row(27), "b"); P(32, row(28), "U"); P(29, row(27), "b"); P(29, row(28), "U"); P(23, row(22), "k");
  } else {
    for (let i = 0; i <= 8; i++) { H(28 + Math.round(i * 0.6), 33 + Math.round(i * 0.6), row(15 + i), "b"); mane(28 + Math.round(i * 0.6), row(16 + i)); }
    for (let u = 21; u <= 25; u++) H(33, 38 + (u < 24 ? 2 : 0), row(u), "b");
    H(38, 42, row(21), "b"); H(39, 42, row(20), "T"); H(40, 42, row(21), "T"); P(36, row(24), "k"); P(34, row(26), "b"); P(34, row(27), "U"); P(37, row(26), "b");
    line(g, 41, row(21), 23, row(19), "c"); // the reins, to the rider's hand
  }
  if (L.w === "s") { H(8, 15, row(18), "I"); H(25, 29, row(18), "I"); H(9, 15, row(17), "t"); }
  return out(g);
}
const HORSE = {
  w0: { legs: [3, -3, -3, 3] }, w1: { legs: [1, -1, -1, 1], lift: [0, 1, 1, 0] }, w2: { legs: [-3, 3, 3, -3] }, w3: { legs: [-1, 1, 1, -1], lift: [1, 0, 0, 1] },
  stand: {}, stop: { legs: [4, 5, 5, 6] }, lope0: { legs: [-6, -4, 6, 5], lift: [1, 2, 3, 2] }, lope1: { legs: [3, 2, -4, -2], lift: [2, 1, 2, 4] },
  look: { head: "look" }, drink: { head: "drink" },
};
const HF = Object.fromEntries(Object.keys(HORSE).map((n, i) => [n, i]));

// The float: a low flat wagon, a paper mountain range with a paper sun, paper flowers. Facing right, its shaft to the horse.
const FW = 67, FH = 32;
const ridge = (x) => Math.max(...[[14, 26, 11], [30, 29, 13], [45, 23, 10]].map(([cx, h, w]) => h - Math.round((Math.abs(x - cx) * (h - 10)) / w)), 0);
function floatFrame(f, o = {}) {
  const g = grid(FW, FH), [P, H] = pen(g), row = (u) => FH - 1 - u;
  for (let x = 6; x <= 54; x++) for (let u = 10; u <= ridge(x); u++) P(x, row(u), u > ridge(x) - 4 && ridge(x) > 19 ? "I" : (x % 14 < 6 ? "M" : "L"));
  for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) if (x * x + y * y <= 10) P(14 + x, row(16 + y), "Y");
  [[0, 5], [0, -5], [5, 0], [-5, 0], [4, 4], [-4, 4], [4, -4], [-4, -4]].forEach(([x, u]) => P(14 + x, row(16 + u), "X"));
  for (let u = 7; u <= 9; u++) H(5, 55, row(u), u === 8 ? "l" : "U");
  for (let i = 0, x = 7; x <= 53; x += 7, i++) { // the flowers on the deck's edge nod
    const nod = o.wet ? 0 : (f + i) % 2, lean = o.wind ? -2 : o.wet ? 3 : 0, c = ["F", "Z", "Y"][i % 3], u = o.wet ? 6 : 12 - nod;
    if (o.wet) { line(g, x + 1, row(10), x + 1, row(12), "e"); line(g, x + 1, row(12), x + 4, row(9), "e"); } else line(g, x + 1, row(10), x + 1 + lean, row(u), "e");
    P(x + 2, row(10), "e"); P(x, row(10), "e");
    const fx = x + 1 + lean;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (Math.abs(dx) + Math.abs(dy) < 4) P(fx + dx, row(u + 1 + dy), Math.abs(dx) + Math.abs(dy) === 3 ? "U" : c);
    P(fx, row(u + 1), c === "Y" ? "Z" : "y");
  }
  H(55, 66, row(8), "U"); // the shaft
  [15, 44].forEach((cx) => {
    for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const d = Math.hypot(x, y); if (d <= 4.6) P(cx + x, row(4 + y), d > 3 ? "a" : "c"); }
    for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2 + (f * Math.PI) / 8; line(g, cx, row(4), Math.round(cx + Math.cos(a) * 3), Math.round(row(4) + Math.sin(a) * 3), "a"); }
  });
  if (o.snow) for (let x = 6; x <= 54; x++) if (ridge(x) > 10) { P(x, row(ridge(x) + 1), "I"); P(x, row(ridge(x)), "I"); P(x, row(ridge(x) - 1), "t"); }
  return out(g);
}
// Under the big cloth: 0 covered, 1 2 the left corner half and wholly lifted, 3 4 the right one.
const CORNER = [9, 12, 15];
function coveredFrame(k, snow) {
  const under = floatFrame(0).map((r) => r.slice(1, -1).split("")), g = grid(FW, FH), [P, H] = pen(g), row = (u) => FH - 1 - u;
  const inner = floatFrame(0);
  inner.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] !== ".") px(g, x, y, r[x]); });
  const side = k === 0 ? 0 : k < 3 ? 1 : -1, lift = side ? CORNER[k === 1 || k === 3 ? 1 : 2] : 0;
  const topAt = (x) => Math.max(ridge(x - 3), ridge(x), ridge(x + 3), 13) + 2;
  for (let x = 3; x <= 57; x++) {
    const from = side ? (side > 0 ? x - 3 : 57 - x) : 99, peak = 2 * lift - 7;
    const low = side && from < 30 ? Math.round(from <= 19 ? lift + ((peak - lift) * from) / 19 : peak - ((peak - 7) * (from - 19)) / 11) : 6 + (x % 6 < 3 ? 0 : 1);
    for (let u = low; u <= topAt(x); u++) P(x, row(u), u === low ? "Q" : (x + Math.floor(u / 3)) % 9 === 0 ? "q" : "t");
    if (snow) { P(x, row(topAt(x) + 1), "I"); P(x, row(topAt(x)), "I"); }
  }
  return out(g);
}
const COVERED = [0, 1, 2, 3, 4];

// Small things.
const pic = (w, h, draw) => { const g = grid(w, h), [P, H, V] = pen(g); draw(g, P, H, V); return out(g); };
// A stoneware water jug: a narrow neck, a handle, a blue band; upright, and tipped to the mouth on its left.
const JUG = ["..zz....", "..EEz...", ".EEEEzz.", "EEEEE.z.", "LLLLLzz.", "EEEEEz..", "zEEEz...", ".zzz...."];
const JUG_TIP = ["........", "zz......", "zEEEEz..", ".zEELEEz", "..EELEEz", ".zzELEEz", ".z..EEz.", "..zzzz.."];
const BREAD = ["..lllllll..", ".lVllVllVl.", "lVllVllVlll", "lllllllllll", ".bbbbbbbbb."];
const PEBBLE = [".qq.", "qQQQ", ".QQ."];
const KETTLE = ["...kkk...", "..k...k..", "..QQQQQ..", "kQQqQQQQ.", ".kQqQQQQQ", "..QQQQQ..", "..kkkkk.."];
const LANTERN = [".kkk.", "k...k", "kkkkk", "kyIyk", "kyIyk", "kyyyk", "kkkkk"];
// The lantern hung out on a rod from the cart's bar.
const BARLAMP = ["UUUUUUUUU....", "UUUUUUUUUUU..", ".........kkk.", "........k...k", "........kkkkk", "........kyIyk", "........kyIyk", "........kyyyk", "........kkkkk"];
const BUCKET = ["k.......k", "kkkkkkkkk", "kvvvvvvvk", ".VVVVVVV.", ".kkkkkkk.", ".VVVVVVV.", "..VVVVV.."];
const STONE = ["....qqq....", "..qqqQQQ...", ".qqQQQQQQ..", "qQQQQQQQQQ.", "QQQQQQQQQQQ"];
const GRASS = [["D...D...D", ".D..D..D.", ".D.DD.D..", "..DDDDD.."], ["..D...D", "D.D..D.", ".DD.DD.", "..DDD.."]];
const PEAKS = pic(64, 12, (g, P, H, V) => {
  const at = (x) => Math.max(10 - Math.abs(x - 14) * 0.7, 12 - Math.abs(x - 34) * 0.65, 8 - Math.abs(x - 53) * 0.7, 2);
  for (let x = 0; x < 64; x++) { const h = Math.round(at(x)); V(x, 12 - h, 11, "M"); if (h > 8) V(x, 12 - h, 12 - h + (x % 3 ? 1 : 2), "I"); }
});
const ROLL = pic(9, 6, (g, P, H) => { for (let y = 1; y < 5; y++) H(0, 8, y, y % 2 ? "Z" : "c"); H(1, 7, 0, "Z"); H(1, 7, 5, "c"); });
const cloth = (w) => pic(w, 3, (g, P, H) => { H(1, w - 2, 0, "Z"); H(0, w - 1, 1, "Z"); H(0, w - 1, 2, "d"); for (let x = 3; x < w - 2; x += 7) { H(x, x + 2, 0, "c"); H(x, x + 2, 1, "c"); } });
const SAND = [0, 1].map((f) => pic(7, 14, (g, P, H) => { for (let y = 0; y < 14; y++) { H(2, 3, y, (y + f) % 3 ? "D" : "h"); if ((y + f) % 4 === 0) P(5, y, "D"); } }));
const SAND_BIG = [0, 1].map((f) => pic(11, 14, (g, P, H) => { for (let y = 0; y < 14; y++) { H(3 - Math.floor(y / 6), 7 + Math.floor(y / 6), y, (y + f) % 3 ? "D" : "h"); if ((y + f) % 3 === 0) { P(0, y, "D"); P(10, y, "h"); } } }));
const HEAP = ["....DDD....", "..DDDhDD...", ".DDhDDDDDDD"];
const HEAP_BIG = ["..........DDD..........", "........DDDDDDD........", "......DDDhDDDDDDD......", "....DDDDDDDDhDDDDDD....", "..DDhDDDDDDDDDDDDDDDD..", "DDDDDDDDhDDDDDDDDhDDDDD"];
const BURST = [3, 6, 9, 10].map((r, f) => pic(23, 23, (g, P) => {
  if (f === 0) { P(11, 11, "I"); P(10, 11, "Y"); P(12, 11, "Y"); P(11, 10, "Y"); P(11, 12, "Y"); return; }
  for (let k = 0; k < 10; k++) {
    const a = (k * Math.PI) / 5, x = Math.round(11 + Math.cos(a) * r), y = Math.round(11 + Math.sin(a) * r + (f === 3 ? 2 : 0));
    P(x, y, k % 2 ? "Y" : "F"); P(x, y + 1, k % 2 ? "Y" : "F"); if (f < 3) { P(Math.round(11 + Math.cos(a) * r * 0.6), Math.round(11 + Math.sin(a) * r * 0.6), "X"); P(x + 1, y, k % 2 ? "Y" : "F"); }
  }
}));
const PUFF = [".III.", "IIIII", ".III."];
const NOTE = ["..yy.", "..y.y", "..y..", "yyy..", "yyy.."];
const TRACK = ["iiiiiiiii", ".........", ".ii......", "......ii.", ".........", "iiiiiiiii"];
// The cloth stretched from the cart in a storm, its two halves, a pole at each end.
const TARP = [0, 1].map((half) => pic(75, 40, (g, P, H, V) => {
  const end = half ? 71 : 2;
  V(end, half ? 6 : 2, 39, "U"); V(end + 1, half ? 6 : 2, 39, "a");
  for (let x = 0; x < 75; x++) { const k = (x + half * 75) / 149, y = Math.round(2 + k * 4 + Math.sin(k * Math.PI) * 3); V(x, y, y + 2, "G"); if (x % 8 < 4) P(x, y + 3, "j"); }
}));
const art = (frames, o) => ({ frames, pal: PD_PAL, ...o });
const sheetOf = (who, v) => Object.values(POSES[who]).map((p) => person(who, p, v));
const defsFor = (v) => ({
  ...Object.fromEntries(Object.keys(POSES).map((who) => [who, art(sheetOf(who, v))])),
  lieFather: art([lying("father", v)]), lieMother: art([lying("mother", v)]), lieGirl: art([lying("girl", v)]), lieBoy: art([lying("boy", v), lying("boy", v, true)]),
  horse: art(Object.values(HORSE).map((o) => horseFrame(o, v))),
});
const wet = (v) => v[0] === "w" || v[0] === "x";
const cartDefs = (w) => ({
  cart: art(cartSheet({ wet: w === "wet", snow: w === "snow" })),
  float: art([0, 1, 2, 3].map((f) => floatFrame(f, { wet: w === "wet", wind: w === "wind", snow: w === "snow" }))),
  covered: art(COVERED.map((k) => coveredFrame(k, w === "snow"))),
});
const DEFS = Object.fromEntries(VARIANTS.map((v) => [v, defsFor(v)]));
const CARTS = Object.fromEntries(["dry", "wet", "wind", "snow"].map((w) => [w, cartDefs(w)]));
const THINGS = {
  jug: art([JUG, JUG_TIP], { ring: false }), bread: art([BREAD]), pebble: art([PEBBLE]), kettle: art([KETTLE]), lantern: art([LANTERN]), barLamp: art([BARLAMP]), bucket: art([BUCKET]), stone: art([STONE]),
  grass: art([GRASS[0]]), grass2: art([GRASS[1]]), peaks: art([PEAKS], { ring: false }), roll: art([ROLL]), blanketHalf: art([cloth(46)]), blanket: art([cloth(114)]),
  sand: art(SAND, { ring: false }), sandBig: art(SAND_BIG, { ring: false }), heap: art([HEAP]), heapBig: art([HEAP_BIG]), burst: art(BURST, { ring: false }),
  breath: art([PUFF], { pal: { ...PD_PAL, o: "#8aa3c0" } }), note: art([NOTE]), track: art([TRACK], { ring: false }), tarpL: art([TARP[0]]), tarpR: art([TARP[1]]),
};
const SHEETS = Object.fromEntries(VARIANTS.map((v) => [v, lazyArt(DEFS[v])]));
const CART_ART = Object.fromEntries(Object.entries(CARTS).map(([w, d]) => [w, lazyArt(d)]));
const things = lazyArt(THINGS);
const ART = {
  ...Object.fromEntries(Object.entries(DEFS).flatMap(([v, d]) => Object.entries(d).map(([k, a]) => [`${k}_${v}`, a]))),
  ...Object.fromEntries(Object.entries(CARTS).flatMap(([w, d]) => Object.entries(d).map(([k, a]) => [`${k}_${w}`, a]))),
  ...THINGS,
};

// ---- the story's choices (pure; the unit tests check it)
const TABLE = [["waiting"], ["trail"], ["parade"], ["rider", "trail"], ["supper"], ["stars"]];
function sceneOf(ctx) {
  const c = cell(ctx);
  return c === 5 && ctx.family === "storm" ? ["supper"] : TABLE[c];
}
function planOf(ctx) {
  const f = ctx.family, cold = ctx.band === "freezing", storm = f === "storm", rain = f === "rain";
  const windy = ctx.condition === "windy" || ctx.condition === "windy-variant";
  const w = storm ? "x" : rain ? "w" : windy ? "v" : f === "snow" ? "s" : ctx.band === "hot" ? "h" : "d";
  const v = w === "h" ? "h" : w + (cold ? "c" : "");
  return {
    scenes: sceneOf(ctx), v, cart: storm || rain ? "wet" : windy ? "wind" : f === "snow" ? "snow" : "dry",
    cold, hot: ctx.band === "hot" && !storm && !rain && f !== "snow", snow: f === "snow", fog: f === "fog", storm, windy: windy || storm,
    fireworks: !storm,
  };
}
// The cart's family, px from the wheel's middle (forward positive); narrow: the mother pulls, the girl pushes.
const RIG = { father: 70, mother: 40, girl: -40, boy: -6, front: 84, back: -56, seat: 32 };
const needs = { waiting: 200, trail: 200, parade: 200, rider: 200, supper: 340, stars: 340 };
// Who is in the handcart's scenes on a stage w px wide.
const narrowOn = (w) => w < 260;

// ---- the stage
function stageFor(run, scene) {
  const all = DECOR.forPass(run.owner), need = needs[scene];
  let list = all.filter((c) => c.width >= need && c.room >= 76);
  if (narrowOn(need) && list.some((c) => c.width >= 260)) list = list.filter((c) => c.width >= 260);
  const fit = blankFirst(upperCards(list, need, 0.92), { w: need, up: 60 });
  const card = fit.find((c) => c.el === run.pdCard) || fit[0];
  if (!card) return { card: null, x0: 0, x1: innerWidth, w: innerWidth, y: innerHeight - 2, c: null };
  run.pdCard = card.el;
  return { card, x0: card.l, x1: card.r, w: card.width, y: card.top - (card.cap ? 2 : 0), c: card };
}

// An actor of the show: unseen until faded in.
function make(X, sheet, name, x, y, o = {}) {
  const sp = o.sp || X.S[sheet] || X.K[sheet] || X.T[sheet];
  const a = X.C.actor(sp, name);
  a.who = sheet;
  a.el.style.opacity = "0";
  X.C.place(a, x, y == null ? X.G.y : y, o.d || 1);
  X.C.pose(a, o.f || 0, o.d || 1);
  return a;
}
const fade = (X, list, to, ms = 600) => Promise.all(list.filter(Boolean).map((a) => X.C.move(a.el, [{ opacity: +(a.el.style.opacity || 1) }, { opacity: to }], ms)));
const pose = (X, a, name, d) => a && X.C.pose(a, F[a.who][name], d == null ? a.d : d);
// Move an actor to (x, y) without touching its pose.
function slide(X, a, x, y, ms, easing = "linear", lift = 0) {
  const x0 = a.x, y0 = a.y;
  a.x = x; a.y = y;
  if (!lift) return X.C.move(a.el, [X.C.at(a, x0, y0), X.C.at(a, x, y)], ms, easing);
  return X.C.move(a.el, arcFrames({ x: x0, y: y0 }, { x, y }, lift, (px2, py) => X.C.at(a, px2, py)), ms, easing);
}
// Where the art cell (x px from the middle column, up art rows) of actor a is on the screen.
const handAt = (a, x, up) => ({ x: a.x + a.d * x * 2, y: a.y - up * 2 });
// A small thing whose bottom middle is at p (an actor's y is its foot).
const move = (X, a, p, ms, easing = "ease-in-out") => slide(X, a, p.x, p.y, ms, easing);
// Breath in the cold, at every mouth.
function breathes(X, a, mouthUp, dx = 8) {
  if (!X.P.cold) return;
  const sp = X.T.breath, run = X.run;
  let next = performance.now() + 300 + Math.random() * 900;
  follow(run, a.el, (pos) => {
    const now = performance.now();
    if (now < next || !shown(a.el)) return;
    next = now + 1500 + Math.random() * 500;
    rise(run, run.stage, sp, pos.x + pos.d * (dx + 4), pos.y - mouthUp * 2 + 6, { dx: pos.d * 8, up: 8, ms: 1100, op: 0.95 });
  }, 150);
}
const MOUTH = { father: 17, mother: 17, girl: 13, boy: 10, boyNight: 10, drummer: 17, trumpeter: 17, rider: 17, old: 17, looker: 13 };
function person_(X, who, x, y, o) {
  const a = make(X, who, who, x, y, o);
  if (who !== "trumpeter") breathes(X, a, MOUTH[who] - (o && o.sit ? BODY[PEOPLE[who].b].leg - 1 : 0), 10);
  return a;
}

// ---- the trail's scenery: mountains, dry grass
function scenery(X) {
  const { G, P, T } = X, list = [];
  if (!P.fog) {
    const n = Math.max(1, Math.floor((G.w - 8) / T.peaks.w)), gap = (G.w - n * T.peaks.w) / (n + 1);
    for (let i = 0; i < n; i++) list.push(make(X, "peaks", "peaks", G.x0 + gap * (i + 1) + T.peaks.w * (i + 0.5), G.y));
  }
  for (let i = 0, x = G.x0 + 30; x < G.x1 - 20; x += 86 + (i % 3) * 22, i++) list.push(make(X, i % 2 ? "grass2" : "grass", "grass", x, G.y));
  list.forEach((a) => { a.el.style.opacity = a.who === "peaks" ? "0.75" : "1"; });
  return list;
}
// Two wheel tracks in the snow, laid behind the wheel as it goes from x0 to x1 in ms.
function tracks(X, x0, x1, ms) {
  if (!X.P.snow) return;
  const step = X.T.track.w;
  for (let x = x0 - 30; x < x1 - 8; x += step) {
    const a = make(X, "track", "track", x, X.G.y + 5);
    a.el.parentNode.prepend(a.el);
    X.run.later(Math.max(0, ((x - x0 + 14) / Math.max(1, x1 - x0)) * ms), () => { if (!X.C.halted) fade(X, [a], 1, 200); });
  }
}

// ---- the handcart and its family
// the handcart's name, written out for the self-test's conformance check
const HANDCART = { name: "cart" };
// The rig at wheel x; who: the parts in it. Back to front, so the nearer lies on the farther.
function rigAt(X, x, o = {}) {
  const { G, P } = X, y = G.y, narrow = o.narrow != null ? o.narrow : narrowOn(G.w), M = { x, base: narrow ? SHORT : 0, parts: {}, off: {} };
  const add = (k, a, dx, dy = 0) => { if (a) { M.parts[k] = a; M.off[k] = [dx, dy]; } return a; };
  add("cart", make(X, "cart", HANDCART.name, x, y, { f: M.base }), 0);
  const [kx, ky] = o.kettle || [14, -30];
  add("kettle", make(X, "kettle", "kettle", x + kx, y + ky), kx, ky);
  const boy = add("boy", person_(X, "boy", x + RIG.boy, y - RIG.seat, { f: F.boy.point, sit: true }), RIG.boy, -RIG.seat);
  boy.still = F.boy.point;
  if (o.girl !== false) add("girl", person_(X, "girl", x + RIG.girl, y), RIG.girl);
  add("mother", person_(X, "mother", x + RIG.mother, y), RIG.mother);
  if (!narrow) add("father", person_(X, "father", x + RIG.father, y), RIG.father);
  if (P.fog) { const at = narrow ? 66 : 90, l = add("lamp", make(X, "barLamp", "lantern", x + at, y - 8), at, -8); X.run.glow(l.el, 38, l.w - 6, l.h - 7); }
  return M;
}
const rigList = (M) => Object.values(M.parts);
// Each part walks (or rides) with the wheel to x, then stands.
async function roll(X, M, x, speed, o = {}) {
  const { C, G } = X, dist = x - M.x, ms = (Math.abs(dist) / speed) * 1000;
  if (ms < 30) return true;
  tracks(X, M.x, x, ms);
  const ok = await Promise.all(Object.entries(M.parts).map(([k, a]) => {
    a.speed = speed;
    if (k === "cart") C.cycle(a, M.base, 4, 480, 1);
    if (k === "cart" || k === "kettle" || k === "lamp") return slide(X, a, a.x + dist, a.y, ms);
    return C.walk(a, k === "boy" ? null : G, a.x + dist, speed);
  }));
  M.x = x;
  if (ok.some((v) => !v)) throw STOP;
  if (!o.keep) stand(X, M);
  return true;
}
function stand(X, M) {
  const P = M.parts;
  X.C.pose(P.cart, M.base, 1);
  pose(X, P.mother, "hold"); pose(X, P.father, "hold"); pose(X, P.girl, "w1");
}
const spread = (X, M, names) => names.forEach(([k, n]) => pose(X, M.parts[k], n));
// The whole rig rocks forward and falls back: they push, and nothing gives.
async function rock(X, M, d = 4) {
  const up = M.parts.boy.y < X.G.y - 4;
  spread(X, M, [["mother", "push1"], ["father", "push1"], ["girl", "push1"], ["boy", up ? "sit" : "push1"]]);
  const list = [M.parts.cart, M.parts.kettle, M.parts.lamp, M.parts.mother, M.parts.father, up && M.parts.boy].filter(Boolean);
  await $(Promise.all(list.map((a) => X.C.move(a.el, [X.C.at(a, a.x, a.y), X.C.at(a, a.x + d, a.y), X.C.at(a, a.x + d, a.y), X.C.at(a, a.x, a.y)], 900, "ease-in-out"))).then((r) => r.every(Boolean)));
  spread(X, M, [["mother", "push0"], ["father", "push0"], ["girl", "push0"], ["boy", up ? "sit" : "push0"]]);
  return X.C.wait(500);
}
// Where the jug stands (cells before the middle column, up) in the hand of each
// pose that holds it.
const JUG_AT = { tuck: [9, 0], hand: [9, 2], back: [-7, 14], give: [10, 12], take: [9, 14], drink: [7, 16] };
// The water jug comes out of the load and goes round: the boy, the mother, the
// father, the girl, and back into the load. A hand is on it all the time: it
// moves with the pose that holds it, and passes while both hands are on it.
async function jugRound(X, M, girl) {
  const { C } = X, { cart, boy, mother, father } = M.parts;
  const at = (who, name) => { const [x, u] = JUG_AT[name]; return handAt(who, x, name === "drink" && who.who === "girl" ? 12 : u); };
  const set = (p) => C.place(jug, p.x, p.y);
  const hold = (who, name, d) => { pose(X, who, name, d); set(at(who, name)); };
  // the two hands on it, then the one that gives lets go
  const pass = async (from, a, to, b, rest, d) => {
    pose(X, from, a, d); pose(X, to, b);
    const p = at(from, a), q = at(to, b);
    set({ x: Math.round((p.x + q.x) / 2), y: Math.round((p.y + q.y) / 2) });
    await $(C.wait(450));
    pose(X, from, rest, d);
    set(q);
    return C.wait(250);
  };
  const drink = async (who, after) => {
    hold(who, "drink");
    C.pose(jug, 1, who.d);
    await $(C.wait(900));
    C.pose(jug, 0, 1);
    hold(who, after);
    return C.wait(250);
  };
  pose(X, boy, "tuck");
  const p0 = at(boy, "tuck"), jug = make(X, "jug", "jug", p0.x, p0.y);
  cart.el.before(jug.el); // in the load, behind the boards
  await $(fade(X, [jug], 1, 300));
  await $(C.wait(250));
  cart.el.parentNode.appendChild(jug.el);
  hold(boy, "hand");
  await $(C.wait(500));
  await $(pass(boy, "hand", mother, "back", "sit"));
  hold(mother, "give");
  await $(C.wait(200));
  await $(drink(mother, "give"));
  if (father) {
    await $(pass(mother, "give", father, "back", "stand"));
    await $(drink(father, "back"));
    await $(pass(father, "back", mother, "give", "hold"));
  }
  await $(pass(mother, "back", boy, "hand", "hold"));
  if (girl) {
    hold(boy, "hand", -1);
    await $(C.wait(250));
    await $(pass(boy, "hand", girl, "take", "sit", -1));
    await $(drink(girl, "take"));
    await $(pass(girl, "take", boy, "hand", "stand"));
    hold(boy, "hand", 1);
    await $(C.wait(250));
  }
  cart.el.before(jug.el);
  hold(boy, "tuck");
  await $(C.wait(200));
  await $(fade(X, [jug], 0, 300));
  jug.el.remove();
  pose(X, boy, "sit");
}
// The speed of a walk of len px: a slow one, faster where it is long.
const pace = (len, s = 34) => Math.max(s, len / 11);

async function trail(X) {
  const { C, G, P, run } = X, narrow = narrowOn(G.w), D = X.D, again = !!D.st.stone;
  // the second trail needs room ahead of the cart for the girl and the stone
  const tight = narrow || (again && G.w < 330);
  const x0 = G.x0 + (again && tight ? 34 : 62), front = (tight ? 58 : RIG.front) + (P.fog ? 14 : 0);
  const x1 = Math.max(x0 + 40, G.x1 - front - 6), travel = x1 - x0, speed = pace(travel);
  const stopAt = Math.round(x0 + travel * 0.42);
  const ahead = x0 + (tight ? 74 : 106), stoneX = again ? ahead + 18 : stopAt + 26;
  scenery(X);
  const M = rigAt(X, x0, { girl: !again, narrow: tight });
  const stone = make(X, "stone", "stone", stoneX, G.y);
  stone.el.style.opacity = "1";
  let girl = M.parts.girl;
  if (again) girl = person_(X, "girl", ahead, G.y);
  stand(X, M);
  if (again) pose(X, girl, "stand");
  await $(fade(X, [...rigList(M), again && girl], 1, 800));
  await $(C.wait(700));
  const { boy, mother, father, kettle, cart } = M.parts;
  if (again) { // she sees the stone in time, carries it aside with both arms, and the cart rolls by
    pose(X, boy, "sit");
    boy.still = F.boy.sit;
    pose(X, girl, "look");
    await $(C.wait(1000));
    pose(X, girl, "bend", 1);
    await $(C.wait(700));
    girl.el.parentNode.appendChild(stone.el); // before her from now on
    pose(X, girl, "lift");
    await $(move(X, stone, handAt(girl, 9, 4), 300));
    await $(move(X, stone, handAt(girl, 7, 8), 300));
    pose(X, girl, "held");
    stone.el.style.opacity = "0";
    await $(C.wait(600));
    // aside: to the far end of the card, the stone in her arms all the way
    const gx = G.x1 - 34, ms = (Math.abs(gx - girl.x) / 44) * 1000;
    C.cycle(girl, F.girl.c0, 4, 560, 1);
    await $(slide(X, girl, gx, G.y, ms));
    pose(X, girl, "held");
    await $(C.wait(300));
    C.place(stone, handAt(girl, 7, 8).x, handAt(girl, 7, 8).y);
    stone.el.style.opacity = "1";
    pose(X, girl, "lift");
    await $(move(X, stone, handAt(girl, 9, 4), 300));
    pose(X, girl, "bend");
    await $(move(X, stone, handAt(girl, 9, 0), 300));
    await $(C.wait(500));
    pose(X, girl, "stand", -1);
    pose(X, boy, "sorry");
    boy.still = F.boy.sorry;
    await $(C.wait(1000));
    const end = Math.max(stoneX, Math.min(x1, gx - front - (tight ? 18 : 26)));
    await $(roll(X, M, end, Math.min(44, pace(end - x0))));
    pose(X, girl, "look");
    await $(C.wait(2200));
    await $(fade(X, [...rigList(M), girl, stone], 0, 900));
    return true;
  }
  // 1: along the trail, the boy on the load pointing ahead
  await $(roll(X, M, stopAt, speed));
  // 2: the wheel comes against the stone; the kettle slides forward
  spread(X, M, [["mother", "trip"], ["father", "trip"], ["girl", "trip"]]);
  pose(X, boy, "sit");
  boy.still = F.boy.sit;
  X.run.fx(boy.el.sq, [{ transform: "rotate(0deg)" }, { transform: "rotate(18deg)" }, { transform: "rotate(0deg)" }], { duration: 500 });
  M.off.kettle = [24, -26];
  await $(slide(X, kettle, stopAt + 24, G.y - 26, 450, "ease-out"));
  await $(C.wait(700));
  if (P.hot) await jugRound(X, M, girl);
  await $(rock(X, M));
  await $(rock(X, M));
  pose(X, mother, "look", -1); pose(X, father, "look", -1);
  await $(C.wait(700));
  pose(X, mother, "hold", 1); pose(X, father, "hold", 1);
  // the boy climbs down, goes to the back and puts both hands on it too; she steps back to make room
  const girlX = stopAt - 54, boyX = stopAt - 34;
  if (girl) {
    pose(X, girl, "stand");
    await $(slide(X, girl, girlX, G.y, 500));
    pose(X, girl, "push0");
  }
  pose(X, boy, "hop");
  await $(slide(X, boy, boyX, G.y, 800, "ease-in", 18));
  C.land(boy, G);
  pose(X, boy, "push0", 1);
  await $(C.wait(1200));
  // 3: one, two: the wheel climbs over the stone and rolls
  await $(rock(X, M, 3));
  await $(rock(X, M, 5));
  const over = 40, up = [cart, kettle, M.parts.lamp, mother, father].filter(Boolean);
  spread(X, M, [["mother", "push1"], ["father", "push1"], ["girl", "push1"], ["boy", "push1"]]);
  tracks(X, stopAt, stopAt + over, 1100);
  await $(Promise.all(up.map((a) => {
    const rises = a === cart || a === kettle || a === M.parts.lamp, x = a.x, y = a.y;
    a.x = x + over;
    return C.move(a.el, [C.at(a, x, y), C.at(a, x + 12, y - (rises ? 8 : 0)), C.at(a, x + 24, y - (rises ? 8 : 0)), C.at(a, x + over, y)], 1100, "ease-in");
  })).then((r) => r.every(Boolean)));
  M.x = stopAt + over;
  diaryMark(D, "stone");
  // all stumble a step forward
  spread(X, M, [["mother", "trip"], ["father", "trip"], ["girl", "trip"], ["boy", "trip"]]);
  await $(Promise.all([girl && slide(X, girl, girl.x + 8, G.y, 350, "ease-out"), slide(X, boy, boy.x + 22, G.y, 350, "ease-out")].filter(Boolean)).then((r) => r.every(Boolean)));
  await $(C.wait(600));
  pose(X, girl, "stand"); pose(X, mother, "look", -1); pose(X, father, "look", -1);
  // the boy is sure it was he
  pose(X, boy, "muscle", 1);
  await $(C.wait(3200));
  pose(X, mother, "hold", 1); pose(X, father, "hold", 1);
  pose(X, boy, "hop");
  await $(slide(X, boy, M.x + RIG.boy, G.y - RIG.seat, 800, "ease-out", 20));
  pose(X, boy, "point");
  boy.still = F.boy.point;
  if (girl) { pose(X, girl, "w1"); await $(slide(X, girl, M.x + RIG.girl, G.y, 500)); }
  M.off.kettle = [24, -26];
  await $(roll(X, M, Math.max(M.x, x1), speed));
  await $(C.wait(500));
  await $(fade(X, [...rigList(M), stone], 0, 900));
  return true;
}

// The float behind its horse, at the float's middle x.
function floatAt(X, x) {
  const fl = make(X, "float", "float", x, X.G.y), horse = make(X, "horse", "horse", x + 96, X.G.y, { f: HF.stand });
  breathes(X, horse, 23, 36);
  return { fl, horse };
}
// Where a grown-up's hands are in each pose of the lift (cells before the
// middle column, up), and where the child held by them is: her waist at the hands.
const GRIP = { l0: [8, 9], l1: [9, 14], l2: [8, 19], l3: [7, 23], l3b: [7, 23], over: [0, 25], k3: [-7, 23], k2: [-9, 20], k1: [-10, 17] };
const inHands = (a, name) => { const [x, u] = GRIP[name], p = handAt(a, x, u); return { x: p.x + a.d * Math.sign(x) * 2, y: p.y + 18 }; };
async function parade(X) {
  const { C, G, T, P, run } = X, narrow = narrowOn(G.w);
  scenery0(X);
  const oldX = G.x1 - 14, start = G.x0 + 36, stop = start + 10, lookX = stop + RIG.father + 20;
  const old = narrow ? null : person_(X, "old", oldX, G.y, { d: -1 });
  const looker = narrow ? null : person_(X, "looker", lookX, G.y, { d: -1 });
  await $(fade(X, [old, looker], 1, 600));
  // Those who pass go by behind the two at the edge, and leave at the card's end.
  const behind = (list) => { if (old) list.forEach((a) => old.el.before(a.el)); };
  if (!narrow) {
    // 1: the drummer and the trumpeter, in step
    const d0 = G.x0 + 16, band = [person_(X, "drummer", d0, G.y), person_(X, "trumpeter", d0 + 46, G.y)];
    behind(band);
    const len = Math.max(20, G.x1 - 30 - band[1].x), sp = Math.max(46, len / 7);
    let playing = true;
    const note = () => {
      if (!playing || C.halted || run.dead) return;
      rise(run, run.stage, T.note, band[1].x + 30, G.y - 44, { up: 24, ms: 1300, clear: !G.card });
      run.later(550, note);
    };
    await $(fade(X, band, 1, 600));
    band.forEach((a) => C.pose(a, -1, 1));
    const live = band.map((a) => ({ a, from: a.x }));
    run.later(100, note);
    // the notes come from where the trumpet is as it walks
    const t0 = performance.now();
    const follow1 = () => { if (!playing) return; band[1].x = live[1].from + Math.min(len, ((performance.now() - t0) / 1000) * sp); run.later(100, follow1); };
    follow1();
    run.later((len / sp) * 1000 - 600, () => { if (!C.halted) fade(X, band, 0, 600); });
    const ok = await Promise.all(live.map(({ a, from }) => C.move(a.el, [C.at(a, from, a.y), C.at(a, from + len, a.y)], (len / sp) * 1000)));
    if (ok.some((v) => !v)) throw STOP;
    playing = false;
    band.forEach((a) => a.el.remove());
    await $(C.wait(600));
    // 2: the brown horse draws the float; in the heat it stops at a bucket
    const from = G.x0 + 66, to = Math.max(from + 16, G.x1 - 96 - 40), s2 = Math.max(36, (to - from) / 8);
    const bucket = P.hot ? make(X, "bucket", "bucket", Math.round((from + to) / 2) + 96 + 42, G.y) : null;
    const { fl, horse } = floatAt(X, from);
    behind([fl, horse]);
    if (bucket) behind([bucket]);
    await $(fade(X, [fl, horse, bucket], 1, 700));
    C.cycle(fl, 0, 4, 700, 1);
    const draw = async (x) => {
      const ms = (Math.abs(x - fl.x) / s2) * 1000;
      tracks(X, fl.x - 20, x - 20, ms);
      await $(Promise.all([C.walk(horse, G, x + 96, s2), slide(X, fl, x, G.y, ms)]).then((r) => r.every(Boolean)));
      C.pose(horse, HF.stand, 1);
      return true;
    };
    if (bucket) {
      await $(draw(Math.round((from + to) / 2)));
      C.pose(horse, HF.drink, 1);
      await $(C.wait(2200));
      C.pose(horse, HF.stand, 1);
      await $(C.wait(300));
    }
    run.later(Math.max(0, ((to - fl.x) / s2) * 1000 - 700), () => { if (!C.halted) fade(X, [fl, horse, bucket], 0, 700); });
    await $(draw(to));
    await $(C.wait(200));
    fl.el.remove(); horse.el.remove();
    if (bucket) bucket.el.remove();
    await $(C.wait(500));
  }
  // 3: the family's handcart
  const x0 = narrow ? G.x0 + 62 : start, halt = narrow ? Math.max(x0 + 30, G.x1 - 66) : stop;
  const M = rigAt(X, x0, { kettle: [-28, -30] });
  stand(X, M);
  await $(fade(X, rigList(M), 1, 800));
  await $(roll(X, M, halt, pace(halt - x0)));
  const { boy, mother, father } = M.parts;
  if (narrow) { await $(C.wait(1500)); await $(Promise.all([roll(X, M, M.x + 26, 34, { keep: true }), fade(X, rigList(M), 0, 800)]).then(() => true)); return true; }
  // the old man takes off his hat to it; the girl at the edge holds up her arms
  pose(X, old, "reach");
  await $(C.wait(600));
  pose(X, old, "doff");
  pose(X, looker, "up");
  await $(C.wait(1200));
  // one step of the lift: the grown-up's hands move and she goes with them
  const held = async (a, name, ms = 280) => {
    pose(X, a, name, 1);
    const p = inHands(a, name);
    await $(slide(X, looker, p.x, p.y, ms));
    return true;
  };
  // the father takes her and swings her over his head, back to the mother, who sets her on the load
  pose(X, father, "l0");
  await $(C.wait(400));
  mother.el.before(looker.el); // behind their hands
  await $(held(father, "l0", 250));
  await $(C.wait(250));
  pose(X, looker, "dangle");
  for (const n of ["l1", "l2", "l3", "over"]) await $(held(father, n));
  pose(X, mother, "l3b");
  await $(held(father, "k3"));
  await $(C.wait(250));
  pose(X, father, "hold");
  await $(held(mother, "over"));
  pose(X, boy, "sit"); boy.still = F.boy.sit;
  await $(held(mother, "k3"));
  await $(held(mother, "k2"));
  const seat = { x: M.x + 22, y: G.y - RIG.seat };
  pose(X, mother, "k1");
  await $(slide(X, looker, seat.x, seat.y, 400));
  pose(X, looker, "sit", 1);
  looker.still = F.looker.sit;
  await $(C.wait(600));
  M.parts.looker = looker;
  pose(X, mother, "hold");
  // she rides along
  await $(roll(X, M, Math.max(M.x, G.x1 - 126), 36));
  await $(C.wait(600));
  delete M.parts.looker;
  pose(X, mother, "k1");
  await $(C.wait(400));
  pose(X, looker, "dangle", -1);
  for (const n of ["k2", "k3", "over"]) await $(held(mother, n));
  pose(X, father, "k3");
  await $(held(mother, "l3b"));
  await $(C.wait(250));
  pose(X, mother, "hold");
  for (const n of ["over", "l3", "l2", "l1", "l0"]) await $(held(father, n));
  pose(X, looker, "stand");
  await $(C.wait(400));
  pose(X, father, "hold");
  for (let i = 0; i < 3; i++) { pose(X, looker, i % 2 ? "wave2" : "wave"); pose(X, old, "wave"); await $(C.wait(300)); pose(X, old, "doff"); await $(C.wait(100)); }
  await $(Promise.all([roll(X, M, M.x + 26, 34, { keep: true }), fade(X, rigList(M), 0, 800)]).then(() => true));
  pose(X, old, "stand"); pose(X, looker, "stand");
  await $(C.wait(300));
  await $(fade(X, [old, looker], 0, 600));
  return true;
}
// The parade's street: the mountains far behind (none in fog), no grass.
function scenery0(X) {
  const { G, P, T } = X;
  if (P.fog) return;
  const n = Math.max(1, Math.floor((G.w - 8) / T.peaks.w)), gap = (G.w - n * T.peaks.w) / (n + 1);
  for (let i = 0; i < n; i++) make(X, "peaks", "peaks", G.x0 + gap * (i + 1) + T.peaks.w * (i + 0.5), G.y).el.style.opacity = "0.5";
}

async function rider(X) {
  const { C, G, P } = X, SEAT = 18; // the saddle above the horse's feet, px
  const x0 = G.x0 + 46, halt = Math.round(G.x0 + G.w * 0.52), end = G.x1 - 46;
  const bucket = P.hot ? make(X, "bucket", "bucket", halt + 42, G.y) : null;
  const horse = make(X, "horse", "horse", x0, G.y, { f: HF.lope0 });
  const man = make(X, "rider", "rider", x0 - 6, G.y - SEAT + 2);
  breathes(X, horse, 23, 36);
  breathes(X, man, 17, 6);
  man.el.sq.style.transformOrigin = "50% 75%";
  if (bucket) bucket.el.style.opacity = "1";
  await $(fade(X, [horse, man], 1, 500));
  const speed = pace(halt - x0, 62), ms = ((halt - x0) / speed) * 1000;
  C.cycle(horse, HF.lope0, 2, 440, 1);
  C.cycle(man, F.rider.lope0, 2, 440, 1);
  const bob_ = X.run.fx(man.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0px)" }], { duration: 440, iterations: Math.max(1, Math.round(ms / 440)) });
  tracks(X, x0 - 10, halt - 10, ms);
  await $(Promise.all([slide(X, horse, halt, G.y, ms), slide(X, man, halt - 6, man.y, ms)]).then((r) => r.every(Boolean)));
  bob_.cancel();
  // the horse stops short; he goes on nodding forward and back
  C.pose(horse, HF.stop, 1);
  for (let i = 0; i < 3; i++) {
    const big = 3 - i;
    pose(X, man, "nodF");
    X.run.fx(man.el.sq, [{ transform: "rotate(0deg)" }, { transform: `rotate(${7 * big}deg)` }], { duration: 300, fill: "forwards" });
    await $(C.wait(420));
    pose(X, man, "nodB");
    X.run.fx(man.el.sq, [{ transform: `rotate(${7 * big}deg)` }, { transform: `rotate(${-5 * big}deg)` }], { duration: 300, fill: "forwards" });
    await $(C.wait(420));
  }
  X.run.fx(man.el.sq, [{ transform: "rotate(-5deg)" }, { transform: "rotate(0deg)" }], { duration: 250, fill: "forwards" });
  pose(X, man, "sit");
  C.pose(horse, HF.stand, 1);
  await $(C.wait(900));
  if (P.hot) { C.pose(horse, HF.drink, 1); await $(C.wait(2600)); C.pose(horse, HF.stand, 1); await $(C.wait(300)); }
  for (let i = 0; i < 4; i++) { pose(X, man, i % 2 ? "pat1" : "pat0"); await $(C.wait(380)); }
  pose(X, man, "sit");
  C.pose(horse, HF.look, 1);
  await $(C.wait(2600));
  C.pose(horse, HF.stand, 1);
  await $(C.wait(500));
  const s2 = pace(end - halt, 44), ms2 = ((end - halt) / s2) * 1000;
  C.cycle(horse, HF.w0, 4, 440, 1);
  C.cycle(man, F.rider.lope0, 2, 440, 1);
  tracks(X, halt - 10, end - 10, ms2);
  X.run.later(Math.max(0, ms2 - 700), () => { if (!C.halted) fade(X, [horse, man], 0, 700); });
  await $(Promise.all([slide(X, horse, end, G.y, ms2), slide(X, man, end - 6, man.y, ms2)]).then((r) => r.every(Boolean)));
  await $(C.wait(400));
  return true;
}

// The boy looks under the cloth over the float.
async function waiting(X) {
  const { C, G, run } = X, fx = Math.round(G.x0 + G.w / 2);
  const fl = make(X, "covered", "float", fx, G.y);
  const lx = fx - 60 - 16, rx = fx + 47 + 16; // where he stands at each corner
  const boy = person_(X, "boyNight", Math.max(G.x0 + 14, lx - 34), G.y);
  run.glow(boy.el, 46, boy.w / 2 + 11, boy.h - 9);
  await $(fade(X, [fl], 1, 500));
  await $(fade(X, [boy], 1, 500));
  const go = async (x) => { await $(C.walk(boy, G, x, 40)); pose(X, boy, "stand"); return true; };
  const peek = async (k) => {
    for (const [i, n] of [[0, "lift0"], [1, "lift1"], [2, "lift2"]]) {
      pose(X, boy, n);
      C.pose(fl, i ? k + i - 1 : 0, 1);
      await $(C.wait(280));
    }
    await $(C.wait(2600));
    pose(X, boy, "lift1"); C.pose(fl, k, 1);
    await $(C.wait(260));
    pose(X, boy, "lift0"); C.pose(fl, 0, 1);
    await $(C.wait(300));
    pose(X, boy, "stand");
    return true;
  };
  await $(go(lx));
  await $(peek(1));
  await $(C.wait(700));
  await $(go(Math.min(G.x1 - 14, rx)));
  pose(X, boy, "stand", -1);
  await $(C.wait(400));
  await $(peek(3));
  await $(C.wait(800));
  await $(fade(X, [boy], 0, 700));
  await $(C.wait(300));
  await $(fade(X, [fl], 0, 500));
  return true;
}

// The parked cart, its bar on the ground (turned round: the bar away from the blanket).
function parked(X) {
  const { G } = X, x = G.x0 + 90, cart = make(X, "cart", "cart", x, G.y, { d: -1, f: 4 });
  return { cart, x };
}
async function supper(X) {
  const { C, G, P, T, run } = X, x0 = G.x0, y = G.y;
  const tarp = P.storm ? [make(X, "tarpL", "tarp", x0 + 134, y), make(X, "tarpR", "tarp", x0 + 134 + 150, y)] : [];
  const { cart, x } = parked(X);
  const kettleC = make(X, "kettle", "kettle", x - 10, y - 30);
  const b0 = x0 + 128;
  const half = make(X, "blanketHalf", "blanket", b0 + 46, y + 4), full = make(X, "blanket", "blanket", b0 + 115, y + 4);
  const mother = person_(X, "mother", x + 52, y, { d: -1 }), father = person_(X, "father", G.x1 - 40, y, { d: -1 });
  pose(X, mother, "stand"); pose(X, father, "stand");
  tarp.forEach((a) => { a.el.style.opacity = "1"; });
  await $(fade(X, [cart, kettleC, mother, father], 1, 700));
  const walkTo = async (a, to, speed = 62, frames = null) => {
    const d = Math.sign(to - a.x) || a.d, ms = (Math.abs(to - a.x) / speed) * 1000;
    if (frames) { C.pose(a, F[a.who][frames], d); await $(slide(X, a, to, y, ms)); }
    else { C.cycle(a, F[a.who].w0, 4, 480, d); await $(slide(X, a, to, y, ms)); }
    return true;
  };
  // a thing comes up out of the box: unseen in it, over the rim, into the hand
  const takeOut = async (item, who) => {
    cart.el.before(item.el);
    item.el.style.opacity = "1";
    await $(move(X, item, { x: x + 22, y: y - 42 }, 550));
    cart.el.parentNode.appendChild(item.el); // over the blanket it goes to
    await $(move(X, item, handAt(who, 9, 10), 400));
    return true;
  };
  // she takes the rolled blanket from the cart and spreads it
  const roll_ = make(X, "roll", "roll", x + 22, y - 18);
  pose(X, mother, "load", -1);
  await $(C.wait(300));
  await $(takeOut(roll_, mother));
  C.pose(mother, F.mother.load, 1);
  C.place(roll_, handAt(mother, 9, 9).x, handAt(mother, 9, 9).y);
  await $(Promise.all([walkTo(mother, b0 + 2, 70, "loadw1"), slide(X, roll_, b0 + 20, y - 18, ((b0 + 2 - mother.x) / 70) * 1000)]).then(() => true));
  pose(X, mother, "set", 1);
  await $(move(X, roll_, { x: b0 + 20, y: y + 2 }, 500));
  await $(fade(X, [half], 1, 250));
  roll_.el.remove();
  await $(C.wait(300));
  await $(walkTo(mother, b0 + 74));
  pose(X, mother, "set", 1);
  await $(fade(X, [full], 1, 500));
  half.el.remove();
  await $(C.wait(300));
  // the bread from under the bundles
  const lay = async (who, thing, atX, take) => {
    await $(walkTo(who, x + 48));
    pose(X, who, "load", -1);
    const item = take || make(X, thing, thing, x + 22, y - 18);
    await $(C.wait(250));
    if (take) { item.el.parentNode.appendChild(item.el); await $(move(X, item, handAt(who, 9, 10), 400)); }
    else await $(takeOut(item, who));
    // turn with it, then walk, the thing going along in the hand
    const d = Math.sign(atX - who.x) || 1, to = atX - d * 18, ms = (Math.abs(to - who.x) / 66) * 1000;
    C.pose(who, F[who.who].load, d);
    C.place(item, handAt(who, 9, 10).x, handAt(who, 9, 10).y);
    await $(Promise.all([walkTo(who, to, 66, "loadw1"), slide(X, item, atX, y - 20, ms)]).then(() => true));
    pose(X, who, "set", d);
    await $(move(X, item, { x: atX, y }, 500));
    await $(C.wait(250));
    pose(X, who, "stand");
    return item;
  };
  await $(walkTo(mother, G.x1 - 14));
  pose(X, mother, "sit", -1);
  await $(lay(father, "bread", b0 + 132));
  await $(lay(father, "kettle", b0 + 72, kettleC));
  const lantern = await lay(father, "lantern", b0 + 162);
  run.glow(lantern.el, 36, lantern.w / 2, lantern.h / 2);
  await $(walkTo(father, G.x1 - 48));
  pose(X, father, "sit", -1);
  // the children on the blanket; the girl pulls off a shoe and turns it round
  const girl = person_(X, "girl", x0 + 34, y), boy = person_(X, "boy", x0 + 12, y);
  pose(X, girl, "stand"); pose(X, boy, "stand");
  cart.el.before(girl.el); cart.el.before(boy.el); // they come from behind the cart
  await $(fade(X, [girl, boy], 1, 500));
  const come = async (a, to) => {
    C.cycle(a, F[a.who].f0, 4, 440, 1);
    await $(slide(X, a, to, y, (Math.abs(to - a.x) / 80) * 1000));
    a.el.parentNode.appendChild(a.el);
    pose(X, a, "sit");
    return true;
  };
  await $(Promise.all([come(girl, b0 + 24), come(boy, b0 + 94)]).then((r) => r.every(Boolean)));
  await $(C.wait(300));
  const empty = async (a, stream, heap, ms) => {
    const who = a.who;
    pose(X, a, "shoe0");
    await $(C.wait(600));
    pose(X, a, "shoe1");
    await $(C.wait(800));
    pose(X, a, "shoe2");
    const p = handAt(a, 11, who === "girl" ? 10 : 9), big = stream === "sandBig";
    const s = make(X, stream, "sand", p.x, y - (who === "girl" ? 1 : 0)), h = make(X, heap, "heap", p.x + 2, y + 2);
    s.el.fr.style.transformOrigin = "50% 100%";
    C.cycle(s, 0, 2, 200, 1);
    h.el.sq.style.transformOrigin = "50% 100%";
    run.fx(h.el.sq, [{ transform: "scale(.2)" }, { transform: "scale(1)" }], { duration: ms, fill: "both" });
    s.el.style.opacity = "1"; h.el.style.opacity = "1";
    await $(C.wait(ms));
    await $(fade(X, [s], 0, 250));
    s.el.remove();
    if (!big) { // and a pebble
      const stone = make(X, "pebble", "pebble", p.x, y - 16);
      stone.el.style.opacity = "1";
      await $(slide(X, stone, p.x + 13, y + 2, 500, "ease-in", 10));
    }
    pose(X, a, "shoe1");
    await $(C.wait(big ? 700 : 400));
    return true;
  };
  await $(empty(girl, "sand", "heap", 1800));
  pose(X, mother, "sit");
  await $(empty(boy, "sandBig", "heapBig", 3400));
  pose(X, boy, "shoe2");
  await $(C.wait(1500));
  await $(fade(X, X.C.actors.filter((a) => a.el.isConnected), 0, 900));
  return true;
}

async function stars(X) {
  const { C, G, run } = X, x0 = G.x0, y = G.y, b0 = x0 + 128;
  const { cart } = parked(X);
  const full = make(X, "blanket", "blanket", b0 + 115, y + 4);
  const lantern = make(X, "lantern", "lantern", b0 - 6, y);
  run.glow(lantern.el, 34, lantern.w / 2, lantern.h / 2);
  const lie = (who, sheet, x, d) => { const a = make(X, sheet, who, x, y, { d }); breathes(X, a, 6, a.w / 2 - 14); return a; };
  const father = lie("father", "lieFather", b0 + 28, 1), girl = lie("girl", "lieGirl", b0 + 80, -1);
  const mother = lie("mother", "lieMother", b0 + 138, 1), boy = lie("boy", "lieBoy", b0 + 188, -1);
  await $(fade(X, [cart, full, lantern, father, girl, mother, boy], 1, 900));
  await $(C.wait(1800));
  const burst = async (x, up) => {
    const a = make(X, "burst", "firework", x, y - up);
    for (let f = 0; f < 3; f++) {
      C.pose(a, f, 1);
      await $(C.move(a.el, [{ opacity: f ? 0.85 : 0 }, { opacity: f === 2 ? 0.9 : 0.85 }], 300));
    }
    await $(C.wait(700));
    C.pose(a, 3, 1);
    await $(fade(X, [a], 0, 1300));
    a.el.remove();
    return true;
  };
  await $(burst(x0 + G.w * 0.46, 36));
  await $(C.wait(900));
  await $(burst(x0 + G.w * 0.62, 34));
  await $(C.wait(1200));
  // the boy points where there is none, and there the third one opens
  C.pose(boy, 1, -1);
  await $(C.wait(1600));
  await $(burst(Math.min(G.x1 - 24, b0 + 176), 40));
  await $(C.wait(1200));
  C.pose(boy, 0, -1);
  await $(C.wait(2600));
  await $(fade(X, [cart, full, lantern, father, girl, mother, boy], 0, 900));
  return true;
}

const SCENES = { waiting, trail, parade, rider, supper, stars };

async function pioneerDay(run, ctx) {
  if (!(await run.settle(800))) return;
  const P = planOf(ctx), D = diaryOf(run, "pdDate", {});
  const turn = run.pdTurn || 0;
  run.pdTurn = turn + 1;
  const scene = P.scenes[turn % P.scenes.length];
  const G = stageFor(run, scene);
  return castPass(run, { legs: G.card ? [{ c: G.card, x0: G.x0, x1: G.x1, y: G.y }] : null }, async (C) => {
    // the clothes by the way a figure faces: the wind blows to the left of the screen
    const left = (v) => (P.windy ? `${v}f` : v);
    const S = SHEETS[P.v](), Sl = P.windy ? SHEETS[left(P.v)]() : S;
    // whoever turns round takes the sheet with the wind drawn the other way
    if (P.windy) {
      const turn_ = C.pose;
      C.pose = (a, frame, dir = a.d) => {
        if (POSES[a.who]) { const url = (dir < 0 ? Sl : S)[a.who].url; if (a.strips[0].getAttribute("src") !== url) a.strips[0].src = url; }
        return turn_(a, frame, dir);
      };
    }
    const X = { run, ctx, P, C, G, D, S, K: CART_ART[P.cart](), T: things() };
    await SCENES[scene](X);
    return true;
  });
}

defineSeason({
  id: "pioneer-day-us",
  name: "Pioneer Day",
  since: "0.3.4",
  version: 2,
  cultures: ["usa"],
  date: DATE.fixed(7, 24),
  region: "Utah",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: pioneerDay,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dawn" },
    actor: { name: "the handcart", select: '[data-sf-actor="cart"]' },
  },
  internals: { ART, PD_PAL, F, HF, GRIP, SHORT, POSES, VARIANTS, RIG, sceneOf, planOf, narrowOn, needs },
});
} // end of the show's own code
}

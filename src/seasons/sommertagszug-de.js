// sommertagszug-de: Sommertagszug, Laetare Sunday (a band, children with pretzel sticks, and a straw cone for Winter and a fir cone for Summer that dance until Winter walks home)
//
// The Sommertagszug of the Kurpfalz. Nothing is burned and nobody leads the
// parade but the band; the cones have no faces. The parade and the dance are
// sourced, every other hour is the show's own, and so is the idea that the
// weather decides how long Winter holds out. No umbrellas: in rain everybody
// on foot wears a coat with the hood up, so a hand is always free.

// ---- art
const SZ_PAL = {
  ...PAL,
  Y: "#e9c54b", Q: "#b4861f", F: "#f9e584", G: "#2f6b3a", H: "#1c4527", I: "#4f8c48", z: "#123019",
  q: "#b06a2c", Z: "#6f3d14", J: "#3b4054", B: "#d8a322", C: "#f7da6e", R: "#c9443a", D: "#6b4424",
  L: "#ffd879", h: "#9b948a", m: "#8a5aa8", p: "#e2737f", x: "#2a2c38",
};
const art = (frames, o) => ({ frames, pal: SZ_PAL, ...o });
const spiral = (g, x, y0, y1, [a, b]) => {
  for (let y = y0; y <= y1; y++) { px(g, x, y, (y >> 1) % 2 ? a : b); px(g, x + 1, y, ((y + 1) >> 1) % 2 ? a : b); }
};
// The pretzel, 7 x 5: whole, half eaten, a last piece.
const PRETZEL = [".qq.qq.", "q..q..q", "q.qqq.q", ".qq.qq.", "..qqq.."];
const PZ = { whole: PRETZEL, half: PRETZEL.map((r) => r.slice(0, 4) + "..."), less: ["", ".q.q...", "qqq....", ".qq....", "..qq..."] };
const pzOn = (g, x, y, rows = PRETZEL) => rows.forEach((r, j) => [...r].forEach((c, i) => { if (c === "q") px(g, x + i, y + j, c); }));
const ribbons = (g, x, y, [c1, c2], wind) => {
  if (!wind) { for (let i = 0; i < 7; i++) px(g, x - 2 + (i % 4 < 2 ? 0 : 1), y + i, c1); for (let i = 0; i < 4; i++) px(g, x + 3 + (i % 2), y + i, c2); return; }
  // streaming to one side: wind -1 to the grid's left, 1 to its right
  for (let i = 0; i < 5; i++) { const at = wind < 0 ? x - 1 - i : x + 2 + i; px(g, at, y + (i % 4 < 2 ? 0 : 1), c1); px(g, at, y + 3 + (i % 4 < 2 ? 1 : 0), c2); }
};

// A child, facing right, 18 x 30. The stick is in the far (back) hand, so the
// near hand is free. Frames: 0-3 walk, 4 stand, 5 the free hand raised, 6 7
// sitting on the step winding, 8 9 the stick held level (hand down, hand at
// its tip), 10 stand without stick, 11 12 walk without, 13 stoop, 14 a bite,
// 15 16 waving, 17 the free hand reaching across to the stick, 18 the free
// hand bringing the pretzel to the level stick.
const CW = 18, CH = 30, CHILD_FRAMES = 19;
const STEPS = [[-2, 2], [0, 0], [-1, 1], [0, 0]];
const childFrame = (o, f, wind, wet) => {
  const g = grid(CW, CH), [P, H, V] = pen(g), sit = f === 6 || f === 7, stoop = f === 13;
  const dy = (o.small ? 2 : 0) + (sit ? 2 : 0), h0 = 11 + dy + (stoop ? 4 : 0), hx = stoop ? 3 : 0;
  const b0 = h0 + (o.small && !sit ? 6 : 6), coat = o.coat, hem = Math.min(sit ? 25 : 23, CH - 1);
  // legs
  if (sit) {
    H(9, 14, 26, "J"); H(9, 14, 27, "J"); V(13, 27, 29, "J"); V(14, 27, 29, "J"); H(13, 16, 29, "k");
  } else {
    const [a, b] = STEPS[f < 4 ? f : f === 11 ? 0 : f === 12 ? 2 : 1];
    for (let y = 24; y <= 29; y++) {
      const k = (y - 24) / 5, xa = Math.round(8 + a * k), xb = Math.round(11 + b * k), ch = y >= 29 ? "k" : "J";
      H(xa, xa + (y === 29 ? 2 : 1), y, ch); H(xb, xb + (y === 29 ? 2 : 1), y, ch);
    }
  }
  // the coat
  for (let y = b0; y <= hem; y++) H(8 + (stoop && y < b0 + 3 ? 2 : 0), 12 + (stoop && y < b0 + 3 ? 2 : 0), y, coat);
  if (wet) { for (let y = hem - 1; y <= hem + 2 && !sit; y++) H(7, 13, y, coat); V(10, b0 + 1, hem, "k"); }
  // the head
  H(8 + hx, 12 + hx, h0, o.hair); H(8 + hx, 12 + hx, h0 + 1, o.hair);
  for (let y = h0 + 2; y <= h0 + 5; y++) { P(8 + hx, y, o.hair); H(9 + hx, 12 + hx, y, "s"); }
  P(11 + hx, h0 + 3, "k");
  if (f === 7) P(13 + hx, h0 + 5, "p"); // the tongue between the teeth
  if (wet) { H(8 + hx, 12 + hx, h0 - 1, coat); H(7 + hx, 13 + hx, h0, coat); H(7 + hx, 12 + hx, h0 + 1, coat); for (let y = h0 + 2; y <= h0 + 6; y++) H(7 + hx, 8 + hx, y, coat); P(6 + hx, h0, coat); H(9 + hx, 11 + hx, h0 + 6, coat); }
  const arm = (x0, y0, x, y) => { line(g, x0, y0, x, y, coat); P(x, y, "s"); P(x + 1, y, "s"); };
  const stickUp = f <= 5 || f === 17;
  if (stickUp) {
    spiral(g, 4, 4 + dy, 23, o.sp);
    ribbons(g, 4, 6 + dy, o.rib, wind);
    if (o.egg) { H(6, 7, 7 + dy, "n"); H(6, 7, 8 + dy, "w"); }
    arm(8, b0 + 1, 4, b0 + 3);
  }
  if (f <= 3) arm(11, b0 + 1, 13 + [1, 0, -1, 0][f], b0 + 4);
  else if (f === 4) arm(11, b0 + 1, 12, b0 + 4);
  else if (f === 5) { arm(11, b0 + 1, 15, b0); H(15, 16, b0 - 1, "s"); }
  else if (sit) {
    for (let x = 6; x <= 17; x++) { P(x, 23, (x >> 1) % 2 ? o.sp[0] : o.sp[1]); P(x, 24, ((x + 1) >> 1) % 2 ? o.sp[0] : o.sp[1]); }
    arm(9, b0 + 1, 8, 22);
    const y = f === 6 ? 20 : 25;
    arm(11, b0 + 1, 14, y); H(15, 16, y + (f === 6 ? 1 : -1), o.sp[0]);
  } else if (PUSH[f]) {
    for (let x = 1; x <= 12; x++) { P(x, 20 + dy, (x >> 1) % 2 ? o.sp[0] : o.sp[1]); P(x, 21 + dy, ((x + 1) >> 1) % 2 ? o.sp[0] : o.sp[1]); }
    if (o.egg) H(8, 9, 22 + dy, "n");
    arm(9, b0 + 1, 4, 20 + dy);
    arm(11, b0 + 1, PUSH[f][0], PUSH[f][1] + dy);
  } else if (f === 13) { arm(12, b0 + 1, 15, 27); }
  else if (f === 14) { arm(11, b0 + 2, 13, h0 + 5); P(13, h0 + 4, "q"); P(14, h0 + 4, "q"); arm(9, b0 + 1, 7, b0 + 4); }
  else if (f === 15 || f === 16) { const x = f === 15 ? 15 : 13; arm(11, b0 + 1, x, h0); P(x, h0 - 1, "s"); P(x + 1, h0 - 1, "s"); arm(9, b0 + 1, 7, b0 + 4); }
  else if (f === 17) { line(g, 11, b0 + 2, 7, 14 + dy, coat); H(6, 7, 13 + dy, "s"); H(6, 7, 14 + dy, "s"); }
  else { arm(11, b0 + 1, 12 + (f === 11 ? 1 : f === 12 ? -1 : 0), b0 + 4); arm(9, b0 + 1, 7 - (f === 11 ? 1 : 0), b0 + 4); }
  return out(g);
};
// The free hand while it brings the pretzel to the level stick (8, 18) and
// pushes it on (9), per frame; grip draws that arm again over the pretzel.
const PUSH = { 8: [14, 24], 18: [16, 21], 9: [12, 21] }, PUSHED = [7, 18];
const gripSheet = (o) => Array.from({ length: CHILD_FRAMES }, (_, f) => {
  const g = grid(CW, CH), to = PUSH[f], dy = o.small ? 2 : 0;
  if (to) { const [x, y] = [to[0], to[1] + dy]; line(g, 11, 18 + dy, x, y, o.coat); for (const j of [0, 1]) { px(g, x, y + j, "s"); px(g, x + 1, y + j, "s"); } }
  return out(g);
});
// Where a pretzel is, per child frame (top left), as an overlay.
const tipAt = (dy) => (f) => (f <= 5 || f === 17 ? [1, 1 + dy] : f === 8 || f === 18 ? [11, 18 + dy] : f === 9 ? [PUSHED[0], PUSHED[1] + dy] : null);
const slidAt = (dy) => (f) => (f <= 5 || f === 17 ? [1, 11 + dy] : null);
const handAt = (dy) => (f) => (f <= 3 ? [11, 20 + dy] : f === 4 || (f >= 10 && f <= 12) ? [10, 20 + dy] : f === 5 ? [11, 16 + dy] : f === 8 ? [11, 22 + dy] : f === 18 ? [11, 18 + dy] : f === 9 ? [PUSHED[0], PUSHED[1] + dy] : null);
const pzSheet = (w, h, n, at, rows) => Array.from({ length: n }, (_, f) => {
  const g = grid(w, h), p = at(f);
  if (p) pzOn(g, p[0], p[1], rows);
  return out(g);
});
const NOTE = ["..kk", "..k.", "..k.", "kkk.", "kk.."];
const noteSheet = Array.from({ length: CHILD_FRAMES }, (_, f) => {
  const g = grid(CW, CH);
  if (f <= 3) NOTE.forEach((r, j) => [...r].forEach((c, i) => { if (c === "k") px(g, 12 + i + (f % 2), (f < 2 ? 2 : 4) + j, "k"); }));
  return out(g);
});

const KIDS = [
  { coat: "r", hair: "a", sp: ["u", "y"], rib: ["r", "u"], egg: true, small: true },
  { coat: "v", hair: "o", sp: ["e", "m"], rib: ["y", "e"] },
  { coat: "e", hair: "C", sp: ["m", "y"], rib: ["m", "r"], egg: true },
  { coat: "m", hair: "b", sp: ["v", "r"], rib: ["v", "y"] },
];
const childSheet = (o, wind, wet) => Array.from({ length: CHILD_FRAMES }, (_, f) => childFrame(o, f, wind, wet));
const childName = (i, wind, wet) => `kid${i}${wind < 0 ? "L" : wind > 0 ? "R" : ""}${wet ? "Wet" : ""}`;

// The grown people, facing right, 24 x 26. Drummer: 0-3 walk drumming, 4
// stand drumming, 5 both sticks in the back hand, the other at the basket, 6
// that hand held out, 7 drawn back. Trumpeter: 0-3 walk, 4 stand. The
// grown-up: 0 1 winding, 2 3 walk with the stick, 4 stand with it, 5 stand
// without, 6 7 walk without.
const AW = 24, AH = 26;
const adultFrame = (kind, f, wet) => {
  const g = grid(AW, AH), [P, H, V] = pen(g), coat = kind === "grown" ? (wet ? "e" : "b") : wet ? "u" : "J";
  const walking = kind === "grown" ? f === 2 || f === 3 || f === 6 || f === 7 : f < 4;
  const [a, b] = walking ? STEPS[kind === "grown" ? (f % 2) * 2 : f] : STEPS[1];
  for (let y = 19; y <= 25; y++) {
    const k = (y - 19) / 6, xa = Math.round(9 + a * k), xb = Math.round(12 + b * k), ch = y >= 25 ? "k" : "x";
    H(xa, xa + (y === 25 ? 2 : 1), y, ch); H(xb, xb + (y === 25 ? 2 : 1), y, ch);
  }
  for (let y = 11; y <= 18; y++) H(9, 14, y, coat);
  if (wet) { for (let y = 17; y <= 21; y++) H(8, 15, y, coat); V(12, 12, 21, "k"); }
  for (let y = 6; y <= 10; y++) { P(9, y, "a"); H(10, 13, y, "s"); }
  P(12, 8, "k");
  if (wet) { H(9, 13, 4, coat); H(8, 14, 5, coat); H(8, 13, 6, coat); for (let y = 7; y <= 11; y++) H(8, 9, y, coat); P(7, 5, coat); H(10, 12, 11, coat); }
  else if (kind === "grown") { H(9, 13, 5, "a"); H(9, 12, 4, "a"); }
  else { H(9, 13, 4, "x"); H(9, 13, 5, "x"); H(14, 15, 5, "k"); }
  const arm = (x0, y0, x, y, c = coat) => { line(g, x0, y0, x, y, c); P(x, y, "s"); P(x + 1, y, "s"); };
  if (kind === "drummer") {
    // the basket at the back hip, on its strap
    line(g, 12, 11, 5, 17, "D");
    H(3, 8, 17, "D"); for (let y = 18; y <= 20; y++) H(3, 8, y, (y % 2) ? "l" : "b"); H(4, 7, 21, "b");
    H(3, 4, 16, "q"); H(6, 8, 16, "q"); P(4, 15, "q"); P(7, 15, "q");
    // the side drum
    line(g, 9, 11, 15, 15, "w");
    for (let y = 16; y <= 19; y++) H(13, 19, y, "R");
    H(13, 19, 15, "w"); H(13, 19, 20, "w"); P(14, 17, "y"); P(16, 18, "y"); P(18, 17, "y");
    if (f <= 4) {
      const d = f % 2;
      arm(13, 12, 16, 12 + d); line(g, 18, 12 + d, 19, 14, "l");
      arm(10, 12, 12, 13 - d); line(g, 14, 13 - d, 15, 14, "l");
    } else {
      // both sticks together in the one hand, held up behind
      line(g, 10, 12, 6, 13, coat); P(5, 13, "s"); P(6, 13, "s"); P(5, 12, "s");
      line(g, 4, 6, 5, 12, "l"); line(g, 7, 6, 6, 12, "l");
      if (f === 5) arm(12, 12, 7, 15);
      else if (f === 6) { arm(13, 13, 19, 15); P(20, 14, "s"); P(21, 15, "s"); }
      else arm(13, 12, 15, 14);
    }
  } else if (kind === "trumpet") {
    H(14, 19, 10, "B"); H(14, 19, 9, "C"); V(16, 8, 12, "B"); V(18, 8, 12, "B");
    V(20, 8, 11, "B"); V(21, 7, 12, "C");
    arm(11, 12, 15, 12); arm(13, 13, 17, 12);
  } else if (f <= 4) {
    const up = f === 0 || f === 1, x = up ? 19 : 17;
    spiral(g, x, 2, up ? 22 : 21, KIDS[3].sp);
    ribbons(g, x, 4, KIDS[3].rib, 0);
    if (up) {
      const y = f === 0 ? 11 : 17;
      arm(13, 12, x - 1, 15); arm(10, 13, x - 3, y + 1);
      H(x - 2, x - 1, y, "y"); H(x - 2, x - 1, y - 1, "u"); line(g, x - 1, y, x, 14, "y");
    } else { arm(13, 12, x - 1, 15); arm(10, 12, 9, 17); }
  } else { arm(13, 12, 14 + (f === 6 ? 1 : f === 7 ? -1 : 0), 18); arm(10, 12, 8, 18); }
  return out(g);
};
const adultSheet = (kind, n, wet) => Array.from({ length: n }, (_, f) => adultFrame(kind, f, wet));
const ADULTS = { drummer: 8, trumpet: 5, grown: 8 };
// The sound marks of the drum and of the trumpet.
const beatSheet = (n, spots) => Array.from({ length: n }, (_, f) => {
  const g = grid(AW, AH);
  if (f <= 4) for (const [x, y] of spots[f % 2]) { px(g, x, y, "y"); px(g, x + 1, y - 1, "y"); }
  return out(g);
});
const drumMarks = beatSheet(8, [[[20, 16], [21, 20]], [[21, 14], [20, 23]]]);
const trumpetMarks = beatSheet(5, [[[22, 7], [22, 11], [22, 15]], [[22, 5], [22, 13]]]);

// The two walking cones, 24 x 34: straw for Winter, green fir for Summer. No
// face, no arms. Frames: 0-3 walk, 4 stand, 5 6 leaning left, 7 8 leaning
// right, 9 10 turning, 11 standing empty (no feet), 12 resting, tipped forward.
const KW = 24, KH = 34, CONE_FRAMES = 13;
const LEAN = [-0.6, 0, 0.6, 0, 0, -1, -1, 1, 1, 0, 0, 0, 1.8];
const FEET = [[-2, 2], [0, 0], [2, -2], [0, 0], [0, 0], [-1, 1], [1, -1], [-1, 1], [1, -1], [-3, 1], [-1, 3], null, [0, 0]];
const coneFrame = (kind, f, wet, snow) => {
  const g = grid(KW, KH), [P, H] = pen(g), feet = FEET[f], top = feet ? 0 : 4, shift = f === 9 ? 1 : f === 10 ? 2 : 0;
  const straw = kind === "straw";
  if (feet) for (let y = 30; y <= 33; y++) feet.forEach((d, i) => {
    const x = (i ? 13 : 8) + Math.round((d * (y - 29)) / 4), ch = y === 33 ? "k" : "x";
    H(x, x + (y === 33 ? 3 : 2), y, ch);
  });
  for (let i = 0; i < 30; i++) {
    const y = top + i, half = straw ? Math.min(9, 1 + Math.round((i / 29) * 8) + (i < 3 ? 1 : 0)) : Math.round(3 + Math.sqrt(i / 29) * 6), dx = Math.round(LEAN[f] * ((29 - i) / 29) * 3);
    const ragged = straw && i % 4 === 3 && i > 4 ? 1 : 0;
    for (let x = 12 - half - ragged; x <= 11 + half + ragged; x++) {
      const t = x - 12 + shift + 30;
      let c;
      if (straw) c = (t + (i >> 3)) % 3 === 0 ? "Q" : (t + (i >> 2)) % 3 === 1 ? "F" : "Y";
      else c = (t + i * 2) % 5 < 2 ? "H" : (t * 2 + i) % 7 === 0 ? "I" : "G";
      if (wet) c = { Q: "a", F: "Y", Y: "Q", H: "z", I: "G", G: "H" }[c];
      if (snow && (i < 6 || (i % 7 === 3 && (x === 12 - half - ragged || x === 11 + half + ragged)))) c = "n";
      if (i === 29 && x % 2) continue;
      P(x + dx, y, c);
    }
    if (i === 3 && straw) H(12 - half + dx, 11 + half + dx, y, "a");
  }
  return out(g);
};
const coneSheet = (kind, wet, snow) => Array.from({ length: CONE_FRAMES }, (_, f) => coneFrame(kind, f, wet, snow));
const coneName = (kind, wet, snow) => `${kind}${wet ? "Wet" : ""}${snow ? "Snow" : ""}`;

// A stick standing by the wall: its pretzel whole, half, a last piece or none.
const propStick = (o, pz, wind) => {
  const g = grid(12, 28);
  spiral(g, 5, 5, 27, o.sp);
  ribbons(g, 5, 7, o.rib, wind);
  if (o.egg) { hl(g, 7, 8, 8, "n"); hl(g, 7, 8, 9, "w"); }
  if (pz !== "none") pzOn(g, 2, 2, PZ[pz]);
  return out(g);
};
const PROP_PZ = ["none", "half", "less", "whole"];
// A doorway with its step; 0 lit, 1 dark.
const doorFrame = (dark) => {
  const g = grid(26, 36), [P, H, V] = pen(g);
  for (let y = 0; y <= 33; y++) H(2, 23, y, "D");
  for (let y = 3; y <= 33; y++) H(5, 20, y, dark ? "x" : "L");
  for (let y = 3; y <= 33; y++) H(5, 7, y, "a");
  V(6, 6, 30, "D"); P(7, 19, "y");
  H(1, 24, 0, "h"); H(0, 25, 34, "h"); H(0, 25, 35, "h");
  return out(g);
};
// The strip of coloured paper that runs off the roll, the roll, the plate.
const paper = out((() => { const g = grid(50, 2); for (let x = 0; x < 50; x++) { px(g, x, 0, (x >> 2) % 2 ? "u" : "y"); px(g, x, 1, (x >> 2) % 2 ? "u" : "y"); } return g; })());
const ROLL = [[".uyu.", "uyyyu", "yy.yy", "uyyyu", ".uyu."], [".yuy.", "yuuuy", "uu.uu", "yuuuy", ".yuy."]];
const plate = (n) => {
  const g = grid(16, 9);
  hl(g, 1, 14, 7, "l"); hl(g, 2, 13, 8, "b");
  if (n > 0) pzOn(g, 0, 2);
  if (n > 1) pzOn(g, 8, 2);
  return out(g);
};
const lapStick = (o) => { const g = grid(CW, CH); for (let x = 6; x <= 17; x++) { px(g, x, 23, (x >> 1) % 2 ? o.sp[0] : o.sp[1]); px(g, x, 24, ((x + 1) >> 1) % 2 ? o.sp[0] : o.sp[1]); } return out(g); };
const WISP = ["..FY", "YYQ.", "Q..."];

const SHEETS = {
  ...Object.fromEntries(KIDS.flatMap((o, i) => [0, -1, 1].flatMap((w) => [false, true].map((wet) => [childName(i, w, wet), art(childSheet(o, w, wet))])))),
  ...Object.fromEntries(Object.entries(ADULTS).flatMap(([k, n]) => [[k, art(adultSheet(k, n, false))], [k + "Wet", art(adultSheet(k, n, true))]])),
  ...Object.fromEntries(["straw", "fir"].flatMap((k) => [false, true].flatMap((w) => [false, true].map((s) => [coneName(k, w, s), art(coneSheet(k, w, s))])))),
  ...Object.fromEntries([0, 1].flatMap((dy) => {
    const d = dy * 2, sheet = (at, rows) => art(pzSheet(CW, CH, CHILD_FRAMES, at, rows));
    return [[`tip${dy}`, sheet(tipAt(d))], [`tipHalf${dy}`, sheet(tipAt(d), PZ.half)], [`slid${dy}`, sheet(slidAt(d))], [`held${dy}`, sheet(handAt(d))]];
  })),
  ...Object.fromEntries(KIDS.map((o, i) => [`grip${i}`, art(gripSheet(o))])),
  lap: art([lapStick(KIDS[0])], { ring: false }),
  given: art(pzSheet(AW, AH, 8, (f) => (f === 5 ? [3, 13] : f === 6 ? [17, 12] : f === 7 ? [13, 12] : null))),
  notes: art(noteSheet, { ring: false }), drumMarks: art(drumMarks), trumpetMarks: art(trumpetMarks),
  ...Object.fromEntries(KIDS.flatMap((o, i) => [0, 1].map((w) => [`stick${i}${w ? "Wind" : ""}`, art(PROP_PZ.map((p) => propStick(o, p, w)))]))),
  door: art([doorFrame(false), doorFrame(true)]), paper: art([paper], { ring: false }), roll: art(ROLL.map((r) => r)), plate: art([plate(2), plate(1), plate(0)]),
  wisp: art([WISP]),
};
const sprites = lazyArt(SHEETS);

// ---- the story's choices (pure; the unit tests check them)
const SCENES = ["winding-alone", "winding", "topping", "parade", "home", "doorstep"];
// How many bumps Winter takes: the first line that fits.
function bumpsFor(ctx) {
  const t = Number.isFinite(ctx.temperature) ? ctx.temperature : null;
  if (ctx.family === "storm") return 1;
  if (ctx.family === "snow" || ctx.band === "freezing") return 3;
  if (ctx.family === "rain") return 2;
  if (ctx.family === "fog" || ctx.family === "cloudy" || (t != null ? t < 12 : ["cold", "cool"].includes(ctx.band))) return 2;
  return 1;
}
function plan(ctx, st = {}) {
  const f = ctx.family, storm = f === "storm", wet = f === "rain" || storm;
  return {
    scene: SCENES[cell(ctx)],
    winter: !st.gone,
    bumps: bumpsFor(ctx),
    wet, storm,
    snow: f === "snow",
    wind: windOf(ctx) >= 2,
    hot: ctx.band === "hot" || ctx.temperature >= 25,
    pace: storm || f === "exceptional" ? 1.5 : 1,
  };
}
// The column, left to right, each figure's place from Summer's (px): the band,
// the children two by two, Summer, Winter. A narrow card has the drummer and
// two children.
function column(kind, winter = true) {
  const narrow = kind !== "full";
  const kids = narrow ? [[0, -72, 0], [2, -40, 0]] : [[0, -124, 0], [1, -102, 6], [2, -72, 0], [3, -50, 6]];
  const d = kids[0][1] - 32;
  const list = [
    ...(narrow ? [] : [{ k: "trumpet", x: d - 36, lift: 0 }]),
    { k: "drummer", x: d, lift: 0 },
    ...kids.map(([i, x, lift]) => ({ k: "kid", i, x, lift })),
    { k: "fir", x: 0, lift: 0 },
  ];
  return winter ? [...list, { k: "straw", x: 48, lift: 0 }] : list;
}
// The stage of the parade over the measured cards (pure): the row of the widest
// card of 260 px or more with room above it, or null (along the bottom).
function stageOf(cards, order = (list) => list) {
  const tops = [];
  for (const c of cards) if (!tops.some((t) => Math.abs(t - c.top) < 8)) tops.push(c.top);
  const wide = cards.filter((c) => c.width >= 260 && c.room >= 74);
  if (tops.length < 2 || !wide.length) return null;
  const card = order([...wide].sort((a, b) => b.width - a.width))[0];
  const row = cards.filter((c) => Math.abs(c.top - card.top) < 8);
  return { card, l: Math.min(...row.map((c) => c.l)), r: Math.max(...row.map((c) => c.r)), narrow: card.width < 340 };
}

// Of the wide cards, first the one with the least under the band above it.
const leastCovered = (list) => { const need = { w: 240, up: 72, l: 0, r: 0 }; return [...list].sort((a, b) => blankCost(a, need) - blankCost(b, need)); };

// The parade's pace over a stage w px wide: faster on a wider one, so that the
// crossing stays well under a minute.
const speedFor = (w, pace = 1) => Math.min(95, Math.max(55, w / 16)) * pace;

// ---- the figures
function figure(X, sheet, name, feet) {
  const { C, S, run, look } = X;
  const a = C.actor(S[sheet], name, { dress: (el) => { if (feet) LOOKS.dress(run, el, look, { umbrella: null, ...feet }); } });
  a.speed = X.speed;
  a.el.dataset.sheet = sheet;
  return a;
}
const kidFigure = (X, i, dir, wind = X.P.wind) => {
  // ribbons stream to the screen's right whichever way the child faces
  const a = figure(X, childName(i, wind ? (dir < 0 ? -1 : 1) : 0, X.P.wet), "kid", { brow: [4, 24], mouth: [4, 34] });
  a.el.dataset.n = i;
  return a;
};
// the drummer's name, written out for the self-test's conformance check
const DRUMMER = { name: "drummer" };
const adultFigure = (X, kind) => figure(X, kind + (X.P.wet ? "Wet" : ""), kind === "drummer" ? DRUMMER.name : kind, { brow: [4, 16], mouth: [6, 22] });
const fade = (X, el, from, to, ms) => X.C.move(el, [{ opacity: from }, { opacity: to }], ms);
const fadeAt = (X, a, delay, ms, from, to) => X.run.later(Math.max(0, delay), () => X.run.fx(a.el, [{ opacity: from }, { opacity: to }], { duration: ms, fill: "forwards" }));
const takeOff = (img) => { if (img) img.remove(); };
const front = (a) => a.el.parentNode.appendChild(a.el);
const all = async (X, list) => { if ((await Promise.all(list)).some((g) => !g)) throw STOP; };

// ---- the parade
// Down to the card's edge, or back up to the far partner's place.
const stepTo = (X, a, y) => { const kf = [X.C.at(a, a.x, a.y), X.C.at(a, a.x, y)]; a.y = y; return X.C.move(a.el, kf, 250); };
// Straws drop behind Winter; wisps blow off it in a storm.
function straws(X, x, y, n, dx) {
  const one = (i) => X.C.toss(X.S.wisp, 0, { x, y: y - 24 - (i % 3) * 8 }, { x: x + dx, y: y - (dx > 20 || dx < -20 ? 40 : 0) }, 8, 800, { wait: i * 350 });
  for (let i = 0; i < n; i++) safe(() => one(i));
}
async function dance(X, M) {
  const { C, P, run, y } = X, S = M.fir, W = M.straw, mid = (S.x + W.x) / 2, a0 = mid - 26, b0 = mid + 26;
  const go = (a, x1, y1, ms) => { const kf = [C.at(a, a.x, a.y), C.at(a, (a.x + x1) / 2, y1), C.at(a, x1, y)]; a.x = x1; return C.move(a.el, kf, ms); };
  const lean = (a, side) => C.cycle(a, side < 0 ? 5 : 7, 2, 360, 1);
  await all(X, [C.walk(S, X.leg(y), a0, 40), C.walk(W, X.leg(y), b0, 40)]);
  if (P.storm) straws(X, W.x, y, 3, -70);
  // 1: they circle each other, leaning in and away
  const circles = P.storm || X.bottom ? 1 : 2, half = P.storm ? 900 : 1300;
  for (let i = 0; i < circles; i++) {
    for (const [first, second, way] of [[S, W, 1], [W, S, -1]]) {
      // the one passing behind goes under the one in front
      front(way > 0 ? S : W);
      const sx = S.x < W.x ? 1 : -1;
      lean(S, sx * way); lean(W, -sx * way);
      const x1 = S.x, x2 = W.x;
      await all(X, [go(S, x2, way > 0 ? y + 2 : y - 14, half), go(W, x1, way > 0 ? y - 14 : y + 2, half)]);
    }
    if (P.hot && i === 0) { C.pose(S, 12, 1); C.pose(W, 12, -1); await $(C.wait(1600)); C.pose(S, 4, 1); C.pose(W, 4, 1); } // a rest, tipping forward
  }
  if (P.hot && circles === 1) { C.pose(S, 12, 1); C.pose(W, 12, -1); await $(C.wait(1600)); }
  C.pose(S, 4, 1); C.pose(W, 4, 1);
  await $(C.wait(300));
  // 2: Summer bumps Winter with its side; Winter rocks and stands
  for (let i = 0; i < P.bumps; i++) {
    C.pose(S, 7, 1);
    await $(C.walk(S, X.leg(y), W.x - 36, 60));
    S.el.dataset.bumps = i + 1;
    C.pose(S, 7, 1); C.pose(W, 7, 1);
    await $(C.move(W.el, [C.at(W, W.x, y), C.at(W, W.x + 8, y)], 180, "ease-out"));
    C.pose(S, 4, 1); C.pose(W, 5, 1);
    await $(C.walk(S, X.leg(y), a0, 40));
    C.pose(W, 7, 1);
    await $(C.move(W.el, [C.at(W, W.x + 8, y), C.at(W, W.x, y)], 260));
    C.pose(W, 4, 1);
    await $(C.wait(P.storm ? 100 : 350));
  }
}
// 3: Winter turns round and walks home; Summer turns once on the spot.
async function winterLeaves(X, M) {
  const { C, run, y } = X, S = M.fir, W = M.straw;
  diaryMark(X.D, "gone");
  C.cycle(W, 9, 2, 500, 1);
  await $(C.wait(1000));
  const x1 = X.right - 14, ms = Math.abs(x1 - W.x), speed = Math.max(38, ms / 9) * X.P.pace;
  W.el.dataset.leaving = "1";
  C.cycle(S, 9, 2, 400, 1);
  run.fx(S.el.sq, [1, 0.55, 1, 0.55, 1].map((s) => ({ transform: `scaleX(${s})` })), { duration: 2000 });
  straws(X, W.x - 14, y, X.P.storm ? 6 : 4, -18);
  fadeAt(X, W, ((x1 - W.x) / speed) * 1000 - 600, 600, 1, 0);
  const off = C.walk(W, X.leg(y), x1, speed);
  await $(C.wait(2100));
  C.pose(S, 4, 1);
  await $(off);
  W.el.remove();
  delete M.straw;
}
// 5: the drummer stops, takes both sticks in one hand and puts a pretzel from
// the basket into the smallest child's free hand.
async function pretzelGiven(X, M) {
  const { C, S } = X, d = M.drummer, kid = M.kids[0];
  C.pose(kid, 4, -1);
  C.pose(d, 4, 1);
  await $(C.wait(300));
  const home = d.x;
  await $(C.walk(d, X.leg(X.y), kid.x - 32, 30));
  C.pose(d, 5, 1);
  await $(C.wait(700));
  let img = C.wear(d, S.given, "pretzel");
  await $(C.wait(500));
  C.pose(kid, 5, -1);
  C.pose(d, 6, 1);
  await $(C.wait(900));
  takeOff(img);
  C.wear(kid, S[`held${KIDS[0].small ? 1 : 0}`], "held");
  d.el.dataset.gave = "1";
  await $(C.wait(700));
  C.pose(d, 7, 1);
  await $(C.wait(500));
  C.pose(kid, 4, -1);
  await $(C.walk(d, X.leg(X.y), home, 30));
  C.pose(d, 4, -1);
  await $(C.wait(300));
}
async function parade(X, stage) {
  const { C, S, run, P, D } = X;
  X.bottom = !stage;
  const y = stage ? stage.card.top - (stage.card.cap ? 2 : 0) : innerHeight - 2;
  const left = stage ? stage.l : 0, right = stage ? stage.r : innerWidth;
  const kind = !stage ? "bottom" : stage.narrow ? "narrow" : "full";
  Object.assign(X, { y, right, leg: (ly) => ({ c: stage ? stage.card : null, x0: left, x1: right, y: ly }) });
  X.speed = speedFor(right - left, P.pace);
  const winter = P.winter, list = column(kind, winter);
  // Summer's place when the parade stops: the cones meet right of the middle
  const half = (right - left) / 2;
  const mid = left + Math.max(-list[0].x + 46, Math.min(half + 30, right - left - 120));
  const s0 = mid - 26, M = { kids: [] };
  const members = list.map((m) => {
    let a;
    if (m.k === "kid") {
      a = kidFigure(X, m.i, -1);
      M.kids.push(a);
      C.wear(a, S[`tip${KIDS[m.i].small ? 1 : 0}`], "tip");
      C.wear(a, S.notes, "notes");
    } else if (m.k === "fir" || m.k === "straw") {
      a = figure(X, coneName(m.k === "fir" ? "fir" : "straw", P.wet, P.snow), m.k === "fir" ? "summer" : "winter", null);
      M[m.k] = a;
    } else {
      a = adultFigure(X, m.k);
      C.wear(a, S[m.k === "drummer" ? "drumMarks" : "trumpetMarks"], "marks");
      M[m.k] = a;
    }
    return { a, ...m, to: s0 + m.x };
  });
  [...members].sort((a, b) => b.lift - a.lift).forEach((m) => front(m.a)); // the far partners behind
  const marks = (on) => members.forEach((m) => m.a.el.querySelectorAll('[data-look="marks"], [data-look="notes"]').forEach((e) => { e.style.visibility = on ? "" : "hidden"; }));
  // 1 to 3: in from the far end in one step
  const dist = right - 12 - Math.min(...members.map((m) => m.to));
  await all(X, members.map((m) => {
    const x0 = m.to + dist;
    C.place(m.a, x0, y - m.lift, -1);
    if (m.k === "fir" || m.k === "straw") m.a.d = 1;
    m.a.el.style.opacity = "0";
    fadeAt(X, m.a, ((x0 - (right - 12)) / X.speed) * 1000, 400, 0, 1);
    return C.walk(m.a, X.leg(y - m.lift), m.to);
  }));
  const stand = () => members.forEach((m) => C.pose(m.a, m.k === "kid" || m.k === "drummer" || m.k === "trumpet" || m.k === "fir" || m.k === "straw" ? 4 : -1, m.k === "fir" || m.k === "straw" ? 1 : -1));
  stand();
  await $(C.wait(500));
  if (winter) {
    // 4: band and children step to the sides
    const side = X.bottom ? [] : members.filter((m) => m.k === "kid" && m.x >= (kind === "full" ? -68 : -40));
    marks(false);
    await all(X, side.map((m, j) => {
      const x1 = mid + 70 + j * 24;
      return C.walk(m.a, X.leg(m.a.y), x1, X.speed * 1.3).then((ok) => { if (!ok) return ok; C.pose(m.a, 4, -1); return stepTo(X, m.a, y); });
    }));
    marks(true);
    await dance(X, M);
    await winterLeaves(X, M);
    members.splice(members.findIndex((m) => m.k === "straw"), 1);
    // back into the line, behind the drummer
    marks(false);
    await all(X, [...side.map(async (m) => (await stepTo(X, m.a, y - m.lift)) && C.walk(m.a, X.leg(m.a.y), m.to, X.speed * 1.3).then((ok) => { if (ok) C.pose(m.a, 4, -1); return ok; })), C.walk(M.fir, X.leg(y), s0, 40)]);
    C.pose(M.fir, 4, 1);
  }
  [...members].sort((a, b) => b.lift - a.lift).forEach((m) => front(m.a));
  marks(false);
  await pretzelGiven(X, M);
  marks(true);
  // everybody walks on
  const go = Math.max(...members.map((m) => m.a.x)) - (left + 12);
  await all(X, members.map((m) => {
    const x1 = m.a.x - go;
    fadeAt(X, m.a, ((m.a.x - (left + 14)) / X.speed) * 1000 - 400, 400, 1, 0);
    if (m.k === "fir") return C.walk(m.a, X.leg(y), x1).then((ok) => ok);
    return C.walk(m.a, X.leg(m.a.y), x1);
  }));
  return true;
}

// ---- the quiet hours
const DOOR_W = 56, RACK = (i) => DOOR_W + 16 + i * 14; // px from the door's left
const WORK = RACK(3) + 24;
// Where the door and the cones stand (pure): on two cards of 170 px or more,
// side by side on one of 280, else along the bottom of the screen.
function quietOf(cards) {
  const fit = cards.filter((c) => c.width >= 170 && c.room >= 74);
  if (fit.length >= 2) return { home: fit[0], cones: fit[1] };
  if (fit.length === 1 && fit[0].width >= 280) return { home: fit[0], cones: fit[0] };
  return null;
}
const stickSheet = (i, wind) => `stick${i}${wind ? "Wind" : ""}`;
const HOME_W = RACK(3) + 12, CONES_W = 96;
// The doorway with the sticks beside it, or the two cones standing empty.
function drawQuiet(box) {
  const S = sprites(), st = box.data;
  let html = "";
  const put = (sp, f, cx, attrs) => { html += frameHtml(sp, f, Math.round(cx - sp.w / 2), box.h - sp.h, { foot: true, attrs }); };
  if (st.what === "home") {
    if (!st.dark) html += steadyGlowHtml(44, DOOR_W / 2, box.h - 34, { opacity: 0.8 });
    put(S.door, st.dark ? 1 : 0, DOOR_W / 2, "data-door");
    st.sticks.forEach((s, i) => { if (s) put(S[stickSheet(i, st.wind)], PROP_PZ.indexOf(s), RACK(i), `data-stick="${i}" data-pz="${s}"`); });
  } else {
    const both = st.cones.length > 1;
    st.cones.forEach((k, i) => put(S[coneName(k, st.wet, st.snow)], 11, CONES_W / 2 + (both && i ? 22 : -22), `data-cone="${k}"`));
  }
  box.el.innerHTML = html;
}
const decorFor = (run, id, what, w, el, state) => run.decorate({
  id, zone: "top-left", w, h: 76, inset: what === "home" ? 6 : 10, sink: 2,
  data: { what, el, ...state }, pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
  draw: drawQuiet, keep: () => cell(run.ctx()) !== 3,
  grow: (box) => fadeIn(box, 500), leave: fadeOut,
});
function quietStage(run, state) {
  const st = run.sz || (run.sz = {});
  if (!st.home || st.home.dead || !st.cones || st.cones.dead) {
    const q = quietOf(blankFirst(upperCards(DECOR.forPass(run.owner), 170, 0.9), { w: HOME_W, up: 72 }));
    if (!q) return null;
    st.home = decorFor(run, "sz-home", "home", HOME_W, q.home.el, state);
    st.cones = decorFor(run, "sz-cones", "cones", CONES_W, q.cones.el, state);
  } else {
    for (const d of [st.home, st.cones]) { Object.assign(d.data, state); DECOR.redraw(d); }
  }
  return st;
}
const setQuiet = (X, o) => { if (X.d && !X.d.dead) { Object.assign(X.d.data, o); DECOR.redraw(X.d); } else if (X.redrawBottom) { Object.assign(X.state, o); X.redrawBottom(); } };
const rackStick = (X, i, pz) => { const s = X.d ? [...X.d.data.sticks] : [...X.state.sticks]; s[i] = pz; setQuiet(X, { sticks: s }); };
// Without a card that fits: the door, the sticks and the cones along the bottom.
function bottomScene(X, y, x0) {
  const { C, S } = X, placed = new Map();
  const put = (key, sp, f, cx) => {
    let a = placed.get(key);
    if (!a) { a = C.actor(S[sp], "prop"); C.place(a, cx, y, 1); fade(X, a.el, 0, 1, 500); placed.set(key, a); a.el.dataset.key = key; }
    C.pose(a, f, 1);
  };
  X.redrawBottom = () => {
    const st = X.state;
    put("door", "door", st.dark ? 1 : 0, x0 + DOOR_W / 2);
    st.sticks.forEach((s, i) => {
      const a = placed.get("stick" + i);
      if (s) put("stick" + i, stickSheet(i, st.wind), PROP_PZ.indexOf(s), x0 + RACK(i));
      else if (a) { a.el.remove(); placed.delete("stick" + i); }
    });
    st.cones.forEach((k, i) => put("cone" + k, coneName(k, st.wet, st.snow), 11, innerWidth - 80 + (st.cones.length > 1 && i ? 44 : 0)));
  };
  X.redrawBottom();
  return () => Promise.all([...placed.values()].map((a) => fade(X, a.el, 1, 0, 500)));
}
async function windingAlone(X) {
  const { C, y, x0 } = X, a = adultFigure(X, "grown");
  const at = x0 + RACK(3) + 16; // the stick in his hand stands in the fourth place
  await routeStepIn(X, a, at, -1, 400, y, 5);
  await $(C.wait(400));
  C.pose(a, 4, -1);
  rackStick(X, 3, null);
  await $(C.wait(400));
  C.pose(a, 2, -1);
  await $(C.walk(a, X.leg, x0 + WORK + 4, 30));
  for (let i = 0; i < 12; i++) { C.pose(a, i % 2, -1); await $(C.wait(420)); }
  C.pose(a, 4, -1);
  await $(C.wait(400));
  await $(C.walk(a, X.leg, at, 30));
  C.pose(a, 4, -1);
  await $(C.wait(400));
  rackStick(X, 3, "none");
  C.pose(a, 5, -1);
  await $(C.wait(900));
  await $(fade(X, a.el, 1, 0, 600));
}
async function winding(X) {
  const { C, S, y, x0 } = X, seat = x0 + DOOR_W / 2 + 4, a = kidFigure(X, 0, 1);
  await routeStepIn(X, a, seat, 1, 400, y, 6);
  const turns = async (n) => { for (let i = 0; i < n; i++) { C.pose(a, 6 + (i % 2), 1); await $(C.wait(450)); } };
  await turns(8);
  // the roll gets away
  const from = seat + 16, far = Math.min(X.right - 8, from + 96);
  const tail = C.actor(S.paper, "paper"), roll = C.actor(S.roll, "roll");
  C.place(tail, from + tail.w / 2, y, 1);
  tail.el.sq.style.transformOrigin = "0 100%";
  const k = (far - from) / tail.w;
  tail.el.sq.style.transform = "scaleX(0)";
  C.place(roll, from, y, 1);
  C.cycle(roll, 0, 2, 240, 1);
  X.run.fx(tail.el.sq, [{ transform: "scaleX(0)" }, { transform: `scaleX(${k})` }], { duration: 1400, fill: "forwards", easing: "ease-out" });
  await $(C.move(roll.el, [C.at(roll, from, y), C.at(roll, far, y)], 1400, "ease-out"));
  roll.x = far;
  C.pose(roll, 0, 1);
  await $(C.wait(700));
  // the stick is stood against the door: turned up about its left end
  const lap = C.actor(S.lap, "stick"), px1 = lap.w / CW, by = [seat - 14 * px1 / 2, y + 5 * px1];
  C.place(lap, seat, y, 1);
  C.pose(a, 10, 1);
  front(a);
  lap.el.sq.style.transformOrigin = `${6.5 * px1}px ${24 * px1}px`;
  const lean = (up, from, to) => {
    X.run.fx(lap.el.sq, [{ transform: `rotate(${up ? 0 : -82}deg)` }, { transform: `rotate(${up ? -82 : 0}deg)` }], { duration: 400, fill: "forwards" });
    return C.move(lap.el, [C.at(lap, ...from), C.at(lap, ...to)], 400);
  };
  await $(lean(true, [seat, y], by));
  C.cycle(a, 11, 2, 420, 1);
  a.x = seat;
  await $(C.move(a.el, [C.at(a, seat, y), C.at(a, far - 20, y)], ((far - 20 - seat) / 45) * 1000));
  a.x = far - 20;
  C.pose(a, 13, 1);
  await $(C.wait(500));
  await $(C.move(roll.el, [C.at(roll, far, y), C.at(roll, far - 30, y - 8)], 300));
  C.pose(a, 10, -1);
  await $(C.wait(300));
  C.cycle(a, 11, 2, 420, -1);
  const back = ((far - 20 - seat) / 45) * 1000;
  X.run.fx(tail.el.sq, [{ transform: `scaleX(${k})` }, { transform: "scaleX(0)" }], { duration: back, fill: "forwards" });
  await all(X, [C.move(a.el, [C.at(a, far - 20, y), C.at(a, seat, y)], back), C.move(roll.el, [C.at(roll, far - 30, y - 8), C.at(roll, seat - 10, y - 8)], back)]);
  a.x = seat;
  await $(fade(X, roll.el, 1, 0, 200));
  await $(lean(false, by, [seat, y]));
  lap.el.remove();
  await turns(4);
  await $(fade(X, a.el, 1, 0, 500));
}
async function topping(X) {
  const { C, S, y, x0 } = X;
  const kids = [0, 2].map((i, j) => {
    const a = kidFigure(X, i, -1), at = x0 + 100 + j * 48;
    return { a, i, at, dy: KIDS[i].small ? 1 : 0, pl: C.actor(S.plate, "plate") };
  });
  await all(X, kids.map((k) => { C.place(k.pl, k.at - 18, y + 2, 1); fade(X, k.pl.el, 0, 1, 300); front(k.a); return routeStepIn(X, k.a, k.at, -1, 400, y, 4); }));
  await $(C.wait(500));
  await all(X, kids.map(async (k, j) => {
    const { a, dy } = k;
    if (!(await C.wait(j * 700))) return false;
    C.pose(a, 8, -1);
    k.pl.el.style.opacity = "1";
    await $(C.wait(500));
    const held = C.wear(a, S[`held${dy}`], "held");
    const grip = C.wear(a, S[`grip${k.i}`], "grip");
    C.pose(k.pl, 1, 1);
    await $(C.wait(800));
    C.pose(a, 18, -1);
    await $(C.wait(700));
    C.pose(a, 9, -1);
    a.el.dataset.push = "1";
    await $(C.wait(900));
    takeOff(held);
    k.tip = C.wear(a, S[`tip${dy}`], "tip");
    if (grip) grip.parentNode.appendChild(grip); // the hand stays on top
    await $(C.wait(500));
    takeOff(grip);
    delete a.el.dataset.push;
    C.pose(a, 4, -1);
    return true;
  }));
  await $(C.wait(800));
  await all(X, kids.map((k) => fade(X, k.pl.el, 1, 0, 400)));
  // six steps of a march
  await all(X, kids.map((k) => C.walk(k.a, X.leg, k.at - 30, 24)));
  kids.forEach((k) => C.pose(k.a, 4, -1));
  const k = kids[1];
  takeOff(k.tip);
  k.tip = C.wear(k.a, S[`slid${k.dy}`], "slid");
  await $(C.wait(900));
  C.pose(k.a, 17, -1);
  await $(C.wait(600));
  takeOff(k.tip);
  k.tip = C.wear(k.a, S[`tip${k.dy}`], "tip");
  await $(C.wait(600));
  C.pose(k.a, 4, -1);
  await $(C.wait(1200));
  await all(X, kids.map((o) => fade(X, o.a.el, 1, 0, 500)));
}
async function comingHome(X) {
  const { C, S, y, x0 } = X, a = kidFigure(X, 0, -1);
  const slot = x0 + RACK(0), at = slot + 9, start = Math.min(X.right - 14, at + 90);
  C.place(a, start, y, -1);
  C.wear(a, S[`tipHalf${KIDS[0].small ? 1 : 0}`], "tip");
  a.el.style.opacity = "0";
  fadeAt(X, a, 0, 500, 0, 1);
  await $(C.walk(a, X.leg, at, 36));
  C.pose(a, 4, -1);
  await $(C.wait(500));
  // the stick goes to the wall, on the child's left side
  C.pose(a, 10, 1);
  C.place(a, slot + 9, y, 1);
  takeOff(a.el.querySelector('[data-look="tip"]'));
  rackStick(X, 0, "half");
  await $(C.wait(1200));
  C.pose(a, 10, -1);
  C.place(a, slot + 17, y, -1);
  await $(C.wait(800));
  // a piece broken off and eaten
  C.pose(a, 15, -1);
  a.el.dataset.reach = "1";
  await $(C.wait(900));
  rackStick(X, 0, "less");
  C.pose(a, 14, -1);
  a.el.dataset.bite = "1";
  await $(C.wait(2600));
  C.pose(a, 10, -1);
  await $(C.wait(500));
  const door = x0 + DOOR_W / 2;
  C.cycle(a, 11, 2, 420, -1);
  await $(C.move(a.el, [C.at(a, a.x, y), C.at(a, door, y)], ((a.x - door) / 36) * 1000));
  a.x = door;
  await $(fade(X, a.el, 1, 0, 600));
}
async function doorstep(X) {
  const { C, y, x0 } = X, a = kidFigure(X, 0, 1);
  await routeStepIn(X, a, x0 + DOOR_W / 2 + 4, 1, 400, y, 10);
  await $(C.wait(900));
  C.pose(a, 14, 1);
  await $(C.wait(1800));
  a.el.dataset.wave = "1";
  for (let i = 0; i < 10; i++) { C.pose(a, 15 + (i % 2), 1); await $(C.wait(350)); }
  C.pose(a, 10, 1);
  await $(C.wait(900));
  await $(fade(X, a.el, 1, 0, 700));
}
// What stands by the door and on the other card when a quiet scene begins.
function quietState(scene, P) {
  const sticks = { "winding-alone": ["none", "none", "none", "none"], winding: [], topping: [], home: [], doorstep: ["none", "none", "none", "none"] }[scene];
  return {
    sticks: [...sticks], cones: scene === "home" || scene === "doorstep" ? ["fir"] : ["straw", "fir"],
    dark: scene === "topping", wet: P.wet, snow: P.snow, wind: P.wind,
  };
}
const QUIET = { "winding-alone": windingAlone, winding, topping, home: comingHome, doorstep };

async function sommertagszug(run, ctx) {
  const D = diaryOf(run, "szDate"), P = plan(ctx, D.st);
  if (!(await run.settle(1200))) return;
  const S = sprites(), look = LOOKS.of(ctx);
  if (P.scene === "parade") {
    const stage = stageOf(DECOR.forPass(run.owner), leastCovered);
    const c = stage && stage.card;
    const legs = c ? [{ c, x0: stage.l, x1: stage.r, y: c.top }] : null;
    return castPass(run, { legs, stand: 4 }, (C) => parade({ run, ctx, P, S, C, D, look }, stage));
  }
  const state = quietState(P.scene, P);
  const q = quietStage(run, state);
  let box = null;
  for (let i = 0; q && !box && i < 10; i++) { box = firstBox(q.home); if (!box && !(await run.sleep(100))) return; }
  const card = box && box.card;
  const y = card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2;
  const x0 = box ? box.x : 8;
  const right = card ? card.r : innerWidth;
  const leg = { c: card || null, x0, x1: right, y };
  return castPass(run, { legs: card ? [leg] : null, speed: 36, cycle: 480 }, async (C) => {
    const X = { run, ctx, P, S, C, D, look, y, x0, right, leg, d: card ? q.home : null, state, speed: 36 * P.pace };
    const clear = card ? null : bottomScene(X, y, x0);
    if (!(await C.wait(300))) return false;
    await QUIET[P.scene](X);
    if (clear) await clear();
    return true;
  });
}

defineSeason({
  id: "sommertagszug-de",
  name: "Sommertagszug",
  since: "0.3.3",
  version: 2,
  aka: ["Sommertag", "Stabaus"],
  cultures: ["germany"],
  date: DATE.westernEaster(-21),
  region: ["Baden-Württemberg", "Rhineland-Palatinate", "Hesse"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: sommertagszug,
  art: SHEETS,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "afternoon" },
    actor: { name: "the drummer", select: '[data-sf-actor="drummer"]' },
  },
  internals: { SHEETS, SZ_PAL, SCENES, KIDS, plan, bumpsFor, column, stageOf, speedFor, quietOf, quietState, sprites, childFrame, adultFrame, coneFrame },
});

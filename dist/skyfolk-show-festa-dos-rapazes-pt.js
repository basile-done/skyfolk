// Skyfolk 0.3.6, show file "festa-dos-rapazes-pt": built from src/seasons/festa-dos-rapazes-pt.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "festa-dos-rapazes-pt";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, CAPS, DATE, DECOR, LOOKS, PAL, actorAt, blankFirst, breath, byTop, cardLeg, castPass, defineSeason, diaryOf, edgeLeg, evening, fadeIn, fadeOut, firstBox, follow, fr, frameEl, frameHtml, grid, hl, imgHtml, lazyArt, line, nod, onCardEl, out, puff, px, rise, setDecor, shown, smallHours, snowTop, stamp, steadyGlowHtml, windOf } = K;
{ // the show's own code
// festa-dos-rapazes-pt: Festa dos Rapazes, 25 December (masked lads in shaggy suits of rags leap along the cards with cowbells flying, act the loas in the square, go from door to door behind a piper for gifts on a branched pole, stand by a fire and share the supper)
//
// The feast of the unmarried young men of Varge and villages near Bragança.
// The masks' look is not described by any source: a plain brown wooden mask
// with eye and mouth holes and a straight nose, never a devil. The colours, the
// order of the day, the night scene with the masks and everything the weather
// changes apart from the cold are the show's own. No umbrellas. Nobody is
// chased, nobody drinks, the mass is not shown and what the loas say is not told.

// ---- art: the caretos
const FR_W = 30, FR_H = 30;
const FR_BASE = {
  ...PAL, W: "#8a5a32", q: "#c08f5c", z: "#3a2a1c", m: "#8d929b", N: "#cdd2d9", M: "#565b64", y: "#f2b61f",
};
// C the main rag colour, D its shade, L the odd scraps of other cloth
const FR_RAGS = [
  { C: "#b9493b", D: "#86342b", L: "#e2c79c" }, // red
  { C: "#56904a", D: "#3a6633", L: "#d8d49a" }, // green
  { C: "#cb9230", D: "#94691f", L: "#ead9ab" }, // ochre
];
const frWetPal = (p) => ({ C: frShade(p.C, 0.68), D: frShade(p.D, 0.68), L: frShade(p.L, 0.68) });
function frShade(hex, k) {
  return "#" + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
}
const frRag = (x, y, wet) => {
  const k = wet ? (x * 3 + (y >> 2)) % 6 : (x * 3 + y * 5 + ((x * y) % 3)) % 8;
  return k === 0 ? "L" : k === 2 || k === 5 ? "D" : "C";
};
// the mask's own pixels, 6 x 8: the same on a face, in a hand and at a belt
const FR_MASK = [
  ".WWWW.",
  "WWWWWW",
  "WkqqkW",
  "WWqqWW",
  "WWqqWW",
  "WWWWWW",
  "WWkkWW",
  ".WWWW.",
];
const FR_SIDE = [
  ".WWW..",
  "WWWW..",
  "WWkW..",
  "WWWqq.",
  "WWWqqq",
  "WWWW..",
  "WWkk..",
  ".WW...",
];
const frPatch = (g, x0, x1, y, wet) => { for (let x = x0; x <= x1; x++) px(g, x, y, frRag(x, y, wet)); };
// rows drawn into a grid, in place (stamp() gives a copy)
const frStamp = (g, rows, dx, dy) => { rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x + dx, y + dy, ch); })); return g; };
// The head, its hood of rags round it: top row hy. kind: mask, bare, brow (the mask pushed up), turned, front, back, sky.
function frHead(g, o, hy, dx = 0) {
  const wet = o.cloth === "wet", x = 8 + dx;
  [[2, 8], [1, 9], [0, 10], [0, 10], [0, 10], [0, 10], [0, 10], [0, 10], [1, 9], [1, 9]].forEach(([a, b], i) => frPatch(g, x + a, x + b, hy + i, wet));
  if (!wet) { for (const [a, b] of [[2, -1], [5, -1], [8, -1], [-1, 3], [11, 4], [-1, 6], [11, 7]]) px(g, x + a, hy + b, frRag(x + a, hy + b)); }
  if (o.kind === "back") return;
  if (o.kind === "side") { frStamp(g, FR_SIDE, x + 6, hy + 1); return; } // in profile, the nose out past the hood
  if (o.kind === "up") { // the face tipped back to the sky, the chin under it
    FR_MASK.slice(0, 7).forEach((r, i) => frStamp(g, [r], x + 2 + (i >> 2), hy - 1 + i));
    hl(g, x + 4, x + 7, hy + 6, "s"); hl(g, x + 5, x + 7, hy + 7, "s");
  } else if (o.kind === "mask" || o.kind === "front") frStamp(g, FR_MASK, x + (o.kind === "front" ? 2 : 3), hy + 1);
  else if (o.kind === "turned") { for (let y = 3; y <= 7; y++) hl(g, x + 2, x + 4, hy + y, y < 5 ? "a" : "s"); hl(g, x + 2, x + 7, hy + 2, "a"); px(g, x + 3, hy + 5, "k"); }
  else {
    const up = o.kind === "sky" ? -1 : 0;
    for (let y = 2; y <= 8; y++) hl(g, x + 3, x + 8, hy + y + up, y < 4 ? "a" : "s");
    px(g, x + 3, hy + 4 + up, "a");
    px(g, x + 5, hy + 5 + up, "k"); px(g, x + 7, hy + 5 + up, "k"); hl(g, x + 5, x + 6, hy + 7 + up, "d");
    if (o.kind === "sky") { px(g, x + 6, hy + 2, "s"); }
    if (o.kind === "brow") frStamp(g, FR_MASK.slice(0, 5), x + 3, hy - 1);
  }
}
// The suit from the shoulders (row ty) down over the hips, shifted by dx.
function frSuit(g, o, ty, dx0, len = 10, bend = 0) {
  const wet = o.cloth === "wet";
  for (let i = 0; i < len; i++) {
    const dx = dx0 + Math.max(0, bend - (i >> 1)); // bent under a load: the shoulders forward
    const y = ty + i, a = 8 + dx - (i > 6 ? 1 : 0), b = 18 + dx + (i > 6 ? 1 : 0);
    frPatch(g, a, b, y, wet);
    if (i % 2) { px(g, a - 1, y, frRag(a - 1, y, wet)); if (!wet) px(g, b + 1, y, frRag(b + 1, y, wet)); }
    if (wet && i % 3 === 0) { px(g, a - 1, y + 1, "D"); px(g, b + 1, y + 1, "D"); }
    // the wind: every rag streams the same way
    if (o.cloth === "windF" && i % 2 === 0) hl(g, b + 1, b + 3 + (i % 4 ? 0 : 2), y, i % 4 ? "C" : "L");
    if (o.cloth === "windB" && i % 2 === 0) hl(g, a - 3 - (i % 4 ? 0 : 2), a - 1, y, i % 4 ? "C" : "L");
  }
  if (wet) for (const x of [8, 11, 14, 17]) px(g, x + dx0, ty + len, "D");
}
const frBell = (g, x, y) => { px(g, x + 1, y, "z"); hl(g, x, x + 2, y + 1, "m"); px(g, x + 1, y + 1, "N"); hl(g, x, x + 2, y + 2, "M"); };
// The belt and its four bells: swung by s, or flying out on their straps.
function frBelt(g, by, dx, s, fly) {
  hl(g, 8 + dx, 18 + dx, by, "z");
  if (fly) {
    for (const [x, y, fx] of [[1, -5, 9], [4, 2, 10], [20, 2, 16], [24, -5, 17]]) {
      line(g, fx + dx, by, x + 1 + dx, by + y, "z");
      frBell(g, x + dx, by + y);
    }
  } else [7, 11, 15, 19].forEach((x, i) => frBell(g, x + dx + (i % 2 ? -s : s), by + 1));
}
const frMarks = (g, list) => { for (const [x, y, d] of list) { px(g, x, y, "y"); px(g, x + d, y + 1, "y"); px(g, x + d, y + 2, "y"); px(g, x, y + 3, "y"); } };
function frArm(g, sx, sy, hx, hy) {
  line(g, sx, sy, hx, hy, "C"); line(g, sx, sy + 1, hx, hy + 1, "D");
  hl(g, hx, hx + 1, hy, "s"); hl(g, hx, hx + 1, hy + 1, "s");
}
function frLegs(g, top, a, b, dx) {
  [[10, a], [14, b]].forEach(([x, d]) => {
    const n = FR_H - top;
    for (let i = 0; i < n; i++) {
      const xx = x + dx + Math.round((d * i) / Math.max(1, n - 1));
      if (i >= n - 1) hl(g, xx, xx + 3, top + i, "k"); else hl(g, xx, xx + 2, top + i, i % 2 ? "D" : "z");
    }
  });
}
// On the points of the toes: the heels up, one knee lifted in turn.
function frTip(g, top, up) {
  [10, 15].forEach((x, i) => {
    const end = FR_H - (i === up ? 4 : 1);
    for (let y = top; y < end - 2; y++) hl(g, x, x + 1, y, y % 2 ? "D" : "z");
    px(g, x, end - 2, "k"); hl(g, x, x + 1, end - 1, "D"); hl(g, x + 1, x + 2, end - 1, "k"); hl(g, x + 2, x + 3, end, "k");
  });
}
// One frame of a careto, facing right. p: the pose's number.
function frCareto(p, o) {
  const g = grid(FR_W, FR_H), kind = o.head;
  const walk = [[-2, 2], [0, 0], [2, -2], [0, 0]];
  const sit = p === 22 || p === 23 || p >= 36;
  const heavy = p === 13 || p === 14, low = p === 5 ? 2 : sit ? 0 : p === 16 || p === 17 ? -1 : heavy ? 3 : 0;
  const hy = 4 + low, ty = 13 + low, by = 20 + (sit ? 1 : p === 5 ? 1 : p === 13 || p === 14 ? 1 : 0);
  const dx = p === 7 ? -2 : p === 8 ? 2 : p === 13 || p === 14 ? 0 : 0;
  // legs
  if (sit) { hl(g, 9, 19, 24, "z"); hl(g, 9, 19, 25, "D"); for (const x of [9, 17]) { for (let y = 26; y < FR_H; y++) hl(g, x, x + 2, y, y === FR_H - 1 ? "k" : "D"); } }
  else if (p === 4) { line(g, 11, 23, 5, 27, "D"); line(g, 12, 23, 6, 27, "z"); line(g, 15, 23, 21, 25, "D"); line(g, 15, 24, 21, 26, "z"); hl(g, 3, 5, 27, "k"); hl(g, 21, 23, 25, "k"); }
  else if (p === 9 || p === 29) { line(g, 11, 23, 9, 27, "D"); line(g, 12, 23, 10, 27, "z"); line(g, 15, 23, 17, 27, "D"); line(g, 16, 23, 18, 27, "z"); hl(g, 8, 10, 28, "k"); hl(g, 17, 19, 28, "k"); }
  else {
    let a = 0, b = 0;
    if (p < 4) [a, b] = walk[p];
    else if (p >= 24 && p <= 27) [a, b] = walk[p - 24];
    else if (p === 5 || p === 13) [a, b] = [-3, 3];
    else if (p === 14) [a, b] = [-1, 1];
    if (p === 16 || p === 17) frTip(g, 22, p - 16);
    else frLegs(g, 23, a, b, p === 7 || p === 8 ? Math.trunc(dx / 2) : 0);
  }
  // the far arm goes behind the suit
  frSuit(g, o, ty, dx, sit ? 11 : heavy ? 8 : 10, heavy ? 4 : 0);
  const front = p === 11 || p === 12, sx = 9 + dx, tx = 17 + dx, ay = ty + 1;
  const bellsOut = p === 4 || p === 9 || p === 29;
  const bellS = p === 0 || p === 24 ? 1 : p === 2 || p === 26 ? -1 : p === 7 ? 2 : p === 8 ? -2 : 0;
  if (p !== 16 && p !== 17) frBelt(g, by, dx, bellS, bellsOut);
  else frBelt(g, by, dx, 0, false);
  const head = p === 11 ? (kind === "mask" ? "front" : kind) : p === 12 ? "back" : p === 18 || p === 35 ? "turned" : p === 15 ? (kind === "mask" ? "up" : "sky") : (p === 31 || p === 32) && kind === "mask" ? "side" : kind;
  frHead(g, { ...o, kind: head }, hy + (p === 31 ? 2 : 0) - (p === 15 ? 1 : 0), (heavy ? 6 : dx) - (p === 15 ? 1 : 0));
  if (p === 4) { frArm(g, sx, ay, 3, ay - 3); frArm(g, tx, ay, 23, ay - 5); }
  else if (p === 9) { frArm(g, sx, ay, 4, ay - 9); frArm(g, tx, ay, 21, ay - 9); }
  else if (p === 7 || p === 8) { frArm(g, sx, ay, sx - 4, ay + 4); frArm(g, tx, ay, tx + 3, ay + 4); }
  else if (p === 10) { frArm(g, sx, ay, sx - 2, ay + 7); frArm(g, tx, ay, 24, ay); }
  else if (heavy) { frArm(g, sx + 4, ay, 6, ay - 4); frArm(g, tx + 3, ay + 1, 10, ay - 6); } // both behind his shoulder, bent under a weight nobody sees
  else if (p === 15) { frArm(g, sx, ay, sx - 2, ay + 7); frArm(g, tx, ay, 22, hy); } // a hand over the eyes
  else if (p === 16 || p === 17) { frArm(g, sx, ay, 9, by + 1); frArm(g, tx, ay, 16, by + 1); } // both hands hold the bells still
  else if (p === 20 || p === 21) { frArm(g, sx, ay, sx - 2, ay + 7); frArm(g, tx, ay, p === 20 ? 22 : 24, ay - (p === 20 ? 4 : 6)); }
  else if (p === 19) { frArm(g, sx, ay, sx - 1, ay + 6); frArm(g, tx, ay, 20, ay + 3); } // the mask hanging from the hand
  else if (p === 33 || p === 35) { frArm(g, sx, ay, 8, ay + 4); frArm(g, tx, ay, 18, ay + 4); } // in both hands at the chest
  else if (p === 34) { frArm(g, sx, ay, 8, ay - 1); frArm(g, tx, ay, 18, ay - 1); } // and up to the face
  else if (p === 36) { frArm(g, sx, ay, 14, 17); frArm(g, tx, ay, 25, 17); } // at the table: the hands above the board
  else if (p === 37) { frArm(g, sx, ay, 12, 17); frArm(g, tx, ay, 27, 17); }
  else if (p === 38) { frArm(g, sx, ay, 14, 17); frArm(g, tx, ay, 28, 17); }
  else if (p === 39) { frArm(g, sx, ay, 15, 17); frArm(g, tx, ay, 21, 17); }
  else if (p === 23) { frArm(g, sx, ay, 17, ay + 3); frArm(g, tx, ay, 21, ay + 3); }
  else if (p === 22) { frArm(g, sx, ay, sx - 1, ay + 5); frArm(g, tx, ay, tx, ay + 5); }
  else if (p >= 24 && p <= 29) { frArm(g, sx, ay, 27, ay + 5); frArm(g, tx, ay, 27, ay); } // both hands on the pole
  else if (p === 30) { frArm(g, sx, ay, 3, ay + 1); frArm(g, tx, ay, 22, ay + 1); }
  else if (front) { frArm(g, sx, ay, sx - 3, ay + 6); frArm(g, tx, ay, tx + 2, ay + 6); }
  else { const s = p === 0 ? 2 : p === 2 ? -2 : 0; frArm(g, sx, ay, sx - 2 + s, ay + 7); frArm(g, tx, ay, tx + 1 - s, ay + 7); }
  // the sound of the bells
  if (p === 4 || p === 9 || p === 29) frMarks(g, [[1, 23, -1], [27, 23, 1]]);
  if (p === 7) frMarks(g, [[25, 19, 1], [27, 17, 1]]);
  if (p === 8) frMarks(g, [[4, 19, -1], [2, 17, -1]]);
  // the mask at the belt: it hangs at supper
  if (o.belt && sit) { line(g, 18, by, 18, by + 1, "z"); frStamp(g, FR_MASK, 15, by + 1); } // at one hip
  return out(g);
}
const FR_POSES = 40;
const frSheet = (o) => Array.from({ length: FR_POSES }, (_, p) => frCareto(p, o));
const FR_SHEETS = {
  mask: { dry: frSheet({ head: "mask" }), wet: frSheet({ head: "mask", cloth: "wet" }), windF: frSheet({ head: "mask", cloth: "windF" }), windB: frSheet({ head: "mask", cloth: "windB" }) },
  bare: { dry: frSheet({ head: "bare", belt: true }), wet: frSheet({ head: "bare", cloth: "wet", belt: true }) },
  brow: { dry: frSheet({ head: "brow" }), windF: frSheet({ head: "brow", cloth: "windF" }), windB: frSheet({ head: "brow", cloth: "windB" }) },
};

// ---- art: the piper and the village
const FP_W = 20, FP_H = 28;
const FP_PAL = {
  ...PAL, J: "#6d4a2c", K: "#4a3019", T: "#3a3b45", P: "#55463a", h: "#8a8f98", A: "#e9e4d6", S: "#7b4f8a", R: "#41639a", r: "#2f4a76",
  V: "#8b3f4a", v: "#cfe0ee", G: "#4c6b58", B: "#2b2624", c: "#8a6a45", X: "#eeeae0", Y: "#d8cdb4", z: "#4a331f",
};
// who: woman, old (the old woman), man, elder (the old man), child, piper. dress: coat, rain, shirt.
const FP_WHO = {
  woman: { coat: "S", hair: "a", skirt: true }, old: { coat: "V", hair: "h", skirt: true, apron: true, shawl: "G" },
  man: { coat: "T", hair: "a", cap: "B" }, elder: { coat: "P", hair: "w", cap: "B" },
  child: { coat: "R", hair: "b", small: true, cap: "V" }, piper: { coat: "J", hair: "k", cap: "K", pipes: true },
};
function fpFrame(p, who, dress) {
  const o = FP_WHO[who], g = grid(FP_W, FP_H);
  const off = o.small ? 6 : 0;
  const coat = dress === "shirt" && !o.pipes ? "X" : dress === "rain" ? (o.pipes ? "r" : "R") : o.coat;
  const back = p === 13, front = p === 12, laugh = p === 8;
  const hy = 6 + off + (p === 14 ? 1 : 0) - (laugh ? 0 : 0);
  const ty = 13 + off, hem = o.skirt ? 24 : o.small ? 23 : 21;
  // legs
  const step = p === 0 || p === 16 ? [-2, 2] : p === 2 || p === 17 ? [2, -2] : [0, 0];
  if (p === 15) { hl(g, 7, 15, 22, o.skirt ? coat : "B"); for (let y = 23; y < FP_H; y++) hl(g, 13, 14, y, y === FP_H - 1 ? "k" : "B"); }
  else [[7, step[0]], [11, step[1]]].forEach(([x, d]) => {
    for (let y = o.small ? 23 : 21; y < FP_H; y++) {
      const xx = x + Math.round((d * (y - 21)) / 6);
      if (y === FP_H - 1) hl(g, xx, xx + 2, y, "k"); else hl(g, xx, xx + 1, y, o.skirt ? (dress === "shirt" ? "s" : y >= FP_H - 3 ? "k" : "T") : "B"); // stockings and boots in winter
    }
  });
  // the body
  for (let y = ty; y <= (p === 15 ? 21 : hem); y++) {
    const w = o.skirt && y > ty + 6 ? 1 : 0;
    hl(g, 6 - w + (o.small ? 1 : 0), 13 + w - (o.small ? 1 : 0), y, o.skirt && y > ty + 6 ? (dress === "rain" ? "R" : o.coat) : coat);
  }
  if (o.apron) for (let y = ty + 5; y <= (p === 15 ? 21 : hem - 1); y++) hl(g, 9, 12, y, "A");
  if (o.skirt && !o.apron && dress === "coat") { hl(g, 7, 12, ty, "Y"); px(g, 9, ty + 1, "Y"); px(g, 10, ty + 1, "Y"); for (let y = ty + 3; y < hem; y += 3) px(g, 10, y, "Y"); } // a collar and buttons
  if (o.shawl && dress !== "rain") { hl(g, 5, 14, ty, o.shawl); hl(g, 5, 14, ty + 1, o.shawl); hl(g, 7, 12, ty + 2, o.shawl); hl(g, 9, 10, ty + 3, o.shawl); }
  if (dress === "rain" && o.pipes) for (let i = 0; i < 8; i++) hl(g, 5 - (i >> 2), 14 + (i >> 2), ty + i, "r"); // the cape
  if (dress === "shirt" && !o.pipes && !o.skirt) hl(g, 7, 12, ty + 8, "c");
  if (dress === "rain" || (dress === "coat" && !o.pipes && !o.skirt)) for (let y = ty + 1; y < hem; y += 3) px(g, 10, y, "k");
  // the head
  const hx = laugh ? -1 : 0;
  for (let y = 0; y <= 6; y++) hl(g, 7 + hx, 12 + hx, hy + y, y === 0 ? o.hair : "s");
  if (!back) {
    const ey = hy + (laugh ? 2 : 3);
    if (front) { px(g, 8, ey, "k"); px(g, 11, ey, "k"); hl(g, 9, 10, ey + 2, "d"); }
    else { px(g, 9 + hx, ey, "k"); px(g, 12 + hx, ey, "k"); if (laugh) { hl(g, 9, 11, ey + 2, "k"); hl(g, 9, 11, ey + 3, "d"); } else hl(g, 10, 11, ey + 2, "d"); }
    for (let y = 1; y <= 4; y++) px(g, 7 + hx, hy + y, o.hair);
    hl(g, 7 + hx, 12 + hx, hy + 1, o.hair);
  } else for (let y = 1; y <= 5; y++) hl(g, 7, 12, hy + y, o.hair);
  if (o.hair === "h" || o.hair === "w") for (let y = 1; y <= 3; y++) px(g, 6 + hx, hy + y, o.hair);
  if (o.skirt) { for (let y = 2; y <= 6; y++) px(g, 6 + hx, hy + y, o.hair); }
  if (o.cap) { hl(g, 7 + hx, 12 + hx, hy - 1, o.cap); hl(g, 7 + hx, 12 + hx, hy, o.cap); if (!back) hl(g, 12 + hx, 14 + hx, hy + 1, o.cap); }
  if (dress === "rain") {
    const c = o.pipes ? "r" : "R";
    hl(g, 6 + hx, 13 + hx, hy - 1, c); hl(g, 6 + hx, 13 + hx, hy, c);
    for (let y = 1; y <= 7; y++) { hl(g, 5 + hx, 6 + hx, hy + y, c); if (!back) px(g, 13 + hx, hy + y, c); }
    if (back) for (let y = 1; y <= 7; y++) hl(g, 6, 13, hy + y, c);
  }
  // arms and hands (never an umbrella: coats and hoods)
  const arm = (sx, x, y) => { line(g, sx, ty + 1, x, y, coat); line(g, sx, ty + 2, x, y + 1, coat); hl(g, x, x + 1, y, "s"); hl(g, x, x + 1, y + 1, "s"); };
  if (o.pipes) {
    // the bag under one arm, the long pipe over the shoulder, the chanter
    line(g, 7, ty + 2, 2, ty - 10, "c"); line(g, 8, ty + 2, 3, ty - 10, "c"); hl(g, 1, 4, ty - 11, "z");
    for (let y = 0; y < 6; y++) hl(g, 7 + (y === 0 || y === 5 ? 1 : 0), 14 - (y === 0 || y === 5 ? 1 : 0), ty + 1 + y, "B");
    line(g, 13, ty + 4, 16, ty + 12, "c"); hl(g, 15, 17, ty + 13, "z");
    line(g, 8, ty + 1, 8, ty + 4, coat); line(g, 8, ty + 4, 12, ty + 7, coat);
    hl(g, 13, 14, ty + 7, "s"); hl(g, 14, 15, ty + 9 + (p === 7 ? 1 : 0), "s");
    return out(g);
  }
  if (p === 7) { arm(8, 16, ty + 2); arm(12, 17, ty + 3); } // both hands stretched out
  else if (p === 16 || p === 17) { arm(7, 4, ty + 6); arm(12, 16, ty + 2); } // carrying something in one hand
  else if (p === 18) { arm(7, 4, ty + 6); arm(12, 16, ty - 7); } // up to a high twig
  else if (p === 19) { arm(7, 4, ty + 6); arm(12, 16, ty); }
  else if (p === 9) { arm(7, 11, ty + 2); arm(12, 15, ty + 2); }
  else if (p === 10) { arm(7, 12, ty + 2); arm(12, 13, ty + 2); }
  else if (p === 11) { arm(7, 4, ty + 7); arm(12, 16, ty - 5); }
  else if (laugh) { arm(7, 4, ty + 5); arm(12, 15, ty + 5); }
  else { const s = p === 0 ? 2 : p === 2 ? -2 : 0; arm(7, 4 + (o.small ? 1 : 0) + s, ty + (o.small ? 4 : 6)); arm(12, 14 - s, ty + (o.small ? 4 : 6)); }
  return out(g);
}
const fpSheet = (who, dress) => Array.from({ length: 20 }, (_, p) => fpFrame(p, who, dress));

// ---- art: things
const FX_PAL = {
  ...PAL, q: "#c49a62", z: "#4a331f", E: "#e8742a", F: "#ffd27a", A: "#8c8580", U: "#7d766d", T: "#aaa398", Z: "#55606b", V: "#414a54",
  D: "#7b4d29", Q: "#5b371d", 1: "#f6c15a", 2: "#ffe29a", R: "#8d3a2c", O: "#d09a45", o: "#9d6b28", W: "#8a5a32", c: "#dfe7ee", i: "#e4edf7", j: "#8d9fb5",
};
const SAUSAGE = [".z..", ".RR.", "RRR.", "RR..", "RR..", "RRR.", ".RRR", "..R."];
const LOAF = ["..OOOO..", ".OOqqOO.", "OOOOOOOO", "OOOOOOOO", "oOOOOOOo", ".oooooo."];
const NUTS = [".z..", ".DD.", ".DQ.", "DD..", "DQDD", "..DQ", ".DD.", ".DQ."];
const HALF = [".OOq", "OOqq", "OOOq", "oOOq", ".ooq"];
// The pole's places: four that are hung when a round begins (two in the
// morning), then the sausage and the loaf the householders bring.
const GIFTS = [SAUSAGE, LOAF, NUTS, SAUSAGE, SAUSAGE, LOAF];
const GIFT_NAMES = ["sausage", "loaf", "nuts", "sausage", "sausage", "loaf"];
// The pole: a stripped branch, five side twigs. Where each gift hangs (its top middle), on the pole's grid.
const POLE_W = 17, POLE_H = 42; // one and a half times a person
const POLE_TWIGS = [[-1, 6], [1, 10], [-1, 15], [1, 19], [-1, 24]];
const POLE_HANG = [[2, 5], [14, 7], [2, 14], [2, 23], [14, 16], [13, 24]];
function poleRows(lean = 0, snow = false) {
  const g = grid(POLE_W + 6, POLE_H);
  const sh = (y) => (lean ? Math.floor((POLE_H - y) / lean) : 0);
  for (let y = 0; y < POLE_H; y++) { px(g, 8 + sh(y), y, "q"); px(g, 9 + sh(y), y, "b"); }
  for (const [d, y] of POLE_TWIGS) {
    for (let i = 1; i <= 6; i++) px(g, (d < 0 ? 8 - i : 9 + i) + sh(y), y - (i >> 1), "q");
    if (snow) hl(g, (d < 0 ? 3 : 12), (d < 0 ? 5 : 14), y - 3, "n");
  }
  if (snow) hl(g, 8, 9, 0, "n");
  return out(g);
}
// A low stone house, its wooden door on the left; open: the warm room behind.
function houseRows(open, white) {
  const W = 34, H = 34, g = grid(W, H);
  for (let y = 0; y < 9; y++) hl(g, Math.max(0, 8 - y), Math.min(W - 1, 25 + y), y, y % 3 === 2 ? "V" : "Z");
  for (let y = 9; y < H; y++) hl(g, 1, W - 2, y, "T");
  for (let y = 9; y < H; y += 4) { hl(g, 1, W - 2, y, "U"); for (let x = 3 + ((y >> 2) % 2) * 3; x < W - 2; x += 7) for (let k = 1; k < 4; k++) px(g, x, y + k, "U"); }
  for (let y = 13; y < H; y++) hl(g, 4, 17, y, "U");
  for (let y = 15; y < H; y++) hl(g, 5, 16, y, open ? "1" : "D");
  if (open) { for (let y = 15; y < H; y++) hl(g, 14, 16, y, "D"); for (let y = 18; y < 28; y++) hl(g, 7, 11, y, "2"); }
  else { for (const x of [8, 11, 14]) for (let y = 16; y < H; y++) px(g, x, y, "Q"); px(g, 14, 25, "y"); px(g, 15, 25, "y"); }
  for (let y = 17; y <= 24; y++) hl(g, 22, 29, y, "1");
  hl(g, 21, 30, 16, "Q"); hl(g, 21, 30, 25, "Q"); for (let y = 16; y <= 25; y++) { px(g, 21, y, "Q"); px(g, 26, y, "Q"); px(g, 30, y, "Q"); }
  if (white) { for (let x = 0; x < W; x++) { const y = x < 8 ? 8 - x : x > 25 ? x - 25 : 0; px(g, x, y, "n"); px(g, x, y + 1, x % 3 ? "n" : "c"); } }
  return out(g);
}
// a piece of house wall with one lit window (the night scene)
function windowRows() {
  const g = grid(26, 32);
  for (let y = 0; y < 32; y++) hl(g, 0, 25, y, y % 5 === 0 ? "U" : "T");
  for (let y = 0; y < 32; y += 5) for (let x = 4 + ((y / 5) % 2) * 4; x < 26; x += 8) for (let k = 1; k < 5; k++) px(g, x, y + k, "U");
  for (let y = 7; y <= 21; y++) hl(g, 5, 20, y, y < 12 ? "2" : "1");
  hl(g, 4, 21, 6, "Q"); hl(g, 4, 21, 22, "Q"); hl(g, 4, 21, 14, "Q"); for (let y = 6; y <= 22; y++) { px(g, 4, y, "Q"); px(g, 12, y, "Q"); px(g, 13, y, "Q"); px(g, 21, y, "Q"); }
  return out(g);
}
// a log fire of steady embers, knee high
function fireRows(f) {
  const g = grid(18, 11);
  for (let i = 0; i < 9; i++) { px(g, 1 + i, 10 - (i >> 2), "D"); px(g, 16 - i, 10 - (i >> 2), "Q"); px(g, 1 + i, 9 - (i >> 2), "Q"); px(g, 16 - i, 9 - (i >> 2), "D"); }
  hl(g, 3, 14, 10, "A");
  hl(g, 5, 12, 7, "E"); hl(g, 6, 11, 6, "E"); hl(g, 7, 10, 7, "F"); px(g, 4, 8, "E"); px(g, 13, 8, "E");
  for (const [x, h] of f ? [[6, 3], [9, 5], [11, 2]] : [[7, 4], [9, 3], [11, 4]]) for (let i = 0; i < h; i++) { px(g, x, 5 - i, i < h - 2 ? "F" : "E"); if (i < 2) px(g, x + 1, 5 - i, "E"); }
  return out(g);
}
// the long table: a board on two trestle legs, open below so the belts and masks are seen
function tableRows() {
  const W = 90, g = grid(W, 13); // at the belts: the masks hang in sight under it
  hl(g, 0, W - 1, 2, "q"); hl(g, 0, W - 1, 3, "b");
  for (const x of [1, W - 4]) for (let y = 4; y < 13; y++) hl(g, x, x + 2, y, "a");
  for (const [x, t] of [[9, SAUSAGE.slice(2, 4)], [27, ["DD.DQ.DD", "DQDD.DQQ"]], [50, ["RRRRRRR.", ".RRRRRRR"]], [68, ["DQ.DD.DQ", "DDDQQ.DD"]], [80, LOAF.slice(3, 5)]]) frStamp(g, t, x, 0);
  return out(g);
}
function pillarRows() {
  const g = grid(10, 40);
  for (let y = 0; y < 40; y++) hl(g, 0, 9, y, y % 6 === 0 ? "U" : "T");
  for (let y = 0; y < 40; y += 6) for (let k = 1; k < 6; k++) px(g, (y / 6) % 2 ? 3 : 7, y + k, "U");
  return out(g);
}
const LAMP = [["..z..", ".zzz.", "z222z", "z212z", "z222z", ".zzz.", "..z..", ".zzz."]]; // it stands on the table
// the bench behind the table
function benchRows() {
  const W = 96, g = grid(W, 6);
  hl(g, 0, W - 1, 0, "q"); hl(g, 0, W - 1, 1, "a");
  for (const x of [2, 32, 62, W - 5]) for (let y = 2; y < 6; y++) hl(g, x, x + 2, y, "a");
  return out(g);
}
// one breath in the cold: white, with a blue grey edge to be seen on white
const VAPOUR = [[".jj...", "jiijj.", "jiiiij", ".jjjj."]];
const NOTE = [["..kk.", "..k.k", "..k..", ".kk..", "kkk..", ".k..."]];
const CLANK = [["y...y", ".y.y.", ".....", "yy.yy"]];
const DISC = [(() => { const g = grid(30, 18); for (let y = 0; y < 18; y++) for (let x = 0; x < 30; x++) { const d = ((x - 14.5) / 15) ** 2 + ((y - 9) / 9) ** 2; if (d <= 0.45 || (d <= 1 && (x + y) % 2)) px(g, x, y, d <= 0.25 ? "F" : "E"); } return out(g); })()];

const art = (frames, o) => ({ frames, pal: FX_PAL, ...o });
const FR_KINDS = ["red", "green", "ochre"];
const frName = (i, cloth = "dry", head = "mask") => `c-${FR_KINDS[i]}-${head}-${cloth}`;
const FP_NAMES = Object.keys(FP_WHO), FP_DRESS = ["coat", "rain", "shirt"];
const ART = {
  ...Object.fromEntries(FR_KINDS.flatMap((_, i) => Object.entries(FR_SHEETS).flatMap(([head, m]) => Object.entries(m).map(([cloth, frames]) =>
    [frName(i, cloth, head), { frames, pal: { ...FR_BASE, ...(cloth === "wet" ? frWetPal(FR_RAGS[i]) : FR_RAGS[i]) } }])))),
  ...Object.fromEntries(FP_NAMES.flatMap((w) => FP_DRESS.map((d) => [`p-${w}-${d}`, { frames: fpSheet(w, d), pal: FP_PAL }]))),
  caretoSnow: art(snowTop(FR_SHEETS.mask.dry, { rel: true, thick: 2 }), { ring: false }),
  hoodSnow: art(snowTop(fpSheet("old", "rain"), { rel: true }), { ring: false }),
  mask: { frames: [out(frStamp(grid(6, 8), FR_MASK, 0, 0))], pal: FR_BASE },
  maskOff: { frames: [FR_MASK], pal: FR_BASE },
  pole: art([poleRows()]), poleSnow: art([poleRows(0, true)]), poleLean: art([poleRows(6)]),
  sausage: art([SAUSAGE]), loaf: art([LOAF]), nuts: art([NUTS]), half: art([HALF]), flatLoaf: art([LOAF.slice(1)]),
  house: art([houseRows(false), houseRows(true)]), houseWhite: art([houseRows(false, true), houseRows(true, true)]),
  window: art([windowRows()]), fire: art([fireRows(0), fireRows(1)]), table: art([tableRows()]), pillar: art([pillarRows()]),
  lamp: art(LAMP), bench: art([benchRows()]), vapour: art(VAPOUR, { ring: false }), note: art(NOTE), clank: art(CLANK), disc: art(DISC, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check them)
const FR = { walk: 0, leap: 4, land: 5, stand: 6, shakeL: 7, shakeR: 8, up: 9, knock: 10, front: 11, back: 12, heavy: 13, sky: 15, tip: 16, turned: 18, hold: 19, holdChest: 33, holdFace: 34, turnHold: 35, side: 32, table: 36, apart: 37, give: 38, take: 39, fan: 20, sit: 22, sitHold: 23, poleWalk: 24, pole: 28, poleUp: 29, dance: 30, nod: 31 };
const PF = { carry: 16, raise: 18, low: 19, stand: 6, play: 7, reach: 7, laugh: 8, clap: 9, wave: 11, front: 12, back: 13, nod: 14, sit: 15 };
// The scene of one sequence, from the part of the day and what the date has seen.
function nextScene(ctx, st = {}) {
  const storm = ctx.family === "storm";
  if (smallHours(ctx)) return "masks";
  if (ctx.phase === "dawn") return "leap";
  if (ctx.phase === "morning") return !st.loas ? "loas" : st.m === "leap" ? "round" : "leap";
  if (ctx.phase === "afternoon") return st.a === "round" ? "leap" : "round";
  if (ctx.phase === "dusk") return storm ? "supper" : "fire";
  if (storm) return "supper";
  return !st.fire ? "fire" : st.n === "supper" ? "fire" : "supper";
}
function marked(ctx, st, scene) {
  const k = { ...st };
  if (ctx.phase === "morning") { if (scene === "loas") k.loas = true; else k.m = scene; }
  if (ctx.phase === "afternoon") k.a = scene;
  if (ctx.phase === "night" && !smallHours(ctx)) { k.fire = true; k.n = scene; }
  return k;
}
// every scene a part of the day can play, in the order they first come
function sceneOf(ctx) {
  let st = {};
  const list = [];
  for (let i = 0; i < 5; i++) {
    const s = nextScene(ctx, st);
    if (!list.includes(s)) list.push(s);
    st = marked(ctx, st, s);
  }
  return list;
}
function look(ctx) {
  const f = ctx.family, wind = windOf(ctx);
  const wet = f === "rain" || f === "storm";
  return {
    wet, storm: f === "storm", wind: !wet && wind >= 2, snow: f === "snow", frost: f === "snow" || ctx.band === "freezing", fog: f === "fog", hot: ctx.band === "hot",
    dress: wet ? "rain" : ctx.band === "hot" ? "shirt" : "coat",
    lift: f === "storm" ? 9 : 24,
    gifts: ctx.phase === "morning" ? 2 : 4, // on the pole when a round begins
  };
}

// ---- the stage
const NEED = { leap: 260, loas: 200, round: 200, fire: 200, supper: 200, masks: 200 };
function pickStage(run, scene) {
  const fit = DECOR.forPass(run.owner).filter((c) => c.width >= NEED[scene] && c.room >= 68 && c.top > 0 && c.top < innerHeight - 20);
  const spot = { w: NEED[scene], up: 74 };
  const list = blankFirst(byTop(fit, (c) => c.width >= NEED[scene]), spot);
  const st = run.fr || (run.fr = {});
  const card = list.find((c) => c.el === st.el) || list[0] || null;
  if (card) st.el = card.el;
  return card;
}

function frostOn(run, card) {
  return run.decorate({
    id: "fr-frost", zone: "top", h: 5, inset: 0, sink: 3, pick: onCardEl(card.el),
    draw: (box) => {
      let html = "";
      for (let x = 2; x < box.w - 3; x += 5) html += `<i style="position:absolute;left:${x}px;top:${(x * 7) % 3}px;width:${3 + (x % 2) * 2}px;height:2px;background:#eaf6ff;box-shadow:0 1px 0 #8fb4d0"></i>`;
      box.el.innerHTML = html;
    },
    grow: fadeIn, leave: fadeOut,
  });
}
// The house, at the right end of its card.
function houseOn(run, card, white, door) {
  return run.decorate({
    id: "fr-house", zone: "centre-top", at: Math.max(0, Math.min(1, (door + 10 - card.l) / card.width)), w: 72, h: 72, inset: 0, sink: 2, slide: false, pick: onCardEl(card.el), data: { f: 0 },
    draw: (box) => {
      const sp = sprites()[white ? "houseWhite" : "house"];
      box.el.innerHTML = frameHtml(sp, box.data.f, box.w - sp.w, box.h - sp.h, { attrs: `data-house="${box.data.f}"` });
    },
    grow: (b) => fadeIn(b, 400), leave: (g) => fadeOut(g, 700),
  });
}
function fireOn(run, card, x, soft) {
  return run.decorate({
    id: "fr-fire", zone: "centre-top", at: Math.max(0, Math.min(1, (x - card.l) / card.width)), w: 44, h: 40, inset: 0, sink: 2, slide: false, pick: onCardEl(card.el),
    draw: (box) => {
      const S = sprites(), sp = S.fire, sx = Math.round((box.w - sp.w) / 2);
      box.el.innerHTML = steadyGlowHtml(soft ? 70 : 46, box.w / 2, box.h - 14, { opacity: soft ? 1 : 0.8 })
        + frameHtml(sp, 0, sx, box.h - sp.h, { cls: "fr-flame", style: soft ? "opacity:.55;filter:blur(1.5px)" : "" })
        + (soft ? imgHtml(S.disc, box.w / 2 - S.disc.w / 2, box.h - S.disc.h + 4, { attrs: 'data-fr="disc"', style: "opacity:.45;filter:blur(4px)" }) : "");
      run.loop(box.el.querySelector(".fr-flame img"), sp.w, 2400, 2);
    },
    grow: (b) => fadeIn(b, 400), leave: (g) => fadeOut(g, 700),
  });
}

// ---- the figures
const clothFor = (P, d) => (P.wet ? "wet" : P.wind ? (d > 0 ? "windF" : "windB") : "dry");
const sheetFor = (i, P, head, d) => {
  const c = clothFor(P, d);
  return frName(i, FR_SHEETS[head][c] ? c : "dry", head);
};
// Breath from the mouth: mouth = [px before the middle, px under the top] of
// the figure standing straight; it comes out beside the face, never over it.
function breathe(X, el, mouth) {
  if (!X.P.breath) return;
  let next = 0;
  follow(X.run, el, (pos) => {
    const now = performance.now(), f = +el.dataset.f;
    if (now < next || !shown(el) || "sfIndoor" in el.dataset || (el.dataset.who ? f === FR.back : f === PF.back)) return;
    next = now + 1000 + Math.random() * 500;
    const heavy = el.dataset.who && stooped(f);
    // it drifts forward from the mouth, whole for most of its second; on the
    // figure itself (mirrored with him), so that he never walks into it
    const sp = X.S.vapour, puffed = frameEl(sp, 0, pos.w / 2 + mouth[0] + (heavy ? 12 : 0) - sp.w / 2, mouth[1] + (heavy ? 6 : 0) - sp.h / 2);
    puffed.dataset.vapour = "";
    el.fl.appendChild(puffed);
    const at = (t, opacity) => ({ transform: `translate(${10 * t}px,${-3 * t}px) scale(${0.6 + 0.6 * t})`, opacity, offset: t });
    X.run.fx(puffed, [at(0, 0), at(0.2, 0.95), at(0.6, 0.85), at(1, 0)], { duration: 1200, fill: "both" }).finished.then(() => puffed.remove(), () => puffed.remove());
  }, 150);
}
// the lads' name, written out for the self-test's conformance check
const CARETO = { name: "careto" };
function careto(X, i, head = "mask", d = 1) {
  const { C, S, P, run } = X, name = sheetFor(i, P, head, d);
  const a = C.actor(S[name], CARETO.name, { dress: (el) => {
    LOOKS.dress(run, el, X.look, { umbrella: null });
    if (P.snow) run.wear(el, S.caretoSnow, null, null, "snowcap");
    breathe(X, el, [12, 28]);
  } });
  Object.assign(a, { i, head });
  a.el.dataset.who = FR_KINDS[i];
  a.el.dataset.sheet = name;
  a.el.style.opacity = "0";
  return a;
}
// Another head, or the same one facing the other way (the wind keeps its side).
function change(X, a, head = a.head, d = a.d) {
  const name = sheetFor(a.i, X.P, head, d);
  a.head = head;
  if (a.el.dataset.sheet === name) return;
  a.el.dataset.sheet = name;
  X.C.swap(a, X.S[name]);
}
const stooped = (f) => f === FR.heavy || f === FR.heavy + 1;
const pose = (X, a, f, d = a.d) => {
  if (a.i != null) {
    change(X, a, a.head, d);
    // bending moves the mask: a breath drawn for where it was would cross it
    if (stooped(f) !== stooped(+a.el.dataset.f)) a.el.querySelectorAll("[data-vapour]").forEach((v) => v.remove());
  }
  X.C.pose(a, f, d);
  a.el.dataset.f = f;
};
function person(X, who, name, dress = X.P.dress) {
  const { C, S, P, run } = X, sheet = `p-${who}-${dress}`;
  const a = C.actor(S[sheet], name, { dress: (el) => {
    LOOKS.dress(run, el, X.look, { umbrella: null, brow: [4, 14] });
    if (P.snow && dress !== "shirt") run.wear(el, S.hoodSnow, null, null, "snowcap");
    breathe(X, el, [12, who === "child" ? 38 : 27]);
  } });
  a.el.dataset.sheet = sheet;
  a.el.style.opacity = "0";
  return a;
}
const thing = (X, sp, name, x, y) => { const a = X.C.actor(sp, name); a.el.style.opacity = "0"; X.C.place(a, x, y, 1); return a; };
const fade = (X, a, to, ms = 500) => X.C.move(a.el, [{ opacity: +(a.el.style.opacity || 1) }, { opacity: to }], ms);
// Comes into view standing at x. In fog the bells are heard first, then a pale shape, then the figure.
async function comeInto(X, a, x, d, f = FR.stand, ms = 450) {
  const { C, S, P, T } = X;
  C.place(a, x, T.y, d);
  pose(X, a, f, d);
  if (P.fog && a.i != null) {
    const m = thing(X, S.clank, "sound", x + d * 26, T.y - 14);
    await $(fade(X, m, 1, 200));
    await $(C.wait(500));
    fade(X, m, 0, 600);
    await $(fade(X, a, 0.35, 700));
    X.run.later(1500, () => { if (!C.halted && !X.run.dead) fade(X, a, 0.9, 900); });
    return;
  }
  await $(fade(X, a, 1, ms));
}
// the sound marks: low and to a side, never across a mask
const clank = (X, a, dx = 0) => { if (!X.C.halted && !X.run.dead) rise(X.run, X.run.stage, X.S.clank, a.x + (dx < 0 ? -26 : 26), a.y - 8, { up: 10, ms: 900, clear: true }); };
// One leap to x: the bells fly, he lands.
async function leap(X, a, x, ms = 640) {
  const { C, P } = X, d = Math.sign(x - a.x) || a.d;
  change(X, a, a.head, d);
  a.el.dataset.f = FR.leap;
  await $(C.jump(a, x, X.T.y, P.lift, FR.leap, ms));
  pose(X, a, FR.land, d);
  clank(X, a, -d * 14);
  if (P.snow) {
    puff(X.run, a.x, a.y);
    if (X.L && X.L.c) for (const dx of [-7, 7]) CAPS.dent(X.L.c, a.x + dx);
  }
  await $(C.wait(150));
}
async function shake(X, a, ms = 960) {
  for (let t = 0; t < ms; t += 160) {
    pose(X, a, (t / 160) % 2 ? FR.shakeR : FR.shakeL);
    if (t % 480 === 0) clank(X, a, t % 960 ? 14 : -14);
    await $(X.C.wait(160));
  }
}
// All of them jump on the spot together, arms up.
async function jumpTogether(X, list, f = FR.up) {
  const { C, P, T } = X;
  for (const a of list) { pose(X, a, a.pole ? FR.poleUp : f); clank(X, a); }
  const h = P.lift + 4;
  await $(Promise.all(list.map((a) => C.move(a.el, [C.at(a, a.x, T.y), C.at(a, a.x, T.y - h)], 330, "ease-out"))));
  await $(C.wait(120));
  await $(Promise.all(list.map((a) => C.move(a.el, [C.at(a, a.x, T.y - h), C.at(a, a.x, T.y)], 300, "ease-in"))));
  for (const a of list) { pose(X, a, a.pole ? FR.pole : FR.land); clank(X, a, 12); }
  await $(C.wait(220));
}
// Hot: the mask goes up to the forehead and one hand fans the face.
async function fanOne(X, a) {
  if (!X.P.hot) return;
  pose(X, a, FR.stand);
  change(X, a, "brow");
  await $(X.C.wait(500));
  for (let k = 0; k < 8; k++) { pose(X, a, FR.fan + (k % 2)); await $(X.C.wait(260)); }
  change(X, a, "mask");
  pose(X, a, FR.stand);
  await $(X.C.wait(300));
}
// from where he is now: on a walk a.x already names where he is going
const note = (X, a) => {
  const at = !X.C.halted && !X.run.dead && actorAt(a.el);
  if (at) rise(X.run, X.run.stage, X.S.note, at.x + a.d * 6, at.y - 52, { up: 30, ms: 1600, clear: true, cls: "fr-note" });
};
function playing(X, a) {
  let k = 0;
  const tick = () => {
    if (X.C.halted || X.run.dead || X.C.done || !a.el.isConnected) return;
    if (!a.moving) pose(X, a, k % 2 ? PF.play : PF.stand);
    if (k % 3 === 0 && +a.el.style.opacity > 0.5) note(X, a);
    k++;
    X.run.later(300, tick);
  };
  tick();
}
async function walk(X, a, x, speed, f) {
  const { C } = X, d = Math.sign(x - a.x) || a.d;
  if (Math.abs(x - a.x) < 1) return true;
  a.moving = true;
  if (a.i != null) change(X, a, a.head, d);
  if (f) {
    const x0 = a.x, ms = (Math.abs(x - x0) / speed) * 1000;
    C.cycle(a, f.from, f.n, f.ms, d);
    a.el.dataset.f = f.from;
    a.x = x;
    await $(C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], ms));
  } else await $(C.walk(a, X.L, x, speed));
  a.moving = false;
  return true;
}

// ---- the scenes
async function leapScene(X) {
  const { C, T } = X, w = T.r - T.l, from = T.l + 32, mid = T.l + w / 2, gap = Math.min(70, (w - 110) / 2.6);
  const spots = [mid + gap, mid, mid - gap];
  const L = [0, 1, 2].map((i) => careto(X, i));
  // no card at all: the piper walks behind them along the bottom of the screen
  const piper = T.card ? null : person(X, "piper", "piper");
  const behind = !piper ? null : (async () => {
    await $(C.wait(6500));
    C.place(piper, from, T.y, 1);
    fade(X, piper, 1, 400);
    playing(X, piper);
    await walk(X, piper, Math.max(from + 1, mid - gap - 60), 30);
  })();
  await $(Promise.all([behind, ...L.map(async (a, k) => {
    await $(C.wait(200 + k * 2500));
    await comeInto(X, a, from, 1, FR.land, 300);
    const dist = spots[k] - from, n = Math.max(1, Math.round(dist / 68)), len = dist / n;
    await leap(X, a, from + len);
    await shake(X, a);
    for (let j = 2; j <= n; j++) await leap(X, a, from + len * j);
    pose(X, a, FR.stand);
  })]));
  await $(C.wait(300));
  for (let j = 0; j < 3; j++) await jumpTogether(X, L);
  await fanOne(X, L[0]);
  await $(C.wait(300));
  // off the far end, one behind the other
  const end = T.r - 34;
  await $(Promise.all(L.map(async (a, k) => {
    await $(C.wait(k * 420));
    while (a.x < end - 66) await leap(X, a, a.x + 64);
    fade(X, a, 0, 560);
    await leap(X, a, end, 560);
  })));
  if (piper) {
    await $(Promise.all([walk(X, piper, piper.x + 40, 30), fade(X, piper, 0, 1200)]));
  }
}
// The square: what is acted is never told.
async function loasScene(X) {
  const { C, T, P } = X, wide = T.r - T.l >= 260;
  const nx = wide ? [T.r - 62, T.r - 24] : [T.r - 24];
  const N = nx.map((_, i) => person(X, i ? "elder" : "woman", i ? "neighbour-man" : "neighbour-woman"));
  const red = careto(X, 0), other = wide ? careto(X, 2) : null, piper = wide ? null : person(X, "piper", "piper");
  const gap = 58, far = nx[0] - 46, start = Math.max(T.l + (wide ? 26 + gap : 66), far - 220); // on a long card, near the neighbours
  N.forEach((a, i) => { C.place(a, nx[i], T.y, -1); pose(X, a, PF.stand, -1); fade(X, a, 1); });
  if (piper) { C.place(piper, T.l + 22, T.y, 1); pose(X, piper, PF.stand, 1); fade(X, piper, 1); }
  await comeInto(X, red, start, 1);
  if (other) await comeInto(X, other, start - gap, 1);
  const step = Math.max(0, (far - start) / 10);
  const heavy = async (a) => {
    pose(X, a, FR.heavy, 1);
    await $(C.wait(220));
    a.x += step;
    pose(X, a, FR.heavy + 1, 1);
    await $(C.move(a.el, [C.at(a, a.x - step, T.y), C.at(a, a.x, T.y)], 330));
    await $(C.wait(150));
  };
  for (let round = 0; round < 2; round++) {
    await $(Promise.all([
      (async () => { for (let k = 0; k < 5; k++) await heavy(red); })(),
      (async () => { if (!other) return; await $(C.wait(450)); for (let k = 0; k < 5; k++) await heavy(other); })(),
    ]));
    // he turns round (his back, then the mask in profile): the one behind has found something in the sky
    pose(X, red, FR.back, 1);
    await $(C.wait(350));
    pose(X, red, FR.side, -1);
    if (other) pose(X, other, FR.sky, 1);
    else pose(X, piper, PF.nod, 1);
    await $(C.wait(900));
    for (let k = 0; k < 10; k++) {
      N.forEach((a, i) => pose(X, a, k < 3 ? PF.laugh : PF.clap + ((k + i) % 2), -1));
      await $(C.wait(220));
    }
    N.forEach((a) => pose(X, a, PF.laugh, -1));
    await $(C.wait(600));
    N.forEach((a) => pose(X, a, PF.stand, -1));
    pose(X, red, FR.stand, 1);
    if (other) pose(X, other, FR.stand, 1);
    await $(C.wait(300));
  }
  if (P.hot) await fanOne(X, red);
  await $(Promise.all([red, other, piper, ...N].filter(Boolean).map((a) => fade(X, a, 0, 600))));
}
// From door to door: the piper ahead, the pole, the leaper.
async function roundScene(X) {
  const { C, T, S, P, run } = X;
  // the house stands far enough from the card's end for the lad and the piper to wait past its door
  const at0 = T.card ? Math.max(T.l + 96, T.r - 150) : T.r - 48;
  const house = T.card ? houseOn(run, T.card, P.frost, at0) : null;
  if (house) X.decor.push(house);
  await $(C.wait(500));
  const box = house && firstBox(house), hsp = S.house;
  const door = box ? box.x + box.w - hsp.w + 22 : at0;
  // the pole stops before the door; the leaper and the piper wait past it
  const x0 = Math.max(T.l + 32, door - 290); // on a long card, not the whole way
  // never behind where the pole comes in: a step back would turn it from the house
  const gx = Math.max(door - 62, x0), rx = door + 30, pp = door + 84;
  const piper = person(X, "piper", "piper"), green = careto(X, 1), red = careto(X, 0);
  green.pole = true;
  C.place(green, -999, T.y, 1);
  // the pole in both hands (behind him, his hands round it), its gifts hung on it
  const pole = P.snow ? S.poleSnow : S.pole;
  const POLE_X = 40, POLE_Y = -28;
  green.el.fl.insertBefore(run.wear(green.el, pole, POLE_X, POLE_Y, "pole"), green.el.fr);
  const hung = (k) => { const sp = sprites()[GIFT_NAMES[k]], [x, y] = POLE_HANG[k]; return [sp, POLE_X + x * 2 + 2 - sp.w / 2, POLE_Y + y * 2]; };
  const gift = (k) => { const img = run.wear(green.el, ...hung(k), "gift"); img.dataset.slot = k; };
  for (let k = 0; k < P.gifts; k++) gift(k);
  const carried = { from: FR.poleWalk, n: 4, ms: 560 };
  const speed = 46;
  // in from one end: the piper first, past the closed door; the lads behind him
  C.place(piper, x0, T.y, 1);
  fade(X, piper, 1, 350);
  piper.moving = true;
  playing(X, piper);
  const knockAt = door - 16;
  const leaps = async (a, to, ms) => { const from = a.x, n = Math.max(1, Math.round(Math.abs(to - from) / 56)); for (let j = 1; j <= n; j++) await leap(X, a, from + ((to - from) * j) / n, ms); return true; };
  // the pole comes behind him only as far as it stays clear of him
  const back = knockAt - 80;
  const bring = async () => { await comeInto(X, green, x0, 1, FR.pole, 350); await walk(X, green, back, speed, carried); pose(X, green, FR.pole, 1); return true; };
  await $(Promise.all([
    (async () => { await walk(X, piper, pp, speed); pose(X, piper, PF.stand, -1); })(),
    (async () => { await $(C.wait(1600)); await comeInto(X, red, x0, 1, FR.land, 300); await leaps(red, knockAt, 950); pose(X, red, FR.stand, 1); })(),
    (async () => { if (back < x0) return; await $(C.wait(3400)); await bring(); })(),
  ]));
  await $(C.wait(300));
  // he knocks
  for (let k = 0; k < 6; k++) {
    pose(X, red, k % 2 ? FR.stand : FR.knock, 1);
    if (!(k % 2)) rise(run, run.stage, S.clank, door + 4, T.y - 14, { up: 10, ms: 500, clear: true });
    await $(C.wait(220));
  }
  const open = (f) => { if (house && !house.dead) setDecor(house, "f", f); };
  open(1);
  await $(C.wait(300));
  await $(leaps(red, rx, 640)); // on past the door before anybody stands in it
  pose(X, red, FR.stand, -1);
  if (back < x0) await comeInto(X, green, x0, 1, FR.pole, 350);
  await $(walk(X, green, gx, speed, carried));
  pose(X, green, FR.pole, 1);
  await $(C.wait(300));
  // A gift from a householder's hand to the pole: carried, held up to its
  // place, and there taken over by the pole, the same thing in the same spot.
  const at = gx + 54;
  const hang = async (a, k) => {
    const [sp, gxr, gyr] = hung(k), high = k === 4;
    const held = run.wear(a.el, sp, (high ? 34 : 38) - sp.w / 2, high ? 18 : 22, "held"); // the loaf clear of his chin // in the unmirrored box, where the hand in front is
    held.dataset.gift = GIFT_NAMES[k];
    held.style.transform = "scaleX(-1)"; // as it will hang
    await $(fade(X, a, 1, 400));
    await $(C.wait(500));
    await walk(X, a, at, 30, { from: PF.carry, n: 2, ms: 440 });
    pose(X, a, PF.carry, -1);
    await $(C.wait(600));
    pose(X, a, high ? PF.raise : PF.low, -1);
    const sx = green.x - green.w / 2 + gxr, sy = T.y - green.h + 2 + gyr; // the place on the pole, on screen
    held.style.left = `${a.w - sp.w - Math.round(sx - (a.x - a.w / 2))}px`;
    held.style.top = `${Math.round(sy - (T.y - a.h + 2))}px`;
    await $(C.wait(800));
    held.remove();
    gift(k);
    await $(C.wait(500));
    pose(X, a, PF.laugh, -1);
    await $(C.wait(500));
    // back into the house
    await walk(X, a, door, 30);
    pose(X, a, PF.stand, -1);
    await $(fade(X, a, 0, 450));
  };
  const woman = person(X, "old", "householder-woman");
  C.place(woman, door, T.y, -1);
  pose(X, woman, PF.laugh, -1);
  await $(fade(X, woman, 1, 400));
  await $(C.wait(700));
  pose(X, woman, PF.carry, -1);
  await hang(woman, 4); // she hangs the sausage and goes in
  const man = person(X, "man", "householder-man");
  C.place(man, door, T.y, -1);
  pose(X, man, PF.carry, -1);
  await hang(man, 5); // he comes out with a loaf
  pose(X, woman, PF.stand, -1);
  await $(fade(X, woman, 1, 400));
  if (P.hot) pose(X, red, FR.stand, 1); // he fans away from her head
  await fanOne(X, red);
  await $(C.wait(300));
  await jumpTogether(X, [green, red]);
  pose(X, green, FR.pole, 1);
  pose(X, red, FR.stand, -1);
  for (let k = 0; k < 6; k++) { pose(X, woman, k % 2 ? PF.stand : PF.wave, -1); await $(C.wait(260)); }
  // she has gone in; the piper turns round and leads off to the card's end, the lads after him
  await $(fade(X, woman, 0, 450));
  pose(X, piper, PF.stand, 1);
  await $(C.wait(300));
  piper.moving = true;
  const out = async (a, to, delay, f) => { await $(C.wait(delay)); await walk(X, a, Math.max(a.x, to), speed, f); await $(fade(X, a, 0, 600)); return true; };
  await $(Promise.all([out(piper, T.r - 24, 0), out(red, T.r - 34, 300), out(green, T.r - 58, 600, carried)]));
  await $(C.wait(900));
  open(0);
}
// The evening: round the fire (without a card, without one).
async function fireScene(X) {
  const { C, T, P, run } = X, w = T.r - T.l, wide = w >= 260;
  const fx = T.l + (wide ? Math.min(150, w * 0.42) : 100);
  const fire = T.card ? fireOn(run, T.card, fx, P.fog) : null;
  if (fire) X.decor.push(fire);
  const piper = person(X, "piper", "piper"), woman = person(X, "woman", "neighbour-woman");
  const old = wide ? person(X, "elder", "neighbour-man") : null, red = careto(X, 0), child = wide ? person(X, "child", "child") : null;
  const stand = (a, x, d, f) => { if (!a) return; C.place(a, x, T.y, d); pose(X, a, f, d); fade(X, a, P.fog ? 0.85 : 1, 700); };
  const cx = wide ? Math.min(fx + 96, T.r - 66) : Math.min(fx + 80, T.r - 22), kx = Math.min(cx + 42, T.r - 16);
  stand(piper, wide ? Math.max(T.l + 20, fx - 90) : T.l + 22, 1, PF.stand);
  if (wide) { stand(woman, fx - 44, 1, PF.reach); stand(old, fx + 42, -1, PF.reach); } else stand(woman, fx + 40, -1, PF.reach);
  stand(child, kx, 1, PF.stand);
  playing(X, piper);
  await comeInto(X, red, cx, 1, FR.dance);
  await $(C.wait(1200));
  // a slow turn, and the child after him
  const turn = [[FR.dance, 1, PF.wave, 1], [FR.front, 1, PF.front, 1], [FR.dance, -1, PF.wave, -1], [FR.back, 1, PF.back, 1]];
  for (let k = 0; k < 12; k++) {
    const [f, d, g, e] = turn[k % 4];
    pose(X, red, f, d);
    if (f === FR.dance) clank(X, red);
    await $(C.wait(450));
    if (child) pose(X, child, g, e);
    await $(C.wait(650));
    if (k === 7) await fanOne(X, red);
  }
  pose(X, red, FR.stand, 1);
  await $(C.wait(700));
  await $(Promise.all([piper, woman, old, red, child].filter(Boolean).map((a) => fade(X, a, 0, 600))));
}
// Indoors: the long table, the bread broken and handed round.
async function supperScene(X) {
  const { C, T, S, run } = X, w = T.r - T.l;
  const sp = Math.min(40, (w - 60) / 4), c = T.l + w / 2 - 10;
  const x = [c - 1.5 * sp, c - 0.5 * sp, c + 0.5 * sp, c + 1.5 * sp], side = Math.min(c + 2.5 * sp + 2, T.r - 12);
  const wall = thing(X, S.pillar, "wall", side, T.y);
  const pole = thing(X, S.poleLean, "leaning-pole", side - 16, T.y);
  const indoor = LOOKS.of(X.ctx, { indoor: true });
  X.look = indoor;
  const P = { ...X.P, wind: false, snow: false, breath: false };
  X.P = P;
  const bench = thing(X, S.bench, "bench", c, T.y);
  const piper = person(X, "piper", "piper", "coat");
  const [red, green, ochre] = [0, 1, 2].map((i) => careto(X, i, "bare"));
  [[piper, x[0], PF.sit, 1], [red, x[1], FR.sit, 1], [green, x[2], FR.sit, -1], [ochre, x[3], FR.sit, -1]].forEach(([a, at, f, d]) => { C.place(a, at, T.y, d); pose(X, a, f, d); });
  const table = thing(X, S.table, "table", c, T.y);
  const lamp = thing(X, S.lamp, "lamp", c - 82, T.y - 22);
  const HAND = T.y - 23, BOARD = T.y - 20; // where bread is: in a hand, on the table
  const loaf = thing(X, S.flatLoaf, "loaf", x[1] + 11, BOARD);
  await $(Promise.all([wall, pole, bench, lamp, piper, red, green, ochre, table, loaf].map((a) => fade(X, a, 1, 600))));
  await $(C.wait(1500));
  const put = (a, to, y) => C.place(a, to, y, 1);
  const beat = (ms) => $(C.wait(ms));
  // he takes the loaf in both hands and breaks it
  pose(X, red, FR.table, 1);
  put(loaf, x[1] + 11, HAND);
  await beat(1100);
  const pieces = [0, 11, 22].map((o) => thing(X, S.half, "bread", x[1] + o, HAND));
  pieces[1].x = x[1] + 11; put(pieces[1], x[1] + 11, BOARD);
  pieces.forEach((a) => { a.el.style.opacity = "1"; });
  loaf.el.remove();
  await beat(600);
  pose(X, red, FR.apart, 1);
  put(pieces[0], x[1] - 2, HAND);
  put(pieces[2], x[1] + 26, HAND);
  await beat(1100);
  // one piece from his hand into the green one's
  pose(X, red, FR.give, 1);
  put(pieces[0], x[1] + 2, BOARD);
  put(pieces[2], x[1] + 28, HAND);
  await beat(500);
  pose(X, green, FR.take, -1);
  put(pieces[2], x[2] - 13, HAND);
  await beat(900);
  pose(X, red, FR.table, 1);
  put(pieces[0], x[1] + 2, BOARD);
  await beat(500);
  pose(X, green, FR.table, -1);
  put(pieces[2], x[2] - 22, HAND);
  await beat(700);
  put(pieces[2], x[2] - 22, BOARD);
  pose(X, green, FR.sit, -1);
  await beat(400);
  // the next by way of the green one to the ochre one
  pose(X, red, FR.give, 1);
  put(pieces[1], x[1] + 28, HAND);
  await beat(500);
  pose(X, green, FR.take, -1);
  put(pieces[1], x[2] - 13, HAND);
  await beat(800);
  pose(X, red, FR.sit, 1);
  pose(X, green, FR.give, 1);
  put(pieces[1], x[2] + 28, HAND);
  await beat(800);
  pose(X, ochre, FR.take, -1);
  put(pieces[1], x[3] - 13, HAND);
  await beat(800);
  pose(X, green, FR.sit, -1);
  pose(X, ochre, FR.table, -1);
  put(pieces[1], x[3] - 22, HAND);
  // and each eats of his own
  const own = [[red, pieces[0], 1, x[1]], [green, pieces[2], -1, x[2]], [ochre, pieces[1], -1, x[3]]];
  for (let k = 0; k < 9; k++) {
    const [a, piece, d, at] = own[k % 3];
    pose(X, a, FR.table, d);
    put(piece, at + d * 22, HAND);
    note(X, piper);
    await beat(800);
    pose(X, a, FR.sit, d);
    put(piece, at + d * 22, BOARD);
  }
  await $(Promise.all([wall, pole, bench, lamp, piper, red, green, ochre, table, ...pieces].map((a) => fade(X, a, 0, 700))));
}
// The night after the family supper: the masks go on.
async function masksScene(X) {
  const { C, T, S, run } = X, c = T.l + (T.r - T.l) / 2;
  const win = thing(X, S.window, "window", Math.min(c + 82, T.r - 28), T.y); // they creep away from it
  await $(fade(X, win, 1, 500));
  const red = careto(X, 0, "bare"), ochre = careto(X, 2, "bare");
  // the mask in one hand: at the side, at the chest, at the face
  const at = [[36, 36], [22, 28], [22, 8]], poses = [FR.hold, FR.holdChest, FR.holdFace];
  const hold = (a, k) => { const img = run.wear(a.el, S.mask, at[k][0], at[k][1], "mask"); img.dataset.at = k; return img; };
  const raise = (img, k) => { img.style.left = `${at[k][0]}px`; img.style.top = `${at[k][1]}px`; img.dataset.at = k; };
  const held = new Map();
  for (const [a, x, d] of [[red, c - 16, 1], [ochre, c + 44, -1]]) {
    C.place(a, x, T.y, d);
    pose(X, a, FR.hold, d);
    held.set(a, hold(a, 0));
    await comeInto(X, a, x, d, FR.hold);
  }
  await $(C.wait(1500));
  for (const [a, d] of [[red, 1], [ochre, -1]]) {
    const img = held.get(a);
    const lift = async (k, f, ms) => { pose(X, a, f, d); raise(img, k); await $(C.wait(ms)); };
    await lift(1, poses[1], 600);
    await lift(1, FR.turnHold, 700); // he turns his head aside
    await lift(2, poses[2], 900); // and brings it to his face
    img.remove();
    change(X, a, "mask", d);
    pose(X, a, FR.stand, d);
    await $(C.wait(700));
  }
  // they nod to each other
  for (let k = 0; k < 6; k++) {
    pose(X, red, k % 2 ? FR.nod : FR.side, 1);
    pose(X, ochre, k % 2 ? FR.nod : FR.side, -1);
    await $(C.wait(420));
  }
  // off on tiptoe, both hands on the bells
  const creep = async (a, delay) => {
    await $(C.wait(delay));
    await walk(X, a, T.l + 32, 30, { from: FR.tip, n: 2, ms: 700 });
    await $(fade(X, a, 0, 600));
  };
  await $(Promise.all([creep(red, 0), creep(ochre, 900)]));
  await $(fade(X, win, 0, 900));
}
const SCENES = { masks: masksScene, leap: leapScene, loas: loasScene, round: roundScene, fire: fireScene, supper: supperScene };

async function festa(run, ctx) {
  if (!(await run.settle(800))) return;
  const S = sprites(), P = look(ctx), D = diaryOf(run, "frDate");
  const planned = nextScene(ctx, D.st), card = pickStage(run, planned);
  // no card for it: in the day they leap along the bottom of the screen, the piper behind; in the evening they stand
  const scene = card || planned === "masks" ? planned : planned === "supper" || planned === "fire" ? "fire" : "leap";
  const T = card ? { card, l: card.l, r: card.r, y: card.top - (card.cap ? 2 : 0) } : { card: null, l: 0, r: innerWidth, y: innerHeight - 2 };
  const L = card ? cardLeg(card, 1, 14) : edgeLeg(1, 24);
  const decor = [];
  if (card && P.frost && scene !== "supper") decor.push(frostOn(run, card));
  const ok = await castPass(run, { legs: card ? [L] : null, speed: 46, cycle: 520, stand: FR.stand, jump: FR.leap }, async (C) => {
    D.st = marked(ctx, D.st, planned);
    const base = LOOKS.of(ctx);
    const X = { run, ctx, C, S, T, L: card ? L : null, P: { ...P, breath: base.breath && scene !== "supper" }, look: { ...base, breath: false }, decor };
    await SCENES[scene](X);
    return true;
  });
  await Promise.all(decor.map((d) => (d && !d.dead ? DECOR.retire(d) : null)));
  return ok;
}

defineSeason({
  id: "festa-dos-rapazes-pt",
  name: "Festa dos Rapazes",
  since: "0.3.4",
  version: 3,
  aka: ["Festa de Natal", "Festa dos Caretos"],
  cultures: ["portugal"],
  date: DATE.fixed(12, 25),
  region: "Bragança",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: festa,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dawn" },
    actor: { name: "a careto", select: '[data-sf-actor="careto"]' },
  },
  internals: { ART, GIFT_NAMES, FR, PF, FR_SHEETS, FR_MASK, FR_KINDS, frName, fpFrame, POLE_HANG, POLE_TWIGS, GIFTS, nextScene, marked, sceneOf, look, sprites },
});
} // end of the show's own code
}

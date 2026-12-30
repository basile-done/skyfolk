// Skyfolk 0.3.5, show file "paczki-day-us": built from src/seasons/paczki-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "paczki-day-us";
export const helpers = ["diary"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, breath, castPass, cell, defineSeason, diaryMark, diaryOf, fadeFrame, fadeIn, fadeOut, firstBox, follow, frameHtml, grid, hl, lazyArt, line, nod, onCardEl, out, ownCard, pickCard, px, rise, setFrame, shown, steadyGlowHtml, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// paczki-day-us: Pączki Day, Shrove Tuesday (the baker at work in the small hours, the line in the cold at the small bakery at dawn, the white box carried past it in the morning, the bite at the kitchen table in the afternoon, the last one cut in three at dusk, two fingers in the sugar at night)
//
// How Polish American communities of the Midwest keep the last day before
// Lent: people wait in the cold at the bakery and take home a box of pączki.
// The night in the bakery, the folding chair, the last one, the hours and the
// weather are the show's own. No letters, no brand, no flag, no costume, and
// no umbrella in any weather: the coats and hoods are drawn here. Jam is only
// ever on dough, a chin or a plate, with sugar beside it.

// ---- art
const PZ_PAL = {
  ...PAL,
  G: "#3f8a4a", H: "#2c6434", R: "#c8423a", Q: "#93302b", Y: "#e8b52e", Z: "#b4861c", U: "#3d6cb5", V: "#2b4d85",
  P: "#8a55a8", M: "#653c7e", O: "#e07a2c", N: "#ad5a1c", T: "#41455a", B: "#4a2f1c", t: "#c98a66", x: "#d2d2d2",
  W: "#f6f4ec", X: "#cfcabb", D: "#c47c22", E: "#f6dc98", F: "#87500f", J: "#86142c", q: "#9a6a3a", i: "#a85a42",
  j: "#874433", L: "#ffd98a", h: "#54361f", m: "#d9544d", C: "#2f8892", I: "#9aa0a8", z: "#8ea4bc", f: "#77839a",
};
const PW = 22, PH = 34; // an outdoor figure's grid, facing right, the feet on the last row
const rect = (g, x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };
// one pączek 6 x 4: a flattened golden ball, a bit more than half a head wide,
// a paler band round its middle, sugar on top; turn rolls band and sugar about it
const PZ_ROWS = [".nnnn.", "FDDDDF", "EEEEEE", ".FFFF."];
function pzAt(g, x, y, turn = 0, hole = false) {
  const a = (turn % 4) * (Math.PI / 4);
  PZ_ROWS.forEach((r, dy) => [...r].forEach((c, dx) => {
    if (c === ".") return;
    if (turn % 4) { // how far up the turned ball the cell lies
      const up = (dx - 2.5) * Math.sin(a) - (dy - 1.5) * Math.cos(a);
      c = Math.abs(up) < 0.6 ? "E" : up > 0.8 ? "n" : up < -1.4 ? "F" : "D";
    }
    px(g, x + dx, y + dy, c);
  }));
  if (hole) rect(g, x + 4, y + 1, x + 5, y + 2, "J");
}
// an arm two px thick from the shoulder to the hand
function armTo(g, x0, y0, x1, y1, sleeve, skinFrom = 2, hand = true) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (let i = 0; i <= n; i++) {
    const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n), ch = i / n > skinFrom ? "s" : sleeve;
    rect(g, x, y, x + 1, y + 1, ch);
  }
  if (hand) rect(g, x1, y1, x1 + 1, y1 + 1, "s");
}
// The head, centred at column c, its top at row t; f 1 looks ahead, -1 back;
// tilt -1 chin up, 1 hung; o: hair, hat, hatC, glasses, cold, eyes.
function headOn(g, c, t, o, f = 1, tilt = 0, shut = false) {
  const P = (x, y, ch) => px(g, c + f * x, y, ch), H = (x0, x1, y, ch) => hl(g, Math.min(c + f * x0, c + f * x1), Math.max(c + f * x0, c + f * x1), y, ch);
  H(-2, 2, t, o.hair);
  for (let y = 1; y <= 5; y++) H(-3, 3, t + y, "s");
  H(-2, 2, t + 6, "s");
  for (let y = 1; y <= (o.long ? 7 : 4); y++) H(-3, -2, t + y, o.hair);
  H(-3, 1, t + 1, o.hair);
  const ey = t + 3 + tilt;
  if (tilt < 0) { P(4, t + 1, "s"); P(5, t, "s"); P(4, t + 2, "s"); P(5, t + 1, o.cold ? "r" : "s"); }
  else { P(4, ey, "s"); P(4, ey + 1, o.cold ? "r" : "s"); if (o.cold) P(3, ey + 1, "r"); }
  if (o.glasses) P(2, ey, "k");
  else { P(2, ey, "k"); if (!shut) P(2, ey - 1, "k"); else P(1, ey, "k"); }
  const my = ey + (o.glasses ? 3 : 2); // under glasses the mouth sits lower, skin between
  P(2, my, "d"); P(3, my, "d");
  if (o.glasses) { H(1, 3, ey - 1, "V"); H(1, 3, ey + 1, "V"); P(0, ey, "V"); P(4, ey, "V"); P(-1, ey, "V"); P(-2, ey, "V"); }
  if (o.hood) {
    for (let y = -1; y <= 7; y++) H(-5, y < 1 ? 2 : -3, t + y, o.hood);
    H(-4, 3, t - 1, o.hood); H(-4, 4, t, o.hood); H(-4, 4, t + 1, o.hood); H(-2, 3, t + 2, o.hoodDark);
  } else if (o.hat === "beanie" || o.hat === "bobble") {
    H(-3, 2, t - 1, o.hatC); H(-4, 3, t, o.hatC); H(-4, 3, t + 1, o.hatDark);
    if (o.hat === "bobble") { H(-1, 1, t - 2, "W"); H(-1, 1, t - 3, "W"); }
  } else if (o.hat === "flat") {
    H(-3, 2, t - 1, o.hatC); H(-4, 3, t, o.hatC); H(-4, 5, t + 1, o.hatDark);
  } else if (o.hat === "brim") {
    const d = o.low ? 2 : 0;
    H(-2, 2, t - 2 + d, o.hatC); H(-3, 3, t - 1 + d, o.hatC); H(-3, 3, t + d, o.hatDark); H(-5, 6, t + 1 + d, o.hatC);
  } else if (o.hat === "cap") { // the baker's white cap
    H(-3, 3, t - 2, "W"); H(-4, 3, t - 1, "W"); H(-4, 3, t, "W"); H(-3, 3, t + 1, "X");
  }
}
const SNOWY = (g, c, t, s, snow) => {
  if (!snow) return;
  hl(g, c - 3, c + 2, t - 2, "n"); hl(g, c - 4, c + 3, t - 1, "n"); hl(g, c - 3, c + 2, t - 3, "W");
  if (snow === 2) { hl(g, c - 5, c - 3, s - 1, "n"); hl(g, c - 6, c - 3, s, "n"); hl(g, c + 3, c + 4, s - 1, "n"); hl(g, c + 3, c + 5, s, "n"); hl(g, c - 6, c - 3, s + 1, "z"); hl(g, c + 3, c + 5, s + 1, "z"); }
};
// The frames of an outdoor figure (also the pyjamas, the baker).
const F = { stand: 0, step: 1, walk: 2, lean: 4, sigh: 5, turn: 6, sniff: 7, hug: 8, hold: 9, carry: 10, carryWalk: 11, drape: 13, drapeWalk: 14, brush: 16, open: 18, inside: 19, fan: 20, sit: 22, sleep: 23, nose: 24, wake: 25, bend: 26, finger: 27, lick: 28, tip: 29, sniffWalk: 31, untie: 33, insideWalk: 34 };
const NF = 36;
const LEGS = { 1: [[-3, 0], [1, 1]], 2: [[-4, 0], [3, 0]], 3: [[-1, 1], [0, 0]] };
function figure(o, f) {
  const g = grid(PW, PH), c = 10, t = PH - o.tall, hemRow = PH - (o.kid ? 6 : 8);
  const walkA = f === F.walk || f === F.carryWalk || f === F.drapeWalk || f === F.sniffWalk || f === F.insideWalk, walkB = f === F.walk + 1 || f === F.carryWalk + 1 || f === F.drapeWalk + 1 || f === F.sniffWalk + 1 || f === F.insideWalk + 1;
  const sit = f >= F.sit && f <= F.wake;
  const half = o.wide ? 6 : 4;
  const coat = o.coat, dark = o.dark, sleeve = o.hot ? o.shirt : dark, skinAt = o.hot ? 0.45 : o.rolled ? 0.45 : 2;
  const body = o.hot ? o.shirt : coat;
  const carrying = (f >= F.carry && f <= F.drapeWalk + 1) || f === F.untie;
  const windTail = o.wind && !o.hot, sy = t + 8; // the shoulders
  // what hangs behind: the folded chair on the old man's back
  if (o.chair && !sit) {
    const x = c - 8;
    line(g, x, t + 9, x + 2, t + 23, "q"); line(g, x + 3, t + 9, x - 1, t + 23, "q"); rect(g, x, t + 12, x + 3, t + 17, "C"); hl(g, x, x + 3, t + 11, "q");
    if (carrying) { line(g, c - 9, t + 8, c - 9, t + 22, "q"); hl(g, c - 9, c - 7, t + 7, "q"); }
  }
  if (sit) { // on the camp chair, knees ahead
    const s = 26, hy = s - 13 + (f === F.sleep ? 1 : 0);
    hl(g, c - 7, c + 3, s + 1, "C"); hl(g, c - 7, c + 3, s + 2, "C"); line(g, c - 6, s + 3, c + 2, PH - 1, "q"); line(g, c + 2, s + 3, c - 6, PH - 1, "q");
    line(g, c - 7, s + 1, c - 7, s - 6, "q");
    rect(g, c - 4, hy + 7, c + 3, s, coat); rect(g, c - 2, s - 2, c + 7, s, "T"); rect(g, c + 5, s, c + 7, PH - 3, "T"); rect(g, c + 5, PH - 2, c + 9, PH - 1, "B");
    armTo(g, c - 2, hy + 10, c + 0, s - 3, dark);
    if (f === F.wake) { armTo(g, c - 1, hy + 9, c + 6, hy, dark); }
    else armTo(g, c - 1, hy + 9, c + 3, s - 3, dark);
    hl(g, c - 3, c + 3, hy + 7, o.scarfC || coat);
    headOn(g, c + (f === F.sleep ? 1 : 0), hy - (f === F.nose ? 2 : f === F.wake ? 1 : 0), { ...o, low: f !== F.wake }, 1, f === F.nose ? -1 : f === F.sleep ? 1 : 0, f === F.sleep || f === F.nose);
    SNOWY(g, c, hy - 1, hy + 9, o.snow ? 1 : 0);
    return out(g);
  }
  // legs and boots
  const lg = walkA ? LEGS[2] : walkB ? LEGS[3] : f === F.step ? LEGS[1] : [[-3, 0], [1, 0]];
  const tip = f === F.tip || f === F.tip + 1;
  lg.forEach(([dx, up], i) => {
    const x = c + dx + (tip ? (f === F.tip ? (i ? 1 : -1) : i ? -1 : 1) : 0), u = tip ? (f === F.tip) === !i ? 2 : 0 : up * 2;
    rect(g, x, hemRow - 1, x + 2, PH - 3 - u, o.legC || "T");
    if (tip) rect(g, x + 1, PH - 2 - u, x + 2, PH - 1 - u, o.boot || "B");
    else rect(g, x, PH - 2 - u, x + 3, PH - 1 - u, o.boot || "B");
  });
  // where the head and the chest are
  let hx = c, hy = t + 1, look = 1, tilt = 0, lean = 0, shut = false;
  if (f === F.step) hx = c - 1;
  if (f === F.lean) { lean = 4; hx = c + 7; hy = t + 1; }
  if (f === F.sigh) { hy = t + 4; hx = c + 2; tilt = 1; shut = true; lean = 1; }
  if (f === F.turn) { look = -1; tilt = -1; hx = c - 2; }
  if (f === F.sniff || f === F.sniffWalk || f === F.sniffWalk + 1) { tilt = -1; hx = c + 2; lean = 1; }
  if (f === F.drape || f === F.drapeWalk || f === F.drapeWalk + 1) { hy = t + 3; hx = c + 3; tilt = 1; lean = 2; }
  if (f === F.bend) { hy = t + 1; hx = c + 4; lean = 1; tilt = 1; }
  if (f === F.brush || f === F.brush + 1) lean = 1;
  if (f === F.lick) shut = true;
  const s = hy + 7;
  // the coat, leaning from the hips
  for (let y = s; y <= hemRow; y++) {
    const d = Math.round((lean * (hemRow - y)) / Math.max(1, hemRow - s)), w = half + (o.wide ? (y > s + 2 && y < hemRow - 1 ? 1 : 0) : y > hemRow - 4 ? 1 : 0);
    hl(g, c - w + d, c + w - 1 + d, y, body);
    if (!o.hot) px(g, c + w - 2 + d, y, y % 3 === 0 ? "y" : dark);
  }
  if (o.apron) { rect(g, c - 2, s + 4, c + half + 1, hemRow, "W"); hl(g, c - half - 1, c + half + 1, s + 7, "X"); rect(g, c, s + 1, c + half - 2, s + 4, "W"); }
  if (o.rain && !o.hot) { px(g, c - 2, s + 4, "v"); px(g, c + 1, s + 8, "v"); px(g, c - 3, s + 11, "v"); }
  const front = c + 2 + lean, back = c - 4 + lean, hands = s + (o.kid ? 7 : 10);
  const A = (x0, y0, x1, y1) => armTo(g, x0, y0, x1, y1, sleeve, skinAt);
  const folded = (x, y) => { // the coat over an arm, a sleeve dangling
    rect(g, x, y + 1, x + 4, y + 10, coat); hl(g, x, x + 4, y, coat); px(g, x + 2, y, dark); rect(g, x + 2, y + 2, x + 2, y + 10, dark); hl(g, x, x + 4, y + 10, dark);
    rect(g, x + 5, y, x + 6, y + 1, "s"); rect(g, x - 1, y + 2, x - 1, y + 12, dark); px(g, x - 1, y + 13, "y");
  };
  // scarf
  if (!o.hot && !o.noScarf) {
    hl(g, hx - 3, hx + 3, s, o.scarfC); hl(g, hx - 3, hx + 3, s + 1, o.scarfC);
    if (windTail) {
      const d = o.wind === 2 ? 1 : -1;
      for (let k = 0; k < 8; k++) { const x = hx + d * (4 + k), y = s - 1 + [0, 0, -1, -1, 0, 1, 1, 0][k]; px(g, x, y, o.scarfC); px(g, x, y + 1, o.scarfC); if (k > 4) px(g, x, y + 2, o.scarfC); }
    } else { rect(g, hx + 1, s + 2, hx + 2, s + 5, o.scarfC); }
  }
  // arms
  if (carrying) {
    const cy = s + (o.kid ? 5 : 8), low = f === F.drape || f === F.drapeWalk || f === F.drapeWalk + 1;
    A(back + 1, s + 2, c + 2, cy);
    if (low) { A(front - 1, s + 1, c + 7, cy - 6); rect(g, c + 7, cy - 6, c + 10, cy - 5, "s"); }
    else A(front, s + 2, c + 6, cy);
    rect(g, c + 3, cy, c + 10, cy + 1, sleeve); rect(g, c + 10, cy - 1, c + 11, cy + 1, "s"); rect(g, c + 5, cy + 1, c + 6, cy + 2, "s");
    if (f === F.untie) { rect(g, c + 8, cy - 8, c + 9, cy - 7, "s"); line(g, c + 4, s + 2, c + 8, cy - 7, sleeve); }
  } else if (f === F.lean) {
    if (o.hot) { A(back, s + 1, c - 5, s + 6); folded(c - 9, s + 6); }
    else A(back, s + 1, c - 6, hands - 2); A(front, s + 1, hx + 4, hy + 1); hl(g, hx + 3, hx + 7, hy + 1, "s");
  } else if (f === F.sigh && !o.hot) {
    A(back, s + 1, c - 4, hands + 2); A(front, s + 1, c + 4, hands + 2);
  } else if (f === F.hug) {
    A(back - 1, s + 2, c + 3, s + 4); A(front + 1, s + 2, c - 4, s + 6); rect(g, c + 4, s + 4, c + 5, s + 5, "s"); rect(g, c - 5, s + 6, c - 4, s + 7, "s");
  } else if (f === F.hold) {
    A(front, s + 1, c + 4, hands);
  } else if (f === F.brush || f === F.brush + 1) {
    const y = s - (f === F.brush ? 1 : -3);
    A(back, s + 1, c - 5, hands); A(front, s + 1, c + 9, y); rect(g, c + 9, y, c + 11, y + 1, "s");
  } else if (f === F.open) {
    for (let y = s + 2; y <= hemRow; y++) { const d = Math.min(5, Math.round((y - s) / 2)); hl(g, c + 3, c + 3 + d, y, dark); hl(g, c - 4 - d, c - 4, y, dark); }
    rect(g, c - 2, s + 2, c + 1, hemRow, "W");
    A(back, s + 1, c - 9, s + 7); A(front, s + 1, c + 7, s + 7);
  } else if (f === F.inside || f === F.insideWalk || f === F.insideWalk + 1) {
    rect(g, c - 6, s + 3, c + 5, hemRow, coat);
    // the boy's face between the buttons, his hat over it, his own small boots below
    const fy = s + 5;
    hl(g, c - 2, c + 2, fy - 1, "h"); rect(g, c - 3, fy, c + 3, fy + 5, "h"); hl(g, c - 2, c + 2, fy + 6, "h");
    hl(g, c - 1, c + 1, fy - 2, "W"); hl(g, c - 2, c + 2, fy - 1, "U"); hl(g, c - 3, c + 3, fy, "U"); hl(g, c - 3, c + 3, fy + 1, "V");
    rect(g, c - 2, fy + 2, c + 2, fy + 5, "s"); hl(g, c - 1, c + 1, fy + 6, "s");
    px(g, c - 1, fy + 3, "k"); px(g, c + 1, fy + 3, "k"); px(g, c - 1, fy + 5, "d"); px(g, c, fy + 5, "d");
    for (const y of [s + 2, fy + 9]) px(g, c + 3, y, "y");
    rect(g, c + 3, hemRow + 1, c + 4, PH - 3, "U"); rect(g, c + 3, PH - 2, c + 6, PH - 1, "h");
    A(back, s + 1, c - 6, s + 10); A(front, s + 1, c + 4, s + 12);
  } else if (f === F.fan || f === F.fan + 1) {
    const up = f === F.fan;
    A(back, s + 1, c - 5, hands); A(front, s + 1, c + 6, s + (up ? 0 : 3));
    const y = s + (up ? -2 : 3); // his bobble hat, flat, waved before his face
    hl(g, c + 5, c + 10, y - 2, "U"); hl(g, c + 4, c + 11, y - 1, "U"); hl(g, c + 4, c + 11, y, "V"); rect(g, c + 7, y - 4, c + 8, y - 3, "W");
  } else if (f === F.finger) {
    A(back, s + 1, c - 4, hands);
    if (o.tall > 24) { // a big hand, the fat first finger down into the sugar
      armTo(g, front, s + 1, c + 6, 12, sleeve, skinAt);
      rect(g, c + 6, 11, c + 10, 14, "s"); rect(g, c + 9, 15, c + 11, 19, "s"); rect(g, c + 9, 19, c + 11, 20, "n");
    } else {
      armTo(g, front, s + 1, c + 6, PH - 20, sleeve, skinAt);
      rect(g, c + 8, PH - 20, c + 11, PH - 19, "s"); px(g, c + 11, PH - 18, "s"); px(g, c + 11, PH - 17, "n");
    }
  } else if (f === F.lick) {
    A(back, s + 1, c - 4, hands); A(front, s + 2, hx + 5, hy + 7); rect(g, hx + 3, hy + 5, hx + 5, hy + 5, "s"); px(g, hx + 5, hy + 4, "n");
  } else if (tip) {
    A(back, s + 1, c - 8, s + 4); A(front, s + 1, c + 6, s + 3);
  } else {
    const swing = walkA ? 2 : walkB ? -2 : 0;
    A(back, s + 1, c - 6 - swing, hands);
    if (o.hot) { // the forearm held across, the coat folded over it and hanging
      const y = s + 6;
      A(front, s + 1, c + 5, y); A(c + 5, y, c + 8, y);
      folded(c + 3, y);
    } else A(front, s + 1, c + 4 + swing + (o.cane ? 1 : 0), hands - (o.cane ? 1 : 0));
      }
  // the cane: in the hand, or hooked over the arm that holds the box
  if (o.cane) {
    if (!carrying && f !== F.lean && f !== F.brush && f !== F.hug) { line(g, c + 7, hands, c + 7, PH - 1, "q"); px(g, c + 6, hands - 1, "q"); px(g, c + 5, hands - 1, "q"); }
    if (f === F.hug) { line(g, c + 7, s + 4, c + 7, PH - 1, "q"); px(g, c + 6, s + 3, "q"); px(g, c + 5, s + 3, "q"); }
  }
  headOn(g, hx, hy, o, look, tilt, shut);
  if (f === F.hold) { // the elbow out ahead, the flat hand pressed on the crown of the hood or the hat
    line(g, front, s, c + 10, hy + 1, "o"); line(g, c + 10, hy, hx + 3, hy - 4, "o");
    armTo(g, front, s + 1, c + 9, hy + 2, coat, skinAt, false); armTo(g, c + 9, hy + 2, hx + 2, hy - 3, coat, skinAt, false);
    rect(g, hx - 2, hy - 3, hx + 2, hy - 1, "s"); hl(g, hx - 2, hx + 2, hy - 4, "o");
  }
  SNOWY(g, hx, hy, s, o.snow === 3 ? 1 : o.snow);
  if (o.hot && o.kid) { px(g, hx + 3, hy + 1, "g"); }
  return out(g);
}

// The people: coat colours, hats, scarves.
const PEOPLE = {
  oldman: { tall: 28, coat: "G", dark: "H", shirt: "W", hair: "x", hat: "brim", hatC: "h", hatDark: "B", scarfC: "R", cane: true, chair: true },
  mother: { tall: 29, coat: "R", dark: "Q", shirt: "E", hair: "a", long: true, hat: "beanie", hatC: "W", hatDark: "X", scarfC: "Y" },
  boy: { tall: 21, kid: true, coat: "Y", dark: "Z", shirt: "g", hair: "b", hat: "bobble", hatC: "U", hatDark: "V", scarfC: "R" },
  woman: { tall: 28, coat: "P", dark: "M", shirt: "n", hair: "o", long: true, glasses: true, hat: "beanie", hatC: "C", hatDark: "V", scarfC: "E" },
  young: { tall: 31, coat: "U", dark: "V", shirt: "y", hair: "a", hat: "beanie", hatC: "O", hatDark: "N", scarfC: "x" },
  newcomer: { tall: 27, coat: "O", dark: "N", shirt: "W", hair: "k", hat: "flat", hatC: "M", hatDark: "P", scarfC: "C" },
  baker: { tall: 28, coat: "g", dark: "v", shirt: "g", hair: "a", hat: "cap", rolled: true, apron: true, wide: true, noScarf: true },
  pjBoy: { tall: 20, kid: true, coat: "g", dark: "v", shirt: "g", hair: "b", noScarf: true, legC: "v", boot: "s" },
  pjMan: { tall: 28, coat: "M", dark: "P", shirt: "M", hair: "x", noScarf: true, legC: "I", boot: "B" },
};
// the weather a figure wears: rain (hood), wind (scarf back), windf (scarf ahead), hot, snow1, snow2, snowc (its shoulders brushed); c: a red nose
const WEATHERS = ["", "rain", "storm", "stormf", "wind", "windf", "hot", "snow1", "snow2", "snowc"];
const wornAs = (o, w, cold) => ({
  ...o, cold,
  ...(w === "rain" || w === "storm" || w === "stormf" ? { rain: true, hood: o.coat, hoodDark: o.dark } : {}),
  ...(w === "storm" || w === "wind" ? { wind: 1 } : {}), ...(w === "windf" || w === "stormf" ? { wind: 2 } : {}),
  ...(w === "hot" ? { hot: true, ...(o.cane ? {} : { hat: null }) } : {}),
  ...(w === "snow1" ? { snow: 1 } : w === "snow2" ? { snow: 2 } : w === "snowc" ? { snow: 3 } : {}),
});
const sheetName = (who, w, cold) => `${who}_${w}${cold ? "_c" : ""}`;
const sheet = (who, w, cold) => Array.from({ length: NF }, (_, f) => figure(wornAs(PEOPLE[who], w, cold), f));

// ---- at home: figures behind the table, from the table's top up (36 x 24)
const HW = 44, HH = 32; // the mother stands tallest: what she holds shows over the box's lid
const HOME = { oldman: { top: 10, coat: "G", dark: "H", hair: "x" }, mother: { top: 1, coat: "R", dark: "Q", hair: "a", long: true }, boy: { top: 15, coat: "Y", dark: "Z", hair: "b", kid: true } };
const T = { holdJam: 21, lookOver: 22, full: 23, rest: 0, bend: 1, lift: 2, take: 3, hold: 4, bite: 5, jam: 6, turn: 7, hole: 11, biteHole: 12, nod: 13, lookUp: 14, sugar: 15, push: 16, knife: 17, cut: 18, reach: 19, lid: 20, up: 25 };
const NT = 26; // full and full + 1: a hand on the belly, the head shaken
// the mother's arms alone, laid over the box she stands behind: one frame for each of these
const ARMS = ["push", "knife", "cut", "reach"];
function atHome(o, f, arms = false) {
  const g = grid(HW, HH), c = HW / 2 - 4, t = o.top;
  let hx = c, hy = t, look = 1, tilt = 0, lean = 0, shut = false;
  if (f === T.bend) { hy = t + 3; hx = c + 4; tilt = 1; lean = 3; }
  if (f === T.lift || f === T.lid || f === T.up) { hx = c + 6; lean = 5; hy = t + 1; } // leaning over to the box
  if (f === T.take || f === T.reach || f === T.cut) { hx = c + 2; lean = 2; hy = t + 1; }
  if (f === T.push) { hx = c + 5; hy = t + 2; lean = 4; }
  if (f === T.nod) { hy = t + 4; hx = c + 2; tilt = 1; shut = true; }
  if (f === T.lookUp) { hy = t - 2; hx = c - 2; tilt = -1; }
  if (f === T.lookOver) { hx = c + 3; hy = t + 1; lean = 3; }
  if (f === T.full || f === T.full + 1) { look = f === T.full ? 1 : -1; hx = c + 2 * look; }
  if (f >= T.turn && f < T.turn + 4) { hy = t + (f % 2); tilt = 1; }
  const s = hy + 7;
  for (let y = s; y < HH && !arms; y++) { const d = Math.round((lean * (HH - y)) / Math.max(1, HH - s)); hl(g, c - 5 + d, c + 4 + d, y, o.coat); }
  if (!arms) hl(g, c - 2 + lean, c + 2 + lean, s, "W");
  const back = c - 5 + lean, front = c + 3 + lean;
  const A = (x0, y0, x1, y1) => { if (!arms || x1 > c) armTo(g, x0, y0, x1, y1, o.dark); };
  const rest = () => { A(back, s + 2, c - 6, HH - 3); A(front, s + 2, c + 5, HH - 3); };
  if (f === T.rest) rest();
  else if (f === T.full || f === T.full + 1) { A(back, s + 2, c - 6, HH - 3); A(front, s + 3, c + 7, HH - 9); A(c + 7, HH - 9, c, HH - 10); rect(g, c - 1, HH - 11, c + 2, HH - 9, "s"); }
  else if (f === T.bend) { A(back, s + 2, c - 6, HH - 3); A(front, s + 2, c + 7, HH - 3); }
  else if (f === T.lift || f === T.lid || f === T.up) { // both hands on the lid's edge: shut, half up, laid back
    const y = f === T.lift ? HH - 8 : f === T.lid ? HH - 10 : HH - 15;
    // the two hands side by side on a shut or half raised lid; one above the other on the lid laid back
    const up = f === T.up, near = up ? [c + 16, y - 3] : [c + 18, y - 1], far = up ? [c + 22, y + 1] : [c + 23, y + 1];
    A(c + 3, s + 5, far[0] + 1, far[1] + 1); A(front, s, near[0], near[1] + 1);
    for (const [x, yy] of [near, far]) { rect(g, x, yy, x + 2, yy + 1, "s"); hl(g, x, x + 2, yy + 2, "t"); }
  }
  else if (f === T.take) { A(back, s + 2, c - 6, HH - 3); A(front, s + 2, c + 12, HH - 7); pzAt(g, c + 13, HH - 8); }
  else if ([T.hold, T.holdJam, T.lookUp, T.lookOver, T.nod, T.hole].includes(f) || (f >= T.turn && f < T.turn + 4)) {
    const y = t + 10; // the pączek stays in the hands while the head moves
    pzAt(g, c + 6, y - 3, f >= T.turn && f < T.turn + 4 ? f - T.turn : 0, f === T.hole);
    if (f === T.holdJam) rect(g, c + 13, y - 3, c + 14, y - 1, "J");
    A(back + 1, s + 2, c + 4, y); A(front, s + 3, c + 12, y);
  } else if (f === T.bite || f === T.jam || f === T.biteHole || f === T.sugar) {
    const x = hx + 4, y = hy + 3;
    A(back, s + 2, c - 6, HH - 3);
    pzAt(g, x, y, 0, false);
    rect(g, x - 1, y + 1, x, y + 2, "s");
    A(front, s + 3, x + 2, y + 4);
  } else if (f === T.push) { A(back, s + 2, c - 6, HH - 3); A(front, s + 1, c + 15, HH - 4); rect(g, c + 15, HH - 6, c + 16, HH - 3, "s"); }
  else if (f === T.knife || f === T.cut) {
    const up = f === T.knife, y = up ? s - 1 : HH - 13, x = up ? c + 11 : c + 4;
    A(back, s + 2, c - 6, HH - 3); A(front, s + 2, x, y);
    if (up) { rect(g, x + 1, y - 7, x + 2, y - 1, "I"); px(g, x + 1, y - 8, "x"); } else { rect(g, x, y + 2, x + 1, y + 8, "I"); rect(g, x, y + 2, x, y + 8, "x"); }
  } else if (f === T.reach) {
    const x = arms ? c + 4 : c + 17, y = arms ? HH - 11 : HH - 7;
    A(back, s + 2, c - 6, HH - 3); A(front, s + 2, x, y); px(g, x + 2, y + 1, "s"); px(g, x + 2, y + 2, "s");
  }
  if (arms) return out(g);
  headOn(g, hx, hy, { hair: o.hair, long: o.long }, look, tilt, shut);
  if (f === T.holdJam) { rect(g, hx + 2, hy + 6, hx + 3, hy + 7, "J"); px(g, hx + 2, hy + 8, "J"); px(g, hx + 1, hy + 6, "n"); px(g, hx + 4, hy + 8, "n"); }
  if (f === T.jam || f === T.biteHole) {
    // jam onto the chin, sugar beside it; (the old man's bite loses nothing)
    if (f === T.jam) {
      const x = hx + 4, y = hy + 3;
      rect(g, x + 6, y + 1, x + 8, y + 3, "J"); px(g, x + 7, y + 4, "J"); px(g, x + 8, y, "n"); px(g, x + 9, y + 3, "n");
      rect(g, hx + 2, hy + 6, hx + 3, hy + 7, "J"); px(g, hx + 2, hy + 8, "J"); px(g, hx + 1, hy + 6, "n"); px(g, hx + 4, hy + 8, "n"); px(g, hx, hy + 7, "n");
    } else { px(g, hx + 3, hy + 6, "n"); px(g, hx + 1, hy + 6, "n"); }
  }
  if (f === T.sugar) { rect(g, hx - 1, hy + 1, hx + 4, hy + 1, "n"); rect(g, hx + 3, hy + 2, hx + 4, hy + 5, "n"); px(g, hx - 1, hy + 4, "n"); rect(g, hx, hy + 5, hx + 1, hy + 6, "n"); px(g, hx + 1, hy + 2, "n"); }
  return out(g);
}
const homeSheet = (who) => Array.from({ length: NT }, (_, f) => atHome(HOME[who], f));
const armSheet = () => ARMS.map((k) => atHome(HOME.mother, T[k], true));

// ---- the box, the things
// The box carried or handed over: flat, white, a string round it. 0 tied, 1 the string loose, 2 the lid open.
const carriedBox = (k) => {
  const g = grid(17, 14); // shut it fills 13 of them; open, the two pączki stand clear of its ends
  if (k < 2) {
    rect(g, 0, 7, 12, 13, "W"); hl(g, 0, 12, 9, "X"); hl(g, 0, 12, 13, "X");
    if (k === 0) { hl(g, 0, 12, 11, "q"); rect(g, 6, 7, 6, 13, "q"); px(g, 5, 6, "q"); px(g, 7, 6, "q"); }
    else { line(g, 2, 7, 0, 13, "q"); line(g, 10, 7, 12, 13, "q"); }
  } else {
    rect(g, 0, 2, 16, 10, "X"); hl(g, 0, 16, 2, "W");
    pzAt(g, 2, 7); pzAt(g, 9, 7);
    rect(g, 0, 11, 16, 13, "W"); hl(g, 0, 16, 13, "X");
  }
  return out(g);
};
// The box on the table (29 x 18, its foot on the table). 0 shut, 1 the lid half up, 2 six, 3 three, 4 one, 5 in three pieces, 6 empty.
const TB = { shut: 0, half: 1, six: 2, three: 3, one: 4, cut: 5, empty: 6, two: 7 };
const tableBox = (k) => {
  const g = grid(29, 18);
  if (k === 0) { rect(g, 4, 11, 24, 17, "W"); hl(g, 4, 24, 13, "X"); hl(g, 4, 24, 15, "q"); rect(g, 14, 11, 15, 17, "q"); px(g, 13, 10, "q"); px(g, 16, 10, "q"); return out(g); }
  if (k === 1) { for (let y = 9; y <= 11; y++) hl(g, 4 + (11 - y), 24 + (11 - y), y, y === 9 ? "X" : "W"); rect(g, 4, 12, 24, 17, "W"); hl(g, 4, 24, 12, "h"); return out(g); }
  rect(g, 1, 2, 27, 4, "W"); hl(g, 1, 27, 2, "X"); // the lid, laid back behind
  rect(g, 1, 5, 27, 15, "X"); // inside the box
  rect(g, 1, 15, 27, 17, "W"); hl(g, 1, 27, 17, "X");
  const row = (y) => [4, 12, 20].forEach((x) => pzAt(g, x, y));
  if (k === 2) { row(6); row(11); }
  if (k === 3) row(11);
  if (k === 4) pzAt(g, 12, 11);
  // one pączek in three, at two strokes of the knife: its two round ends and the middle
  const piece = (x, from, wide, face) => {
    const has = (dx, dy) => dx >= 0 && dx < wide && PZ_ROWS[dy] != null && PZ_ROWS[dy][from + dx] !== ".";
    for (let dy = -1; dy <= 4; dy++) for (let dx = -1; dx <= wide; dx++) {
      if (has(dx, dy)) px(g, x + dx, 11 + dy, face != null && dx === face && dy > 0 && dy < 3 ? "J" : PZ_ROWS[dy][from + dx]);
      else if ([[-1, 0], [1, 0], [0, -1], [0, 1]].some(([a, b]) => has(dx + a, dy + b))) px(g, x + dx, 11 + dy, "h");
    }
  };
  if (k === 5) { piece(7, 0, 2, 1); piece(13, 2, 2, 0); piece(19, 4, 2, 0); }
  if (k === 7) { piece(8, 0, 2, 1); piece(14, 2, 4, 0); }
  if (k === 6) { for (let x = 3; x < 26; x++) { px(g, x, 14 - (x % 3 === 0 ? 1 : 0), "n"); px(g, x, 12 + (x % 4 === 1 ? 0 : 2), "n"); } }
  return out(g);
};
const SUGAR = [[".n...n....n..n....n.......n...n..n....n..n...n..", "nnn.nnn..nn.nnn..nnnn..n.nnn.nn.nnnn..nnn.nn.nnn"]];
// the kitchen table with its cloth, a window behind (the weather in it): 0 day, 1 dusk, 2 night, 3 rain, 4 snow, 5 fog
const kitchen = (w) => {
  const g = grid(86, 44);
  const sky = ["g", "O", "V", "f", "z", "x"][w];
  rect(g, 42, 6, 63, 26, "q"); rect(g, 44, 8, 61, 24, sky); rect(g, 52, 8, 53, 24, "q"); rect(g, 44, 15, 61, 16, "q"); hl(g, 40, 65, 27, "h");
  if (w === 1) rect(g, 44, 21, 61, 24, "r");
  if (w === 2) { px(g, 47, 11, "y"); px(g, 58, 12, "n"); px(g, 56, 21, "n"); rect(g, 47, 20, 48, 21, "L"); }
  if (w === 3) for (let x = 45; x < 61; x += 3) for (let y = 9; y < 23; y += 4) { px(g, x + (y % 2), y, "g"); px(g, x + (y % 2), y + 1, "g"); }
  if (w === 4) { for (let x = 45; x < 61; x += 3) for (let y = 9; y < 22; y += 3) px(g, x + (y % 3), y, "n"); rect(g, 44, 23, 61, 24, "n"); }
  if (w === 5) for (let y = 9; y < 24; y += 3) hl(g, 44, 61, y, "W");
  rect(g, 3, 29, 66, 30, "q");
  for (let y = 31; y <= 41; y++) for (let x = 4; x <= 65; x++) px(g, x, y, ((x >> 2) + (y >> 2)) % 2 ? "m" : "W");
  rect(g, 6, 42, 8, 43, "h"); rect(g, 61, 42, 63, 43, "h");
  return out(g);
};
// The bakery (64 x 46): brick, one wide lit window with trays, the door with its bell. st: door shut/ajar/open, bell, the window's work 0..4.
const BW = 58, BH = 58, WY = 8, DY = 12; // WY: how far the window stands down; DY: how much deeper the door reaches
function bakery(door, win, bell, lit) {
  const g = grid(BW + 8, BH);
  for (let y = 0; y < BH; y++) for (let x = 0; x < BW; x++) px(g, x, y, y % 4 === 3 || (x + (y >> 2) * 3) % 7 === 0 ? "j" : "i");
  hl(g, 0, BW - 1, 0, "X"); hl(g, 0, BW - 1, 1, "W"); hl(g, 0, BW - 1, 2, "h");
  // the window
  rect(g, 2, 13 + WY, 36, 38 + WY, "h"); rect(g, 4, 15 + WY, 34, 36 + WY, lit ? "L" : "E");
  // trays on their shelves: they add up to three
  const trays = win === 0 ? 3 : win < 3 ? 1 : win < 5 ? 2 : 3;
  const tray = (x, y) => { rect(g, x, y - 5, x + 14, y - 1, "q"); hl(g, x, x + 14, y, "I"); for (let i = 0; i < 2; i++) pzAt(g, x + 1 + i * 7, y - 4); };
  if (trays > 0) tray(4, 35 + WY);
  if (trays > 1) tray(20, 35 + WY);
  if (trays > 2) tray(4, 24 + WY);
  if (win > 0) { // the baker at work behind the glass, round in her apron
    const c = win % 2 ? 22 : 23;
    rect(g, c - 6, 24 + WY, c + 5, 30 + WY, "g"); rect(g, c - 4, 25 + WY, c + 3, 30 + WY, "W");
    headOn(g, c, 17 + WY, { hair: "a", hat: "cap" }, win % 2 ? 1 : -1);
    if (win % 2) {
      armTo(g, c - 6, 25 + WY, c - 9, 28 + WY, "g", 0.3); armTo(g, c + 5, 25 + WY, c + 7, 28 + WY, "g", 0.3); hl(g, c - 11, c + 11, 31 + WY, "I");
      for (const x of [c - 11, c - 3, c + 5]) pzAt(g, x, 27 + WY);
      rect(g, c - 12, 29 + WY, c - 11, 31 + WY, "s"); rect(g, c + 10, 29 + WY, c + 11, 31 + WY, "s");
    } else { armTo(g, c - 6, 25 + WY, c - 8, 21 + WY, "g", 0.3); armTo(g, c + 5, 25 + WY, c + 7, 29 + WY, "g", 0.3); }
  }
  rect(g, 2, 38 + WY, 36, 39 + WY, "X"); rect(g, 19, 15 + WY, 19, 36 + WY, "h");
  // the door
  rect(g, 40, 10, 55, 45 + DY, "h");
  if (door === 0) { rect(g, 42, 12, 53, 45 + DY, "C"); rect(g, 44, 16, 51, 34, lit ? "L" : "E"); rect(g, 47, 16, 48, 34, "h"); px(g, 51, 42, "y"); px(g, 51, 43, "y"); }
  else {
    rect(g, 42, 12, 53, 45 + DY, lit ? "L" : "E");
    if (door === 1) {
      // the leaf half across the doorway, the baker leaning out past the frame, one finger up
      rect(g, 42, 12, 47, 45 + DY, "C"); rect(g, 43, 16, 46, 34, lit ? "L" : "E"); rect(g, 47, 12, 47, 45 + DY, "h");
      rect(g, 48, 37 + DY, 53, 45 + DY, "g");
      for (let y = 30; y <= 37; y++) { const d = Math.round((37 - y) / 2.5); hl(g, 49 + d, 55 + d, y + DY, "g"); } // bent from the hips
      rect(g, 49, 37 + DY, 54, 43 + DY, "W");
      headOn(g, 56, 22 + DY, { hair: "a", hat: "cap" }, 1);
      rect(g, 53, 29 + DY, 58, 31 + DY, "g");
      armTo(g, 57, 33 + DY, 60, 31 + DY, "g", 0.3); rect(g, 60, 28 + DY, 63, 32 + DY, "s"); rect(g, 61, 19 + DY, 62, 27 + DY, "s"); hl(g, 60, 63, 30 + DY, "t");
    } else { rect(g, 42, 12, 43, 45 + DY, "C"); }
  }
  // the bell over the door
  const bx = 55 + bell;
  hl(g, 53, 57, 3, "h"); px(g, bx, 4, "h"); rect(g, bx - 1, 5, bx + 1, 6, "y"); hl(g, bx - 2, bx + 2, 7, "y"); hl(g, bx - 3, bx + 3, 8, "Z"); px(g, bx + 2 * bell, 9, "y");
  rect(g, 38, 44 + DY, 57, 45 + DY, "X");
  return out(g);
}
const HOUSE_KEYS = [[0, 0, 0], [1, 0, 0], [2, 0, -1], [2, 0, 1], [0, 1, 0], [0, 2, 0], [0, 3, 0], [0, 4, 0], [2, 0, 0], [0, 5, 0], [0, 6, 0]];
const HK = { shut: 0, ajar: 1, ring: 2, ring2: 3, bake: 4, open: 8, full: 9 };
// the striped awning over the door and the two first places; k 1 flapping
const awning = (k, snow) => {
  const g = grid(62, 14);
  for (let x = 0; x < 62; x++) {
    const ch = (x >> 2) % 2 ? "W" : "m", lift = k ? Math.round(2 * Math.sin((x / 62) * 7)) : 0;
    for (let y = 3; y <= 8; y++) px(g, x, y - (x > 6 ? lift : 0), ch);
    if ((x % 4) !== 0 && (x % 4) !== 3) px(g, x, 9 - (x > 6 ? lift : 0), ch);
    if (snow) { px(g, x, 2 - (x > 6 ? lift : 0), "n"); if (x % 3) px(g, x, 1 - (x > 6 ? lift : 0), "n"); }
  }
  return out(g);
};
const BREATH = [[".zzz.", "zWWWz", ".zzz."]];
const CURL = [["..WW..", ".WW...", ".WW...", "..WW..", "...WW.", "...WW.", "..WW..", ".WW..."]];
const FOG = (() => {
  const g = grid(72, 36);
  for (const [cx, cy, rx, ry] of [[50, 9, 18, 6], [34, 19, 20, 7], [58, 20, 16, 9], [22, 29, 19, 6], [52, 30, 22, 6]]) {
    for (let y = cy - ry; y <= Math.min(35, cy + ry); y++) for (let x = cx - rx; x <= Math.min(71, cx + rx); x++) {
      const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
      if (d < 0.5) g[y][x] = d < 0.2 || g[y][x] === "W" ? "W" : "x";
      else if (d <= 1 && (x + y) % 2 === 0 && g[y][x] === ".") g[y][x] = "x";
    }
  }
  return out(g);
})();
const art = (frames, o) => ({ frames, pal: PZ_PAL, ...o });
const OUT_WHO = ["oldman", "mother", "boy", "woman", "young", "newcomer"];
const figureArt = () => {
  const all = {};
  for (const who of OUT_WHO) for (const w of WEATHERS) for (const cold of [false, true]) all[sheetName(who, w, cold)] = art(Array.from({ length: NF }, (_, f) => f), { who, w, cold });
  return all;
};
// (each sheet is drawn here, painted on its first use)
const ART = {
  ...Object.fromEntries(Object.entries(figureArt()).map(([k, v]) => [k, art(sheet(v.who, v.w, v.cold))])),
  baker: art(sheet("baker", "", false)), pjBoy: art(sheet("pjBoy", "", false)), pjMan: art(sheet("pjMan", "", false)),
  homeOldman: art(homeSheet("oldman")), homeMother: art(homeSheet("mother")), homeBoy: art(homeSheet("boy")), homeArms: art(armSheet()),
  box: art([0, 1, 2].map(carriedBox)), tableBox: art([0, 1, 2, 3, 4, 5, 6, 7].map(tableBox)),
  sugar: art(SUGAR, { ring: false }), kitchen: art([0, 1, 2, 3, 4, 5].map(kitchen)),
  house: art(HOUSE_KEYS.map(([d, w, b]) => bakery(d, w, b, false))), houseLit: art(HOUSE_KEYS.map(([d, w, b]) => bakery(d, w, b, true))),
  awning: art([awning(0, false), awning(1, false)]), awningSnow: art([awning(0, true), awning(1, true)]),
  flap: art([["GGG..........", "GGGGGG.......", "GGGGGGGGG....", "GGGGGGGGGGG..", "GGGGGGGGGGGy.", "HHHHHHHHHHHH."]]),
  drape: art([["GGGG...........", "GGGGGGG........", ".HGGGGGGGGss...", "..HHHHGGGGsss..", "......HHHHss..."]]),
  breath: art(BREATH, { ring: false }), curl: art(CURL), fog: art([FOG], { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the plan
const SCENE_AT = ["oven", "line", "box", "bite", "last", "sugar"];
const obj = (v) => (v && typeof v === "object" ? v : {});
function plan(ctx, st) {
  const s = obj(st), c = cell(ctx), f = ctx.family, band = ctx.band;
  let scene = SCENE_AT[c];
  if (scene === "box" && (s.morning | 0) % 2) scene = "line";
  const rain = f === "rain" || f === "storm", snow = f === "snow", hot = band === "hot" && !rain && !snow;
  const windy = !rain && !snow && !hot && windOf(ctx) >= 2;
  return {
    scene,
    weather: hot ? "hot" : f === "storm" ? "storm" : rain ? "rain" : snow ? "snow" : windy ? "wind" : "",
    rain, storm: f === "storm", snow, hot, windy, fog: f === "fog", cold: band === "freezing",
    lit: ctx.phase === "night" || ctx.phase === "dusk" || ctx.phase === "dawn" || f === "fog",
    window: f === "snow" ? 4 : rain ? 3 : f === "fog" ? 5 : ctx.phase === "night" ? 2 : ctx.phase === "dusk" ? 1 : 0,
    // the pączki in the box as a home scene opens
    pz: scene === "bite" ? (s.bites ? 3 : 6) : scene === "last" ? 1 : 0,
  };
}
// the scenes of a phase in their order, the one that opens first
const sceneOf = (ctx) => [...new Set([0, 1].map((morning) => plan(ctx, { morning }).scene))];
// The stage on a card w px wide (pure): the line's places from the card's left, the door; null when too narrow.
const DOOR = 98, FIRST = 134; // px from the card's left: the door's middle, the first place
function lineOn(w, rain = false) {
  if (w < 200) return null;
  const n = w < 260 ? 2 : 5, gap = n === 2 ? 40 : Math.max(26, Math.min(rain ? 34 : 40, Math.floor((w - FIRST - 16) / 4)));
  return { n, gap, door: DOOR, spots: Array.from({ length: n }, (_, i) => FIRST + i * gap), end: Math.min(w - 36, FIRST + n * gap + 6) };
}
const ORDER = ["oldman", "mother", "boy", "woman", "young"];
const lineOf = (n, scene) => (n === 5 ? ORDER : scene === "line" ? ["mother", "boy"] : ["oldman", "boy"]);

// ---- the bakery and the table on their cards
const HOUSE_W = 208, HOUSE_H = 120, HOME_W = 176, HOME_H = 92;
function houseHtml(S, D, h) {
  const sp = D.lit ? S.houseLit : S.house, aw = D.snow ? S.awningSnow : S.awning, top = h - sp.h;
  const glow = D.lit ? steadyGlowHtml(44, 40, top + 68, { opacity: 0.55 }) + steadyGlowHtml(30, DOOR - 4, top + 64, { opacity: 0.5 }) : "";
  return glow + frameHtml(sp, D.f, 0, top, { attrs: "data-house" }) + frameHtml(aw, 0, 76, top + 14, { attrs: "data-awning" });
}
function cardFor(run, need, room) {
  return pickCard(DECOR.forPass(run.owner), need, { room, own: ownCard(run), spot: { w: need, up: room } });
}
// The window's decoration for the scene: the bakery or the kitchen, else null (the bottom of the screen).
function stageFor(X) {
  const { run, S, P } = X, H = run.pz, kind = P.scene === "bite" || P.scene === "last" || P.scene === "sugar" ? "kitchen" : "bakery";
  if (H.d && (H.d.dead || H.kind !== kind || !firstBox(H.d))) { if (!H.d.dead) DECOR.retire(H.d); H.d = null; }
  const data = kind === "bakery" ? { f: P.scene === "oven" ? HK.bake : HK.shut, lit: P.lit || P.scene === "oven", snow: P.snow, storm: P.storm } : { f: P.window };
  if (H.d) {
    const d = H.d;
    if (data.f !== d.data.f) fadeFrame(run, d, data.f, 700).catch(() => {});
    if (Object.entries(data).some(([k, v]) => k !== "f" && d.data[k] !== v)) { Object.assign(d.data, data, { f: d.data.f }); DECOR.redraw(d); }
    return d;
  }
  const w = kind === "bakery" ? HOUSE_W : HOME_W, h = kind === "bakery" ? HOUSE_H : HOME_H;
  const c = cardFor(run, 200, h);
  if (!c) return null;
  H.kind = kind;
  H.d = run.decorate({
    id: kind, zone: "top-left", w, h, inset: 0, sink: 2, slide: false, data,
    pick: onCardEl(c.el), grow: (b) => fadeIn(b, 500), leave: fadeOut,
    draw: (box) => {
      if (kind === "kitchen") { box.el.innerHTML = frameHtml(S.kitchen, box.data.f, 0, box.h - S.kitchen.h, { attrs: "data-kitchen" }); return; }
      box.el.innerHTML = houseHtml(S, box.data, box.h);
      if (box.data.storm) run.loop(box.el.querySelector("[data-awning] img"), S.awning.w, 500, 2);
    },
  });
  return H.d;
}
const house = (X, f) => (X.H.d && !X.H.d.dead ? $(fadeFrame(X.run, X.H.d, f, 350).then((ok) => ok && !X.C.halted)) : Promise.resolve(true));

// ---- the people
const WHO = { queue: { name: "queue" }, baker: { name: "baker" }, family: { name: "family" }, box: { name: "box" }, fog: { name: "fog" } };
const sheetFor = (X, who, w = X.P.weather) => X.S[sheetName(who, w === "snow" ? "snow1" : w, X.P.cold)];
function figureOf(X, sp, group, who, look = X.look) {
  const { C, run } = X;
  const a = C.actor(sp, WHO[group].name, { dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, glow: 52, brow: [6, sp.h - 56] }) });
  a.el.dataset.who = who;
  a.carry = F.walk;
  a.el.style.opacity = "0";
  return a;
}
const person = (X, who) => figureOf(X, sheetFor(X, who), "queue", who);
const fade = (X, a, to, ms = 500, from = +(a.el.style.opacity || 1)) => $(X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms));
function stand(X, a, x, y, d, f, op = 1) {
  X.C.place(a, x, y, d);
  X.C.pose(a, f, d);
  return fade(X, a, op, 500, 0);
}
// one wind over the whole scene: the scarf streams to the right whichever way its wearer faces
function facing(X, a, d) {
  const w = X.P.storm ? "storm" : X.P.windy ? "wind" : "";
  if (w) X.C.swap(a, sheetFor(X, a.el.dataset.who, d > 0 ? `${w}f` : w));
}
const wait = (X, ms) => $(X.C.wait(ms));
const walk = (X, a, x, speed) => $(X.C.walk(a, X.g, x, speed));
// A breath at the mouth, about 10 x 6 px with a blue-grey edge. It lives on
// its figure (so it goes along with a walker and fades with it), on the side
// the face looks to: aim() puts it there again at every new pose.
const HEAD_X = { [F.step]: -1, [F.lean]: 7, [F.sigh]: 2, [F.turn]: -2, [F.sniff]: 2, [F.drape]: 3, [F.bend]: 4 }; // the head, cells off the middle
function aim(a) {
  const puffs = a.el.querySelectorAll("[data-breath]");
  if (!puffs.length) return;
  const d = /scaleX\(-1\)/.test(a.el.fl.style.transform) ? -1 : 1;
  const m = /translateX\((-?[\d.]+)px\)/.exec(a.strips[0].style.transform), f = m ? Math.round(-m[1] / a.w) : 0;
  const face = f === F.turn ? -d : d; // looking back over the shoulder
  const x = a.w / 2 + d * 2 * (HEAD_X[f] || 0) + face * 14;
  const low = [F.sit, F.sleep, F.nose, F.wake].includes(f) ? 42 : null; // on the chair the mouth is lower
  for (const p of puffs) p.style.transform = `translate(${x}px,${low ?? p.dataset.breath}px) scaleX(${face})`;
}
function puffOf(X, a, dy) {
  if (!shown(a.el)) return;
  const y = dy != null ? dy : a.h - 2 * (PEOPLE[a.el.dataset.who].tall - 9), box = document.createElement("div");
  box.dataset.breath = Math.round(y);
  box.style.cssText = "position:absolute;left:0;top:0";
  a.el.appendChild(box);
  aim(a);
  rise(X.run, box, X.S.breath, 0, 0, { dx: 7, up: 12, ms: 1400, clear: false });
  X.run.sleep(1500).then(() => box.remove());
}
function breathe(X, a) {
  if (!X.P.cold) return;
  let n = Math.random() * 14 | 0;
  follow(X.run, a.el, () => { if (++n % 14 === 0) puffOf(X, a); }, 100).catch(() => {});
}
// How a figure waits: a hand on the hood in a storm, hands under the arms in the frost, else foot to foot.
const idle = (X, who) => (X.P.storm ? F.hold : X.P.cold ? F.hug : who === "boy" && X.P.hot ? F.fan : F.stand);
function waitPose(X, a, k = 0) {
  const who = a.el.dataset.who, f = idle(X, who);
  if (f === F.stand) X.C.pose(a, { from: F.stand, n: 2, ms: 1000 + k * 130 }, a.d);
  else if (f === F.fan) X.C.pose(a, { from: F.fan, n: 2, ms: 520 }, a.d);
  else X.C.pose(a, f, a.d);
}
// the box pinned in a figure's arms (in the rain, under a coat flap; in wind, the arms over it)
const boxAt = (who) => [22, 2 * (PH - PEOPLE[who].tall + (PEOPLE[who].kid ? 14 : 17)) - 28];
function giveBox(X, a, k = 0) {
  const [x, y] = boxAt(a.el.dataset.who);
  return wearFrame(a.el, X.S.box, x, y, "box", k);
}
function carry(X, a) {
  a.carry = X.P.windy || X.P.storm ? F.drapeWalk : F.carryWalk;
  X.C.pose(a, X.P.windy || X.P.storm ? F.drape : F.carry, a.d);
}
function underCoat(X, a) {
  if (!X.P.rain) return;
  const [x, y] = boxAt(a.el.dataset.who);
  wearFrame(a.el, X.S.flap, x - 2, y + 8, "flap", 0);
}
// wind and storm: both arms laid over the lid
function overLid(X, a) {
  if (!X.P.windy && !X.P.storm) return;
  const [x, y] = boxAt(a.el.dataset.who);
  wearFrame(a.el, X.S.drape, x - 4, y + 10, "drape", 0);
}
// the fog that takes the end of the line
function fogOn(X, x, y) {
  if (!X.P.fog) return;
  const a = X.C.actor(X.S.fog, WHO.fog.name);
  a.el.style.zIndex = "3";
  a.el.style.opacity = "0";
  X.C.place(a, x, y + 2, 1);
  fade(X, a, 0.45, 900, 0).catch(() => {});
}
const fogFade = (X, i, n) => (!X.P.fog || i < n - 3 ? 1 : i === n - 1 ? 0.3 : i === n - 2 ? 0.55 : 0.8);
// Snow grows on those who stand.
function snowGrows(X, list) {
  if (!X.P.snow) return;
  X.C.wait(3000).then((ok) => { if (ok) for (const a of list) if (a.el.isConnected) X.C.swap(a, sheetFor(X, a.el.dataset.who, "snow2")); }).catch(() => {});
}
// The line at its places; → the figures, front first.
async function lineUp(X, who, spots, off = 0) {
  const list = who.map((w) => person(X, w));
  await Promise.all(list.map((a, i) => stand(X, a, X.x + spots[i] + off, X.g.y, -1, idle(X, who[i]), fogFade(X, i, list.length))));
  list.forEach((a, i) => { waitPose(X, a, i); breathe(X, a); });
  return list;
}
const fadeAll = (X, list) => Promise.all(list.filter((a) => a.el.isConnected).map((a) => fade(X, a, 0, 500)));

// ---- the scenes at the bakery
const SCENES = {
  // the small hours: tray after tray in the window; the old man asleep on his chair wakes at the smell
  oven: async (X) => {
    const { C, run, S } = X, L = X.L;
    const man = person(X, "oldman");
    await stand(X, man, X.x + L.spots[0] + 8, X.g.y, -1, F.sleep);
    breathe(X, man);
    snowGrows(X, [man]);
    const baking = (async () => {
      for (let i = 0; i < 9; i++) { await wait(X, 1500); await house(X, i < 3 ? HK.bake + i + 1 : HK.full + (i % 2)); }
    })();
    baking.catch(() => {});
    const curl = () => rise(run, run.stage, S.curl, X.x + L.door + 12, X.g.y - 30, { dx: 22, up: 16, ms: 2400, op: 1 });
    await wait(X, 4000);
    for (let i = 0; i < 4; i++) { curl(); await wait(X, 900); }
    C.pose(man, F.nose);
    for (let i = 0; i < 3; i++) { curl(); await wait(X, 1100); }
    C.pose(man, F.wake);
    await wait(X, 4200);
    await baking;
    await fadeAll(X, [man]);
  },
  // the line: foot to foot, the young man leans out; one finger at the door, a sigh; the coat, and a step up
  line: async (X) => {
    const { C, D } = X, L = X.L, who = lineOf(L.n, "line");
    fogOn(X, X.x + L.spots[L.n - 1] + 14, X.g.y);
    const list = await lineUp(X, who, L.spots, 10), by = (w) => list[who.indexOf(w)];
    snowGrows(X, list);
    await wait(X, 2000);
    const young = by("young"), woman = by("woman");
    if (young) {
      C.pose(young, F.lean);
      await wait(X, 2600);
      waitPose(X, young, 4);
    }
    if (X.P.snow && young && woman) { // her shoulder brushed clean, and white again
      await wait(X, 1800);
      C.pose(young, { from: F.brush, n: 2, ms: 500 }, -1);
      await wait(X, 900);
      C.swap(woman, sheetFor(X, "woman", "snowc"));
      await wait(X, 1100);
      waitPose(X, young, 4);
      await wait(X, 2200);
      C.swap(woman, sheetFor(X, "woman", "snow2"));
    } else await wait(X, 2500);
    // one more minute
    await house(X, HK.ajar);
    await wait(X, 2200);
    for (const a of list) if (a.el.dataset.who !== "boy" || !X.P.hot) C.pose(a, F.sigh);
    await wait(X, 250);
    if (!X.P.hot) for (const a of list) puffOf(X, a, a.h - 2 * (PEOPLE[a.el.dataset.who].tall - (a.el.dataset.who === "oldman" ? 14 : 11)));
    await wait(X, 2000);
    await house(X, HK.shut);
    list.forEach((a, i) => waitPose(X, a, i));
    await wait(X, 1500);
    const mom = by("mother"), boy = by("boy");
    if (mom && boy && !X.P.hot) {
      C.pose(mom, F.open);
      await wait(X, 900);
      boy.el.style.zIndex = "2";
      boy.carry = F.walk;
      await walk(X, boy, mom.x - 1, 40);
      C.pose(boy, F.stand, -1);
      await wait(X, 300);
      C.pose(mom, F.inside);
      await fade(X, boy, 0, 300);
      await wait(X, 1400);
    }
    // the whole line moves up one step, all at once
    await Promise.all(list.filter((a) => a !== boy || !mom || X.P.hot).map((a) => {
      const coat = a === mom && boy && !X.P.hot; // she steps with him still in her coat
      a.carry = coat ? F.insideWalk : F.walk;
      return walk(X, a, a.x - 10, 24).then(() => { if (coat) C.pose(a, F.inside, -1); else waitPose(X, a, list.indexOf(a)); });
    }));
    await wait(X, 4500);
    diaryMark(D, "morning", (D.st.morning | 0) + 1);
    await fadeAll(X, list);
  },
  // the box: over the doorstep, past the line, the lid opened for the boy, a new one at the back
  box: async (X) => {
    const { C, D } = X, L = X.L, who = lineOf(L.n, "box");
    fogOn(X, X.x + L.spots[L.n - 1] + 14, X.g.y);
    const list = await lineUp(X, who, L.spots), by = (w) => list[who.indexOf(w)];
    const man = by("oldman"), boy = by("boy"), rest = list.filter((a) => a !== man);
    snowGrows(X, rest);
    await wait(X, 1200);
    const baker = figureOf(X, X.S.baker, "baker", "baker");
    await house(X, HK.ring);
    C.place(baker, X.x + L.door + 4, X.g.y, 1);
    C.pose(baker, F.carry, 1);
    const held = giveBox(X, baker);
    await fade(X, baker, 1, 400, 0);
    for (let i = 0; i < 4; i++) { await house(X, i % 2 ? HK.ring : HK.ring2); }
    await house(X, HK.open);
    // he steps up, both pairs of hands on the box, and it is his
    man.el.style.zIndex = "2";
    man.carry = F.walk;
    await walk(X, man, baker.x + 36, 30);
    C.pose(man, F.carry, -1);
    await wait(X, 700);
    giveBox(X, man);
    held.remove();
    C.pose(baker, F.stand, 1);
    await wait(X, 700);
    await fade(X, baker, 0, 400);
    await house(X, HK.shut);
    // he turns, and walks past the whole line
    man.d = 1;
    facing(X, man, 1);
    underCoat(X, man);
    carry(X, man);
    overLid(X, man);
    await wait(X, 600);
    const speed = Math.max(34, (L.end - FIRST) / 4.5);
    const turns = rest.map((a) => X.C.wait(Math.max(0, ((a.x - man.x - 14) / speed) * 1000)).then((ok) => { if (ok) { C.pose(a, F.turn, -1); puffOf(X, a); } }));
    Promise.all(turns).catch(() => {});
    // the front two close up behind him, leaving room beside the boy
    const up = boy && L.n === 5 ? [by("mother"), boy] : [];
    const closing = Promise.all(up.map((a) => C.wait(1400).then(async (ok) => {
      if (!ok) return;
      await walk(X, a, a.x - L.gap, 30);
      C.pose(a, F.turn, -1);
    })));
    closing.catch(() => {});
    await walk(X, man, X.x + L.end, speed);
    carry(X, man);
    await wait(X, 900);
    await closing;
    // back to the boy
    const spot = L.n === 5 ? X.x + L.spots[2] + 10 : Math.min(boy.x + 48, X.x + L.end);
    if (L.n !== 5 && boy && boy.x > spot - 46) { // on a narrow card the boy steps back first, clear of the box
      boy.d = -1;
      facing(X, boy, -1);
      await walk(X, boy, spot - 46, 30);
      waitPose(X, boy, 2);
    }
    if (spot < man.x) facing(X, man, -1);
    await walk(X, man, spot, 34);
    facing(X, man, -1);
    man.d = -1;
    C.pose(man, F.untie, -1);
    if (boy) { boy.d = 1; facing(X, boy, 1); C.pose(boy, F.stand, 1); }
    await wait(X, 1100);
    const boxes = () => man.el.querySelector('[data-look="box"] img');
    const lid = (k) => setFrame(boxes().closest('[data-look="box"]'), X.S.box, k);
    for (const e of man.el.querySelectorAll('[data-look="flap"],[data-look="drape"]')) e.remove();
    lid(1);
    await wait(X, 900);
    C.pose(man, F.carry, -1);
    lid(2);
    if (boy) {
      boy.el.style.zIndex = "2";
      await walk(X, boy, man.x - 46, 30);
      C.pose(boy, F.sniff, 1);
      await wait(X, 800);
      C.pose(boy, F.bend, 1);
      await wait(X, 2400);
      C.pose(boy, F.sniff, 1);
      await wait(X, 800);
    } else await wait(X, 3000);
    lid(1); // the lid down, then the string tied again
    await wait(X, 800);
    lid(0);
    underCoat(X, man);
    overLid(X, man);
    // he goes on; the line closes up and a new one joins at the back
    if (boy) { facing(X, boy, Math.sign(X.x + L.spots[1] - boy.x) || -1); await walk(X, boy, X.x + L.spots[1], 30); facing(X, boy, -1); boy.d = -1; waitPose(X, boy, 2); }
    facing(X, man, 1);
    man.d = 1;
    carry(X, man);
    const going = walk(X, man, X.x + L.end, 40).then(() => fade(X, man, 0, 500));
    going.catch(() => {});
    rest.forEach((a, i) => waitPose(X, a, i + 1));
    await going;
    if (L.n === 5) {
      await Promise.all([by("woman"), by("young")].map((a, i) => walk(X, a, X.x + L.spots[2 + i], 30).then(() => waitPose(X, a, i))));
    } else { facing(X, boy, -1); await walk(X, boy, X.x + L.spots[0], 30).then(() => waitPose(X, boy, 0)); }
    if (L.n === 5) await Promise.all([by("mother"), boy].map((a, i) => (a.d = -1, waitPose(X, a, i), true)));
    const nu = person(X, "newcomer"), at = L.n === 5 ? 4 : 1;
    await stand(X, nu, X.x + L.end, X.g.y, -1, F.stand, fogFade(X, at, L.n));
    await walk(X, nu, X.x + L.spots[at], 30);
    waitPose(X, nu, 3);
    breathe(X, nu);
    await wait(X, 2000);
    diaryMark(D, "morning", (D.st.morning | 0) + 1);
    await fadeAll(X, [...rest, nu]);
  },
};

// ---- at home
// The family behind the table (the boy and the old man on a narrow card), the box before them.
const SEAT = { oldman: -36, mother: 0, boy: 36 };
async function seated(X, pzFrame, apart = 0) { // apart: the two ends sit further out, their pączki clear of the box
  const { C, S, P } = X, three = X.w >= 260;
  const cx = X.x + 70, y = X.g.y - 30;
  const make = (who, sp, d) => {
    const a = figureOf(X, sp, "family", who, X.look);
    return stand(X, a, cx + (three ? SEAT[who] : who === "boy" ? 30 : -30) + (who === "boy" ? apart : who === "oldman" ? -apart : 0), y, d, T.rest).then(() => a);
  };
  const [man, mom, boy] = await Promise.all([make("oldman", S.homeOldman, 1), three ? make("mother", S.homeMother, 1) : null, make("boy", S.homeBoy, -1)]);
  const box = C.actor(S.tableBox, WHO.box.name);
  box.el.style.opacity = "0";
  C.place(box, cx + 2, y, 1);
  C.pose(box, pzFrame, 1);
  await fade(X, box, 1, 400, 0);
  return { man, mom, boy, box, cx, y, three };
}
// The box changes (the lid, what is left): the new picture fades over the old.
function boxTo(X, box, f) {
  const old = box.el.querySelector("img.st");
  if (!old) return;
  const ghost = old.cloneNode(true);
  ghost.classList.remove("st");
  old.before(ghost);
  X.C.pose(box, f, 1);
  X.run.fx(ghost, [{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: "forwards" }).finished.then(() => ghost.remove(), () => ghost.remove());
}
const all = (list) => list.filter(Boolean);
Object.assign(SCENES, {
  bite: async (X) => {
    const { C, D } = X, again = !!D.st.bites;
    const { man, mom, boy, box } = await seated(X, again ? TB.three : TB.shut, 10);
    await wait(X, 900);
    // beat 1: the boy lifts the lid with both hands, all bend over it
    if (!again) {
      boy.el.style.zIndex = "2"; // his arms over the box
      C.pose(boy, T.lift);
      await wait(X, 1100);
      boxTo(X, box, TB.half);
      C.pose(boy, T.lid);
      await wait(X, 800);
      boxTo(X, box, TB.six);
      C.pose(boy, T.up);
      await wait(X, 900);
    }
    await wait(X, 500);
    for (const a of all([man, mom, boy])) C.pose(a, T.bend);
    await wait(X, 2600);
    // each takes one
    const takers = all(again ? [mom, boy] : [man, mom, boy]);
    for (const a of takers) C.pose(a, T.take);
    if (again) C.pose(man, T.rest); // the second time he has had enough
    diaryMark(D, "bites");
    boxTo(X, box, again ? TB.one : TB.three);
    await wait(X, 900);
    for (const a of takers) C.pose(a, T.hold);
    await wait(X, 800);
    // beat 2: her jam at the other end; he turns his, finds the hole, bites there, nods
    if (mom) {
      C.pose(mom, T.bite);
      await wait(X, 1100);
      C.pose(mom, T.jam);
      await wait(X, 2400);
      C.pose(mom, T.holdJam);
    }
    if (again) { // a hand on his belly, and no
      C.pose(man, { from: T.full, n: 2, ms: 700 });
      await wait(X, 3500);
    } else {
      C.pose(man, { from: T.turn, n: 4, ms: 1500 });
      await wait(X, 3300);
      C.pose(man, T.hole);
      await wait(X, 1500);
      C.pose(man, T.biteHole);
      await wait(X, 1800);
      for (let i = 0; i < 3; i++) { C.pose(man, T.nod); await wait(X, 450); C.pose(man, T.hold); await wait(X, 450); }
    }
    // beat 3: the boy looks from one to the other (up to her, across to him), bites, sugar to the eyebrows
    for (let i = 0; i < 2; i++) { C.pose(boy, mom ? T.lookUp : T.hold); await wait(X, 1000); C.pose(boy, T.lookOver); await wait(X, 1000); }
    C.pose(boy, T.bite);
    await wait(X, 1000);
    C.pose(boy, T.sugar);
    await wait(X, 4200);
    await fadeAll(X, all([man, mom, boy, box]));
  },
  // dusk: round and round the table, then the knife, and three hands for the middle piece
  last: async (X) => {
    const { C } = X;
    const { man, mom, boy, box, cx, y, three } = await seated(X, TB.one);
    const who = { mother: mom, oldman: man, boy };
    const at = { mother: cx + 2, oldman: cx - 20, boy: cx + 24 };
    let arms = null;
    if (mom) {
      mom.d = -1, C.pose(mom, T.rest, -1), (mom.el.style.zIndex = "1"), (box.el.style.zIndex = "2"), (man.el.style.zIndex = "3"), (boy.el.style.zIndex = "3");
      arms = C.actor(X.S.homeArms, WHO.box.name);
      arms.el.style.opacity = "0";
      arms.el.style.zIndex = "3";
      C.place(arms, mom.x, y, -1);
    }
    // she stands behind the box in her whole pose, her arms in front of it
    const reachOver = (k, d) => {
      C.pose(mom, T[k], d);
      C.pose(arms, ARMS.indexOf(k), d);
      arms.el.style.opacity = "1";
    };
    const restMom = () => { C.pose(mom, T.rest, -1); arms.el.style.opacity = "0"; };
    await wait(X, 1200);
    const slide = async (from, to) => {
      const a = who[from], mine = from === "mother";
      const d = Math.sign(at[to] - box.x) || a.d;
      if (mine) reachOver("push", d);
      else C.pose(a, T.push, d);
      await wait(X, 250);
      const x0 = box.x;
      box.x = at[to];
      await $(C.move(box.el, [C.at(box, x0, y), C.at(box, box.x, y)], 700, "ease-in-out"));
      if (mine) restMom();
      else C.pose(a, T.rest, from === "boy" ? -1 : 1);
      await wait(X, 300);
    };
    const round = three ? [["mother", "oldman"], ["oldman", "boy"], ["boy", "mother"]] : [["boy", "oldman"], ["oldman", "boy"]];
    for (let i = 0; i < 2; i++) for (const [a, b] of round) await slide(a, b);
    if (!mom) { await slide("boy", "oldman"); }
    const hand = (k) => (mom ? reachOver(k, -1) : C.pose(man, T[k], 1));
    hand("knife");
    await wait(X, 1200);
    hand("cut");
    await wait(X, 500);
    boxTo(X, box, TB.two);
    await wait(X, 600);
    hand("knife");
    await wait(X, 600);
    hand("cut");
    await wait(X, 500);
    boxTo(X, box, TB.cut);
    await wait(X, 700);
    if (mom) restMom();
    else C.pose(man, T.rest, 1);
    await wait(X, 900);
    C.pose(man, T.reach, 1);
    C.pose(boy, T.reach, -1);
    if (mom) reachOver("reach", -1);
    await wait(X, 4200);
    await fadeAll(X, all([man, mom, boy, box, arms]));
  },
  // night: the empty box, the boy on tiptoe, one finger; then a much bigger one
  sugar: async (X) => {
    const { C, S, run } = X;
    const cx = X.x + 70, y = X.g.y - 30;
    const box = C.actor(S.tableBox, WHO.box.name);
    box.el.style.opacity = "0";
    C.place(box, cx, y, 1);
    C.pose(box, TB.empty, 1);
    const dust = C.actor(S.sugar, WHO.box.name);
    dust.el.style.opacity = "0";
    C.place(dust, cx, y + 1, 1);
    await Promise.all([fade(X, box, 1, 500, 0), fade(X, dust, 1, 500, 0)]);
    await wait(X, 700);
    const boy = figureOf(X, S.pjBoy, "family", "boy");
    boy.carry = F.tip;
    boy.cycle = 700;
    await stand(X, boy, X.x + 8, X.g.y, 1, F.tip);
    await walk(X, boy, cx - 28, 14);
    C.pose(boy, F.sniff, 1);
    await wait(X, 1400);
    C.pose(boy, F.finger, 1);
    await wait(X, 2000);
    C.pose(boy, F.lick, 1);
    await wait(X, 1300);
    const man = figureOf(X, S.pjMan, "family", "oldman");
    await stand(X, man, Math.min(X.x + X.w - 14, cx + 76), X.g.y, -1, F.stand);
    await walk(X, man, cx + 32, 30);
    C.pose(man, F.finger, -1);
    C.pose(boy, F.finger, 1);
    await wait(X, 3200);
    C.pose(man, F.lick, -1);
    C.pose(boy, F.turn, 1);
    await wait(X, 1200);
    C.pose(boy, F.stand, 1);
    await wait(X, 800);
    await fadeAll(X, [boy, man, box, dust]);
  },
});

// No card for it: the box along the bottom of the screen, a nose behind it.
async function along(X) {
  const { C } = X, first = person(X, "oldman"), second = person(X, "boy");
  first.el.style.opacity = second.el.style.opacity = "";
  facing(X, first, 1);
  facing(X, second, 1);
  giveBox(X, first);
  underCoat(X, first);
  overLid(X, first);
  first.carry = X.P.windy || X.P.storm ? F.drapeWalk : F.carryWalk;
  second.carry = F.sniffWalk;
  const speed = Math.max(X.P.storm ? 66 : 44, innerWidth / 40), ms = ((innerWidth + first.w) / speed) * 1000;
  C.place(second, -100, 0);
  second.el.style.opacity = "0";
  breathe(X, first);
  breathe(X, second);
  await Promise.all([
    $(C.stroll(first, 1, ms)),
    C.wait((56 / speed) * 1000).then((ok) => { if (!ok) throw STOP; second.el.style.opacity = "1"; return $(C.stroll(second, 1, ms)); }),
  ]);
}

// ---- one sequence
async function show(run, ctx) {
  const S = sprites(), H = run.pz || (run.pz = { d: null, kind: "" }), D = diaryOf(run, "pzDate");
  if (!(await run.settle(1500))) return;
  const P = plan(ctx, D.st);
  const indoor = P.scene === "bite" || P.scene === "last" || P.scene === "sugar";
  const X = { run, S, H, D, P, look: { ...LOOKS.of(ctx, { indoor }), slip: false } };
  const d = stageFor(X);
  if (d && !firstBox(d)) return run.sleep(1500);
  const b = d && firstBox(d);
  if (b) Object.assign(X, { x: b.x, w: b.card.width, g: { c: b.card, y: b.card.top - (b.card.cap ? 2 : 0) }, L: lineOn(b.card.width, P.rain) });
  await castPass(run, { legs: b ? [X.g] : null, stand: null }, async (C) => {
    X.C = C;
    const pose = C.pose;
    C.pose = (a, ...rest) => { pose(a, ...rest); aim(a); }; // the breath turns with the face
    if (!b) return along(X);
    await SCENES[P.scene](X);
  });
  return run.sleep(1200);
}

defineSeason({
  id: "paczki-day-us",
  name: "Pączki Day",
  since: "0.3.4",
  version: 3,
  cultures: ["usa"],
  region: "Polish American communities, Midwest",
  date: DATE.westernEaster(-47),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "dawn" },
    actor: { name: "somebody in the line", select: '[data-sf-actor="queue"]' },
    decor: { name: "the bakery", id: "bakery", min: 1 },
  },
  internals: { ART, sprites, PEOPLE, F, T, ARMS, TB, HK, ORDER, SCENES, SCENE_AT, planOf: plan, sceneOf, lineOn, lineOf },
});
} // end of the show's own code
}

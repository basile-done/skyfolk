// Skyfolk 0.3.4, show file "touloulou-fr": built from src/seasons/touloulou-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "touloulou-fr";
export const helpers = ["wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, TURN, actorAt, bob, breath, breather, castPass, cell, defineSeason, follow, fr, frameEl, grid, hl, lazyArt, line, nod, out, paint, pen, pickCard, puff, px, rise, safe, shown, smallHours, snowTop, steadyGlowHtml, sway, sweat, tint, westernEaster, windOf } = K;
{ // the show's own code
// touloulou-fr: Carnaval de Guyane, the Friday before the Days of Fat to Ash Wednesday (the Touloulou, masked and covered from head to toe, asks a man to dance; the streets parade, Tuesday is red and black, on Wednesday King Vaval is wheeled away)
//
// Sourced: the ball, the parade, the red and the black and white day,
// Vaval; one source each: the cake, the wedding, the dressmaker. The
// doorstep, the arrival, the walk home, the dresses' colours and the weather
// are the show's own. No devil, no priest, no fire, no glass, no umbrella.
// The Touloulou's sprites hold no skin colour at all, and nobody touches her
// mask.

// ---- art
const TL_PAL = {
  ...PAL,
  $: "#2b55c8", "%": "#5f7590",
  1: "#17b8b0", 2: "#0d7f7c", 3: "#93408a", 4: "#632a5e", 5: "#eab320", 6: "#a9790d", 7: "#d3262e", 8: "#24212c", 9: "#4b4759",
  0: "#e2ddec", q: "#938dab", j: "#8a5836", h: "#b57c50", z: "#f4fbff", x: "#a9d3ee", i: "#a2703f", c: "#6b4626", t: "#a3a1ae", m: "#ee7a28", f: "#f0c46a",
};
const art = (frames, o) => ({ frames, pal: TL_PAL, ...o });
const box = (g, x0, x1, y0, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };

// The Touloulou, facing right. D dress, E its folds, F trim, M half mask, G glove, B bag.
const TONES = {
  turq: { N: "f", Q: "y", D: "1", E: "2", F: "y", M: "8", G: "n", B: "r" },
  plum: { N: "f", Q: "0", D: "3", E: "4", F: "0", M: "8", G: "n", B: "y" },
  gold: { N: "n", Q: "7", D: "5", E: "6", F: "n", M: "8", G: "n", B: "r" },
  red: { N: "f", Q: "7", D: "7", E: "d", F: "8", M: "8", G: "8", B: "8" },
  mourn: { N: "n", Q: "9", D: "8", E: "9", F: "n", M: "n", G: "n", B: "n" },
};
const TW = 22, TH = 24;
// rows 13..23 of the skirt: [left, right]
const SKIRT = [[8, 13], [7, 14], [6, 15], [6, 15], [5, 16], [4, 17], [4, 17], [3, 18], [3, 18], [2, 19], [3, 18]];
const POSE = { stand: 4, offer: 5, nod: 6, finger: 7, holdA: 8, holdB: 9, back: 10, waveL: 11, waveR: 12, bow: 13, fan: 14, fanShut: 15, hanky: 16, crown: 17, plain: 18, hold6: 19, hold4: 20, hold2: 21, take: 22, dip: 23 };
const armOn = (g, arm, reach, dip) => {
  const [P, H, V] = pen(g);
  const sleeve = (x0, y0, x1, y1) => { line(g, x0, y0, x1, y1, "E"); line(g, x0, y0 + 1, x1, y1 + 1, "D"); };
  const glove = (x, y) => { H(x, x + 1, y, "G"); H(x, x + 1, y + 1, "G"); };
  // a cord from the wrist and a gathered pouch, edged dark where it lies on the dress
  const bag = (x, y) => {
    const rows = [[0, 0, "k"], [0, 0, "k"], [-1, 1, "B"], [-2, 2, "B"], [-1, 1, "B"]];
    // the dark edge first, only where something lies under it (clear pixels get the outline)
    rows.forEach(([lo, hi], j) => { for (let i = lo; i <= hi; i++) for (const [u, v] of [[-1, 0], [1, 0], [0, 1]]) if (j && g[y + j + v]?.[x + i + u] && g[y + j + v][x + i + u] !== ".") P(x + i + u, y + j + v, "k"); });
    rows.forEach(([lo, hi, ch], j) => H(x + lo, x + hi, y + j, ch));
  };
  if (arm === "side" || arm === "bag") { sleeve(13, 9, 16, 12); glove(16, 14); bag(17, 16); }
  else if (arm === "offer") { sleeve(13, 9, 18, 10); glove(19, 10); H(20, 21, 10, "G"); bag(19, 12); }
  else if (arm === "finger") {
    // the elbow out at her side, the fist under the veil, the finger before it, its tip where her mouth is
    line(g, 13, 8, 17, 11, "E"); line(g, 13, 9, 17, 12, "D"); line(g, 17, 11, 13, 9, "D"); line(g, 17, 12, 13, 10, "E"); line(g, 13, 11, 17, 13, "k"); bag(16, 13);
    H(10, 12, 9, "G"); H(10, 12, 10, "G"); H(10, 12, 11, "k"); V(9, 9, 10, "k"); V(11, 6, 8, "G"); V(12, 6, 8, "G"); V(10, 6, 8, "k"); V(13, 6, 8, "k"); H(11, 12, 5, "k");
  }
  else if (arm === "hold") { const x = 11 + reach; sleeve(Math.min(13, x), 9, x - 1, 8); glove(x, 8); bag(x - 4, 10); }
  else if (arm === "skirt") {
    // both gloved hands take the skirt at its two edges
    line(g, 8, 9 + dip, 3, 16, "D"); line(g, 8, 10 + dip, 3, 17, "E"); glove(1, 16);
    line(g, 13, 9 + dip, 18, 16, "D"); line(g, 13, 10 + dip, 18, 17, "E"); glove(19, 16);
  }
  else if (arm === "lift") { sleeve(13, 9, 17, 13); glove(17, 15); }
  else if (arm === "fan" || arm === "fanShut") {
    sleeve(13, 9, 16, 11); glove(17, 10);
    // the other hand, held out behind her, has the bag
    line(g, 8, 9, 3, 12, "E"); line(g, 8, 10, 3, 13, "D"); glove(2, 13); bag(3, 15);
    if (arm === "fan") {
      // a half disc opening up from the glove, its sticks running to the rim
      for (let y = 4; y <= 9; y++) for (let x = 12; x <= 21; x++) {
        const rx = x - 17.5, ry = 10 - y, r = Math.hypot(rx, ry);
        if (r > 6.2 || r < 1 || ry < Math.abs(rx) * 0.25) continue;
        P(x, y, r > 5 ? "Q" : "N");
      }
      for (const [x, y] of [[13, 7], [16, 5], [20, 6]]) line(g, 17, 9, x, y, "E");
    } else { V(18, 3, 9, "N"); V(19, 3, 8, "Q"); }
  } else if (arm === "hanky") { sleeve(13, 10, 17, 11); line(g, 17, 10, 16, 8, "D"); glove(15, 7); box(g, 13, 16, 4, 6, "n"); P(16, 6, "t"); P(13, 6, "t"); }
  else if (arm === "crown") { sleeve(13, 9, 18, 6); glove(19, 4); }
  else if (arm === "push") { sleeve(13, 10, 17, 13); glove(18, 14); }
  else if (arm === "pull") { sleeve(8, 10, 3, 13); glove(1, 14); }
  else if (arm === "shoes") { sleeve(13, 9, 16, 12); glove(16, 14);
    // two high-heeled shoes hanging from her fingers, one below the other
    V(18, 16, 19, "k"); for (const [x, y] of [[16, 16], [18, 20]]) { P(x, y, "r"); H(x, x + 3, y + 1, "r"); P(x + 3, y + 1, "Q"); V(x, y + 2, y + 3, "r"); } }
};
const touFrame = ({ arm = "side", dx = 0, nod = 0, back = false, bow = false, wind = false, feet = false, reach = 8, dip = 0 }) => {
  const g = grid(TW, TH), [P, H] = pen(g);
  // the wide skirt over a petticoat
  SKIRT.forEach(([a, b], i) => {
    const y = 13 + i, k = i < 3 ? 0 : i < 7 ? Math.round(dx / 2) : dx;
    const w = wind ? (i < 3 ? 0 : i < 7 ? -2 : -3) : 0, lo = a + k + w, hi = b + k + w;
    if (feet && i === 10) return;
    if (i < dip) return; // a deep curtsy: the bodice sinks into the skirt
    const spread = dip ? 1 : 0;
    if (i === 10) { for (let x = lo; x <= hi; x++) P(x, y, x % 2 ? "n" : "w"); return; }
    H(lo - spread, hi + spread, y, i === 9 ? "F" : "D");
    if (i > 1 && i < 9) { P(lo + 3 + (i > 5 ? 1 : 0), y, "E"); P(hi - 3 - (i > 5 ? 1 : 0), y, "E"); P(lo + 7, y, i > 4 ? "E" : "D"); }
  });
  if (feet) { H(7, 9, 23, "0"); H(13, 15, 23, "0"); } // stockings
  if (arm === "lift") { for (let y = 20; y <= 23; y++) H(17 - (y - 20), 21, y, "."); H(14, 17, 21, "n"); H(13, 15, 22, "w"); H(13, 15, 23, "8"); }
  // bodice, waist
  box(g, 8, 13, 8 + dip, 11 + dip, "D"); H(7, 14, 8 + dip, "D"); H(9, 12, 12 + dip, "F"); P(10, 9 + dip, "F"); P(11, 9 + dip, "F");
  // the hood over hair and neck, the half mask, the lace veil over mouth and chin
  const ox = bow ? 3 : 0, oy = (bow ? 2 : 0) + nod + dip;
  H(9 + ox, 12 + ox, 0 + oy, "D");
  H(8 + ox, 13 + ox, 1 + oy, "D"); H(8 + ox, 13 + ox, 2 + oy, "F");
  for (let y = 3; y <= 7; y++) H(8 + ox, 13 + ox, y + oy, "D");
  const fx = back ? 8 : 9;
  H(fx + ox, fx + 4 + ox, 3 + oy, "M"); H(fx + ox, fx + 4 + ox, 4 + oy, "M");
  const eye = TONE_EYE;
  P(fx + (back ? 0 : 2) + ox, 3 + oy, eye); P(fx + (back ? 2 : 4) + ox, 3 + oy, eye);
  for (let y = 5; y <= 7; y++) for (let x = fx; x <= fx + (y === 7 ? 3 : 4); x++) P(x + ox, y + oy, (x + y) % 2 ? "0" : "q");
  if (wind) for (const [x0, x1, y] of [[7, 8, 4], [5, 8, 5], [4, 7, 6], [3, 5, 7]]) for (let x = x0; x <= x1; x++) P(x + ox, y + oy, (x + y) % 2 ? "0" : "q"); // the veil streams, from wherever her head is
  armOn(g, arm, reach, dip);
  return out(g);
};
// The eyes behind the mask: dark holes rimmed light, never skin.
const TONE_EYE = "y";
const WALKS = ["side", "wave", "lift", "fan", "shoes", "push", "pull", "hanky"];
const touRows = (walk, wind) => {
  const arm = walk === "wave" ? "side" : walk, feet = walk === "shoes", big = walk === "wave" ? 3 : 1, f = (o) => touFrame({ wind, feet, ...o });
  return [
    f({ arm, dx: big }), f({ arm, dx: 0 }), f({ arm, dx: -big }), f({ arm, dx: 0 }),
    f({ arm }), f({ arm: "offer" }), f({ arm: "offer", nod: 1 }), f({ arm: "finger" }),
    f({ arm: "hold", dx: 1 }), f({ arm: "hold", dx: -2 }), f({ arm, back: true }),
    f({ arm, dx: -3 }), f({ arm, dx: 3 }), f({ arm: "side", bow: true }),
    f({ arm: "fan" }), f({ arm: "fanShut" }), f({ arm: "hanky" }), f({ arm: "crown" }), f({ arm: "side" }),
    f({ arm: "hold", reach: 6 }), f({ arm: "hold", reach: 4 }), f({ arm: "hold", reach: 2 }),
    f({ arm: "skirt" }), f({ arm: "skirt", dip: 4, nod: 1 }),
  ];
};

// Everybody else, facing right, on a grid 18 x 26: S skin, C coat or shirt, T trousers or skirt, A hair.
const PW = 18, PH = 26;
const LEGS = [[-2, 2], [0, 0], [2, -2], [0, 0]];
const manFrame = (o, p) => {
  const H0 = o.h || PH, g = grid(PW, H0), [P, H, V] = pen(g), kid = H0 < 20;
  // o.up: rows from the feet to the crown of the head; o.waist: from the crown to the waist
  const top = H0 - (o.up || (kid ? 15 : 23)), knee = p.kneel ? 5 : p.sit ? 4 : p.curtsy ? (kid ? 1 : 3) : 0, y0 = top + knee, bx = p.bow && p.kneel ? 2 : 0;
  const neck = y0 + 6, waist = y0 + (o.waist || (kid ? 10 : 13)) - (p.curtsy ? 1 : 0), foot = H0 - 1;
  // legs
  const [a, b] = LEGS[p.walk] || [-1, 1];
  if (p.kneel) { box(g, 7, 10, waist, foot - 1, "T"); box(g, 4, 12, foot - 2, foot, o.dress ? "T" : "T"); H(11, 13, foot, "k"); }
  else if (p.sit) { box(g, 7, 13, waist, waist + 1, "T"); box(g, 12, 13, waist + 2, foot - 1, "T"); H(12, 15, foot, "k"); box(g, 6, 8, waist + 1, foot, "c"); }
  else if (o.dress) {
    for (let y = waist; y <= foot - 1; y++) { const s = Math.min(3, (y - waist) >> 1), sway = p.walk === 0 ? 1 : p.walk === 2 ? -1 : 0, w = o.wind && y > waist + 3 ? -1 : 0; H(6 - s + (y > foot - 4 ? sway : 0) + w, 11 + s + (y > foot - 4 ? sway : 0) + w, y, "T"); }
    H(6 + a, 7 + a, foot, "k"); H(10 + b, 11 + b, foot, "k");
  } else for (let y = waist; y <= foot; y++) {
    const k = (y - waist) / Math.max(1, foot - waist), xa = Math.round(7 + a * k), xb = Math.round(9 + b * k), ch = y === foot ? "k" : o.shorts && k > 0.45 ? "S" : "T";
    H(xa, xa + (y === foot ? 2 : 1), y, ch); H(xb, xb + (y === foot ? 2 : 1), y, ch);
  }
  if (p.bow && !p.kneel) {
    // a deep bow: the back nearly level, the head down in front, a hand across the waist
    for (let x = 6; x <= 14; x++) V(x, waist - 4 - Math.round((x - 6) * 0.4), waist - 1 - Math.round((x - 6) * 0.4), "C");
    const hy = waist - 8;
    box(g, 13, 17, hy, hy + 5, "S"); box(g, 13, 17, hy, hy + 1, "A"); V(13, hy + 2, hy + 4, "A"); P(16, hy + 4, "k");
    line(g, 12, waist - 4, 13, waist, "C"); box(g, 11, 12, waist - 1, waist, "S");
    return out(g);
  }
  // body
  box(g, 6 + bx, 11 + bx, neck + 1, waist - 1, "C");
  if (o.apron) box(g, 8, 11, neck + 4, waist + 3, "w");
  if (o.patch) { P(7, neck + 3, o.patch); P(10, neck + 5, o.patch); }
  // head
  const hx = bx + (p.look ? -1 : 0);
  H(7 + hx, 11 + hx, y0, "A"); H(7 + hx, 11 + hx, y0 + 1, "A");
  box(g, 7 + hx, 11 + hx, y0 + 2, y0 + 5, "S"); V(7 + hx, y0 + 2, y0 + 3, "A"); H(8 + bx, 10 + bx, neck, "S");
  if (p.look) { V(11 + hx, y0 + 2, y0 + 4, "A"); P(8 + hx, y0 + 3, "k"); } else P(10 + hx, y0 + 3, "k");
  if (p.laugh) H(9 + hx, 10 + hx, y0 + 5, "k");
  if (p.behind) box(g, 7 + hx, 11 + hx, y0, y0 + 5, "A");
  if (o.long) { V(6 + hx, y0 + 1, neck + 1, "A"); V(7 + hx, y0 + 4, neck, "A"); }
  if (o.bun) { box(g, 5 + hx, 6 + hx, y0 + 1, y0 + 3, "A"); }
  if (o.veil) { H(6 + hx, 12 + hx, y0 - 1, "n"); H(6 + hx, 12 + hx, y0, "n"); for (let y = y0 + 1; y <= neck + 4; y++) H((o.wind ? 2 : 4) + (o.wind && y > neck ? -1 : 0), 6 + hx, y, (y % 2) ? "n" : "0"); if (o.wind) { H(1, 4, y0 + 2, "0"); H(0, 3, y0 + 4, "n"); } }
  if (p.wonder) {
    // wonder: the head up a row, the brows high on a bared forehead, the eye wide, the mouth open
    H(7 + hx, 11 + hx, y0 - 1, "A"); box(g, 8 + hx, 11 + hx, y0, y0 + 1, "S"); H(9 + hx, 10 + hx, y0 + 1, "o"); P(9 + hx, y0 + 3, "n"); box(g, 9 + hx, 10 + hx, y0 + 5, y0 + 6, "o"); P(11 + hx, y0 + 6, "S");
  }
  if (o.tophat) { box(g, 7 + hx, 11 + hx, y0 - 5, y0, "8"); H(7 + hx, 11 + hx, y0 - 1, "g"); H(5 + hx, 13 + hx, y0 + 1, "8"); H(8 + hx, 10 + hx, y0 - 5, "9"); }
  if (o.tape) { line(g, 8 + bx, neck, 8 + bx, neck + 5, "y"); line(g, 11 + bx, neck, 11 + bx, neck + 4, "y"); H(8 + bx, 11 + bx, neck, "y"); }
  // the arm in front
  const sx = 9 + bx, sy = neck + 2;
  const arm = (hx1, hy) => { line(g, sx, sy, hx1, hy, o.sleeve || "C"); line(g, sx, sy + 1, hx1, hy + 1, o.sleeve || "C"); box(g, hx1, hx1 + 1, hy, hy + 1, "S"); };
  const at = p.arm || "down";
  // the hand in hand: the reach p.r is the same as hers, so the two always meet
  if (p.curtsy) {
    const hy = waist + (kid ? 0 : 1);
    line(g, sx, sy, 14, hy, "C"); box(g, 14, 15, hy, hy + 1, "S");
    line(g, 7, sy, 3, hy, "C"); box(g, 2, 3, hy, hy + 1, "S");
    // the skirt held out, clear of her shoes
    if (o.dress) H(3, 14, hy + 1, "T");
  } else if (at === "hold") {
    // the two hands clasped: his, and her gloved fingers round it
    const x = 6 + (p.r || 8);
    arm(x, sy - 1);
    V(x + 2, sy - 1, sy, o.glove || "n");
  }
  else if (at === "down") arm(10 + (p.walk === 0 ? 1 : p.walk === 2 ? -1 : 0), waist);
  else if (at === "fwd") arm(14, sy + 1);
  else if (at === "low") arm(13, waist - 1);
  else if (at === "link") arm(2, sy + 2);
  else if (at === "reach") arm(14, y0 - 1);
  else if (at === "high") arm(13, neck - 2);
  else if (at === "chest") { line(g, sx, sy, 13, sy + 3, "C"); line(g, 13, sy + 3, 10, sy + 1, "C"); box(g, 8, 10, sy + 1, sy + 2, "S"); }
  else if (at === "mouth") { line(g, sx, sy, 14, sy + 2, "C"); line(g, 14, sy + 2, 13, y0 + 6, "C"); box(g, 12 + hx, 13 + hx, y0 + 4, y0 + 5, "S"); }
  else if (at === "up") { line(g, sx, sy, 14, sy - 1, "C"); V(14, y0 + 1, sy - 1, "C"); box(g, 13, 14, y0 - 1, y0, "S"); }
  else if (at === "back") { line(g, 8, sy, 4, sy - 3, "C"); box(g, 3, 4, sy - 5, sy - 4, "S"); }
  else if (at === "brow") { line(g, sx, sy, 14, sy, "C"); line(g, 14, sy, 13, y0 + 3, "C"); box(g, 11, 13, y0 + 1, y0 + 2, "n"); P(14, y0 + 2, "S"); }
  if (p.thing === "slice") { H(14, 16, sy - 1, "f"); H(14, 16, sy, "5"); }
  if (p.thing === "bite") { H(12 + hx, 15 + hx, y0 + 3, "f"); H(12 + hx, 15 + hx, y0 + 4, "5"); } // held to the mouth
  if (p.thing === "knife") { H(16, 17, sy + 2, "g"); H(16, 17, sy + 3, "t"); }
  if (p.thing === "charm") { box(g, 13, 14, y0 - 3, y0 - 2, "y"); P(15, y0 - 4, "n"); P(12, y0 - 4, "n"); }
  if (p.thing === "posy") {
    // the same flowers as the bunch that is thrown; the hand is round its stem
    const px0 = at === "back" ? 3 : 14, py = at === "back" ? sy - 6 : sy - 2;
    bouquet[0].forEach((row, j) => [...row].forEach((c, i) => { if (c !== "." && j < 3) P(px0 - 3 + i, py - 3 + j, c); }));
    V(px0, py, py + 3, "e");
  }
  if (p.thing === "pin") P(16, at === "reach" ? y0 - 1 : waist - 1, "g");
  if (o.drum) {
    const dx0 = p.sit ? 13 : 11, dy = p.sit ? waist - 2 : waist - 3, dh = p.sit ? foot - dy : 7;
    box(g, dx0, dx0 + 4, dy, dy + dh, "i"); H(dx0, dx0 + 4, dy, "w"); H(dx0, dx0 + 4, dy + 1, "c"); H(dx0, dx0 + 4, dy + dh - 1, "c");
    if (p.high) { line(g, sx, sy, 14, sy - 3, "C"); line(g, 14, sy - 3, 15, y0 + 1, "C"); box(g, 15, 16, y0 - 1, y0, "S"); }
    else if (p.beat) { line(g, sx, sy, 15, sy + 1, "C"); line(g, 15, sy + 1, 16, dy - 4, "C"); box(g, 15, 16, dy - 5, dy - 4, "S"); }
    else { line(g, sx, sy, dx0 + 2, dy - 1, "C"); box(g, dx0 + 2, dx0 + 3, dy - 1, dy, "S"); }
    if (p.loud) { line(g, 8, sy, 4, y0 + 1, "C"); box(g, 3, 4, y0 - 1, y0, "S"); }
  }
  if (o.horn) {
    const my = y0 + 4 + (p.tilt ? -1 : 0);
    if (p.down) { line(g, sx, sy, 13, waist - 1, "C"); H(12, 15, waist, "y"); box(g, 15, 16, waist - 1, waist + 1, "y"); box(g, 12, 13, waist - 1, waist, "S"); }
    else { line(g, sx, sy, 13, my + 2, "C"); H(12, 15, my, "y"); box(g, 15, 17, my - 1, my + 1, "y"); P(17, my - 2, "y"); P(17, my + 2, "y"); box(g, 13, 14, my + 1, my + 2, "S"); }
  }
  return out(g);
};
const SKIN = { a: { S: "j", A: "k" }, b: { S: "h", A: "a" }, c: { S: "s", A: "a" }, old: { S: "h", A: "t" } };
const dressUp = (rows, who) => tint(rows, { ...SKIN[who.skin], C: who.coat, T: who.legs }, true);
const WHO = {
  man: { skin: "a", coat: "w", legs: "8" }, man2: { skin: "b", coat: "w", legs: "9" },
  blush: { skin: "b", coat: "w", legs: "9" },
  drummer: { skin: "a", coat: "m", legs: "u", drum: true }, horn: { skin: "b", coat: "e", legs: "8", horn: true },
  friendA: { skin: "b", coat: "v", legs: "u", dress: true, long: true }, friendB: { skin: "c", coat: "e", legs: "a", dress: true, bun: true },
  friendC: { skin: "a", coat: "r", legs: "9" },
  seamstress: { skin: "old", coat: "u", legs: "9", dress: true, bun: true, tape: true },
  kidA: { skin: "a", coat: "y", legs: "u", h: 18, shorts: true }, kidB: { skin: "b", coat: "r", legs: "v", h: 18, dress: true, long: true },
  bride: { skin: "a", coat: "n", legs: "n", dress: true, veil: true, sleeve: "w", h: 30, up: 29, waist: 15 },
  groom: { skin: "b", coat: "8", legs: "9", h: 26, up: 20, waist: 11, tophat: true, bun: true },
};
// Frames: 0-3 walk, 4 stand, then each role's own.
const POSES = {
  man: [{ look: true }, { arm: "chest" }, { arm: "hold" }, { arm: "hold", walk: 0 }, { arm: "hold", walk: 2 }, { arm: "brow" }, { bow: true }, { arm: "fwd", thing: "posy" }, { arm: "hold", r: 6 }, { arm: "hold", r: 4 }, { arm: "hold", r: 2 }, ...[8, 6, 4, 2].map((r) => ({ arm: "hold", r, wonder: true }))],
  drummer: [{ beat: true }, {}, { sit: true }, { sit: true, beat: true }, { loud: true }, { high: true }, { behind: true }],
  horn: [{ tilt: true }, {}, { down: true }],
  friend: [{ arm: "fwd", thing: "knife" }, { arm: "fwd", thing: "slice" }, { arm: "mouth", thing: "bite" }, {}, { arm: "mouth" }, { arm: "up", thing: "charm" }, { arm: "fwd" }, { arm: "chest", laugh: true }],
  seamstress: [{ kneel: true }, { kneel: true, arm: "low", thing: "pin" }, { kneel: true, arm: "reach", thing: "pin" }, { kneel: true, bow: true }],
  kid: [{ laugh: true }, { arm: "high", laugh: true }, { arm: "fwd" }, { arm: "up", laugh: true }, { curtsy: true }, {}],
  bride: [{ arm: "back", thing: "posy" }, { arm: "back" }, { arm: "fwd" }],
  groom: [{ arm: "link" }],
};
const personRows = (name, role, extra = {}) => {
  const o = { ...WHO[name], ...extra };
  const walkArm = role === "bride" ? (o.tossed ? { arm: "down" } : { arm: "fwd", thing: "posy" }) : role === "drummer" ? { beat: false } : role === "groom" ? { arm: "link" } : role === "man" && o.posy ? { arm: "fwd", thing: "posy" } : {};
  const list = [0, 1, 2, 3].map((walk) => ({ ...walkArm, walk }));
  list.push({ ...walkArm }, ...(POSES[role] || []));
  if (role === "horn") list.splice(0, 4, { walk: 0 }, { walk: 1, tilt: true }, { walk: 2 }, { walk: 3, tilt: true });
  if (role === "drummer") list.splice(0, 4, { walk: 0, beat: true }, { walk: 1 }, { walk: 2, beat: true }, { walk: 3 });
  return dressUp(list.map((p) => manFrame(o, p)), o);
};

// King Vaval, a rag doll in a wooden wheelbarrow with a handle at each end: 0 crown askew, 1 crown set straight.
const vavalFrame = (f) => {
  const g = grid(28, 25), [P, H, V] = pen(g);
  // the doll: patched coat, floppy arms, button eyes
  box(g, 10, 17, 10, 17, "u"); box(g, 11, 12, 11, 12, "r"); box(g, 15, 16, 14, 15, "e"); P(14, 11, "y"); P(14, 13, "y");
  line(g, 10, 11, 7, 15, "u"); line(g, 17, 11, 20, 15, "u"); box(g, 6, 7, 15, 16, "l"); box(g, 20, 21, 15, 16, "l");
  box(g, 10, 17, 3, 9, "l"); H(11, 16, 2, "l"); P(10, 3, "."); P(17, 3, ".");
  for (const x of [12, 15]) { box(g, x - 1, x, 5, 6, "8"); P(x - 1, 5, "t"); }
  H(12, 15, 8, "c"); P(12, 7, "c"); P(15, 7, "c");
  if (f) { H(11, 16, 1, "y"); H(11, 16, 2, "y"); for (const x of [11, 13, 14, 16]) P(x, 0, "y"); P(13, 1, "r"); }
  else { line(g, 13, 1, 18, 4, "y"); line(g, 13, 2, 18, 5, "y"); P(14, 0, "y"); P(16, 1, "y"); P(18, 2, "y"); P(19, 3, "y"); }
  // the barrow
  box(g, 5, 22, 16, 20, "i"); H(5, 22, 16, "c"); H(6, 21, 20, "c"); V(10, 17, 19, "c"); V(17, 17, 19, "c");
  H(0, 5, 16, "c"); H(22, 27, 16, "c"); line(g, 7, 20, 6, 24, "c");
  box(g, 16, 20, 20, 24, "8"); P(16, 20, "."); P(20, 20, "."); P(16, 24, "."); P(20, 24, "."); P(18, 22, "t");
  return out(g);
};
const VAVAL = [vavalFrame(0), vavalFrame(1)];

// ---- things
const tableFrame = (cut) => {
  const g = grid(16, 13), [P, H, V] = pen(g);
  H(3, 12, 4, "n"); H(2, 13, 5, "g"); // the plate
  H(5, 10, 0, "f"); box(g, 4, 11, 1, 3, "5"); H(4, 11, 1, "f"); for (const x of [5, 7, 9]) { P(x, 2, "6"); P(x + 1, 1, "6"); }
  if (cut) { box(g, 9, 11, 0, 3, "."); V(8, 1, 3, "f"); H(9, 10, 3, "f"); }
  box(g, 0, 15, 6, 7, "i"); H(0, 15, 7, "c"); V(2, 8, 12, "c"); V(3, 8, 12, "c"); V(12, 8, 12, "c"); V(13, 8, 12, "c");
  return out(g);
};
// The stand in its turquoise dress, headless: 0 half the hem pinned, 1 the sleeve pinned too, 2 pinned all round, 3 both.
const standFrame = (f) => {
  const g = grid(24, 29), [P, H, V] = pen(g), all = f >= 2, sleeve = f === 1 || f === 3;
  box(g, 11, 12, 0, 2, "i"); H(10, 13, 0, "c"); // a wooden knob where a head would be
  box(g, 8, 15, 3, 10, "1"); H(7, 16, 4, "1"); H(10, 13, 3, "y"); H(9, 14, 11, "y");
  line(g, 16, 5, 20, 9, "1"); line(g, 16, 6, 19, 9, "1"); line(g, 17, 5, 21, 9, "2"); // the sleeve
  for (let y = 12; y <= 25; y++) {
    const s = (y - 11) >> 1, x0 = 9 - s, x1 = 14 + s;
    H(x0, x1, y, "1"); P(x0 + 3, y, "2"); P(x1 - 3, y, "2"); P(11, y, y > 17 ? "2" : "1");
  }
  H(2, 11, 25, "y"); if (all) H(12, 21, 25, "y"); else { for (let x = 12; x <= 21; x++) V(x, 26, 26 + (x % 3 ? 0 : 1), "1"); }
  for (let x = 3; x <= (all ? 21 : 11); x += 2) { P(x, 24, "n"); P(x, 23, "r"); }
  if (sleeve) { P(20, 8, "n"); P(21, 7, "r"); P(19, 7, "n"); P(19, 6, "r"); }
  V(11, 26, 27, "c"); V(12, 26, 27, "c"); H(8, 15, 28, "c");
  return out(g);
};
const curtainRows = () => {
  const g = grid(16, 30), [P, H, V] = pen(g);
  H(0, 15, 0, "c"); V(15, 0, 29, "c");
  for (let y = 1; y <= 28; y++) for (let x = 1; x <= 14; x++) P(x, y, (x % 4) < 2 ? "d" : "7");
  H(1, 14, 2, "y");
  return out(g);
};
// The seamstress's unseen caller: a gloved hand from behind the curtain: 0 pointing, 1 thumbs up.
const handFrame = (f) => {
  const g = grid(14, 8), [P, H, V] = pen(g);
  box(g, 6, 13, 4, 6, "3"); H(6, 13, 4, "4"); V(6, 3, 6, "0");
  box(g, 3, 5, 3, 6, "n");
  if (f) { box(g, 3, 4, 0, 2, "n"); H(3, 4, 7, "w"); }
  else H(0, 3, 3, "n");
  return out(g);
};
// A lit doorway with its string of lamps (0 lit, 1 the same, its lamps winking is not wanted: steady).
const doorRows = () => {
  const g = grid(24, 31), [P, H, V] = pen(g);
  box(g, 2, 21, 5, 30, "l"); box(g, 6, 17, 9, 30, "c"); box(g, 7, 16, 10, 30, "f"); box(g, 7, 16, 25, 30, "5"); H(8, 15, 9, "c"); H(2, 21, 5, "c"); H(1, 22, 4, "c");
  for (let x = 0; x <= 23; x++) P(x, Math.round(1 + Math.sin((x / 23) * Math.PI) * 2), "8");
  ["r", "y", "e", "v", "r", "y"].forEach((c, i) => { const x = 1 + i * 4, y = Math.round(1 + Math.sin((x / 23) * Math.PI) * 2); box(g, x, x + 1, y + 1, y + 2, c); });
  return out(g);
};
// The house door on its step; 0 by day, 1 with the lamp over it lit.
const stepFrame = (lit) => {
  const g = grid(34, 30), [P, H, V] = pen(g);
  box(g, 1, 32, 3, 29, "l"); box(g, 6, 15, 8, 26, "c"); box(g, 7, 14, 9, 26, "2"); V(10, 9, 26, "c"); P(13, 18, "y");
  H(1, 32, 2, "d"); H(0, 33, 3, "d"); box(g, 3, 18, 27, 29, "t"); H(3, 18, 27, "g");
  V(11, 4, 4, "8"); box(g, 9, 13, 5, 6, lit ? "y" : "g"); H(10, 12, 7, "8");
  return out(g);
};
// The ballroom: its floor, a low stand for the band, a string of steady coloured lamps on two posts.
const floorRows = (n) => { const g = grid(n, 3), [P, H] = pen(g); H(0, n - 1, 0, "i"); H(0, n - 1, 1, "i"); H(0, n - 1, 2, "c"); for (let x = 5; x < n; x += 9) { P(x, 0, "c"); P(x, 1, "c"); } return out(g); };
const podiumRows = (n) => { const g = grid(n, 3), [P, H, V] = pen(g); H(0, n - 1, 0, "5"); H(0, n - 1, 1, "d"); H(0, n - 1, 2, "c"); return out(g); };
const lampRows = (n) => {
  const g = grid(n, 33), [P, H, V] = pen(g), sag = (x) => Math.round(1 + Math.sin((x / (n - 1)) * Math.PI) * 3);
  V(0, 0, 32, "c"); V(n - 1, 0, 32, "c");
  for (let x = 0; x < n; x++) P(x, sag(x), "8");
  for (let x = 6, i = 0; x < n - 4; x += 11, i++) box(g, x, x + 1, sag(x) + 1, sag(x) + 3, "ryevm"[i % 5]);
  return out(g);
};
// a grain of rice and a breath in the cold, both edged darker, to be seen on a white card
const GRAIN = [[".%%.", "%nn%", ".%%."]];
const BREATH = [[".%%%.", "%zzz%", ".%%%."]];
const NOTE = [["..nn", "..n.n", "..n..", "nnn..", "nnn.."]];
const bouquet = [[".n.r.n.", "nrnynrn", ".n3n3n.", "..eee..", "...e..."]];

// Overlays on a sheet's outlined grid (one pixel more each side).
const overlay = (frames, draw) => frames.map((f, i) => { const W = f[0].length, H = f.length, g = grid(W + 2, H + 2); draw(f, (x, y, ch) => px(g, x + 1, y + 1, ch), W, i); return out(g); });
// how far the bodice has sunk in frame i (only she has a frame that deep)
const sunk = (i) => (i === POSE.dip ? 4 : 0);
const capeRows = (frames, from, to) => overlay(frames, (f, P, W, i) => {
  const top = from + sunk(i);
  for (let y = top; y <= to && y < f.length; y++) {
    const xs = [...f[y]].map((c, x) => (c !== "." ? x : -1)).filter((x) => x >= 0);
    if (!xs.length) continue;
    for (const x of xs) if ((x + y) % 5 === 0) P(x, y, "z"); // a few glints: the dress shows through
    P(xs[0] - 1, y, "x"); P(xs[xs.length - 1] + 1, y, "x");
    if (y === top || y === to) for (let x = xs[0] - 1; x <= xs[xs.length - 1] + 1; x++) P(x, y, "x");
  }
});
// shawl colour and fringe by dress: none that could be taken for skin
const SHAWL = { turq: ["$", "n"], plum: ["$", "n"], gold: ["$", "n"], red: ["8", "7"], mourn: ["0", "8"] };
const shawlRows = (frames, [cloth, fringe]) => overlay(frames, (f, P, W, frame) => {
  // rows of the triangle from the shoulders (overlay rows, one more than the grid's)
  [[6, 17], [7, 16], [8, 15], [9, 14], [10, 13], [11, 12]].forEach(([a, b], i) => {
    for (let x = a; x <= b; x++) {
      const y = 9 + i + sunk(frame), edge = i < 5 && (x < a + 2 || x > b - 2);
      P(x, y, cloth);
      if (edge || i === 5) P(x, y + 1, x % 2 ? fringe : cloth);
    }
  });
});
const snowRows = (frames) => snowTop(frames, { rel: true, maxRow: 2 });

// Sheets are painted when first asked for and kept in what this lazyArt
// holds, so that they are dropped with it when the show is released.
const sheets = lazyArt({});
const pic = (key, rows, o = {}) => { const kept = sheets(); return kept[key] || (kept[key] = paint(rows(), o.scale || 2, o.ring !== false, TL_PAL)); };
const OVER = { ring: false };
const touKey = (tone, walk, wind) => `tou-${tone}-${walk}${wind ? "-w" : ""}`;
const touPic = (tone, walk, wind) => pic(touKey(tone, walk, wind), () => tint(touRows(walk, wind), TONES[tone], true));

const ART = {
  touloulou: art(tint(touRows("side", false), TONES.turq, true)),
  man: art(personRows("man", "man")), drummer: art(personRows("drummer", "drummer")), horn: art(personRows("horn", "horn")),
  child: art(personRows("kidA", "kid")), bride: art(personRows("bride", "bride")),
  vaval: art(VAVAL), table: art([tableFrame(false), tableFrame(true)]), stand: art([0, 1, 2, 3].map(standFrame)),
};

// ---- the story's choices (pure; the unit tests check it)
// Rows: Friday, Saturday, Sunday, Monday, Tuesday, Ash Wednesday; columns: small hours, dawn, morning, afternoon, dusk, night.
const TABLE = [
  ["street", "street", "cake", "cake", "arrive", "arrive"],
  ["ball", "home", "dress", "dress", "arrive", "ball"],
  ["ball", "home", "street", "parade", "parade", "home"],
  ["street", "street", "street", "wedding", "wedding", "street"],
  ["street", "street", "red", "red", "red", "ball"],
  ["ball", "home", "farewell", "farewell", "farewell", "street"],
];
const rowOf = (ctx) => (ctx.part === "lead" ? (ctx.daysToDay === 2 || (ctx.daysToDay == null && ctx.dayIndex === 0) ? 0 : 1) : 2 + Math.max(0, Math.min(3, ctx.dayIndex || 0)));
function plan(ctx) {
  const row = rowOf(ctx), col = cell(ctx), scene = TABLE[row][col], f = ctx.family;
  const tone = (row === 4 && col === 5) || (row === 5 && col < 2) || scene === "red" ? "red" : scene === "farewell" ? "mourn" : "turq";
  const indoor = scene === "ball" || scene === "cake" || scene === "dress";
  const rain = !indoor && (f === "rain" || f === "storm"), storm = !indoor && f === "storm";
  const wind = !indoor && !rain && windOf(ctx) >= 2, snow = !indoor && !rain && !wind && f === "snow";
  return {
    scene, tone, indoor, rain, storm, wind, snow,
    fog: !rain && !wind && !snow && f === "fog",
    freezing: !indoor && ctx.band === "freezing",
    hot: ctx.band === "hot" || ctx.temperature >= 25,
    lamp: smallHours(ctx) || ctx.phase === "night",
    hem: ctx.phase === "afternoon" ? "all" : "half",
  };
}
// The ball's places on a stage w px wide (px from its left); narrow (under 260): the drummer and one couple.
function ballPlaces(w) {
  const narrow = w < 260, more = Math.max(0, Math.min(240, w - 260));
  const c1 = narrow ? 68 : Math.round(86 + more * 0.3), c2 = narrow ? c1 : Math.round(164 + more * 0.65);
  const A = narrow ? w - 24 : Math.round(170 + more * 0.55), B = narrow ? A : Math.round(232 + more);
  return { narrow, couples: narrow ? 1 : 2, c1, c2, A, B };
}

// ---- the players
const CLOSE = 32; // a dancing pair, centre to centre: their hands meet, their clothes do not
const EYES = (P) => (P.rain ? "lift" : P.hot && !P.indoor ? "fan" : "side");
function dressed(X, a, sheetRows, key, o = {}) {
  const { run, P, look } = X;
  if (P.indoor || o.bare) return;
  if (P.rain) run.wear(a.el, pic(`cape-${key}`, () => capeRows(sheetRows(), o.from || 7, o.to || 18), OVER), null, null, "cape");
  if (P.freezing && o.shawl) run.wear(a.el, pic(`shawl-${key}`, () => shawlRows(sheetRows(), SHAWL[o.shawl]), OVER), null, null, "shawl");
}
function actor(X, sp, name, o = {}) {
  const a = X.C.actor(sp, name, { speed: o.speed || X.speed, cycle: o.cycle });
  a.el.style.opacity = "0";
  return a;
}
// A breath in the cold from the mouth, dx px before the middle and dy under
// the top: a clear puff, drawn here as the shared one is lost on a white card.
function frost(X, a, dx, dy) {
  if (!X.P.freezing) return;
  const sp = pic("breath", () => BREATH, OVER);
  const puffOut = (run, x, y) => {
    const el = frameEl(sp, 0, x - sp.w / 2, y - sp.h / 2);
    run.stage.appendChild(el);
    const at = (t, o) => ({ transform: `translate(${t * 4 * a.d}px,${-t * 3}px)`, opacity: o, offset: t });
    run.fx(el, [at(0, 0), at(0.12, 1), at(0.75, 1), at(1, 0)], { duration: 1000, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
  };
  follow(X.run, a.el, breather(X.run, [dx, dy], { every: 700, fx: puffOut }), 120);
}
// the queen's name, written out for the self-test's conformance check
const LADY = { name: "touloulou" };
function toulou(X, tone, walk = EYES(X.P), o = {}) {
  const { run, P, look, S } = X, wind = P.wind, key = touKey(tone, walk, wind);
  const a = actor(X, touPic(tone, walk, wind), LADY.name, o);
  a.el.dataset.tone = tone;
  a.el.dataset.walk = walk;
  if (wind) a.el.dataset.wind = "1";
  const rows = () => tint(touRows(walk, wind), TONES[tone], true);
  LOOKS.dress(run, a.el, look, { umbrella: null, sweat: false, strips: { snow: look.acc === "snow" ? pic(`snow-${key}`, () => snowRows(rows()), OVER) : null } });
  dressed(X, a, rows, key, { shawl: tone });
  a.strips = a.el.querySelectorAll("img.st"); // what she wears takes the body's frame
  frost(X, a, 14, 16);
  if (P.fog) { a.el.fr.style.filter = "saturate(.55) brightness(1.2)"; a.el.fr.style.opacity = "0.85"; }
  return a;
}
function person(X, name, role, label, o = {}) {
  const { run, P, look } = X, extra = o.extra || {}, wind = P.wind && role === "bride";
  const key = `p-${name}-${wind ? "w" : ""}${extra.posy ? "-posy" : ""}${extra.glove ? "-g" + extra.glove : ""}`, rows = () => personRows(name, role, { ...extra, wind });
  const a = actor(X, pic(key, rows), label, o);
  const sweat = role === "man" ? false : undefined;
  LOOKS.dress(run, a.el, look, { umbrella: null, sweat: P.hot ? sweat : false, strips: { snow: look.acc === "snow" ? pic(`snow-${key}`, () => snowRows(rows()), OVER) : null } });
  if (role === "drummer" || role === "horn" || role === "bride" || role === "groom") dressed(X, a, rows, key, { to: 17, from: 9 });
  a.strips = a.el.querySelectorAll("img.st"); // as for her
  // the mouth's height under the sprite's top: the crown of the head and five rows
  const O = WHO[name], tall = O.h || PH;
  frost(X, a, 14, (tall - (O.up || (tall < 20 ? 15 : 23)) + 6) * 2);
  return a;
}
// A thing standing on the stage.
function thing(X, key, rows, name, o) {
  const a = actor(X, pic(key, rows, o), name);
  return a;
}
const fade = (X, a, to, ms = 500) => X.C.move(a.el, [{ opacity: +a.el.style.opacity }, { opacity: to }], ms);
const put = (X, a, x, y, d = 1, frame = 4) => { X.C.place(a, x, y, d); X.C.pose(a, frame, d); };
// Fade in standing where it is put.
const show = (X, a, x, y, d = 1, frame = 4, ms = 500) => { put(X, a, x, y, d, frame); return fade(X, a, 1, ms); };
const hide = (X, list, ms = 500) => Promise.all(list.map((a) => fade(X, a, 0, ms)));
const walk = (X, a, x, speed) => X.C.walk(a, X.L, x, speed);
const poses = (X, list) => list.forEach(([a, f, d]) => X.C.pose(a, f, d == null ? a.d : d));
// Notes over the players while `on` says so.
function music(X, players, on) {
  const note = pic("note", () => NOTE, OVER);
  return safe(async () => {
    for (let i = 0; on(); i++) {
      const a = players[i % players.length];
      const at = actorAt(a.el);
      if (at && shown(a.el)) rise(X.run, X.run.stage, note, at.x + 8, at.y - 50, { up: 22, ms: 1500, clear: true });
      await $(X.C.wait(650));
    }
  });
}
// The band beats and blows where it stands.
function playing(X, list, on) {
  return safe(async () => {
    for (let i = 0; on(); i++) {
      for (const [a, f, g] of list) if (on()) X.C.pose(a, i % 2 ? g : f, a.d);
      await $(X.C.wait(X.slow || 340));
    }
  });
}
function glow(X, a, x, y, size) {
  a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(size, x, y, { opacity: X.P.fog ? 0.9 : 0.65, attrs: 'data-tl="glow"' }));
}

// ---- the scenes. X: { C, run, P, L, l, w, y }: the stage from l, w px wide, its floor at y.
async function street(X) {
  const { C, P, l, w, y } = X, dx = l + Math.round(w * 0.36);
  const door = thing(X, `house${P.lamp ? 1 : 0}`, () => [stepFrame(P.lamp)], "door");
  if (P.lamp) { glow(X, door, 24, 14, P.fog ? 60 : 34); door.el.dataset.lamp = "lit"; }
  const drum = person(X, "drummer", "drummer", "drummer"), horn = person(X, "horn", "horn", "horn");
  show(X, door, dx + 12, y, 1, 0);
  await $(show(X, drum, dx - 2, y - 3, 1, 7));
  let on = true;
  const beat = playing(X, [[drum, 7, 8]], () => on), notes = music(X, [drum], () => on);
  await $(C.wait(2000));
  await $(show(X, horn, l + w - 20, y, -1));
  await $(walk(X, horn, Math.min(l + w - 20, dx + 30)));
  horn.el.sq.style.transformOrigin = "50% 100%";
  horn.el.sq.style.transform = "rotate(6deg)"; // leaning on the wall
  const two = music(X, [horn, drum], () => on), blow = playing(X, [[horn, 4, 5]], () => on);
  await $(C.wait(7000));
  on = false;
  await Promise.all([beat, notes, two, blow]);
  await $(hide(X, [door, drum, horn], 800));
}

async function cake(X) {
  const { C, run, P, l, w, y } = X, cx = l + Math.round(w * 0.5);
  const man = person(X, "friendC", "friend", "friend"), a = person(X, "friendA", "friend", "friend"), b = person(X, "friendB", "friend", "friend");
  const table = thing(X, "table", () => ART.table.frames, "table");
  man.el.dataset.who = "man";
  show(X, table, cx, y, 1, 0);
  show(X, man, cx, y - 8, 1);
  show(X, a, cx - 32, y, 1);
  await $(show(X, b, cx + 32, y, -1));
  await $(C.wait(1200));
  C.pose(a, 5); // she cuts
  await $(C.wait(1400));
  C.pose(table, 1);
  await $(C.wait(700));
  poses(X, [[a, 6], [b, 6], [man, 6]]);
  await $(C.wait(1800));
  poses(X, [[a, 7], [b, 7], [man, 7]]);
  await $(C.wait(1400));
  poses(X, [[a, 4], [b, 4], [man, 8]]); // he stops chewing
  await $(C.wait(1400));
  C.pose(man, 9);
  await $(C.wait(1200));
  C.pose(man, 10);
  man.el.dataset.charm = "up";
  await $(C.wait(1200));
  // the two point at him and laugh: he brings the next one
  for (let i = 0; i < 6; i++) {
    poses(X, [[a, i % 2 ? 12 : 11], [b, i % 2 ? 11 : 12]]);
    bob(run, a, [0, -2, 0], 300);
    bob(run, b, [0, -2, 0], 300);
    await $(C.wait(700));
  }
  await $(C.wait(1500));
  await $(hide(X, [table, man, a, b], 800));
}

async function dress(X) {
  const { C, run, P, l, w, y } = X, sx = l + Math.round(w * 0.38), pinned = P.hem === "all" ? 2 : 0;
  const hand = thing(X, "hand", () => [handFrame(0), handFrame(1)], "hand");
  const curtain = thing(X, "curtain", () => [curtainRows()], "curtain");
  const stand = thing(X, "stand", () => ART.stand.frames, "stand");
  const her = person(X, "seamstress", "seamstress", "seamstress");
  const cx = Math.min(l + w - 20, sx + 66), hy = y - 42;
  stand.el.dataset.hem = P.hem;
  show(X, curtain, cx, y, 1, 0);
  show(X, stand, sx, y, 1, pinned);
  await $(show(X, her, sx + 32, y, -1, 5)); // on her knees
  const pin = async (frame, n) => { for (let i = 0; i < n; i++) { C.pose(her, frame); await $(C.wait(600)); C.pose(her, 5); await $(C.wait(350)); } };
  await $(C.wait(600));
  await pin(6, 4);
  C.place(hand, cx, hy, 1);
  C.pose(hand, 0, 1);
  hand.el.style.opacity = "1"; // behind the curtain, out of sight
  const reach = sx + 44;
  await $(C.move(hand.el, [C.at(hand, cx, hy), C.at(hand, reach, hy)], 900, "ease-out"));
  hand.x = reach;
  hand.el.dataset.out = "1";
  await $(C.wait(2200));
  C.pose(her, 8); // a nod
  await $(C.wait(700));
  C.pose(her, 5);
  await $(C.wait(300));
  await pin(7, 3);
  stand.el.dataset.sleeve = "1";
  C.pose(stand, pinned + 1);
  C.pose(her, 5);
  await $(C.wait(600));
  C.pose(hand, 1);
  await $(C.wait(2200));
  delete hand.el.dataset.out;
  await $(C.move(hand.el, [C.at(hand, reach, hy), C.at(hand, cx, hy)], 900, "ease-in"));
  hand.x = cx;
  hand.el.style.opacity = "0";
  await pin(6, 2);
  await $(hide(X, [curtain, stand, her], 800));
}

async function arrive(X) {
  const { C, run, P, l, w, y } = X, dx = l + Math.round(w * 0.64);
  const door = thing(X, "door", () => [doorRows()], "door");
  glow(X, door, 26, 40, P.fog ? 80 : 46);
  const man = person(X, "man", "man", "man"), her = toulou(X, "turq", EYES(P), { speed: Math.max(X.speed, 46), cycle: 300 });
  show(X, door, dx, y, 1, 0);
  await $(show(X, man, Math.min(l + w - 14, dx + 38), y, -1));
  await $(C.wait(500));
  await $(show(X, her, l + 22, y - 2, 1));
  await $(walk(X, her, dx - 4));
  await $(C.wait(800));
  C.pose(her, POSE.back, 1); // over her shoulder
  await $(C.wait(2000));
  C.pose(her, 4, 1);
  C.pose(man, 11, -1); // he bows her in
  man.el.dataset.bow = "1";
  await $(C.wait(900));
  await $(C.move(her.el, [C.at(her, her.x, her.y), C.at(her, dx, y - 8)], 700));
  await $(fade(X, her, 0, 700));
  await $(C.wait(900));
  C.pose(man, 4, -1);
  await $(C.wait(1200));
  await $(hide(X, [door, man], 800));
}

async function home(X) {
  const { C, run, P, l, w, y } = X;
  const her = toulou(X, P.tone, "shoes", { speed: Math.max(30, w / 16), cycle: 560 });
  await $(show(X, her, l + 24, y, 1));
  await $(walk(X, her, l + Math.round(w * 0.5)));
  await $(C.wait(900));
  C.pose(her, POSE.back, 1); // is anybody looking?
  await $(C.wait(1400));
  her.el.dataset.step = "1";
  for (let i = 0; i < 6; i++) {
    C.pose(her, i % 2 ? POSE.waveR : POSE.waveL, i < 4 ? 1 : -1);
    bob(run, her, [0, -6, 0], 380);
    await $(C.wait(420));
  }
  delete her.el.dataset.step;
  C.pose(her, 4, 1);
  await $(C.wait(500));
  await $(walk(X, her, l + w - 24));
  await $(fade(X, her, 0, 600));
}

// One partner asks: she holds out her hand, he: me? she nods, he takes it.
async function ask(X, she, he) {
  const { C } = X;
  C.pose(she, POSE.offer, 1);
  she.el.dataset.beat = "offer";
  await $(C.wait(2200));
  C.pose(he, 5, -1); // behind him?
  await $(C.wait(900));
  C.pose(he, 6, -1); // me?
  await $(C.wait(1100));
  C.pose(she, POSE.nod, 1);
  await $(C.wait(500));
  C.pose(she, POSE.holdA, 1); // he takes it
  C.pose(he, 7, -1);
  she.el.dataset.hand = "1";
  he.el.parentNode.appendChild(he.el); // his hand lies on her glove
  await $(C.wait(900));
}
// A pair in hold: `gap` px between the two middles, side -1 with her on the
// left. Each hand reaches half the way, so the two stay together; his is drawn
// over her glove.
const HER = { 32: POSE.holdA, 24: POSE.hold6, 16: POSE.hold4, 8: POSE.hold2 }, HIS = { 32: 7, 24: 13, 16: 14, 8: 15 }, AWED = { 32: 16, 24: 17, 16: 18, 8: 19 };
const TURN = [[24, 1], [16, 1], [8, 1], [8, -1], [16, -1], [24, -1], [32, -1]];
function couple(X, she, he, cx, y, gap, side, o = {}) {
  const { C } = X, half = gap / 2;
  C.pose(she, o.sway && gap === 32 ? POSE.holdB : HER[gap], -side);
  C.pose(he, (o.awed ? AWED : HIS)[gap], side);
  if (o.awed) he.el.dataset.wonder = "1";
  C.place(she, cx + side * half, y + (o.front === she ? 2 : 0));
  C.place(he, cx - side * half, y + (o.front === he ? 2 : 0));
  const top = o.front || he;
  top.el.parentNode.appendChild(top.el);
}
// She leads him to the middle, walking backwards, the hands joined.
async function lead(X, she, he, x) {
  const { C } = X, v = 40, from = she.x, ms = (Math.abs(x - from) / v) * 1000;
  delete she.el.dataset.beat;
  C.cycle(she, POSE.holdA, 2, 420, 1);
  C.cycle(he, 8, 2, 420, -1); // his hand stays in hers all the way
  she.x = x; he.x = x + CLOSE;
  await $(Promise.all([
    C.move(she.el, [C.at(she, from, she.y), C.at(she, x, she.y)], ms),
    C.move(he.el, [C.at(he, from + CLOSE, he.y), C.at(he, x + CLOSE, he.y)], ms),
  ]));
  C.pose(she, POSE.holdA, 1);
  C.pose(he, 7, -1);
}
async function ball(X) {
  const { C, run, P, l, w, y } = X, B = ballPlaces(w), red = P.tone === "red", tones = red ? ["red", "red"] : ["turq", "plum"];
  const card = X.tied;
  const fixtures = [];
  if (card) {
    const n = Math.max(40, Math.floor(w / 2) - 3);
    const lamps = thing(X, `lamps${n}`, () => [lampRows(n)], "lamps"), floor = thing(X, `floor${n}`, () => [floorRows(n)], "floor");
    const pod = thing(X, `pod${B.narrow ? 18 : 34}`, () => [podiumRows(B.narrow ? 18 : 34)], "podium");
    const W = lamps.w;
    for (let x = 6, i = 0; x < n - 4; x += 11, i++) if (i % 2 === 0) glow(X, lamps, x * 2 + 4, 8 + Math.round(Math.sin((x / (n - 1)) * Math.PI) * 6), P.fog ? 46 : 18);
    fixtures.push(lamps, floor, pod);
    show(X, lamps, l + w / 2, y, 1, 0);
    show(X, floor, l + w / 2, y + 3, 1, 0);
    show(X, pod, l + (B.narrow ? 22 : 38), y, 1, 0);
  }
  const band = card ? [person(X, "drummer", "drummer", "drummer")] : [];
  if (card && !B.narrow) band.push(person(X, "horn", "horn", "horn"));
  band.forEach((a, i) => show(X, a, l + (B.narrow ? 20 : 22 + i * 32), y - 4, 1));
  let on = true;
  const loops = band.length ? [playing(X, band.map((a, i) => (i ? [a, 4, 5] : [a, 5, 6])), () => on), music(X, band, () => on)] : [];
  const M = [0, 1].slice(0, B.couples).map((i) => person(X, i ? "man2" : "man", "man", "man", { extra: red ? { glove: "8" } : {} }));
  const at = [B.A, B.B];
  await $(Promise.all(M.map((he, i) => show(X, he, l + at[i], y, -1))));
  if (P.hot) {
    await $(C.wait(300));
    M.forEach((he) => { C.pose(he, 10, -1); he.el.dataset.wipe = "1"; });
    await $(C.wait(1800));
    M.forEach((he) => { C.pose(he, 4, -1); delete he.el.dataset.wipe; });
  }
  const S = [];
  const c = [B.c1, B.c2];
  for (let i = 0; i < M.length; i++) {
    const she = toulou(X, tones[i], "side", { speed: 40, cycle: 380 });
    S.push(she);
    const goal = l + at[i] - CLOSE;
    await $(show(X, she, goal - Math.min(54, i ? B.B - B.A + 14 : B.A - CLOSE - B.c1 + 40), y, 1));
    await $(walk(X, she, goal));
    await ask(X, she, M[i]);
    await lead(X, she, M[i], l + c[i]);
  }
  // both couples dance in hold, turning: they change places, and change back, hand in hand
  const cx = M.map((he, i) => l + c[i] + CLOSE / 2);
  const step = async (gap, side, o) => {
    S.forEach((she, i) => couple(X, she, M[i], cx[i] + (o.drift || 0), y, gap, side, { awed: true, ...o, front: o.front === "her" ? she : o.front === "him" ? M[i] : null }));
    await $(C.wait(o.ms));
  };
  const beats = async (side, n) => {
    for (let k = 0; k < n; k++) {
      S.forEach((she, i) => { bob(run, she, [0, -3, 0], 520); bob(run, M[i], [0, -3, 0], 520); });
      await step(32, side, { drift: [0, 5, 0, -5][k % 4], sway: k % 2, ms: 560 });
    }
  };
  let side = -1;
  await beats(side, 3);
  for (let turn = 0; turn < 4; turn++) {
    S.forEach((she) => { she.el.dataset.turn = "1"; });
    for (const [gap, s] of TURN) await step(gap, side * s, { front: turn % 2 ? "him" : "her", ms: 250 });
    side = -side;
    S.forEach((she) => { delete she.el.dataset.turn; she.el.dataset.side = side < 0 ? "left" : "right"; });
    await beats(side, turn === 3 ? 2 : 1);
  }
  S.forEach((she) => { delete she.el.dataset.hand; });
  // the music ends
  on = false;
  await Promise.all(loops);
  band.forEach((a) => C.pose(a, a === band[0] ? 4 : 7, 1)); // the horn comes down
  S.forEach((she, i) => { C.pose(she, POSE.plain, 1); C.pose(M[i], 4, -1); delete M[i].el.dataset.wonder; });
  await $(C.wait(900));
  const she = S[0], he = M[0];
  C.pose(she, POSE.finger, 1); // one finger where her mouth is
  she.el.dataset.beat = "finger";
  await $(C.wait(2600));
  delete she.el.dataset.beat;
  // and off among the dancers, behind them
  const floorMates = [...M, ...S.slice(1)].map((a) => a.el);
  she.el.parentNode.insertBefore(she.el, [...she.el.parentNode.children].find((el) => floorMates.includes(el)));
  she.y = y - 5;
  const end = l + w - 20;
  C.place(she, she.x, she.y, 1);
  C.pose(he, 4, 1); // he looks after her
  await $(walk(X, she, end));
  he.el.dataset.beat = "after";
  await $(fade(X, she, 0, 700));
  await $(C.wait(2200));
  if (P.hot) { M.forEach((m) => C.pose(m, 10)); await $(C.wait(1400)); }
  await $(hide(X, [...fixtures, ...band, ...M, ...S.slice(1)], 800));
}

// A walk along the whole stage: fade in standing at its start, walk, fade out standing at its end.
async function cross(X, a, delay, o = {}) {
  const { C, l, w } = X, y = X.y - 3, half = a.w / 2;
  await $(C.wait(delay));
  await $(show(X, a, l + half - 2, y, 1, 4, 450));
  for (const [x, act] of o.stops || []) { await $(walk(X, a, x)); await $(act(a)); }
  await $(walk(X, a, l + w - half + 2));
  await $(fade(X, a, 0, 450));
}
// The puddles the card holds now (viewport px from, to).
const puddlesOf = (X) => { const c = X.L && DECOR.all.find((o) => o.el === X.L.c.el); return (c && c.puddles) || []; };
// In the rain each walker steps over every puddle in its way: up as its front
// foot reaches it, down again beyond it.
function stepOver(X, walkers, on) {
  if (!X.P.rain) return Promise.resolve();
  return safe(async () => {
    const was = new Map(), done = new Map(walkers.map((a) => [a, new Set()]));
    while (on()) {
      for (const a of walkers) {
        const at = actorAt(a.el);
        if (!at || !shown(a.el)) continue;
        const before = was.get(a);
        was.set(a, at.x);
        if (before == null || Math.abs(at.x - before) < 0.5) continue;
        const d = Math.sign(at.x - before), front = at.x + d * 10;
        for (const q of puddlesOf(X)) {
          const near = d > 0 ? q.x0 : q.x1;
          if (done.get(a).has(q.x0) || (front - near) * d < 0 || (front - near) * d > 16) continue;
          done.get(a).add(q.x0);
          const ms = Math.max(360, ((q.x1 - q.x0 + 16) / a.speed) * 1000);
          a.el.dataset.hop = String(Math.round((q.x0 + q.x1) / 2));
          bob(X.run, a, [0, -7, -10, -7, 0], ms);
          X.run.later(ms, () => delete a.el.dataset.hop);
        }
      }
      await $(X.C.wait(60));
    }
  });
}
// When each walker starts, so that one body and a little air lie between them.
function starts(X, list) {
  let t = 0;
  return list.map((a, i) => (i ? (t += 500 + ((list[i - 1].w + a.w) / 2 + 2) / a.speed * 1000) : 0));
}
const bandOf = (X, narrow) => { const list = [person(X, "drummer", "drummer", "drummer")]; if (!narrow) list.push(person(X, "horn", "horn", "horn")); return list; };

async function parade(X) {
  const { C, run, P, l, w, y } = X, narrow = w < 260, floor = y - 3;
  const band = bandOf(X, narrow);
  const ladies = (narrow ? ["turq"] : ["turq", "plum", "gold"]).map((t) => toulou(X, t, P.rain ? "lift" : P.hot ? "fan" : "wave"));
  const kids = [person(X, "kidA", "kid", "child"), person(X, "kidB", "kid", "child")];
  const kx = l + (narrow ? 92 : Math.max(100, Math.round(w * 0.3)));
  kids.forEach((k, i) => show(X, k, kx + i * 26, y, -1));
  const list = [...band, ...ladies], at = starts(X, list), last = ladies[ladies.length - 1];
  // where each one stops: the last lady before the children, the others on beyond them
  const spots = list.map((a, i) => l + w - 22 - list.slice(0, i).reduce((x, o, j) => x + (o.w + list[j + 1].w) / 2 + 2, 0));
  spots[spots.length - 1] = kx - 36;
  let on = true, going = true, arrived = 0, bowed = false;
  const notes = music(X, band, () => on), hops = stepOver(X, list, () => going);
  const curtsy = async () => {
    C.pose(last, POSE.take, 1);
    last.el.dataset.curtsy = "hold";
    await $(C.wait(700));
    C.pose(last, POSE.dip, 1); // deep
    last.el.dataset.curtsy = "deep";
    await $(C.wait(1500));
    C.pose(last, POSE.take, 1);
    await $(C.wait(500));
    // the two look at each other
    C.pose(kids[0], 4, 1);
    C.pose(kids[1], 4, -1);
    await $(C.wait(1000));
    C.pose(kids[0], 4, -1);
    kids.forEach((k) => { C.pose(k, 9, -1); k.el.dataset.curtsy = "1"; });
    await $(C.wait(1400));
    for (let i = 0; i < 5; i++) {
      kids.forEach((k, j) => { delete k.el.dataset.curtsy; C.pose(k, 5, -1); k.el.dataset.laugh = "1"; bob(run, k, [0, -3 - ((i + j) % 2) * 2, 0], 300); });
      await $(C.wait(360));
    }
    kids.forEach((k) => { delete k.el.dataset.laugh; });
    delete last.el.dataset.curtsy;
    C.pose(last, 4, 1);
    return true;
  };
  // the children are in front: whoever passes them goes behind
  kids.forEach((k) => k.el.parentNode.appendChild(k.el));
  await $(Promise.all(list.map((a, i) => safe(async () => {
    await $(C.wait(at[i]));
    await $(show(X, a, l + a.w / 2 - 2, floor, 1, 4, 450));
    if (!P.storm) {
      await $(walk(X, a, spots[i]));
      arrived++;
      if (a === last) {
        while (arrived < list.length) await $(C.wait(100));
        await $(curtsy());
        bowed = true;
      } else {
        // waiting for her in step
        C.pose(a, -1, 1);
        while (!bowed) await $(C.wait(100));
      }
    }
    await $(walk(X, a, l + w - a.w / 2 + 2));
    await $(fade(X, a, 0, 450));
  }))));
  on = false;
  going = false;
  await Promise.all([notes, hops]);
  await $(hide(X, kids));
}

async function wedding(X) {
  const { C, run, P, l, w, y } = X, bx = l + Math.round(w * 0.5);
  const drum = person(X, "drummer", "drummer", "drummer"), bride = person(X, "bride", "bride", "bride"), groom = person(X, "groom", "groom", "groom");
  const man = person(X, "blush", "man", "catcher");
  const kids = [person(X, "kidA", "kid", "child"), person(X, "kidB", "kid", "child")];
  const posy = pic("posy", () => bouquet);
  kids.forEach((k, i) => show(X, k, bx + 66 + i * 26, y, -1));
  kids.forEach((k) => k.el.parentNode.appendChild(k.el));
  man.el.parentNode.appendChild(man.el);
  let on = true;
  const notes = music(X, [drum], () => on);
  const front = safe(() => cross(X, drum, 0));
  const lead = l + 26;
  let going = true;
  const hops = stepOver(X, [drum, bride, groom], () => going);
  await $(C.wait((60 / drum.speed) * 1000));
  await $(Promise.all([show(X, bride, lead, y - 3, 1), show(X, groom, lead + 28, y - 3, 1)]));
  // both very solemn, arm in arm
  await $(Promise.all([walk(X, bride, bx), walk(X, groom, bx + 28)]));
  await $(show(X, man, bx - 60, y, 1)); // a man at the side
  // rice out of their hands, over the pair
  const grain = pic("rice", () => GRAIN, OVER), flights = [];
  for (let i = 0; i < 12; i++) {
    const j = i % 2, k = kids[j];
    C.pose(k, i % 4 < 2 ? 6 : 7, -1);
    k.el.dataset.rice = "1";
    const from = { x: k.x - 12, y: y - (i % 4 < 2 ? 24 : 16) }, to = { x: bx - 4 + ((i * 17) % 44), y: y - 44 - ((i * 7) % 16) };
    flights.push(C.toss(grain, 0, from, to, 26 + (i % 3) * 6, 800));
    flights.push(C.toss(grain, 0, from, { x: to.x + 14, y: to.y + 12 }, 18, 900));
    await $(C.wait(200));
  }
  await Promise.all(flights);
  kids.forEach((k) => { C.pose(k, 4, -1); delete k.el.dataset.rice; });
  // over her shoulder
  C.pose(bride, 5, 1);
  await $(C.wait(1100));
  C.pose(bride, 6, 1);
  // the bunch leaves her hand for his: she keeps none
  C.swap(bride, pic("p-bride-tossed", () => personRows("bride", "bride", { tossed: true, wind: P.wind })));
  await $(C.toss(posy, 0, { x: bride.x - 14, y: bride.y - 46 }, { x: man.x + 11, y: man.y - 26 }, 14, 900));
  C.pose(man, 12, 1);
  await $(C.wait(700));
  const red = pic("p-blush-red", () => tint(personRows("blush", "man"), { S: "r" }, true).map((f) => f.map((r) => r.replace(/h/g, "r"))));
  C.swap(man, red);
  man.el.dataset.red = "1";
  C.pose(man, 12, 1);
  await $(C.wait(1800));
  const out1 = (a, x) => safe(async () => { await $(walk(X, a, x)); await $(fade(X, a, 0, 450)); });
  await $(Promise.all([front, out1(bride, l + w - 52), out1(groom, l + w - 20)]));
  on = going = false;
  await hops;
  await notes;
  await $(hide(X, [man, ...kids]));
}

async function red(X) {
  const { C, run, P, l, w, y } = X, narrow = w < 260;
  const band = bandOf(X, narrow), ladies = (narrow ? [0] : [0, 1, 2]).map(() => toulou(X, "red", P.rain ? "lift" : "fan"));
  const list = [...band, ...ladies], at = starts(X, list);
  // each one's place when they halt to dance, front first
  const spots = [];
  list.reduce((x, a, i) => { const s = x - (i ? (list[i - 1].w + a.w) / 2 + 2 : a.w / 2); spots.push(s); return s; }, l + w - 8);
  const low = Math.min(0, spots[spots.length - 1] - (l + 22));
  let on = true, arrived = 0, going = true;
  const notes = music(X, band, () => on), hops = stepOver(X, list, () => going);
  const dance = async (a) => {
    if (P.storm) return true;
    arrived++;
    C.pose(a, 4, 1);
    while (arrived < list.length) await $(C.wait(100));
    const lady = ladies.includes(a);
    for (let i = 0; i < 10; i++) {
      if (lady) { C.pose(a, i % 2 ? POSE.fan : POSE.fanShut, 1); a.el.dataset.fan = i % 2 ? "open" : "shut"; bob(run, a, [0, -4, 0], 420); }
      else C.pose(a, a === band[0] ? (i % 2 ? 5 : 6) : 4 + (i % 2), 1);
      await $(C.wait(560));
    }
    if (lady) { C.pose(a, POSE.fan, 1); a.el.dataset.fan = "open"; await $(C.wait(900)); delete a.el.dataset.fan; }
    return true;
  };
  await $(Promise.all(list.map((a, i) => safe(() => cross(X, a, at[i], { stops: [[spots[i] - low, dance]] })))));
  on = going = false;
  await Promise.all([notes, hops]);
}

async function farewell(X) {
  const { C, run, P, l, w, y } = X, floor = y - 3;
  const v = P.storm ? X.speed : Math.max(24, (w - 100) / 16);
  const drum = person(X, "drummer", "drummer", "drummer", { speed: v, cycle: 1100 });
  const back = toulou(X, "mourn", "push", { speed: v, cycle: 800 }), front = toulou(X, "mourn", "pull", { speed: v, cycle: 800 });
  const mourner = toulou(X, "mourn", "hanky", { speed: v, cycle: 800 });
  const barrow = (f) => pic(`vaval${f}`, () => Array(5).fill(VAVAL[f])); // the same picture walking and standing
  const cart = actor(X, barrow(0), "vaval", { speed: v });
  LOOKS.dress(run, cart.el, X.look, { umbrella: null, strips: { snow: X.look.acc === "snow" ? pic("snow-vaval", () => snowRows(Array(5).fill(VAVAL[0])), OVER) : null }, sweat: false });
  const bx = l + Math.round(w * 0.5);
  const stopAt = [[back, bx - 42], [cart, bx], [front, bx + 42]];
  X.slow = 550;
  let going = true;
  const hops = stepOver(X, [drum, back, front, mourner], () => going);
  const first = safe(async () => {
    await $(show(X, drum, l + 18, floor, 1));
    await $(walk(X, drum, bx + 82));
    C.pose(drum, 4, 1);
  });
  await $(C.wait((150 / v) * 1000));
  const rig = [[back, l + 24], [cart, l + 66], [front, l + 108]];
  await $(Promise.all(rig.map(([a, x]) => show(X, a, x, floor, 1, a === cart ? 0 : 4))));
  const third = safe(async () => {
    await $(C.wait((46 / v) * 1000));
    await $(show(X, mourner, l + 20, floor, 1));
    await $(walk(X, mourner, bx - 82));
  });
  await $(Promise.all(stopAt.map(([a, x]) => safe(async () => { await $(walk(X, a, x)); }))));
  await $(Promise.all([first, third]));
  if (!P.storm) {
    await $(C.wait(700));
    // she comes up behind the barrow and sets his paper crown straight
    for (const a of [back.el, cart.el]) a.parentNode.appendChild(a);
    mourner.el.parentNode.insertBefore(mourner.el, back.el);
    mourner.y = floor - 6;
    C.place(mourner, mourner.x, mourner.y, 1);
    await $(walk(X, mourner, bx - 22, 34));
    C.pose(mourner, POSE.crown, 1);
    mourner.el.dataset.crown = "1";
    await $(C.wait(1400));
    C.swap(cart, barrow(1));
    cart.el.dataset.crown = "straight";
    await $(C.wait(1400));
    delete mourner.el.dataset.crown;
    C.pose(mourner, POSE.plain, 1);
    await $(walk(X, mourner, bx - 82, 34));
    mourner.y = floor;
    C.place(mourner, mourner.x, floor, 1);
    for (const [a, f] of [[back, POSE.bow], [front, POSE.bow], [mourner, POSE.bow]]) C.pose(a, f, a === front ? -1 : 1);
    mourner.el.dataset.bow = "1";
    await $(C.wait(2000));
    delete mourner.el.dataset.bow;
    for (const a of [back, front, mourner]) C.pose(a, 4, 1);
    await $(C.wait(400));
  }
  // they wheel him off, passing in front of the drummer
  const end = l + w - 24;
  const go = (a, x) => safe(async () => { await $(walk(X, a, x, v * 1.3)); await $(fade(X, a, 0, 500)); });
  await Promise.all([go(front, end), go(cart, end), go(back, end), go(mourner, end)]);
  // all of them gone by: the drummer turns once round himself
  drum.el.dataset.turn = "1";
  for (const [f, d] of [[4, 1], [11, 1], [4, -1], [11, -1], [4, 1]]) {
    C.pose(drum, f, d);
    bob(run, drum, [0, -4, 0], 300);
    await $(C.wait(360));
  }
  delete drum.el.dataset.turn;
  // one last loud beat: the hand high, then down on the drum
  C.pose(drum, 10, 1);
  await $(C.wait(900));
  C.pose(drum, 6, 1);
  drum.el.dataset.strike = "1";
  bob(run, drum, [0, 3, 0], 260);
  puff(run, drum.x + 12, drum.y - 14, { n: 9, spread: 18, colour: "#f0a52a" });
  await $(C.wait(900));
  await $(go(drum, end));
  going = false;
  await hops;
}

const SCENES = { street, cake, dress, arrive, ball, home, parade, wedding, red, farewell };
const STATIC = { cake: 1, dress: 1 };

async function touloulou(run, ctx) {
  const P = plan(ctx);
  if (!(await run.settle(800))) return;
  const cards = DECOR.forPass(run.owner);
  const card = pickCard(cards, 260, { room: 66 }) || pickCard(cards, 200, { room: 66 });
  const w = card ? card.width - 8 : Math.min(360, innerWidth - 8), l = card ? card.l + 4 : 4;
  const y = card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2;
  const L = card ? { c: card, x0: l, x1: l + w, y } : null;
  // a long card is crossed in the same time as a short one
  const speed = Math.max(40, w / 14) * (P.storm ? 1.6 : 1);
  return castPass(run, { legs: L ? [L] : null, speed, cycle: 480, stand: 4 }, async (C) => {
    const X = { C, run, P, ctx, L, l, w, y, speed, tied: !!card, look: LOOKS.of(ctx, P.indoor ? { indoor: true } : {}) };
    if (!card && P.scene === "ball") {
      // no card: one couple dances along the bottom
      X.w = Math.min(innerWidth - 8, 259);
    }
    if (!card && !["ball", "street", "cake", "dress", "arrive", "home"].includes(P.scene)) { X.w = innerWidth - 8; X.speed = Math.max(40, X.w / 14); }
    await SCENES[P.scene](X);
    return true;
  });
}

defineSeason({
  id: "touloulou-fr",
  name: "Carnaval de Guyane",
  since: "0.3.4",
  version: 2,
  aka: ["bal paré-masqué"],
  cultures: ["france"],
  date: DATE.westernEaster(-49, 4),
  region: "Guyane",
  parts: { lead: { days: 2 }, after: { days: 0 } },
  play: touloulou,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a Touloulou", select: '[data-sf-actor="touloulou"]' },
  },
  internals: { ART, TL_PAL, TONES, POSE, TABLE, plan, ballPlaces, touRows, personRows, VAVAL },
});
} // end of the show's own code
}

// Skyfolk 0.3.6, show file "st-urhos-day-us": built from src/seasons/st-urhos-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "st-urhos-day-us";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, blankFirst, breath, cardLeg, castPass, cell, defineSeason, diaryOf, edgeLeg, follow, grid, lazyArt, line, nod, out, pen, puff, px, rise, safe, shown, snowTop, upperCards, windOf } = K;
{ // the show's own code
// st-urhos-day-us: St. Urho's Day, 16 March (a bearded man of a tall tale shouts the grasshoppers off a grape vine; purple and green, a very short parade with a giant grasshopper, mojakka soup)
//
// Finnish Americans in Minnesota made up Urho in the 1950s. He is a tall-tale
// hero in a plain belted tunic: nothing of a church, no flag, no drink, and
// the fork never points at an animal. The grasshoppers are shouted away
// unharmed. The napkins, the visitor in the soup, the night, the hours and the
// weather are the show's own.

// ---- art
const UR_PAL = {
  ...PAL,
  P: "#7b4bb0", Q: "#55307f", E: "#3f9a56", F: "#276a39", T: "#8f7e6c", t: "#64564a", B: "#3b2c22", L: "#3a3d4c",
  K: "#7a4a24", j: "#563214", Y: "#d9b45a", h: "#c7c7d0", z: "#3a1610", m: "#a8433a", H: "#6fd13a", G: "#2c8a20",
  N: "#d6ea62", V: "#7a4d2a", Z: "#4a2c16", 1: "#47216a", 2: "#7c48a6", I: "#b4bac4", J: "#6d737e", C: "#efe6d0",
  W: "#f3f1ea", q: "#c8935a", M: "#d68a80", R: "#8a5a3a", X: "#c9a57a", A: "#8d98ac", c: "#e6d9b4", x: "#86bff0",
};
const SIZE = {
  big: { W: 46, H: 44, legs: 9, torso: 12, head: 8, hw: 9, tw: 14 },
  adult: { W: 34, H: 34, legs: 7, torso: 8, head: 7, hw: 7, tw: 8 },
  old: { W: 34, H: 34, legs: 6, torso: 8, head: 7, hw: 7, tw: 8 },
  child: { W: 34, H: 28, legs: 4, torso: 6, head: 6, hw: 7, tw: 7 },
};
const thick = (g, x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); line(g, x0, y0 + 1, x1, y1 + 1, ch); };
const beanie = (H, x, y, w, ch, dk) => { H(x + 1, x + w - 2, y - 2, ch); H(x, x + w - 1, y - 1, ch); H(x, x + w - 1, y, ch); H(x - 1, x + w, y + 1, ch); H(x - 1, x + w, y + 2, dk); };
// One figure facing right. o: size, coat, dark, hair, hat ("beanie" | "cap" | "hood"), hatC, scarf, glasses, beard, bag, hot, wind.
// p: legs ("a" | "b" | "bend" | "sit"), near/far hand [dx from the middle, dy from the shoulder line], view (1 ahead, 0 front, -1 back),
// head [dx, dy], mouth ("open" | "wide"), eyes ("shut"), puff, hold(pens, at), hatC, scarf.
function figure(o, p = {}) {
  const z = SIZE[o.size || "adult"], g = grid(z.W, z.H), [P, H, V] = pen(g), cx = z.W >> 1, big = o.size === "big";
  const sit = p.legs === "sit", bend = p.legs === "bend", ground = z.H - 1;
  const legTop = sit ? z.H - 3 : ground - z.legs + 1, tTop = legTop - z.torso + (bend ? 4 : 0), lean = bend ? 4 : (p.lean || 0);
  const [hdx, hdy] = p.head || [0, 0], hx = cx - (z.hw >> 1) + lean + hdx + (bend ? 2 : 0), hy = tTop - z.head + hdy + (bend ? 1 : 0);
  const coat = p.coat || o.coat, dark = o.dark, scarf = p.scarf !== undefined ? p.scarf : o.scarf, lw = big ? 4 : o.size === "child" ? 2 : 3;
  const near = p.near || [(z.tw >> 1) + 1, z.torso - 2], far = p.far || [-(z.tw >> 1) - 2, z.torso - 2];
  const arm = (side, to, sleeve) => {
    const sx = cx + lean + side * ((z.tw >> 1) - 2), sy = tTop + 1, ex = cx + to[0], ey = tTop + to[1];
    thick(g, sx, sy, ex, ey, sleeve);
    if (big) line(g, sx + 1, sy, ex + 1, ey, sleeve);
    if (o.hot) thick(g, Math.round((sx + ex) / 2), Math.round((sy + ey) / 2), ex, ey, "s");
    const s = big ? 3 : 2;
    for (let i = 0; i < s; i++) H(ex, ex + s - 1, ey + i, "s");
  };
  // legs and boots
  if (!sit) {
    const step = { a: [-3, 3], b: [2, -2] }[p.legs] || [0, 0];
    [[cx - lw, step[0], "L"], [cx + 1, step[1], "L"]].forEach(([x, d, ch]) => {
      for (let i = 0; i < z.legs; i++) {
        const k = i / (z.legs - 1), xx = Math.round(x + d * k + (bend ? 3 * Math.sin(k * 3.1) : 0)), low = i >= z.legs - (big ? 4 : 2);
        H(xx, xx + lw - 1 + (i === z.legs - 1 ? 1 : 0), legTop + i, low ? "B" : ch);
      }
    });
  }
  arm(-1, far, dark);
  // body: a jacket, or the long belted tunic
  const wide = p.puff ? 2 : 0, x0 = cx - (z.tw >> 1), x1 = x0 + z.tw - 1;
  const bottom = tTop + z.torso + (big ? 2 : sit ? 3 : 0) - 1;
  for (let y = tTop; y <= bottom; y++) {
    const k = 1 - (y - tTop) / z.torso, d = Math.round(lean * Math.max(0, k)), w = y > tTop && y < tTop + 7 ? wide : 0;
    H(x0 + d - w + (y === tTop ? 1 : 0), x1 + d + w - (y === tTop ? 1 : 0), y, coat);
  }
  if (big) { const by = tTop + z.torso - 4; H(x0, x1, by, "B"); H(x0, x1, by + 1, "B"); P(cx + 2, by, "y"); P(cx + 2, by + 1, "y"); }
  else V(cx + 1 + Math.round(lean / 2), tTop + 2, tTop + z.torso - 2, dark);
  // the head
  const view = p.view === undefined ? 1 : p.view, w = z.hw;
  for (let i = 0; i < z.head; i++) H(hx + (i === 0 || i === z.head - 1 ? 1 : 0), hx + w - 1 - (i === 0 || i === z.head - 1 ? 1 : 0), hy + i, "s");
  const hair = o.hair || "a", ey = hy + 3 + (p.eyeDy || 0);
  H(hx + 1, hx + w - 2, hy, hair); H(hx, hx + w - 1, hy + 1, hair);
  if (view === 1) { V(hx, hy + 1, hy + z.head - 3, hair); P(hx + w, hy + 4, "s"); }
  else if (view === -1) { V(hx + w - 1, hy + 1, hy + z.head - 3, hair); P(hx - 1, hy + 4, "s"); }
  else { V(hx, hy + 1, hy + 3, hair); V(hx + w - 1, hy + 1, hy + 3, hair); }
  const eyes = view === 1 ? [w - 4, w - 2] : view === -1 ? [1, 3] : [2, w - 3];
  for (const e of eyes) { if (p.eyes === "shut") { P(hx + e, ey, "R"); } else P(hx + e, ey, "k"); }
  if (o.glasses) { P(hx + eyes[0] - 1, ey, "J"); P(hx + eyes[1] + 1, ey, "J"); for (const e of eyes) P(hx + e, ey + 1, "A"); }
  const mx = hx + (view === 1 ? w - 4 : view === -1 ? 1 : (w >> 1) - 1);
  if (o.woman) { const bx = view === -1 ? hx + w - 1 : hx - 2; H(bx, bx + 2, hy + 1, hair); H(bx, bx + 2, hy + 2, hair); H(bx, bx + 1, hy + 3, hair); }
  if (o.long) { V(hx - 1, hy + 2, hy + z.head, hair); V(hx, hy + 3, hy + z.head, hair); }
  if (o.beard) {
    const top = hy + 5, wd = o.wind || 0;
    for (let i = 0; i < 8; i++) {
      const cut = i > 4 ? i - 4 : 0, sh = wd * Math.max(0, i - 2);
      H(hx + cut + Math.min(0, sh) + (i === 0 ? 0 : 0), hx + w - 1 - cut + Math.max(0, sh), top + i, i % 3 === 2 ? "j" : "K");
    }
    H(hx + 1, hx + w - 2, top - 1, "s"); P(hx, top - 1, "K"); P(hx + w - 1, top - 1, "K");
    H(mx - 1, mx + 2, top, "j");
    const m = hx + (view === 0 ? (w >> 1) : w - 3);
    if (p.mouth === "wide") { for (let i = 0; i < 5; i++) H(m - (i && i < 4 ? 3 : 2), m + (i && i < 4 ? 2 : 1), top + i, "z"); H(m - 2, m, top + 4, "m"); H(m - 1, m, top + 3, "m"); }
    else if (p.mouth === "open") { H(m - 1, m + 1, top + 1, "z"); H(m - 1, m + 1, top + 2, "z"); }
    else H(m - 1, m + 1, top + 1, "z");
  } else if (p.mouth) { H(mx, mx + 1, hy + z.head - 2, "z"); H(mx, mx + 1, hy + z.head - 1, "z"); }
  else H(mx, mx + 1, hy + z.head - 2, "m");
  // hats
  const hat = p.hat !== undefined ? p.hat : o.hat, hc = o.hatC;
  if (hat === "beanie") beanie(H, hx, hy, w, hc, hc === "P" ? "Q" : "F");
  if (hat === "beanie" && o.pom) { H(hx + 2, hx + 3, hy - 3, hc); H(hx + 2, hx + 3, hy - 4, hc); }
  if (hat === "cap") { const u = p.capUp || 0; H(hx + 1, hx + w - 2, hy - 2 - u, "t"); H(hx, hx + w - 1, hy - 1 - u, "T"); H(hx, hx + w - 1, hy - u, "T"); H(hx - 1, hx + w + 2, hy + 1 - u, "t"); }
  if (hat === "hood") {
    const hd = o.hoodC || coat;
    H(hx, hx + w - 1, hy - 2, hd); H(hx - 1, hx + w, hy - 1, hd); H(hx - 1, hx + w, hy, hd); H(hx - 1, hx + w, hy + 1, hd);
    for (let y = hy + 2; y <= hy + z.head; y++) { if (view !== -1) H(hx - 1, hx, y, hd); if (view !== 1) H(hx + w - 1, hx + w, y, hd); }
    if (view === 1) P(hx + w, hy + 2, hd);
  }
  if (hat === "beanie" && p.hooded) { // the rain hood stays round the hat
    const hd = o.hoodC || coat;
    for (let y = hy + 1; y <= hy + z.head; y++) { if (view !== -1) H(hx - 2, hx - 1, y, hd); if (view !== 1) H(hx + w, hx + w + 1, y, hd); }
    if (view === 1) H(hx - 1, hx, hy + z.head, hd);
  }
  if (scarf && !o.beard) {
    H(hx, hx + w - 1, tTop - 1, scarf); H(hx - 1, hx + w, tTop, scarf);
    const wd = o.wind || 0;
    if (wd) { const from = wd < 0 ? hx - 1 : hx + w; for (let i = 0; i < 7; i++) { const y = tTop - (i > 4 ? 2 : i > 1 ? 1 : 0); V(from + wd * i, y, y + 1, scarf); } }
    else { const tx = cx + lean + 1; for (let y = tTop + 1; y <= tTop + z.torso - 3; y++) H(tx, tx + 1, y, scarf); H(tx, tx + 1, tTop + z.torso - 2, scarf === "P" ? "Q" : "F"); }
  }
  if (o.bag && !sit) { const bx = cx + 2, by = tTop + z.torso - 1; line(g, cx, tTop + 1, bx + 2, by, "R"); for (let y = by; y < by + 5; y++) H(bx, bx + 5, y, y === by ? "B" : "R"); }
  arm(1, near, coat === "T" ? "t" : dark);
  if (p.hold) p.hold({ g, P, H, V, cx, tTop, hx, hy, ground, near: [cx + near[0], tTop + near[1]], far: [cx + far[0], tTop + far[1]] });
  return out(g);
}
// ---- things drawn into hands
const forkOn = (V, H, x, top, bottom) => { // x: the handle's left column
  V(x, top + 6, bottom, "R"); V(x + 1, top + 6, bottom, "V"); H(x - 2, x + 3, top + 5, "I"); H(x - 2, x + 3, top + 6, "J");
  V(x - 2, top, top + 4, "I"); V(x + 3, top, top + 4, "I"); V(x, top, top + 4, "I"); V(x + 1, top, top + 4, "J");
};
const hatOn = (H, x, y) => beanie(H, x, y, 7, "E", "F"); // the green hat, x y as a head's top left
const scarfHang = (V, H, x, y) => { H(x - 1, x + 3, y, "P"); H(x - 1, x + 3, y + 1, "P"); V(x, y + 2, y + 7, "P"); V(x + 1, y + 2, y + 7, "P"); H(x, x + 1, y + 8, "Q"); V(x + 3, y + 2, y + 5, "P"); };
const spoonOn = (g, H, x, y, up) => { if (up) { line(g, x + 1, y, x + 3, y - 4, "q"); H(x + 3, x + 4, y - 6, "q"); H(x + 3, x + 4, y - 5, "q"); } else { line(g, x + 1, y + 1, x + 4, y + 2, "q"); H(x + 5, x + 6, y + 2, "q"); H(x + 5, x + 6, y + 3, "q"); } };

// ---- Urho
const URHO_O = { size: "big", coat: "T", dark: "t", hair: "K", beard: true, hat: "cap" };
const forkHeld = (a) => forkOn(a.V, a.H, a.far[0] + 1, a.ground - 33, a.ground - 1);
const HOLD = { far: [-13, 3], near: [9, 9], hold: forkHeld };
const UR_POSES = [
  ["walkA", { ...HOLD, legs: "a" }], ["pass", HOLD], ["walkB", { ...HOLD, legs: "b" }], ["pass2", HOLD],
  ["stand", HOLD],
  ["plant", { far: [-13, 6], near: [-4, 8], lean: 0, head: [-1, 1], view: -1 }],
  ["free", {}], ["freeA", { legs: "a" }], ["freeB", { legs: "b" }],
  ["spitA", { far: [4, 0], near: [8, -3], head: [1, 1], mouth: "open" }],
  ["spitB", { far: [7, 3], near: [8, 1], head: [0, 1], eyeDy: 1 }],
  ["breathe", { far: [-12, 4], near: [12, 4], head: [-2, -2], puff: true, capUp: 3, eyes: "shut" }],
  ["shout", { far: [-18, 0], near: [-15, 7], head: [4, 0], lean: 2, mouth: "wide", capUp: 1 }],
  ["flinch", { far: [-6, -1], near: [8, -3], head: [-4, 0], lean: -2, eyes: "shut", view: 0 }],
  ["reach", { near: [13, -2], far: [-9, 9], lean: 1 }],
  ["holdBunch", { near: [12, 5], far: [-9, 9] }],
  ["throw", { near: [11, -12], far: [-9, 9], head: [-1, -1], mouth: "wide", eyeDy: -1 }],
  ["gulp", { near: [10, 6], far: [-9, 9], head: [-1, 0], mouth: "open" }],
  ["chew", { near: [10, 8], far: [-9, 9], eyes: "shut" }],
  ["belt", { near: [4, 8], far: [-9, 9], head: [0, 1] }],
];
const bunchOn = (H, x, y) => { H(x + 1, x + 1, y - 1, "V"); H(x - 1, x + 3, y, "1"); H(x - 1, x + 3, y + 1, "2"); H(x - 1, x + 3, y + 2, "1"); H(x, x + 2, y + 3, "1"); H(x, x + 2, y + 4, "2"); H(x + 1, x + 1, y + 5, "1"); };
const urhoSheet = (o, belt) => UR_POSES.map(([n, p]) => figure(o, {
  ...p,
  hold: (a) => {
    p.hold?.(a);
    if (belt) bunchOn(a.H, a.cx + 3, a.tTop + 10);
    if (n === "holdBunch") bunchOn(a.H, a.near[0] + 1, a.near[1] - 1);
  },
}));
const IU = Object.fromEntries(UR_POSES.map(([n], i) => [n, i]));

// ---- the town
const WOMAN_O = { size: "old", coat: "E", dark: "F", hair: "h", woman: true, glasses: true, bag: true, scarf: "P" };
const MAN_O = { size: "adult", coat: "P", dark: "Q", hair: "Y", hatC: "E" };
const WOMAN_POSES = [
  ["walkA", { legs: "a" }], ["pass", {}], ["walkB", { legs: "b" }], ["pass2", {}], ["stand", {}],
  ["lookUp", { head: [-1, -1], eyeDy: -1 }], ["lookDown", { head: [2, 2], eyeDy: 1, lean: 1 }],
  ["shakeA", { view: 0, head: [-2, 0], eyes: "shut" }], ["shakeB", { view: -1, head: [2, 0], eyes: "shut" }],
  ["nod", { head: [3, 3], lean: 2 }],
  ["bag", { near: [3, 8], head: [1, 1] }],
  ["hatPull", { near: [8, 5], hold: (a) => hatOn(a.H, a.near[0] - 1, a.near[1] - 2) }],
  ["hatHigh", { near: [10, -8], far: [8, -3], hatHand: true }],
  ["armHigh", { near: [10, -8], far: [8, -3] }],
  ["point", { near: [-15, -1], far: [-7, 5], view: -1, head: [-1, 0], mouth: "open" }],
  ["sit", { legs: "sit", near: [6, 5], far: [-5, 5] }],
  // the ladle: down into the pot (the pot hides its cup), up full, poured into a bowl
  ["dip", { near: [9, -2], head: [1, 0], hold: (a) => { a.V(a.near[0] + 1, a.near[1], a.near[1] + 6, "J"); a.H(a.near[0] - 1, a.near[0] + 2, a.near[1] + 7, "I"); a.H(a.near[0] - 1, a.near[0] + 2, a.near[1] + 8, "I"); } }],
  ["lift", { near: [9, -8], hold: (a) => { a.V(a.near[0] + 1, a.near[1], a.near[1] + 6, "J"); a.H(a.near[0] - 1, a.near[0] + 2, a.near[1] + 6, "c"); a.H(a.near[0] - 1, a.near[0] + 2, a.near[1] + 7, "I"); a.H(a.near[0], a.near[0] + 1, a.near[1] + 8, "I"); } }],
  ["pour", { near: [-3, -2], far: [-7, 6], head: [1, 1], hold: (a) => { a.V(a.near[0] + 1, a.near[1], a.near[1] + 3, "J"); a.H(a.near[0] - 1, a.near[0] + 2, a.near[1] + 4, "c"); a.H(a.near[0] - 1, a.near[0] + 2, a.near[1] + 5, "I"); a.V(a.near[0], a.near[1] + 6, a.near[1] + 10, "c"); a.V(a.near[0] + 1, a.near[1] + 6, a.near[1] + 10, "y"); } }],
];
// the woman's walk with her scarf in her hand, and the putting on of it
const WOMAN_BARE = [
  ["carryA", { legs: "a", near: [8, 1], scarf: null, hold: (a) => scarfHang(a.V, a.H, a.near[0], a.near[1] + 1) }],
  ["carryB", { legs: "b", near: [8, 1], scarf: null, hold: (a) => scarfHang(a.V, a.H, a.near[0], a.near[1] + 1) }],
  ["holdScarf", { near: [9, 0], far: [6, 3], scarf: null, head: [0, 1], hold: (a) => scarfHang(a.V, a.H, a.near[0], a.near[1] + 1) }],
  ["wind", { near: [2, -1], far: [-7, -3], scarf: null, head: [0, -1], hold: (a) => { a.H(a.hx - 2, a.hx + 8, a.tTop - 1, "P"); a.H(a.hx - 2, a.hx + 3, a.tTop, "P"); a.V(a.far[0], a.far[1] - 1, a.far[1] + 6, "P"); a.V(a.far[0] + 1, a.far[1] - 1, a.far[1] + 6, "P"); } }],
  ["take", { near: [9, 0], far: [6, 3], scarf: null }],
  ["bareA", { legs: "a", scarf: null }], ["bareB", { legs: "b", scarf: null }],
  ["bare", { scarf: null }],
];
const MAN_POSES = [
  ["walkA", { legs: "a" }], ["pass", {}], ["walkB", { legs: "b" }], ["pass2", {}], ["stand", {}],
  ["nod", { head: [2, 2] }],
  ["bend", { legs: "bend", near: [8, 8], far: [4, 8], eyeDy: 1 }],
  ["lookL", { view: -1, head: [-2, 0], near: [-6, 4] }], ["lookR", { view: 1, head: [2, 0], near: [5, -6], far: [-6, 6] }],
  ["offer", { near: [9, 1], far: [6, 3], hold: (a) => scarfHang(a.V, a.H, a.near[0], a.near[1] + 1) }],
  ["carryA", { legs: "a", near: [8, 2], hold: (a) => scarfHang(a.V, a.H, a.near[0], a.near[1] + 1) }],
  ["carryB", { legs: "b", near: [8, 2], hold: (a) => scarfHang(a.V, a.H, a.near[0], a.near[1] + 1) }],
  ["reachOut", { near: [9, 1], far: [6, 3] }],
];
const pan = (a, up, pot) => {
  const x = a.far[0] + 1, y = a.far[1];
  if (pot) { a.H(x - 1, x + 9, y - 1, "J"); for (let i = 0; i < 6; i++) a.H(x + 1, x + 7, y + i, i === 5 ? "J" : "I"); }
  else { a.H(x, x + 2, y, "B"); a.H(x + 3, x + 10, y, "J"); a.H(x + 3, x + 10, y + 1, "J"); a.H(x + 4, x + 9, y + 2, "J"); }
  spoonOn(a.g, a.H, a.near[0], a.near[1], up);
};
const kid = (pot) => ["a", null, "b", null].map((legs, i) => ({ legs, far: [-1, 3], near: i % 2 ? [5, 1] : [6, -3], hold: (a) => pan(a, !(i % 2), pot), mouth: i % 2 ? null : "open" }));
const GIRL_O = { size: "child", coat: "E", dark: "F", hair: "a", long: true, hat: "beanie", hatC: "P", pom: true };
const BOY_O = { size: "child", coat: "P", dark: "Q", hair: "b", scarf: "E" };
// at the table: sitting figures, cut at the table's top
const SEAT_TOP = SIZE.child.H - 3 - SIZE.child.torso; // a seated child's shoulder row
const GIRL_PUSH = [9, -6]; // her hand with the bread, up at the pot's rim
const breadIn = (a) => { const [x, y] = a.near; a.H(x + 2, x + 4, y - 1, "X"); a.H(x + 1, x + 5, y, "X"); a.H(x + 1, x + 5, y + 1, "q"); }; // as the piece left on the rim
const SEAT = {
  man: [{ near: [7, 6], far: [-6, 6] }, { near: [7, 6], far: [-6, 6], view: -1, head: [-2, 1] }, { near: [6, 3], far: [-6, 6], head: [1, 1], mouth: "open" }],
  boy: [
    { near: [4, 4], far: [-3, 4], hold: (a) => { a.H(a.far[0], a.near[0] + 1, a.near[1] - 1, "X"); a.H(a.far[0] - 1, a.near[0] + 2, a.near[1], "q"); } },
    { near: [9, 1], far: [-9, 1], head: [0, 1], hold: (a) => { for (const [x, s] of [[a.near[0], 1], [a.far[0] + 1, -1]]) { a.H(x - 2, x + 2, a.near[1] - 2, "X"); a.H(x - 2, x + 2, a.near[1] - 1, "q"); a.P(x - 2 * s, a.near[1] - 3, "X"); } } },
    { near: [6, 6], far: [-5, 6] },
    { near: [6, 6], far: [-5, 6], head: [1, 1], eyes: "shut" }, // bent over his bread
  ],
  girl: [
    { near: [6, 5], far: [-5, 5] },
    { near: [7, 4], far: [-5, 5], view: 1, head: [2, 1], eyeDy: 1 },
    { near: [0, 1], far: [-6, 5], view: 0, hold: (a) => { // upright across the lips, under the eyes
      const x = a.hx + 3, y = a.hy + 4; a.P(x - 1, y, "m"); a.P(x + 1, y, "m"); a.V(x, y, y + 2, "s"); a.V(x - 1, y + 1, y + 2, "X"); a.V(x + 1, y + 1, y + 2, "X"); a.H(x - 1, x + 1, y + 3, "s"); } },
    { near: [11, 3], far: [-4, 4], lean: 2, head: [1, 1], hold: (a) => breadIn(a) },
    { near: GIRL_PUSH, far: [-4, 4], lean: 2, head: [1, 1], hold: (a) => breadIn(a) },
  ],
};
const VARS = {
  "": {}, Rain: { hat: "hood" }, Hot: { hot: true }, WindB: { wind: -1 }, WindF: { wind: 1 },
};
const dressed = (o, v) => ({ ...o, ...VARS[v], ...(v === "Rain" && o.hatC ? { hoodC: o.coat } : {}) });
const sheetOf = (o, poses, extra = {}) => poses.map(([, p]) => figure(o, { ...p, ...extra, hold: p.hatHand ? (a) => hatOn(a.H, a.near[0] - 3, a.near[1] + 1) : p.hold }));
const WOMAN_ALL = [...WOMAN_POSES, ...WOMAN_BARE], IW = Object.fromEntries(WOMAN_ALL.map(([n], i) => [n, i])), IM = Object.fromEntries(MAN_POSES.map(([n], i) => [n, i]));
const PEOPLE = {};
for (const v of Object.keys(VARS)) {
  const hood = v === "Rain";
  PEOPLE[`woman${v}`] = sheetOf(dressed(WOMAN_O, v), WOMAN_ALL);
  PEOPLE[`man${v}`] = sheetOf(dressed(MAN_O, v), MAN_POSES, hood ? { hat: "hood" } : {});
  PEOPLE[`manHat${v}`] = sheetOf(dressed(MAN_O, v), MAN_POSES, { hat: "beanie", hooded: hood });
  PEOPLE[`urho${v}`] = urhoSheet({ ...dressed(URHO_O, v), ...(hood ? { hoodC: "F" } : {}) }, false);
  PEOPLE[`urhoB${v}`] = urhoSheet({ ...dressed(URHO_O, v), ...(hood ? { hoodC: "F" } : {}) }, true);
}
for (const v of ["", "Rain", "Hot", "WindB"]) {
  PEOPLE[`girl${v}`] = kid(true).map((p) => figure(dressed(GIRL_O, v), p));
  PEOPLE[`boy${v}`] = kid(false).map((p) => figure(dressed(BOY_O, v), p));
}
for (const v of ["", "Hot"]) {
  const seat = (o, list) => list.map((p) => figure(dressed(o, v), { ...p, legs: "sit" }));
  PEOPLE[`sitMan${v}`] = seat({ ...MAN_O, hat: "beanie" }, SEAT.man);
  PEOPLE[`sitBoy${v}`] = seat(BOY_O, SEAT.boy);
  PEOPLE[`sitGirl${v}`] = seat(GIRL_O, SEAT.girl);
}

// ---- grasshoppers (facing right)
// h: head [dx, dy]; feel "back"; bib "on" | "back" | "held"; legs "leap" | "toe" | "toe2"; front; fan 1|2; wrap: the scarf's end
function hopper(o = {}) {
  const g = grid(22, 14), [P, H, V] = pen(g), [dx, dy] = o.h || [0, 0], lift = o.legs === "toe" ? -1 : o.legs === "toe2" ? -2 : 0, by = 9 + lift;
  // a long body with a pointed tail, an upright head with a big eye
  H(3, 8, by - 1, "H"); H(1, 10, by, "H"); H(3, 10, by + 1, "c"); H(2, 9, by - 1, "G");
  const hx = 9 + dx, hy = by - 5 + dy;
  H(hx + 1, hx + 3, hy, "H"); for (let i = 1; i < 6; i++) H(hx, hx + 4, hy + i, "H");
  const eye = (x) => { H(x, x + 2, hy, "n"); H(x, x + 2, hy + 1, "n"); H(x, x + 2, hy + 2, "n"); P(x + 1, hy + 1, "k"); P(x + 2, hy + 1, "k"); };
  if (o.front) { eye(hx - 2); eye(hx + 3); H(hx + 1, hx + 2, hy + 4, "F"); }
  else { eye(hx + 2); H(hx + 3, hx + 4, hy + 4, "F"); }
  if (o.feel === "back") { line(g, hx + 1, hy, hx - 7, hy - 1, "G"); line(g, hx + 3, hy, hx - 5, hy - 2, "G"); }
  else { line(g, hx + 2, hy - 1, hx + 5, hy - 3, "G"); line(g, hx + 1, hy - 1, hx - 2, hy - 3, "G"); }
  // the long jumping legs, knees high over the back
  if (o.legs === "leap") { thick(g, 5, by, 0, by + 3, "G"); line(g, 9, by + 2, 13, by + 4, "G"); line(g, 7, by + 2, 8, by + 4, "G"); }
  else {
    line(g, 7, by, 3, by - 6, "G"); line(g, 8, by, 4, by - 6, "G"); line(g, 3, by - 6, 1, 13 + lift, "G"); H(1, 3, 13 + lift, "G");
    V(8, by + 2, 13 + lift, "G"); V(11, by + 1, 13 + lift, "G"); P(9, 13 + lift, "G"); P(12, 13 + lift, "G");
  }
  // a broad leaf, edged: the napkin under the chin, or held
  const leaf = (x, y) => [".kkZkk.", "kEEFEEk", "kEFFFEk", ".kEFEk.", "..kEk.."].forEach((row, j) => { for (let i = 0; i < 7; i++) if (row[i] !== ".") P(x - 1 + i, y + j, row[i]); });
  if (o.bib === "on") { H(hx - 1, hx + 4, hy + 5, "Z"); leaf(hx, Math.min(hy + 5, 9)); }
  if (o.bib === "back") { H(hx - 2, hx + 1, hy + 4, "Z"); leaf(hx - 6, hy + 1); }
  if (o.bib === "held") { line(g, 11, by + 1, 13, by, "G"); leaf(13, by - 3); }
  if (o.fan) { // the leaf off its neck, broad on its stalk, waved from beside the face to over the head
    const x = o.fan === 1 ? 15 : 7, y = o.fan === 1 ? hy + 1 : 0; line(g, 11, by + 1, x + 2, y + 5, "Z"); line(g, 11, by + 2, x + 2, y + 6, "Z");
    ["..kkk..", ".kNNNk.", "kNNFNNk", "kNNFNNk", ".kNFNk.", "..kkk.."].forEach((row, j) => { for (let i = 0; i < 7; i++) if (row[i] !== ".") P(x + i, y + j, row[i]); });
  }
  if (o.wrap) { H(hx - 1, hx + 4, hy + 5, "P"); H(hx - 1, hx + 4, hy + 6, "P"); V(hx + 3, hy + 7, hy + 9, "P"); V(hx + 4, hy + 7, hy + 9, "Q"); }
  const r = out(g);
  return r.map((row) => ".." + [...row].slice(0, 20).join(""));
}
const HOP_POSES = [
  ["sit", {}], ["front", { front: true }], ["held", { bib: "held" }], ["tie", { bib: "on", h: [0, 2], front: true }], ["bib", { bib: "on" }], ["bibFront", { bib: "on", front: true }],
  ["bite", { bib: "on", h: [2, 2] }], ["blown", { bib: "back", feel: "back", h: [-2, 0] }], ["leap", { legs: "leap", bib: "back", feel: "back" }], ["bow", { bib: "on", h: [3, 3], legs: "toe2" }],
  ["fan1", { fan: 1 }], ["fan2", { fan: 2 }], ["toeA", { legs: "toe" }], ["toeB", { legs: "toe2" }], ["wrap", { wrap: true }], ["wrapLook", { wrap: true, h: [0, 3], front: true }],
];
const IH = Object.fromEntries(HOP_POSES.map(([n], i) => [n, i]));
// the small one in the soup
const tiny = (front) => {
  const g = grid(11, 10), [P, H, V] = pen(g);
  H(1, 6, 6, "H"); H(0, 6, 7, "G"); H(6, 9, 3, "H"); H(5, 9, 4, "H"); H(5, 9, 5, "H"); H(6, 8, 6, "H");
  H(7, 8, 3, "n"); P(8, 4, "k"); if (front) { H(5, 6, 3, "n"); P(5, 4, "k"); }
  line(g, 7, 2, 5, 0, "G"); line(g, 9, 2, 10, 0, "G"); line(g, 3, 6, 1, 2, "G"); line(g, 1, 2, 0, 8, "G"); V(5, 8, 9, "G"); V(8, 7, 9, "G");
  return out(g);
};

// ---- the vine: f 0 still, 1 and 2 swinging; eaten: the first bunch a bare stem; flat: the leaves blown; snow
function vine(f, eaten, flat, snow) {
  const g = grid(46, 26), [P, H, V] = pen(g);
  for (const x of [3, 41]) { V(x, 7, 25, "R"); V(x + 1, 7, 25, "V"); }
  H(2, 43, 8, "V"); H(2, 43, 9, "R");
  const trunk = [[22, 25], [22, 24], [21, 23], [20, 21], [21, 19], [23, 17], [24, 15], [22, 13], [21, 11], [22, 9]];
  for (let i = 1; i < trunk.length; i++) { const [a, b] = trunk[i - 1], [c, d] = trunk[i]; line(g, a, b, c, d, "V"); line(g, a + 1, b, c + 1, d, "Z"); line(g, a - 1, b, c - 1, d, "V"); }
  for (const [x, y] of [[19, 21], [25, 16], [20, 12]]) { H(x, x + 1, y, "Z"); P(x, y - 1, "V"); }
  // the foliage: separate clumps of broad leaves, the lath seen between them
  const clump = (x, y) => ["..EE.EE..", ".EEEEEEE.", "EEFEEEFEE", "EEEFEFEEE", ".EEEFEEE.", "..E.F.E.."].forEach((row, k) => { for (let c = 0; c < 9; c++) if (row[c] !== ".") P(x + c, y + k, row[c]); });
  if (flat) for (const x of [1, 12, 24, 33]) { H(x + 2, x + 9, 6, "E"); H(x + 5, x + 11, 7, "F"); }
  else [[0, 3], [11, 1], [24, 2], [36, 4]].forEach(([x, y]) => clump(x, y));
  const s = f === 1 ? 2 : f === 2 ? -2 : 0;
  [4, 13, 27, 36].forEach((x, i) => {
    V(x + 2, 10, 11, "V");
    if (eaten && i === 0) { V(x + 2, 12, 14, "V"); P(x + 1, 14, "V"); P(x + 3, 13, "V"); return; }
    const d = i % 2 ? s : -s;
    [["..121..", 0], ["1211211", 1], ["2112112", 2], [".12121.", 3], [".21112.", 4], ["..121..", 5], ["...1...", 6]].forEach(([row, k]) => {
      const off = x - 1 + Math.round((d * k) / 5);
      for (let c = 0; c < row.length; c++) if (row[c] !== ".") P(off + c, 12 + k, row[c]);
    });
  });
  if (snow) { // a thick white layer on the foliage and the posts
    for (let x = 1; x < 45; x++) for (let y = 0; y < 8; y++) if (g[y][x] !== ".") { for (let k = -1; k < 2; k++) px(g, x, y + k, k > 0 ? "g" : "n"); break; }
  }
  return out(g);
}
const VINE_STATES = [];
for (const snow of [0, 1]) for (const flat of [0, 1]) for (const eaten of [0, 1]) for (const f of [0, 1, 2]) VINE_STATES.push(vine(f, eaten, flat, snow));
const vineAt = (f, eaten, flat, snow) => (snow ? 12 : 0) + (flat ? 6 : 0) + (eaten ? 3 : 0) + f;

const forkArt = (() => { const g = grid(6, 35), [, H, V] = pen(g); forkOn(V, H, 2, 0, 34); return out(g); })();
const tuft = (() => { const g = grid(8, 3), [P, H] = pen(g); H(1, 6, 2, "V"); H(2, 5, 1, "R"); P(0, 2, "V"); P(7, 2, "V"); return out(g); })();
const marks = [0, 1].map((f) => {
  const g = grid(22, 24), [P] = pen(g);
  [[3 + f, 5], [9 + f, 8], [15 + f, 11]].forEach(([x, r]) => {
    for (let a = -r; a <= r; a++) { const xx = x + Math.round(Math.sqrt(r * r - a * a) / 2.2); P(xx, 12 + a, "y"); P(xx + 1, 12 + a, "y"); }
  });
  return out(g);
});
const cloudArt = (() => {
  const g = grid(46, 24);
  for (const [cx, cy, r] of [[9, 14, 8], [18, 9, 8], [28, 11, 10], [37, 14, 8], [20, 16, 7]]) for (let y = 0; y < 24; y++) for (let x = 0; x < 46; x++) { const d = (x - cx) ** 2 + (y - cy) ** 2; if (d <= r * r) px(g, x, y, d > (r - 1.4) ** 2 && g[y][x] !== "n" ? "g" : "n"); }
  return out(g);
})();
const breathArt = [[".ggg.", "gnnng", ".ggg."]];
const fogArt = (() => { // a ragged bank, thick in the middle and thinning at its edges
  const g = grid(40, 20);
  for (const [cx, cy, rx, ry] of [[10, 12, 10, 7], [21, 9, 12, 9], [31, 12, 9, 7]]) for (let y = 0; y < 20; y++) for (let x = 0; x < 40; x++) {
    const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
    if (d <= 0.55 || (d <= 1 && (x + y) % 2)) px(g, x, y, "h");
  }
  return out(g);
})();
const grapeArt = [[".12.", "1211", "1121", ".11."]];
const printArt = [["A.A....A.A", ".A......A."]];
const dropArt = [[".x", "xx", "xx"]];
// a splash to both sides of a grasshopper's feet: up (0), then out (1)
const splashArt = [0, 1].map((f) => {
  const g = grid(34, 8);
  for (const [a, b, c, d] of f ? [[8, 7, 2, 4], [9, 6, 5, 2], [7, 7, 1, 7]] : [[9, 7, 5, 2], [11, 6, 9, 1], [8, 7, 2, 5]]) {
    for (const [x0, x1] of [[a, c], [33 - a, 33 - c]]) { line(g, x0, b, x1, d, "v"); line(g, x0, b - 1, x1, d - 1, "x"); }
  }
  return out(g);
});
const lumpArt = [
  [".AA..", "AnnA.", "AnnnA", ".AnA.", "..A.."],
  [".....", ".AA..", "AnnA.", ".AA..", "....."],
  ["...A.", ".AAnA", "AnnA.", ".AA..", "....."],
];

// ---- the parade: two carriers under a long cloth grasshopper on two poles. f: the step; nod: the head down.
function model(f, nod, rain, wind, hot) {
  const g = grid(70, 48), [P, H, V] = pen(g);
  const carrier = (o, x, legs) => {
    const r = figure(dressed(o, rain ? "Rain" : hot ? "Hot" : ""), { legs, near: [5, 3], far: [3, 4] });
    r.forEach((row, j) => [...row].forEach((c, i) => { if (c !== ".") px(g, x + i, 48 - r.length + j, c); }));
  };
  carrier({ size: "adult", coat: "E", dark: "F", hair: "a" }, -2, f ? "a" : "b");
  carrier({ size: "adult", coat: "P", dark: "Q", hair: "b" }, 28, f ? "b" : "a");
  for (const x of [19, 49]) { V(x, 18, 40, "R"); V(x + 1, 18, 40, "V"); H(x - 1, x + 2, 38, "s"); H(x - 1, x + 2, 39, "s"); }
  // the body: cloth over laths
  for (let y = 12; y <= 27; y++) { const k = ((y - 20) / 8) ** 2, half = Math.round(24 * Math.sqrt(Math.max(0, 1 - k))); H(30 - half, 30 + half, y, y > 23 ? "G" : "H"); }
  for (const x of [14, 22, 30, 38, 46]) V(x, 14, 26, "G");
  H(10, 44, 13, "E"); H(6, 30, 16, "F"); H(8, 36, 17, "E");
  for (let x = 10; x < 50; x += 6) H(x, x + 3, 28, "H");
  // hind leg
  thick(g, 22, 20, 8, 3, "G"); thick(g, 23, 20, 9, 3, "H"); thick(g, 8, 3, 3, 28, "G");
  // head, plate eyes, feelers
  const d = nod ? 4 : 0;
  for (let y = 8; y <= 25; y++) { const half = Math.round(10 * Math.sqrt(Math.max(0, 1 - ((y - 16.5) / 9) ** 2))); H(56 - half, 56 + half, y + d, "H"); }
  for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const r = x * x + y * y; if (r <= 27) P(59 + x, 14 + y + d, r > 17 ? "F" : r <= 4 ? "k" : "n"); }
  H(58, 65, 22 + d, "F");
  line(g, 54, 8 + d, 50, 0 + d, "F"); line(g, 61, 8 + d, 68, 1 + d, "F"); H(49, 50, d, "F"); H(68, 69, 1 + d, "F");
  // paper streamers from the tail: they hang, or stream out behind in the wind
  const all = grid(84, 48);
  g.forEach((row, y) => row.forEach((c, x) => { if (c !== ".") px(all, x + 14, y, c); }));
  [["P", 15], ["E", 19], ["P", 23]].forEach(([c, y], i) => {
    for (let k = 0; k < (wind ? 20 : 0); k++) for (let t = 0; t < 2; t++) px(all, 20 - k, y + t + ((k + f * 2 + i) % 6 < 3 ? 0 : 1), c);
    if (!wind) for (let x = 0; x < 2; x++) for (let k = 25; k < 34 + ((i + f) % 2); k++) px(all, 20 + i * 3 + x, k, c);
  });
  return out(all);
}
const modelSheet = (rain, wind, hot) => [model(0, false, rain, wind, hot), model(1, false, rain, wind, hot), model(0, true, rain, wind, hot), model(1, true, rain, wind, hot)];

// ---- the hall: wall with streamers, the table and what stands on it
function wall(w) {
  const g = grid(w, 46), [P, H, V] = pen(g);
  for (let y = 4; y < 46; y++) H(1, w - 2, y, "C");
  H(0, w - 1, 2, "R"); H(0, w - 1, 3, "V"); V(0, 2, 45, "V"); V(w - 1, 2, 45, "V");
  const chain = (c, y, span, dip, off) => {
    for (let x = 1; x < w - 1; x++) { const t = ((x + off) % span) / span, yy = y + Math.round(Math.sin(t * Math.PI) * dip); P(x, yy, c); P(x, yy + 1, c); if ((x + off) % span === 0) V(x, yy, yy + 5, c); }
  };
  chain("P", 5, 20, 5, 0); chain("E", 6, 20, 7, 10);
  return out(g);
}
// the table and its pot (bread: the boy's flat bread still lies there); the bowls are their own
function table(narrow, bread) {
  const w = narrow ? 44 : 78, g = grid(w, 24), [P, H] = pen(g);
  H(0, w - 1, 12, "W"); H(0, w - 1, 13, "W"); for (let y = 14; y < 18; y++) H(1, w - 2, y, "c");
  for (const x of [5, w - 8]) for (let i = 0; i < 6; i++) H(x, x + 2, 18 + i, "R");
  const pot = narrow ? 28 : 60;
  for (let y = 3; y <= 11; y++) H(pot - 7 + (y > 10 ? 1 : 0), pot + 6 - (y > 10 ? 1 : 0), y, "W");
  H(pot - 8, pot + 7, 3, "A"); H(pot - 6, pot + 5, 2, "c"); P(pot - 4, 2, "y"); P(pot, 2, "M"); P(pot + 3, 2, "y"); H(pot - 9, pot - 8, 6, "A"); H(pot + 7, pot + 8, 6, "A"); H(pot - 7, pot + 6, 7, "A");
  if (bread) { const x = narrow ? 17 : 22; H(x - 3, x + 4, 10, "X"); H(x - 4, x + 5, 11, "q"); }
  return out(g);
}
const bowlArt = [false, true].map((full) => {
  const g = grid(9, 5), [P, H] = pen(g);
  H(0, 8, 2, "A"); H(1, 7, 3, "W"); H(2, 6, 4, "W"); P(0, 3, "A"); P(8, 3, "A");
  if (full) { H(1, 7, 1, "c"); P(2, 1, "y"); P(3, 1, "y"); P(5, 1, "M"); P(6, 1, "I"); P(3, 0, "y"); }
  return out(g);
});
const TABLES = [table(false, 0), table(false, 1)];
const SMALL_TABLES = [table(true, 0), table(true, 1)];
const crumbArt = [[".XXX.", "XXXXX", "qqqqq"]];

// ---- the peg: a board with a hook; the scarf hangs (0), or its end is drawn out to the left (1)
const boardArt = (() => {
  const g = grid(24, 36), [P, H, V] = pen(g);
  for (let y = 0; y < 18; y++) H(3, 22, y, y % 5 === 4 ? "Z" : "V");
  H(3, 22, 0, "R"); for (const x of [5, 20]) V(x, 18, 35, "Z");
  H(12, 14, 5, "I"); V(14, 3, 5, "I"); P(13, 6, "J");
  return out(g);
})();
const pegScarf = [0, 1].map((f) => {
  const g = grid(24, 36), [P, H, V] = pen(g);
  H(11, 15, 6, "P"); H(10, 16, 7, "P");
  for (let y = 8; y <= 24; y++) { H(15, 17, y, y % 6 === 5 ? "Q" : "P"); }
  H(15, 17, 25, "Q"); P(15, 26, "P"); P(17, 26, "P");
  if (!f) { for (let y = 8; y <= 21; y++) H(9, 11, y, y % 6 === 5 ? "Q" : "P"); H(9, 11, 22, "Q"); P(9, 23, "P"); P(11, 23, "P"); }
  else { for (let k = 0; k < 3; k++) line(g, 11 - 0, 8 + k, 0, 27 + k, "P"); }
  return out(g);
});

const art = (frames, o) => ({ frames, pal: UR_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).map(([n, f]) => [n, art(f)])),
  ...Object.fromEntries(Object.entries(PEOPLE).filter(([n]) => !n.startsWith("sit")).map(([n, f]) => [`${n}Snow`, over(snowTop(f, n.startsWith("urho") ? { on: "tT" } : { rel: true, maxRow: 2 }))])),
  hopper: art(HOP_POSES.map(([, o]) => hopper(o))), tiny: art([tiny(false), tiny(true)]),
  vine: art(VINE_STATES), fork: art([forkArt]), tuft: art([tuft]), marks: art(marks), cloud: art([cloudArt]), breath: over(breathArt), fog: over([fogArt]),
  grape: art(grapeArt), print: over(printArt), drop: over(dropArt), splash: over(splashArt), lump: over(lumpArt), bowl: art(bowlArt),
  model: art(modelSheet(false, false, false)), modelRain: art(modelSheet(true, false, false)), modelWind: art(modelSheet(false, true, false)), modelHot: art(modelSheet(false, false, true)),
  wall: art([wall(102)]), wallSmall: art([wall(66)]), table: art(TABLES), tableSmall: art(SMALL_TABLES), crumb: art(crumbArt),
  board: art([boardArt]), pegScarf: art(pegScarf),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
// The part of the day gives the scene; where two are named they take turns, the opener first.
const TABLE_OF = [["peek"], ["munch"], ["colours", "shout"], ["parade", "shout"], ["soup"], ["peek"]];
function plan(ctx, st = {}) {
  const c = cell(ctx), names = TABLE_OF[c], f = ctx.family;
  const [opener, scene] = names.length > 1 ? names : [null, names[0]];
  return {
    cell: c, opener, scene,
    play: opener && !((st[`n${c}`] || 0) % 2) ? opener : scene,
    eaten: !!st.eaten, hatted: !!st.hatted,
    rain: f === "rain" || f === "storm", storm: f === "storm", snow: f === "snow", fog: f === "fog",
    wind: windOf(ctx) === 2, cold: ctx.band === "freezing", hot: ctx.band === "hot" && f !== "rain" && f !== "storm",
  };
}
// (facing: the way the figure is seen on screen; the wind blows to the right, and a figure facing left is mirrored)
const variantOf = (P, facing = 1) => (P.rain ? "Rain" : P.hot ? "Hot" : P.wind ? (facing > 0 ? "WindF" : "WindB") : "");
// What fits on a card w px wide (pure): the vine with so many grasshoppers, the table with so many people.
const fits = (w) => (w >= 260 ? { hoppers: 4, seats: 4 } : w >= 200 ? { hoppers: 2, seats: 2 } : null);
// The vine and the four places round it (px from the card's left), and where Urho stops.
function vineOn(w) {
  const vx = w - 52, spots = [{ x: vx - 60, up: 0 }, { x: vx - 26, up: 0 }, { x: vx - 20, up: 36 }, { x: vx + 22, up: 36 }];
  const list = fits(w).hoppers === 4 ? spots : [spots[0], spots[2]];
  return { vx, list, stop: Math.max(34, vx - 60 - 170) };
}

// ---- the stage
// the grasshoppers' name, written out for the self-test's conformance check
const HOPPER = { name: "hopper" };
function cardFor(run, need) {
  const all = DECOR.forPass(run.owner);
  for (const room of [80, 56]) {
    const pool = blankFirst(upperCards(all.filter((c) => c.room >= room), need, 0.95), { w: need, up: 80 });
    if (pool.length) return pool.find((c) => c.el === run.ur) || pool.find((c) => c.width >= 260) || pool[0];
  }
  return null;
}
const fadeTo = (X, a, to, ms = 500) => X.C.move(a.el, [{ opacity: a.el.style.opacity === "" ? 1 : +a.el.style.opacity }, { opacity: to }], ms);
const put = (X, a, x, y, d = 1, show = true) => { X.C.place(a, x, y, d); a.el.style.opacity = show ? "1" : "0"; return a; };
const prop = (X, sp, name, x, y, frame = 0, d = 1) => { const a = X.C.actor(sp, name); put(X, a, x, y, d, false); X.C.pose(a, frame, d); safe(() => fadeTo(X, a, 1)); return a; };
// Breath in the cold: a puff at the mouth now and then, while the figure is seen.
function breathe(X, a, dx, dy) {
  if (!X.P.cold) return;
  let t = 300 + (X.n = (X.n || 0) + 1) * 137 % 700;
  follow(X.run, a.el, (at) => {
    if ((t -= 100) > 0 || !at || !shown(a.el)) return;
    t = 1300;
    rise(X.run, X.run.stage, X.S.breath, at.x + at.d * dx, at.top + dy, { up: 9, dx: a.d * 9, ms: 1100, clear: true });
  }, 100);
}
// A person: sheet `kind` in today's look, dressed for the weather (never an umbrella).
function person(X, kind, name, facing, speed) {
  const { C, S, run, look } = X, key = kind + variantOf(X.P, facing);
  const sp = S[key] || S[kind + (X.P.rain ? "Rain" : X.P.hot ? "Hot" : "")] || S[kind];
  const a = C.actor(sp, name, { speed, cycle: 520, dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, strips: X.P.snow && S[`${key}Snow`] ? { snow: S[`${key}Snow`] } : {}, brow: [8, sp.h - 40] }) });
  a.kind = kind;
  breathe(X, a, kind.startsWith("urho") ? 16 : 11, sp.h - (kind.startsWith("urho") ? 46 : kind === "girl" || kind === "boy" ? 24 : 30));
  return a;
}
const pose = (X, a, n, I, dir = a.d) => { a.el.dataset.pose = n; X.C.pose(a, I[n], dir); };
// turned about in the wind: the sheet that streams to the right
const turnInWind = (X, a, dir) => { if (X.P.wind) X.C.swap(a, X.S[a.kind + variantOf(X.P, dir)]); };
// Come in standing on the card's end, fading in, and walk from there.
async function enter(X, a, x0, x1, after = 0) {
  if (after) await $(X.C.wait(after));
  put(X, a, x0, X.y, x1 < x0 ? -1 : 1, false);
  safe(() => fadeTo(X, a, 1, 450));
  await $(X.C.walk(a, X.L, x1));
}
async function goOff(X, a, x1, after = 0) {
  if (after) await $(X.C.wait(after));
  const ms = (Math.abs(x1 - a.x) / a.speed) * 1000;
  X.run.later(Math.max(0, ms - 500), () => { if (!X.C.halted) X.run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 480, fill: "forwards" }); });
  await $(X.C.walk(a, X.L, x1));
  a.el.style.opacity = "0";
}
// An arc from where a is to (x, y).
async function hopTo(X, a, x, y, lift, ms, dry = false) {
  const x0 = a.x, y0 = a.y, kf = Array.from({ length: 7 }, (_, i) => { const k = i / 6; return X.C.at(a, x0 + (x - x0) * k, y0 + (y - y0) * k - lift * 4 * k * (1 - k)); });
  await $(X.C.move(a.el, kf, ms));
  X.C.place(a, x, y);
  if (!dry && a.el.style.opacity !== "0") splash(X, x, y);
}
const hpose = (X, a, n, dir = a.d) => { a.el.dataset.pose = n; X.C.pose(a, IH[n], dir); };
const wait = async (X, ms) => { await $(X.C.wait(ms)); };
const together = async (X, list) => { await Promise.all(list); if (X.C.halted || X.run.dead) throw STOP; };
// speed tied to the length: never longer than `secs` for the way
const pace = (dist, base, secs) => Math.max(base, Math.abs(dist) / secs);

// ---- munch: the napkins
async function munch(X) {
  const { S, y, ox, w, P } = X, V = vineOn(w), v = prop(X, S.vine, "vine", ox + V.vx, y + 1, vineAt(0, P.eaten, false, P.snow));
  const first = prop(X, S.hopper, HOPPER.name, ox + V.vx - 44, y, IH.sit);
  if (P.fog) fogOver(X, ox + V.vx - 90);
  await wait(X, 1800);
  hpose(X, first, "sit", -1);
  await wait(X, 1300);
  hpose(X, first, "front", 1);
  await wait(X, 900);
  hpose(X, first, "sit", -1);
  await wait(X, 900);
  hpose(X, first, "held", 1);
  await wait(X, 1500);
  hpose(X, first, "tie");
  await wait(X, 1500);
  hpose(X, first, P.hot ? "fan1" : "bib");
  const rest = [], hops = [];
  for (let i = 0; i < Math.min(3, V.list.length); i++) {
    const to = ox + V.vx - 86 - i * 38, a = X.C.actor(S.hopper, HOPPER.name);
    const from = ox + 10, n = Math.max(2, Math.ceil((to - from) / 48)), ms = Math.min(450, 2200 / n);
    put(X, a, from, y, 1, false);
    hpose(X, a, "leap", 1);
    safe(() => fadeTo(X, a, 1, 250));
    rest.push(a);
    hops.push(safe(async () => { for (let j = 1; j <= n; j++) await hopTo(X, a, from + ((to - from) * j) / n, y, 22, ms); hpose(X, a, "bib", 1); }));
    await wait(X, 650);
  }
  await together(X, hops);
  await wait(X, 700);
  // they look at each other
  hpose(X, first, "bibFront", -1);
  rest.forEach((a, i) => hpose(X, a, i % 2 ? "bib" : "bibFront", i % 2 ? -1 : 1));
  await wait(X, 2200);
  if (P.hot) for (let i = 0; i < 8; i++) { [first, ...rest].forEach((a) => hpose(X, a, i % 2 ? "fan1" : "fan2")); await wait(X, 260); }
  else { hpose(X, first, "bib", -1); await wait(X, 1800); }
  await wait(X, 700);
  await together(X, [v, first, ...rest].map((a) => fadeTo(X, a, 0, 600)));
}

// ---- the weather's small things
function splash(X, x, y) {
  if (X.P.rain) {
    const a = X.C.actor(X.S.splash, "splash");
    put(X, a, x, y + 2);
    safe(async () => { await wait(X, 220); X.C.pose(a, 1, 1); await wait(X, 260); await fadeTo(X, a, 0, 250); a.el.remove(); });
  }
  if (X.P.snow) {
    const i = X.C.actor(X.S.print, "print");
    put(X, i, x, y + 1);
    X.run.fx(i.el, [{ opacity: 1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: 9000, fill: "forwards" });
  }
}
function fogOver(X, x0) {
  const bands = [];
  for (let row = 0; row < 2; row++) for (let i = 0; i < 3 - row; i++) {
    const a = X.C.actor(X.S.fog, "fog");
    put(X, a, x0 + i * 62 + row * 34, X.y - row * 26 + 6, 1, false);
    safe(() => fadeTo(X, a, 0.7, 700));
    bands.push({ a, row });
  }
  X.fog = bands;
  return bands;
}
// the shout blows a lane into the grey at the height of his mouth, which closes again
function lane(X) {
  for (const { a, row } of X.fog || []) {
    const dy = row ? -26 : 20;
    X.run.fx(a.el, [{ translate: "0 0", opacity: 0.7 }, { translate: `0 ${dy}px`, opacity: 0.35, offset: 0.12 }, { translate: `0 ${dy}px`, opacity: 0.35, offset: 0.8 }, { translate: "0 0", opacity: 0.7 }], { duration: 4500 });
  }
}

// ---- shout: the heart of the tale
async function shout(X) {
  const { S, C, y, ox, w, P, D, run } = X, V = vineOn(w), vx = ox + V.vx, eatenBefore = !!D.st.eaten;
  const v = prop(X, S.vine, "vine", vx, y + 1, vineAt(0, eatenBefore, false, P.snow));
  v.el.dataset.eaten = eatenBefore ? "1" : "0";
  const hop = V.list.map((s, i) => { const a = prop(X, S.hopper, HOPPER.name, ox + s.x, y - s.up, IH.bib, i === 3 ? -1 : 1); if (i === 3) hpose(X, a, "bib", -1); return a; });
  if (P.fog) fogOver(X, vx - 120);
  let idle = true, k = 0;
  const nibble = safe(async () => {
    while (idle) {
      hop.forEach((a, i) => hpose(X, a, P.hot ? ((k + i) % 2 ? "fan1" : "fan2") : (k + i) % 3 ? "bite" : "bib"));
      k++;
      await wait(X, P.hot ? 300 : 520);
    }
  });
  const stop = ox + V.stop, forkX = stop - 27;
  const fork = C.actor(S.fork, "fork"); // made before him, so his hand lies on the handle
  put(X, fork, forkX, y + 4, 1, false);
  const u = person(X, eatenBefore ? "urhoB" : "urho", "urho", 1, pace(V.stop - 22, 46, 5));
  u.cycle = 760; // long steps
  const U = (n, d = u.d) => pose(X, u, n, IU, d);
  await enter(X, u, ox + 22, stop, 500);
  U("stand", 1);
  // they look at him and go on
  idle = false; await nibble;
  if (!P.hot) hop.forEach((a) => hpose(X, a, "bibFront", a.x > stop ? -1 : 1));
  await wait(X, 1000);
  idle = true;
  const again = safe(async () => { while (idle) { hop.forEach((a, i) => hpose(X, a, P.hot ? ((k + i) % 2 ? "fan1" : "fan2") : (k + i) % 3 ? "bite" : "bib", i === 3 ? -1 : 1)); k++; await wait(X, P.hot ? 300 : 520); } });
  // beat 2: the fork in the ground, spit, breathe
  fork.el.style.opacity = "1";
  U("plant");
  await wait(X, 450);
  const dirt = prop(X, S.tuft, "tuft", forkX, y + 3);
  U("free");
  await wait(X, 500);
  for (let i = 0; i < 2; i++) {
    U("spitA"); puff(run, stop + 24, y - 50, { n: 4, spread: 8, colour: "#9cc4ee" });
    await wait(X, 420);
    U("spitB");
    await wait(X, 320);
  }
  U("breathe");
  await wait(X, 1800);
  idle = false; await again;
  // beat 3: the shout
  const blast = (back) => {
    U("shout");
    const from = stop + 30, to = vx + 26;
    const list = [0, 1, 2].map((i) => safe(async () => {
      const m = C.actor(S.marks, "marks");
      put(X, m, from + 12, y - 26, 1, false);
      await wait(X, i * 280);
      m.el.style.opacity = "1";
      if (!back) { await $(C.move(m.el, [C.at(m, from + 12, y - 26), C.at(m, to, y - 30)], 1000)); await $(fadeTo(X, m, 0, 300)); }
      else {
        await $(C.move(m.el, [C.at(m, from + 12, y - 26), C.at(m, from + 56, y - 28)], 450));
        C.pose(m, 1, -1);
        m.el.dataset.back = "1";
        await $(C.move(m.el, [C.at(m, from + 56, y - 28), C.at(m, stop + 16, y - 36)], 550));
        await $(fadeTo(X, m, 0, 200));
      }
    }));
    return list;
  };
  if (P.storm) {
    await together(X, blast(true));
    await wait(X, 300);
    U("flinch");
    await wait(X, 1400);
    U("breathe");
    await wait(X, 900);
  }
  const marksOut = blast(false);
  hop.forEach((a) => hpose(X, a, "blown", -1));
  const swing = safe(async () => { for (let i = 0; i < 12; i++) { C.pose(v, vineAt(i % 2 ? 1 : 2, eatenBefore, i < 10, P.snow && !i), 1); await wait(X, 190); } C.pose(v, vineAt(0, eatenBefore, false, false), 1); });
  if (P.snow) u.el.querySelector('[data-look="snow"]')?.remove();
  // in rain the drops are shaken off the vine and fly
  if (P.rain) for (let i = 0; i < 14; i++) {
    const x = vx - 40 + (i * 83) % 80, dy = 30 + (i * 29) % 20;
    safe(() => C.toss(S.drop, 0, { x, y: y - dy }, { x: x + 34 + (i % 4) * 9, y: y - 2 }, 14 + (i % 3) * 9, 750 + (i % 5) * 90, { wait: (i % 3) * 90, attrs: 'data-ur="drop"' }));
  }
  if (P.fog) lane(X);
  if (P.cold) {
    const c = C.actor(S.cloud, "cloud");
    put(X, c, stop + 40, y - 6, 1, false);
    safe(async () => {
      c.el.style.opacity = "1";
      await $(C.move(c.el, [C.at(c, stop + 40, y - 6), C.at(c, vx - 34, y - 4)], 500));
      await wait(X, 900);
      await $(fadeTo(X, c, 0, 600));
    });
  }
  // the snow flies off the vine in lumps, on past its end (over the cloud)
  if (P.snow) for (let i = 0; i < 18; i++) {
    const x = vx - 40 + (i * 47) % 84;
    safe(() => C.toss(S.lump, i % 3, { x, y: y - 36 - ((i * 7) % 18) }, { x: Math.min(x + 50 + (i % 5) * 13, ox + w + 6), y: y - 40 - (i % 4) * 16 }, 30 + (i % 3) * 14, 1100 + (i % 5) * 160, { wait: (i % 3) * 110, attrs: 'data-ur="lump"' }));
  }
  await wait(X, 2100);
  // beat 4: away in long leaps, one after another, off the card's end
  U("free");
  const end = ox + w - 8, far = P.wind ? 16 : 0, order = [...hop].sort((a, b) => b.x - a.x);
  const flee = order.map((a, i) => safe(async () => {
    await wait(X, i * 380);
    hpose(X, a, "leap", 1);
    const mid = a.x + (end - a.x) / 2;
    await hopTo(X, a, mid, y, 30 + far, 460);
    hpose(X, a, "blown", 1); await wait(X, 90); hpose(X, a, "leap", 1);
    safe(async () => { await wait(X, 420); await fadeTo(X, a, 0, 200); });
    await hopTo(X, a, end + far, y, 30 + far, 560, true);
  }));
  await together(X, [...flee, ...marksOut, swing]);
  // the last one comes back, bows, and goes
  const last = order[order.length - 1], bowAt = stop + 56;
  await wait(X, 300);
  put(X, last, end, y, -1, false); hpose(X, last, "leap", -1);
  safe(() => fadeTo(X, last, 1, 300));
  await hopTo(X, last, (end + bowAt) / 2, y, 26, 480);
  await hopTo(X, last, bowAt, y, 24, 480);
  hpose(X, last, "bibFront", -1);
  await wait(X, 450);
  hpose(X, last, "bow", -1);
  await wait(X, 1200);
  hpose(X, last, "bib", -1);
  await wait(X, 300);
  hpose(X, last, "leap", 1);
  await hopTo(X, last, (end + bowAt) / 2, y, 26, 460);
  safe(async () => { await wait(X, 200); await fadeTo(X, last, 0, 300); });
  await hopTo(X, last, end, y, 26, 500);
  // beat 5: a grape
  const bunchX = vx - 32, near = bunchX - 30;
  u.cycle = 600; u.speed = pace(near - u.x, 50, 2.6);
  C.swap(u, S[u.kind + variantOf(P, 1)]);
  await $(walkFree(X, u, near));
  U("reach", 1);
  await wait(X, 700);
  if (!eatenBefore) {
    U("holdBunch");
    C.pose(v, vineAt(0, true, false, false), 1);
    v.el.dataset.eaten = "1";
    D.st = { ...D.st, eaten: true };
    await wait(X, 900);
    // the bunch goes to his belt, and one grape of it stays in his hand
    U("belt");
    await wait(X, 300);
    u.kind = "urhoB";
    C.swap(u, S[u.kind + variantOf(P, 1)]);
    await wait(X, 450);
  }
  U("throw");
  const hand = { x: u.x + 24, y: y - 62 }, mouth = { x: u.x + 8, y: y - 40 };
  await $(C.toss(S.grape, 0, hand, mouth, 46, 900));
  U("gulp");
  await wait(X, 350);
  U("chew"); await wait(X, 250); U("gulp"); await wait(X, 250); U("chew"); await wait(X, 500);
  // back to his fork and off the way he came
  turnInWind(X, u, -1);
  U("free", -1);
  u.speed = pace(u.x - stop, 60, 2.4);
  await $(walkFree(X, u, stop));
  turnInWind(X, u, 1);
  U("plant", 1);
  await wait(X, 350);
  U("stand");
  fork.el.remove();
  safe(() => fadeTo(X, dirt, 0, 400));
  await wait(X, 300);
  u.speed = pace(stop - ox - 22, 60, 3.2);
  turnInWind(X, u, -1);
  U("stand", -1);
  await goOff(X, u, ox + 22);
  await together(X, [v].map((a) => fadeTo(X, a, 0, 600)));
}
// a walk without the fork: the legs stepping under the free arms
async function walkFree(X, u, x) {
  const d = x < u.x ? -1 : 1, ms = (Math.abs(x - u.x) / u.speed) * 1000;
  let on = true, i = 0;
  const step = safe(async () => { while (on) { X.C.pose(u, IU[["freeA", "free", "freeB", "free"][i++ % 4]], d); await wait(X, 200); } });
  const y = u.y;
  const ok = await X.C.move(u.el, [X.C.at(u, u.x, y), X.C.at(u, x, y)], ms);
  on = false;
  await step;
  if (!ok) return false;
  X.C.place(u, x, y, d);
  X.C.pose(u, IU.free, d);
  return true;
}

// ---- colours
async function colours(X) {
  const { C, S, y, ox, w, P, D } = X, second = !!D.st.hatted, mid = ox + Math.round(w / 2);
  const wom = person(X, "woman", "woman", 1, pace(w / 2, 40, 5)), man = person(X, second ? "manHat" : "man", "man", -1, pace(w / 2, 40, 5));
  man.el.dataset.hat = second ? "1" : "0";
  const W = (n, d = wom.d) => pose(X, wom, n, IW, d), M = (n, d = man.d) => pose(X, man, n, IM, d);
  const wx = mid - 12, mx = wx + 30, x0 = ox + 22, x1 = ox + w - 22;
  if (!second) {
    // she comes with her scarf in her hand and puts it round her neck
    wom.carry = IW.carryA; // the scarf in her hand: two frames in turn
    await enter(X, wom, x0, wx);
    W("holdScarf", 1);
    await wait(X, 1100);
    W("wind");
    await wait(X, 1100);
    W("stand"); delete wom.carry;
    await wait(X, 600);
    await enter(X, man, x1, mx);
    M("stand", -1);
    await wait(X, 700);
    for (let i = 0; i < 2; i++) { W("lookDown"); await wait(X, 650); W("lookUp"); await wait(X, 650); }
    for (let i = 0; i < 4; i++) { W(i % 2 ? "shakeB" : "shakeA"); await wait(X, 300); }
    W("stand"); await wait(X, 250);
    W("bag"); await wait(X, 800);
    W("hatPull"); await wait(X, 800);
    W("hatHigh"); await wait(X, 800);
    man.kind = "manHat";
    C.swap(man, S[`manHat${variantOf(P, -1)}`]);
    man.el.dataset.hat = "1";
    D.st = { ...D.st, hatted: true };
    await wait(X, 250);
    W("armHigh"); await wait(X, 600);
    W("stand"); await wait(X, 700);
    for (let i = 0; i < 3; i++) { W("nod"); await wait(X, 330); W("stand"); await wait(X, 280); }
    M("nod"); await wait(X, 500); M("stand");
  } else {
    W("bare", 1);
    wom.carry = IW.bareA;
    await enter(X, wom, x0, wx);
    W("bare", 1);
    man.carry = IM.carryA;
    await enter(X, man, x1, mx - 2);
    M("offer", -1); delete man.carry;
    await wait(X, 1400);
    W("take");
    await wait(X, 700);
    M("reachOut"); W("holdScarf");
    await wait(X, 900);
    M("stand");
    W("wind");
    await wait(X, 1200);
    W("stand");
    await wait(X, 600);
    for (let i = 0; i < 3; i++) { W("nod"); M("nod"); await wait(X, 330); W("stand"); M("stand"); await wait(X, 280); }
  }
  await wait(X, 900);
  delete wom.carry; delete man.carry;
  wom.speed = man.speed = pace(w / 2, 46, 4);
  turnInWind(X, man, 1);
  M("stand", 1);
  C.pose(wom, IW.stand, 1);
  await together(X, [goOff(X, man, x1), goOff(X, wom, x1 - 36, 500)]);
}

// ---- the parade
async function parade(X) {
  const { C, S, y, ox, w, P, card } = X, left = card ? ox : 0, span = card ? w : innerWidth;
  const wom = person(X, "woman", "woman", 1, 40), man = person(X, "manHat", "man", 1, 40);
  const W = (n, d = wom.d) => pose(X, wom, n, IW, d), M = (n, d = man.d) => pose(X, man, n, IM, d);
  put(X, wom, left + 28, y + 3, 1, false); put(X, man, left + 68, y + 3, 1, false);
  W("stand", 1); M("stand", 1);
  wom.el.style.zIndex = man.el.style.zIndex = "2"; // they stand in front, the parade passes behind them
  safe(() => fadeTo(X, wom, 1)); safe(() => fadeTo(X, man, 1));
  await wait(X, 1500);
  W("lookDown"); await wait(X, 700); W("lookUp"); await wait(X, 700); W("stand");
  // it comes: the pot, the pan, the long grasshopper on its poles
  const from = left + span - 20, speed = pace(span + 220, 66, 9);
  const girl = person(X, "girl", "girl", -1, speed), boy = person(X, "boy", "boy", -1, speed); // (-1: they march to the left)
  const m = C.actor(S[P.rain ? "modelRain" : P.hot ? "modelHot" : P.wind ? "modelWind" : "model"], "model", { speed, cycle: 520 });
  m.el.dataset.look = P.rain ? "rain" : P.hot ? "hot" : P.wind ? "wind" : "plain";
  const march = (a, x0, to, delay) => safe(async () => {
    await wait(X, delay);
    put(X, a, x0, y, -1, false);
    a.cycle = 520;
    safe(() => fadeTo(X, a, 1, 500));
    const ms = (Math.abs(x0 - to) / speed) * 1000;
    X.run.later(Math.max(0, ms - 500), () => { if (!C.halted) X.run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 480, fill: "forwards" }); });
    await $(C.walk(a, X.L, to, speed));
    a.el.style.opacity = "0";
  });
  const gap = (d) => (d / speed) * 1000;
  await together(X, [
    march(girl, from, left + 14, 0), march(boy, from, left + 14, gap(34)), march(m, from, left + 40, gap(140)),
  ]);
  await wait(X, 600);
  // he bends to his shoe, stands up and looks for it
  W("stand", 1); M("bend", 1);
  await wait(X, 1800);
  M("stand"); await wait(X, 500);
  M("lookR", 1); await wait(X, 900);
  M("lookL", 1); await wait(X, 700);
  M("lookR"); await wait(X, 700);
  M("stand");
  W("point", 1);
  await wait(X, 1500);
  M("lookL"); await wait(X, 1400);
  M("stand"); W("stand");
  await together(X, [fadeTo(X, wom, 0, 800), fadeTo(X, man, 0, 800)]);
}

// ---- soup
async function soup(X) {
  const { C, S, y, ox, w, P, run, look } = X, narrow = fits(w).seats === 2;
  const tw = narrow ? S.tableSmall : S.table, span = tw.w + (narrow ? 34 : 40), left = ox + Math.round((w - span) / 2), at = (u) => left + 2 + u * 2;
  const sit = (kind, name, u, d, frame = 0) => {
    const sp = S[kind + (P.hot ? "Hot" : "")];
    const a = C.actor(sp, name, { dress: (el) => LOOKS.dress(run, el, LOOKS.of(X.ctx, { indoor: true }), { umbrella: null, brow: [8, sp.h - 26] }) });
    put(X, a, at(u), y - 20, d, false); C.pose(a, frame, d); safe(() => fadeTo(X, a, 1));
    return a;
  };
  const hall = prop(X, narrow ? S.wallSmall : S.wall, "wall", left + span / 2, y - 6);
  const girl = sit("sitGirl", "girl", narrow ? 12 : 44, 1);
  const man = narrow ? null : sit("sitMan", "man", 27, -1);
  const boy = narrow ? null : sit("sitBoy", "boy", 13, 1);
  // the old woman stands behind the table by her own place, beside the pot
  const wsp = S[`woman${P.hot ? "Hot" : ""}`], own = narrow ? 39 : 73, pot = narrow ? 28 : 60;
  const wom = C.actor(wsp, "woman", { dress: (el) => LOOKS.dress(run, el, LOOKS.of(X.ctx, { indoor: true }), { umbrella: null, brow: [8, wsp.h - 40] }) });
  put(X, wom, at(own - 3), y - 20, -1, false); C.pose(wom, IW.stand, -1); safe(() => fadeTo(X, wom, 1));
  let bread = 1;
  const t = prop(X, tw, "table", left + tw.w / 2, y + 1, bread);
  // the bowls: one full at the far end; the empty ones stacked at her place
  const bowlX = (x) => left + 2 * x + 1, top = y - 23;
  const bowl = (x, full, lift = 0) => prop(X, S.bowl, "bowl", bowlX(x), top - lift, full);
  const given = narrow ? null : bowl(9, 1);
  const places = narrow ? [own, 9] : [own, 27, 43], stack = places.map((_, i) => bowl(own, 0, i * 5));
  const W = (n, d = -1) => pose(X, wom, n, IW, d);
  await wait(X, 900);
  // she fills the top bowl of the stack and it is slid along the table to its place; the last is hers
  for (let i = places.length - 1; i >= 0; i--) {
    W("dip"); await wait(X, 650);
    W("lift"); await wait(X, 500);
    W("pour"); await wait(X, 500);
    C.pose(stack[i], 1, 1);
    stack[i].el.dataset.full = "1";
    await wait(X, 300);
    W("stand"); await wait(X, 200);
    if (i) {
      const a = stack[i], from = [a.x, a.y], to = bowlX(places[i]);
      await $(C.move(a.el, [C.at(a, ...from), C.at(a, to, top)], 650));
      C.place(a, to, top);
    }
    if (man && places[i] === 27) C.pose(man, 2, -1);
  }
  // and she sits down behind her own bowl
  await $(C.move(wom.el, [C.at(wom, wom.x, wom.y), C.at(wom, wom.x, y - 12)], 450));
  put(X, wom, at(own - 1), y - 16, -1);
  W("sit");
  await wait(X, 500);
  // the boy breaks flat bread
  if (boy) {
    bread = 0; C.pose(t, bread, 1); C.pose(boy, 0, 1);
    await wait(X, 1400);
    C.pose(boy, 1, 1);
    await wait(X, 1600);
  }
  // the others turn from the pot before it lands, and stay so until it is gone:
  // she to her own side, the young man to the boy, the boy down to his bread
  W("sit", 1);
  if (man) C.pose(man, 0, -1);
  if (boy) C.pose(boy, 3, 1);
  wom.el.dataset.pose = "sitAway";
  if (man) man.el.dataset.pose = "toBoy";
  if (boy) boy.el.dataset.pose = "overBread";
  await wait(X, 600);
  // the visitor on the pot's rim, seen by the girl only
  const hop = C.actor(S.tiny, "tiny");
  put(X, hop, at(pot - 24), y - 30, 1, false);
  safe(() => fadeTo(X, hop, 1, 300));
  await hopTo(X, hop, at(pot + 3), y - 43, 24, 600, true);
  C.pose(hop, 0, 1);
  await wait(X, 700);
  C.pose(girl, 1, 1);
  await wait(X, 1800);
  C.pose(hop, 1, 1);
  C.pose(girl, 2, 1);
  girl.el.dataset.pose = "finger";
  await wait(X, 2600);
  C.pose(girl, 3, 1);
  await wait(X, 800);
  C.pose(girl, 4, 1);
  await wait(X, 1100);
  // the piece is left where her hand has it, and the hand goes back
  const piece = C.actor(S.crumb, "piece"), gs = girl.sp, k = gs.w / SIZE.child.W;
  const handX = girl.x + (GIRL_PUSH[0] + 3.5) * k, handY = girl.y - gs.h + 2 + (SEAT_TOP + GIRL_PUSH[1] + 0.5) * k;
  put(X, piece, handX, handY + S.crumb.h / 2 - 2);
  await wait(X, 300);
  C.pose(hop, 0, 1);
  C.pose(girl, 2, 1);
  await wait(X, 2200);
  C.pose(girl, 0, 1);
  await wait(X, 1200);
  await together(X, [hall, girl, man, boy, wom, t, hop, piece, given, ...stack].filter(Boolean).map((a) => fadeTo(X, a, 0, 700)));
}

// ---- peek: the grasshopper and the scarf
async function peek(X) {
  const { C, S, y, ox, w } = X, bx = ox + w - 60;
  const board = prop(X, S.board, "board", bx, y + 1), scarf = prop(X, S.pegScarf, "scarf", bx, y + 1);
  const a = C.actor(S.hopper, HOPPER.name);
  put(X, a, bx - 100, y, 1, false);
  await wait(X, 1200);
  hpose(X, a, "leap", 1);
  safe(() => fadeTo(X, a, 1, 300));
  await hopTo(X, a, bx - 70, y, 24, 500);
  const stand = bx - 32;
  hpose(X, a, "sit"); await wait(X, 300); hpose(X, a, "leap");
  await hopTo(X, a, stand, y, 24, 500);
  hpose(X, a, "sit"); await wait(X, 600);
  hpose(X, a, "sit", -1); await wait(X, 800);
  hpose(X, a, "front", 1); await wait(X, 800);
  hpose(X, a, "sit", 1); await wait(X, 500);
  C.pose(scarf, 1, 1);
  hpose(X, a, "wrap", 1);
  await wait(X, 1600);
  hpose(X, a, "wrapLook", 1);
  await wait(X, 1800);
  hpose(X, a, "wrap", -1); await wait(X, 700);
  hpose(X, a, "wrapLook", 1); await wait(X, 1000);
  C.pose(scarf, 0, 1);
  hpose(X, a, "sit", 1);
  await wait(X, 700);
  // off on tiptoe
  let on = true, i = 0;
  const step = safe(async () => { while (on) { hpose(X, a, i++ % 2 ? "toeA" : "toeB", -1); await wait(X, 260); } });
  safe(async () => { await wait(X, 2300); await fadeTo(X, a, 0, 500); });
  await $(C.move(a.el, [C.at(a, stand, y), C.at(a, stand - 76, y)], 2900));
  on = false; await step;
  await together(X, [board, scarf].map((p) => fadeTo(X, p, 0, 600)));
}

// ---- no card: Urho along the bottom with his fork, two grasshoppers hopping ahead
async function stroll(X) {
  const { C, S, y, P } = X, from = -20, to = innerWidth + 70, speed = pace(to - from, 40, 26);
  const u = person(X, P.eaten ? "urhoB" : "urho", "urho", 1, speed);
  u.cycle = 760;
  put(X, u, from, y, 1, false);
  safe(() => fadeTo(X, u, 1));
  const hop = [0, 1].map((i) => safe(async () => {
    const a = C.actor(S.hopper, HOPPER.name);
    let x = from + 80 + i * 46;
    put(X, a, x, y, 1, false);
    safe(() => fadeTo(X, a, 1));
    hpose(X, a, "bib", 1);
    await wait(X, 300 + i * 350);
    while (x < to + 90) {
      hpose(X, a, "leap", 1);
      x += speed * 1.2;
      await hopTo(X, a, x, y, P.wind ? 38 : 22, 600);
      hpose(X, a, P.hot ? "fan1" : "bib", 1);
      await wait(X, 600);
    }
  }));
  await together(X, [C.walk(u, X.L, to), ...hop]);
}

const SCENES = { munch, colours, shout, parade, soup, peek };
async function urho(run, ctx) {
  if (!(await run.settle(800))) return;
  const S = sprites(), D = diaryOf(run, "urDate", {}), P = plan(ctx, D.st);
  let card = cardFor(run, 200);
  if (card) run.ur = card.el;
  const L = card ? cardLeg(card, -1, 14) : edgeLeg(1, 30);
  return castPass(run, { legs: card ? [L] : null, speed: 50 }, async (C) => {
    const y = card ? card.top - (card.cap ? 2 : 0) : L.y;
    const X = { run, ctx, C, L, P, D, S, card, y, ox: card ? card.l : 0, w: card ? card.width : innerWidth, look: LOOKS.of(ctx) };
    if (P.opener) D.st = { ...D.st, [`n${P.cell}`]: (D.st[`n${P.cell}`] || 0) + 1 };
    if (!card && P.play !== "parade") await stroll(X);
    else await SCENES[P.play](X);
    return true;
  });
}

defineSeason({
  id: "st-urhos-day-us",
  name: "St. Urho's Day",
  since: "0.3.4",
  version: 2,
  aka: ["St. Urho Days", "Pyhän Urhon päivä"],
  cultures: ["usa"],
  date: DATE.fixed(3, 16),
  region: ["Finnish American communities", "Minnesota", "Michigan"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: urho,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dawn", rising: true },
    actor: { name: "a grasshopper", select: '[data-sf-actor="hopper"]' },
  },
  internals: { ART, UR_PAL, IU, IW, IM, IH, TABLE_OF, plan, fits, vineOn, vineAt, variantOf, pace, sprites },
});
} // end of the show's own code
}

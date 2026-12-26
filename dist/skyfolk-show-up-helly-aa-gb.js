// Skyfolk 0.3.4, show file "up-helly-aa-gb": built from src/seasons/up-helly-aa-gb.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "up-helly-aa-gb";
export const helpers = ["diary","embers","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, EMBER_LEAN, LOOKS, PAL, blank, blankFirst, byTop, cardLeg, cast, castPass, defineSeason, diaryMark, diaryOf, edgeLeg, emberFire, emberSet, evening, fadeIn, fadeOut, firstBox, frameEl, frameHtml, grid, hl, lazyArt, line, onCardEl, out, ownCard, pen, pickCard, propLive, px, routeStepIn, setDecor, setFrame, shadesAt, shadesOn, shown, smallHours, snowTop, steadyGlowHtml, sweat, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// up-helly-aa-gb: Up Helly Aa (Lerwick, the last Tuesday of January; the painted board in the small hours; the chief and his squad march a dragon-prowed longship through the town by day, stop at the board and visit in the afternoon; children pull a small galley at dusk; in the evening a river of torches follows the longship, the chief leaves it, the torch-bearers ring it and throw their torches in, it burns with a steady glow, then only hall windows are lit; and the evening is told again)
//
// The card tops are the town's streets. The galley is in plain wood, the
// squad in plain helmets, tunics and cloaks: no horns, no wings, no raven,
// no year's colours, no name and no words anywhere. The fire is steady: its
// frames differ by a pixel or two and step slowly, its glow is held still,
// its states change by slow cross-fades. Nobody is on the ship when a torch
// comes near it: the chief steps down first, and the ring stands clear of it.
//
// What the evening has seen is kept (the diary): the procession, the burning,
// how often the blaze and then the halls were watched. The evening tells them
// in turn, the lit windows last, and then begins again with the procession,
// for as long as it is evening. With no card the ship can stand on, the ring
// and the blaze are left out and the telling goes on without them.

// ---- art
const UH_PAL = {
  ...PAL, ...EMBER,
  P: "#b9854f", Q: "#86592f", W: "#dcb27a",       // the galley's plain wood
  I: "#c3cad2", J: "#6f7884",                     // iron
  T: "#2f7d7a", C: "#8b90a0",                     // the squad's tunic and cloak
  R: "#b23a48", Y: "#e8ddc0",                     // the chief's cloak and tunic
  M: "#7e4b8b", N: "#d9772b", K: "#4f5b6b",       // onlookers' and children's colours, a hood
  B: "#2c4a78", G: "#2f6146", V: "#5b3f72", O: "#96512a", D: "#7d3038", S: "#a39c8c", // the guizers' deeper colours, for the night
};

// One person facing right. o: coat, cloak, hat ("helm", "cap", "hood",
// "bare"), hatc, legs (0..3 walk, 4 jump, 5 slip, 6 stand), arm ("down",
// "torch", "up", "shield", "pull": a hand on the rope over the shoulder), stream
// (cloak in the wind), lean (the flame: 1 streams back, -1 forward, for one
// who faces the way the wind blows), v (the flame's frame), kid.
function figure(o) {
  const kid = !!o.kid, W = kid ? 14 : 16, H = kid ? 22 : 28, T = kid ? 7 : 8;
  const g = grid(W, H), [P, Hl, V] = pen(g);
  const coat = o.coat || "u", hatc = o.hatc || "y";
  const bot = kid ? 17 : 21, x0 = 4, x1 = kid ? 8 : 10;
  // the cloak behind
  if (o.cloak) {
    for (let y = T + 6; y <= bot + 1; y++) {
      const f = o.stream ? Math.round((y - T - 6) * 0.7) : y > T + 9 ? 1 : 0;
      Hl(Math.max(0, x0 - 1 - f), x0 + 1, y - (o.stream && f > 3 ? 2 : 0), o.cloak);
    }
  }
  // legs
  const L = o.legs == null ? 6 : o.legs, top = bot + 1, end = H - 1;
  const leg = (ax, bx) => {
    const n = end - top;
    for (let y = top; y <= end; y++) Hl(Math.round(ax + ((bx - ax) * (y - top)) / n), Math.round(ax + ((bx - ax) * (y - top)) / n) + 1, y, y === end ? "k" : "a");
    P(bx + 2, end, "k");
  };
  const mid = x0 + 1;
  if (L === 0) { leg(mid, mid - 2); leg(mid + 2, mid + 4); }
  else if (L === 2) { leg(mid, mid - 1); leg(mid + 2, mid + 3); }
  else if (L === 1 || L === 3) { leg(mid + 1, mid + 1); }
  else if (L === 4) { Hl(mid - 1, mid, top, "a"); Hl(mid - 2, mid - 1, top + 1, "k"); Hl(mid + 3, mid + 4, top, "a"); Hl(mid + 4, mid + 5, top + 1, "k"); }
  else if (L === 5) { leg(mid, mid - 3); leg(mid + 2, mid + 5); }
  else { leg(mid, mid); leg(mid + 3, mid + 3); }
  // body and head
  for (let y = T + 6; y <= bot; y++) Hl(x0 + 1, x1 - 1 + (y > T + 7 ? 1 : 0), y, coat);
  Hl(x0 + 1, x1, bot - (kid ? 2 : 3), "a"); // belt
  const hw = kid ? 4 : 5, hx = x0 + 1;
  for (let y = T + 1; y <= T + 5; y++) Hl(hx, hx + hw - 1, y, "s");
  P(hx + hw - 2, T + 3, "k");
  if (o.hat === "helm") { Hl(hx + 1, hx + hw - 2, T - 1, "I"); Hl(hx, hx + hw - 1, T, "I"); Hl(hx, hx + hw - 1, T + 1, "I"); Hl(hx, hx + hw - 1, T + 2, "J"); V(hx + hw - 1, T + 2, T + 3, "J"); V(hx, T + 2, T + 4, "J"); }
  else if (o.hat === "cap") { Hl(hx, hx + hw - 1, T, hatc); Hl(hx, hx + hw - 1, T + 1, hatc); P(hx + hw, T + 1, hatc); } // flat, with a peak
  else if (o.hat === "hood") { Hl(hx, hx + hw - 2, T - 1, "K"); Hl(hx - 1, hx + hw - 1, T, "K"); Hl(hx - 1, hx + hw - 1, T + 1, "K"); V(hx - 1, T + 1, T + 6, "K"); V(hx, T + 2, T + 6, "K"); }
  else { Hl(hx, hx + hw - 1, T, "a"); Hl(hx, hx + hw - 2, T + 1, "a"); V(hx, T + 2, T + 4, "a"); }
  if (o.beard) { Hl(hx + 1, hx + hw - 1, T + 5, "l"); Hl(hx + 2, hx + hw - 2, T + 6, "l"); }
  // arms
  const arm = o.arm || "down", ax = x1 - 1;
  if (arm === "down") { V(ax - 2, T + 7, bot - 3, coat); V(ax - 3, T + 7, bot - 3, "o"); P(ax - 2, bot - 2, "s"); }
  else if (arm === "up") { P(x1, T + 6, coat); P(x1 + 1, T + 5, coat); P(x1 + 2, T + 4, coat); P(x1 + 2, T + 3, "s"); }
  else if (arm === "shield") {
    const cy = T + 10, cx = x1 - 1;
    for (let dy = -3; dy <= 3; dy++) { const r = [1, 2, 3, 3, 3, 2, 1][dy + 3]; Hl(cx - r, cx + r, cy + dy, Math.abs(dy) === 3 ? "Q" : "P"); P(cx - r, cy + dy, "Q"); P(cx + r, cy + dy, "Q"); }
    P(cx, cy, "I"); P(cx + 1, cy, "J");
  } else if (arm === "pull") {
    P(x0 + 1, T + 6, "Q"); P(x0 + 2, T + 7, "Q"); P(x0 + 3, T + 7, "Q"); P(x0 + 4, T + 8, "Q"); // the rope over the shoulder
    Hl(x0 + 2, x0 + 4, T + 9, coat); Hl(x0 + 2, x0 + 4, T + 10, "o"); P(x0 + 5, T + 8, "s"); P(x0 + 5, T + 9, "s");
  } else if (arm === "torch") {
    const px0 = kid ? 11 : 13, hy = T + 6, lean = o.lean || 0, v = o.v || 0, head = 5;
    Hl(x1 - 1, px0 - 1, hy + 1, coat); P(px0 - 1, hy, coat); P(px0, hy, "s");
    V(px0, head + 1, hy + 3, "a"); P(px0, hy, "s");
    Hl(px0 - 1, px0 + 1, head, "A"); Hl(px0 - 2, px0 + 2, head - 1, "E");
    if (!lean) {
      Hl(px0 - 2, px0 + 2, head - 2, "E"); Hl(px0 - 1, px0 + 1, head - 3, "E"); Hl(px0 - 1, px0 + 1, head - 1, "F"); Hl(px0 - 1, px0 + 1, head - 2, "F"); P(px0, head - 3, "F"); P(px0, head - 4, "E"); P(px0 + (v ? 1 : 0), head - 5, "E");
    } else if (lean < 0) {
      Hl(px0 - 1, px0 + 2, head - 2, "E"); Hl(px0, px0 + 1, head - 1, "F"); Hl(px0, px0 + 1, head - 2, "F"); Hl(px0, px0 + 2, head - 3, "E"); P(px0 + 1, head - 3, "F"); Hl(px0 + 1, px0 + 2, head - 4, "E"); if (v) P(px0 + 2, head - 5, "E");
    } else {
      // the flame streams back in the wind
      Hl(px0 - 3, px0 + 1, head - 2, "E"); Hl(px0 - 1, px0, head - 1, "F"); Hl(px0 - 2, px0, head - 2, "F"); Hl(px0 - 4, px0 + 1, head - 3, "E"); Hl(px0 - 2, px0 - 1, head - 3, "F"); Hl(px0 - 5 - v, px0 - 1, head - 4, "E");
    }
  }
  return out(g);
}
const WALK = [0, 1, 2, 3];
// A sheet: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 an empty hand raised, 8 stand
// with empty hands.
function sheet(o) {
  const arm = o.arm || "down", one = (legs, a, v) => figure({ ...o, legs, arm: a, v });
  return [...WALK.map((l) => one(l, arm, l > 1 ? 1 : 0)), one(4, arm, 0), one(5, arm, 0), one(6, arm, 0), one(6, "up", 0), one(6, "down", 0)];
}
const FOLK = {
  squad: { coat: "T", cloak: "C", hat: "helm", beard: true },
  squadShield: { coat: "T", cloak: "C", hat: "helm", arm: "shield" },
  hauler: { coat: "T", cloak: "C", hat: "helm", arm: "pull" },
  chief: { coat: "Y", cloak: "R", hat: "helm", beard: true },
  g1: { coat: "B", hat: "cap", hatc: "S", arm: "torch" },
  g2: { coat: "G", cloak: "K", hat: "hood", arm: "torch" },
  g3: { coat: "V", hat: "bare", arm: "torch", beard: true },
  g4: { coat: "O", hat: "cap", hatc: "K", arm: "torch" },
  g5: { coat: "D", cloak: "B", hat: "bare", arm: "torch" },
  local: { coat: "M", hat: "cap", hatc: "u" },
  walker: { coat: "K", hat: "cap", hatc: "r" },
  grown: { coat: "G", hat: "cap", hatc: "S", arm: "pull" },
  kid1: { coat: "r", hat: "cap", hatc: "y", kid: true },
  kid2: { coat: "e", hat: "cap", hatc: "u", kid: true },
  jun1: { coat: "B", hat: "cap", hatc: "S", kid: true, arm: "torch" },
  jun2: { coat: "O", hat: "hood", kid: true, arm: "torch" },
};
const TORCHED = Object.keys(FOLK).filter((k) => FOLK[k].arm === "torch");

// The galley, plain wood, facing right: a curled tail at the stern, a
// dragon's head on a long neck at the prow, planks, wheels.
const HEAD = [
  "..QQ.......",
  "..QQQQ.....",
  "...QPPPQ...",
  "..QPPPPPPQ.",
  "..PPPkPPPPQ",
  ".QPPPPPPPPP",
  ".PPPPPnQnQ.",
  ".PPPPQ.....",
  ".PPPPPnQnQ.",
  ".PPPP.QQQ..",
];
const sheer = (x) => 19 - Math.round(4 * ((x - 28) / 23) ** 2);
const keel = (x) => 28 - Math.round(7 * ((x - 28) / 23) ** 4);
function prowStern(g, oy, charred) {
  const [P, Hl] = pen(g), c = charred ? "a" : "P", d = charred ? "k" : "Q";
  // the neck, then the head
  for (let y = 9; y <= 21; y++) {
    const x = 48 + (y < 14 ? 1 : 0) + (y > 18 ? -1 : 0);
    Hl(x, x + 3, y + oy, c); P(x, y + oy, d); if (y % 3 === 0) P(x + 3, y + oy, d);
  }
  HEAD.forEach((r, y) => [...r].forEach((ch, x) => {
    if (ch === ".") return;
    P(48 + x, y + oy, charred ? (ch === "P" ? "a" : ch === "n" ? "Q" : "k") : ch);
  }));
  // the stern: up and curling over
  const tail = [[9, 19], [8, 18], [7, 17], [6, 16], [5, 15], [4, 14], [3, 13], [3, 12], [2, 11], [2, 10], [2, 9], [2, 8], [3, 7], [4, 6], [5, 5], [6, 5], [7, 5], [8, 6], [9, 7], [8, 9], [7, 9]];
  for (const [x, y] of tail) { Hl(x, x + 1, y + oy, c); P(x, y + 1 + oy, c); P(x + 1, y + 1 + oy, c); }
  for (const [x, y] of tail.filter((_, i) => i % 3 === 0)) P(x, y + oy, d);
}
function hull(g, oy, from = 0) {
  const [P] = pen(g);
  for (let x = 6; x <= 51; x++) {
    const a = sheer(x) + from, b = keel(x);
    for (let y = a; y <= b; y++) P(x, y + oy, y === a ? "W" : y === b ? "Q" : (y - sheer(x)) % 3 === 0 ? "Q" : "P");
  }
  for (let x = 9; x < 50; x += 7) P(x, keel(x) - 2 + oy, "a"); // nail heads
}
function wheels(g, oy, turn, burnt) {
  const [P, Hl] = pen(g), J = burnt ? "k" : "J", spoke = burnt ? "a" : "P", hub = burnt ? "a" : "I";
  for (const x of [14, 28, 42]) {
    Hl(x - 1, x + 1, 27 + oy, J); Hl(x - 2, x + 2, 28 + oy, J);
    for (let y = 29; y <= 31; y++) Hl(x - 3, x + 3, y + oy, J);
    Hl(x - 2, x + 2, 32 + oy, J); Hl(x - 1, x + 1, 33 + oy, J);
    for (const [dx, dy] of turn ? [[-2, -2], [2, -2], [-2, 2], [2, 2], [-1, -1], [1, -1], [-1, 1], [1, 1]] : [[0, -3], [0, 3], [-3, 0], [3, 0], [0, -2], [0, 2], [-2, 0], [2, 0]]) P(x + dx, 30 + oy + dy, spoke);
    P(x, 30 + oy, hub);
  }
}
// Burnt down: a low charred hull line, the stumps of prow and stern and the
// blackened wheels, a few embers along the edge.
function charredShip(g, oy) {
  const [P, Hl] = pen(g);
  for (let y = 13; y <= 23; y++) { const w = y < 15 ? 0 : y < 17 ? 1 : 3; Hl(48 + (y > 19 ? -1 : 0), 48 + w + (y > 19 ? -1 : 0), y + oy, y % 3 ? "k" : "a"); }
  for (const [x, y] of [[4, 15], [5, 16], [6, 17], [7, 18], [8, 19], [9, 20], [9, 21]]) { Hl(x, x + 2, y + oy, "k"); P(x + 1, y + oy, "a"); }
  for (let x = 6; x <= 51; x++) {
    const a = sheer(x) + 3 + [0, 1, 2, 1, 0, 2, 1][x % 7], b = keel(x);
    for (let y = a; y <= b; y++) P(x, y + oy, y > a && (y - sheer(x)) % 3 === 0 ? "a" : "k");
    if (x > 9 && x < 48) { if (x % 5 === 0) P(x, a + oy, "E"); if (x % 9 === 4) { P(x, b - 1 + oy, "E"); P(x + 1, b - 1 + oy, "F"); } }
  }
  wheels(g, oy, 0, true);
}
// The galley on the move, the chief at the helm.
function ship(turn) {
  const g = grid(60, 34);
  // the chief behind the gunwale, at the stern: head, shoulders, red cloak
  const man = figure({ ...FOLK.chief, arm: "down" }).map((r) => r.slice(1, -1)).slice(1, 24);
  man.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, 12 + x, y - 4, ch); }));
  prowStern(g, 0);
  hull(g, 0);
  wheels(g, 0, turn);
  return out(g);
}
// Two frames roll it; the frames a figure jumps, slips and stands in (4 to 6)
// show it at rest, so that it is there whatever pose the toolkit asks for.
const rolling = (a, b) => [a, b, a, b, a, a, a];
const GALLEY = rolling(ship(0), ship(1));
// The galley at the burning place, with room above for the fire: 0 waiting,
// 1 catching, 2-3 burning (two frames a pixel apart), 4 embers.
const OY = 16;
function tongue(g, cx, top, base, half, ch, lean) {
  for (let y = top; y <= base; y++) {
    const t = (y - top) / Math.max(1, base - top), w = Math.round(half * Math.sin(Math.min(1, t * 0.9 + 0.05) * Math.PI * 0.62));
    const x = cx + Math.round(Math.sin(t * 3.6) * 1.6) - Math.round((1 - t) * lean);
    hl(g, x - w, x + w, y, ch);
  }
}
const FLAMES = [[11, 20, 4], [19, 12, 6], [28, 3, 8], [37, 11, 6], [45, 19, 5]];
function burnFrame(state, v = 0) {
  const g = grid(62, 50);
  if (state === "ready") {
    prowStern(g, OY); hull(g, OY); wheels(g, OY, 0);
    return out(g);
  }
  if (state === "embers") {
    charredShip(g, OY);
    return out(g);
  }
  const small = state === "catch";
  FLAMES.forEach(([x, top, w], i) => {
    const t = small ? 26 + (i % 2) * 2 : top + (v && i % 2 === 0 ? 1 : 0);
    tongue(g, x, t, OY + 24, small ? Math.max(2, w - 3) : w, "E", i % 2 ? -1 : 1);
    tongue(g, x, t + (small ? 3 : 9 + v), OY + 24, Math.max(1, (small ? w - 4 : w - 3)), "F", i % 2 ? -1 : 1);
  });
  prowStern(g, OY, !small);
  hull(g, OY, small ? 0 : 3);
  if (!small) for (let x = 9; x <= 49; x += 5) { px(g, x, sheer(x) + 4 + OY, "E"); px(g, x + 1, sheer(x) + 4 + OY, "a"); }
  wheels(g, OY, 0);
  return out(g);
}
const BURN = [burnFrame("ready"), burnFrame("catch"), burnFrame("flames", 0), burnFrame("flames", 1), burnFrame("embers")];
const BURN_FRAMES = { ready: 0, catch: 1, flames: [2, 2], embers: 4 };

// The junior galley: the same shape, smaller.
function peerie(turn) {
  const g = grid(32, 20), [P, Hl] = pen(g);
  for (const [x, y] of [[4, 10], [3, 9], [2, 8], [1, 7], [1, 6], [1, 5], [2, 4], [3, 3], [4, 4], [4, 5]]) { Hl(x, x + 1, y, "P"); }
  for (let y = 4; y <= 11; y++) Hl(25, 26, y, "P");
  [".QQ....", ".QPPQ..", "PPkPPPQ", "PPPPnQn", "PPP.QQ."].forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") P(24 + x, y + 1, c); }));
  for (let x = 4; x <= 27; x++) {
    const a = 11 - Math.round(2 * ((x - 15.5) / 12) ** 2), b = 15 - Math.round(3 * ((x - 15.5) / 12) ** 4);
    for (let y = a; y <= b; y++) P(x, y, y === a ? "W" : (y - a) % 2 === 0 ? "Q" : "P");
  }
  for (const x of [9, 22]) {
    Hl(x - 1, x + 1, 15, "J"); Hl(x - 2, x + 2, 16, "J"); Hl(x - 2, x + 2, 17, "J"); Hl(x - 2, x + 2, 18, "J"); Hl(x - 1, x + 1, 19, "J");
    for (const [dx, dy] of turn ? [[-1, -1], [1, 1], [1, -1], [-1, 1]] : [[0, -1], [0, 1], [-1, 0], [1, 0]]) P(x + dx, 17 + dy, "P");
  }
  return out(g);
}
const PEERIE = rolling(peerie(0), peerie(1));

// The tall painted board: a picture of the show's own (a longship on the sea
// under hills and a low sun) and a plain painted panel, no writing.
function boardArt() {
  const g = grid(24, 42), [P, Hl, V] = pen(g);
  V(4, 34, 41, "a"); V(5, 34, 41, "a"); V(18, 34, 41, "a"); V(19, 34, 41, "a");
  for (let y = 0; y <= 35; y++) Hl(1, 22, y, y < 2 || y > 33 ? "a" : "Y");
  V(1, 0, 35, "a"); V(2, 0, 35, "a"); V(21, 0, 35, "a"); V(22, 0, 35, "a");
  for (let y = 3; y <= 20; y++) Hl(3, 20, y, y < 13 ? "g" : "u");
  for (const [x, y] of [[16, 5], [17, 5], [15, 6], [16, 6], [17, 6], [18, 6], [16, 7], [17, 7]]) P(x, y, "y");
  [[12, 3, 5], [11, 4, 8], [10, 3, 11], [9, 4, 13]].forEach(([y, a, b]) => Hl(a, b, y, "e"));
  Hl(11, 16, 12, "e");
  Hl(7, 16, 16, "a"); Hl(8, 15, 17, "a"); V(16, 12, 15, "a"); P(17, 12, "a"); P(18, 12, "a"); V(6, 13, 15, "a"); P(7, 13, "a");
  V(11, 9, 15, "k"); for (let y = 9; y <= 13; y++) Hl(12, 14, y, y < 13 ? "n" : "l");
  [[4, 18], [9, 19], [15, 18], [18, 20]].forEach(([x, y]) => Hl(x, x + 2, y, "v"));
  Hl(3, 20, 22, "Q");
  for (let x = 4; x <= 19; x += 3) { P(x, 25, "d"); P(x, 31, "u"); P(x + 1, 26, "d"); P(x + 1, 30, "u"); }
  for (let x = 5; x <= 17; x += 4) { P(x + 1, 27, "e"); P(x, 28, "e"); P(x + 2, 28, "e"); P(x + 1, 29, "e"); P(x + 1, 28, "y"); }
  return out(g);
}
const BOARD = [boardArt()];
// A hall with its windows dark (0) or lit (1). Nobody is shown inside.
function hallArt(lit) {
  const g = grid(40, 28), [P, Hl, V] = pen(g);
  for (let y = 0; y < 10; y++) Hl(19 - y * 2, 20 + y * 2, y, y % 3 === 2 ? "k" : "K");
  for (let y = 10; y <= 27; y++) Hl(3, 36, y, y % 5 === 4 ? "J" : "C");
  for (const x of [6, 14, 29]) {
    for (let y = 14; y <= 21; y++) Hl(x, x + 4, y, lit ? "y" : "u");
    V(x + 2, 14, 21, "a"); Hl(x, x + 4, 17, "a"); Hl(x - 1, x + 5, 13, "n"); Hl(x - 1, x + 5, 22, "n");
  }
  for (let y = 17; y <= 27; y++) Hl(21, 26, y, "a");
  P(25, 22, "y");
  return out(g);
}
const HALL = [hallArt(false), hallArt(true)];
const TOSS = [["..E..", ".EFE.", ".EFE.", "..E..", ".AAA.", "..a..", "..a..", "..a..", "..a..", "..a.."]];
const NOTE = [["...Y..", "...YY.", "...Y.Y", "...Y.Y", "...Y..", ".YYY..", "YYYY..", ".YY..."]]; // an eighth note, light in a dark outline
// The rope from a hauler's shoulder back to the next one's hands, and the
// longer one back to the prow: n pixels, sagging a little.
const ropeArt = (n) => { const g = grid(n, 3); for (let x = 0; x < n; x++) px(g, x, Math.round(2 * Math.sin((Math.PI * x) / (n - 1))), "Q"); return [out(g)]; };
const ROPE = ropeArt(9), TOW = ropeArt(19);

const A = (frames, o) => ({ frames, pal: UH_PAL, ...o });
const BROLLY = ["local", "walker", "kid1", "kid2", "grown"];
const SHEETS = Object.fromEntries(Object.keys(FOLK).flatMap((k) => {
  const o = FOLK[k], plain = { ...o, arm: o.arm === "torch" ? "none" : o.arm };
  const wet = { ...o, hat: o.hat === "helm" ? "helm" : "hood" };
  return [
    [k, sheet(o)], [`${k}Wind`, sheet({ ...o, stream: true, lean: 1 })],
    // facing the way the wind blows: the flame leans ahead, the cloak hangs
    ...(o.arm === "torch" ? [[`${k}Lee`, sheet({ ...o, lean: -1 })]] : []),
    [`${k}Wet`, sheet(wet)], [`${k}Bare`, sheet(plain)],
    // an onlooker holding an umbrella up, a hand beside the head
    ...(BROLLY.includes(k) ? [[`${k}Brolly`, sheet({ ...o, arm: "up" }).map((f, i, all) => (i === 8 ? all[7] : f))]] : []),
  ];
}));
const ART = {
  ...Object.fromEntries(Object.entries(SHEETS).filter(([k]) => !k.endsWith("Bare")).map(([k, f]) => [k, A(f)])),
  ...Object.fromEntries(Object.keys(FOLK).flatMap((k) => [
    [`${k}Snow`, A(snowTop(SHEETS[`${k}Bare`], { rel: true }), { ring: false })],
    // none under a helmet, where they would not be seen: those sweat instead
    ...(FOLK[k].hat === "helm" ? [] : [[`${k}Shades`, A(shadesOn(SHEETS[`${k}Bare`], shadesAt([], true)), { ring: false })]]),
  ])),
  galley: A(GALLEY), galleySnow: A(snowTop(GALLEY, { rel: true, maxRow: 34 }), { ring: false }),
  burn: A(BURN), burnSnow: A(snowTop(BURN.slice(0, 1), { rel: true, maxRow: 50 }), { ring: false }),
  peerie: A(PEERIE), peerieSnow: A(snowTop(PEERIE, { rel: true, maxRow: 20 }), { ring: false }),
  board: A(BOARD), boardSnow: A(snowTop(BOARD, { rel: true, maxRow: 1 }), { ring: false }),
  hall: A(HALL), hallSnow: A(snowTop(HALL, { rel: true, maxRow: 28 }), { ring: false }),
  toss: A(TOSS), note: A(NOTE), rope: A(ROPE, { ring: false }), tow: A(TOW, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const BY_PHASE = { dawn: ["march"], morning: ["bill"], afternoon: ["visits"], dusk: ["junior"], night: ["procession", "ring", "burning", "halls"] };
// The scenes of a time of day, in the order a date tells them.
const sceneOf = (ctx) => (smallHours(ctx) ? ["board"] : BY_PHASE[ctx.phase] || ["visits"]);
// How often the blaze and the halls are shown before the evening goes on.
const BLAZES = 2, HALLS = 2;
// The whole evening has been told: it begins again.
const toldAll = (st) => ((st && st.halls) || 0) >= HALLS;
// The scene now. st: what this telling has seen (marched, lit, blazes,
// halls); place: a card the ship can burn on (without one the evening goes
// from the procession on to the halls).
function stageOf(ctx, st = {}, place = true) {
  const s = toldAll(st) ? {} : st || {}, list = sceneOf(ctx);
  let scene = list[0];
  if (list.length > 1) scene = !s.marched ? "procession" : place && !s.lit ? "ring" : place && (s.blazes || 0) < BLAZES ? "burning" : "halls";
  const f = ctx.family, hot = ctx.band === "hot", wind = windOf(ctx);
  return {
    scene, ship: scene === "ring" ? "ready" : scene === "burning" ? "flames" : scene === "halls" ? "embers" : null,
    wet: f === "rain" || f === "storm", snow: f === "snow", frost: ctx.band === "freezing", windy: wind >= 2,
    fog: f === "fog", gap: hot ? 46 : ctx.band === "warm" ? 40 : 34,
    glow: f === "fog" ? 150 : hot ? 96 : f === "rain" || f === "storm" ? 108 : 130,
    torchGlow: f === "fog" ? 58 : f === "rain" || f === "storm" ? 32 : 42,
  };
}
// Which sheet a figure wears: hooded in the rain (squads keep their
// helmets), the cloak and flame streaming in wind. The wind blows to the left
// of the screen for everyone: into the face of those who face right (1), and
// from behind on those who face left (-1), whose picture is turned round.
const sheetOf = (who, P, face = 1) => `${who}${P.windy ? (face < 0 ? "Lee" : "Wind") : P.wet ? "Wet" : ""}`;
// The places round the ship: n a side at most, `step` apart, from the hull's
// half width plus the gap outwards, between lo and hi, where ok(x) (a card
// under the feet).
function ringSpots(cx, half, gap, lo, hi, n = 5, step = 24, ok = () => true) {
  const out = [], took = { "-1": 0, 1: 0 };
  for (let i = 0; i < 16; i++) for (const side of [-1, 1]) {
    const x = cx + side * (half + gap + i * step);
    if (x >= lo && x <= hi && ok(x) && took[side] < n) { took[side]++; out.push({ x, side }); }
  }
  return out;
}
// Who stands where, the same while the torches are thrown and by the blaze:
// the chief nearest the ship on the stern's side (else the prow's), the
// torch-bearers in the other places. → { chief: a place or null, guizers }
function ringPlan(spots) {
  const chief = spots.find((p) => p.side < 0) || spots.find((p) => p.side > 0) || null;
  const own = spots.length > 1 ? chief : null;
  return { chief: own, guizers: spots.filter((p) => p !== own).map((p, i) => ({ ...p, who: `g${1 + (i % 5)}` })) };
}
// Is box b ({ l, t, r, b }) well away from the ship s: beside it, or far
// enough under or over it that neither the ship nor its smoke meets it?
const GAP = 40;
const clearOf = (s, b) => !s || b.l - s.r >= GAP || s.l - b.r >= GAP || b.t - s.b >= GAP || s.t - b.b >= 3 * GAP;
// Where a hall w × h stands on card c (left, width, top) away from the ship:
// { at, slide } (a place along the card, and whether it may move along it),
// or null when no place on the card is clear. On the ship's side of the town
// it leaves `beside` px at the card's end for the walkers, when there is room.
function hallPlace(c, s, w, h, inset = 8, beside = 56) {
  const y = { t: c.top - h, b: c.top }, spot = (at) => { const x = Math.min(c.left + c.width - inset - w, Math.max(c.left + inset, c.left + c.width * at - w / 2)); return { l: x, r: x + w, ...y }; };
  if (c.width < w + 2 * inset) return null;
  if (clearOf(s, { l: c.left, r: c.left + c.width, ...y })) return { at: 0.5, slide: true };
  const off = (at) => Math.abs(spot(at).l + w / 2 - (s.l + s.r) / 2), end = off(0) > off(1) ? 0 : 1, e = (inset + beside + w / 2) / c.width;
  const at = [end ? 1 - e : e, end].find((v) => clearOf(s, spot(v)));
  return at == null ? null : { at, slide: false };
}
// Where the walkers stand to look at a hall (x, w), coming in at x0 and going
// d: beside it, never in front of it, the first nearest.
const besideHall = (box, x0, d, n = 2) => Array.from({ length: n }, (_, i) => (d > 0 ? box.x : box.x + box.w) - d * (18 + i * 24)).filter((x) => d * (x - x0) >= 0);
// Delays (ms) of a column: each member `gap` px behind the one ahead, when
// each comes in at its own entry point; d the way it walks.
function columnDelays(members, d, speed) {
  const out = [0];
  for (let i = 1; i < members.length; i++) out.push(out[i - 1] + Math.max(0, ((members[i].gap + d * (members[i].entry - members[i - 1].entry)) / speed) * 1000));
  return out;
}

// ---- cards
const NEED = 100; // px over a card for the galley and its chief
const FIRE = 116; // and for the fire with its glow
// The cards of a sequence: main (the street, 240 px wide or more), others
// (more streets), walk (main carries walkers), fire: where the ship burns, main
// or, with only small cards, one of 150 px and up, or null. K keeps the choice.
function cardsOf(run, K) {
  const pass = DECOR.forPass(run.owner), decor = DECOR.forDecor(run.owner), own = ownCard(run);
  let main = K.el && decor.find((c) => c.el === K.el && c.width >= 240);
  if (!main) {
    const wide = (list) => blankFirst(list.filter((c) => c.width >= 240 && c.room >= NEED).sort((a, b) => b.width - a.width), { w: 200, up: NEED });
    main = pickCard(pass.filter((c) => c.room >= FIRE), 420, { room: FIRE, own }) || wide(pass)[0] || pickCard(decor, 240, { own }) || wide(decor)[0] || null;
  }
  if (main) K.el = main.el;
  const can = (c) => c.width >= 150 && c.room >= FIRE && c.el !== own;
  let fire = pass.find((c) => c.el === K.fire && can(c)) || pass.find((c) => main && c.el === main.el && can(c));
  // a small card: one with a neighbour on the stern's side, then on the
  // other, for the ring to stand on
  if (!fire) {
    const rank = (c) => { const R = rowOf(pass, c); return R.some((n) => n.r <= c.l) ? 0 : R.length > 1 ? 1 : 2; };
    fire = blankFirst(byTop(pass, can), { w: 128, up: FIRE }).sort((a, b) => rank(a) - rank(b))[0] || null;
  }
  K.fire = fire ? fire.el : null;
  // (no street so close over or under the main one that heads meet feet)
  const close = (c) => main && Math.abs(c.top - main.top) < 60 && c.l < main.r && c.r > main.l;
  const others = upperCards(pass, 180, 0.9).filter((c) => c.el !== own && c.room >= 64 && !close(c)).slice(0, 2);
  return { main, others, fire, pass: upperCards(pass, 100, 0.9).filter((c) => c.el !== own), walk: !!main && pass.some((c) => c.el === main.el) };
}
// The cards one street wide round the ship's: a wide card alone; a small one
// with the cards right beside it in its row.
function rowOf(pass, c) {
  if (c.width >= 300) return [c];
  return pass.filter((n) => n.el === c.el || (Math.abs(n.top - c.top) <= 2 && (Math.abs(n.l - c.r) <= 24 || Math.abs(c.l - n.r) <= 24)));
}
const span = (cards) => ({ lo: Math.min(...cards.map((c) => c.l)), hi: Math.max(...cards.map((c) => c.r)) });
// The street of a daytime scene with one thing standing on it, w wide and up
// px tall: the main card, or, with small cards only, one that holds the thing
// and the cards right beside it, at least `least` px together; the same one
// as before while it will do (K.small). → { c (the thing's card), lo, hi, walk }
// or null.
function streetOf(run, K, cards, w, up, least) {
  const m = cards.main;
  if (m) return { c: m, lo: m.l, hi: m.r, walk: cards.walk };
  const list = blankFirst(cards.pass.filter((c) => c.width >= w + 24 && c.room >= up), { w, up })
    .map((c) => ({ c, ...span(rowOf(cards.pass, c)), walk: true })).filter((s) => s.hi - s.lo >= least);
  // a card at the right end of its row first, then at the left end, then alone
  const rank = (s) => (s.lo < s.c.l ? 0 : s.hi > s.c.r ? 1 : 2);
  const s = list.find((q) => q.c.el === K.small) || list.sort((a, b) => rank(a) - rank(b))[0] || null;
  K.small = s ? s.c.el : null;
  return s;
}
// The cards of a scene on street s (null: none, the bottom of the screen).
const onStreet = (cards, s, others = cards.others) => ({ ...cards, main: s && s.c, walk: !!s && s.walk, street: s, others });
// A leg across a card from `side`, or along the bottom edge.
const legOf = (c, d, pad = 8) => (c ? cardLeg(c, d, pad) : edgeLeg(d));

// ---- people
// (keyframes of this form are places on the screen, which the run keeps
// under the weather strip: so the note starts at 0,0 and is moved there)
const uhNote = (X, x, y) => {
  const el = frameEl(X.S.note, 0, 0, 0), at = (dx, dy) => `translate(${Math.round(x - 4 + dx)}px,${Math.round(y - 14 + dy)}px)`;
  el.style.opacity = "0";
  X.run.stage.appendChild(el);
  X.run.fx(el, [{ transform: at(0, 0), opacity: 0 }, { transform: at(3, -8), opacity: 1, offset: 0.25 }, { transform: at(8, -24), opacity: 0 }], { duration: 1600, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
};
const headOf = (a) => [a.x + a.d * 6, a.y - a.h + (a.h > 50 ? 22 : 8)];
function torchGlow(X, el, sp) {
  const size = X.P.torchGlow, w = sp.w, x = w > 30 ? 28 : 24;
  el.fl.insertAdjacentHTML("afterbegin", `<div class="uh-torchglow" style="position:absolute;left:0;top:0">${steadyGlowHtml(size, x, 7, { opacity: 0.8 })}</div>`);
}
// One person. o: onlooker (umbrella in rain), speed, rope ("rope" to the next
// hauler, "tow" to the prow), face (the way it will stand, for the wind).
function person(X, who, name, o = {}) {
  const { C, S, run, ctx, P } = X, kid = !!FOLK[who].kid, torch = TORCHED.includes(who);
  const look = LOOKS.of(ctx), acc = o.onlooker ? look.acc : look.acc === "umbrella" ? null : look.acc;
  const key = o.onlooker && look.acc === "umbrella" ? `${who}Brolly` : sheetOf(who, P, o.face);
  const sp = S[key] || S[who];
  const a = C.actor(sp, name, {
    speed: o.speed || X.speed, cycle: o.cycle || 560, n: 4,
    dress: (el) => {
      LOOKS.dress(run, el, { ...look, acc }, { umbrella: kid ? [4, -10] : [8, -8], strips: { snow: S[`${who}Snow`], shades: S[`${who}Shades`] }, brow: [4, kid ? 16 : 20], mouth: [7, kid ? 20 : 24] });
      if (torch && !o.noTorch) torchGlow(X, el, sp);
      if (o.rope) wearFrame(el, S[o.rope], 11 - S[o.rope].w, 32, "rope");
    },
  });
  a.el.style.opacity = "0";
  return a;
}
function galley(X, name, key, snowKey) {
  const { C, S, run, P } = X;
  const a = C.actor(S[key], name, {
    speed: X.speed, cycle: 700, n: 2,
    dress: (el) => { if (P.snow || P.frost) run.wear(el, S[snowKey], null, null, "snow"); },
  });
  a.el.style.opacity = "0";
  return a;
}
const vanish = async (C, a, ms = 500) => {
  const ok = await C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms);
  if (ok) a.el.style.opacity = "0";
  return ok;
};
// A column along leg L walking d: members [{ a, gap (px behind the one ahead),
// half (how far in from the ends it comes), seen (called once it is in view) }].
// Each fades in at one end and out at the other.
async function column(X, C, L, members, d, fixed) {
  // along the bottom of a wide screen they go faster, some 18 s across it
  const speed = L.c ? X.speed : Math.max(X.speed, Math.abs(L.x1 - L.x0) / 18);
  for (const m of members) { m.entry = L.x0 + d * (m.half || 12); m.a.speed = speed; }
  const at = columnDelays(members, d, speed);
  const done = await Promise.all(members.map(async (m, i) => {
    if (!(await C.wait(at[i]))) return false;
    if ((await routeStepIn({ C }, m.a, m.entry, d, 400, L.y, 0)) && m.seen) m.seen();
    if (!(await C.walk(m.a, fixed ? null : L, L.x1 - d * (m.half || 12)))) return false;
    return vanish(C, m.a, 400);
  }));
  return done.every(Boolean);
}
// Onlookers on another card, watching while ms pass.
async function watch(X, C, L, ms, kinds = ["local", "kid1"]) {
  if (!L) return true;
  const mid = (L.x0 + L.x1) / 2, d = L.x1 > L.x0 ? 1 : -1;
  const M = kinds.map((k) => person(X, k, "onlooker", { onlooker: true }));
  await Promise.all(M.map((a, i) => routeStepIn({ C }, a, mid + (i - 0.5) * 30, d, 700, L.y, 6)));
  if (!(await C.wait(ms * 0.5))) return false;
  M.forEach((a) => C.pose(a, 7, d));
  if (!(await C.wait(ms * 0.3))) return false;
  M.forEach((a) => C.pose(a, 6, d));
  if (!(await C.wait(ms * 0.2))) return false;
  return (await Promise.all(M.map((a) => vanish(C, a, 700)))).every(Boolean);
}
// One castPass over the legs; script(C, L (the main leg), more (the others'), fixed).
function cast(X, cards, d, script) {
  const s = cards.street, own = s && { c: s.c, x0: d > 0 ? s.lo + 8 : s.hi - 8, x1: d > 0 ? s.hi - 8 : s.lo + 8, y: legOf(s.c, d).y };
  const fixed = !cards.walk, legs = fixed ? null : [own || legOf(cards.main, d), ...cards.others.map((c) => legOf(c, d))];
  return castPass(X.run, { side: d, legs, stand: 6, speed: X.speed, cycle: 560 }, async (C, got) => (
    (X.C = C), script(C, got ? got[0] : edgeLeg(d), got ? got.slice(1) : [], !got)
  ));
}

// ---- decorations
// The decoration W[k] while it stands on card c; one left on another card
// (after a scroll) is taken down, so that it is laid again where the story is.
function standing(W, k, c) {
  const d = propLive(W[k]);
  if (d && d.on === c.el) return d;
  if (d) DECOR.retire(d);
  return (W[k] = null);
}
const onCard = (d, c) => { d.on = c.el; return d; };
// A decoration's box as edges on the screen, and the ship's own (up: how
// much of it stands above the card).
const edges = (b) => (b ? { l: b.x, t: b.y, r: b.x + b.w, b: b.y + b.h } : null);
const shipEdges = (d, up = 100) => { const e = edges(d && firstBox(d)); return e && { ...e, t: e.b - up }; };
const uhSnowHtml = (sp, f, x, y) => `<div class="uh-snow" style="position:absolute;left:${x}px;top:${y}px">${frameHtml(sp, f, 0, 0)}</div>`;
// The painted board on card c at `at`; slide: it may move along to a blank spot.
function laidBoard(X, c, at, slide = true) {
  const { run, S, W, P } = X;
  if (!c) return null;
  if (!standing(W, "board", c)) {
    W.board = onCard(run.decorate({
      id: "bill-board", zone: "centre-top", at, slide, pick: onCardEl(c.el), w: S.board.w, h: S.board.h, inset: 8, sink: 2, grow: fadeIn, leave: fadeOut,
      data: { snow: P.snow || P.frost },
      draw: (box) => { box.el.innerHTML = frameHtml(S.board, 0, 0, 0) + (box.data.snow ? uhSnowHtml(S.boardSnow, 0, 0, 0) : ""); },
    }), c);
  }
  setDecor(W.board, "snow", P.snow || P.frost);
  return W.board;
}
function laidHall(X, c, lit, place = { at: 0.5, slide: true }) {
  const { run, S, W, P } = X;
  if (!c) return null;
  if (!standing(W, "hall", c)) {
    W.hall = onCard(run.decorate({
      id: "hall", zone: "centre-top", ...place, pick: onCardEl(c.el), w: S.hall.w, h: S.hall.h, inset: 8, sink: 2, grow: fadeIn, leave: fadeOut,
      data: { lit, snow: P.snow || P.frost, glow: P.fog },
      draw: (box) => {
        const D = box.data, f = D.lit ? 1 : 0;
        const glow = D.lit ? [18, 38, 68].map((x) => steadyGlowHtml(D.glow ? 40 : 26, x, 36, { opacity: 0.55 })).join("") : "";
        box.el.innerHTML = glow + frameHtml(S.hall, f, 0, 0) + (D.snow ? uhSnowHtml(S.hallSnow, f, 0, 0) : "");
      },
    }), c);
  }
  setDecor(W.hall, "lit", lit);
  setDecor(W.hall, "snow", P.snow || P.frost);
  return W.hall;
}
// The galley at the burning place: an ember fire whose sprite is the ship.
// The wooden ship stays whole under the flames' frames, so that it is solid
// while they fade in; the burnt one lies under them as they die down.
const under = (f) => (f === BURN_FRAMES.embers ? f : 0);
// The glow of the embers: small, and down at the charred hull.
const lowGlow = (S, size) => `translate(0,${Math.round(S.burn.h * 0.16)}px) scale(${(EMBER_GLOW / size).toFixed(2)})`;
const EMBER_GLOW = 64;
// A ship already alight (after a window's end, a scroll or a resize) comes
// back slowly, like any light; an unlit one like the other decorations.
const alight = (box) => box.data.f !== BURN_FRAMES.ready;
const shipIn = (box) => fadeIn(box, alight(box) ? 2600 : 800);
const layerHidden = () => !!DECOR.el && +getComputedStyle(DECOR.el).opacity < 0.5;
function laidShip(X, c) {
  const { run, S, W, P } = X;
  if (!c) return null;
  const snow = (P.snow || P.frost) && P.ship === "ready";
  if (!standing(W, "ship", c)) {
    const sp = S.burn;
    W.ship = onCard(emberFire(run, c, {
      id: "galley-fire", sprite: sp, frames: BURN_FRAMES, lit: BURN, state: P.ship, at: 0.5, step: 1100,
      h: sp.h + 6, sink: 3, glow: P.glow, glowMax: 150, glowAt: [sp.w / 2, sp.h * 0.64], smokeAt: [sp.w / 2, 14],
      data: { snow },
      lean: (now) => -EMBER_LEAN[windOf(now)], // the smoke the way the flames and cloaks stream
      more: (box) => (box.data.snow && box.data.f === 0 ? uhSnowHtml(S.burnSnow, 0, Math.round((box.w - sp.w) / 2), box.h - sp.h) : ""),
      drawn: (box) => {
        box.el.querySelector(".ember-g").insertAdjacentHTML("afterend", frameHtml(sp, under(box.data.f), 0, 0, { cls: "uh-under" }));
        // the fire's glow held still: no pulse, a fixed opacity
        const g = box.el.querySelector(".ember-g .glow");
        if (g) { g.style.animation = "none"; g.style.opacity = "0.85"; if (box.data.f === BURN_FRAMES.embers) g.style.transform = lowGlow(S, box.data.glow); }
        if (!box.first && alight(box) && layerHidden()) shipIn(box);
      },
      grow: shipIn, leave: fadeOut,
    }), c);
  } else {
    setDecor(W.ship, "snow", snow);
    setDecor(W.ship, "glow", P.glow);
    shipTo(X, W.ship, P.ship, P.ship === "embers" ? 4000 : 2000);
  }
  return W.ship;
}
// The ship to another state by a slow cross-fade over the still ship.
async function shipTo(X, d, state, ms) {
  if (d.ember.fading) await d.ember.fading;
  if (d.dead || X.run.dead) return false;
  if (state === "embers" && d.data.f !== BURN_FRAMES.embers) {
    const b = firstBox(d), g = b && b.el.querySelector(".ember-g .glow"), u = b && b.el.querySelector(".uh-under");
    if (g) g.animate([{ transform: "none" }, { transform: lowGlow(X.S, d.data.glow) }], { duration: ms, easing: "ease-in-out", fill: "forwards" });
    if (u) setFrame(u, X.S.burn, BURN_FRAMES.embers);
  }
  return emberSet(X.run, d, state, ms);
}
const WHICH = { board: ["board"], march: [], bill: ["board"], visits: ["hall"], junior: [], procession: [], ring: ["ship"], burning: ["ship"], halls: ["ship", "hall"] };
function tidy(W, scene) {
  for (const k of ["board", "hall", "ship"]) if (!WHICH[scene].includes(k) && W[k]) { if (!W[k].dead) DECOR.retire(W[k]); W[k] = null; }
}

// ---- the scenes
const SQUAD = ["squad", "squadShield", "squad", "squadShield"];
// the actors' name the live self-test looks for (its check reads it here)
const LEAD = { name: "squad" };
// n of the squad ahead on the rope, and the galley they pull.
const haulers = (X, n = 2) => [
  ...Array.from({ length: n }, (_, i) => ({ a: person(X, "hauler", LEAD.name, { rope: i === n - 1 ? "tow" : "rope" }), gap: 26 })),
  { a: galley(X, "galley", "galley", "galleySnow"), gap: 84, half: 62 },
];
// The squad with the galley: two ahead on the rope, the rest behind.
function marchers(X, n) {
  const back = SQUAD.slice(0, n).map((k, i) => ({ a: person(X, k, "squad"), gap: i ? 22 : 76 }));
  return [...haulers(X), ...back];
}
const ringCards = (cards) => { const row = rowOf(cards.pass, cards.fire); return row.length ? row : [cards.fire]; };
// The ship s's place and the ring's on its card and, beside a small card, on
// its row: { cx, top (the ship sprite's top), lo, hi, plan }, or null (no box).
function place(X, s, cards) {
  const box = s && firstBox(s);
  if (!box) return null;
  const cx = Math.round(box.x + box.w / 2), all = ringCards(cards), at = span(all), lo = at.lo + 12, hi = at.hi - 12;
  const spots = ringSpots(cx, X.S.burn.w / 2 - 4, X.P.gap, lo, hi, innerWidth < 600 ? 4 : 5, 24, (x) => all.some((c) => x >= c.l + 10 && x <= c.r - 10));
  return { cx, top: box.y + box.h - X.S.burn.h, lo, hi, plan: ringPlan(spots) };
}
// The ship has no place after all: the evening goes on to the halls.
function skip(X, cards, d) {
  diaryMark(X.D, "lit");
  diaryMark(X.D, "blazes", BLAZES);
  tidy(X.W, "procession");
  return SCENES.halls(X, { ...cards, fire: null }, d);
}
const SCENES = {
  // the small hours: the painted board stands; one early walker reads it.
  // With no card for the board he only goes by.
  async board(X, cards, d) {
    const st = streetOf(X.run, X.K, cards, X.S.board.w, X.S.board.h, 0), b = st && laidBoard(X, st.c, 0.6), box = b && firstBox(b);
    const by = (e) => box.x + box.w / 2 - e * 40, on = (e) => by(e) >= st.lo + 18 && by(e) <= st.hi - 18;
    if (box && !on(d) && on(-d)) d = -d;
    return cast(X, onStreet(cards, st), d, async (C, L, more, fixed) => {
      const a = person(X, "walker", "walker", { onlooker: true });
      if (fixed) a.speed = Math.max(a.speed, Math.abs(L.x1 - L.x0) / 18);
      await routeStepIn({ C }, a, L.x0, d, 600, L.y, 0);
      if (box) {
        if (!(await C.walk(a, fixed ? null : L, by(d)))) return false;
        C.pose(a, 6, d);
        if (!(await C.wait(3600))) return false;
        C.pose(a, 7, d);
        if (!(await C.wait(1200))) return false;
        C.pose(a, 6, d);
        if (!(await C.wait(1400))) return false;
      }
      if (!(await C.walk(a, fixed ? null : L, L.x1))) return false;
      return vanish(C, a);
    });
  },
  // dawn: the squad sets out with the galley, the chief at the helm
  async march(X, cards, d) {
    return cast(X, cards, d, async (C, L, more, fixed) => {
      const w = Math.abs(L.x1 - L.x0);
      return Promise.all([
        column(X, C, L, marchers(X, w >= 400 ? 4 : 2), d, fixed),
        watch(X, C, more[0], 9000),
      ]);
    });
  },
  // morning: they march to the painted board, look up at it and cheer it.
  // With no card for the board they march on by.
  async bill(X, cards) {
    const st = streetOf(X.run, X.K, cards, X.S.board.w, X.S.board.h, 240), mid = st && (st.lo + st.hi) / 2;
    // towards the far end of the street, and on a short one it stays there
    const b = st && laidBoard(X, st.c, (st.c.l + st.c.r) / 2 >= mid ? 0.97 : 0.03, st.hi - st.lo >= 330), box = b && firstBox(b);
    if (!box) return SCENES.march(X, cards, 1);
    // they come from the end that is farther from it, every time
    const d = box.x + box.w / 2 >= mid ? 1 : -1;
    return cast(X, onStreet(cards, st), d, async (C, L, more, fixed) => {
      const edge = box.x + (d > 0 ? 0 : box.w);
      const boat = galley(X, "galley", "galley", "galleySnow");
      // the galley halts well short of the board, the chief at its helm; the
      // squad steps on ahead of it to the board
      const narrow = Math.abs(L.x1 - L.x0) < 460, step = narrow ? 20 : 24;
      const inner = (d > 0 ? Math.max(0, L.x0) : Math.min(innerWidth, L.x0)) + d * 58, want = edge - d * (narrow ? 120 : 150);
      const boatX = d > 0 ? Math.max(inner, want) : Math.min(inner, want);
      const room = d * (boatX - inner) > 40;
      if (room) await routeStepIn({ C }, boat, inner, d, 600, L.y, 0);
      const kinds = ["squad", "squadShield", "squad"].slice(0, narrow ? 2 : 3);
      // no room between the galley's prow and the board: the squad stands
      // beyond the board and looks back at it
      const far = box.x + (d > 0 ? box.w : 0), past = d * (L.x1 - far);
      const behind = d * (edge - boatX) - 62 < kinds.length * step + 8 && past >= kinds.length * step + 4, face = behind ? -d : d;
      const squad = kinds.map((k) => person(X, k, "squad", { face }));
      const walkTo = async (a, x, lag) => {
        if (!(await C.wait(lag))) return false;
        await routeStepIn({ C }, a, L.x0 + d * 14, d, 400, L.y, 0);
        if (!(await C.walk(a, fixed ? null : L, x))) return false;
        C.pose(a, 6, face);
        return true;
      };
      const came = await Promise.all([
        room ? C.walk(boat, fixed ? null : L, boatX) : routeStepIn({ C }, boat, boatX, d, 500, L.y, 0),
        ...squad.map((a, i) => walkTo(a, behind ? far + d * (16 + (squad.length - 1 - i) * step) : edge - d * (14 + i * step), i * 500)),
      ]);
      if (!came.every(Boolean)) return false;
      C.pose(boat, 0, d);
      const praise = async () => {
        for (let i = 0; i < 7; i++) {
          squad.forEach((a, j) => C.pose(a, (i + j) % 3 === 1 ? 7 : 6, face));
          if (!(await C.wait(650))) return false;
        }
        return true;
      };
      const ok = await Promise.all([praise(), watch(X, C, more[0], 5000)]);
      if (!ok.every(Boolean)) return false;
      squad.forEach((a) => C.pose(a, 6, -face));
      if (!(await C.wait(500))) return false;
      return (await Promise.all([...squad, boat].map((a) => vanish(C, a, 900)))).every(Boolean);
    });
  },
  // afternoon: the chief and some of the squad visit; children come out to them
  async visits(X, cards, d) {
    const st = streetOf(X.run, X.K, cards, X.S.hall.w, X.S.hall.h, 240), mid = st && (st.lo + st.hi) / 2, c = st && (st.c.l + st.c.r) / 2;
    // on a small card the house stands towards the middle of the row
    const h = st && laidHall(X, st.c, false, { at: Math.abs(c - mid) < 8 ? 0.5 : c > mid ? 0.1 : 0.9, slide: true }), box = h && firstBox(h);
    // too near an end for the squad to stand there: they come from the other
    const x = box && box.x + box.w / 2, side = (e) => (e > 0 ? x - st.lo : st.hi - x);
    if (box && side(d) < 116) d = side(1) > side(-1) ? 1 : -1;
    return cast(X, onStreet(cards, st), d, async (C, L, more, fixed) => {
      const door = box ? x : (L.x0 + L.x1) / 2, lo = Math.min(L.x0, L.x1) + 8, hi = Math.max(L.x0, L.x1) - 8;
      // the places beside the house, moved in from the card's end together
      const spots = (e, n, step) => { const over = Math.max(0, door + e * (52 + (n - 1) * step) - hi, lo - (door + e * (52 + (n - 1) * step))); return Array.from({ length: n }, (_, i) => door + e * (52 + i * step - over)); };
      const squadAt = spots(-d, 3, 24), kidsAt = spots(d, 2, 22);
      const squad = [person(X, "chief", "jarl", { face: d }), person(X, "squadShield", "squad", { face: d }), person(X, "squad", "squad", { face: d })];
      const kids = [person(X, "kid1", "child", { onlooker: true }), person(X, "kid2", "child", { onlooker: true })];
      const came = await Promise.all([
        ...squad.map(async (a, i) => {
          if (!(await C.wait(i * 500))) return false;
          await routeStepIn({ C }, a, L.x0, d, 400, L.y, 0);
          if (!(await C.walk(a, fixed ? null : L, squadAt[i]))) return false;
          C.pose(a, 6, d);
          return true;
        }),
        ...kids.map(async (a, i) => {
          if (!(await C.wait(1500 + i * 400))) return false;
          return routeStepIn({ C }, a, kidsAt[i], -d, 800, L.y, 6);
        }),
      ]);
      if (!came.every(Boolean)) return false;
      for (let i = 0; i < 5; i++) {
        kids.forEach((a, j) => C.pose(a, (i + j) % 2 ? 7 : 6, -d));
        squad.forEach((a, j) => C.pose(a, j === 0 && i % 2 ? 7 : 6, d));
        if (!(await C.wait(900))) return false;
      }
      return (await Promise.all([...squad, ...kids].map((a) => vanish(C, a, 800)))).every(Boolean);
    });
  },
  // dusk: children with torches behind a small galley of their own
  async junior(X, cards, d) {
    return cast(X, cards, d, async (C, L, more, fixed) => {
      const M = [{ a: person(X, "grown", "grown", { onlooker: true, rope: "tow" }) }, { a: galley(X, "peerie", "peerie", "peerieSnow"), gap: 62, half: 34 }];
      const n = Math.abs(L.x1 - L.x0) >= 400 ? 6 : 5;
      for (let i = 0; i < n; i++) M.push({ a: person(X, i % 2 ? "jun2" : "jun1", "junior"), gap: i ? 24 : 46 });
      return Promise.all([column(X, C, L, M, d, fixed), watch(X, C, more[0], 9000, ["walker", "local"])]);
    });
  },
  // the evening: a river of torches follows the galley, and flows on along
  // the other streets
  async procession(X, cards, d) {
    return cast(X, cards, d, async (C, L, more, fixed) => {
      const wide = Math.abs(L.x1 - L.x0) >= 360, small = innerWidth < 600, M = haulers(X, wide ? 3 : 2);
      // the procession counts as seen once a torch is there behind the galley
      const seen = () => diaryMark(X.D, "marched");
      for (let i = 0, n = wide ? 11 : 9; i < n; i++) M.push({ a: person(X, `g${1 + (i % 5)}`, "guizer"), gap: i ? 24 : 78, seen: i ? null : seen });
      const rivers = more.slice(0, small ? 1 : 2).map((leg, k) => {
        const R = [];
        for (let i = 0; i < (small ? 6 : 7); i++) R.push({ a: person(X, `g${1 + ((i + 2 + k) % 5)}`, "guizer"), gap: 24 });
        return C.wait(1200 + k * 900).then((ok) => ok && column(X, C, leg, R, d, fixed));
      });
      return Promise.all([column(X, C, L, M, d, fixed), ...rivers]);
    });
  },
  // the chief steps off, the torch-bearers ring the ship, sing, and throw
  // their torches into it; it catches and burns
  async ring(X, cards, d) {
    const s = laidShip(X, cards.fire), at = place(X, s, cards);
    if (!at) return skip(X, cards, d);
    return cast(X, { ...cards, main: cards.fire, walk: true }, d, async (C, L) => {
      const { cx, plan, lo, hi, top } = at, sp = X.S.burn;
      // the chief at the stern behind the gunwale: a hull drawn again over him
      const chief = person(X, "chief", "jarl");
      const hull = C.actor(sp, "hull", { n: 1, dress: (el) => { if (X.P.snow || X.P.frost) X.run.wear(el, X.S.burnSnow, null, null, "snow"); } });
      hull.el.style.opacity = "0";
      await Promise.all([routeStepIn({ C }, chief, cx - 24, 1, 800, top + 80, 6), routeStepIn({ C }, hull, cx, 1, 800, top + sp.h - 2, 0)]);
      if (!(await C.wait(1200))) return false;
      // a short hop down past the stern (behind the hull and past the prow,
      // when there is room on that side only), then to his place
      const to = plan.chief, side = to ? to.side : -1, half = sp.w / 2;
      C.pose(chief, 6, side);
      if (!(await C.wait(400))) return false;
      if (!(await C.jump(chief, cx + side * (half + (to ? 26 : 8)), L.y, side < 0 ? 26 : 34, 4, side < 0 ? 800 : 1300))) return false;
      hull.el.style.opacity = "0";
      if (!(await (to ? C.walk(chief, L, to.x, 40) : vanish(C, chief, 400)))) return false;
      if (to) C.pose(chief, 6, -side);
      if (!(await C.wait(400))) return false;
      const M = plan.guizers.map((p) => ({ ...p, a: person(X, p.who, "guizer", { speed: 70, face: -p.side }) }));
      const came = await Promise.all(M.map(async (m, i) => {
        if (!(await C.wait(i * 250))) return false;
        await routeStepIn({ C }, m.a, m.side < 0 ? lo : hi, -m.side, 400, L.y, 0);
        if (!(await C.walk(m.a, L, m.x))) return false;
        C.pose(m.a, 6, -m.side);
        return true;
      }));
      if (!came.every(Boolean)) return false;
      for (let i = 0; M.length && i < 4; i++) {
        uhNote(X, ...headOf(M[(i * 3) % M.length].a));
        if (to) uhNote(X, ...headOf(chief));
        if (!(await C.wait(700))) return false;
      }
      // into the ship: each torch goes out of sight behind the gunwale; with
      // nobody beside the ship they come from out of the picture
      const into = top + (OY + 1 + 17) * 2, thrown = [];
      const throwIn = async (side, from, i, ms) => {
        const key = `t${i}`, flight = C.toss(X.S.toss, 0, from, { x: cx + side * (6 + (i % 4) * 7), y: into }, 44, ms, { mid: true, spin: -side * 140, attrs: `data-uh="${key}"` });
        const el = X.run.stage.querySelector(`[data-uh="${key}"]`);
        if (el) X.run.fx(el, [{ opacity: 1 }, { opacity: 1, offset: 0.86 }, { opacity: 0 }], { duration: ms, fill: "forwards" });
        if (!(await flight)) return false;
        if (!thrown.length) { diaryMark(X.D, "lit"); shipTo(X, s, "catch", 2600); }
        return thrown.push(key) > 0;
      };
      const throws = await Promise.all(M.length ? M.map(async (m, i) => {
        if (!(await C.wait(i * 420))) return false;
        // the torch leaves the raised hand
        C.pose(m.a, 7, -m.side);
        m.a.el.querySelector(".uh-torchglow")?.remove();
        const ok = await throwIn(m.side, { x: m.a.x - m.side * 12, y: m.a.y - 40 }, i, 1100);
        if (ok) C.pose(m.a, 8, -m.side);
        return ok;
      }) : [-1, 1, -1].map(async (side, i) => (await C.wait(i * 700)) && throwIn(side, { x: side < 0 ? -20 : innerWidth + 20, y: L.y - 40 }, i, 1400)));
      if (!throws.every(Boolean)) return false;
      await shipTo(X, s, "flames", 4000);
      if (!(await C.wait(4500))) return false;
      return (await Promise.all([...(to ? [chief] : []), ...M.map((m) => m.a)].map((a) => vanish(C, a, 900)))).every(Boolean);
    });
  },
  // the ship burns; the ring stands clear of it, each in the same place, and sings
  async burning(X, cards, d) {
    const s = laidShip(X, cards.fire), at = place(X, s, cards);
    if (!at) return skip(X, cards, d);
    return cast(X, { ...cards, main: cards.fire, walk: true }, d, async (C, L) => {
      const { plan } = at, M = plan.guizers.map((p) => ({ ...p, a: person(X, p.who, "guizer", { noTorch: true, face: -p.side }) }));
      if (plan.chief) M.push({ ...plan.chief, a: person(X, "chief", "jarl") });
      await Promise.all(M.map((m) => routeStepIn({ C }, m.a, m.x, -m.side, 900, L.y, 8)));
      diaryMark(X.D, "blazes", (X.D.st.blazes || 0) + 1);
      const song = async () => {
        for (let i = 0; i < 12; i++) {
          const m = M[(i * 5) % (M.length || 1)];
          if (m) { C.pose(m.a, 7, -m.side); uhNote(X, ...headOf(m.a)); }
          if (!(await C.wait(750))) return false;
          if (m) C.pose(m.a, 8, -m.side);
        }
        return true;
      };
      // onlookers on another street, never right under the ship and never
      // among the ring or with their heads at its feet
      const ship = shipEdges(s), ring = ringCards(cards), R = span(ring), away = [...cards.others, ...cards.pass].find((c) => {
        const m = (c.l + c.r) / 2;
        const among = m > R.lo - 60 && m < R.hi + 60 && ring.some((n) => Math.abs(n.top - c.top) < 60);
        return !ring.some((n) => n.el === c.el) && !among && clearOf(ship, { l: m - 40, r: m + 40, t: c.top - 80, b: c.top });
      });
      const ok = await Promise.all([song(), watch(X, C, away && legOf(away, d), 9000)]);
      if (!ok.every(Boolean)) return false;
      return (await Promise.all(M.map((m) => vanish(C, m.a, 900)))).every(Boolean);
    });
  },
  // later: the embers, and well away from them a hall with lit windows, two
  // walkers on their way there
  async halls(X, cards, d) {
    const { S } = X, s = laidShip(X, cards.fire), ship = shipEdges(s, 56);
    const free = cards.pass.filter((c) => !cards.fire || c.el !== cards.fire.el);
    // the hall already up, else the first card with a clear place for one,
    // cards wholly clear of the ship first
    const spots = blankFirst(free, { w: S.hall.w, up: S.hall.h }).filter((c) => c.room >= S.hall.h).map((c) => ({ c, p: hallPlace(c, ship, S.hall.w, S.hall.h) })).filter((o) => o.p);
    const o = spots.find((q) => X.W.hall && X.W.hall.on === q.c.el) || spots.find((q) => q.p.slide) || spots[0];
    const h = o ? laidHall(X, o.c, true, o.p) : null, box = h && firstBox(h);
    if (!h) tidy(X.W, "ring");
    // the walkers' street: the hall's, else one clear of the ship, else the
    // bottom of the screen; never past the embers
    const past = (c) => !clearOf(ship, { l: c.l, r: c.r, t: c.top - 80, b: c.top });
    const street = box ? o.c : free.find((c) => !past(c)) || null;
    const near = box && past(street);
    // on a small card they come along the cards beside it, when those are clear
    // of the ship too
    const row = street && rowOf(cards.pass, street), way = street && span(row.length && !row.some(past) ? row : [street]);
    // from the end away from the ship; elsewhere from either, the one with
    // more room beside the hall
    const room = (e) => besideHall(box, e > 0 ? way.lo + 18 : way.hi - 18, e).length;
    const dir = near ? (box.x + box.w / 2 > (ship.l + ship.r) / 2 ? -1 : 1) : box && room(-d) > room(d) ? -d : d;
    return cast(X, onStreet(cards, street && { c: street, ...way, walk: true }, []), dir, async (C, L, more, fixed) => {
      diaryMark(X.D, "halls", (X.D.st.halls || 0) + 1);
      // they stop beside the hall, so that its door and windows stay in
      // sight; with no room there one goes in at the door
      const from = L.x0 + dir * 10, beside = box ? besideHall(box, from, dir) : [0, 24].map((back) => L.x0 + dir * (Math.min(300, Math.abs(L.x1 - L.x0) - 10) - back));
      const at = beside.length ? beside : [box.x + box.w / 2];
      const M = at.map((x, i) => ({ x, a: person(X, i ? "local" : "walker", "walker", { onlooker: true }) }));
      return (await Promise.all(M.map(async ({ a, x }, i) => {
        if (!(await C.wait(i * (near ? 1600 : 900)))) return false;
        await routeStepIn({ C }, a, from, dir, 600, L.y, 0);
        if (!(await C.walk(a, fixed ? null : L, x))) return false;
        C.pose(a, 6, dir);
        if (!(await C.wait(beside.length ? 2600 : 200))) return false;
        return vanish(C, a, 900);
      }))).every(Boolean);
    });
  },
};

// ---- one sequence
async function play(run, ctx) {
  const U = run.uh || (run.uh = { seq: 0 });
  const side = U.seq++ % 2 ? -1 : 1;
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "uhDate", {}), S = sprites(), eve = sceneOf(ctx).length > 1;
  // the evening told to its end begins again, maybe on another street
  if (toldAll(D.st)) { D.st = {}; D.el = D.fire = null; }
  const K = eve ? D : U, cards = cardsOf(run, K), P = stageOf(ctx, D.st, !!cards.fire);
  const look = LOOKS.of(ctx);
  const X = { run, ctx, P, D, K, S, W: U, speed: 36 * (look.hurry ? LOOKS.HURRY : 1) };
  tidy(U, P.scene);
  // the columns keep one way through the town (the morning finds its own)
  await SCENES[P.scene](X, cards, P.scene === "procession" || P.scene === "junior" || P.scene === "march" ? 1 : side);
  await run.sleep(1000);
}

defineSeason({
  id: "up-helly-aa-gb",
  name: "Up Helly Aa",
  since: "0.3.4",
  cultures: ["uk"],
  region: ["Scotland"],
  date: DATE.nthWeekday(1, 2, -1),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the Jarl Squad", select: '[data-sf-actor="squad"]' },
    decor: { name: "the painted board", id: "bill-board", min: 1 },
  },
  internals: { UH_PAL, ART, FOLK, TORCHED, figure, sheet, GALLEY, PEERIE, BURN, BURN_FRAMES, BOARD, HALL, sceneOf, stageOf, sheetOf, ringSpots, ringPlan, clearOf, hallPlace, besideHall, streetOf, columnDelays, BLAZES, HALLS },
});
} // end of the show's own code
}

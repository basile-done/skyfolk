// Skyfolk 0.3.5, show file "geissbock-de": built from src/seasons/geissbock-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "geissbock-de";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, blank, cardLeg, castPass, defineSeason, diaryMark, diaryOf, dots, edgeLeg, fadeIn, fadeOut, frameHtml, glowOver, grid, inkCost, lazyArt, line, mirror, nod, out, pen, px, route, setFrame, shown, smallHours, stamp, steadyGlowHtml, upperCards, westernEaster } = K;
{ // the show's own code
// geissbock-de: Geißbockversteigerung, the Tuesday after Whitsun (a couple walks a tribute goat over the cards; it is handed over at the wood's edge and sold by the bell from a double stairway)
//
// Since 1534 Lambrecht owes Deidesheim one billy goat a year. The newest
// married couple brings it; a forest warden and a town soldier in plain
// old-fashioned coats (nothing more is claimed, their hands are empty) receive
// it; at dusk it stands on the town hall's stairway until the bell's last
// stroke. The goat is never pulled, pushed or lifted: the rope is slack. The
// inspection is not shown. The walk by day, the wait, the supper and the
// goat's manners are the show's own. No umbrellas: rain coats with hoods.

// ---- art
const GB_PAL = {
  ...PAL,
  G: "#dcdcd4", H: "#b9b9b0", h: "#9c8a62", W: "#f1efe8", R: "#a7773f",
  S: "#b8b2a4", T: "#989283", U: "#d0cbbd", V: "#77725f", P: "#cbb999", Q: "#a1453a", D: "#63401f", F: "#3a2412",
  J: "#4a4c59", M: "#41543f", N: "#2f4264", C: "#8a5a3c", B: "#7a3f4c", E: "#5c6b52", L: "#3b3a44", K: "#c9b27a",
  Z: "#d9a62e", I: "#3f6f8f", q: "#c29658", Y: "#f0b24c", z: "#2f6b3a", x: "#4f9a4a", t: "#e8c65a", 1: "#c94a3c", O: "#8f6330",
};

// -- people: facing right, 20 × 24; feet on row 22 (row 23 the shoes' toe)
const PW = 20, PH = 24;
const STRIDE = [[-2, 2], [0, 0], [-1, 1], [0, 0]];
const HAND = {
  down: [9, 16], rope: [13, 15], give: [16, 13], shake: [16, 12], up: [15, 2], high: [15, 0], wave: [14, 3], back: [3, 15], fwd: [15, 15],
  lamp: [4, 14], rest: [5, 13], stoop: [15, 18], pick: [15, 19], out: [17, 12], hat: [11, 2], point: [18, 14], scratch: [18, 10], scratch2: [17, 10], ham: [3, 9], strike: [4, 11], raise: [15, 3], lean: [13, 14],
};
// o: coat (the upper body), legs, hair, skirt, hood (a rain coat with its hood up), tied (the jacket round the waist),
//    shirt, long (a long coat), hat (a broad hat), wind. pose: f, b (hands), step, bend, sit, look (the head turned).
function person(o, p = {}) {
  const g = grid(PW, PH), [P, H, V] = pen(g);
  const coat = o.hood ? o.hood : o.tied ? "W" : o.coat;
  const bend = p.bend || 0, drop = p.sit ? 5 : 0;
  const bx = bend ? 2 : 0, by = drop + (bend ? 1 : 0);
  const legTop = 16 + drop;
  if (p.sit) {
    H(8, 14, 20, o.skirt || o.legs); H(8, 14, 21, o.skirt || o.legs);
    V(13, 20, 22, o.legs); V(14, 20, 22, o.legs); H(13, 16, 23, "k");
  } else {
    const [a, b] = STRIDE[p.step] || [0, 0];
    for (let y = legTop; y <= 22; y++) {
      const k = (y - legTop) / (22 - legTop), xa = Math.round(7 + a * k), xb = Math.round(10 + b * k);
      H(xa, xa + 1, y, o.legs); H(xb, xb + 1, y, o.legs);
      if (y === 22) { H(xa, xa + 2, y + 1, "k"); H(xb, xb + 2, y + 1, "k"); H(xa, xa + 1, y, "k"); H(xb, xb + 1, y, "k"); }
    }
  }
  // the back arm, behind the body
  const arm = (hand, sleeve) => {
    const [x, y] = HAND[hand], sx = 9 + bx, sy = 10 + by;
    line(g, sx, sy, x, Math.min(23, y + (p.sit ? 4 : 0)), sleeve);
    line(g, sx, sy + 1, x, Math.min(23, y + 1 + (p.sit ? 4 : 0)), sleeve);
    const yy = y + (p.sit ? 4 : 0);
    H(x, x + 1, yy, "s"); H(x, x + 1, yy + 1, "s");
  };
  arm(p.b || "down", p.b === "shake" ? coat : o.tied ? "W" : o.hood || o.coat === "B" ? coat : "L");
  // the body
  for (let y = 9; y <= 15; y++) {
    const dx = y <= 11 ? bx : Math.round(bx / 2);
    H(6 + dx, 12 + dx, y + (y <= 11 ? by : drop), coat);
  }
  if (o.skirt) for (let y = 16; y <= 19; y++) H(6 - (y > 17 ? 1 : 0) - (o.wind ? y - 15 : 0), 12 + (y > 17 ? 1 : 0), y + drop, p.sit && y > 16 ? "." : o.skirt);
  if (o.long || o.hood) for (let y = 16; y <= (o.long ? 20 : 17); y++) H(6 - (y > 18 ? 1 : 0), 12 + (y > 18 ? 1 : 0), y + drop, coat);
  const tie = o.tieCol || o.coat;
  if (o.tied) { H(5, 13, 14 + drop, tie); H(5, 13, 15 + drop, tie); }
  // the head
  const hx = bx * 2 + (p.look ? 0 : 0), hy = drop + (bend ? 4 : 0) + (p.nod ? 1 : 0) + (p.bow ? 3 : 0);
  for (let y = 4; y <= 8; y++) H(7 + hx, 11 + hx, y + hy, "s");
  if (p.look) { H(9 + hx, 11 + hx, 3 + hy, o.hair); V(10 + hx, 4 + hy, 7 + hy, o.hair); V(11 + hx, 4 + hy, 7 + hy, o.hair); P(7 + hx, 5 + hy, "k"); }
  else { H(7 + hx, 10 + hx, 3 + hy, o.hair); V(7 + hx, 4 + hy, 6 + hy, o.hair); V(6 + hx, 4 + hy, 5 + hy, o.hair); P(10 + hx, 5 + hy, "k"); }
  if (o.woman && !o.hood) { V(6 + hx, 4 + hy, 10 + hy, o.hair); V(7 + hx, 7 + hy, 9 + hy, o.hair); }
  if (o.hood) { H(7 + hx, 11 + hx, 2 + hy, o.hood); H(6 + hx, 12 + hx, 3 + hy, o.hood); V(6 + hx, 4 + hy, 9 + hy, o.hood); V(7 + hx, 4 + hy, 8 + hy, o.hood); }
  if (o.hat) { H(8 + hx, 11 + hx, 1 + hy, o.hat); H(8 + hx, 11 + hx, 2 + hy, o.hat); H(4 + hx, 15 + hx, 3 + hy, o.hat); }
  // the front arm
  arm(p.f || "down", o.tied ? "W" : o.hood ? coat : o.coat);
  // the knot and the two sleeves hanging from it, before the arm
  if (o.tied) { for (let y = 13; y <= 16; y++) H(11, 13, y + drop, tie); if (!p.sit) { V(11, 17, 20, tie); V(13, 17, 19, tie); P(12, 14, "k"); } }
  return g;
}
const lanternOn = (g, [x, y]) => { const [, H] = pen(g); H(x, x + 1, y + 2, "D"); H(x - 1, x + 2, y + 3, "D"); for (let r = 4; r <= 6; r++) { H(x - 1, x + 2, y + r, "Y"); px(g, x - 1, y + r, "D"); px(g, x + 2, y + r, "D"); } H(x - 1, x + 2, y + 7, "D"); };
const hammerOn = (g, x, y) => { const [, H, V] = pen(g); V(x, y - 3, y, "q"); H(x - 1, x + 2, y - 4, "q"); H(x - 1, x + 2, y - 3, "q"); };
// the hammer brought down: its head stands on the railing's top edge (drawn over the railing, with the pointing arm)
const RAIL_TOP = 14; // the lowest row of an auctioneer's frame above the railing
const hammerDown = (g) => { const [x, y] = HAND.strike, [, H, V] = pen(g); H(x - 2, x - 1, y, "q"); V(x - 4, y - 2, RAIL_TOP, "q"); V(x - 3, y - 2, RAIL_TOP, "q"); };

const MAN = { coat: "J", legs: "L", hair: "a", tieCol: "C" };
const WOMAN = { coat: "B", legs: "s", hair: "b", skirt: "I", woman: true };
// frames. Man: 0-3 walk, 4 stand, 5 handshake (the free hand), 6 rope's end held out, 7 wave, 8 sit, 9 looking back, 10 stoops for the rope
const MAN_POSES = [...[0, 1, 2, 3].map((step) => ({ step, f: "rope" })), { f: "rope" }, { f: "rope", b: "shake" }, { f: "give" }, { f: "wave" }, { f: "rope", sit: 1 }, { f: "rope", look: 1 }, { f: "stoop", bend: 1 }];
const manSheet = (o) => MAN_POSES.map((p) => out(person({ ...MAN, ...o }, o.hand ? { ...p, f: p.f === "rope" && !o.rope ? "down" : p.f, b: p.b || "back" } : o.free && p.f === "rope" ? { ...p, f: "down" } : p)));
// Woman: 0-3 walk, 4 stand, 5 picks, 6 holds the tuft out, 7 waves, 8 sits, 9 looks back
const WOMAN_POSES = [...[0, 1, 2, 3].map((step) => ({ step })), {}, { f: "pick", bend: 1 }, { f: "out" }, { f: "wave" }, { sit: 1 }, { look: 1 }];
const womanSheet = (o) => WOMAN_POSES.map((p) => {
  const lamp = o.lantern, q = { ...p, f: p.f || (o.hand ? "fwd" : "down"), b: lamp ? "lamp" : p.b || "down" };
  const g = person({ ...WOMAN, ...o }, q);
  if (lamp) lanternOn(g, [HAND.lamp[0], HAND.lamp[1] + (p.sit ? 1 : p.bend ? 0 : 0)]);
  return out(g);
});
// Townspeople (crowd, buyer, neighbour): 0-3 walk, 4 stand, 5 hand up, 6 higher, 7 handshake, 8 holds the rope, 9 and 11 scratch, 10 takes the rope's end
const TOWN_POSES = [...[0, 1, 2, 3].map((step) => ({ step })), {}, { f: "up" }, { f: "high" }, { f: "rope", b: "shake" }, { f: "rope" }, { f: "scratch" }, { f: "give" }, { f: "scratch2" }];
const TOWN = [
  { coat: "E", legs: "L", hair: "k" }, { coat: "C", legs: "J", hair: "a", woman: true, skirt: "L" },
  { coat: "I", legs: "L", hair: "Y" }, { coat: "Q", legs: "J", hair: "b" },
];
const townSheet = (o) => TOWN_POSES.map((p) => out(person(o, p)));
// Warden and soldier: 0-3 walk, 4 stand, 5 handshake, 6 bends, 7 nods, 8 holds the hat, 9 bows to the goat's nose
const OFFICER_POSES = [...[0, 1, 2, 3].map((step) => ({ step })), {}, { f: "shake" }, { bend: 1 }, { bend: 1, nod: 1 }, { f: "hat" }, { bend: 1, bow: 1 }];
const officer = (coat) => OFFICER_POSES.map((p) => out(person({ coat, legs: "F", hair: "a", hat: "F", long: true }, p)));
// Auctioneer: 0 leans on the railing, 1 stands, 2 other hand raised, 3 hammer raised, 4 the strike (hammer and pointing arm over the railing)
const AUC_POSES = [{ f: "lean", b: "lean" }, { f: "rest" }, { f: "rest", b: "raise" }, { f: "ham" }, { f: "strike" }];
const auctioneer = (hammer) => AUC_POSES.map((p, i) => {
  const g = person({ coat: "N", legs: "L", hair: "a" }, p);
  if (hammer && i && i !== 4) hammerOn(g, ...HAND[p.f]);
  return out(g);
});

const pointArm = () => {
  const g = grid(PW, PH), [, H] = pen(g);
  line(g, 9, 10, 18, 16, "N"); line(g, 9, 11, 18, 17, "N");
  H(18, 19, 16, "s"); H(18, 19, 17, "s");
  hammerDown(g);
  return out(g);
};

// -- the goat, facing right, 26 × 22; feet on row 21
const GW = 26, GH = 22;
// frames: 0-3 walk, 4 stand, 5 head to the ground, 6 head level (sniffs, takes from a hand), 7 chews, 8 yawns,
// 9 looks down, 10 lies, 11 lies chewing, 12 head turned back, 13 lifts a foreleg (tests a step)
const HEADS = { up: [18, 5], down: [19, 15], level: [19, 9], low: [19, 8], lie: [18, 9], back: [9, 4] };
const GOAT_POSES = [...[0, 1, 2, 3].map((step) => ({ step, head: "up" })), { head: "up" }, { head: "down" }, { head: "level" }, { head: "up", chew: 1 }, { head: "up", yawn: 1 }, { head: "low" }, { head: "lie", lie: 1 }, { head: "lie", lie: 1, chew: 1 }, { head: "back", back: 1 }, { head: "up", lift: 1 }];
const HEAD_OF = GOAT_POSES.map((p) => HEADS[p.head]);
function goat(p, wind) {
  const g = grid(GW, GH), [P, H, V] = pen(g), y0 = p.lie ? 5 : 0;
  // legs
  if (!p.lie) {
    const [a, b] = STRIDE[p.step] || [0, 0];
    [[5, a], [8, b], [13, a], [16, b]].forEach(([x, d], i) => {
      if (p.lift && i === 3) { line(g, 16, 15, 20, 17, "H"); P(20, 18, "k"); return; }
      for (let y = 15; y <= 21; y++) { const k = (y - 15) / 6, xx = Math.round(x + d * k); H(xx, xx + 1, y, y === 21 ? "k" : i % 2 ? "H" : "G"); }
    });
  } else { H(5, 20, 20, "H"); H(6, 19, 21, "H"); H(19, 21, 21, "k"); }
  // body and tail
  for (let y = 9; y <= 16; y++) H(y === 9 || y === 16 ? 5 : 4, y === 9 || y === 16 ? 16 : 17, y + y0, y > 14 ? "H" : "G");
  V(3, 8 + y0, 10 + y0, "W"); P(2, 7 + y0, "W");
  // neck, head
  const [hx, hy] = HEADS[p.head];
  if (p.back) { for (let i = 0; i < 4; i++) line(g, 14 + i, 10, 11 + i, 7, "G"); }
  else for (let i = 0; i < 4; i++) line(g, 13 + i, 10 + y0, hx + i - 1, Math.min(20, hy + 3), "G");
  const f = p.back ? -1 : 1, x = (d) => (f > 0 ? hx + d : hx + 5 - d);
  const span = (a, b, y, ch) => H(Math.min(x(a), x(b)), Math.max(x(a), x(b)), y, ch);
  span(0, 4, hy, "G"); span(0, 6, hy + 1, "G"); span(0, 6, hy + 2, "G"); span(1, 5, hy + 3, "G");
  P(x(3), hy + 1, "k"); P(x(6), hy + 2, "H");
  if (p.yawn) { span(3, 6, hy + 3, "k"); span(3, 6, hy + 4, "Q"); span(2, 5, hy + 5, "G"); }
  if (p.chew) span(4, 6, hy + 4, "H");
  // the horns, curving back from the brow
  const horn = (pts) => pts.forEach(([dx, dy]) => P(x(dx), Math.max(0, hy + dy), "h"));
  horn([[2, -1], [2, -2], [1, -3], [0, -4], [-1, -4], [-2, -4], [-3, -3], [1, -1], [1, -2], [0, -3], [-1, -3], [-2, -3], [-3, -2]]);
  V(x(0), hy + 3, hy + 4, "H");
  // the beard
  if (hy < 14) for (let i = 0; i < 4; i++) P(x(4 - (wind ? i : 0)), hy + 4 + i + (p.yawn ? 2 : 0), "W");
  // the plain rope collar
  if (p.back) line(g, 12, 9, 16, 10, "R");
  else line(g, 15, p.head === "down" ? 14 : 9 + y0, 17, p.head === "down" ? 12 : 12 + y0, "R");
  return g;
}
const goatSheet = (wind) => GOAT_POSES.map((p) => out(goat(p, wind)));
const COLLAR = GOAT_POSES.map((p) => (p.back ? [14, 10] : p.lie ? [16, 15] : p.head === "down" ? [16, 13] : [16, 11]));
// the flower at its mouth, the rope lying on its back, snow on top of anything
const onFrames = (w, h, frames, draw) => frames.map((_, i) => { const g = grid(w + 2, h + 2); draw(g, i); return out(g); });
const flowerSheet = onFrames(GW, GH, GOAT_POSES, (g, i) => { const [hx, hy] = HEAD_OF[i], [P, H] = pen(g); H(hx + 6, hx + 8, hy + 3, "r"); H(hx + 6, hx + 8, hy + 4, "r"); P(hx + 7, hy + 3, "y"); line(g, hx + 5, hy + 4, hx + 7, hy + 6, "z"); });
const backRope = GOAT_POSES.map((q) => {
  const g = grid(GW + 2, GH + 2), y0 = (q.lie ? 5 : 0) + 1;
  // the slack line from the collar, along the top of its back (seen over the railing), its end hanging down behind
  const path = [[16, 11], [14, 8], [12, 7], [10, 8], [8, 8], [6, 7], [4, 8], [2, 11], [2, 15], [3, 17], [4, 16]];
  for (let i = 1; i < path.length; i++) line(g, path[i - 1][0] + 1, path[i - 1][1] + y0, path[i][0] + 1, path[i][1] + y0, "O");
  return out(g);
});
// snow on the topmost pixel of each column (overlays on the outlined grid)
const snowOf = (sheet) => sheet.map((frame) => {
  const w = frame[0].length, h = frame.length, g = grid(w + 2, h + 2);
  for (let x = 0; x < w; x++) for (let y = 0; y < h * 0.6; y++) if (frame[y][x] !== ".") { px(g, x + 1, y + 1, "n"); break; }
  return out(g);
});
// the tuft in the woman's front hand, following her frames
const tuftSheet = onFrames(PW, PH, WOMAN_POSES, (g, i) => {
  const p = WOMAN_POSES[i], [x, y] = HAND[p.f || "down"], [P, , V] = pen(g);
  V(x + 1, y - 2, y + 1, "x"); V(x + 2, y - 3, y, "z"); P(x + 3, y - 2, "x"); P(x, y - 3, "x"); P(x + 3, y, "z");
});

// -- the stairway (art px; drawn with its far end on the left): two flights (or one) to a landing before a wall with a door
const LAND = 44, FLIGHT = 28, RISE = 20, SH = 62; // landing width, a flight's width, the landing's height, the sprite's height
const STEP_W = [16, 4, 4, 4]; // the steps from the foot up: the lowest is a broad one
const stairGrid = (flights, snow, lit) => {
  const x0 = flights === 2 ? FLIGHT : 0, W = x0 + LAND + FLIGHT, g = grid(W, SH), [P, H, V] = pen(g), row = (up) => SH - 1 - up;
  const block = (a, b, up, ch) => { for (let u = 0; u < up; u++) H(a, b, row(u), ch); };
  // the wall behind the landing, its eaves
  for (let u = RISE; u < 47; u++) H(x0 + 1, x0 + LAND - 2, row(u), (u % 6 === 0 || ((x0 + u * 5) % 13 === 0)) ? "K" : "P");
  H(x0, x0 + LAND - 1, row(47), "Q"); H(x0, x0 + LAND - 1, row(48), "Q");
  // the bell's opening above the wall
  for (let u = 49; u < 60; u++) H(x0 + 16, x0 + 29, row(u), "S");
  for (let u = 49; u < 59; u++) H(x0 + 18, x0 + 27, row(u), ".");
  H(x0 + 15, x0 + 30, row(60), "Q"); H(x0 + 18, x0 + 27, row(61), "Q");
  H(x0 + 18, x0 + 27, row(58), "D");
  // the door and its hood
  for (let u = RISE; u < RISE + 22; u++) H(x0 + 3, x0 + 14, row(u), "D");
  if (lit) for (let u = RISE; u < RISE + 20; u++) H(x0 + 4, x0 + 13, row(u), "Y");
  V(x0 + 6, row(RISE + 21), row(RISE), "F"); V(x0 + 11, row(RISE + 21), row(RISE), "F"); P(x0 + 12, row(RISE + 9), "y");
  H(x0 + 1, x0 + 17, row(RISE + 23), "Q"); H(x0 + 2, x0 + 16, row(RISE + 24), "Q"); H(x0 + 3, x0 + 15, row(RISE + 25), "Q");
  // a window
  for (let u = RISE + 10; u < RISE + 20; u++) H(x0 + 30, x0 + 37, row(u), "I");
  V(x0 + 33, row(RISE + 19), row(RISE + 10), "F"); H(x0 + 30, x0 + 37, row(RISE + 15), "F");
  // the base under the landing: stone, with an arch
  block(x0, x0 + LAND - 1, RISE, "T");
  for (let u = 3; u < RISE; u += 5) { H(x0, x0 + LAND - 1, row(u), "V"); for (let x = x0 + (u % 2 ? 4 : 9); x < x0 + LAND; x += 10) V(x, row(u + 4), row(u), "V"); }
  H(x0, x0 + LAND - 1, row(RISE - 1), "U"); H(x0, x0 + LAND - 1, row(RISE - 2), "S");
  // the flights
  const flight = (from, dir) => {
    let near = from;
    for (let i = STEP_W.length - 1; i >= 0; i--) {
      const up = (i + 1) * 4, a = near, b = near + dir * (STEP_W[i] - 1), lo = Math.min(a, b), hi = Math.max(a, b);
      block(lo, hi, up, "S"); H(lo, hi, row(up - 1), "U"); H(lo, hi, row(up - 2), "U"); V(b, row(up - 1), row(0), "T");
      near = b + dir;
    }
  };
  flight(x0 + LAND, 1);
  if (flights === 2) flight(x0 - 1, -1);
  if (snow) {
    for (let x = 0; x < W; x++) for (let y = 0; y < SH; y++) if (g[y][x] !== ".") { P(x, y, "n"); break; }
    let near = x0 + LAND;
    for (let i = 3; i >= 0; i--) { H(near, near + STEP_W[i] - 1, row((i + 1) * 4 - 1), "n"); if (flights === 2) { const n = x0 - 1 - (near - x0 - LAND); H(n - STEP_W[i] + 1, n, row((i + 1) * 4 - 1), "n"); } near += STEP_W[i]; }
    H(x0, x0 + LAND - 1, row(RISE - 1), "n");
  }
  return out(g);
};
// the landing's railing, drawn in front of who stands there
const railGrid = () => {
  const g = grid(LAND, 10), [, H, V] = pen(g);
  H(0, LAND - 1, 0, "F"); H(0, LAND - 1, 1, "V");
  for (let x = 0; x < LAND; x += 6) V(x, 2, 9, "F");
  V(LAND - 1, 2, 9, "F");
  return out(g);
};
// the bell: swung left, hanging, swung right
const bellGrid = (s) => {
  const g = grid(10, 9), [P, H] = pen(g);
  [[4, 5], [3, 6], [3, 6], [3, 6], [2, 7], [1, 8], [1, 8]].forEach(([a, b], i) => { const d = s * (i > 3 ? 1 : 0) + (s && i > 1 && i <= 3 ? s : 0); H(a + d, b + d, i, i === 6 ? "h" : "t"); });
  P(4 + s * 2, 7, "F"); P(5 + s * 2, 7, "F");
  return out(g);
};
const MARKS = [["y..", ".y.", ".y.", ".y.", ".y.", "y.."], ["y...", ".y.y", ".y.y", ".y.y", ".y.y", "y..."]];
const treeGrid = (snow, w = 24, h = 36) => {
  const g = grid(w, h), [P, H, V] = pen(g);
  for (let y = Math.min(h - 12, 22); y < h; y++) H((w >> 1) - 2, (w >> 1) + 1, y, "D");
  const blob = (cx, cy, rx, ry, ch) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) P(x, y, ch); };
  blob(w / 2, 14, 11.5, 11, "z"); blob(w / 2 - 3, 11, 7, 7, "x"); blob(w / 2 + 5, 19, 6, 5, "x");
  if (snow) for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) if (g[y][x] !== ".") { P(x, y, "n"); P(x, y + 1, "n"); break; }
  V((w >> 1) - 2, h - 8, h - 1, "F");
  return out(g);
};
const trees3 = (snow) => { let g = blank(68, 42); g = stamp(g, treeGrid(snow, 24, 36), 0, 6); g = stamp(g, treeGrid(snow, 24, 42), 21, 0); return stamp(g, treeGrid(snow, 24, 34), 43, 8); };
// a house front with a lit door (and a window): w wide
const houseGrid = (open, snow) => {
  const w = 24, g = grid(w, 36), [P, H, V] = pen(g);
  for (let y = 0; y < 9; y++) H(Math.max(0, 6 - y), Math.min(w - 1, w - 7 + y), y, "Q");
  for (let y = 9; y < 36; y++) H(1, w - 2, y, "P");
  V(1, 9, 35, "K"); V(w - 2, 9, 35, "K");
  for (let y = 12; y < 36; y++) H(6, 17, y, "D");
  for (let y = 13; y < 36; y++) H(7, 16, y, open ? "Y" : "D");
  if (open) V(7, 13, 35, "D"); else { V(11, 13, 35, "F"); P(15, 25, "y"); }
  for (let y = 16; y < 23; y++) H(19, 21, y, "Y");
  if (snow) H(5, w - 6, 0, "n");
  return out(g);
};
const tubGrid = (bare) => {
  const g = grid(12, 13), [P, H, V] = pen(g);
  for (let y = 8; y < 13; y++) H(1 + (y > 10 ? 1 : 0), 10 - (y > 10 ? 1 : 0), y, y === 8 ? "F" : "D");
  [[2, 3], [5, 1], [8, 3]].forEach(([x, y], i) => {
    V(x, y + 2, 7, "z"); P(x + 1, y + 4, "x");
    if (!(bare && i === 2)) { H(x - 1, x + 1, y, "r"); H(x - 1, x + 1, y + 1, "r"); P(x, y, "y"); }
  });
  return out(g);
};
const hayGrid = () => { const g = grid(14, 7), [, H] = pen(g); [[5, 8], [3, 10], [2, 11], [1, 12], [1, 12], [0, 13], [0, 13]].forEach(([a, b], y) => { H(a, b, y, "t"); for (let x = a + (y % 3); x <= b; x += 3) px(g, x, y, "h"); }); return out(g); };
const clumpGrid = () => { const g = grid(9, 5), [P, , V] = pen(g); [1, 3, 5, 7].forEach((x, i) => V(x, i % 2 ? 0 : 1, 4, i % 2 ? "x" : "z")); P(2, 3, "x"); P(6, 3, "x"); return out(g); };

const art = (frames, o) => ({ frames, pal: GB_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const variants = (name, make, keys) => {
  const out_ = {};
  for (let m = 0; m < 1 << keys.length; m++) {
    const o = {};
    let n = name;
    keys.forEach(([k, v, tag], i) => { if (m & (1 << i)) { o[k] = v; n += tag; } });
    out_[n] = art(make(o));
  }
  return out_;
};
const COAT = ["hood", "Z", "C"], TIED = ["tied", true, "T"];
const PEOPLE = {
  ...variants("man", manSheet, [COAT, TIED, ["hand", true, "H"], ["free", true, "F"]]),
  ...variants("woman", womanSheet, [["hood", "E", "C"], TIED, ["lantern", true, "L"], ["hand", true, "H"], ["wind", true, "W"]]),
  ...Object.fromEntries(TOWN.flatMap((o, i) => [[`town${i}`, art(townSheet(o))], [`town${i}C`, art(townSheet({ ...o, hood: ["J", "N", "E", "B"][i] }))]])),
};
const GOAT = goatSheet(false), GOAT_WIND = goatSheet(true);
const WARDEN = officer("M"), SOLDIER = officer("N");
const AUC = auctioneer(true), AUC_PLAIN = auctioneer(false);
const ART = {
  ...PEOPLE,
  goat: art(GOAT), goatWind: art(GOAT_WIND), flower: over(flowerSheet), backRope: over(backRope), tuft: over(tuftSheet),
  warden: art(WARDEN), soldier: art(SOLDIER), auc: art(AUC), aucPlain: art(AUC_PLAIN),
  snowGoat: over(snowOf(GOAT)), snowMan: over(snowOf(PEOPLE.man.frames)), snowWoman: over(snowOf(PEOPLE.woman.frames)),
  snowTown: over(snowOf(PEOPLE.town0.frames)), snowOfficer: over(snowOf(WARDEN)), snowAuc: over(snowOf(AUC)),
  stair2: art([stairGrid(2, false)]), stair2Snow: art([stairGrid(2, true)]), stair1: art([stairGrid(1, false)]), stair1Snow: art([stairGrid(1, true)]), stair2Fog: art([stairGrid(2, false, true)]), stair1Fog: art([stairGrid(1, false, true)]),
  pointArm: art([pointArm()]),
  rail: art([railGrid()], { ring: false }), bell: art([bellGrid(0), bellGrid(-1), bellGrid(1)]), marks: art(MARKS.map((m) => m.map((r) => r.padEnd(4, ".")))),
  tree: art([treeGrid(false)]), treeSnow: art([treeGrid(true)]), wood: art([trees3(false)]), woodSnow: art([trees3(true)]),
  house: art([houseGrid(true, false), houseGrid(false, false)]), houseSnow: art([houseGrid(true, true), houseGrid(false, true)]),
  tub: art([tubGrid(false), tubGrid(true)]), hay: art([hayGrid()]), clump: art([clumpGrid()]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
//   scene: setout (small hours), handover (dawn), road (morning), arrive (afternoon), auction then sold (dusk), supper (night)
//   st: what the date's record holds (sold, flower)
function plan(ctx, st = {}) {
  const f = ctx.family, t = ctx.temperature, has = Number.isFinite(t);
  const small = smallHours(ctx), phase = ctx.phase;
  const scene = small ? "setout" : phase === "night" ? "supper" : phase === "dawn" ? "handover" : phase === "morning" ? "road"
    : phase === "dusk" ? (st.sold ? "sold" : "auction") : "arrive";
  const rain = f === "rain" || f === "storm", storm = f === "storm";
  const hot = has ? t >= 28 : ctx.band === "hot", warm = !hot && (has ? t >= 20 : ctx.band === "warm");
  return {
    scene, rain, storm, snow: f === "snow", frost: ctx.band === "freezing", fog: f === "fog",
    wind: ctx.condition === "windy" || ctx.condition === "windy-variant",
    tied: hot && !rain, lies: hot || rain, mouthfuls: warm ? 2 : 1,
    lantern: small || f === "fog", strokes: storm ? 6 : 12, pace: storm ? 1.4 : 1,
    bare: phase === "dusk" || phase === "night" || !!st.flower,
  };
}
// The stage on a card w px wide (pure): two flights from 240 px, one and a smaller crowd from 170 px, else none
// (the bottom of the screen takes it). Positions are px from the stage's far end, away from the side the three come from.
const FL = 56, LD = 88; // a flight's and the landing's width, px
function stageOn(w) {
  if (w < 170) return null;
  const flights = w >= 240 ? 2 : 1, x0 = flights === 2 ? FL : 0, width = x0 + LD + FL;
  return { flights, crowd: flights === 2 ? 4 : 2, x0, width, foot: x0 + LD + FL, w };
}
// The height (px) of the near flight's step under u, and of the far one's.
const stepUp = (at, u) => {
  const d = u - (at.x0 + LD);
  return d <= 0 ? 40 : d <= 8 ? 32 : d <= 16 ? 24 : d <= 24 ? 16 : d <= 56 ? 8 : 0;
};
const STAGE = { id: "gb-stage" };
const HERO = { name: "goat" };

// ---- the stage: where things stand on a card (or along the bottom of the screen), the scenery and the rope
function placeOn(run, card, side) {
  const bottom = !card;
  const l = bottom ? 0 : card.l, r = bottom ? innerWidth : card.r, w = bottom ? Math.min(innerWidth, 390) : card.width;
  const y = bottom ? innerHeight - 2 : card.top - (card.cap ? 2 : 0);
  let s = side || (innerWidth - r >= l ? 1 : -1);
  if (!side && !bottom) {
    // the scenery stands at the far end: the end with less drawn above the card
    const cost = (v) => inkCost(card, v, Math.min(220, w), 110, []), left = cost(l), right = cost(r - Math.min(220, w));
    if (left !== right) s = left < right ? 1 : -1;
  }
  const from = bottom ? (s > 0 ? Math.max(0, (innerWidth - w) / 2) : Math.min(innerWidth, (innerWidth + w) / 2)) : s > 0 ? l : r;
  return { card, bottom, l, r, w, y, s, x: (u) => from + s * u, lo: l, hi: r };
}
function drawItems(box) {
  const S = sprites(), d = box.data, st = d.st;
  if (!st) return;
  box.el.innerHTML = d.items.map((it) => {
    const sp = S[it.sp], cx = st.x(it.u) - box.x, x = cx - sp.w / 2, y = box.h - sp.h - (it.up || 0);
    const glow = it.glow ? steadyGlowHtml(it.glow[0], cx + st.s * it.glow[1], y + it.glow[2], { opacity: 0.85 }) : "";
    const pic = frameHtml(sp, it.f || 0, x, y, { flip: st.s < 0 && it.flip, attrs: `data-item="${it.id}"` });
    return it.glowOver ? pic + glow : glow + pic;
  }).join("");
}
// Put the scenery up: on a card a decoration that stays between sequences, at the bottom edge figures of this one.
function scenery(X, items) {
  const { run, st, C } = X;
  if (st.bottom) {
    X.props = items.map((it) => {
      const a = C.actor(X.S[it.sp], `scenery-${it.id}`);
      C.pose(a, it.f || 0, st.s < 0 && it.flip ? -1 : 1);
      C.place(a, st.x(it.u), st.y - (it.up || 0));
      if (it.glow) X.run.glow(a.el.fl, it.glow[0], a.w / 2 + it.glow[1], it.glow[2]);
      C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 500);
      // behind whoever is out already
      const first = C.actors.find((b) => !/^scenery-/.test(b.el.dataset.sfActor));
      if (first && first !== a) first.el.parentNode.insertBefore(a.el, first.el);
      return [it.id, a];
    });
    return null;
  }
  const key = `${st.card.width}|${st.s}|${items.map((i) => `${i.id}:${i.sp}:${Math.round(i.u)}`).join()}`;
  let d = run.gb && run.gb.d;
  if (d && !d.dead && !d.leaving && d.key === key) { d.data.items = items; d.data.st = st; DECOR.redraw(d); return d; }
  if (d && !d.dead) DECOR.retire(d);
  const el = st.card.el, h = Math.max(...items.map((i) => X.S[i.sp].h + (i.up || 0)));
  d = run.decorate({
    id: STAGE.id, zone: "top", h, inset: 0, sink: 2, data: { items, st },
    pick: (cs) => cs.filter((c) => c.el === el),
    draw: (box) => { const c = box.card; box.data.st = { ...box.data.st, x: ((o) => (u) => o + box.data.st.s * u)(box.data.st.s > 0 ? c.l : c.r) }; drawItems(box); },
    grow: (box) => fadeIn(box, 500), leave: fadeOut,
  });
  d.key = key;
  run.gb.d = d;
  return d;
}
// Change one thing of the scenery (a frame of it).
function setItem(X, id, f) {
  if (X.st.bottom) { const p = (X.props || []).find((q) => q[0] === id); if (p) X.C.pose(p[1], f, p[1].d); return; }
  const d = X.run.gb && X.run.gb.d;
  if (!d || d.dead) return;
  const it = d.data.items.find((i) => i.id === id);
  if (!it) return;
  it.f = f;
  for (const box of d.boxes.values()) {
    const el = box.el.querySelector(`[data-item="${id}"]`);
    if (el) setFrame(el, X.S[it.sp], f);
  }
}
// The slack rope: a line of small squares from a hand to the goat's collar, drawn anew while it is held.
function ropeOf(X, goatA) {
  const { run, C } = X, el = document.createElement("div");
  el.dataset.gbRope = "";
  el.style.cssText = "position:absolute;left:0;top:0;width:0;height:0";
  const dots = Array.from({ length: 30 }, () => { const d = document.createElement("div"); d.style.cssText = "position:absolute;left:0;top:0;width:2px;height:2px;background:#8f6330"; el.appendChild(d); return d; });
  const R = { el, holder: null, hand: null, on: true };
  const point = (a, [hx, hy]) => {
    const b = a.el.getBoundingClientRect(), x = (hx + 1.5) * 2;
    return [b.left + (a.d < 0 ? b.width - x : x), b.top + (hy + 1.5 + (a.el.dataset.sfActor === "man" && a.f === 8 ? 4 : 0)) * 2];
  };
  R.hold = (a, hand = "rope") => { R.holder = a; R.hand = HAND[hand]; if (!el.parentNode) run.stage.appendChild(el); draw(); };
  R.drop = () => { R.holder = null; el.remove(); };
  function draw() {
    const a = R.holder;
    if (!a) return;
    const base = run.stage.getBoundingClientRect(), [x0, y0] = point(a, R.hand), [x1, y1] = point(goatA, COLLAR[goatA.f] || COLLAR[4]);
    const sag = goatA.y < X.st.y - 30 ? 2 : Math.max(5, Math.min(14, 34 - Math.abs(x1 - x0) / 3)), low = Math.max(y0, y1) + sag;
    const seen = Math.min(+getComputedStyle(a.el).opacity, +getComputedStyle(goatA.el).opacity);
    el.style.opacity = String(seen);
    dots.forEach((dot, i) => {
      const t = i / (dots.length - 1), u = 1 - t;
      const x = u * u * x0 + 2 * u * t * ((x0 + x1) / 2) + t * t * x1, y = u * u * y0 + 2 * u * t * (2 * low - (y0 + y1) / 2) + t * t * y1;
      dot.style.transform = `translate(${Math.round(x - base.left - 1)}px,${Math.round(y - base.top - 1)}px)`;
    });
  }
  (async () => {
    while (R.on && !C.halted && !C.done && (await run.sleep(30))) draw();
    el.remove();
  })().catch(() => el.remove());
  return R;
}

// ---- the figures
function figure(X, sheet, name, snow, o = {}) {
  const { C, S, run, P, look } = X;
  const a = C.actor(S[sheet], name, { speed: o.speed || X.speed, cycle: 520, dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, brow: [3, 12], mouth: o.mouth || [8, 16] });
    if (P.snow && snow) run.wear(el, S[snow], null, null, "snow-cap");
  } });
  const pose = (f, dir = a.d) => { a.f = f; C.pose(a, f, dir); };
  a.set = pose;
  a.f = 4;
  a.still = 4;
  a.el.style.opacity = "0";
  return a;
}
const manName = (P, more = "") => `man${P.rain ? "C" : ""}${P.tied ? "T" : ""}${more}`;
const womanName = (P, more = "") => `woman${P.rain ? "C" : ""}${P.tied ? "T" : ""}${P.lantern ? "L" : ""}${more}${P.wind ? "W" : ""}`;
function man(X, more) { const a = figure(X, manName(X.P, more), "man", "snowMan"); return a; }
function woman(X, more) {
  const a = figure(X, womanName(X.P, more), "woman", "snowWoman");
  if (X.P.lantern) X.run.glow(a.el.fl, 46, 12, 40);
  return a;
}
function theGoat(X) {
  const { run, P, S } = X;
  const a = figure(X, P.wind ? "goatWind" : "goat", HERO.name, null, { mouth: [18, 18] });
  if (P.snow) run.wear(a.el, S.snowGoat, null, null, "snow-cap");
  return a;
}
const town = (X, i, name = "crowd") => figure(X, `town${i}${X.P.rain ? "C" : ""}`, name, "snowTown");
const fade = (X, a, from, to, ms = 450) => X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms);
const show = (X, a, x, y, f, dir) => { X.C.place(a, x, y, dir); a.set(f, dir); return fade(X, a, 0, 1); };
const hide = (X, a, ms) => fade(X, a, 1, 0, ms);
// Walk to x (at feet height y), then stand in frame f.
async function go(X, a, x, o = {}) {
  const d = Math.sign(x - a.x) || a.d;
  a.f = 0;
  a.still = null;
  X.C.pose(a, -1, o.face || d);
  const ms = (Math.abs(x - a.x) / (o.speed || a.speed)) * 1000, x0 = a.x;
  a.x = x;
  const ok = await X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x, a.y)], ms);
  a.still = 4;
  if (ok) a.set(o.f != null ? o.f : 4, o.face || d);
  return ok;
}
// Step by step up or down the near flight (or the far one: far), from where it stands to u. careful: each step tried first.
async function climb(X, a, u, o = {}) {
  const { st, at, C, base } = X;
  const toU = (x) => (x - st.x(0)) * st.s - base;
  const mirror = (v) => (o.far ? 2 * at.x0 + LD - v : v);
  // the goat is lifted no higher than the step under its outer feet, and hardly hops
  const hooves = a.el.dataset.sfActor === HERO.name;
  const from = mirror(toU(a.x)), to = mirror(u), n = Math.max(1, Math.round(Math.abs(to - from) / 14));
  for (let i = 1; i <= n; i++) {
    const v = from + ((to - from) * i) / n, real = mirror(v), x = st.x(base + real);
    const up = o.flat ? 40 : stepUp(at, v + (hooves ? 16 : 0)), y = st.y - up, d = Math.sign(x - a.x) || a.d;
    if (o.careful) { a.set(13, d); if (!(await C.wait(380))) return false; }
    a.still = null;
    a.f = 0;
    C.pose(a, -1, d);
    const x0 = a.x, y0 = a.y;
    a.x = x;
    a.y = y;
    const kf = [C.at(a, x0, y0), C.at(a, (x0 + x) / 2, Math.min(y0, y) - (y === y0 ? 0 : hooves ? 1 : 5)), C.at(a, x, y)];
    const ok = await C.move(a.el, kf, (o.ms || 430) / X.P.pace);
    a.still = 4;
    if (!ok) return false;
    a.set(o.f != null ? o.f : 4, d);
    if (o.pause && !(await C.wait(o.pause / X.P.pace))) return false;
  }
  return true;
}
const chew = async (X, a, n, base = 4) => {
  for (let i = 0; i < n; i++) { a.set(7); if (!(await X.C.wait(260))) return false; a.set(base); if (!(await X.C.wait(240))) return false; }
  return true;
};

// ---- the scenes
// Small hours: a lit doorway; the man with the rope, the woman with the lantern, the goat between them.
async function setout(X) {
  const { st, C, S, P } = X, k = Math.min(1, st.w / 300), w = st.w;
  const u = (v) => Math.round(v * k), door = w - 34, next = Math.max(30, u(46));
  scenery(X, [
    { id: "home", sp: P.snow ? "houseSnow" : "house", u: door, f: 0, glow: [52, 0, 44] },
    { id: "next", sp: P.snow ? "houseSnow" : "house", u: next, f: 1 },
  ]);
  const near = w >= 240 ? [door - 14, door - 56, door - 100] : [door - 2, door - 42, door - 80];
  const n = town(X, 2, "neighbour"), her = woman(X), him = man(X), g = theGoat(X);
  await $(C.wait(300));
  await Promise.all([show(X, him, st.x(near[0]), st.y, 4, -st.s), show(X, g, st.x(near[1]), st.y, 4, -st.s), show(X, her, st.x(near[2]), st.y, 4, st.s)]);
  const rope = (X.rope = ropeOf(X, g));
  rope.hold(him);
  await $(C.wait(900));
  g.set(8);
  await $(C.wait(1600));
  g.set(4);
  setItem(X, "next", 0);
  await $(show(X, n, st.x(next), st.y - 2, 4, st.s));
  await $(C.wait(500));
  n.set(5);
  await $(C.wait(1500));
  her.set(4, -st.s);
  await $(C.wait(300));
  // and off, the goat first
  const leave = async (a, delay) => {
    await $(C.wait(delay));
    const out_ = st.x(-16), ms = (Math.abs(a.x - out_) / a.speed) * 1000;
    X.run.later(Math.max(0, ms - 700), () => { if (!C.halted) hide(X, a, 600); });
    await $(go(X, a, out_));
  };
  X.run.later(2000, () => { if (!C.halted) n.set(4); });
  await Promise.all([leave(g, 0), leave(him, 500), leave(her, 3400)]); // she waits until the man is past
  rope.drop();
  await $(hide(X, n));
  setItem(X, "next", 1);
}
// Dawn: the edge of a wood; the warden and the soldier wait.
async function handover(X) {
  const { st, C, P } = X, small = st.w < 240;
  // the goat's nose reaches the soldier's hat; in fog the three keep close and the warden stands behind the goat's rump
  const sol0 = small ? 22 : 30, goatAt = sol0 + 40, manAt = goatAt + (P.fog ? 44 : small ? 59 : 70);
  const at = { sol: sol0, goat: goatAt, war: manAt - 26, man: manAt, her: manAt + (P.fog ? 24 : small ? 28 : 40) };
  scenery(X, [{ id: "wood", sp: P.snow ? "woodSnow" : "wood", u: small ? 62 : 72 }]);
  const war = figure(X, "warden", "warden", "snowOfficer"), sol = figure(X, "soldier", "soldier", "snowOfficer");
  const her = woman(X), him = man(X), g = theGoat(X);
  const hat = P.wind ? 8 : 4;
  await Promise.all([show(X, sol, st.x(at.sol), st.y, 4, st.s), show(X, war, st.x(at.war), st.y, hat, st.s)]);
  // they come in from the far side of the wood's edge, the goat first
  const d = -st.s, start = st.w + 14, gap = at.her - at.goat;
  C.place(g, st.x(start), st.y, d); C.place(him, st.x(start + at.man - at.goat), st.y, d); C.place(her, st.x(start + gap), st.y, d);
  const rope = (X.rope = ropeOf(X, g));
  rope.hold(him);
  const come = [fade(X, g, 0, 1, 600), fade(X, him, 0, 1, 900), fade(X, her, 0, 1, 1200)];
  const walked = await Promise.all([go(X, g, st.x(at.goat)), go(X, him, st.x(at.man)), go(X, her, st.x(at.her))]);
  await Promise.all(come);
  if (walked.some((v) => !v)) throw STOP;
  await $(C.wait(500));
  // the warden shakes the man's free hand
  war.set(5, st.s); him.set(5, d);
  for (let i = 0; i < 5; i++) { await $(C.wait(300)); C.place(war, war.x, st.y - (i % 2) * 2); C.place(him, him.x, st.y - (i % 2) * 2); }
  await $(C.wait(500));
  C.place(him, him.x, st.y);
  war.set(hat, st.s); him.set(4, d);
  await $(C.wait(400));
  // the soldier bends to look at the horns, and the goat sniffs his hat
  sol.set(6, st.s);
  await $(C.wait(1200));
  sol.set(9, st.s);
  g.set(4, d);
  const nose = g.x;
  for (let i = 0; i < 4; i++) { C.place(g, nose + d * (i % 2 ? 4 : 6), st.y, d); await $(C.wait(320)); }
  C.place(g, nose, st.y, d);
  for (let i = 0; i < 2; i++) { sol.set(7); await $(C.wait(260)); sol.set(6); await $(C.wait(260)); }
  await $(C.wait(700));
  sol.set(4); g.set(4);
  await $(C.wait(1500));
  await Promise.all([g, him, her, war, sol].map((a) => hide(X, a, 600)));
  rope.drop();
}
// Morning: along the cards' tops, the goat in front.
async function road(X, legs) {
  const { C, S, P, st } = X, gap = P.fog ? [34, 58] : [40, 68];
  const her = woman(X), him = man(X), g = theGoat(X), three = [g, him, her];
  const back = [0, gap[0], gap[1]];
  const rope = (X.rope = ropeOf(X, g));
  const total = legs.reduce((n, L) => n + Math.abs(L.x1 - L.x0), 0);
  three.forEach((a) => (a.speed = Math.max(44, total / 36) * P.pace));
  for (let i = 0; i < legs.length; i++) {
    const L = legs[i], d = Math.sign(L.x1 - L.x0) || 1, len = Math.abs(L.x1 - L.x0), place = legs[i].c;
    const startX = three.map((_, j) => L.x0 + d * (gap[1] - back[j]));
    if (!i) {
      three.forEach((a, j) => { C.place(a, startX[j], L.y, d); a.set(4, d); });
      rope.hold(him);
      await Promise.all(three.map((a) => fade(X, a, 0, 1, 600)));
    } else {
      await Promise.all(three.map(async (a, j) => { await $(C.wait(j * 320)); await $(C.jump(a, startX[j], L.y, 30, a === g ? 0 : 1, 800)); a.y = L.y; a.set(4, d); }));
    }
    const end = L.x1, followers = (x) => three.map((_, j) => x - d * back[j]);
    const walkTo = async (x, speed) => { const to = followers(x); const v = await Promise.all(three.map((a, j) => go(X, a, to[j], speed ? { speed } : {}))); if (v.some((q) => !q)) throw STOP; };
    if (i === 0) {
      // one tree on the way, where the goat finds something to eat
      const sx = L.x0 + d * Math.max(gap[1] + 30, Math.min(len - 90, len * 0.45));
      const ahead = st.bottom ? st : placeOn(X.run, place, 1);
      X.st = { ...ahead, y: L.y };
      scenery(X, [{ id: "tree", sp: P.snow ? "treeSnow" : "tree", u: (sx - ahead.x(0)) * ahead.s - d * ahead.s * 2 }]);
      await walkTo(sx);
      await stop(X, { g, him, her, d, gap, y: L.y });
    }
    await walkTo(end);
  }
  await Promise.all(three.map((a) => hide(X, a, 600)));
  rope.drop();
}
// The goat stops and eats (in rain or heat it lies down under the tree); they wait; the woman picks a tuft.
async function stop(X, { g, him, her, d, gap, y }) {
  const { C, S, P } = X, nose = 26;
  const clump = C.actor(S.clump, "clump");
  C.place(clump, g.x + d * nose, y, d);
  clump.el.style.opacity = "0";
  if (P.lies) { g.set(10, d); await $(C.wait(2200)); g.set(11, d); }
  else {
    await $(fade(X, clump, 0, 1, 300));
    g.set(5, d);
    for (let i = 0; i < 3; i++) { await $(C.wait(420)); g.set(7, d); await $(C.wait(260)); g.set(5, d); }
  }
  // they wait, and look at each other
  await $(C.wait(700));
  him.set(9, d); her.set(4, d);
  await $(C.wait(1400));
  him.set(4, d);
  await $(C.wait(500));
  // she goes ahead, picks a tuft and holds it out
  const front = g.x + d * 56;
  const tuftAt = front + d * 2;
  await $(go(X, her, front, { speed: 80 * P.pace }));
  const grass = C.actor(S.clump, "clump");
  C.place(grass, tuftAt + d * 16, y, d);
  await $(fade(X, grass, 0, 1, 300));
  her.set(5, d);
  await $(C.wait(700));
  const tuft = C.wear(her, S.tuft, "tuft");
  C.pose(her, 5, d);
  await $(C.wait(400));
  await $(hide(X, grass, 250));
  her.set(6, -d);
  await $(C.wait(900));
  // the goat walks on after it
  g.set(4, d);
  await $(C.wait(300));
  const reach = 43, walk = 46;
  const after = Promise.all([go(X, her, front + d * walk, { face: -d, f: 6, speed: 30 * P.pace }), go(X, g, front + d * walk - d * reach, { speed: 30 * P.pace }), go(X, him, him.x + d * (walk + 4), { speed: 30 * P.pace })]);
  hide(X, clump, 300);
  if ((await after).some((v) => !v)) throw STOP;
  g.set(6, d);
  await $(C.wait(500));
  for (let i = 1; i < P.mouthfuls; i++) { g.set(7, d); await $(C.wait(500)); g.set(6, d); await $(C.wait(700)); }
  tuft.remove();
  await $(chew(X, g, 3));
  // back behind, as before (the rope stays slack)
  her.set(4, d);
  await $(C.wait(200));
  const home = him.x - d * (gap[1] - gap[0]);
  await $(go(X, her, home, { speed: 100 * P.pace }));
  her.set(4, d);
  const to = g.x - d * gap[0];
  await $(go(X, him, to));
  await $(go(X, her, to - d * (gap[1] - gap[0])));
}

// The stairway's scenery, mirrored with the stage; base: where its far end stands. o: bare (the tub), tubU, extra
// (more things, u from the far end of the stairway).
function stairs(X, o = {}) {
  const { st, at, P, S } = X, base = X.base;
  const name = `stair${at.flights}${P.snow ? "Snow" : P.fog ? "Fog" : ""}`, sp = S[name];
  const mid = base + at.x0 + LD / 2;
  scenery(X, [
    { id: "stair", sp: name, u: base - 2 + sp.w / 2, flip: true, glow: P.fog ? [54, at.x0 + 20 - sp.w / 2, sp.h - 60] : null, glowOver: true },
    { id: "bell", sp: "bell", u: mid, up: 98, f: 0 },
    { id: "rail", sp: "rail", u: mid, up: 40, flip: true },
    ...(o.extra || []).map((i) => ({ ...i, u: base + i.u })),
    { id: "tub", sp: "tub", u: base + (o.tubU != null ? o.tubU : at.foot + 13), f: o.bare ? 1 : 0 },
  ]);
  // the railing again, before whoever stands on the landing
  const rail = X.C.actor(S.rail, "rail");
  X.C.pose(rail, 0, st.s);
  X.C.place(rail, st.x(mid), st.y - 40);
  X.C.move(rail.el, [{ opacity: 0 }, { opacity: 1 }], 500);
  X.rail = rail;
  return { mid };
}
const front = (a) => a.el.parentNode.appendChild(a.el);
const behindRail = (X, a) => X.rail.el.parentNode.insertBefore(a.el, X.rail.el);
// The auctioneer, at the landing's end by the door.
function theAuctioneer(X, hammer) {
  const a = figure(X, hammer ? "auc" : "aucPlain", "auctioneer", "snowAuc");
  return a;
}
const LAND_U = (X, v) => X.st.x(X.base + X.at.x0 + v);
const U = (X, u) => X.st.x(X.base + u);

async function arrive(X) {
  const { st, C, P, D, at } = X, again = !!D.st.flower, d = -st.s;
  stairs(X, { bare: again });
  const auc = theAuctioneer(X, false), her = woman(X), him = man(X), g = theGoat(X);
  behindRail(X, auc);
  await $(show(X, auc, LAND_U(X, 34), st.y - 40, 0, st.s));
  const foot = at.foot, nose = U(X, foot + 44);
  const start = at.w + 20;
  if (again) {
    // lying at the stair's foot, chewing
    await Promise.all([show(X, him, U(X, foot - 28), st.y - 8, 8, st.s), show(X, her, U(X, foot - 6), st.y - 8, 8, st.s), show(X, g, U(X, Math.min(foot + 58, at.w - 28)), st.y, 10, d)]);
    const rope = (X.rope = ropeOf(X, g));
    rope.hold(him);
    for (let i = 0; i < 9; i++) { g.set(11); await $(C.wait(300)); g.set(10); await $(C.wait(700)); }
    await Promise.all([g, him, her, auc].map((a) => hide(X, a, 600)));
    rope.drop();
    return;
  }
  C.place(g, U(X, start - 60), st.y, d); C.place(him, U(X, start - 20), st.y, d); C.place(her, U(X, start + 8), st.y, d);
  const rope = (X.rope = ropeOf(X, g));
  rope.hold(him);
  const come = [g, him, her].map((a) => fade(X, a, 0, 1, 600));
  // they sit down on the lowest step, the goat stays by the tub
  const sit = async (a, u) => {
    await $(go(X, a, U(X, u)));
    a.set(8, st.s);
    await $(C.move(a.el, [C.at(a, a.x, a.y), C.at(a, a.x, st.y - 8)], 250));
    a.y = st.y - 8;
  };
  await $(go(X, g, U(X, foot + 56)));
  await Promise.all([sit(him, foot - 28), sit(her, foot - 6)]);
  await Promise.all(come);
  await $(C.wait(900));
  await $(go(X, g, U(X, foot + 34)));
  g.set(9, d);
  await $(C.wait(800));
  g.set(6, d);
  await $(C.wait(700));
  // one flower
  const flower = C.wear(g, X.S.flower, "flower");
  C.pose(g, 6, d);
  setItem(X, "tub", 1);
  diaryMark(D, "flower");
  await $(C.wait(500));
  // a step back from the tub with it, where it is seen
  await $(go(X, g, U(X, Math.min(foot + 58, at.w - 28)), { face: d, speed: 30 }));
  await $(C.wait(300));
  g.set(4, d);
  await $(C.wait(800));
  await $(chew(X, g, 4));
  flower.remove();
  await $(C.wait(300));
  await $(chew(X, g, 2));
  await $(C.wait(900));
  await Promise.all([g, him, her, auc].map((a) => hide(X, a, 600)));
  rope.drop();
}

async function auction(X) {
  const { st, C, P, S, D, at, run } = X, d = -st.s;
  const narrow = at.flights === 1;
  // on one flight the tub stands against the landing's base, out of the goat's way
  const { mid } = stairs(X, { bare: true, tubU: narrow ? at.x0 + 6 : null });
  const speed = 60 * P.pace;
  // the crowd under the landing (the first is the buyer), then the couple and the goat at the foot
  const spots = at.crowd === 4 ? [34, 62, 6, 88] : [34, 62]; // the first (the buyer) under the auctioneer, clear of the goat
  const crowd = spots.map((v, i) => town(X, at.crowd === 4 ? i : [0, 1][i]));
  const her = woman(X), him = man(X), g = theGoat(X), auc = theAuctioneer(X, true);
  behindRail(X, auc);
  const foot = at.foot;
  crowd.forEach((a, i) => { a.speed = speed; });
  await Promise.all(crowd.map((a, i) => show(X, a, LAND_U(X, spots[i]), st.y + (i % 2), 4, st.s)));
  const gu = Math.min(foot + 4, at.w - 62), mu = Math.min(foot + (narrow ? 26 : 40), at.w - 34), wu = Math.min(foot + (narrow ? 50 : 66), at.w - 12);
  [g, him, her].forEach((a) => (a.speed = speed));
  C.place(g, U(X, gu + 30), st.y, d); C.place(him, U(X, mu + 26), st.y, d); C.place(her, U(X, wu + 22), st.y, d);
  const rope = (X.rope = ropeOf(X, g));
  rope.hold(him);
  const come = [g, him, her].map((a) => fade(X, a, 0, 1, 500));
  const came = await Promise.all([go(X, g, U(X, gu)), go(X, him, U(X, mu)), go(X, her, U(X, wu))]);
  await Promise.all(come);
  if (came.some((v) => !v)) throw STOP;
  await $(show(X, auc, LAND_U(X, 28), st.y - 40, 1, st.s)); // far enough in that the hammer comes down on the railing
  await $(C.wait(500));
  // 2: the rope laid on the goat's back; it climbs by itself
  // he steps up behind it and lays the rope over its back with his hand
  await $(go(X, him, g.x - d * 28, { speed: 40, face: d }));
  front(him);
  him.set(6, d);
  rope.hold(him, "give");
  await $(C.wait(700));
  const onBack = C.wear(g, S.backRope, "back-rope");
  C.pose(g, g.f != null ? g.f : 4, d);
  C.move(onBack, [{ opacity: 0 }, { opacity: 1 }], 300);
  await $(C.wait(300));
  rope.drop();
  await $(C.wait(700));
  him.set(4, d);
  await $(go(X, him, U(X, mu), { speed: 40, face: d }));
  await $(C.wait(300));
  behindRail(X, g);
  await $(climb(X, g, at.x0 + LD - 22, { careful: P.frost, pause: 100 }));
  g.set(9, st.s);
  await $(C.wait(700));
  // 3: the bell; 4: the bids; 5: the hammer with the last stroke
  const marks = C.actor(S.marks, "marks");
  C.place(marks, U(X, mid - X.base + 18), st.y - 102, st.s);
  marks.el.style.opacity = "0";
  C.pose(marks, 0, st.s);
  const n = P.strokes, per = 1100 / P.pace, buyer = crowd[0], other = crowd[1];
  const bids = [[0.12, () => auc.set(2)], [0.24, () => buyer.set(5)], [0.34, () => auc.set(1)], [0.44, () => other.set(5)], [0.54, () => auc.set(2)], [0.6, () => buyer.set(4)],
    [0.66, () => buyer.set(6)], [0.74, () => auc.set(1)], [0.82, () => other.set(4)], [0.9, () => auc.set(3)]];
  for (const [t, f] of bids) run.later(t * (n - 1) * per, () => { if (!C.halted) f(); });
  let pointing = null;
  for (let i = 0; i < n; i++) {
    setItem(X, "bell", i % 2 ? 2 : 1);
    C.pose(marks, i % 2, st.s);
    run.fx(marks.el, [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], { duration: per * 0.9 });
    if (i === n - 1) {
      auc.set(4, st.s);
      pointing = C.actor(S.pointArm, "point-arm");
      C.place(pointing, auc.x, auc.y, st.s);
      C.pose(pointing, 0, st.s);
    }
    await $(C.wait(i === n - 1 ? per * 0.5 : per));
  }
  setItem(X, "bell", 0);
  await $(C.wait(2000 / P.pace));
  diaryMark(D, "sold");
  // 6: the man goes up after the goat, the buyer by the other flight
  auc.set(1);
  if (pointing) pointing.el.remove();
  buyer.set(4);
  await $(go(X, auc, LAND_U(X, 8), { speed: 30 }));
  await $(hide(X, auc, 400));
  // the goat steps back into the room he leaves, so that the man beside it does not stand before its head
  await $(go(X, g, LAND_U(X, 48), { speed: 24, face: st.s }));
  const second = at.flights === 2;
  behindRail(X, him);
  await $(go(X, him, U(X, foot), { speed }));
  const up = climb(X, him, at.x0 + LD - 4, { ms: 330 });
  const theirs = async () => {
    if (second) {
      await $(go(X, buyer, U(X, -4), { speed: 90 * P.pace }));
      behindRail(X, buyer);
      await $(climb(X, buyer, at.x0 + 14, { far: true, ms: 330 }));
    } else {
      await $(C.wait(700));
      await $(go(X, buyer, U(X, foot), { speed }));
      behindRail(X, buyer);
      await $(climb(X, buyer, at.x0 + LD - 4, { ms: 330 }));
    }
    return true;
  };
  await $(up);
  him.set(10, d);
  await $(C.wait(500));
  onBack.remove();
  rope.hold(him);
  him.set(4, d);
  await $(theirs());
  // he passes behind the goat to the buyer and puts the rope's end into his hand; the goat steps on, so that both
  // arms and both hands are in the clear between the two men
  const bu = second ? 4 : 8, apart = 34; // apart: the two hands side by side, not one over the other
  await $(go(X, buyer, LAND_U(X, bu)));
  buyer.set(4, st.s);
  g.el.parentNode.insertBefore(him.el, g.el);
  await Promise.all([go(X, him, LAND_U(X, bu + apart)), go(X, g, LAND_U(X, 68), { speed: 24, face: st.s })].map($));
  him.set(6, d);
  buyer.set(10, st.s);
  rope.hold(him, "give");
  await $(C.wait(1100));
  rope.hold(buyer, "give");
  await $(C.wait(500));
  him.set(5, d);
  buyer.set(7, st.s);
  rope.hold(buyer);
  // the hands meet
  for (let i = 0; i < 5; i++) { await $(C.wait(300)); C.place(him, him.x, st.y - 40 - (i % 2) * 2); C.place(buyer, buyer.x, st.y - 40 - (i % 2) * 2); }
  await $(C.wait(400));
  C.place(him, him.x, st.y - 40); C.place(buyer, buyer.x, st.y - 40);
  buyer.set(8, st.s);
  await Promise.all([go(X, him, LAND_U(X, LD - 4)), go(X, g, LAND_U(X, 48), { speed: 24, face: st.s })].map($)); // he goes behind it, its head before him
  him.set(4, d);
  // the goat looks from one to the other
  for (let i = 0; i < 2; i++) { g.set(4, st.s); await $(C.wait(700)); g.set(12, st.s); await $(C.wait(800)); }
  g.set(4, st.s);
  await $(C.wait(900));
  await Promise.all([g, him, her, buyer, ...crowd.slice(1)].map((a) => hide(X, a, 600)));
  rope.drop();
}

// Dusk again: no crowd; the buyer walks his goat down.
async function sold(X) {
  const { st, C, at } = X, d = st.s;
  stairs(X, { bare: true, tubU: at.flights === 1 ? at.x0 + 6 : null });
  const her = woman(X), him = man(X, "F"), g = theGoat(X), buyer = town(X, 0, "buyer");
  await Promise.all([show(X, him, U(X, Math.min(at.w - 36, at.foot + 40)), st.y, 4, -st.s), show(X, her, U(X, Math.min(at.w - 12, at.foot + 64)), st.y, 4, -st.s)]);
  behindRail(X, buyer); behindRail(X, g);
  await Promise.all([show(X, buyer, LAND_U(X, 18), st.y - 40, 8, d), show(X, g, LAND_U(X, 58), st.y - 40, 4, d)]);
  const rope = (X.rope = ropeOf(X, g));
  rope.hold(buyer);
  await $(C.wait(700));
  const top = at.x0 + LD;
  buyer.speed = 40;
  await Promise.all([climb(X, g, top + 4, { ms: 600 }), go(X, buyer, LAND_U(X, 48))].map($));
  // down, and on one step it stops to look about
  await Promise.all([climb(X, g, top + 20, { ms: 620 }), climb(X, buyer, top - 8, { ms: 620 })].map($));
  g.set(12, d);
  await $(C.wait(1200));
  g.set(4, d);
  await $(C.wait(600));
  front(g);
  await Promise.all([climb(X, g, at.foot - 14, { ms: 560 }), climb(X, buyer, top + 14, { ms: 700 })].map($));
  front(g);
  await $(C.wait(1600));
  await Promise.all([g, him, her, buyer].map((a) => hide(X, a, 600)));
  rope.drop();
}

// Night: the goat eats hay by the buyer's lit door; the couple wave and walk home.
async function supper(X) {
  const { st, C, P, at, run } = X, d = -st.s;
  const right = Math.min(at.w - 26, at.foot + 90);
  const hayU = right - 30, buyerU = hayU - 12, houseU = hayU - 34;
  stairs(X, { bare: true, tubU: houseU - 32, extra: [
    { id: "house", sp: P.snow ? "houseSnow" : "house", u: houseU, f: 0, glow: [56, 0, 44] },
    { id: "hay", sp: "hay", u: hayU },
  ] });
  const buyer = town(X, 0, "buyer"), g = theGoat(X), her = woman(X, "H"), him = man(X, "H");
  await Promise.all([show(X, buyer, U(X, buyerU), st.y, 4, st.s), show(X, g, U(X, hayU + 22), st.y, 4, d), show(X, him, U(X, 26), st.y, 4, st.s), show(X, her, U(X, 48), st.y, 4, st.s)]);
  await $(C.wait(600));
  g.set(5, d);
  await $(C.wait(900));
  g.set(6, d);
  front(buyer);
  for (let i = 0; i < 8; i++) { buyer.set(i % 2 ? 11 : 9, st.s); await $(C.wait(360)); }
  g.set(5, d);
  buyer.set(4, st.s);
  await $(C.wait(300));
  him.set(7, st.s); her.set(7, st.s);
  for (let i = 0; i < 3; i++) { await $(C.wait(380)); him.set(4, st.s); her.set(4, st.s); await $(C.wait(220)); him.set(7, st.s); her.set(7, st.s); }
  await $(C.wait(500));
  // home, hand in hand
  her.set(4, d); him.set(4, d);
  g.set(5, d);
  C.place(her, U(X, 49), st.y, d);
  C.place(him, U(X, 26), st.y, d);
  her.speed = him.speed = 30;
  run.later(900, () => { if (!C.halted) { hide(X, him, 700); run.later(400, () => { if (!C.halted) hide(X, her, 700); }); } });
  await Promise.all([go(X, him, U(X, -18)), go(X, her, U(X, 5))].map($));
  await $(C.wait(700));
  g.set(7, d);
  await $(C.wait(500));
  await Promise.all([g, buyer].map((a) => hide(X, a, 600)));
}

const SCENES = { setout, handover, road, arrive, auction, sold, supper };
const ROOM = { setout: 78, handover: 92, road: 80, arrive: 128, auction: 128, sold: 128, supper: 128 };

// The card the scene plays on, or null for the bottom of the screen.
function cardFor(run, scene) {
  const cards = DECOR.forPass(run.owner).filter((c) => (c.room == null || c.room >= ROOM[scene]) && c.top < innerHeight * 0.92);
  const had = run.gb.el && cards.find((c) => c.el === run.gb.el && c.width >= 170);
  if (had) return had;
  // the card whose scenery covers least of what is drawn above it, the wider kinds first
  const up = ROOM[scene] - 10, cost = (c) => {
    const w = Math.min(scene === "setout" ? 320 : 220, c.width), at = (x) => inkCost(c, x, w, up, []);
    return scene === "setout" ? at(c.l) + at(c.r - w) : Math.min(at(c.l), at(c.r - w));
  };
  let pool = [];
  for (const min of [240, 170]) if (!pool.length) pool = upperCards(cards, min, 0.92).sort((a, b) => cost(a) - cost(b) + (a.top - b.top) * 4);
  if (pool.length) run.gb.el = pool[0].el;
  return pool[0] || null;
}

async function geissbock(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "gbDay"), P = plan(ctx, D.st), S = sprites();
  run.gb || (run.gb = { d: null, el: null });
  const card = cardFor(run, P.scene);
  let legs = null;
  if (P.scene === "road") {
    const cards = DECOR.forPass(run.owner);
    const all = cards.some((c) => c.width >= 170) ? route(cards, 20, innerWidth, innerHeight, 1) : null;
    legs = all ? all.filter((L) => L.c && Math.abs(L.x1 - L.x0) >= 190).slice(0, 3) : [];
    if (!legs.length && card) legs = [cardLeg(card, 1, 20)];
    if (!legs.length) legs = [edgeLeg(1, 30)];
  }
  const speed = (P.scene === "setout" ? 40 : 52) * P.pace;
  const route_ = legs ? (legs.some((L) => L.c) ? legs : null) : card ? [cardLeg(card, 1, 14)] : null;
  return castPass(run, { legs: route_, speed, cycle: 520, stand: 4 }, async (C) => {
    const st = placeOn(run, legs ? legs[0].c : card);
    const at = stageOn(st.w) || stageOn(240);
    const X = { run, ctx, C, S, P, D, st, at, speed, look: LOOKS.of(ctx), rope: null };
    // where the stairway's far end stands, px from the stage's far end
    X.base = st.bottom ? Math.max(4, (st.w - at.width) / 2 - 30) : Math.max(4, Math.min(16, st.w - at.width - 4));
    X.at = { ...at, w: st.w - X.base, foot: at.foot };
    try { await SCENES[P.scene](X, legs); }
    finally { if (X.rope) { X.rope.on = false; X.rope.drop(); } }
    return true;
  });
}

defineSeason({
  id: "geissbock-de",
  name: "Geißbockversteigerung",
  since: "0.3.3",
  version: 2,
  aka: ["Geißbock", "Pfingstdienstag", "Tributbock"],
  cultures: ["germany"],
  date: DATE.westernEaster(51),
  region: ["Rhineland-Palatinate"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: geissbock,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "dusk" },
    actor: { name: "the goat", select: '[data-sf-actor="goat"]' },
    decor: { name: "the stairway", id: "gb-stage", min: 1 },
  },
  internals: { ART, GB_PAL, HAND, plan, stageOn, stepUp, sprites, COLLAR, GOAT_POSES },
});
} // end of the show's own code
}

// Skyfolk 0.3.6, show file "st-lucia-day-us": built from src/seasons/st-lucia-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "st-lucia-day-us";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, PAL, actorAt, blankFirst, breath, cardLeg, cast, castPass, defineSeason, diaryMark, diaryOf, evening, frameHtml, grid, imgHtml, lazyArt, line, mirror, out, pen, puff, px, rise, safe, smallHours, stamp, steadyGlowHtml, turnOf, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// st-lucia-day-us: St. Lucia Day, 13 Dec (dough at night, the crown set on at dawn, Lucia's entry with attendants and star boys, saffron buns, a candle in the window)
//
// The Swedish festival of light as Swedish American homes keep it. A room
// stands on a card: a door, a tall window with the day's weather in it, and
// a table with a cloth. Lucia is a living girl in a pageant, drawn with
// respect: her flames are still pictures with a still glow. The dough, who
// sets the crown on, the single candle in the window, the hours after the
// morning and the weather are the show's own. No umbrellas, no church.
// On a card of 200 to 260 px, or none, three walk with their lights.

// ---- the people (26 art px wide, centre between columns 12 and 13)
const SL_PAL = {
  ...PAL, Q: "#93a6bd", D: "#8a5636", K: "#231b1b", F: "#ecc75c", R: "#c9793a", G: "#b5bcc4", g: "#d5e0ee",
  j: "#4f7f56", J: "#3b6141", t: "#8a8f98", T: "#6b707a", m: "#b9483f", o: "#2a2233", L: "#3f7a46", O: "#ff9a2e",
  c: "#f2e7c4", z: "#c5ced8", i: "#7fa6d8", h: "#f0b62f", H: "#c98d17", x: "#9a3b3b", p: "#e39b9b", M: "#b8966d", N: "#8a6b4b", q: "#4f74a8",
};
const SL_W = 26, HEAD = 8, ROOMY = 9; // frame width; rows of a head; rows above a head (crown, star)
// h: rows from the top of the head to the feet
const WHO = {
  lucia: { name: "lucia", h: 26, skin: "s", hair: "l", long: true, wear: "gown" },
  curls: { name: "attendant-curls", h: 23, skin: "D", hair: "K", curls: true, wear: "gown", tinsel: true },
  plaits: { name: "attendant-plaits", h: 23, skin: "s", hair: "F", plaits: true, wear: "gown", tinsel: true },
  big: { name: "star-boy", h: 21, skin: "s", hair: "a", wear: "shirt" },
  small: { name: "small-star-boy", h: 17, skin: "s", hair: "R", wear: "shirt", gap: true, pad: 6 },
  mother: { name: "mother", h: 27, skin: "s", hair: "a", bun: true, wear: "cardigan", pad: 10 },
  grandpa: { name: "grandfather", h: 28, skin: "s", hair: "G", bald: true, wear: "waistcoat" },
};
// hands: [back, front] cells [dx, dy] from the middle of the shoulder row
const AT_SIDES = [[-5, 7], [4, 7]];
const CANDLE_HANDS = [[10, 7], [10, 4]]; // one over the other on the stick, held out in front
const STAR_HANDS = [[-9, -1], [4, 7]]; // the bigger boy, last in the line, holds his high behind him
const BEHIND = [[-9, 2], [3, 7]]; // the smallest holds his star up behind him
const JOINED = { hands: [[-2, 4], [1, 4]], joined: true };
const POSES = (() => {
  const P = {};
  const walks = (n, o) => [0, 1, 2, 3].forEach((s) => (P[`${n}${s}`] = { ...o, step: s, fwd: 1 }));
  const one = (n, o) => (P[n] = o);
  walks("walk", {});
  walks("cWalk", { hands: CANDLE_HANDS, thing: "candle" });
  walks("sWalk", { hands: STAR_HANDS, thing: "star", starHand: 0 });
  walks("sHold", { hands: [[-9, 2], [9, 5]], thing: "star", eyes: "up", starHand: 0 });
  [0, 1, 2, 3].forEach((i) => (P[`sHold${i}`].fwd = -1)); // his other hand on the dress in front
  walks("hWalk", JOINED);
  walks("bWalk", { hands: BEHIND, thing: "star", starHand: 0 });
  walks("mWalk", { hands: [[-5, 7], [5, 4]] });
  walks("gWalk", { hands: [[-5, 7], [8, 3]] });
  walks("tWalk", { hands: [[3, 3], [7, 3]], thing: "tray" });
  one("stand", {});
  one("fwd", { fwd: 1 });
  one("back", { fwd: -1 });
  one("up", { eyes: "up" });
  one("rear", { rear: true }); // turned to the window: seen three-quarters from behind
  one("down", { eyes: "down" });
  one("open", { mouth: "open", fwd: 1 });
  one("cStand", { hands: CANDLE_HANDS, thing: "candle", fwd: 1 });
  one("cSing", { hands: CANDLE_HANDS, thing: "candle", fwd: 1, mouth: "open" });
  one("cPuff", { hands: CANDLE_HANDS, thing: "candle", fwd: 1, mouth: "puff" });
  one("sStand", { hands: STAR_HANDS, thing: "star", starHand: 0, fwd: 1 });
  one("sSing", { hands: STAR_HANDS, thing: "star", starHand: 0, fwd: 1, mouth: "open" });
  one("sPuff", { hands: STAR_HANDS, thing: "star", starHand: 0, fwd: 1, mouth: "puff" });
  one("sLook", { hands: [[-9, 2], [9, 5]], thing: "star", eyes: "up", starHand: 0, fwd: -1 });
  one("hStand", { ...JOINED, fwd: 1 });
  one("hSing", { ...JOINED, fwd: 1, mouth: "open" });
  one("hUp", { ...JOINED, eyes: "up" });
  one("bStand", { hands: BEHIND, thing: "star", starHand: 0, fwd: 1 });
  one("bSing", { hands: BEHIND, thing: "star", starHand: 0, fwd: 1, mouth: "open" });
  one("bPuff", { hands: BEHIND, thing: "star", starHand: 0, fwd: 1, mouth: "puff" });
  one("tStand", { hands: [[3, 3], [7, 3]], thing: "tray", fwd: 1 });
  one("tSing", { hands: [[3, 3], [7, 3]], thing: "tray", fwd: 1, mouth: "open" });
  // reaching and holding: the front hand (and the back one with it)
  one("far", { hands: [[-5, 7], [13, 2]], fwd: 1 });
  one("low", { hands: [[-5, 7], [8, 8]], fwd: 1, eyes: "down" });
  one("mid", { hands: [[-5, 7], [8, 4]], fwd: 1 });
  one("high", { hands: [[-5, 7], [7, 0]], fwd: 1 });
  one("top", { hands: [[-5, 7], [6, -4]], fwd: 1, eyes: "up" });
  one("both", { hands: [[3, 8], [8, 8]], fwd: 1, eyes: "down" });
  one("bothMid", { hands: [[3, 3], [8, 3]], fwd: 1 });
  one("bothUp", { hands: [[6, -6], [10, -7]], fwd: 1 });
  one("bothHead", { hands: [[-6, -4], [5, -4]] });
  one("tie", { hands: [[5, 8], [9, 7]], fwd: 1, eyes: "down" });
  one("tie2", { hands: [[6, 7], [8, 9]], fwd: 1, eyes: "down" });
  one("hold", { hands: [[-5, 7], [5, 4]], fwd: 1 });
  one("see", { hands: [[-5, 7], [5, 4]], fwd: 1, eyes: "down" });
  one("turn", { hands: [[-5, 7], [5, 4]], fwd: 1, eyes: "up" });
  one("split", { hands: [[0, 4], [6, 4]], fwd: 1, eyes: "down" });
  one("give", { hands: [[0, 4], [8, 3]], fwd: 1 });
  one("mouthful", { hands: [[-5, 7], [2, -1]], fwd: 1, mouth: "puff" });
  one("tiptoe", { fwd: 1, eyes: "up", tip: 2, hands: [[-5, 7], [4, 5]] });
  one("tipReach", { fwd: 1, eyes: "up", tip: 2, hands: [[-5, 7], [5, -2]] });
  one("knead", { hands: [[1, 3], [5, 3]], fwd: 1, eyes: "down" });
  one("knead2", { hands: [[2, 5], [6, 5]], fwd: 1, eyes: "down", bow: 1 });
  one("breathe", { fwd: 1, mouth: "open", bow: 1, hands: [[-5, 7], [4, 6]] });
  // the smallest boy's hands: on the waistcoat, over a bun, on it, his star set down
  one("steady", { hands: [[-5, 7], [9, -4]], fwd: 1 });
  one("reach", { hands: [[-5, 7], [9, -6]], finger: true, fwd: 1, eyes: "down" });
  one("press", { hands: [[-5, 7], [9, -2]], finger: true, fwd: 1, eyes: "down" });
  one("gHold", { hands: [[-5, 7], [8, 3]], fwd: 1 });
  one("place", { hands: [[-5, 7], [8, -3]], fwd: 1, eyes: "up" });
  // the grandfather keeps the half in his back hand; the boy eats holding his
  one("offer", { hands: [[0, 4], [8, -5]], fwd: 1, eyes: "up" });
  one("gTake", { hands: [[3, 3], [10, 5]], fwd: 1, eyes: "down" });
  one("gPick", { hands: [[3, 2], [-2, 4]], fwd: 1, eyes: "down" });
  one("gMid", { hands: [[3, 2], [4, 3]], fwd: 1 });
  one("gGive", { hands: [[3, 2], [10, 5]], fwd: 1 });
  one("taste", { hands: [[0, 4], [2, -1]], fwd: 1, mouth: "puff" });
  return P;
})();
// The crown's way in the mother's two hands, one place for both: [which way
// she faces, art px in front of her, her frame row of the crown's foot]. From
// the table, past her chest, to Lucia's head.
const CROWN_PATH = [[1, 10, 24], [1, 7, 22], [1, 3, 21], [1, 0, 20], [-1, 0, 20], [-1, 3, 18], [-1, 6, 15], [-1, 8, 12], [-1, 10, 9], [-1, 12, 8], [-1, 14, 8], [-1, 14, 9], [-1, 14, 10], [-1, 14, 11]];
const SASH_PATH = [10, 13, 16, 18]; // how far her other hand has drawn the sash round
// reach: [the far arm, the near one], the far arm behind everything
const MUM_POSES = {
  ...Object.fromEntries(CROWN_PATH.map(([, c, r], i) => [`crown${i}`, { reach: [[c + 6, r - 18], [c - 6, r - 18]], fwd: 1, eyes: r > 19 ? "down" : undefined }])),
  ...Object.fromEntries(SASH_PATH.map((far, i) => [`sash${i}`, { reach: [[far, 5], [10, 5]], fwd: 1, eyes: "down" }])),
};
// The star in the mist: its corners in art cells from its middle, drawn in
// three strokes a side; DRAW_AT is the middle in the small boy's frame.
const STAR_CELLS = [[0, -5], [2, -2], [5, -2], [3, 1], [4, 5], [0, 2], [-4, 5], [-3, 1], [-5, -2], [-2, -2], [0, -5]];
const DRAW_AT = [24, 12], STROKES = 3;
const tipOf = (i, k) => [0, 1].map((n) => DRAW_AT[n] + Math.round(STAR_CELLS[i][n] + ((STAR_CELLS[i + 1][n] - STAR_CELLS[i][n]) * k) / STROKES));
const DRAW_POSES = Object.fromEntries(STAR_CELLS.slice(1).flatMap((_, i) => [0, 1, 2, 3].map((k) => {
  const [x, y] = tipOf(i, k);
  return [`tip${i}_${k}`, { hands: [[-5, 7], [x - 14, y - 17]], finger: "right", fwd: 1, eyes: "up" }];
})));
const EXTRA = { mother: MUM_POSES, small: DRAW_POSES };
const NAMES_OF = Object.keys(POSES);
const F = Object.fromEntries([...NAMES_OF.map((n, i) => [n, i]), ...Object.values(EXTRA).flatMap((set) => Object.keys(set).map((n, i) => [n, NAMES_OF.length + i]))]);
const poseOf = (name) => POSES[name] || MUM_POSES[name] || DRAW_POSES[name];
// The clothes a variant changes: "" indoors, "cold" shawls and thick socks,
// "hot" short sleeves and bare feet, "coat" outdoors in rain and storm,
// "frost" outdoors in the cold with a shawl, "snow" the same with snow on it.
const VARIANTS = ["", "cold", "hot", "coat", "frost", "snow"];
function person(id, v, p) {
  const who = WHO[id], H = who.h + ROOMY, g = grid(SL_W, H), [P, row, col] = pen(g);
  const tip = p.tip || 0, bow = p.bow || 0, top = H - who.h - tip + bow, sh = top + HEAD, base = H - 1;
  const coat = v === "coat" || v === "frost" || v === "snow", cold = v === "cold" || v === "frost" || v === "snow", hot = v === "hot";
  const gown = who.wear === "gown", shirt = who.wear === "shirt", white = gown || shirt, boy = shirt;
  const reach = p.reach, pad = who.pad || 0;
  const skin = who.skin, hair = who.hair;
  // hair behind the shoulders
  if (who.long) for (let y = top + 2; y <= sh + 7; y++) row(7, 18, y, hair);
  // legs and feet
  const short = who.h < 20, hem = gown ? base - (cold ? 4 : 2) : shirt ? base - (short ? 2 : 3) : who.wear === "waistcoat" ? sh + 9 : base - 3;
  const step = p.step == null ? -1 : p.step;
  const feet = who.wear === "waistcoat" && step < 0 ? [8, 14] : step === 0 ? [8, 14] : step === 2 ? [10, 13] : step >= 0 ? [9, 13] : [9, 13];
  const lift = (i) => (step === 1 && i === 0) || (step === 3 && i === 1) ? 1 : 0;
  feet.forEach((x, i) => {
    const y = base - lift(i), legC = who.pyjamas ? "i" : who.wear === "waistcoat" ? "T" : boy ? "t" : skin;
    for (let j = hem + 1; j < y; j++) if (who.wear === "waistcoat" && j < hem + 3) row(9, 16, j, legC); else row(x, x + 1, j, legC);
    if (cold && white && !who.pyjamas) { row(x, x + 2, y - 1, "M"); row(x, x + 2, y - 2, "M"); }
    row(x, x + 2, y, hot ? skin : who.wear === "waistcoat" ? "K" : white ? (cold ? "N" : "a") : "K");
    if (hot) P(x + 1, y - 1, skin);
  });
  const hands = reach ? [null, reach[1]] : p.hands || AT_SIDES;
  const sleeve = coat && white ? (id === "lucia" ? "u" : boy ? "a" : "x") : who.wear === "cardigan" ? "j" : who.wear === "waistcoat" ? "w" : who.pyjamas ? "i" : "n";
  const edge = sleeve === "n" || sleeve === "w" ? "Q" : sleeve === "j" ? "J" : sleeve === "i" ? "q" : "K";
  const arms = hands.map((h) => h && [12 + h[0], sh + h[1]]);
  const limb = (put, sx, [hx, hy]) => {
    const sy = sh + 1, n = Math.max(Math.abs(hx - sx), Math.abs(hy - sy), 1);
    for (let j = 0; j <= n; j++) {
      const x = Math.round(sx + ((hx - sx) * j) / n), y = Math.round(sy + ((hy - sy) * j) / n), bare = hot && white && j > n * 0.35;
      put(x, x + 1, y, bare ? skin : sleeve);
      put(x, x + 1, y + 1, bare ? skin : edge);
    }
  };
  // the far arm of a candle held out in front goes behind the body
  if (p.thing === "candle") limb(row, 9, arms[0]);
  // the body
  const body = who.wear === "cardigan" ? "j" : who.wear === "waistcoat" ? "t" : "n";
  const skirt = who.wear === "cardigan" ? "u" : who.wear === "waistcoat" ? "T" : "n";
  const waist = sh + Math.max(4, Math.round((hem - sh) * 0.42));
  for (let y = sh; y <= hem; y++) {
    const k = y === sh ? 3 : y < waist + 2 ? 4 : gown && y > hem - 6 ? 6 : 5, low = !white && y > waist + 2;
    row(13 - k, 12 + k, y, low ? skirt : body);
    if (white) { P(13 - k, y, "g"); if (y > waist + 2) { P(11, y, "g"); P(15, y, "g"); } }
  }
  if (who.wear === "waistcoat") { col(12, sh, sh + 2, "w"); col(13, sh, sh + 3, "w"); for (let y = sh + 4; y <= waist + 2; y += 2) P(13, y, "K"); row(9, 16, hem, "a"); }
  if (who.wear === "cardigan" && !p.rear) { col(12, sh, sh + 1, "w"); col(13, sh, sh + 2, "w"); col(12, sh + 3, waist + 2, "J"); }
  if (who.tinsel) for (let x = 8; x <= 17; x++) { P(x, waist, x % 2 ? "G" : "Q"); P(x, waist + 1, x % 2 ? "Q" : "G"); }
  if (who.pyjamas) for (let y = sh; y <= hem; y++) for (let x = 8; x <= 17; x++) if (g[y][x] !== "." && x % 2) g[y][x] = "i"; else if (g[y][x] !== ".") g[y][x] = "g";
  if (coat && white) {
    const end = Math.max(waist + 5, hem - 3);
    for (let y = sh; y <= end; y++) { const k = y === sh ? 4 : y < waist + 2 ? 5 : 6; const c = id === "lucia" ? "u" : boy ? "a" : "x"; row(13 - k, 10, y, c); row(15, 12 + k, y, c); }
    if (id === "lucia") row(11, 14, waist + 1, "r");
  }
  if (cold && white && !who.pyjamas) { // a woollen shawl over the shoulders, its ends down the front
    row(8, 17, sh, "M"); row(7, 18, sh + 1, "M"); row(8, 17, sh + 2, "M"); row(10, 15, sh + 3, "M"); row(12, 13, sh + 4, "N"); P(8, sh + 3, "N"); P(17, sh + 3, "N");
  }
  // arms and hands: a sleeve from the shoulder, the forearm bare in the heat.
  // A raised arm goes behind the head, never over a face.
  const sleeveTo = (up) => arms.forEach((a, i) => {
    if (!a || (a[1] < sh) !== up || (p.thing === "candle" && !i)) return;
    limb(row, i ? 16 : 9, a);
  });
  sleeveTo(true);
  // the head
  const hd = p.fwd || 0;
  for (let y = top + 1; y < sh; y++) row(y === sh - 1 ? 10 : 9, y === sh - 1 ? 15 : 16, y, skin);
  row(10, 15, top, hair); row(9, 16, top + 1, hair);
  if (who.bald) { row(10, 15, top, skin); row(9, 16, top + 1, skin); col(9, top + 1, top + 4, hair); col(16, top + 1, top + 4, hair); row(11, 14, top, hair); }
  else { row(9, 16, top + 2, hair); P(9, top + 3, hair); P(16, top + 3, hair); col(8, top + 1, top + 4, hair); col(17, top + 1, top + 4, hair); if (hd > 0) col(9, top + 3, top + 5, hair); if (hd < 0) col(16, top + 3, top + 5, hair); }
  if (who.long) { col(8, top + 2, sh + 3, hair); col(17, top + 2, sh + 3, hair); }
  if (who.curls) { for (const [x, y] of [[9, 0], [11, -1], [13, -1], [15, -1], [16, 0], [7, 2], [18, 2], [7, 4], [18, 4], [8, 6], [17, 6], [7, 6], [18, 6]]) { P(x, top + y, hair); P(x + 1 > 18 ? x : x + 1, top + y, hair); P(x, top + y + 1, hair); } row(9, 16, top, hair); }
  if (who.plaits) for (const x of [8, 16]) for (let y = top + 4; y <= sh + 5; y++) { P(x + ((y % 2) ? 1 : 0), y, hair); P(x + ((y % 2) ? 0 : 1), y, "l"); if (y === sh + 5) row(x, x + 1, y, "r"); }
  if (who.bun) { row(7, 9, top + 1, hair); row(7, 9, top + 2, hair); row(7, 9, top + 3, hair); }
  if (who.tinsel) for (let x = 9; x <= 16; x++) P(x, top + 1, x % 2 ? "G" : "n");
  const ex = [11 + hd, 14 + hd], ey = top + (p.eyes === "up" ? 3 : p.eyes === "down" && !who.bald ? 5 : 4);
  for (const x of ex) P(x, ey, "K");
  if (p.eyes === "up") for (const x of ex) P(x, ey + 1, "n");
  const my = top + 6, m = p.mouth;
  if (m === "open") { row(12 + hd, 13 + hd, my, "K"); row(12 + hd, 13 + hd, my + 1, "d"); if (who.gap) { P(11 + hd, my, "n"); P(14 + hd, my, "n"); } }
  else if (m === "puff") { row(12 + hd, 13 + hd, my, "d"); col(8, top + 4, top + 6, skin); col(17, top + 4, top + 6, skin); row(10, 11, my - 1, "p"); row(14, 15, my - 1, "p"); }
  else row(12 + hd, 13 + hd, my, "d");
  if (who.id === "grandpa") row(11 + hd, 14 + hd, my - 1, "G");
  if (v === "snow") { row(10, 15, top - 1, "z"); row(9, 16, top, "n"); row(6, 8, sh + 1, "n"); row(17, 19, sh + 1, "n"); row(6, 8, sh, "z"); row(17, 19, sh, "z"); }
  if (p.rear) { // the back of the head: hair all over, a sliver of cheek on the side turned to
    for (let y = top + 3; y < sh - 1; y++) row(9, 15, y, hair);
    row(16, 16, top + 3, hair);
    for (let y = top + 4; y <= top + 5; y++) P(16, y, skin);
    if (who.bun) { row(10, 14, top + 3, "N"); row(10, 14, top + 6, "N"); col(9, top + 4, top + 5, "N"); col(15, top + 4, top + 5, "N"); row(10, 14, top + 4, hair); row(10, 14, top + 5, hair); }
  }
  sleeveTo(false);
  // what the hands hold from the scene's first to its last picture
  if (p.thing === "candle") {
    const [hx, hy] = arms[1];
    for (let y = hy - 4; y <= hy + 5; y++) { P(hx, y, "n"); P(hx + 1, y, "c"); }
    row(hx - 2, hx + 3, hy - 2, "c"); row(hx - 1, hx + 2, hy - 1, "z"); // a paper cup of a ring
    row(hx, hx + 1, hy - 5, "O"); row(hx, hx + 1, hy - 6, "y"); P(hx, hy - 7, "y");
  }
  if (p.thing === "star") {
    const [hx, hy] = arms[p.starHand != null ? p.starHand : 1];
    col(hx + 1, hy - 4, hy + 3, "a");
    ["....y....", "...yhy...", "yyyyhyyyy", ".yhhhhhy.", "..yhhhy..", "..yhyhy..", ".yy...yy."].forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") P(hx - 3 + i, hy - 11 + j, c); }));
  }
  if (p.thing === "tray") {
    const y = sh + 2;
    row(14, 25, y + 1, "l"); row(14, 25, y + 2, "a");
    for (const x of [14, 18, 22]) { row(x, x + 3, y, "h"); row(x, x + 3, y - 1, "h"); row(x + 1, x + 2, y - 2, "y"); P(x + 1, y - 1, "K"); P(x + 2, y - 1, "K"); }
  }
  if (p.joined) { // palms together at the chest, a dark line round them
    for (let y = sh + 1; y <= sh + 4; y++) { P(11, y, "K"); row(12, 13, y, skin); P(14, y, "K"); }
    row(12, 13, sh, "K"); row(12, 13, sh + 5, "K"); P(13, sh + 3, "p"); P(13, sh + 4, "p");
  } else for (const a of arms) if (a) { row(a[0], a[0] + 1, a[1], skin); row(a[0], a[0] + 1, a[1] + 1, skin); }
  // a finger out: under the hand (to press) or ahead of it (to draw)
  if (p.finger === "right") P(arms[1][0] + 2, arms[1][1], skin);
  else if (p.finger) P(arms[1][0], arms[1][1] + 2, skin);
  if (!pad) return out(g);
  // a wider frame for hands that go further than the body is wide
  const wide = grid(SL_W + 2 * pad, H), [PW, rowW] = pen(wide);
  if (reach) {
    const far = [12 + reach[0][0] + pad, sh + reach[0][1]];
    limb(rowW, 9 + pad, far);
    rowW(far[0], far[0] + 1, far[1], skin); rowW(far[0], far[0] + 1, far[1] + 1, skin);
  }
  g.forEach((r, y) => r.forEach((c, x) => { if (c !== ".") PW(x + pad, y, c); }));
  if (p.finger === "right") PW(arms[1][0] + 2 + pad, arms[1][1], skin);
  return out(wide);
}
WHO.grandpa.id = "grandpa";
WHO.pyjama = { ...WHO.small, pyjamas: true };
const SHEETS = Object.fromEntries(Object.keys(WHO).flatMap((id) => VARIANTS.map((v) => [`${id}_${v}`, [...NAMES_OF, ...Object.keys(EXTRA[id] || {})].map((n) => person(id, v, poseOf(n)))])));

// ---- things
// The crown: a ring of leaves with seven candles, tall and short by turns;
// frame n has n of them lit, the far ones first.
const CANDLE_TOPS = [4, 2, 3, 2, 3, 2, 4];
const crownRows = (lit) => {
  const g = grid(13, 8), [P, row] = pen(g);
  for (let i = 0; i < 7; i++) {
    const x = i * 2, t = CANDLE_TOPS[i];
    for (let y = t; y <= 5; y++) P(x, y, "n");
    if (i >= 7 - lit) { P(x, t - 1, "y"); P(x, t - 2, "O"); }
    else P(x, t - 1, "a");
  }
  row(0, 12, 6, "L"); row(1, 11, 7, "L");
  for (let x = 1; x < 13; x += 2) { P(x, 6, "e"); P(x, 5, "L"); }
  return out(g);
};
const SASH = [["rrrrrrrrrr", "drrrrrrrrr", "rr........", "rr........", "rr........", "r........."]];
const BUN = [[".yyy.", "yhKhy", "hhhhh", ".HHH."]];
const PLAIN_BUN = [[".yyy.", "yhhhy", "hhhhh", ".HHH."]]; // its raisin is drawn apart
const BIG_BUN = [[".yyyy.", "yhhhhy", "yhKKhy", "hhhhhh", ".HHHH."]];
const HALF_BIG = [["yy..", "hhy.", "hKhy", "HHH."]];
const HALF_SMALL = [[".y.", "yh.", "hh.", ".H."]];
const RAISIN = [["KK", "KK"]];
const PRINT = [["y.y", "yyy", ".yy"]];
const DOUGH = [["...yyyy....", ".yyhhhyyy..", "yhhhhhhhhy.", "hhhhhhhhhhy"], ["...........", "...........", ".yyyyyyyyy.", "yhhhhhhhhhy"]];
const RAW = [[".yy..", "yhhy.", "hhhhh"]];
const FULL_TRAY = [["..yy..yy..yy..yy..", ".yhhyyhhyyhhyyhhy.", ".hKhhhKhhhKhhhKhh.", "aaaaaaaaaaaaaaaaaa", ".aaaaaaaaaaaaaaaa."]];
const plateOf = (n) => {
  const g = grid(18, 6), [, row] = pen(g);
  row(0, 17, 4, "n"); row(2, 15, 5, "g");
  let rows = out(g);
  for (let i = 0; i < n; i++) rows = stamp(rows, BUN[0].slice(0, 4), 1 + i * 4, 0);
  return rows;
};
const LAMP = [["..O..", "..y..", ".ggg.", ".gyg.", "..a..", ".aaa."], ["..t..", ".....", ".ggg.", ".ggg.", "..a..", ".aaa."]];
const MATCH = (k) => { // from the hand, low on the right, up to candle k's tip
  const x = k * 2, g = grid(16, 12);
  line(g, 15, 11, x, 2, "l"); line(g, 15, 10, x + 1, 2, "a"); px(g, x, 1, "y"); px(g, x, 0, "O"); px(g, x, 2, "r");
  return out(g);
};
const HANDCANDLE = [[".O.", ".y.", ".y.", "QnQ", "QnQ", "QnQ", "QnQ", "hhh", "QnQ"]];
const GSTAR = [[".....y.....", "....yhy....", "....yhy....", "yyyyyhyyyyy", ".yhhhhhhhy.", "..yhhhhhy..", "..yhhyhhy..", ".yhy...yhy.", ".y...a...y.", ".....a.....", ".....a.....", ".....a.....", ".....a.....", ".....a.....", ".....a....."]];
const HANDS = [["ss....ss", "ss....ss"]];
const GRIP = [["ss", "ss"]]; // a hand laid over what it holds
const STOOL = [["llllllllllllllllllll", "aaaaaaaaaaaaaaaaaaaa", ".a................a.", ".a................a.", ".aaaaaaaaaaaaaaaaaa."]]; // long enough to step along
const TABLE = [(() => {
  const g = grid(32, 12), [P, row] = pen(g);
  row(0, 31, 0, "c"); row(0, 31, 1, "n");
  for (let y = 2; y <= 8; y++) row(1, 30, y, "c");
  row(1, 30, 6, "r"); row(1, 30, 8, "r");
  for (let x = 4; x < 30; x += 6) P(x, 9, "c");
  for (let y = 9; y <= 11; y++) { row(3, 4, y, "a"); row(27, 28, y, "a"); }
  return out(g);
})()];
const NOTE = [["...yy.", "...y.y", "...y..", ".yyy..", "yyyy..", ".yy..."]];
const PUFF = [[".zzz..", "znnnz.", ".znnnz", "..zzz."]];
const BRANCH = [["..........a...", "a....a...a....", ".a....a.a...a.", "..aa...aa..a..", "....aaaaaaa...", "........aaaaaa", ".......a...aaa"]];
const CURTAIN = [["mmmmmm", "mxmmxm", "mxmmxm", "mxmmxm", "mxmmxm", "mxmmxm", ".mxxm.", "mxmmxm", "mxmmxm", "mxmmxm", "mxmmxm", "mxmmxm", "mxmmxm", "mxmmxm", "mxmmxm", "mxmmxm"]];
const FROST = [["nnnnnnn.", "nnzznz..", "nzzz....", "nnz.....", "nz......", "nnz.....", "n.......", "........"]];
const art = (frames, o) => ({ frames, pal: SL_PAL, ...o });
const bare = (frames) => art(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.entries(SHEETS).map(([n, f]) => [n, art(f)])),
  crown: art(Array.from({ length: 8 }, (_, n) => crownRows(n)), { pal: { ...SL_PAL, o: "#55657f" } }),
  sash: bare(SASH), bun: art(BUN), plainBun: art(PLAIN_BUN), grip: art(GRIP), bigBun: art(BIG_BUN), halfBig: art(HALF_BIG), halfSmall: art(HALF_SMALL), raisin: bare(RAISIN),
  print: bare(PRINT), dough: art(DOUGH), raw: art(RAW), tray: art(FULL_TRAY), plate4: art([plateOf(4)]), plate1: art([plateOf(1)]),
  lamp: art(LAMP), ...Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((k) => [`match${k}`, bare([MATCH(k)])])),
  candle: art(HANDCANDLE), gstar: art(GSTAR), stool: art(STOOL), hands: art(HANDS), table: art(TABLE), note: art(NOTE), puff: bare(PUFF),
  branch: bare(BRANCH), curtain: art(CURTAIN), frost: bare(FROST),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure)
// The scenes of the part of the day, in their order (the first opens).
function sceneOf(ctx) {
  if (smallHours(ctx)) return ["dough"];
  return ({ dawn: ["crown", "enter"], morning: ["enter", "buns"], afternoon: ["crumbs"], dusk: ["window"], night: ["window"] })[ctx.phase] || ["enter", "buns"];
}
function planOf(ctx) {
  const f = ctx.family, hot = ctx.band === "hot" || (ctx.temperature != null && ctx.temperature >= 25);
  const freezing = ctx.band === "freezing", storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, snow = f === "snow";
  const windy = windOf(ctx) === 2;
  // the pane and, under it, what the people wear indoors and out
  const pane = rain ? "rain" : snow ? "snow" : f === "fog" ? "fog" : windy ? "wind" : "clear";
  const indoor = freezing ? "cold" : hot ? "hot" : "";
  const outdoor = snow ? "snow" : freezing ? "frost" : rain ? "coat" : hot ? "hot" : "";
  return { pane, storm, branch: storm || windy, frost: freezing, open: hot && !rain && !snow, indoor, outdoor, breath: freezing, close: storm };
}
// Which scene this sequence plays: the crown once at dawn; enter and buns in turn in the morning.
function turnOf(ctx, seen = {}) {
  const list = sceneOf(ctx);
  if (list[0] === "crown") return seen.crowned ? "enter" : "crown";
  return list[(seen.morning || 0) % list.length];
}
// The buns on the table by the part of the day.
const bunsOf = (ctx) => (smallHours(ctx) ? "dough" : ctx.phase === "afternoon" ? "plate4" : ctx.phase === "dusk" || ctx.phase === "night" ? "plate1" : "tray");

// ---- the room
const ROOM_H = 88, ROOM_MAX = 340;
const winAt = (W) => ({ x: Math.round(W * 0.4 / 2) * 2 - 32, w: 64, y: 8, h: 62 }); // y from the top; sill at y + h
const SKY = { dough: "#141d3a", crown: "#2c3a66", enter: "#3d4c7c", buns: "#8ea6cc", crumbs: "#56648c", window: "#232c52" };
const box2 = (x, y, w, h, bg, extra = "", attrs = "") => `<div ${attrs} style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${w}px;height:${h}px;background:${bg};${extra}"></div>`;
function paneHtml(d, W) {
  const S = sprites(), P = d.P, V = winAt(W);
  let h = box2(0, 0, V.w, V.h, P.pane === "fog" ? "#c3cbd4" : P.pane === "rain" || P.pane === "snow" ? (d.scene === "buns" || d.scene === "crumbs" ? "#8793a8" : "#2f3a58") : SKY[d.scene]);
  if (P.pane === "clear" && (d.scene === "dough" || d.scene === "window" || d.scene === "crown")) for (const [x, y] of [[10, 8], [46, 14], [30, 6]]) h += box2(x, y, 2, 2, "#fff6c0");
  if (P.branch) h += imgHtml(S.branch, V.w - S.branch.w, 6, { cls: "sl-branch", style: "transform-origin:100% 80%" });
  if (P.pane === "rain") for (let i = 0; i < 12; i++) h += box2((i * 23) % (V.w - 4) + 2, (i * 17) % (V.h - 12), 2, 7, "#bfe0ff", "", `class="sl-drop" data-i="${i}"`);
  if (P.pane === "snow") for (let i = 0; i < 16; i++) h += box2((i * 29) % (V.w - 4) + 2, (i * 13) % V.h, 4, 4, "#fff", "border-radius:1px", `class="sl-flake" data-i="${i}"`);
  if (P.frost) h += imgHtml(S.frost, 0, 0) + imgHtml(S.frost, V.w - S.frost.w, 0, { style: "transform:scaleX(-1)" }) + imgHtml(S.frost, 0, V.h - S.frost.h, { style: "transform:scaleY(-1)" }) + imgHtml(S.frost, V.w - S.frost.w, V.h - S.frost.h, { style: "transform:scale(-1,-1)" });
  return h;
}
function roomHtml(d, W, H) {
  const S = sprites(), P = d.P, V = winAt(W), s = d;
  const wall = box2(0, 0, W, H, "#7f9a8e", "border-top:4px solid #5b4332;box-sizing:border-box")
    + Array.from({ length: Math.floor(W / 14) }, (_, i) => box2(i * 14 + 6, 4, 2, H - 24, "#76918a")).join("")
    + box2(0, H - 14, W, 14, "#6b4a36", "border-top:2px solid #4a3125;box-sizing:border-box");
  // the door at the left end: a frame, and the leaf or the dim hall behind it
  const door = box2(4, H - 68, 40, 68, "#4a3125")
    + box2(8, H - 64, 32, 64, "#8a5a3a", "border:2px solid #5b3a25;box-sizing:border-box", `data-shut`)
    + box2(14, H - 56, 20, 20, "#9a6844", "", `data-shut`) + box2(14, H - 30, 20, 22, "#9a6844", "", `data-shut`) + box2(34, H - 34, 3, 4, "#f0b62f", "", `data-shut`)
;
  const hall = box2(8, H - 64, 32, 64, "linear-gradient(90deg,rgba(255,196,110,.55),rgba(255,210,130,.8))", `opacity:${s.door ? 1 : 0}`, `data-k="door"`);
  // the window: the pane, its bars, the sill, a curtain at each side
  const bars = P.open
    ? [[V.x - 14, 14, "100% 50%"], [V.x + V.w, -14, "0 50%"]].map(([x, deg, o]) => box2(x, V.y, 14, V.h, "#dff0fb", `border:3px solid #f4ead2;box-sizing:border-box;transform-origin:${o};transform:skewY(${deg}deg)`)
      + box2(x, V.y + 29, 14, 3, "#f4ead2", `transform-origin:${o};transform:skewY(${deg}deg)`)).join("")
    : box2(V.x + V.w / 2 - 1, V.y, 2, V.h, "#e9dfc8") + box2(V.x, V.y + 24, V.w, 2, "#e9dfc8");
  const win = `<div class="sl-pane" style="position:absolute;left:${V.x}px;top:${V.y}px;width:${V.w}px;height:${V.h}px;overflow:hidden">${paneHtml(d, W)}</div>`
    + box2(V.x - 2, V.y - 2, V.w + 4, V.h + 4, "transparent", "border:2px solid #e9dfc8;box-sizing:border-box") + bars
    + imgHtml(S.curtain, V.x - S.curtain.w - (P.open ? 16 : 0), V.y - 4, { cls: "sl-curtain", style: "transform-origin:50% 0;height:" + (V.h - 4) + "px" })
    + imgHtml(S.curtain, V.x + V.w + (P.open ? 16 : 0), V.y - 4, { cls: "sl-curtain", style: "transform-origin:50% 0;height:" + (V.h - 4) + "px" });
  // the dark: everything but the pane a deep blue, the pane a little lighter
  const dark = `<div data-k="dark" style="position:absolute;inset:0;opacity:${s.dark ? 1 : 0}">`
    + box2(0, 0, V.x, H, "rgba(9,12,32,.74)") + box2(V.x + V.w, 0, W - V.x - V.w, H, "rgba(9,12,32,.74)") + box2(V.x, 0, V.w, V.y, "rgba(9,12,32,.74)") + box2(V.x, V.y + V.h, V.w, H - V.y - V.h, "rgba(9,12,32,.74)") + box2(V.x, V.y, V.w, V.h, "rgba(9,12,32,.3)") + `</div>`;
  const sill = box2(V.x - 6, V.y + V.h, V.w + 12, 5, "#e9dfc8") + (P.pane === "snow" ? box2(V.x - 4, V.y + V.h - 5, V.w + 8, 6, "#fff", "border-radius:4px 4px 0 0;border-top:1px solid #b9c8dc") : "");
  // what the evening puts at the window
  const lit = `<div data-k="candle" style="position:absolute;left:${V.x + CANDLE_AT - 5}px;top:${V.y + V.h - S.candle.h + 2}px;opacity:${s.candle ? 1 : 0}">`
    + (P.pane === "fog" ? box2(-9, -8, 22, 22, "rgba(255,226,150,.8)", "border-radius:50%") : steadyGlowHtml(34, 5, 4, { bg: "radial-gradient(circle,rgba(255,205,110,.65) 0%,rgba(255,185,90,.25) 45%,rgba(255,170,80,0) 70%)" }))
    + imgHtml(S.candle, 0, 0) + `</div>`;
  const lean = `<div data-k="star" style="position:absolute;left:${V.x + STAR_AT - S.gstar.w / 2}px;top:${V.y + V.h - S.gstar.h + 2}px;opacity:${s.star ? 1 : 0};transform:rotate(4deg);transform-origin:50% 100%">${imgHtml(S.gstar, 0, 0)}</div>`;
  const M = mistAt(W);
  const mist = `<div data-k="mist" style="position:absolute;left:${M.x - 14}px;top:${M.y - 14}px;width:28px;height:28px;border-radius:9px;background:rgba(232,240,250,.82);opacity:${s.mist ? 1 : 0}"></div>`
    + STAR_CELLS.slice(1).map(([x1, y1], i) => {
      const [x0, y0] = STAR_CELLS[i], len = Math.round(Math.hypot(x1 - x0, y1 - y0) * 2);
      return `<div data-line="${i}" data-len="${len}" style="position:absolute;left:${M.x + x0 * 2}px;top:${M.y + y0 * 2 - 1}px;width:${len}px;height:2px;background:#2c3a66;transform-origin:0 50%;transform:rotate(${Math.atan2(y1 - y0, x1 - x0)}rad);opacity:${(s.lines || 0) > i ? 1 : 0}"></div>`;
    }).join("");
  return wall + door + win + dark + hall + sill + mist + lean + lit + `<div data-k="reflect" style="position:absolute;left:${V.x}px;top:${V.y}px;width:${V.w}px;height:${V.h}px;overflow:hidden;opacity:${s.reflect ? 0.45 : 0}">${s.reflect || ""}</div>`;
}
const CANDLE_AT = 57, STAR_AT = 43; // the candle's middle and the leaned star's, from the pane's left edge
const mistAt = (W) => ({ x: winAt(W).x + 24, y: 57 }); // the finger of the boy 23 px before it reaches it
function liven(run, d, el) {
  const forever = (e, kf, ms, delay = 0, o = {}) => run.fx(e, kf, { duration: ms, iterations: Infinity, delay: -delay, ...o });
  el.querySelectorAll(".sl-drop").forEach((e) => forever(e, [{ transform: "translateY(-8px)", opacity: 0.2 }, { transform: "translateY(6px)", opacity: 1 }, { transform: "translateY(22px)", opacity: 0.2 }], 1500, +e.dataset.i * 190));
  el.querySelectorAll(".sl-flake").forEach((e) => forever(e, [{ transform: "translate(0,-10px)", opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: "translate(5px,26px)", opacity: 0 }], 3200, +e.dataset.i * 240));
  const P = d.P;
  el.querySelectorAll(".sl-branch").forEach((e) => forever(e, P.storm ? [{ transform: "rotate(-16deg)" }, { transform: "rotate(14deg)" }] : [{ transform: "rotate(-5deg)" }, { transform: "rotate(5deg)" }], P.storm ? 620 : 1900, 0, { direction: "alternate", easing: "ease-in-out" }));
  if (P.branch) el.querySelectorAll(".sl-curtain").forEach((e, i) => forever(e, [{ transform: "rotate(0deg)" }, { transform: `rotate(${i && d.scene === "window" ? -8 : 8}deg)` }], 1700, 0, { direction: "alternate", easing: "ease-in-out" }));
}
function roomOn(run, card, P, scene) {
  const W = Math.min(ROOM_MAX, Math.round(card.width) - 6);
  const d = run.decorate({
    id: "sl-room", zone: "centre-top", w: W, h: ROOM_H, inset: 3, sink: 2,
    pick: (cards) => cards.filter((c) => c.el === card.el),
    draw: (box) => { box.el.innerHTML = roomHtml(box.data, W, ROOM_H); liven(run, box.data, box.el); },
    data: { P, scene },
  });
  return { d, W };
}

// ---- the people on stage
const SPEED = 30;
// A scene's stage: C the cast, at(x) a place on the floor (x from the room's or the leg's left end).
function stage(X, C, floor) {
  const S = sprites(), { run, P } = X;
  const T = { C, S, floor, run, P, X };
  // a person, faded in standing at x
  T.person = (id, x, pose, d = 1, o = {}) => {
    const sp = S[`${id}_${o.v != null ? o.v : P.indoor}`];
    const a = C.actor(sp, WHO[id].name);
    a.id = id;
    a.el.style.zIndex = String(o.z || 10);
    C.place(a, x, floor, d);
    C.pose(a, F[pose], d);
    a.f = pose;
    run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: o.fade || 500 });
    return a;
  };
  T.pose = (a, pose, d = a.d) => { a.f = pose; C.pose(a, F[pose], d); };
  // walking: frames base0…base3, then `end`
  T.walk = async (a, x, base, end, speed = SPEED) => {
    const d = Math.sign(x - a.x) || a.d, x0 = a.x, ms = (Math.abs(x - x0) / speed) * 1000;
    if (ms > 30) {
      C.pose(a, { from: F[`${base}0`], n: 4, ms: 900 }, d);
      a.x = x;
      if (!(await C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], ms))) return false;
    }
    T.pose(a, end, d);
    return true;
  };
  // a thing: its picture's bottom middle at (x, y)
  T.thing = (name, x, y, z = 30, f = 0) => {
    const a = C.actor(S[name], `sl-${name}`);
    a.el.style.zIndex = String(z);
    C.place(a, x, y, 1);
    C.pose(a, f, 1);
    run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
    return a;
  };
  T.put = (t, x, y, ms) => {
    if (!ms) { C.place(t, x, y); return Promise.resolve(!C.halted); }
    const from = C.at(t, t.x, t.y);
    t.x = x; t.y = y;
    return C.move(t.el, [from, C.at(t, x, y)], ms);
  };
  T.gone = (t) => { run.fx(t.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" }).finished.then(() => t.el.remove(), () => {}); };
  // where a hand of a's pose is: the middle of its bottom edge
  T.hand = (a, pose = a.f, i = 1) => {
    const [dx, dy] = (poseOf(pose).hands || AT_SIDES)[i], who = WHO[a.id], H = who.h + ROOMY;
    const sh = H - who.h - (poseOf(pose).tip || 0) + (poseOf(pose).bow || 0) + HEAD;
    return { x: a.x + a.d * dx * 2, y: a.y - (H - 1 - sh - dy) * 2 + 2 };
  };
  // the outstretched finger's end under the hand: the middle of its bottom edge
  T.tip = (a, pose) => { const h = T.hand(a, pose); return { x: h.x - a.d, y: h.y + 2 }; };
  // a pose, and a thing in that hand with it
  T.carry = (a, pose, t, d = a.d, o = {}) => {
    T.pose(a, pose, d);
    const h = T.hand(a, pose, o.i != null ? o.i : 1);
    return T.put(t, h.x + (o.dx || 0) * a.d, h.y + (o.dy || 0));
  };
  // Lucia's sash and crown, pinned on her body
  T.sash = (a) => run.wear(a.el, S.sash, (8 + 1) * 2 - 2, (ROOMY + HEAD + 5 + 1) * 2 - 2, "sash");
  T.headTop = (a) => a.y - (WHO[a.id].h - 1) * 2;
  T.crownOn = (a, lit = 7) => {
    const sp = S.crown, x = a.w / 2 - sp.w / 2, y = (ROOMY + 2) * 2 - sp.h;
    const el = wearFrame(a.el, sp, x, y, "crown", lit);
    a.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(56, a.w / 2, y + 6, { attrs: "data-light", bg: "radial-gradient(circle,rgba(255,206,110,.6) 0%,rgba(255,185,90,.24) 45%,rgba(255,170,80,0) 70%)" }));
    return el;
  };
  T.light = (a) => a.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(24, 47, 30, { attrs: "data-light", bg: "radial-gradient(circle,rgba(255,206,110,.6) 0%,rgba(255,185,90,.2) 45%,rgba(255,170,80,0) 70%)" }));
  T.where = (a) => (actorAt(a.el) || a).x;
  T.note = (a, i) => { if (a.el.isConnected) rise(run, run.stage, S.note, T.where(a) + a.d * (8 + (i % 2) * 4), T.headTop(a) + 14, { up: 20, ms: 1400, dx: a.d * 6 }); };
  T.breath = (a) => { if (a.el.isConnected) rise(run, run.stage, S.puff, T.where(a) + a.d * 15, T.headTop(a) + 19, { up: 7, ms: 1100, dx: a.d * 7 }); };
  return T;
}
const all = (list) => Promise.all(list).then((r) => r.every(Boolean));

// ---- the room's scenes
function roomKit(T, R) {
  const { d, W } = R, { C, S, run, floor } = T;
  const box = () => [...d.boxes.values()][0];
  const x0 = box() ? box().x : 0;
  const K = { W, at: (x) => x0 + x, V: winAt(W), y: (fromFloor) => floor + 2 - fromFloor };
  // change the room: kept in the decoration's data, faded where it is seen
  K.set = (k, v, ms = 700) => {
    const was = d.data[k];
    d.data[k] = v;
    const b = box(), el = b && b.el.querySelector(`[data-k="${k}"]`);
    if (!el) return;
    if (k === "reflect") el.innerHTML = v || "";
    const to = k === "reflect" ? (v ? 0.45 : 0) : v ? 1 : 0, from = +el.style.opacity;
    el.style.opacity = String(to);
    if (!!was !== !!v) run.fx(el, [{ opacity: from }, { opacity: to }], { duration: ms });
  };
  // the star so far: line i drawn to the share f of its length
  K.line = (i, f) => {
    d.data.lines = i + 1;
    const b = box(), e = b && b.el.querySelector(`[data-line="${i}"]`);
    if (!e) return;
    e.style.opacity = "1";
    e.style.width = `${e.dataset.len * f}px`;
  };
  K.tableX = W - 34;
  K.topY = 26; // the table top above the floor
  // the table with what lies on it by the part of the day
  K.table = (buns, crown) => {
    const t = T.thing("table", K.at(K.tableX), floor, 20), put = {};
    const y = K.y(K.topY - 2);
    if (buns === "tray") put.buns = T.thing("tray", K.at(K.tableX + 6), y, 22);
    else if (buns && buns !== "dough") put.buns = T.thing(buns, K.at(K.tableX + 8), y, 22);
    if (crown) put.crown = T.thing("crown", K.at(K.tableX - 20), y, 23, 0);
    put.t = t;
    return put;
  };
  return K;
}

async function dough(T, K) {
  const { C, S, run, floor } = T;
  const y = K.y(K.topY - 2);
  const table = K.table("dough", false);
  // the small lamp
  const lamp = T.thing("lamp", K.at(K.tableX + 28), y, 22);
  table.t.el.insertAdjacentHTML("beforeend", steadyGlowHtml(70, table.t.w / 2 + 28, -4, { bg: "radial-gradient(circle,rgba(255,206,110,.55) 0%,rgba(255,185,90,.2) 45%,rgba(255,170,80,0) 70%)" }));
  K.set("dark", 1, 1);
  const gp = T.person("grandpa", K.at(K.tableX + 8), "knead", 1, { z: 10 });
  const lump = T.thing("dough", K.at(K.tableX + 18), y, 24), fists = T.thing("hands", gp.x + 6, y - 6, 27);
  const onDough = (pose) => { const a = T.hand(gp, pose, 0), b = T.hand(gp, pose, 1); fists.el.style.opacity = pose ? "1" : "0"; T.put(fists, (a.x + b.x) / 2, Math.max(a.y, b.y)); };
  T.thing("stool", K.at(K.tableX - 29), floor, 21);
  const buns = [K.tableX - 4, K.tableX - 14, K.tableX - 24].map((x) => T.thing("raw", K.at(x), y, 24));
  const kneading = async (n) => {
    for (let i = 0; i < n; i++) {
      T.pose(gp, i % 2 ? "knead2" : "knead", 1);
      onDough(gp.f);
      C.pose(lump, i % 2);
      if (!(await C.wait(420))) return false;
    }
    T.pose(gp, "knead", 1);
    onDough("knead");
    C.pose(lump, 0);
    return true;
  };
  const boy = T.person("pyjama", K.at(24), "stand", 1, { z: 26, v: "" });
  const up = floor - 9, along = async (x, ms) => {
    const ok = await C.move(boy.el, [C.at(boy, boy.x, boy.y), C.at(boy, x, boy.y)], ms);
    boy.x = x;
    return ok;
  };
  await $(all([kneading(14), (async () => {
    if (!(await T.walk(boy, K.at(K.tableX - 56), "walk", "fwd", 34))) return false;
    // up on to the stool
    if (!(await C.jump(boy, K.at(K.tableX - 40), up, 16, F.high, 600))) return false;
    T.pose(boy, "fwd", 1);
    if (!(await C.wait(200))) return false;
    return along(K.at(K.tableX - 18), 900);
  })()]));
  // a floury hand against the waistcoat to steady himself
  fists.el.style.opacity = "0";
  T.pose(gp, "stand", 1);
  T.pose(boy, "steady", 1);
  await $(C.wait(900));
  run.wear(gp.el, S.print, 22, 40, "print");
  await $(C.wait(1100));
  T.pose(boy, "hold", 1);
  T.pose(gp, "knead", 1);
  fists.el.style.opacity = "1";
  // one raisin pressed into each bun: the finger ends on it, the raisin stays
  const raisin = T.thing("raisin", T.hand(boy).x + 2, T.hand(boy).y - 2, 31);
  const under = (pose) => { const t = T.tip(boy, pose); T.pose(boy, pose, 1); T.put(raisin, t.x, t.y + 2); };
  const inFingers = () => { T.pose(boy, "hold", 1); const h = T.hand(boy); T.put(raisin, h.x + 2, h.y - 2); raisin.el.style.opacity = "1"; };
  for (let i = 0; i < 3; i++) {
    await $(along(buns[i].x - 17, 350));
    inFingers();
    await $(C.wait(500));
    under("reach");
    await $(kneading(1));
    under("press");
    await $(C.wait(700));
    const left = T.thing("raisin", raisin.x, raisin.y, 25);
    left.el.getAnimations().forEach((a) => a.finish());
    raisin.el.style.opacity = "0";
    await $(C.wait(300));
    T.pose(boy, "reach", 1);
    await $(C.wait(300));
  }
  // and one into his own mouth
  inFingers();
  await $(C.wait(800));
  T.pose(boy, "mouthful", 1);
  const h = T.hand(boy);
  T.put(raisin, h.x + 2, h.y - 2);
  await $(C.wait(800));
  raisin.el.style.opacity = "0";
  for (let i = 0; i < 3; i++) {
    T.pose(boy, "open");
    await $(C.wait(260));
    T.pose(boy, "mouthful");
    await $(C.wait(300));
  }
  T.pose(gp, "stand", 1);
  fists.el.style.opacity = "0";
  await $(C.wait(1500));
  fists.el.style.opacity = "1";
  await $(kneading(6));
  return true;
}

// The row before the window: Lucia nearest the table, the others behind her.
function rowOf(T, K, close, front = K.W - 80) {
  const order = close ? ["lucia", "small", "curls", "plaits", "big"] : ["lucia", "curls", "plaits", "small", "big"];
  // wide enough that no flame or star comes to the next one's hair
  const gap = close ? [0, 44, 56, 42, 40] : [0, 40, 42, 32, 44];
  const k = Math.min(1, (front - 24) / gap.reduce((a, b) => a + b));
  let x = front;
  return order.map((id, i) => ({ id, x: K.at((x -= Math.round(gap[i] * k))) }));
}
const KIND = { lucia: "h", curls: "c", plaits: "c", small: "b", big: "s" };

async function crownScene(T, K, D) {
  const { C, S, run, floor, P } = T;
  const table = K.table("tray", true), crown = table.crown;
  const L = K.W - 102;
  const lu = T.person("lucia", K.at(L), "fwd", 1, { z: 11 });
  const others = rowOf(T, K, P.close, L).slice(1).map(({ id, x }) => T.person(id, x, `${KIND[id]}Stand`, 1, { z: 10 }));
  for (const a of others) if (KIND[a.id] === "c") T.light(a);
  const small = others.find((a) => a.id === "small");
  T.person("grandpa", K.at(K.tableX + 12), "stand", -1, { z: 8 });
  const mum = T.person("mother", K.at(L + 28), "stand", -1, { z: 9 });
  await $(C.wait(900));
  // her two hands, drawn over what they hold
  const grips = [0, 1].map(() => T.thing("grip", mum.x, floor, 31));
  const grip = (i, x, y) => { T.put(grips[i], x, y); };
  const let_go = () => grips.forEach((g) => { g.el.style.opacity = "0"; });
  // the sash round her waist: drawn from one hand to the other, and tied
  let sash = null;
  const tie = (i, ms) => {
    const far = mum.x - SASH_PATH[i] * 2;
    T.pose(mum, `sash${i}`, -1);
    grip(0, far, floor - 24);
    grip(1, mum.x - 20, floor - 24);
    if (sash) sash.style.clipPath = i === SASH_PATH.length - 1 ? "" : `inset(0 0 0 ${Math.max(0, far - (lu.x - 12))}px)`;
    return C.wait(ms);
  };
  await $(tie(0, 500));
  sash = T.sash(lu);
  for (let i = 0; i < SASH_PATH.length; i++) await $(tie(i, 550));
  for (const i of [2, 3, 2, 3]) await $(tie(i, 300));
  let_go();
  T.pose(mum, "stand", 1);
  await $(C.wait(700));
  // the crown off the table and on to her head, a hand at each side of it
  const hold = (i) => {
    const [d, c, r] = CROWN_PATH[i], y = floor - (35 - r) * 2;
    T.pose(mum, `crown${i}`, d);
    T.put(crown, mum.x + d * c * 2, y);
    grips.forEach((g, n) => { g.el.style.opacity = "1"; grip(n, mum.x + d * (c + (n ? -6 : 6)) * 2, y); });
  };
  hold(0);
  await $(C.wait(900));
  for (let i = 1; i < CROWN_PATH.length; i++) {
    if (i === 1) T.pose(small, "bPuff"); // he holds his breath from the lift to the last candle
    if (i === CROWN_PATH.length - 4) T.pose(lu, "up", 1);
    hold(i);
    await $(C.wait(i === 10 ? 800 : 320));
  }
  diaryMark(D, "crowned");
  await $(C.wait(1600));
  let_go();
  T.pose(mum, "stand", -1);
  await $(C.wait(500));
  // the seven candles, one after another, with a long match
  T.pose(mum, "high", -1);
  let match = null;
  for (let k = 0; k < 7; k++) {
    const i = 6 - k; // the far candle first: the match never passes over a lit one
    const wick = { x: lu.x + (i - 3) * 4, y: crown.y - 18 + (CANDLE_TOPS[i] - 1) * 2 };
    if (match) match.el.remove();
    // the match's head at the wick, its foot in the mother's hand
    match = C.actor(S[`match${i}`], "sl-match");
    match.el.style.zIndex = "32";
    C.place(match, wick.x - i * 4 - 1 + match.w / 2, wick.y + match.h - 5, 1);
    C.pose(match, 0, 1);
    await $(C.wait(550));
    C.pose(crown, k + 1);
    await $(C.wait(450));
  }
  if (match) match.el.remove();
  lu.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(56, lu.w / 2, lu.h - (floor - crown.y) - 18, { attrs: "data-light", bg: "radial-gradient(circle,rgba(255,206,110,.6) 0%,rgba(255,185,90,.24) 45%,rgba(255,170,80,0) 70%)" }));
  // the small boy lets his breath out
  T.pose(mum, "stand", -1);
  await $(C.wait(500));
  T.pose(small, "bSing");
  T.breath(small);
  await $(C.wait(500));
  T.breath(small);
  await $(C.wait(700));
  T.pose(small, "bStand");
  T.pose(lu, "fwd");
  await $(C.wait(2500));
  return true;
}

// Lucia with her sash and crown, faded in at x.
function lucia(T, x, pose, d, o) {
  const a = T.person("lucia", x, pose, d, o);
  T.sash(a);
  T.crownOn(a);
  return a;
}

async function enter(T, K) {
  const { C, run, floor, P } = T;
  const table = K.table("tray", false);
  const lamp = T.thing("lamp", K.at(K.tableX - 22), K.y(K.topY - 2), 23);
  const gp = T.person("grandpa", K.at(K.tableX - 6), "fwd", -1, { z: 10 });
  const mum = T.person("mother", K.at(K.tableX + 18), "stand", -1, { z: 9 });
  const parents = [gp, mum, table.t, table.buns];
  const dim = (on) => parents.forEach((a) => { if (a) a.el.style.filter = on ? "brightness(.55)" : ""; });
  await $(C.wait(1800));
  // the grandfather puts out the lamp
  T.pose(gp, "mid", -1);
  await $(C.wait(800));
  C.pose(lamp, 1);
  K.set("dark", 1, 1200);
  dim(true);
  await $(C.wait(900));
  T.pose(gp, "stand", -1);
  K.set("door", 1, 500);
  await $(C.wait(700));
  // in at the door, one body width apart
  const row = rowOf(T, K, P.close), doorX = K.at(24);
  const people = [];
  const come = async ({ id, x }, i) => {
    if (!(await C.wait(row.slice(0, i).reduce((n, r, j) => n + ((row[j].x - row[j + 1].x) / SPEED) * 1000, 0)))) return false;
    const kind = KIND[id], hold = id === "small" && i > 0 ? "sHold" : `${kind}Walk`, end = `${kind}Stand`;
    const a = id === "lucia" ? lucia(T, doorX, end, 1, { z: 12, fade: 900 }) : T.person(id, doorX, end, 1, { z: 12, fade: 700 });
    if (kind === "c") T.light(a);
    people[i] = a;
    if (!(await T.walk(a, x, hold, id === "small" ? "sLook" : end))) return false;
    a.el.style.zIndex = id === "small" ? "14" : "11";
    return true;
  };
  await $(all(row.map(come)));
  K.set("door", 0, 600);
  await $(C.wait(800));
  // before the window they sing
  const sing = async (ms) => {
    const t0 = performance.now();
    for (let k = 0; performance.now() - t0 < ms; k++) {
      people.forEach((a, i) => {
        const kind = KIND[a.id], open = (k + i) % 3 !== 2;
        T.pose(a, `${kind}${open ? "Sing" : "Stand"}`, 1);
        if (open && (k + i) % 2 === 0) T.note(a, i);
      });
      if (!(await C.wait(600))) return false;
    }
    return true;
  };
  if (P.close) {
    await $(sing(3000));
    const small = people.find((a) => a.id === "small"), lu = people.find((a) => a.id === "lucia");
    await $(T.walk(small, lu.x - 30, "bWalk", "bStand", 14));
    await $(sing(8000));
  } else await $(sing(12000));
  people.forEach((a) => T.pose(a, `${KIND[a.id]}Stand`));
  await $(C.wait(1500));
  return true;
}

async function buns(T, K) {
  const { C } = T;
  const tableX = K.tableX;
  const table = K.table(null, false), top = K.y(K.topY - 2);
  // the grandfather stands further off, behind the table's end
  const gx = tableX - 22, lx = gx - 40, k = Math.min(1, (K.W - 118) / 182);
  const left = (n) => K.at(lx - Math.round(n * k));
  const mum = T.person("mother", K.at(tableX + 18), "stand", -1, { z: 9 });
  const gp = T.person("grandpa", K.at(gx), "stand", -1, { z: 12 });
  const curls = T.person("curls", left(82), "fwd", 1, { z: 13 });
  const plaits = T.person("plaits", left(114), "fwd", 1, { z: 12 });
  const big = T.person("big", left(146), "fwd", 1, { z: 11 });
  const small = T.person("small", left(182), "fwd", 1, { z: 16 });
  const lu = lucia(T, left(14), "tStand", 1, { z: 15 });
  await $(C.wait(900));
  await $(T.walk(lu, K.at(lx), "tWalk", "tStand", 14));
  await $(C.wait(900));
  // the grandfather takes one and hands it on to the mother, then takes his own
  const take = (who, name = "bun", z = 31) => T.thing(name, T.hand(who).x, T.hand(who).y - 1, z);
  T.pose(gp, "gTake", -1);
  await $(C.wait(700));
  const b1 = take(gp);
  await $(C.wait(600));
  await $(T.carry(gp, "bothMid", b1, 1) && C.wait(300));
  T.pose(mum, "far", -1);
  await $(T.carry(gp, "mid", b1, 1) && C.wait(700));
  await $(T.carry(mum, "hold", b1, -1) && C.wait(300));
  T.pose(gp, "gTake", -1);
  await $(C.wait(600));
  const own = take(gp, "plainBun");
  const seed = T.thing("raisin", own.x, own.y - 4, 32);
  await $(C.wait(500));
  // he lays it on the table, raisin and all
  T.pose(gp, "gPick", -1);
  T.put(seed, gp.x + 4, top - 8, 500);
  await $(T.put(own, gp.x + 4, top - 1, 500));
  await $(C.wait(300));
  T.pose(gp, "stand", -1);
  // then to the others
  const k2 = Math.abs(left(42) - lu.x);
  if (k2 > 1) await $(T.walk(lu, left(42), "tWalk", "tStand", 24));
  T.pose(lu, "tStand", -1);
  await $(C.wait(500));
  // the girl takes from the tray and hands on: a bun for every one of them
  const along = [[plaits, big], [plaits], []];
  for (const way of along) {
    T.pose(curls, "far", 1);
    await $(C.wait(450));
    const b = take(curls);
    await $(T.carry(curls, "hold", b, 1) && C.wait(300));
    let from = curls;
    for (const to of way) {
      T.pose(to, "mid", 1);
      await $(T.carry(from, "mid", b, -1) && C.wait(450));
      await $(T.carry(to, "hold", b, 1) && C.wait(250));
      T.pose(from, "fwd", 1);
      from = to;
    }
  }
  // the small boy comes up: on tiptoe, which one is the biggest?
  T.pose(lu, "tStand", 1);
  await $(T.walk(small, K.at(lx + 4), "walk", "fwd", 70));
  T.pose(small, "tiptoe", -1);
  await $(C.wait(1500));
  T.pose(small, "tipReach", -1);
  await $(C.wait(800));
  const big1 = T.thing("bigBun", T.hand(small, "tipReach").x, T.hand(small, "tipReach").y, 32);
  await $(C.wait(500));
  await $(T.carry(small, "see", big1, 1, { dx: 2 }) && C.wait(1600));
  await $(T.carry(small, "turn", big1, 1, { dx: 2 }) && C.wait(1500));
  await $(T.carry(small, "see", big1, 1, { dx: 2 }) && C.wait(500));
  // broken in two
  T.pose(small, "split", 1);
  big1.el.remove();
  const h0 = T.hand(small, "split", 0), h1 = T.hand(small, "split", 1);
  const little = T.thing("halfSmall", h0.x - 2, h0.y, 32), bigger = T.thing("halfBig", h1.x + 2, h1.y, 33);
  little.el.getAnimations().forEach((a) => a.finish());
  bigger.el.getAnimations().forEach((a) => a.finish());
  await $(C.wait(1400));
  // the bigger half to the grandfather: he reaches down for it where it is held up
  T.put(little, T.hand(small, "offer", 0).x, T.hand(small, "offer", 0).y);
  const thumb = T.thing("grip", little.x - 4, little.y + 2, 34); // his fingers under the edge of the half he keeps
  await $(T.carry(small, "offer", bigger, 1) && C.wait(800));
  const palm = T.hand(small, "offer", 1);
  T.pose(gp, "gTake", -1);
  await $(C.wait(800));
  await $(T.carry(gp, "gPick", bigger, -1, { i: 0 }) && C.wait(700));
  // and the grandfather takes the raisin out of his own and lays it in the boy's
  // hand: his fingers over it, his arm drawn to them at every step
  const grip = T.thing("grip", T.hand(gp, "gPick").x, T.hand(gp, "gPick").y, 34);
  grip.el.getAnimations().forEach((a) => a.finish());
  const lay = (pose, ms) => {
    T.pose(gp, pose, -1);
    const h = T.hand(gp, pose);
    T.put(grip, h.x, h.y);
    T.put(seed, h.x, h.y - 4);
    return C.wait(ms);
  };
  await $(lay("gPick", 700));
  await $(lay("gMid", 350));
  await $(lay("gGive", 800));
  T.put(seed, palm.x, palm.y - 4);
  grip.el.style.opacity = "0";
  T.pose(gp, "gPick", -1);
  await $(C.wait(1000));
  await $(T.carry(small, "taste", seed, 1, { dy: -2 }) && C.wait(700));
  T.gone(seed);
  await $(C.wait(1500));
  return true;
}

async function crumbs(T, K, buns) {
  const { C, S, run, floor, P } = T;
  const table = K.table(buns, false), y = K.y(K.topY - 2);
  const crown = T.thing("crown", K.at(K.tableX - 16), y, 30, 0);
  K.set("door", 1, 1);
  const mum = T.person("mother", K.at(24), "stand", 1, { z: 9 });
  const g = T.person("curls", K.at(K.tableX - 90), "stand", 1, { z: 12 });
  let humming = true;
  const hum = async () => {
    for (let k = 0; humming; k++) {
      T.pose(mum, k % 3 === 2 ? "fwd" : "open");
      if (k % 3 !== 2) T.note(mum, k);
      if (!(await C.wait(900))) return false;
    }
    return true;
  };
  const story = async () => {
    await $(C.wait(800));
    await $(T.walk(g, K.at(K.tableX - 36), "walk", "fwd"));
    // she looks round
    for (const d of [-1, 1, -1]) {
      T.pose(g, "fwd", d);
      await $(C.wait(700));
    }
    T.pose(g, "both", 1);
    await $(C.wait(500));
    // her fingers over the crown while it is off the table and off her head
    let grips = [];
    const letGo = () => { grips.forEach((x) => x.el.remove()); grips = []; };
    const held = async (pose, d, ms) => {
      T.pose(g, pose, d);
      const a = T.hand(g, pose, 0), b = T.hand(g, pose, 1), x = (a.x + b.x) / 2, y = Math.min(a.y, b.y);
      T.put(crown, x, y);
      if (!grips.length) grips = [0, 1].map(() => T.thing("grip", x, y, 31));
      grips.forEach((h, i) => T.put(h, x + (i ? 10 : -10), y));
      return C.wait(ms);
    };
    await $(held("both", 1, 600));
    await $(held("bothMid", 1, 500));
    await $(held("bothUp", 1, 500));
    T.pose(g, "bothHead", 1);
    await $(all(grips.map((h, i) => T.put(h, g.x + (i ? 10 : -10), T.headTop(g) + 2, 400)).concat(T.put(crown, g.x, T.headTop(g) + 2, 400))));
    await $(C.wait(800));
    letGo();
    // to the window, the crown on her head
    const to = K.at(K.V.x + 6);
    T.pose(g, "stand", -1);
    const walkCrowned = async (x, speed, end) => {
      const d = Math.sign(x - g.x) || g.d, ms = (Math.abs(x - g.x) / speed) * 1000;
      T.put(crown, x, crown.y, ms);
      return T.walk(g, x, "hWalk", end, speed);
    };
    await $(walkCrowned(to, 28, "hStand"));
    T.pose(g, "hStand", 1);
    const mirror = () => {
      const sp = S[`curls_${P.indoor}`], x = g.x - K.at(K.V.x) + 24;
      const img = frameHtml(sp, F.hStand, x - sp.w / 2, K.V.h - sp.h + 14, { flip: true });
      const cr = frameHtml(S.crown, 0, x - S.crown.w / 2, K.V.h - sp.h + 14 + (ROOMY + 2) * 2 - S.crown.h, {});
      K.set("reflect", img + cr, 800);
    };
    mirror();
    await $(C.wait(3000));
    // two slow steps, very upright
    for (let i = 0; i < 2; i++) {
      await $(walkCrowned(g.x + 10, 9, "hStand"));
      mirror();
      await $(C.wait(700));
    }
    await $(C.wait(800));
    K.set("reflect", null, 500);
    // back where it lay
    await $(walkCrowned(K.at(K.tableX - 36), 34, "hStand"));
    T.pose(g, "bothHead", 1);
    await $(C.wait(400));
    await $(held("bothUp", 1, 400));
    await $(held("bothMid", 1, 400));
    await $(held("both", 1, 300));
    letGo();
    await $(T.put(crown, K.at(K.tableX - 16), y, 300));
    T.pose(g, "stand", 1);
    humming = false;
    return true;
  };
  await $(all([hum(), safe(story)]));
  await $(C.wait(800));
  return true;
}

async function windowScene(T, K, buns) {
  const { C, S, run, floor, P } = T;
  K.table(buns, true);
  const V = K.V, sillY = K.y(ROOM_H - V.y - V.h - 2), M = mistAt(K.W);
  // the candle at the far end of the sill; everybody comes from the door's side
  // and stays on this side of it
  const candleX = K.at(V.x + CANDLE_AT), starX = K.at(V.x + STAR_AT), stand = K.at(M.x - 23);
  const mum = T.person("mother", K.at(24), "hold", 1, { z: 9 });
  const candle = T.thing("candle", T.hand(mum).x, T.hand(mum).y + 6, 30);
  await $(C.wait(1500));
  // a thing goes with the one who carries it
  const bring = (who, thing, x, base, end, speed) => {
    const dx = x - who.x;
    T.put(thing, thing.x + dx, thing.y, (Math.abs(dx) / speed) * 1000);
    return T.walk(who, x, base, end, speed);
  };
  await $(bring(mum, candle, candleX - 18, "mWalk", "hold", 40));
  T.pose(mum, "low", 1);
  await $(T.put(candle, candleX, sillY, 700));
  K.set("candle", 1, 300);
  T.gone(candle);
  await $(C.wait(700));
  // and back out of the way
  T.pose(mum, "stand", -1);
  await $(T.walk(mum, K.at(V.x - 40), "walk", "stand", 30));
  T.pose(mum, "stand", 1);
  // the small boy with his star in his hand, up to the candle but not past it
  const boy = T.person("small", K.at(24), "gHold", 1, { z: 12 });
  const star = T.thing("gstar", T.hand(boy).x, T.hand(boy).y + 6, 30);
  await $(bring(boy, star, starX - 22, "gWalk", "gHold", 45));
  await $(C.wait(400));
  // he leans it there, beside the candle
  T.pose(boy, "place", 1);
  await $(T.put(star, starX, sillY, 600));
  await $(C.wait(300));
  K.set("star", 1, 300);
  T.gone(star);
  await $(C.wait(600));
  T.pose(boy, "stand", -1);
  await $(T.walk(boy, stand, "walk", "fwd", 36));
  T.pose(boy, "fwd", 1);
  // he breathes on the pane
  await $(C.wait(500));
  for (let i = 0; i < 2; i++) {
    T.pose(boy, "breathe", 1);
    T.breath(boy);
    await $(C.wait(800));
    T.pose(boy, "fwd", 1);
    K.set("mist", 1, 900);
    await $(C.wait(400));
  }
  // and draws a star with one finger: the finger at the line's end
  T.pose(boy, "tip0_0", 1);
  await $(C.wait(500));
  for (let i = 0; i < STAR_CELLS.length - 1; i++) {
    for (let j = 1; j <= STROKES; j++) {
      T.pose(boy, `tip${i}_${j}`, 1);
      K.line(i, j / STROKES);
      await $(C.wait(170));
    }
  }
  await $(C.wait(700));
  // the mother comes to the pane beside him, and they look out through it
  T.pose(boy, "fwd", 1);
  await $(T.walk(mum, stand - 18, "walk", "stand", 26));
  T.pose(mum, "rear", 1);
  await $(C.wait(300));
  T.pose(boy, "rear", 1);
  await $(C.wait(4000));
  return true;
}

// ---- no room: Lucia, one attendant and the small star boy walk with their lights
async function walkers(run, X, card) {
  const P = X.P;
  const leg = card ? cardLeg(card, 1, 22) : null;
  const x0 = leg ? Math.min(leg.x0, leg.x1) : 30, x1 = leg ? Math.max(leg.x0, leg.x1) : innerWidth - 30;
  const y = leg ? leg.y : innerHeight - 2;
  const speed = Math.max(34, (x1 - x0) / 28);
  return castPass(run, { legs: card ? [leg] : null, speed, halt: () => {} }, async (C) => {
    const T = stage(X, C, y);
    const order = P.close ? ["lucia", "small", "curls"] : ["lucia", "curls", "small"];
    await $(all(order.map(async (id, i) => {
      if (!(await C.wait(((i * 60) / speed) * 1000))) return false;
      const o = { v: P.outdoor, z: 10 + i, fade: 700 };
      const kind = KIND[id];
      const a = id === "lucia" ? lucia(T, x0, "hStand", 1, o) : T.person(id, x0, `${kind}Stand`, 1, o);
      if (kind === "c") T.light(a);
      let breathing = P.breath;
      const puffs = async () => { while (breathing && (await C.wait(1500))) if (T.where(a) < x1 - speed * 1.8) T.breath(a); };
      puffs().catch(() => {});
      const ok = await T.walk(a, x1, `${kind}Walk`, `${kind}Stand`, speed);
      breathing = false;
      if (!ok) return false;
      return C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], 600);
    })));
    return true;
  });
}

async function stLucia(run, ctx) {
  if (!(await run.settle(1500))) return;
  const P = planOf(ctx), D = diaryOf(run, "slDate"), scene = turnOf(ctx, D.st);
  if (ctx.phase === "morning") diaryMark(D, "morning", (D.st.morning || 0) + 1);
  const cards = DECOR.forPass(run.owner), X = { run, ctx, P };
  const roomy = (c) => c.top - KEEP.y >= ROOM_H - 6;
  const wide = blankFirst(upperCards(cards, 260, 0.95).filter(roomy), { w: 260, up: ROOM_H });
  if (!wide.length) {
    const mid = upperCards(cards, 200, 0.95).filter((c) => c.top - KEEP.y >= 72);
    return walkers(run, X, mid[0] || null);
  }
  const card = wide[0], R = roomOn(run, card, P, scene);
  if (!R.d.boxes.size) return walkers(run, X, card);
  const leg = cardLeg(card, 1, 8);
  return castPass(run, { legs: [leg], halt: () => {} }, async (C) => {
    const T = stage(X, C, leg.y), K = roomKit(T, R);
    const left = bunsOf(ctx);
    if (scene === "dough") await dough(T, K);
    else if (scene === "crown") await crownScene(T, K, D);
    else if (scene === "enter") await enter(T, K);
    else if (scene === "buns") await buns(T, K);
    else if (scene === "crumbs") await crumbs(T, K, left);
    else await windowScene(T, K, left);
    // the people and the room leave together
    C.actors.filter((a) => a.el.isConnected).forEach((a) => run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }));
    DECOR.retire(R.d);
    await $(C.wait(700));
  });
}

defineSeason({
  id: "st-lucia-day-us",
  name: "St. Lucia Day",
  since: "0.3.4",
  version: 2,
  aka: ["Santa Lucia"],
  cultures: ["usa"],
  date: DATE.fixed(12, 13),
  region: "Swedish American communities",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: stLucia,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "Lucia", select: '[data-sf-actor="lucia"]' },
    decor: { name: "the room", id: "sl-room", min: 1 },
  },
  internals: { ART, SL_PAL, WHO, POSES, SHEETS, MUM_POSES, DRAW_POSES, CROWN_PATH, rowOf, STAR_CELLS, sceneOf, planOf, turnOf, bunsOf, crownRows, person },
});
} // end of the show's own code
}

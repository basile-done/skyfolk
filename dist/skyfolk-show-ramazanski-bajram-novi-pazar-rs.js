// Skyfolk 0.3.0, show file "ramazanski-bajram-novi-pazar-rs": built from src/seasons/ramazanski-bajram-novi-pazar-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "ramazanski-bajram-novi-pazar-rs";
export const helpers = ["route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, KF, LOOKS, NAMES, PAL, WILD, bob, byTop, cardLeg, cast, castPass, cell, defineSeason, evening, fadeFrame, fadeIn, fadeOut, firstBox, frameHtml, grid, lampsLit, lazyArt, legDir, legOnCard, line, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, puff, px, route, routeVia, shadesOn, snowTop, steadyGlowHtml, stretchLeg, walkRoute } = K;
{ // the show's own code
// ramazanski-bajram-novi-pazar-rs: Ramazanski bajram (Serbia, 1 Shawwal and two more days, a table of published dates 2027–2035, then the browser's Umm al-Qura calendar; lead-up 2: the house cleaned, the rugs aired on the fence and the doorstep scrubbed, then a round tray of baklava cut into diamonds and syrup poured over it; day 1: the neighbours' children come for bajramluk in the morning and are given coins, then guests in their best clothes sit at a full table and coffee comes; day 2: the visits go on; day 3: the women go visiting with a covered plate; every night the house rests, its window lit)
//
// The home feast only: the house on one card, made ready and then open to
// guests. Each sequence is one scene at one house: its front (a door, a
// window, a tiled roof) and, beside it, the fence where the rugs are aired
// or the table where the baklava is cut and the guests sit. The cast are
// ordinary people in ordinary clothes: the woman of the house, two
// neighbours' children, two men calling as guests in their best clothes
// (the men go visiting while the women receive), two women out visiting on
// the third day. Nothing written anywhere, no emblem, nothing to drink but
// coffee. The story, by part and time of day (plan() decides, the unit
// tests pin it down):
//   lead, 2 days before   airing: a rug carried to the fence and beaten,
//                         then the doorstep scrubbed (in rain, storms and
//                         after dark the rugs stay in: only the step)
//   lead, the day before  baklava: the round tray carried to the table, cut
//                         into diamonds, syrup poured over it
//   day 1                 bajramluk (dawn, morning): two children knock, give
//                         their wishes with a little bow and are given a coin
//                         each; guests (afternoon to evening): two men greet
//                         the woman of the house, sit at the full table,
//                         coffee is brought (in a storm or exceptional
//                         weather they only call at the door)
//   day 2                 guests, all day
//   day 3                 women: two women bring a covered plate to the door
//   every evening         the day's own beat (the airing only the step), the
//                         window lit
//   the small hours       night: the woman of the house looks out of the
//                         door and goes back in; the window stays lit

// ---- art
const RB_PAL = {
  ...PAL,
  R: "#a8503a", Q: "#7e3a2a", // roof tiles and their shade
  W: "#efe9dc", H: "#cbc2b0", // wall and its shade
  D: "#6b4a2e", F: "#8f6a46", // door wood, frames
  V: "#9fc4d8", L: "#ffd98a", // the window by day, lit
  T: "#9a968e", // stone
  C: "#b03a3a", c: "#ead9b0", m: "#34558a", // a rug: red, cream, blue
  B: "#d9a04a", q: "#f6dc8a", p: "#a8661e", // baklava, its syrup shine, its lines
  t: "#8a5a34", j: "#5e3d22", // the table and its shade
  G: "#b8bcc2", z: "#7f868e", // a tray, its rim; the jug and the coffee pot
  O: "#f0c030", // a coin
  X: "#e2b26c", Y: "#b4782e", // a pie, its swirl
  E: "#6f9a3a", S: "#d88a3a", // stuffed peppers, the soup
  K: "#4a2c1a", // coffee
  M: "#8a96a2", // the bucket
};
const pal = (o) => ({ ...RB_PAL, ...o });
// N hair, P top, U lower (trousers or skirt), J front (a shirt, an apron), A legs
const HOSTESS_P = pal({ N: "#3a2a1e", P: "#7a4a6a", U: "#4a4a5a", J: "#ece6d8", A: "#4a4a5a" });
const MAN_P = pal({ N: "#2a2a2a", P: "#2e3a4e", U: "#2e3a4e", J: "#f4f4f4", A: "#2e3a4e" });
const MAN2_P = pal({ N: "#8a8a8a", P: "#5a4636", U: "#5a4636", J: "#f4f4f4", A: "#5a4636" });
const AUNT_P = pal({ N: "#8a8a8a", P: "#6a3a3a", U: "#3a3a44", J: "#6a3a3a", A: "#3a3a44" });
const FRIEND_P = pal({ N: "#2a1e14", P: "#3e5a8a", U: "#4a4038", J: "#3e5a8a", A: "#4a4038" });
const KID_P = pal({ N: "#4a3020", P: "#d8643a", U: "#2e4a7a" });
const KID2_P = pal({ N: "#2a2018", P: "#4a9a6a", U: "#5a4a6a" });

// A grown-up facing right, 18 × 22. o: w (a woman: hair gathered at the
// back, a skirt), apron, shirt (a white shirt under an open jacket), legs
// [a, b] | "tuck", sit, dy (bent over), arm (a path from the shoulder),
// munch (a full cheek), hold: what the hands carry (rug, tray, coffee,
// plate, jug, beaterUp, beaterDown, brush).
const ARMS = {
  side: [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4]], reach: [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0]],
  carry: [[1, 1], [2, 1], [3, 1], [4, 1]], knock: [[1, 0], [2, -1], [3, -1], [4, -2]],
  up: [[1, -1], [1, -2], [1, -3], [1, -4], [1, -5]], wave: [[1, 0], [2, -1], [2, -2], [2, -3], [2, -4], [2, -5]],
  low: [[1, 1], [2, 2], [3, 3], [3, 4], [3, 5]], pour: [[1, 0], [2, -1], [3, -1], [4, -2]], lap: [[1, 1], [2, 2], [3, 2]],
};
function adult(o = {}) {
  const g = grid(18, 22), [P, H, V] = pen(g), dy = o.dy || 0, sit = !!o.sit, top = dy + (sit ? 3 : 0);
  H(5, 9, top, "N"); H(4, 10, 1 + top, "N");
  if (o.w) { H(2, 4, 2 + top, "N"); H(2, 3, 3 + top, "N"); P(4, 3 + top, "N"); P(4, 4 + top, "N"); }
  else { P(4, 2 + top, "N"); P(4, 3 + top, "N"); }
  for (let y = 2; y <= 6; y++) H(5, 10, y + top, "s");
  P(8, 3 + top, "k"); P(10, 3 + top, "k");
  if (o.munch) { P(11, 4 + top, "s"); P(11, 5 + top, "s"); P(10, 5 + top, "a"); }
  H(7, 8, 7 + top, "s");
  const bot = sit ? 16 : 14;
  for (let y = 8 + top; y <= bot; y++) H(4, 10, y, "P");
  if (o.shirt) for (let y = 8 + top; y <= 11 + top; y++) P(9, y, "J");
  if (o.apron) for (let y = 10 + top; y <= (sit ? 16 : 17); y++) H(8, 10, y, "J");
  if (sit) {
    for (let y = 17; y <= 18; y++) H(4, 13, y, "U");
    for (let y = 19; y <= 20; y++) H(12, 13, y, o.w ? "A" : "U");
    H(12, 15, 21, "a");
  } else if (o.legs === "tuck") {
    for (let y = 15; y <= 16; y++) H(4, 10, y, "U");
    H(5, 6, 17, "A"); H(8, 9, 17, "A"); H(4, 6, 18, "a"); H(8, 10, 18, "a");
  } else {
    const [a, b] = o.legs || [0, 0];
    if (o.w) for (let y = 15; y <= 18; y++) H(4 + (y > 16 ? -1 : 0), 10 + (y > 16 ? 1 : 0), y, "U");
    for (let y = o.w ? 19 : 15; y <= 20; y++) { const t = (y - 15) / 5, A = Math.round(a * t), B = Math.round(b * t); H(5 + A, 6 + A, y, o.w ? "A" : "U"); H(8 + B, 9 + B, y, o.w ? "A" : "U"); }
    H(4 + a, 6 + a, 21, "a"); H(8 + b, 10 + b, 21, "a");
  }
  const path = ARMS[o.arm || "side"];
  path.forEach(([dx, dy2], i) => P(10 + dx, 9 + top + dy2, i === path.length - 1 ? "s" : "P"));
  const hy = 9 + top; // the shoulder's row
  const held = {
    rug: () => { for (let y = hy; y <= hy + 3; y++) H(11, 16, y, y === hy + 1 ? "c" : "C"); P(12, hy + 4, "c"); P(14, hy + 4, "c"); P(16, hy + 4, "c"); },
    tray: () => { H(12, 16, hy - 1, "B"); H(11, 17, hy, "z"); },
    coffee: () => { P(12, hy - 1, "n"); P(14, hy - 1, "n"); V(16, hy - 3, hy - 1, "z"); P(17, hy - 3, "z"); H(11, 17, hy, "G"); },
    plate: () => { H(13, 15, hy - 3, "c"); H(12, 16, hy - 2, "c"); H(12, 16, hy - 1, "c"); H(11, 17, hy, "n"); },
    jug: () => { V(14, hy - 4, hy - 1, "z"); V(15, hy - 5, hy - 2, "z"); P(16, hy - 5, "z"); P(17, hy - 4, "q"); P(17, hy - 3, "q"); },
    beaterUp: () => { line(g, 11, hy - 5, 13, 0, "b"); H(12, 15, 0, "l"); },
    beaterDown: () => { line(g, 15, hy, 17, hy - 2, "b"); V(17, hy - 5, hy - 3, "l"); },
    brush: () => { H(12, 14, 19, "b"); H(12, 14, 20, "l"); for (let y = 17; y <= 21; y++) H(15, 17, y, y === 17 ? "z" : "M"); },
  };
  if (o.hold) held[o.hold]();
  return { rows: out(g), eye: dy ? null : 3 + top };
}
// A child facing right, 12 × 16. o: legs, tuck, arm, purse (in the hand), bow, hop.
const KARMS = { side: [[1, 0], [1, 1], [1, 2], [1, 3]], out: [[1, 0], [2, 0], [3, 0]], knock: [[1, 0], [2, -1], [3, -1]], bow: [[1, 1], [2, 1]], up: [[1, -1], [1, -2], [1, -3], [1, -4]] };
function child(o = {}) {
  const g = grid(12, 16), [P, H] = pen(g), dy = o.bow ? 1 : 0;
  H(3, 7, dy, "N"); H(2, 8, 1 + dy, "N"); P(2, 2 + dy, "N");
  for (let y = 2; y <= 5; y++) H(3, 8, y + dy, "s");
  P(6, 3 + dy, "k"); P(8, 3 + dy, "k");
  for (let y = 6; y <= 10; y++) H(2, 8, y, "P");
  if (o.tuck) { H(3, 7, 11, "U"); H(2, 4, 12, "a"); H(6, 8, 12, "a"); }
  else {
    const [a, b] = o.legs || [0, 0];
    for (let y = 11; y <= 14; y++) { const t = (y - 11) / 3, A = Math.round(a * t), B = Math.round(b * t); P(3 + A, y, "U"); P(4 + A, y, "U"); P(6 + B, y, "U"); P(7 + B, y, "U"); }
    H(2 + a, 4 + a, 15, "a"); H(6 + b, 8 + b, 15, "a");
  }
  const path = KARMS[o.arm || "side"];
  path.forEach(([dx, dy2], i) => P(8 + dx, 7 + dy2, i === path.length - 1 ? "s" : "P"));
  if (o.purse) { H(10, 11, 8, "b"); H(10, 11, 9, "b"); }
  return { rows: out(g), eye: o.bow || o.tuck ? null : 3 };
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
const sheet = (make, list) => { const s = list.map(make); return { frames: s.map((q) => q.rows), eyes: s.map((q) => q.eye) }; };
// the visitors' frames: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 knock, 8 reach, 9 wave, 10 sit, 11 sit munching, 12-13 the covered plate carried, 14 the plate held out
const visitor = (base) => sheet(adult, [
  ...W4.map((legs) => ({ ...base, legs })), { ...base, legs: "tuck", arm: "up" }, { ...base, legs: [-2, 2], arm: "reach" }, base,
  { ...base, arm: "knock" }, { ...base, arm: "reach" }, { ...base, arm: "wave" }, { ...base, sit: 1, arm: "lap" }, { ...base, sit: 1, arm: "lap", munch: 1 },
  { ...base, legs: [-1, 1], arm: "carry", hold: "plate" }, { ...base, legs: [1, -1], arm: "carry", hold: "plate" }, { ...base, arm: "carry", hold: "plate" },
]);
const VF = { stand: 6, knock: 7, reach: 8, wave: 9, sit: 10, munch: 11, plate: 12, offer: 14 };
const MAN = visitor({ shirt: 1 }), WOMAN = visitor({ w: 1 });
// the woman of the house: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 knock, 8 reach, 9 wave, 10-11 the rug carried,
// 12-13 the beater up and down, 14-15 the step scrubbed, 16-17 the tray carried, 18 cut, 19 pour, 20-21 the coffee carried, 22 the covered plate held
const HB = { w: 1, apron: 1 };
const HOSTESS = sheet(adult, [
  ...W4.map((legs) => ({ ...HB, legs })), { ...HB, legs: "tuck", arm: "up" }, { ...HB, legs: [-2, 2], arm: "reach" }, HB,
  { ...HB, arm: "knock" }, { ...HB, arm: "reach" }, { ...HB, arm: "wave" },
  { ...HB, legs: [-1, 1], arm: "carry", hold: "rug" }, { ...HB, legs: [1, -1], arm: "carry", hold: "rug" },
  { ...HB, arm: "up", hold: "beaterUp" }, { ...HB, arm: "reach", hold: "beaterDown" },
  { ...HB, dy: 4, arm: "low", hold: "brush" }, { ...HB, dy: 3, arm: "low", hold: "brush" },
  { ...HB, legs: [-1, 1], arm: "carry", hold: "tray" }, { ...HB, legs: [1, -1], arm: "carry", hold: "tray" },
  { ...HB, arm: "low" }, { ...HB, arm: "pour", hold: "jug" },
  { ...HB, legs: [-1, 1], arm: "carry", hold: "coffee" }, { ...HB, legs: [1, -1], arm: "carry", hold: "coffee" },
  { ...HB, arm: "carry", hold: "plate" },
]);
const HF = { stand: 6, knock: 7, reach: 8, wave: 9, rug: 10, beat: [12, 13], scrub: [14, 15], tray: 16, cut: 18, pour: 19, coffee: 20, plate: 22 };
// a child: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 knock, 8 the bow (the wishes), 9 the hand out for the coin, 10 a hop
const KID = sheet(child, [...W4.map((legs) => ({ legs })), { tuck: 1, arm: "up" }, { legs: [-2, 2], arm: "out" }, {}, { arm: "knock" }, { bow: 1, arm: "bow" }, { arm: "out", purse: 1 }, { tuck: 1, arm: "up" }]);
const KF = { stand: 6, knock: 7, bow: 8, out: 9, hop: 10 };

// ---- the house front, 28 × 30: a tiled roof, a whitewashed wall, the door
// on the left, the window on the right, a stone step. Frames: door (0 shut,
// 1 open) + 2 × the window lit.
const DOOR_CX = 8, WIN = [15, 12];
function house(f) {
  const g = grid(28, 30), [P, H, V] = pen(g), open = f % 2 === 1, lit = f >= 2;
  [[10, 17], [8, 19], [6, 21], [4, 23], [2, 25], [0, 27]].forEach(([a, b], y) => { for (let x = a; x <= b; x++) P(x, y, (x + y) % 3 ? "R" : "Q"); });
  H(0, 27, 6, "Q");
  for (let y = 7; y <= 27; y++) { H(2, 24, y, "W"); P(25, y, "H"); }
  H(2, 25, 7, "H");
  V(5, 13, 27, "F"); V(11, 13, 27, "F"); H(5, 11, 13, "F");
  for (let y = 14; y <= 27; y++) H(6, 10, y, open ? "k" : "D");
  if (open) { V(6, 14, 27, "D"); if (lit) for (let y = 17; y <= 27; y++) H(8, 9, y, "L"); }
  else { V(8, 14, 27, "a"); P(9, 21, "y"); }
  const [wx, wy] = WIN;
  H(wx, wx + 7, wy, "F"); H(wx, wx + 7, wy + 7, "F"); V(wx, wy, wy + 7, "F"); V(wx + 7, wy, wy + 7, "F");
  for (let y = wy + 1; y <= wy + 6; y++) H(wx + 1, wx + 6, y, lit ? "L" : "V");
  V(wx + 3, wy + 1, wy + 6, "F"); V(wx + 4, wy + 1, wy + 6, "F"); H(wx + 1, wx + 6, wy + 3, "F");
  H(wx - 1, wx + 8, wy + 8, "T");
  H(2, 25, 28, "H"); H(4, 12, 28, "T"); H(3, 13, 29, "T");
  return out(g);
}
const HOUSE = [0, 1, 2, 3].map(house);
// The fence, 26 × 18: three posts, two rails. Frames: 0 bare, 1 a rug over the top rail.
function fence(f) {
  const g = grid(26, 18), [P, H, V] = pen(g);
  for (const x of [1, 12, 24]) { V(x, 2, 17, "b"); P(x, 1, "l"); }
  H(0, 25, 4, "l"); H(0, 25, 12, "l");
  if (f) {
    for (let y = 3; y <= 14; y++) H(3, 21, y, y === 3 || y === 14 ? "m" : "C");
    V(3, 3, 14, "m"); V(21, 3, 14, "m");
    for (let y = 5; y <= 12; y++) { const k = Math.abs(y - 8.5); for (const cx of [8, 16]) { P(Math.round(cx - (3.5 - k)), y, "c"); P(Math.round(cx + (3.5 - k)), y, "c"); } }
    for (let x = 4; x <= 20; x += 2) P(x, 15, "c");
  }
  return out(g);
}
const FENCE = [0, 1].map(fence);
// The table, 40 × 18, a white cloth, a stool at each end. Frames: 0 laid
// bare; 1 the round tray of baklava; 2 cut into diamonds; 3 the syrup poured,
// the jug beside it; 4 the full table (a round pie, stuffed peppers, soup,
// the baklava); 5 the same with the coffee pot and small cups.
const STOOLS = [3, 36];
function table(f) {
  const g = grid(40, 18), [P, H, V] = pen(g);
  for (const x of STOOLS) { H(x - 2, x + 2, 12, "b"); V(x - 2, 13, 17, "a"); V(x + 2, 13, 17, "a"); }
  H(8, 31, 9, "n"); H(8, 31, 10, "n"); P(8, 11, "n"); P(31, 11, "n"); H(9, 30, 11, "t");
  V(10, 12, 17, "j"); V(29, 12, 17, "j");
  const tray = (x0, x1, cut, syrup) => {
    H(x0, x1, 8, "z");
    for (let x = x0 + 1; x < x1; x++) for (const y of [6, 7]) P(x, y, cut && (x + y) % 3 === 0 ? "p" : syrup && (x + 2 * y) % 5 === 0 ? "q" : "B");
    H(x0 + 2, x1 - 2, 5, cut && f >= 2 ? "p" : "B");
  };
  if (f >= 1 && f <= 3) tray(13, 26, f >= 2, f >= 3);
  if (f === 3) { V(28, 5, 8, "z"); V(29, 4, 8, "z"); P(30, 5, "z"); }
  if (f >= 4) {
    H(10, 14, 6, "X"); H(9, 15, 7, "X"); H(9, 15, 8, "X"); P(11, 7, "Y"); P(13, 7, "Y"); P(12, 6, "Y");
    H(16, 20, 8, "n"); P(17, 7, "E"); P(19, 7, "E"); P(18, 6, "e");
    H(21, 25, 6, "S"); H(21, 25, 7, "n"); H(22, 24, 8, "n");
    tray(26, 31, true, true);
  }
  if (f === 5) { V(14, 3, 5, "z"); P(15, 3, "z"); P(17, 5, "n"); P(19, 5, "n"); P(17, 4, "K"); P(19, 4, "K"); }
  return out(g);
}
const TABLE = [0, 1, 2, 3, 4, 5].map(table);
const TF = { bare: 0, tray: 1, cut: 2, syrup: 3, full: 4, coffee: 5 };
const PROPS = { coin: [["OO", "Oy"]], bite: [["XY", "YX"]], plate: [[".ccc.", "ccccc", "nnnnn"]] };

const art = (frames, p, o) => ({ frames, pal: p, ...o }), over = (frames, p) => art(frames, p, { ring: false });
const shades = (sh, p, x0) => over(shadesOn(sh.frames, (g, i) => (sh.eyes[i] == null ? null : [sh.eyes[i], x0, x0 + 3])), p);
const looks = (k, sh, p, x0) => ({ [k]: art(sh.frames, p), [k + "Snow"]: over(snowTop(sh.frames, { rel: true }), p), [k + "Shades"]: shades(sh, p, x0) });
const ART = {
  ...looks("hostess", HOSTESS, HOSTESS_P, 7), ...looks("man", MAN, MAN_P, 7), ...looks("man2", MAN, MAN2_P, 7),
  ...looks("aunt", WOMAN, AUNT_P, 7), ...looks("friend", WOMAN, FRIEND_P, 7),
  ...looks("kid", KID, KID_P, 5), ...looks("kid2", KID, KID2_P, 5),
  house: art(HOUSE, RB_PAL), fence: art(FENCE, RB_PAL), table: art(TABLE, RB_PAL),
  ...Object.fromEntries(Object.entries(PROPS).map(([k, f]) => [k, art(f, RB_PAL)])),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// A scene for each day of the feast and each time of day (cell: the small
// hours, dawn, morning, afternoon, dusk, the evening).
// The evening plays the day's own beat by the lit window (so that a day
// with no daylight, polar night or a feast in midwinter far north, still
// tells its story); the small hours are the quiet house.
const SCENE_OF = {
  clean: ["night", "airing", "airing", "airing", "airing", "airing"],
  bake: ["night", "baklava", "baklava", "baklava", "baklava", "baklava"],
  first: ["night", "bajramluk", "bajramluk", "guests", "guests", "guests"],
  second: ["night", "guests", "guests", "guests", "guests", "guests"],
  third: ["night", "women", "women", "women", "women", "women"],
};
const dayOf = (ctx) => (ctx.part === "lead" ? (ctx.daysToDay >= 2 ? "clean" : "bake") : ["first", "second", "third"][Math.min(2, Math.max(0, ctx.dayIndex | 0))]);
const sceneOf = (ctx) => SCENE_OF[dayOf(ctx)][cell(ctx)];
// What stands beside the house, and the table's frame when the scene opens.
const SIDE = { airing: "fence", baklava: "table", guests: "table", bajramluk: null, women: null, night: null };
function plan(ctx) {
  const scene = sceneOf(ctx), f = ctx.family, wet = f === "rain" || f === "storm", wild = WILD(f);
  return {
    scene, day: dayOf(ctx), side: SIDE[scene], table: scene === "guests" ? TF.full : TF.bare,
    rug: !wet && ctx.phase !== "night", sit: !wild, lit: lampsLit(ctx), slip: !!LOOKS.of(ctx).slip,
    guests: ctx.dayIndex === 1 ? ["man2", "man"] : ["man", "man2"],
  };
}
const houseFrame = (open, lit) => (open ? 1 : 0) + (lit ? 2 : 0);

// ---- the house on one card: the front, and beside it (on the far side
// from where the visitors come) the fence or the table
const GAP = 8;
const sideOf = (S, P) => (P.side ? S[P.side] : null);
const widthOf = (S, P) => S.house.w + (P.side ? GAP + S[P.side].w : 0);
// Text and icons on the view (viewport rects): what a thing standing on a
// card must leave readable on the card above it (its title, its value).
const INK_TAGS = new Set(["svg", "img", "canvas", "video", "input", "ha-icon", "ha-state-icon", "ha-svg-icon", "ha-slider", "ha-control-slider"]);
function inkRects(run, root) {
  const out = [], stack = [root || document.body], r = document.createRange();
  for (let seen = 0; stack.length && seen < 8000; seen++) {
    const n = stack.pop();
    if (n.nodeType === 3) {
      if (!n.data.trim()) continue;
      r.selectNodeContents(n);
      for (const b of r.getClientRects()) if (b.width && b.height) out.push(b);
      continue;
    }
    if (n.nodeType !== 1 && n.nodeType !== 11) continue;
    const tag = n.localName;
    if (n === run.owner || tag === "style" || tag === "script" || tag === "template" || (n.id && [NAMES.decor, NAMES.show, NAMES.layer].includes(n.id))) continue;
    if (INK_TAGS.has(tag)) { const b = n.getBoundingClientRect(); if (b.width && b.height) out.push(b); continue; }
    if (n.shadowRoot) stack.push(n.shadowRoot);
    for (let c = n.lastChild; c; c = c.previousSibling) stack.push(c);
  }
  return out;
}
// Shares 0 … 1 of a span in n steps, from the left, the right or the middle out.
function spotOrder(n, from) {
  const ts = [...Array(n + 1).keys()].map((k) => k / n);
  return from === "right" ? ts.reverse() : from === "mid" ? ts.sort((a, b) => Math.abs(a - 0.5) - Math.abs(b - 0.5)) : ts;
}
// The first place, in the order of the cards in list (on each from the
// left, from the right with o.from "right", from the middle out with "mid"),
// where a w × h box standing on a card (sunk o.sink px, o.inset px in from
// its sides) covers no text or icon; else the least covered one. o.avoid:
// [{ el, l, r }], spans of a card already taken. → { el, at (the box's
// middle as a share of the card's width), cover, l, r }, or null.
function clearSpot(run, list, w, h, o = {}) {
  const inset = o.inset || 0, sink = o.sink || 0, pad = 3, ink = list.length ? inkRects(run, DECOR.forDecor(run.owner).root) : [];
  let best = null;
  for (const c of list) {
    const span = c.width - 2 * inset - w, y0 = c.top + sink - h - pad, y1 = c.top + sink;
    if (span < 0) continue;
    const n = Math.max(2, Math.round(span / 8));
    for (const t of spotOrder(n, o.from)) {
      const x0 = c.left + inset + span * t, x1 = x0 + w;
      if ((o.avoid || []).some((a) => a.el === c.el && x0 < a.r + 8 && x1 > a.l - 8)) continue;
      let cover = 0;
      for (const b of ink) {
        const dx = Math.min(x1 + pad, b.right) - Math.max(x0 - pad, b.left), dy = Math.min(y1, b.bottom) - Math.max(y0, b.top);
        if (dx > 0 && dy > 0) cover += dx * dy;
      }
      if (!best || cover < best.cover) best = { el: c.el, at: (x0 + w / 2 - c.left) / c.width, cover, l: x0, r: x1 };
      if (!cover) return best;
    }
  }
  return best;
}
// The house's card and its place on it: one of the first cards as pickCard
// would choose them (wide enough for the house and the people beside it,
// with room above it, not the last one's when another will do), where the
// house leaves the text of the card above it readable. → { card, at } or null.
function houseCard(run, st, need, h) {
  const cards = DECOR.forDecor(run.owner), own = ownCard(run), roomy = (c) => (c.room != null ? c.room : c.top - KEEP.y) >= 76;
  let best = null;
  for (const [n, inset] of [[need + 90, 45], [need + 40, 20]]) {
    const fit = byTop(cards, (c) => c.width >= n && c.el !== own && c.top >= 0 && c.top < innerHeight * 0.75), ok = [...fit.filter(roomy), ...fit.filter((c) => !roomy(c))];
    const list = [...ok.filter((c) => c.el !== st.last), ...ok.filter((c) => c.el === st.last)];
    const s = clearSpot(run, [...list.slice(0, 4).sort(() => Math.random() - 0.5), ...list.slice(4)], need, h, { inset, sink: 2, from: "mid" });
    if (s && (!best || s.cover < best.cover)) best = s;
    if (best && !best.cover) break;
  }
  return best && { card: cards.find((c) => c.el === best.el), at: best.at };
}
// fwd: the visitors walk to the right (the house on the left, its door first)
const heightOf = (S, P) => Math.max(S.house.h, P.side ? S[P.side].h : 0);
function setHouse(run, S, P, card, at, fwd) {
  const side = sideOf(S, P), W = widthOf(S, P), h = heightOf(S, P);
  const hx = fwd || !side ? 0 : side.w + GAP, sx = fwd ? S.house.w + GAP : 0;
  return run.decorate({
    id: "bajram-house", zone: "centre-top", at, w: W, h, inset: 4, sink: 2, pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut,
    data: { door: 0, lit: P.lit, f: P.side === "table" ? P.table : 0, hx, sx, fwd, h },
    draw: (box) => {
      const D = box.data;
      box.el.innerHTML = (D.lit ? steadyGlowHtml(44, D.hx + (fwd ? (WIN[0] + 5) * 2 : S.house.w - (WIN[0] + 5) * 2), h - S.house.h + (WIN[1] + 4) * 2, { opacity: 0.5 }) : "")
        + frameHtml(S.house, houseFrame(D.door, D.lit), D.hx, h - S.house.h, { flip: !fwd })
        + (side ? frameHtml(side, D.f, D.sx, h - side.h) : "");
    },
  });
}
// Viewport x of art column ax of the house or the side piece (mirrored with the house).
const doorX = (d, S) => { const b = firstBox(d); if (!b) return null; const D = d.data; return b.x + D.hx + (D.fwd ? (DOOR_CX + 1) * 2 + 1 : S.house.w - (DOOR_CX + 1) * 2 - 1); };
const sideX = (d, ax) => { const b = firstBox(d); return b && b.x + d.data.sx + (ax + 1) * 2 + 1; };
const sideY = (d, sp, ay) => { const b = firstBox(d); return b && b.y + d.data.h - sp.h + (ay + 1) * 2; };

// ---- the people
// data-sf-actor
const HOSTESS_N = { name: "hostess" }, GUEST_N = { name: "guest" }, VISITOR_N = { name: "visitor" }, CHILD_N = { name: "child" };
const WHO = { hostess: HOSTESS_N, man: GUEST_N, man2: GUEST_N, aunt: VISITOR_N, friend: VISITOR_N, kid: CHILD_N, kid2: CHILD_N };
function actor(X, kind, home = false) {
  const { C, S, run, look } = X, k = look.hurry ? LOOKS.HURRY : 1, small = kind.startsWith("kid");
  const dress = (el) => LOOKS.dress(run, el, look, {
    umbrella: home ? null : small ? [-3, -14] : [-4, -12], strips: { snow: S[kind + "Snow"], shades: S[kind + "Shades"] }, glow: small ? 44 : 60, mouth: small ? [5, 9] : [7, 11],
  });
  return C.actor(S[kind], WHO[kind].name, { speed: (small ? 66 : 58) * k, cycle: (small ? 420 : 480) / k, dress });
}
const hold = (X, a, f, ms, d) => $(X.C.hold([[a, f, d]], ms, 300));
// the woman of the house steps out of her door, or goes back in
async function appear(X, a, x, d, ms = 800) {
  const { C, L } = X;
  C.place(a, x, L.y, d); C.pose(a, 6, d);
  return $(C.move(a.el, [{ ...C.at(a, x, L.y), opacity: 0 }, { ...C.at(a, x, L.y), opacity: 1 }], ms));
}
const goIn = (X, a, ms = 700) => $(X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y), opacity: 0 }], ms));
const door = (X, open) => fadeFrame(X.run, X.h, open ? 1 : 0, 400, "door");
// a few steps back the way they came, a hop down, faded
async function leave(X, a, dir) {
  const { C, L } = X, x = onLeg(L, a.x + dir * 26);
  if (Math.abs(x - a.x) > 4 && !(await C.walk(a, L, x))) return false;
  return C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + dir * 22, a.y + 30), opacity: 0 }], 520, "ease-in");
}
// the walk in along the route to x on the house's leg (one slip on ice, on an earlier leg)
const walkIn = (X, a, x) => walkRoute(X.C, X.legs, { a }, X.k, x, { slip: (m, g) => g < X.k && X.slip && !(X.slip = false) });
function routeTo(run, el, side) {
  const cards = DECOR.forPass(run.owner), card = cards.find((c) => c.el === el);
  if (!card) return null;
  const legs = routeVia(run, { cards, side, want: new Set([el]), max: 3, room: 56 }), k = legOnCard(legs, el);
  if (k < 0) return { legs: [cardLeg(card, side, 12)], k: 0 };
  return { legs: legs.slice(0, k + 1), k };
}
async function atHouse(X0, act) {
  const { run, side, r } = X0, look = LOOKS.of(X0.ctx), k0 = look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side, legs: r.legs, stand: 6, speed: 58 * k0, cycle: 480 / k0 }, async (C, legs) => {
    const L = legs[r.k], d = legDir(L), X = { ...X0, C, legs, k: r.k, L, d, look, slip: X0.P.slip };
    stretchLeg(L, L.x0 - d * 200, L.x1 + d * 200, 8);
    await act(X);
  });
}
const mouth = (a, small) => onActor(a, small ? [18, 10] : [22, 12]);
const hand = (a, small) => onActor(a, small ? [22, 18] : [32, 20]);

// ---- the scenes
const SCENES = {
  // two days before: the rug aired on the fence and beaten, the doorstep scrubbed
  airing: (X0) => atHouse(X0, async (X) => {
    const { C, S, h, L, d, P, run } = X, dx = doorX(h, S);
    if (dx == null) return;
    const host = (X.host = actor(X, "hostess", true)), fx = sideX(h, d > 0 ? 3 : 21) - d * 14;
    await door(X, true);
    await appear(X, host, dx, d);
    if (P.rug) {
      host.carry = HF.rug;
      await $(C.walk(host, L, onLeg(L, fx)));
      host.carry = null;
      await hold(X, host, HF.reach, 500, d);
      await fadeFrame(run, h, 1, 500);
      for (let i = 0; i < 4; i++) {
        await hold(X, host, HF.beat[0], 380, d);
        C.pose(host, HF.beat[1], d);
        puff(run, sideX(h, 12 + (i % 2 ? 4 : -4)), sideY(h, S.fence, 8), { n: 6, spread: 14, colour: "#d8cfc0", dy: -6, ms: 900 });
        await $(C.wait(380));
      }
      await $(C.walk(host, L, onLeg(L, dx + d * 4)));
    }
    await hold(X, host, HF.scrub, 2400, -d);
    puff(run, dx, L.y - 2, { n: 5, spread: 10, colour: "#cfe6f2", ms: 700 });
    await hold(X, host, HF.scrub, 1200, -d);
    await hold(X, host, HF.stand, 700, d);
    nod(run, host);
    await $(C.wait(800));
    await $(C.walk(host, L, onLeg(L, dx)));
    await goIn(X, host);
    await door(X, false);
    return C.wait(1500);
  }),
  // the day before: the baklava cut into diamonds and the syrup poured over it
  baklava: (X0) => atHouse(X0, async (X) => {
    const { C, S, h, L, d, run } = X, dx = doorX(h, S);
    if (dx == null) return;
    const host = (X.host = actor(X, "hostess", true)), at = onLeg(L, sideX(h, 19) - d * 22);
    await door(X, true);
    await appear(X, host, dx, d);
    host.carry = HF.tray;
    await $(C.walk(host, L, at));
    host.carry = null;
    C.pose(host, HF.reach, d);
    await fadeFrame(run, h, TF.tray, 500);
    await hold(X, host, [HF.cut, HF.reach], 2000, d);
    await fadeFrame(run, h, TF.cut, 700);
    await hold(X, host, HF.stand, 600, d);
    await hold(X, host, HF.pour, 1600, d);
    await fadeFrame(run, h, TF.syrup, 900);
    await hold(X, host, HF.stand, 1400, d);
    nod(run, host);
    await $(C.wait(1200));
    await $(C.walk(host, L, onLeg(L, dx)));
    await goIn(X, host);
    await door(X, false);
    return C.wait(2500);
  }),
  // the first morning: the neighbours' children knock, give their wishes and are given a coin each
  bajramluk: (X0) => atHouse(X0, async (X) => {
    const { C, S, h, L, d, run } = X, dx = doorX(h, S);
    if (dx == null) return;
    const kids = [actor(X, "kid"), actor(X, "kid2")], spots = [onLeg(L, dx - d * 24), onLeg(L, dx - d * 46)];
    await $(Promise.all(kids.map((a, i) => C.wait(i * 650).then((ok) => ok && walkIn(X, a, spots[i])))));
    kids.forEach((a) => C.pose(a, KF.stand, d));
    await hold(X, kids[0], [KF.knock, KF.stand], 1100, d);
    await door(X, true);
    const host = (X.host = actor(X, "hostess", true));
    await appear(X, host, onLeg(L, dx), -d);
    await $(C.hold(kids.map((a) => [a, KF.bow, d]), 1100, 1100));
    nod(run, host);
    for (const a of kids) {
      C.pose(a, KF.out, d);
      await hold(X, host, HF.reach, 300, -d);
      await $(C.toss(S.coin, 0, hand(host), hand(a, true), 14, 600));
      C.pose(host, HF.stand, -d);
      bob(run, a, [0, -4, 0], 400);
    }
    await $(C.hold([...kids.map((a) => [a, [KF.hop, KF.stand], d]), [host, HF.wave, -d]], 1300, 320));
    await $(Promise.all([leave(X, kids[0], -d), C.wait(300).then((ok) => ok && leave(X, kids[1], -d))]));
    await goIn(X, host);
    await door(X, false);
    return C.wait(1200);
  }),
  // the visits: guests in their best clothes, the full table, the coffee
  guests: (X0) => atHouse(X0, async (X) => {
    const { C, S, h, L, d, P, run } = X, dx = doorX(h, S);
    if (dx == null) return;
    const host = (X.host = actor(X, "hostess", true)), [a, b] = P.guests.map((k) => actor(X, k));
    await door(X, true);
    await appear(X, host, onLeg(L, dx), -d);
    await $(Promise.all([walkIn(X, a, onLeg(L, dx - d * 26)), C.wait(700).then((ok) => ok && walkIn(X, b, onLeg(L, dx - d * 48)))]));
    await $(C.hold([[a, VF.reach, d], [host, HF.reach, -d], [b, VF.stand, d]], 900, 900));
    nod(run, host); nod(run, b);
    if (!P.sit) {
      await $(C.hold([[a, VF.wave, d], [b, VF.wave, d], [host, HF.wave, -d]], 1200, 400));
      await $(Promise.all([leave(X, a, -d), leave(X, b, -d)]));
      await goIn(X, host);
      await door(X, false);
      return C.wait(800);
    }
    // to the table: the hostess leads; the first guest takes the far stool, the second the near one
    const far = sideX(h, STOOLS[d > 0 ? 1 : 0]), near = sideX(h, STOOLS[d > 0 ? 0 : 1]);
    await $(C.walk(host, L, onLeg(L, near - d * 12)));
    C.pose(host, HF.stand, d);
    await $(Promise.all([C.walk(a, L, onLeg(L, far)), C.wait(500).then((ok) => ok && C.walk(b, L, onLeg(L, near)))]));
    C.pose(a, VF.sit, -d); C.pose(b, VF.sit, d);
    await $(C.walk(host, L, onLeg(L, dx)));
    await goIn(X, host);
    const food = { x: sideX(h, 20), y: sideY(h, S.table, 6) };
    for (const [g, dir] of [[a, -d], [b, d]]) {
      await $(C.toss(S.bite, 0, food, mouth(g), 10, 600));
      C.pose(g, VF.munch, dir);
      await $(C.wait(500));
      C.pose(g, VF.sit, dir);
    }
    {
      host.carry = HF.coffee;
      await $(C.move(host.el, [{ ...C.at(host, host.x, host.y), opacity: 0 }, { ...C.at(host, host.x, host.y), opacity: 1 }], 600));
      await $(C.walk(host, L, onLeg(L, near - d * 12)));
      host.carry = null;
      C.pose(host, HF.reach, d);
      await fadeFrame(run, h, TF.coffee, 600);
      C.pose(host, HF.stand, d);
    }
    await $(C.hold([[a, [VF.munch, VF.sit], -d], [b, [VF.sit, VF.munch], d]], 2200, 550));
    nod(run, a); nod(run, b);
    await $(C.wait(900));
    // up and away with a wave
    C.pose(a, VF.stand, -d); C.pose(b, VF.stand, -d);
    await $(C.hold([[a, VF.wave, -d], [b, VF.wave, -d], [host, HF.wave, -d]], 1100, 550));
    await $(Promise.all([leave(X, b, -d), C.wait(400).then((ok) => ok && C.walk(a, L, onLeg(L, b.x)).then((go) => go && leave(X, a, -d)))]));
    await $(C.walk(host, L, onLeg(L, dx)));
    await goIn(X, host);
    await door(X, false);
    return C.wait(1500);
  }),
  // the third day: the women out visiting bring a covered plate
  women: (X0) => atHouse(X0, async (X) => {
    const { C, S, h, L, d, run } = X, dx = doorX(h, S);
    if (dx == null) return;
    const a = actor(X, "aunt"), b = actor(X, "friend");
    a.carry = VF.plate;
    await $(Promise.all([walkIn(X, a, onLeg(L, dx - d * 26)), C.wait(700).then((ok) => ok && walkIn(X, b, onLeg(L, dx - d * 48)))]));
    a.carry = null;
    C.pose(a, VF.offer, d);
    await hold(X, b, [VF.knock, VF.stand], 1100, d);
    await door(X, true);
    const host = (X.host = actor(X, "hostess", true));
    await appear(X, host, onLeg(L, dx), -d);
    await $(C.hold([[a, VF.offer, d], [b, VF.stand, d], [host, HF.stand, -d]], 900, 900));
    nod(run, host);
    C.pose(a, VF.reach, d);
    await $(C.toss(S.plate, 0, hand(a), hand(host), 6, 700));
    C.pose(host, HF.plate, -d); C.pose(a, VF.stand, d);
    await $(C.hold([[a, VF.stand, d], [b, VF.stand, d], [host, HF.plate, -d]], 1400, 1400));
    nod(run, a); nod(run, b); nod(run, host);
    await $(C.wait(700));
    await $(C.hold([[a, VF.wave, d], [b, VF.wave, d]], 1000, 500));
    await $(Promise.all([leave(X, a, -d), C.wait(300).then((ok) => ok && leave(X, b, -d))]));
    await goIn(X, host);
    await door(X, false);
    return C.wait(1200);
  }),
  // the small hours: the woman of the house looks out and goes back in; the window stays lit
  night: (X0) => atHouse(X0, async (X) => {
    const { C, S, h, L, d, run } = X, dx = doorX(h, S);
    if (dx == null) return;
    const host = (X.host = actor(X, "hostess", true));
    await door(X, true);
    await appear(X, host, onLeg(L, dx), -d, 1000);
    await hold(X, host, HF.stand, 1800, -d);
    await hold(X, host, HF.stand, 1200, d);
    nod(run, host);
    await $(C.wait(700));
    await goIn(X, host, 900);
    await door(X, false);
    return C.wait(8000);
  }),
};
// No card to stand on: one of them walks along the bottom of the screen
// (the woman of the house with the rug or the tray, the children, a guest,
// a woman with her covered plate).
const STROLL = { airing: ["hostess", HF.rug], baklava: ["hostess", HF.tray], bajramluk: ["kid", null], guests: ["man", null], women: ["aunt", VF.plate], night: ["hostess", null] };
function stroll(X0) {
  const { run, side, P } = X0, look = LOOKS.of(X0.ctx);
  return castPass(run, { side, legs: null }, async (C) => {
    const [kind, carry] = STROLL[P.scene], a = actor({ ...X0, C, look }, kind, kind === "hostess");
    if (carry != null && !(P.scene === "airing" && !P.rug)) a.carry = carry;
    await C.stroll(a, side, 11000);
  });
}

// ---- one sequence: one scene at one house
async function show(run, ctx) {
  const S = sprites(), st = run.rb || (run.rb = { seq: 0, last: null });
  const seq = st.seq++, P = plan(ctx), side = seq % 2 ? -1 : 1, X0 = { run, S, ctx, P, st, side };
  if (!(await run.settle(1500))) return;
  const spot = houseCard(run, st, widthOf(S, P), heightOf(S, P)), card = spot && spot.card, r = card && routeTo(run, card.el, side);
  if (!card || !r) { await stroll(X0); return run.sleep(1200); }
  st.last = card.el;
  const h = setHouse(run, S, P, card, spot.at, legDir(r.legs[r.k]) > 0);
  try {
    await SCENES[P.scene]({ ...X0, card, h, r });
    await run.sleep(1200);
  } finally {
    if (h && !h.dead) DECOR.retire(h);
  }
}

const TABLE_DATES = {
  2027: "2027-03-09", 2028: "2028-02-26", 2029: "2029-02-14", 2030: "2030-02-04", 2031: "2031-01-24",
  2032: "2032-01-14", 2033: ["2033-01-02", "2033-12-23"], 2034: "2034-12-12", 2035: "2035-12-01",
};

defineSeason({
  id: "ramazanski-bajram-novi-pazar-rs",
  name: "Ramazanski bajram (Novi Pazar calendar)",
  aka: ["Рамазански бајрам (новопазарски таквим)", "Ramazanski bajram (novopazarski takvim)"],
  since: "0.3.0",
  cultures: ["serbia"],
  date: DATE.islamic(10, 1, 3, TABLE_DATES),
  region: "Muslim communities",
  parts: { lead: { days: 2 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the woman of the house", select: '[data-sf-actor="hostess"]' },
    decor: { name: "the house", id: "bajram-house", min: 1 },
  },
  internals: {
    ART, sprites, HOSTESS, MAN, WOMAN, KID, HF, VF, KF, HOUSE, FENCE, TABLE, TF, STOOLS, PROPS, TABLE_DATES,
    SCENE_OF, SIDE, SCENES, dayOf, sceneOf, plan, houseFrame,
  },
});
} // end of the show's own code
}

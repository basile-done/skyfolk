// Skyfolk 0.3.6, show file "wolfauslassen-de": built from src/seasons/wolfauslassen-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "wolfauslassen-de";
export const helpers = ["route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, HELD_K, LOOKS, PAL, STOP, WILD, blank, blankFirst, cardLeg, castPass, defineSeason, edgeLeg, evening, fadeIn, fadeOut, follow, fr, frameHtml, grid, hl, imgHtml, keepChoice, lazyArt, line, out, pen, puff, px, rise, smallHours, stamp, steadyGlowHtml, upperCards, windOf } = K;
{ // the show's own code
// wolfauslassen-de: Wolfauslassen, 10 November at dusk and after (young people with cowbells as big as buckets march behind their herdsman to a farmhouse on a card, ring until the door opens, fall silent at his raised stick, hear the verse, see him paid and march off; in the small hours the bells stand at rest by the dark house)
//
// The custom of the Bavarian Forest (above all Rinchnach) on the eve of St
// Martin's Day. The group itself is called the wolf: no wolf is drawn. The
// Hirte leads with a plain stick (no whip), nobody is masked. The house stands
// on one card with its door a third of the way along; the group comes along
// the card from the far side. The ringing is drawn as heavy marks that are
// part of each ringer's frames, so every one of them stops in the frame the
// stick goes up. With no card of 170 px the Hirte and two pairs march along
// the bottom of the screen and stop dead once. The bells at rest in the small
// hours and the clothes are the show's own.

// ---- art
const WO_PAL = {
  ...PAL,
  J: "#4a4c59", T: "#41543f", B: "#634633", S: "#6d7080", L: "#34353f", C: "#3b3532", H: "#4a3929", h: "#8a7152",
  m: "#8b7a62", M: "#5d5142", N: "#b3a284", z: "#3a2412", q: "#c29658", W: "#eae7dc", Y: "#c9a24a", y: "#ffd23a",
  P: "#e5dcc4", p: "#bfb093", R: "#73412c", Q: "#4f2c1d", D: "#63401f", G: "#3a2412", e: "#4d7a44",
  1: "#f0b24c", F: "#d5dae3", 2: "#ffdc7a", 3: "#3b4459", 4: "#c04f3f",
};
const RW = 26, RH = 23; // a ringer's grid; facing right, the way it marches is mirrored by the actor
const HW = 22, HH = 32, HO = 9; // the Hirte's grid: the figure stands HO rows down, the raised stick above
const SWING = [0, 1, 0, -1, 1, 1, 0, -1, 2, 0]; // the bell's swing per ringer frame (6 and 9: dead still)
const STILL = [6, 9]; // the ringer's frames without a sound: standing, looking round
// Legs from the hip (col 8..11), rows 14..22: [rear foot dx, front foot dx].
const STEPS = [[-2, 2], [0, 0], [-1, 1], [0, 0], [-3, 3], [-1, 3], [0, 0], [-1, 1], [-1, 1], [0, 0]];
const legsOn = (g, top, dx, f) => {
  const [a, b] = STEPS[f] || [0, 0];
  for (let i = 0; i < 9; i++) {
    const k = i / 8, xa = Math.round(8 + dx + a * k), xb = Math.round(10 + dx + b * k), ch = i >= 7 ? "k" : "L";
    hl(g, xa, xa + (i === 8 ? 2 : 1), top + i, ch);
    hl(g, xb, xb + (i === 8 ? 2 : 1), top + i, ch);
  }
};
// The bell, its top at (x, y), swung by s: a flat sheet-metal one, or a round one with a wide mouth.
const bellOn = (g, x, y, s, round) => {
  const rows = round
    ? [[2, 4], [1, 5], [1, 5], [1, 5], [0, 6], [-1, 7], [-1, 7]]
    : [[1, 5], [0, 6], [0, 6], [0, 6], [0, 6], [0, 6], [0, 6]];
  rows.forEach(([a, b], i) => {
    const d = i < 3 ? s : s * 2, yy = y + i;
    hl(g, x + a + d, x + b + d, yy, i === 0 || i === 6 ? "M" : "m");
    if (i > 0 && i < 6) { px(g, x + a + 1 + d, yy, "N"); px(g, x + b + d, yy, "M"); }
    if (i === 6) hl(g, x + a + 2 + d, x + b - 2 + d, yy, "k");
  });
};
// One ringer. o: c coat, hair, woman, round, wet (collar up), open (jacket open), cap (a hand on the cap).
const ringerFrame = (o, f) => {
  const g = grid(RW, RH), [P, H] = pen(g), lean = (y) => (y <= 8 ? -2 : y <= 11 ? -1 : 0), more = f === 7 || f === 8 ? -1 : 0;
  const s = SWING[f];
  legsOn(g, 14, 0, f);
  for (let y = 7; y <= 13; y++) {
    const d = lean(y) + (y <= 9 ? more : 0);
    H(7 + d, 11 + d, y, o.c);
    if (o.open && y <= 12) P(10 + d, y, "W");
  }
  const hx = -2 + more;
  H(8 + hx, 12 + hx, 0, "C"); H(8 + hx, 13 + hx, 1, "C"); H(8 + hx, 14 + hx, 2, "C");
  for (let y = 3; y <= 5; y++) { H(9 + hx, 12 + hx, y, "s"); P(8 + hx, y, o.hair); }
  P(11 + hx, 4, "k");
  if (f === 9) { for (let y = 3; y <= 5; y++) { H(8 + hx, 11 + hx, y, "s"); P(12 + hx, y, o.hair); } P(9 + hx, 4, "k"); }
  if (o.woman) { for (let y = 5; y <= 9; y++) { P(8 + hx, y, o.hair); P(7 + hx, y, o.hair); } }
  P(10 + hx, 6, "s"); P(11 + hx, 6, "s");
  if (o.wet) { P(8 + hx, 5, o.c); P(8 + hx, 6, o.c); P(9 + hx, 6, o.c); P(12 + hx, 6, o.c); }
  H(8, 13, 13, "z"); H(9, 13, 14, "z");
  bellOn(g, 11, 13, s, o.round);
  // both hands at the strap (one holds the cap on in the wind)
  line(g, 7 + lean(8) + more, 8, 12, 12, "S");
  P(12, 12, "s"); P(13, 12, "s");
  if (o.cap) { line(g, 7 + more, 8, 13 + more, 7, "S"); line(g, 13 + more, 7, 12 + more, 3, "S"); P(11 + more, 2, "s"); P(12 + more, 2, "s"); P(12 + more, 3, "s"); }
  return out(g);
};
const ringerSheet = (o) => Array.from({ length: 10 }, (_, f) => ringerFrame(o, f));
// The heavy marks beside each bell, on the frames that ring: one arc on the march, a tall double one at the door.
// Everybody has the same mark in the same frame.
const MARK = ["yy.", ".yy", ".yy", ".yy", ".yy", ".yy", "yy."];
const LOUD = ["y.y.", "yy.y", ".y.y", ".y.y", ".y.y", ".y.y", ".y.y", ".y.y", ".y.y", "yy.y", "y.y."];
const markSheet = Array.from({ length: 10 }, (_, f) => {
  const g = blank(RW, RH);
  if (STILL.includes(f) || f === 4) return g;
  return f < 6 ? stamp(g, MARK, 21, 12 - (f % 2)) : stamp(g, LOUD, 22, f === 7 ? 10 : 8);
});
// Rain flying off a swinging bell, on the ringer's outlined grid (one pixel more each side).
const DROPS = [[[19, 11], [21, 15], [9, 19], [22, 20]], [[20, 9], [22, 13], [8, 17], [21, 22]]];
const dropSheet = Array.from({ length: 10 }, (_, f) => {
  const g = grid(RW + 2, RH + 2);
  if (!STILL.includes(f) && f !== 4) for (const [x, y] of DROPS[f % 2]) { px(g, x + 1, y + 1, "v"); px(g, x + 1, y + 2, "u"); }
  return out(g);
});
// Snow on the cap, the shoulders and the top of the bell (an overlay on the outlined grid, one pixel more each side).
const capSnow = Array.from({ length: 10 }, (_, f) => {
  const g = grid(RW + 2, RH + 2), [, H] = pen(g), more = f === 7 || f === 8 ? -1 : 0, s = SWING[f];
  H(9 - 2 + more, 13 - 2 + more, 1, "n"); H(9 - 2 + more, 12 - 2 + more, 0, "n"); // the cap
  H(6 + more, 7 + more, 8, "n"); // the shoulders
  H(13 + s, 17 + s, 13, "n"); H(14 + s, 16 + s, 14, "n"); // the bell's top
  return out(g);
});

// The Hirte, facing right (mirrored when he faces the door on the left): hat, plain dark jacket, boots, a plain straight stick.
// Frames: 0-3 walk, 4 jump, 5 slip, 6 stand (stick at his side), 7 half raised, 8 raised, 9 10 the verse, 11 palm out,
// 12 the coin in it, 13 the fist closed, 14 into the pocket, 15 the hat touched.
const hirteBase = (g, f, stoop = 0) => {
  const [P, H] = pen(g);
  legsOn(g, HO + 14, 0, f < 6 ? f : 6);
  for (let y = 7; y <= 13; y++) { const d = stoop ? Math.round(((13 - y) * stoop) / 6) : 0; H(8 + d, 12 + d, HO + y, "J"); }
  const hx = stoop;
  H(8 + hx, 12 + hx, HO + 0, "H"); H(8 + hx, 12 + hx, HO + 1, "h"); H(6 + hx, 14 + hx, HO + 2, "H");
  for (let y = 3; y <= 5; y++) { H(9 + hx, 12 + hx, HO + y, "s"); P(8 + hx, HO + y, "a"); }
  P(11 + hx, HO + 4, "k");
  P(10 + hx, HO + 6, "s"); P(11 + hx, HO + 6, "s");
};
const hirteFrame = (f) => {
  const g = grid(HW, HH), [P, H, V] = pen(g);
  hirteBase(g, f);
  if (f <= 6) { // the stick at his side, as long as his arm
    line(g, 7, HO + 14, 3, HO + 21, "q");
    line(g, 8, HO + 8, 6, HO + 13, "S"); P(6, HO + 13, "s"); P(6, HO + 14, "s");
  } else if (f === 7) {
    V(4, HO - 2, HO + 7, "q");
    line(g, 8, HO + 8, 4, HO + 8, "S"); P(4, HO + 7, "s"); P(5, HO + 7, "s");
  } else { // straight up over his head
    V(6, 0, HO, "q");
    line(g, 8, HO + 8, 6, HO + 1, "S"); P(6, HO, "s"); P(7, HO, "s"); P(6, HO - 1, "s");
  }
  const arm = (x, y) => line(g, 11, HO + 8, x, y, "S");
  if (f <= 10) { arm(12, HO + 13); P(12, HO + 14, "s"); P(13, HO + 14, "s"); }
  else if (f === 11 || f === 12) { arm(16, HO + 12); H(17, 19, HO + 12, "s"); P(17, HO + 11, "s"); if (f === 12) { H(18, 19, HO + 10, "y"); H(18, 19, HO + 11, "y"); } }
  else if (f === 13) { arm(16, HO + 11); H(17, 18, HO + 10, "s"); H(17, 18, HO + 11, "s"); }
  else if (f === 14) { line(g, 11, HO + 8, 14, HO + 11, "S"); line(g, 14, HO + 11, 11, HO + 12, "S"); P(10, HO + 12, "s"); }
  else { line(g, 11, HO + 9, 16, HO + 7, "S"); line(g, 16, HO + 7, 15, HO + 3, "S"); P(15, HO + 2, "s"); P(14, HO + 2, "s"); }
  if (f === 10) P(12, HO + 5, "k"); // the mouth open on the verse
  return out(g);
};
const HIRTE = Array.from({ length: 16 }, (_, f) => hirteFrame(f));
// The verse: marks at his mouth, nowhere else.
const talkSheet = Array.from({ length: 16 }, (_, f) => {
  const g = grid(HW, HH), [P] = pen(g);
  if (f === 9 || f === 10) { // three strokes fanning out from the mouth
    const n = f === 9 ? 3 : 4, x = 15;
    for (let i = 0; i < n; i++) { P(x + i, HO + 3 - i, "y"); P(x + i + 1, HO + 5, "y"); P(x + i, HO + 7 + i, "y"); }
  }
  return out(g);
});
const hirteSnow = Array.from({ length: 16 }, (_, f) => {
  const g = grid(HW + 2, HH + 2), [, H] = pen(g);
  H(9, 13, HO, "n"); H(9, 10, HO + 8, "n"); H(7, 8, HO + 2, "n"); H(14, 15, HO + 2, "n");
  return out(g);
});
// The Hirte in the small hours, without the stick, the lantern hand behind him: 0-3 walk, 4 stand, 5 stooped with a
// hand on each side of the resting bell, 6 the bell a hand's width up, 7 8 reaching back and down with the lantern.
const STOOP = [0, 0, 0, 0, 0, 4, 3, 2, 4];
const nightFrame = (f) => {
  const g = grid(HW, HH), [, H] = pen(g), stoop = STOOP[f], d = Math.round((4 * stoop) / 6);
  hirteBase(g, f < 4 ? f : 6, stoop);
  if (f === 5 || f === 6) {
    const y = f === 5 ? HO + 16 : HO + 13;
    line(g, 9 + d, HO + 9, 13, y, "S"); line(g, 12 + d, HO + 9, 20, y - 1, "S");
    H(13, 14, y, "s"); H(20, 21, y - 1, "s");
  } else {
    const y = f === 7 ? HO + 13 : f === 8 ? HO + 16 : HO + 11;
    if (f < 5) { line(g, 9, HO + 8, 5, HO + 11, "S"); line(g, 5, HO + 11, 4, y, "S"); }
    else line(g, 8 + d, HO + 9, 4, y, "S");
    H(3, 4, y, "s");
    line(g, 11 + d, HO + 9, 12 + d + (stoop ? 2 : 0), HO + 13, "S"); H(12 + d + (stoop ? 2 : 0), 13 + d + (stoop ? 2 : 0), HO + 14, "s");
  }
  return out(g);
};
const NIGHT = Array.from({ length: 9 }, (_, f) => nightFrame(f));
const LANTERN = [[".hhh.", "h...h", ".hhh.", "h222h", "h2y2h", "h222h", "hhhhh"]];
// The bank of fog the group comes out of: pale, low and ragged-edged.
function fogBank(w, h) {
  const g = grid(w, h);
  const blob = (cx, cy, rx, ry) => {
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
      if (d <= 0.6 || (d <= 1 && (x + y) % 2)) px(g, x, y, "F");
    }
  };
  for (let x = 12, i = 0; x < w - 8; x += 9, i++) blob(x, h - 8 - (i % 3) * 2, 11, 7 + (i % 2));
  blob(w - 22, 13, 16, 11); blob(w - 36, 17, 14, 9);
  return out(g);
}
// A bell standing on the ground (its loop of strap on top).
const restBell = (round) => { const g = grid(11, 9), [, H] = pen(g); H(4, 6, 0, "z"); H(4, 4, 1, "z"); H(6, 6, 1, "z"); bellOn(g, 2, 2, 0, round); return out(g); };
// The marks heard before anybody is seen, at the screen's edge.
const EDGE = [["..y...y", ".yy..yy", "yy..yy.", "yy..yy.", "yy..yy.", ".yy..yy", "..y...y"], ["...y...y", "..yy..yy", ".yy..yy.", ".yy..yy.", ".yy..yy.", "..yy..yy", "...y...y"].map((r) => r.slice(0, 7))];

// The farmhouse: a wide low front, the window left of the door. f: door 0 shut, 1 ajar, 2 open; arm 0 none, 1 empty hand, 2 with the coin; curtain moved.
const HOUSE_KEYS = ["shut", "curtain", "ajar", "open", "arm", "coin"];
const farm = (narrow, light, key, sash) => {
  const W = narrow ? 30 : 50, g = grid(W, 36), [P, H, V] = pen(g), dc = narrow ? 19 : 38;
  const lit = light === "dusk" ? "1" : light === "night" ? "2" : "3";
  for (let y = 0; y < 11; y++) H(Math.max(0, 6 - y), Math.min(W - 1, W - 7 + y), y, y === 10 ? "Q" : y % 3 === 2 ? "Q" : "R");
  for (let y = 11; y < 36; y++) H(1, W - 2, y, y < 14 ? "b" : "P");
  H(1, W - 2, 14, "p"); V(1, 14, 35, "b"); V(W - 2, 14, 35, "b"); H(1, W - 2, 35, "p"); H(1, W - 2, 34, "p");
  // the window, its shutters and curtain
  const wx = narrow ? 3 : 9, ww = narrow ? 7 : 12;
  for (let y = 18; y <= 28; y++) H(wx, wx + ww - 1, y, lit);
  H(wx - 1, wx + ww, 17, "G"); H(wx - 1, wx + ww, 29, "G"); V(wx - 1, 17, 29, "G"); V(wx + ww, 17, 29, "G");
  V(wx + (ww >> 1), 18, 28, "G"); H(wx, wx + ww - 1, 22, "G");
  if (!narrow) { for (let y = 17; y <= 29; y++) { H(wx - 4, wx - 2, y, "e"); H(wx + ww + 1, wx + ww + 3, y, "e"); } }
  if (light !== "off") { const c = key === "curtain" ? 4 : 2; for (let y = 18; y <= 27; y++) H(wx, wx + Math.max(0, c - (y > 23 ? 1 : 0)) - 1, y, "4"); V(wx + ww - 1, 18, 25, "4"); }
  if (sash) { // one sash swung out, a second head listening in the open window
    for (let y = 18; y <= 28; y++) H(wx + (ww >> 1) + 1, wx + ww - 1, y, lit);
    const hx = wx + (ww >> 1) + 1;
    H(hx, hx + 3, 21, "a"); H(hx, hx + 3, 22, "a"); for (let y = 23; y <= 25; y++) H(hx, hx + 2, y, "s"); P(hx, 24, "k"); V(hx + 3, 23, 25, "a"); H(hx - 1, hx + 4, 26, "B"); H(hx - 1, hx + 4, 27, "B"); H(hx - 1, hx + 4, 28, "B");
    for (let y = 18; y <= 28; y++) H(wx + ww + 1, wx + ww + 3, y, y === 18 || y === 23 || y === 28 ? "G" : "v");
  }
  // the door
  H(dc - 7, dc + 7, 13, "G"); V(dc - 7, 13, 35, "G"); V(dc + 7, 13, 35, "G");
  for (let y = 14; y <= 35; y++) H(dc - 6, dc + 6, y, "D");
  for (const x of [dc - 3, dc + 1, dc + 4]) V(x, 15, 34, "G");
  P(dc + 4, 25, "y");
  if (key === "ajar") for (let y = 14; y <= 35; y++) H(dc + 3, dc + 6, y, lit);
  if (key === "open" || key === "arm" || key === "coin") {
    for (let y = 14; y <= 35; y++) { H(dc - 3, dc + 6, y, lit); H(dc - 6, dc - 4, y, "D"); }
    V(dc - 4, 14, 35, "G");
    // the forearm in a shirt sleeve, rising from the elbow behind the door's leaf to the hand
    const rise = [30, 29, 29, 28, 27, 27, 26, 25, 24, 24, 24]; // the sleeve's top row, from the jamb on
    rise.forEach((y, i) => { const x = dc - 3 + i; P(x, y - 1, "G"); V(x, y, y + 2, "W"); P(x, y + 2, "p"); P(x, y + 3, "G"); });
    V(dc + 6, 24, 26, "p");
    H(dc + 8, dc + 9, 24, "s"); H(dc + 8, dc + 10, 25, "s");
    if (key === "coin") { H(dc + 9, dc + 10, 23, "y"); H(dc + 9, dc + 10, 24, "y"); }
  }
  return out(g);
};
const HOUSE_DOOR = { wide: 38, narrow: 19 };
const houseSheet = (narrow, light) => [...HOUSE_KEYS.map((k) => farm(narrow, light, k, false)), ...HOUSE_KEYS.map((k) => farm(narrow, light, k, true))];

const art = (frames, o) => ({ frames, pal: WO_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
// Six ringers: coats, hair, two young women, two of the six with the round bell.
const LOOKS_OF = [
  { c: "J", hair: "a" }, { c: "T", hair: "b", round: true }, { c: "B", hair: "Y", woman: true },
  { c: "T", hair: "a" }, { c: "J", hair: "b", round: true, woman: true }, { c: "B", hair: "k" },
];
const VARIANTS = { "": {}, Wet: { wet: true }, Open: { open: true }, Cap: { cap: true } };
const RINGERS = Object.fromEntries(LOOKS_OF.flatMap((o, i) => Object.entries(VARIANTS).map(([v, more]) => [`r${i}${v}`, ringerSheet({ ...o, ...more })])));
const ART = {
  ...Object.fromEntries(Object.entries(RINGERS).map(([n, f]) => [n, art(f)])),
  marks: art(markSheet), drops: over(dropSheet), lastDrops: over([dropSheet[7]]), capSnow: over(capSnow),
  hirte: art(HIRTE), talk: art(talkSheet), hirteSnow: over(hirteSnow), night: art(NIGHT),
  lantern: art(LANTERN), bell: art([restBell(false)]), bellRound: art([restBell(true)]), edge: art(EDGE), fog: art([fogBank(62, 30)], { ring: false }),
  house: art(houseSheet(false, "dusk")), houseNight: art(houseSheet(false, "night")), houseDark: art(houseSheet(false, "off")),
  small: art(houseSheet(true, "dusk")), smallNight: art(houseSheet(true, "night")), smallDark: art(houseSheet(true, "off")),
};
const sprites = lazyArt(ART);
const HF = { stand: 6, half: 7, up: 8, talk: [9, 10], palm: 11, paid: 12, fist: 13, pocket: 14, hat: 15 };
const RF = { stand: 6, slip: 5, look: 9, ring: 7 };

// ---- the story's choices (pure; the unit tests check it)
//   scene: round (dusk and the evening), wait (the small hours) or none.
function plan(ctx) {
  const f = ctx.family, wild = WILD(f), small = smallHours(ctx);
  const scene = small ? "wait" : ctx.phase === "dusk" || ctx.phase === "night" ? "round" : "none";
  return {
    scene,
    pairs: f === "storm" ? 2 : 3,
    speed: wild ? 66 : 44,
    silence: f === "storm" ? 1000 : 2000,
    shutFast: wild,
    light: scene === "wait" ? "off" : ctx.phase === "night" ? "night" : "dusk",
    wet: f === "rain" || f === "storm",
    wind: windOf(ctx) >= 2,
    snow: f === "snow" || ctx.band === "freezing",
    slip: ctx.band === "freezing",
    fog: f === "fog",
    mild: (Number.isFinite(ctx.temperature) ? ctx.temperature >= 12 : ["mild", "warm", "hot"].includes(ctx.band)) && !wild && f !== "rain",
  };
}
// The stage on a card w px wide (pure): where the house stands (left, px from the card's left), where the Hirte stops
// (from the card's left) and the ringers' places; null when the card is too narrow for the door. The ringers stand in
// pairs, one pair behind the other: the first of a pair on the far side (back), its partner half a figure back.
function stageOn(w, pairs) {
  if (w < 170) return null;
  const narrow = w < 300, dc = HOUSE_DOOR[narrow ? "narrow" : "wide"], door = 2 * dc + 3, two = w < 240 ? 2 : pairs;
  const gap = narrow ? 32 : 38, first = narrow ? 28 : 36, last = w - (narrow ? 14 : 16);
  const doorAt = Math.max(door, Math.min(Math.round(w / 3), last - gap - first - (two - 1) * 64 - 22));
  const left = doorAt - door, hirte = doorAt + gap, from = hirte + first;
  const off = last - from >= (two - 1) * 64 + 22 ? 22 : 16, apart = Math.min(70, (last - from - off) / (two - 1));
  const xs = Array.from({ length: 2 * two }, (_, i) => Math.round(from + (i >> 1) * apart + (i % 2) * off));
  return { narrow, left, door: doorAt, hirte, xs, back: xs.map((_, i) => i % 2 === 0) };
}
const HOUSE_DECOR = { id: "wo-house" };
// the leader's name, written out for the self-test's conformance check
const HERDSMAN = { name: "hirte" };
const BELL_AT = (i) => 14 + i * 17; // the bells at rest, px right of the house's picture

const houseName = (s, light) => (s.narrow ? "small" : "house") + (light === "night" ? "Night" : light === "off" ? "Dark" : "");
const frameOf = (s) => HOUSE_KEYS.indexOf(s.key) + (s.sash ? HOUSE_KEYS.length : 0);
function drawHouse(box) {
  const S = sprites(), c = box.card, s = box.data.spots.find((k) => k.el === c.el), sp = S[houseName(s, s.light)];
  const up = sp.h - (box.y + box.h - c.top), lo = box.x, hi = box.x + Math.max(0, box.w - sp.w);
  const x = Math.max(lo, Math.min(hi, Math.round(box.x + s.left))), left = x - lo;
  if (up > 0) box.held = [{ l: x, r: x + sp.w, t: c.top - up, b: c.top, k: HELD_K }];
  let html = "";
  if (s.light !== "off") {
    const bright = s.light === "night" ? 1 : 0.6, open = s.key === "open" || s.key === "arm" || s.key === "coin";
    const top = box.h - sp.h, wx = s.narrow ? 15 : 30, dx = 2 * HOUSE_DOOR[s.narrow ? "narrow" : "wide"] + 3;
    html += steadyGlowHtml(s.light === "night" ? 38 : 28, left + wx, top + 48, { opacity: bright });
    if (open) html += steadyGlowHtml(44, left + dx, top + 50, { opacity: bright });
  }
  html += frameHtml(sp, frameOf(s), left, box.h - sp.h, { foot: true, attrs: `data-spot data-light="${s.light}" data-key="${s.key}" data-sash="${s.sash ? 1 : 0}"` });
  if (s.bells) [0, 1, 2, 3, 4, 5].forEach((i) => {
    if (i === s.lifted) return;
    const b = S[i === 1 || i === 4 ? "bellRound" : "bell"];
    html += imgHtml(b, left + sp.w + BELL_AT(i) - 8 - b.w / 2, box.h - b.h, { attrs: `data-bell="${i}"` });
  });
  box.el.innerHTML = html;
  Object.assign(s, { x0: x, w: sp.w, cx: x + sp.w / 2, top: c.top });
}
// The houses on the cards (two on a wide dashboard, taking turns): → the decoration, or null.
function housesFor(run, p) {
  const st = run.wo || (run.wo = { els: new Set(), turn: 0 });
  if (!st.d || st.d.dead) {
    const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 68), spot = { w: 100, up: 74 };
    let pool = blankFirst(upperCards(cards, 240, 0.9), spot);
    if (!pool.length) pool = blankFirst(upperCards(cards, 170, 0.9), spot);
    const low = pool.filter((c) => c.room >= 140), from = low.length ? low : pool; // not the row right under the heading, where it has a choice
    const list = keepChoice(from, st.els, innerWidth >= 900 ? 2 : 1, (c) => from.some((k) => k.el === c.el), spot);
    if (!list.length) return null;
    st.d = run.decorate({
      id: HOUSE_DECOR.id, zone: "top", h: 90, inset: 0, sink: 2,
      data: { spots: list.map((c) => ({ el: c.el, key: "shut", light: p.light, ...stageOn(c.width, p.pairs) })) },
      pick: (cs, d) => cs.filter((c) => d.data.spots.some((s) => s.el === c.el)),
      draw: drawHouse,
      grow: (box) => fadeIn(box, 500), leave: fadeOut,
    });
  }
  return st.d;
}
const setHouse = (d, s, o) => { Object.assign(s, o); if (d && !d.dead) DECOR.redraw(d); };

// ---- the group
function ringer(X, i, k) {
  const { C, S, run, P, look } = X;
  const v = P.wind && i === 2 ? "Cap" : P.wet ? "Wet" : P.mild ? "Open" : "";
  const a = C.actor(S[`r${i}${v}`], "ringer", { dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, brow: [-4, 10], mouth: [-4, 12] });
    const m = run.wear(el, S.marks, null, null, "marks");
    if (P.fog) { m.style.opacity = "0.45"; if (k % 2) m.style.display = "none"; }
    if (P.wet) run.wear(el, S.drops, null, null, "drops");
    if (P.snow) run.wear(el, S.capSnow, null, null, "snowcap");
  } });
  a.el.dataset.n = k;
  lean(P, a);
  return { a, i, k };
}
const lean = (P, a) => { if (P.wind) { a.el.sq.style.transformOrigin = "50% 100%"; a.el.sq.style.transform = "rotate(-10deg)"; } };
function herdsman(X) {
  const { C, S, run, P, look } = X;
  const a = C.actor(S.hirte, HERDSMAN.name, { dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, brow: [2, 24], mouth: [4, 30] });
    run.wear(el, S.talk, null, null, "talk");
    if (P.snow) run.wear(el, S.hirteSnow, null, null, "snowcap");
  } });
  lean(P, a);
  return a;
}
const ringOn = (X, m, dir) => X.C.cycle(m.a, RF.ring, 2, 420, dir);
// The drops already in the air when the bells stop fall on and are gone.
function dropsFall(X, a) {
  a.el.fl.insertAdjacentHTML("beforeend", imgHtml(X.S.lastDrops, 0, 0, { attrs: 'data-wo="falling"' }));
  const img = a.el.fl.lastElementChild;
  X.run.fx(img, [{ transform: "translateY(0px)", opacity: 1 }, { transform: "translateY(10px)", opacity: 0 }], { duration: 400, easing: "ease-in", fill: "forwards" });
  X.run.later(420, () => img.remove());
}
const allStill = (X, dir) => X.M.forEach((m) => { if (X.P.wet) dropsFall(X, m.a); X.C.pose(m.a, RF.stand, dir); });
const fade = (X, el, from, to, ms) => X.C.move(el, [{ opacity: from }, { opacity: to }], ms);
const LIFT = 4; // how far the partner on the far side stands higher than the near one
// Fade a figure in as it passes `edge` walking left, or out walking right; in fog slowly, from pale to full.
const fadeAt = (X, a, delay, ms, from, to) => X.run.later(Math.max(0, delay), () => X.run.fx(a.el, [{ opacity: from }, { opacity: to }], { duration: ms, fill: "forwards" }));
// Out of the fog a ringer's lower half, bell and legs, clears first; the head and shoulders follow (a mask that
// slides up off the figure).
function headAfter(X, a, delay) {
  const st = a.el.sq.style, at = (y) => ({ maskPosition: `0px ${y}px` });
  Object.assign(st, { maskImage: "linear-gradient(transparent 94px, #000 102px)", maskSize: "100% 200px", maskRepeat: "no-repeat", maskPosition: "0px -74px" });
  X.run.later(Math.max(0, delay), () => X.run.fx(a.el.sq, [at(-74), at(-102)], { duration: 900, fill: "forwards" }).finished.then(() => { st.maskImage = ""; }, () => {}));
}
// The whole group comes in from the far end as it marches: everybody at the same distance, in one step. In fog the
// Hirte, who has no bell, stays pale until the first bells are clear.
function comeIn(X, group, xs, far, y) {
  const { C, L, P } = X, dist = far - xs[0];
  return Promise.all(group.map(({ a, lift }, i) => {
    const x0 = xs[i] + dist;
    C.place(a, x0, y - lift, -1);
    a.el.style.opacity = "0";
    const inAt = ((x0 - far) / a.speed) * 1000;
    if (!P.fog) fadeAt(X, a, inAt, 400, 0, 1);
    else if (i) { fadeAt(X, a, inAt, 500, 0, 1); headAfter(X, a, inAt + 1100); }
    else { fadeAt(X, a, inAt, 600, 0, 0.35); fadeAt(X, a, inAt + 1600, 700, 0.35, 1); }
    return C.walk(a, L, xs[i]);
  }));
}
// Off the way they came: everybody the same distance, each fading out at the card's far end.
function goOut(X, group, far) {
  const { C, L, P } = X, ms = P.fog ? 1300 : 450, dist = far - Math.min(...group.map((g) => g.a.x));
  return Promise.all(group.map(({ a }) => {
    fadeAt(X, a, ((far - a.x) / a.speed) * 1000 - ms, ms, 1, 0);
    return C.walk(a, L, a.x + dist);
  }));
}
// The bank of fog where the group comes in, behind them; on the way off it lies in front.
function fogAt(X, x, y) {
  const { C, S } = X, a = C.actor(S.fog, "fog");
  C.place(a, x, y, 1);
  a.el.style.opacity = "0";
  return a;
}
const thicken = (X, a, to, ms = 900) => X.C.move(a.el, [{ opacity: +a.el.style.opacity }, { opacity: to }], ms);
// The marks at the screen's edge before anybody is seen.
async function heard(X, y, x, n) {
  const { C, S } = X, a = C.actor(S.edge, "heard");
  C.place(a, x, y, 1);
  if (X.P.fog) a.el.fl.style.opacity = "0.6";
  for (let i = 0; i < n; i++) { C.pose(a, i % 2, 1); if (!(await C.wait(280))) return false; }
  return fade(X, a.el, 1, 0, 200);
}

async function round(X, d, s, card) {
  const { C, P, S, run } = X;
  const y = card.top - (card.cap ? 2 : 0), far = card.r - 12, at = stageOn(card.width, P.pairs), x = (v) => card.l + v;
  const off = s.x0 - card.l - at.left; // the house as drawn
  const door = x(at.door + off), hx = x(at.hirte + off), xs = at.xs.map((v) => x(v + off));
  const bank = P.fog ? fogAt(X, far - 30, y + 4) : null;
  if (bank) await $(thicken(X, bank, 0.8));
  await $(heard(X, y - 6, bank ? far - 34 : Math.min(innerWidth - 12, card.r - 8), 6));
  const M = []; // pair by pair, the far partner first, so the near one lies over it
  xs.forEach((_, k) => { M[k] = ringer(X, P.pairs === 2 || at.narrow && xs.length === 4 ? [0, 1, 2, 4][k] : k, k); });
  X.M = M;
  const h = herdsman(X);
  [h, ...M.map((m) => m.a)].forEach((a) => { a.speed = P.speed; C.place(a, -999, y, -1); });
  const group = [{ a: h, lift: 0 }, ...M.map((m) => ({ a: m.a, lift: at.back[m.k] ? LIFT : 0 }))];
  if ((await comeIn(X, group, [hx, ...xs], far, y)).some((g) => !g)) throw STOP;
  C.pose(h, HF.stand, -1);
  M.forEach((m) => ringOn(X, m, -1));
  if (bank) thicken(X, bank, 0, 1500); // all out of it: the bank thins away
  // they ring on at the door, harder; on ice one foot slips, the bell clanks out of step and the others look
  await $(C.wait(900));
  if (P.slip) {
    const one = M[2];
    C.pose(one.a, RF.slip, -1);
    run.fx(one.a.el.fr, [{ transform: "rotate(0deg)" }, { transform: "rotate(12deg)" }, { transform: "rotate(-7deg)" }, { transform: "rotate(0deg)" }], { duration: 700 });
    await $(C.wait(300));
    M.forEach((m) => { if (m !== one) C.pose(m.a, m.k < one.k ? RF.look : RF.stand, -1); });
    await $(C.wait(800));
    M.forEach((m) => ringOn(X, m, -1));
  }
  setHouse(d, s, { key: "curtain" });
  await $(C.wait(1100));
  setHouse(d, s, { key: "shut" });
  await $(C.wait(600));
  setHouse(d, s, { key: "ajar" });
  await $(C.wait(350));
  setHouse(d, s, { key: "open" });
  await $(C.wait(1000));
  // the stick goes up: every bell hangs still, every mark is gone
  C.pose(h, HF.half, -1);
  allStill(X, -1); // in the frame the stick starts to rise
  await $(C.wait(200));
  C.pose(h, HF.up, -1);
  await $(C.wait(P.silence));
  // the verse, at his mouth alone
  for (let t = 0; t < 3000; t += 300) {
    C.pose(h, HF.talk[(t / 300) % 2], -1);
    if (P.snow && t % 900 === 0) puff(run, h.x - 20, y - 30, { n: 5, spread: 8, colour: "#eef4fa" });
    await $(C.wait(300));
  }
  C.pose(h, HF.up, -1);
  await $(C.wait(300));
  // the coin: the fingers at the door hold it until it lies in his palm, then into his pocket; he touches his hat
  setHouse(d, s, { key: "coin" });
  C.pose(h, HF.palm, -1);
  await $(C.wait(900));
  C.pose(h, HF.paid, -1); // it lies in his palm, the fingers still on it
  await $(C.wait(700));
  setHouse(d, s, { key: "arm" });
  await $(C.wait(700));
  C.pose(h, HF.fist, -1);
  await $(C.wait(600));
  C.pose(h, HF.pocket, -1);
  await $(C.wait(800));
  setHouse(d, s, { key: "open" });
  C.pose(h, HF.hat, -1);
  await $(C.wait(800));
  // the stick comes down and every bell starts together; they turn and march out the way they came
  C.pose(h, HF.half, -1);
  M.forEach((m) => ringOn(X, m, -1));
  await $(C.wait(150));
  C.pose(h, HF.stand, -1);
  await $(C.wait(500));
  // about turn: the partner now behind is the near one
  M.forEach((m) => { ringOn(X, m, 1); C.place(m.a, m.a.x, y - (at.back[m.k] ? 0 : LIFT), 1); });
  [...M].reverse().forEach((m) => m.a.el.parentNode.appendChild(m.a.el));
  C.pose(h, HF.stand, 1);
  if (bank) { bank.el.parentNode.appendChild(bank.el); thicken(X, bank, 0.8, 1500); }
  const away = [goOut(X, group, far)];
  if (bank) run.later(((far - hx) / P.speed) * 1000, () => thicken(X, bank, 0, 700));
  run.later(P.shutFast ? 250 : 1200, () => setHouse(d, s, { key: P.shutFast ? "shut" : "ajar" }));
  if (!P.shutFast) run.later(1700, () => setHouse(d, s, { key: "shut" }));
  await Promise.all(away);
  await $(C.wait(700));
  return true;
}
// No card wide enough: the Hirte and two pairs along the bottom of the screen, one dead stop under the raised stick.
async function march(X) {
  const { C, L, P, S } = X, y = L.y, w = innerWidth;
  const M = [];
  [0, 1, 2, 3].forEach((k) => { M[k] = ringer(X, [0, 1, 2, 4][k], k); }); // pair by pair, the far partner first
  X.M = M;
  const h = herdsman(X), group = [h, ...M.map((m) => m.a)], halt = Math.round(w * 0.22);
  const lift = (i) => (i % 2 ? LIFT : 0), dx = [0, 36, 58, 100, 122];
  group.forEach((a, i) => { a.speed = P.speed; C.place(a, w + 30 + dx[i], y - lift(i), -1); });
  if (P.fog) thicken(X, fogAt(X, w - 40, y + 4), 0.8);
  const go = (to) => Promise.all(group.map((a, i) => C.walk(a, L, to + dx[i])));
  if ((await go(halt)).some((g) => !g)) throw STOP;
  C.pose(h, HF.half, -1);
  allStill(X, -1);
  await $(C.wait(200));
  C.pose(h, HF.up, -1);
  await $(C.wait(P.silence));
  C.pose(h, HF.stand, -1);
  if ((await go(-30 - dx[4])).some((g) => !g)) throw STOP;
  return true;
}
// The small hours: six bells in a row by the dark house; the Hirte comes with a lantern, weighs one, goes.
async function waiting(X, d, s, card) {
  const { C, S, run, look } = X, y = card.top - (card.cap ? 2 : 0);
  const i = 5, bx = s.x0 + s.w + BELL_AT(i) - 8, hx = bx + 15, far = Math.min(card.r - 10, hx + 80);
  // the lantern is its own figure, always in his hand or on the ground, on the side away from the bells
  const lan = C.actor(S.lantern, "lantern", { speed: 38 });
  lan.still = 0;
  lan.el.style.opacity = "0";
  run.glow(lan.el, 40, S.lantern.w / 2, S.lantern.h / 2);
  const a = C.actor(S.night, "hirte", { speed: 38, dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, mouth: [4, 30] }) });
  const BEHIND = 16, CARRY = 9;
  const hold = async (frame, low) => { C.pose(a, frame, -1); C.place(lan, hx + BEHIND, y - low, 1); return C.wait(260); };
  await $(C.wait(1500));
  C.place(a, far, y, -1);
  C.place(lan, far + BEHIND, y - CARRY, 1);
  const show = [a, lan].map((k) => fade(X, k.el, 0, 1, 500));
  if ((await Promise.all([C.walk(a, X.L, hx), C.walk(lan, null, hx + BEHIND)])).some((g) => !g)) throw STOP;
  await Promise.all(show);
  C.pose(lan, 0, 1); // the walk leaves it on the standing frame, which it has not
  C.pose(a, 4, -1);
  await $(C.wait(500));
  // the lantern is set down behind him
  await $(hold(7, 6));
  await $(hold(8, 0));
  await $(C.wait(300));
  await $(hold(4, 0));
  await $(C.wait(300));
  // a hand on each side of the bell: up a hand's width, weighed, and down without a sound
  const bell = C.actor(S.bell, "bell");
  C.place(bell, bx, y, 1);
  a.el.parentNode.appendChild(a.el);
  setHouse(d, s, { lifted: i });
  C.pose(a, 5, -1);
  await $(C.wait(700));
  C.pose(a, 6, -1);
  await $(C.move(bell.el, [C.at(bell, bx, y), C.at(bell, bx, y - 6)], 500, "ease-in-out"));
  await $(C.wait(1600));
  C.pose(a, 5, -1);
  await $(C.move(bell.el, [C.at(bell, bx, y - 6), C.at(bell, bx, y)], 700, "ease-in-out"));
  await $(C.wait(600));
  setHouse(d, s, { lifted: null });
  bell.el.remove();
  C.pose(a, 4, -1);
  await $(C.wait(400));
  // and the lantern taken up again
  await $(hold(8, 0));
  await $(C.wait(200));
  await $(hold(7, 6));
  await $(hold(4, CARRY));
  await $(C.wait(300));
  C.pose(a, 4, 1);
  C.place(lan, hx - BEHIND, y - CARRY, 1);
  await $(C.wait(300));
  [a, lan].forEach((k) => fadeAt(X, k, ((far - hx) / k.speed) * 1000 - 500, 500, 1, 0));
  if ((await Promise.all([C.walk(a, X.L, far), C.walk(lan, null, far - BEHIND)])).some((g) => !g)) throw STOP;
  await $(C.wait(800));
  return true;
}

async function wolfauslassen(run, ctx) {
  const P = plan(ctx);
  if (P.scene === "none") return run.sleep(2000);
  if (!(await run.settle(800))) return;
  const S = sprites(), d = housesFor(run, P), st = run.wo;
  const spots = d ? d.data.spots : [], s = spots.length ? spots[st.turn++ % spots.length] : null;
  const card = s && DECOR.forPass(run.owner).find((c) => c.el === s.el);
  if (card) spots.forEach((k) => setHouse(d, k, { light: P.light, key: "shut", bells: P.scene === "wait" && k === s, lifted: null, sash: P.mild && P.scene === "round" }));
  const L = card ? cardLeg(card, -1, 14) : edgeLeg(-1, 40);
  return castPass(run, { legs: card ? [L] : null, speed: P.speed, cycle: 480, stand: RF.stand }, async (C) => {
    const X = { run, ctx, P, S, C, L, look: LOOKS.of(ctx), M: [] };
    if (card) {
      if (!(await C.wait(300)) || s.x0 == null) return false;
      try { await (P.scene === "wait" ? waiting(X, d, s, card) : round(X, d, s, card)); }
      finally { setHouse(d, s, { key: "shut", lifted: null }); }
    } else if (P.scene === "round") await march(X);
    else { // no house to wait by: six bells along the bottom of the screen
      const bells = [0, 1, 2, 3, 4, 5].map((i) => { const a = C.actor(S[i === 1 || i === 4 ? "bellRound" : "bell"], "bell"); C.place(a, Math.round(innerWidth * 0.3) + i * 20, L.y, 1); fade(X, a.el, 0, 1, 500); return a; });
      await C.wait(9000);
      await Promise.all(bells.map((a) => fade(X, a.el, 1, 0, 600)));
    }
    return true;
  });
}

defineSeason({
  id: "wolfauslassen-de",
  name: "Wolfauslassen",
  since: "0.3.3",
  version: 2,
  aka: ["Wolfausläuten"],
  cultures: ["germany"],
  date: DATE.fixed(11, 10),
  region: ["Bavaria"],
  parts: { lead: { days: 0 }, day: { phases: ["dusk", "night"] }, after: { days: 0 } },
  snowCaps: true,
  play: wolfauslassen,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "dusk" },
    actor: { name: "the Hirte with his stick", select: '[data-sf-actor="hirte"]' },
    decor: { name: "the farmhouse", id: "wo-house", min: 1 },
  },
  internals: { ART, WO_PAL, HF, RF, RINGERS, HIRTE, NIGHT, HOUSE_KEYS, HOUSE_DOOR, markSheet, talkSheet, dropSheet, plan, stageOn, sprites },
});
} // end of the show's own code
}

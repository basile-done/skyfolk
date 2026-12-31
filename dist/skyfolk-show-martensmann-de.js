// Skyfolk 0.3.6, show file "martensmann-de": built from src/seasons/martensmann-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "martensmann-de";
export const helpers = ["diary","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, blank, blankFirst, breath, breather, byTop, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, dots, fadeFrame, fadeIn, firstBox, follow, frameHtml, glowHtml, grid, imgHtml, lazyArt, line, mirror, nod, out, pen, propLive, px, shown, stamp, steadyGlowHtml, sway, sweat, windOf } = K;
{ // the show's own code
// martensmann-de: the Martensmann's journey, 9 to 11 November: a coach with one closed barrel of red wine goes from Lübeck to Schwerin (9th the loading and the road, 10th the road and the arrival at dusk, 11th the handing over), with a man in a long dark coat and a broad hat who carries a lantern
//
// One halt card (260 px or more, else 200) with one house front, and the road:
// the row of cards it stands in. Standing, the coach is part of the halt's
// decoration; rolling, the same layers on an actor, swapped in place, so it
// only ever rolls with its pair. The barrel is never opened and has no tap.
// The story per day and time of day is plan(); the barrel and the pair follow
// restState(), from the date and what the date has seen.

// ---- art
const MM_PAL = {
  ...PAL,
  C: "#3f5d4a", D: "#2f4537", W: "#4a3222", Y: "#c9a24a", // the coach: body, its shade, wheels, trim
  h: "#8a4b2a", i: "#b98a52", m: "#2e2520", // bay horses
  M: "#353a4a", H: "#24242c", // the Martensmann's coat and broad hat
  Q: "#514538", J: "#a9a39a", // the driver's coat; grey cloth
  1: "#6f7f52", 2: "#5d7791", 3: "#8a5a6e", 4: "#b08a3c", 5: "#4e7aa0", 6: "#7a8f4a", // warm clothes of today
  S: "#cbbfa0", // headscarf
  P: "#e4d9c2", F: "#6e4a32", R: "#5c5864", G: "#9ec4d8", T: "#5d6b5a", // the house
  Z: "#8f97a3", N: "#7d8a6a", // hoops; a blanket
};
const sheet = (frames, o = {}) => ({ frames, pal: MM_PAL, ...o });

const CW = 80, CH = 36; // the coach's grid (art px): every layer of it
const layer = (fn) => { const g = grid(CW, CH); fn(g, ...pen(g)); return out(g); };
function wheel(g, cx, cy, r, f) {
  const [P] = pen(g);
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
    const q = Math.hypot(x, y);
    if (q <= r + 0.35 && q > r - 1.1) P(cx + x, cy + y, "W");
  }
  const a = (f * Math.PI) / 8;
  for (let k = 0; k < 4; k++) {
    const t = a + (k * Math.PI) / 2;
    line(g, cx, cy, Math.round(cx + Math.cos(t) * (r - 1)), Math.round(cy + Math.sin(t) * (r - 1)), "l");
  }
  P(cx, cy, "Y");
}
// The coach: a flat bed behind, the driver's box in front; wheel frame f.
const chassis = (f) => layer((g, P, H, V) => {
  wheel(g, 9, 30, 5, f);
  wheel(g, 40, 31, 4, f);
  H(0, 27, 24, "l"); H(0, 27, 25, "b"); H(2, 26, 26, "a");
  V(1, 22, 23, "a");
  for (let y = 21; y <= 27; y++) H(26, y < 23 ? 43 : y < 26 ? 44 : 42, y, "C");
  H(26, 43, 21, "Y"); H(27, 42, 27, "D");
  V(26, 16, 20, "D"); V(27, 17, 20, "D"); // the seat's back
  H(43, 49, 27, "a"); V(49, 25, 26, "a"); // footboard
  H(43, 54, 29, "a"); // the pole
});
const CHASSIS = [0, 1, 2, 3].map(chassis);
CHASSIS.push(CHASSIS[0]);

// The barrel on its end, 10 × 11, closed: a lid, staves, two hoops.
const BARREL = [
  "..llllll..",
  ".llllllll.",
  ".abbbbbba.",
  "ZZZZZZZZZZ",
  "abbabbabba",
  "abbabbabba",
  "abbabbabba",
  "abbabbabba",
  "ZZZZZZZZZZ",
  ".abbbbbba.",
  "..aaaaaa..",
];
// The cloth over its top, and snow on it (on the same 10 × 11).
const CLOTH = ["..JJJJJJ..", ".JJJJJJJJ.", "JJJJJJJJJJ", "JJJJJJJJJJ", "J.JJ..JJ.J", "J........J"];
const SNOWLID = ["..nnnnnn..", ".nnnnnnnn."];
// Rolling, seen from its end: a round head with its boards, turned by f.
function barrelRound(f) {
  const g = grid(12, 12), [P] = pen(g);
  for (let y = 0; y < 11; y++) for (let x = 0; x < 11; x++) {
    const q = Math.hypot(x - 5, y - 5), t = (f * Math.PI) / 4, u = (x - 5) * Math.cos(t) + (y - 5) * Math.sin(t);
    if (q <= 5.4) P(x + 1, y + 1, q > 4.2 ? "a" : q > 3.3 ? "Z" : Math.abs(Math.round(u)) === 1 ? "a" : "b");
  }
  return out(g);
}
const BARRELS = [stamp(blank(12, 12), BARREL, 1, 1), ...[0, 1, 2, 3].map(barrelRound)];
const onLid = (rows) => stamp(blank(12, 12), rows, 1, 1);
const BED_AT = [7, 13]; // where the barrel stands on the coach's grid

// Plank: from the ground (left) to the bed (right).
const PLANK = (() => {
  const g = grid(23, 12);
  line(g, 0, 10, 21, 0, "l"); line(g, 0, 11, 22, 0, "b");
  return out(g);
})();

// One horse, 18 × 15, facing right: o.legs "s" stand, "a" / "b" walking.
const HORSE_TOP = [
  "............k.k...",
  "...........mhhh...",
  "..........mmhhkh..",
  ".........mmhhhhhh.",
  "........mmhhh..hh.",
  "..mhhhhhhkhhh.....",
  ".mmhhhhkhkhhh.....",
  "mm.hhhhkhhkh......",
  "mm.hhhhkhhhh......",
  "m..hhhhkhhhh......",
];
const HORSE_LEGS = {
  s: ["...hh......hh.....", "...hh......hh.....", "...hh......hh.....", "...hh......hh.....", "...kk......kk....."],
  a: ["...hh......hh.....", "..h..h....h..h....", "..h..h....h..h....", ".h....h..h....h...", ".k....k..k....k..."],
  b: ["...hh......hh.....", "...hh......hh.....", "..h.h.....h.h.....", "..h.h.....h.h.....", "..k.k.....k.k....."],
};
const horse = (legs) => [...HORSE_TOP, ...HORSE_LEGS[legs]];
const FARH = (rows) => rows.map((r) => r.replace(/h/g, "i"));
// The pair on the coach's grid: two whole horses, the far one a length's step
// ahead and two rows higher, its legs longer so that all eight reach the
// ground; a dark line parts the near horse from it.
const NEAR_AT = [47, 21], FAR_AT = [60, 19];
const pairRows = (legs) => {
  const other = legs === "a" ? "b" : legs === "b" ? "a" : "s";
  const far = FARH([...HORSE_TOP, HORSE_LEGS[other][0], HORSE_LEGS[other][0], ...HORSE_LEGS[other]]);
  const near = stamp(blank(CW, CH), horse(legs), ...NEAR_AT).map((r) => [...r]);
  const is = (x, y) => !!near[y] && !!near[y][x] && near[y][x] !== ".";
  const under = stamp(blank(CW, CH), far, ...FAR_AT).map((r, y) => [...r].map((ch, x) => (is(x, y) ? near[y][x]
    : ch !== "." && (is(x - 1, y) || is(x + 1, y) || is(x, y - 1) || is(x, y + 1)) ? "k" : ch)).join(""));
  return dots(under, [45, 46, 47, 48, 49, 50].map((x) => [x, 29, "k"]));
};
const PAIR = ["a", "s", "b", "s", "s"].map(pairRows);
const BLANKETS = layer((g, P, H) => {
  for (let y = 26; y <= 30; y++) H(50, 55, y, "N");
  for (let y = 24; y <= 27; y++) H(65, 69, y, "N");
  H(50, 55, 30, "D"); H(65, 69, 27, "D");
});
// The manes, apart, to move in the wind: one shape for both horses, at the
// neck of each. [x, how far above the ground]
const MANE = ["..mm", ".mmm", "mmm.", "mm.."];
const MANES = [[106, 32], [132, 36]];
// Only a real wind, as for the coat tails, lifts the far horse's mane too.
const manes = (wind) => (wind >= 2 ? MANES : MANES.slice(0, 1));

// The lantern, lit.
const LANTERN = ["..k..", ".kkk.", "kyyyk", "kynyk", "kyyyk", ".kkk."];

// ---- seated on the box, on the coach's grid
// x: the torso's left column - 1; o: coat, hat ("broad" | "plain"), arm
// ("lantern" | "reins" | "none"), free ("down" | "hatoff" | "hold"), sleep, snow.
function seated(x, o) {
  return layer((g, P, H, V) => {
    const c = o.coat, hy = o.sleep ? 2 : 0, hx = o.sleep ? 2 : 0;
    for (let y = 15; y <= 21; y++) H(x + 1, x + 6, y, c);
    H(x + 1, x + 6, 20, c); H(x + 4, x + 9, 21, c); H(x + 4, x + 9, 20, c);
    V(x + 9, 22, 25, "a"); V(x + 10, 22, 25, "a"); H(x + 9, x + 11, 26, "k");
    if (o.belt) { H(x + 1, x + 6, 18, "a"); H(x + 5, x + 6, 19, "l"); H(x + 5, x + 6, 20, "l"); }
    for (let y = 11; y <= 14; y++) H(x + 2 + hx, x + 5 + hx, y + hy, "s");
    V(x + 2 + hx, 11 + hy, 13 + hy, "a");
    if (o.sleep) H(x + 5 + hx, x + 6 + hx, 12 + hy, "a"); else P(x + 5, 12, "k");
    const broad = o.hat === "broad";
    const hat = (top, dx) => {
      H(x + 2 + dx, x + 5 + dx, top, "H"); H(x + 2 + dx, x + 5 + dx, top + 1, "H");
      H(x + (broad ? 0 : 1) + dx, x + (broad ? 7 : 6) + dx, top + 2, "H");
      if (o.snow) H(x + 2 + dx, x + 5 + dx, top, "n");
    };
    if (o.free === "hatoff") {
      hat(7, 4); H(x + 2, x + 5, 10, "a");
      H(x + 7, x + 9, 16, c); V(x + 10, 11, 16, c); P(x + 10, 10, "s");
    } else {
      hat(8 + hy, hx);
      if (o.free === "hold") { V(x + 7, 11, 16, c); P(x + 7, 10, "s"); }
    }
    if (o.arm === "lantern") {
      V(x, 13, 17, c); H(x, x + 2, 17, c); P(x, 12, "s"); P(x - 1, 12, "s");
      stamp(g.map((r) => r.join("")), [], 0, 0);
    }
    if (o.arm === "reins") { H(x + 5, x + 8, 17, c); P(x + 9, 17, "s"); line(g, x + 10, 18, 56, 25, "k"); }
    if (o.arm === "none") { V(x + 5, 16, 19, c); }
  });
}
const withLantern = (rows, x, y) => stamp(rows, LANTERN, x, y);
function martens(pose, snow) {
  const x = 27, base = { coat: "M", hat: "broad", belt: true, snow };
  if (pose === "stand") {
    const r = layer((g, P, H, V) => {
      for (let y = 15; y <= 22; y++) H(x + 1, x + 6, y, "M");
      H(x + 1, x + 6, 19, "a"); H(x + 5, x + 6, 20, "l"); H(x + 5, x + 6, 21, "l");
      V(x + 2, 23, 25, "a"); V(x + 5, 23, 25, "a"); H(x + 2, x + 3, 26, "k"); H(x + 5, x + 6, 26, "k");
      for (let y = 11; y <= 14; y++) H(x + 2, x + 5, y, "s");
      V(x + 2, 11, 13, "a"); P(x + 5, 12, "k");
      H(x + 2, x + 5, 8, "H"); H(x + 2, x + 5, 9, "H"); H(x, x + 7, 10, "H");
      if (snow) H(x + 2, x + 5, 8, "n");
      V(x + 7, 16, 20, "M"); P(x + 7, 21, "s");
      V(x, 8, 16, "M"); P(x, 7, "s"); P(x - 1, 7, "s");
    });
    return withLantern(r, x - 3, 1);
  }
  const r = seated(x, { ...base, arm: "lantern", free: pose === "sit" ? "down" : pose });
  return withLantern(r, x - 3, 13);
}
const turned = (rows) => { // the seated man facing left, about his own middle
  const g = grid(CW, CH), [P] = pen(g);
  rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") P(2 * 27 + 7 - x, y, ch); }));
  return out(g);
};
const driver = (pose, snow) => seated(38, { coat: "Q", hat: "plain", snow, sleep: pose === "sleep", arm: pose === "sleep" ? "none" : "reins" });

// ---- people on foot (14 × 22; feet on row 21, hats and raised hands above)
// frames: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 hand forward, 8 hand up,
// 9-10 pushing walk, 11 pushing, 12 hand at the hat, 13-14 clap, 15 both
// arms up, 16 pointing, 17 hat held up, 18 looking up, 19-21 leading (both
// hands behind)
const POSES = [["a"], ["s"], ["b"], ["s"], ["a"], ["b"], ["s"], ["s", "fwd"], ["s", "up"], ["a", "push"], ["b", "push"], ["s", "push"], ["s", "brim"], ["s", "clap"], ["s", "apart"], ["s", "stretch"], ["s", "point"], ["s", "hatoff"], ["s", "down", true], ["a", "trail"], ["b", "trail"], ["s", "trail"]];
// o: coat, hat "broad" | "plain" | "cap" | "scarf" | "hood", long, skirt, belt
function person(o, i, snow) {
  const [legs, arm = "down", upward] = POSES[i];
  const g = grid(14, 22), [P, H, V] = pen(g), c = o.coat, y = 3;
  const end = o.long ? 15 : o.skirt ? 15 : 13;
  for (let r = 8; r <= end; r++) H(o.skirt && r > 12 ? 3 : 4, o.skirt && r > 12 ? 10 : 9, r + y, c);
  const feet = { a: [[5, 4], [8, 9]], s: [[6, 6], [7, 7]], b: [[5, 5], [8, 8]] }[legs];
  for (const [top, bot] of feet) { for (let r = end + 1; r <= 17; r++) P(r < 17 ? top : bot, r + y, o.skirt ? "a" : "a"); H(bot, bot + 1, 18 + y, "k"); }
  if (o.belt) { H(4, 9, 12 + y, "a"); H(8, 9, 13 + y, "l"); H(8, 9, 14 + y, "l"); }
  // looking up: the face tipped back, the chin and nose forward, the hat back
  const u = upward ? -1 : 0;
  for (let r = 3; r <= 7; r++) H(5, 8, r + y, "s");
  V(5, 3 + y, 5 + y, "a");
  P(8, 4 + y + u, "k");
  if (upward) { P(9, 3 + y, "s"); P(9, 6 + y, "."); P(5, 6 + y, "a"); }
  const hat = (dy, dx = 0) => {
    const top = y + dy;
    if (o.hat === "broad") { H(5 + dx, 8 + dx, top, "H"); H(5 + dx, 8 + dx, top + 1, "H"); H(3 + dx, 10 + dx, top + 2, "H"); }
    else if (o.hat === "plain") { H(5 + dx, 8 + dx, top + 1, "H"); H(4 + dx, 9 + dx, top + 2, "H"); }
    else if (o.hat === "cap") { H(5 + dx, 8 + dx, top + 1, o.cap || "a"); H(5 + dx, 9 + dx, top + 2, o.cap || "a"); }
    else if (o.hat === "scarf") { H(5, 8, top + 1, "S"); H(4, 8, top + 2, "S"); V(4, top + 3, top + 6, "S"); P(5, top + 6, "S"); }
    else if (o.hat === "hood") { H(5, 8, top + 1, c); H(4, 9, top + 2, c); V(4, top + 3, top + 7, c); V(9, top + 3, top + 3, c); }
    else H(5, 8, top + 2, "a");
    if (snow) H(5 + dx, 8 + dx, top + (o.hat === "broad" ? 0 : 1), "n");
  };
  if (arm === "hatoff") { H(5, 8, 2 + y, "a"); hat(-2, 3); } else hat(u, u);
  // the back arm (the Martensmann's lantern hand: at column 2, row 12)
  if (arm === "stretch") { line(g, 3, 9 + y, 0, 2 + y, c); line(g, 4, 9 + y, 1, 2 + y, c); P(0, 1 + y, "s"); }
  else if (arm === "trail") { H(1, 4, 9 + y, c); P(0, 9 + y, "s"); H(1, 4, 11 + y, c); P(0, 11 + y, "s"); }
  else if (arm !== "push") { V(3, 8 + y, 11 + y, c); P(2, 12 + y, "s"); P(3, 8 + y, c); }
  const front = () => { V(9, 9 + y, 11 + y, "D"); P(9, 12 + y, "s"); };
  if (arm === "down") front();
  else if (arm === "trail") {} // both hands are behind
  else if (arm === "fwd") { H(9, 11, 9 + y, "D"); P(12, 9 + y, "s"); }
  else if (arm === "push") { H(8, 11, 9 + y, "D"); P(12, 9 + y, "s"); H(8, 11, 11 + y, c); P(12, 11 + y, "s"); }
  else if (arm === "up") { V(10, 3 + y, 9 + y, "D"); P(10, 2 + y, "s"); P(11, 1 + y, "s"); }
  else if (arm === "brim") { V(10, 4 + y, 9 + y, "D"); P(10, 3 + y, "s"); P(10, 2 + y, "s"); }
  else if (arm === "hatoff") { H(9, 11, 9 + y, "D"); V(11, 2 + y, 9 + y, "D"); P(11, 1 + y, "s"); }
  else if (arm === "clap") { H(9, 10, 10 + y, "D"); P(11, 9 + y, "s"); P(11, 8 + y, "s"); }
  else if (arm === "apart") { H(9, 10, 10 + y, "D"); P(11, 11 + y, "s"); P(11, 7 + y, "s"); }
  else if (arm === "stretch") { line(g, 9, 9 + y, 12, 2 + y, "D"); line(g, 10, 9 + y, 13, 2 + y, "D"); P(13, 1 + y, "s"); }
  else if (arm === "point") { P(9, 9 + y, "D"); P(10, 8 + y, "D"); P(11, 7 + y, "D"); P(12, 6 + y, "s"); P(13, 5 + y, "s"); }
  return out(g);
}
const people = (o, snow) => POSES.map((_, i) => person(o, i, snow));
const KINDS = {
  mm: { coat: "M", hat: "broad", long: true, belt: true },
  driver: { coat: "Q", hat: "plain" },
  man1: { coat: "1", hat: "plain" }, man2: { coat: "2", hat: "cap" },
  woman1: { coat: "3", hat: "scarf", skirt: true }, woman2: { coat: "4", hat: "plain", skirt: true },
};
const HOODED = ["man1", "man2", "woman1", "woman2"];

// A child (12 × 17): 0-3 walk, 4 jump, 5 slip, 6 stand, 7 cap held out, 8 cap
// waved. The cap is a picture of its own, on the head or in the hand.
function child(coat, i, hood) {
  const [legs, arm] = [["a"], ["s"], ["b"], ["s"], ["a"], ["b"], ["s"], ["s", "out"], ["s", "wave"]][i];
  const g = grid(13, 17), [P, H, V] = pen(g);
  for (let r = 8; r <= 12; r++) H(3, 7, r, coat);
  const feet = { a: [[4, 3], [6, 7]], s: [[4, 4], [6, 6]], b: [[4, 4], [6, 6]] }[legs];
  for (const [top, bot] of feet) { P(top, 13, "a"); P(bot, 14, "a"); H(bot, bot + 1, 15, "k"); }
  for (let r = 4; r <= 7; r++) H(3, 6, r, "s");
  H(3, 6, 3, "b"); V(3, 3, 6, "b"); P(6, 5, "k");
  if (hood) { H(3, 6, 3, coat); H(2, 7, 4, coat); V(2, 5, 8, coat); }
  if (arm === "out") { H(7, 9, 10, coat); P(10, 10, "s"); }
  else if (arm === "wave") { V(8, 4, 9, coat); P(8, 3, "s"); }
  else { V(7, 9, 11, coat); P(7, 12, "s"); }
  return out(g);
}
const childSheet = (coat, hood) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => child(coat, i, hood));
const CAP = [".FFFF.", "FFFFFF", "......"];

// Two lead ropes, one in each of the driver's hands (the left end), to the two
// horses' mouths: the far one's near by, the near one's further back. He goes
// LEAD_OFF px before the pair's middle.
const LEAD_OFF = 100;
const REINS = (() => {
  const g = grid(24, 6);
  line(g, 0, 3, 10, 0, "k"); line(g, 0, 5, 23, 2, "k");
  return out(g);
})();
const TAIL = [".cc", "ccc", "c.."]; // a coat tail at the back of the hem
const tailOf = (coat) => TAIL.map((r) => r.replace(/c/g, coat));
const BUCKET = ["kvvvvvk", "bbbbbbb", "ZZZZZZZ", "bbbbbbb", ".bbbbb.", ".ZZZZZ."];
// Snow lying on the roof; the house front behind the halt (32 × 35).
function house(snow) {
  const g = grid(32, 35), [P, H, V] = pen(g);
  for (let y = 0; y <= 12; y++) { const w = Math.round(y * 1.3); H(15 - w, 16 + w, y, "R"); if (snow) { P(15 - w, y, "n"); P(16 + w, y, "n"); P(14 - w, y + 1, "n"); P(17 + w, y + 1, "n"); } }
  for (let y = 13; y <= 34; y++) H(1, 30, y, "P");
  H(0, 31, 13, "F"); H(1, 30, 23, "F"); V(1, 13, 34, "F"); V(30, 13, 34, "F"); V(15, 13, 34, "F");
  line(g, 2, 14, 8, 22, "F"); line(g, 29, 14, 23, 22, "F");
  for (const x of [8, 19]) { for (let y = 15; y <= 20; y++) H(x, x + 4, y, "G"); H(x, x + 4, 17, "F"); V(x + 2, 15, 20, "F"); }
  for (let y = 25; y <= 30; y++) H(4, 10, y, "G"); V(7, 25, 30, "F");
  for (let y = 25; y <= 34; y++) H(19, 25, y, "T"); P(24, 30, "y");
  for (let y = 6; y <= 9; y++) H(14, 17, y, "G");
  return out(g);
}

const ART = {
  chassis: sheet(CHASSIS), pair: sheet(PAIR), blankets: sheet([BLANKETS]),
  mSit: sheet([martens("sit")]), mHat: sheet([martens("hatoff")]), mHold: sheet([martens("hold")]), mStand: sheet([martens("stand")]),
  mSitL: sheet([turned(martens("sit"))]), mHatL: sheet([turned(martens("hatoff"))]), mHoldL: sheet([turned(martens("hold"))]),
  dSit: sheet([driver("sit")]), dSleep: sheet([driver("sleep")]),
  mSitS: sheet([martens("sit", true)]), mHatS: sheet([martens("hatoff", true)]), mStandS: sheet([martens("stand", true)]),
  mSitLS: sheet([turned(martens("sit", true))]), mHatLS: sheet([turned(martens("hatoff", true))]),
  dSitS: sheet([driver("sit", true)]), dSleepS: sheet([driver("sleep", true)]),
  barrel: sheet(BARRELS), cloth: sheet([onLid(CLOTH)]), snowlid: sheet([onLid(SNOWLID)]),
  plank: sheet([PLANK]), mane: sheet([MANE]), lantern: sheet([LANTERN]), ...Object.fromEntries(Object.entries(KINDS).map(([k, o]) => [`tail_${k}`, sheet([k === "mm" ? mirror(tailOf(o.coat)) : tailOf(o.coat)], { ring: false })])),
  reins: sheet([REINS], { ring: false }), reinsBack: sheet([mirror(REINS)], { ring: false }),
  bucket: sheet([BUCKET]), house: sheet([house(false)]), houseSnow: sheet([house(true)]),
  cap: sheet([CAP]),
  kid1: sheet(childSheet("5", false)), kid2: sheet(childSheet("6", false)),
  kid1H: sheet(childSheet("5", true)), kid2H: sheet(childSheet("6", true)),
  ...Object.fromEntries(Object.entries(KINDS).flatMap(([k, o]) => [
    [k, sheet(people(o, false))], [`${k}Snow`, sheet(people(o, true))],
    ...(HOODED.includes(k) ? [[`${k}Hood`, sheet(people({ ...o, hat: "hood" }, false))]] : []),
  ])),
};
const sprites = lazyArt(ART);

// ---- the plan
const SCENES = ["wait", "hitch", "load", "road", "welcome", "halt", "setout", "children", "arrive", "unhitch", "watch", "callers", "handover", "done", "empty"];
// Per day (9th, 10th, 11th) and time of day (small hours … night).
const TABLE = [
  ["wait", "hitch", "load", "road", "welcome", "halt"],
  ["halt", "setout", "children", "road", "arrive", "unhitch"],
  ["watch", "watch", "callers", "handover", "done", "empty"],
];
// A scene played once, what follows it, and the date's mark.
const ONCE = { hitch: ["wait", "hitched"], load: ["road", "loaded"], setout: ["road", "setout"], arrive: ["welcome", "arrived"], unhitch: ["watch", "unhitched"], handover: ["done", "handed"] };
function plan(ctx, st = {}) {
  const day = Math.min(2, Math.max(0, ctx.dayIndex | 0)), c = cell(ctx), fam = ctx.family;
  let scene = TABLE[day][c], opener = null;
  if (day === 0 && c === 1 && st.hitched) scene = "wait";
  else if (ONCE[scene]) {
    const [next, mark] = ONCE[scene];
    if (!st[mark]) opener = scene;
    scene = next;
  }
  if (day === 1 && c === 3) { scene = "children"; opener = "road"; }
  const wet = fam === "rain" || fam === "storm";
  const p = {
    scene, day, cell: c, wet, fog: fam === "fog", snow: fam === "snow", storm: fam === "storm",
    freezing: ctx.band === "freezing", hot: ctx.band === "hot", wind: windOf(ctx),
    kids: fam === "storm" ? 1 : 2, roll: fam === "snow" ? 0.7 : 1,
  };
  if (opener) p.opener = opener;
  return p;
}
// The scene this sequence plays (the two of the 10th's afternoon take turns).
function sceneNow(p, st) {
  if (p.day === 1 && p.cell === 3) return (st.turn | 0) % 2 ? "children" : "road";
  return p.opener || p.scene;
}
// The barrel ("ground", "coach" or null) and whether the pair is hitched.
function barrelOf(p, st) {
  if (p.day === 0 && p.cell < 2) return "ground";
  if (p.day === 0 && p.cell === 2 && !st.loaded) return "ground";
  if (p.day === 2 && p.cell > 3) return null;
  if (p.day === 2 && p.cell === 3 && st.handed) return null;
  return "coach";
}
function pairOf(p, st) {
  if (p.day === 0) return p.cell > 1 || (p.cell === 1 && !!st.hitched);
  if (p.day === 1) return p.cell < 5 || !st.unhitched;
  return false;
}
// What stands at the halt as a scene begins (and between sequences).
function restState(p, st, scene) {
  const rolling = scene === "road" || scene === "children" || scene === "arrive";
  const pair = pairOf(p, st), seat = ["load", "welcome", "unhitch"].includes(scene);
  return {
    coach: !rolling, pair: !rolling && pair && scene !== "hitch", barrel: barrelOf(p, st),
    m: seat || scene === "halt" ? "sit" : null, d: seat ? "sit" : scene === "halt" ? "sleep" : null,
    guard: ["watch", "callers", "handover", "done"].includes(scene),
  };
}
// How long the coach takes over len px, s: a walk, never longer than 16 s
// (on snow a third longer).
const rollSecs = (len, slow) => Math.max(3, Math.min(16, len / 55)) / slow;

// ---- places (px from the coach's left edge, bx)
const BUCKET_X = 148;
const BOX_W = 164; // the coach's picture
const SEAT = { x: 62, y: 16 }; // the Martensmann's feet on the footboard
const GUARD = 108; // where he stands by a coach with no horses
const BED_X = 24; // the barrel's middle on the bed
const BED_H = 22; // the bed over the card
const PLANK_X = -42; // the plank's foot

// ---- the halt's decoration
// The layers of the coach for a state s, weather p: [sprite, x, y, extra].
function coachLayers(S, p, s) {
  const snow = p.snow ? "S" : "", L = [];
  if (!s.coach) return L;
  L.push([S.chassis, 0, 0, "coach"]);
  if (s.m) L.push([S[{ sit: `mSit${snow}`, hat: `mHat${snow}`, stand: `mStand${snow}`, hold: "mHold" }[s.m]], 0, 0, "martensmann"]);
  if (s.d) L.push([S[`${s.d === "sleep" ? "dSleep" : "dSit"}${snow}`], 0, 0, "driver"]);
  return L;
}
const houseX = 0;
function drawHalt(box, X) {
  const { S } = X, D = box.data, s = JSON.parse(D.s), p = X.P;
  const hs = p.snow ? S.houseSnow : S.house;
  let h = imgHtml(hs, houseX, box.h - hs.h, { attrs: "data-house" });
  for (const [sp, x, y, look] of coachLayers(S, p, s)) h += frameHtml(sp, sp === S.chassis ? 4 : 0, x, y, { attrs: `data-mm="${look}"` });
  const barrelAt = (x, y) => frameHtml(S.barrel, 0, x, y, { attrs: `data-mm="barrel"` })
    + (p.wet ? imgHtml(S.cloth, x, y, { attrs: `data-mm="cloth"` }) : "")
    + (p.snow ? imgHtml(S.snowlid, x, y, { attrs: `data-mm="snowlid"` }) : "");
  if (s.coach && s.barrel === "coach") h += barrelAt(BED_X - S.barrel.w / 2, box.h - BED_H - S.barrel.h + 2);
  if (s.barrel === "ground") h += barrelAt(groundBarrel(box) - box.x - S.barrel.w / 2, box.h - S.barrel.h + 2);
  if (s.coach && s.pair) {
    h += frameHtml(S.pair, 4, 0, 0, { attrs: `data-mm="pair"` });
    if (p.freezing) h += imgHtml(S.blankets, 0, 0, { attrs: `data-mm="blankets"` });
    for (const [x, up] of manes(p.wind)) h += imgHtml(S.mane, x, box.h - up, { attrs: `data-mm="mane"` });
    if (p.hot) h += imgHtml(S.bucket, BUCKET_X, box.h - S.bucket.h + 2, { attrs: `data-mm="bucket"` });
  }
  if (p.fog && (s.m || s.guard)) h += glowHtml(110, s.guard ? GUARD - 14 : 52, box.h - (s.guard ? 14 : 42));
  else if (s.m) h += steadyGlowHtml(38, 52, box.h - 42, { opacity: 0.4 });
  if (s.guard) {
    const x = GUARD - S.mm.w / 2, y = box.h - S.mm.h + 2;
    h += `<div data-mm="guard">${frameHtml(p.snow ? S.mmSnow : S.mm, 6, x, y, { flip: true })}`
      + steadyGlowHtml(38, x + 24, y + 38, { opacity: 0.4 })
      + imgHtml(S.lantern, x + 20, y + 31, { attrs: `data-mm="lantern"` }) + "</div>";
  }
  box.el.innerHTML = h;
  if (p.wind > 0) for (const mane of box.el.querySelectorAll('[data-mm="mane"]')) sway(mane, p.wind, { origin: "100% 0", k: 0.8 });
}
const groundBarrel = (box) => Math.max(box.card.l + 12, box.x - 46);
function haltDecor(run, W, state) {
  const sp = W.view.S.chassis;
  return run.decorate({
    id: "mm-halt", zone: "centre-top", w: sp.w, h: sp.h, sink: 2, slide: false, reach: { l: 60, t: 8, r: 16 },
    get at() { return W.view.narrow ? 0.85 : 0.5; },
    data: { s: JSON.stringify(state) },
    pick: (cards) => cards.filter((c) => c.el === W.halt),
    draw: (box) => drawHalt(box, W.view),
    grow: fadeIn,
  });
}
// The road: the row of cards with a card wide enough for the halt, the one
// with the least drawn above it. → { halt, row } or null.
function roadOf(run, W) {
  const cards = DECOR.forPass(run.owner), wide = (min) => blankFirst(byTop(cards, (c) => c.width >= min), { w: BOX_W, up: 60 });
  let halt = cards.find((c) => c.el === W.halt && c.width >= 200);
  if (!halt) halt = wide(260)[0] || wide(200)[0] || null;
  if (!halt) return null;
  W.halt = halt.el;
  return { halt, row: cards.filter((c) => Math.abs(c.top - halt.top) <= 8).sort((a, b) => a.l - b.l) };
}
const boxNow = (X) => { const b = X.W.deco && propLive(X.W.deco) && firstBox(X.W.deco); return b || null; };
// The halt's state, changed in place; fade: by a cross-fade (between scenes).
function setHalt(X, change, fade) {
  const d = X.W.deco;
  if (!propLive(d) || X.run.dead) return;
  X.state = { ...X.state, ...change };
  const s = JSON.stringify(X.state);
  if (s === d.data.s) return;
  if (fade) fadeFrame(X.run, d, s, 600, "s");
  else { d.data.s = s; DECOR.redraw(d); }
}

// ---- figures
const speedOf = (X, v = 48) => v * (X.look.hurry ? 1.5 : 1);
function dressFigure(X, el, kind) {
  const { run, S, P } = X;
  LOOKS.dress(run, el, X.look, { umbrella: null, sweat: false, mouth: [4, 16] });
  if (kind === "mm") {
    run.wear(el, S.lantern, 0, 31, "lantern");
    el.fl.insertAdjacentHTML("afterbegin", P.fog ? glowHtml(110, 5, 36) : steadyGlowHtml(38, 5, 36, { opacity: 0.4, attrs: "data-lantern-glow" }));
  }
  // a tail of the coat's own colour at the hem; the Martensmann's flies out in
  // front, clear of the lantern behind him
  if (P.wind >= 2 && KINDS[kind]) {
    const o = KINDS[kind], front = kind === "mm", hem = o.long || o.skirt ? 18 : 16;
    const t = run.wear(el, S[`tail_${kind}`], front ? 20 : o.skirt ? 4 : 6, (hem + 1) * 2, "tail");
    sway(t, P.wind, { origin: front ? "0 0" : "100% 0", k: 1.2 });
  }
}
const kindSheet = (X, kind) => X.S[X.P.wet && HOODED.includes(kind) ? `${kind}Hood` : X.P.snow ? `${kind}Snow` : kind];
function figure(X, C, kind, name = kind === "mm" ? "martensmann" : kind.replace(/\d/, "")) {
  const a = C.actor(kindSheet(X, kind), name, { speed: speedOf(X), cycle: X.look.hurry ? 360 : 520, dress: (el) => dressFigure(X, el, kind) });
  a.el.dataset.sfReach = "2"; // a coat tail stirs at the hem
  return a;
}
const FR = { stand: 6, fwd: 7, up: 8, pushA: 9, push: 11, brim: 12, clap: 13, apart: 14, stretch: 15, point: 16, hatoff: 17, look: 18, trailA: 19, trail: 21 };
const fade = (C, a, from, to, ms = 350, delay = 0) => C.move(a.el, [{ opacity: from }, { opacity: to }], ms, "linear", delay);
const clampX = (X, x) => Math.max(X.c.l + 8, Math.min(X.c.r - 8, x));
// In: fading in from `from` px off its place (kept on the card), walking.
async function walkIn(X, C, a, x, from, face) {
  const x0 = clampX(X, x + from), d = Math.sign(x - x0) || face || 1;
  C.place(a, x0, X.y, d);
  a.el.style.opacity = "0";
  C.pose(a, FR.stand, d);
  await Promise.all([$(fade(C, a, 0, 1)), $(C.walk(a, null, x))]);
  C.pose(a, FR.stand, face || d);
  return true;
}
async function walk(C, a, x, face, frame = FR.stand) {
  await $(C.walk(a, null, x));
  C.pose(a, frame, face || a.d);
  return true;
}
async function walkOut(X, C, a, dx) {
  const x = clampX(X, a.x + dx), ms = (Math.abs(x - a.x) / a.speed) * 1000;
  await Promise.all([$(C.walk(a, null, x)), $(fade(C, a, 1, 0, 350, Math.max(0, ms - 350)))]);
  a.el.style.opacity = "0";
  return true;
}
// The hat lifted and set back; in wind held on the head instead.
async function hat(X, C, a, ms = 900) {
  C.pose(a, X.P.wind >= 2 ? FR.brim : FR.hatoff);
  await $(C.wait(ms));
  C.pose(a, FR.stand);
  return true;
}
// A figure standing still where it is, at once.
function put(X, C, a, x, y, face, frame = FR.stand) {
  C.place(a, x, y, face);
  C.pose(a, frame, face);
}

// ---- the coach on the move
// An actor of the coach's layers; s: { pair, barrel, m, d }.
function coachActor(X, C, s) {
  const { run, S, P } = X, snow = P.snow ? "S" : "";
  const a = C.actor(S.chassis, "coach", { n: 4, cycle: 640 });
  a.el.dataset.sfReach = "2"; // the manes stir below the men's hats
  const seat = (sp, look) => run.wear(a.el, sp, 0, 0, look);
  a.set = (m, d, turn) => {
    if (a.mEl) { a.mEl.remove(); a.mEl = null; }
    if (a.dEl) { a.dEl.remove(); a.dEl = null; }
    const name = { sit: "mSit", hat: "mHat", stand: "mStand", hold: "mHold" };
    if (m) a.mEl = seat(turn ? S[`${name[m]}L${snow}`] || S[`${name[m]}L`] : S[`${name[m]}${m === "hold" ? "" : snow}`], "martensmann");
    if (d) a.dEl = seat(S[`${d === "sleep" ? "dSleep" : "dSit"}${snow}`], "driver");
  };
  a.set(s.m, s.d);
  if (s.barrel) {
    const x = BED_X - S.barrel.w / 2, y = S.chassis.h - BED_H - S.barrel.h + 2;
    run.wear(a.el, S.barrel, x, y, "barrel").width = S.barrel.w * S.barrel.n;
    a.el.fl.lastElementChild.style.clipPath = `inset(0 ${S.barrel.w * (S.barrel.n - 1)}px 0 0)`;
    if (P.wet) run.wear(a.el, S.cloth, x, y, "cloth");
    if (P.snow) run.wear(a.el, S.snowlid, x, y, "snowlid");
  }
  C.wear(a, S.pair, "pair");
  if (s.halt && P.freezing) run.wear(a.el, S.blankets, 0, 0, "blankets");
  if (s.halt && P.hot) run.wear(a.el, S.bucket, BUCKET_X, S.chassis.h - S.bucket.h + 2, "bucket");
  for (const [x, up] of manes(P.wind)) {
    const mane = run.wear(a.el, S.mane, x, S.chassis.h - up, "mane");
    if (P.wind > 0) sway(mane, P.wind, { origin: "100% 0", k: 0.8 });
  }
  if (s.m) a.el.fl.insertAdjacentHTML("afterbegin", P.fog ? glowHtml(110, 52, S.chassis.h - 42) : steadyGlowHtml(38, 52, S.chassis.h - 42, { opacity: 0.4 }));
  if (P.freezing) follow(run, a.el, breather(run, [60, S.chassis.h - 30], { every: 1900 }), 200);
  return a;
}
// The coach from its middle's x0 to x1 (both on the card), its wheels and
// legs going; fin / fout: faded in at the start, out at the end.
async function drive(X, C, a, x0, x1, fin, fout, also = []) {
  const ms = rollSecs(Math.abs(x1 - x0), X.P.roll) * 1000, k = Math.min(0.3, 900 / ms);
  C.place(a, x0, X.y, 1);
  C.pose(a, -1, 1);
  a.x = x1;
  const kf = [{ ...C.at(a, x0, X.y), opacity: fin ? 0 : 1, offset: 0 },
    { ...C.at(a, x0 + (x1 - x0) * k, X.y), opacity: 1, offset: k },
    { ...C.at(a, x0 + (x1 - x0) * (1 - k), X.y), opacity: 1, offset: 1 - k },
    { ...C.at(a, x1, X.y), opacity: fout ? 0 : 1, offset: 1 }];
  const moves = [C.move(a.el, kf, ms)];
  for (const [m, dx] of also) {
    C.place(m, x0 + dx, X.y, 1);
    C.pose(m, -1, 1);
    m.x = x1 + dx;
    moves.push(C.move(m.el, kf.map((f, i) => ({ ...C.at(m, [x0, x0 + (x1 - x0) * k, x0 + (x1 - x0) * (1 - k), x1][i] + dx, X.y), opacity: f.opacity, offset: f.offset })), ms));
  }
  if (!(await Promise.all(moves)).every(Boolean)) throw STOP;
  C.pose(a, 4, 1);
  for (const [m] of also) C.pose(m, FR.stand, 1);
  return true;
}
const rowL = (X) => X.road.row[0].l + BOX_W / 2;
const rowR = (X) => X.road.row[X.road.row.length - 1].r - BOX_W / 2;
const home = (X) => X.bx + BOX_W / 2;
// The standing coach taken over by the actor (the same picture in the same
// place): it rolls off to the row's end and is gone.
async function rollOff(X, C) {
  const s = X.state, a = coachActor(X, C, { barrel: s.barrel === "coach", m: "sit", d: "sit" });
  C.place(a, home(X), X.y, 1);
  C.pose(a, 4, 1);
  setHalt(X, { coach: false, pair: false, m: null, d: null, barrel: s.barrel === "coach" ? "coach" : s.barrel });
  await $(C.wait(500));
  const end = Math.max(rowR(X), home(X) + 70);
  return drive(X, C, a, home(X), end, false, true);
}

// ---- going round
// A figure stacks by its zIndex: behind (1), the coach or barrel (2), before (3).
const BACK_Y = 6; // the far side of the road, px higher
async function stepTo(C, a, x, y) {
  const ms = (Math.max(Math.abs(x - a.x), Math.abs(y - a.y)) / a.speed) * 1000;
  C.pose(a, -1, x < a.x ? -1 : 1);
  await $(C.move(a.el, [C.at(a, a.x, a.y), C.at(a, x, y)], ms));
  a.x = x; a.y = y;
  C.pose(a, FR.stand);
  return true;
}
// Along the far side to x, behind what stands there, and out again.
async function goBehind(X, C, a, x) {
  const d = Math.sign(x - a.x);
  a.el.style.zIndex = 1;
  await stepTo(C, a, a.x + d * 8, X.y - BACK_Y);
  await stepTo(C, a, x - d * 8, X.y - BACK_Y);
  await stepTo(C, a, x, X.y);
  a.el.style.zIndex = 3;
  return true;
}
// The standing coach as an actor in the same place, so that a figure can pass
// behind it; coachIn gives it back to the halt.
function coachOut(X, C, m, d) {
  const s = X.state, a = coachActor(X, C, { barrel: s.barrel === "coach", m, d, halt: true });
  C.place(a, home(X), X.y, 1);
  C.pose(a, 4, 1);
  a.el.style.zIndex = 2;
  setHalt(X, { coach: false, pair: false, m: null, d: null });
  return a;
}
function coachIn(X, a, m, d) {
  setHalt(X, { coach: true, pair: true, m, d });
  a.el.style.opacity = "0";
}

// ---- barrel and plank
function barrelActor(X, C) {
  const { run, S, P } = X, a = C.actor(S.barrel, "barrel", { n: 1 });
  a.el.dataset.sfReach = "4"; // it tips over its foot
  a.dress = (on) => {
    a.el.fl.querySelectorAll('[data-look="cloth"]:not([data-sf-leaving]),[data-look="snowlid"]:not([data-sf-leaving])').forEach((e) => e.remove());
    if (!on) return;
    if (P.wet) run.wear(a.el, S.cloth, 0, 0, "cloth");
    if (P.snow) run.wear(a.el, S.snowlid, 0, 0, "snowlid");
  };
  a.dress(true);
  return a;
}
const bedY = (X, x) => X.y - BED_H * Math.max(0, Math.min(1, (x - (X.bx + PLANK_X)) / -PLANK_X));
const plankEnd = (X) => ({ x: X.bx + PLANK_X + X.S.plank.w / 2, y: X.y + 2 });
// The barrel rolled from x0 to x1 up or down the plank, a man each side.
async function rollBarrel(X, C, b, back, front, x0, x1) {
  const dist = Math.abs(x1 - x0), ms = (dist / 24) * 1000, n = Math.max(2, Math.ceil(dist / 4));
  const d = Math.sign(x1 - x0);
  const path = (a, off) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / n + off; return C.at(a, x, bedY(X, x)); });
  // the barrel's frames: 1…4 a turn
  C.pose(b, { from: 1, n: 4, ms: 900 }, d);
  C.pose(back, { from: FR.pushA, n: 2, ms: 440 }, 1);
  C.pose(front, { from: FR.pushA, n: 2, ms: 440 }, -1);
  const ok = await Promise.all([C.move(b.el, path(b, 0), ms), C.move(back.el, path(back, -21), ms), C.move(front.el, path(front, 21), ms)]);
  if (!ok.every(Boolean)) throw STOP;
  b.x = x1; back.x = x1 - 21; front.x = x1 + 21;
  back.y = bedY(X, back.x); front.y = bedY(X, front.x); b.y = bedY(X, x1);
  C.pose(back, FR.push, 1);
  C.pose(front, FR.push, -1);
  return true;
}
// A man takes the plank away to the left and both are gone.
async function carryOff(X, C, m, pk) {
  C.pose(m, { from: FR.pushA, n: 2, ms: 520 }, -1);
  const x = clampX(X, m.x - 46), ms = 1200;
  const r = await Promise.all([C.move(m.el, [C.at(m, m.x, X.y), C.at(m, x, X.y)], ms), fade(C, m, 1, 0, 400, 800),
    C.move(pk.el, [C.at(pk, pk.x, pk.y), C.at(pk, x - 4, pk.y)], ms), fade(C, pk, 1, 0, 400, 800)]);
  if (!r.every(Boolean)) throw STOP;
  m.el.style.opacity = pk.el.style.opacity = "0";
  return true;
}
const tip = (X, C, b, frame) => { b.el.sq.style.transform = ""; b.dress(frame === 0); C.pose(b, frame); };

// ---- the scenes: script(X, C)
const SCRIPT = {
  async wait(X, C) {
    const m = figure(X, C, "mm"), bar = groundBarrel(boxNow(X));
    const b = barrelActor(X, C);
    C.place(b, bar, X.y); C.pose(b, 0); b.el.style.zIndex = 2;
    setHalt(X, { barrel: null });
    m.el.style.zIndex = 3;
    await walkIn(X, C, m, bar + 34, 70, -1);
    await goBehind(X, C, m, clampX(X, bar - 24));
    C.pose(m, FR.stand, 1);
    await $(C.wait(600));
    C.pose(m, FR.fwd, 1);
    await $(C.wait(1400));
    C.pose(m, FR.stand, 1);
    await $(C.wait(500));
    await walkOut(X, C, m, 100);
    setHalt(X, { barrel: "ground" });
    b.el.style.opacity = "0";
    return true;
  },
  async hitch(X, C) {
    const { run, S, D } = X;
    const team = C.actor(S.pair, "pair", { n: 4, cycle: 640 }), d = figure(X, C, "driver");
    const lead = () => run.wear(d.el, S.reins, 26, 20, "reins");
    const x1 = home(X), dOff = LEAD_OFF, off = Math.max(30, Math.min(110, X.c.r - x1 - dOff + 20)), x0 = x1 + off, ms = (off / 26) * 1000;
    C.place(team, x0, X.y, 1); C.pose(team, -1, 1); team.el.style.opacity = "0";
    C.place(d, x0 + dOff, X.y, -1); C.pose(d, { from: FR.pushA, n: 2, ms: 520 }, -1); d.el.style.opacity = "0";
    lead();
    const go = (a, from, to) => C.move(a.el, [C.at(a, from, X.y), C.at(a, to, X.y)], ms);
    const ok = await Promise.all([fade(C, team, 0, 1, 700), fade(C, d, 0, 1, 700), go(team, x0, x1), go(d, x0 + dOff, x1 + dOff)]);
    if (!ok.every(Boolean)) throw STOP;
    team.x = x1; d.x = x1 + dOff;
    C.pose(team, 4, 1); C.pose(d, FR.push, -1);
    await $(C.wait(1400));
    d.el.fl.querySelector('[data-look="reins"]').remove();
    // he hooks them on
    await walk(C, d, X.bx + 98, 1, FR.fwd);
    for (let k = 0; k < 2; k++) { C.pose(d, FR.fwd); await $(C.wait(450)); C.pose(d, FR.stand); await $(C.wait(300)); }
    diaryMark(D, "hitched");
    setHalt(X, { pair: true }, false);
    team.el.style.opacity = "0";
    // and pats a neck
    await walk(C, d, X.bx + 136, -1, FR.fwd);
    for (let k = 0; k < 3; k++) { C.pose(d, FR.fwd); await $(C.wait(350)); C.pose(d, FR.up); await $(C.wait(350)); }
    return walkOut(X, C, d, 90);
  },
  async load(X, C) {
    const { S, D } = X, m1 = figure(X, C, "man1"), m2 = figure(X, C, "man2"), w = figure(X, C, "woman1");
    const bar = groundBarrel(boxNow(X)), b = barrelActor(X, C), pk = C.actor(S.plank, "plank", { n: 1 });
    C.place(b, bar, X.y); C.pose(b, 0);
    setHalt(X, { barrel: null });
    // the plank, carried in and laid
    const end = plankEnd(X), px = X.bx + PLANK_X - 6;
    C.place(pk, px + 26, X.y - 14); pk.el.style.opacity = "0";
    C.place(m1, clampX(X, px - 40), X.y, 1); m1.el.style.opacity = "0"; C.pose(m1, FR.push, 1);
    const carryTo = px - 4;
    const cms = (Math.abs(carryTo - m1.x) / m1.speed) * 1000 + 400;
    C.pose(m1, { from: FR.pushA, n: 2, ms: 520 }, 1);
    const ok = await Promise.all([fade(C, m1, 0, 1), fade(C, pk, 0, 1),
      C.move(m1.el, [C.at(m1, m1.x, X.y), C.at(m1, carryTo, X.y)], cms),
      C.move(pk.el, [C.at(pk, m1.x + 30, X.y - 14), C.at(pk, carryTo + 30, X.y - 14)], cms)]);
    if (!ok.every(Boolean)) throw STOP;
    m1.x = carryTo; pk.x = carryTo + 30; pk.y = X.y - 14;
    C.pose(m1, FR.push, 1);
    await $(C.move(pk.el, [C.at(pk, pk.x, pk.y), C.at(pk, end.x, end.y)], 600));
    pk.x = end.x; pk.y = end.y;
    // the two men, one each side of the barrel
    await Promise.all([walk(C, m1, bar + 21, -1, FR.push), walkIn(X, C, m2, bar - 21, -40, 1)]);
    C.pose(m2, FR.push, 1);
    await $(C.wait(400));
    await $(C.move(b.el.sq, [{ transform: "rotate(0deg)" }, { transform: "rotate(35deg)" }], 350));
    tip(X, C, b, 1);
    await rollBarrel(X, C, b, m2, m1, bar, X.bx + BED_X);
    diaryMark(D, "loaded");
    tip(X, C, b, 0);
    await $(C.wait(700));
    setHalt(X, { barrel: "coach" });
    b.el.style.opacity = "0";
    await Promise.all([$(C.jump(m2, clampX(X, X.bx + PLANK_X - 10), X.y, 12)), $(C.jump(m1, X.bx + 8, X.y, 14))]);
    // the first takes the plank away
    await walk(C, m1, px - 4, 1, FR.push);
    await $(C.move(pk.el, [C.at(pk, pk.x, pk.y), C.at(pk, m1.x + 30, X.y - 14)], 500));
    pk.x = m1.x + 30; pk.y = X.y - 14;
    await Promise.all([carryOff(X, C, m1, pk), (async () => { await walkOut(X, C, m2, -30); })(),
      walkIn(X, C, w, clampX(X, X.bx + BOX_W + 20), 60, -1)]);
    for (let k = 0; k < 2; k++) { C.pose(w, FR.up); await $(C.wait(400)); C.pose(w, FR.stand); await $(C.wait(200)); }
    C.pose(w, FR.up);
    await rollOff(X, C);
    return walkOut(X, C, w, 60);
  },
  async road(X, C) {
    const s = X.state, fog = X.P.fog;
    const a = coachActor(X, C, { barrel: s.barrel === "coach", m: fog ? null : "sit", d: "sit" });
    const x0 = rowL(X), end = fog ? rowR(X) - 30 : rowR(X), also = [];
    let mm = null;
    if (fog) { mm = figure(X, C, "mm"); also.push([mm, BOX_W / 2 + 18]); }
    const half = async () => {
      await $(C.wait(rollSecs(end - x0, X.P.roll) * 500));
      if (fog) return true;
      a.set(X.P.wind >= 2 ? "hold" : "hat", "sit");
      await $(C.wait(1300));
      a.set("sit", "sit");
      return true;
    };
    await Promise.all([drive(X, C, a, x0, Math.max(end, x0 + 40), true, true, also), half()]);
    return true;
  },
  async welcome(X, C) {
    const two = X.narrow, kinds = two ? ["woman1", "man1"] : ["woman2", "woman1", "man1", "man2"];
    const spots = two ? [-26, BOX_W + 14] : [-52, -28, BOX_W + 10, BOX_W + 34];
    const P = kinds.map((k) => figure(X, C, k));
    const mm = figure(X, C, "mm");
    mm.el.style.opacity = "0";
    await Promise.all(P.map((a, i) => walkIn(X, C, a, clampX(X, X.bx + spots[i]), spots[i] < 0 ? -50 : 60, spots[i] < 0 ? 1 : -1)));
    // he climbs down
    put(X, C, mm, X.bx + SEAT.x, X.y - SEAT.y, -1);
    mm.el.style.opacity = "1";
    setHalt(X, { m: null });
    await $(C.wait(400));
    const near = two ? P[0] : P[1];
    await $(C.jump(mm, X.bx + SEAT.x, X.y, 8));
    await walk(C, mm, near.x + 24, -1);
    await hat(X, C, mm);
    await $(C.wait(300));
    C.pose(mm, FR.fwd, -1); C.pose(near, FR.fwd, 1);
    for (let k = 0; k < 2; k++) { await $(C.wait(350)); run_nod(X, mm, near); }
    await $(C.wait(500));
    C.pose(mm, FR.stand, -1); C.pose(near, FR.stand, 1);
    const points = two ? P[0] : P[0], looks = P[two ? 1 : 2];
    C.pose(points, FR.point, 1);
    const back = async () => {
      await $(C.wait(800));
      await walk(C, mm, X.bx + SEAT.x, 1);
      await $(C.jump(mm, X.bx + SEAT.x, X.y - SEAT.y, 8));
      mm.el.style.opacity = "0";
      setHalt(X, { m: "sit" });
    };
    const round = async () => {
      const at = looks.x, coach = coachOut(X, C, "sit", "sit");
      // behind the whole coach to its far end, and back before it
      looks.el.style.zIndex = 3;
      await walk(C, looks, clampX(X, X.bx + BOX_W + 14), -1);
      await goBehind(X, C, looks, clampX(X, X.bx - 16));
      C.pose(looks, FR.look, 1);
      await $(C.wait(1000));
      await walk(C, looks, at, -1);
      coachIn(X, coach, "sit", "sit");
    };
    await back();
    C.pose(points, FR.stand, 1);
    await round();
    await $(C.wait(500));
    await Promise.all(P.map((a) => walkOut(X, C, a, a.x < X.bx + 60 ? -60 : 70)));
    return true;
  },
  async halt(X, C) {
    const mm = figure(X, C, "mm");
    put(X, C, mm, X.bx + SEAT.x, X.y - SEAT.y, -1);
    setHalt(X, { m: null });
    await $(C.wait(600));
    await $(C.jump(mm, X.bx + SEAT.x, X.y, 8));
    const coach = coachOut(X, C, null, "sleep");
    mm.el.style.zIndex = 3;
    await walk(C, mm, clampX(X, X.bx - 16), 1);
    await $(C.wait(700));
    await goBehind(X, C, mm, clampX(X, X.bx + BOX_W + 14));
    C.pose(mm, FR.stand, -1);
    await $(C.wait(700));
    await walk(C, mm, X.bx + SEAT.x, -1);
    await $(C.jump(mm, X.bx + SEAT.x, X.y - SEAT.y, 8));
    coachIn(X, coach, "sit", "sleep");
    mm.el.style.opacity = "0";
    return true;
  },
  async setout(X, C) {
    const { D } = X, d = figure(X, C, "driver"), mm = figure(X, C, "mm");
    await Promise.all([walkIn(X, C, d, clampX(X, X.bx + 84), 70, -1), walkIn(X, C, mm, X.bx + SEAT.x, -80, 1)]);
    await $(C.wait(300));
    await $(C.jump(d, X.bx + 84, X.y - SEAT.y, 22));
    d.el.style.opacity = "0";
    setHalt(X, { d: "sit" });
    await $(C.wait(300));
    await $(C.jump(mm, X.bx + SEAT.x, X.y - SEAT.y, 8));
    mm.el.style.opacity = "0";
    setHalt(X, { m: "sit" });
    await $(C.wait(900));
    diaryMark(D, "setout");
    return rollOff(X, C);
  },
  async children(X, C) {
    const { run, S, P } = X, s = X.state;
    const a = coachActor(X, C, { barrel: s.barrel === "coach", m: "sit", d: "sit" });
    const stop = Math.max(rowL(X) + 40, Math.min(home(X) + 10, rowR(X)));
    const rear = stop - BOX_W / 2;
    const kids = Array.from({ length: P.kids }, (_, i) => {
      const sp = S[`kid${i + 1}${P.wet ? "H" : ""}`];
      const k = C.actor(sp, "child", { speed: speedOf(X, 70), cycle: 360, dress: (el) => LOOKS.dress(run, el, X.look, { umbrella: null, sweat: false, mouth: [4, 12] }) });
      k.cap = run.wear(k.el, S.cap, 0, 0, "cap");
      k.capAt = (x, y) => { k.cap.style.left = `${x}px`; k.cap.style.top = `${y}px`; };
      k.capAt(18, 18);
      return k;
    });
    const run_in = async (k, i) => {
      await $(C.wait(1800 + i * 500));
      const x = clampX(X, rear - 12 - i * 26);
      await walkIn(X, C, k, x, -90, 1);
      C.pose(k, 7, 1);
      return true;
    };
    await Promise.all([drive(X, C, a, rowL(X), stop, true, false), ...kids.map(run_in)]);
    await $(C.wait(500));
    a.set(P.wind >= 2 ? "hold" : "hat", "sit", true);
    await $(C.wait(600));
    for (let n = 0; n < 4; n++) { for (const k of kids) { C.pose(k, n % 2 ? 7 : 8, 1); k.capAt(n % 2 ? 18 : 14, n % 2 ? 18 : 4); } await $(C.wait(450)); }
    for (const k of kids) { C.pose(k, 7, 1); k.capAt(18, 18); }
    a.set("sit", "sit");
    await $(C.wait(500));
    const end = Math.max(rowR(X), stop + 70);
    await drive(X, C, a, stop, end, false, true);
    for (const k of kids) { C.pose(k, 6, 1); k.capAt(5, 6); }
    await $(C.wait(800));
    await Promise.all(kids.map((k) => walkOut(X, C, k, -80)));
    return true;
  },
  async arrive(X, C) {
    const { D } = X, two = X.narrow;
    const spots = two ? [BOX_W + 16, -20] : [BOX_W + 14, BOX_W + 40, -20, -44];
    const kinds = two ? ["man1", "woman1"] : ["man1", "woman2", "woman1", "man2"];
    const P = kinds.map((k) => figure(X, C, k));
    P.forEach((a) => { a.el.style.opacity = "0"; });
    const first = two ? 1 : 2;
    await Promise.all(P.slice(0, first).map((a, i) => walkIn(X, C, a, clampX(X, X.bx + spots[i]), 60, -1)));
    const a = coachActor(X, C, { barrel: true, m: "sit", d: "sit" });
    diaryMark(D, "arrived");
    await Promise.all([drive(X, C, a, rowL(X), home(X), true, false),
      ...P.slice(first).map((q, i) => C.wait(1000 + i * 600).then((ok) => { if (!ok) throw STOP; return walkIn(X, C, q, clampX(X, X.bx + spots[first + i]), -60, 1); }))]);
    a.set("stand", "sit");
    for (let n = 0; n < 6; n++) { for (const q of P) C.pose(q, n % 2 ? FR.stand : FR.up); await $(C.wait(450)); }
    a.set("sit", "sit");
    await $(C.wait(500));
    setHalt(X, { coach: true, pair: true, m: "sit", d: "sit", barrel: "coach" });
    a.el.style.opacity = "0";
    await Promise.all(P.map((q) => walkOut(X, C, q, q.x < X.bx + 60 ? -60 : 70)));
    return true;
  },
  async unhitch(X, C) {
    const { run, S, D } = X, d = figure(X, C, "driver"), mm = figure(X, C, "mm");
    const team = C.actor(S.pair, "pair", { n: 4, cycle: 640 });
    team.el.style.opacity = "0";
    put(X, C, d, X.bx + 84, X.y - SEAT.y, 1);
    put(X, C, mm, X.bx + SEAT.x, X.y - SEAT.y, -1);
    setHalt(X, { m: null, d: null });
    await $(C.wait(500));
    await $(C.jump(d, X.bx + 108, X.y, 14));
    await $(C.jump(mm, X.bx + SEAT.x, X.y, 8));
    await walk(C, mm, X.bx - 4, 1);
    await walk(C, d, X.bx + 98, -1, FR.fwd);
    await $(C.wait(1200));
    await walk(C, d, home(X) + LEAD_OFF, 1, FR.trail);
    run.wear(d.el, S.reinsBack, -44, 20, "reins");
    C.place(team, home(X), X.y, 1); C.pose(team, 4, 1);
    team.el.style.opacity = "1";
    setHalt(X, { pair: false });
    diaryMark(D, "unhitched");
    const off = Math.min(110, X.c.r - (X.bx + BOX_W) + 30), ms = (off / 26) * 1000, x0 = home(X), dx = d.x;
    C.pose(team, -1, 1); C.pose(d, { from: FR.trailA, n: 2, ms: 520 }, 1);
    const ok = await Promise.all([C.move(team.el, [C.at(team, x0, X.y), C.at(team, x0 + off, X.y)], ms), C.move(d.el, [C.at(d, dx, X.y), C.at(d, dx + off, X.y)], ms),
      fade(C, team, 1, 0, 700, ms - 700), fade(C, d, 1, 0, 700, ms - 700)]);
    if (!ok.every(Boolean)) throw STOP;
    team.el.style.opacity = d.el.style.opacity = "0";
    await walk(C, mm, X.bx + GUARD, -1);
    setHalt(X, { guard: true });
    mm.el.style.opacity = "0";
    return true;
  },
  async watch(X, C) {
    const mm = guard(X, C);
    await $(C.wait(1200));
    await walk(C, mm, X.bx + BED_X + 28, -1, FR.look);
    await $(C.wait(2000));
    await walk(C, mm, X.bx + GUARD, -1);
    return unguard(X, C, mm);
  },
  async callers(X, C) {
    const two = [["man2", -18], ["woman1", -42]].map(([k, x]) => [figure(X, C, k), x]);
    const mm = guard(X, C);
    await Promise.all([...two.map(([a, x]) => walkIn(X, C, a, clampX(X, X.bx + x), -60, 1)), walk(C, mm, X.bx + BED_X + 34, -1)]);
    for (const [a] of two) C.pose(a, FR.look, 1);
    await $(C.wait(1800));
    await hat(X, C, mm, 1200);
    await $(C.wait(600));
    await Promise.all([...two.map(([a]) => walkOut(X, C, a, -70)), walk(C, mm, X.bx + GUARD, -1)]);
    return unguard(X, C, mm);
  },
  async handover(X, C) {
    const { S, D } = X, two = X.narrow;
    const m1 = figure(X, C, "man1"), m2 = figure(X, C, "man2");
    const ws = two ? [] : [figure(X, C, "woman1"), figure(X, C, "woman2")];
    const mm = guard(X, C);
    const step = Math.max(17, Math.min(22, (X.c.r - 8 - (X.bx + GUARD + 22)) / 3));
    const all = [m1, m2, ...ws];
    await Promise.all(all.map((a, i) => walkIn(X, C, a, clampX(X, X.bx + GUARD + 24 + i * step), 70, -1)));
    await hat(X, C, mm);
    C.pose(mm, FR.fwd, 1); C.pose(m1, FR.fwd, -1);
    for (let k = 0; k < 2; k++) { await $(C.wait(350)); run_nod(X, mm, m1); }
    await $(C.wait(300));
    C.pose(mm, FR.stand, -1); C.pose(m1, FR.stand, -1);
    // the second fetches the plank and lays it
    const px = X.bx + PLANK_X - 6, pk = C.actor(S.plank, "plank", { n: 1 }), end = plankEnd(X);
    pk.el.style.opacity = "0";
    await walk(C, m2, clampX(X, px - 8), 1, FR.push);
    C.place(pk, m2.x + 30, X.y - 14);
    await $(fade(C, pk, 0, 1));
    await $(C.move(pk.el, [C.at(pk, pk.x, pk.y), C.at(pk, end.x, end.y)], 600));
    pk.x = end.x; pk.y = end.y;
    // the first goes up beside the barrel
    const b = barrelActor(X, C), bar = X.bx + BED_X;
    await walk(C, m1, bar + 34, -1);
    await $(C.jump(m1, bar + 21, X.y - BED_H, 16));
    C.pose(m1, FR.push, -1);
    await walk(C, m2, clampX(X, bar - 40), 1, FR.push);
    C.place(b, bar, X.y - BED_H); C.pose(b, 0);
    setHalt(X, { barrel: null });
    await $(C.move(m2.el, [C.at(m2, m2.x, X.y), C.at(m2, bar - 21, X.y - BED_H)], 600));
    m2.x = bar - 21; m2.y = X.y - BED_H;
    C.pose(m2, FR.push, 1);
    tip(X, C, b, 1);
    diaryMark(D, "handed");
    const foot = X.bx + PLANK_X - 4;
    // down the plank: the man ahead (left) walks back, the man behind pushes
    await rollBarrel(X, C, b, m2, m1, bar, foot);
    // along the ground and off the card
    const off = Math.max(X.c.l + 34, foot - 40);
    await rollBarrel(X, C, b, m2, m1, foot, off);
    const gone = await Promise.all([b, m2].map((a) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x - 22, a.y), opacity: 0 }], 900)));
    if (!gone.every(Boolean)) throw STOP;
    b.el.style.opacity = m2.el.style.opacity = "0";
    // the first goes back for the plank and carries it off after them
    await walk(C, m1, px - 4, 1, FR.push);
    await $(C.move(pk.el, [C.at(pk, pk.x, pk.y), C.at(pk, m1.x + 30, X.y - 14)], 500));
    pk.x = m1.x + 30; pk.y = X.y - 14;
    await carryOff(X, C, m1, pk);
    const clappers = ws.length ? ws : [];
    for (let k = 0; k < 2; k++) { for (const w of clappers) C.pose(w, FR.apart, -1); await $(C.wait(350)); for (const w of clappers) C.pose(w, FR.clap, -1); await $(C.wait(350)); }
    for (const w of clappers) C.pose(w, FR.stand, -1);
    await hat(X, C, mm);
    await Promise.all(clappers.map((w) => walkOut(X, C, w, 70)));
    await walk(C, mm, X.bx + GUARD, -1);
    return unguard(X, C, mm);
  },
  async done(X, C) {
    const { S, run } = X, mm = guard(X, C);
    await walk(C, mm, X.bx + 52, -1);
    await walk(C, mm, X.bx + GUARD, 1);
    await walk(C, mm, X.bx + 22, -1);
    // the lantern set down on the empty bed
    const lan = mm.el.fl.querySelector('[data-look="lantern"]'), glow = mm.el.fl.querySelector(".glow");
    const hand = { x: mm.x + 11, y: X.y - 10 }, bed = { x: X.bx + 8, y: X.y - BED_H + 2 };
    lan.remove();
    if (glow) glow.style.visibility = "hidden";
    const set = await $(C.toss(S.lantern, 0, hand, bed, 6, 500, { keep: true, attrs: `data-mm="lantern-down"` }));
    await $(C.wait(400));
    await walk(C, mm, X.bx + 44, -1);
    C.pose(mm, FR.stretch, -1);
    await $(C.wait(1800));
    await walk(C, mm, X.bx + 22, -1);
    set.remove();
    await $(C.toss(S.lantern, 0, bed, hand, 6, 500));
    run.wear(mm.el, S.lantern, 0, 31, "lantern");
    if (glow) glow.style.visibility = "";
    await $(C.wait(300));
    C.pose(mm, FR.look, -1);
    await $(C.wait(1200));
    await walk(C, mm, X.bx + GUARD, -1);
    return unguard(X, C, mm);
  },
  async empty(X, C) {
    const mm = figure(X, C, "mm");
    await walkIn(X, C, mm, X.bx + GUARD - 10, 70, -1);
    await $(C.wait(1200));
    await hat(X, C, mm, 1500);
    await $(C.wait(800));
    return walkOut(X, C, mm, 110);
  },
};
// Both hands meeting: a small nod of the two.
const run_nod = (X, a, b) => { nod(X.run, a); nod(X.run, b); };
// The Martensmann standing by (drawn in the halt) takes the stage, and goes
// back into it, in the same place.
function guard(X, C) {
  const mm = figure(X, C, "mm");
  put(X, C, mm, X.bx + GUARD, X.y, -1);
  setHalt(X, { guard: false });
  return mm;
}
function unguard(X, C, mm) {
  C.pose(mm, FR.stand, -1);
  setHalt(X, { guard: true });
  mm.el.style.opacity = "0";
  return true;
}
// No card wide enough: along the bottom of the screen with his lantern; on
// the 10th by day a child trots after him, its cap held out.
function edgeScene(X) {
  const { run, S, P, side } = X, kid = P.day === 1 && P.cell > 0 && P.cell < 5;
  return castPass(run, { side, legs: null }, async (C) => {
    const mm = figure(X, C, "mm"), list = [[mm, 0]];
    if (kid) {
      const k = C.actor(S[`kid1${P.wet ? "H" : ""}`], "child", { cycle: 320, dress: (el) => LOOKS.dress(run, el, X.look, { umbrella: null, sweat: false }) });
      run.wear(k.el, S.cap, 18, 18, "cap");
      list.push([k, -34]);
    }
    const y = innerHeight - 2, x0 = side > 0 ? -20 : innerWidth + 20, x1 = side > 0 ? innerWidth + 60 : -60;
    const ms = Math.max(5000, Math.min(30000, ((innerWidth + 80) / speedOf(X, 55)) * 1000));
    const ok = await Promise.all(list.map(([a, dx]) => {
      C.place(a, x0 + side * dx, y, side);
      C.pose(a, a === mm ? -1 : { from: 0, n: 4, ms: 320 }, side);
      if (a !== mm) C.pose(a, 7, side);
      return C.move(a.el, [C.at(a, x0 + side * dx, y), C.at(a, x1 + side * dx, y)], ms);
    }));
    return ok;
  });
}

// The horses' breath while they stand, in the frost.
async function teamBreath(X, until) {
  while (!until.done && !X.run.dead) {
    const b = boxNow(X);
    if (b && DECOR.state === "shown" && X.state.coach && X.state.pair) breath(X.run, b.x + 138, b.y + b.h - 28, { dx: 2 });
    if (!(await X.run.sleep(1900 + Math.random() * 700))) return;
  }
}

async function play(run, ctx) {
  const S = sprites(), W = run.mm || (run.mm = {}), D = diaryOf(run, "mmDate", { n: 0 });
  const P = plan(ctx, D.st), scene = sceneNow(P, D.st), side = D.n++ % 2 ? -1 : 1;
  run.stage.dataset.mmScene = scene; // what this sequence plays, for the tests
  const X = { run, S, P, D, W, side, look: LOOKS.of(ctx) };
  if (!(await run.settle(1500))) return;
  const road = roadOf(run, W);
  if (!road) {
    await edgeScene(X);
    if (!run.dead) await run.sleep(1200);
    return;
  }
  X.road = road;
  X.c = road.halt;
  X.y = road.halt.top;
  X.narrow = road.halt.width < 260;
  if (P.day === 1 && P.cell === 3) diaryMark(D, "turn", (D.st.turn | 0) + 1);
  X.state = restState(P, D.st, scene);
  W.view = { S, run, P, narrow: X.narrow, W }; // the decoration draws with the weather of now
  if (!propLive(W.deco)) W.deco = haltDecor(run, W, X.state);
  else {
    const s = JSON.stringify(X.state);
    if (s !== W.deco.data.s) fadeFrame(run, W.deco, s, 600, "s");
    else DECOR.redraw(W.deco);
  }
  // a dialog or a scroll since: the next sequence plays instead
  if (!(await run.sleep(700)) || !run.calm()) return;
  const b = boxNow(X);
  if (!b) return;
  X.bx = b.x;
  const until = { done: false };
  if (P.freezing) teamBreath(X, until).catch(() => {});
  const whole = await castPass(run, { side: 1, legs: [cardLeg(X.c, 1, 6)] }, (C) => SCRIPT[scene](X, C));
  until.done = true;
  // halted halfway: the halt as the date has it now
  if (!whole && !run.dead) setHalt(X, restState(plan(ctx, D.st), D.st, sceneNow(plan(ctx, D.st), D.st)), false);
  if (!run.dead) await run.sleep(1000 + Math.random() * 600);
}

defineSeason({
  id: "martensmann-de",
  name: "Martensmann",
  since: "0.3.3",
  version: 2,
  cultures: ["germany"],
  region: ["Schleswig-Holstein", "Mecklenburg-Vorpommern"],
  date: DATE.fixed(11, 9, 11, 11),
  // Three main days along one road: nothing before the loading or after the
  // handing over is documented.
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    decor: { name: "the halt with its house", id: "mm-halt", min: 1 },
  },
  internals: { MM_PAL, ART, sprites, SCENES, TABLE, ONCE, plan, sceneNow, barrelOf, pairOf, restState, rollSecs, BARREL, coachLayers },
});
} // end of the show's own code
}

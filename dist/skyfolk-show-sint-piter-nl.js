// Skyfolk 0.3.4, show file "sint-piter-nl": built from src/seasons/sint-piter-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "sint-piter-nl";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, PAL, STOP, blankFirst, breath, byTop, cardLeg, castPass, defineSeason, diaryMark, diaryOf, edgeLeg, evening, fadeFrame, fadeIn, fadeOut, follow, frameEl, frameHtml, grid, hl, imgHtml, lampsLit, lazyArt, line, out, pen, puff, px, rise, setDecor, shown, smallHours, snowTop, steadyGlowHtml, sweat, walkOff, windOf } = K;
{ // the show's own code
// sint-piter-nl: Sint Piter in Grou, 19 to 21 February (a rider in a white cloak on a black Frisian horse, the school, a boot in a shop window, balloons, and at dusk on the 21st his boat waved off from the quay)
//
// Grou's own gift-bringer. Nobody goes with him but children and villagers.
// The boat is seen only at dusk on the 21st. The stable, the empty quay, the
// parent fetching the boot, the spice nuts and the weather are the show's own.
// No umbrellas: hoods. Everything is shown on one card; with none 200 px wide
// he walks along the bottom of the screen with the children.

// ---- the boot and the sack (also drawn into the frames that carry them)
const BOOT = (c) => ["..PP...", "..PY...", ".nnn...", ".cc....", ".cc....", ".cccc..", ".ccccc.", ".kkkkk."].map((r) => r.replace(/c/g, c));
const SACK = ["..rr...UU...", "..rY...UY...", ".AAAAAAAAA..", "...aaaaa....", "..AAAAAAA...", ".AAAAAAAAA..", "AAAAAAAAAAA.", "AAAAAAAAAAa.", "AAAAAAAAAaa.", ".aaaaaaaaa.."];

// ---- art
const SP_PAL = {
  ...PAL,
  W: "#fdfdfb", i: "#e3e4ea", G: "#aeb2c2", m: "#efe6cc", q: "#c8943f", B: "#24222d", V: "#4a4560", F: "#3a364a",
  L: "#3c4054", A: "#8a5a36", a: "#5a3820", E: "#c84038", e: "#3f7d52", U: "#3c6fb4", v: "#8fc3e8", T: "#d99a2b",
  P: "#7a4f8c", Y: "#ffd23a", z: "#2c2e3a", Q: "#b8b0a2", R: "#9c4a38", r: "#c93a32", M: "#8a6a48", N: "#6b4c32",
  J: "#e9dfc8", S: "#6a7a94", O: "#ffd866", x: "#7c95bd", h: "#f1f6fd", I: "#cfe3f2", X: "#d9dbe2",
};

// People: a 22 x 34 grid, feet on the bottom row, facing right.
const PW = 22, PH = 34;
const BUILD = { adult: { head: 6, torso: 10, legs: 7, arm: 7 }, kid: { head: 6, torso: 6, legs: 4, arm: 5 }, small: { head: 5, torso: 5, legs: 3, arm: 4 } };
// The frames of every villager: [arm, legs]; legs 0-3 a stride, -1 standing.
const POSES = [
  ["down", 0], ["down", 1], ["down", 2], ["down", 3], ["down", 1], ["down", 0], ["down", -1], // 0-6
  ["fwd", 0], ["fwd", 1], ["fwd", 2], ["fwd", 3], ["fwd", -1], // 7-11 a hand forward, held
  ["back", 0], ["back", 1], ["back", 2], ["back", 3], ["back", -1], // 12-16 a hand back, held
  ["up", -1], ["up2", -1], // 17 18 waving
  ["both", -1], ["both", -1], ["point", -1], ["balloon", -1], ["cheer", -1], ["low", -1], // 19-24
  ["both", 0], ["both", 1], ["both", 2], ["both", 3], // 25-28 carrying in front
];
const PF = { stand: 6, fwd: 7, fwdStand: 11, back: 12, backStand: 16, wave: 17, wave2: 18, both: 19, point: 21, balloon: 22, cheer: 23, low: 24, carry: 25 };
const STRIDE = [[-2, 2], [0, 0], [2, -2], [0, 0]];
const legsUp = (g, top, f, col) => {
  const [a, b] = STRIDE[f] || [0, 0];
  [[8, a], [11, b]].forEach(([x, d], leg) => {
    const n = PH - top;
    for (let i = 0; i < n; i++) {
      const xx = x + Math.round((d * i) / Math.max(1, n - 1)), ch = i >= n - 1 ? "k" : leg ? col : "z";
      hl(g, xx, xx + 1 + (i === n - 1 ? 1 : 0), top + i, ch);
    }
  });
};
// Where the free hand is for a pose (grid column, row); handRow: the height a held hand is at.
function handOf(kind, arm, handRow) {
  const d = BUILD[kind], headTop = PH - d.legs - d.torso - d.head, sy = PH - d.legs - d.torso + 1;
  return {
    down: [11, sy + d.arm - 1], fwd: [15, handRow], back: [5, handRow], up: [15, sy - d.arm + 1], up2: [17, sy - d.arm + 3],
    both: [15, sy + 2], point: [17, sy - 2], balloon: [17, sy], cheer: [15, headTop - 2], low: [17, PH - d.legs + 1],
  }[arm];
}
// o: kind, coat, shade, hat, hair, woman, hood, jumper, hand (the held hand's row).
// A null arm draws the body alone.
function villager(o, [arm, leg]) {
  const d = BUILD[o.kind], g = grid(PW, PH), [P, H, V] = pen(g);
  const legTop = PH - d.legs, top = legTop - d.torso, head = top - d.head, sy = top + 1, bottom = o.jumper ? legTop - 1 : o.kind === "adult" ? legTop + 2 : legTop;
  legsUp(g, legTop, leg, o.woman ? "Q" : "L");
  for (let y = top; y <= bottom; y++) {
    const wide = !o.jumper && y > legTop - 2 ? 1 : 0;
    H(8 - wide, 13 + wide, y, o.coat);
  }
  if (o.jumper) { H(8, 13, bottom, o.shade); H(9, 12, top, o.shade); } else { H(9, 12, top, o.shade); V(12, top + 2, bottom, o.shade); }
  if (o.hood) {
    H(9, 12, head - 1, o.coat);
    H(8, 13, head, o.coat);
    for (let y = head + 1; y < top; y++) { H(7, 10, y, o.coat); H(11, 13, y, "s"); P(14, y, o.coat); }
    H(9, 13, top - 1, o.coat);
    P(12, head + 2, "k");
  } else {
    for (let y = head; y < top; y++) { H(9, 13, y, "s"); H(8, 9, y, o.hair); }
    H(8, 12, head, o.hair);
    if (o.woman) for (let y = head + 2; y <= top + 2; y++) H(7, 8, y, o.hair);
    P(12, head + 2, "k");
    if (o.hat && !o.jumper) { H(8, 13, head - 1, o.hat); H(9, 12, head - 2, o.hat); H(8, 13, head, o.hat); if (o.kind !== "adult") P(10, head - 3, "n"); }
  }
  const sleeve = o.jumper ? o.coat : o.shade;
  const reach = (x0, x, y) => {
    line(g, x0, sy, x, y, sleeve);
    line(g, x0 + 1, sy, x + (x > x0 ? -1 : 1), y, sleeve);
    P(x, y, "s"); P(x, y + 1, "s"); P(x + (x >= x0 ? 1 : -1), y, "s");
  };
  if (!arm) return out(g);
  const [hx, hy] = handOf(o.kind, arm, o.hand);
  if (arm === "down") reach(10, hx + (leg === 0 ? 1 : leg === 2 ? -1 : 0), hy);
  else {
    reach(10, hx, hy);
    if (arm === "cheer") reach(10, 6, hy);
    if (arm === "both" || arm === "low") reach(12, hx + 1, hy);
  }
  return out(g);
}

// ---- a thing and the hands that hold it are one picture, so they move as one.
// A thing's pixels stamped on g at (x, y), edged so it stands off a coat.
const stampOn = (g, art, x, y) => {
  const on = (c, r) => !!art[r] && !!art[r][c] && art[r][c] !== ".";
  for (let r = -1; r <= art.length; r++) for (let c = -1; c <= art[0].length; c++) {
    if (on(c, r)) px(g, x + c, y + r, art[r][c]);
    else if (on(c - 1, r) || on(c + 1, r) || on(c, r - 1) || on(c, r + 1)) px(g, x + c, y + r, "o");
  }
};
// A sleeve two pixels wide through the points, and a hand at its end.
const limb = (g, col, pts) => {
  for (let i = 1; i < pts.length; i++) for (const [dx, dy] of [[0, 0], [1, 0], [0, 1]]) line(g, pts[i - 1][0] + dx, pts[i - 1][1] + dy, pts[i][0] + dx, pts[i][1] + dy, col);
};
const handOn = (g, x, y) => { for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) px(g, x + dx, y + dy, "s"); };
const armTo = (g, col, pts) => { limb(g, col, pts); handOn(g, ...pts[pts.length - 1]); };
// The small child and its boot: 0 before its chest, 1 going up beside its head,
// 2 held up over it, 3 under the arm, 4-7 walking with it there. Never over the face.
const BOOT_POSES = [["front", -1], ["side", -1], ["over", -1], ["under", -1], ["under", 0], ["under", 1], ["under", 2], ["under", 3]];
function bootChild(o, [at, leg]) {
  const g = villager(o, [null, leg]).map((r) => [...r]), sy = PH - BUILD.small.legs - BUILD.small.torso + 1;
  const col = o.jumper ? o.coat : o.shade, boot = BOOT("r");
  if (at === "front") {
    limb(g, col, [[12, sy], [19, sy + 2]]); // the far arm, behind the boot
    stampOn(g, boot, 13, 23);
    handOn(g, 19, sy + 2);
    armTo(g, col, [[9, sy], [11, sy + 4], [13, sy + 3]]);
  } else if (at === "side") {
    stampOn(g, boot, 14, 17);
    armTo(g, col, [[9, sy], [15, sy - 1]]);
    armTo(g, col, [[12, sy], [17, sy - 1], [19, 22]]);
  } else if (at === "over") {
    stampOn(g, boot, 8, 11);
    armTo(g, col, [[9, sy], [6, sy - 1], [7, 15]]);
    armTo(g, col, [[12, sy], [15, sy - 1], [14, 16]]);
  } else {
    armTo(g, col, [[11, sy], [16, o.hand]]);
    stampOn(g, boot, 1, 23);
    armTo(g, col, [[9, sy], [3, sy + 1]]);
  }
  return out(g);
}
// The parent and the sack, on a wider grid (the body in its middle): 0 1
// bending down to it, 2-4 lifting it, 5 holding it, 6 turning round with it,
// 7-10 walking with it. drop, lean: the bend; k, row: the sack's left and top.
const LW = 36, LX = 7;
const SACK_POSES = [
  { drop: 2, lean: 3 }, { drop: 4, lean: 6 }, { drop: 4, lean: 6, k: 20, row: 24 }, { drop: 3, lean: 4, k: 20, row: 22 },
  { drop: 1, lean: 2, k: 19, row: 20 }, { k: 18, row: 19 }, { k: 12, row: 19, front: true },
  ...[0, 1, 2, 3].map((leg) => ({ k: 18, row: 19, leg })),
];
function sackParent(o, { drop = 0, lean = 0, k, row, front, leg = -1 }) {
  const body = villager(o, [null, leg]), g = grid(LW, PH), legTop = PH - BUILD.adult.legs, sy = legTop - BUILD.adult.torso + 1;
  // the legs, then everything above them lowered and leant forward
  body.forEach((r, y) => { if (y >= legTop) [...r].forEach((c, x) => { if (c !== ".") px(g, x + LX, y, c); }); });
  body.forEach((r, y) => { if (y < legTop) [...r].forEach((c, x) => { if (c !== ".") px(g, x + LX + Math.round((lean * Math.min(10, legTop - y)) / 10), y + drop, c); }); });
  const at = sy + drop, sx = LX + 10 + lean, col = o.shade;
  if (front) {
    limb(g, col, [[sx - 2, at], [11, at + 4]]);
    limb(g, col, [[sx + 1, at], [24, at + 4]]);
    stampOn(g, SACK, k, row);
    armTo(g, col, [[11, at + 4], [13, row + 7]]);
    armTo(g, col, [[24, at + 4], [21, row + 7]]);
  } else if (k == null) {
    // the hands on their way to where the sack stands
    const reach = drop > 2 ? [[24, 29], [30, 27]] : [[23, 25], [27, 24]];
    armTo(g, col, [[sx, at], reach[1]]);
    armTo(g, col, [[sx - 1, at], reach[0]]);
  } else {
    limb(g, col, [[sx + 1, at], [k + 10, row + 4]]); // the far arm, behind the sack
    stampOn(g, SACK, k, row);
    handOn(g, k + 10, row + 4);
    armTo(g, "L", [[sx - 2, at], [Math.min(sx, k), row + 7], [k + 4, row + 6]]);
  }
  return out(g);
}
const sheetOf = (o) => (o.holds === "boot" ? BOOT_POSES.map((p) => bootChild(o, p)) : o.holds === "sack" ? SACK_POSES.map((p) => sackParent(o, p)) : POSES.map((p) => villager(o, p)));
const PEOPLE = {
  kid0: { kind: "kid", coat: "U", shade: "L", hat: "E", hair: "b", hand: 25 },
  kid1: { kind: "kid", coat: "e", shade: "z", hat: "T", hair: "Y", hand: 25, woman: true },
  kid2: { kind: "kid", coat: "T", shade: "A", hat: "U", hair: "a", hand: 25 },
  woman: { kind: "adult", coat: "P", shade: "z", hair: "b", woman: true, hand: 23 },
  man: { kind: "adult", coat: "S", shade: "L", hat: "a", hair: "a", hand: 23 },
  small: { kind: "small", coat: "r", shade: "d", hat: "n", hair: "Y", hand: 26 },
  parent: { kind: "adult", coat: "L", shade: "z", hair: "a", woman: true, hand: 26 },
};
PEOPLE.smallBoot = { ...PEOPLE.small, holds: "boot" };
PEOPLE.parentSack = { ...PEOPLE.parent, holds: "sack" };
const variantsOf = (name, o) => ({ [name]: sheetOf(o), [`${name}Hood`]: sheetOf({ ...o, hood: true }), ...(o.kind === "adult" ? {} : { [`${name}Jumper`]: sheetOf({ ...o, jumper: true }) }) });
const VILLAGERS = Object.assign({}, ...Object.entries(PEOPLE).map(([n, o]) => variantsOf(n, o)));

// ---- Sint Piter: white robe, white cloak, pale mitre without a sign, long white beard, a staff with one curl.
const staffOn = (g, x, top, bottom) => {
  const [P, , V] = pen(g);
  V(x, top + 1, bottom, "q");
  [[1, 0], [2, 0], [3, 1], [3, 2], [2, 3], [1, 2]].forEach(([a, b]) => P(x + a, top + b, "q"));
};
// head and mitre with the top of the head at row y, the face's left at column x.
const headOn = (g, x, y) => {
  const [P, H] = pen(g);
  for (let r = 0; r < 5; r++) { H(x + 1, x + 5, y + r, "s"); H(x, x + 1, y + r, "W"); }
  P(x + 4, y + 2, "k");
  H(x + 2, x + 3, y - 5, "m"); H(x + 1, x + 4, y - 4, "m"); H(x + 1, x + 5, y - 3, "m");
  H(x, x + 5, y - 2, "m"); H(x, x + 5, y - 1, "m"); H(x, x + 5, y, "G");
  H(x + 3, x + 5, y + 4, "W"); H(x + 2, x + 6, y + 5, "W"); H(x + 2, x + 6, y + 6, "W"); H(x + 3, x + 6, y + 7, "W");
  H(x + 3, x + 5, y + 8, "W"); H(x + 4, x + 5, y + 9, "W"); P(x + 2, y + 7, "i"); P(x + 4, y + 8, "i");
};
// The frames: 0-3 walk, 4 jump, 5 slip, 6 stand, 7-11 free hand held back, 12 13 the free hand raised,
// 14 the staff raised, 15 stand, 16-20 the free hand held forward (the staff behind).
const SP_POSES = [
  ["down", 0], ["down", 1], ["down", 2], ["down", 3], ["down", 1], ["down", 0], ["down", -1],
  ["back", 0], ["back", 1], ["back", 2], ["back", 3], ["back", -1],
  ["up", -1], ["up2", -1], ["staff", -1], ["down", -1],
  ["lead", 0], ["lead", 1], ["lead", 2], ["lead", 3], ["lead", -1],
];
const SPF = { stand: 6, back: 7, backStand: 11, wave: 12, wave2: 13, raise: 14, lead: 16, leadStand: 20 };
function piter(style, [arm, leg]) {
  const g = grid(PW, PH), [P, H, V] = pen(g), top = PH - 17, head = top - 6, lead = arm === "lead";
  const step = leg === 0 ? 1 : leg === 2 ? -1 : 0;
  // the cloak behind him: hanging, streaming, or straight and heavy
  for (let y = top; y <= 31; y++) {
    const k = (y - top) / (31 - top);
    const back = style === "wind" ? Math.round(1 + 6 * k + (y % 4 < 2 ? 1 : 0)) : style === "wet" ? 1 : Math.round(1 + 2 * k);
    const c = style === "wet" ? "X" : "W";
    if (style === "wind" && y > 27) { H(8 - back, 7, y - 2, c); P(8 - back, y - 2, "G"); continue; }
    H(8 - back, 8, y, c); P(8 - back, y, "G"); P(9, y, "G");
  }
  for (let y = top; y <= 32; y++) { const w = y > 27 ? 1 : 0; H(9, 13 + w, y, style === "wet" ? "X" : "i"); }
  V(11, top + 11, 31, "G");
  H(9 + step, 10 + step, 33, "k"); H(12 - step, 13 - step, 33, "k");
  P(10, top + 1, "q");
  headOn(g, 8, head);
  const arm2 = (x, y) => { line(g, 10, top + 1, x, y, "G"); line(g, 10, top + 2, x, y, "G"); P(x, y, "s"); P(x, y + 1, "s"); P(x + (x >= 10 ? 1 : -1), y, "s"); };
  // the staff's hand, and the free hand
  const sx = lead ? 3 : 17;
  if (arm === "staff") { staffOn(g, 16, 0, 22); line(g, 11, top + 1, 16, top - 6, "i"); H(15, 17, top - 6, "s"); P(16, top - 5, "s"); }
  else {
    staffOn(g, sx, 1, 33);
    line(g, 11, top + 2, sx, top + 5, "i"); line(g, 11, top + 3, sx, top + 6, "G"); H(sx - (lead ? 0 : 1), sx + 1, top + 5, "s");
  }
  if (arm === "down" || arm === "staff") arm2(9 + step, top + 8);
  else if (arm === "back") arm2(3, 25);
  else if (lead) arm2(18, 25);
  else if (arm === "up") arm2(4, top - 5);
  else arm2(2, top - 3);
  return out(g);
}
const PITER = Object.fromEntries(["dry", "wind", "wet"].map((s) => [`sp_${s}`, SP_POSES.map((p) => piter(s, p))]));

// ---- the black Frisian horse, 52 x 48, feet on the bottom row (its back at a grown-up's shoulder).
const HW = 52, HH = 48;
const thick = (g, x0, y0, x1, y1, w0, w1, ch) => {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1), [, H] = pen(g);
  for (let i = 0; i <= n; i++) {
    const k = i / n, x = Math.round(x0 + (x1 - x0) * k), y = Math.round(y0 + (y1 - y0) * k), w = Math.round(w0 + (w1 - w0) * k);
    for (let j = 0; j < 2; j++) H(x - (w >> 1), x - (w >> 1) + w - 1, y + j, ch);
  }
};
// head: [poll x, poll y, muzzle x, muzzle y]
const HEADS = { up: [36, 22, 43, 26], mid: [40, 29, 47, 34], down: [42, 37, 47, 44], down2: [42, 37, 48, 44], drink: [42, 33, 47, 38], drink2: [42, 33, 47, 39] };
// The frames: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 head half down, 8 9 head in the hay, 10-13 led by the reins, 14 stand with reins, 15 16 drinking.
const HORSE_POSES = [
  ["up", 0], ["up", 1], ["up", 2], ["up", 3], ["up", 1], ["up", 0], ["up", -1], ["mid", -1], ["down", -1], ["down2", -1],
  ["up", 0, 1], ["up", 1, 1], ["up", 2, 1], ["up", 3, 1], ["up", -1, 1], ["drink", -1], ["drink2", -1],
];
const HOF = { stand: 6, mid: 7, down: 8, chew: 9, led: 10, ledStand: 14, drink: 15 };
const LIFT = [[2, 0, 0, 2], [0, 0, 0, 0], [0, 2, 2, 0], [0, 0, 0, 0]], REACH = [[2, -2, -2, 2], [0, 0, 0, 0], [-2, 2, 2, -2], [0, 0, 0, 0]];
function horseGrid(mane, [headAt, leg, rein]) {
  const g = grid(HW, HH), [P, H, V] = pen(g), windy = mane === "wind";
  // tail: long and wavy
  for (let y = 33; y <= (windy ? 41 : 45); y++) {
    const k = y - 33, x = windy ? 10 - k : 11 - Math.min(5, k) + (k % 6 < 3 ? 0 : 1);
    H(x - 2, x + 1, y, "V"); P(x - 1, y, "B");
  }
  // legs, the far pair first
  [[18, 1], [29, 3], [13, 0], [33, 2]].forEach(([x, n], i) => {
    const up = LIFT[leg] ? LIFT[leg][n] : 0, fwd = REACH[leg] ? REACH[leg][n] : 0, c = i < 2 ? "z" : "B";
    for (let y = 39; y <= 47 - up; y++) {
      const xx = x + Math.round((fwd * (y - 39)) / 8);
      H(xx, xx + 2, y, c);
      if (y >= 45 - up) H(xx - 1, xx + 3, y, "F");
      if (y === 47 - up) H(xx, xx + 3, y, "k");
    }
  });
  H(15, 31, 32, "B"); for (let y = 33; y <= 38; y++) H(11, 35, y, "B"); H(12, 34, 39, "B"); H(15, 31, 40, "B");
  H(14, 20, 33, "V"); H(12, 13, 34, "V");
  const [px0, py0, mx, my] = HEADS[headAt];
  thick(g, 31, 35, px0, py0 + 2, headAt === "up" ? 10 : 7, headAt === "up" ? 6 : 4, "B");
  thick(g, px0, py0, mx, my, 6, 4, "B");
  P(px0 - 2, py0 - 2, "B"); P(px0 - 2, py0 - 3, "B"); P(px0 + 1, py0 - 2, "B");
  P(px0 + 2, py0 + 1, "n");
  line(g, px0 + 1, py0 - 1, mx - 1, my - 1, "A"); line(g, mx - 2, my - 1, mx - 2, my + 2, "A");
  // mane: long and wavy, along the neck's back
  const x0 = px0 - 2, y0 = py0 - 1, x1 = 28, y1 = 34, n = Math.max(Math.abs(y1 - y0), Math.abs(x1 - x0), 8);
  for (let i = 0; i <= n; i++) {
    const k = i / n, x = Math.round(x0 + (x1 - x0) * k) - 2, y = Math.round(y0 + (y1 - y0) * k), w = i % 5 < 3 ? 0 : 1;
    if (windy) { H(x - 7 - w * 2, x + 1, y - (i % 4 < 2 ? 1 : 0), "V"); }
    else { H(x - 2 - w, x + 1, y, "V"); P(x - w, y + 1, "V"); P(x - w, y + 2, "V"); }
  }
  P(px0 + 1, py0, "V"); P(px0 + 2, py0 - 1, "V");
  // saddle and girth
  H(19, 27, 31, "a"); H(18, 28, 32, "A"); H(19, 27, 33, "a"); V(23, 34, 40, "a"); P(19, 30, "a"); P(27, 30, "a");
  if (rein) line(g, mx - 1, my + 1, 50, 39, "A");
  return g;
}
const horseSheet = (mane) => HORSE_POSES.map((p) => out(horseGrid(mane, p)));
// He on the horse: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 the staff raised.
function riderFrame(mane, style, f) {
  const g = horseGrid(mane, HORSE_POSES[f === 7 ? 6 : f]), [P, H, V] = pen(g);
  const wet = style === "wet", c = wet ? "X" : "W";
  // the cloak over the horse's back
  for (let y = 22; y <= 37; y++) {
    const k = (y - 22) / 15;
    const back = style === "wind" ? Math.round(3 + 12 * k) : wet ? Math.round(2 + 2 * k) : Math.round(2 + 6 * k);
    const yy = style === "wind" && y > 29 ? y - 5 : y;
    H(20 - back, 21, yy, c); P(20 - back, yy, "G");
  }
  for (let y = 22; y <= 31; y++) H(20, 25, y, wet ? "X" : "i");
  V(21, 22, 31, "G");
  // his leg along the flank
  thick(g, 22, 30, 27, 35, 5, 4, wet ? "X" : "i"); H(25, 28, 37, "k"); H(26, 29, 38, "k");
  P(24, 23, "q");
  headOn(g, 20, 16);
  line(g, 24, 24, 29, 27, "G"); H(28, 30, 27, "s"); // the rein hand
  line(g, 30, 27, 42, 26, "A");
  if (f === 7) { staffOn(g, 30, 0, 27); for (let k = 0; k < 4; k++) line(g, 21 + k, 23, 29 + k, 15, k === 3 ? "G" : c); H(29, 31, 14, "s"); P(30, 15, "s"); }
  else { staffOn(g, 32, 9, 40); line(g, 22, 23, 32, 25, c); line(g, 22, 24, 31, 26, "G"); H(31, 33, 25, "s"); P(32, 26, "s"); }
  return out(g);
}
const HORSE = { horse_calm: horseSheet("calm"), horse_wind: horseSheet("wind") };
const RIDERS = Object.fromEntries([["calm", "dry"], ["wind", "wind"], ["calm", "wet"], ["wind", "wet"]].map(([m, s]) => [`rider_${m}_${s}`, [0, 1, 2, 3, 4, 5, 6, 7].map((f) => riderFrame(m, s, f))]));

// ---- things
const NUTS = [".bb....", "bbbb.bb", ".bb.bbb"];
const DUCK = [[".....ee...", ".....eky..", ".....ee...", "bbbbbbb...", ".bllllbb..", "..bbbbb..."], [".....ee...", ".....eky..", ".....ee...", ".bbbbbb...", "bbllllbb..", "..bbbbb..."]];
// A music note: a round head, a thin stem, a flag, open space between them.
const NOTE = ["...kk...", "...k.k..", "...k..k.", "...k..k.", "...k....", "...k....", ".kkk....", "kkkk....", "kkkk....", ".kk....."];
// A breath in the frost: 10 by 6 px, its edge a darker blue-grey.
const PUFF = [".xxx.", "xhhhx", ".xxx."];
const balloonFrame = (c, turned) => {
  const g = grid(9, 23), [P, H, V] = pen(g);
  [[3, 5], [2, 6], [1, 7], [1, 7], [1, 7], [1, 7], [2, 6], [2, 6], [3, 5]].forEach(([a, b], y) => H(a, b, y, c));
  P(3, 2, "n"); P(2, 3, "n"); P(4, 9, c);
  V(4, 10, 22, "Q");
  if (turned) V(4, 13, 16, "n"); else for (let y = 13; y <= 16; y++) H(3, 7, y, "n");
  return out(g);
};
const BALLOONS = ["r", "Y", "U"];
// The boat: its deck 8 rows above its bottom, a cabin, a short funnel, one lamp.
const boatFrame = (W, snow) => {
  const g = grid(W, 28), [P, H, V] = pen(g);
  for (let y = 20; y <= 27; y++) { const c = y - 20; H(Math.round(c / 3), W - 1 - c, y, y === 20 ? "J" : y < 23 ? "U" : y < 25 ? "n" : "R"); }
  const c0 = W - (W > 46 ? 26 : 20), c1 = W - 8;
  for (let y = 9; y <= 19; y++) H(c0, c1, y, "J");
  if (snow) H(c0, c1, 7, "n");
  H(c0 - 1, c1 + 1, 8, snow ? "n" : "a"); H(c0 - 1, c1 + 1, 9, "a");
  for (let x = c0 + 2; x + 2 < c1; x += 5) for (let y = 12; y <= 15; y++) H(x, x + 2, y, "Y");
  for (let y = 2; y <= 7; y++) H(c0 + 7, c0 + 10, y, y < 4 ? "k" : "R");
  if (snow) { H(c0 + 7, c0 + 10, 1, "n"); H(2, 8, 19, "n"); }
  V(W - 4, 13, 19, "a"); H(W - 5, W - 3, 9, "k"); for (let y = 10; y <= 12; y++) H(W - 5, W - 3, y, "Y"); H(W - 5, W - 3, 13, "k");
  return out(g);
};
const BOAT_LONG = 54, BOAT_SHORT = 40;
// Stone, water, post and lamp post of the quay.
const stoneFrame = (snow) => {
  const g = grid(8, 8), [P, H, V] = pen(g);
  for (let y = 0; y < 8; y++) H(0, 7, y, y === 0 ? (snow ? "n" : "J") : y === 1 ? (snow ? "n" : "Q") : "G");
  H(0, 7, 4, "S"); V(2, 2, 3, "S"); V(6, 5, 7, "S");
  return g.map((r) => r.join(""));
};
const WATER = [["vv......", "uuvvuuuu", "uuuuuuvv", "uuuuuuuu"], ["....vv..", "uuuuvvuu", "uvvuuuuu", "uuuuuuuu"]];
const postFrame = (snow) => [snow ? ".nn." : ".kk.", "kkkk", ".aa.", ".aa.", ".aa.", ".aa.", ".aa."];
const lampPost = (() => { const g = grid(7, 30), [P, H, V] = pen(g); H(2, 4, 0, "k"); H(1, 5, 1, "k"); for (let y = 2; y <= 6; y++) { H(1, 5, y, "Y"); P(1, y, "k"); P(5, y, "k"); } H(1, 5, 7, "k"); V(3, 8, 29, "z"); H(2, 4, 29, "z"); return out(g); })();

// ---- houses
const roofOn = (g, w, rows, col, snow) => {
  const [, H] = pen(g);
  for (let y = 0; y < rows; y++) { const i = Math.max(0, (rows - 1 - y) * 2 - 2); H(i, w - 1 - i, y, snow && (y < 2 || y === rows - 1) ? "n" : y % 3 === 2 ? "a" : col); if (snow) { H(i, i + 2, y, "n"); H(w - 3 - i, w - 1 - i, y, "n"); } }
};
const wallOn = (g, x0, x1, y0, y1, c, joint) => { const [P, H] = pen(g); for (let y = y0; y <= y1; y++) { H(x0, x1, y, c); if (joint && y % 4 === 0) for (let x = x0 + (y % 8 ? 2 : 6); x < x1; x += 8) H(x, x + 1, y, joint); } };
const doorOn = (g, x, y, w, open) => {
  const [P, H, V] = pen(g), x1 = x + w - 1;
  H(x - 1, x1 + 1, y - 1, "J"); V(x - 1, y, g.length - 1, "J"); V(x1 + 1, y, g.length - 1, "J");
  for (let r = y; r < g.length; r++) H(x, x1, r, open ? "Y" : "e");
  if (open) { V(x, y, g.length - 1, "e"); V(x + 1, y, g.length - 1, "e"); }
  else { for (const c of [x + 4, x + w - 5]) V(c, y + 2, g.length - 3, "z"); P(x1 - 2, y + 15, "Y"); }
};
const windowOn = (g, x0, x1, y0, y1, fill) => {
  const [P, H, V] = pen(g);
  for (let y = y0; y <= y1; y++) H(x0, x1, y, fill);
  H(x0 - 1, x1 + 1, y0 - 1, "J"); H(x0 - 1, x1 + 1, y1 + 1, "J"); V(x0 - 1, y0, y1, "J"); V(x1 + 1, y0, y1, "J");
};
const flat = (g) => g.map((r) => r.join(""));
// The school: the door at the left, one wide window with two children's heads. heads: 0 watching, 1 2 waving.
const SCHOOL_W = 56;
const schoolFrame = (open, heads, snow) => {
  const g = grid(SCHOOL_W, 42), [P, H, V] = pen(g);
  roofOn(g, SCHOOL_W, 9, "z", snow);
  wallOn(g, 2, SCHOOL_W - 3, 9, 41, "R", "J");
  doorOn(g, 5, 13, 14, open);
  windowOn(g, 24, 49, 16, 30, "v");
  V(36, 16, 30, "J");
  [[28, "Y", "U"], [40, "a", "E"]].forEach(([x, hair, coat], i) => {
    H(x, x + 4, 21, hair); H(x, x + 4, 22, hair); for (let y = 23; y <= 26; y++) H(x, x + 4, y, "s"); P(x + 1, 24, "k"); P(x + 3, 24, "k");
    for (let y = 27; y <= 30; y++) H(x - 1, x + 5, y, coat);
    if (heads) { const hx = (heads + i) % 2 ? x + 6 : x + 7; line(g, x + 4, 28, hx, 24, coat); H(hx, hx + 1, 22, "s"); H(hx, hx + 1, 23, "s"); }
  });
  if (snow) H(23, 50, 31, "n");
  return flat(g);
};
// The shop: the window with four boots at the left, the door at the right, room to stand between. f: empty (the red boot gone), open.
const SHOP_W = 82, SHOP_DOOR = 70;
const BOOTS = [["a", 3], ["U", 12], ["e", 21], ["r", 29]];
const shopFrame = (empty, open, snow) => {
  const g = grid(SHOP_W, 38), [P, H, V] = pen(g);
  wallOn(g, 0, SHOP_W - 1, 4, 37, "M", "N");
  H(0, SHOP_W - 1, 2, snow ? "n" : "z"); H(0, SHOP_W - 1, 3, "z");
  for (let x = 1; x < 37; x++) for (let y = 6; y <= 10; y++) P(x, y, x % 6 < 3 ? "e" : "n");
  if (snow) H(1, 36, 5, "n");
  windowOn(g, 2, 36, 14, 27, "O");
  H(1, 37, 28, snow ? "n" : "J"); H(1, 37, 29, "J");
  BOOTS.forEach(([c, x], i) => { if (!(empty && i === 3)) BOOT(c).forEach((row, r) => [...row].forEach((ch, k) => { if (ch !== ".") P(x + k, 20 + r, ch); })); });
  doorOn(g, SHOP_DOOR - 7, 9, 14, open);
  return flat(g);
};
// The house: a door and a lit window, the step before them.
const HOUSE_W = 68, HOUSE_DOOR = 24;
const houseFrame = (open, snow) => {
  const g = grid(HOUSE_W, 42), [P, H, V] = pen(g);
  roofOn(g, 54, 10, "R", snow);
  wallOn(g, 2, 51, 10, 41, "J", "Q");
  doorOn(g, HOUSE_DOOR - 8, 13, 16, open);
  windowOn(g, 37, 47, 16, 26, "Y");
  V(42, 16, 26, "a"); H(37, 47, 21, "a");
  if (snow) H(36, 48, 27, "n");
  H(0, HOUSE_W - 1, 41, snow ? "n" : "G");
  return flat(g);
};
// The stable: a dark roof on two posts, a plank wall, hay, a steady lamp. bucket: in the heat.
const STABLE_W = 62, STABLE_HORSE = 27;
const stableFrame = (bucket, snow) => {
  const g = grid(STABLE_W, 46), [P, H, V] = pen(g);
  roofOn(g, STABLE_W, 10, "z", snow);
  for (let y = 10; y <= 45; y++) H(3, STABLE_W - 4, y, "M");
  for (let x = 8; x < STABLE_W - 4; x += 7) V(x, 10, 45, "N");
  V(1, 9, 45, "a"); V(2, 9, 45, "a"); V(STABLE_W - 2, 9, 45, "a"); V(STABLE_W - 3, 9, 45, "a");
  V(52, 10, 14, "k"); H(50, 54, 15, "k"); for (let y = 16; y <= 20; y++) { H(50, 54, y, "Y"); P(50, y, "k"); P(54, y, "k"); } H(50, 54, 21, "k");
  if (bucket) { for (let y = 39; y <= 45; y++) H(41 + (y > 42 ? 1 : 0), 50 - (y > 42 ? 1 : 0), y, y === 39 ? "v" : y === 42 ? "z" : "S"); }
  else { H(43, 52, 45, "T"); H(42, 54, 44, "Y"); H(44, 51, 43, "T"); H(46, 49, 42, "Y"); P(41, 45, "Y"); P(55, 44, "T"); }
  return flat(g);
};

// Snow heaped on his mitre and lying on both shoulders, edged so that it shows
// on white: written into a snow overlay; hx, hy: where headOn drew his head.
const snowHeap = (frame, hx, hy) => {
  const g = frame.map((r) => [...r]);
  const heap = (x, y, rows) => rows.forEach((row, r) => [...row].forEach((ch, k) => { if (ch !== ".") px(g, x + k + 1, y + r + 1, ch); }));
  heap(hx, hy - 7, ["..xx..", ".xnnx.", "xnnnnx", "xxxxxx", "x....x"]);
  heap(hx - 4, hy + 4, [".xxxx.", "xnnnnx", "xxxxxx"]);
  heap(hx + 6, hy + 5, ["xxx.", "nnnx", "xxx."]);
  return g.map((r) => r.join(""));
};
const art = (frames, o) => ({ frames, pal: SP_PAL, ...o });
const bg = (frames) => art(frames, { ring: false });
const snowOver = (frames, o) => bg(snowTop(frames, o));
const ART = {
  ...Object.fromEntries(Object.entries({ ...VILLAGERS, ...PITER, ...HORSE, ...RIDERS }).map(([n, f]) => [n, art(f)])),
  ...Object.fromEntries(Object.entries(VILLAGERS).map(([n, f]) => [`${n}Snow`, snowOver(f, { rel: true, maxRow: 8 })])),
  ...Object.fromEntries(Object.entries(PITER).map(([n, f]) => [`${n}Snow`, bg(snowTop(f, { maxRow: 20, skip: "qs" }).map((o) => snowHeap(o, 8, PH - 23)))])),
  ...Object.fromEntries(Object.entries(HORSE).map(([n, f]) => [`${n}Snow`, snowOver(f, { maxRow: 40, skip: "qksA" })])),
  ...Object.fromEntries(Object.entries(RIDERS).map(([n, f]) => [`${n}Snow`, bg(snowTop(f, { maxRow: 40, skip: "qksA" }).map((o) => snowHeap(o, 20, 16)))])),
  boot: art([BOOT("r")]), sack: art([SACK]), nuts: art([NUTS]), duck: art(DUCK), puff: bg([PUFF]), noteDark: bg([NOTE]), noteLight: bg([NOTE.map((r) => r.replace(/k/g, "n"))]),
  ...Object.fromEntries(BALLOONS.map((c, i) => [`balloon${i}`, art([balloonFrame(c, false), balloonFrame(c, true)])])),
  boat: art([boatFrame(BOAT_LONG, false), boatFrame(BOAT_LONG, true)]), boatShort: art([boatFrame(BOAT_SHORT, false), boatFrame(BOAT_SHORT, true)]),
  stone: bg([stoneFrame(false), stoneFrame(true)]), water: bg(WATER), post: art([postFrame(false), postFrame(true)]), lamppost: art([lampPost]),
  school: bg([0, 1].flatMap((s) => [0, 1].flatMap((open) => [0, 1, 2].map((h) => schoolFrame(open, h, s))))),
  shop: bg([0, 1].flatMap((s) => [0, 1].flatMap((empty) => [0, 1].map((open) => shopFrame(empty, open, s))))),
  house: bg([0, 1].flatMap((s) => [0, 1].map((open) => houseFrame(open, s)))),
  stable: bg([0, 1].flatMap((s) => [0, 1].map((b) => stableFrame(b, s)))),
};
const sprites = lazyArt(ART);
const schoolAt = (snow, open, heads) => snow * 6 + open * 3 + heads;
const shopAt = (snow, empty, open) => snow * 4 + empty * 2 + open;

// ---- the story's choices (pure; the unit tests check it)
const TABLE = {
  lead0: { small: ["stable"], dawn: ["stable"], morning: ["school"], afternoon: ["ride", "window"], dusk: ["window"], night: ["window"] },
  lead1: { small: ["stable"], dawn: ["stable"], morning: ["ride"], afternoon: ["window", "ride"], dusk: ["window"], night: ["window"] },
  day: { small: ["stable"], dawn: ["quay"], morning: ["ride"], afternoon: ["balloons", "ride"], dusk: ["farewell"], night: ["shoe", "door"] },
};
const ONCE = ["balloons", "shoe"];
const cellOf = (ctx) => (smallHours(ctx) ? "small" : ctx.phase || "afternoon");
const sceneOf = (ctx) => TABLE[ctx.part === "lead" ? `lead${ctx.dayIndex ? 1 : 0}` : "day"][cellOf(ctx)] || ["ride"];
// The next scene from what the date has seen: → { scene, mark: [key, value] }.
function nextScene(ctx, st = {}) {
  const list = sceneOf(ctx);
  if (list.length < 2) return { scene: list[0], mark: null };
  if (ONCE.includes(list[0])) return st[list[0]] ? { scene: list[1], mark: null } : { scene: list[0], mark: [list[0], true] };
  const key = `turn-${cellOf(ctx)}`, n = st[key] || 0;
  return { scene: list[n % list.length], mark: [key, n + 1] };
}
function lookOf(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm", windy = windOf(ctx) >= 2 && f !== "rain";
  const snow = f === "snow", fog = f === "fog", storm = f === "storm";
  return {
    scenes: sceneOf(ctx), wet, snow, fog, storm, windy,
    hot: !wet && !snow && (Number.isFinite(ctx.temperature) ? ctx.temperature >= 25 : ctx.band === "hot"),
    freezing: ctx.band === "freezing",
    cloak: wet ? "wet" : windy ? "wind" : "dry", mane: windy || storm ? "wind" : "calm",
    hurry: storm || f === "exceptional" ? 1.5 : 1,
    drift: storm ? 170 : windy ? 90 : 8,
    lamps: lampsLit(ctx),
  };
}
// How a card w px wide is used (pure): the ride "horse", "foot" (narrow) or "none"; the quay "long", "short" or "none".
const stageOn = (w) => ({ ride: w >= 200 ? "horse" : w >= 110 ? "foot" : "none", front: w >= 200, quay: w >= 260 ? "long" : w >= 200 ? "short" : "none" });
// A crossing's speed, tied to its length: never over about a quarter of a minute.
const paceFor = (dist, hurry = 1) => Math.max(46, dist / 13) * hurry;

// ---- the stage
const TALL = 104; // the rider's height over a card
function cardFor(run, minW) {
  const st = run.sintPiter || (run.sintPiter = {});
  const all = DECOR.forPass(run.owner);
  const kept = all.find((c) => c.el === st.el);
  if (kept && kept.width >= minW) return kept;
  const fit = all.filter((c) => c.width >= minW && c.top < innerHeight * 0.9 && c.room >= 70);
  const roomy = fit.filter((c) => c.room >= TALL);
  const list = blankFirst(byTop(roomy.length ? roomy : fit), { w: Math.min(minW, 200), up: TALL - 8 });
  if (!list.length) return null;
  st.el = list[0].el;
  return list[0];
}
const DECOR_H = 96;
function retireSet(run, keep) {
  const st = run.sintPiter;
  if (st && st.d && st.d.id !== keep) { if (!st.d.dead) DECOR.retire(st.d); st.d = null; }
}
// The scene's set on the card, made once a window and set back to its first state.
function setOn(X, id, data, draw) {
  const { run, card } = X, st = run.sintPiter;
  retireSet(run, id);
  if (st.d && !st.d.dead) {
    // back to the scene's first state, by a cross-fade: nothing pops
    Object.assign(st.d.data, data);
    fadeFrame(run, st.d, (st.rev = (st.rev || 0) + 1), 600, "rev");
    return st.d;
  }
  const el = card.el;
  st.d = run.decorate({ id, zone: "top", h: DECOR_H, inset: 0, sink: 0, data, pick: (cs) => cs.filter((c) => c.el === el), draw, grow: (box) => fadeIn(box, 500), leave: fadeOut });
  return st.d;
}
const fog = (P, size) => (P.fog ? size * 2 : size);
// A house front standing with its left at data.left in the box, its foot on the card.
const frontDraw = (name, glows) => (box) => {
  const sp = sprites()[name], d = box.data, P = d.P;
  let html = frameHtml(sp, d.f, d.left - 2, box.h - sp.h + 2, { attrs: `data-front="${name}" data-f="${d.f}"` });
  for (const [x, y, size] of glows) if (P.lamps || P.fog) html += steadyGlowHtml(fog(P, size), d.left + x * 2, box.h - y * 2, { opacity: P.fog ? 0.75 : 0.55, attrs: 'data-lamp' });
  if (d.boot) { const b = sprites().boot; html += imgHtml(b, d.left + 108 - b.w / 2, box.h - b.h + 2, { attrs: 'data-boot' }); }
  if (d.nuts) { const b = sprites().nuts; html += imgHtml(b, d.left + 124 - b.w / 2, box.h - b.h + 2, { attrs: 'data-nuts' }); }
  if (d.sack) { const b = sprites().sack; html += imgHtml(b, d.left + 88 - b.w / 2, box.h - b.h + 2, { attrs: 'data-sack' }); }
  box.el.innerHTML = html;
};
function quayDraw(box) {
  const S = sprites(), d = box.data, P = d.P, edge = d.edge, s = P.snow ? 1 : 0, H = box.h;
  let html = "";
  for (let x = edge, i = 0; x < box.w - 2; x += 16, i++) html += `<div style="position:absolute;left:${x}px;top:${H - 10}px;width:${Math.min(16, box.w - 2 - x)}px;height:10px;overflow:hidden">${frameHtml(S.water, (i + d.wave) % 2, -0, 0, { attrs: "data-water" })}</div>`;
  for (let x = 2; x < edge; x += 16) html += `<div style="position:absolute;left:${x}px;top:${H - 16}px;width:${Math.min(16, edge - x)}px;height:16px;overflow:hidden">${frameHtml(S.stone, s, 0, 0, { attrs: "data-stone" })}</div>`;
  const post = S.post, lamp = S.lamppost;
  for (const x of [edge - post.w - 2, Math.round(edge * 0.55)]) html += frameHtml(post, s, x, H - 16 - post.h + 2, { attrs: "data-post" });
  html += imgHtml(lamp, 2, H - 16 - lamp.h + 2, { attrs: "data-lamppost" });
  if (P.lamps || P.fog) html += steadyGlowHtml(fog(P, 24), 2 + lamp.w / 2, H - 16 - lamp.h + 12, { opacity: 0.6 });
  box.el.innerHTML = html;
}
const stableDraw = (box) => {
  const sp = sprites().stable, d = box.data;
  box.el.innerHTML = frameHtml(sp, d.f, d.left - 2, box.h - sp.h + 2, { attrs: `data-front="stable" data-f="${d.f}"` })
    + steadyGlowHtml(fog(d.P, 44), d.left + 105, box.h - 54, { opacity: 0.7, attrs: "data-lamp" });
};

// ---- figures
const personSheet = (P, name) => {
  const kid = PEOPLE[name].kind !== "adult";
  return P.wet ? `${name}Hood` : P.hot && kid ? `${name}Jumper` : name;
};
// Where a breath comes out: [px in front of the middle, px from the top].
const MOUTH = { adult: [13, 32], kid: [13, 46], small: [13, 50], piter: [15, 32], rider: [15, 42] };
// Before the horse's nostrils, by the frame it shows: its head up, half down, in the hay, at the bucket.
const NOSTRILS = { up: [44, 56], mid: [52, 72], down: [52, 92], drink: [52, 80] };
const nostrilsOf = (el) => {
  const img = el.querySelector("img.st"), f = img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / el.offsetWidth) : 0;
  return NOSTRILS[f === 7 ? "mid" : f === 8 || f === 9 ? "down" : f >= 15 ? "drink" : "up"];
};
// Puffs ride on the figure, so they stay at its mouth as it walks or turns;
// those left where a lowered head was are taken away at once.
function breathe(X, el, at) {
  let next = 0, last = "";
  follow(X.run, el, (pos, a) => {
    const [dx, dy] = at(a), now = performance.now();
    if (last !== `${dx},${dy}`) { a.fl.querySelectorAll("[data-sf-breath]").forEach((n) => n.remove()); last = `${dx},${dy}`; next = 0; }
    if (now < next || !shown(a)) return;
    next = now + 900 + Math.random() * 500;
    const sp = X.S.puff, p = frameEl(sp, 0, pos.w / 2 + dx - sp.w / 2, dy - sp.h / 2, { attrs: "data-sf-breath" });
    a.fl.appendChild(p);
    X.run.fx(p, [{ transform: "translate(0px,0px)", opacity: 1 }, { transform: "translate(3px,-1px)", opacity: 1, offset: 0.65 }, { transform: "translate(6px,-3px)", opacity: 0 }], { duration: 1100, fill: "forwards" })
      .finished.then(() => p.remove(), () => p.remove());
  }, 100);
}
function dressed(X, sheet, actorName, mouth) {
  const { C, S, P, run, look } = X;
  const a = C.actor(S[sheet], actorName, { dress: (el) => {
    el.dataset.sheet = sheet;
    LOOKS.dress(run, el, look, { umbrella: null, sweat: false, mouth: null });
    if (P.snow) run.wear(el, S[`${sheet}Snow`], null, null, "snowcap");
  } });
  if (P.freezing && mouth) breathe(X, a.el, () => mouth);
  return a;
}
const villagerOf = (X, name, actorName) => {
  const a = dressed(X, personSheet(X.P, name), actorName, MOUTH[PEOPLE[name].kind]);
  a.el.dataset.who = name;
  return a;
};
const PITER_ACTOR = { name: "sint-piter" };
const piterOf = (X) => dressed(X, `sp_${X.P.cloak}`, PITER_ACTOR.name, MOUTH.piter);
const riderOf = (X) => {
  const a = dressed(X, `rider_${X.P.mane}_${X.P.cloak === "wind" && X.P.mane !== "wind" ? "dry" : X.P.cloak}`, "rider", MOUTH.rider);
  if (X.P.freezing) breathe(X, a.el, () => NOSTRILS.up);
  return a;
};
const horseOf = (X) => {
  const a = dressed(X, `horse_${X.P.mane}`, "horse", null);
  if (X.P.freezing) breathe(X, a.el, nostrilsOf);
  return a;
};
// A thing (boot, sack, nuts, balloon): its own picture, placed by its bottom centre.
const thing = (X, sprite, name) => { const a = X.C.actor(X.S[sprite], name); a.el.style.opacity = "0"; return a; };
const to = (X, a, o, ms) => X.C.move(a.el, [{ opacity: +(a.el.style.opacity || 1) }, { opacity: o }], ms);
const show = (X, a, ms = 400) => to(X, a, 1, ms);
const hide = (X, a, ms = 400) => to(X, a, 0, ms);
const later = (X, ms, fn) => X.run.later(Math.max(0, ms), () => { if (!X.C.halted && !X.run.dead) fn(); });
const fadeLater = (X, a, ms, from, o, dur) => later(X, ms, () => X.run.fx(a.el, [{ opacity: from }, { opacity: o }], { duration: dur, fill: "forwards" }));
// Walk a to x, the walk cycle `from` (frames from … from + 3), standing on `end` after.
async function go(X, a, x, end, from = 0, speed = a.speed) {
  const d = Math.sign(x - a.x) || a.d, x0 = a.x, ms = (Math.abs(x - x0) / speed) * 1000;
  if (ms < 30) { X.C.pose(a, end, d); return !X.C.halted; }
  X.C.cycle(a, from, 4, a.cycle, d);
  a.x = x;
  const ok = await X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x, a.y)], ms);
  if (ok) X.C.pose(a, end, d);
  return ok;
}
const slide = (X, a, x, y, ms, ease = "ease-in-out") => {
  const from = X.C.at(a, a.x, a.y);
  a.x = x; a.y = y;
  return X.C.move(a.el, [from, X.C.at(a, x, y)], ms, ease);
};
// The viewport point of column, row of a person standing as a; and a thing put there.
const handAt = (a, kind, arm, row) => {
  const [c, r] = handOf(kind, arm, row);
  return { x: a.x + a.d * (c + 0.5 - PW / 2) * 2, y: a.y - (PH - r - 1) * 2 };
};
const hop = (X, a, px = 6, n = 2) => {
  a.el.dataset.sfReach = String(Math.max(px, +a.el.dataset.sfReach || 0));
  X.run.fx(a.el.sq, [{ transform: "translateY(0px)" }, { transform: `translateY(${-px}px)` }, { transform: "translateY(0px)" }], { duration: 360, iterations: n });
};
const notes = (X, a, n = 2) => {
  for (let i = 0; i < n; i++) rise(X.run, X.run.stage, X.ctx.dark ? X.S.noteLight : X.S.noteDark, a.x + 6, a.y - 48 - (PEOPLE[a.el.dataset.who] && PEOPLE[a.el.dataset.who].kind === "adult" ? 14 : 0), { delay: i * 700, clear: true, dx: i % 2 ? 10 : -10 });
};
// Wave for ms: the two waving frames in turn.
const wave = (X, list, ms, f = PF.wave, f2 = PF.wave2) => X.C.hold(list.map((a) => [a, [f, f2], a.d]), ms, 380);

// ---- the walks
// A group goes by, everybody at the same pace: each [actor, offset from the lead, walk, stand]. It fades in
// past `left` and out past `right` (viewport px), stops with the lead at `stop` for `beat`, and goes on.
async function parade(X, list, y, left, right, stop, beat) {
  const back = Math.max(...list.map((m) => -m.dx)), ahead = Math.max(...list.map((m) => m.dx));
  const x0 = left - ahead - 10, x1 = right + back + 10, speed = paceFor(x1 - x0, X.P.hurry);
  const leg = async (from, to2, fadeInAt, fadeOutAt) => Promise.all(list.map(async (m) => {
    const a = m.a, start = a.x, end = to2 + m.dx;
    if (fadeInAt) fadeLater(X, a, ((left + 8 - start) / speed) * 1000, 0, 1, 350);
    if (fadeOutAt) fadeLater(X, a, ((right - 8 - start) / speed) * 1000 - 350, 1, 0, 350);
    return go(X, a, end, m.stand, m.walk, speed);
  }));
  list.forEach((m) => { X.C.place(m.a, x0 + m.dx, y, 1); m.a.el.style.opacity = "0"; });
  if ((await leg(x0, stop, true, false)).some((ok) => !ok)) throw STOP;
  await $(beat());
  if ((await leg(stop, x1, false, true)).some((ok) => !ok)) throw STOP;
  return true;
}
const KIDS = ["kid0", "kid1", "kid2"];
// The ride along a card (or the bottom of the screen, on foot): → true.
async function ride(X) {
  retireSet(X.run);
  const { C, card, P } = X, w = card ? card.width : innerWidth, kind = card ? stageOn(w).ride : "none";
  const left = card ? card.l : 0, right = card ? card.r : innerWidth, y = X.y;
  const kids = KIDS.map((n) => villagerOf(X, n, "child"));
  let list, lead, beat;
  if (kind === "horse") {
    lead = riderOf(X);
    const tail = P.mane === "wind" ? 18 : 0;
    list = [{ a: lead, dx: 0, walk: 0, stand: 6 }, { a: kids[0], dx: 60, walk: 0, stand: PF.stand }, { a: kids[1], dx: -56 - tail, walk: 0, stand: PF.stand }, { a: kids[2], dx: -82 - tail, walk: 0, stand: PF.stand }];
    beat = async () => {
      C.pose(lead, 7, 1);
      await $(C.wait(500));
      kids.forEach((k, i) => { if (i === 0) C.pose(k, PF.stand, -1); notes(X, k); });
      await $(wave(X, kids, 3200));
      kids.forEach((k) => C.pose(k, PF.stand, 1));
      C.pose(lead, 6, 1);
      return C.wait(400);
    };
  } else {
    lead = piterOf(X);
    kids[2].el.remove();
    list = [{ a: lead, dx: 0, walk: SPF.back, stand: SPF.backStand }, { a: kids[0], dx: -25, walk: PF.fwd, stand: PF.fwdStand }, { a: kids[1], dx: -52, walk: 0, stand: PF.stand }];
    beat = async () => {
      C.pose(lead, SPF.raise, 1);
      await $(C.wait(500));
      notes(X, kids[1]);
      await $(wave(X, [kids[1]], 2600));
      C.pose(kids[1], PF.stand, 1);
      return C.wait(300);
    };
  }
  return parade(X, list, y, left, right, Math.round(left + w / 2), beat);
}
// Everybody walks off past `edge` to the left, fading out there.
const walkOff = (X, list, edge) => Promise.all(list.map((a) => {
  const v = paceFor(a.x - edge + 20, X.P.hurry) * 1.2;
  fadeLater(X, a, ((a.x - edge - 10) / v) * 1000 - 200, 1, 0, 450);
  return go(X, a, edge - 16, PF.stand, 0, v);
}));
// Dusk with no card for a boat: he walks by, turns once, raises the staff; the children stand and wave after him.
async function walkBy(X) {
  retireSet(X.run);
  const { C, card } = X, left = card ? card.l : 0, right = card ? card.r : innerWidth, y = X.y, w = right - left;
  const sp = piterOf(X), kids = KIDS.map((n) => villagerOf(X, n, "child"));
  const speed = paceFor(w + 160, X.P.hurry), mid = left + w * 0.34;
  [sp, ...kids].forEach((a, i) => { C.place(a, left - 16 - i * 28, y, 1); a.el.style.opacity = "0"; });
  const spots = [mid + 84, mid, mid - 28, mid - 56];
  const came = await Promise.all([sp, ...kids].map((a, i) => { fadeLater(X, a, ((left + 8 - a.x) / speed) * 1000, 0, 1, 350); return go(X, a, spots[i], i ? PF.stand : SPF.stand, 0, speed); }));
  if (came.some((ok) => !ok)) throw STOP;
  C.pose(sp, SPF.raise, -1);
  await $(wave(X, kids, 1800));
  const off = right + 20;
  fadeLater(X, sp, ((off - sp.x - 40) / speed) * 1000, 1, 0, 500);
  const gone = go(X, sp, off, SPF.stand, 0, speed);
  await $(wave(X, kids, Math.max(3000, ((off - mid) / speed) * 1000)));
  await $(gone);
  await $(walkOff(X, kids, left));
  return true;
}
// The school: he rides in, goes in hand in hand with a child, comes out and leads the horse off.
async function school(X) {
  const { C, P, card, run } = X, y = X.y, s = P.snow ? 1 : 0;
  const left = card.width - SCHOOL_W * 2 - 4, x = card.l + left, door = x + 24;
  const d = setOn(X, "sp-school", { f: schoolAt(s, 0, 0), left, P }, frontDraw("school", [[36.5, 18, 30]]));
  const horseX = x - Math.min(78, Math.max(40, left - 40)), stand = horseX + 60;
  const rider = riderOf(X), from = card.l - 10, speed = paceFor(horseX - from, P.hurry) * 1.2;
  C.place(rider, from, y, 1);
  rider.el.style.opacity = "0";
  fadeLater(X, rider, 200, 0, 1, 500);
  await $(C.wait(400));
  await $(go(X, rider, horseX, 6, 0, speed));
  await $(C.wait(800));
  // off the horse: it stays solid under him as the rider fades
  const horse = horseOf(X), sp = piterOf(X), kid = villagerOf(X, "kid0", "child");
  C.place(horse, horseX, y, 1);
  C.pose(horse, HOF.stand, 1);
  rider.el.parentNode.insertBefore(horse.el, rider.el);
  C.place(sp, stand, y, -1);
  C.pose(sp, SPF.stand, -1);
  sp.el.style.opacity = "0";
  kid.el.style.opacity = "0";
  show(X, sp, 600);
  await $(hide(X, rider, 700));
  rider.el.remove();
  await $(C.wait(900));
  // the door opens, a child comes out and takes his free hand
  setDecor(d, "f", schoolAt(s, 1, 0));
  C.place(kid, door, y, -1);
  await $(show(X, kid, 400));
  await $(go(X, kid, stand + 25, PF.fwdStand, 0, 36));
  C.pose(sp, SPF.backStand, -1);
  await $(C.wait(1400));
  C.pose(sp, SPF.leadStand, 1);
  C.pose(kid, PF.backStand, 1);
  await $(C.wait(300));
  const goIn = (a, walk, end, ms) => { fadeLater(X, a, ms - 450, 1, 0, 450); return go(X, a, a === kid ? door + 6 : door, end, walk, Math.abs(door - a.x + (a === kid ? 6 : 0)) / (ms / 1000)); };
  await $(Promise.all([goIn(kid, PF.back, PF.backStand, 1500), goIn(sp, SPF.lead, SPF.leadStand, 2000)]));
  setDecor(d, "f", schoolAt(s, 0, 0));
  // behind the window the children wave
  await $(C.wait(600));
  for (let i = 0; i < 9; i++) { setDecor(d, "f", schoolAt(s, 0, 1 + (i % 2))); await $(C.wait(360)); }
  setDecor(d, "f", schoolAt(s, 1, 0));
  C.place(sp, door, y, -1);
  C.pose(sp, SPF.stand, -1);
  await $(show(X, sp, 400));
  await $(go(X, sp, stand, SPF.stand, 0, 40));
  setDecor(d, "f", schoolAt(s, 0, 0));
  await $(wave(X, [sp], 1400, SPF.wave, SPF.wave2));
  // to the horse's head, and off with the reins in his hand
  C.pose(sp, SPF.stand, -1);
  await $(go(X, sp, horseX - 64, SPF.backStand, 0, 80));
  C.pose(horse, HOF.ledStand, -1);
  await $(C.wait(500));
  const end = card.l - 20, dist = horseX - end, v = paceFor(dist + 60, P.hurry);
  fadeLater(X, sp, ((sp.x - card.l - 8) / v) * 1000 - 400, 1, 0, 500);
  fadeLater(X, horse, ((horseX - card.l - 16) / v) * 1000 - 400, 1, 0, 600);
  await $(Promise.all([go(X, sp, sp.x - dist, SPF.backStand, SPF.back, v), go(X, horse, end, HOF.ledStand, HOF.led, v)]));
  return true;
}
// The shop window: the small child finds its boot, and the parent fetches it.
async function shop(X) {
  const { C, P, card, run } = X, y = X.y, s = P.snow ? 1 : 0, x = card.l + 2;
  const d = setOn(X, "sp-window", { f: shopAt(s, 0, 0), left: 2, P }, frontDraw("shop", [[19, 17, 46]]));
  const childX = x + 90, parentX = childX + 20, door = x + SHOP_DOOR * 2;
  const child = villagerOf(X, "small", "small-child"), parent = villagerOf(X, "parent", "parent");
  const start = Math.min(card.r - 24, childX + 90);
  C.place(child, start, y, -1); C.place(parent, start + 20, y, -1);
  child.el.style.opacity = parent.el.style.opacity = "0";
  await $(C.wait(700));
  show(X, child, 600); show(X, parent, 600);
  // hand in hand: facing left, the parent's hand is held back, the child's forward
  await $(Promise.all([go(X, child, childX, PF.fwdStand, PF.fwd, 34), go(X, parent, parentX, PF.backStand, PF.back, 34)]));
  await $(C.wait(1500));
  C.pose(child, PF.point, -1);
  C.pose(parent, PF.stand, -1);
  await $(C.wait(700));
  hop(X, child, 6, 4);
  await $(C.wait(2000));
  C.pose(child, PF.stand, -1);
  // in at the door
  await $(go(X, parent, door, PF.stand, 0, 40));
  fadeFrame(run, d, shopAt(s, 0, 1), 300);
  await $(C.wait(400));
  await $(hide(X, parent, 500));
  await $(C.wait(500));
  await $(fadeFrame(run, d, shopAt(s, 1, 1), 700));
  await $(C.wait(700));
  const boot = thing(X, "boot", "boot");
  const hold = (a, kind, arm, row) => { const h = handAt(a, kind, arm, row); return { x: h.x + a.d * 2, y: h.y + 6 }; };
  C.pose(parent, PF.both, -1);
  let h = hold(parent, "adult", "both");
  C.place(boot, h.x, h.y, 1);
  show(X, boot, 400);
  await $(show(X, parent, 400));
  const px = childX + 24, dx = px - parent.x, ms = (Math.abs(dx) / 34) * 1000;
  await $(Promise.all([go(X, parent, px, PF.both, PF.carry, 34), slide(X, boot, boot.x + dx, boot.y, ms, "linear")]));
  fadeFrame(run, d, shopAt(s, 1, 0), 300);
  C.pose(child, PF.both, 1);
  await $(C.wait(500));
  await $(slide(X, boot, child.x + 11, child.y - 2, 800));
  const held = villagerOf(X, "smallBoot", "small-child");
  C.place(held, child.x, y, 1);
  C.pose(held, 0, 1);
  child.el.remove(); boot.el.remove();
  C.pose(parent, PF.stand, -1);
  await $(C.wait(600));
  // turned from the parent, up past its head on the far side and over it
  C.pose(held, 0, -1);
  for (const f of [1, 2]) { await $(C.wait(260)); C.pose(held, f, -1); }
  await $(C.wait(2800));
  for (const f of [1, 0]) { C.pose(held, f, -1); await $(C.wait(260)); }
  // off hand in hand, the boot under the other arm
  C.pose(held, 3, 1);
  C.pose(parent, PF.backStand, 1);
  await $(C.wait(500));
  const away = Math.min(card.r + 10, px + 110), dist = away - px, v = 34 * P.hurry, t = (dist / v) * 1000;
  [held, parent].forEach((a) => fadeLater(X, a, t - 700, 1, 0, 700));
  await $(Promise.all([go(X, held, held.x + dist, 3, 4, v), go(X, parent, parent.x + dist, PF.backStand, PF.back, v)]));
  fadeFrame(run, d, shopAt(s, 0, 0), 600);
  return true;
}
// The evening: the boot set out with spice nuts.
async function shoe(X) {
  const { C, P, card, run } = X, y = X.y, s = P.snow ? 1 : 0, left = 2, x = card.l + left;
  const data = { f: s * 2, left, P, boot: 0, nuts: 0, sack: 0 };
  const d = setOn(X, "sp-house", data, frontDraw("house", [[42, 20, 34]]));
  const door = x + HOUSE_DOOR * 2, bootX = x + 108, nutsX = x + 124, bootY = y + 2;
  const child = villagerOf(X, "small", "small-child"), boot = thing(X, "boot", "boot"), nuts = thing(X, "nuts", "nuts");
  child.el.style.opacity = "0";
  C.place(child, door, y, 1);
  const hold = (arm) => { const h = handAt(child, "small", arm); return { x: h.x, y: h.y + 6 }; };
  C.pose(child, PF.both, 1);
  await $(C.wait(900));
  setDecor(d, "f", s * 2 + 1);
  let h = hold("both");
  C.place(boot, h.x, h.y, 1);
  show(X, boot, 500);
  await $(show(X, child, 500));
  await $(C.wait(600));
  const stand = bootX - 14, t = ((stand - door) / 30) * 1000;
  await $(Promise.all([go(X, child, stand, PF.both, PF.carry, 30), slide(X, boot, boot.x + stand - door, boot.y, t, "linear")]));
  C.pose(child, PF.low, 1);
  await $(slide(X, boot, bootX, bootY, 700));
  if (d && !d.dead) { d.data.boot = 1; DECOR.redraw(d); }
  boot.el.remove();
  await $(C.wait(900));
  C.pose(child, PF.both, 1);
  h = hold("both");
  C.place(nuts, h.x, h.y - 4, 1);
  await $(show(X, nuts, 500));
  await $(C.wait(700));
  C.pose(child, PF.low, 1);
  await $(slide(X, nuts, nutsX, bootY, 800));
  if (d && !d.dead) { d.data.nuts = 1; DECOR.redraw(d); }
  nuts.el.remove();
  await $(C.wait(1500));
  C.pose(child, PF.stand, -1);
  await $(C.wait(500));
  await $(go(X, child, door, PF.stand, 0, 30));
  await $(hide(X, child, 500));
  setDecor(d, "f", s * 2);
  await $(C.wait(1500));
  return true;
}
// The door: the sack stands beside the boot.
async function door_(X) {
  const { C, P, card, run } = X, y = X.y, s = P.snow ? 1 : 0, left = 2, x = card.l + left;
  const data = { f: s * 2, left, P, boot: 1, nuts: 0, sack: 1 };
  const d = setOn(X, "sp-house", data, frontDraw("house", [[42, 20, 34]]));
  const door = x + HOUSE_DOOR * 2, sackX = x + 88, bootX = x + 108, ground = y + 2;
  const parent = villagerOf(X, "parent", "parent"), child = villagerOf(X, "small", "small-child");
  parent.el.style.opacity = child.el.style.opacity = "0";
  C.place(parent, door + 12, y, 1); C.place(child, door - 12, y, 1); // the parent on the sack's side
  C.pose(parent, PF.stand, 1); C.pose(child, PF.stand, 1);
  await $(C.wait(2000));
  setDecor(d, "f", s * 2 + 1);
  show(X, parent, 500);
  await $(show(X, child, 500));
  await $(C.wait(900));
  C.pose(child, PF.cheer, 1);
  hop(X, child, 6, 3);
  await $(C.wait(2400));
  C.pose(child, PF.stand, 1);
  // the parent bends, takes the sack in both hands, lifts it and carries it in
  await $(go(X, child, door - 42, PF.stand, 0, 36)); // the child stands aside, clear of the doorway
  await $(go(X, parent, sackX - 16, PF.stand, 0, 36));
  const lifter = villagerOf(X, "parentSack", "parent");
  C.place(lifter, parent.x, y, 1);
  C.pose(lifter, 0, 1);
  parent.el.remove();
  await $(C.wait(250));
  C.pose(lifter, 1, 1);
  await $(C.wait(300));
  C.pose(lifter, 2, 1);
  if (d && !d.dead) { d.data.sack = 0; DECOR.redraw(d); }
  await $(C.wait(700));
  for (const f of [3, 4, 5]) { C.pose(lifter, f, 1); await $(C.wait(280)); }
  await $(C.wait(700));
  C.pose(lifter, 6, 1);
  await $(C.wait(300));
  C.pose(lifter, 5, -1);
  await $(C.wait(300));
  const t = ((lifter.x - door - 2) / 24) * 1000;
  fadeLater(X, lifter, t - 300, 1, 0, 500);
  await $(go(X, lifter, door + 2, 5, 7, 24));
  // the child fetches the boot
  await $(go(X, child, bootX - 14, PF.stand, 0, 40));
  C.pose(child, PF.low, 1);
  const boot = thing(X, "boot", "boot");
  C.place(boot, bootX, ground, 1);
  boot.el.style.opacity = "1";
  if (d && !d.dead) { d.data.boot = 0; DECOR.redraw(d); }
  await $(C.wait(500));
  C.pose(child, PF.both, 1);
  let h = handAt(child, "small", "both");
  await $(slide(X, boot, h.x, h.y + 6, 600));
  await $(C.wait(500));
  C.pose(child, PF.both, -1);
  h = handAt(child, "small", "both");
  await $(slide(X, boot, h.x, h.y + 6, 200));
  const dc = child.x - door, t2 = (dc / 32) * 1000;
  fadeLater(X, child, t2 - 400, 1, 0, 500); fadeLater(X, boot, t2 - 400, 1, 0, 500);
  await $(Promise.all([go(X, child, door, PF.both, PF.carry, 32), slide(X, boot, boot.x - dc, boot.y, t2, "linear")]));
  await $(C.wait(300));
  setDecor(d, "f", s * 2);
  await $(C.wait(1500));
  return true;
}
// Balloons: three children in a row let them go one after another.
async function balloons(X) {
  const { C, P, card, run } = X, y = X.y, left = card ? card.l : 0, w = card ? card.width : innerWidth;
  retireSet(run);
  const mid = left + w / 2, kids = KIDS.map((n) => villagerOf(X, n, "child")), loons = [];
  kids.forEach((a, i) => {
    C.place(a, mid + (i - 1) * 40, y, 1);
    C.pose(a, PF.balloon, 1);
    a.el.style.opacity = "0";
    const b = thing(X, `balloon${i}`, "balloon"), h = handAt(a, "kid", "balloon");
    C.place(b, h.x, h.y + 4, 1);
    loons.push(b);
  });
  await $(C.wait(600));
  [...kids, ...loons].forEach((a) => show(X, a, 700));
  await $(C.wait(2600));
  const flights = [];
  for (let i = 0; i < 3; i++) {
    const a = kids[i], b = loons[i];
    C.pose(a, PF.cheer, 1);
    run.loop(b.el.querySelector("img"), b.w, 1100 + i * 170, 2);
    // as high as the screen lets it, fading as it goes
    const up = Math.max(30, Math.min(300, b.y - (Number.isFinite(KEEP.y) ? KEEP.y : 0) - b.h - 6)), drift = P.drift + (i - 1) * 8;
    const from = C.at(b, b.x, b.y), at = (k, op) => ({ ...C.at(b, b.x + drift * k * (P.storm ? 1 : k), b.y - up * (P.storm ? k * 0.6 : k)), opacity: op, offset: k });
    flights.push(C.move(b.el, [{ ...from, opacity: 1, offset: 0 }, at(0.35, 1), at(0.7, 0.75), at(1, 0)], P.storm ? 3600 : 6500, "ease-in"));
    await $(C.wait(1100));
  }
  await $(wave(X, kids, 3600));
  await Promise.all(flights);
  await $(walkOff(X, kids, left));
  return true;
}
// The farewell: the boat at the quay, he steps aboard, the village waves until it is gone.
async function farewell(X) {
  const { C, P, card, run, S } = X, w = card.width, size = stageOn(w).quay, long = size === "long";
  const edge = Math.round(w * (long ? 0.54 : 0.5)), y = card.top - 16, s = P.snow ? 1 : 0;
  setOn(X, "sp-quay", { edge, P, wave: 0, f: s }, quayDraw);
  const bs = long ? "boat" : "boatShort", boat = C.actor(S[bs], "boat");
  const bx = card.l + edge + S[bs].w / 2 - 2;
  C.place(boat, bx, card.top, 1);
  C.pose(boat, s, 1);
  boat.el.style.opacity = "0";
  const lx = boat.w - 9, ly = boat.h - 34;
  boat.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(P.fog ? 64 : 26, lx, ly, { opacity: P.fog ? 0.85 : 0.65, attrs: "data-boatlamp" }));
  show(X, boat, 700);
  const names = long ? ["kid0", "woman", "kid1", "man", "kid2"] : ["kid0", "woman", "kid1"];
  const folk = names.map((n) => villagerOf(X, n, n.startsWith("kid") ? "child" : "grownup"));
  const sp = piterOf(X);
  const spX = card.l + edge - 18, gap = Math.max(22, Math.min(30, (edge - 18 - 20 - 26) / Math.max(1, folk.length - 1)));
  const dx = (i) => (i ? -25 - i * gap : -25);
  const from = card.l - 4, speed = paceFor(spX - from + 40, P.hurry) * 1.1;
  const all = [sp, ...folk], at = [spX, ...folk.map((_, i) => spX + dx(i))], start = spX - from;
  all.forEach((a, i) => { C.place(a, at[i] - start, y, 1); a.el.style.opacity = "0"; });
  await $(C.wait(900));
  const came = await Promise.all(all.map((a, i) => {
    fadeLater(X, a, Math.max(0, ((card.l + 10 - a.x) / speed) * 1000), 0, 1, 350);
    return i === 0 ? go(X, a, at[i], SPF.backStand, SPF.back, speed) : i === 1 ? go(X, a, at[i], PF.fwdStand, PF.fwd, speed) : go(X, a, at[i], PF.stand, 0, speed);
  }));
  if (came.some((ok) => !ok)) throw STOP;
  await $(C.wait(900));
  // the child lets go; he steps over onto the deck and turns round
  C.pose(folk[0], PF.stand, 1);
  C.pose(sp, SPF.stand, 1);
  await $(C.wait(500));
  const deck = card.l + edge + (long ? 24 : 18);
  boat.el.parentNode.insertBefore(boat.el, sp.el);
  await $(C.jump(sp, deck, y, 12, 1, 900));
  C.pose(sp, SPF.stand, -1);
  if (P.storm) [boat, sp].forEach((a) => { a.el.dataset.sfReach = "3"; run.fx(a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0px)" }], { duration: 1300, iterations: Infinity }); });
  await $(C.wait(700));
  // he raises his free hand, all on the quay wave
  C.pose(sp, SPF.wave, -1);
  folk.forEach((a) => C.pose(a, PF.wave, 1));
  const wavers = [[sp, [SPF.wave, SPF.wave2], -1], ...folk.map((a) => [a, [PF.wave, PF.wave2], 1])];
  await $(C.hold(wavers, 3200, 420));
  // the boat slides away and grows paler; they wave until it is gone
  const far = Math.min(150, Math.max(70, card.r - boat.x + 30)), ms = P.fog ? 4200 : 8000;
  const leave = (a, x1) => {
    const kf = [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + (x1 - a.x) * 0.5, a.y), opacity: P.fog ? 0.25 : 0.65 }, { ...C.at(a, x1, a.y), opacity: 0 }];
    a.x = x1;
    return C.move(a.el, kf, ms, "ease-in");
  };
  const gone = Promise.all([leave(boat, boat.x + far), leave(sp, sp.x + far)]);
  await $(C.hold(wavers.slice(1), ms + 400, 420));
  await $(gone);
  sp.el.remove(); boat.el.remove();
  // the five turn and walk home
  folk.forEach((a) => C.pose(a, PF.stand, -1));
  await $(C.wait(500));
  const home = card.l - 20;
  const back = spX - card.l + 10, v = paceFor(back, P.hurry) * 1.2;
  await $(Promise.all(folk.map((a) => {
    fadeLater(X, a, ((a.x - card.l - 10) / v) * 1000 - 200, 1, 0, 450);
    return go(X, a, a.x - back - 4, PF.stand, 0, v);
  })));
  return true;
}
// The dawn of the 21st: the empty quay; a duck swims past.
async function quay(X) {
  const { C, P, card, run, S } = X, y = X.y;
  let x0, x1, duckY, d = null;
  if (card) {
    const edge = Math.round(card.width * 0.4);
    d = setOn(X, "sp-quay", { edge, P, wave: 0, f: P.snow ? 1 : 0 }, quayDraw);
    x0 = card.r - 10; x1 = card.l + edge + 14; duckY = card.top;
  } else { x0 = innerWidth + 10; x1 = -10; duckY = y; }
  const duck = C.actor(S.duck, "duck");
  C.place(duck, x0, duckY, -1);
  duck.el.style.opacity = "0";
  C.cycle(duck, 0, 2, 700, -1);
  let on = true;
  const water = async () => { for (let i = 1; on && d && !d.dead; i++) { if (!(await C.wait(700))) return; setDecor(d, "wave", i % 2); } };
  water();
  show(X, duck, 700);
  const ms = Math.min(9000, Math.max(6000, ((x0 - x1) / 24) * 1000));
  fadeLater(X, duck, ms - 800, 1, 0, 800);
  await $(slide(X, duck, x1, duckY, ms, "linear"));
  await $(C.wait(800));
  on = false;
  return true;
}
// The stable: the black horse lowers its head to the hay (or the bucket), chews, lifts it again.
async function stable(X) {
  const { C, P, card, run } = X, y = X.y;
  let x = Math.round(innerWidth * 0.3), d = null;
  if (card) {
    const left = card.width - STABLE_W * 2 - 6;
    d = setOn(X, "sp-stable", { f: (P.snow ? 2 : 0) + (P.hot ? 1 : 0), left, P }, stableDraw);
    x = card.l + left + STABLE_HORSE * 2;
  }
  const horse = horseOf(X);
  C.place(horse, x, y, 1);
  C.pose(horse, HOF.stand, 1);
  horse.el.style.opacity = "0";
  await $(show(X, horse, 500));
  await $(C.wait(1500));
  C.pose(horse, HOF.mid, 1);
  await $(C.wait(350));
  const low = P.hot ? [HOF.drink, HOF.drink + 1] : [HOF.down, HOF.chew];
  await $(C.hold([[horse, low, 1]], 4200, 420));
  C.pose(horse, HOF.mid, 1);
  await $(C.wait(350));
  C.pose(horse, HOF.stand, 1);
  await $(C.wait(2400));
  await $(hide(X, horse, 500));
  return true;
}

const SCENES = { stable, school, ride, window: shop, quay, balloons, farewell, shoe, door: door_ };
// The card each scene needs (px wide).
const NEEDS = { stable: 200, school: 200, window: 200, shoe: 200, door: 200, quay: 200, farewell: 200, ride: 200, balloons: 200 };

async function sintPiter(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "sintPiter"), P = lookOf(ctx), { scene, mark } = nextScene(ctx, D.st);
  const S = sprites();
  let card = cardFor(run, NEEDS[scene]);
  if (!card && scene === "ride") card = cardFor(run, 110);
  const fallback = !card;
  if (fallback) retireSet(run);
  const L = card ? cardLeg(card, 1, 14) : edgeLeg(-1, 40);
  const y = card ? card.top - (card.cap ? 2 : 0) : L.y;
  if (mark) diaryMark(D, mark[0], mark[1]);
  return castPass(run, { legs: card ? [L] : null, speed: 60, cycle: 560, stand: PF.stand }, async (C) => {
    const X = { run, ctx, P, S, C, card, y, look: LOOKS.of(ctx) };
    run.stage.dataset.spScene = scene;
    if (!(await C.wait(250))) return false;
    if (card) return SCENES[scene](X);
    if (scene === "stable" || scene === "quay" || scene === "balloons") return SCENES[scene](X);
    if (scene === "farewell") return walkBy(X);
    return ride(X);
  });
}

defineSeason({
  id: "sint-piter-nl",
  name: "Sint Piter",
  since: "0.3.4",
  version: 3,
  aka: ["Sint Piterfeest", "Sint-Piter"],
  cultures: ["netherlands"],
  date: DATE.fixed(2, 21),
  region: "Friesland",
  parts: { lead: { days: 2 }, after: { days: 0 } },
  play: sintPiter,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "dusk" },
    actor: { name: "Sint Piter in his white cloak", select: '[data-sf-actor="sint-piter"]' },
    decor: { name: "the quay", id: "sp-quay", min: 1 },
  },
  internals: { ART, SP_PAL, PEOPLE, POSES, PF, SPF, HOF, TABLE, NOSTRILS, sceneOf, nextScene, lookOf, stageOn, paceFor, sprites },
});
} // end of the show's own code
}

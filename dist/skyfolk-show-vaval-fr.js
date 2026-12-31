// Skyfolk 0.3.6, show file "vaval-fr": built from src/seasons/vaval-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "vaval-fr";
export const helpers = ["route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, PAL, actorAt, blankFirst, bob, breath, byTop, cardLeg, castPass, cell, defineSeason, fadeFrame, fadeIn, fadeOut, firstBox, follow, footsteps, fr, frameEl, frameHtml, grid, hl, inkCost, lazyArt, line, mirror, nod, onCardEl, out, pen, puff, px, rise, shown, westernEaster, windOf } = K;
{ // the show's own code
// vaval-fr: Le carnaval de Martinique (the four fat days, Sunday to Ash Wednesday: the giant king Vaval on two poles above a dancing crowd with drums; pyjama neighbours at first light and a burlesque wedding on Monday; red on Tuesday; black and white on Wednesday)
//
// The day told by the date (dayIndex 0..3) and the sun (cell of the day):
//   Sunday     drum / drum / vide / king / king / vide
//   Monday     wake / wake / slippers / wedding / wedding / vide
//   Tuesday    drum / drum / vide in red / ... / vide in red
//   Wednesday  sweep / sweep / vide in black and white / goodbye / goodbye / sweep
// The doorstep drummer, the way home in slippers, the sweeper, the king's look
// and the weather are the show's own. No devil, no fire, no glass, no priest,
// nobody painted; no umbrellas (capes in rain).

// ---- art
const VV_PAL = {
  ...PAL,
  1: "#c68a5e", 2: "#a2663f", 3: "#7a4a2c", // skins
  h: "#231815", z: "#d6d1c8", // hair
  Y: "#f2c443", T: "#2aa6a0", O: "#ee8a2b", P: "#e0609a", G: "#3f9a4a", B: "#3a6fd0", V: "#7a3fa8", U: "#57287f",
  R: "#d63a33", D: "#8e2320", M: "#b8283a", K: "#2a262e", I: "#5a5560", W: "#f4f2ec", N: "#cfc4e8", L: "#a9c8f0",
  q: "#a5642f", E: "#557494", m: "#ead9b0", j: "#d9c7a0", H: "#e8d3a0", Q: "#b5553a", t: "#6f8f6a",
};
const A = (frames, o = {}) => ({ frames, pal: VV_PAL, ...o });
const strip = (frames) => A(frames, { ring: false });
const block = (g, x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };
const disc = (g, cx, cy, r, ch) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6) px(g, cx + x, cy + y, ch); };
const merge = (g, rows, dx, dy = 0) => rows.forEach((r, y) => [...r].forEach((c, x) => c !== "." && px(g, x + dx, y + dy, c)));

// ---- people (16 wide, 24 tall, facing right; the head from row 5).
// Frames: 0-3 walk, 4 stand, 5-8 dancing on (each with a step of their own),
// 9 crouched, 10 in the air, 11 arms high, 12 13 waving, 14 15 a hand at the
// face (fan, brow), 16-19 walking and waving (in pyjamas: yawning), 20-23
// stepping from side to side.
const N_FRAMES = 24;
const SWAY = [-2, 0, 2, 0];
const swayOf = (f) => (f >= 20 ? SWAY[f - 20] : 0);
const STEP = [[-2, 2], [0, 0], [2, -2], [0, 0]];
const neckOf = (f, headY) => headY + 6 + (f === 9 ? 4 : 0);
function figure(o, f, W = 16, H = 24, headY = 5) {
  const g = grid(W, H), [P, row] = pen(g), foot = H - 1;
  const crouch = f === 9 ? 4 : 0, air = f === 10, walking = f < 4 || (f >= 5 && f <= 8) || (f >= 16 && f <= 19);
  const yawning = o.yawns && f >= 16 && f <= 19;
  const hy = headY + crouch, ny = neckOf(f, headY), hip = Math.min(foot - 3, headY + 12 + crouch);
  const lean = o.lean ? 1 : 0;
  const skin = o.skin, top = o.top, low = o.low || top;
  // legs and skirt
  const [a, b] = walking ? STEP[(f < 4 ? f : f >= 16 ? f - 16 : f - 5)] : f >= 20 ? (f & 1 ? [-1, 1] : [-3, 3]) : [f === 9 ? -2 : -1, f === 9 ? 2 : 1];
  const bare = (x) => o.oneSlipper && x === b;
  const leg = (dx, ch) => {
    const len = foot - hip - (air ? 2 : 0);
    for (let i = 0; i < len; i++) {
      const x = Math.round(7 + (dx - 3 * lean) * ((i + 1) / len)), y = hip + 1 + i;
      const shoe = i === len - 1;
      row(x, x + (shoe ? 2 : 1), y, shoe ? (bare(dx) ? skin : o.shoe || "K") : ch);
    }
  };
  const legC = o.skirt ? skin : low;
  leg(a, legC); leg(b === a ? b + 2 : b, legC);
  if (o.skirt) {
    const end = o.long ? foot - 2 : Math.min(foot - 3, hip + 3);
    for (let y = hip; y <= end; y++) {
      const k = y - hip, s = o.wind ? Math.min(k, 4) : 0, hw = Math.min(5, 2 + (k >> 1) + (k > 0 ? 1 : 0));
      row(8 - hw - s, 8 + hw - (o.wind ? Math.min(k, 2) : 0), y, low);
    }
  }
  // torso
  for (let y = ny; y <= hip; y++) row(5 + (y === ny ? 1 : 0) + lean, 10 - (y === ny ? 1 : 0) + lean, y, top);
  if (o.sash) row(5, 10, hip, o.sash);
  if (o.lapel) for (let y = ny; y < ny + 3; y++) P(9, y, "W");
  if (o.pattern) for (let y = ny; y <= foot - 2; y++) for (let x = 3; x <= 12; x++) {
    if (g[y][x] !== top && g[y][x] !== low) continue;
    if (o.pattern === "stripe" ? x % 2 === 0 : o.pattern === "dot" ? (x + y * 2) % 4 === 0 : (x + y * 3) % 5 === 0) g[y][x] = o.ink;
    else if (o.pattern === "flower" && (x + y * 3) % 5 === 1) g[y][x] = "Y";
  }
  if (o.cape) {
    for (let y = ny; y <= Math.min(foot - 4, hip + 2); y++) { const k = Math.min(2, (y - ny) >> 1); row(5 - k + lean - (o.wind && y > hip ? 1 : 0), 10 + k + lean, y, o.cape); }
  }
  // head
  const hx = 2 * lean + (f === 9 ? 1 : 0) - (yawning ? 1 : 0); // a yawn: the head back
  row(6 + hx, 9 + hx, hy, skin); row(6 + hx, 10 + hx, hy + 1, skin); row(6 + hx, 10 + hx, hy + 2, skin); row(6 + hx, 10 + hx, hy + 3, skin); row(6 + hx, 9 + hx, hy + 4, skin); row(7 + hx, 8 + hx, hy + 5, skin);
  if (yawning) {
    // the eyes shut, the mouth wide open
    row(8 + hx, 9 + hx, hy + 1, "h"); block(g, 8 + hx, hy + 3, 10 + hx, hy + 4, "k"); row(8 + hx, 9 + hx, hy + 5, "D");
  } else {
    if (o.asleep) row(8 + hx, 9 + hx, hy + 2, "h"); else P(9 + hx, hy + 2, "k");
    if (o.laugh) row(8 + hx, 9 + hx, hy + 4, "D"); else P(9 + hx, hy + 4, "D");
  }
  const hair = o.hair || "h";
  row(6 + hx, 9 + hx, hy - 1, hair); row(5 + hx, 8 + hx, hy, hair); P(5 + hx, hy + 1, hair); P(5 + hx, hy + 2, hair);
  if (o.longHair) { row(4 + hx, 5 + hx, hy + 1, hair); row(4 + hx, 5 + hx, hy + 2, hair); row(4 + hx, 5 + hx, hy + 3, hair); P(4 + hx, hy + 4, hair); }
  if (o.bun) { disc(g, 4 + hx, hy, 1, hair); }
  if (o.tousled) { [[5, -2], [8, -2], [10, -1], [3, 0], [3, 2], [4, 4], [7, -3]].forEach(([x, y]) => P(x + hx, hy + y, hair)); row(5 + hx, 9 + hx, hy - 1, hair); }
  if (o.curlers) for (const x of [5, 7, 9]) { P(x + hx, hy - 2, "P"); P(x + hx, hy - 1, "L"); }
  if (o.nightcap) { row(5 + hx, 9 + hx, hy - 1, "L"); row(5 + hx, 8 + hx, hy - 2, "L"); row(4 + hx, 6 + hx, hy - 3, "B"); P(3 + hx, hy - 2, "L"); P(2 + hx, hy - 1, "L"); P(2 + hx, hy, "W"); row(5 + hx, 9 + hx, hy - 1, "W"); }
  if (o.tophat) { block(g, 6 + hx, hy - 5, 9 + hx, hy - 2, "K"); row(4 + hx, 11 + hx, hy - 1, "K"); row(6 + hx, 9 + hx, hy - 2, "I"); }
  if (o.veil) {
    row(5 + hx, 9 + hx, hy - 2, "W");
    for (let y = -1; y < 13; y++) { const w = Math.min(o.wind ? 5 : 2, 1 + (y >> 2)); row(4 + hx - w - (o.wind ? y >> 1 : 0) + (y < 1 ? 1 : 0), 4 + hx - (o.wind && y > 3 ? y >> 2 : 0), hy + y, "W"); }
  }
  if (o.cape) { row(5 + hx, 9 + hx, hy - 2, o.cape); row(4 + hx, 9 + hx, hy - 1, o.cape); for (let y = 0; y < 6; y++) { P(4 + hx, hy + y, o.cape); P(5 + hx, hy + y, o.cape); } }
  // arms, the hands last
  const sleeve = o.cape || top, sy = ny + 1;
  const hand = (x, y, sx) => {
    // a rolled sleeve ends half way, and the bare forearm goes on from there
    const ex = o.bareArms ? Math.round((sx + x) / 2) : x, ey = o.bareArms ? Math.round((sy + y) / 2) : y;
    line(g, sx + lean, sy, ex, ey, sleeve); line(g, sx + lean, sy + 1, ex, ey + 1, sleeve);
    if (o.bareArms) { line(g, ex, ey, x, y, skin); line(g, ex, ey + 1, x, y + 1, skin); }
    P(x, y, skin); P(x, y + 1, skin);
  };
  const hank = (x, y) => { if (o.hank) { block(g, x, y - 3, x + 2, y - 1, "W"); P(x + 1, y, "W"); } };
  const up = headY - 5;
  // the side step: everything above the hips goes over
  const done = () => {
    const d = swayOf(f);
    if (d) for (let y = 0; y <= hip + 1; y++) g[y] = g[y].map((_, x) => g[y][x - d] || ".");
    return out(g);
  };
  if (o.carry === "hug") return out(g); // the couple draws these two arms itself
  if (o.carry === "sweep") { hand(10, ny + 3, 7); hand(11, ny + 1, 8); return out(g); }
  if (o.carry === "bear") {
    // both hands round the pole, one above the other
    for (const [y, sx] of [[ny + 4, 6], [ny + 1, 9]]) { hand(10, y, sx); block(g, 11, y, 14, y + 1, skin); }
    return out(g);
  }
  if (o.carry === "drum") {
    // the drum on its strap, the two hands on its skin
    line(g, 6, ny, 11, ny + 3, "j");
    block(g, 9, ny + 4, 14, ny + 9, "q"); row(9, 14, ny + 3, "m"); row(9, 14, ny + 10, "D");
    for (let y = ny + 4; y <= ny + 9; y++) { P(10 + ((y - ny) % 3), y, "j"); P(13 - ((y - ny) % 3), y, "j"); }
    const beat = f % 2;
    if (f === 10 || f === 11) { hand(3, 3 + up, 6); hand(13, 3 + up, 9); return out(g); }
    hand(10, ny + 2 - (beat ? 3 : 0), 7);
    if (o.wipe && f <= 4) { hand(11, hy - 1, 10); row(10, 11, hy, skin); P(13, hy - 3, "g"); P(15, hy, "g"); P(13, hy + 3, "g"); } else hand(13, ny + 2 - (beat ? 0 : 3), 9);
    return out(g);
  }
  if (o.carry === "pot") {
    // a cooking pot held in one hand, the wooden spoon in the other
    const raise = f >= 5 && f <= 8 ? f % 2 : f < 4 ? f % 2 : 0;
    block(g, 9, ny + 4, 14, ny + 7, "I"); row(8, 15, ny + 3, "K"); row(9, 14, ny + 8, "K"); row(10, 13, ny + 4, "z");
    hand(9, ny + 5, 6);
    if (o.quiet) {
      // on the way home the spoon stands in the pot
      line(g, 12, ny + 3, 14, ny + 1, "l");
      if (yawning) hand(11, hy + 3, 9); else hand(12, ny + 4, 9);
      return out(g);
    }
    line(g, 12, ny + (raise ? 0 : 2), 15, ny - (raise ? 4 : 1), "l"); block(g, 14, ny - (raise ? 5 : 2), 15, ny - (raise ? 4 : 1), "l");
    hand(12, ny + (raise ? 0 : 2), 9);
    return out(g);
  }
  const back = 4, front = 11;
  const rest = () => { hand(front, ny + 6, 8); hand(back + 1, ny + 6, 7); };
  const s = o.style | 0, p = (f - 5) & 3;
  if (yawning) { hand(back + 1, ny + 6, 7); hand(11, hy + 3, 9); }
  else if (f >= 20) { rest(); hank(front, ny + 4); }
  else if (f < 4) { const sw = [1, 0, -1, 0][f]; hand(back + 1 - sw, ny + 6, 7); hand(front + sw, ny + (o.hank ? 4 : 6), 8); hank(front + sw, ny + 4); }
  else if (f === 4) { rest(); hank(front, ny + 4); }
  else if (f <= 8 && o.fan) {
    // the open hand itself going to and fro beside the face
    hand(back + 1, ny + 6, 7); hank(back - 1, ny + 6);
    const x = [11, 12, 13, 12][p];
    line(g, 9, sy, 13, ny + 3, sleeve); line(g, 9, sy + 1, 13, ny + 4, sleeve); line(g, 13, ny + 3, x + 1, hy + 4, sleeve);
    block(g, x, hy + 2, x + 2, hy + 3, skin); for (const k of [x, x + 2]) { P(k, hy, skin); P(k, hy + 1, skin); }
  }
  else if (f <= 8) {
    if (s === 0) { hand(2, hy + 1 + (p & 1), 6); hand(13, hy + 2 - (p & 1), 9); }
    else if (s === 1) { hand(6, hip - 1, 6); hand(p < 2 ? 13 : 12, p < 2 ? hy - 2 : hy + 3, 9); }
    else if (s === 2) { hand(1, ny + (p & 1), 6); hand(14, ny + 1 - (p & 1), 9); }
    else if (s === 3) { const dx = [0, 1, 0, -1][p]; hand(3 + dx, hy - 2, 6); hand(12 + dx, hy - 2, 9); }
    else { hand(6, hip - 1, 6); hand(12 + [0, 2, 0, -1][p], hy + [-2, 0, 2, 0][p], 9); }
  } else if (f === 9) { hand(3, hip, 6); hand(13, hip, 9); }
  else if (f === 10 || f === 11) { hand(3, hy - (f === 10 ? 4 : 3), 6); hand(12, hy - (f === 10 ? 4 : 3), 9); hank(12, hy - 3); }
  else if (f <= 13) { hand(back + 1, ny + 6, 7); const x = f === 12 ? 12 : 14, y = f === 12 ? hy - 2 : hy; hand(x, y, 9); hank(x - 1, y); }
  else if (f <= 15) { hand(back + 1, ny + 6, 7); hand(12 - (f - 14), hy + 1, 9); }
  else { hand(back + 1, ny + 6, 7); hand(13 + (f & 1), hy - 1 + (f & 1), 9); hank(12 + (f & 1), hy - 1 + (f & 1)); }
  if (o.bouquet) { const x = front, y = ny + 6; block(g, x, y - 4, x + 3, y - 2, "P"); P(x + 1, y - 4, "Y"); P(x + 3, y - 3, "W"); P(x, y - 2, "R"); row(x, x + 2, y - 1, "G"); P(x, y, o.skin); }
  return done();
}
const sheet = (o, W, H, headY) => Array.from({ length: N_FRAMES }, (_, f) => figure(o, f, W, H, headY));

// The five dancers (three women, two men, of several ages) and two drummers.
// Days: b bright, r red, w black and white, g black and white with a
// handkerchief.
const DANCERS = [
  { skin: "2", skirt: true, longHair: true, style: 0, b: ["Y", "T"], r: ["R", "D"], w: ["W", "K"] },
  { skin: "3", style: 1, b: ["O", "B"], r: ["R", "M"], w: ["K", "W"] },
  { skin: "1", skirt: true, long: true, hair: "z", bun: true, style: 2, b: ["P", "V"], r: ["M", "R"], w: ["K", "K"], sashW: "W" },
  { skin: "2", hair: "h", style: 3, b: ["G", "Y"], r: ["D", "R"], w: ["W", "K"] },
  { skin: "3", skirt: true, bun: true, style: 4, b: ["T", "O"], r: ["R", "R"], w: ["W", "K"], sashW: "K" },
];
const DRUMMERS = [{ skin: "3", carry: "drum", b: ["B", "I"], r: ["R", "D"], w: ["W", "K"] }, { skin: "2", carry: "drum", hair: "h", b: ["G", "I"], r: ["M", "D"], w: ["K", "W"] }];
const CAPES = ["Y", "T", "O", "P", "G", "L", "Y"];
const dressed = (who, day, o) => {
  const c = who[day === "g" ? "w" : day];
  return { ...who, top: c[0], low: c[1], sash: (day === "w" || day === "g") ? who.sashW : null, hank: day === "g", ...o };
};
// the neighbours in pyjamas, and the one they wake
const PJ = {
  grandpa: { skin: "2", hair: "z", nightcap: true, top: "L", low: "L", pattern: "stripe", ink: "B", shoe: "Q", yawns: true, style: 2 },
  mother: { skin: "3", curlers: true, top: "P", low: "P", pattern: "dot", ink: "W", shoe: "T", carry: "pot" },
  father: { skin: "2", top: "H", low: "H", pattern: "flower", ink: "R", shoe: "Q", carry: "drum", yawns: true },
  child: { skin: "1", top: "Y", low: "Y", pattern: "stripe", ink: "O", shoe: "R", yawns: true, style: 3 },
  woman: { skin: "3", skirt: true, long: true, tousled: true, top: "N", low: "N", shoe: "P", style: 0 },
};
const CHILD_Y = 11;
const headOf = (who) => (who.startsWith("child") ? CHILD_Y : 5);
const pjSheet = (who, o) => sheet({ ...PJ[who], ...o }, 16, 24, headOf(who));
// going home: the mother's spoon rests and she yawns too
PJ.motherHome = { ...PJ.mother, quiet: true, yawns: true };
// going home: the grandfather with one slipper off and in his hand
const grandpaHome = () => Array.from({ length: N_FRAMES }, (_, f) => {
  const rows = figure({ ...PJ.grandpa, oneSlipper: true }, f).map((r) => [...r]);
  // (in the hand behind him: the other goes to his mouth)
  const x = f < 4 ? 5 - [1, 0, -1, 0][f] : 5;
  if (f < 4 || f >= 16) { hl(rows, x - 3, x, 20, "Q"); hl(rows, x - 3, x - 2, 19, "Q"); px(rows, x, 19, "2"); }
  return out(rows);
});
// the father with the child asleep on his back (his hands behind, under it)
const piggy = (cape) => Array.from({ length: N_FRAMES }, (_, f) => {
  const g = grid(16, 24);
  const kid = figure({ ...PJ.child, asleep: true, cape: cape ? "T" : null }, 4, 16, 24, CHILD_Y);
  const man = figure({ ...PJ.father, carry: null, bareArms: false, cape: cape ? "O" : null }, f < 4 || (f >= 16 && f <= 19) ? f : 4);
  merge(g, man, 1);
  // the child's body against his back, its cheek on his shoulder
  block(g, 3, 11, 5, 17, cape ? "T" : "Y"); for (let y = 11; y <= 17; y += 2) px(g, 4, y, cape ? "T" : "O");
  merge(g, kid.slice(9, 16), -5, 4);
  line(g, 5, 12, 8, 12, cape ? "T" : "Y"); px(g, 9, 12, "1");
  block(g, 2, 18, 3, 20, cape ? "T" : "Y"); px(g, 2, 21, "R"); px(g, 3, 21, "R");
  line(g, 8, 13, 3, 17, cape ? "O" : "H"); px(g, 3, 18, "2"); px(g, 4, 18, "2");
  return out(g);
});

// ---- the bride (a tall man) and the groom (a short woman), one picture
// (34 × 32). Frames: 0-3 walk arm in arm, 4 stand, 5 6 the groom tries to lift
// her, 7 gives up, 8 the bride takes the groom up, 9-12 carries her off.
const BRIDE = { skin: "2", skirt: true, long: true, veil: true, top: "W", low: "W", shoe: "z", laugh: true };
const GROOM = { skin: "3", top: "K", low: "K", lapel: true, tophat: true, bun: true, shoe: "K", laugh: true };
const C_W = 34, C_H = 32;
function couple(f, o = {}) {
  const g = grid(C_W, C_H);
  const br = { ...BRIDE, cape: o.cape ? "L" : null, wind: o.wind }, gr = { ...GROOM, cape: o.cape ? "T" : null };
  const bride = (fr, extra) => figure({ ...br, ...extra }, fr, 16, C_H, 8);
  const groom = (fr, extra) => figure({ ...gr, ...extra }, fr, 16, C_H, 15);
  const neck = [];
  if (f <= 4) {
    // she (tall) on his... her arm on the groom's: they link between them
    const w = f < 4 ? f : 4;
    merge(g, groom(w, { carry: null }), 15);
    merge(g, bride(w, { bouquet: false }), 2);
    block(g, 8, 17, 11, 20, "P"); px(g, 9, 17, "Y"); px(g, 11, 18, "W"); hl(g, 8, 11, 21, "G"); px(g, 8, 22, "2"); px(g, 5, 21, "2");
    line(g, 11, 16, 17, 22, br.cape || "W"); line(g, 11, 17, 17, 23, br.cape || "W"); px(g, 18, 23, "2"); px(g, 19, 23, "2");
    neck.push([9, 14], [22, 21]);
  } else if (f <= 7) {
    merge(g, bride(4), 3);
    block(g, 3, 18, 5, 20, "P"); px(g, 4, 18, "Y"); hl(g, 3, 5, 21, "G"); px(g, 3, 22, "2"); line(g, 9, 15, 4, 21, "2");
    // the groom turns to her: the same figure, facing left
    const turned = (fr, extra) => mirror(groom(fr, extra));
    if (f === 7) merge(g, turned(4, {}), 15);
    else {
      // crouched against her skirt, both arms round her knees: the far arm
      // goes behind her and the near one across, both hands on her far side;
      // straining, he leans back and sweats
      const d = f === 6 ? 1 : 0, sleeve = gr.cape || "K";
      merge(g, turned(9, { carry: "hug" }), 12 + d);
      line(g, 18 + d, 25, 15, 24, sleeve); line(g, 18 + d, 26, 15, 25, sleeve);
      block(g, 6, 23, 7, 24, "3"); px(g, 8, 24, sleeve);
      line(g, 18 + d, 27, 8, 27, sleeve); line(g, 18 + d, 28, 8, 28, sleeve);
      block(g, 6, 27, 7, 28, "3");
      if (f === 6) { px(g, 23, 17, "g"); px(g, 25, 19, "g"); px(g, 22, 14, "g"); }
    }
    neck.push([10, 14], f === 7 ? [22, 21] : [19, 25]);
  } else {
    const walk = f >= 9 ? f - 9 : 4;
    const b0 = bride(walk, {}).map((r) => [...r]);
    merge(g, out(b0), 7);
    // the groom in the bride's arms: sitting back, head and top hat up, his
    // legs over her forearm; the bouquet held up in his hand
    const d = f === 8 ? 4 : 0, black = gr.cape || "K";
    block(g, 18, 16 + d, 23, 22 + d, black); hl(g, 19, 21, 16 + d, "W");
    block(g, 23, 20 + d, 28, 22 + d, black); block(g, 28, 23 + d, 29, 26 + d, "I"); hl(g, 28, 30, 27 + d, "K");
    block(g, 19, 10 + d, 23, 15 + d, "3"); hl(g, 19, 22, 10 + d, "h"); px(g, 19, 11 + d, "h"); px(g, 22, 12 + d, "k"); hl(g, 21, 22, 14 + d, "D");
    block(g, 19, 5 + d, 23, 8 + d, "K"); hl(g, 17, 25, 9 + d, "K"); hl(g, 19, 23, 8 + d, "I");
    line(g, 21, 17 + d, 27, 15 + d, black); block(g, 27, 11 + d, 31, 14 + d, "P"); px(g, 28, 11 + d, "Y"); px(g, 30, 12 + d, "W"); hl(g, 28, 30, 15 + d, "G"); px(g, 28, 16 + d, "3");
    // her arms under his back and knees
    line(g, 14, 17, 19, 20 + d, br.cape || "W"); line(g, 14, 18, 19, 21 + d, br.cape || "W"); px(g, 20, 21 + d, "2");
    line(g, 16, 18, 20, 23 + d, br.cape || "W"); line(g, 20, 23 + d, 26, 23 + d, br.cape || "W"); px(g, 26, 23 + d, "2"); px(g, 27, 23 + d, "2");
    const y = 15 + d;
    neck.push([14, 14], [14, y + 1]);
  }
  if (o.scarf) for (const [x, y] of neck) { hl(g, x - 2, x + 3, y, "R"); px(g, x - 2, y + 1, "R"); px(g, x - 2, y + 2, "R"); }
  return out(g);
}
const coupleSheet = (o) => Array.from({ length: 13 }, (_, f) => couple(f, o));

// ---- overlays on a person's outlined grid: a scarf at the neck, snow on the head
const overlay = (headY, draw) => Array.from({ length: N_FRAMES }, (_, f) => { const g = grid(18, 26); draw(g, f, neckOf(f, headY) + 1, (f === 9 ? 2 : 1) + swayOf(f)); return out(g); });
const scarfOver = (headY) => overlay(headY, (g, f, y, x0) => { hl(g, 6 + x0 - 1, 9 + x0, y, "R"); hl(g, 6 + x0 - 1, 7 + x0, y + 1, "D"); px(g, 4 + x0, y + 1, "R"); px(g, 4 + x0, y + 2, "D"); });
const snowOver = (headY) => overlay(headY, (g, f, y, x0) => { const h = y - 7; hl(g, 6 + x0 - 1, 9 + x0 - 1, h, "n"); px(g, 4 + x0, h + 1, "n"); });

// ---- Vaval (36 × 44, facing right). The robe's hem at row 30, two poles at
// columns 9 and 27 down to the bearers' hands. Frames: 0 1 2 the arms swing and
// the head nods (left, middle, right), 3 half bowed, 4 bowed low, 5 6 head bent,
// swinging, 7 one arm lifted.
const KW = 36, KH = 44;
const HEAD = [[-2, 0, -1], [0, 0, 0], [2, 0, 1], [0, 3, 0], [0, 9, 0], [-1, 6, 0], [1, 6, 0], [-1, 2, 0]];
function king(f, o = {}) {
  const g = grid(KW, KH), [P, row] = pen(g), [dx, dy, swing] = HEAD[f], s = o.wind ? 1 : 0;
  if (o.only) {
    const hx = 18 + dx;
    if (o.only === "snow") {
      // on the outlined grid: the crown's points, its band and the shoulders
      const gs = grid(KW + 2, KH + 2), cy = dy + (f === 4 ? 3 : f === 5 || f === 6 ? 1 : 0) + 1;
      for (const x of [-5, 0, 5]) { px(gs, hx + x + 1, cy, "n"); px(gs, hx + x + 1, cy + 1, "n"); }
      hl(gs, hx - 4 + 1, hx + 4 + 1, cy + 3, "n");
      hl(gs, 13, 15, 18, "n"); hl(gs, 23, 25, 18, "n");
      return out(gs);
    } else {
      // a clear sheet: a thin pale edge and a few glints over crown and shoulders
      const gg = grid(KW + 2, KH + 2);
      for (let y = 0; y <= 24; y++) {
        // below the shoulders it lies on the robe, one pixel out
        const hw = y < 6 ? 7 + (y > 2 ? 1 : 0) : y < 17 ? 9 : 7 + Math.round((y - 17) * 0.85);
        const cx = y < 17 ? hx + 1 : 19, yy = y + (y < 17 ? dy : 0) + 1;
        px(gg, cx - hw, yy, "g"); px(gg, cx + hw, yy, "g");
        if (y === 0) hl(gg, cx - hw, cx + hw, yy, "g");
        for (let x = cx - hw + 1; x < cx + hw; x++) if ((x + y * 3) % 9 === 0 && !(y > 4 && y < 17 && Math.abs(x - cx) < 7)) px(gg, x, yy, y % 2 ? "n" : "g");
      }
      return out(gg);
    }
  }
  // the two poles
  for (const x of [9, 27]) for (let y = 25; y < KH; y++) { P(x, y, "b"); P(x + 1, y, "l"); }
  // in wind the second arm streams out behind his head, seen whole
  if (s && f !== 7) {
    for (let k = -1; k <= 3; k++) line(g, 24, 19 + k, 3, 12 + k, k < 0 || k > 2 ? "k" : "V");
    block(g, 1, 11, 4, 15, "l");
  }
  // the robe, widening down, in yellow and purple panels; in wind it streams back
  for (let y = 17; y <= 27; y++) {
    const hw = 6 + Math.round((y - 17) * 0.85), back = s * Math.round((y - 17) * 0.4), c = 18 - (y < 24 ? Math.round(dx / 2) * -1 : 0);
    for (let x = c - hw - back; x <= c + hw - s * Math.round((y - 17) * 0.2); x++) P(x, y, Math.floor((x + 40 + Math.floor(back / 2)) / 4) % 2 ? "Y" : "V");
    if (y >= 26) row(c - hw - back, c + hw - s * 2, y, y === 26 ? "O" : "U");
  }
  // the two loose arms
  const arm = (side, lift) => {
    const sx = 18 + side * 6;
    let ex = sx + side * 8 + swing * 3, ey = 26 - Math.abs(swing) - (swing * side > 0 ? 4 : 0);
    if (lift) { ex = sx + side * 9; ey = 7; }
    if (s && !lift) { ex = sx - 9 + side * 3; ey = 22; }
    for (let k = 0; k <= 2; k++) line(g, sx, 19 + k, ex, ey + k - 1, side > 0 ? "V" : "Y");
    block(g, ex - 1, ey - 1, ex + 1, ey + 2, "l");
  };
  arm(-1, false); if (!s || f === 7) arm(1, f === 7);
  // collar, head, merry face, paper crown
  row(12, 24, 17, "O"); row(14, 22, 18, "O");
  const hx = 18 + dx, hy = 11 + dy;
  disc(g, hx, hy, 6, "l");
  if (f === 4) { row(hx - 3, hx - 2, hy + 3, "k"); row(hx + 2, hx + 3, hy + 3, "k"); P(hx - 4, hy + 4, "P"); P(hx + 4, hy + 4, "P"); row(hx - 1, hx + 1, hy + 5, "D"); }
  else if (f === 5 || f === 6) {
    // head bent: the eyes shut, the mouth small
    row(hx - 4, hx - 2, hy + 1, "k"); row(hx + 2, hx + 4, hy + 1, "k"); P(hx, hy + 2, "a"); row(hx - 1, hx + 1, hy + 4, "D");
  } else {
    const look = f === 7 ? 1 : f >= 5 ? 0 : 1, ly = f >= 5 ? 1 : 0;
    for (const x of [-3, 2]) { P(hx + x + look, hy - 2 + ly, "k"); P(hx + x + 1 + look, hy - 2 + ly, "k"); P(hx + x + look, hy - 1 + ly, "k"); }
    P(hx - 4, hy + 1, "P"); P(hx - 3, hy + 1, "P"); P(hx + 4, hy + 1, "P"); P(hx + 5, hy + 1, "P");
    P(hx + 1, hy, "a"); P(hx + 1, hy + 1, "a");
    row(hx - 2 + look, hx + 2 + look, hy + 3, "D"); P(hx - 3 + look, hy + 2, "D"); P(hx + 3 + look, hy + 2, "D"); row(hx - 1 + look, hx + 1 + look, hy + 3, f >= 5 ? "D" : "W");
  }
  const cy = dy + (f === 4 ? 3 : f === 5 || f === 6 ? 1 : 0);
  block(g, hx - 5, cy + 3, hx + 5, cy + 5, "Y"); row(hx - 5, hx + 5, cy + 5, "O");
  for (const x of [-5, 0, 5]) { P(hx + x, cy + 1, "Y"); P(hx + x, cy + 2, "Y"); P(hx + x, cy, "R"); }
  for (const x of [-4, -1, 1, 4]) P(hx + x, cy + 2, "Y");
  P(hx - 2, cy + 4, "R"); P(hx + 2, cy + 4, "B");
  return out(g);
}
const KING = (o) => Array.from({ length: 8 }, (_, f) => king(f, o));

// ---- the drummer on the doorstep (22 × 24). Frames: 0 1 pulls the cord
// tighter, 2 taps the skin, 3 ear to the drum, 4 a nod, 5 sits.
function sitter(f, o = {}) {
  const g = grid(22, 24), [, row] = pen(g), c = o.cape ? "O" : null, top = c || "B";
  block(g, 2, 19, 13, 23, "z"); row(2, 13, 19, "I");
  // legs: thighs forward along the step, shins down
  block(g, 7, 16, 12, 18, "I"); block(g, 11, 18, 12, 22, "I"); row(11, 14, 23, "K");
  block(g, 4, 9, 8, 17, top);
  const ear = f === 3, nodding = f === 4, hx = ear ? 6 : nodding ? 1 : 0, hy = ear ? 5 : nodding ? 1 : 0;
  block(g, 4 + hx, 3 + hy, 8 + hx, 8 + hy, "3"); row(4 + hx, 8 + hx, 2 + hy, "h"); row(3 + hx, 5 + hx, 3 + hy, "h"); row(3 + hx, 4 + hx, 4 + hy, "h");
  g[5 + hy][8 + hx] = "k"; if (nodding) row(7 + hx, 8 + hx, 7 + hy, "D"); else g[7 + hy][8 + hx] = "D";
  if (c) { row(3 + hx, 8 + hx, 1 + hy, c); for (let y = 2; y < 9; y++) { g[y + hy][3 + hx] = c; g[y + hy][2 + hx] = c; } }
  // the drum between the knees, standing on the ground
  block(g, 13, 13, 19, 23, "q"); row(13, 19, 12, "m"); row(13, 19, 11, "m"); row(13, 19, 23, "D"); row(13, 19, 14, "j");
  for (let y = 15; y < 22; y++) { g[y][14 + ((y - 15) % 4)] = "j"; g[y][18 - ((y - 15) % 4)] = "j"; }
  const hand = (x, y) => { line(g, 7, 11, x, y, top); line(g, 7, 12, x, y + 1, top); block(g, x, y, x + 1, y + 1, "3"); };
  if (f === 0) { hand(12, 15); hand(15, 14); } else if (f === 1) { hand(10, 13); hand(17, 16); }
  else if (f === 2) { hand(11, 14); hand(14, 10); } else if (f === 3) { hand(11, 14); hand(17, 10); }
  else { hand(12, 13); hand(15, 10); }
  return out(g);
}
const SITTER = (o) => Array.from({ length: 6 }, (_, f) => sitter(f, o));

// ---- the sweeper and his broom (28 × 24). Frames: 0-3 sweeping along, 4
// stands, 5 bends for the crown, 6 the broom turned up with the crown in his
// hand, 7 the crown on the broom's head, 8 a bow to it, 9-12 goes on with it.
const CROWN = ["Y..Y..Y", "Y.YYY.Y", "YYRYBYY", "OOOOOOO"];
function sweeper(f, o = {}) {
  const who = { skin: "2", top: o.night ? "K" : "T", low: "I", hair: "z", cape: o.cape ? "Y" : null, carry: "sweep" };
  const walk = f < 4 ? f : f >= 9 ? f - 9 : 4;
  const base = figure(who, f === 8 || f === 5 ? 9 : walk, 16, 24, 5);
  const g = grid(28, 24);
  merge(g, base, 0);
  const broom = (x0, y0, x1, y1) => { line(g, x0, y0, x1, y1, "b"); };
  const bristle = (x, y, down) => { block(g, x - 1, y, x + 2, y, "a"); for (let k = 1; k < 4; k++) hl(g, x - 2, x + 3, down ? y + k : y - k, k === 1 ? "Y" : "l"); };
  if (f < 4) { const d = [0, 1, 2, 1][f]; broom(9, 13, 13 + d, 19); bristle(13 + d, 20, true); }
  else if (f === 4) { broom(10, 8, 10, 19); bristle(10, 20, true); }
  else if (f === 5) { broom(9, 13, 8, 23); line(g, 9, 17, 19, 21, who.top); px(g, 19, 21, "2"); px(g, 20, 21, "2"); merge(g, CROWN, 19, 20); }
  else {
    const crowned = f !== 6;
    broom(12, 7, 12, 23); bristle(12, 6, false);
    if (crowned) merge(g, CROWN, 9, 0);
    else { line(g, 8, 12, 18, 10, who.top); px(g, 18, 10, "2"); merge(g, CROWN, 17, 7); }
    px(g, 12, 13, "2"); px(g, 12, 14, "2"); px(g, 11, 13, "2");
  }
  return out(g);
}
const SWEEPER = (o) => Array.from({ length: 13 }, (_, f) => sweeper(f, o));

// ---- the house front of the wake (44 × 40), one shuttered window and a door.
// Frames: 0 shutter closed, 1 she looks out, 2 holds her ears, 3 laughs,
// 4 the window empty, 5 the window empty and the door open.
function house(f) {
  const g = grid(44, 40), [P, row] = pen(g);
  block(g, 1, 4, 42, 39, "H"); block(g, 0, 1, 43, 4, "Q"); for (let x = 1; x < 43; x += 4) { P(x, 2, "D"); P(x + 2, 3, "D"); }
  block(g, 8, 7, 21, 19, "a"); block(g, 9, 8, 20, 18, f ? "m" : "K"); row(7, 22, 20, "l"); // (the room is lit)
  if (f === 0) {
    block(g, 9, 8, 20, 18, "G"); for (let y = 9; y < 18; y += 2) { row(10, 13, y, "t"); row(16, 19, y, "t"); } for (let y = 8; y <= 18; y++) { P(14, y, "k"); P(15, y, "K"); }
  } else {
    for (const x of [3, 22]) { block(g, x, 7, x + 4, 19, "G"); for (let y = 9; y < 18; y += 2) row(x + 1, x + 3, y, "t"); }
    if (f >= 1 && f <= 3) {
      block(g, f === 2 ? 12 : 11, 15, f === 2 ? 17 : 19, 18, "N");
      block(g, 12, 10, 17, 15, "3");
      row(11, 17, 9, "h"); row(12, 16, 8, "h"); for (const [x, y] of [[11, 8], [18, 9], [10, 10], [18, 11], [11, 12], [14, 7], [19, 13], [10, 14], [17, 8]]) P(x, y, "h");
      if (f === 3) { row(13, 14, 11, "k"); row(16, 17, 11, "k"); row(13, 16, 13, "W"); row(14, 15, 14, "D"); }
      else if (f === 2) { row(13, 14, 11, "k"); row(15, 16, 11, "k"); row(14, 15, 13, "D"); row(14, 15, 14, "D"); }
      else { P(13, 11, "k"); P(16, 11, "k"); row(14, 15, 13, "a"); }
      // a hand on each ear: her own skin, a dark edge round it against the lit
      // room and the face, lilac sleeves, the elbows out
      if (f === 2) for (const [sh, el, x, out_, m] of [[12, 8, 10, 9, 12], [17, 21, 18, 20, 17]]) {
        for (const k of [0, 1]) { line(g, sh, 17 + k, el, 15 + k, "N"); line(g, el, 15 + k, x + k, 14, "N"); }
        block(g, x, 10, x + 1, 13, "3");
        for (let y = 10; y <= 13; y++) P(out_, y, "k");
        row(x, x + 1, 9, "k"); P(m, 12, "k"); P(m, 13, "k"); P(x + (x < 14 ? 0 : 1), 11, "k");
      }
    }
  }
  // the door, a head above a person
  block(g, 28, 14, 39, 39, "a"); block(g, 29, 15, 38, 39, f === 5 ? "K" : "T");
  if (f !== 5) { for (let y = 18; y < 38; y += 9) block(g, 31, y, 36, y + 5, "B"); P(30, 28, "Y"); }
  else block(g, 36, 15, 38, 39, "T");
  row(27, 40, 39, "z");
  return out(g);
}
const HOUSE = [0, 1, 2, 3, 4, 5].map(house);
// the doorstep the drummer sits on: a plain door (18 × 28)
const DOOR = (() => { const g = grid(18, 28), [, row] = pen(g); block(g, 0, 0, 17, 27, "H"); block(g, 3, 2, 14, 27, "a"); block(g, 4, 3, 13, 27, "T"); block(g, 6, 6, 11, 12, "B"); block(g, 6, 16, 11, 23, "B"); g[15][12] = "Y"; row(0, 17, 0, "Q"); return out(g); })();

const NOTE = ["..KK", "..K.", "..K.", "KKK.", "KK.."].map((r) => r.replace(/K/g, "K"));
const DIN = ["K....K....K", ".K...K...K.", "..K..K..K.."]; // noise: three strokes fanning out
const PUFF = [".EEE..", "EWWWE.", "EWWWWE", "EWWWE.", ".EEE.."]; // a breath
const FLOWERS = [[".P.", "PYP", ".P."], [".W.", "WYW", ".W."], [".O.", "OYO", ".O."]];
const SCRAPS = { red: [["RR.", ".RR"], [".DD", "DD."], ["R..", ".RR"]], bw: [["WW.", ".KK"], [".KK", "WW."], ["K..", ".WW"]] };

const ART = {
  note: A([NOTE], { ring: true, pal: { ...VV_PAL, K: "#ffffff" } }), din: A([DIN], { pal: { ...VV_PAL, K: "#ffffff" } }), breath: A([PUFF], { ring: false }),
  flower: A(FLOWERS), red: A(SCRAPS.red, { ring: false }), bw: A(SCRAPS.bw, { ring: false }), crown: A([CROWN]),
  couple: A(coupleSheet({})), coupleC: A(coupleSheet({ cape: true })), coupleS: A(coupleSheet({ scarf: true })), coupleW: A(coupleSheet({ wind: true })),
  king: A(KING({})), kingW: A(KING({ wind: true })), kingSnow: strip(KING({ only: "snow" })), kingSheet: strip(KING({ only: "sheet" })),
  sitter: A(SITTER({})), sitterC: A(SITTER({ cape: true })),
  sweeper: A(SWEEPER({})), sweeperC: A(SWEEPER({ cape: true })),
  house: A(HOUSE), door: A([DOOR]),
  scarf: strip(scarfOver(5)), scarfKid: strip(scarfOver(CHILD_Y)), capSnow: strip(snowOver(5)), capSnowKid: strip(snowOver(CHILD_Y)),
  grandpaHome: A(grandpaHome()), piggy: A(piggy(false)), piggyC: A(piggy(true)),
};
// dancer<i><day>[C cape][W wind][F fanning]; drummer<i><day>[C][H hot][P wiping]
DANCERS.forEach((who, i) => {
  for (const day of ["b", "r", "w", "g"]) for (const cape of ["", "C"]) {
    const o = { cape: cape ? CAPES[i] : null };
    ART[`dancer${i}${day}${cape}`] = A(sheet(dressed(who, day, o)));
    if (who.skirt) ART[`dancer${i}${day}${cape}W`] = A(sheet(dressed(who, day, { ...o, wind: true })));
  }
  if (i < 2) for (const day of ["b", "r", "w", "g"]) ART[`dancer${i}${day}F`] = A(sheet(dressed(who, day, { fan: true })));
});
DRUMMERS.forEach((who, i) => {
  for (const day of ["b", "r", "w"]) {
    ART[`drummer${i}${day}`] = A(sheet(dressed(who, day, {})));
    ART[`drummer${i}${day}C`] = A(sheet(dressed(who, day, { cape: CAPES[5 + i] })));
    ART[`drummer${i}${day}H`] = A(sheet(dressed(who, day, { bareArms: true })));
    ART[`drummer${i}${day}P`] = A(sheet(dressed(who, day, { bareArms: true, wipe: true })));
  }
});
// the bearers: a day's clothes, both hands at the pole; L: leaning into the wind
for (const day of ["b", "w"]) for (const [i, who] of [[0, DANCERS[3]], [1, DANCERS[1]]]) for (const v of ["", "C", "L"]) {
  ART[`bearer${i}${day}${v}`] = A(sheet(dressed(who, day, { carry: "bear", cape: v === "C" ? CAPES[i + 2] : null, lean: v === "L" })));
}
for (const [i, who] of Object.keys(PJ).entries()) { ART[who] = A(pjSheet(who, {})); ART[`${who}C`] = A(pjSheet(who, { cape: CAPES[i] })); }
const sprites = lazyArt(ART);

// ---- the story (pure; unit-tested)
const TABLE = [
  ["drum", "drum", "vide", "king", "king", "vide"],
  ["wake", "wake", "slippers", "wedding", "wedding", "vide"],
  ["drum", "drum", "vide", "vide", "vide", "vide"],
  ["sweep", "sweep", "vide", "goodbye", "goodbye", "sweep"],
];
function plan(ctx) {
  const day = Math.max(0, Math.min(3, ctx.dayIndex | 0)), at = cell(ctx);
  const rain = ctx.family === "rain" || ctx.family === "storm", storm = ctx.family === "storm";
  const hot = ctx.band === "hot" || ctx.temperature >= 25;
  return {
    day, cell: at, scene: TABLE[day][at],
    colour: day === 2 ? "r" : day === 3 ? "w" : "b",
    scraps: at <= 1 ? "red" : "bw",
    rain, storm, pace: storm ? 1.5 : 1, stops: !storm,
    wind: windOf(ctx) >= 2, snow: ctx.family === "snow", cold: ctx.band === "freezing", fog: ctx.family === "fog",
    hot: hot && !rain,
  };
}
const NEED = { king: 106, goodbye: 106, wake: 84, wedding: 68, drum: 60, sweep: 56, slippers: 56, vide: 60 };
const paceOf = (dist, secs, pace = 1) => Math.max(24, Math.min(75, dist / secs), dist / 45) * pace;
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const ground = (c) => (c ? c.top - (c.cap ? 2 : 0) : innerHeight - 2);
// The order of a procession: [who, px behind the first]. small: a card of
// 200-260 px.
function order(kind, small) {
  const dancers = (n, from) => Array.from({ length: n }, (_, i) => [`dancer${i}`, from + i * 31]);
  if (kind === "vide") return small ? [["drummer0", 0], ["dancer0", 54], ["dancer1", 86]] : [["drummer0", 0], ["drummer1", 34], ...dancers(5, 90)];
  return small ? [["drummer0", 0], ["king", 62], ["dancer0", 116], ["dancer1", 147]] : kind === "goodbye" ? [["drummer0", 0], ["king", 58], ...dancers(5, 112)] : [["drummer0", 0], ["drummer1", 32], ["king", 90], ...dancers(5, 144)];
}

// ---- playing
const eachActor = (units) => units.flatMap((u) => u.parts.map((p) => p.a));
// A walking figure dressed for the weather.
function dressFor(X, C, a, kid) {
  const { P, S, run } = X;
  a.el.style.opacity = "0";
  if (P.cold) C.wear(a, kid ? S.scarfKid : S.scarf, "scarf");
  if (P.snow) C.wear(a, kid ? S.capSnowKid : S.capSnow, "snow");
  if (P.cold) vvBreath(X, a, () => [23, kid ? 29 : 17]);
  return a;
}
// A breath in the cold, seen on a white card and on the sky: a pale puff
// with a blue-grey edge in front of the mouth at at() (px in the actor's box,
// facing right); it rides with the walker.
function vvBreath(X, a, at) {
  const { run, S } = X;
  let next = 0;
  follow(run, a.el, (pos, el) => {
    const now = performance.now();
    if (now < next || !shown(el)) return;
    next = now + 1100 + Math.random() * 400;
    const [x, y] = at(), puffEl = frameEl(S.breath, 0, x, y, { attrs: 'data-vv="breath"' });
    el.fl.appendChild(puffEl);
    run.fx(puffEl, [{ transform: "translate(0px,0px)", opacity: 0 }, { transform: "translate(1px,0px)", opacity: 1, offset: 0.12 }, { transform: "translate(4px,-2px)", opacity: 1, offset: 0.75 }, { transform: "translate(6px,-4px)", opacity: 0 }], { duration: 950, fill: "both" }).finished.then(() => puffEl.remove(), () => puffEl.remove());
  });
}
const actor = (X, C, sp, name, kid) => dressFor(X, C, C.actor(sp, name), kid);
function dancer(X, C, i, colour) {
  const { P, S } = X, w = DANCERS[i];
  const name = P.rain ? `dancer${i}${colour}C${P.wind && w.skirt ? "W" : ""}` : P.hot && i < 2 ? `dancer${i}${colour}F` : `dancer${i}${colour}${P.wind && w.skirt ? "W" : ""}`;
  const a = actor(X, C, S[name], "dancer");
  a.el.dataset.who = i; a.el.dataset.colour = colour;
  if (P.rain) a.el.dataset.cape = 1;
  if (P.hot && i < 2) a.el.dataset.fan = 1;
  return a;
}
function drummer(X, C, i, colour) {
  const { P, S } = X, day = colour === "g" ? "w" : colour;
  const a = actor(X, C, S[`drummer${i}${day}${P.rain ? "C" : P.hot ? "H" : ""}`], "drummer");
  a.el.dataset.colour = day;
  if (P.hot) {
    (async () => {
      for (let k = 0; !C.halted && !C.done; k++) {
        if (!(await C.wait(2200 + i * 700))) return;
        if (C.done) return;
        C.swap(a, S[`drummer${i}${day}P`]); a.el.dataset.wipe = 1;
        if (!(await C.wait(1100)) || C.done) return;
        C.swap(a, S[`drummer${i}${day}H`]); delete a.el.dataset.wipe;
      }
    })().catch(() => {});
  }
  return a;
}
// the king and his two bearers as one unit
function kingUnit(X, C, colour, off) {
  const { P, S, run } = X, day = colour === "w" || colour === "g" ? "w" : "b";
  const a = C.actor(P.wind ? S.kingW : S.king, "king", { name: "king" });
  a.el.style.opacity = "0";
  if (P.snow) { C.wear(a, S.kingSnow, "snow"); }
  if (P.rain) C.wear(a, S.kingSheet, "sheet");
  if (P.fog) { a.el.style.filter = "brightness(1.5) saturate(.35) opacity(.8)"; a.el.dataset.pale = 1; }
  const bearers = [1, 0].map((i) => {
    const b = actor(X, C, S[`bearer${i}${day}${P.rain ? "C" : P.wind ? "L" : ""}`], "bearer");
    b.el.dataset.colour = day;
    return b;
  });
  return { kind: "king", off, m: 30, a, parts: [{ a, dx: 0, dy: -16 }, { a: bearers[0], dx: 11, dy: 0 }, { a: bearers[1], dx: -25, dy: 0 }] };
}
const one = (a, off, o = {}) => ({ off, m: 14, parts: [{ a, dx: 0, dy: 0 }], a, ...o });
// Keyframes of actor a from a function of the time: at(t) → { x, y, o }.
function moveBy(C, a, secs, at) {
  const n = Math.max(2, Math.ceil(secs / 0.15)), kf = [];
  for (let k = 0; k <= n; k++) { const q = at((secs * k) / n); kf.push({ ...C.at(a, q.x, q.y), opacity: Math.round(clamp01(q.o) * 100) / 100, offset: k / n }); }
  const last = at(secs);
  a.x = last.x; a.y = last.y;
  return C.move(a.el, kf, secs * 1000);
}
// Units along a card (or the bare bottom edge) from one end to the other,
// each standing on it and fading at its ends. stop: { at (px the first has
// gone), for (s) }; v2: the speed after it.
function march(X, C, c, dir, units, o = {}) {
  const l = c ? c.l : 0, r = c ? c.r : innerWidth, enter = dir > 0 ? l : r, leave = dir > 0 ? r : l, y = ground(c);
  const last = Math.max(...units.map((u) => u.off)), dist = r - l + last + 20;
  const stop = o.stop && X.P.stops ? o.stop : null;
  const v = paceOf(dist, (o.secs || 20) - (stop ? stop.for : 0), X.P.pace), v2 = v * (o.v2 || 1);
  // a stop comes only when the last one is wholly in
  const at = stop ? Math.min(Math.max(stop.at, last + 30), dist) : dist, stopAt = at / v, hold = stop ? stop.for : 0;
  const secs = stopAt + hold + (dist - at) / v2;
  const gone = (t) => (t < stopAt ? v * t : t < stopAt + hold ? at : at + v2 * (t - stopAt - hold));
  const moves = [];
  for (const u of units) {
    const mid = (t) => enter + dir * (gone(t) - u.off);
    const ramp = u.kind === "king" && X.P.fog ? 70 : 20;
    const alpha = (t) => Math.min((dir * (mid(t) - enter) - u.m + 6) / ramp, (dir * (leave - mid(t)) - u.m + 6) / 20);
    for (const p of u.parts) {
      C.place(p.a, mid(0) + dir * p.dx, y + p.dy, dir);
      moves.push(moveBy(C, p.a, secs, (t) => ({ x: mid(t) + dir * p.dx, y: y + p.dy, o: alpha(t) })));
    }
  }
  return { v, v2, secs, stopAt, hold, enter, leave, y, done: Promise.all(moves) };
}
// marks rising by those of list, every `every` ms, while C goes on
function sounds(X, C, list, sp, every, dy = 0) {
  const s = { every };
  (async () => {
    for (let i = 0; !C.done; i++) {
      if (!(await C.wait(s.every))) return;
      if (C.done) return;
      for (const a of list) if (shown(a.el)) { const q = actorAt(a.el); if (q) rise(X.run, X.run.stage, sp, q.x + (i % 2) * 8 - 2, q.top + dy + 6, { up: 18, ms: 1100, clear: true }); }
    }
  })().catch(() => {});
  return s;
}
// fog: the drum's marks come first, out of the entering end
async function fogFirst(X, C, c, dir, sp) {
  if (!X.P.fog) return;
  const x = c ? (dir > 0 ? c.l + 22 : c.r - 22) : dir > 0 ? 22 : innerWidth - 22;
  for (let i = 0; i < 5; i++) { rise(X.run, X.run.stage, sp, x + (i % 2) * 12, ground(c) - 22, { up: 24, ms: 1300, clear: true }); await $(C.wait(500)); }
}
const stage = (X, c, script, o = {}) => castPass(X.run, { side: 1, legs: c ? [cardLeg(c, 1, 2)] : null, speed: 34 * X.P.pace, cycle: 560, stand: 4, ...o }, script);
const walk = (C, a, frame = -1) => (frame === -1 ? C.pose(a, -1) : C.cycle(a, frame, 4, a.cycle));
// everyone at their own step
function dance(C, units, from = 5) {
  for (const u of units) {
    if (u.kind === "king") { C.cycle(u.parts[0].a, 0, 3, 1500); u.parts.slice(1).forEach((p) => C.pose(p.a, -1)); }
    else if (u.kind === "drum") C.pose(u.a, -1);
    else { const i = +u.a.el.dataset.who || 0; C.cycle(u.a, u.a.el.dataset.fan ? 5 : from, 4, 620 + i * 70); }
  }
}
const standAll = (C, units, f = 4) => units.forEach((u) => {
  if (u.kind === "king") { u.parts.slice(1).forEach((p) => C.pose(p.a, 4)); } else C.pose(u.a, f);
});
function procession(X, C, c, kind, colour) {
  const small = !!c && c.width < 260;
  let list = order(kind, small);
  // in fog the king comes out of it first
  if (X.P.fog && list.some(([n]) => n === "king")) list = [["king", 30], ...list.filter(([n]) => n !== "king").map(([n, off]) => [n, off + (off < 60 ? 96 : 40)])];
  return list.map(([who, off]) => {
    if (who === "king") return kingUnit(X, C, colour, off);
    const i = +who.slice(-1);
    return who.startsWith("drummer") ? one(drummer(X, C, i, colour), off, { kind: "drum" }) : one(dancer(X, C, i, colour), off);
  });
}
const drumsOf = (units) => units.filter((u) => u.kind === "drum").map((u) => u.a);
const midOf = (units) => units.reduce((s, u) => s + u.off, 0) / units.length;

async function vide(X, c) {
  return stage(X, c, async (C) => {
    await fogFirst(X, C, c, 1, X.S.note);
    const units = procession(X, C, c, "vide", X.P.colour), w = c ? c.width : innerWidth;
    const t = march(X, C, c, 1, units, { secs: 22, stop: { at: w / 2 + midOf(units) + 8, for: 2.8 } });
    dance(C, units);
    sounds(X, C, drumsOf(units), X.S.note, 900);
    if (t.hold) {
      await $(C.wait(t.stopAt * 1000));
      const all = units.map((u) => u.a);
      standAll(C, units, 4);
      all[0].el.dataset.beat = "stop";
      await $(C.wait(400));
      standAll(C, units, 9);
      all[0].el.dataset.beat = "crouch";
      await $(C.wait(800));
      standAll(C, units, 10);
      all[0].el.dataset.beat = "jump";
      all.forEach((a) => bob(X.run, a, [0, -16, -18, -16, 0], 800));
      await $(C.wait(800));
      standAll(C, units, 11);
      await $(C.wait(500));
      delete all[0].el.dataset.beat;
      dance(C, units);
    }
    await t.done;
  });
}
async function parade(X, c) {
  return stage(X, c, async (C) => {
    await fogFirst(X, C, c, 1, X.S.note);
    const units = procession(X, C, c, "king", "b"), w = c ? c.width : innerWidth;
    const ku = units.find((u) => u.kind === "king"), k = ku.a;
    const rest = units.filter((u) => u !== ku);
    const t = march(X, C, c, 1, units, { secs: 26, stop: { at: w / 2 + ku.off, for: 4.6 } });
    dance(C, units, 16);
    sounds(X, C, drumsOf(units), X.S.note, 900);
    if (t.hold) {
      await $(C.wait(t.stopAt * 1000));
      standAll(C, units, 4);
      rest.filter((u) => u.kind !== "drum" && !u.a.el.dataset.fan).forEach((u) => C.cycle(u.a, 12, 2, 700));
      rest.filter((u) => u.a.el.dataset.fan).forEach((u) => C.cycle(u.a, 14, 2, 500));
      for (const [f, ms] of [[1, 300], [3, 350], [4, 1300], [3, 350], [1, 300]]) { C.pose(k, f); k.el.dataset.bow = f; await $(C.wait(ms)); }
      delete k.el.dataset.bow;
      standAll(C, units, 11);
      k.el.dataset.cheer = 1;
      rest.forEach((u) => bob(X.run, u.a, [0, -6, 0], 600));
      await $(C.wait(1600));
      delete k.el.dataset.cheer;
      dance(C, units, 16);
    }
    await t.done;
  });
}
async function goodbye(X, c) {
  return stage(X, c, async (C) => {
    await fogFirst(X, C, c, 1, X.S.note);
    const units = procession(X, C, c, "goodbye", "g"), w = c ? c.width : innerWidth;
    const ku = units.find((u) => u.kind === "king"), k = ku.a;
    const mourners = units.filter((u) => u !== ku && u.kind !== "drum");
    const t = march(X, C, c, 1, units, { secs: 30, v2: 1.6, stop: { at: w / 2 + ku.off - 14, for: 4.6 } });
    const slow = () => {
      C.cycle(k, 5, 2, 2000);
      units.filter((u) => u.kind === "drum").forEach((u) => C.pose(u.a, -1));
      ku.parts.slice(1).forEach((p) => C.pose(p.a, -1));
      mourners.forEach((u) => (u.a.el.dataset.fan ? C.cycle(u.a, 5, 4, 900) : C.cycle(u.a, 20, 4, 1800)));
    };
    slow();
    const beat = sounds(X, C, drumsOf(units), X.S.note, 1800);
    if (t.hold) {
      await $(C.wait(t.stopAt * 1000));
      standAll(C, units, 4);
      await $(C.wait(500));
      // he turns to them and lifts an arm; they wave
      C.pose(k, 7, -1); k.el.dataset.farewell = 1;
      await $(C.wait(700));
      mourners.forEach((u) => C.cycle(u.a, 12, 2, 700));
      await $(C.wait(2900));
      C.pose(k, 1, 1); delete k.el.dataset.farewell;
      beat.every = 450;
      dance(C, units);
      k.el.dataset.quick = 1;
    }
    await t.done;
  });
}
async function wedding(X, c) {
  const { S, P } = X;
  return stage(X, c, async (C) => {
    await fogFirst(X, C, c, 1, S.note);
    const small = !!c && c.width < 260, w = c ? c.width : innerWidth;
    const d = one(drummer(X, C, 0, "b"), 0, { kind: "drum" });
    const pair = C.actor(P.rain ? S.coupleC : P.cold ? S.coupleS : P.wind ? S.coupleW : S.couple, "couple");
    pair.el.style.opacity = "0";
    if (P.cold) { // the bride's mouth and the groom's, arm in arm and carried
      vvBreath(X, pair, () => (pair.el.dataset.carried ? [37, 21] : [28, 23]));
      // the groom's: turned to her and low down while he tries to lift her
      const groomAt = () => { const f = +pair.el.dataset.lift; return pair.el.dataset.carried ? [50, 28] : f === 5 || f === 6 ? [24, 45] : f === 7 ? [30, 37] : [54, 37]; };
      vvBreath(X, pair, groomAt);
    }
    const u = one(pair, small ? 52 : 56, { m: 24 });
    const guests = (small ? [0, 1] : [0, 1, 3, 4]).map((i, k) => one(dancer(X, C, i, "b"), (small ? 100 : 108) + k * 31));
    const units = [d, u, ...guests];
    const t = march(X, C, c, 1, units, { secs: 24, v2: 0.9, stop: { at: w / 2 + u.off, for: 5.4 } });
    C.pose(d.a, -1); C.pose(pair, -1);
    guests.forEach((g, i) => C.cycle(g.a, 5, 4, 640 + i * 60));
    sounds(X, C, [d.a], S.note, 1000);
    // the guests throw paper flowers
    (async () => {
      for (let i = 0; !C.done; i++) {
        if (!(await C.wait(850)) || C.done) return;
        const g = guests[i % guests.length].a, q = shown(g.el) && actorAt(g.el);
        if (!q) continue;
        C.toss(S.flower, i % 3, { x: q.x + 10, y: q.top + 14 }, { x: q.x + 36, y: q.y - 1 }, 30, 1000, { attrs: 'data-vv="flower"' });
      }
    })().catch(() => {});
    if (t.hold) {
      await $(C.wait(t.stopAt * 1000));
      standAll(C, [d, ...guests], 4);
      for (const [f, ms] of [[4, 300], [5, 600], [6, 500], [5, 300], [6, 700], [7, 700], [8, 700]]) { C.pose(pair, f); pair.el.dataset.lift = f; await $(C.wait(ms)); }
      C.cycle(pair, 9, 4, 640);
      pair.el.dataset.carried = 1;
      C.pose(d.a, -1);
      guests.forEach((g, i) => C.cycle(g.a, 5, 4, 640 + i * 60));
    } else if (!P.stops) C.pose(pair, -1);
    await t.done;
  });
}

// ---- the wake
const HW = 88, HH = 80;
async function wake(X, c) {
  const { S, P, run } = X;
  const box = c && X.house ? firstBox(X.house) : null;
  const show = (f) => { if (X.house) fadeFrame(run, X.house, f, 500).catch(() => {}); };
  if (box) show(0);
  return stage(X, c, async (C) => {
    const y = ground(c), l = c ? c.l : 0, r = c ? c.r : innerWidth, hx = box ? box.x : Math.round((l + r) / 2);
    await fogFirst(X, C, c, 1, S.note);
    const who = ["father", "mother", "grandpa", "child"];
    const lead = Math.max(hx + 2, l + 110);
    const list = who.map((n, i) => {
      const a = actor(X, C, S[P.rain ? `${n}C` : n], n, n === "child");
      a.el.dataset.pj = 1;
      return { a, x: lead - i * 30 };
    });
    const enter = l + 8, v = paceOf(Math.max(60, lead - enter), 6, P.pace);
    const prints = (a, x0, x1, secs) => { if (P.snow && c) footsteps(run, c, x0, x1, secs * 1000, 260, Math.sign(x1 - x0), () => C.halted); };
    // the one who goes furthest comes first, the others a body behind
    await Promise.all(list.map(async ({ a, x }, i) => {
      await $(C.wait((i * 34 * 1000) / v));
      const secs = Math.max(0.3, (x - enter) / v);
      C.place(a, enter, y, 1); walk(C, a);
      prints(a, enter, x, secs);
      await $(moveBy(C, a, secs, (t) => ({ x: enter + ((x - enter) * t) / secs, y, o: t / 0.6 })));
      C.pose(a, 4, 1);
    }));
    // a din at the window
    const din = () => list.forEach(({ a }, i) => C.cycle(a, 5, 4, 380 + i * 50, 1));
    din();
    const noise = sounds(X, C, list.map((m) => m.a), S.din, 700, -2);
    await $(C.wait(3600));
    let line = list;
    if (box) {
      show(1); await $(C.wait(1200));
      show(2); await $(C.wait(1700));
      show(3); await $(C.wait(1700));
      show(4); noise.every = 1400;
      await $(C.wait(500));
      show(5);
      await $(C.wait(500)); // the door stands open before she comes through it
    }
    const woman = actor(X, C, S[P.rain ? "womanC" : "woman"], "woman");
    const door = box ? hx + 68 : lead + 40, spot = lead + 32;
    C.place(woman, door, y, -1);
    C.pose(woman, -1, -1);
    const s = Math.max(0.6, Math.abs(door - spot) / 30);
    await $(moveBy(C, woman, s, (t) => ({ x: door + ((spot - door) * t) / s, y, o: t / 0.5 })));
    C.cycle(woman, 5, 4, 620, -1);
    woman.el.dataset.joined = 1;
    await $(C.wait(1200));
    // they dance off, the child first, she at the end of the line
    line = [...list, { a: woman, x: spot }];
    const off = l + 8, sp = paceOf(spot - off, 7, P.pace);
    await Promise.all(line.map(async ({ a, x }, i) => {
      C.cycle(a, 5, 4, 420 + i * 40, -1);
      const secs = Math.max(0.3, (x - off) / sp);
      prints(a, x, off, secs);
      await $(moveBy(C, a, secs, (t) => ({ x: x + ((off - x) * t) / secs, y, o: (secs - t) * sp / 20 })));
    }));
    show(4);
    if (X.house) DECOR.retire(X.house);
  });
}
async function slippers(X, c) {
  const { S, P, run } = X;
  return stage(X, c, async (C) => {
    const rain = P.rain;
    const m = actor(X, C, S[rain ? "motherHomeC" : "motherHome"], "mother");
    const g = actor(X, C, rain ? S.grandpaC : S.grandpaHome, "grandpa");
    const f = C.actor(rain ? S.piggyC : S.piggy, "father");
    f.el.style.opacity = "0";
    if (P.snow) C.wear(f, S.capSnow, "snow");
    f.el.dataset.carries = "child";
    if (P.cold) { vvBreath(X, f, () => [25, 17]); vvBreath(X, f, () => [12, 19]); }
    if (!rain) g.el.dataset.slipper = 1;
    const units = [one(g, 0), one(m, 38), one(f, 78)];
    const t = march(X, C, c, -1, units, { secs: 14 });
    units.forEach((u) => C.pose(u.a, -1));
    if (P.snow && c) units.forEach((u) => run.later((u.off / t.v) * 1000, () => footsteps(run, c, c.r, c.l, ((c.r - c.l) / t.v) * 1000, 260, -1, () => C.halted)));
    (async () => {
      for (let i = 0; !C.done; i++) {
        if (!(await C.wait(900)) || C.done) return;
        const a = [g, m, f][i % 3];
        C.cycle(a, 16, 4, 900); a.el.dataset.yawn = 1;
        if (!(await C.wait(1300)) || C.done) return;
        C.pose(a, -1); delete a.el.dataset.yawn;
      }
    })().catch(() => {});
    await t.done;
  });
}
async function drum(X, c) {
  const { S, P, run } = X;
  return stage(X, c, async (C) => {
    const y = ground(c), box = X.step ? firstBox(X.step) : null;
    const x = box ? box.x + 18 : c ? Math.round(c.l + c.width / 2) : Math.round(innerWidth / 2);
    const a = C.actor(P.rain ? S.sitterC : S.sitter, "drummer");
    a.el.style.opacity = "0";
    a.el.dataset.seated = 1;
    C.place(a, x + 12, y, 1); C.pose(a, 5, 1);
    if (P.snow) C.wear(a, S.capSnow, "snow");
    if (P.cold) vvBreath(X, a, () => [21, 13]);
    await $(C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 600));
    a.el.style.opacity = "1";
    const set = async (f, ms, act) => { C.pose(a, f, 1); a.el.dataset.act = act; await $(C.wait(ms)); };
    const tighten = async (n) => { for (let i = 0; i < n; i++) { await set(0, 420, "tighten"); await set(1, 520, "tighten"); } };
    const tap = async () => { for (let i = 0; i < 2; i++) { await set(2, 260, "tap"); rise(run, run.stage, S.note, a.x + 18, y - 28, { up: 20, ms: 1100, clear: true }); await set(5, 300, "tap"); } };
    await tighten(3); await tap(); await set(3, 1600, "listen"); await tighten(2); await tap(); await set(3, 1100, "listen");
    await set(5, 500, "rest"); await set(4, 450, "nod"); await set(5, 300, "nod"); await set(4, 450, "nod"); await set(5, 900, "rest");
    await $(C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 600));
    a.el.style.opacity = "0";
  });
}
async function sweep(X, c) {
  const { S, P, run } = X, sp = S[P.scraps];
  const extra = [];
  try {
    return await stage(X, c, async (C) => {
      const y = ground(c), l = c ? c.l : 0, r = c ? c.r : innerWidth, w = r - l;
      const put = (s, f, x, name) => {
        const el = frameEl(s, f, x - s.w / 2, y - s.h + 2, { attrs: `data-vv="${name}"` });
        el.dataset[c ? "sfTied" : "sfFixed"] = "";
        el.style.opacity = "0";
        run.stage.appendChild(el); extra.push(el);
        run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, fill: "forwards" });
        return { el, x };
      };
      const crownX = Math.round(l + w * 0.68);
      const bits = Array.from({ length: Math.max(8, Math.min(18, Math.round(w / 26))) }, (_, i, ) => i);
      const scraps = bits.map((i) => put(sp, i % 3, Math.round(l + 50 + ((crownX - 18 - l - 50) * i) / bits.length + (i % 3) * 3), "scrap"));
      const crown = put(S.crown, 0, crownX, "crown");
      const man = actor(X, C, P.rain ? S.sweeperC : S.sweeper, "sweeper");
      // the figure is the left 16 of the sheet's 28 columns
      const DX = 12, x0 = l + 14 + DX, stopX = crownX - 23 + DX, v = paceOf(stopX - x0, 7, P.pace);
      C.place(man, x0, y, 1); C.cycle(man, 0, 4, 800, 1);
      const secs = (stopX - x0) / v;
      // each scrap goes on ahead of the broom once it is reached
      const reach = (x) => x - DX + 12;
      for (const [i, s] of scraps.entries()) {
        const t0 = Math.max(0, (secs * (s.x - reach(x0))) / (stopX - x0));
        const end = reach(stopX) - 8 - (i % 4) * 3;
        if (t0 < secs && end > s.x) run.fx(s.el, [{ transform: "translate(0px,0px)" }, { transform: `translate(${Math.round(end - s.x)}px,${-(i % 3) * 2}px)` }], { delay: t0 * 1000, duration: Math.max(1, (secs - t0) * 1000), fill: "forwards" });
      }
      await $(moveBy(C, man, secs, (t) => ({ x: x0 + v * t, y, o: t / 0.6 })));
      C.pose(man, 4, 1); await $(C.wait(500));
      // a step up to the crown, the broom held upright, then he bends
      await $(moveBy(C, man, 0.4, (t) => ({ x: stopX + 10 * t, y, o: 1 })));
      C.pose(man, 5, 1); man.el.dataset.step = "pick";
      crown.el.remove();
      await $(C.wait(900));
      C.pose(man, 6, 1); man.el.dataset.step = "lift"; await $(C.wait(800));
      C.pose(man, 7, 1); man.el.dataset.step = "crowned"; await $(C.wait(1100));
      C.pose(man, 8, 1); man.el.dataset.step = "bow"; await $(C.wait(1100));
      C.pose(man, 7, 1); await $(C.wait(500));
      C.cycle(man, 9, 4, 640, 1); man.el.dataset.step = "on";
      // the heap he leaves behind goes as he sets off
      for (const s of scraps) run.fx(s.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 1500, fill: "forwards" });
      const x1 = man.x, far = r + DX - 14, on = Math.max(1, (far - x1) / v);
      await $(moveBy(C, man, on, (t) => ({ x: x1 + ((far - x1) * t) / on, y, o: (on - t) / 0.6 })));
      await $(C.wait(500));
    });
  } finally {
    extra.splice(0).forEach((el) => el.remove());
  }
}

// ---- the set: the house of the wake, the drummer's door
function setUp(X, card, scene) {
  const { run, S } = X;
  const vv = run.vv || (run.vv = {});
  const make = (key, sp, o) => {
    if (vv[key] && !vv[key].dead && vv[key].el0 === card.el) return vv[key];
    const d = run.decorate({
      id: `vv-${key}`, zone: "top-right", w: sp.w, h: sp.h, sink: 2, inset: o.inset, slide: false,
      pick: onCardEl(card.el),
      data: { f: 0 },
      draw: (b) => { b.el.innerHTML = frameHtml(sp, b.data.f, 0, 0); },
      grow: fadeIn, leave: fadeOut,
      keep: () => plan(run.ctx()).scene === o.scene,
    });
    d.el0 = card.el;
    vv[key] = d;
    return d;
  };
  if (scene === "wake" && card.width >= 200) X.house = make("house", S.house, { inset: 6, scene: "wake" });
  if (scene === "drum") X.step = make("step", S.door, { inset: Math.max(6, Math.round(card.width / 2) - 20), scene: "drum" });
}
function pickCardFor(run, scene) {
  const need = NEED[scene];
  const list = byTop(DECOR.forPass(run.owner), (c) => c.width >= 200 && c.room >= need && c.top < innerHeight - 20);
  const wide = list.filter((c) => c.width >= 260);
  // the house stands at the right end: the card where it hides least
  const hides = (c) => inkCost(c, c.left + c.width - 6 - HOUSE[0][0].length * 2, HOUSE[0][0].length * 2, HOUSE[0].length * 2);
  if (scene === "wake" && wide.length) return wide.slice().sort((a, b) => hides(a) - hides(b))[0];
  return blankFirst(wide.length ? wide : list, { w: 150, up: need })[0] || null;
}
const PLAY = { drum, vide, king: parade, wake, slippers, wedding, goodbye, sweep };

async function vaval(run, ctx) {
  if (!(await run.settle(800))) return;
  const P = plan(ctx), X = { run, ctx, P, S: sprites() };
  const card = pickCardFor(run, P.scene);
  if (card) setUp(X, card, P.scene);
  if (!(await run.settle(200))) return;
  return PLAY[P.scene](X, card);
}

defineSeason({
  id: "vaval-fr",
  name: "Le carnaval de Martinique",
  since: "0.3.4",
  version: 2,
  cultures: ["france"],
  date: DATE.westernEaster(-49, 4),
  region: "Martinique",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: vaval,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "Vaval the giant king", select: '[data-sf-actor="king"]' },
  },
  internals: { ART, TABLE, plan, order, paceOf, NEED, DANCERS, king, couple, figure, house, sprites },
});
} // end of the show's own code
}

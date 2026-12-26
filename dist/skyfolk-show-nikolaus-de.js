// Skyfolk 0.3.4, show file "nikolaus-de": built from src/seasons/nikolaus-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "nikolaus-de";
export const helpers = ["diary","props","wind"];
export default function (K) {
"use strict";
const { $, CAPS, DATE, DECOR, LOOKS, PAL, STOP, bob, cast, castPass, cell, defineSeason, diaryMark, diaryOf, evening, firstBox, fr, frameHtml, grid, lampsLit, lazyArt, line, out, pen, pickCard, propLeg, propLive, puff, px, setDecor, settleIn, shown, snowTop, steadyGlowHtml, sway, tint, wearFrame, windOf } = K;
{ // the show's own code
// nikolaus-de: Nikolaus, 6 December (the eve, 5 Dec: two dull boots stand at a front door and the children polish them and set them out; the day: in the night the boots fill unseen, in the morning the children find them full, in the afternoon St Nicholas in a bishop's cloak comes to the door with his helper, asks the children kindly, and gives each a small bag; at dusk and in the evening he walks on)
//
// The cards are the street of one house; what the research records (a1 to a5
// of "nikolaus"), the saint in gold and white (one source); the beard, the cat
// and the hours the research leaves empty are the show's own. plan() picks the
// scene per part and phase: lead: cat, look, polish (each boot taken off the
// step, rubbed on the ground beside it, set back shining; later a last rub);
// day: fill (nobody seen), watch, find, visit, farewell. Weather: LOOKS on
// every walker; umbrellas only where they touch nobody; footprints in snow
// from the small hours to the morning; the lantern from dusk and in fog.

// ---- art
const NK_PAL = {
  ...PAL,
  G: "#d6a021", Q: "#8c6416", A: "#f6f3ea", c: "#c4cad3", H: "#7b5230", J: "#4a2f1c", W: "#c9a063", X: "#8d6a3a", B: "#2e4f86", T: "#d8c38a",
  N: "#7a4a22", Y: "#f2c443", V: "#5a8fd6", K: "#3d281a", F: "#eadfc4", M: "#6b5a47", S: "#ffffff", P: "#2f7f8a", C: "#3a6fb0", D: "#8a6a45",
  E: "#efe6d2", I: "#aab3bf", R: "#d9482b", O: "#e69a2e", L: "#4a3b32", Z: "#f4a8a0",
};
const rowsOf = (g) => g.map((r) => r.join(""));
const legsOf = (g, rows, table) => table.forEach((cols, i) => cols.forEach(([x, ch]) => px(g, x, rows[i], ch)));

// The children, 12 wide: a cap, a scarf, a coat, trousers, boots. Frames: walk 0-3, jump 4, stand 5, rub 6-7 (a cloth in the hand), up 8 (a hand up), wave 9, out 10 (an arm held out).
const KID_LEGS = [[[4, 7], [3, 8], [3, 4, 8, 9]], [[5, 6], [5, 6], [5, 6, 7]], [[4, 7], [4, 8], [4, 5, 8, 9]], [[5, 6], [5, 6], [4, 5, 6]], [[4, 7], [3, 8], []], [[4, 7], [4, 7], [3, 4, 7, 8]]];
function kidArt(small) {
  const cb = small ? 8 : 10, h = cb + 4;
  const mk = (leg, arm) => {
    const g = grid(12, h), [P, H, V] = pen(g);
    H(4, 8, 0, "P"); H(3, 9, 1, "P"); H(3, 9, 2, "P"); H(4, 8, 3, "s"); H(4, 8, 4, "s"); P(7, 4, "k"); H(4, 8, 5, "s"); H(3, 8, 6, "y");
    for (let y = 7; y <= cb; y++) H(3, 8, y, "C");
    const back = () => { V(2, 8, cb - 1, "C"); P(2, cb, "s"); };
    const front = () => { V(9, 8, cb - 1, "C"); P(9, cb, "s"); };
    if (arm === "down") { front(); back(); }
    if (arm === "rub") { back(); P(9, 8, "C"); P(10, 8, "C"); P(11, 9, "s"); P(11, 10, "F"); P(10, 10, "F"); }
    if (arm === "rub2") { back(); P(9, 8, "C"); P(10, 9, "C"); P(11, 10, "s"); P(11, 11, "F"); P(10, 11, "F"); }
    if (arm === "up") { back(); P(9, 7, "C"); P(10, 6, "C"); P(10, 5, "C"); P(10, 4, "s"); }
    if (arm === "wave") { back(); P(9, 7, "C"); P(10, 6, "C"); P(11, 5, "C"); P(11, 4, "s"); P(10, 4, "s"); }
    if (arm === "out") { back(); P(9, 8, "C"); P(10, 8, "C"); P(11, 8, "s"); }
    legsOf(g, [cb + 1, cb + 2, cb + 3], leg.map((cols, i) => cols.map((x) => [x, i < 2 ? "L" : "B"])));
    return rowsOf(g);
  };
  return [0, 1, 2, 3, 4, 5].map((i) => mk(KID_LEGS[i], "down")).concat([mk(KID_LEGS[5], "rub"), mk(KID_LEGS[5], "rub2"), mk(KID_LEGS[5], "up"), mk(KID_LEGS[5], "wave"), mk(KID_LEGS[5], "out")]);
}
const KID_HAND = { up: [10, 3], wave: [11, 3], out: [11, 8], rub: [11, 9], rub2: [11, 10] }; // art px of the front hand
const KID = { stand: 5, rub: 6, rub2: 7, up: 8, wave: 9, out: 10 };
const kidT = (frames) => tint(frames, { P: "y", C: "u", L: "a", B: "k" }, true);
const kidS = (frames) => tint(frames, { P: "w", C: "e", L: "a", B: "k" }, true);

// St Nicholas, 19 wide, facing right: a white mitre with a gold band, a white beard, a wide bell of gold cloak over a white alb, a crook in the far hand (left), a book on the near arm. Frames: walk 0-3, jump 4, stand 5 (book closed), ask 6 (book open), give 7 (book under the crook arm, near hand out), wave 8 (near hand raised). wind: 1 the cloak streams forward, -1 back.
const BISHOP_FEET = [[5, 6, 12, 13], [7, 8, 10, 11], [6, 7, 11, 12], [7, 8, 10, 11]];
function bishopArt(wind) {
  const mk = (pose) => {
    const g = grid(19, 30), [P, H, V] = pen(g), cx = 9, f = typeof pose === "number" ? pose : 1;
    for (let y = 12; y <= 27; y++) {
      const hw = 5 + Math.floor(((y - 12) * 4) / 15);
      H(cx - hw, cx + hw, y, "G");
      px(g, cx - hw, y, "Q"); if (y >= 26) H(cx - hw, cx + hw, y, y % 2 ? "Q" : "G");
      if (y >= 14) H(cx - 1 - Math.floor((y - 14) / 5), cx + 1 + Math.floor((y - 14) / 5), y, "A");
    }
    H(cx - 5 + (f % 2), cx + 5 + (f % 2), 28, "A"); H(cx - 5, cx + 5, 28, f % 2 ? "A" : "c");
    if (pose !== 4) BISHOP_FEET[f].forEach((x) => P(x, 29, "k")); else H(cx - 4, cx + 4, 28, "c");
    if (wind) for (let y = 16; y <= 28; y++) { const k = wind * Math.floor((y - 14) / 5), row = g[y].slice(); g[y].fill("."); row.forEach((ch, x) => { if (ch !== "." && x + k >= 0 && x + k < 19) g[y][x + k] = ch; }); }
    // mitre, head, beard
    P(9, 2, "A"); H(8, 10, 3, "A"); H(8, 10, 4, "A"); H(7, 11, 5, "A"); H(7, 11, 6, "A"); H(7, 11, 7, "A"); H(6, 12, 8, "G"); V(7, 5, 7, "c"); V(6, 9, 11, "A"); P(6, 11, "G");
    H(8, 12, 9, "s"); H(8, 12, 10, "s"); P(11, 10, "k"); P(7, 9, "n"); P(7, 10, "n");
    H(8, 12, 11, "n"); H(8, 13, 12, "n"); H(8, 13, 13, "n"); V(8, 12, 13, "c"); H(9, 12, 14, "n"); H(9, 11, 15, "n"); P(10, 16, "n");
    // the crook in the far hand: a pole with a curl
    V(2, 3, 28, "N"); P(2, 2, "Y"); P(2, 1, "Y"); P(3, 0, "Y"); P(4, 0, "Y"); P(5, 1, "Y"); P(5, 2, "Y");
    V(3, 13, 16, "G"); V(4, 13, 15, "G"); P(2, 17, "s"); P(3, 17, "s");
    // the near arm and the book
    const sleeve = (pts) => pts.forEach(([x, y]) => P(x, y, "G"));
    const book = (x, y, w, hh) => { for (let j = 0; j < hh; j++) H(x, x + w - 1, y + j, "B"); V(x + w - 1, y, y + hh - 1, "w"); H(x, x + w - 2, y, "Y"); };
    if (pose === "ask") { sleeve([[13, 13], [14, 13], [15, 14]]); for (let j = 0; j < 6; j++) H(11, 17, 13 + j, j === 5 ? "B" : "A"); V(11, 13, 18, "B"); V(17, 13, 18, "B"); V(14, 13, 17, "c"); P(13, 19, "s"); }
    else if (pose === "give") { book(4, 18, 4, 5); sleeve([[13, 14], [14, 14], [15, 14], [16, 14]]); P(17, 15, "s"); P(17, 14, "s"); }
    else if (pose === "wave") { book(4, 18, 4, 5); sleeve([[14, 13], [15, 12], [16, 11]]); P(16, 10, "s"); P(17, 10, "s"); }
    else { sleeve([[13, 13], [14, 14], [14, 15]]); book(12, 16, 5, 6); P(13, 20, "s"); }
    return rowsOf(g);
  };
  return [0, 1, 2, 3, 4, 5, "ask", "give", "wave"].map((p) => mk(p === 5 ? 1 : p));
}
const BISHOP = { stand: 5, ask: 6, give: 7, wave: 8 };
const BISHOP_HAND = { give: [17, 15], wave: [17, 10] };

// Knecht Ruprecht, 16 wide, facing right: a brown hooded habit with a rope belt, a plain beard, a wicker basket on his back with the bag tops showing; a lantern hangs at his belt when lamps are lit. Frames: walk 0-3, jump 4, stand 5, give 6 (the near hand out), reach 7 (a hand back to the basket).
const RUP_FEET = [[[8, 9], [12, 13]], [[9, 10], [11, 12]], [[8, 9], [12, 13]], [[9, 10], [11, 12]]];
function rupArt(wind) {
  const mk = (pose) => {
    const g = grid(16, 24), [P, H, V] = pen(g), f = typeof pose === "number" ? pose : 1;
    P(9, 0, "H"); H(8, 10, 1, "H"); H(7, 11, 2, "H"); H(7, 12, 3, "H"); V(7, 3, 6, "J"); V(8, 3, 6, "H"); V(9, 3, 6, "H");
    H(10, 12, 3, "s"); H(10, 12, 4, "s"); P(11, 4, "k"); H(10, 12, 5, "D"); H(9, 13, 6, "D"); H(9, 13, 7, "D"); H(10, 12, 8, "D");
    for (let y = 7; y <= 21; y++) { H(7 - (y > 14 ? 1 : 0) - (y > 19 ? 1 : 0), 14 + (y > 14 ? 1 : 0), y, "H"); P(7 - (y > 14 ? 1 : 0) - (y > 19 ? 1 : 0), y, "J"); }
    H(7, 14, 13, "T"); V(14, 14, 16, "T");
    for (let y = 5; y <= 17; y++) { const l = Math.floor((y - 5) / 4); H(l, 6, y, y % 2 ? "W" : "X"); }
    H(0, 6, 5, "X"); P(1, 3, "Y"); P(2, 3, "Y"); P(2, 4, "Y"); P(4, 4, "V"); P(5, 4, "V"); P(5, 3, "R"); V(6, 8, 9, "J");
    if (pose === "give") { H(14, 15, 10, "H"); P(15, 11, "s"); }
    else if (pose === "reach") { P(8, 8, "H"); P(7, 7, "H"); P(6, 6, "H"); P(5, 5, "s"); }
    else { V(14, 9, 12, "H"); P(14, 13, "s"); }
    // the habit streams; the basket on his back (rows 5-17, columns up to 6) stays as it is
    if (wind) for (let y = 12; y <= 21; y++) {
      const k = wind * Math.floor((y - 9) / 4), row = g[y].slice(), x0 = y <= 17 ? 7 : 0;
      for (let x = x0; x < 16; x++) g[y][x] = x < x0 + Math.max(k, 0) ? row[x] : ".";
      row.forEach((ch, x) => { if (x >= x0 && ch !== "." && x + k >= x0 && x + k < 16) g[y][x + k] = ch; });
    }
    (pose === 4 ? [] : RUP_FEET[f]).forEach((cols) => cols.forEach((x) => { P(x, 22, "k"); P(x, 23, "k"); }));
    return rowsOf(g);
  };
  return [0, 1, 2, 3, 4, 5, "give", "reach"].map((p) => mk(p === 5 ? 1 : p));
}
const RUP = { stand: 5, give: 6, reach: 7 };
const RUP_HAND = { give: [15, 11], basket: [3, 4] }, RUP_LANTERN = [13, 15];

// The cat, 14 wide, facing right. Frames: walk 0-3, sit 4, sniff 5, flat 6.
const CAT = (() => {
  const body = (leg, head) => {
    const g = grid(14, 9), [P, H, V] = pen(g);
    H(3, 10, 4, "D"); H(2, 10, 5, "D"); H(3, 9, 6, "D"); V(1, 1, 4, "D"); P(0, 1, "D"); P(2, 4, "D");
    [[3, 9], [4, 10], [3, 9], [5, 8]][leg].forEach((x, i) => V(x, 7, 8, i % 2 ? "J" : "D"));
    if (head) { H(10, 13, 2, "D"); H(10, 13, 3, "D"); P(10, 1, "D"); P(12, 1, "D"); P(12, 2, "y"); P(13, 3, "Z"); } else { H(11, 13, 6, "D"); H(11, 13, 7, "D"); P(11, 5, "D"); P(13, 5, "D"); P(13, 6, "y"); P(13, 7, "Z"); }
    return rowsOf(g);
  };
  const sit = (() => { const g = grid(14, 9), [P, H, V] = pen(g); H(4, 9, 4, "D"); H(4, 9, 5, "D"); H(3, 9, 6, "D"); H(3, 9, 7, "D"); H(2, 9, 8, "D"); H(8, 11, 1, "D"); H(8, 11, 2, "D"); H(8, 11, 3, "D"); P(8, 0, "D"); P(11, 0, "D"); P(10, 2, "y"); P(12, 3, "Z"); V(1, 7, 8, "D"); P(0, 6, "D"); V(10, 5, 8, "J"); return rowsOf(g); })();
  const flat = (() => { const g = grid(14, 9), [P, H, V] = pen(g); H(1, 10, 6, "D"); H(0, 10, 7, "D"); H(2, 9, 8, "J"); H(10, 13, 5, "D"); H(10, 13, 6, "D"); P(10, 4, "D"); P(12, 4, "D"); P(12, 5, "y"); P(13, 6, "Z"); return rowsOf(g); })();
  return [body(0, true), body(1, true), body(2, true), body(3, true), sit, body(1, false), flat];
})();
const CAT_F = { walk: 4, sit: 4, sniff: 5, flat: 6 };

// The doorstep: 34 x 29. A porch roof over the whole width, the door on the left (a door frame, shut, or open on a dark room, with a child in it), a window on the right, a step. The lamp and the boots are separate pictures. Frames: door 0 shut, 1 open, 2 older child in the doorway, 3 younger child, 4 younger child with a bag, 5 older child with a bag; + 6 when lamps are lit; + 12 with snow.
function houseArt() {
  const mk = (door, lit, snow) => {
    const g = grid(34, 29), [P, H, V] = pen(g);
    for (let y = 0; y <= 3; y++) H(0, 33, y, y % 2 ? "J" : "N"); H(0, 33, 4, "J");
    for (let y = 5; y <= 26; y++) H(1, 32, y, "E");
    H(1, 12, 10, "F"); for (let y = 11; y <= 26; y++) { H(1, 12, y, "F"); }
    for (let y = 11; y <= 26; y++) H(2, 11, y, door ? "k" : "P");
    if (door === 0) { V(5, 12, 25, "J"); V(8, 12, 25, "J"); P(10, 19, "Y"); }
    if (door >= 1 && lit) { H(3, 10, 22, "L"); for (let y = 12; y <= 26; y++) { P(3, y, "L"); P(10, y, "L"); } for (let y = 14; y <= 26; y++) H(4, 9, y, "O"); }
    if (door === 2 || door === 5) { H(5, 8, 16, "s"); H(5, 8, 17, "s"); H(5, 8, 15, "y"); P(8, 17, "k"); for (let y = 18; y <= 26; y++) H(4, 9, y, y > 23 ? "a" : "C"); if (door === 5) { H(9, 11, 20, "W"); H(9, 11, 21, "W"); P(10, 19, "Y"); } }
    if (door === 3 || door === 4) { H(5, 7, 19, "s"); H(5, 7, 20, "s"); H(5, 7, 18, "w"); P(7, 20, "k"); for (let y = 21; y <= 26; y++) H(4, 8, y, y > 24 ? "a" : "e"); if (door === 4) { H(8, 10, 22, "W"); H(8, 10, 23, "W"); P(9, 21, "Y"); } }
    H(15, 24, 7, "F"); for (let y = 8; y <= 12; y++) H(15, 24, y, lit ? "Y" : "v"); V(19, 8, 12, "F"); H(15, 24, 10, "F");
    for (let y = 27; y <= 28; y++) H(0, 33, y, y === 27 ? "c" : "I");
    if (snow) { H(0, 33, 0, "n"); H(0, 33, 1, "n"); for (let x = 0; x <= 33; x += 3) P(x, 2, "n"); H(15, 24, 6, "n"); }
    return rowsOf(g);
  };
  const order = [];
  for (const snow of [0, 1]) for (const lit of [0, 1]) for (let d = 0; d <= 5; d++) order.push(mk(d, lit, snow));
  return order;
}
// Frame order above: (snow, lit, door) → index = door + 6 * lit + 12 * snow
const DOORS = 6, houseFrame = (door, lit, snow) => door + DOORS * lit + 2 * DOORS * snow;
const HOUSE_NOTE = { w: 34, h: 29, boots: { A: { x: 21, y: 26 }, B: { x: 15, y: 26 } }, lamp: { x: 5, y: 5 }, door: { x0: 1, x1: 12 } };
const LAMP = [[".k.", "kLk", "kLk", ".k."], [".k.", "kYk", "kYk", ".k."]];
const LITTER = ["..l..y..l.....V.l.", ".l...l.......y...l"];

// The boots, 13 x 15 and 11 x 13 with the heap above the rim. Frames: 0 dull (mud), 1 polished (a glint), 2 full; 3-5 the same with snow.
function bootArt(w, h, heap) {
  const body = h - heap, top = heap, sx = Math.round(w * 0.58);
  const mk = (state, snow) => {
    const g = grid(w, h), [P, H, V] = pen(g), leather = state ? "K" : "N";
    for (let y = top; y < h - 4; y++) H(1, sx, y, leather);
    H(0, sx + 1, top, "F"); H(0, sx + 1, top + 1, "F");
    for (let y = h - 4; y < h - 1; y++) H(1, w - 1 - (y === h - 4 ? 3 : y === h - 3 ? 1 : 0), y, leather);
    H(1, w - 1, h - 1, "a");
    if (state === 0) [[2, top + 3], [4, top + 5], [3, h - 5], [6, h - 3], [8, h - 3], [1, top], [4, top]].forEach(([x, y]) => P(x, y, "M"));
    if (state) { P(2, top + 3, "S"); P(2, top + 4, "S"); P(3, top + 3, "S"); P(w - 4, h - 3, "S"); }
    if (state === 2) {
      const A = ["....re..GGG..", "...rrrr.GBG..", ".NN.rnrrGBGYV", "NNN.rrr.GGGVY"], B = ["...re....Y.", "..rnrr.VYY.", ".NN.rr..YYV"];
      (w > 12 ? A : B).forEach((row, i) => { for (let x = 0; x < w; x++) if (row[x] && row[x] !== ".") P(x, i + (w > 12 ? 0 : 0), row[x]); });
      H(1, sx, heap - 1, "l");
    }
    if (snow) { H(0, sx + 1, top, "n"); H(w - 3, w - 1, h - 4, "n"); }
    return rowsOf(g);
  };
  return [mk(0, 0), mk(1, 0), mk(2, 0), mk(0, 1), mk(1, 1), mk(2, 1)];
}
const BAG = ["..YY.", ".YYY.", ".WWW.", "WWWWW", "WWBWW", ".WWW."];
const TREAT = [["..e..", ".rrr.", "rrnrr", "rrrrr", ".rrr."], ["GGGGG", "GBGBG", "BBBBB", "GBGBG", "GGGGG"], ["..V..", "VVYVV", "VYYYV", "VVYVV", "..V.."]];
const nkFrames = (frames, rel = true) => snowTop(frames, { rel });

const ART = {
  bishop: { frames: bishopArt(0), pal: NK_PAL }, bishopF: { frames: bishopArt(1), pal: NK_PAL }, bishopB: { frames: bishopArt(-1), pal: NK_PAL },
  bishopSnow: { frames: nkFrames(bishopArt(0)), pal: NK_PAL, ring: false },
  rup: { frames: rupArt(0), pal: NK_PAL }, rupF: { frames: rupArt(1), pal: NK_PAL }, rupB: { frames: rupArt(-1), pal: NK_PAL },
  rupSnow: { frames: nkFrames(rupArt(0)), pal: NK_PAL, ring: false },
  kidT: { frames: kidT(kidArt(false)), pal: NK_PAL }, kidS: { frames: kidS(kidArt(true)), pal: NK_PAL },
  kidTSnow: { frames: nkFrames(kidT(kidArt(false))), pal: NK_PAL, ring: false }, kidSSnow: { frames: nkFrames(kidS(kidArt(true))), pal: NK_PAL, ring: false },
  cat: { frames: CAT, pal: NK_PAL },
  house: { frames: houseArt(), pal: NK_PAL },
  lamp: { frames: LAMP, pal: NK_PAL },
  litter: { frames: [LITTER], pal: NK_PAL },
  bootA: { frames: bootArt(13, 15, 4), pal: NK_PAL }, bootB: { frames: bootArt(11, 13, 3), pal: NK_PAL },
  bag: { frames: [BAG], pal: NK_PAL }, treat: { frames: TREAT, pal: NK_PAL },
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests check it)
const DULL = 0, POLISHED = 1, FULL = 2, EMPTIED = 3, AWAY = 4; // a boot's state; one way only, dull > polished > full > emptied
const SCENES = ["cat", "look", "polish", "fill", "watch", "find", "visit", "farewell"];
const CAST = { cat: ["cat"], look: ["kid"], polish: ["kid", "kid2"], fill: ["cat"], watch: ["cat"], find: ["kid", "kid2"], visit: ["bishop", "rup", "kid", "kid2"], farewell: ["bishop", "rup", "kid"] };
// seen: what the date has seen on this card ({ a, b } the boots polished, filled the boots full)
function plan(ctx, seen = {}) {
  const c = cell(ctx), lamp = lampsLit(ctx), snow = ctx.family === "snow";
  const mk = (scene, boots, o = {}) => ({ scene, boots, lamp, cast: CAST[scene], ...o });
  if (ctx.part === "lead") {
    if (c >= 4) return mk("polish", [seen.a ? POLISHED : DULL, seen.b ? POLISHED : DULL], { rub: !!(seen.a && seen.b) });
    return mk(c <= 1 ? "cat" : "look", [DULL, DULL]);
  }
  if (c === 0) return mk("fill", seen.filled ? [FULL, FULL] : [POLISHED, POLISHED], { trail: snow });
  if (c === 1) return mk("watch", [FULL, FULL], { trail: snow });
  if (c === 2) return mk("find", [FULL, FULL], { trail: snow });
  if (c === 3) return mk("visit", [FULL, FULL]);
  return mk("farewell", [EMPTIED, EMPTIED], { litter: true });
}

// ---- where everybody stands (pure)
const GAPS = { first: 4, kids: 8, bag: 6, back: 4 }, MARGIN = 12;
// The figures in a line outward from the open edge E (direction s): [{ id, w }] with the gaps before each → [{ id, x (centre), w }].
function standLine(E, s, items, gaps) {
  let edge = E;
  return items.map((it, i) => { edge += s * gaps[i]; const x = edge + (s * it.w) / 2; edge += s * it.w; return { id: it.id, x, w: it.w }; });
}
const lineWidth = (items, gaps) => items.reduce((n, it) => n + it.w, 0) + gaps.reduce((n, g) => n + g, 0);
// The two stages: with both children, and the small one with the second child in the doorway.
function stages(W) {
  return {
    full: { items: [{ id: "kid2", w: W.kid2 }, { id: "kid", w: W.kid }, { id: "bishop", w: W.bishop }, { id: "rup", w: W.rup }], gaps: [GAPS.first, GAPS.kids, GAPS.bag, GAPS.back] },
    small: { items: [{ id: "kid", w: W.kid }, { id: "bishop", w: W.bishop }, { id: "rup", w: W.rup }], gaps: [GAPS.first, GAPS.bag, GAPS.back] },
  };
}
// The side of a box on a card with room for `need` px, the kept side first: 1 right, -1 left, 0 none.
function pickSide(box, card, need, keep) {
  const room = { 1: card.r - MARGIN - (box.x + box.w), "-1": box.x - (card.l + MARGIN) };
  const order = keep ? [keep, -keep] : Math.random() < 0.5 ? [1, -1] : [-1, 1];
  return order.find((s) => room[s] >= need) || 0;
}
// The stage beside a box: the one kept for the date ({ s, full }) while it still fits; else the full
// stage on either side, and the small one only where neither side holds the full one. → { s, full } or null.
function chooseStage(box, card, W, keep) {
  const ST = stages(W), need = (k) => lineWidth(ST[k].items, ST[k].gaps), fits = (k, s) => pickSide(box, card, need(k), s) === s;
  if (keep && keep.s && fits(keep.full ? "full" : "small", keep.s)) return { s: keep.s, full: !!keep.full };
  const order = keep && keep.s ? [keep.s, -keep.s] : Math.random() < 0.5 ? [1, -1] : [-1, 1];
  for (const k of ["full", "small"]) for (const s of order) if (fits(k, s)) return { s, full: k === "full" };
  return null;
}
// Every spot the scenes use, outward from the open edge E: the visit's line, the find's two children
// (one child's width apart on either stage), the child at the door, the last rub at the boot on the
// step, and per boot (a, b) where it is set down for polishing and where the child stands to rub it.
function spotsOf(E, s, W, full) {
  const ST = stages(W), L = full ? ST.full : ST.small, at = (items, gaps) => Object.fromEntries(standLine(E, s, items, gaps).map((q) => [q.id, q.x]));
  const boot = (w) => { const x = E + s * (GAPS.first + w / 2); return { boot: x, kid: x + s * (w / 2 + 8) }; };
  return {
    line: at(L.items, L.gaps),
    find: at([{ id: "kid2", w: W.kid2 }, { id: "kid", w: W.kid }], [GAPS.first, GAPS.kids]),
    near: E + (s * (GAPS.first + W.kid)) / 2,
    rub: E + s * (W.kid / 2 - 2),
    polish: [boot(W.bootA), boot(W.bootB)],
  };
}

// The way in along the cards: St Nicholas and his helper walk along the card nearest the stage's far
// end (never the doorstep's own), hop onto the stage at `far` and walk on to the door; they leave the
// same way. The leg on that card ends where it is nearest `far` and starts up to WAY.walk px before,
// in the stage's walking direction (-s) where that card has room, else the other way. Cards with less
// than `tall` px above them, too far off, or with under WAY.min px to walk are not used.
// → { c, x0, x1, y } or null (one card only, or none near: the stage's own card is walked alone).
const WAY = { walk: 150, min: 90, pad: 26, dx: 170, dy: 220 };
function wayIn(cards, home, far, y, s, tall) {
  let best = null, cost = Infinity;
  for (const c of cards || []) {
    if (c === home || (c.el && c.el === home.el) || c.room < tall) continue;
    const lo = c.l + WAY.pad, hi = c.r - WAY.pad;
    if (hi - lo < WAY.min) continue;
    const xe = Math.min(hi, Math.max(lo, far)), ye = c.top - (c.cap ? 2 : 0), dx = Math.abs(xe - far), dy = Math.abs(ye - y);
    if (dx > WAY.dx || dy > WAY.dy || (dy < 8 && dx < 24)) continue;
    const room = { 1: hi - xe, "-1": xe - lo }, d = room[s] >= WAY.min ? s : room[-s] >= WAY.min ? -s : 0;
    if (!d) continue;
    const k = Math.hypot(dx, dy) + (d === s ? 0 : 80);
    if (k < cost) { cost = k; best = { c, x0: xe + d * Math.min(WAY.walk, room[d]), x1: xe, y: ye }; }
  }
  return best;
}
// How far a walker goes on the way in to the spot x: along the way, the hop, the stage. → px.
const wayLength = (st, x) => (st.way ? Math.abs(st.way.x1 - st.way.x0) + Math.hypot(st.far - st.way.x1, st.y - st.way.y) : 0) + Math.abs(x - st.far);

// ---- sizes and places on the house
const hw = (S) => ({ kid: S.kidT.w, kid2: S.kidS.w, bishop: S.bishop.w, rup: S.rup.w, bootA: S.bootA.w, bootB: S.bootB.w });
// Pixel places in the box (open on the right; mirrored when the box opens to the left).
function geo(S) {
  const N = HOUSE_NOTE, bx = (b, sp) => ({ x: b.x * 2 - 0, y: (b.y + 2) * 2 + 2 - sp.h });
  return { A: bx(N.boots.A, S.bootA), B: bx(N.boots.B, S.bootB), lamp: { x: (N.lamp.x + 1) * 2 - 2, y: (N.lamp.y + 1) * 2 }, door: { x: (N.door.x0 + 1) * 2, w: (N.door.x1 - N.door.x0) * 2 }, litter: { x: 14 * 2, y: (27 + 1) * 2 } };
}
const bootFrame = (state, snow) => Math.min(state === EMPTIED ? 1 : state, 2) + (snow ? 3 : 0);

// ---- what the weather changes (pure)
function weatherOf(ctx) {
  const f = ctx.family;
  return { rain: f === "rain" || f === "storm", snow: f === "snow", fog: f === "fog", wind: windOf(ctx) >= 2, storm: f === "storm", hot: ctx.band === "hot", frost: ctx.band === "freezing" };
}
// A child's umbrella (the shared one, 38 x 38 px with its ring) is held in the back hand, which no pose
// moves: pinned at UMB.pin of the child's box, its canopy is seen from UMB.x0 to UMB.x1 across and
// UMB.y0 to UMB.y1 down from the pin. It stays only where that canopy, turned either way at the
// child's spot, touches no other figure at its spot (all on one foot line, boxes less their ring).
const UMB = { pin: [-12, -16], x0: 2, x1: 36, y0: 2, y1: 14 };
function umbrellaFits(me, others) {
  const l = me.x - me.w / 2 + UMB.pin[0] + UMB.x0, r = me.x - me.w / 2 + UMB.pin[0] + UMB.x1;
  const x0 = Math.min(l, 2 * me.x - r), x1 = Math.max(r, 2 * me.x - l), y0 = -me.h + UMB.pin[1] + UMB.y0, y1 = -me.h + UMB.pin[1] + UMB.y1;
  return others.every((o) => !(x0 < o.x + o.w / 2 - 2 && x1 > o.x - o.w / 2 + 2 && y0 < -2 && y1 > -o.h + 2));
}
const noUmbrella = (look) => (look.acc === "umbrella" ? { ...look, acc: null } : look);

// ---- the doorstep decoration
function doorstep(run, ctx, p, D) {
  if (run.nkHouse !== undefined) return run.nkHouse;
  const S = sprites(), cards = DECOR.forPass(run.owner), need = S.house.w + lineWidth(...(([x]) => [x.items, x.gaps])([stages(hw(S)).small])) + 2 * MARGIN;
  const c = pickCard(cards, need, { room: 70, tall: 60, avoid: run.nkAvoid || [] }) || null;
  run.nkCard = c ? c.el : null;
  if (!c) return (run.nkHouse = null);
  const G = geo(S), flip = D.stage ? D.stage.s < 0 : Math.random() < 0.5;
  run.nkHouse = run.decorate({
    id: "doorstep", zone: "top-left", w: S.house.w, h: S.house.h, inset: 14, sink: 2, data: { door: 0, s: p.boots.slice(), litter: !!p.litter, flip },
    pick: (list) => list.filter((k) => k.el === run.nkCard),
    grow: (b) => settleIn(run, b),
    draw(box) {
      const d = box.data, lit = lampsLit(box.ctx) ? 1 : 0, snow = box.ctx.family === "snow" ? 1 : 0, X = (x, w) => (d.flip ? box.w - x - w : x), o = { flip: d.flip };
      const [a, b] = d.s;
      let html = frameHtml(S.house, houseFrame(d.door, lit, snow), 0, 0, { ...o, attrs: `data-door="${d.door}"` });
      if (b !== AWAY) html += frameHtml(S.bootB, bootFrame(b, snow), X(G.B.x, S.bootB.w), G.B.y, { ...o, attrs: `data-boot="b" data-state="${b}"` });
      if (a !== AWAY) html += frameHtml(S.bootA, bootFrame(a, snow), X(G.A.x, S.bootA.w), G.A.y, { ...o, attrs: `data-boot="a" data-state="${a}"` });
      if (d.litter) html += frameHtml(S.litter, 0, X(G.litter.x, S.litter.w), G.litter.y, o);
      html += (lit ? steadyGlowHtml(34, X(G.lamp.x, S.lamp.w) + S.lamp.w / 2, G.lamp.y + 12, { opacity: 0.6 }) : "") + frameHtml(S.lamp, lit, X(G.lamp.x, S.lamp.w), G.lamp.y, { ...o, attrs: "data-lamp" });
      box.el.innerHTML = html;
      const lamp = box.el.querySelector("[data-lamp]"), wind = windOf(box.ctx);
      if (lamp && wind >= 2) sway(lamp, wind, { origin: "50% 0%", base: `rotate(${(run.nkWind || 1) * 5}deg)`, k: 0.6 });
    },
  });
  return run.nkHouse;
}
// The doorstep's data to `data` (several fields at once) over ms, never a cut and never a dip: the box
// drawn anew fades in over the old one, which stays at full strength under it and goes once the new
// one is fully there. The house is opaque, so what the two share (house, lamp, an unchanged boot)
// never pales; only what changes (the door, a boot) turns. A call while a fade runs waits. → Promise.
function houseTo(run, data, ms = 300) {
  const d = propLive(run.nkHouse);
  if (!d) return Promise.resolve(true);
  if (d.fading) return d.fading.then(() => houseTo(run, data, ms));
  const same = (a, b) => (Array.isArray(a) ? a.join() === b.join() : a === b), diff = Object.keys(data).filter((k) => !same(d.data[k], data[k]));
  if (!diff.length) return Promise.resolve(true);
  const old = new Map([...d.boxes].map(([c, b]) => [c, b.el])), fades = [];
  for (const k of diff) d.data[k] = data[k];
  DECOR.redraw(d);
  for (const [c, b] of DECOR.state === "shown" ? d.boxes : []) {
    const e = old.get(c);
    if (!e || e === b.el) continue;
    d.g.insertBefore(e, b.el);
    fades.push(run.fx(b.el, [{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: "ease-in-out", fill: "backwards" }).finished);
  }
  const done = () => { d.fading = null; for (const e of old.values()) if (![...d.boxes.values()].some((b) => b.el === e)) e.remove(); return !d.dead && !run.dead; };
  return (d.fading = Promise.all(fades).then(done, done));
}
// Wait (up to ms) until the doorstep has its box on the card.
async function boxed(run, ms) {
  for (let t = 0; propLive(run.nkHouse) && !firstBox(run.nkHouse) && t < ms; t += 100) if (!(await run.sleep(100))) return false;
  return true;
}
// The doorstep only where a stage fits beside it, with a walk in along the cards (a way from the next
// card, or WAY.min px on its own card before the helper's spot): else it leaves and comes on another card
// (once; there a stage that fits is kept), else the window plays on the bottom edge without it (never
// the boots twice). → false once the run ended.
const walkOk = (st) => !!st && (!!st.way || Math.abs(st.far - st.line.rup) >= WAY.min);
async function placeHouse(run, ctx, p, D) {
  if (run.nkHouse && run.nkHouse.dead && !run.nkHouse.leaving) run.nkHouse = null; // not drawn (the show is not due): the bottom edge
  for (let n = 0; ; n++) {
    if (!(await boxed(run, 1500))) return false;
    const st = propLive(run.nkHouse) ? stageOn(run, D) : null;
    if (!propLive(run.nkHouse) || (st && (n || walkOk(st)))) return true;
    run.nkAvoid = [...(run.nkAvoid || []), run.nkCard];
    await DECOR.retire(run.nkHouse);
    run.nkHouse = undefined;
    if (n || !doorstep(run, ctx, p, D)) { run.nkHouse = null; return true; }
  }
}

const SCENE = {};
const all = (r) => r.every(Boolean);
// ---- the stage: the doorstep's card, or the bottom edge of the screen
// st: { mode, s (the open side), E (the open edge), y (feet), far (where figures come from), full, leg, box, c, W, and the spots of spotsOf }
function stageOn(run, D) {
  const S = sprites(), W = hw(S), house = propLive(run.nkHouse, true);
  if (house) {
    const on = propLeg(run, house, 70), box = on && on.box, pick = box && chooseStage(box, box.card, W, D.stage);
    if (!pick) return null;
    D.stage = pick;
    const { s, full } = pick, c = box.card, E = s > 0 ? box.x + box.w : box.x, far = s > 0 ? c.r - MARGIN : c.l + MARGIN;
    const way = wayIn(DECOR.forPass(run.owner), c, far, on.leg.y, s, S.bishop.h);
    return { mode: "card", s, E, y: on.leg.y, far, full, way, leg: { c, x0: far, x1: E, y: on.leg.y }, box, c, W, ...spotsOf(E, s, W, full) };
  }
  if (run.nkHouse) return null; // on its way out
  const vw = innerWidth, s = D.edge || (Math.random() < 0.5 ? 1 : -1);
  D.edge = s;
  const ax = s > 0 ? 8 + S.bootA.w / 2 : vw - 8 - S.bootA.w / 2, E = ax + s * (S.bootA.w / 2 + 2), L = stages(W).full;
  const reach = lineWidth(L.items, L.gaps) + WAY.walk, far = Math.max(-36, Math.min(vw + 36, E + s * reach));
  return { mode: "edge", s, E, y: innerHeight - 2, far, full: true, leg: null, W, ax, ...spotsOf(E, s, W, true) };
}
// One scene on that stage: the cast of castPass and the stage manager.
async function onStage(run, ctx, D, o, body) {
  const st = stageOn(run, D);
  if (!st) return false;
  run.nkSnow = ctx.family === "snow";
  if (st.mode === "card" && !(await houseTo(run, { flip: st.s < 0 }, 600))) return false;
  if (!run.calm() || run.dead) return false; // a scroll or a dialog since the play began: no cast now
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY || 1.5 : 1;
  const cfg = { side: -st.s, legs: st.leg ? (st.way ? [st.way, st.leg] : [st.leg]) : null, speed: (o.speed || 48) * k, cycle: 520 / k, stand: 5, jump: o.jump != null ? o.jump : 4 };
  return castPass(run, cfg, async (C) => body(C, st, look, k));
}

// ---- the figures
const handAt = (a, ax, ay) => ({ x: a.x + a.d * ((ax + 1) * 2 - a.w / 2), y: a.y - a.h + 2 + (ay + 1) * 2 });
const pin = (a, sp, f, ax, ay, look) => wearFrame(a.el, sp, (ax + 1) * 2 - sp.w / 2, (ay + 1) * 2 - sp.h / 2, look, f);
const windSide = (run, ctx) => (weatherOf(ctx).wind ? run.nkWind : 0);
const dressKid = (run, look, big) => (el) => LOOKS.dress(run, el, look, { umbrella: UMB.pin, strips: { snow: sprites()[big ? "kidTSnow" : "kidSSnow"] }, glow: 64, mouth: [10, 9] });
// The kid, the saint, the helper, the cat at their spots ({ id: x }) on the stage manager C. A child's
// umbrella only where it fits (umbrellaFits); a figure's sheet follows the wind for its facing.
function actors(run, ctx, C, st, look, spots, alone = false) {
  const S = sprites(), A = {}, ids = Object.keys(spots), wind = windSide(run, ctx), sp = { kid: S.kidT, kid2: S.kidS, bishop: S.bishop, rup: S.rup };
  const fig = (id) => ({ x: spots[id], w: sp[id].w, h: sp[id].h });
  const kl = (id) => (umbrellaFits(fig(id), ids.filter((j) => !alone && j !== id && sp[j]).map(fig)) ? look : noUmbrella(look));
  if (ids.includes("kid")) A.kid = C.actor(S.kidT, "kid", { dress: dressKid(run, kl("kid"), true) });
  if (ids.includes("kid2")) A.kid2 = C.actor(S.kidS, "kid2", { dress: dressKid(run, kl("kid2"), false) });
  if (ids.includes("bishop")) A.bishop = C.actor(S.bishop, "bishop", { name: "bishop", dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S.bishopSnow }, glow: 60, mouth: [22, 20] }) });
  if (ids.includes("rup")) A.rup = C.actor(S.rup, "rup", { dress: (el) => { LOOKS.dress(run, el, look, { strips: { snow: S.rupSnow }, glow: 0, mouth: [20, 13] }); if (lampsLit(ctx)) { pin({ el: { fl: el.fl }, w: S.rup.w }, S.lamp, 1, RUP_LANTERN[0], RUP_LANTERN[1], "lantern"); run.glow(el.fl, 84, (RUP_LANTERN[0] + 1) * 2, (RUP_LANTERN[1] + 1) * 2); } } });
  if (ids.includes("cat")) A.cat = C.actor(S.cat, "cat", { n: 4, cycle: 560 });
  A.wind = wind;
  return A;
}
const pickSpots = (spots, ids) => Object.fromEntries(ids.map((id) => [id, spots[id]]));
// A pose with the sheet that streams the right way for its facing.
function turn(run, C, A, key, a, f, d) {
  if (A.wind && (key === "bishop" || key === "rup")) { const S = sprites(), name = key === "bishop" ? "bishop" : "rup", w = A.wind * d > 0 ? name + "F" : name + "B"; if (a.sheet !== w) { C.swap(a, S[w]); a.sheet = w; } }
  C.pose(a, f, d);
}
const bobs = (run, a, n = 2) => bob(run, a, Array.from({ length: n * 2 + 1 }, (_, i) => (i % 2 ? -3 : 0)), n * 480);
// A bag held up comes down with the arm: held at the front hand of the stand and walk frames.
const carry = (a) => { const el = a.el.querySelector('[data-look="bag"]'), sp = sprites().bag, cb = a.sp === sprites().kidT ? 10 : 8; if (el) Object.assign(el.style, { left: `${22 - sp.w / 2}px`, top: `${cb * 2 - sp.h / 2}px` }); };
const fadeKf = (C, a, o0, o1) => [{ ...C.at(a, a.x, a.y), opacity: o0 }, { ...C.at(a, a.x, a.y), opacity: o1 }];
// A walker comes into view as it walks the first FADE px of its way (placed, posed and at opacity 0
// before), and goes out of view as it walks the last FADE px: at its walking pace, never a jump.
const FADE = 30;
async function walkOn(C, g, a, x1, speed) {
  const x0 = a.x, f = Math.min(FADE, Math.abs(x1 - x0)), xm = x0 + Math.sign(x1 - x0) * f;
  a.x = xm;
  if (!(await C.move(a.el, [{ ...C.at(a, x0, a.y), opacity: 0 }, { ...C.at(a, xm, a.y), opacity: 1 }], Math.max(350, (f / speed) * 1000)))) return false;
  return Math.abs(x1 - xm) > 1 ? C.walk(a, g, x1, speed) : true;
}
async function walkOff(C, g, a, x1, speed) {
  const x0 = a.x, dir = Math.sign(x1 - x0) || a.d, f = Math.min(FADE, Math.abs(x1 - x0)), xm = x1 - dir * f;
  if (Math.abs(xm - x0) > 1 && !(await C.walk(a, g, xm, speed))) return false;
  C.pose(a, -1, dir);
  a.x = x1;
  return C.move(a.el, [{ ...C.at(a, xm, a.y), opacity: 1 }, { ...C.at(a, x1, a.y), opacity: 0 }], Math.max(300, (f / speed) * 1000));
}

// ---- the doorway and the boots
const doorTo = (run, st, f, ms = 300) => (st.mode === "card" ? houseTo(run, { door: f }, ms) : Promise.resolve(true));
// A boot's state on the stage (a, b: 0 and 1); the edge version has the boots as actors.
function setBoot(run, st, i, state) {
  if (st.mode === "card") { const s = run.nkHouse.data.s.slice(); s[i] = state; setDecor(run.nkHouse, "s", s); } else if (st.boots) { const b = st.boots[i], snow = run.nkSnow; b.el.style.opacity = state === AWAY ? "0" : "1"; if (state !== AWAY) st.C.pose(b, bootFrame(state, snow), st.s); }
}
// The same by a cross-fade (never a cut): the card's both boots as one, or one boot.
async function fadeBoots(run, st, C, states, ms) {
  if (st.mode === "card") return houseTo(run, { s: states.slice() }, ms);
  const S = sprites();
  const jobs = st.boots.map((b, i) => {
    const sp = i ? S.bootB : S.bootA, ghost = C.actor(sp, `ghost${i}`);
    C.place(ghost, b.x, b.y, st.s); C.pose(ghost, bootFrame(states[i], run.nkSnow), st.s); ghost.el.style.opacity = "0";
    return C.move(ghost.el, [{ ...C.at(ghost, ghost.x, ghost.y), opacity: 0 }, { ...C.at(ghost, ghost.x, ghost.y), opacity: 1 }], ms, "ease-in-out").then((ok) => { if (ok) setBoot(run, st, i, states[i]); ghost.el.remove(); return ok; });
  });
  return (await Promise.all(jobs)).every(Boolean);
}
// The boots on the bottom edge: a, b as actors (no doorstep there).
function edgeBoots(run, C, st, states) {
  const S = sprites(), snow = !!run.nkSnow;
  st.C = C;
  st.boots = [S.bootA, S.bootB].map((sp, i) => {
    const b = C.actor(sp, i ? "boot-b" : "boot-a"), x = i ? st.ax - st.s * 14 : st.ax;
    C.place(b, x, st.y, st.s); C.pose(b, bootFrame(states[i], snow), st.s);
    if (states[i] === AWAY) b.el.style.opacity = "0";
    return b;
  });
  // B stands behind A: drawn first
  st.boots[1].el.parentNode.insertBefore(st.boots[1].el, st.boots[0].el);
}
const bootSp = (i) => (i ? sprites().bootB : sprites().bootA);
// Where a boot stands (its bottom centre, as C.toss takes it), and the middle of its top, in the viewport.
function bootFoot(run, st, i) {
  if (st.mode === "edge") { const b = st.boots[i]; return { x: b.x, y: b.y + 2 }; }
  const S = sprites(), G = geo(S), sp = bootSp(i), p = i ? G.B : G.A, box = firstBox(run.nkHouse) || st.box, X = st.s > 0 ? p.x + sp.w / 2 : box.w - p.x - sp.w / 2;
  return { x: box.x + X, y: box.y + p.y + sp.h };
}
const bootPt = (run, st, i) => { const f = bootFoot(run, st, i); return { x: f.x, y: f.y - bootSp(i).h + 12 }; };

// A child comes out at the door: the door opens, the child is seen in the doorway, then steps out
// (the doorway empties as the figure fades in just outside the box) and walks to its spot. On the
// edge it fades in at the boots. Its STOP ends the scene.
async function kidOut(run, C, st, a, who, spot) {
  C.place(a, st.near, st.y, st.s); C.pose(a, 5, st.s); a.el.style.opacity = "0";
  if (st.mode === "card") {
    const f = who === "kid" ? 2 : 3, d = run.nkHouse.data.door;
    if (d !== f) {
      if (d !== 1) { await $(doorTo(run, st, 1)); await $(C.wait(150)); }
      await $(doorTo(run, st, f)); await $(C.wait(600));
    }
    await $(Promise.all([doorTo(run, st, 1), C.move(a.el, fadeKf(C, a, 0, 1), 300)]).then(all));
  } else await $(C.move(a.el, fadeKf(C, a, 0, 1), 350));
  if (Math.abs(spot - a.x) > 2) await $(C.walk(a, st.leg, spot));
  C.pose(a, 5, st.s);
}
// A child goes in: back to the door, into the doorway (with its bag if it has one), inside, and the
// door shuts once nobody is out (o.shut false: another child is still out).
async function kidIn(run, C, st, a, who, o = {}) {
  if (Math.abs(a.x - st.near) > 2) await $(C.walk(a, st.leg, st.near));
  C.pose(a, 5, -st.s);
  const f = who === "kid" ? (o.bag ? 5 : 2) : o.bag ? 4 : 3;
  await $(Promise.all([doorTo(run, st, f), C.move(a.el, fadeKf(C, a, 1, 0), 300)]).then(all));
  if (st.mode !== "card") return;
  await $(C.wait(600)); await $(doorTo(run, st, 1));
  if (o.shut !== false) { await $(C.wait(200)); await $(doorTo(run, st, 0)); }
}
// The footprints in the snow cap, from the card's far end to the step (gradual: one step at a time).
function trail(run, st, gradual) {
  if (st.mode !== "card") return;
  for (let i = 0; i <= 8; i++) {
    const x = st.far + (st.E + st.s * 6 - st.far) * (i / 8), step = () => { for (const dx of [-3, 0, 3]) CAPS.dent(st.c, x + dx); };
    if (gradual) run.later(i * 260, step); else step();
  }
}

// ---- the cat and the cat's boots
// The cat comes along, stops beside the boots (never on them) and goes on, with `at(C, A, st)` for what
// happens while it sits there. In snow the footprints of the night are there from the start, except
// on the fill's first play, where they come with the filling.
async function catScene(run, ctx, p, D, at) {
  return onStage(run, ctx, D, { speed: 40, jump: 1 }, async (C, st, look) => {
    const S = sprites(), x = st.E + (st.s * (GAPS.first + S.cat.w)) / 2, A = actors(run, ctx, C, st, look, { cat: x }), a = A.cat;
    if (st.mode === "edge") edgeBoots(run, C, st, p.boots);
    if (p.trail && !(p.scene === "fill" && p.boots[0] !== FULL)) trail(run, st, false);
    C.place(a, st.far, st.y, -st.s); C.pose(a, -1, -st.s); a.el.style.opacity = "0";
    await $(walkOn(C, st.leg, a, x, 40));
    C.pose(a, CAT_F.sniff, -st.s); await $(C.wait(1800));
    C.pose(a, weatherOf(ctx).hot ? CAT_F.flat : CAT_F.sit, -st.s);
    await $(C.wait(1000));
    await at(C, A, st);
    await $(C.wait(1800));
    C.pose(a, -1, st.s);
    await $(walkOff(C, st.leg, a, st.far, 40));
  });
}
SCENE.cat = (run, ctx, p, D) => catScene(run, ctx, p, D, async () => {});
SCENE.watch = SCENE.cat;
// The small hours of the 6th: the boots fill, slowly and unseen; in snow the footprints come with them.
SCENE.fill = (run, ctx, p, D) => catScene(run, ctx, p, D, async (C, A, st) => {
  if (p.boots[0] === FULL) return;
  if (p.trail) trail(run, st, true);
  for (let i = 0; i < 4; i++) puff(run, st.E - st.s * 20, st.y - 36, { n: 3, spread: 30, colour: i % 2 ? "#fff3b0" : "#f2c443", ms: 900 });
  await $(fadeBoots(run, st, C, [FULL, FULL], 2600));
  diaryMark(D, "filled"); // the full picture is on
});

// ---- the 5th: a child looks at the boots and the sky
SCENE.look = (run, ctx, p, D) => onStage(run, ctx, D, {}, async (C, st, look) => {
  const A = actors(run, ctx, C, st, look, { kid: st.near }), a = A.kid;
  if (st.mode === "edge") edgeBoots(run, C, st, p.boots);
  await kidOut(run, C, st, a, "kid", st.near);
  C.pose(a, 5, -st.s); await $(C.wait(1500));
  C.pose(a, KID.up, st.s); bobs(run, a, 1); await $(C.wait(1800));
  C.pose(a, 5, -st.s); await $(C.wait(900));
  await kidIn(run, C, st, a, "kid");
});

// ---- the evening of the 5th: the boots are polished
const SHINE = (run, x, y) => { puff(run, x, y, { n: 5, spread: 22, colour: "#f2c443", ms: 600 }); puff(run, x, y, { n: 3, spread: 16, colour: "#fff3b0", ms: 600 }); };
// A child takes a dull boot off the step and sets it on the ground just outside, rubs it with the
// cloth (the cloth at the boot's toe, the child beside it, nothing in front of either), the boot
// cross-fades to shining (marked as seen then), and the child sets it back on the step.
SCENE.polish = (run, ctx, p, D) => onStage(run, ctx, D, {}, async (C, st, look) => {
  const snow = run.nkSnow, A = actors(run, ctx, C, st, look, p.rub ? { kid: st.rub } : { kid: st.polish[0].kid, kid2: st.polish[1].kid }, true); // one child out at a time
  if (st.mode === "edge") edgeBoots(run, C, st, p.boots);
  const rubs = async (a, ms, mud) => {
    for (let t = 0; t < ms; t += 320) { C.pose(a, t % 640 ? KID.rub2 : KID.rub, -st.s); if (mud && t % 960 === 0) puff(run, mud.x, mud.y, { n: 2, spread: 10, colour: "#6b5a47", ms: 500 }); await $(C.wait(320)); }
  };
  if (p.rub) { // both shine already: a last rub at the boot on the step, a look up
    await kidOut(run, C, st, A.kid, "kid", st.rub);
    await rubs(A.kid, 2400, null);
    const pt = bootPt(run, st, 0); SHINE(run, pt.x, pt.y - 2);
    C.pose(A.kid, KID.up, st.s); bobs(run, A.kid, 1); await $(C.wait(1700));
    await kidIn(run, C, st, A.kid, "kid");
    return;
  }
  for (const i of [0, 1]) {
    if (p.boots[i] !== DULL) continue;
    const a = i ? A.kid2 : A.kid, who = i ? "kid2" : "kid", sp = bootSp(i), at = st.polish[i], ground = { x: at.boot, y: st.y + 2 };
    await kidOut(run, C, st, a, who, at.kid);
    C.pose(a, KID.out, -st.s); await $(C.wait(300));
    const from = bootFoot(run, st, i);
    setBoot(run, st, i, AWAY);
    await $(C.toss(sp, bootFrame(DULL, snow), from, ground, 16, 650));
    const dull = C.actor(sp, `polish-${i ? "b" : "a"}`); C.place(dull, at.boot, st.y, st.s); C.pose(dull, bootFrame(DULL, snow), st.s);
    await rubs(a, 3600, { x: at.boot, y: st.y - 16 });
    const clean = C.actor(sp, `polish-${i ? "b" : "a"}`); C.place(clean, at.boot, st.y, st.s); C.pose(clean, bootFrame(POLISHED, snow), st.s); clean.el.style.opacity = "0";
    await $(C.move(clean.el, fadeKf(C, clean, 0, 1), 700));
    dull.el.remove();
    diaryMark(D, i ? "b" : "a"); // the boot is seen shining
    SHINE(run, at.boot, st.y - 20);
    C.pose(a, 5, -st.s); await $(C.wait(600));
    C.pose(a, KID.out, -st.s);
    clean.el.remove();
    await $(C.toss(sp, bootFrame(POLISHED, snow), ground, from, 16, 600));
    setBoot(run, st, i, POLISHED);
    SHINE(run, from.x, from.y - sp.h + 8);
    C.pose(a, 5, st.s); await $(C.wait(700));
    await kidIn(run, C, st, a, who);
  }
});

// ---- the morning of the 6th: the children find the boots full
SCENE.find = (run, ctx, p, D) => onStage(run, ctx, D, {}, async (C, st, look) => {
  if (p.trail) trail(run, st, false);
  const S = sprites(), f = st.find, A = actors(run, ctx, C, st, look, { kid: f.kid, kid2: f.kid2 });
  if (st.mode === "edge") edgeBoots(run, C, st, p.boots);
  await kidOut(run, C, st, A.kid, "kid", f.kid);
  await kidOut(run, C, st, A.kid2, "kid2", f.kid2);
  const lift = async (a, i, fr) => {
    C.pose(a, KID.up, st.s);
    const from = bootPt(run, st, i), hand = handAt(a, KID_HAND.up[0], KID_HAND.up[1] - 3);
    await $(C.toss(S.treat, fr, from, hand, 18, 520, { mid: true, keep: false }));
    const held = pin(a, S.treat, fr, KID_HAND.up[0], KID_HAND.up[1] - 3, "treat");
    bobs(run, a, 1); await $(C.wait(1500));
    held.remove();
    await $(C.toss(S.treat, fr, hand, from, 18, 520, { mid: true }));
    C.pose(a, 5, st.s);
  };
  await lift(A.kid2, 0, 0); await lift(A.kid, 1, 1);
  await $(C.wait(500));
  await kidIn(run, C, st, A.kid2, "kid2", { shut: false });
  await kidIn(run, C, st, A.kid, "kid");
});

// ---- the afternoon of the 6th: St Nicholas comes to the door
// A bag's way: out of the basket into the helper's hand, to the saint's, to a child's.
async function bagTo(run, C, st, A, to, ms = 560) {
  const S = sprites(), at = (a, pt) => handAt(a, pt[0], pt[1]);
  turn(run, C, A, "rup", A.rup, RUP.reach, -st.s); await $(C.wait(500));
  await $(C.toss(S.bag, 0, at(A.rup, RUP_HAND.basket), at(A.rup, RUP_HAND.give), 14, 450, { mid: true }));
  turn(run, C, A, "rup", A.rup, RUP.give, -st.s);
  const b1 = pin(A.rup, S.bag, 0, RUP_HAND.give[0] + 1, RUP_HAND.give[1] - 2, "bag");
  await $(C.wait(350));
  turn(run, C, A, "bishop", A.bishop, BISHOP.stand, -st.s); await $(C.wait(450));
  turn(run, C, A, "bishop", A.bishop, BISHOP.give, -st.s); await $(C.wait(300));
  b1.remove();
  await $(C.toss(S.bag, 0, at(A.rup, RUP_HAND.give), at(A.bishop, BISHOP_HAND.give), 12, ms, { mid: true }));
  const b2 = pin(A.bishop, S.bag, 0, BISHOP_HAND.give[0] + 1, BISHOP_HAND.give[1] - 2, "bag");
  await $(C.wait(300));
  b2.remove();
  const kid = to === "kid2" ? A.kid2 : A.kid;
  C.pose(kid, KID.up, st.s);
  await $(C.toss(S.bag, 0, at(A.bishop, BISHOP_HAND.give), at(kid, KID_HAND.up), 12, ms, { mid: true }));
  turn(run, C, A, "rup", A.rup, RUP.stand, -st.s);
  return pin(kid, S.bag, 0, KID_HAND.up[0] + 1, KID_HAND.up[1] - 2, "bag");
}
// He and his helper come along the cards (stageOn's way: the next card, a hop onto the doorstep's card
// at its far end, on to the door; without a way from that far end), he first, the helper a step
// behind; they leave the same way at walking pace, the helper first, so that neither walks into the other.
const hopLift = (x0, y0, x1, y1) => 24 + Math.abs(x1 - x0) * 0.15 + Math.max(0, y0 - y1) * 0.3;
async function arrive(run, C, st, A, key, x, speed) {
  const a = A[key], w = st.way;
  if (!w) { C.place(a, st.far, st.y, -st.s); turn(run, C, A, key, a, -1, -st.s); a.el.style.opacity = "0"; return walkOn(C, st.leg, a, x, speed); }
  const d = Math.sign(w.x1 - w.x0) || -st.s;
  C.place(a, w.x0, w.y, d); turn(run, C, A, key, a, -1, d); a.el.style.opacity = "0";
  if (!(await walkOn(C, w, a, w.x1, speed))) return false;
  if (!(await C.jump(a, st.far, st.y, hopLift(w.x1, w.y, st.far, st.y), 4))) return false;
  C.land(a, st.leg);
  turn(run, C, A, key, a, -1, -st.s);
  return Math.abs(x - a.x) > 1 ? C.walk(a, st.leg, x, speed) : true;
}
async function walkAway(run, C, st, A, key, speed) {
  const a = A[key], w = st.way;
  turn(run, C, A, key, a, -1, st.s);
  if (!w) return walkOff(C, st.leg, a, st.far, speed);
  if (Math.abs(st.far - a.x) > 1 && !(await C.walk(a, st.leg, st.far, speed))) return false;
  if (!(await C.jump(a, w.x1, w.y, hopLift(st.far, st.y, w.x1, w.y), 4))) return false;
  C.land(a, w);
  turn(run, C, A, key, a, -1, Math.sign(w.x0 - w.x1) || st.s);
  return walkOff(C, w, a, w.x0, speed);
}
// The helper's step behind: longer where both hop, so that he lands only once the saint has walked on.
const behind = (st, k) => (st.way ? 2000 : 1300) / k;
async function walkOnBoth(run, C, st, A, k) {
  await $(Promise.all([arrive(run, C, st, A, "bishop", st.line.bishop, 46 * k), C.wait(behind(st, k)).then((ok) => ok && arrive(run, C, st, A, "rup", st.line.rup, 46 * k))]).then(all));
}
async function walkOffBoth(run, C, st, A, k) {
  turn(run, C, A, "bishop", A.bishop, -1, st.s); turn(run, C, A, "rup", A.rup, -1, st.s);
  await $(Promise.all([walkAway(run, C, st, A, "rup", 46 * k), (st.way ? C.wait(1100 / k) : Promise.resolve(true)).then((ok) => ok && walkAway(run, C, st, A, "bishop", 46 * k))]).then(all));
}
SCENE.visit = (run, ctx, p, D) => onStage(run, ctx, D, { speed: 46 }, async (C, st, look, k) => {
  const S = sprites(), L = st.line, A = actors(run, ctx, C, st, look, pickSpots(L, ["kid", "kid2", "bishop", "rup"].filter((id) => st.full || id !== "kid2")));
  if (st.mode === "edge") edgeBoots(run, C, st, p.boots);
  // 1. he comes to the door, the helper a step behind
  await walkOnBoth(run, C, st, A, k);
  turn(run, C, A, "bishop", A.bishop, BISHOP.stand, -st.s); turn(run, C, A, "rup", A.rup, RUP.stand, -st.s);
  // 2. the children come out and stand before him (on the small stage the second watches from the doorway)
  await kidOut(run, C, st, A.kid, "kid", L.kid);
  if (st.full) await kidOut(run, C, st, A.kid2, "kid2", L.kid2); else await $(doorTo(run, st, 3));
  // 3. the question, the book open on his near arm
  turn(run, C, A, "bishop", A.bishop, BISHOP.ask, -st.s);
  for (const a of [A.kid, A.kid2].filter(Boolean)) bobs(run, a, 2);
  await $(C.wait(2400));
  turn(run, C, A, "bishop", A.bishop, BISHOP.stand, -st.s); await $(C.wait(400));
  // 4. a bag for each child: the first is passed on to the younger one, the second stays with the older
  const bag1 = await bagTo(run, C, st, A, "kid");
  C.pose(A.kid, KID.out, -st.s);
  bag1.remove();
  if (st.full) {
    await $(C.toss(S.bag, 0, handAt(A.kid, KID_HAND.out[0], KID_HAND.out[1]), handAt(A.kid2, KID_HAND.up[0], KID_HAND.up[1]), 10, 560, { mid: true }));
    C.pose(A.kid2, KID.up, st.s); C.pose(A.kid, 5, st.s);
    pin(A.kid2, S.bag, 0, KID_HAND.up[0] + 1, KID_HAND.up[1] - 2, "bag");
    await $(C.wait(300));
  } else {
    const box = firstBox(run.nkHouse) || st.box, door = { x: box.x + (st.s > 0 ? 20 : box.w - 20), y: box.y + 47 };
    const el = await C.toss(S.bag, 0, handAt(A.kid, KID_HAND.out[0], KID_HAND.out[1]), door, 10, 560, { mid: true, keep: true });
    if (!el) await $(false);
    C.pose(A.kid, 5, st.s);
    await $(doorTo(run, st, 4)); el.remove();
    await $(C.wait(1500));
  }
  await bagTo(run, C, st, A, "kid");
  await $(C.wait(600));
  // 5. he raises his hand; the children hold their bags up
  turn(run, C, A, "bishop", A.bishop, BISHOP.wave, -st.s);
  for (const a of [A.kid, A.kid2].filter(Boolean)) { C.pose(a, KID.up, st.s); bobs(run, a, 1); }
  await $(C.wait(1500));
  // 6. he walks on with his helper; the children take their bags in
  for (const a of [A.kid, A.kid2].filter(Boolean)) { C.pose(a, 5, st.s); carry(a); }
  await walkOffBoth(run, C, st, A, k);
  if (st.full) await kidIn(run, C, st, A.kid2, "kid2", { bag: true, shut: false });
  else { await $(doorTo(run, st, 1)); await $(C.wait(300)); }
  await kidIn(run, C, st, A.kid, "kid", { bag: true });
});

// ---- dusk and evening of the 6th: the boots are empty, he walks on
SCENE.farewell = (run, ctx, p, D) => onStage(run, ctx, D, { speed: 46 }, async (C, st, look, k) => {
  const A = actors(run, ctx, C, st, look, pickSpots(st.line, ["kid", "bishop", "rup"]));
  if (st.mode === "edge") edgeBoots(run, C, st, p.boots);
  await kidOut(run, C, st, A.kid, "kid", st.line.kid);
  await walkOnBoth(run, C, st, A, k);
  turn(run, C, A, "bishop", A.bishop, BISHOP.wave, -st.s); turn(run, C, A, "rup", A.rup, RUP.stand, -st.s);
  C.pose(A.kid, KID.wave, st.s);
  await $(C.wait(2200));
  await walkOffBoth(run, C, st, A, k);
  C.pose(A.kid, 5, -st.s);
  await kidIn(run, C, st, A.kid, "kid");
});

// ---- one sequence: the doorstep brought to the plan's state (a fade), then one scene
async function play(run, ctx) {
  const D = diaryOf(run, "nkDate", {}), p = plan(ctx, D.st);
  run.nkWind = run.nkWind || (Math.random() < 0.5 ? -1 : 1);
  doorstep(run, ctx, p, D);
  if (!(await run.settle(1500))) return;
  if (!(await placeHouse(run, ctx, p, D))) return;
  if (!(await houseTo(run, { s: p.boots.slice(), litter: !!p.litter, door: 0 }, 900))) return;
  await SCENE[p.scene](run, ctx, p, D);
  await run.sleep(900);
}

defineSeason({
  id: "nikolaus-de",
  name: "Nikolaus",
  since: "0.3.3",
  aka: ["Nikolaustag", "Nikolausstiefel"],
  cultures: ["germany"],
  date: DATE.fixed(12, 6),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "St Nicholas", select: '[data-sf-actor="bishop"]' },
    decor: { name: "the doorstep", id: "doorstep", min: 1 },
  },
  internals: { ART, SCENES, CAST, plan, wayIn, wayLength, WAY, standLine, lineWidth, stages, pickSide, chooseStage, spotsOf, umbrellaFits, weatherOf, bootFrame, houseFrame, geo, sprites, DULL, POLISHED, FULL, EMPTIED, AWAY, GAPS, MARGIN, UMB, DOORS, HOUSE_NOTE },
});
} // end of the show's own code
}

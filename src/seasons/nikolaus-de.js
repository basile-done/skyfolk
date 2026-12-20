// nikolaus-de: Nikolaus, 6 December (the eve, 5 Dec: two dull boots stand at a front door and the children polish them and set them out; the day: in the night the boots fill unseen, in the morning the children find them full, in the afternoon St Nicholas in a bishop's cloak comes to the door with his helper, asks the children kindly, and gives each a small bag; at dusk and in the evening he walks on)
//
// The cards are the street of one house. Only what the research records
// (a1 to a5 of the entry "nikolaus"): the boot polished and set out on the
// evening of the 5th, full of nuts, apples, sweets and a small present in
// the morning, the saint in person in the afternoon (bishop's cloak, mitre,
// crook, a big book, a small bag for each child), his helper Knecht Ruprecht
// behind him with the basket. The saint is drawn in gold and white; the
// white beard, the cat of the small hours and the hours the research leaves
// empty are the show's own.
//
// The story, by part and phase (plan() decides; the unit tests pin it down):
//   lead, 5 Dec: the two dull boots stand at the door all day. Small hours
//     and dawn: a cat sniffs them (cat). Morning, afternoon: a child comes
//     out, looks at them and at the sky, and goes in (look). Dusk and
//     evening: a child takes a dull boot, polishes it and sets it back
//     shining, then the second child does the same (polish); once both
//     shine, each play has a child give one a last rub.
//   day, 6 Dec: small hours: the cat sits by them and they fill, slowly,
//     with nobody seen (fill); dawn: the cat by the full boots (watch);
//     morning: the children find them full and hold one thing up (find);
//     afternoon: the saint (visit); dusk and evening: the boots are empty,
//     shells on the step, and he and his helper walk on (farewell).
// Weather: LOOKS on every walker; in rain the boots stand under the porch
// roof and the children carry umbrellas where they fit between each other;
// in snow footprints lead to the step from the small hours; fog and dusk:
// the helper's lantern; wind: the cloak, the lamp and the cat's fur follow
// one wind for the window.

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
const KID = { walk: 4, jump: 4, stand: 5, rub: 6, rub2: 7, up: 8, wave: 9, out: 10 };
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
const BISHOP = { walk: 4, jump: 4, stand: 5, ask: 6, give: 7, wave: 8 };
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
    if (wind) for (let y = 12; y <= 21; y++) { const k = wind * Math.floor((y - 9) / 4), row = g[y].slice(); g[y].fill("."); row.forEach((ch, x) => { if (ch !== "." && x + k >= 0 && x + k < 16) g[y][x + k] = ch; }); }
    (pose === 4 ? [] : RUP_FEET[f]).forEach((cols) => cols.forEach((x) => { P(x, 22, "k"); P(x, 23, "k"); }));
    return rowsOf(g);
  };
  return [0, 1, 2, 3, 4, 5, "give", "reach"].map((p) => mk(p === 5 ? 1 : p));
}
const RUP = { walk: 4, jump: 4, stand: 5, give: 6, reach: 7 };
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

// The doorstep: 34 x 29. A porch roof over the whole width, the door on the left (a door frame, shut, or open on a dark room, with a child in it), a window on the right, a step. The lamp and the boots are separate pictures. Frames: door 0 shut, 1 open, 2 older child in the doorway, 3 younger child, 4 younger child with a bag; + 5 when lamps are lit; + 10 with snow.
function houseArt() {
  const mk = (door, lit, snow) => {
    const g = grid(34, 29), [P, H, V] = pen(g);
    for (let y = 0; y <= 3; y++) H(0, 33, y, y % 2 ? "J" : "N"); H(0, 33, 4, "J");
    for (let y = 5; y <= 26; y++) H(1, 32, y, "E");
    H(1, 12, 10, "F"); for (let y = 11; y <= 26; y++) { H(1, 12, y, "F"); }
    for (let y = 11; y <= 26; y++) H(2, 11, y, door ? "k" : "P");
    if (door === 0) { V(5, 12, 25, "J"); V(8, 12, 25, "J"); P(10, 19, "Y"); }
    if (door >= 1 && lit) { H(3, 10, 22, "L"); for (let y = 12; y <= 26; y++) { P(3, y, "L"); P(10, y, "L"); } for (let y = 14; y <= 26; y++) H(4, 9, y, "O"); }
    if (door === 2) { H(5, 8, 16, "s"); H(5, 8, 17, "s"); H(5, 8, 15, "y"); P(8, 17, "k"); for (let y = 18; y <= 26; y++) H(4, 9, y, y > 23 ? "a" : "C"); }
    if (door === 3 || door === 4) { H(5, 7, 19, "s"); H(5, 7, 20, "s"); H(5, 7, 18, "w"); P(7, 20, "k"); for (let y = 21; y <= 26; y++) H(4, 8, y, y > 24 ? "a" : "e"); if (door === 4) { H(8, 10, 22, "W"); H(8, 10, 23, "W"); P(9, 21, "Y"); } }
    H(15, 24, 7, "F"); for (let y = 8; y <= 12; y++) H(15, 24, y, lit ? "Y" : "v"); V(19, 8, 12, "F"); H(15, 24, 10, "F");
    for (let y = 27; y <= 28; y++) H(0, 33, y, y === 27 ? "c" : "I");
    if (snow) { H(0, 33, 0, "n"); H(0, 33, 1, "n"); for (let x = 0; x <= 33; x += 3) P(x, 2, "n"); H(15, 24, 6, "n"); }
    return rowsOf(g);
  };
  const order = [];
  for (const snow of [0, 1]) for (const lit of [0, 1]) for (let d = 0; d <= 4; d++) order.push(mk(d, lit, snow));
  return order;
}
// Frame order above: (snow, lit, door) → index = door + 5 * lit + 10 * snow
const HOUSE_NOTE = { w: 34, h: 29, roofH: 5, boots: { A: { x: 21, y: 26 }, B: { x: 15, y: 26 } }, lamp: { x: 5, y: 5 }, door: { x0: 1, x1: 12 } };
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
const CLOTH = ["FFF", "FcF"];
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
  bag: { frames: [BAG], pal: NK_PAL }, treat: { frames: TREAT, pal: NK_PAL }, cloth: { frames: [CLOTH], pal: NK_PAL, ring: false },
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

// ---- sizes and places on the house
const hw = (S) => ({ kid: S.kidT.w, kid2: S.kidS.w, bishop: S.bishop.w, rup: S.rup.w });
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
// A child's look: the umbrella only where it fits between the children.
const UMB_W = 36;
function kidLook(look, spacing) { return look.acc === "umbrella" && spacing != null && spacing < UMB_W ? { ...look, acc: null } : look; }

// ---- the doorstep decoration
function doorstep(run, ctx, p, D) {
  if (run.nkHouse !== undefined) return run.nkHouse;
  const S = sprites(), cards = DECOR.forPass(run.owner), need = S.house.w + lineWidth(...(([x]) => [x.items, x.gaps])([stages(hw(S)).small])) + 2 * MARGIN;
  const c = pickCard(cards, need, { room: 70, tall: 60 }) || null;
  run.nkCard = c ? c.el : null;
  if (!c) return (run.nkHouse = null);
  const G = geo(S), flip = D.side ? D.side < 0 : Math.random() < 0.5;
  run.nkHouse = run.decorate({
    id: "doorstep", zone: "top-left", w: S.house.w, h: S.house.h, inset: 14, sink: 2, data: { door: 0, s: p.boots.slice(), litter: !!p.litter, flip },
    pick: (list) => list.filter((k) => k.el === run.nkCard),
    grow: (b) => settleIn(run, b),
    draw(box) {
      const d = box.data, lit = lampsLit(box.ctx) ? 1 : 0, snow = box.ctx.family === "snow" ? 1 : 0, X = (x, w) => (d.flip ? box.w - x - w : x), o = { flip: d.flip };
      const [a, b] = d.s;
      let html = frameHtml(S.house, d.door + 5 * lit + 10 * snow, 0, 0, o);
      if (b !== AWAY) html += frameHtml(S.bootB, bootFrame(b, snow), X(G.B.x, S.bootB.w), G.B.y, { ...o, attrs: 'data-boot="b"' });
      if (a !== AWAY) html += frameHtml(S.bootA, bootFrame(a, snow), X(G.A.x, S.bootA.w), G.A.y, { ...o, attrs: 'data-boot="a"' });
      if (d.litter) html += frameHtml(S.litter, 0, X(G.litter.x, S.litter.w), G.litter.y, o);
      html += (lit ? steadyGlowHtml(34, X(G.lamp.x, S.lamp.w) + S.lamp.w / 2, G.lamp.y + 12, { opacity: 0.6 }) : "") + frameHtml(S.lamp, lit, X(G.lamp.x, S.lamp.w), G.lamp.y, { ...o, attrs: "data-lamp" });
      box.el.innerHTML = html;
      const lamp = box.el.querySelector("[data-lamp]"), wind = windOf(box.ctx);
      if (lamp && wind >= 2) sway(lamp, wind, { origin: "50% 0%", base: `rotate(${(run.nkWind || 1) * 5}deg)`, k: 0.6 });
    },
  });
  return run.nkHouse;
}

const SCENE = {};
const $ = (p) => Promise.resolve(p);
// ---- the stage: the doorstep's card, or the bottom edge of the screen
// st: { mode, s (the open side), E (the open edge), y (feet), far (where figures come from), line { id: x }, full, leg, box, c, W }
function stageOn(run, ctx, D) {
  const S = sprites(), W = hw(S), ST = stages(W), small = ST.small, house = run.nkHouse;
  const on = house && propLeg(run, house, 70), box = on && on.box;
  if (box) {
    const c = box.card, s = pickSide(box, c, lineWidth(small.items, small.gaps), D.side);
    if (s) {
      D.side = s;
      setDecor(house, "flip", s < 0);
      const E = s > 0 ? box.x + box.w : box.x, full = pickSide(box, c, lineWidth(ST.full.items, ST.full.gaps), s) === s, L = full ? ST.full : small;
      const line = Object.fromEntries(standLine(E, s, L.items, L.gaps).map((q) => [q.id, q.x]));
      const far = s > 0 ? c.r - MARGIN : c.l + MARGIN;
      return { mode: "card", s, E, y: on.leg.y, far, line, full, leg: { c, x0: far, x1: E, y: on.leg.y }, box, c, W, near: E + (s * (GAPS.first + W.kid)) / 2 };
    }
  }
  const vw = innerWidth, s = D.side || (Math.random() < 0.5 ? 1 : -1), full = vw >= 360;
  D.side = s;
  const ax = s > 0 ? 8 + S.bootA.w / 2 : vw - 8 - S.bootA.w / 2, E = ax + s * (S.bootA.w / 2 + 2), L = full ? ST.full : small;
  const line = Object.fromEntries(standLine(E, s, L.items, L.gaps).map((q) => [q.id, q.x]));
  const reach = lineWidth(L.items, L.gaps) + 70, far = Math.max(-36, Math.min(vw + 36, E + s * reach));
  return { mode: "edge", s, E, y: innerHeight - 2, far, line, full, leg: null, W, ax, near: E + (s * (GAPS.first + W.kid)) / 2 };
}
// One scene on that stage: the cast of castPass and the stage manager.
async function onStage(run, ctx, D, o, body) {
  const st = stageOn(run, ctx, D), look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY || 1.5 : 1;
  const cfg = { side: -st.s, legs: st.leg ? [st.leg] : null, speed: (o.speed || 48) * k, cycle: 520 / k, stand: 5, jump: o.jump != null ? o.jump : 4 };
  return castPass(run, cfg, async (C) => body(C, st, look, k));
}

// ---- the figures
const handAt = (a, ax, ay) => ({ x: a.x + a.d * ((ax + 1) * 2 - a.w / 2), y: a.y - a.h + 2 + (ay + 1) * 2 });
const pin = (a, sp, f, ax, ay, look) => wearFrame(a.el, sp, (ax + 1) * 2 - sp.w / 2, (ay + 1) * 2 - sp.h / 2, look, f);
const windSide = (run, ctx) => (weatherOf(ctx).wind ? run.nkWind : 0);
const dressKid = (run, look, big) => (el) => LOOKS.dress(run, el, look, { umbrella: [24, -16], strips: { snow: sprites()[big ? "kidTSnow" : "kidSSnow"] }, glow: 64, mouth: [10, 9] });
// The kid, the saint, the helper, the cat: actors on the stage manager C. A figure's sheet follows the wind for its facing.
function actors(run, ctx, C, st, look, ids) {
  const S = sprites(), A = {}, wind = windSide(run, ctx), umb = st.full ? (S.kidT.w + S.kidS.w) / 2 + GAPS.kids : null;
  const kl = kidLook(look, umb);
  if (ids.includes("kid")) A.kid = C.actor(S.kidT, "kid", { dress: dressKid(run, kl, true) });
  if (ids.includes("kid2")) A.kid2 = C.actor(S.kidS, "kid2", { dress: dressKid(run, kl, false) });
  if (ids.includes("bishop")) A.bishop = C.actor(S.bishop, "bishop", { name: "bishop", dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S.bishopSnow }, glow: 60, mouth: [22, 20] }) });
  if (ids.includes("rup")) A.rup = C.actor(S.rup, "rup", { dress: (el) => { LOOKS.dress(run, el, look, { strips: { snow: S.rupSnow }, glow: 0, mouth: [20, 13] }); if (lampsLit(ctx)) { pin({ el: { fl: el.fl }, w: S.rup.w }, S.lamp, 1, RUP_LANTERN[0], RUP_LANTERN[1], "lantern"); run.glow(el.fl, 84, (RUP_LANTERN[0] + 1) * 2, (RUP_LANTERN[1] + 1) * 2); } } });
  if (ids.includes("cat")) A.cat = C.actor(S.cat, "cat", { n: 4, cycle: 560 });
  A.wind = wind;
  return A;
}
// A pose with the sheet that streams the right way for its facing.
function turn(run, C, A, key, a, f, d) {
  if (A.wind && (key === "bishop" || key === "rup")) { const S = sprites(), name = key === "bishop" ? "bishop" : "rup", w = A.wind * d > 0 ? name + "F" : name + "B"; if (a.sheet !== w) { C.swap(a, S[w]); a.sheet = w; } }
  C.pose(a, f, d);
}
const bobs = (run, a, n = 2) => bob(run, a, Array.from({ length: n * 2 + 1 }, (_, i) => (i % 2 ? -3 : 0)), n * 480);

// ---- the doorway and the boots
const doorSet = (st, run, f) => { if (st.mode === "card") setDecor(run.nkHouse, "door", f); };
// A boot's state on the stage (a, b: 0 and 1); the edge version has the boots as actors.
function setBoot(run, st, i, state) {
  if (st.mode === "card") { const s = run.nkHouse.data.s.slice(); s[i] = state; setDecor(run.nkHouse, "s", s); } else if (st.boots) { const b = st.boots[i], snow = run.nkSnow; b.el.style.opacity = state === AWAY ? "0" : "1"; if (state !== AWAY) st.C.pose(b, bootFrame(state, snow), st.s); }
}
// The same by a cross-fade (never a cut): the card's both boots as one, or one boot.
async function fadeBoots(run, st, C, states, ms) {
  if (st.mode === "card") return fadeFrame(run, run.nkHouse, states.slice(), ms, "s");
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
// Where a boot's heap is (the middle of its top), in the viewport.
function bootPt(run, st, i) {
  const S = sprites();
  if (st.mode === "edge") { const b = st.boots[i]; return { x: b.x, y: b.y - b.h + 12 }; }
  const G = geo(S), sp = i ? S.bootB : S.bootA, p = i ? G.B : G.A, box = firstBox(run.nkHouse) || st.box, X = st.s > 0 ? p.x + sp.w / 2 : box.w - p.x - sp.w / 2;
  return { x: box.x + X, y: box.y + p.y + 12 };
}
const bootSp = (i) => (i ? sprites().bootB : sprites().bootA);

// A child comes out at the door (the doorway frame first, then the figure just outside the box, at full strength), or on the edge walks in from the side.
async function kidOut(run, C, st, a, who, spot) {
  if (st.mode === "card") {
    doorSet(st, run, 1); if (!(await C.wait(450))) return false;
    doorSet(st, run, who === "kid" ? 2 : 3); if (!(await C.wait(750))) return false;
    doorSet(st, run, 1);
    C.place(a, st.near, st.y, st.s); C.pose(a, 5, st.s);
    if (Math.abs(spot - st.near) > 2 && !(await C.walk(a, st.leg, spot))) return false;
    C.pose(a, 5, st.s);
    return true;
  }
  C.place(a, st.far, st.y, -st.s);
  a.el.style.opacity = "0";
  if (!(await C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 0 }, { ...C.at(a, a.x, a.y), opacity: 1 }], 350))) return false;
  if (!(await C.walk(a, null, spot))) return false;
  C.pose(a, 5, st.s);
  return true;
}
async function kidIn(run, C, st, a, who) {
  if (st.mode === "card") {
    if (Math.abs(a.x - st.near) > 2 && !(await C.walk(a, st.leg, st.near))) return false;
    C.pose(a, 5, -st.s);
    a.el.style.opacity = "0";
    doorSet(st, run, who === "kid" ? 2 : 3);
    return C.wait(650);
  }
  if (!(await C.walk(a, null, st.far))) return false;
  return C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], 350);
}

// ---- the cat and the cat's boots
// The cat comes along, stops beside the boots (never on them) and goes on, with `at(C, A, st)` for what happens while it sits there.
async function catScene(run, ctx, p, D, at) {
  return onStage(run, ctx, D, { speed: 40, jump: 1 }, async (C, st, look) => {
    run.nkSnow = ctx.family === "snow";
    const A = actors(run, ctx, C, st, look, ["cat"]), a = A.cat, S = sprites();
    if (st.mode === "edge") edgeBoots(run, C, st, p.boots);
    const x = st.E + (st.s * (GAPS.first + S.cat.w)) / 2;
    C.place(a, st.far, st.y, -st.s);
    a.el.style.opacity = "0";
    await $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 0 }, { ...C.at(a, a.x, a.y), opacity: 1 }], 400));
    await $(C.walk(a, st.leg, x));
    C.pose(a, CAT_F.sniff, -st.s); await $(C.wait(1800));
    C.pose(a, weatherOf(ctx).hot ? CAT_F.flat : CAT_F.sit, -st.s);
    await $(C.wait(1000));
    await at(C, A, st);
    await $(C.wait(1800));
    await $(C.walk(a, st.leg, st.far));
    a.el.style.opacity = "0";
  });
}
SCENE.cat = (run, ctx, p, D) => catScene(run, ctx, p, D, async () => {});
SCENE.watch = SCENE.cat;
// The small hours of the 6th: the boots fill, slowly and unseen; in snow the footprints come with them.
SCENE.fill = async (run, ctx, p, D) => {
  const trail = (st) => { if (!p.trail || st.mode !== "card") return; for (let i = 0; i < 9; i++) run.later(i * 260, () => { const x = st.far - st.s * (st.far - st.E - st.s * 6) * (i / 8); for (const dx of [-3, 0, 3]) CAPS.dent(st.c, x + dx); }); };
  return catScene(run, ctx, p, D, async (C, A, st) => {
    if (p.boots[0] === FULL) return;
    trail(st);
    diaryMark(D, "filled");
    for (let i = 0; i < 4; i++) puff(run, st.E - st.s * 20, st.y - 36, { n: 3, spread: 30, colour: i % 2 ? "#fff3b0" : "#f2c443", ms: 900 });
    await $(fadeBoots(run, st, C, [FULL, FULL], 2600));
  });
};
SCENE.watch = (run, ctx, p, D) => {
  if (p.trail && run.nkSnow !== false) run.nkTrail = true;
  return catScene(run, ctx, p, D, async () => {});
};

// ---- the 5th: a child looks at the boots and the sky
SCENE.look = (run, ctx, p, D) => onStage(run, ctx, D, {}, async (C, st, look) => {
  run.nkSnow = ctx.family === "snow";
  const A = actors(run, ctx, C, st, look, ["kid"]), a = A.kid;
  if (st.mode === "edge") edgeBoots(run, C, st, p.boots);
  await $(kidOut(run, C, st, a, "kid", st.near));
  C.pose(a, 5, -st.s); await $(C.wait(1500));
  C.pose(a, KID.up, st.s); bobs(run, a, 1); await $(C.wait(1800));
  C.pose(a, 5, -st.s); await $(C.wait(900));
  await $(kidIn(run, C, st, a, "kid"));
});

// ---- the evening of the 5th: the boots are polished
const SHINE = (run, x, y) => { puff(run, x, y, { n: 5, spread: 22, colour: "#f2c443", ms: 600 }); puff(run, x, y, { n: 3, spread: 16, colour: "#fff3b0", ms: 600 }); };
SCENE.polish = (run, ctx, p, D) => onStage(run, ctx, D, {}, async (C, st, look) => {
  run.nkSnow = ctx.family === "snow";
  const S = sprites(), A = actors(run, ctx, C, st, look, ["kid", "kid2"]);
  if (st.mode === "edge") edgeBoots(run, C, st, p.boots);
  const rubs = async (a, ms, mud) => {
    for (let t = 0; t < ms; t += 320) { C.pose(a, t % 640 ? KID.rub2 : KID.rub, -st.s); if (mud && t % 960 === 0) puff(run, a.x - st.s * 14, a.y - 20, { n: 2, spread: 10, colour: "#6b5a47", ms: 500 }); await $(C.wait(320)); }
  };
  if (p.rub) { // both shine already: a last rub, a look up
    await $(kidOut(run, C, st, A.kid, "kid", st.near));
    await rubs(A.kid, 2400, false);
    const pt = bootPt(run, st, 0); SHINE(run, pt.x, pt.y - 2);
    C.pose(A.kid, KID.up, st.s); bobs(run, A.kid, 1); await $(C.wait(1700));
    await $(kidIn(run, C, st, A.kid, "kid"));
    return;
  }
  for (const i of [0, 1]) {
    if (p.boots[i] !== DULL) continue;
    const a = i ? A.kid2 : A.kid, who = i ? "kid2" : "kid", sp = bootSp(i);
    await $(kidOut(run, C, st, a, who, st.near));
    C.pose(a, KID.out, -st.s);
    const from = bootPt(run, st, i), hand = (f) => handAt(a, KID_HAND[f][0], KID_HAND[f][1]);
    setBoot(run, st, i, AWAY);
    await $(C.toss(sp, 0, from, hand("out"), 20, 520, { mid: true }));
    const held = pin(a, sp, 0, 9, 7, "boot");
    await rubs(a, 3600, true);
    const clean = pin(a, sp, 1, 9, 7, "boot");
    await $(C.move(clean, [{ opacity: 0 }, { opacity: 1 }], 700));
    held.remove(); SHINE(run, a.x + st.s * 10, a.y - 24);
    await $(C.wait(500));
    clean.remove();
    await $(C.toss(sp, 1, hand("rub"), from, 20, 560, { mid: true }));
    setBoot(run, st, i, POLISHED);
    diaryMark(D, i ? "b" : "a");
    SHINE(run, from.x, from.y - 4);
    C.pose(a, 5, st.s); await $(C.wait(700));
    await $(kidIn(run, C, st, a, who));
  }
});

// ---- the morning of the 6th: the children find the boots full
SCENE.find = (run, ctx, p, D) => onStage(run, ctx, D, {}, async (C, st, look) => {
  run.nkSnow = ctx.family === "snow";
  if (p.trail && st.mode === "card") for (let i = 0; i <= 8; i++) for (const dx of [-3, 0, 3]) CAPS.dent(st.c, st.far - st.s * (st.far - st.E - st.s * 6) * (i / 8) + dx);
  const S = sprites(), A = actors(run, ctx, C, st, look, ["kid", "kid2"]);
  if (st.mode === "edge") edgeBoots(run, C, st, p.boots);
  await $(kidOut(run, C, st, A.kid, "kid", st.line.kid));
  doorSet(st, run, 3); await $(C.wait(500));
  await $(kidOut(run, C, st, A.kid2, "kid2", st.line.kid2 || st.near));
  doorSet(st, run, 1);
  const lift = async (a, i, f) => {
    C.pose(a, KID.up, st.s);
    const from = bootPt(run, st, i), hand = handAt(a, KID_HAND.up[0], KID_HAND.up[1] - 3);
    await $(C.toss(S.treat, f, from, hand, 18, 520, { mid: true, keep: false }));
    const held = pin(a, S.treat, f, KID_HAND.up[0], KID_HAND.up[1] - 3, "treat");
    bobs(run, a, 1); await $(C.wait(1500));
    held.remove();
    await $(C.toss(S.treat, f, hand, from, 18, 520, { mid: true }));
    C.pose(a, 5, st.s);
  };
  await lift(A.kid2, 0, 0); await lift(A.kid, 1, 1);
  await $(C.wait(500));
  await $(kidIn(run, C, st, A.kid2, "kid2"));
  await $(kidIn(run, C, st, A.kid, "kid"));
});

// ---- the afternoon of the 6th: St Nicholas comes to the door
// A bag's way: out of the basket into the helper's hand, to the saint's, to a child's.
async function bagTo(run, C, st, A, to, ms = 560) {
  const S = sprites(), at = (a, pt) => handAt(a, pt[0], pt[1]), bagW = S.bag.w / 2;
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
SCENE.visit = (run, ctx, p, D) => onStage(run, ctx, D, { speed: 46 }, async (C, st, look, k) => {
  run.nkSnow = ctx.family === "snow";
  const S = sprites(), A = actors(run, ctx, C, st, look, ["kid", "kid2", "bishop", "rup"].filter((id) => st.full || id !== "kid2"));
  if (st.mode === "edge") edgeBoots(run, C, st, p.boots);
  const to = (a, key, x) => C.walk(a, st.leg, x, (key === "bishop" || key === "rup" ? 46 : 52) * k);
  // 1. he comes to the door, the helper a step behind
  const arrive = async (key, a) => {
    C.place(a, st.far, st.y, -st.s); turn(run, C, A, key, a, 5, -st.s);
    a.el.style.opacity = "0";
    await C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 0 }, { ...C.at(a, a.x, a.y), opacity: 1 }], 350);
    return to(a, key, st.line[key]);
  };
  const walkIn = (key, a) => { turn(run, C, A, key, a, -1, -st.s); return arrive(key, a); };
  await $(Promise.all([walkIn("bishop", A.bishop), C.wait(1300).then((ok) => ok && walkIn("rup", A.rup))]).then((r) => r.every(Boolean)));
  turn(run, C, A, "bishop", A.bishop, BISHOP.stand, -st.s); turn(run, C, A, "rup", A.rup, RUP.stand, -st.s);
  // 2. the children come out and stand before him
  await $(kidOut(run, C, st, A.kid, "kid", st.line.kid));
  if (st.full) { doorSet(st, run, 3); await $(C.wait(450)); await $(kidOut(run, C, st, A.kid2, "kid2", st.line.kid2)); doorSet(st, run, 1); } else doorSet(st, run, 3);
  // 3. the question, the book open on his near arm
  turn(run, C, A, "bishop", A.bishop, BISHOP.ask, -st.s);
  for (const a of [A.kid, A.kid2].filter(Boolean)) bobs(run, a, 2);
  await $(C.wait(3800));
  turn(run, C, A, "bishop", A.bishop, BISHOP.stand, -st.s); await $(C.wait(400));
  // 4. a bag for each child
  const bag1 = await bagTo(run, C, st, A, "kid");
  if (st.full) {
    C.pose(A.kid, KID.out, -st.s);
    bag1.remove();
    await $(C.toss(S.bag, 0, handAt(A.kid, KID_HAND.out[0], KID_HAND.out[1]), handAt(A.kid2, KID_HAND.up[0], KID_HAND.up[1]), 10, 560, { mid: true }));
    C.pose(A.kid2, KID.up, st.s); C.pose(A.kid, 5, st.s);
    const held = pin(A.kid2, S.bag, 0, KID_HAND.up[0] + 1, KID_HAND.up[1] - 2, "bag");
    await $(C.wait(300));
    const bag2 = await bagTo(run, C, st, A, "kid");
    await $(C.wait(2000));
    held.remove(); bag2.remove();
  } else {
    bag1.remove();
    C.pose(A.kid, KID.out, -st.s);
    const door = { x: st.s > 0 ? st.box ? st.box.x + 24 : st.E : st.E, y: st.y - 26 };
    await $(C.toss(S.bag, 0, handAt(A.kid, KID_HAND.out[0], KID_HAND.out[1]), st.box ? { x: st.s > 0 ? st.box.x + 28 : st.box.x + st.box.w - 28, y: st.y - 28 } : door, 10, 560, { mid: true }));
    doorSet(st, run, 4); C.pose(A.kid, 5, st.s);
    await $(C.wait(1800));
    const bag2 = await bagTo(run, C, st, A, "kid");
    await $(C.wait(2000));
    bag2.remove();
  }
  // 5. he raises his hand; they wave
  turn(run, C, A, "bishop", A.bishop, BISHOP.wave, -st.s);
  for (const a of [A.kid, A.kid2].filter(Boolean)) C.pose(a, KID.wave, st.s);
  await $(C.wait(1500));
  // 6. he walks on with his helper; the children go in
  turn(run, C, A, "bishop", A.bishop, 5, st.s); turn(run, C, A, "rup", A.rup, 5, st.s);
  await $(Promise.all([to(A.bishop, "bishop", st.far), C.wait(900).then((ok) => ok && to(A.rup, "rup", st.far))]).then((r) => r.every(Boolean)));
  await C.exit(A.bishop, st.s); await C.exit(A.rup, st.s);
  if (st.full) await $(kidIn(run, C, st, A.kid2, "kid2"));
  else doorSet(st, run, 1);
  await $(kidIn(run, C, st, A.kid, "kid"));
});

// ---- dusk and evening of the 6th: the boots are empty, he walks on
SCENE.farewell = (run, ctx, p, D) => onStage(run, ctx, D, { speed: 46 }, async (C, st, look, k) => {
  run.nkSnow = ctx.family === "snow";
  const A = actors(run, ctx, C, st, look, ["kid", "bishop", "rup"]);
  if (st.mode === "edge") edgeBoots(run, C, st, p.boots);
  await $(kidOut(run, C, st, A.kid, "kid", st.line.kid));
  const walkIn = async (key, a) => {
    C.place(a, st.far, st.y, -st.s); turn(run, C, A, key, a, -1, -st.s);
    a.el.style.opacity = "0";
    await C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 0 }, { ...C.at(a, a.x, a.y), opacity: 1 }], 350);
    return C.walk(a, st.leg, st.line[key], 46 * k);
  };
  await $(Promise.all([walkIn("bishop", A.bishop), C.wait(1300).then((ok) => ok && walkIn("rup", A.rup))]).then((r) => r.every(Boolean)));
  turn(run, C, A, "bishop", A.bishop, BISHOP.wave, -st.s); turn(run, C, A, "rup", A.rup, RUP.stand, -st.s);
  C.pose(A.kid, KID.wave, st.s);
  await $(C.wait(2200));
  turn(run, C, A, "bishop", A.bishop, 5, st.s); turn(run, C, A, "rup", A.rup, 5, st.s);
  C.pose(A.kid, KID.wave, st.s);
  await $(Promise.all([C.walk(A.bishop, st.leg, st.far, 46 * k), C.wait(900).then((ok) => ok && C.walk(A.rup, st.leg, st.far, 46 * k))]).then((r) => r.every(Boolean)));
  await C.exit(A.bishop, st.s); await C.exit(A.rup, st.s);
  C.pose(A.kid, 5, -st.s);
  await $(kidIn(run, C, st, A.kid, "kid"));
});

// ---- one sequence
async function play(run, ctx) {
  const D = diaryOf(run, "nkDate", {}), p = plan(ctx, D.st);
  run.nkWind = run.nkWind || (Math.random() < 0.5 ? -1 : 1);
  const house = doorstep(run, ctx, p, D);
  if (!(await run.settle(1500))) return;
  await SCENE[p.scene](run, ctx, p, D, house);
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
  internals: { ART, SCENES, CAST, plan, standLine, lineWidth, stages, pickSide, weatherOf, kidLook, bootFrame, geo, sprites, DULL, POLISHED, FULL, EMPTIED, AWAY, GAPS, MARGIN, UMB_W, HOUSE_NOTE },
});

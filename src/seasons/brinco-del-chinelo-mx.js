// brinco-del-chinelo-mx: Brinco del Chinelo, the three days before Ash Wednesday (a brass band, and behind it a packed crowd of chinelos in white robes with blue stripes, tall plumed hats and pale bearded masks, hopping all together along the cards; dressing at dawn, a neighbour pulled into the dance, a rest under the arcade, the lamps coming on, the last round)
//
// The chinelos' dance of Morelos, as Tlayacapan keeps it: the mask is the
// face of the old estate owners and mocks nobody else. The order of the day,
// and every scene without the dance and the band, is the show's own.

// ---- art
const BC_PAL = {
  ...PAL,
  c: "#d9d5c8", j: "#2f62c9", i: "#1f5fe0", p: "#fbeadb", q: "#dcb79c", z: "#3a2110", m: "#b5764a", h: "#c2624a",
  t: "#e2c68c", x: "#8a6a38", f: "#d8a531", 1: "#c0392b", 2: "#2e8b57", 3: "#7d4fa8", 4: "#d97a1e", 5: "#1f8a8a",
  6: "#c94f7c", 7: "#b8901a", 8: "#b58f14", 9: "#1f6b3a", 0: "#ffe9a8", A: "#5b6b8c", B: "#3a3a48", C: "#8fb2c9",
  R: "#96603a", D: "#8c7a5c", W: "#a9b6cc", E: "#4c5870",
};
// the same figure under the lamps: the white robe warm yellow
const WARM_PAL = { ...BC_PAL, w: "#ffe08a", c: "#dcae52" };

// ---- the chinelo (kept together: figure, poses and hat for another show that borrows him)
// chin(o) draws him from the front, chinSide(o) from the side, chinSheet(kind) his sheet, kidChin(o) the small one;
// hatArt(d) is dancer d's own hat on its own. Grid 37 x 41, the middle at column 18, feet on the last row; the top
// three rows are free for the jump. From the top: plumes, the hat (a cone on its point, the brim turned up), the
// mask (a hard oval rim, blue eyes, a stiff pointed beard that curls up clear of it), the straight tunic in one
// colour over the long white robe with blue stripes. Letters T: tunic and hat, F G: the plumes and their shade.
const CW = 37, CH = 41, CX = 18;
// CF: his frames by name
const CF = { stand: 0, step1: 1, step2: 2, crouch: 3, air: 4, land: 5, strut1: 6, strut2: 7, lean1: 8, lean2: 9, bow: 10, offer: 11, finger: 12, brim: 13, chest: 14, low: 15, sky1: 16, sky2: 17, stoop1: 18, stoop2: 19, turn: 20, offer1: 21, offer2: 22 };
// pens whose drawing leans round the point (px0, py0): each row up goes sh to the left, each column to the right goes sv up
const tiltPens = (P, px0, py0, sh, sv) => {
  const Q = (x, y, ch) => { const u = x - px0 + Math.round((y - py0) * sh); P(px0 + u, y - Math.round(u * sv), ch); };
  return [Q, (x0, x1, y, ch) => { for (let x = x0; x <= x1; x++) Q(x, y, ch); }];
};
// four long feathers from the hat's top, their lowest row y. mode: undefined fanned, "low" bent down by the jump up,
// "high" thrown upright by the landing, "windL" "windR" streaming, "wet" limp beside the hat down to its brim, "strand"
// ("strandS" "strandK" from the side) the same with one thin strand down over the nose, between the eyes
const FEATHER = {
  fan: [[0, 0], [1, 0], [2, 1], [3, 1], [4, 2], [5, 4], [5, 5]], fanIn: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 1], [5, 1], [6, 1]],
  low: [[0, 0], [1, 1], [2, 2], [3, 3], [3, 4], [2, 5], [1, 6]], lowIn: [[0, 0], [1, 0], [2, 1], [3, 1], [4, 2], [5, 3], [5, 4]],
  high: [[0, 0], [1, 0], [2, 0], [3, 1], [4, 1], [5, 1], [6, 2]], highIn: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0]],
};
// wet plumes' ways, from the cone's tip: a low rise, then limp down the sides, the longest to the brim (row 7, the small one's 6)
const WET = [
  [[-1, 0], [-2, 0], [-3, 1], [-4, 2], [-4, 3], [-5, 4]], [[1, 0], [2, 0], [3, 1], [4, 2], [4, 3]],
  [[-1, -1], [-2, -2], [-3, -2], [-4, -2], [-5, -1], [-6, 0], [-7, 1], [-7, 2], [-8, 3], [-8, 4], [-9, 5], [-9, 6]],
  [[0, -1], [1, -2], [2, -2], [3, -2], [4, -1], [5, 0], [6, 1], [7, 2], [7, 3], [8, 4], [8, 5]],
];
const WET_SMALL = [[[-1, 0], [-2, -1], [-3, -1], [-4, 0], [-5, 1], [-6, 2], [-6, 3], [-7, 4]], [[0, -1], [1, -1], [2, -1], [3, 0], [4, 1], [5, 2], [6, 3]]];
// the strand over the nose hangs further back on a face seen from the side, and more so with the chin up
const sidePlume = (m, sky) => (m === "strand" ? (sky ? "strandK" : "strandS") : m);
function plumes(P, x, y, mode, small) {
  if (mode === "windL" || mode === "windR") {
    const s = mode === "windL" ? -1 : 1, up = [-1, 0, 0, 0, 0, 0, 0, 0, -1, -1];
    for (let k = 0; k < (small ? 2 : 3); k++) for (let n = k; n < (small ? 8 : 12 - k); n++) { const fy = y - (up[n] || 0) - k * 3; P(x + s * (n - 2), fy, "F"); if (n > 2 && n < 9) P(x + s * (n - 2), fy + 1, n > 6 ? "F" : "G"); if (n <= 2) for (let q = fy; q <= y; q++) P(x + s * (n - 2), q, "F"); }
    return;
  }
  if (/^(wet|strand.?)$/.test(mode)) {
    for (const path of small ? WET_SMALL : WET) path.forEach(([dx, dy], k) => {
      const s = dx < 0 ? -1 : 1, last = k === path.length - 1;
      P(x + dx, y + dy, "F"); if (!last) { P(x + dx - s, y + dy + (dy < 0 ? 1 : 0), "G"); P(x + dx, y + dy + 1, k % 4 === 2 ? "G" : "F"); }
    });
    const nx = x - ({ strandS: 1, strandK: 3 }[mode] || 0);
    if (mode !== "wet") for (let q = small ? 5 : 6; q <= (small ? 10 : 12); q++) P(nx, y + q, "F");
    return;
  }
  const M = mode || "fan";
  for (const [s, root, inner] of [[-1, 1, true], [1, 1, true], [-1, 4, false], [1, 4, false]]) for (const [n, [up, dx]] of FEATHER[inner ? `${M}In` : M].entries()) {
    if (small && n > 4) break;
    const fx = x + s * ((small ? Math.min(3, root) : root) + dx);
    P(fx, y - up, "F"); P(fx - s, y - up, n < 2 || n === 4 ? "G" : "F"); if (n > 3) P(fx + s, y - up, "F");
  }
}
// the hat; y: the row of its brim
function hat(P, H, x, y) {
  H(x - 6, x + 6, y - 6, "t"); H(x - 6, x + 6, y - 5, "T"); H(x - 5, x + 5, y - 4, "T"); H(x - 5, x + 5, y - 3, "t"); H(x - 4, x + 4, y - 2, "T");
  H(x - 7, x + 7, y - 1, "t"); H(x - 7, x + 7, y, "x"); for (const s of [-1, 1]) { P(x + s * 8, y - 1, "t"); P(x + s * 8, y - 2, "t"); P(x + s * 8, y - 3, "t"); P(x + s * 7, y - 2, "x"); }
}
// the mask from the front; y: the top row of its rim
function mask(P, H, x, y) {
  const rim = [3, 4, 5, 5, 5, 5, 5, 4, 3];
  for (let r = 1; r <= 8; r++) H(x - rim[r] - 1, x + rim[r] + 1, y + r, "w"); // the white cloth round his head, behind the mask
  rim.forEach((w, r) => { H(x - w, x + w, y + r, r ? "p" : "R"); for (const s of [-1, 1]) { P(x + s * w, y + r, "R"); if (r === 8) P(x + s * 2, y + r, "R"); } });
  for (const s of [-1, 1]) { for (const d of [2, 3]) { P(x + s * d, y + 2, "z"); P(x + s * d, y + 3, "i"); P(x + s * d, y + 4, "i"); } P(x + s * 4, y + 3, "z"); P(x + s * 1, y + 3, "n"); P(x + s * 1, y + 4, "n"); }
  P(x, y + 4, "q"); P(x, y + 5, "q"); P(x + 1, y + 5, "q");
  H(x - 3, x + 3, y + 7, "z"); H(x - 1, x + 1, y + 6, "z"); H(x - 2, x + 2, y + 8, "z"); H(x - 2, x + 2, y + 9, "z"); H(x - 1, x + 3, y + 10, "z"); H(x, x + 6, y + 11, "z"); H(x + 2, x + 6, y + 12, "z");
  for (const [dx, dy] of [[7, 11], [7, 10], [8, 10], [8, 9], [9, 9], [9, 8], [9, 7]]) P(x + dx, y + dy, "z");
}
// the mask from the side, looking right: straight, and with the chin up and the beard at the sky. (x, y): the brow's place under the hat
const SIDE_MASK = {
  level: [-5, ["..RRRRR....", ".wRpppppR..", "wwRppzzzR..", "wwRppniiR..", "wwRppniiR..", "wwRpppppqq.", "wwRpppppqR.", ".wRppzzzzR.", ".wRRzzzzz..", "...Rzzzzz.z", "....zzzzzzz", ".....zzzzz."]],
  sky: [-5, ["....RRRRR.......", "..wRppzzzR....z.", ".wwRppniiRq...zz", "wwRpppniipqq..zz", "wwRppppppqqR..zz", "wwRppppppzzR.zzz", ".wwRppppzzzzzzz.", ".wwRRpppzzzzzzz.", "..wwRRRzzzzzz...", "...ww..zzzz....."]],
};
const sideMask = (P, x, y, how) => { const [dx, rows] = SIDE_MASK[how]; rows.forEach((row, r) => [...row].forEach((ch, c) => { if (ch !== ".") P(x + dx + c, y + r, ch); })); };
// a bare face (warm brown; `hot`: flushed from dancing), y its top row
function face(P, H, x, y, hot) {
  H(x - 3, x + 3, y, "k"); H(x - 4, x + 4, y + 1, "k"); P(x - 4, y + 2, "k"); P(x + 4, y + 2, "k");
  for (let r = 2; r <= 7; r++) H(x - 3, x + 3, y + r, "m");
  H(x - 1, x + 1, y + 8, "m"); // the neck
  P(x - 2, y + 3, "k"); P(x + 2, y + 3, "k"); P(x - 2, y + 4, "k"); P(x + 2, y + 4, "k");
  if (hot) for (const s of [-1, 1]) { P(x + s * 3, y + 5, "h"); P(x + s * 2, y + 5, "a"); }
  H(x - 1, x + 1, y + 6, "a");
}
// the mask pushed up and tipped back, seen from under its chin: a pale rim lying on the hair, its blue eyes turned to the sky,
// the beard standing out over the forehead with its point up. y: the lowest row, on the hair; w: half as wide as the rim
const pushedUp = (P, H, x, y, w = 5) => {
  H(x - w + 2, x + w - 2, y - 6, "R"); H(x - w + 1, x + w - 1, y - 5, "p"); H(x - w, x + w, y - 4, "p"); H(x - w, x + w, y - 3, "p"); H(x - w + 1, x + w - 1, y - 2, "p");
  for (const s of [-1, 1]) { P(x + s * (w - 1), y - 5, "R"); P(x + s * w, y - 4, "R"); P(x + s * w, y - 3, "R"); P(x + s * (w - 1), y - 2, "R"); H(x + (s < 0 ? -3 : 2), x + (s < 0 ? -2 : 3), y - 4, "z"); }
  P(x, y - 3, "q"); H(x - w + 3, x + w - 3, y - 2, "z"); H(x - w + 2, x + w - 1, y - 1, "z"); H(x - w + 3, x + w, y, "z");
  for (const [dx, dy] of [[w, -1], [w + 1, -1], [w + 1, 0], [w + 1, -2], [w + 2, -1], [w + 2, -2], [w + 2, -3], [w + 3, -3], [w + 3, -4], [w + 2, -5]]) P(x + dx, y + dy, "z");
};
const arms = (g) => (pts, cloth = "w", shade = "c", band = "j") => {
  for (let i = 1; i < pts.length; i++) { line(g, ...pts[i - 1], ...pts[i], cloth); line(g, pts[i - 1][0], pts[i - 1][1] + 1, pts[i][0], pts[i][1] + 1, shade); }
  if (band) { const [ax, ay] = pts[1]; px(g, ax, ay, band); px(g, ax, ay + 1, band); }
};
// a hand on the hat in the wind: the elbow out behind him, the glove over the brim. (x, y): his shoulder; (bx, by): the brim's tip
const holdHat = (g, x, y, bx, by) => { arms(g)([[x, y], [x - 4, y - 4], [x - 4, y - 6], [bx - 1, by + 1]]); for (let r = -2; r <= 1; r++) hl(g, bx - 1, bx + 2, by + r, r === 1 ? "c" : "n"); };
const glove = (g, x, y, ch = "n") => { hl(g, x, x + 1, y, ch); hl(g, x, x + 1, y + 1, ch); };
// the whole robe from row y to the hem, hw half as wide at the hem as wide as it bells
function robe(P, H, x, y, hem, bell = 0, off = 0) {
  for (let r = y; r <= hem; r++) {
    const k = (r - y) / Math.max(1, hem - y), hw = Math.round(5 + k * (1 + bell)), o = Math.round(off * (1 - k)), s = Math.round(2 + k * (bell ? 1 + bell / 2 : 0.6));
    H(x - hw + o, x + hw + o, r, "w");
    for (const q of [-s - 1, -s, s, s + 1]) P(x + o + q, r, "j");
    P(x + o, r, "c");
  }
}
// o: hold (the hand on the hat in the wind), lift, crouch, lean (the shoulders), bell (the robe swings wide), plume, arms, legs, mask ("on", "up", "face"), hat,
// head ("level" or "sky": the mask from the side), tunic, gloves, plain (shirt and trousers), over (the robe going over his head)
function chin(o = {}) {
  const g = grid(CW, CH), [P, H] = pen(g), arm0 = arms(g);
  const lift = o.lift || 0, dy = (o.crouch || 0) - lift, lean = o.lean || 0, x = CX, sx = CX + lean, foot = CH - 1 - lift;
  const top = 27 + dy, hip = 32 + dy, plain = o.plain || o.over, hand = o.gloves === false ? "m" : "n";
  // feet under the hem
  const feet = o.legs === 1 ? [-6, 2] : o.legs === 2 ? [-3, 4] : [-4, 2];
  if (plain) { for (const f of feet) for (let y = hip; y < foot - 1; y++) H(x + f - (f < 0 ? 0 : 1), x + f + 2, y, "B"); H(x - 4, x + 4, hip, "B"); H(x - 4, x + 4, hip + 1, "B"); }
  for (const f of feet) { H(x + f - (f < 0 ? 1 : 0), x + f + (f < 0 ? 2 : 3), foot, "k"); H(x + f, x + f + 2, foot - 1, "k"); }
  if (!plain) robe(P, H, x, hip, foot - 2, o.bell || 0, lean);
  const cloth = plain ? "v" : "w", arm = (pts) => (plain ? arm0(pts, "v", "u", null) : arm0(pts));
  for (let y = top; y <= hip; y++) { const w = y === top ? 5 : 6; H(sx - w, sx + w, y, plain ? "v" : o.tunic === false ? "w" : "T"); if (!plain && o.tunic === false) for (const q of [-3, -2, 2, 3]) P(sx + q, y, "j"); }
  // arms: white sleeves with a blue band, gloved hands
  const sh = top + (lean < 0 ? 1 : 0), shr = top + (lean > 0 ? 1 : 0), L = sx - 7, R = sx + 7;
  const side = (s) => { if (o.over || (o.hold && s < 0)) return; const a = s < 0 ? L : R, yy = s < 0 ? sh : shr; arm([[a, yy], [a + s, yy + 3], [a + s, yy + 5]]); glove(g, a + s - (s > 0 ? 0 : 1), yy + 6, hand); };
  const chest = (s) => { if (o.hold && s < 0) return; const a = s < 0 ? L : R, yy = s < 0 ? sh : shr; arm([[a, yy], [a + s * 2, yy + 3], [sx + s * 4, yy + 4]]); glove(g, sx + (s < 0 ? -4 : 3), yy + 3, hand); };
  const A = o.arms || "side";
  if (A === "chest") { chest(-1); chest(1); }
  else if (A === "one") { side(-1); chest(1); }
  else if (A === "offer") { side(-1); arm([[R, shr + 1], [R + 3, shr + 3], [R + 5, shr + 3]]); glove(g, R + 6, shr + 2); }
  else if (A === "finger") { side(-1); arm([[R, shr + 1], [R + 4, shr + 2], [R + 6, shr + 2]]); H(R + 7, R + 8, shr + 2, hand); H(R + 7, R + 9, shr + 3, hand); }
  else if (A === "brim") { side(-1); arm([[R, shr], [R + 4, shr - 1], [R + 6, shr - 5]]); glove(g, R + 7, shr - 7); }
  else if (A === "mask") { for (const s of [-1, 1]) { arm([[sx + s * 7, sh], [sx + s * 9, sh - 1], [sx + s * 7, sh - 4]]); glove(g, sx + (s < 0 ? -7 : 6), sh - 6, hand); } }
  else if (A !== "up") { side(-1); side(1); }
  const my = 18 + dy;
  if (o.carry) { // the robe, folded over his arm
    for (let y = top + 5; y <= top + 12; y++) { H(L - 5, L, y, "w"); P(L - 4, y, "j"); P(L - 1, y, "j"); } H(L - 5, L, top + 5, "c"); H(L - 5, L, top + 12, "c"); line(g, L, sh + 3, L - 4, sh + 4, "v"); glove(g, L - 6, sh + 4, "m");
  }
  if (o.over === "up") { // held up over his head in both hands, open at the bottom, his face still free
    for (let y = 2; y <= 14; y++) { const w = y < 4 ? 5 : y < 9 ? 7 : 8; H(x - w, x + w, y, "w"); for (const q of [-4, -3, 3, 4]) P(x + q, y, "j"); P(x, y, "c"); }
    H(x - 8, x + 8, 15, "c"); face(P, H, x, my);
    for (const s of [-1, 1]) { arm0([[x + s * 7, top + 1], [x + s * 10, top - 5], [x + s * 9, 12]], "v", "u", null); glove(g, x + (s < 0 ? -10 : 9), 10, "m"); }
    return out(g);
  }
  if (o.over) { // the long white robe on its way down: a white heap over his head, two arms up out of it, shirt and trousers still there below
    for (let y = 13; y <= 31; y++) { const w = y < 15 ? 4 : y < 22 ? 6 : 8; H(x - w, x + w, y, "w"); for (const q of [-4, -3, 3, 4]) P(x + q, y, "j"); P(x, y, "c"); }
    for (const s of [-1, 1]) { arm0([[x + s * 6, 20], [x + s * 9, 14], [x + s * 7, 8]]); glove(g, x + (s < 0 ? -8 : 7), 6, "m"); }
    return out(g);
  }
  if (o.head) { sideMask(P, sx, my - 1, o.head); const sky = o.head === "sky", [Q, HQ] = sky ? tiltPens(P, sx, my - 1, 0.55, 0.3) : [P, H]; hat(Q, HQ, sx - (sky ? 1 : 0), my - 1); plumes(Q, sx - (sky ? 1 : 0), my - 8, sidePlume(o.plume, sky)); }
  else {
    if (o.mask === "face" || o.mask === "up") face(P, H, sx, my, o.mask === "up");
    else mask(P, H, sx, my);
    if (o.hat !== false) { hat(P, H, sx, my - 1); plumes(P, sx, my - 8, o.plume); if (o.mask === "up") pushedUp(P, H, sx, my + 1); }
    else if (o.mask === "up") pushedUp(P, H, sx, my + 1);
  }
  if (o.hold) holdHat(g, L, sh, sx - 8, my - 1 + (o.head === "sky" ? 2 : 0));
  return out(g);
}
// him from the side, looking right, like a rich man over his fields: chest out, chin up, one hand in the small of his
// back with the elbow out behind, the other at his lapel. o: legs 1 (a long step) 2 (the feet together), head, plume,
// hold (a hand on the hat in the wind), slant (the whole body leaning back, or forward below 0), low (no swagger: arms down), chest (how far it sticks out)
function chinSide(o = {}) {
  const g = grid(CW, CH), [P, H] = pen(g), arm = arms(g), x = 17, foot = CH - 1, up = o.legs === 2 ? 1 : 0, top = 27 - up, hip = 33 - up, out1 = o.chest == null ? 2 : o.chest;
  if (o.legs === 2) { H(x - 3, x, foot, "k"); H(x - 3, x - 1, foot - 1, "k"); H(x + 1, x + 4, foot, "k"); H(x + 1, x + 3, foot - 1, "k"); }
  else { H(x - 7, x - 4, foot, "k"); H(x - 7, x - 5, foot - 1, "k"); H(x + 7, x + 9, foot - 1, "k"); H(x + 6, x + 8, foot, "k"); P(x + 10, foot - 2, "k"); P(x + 9, foot - 2, "k"); }
  for (let y = hip; y <= foot - 2; y++) { const k = (y - hip) / (foot - 2 - hip), a = Math.round(4 + k * (o.legs === 2 ? 1 : 3)), b = Math.round(5 + k * (o.legs === 2 ? 1 : 4)); H(x - a, x + b, y, "w"); for (const q of [-3, -2, 2, 3]) P(x + Math.round(q * (1 + k * 0.6)), y, "j"); P(x, y, "c"); }
  [0, 1, 1, 1, 0.5, 0, 0].forEach((k, i) => H(x - 4 - (i > 4 ? 1 : 0), x + 4 + Math.round(k * out1) + (i > 4 ? 1 : 0), top + i, "T"));
  if (o.low) { arm([[x, top + 1], [x + 1, top + 4], [x + 2, top + 6]]); glove(g, x + 2, top + 7); }
  else {
    if (!o.hold) { arm([[x - 3, top + 1], [x - 9, top + 4], [x - 5, top + 7]]); glove(g, x - 5, top + 6); } // the elbow out behind him
    arm([[x + 1, top + 1], [x + 3, top + 4], [x + 5, top + 3]]); glove(g, x + 5, top + 2);
  }
  const head = o.head || "sky", sky = head === "sky", hy = 18 - up;
  sideMask(P, x + (sky ? 0 : 1), hy - 1, head);
  const hx = x + (sky ? -1 : 1), [Q, HQ] = sky ? tiltPens(P, hx, hy - 1, 0.55, 0.3) : [P, H];
  hat(Q, HQ, hx, hy - 1); plumes(Q, hx, hy - 8, sidePlume(o.plume, sky));
  if (o.hold) holdHat(g, x - 4, top + 1, hx - 8, hy - 1 + (sky ? 2 : 0));
  const k = o.slant || 0;
  return out(g).map((row, y) => { const d = Math.round(k * (foot - y)); return d > 0 ? row.slice(d) + ".".repeat(d) : d < 0 ? ".".repeat(-d) + row.slice(0, d) : row; });
}
// the deep bow: feet and robe upright, the body bent at the hip, one arm swept out behind him, the head right down so that the
// plumes touch the ground in front of him
function bow(o) {
  const g = grid(CW, CH), [P, H] = pen(g), x = 9, foot = CH - 1, hipY = 30;
  for (const f of [-5, 1]) { H(x + f, x + f + 3, foot, "k"); H(x + f, x + f + 2, foot - 1, "k"); }
  robe(P, H, x, hipY - 1, foot - 2);
  for (let Y = 16; Y < 36; Y++) for (let X = 0; X < 24; X++) { const a = (X - x) * 0.72 - (Y - hipY) * 0.69, b = (X - x) * 0.69 + (Y - hipY) * 0.72; if (a >= -1 && a <= 9 && b >= -5 && b <= (a < 4 ? 3 : 4)) P(X, Y, "T"); }
  // the head, drawn upright and turned over forwards about the middle of the brim
  const h = grid(28, 31), [Ph, Hh] = pen(h), cos = -0.6, sin = 0.8, bx = 22, by = 28; sideMask(Ph, 13, 17, "level"); hat(Ph, Hh, 13, 17); plumes(Ph, 13, 10, /^(wet|strand)$/.test(o.plume) ? "high" : o.plume);
  for (let Y = 0; Y < CH; Y++) for (let X = 0; X < CW; X++) { const dx = X - bx, dy = Y - by, ch = (h[Math.round(17 - sin * dx + cos * dy)] || [])[Math.round(13 + cos * dx + sin * dy)]; if (ch && ch !== ".") P(X, Y, ch); }
  arms(g)([[x + 2, 23], [x - 4, 21], [x - 7, 24]]); glove(g, x - 9, 24);
  return out(g);
}
// his sheet, in the order of CF. kind: plain, windL, windR (a hand on the hat), up (the mask pushed up), and for the rain wet, strand
// (one thin strand over the nose), puff (the plumes thrown up). A wet sheet holds these three one after the other, so that they change in one step.
const WETS = ["wet", "strand", "puff"];
function chinSheet(kind) {
  const hold = kind === "windL" || kind === "windR", wet = WETS.includes(kind), plume = hold ? kind : kind === "puff" ? "high" : wet ? kind : undefined;
  const f = (o) => chin({ mask: kind === "up" ? "up" : "on", ...o, hold, bell: wet ? 0 : o.bell || 0, plume: plume || o.plume });
  const s = (o) => chinSide({ ...o, hold, plume: plume || o.plume });
  return [
    f({ arms: "side" }),
    f({ lean: -1, legs: 1, bell: 1, arms: "chest" }), f({ lean: 1, legs: 2, bell: 1, arms: "chest" }),
    f({ crouch: 2, bell: 2, arms: "chest" }), f({ lift: 4, plume: "low", bell: 1, arms: "chest" }), f({ crouch: 1, bell: 4, plume: "high", arms: "chest" }),
    s({ legs: 1, slant: 0.06 }), s({ legs: 2, slant: 0.06 }),
    s({ legs: 1, slant: 0.2, chest: 4, plume: "low" }), s({ legs: 2, slant: 0.14, chest: 4 }),
    bow({ plume }),
    f({ arms: "offer", head: "level" }), f({ arms: "finger", head: "level" }), f({ arms: "brim", head: "level" }),
    f({ arms: "one" }),
    f({ lift: 1, bell: 1, lean: 1, arms: "chest" }),
    f({ lean: -3, head: "sky", legs: 1, arms: "chest" }), f({ lean: 2, head: "sky", legs: 2, arms: "chest" }),
    s({ legs: 1, slant: -0.16, chest: 0, head: "level", plume: "low" }), s({ legs: 2, slant: -0.1, chest: 0, head: "level" }),
    s({ legs: 2, head: "level", low: true, chest: 0 }),
    f({ arms: "offer", head: "level", legs: 1 }), f({ arms: "offer", head: "level", legs: 2 }),
  ];
}
// tunic and hat, plumes and their shade: each its own dancer
const DANCERS = [["1", "y", "8"], ["2", "j", "u"], ["3", "n", "g"], ["4", "e", "9"], ["5", "r", "d"], ["6", "y", "8"], ["A", "r", "d"]];
const PLUME = { red: ["r", "d"], yellow: ["y", "8"], green: ["e", "9"] };
const KINDS = ["plain", "wet", "windL", "windR", "up"];
const BASE_SHEETS = Object.fromEntries(KINDS.map((k) => [k, k === "wet" ? WETS.flatMap(chinSheet) : chinSheet(k)]));
const colour = (frames, d, plume) => tint(frames, { T: DANCERS[d][0], F: plume ? PLUME[plume][0] : DANCERS[d][1], G: plume ? PLUME[plume][1] : DANCERS[d][2], R: "R", D: "D", W: "W", E: "E", B: "B", A: "A", C: "C" });
const CHIN = Object.fromEntries(KINDS.flatMap((k) => DANCERS.map((_, d) => [`c${d}${k}`, colour(BASE_SHEETS[k], d)])));
const STRUT = Object.fromEntries(Object.keys(PLUME).flatMap((p) => ["plain", "wet", "windL", "windR"].map((k) => [`s${p}${k}`, colour(BASE_SHEETS[k], 0, p)])));
// under the lamps: the same sheets in the warm palette, `warm` after the weather's name
const WARM = Object.fromEntries(["plain", "wet", "windL", "windR"].flatMap((k) => [0, 1, 2, 3].map((d) => [`c${d}${k}warm`, CHIN[`c${d}${k}`]])));
// the dust of the road on a hem: specks over any sheet, on the outlined grid
const dustOn = (sheet_, to = 5) => sheet_.map((rows) => {
  const g = grid(rows[0].length + 2, rows.length + 2);
  let n = 0;
  for (let y = rows.length - 1; y > 0 && n < to; y--) if (/w/.test(rows[y])) { n++; for (let x = 0; x < rows[y].length; x++) if (/[wcj]/.test(rows[y][x]) && (x * 3 + y * 5) % (n < 3 ? 2 : n + 1) === 0) px(g, x + 1, y + 1, "l"); }
  return out(g);
});
const thrice = (sheet_) => [...sheet_, ...sheet_, ...sheet_]; // for a wet sheet's three parts
const dustStrip = thrice(dustOn(BASE_SHEETS.plain));
const capStrip = snowTop(BASE_SHEETS.plain, { on: "FG" });
// a dancer's hat off his head (on a step, in a hand about to set it on): 21 x 16, the brim on the last row
const hatRows = (() => { const g = grid(21, 16), [P, H] = pen(g); hat(P, H, 10, 15); plumes(P, 10, 8); return out(g); })();
const hatArt = (d) => colour([hatRows], d)[0];
// the small chinelo: 27 x 33, its hat a little too big. 0 stand, 1 2 steps, 3 crouch, 4 up (the hat behind),
// 5 land (the hat still up), 6 7 the hat down over the whole mask
function kidMask(P, H, x, y) {
  for (let r = 1; r <= 5; r++) H(x - 5, x + 5, y + r, "w");
  [[3], [4], [4], [4], [4], [4], [3]].forEach(([w], r) => { H(x - w, x + w, y + r, r ? "p" : "R"); P(x - w, y + r, "R"); P(x + w, y + r, "R"); });
  for (const s of [-1, 1]) { H(x + (s < 0 ? -3 : 2), x + (s < 0 ? -2 : 3), y + 1, "z"); H(x + (s < 0 ? -3 : 2), x + (s < 0 ? -2 : 3), y + 2, "i"); H(x + (s < 0 ? -3 : 2), x + (s < 0 ? -2 : 3), y + 3, "i"); }
  P(x, y + 4, "q"); H(x - 2, x + 2, y + 5, "z"); H(x - 3, x + 3, y + 6, "z"); H(x - 2, x + 3, y + 7, "z"); H(x + 1, x + 5, y + 8, "z"); P(x + 6, y + 7, "z"); P(x + 6, y + 6, "z"); P(x + 7, y + 5, "z");
}
function kidChin(o = {}) {
  const g = grid(27, 33), [P, H] = pen(g), x = 13, lift = o.lift || 0, dy = (o.crouch || 0) - lift, lean = o.lean || 0, hx = x + lean;
  const foot = 32 - lift, top = 22 + dy, plain = o.plain, hand = o.gloves === false ? "m" : "n", sl = plain ? "y" : "w";
  const feet = o.legs === 1 ? [-4, 2] : o.legs === 2 ? [-2, 3] : [-3, 1];
  if (plain) { for (const f of feet) for (let y = top + 4; y < foot; y++) H(x + f, x + f + 1, y, "b"); H(x - 3, x + 3, top + 4, "b"); }
  for (const f of feet) H(x + f - (f < 0 ? 1 : 0), x + f + (f < 0 ? 1 : 2), foot, "k");
  for (let y = top + 4; y < foot && !plain; y++) { const k = (y - top - 4) / Math.max(1, foot - top - 5), hw = Math.round(4 + k * (1 + (o.bell || 0))); H(x - hw, x + hw, y, "w"); for (const q of [-2, 2]) P(x + Math.round(q * (1 + k * 0.4)), y, "j"); }
  for (let y = top; y <= top + 4; y++) { H(hx - 4, hx + 4, y, plain ? "y" : o.tunic === false ? "w" : "T"); if (o.tunic === false) { P(hx - 2, y, "j"); P(hx + 2, y, "j"); } }
  for (const s of [-1, 1]) {
    if (o.hold && s < 0) { line(g, hx - 5, top, hx - 9, top - 3, sl); line(g, hx - 9, top - 3, hx - 8, top - 8, sl); line(g, hx - 5, top + 1, hx - 9, top - 2, "c"); continue; }
    line(g, hx + s * 5, top, hx + s * 6, top + 3, sl); line(g, hx + s * 6, top + 3, hx + s * 3, top + 3, sl); glove(g, hx + (s < 0 ? -3 : 2), top + 2, hand);
  }
  const my = 14 + dy;
  if (o.face) {
    H(hx - 3, hx + 3, my, "k"); H(hx - 4, hx + 4, my + 1, "k"); for (let r = 2; r <= 7; r++) H(hx - 3, hx + 3, my + r, "m");
    const u = o.look ? 1 : 0; P(hx - 2, my + 4 - u, "k"); P(hx + 2, my + 4 - u, "k"); H(hx - 1, hx + 1, my + 6 - u, "a");
  } else kidMask(P, H, hx, my);
  if (!o.bare) {
    const brim = (o.down ? 22 : 13 + (o.hat || 0)) + dy, tall = o.down ? 9 : 5;
    for (let k = 1; k <= tall; k++) H(hx - 4 - (k > 2 ? 1 : 0), hx + 4 + (k > 2 ? 1 : 0), brim - k, k === tall || k === 3 ? "t" : "T");
    H(hx - 6, hx + 6, brim, "x"); H(hx - 7, hx + 7, brim - 1, "t"); for (const s of [-1, 1]) P(hx + s * 7, brim - 2, "t");
    plumes(P, hx, brim - tall - 1, o.plume, true);
    if (o.up) pushedUp(P, H, hx, brim + 1, 4);
    if (o.hold) { H(hx - 9, hx - 7, brim - 2, "n"); H(hx - 9, hx - 7, brim - 1, "n"); H(hx - 9, hx - 7, brim, "c"); }
  }
  return out(g);
}
const kidSheet = (kind) => {
  const wind = kind === "windL" || kind === "windR", k = (o) => kidChin({ ...o, hold: wind, bell: WETS.includes(kind) ? 0 : o.bell, plume: kind === "puff" ? "high" : wind || WETS.includes(kind) ? kind : o.plume, ...(kind === "up" ? { face: true, up: true } : {}) });
  return tint([k({}), k({ lean: -1, legs: 1 }), k({ lean: 1, legs: 2 }), k({ crouch: 1, bell: 1 }), k({ lift: 2, hat: 1, plume: "low" }), k({ bell: 2, hat: -2, plume: "high" }), k({ down: true, legs: 1 }), k({ down: true, legs: 2 })], { T: "2", F: "r", G: "d", R: "R" });
};
const KID = Object.fromEntries(KINDS.map((k) => [`k${k}`, k === "wet" ? WETS.flatMap(kidSheet) : kidSheet(k)]));
const kidDust = thrice(dustOn(KID.kplain, 3)), kidCaps = snowTop(KID.kplain, { on: "rd" });
// dressing: the uncle's stages on the chinelo's grid (each: standing, two steps of the walk, three more), the boy's on his own (each: as he is, two steps, looking up)
const stage3 = (o, more) => tint([chin(o), chin({ ...o, legs: 1 }), chin({ ...o, legs: 2 }), ...(more || [o, o, o]).map(chin)], { T: "1", F: "y", G: "8", R: "R", B: "B" });
const IN_ROBE = { mask: "face", hat: false, tunic: false, gloves: false };
const STAGES = {
  // 3 the robe held up, 4 over his head, 5 his head out of it: one sheet, so that he never has four arms
  dress0: stage3({ plain: true, carry: true, mask: "face", hat: false, gloves: false }, [{ over: "up" }, { over: true }, IN_ROBE]), dress2: stage3(IN_ROBE), dress3: stage3({ mask: "face", hat: false, gloves: false }),
  dress4: stage3({ mask: "face", hat: false }), dress5: stage3({ hat: false, arms: "mask" }), dress6: stage3({ hat: false }), dress7: stage3({}),
};
const boy4 = (o) => tint([kidChin(o), kidChin({ ...o, legs: 1 }), kidChin({ ...o, legs: 2 }), kidChin({ ...o, look: true })], { T: "2", F: "r", G: "d", R: "R" });
const BOY = {
  boy0: boy4({ plain: true, face: true, gloves: false, bare: true }), boy2: boy4({ face: true, tunic: false, gloves: false, bare: true }), boy4: boy4({ face: true, bare: true }), boy5: boy4({ bare: true }),
  boyHat: tint([kidChin({}), kidChin({ hat: 4 }), kidChin({ legs: 1 }), kidChin({ legs: 2 })], { T: "2", F: "r", G: "d", R: "R" }),
};
const KID_HAT = (() => { const g = grid(19, 12), [P, H] = pen(g), y = 11, x = 9; for (let k = 1; k <= 5; k++) H(x - 4 - (k > 2 ? 1 : 0), x + 4 + (k > 2 ? 1 : 0), y - k, k === 5 || k === 3 ? "t" : "T"); H(x - 6, x + 6, y, "x"); H(x - 7, x + 7, y - 1, "t"); P(x - 7, y - 2, "t"); P(x + 7, y - 2, "t"); plumes(P, x, y - 6, undefined, true); return tint([out(g)], { T: "2", F: "r", G: "d" })[0]; })();

// ---- people: 20 x 27, feet on the last row, facing right
// o: kid, woman, hat (straw), shirt (a palette letter), low (trousers or skirt), arms, legs, shake (the head), scarf,
// cape, hood, drum, tuba, trumpet, trombone, chair, boy (a child on the arm: tap 1 his arm up, 2 down on her shoulder), fan, look (head up), laugh,
// one (the other hand holds the umbrella)
function person(o = {}) {
  const g = grid(22, 30), [P, H, V] = pen(g), x = 8, kid = o.kid;
  const head = kid ? 14 : 8, torso = head + 7, legs = torso + (kid ? 5 : 7), foot = 29, hx = x + (o.shake || 0);
  // legs
  const feet = o.legs === 1 ? [-3, 3] : o.legs === 2 ? [0, 1] : [-2, 2];
  for (const f of feet) { for (let y = legs; y < foot; y++) H(x + Math.round((f * (y - legs)) / (foot - legs)) - (f < 0 ? 1 : 0), x + Math.round((f * (y - legs)) / (foot - legs)) + (f < 0 ? 0 : 1), y, o.woman ? "m" : o.low || "B"); H(x + f - (f < 0 ? 1 : 0), x + f + (f < 0 ? 1 : 2), foot, "a"); }
  if (o.woman) for (let y = legs - 1; y < legs + (kid ? 3 : 5); y++) { const w = 3 + Math.round((y - legs + 1) / 2); H(x - w, x + w, y, o.low || "d"); }
  for (let y = torso; y < legs; y++) H(x - 3, x + 3, y, o.shirt || "C");
  // the head
  H(hx - 2, hx + 2, head, "k"); H(hx - 3, hx + 3, head + 1, "k");
  const up = o.look ? 1 : 0;
  for (let y = head + 2; y <= head + 6; y++) H(hx - 2, hx + 2, y, "m");
  P(hx - 3, head + 2, "k"); P(hx - 3, head + 3, "k");
  P(hx - 1, head + 3 - up, "k"); P(hx + 2, head + 3 - up, "k"); if (o.laugh) { H(hx - 1, hx + 2, head + 4, "n"); H(hx - 1, hx + 2, head + 5, "d"); H(hx, hx + 1, head + 6, "d"); } else H(hx, hx + 1, head + 5 - up, "a");
  if (o.woman) for (let y = head + 2; y <= head + 8; y++) { P(hx - 3, y, "k"); P(hx - 4, y, "k"); }
  if (o.grey) { H(hx - 2, hx + 2, head, "c"); H(hx - 3, hx + 3, head + 1, "c"); for (let y = head + 2; y <= head + 5; y++) P(hx - 3, y, "c"); P(hx - 4, head + 3, "c"); P(hx - 4, head + 4, "c"); for (let y = head + 5; y <= head + 8; y++) P(hx - 4, y, "."); }
  if (o.hat) { H(hx - 2, hx + 2, head - 1, "t"); H(hx - 2, hx + 2, head, "x"); H(hx - 5, hx + 5, head + 1, "t"); }
  if (o.scarf) { H(x - 3, x + 3, torso, "r"); H(x - 3, x + 3, torso - 1, "r"); V(x - 3, torso, torso + 3, "r"); }
  const sh = torso + 1, sl = o.shirt || "C";
  const arm = (pts, col = sl) => { for (let i = 1; i < pts.length; i++) { line(g, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], col); } const [a, b] = pts[pts.length - 1]; H(a, a + 1, b, "m"); H(a, a + 1, b + 1, "m"); };
  const A = o.arms || "side", len = kid ? 3 : 5;
  if (A === "side" || (o.one && ["hold", "chest"].includes(A))) { arm([[x - 4, sh], [x - 5, sh + len]]); if (!o.one && !o.fan) arm([[x + 4, sh], [x + 5, sh + len]]); }
  else if (A === "reach") { arm([[x - 4, sh], [x - 5, sh + len]]); arm([[x + 4, sh], [x + 7, sh + 2], [x + 10, sh + 2]]); }
  else if (A === "high") { arm([[x - 4, sh], [x - 5, sh + len]]); arm([[x + 4, sh], [x + 8, sh - 1], [x + 10, sh - 6]]); }
  else if (A === "up") { arm([[x - 3, sh], [x + 2, sh - 6], [x + 7, head - 3]]); arm([[x + 4, sh], [x + 9, sh - 4], [x + 11, head - 2]]); }
  else if (A === "hold") { arm([[x - 4, sh], [x - 2, sh + 4], [x + 3, sh + 3]]); arm([[x + 4, sh], [x + 6, sh + 3], [x + 8, sh + 1]]); }
  else if (A === "chest") { arm([[x - 4, sh], [x - 5, sh + 3], [x - 2, sh + 2]]); arm([[x + 4, sh], [x + 5, sh + 3], [x + 2, sh + 2]]); }
  else if (A === "tap") { arm([[x - 4, sh], [x - 5, sh + len]]); arm([[x + 4, sh], [x + 6, sh + 1], [x + 6, sh - 2]]); }
  // the band's plastic capes lie over the shoulders, under what is in the hands
  if (o.cape) { for (let y = torso - 1; y <= legs + 1; y++) { const w = 4 + Math.round((y - torso) / 3); H(x - w, x + w, y, "C"); if ((y + 1) % 3 === 0) P(x - w + 2, y, "n"); } if (o.hood) { for (let y = head - 1; y <= head + 7; y++) { P(hx - 3, y, "C"); P(hx - 4, y, "C"); P(hx + 3, y, "C"); } H(hx - 3, hx + 3, head - 1, "C"); H(hx - 3, hx + 3, head, "C"); } }
  // instruments, held in those hands
  if (o.tuba === "up" || o.tuba === "tip") {
    const tip = o.tuba === "tip";
    if (tip) { // turned over, the bell at the ground, well clear of him
      for (let y = torso - 4; y <= torso + 2; y++) H(x + 5, x + 12, y, y === torso - 2 || y === torso ? "x" : "f");
      for (let y = torso + 3; y <= foot - 7; y++) H(x + 8, x + 10, y, "f");
      H(x + 7, x + 11, foot - 6, "f"); H(x + 5, x + 13, foot - 5, "f"); H(x + 4, x + 13, foot - 4, "y"); H(x + 5, x + 12, foot - 3, "x");
      line(g, x + 3, sh, x + 5, torso + 2, sl); H(x + 5, x + 6, torso + 2, "m"); H(x + 11, x + 12, torso - 1, "m");
    } else { for (let y = torso - 1; y <= torso + 6; y++) H(x + 2, x + 8, y, y === torso + 1 || y === torso + 4 ? "x" : "f"); for (let y = 3; y <= torso - 2; y++) H(x + 6, x + 8, y, "f"); H(x + 3, x + 11, 2, "f"); H(x + 2, x + 12, 1, "f"); H(x + 1, x + 13, 0, "y"); H(x + 4, x + 10, 3, "x"); }
    if (!tip) { H(x + 4, x + 5, torso + 3, "m"); H(x + 4, x + 5, torso + 4, "m"); }
  }
  if (o.trumpet) { H(x + 2, x + 10, head + 5, "f"); H(x + 4, x + 9, head + 7, "f"); V(x + 11, head + 3, head + 7, "f"); V(x + 12, head + 2, head + 8, "y"); H(x + 5, x + 6, head + 6, "m"); H(x + 8, x + 9, head + 6, "m"); }
  if (o.trombone) { H(x + 2, x + 13, head + 5, "f"); H(x + 3, x + 13, head + 8, "x"); V(x + 13, head + 5, head + 8, "f"); V(x + 7, head + 2, head + 5, "y"); V(x + 8, head + 1, head + 6, "y"); H(x + 5, x + 6, head + 6, "m"); H(x + 10, x + 11, head + 6, "m"); }
  if (o.drum) {
    const cy = torso + 5;
    for (let dx = -7; dx <= 7; dx++) for (let dy = -7; dy <= 7; dy++) { const d = dx * dx + dy * dy; if (d <= 52) px(g, x + 5 + dx, cy + dy, d > 36 ? "d" : d > 28 ? "t" : "w"); }
    H(x + 3, x + 8, cy - 9, "y"); H(x + 5, x + 6, cy - 8, "x");
    if (o.cape) for (let dy = -7; dy <= 3; dy++) for (let dx = -8; dx <= 8; dx++) if (dx * dx + dy * dy <= 64 && dy <= 2 + (dx & 1)) px(g, x + 5 + dx, cy + dy, (dx + dy + 20) % 6 === 0 ? "n" : dy === 2 + (dx & 1) ? "W" : "C"); // the plastic over the drum
    const by = o.beat ? cy : cy - 3;
    line(g, x - 4, sh, x - 5, sh + 3, sl); H(x - 5, x - 4, by + 1, "m"); line(g, x - 3, by + 1, x + 1, by, "b"); H(x + 1, x + 2, by - 1, "n"); H(x + 1, x + 2, by, "n");
    H(x + 7, x + 8, cy - 10, "m"); line(g, x + 4, sh, x + 7, cy - 10, sl);
  }
  if (o.chair) { V(x + 6, sh - 2, sh + 12, "b"); V(x + 7, sh - 2, sh + 12, "a"); H(x + 7, x + 13, sh + 5, "b"); V(x + 13, sh + 5, sh + 12, "b"); H(x + 6, x + 7, sh + 2, "m"); H(x + 8, x + 9, sh + 4, "m"); }
  if (o.boy) {
    const bx = x + 8, by = torso - 4;
    H(bx - 2, bx + 2, by, "k"); H(bx - 2, bx + 2, by + 1, "k"); for (let y = by + 2; y <= by + 5; y++) H(bx - 2, bx + 2, y, "m"); P(bx - 1, by + 3, "k"); P(bx + 1, by + 3, "k"); H(bx - 1, bx, by + 5, "a");
    for (let y = by + 6; y <= by + 11; y++) H(bx - 2, bx + 3, y, "e");
    H(bx + 1, bx + 2, by + 12, "B"); H(bx + 1, bx + 2, by + 13, "B"); V(bx + 3, by + 12, by + 14, "a");
    if (o.tap === 1) { line(g, bx + 3, by + 7, bx + 5, by + 3, "9"); line(g, bx + 5, by + 3, bx + 4, by - 1, "9"); H(bx + 4, bx + 5, by - 3, "m"); H(bx + 4, bx + 5, by - 2, "m"); }
    else { const u = o.tap === 2 ? 0 : 1; line(g, bx + 2, by + 7, bx - 3, by + 6 + u, "9"); line(g, bx + 2, by + 8, bx - 3, by + 7 + u, "9"); H(bx - 5, bx - 4, by + 6 + u, "m"); H(bx - 5, bx - 4, by + 7 + u, "m"); }
    line(g, x + 2, sh + 6, bx + 2, by + 10, sl); H(bx + 2, bx + 3, by + 11, "m");
  }
  if (o.fan) { // a round straw fan, waved from side to side
    const fx = o.fan > 1 ? x + 7 : x + 10, fy = o.fan > 1 ? sh - 9 : sh - 6;
    arm([[x + 4, sh], [x + 8, sh + 1], [x + 8, sh - 2]]); line(g, x + 9, sh - 3, fx, fy + 2, "a");
    for (let dx = -3; dx <= 3; dx++) for (let dy = -3; dy <= 3; dy++) { const d = dx * dx + dy * dy; if (d <= 11) px(g, fx + dx, fy + dy, d > 6 ? "4" : "y"); }
  }
  return out(g);
}
const sheet = (base, list) => list.map((o) => person({ ...base, ...o }));
// band frames: 0 stand, 1 2 walk, 3 play (the drum's beater down), 4 the tuba emptied
const BAND = { tuba: { shirt: "v", hat: true, tuba: "up", arms: "none" }, drum: { shirt: "v", hat: true, drum: true, arms: "none" }, tr1: { shirt: "v", hat: true, trumpet: true, arms: "none" }, tr2: { shirt: "v", hat: true, trumpet: true, arms: "none" }, bone: { shirt: "v", hat: true, trombone: true, arms: "none" } };
const bandSheet = (b, cape) => sheet({ ...b, cape }, [{}, { legs: 1 }, { legs: 2 }, { beat: true }, b.tuba ? { tuba: "tip" } : {}]);
// people's frames: 0 stand, 1 2 walk or step, 3 reach out, 4 5 head shaken, 6 arms up, 7 hands at chest, 8 an arm high, 9 fan, 10 fan, 11 look up, 12 holding, 13 14 laughing, 15 16 stepping with a hand held out
const FOLK = {
  woman: { woman: true, shirt: "n", low: "1" }, girl: { kid: true, woman: true, shirt: "y", low: "5" },
  father: { hat: true, shirt: "2", low: "b" }, mother: { woman: true, shirt: "4", low: "A", boy: true },
  mum: { woman: true, shirt: "6", low: "B" }, gran: { woman: true, grey: true, shirt: "3", low: "5" },
};
const folkSheet = (o, more = {}) => sheet({ ...o, ...more }, [{}, { legs: 1 }, { legs: 2 }, { arms: "reach" }, { shake: -2 }, { shake: 2 }, { arms: "up" }, { arms: "chest" }, { arms: "high" }, { fan: 1 }, { fan: 2 }, { look: true }, { arms: "hold" }, { laugh: true, arms: "hold", shake: -1 }, { laugh: true, arms: "chest", shake: 1 }, { arms: "reach", legs: 1 }, { arms: "reach", legs: 2 }]);
const motherSheet = (more = {}) => sheet({ ...FOLK.mother, arms: "none", ...more }, [{}, { legs: 1 }, { legs: 2 }, { tap: 1 }, { tap: 2 }]);
// the grandmother on her chair: feet 0 down, 1 2 the step; o.empty: the chair alone; o.laugh
function granny(step, o = {}) {
  const g = grid(18, 24), [P, H, V] = pen(g), x = 7;
  V(1, 6, 23, "b"); V(2, 6, 23, "a"); H(2, 11, 17, "b"); V(11, 18, 23, "b");
  if (o.empty) return out(g);
  H(x - 2, x + 2, 2, "c"); H(x - 3, x + 3, 3, "c"); for (let y = 4; y <= 8; y++) H(x - 2, x + 2, y, "m"); P(x - 3, 4, "c"); P(x - 3, 5, "c"); P(x - 3, 2, "c"); P(x - 4, 3, "c");
  P(x - 1, 5, "k"); P(x + 2, 5, "k"); if (o.laugh) { H(x - 1, x + 2, 6, "n"); H(x - 1, x + 2, 7, "d"); } else H(x, x + 1, 7, "a");
  for (let y = 9; y <= 15; y++) H(x - 3, x + 3, y, o.scarf && y < 11 ? "r" : "3");
  H(x - 3, x + 7, 16, "5"); H(x - 2, x + 8, 17, "5"); line(g, x - 3, 10, x, 14, "3"); H(x + 1, x + 2, 14, "m"); H(x + 3, x + 4, 15, "m"); line(g, x + 3, 10, x + 3, 14, "3");
  const a = step === 1 ? -2 : 0, b = step === 2 ? -2 : 0;
  V(x + 5, 18, 22 + a, "m"); H(x + 5, x + 7, 23 + a, "a"); V(x + 8, 18, 22 + b, "m"); H(x + 8, x + 10, 23 + b, "a");
  return out(g);
}
// the dog: 0 1 trotting, 2 lying
function dog(f) {
  const g = grid(14, 10), [P, H, V] = pen(g), y = f === 2 ? 3 : 0;
  H(2, 9, 4 + y, "l"); H(2, 9, 5 + y, "l"); H(3, 9, 6 + y, "l"); H(9, 11, 2 + y, "l"); H(9, 13, 3 + y, "l"); H(10, 12, 4 + y, "l"); P(9, 1 + y, "a"); P(10, 2 + y, "a"); P(11, 3 + y, "k"); P(13, 3 + y, "k"); P(1, 3 + y, "l"); P(0, 2 + y, "l");
  if (f === 2) H(10, 13, 9, "l"); else for (const [x, dx] of [[3, f], [5, -f], [8, f], [10, -f]]) { V(x, 7, 8, "l"); P(x + dx, 9, "b"); }
  return out(g);
}
// the cat: 0 1 walking, 2 up on its hind legs, a paw on the plume in front of it, 3 the same, its nose at it
function cat(f) {
  const g = grid(17, 17), [P, H, V] = pen(g), E = "E";
  if (f < 2) {
    for (let y = 11; y <= 13; y++) H(2, 10, y, E); for (let y = 8; y <= 10; y++) H(9, 13, y, E); P(9, 7, E); P(13, 7, E); P(10, 9, "y"); P(12, 9, "y"); V(1, 7, 11, E); P(2, 7, E);
    for (const x of [3, 5, 8]) V(x + f, 14, 16, E); V(10 - f, 14, 16, E);
    return out(g);
  }
  for (let y = 8; y <= 15; y++) H(4 + (y < 11 ? 1 : 0), 9, y, E); H(3, 10, 16, E); H(1, 3, 15, E); P(0, 14, E); P(0, 13, E);
  const h = f === 3 ? 1 : 0; for (let y = 4; y <= 7; y++) H(6 + h, 10 + h, y, E); P(6 + h, 3, E); P(10 + h, 3, E); P(8 + h, 5, "y"); P(10 + h, 5, "y");
  line(g, 9, 9, 14, 6, E); line(g, 9, 10, 14, 7, E); H(14, 15, 5, "w"); H(14, 15, 6, "w");
  line(g, 9, 12, 12, 13, E);
  return out(g);
}
// the chest: a free end for the cat, then n hats, each with its mask lying beside it, whole; the robe on its nail over the free end. f 1: the
// first hat's plumes stir in the draught
const CHEST = { free: 18, pitch: 30, hat: 8, mask: 21 };
function chestArt(f, n) {
  const W = CHEST.free + n * CHEST.pitch, g = grid(W, 44), [P, H, V] = pen(g), top = 34;
  // the robe: the nail, the collar on it and the dark neck, two shoulders, two empty sleeves hanging free of the body, the hem clear of the chest
  const r0 = 10;
  H(r0 - 1, r0 + 1, 0, "k"); H(r0 - 1, r0 + 1, 1, "x"); P(r0, 2, "k"); P(r0, 3, "k");
  for (let y = 4; y <= 28; y++) { const w = y < 5 ? 2 : y < 6 ? 4 : y < 7 ? 6 : y < 8 ? 7 : y < 20 ? 4 : y < 25 ? 5 : 6; H(r0 - w, r0 + w, y, "w"); if (y > 7) for (const q of [-3, -2, 2, 3]) P(r0 + q, y, "j"); if (y > 7) P(r0, y, "c"); }
  H(r0 - 1, r0 + 1, 5, "B"); H(r0 - 1, r0 + 1, 6, "B"); P(r0, 7, "B"); for (const s of [-1, 1]) { P(r0 + s * 2, 5, "j"); P(r0 + s * 2, 6, "j"); P(r0 + s, 7, "j"); }
  for (const s of [-1, 1]) for (let y = 8; y <= 18; y++) { const a = y < 11 ? 6 : 7; for (let q = a; q < a + 3; q++) P(r0 + s * q, y, y === 17 ? "j" : q === a ? "c" : "w"); }
  for (let y = top; y <= 43; y++) H(0, W - 1, y, y === top || y === 38 ? "a" : "b");
  for (const x of [1, W - 2]) V(x, top, 43, "x"); H((W >> 1) - 2, (W >> 1) + 2, 36, "y");
  for (let k = 0; k < n; k++) {
    const x = CHEST.free + k * CHEST.pitch, h = grid(W, 44), [Ph, Hh] = pen(h);
    hat(Ph, Hh, x + CHEST.hat, top - 1);
    if (!k && f) { const [Q] = tiltPens(Ph, x + CHEST.hat, top - 8, 0.4, 0); plumes(Q, x + CHEST.hat, top - 8); } else plumes(Ph, x + CHEST.hat, top - 8);
    const [d, e] = [[4, "r"], [3, "j"], [1, "e"]][k];
    const own = tint([out(h)], { T: DANCERS[d][0], F: e, G: { r: "d", j: "u", e: "9" }[e] })[0];
    own.forEach((row, y) => [...row].forEach((ch, c) => { if (ch !== ".") P(c, y, ch); }));
    pushedUp(P, H, x + CHEST.mask, top - 1); // his mask on its back, the beard to the front
  }
  return out(g);
}
const roomArt = (w) => { const g = grid(w, 44); for (let y = 0; y < 44; y++) for (let x = 0; x < w; x++) px(g, x, y, y > 41 ? "a" : y === 41 ? "B" : "A"); return out(g); };
// the door of a house, shut (0) and open (1)
// a house front: tiled eaves over an ochre wall, a door; the corner one has a window instead of an open door
const door = (open, corner) => {
  const g = grid(28, 34), [P, H, V] = pen(g);
  H(2, 25, 0, "d"); H(1, 26, 1, "r"); H(0, 27, 2, "d"); H(0, 27, 3, "r"); for (let x = 0; x < 28; x += 3) P(x, 3, "d");
  for (let y = 4; y <= 33; y++) H(2, 25, y, "t");
  V(2, 4, 33, "x"); V(25, 4, 33, "x"); H(2, 25, 33, "a");
  if (corner) { for (let y = 11; y <= 20; y++) H(8, 19, y, "a"); V(13, 12, 19, "x"); H(9, 18, 15, "x"); }
  else { H(6, 21, 7, "x"); for (let y = 8; y <= 32; y++) H(7, 20, y, open ? "0" : "b"); V(6, 8, 32, "x"); V(21, 8, 32, "x"); if (!open) { V(13, 9, 32, "a"); P(17, 21, "y"); } else { V(7, 8, 32, "b"); V(8, 9, 32, "b"); } }
  return out(g);
};
// the garden wall between the corner house and the card's end, as high as a dancer's brim
const wallArt = (() => { const g = grid(28, 27), [P, H] = pen(g); H(0, 27, 0, "d"); H(0, 27, 1, "r"); H(0, 27, 2, "d"); for (let x = 1; x < 28; x += 4) P(x, 1, "d"); for (let y = 3; y < 27; y++) H(0, 27, y, "l"); for (let y = 7; y < 26; y += 5) for (let x = (y % 2) * 4 + 1; x < 27; x += 9) H(x, x + 4, y, "x"); H(0, 27, 26, "a"); return out(g); })();
// one wide umbrella for two, the young woman's own hand on its shaft: put on her grid one column to the left
const WIDE_UMBRELLA = (() => {
  const g = grid(35, 21), [P, H, V] = pen(g), c = 17;
  [3, 8, 12, 14, 16].forEach((w, y) => { H(c - w, c + w, y, "v"); P(c - w, y, "u"); P(c + w, y, "u"); }); H(c - 3, c + 3, 0, "u"); H(0, 34, 5, "u"); for (let x = 0; x < 35; x += 4) P(x, 6, "u");
  V(c, 6, 20, "k"); line(g, 12, 16, 16, 17, "n"); line(g, 12, 17, 16, 18, "n"); H(c - 1, c, 16, "m"); H(c - 1, c, 17, "m");
  return out(g);
})();
// the straight tunic as she holds it up, flat, with its neck
const TUNIC = (() => { const g = grid(15, 9), [, H] = pen(g); for (let y = 0; y < 9; y++) H(0, 14, y, "1"); H(5, 9, 0, "."); H(6, 8, 1, "."); H(0, 14, 8, "d"); return out(g); })();
// a dancer on the step, from the front, his mask pushed up: 0 hands in his lap, 1 drinking, 2 a bowl held out on his right, 3 his left
// hand out for it, 4 5 fanning with his own hat, 6 the feet twitching, 7 both wrists held out on his right, 8 the bowl
// in his lap, 9 the bowl in the hand on his left, 10 the right hand still out, 11 the bowl poured out on his left, 12 a hand on his
// hat beside him. Two men sit SIT_GAP px apart: the bowl of 2 and the next one's 9 are at the same place.
const SIT_GAP = 64, SIT_HAT = 16;
function sit(f) {
  const g = grid(61, 36), [P, H] = pen(g), x = 30, foot = 35, arm = arms(g);
  const bowl = (bx, by, tip) => { if (tip) { H(bx - 2, bx + 1, by, "l"); H(bx - 1, bx + 2, by + 1, "b"); H(bx, bx + 2, by + 2, "b"); for (let y = by + 1; y < by + 8; y++) P(bx - 3, y, y & 1 ? "v" : "g"); P(bx - 4, by + 7, "g"); } else { H(bx - 3, bx + 3, by, "l"); H(bx - 2, bx + 2, by, "g"); H(bx - 3, bx + 3, by + 1, "b"); H(bx - 2, bx + 2, by + 2, "b"); } };
  for (let y = 20; y <= 26; y++) H(x - (y > 20 ? 6 : 5), x + (y > 20 ? 6 : 5), y, "T");
  for (let y = 27; y <= 33; y++) { const w = y < 30 ? 7 : 6; H(x - w, x + w, y, "w"); for (const q of [-4, -3, 3, 4]) P(x + q, y, "j"); P(x, y, y > 29 ? "k" : "c"); }
  const toe = f === 6 ? 1 : 0;
  for (const s of [-1, 1]) { H(x + (s < 0 ? -5 : 2), x + (s < 0 ? -2 : 5), foot - 1 - toe, "k"); H(x + (s < 0 ? -6 : 2), x + (s < 0 ? -2 : 6), foot - toe, "k"); }
  face(P, H, x, 11, true); pushedUp(P, H, x, 12);
  const L = [x - 7, 21], R = [x + 7, 21], lapL = () => { arm([L, [x - 8, 24], [x - 4, 26]]); glove(g, x - 4, 25); }, lapR = () => { arm([R, [x + 8, 24], [x + 4, 26]]); glove(g, x + 3, 25); };
  const outR = () => { arm([R, [x + 9, 23], [x + 12, 23]]); glove(g, x + 13, 23); }, outL = () => { arm([L, [x - 9, 23], [x - 12, 23]]); glove(g, x - 14, 23); };
  if (f === 1) { arm([L, [x - 9, 23], [x - 5, 19]]); arm([R, [x + 9, 23], [x + 5, 19]]); bowl(x, 17); glove(g, x - 5, 17); glove(g, x + 4, 17); }
  else if (f === 2) { lapL(); bowl(x + 16, 22); outR(); }
  else if (f === 3) { outL(); lapR(); }
  else if (f === 4 || f === 5) {
    const hy = f === 5 ? 15 : 20, h = hatRows; lapL(); arm([R, [x + 9, 22], [x + 12, hy]]);
    h.forEach((row, r) => [...row].forEach((ch, c) => { if (ch !== ".") P(x + 13 + (15 - r), hy - 10 + c, ch); })); glove(g, x + 12, hy);
  }
  else if (f === 7) { lapL(); outR(); arm([[x + 2, 24], [x + 8, 26], [x + 12, 26]]); glove(g, x + 13, 26); }
  else if (f === 8) { lapL(); lapR(); bowl(x, 24); glove(g, x - 4, 25); glove(g, x + 3, 25); }
  else if (f === 9) { bowl(x - 16, 22); outL(); lapR(); }
  else if (f === 10) { lapL(); outR(); }
  else if (f === 11) { bowl(x - 15, 18, true); arm([L, [x - 9, 21], [x - 12, 20]]); glove(g, x - 13, 19); lapR(); }
  else if (f === 12) { lapL(); const top = foot - 5 - 15; hatRows.forEach((row, r) => [...row].forEach((ch, c) => { if (ch !== ".") P(x + SIT_HAT - 10 + c, top + r, ch); })); arm([R, [x + 9, 24], [x + 10, 27]]); glove(g, x + 9, 28); }
  else { lapL(); lapR(); }
  return out(g);
}
const SIT = Array.from({ length: 13 }, (_, f) => sit(f));
const SITS = Object.fromEntries(DANCERS.map((_, d) => [`q${d}`, colour(SIT, d)]));
const sitDust = dustOn(SIT, 3);
// the step under the arcade, and the clay jar of water at its end (1: the bowl taken from it)
const stepArt = (w) => { const g = grid(w, 6); for (let y = 0; y < 6; y++) hl(g, 0, w - 1, y, y === 0 ? "c" : y === 5 ? "E" : "W"); for (let x = 14; x < w; x += 22) for (let y = 1; y < 5; y++) px(g, x, y, "E"); return out(g); };
const jarArt = (taken) => { const g = grid(13, 18), [P, H] = pen(g); [3, 4, 5, 6, 6, 6, 5, 5, 4, 3].forEach((w, i) => H(6 - w, 6 + w, 8 + i, i === 3 ? "4" : "h")); H(3, 9, 7, "d"); H(2, 10, 6, "h"); H(3, 9, 6, "v"); if (!taken) { H(3, 9, 3, "l"); H(3, 9, 4, "b"); H(4, 8, 5, "b"); } return out(g); };
// the man going home, seen from the side he walks to (right): his mask pushed up, the small one asleep on his shoulder in its
// robe, its feet hanging clear, and his own tall hat held by the brim in the hand behind him, upside down, its plumes nodding
function homeFrame(f) {
  const g = grid(46, 38), [P, H] = pen(g), x = 24, k = f >> 1, foot = 37, arm = arms(g);
  for (const q of f & 1 ? [-5, 2] : [-3, 0]) { H(x + q, x + q + 3, foot, "k"); H(x + q, x + q + 2, foot - 1, "k"); }
  robe(P, H, x, 29, foot - 2);
  for (let y = 21; y <= 29; y++) H(x - (y > 21 ? 6 : 5), x + (y > 21 ? 6 : 5), y, "T");
  face(P, H, x, 12, false); pushedUp(P, H, x, 13);
  // the hat, from the brim at his hand down to the tips of the plumes
  const h = grid(21, 16), [Ph, Hh] = pen(h); hat(Ph, Hh, 10, 15); const [Q] = tiltPens(Ph, 10, 8, k ? 0.35 : -0.15, 0); plumes(Q, 10, 8);
  h.forEach((row, r) => row.forEach((ch, c) => { if (ch !== ".") P(x - 23 + c, 18 + (15 - r), ch); }));
  arm([[x - 6, 22], [x - 9, 21], [x - 9, 18]]); glove(g, x - 10, 17);
  // the small one: a small head on his shoulder, eyes shut, the little robe down to his hip, two feet hanging free that move with the drum
  for (let y = 21; y <= 24; y++) H(x + 3, x + 8, y, "2"); for (let y = 25; y <= 28; y++) { H(x + 3, x + 8, y, "w"); P(x + 4, y, "j"); P(x + 7, y, "j"); } H(x + 3, x + 8, 28, "W");
  H(x + 6, x + 9, 15, "k"); H(x + 5, x + 10, 16, "k"); for (let y = 17; y <= 20; y++) { H(x + 5, x + 9, y, "m"); P(x + 10, y, "k"); } H(x + 5, x + 6, 18, "a"); H(x + 8, x + 9, 18, "a"); P(x + 7, 20, "a");
  for (const [fx, u] of [[4, k ? 2 : 0], [7, k ? 0 : 2]]) { for (let y = 29; y <= 31 - u; y++) P(x + fx, y, "m"); H(x + fx, x + fx + 1, 32 - u, "k"); }
  arm([[x + 6, 22], [x + 11, 24], [x + 6, 26]]); glove(g, x + 4, 25);
  return tint([out(g)], { T: "1", F: "y", G: "8", R: "R" })[0];
}
const HOME = [0, 1, 2, 3].map(homeFrame);
// marks: a note and the drum's slow round beat
const NOTE = [["..yyy", "..y.y", "..y..", "..y..", "yyy..", "yyy.."]];
const RING = [["...yyy...", ".y.....y.", ".........", "y..yyy..y", "y.y...y.y", "y..yyy..y", ".........", ".y.....y.", "...yyy..."]];
// a beat from a drum that is not on the card: thin arcs, one behind the other, open to where it comes from (the right)
const ARCS = [5, 7, 9].map((R) => { const g = grid(9, 21); for (let a = -46; a <= 46; a += 2) { const q = (a * Math.PI) / 180, x = Math.round(R + 1 - R * Math.cos(q)) - 1, y = Math.round(10 + R * 1.1 * Math.sin(q)); px(g, x, y, "8"); px(g, x + 1, y, "y"); } return out(g); });
// a breath: a pale puff with a blue-grey edge, seen on a white card and on the sky
const BREATH = [[".WWW..", "WnnnWW", "WnnnnW", ".WWWW."], ["..WW..", ".WnnW.", ".WnnW.", "..WW.."]];
// one mask under its hat, for a narrow card: 0 down, 1 up, the beard's point bobbing after it
const bustFrame = (f) => { const g = grid(23, 33), [P, H] = pen(g), y = f ? 0 : 2; for (let r = 27 + y; r <= 32; r++) H(11 - Math.min(8, r - 20 - y), 11 + Math.min(8, r - 20 - y), r, "T"); mask(P, H, 11, 17 + y); hat(P, H, 11, 16 + y); plumes(P, 11, 9 + y, f ? "high" : undefined); return tint([out(g)], { T: "1", F: "y", G: "8", R: "R" })[0]; };
// a lamp string: lit 0 to 3 of its three parts
const lampArt = (w, lit) => { const g = grid(w, 13), [P, H] = pen(g), at = (s, x) => s * 3 + Math.round(5 * (1 - (2 * x / (w - 1) - 1) ** 2)); for (let s = 0; s < 3; s++) { for (let x = 0; x < w; x++) P(x, at(s, x), "x"); for (let x = 5 + s * 4; x < w - 3; x += 12) { const yy = at(s, x) + 1; H(x, x + 1, yy, s < lit ? "y" : "g"); H(x, x + 1, yy + 1, s < lit ? "0" : "g"); } } return out(g); };
// the arcade and its deep eaves
const arcadeArt = (w) => { const g = grid(w, 42), [P, H, V] = pen(g); H(0, w - 1, 0, "d"); H(0, w - 1, 1, "r"); H(0, w - 1, 2, "d"); H(0, w - 1, 3, "t"); for (let x = 2; x < w - 3; x += 30) { for (let y = 4; y < 42; y++) H(x, x + 2, y, "t"); for (let i = 0; i < 7; i++) { P(x + 3 + i, 10 - Math.round(Math.sqrt(49 - (7 - i) ** 2)) + 4, "t"); P(x + 29 - i, 10 - Math.round(Math.sqrt(49 - (7 - i) ** 2)) + 4, "t"); } } H(0, w - 1, 41, "x"); return out(g); };
// snow on the road with the crowd's trodden way through it
const roadArt = (w) => { const g = grid(w, 4), [P, H] = pen(g); H(0, w - 1, 2, "n"); H(0, w - 1, 3, "n"); for (let x = 0; x < w; x += 2) px(g, x, 1, "g"); for (let x = 3; x < w - 3; x += 5) { H(x, x + 2, 2, "A"); H(x + 1, x + 3, 3, "C"); } return out(g); };
const yardArt = (() => { const g = grid(70, 22), [P, H, V] = pen(g); for (let y = 8; y < 22; y++) H(0, 69, y, "t"); H(0, 69, 7, "d"); for (let x = 6; x < 69; x += 10) V(x, 10, 21, "x"); for (const cx of [4, 64]) for (let dx = -5; dx <= 5; dx++) for (let dy = -5; dy <= 5; dy++) if (dx * dx + dy * dy < 27) px(g, cx + dx, 6 + dy, "e"); return out(g); })();

const art = (frames, o) => ({ frames, pal: BC_PAL, ...o });
const over = (frames, o) => art(frames, { ring: false, ...o });
const STAGE_WIDTHS = [30, 45, 60, 75, 90, 105, 115];
const ART = {
  ...Object.fromEntries(Object.entries({ ...CHIN, ...STRUT, ...KID }).map(([n, f]) => [n, art(f)])),
  ...Object.fromEntries(Object.entries(WARM).map(([n, f]) => [n, art(f, { pal: WARM_PAL })])),
  dust: over(dustStrip), caps: over(capStrip), kidDust: over(kidDust), kidCaps: over(kidCaps), sitDust: over(sitDust),
  ...Object.fromEntries(Object.entries(BAND).flatMap(([n, b]) => [[n, art(bandSheet(b, false))], [`${n}Wet`, art(bandSheet(b, true))]])),
  ...Object.fromEntries(["woman", "girl", "father", "mum", "gran"].flatMap((n) => [[n, art(folkSheet(FOLK[n]))], [`${n}Cold`, art(folkSheet(FOLK[n], { scarf: true }))], [`${n}One`, art(folkSheet(FOLK[n], { one: true }))], [`${n}ColdOne`, art(folkSheet(FOLK[n], { scarf: true, one: true }))]])),
  mother: art(motherSheet()), motherWet: art(motherSheet({ cape: true, hood: true })), motherCold: art(motherSheet({ scarf: true })),
  ...Object.fromEntries([["", {}], ["Cold", { scarf: true }]].flatMap(([k, o]) => [[`carrier${k}`, art(sheet({ ...FOLK.father, ...o, arms: "none", chair: true }, Array.from({ length: 17 }, (_, i) => ({ legs: i % 3 }))))], [`granny${k}`, art([...[0, 1, 2].map((f) => granny(f, o)), granny(0, { ...o, laugh: true }), granny(1, { ...o, laugh: true })])]])),
  chair: art([granny(0, { empty: true })]),
  dog: art([0, 1, 2].map(dog)), cat: art([0, 1, 2, 3].map(cat)), chest3: art([chestArt(0, 3), chestArt(1, 3)]), chest2: art([chestArt(0, 2), chestArt(1, 2)]),
  ...Object.fromEntries(Object.entries(SITS).map(([n, f]) => [n, art(f)])),
  ...Object.fromEntries(Object.entries({ ...STAGES, ...BOY }).map(([n, f]) => [n, art(f)])),
  ...Object.fromEntries(DANCERS.map((_, d) => [`hat${d}`, art([hatArt(d)])])), hatKid: art([KID_HAT]),
  home: art(HOME), note: art(NOTE), ring: art(RING), arcs: over(ARCS), breath: over(BREATH), jar: art([jarArt(false), jarArt(true)]),
  door: art([door(false), door(true)]), house: art([door(false, true)]), wall: art([wallArt]), umbrella2: art([WIDE_UMBRELLA]), tunic: art([TUNIC]), bust: art([bustFrame(0), bustFrame(1)]),
  yard: over([yardArt]),
  ...Object.fromEntries(STAGE_WIDTHS.flatMap((w) => [[`room${w}`, over([roomArt(w)])], [`arcade${w}`, over([arcadeArt(w)])], [`step${w}`, over([stepArt(w)])], [`lamps${w}`, over([0, 1, 2, 3].map((n) => lampArt(w, n)))], [`road${w}`, over([roadArt(w)])]])),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
function sceneOf(ctx) {
  const c = cell(ctx), d = Math.min(2, ctx.dayIndex || 0);
  if (c === 0) return ["hats-waiting"];
  if (c === 1) return ["dressing"];
  if (c === 2) return d === 0 ? ["band-first", "brinco", "pull-in"] : ["brinco", "little-one", "pull-in"];
  if (c === 3) return d === 1 ? ["brinco", "rest", "little-one"] : ["brinco", "pull-in", "rest"];
  if (c === 4) return ["brinco", "lamps-on"];
  return d === 2 ? ["last-round", "home"] : ["brinco", "home"];
}
// The n-th sequence of a part of the day: in turn; a list that opens once (the Sunday's band, Tuesday's dusk and night) keeps to what follows.
function sceneAt(ctx, n) {
  const list = sceneOf(ctx), c = cell(ctx), d = ctx.dayIndex || 0;
  const once = list[0] === "band-first" || (d === 2 && (c === 4 || c === 5));
  if (!once) return list[n % list.length];
  return n === 0 ? list[0] : list[1 + ((n - 1) % (list.length - 1))];
}
function planOf(ctx) {
  const f = ctx.family, t = Number.isFinite(ctx.temperature) ? ctx.temperature : null;
  const wind = windOf(ctx) >= 2;
  return {
    rain: f === "rain" || f === "storm", storm: f === "storm", wind: wind && f !== "storm", fog: f === "fog", snow: f === "snow",
    cold: f === "snow" || (t != null ? t < 8 : ["freezing", "cold"].includes(ctx.band)),
    hot: t != null ? t >= 28 : ctx.band === "hot",
    dusty: (ctx.dayIndex || 0) >= 1, over: (ctx.dayIndex || 0) >= 2,
  };
}
const STRUT_ORDER = ["red", "yellow", "green"];
// the stage's kind from the card's width
const stageKind = (w) => (w >= 300 ? "square" : w >= 260 ? "mid" : w >= 180 ? "two" : "one");
const NEIGHBOURS = ["woman", "girl", "father", "mother"];
const BEAT = { dance: [1, 2, 3, 4, 5], low: [1, 2, 15, 0], roll: [16, 16, 17, 17], band: [3, 0, 0, 3, 0], walk: [1, 2], dogwalk: [0, 1], kid: [1, 2, 3, 4, 5], feet: [0, 1, 0, 2, 0], fan: [9, 9, 10, 10], laugh: [13, 14], glaugh: [3, 4], tap: [3, 3, 4, 4, 4] };
const STEP_MS = 230;

// ---- the stage
const TALL = 88; // a dancer at the top of his jump, px
const pickStage = (run) => {
  const st = run.bc || (run.bc = {});
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= TALL);
  let card = cards.find((c) => c.el === st.el);
  if (!card) {
    const best = blankFirst(byTop(cards).filter((c) => c.width >= 180), { w: 200, up: TALL }).sort((a, b) => Math.min(b.width, 420) - Math.min(a.width, 420));
    card = best[0] || blankFirst(byTop(cards).filter((c) => c.width >= 100), { w: 100, up: TALL })[0] || null; // narrower than that is nothing wide enough: they cross the bottom
    st.el = card && card.el;
  }
  return card;
};
const widthFor = (w) => STAGE_WIDTHS.reduce((a, b) => (2 * b <= w + 4 ? b : a), STAGE_WIDTHS[0]);

// the street, cut at the card's ends: hills, the trees of the square, low houses, the strings of cut paper, and the road the crowd
// stands on, 24 px deep; on the show's card for all three days
const ROAD = 26;
function streetDraw(box) {
  const w = box.w, H = box.h, wind = box.data.wind, back = H - ROAD;
  let s = `<svg width="${w}" height="${H}" viewBox="0 0 ${w} ${H}" style="display:block;overflow:hidden" shape-rendering="crispEdges">`;
  for (let x = -20; x < w; x += 110) s += `<path d="M${x} ${back}L${x + 70} ${back - 46}L${x + 150} ${back}Z" fill="#5a8a5a" opacity=".25"/>`;
  const cols = ["#f4efe2", "#d9a03c", "#5b8fc4"];
  for (let x = 4, i = 0; x + 44 <= w; x += 74, i++) {
    const h = 24 + (i % 2) * 6;
    s += `<rect x="${x}" y="${back - h}" width="44" height="${h}" fill="${cols[i % 3]}" opacity=".5"/><path d="M${x - 4} ${back - h}h52l-4 -6h-44z" fill="#b0452f" opacity=".75"/><rect x="${x + 16}" y="${back - 17}" width="12" height="17" fill="#6b4a32" opacity=".5"/>`;
  }
  // two trees over the middle of the square, where the band plays; one on a smaller card
  const tree = (x) => { const k = back - 24; s += `<g opacity=".8"><rect x="${x - 3}" y="${k}" width="6" height="${ROAD + 2}" fill="#6a4a2a"/><path d="M${x - 20} ${k - 10}h4v-8h6v-6h8v-4h10v4h8v8h4v12h-4v6h-10v4h-16v-4h-8v-6h-2z" fill="#3c7f45"/><path d="M${x - 12} ${k - 14}h6v4h-6zM${x + 2} ${k - 20}h8v4h-8zM${x - 2} ${k - 6}h10v4h-10z" fill="#5aa35c"/></g>`; };
  if (w >= 300) { tree(Math.round(w / 2 - 52)); tree(Math.round(w / 2 + 84)); } else if (w >= 180) tree(Math.round(w * 0.7));
  s += `<rect x="0" y="${back}" width="${w}" height="${ROAD}" fill="#c9b18a" opacity=".55"/><rect x="0" y="${back}" width="${w}" height="2" fill="#8c7a5c" opacity=".8"/>`;
  for (let x = 6, i = 0; x < w - 8; x += 17, i++) s += `<rect x="${x}" y="${back + 6 + ((i * 7) % 15)}" width="7" height="2" fill="#8c7a5c" opacity=".55"/>`;
  const flags = ["#d2402f", "#f0b429", "#2f8f5b", "#3f6fd1", "#c94f9c"];
  const sag = wind ? 0 : 6;
  s += `<path d="M0 2Q${w / 2} ${2 + 2 * sag} ${w} 2" fill="none" stroke="#6b5a48" stroke-width="1"/>`;
  for (let x = 8, i = 0; x < w - 10; x += 22, i++) {
    const t = x / w, y = 2 + 4 * sag * t * (1 - t);
    s += wind ? `<path d="M${x} ${y}h11v2l-11 6z" fill="${flags[i % 5]}"/>` : `<path d="M${x} ${y}h9v9l-4.5 -3l-4.5 3z" fill="${flags[i % 5]}"/>`;
    s += `<rect x="${x + 2}" y="${y + 2}" width="2" height="2" fill="#fff"/>`;
  }
  box.el.innerHTML = s + "</svg>";
}
function streetFor(run, card, P) {
  const st = run.bc;
  if (!card) return null;
  if (!st.d || st.d.dead) {
    st.d = run.decorate({
      id: "bc-street", zone: "top", h: Math.min(100, Math.floor(card.room) - 2), inset: 0, sink: 2,
      data: { wind: P.wind, el: card.el },
      pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
      draw: streetDraw, grow: fadeIn, leave: fadeOut,
    });
  }
  setDecor(st.d, "el", card.el);
  setDecor(st.d, "wind", P.wind);
  return st.d;
}

// ---- the actors of one sequence
// Who stands nearer lies over who stands further up the road; the scenery (a.bg) under everybody, the marks and the breath over all.
const layer = (X, a) => { a.el.style.zIndex = String(a.bg ? a.bg : -100 + Math.round(a.y - X.y) * 2 + (a.near || 0)); };
function troupe(X) {
  const { C, S, run, P } = X;
  const T = { i: 0, list: new Set(), ms: STEP_MS };
  const alive = (a) => a.el.isConnected && !C.halted && !run.dead;
  // whoever has been given a beat once is in the troupe from then on
  T.set = (a, mode, f) => { T.list.add(a); a.mode = mode; if (mode == null && f != null && alive(a)) C.pose(a, f, a.d); };
  // one beat for everybody
  T.tick = () => {
    T.i++;
    for (const a of T.list) {
      if (!alive(a)) continue;
      // one wind for everybody, whichever way a dancer looks; in rain a strand falls over a mask now and then, and a puff throws the wet plumes up
      const blown = a.d > 0 ? "windL" : "windR";
      if (a.kind && a.kind.startsWith("wind")) C.swap(a, S[a.base + blown + (a.warm || "")]);
      else if (a.kind === "wet") { const t = (T.i + a.d0 * 3) % 20, wet = t < 4 ? 2 : t > 15 ? 1 : 0; if (wet !== (a.wet || 0)) { a.wet = wet; if (a.mode == null && a.f != null) C.pose(a, a.f, a.d); } }
      if (a.hops && T.i % 5 === 3) leap(X, a);
      if (a.mode == null) continue;
      const seq = BEAT[a.mode], f = seq[T.i % seq.length];
      C.pose(a, f, a.d);
      if (a.mode === "dance" && P.snow && f === 5) puff(run, a.x, a.y - 72, { n: 2, spread: 14, colour: "#f4f8fc" });
    }
    if (X.drum && T.i % 5 === 0) X.drum();
  };
  const loop = async () => { while (await C.wait(T.ms)) { if (C.done) return; T.tick(); } };
  loop().catch(() => {});
  return T;
}
// a small jump of somebody in ordinary clothes
const leap = (X, a, h = 6) => { if (!X.C.halted && !X.run.dead) X.run.fx(a.el.sq, [{ translate: "0 0" }, { translate: `0 ${-h}px` }, { translate: "0 0" }], { duration: 420, easing: "ease-in-out" }); };
const mark = (X, sp, x, y, o = {}) => { if (!X.C.halted && !X.run.dead) rise(X.run, X.run.stage, sp, x, y, { up: 22, ms: 1300, clear: true, ...o }); };
// the beat of a drum that is not to be seen: three arcs one after another, coming in from x at the drum's height
const offBeat = (X, x, side = 1) => { for (let i = 0; i < 3; i++) X.C.wait(i * 130).then((ok) => { if (ok) mark(X, X.S.arcs, x - side * (6 + i * 9), X.y - 20, { frame: i, up: 1, ms: 900, dx: -side * 4 }); }); };
// breath beside the mouth, drifting away from the face; it goes along at a walker's pace
function breathes(X, a, dx, top) {
  if (!X.P.cold) return;
  let next = performance.now() + Math.random() * 1500, was = null, n = 0;
  follow(X.run, a.el, (pos) => {
    const now = performance.now(), v = was ? (pos.x - was.x) / Math.max(0.05, (now - was.t) / 1000) : 0;
    was = { x: pos.x, t: now };
    if (now < next || !shown(a.el) || a.quiet) return;
    next = now + 1700 + Math.random() * 700;
    mark(X, X.S.breath, pos.x + pos.d * dx, pos.top + top, { frame: n++ % 2 ? 1 : 0, up: 8, ms: 1200, dx: pos.d * 10 + Math.max(-60, Math.min(60, v * 1.2)) });
  }, 150);
}
// one of the grown dancers, number d of DANCERS; the rain's wet plumes, the wind's streaming ones with a hand on the hat, dust from the
// second day on, snow on the plumes
function chinelo(X, d, o = {}) {
  const { C, S, run, P, look } = X;
  const kind = o.kind || (P.rain ? "wet" : P.wind ? (o.dir < 0 ? "windR" : "windL") : "plain");
  const base = o.plume ? `s${o.plume}` : `c${d % 7}`;
  const a = C.actor(S[base + kind], o.name || "chinelo", { dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, sweat: false });
    if (P.dusty) run.wear(el, S.dust, null, null, "dust");
    if (P.snow) run.wear(el, S.caps, null, null, "caps");
  } });
  a.kind = kind; a.d0 = d; a.base = base; a.el.dataset.n = d;
  breathes(X, a, 24, 54);
  return a;
}
function littleChinelo(X) {
  const { C, S, run, P, look } = X, kind = P.rain ? "wet" : P.wind ? "windR" : "plain";
  const a = C.actor(S[`k${kind}`], "kid", { dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, sweat: false });
    if (P.dusty) run.wear(el, S.kidDust, null, null, "dust");
    if (P.snow) run.wear(el, S.kidCaps, null, null, "caps");
  } });
  a.kind = kind; a.d0 = 7; a.base = "k"; a.role = "kid";
  breathes(X, a, 20, 42);
  return a;
}
function bandman(X, n) {
  const { C, S, run, P, look } = X;
  const a = C.actor(S[n + (P.rain ? "Wet" : "")], "band", { name: "band", dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, sweat: false }) });
  a.el.dataset.n = n; a.inst = n;
  breathes(X, a, n === "tuba" ? 26 : 14, 26);
  return a;
}
// a neighbour; in the rain the umbrella is held beside the head, none under the arcade; wide: the one for two
function folk(X, n, o = {}) {
  const { C, S, run, P, look } = X;
  const dry = !P.rain || P.storm || ["mother", "carrier", "gran"].includes(n) || o.noUmbrella;
  const key = n === "mother" && P.rain ? "motherWet" : n + (P.cold ? "Cold" : "") + (dry || n === "granny" ? "" : "One");
  const a = C.actor(S[key], o.name || n, { dress: (el) => LOOKS.dress(run, el, look, { umbrella: dry || o.wide ? null : n === "granny" ? [10, -12] : [14, n === "girl" ? 8 : -4], sweat: false }) });
  if (o.wide && !dry) { run.wear(a.el, S.umbrella2, -2, 0, "umbrella"); a.near = 50; } // over whoever passes under it
  breathes(X, a, 10, n === "girl" ? 40 : n === "granny" ? 18 : 28);
  return a;
}
const put = (X, a, x, y, d = 1, ms = 600) => { X.C.place(a, x, y, d); if (ms) { a.el.style.opacity = "0"; fade(X, a.el, 0, 1, ms); } else a.el.style.opacity = "1"; };
const glide = async (X, a, x, y, ms, ease = "linear") => {
  const from = X.C.at(a, a.x, a.y);
  a.x = x; a.y = y; layer(X, a);
  return X.C.move(a.el, [from, X.C.at(a, x, y)], ms, ease);
};
const fade = (X, el, from, to, ms, delay = 0) => { if (!X.C.halted && !X.run.dead) X.run.fx(el, [{ opacity: from }, { opacity: to }], { duration: ms, delay: Math.max(0, delay), fill: "both" }); };
// An entry's lag: so many px further back on the way, so much later at its place (and as much later off); its lane: the y it walks along.
// Walk everybody in together from the card's end at `side` (1 right, -1 left) to its place, each seen from the card's end on. In fog
// the drum is heard first: its marks, then the plumes, then the faces, and the band comes out of the white slowly. → [each one's promise]
async function walkInAll(X, all, speed, side = 1, still = false) {
  const end = side > 0 ? X.left + X.W - 14 : X.left + 14;
  const dist = Math.max(0, side * (end - (side > 0 ? Math.min(...all.map((e) => e.x)) : Math.max(...all.map((e) => e.x)))));
  if (X.P.fog && all.some((e) => e.a.inst === "drum")) for (let i = 0; i < 3; i++) { offBeat(X, (X.beatAt || X.left + X.W)); await $(X.C.wait(760)); }
  return all.map((e) => {
    const lag = e.lag || 0, y0 = e.lane != null ? e.lane : e.y, x0 = e.x + side * (dist + lag), over_ = (Math.max(0, side * (x0 - end)) / speed) * 1000, grown = e.a.base && e.a.base !== "k";
    e.a.lag = lag; e.a.lane = e.lane;
    X.C.place(e.a, x0, y0, -side);
    e.a.el.style.opacity = "0";
    fade(X, e.a.el, 0, 1, X.P.fog && !grown ? 2600 : 350, over_ + (X.P.fog && !grown ? 600 : 0));
    if (X.P.fog && grown) reveal(X, e.a, over_);
    X.T.set(e.a, e.mode || "walk");
    return glide(X, e.a, e.x, y0, ((dist + lag) / speed) * 1000).then((ok) => { if (ok && still && !e.go) X.T.set(e.a, null, e.f || 0); if (ok && e.go && e.a.inst) X.T.set(e.a, "band"); return ok && y0 !== e.y ? glide(X, e.a, e.x, e.y, 400) : ok; });
  });
}
const walkIn = async (X, list, side, speed = 55) => Promise.all(await walkInAll(X, list, speed, side, true));
// Everybody off together to `side`, each fading as it passes the card's end.
async function walkOut(X, list, side, speed = 55) {
  const end = side > 0 ? X.left + X.W - 14 : X.left + 14;
  const dist = Math.max(...list.map((a) => side * (end - a.x))) + 20;
  return Promise.all(list.map((a) => {
    a.d = side;
    const who = a.el.dataset.sfActor;
    X.T.set(a, who === "kid" ? "kid" : who === "chinelo" ? "dance" : who === "dog" ? "dogwalk" : "walk");
    X.C.pose(a, 1, side);
    const late = ((a.lag || 0) / speed) * 1000, far = Math.max(dist - (a.lag || 0), side * (end - a.x) + 20), go = () => glide(X, a, a.x + side * far, a.y, (far / speed) * 1000);
    fade(X, a.el, 1, 0, 400, late + (Math.max(0, side * (end - a.x)) / speed) * 1000);
    if (!late) return go();
    return Promise.all([a.lane != null && glide(X, a, a.x, a.lane, Math.min(400, late)), X.C.wait(late)]).then(([, ok]) => ok && go());
  }));
}
// fog: the plumes first, with nothing under them, then the pale faces, then the rest
function reveal(X, a, delay) {
  X.run.fx(a.el.sq, [{ clipPath: "inset(0 0 71% 0)" }, { clipPath: "inset(0 0 71% 0)", offset: 0.4 }, { clipPath: "inset(0 0 33% 0)", offset: 0.5 }, { clipPath: "inset(0 0 33% 0)", offset: 0.8 }, { clipPath: "inset(0 0 0% 0)" }], { duration: 4600, delay, fill: "backwards" });
}
// a still picture of the scene's own, standing on the edge; bg: how deep it lies
function prop(X, sp, x, y, name = "bg", op = 1, bg = -900) {
  const a = X.C.actor(sp, name);
  a.bg = bg;
  X.C.place(a, x, y, 1);
  a.el.style.opacity = "0";
  fade(X, a.el, 0, op, 600);
  a.op = op;
  return a;
}
const leaveAll = (X, ms = 600) => Promise.all(X.C.actors.filter((a) => a.el.isConnected && +getComputedStyle(a.el).opacity > 0).map((a) => X.C.move(a.el, [{ opacity: +getComputedStyle(a.el).opacity }, { opacity: 0 }], ms)));
// a long piece of the scenery, in as many equal tiles as it needs, middle at cx
const tiled = (X, base, cx, total, y, op = 1, name = "bg") => {
  const k = Math.max(1, Math.ceil(total / 236)), w = widthFor(total / k);
  return Array.from({ length: k }, (_, i) => prop(X, X.S[base + w], cx + (i - (k - 1) / 2) * 2 * w, y, name, op));
};
const arcadeAt = (X, n = "arcade", op = 0.6) => tiled(X, n, X.left + X.W / 2, X.W, X.y - Math.min(14, X.up), op);
const roadAt = (X) => { if (X.P.snow) tiled(X, "road", X.left + X.W / 2, X.W, X.y + 1); };
// the house fronts stand at the far side of the road
const doorAt = (X, x, op = 1) => prop(X, X.S.door, x, X.y - Math.min(20, X.up), "door", op, -800);
// the lamp strings hang over everybody's head
const lampsAt = (X) => tiled(X, "lamps", X.left + X.W / 2, X.W, X.y - (X.card ? Math.max(50, Math.min(62, Math.floor(X.card.room) - 28)) : 62), 1, "lamps");
// the drum's slow round beat, and the notes of the brass
const drumBeat = (X, band) => () => {
  const d = band.find((a) => a.inst === "drum"), t = band.filter((a) => a.inst !== "drum");
  const op = d && d.el.isConnected ? +getComputedStyle(d.el).opacity : 0;
  if (X.P.fog && op > 0.02 && op <= 0.5) offBeat(X, X.beatAt || X.left + X.W);
  if (op > 0.5) { const p = actorAt(d.el); if (p) mark(X, X.S.ring, p.x + p.d * 18, p.y - 24, { up: 14, ms: 1000 }); }
  if (t.length && X.T.i % 10 === 0) { const a = t[(X.T.i / 10) % t.length | 0], p = a.el.isConnected && actorAt(a.el); if (p && +getComputedStyle(a.el).opacity > 0.5) mark(X, X.S.note, p.x + p.d * 12, p.y - (a.inst === "tuba" ? 52 : 40)); }
};
const BAND_ORDER = ["tuba", "drum", "tr1", "tr2", "bone"];
// Once round an oval on the road, middle cx, half as wide as rx, in `steps` steps of msOf(k) ms: everybody keeps the order they stand
// in and comes back to their own place. → false if halted
async function goRound(X, list, cx, rx, steps, msOf, each) {
  const h = X.up / 2 || 1, Y = X.y - X.up / 2, TAU = Math.PI * 2;
  const ring = list.map((a) => ({ a, x: a.x, y: a.y, d: a.d, q: (Math.atan2((Y - a.y) / h, (a.x - cx) / rx) + TAU) % TAU })).sort((p, q) => p.q - q.q);
  const base = ring.reduce((n, e, i) => n + e.q - (i * TAU) / ring.length, 0) / ring.length;
  for (let k = 1; k <= steps; k++) {
    const b = Math.min(1, k / 4, (steps - k) / 4);
    if (each) each(k);
    const ok = await Promise.all(ring.map((e, i) => {
      const q = base + (i * TAU) / ring.length + (k / steps) * TAU, x = cx + rx * Math.cos(q), y = Y - (X.up / 2) * Math.sin(q);
      e.a.d = k === steps ? e.d : Math.sin(q) <= 0 ? 1 : -1;
      return glide(X, e.a, e.x + (x - e.x) * b, e.y + (y - e.y) * b, msOf(k));
    }));
    if (!ok.every(Boolean)) return false;
  }
  return true;
}

// ---- brinco
// Where everybody stands, [x, up the road, who]: the band at the front left, dancers over the whole width, the front row beside the band
// and the back row behind it, their masks over the players' hats. joined: neighbours who hop along.
function crowdLayout(W, up, joined = []) {
  const kind = stageKind(W), sq = kind === "square";
  if (kind === "two") return { band: [], people: [], joined: [], crowd: [[W / 2 - 34, 0, 0], [W / 2 + 20, 0, 1], [W / 2 + 32, Math.min(12, up), 2]] };
  const names = sq ? BAND_ORDER : ["tuba", "drum"], gap = 27, people = !sq || W < 320 ? [] : W < 360 ? ["woman"] : ["woman", "granny"];
  const b0 = [22, 52, 84][people.length], last = b0 + (names.length - 1) * gap, line = (n, x0) => Array.from({ length: n }, (_, i) => (n > 1 ? x0 + (i * (W - 18 - x0)) / (n - 1) : x0));
  const band = names.map((n, i) => [b0 + i * gap, 0, n]);
  if (!sq) return { band, people, crowd: line(4, last + 42).map((x, i) => [x, 0, i]), joined: joined.slice(0, 1).map((n) => [last + 42 + (W - 60 - last) / 6, up, n]) };
  const front = joined.length ? [0, 1, "kid"] : [0, 1, 2, "kid"], rear = joined.length ? [3, 2, 4, 5] : [3, 4, 5], room = joined.length ? 58 : 0;
  const far = Math.max(18, b0 - 40), rx = rear.length === 3 ? [far, b0 + 32, b0 + 98] : [far, b0 + 30, b0 + 70, b0 + 112];
  return {
    band, people,
    crowd: [...rear.map((k, i) => [rx[i], up, k]), ...line(front.length, last + 38 + room).map((x, i) => [x, 0, front[i]])],
    joined: joined.map((n) => (n === "woman" ? (people.length ? [18, 0, n] : [last + 58, up, n]) : [last + (n === "girl" ? 30 : 56), 0, n])),
  };
}
// Who has a place left of the band or over it walks in and out behind it: how far back on the way, px (0: already behind it).
function crowdLag(lay, u, up, who) {
  if (lay.band.length < 3) return 0;
  const b0 = lay.band[0][0], rear = lay.crowd.filter((c) => c[1]).map((c) => c[0]);
  if (who === "woman") return u < b0 ? b0 + 86 - u : 0;
  return up && rear.includes(u) ? Math.max(0, b0 + 54 - Math.min(...rear)) : 0;
}
async function brinco(X) {
  const { C, S, T, P, left, y } = X, x = (u) => left + u;
  if (X.kind === "one") return bust(X, 20000);
  if (P.storm) return brincoStorm(X);
  roadAt(X);
  const st = X.D.st, turn = st.brinco || 0, along = st.pulled ? ["woman", "girl", "father"] : [], lay = crowdLayout(X.W, X.up, along);
  diaryMark(X.D, "brinco", turn + 1);
  const people = lay.people.filter((n) => !along.includes(n)).map((n, _, l) => { const a = folk(X, n, { wide: l.length > 1 && n === "woman", noUmbrella: l.length > 1 && n === "granny" }); put(X, a, x(n === "granny" ? 50 : 18), y, 1, 700); return a; });
  // in the heat the young woman at the edge fans the dancers as they pass
  const fanning = () => people.forEach((a) => T.set(a, P.hot && !P.rain && a.el.dataset.sfActor !== "granny" ? "fan" : null, 0));
  fanning();
  const strutPlume = STRUT_ORDER[turn % 3];
  const crowd = lay.crowd.map(([u, up, k]) => {
    const a = k === "kid" ? littleChinelo(X) : chinelo(X, k, { plume: k === 0 ? strutPlume : null, dir: -1 });
    a.role = k;
    return { a, x: x(u), y: y - up, mode: k === "kid" ? "kid" : "dance", go: true, lag: crowdLag(lay, u, up, k) };
  });
  // the neighbours fetched earlier hop along in their own clothes
  const joined = lay.joined.map(([u, up, n]) => { const a = folk(X, n); a.hops = true; const lag = crowdLag(lay, u, up, n); return { a, x: x(u), y: y - up, mode: "feet", go: true, lag, ...(lag ? { lane: y - X.up } : {}) }; });
  const band = lay.band.map(([u, up, n]) => ({ a: bandman(X, n), x: x(u), y: y - up, mode: "walk", go: true }));
  X.drum = drumBeat(X, band.map((e) => e.a));
  const speed = Math.max(48, X.W / 9);
  if (!(await Promise.all(await walkInAll(X, [...band, ...crowd, ...joined], speed))).every(Boolean)) return false;
  const dancers = crowd.map((e) => e.a), bandA = band.map((e) => e.a), role = (k) => dancers.find((a) => a.role === k), dance = (a) => T.set(a, a.role === "kid" ? "kid" : "dance");
  bandA.forEach((a) => T.set(a, "band"));
  await $(C.wait(1400));
  // hands on chests, shoulders rolling, the masks tilted back and the beards at the sky
  dancers.forEach((a) => { if (a.role !== "kid") T.set(a, "roll"); });
  await $(C.wait(2100));
  dancers.forEach(dance);
  // the rich man's strut: one out in front with his chin up, two copying him worse. Everybody else makes room, further up the road on the right.
  const sq = X.kind === "square", lead = role(0), copy = X.kind === "two" ? [role(1)] : [role(1), role(2)], three = [lead, ...copy];
  const rest_ = dancers.filter((a) => !three.includes(a)), side = [...bandA, ...rest_, ...joined.map((e) => e.a).filter((a) => sq || a.y < y)], home = [...three, ...side].map((a) => [a, a.x, a.y]);
  const x0 = X.kind === "two" ? 30 : lay.people.length ? [0, 56, 88][lay.people.length] : along.length ? 88 : 30;
  rest_.forEach((a) => a.mode = a.role === "kid" ? "kid" : "low");
  three.forEach((a) => { a.mode = null; a.near = 1; });
  const at = new Map();
  const tail = X.kind === "two" ? rest_[0] : null; // the one half hidden behind the second dancer stays behind him
  if (!tail) {
    const r0 = X.W - (sq ? 38 : 50) - (bandA.length - 1) * 27;
    bandA.forEach((a, i) => at.set(a, [r0 + i * 27, X.up * 0.6]));
    rest_.filter((a) => a.role !== "kid").forEach((a, i, l) => at.set(a, [sq ? r0 + 20 + (i * (X.W - 24 - r0 - 20)) / Math.max(1, l.length - 1) : X.W - 18, X.up]));
    joined.forEach((e, i) => { if (side.includes(e.a) && e.a.el.dataset.sfActor !== "woman") at.set(e.a, [X.W - 52 + i * 18, 0]); });
    if (role("kid")) at.set(role("kid"), [X.W - 16, X.up * 0.5]);
  }
  for (const [a, [u, up]] of at) { if (a.inst) T.set(a, "walk"); glide(X, a, x(u), y - Math.round(up), 2200).then((ok) => { if (ok && a.inst) T.set(a, "band"); }); }
  const gaits = [[CF.strut1, CF.strut2], [CF.lean1, CF.lean2], [CF.stoop1, CF.stoop2]];
  const strutting = async (a, i, to) => {
    for (let k = 0; k < 12; k++) {
      C.pose(a, gaits[i][k % 2], -1);
      const nx = a.x + (to - a.x) / (12 - k);
      if (i && tail) glide(X, tail, nx + 12, tail.y, 290);
      if (!(await glide(X, a, nx, y, i ? 290 : 275))) return false;
    }
    C.pose(a, gaits[i][0], -1);
    return true;
  };
  await Promise.all(three.map((a, i) => strutting(a, i, x(x0 + (i ? 11 + i * 46 : 0)))));
  // the people at the edge laugh, their shoulders shaking
  people.forEach((a) => { a.hops = true; T.set(a, a.el.dataset.sfActor === "granny" ? "glaugh" : "laugh"); mark(X, S.note, a.x + 4, a.y - 56, { up: 12 }); });
  for (let k = 0; k < 5; k++) { three.forEach((a, i) => C.pose(a, gaits[i][k % 2], -1)); await $(C.wait(300)); }
  // he stops, turns round and sees them: for a moment nobody moves
  three.forEach((a, i) => C.pose(a, gaits[i][0], -1));
  C.pose(lead, CF.turn, -1);
  await $(C.wait(450));
  C.pose(lead, CF.turn, 1);
  await $(C.wait(1100));
  // and all three jump on the same beat
  for (let n = 0; n < 2; n++) for (const f of [CF.step1, CF.step2, CF.crouch, CF.air, CF.land]) { three.forEach((a) => C.pose(a, f, a === lead ? 1 : -1)); await $(C.wait(240)); }
  three.forEach((a) => { a.mode = "dance"; a.d = 1; });
  bandA.forEach((a) => T.set(a, "walk"));
  await Promise.all(home.map(([a, hx, hy]) => glide(X, a, hx, hy, 1600)));
  three.forEach((a) => { a.near = 0; a.d = -1; layer(X, a); });
  rest_.forEach(dance);
  bandA.forEach((a) => T.set(a, "band"));
  people.forEach((a) => { a.hops = false; });
  fanning();
  await $(C.wait(600));
  // the crowd turns slowly round the band, which stands in the middle under the trees
  if (sq) {
    const l = people.length || along.length ? 76 : 18, cx = x((l + X.W - 16) / 2), rx = (X.W - 16 - l) / 2 - 4, mid = (bandA[0].x + bandA[bandA.length - 1].x) / 2, was = bandA.map((a) => a.x);
    const turners = [...dancers, ...joined.map((e) => e.a).filter((a) => a.el.dataset.sfActor !== "woman")];
    const shift = (to) => bandA.forEach((a, i) => { T.set(a, "walk"); glide(X, a, to(i), to === home_ ? y : y - X.up / 2, 1500).then((ok) => { if (ok) T.set(a, "band"); }); }), home_ = (i) => was[i];
    shift((i) => was[i] + cx - mid);
    if (!(await goRound(X, turners, cx, rx, 26, () => 310, (k) => { if (k === 22) shift(home_); }))) return false;
  } else await $(C.wait(3000));
  // and they dance out of the card, the band first
  people.forEach((a) => fade(X, a.el, 1, 0, 600, 2500));
  await walkOut(X, [...bandA, ...dancers, ...joined.map((e) => e.a)], -1, speed);
  return true;
}
// in a storm: one long line along the wall under the arcade, the band in the corner, the neighbours in a doorway
async function brincoStorm(X) {
  const { C, T, y, left, W } = X, x = (u) => left + u, sq = X.kind === "square";
  arcadeAt(X);
  diaryMark(X.D, "brinco", (X.D.st.brinco || 0) + 1);
  const ppl = sq && W >= 360 ? ["woman", "father"] : [];
  if (ppl.length) C.pose(doorAt(X, x(34), 0.9), 1, 1);
  ppl.forEach((n, i) => put(X, folk(X, n), x(24 + i * 26), y - Math.min(14, X.up), 1));
  const bandN = sq ? ["tuba", "drum", "tr1"] : X.kind === "mid" ? ["tuba", "drum"] : [];
  const band = bandN.map((n, i) => ({ a: bandman(X, n), x: x((ppl.length ? 84 : 22) + i * 27), y, mode: "walk", go: true }));
  const b1 = band.length ? band[band.length - 1].x - left + 36 : 24, n = Math.min(sq ? 6 : X.kind === "mid" ? 4 : 2, Math.floor((W - 18 - b1) / 36) + 1), s = Math.min(60, (W - 18 - b1) / Math.max(1, n - 1));
  const line_ = Array.from({ length: n }, (_, i) => ({ a: chinelo(X, i, { dir: -1 }), x: x(b1 + i * s), y, mode: "dance", go: true }));
  X.drum = drumBeat(X, band.map((e) => e.a));
  await Promise.all(await walkInAll(X, [...band, ...line_], 60));
  band.forEach((e) => T.set(e.a, "band"));
  await $(C.wait(14000));
  await walkOut(X, [...band, ...line_].map((e) => e.a), -1, 60);
  await leaveAll(X, 500);
  return true;
}
// a narrow card: one mask under its hat, rising and falling with the beat
async function bust(X, ms) {
  const { C, S, y, left, W } = X, a = prop(X, S.bust, left + W / 2, y, "bust", 1, -100);
  for (let t = 0, i = 0; t < ms; t += 320, i++) {
    C.pose(a, i % 2, 1);
    if (i % 6 === 0) offBeat(X, left + W);
    await $(C.wait(320));
  }
  await leaveAll(X);
  return true;
}
// No card wide enough: band and chinelos along the bottom of the screen, jumping on the spot in the middle.
async function march(X) {
  const { C, T, P } = X, w = innerWidth, y = X.y;
  diaryMark(X.D, "brinco", (X.D.st.brinco || 0) + 1);
  const band = ["tuba", "drum"].map((n) => bandman(X, n));
  const crowd = [0, 1, 2, 3].map((i) => chinelo(X, i, { dir: -1 }));
  X.drum = drumBeat(X, band);
  const gap = Math.min(46, (w - 30 - 36 - 27) / 3.4), all = [...band, ...crowd], off = [0, 27, ...[0, 1, 2, 3].map((i) => 27 + 38 + i * gap)], span = off[5];
  const halt = Math.max(18, Math.round((w - span) / 2)), speed = Math.max(45, (w + span + 80) / 24);
  all.forEach((a, i) => { C.place(a, w + 40 + off[i], y, -1); T.set(a, i < 2 ? "walk" : "dance"); if (P.fog && i > 1) reveal(X, a, 1500); });
  const go = (to, from) => Promise.all(all.map((a, i) => glide(X, a, to + off[i], y, (Math.abs(from - to) / speed) * 1000)));
  if (!(await go(halt, w + 40)).every(Boolean)) return false;
  band.forEach((a) => T.set(a, "band"));
  crowd.forEach((a) => (a.d = 1));
  await $(C.wait(7000));
  crowd.forEach((a) => (a.d = -1));
  band.forEach((a) => T.set(a, "walk"));
  await go(-40 - span, halt);
  return true;
}

// ---- the other scenes
async function hatsWaiting(X) {
  const { C, S, y, left, W } = X, cx = left + Math.min(W / 2, 200), n = W >= 222 ? 3 : 2;
  tiled(X, "room", left + W / 2, W, y, 0.88);
  const chest = prop(X, S[`chest${n}`], cx, y, "chest", 1, -500), l = cx - (S[`chest${n}`].w / 2), top = y - 20; // the lid
  const puss = C.actor(S.cat, "cat");
  C.place(puss, l + 6, top, 1);
  fade(X, puss.el, 0, 1, 700, 600);
  C.pose(chest, 0, 1);
  await $(C.wait(1500));
  // the cat comes along the chest, sees a plume stir in the draught, and stops at it
  for (let i = 0; i < 8; i++) C.wait(i * 160).then((ok) => { if (ok && !C.halted) C.pose(puss, i % 2, 1); });
  await $(glide(X, puss, l + 22, top, 1300));
  C.pose(puss, 0, 1);
  for (let i = 0; i < 4; i++) { C.pose(chest, i % 2 ? 0 : 1, 1); await $(C.wait(380)); }
  // up on its hind legs, one paw on that plume, which stays down under it
  C.pose(puss, 2, 1);
  await $(C.wait(250));
  C.pose(chest, 1, 1);
  await $(C.wait(900));
  C.pose(puss, 3, 1);
  await $(C.wait(1500));
  await leaveAll(X);
  return true;
}
async function dressing(X) {
  const { C, S, run, y, left, W, look } = X, mid = left + Math.min(W / 2, 190);
  prop(X, S.yard, mid, y - Math.min(10, X.up), "bg", 0.6);
  const mum = folk(X, "mum", { noUmbrella: true });
  const stage = (name, n) => C.actor(S[name], n, { dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, sweat: false }) });
  const uncle = stage("dress0", "uncle"), boy = stage("boy0", "boy");
  breathes(X, uncle, 16, 56); breathes(X, boy, 14, 42);
  const ux = mid - 42, mx = mid + 4, bx = mid + 46;
  await walkIn(X, [{ a: uncle, x: ux, y }, { a: mum, x: mx, y }, { a: boy, x: bx, y }], 1, 70);
  // she stands beside him
  C.pose(mum, 0, -1); C.pose(uncle, 0, -1); C.pose(boy, 0, -1);
  await $(C.wait(700));
  // what she sets on him with both hands goes up and over in them, and comes down onto him; lift: how high over its place
  const setOn = async (who, sp, hx, hy, to, lift = 6) => {
    const h = C.actor(sp, sp === S.tunic ? "tunic" : "hat"), d = Math.sign(hx - mum.x) || 1;
    h.near = 200; // before him, though it is held high
    C.place(h, mum.x + d * 18, y - 22, 1); fade(X, h.el, 0, 1, 250);
    C.pose(mum, 12, d);
    await $(C.wait(450));
    C.pose(mum, 6, d);
    await $(glide(X, h, mum.x + d * 16, hy - lift, 250));
    await Promise.all([glide(X, mum, hx - d * 26, y, 500), glide(X, h, hx - d * 2, hy - lift, 500)]);
    await $(C.wait(300));
    await $(glide(X, h, hx, hy, 400));
    C.swap(who, to);
    await $(C.wait(220));
    h.el.remove();
  };
  // the long white robe over his head: only arms for a moment
  uncle.quiet = true;
  C.pose(uncle, 3, -1);
  await $(C.wait(600));
  C.pose(uncle, 4, -1);
  await $(C.wait(1100));
  C.pose(uncle, 5, -1);
  await $(C.wait(400));
  // she holds up the straight tunic, lets it down over his head, and tugs it level
  await setOn(uncle, S.tunic, ux, y - 16, S.dress3, 36);
  uncle.quiet = false;
  C.pose(mum, 3, -1);
  await $(C.wait(700));
  C.pose(mum, 0, -1);
  await $(glide(X, mum, mx, y, 400));
  // the gloves, and the boy a beat later in his own small robe
  C.swap(boy, S.boy2);
  await $(C.wait(700));
  C.swap(uncle, S.dress4);
  await $(C.wait(600));
  C.swap(boy, S.boy4);
  await $(C.wait(900));
  // the masks: he holds his to his face, she ties the ribbon behind
  C.swap(uncle, S.dress5);
  await $(C.wait(700));
  C.pose(mum, 3, -1);
  await $(glide(X, mum, ux + 32, y, 500));
  C.pose(mum, 8, -1);
  await $(C.wait(1200));
  C.swap(uncle, S.dress6);
  C.pose(mum, 0, -1);
  await $(glide(X, mum, mx, y, 500));
  C.pose(boy, 3, -1);
  await $(C.wait(800));
  C.pose(boy, 0, -1);
  C.swap(boy, S.boy5);
  await $(C.wait(900));
  // the hats
  await setOn(uncle, S.hat0, ux, y - 46, S.dress7);
  C.pose(mum, 0, -1);
  await $(glide(X, mum, mx, y, 400));
  // the boy's hat goes on, slides down to his mask's brows, and is put back
  mum.near = 1;
  await setOn(boy, S.hatKid, bx, y - 38, S.boyHat);
  await $(C.wait(700));
  C.pose(boy, 1, -1);
  await $(C.wait(1100));
  C.pose(mum, 8, 1);
  await $(C.wait(500));
  C.pose(boy, 0, -1);
  await $(C.wait(700));
  C.pose(mum, 0, -1);
  await $(glide(X, mum, mx, y, 600));
  await $(C.wait(700));
  await leaveAll(X);
  return true;
}
async function bandFirst(X) {
  const { C, S, T, P, y, left, W } = X, x = (u) => left + u, sq = X.kind === "square";
  if (X.kind === "one") return bust(X, 10000);
  if (P.storm) arcadeAt(X);
  roadAt(X);
  // the last house of the street stands at the right from the start: the band comes round its corner
  const doorP = doorAt(X, x(22), 1), by = y - Math.min(20, X.up), names = sq ? BAND_ORDER : ["tuba", "drum"], b0 = sq ? Math.min(100, W - 220) : 80, gap = 27;
  // the last house of the street stands at the right from the start, a garden wall behind it to the card's end (only the wall where
  // the band would have no room): the band comes round that corner
  prop(X, S.wall, x(W - 28), y, "wall", 1, -52);
  const houseAt = W - 82, roomy = b0 + (names.length - 1) * gap + (sq ? 22 : 30) <= houseAt - 28;
  if (roomy) prop(X, S.house, x(houseAt), y, "house", 1, -50);
  X.beatAt = x(W - (roomy ? 112 : 58)); // the drum is heard from round it
  const band = names.map((n, i) => ({ a: bandman(X, n), x: x(b0 + i * gap), y, mode: "walk", f: 3 }));
  const pup = C.actor(S.dog, "dog");
  pup.near = 1;
  X.drum = drumBeat(X, band.map((e) => e.a));
  await $(C.wait(500));
  const coming = walkIn(X, [...band, { a: pup, x: x(b0 + gap + 16), y, mode: "dogwalk" }], 1, Math.max(45, W / 9));
  await $(C.wait(1400));
  C.pose(doorP, 1, 1);
  // her chair is carried out, set down, and the grandmother comes after it and sits down; in the rain the young woman comes with
  // the wide umbrella and holds it over the chair
  const dad = folk(X, "carrier", { name: "father" });
  put(X, dad, x(22), by, 1, 400);
  T.set(dad, "walk");
  await $(glide(X, dad, x(34), y, 1100));
  T.set(dad, null, 0);
  const chair = C.actor(S.chair, "chair");
  put(X, chair, x(50), y, 1, 0);
  C.swap(dad, S[P.cold ? "fatherCold" : "father"]);
  await $(C.wait(500));
  if (P.rain && !P.storm) {
    const girl = folk(X, "woman", { wide: true });
    put(X, girl, x(14), by, 1, 400);
    T.set(girl, "walk");
    await $(glide(X, girl, x(18), y, 700));
    T.set(girl, null, 0);
  }
  const gran = folk(X, "gran");
  put(X, gran, x(22), by, 1, 400);
  T.set(dad, "walk"); T.set(gran, "walk");
  await Promise.all([glide(X, dad, x(20), by, 900).then(() => fade(X, dad.el, 1, 0, 300)), C.wait(450).then(() => glide(X, gran, x(50), y, 1300))]);
  T.set(gran, null, 0);
  const sits = folk(X, "granny", { noUmbrella: true });
  put(X, sits, x(50), y, 1, 250);
  fade(X, gran.el, 1, 0, 250, 150); fade(X, chair.el, 1, 0, 200, 250);
  await $(coming.then(() => true));
  band.forEach((e) => T.set(e.a, "band"));
  T.set(pup, null, 0);
  // the street behind the band is empty; then the first plumes bob along behind the garden wall, and only they and the hats' tops show over it
  await $(C.wait(700));
  const low = y + 30, first = [3, 1].map((d, i) => { const a = chinelo(X, d, { dir: -1 }); C.place(a, x(W - (i ? 22 : 42)), low, -1); layer(X, { ...a, bg: -100 }); T.set(a, "dance"); a.el.sq.style.clipPath = "inset(-10px 0 52% 0)"; return a; });
  const rise_ = (a, to, ms) => { const from = C.at(a, a.x, a.y); a.y = to; return C.move(a.el, [from, C.at(a, a.x, to)], ms, "ease-in-out"); };
  await Promise.all(first.map((a, i) => C.wait(i * 500).then(() => rise_(a, y - 2, 900))));
  await $(C.wait(3000));
  await Promise.all(first.map((a) => rise_(a, low, 700)));
  first.forEach((a) => { a.el.style.opacity = "0"; });
  await leaveAll(X);
  return true;
}
async function pullIn(X) {
  const { C, S, T, P, y, left, W } = X, x = (u) => left + u, sq = X.kind === "square";
  if (X.kind === "one") return bust(X, 12000);
  if (P.storm) arcadeAt(X);
  roadAt(X);
  const st = X.D.st, chosen = NEIGHBOURS[(st.pulls || 0) % 4], carries = chosen === "mother";
  diaryMark(X.D, "pulls", (st.pulls || 0) + 1);
  const px0 = sq ? 108 : 58, pal = folk(X, chosen), gran = folk(X, "granny"), doorP = doorAt(X, x(px0), 0.9);
  C.pose(doorP, 1, 1);
  const others = sq ? NEIGHBOURS.filter((n) => n !== chosen && n !== "mother").slice(0, 2).map((n, i) => { const a = folk(X, n); put(X, a, x(55 + i * 26), y - Math.min(8, X.up)); return a; }) : [];
  put(X, gran, x(18), y); put(X, pal, x(px0), y);
  const star = chinelo(X, 1, { dir: -1 }), sx = pal.x + 74, end = W >= 230 ? 46 : 20, free = W - end - (sx - left) - 36; // room at the card's end for the beat that comes in there
  const crowd = Array.from({ length: Math.max(1, Math.min(sq ? 3 : 1, Math.floor(free / 38) + 1)) }, (_, i) => chinelo(X, 3 + i, { dir: -1 }));
  await Promise.all(await walkInAll(X, [{ a: star, x: Math.min(pal.x + 84, x(W - 50)), y, mode: "dance", go: true }, ...crowd.map((a, i) => ({ a, x: x(W - end - (crowd.length - 1 - i) * 38), y, mode: "dance", go: true }))], 70));
  X.drum = () => { if (end > 20) offBeat(X, left + W); };
  // 1: the people at the edge bounce without knowing it, up and down on the beat
  const bouncing = [...others, pal];
  bouncing.forEach((a) => { a.hops = true; if (!(carries && a === pal)) T.set(a, "feet"); else T.set(a, null, 0); });
  await $(C.wait(2400));
  // 2: he stops before her and bows so low that his plumes brush the step
  bouncing.forEach((a) => { a.hops = false; T.set(a, null, 0); });
  T.set(star, "walk");
  await $(glide(X, star, sx, y, 500));
  star.near = 1;
  T.set(star, null);
  C.place(star, sx - 18, y); C.pose(star, CF.bow, -1); // the robe stays where it is, the plumes touch the ground a hand short of her skirt
  await $(C.wait(1500));
  C.place(star, sx, y); C.pose(star, CF.offer, -1);
  await $(glide(X, star, pal.x + 50, y, 350));
  await $(C.wait(700));
  // 3: she shakes her head; he shows her the step; the grandmother does it with her feet
  if (!carries) for (const f of [4, 5, 4, 5, 0]) { C.pose(pal, f, 1); await $(C.wait(240)); }
  await $(glide(X, star, pal.x + 56, y, 250));
  for (const [sf, gf] of [[1, 1], [0, 0], [2, 2], [0, 0], [3, 1], [4, 2], [5, 0], [0, 0]]) { C.pose(star, sf, -1); C.pose(gran, gf, 1); await $(C.wait(330)); }
  // 4: she takes the hand, and they do it together: her feet wrong and her jump late, then right, twice
  C.pose(star, CF.offer, -1);
  if (!carries) C.pose(pal, 3, 1);
  await $(glide(X, star, pal.x + (chosen === "girl" ? 40 : 44), y, 400));
  await $(C.wait(700));
  const both = async (sf, pf, up = [], ms = 330) => { C.pose(star, sf, -1); if (!carries) C.pose(pal, pf, 1); up.forEach((a) => leap(X, a, 9)); await $(C.wait(ms)); };
  if (carries) for (let i = 0; i < 6; i++) { bob(X.run, pal, [0, i % 2 ? 3 : -3, 0], 420, "X"); await both(i % 2 ? CF.offer1 : CF.offer2, 0, i % 3 === 2 ? [star] : [], 420); }
  else {
    await both(CF.offer1, 3); await both(CF.offer2, 15); await both(CF.offer, 16, [star], 420); await both(CF.offer, 3, [pal], 420);
    await both(CF.offer, 3, [], 350);
    for (let i = 0; i < 2; i++) { await both(CF.offer1, 15); await both(CF.offer2, 16); await both(CF.offer, 3, [star, pal], 460); }
  }
  // 5: off they hop in the crowd, the others behind her
  const followers = [pal, ...others];
  followers.forEach((a) => { a.hops = !(carries && a === pal); });
  star.near = 0;
  X.drum = null; // they pass where it comes in
  fade(X, gran.el, 1, 0, 600, 2800);
  fade(X, doorP.el, doorP.op, 0, 600, 2000);
  await walkOut(X, [star, ...crowd, ...followers], 1, 60);
  diaryMark(X.D, "pulled");
  return true;
}
async function restScene(X) {
  const { C, S, T, P, y, left, W } = X;
  if (X.kind === "one") return bust(X, 11000);
  arcadeAt(X);
  const n = Math.max(2, Math.min(5, Math.floor((W - 34) / SIT_GAP))), c = left + Math.min(W / 2, 220), at = (i) => c + (i - (n - 1) / 2) * SIT_GAP;
  tiled(X, "step", c, n * SIT_GAP + 40, y - 2, 1).forEach((a) => { a.bg = -700; layer(X, a); });
  const jar = prop(X, S.jar, at(0) - SIT_GAP / 2, y, "jar", 1, -101);
  const five = Array.from({ length: n }, (_, i) => chinelo(X, i));
  await walkIn(X, five.map((a, i) => ({ a, x: at(i), y })), 1, 90);
  await $(C.wait(300));
  // one after another they sit down, the mask goes up and the hat, each his own, beside him
  const hats = [], men = [];
  for (const [i, a] of five.entries()) {
    C.pose(a, CF.crouch, 1);
    await $(C.wait(160));
    const m = C.actor(S[`q${i}`], "resting", { dress: (el) => { if (P.dusty) X.run.wear(el, S.sitDust, null, null, "dust"); } }), h = C.actor(S[`hat${i}`], "hat");
    h.near = -1;
    C.place(h, at(i), y - 46, 1); C.place(m, at(i), y, 1);
    a.quiet = true; fade(X, a.el, 1, 0, 220);
    glide(X, h, at(i) + SIT_GAP / 2, y - 10, 450);
    breathes(X, m, 12, 42);
    men.push(m); hats.push(h);
  }
  await $(C.wait(700));
  // water goes along the whole row in one bowl, hand to hand: both hold it before one lets go
  C.pose(men[0], 3, 1);
  await $(C.wait(350));
  C.pose(jar, 1, 1); C.pose(men[0], 9, 1);
  for (let i = 0; i < n; i++) {
    await $(C.wait(260));
    C.pose(men[i], 8, 1); await $(C.wait(180));
    C.pose(men[i], 1, 1); await $(C.wait(620));
    C.pose(men[i], 8, 1); await $(C.wait(160));
    if (i === n - 1) break;
    C.pose(men[i], 2, 1); await $(C.wait(200));
    C.pose(men[i + 1], 3, 1); await $(C.wait(260));
    C.pose(men[i], 10, 1); C.pose(men[i + 1], 9, 1); await $(C.wait(200));
    C.pose(men[i], 0, 1);
  }
  const end = men[n - 1], next = men[n - 2];
  if (P.hot) { // he pours what is left over his neighbour's wrists
    C.pose(next, 7, 1); await $(C.wait(300));
    C.pose(end, 11, 1); await $(C.wait(2000));
    C.pose(next, 0, 1); C.pose(end, 8, 1); await $(C.wait(200));
  }
  // and the neighbour fans him with his own hat's plumes
  C.pose(next, 12, 1); hats[n - 2].el.style.opacity = "0";
  await $(C.wait(300));
  for (let i = 0; i < 7; i++) { C.pose(next, 4 + (i % 2), 1); await $(C.wait(300)); }
  C.pose(next, 12, 1); await $(C.wait(300));
  C.pose(next, 0, 1); hats[n - 2].el.style.opacity = "1";
  // one beat from round the corner, and five pairs of feet twitch
  offBeat(X, left + W);
  await $(C.wait(350));
  for (let i = 0; i < 4; i++) { men.forEach((a) => C.pose(a, i % 2 ? (a === end ? 8 : 0) : 6, 1)); await $(C.wait(260)); }
  await $(C.wait(700));
  await leaveAll(X);
  return true;
}
async function littleOne(X) {
  const { C, T, P, y, left, W } = X, x = (u) => left + u, sq = X.kind === "square";
  if (X.kind === "one") return bust(X, 12000);
  if (P.storm) arcadeAt(X);
  roadAt(X);
  const drum = bandman(X, "drum"), kid = littleChinelo(X), tall = chinelo(X, 2, { dir: -1 }), d0 = Math.min(W * 0.32, 120);
  const more = Array.from({ length: sq ? Math.min(3, Math.floor((W - 18 - d0 - 96) / 40)) : 0 }, (_, i) => chinelo(X, 4 + (i % 3), { dir: -1 }));
  X.drum = drumBeat(X, [drum]);
  await Promise.all(await walkInAll(X, [{ a: drum, x: x(d0), y, mode: "walk" }, { a: kid, x: x(d0 + 52), y, mode: "kid" }, { a: tall, x: x(d0 + 98), y, mode: "dance" }, ...more.map((a, i) => ({ a, x: x(d0 + 138 + i * 40), y, mode: "dance" }))], 55));
  T.set(drum, "band");
  await $(C.wait(1800));
  // at the fourth jump the hat comes down over his whole mask, and he goes on, blind
  T.set(kid, null, 6);
  for (let i = 0; i < 6; i++) { C.pose(kid, 6 + (i % 2), -1); await $(glide(X, kid, kid.x - 2, y, 300)); }
  // the tall one turns him by the shoulder with one gloved finger, and lifts the brim
  T.set(tall, "walk");
  await $(glide(X, tall, kid.x + 46, y, 500));
  tall.near = 1;
  T.set(tall, null, CF.finger); C.pose(tall, CF.finger, -1); layer(X, tall);
  await $(C.wait(700));
  C.pose(kid, 6, 1);
  await $(C.wait(600));
  C.pose(kid, 6, -1);
  await $(C.wait(500));
  C.pose(tall, CF.offer, -1);
  await $(C.wait(450));
  C.pose(tall, CF.brim, -1);
  C.pose(kid, 0, -1);
  await $(C.wait(1300));
  T.set(kid, "kid"); T.set(tall, "dance"); tall.near = 0;
  await $(glide(X, tall, kid.x + 50, y, 400));
  await $(C.wait(700));
  await walkOut(X, [drum, kid, tall, ...more], -1, 55);
  return true;
}
async function lampsOn(X) {
  const { C, S, T, P, y, left, W } = X, x = (u) => left + u, sq = X.kind === "square";
  if (X.kind === "one") return bust(X, 10000);
  if (P.storm) arcadeAt(X);
  const lamps = lampsAt(X), mum = sq ? folk(X, "mother") : null;
  if (mum) put(X, mum, x(20), y);
  const bn = sq ? ["tuba", "drum", "tr1"] : ["drum"], band = bn.map((n) => bandman(X, n)), bx = sq ? 72 : 24, d0 = bx + (bn.length - 1) * 27 + 40;
  const n = Math.min(4, Math.max(2, Math.floor((W - 18 - d0) / 38) + 1)), s = Math.min(70, (W - 18 - d0) / (n - 1));
  const dancers = Array.from({ length: n }, (_, i) => chinelo(X, i, { dir: -1 }));
  X.drum = drumBeat(X, band);
  await Promise.all(await walkInAll(X, [...band.map((a, i) => ({ a, x: x(bx + i * 27), y, mode: "walk" })), ...dancers.map((a, i) => ({ a, x: x(d0 + i * s), y, mode: "dance" }))], 80));
  band.forEach((a) => T.set(a, "band"));
  await $(C.wait(1000));
  for (let i = 1; i <= 3; i++) {
    lamps.forEach((a) => C.pose(a, i, 1));
    if (i === 2) dancers.forEach((a) => { a.warm = "warm"; if (["plain", "wet"].includes(a.kind)) C.swap(a, S[`c${a.d0}${a.kind}warm`]); });
    if (i === 3 && mum) T.set(mum, "tap"); // the boy on her arm beats time on her shoulder
    await $(C.wait(1400));
  }
  await $(C.wait(4000));
  await leaveAll(X, 800);
  return true;
}
async function homeScene(X) {
  const { C, S, run, y, left, W, look } = X, x = (u) => left + u;
  roadAt(X);
  const a = C.actor(S.home, "home", { dress: (el) => LOOKS.dress(run, el, look, { umbrella: null }) });
  breathes(X, a, 32, 40);
  const from = x(W - 24), to = x(24), ms = Math.min(20000, Math.max(9000, ((W - 48) / 30) * 1000));
  C.place(a, from, y, -1); a.el.style.opacity = "0"; fade(X, a.el, 0, 1, 500);
  const walking = glide(X, a, to, y, ms);
  fade(X, a.el, 1, 0, 500, ms - 500);
  for (let t = 0, i = 0; t < ms - 300; t += 300, i++) {
    // the small one's feet move on every beat, without waking
    C.pose(a, (i % 2) + (i % 6 >= 3 ? 2 : 0), -1);
    // one beat after another from the square behind them; on Shrove Tuesday the round is over
    if (i % 5 === 3 && !X.P.over) offBeat(X, left + W);
    await $(C.wait(300));
  }
  await $(walking.then(() => true));
  return true;
}
// Who stands where at the last round, [who, x from the middle, up the road]: neighbours and the small one nearest the band, dancers
// at the ends, the rest behind the band beside the tuba's bell
function lastRing(W, up) {
  const kind = stageKind(W), sq = kind === "square", half = Math.min(W / 2, 220) - 14, edge = (sq ? 65 : 26) + 40;
  const who = [...(sq ? ["father", "girl", "woman"] : ["woman"]), "kid", ...Array.from({ length: sq ? (W >= 360 ? 6 : 4) : kind === "mid" ? 3 : 2 }, (_, i) => i)];
  const sideN = Math.max(1, Math.min(Math.floor(who.length / 2), Math.floor((half - edge) / 28) + 1)), rest = who.length - 2 * sideN, r0 = (sq ? -24 : -((rest - 1) * 38) / 2);
  return who.map((n, i) => (i < sideN * 2 ? [n, (i % 2 ? 1 : -1) * (edge + Math.floor(i / 2) * 28), 0] : [n, r0 + (i - sideN * 2) * 38, up]));
}
async function lastRound(X) {
  const { C, S, T, run, P, y, left, W } = X, sq = X.kind === "square";
  if (X.kind === "one") return bust(X, 14000);
  if (P.storm) arcadeAt(X);
  lampsAt(X).forEach((a) => C.pose(a, 3, 1));
  roadAt(X);
  const mid = left + Math.min(W / 2, 220), names = sq ? BAND_ORDER : ["tuba", "drum"], band = names.map((n) => bandman(X, n));
  const bandAt = (i) => mid + (i - (names.length - 1) / 2) * 26;
  const ring = lastRing(W, X.up).map(([n, dx, up]) => ({ a: n === "kid" ? littleChinelo(X) : typeof n === "string" ? folk(X, n) : chinelo(X, n, { dir: -1 }), mode: n === "kid" ? "kid" : typeof n === "string" ? "feet" : "dance", x: mid + dx, y: y - up, d: dx > 0 ? -1 : 1 }));
  X.drum = drumBeat(X, band);
  await Promise.all(await walkInAll(X, [...band.map((a, i) => ({ a, x: bandAt(i), y, mode: "walk" })), ...ring], 90));
  band.forEach((a) => T.set(a, "band"));
  ring.forEach((e) => (e.a.d = e.d));
  // everybody goes round the band, the drum slower, the jumps lower
  band.forEach((a) => glide(X, a, a.x, y - X.up / 2, 700));
  const ok = await goRound(X, ring.map((e) => e.a), mid, Math.min(W / 2, 220) - 20, 30, (k) => 290 + k * 7, (k) => {
    T.ms = STEP_MS + k * 9;
    if (k === 15) ring.forEach((e) => { if (e.mode === "dance") T.set(e.a, "low"); });
    if (k === 29) band.forEach((a) => glide(X, a, a.x, y, 700));
  });
  if (!ok) return false;
  // one last beat, very wide; everybody lands and stands still, a hand on the chest
  ring.forEach((e) => { T.set(e.a, null); e.a.d = e.d; });
  band.forEach((a) => T.set(a, null, 0));
  X.drum = null;
  const pose = (f, fk, ff) => ring.forEach((e) => C.pose(e.a, e.mode === "dance" ? f : e.mode === "kid" ? fk : ff, e.a.d));
  pose(CF.crouch, 3, 0); await $(C.wait(450));
  pose(CF.air, 4, 1); ring.forEach((e) => { if (e.mode === "feet") leap(X, e.a, 8); }); mark(X, S.ring, bandAt(1) + 20, y - 30, { up: 24, ms: 1600 });
  await $(C.wait(420));
  pose(CF.land, 5, 2); await $(C.wait(420));
  pose(CF.chest, 0, 7); await $(C.wait(1400));
  // the masks go up all along the ring, the small one's too, and they look round at who it was
  ring.forEach((e) => { if (e.mode !== "feet") { e.a.kind = "up"; C.pose(e.a, e.a.f); C.swap(e.a, S[`${e.a.base}up`]); } });
  await $(C.wait(1200));
  for (let i = 0; i < 4; i++) { ring.forEach((e) => C.pose(e.a, e.mode === "dance" ? CF.chest : e.mode === "kid" ? 0 : 7, -e.a.d)); await $(C.wait(700)); }
  // the tuba emptied, beside the band and clear of the drum; the dog comes and lies down by the drum
  const tuba = band[0], drum = band[1];
  tuba.near = 2;
  T.set(tuba, "walk"); await $(glide(X, tuba, tuba.x - 14, y, 350)); T.set(tuba, null, 4);
  const pup = C.actor(S.dog, "dog"); pup.near = 3;
  C.place(pup, left + W - 14, y, -1); fade(X, pup.el, 0, 1, 300);
  T.set(pup, "dogwalk");
  for (let i = 0; i < 6; i++) C.wait(300 + i * 550).then((on) => { if (on && !C.halted) puff(run, tuba.x - 12, y - 7, { n: 4, spread: 12, colour: "#3f8fe0", dy: 9, ms: 500 }); });
  await $(glide(X, pup, drum.x + 20, y, 1800));
  T.set(pup, null, 2);
  await $(C.wait(2200));
  await leaveAll(X, 900);
  return true;
}
const SCENES = { "hats-waiting": hatsWaiting, dressing, "band-first": bandFirst, brinco, "pull-in": pullIn, rest: restScene, "little-one": littleOne, "lamps-on": lampsOn, home: homeScene, "last-round": lastRound };

async function brincoDelChinelo(run, ctx) {
  const P = planOf(ctx);
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "bcDate"), key = `n${ctx.dayIndex}-${cell(ctx)}`, n = D.st[key] || 0, scene = sceneAt(ctx, n);
  const card = pickStage(run), S = sprites();
  streetFor(run, card, P);
  const left = card ? card.l : Math.max(0, Math.round((innerWidth - Math.min(innerWidth, 420)) / 2)), W = card ? card.width : Math.min(innerWidth, 420);
  const y = card ? card.top - (card.cap ? 2 : 0) : innerHeight - 2;
  const L = { c: card, x0: left + W, x1: left, y };
  const ok = await castPass(run, { legs: card ? [L] : null, speed: 60 }, async (C) => {
    const X = { run, ctx, P, S, C, D, look: LOOKS.of(ctx), left, W, y, kind: stageKind(W), drum: null, card, up: card ? Math.max(0, Math.min(24, Math.floor(card.room) - 88)) : 0 };
    const place = C.place; C.place = (a, ...o) => { place(a, ...o); layer(X, a); };
    // a wet figure's plumes limp, with the strand, thrown up: the three parts of its sheet
    const pose = C.pose; C.pose = (a, f, d) => { a.f = f; pose(a, a.kind === "wet" ? f + ((a.wet || 0) * a.sp.n) / 3 : f, d); };
    X.T = troupe(X);
    run.stage.dataset.bcScene = scene;
    if (!card && scene === "brinco") await march(X);
    else await SCENES[scene](X);
    return true;
  });
  if (ok) diaryMark(D, key, n + 1);
}

defineSeason({
  id: "brinco-del-chinelo-mx",
  name: "Brinco del Chinelo",
  since: "0.3.7",
  aka: ["Danza de los Chinelos", "Carnaval de los chinelos"],
  cultures: ["mexico"],
  date: DATE.westernEaster(-49, 3),
  region: ["Morelos"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: brincoDelChinelo,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the band", select: '[data-sf-actor="band"]' },
    decor: { name: "the street", id: "bc-street", min: 1 },
  },
  internals: { ART, BC_PAL, BEAT, CF, CHIN, DANCERS, SIT, SIT_GAP, crowdLayout, crowdLag, lastRing, chin, chinSide, kidChin,  sceneOf, sceneAt, planOf, stageKind, STRUT_ORDER, sprites },
});

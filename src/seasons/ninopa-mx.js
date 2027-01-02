// ninopa-mx: El Niñopa, 2 February in Xochimilco (chinelos hop ahead of a slow procession seen from behind: the new host carries a small bundle in a long pale gown under a parasol to its new home; the old house at night, the street hung at dawn, the walk to church, the long tables, the room made ready and its open door)
//
// The image is only ever a bundle in a gown, seen from behind or with the
// carrier's arm between: no face, no hands, and it never moves by itself.
// Only its carrier touches it. The handing over, the mass and a priest are not
// shown. The scenes without a procession are the show's own.

// ---- the chinelo, as brinco-del-chinelo-mx draws him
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
// a dancer's hat off his head (on a step, in a hand about to set it on): 21 x 16, the brim on the last row
const hatRows = (() => { const g = grid(21, 16), [P, H] = pen(g); hat(P, H, 10, 15); plumes(P, 10, 8); return out(g); })();
const hatArt = (d) => colour([hatRows], d)[0];
const SIT_GAP = 64, SIT_HAT = 16;
// a dancer on the step, from the front, his mask pushed up: 0 hands in his lap, 1 drinking, 2 a bowl held out on his right, 3 his left
// hand out for it, 4 5 fanning with his own hat, 6 the feet twitching, 7 both wrists held out on his right, 8 the bowl
// in his lap, 9 the bowl in the hand on his left, 10 the right hand still out, 11 the bowl poured out on his left, 12 a hand on his
// hat beside him. Two men sit SIT_GAP px apart: the bowl of 2 and the next one's 9 are at the same place.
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
// ---- the people, the bundle and the things: this show's own
const NI_PAL = {
  ...BC_PAL,
  I: "#fdf4dc", J: "#d9cba6", K: "#b9c9d6", L: "#8a3f62", M: "#2f6f68", O: "#f3ead2", P: "#cdbb8c", Q: "#e0569a", S: "#5a4660",
  U: "#e7c48a", V: "#8c6a4a", X: "#a89f90", Y: "#c9c0ae", H: "#dcefff", N: "#7fb2dd", Z: "#4d7fa8", h: "#c2624a", G: "#8f8a84",
};
// A person on a grid, the middle at ox, the feet on row oy + 31. o: view ("front", "side" facing right, "back"), woman, kid,
// grey, top, low, shawl, coat, cape (a rain coat with its hood), straw (a straw hat on), legs (0 stand, 1, 2), arms, nod
function person(g, ox, oy, o = {}) {
  const [P0, H0] = pen(g), P = (x, y, c) => P0(ox + x, oy + y, c), H = (a, b, y, c) => H0(ox + a, ox + b, oy + y, c);
  const L = (x0, y0, x1, y1, c) => line(g, ox + x0, oy + y0, ox + x1, oy + y1, c);
  const view = o.view || "front", kid = o.kid, head = (kid ? 14 : 6) + (o.nod || 0), sh = kid ? 22 : 15, hip = kid ? 26 : 22;
  const top = o.coat || o.top || "w", low = o.low || "B", hw = kid ? 3 : 4, feet = o.legs === 1 ? [-3, 2] : o.legs === 2 ? [-1, 0] : [-2, 1];
  if (o.woman) {
    for (const f of feet) { for (let y = 28; y < 31; y++) H(f, f + 1, y, "m"); H(f - (f < 0 ? 1 : 0), f + (f < 0 ? 1 : 2), 31, "k"); }
    for (let y = hip; y <= (kid ? 28 : 28); y++) { const w = hw + Math.floor((y - hip) / 3); H(-w, w, y, low); }
  } else for (const f of feet) { for (let y = hip; y < 31; y++) { const d = Math.round((f * (y - hip)) / (31 - hip)); H(d - (f < 0 ? 1 : 0), d + (f < 0 ? 1 : 2), y, low); } H(f - (f < 0 ? 1 : 0), f + (f < 0 ? 1 : 2), 31, "k"); }
  for (let y = sh; y <= hip; y++) { const w = y === sh ? hw - 1 : hw; H(-w, w, y, top); }
  if (o.shawl) for (let y = sh; y <= sh + (view === "back" ? 5 : 4); y++) { const w = hw + 1 - (y === sh ? 2 : 0); if (view === "back") H(-w + Math.max(0, y - sh - 3), w - Math.max(0, y - sh - 3), y, o.shawl); else { H(-w, -2, y, o.shawl); H(2, w, y, o.shawl); } }
  // the head
  const hair = o.grey ? "G" : "k";
  H(-1, 1, head + 8, "m");
  if (view === "back") {
    // plain hair from behind: a woman's runs on into a plait down her back, a man's ends above his neck
    H(-1, 1, head, hair); H(-2, 2, head + 1, hair); for (let y = head + 2; y <= head + 5; y++) H(-3, 3, y, hair); H(-2, 2, head + 6, hair);
    if (o.nod && o.turn) for (let y = head + 3; y <= head + 5; y++) P(3, y, "m");
    if (o.woman) { H(-2, 2, head + 7, hair); H(-1, 1, head + 8, hair); for (let y = head + 9; y <= head + 15; y++) H(y > head + 13 ? 0 : -1, 1, y, hair); } else H(-1, 1, head + 7, "m");
  } else if (view === "side") {
    H(-2, 2, head, hair); H(-3, 2, head + 1, hair);
    for (let y = head + 2; y <= head + 7; y++) { H(-1, 2, y, "m"); H(-3, -2, y, hair); }
    P(1, head + 3, "k"); P(1, head + 4, "k"); P(1, head + 6, "a");
    if (o.woman) { for (let y = head + 6; y <= head + 8; y++) H(-4, -2, y, hair); }
  } else {
    H(-2, 2, head, hair); H(-3, 3, head + 1, hair); P(-3, head + 2, hair); P(3, head + 2, hair); P(-3, head + 3, hair); P(3, head + 3, hair);
    for (let y = head + 2; y <= head + 7; y++) H(-2, 2, y, "m");
    P(-1, head + 4, "k"); P(1, head + 4, "k"); H(0, o.talk ? 1 : 0, head + 6, "a");
    if (o.talk) P(0, head + 7, "a");
    if (o.woman) for (let y = head + 2; y <= head + 8; y++) { P(-3, y, hair); P(3, y, hair); }
  }
  if (o.straw) { H(-2, 2, head - 2, "t"); H(-3, 3, head - 1, "t"); H(-3, 3, head, "x"); H(-6, 6, head + 1, "t"); }
  if (o.cape) { // a rain coat: a round hood, the coat to the knees, one seam
    for (let y = sh - 1; y <= hip + 3; y++) { const w = y < sh + 1 ? hw - 1 : hw + Math.floor((y - sh) / 6); H(-w, w, y, "N"); if (view !== "side" && y > sh) P(0, y, "Z"); }
    H(-hw - 1, hw + 1, hip + 4, "Z");
    H(-2, 2, head - 2, "N"); H(-3, 3, head - 1, "N");
    if (view === "back") { for (let y = head; y <= head + 6; y++) H(-4, 4, y, "N"); H(-3, 3, head + 7, "N"); for (let y = head; y <= head + 5; y++) P(0, y, "Z"); H(-3, 3, head + 8, "Z"); }
    else for (let y = head; y <= head + 7; y++) { P(-4, y, "N"); P(-3, y, "Z"); if (view === "front") { P(4, y, "N"); P(3, y, "Z"); } else if (y < head + 2) H(-3, 3, y, "N"); }
  }
  // arms: one length everywhere
  const sl = o.cape ? "Z" : o.coat || o.sleeve || o.top || "w", arm = (pts, col = sl) => { for (let i = 1; i < pts.length; i++) { L(...pts[i - 1], ...pts[i], col); L(pts[i - 1][0] + (pts[i][0] < pts[0][0] ? -1 : 1) * 0, pts[i - 1][1] + 1, pts[i][0], pts[i][1] + 1, col); } const [a, b] = pts[pts.length - 1]; H(a, a + 1, b, "m"); H(a, a + 1, b + 1, "m"); };
  const len = kid ? 3 : 5, A = o.arms || "down", l = -hw - 1, r = hw;
  const down = (s) => arm([[s < 0 ? l : r, sh + 1], [s < 0 ? l : r, sh + len]]);
  if (view === "side") {
    const s = sh + 1;
    if (A === "down") arm([[-1, s], [o.legs === 1 ? 1 : -1, s + len]], o.coat || o.shirtArm || (top === "w" ? "C" : sl));
    else if (A === "fwd") arm([[0, s], [3, s + 3], [7, s + 2]]);
    else if (A === "hold") arm([[-1, s], [1, s + 4], [6, s + 3]]);
    else if (A === "clasp") arm([[-1, s], [1, s + 4], [4, s + 2]]);
    else if (A === "shoulder") arm([[0, s], [4, s + 1], [8, s - 1]]);
    else if (A === "up") arm([[0, s], [4, s - 2], [6, s - 7]]);
    else if (A === "wave1") arm([[0, s], [6, s], [9, s - 6]]); // waving somebody in, the hand clear of the hat
    else if (A === "wave2") arm([[0, s], [6, s + 1], [11, s - 2]]);
    else if (A === "steady") arm([[0, s], [6, s - 4], [11, s - 10]]);
    // the hat comes off by a hand at its brim and hangs from that hand; the other dabs the cheek below the eye with a plain
    // white handkerchief, or holds it lowered
    else if (A === "brim") arm([[0, s], [6, s - 1], [6, head + 1]]);
    else if (A === "hank" || A === "hankLow" || A === "hat") {
      H(1, 6, s + 7, "t"); H(1, 6, s + 8, "x"); H(-2, 9, s + 9, "t"); arm([[-1, s], [1, s + 4], [3, s + 6]]);
      if (A === "hank") { arm([[0, s], [6, s + 1], [5, head + 7]]); H(2, 5, head + 5, "n"); H(2, 5, head + 6, "n"); H(3, 5, head + 7, "n"); }
      else if (A === "hankLow") { arm([[0, s], [4, s + 3], [7, s + 1]]); H(7, 9, s + 2, "n"); H(7, 9, s + 3, "n"); H(7, 8, s + 4, "n"); }
    }
    else if (A === "fan1" || A === "fan2") { const u = A === "fan2" ? 5 : 0; arm([[0, s], [4, s + 2], [7, s - 2 - u]]); H(6, 13, s - 3 - u, "t"); H(8, 11, s - 4 - u, "x"); H(8, 11, s - 5 - u, "t"); }
  } else {
    const s = sh + 1;
    if (A === "down") { down(-1); down(1); }
    else if (A === "clasp") { arm([[l, s], [l - 1, s + 3], [-2, s + 3]]); arm([[r, s], [r + 1, s + 3], [1, s + 3]]); }
    else if (A === "up") { down(-1); arm([[r, s], [r + 3, s - 2], [r + 3, s - 7]]); }
    else if (A === "up2") { arm([[l, s], [l - 3, s - 2], [l - 2, s - 7]]); arm([[r, s], [r + 3, s - 2], [r + 2, s - 7]]); }
    else if (A === "hold") { arm([[l, s], [l - 1, s + 3], [-4, s + 2]]); arm([[r, s], [r + 1, s + 3], [3, s + 2]]); }
    else if (A === "brim") { down(-1); arm([[r, s], [r + 3, s - 2], [r + 1, head + 1]]); }
    else if (A === "hat") { down(-1); arm([[r, s], [r + 2, s + 3], [2, s + 2]]); H(-2, 5, s + 2, "t"); H(0, 3, s + 1, "x"); H(0, 3, s, "t"); }
    else if (A === "fan1" || A === "fan2") { const u = A === "fan2" ? 4 : 0; down(-1); arm([[r, s], [r + 3, s + 1], [r + 5, s - 3 - u]]); H(r + 4, r + 11, s - 4 - u, "t"); H(r + 6, r + 9, s - 5 - u, "x"); H(r + 6, r + 9, s - 6 - u, "t"); }
  }
}
const GW = 30, GH = 33, GX = 14;
const figure = (o) => { const g = grid(GW, GH); person(g, GX, 1, o); return out(g); };
// the poses of a walker: P.stand, P.w1, P.w2, ...
const POSES = [["stand", {}], ["w1", { legs: 1 }], ["w2", { legs: 2 }], ["clasp", { arms: "clasp" }], ["fwd", { arms: "fwd" }], ["up", { arms: "up" }], ["up2", { arms: "up2" }], ["hat", { arms: "hat", straw: false }], ["hank", { arms: "hank", nod: 1, straw: false }], ["hank2", { arms: "hankLow", nod: 2, straw: false }], ["shoulder", { arms: "shoulder" }], ["fan1", { arms: "fan1", straw: false }], ["fan2", { arms: "fan2", straw: false }], ["hold", { arms: "hold" }], ["hold1", { arms: "hold", legs: 1 }], ["hold2", { arms: "hold", legs: 2 }], ["talk", { talk: true }], ["steady", { arms: "steady", straw: false }], ["steady1", { arms: "steady", straw: false, legs: 1 }], ["steady2", { arms: "steady", straw: false, legs: 2 }], ["up1", { arms: "up", legs: 1 }], ["upB", { arms: "up", legs: 2 }], ["brim", { arms: "brim" }], ["wave1", { arms: "wave1" }], ["wave2", { arms: "wave2" }]];
const PS = Object.fromEntries(POSES.map(([n], i) => [n, i]));
const walker = (base) => POSES.map(([, o]) => figure({ ...base, ...o }));
// the neighbour who fans the two from a clear step behind them, a hat in his hand: two steps, then the same standing
const fannerArt = [["fan1", 1], ["fan2", 2], ["fan1", 0], ["fan2", 0]].map(([arms, legs]) => figure({ view: "side", top: "2", low: "B", arms, legs }));
// the people of the show; the outgoing hosts grey, the new hosts about fifty, their grown daughter
const FOLK = {
  oldman: { view: "side", grey: true, top: "D", low: "B", straw: true }, oldmanF: { grey: true, top: "D", low: "B", straw: true },
  olddaughter: { view: "side", woman: true, top: "M", low: "A" }, daughter: { woman: true, top: "M", low: "A" }, daughterB: { view: "back", woman: true, top: "M", low: "A" },
  newman: { view: "back", top: "w", low: "B" }, newmanF: { top: "w", low: "B" }, newmanS: { view: "side", top: "w", low: "B" },
  n1: { view: "back", woman: true, top: "4", low: "5" }, n2: { view: "back", top: "5", low: "A", straw: true }, n3: { view: "side", top: "2", low: "B", straw: true },
  n4: { view: "side", woman: true, top: "6", low: "3" }, n5: { view: "back", top: "A", low: "B" }, n6: { view: "back", woman: true, top: "1", low: "B", shawl: "S" },
  oldwoman: { view: "back", woman: true, grey: true, top: "3", low: "5", shawl: "S" }, n7: { view: "side", top: "4", low: "A" }, n8: { top: "2", low: "E", straw: true }, n9: { top: "w", low: "A", straw: true },
};
// ---- the bundle in its long pale gown, one shape wherever it is: it LIES across the bearer, the near end under a fold of
// her shawl, and at the far end the gown's hem falls a little below her arm. No face, no hands: plain cloth. (x, y): its top left
const GOWN = [[2, 9], [1, 11], [0, 12], [0, 12], [7, 12], [8, 13], [8, 13], [8, 13]];
const bundle = (g, x, y, cold) => {
  const [P, H] = pen(g);
  GOWN.forEach(([a, b], i) => H(x + a, x + b, y + i, "I"));
  H(x + 2, x + 8, y + 3, "J"); P(x + 9, y + 4, "J"); P(x + 11, y + 6, "J");
  for (let q = 8; q <= 13; q += 2) P(x + q, y + 7, "J");
  if (cold) { H(x + 2, x + 9, y, "S"); H(x + 1, x + 11, y + 1, "S"); H(x, x + 11, y + 2, "S"); H(x + 9, x + 12, y + 3, "S"); }
};
// ---- the two who bring her home, one drawing: the husband half a step behind with both hands on the pole, the carrier from
// behind, the bundle on the side they walk to, and the pale canopy over all three. o: legs, mode (0 high, 1 lower, 2 low), nod,
// only ("she", "he"), shut (1 shut, 2 half open), cold, wet (clear capes on their shoulders)
const BW = 46, BH = 44, HEX = 9, SHX = 25, BY = 12, CANOPY = [1, 7, 11, 13, 15, 16, 17, 17];
const WHO = {
  old: { she: { woman: true, grey: true, top: "3", low: "5", shawl: "S" }, he: { grey: true, top: "D", low: "B" }, coats: ["E", "9"] },
  new: { she: { woman: true, top: "L", low: "3", shawl: "K" }, he: { top: "w", low: "B" }, coats: ["A", "E"] },
};
const canopy = (g, cx, t) => { const [P, H] = pen(g); CANOPY.forEach((w, r) => { H(cx - w, cx + w, t + r, "O"); if (r) for (const q of [-0.66, 0, 0.66]) P(cx + Math.round(q * w), t + r, "P"); }); for (let q = -17; q <= 17; q++) if (((q + 17) % 5) !== 2) P(cx + q, t + 8, "P"); P(cx, t - 1, "b"); };
// a clear cape: pale lines over the shoulders, the clothes seen through it
const cape = (g, x, y) => { for (const q of [-4, -2, 2, 4]) line(g, x + q, y + 16, x + q, y + 21, "H"); hl(g, x - 4, x + 4, y + 22, "H"); };
function bearers(who, o = {}) {
  const g = grid(BW, BH), W = WHO[who], [P, H] = pen(g), y = BY, hy = y + 17, top = 1 + (o.mode || 0) * 4;
  const she = o.only !== "he", he = o.only !== "she", coat = (i) => (o.cold ? W.coats[i] : undefined);
  const pole = [HEX + 6, hy + 5];
  if (he && !o.shut) { line(g, ...pole, 21, top + 3, "b"); canopy(g, 23, top); }
  if (he && o.shut) { const w = o.shut === 2 ? 6 : 2; line(g, ...pole, HEX + 8, hy - 18, "b"); for (let i = 0; i < 13; i++) { const k = o.shut === 2 ? Math.round((w * (i + 1)) / 13) : i < 4 || i > 10 ? 1 : 2; H(HEX + 8 - k, HEX + 8 + k, hy - 18 + i, o.shut !== 2 && i === 11 ? "b" : "O"); if (k > 1) P(HEX + 8, hy - 18 + i, "P"); } }
  if (she) {
    const x = SHX, sl = coat(0) || W.she.top;
    person(g, x, y, { ...W.she, coat: coat(0), view: "back", legs: o.legs, arms: "none", nod: o.nod ? 2 : 0, turn: o.nod });
    for (const d of [0, 1]) line(g, x - 5, y + 16, x - 5 - d, y + 20, sl); // her other arm goes round in front
    bundle(g, x + 1, y + 16, o.cold);
    // her arm between the bundle and us, the forearm under it, the shawl's fold over its near end
    const fold = W.she.shawl; for (let r = 15; r <= 19; r++) H(x + 1, x + (r < 17 ? 5 : 4), y + r, fold);
    line(g, x + 5, y + 17, x + 5, y + 20, sl); for (const d of [0, 1]) line(g, x + 2, y + 20 + d, x + 8, y + 20 + d, sl);
    if (o.wet) cape(g, x, y);
  }
  if (he) {
    const x = HEX, sl = coat(1) || W.he.top;
    person(g, x, y, { ...W.he, coat: coat(1), view: "back", legs: o.legs, arms: "none" });
    if (o.wet) cape(g, x, y);
    line(g, x - 5, y + 16, x - 5, y + 20, sl); line(g, x - 4, y + 16, x - 4, y + 20, sl);
    for (const d of [0, 1]) { line(g, x + 4, y + 16 + d, x + 6, hy + d, sl); line(g, x + 4, y + 20 + d, x + 5, y + 20 + d, sl); }
    line(g, x + 7, hy - 2, x + 6, hy + 5, "b"); H(x + 6, x + 8, hy, "m"); H(x + 6, x + 7, hy + 3, "m");
  }
  return out(g);
}
// his frames by name: three steps with the canopy high, lower, low; the nod; she alone; he alone with the parasol shut, half, open
const BF = { high: 0, mid: 3, low: 6, nod: 9, nodLow: 10, she: 11, shut: 14, half: 17, open: 18 };
const BEAR = [...[0, 1, 2].flatMap((mode) => [0, 1, 2].map((legs) => ({ mode, legs }))), { nod: true }, { nod: true, mode: 2 }, ...[0, 1, 2].map((legs) => ({ only: "she", legs })), ...[0, 1, 2].map((legs) => ({ only: "he", shut: 1, legs })), { only: "he", shut: 2 }, { only: "he" }];
const bearerSheet = (who, o) => BEAR.map((b) => bearers(who, { ...b, ...o }));
// the clear sheet of the rain: a flat sheet laid over the canopy, its corner drawn back to a neighbour's hand; a few pale lines
const clearSheet = BEAR.map((b) => {
  const g = grid(BW + 2, BH + 2), t = (b.mode || 0) * 4; // on the bearers' outlined grid, one cell more each side
  if (b.only) return out(g);
  for (const d of [0, 1]) { const c = d ? "H" : "N"; line(g, 9, t + d, 38, t + d, c); line(g, 9, t + d, 1, 21 + d, c); line(g, 38, t + d, 43, t + 11 + d, c); }
  line(g, 7, t + 9, 4, 20, "H"); line(g, 24, t + 1, 24, t + 1, "n");
  return out(g);
});
// laying her down: 0 upright, 4 on the way, 1 bent over the bed, the bundle level in both arms; 2 smoothing; 3 upright, a hand on
// the rail at the bed's foot
function layFrame(f, cold) {
  const g = grid(40, GH), x = 14, y = 1, sl = cold ? "A" : "L", base = { woman: true, top: "L", low: "3", shawl: "K", view: "back", coat: cold ? "A" : undefined };
  const arm = (pts) => { for (const d of [0, 1]) for (let i = 1; i < pts.length; i++) line(g, pts[i - 1][0], pts[i - 1][1] + d, pts[i][0], pts[i][1] + d, sl); };
  // bent over the bed the bundle lies where the room's own picture has it, mostly behind her
  if (f === 1) bundle(g, x - 4, y + 18);
  if (f === 4) bundle(g, x - 1, y + 17);
  person(g, x, y, { ...base, arms: "none", nod: [0, 4, 3, 0, 2][f] });
  arm([[x - 5, y + 16], [x - 5, y + 21]]);
  if (f === 0) { bundle(g, x + 1, y + 16); const [, H] = pen(g); for (let r = 15; r <= 19; r++) H(x + 1, x + (r < 17 ? 5 : 4), y + r, "K"); arm([[x + 5, y + 17], [x + 5, y + 20], [x + 8, y + 20]]); }
  else if (f === 1 || f === 4) arm([[x + 4, y + 17], [x + 6, y + 21]]);
  else if (f === 2) { arm([[x + 4, y + 17], [x + 7, y + 20]]); hl(g, x + 7, x + 8, y + 22, "m"); }
  else { arm([[x + 4, y + 16], [x + 7, y + 18], [x + 10, y + 16]]); hl(g, x + 10, x + 12, y + 16, "m"); hl(g, x + 10, x + 12, y + 17, "m"); }
  return out(g);
}
const LAY = (cold) => [0, 1, 2, 3, 4].map((f) => layFrame(f, cold));
// the outgoing couple from behind, arm in arm
function couple(legs, o = {}) {
  const g = grid(32, GH);
  person(g, 9, 1, { woman: true, grey: true, top: "3", low: "5", shawl: "S", view: "back", legs, cape: o.cape, coat: o.cold && "E" });
  person(g, 21, 1, { ...FOLK.oldmanF, straw: false, view: "back", legs, cape: o.cape, coat: o.cold && "9" });
  for (const d of [0, 1]) { line(g, 13, 17 + d, 15, 20 + d, o.cape ? "Z" : o.cold ? "E" : "3"); line(g, 17, 17 + d, 13, 21 + d, o.cape ? "Z" : o.cold ? "9" : "D"); }
  hl(g, 12, 13, 22, "m");
  return out(g);
}
// the drum and the trumpet, from the side, walking right
function player(kind, f, o = {}) {
  const g = grid(GW, GH), x = 11, y = 1;
  person(g, x, y, { view: "side", top: "v", low: "B", straw: !o.cape, legs: f === 1 ? 1 : f === 2 ? 2 : 0, cape: o.cape, coat: o.coat, arms: "none" });
  const [P, H] = pen(g), sl = o.cape ? "Z" : o.coat || "v";
  if (kind === "drum") {
    for (let dx = -5; dx <= 5; dx++) for (let dy = -6; dy <= 6; dy++) { const d = (dx * dx) / 30 + (dy * dy) / 40; if (d <= 1) px(g, x + 8 + dx, y + 21 + dy, d > 0.65 ? "d" : "w"); }
    const u = f === 3 ? 4 : 0;
    line(g, x, y + 16, x + 3, y + 18 - u, sl); hl(g, x + 3, x + 4, y + 18 - u, "m"); line(g, x + 5, y + 18 - u, x + 8, y + 19 - (u >> 1), "b"); P(x + 9, y + 20 - (u >> 1), "n");
  } else {
    H(x + 3, x + 12, y + 12, "f"); H(x + 5, x + 10, y + 14, "f"); line(g, x + 5, y + 12, x + 5, y + 14, "f"); line(g, x + 13, y + 10, x + 13, y + 14, "y"); line(g, x + 14, y + 9, x + 14, y + 15, "y");
    line(g, x, y + 16, x + 4, y + 18, sl); line(g, x + 4, y + 18, x + 7, y + 15, sl); hl(g, x + 6, x + 8, y + 13, "m");
  }
  return out(g);
}
// ---- those who sit: from the front on a bench, the shins under the table. f: 0 still, 1 talking, 2 a spoon, 3 a hand on the table, 4 the head turned
function sitter(o, f) {
  const g = grid(GW, GH), [P, H] = pen(g), x = GX;
  person(g, x, 4, { ...o, view: f === 4 ? "side" : "front", arms: "none", talk: f === 1, straw: o.straw && !o.bare });
  for (let y = 27; y < GH; y++) for (let q = 0; q < GW; q++) px(g, q, y, ".");
  H(x - 5, x + 5, 27, o.woman ? o.low : o.low || "B");
  for (const s of [-3, 2]) { for (let y = 28; y <= 31; y++) H(x + s, x + s + 1, y, o.woman ? "m" : o.low || "B"); H(x + s - (s < 0 ? 1 : 0), x + s + (s < 0 ? 1 : 2), 32, "k"); }
  const sl = o.coat || o.top || "w";
  for (const s of [-1, 1]) {
    const hy = f === 2 && s > 0 ? 20 : f === 3 && s > 0 ? 20 : 24;
    line(g, x + s * 4, 20, x + s * 5, 23, sl); line(g, x + s * 5, 23, x + s * 3, hy, sl); hl(g, x + s * 3, x + s * 3 + 1, hy, "m");
    if (f === 2 && s > 0) line(g, x + 2, 19, x + 1, 17, "n");
  }
  return out(g);
}
const seated = (base) => [0, 1, 2, 3, 4].map((f) => sitter(base, f));
// two small children asleep on one bench, their feet in the middle, each under a coat; f 1: under thick blankets to the chin
const sleeperArt = (f) => {
  const g = grid(44, 13), [, H] = pen(g);
  for (const m of [0, 1]) {
    const h = (a, b, y, c) => (m ? H(43 - b, 43 - a, y, c) : H(a, b, y, c)), coat = f ? (m ? "A" : "S") : m ? "E" : "9";
    h(1, 4, 2, "k"); h(0, 5, 3, "k"); for (const y of [4, 5, 6]) { h(0, 1, y, "k"); h(2, 5, y, "m"); } h(3, 4, 5, "a"); h(1, 5, 7, "m"); h(0, 6, 8, m ? "y" : "Q");
    if (f) { h(8, 15, 4, coat); h(7, 17, 5, coat); h(6, 18, 6, coat); h(6, 19, 7, coat); h(7, 19, 8, coat); for (let y = 5; y < 9; y++) h(7, 7, y, "Y"); }
    else { h(9, 12, 5, coat); h(7, 15, 6, coat); h(7, 16, 7, coat); h(7, 16, 8, coat); h(17, 18, 7, "k"); h(17, 18, 8, "k"); }
  }
  H(0, 43, 9, "b"); H(0, 43, 10, "V"); for (const x of [2, 21, 40]) { H(x, x + 1, 11, "V"); H(x, x + 1, 12, "V"); }
  return out(g);
};
// the small girl in her doorway and her mother kneeling behind her, one drawing, facing right: 0 waiting; 1 her hand goes out
// towards the gown and stops well short of it; 2 her mother takes her other hand; 3 the hand is back at her chest under her mother's, and stays held
function doorPair(f, cold) {
  const g = grid(42, 26), [, H] = pen(g), gx = 23, mx = 12 + (f > 1 ? 2 : 0), ms = cold ? "E" : "2", gs = cold ? "r" : "y";
  const arm = (pts, col) => { for (let i = 1; i < pts.length; i++) for (const d of [0, 1]) line(g, pts[i - 1][0], pts[i - 1][1] + d, pts[i][0], pts[i][1] + d, col); const [a, b] = pts[pts.length - 1]; H(a, a + 1, b, "m"); H(a, a + 1, b + 1, "m"); };
  person(g, mx, -6, { view: "side", woman: true, top: ms, low: "L", arms: "none" });
  for (let y = 16; y < 26; y++) for (let x = 0; x < 42; x++) px(g, x, y, ".");
  for (let y = 16; y <= 20; y++) H(7, 17, y, "L"); H(8, 19, 21, "L"); H(16, 20, 22, "m"); H(6, 15, 22, "L"); H(7, 10, 23, "k"); H(19, 21, 23, "k");
  if (f < 2) arm([[mx, 11], [mx + 3, 14], [mx + 3, 16]], ms);
  if (f === 1) arm([[gx + 1, 14], [gx + 7, 13]], gs); // behind her own face and body
  person(g, gx, -8, { view: "side", woman: true, kid: true, top: gs, low: "1", arms: "none" });
  if (f < 2) arm([[gx - 1, 14], [gx - 2, 17]], gs);
  else { arm([[gx - 2, 14], [gx - 5, 17]], gs); arm([[mx, 11], [mx + 3, 15], [mx + 4, 17]], ms); } // hand in hand between them
  if (f === 2) arm([[gx + 1, 14], [gx + 5, 14]], gs);
  if (f === 3) { arm([[gx + 1, 14], [gx + 3, 17]], gs); arm([[mx + 1, 10], [mx + 7, 13], [gx + 2, 16]], ms); }
  return out(g);
}
// the daughter with a broom (0 1), bent to smooth the cover (2 3)
function tidy(f, cold) {
  const g = grid(GW, GH), x = 10, y = 1, [, H] = pen(g);
  person(g, x, y, { view: "side", woman: true, top: cold ? "E" : "M", low: "A", arms: "none", nod: f > 1 ? 3 : 0 });
  if (f < 2) { const bx = x + 12 + f * 4; line(g, x + 4, y + 14, bx, y + 28, "b"); for (let i = 0; i < 3; i++) H(bx - 2 - i, bx + 2 + i, y + 29 + i, "t"); line(g, x, y + 16, x + 5, y + 17, cold ? "E" : "M"); line(g, x - 1, y + 17, x + 7, y + 20, cold ? "E" : "M"); H(x + 5, x + 6, y + 17, "m"); H(x + 7, x + 8, y + 20, "m"); }
  else { const hx = x + 9 + (f - 2) * 4; line(g, x, y + 17, x + 6, y + 21, cold ? "E" : "M"); line(g, x + 6, y + 21, hx, y + 22, cold ? "E" : "M"); line(g, x, y + 18, x + 6, y + 22, cold ? "E" : "M"); H(hx, hx + 2, y + 22, "m"); H(hx, hx + 2, y + 23, "m"); }
  return out(g);
}
// from the side on the bottom of a screen: the carrier on the far side of her husband, turned away, half hidden by him; her
// shawl and arm are between him and the bundle, whose far end and hem show beyond, under the parasol he holds upright
function sidePair(who, legs, o = {}) {
  const g = grid(BW, BH), x = 12, s = x + 6, y = BY, [, H, V] = pen(g), W = WHO[who], coat = (i) => (o.cold ? W.coats[i] : undefined);
  canopy(g, 18, 1);
  person(g, s, y, { ...W.she, view: "back", legs: legs ? 3 - legs : 0, coat: coat(0), arms: "none" });
  bundle(g, s + 1, y + 16, o.cold);
  const hers = coat(0) || W.she.top; for (let r = 15; r <= 19; r++) H(s + 1, s + (r < 17 ? 5 : 4), y + r, W.she.shawl);
  line(g, s + 5, y + 17, s + 5, y + 20, hers); for (const d of [0, 1]) line(g, s + 2, y + 20 + d, s + 8, y + 20 + d, hers);
  if (o.wet) cape(g, s, y);
  for (let r = y + 15; r < y + 30; r++) H(x - 5, x + 5, r, "o"); // her outline behind his
  for (let r = y + 15; r < y + 30; r++) H(x - 5, x + 4, r, ".");
  V(x + 4, 10, y + 21, "b"); V(x + 3, y + 5, y + 14, "o");
  person(g, x, y, { ...W.he, view: "side", legs, coat: coat(1), arms: "none" });
  if (o.wet) cape(g, x, y);
  const sl = coat(1) || (W.he.top === "w" ? "C" : W.he.top);
  for (const d of [0, 1]) { line(g, x - 1, y + 16 + d, x - 1, y + 19 + d, sl); line(g, x - 1, y + 19 + d, x + 1, y + 19 + d, sl); }
  for (const d of [0, 1]) line(g, x + 1, y + 19 + d, x + 3, y + 18 + d, sl);
  H(x + 3, x + 5, y + 18, "m"); H(x + 3, x + 5, y + 19, "m");
  return out(g);
}

// ---- the things of the street, the house and the yard
const HAND_HATS = [0, 1, 2].map((d) => { const base = chin({ mask: "face", hat: false, arms: "chest" }), held = stamp(base, hatRows, 8, 24); return colour([held, chin({ mask: "up", arms: "mask" })], d); });
// a ladder, a plate, a jug of fruit water, a big clay pot (steaming or not)
const ladder = (() => { const g = grid(13, 34), [, H, V] = pen(g); V(1, 0, 33, "b"); V(11, 0, 33, "b"); for (let y = 3; y < 33; y += 5) H(2, 10, y, "V"); return out(g); })();
const plate = (() => { const g = grid(9, 3), [, H] = pen(g); H(2, 5, 0, "4"); H(1, 7, 1, "2"); H(0, 8, 2, "n"); return out(g); })();
const jug = (ch) => { const g = grid(8, 8), [P, H, V] = pen(g); H(1, 5, 0, "g"); for (let y = 1; y < 8; y++) { H(1, 5, y, y < 3 ? "H" : ch); P(1, y, "g"); P(5, y, "g"); } H(1, 5, 7, "g"); V(7, 2, 5, "g"); P(6, 2, "g"); P(6, 5, "g"); return out(g); };
const pot = (f, steam, body = "h", rim = "d") => { const g = grid(19, 24), [P, H] = pen(g); [5, 6, 8, 9, 9, 9, 8, 7, 6].forEach((w, i) => H(9 - w, 9 + w, 14 + i, i === 2 ? (body === "h" ? "4" : "n") : body)); H(3, 15, 13, rim); H(4, 14, 12, "R"); H(4, 5, 23, "k"); H(13, 14, 23, "k"); if (steam) for (const [x, y] of f ? [[7, 9], [8, 8], [8, 7], [7, 6], [11, 5], [12, 4], [11, 3]] : [[8, 10], [7, 9], [7, 8], [8, 7], [10, 6], [11, 5], [11, 4]]) { H(x, x + 1, y, "n"); P(x + 2, y, "W"); } return out(g); };
const ladleArt = [0, 1].map((f) => { const g = grid(10, 8); line(g, 1 + f * 2, 0, 5 + f * 2, 5, "c"); const [, H] = pen(g); H(4 + f * 2, 7 + f * 2, 6, "X"); H(5 + f * 2, 6 + f * 2, 7, "X"); return out(g); });
// a trestle table with its cloth, 12 rows high: under the cloth the bench it stands at is seen, longer than the table
const tableArt = (w) => {
  const g = grid(w, 12), [, H, V] = pen(g);
  H(0, w - 1, 0, "n"); for (let y = 1; y <= 2; y++) for (let x = 0; x < w; x++) px(g, x, y, (x >> 2) % 2 ? "w" : "Q"); H(0, w - 1, 3, "d");
  for (let x = 3; x < w - 2; x += Math.max(12, w - 8)) V(x, 4, 11, "b");
  V(w - 4, 4, 11, "b");
  return out(g);
};
const benchArt = (w) => { const g = grid(w, 8), [, H, V] = pen(g); H(0, w - 1, 0, "l"); H(0, w - 1, 1, "b"); H(1, w - 2, 2, "V"); for (const x of [1, w - 3]) { V(x, 3, 7, "V"); V(x + 1, 3, 7, "V"); } return out(g); };
// tied to two poles that stand on the ground, and the string of lamps likewise
const tarpArt = (w) => { const g = grid(w, 46), [P, H, V] = pen(g); for (const x of [1, 2, w - 3, w - 2]) V(x, 0, 45, x === 2 || x === w - 2 ? "V" : "b"); for (let x = 0; x < w; x++) { const s = Math.round(3 * Math.sin(((x % 40) / 40) * Math.PI)); for (let y = 2 + s; y < 7 + s; y++) P(x, y, (x % 40) < 20 ? "Z" : "v"); P(x, 7 + s, "E"); } for (let x = 0; x < w; x += 40) { H(x, x + 1, 1, "b"); H(x, x + 1, 0, "b"); } return out(g); };
// the open ground floor in a storm: the dim room behind the tables, and before them the wall with its wide doorways
const floorArt = (w, front) => { const g = grid(w, 46), [, H, V] = pen(g); if (!front) { for (let y = 6; y < 46; y++) H(0, w - 1, y, y < 40 ? "E" : "V"); return out(g); } for (let y = 0; y < 9; y++) H(0, w - 1, y, y < 3 ? (y & 1 ? "r" : "d") : "U"); H(3, w - 4, 9, "V"); for (let y = 9; y < 46; y++) { H(0, 2, y, "U"); H(w - 3, w - 1, y, "U"); } V(3, 9, 45, "V"); V(w - 4, 9, 45, "V"); return out(g); };
const lampsArt = (w) => { const g = grid(w, 40), [P, H, V] = pen(g), at = (x) => Math.round(5 * (1 - (2 * x / (w - 1) - 1) ** 2)); for (let x = 0; x < w; x++) P(x, at(x), "x"); for (let x = 5; x < w - 3; x += 11) { const y = at(x) + 1; H(x, x + 1, y, "y"); H(x - 1, x + 2, y + 1, "0"); H(x - 1, x + 2, y + 2, "y"); H(x, x + 1, y + 3, "y"); } for (const x of [1, 2, w - 3, w - 2]) V(x, 0, 39, x === 2 || x === w - 2 ? "V" : "b"); return out(g); };
// the string of paper flowers two neighbours hold between them, its ends in their hands
const stringArt = (w) => { const g = grid(w, 11), [, H] = pen(g), at = (x) => Math.round(6 * (1 - (2 * x / (w - 1) - 1) ** 2)); for (let x = 0; x < w; x++) H(x, x, at(x), "b"); for (let x = 4, i = 0; x < w - 4; x += 6, i++) { const y = at(x), c = ["r", "Q", "4", "n", "3"][i % 5]; H(x, x + 1, y, c); H(x - 1, x + 2, y + 1, c); H(x - 1, x + 2, y + 2, c); H(x, x + 1, y + 3, c); H(x, x + 1, y + 1, "y"); } return out(g); };
// the flowers
const blooms = ["r", "y", "Q", "n", "4"];
const bloom = (g, x, y, n) => { const [, H] = pen(g); H(x - 1, x + 1, y - 1, "e"); H(x - 2, x + 2, y, "e"); H(x - 1, x + 1, y + 1, "e"); H(x - 1, x, y - 1 + (n % 2), blooms[n % 5]); H(x - 1, x, y + (n % 2), blooms[n % 5]); };
// the arch over the gate, 46 rows full: f 0 lying on the ground, 1 2 going up, 3 up and tied; snow: a little white on it
function archArt(f, snow, h = 46) {
  const w = 48, g = grid(w, 46), top = [36, 24, 12, 0][f] + (46 - h), [P, H, V] = pen(g);
  let n = 0;
  for (const x of [3, w - 4]) for (let y = top + 10; y <= 43; y += 3) bloom(g, x, y, n++);
  for (let i = 0; i <= 14; i++) { const a = Math.PI * (1 - i / 14); bloom(g, Math.round(w / 2 - 0.5 + Math.cos(a) * 20.5), Math.round(top + 12 - Math.sin(a) * 10), n++); }
  for (const x of [3, w - 4]) V(x, 44, 45, "b");
  if (f === 3) for (const x of [6, w - 7]) { V(x, top + 10, top + 14, "Q"); P(x + 1, top + 10, "Q"); }
  if (snow) for (let i = 1; i <= 13; i += 3) { const a = Math.PI * (1 - i / 14), x = Math.round(w / 2 - 0.5 + Math.cos(a) * 20.5), y = Math.round(top + 10 - Math.sin(a) * 10); H(x - 2, x + 2, y - 1, "n"); H(x - 3, x + 3, y, "n"); }
  if (snow) for (const x of [3, w - 4]) for (let y = top + 13; y < 42; y += 9) { H(x - 2, x + 2, y, "n"); H(x - 1, x + 1, y - 1, "n"); }
  return out(g);
}
// the old hosts' house, the new hosts' front and the doors along the street
const candle = (g, x, y, f) => { const [P, H, V] = pen(g); V(x, y - 4, y - 1, "n"); V(x + 1, y - 4, y - 1, "c"); P(x + (f ? 1 : 0), y - 7, "y"); H(x, x + 1, y - 6, "y"); H(x, x + 1, y - 5, "4"); H(x - 1, x + 2, y, "x"); };
const roofOn = (g, w, y) => { const [P, H] = pen(g); H(2, w - 3, y, "d"); H(1, w - 2, y + 1, "r"); H(0, w - 1, y + 2, "d"); H(0, w - 1, y + 3, "r"); for (let x = 0; x < w; x += 4) P(x, y + 3, "d"); };
const framed = (g, x0, x1, y0, y1) => { const [, H, V] = pen(g); H(x0, x1, y0, "V"); V(x0, y0, y1, "V"); V(x1, y0, y1, "V"); };
// the old house: a door (open or shut) and a window; lit: the window lit, two candles on a shelf and the woman awake by them
function oldHouse(open, lit, f = 0) {
  const g = grid(66, 46), [P, H, V] = pen(g);
  roofOn(g, 66, 0);
  for (let y = 4; y < 46; y++) { H(2, 37, y, "U"); H(62, 63, y, "U"); if (y < 9) H(38, 61, y, "U"); }
  V(2, 4, 45, "V"); V(63, 4, 45, "V");
  framed(g, 37, 62, 9, 45);
  if (!open) { for (let y = 10; y < 46; y++) H(38, 61, y, "b"); for (const x of [38, 49, 50, 61]) V(x, 10, 45, "a"); P(47, 29, "y"); P(52, 29, "y"); }
  framed(g, 6, 32, 12, 34); H(6, 32, 34, "V");
  for (let y = 13; y < 34; y++) H(7, 31, y, lit ? "0" : "E");
  if (lit) {
    H(20, 31, 22, "b"); candle(g, 22, 21, f & 1); candle(g, 28, 21, !(f & 1));
    const w = grid(22, 33); person(w, 10, 1, { woman: true, grey: true, top: "3", shawl: "S", view: f > 2 ? "side" : "front", arms: f > 2 ? "clasp" : "down" });
    if (f === 2) { w[12][9] = "a"; w[12][11] = "a"; }
    for (let r = 0; r < 24; r++) for (let c = 0; c < 20; c++) if (w[r][c] !== "." && r + 10 < 34 && c + 4 > 6) px(g, c + 4, r + 10, w[r][c]);
  } else V(19, 13, 33, "V");
  return out(g);
}
// the dark inside its door, behind whoever comes out
const hallArt = (() => { const g = grid(24, 36), [, H] = pen(g); for (let y = 0; y < 36; y++) H(0, 23, y, "o"); return out(g); })();
// the new house's room, open to the street: a bed with a white cover, a shelf with two steady candles and flowers, a window.
// laid: the bundle lies on the bed, its hem over the edge; late: a vase of flowers stands before it, so that only the
// hem shows; the door's leaf is swung in to the side
const BED_X = 44;
function roomHouse(laid, f, late) {
  const g = grid(84, 46), [, H, V] = pen(g);
  roofOn(g, 84, 0);
  for (let y = 4; y < 46; y++) { H(2, 13, y, "U"); H(68, 81, y, "U"); if (y < 8) H(14, 67, y, "U"); else H(14, 67, y, "Y"); }
  V(2, 4, 45, "V"); V(81, 4, 45, "V"); framed(g, 13, 68, 7, 45);
  framed(g, 71, 79, 18, 32); H(71, 79, 32, "V"); for (let y = 19; y < 32; y++) H(72, 78, y, "0"); V(75, 19, 31, "V");
  H(53, 67, 21, "b"); H(53, 67, 22, "V"); candle(g, 55, 20, f); candle(g, 65, 20, !f);
  bloom(g, 59, 18, 0); bloom(g, 61, 17, 1); bloom(g, 62, 19, 2);
  H(34, 58, 35, "n"); for (let y = 36; y <= 40; y++) H(34, 58, y, y === 40 ? "N" : "H"); V(33, 30, 45, "b"); V(34, 30, 45, "b"); V(59, 32, 45, "b"); V(60, 32, 45, "V"); H(58, 61, 31, "b"); H(34, 58, 41, "b");
  for (let i = 0; i < 9; i++) V(14 + i, 8 + (i >> 1), 45 - (i >> 2), i === 0 || i === 8 ? "V" : i === 4 ? "a" : "b"); H(20, 20, 28, "y");
  if (laid) { GOWN.forEach(([a, b], i) => { H(BED_X + a - 1, BED_X + b + 1, 32 + i, "o"); H(BED_X + a, BED_X + b, 31 + i, "o"); H(BED_X + a, BED_X + b, 33 + i, "o"); }); bundle(g, BED_X, 32); }
  if (late) { for (let y = 29; y < 38; y++) H(y < 31 ? 44 : 42, y < 31 ? 50 : 52, y, "e"); [[44, 29], [49, 28], [42, 33], [47, 32], [52, 33], [44, 36], [50, 36]].forEach(([x, y], n) => bloom(g, x, y, n)); for (let y = 38; y < 46; y++) H(y < 40 ? 45 : 43, y < 40 ? 50 : 52, y, y === 41 ? "n" : "Z"); }
  return out(g);
}
// the new house's street side: whoever goes in under the arch walks in behind this wall
const frontArt = (() => { const g = grid(56, 46), [, H, V] = pen(g); roofOn(g, 56, 0); for (let y = 4; y < 46; y++) H(1, 54, y, y > 40 ? "h" : "U"); V(1, 4, 45, "V"); V(54, 4, 45, "V"); for (const x of [10, 34]) { framed(g, x, x + 12, 11, 26); H(x - 1, x + 13, 27, "V"); for (let y = 12; y < 26; y++) H(x + 1, x + 11, y, "0"); V(x + 6, 12, 25, "V"); } return out(g); })();
// a house door on the street, wide enough for two people on its step
const doorway = (() => { const g = grid(34, 42), [, H] = pen(g); roofOn(g, 34, 0); for (let y = 4; y < 42; y++) { H(1, 32, y, "U"); if (y > 7) H(4, 29, y, "o"); } framed(g, 3, 30, 7, 41); return out(g); })();
// the church front, solid old stone: a shut door, a bell in its gable, the yard wall before it. The yard's gate is at its left
// end: the near post stands before whoever goes in, the far post (postArt) behind them, and they walk in on the ground
const churchArt = (() => {
  const g = grid(50, 48), [P, H, V] = pen(g);
  for (let y = 5; y < 48; y++) H(4, 49, y, "Y");
  for (let y = 0; y < 5; y++) H(20 - y, 33 + y, y, y ? "Y" : "X"); H(25, 28, 1, "x"); H(24, 29, 2, "f"); H(24, 29, 3, "f"); H(23, 30, 4, "x");
  H(4, 49, 5, "X"); H(4, 49, 10, "X"); V(49, 5, 47, "X"); V(4, 5, 47, "X");
  for (let y = 14; y < 38; y += 6) for (let x = 7 + (y % 4 ? 5 : 0); x < 48; x += 10) if (x < 16 || x > 36) H(x, x + 4, y, "X");
  for (const x of [14, 38]) V(x, 11, 37, "X");
  for (let y = 15; y < 38; y++) { const w = y < 17 ? 4 : y < 19 ? 6 : 7; H(27 - w, 26 + w, y, "a"); } V(26, 17, 37, "o"); V(27, 17, 37, "b"); for (const y of [23, 31]) H(21, 32, y, "x");
  H(3, 49, 37, "c"); H(3, 49, 38, "X"); for (let y = 39; y < 48; y++) { H(4, 49, y, y % 4 === 2 ? "E" : "X"); } for (let y = 39; y < 48; y++) for (let x = 7 + ((y >> 2) % 2) * 5; x < 50; x += 10) P(x, y, "E");
  for (let y = 20; y < 48; y++) { H(0, 4, y, "X"); P(0, y, "c"); P(4, y, "E"); } H(0, 4, 19, "c"); H(1, 3, 18, "c"); H(1, 3, 17, "X"); H(1, 3, 16, "c"); H(0, 4, 28, "E"); H(0, 4, 38, "E");
  return out(g);
})();
const postArt = (() => { const g = grid(5, 30), [P, H] = pen(g); for (let y = 4; y < 30; y++) { H(0, 4, y, "X"); P(0, y, "c"); P(4, y, "E"); } H(0, 4, 3, "c"); H(1, 3, 2, "c"); H(1, 3, 1, "X"); H(1, 3, 0, "c"); H(0, 4, 13, "E"); H(0, 4, 22, "E"); return out(g); })();
// one span of paving from card to card
const bridgeArt = (() => { const g = grid(20, 5), [, H] = pen(g); H(0, 19, 0, "D"); H(0, 19, 1, "U"); H(0, 19, 2, "l"); H(0, 19, 3, "D"); H(0, 3, 4, "D"); H(16, 19, 4, "D"); return out(g); })();
// the yard wall with a stone bench before it
const wallArt = (w) => { const g = grid(w, 20), [, H, V] = pen(g); H(0, w - 1, 0, "c"); for (let y = 1; y < 20; y++) H(0, w - 1, y, "X"); for (const y of [5, 10, 15]) H(0, w - 1, y, "E"); for (let x = 4; x < w; x += 12) { V(x, 1, 4, "E"); V(x + 6, 6, 9, "E"); } H(0, w - 1, 11, "c"); H(0, w - 1, 12, "Y"); for (let y = 13; y < 20; y++) H(2, w - 3, y, "V"); for (let x = 2; x < w - 4; x += 30) for (let y = 13; y < 20; y++) H(x, x + 3, y, "Y"); return out(g); };
const NOTE = [["..yyy", "..y.y", "..y..", "..y..", "yyy..", "yyy.."]];
const BREATH = [[".WWW..", "WnnnWW", "WnnnnW", ".WWWW."], ["..WW..", ".WnnW.", ".WnnW.", "..WW.."]];
const chairArt = (() => { const g = grid(16, 22), [, H, V] = pen(g); V(2, 0, 21, "b"); V(3, 0, 21, "a"); H(2, 12, 14, "b"); H(2, 12, 15, "V"); V(12, 16, 21, "b"); H(2, 4, 3, "b"); return out(g); })();

// ---- the sprites
const art = (frames, o) => ({ frames, pal: NI_PAL, ...o });
const over = (frames, o) => art(frames, { ring: false, ...o });
const STAGE = { table: [40, 54, 60, 68, 80], bench: [48, 62, 68, 76, 88], tarp: [75, 90, 96, 112], lamps: [75, 90, 96, 112], string: [70, 80, 90], floor: [47], wall: [36, 66, 96] };
// the cold's coats, plain dark cloth, never near a skin's colour
const COATS = { n1: "E", n2: "9", n3: "A", n4: "9", n5: "B", n6: "E", n7: "9", n8: "A", n9: "E", oldman: "9", oldmanF: "9", oldwoman: "E", newman: "E", newmanF: "E", newmanS: "E", sNewM: "E", sOldM: "9", sN2: "A", sOldW: "E", sNewW: "A", sN1: "9", sN3: "E", sN4: "9", sStr: "B" };
const ART = {
  ...Object.fromEntries([0, 1, 2].flatMap((d) => [...["", "wet", "windL", "windR"].map((k) => [`c${d}${k}`, art([...CHIN[`c${d}${k || "plain"}`], ...HAND_HATS[d]], { pal: BC_PAL })]), [`q${d}`, art(colour(Array.from({ length: 13 }, (_, f) => sit(f)), d))], [`hat${d}`, art([hatArt(d)])]])),
  ...Object.fromEntries(Object.entries(FOLK).flatMap(([n, o]) => [[n, art(walker(o))], [`${n}Cold`, art(walker({ ...o, coat: COATS[n] || "E" }))], [`${n}Wet`, art(walker({ ...o, cape: true }))]])),
  ...Object.fromEntries(["old", "new"].flatMap((w) => Object.entries({ "": {}, Cold: { cold: true }, Wet: { wet: true } }).flatMap(([v, o]) => [[`bear_${w}${v}`, art(bearerSheet(w, o))], [`side_${w}${v}`, art([0, 1, 2].map((f) => sidePair(w, f, o)))]]))),
  fanner: art(fannerArt), lay: art(LAY(false)), layCold: art(LAY(true)), sheet: over(clearSheet),
  couple: art([0, 1, 2].map((f) => couple(f))), coupleCold: art([0, 1, 2].map((f) => couple(f, { cold: true }))), coupleWet: art([0, 1, 2].map((f) => couple(f, { cape: true }))),
  drum: art([0, 1, 2, 3].map((f) => player("drum", f))), drumCold: art([0, 1, 2, 3].map((f) => player("drum", f, { coat: "E" }))), drumWet: art([0, 1, 2, 3].map((f) => player("drum", f, { cape: true }))),
  trumpet: art([0, 1, 2].map((f) => player("trumpet", f))), trumpetCold: art([0, 1, 2].map((f) => player("trumpet", f, { coat: "9" }))), trumpetWet: art([0, 1, 2].map((f) => player("trumpet", f, { cape: true }))),
  ...Object.fromEntries(Object.entries({ sOldW: { woman: true, grey: true, top: "3", low: "5", shawl: "S" }, sOldM: { grey: true, top: "D", low: "B" }, sNewW: { woman: true, top: "L", low: "3", shawl: "K" }, sNewM: { top: "w", low: "B" }, sN1: { woman: true, top: "4", low: "5" }, sN2: { top: "5", low: "E", straw: true }, sN3: { woman: true, top: "6", low: "M" }, sN4: { top: "A", low: "B" }, sStr: { top: "2", low: "B", straw: true } }).flatMap(([n, o]) => [[n, art(seated(o))], [`${n}Cold`, art(seated({ ...o, coat: COATS[n] }))]])),
  sleeper: art([0, 1].map(sleeperArt)), pair: art([0, 1, 2, 3].map((f) => doorPair(f))), pairCold: art([0, 1, 2, 3].map((f) => doorPair(f, true))), tidy: art([0, 1, 2, 3].map((f) => tidy(f))), tidyCold: art([0, 1, 2, 3].map((f) => tidy(f, true))),
  pack: art([(() => { const g = grid(9, 11), [, H] = pen(g); for (let y = 1; y < 10; y++) H(1, 7, y, "D"); H(2, 6, 0, "D"); H(1, 7, 3, "x"); H(3, 5, 6, "x"); return out(g); })()]),
  ladder: art([ladder]), plate: art([plate]), jug: art([jug("Q"), jug("e")]), pot: art([pot(0, false), pot(1, false)]), potHot: art([pot(0, true), pot(1, true)]), potBlue: art([pot(1, true, "Z", "E"), pot(0, true, "Z", "E")]), ladle: art(ladleArt),
  arch: art([0, 1, 2, 3].map((f) => archArt(f))), archSnow: art([0, 1, 2, 3].map((f) => archArt(f, true))),
  old: over([oldHouse(false, false), oldHouse(true, false), ...[0, 1, 2, 3, 4].map((f) => oldHouse(false, true, f))]), hall: over([hallArt]), doorway: over([doorway]),
  room: over([roomHouse(false, 0), roomHouse(false, 1), roomHouse(true, 0), roomHouse(true, 1), roomHouse(true, 0, true), roomHouse(true, 1, true)]), front: over([frontArt]),
  church: over([churchArt]), post: over([postArt]), bridge: over([bridgeArt]), chair: art([chairArt]),
  hats: art([(() => { const g = grid(21, 24); [8, 4, 0].forEach((dy, d) => { const rows = colour([hatRows], d)[0]; rows.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") px(g, x, y + dy, c); })); }); return out(g); })()]),
  note: art(NOTE), breath: over(BREATH),
  ...Object.fromEntries(Object.entries({ table: tableArt, bench: benchArt, string: stringArt }).flatMap(([n, f]) => STAGE[n].map((w) => [`${n}${w}`, art([f(w)])]))),
  ...Object.fromEntries(STAGE.tarp.map((w) => [`tarp${w}`, art([tarpArt(w)])])), ...Object.fromEntries(STAGE.lamps.map((w) => [`lamps${w}`, over([lampsArt(w)])])),
  floorBack47: over([floorArt(47)]), floorFront47: over([floorArt(47, true)]), ...Object.fromEntries(STAGE.wall.map((w) => [`wall${w}`, over([wallArt(w)])])),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
// the part of the day: small hours, dawn, morning, afternoon, dusk, night
const SCENE_LIST = [["old-house-night"], ["hanging"], ["to-church", "yard-waits"], ["to-new-home", "tables"], ["room"], ["tables-late", "open-door"]];
const sceneOf = (ctx) => SCENE_LIST[cell(ctx)];
// "A then B": A the first sequence of that part of the day, B every later one
const sceneAt = (ctx, n) => { const l = sceneOf(ctx); return l[Math.min(n, l.length - 1)]; };
function planOf(ctx) {
  const fam = ctx.family, t = Number.isFinite(ctx.temperature) ? ctx.temperature : null, storm = fam === "storm", c = cell(ctx);
  const rain = fam === "rain" || storm, snow = fam === "snow", cold = snow || (t != null ? t < 6 : ["freezing", "cold"].includes(ctx.band));
  return {
    rain, storm, snow, cold, fog: fam === "fog", wind: !storm && windOf(ctx) >= 2,
    hot: t != null ? t >= 26 : ctx.band === "hot",
    who: c >= 3 ? "new" : "old",
    street: c === 0 ? "bare" : c === 1 ? "hanging" : "hung",
    laid: c >= 4,
    tables: c === 5 ? "late" : "full",
  };
}
// what a walker wears: the cold's coat, the rain's coat (a neighbour with a free hand has an umbrella instead)
const wear = (P, n, umbrella) => n + (P.rain && !umbrella ? "Wet" : P.cold ? "Cold" : "");
// the width's kind: "big" has the trumpet and more neighbours, "mid" the couple, "narrow" the few; "side": no card wide enough
const kindOf = (w, card) => (!card ? "side" : w >= 420 ? "big" : w >= 300 ? "mid" : "narrow");

// ---- the stage: three places on the usual route, the old house, the church and the new house. Three cards side by side hold
// one each; two side by side the first two, with the new house on the next card; else the old and the new house share the best
// card and the church has the one after it
const TALL = 96;
const beside = (a, b) => !!a && !!b && Math.abs(a.top - b.top) <= 1 && b.left - a.right >= 0 && b.left - a.right <= 48;
function placesOf(list) {
  const L = byTop(list.filter((c) => c.width >= 200)), n = L.length;
  if (!n) return null;
  const rank = (i) => (beside(L[i], L[i + 1]) ? (beside(L[i + 1], L[i + 2]) ? 2 : 1) : 0);
  let i = 0;
  for (let k = 1; k < n - 1; k++) if (rank(k) > rank(i) && L[k].top < L[i].top + 300) i = k;
  const church = L[i + 1] || null;
  return { old: L[i], church, home: (rank(i) && L[i + 2]) || L[i] };
}
const pickStage = (run) => {
  const st = run.ni || (run.ni = {}), cards = DECOR.forPass(run.owner).filter((c) => c.room >= TALL).map((c) => Object.assign(Object.create(c), { left: c.left, right: c.left + c.width }));
  const at = (el) => cards.find((c) => c.el === el) || null;
  if (st.els && st.els.every((el) => !el || at(el))) return { old: at(st.els[0]), church: at(st.els[1]), home: at(st.els[2]) };
  const p = placesOf(cards);
  st.els = p && [p.old.el, p.church && p.church.el, p.home.el];
  return p;
};
const FLAGS = ["#d2402f", "#f0b429", "#2f8f5b", "#3f6fd1", "#c94f9c"];
// the street cut at the card's ends: the paving, and from dawn the strings of cut paper with their slits and the loops of
// flowers; in a storm the tables' tarpaulins instead
function streetDraw(box) {
  const w = box.w, H = box.h, { state, wind, storm } = box.data, back = H - 8;
  const svg = (how) => `<svg width="${w}" height="${H}" viewBox="0 0 ${w} ${H}" style="${how};overflow:hidden" shape-rendering="crispEdges">`;
  let s = svg("display:block");
  const upto = state === "bare" ? 0 : state === "half" ? w / 2 : w;
  if (upto && storm) for (let x = 0; x < w; x += 44) s += `<path d="M${x} 2L${x + 44} 2L${x + 44} 9Q${x + 22} 17 ${x} 9Z" fill="${(x / 44) % 2 ? "#4d7fa8" : "#5a8fd6"}" stroke="#33506b" stroke-width="1"/>`;
  else if (upto) {
    for (const [top, sag, off] of [[3, 5, 0]]) {
      s += `<path d="M0 ${top}Q${w / 2} ${top + 2 * (wind ? 2 : sag)} ${upto} ${top + (upto < w ? sag : 0)}" fill="none" stroke="#6b5a48" stroke-width="1"/>`;
      for (let x = 6 + off, i = off; x < upto - 12; x += 24, i++) {
        const t = x / w, y = Math.round(top + 4 * (wind ? 2 : sag) * t * (1 - t)), c = FLAGS[i % 5];
        s += wind ? `<path d="M${x} ${y}h10l9 5l-3 2l4 4l-16 -2l-4 -4z" fill="${c}"/><path d="M${x + 4} ${y + 3}h7v2h-7z" fill="#fff" opacity=".85"/>` : `<path d="M${x} ${y}h11v10l-2 -2l-2 3l-1.5 -3l-1.500 3l-2 -3l-2 2z" fill="${c}"/><path d="M${x + 2} ${y + 2}h2v5h-2zM${x + 7} ${y + 2}h2v5h-2zM${x + 4.5} ${y + 3}h2v2h-2z" fill="#fff" opacity=".85"/>`;
      }
    }
    for (let x = 0, i = 0; x + 60 <= upto; x += 120, i++) {
      for (let k = 0; k <= 8; k++) { const fx = x + k * 7, fy = 1 + Math.round(9 * (1 - ((k - 4) / 4) ** 2)); s += `<rect x="${fx}" y="${fy}" width="6" height="5" fill="#3c7f45"/>${k % 2 ? `<rect x="${fx + 1}" y="${fy + 1}" width="3" height="3" fill="${["#d63a33", "#f2c443", "#ffffff"][(i + k) % 3]}"/>` : ""}`; }
    }
  }
  box.el.innerHTML = `${s}</svg>${svg("position:absolute;left:0;top:0")}<rect x="0" y="${back}" width="${w}" height="8" fill="#c9b18a" opacity=".5"/><rect x="0" y="${back}" width="${w}" height="2" fill="#8c7a5c" opacity=".7"/></svg>`;
  if (box.hung < upto) box.el.firstElementChild.animate([{ clipPath: `inset(-20px ${w - box.hung}px -20px 0px)` }, { clipPath: "inset(-20px 0px -20px 0px)" }], { duration: 2200 });
  box.hung = upto;
}
function streetFor(run, cards, P, state) {
  const st = run.ni, els = cards.filter(Boolean).map((c) => c.el);
  if (!els.length) return null;
  if (!st.d || st.d.dead) {
    st.d = run.decorate({
      id: "ni-street", zone: "top", h: Math.min(104, Math.floor(Math.min(...cards.filter(Boolean).map((c) => c.room))) - 2), inset: 0, sink: 2,
      data: { state, wind: P.wind, storm: P.storm, els },
      pick: (cs, d) => cs.filter((c) => d.data.els.includes(c.el)),
      draw: streetDraw, grow: fadeIn, leave: fadeOut,
    });
  }
  if (st.d.data.els.length !== els.length || els.some((e) => !st.d.data.els.includes(e))) setDecor(st.d, "els", els);
  for (const [k, v] of [["state", state], ["wind", P.wind], ["storm", P.storm]]) setDecor(st.d, k, v);
  return st.d;
}

// ---- the actors: figures walk the card's top edge; z is the lane (higher: nearer)
const W_POSE = (a) => (a.kind === "folk" ? [PS.w1, PS.w2] : a.kind === "hold" ? [PS.hold1, PS.hold2] : a.kind === "chin" ? [1, 2, 3, 4, 5] : [1, 2]);
function troupe(X) {
  const { C } = X, list = new Map();
  let i = 0;
  const loop = async () => { while (await C.wait(240)) { if (C.done) return; i++; for (const [a, seq] of list) if (a.el.isConnected && !C.halted) C.pose(a, seq[i % seq.length], a.d); } };
  loop().catch(() => {});
  return { go: (a, seq) => list.set(a, seq || W_POSE(a)), stop: (a, f = 0) => { list.delete(a); if (!C.halted && !X.run.dead) C.pose(a, f, a.d); } };
}
const lane = (a, z) => { a.el.style.zIndex = String(z); };
function actor(X, sprite, name, kind, z = 0, dress) {
  const a = X.C.actor(X.S[sprite], name, { dress });
  a.kind = kind; lane(a, z);
  return a;
}
const prop = (X, sprite, x, y, name, z = -50, f = 0, d = 1) => { const a = actor(X, sprite, name || sprite, "prop", z); X.C.place(a, x, y, d); X.C.pose(a, f, d); return a; };
const put = (X, a, x, y, d = 1) => { X.C.place(a, x, y, d); return a; };
const frame = (X, a, f, d = a.d) => { if (!X.C.halted && !X.run.dead) X.C.pose(a, f, d); };
const fade = (X, a, from, to, ms, delay = 0) => { if (!X.C.halted && !X.run.dead) X.run.fx(a.el, [{ opacity: from }, { opacity: to }], { duration: ms, delay: Math.max(0, delay), fill: "both" }); };
const glide = (X, a, x, y, ms) => { const from = X.C.at(a, a.x, a.y); a.x = x; a.y = y; return X.C.move(a.el, [from, X.C.at(a, x, y)], ms, "linear"); };
const walkTo = async (X, a, x, speed = X.speed, y = a.y, seq) => { X.T.go(a, seq); a.d = x < a.x - 1 ? -1 : 1; const ok = await glide(X, a, x, y, (Math.abs(x - a.x) / speed) * 1000); if (ok) X.T.stop(a); return ok; };
// the two with the bundle are never seen through: where a walker would fade at a card's end, they go in behind that end or come
// out from behind it
const veil = (X, a, from, to, ms, delay) => {
  if (a.kind !== "bear" && a.kind !== "pair") return fade(X, a, from, to, ms, delay);
  const cut = (k, out) => ({ clipPath: k ? "inset(-20px -20px -20px -20px)" : out ? "inset(-20px 100% -20px -20px)" : "inset(-20px -20px -20px 100%)" });
  if (!X.C.halted && !X.run.dead) X.run.fx(a.el, [cut(from, false), cut(to, true)], { duration: ms, delay: Math.max(0, delay || 0), fill: "both" });
};
// the end at `side`: beyond the screen's edge where the card reaches it (nobody has to fade there), else the card's own
const endOf = (X, side) => { const off = side > 0 ? innerWidth - X.R <= 24 : X.left <= 24; return [off, off ? (side > 0 ? innerWidth + 44 : -44) : side > 0 ? X.R - 14 : X.left + 14]; };
// into view from that end, walking; `d` the way the figures face when they walk
async function enter(X, a, x, y, side, speed = X.speed, delay = 0) {
  const [off, end] = endOf(X, side), from = end + side * 2;
  put(X, a, from, y, -side);
  if (!off) a.el.style.opacity = "0";
  if (delay && !(await X.C.wait(delay))) return false;
  if (!off) fade(X, a, 0, 1, 350);
  X.T.go(a);
  const ok = await glide(X, a, x, y, (Math.abs(from - x) / speed) * 1000);
  if (ok) X.T.stop(a);
  return ok;
}
async function walkOut(X, a, side, speed = X.speed) {
  const [off, end] = endOf(X, side), ms = (Math.abs(end - a.x) / speed) * 1000;
  a.d = side; X.T.go(a);
  if (!off) fade(X, a, 1, 0, 350, Math.max(0, ms - 300));
  const ok = await glide(X, a, end, a.y, ms);
  if (ok) { X.T.stop(a); a.gone = true; a.el.style.visibility = "hidden"; }
  return ok;
}
// breath beside the mouth, ahead of the one who walks
function breathes(X, a, dx, top) {
  const key = `breath${top}`;
  if (!X.P.cold || a.el.dataset[key]) return;
  a.el.dataset[key] = "1";
  let next = performance.now() + Math.random() * 1500, was = null, n = 0;
  follow(X.run, a.el, (pos) => {
    const now = performance.now(), v = was ? (pos.x - was.x) / Math.max(0.05, (now - was.t) / 1000) : 0;
    was = { x: pos.x, t: now };
    if (now < next || !shown(a.el) || X.C.halted) return;
    next = now + 1700 + Math.random() * 700;
    rise(X.run, X.run.stage, X.S.breath, pos.x + pos.d * dx, pos.top + top, { frame: n++ % 2, up: 8, ms: 1200, clear: true, dx: pos.d * 10 + Math.max(-60, Math.min(60, v * 1.2)) });
  }, 150);
}
// a walker of the show; a neighbour with a free hand takes the shared umbrella in the rain
function folk(X, n, z = 0, o = {}) {
  const { P, run, look } = X, umbrella = !!o.umbrella && P.rain && !P.storm && !o.under;
  const a = actor(X, o.under && !P.cold ? n : wear(P, n, umbrella), o.name || n, o.kind || "folk", z, (el) => LOOKS.dress(run, el, look, { umbrella: umbrella ? o.umbrella : null, sweat: false }));
  if ((FOLK[n] || {}).view !== "back") breathes(X, a, n.endsWith("F") ? 8 : 12, 20);
  return a;
}
// the dancers' name, written out for the self-test's conformance check
const DANCER = { name: "chinelo" };
function chinelo(X, d, z = 0) {
  const { P, run, look } = X, sprite = `c${d % 3}${P.rain ? "wet" : P.wind ? `windR` : ""}`;
  const a = actor(X, sprite, DANCER.name, "chin", z, (el) => LOOKS.dress(run, el, look, { umbrella: null, sweat: false }));
  a.sprite = sprite;
  breathes(X, a, 24, 54);
  return a;
}
// in fog the hats come out first: the figure clears from the top down
function hatsFirst(X, a, delay = 0) {
  if (!X.P.fog) return;
  const st = a.el.sq.style;
  Object.assign(st, { maskImage: "linear-gradient(#000 45%, transparent 55%)", maskSize: "100% 300%", maskRepeat: "no-repeat", maskPosition: "0% 100%" });
  X.run.later(delay + 900, () => { X.run.fx(a.el.sq, [{ maskPosition: "0% 100%" }, { maskPosition: "0% 0%" }], { duration: 1800, fill: "forwards" }).finished.then(() => { st.maskImage = ""; }, () => {}); });
}
const drumNote = (X, a) => { const beat = async () => { while (await X.C.wait(900)) { if (X.C.done || a.gone) return; if (!shown(a.el)) continue; const p = actorAt(a.el); if (p) rise(X.run, X.run.stage, X.S.note, p.x + 16, p.y - 56, { up: 18, ms: 1100, clear: true }); } }; beat().catch(() => {}); };
function drummer(X, z) {
  const a = actor(X, wear(X.P, "drum"), "drum", "drum", z, (el) => LOOKS.dress(X.run, el, X.look, { umbrella: null, sweat: false }));
  breathes(X, a, 12, 20);
  return a;
}
// the two who bring her home (one drawing), or one of them alone; the mode of the canopy: lower in wind and storm
const bearing = (X, who, z = 3) => {
  const a = actor(X, wear(X.P, `bear_${who}`), "host", "bear", z);
  a.el.dataset.who = who; a.mode = X.P.storm || X.P.wind ? BF.low : BF.high;
  if (X.P.rain && !X.P.storm) X.C.wear(a, X.S.sheet, "sheet");
  return a;
};
const bearSeq = (a, mode = a.mode) => [mode + 1, mode + 2];
// pieces side by side over a stretch of w px round cx
const tiled = (X, n, cx, w, y, z) => { const one = (STAGE[n] || STAGE.floor)[0] * 2, k = Math.max(1, Math.floor((w + 8) / one)); for (let i = 0; i < k; i++) prop(X, `${n}${one / 2}`, cx + (i - (k - 1) / 2) * one, y, n, z); };
const tableName = (n, w) => `${n}${STAGE[n].reduce((a, b) => (2 * b <= w + 4 ? b : a), STAGE[n][0])}`;

// the tarpaulin or the lamps over the whole card, on their poles: one piece, or two with a pole between them
const onPoles = (X, n, z) => { const w = X.W >= 364 ? 90 : X.W >= 300 ? 75 : 0, x = X.left + X.W / 2; if (w) for (const s of [-1, 1]) prop(X, `${n}${w}`, x + s * w, X.y, n, z); else prop(X, tableName(n, X.W), x, X.y, n, z); };

// ---- a procession from one place to the next. Its path is counted in s px from the gate (or door) it leaves, xa on card A, to
// card B: over one span of paving where the two stand side by side, else out past A's end and in again at B's other end
function pathOf(X, A, xa, B) {
  const row = A && A.y === B.y && B.left >= A.R && B.left - A.R <= 48, wide = innerWidth;
  const off = A && wide - A.R <= 24, on = B.left <= 24; // beyond the screen's own edge nobody has to fade
  const cut = row ? Infinity : A ? (off ? wide + 50 : A.R - 16) - xa : 0, xb = on ? -50 : B.left + 16;
  return { row, off, on, cut, toB: (x) => (row ? x - xa : cut + x - xb), at: (s) => (s < cut || row ? [xa + s, A.y] : [xb + s - cut, B.y]) };
}
const setOut = (X, R, a, s, dy = 0) => { a.s = s; a.dy = dy; const [x, y] = R.at(s); put(X, a, x, y + dy, 1); return a; };
// one of them along the path to s1, at v px a second
async function march(X, R, a, s1, v) {
  const go = async (to, x, y) => { const ms = ((to - a.s) / v) * 1000; a.s = to; return glide(X, a, x, y + a.dy, ms); };
  if (a.s < R.cut && s1 > R.cut) {
    const ms = ((R.cut - a.s) / v) * 1000;
    if (!R.off) veil(X, a, 1, 0, 300, ms - 300);
    if (!(await go(R.cut, R.at(R.cut - 0.01)[0], a.y - a.dy))) return false;
    const [x, y] = R.at(R.cut);
    put(X, a, x, y + a.dy, 1);
    if (!R.off || !R.on) veil(X, a, R.on ? 1 : 0, 1, 300);
  }
  const [x, y] = R.at(s1 === R.cut ? s1 - 0.01 : s1);
  return go(s1, x, y);
}
// all of them: the bearers go from g0 to g1, each of the others keeps its distance m.off to them, sets out when its turn has
// come and stops at m.cap (m.hop: hops on there; m.gone: it is behind a wall there and is taken off)
const train = (X, R, list, g0, g1, v) => Promise.all(list.map(async (m) => {
  const a = m.a, to = m.ahead ? m.cap : Math.min(g1 + m.off, m.cap == null ? Infinity : m.cap);
  if (to <= a.s + 1) return true;
  const wait = ((a.s - m.off - g0) / v) * 1000;
  if (wait > 30 && !(await X.C.wait(wait))) return false;
  if (!m.out) { m.out = true; a.el.style.visibility = ""; if (!R.cut && !R.on) veil(X, a, 0, 1, 400); }
  X.T.go(a, m.seq);
  if (!(await march(X, R, a, to, v))) return false;
  if (m.hop) return true;
  if (Array.isArray(m.rest)) X.T.go(a, m.rest); else X.T.stop(a, a.kind === "bear" ? a.mode : m.rest || 0);
  if (m.gone && to === m.cap) { a.gone = true; a.el.style.visibility = "hidden"; }
  return true;
})).then((r) => r.every(Boolean));
const waiting = (a) => { a.el.style.visibility = "hidden"; return a; };
// neighbours two by two behind: the far one a little further back on the paving
const pairsOf = (X, n, first, step) => Array.from({ length: n }, (_, i) => {
  const near = ["n2", "n6", "n5"][i], far = ["n1", "n2", "n6"][i];
  return [[far, 11, -4], [near, -11, 0]].map(([m, dx, dy], k) => {
    // the far one holds the shared umbrella up beside the head, the near one wears a rain coat
    const wet = !k && X.P.rain && !X.P.storm;
    return { a: waiting(folk(X, m, k ? 2 : 1, { umbrella: k ? null : [27, -9] })), off: first - i * step + dx, dy, ...(wet ? { seq: [PS.up1, PS.upB], rest: PS.up } : {}) };
  });
}).flat();
// nobody is in the way of the gown: who stands in a doorway steps back into the dark of the house before it comes by and is there
// again behind it. s: his place on the path, half: half as wide as he is, g: where the bearers set out now, at v px a second
const stepBack = (X, a, s, half, g, v) => {
  X.run.later(Math.max(0, ((s - half - 64 - g) / v) * 1000), () => fade(X, a, 1, 0, 400));
  X.run.later(Math.max(0, ((s + half + 46 - g) / v) * 1000), () => fade(X, a, 0, 1, 400));
};
// the church at a card's end, its gate towards the street; x: the gate. side 1: the church to the right of the gate
const churchAt = (X, x, y, side) => { prop(X, "post", x - side * 20, y - 5, "post", -45); return prop(X, "church", x + side * 50, y, "church", 12, 0, side); };
const paving = (X, A, B) => { if (A && A.y === B.y && B.left - A.R >= 12 && B.left - A.R <= 40) prop(X, "bridge", (A.R + B.left) / 2, B.y + 6, "paving", -69); };

// ---- the scenes
// the small hours: the old hosts' house in the dark, the woman awake by two candles
async function oldHouseNight(X) {
  const h = prop(X, "old", X.left + Math.round(X.W * 0.5), X.y, "old-house");
  for (let i = 0; i < 24; i++) { frame(X, h, 2 + (i % 12 > 6 ? 3 + (i % 2) : i % 12 === 4 ? 2 : i % 2)); await $(X.C.wait(420)); }
  return true;
}
// where the new house and its gate stand
const homeX = (X) => ({ house: X.left + 86, arch: X.R - (X.kind === "narrow" || X.kind === "side" ? 52 : 62) });
// dawn: strings and flowers go up, four men raise the arch, the daughter makes the room ready
async function hanging(X) {
  const { C, P, y } = X, sq = X.kind === "big" || X.kind === "mid", at = homeX(X);
  const room = prop(X, "room", X.left + (sq ? 86 : 84), y, "room", -60);
  const maid = actor(X, P.cold ? "tidyCold" : "tidy", "daughter", "prop", -40);
  put(X, maid, room.x - 36, y, 1);
  const archX = Math.max(X.R - 66, room.x + 78), big = X.W >= 300;
  const arch = big ? prop(X, P.snow ? "archSnow" : "arch", archX, y, "arch", -30) : null;
  // two posts, two men at each on a wide card
  const men = big ? [-52, -23, 23, 52].map((dx, i) => { const a = folk(X, ["n3", "n7", "n3", "n7"][i], -10 - i, { name: "raiser", under: false }); put(X, a, archX + dx, y, dx < 0 ? 1 : -1); frame(X, a, PS.fwd); return a; }) : [];
  // a neighbour on a ladder, hands up at the string
  // (two face each other, one alone has its far end tied to the house); their string of paper flowers goes up from hand to hand
  const ladders = big ? [X.left + 16, room.x + 98].filter((x) => x < archX - 70) : [X.R - 24];
  const hangers = ladders.map((x, i) => { const d = big && !i ? 1 : -1; prop(X, "ladder", x, y, "ladder", -45); const a = folk(X, "n7", -44, { name: "hanger", under: true }); put(X, a, x - d * 2, y - 38, d); frame(X, a, PS.fwd, d); return a; });
  const hand = hangers[0].x + hangers[0].d * 15, long = hangers[1] ? "string70" : tableName("string", hangers[0].d > 0 ? 140 : hand - X.left - 10), string = prop(X, long, hangers[1] ? (hand + hangers[1].x - 15) / 2 : hand + hangers[0].d * +long.slice(6), y - 46, "paper-flowers", -43);
  for (let i = 0; i < 28; i++) {
    frame(X, room, i % 2);
    frame(X, maid, i < 14 ? i % 2 : 2 + (i % 2));
    if (i === 14) await $(glide(X, maid, room.x - 22, y, 300));
    if (i === 7) { hangers.forEach((a) => frame(X, a, PS.up)); glide(X, string, string.x, y - 64, 120); }
    if (i === 8) streetFor(X.run, [X.card], P, "half");
    if (i === 16) streetFor(X.run, [X.card], P, "hung");
    if (arch && (i === 6 || i === 12 || i === 18)) { const f = i / 6; frame(X, arch, f); men.forEach((a) => frame(X, a, [PS.fwd, PS.hold, PS.fwd, PS.up][f])); }
    if (i > 20) men.forEach((a, k) => frame(X, a, (i + k) % 2 ? PS.up : PS.fwd));
    await $(C.wait(460));
  }
  return true;
}
// the morning: out of the old house, up the street behind the chinelos, in at the church yard's gate
async function toChurch(X) {
  if (X.kind === "side") return sideWalk(X, "old");
  const { C, P, T } = X, A = X.at.old, B = X.at.church || A, sq = A.W >= 300, y = A.y;
  const house = prop(X, "old", A.left + 66, y, "old-house", 8), hall = A.left + 99;
  prop(X, "hall", hall, y, "hall", -58);
  const gate = B.R - 100, alone = A === B;
  churchAt(X, gate, B.y, 1);
  paving(X, A, B);
  if (X.three) { const N = X.at.home; prop(X, "arch", N.R - 152, N.y, "arch", -30, 3); prop(X, "front", N.R - 56, N.y, "house", -40); prop(X, "bench68", N.left + 88, N.y, "bench", -41); prop(X, "table60", N.left + 88, N.y, "table", -40); paving(X, B, N); }
  const s0 = Math.min(A.left + 158, A.R - 74), R = pathOf(X, alone ? A : A, s0, B);
  // the chinelos are in the street already, and the drum
  const list = [], chins = (sq && !alone ? [0, 1, 2] : [0]).map((d, _, all) => chinelo(X, d, d || all.length < 2 ? 14 : -6));
  const spots = [gate - 52, gate + 36, gate + 76].map(R.toB);
  chins.forEach((a, i) => { const s = sq && !alone ? 114 + i * 37 : 54; setOut(X, R, a, s); hatsFirst(X, a); list.push({ a, off: s + 44, cap: chins.length > 1 ? spots[i] : R.toB(gate + 54), hop: true, out: true, ahead: true }); });
  const inside = R.toB(gate + 50);
  let drum = null;
  if (sq && !alone) { drum = setOut(X, R, drummer(X, -5), 77); list.push({ a: drum, off: 77 + 44, cap: R.toB(gate + 50), seq: [1, 3, 2, 0], out: true, ahead: true, gone: true }); }
  // people at their doors along the street
  const doors = B.W >= 300 && !alone ? [[44, [0]], [126, [-13, 13]]] : alone ? [] : [[46, [-13, 13]]];
  const watch = doors.flatMap(([u, men]) => { prop(X, "doorway", B.left + u, B.y, "doorway", -55); return men.map((dx, i) => { const a = folk(X, dx > 0 ? "n9" : "n8", -48, { name: "watcher", under: true }); put(X, a, B.left + u + dx, B.y - 2, 1); return a; }); });
  await $(C.wait(700));
  chins.forEach((a) => T.go(a));
  if (drum) { T.go(drum, [0, 3]); drumNote(X, drum); }
  await $(C.wait(1300));
  // the door opens: she comes to it from inside and out with the bundle; her husband after her, and he opens the parasol over it
  const she = bearing(X, "old", 3), he = bearing(X, "old", 4), seq = [BF.she + 1, BF.she + 2];
  put(X, she, hall - 66, y, 1); frame(X, she, BF.she);
  put(X, he, hall + 20, y, 1); he.el.style.visibility = "hidden"; frame(X, he, BF.shut);
  frame(X, house, 1);
  T.go(she, seq);
  // the dancers and the drum hop on ahead, so that the way before her is free
  const v = 42, tail = [], last = alone ? 0 : sq ? 2 : 1, front = list.slice(), go = () => train(X, R, front, -44, 0, v);
  let ahead = chins.length > 1 ? null : go();
  await $(glide(X, she, hall - 11, y, 1300));
  lane(she, 9);
  await $(glide(X, she, s0, y, 1500)); T.stop(she, BF.she);
  for (const m of pairsOf(X, last, -84, 49)) { setOut(X, R, m.a, A.left - 30 - s0 + Math.min(0, m.off + 73), m.dy); lane(m.a, m.dy ? 9 : 10); if (A.left > 24) fade(X, m.a, 0, 1, 500, Math.max(0, ((m.a.s - m.off + 115) / v) * 1000)); tail.push({ ...m, cap: inside, gone: true }); }
  const coming = train(X, R, tail, -115, inside + 130, v);
  // out of the dark of the house, the shut parasol in his hand
  he.el.style.visibility = ""; fade(X, he, 0, 1, 450); await $(C.wait(600));
  T.go(he, [BF.shut + 1, BF.shut + 2]);
  await $(glide(X, he, hall + 30, y, 400));
  lane(he, 10);
  ahead = ahead || go();
  await $(glide(X, he, s0, y, 800)); T.stop(he, BF.shut);
  frame(X, he, BF.half); await $(C.wait(300));
  frame(X, he, BF.open); await $(C.wait(150));
  // from here on the two are one drawing
  frame(X, she, she.mode); he.el.style.visibility = "hidden"; she.s = 0; she.dy = 0;
  watch.forEach((a, i) => X.run.later(i * 250, () => { frame(X, a, PS.brim); X.run.later(450, () => frame(X, a, PS.hat)); }));
  // slowly after the chinelos; neighbours come up the street and fall in behind
  list.push({ a: she, off: 0, cap: inside, seq: bearSeq(she), out: true, gone: true });
  for (const a of watch) stepBack(X, a, R.toB(a.x), 12, -20, v);
  // the dancer on this side of the gate hops in ahead of her, so that the way is free
  if (chins.length > 1) X.run.later(((spots[0] - 112) / v) * 1000, () => { march(X, R, chins[0], inside, v).then((ok) => { if (ok) { chins[0].gone = true; chins[0].el.style.visibility = "hidden"; } }).catch(() => {}); });
  await $(Promise.all([ahead, coming, train(X, R, list.filter((m) => !m.ahead), -20, inside + 130, v)]).then((r) => r.every(Boolean)));
  await $(C.wait(900));
  return true;
}
// later in the morning at the gate: the chinelos rest on the wall, the daughter looks in, the outgoing man comes out alone
async function yardWaits(X) {
  const { C, P, S, y } = X, sq = X.kind !== "narrow" && X.kind !== "side";
  const gx = X.R - 100;
  churchAt(X, gx, y, 1);
  const n = sq ? 3 : X.W >= 300 ? 2 : 1, gap = 63;
  const wallW = STAGE.wall[n - 1];
  prop(X, `wall${wallW}`, X.left + 4 + wallW, y, "bench-wall", -58);
  const men = Array.from({ length: n }, (_, i) => { const a = actor(X, `q${i}`, "resting", "prop", -40 - i); put(X, a, X.left + 28 + i * gap, y, 1); breathes(X, a, 8, 30); return a; });
  men.forEach((a, i) => prop(X, `hat${i}`, a.x + 35, y, "hat", -20));
  const maid = folk(X, "olddaughter", -30, { name: "daughter" });
  put(X, maid, gx - 32, y, 1); frame(X, maid, PS.clasp);
  for (let i = 0; i < 3; i++) { men.forEach((a, k) => frame(X, a, (i + k) % 2 ? 1 : 8)); await $(C.wait(700)); }
  // he comes out of the gate and stands apart
  const man = folk(X, "oldman", 2, { name: "outgoing" });
  put(X, man, gx + 30, y, -1);
  await $(walkTo(X, man, gx - 12, 30));
  lane(man, 15);
  await $(walkTo(X, man, gx + 34, 30));
  man.d = -1; frame(X, man, PS.brim, -1); await $(C.wait(450)); // he takes his hat off
  frame(X, man, PS.hank2, -1); await $(C.wait(450));
  const friend = folk(X, "n3", 14, { name: "friend" });
  const coming = enter(X, friend, man.x + 30, y, 1, 30);
  for (let i = 0; i < 6; i++) { frame(X, man, i % 4 === 3 ? PS.hank2 : PS.hank, -1); men.forEach((a, k) => frame(X, a, (i + k) % 3 ? 8 : 1)); await $(C.wait(600)); }
  await $(coming);
  frame(X, friend, PS.shoulder, -1);
  for (let i = 0; i < 6; i++) { frame(X, man, i % 4 === 3 ? PS.hank2 : PS.hank, -1); men.forEach((a, k) => frame(X, a, (i + k) % 3 ? 8 : 1)); await $(C.wait(700)); }
  return true;
}
// after noon, the heart: out of the church yard's gate with the new host, up the street, past the girl at her door, under the
// arch. From the front: the chinelos hop well ahead, the drum and the trumpet, a clear gap, the bearers under the parasol, a
// gap, the old couple arm in arm, the neighbours two by two
async function toNewHome(X) {
  if (X.kind === "side") return sideWalk(X, "new");
  const { C, P, T } = X, B = X.at.home, A = X.at.church, sq = B.W >= 300;
  // the new house at the far end: its wall hides whoever has gone in under the arch; before it is where the chinelos hop
  const wallX = B.R - 112, archX = wallX - 40, y = B.y;
  const arch = prop(X, P.snow ? "archSnow" : "arch", archX, y, "arch", -30, 3);
  prop(X, "front", B.R - 56, y, "house", 12);
  const gate = A ? (A.W >= 300 ? A.R - 228 : A.left + 100) : 0, O = X.at.old;
  if (X.three) { prop(X, "old", O.left + 66, O.y, "old-house", -60); paving(X, O, A); }
  if (A) { churchAt(X, gate, A.y, -1); paving(X, A, B); }
  const R = pathOf(X, A, gate, B), HID = A ? -50 : 0;
  // a small girl and her mother in their doorway, on the far side of the street
  const D = sq ? [wallX - 126, B.y] : A ? [A.R - 26, A.y] : null, doorS = D && (D[1] === B.y && (sq || R.row) ? R.toB(D[0]) : D[0] - gate);
  let kid = null;
  if (D) {
    prop(X, "doorway", D[0], D[1], "doorway", -57);
    kid = actor(X, P.cold ? "pairCold" : "pair", "girl-and-mother", "prop", -40);
    put(X, kid, D[0] - 2, D[1], -1); frame(X, kid, 0, -1); breathes(X, kid, 16, 24); breathes(X, kid, -8, 10);
  }
  // the chinelos get their hats on, masks down
  const n = sq ? 3 : 1, first = sq ? 124 : 80, list = [], spots = (sq ? [B.R - 84, B.R - 51, B.R - 18] : [B.R - 50]).map(R.toB);
  const chins = Array.from({ length: n }, (_, i) => { const a = chinelo(X, i, 14 + i), s = A ? first + i * 38 : 60 + i * 38; setOut(X, R, a, s); frame(X, a, a.sp.n - 2); hatsFirst(X, a); list.push({ a, off: s - HID, cap: spots[i], hop: true, out: true, ahead: true }); return a; });
  const inside = R.toB(wallX + 50);
  const band = sq && A ? [drummer(X, -4), actor(X, wear(P, "trumpet"), "trumpet", "trumpet", -5)] : [];
  band.forEach((a, i) => { const s = 44 + i * 36; setOut(X, R, a, s); if (i) breathes(X, a, 14, 16); list.push({ a, off: s - HID, cap: inside, seq: i ? [1, 2] : [1, 3, 2, 0], out: true, gone: true, ahead: true }); });
  await $(C.wait(900));
  chins.forEach((a) => frame(X, a, a.sp.n - 1));
  await $(C.wait(700));
  chins.forEach((a) => frame(X, a, 0));
  await $(C.wait(500));
  chins.forEach((a) => T.go(a));
  if (band.length) drumNote(X, band[0]);
  await $(C.wait(500));
  // behind the church wall, out of sight, the others wait for their turn at the gate
  const bear = bearing(X, "new", 5), helper = P.rain && !P.storm ? ["n7", PS.up, PS.up, "holder"] : P.wind ? ["n7", PS.steady1, PS.steady2, "steady"] : null;
  const close = P.storm ? 6 : 0, back = (helper ? 26 : 0) + (P.hot ? 48 : 0);
  list.push({ a: bear, off: 0, cap: inside, seq: bearSeq(bear), gone: true });
  if (helper) { const a = folk(X, helper[0], 4, { name: helper[3] }); list.push({ a, off: -57, cap: inside, seq: helper.slice(1, 3), rest: helper[3] === "holder" ? PS.up : PS.steady, gone: true }); }
  if (P.hot) list.push({ a: actor(X, "fanner", "fanner", "fanner", 4), off: helper ? -96 : -64, cap: inside, seq: [0, 0, 1, 1], rest: [2, 2, 3, 3], gone: true });
  const pair = actor(X, wear(P, "couple"), "couple", "couple", 3, (el) => LOOKS.dress(X.run, el, X.look, { umbrella: null, sweat: false }));
  list.push({ a: pair, off: -80 - back + close, seq: [1, 2], cap: inside, gone: true });
  list.push(...pairsOf(X, sq ? 3 : 1, -136 - back + close * 2, 49 - close / 3).map((m) => ({ ...m, cap: inside, gone: true })));
  for (const m of list) if (!m.out) { setOut(X, R, m.a, HID, m.dy || 0); waiting(m.a); }
  const last = Math.min(...list.map((m) => m.off)), v = Math.max(36, Math.min(46, (inside - HID - last) / 23));
  const stop = D ? doorS - 74 : null; // the gown well short of the girl's hand: six drawn pixels between them
  // the dancers and the band go on ahead without a stop, in under the arch or beside it
  const ahead = train(X, R, list.filter((m) => m.ahead), HID, 0, v), behind = list.filter((m) => !m.ahead);
  if (D) {
    await $(train(X, R, behind, HID, stop, v));
    // the girl's hand goes out towards the gown and never reaches it; her mother takes her other hand, then gently takes this one
    // back and holds it; the carrier nods to them. Then the two step back into the dark of the house, and the gown passes nobody
    await $(C.wait(400));
    frame(X, kid, 1, -1); await $(C.wait(1400));
    frame(X, kid, 2, -1); await $(C.wait(700));
    frame(X, kid, 3, -1); await $(C.wait(700));
    frame(X, bear, bear.mode === BF.low ? BF.nodLow : BF.nod); await $(C.wait(900));
    fade(X, kid, 1, 0, 500); await $(C.wait(520));
    frame(X, bear, bear.mode); await $(C.wait(300));
  }
  // on, the parasol lowered to pass under the arch; the chinelos hop beside it until everybody is in
  const g = D ? stop : HID, lower = (d, m) => X.run.later(Math.max(0, ((R.toB(archX) - d - g) / v) * 1000), () => { if (!C.halted && bear.mode < m) { bear.mode = m; T.go(bear, bearSeq(bear)); } });
  lower(84, BF.mid); lower(70, BF.low);
  if (kid) X.run.later(((doorS + 78 - g) / v) * 1000, () => fade(X, kid, 0, 1, 400));
  await $(Promise.all([ahead, train(X, R, behind, g, inside - last, v)]).then((r) => r.every(Boolean)));
  await $(C.wait(1500));
  return true;
}
// no card wide enough (and the morning there): along the bottom, from the side, the carrier on the far side of her husband;
// three chinelos ahead and a small flower arch at the edge's end
async function sideWalk(X, who) {
  const { C, P, T, S, y } = X;
  const arch = prop(X, P.snow ? "archSnow" : "arch", X.R - 54, y, "arch", -30, 3);
  const chins = [0, 1, 2].map((d, i) => chinelo(X, d, -3 - i));
  const pair = actor(X, wear(P, `side_${who}`), "side-pair", "pair", 2);
  pair.el.dataset.who = who;
  breathes(X, pair, -6, 38);
  // everybody keeps one pace from end to end, under the arch and out beyond the edge
  const [offL, x0] = endOf(X, -1), [offR, x1] = endOf(X, 1), speed = Math.max(28, (x1 - x0) / 16);
  const cross = async (a, delay) => {
    put(X, a, x0, y, 1); a.el.style.visibility = "hidden";
    if (!(await C.wait(delay))) return false;
    const ms = ((x1 - x0) / speed) * 1000;
    a.el.style.visibility = ""; T.go(a);
    if (!offL) veil(X, a, 0, 1, 350);
    if (!offR) veil(X, a, 1, 0, 500, ms - 500);
    const ok = await glide(X, a, x1, y, ms);
    if (ok) { T.stop(a); a.el.style.visibility = "hidden"; }
    return ok;
  };
  const gap = (px) => (px / speed) * 1000;
  await $(Promise.all([...chins.map((a, i) => cross(a, gap(i * 42))), cross(pair, gap(160))]).then((r) => r.every(Boolean)));
  await $(C.wait(900));
  return true;
}
// the yard and street of the new house, from the left: where a stranger comes in, a table, the pots, and on a wide card the table
// where the chinelos sit. Everybody seated has a place of his own; those who carry walk before the tables
const TOP = 20; // a table's board above the ground
function laidOut(W) {
  const wide = W >= 314, n = wide ? (W >= 402 ? 4 : 3) : W >= 228 ? 3 : 2;
  const seats = [60, 87, 118, 145, 172].slice(0, n + 1), end = seats[n] + 13, serve = end + 12, pot = wide ? serve + 26 : W - 24;
  const c0 = end + 104, nc = wide ? Math.max(1, Math.min(3, Math.floor((W - c0 - 22) / 30))) : 0;
  return { wide, n, seats, end, serve, pot, chins: Array.from({ length: nc }, (_, i) => c0 + i * 30) };
}
async function tables(X) {
  const { C, P, S, T, y } = X, x = (u) => X.left + u, Y = laidOut(X.W), { wide, seats, end } = Y;
  const S_ = (n) => (P.cold ? `${n}Cold` : n);
  if (P.storm) { tiled(X, "floorBack", X.left + X.W / 2, X.W, y, -70); tiled(X, "floorFront", X.left + X.W / 2, X.W, y, 5); }
  else if (P.rain) onPoles(X, "tarp", -70);
  const seat = (n, u, f = 0) => { const a = actor(X, S_(n), "eating", "sit", -30); put(X, a, x(u), y, 1); frame(X, a, f); breathes(X, a, 8, 28); return a; };
  const table = (a, b) => { const w = b - a; prop(X, tableName("bench", w + 16), x((a + b) / 2), y, "bench", -40); prop(X, tableName("table", w), x((a + b) / 2), y, "table", -10); };
  const onTable = (sp, u, f = 0) => prop(X, sp, x(u), y - TOP, sp, -8, f);
  table(46, end);
  const eaters = ["sN1", "sN2", "sN3", "sN4"].slice(0, Y.n).map((n, i) => seat(n, seats[i + 1], i % 2 ? 0 : 2));
  const jug = onTable("jug", seats[1] + 16);
  onTable("plate", seats[1]); if (wide) for (const u of seats.slice(3)) onTable("plate", u);
  const chins = Y.chins.map((u, i) => { const a = actor(X, `q${i}`, "resting", "prop", -30 - i); put(X, a, x(u), y, 1); breathes(X, a, 8, 30); return a; });
  if (chins.length) {
    const last = Y.chins[chins.length - 1];
    table(Y.chins[0] - 16, last + 48);
    prop(X, "hats", x(last + 29), y - 14, "hat", -32); // their hats rest on the end of the bench
    onTable("plate", Y.chins[0]);
  }
  const pots = [prop(X, "potHot", x(Y.pot), y, "pot", -20)];
  if (wide) pots.push(prop(X, "potBlue", x(Y.pot + 21), y - 4, "pot", -21));
  let tick = 0;
  const live = async () => { while (await C.wait(520)) { if (C.done) return; tick++; eaters.forEach((a, i) => frame(X, a, [2, 0, 1, 3][(tick + i * 2) % 4])); chins.forEach((a, i) => frame(X, a, (tick + i) % 4 < 2 ? 1 : 8)); pots.forEach((a) => frame(X, a, tick % 2)); } };
  live().catch(() => {});
  // a server: what is carried goes along in both hands, comes up out of the pot and is set down by the same hands
  const held = (a, sp = "plate") => { const d = prop(X, sp, a.x + a.d * 14, y - 22, "carried", 4); a.dish = d; return d; };
  const carry = async (a, u, v = 46) => {
    const to = x(u), ms = (Math.abs(to - a.x) / v) * 1000, d = to < a.x ? -1 : 1;
    if (ms < 30) return true;
    if (a.dish && a.d !== d) glide(X, a.dish, a.x + d * 14, a.dish.y, 160);
    a.d = d; if (a.dish) await C.wait(170);
    T.go(a, a.dish ? [PS.hold1, PS.hold2] : [PS.w1, PS.w2]);
    const ok = await Promise.all([glide(X, a, to, a.y, ms), a.dish && glide(X, a.dish, to + d * 14, a.dish.y, ms)]).then((q) => q[0]);
    if (ok) T.stop(a, a.dish ? PS.hold : 0);
    return ok;
  };
  const setDown = async (a, u) => {
    const dish = a.dish; a.dish = null;
    frame(X, a, PS.fwd); await glide(X, dish, x(u), y - TOP, 400); lane(dish, -8);
    const ok = await C.wait(300); frame(X, a, 0);
    return ok;
  };
  const take = async (a, pot) => {
    a.d = pot.x < a.x ? -1 : 1; frame(X, a, PS.fwd); await C.wait(500);
    const d = prop(X, "plate", pot.x, pot.y - 20, "carried", -22);
    lane(d, pot === pots[0] ? -21 : -22);
    if (!(await glide(X, d, a.x + a.d * 14, y - 22, 500))) return false;
    lane(d, 4); a.dish = d; frame(X, a, PS.hold);
    return true;
  };
  const maid = folk(X, "olddaughter", 3, { name: "daughter", under: true, kind: "hold" });
  put(X, maid, x(Y.serve), y, -1); frame(X, maid, PS.hold); held(maid);
  // a neighbour carries too: to the chinelos' table, or waits behind the pot for his turn
  const other = folk(X, "n7", wide ? 3 : -22, { name: "server", under: true, kind: "hold" }), home = wide ? Y.pot + 44 : Y.pot;
  put(X, other, x(home), wide ? y : y - 4, wide ? 1 : -1); frame(X, other, wide ? PS.hold : PS.fwd); if (wide) held(other);
  const serveRight = async () => {
    for (const u of Y.chins.slice(1)) { await $(C.wait(1800)); await $(carry(other, u - 20)); await $(setDown(other, u)); await $(carry(other, home)); await $(take(other, pots[1])); }
    return true;
  };
  const right = wide ? serveRight() : Promise.resolve(true);
  right.catch(() => {});
  // the outgoing man stands in the open before the table; a stranger with a pack stops, unsure
  const man = folk(X, "oldman", 2, { name: "outgoing", under: true });
  put(X, man, x(43), y, -1); frame(X, man, 0, -1);
  const stranger = folk(X, "n3", 1, { name: "stranger", under: true });
  const pack = X.run.wear(stranger.el, S.pack, 12, 30, "pack");
  await $(enter(X, stranger, x(7), y, -1, 24));
  await $(C.wait(600));
  for (let i = 0; i < 6; i++) { frame(X, man, i % 2 ? PS.wave2 : PS.wave1, -1); await $(C.wait(340)); }
  // he is waved in, puts his pack down, goes in behind the table and is sat down by a hand on his shoulder
  frame(X, man, 0, -1); frame(X, stranger, PS.hold); pack.remove();
  const down = prop(X, "pack", stranger.x - 8, y - 16, "pack", -4);
  await $(glide(X, down, down.x, y, 400));
  lane(stranger, -31);
  await $(walkTo(X, stranger, x(seats[0]), 30));
  stranger.el.style.visibility = "hidden"; eaters.push(seat("sStr", seats[0], 0));
  man.d = 1; frame(X, man, PS.shoulder, 1);
  // the daughter brings a plate: it goes from her hands to his, and he sets it before the stranger
  await $(carry(maid, 77, 54));
  frame(X, man, PS.hold, 1); await $(C.wait(500));
  man.dish = maid.dish; maid.dish = null; frame(X, maid, 0);
  await $(carry(maid, Y.serve, 54));
  await $(setDown(man, seats[0]));
  for (const u of wide ? [seats[2]] : seats.slice(3)) { await $(take(maid, pots[0])); await $(carry(maid, u + 20)); await $(setDown(maid, u)); await $(carry(maid, Y.serve)); }
  if (!wide) { // the neighbour comes out from behind the pot with the next plate, and she takes his place there
    lane(maid, -23); await $(Promise.all([walkTo(X, maid, x(Y.pot), 40, y - 4), (async () => { await walkTo(X, other, x(Y.serve), 40, y); lane(other, 3); })()]));
    await $(take(other, pots[0])); await $(carry(other, seats[2] + 20)); await $(setDown(other, seats[2])); await $(carry(other, Y.serve));
  }
  if (P.hot) { // in the heat the jug goes round twice, a little for everybody
    const who = wide ? maid : other;
    await $(carry(who, seats[1] + 30)); frame(X, who, PS.fwd);
    await $(glide(X, jug, who.x - 14, y - 22, 300)); lane(jug, 4); who.dish = jug; frame(X, who, PS.hold);
    for (let k = 0; k < 2; k++) for (const u of k ? [seats[0] + 20, seats[2] + 20] : [seats[2] + 20, seats[1] + 20]) {
      await $(carry(who, u, 54));
      if (who.d > 0) { who.d = -1; await $(glide(X, jug, who.x - 14, y - 22, 160)); frame(X, who, PS.hold, -1); }
      await $(glide(X, jug, jug.x, y - 18, 250)); await $(C.wait(250)); await $(glide(X, jug, jug.x, y - 22, 250));
    }
    await $(carry(who, seats[1] + 36)); await $(setDown(who, seats[1] + 16)); await $(carry(who, Y.serve));
  }
  await $(right);
  await $(C.wait(P.hot ? 1500 : 3500)); // the meal goes on
  return true;
}
// dusk: the image is laid down in its room; people look in at the door two at a time
async function room(X) {
  const { C, P, y } = X, x = X.left + Math.round(X.W / 2);
  const house = prop(X, "room", x, y, "room", -60);
  const she = actor(X, P.cold ? "layCold" : "lay", "host", "prop", -30);
  put(X, she, house.x + 24, y, 1); she.el.dataset.who = "new";
  let tick = 0;
  const flames = async () => { while (await C.wait(500)) { if (C.done) return; tick++; frame(X, house, (house.laid ? 2 : 0) + (tick % 2)); } };
  flames().catch(() => {});
  await $(C.wait(1400));
  frame(X, she, 4); await $(C.wait(350));
  frame(X, she, 1); await $(C.wait(1100));
  house.laid = true; frame(X, house, 2); frame(X, she, 2); await $(C.wait(900));
  frame(X, she, 3); await $(C.wait(500));
  // they stand in the doorway beside her, never before the bed, two at a time
  const spots = [x - 24, x - 45];
  for (const pair of [["n6", "n5"], ["n1", "n2"]]) {
    const two = pair.map((n, i) => folk(X, n, 2 + i, {}));
    await $(Promise.all(two.map((a, i) => enter(X, a, spots[i], y, -1, 55, i * 450))).then((r) => r.every(Boolean)));
    await $(C.wait(1500));
    await $(Promise.all([1, 0].map(async (i, k) => (await C.wait(k * 450 + 1)) && walkOut(X, two[i], -1, 55))).then((r) => r.every(Boolean)));
  }
  await $(C.wait(700));
  return true;
}
// night: lamps over the tables, fewer people, the pot scraped, a child asleep, the two host couples talking
async function tablesLate(X) {
  const { C, P, y } = X, x = (u) => X.left + u;
  if (P.storm) { tiled(X, "floorBack", x(X.W / 2), X.W, y, -70); tiled(X, "floorFront", x(X.W / 2), X.W, y, 5); }
  else if (P.rain || P.cold) onPoles(X, "tarp", -70); // in the cold too: nobody sleeps in the open
  onPoles(X, "lamps", -65);
  // the two couples, a jug between them
  const seats = X.W >= 300 ? [26, 60, 100, 134] : [26, 53, 83, 110], mid = (seats[1] + seats[2]) / 2, w = seats[3] - seats[0] + 24;
  prop(X, tableName("bench", w + 16), x(mid), y, "bench", -40);
  const talkers = ["sOldW", "sOldM", "sNewW", "sNewM"].map((s, i) => { const a = actor(X, P.cold ? `${s}Cold` : s, "eating", "sit", -30 - i); put(X, a, x(seats[i]), y, 1); breathes(X, a, 8, 28); return a; });
  prop(X, tableName("table", w), x(mid), y, "table", -10);
  prop(X, "jug", x(mid), y - TOP, "jug", -8, 1); for (const u of [seats[0], seats[3]]) prop(X, "plate", x(u), y - TOP, "plate", -8);
  if (X.W >= 222) prop(X, "sleeper", x(X.W >= 300 ? 210 : X.W - 48), y, "sleeper", -20, P.cold || P.rain ? 1 : 0);
  let pot = null, ladle = null;
  if (X.W >= 340) {
    pot = prop(X, P.cold ? "potHot" : "pot", x(X.W - 24), y, "pot", -20);
    const s = folk(X, "n4", -24, { name: "scraper", under: true }); put(X, s, x(X.W - 50), y - 4, 1); frame(X, s, PS.fwd);
    ladle = prop(X, "ladle", x(X.W - 30), y - 26, "ladle", -15);
  }
  for (let i = 0; i < 24; i++) {
    talkers.forEach((a, k) => frame(X, a, Math.floor(i / 2) % talkers.length === k ? (i % 2 ? 1 : 0) : i % 9 === k ? 3 : 0));
    if (pot) { frame(X, pot, i % 2); frame(X, ladle, i % 2); }
    await $(C.wait(500));
  }
  return true;
}
// late: the yard empty, the tables bare, the room's door open and the new man awake beside it
async function openDoor(X) {
  const { C, P, y } = X, x = (u) => X.left + u;
  const house = prop(X, "room", X.R - Math.min(X.W - 84, 96), y, "room", -60, 4);
  const cx = Math.max(X.left + 18, house.x - 96);
  if (X.W >= 280) { const w = Math.min(100, cx - X.left - 30); if (w >= 70) { prop(X, tableName("bench", w + 16), x(10 + w / 2), y, "bench", -40); prop(X, tableName("table", w), x(10 + w / 2), y, "table", -10); } }
  prop(X, "chair", cx - 2, y, "chair", -35);
  const man = actor(X, P.cold ? "sNewMCold" : "sNewM", "watching", "sit", -30);
  put(X, man, cx, y, 1); breathes(X, man, 8, 28);
  for (let i = 0; i < 20; i++) { frame(X, house, 4 + (i % 2)); frame(X, man, i % 10 > 4 && i % 10 < 9 ? 4 : i % 10 === 3 ? 3 : 0); await $(C.wait(500)); }
  return true;
}
const SCENES = { "old-house-night": oldHouseNight, hanging, "to-church": toChurch, "yard-waits": yardWaits, "to-new-home": toNewHome, tables, room, "tables-late": tablesLate, "open-door": openDoor };

// the place each scene opens at
const PLACE = { "old-house-night": "old", "to-church": "old", "yard-waits": "church", "to-new-home": "home" };
async function ninopa(run, ctx) {
  const P = planOf(ctx);
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "niDate"), key = `n${cell(ctx)}`, n = D.st[key] || 0, scene = sceneAt(ctx, n);
  const places = pickStage(run), S = sprites(), at = {};
  if (places) for (const [k, c] of Object.entries(places)) at[k] = c && { card: c, left: c.left, W: c.width, R: c.left + c.width, y: c.top - (c.cap ? 2 : 0) };
  if (places && at.home.card === at.old.card) at.home = at.old;
  const here = at[PLACE[scene]] || at.home, card = here && here.card;
  const three = !!places && at.home !== at.old && !!at.church && at.old.y === at.church.y && at.church.y === at.home.y;
  const left = card ? here.left : Math.max(0, Math.round((innerWidth - Math.min(innerWidth, 420)) / 2)), W = card ? here.W : Math.min(innerWidth, 420);
  const y = card ? here.y : innerHeight - 2, kind = kindOf(W, card), used = !card ? [] : scene === "to-church" ? [at.old, at.church, three && at.home] : scene === "to-new-home" ? [at.church, at.home, three && at.old] : [here];
  streetFor(run, [...new Set(used.filter(Boolean).map((p) => p.card))], P, scene === "hanging" ? "bare" : P.street);
  const legs = used.filter(Boolean).map((p) => ({ c: p.card, x0: p.R, x1: p.left, y: p.y }));
  const ok = await castPass(run, { legs: card ? legs : null, speed: 40 }, async (C) => {
    const X = { run, ctx, P, S, C, card, left, W, R: left + W, y, kind, at, three, look: LOOKS.of(ctx), speed: 36 };
    X.T = troupe(X);
    run.stage.dataset.niScene = scene;
    await SCENES[scene](X);
    return true;
  });
  if (ok) diaryMark(D, key, n + 1);
}

defineSeason({
  id: "ninopa-mx",
  name: "El Niñopa",
  since: "0.3.7",
  aka: ["Niñopan"],
  cultures: ["mexico"],
  date: DATE.fixed(2, 2),
  region: ["Ciudad de México"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: ninopa,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "a chinelo", select: '[data-sf-actor="chinelo"]' },
    decor: { name: "the street", id: "ni-street", min: 1 },
  },
  internals: { ART, NI_PAL, CHIN, sceneOf, sceneAt, planOf, kindOf, wear, placesOf, laidOut, bundle, GOWN, sprites },
});

// dia-de-las-madres-mx: Día de las Madres, 10 May (four musicians in dark clothes play under a mother's window at first light, she leans out with her children; flowers, the school festival, a queue and a slice of cake, the walk home and roses on the sill)
//
// Mexico's Mother's Day, one family's day. Nothing of the day's origin is told
// or drawn, the musicians are plain (no hats, no suits, no silver), nothing is
// written anywhere. The violin, the family, the cat, the walk home and the
// sill are the show's own. In rain nobody has an umbrella: coats, and the eave.

// ---- art: figures are drawn from parts, every one 20 art px wide, feet on the bottom row
const MD_PAL = {
  ...PAL,
  s: "#bd8a62", S: "#a06d49", k: "#2b1a12", m: "#8c4a3c", h: "#2c1e19", H: "#4a342a", G: "#c4bfb8",
  j: "#33364a", t: "#262833", w: "#f3f0e9", i: "#7f98ab", I: "#5c7486", q: "#d7cfbd",
  A: "#a9c6e4", B: "#7d9fc4", D: "#3d8c86", E: "#2f6b66", F: "#e3a23e", J: "#5f7f55", K: "#5a3f5c", L: "#a4605a",
  M: "#b5536b", N: "#4d5c8c", P: "#ee6fa8", Q: "#5fbf8f", R: "#c8302f", T: "#e87a8f", U: "#f4e3bb", V: "#a24a28",
  f: "#d8a881", z: "#d5dae2", Z: "#8a92a0", y: "#f1c232", Y: "#b78a17", b: "#a8693a", l: "#d9a45c", a: "#5b3a22", e: "#4c8a47", c: "#b9593f",
};
const W = 20, PAD = 6;
// kind: H rows of the body, head top, torso rows, leg top
const KIND = {
  man: { H: 28, torso: 11, legs: 20, neck: 10 }, woman: { H: 28, torso: 11, legs: 20, neck: 10, skirt: true },
  old: { H: 27, torso: 11, legs: 19, neck: 10, skirt: true }, girl: { H: 23, torso: 10, legs: 16, neck: 9, skirt: true },
  boy: { H: 20, torso: 10, legs: 14, neck: 9 },
};
// arms: [elbowX, elbowY, handX, handY], y from the shoulder row; x in the grid
const ARMS = {
  down: [[4, 3, 4, 7], [15, 3, 15, 7]], hold: [[4, 4, 7, 4], [15, 4, 12, 4]], give: [[4, 3, 4, 7], [15, 2, 18, 2]], take: [[4, 3, 4, 7], [15, 4, 18, 6]],
  heart: [[4, 3, 4, 7], [16, 4, 10, 3]], mouth: [[4, 3, 4, 7], [16, 2, 12, -1]], kiss: [[4, 3, 4, 7], [16, 2, 12, -1]],
  kissout: [[4, 3, 4, 7], [17, 0, 20, -3]], clapA: [[4, 3, 8, 2], [15, 3, 11, 2]], clapB: [[3, 3, 5, 1], [16, 3, 14, 1]],
  upA: [[2, -3, 6, -12], [17, -3, 13, -12]], upB: [[2, -3, 3, -12], [17, -3, 16, -12]], wave: [[4, 3, 4, 7], [17, 1, 17, -5]],
  watch: [[4, 4, 9, 3], [15, 3, 15, 7]], lips: [[4, 3, 4, 7], [16, 3, 11, -1]], case: [[4, 3, 4, 7], [15, 4, 16, 7]],
  fan: [[4, 4, 6, 5], [17, 3, 17, -1]], swing: [[3, 2, 2, 5], [16, 2, 16, 5]], carry: [[4, 3, 4, 7], [17, 2, 15, 0]],
  cut1: [[4, 4, 5, 5], [17, 3, 6, -1]], cut2: [[4, 4, 5, 5], [17, 3, 8, -1]], cut3: [[4, 4, 5, 5], [17, 3, 10, -1]], cut4: [[4, 4, 5, 5], [17, 3, 12, -1]],
  lift: [[4, 4, 5, 5], [17, 3, 15, -2]], eat: [[4, 4, 5, 5], [18, 2, 15, -4]], side: [[2, 1, 0, -1], [15, 3, 14, 7]], sideheart: [[2, 1, 0, -1], [16, 4, 10, 3]],
};
// a bunch is held so low that its flowers end under the chin: the row of the hands, from the shoulder row
const BUNCH_ROW = { man: 5, woman: 5, old: 6, girl: 6, boy: 4 };
// a pose's arms for a kind of figure (a child's reach is shorter); bunch: both hands, cradle and two: the left arm round it
function armsOf(kind, name) {
  const n = BUNCH_ROW[kind], ky = kind === "boy" ? 0.6 : kind === "girl" ? 0.8 : 1, k = (y) => Math.round(y * (y < -3 ? 1 : ky));
  if (name === "bunch") return [[4, 4, 7, n], [15, 4, 12, n]];
  if (name === "cradle") return [[3, 4, 6, n], [15, 3, 15, 7]];
  if (name === "two") return [[3, 4, 6, n], [15, 3, 16, 5]];
  return ARMS[name].map(([ex, ey, x, y]) => [ex, Math.round(ey * ky), x, k(y)]);
}
const limb = (g, x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); line(g, x0 < 10 ? x0 + 1 : x0 - 1, y0, x1 < 10 ? x1 + 1 : x1 - 1, y1, ch); };
// hands that touch the face or the chest, in a lighter skin, so that they read on it: small, one hand, the eyes always free
const GESTURE = {
  mouth: ({ P, Hl, chin, x }) => { P(8 + x, chin - 1, "S"); P(7 + x, chin, "S"); Hl(9 + x, 11 + x, chin - 1, "f"); Hl(8 + x, 11 + x, chin, "f"); Hl(9 + x, 12 + x, chin + 1, "f"); Hl(8 + x, 10 + x, chin + 2, "S"); },
  kiss: ({ P, Hl, chin, x }) => { P(8 + x, chin - 1, "m"); P(11 + x, chin - 1, "m"); Hl(9 + x, 10 + x, chin, "m"); Hl(9 + x, 11 + x, chin + 1, "f"); Hl(9 + x, 12 + x, chin + 2, "f"); },
  kissout: ({ P, Hl, sh, chin, x }) => { P(8 + x, chin - 1, "m"); P(11 + x, chin - 1, "m"); Hl(18, 19, sh - 2, "f"); Hl(17, 19, sh - 3, "f"); Hl(17, 19, sh - 4, "f"); P(17, sh - 5, "f"); P(19, sh - 5, "f"); },
  lips: ({ P, Hl, V, chin, x }) => { Hl(9 + x, 11 + x, chin, "m"); for (const k of [-1, 1]) { P(10 + x + k, chin - 1, "S"); P(10 + x + k, chin + 1, "S"); } V(10 + x, chin - 1, chin + 1, "f"); for (let y = chin + 2; y <= chin + 3; y++) Hl(9 + x, 11 + x, y, "f"); },
  heart: ({ Hl, sh, dx }) => { Hl(8 + dx, 10 + dx, sh + 2, "f"); Hl(7 + dx, 10 + dx, sh + 3, "f"); Hl(8 + dx, 10 + dx, sh + 4, "S"); },
};
GESTURE.sideheart = GESTURE.heart;
// one pose. o: arms, legs (0 stand, 1-4 walk, "sit"), dir (eyes), back, down (head lowered), tool, dy (lean: upper body dx)
function fig(who, o = {}) {
  const K = KIND[who.kind], H = K.H + PAD, g = grid(W, H), [P, Hl, V] = pen(g), P0 = PAD;
  const sit = o.legs === "sit", drop = sit ? Math.max(3, K.H - K.legs - 3) : 0, dx = o.bend || o.lean || 0;
  const bend = o.bend || 0, T = P0 + K.torso + drop + (bend ? (K.H < 25 ? 2 : 3) : 0), L = P0 + K.legs + drop, sh = T + 1, ground = H - 1;
  const lx = (y) => (bend ? Math.round((bend * (L - y)) / (L - T)) : o.lean || 0); // bent at the hip over upright legs
  const coat = who.coat, C = coat || who.top, legC = who.legs || "t", skin = "s";
  // legs
  if (sit) {
    for (let y = L - 1; y <= L + 1; y++) Hl(4, 15, y, who.skirt || C);
    for (let y = L + 2; y <= ground; y++) { const ch = y >= ground - 1 ? "a" : who.skirt ? skin : legC; Hl(6, 8, y, ch); Hl(11, 13, y, ch); }
  } else if (o.legs === "swing") { // off the ground, trailing behind the swing
    for (let y = L; y < ground; y++) { const d = Math.round(((o.kick || 0) * (y - L + 1)) / (ground - L)), shoe = y === ground - 1; Hl(7 + d, 8 + d + (shoe ? 1 : 0), y, shoe ? "a" : legC); Hl(11 + d, 12 + d + (shoe ? 1 : 0), y, shoe ? "a" : legC); }
  } else {
    const step = [[0, 0], [-2, 2], [-1, 1], [2, -2], [1, -1]][typeof o.legs === "number" ? o.legs : 0];
    const skirtTo = who.skirt ? ground - (who.kind === "woman" && who.long ? 2 : 4) : L - 1;
    for (let y = L; y <= ground; y++) {
      const k = (y - L) / Math.max(1, ground - L);
      [[7, step[0]], [11, step[1]]].forEach(([x, d]) => {
        const xx = x + Math.round(d * k), shoe = y >= ground - 1;
        Hl(xx, xx + 1 + (shoe ? 1 : 0), y, shoe ? "a" : who.skirt ? skin : legC);
      });
    }
    if (who.skirt) for (let y = L - 1; y <= skirtTo; y++) { const w = Math.min(3, Math.floor((y - L + 3) / 2)); Hl(6 - w + 1, 13 + w - 1, y, coat && y < skirtTo ? coat : who.skirt); }
    if (coat && !who.skirt) for (let y = L; y <= L + 2; y++) Hl(5, 14, y, coat);
  }
  // torso
  for (let y = T; y < L; y++) Hl(5 + lx(y), 14 + lx(y), y, C);
  if (who.shirt && !coat) { for (let y = T; y <= T + (who.collar ? 1 : 4); y++) Hl(9 + dx - (y < T + 2 ? 1 : 0), 10 + dx + (y < T + 2 ? 1 : 0), y, who.shirt); }
  if (who.stripes && !coat) for (let y = T + 1; y < L + (sit ? 0 : 6); y += 2) { for (let x = 5; x <= 14; x++) if (g[y] && g[y][x] === C) P(x, y, who.stripes); }
  if (who.belt && !coat) Hl(5 + lx(L - 1), 14 + lx(L - 1), L - 1, who.belt);
  if (who.sash) { line(g, 6 + dx, T, 13, L - 1, who.sash); line(g, 7 + dx, T, 14, L - 1, who.sash); }
  if (who.wrap) { for (let y = T; y <= T + 2; y++) Hl(4 + dx, 15 + dx, y, who.wrap); for (let y = T + 3; y <= T + 5; y++) { Hl(4 + dx, 6 + dx, y, who.wrap); Hl(13 + dx, 15 + dx, y, who.wrap); } }
  // head
  const hy = bend ? T - 6 : P0 + drop + 1 + (o.down || 0) + (who.kind === "old" ? 1 : 0), hx = dx + (bend ? 1 : 0) + (o.tilt || 0), chin = hy + 7;
  for (let y = chin + 1; y < T; y++) Hl(9 + hx, 10 + hx, y, "S");
  const hair = who.hair || "h", d = o.dir || 0;
  // the top of the head: a round cap of hair (a bun sits low at the nape, never on top)
  const short = !who.bun && !who.long; // short hair follows the skull: never wider than the face, a parting over the forehead, an ear at each side
  if (who.bun) { Hl(7 + hx, 12 + hx, hy, hair); Hl(6 + hx, 13 + hx, hy + 1, hair); } else { Hl(8 + hx, 11 + hx, hy, hair); Hl(7 + hx, 12 + hx, hy + 1, hair); }
  Hl((short ? 7 : 6) + hx, (short ? 12 : 13) + hx, hy + 2, hair);
  for (let y = hy + 3; y <= chin; y++) Hl(7 + hx, 12 + hx, y, o.back ? hair : skin);
  Hl(8 + hx, 11 + hx, chin + 1, o.back ? hair : skin);
  if (short) { if (!o.back) { Hl(7 + hx, 8 + hx, hy + 3, hair); P(12 + hx, hy + 3, hair); if (d >= 0) P(7 + hx, hy + 4, hair); if (d <= 0) P(12 + hx, hy + 4, hair); } for (const x of [6, 13]) { P(x + hx, hy + 5, "S"); P(x + hx, hy + 6, "S"); } } else { P(6 + hx, hy + 3, hair); P(13 + hx, hy + 3, hair); }
  const gale = who.gale || 0, gx = (x) => (gale < 0 ? 19 - x : x); // the wind's side, in the grid
  if (who.long && !gale) for (let y = hy + 3; y <= chin + (o.back ? 1 : who.kind === "woman" ? 5 : 3); y++) {
    Hl(5 + hx, 6 + hx, y, hair); Hl(13 + hx, 14 + hx, y, hair);
    if (o.back) Hl(5 + hx, 14 + hx, y, hair);
  }
  if (who.long && gale) { // streaming: close to the head on one side, a long lock flying on the other
    for (let y = hy + 3; y <= chin; y++) P(gx(6) + hx, y, hair);
    for (let k = 0; k < 7; k++) { const y0 = hy + 3 + Math.round(who.wave ? 2.2 * Math.sin(k / 2) : k * 0.5 - 1.4 * Math.sin(k / 2)), th = 6 - Math.round(k * 0.6); for (let i = 0; i < th; i++) P(gx(13 + k) + hx, y0 + i, hair); }
  }
  if (o.back) for (let y = hy + 1; y <= chin - 1; y++) P(10 + hx, y, "H");
  if (who.bun && !o.back) { Hl(8 + hx, 9 + hx, hy + 1, who.hair ? "q" : "H"); for (let y = chin - 1; y <= chin + 1; y++) Hl(4 + hx, 6 + hx, y, hair); }
  if (!o.back) {
    const e = hy + 4, ex = d > 0 ? 1 : d < 0 ? -1 : 0;
    if (o.shut) { P(8 + hx + ex, e, "S"); P(11 + hx + ex, e, "S"); } else { P(8 + hx + ex, e, "k"); P(11 + hx + ex, e, "k"); }
    if (who.tache) Hl(8 + hx + ex, 11 + hx + ex, e + 2, "H");
    Hl(9 + hx + ex, 10 + hx + ex, chin, "m");
    if (o.open) Hl(9 + hx + ex, 10 + hx + ex, chin - 1, "m");
  }
  // arms and hands
  const A = armsOf(who.kind, o.arms || "down"), sl = SLEEVE[C] || C;
  const hands = A.map(([ex, ey, x, y], n) => {
    const sx = (n ? 14 : 5) + dx, ry = sh + ey, hyy = sh + y;
    limb(g, sx, sh, ex + dx, ry, sl); limb(g, ex + dx, ry, x + dx, hyy, sl);
    return [Math.min(W - 2, Math.max(0, x + dx)), hyy];
  });
  if (o.tool) o.tool(g, { sh, mouth: chin, hands, T, L, P, Hl, V, C, sl });
  for (const [x, y] of hands) { Hl(x, x + 1, y, skin); Hl(x, x + 1, y + 1, skin); }
  const near = GESTURE[o.arms];
  if (near) near({ P, Hl, V, chin, sh, x: hx + (d > 0 ? 1 : d < 0 ? -1 : 0), dx });
  if (who.sash && gale && !bend) { // the paper sash in the wind: its end flies out, or up over the face for a moment
    const S = who.sash, run = (x0, y0, x1, y1, n) => { for (let i = 0; i < n; i++) line(g, gx(x0), y0 + i, gx(x1), y1 + i, S); };
    if (who.wave) { run(6, T - 1, 8, chin - 1, 3); run(8, chin - 2, 13, hy + 4, 3); run(13, hy + 3, 19, hy + 2 - (hy > 8 ? 1 : 0), 3); } else { run(13, L - 3, 19, L - 6, 2); run(13, L - 1, 18, L, 1); }
  }
  if (who.snow) { Hl(4 + dx, 6 + dx, T - 1, "n"); Hl(13 + dx, 15 + dx, T - 1, "n"); P(4 + dx, T, "n"); P(15 + dx, T, "n"); }
  return out(g);
}
// where a hand of a pose is, in px of the unmirrored frame box
function handAt(kind, arms, n = 1, legs) {
  const K = KIND[kind], [, , x, y] = armsOf(kind, arms)[n], drop = legs === "sit" ? Math.max(3, K.H - K.legs - 3) : 0;
  return [(Math.min(W - 2, Math.max(0, x)) + 1) * 2 + 2, (PAD + K.torso + drop + 1 + y + 1) * 2 + 2];
}
// the instruments, drawn between the body and the hands
const guitar = (hi) => (g, { sh, hands, P, Hl }) => {
  const y = sh + 5;
  line(g, 7, y - 1, 1, y - 5, "a"); line(g, 7, y, 1, y - 4, "a");
  for (let i = -3; i <= 3; i++) { const w = [2, 3, 4, 3, 4, 3, 2][i + 3]; Hl(11 - w, 11 + w, y + i, i < 0 ? "l" : "b"); }
  Hl(10, 11, y, "k"); Hl(10, 11, y + 1, "k"); Hl(12, 13, y + 2, "a"); P(1, y - 6, "a");
  hands[0] = [2, y - 4]; hands[1] = [12, y + (hi ? -1 : 1)];
};
const violin = (hi) => (g, { sh, mouth, hands, P, Hl }) => {
  const y = mouth + 2;
  line(g, 5, y, 0, y - 1, "a");
  Hl(5, 8, y - 1, "V"); Hl(4, 8, y, "V"); Hl(5, 7, y + 1, "c"); Hl(5, 8, y + 2, "V"); P(6, y + 1, "a");
  line(g, hi ? 4 : 7, y + 1, hi ? 13 : 16, y + (hi ? 4 : 5), "U");
  hands[0] = [1, y]; hands[1] = [hi ? 13 : 16, y + (hi ? 4 : 5)];
};
const trumpet = (up) => (g, { sh, mouth, hands, P, Hl }) => {
  const y = up ? mouth : sh + 4, x0 = up ? 11 : 6;
  Hl(x0, 16, y, "y"); Hl(x0 + 2, 15, y + 1, "Y"); Hl(x0 + 2, 15, y + 2, "y");
  for (let i = -2; i <= 3; i++) Hl(17 - (i === -2 || i === 3 ? 0 : 1), 18, y + i, i === 3 || i === -2 ? "Y" : "y");
  P(x0 + 3, y - 1, "Y"); P(x0 + 5, y - 1, "Y");
  hands[0] = [x0 + 1, y + 2]; hands[1] = [x0 + 5, y + 2];
};
// in the bow: the trumpet hangs from the left hand; guitar and violin stand upright at the side, held by the neck, strings to the front
const hung = (what) => (g, { hands, P, Hl, V }) => {
  const [x0, y] = hands[0], x = x0 + 1;
  if (what === "trumpet") { V(x, y - 1, y + 5, "y"); V(x + 1, y + 1, y + 4, "Y"); Hl(x - 1, x + 1, y + 6, "y"); Hl(x - 1, x + 2, y + 7, "Y"); return; }
  const big = what === "guitar", w = big ? [1, 2, 2, 2, 1, 2, 3, 3, 3, 2] : [1, 2, 2, 1, 1, 2, 2, 1], top = y + (big ? 4 : 5), end = top + w.length - 1;
  Hl(x - 1, x + 1, y - 5, "a"); Hl(x - 1, x + 1, y - 4, "a"); V(x, y - 3, top, "a"); V(x + 1, y - 3, top, "a"); // head and neck
  w.forEach((n, i) => { Hl(x - n, x + n, top + i, big ? "l" : "c"); P(x - n, top + i, big ? "b" : "V"); P(x + n, top + i, big ? "b" : "V"); });
  if (big) { Hl(x - 1, x + 1, top + 4, "k"); Hl(x - 1, x + 1, top + 5, "k"); Hl(x - 1, x + 1, end - 1, "a"); } else { P(x - 1, top + 4, "k"); P(x + 1, top + 4, "k"); P(x, end, "k"); }
  V(x, y - 2, end - 1, "w"); // the strings
  if (!big) line(g, hands[1][0], hands[1][1], hands[1][0] + 1, hands[1][1] + 7, "U");
};
// (rain) the father's coat closed over the roses, only their heads look out at the collar; his hands hold it shut
const tucked = (g, { sh, hands, P, Hl, C, sl }) => {
  for (const [x, y, c] of [[6, -1, "R"], [11, -1, "R"], [8, -2, "T"], [9, 0, "R"]]) { Hl(x, x + 2, sh + y, c); Hl(x, x + 2, sh + y + 1, c); P(x + 1, sh + y + 1, c === "T" ? "R" : "d"); }
  P(6, sh + 1, "e"); P(13, sh + 1, "e");
  for (let y = 2; y <= 9; y++) Hl(4, 15, sh + y, C);
  Hl(5, 8, sh + 2, sl); Hl(11, 14, sh + 2, sl); line(g, 8, sh + 2, 11, sh + 9, sl);
  limb(g, 4, sh + 1, 4, sh + 5, sl); limb(g, 15, sh + 1, 15, sh + 4, sl); limb(g, 4, sh + 5, 7, sh + 6, sl); limb(g, 15, sh + 4, 12, sh + 4, sl);
  hands[0] = [8, sh + 6]; hands[1] = [11, sh + 4];
};
// the cases, each in the shape of what is in it: a guitar's upright, held at the neck; a violin's and a trumpet's hang from the hand
const guitarCase = (main, rim) => (g, { hands, P, Hl }) => {
  const x = 15, top = hands[1][1] - 9;
  [1, 1, 1, 1, 1, 1, 1, 2, 3, 3, 2, 2, 3, 3, 3, 3, 2].forEach((n, i) => { Hl(x - n, x + n, top + i, main); P(x - n, top + i, rim); P(x + n, top + i, rim); if (!i || i === 16) Hl(x - n, x + n, top + i, rim); });
  P(x - 2, top + 9, "y"); P(x - 2, top + 13, "y");
  hands[1] = [x, top + 4];
};
const smallCase = (rows) => (g, { hands, P }) => { const [x, y] = hands[1]; rows.forEach((r, i) => [...r].forEach((c, j) => { if (c !== ".") P(x - 7 + j, y + 1 + i, c); })); };
const violinCase = smallCase(["......aa..", ".aaa.aaaa.", "aVVVaVVVVa", "aVVVVVyVVa", "aVVVaVVVVa", ".aaa.aaaa."]);
const trumpetCase = smallCase([".....aa...", "ZZZZZZZZZ.", "ZIIIIIIIZ.", "ZIyIIIyIZ.", "ZIIIIIIIZ.", "ZZZZZZZZZ."]);

// (at the table) the fork in her raised hand, drawn with the arm: pointing down, or level at her mouth, with the piece or without
const forkDown = (piece) => (g, { hands, V, Hl, P }) => { const [x, y] = hands[1]; V(x, y + 2, y + 4, "z"); Hl(x - 1, x + 1, y + 4, "z"); for (const d of [-1, 1]) V(x + d, y + 5, y + 6, "z"); if (piece) { Hl(x - 1, x + 1, y + 4, "n"); Hl(x - 1, x + 1, y + 5, "T"); Hl(x - 1, x + 1, y + 6, "l"); } };
const forkMouth = (piece) => (g, { hands, Hl }) => { const [x, y] = hands[1]; Hl(x - 4, x - 1, y, "z"); if (piece) { Hl(x - 5, x - 4, y, "n"); Hl(x - 5, x - 4, y + 1, "T"); } };
// poses by name: [arms, legs, extra]
const walkSet = (name, arms, extra = {}) => [1, 2, 3, 4].map((n) => [`${name}${n}`, { arms, legs: n, dir: 1, ...extra }]);
const COMMON = [
  ["stand", {}], ["left", { dir: -1 }], ["right", { dir: 1 }], ...walkSet("walk", "down"), ...walkSet("hold", "hold"),
  ["holding", { arms: "hold" }], ["give", { arms: "give", dir: 1 }], ["take", { arms: "take", dir: 1 }], ["bow", { bend: 4, shut: true, dir: 1 }], ["heart", { arms: "heart" }], ...walkSet("bunch", "bunch"), ["bunched", { arms: "bunch" }],
  ["clapA", { arms: "clapA" }], ["clapB", { arms: "clapB" }],
];
const POSES = {
  mom: [...COMMON, ["mouth", { arms: "mouth" }], ["kiss", { arms: "kiss" }], ["kissout", { arms: "kissout", lean: -2 }], ["smell", { arms: "hold", down: 2, shut: true, dir: 1 }],
    ["upA", { arms: "upA" }], ["upB", { arms: "upB" }], ...walkSet("cradle", "cradle"), ...walkSet("two", "two"), ["cradle", { arms: "cradle" }], ["two", { arms: "two" }],
    ["fan", { arms: "fan" }], ["sitR", { legs: "sit", arms: "down", dir: 1 }], ...[1, 2, 3, 4].map((n) => [`cut${n}`, { legs: "sit", arms: `cut${n}` }]), ["lift", { legs: "sit", arms: "lift", tool: forkDown(false) }], ["piece", { legs: "sit", arms: "lift", tool: forkDown(true) }], ["eat", { legs: "sit", arms: "eat", open: true, tool: forkMouth(true) }], ["eaten", { legs: "sit", arms: "eat", shut: true, tool: forkMouth(false) }], ["chew", { legs: "sit", arms: "lift", shut: true, tool: forkDown(false) }], ["table", { legs: "sit", arms: "hold" }]],
  dau: [...COMMON, ["table", { legs: "sit", arms: "hold" }]],
  son: [...COMMON, ["up", { dir: -1, down: -1, arms: "hold" }], ["lips", { arms: "lips", dir: 1 }], ["look", { dir: 1 }], ["table", { legs: "sit", arms: "hold" }],
    ["dl", { legs: 1, arms: "clapB" }], ["dr", { legs: 3, arms: "clapB" }], ["back", { back: true, arms: "clapB" }], ["clap", { arms: "clapA" }], ["peek", { legs: 2, dir: -1, down: 2, tilt: -1, arms: "clapB" }], ["wave", { arms: "wave", dir: -1 }],
    ...[-1, 0, 1].map((n) => [`swing${n}`, { arms: "swing", legs: "swing", lean: -n, kick: -2 * n, dir: n }]), ...walkSet("run", "hold")],
  dad: [...COMMON, ["watch", { arms: "watch", down: 2, dir: -1 }], ...walkSet("tuck", "hold", { tool: tucked }), ["tucked", { tool: tucked }], ["table", { legs: "sit", arms: "hold" }]],
  gran: [...COMMON, ["sit", { legs: "sit", arms: "hold", dir: 1 }], ["table", { legs: "sit", arms: "hold" }]],
  pup: [...COMMON, ["dl", { legs: 1, arms: "clapB" }], ["dr", { legs: 3, arms: "clapB" }], ["back", { back: true, arms: "clapB" }], ["clap", { arms: "clapA" }]],
  plain: [...COMMON],
};
// sleeve: a shade apart from the body, so that an arm is seen against it
const SLEEVE = { T: "M",  D: "E", A: "B", w: "q", J: "E", K: "a", M: "V", F: "Y", N: "t", q: "a", j: "t", i: "I" };
const PEOPLE = {
  mom: { kind: "woman", top: "D", skirt: "D", belt: "E", long: true, set: "mom" },
  gown: { kind: "woman", top: "A", skirt: "A", belt: "B", shirt: "w", collar: true, long: true, set: "mom" },
  son: { kind: "boy", top: "w", legs: "t", hair: "h", set: "son" }, pj: { kind: "boy", top: "A", legs: "A", stripes: "N", set: "son" },
  sonD: { kind: "boy", top: "w", legs: "t", sash: "P", set: "son" },
  dau: { kind: "girl", top: "F", skirt: "F", long: true, set: "dau" }, dauP: { kind: "girl", top: "T", skirt: "T", long: true, set: "dau" },
  dad: { kind: "man", top: "J", legs: "t", tache: true, set: "dad" },
  gran: { kind: "old", top: "K", skirt: "K", hair: "G", bun: true, wrap: "L", set: "gran" },
  teach: { kind: "woman", top: "M", skirt: "M", bun: true, set: "plain" },
  pup1: { kind: "girl", top: "w", skirt: "N", sash: "Q", long: true, set: "pup" },
  pup2: { kind: "boy", top: "F", legs: "t", sash: "P", hair: "H", set: "pup" },
  pup3: { kind: "girl", top: "M", skirt: "M", sash: "y", set: "pup", bun: true },
  guest1: { kind: "woman", top: "N", skirt: "N", hair: "H", long: true, set: "plain" }, guest2: { kind: "man", top: "q", legs: "a", set: "plain" },
  server: { kind: "man", top: "w", legs: "t", belt: "U", set: "plain" },
};
// weather: rain a plain coat, snow the coat and snow on the shoulders, cold a wrap round the shoulders
const dressed = (p, v) => (v === "rain" ? { ...p, coat: "i", sash: p.sash } : v === "snow" ? { ...p, coat: "i", snow: true } : v === "cold" ? { ...p, wrap: p.wrap || "c" } : p);
const VARS = ["", "rain", "snow", "cold"];
const sheetOf = (name, v, more = {}) => POSES[PEOPLE[name].set].map(([, o]) => fig(dressed({ ...PEOPLE[name], ...more }, v), o));
// in the wind a sheet has every pose three times: streaming to the right, its other wave, and to the left (for a figure that is mirrored)
const galeOf = (name, v) => [...sheetOf(name, v, { gale: 1 }), ...sheetOf(name, v, { gale: 1, wave: 1 }), ...sheetOf(name, v, { gale: -1 })];
const frameNo = (name, pose) => POSES[PEOPLE[name].set].findIndex(([n]) => n === pose);

// the musicians: frames 0-3 walk, 4 instrument low, 5 raised, 6 7 playing, 8 nod, 9 bow, 10-13 walk with the case, 14 stand with it
const PLAYERS = {
  guitar1: { tool: guitar, who: { tache: true } }, guitar2: { tool: guitar, who: { hair: "H" } },
  trumpet: { tool: trumpet, who: {} }, violin: { tool: violin, who: { hair: "h", long: false } },
};
const PLAYER = { kind: "man", top: "j", shirt: "w", legs: "t" };
const CASE = { guitar1: guitarCase("a", "b"), guitar2: guitarCase("I", "Z"), trumpet: trumpetCase, violin: violinCase };
function playerSheet(name, v) {
  const p = PLAYERS[name], who = dressed({ ...PLAYER, ...p.who }, v === "cold" ? "" : v), T = p.tool;
  const held = name === "trumpet" ? T(false) : name === "violin" ? (g, a) => violin(false)(g, { ...a, mouth: a.sh + 2 }) : guitar(false);
  const raised = name === "trumpet" ? T(true) : T(false);
  return [
    ...[1, 2, 3, 4].map((n) => fig(who, { arms: "hold", legs: n, dir: 1, tool: held })),
    fig(who, { arms: "hold", tool: held }), fig(who, { arms: "hold", tool: raised }),
    fig(who, { arms: "hold", tool: raised }), fig(who, { arms: "hold", tool: T(true), down: name === "violin" ? 1 : 0, lean: 0 }),
    fig(who, { arms: "hold", tool: raised, down: 2, dir: 1 }),
    fig(who, { arms: name === "guitar1" ? "sideheart" : "side", bend: 4, shut: true, dir: 1, tool: hung(name.replace(/\d/, "")) }),
    ...[1, 2, 3, 4].map((n) => fig(who, { arms: "case", legs: n, dir: 1, tool: CASE[name] })),
    fig(who, { arms: "case", tool: CASE[name], dir: -1 }),
  ];
}

// ---- things held and set down
const grip = (g, x, y) => { hl(g, x, x + 1, y, "s"); hl(g, x, x + 1, y + 1, "s"); };
const ROSES = { 9: [[0, 2], [3, 0], [6, 2], [2, 3], [5, 3]], 7: [[0, 1], [4, 1], [2, 0]] };
const bunch = (w, h) => { // roses in paper; the fingers round the paper are part of the picture
  const g = grid(w, h), c = w >> 1, top = w > 8 ? 5 : 3;
  for (let y = top; y < h; y++) { const r = Math.max(1, Math.round(((h - y) / (h - top)) * (c - 1))); hl(g, c - r, c + r, y, y === top ? "q" : "U"); }
  ROSES[w].forEach(([x, y], i) => { const ch = i % 2 ? "T" : "R"; hl(g, x, x + 2, y, ch); hl(g, x, x + 2, y + 1, ch); px(g, x + 1, y + 1, i % 2 ? "R" : "d"); });
  px(g, 1, top, "e"); px(g, w - 2, top, "e");
  grip(g, c - 1, h - 3);
  return out(g);
};
const lapRows = () => { const g = grid(13, 6); // the roses lying on a lap, a hand on the paper
  [[0, 1, "R"], [1, 3, "T"], [3, 0, "T"], [3, 2, "R"]].forEach(([x, y, c]) => { hl(g, x, x + 2, y, c); hl(g, x, x + 2, y + 1, c); px(g, x + 1, y + 1, c === "R" ? "d" : "R"); }); px(g, 5, 4, "e");
  for (let x = 6; x < 13; x++) { const r = x < 8 ? 2 : x < 10 ? 1 : 0; for (let y = 2 - r; y <= 3 + r; y++) px(g, x, y, x === 6 ? "q" : "U"); }
  grip(g, 8, 2); return out(g); };
const frameRows = (f = 0) => { const g = grid(8, 10); for (let y = 2; y < 10; y++) hl(g, 0, 7, y, y === 2 || y === 9 ? "a" : "b"); for (let y = 4; y < 8; y++) hl(g, 2, 5, y, "w");
  [[0, 3, "y"], [7, 4, "Q"], [0, 7, "P"], [7, 8, "y"], [3, 9, "Q"]].forEach(([x, y, c]) => px(g, x, y, c)); hl(g, 5, 7, 0, "P"); hl(g, 5, 7, 1, "P"); px(g, 6, 1, "y"); px(g, 3, 5, "R"); if (f) grip(g, 2, f === 1 ? 2 : 8); return out(g); }; // f 1: fingers over its upper edge, 2: round its lower one
const badge = ["..P..", ".PyP.", "PyyyP", ".PyP.", "..P.."];
// the slice on its plate, cut 0-4 times (five pieces after four cuts), 5: a piece taken
const cake = (n) => { const g = grid(11, 7), [P, H, V] = pen(g);
  H(6, 7, 0, "R"); H(1, 9, 1, "n"); H(1, 9, 2, "l"); H(1, 9, 3, "T"); H(1, 9, 4, "l"); H(0, 10, 5, "w"); H(2, 8, 6, "Z");
  for (const x of [2, 4, 6, 8].slice(0, n)) V(x, 0, 4, ".");
  if (n > 4) V(9, 0, 4, ".");
  return out(g); };
// the fork with the hand that holds it, before the cake: pointing down, and with a piece on it
const FORK = { down: 0, piece: 1 };
const fork = (f) => { const g = grid(10, 7), [, H, V] = pen(g);
  V(5, 2, 4, "z"); H(4, 6, 4, "z"); V(4, 5, 6, "z"); V(6, 5, 6, "z"); H(5, 6, 0, "f"); H(5, 6, 1, "f"); if (f) { H(4, 6, 5, "T"); H(4, 6, 6, "l"); H(4, 6, 4, "n"); }
  return out(g); };
const note = (big) => (big ? ["...kkk.", "...kkkk", "...k..k", "...k...", "...k...", ".kkk...", "kkkk...", ".kk...."] : ["..kk.", "..k.k", "..k..", "..k..", "kkk..", "kk..."]);
const breathRows = () => [".www.", "wwwww", ".www."];
const catFrame = (f) => { const g = grid(14, 10), [P, H, V] = pen(g);
  if (f < 2) { // walking, head to the left
    H(4, 11, 4, "l"); H(3, 11, 5, "l"); H(3, 11, 6, "l"); for (const x of f ? [4, 6, 9, 11] : [3, 7, 8, 12]) V(x, 7, 9, "b");
    for (let y = 2; y <= 5; y++) H(0, 4, y, "l"); P(0, 1, "l"); P(4, 1, "l"); P(1, 3, "k"); P(3, 3, "k"); P(2, 4, "m"); line(g, 11, 4, 13, 1, "b");
  } else if (f === 2) { // smelling: head down and forward
    H(5, 11, 4, "l"); H(4, 11, 5, "l"); H(4, 11, 6, "l"); for (const x of [4, 6, 9, 11]) V(x, 7, 9, "b");
    for (let y = 4; y <= 7; y++) H(0, 4, y, "l"); P(0, 3, "l"); P(4, 3, "l"); P(1, 5, "k"); P(3, 5, "k"); P(0, 6, "m"); line(g, 11, 4, 13, 1, "b");
  } else { // sitting, facing out
    for (let y = 5; y <= 9; y++) H(3, 9, y, "l"); H(4, 8, 4, "l"); for (let y = 1; y <= 4; y++) H(3, 9, y, "l"); P(3, 0, "l"); P(9, 0, "l"); P(5, 2, "k"); P(7, 2, "k"); P(6, 3, "m"); P(4, 9, "U"); P(8, 9, "U"); line(g, 10, 9, 13, 8, "b"); P(13, 7, "b");
  }
  return out(g); };
const jar = () => { const g = grid(12, 20), [P, H, V] = pen(g);
  for (const x of [3, 5, 8]) V(x, 6, 11, "e");
  [[1, 3, "R"], [4, 0, "T"], [7, 3, "R"], [4, 5, "d"]].forEach(([x, y, c]) => { H(x + 1, x + 2, y, c); H(x, x + 3, y + 1, c); H(x, x + 3, y + 2, c); H(x + 1, x + 2, y + 3, c); P(x + 2, y + 1, c === "T" ? "R" : "T"); });
  for (let y = 11; y < 20; y++) H(2, 9, y, "v"); H(2, 9, 11, "g"); V(3, 13, 16, "w"); for (let y = 12; y < 19; y++) P(6, y, "e"); return out(g); };
// the table: its top seen from a little above (things stand on it), the cloth to the floor with one hem line
const tableRows = (w) => { const g = grid(w, 9); for (let y = 0; y < 9; y++) hl(g, y < 4 ? 0 : 1, y < 4 ? w - 1 : w - 2, y, y < 4 ? "n" : y === 4 ? "G" : y === 7 ? "c" : "q"); return out(g); };
const seatRows = () => { const g = grid(14, 18); for (let y = 0; y < 18; y++) { hl(g, 0, 1, y, "b"); hl(g, 12, 13, y, "b"); } for (const y of [0, 1, 5, 6]) hl(g, 0, 13, y, y % 5 ? "a" : "b"); return out(g); };
const chairRows = () => { const g = grid(16, 22); for (let y = 0; y < 22; y++) { if (y < 14 || y >= 16) { px(g, 1, y, "b"); px(g, 2, y, "a"); px(g, 13, y, "a"); px(g, 14, y, "b"); } } hl(g, 1, 14, 1, "b"); hl(g, 1, 14, 2, "b"); hl(g, 0, 15, 14, "b"); hl(g, 0, 15, 15, "a"); return out(g.slice(0, 22)); };

// ---- the house front: a see-through wall, the eave, the sill; window and door are drawn over it
// A: wide (96 art px) or narrow (80); c: the window's centre
const HOUSE = { wide: { w: 96, c: 50 }, narrow: { w: 80, c: 46 } };
const wallRows = (k, snow, rain) => {
  const { w, c } = HOUSE[k], g = grid(w, 64);
  for (let y = 4; y < 64; y++) hl(g, 1, w - 2, y, "x");
  for (let y = 4; y < 64; y++) { px(g, 0, y, "V"); px(g, w - 1, y, "V"); }
  hl(g, 0, w - 1, 0, snow ? "n" : "V"); hl(g, 0, w - 1, 1, snow ? "n" : "c"); hl(g, 0, w - 1, 2, "c"); for (let x = 1; x < w; x += 4) px(g, x, 2, "V"); hl(g, 0, w - 1, 3, "V");
  if (rain) for (let x = 2; x < w; x += 6) px(g, x, 4, "v");
  return g.map((r) => (Array.isArray(r) ? r.join("") : r));
};
const eaveRows = (k, snow) => { const w = HOUSE[k].w, g = grid(w, 4); hl(g, 0, w - 1, 0, snow ? "n" : "V"); hl(g, 0, w - 1, 1, snow ? "n" : "c"); hl(g, 0, w - 1, 2, "c"); for (let x = 1; x < w; x += 4) px(g, x, 2, "V"); hl(g, 0, w - 1, 3, "V"); return g.map((r) => r.join("")); };
const sillRows = (snow) => { const g = grid(54, 3); hl(g, 0, 53, 0, snow ? "n" : "U"); hl(g, 0, 53, 1, "U"); hl(g, 1, 52, 2, "a"); return out(g); };
// the window's inside, 32 x 24: dark, lit, or in daylight with or without the curtain drawn
const insideRows = (kind) => { const g = grid(32, 24), fill = kind === "lit" ? "U" : kind === "dark" ? "N" : "q";
  for (let y = 0; y < 24; y++) hl(g, 0, 31, y, fill);
  if (kind === "curtain") for (let x = 0; x < 32; x++) for (let y = 0; y < 24; y++) px(g, x, y, x % 5 === 0 ? "L" : "T");
  else { for (let y = 0; y < 24; y++) { hl(g, 0, kind === "dark" ? 1 : 2, y, "L"); hl(g, 29, 31, y, "L"); } }
  return g.map((r) => (Array.isArray(r) ? r.join("") : r)); };
const frameOfWindow = () => { const g = grid(36, 28); for (const y of [0, 1]) hl(g, 0, 35, y, "a"); for (let y = 0; y < 28; y++) { hl(g, 0, 1, y, "a"); hl(g, 34, 35, y, "a"); } return g.map((r) => (Array.isArray(r) ? r.join("") : r)); };
const shutterRows = (w, lit) => { const g = grid(w, 25); for (let y = 0; y < 25; y++) hl(g, 0, w - 1, y, y % 4 === 2 ? (lit ? "y" : "E") : "Q"); for (let y = 0; y < 25; y++) { px(g, 0, y, "E"); px(g, w - 1, y, "E"); } hl(g, 0, w - 1, 0, "E"); hl(g, 0, w - 1, 24, "E"); return out(g); };
// the door, 16 x 30: shut, a hand's width open, open
const doorRows = (k) => { const g = grid(16, 30); for (let y = 0; y < 30; y++) { hl(g, 0, 15, y, "a"); hl(g, 1, 14, y, k === "open" ? "N" : "b"); }
  if (k === "shut") { for (let y = 3; y < 27; y += 12) { hl(g, 3, 12, y, "a"); hl(g, 3, 12, y + 9, "a"); } px(g, 12, 16, "y"); px(g, 12, 17, "y"); }
  if (k === "gap") { for (let y = 0; y < 30; y++) hl(g, 8, 14, y, "N"); px(g, 6, 16, "y"); }
  if (k === "open") for (let y = 0; y < 30; y++) { hl(g, 1, 2, y, "b"); px(g, 3, y, "a"); } // the leaf, turned inwards
  return g.map((r) => (Array.isArray(r) ? r.join("") : r)); };
// the restaurant: an awning over a doorway (w art px), a short rope on two posts
const awningRows = (w) => { const g = grid(w, 8); for (let y = 0; y < 7; y++) for (let x = 0; x < w; x++) if (y < 5 || x % 6 < 4) px(g, x, y, Math.floor(x / 6) % 2 ? "U" : "c"); return out(g); };
const doorwayRows = (w, h) => { const g = grid(w, h); for (let y = 0; y < h; y++) { hl(g, 0, w - 1, y, "U"); hl(g, 0, 1, y, "a"); px(g, 0, y, "a"); px(g, 1, y, "a"); px(g, w - 2, y, "a"); px(g, w - 1, y, "a"); } hl(g, 0, w - 1, 0, "a"); return g.map((r) => (Array.isArray(r) ? r.join("") : r)); };
// the rope between its two posts: hanging (d null), or pulled down by a boy who sits on it, d art px to a side
const ropeRows = (d) => { const g = grid(36, 14), thick = (x0, y0, x1, y1) => { line(g, x0, y0, x1, y1, "R"); line(g, x0, y0 + 1, x1, y1 + 1, "d"); };
  for (const x of [1, 33]) { hl(g, x - 1, x + 1, 0, "y"); for (let y = 1; y < 14; y++) hl(g, x, x + 1, y, "Y"); hl(g, x - 1, x + 2, 13, "Y"); }
  if (d == null) for (let x = 3; x < 33; x++) { const y = 3 + Math.round(3 * Math.sin((Math.PI * (x - 3)) / 29)); px(g, x, y, "R"); px(g, x, y + 1, "d"); }
  else { thick(3, 3, 10 + d, 8); thick(10 + d, 8, 25 + d, 8); thick(25 + d, 8, 32, 3); }
  return out(g); };
const SWING = [-4, -3, -2, -1, 0, 1, 2, 3, 4]; // frames 1 to 9 of the rope
const postRows = () => { const g = grid(5, 26); hl(g, 0, 4, 0, "a"); for (let y = 1; y < 26; y++) hl(g, 1, 3, y, "b"); return out(g); };
const beamRows = () => { const g = grid(85, 3); for (let y = 0; y < 3; y++) hl(g, 0, 84, y, y === 2 ? "V" : "c"); return out(g); };
const roofPost = () => { const g = grid(2, 38); for (let y = 0; y < 38; y++) hl(g, 0, 1, y, "a"); return out(g); };

// ---- the sheets
const FIG_PAL = { ...MD_PAL, x: "#d9a57a" };
const art = (frames, o) => ({ frames, pal: FIG_PAL, ...o });
const bare = (rows) => art([rows], { ring: false });
const ART = {};
// a sheet of figures: its rows are made when they are first asked for
const lazySheet = (make) => { let f = null; return { pal: FIG_PAL, get frames() { return f || (f = make()); } }; };
for (const name of Object.keys(PEOPLE)) for (const v of VARS) ART[name + v] = lazySheet(() => sheetOf(name, v));
// the same people in a strong wind, painted only when it blows, and only for the weather of the day
const WINDY = ["mom", "gown", "dau", "dauP", "sonD", "pup1", "pup2", "pup3"], GALE = {};
for (const v of VARS) {
  GALE[v] = {};
  for (const name of WINDY) GALE[v][name + "W" + v] = lazySheet(() => galeOf(name, v));
  for (const name of ["gown", "dauP"]) for (const u of ["", "cold"]) if (!GALE[v][name + "W" + u]) GALE[v][name + "W" + u] = lazySheet(() => galeOf(name, u));
}
for (const name of Object.keys(PLAYERS)) for (const v of ["", "rain", "snow"]) ART[name + v] = art(playerSheet(name, v));
Object.assign(ART, {
  roses: art([bunch(9, 10)]), posy: art([bunch(7, 8)]), lap: art([lapRows()]), frame: art([0, 1, 2].map(frameRows)), badge: art([badge]), fork: art([0, 1].map(fork)), seat: art([seatRows()]),
  cake: art([0, 1, 2, 3, 4, 5].map(cake)), noteS: art([note(false)]), noteB: art([note(true)]), breath: art([breathRows()], { pal: { ...MD_PAL, o: "#8fa3bd" } }),
  cat: art([0, 1, 2, 3].map(catFrame)), jar: art([jar()]), table: art([tableRows(86)]), tableS: art([tableRows(70)]), chair: art([chairRows()]),
  wall: bare(wallRows("wide")), wallSnow: bare(wallRows("wide", true)), wallRain: bare(wallRows("wide", false, true)),
  wallN: bare(wallRows("narrow")), wallNSnow: bare(wallRows("narrow", true)), wallNRain: bare(wallRows("narrow", false, true)),
  eave: bare(eaveRows("wide")), eaveSnow: bare(eaveRows("wide", true)), eaveN: bare(eaveRows("narrow")), eaveNSnow: bare(eaveRows("narrow", true)),
  sill: art([sillRows(false)], { ring: false }), sillSnow: art([sillRows(true)], { ring: false }), winframe: bare(frameOfWindow()),
  inDark: bare(insideRows("dark")), inLit: bare(insideRows("lit")), inDay: bare(insideRows("day")), inCurtain: bare(insideRows("curtain")),
  shutC: art([shutterRows(16, false)], { ring: false }), shutL: art([shutterRows(16, true)], { ring: false }), shutO: art([shutterRows(9, false)], { ring: false }),
  doorShut: bare(doorRows("shut")), doorGap: bare(doorRows("gap")), doorOpen: bare(doorRows("open")),
  awning: art([awningRows(30)], { ring: false }), awningLong: art([awningRows(84)], { ring: false }), doorway: bare(doorwayRows(26, 34)), dining: bare(doorwayRows(108, 36)), diningS: bare(doorwayRows(82, 36)),
  rope: art([ropeRows(null), ...SWING.map(ropeRows)], { ring: false }), post: art([postRows()], { ring: false }), beam: art([beamRows()], { ring: false }), roofPost: art([roofPost()], { ring: false }),
});
// at night the house is in night colours (no lamp is lit); what stands on the sill is only a little darker
const nightPal = (r, g, b) => Object.fromEntries(Object.entries(FIG_PAL).map(([k, c]) => [k, /^#[0-9a-f]{6}$/i.test(c) ? "#" + [r, g, b].map((f, i) => Math.round(parseInt(c.slice(1 + 2 * i, 3 + 2 * i), 16) * f).toString(16).padStart(2, "0")).join("") : c]));
const NIGHT = nightPal(0.34, 0.38, 0.56), MOONLIT = nightPal(0.74, 0.78, 0.92);
for (const n of ["wall", "wallN", "eave", "eaveN", "sill", "winframe", "inDark", "shutC", "doorShut", "doorGap", "doorOpen"]) for (const w of ["", "Snow", "Rain"]) if (ART[n + w]) ART[n + w + "Nt"] = { ...ART[n + w], pal: NIGHT };
for (const n of ["jar", "frame", "cat"]) ART[n + "Nt"] = { ...ART[n], pal: MOONLIT };
const sprites = lazyArt(ART), gales = Object.fromEntries(VARS.map((v) => [v, lazyArt(GALE[v])]));

// ---- the story's choices (pure; the unit tests check them)
const sceneOf = (ctx) => {
  if (ctx.phase === "night") return smallHours(ctx) ? ["plot"] : ["sill"];
  return ctx.phase === "dawn" ? ["serenade"] : ctx.phase === "morning" ? ["serenade", "flowers", "school"] : ctx.phase === "afternoon" ? ["queue", "table"] : ["home"];
};
// the n-th sequence of this part of the day: the first of the list opens, the last one stays
function planOf(ctx, n = 0) {
  const list = sceneOf(ctx), t = ctx.temperature, f = ctx.family;
  const rain = f === "rain" || f === "storm", snow = f === "snow", cold = Number.isFinite(t) ? t < 8 : ctx.band === "freezing";
  return {
    scene: list[Math.min(n, list.length - 1)], rain, storm: f === "storm", snow, cold,
    hot: Number.isFinite(t) ? t >= 28 : ctx.band === "hot", wind: windOf(ctx) >= 2, fog: f === "fog",
    v: rain ? "rain" : snow ? "snow" : cold ? "cold" : "",
    daylight: ctx.phase === "morning", night: ctx.phase === "night",
  };
}
// the card widths: "wide" (240 px and more), "small" (180 to 239), else the bottom of the screen
const tierOf = (w) => (w >= 240 ? "wide" : w >= 180 ? "small" : null);
const CARD_NEED = { plot: 132, serenade: 132, flowers: 132, sill: 132, school: 74, queue: 74, table: 78, home: 66 };

// ---- the stage
function stageFor(run, scene) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= CARD_NEED[scene] && tierOf(c.width));
  const wide = cards.filter((c) => c.width >= 240), low = upperCards(wide.length ? wide : cards, 180, 0.92);
  const list = blankFirst(low, { w: 180, up: CARD_NEED[scene] });
  if (!list.length) return { card: null, tier: null, x0: 0, w: innerWidth, y: innerHeight - 4 };
  const windowScene = ["plot", "serenade", "flowers", "sill"].includes(scene);
  const st = run.mdmx || (run.mdmx = {});
  let card = windowScene ? list.find((c) => c.el === st.house) : null;
  if (!card) card = windowScene ? list[0] : list.find((c) => c.el !== st.house) || list[0];
  if (windowScene) st.house = card.el;
  return { card, tier: tierOf(card.width), x0: Math.round(card.left), w: Math.round(card.width), y: Math.round(card.top) - (card.cap ? 2 : 0) };
}
// ---- decorations: one box over the card, h px high, drawn from data.s
function decor(run, X, id, h, draw, s) {
  if (!X.at.card) return null;
  const d = run.decorate({ id, zone: "top", h, inset: 0, sink: 0, slide: false, data: { s }, pick: onCardEl(X.at.card.el), draw: (box) => { box.el.innerHTML = draw(box, box.data.s); }, grow: (b) => fadeIn(b, 600), leave: (g) => fadeOut(g, 700) });
  X.decors.push(d);
  return d;
}
const set = (X, d, o, ms = 300) => (d && !d.dead ? fadeFrame(X.run, d, { ...d.data.s, ...o }, ms, "s") : Promise.resolve(true));
const pic = (sp, x, y, o) => frameHtml(sp, (o && o.f) || 0, x, y, o);
// The house front. s: k "wide" | "narrow", left (px in the card), inside, shut "closed" | "open", door, boy (a pose at the door),
// mom (a pose), son, dau (poses), hold (children hold the shutters), jar (on the sill).
function houseDraw(X) {
  return (box, s) => {
    const P = X.P, S = P.night ? new Proxy(X.S, { get: (o, n) => o[n + "Nt"] || o[n] }) : X.S, H = HOUSE[s.k], x = s.left, top = box.h - 128, c = x + H.c * 2;
    const see = `opacity:${P.night ? 0.55 : 0.42};`, wall = S[(s.k === "wide" ? "wall" : "wallN") + (P.snow ? "Snow" : P.rain ? "Rain" : "")];
    let html = pic(wall, x, top, { style: see }) + pic(S[(s.k === "wide" ? "eave" : "eaveN") + (P.snow ? "Snow" : "")], x, top, { attrs: `data-md="eave"` });
    if (s.grand) { // the neighbouring front, against the house, for the old woman's window
      const w0 = HOUSE[s.k].w * 2, cut = { style: `${see}clip-path:inset(0 ${w0 - 100}px 0 0);` }, snow = P.snow ? "Snow" : "";
      html += pic(wall, x + w0, top, cut) + pic(S["eave" + snow], x + w0, top, { style: cut.style.replace(see, "") });
    }
    // door
    const dx = x + 4;
    html += pic(S[s.door === "open" ? "doorOpen" : s.door === "gap" ? "doorGap" : "doorShut"], dx, box.h - 60, { attrs: `data-md="door" data-door="${s.door}"` });
    if (s.boy) { const name = "pj" + (P.snow ? "snow" : P.rain ? "rain" : P.cold ? "cold" : ""), sp = S[name];
      html += `<div style="position:absolute;left:${dx + (s.door === "gap" ? 16 : 0)}px;top:${box.h - 60}px;width:${s.door === "gap" ? 14 : 32}px;height:60px;overflow:hidden">${pic(sp, s.door === "gap" ? -12 : -6, 60 - sp.h + 1, { f: frameNo("pj", s.boy), attrs: `data-md="boy" data-pose="${s.boy}"` })}</div>`; }
    // window: inside, people cut by the sill, shutters, frame
    const ix = c - 32, iy = top + 8;
    html += pic(S[s.inside === "lit" ? "inLit" : s.inside === "day" ? "inDay" : s.inside === "curtain" ? "inCurtain" : "inDark"], ix, iy, { attrs: `data-md="window" data-inside="${s.inside}" data-shut="${s.shut}"` });
    if (s.inside === "lit") html += steadyGlowHtml(60, c, iy + 22, { opacity: 0.55 });
    const person = (name, sheet, pose, cx, down, md) => { const sp = S[sheet]; return pic(sp, cx - sp.w / 2 - ix, down, { f: frameNo(name, pose), attrs: `data-md="${md}" data-pose="${pose}" data-sheet="${sheet}" data-f="${frameNo(name, pose)}"` }); };
    const low = P.rain && !P.storm ? 4 : 0;
    let in_ = "";
    if (s.dau) in_ += person("dauP", "dauP" + (P.wind ? "W" : "") + (P.cold ? "cold" : ""), s.dau, c - 22, 48 - 40 + low, "dau");
    if (s.son) in_ += person("son", "pj" + (P.cold ? "cold" : ""), s.son, c + 22, 48 - 34 + low, "son");
    if (s.mom) in_ += person("gown", (P.wind ? "gownW" : "gown") + (P.cold ? "cold" : ""), s.mom, c, -6 + low, "mom");
    html += `<div style="position:absolute;left:${ix}px;top:${iy}px;width:64px;height:48px;overflow:hidden">${in_}</div>`;
    if (s.shut === "closed") { const sp = S[s.inside === "lit" ? "shutL" : "shutC"]; html += pic(sp, ix - 1, iy - 1) + pic(sp, ix + 31, iy - 1); }
    else if (s.shut === "open") { html += pic(S.shutO, ix - 24, iy - 1) + pic(S.shutO, ix + 66, iy - 1); // (storm) each child holds a shutter back: an arm from the shoulder out to it, the hand on its edge
      if (s.hold) for (const [who, x, w, hx, col] of [["dau", ix - 8, 12, ix - 8, MD_PAL.F], ["son", ix + 60, 12, ix + 66, MD_PAL.A]]) {
        const box = (l, wd, bg, more = "") => `<div ${more}style="position:absolute;left:${l}px;top:${iy + 40}px;width:${wd}px;height:4px;background:${bg};outline:2px solid #2b1a12"></div>`;
        if (s[who]) html += box(x, w, col) + box(hx, 6, MD_PAL.s, 'data-md="holding" ');
      }
    }
    html += pic(S.winframe, ix - 4, iy - 4);
    if (s.grand) { // a second window along the street: an old woman looks out
      const g = S.gran, gx = s.grandX;
      html += pic(S[s.grand === "lit" ? "inLit" : "inDark"], gx, iy, { attrs: `data-md="window2" data-inside="${s.grand}"` });
      if (s.grand === "lit") html += `<div style="position:absolute;left:${gx}px;top:${iy}px;width:64px;height:48px;overflow:hidden">${pic(g, 10, -2, { f: frameNo("gran", "stand"), attrs: `data-md="grand"` })}</div>`;
      html += pic(S.winframe, gx - 4, iy - 4) + pic(S.sill, gx - 22, iy + 48, { style: "clip-path:inset(0 14px 0 14px);" });
    }
    html += pic(S[P.snow ? "sillSnow" : "sill"], c - 54, iy + 48, { attrs: `data-md="sill"` });
    if (s.jar) {
      const j = S.jar, f = S.frame;
      html += pic(j, c - 46, iy + 50 - j.h, { attrs: `data-md="jar"` });
      html += pic(f, c + 14, iy + 50 - f.h, { style: "transform:rotate(-14deg);transform-origin:0 100%;", attrs: `data-md="sillframe"` });
    }
    return html;
  };
}
function house(run, X, extra) {
  if (!X.at.card) return null;
  const k = X.at.tier === "wide" ? "wide" : "narrow", left = Math.max(0, Math.round(X.at.w / 2 - HOUSE[k].c * 2));
  // along the street, where the card has room: a second window for the old woman (the house moves left for it)
  const street = !!extra.wantGrand && k === "wide" && X.at.w >= 292, x = Math.min(left, X.at.w - HOUSE[k].w * 2 - (street ? 100 : 0));
  const s = { k, left: Math.max(0, x), inside: "dark", shut: "closed", door: "shut", ...extra };
  if (street) Object.assign(s, { grand: "dark", grandX: s.left + HOUSE[k].w * 2 + 22 });
  return decor(run, X, "md-wall", 134, houseDraw(X), s);
}

// ---- people
const faced = (X, el, who) => { if (X.P.fog && PLAYERS[who]) { el.fr.style.filter = "saturate(.4) brightness(1.3)"; el.fr.style.opacity = "0.8"; } };
// an actor of the cast: who (a figure's name, or a player's)
function actor(X, who, name = who, o = {}) {
  const { C, S, run, look, P } = X;
  let key = who + (PLAYERS[who] && P.v === "cold" ? "" : P.v);
  const gale = P.wind && WINDY.includes(who);
  if (gale) key = who + "W" + P.v;
  const a = C.actor(S[key], name, { speed: X.speed, cycle: 480, dress: (el) => { LOOKS.dress(run, el, look, { umbrella: null }); faced(X, el, who); } });
  a.who = who; a.gale = gale; a.dancer = ["sonD", "pup1", "pup2", "pup3"].includes(who); Object.assign(a.el.dataset, { who, sheet: key }); a.el.style.opacity = "0"; a.things = {};
  if (P.cold) run.later(0, () => follow(run, a.el, breather(run, [o.mouth || 10, KIND[PEOPLE[who] ? PEOPLE[who].kind : "man"].neck * 2 + 8], { every: 1700, fx: (r, x, y) => { if (a.el.dataset.away == null) rise(r, r.stage, S.breath, x, y + 6, { dx: a.d * 12, up: 6, ms: 900 }); } }), 150));
  return a;
}
// a pose by its name; in the wind the sheet has three of each (galeOf): gust shows the second
const poses = (who) => POSES[PEOPLE[who].set].length;
const poseNo = (a, name, d, gust) => frameNo(a.who, name) + (a.gale ? (d < 0 ? 2 : gust ? 1 : 0) * poses(a.who) : 0);
const pose = (X, a, name, d = a.d, gust = false) => { a.still = name; X.C.pose(a, poseNo(a, name, d, gust), d); };
const cyc = (X, a, set, d = a.d, ms = 460) => { a.still = null; X.C.pose(a, { from: poseNo(a, set + "1", d), n: 4, ms }, d); };
// (wind) whoever stands still, and the two at the window: the hair goes on waving
async function breeze(X) {
  for (let k = 1; !X.over && !X.run.dead; k++) {
    for (const a of X.C.actors) if (a.gale && !a.dancer && a.still && a.d > 0) X.C.pose(a, poseNo(a, a.still, 1, k % 2), 1);
    for (const d of X.decors) for (const b of d.dead ? [] : d.boxes.values()) for (const e of b.el.querySelectorAll('[data-sheet*="W"]')) setFrame(e, X.S[e.dataset.sheet], +e.dataset.f + (k % 2) * poses(e.dataset.sheet.split("W")[0]));
    if (!(await X.run.sleep(360))) return;
  }
}
const fadeTo = (X, a, from, to, ms, delay = 0) => X.run.later(Math.max(0, delay), () => X.run.fx(a.el, [{ opacity: from }, { opacity: to }], { duration: ms, fill: "forwards" }));
const show = (X, a) => { a.el.style.opacity = "1"; };
// walk to x (px of the card), stepping; set: the walk frames' name (null: a player's), end: the pose at the end
async function go(X, a, x, o = {}) {
  const to = X.at.x0 + x, d = Math.sign(to - a.x) || a.d;
  if (a.who in PLAYERS) X.C.pose(a, { from: o.from || 0, n: 4, ms: 460 }, d); else cyc(X, a, o.set || "walk", d);
  const ms = (Math.abs(to - a.x) / (o.speed || X.speed)) * 1000, x0 = a.x;
  a.x = to;
  const ok = await X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, to, a.y)], Math.max(1, ms));
  if (ok) { if (a.who in PLAYERS) X.C.pose(a, o.end != null ? o.end : 4, o.d || d); else pose(X, a, o.end || "stand", o.d || d); }
  return ok;
}
const put = (X, a, x, d = 1, up = 0) => X.C.place(a, X.at.x0 + x, X.at.y - up, d);
// come in from the card's end: everybody the same distance, fading in as each passes the end. list: [actor, spot, opts]
function comeIn(X, list, from) {
  const L = X.at.w, right = from > 0, edge = right ? L - 16 : 16;
  const dist = right ? edge - Math.min(...list.map(([, x]) => x)) : Math.max(...list.map(([, x]) => x)) - edge;
  return Promise.all(list.map(([a, x, o = {}]) => {
    const x0 = x + (right ? dist : -dist);
    put(X, a, x0, right ? -1 : 1, o.up);
    fadeTo(X, a, 0, 1, 350, (Math.max(0, right ? x0 - edge : edge - x0) / X.speed) * 1000);
    return go(X, a, x, o);
  }));
}
// off at an end, everybody the same distance, each fading at the end while it walks
function goOut(X, list, dir) {
  const L = X.at.w, edge = dir > 0 ? L - 16 : 16;
  const dist = dir > 0 ? edge - Math.min(...list.map(([a]) => a.x - X.at.x0)) : Math.max(...list.map(([a]) => a.x - X.at.x0)) - edge;
  return Promise.all(list.map(([a, o = {}]) => {
    const x = a.x - X.at.x0, to = x + dir * dist;
    fadeTo(X, a, 1, 0, 350, (Math.max(0, dir > 0 ? edge - x : x - edge) / X.speed) * 1000);
    return go(X, a, to, o);
  }));
}
// things in hands: pinned on the figure at its hand; put on and taken off without a gap
const GRIP = { roses: [10, 18], posy: [8, 14], lap: [20, 8], frame: [10, 14], badge: [7, 7], cake: [13, 12] };
function give(X, a, thing, [x, y], f = 0) {
  const sp = X.S[thing], [gx, gy] = GRIP[thing];
  if (a.things[thing]) a.things[thing].remove();
  return (a.things[thing] = wearFrame(a.el, sp, x - gx, y - gy, thing, f));
}
const take = (a, thing) => { if (a.things[thing]) { a.things[thing].remove(); delete a.things[thing]; } };
const hand = (a, arms, n = 1, legs) => handAt(PEOPLE[a.who].kind, arms, n, legs);
const chest = (a, dx = 0, legs) => { const [, y] = handAt(PEOPLE[a.who].kind, "hold", 1, legs); return [22 + dx, y]; };
// where the hands hold a bunch: before the chest, or in the left arm
const held = (a) => [22, hand(a, "bunch")[1]];
const inArm = (a) => [hand(a, "cradle", 0)[0] + 2, hand(a, "cradle", 0)[1]];
// the little frame hanging from her fingers beside the skirt
const hang = (X, a) => { const [x, y] = hand(a, "two"); return give(X, a, "frame", [x + 2, y + 9], 1); };
const pinBadge = (X, a, legs) => give(X, a, "badge", [chest(a, 0, legs)[0] + 8, chest(a, 0, legs)[1] - 6]);
// a note: with the wind everything drifts to the right; in still air the second guitar's notes go off to the left, so that none crosses a face in the window
const noteRise = (X, a, sp, dx, dy) => { const under = a.who === "guitar2" || (a.who === "guitar1" && X.at.tier === "small");
  rise(X.run, X.run.stage, sp, a.x + a.d * dx, a.y - a.h + dy, { dx: X.P.wind ? 34 : !X.at.card && a.who === "guitar2" ? 0 : under ? -28 : a.who === "guitar1" ? -12 : (Math.random() - 0.3) * 14, up: X.P.wind && under ? 18 : 38, ms: 1600, cls: "md-note" }); };

// ---- dawn (and the first of the morning): the serenade
// the first guitar, who gives the count (the self-test looks for him)
const LEAD = { name: "guitar1" };
const BAND = { wide: [LEAD.name, "guitar2", "trumpet", "violin"], small: ["guitar1", "trumpet"], street: ["guitar1", "guitar2", "trumpet", "violin"] };
// where a note leaves each one: never before a face (the guitars' at the head of the neck; in the wind, which takes it to the right, on that side)
const NOTE_AT = { guitar1: [-22, 32], guitar2: [-22, 32], trumpet: [18, 26], violin: [-18, 26] }, NOTE_WIND = { guitar1: [16, 32], guitar2: [16, 32], trumpet: [18, 26], violin: [16, 26] };
// down they go (no breath from a lowered face), and up again
const bowAll = (X, band) => band.forEach((a) => { a.el.dataset.away = ""; X.C.pose(a, 9, 1); });
const riseAll = (X, band) => band.forEach((a) => { delete a.el.dataset.away; X.C.pose(a, 4, 1); });
async function playFor(X, band, ms) {
  const { C, S } = X;
  const end = performance.now() + ms;
  for (let k = 0; performance.now() < end; k++) {
    band.forEach((a, i) => {
      C.pose(a, 6 + ((k + i) % 2), a.d);
      if ((k + i) % 2 === 0) { const [dx, dy] = (X.P.wind ? NOTE_WIND : NOTE_AT)[a.who]; noteRise(X, a, a.who === "trumpet" ? S.noteB : S.noteS, dx, dy); }
    });
    await $(C.wait(340));
  }
  return true;
}
async function serenade(X) {
  const { C, P, run, at } = X, street = !at.card, small = at.tier === "small";
  const names = BAND[street ? "street" : at.tier];
  const d = house(run, X, { inside: P.daylight ? "curtain" : "dark", shut: P.daylight ? "open" : "closed", wantGrand: !P.daylight });
  const mid = d ? d.data.s.left + HOUSE[d.data.s.k].c * 2 : Math.round(at.w * 0.33);
  // a half circle: the outer two at the front, the inner two a step back; in rain, fog and on the street in a row
  const spread = street ? [-105, -65, -25, 22] : small ? [-34, 34] : [-70, -24, 24, 70];
  const back = street || small || P.rain ? names.map(() => 0) : [0, 6, 6, 0];
  const band = names.map((n) => actor(X, n));
  band.forEach((a) => { a.d = -1; });
  await $(comeIn(X, band.map((a, i) => [a, (street ? Math.max(126, mid) : mid) + spread[i], { up: back[i], end: 4 }]), 1));
  band.forEach((a) => C.pose(a, 4, 1));
  await $(C.wait(700));
  band.forEach((a) => C.pose(a, 5, 1));
  await $(C.wait(500));
  for (let i = 0; i < 2; i++) { C.pose(band[0], 8, 1); await $(C.wait(260)); C.pose(band[0], 5, 1); await $(C.wait(260)); }
  await $(playFor(X, band, 2600));
  if (street) return serenadeStreet(X, band);
  if (!P.daylight) { await set(X, d, { inside: "lit" }, 700); await $(playFor(X, band, 2200)); }
  await set(X, d, P.daylight ? { inside: "day" } : { shut: "open", hold: P.storm }, 600);
  await set(X, d, { mom: "mouth" }, 500);
  await $(playFor(X, band, 2000));
  await set(X, d, { mom: "heart" }, 160);
  await $(playFor(X, band, 1500));
  await set(X, d, { son: "up" }, 400);
  if (!small) await set(X, d, { dau: "stand" }, 400);
  if (d && d.data.s.grand) await set(X, d, { grand: "lit" }, 500);
  await $(playFor(X, band, 2600));
  // a bow of about two seconds, while she claps
  bowAll(X, band);
  await $(C.wait(500));
  for (let i = 0; i < 4; i++) { await set(X, d, { mom: i % 2 ? "clapB" : "clapA" }, 120); await $(C.wait(200)); }
  riseAll(X, band);
  await $(C.wait(300));
  // the kiss, twice: the fingertips at the lips for a moment, then the arm stretched out to them
  for (const out of [1000, 1400]) {
    await set(X, d, { mom: "kiss" }, 120); await $(C.wait(500));
    await set(X, d, { mom: "kissout" }, 120); await $(C.wait(out));
  }
  await set(X, d, { mom: "heart" }, 160);
  band.forEach((a) => C.pose(a, 4, 1));
  await $(C.wait(500));
  await $(goOut(X, band.map((a) => [a, { end: 4 }]), 1));
  await set(X, d, { mom: null, son: null, dau: null, grand: d && d.data.s.grand ? "dark" : undefined }, 400);
  await set(X, d, { shut: "closed", inside: "dark", hold: false }, 400);
  return true;
}
// no card wide enough: the mother walks in beside them with the children
async function serenadeStreet(X, band) {
  const { C, at } = X, mom = actor(X, "gown", "mom"), dau = actor(X, "dauP", "dau"), son = actor(X, "pj", "son");
  const mx = Math.min(at.w - 98, 244);
  await $(Promise.all([comeIn(X, [[son, mx, { end: "stand" }], [mom, mx + 38, { end: "heart" }], [dau, mx + 76]], 1), playFor(X, band, 2400)]));
  pose(X, mom, "heart", -1); pose(X, son, "left", -1); pose(X, dau, "left", -1);
  await $(playFor(X, band, 5000));
  pose(X, son, "bow", -1); bowAll(X, band);
  await $(C.wait(1600));
  riseAll(X, band);
  pose(X, son, "left", -1);
  await $(C.wait(400));
  await $(goOut(X, [...band.map((a) => [a, { end: 4 }]), [son], [mom], [dau]], -1));
  return true;
}
// ---- the small hours: the son at the door, and the third time four with cases
async function plot(X) {
  const { C, run, at } = X, d = house(run, X, {});
  const doorX = d ? d.data.s.left + 20 : 60;
  // the boy and the door change in one step: nobody is seen through the leaf
  const look = async (ms) => {
    await set(X, d, { door: "gap", boy: "right" }, 30); await $(C.wait(ms));
    await set(X, d, { door: "shut", boy: null }, 30); await $(C.wait(900));
  };
  await $(C.wait(700));
  await look(2000);
  await look(1300);
  const names = at.tier === "small" ? ["guitar1", "trumpet"] : ["guitar1", "guitar2", "trumpet", "violin"];
  const band = names.map((n) => actor(X, n));
  const first = d ? doorX + 44 : Math.round(at.w * 0.25);
  const gap = Math.min(42, Math.floor((at.w - 22 - first) / Math.max(1, names.length - 1)));
  await set(X, d, { door: "gap", boy: "right" }, 30); await $(C.wait(250));
  await set(X, d, { door: "open", boy: "look" }, 30);
  if (!d) { const son = actor(X, "pj", "son"); put(X, son, first - 40, 1); fadeTo(X, son, 0, 1, 500); pose(X, son, "right", 1); X.boy = son; }
  await $(comeIn(X, band.map((a, i) => [a, first + i * gap, { from: 10, end: 14 }]), 1));
  await set(X, d, { boy: "lips" }, 30);
  if (X.boy) pose(X, X.boy, "lips", 1);
  await $(C.wait(2800));
  await set(X, d, { boy: "look" }, 30); await $(C.wait(300));
  await set(X, d, { door: "gap", boy: "right" }, 30); await $(C.wait(250));
  await set(X, d, { door: "shut", boy: null }, 30);
  await $(goOut(X, [...band.map((a) => [a, { from: 10, end: 14 }]), ...(X.boy ? [[X.boy]] : [])], 1)); // back the way they came, to wait for first light
  return true;
}
// ---- the morning's flowers at the door
async function flowers(X) {
  const { C, P, run, at } = X, d = house(run, X, { inside: "day", shut: "open" });
  const left = d ? d.data.s.left : 10, wide = at.w >= 230 || !at.card;
  const xm = left + 36, xd = xm + 38, xf = xd + 34, xs = (wide ? xf + 34 : xd + 30), xg = xs + 38;
  // in rain the father has the roses under his coat, and comes first to the door
  const dad = wide || P.rain ? actor(X, "dad") : null, dau = wide || !P.rain ? actor(X, "dau") : null, son = actor(X, "son"), gran = wide ? actor(X, "gran") : null;
  const giver = P.rain ? dad : dau, other = giver === dad ? dau : dad;
  if (giver === dau) give(X, dau, "roses", held(dau));
  give(X, son, "posy", held(son));
  const list = [[giver, xd, giver === dad ? { set: "tuck", end: "tucked", d: -1 } : { set: "bunch", end: "bunched", d: -1 }], ...(other ? [[other, xf, { d: -1 }]] : []), [son, xs, { set: "bunch", end: "bunched", d: -1 }], ...(gran ? [[gran, Math.min(at.w - 20, xg), { d: -1 }]] : [])];
  await $(comeIn(X, list, 1));
  await $(C.wait(300));
  await set(X, d, { door: "open" }, 350);
  const mom = actor(X, "mom");
  put(X, mom, left + 20, 1); fadeTo(X, mom, 0, 1, 500);
  await $(go(X, mom, xm, { d: 1, speed: 36 }));
  if (giver === dad) { pose(X, dad, "bunched", -1); give(X, dad, "roses", held(dad)); await $(C.wait(700)); } // out from under his coat
  const to = giver === dad ? "give" : "take"; // her hands come down to the girl's
  pose(X, giver, "give", -1); give(X, giver, "roses", hand(giver, "give"));
  await $(C.wait(300));
  pose(X, mom, to, 1);
  await $(C.wait(800));
  give(X, mom, "roses", hand(mom, to)); take(giver, "roses");
  await $(C.wait(400));
  pose(X, giver, "left", -1);
  pose(X, mom, "bunched", 1); give(X, mom, "roses", held(mom));
  await $(C.wait(400));
  pose(X, mom, "smell", 1); give(X, mom, "roses", [24, chest(mom)[1]]);
  await $(C.wait(2400));
  // the son turns round and gives his bunch to his grandmother
  pose(X, mom, "bunched", 1); give(X, mom, "roses", held(mom));
  if (gran) {
    pose(X, son, "give", 1); give(X, son, "posy", hand(son, "give"));
    await $(C.wait(300));
    pose(X, gran, "take", -1);
    await $(C.wait(1100));
    give(X, gran, "posy", hand(gran, "take")); take(son, "posy");
    await $(C.wait(500));
    pose(X, son, "right", 1);
    pose(X, gran, "bunched", -1); give(X, gran, "posy", held(gran));
  }
  await $(C.wait(2000));
  pose(X, mom, "cradle", 1); give(X, mom, "roses", inArm(mom));
  await $(C.wait(400));
  await $(goOut(X, [[mom, { set: "cradle", end: "cradle" }], [giver], ...(other ? [[other]] : []), [son, { set: gran ? "walk" : "bunch" }], ...(gran ? [[gran, { set: "bunch" }]] : [])], 1));
  await set(X, d, { door: "shut" }, 350);
  return true;
}
// ---- the school yard
async function school(X) {
  const { C, P, run, at, S } = X, wide = at.w >= 260 || !at.card;
  const xg = 30, xm = 68, first = wide ? Math.min(at.w - 132, 152) : Math.min(at.w - 58, 132);
  const xp = (i) => first + i * 34;
  const gate = at.w - 14, xt = Math.max(66, at.w - 116), x1 = xp(wide ? 3 : 1) + 24, x0 = Math.max(2, xg - 26);
  if (at.card) decor(run, X, "md-yard", 90, (box) => {
    let h = pic(S.post, gate, box.h - S.post.h, { attrs: `data-md="gate"` }) + pic(S.chair, xg - S.chair.w / 2, box.h - S.chair.h, { attrs: `data-md="chair"` }) + pic(S.chair, xm - S.chair.w / 2, box.h - S.chair.h, { attrs: `data-md="chair"` });
    if (P.rain) { // the yard's roof, over the chairs and the dancers
      for (const x of [x0 + 2, x1 - 6]) h += pic(S.roofPost, x, box.h - S.roofPost.h);
      h += `<div data-md="roof" style="position:absolute;left:${x0}px;top:${box.h - S.roofPost.h - 6}px;width:${x1 - x0}px;height:6px;overflow:hidden">${pic(S.beam, 0, 0)}${pic(S.beam, S.beam.w, 0)}</div>`;
    }
    return h;
  }, {});
  else for (const x of [xg, xm]) { const c = C.actor(S.chair, "chair"); put(X, c, x); c.el.style.opacity = "0"; fadeTo(X, c, 0, 1, 600); }
  // the grandmother sits there with her roses as the yard is seen; the mother comes in, and the teacher after her, so that neither walks through the other
  const gran = actor(X, "gran"), teach = actor(X, "teach"), mom = actor(X, "mom");
  put(X, gran, xg); pose(X, gran, "sit", 1); give(X, gran, "lap", [26, hand(gran, "hold", 1, "sit")[1]]);
  fadeTo(X, gran, 0, 1, 600);
  await $(C.wait(700));
  await $(comeIn(X, [[mom, xt, { d: 1 }], [teach, xt + 36, { d: -1 }]], 1));
  pose(X, teach, "give", -1); give(X, teach, "badge", hand(teach, "give"));
  await $(C.wait(900));
  pinBadge(X, mom); take(teach, "badge");
  await $(C.wait(700));
  pose(X, teach, "left", -1);
  await $(C.wait(400));
  const off = goOut(X, [[teach]], 1);
  await $(go(X, mom, xm, { d: 1 }));
  pose(X, mom, "sitR", 1); pinBadge(X, mom, "sit");
  await $(off);
  const line_ = [["sonD", "son"], ["pup1", "pup"], ...(wide ? [["pup2", "pup"], ["pup3", "pup"]] : [])].map(([w]) => actor(X, w, w === "sonD" ? "son" : "pupil"));
  // the son second in the line, so that he has a neighbour on each side to watch
  const order = wide ? [line_[1], line_[0], line_[2], line_[3]] : [line_[0], line_[1]];
  const son = line_[0], others = line_.slice(1);
  await $(comeIn(X, order.map((a, i) => [a, xp(i)]), 1));
  const spot = new Map(line_.map((a) => [a, a.x]));
  const step = (a, name, dir) => { // a step to the side goes somewhere
    const from = a.x, to = spot.get(a) + (name === "dl" ? -7 : name === "dr" ? 7 : 0);
    pose(X, a, name, dir); a.x = to;
    return from === to ? null : C.move(a.el, [C.at(a, from, a.y), C.at(a, to, a.y)], 240);
  };
  const beat = async (name, dir = 1) => {
    others.forEach((a) => step(a, name, dir));
    await $(C.wait(300));
    step(son, name, dir); // half a beat behind
    await $(C.wait(420));
  };
  // (wind) a gust: the paper sashes fly up over all four faces, and fall again
  const gust = async (name) => { if (!P.wind) return; line_.forEach((a) => pose(X, a, name, 1, true)); await $(C.wait(900)); line_.forEach((a) => pose(X, a, name, 1)); await $(C.wait(300)); };
  await beat("dl"); await beat("dr");
  pose(X, son, "peek", 1); await $(C.wait(700)); // looking at his neighbour's feet
  await beat("clap"); await gust("clap");
  await beat("dl"); await beat("dr");
  others.forEach((a) => step(a, "back", 1));
  await $(C.wait(300));
  step(son, "wave", 1);
  for (let i = 0; i < 4; i++) { await $(C.wait(450)); pose(X, son, i % 2 ? "wave" : "left", 1); }
  pose(X, son, "wave", 1);
  await $(C.wait(700));
  await beat("clap"); await gust("clap");
  line_.forEach((a) => pose(X, a, "bow", 1));
  await $(C.wait(1200));
  line_.forEach((a) => pose(X, a, "stand", 1));
  pose(X, mom, "upA", 1); pinBadge(X, mom);
  for (let i = 0; i < 5; i++) { await $(C.wait(300)); pose(X, mom, i % 2 ? "upA" : "upB", 1); }
  pose(X, mom, "right", 1);
  // he runs over with the little frame
  give(X, son, "frame", chest(son));
  await $(go(X, son, xm + 34, { speed: 110, set: "run", end: "give", d: -1 }));
  give(X, son, "frame", hand(son, "give"));
  await $(C.wait(300));
  pose(X, mom, "take", 1);
  await $(C.wait(800));
  give(X, mom, "frame", hand(mom, "take")); take(son, "frame");
  await $(C.wait(500));
  pose(X, mom, "holding", 1); give(X, mom, "frame", chest(mom));
  pose(X, son, "up", -1);
  await $(C.wait(2400));
  return together(X);
}
// the whole picture goes at once
async function together(X) {
  await Promise.all([...X.C.actors.map((a) => X.C.move(a.el, [{ opacity: +getComputedStyle(a.el).opacity }, { opacity: 0 }], 600)), ...X.decors.map((d) => (d.dead ? null : (DECOR.retire(d), null)))]);
  return true;
}
// ---- the afternoon: the queue
async function queue(X) {
  const { C, P, run, at, S } = X, wide = at.w >= 300 || !at.card;
  const doorX = (at.card ? at.w : Math.min(at.w, 380)) - 60;
  const spots = wide ? { ...(doorX >= 262 ? { gran: doorX - 238 } : {}), dau: doorX - 200, mom: doorX - 162, dad: doorX - 121, son: doorX - 74, g1: doorX - 30, g2: doorX + 4 } : { mom: doorX - 130, dad: doorX - 90, son: doorX - 48, g1: doorX - 6 };
  decor(run, X, "md-door", 90, (box) => {
    const long = P.rain, aw = long ? S.awningLong : S.awning, x = long ? Math.max(0, doorX + 52 - 2 * aw.w) : doorX - 4; // in rain the awning reaches over the whole queue
    return pic(S.doorway, doorX, box.h - S.doorway.h, { attrs: `data-md="doorway"`, style: "opacity:.75;" })
      + `<div data-md="awning" style="position:absolute;left:${x}px;top:${box.h - S.doorway.h - 8}px;width:${long ? doorX + 52 - x : aw.w}px;height:${aw.h}px;overflow:hidden">${pic(aw, 0, 0)}${long ? pic(aw, aw.w, 0) : ""}</div>`;
  }, {});
  const rope = C.actor(S.rope, "rope");
  put(X, rope, spots.son - 1, 1, 2); rope.el.style.opacity = "0"; fadeTo(X, rope, 0, 1, 600);
  const who = {}, order = ["gran", "dau", "mom", "dad", "son", "g1", "g2"].filter((k) => k in spots);
  for (const k of order) who[k] = actor(X, k === "g1" ? "guest1" : k === "g2" ? "guest2" : k, k === "g1" || k === "g2" ? "guest" : k);
  const mom = who.mom, dad = who.dad, son = who.son;
  give(X, mom, "roses", inArm(mom)); pinBadge(X, mom);
  pose(X, mom, "two", 1); hang(X, mom);
  await $(comeIn(X, order.map((k) => [who[k], spots[k], k === "mom" ? { set: "two", end: "two" } : {}]), -1));
  await $(C.wait(500));
  // he sits down on the rope, holds on to it with both hands and swings; it goes with him
  const swing = (d) => { C.pose(rope, SWING.indexOf(d) + 1, 1); pose(X, son, `swing${Math.sign(d)}`, 1); son.x = at.x0 + spots.son + d * 2; C.place(son, son.x, son.y, 1); };
  let fan = null;
  if (P.hot) { // the little frame is her fan, waved beside her face
    pose(X, mom, "fan", 1); const [fx, fy] = hand(mom, "fan");
    fan = give(X, mom, "frame", [fx + 2, fy - 6], 2); fan.style.transformOrigin = "50% 90%"; fan.style.transition = "transform .2s ease-in-out";
  }
  const WAY = [0, 2, 4, 4, 2, 0, -2, -4, -4, -2];
  for (let i = 0; i < 70; i++) {
    if (i === 6) pose(X, dad, "watch", 1);
    if (i === 30) pose(X, dad, "stand", 1);
    if (i === 46) pose(X, dad, "watch", 1);
    swing(WAY[i % WAY.length]);
    if (fan && i % 3 === 0) fan.style.transform = i % 2 ? "translate(-4px,1px) rotate(-16deg)" : "translate(0,0) rotate(8deg)";
    await $(C.wait(110));
  }
  swing(0); await $(C.wait(150));
  C.pose(rope, 0, 1); pose(X, son, "right", 1); pose(X, dad, "stand", 1);
  if (fan) { fan.style.transition = ""; fan.style.transform = ""; pose(X, mom, "two", 1); hang(X, mom); }
  await $(C.wait(400));
  // the queue moves up and goes in at the door
  await $(Promise.all(order.map((k) => {
    const a = who[k], x = a.x - at.x0, to = doorX + 26;
    fadeTo(X, a, 1, 0, 350, Math.max(0, (to - x) / X.speed) * 1000 - 300);
    return go(X, a, to, k === "mom" ? { set: "two" } : {});
  })));
  return together(X);
}
// ---- through the doorway: the table and the slice of cake
// how high each one sits, px (the children on a cushion, so that their faces are over the table)
const SEAT = { gran: 8, dau: 10, dad: 6, son: 14, mom: 10 };
// the middle of a cell of an actor's picture (facing right), on the screen
const cellAt = (a, x, y) => [a.x - a.w / 2 + (x + 1) * 2 + 1, a.y - a.h + 2 + (y + 1) * 2 + 1];
async function table(X) {
  const { C, run, at, S } = X, wide = at.w >= 260 || !at.card;
  const names = wide ? ["gran", "dau", "dad", "son", "mom"] : ["dau", "dad", "son", "mom"];
  const tb = wide ? S.table : S.tableS, x0 = Math.max(6, Math.round((Math.min(at.w, 380) - tb.w - 40) / 2));
  const step = (tb.w - 50) / (names.length - 1), seatX = (i) => Math.round(x0 + 25 + i * step), room = wide ? S.dining : S.diningS, rx = Math.round(x0 + tb.w / 2 - room.w / 2);
  decor(run, X, "md-room", 90, (box) => pic(room, rx, box.h - room.h, { attrs: `data-md="doorway"`, style: "opacity:.45;" })
    + names.map((_, i) => pic(S.seat, seatX(i) - S.seat.w / 2, box.h - S.seat.h, { attrs: `data-md="chair"` })).join("")
    + `<div style="position:absolute;left:${rx - 4}px;top:${box.h - room.h - 6}px;width:${room.w + 8}px;height:${S.awningLong.h}px;overflow:hidden">${pic(S.awningLong, 0, 0)}${pic(S.awningLong, S.awningLong.w, 0)}</div>`, {});
  const sit = names.map((n, i) => { const a = actor(X, n); put(X, a, seatX(i), 1, SEAT[n]); pose(X, a, "table", 1); return a; });
  const mom = sit[sit.length - 1];
  give(X, mom, "badge", [18, chest(mom, 0, "sit")[1] - 6]); // over the plate, on the side away from the fork
  const t = C.actor(tb, "table");
  t.el.style.opacity = "0";
  C.place(t, at.x0 + x0 + tb.w / 2, at.y, 1);
  [...sit, t].forEach((a) => fadeTo(X, a, 0, 1, 500));
  await $(C.wait(1200));
  const server = actor(X, "server"), plate = [22, hand(server, "hold")[1]];
  give(X, server, "cake", plate);
  put(X, server, at.w - 16, -1); fadeTo(X, server, 0, 1, 350);
  await $(go(X, server, Math.min(at.w - 14, x0 + tb.w + 18), { set: "hold", end: "holding", d: -1 }));
  await $(C.wait(300));
  pose(X, server, "give", -1); give(X, server, "cake", hand(server, "give"));
  await $(C.wait(300));
  // set down before her: the slice goes on over the table from the server's hand
  const slice = C.actor(S.cake, "cake"), [hx, hy] = hand(server, "give");
  const fx = server.x + 22 - hx, fy = server.y - server.h + 2 + hy + S.cake.h - 2 - GRIP.cake[1], sx = mom.x, sy = at.y - tb.h + 11; // on the table's top
  C.place(slice, fx, fy, 1);
  take(server, "cake");
  await $(C.move(slice.el, [C.at(slice, fx, fy), C.at(slice, sx, sy)], 700, "ease-in-out"));
  C.place(slice, sx, sy, 1);
  pose(X, server, "stand", -1);
  const away = goOut(X, [[server]], 1);
  await $(C.wait(500));
  // the fork (with the hand that holds it, before the cake): its point, a cell of its picture, goes to a place on the screen
  const f = C.actor(S.fork, "fork"); f.el.style.opacity = "0";
  const forkTo = async (k, cell, [x, y], ms) => {
    const nx = x - (cell[0] + 1) * 2 - 1 + f.w / 2, ny = y - (cell[1] + 1) * 2 - 1 + f.h - 2, from = [f.x, f.y];
    C.pose(f, k, 1);
    const ok = ms ? await C.move(f.el, [C.at(f, ...from), C.at(f, nx, ny)], ms, "ease-in-out") : true;
    C.place(f, nx, ny, 1);
    return ok;
  };
  const down = [5, 6], cutX = (n) => sx - 4 + (n - 1) * 4; // (a raised fork is part of her own picture: the hand is always on the arm)
  const show_ = (on) => { f.el.style.opacity = on ? "1" : "0"; };
  await forkTo(FORK.down, [5, 0], cellAt(mom, 15, 21));
  pose(X, mom, "lift", 1);
  await $(C.wait(700));
  for (let n = 1; n <= 4; n++) { // down through the slice, and up again: four cuts, five pieces
    pose(X, mom, `cut${n}`, 1); show_(true); await $(forkTo(FORK.down, down, [cutX(n) - 2, sy - 13], 260));
    await $(forkTo(FORK.down, down, [cutX(n) - 2, sy - 6], 260));
    C.pose(slice, n, 1);
    await $(C.wait(320));
    await $(forkTo(FORK.down, down, [cutX(n) - 2, sy - 13], 200));
  }
  // one piece on the fork, and up to her mouth
  pose(X, mom, "cut4", 1); await $(forkTo(FORK.down, down, [sx + 8, sy - 7], 300));
  C.pose(slice, 5, 1); C.pose(f, FORK.piece, 1);
  await $(C.wait(300));
  await $(forkTo(FORK.piece, down, [sx + 8, sy - 14], 250));
  show_(false); pose(X, mom, "piece", 1);
  await $(C.wait(350));
  pose(X, mom, "eat", 1);
  await $(C.wait(900));
  pose(X, mom, "eaten", 1);
  await $(C.wait(400));
  pose(X, mom, "chew", 1);
  await $(away);
  await $(C.wait(2200));
  return together(X);
}
// ---- dusk: home, the son asleep on his father's shoulder
const asleep = (g, sl) => { // the boy lies against the father's shoulder: short hair, the head tilted to his father's neck, eyes shut, an arm round him, short legs that hang
  const y = PAD + 7, [P, H] = pen(g), top = sl === "E" ? "w" : "A", arm = sl === "E" ? "q" : "B";
  for (let i = 6; i <= 11; i++) { H(13, 18, y + i, top); P(12, y + i, "k"); }
  for (let i = 12; i <= 15; i++) { H(13, 14, y + i, "N"); H(16, 17, y + i, "N"); P(12, y + i, "k"); P(15, y + i, "k"); }
  H(13, 14, y + 16, "a"); H(16, 17, y + 16, "a");
  H(12, 15, y - 1, "h"); H(11, 17, y, "h"); H(11, 14, y + 1, "h"); H(15, 18, y + 1, "s"); H(11, 12, y + 2, "h"); H(13, 18, y + 2, "s");
  P(11, y + 3, "h"); for (let i = 3; i <= 5; i++) H(12, 18 - (i === 5 ? 1 : 0), y + i, "s");
  H(13, 14, y + 3, "k"); H(16, 17, y + 2, "k"); P(16, y + 4, "m"); H(12, 17, y + 6, "S");
  H(8, 13, y + 7, arm); H(8, 12, y + 8, arm); H(6, 7, y + 7, "s"); H(6, 7, y + 8, "s"); // his arm over the father's chest
  H(12, 18, y + 11, sl); H(12, 18, y + 12, sl); // the father's arm under him
};
for (const v of VARS) ART["carry" + v] = art([0, 1, 2, 3, 4].map((n) => { const who = dressed(PEOPLE.dad, v), rows = fig(who, { arms: "carry", legs: n, dir: 0, tool: (g, a) => { asleep(g, a.sl); a.hands[1] = [11, PAD + 18]; } }); return rows; }));
async function home(X) {
  const { C, S, at, P, run, look } = X, wide = at.w >= 230 || !at.card;
  const mom = actor(X, "mom"), dau = actor(X, "dau");
  const dad = C.actor(S["carry" + P.v], "carry", { speed: X.speed, dress: (el) => LOOKS.dress(run, el, look, { umbrella: null }) });
  dad.el.style.opacity = "0"; dad.who = "carry";
  const gran = at.w >= 260 || !at.card ? actor(X, "gran") : null;
  give(X, mom, "roses", inArm(mom)); pose(X, mom, "two", 1); hang(X, mom); pinBadge(X, mom);
  const list = [...(gran ? [gran] : []), dau, dad, mom];
  const speed = Math.max(34, at.w / 12);
  const L = at.w, edge = 16, lead = edge;
  await $(Promise.all(list.map((a, i) => {
    const x0 = lead - (list.length - 1 - i) * 40, x1 = x0 + (L - 32) + (list.length - 1) * 40;
    put(X, a, x0, 1);
    fadeTo(X, a, 0, 1, 400, (Math.max(0, edge - x0) / speed) * 1000);
    fadeTo(X, a, 1, 0, 400, (Math.max(0, L - 16 - x0) / speed) * 1000 - 300);
    if (a === dad) C.pose(a, { from: 1, n: 4, ms: 560 }, 1); else cyc(X, a, a === mom ? "two" : "walk", 1, 560);
    const from = a.x, to = at.x0 + x1;
    a.x = to;
    return C.move(a.el, [C.at(a, from, a.y), C.at(a, to, a.y)], ((x1 - x0) / speed) * 1000);
  })));
  return true;
}
// ---- night: roses and the frame on the sill, and the cat
async function sill(X) {
  const { C, S, at, run } = X, d = house(run, X, { jar: true });
  const c = d ? d.data.s.left + HOUSE[d.data.s.k].c * 2 : Math.round(at.w / 2);
  const y = d ? at.y - 128 + 8 + 48 : at.y;
  if (!d) { // no card: they stand on the bottom edge
    const j = C.actor(S.jarNt, "jar"), f = C.actor(S.frameNt, "sillframe");
    C.place(j, at.x0 + c - 34, y, 1); C.place(f, at.x0 + c + 26, y, 1);
    [j, f].forEach((a) => C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 500));
  }
  const cat = C.actor(S.catNt, "cat"); // along the sill from its far end
  const walk = (from, to, ms) => { C.pose(cat, { from: 0, n: 2, ms: 380 }, cat.d); const p = C.move(cat.el, [C.at(cat, at.x0 + from, y), C.at(cat, at.x0 + to, y)], ms); cat.x = at.x0 + to; return p; };
  await $(C.wait(1200));
  C.place(cat, at.x0 + c + (d ? 52 : 66), y, 1);
  cat.el.style.opacity = "0";
  run.fx(cat.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: "forwards" });
  await $(walk(c + (d ? 52 : 66), c - 10, 3000));
  C.pose(cat, 2, 1);
  await $(C.wait(1500));
  C.pose(cat, 0, 1);
  await $(C.wait(300));
  C.pose(cat, 3, 1);
  await $(walk(c - 10, c - 6, 200).then((ok) => { C.pose(cat, 3, 1); return ok; }));
  await $(C.wait(3600));
  return together(X);
}
const SCENES = { plot, serenade, flowers, school, queue, table, home, sill };

async function diaDeLasMadres(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "mdmxDate"), n = D.st[ctx.phase] || 0, P = planOf(ctx, n);
  diaryMark(D, ctx.phase, n + 1);
  const S = P.wind ? { ...sprites(), ...gales[P.v]() } : sprites(), at = stageFor(run, P.scene);
  const L = at.card ? cardLeg(at.card, -1, 14) : null;
  const decors = [];
  return castPass(run, { legs: L ? [L] : null, speed: 60, cycle: 480 }, async (C) => {
    const X = { run, ctx, P, S, C, at, decors, look: LOOKS.of(ctx), speed: Math.max(62, Math.min(170, at.w / 5)) };
    if (P.wind) run.later(0, () => breeze(X));
    try { await SCENES[P.scene](X); }
    finally { X.over = true; if (!run.dead) for (const d of decors) if (!d.dead) DECOR.retire(d); }
    await C.wait(700);
    return true;
  });
}

defineSeason({
  id: "dia-de-las-madres-mx",
  name: "Día de las Madres",
  since: "0.3.7",
  aka: ["Día de la Madre", "10 de mayo"],
  cultures: ["mexico"],
  date: DATE.fixed(5, 10),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: diaDeLasMadres,
  art: Object.assign({}, ...Object.values(GALE), ART),
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dawn" },
    actor: { name: "a musician with a guitar", select: '[data-sf-actor="guitar1"]' },
    decor: { name: "the house with its window", id: "md-wall", min: 1 },
  },
  internals: { ART, GALE, armsOf, BUNCH_ROW, FORK, SEAT, ropeRows, SWING, poses, MD_PAL, PEOPLE, POSES, KIND, ARMS, HOUSE, PLAYERS, frameNo, fig, handAt, sceneOf, planOf, tierOf, CARD_NEED, sprites },
});

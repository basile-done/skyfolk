// carnaval-de-mazatlan-mx: Carnaval de Mazatlán (the six days before Ash Wednesday, Sinaloa: a King of Joy and two queens crowned, banda, float parades along the seafront, a children's day)
//
// Everything plays on one card, the promenade (the widest one): the sea and
// its wall behind, the road in front, a low stage with a paper flower arch at
// one end. The sheet of days and hours:
//   Thu  empty at night and dawn; the arch is tied up; the banda; at night the
//        King of Joy is crowned, then the banda again.
//   Fri  sweepers; the arch's flowers renewed; banda; the Floral Games queen.
//   Sat  sweepers; arch; banda; the Queen is crowned, then the crowd looks
//        over the dark bay (no fireworks are drawn).
//   Sun  sweepers; the floats made ready; the parade (deer); banda.
//   Mon  sweepers; the children's day; banda.
//   Tue  sweepers; floats; the parade (shell), then the last slow tune; the
//        promenade empty at night.
// Nobody is masked, nothing is written anywhere, no figure is burned.

// ---- art
const MZ_PAL = {
  ...PAL,
  s: "#c58a62", t: "#a96f4c", x: "#8c4a3c", h: "#2f2019", k: "#2e2a2a", n: "#ffffff", w: "#eef0ea",
  R: "#e4572e", Q: "#b63a1d", P: "#7a3fa0", G: "#e9b52f", H: "#f8e08a", Y: "#ffcf2e", F: "#a9dda2", f: "#72b27a",
  I: "#f39bbb", i: "#cf6c91", B: "#2a8c9a", V: "#1d6874", N: "#3a4260", C: "#f0e3b6", c: "#b79b5c",
  M: "#dca728", m: "#fbe58c", D: "#b8412f", W: "#f6edd3", E: "#f28c28", e: "#2faa6c", U: "#4a7fd0",
  q: "#cfc6b4", z: "#8a93a0", j: "#d9e8f4", J: "#9fc0dc", A: "#7a5230", a: "#a9784a", L: "#e8d9b6", l: "#c9ac7a", T: "#e77f94", p: "#f6c9d3", S: "#b07fd0",
};
const paste = (g, src, dx, dy) => src.forEach((row, y) => [...row].forEach((ch, x) => ch !== "." && px(g, dx + x, dy + y, ch)));
const W = 18, HH = 24; // every person's grid: feet on the bottom row
const SEAT = 20; // the row under a seated person's hips
const STAND = 4, WAVE = 5, UP = 7, OUT = 8, BOW = 9, DEEP = 10, SIT = 11, HOLD = 12, FAN = 13, CLAP = 15, CHEST = 17, BACK = 18, SITFAN = 19, CROWNHOLD = 21, LIFT = 22, SITW = 23, NF = 25;
// the people of the sea wall have five more: two stand under one umbrella, a hand on its shaft (waving, tapping a foot), and from behind with an umbrella
const PAIRWAVE = 25, PAIRTAP = 27, BACKUP = 29, NFOLK = 30;
// what is on a head whose hair's top row is hy; on its own: a crown in the
// hands. The King's sits crooked (flip: its mirror) unless straight
function drawHat(g, hat, hx, hy, o = {}) {
  const [P, H, V] = pen(g);
  if (hat === "straw") { H(hx + 1, hx + 4, hy - 2, "C"); H(hx + 1, hx + 4, hy - 1, "c"); H(hx - 2, hx + 7, hy, "C"); }
  if (hat === "king") {
    const lean = o.straight ? [0, 0, 0, 0, 0, 0] : [-1, -1, 0, 0, 1, 1];
    for (let i = 0; i < 6; i++) { const x = hx + (o.flip ? 5 - i : i), y = hy - 1 + lean[i]; P(x, y, i === 3 ? "D" : "Y"); P(x, y + 1, "G"); if (i === 0 || i === 5 || i === 2) { P(x, y - 1, "Y"); P(x, y - 2, "Y"); } }
  }
  if (hat === "queen") { H(hx, hx + 5, hy, "Y"); H(hx, hx + 5, hy - 1, "Y"); for (const x of [0, 5]) V(hx + x, hy - 3, hy - 2, "Y"); V(hx + 2, hy - 4, hy - 2, "Y"); V(hx + 3, hy - 4, hy - 2, "Y"); P(hx + 2, hy - 1, "D"); P(hx + 3, hy - 1, "D"); }
  if (hat === "floral") { H(hx + 1, hx + 4, hy, "Y"); P(hx + 1, hy - 1, "Y"); P(hx + 4, hy - 1, "Y"); P(hx + 2, hy - 2, "Y"); P(hx + 3, hy - 2, "Y"); H(hx + 2, hx + 3, hy - 1, "Y"); }
  if (hat === "child") { H(hx + 1, hx + 4, hy, "Y"); P(hx + 1, hy - 1, "Y"); P(hx + 4, hy - 1, "Y"); H(hx + 2, hx + 3, hy - 2, "Y"); }
  if (hat === "paper") { H(hx, hx + 5, hy, o.paper); H(hx, hx + 5, hy - 1, o.paper); for (const x of [0, 2, 4]) P(hx + x, hy - 2, o.paper); }
}

// A bow is one body: the legs upright, the back bent forward from the hips,
// the head at its end. Low (k DEEP) the back lies level and the head hangs
// before it, above the knees.
const bowHead = (o, deep) => { const LL = o.kid ? 4 : 6, hip = HH - LL; return deep ? { x: 10, y: hip - 5, hip, back: hip - (o.round ? 6 : o.kid ? 3 : 4) } : { x: 10, y: hip - LL - 4, hip, back: hip - LL }; };
function bowed(o, deep) {
  const g = grid(W, HH), [P, H, V] = pen(g), sk = o.skin || "s", arm = o.sleeve || o.top, { x: hx, y: head, hip, back } = bowHead(o, deep);
  if (o.gown) for (let y = hip; y < HH; y++) { const s = (y - hip) >> 1; H(4 - s, 9 + s, y, o.gown); }
  else {
    for (let y = hip; y < HH - 1; y++) { H(4, 5, y, o.bottom); H(8, 9, y, o.bottom); }
    H(3, 9, hip, o.bottom); H(3, 5, HH - 1, "k"); H(8, 10, HH - 1, "k");
  }
  const cape = (x0, x1, y) => { H(x0, x1, y, o.cape); if (o.checks) for (let x = x0; x <= x1; x++) if ((x + (y % 2) * 2) % 4 < 2) P(x, y, "n"); };
  if (deep) {
    const x0 = o.round ? 1 : 3;
    for (let y = back; y < hip; y++) H(y === back ? x0 + 1 : x0, 10, y, o.top);
    if (o.round) { H(3, 9, hip, o.top); for (const x of [4, 7]) P(x, hip - 1, "Y"); }
    if (o.belt) V(x0 + 2, back, hip - 1, o.belt);
    if (o.cape) { for (const y of [back - 1, back]) cape(x0 + 1, 9, y); for (let y = back + 1; y <= hip + 2; y++) cape(Math.max(0, x0 - 1 - (y > hip ? 1 : 0)), x0, y); } // it lies on his back and hangs behind him
  } else {
    const f = o.round ? 2 : 0;
    for (let y = back; y < hip; y++) {
      const sh = Math.round((hip - 1 - y) * (o.kid ? 1 : 0.7));
      H(4 + sh - f, 9 + sh + f, y, o.top);
      if (o.cape) cape(Math.max(0, 1 + sh - f - (y > back + 2 ? 1 : 0)), 3 + sh - f, y);
      if (o.round && (hip - y) % 2) P(7 + sh, y, "Y");
    }
    if (o.belt) H(4 - f, 9 + f, hip - 1, o.belt);
    if (o.cape) for (let y = hip; y < hip + 2; y++) cape(0, 2 - (f ? 1 : 0), y);
  }
  // the near arm hangs from the shoulder
  if (deep) { V(8, hip - 1, hip + 1, arm); V(9, hip, hip + 2, arm); H(9, 10, hip + 3, sk); }
  else { const x = o.kid ? 10 : 11, y = back + 2; line(g, x, y, x + 1, hip - 1, arm); H(x + 1, x + 2, hip, sk); }
  // the head, looking down: more hair, the eyes lower
  const d = deep ? 2 : 1;
  for (let y = 0; y < 6; y++) H(y === 5 ? hx + 1 : hx, y === 5 ? hx + 4 : hx + 5, head + y, y < d ? o.hair : sk);
  for (const x of [hx - 1, hx + 6]) V(x, head + 1, head + (o.long ? 5 : 2), o.hair);
  P(hx, head + d, o.hair); P(hx + 5, head + d, o.hair);
  if (o.round) { H(hx - 1, hx + 6, head + 3, sk); H(hx - 1, hx + 6, head + 4, sk); H(hx, hx + 5, head + 5, sk); }
  P(hx + 1, head + d + 1, "k"); P(hx + 4, head + d + 1, "k"); H(hx + 2, hx + 3, head + 5, "x");
  drawHat(g, o.hat, hx, head, o);
  return out(g);
}
// one frame of a person: o who, k the frame
function figure(o, k) {
  if (k === BOW || k === DEEP) return bowed(o, k === DEEP);
  const g = grid(W, HH), [P, H, V] = pen(g), kid = !!o.kid;
  const back = k === BACK || k === BACKUP, sit = k === SIT || k === SITFAN || k === SITFAN + 1 || k === SITW || k === SITW + 1, fat = o.round ? [1, 2, 3, 3, 3, 3] : [0, 0, 0, 0, 0, 0];
  const tap = k === PAIRTAP ? 1 : k === PAIRTAP + 1 ? 2 : 0; // a toe on the ground, lifted
  const LL = kid ? 4 : 6, TL = kid ? 4 : 6, sk = o.skin || "s";
  const t0 = sit ? SEAT - TL : HH - LL - TL; // torso's top row
  const head = t0 - 6, hx = 6;
  const top = o.top, arm = o.sleeve || top;
  // a cape behind the back, streaming in the wind to the left
  if (o.cape && !back) for (let y = t0; y < t0 + TL + 3 && y < HH - 1; y++) {
    const out = o.wind ? Math.min(5, y - t0 + 1) + (k % 2) : Math.floor((y - t0) / 3);
    const f = o.round ? 2 : 0;
    if (sit && o.round) { if (y < t0 + 4) { P(3 - (y > t0 + 1 ? 1 : 0), y, o.cape); P(14 + (y > t0 + 1 ? 1 : 0), y, o.cape); } continue; } // he sits on it
    H(Math.max(0, 5 - f - out), 6, y, o.cape); H(11, Math.min(17, o.wind ? 11 : 12 + f + Math.floor((y - t0) / 3)), y, o.cape);
    if (o.checks) for (let x = (y % 2) * 2; x < W; x += 4) for (const i of [0, 1]) if (g[y][x + i] === o.cape) P(x + i, y, "n"); // a tablecloth's checks
  }
  // the banda from behind: of an instrument held in front only what sticks out
  // beside or above the back is seen (the body is drawn over it)
  if (back && o.play === "tuba") {
    for (const [x0, x1, yy] of [[2, 5, 0], [1, 6, 1], [0, 7, 2], [0, 7, 3], [1, 6, 4], [3, 4, 5]]) H(x0, x1, yy, "M");
    H(2, 5, 1, "m"); H(1, 6, 2, "m"); V(3, 6, t0 + 4, "M"); V(4, 6, t0 + 4, "M"); V(2, t0 + 3, t0 + 5, "M"); V(14, t0 + 3, t0 + 5, "M");
  }
  if (back && o.play === "trumpet") { H(2, 5, head + 4, "M"); V(1, head + 3, head + 5, "M"); V(0, head + 2, head + 6, "m"); }
  if (back && o.play === "clarinet") { line(g, 11, t0 + 3, 14, t0 + 7, "k"); line(g, 12, t0 + 3, 15, t0 + 7, "z"); H(14, 16, t0 + 8, "M"); }
  if (back && o.play === "drum") {
    for (let y = 0; y < 8; y++) { const c = y === 0 || y === 7; H(c ? 2 : 1, c ? 15 : 16, t0 + 1 + y, c ? "D" : "W"); if (!c) { P(0, t0 + 1 + y, "D"); P(17, t0 + 1 + y, "D"); } }
    H(1, 4, t0 - 1, "M"); H(2, 3, t0 - 2, "m"); P(3, t0, "z");
  }
  // legs or gown
  const walk = k < 4 ? k : -1;
  if (o.gown && !sit) {
    const hem = o.lift ? HH - 2 : HH;
    if (o.lift) { const n = walk === 0 ? 1 : 0; H(6 - n, 7 - n, HH - 2, sk); H(10 + n, 11 + n, HH - 2, sk); H(5 - n, 7 - n, HH - 1, "k"); H(10 + n, 12 + n, HH - 1, "k"); }
    for (let y = t0 + TL; y < hem; y++) {
      const s = Math.floor((y - t0 - TL) / 2), sway = walk >= 0 && y === HH - 1 ? (walk % 2 ? 1 : -1) * (walk > 1 ? 1 : 0) : 0, str = o.wind ? Math.floor((y - t0 - TL) / 2) : 0;
      H(6 - s - str + sway, 11 + s - str + sway, y, o.gown);
    }
    for (let x = 5; x < 13; x += 3) V(x, t0 + TL + 2, hem - 2, o.fold || o.gown);
    if (tap) H(11 + tap, 13 + tap, HH - tap, "k");
    if (k === LIFT) { H(12, 14, t0 + TL, o.gown); H(13, 15, t0 + TL - 1, o.gown); }
  } else if (sit) {
    const lb = o.gown || o.bottom;
    if (kid) { H(5, 12, SEAT, lb); H(5, 12, SEAT - 1, lb); V(6, SEAT + 1, SEAT + 1, lb); V(7, SEAT + 1, SEAT + 1, lb); V(10, SEAT + 1, SEAT + 1, lb); V(11, SEAT + 1, SEAT + 1, lb); H(6, 7, SEAT + 2, "k"); H(10, 11, SEAT + 2, "k"); }
    else { // from the front: the two knees before him, a shade under each, the shins straight down
      const f = o.round ? 2 : 0, shade = o.round ? "Q" : o.fold || "k";
      for (const [x0, x1, m] of [[5 - f, 8 - (f ? 1 : 0), 6 - f / 2], [9 + (f ? 1 : 0), 12 + f, 11 + f / 2]]) {
        for (let y = SEAT - 2; y <= SEAT; y++) H(y === SEAT - 2 ? x0 + 1 : x0, y === SEAT - 2 ? x1 - 1 : x1, y, lb);
        H(x0, x1, SEAT + 1, shade); H(m - 1, m + 1, SEAT + 2, lb); H(m - 1, m + 1, SEAT + 3, "k");
      }
    }
  } else {
    const spread = walk === 0 ? 2 : walk === 2 ? 1 : 0, y0 = t0 + TL;
    for (let y = y0; y < HH - 1; y++) {
      const s = Math.round((spread * (y - y0)) / (HH - 1 - y0));
      H(6 - s, 7 - s, y, o.bottom); if (tap < 2 || y < HH - 2) H(10 + s, 11 + s, y, o.bottom);
    }
    H(6 - fat[2], 11 + fat[2], y0, o.bottom); if (o.round) H(5, 12, y0 + 1, o.bottom);
    H(5 - spread, 7 - spread, HH - 1, "k"); H(10 + spread + (tap > 1 ? 1 : 0), 12 + spread + (tap > 1 ? 1 : 0), HH - (tap || 1), "k");
  }
  // torso
  for (let i = 0; i < TL; i++) {
    if (!sit || kid || i < SEAT - 2 - t0) H(6 - fat[i], 11 + fat[i], t0 + i, top);
    else if (i < TL) for (let x = 6 - fat[i]; x <= 11 + fat[i]; x++) if (g[t0 + i][x] === ".") P(x, t0 + i, top);
  }
  if (o.belt && !back && !(sit && !kid)) H(6 - fat[TL - 1], 11 + fat[TL - 1], t0 + TL - 1, o.belt);
  if (o.round && !back) for (const i of [1, 3]) P(8, t0 + i, "Y"); // the suit's buttons
  if (o.cape && back) for (let y = t0; y < t0 + TL + 3; y++) H(5, 12, y, o.cape);
  // head
  if (back) {
    H(6, 11, head, o.hair); for (let y = head + 1; y < head + 5; y++) H(6, 11, y, o.hair);
    H(7, 10, head + 5, sk);
    if (o.long) { H(6, 11, head + 5, o.hair); H(6, 11, head + 6, o.hair); }
  } else {
    H(hx, hx + 5, head, o.hair); H(hx, hx + 5, head + 1, sk); P(hx, head + 1, o.hair); P(hx + 5, head + 1, o.hair);
    for (let y = head + 2; y < head + 5; y++) H(hx, hx + 5, y, sk);
    H(hx + 1, hx + 4, head + 5, sk);
    P(hx + 1, head + 2, "k"); P(hx + 4, head + 2, "k"); H(hx + 2, hx + 3, head + 4, "x");
    if (o.round) { H(hx - 1, hx + 6, head + 3, sk); H(hx - 1, hx + 6, head + 4, sk); H(hx, hx + 5, head + 5, sk); H(hx + 2, hx + 3, head + 4, "x"); } // full cheeks
    V(hx - 1, head + 1, head + (o.long ? 7 : 2), o.hair); V(hx + 6, head + 1, head + (o.long ? 7 : 2), o.hair);
  }
  // arms: sleeve then hand; side -1 left, 1 right
  const S = t0 + (kid ? 0 : 1);
  const limb = (side, pts, hand) => {
    if (o.round) { // out past his belly
      pts = pts.map(([x, y], i) => [y >= S - 1 && (i === 0 || x <= 4) ? Math.max(0, x - 2) : x, y]);
      if (hand[1] >= S - 1 && hand[0] <= 4) hand = [Math.max(0, hand[0] - 2), hand[1]];
    }
    for (let i = 1; i < pts.length; i++) line(g, side < 0 ? pts[i - 1][0] : 17 - pts[i - 1][0], pts[i - 1][1], side < 0 ? pts[i][0] : 17 - pts[i][0], pts[i][1], arm);
    const x = side < 0 ? hand[0] : 17 - hand[0];
    P(x, hand[1], sk); P(x + (side < 0 ? 1 : -1), hand[1], sk);
  };
  const down = (s) => limb(s, [[5, S], [4, S + 1], [4, S + (kid ? 2 : 3)]], [3, S + (kid ? 3 : 4)]);
  const reach = (s) => limb(s, [[5, S], [3, S + 1], [2, S + 1]], [0, S + 1]);
  const wave = (s, n) => limb(s, [[5, S], [3, S], [2 + n, S - 3]], [1 + n, S - 4 - n]);
  const front = (s, x) => limb(s, [[5, S], [4, S + 2], [x, S + 2]], [x + 1, S + 2]);
  if (o.tray) { if (!o.noArms) for (const d of [-1, 1]) limb(d, [[5, S], [3, S + 2], [3, S + 3]], [3, S + 3]); }
  else if (k === BACKUP) { down(-1); limb(1, [[5, S], [3, S + 1], [2, S]], [1, S - 1]); }
  else if (back && o.play) { for (const x of [5, 12]) V(x, S, S + 2, arm); for (const x of [4, 13]) V(x, S + 1, S + 2, arm); } // the elbows; the hands are in front
  else if (back) { down(-1); down(1); }
  else if (k >= PAIRWAVE) { // one hand on the shared shaft, the other waves, or hangs while a foot taps
    const n = (k - PAIRWAVE) % 2;
    if (k < PAIRTAP) wave(-1, n); else down(-1);
    limb(1, [[5, S], [3, S + 1], [1, S]], [0, S - 1]);
  }
  else if (k >= SITW) { down(-1); wave(1, k - SITW); }
  else if (o.lift && (k < 4 || k === STAND)) { reach(-1); limb(1, [[5, S], [4, S + 2], [3, S + 3]], [3, S + 4]); }
  else if (o.crownHand && (k < 4 || k === STAND)) { down(-1); limb(1, [[5, S], [2, S - 1], [3, head + 1]], [4, head - 1]); }
  else if (o.beat && k < 4) { down(-1); if (k % 2) wave(1, 0); else front(1, 4); }
  else if (o.tie && (k === WAVE || k === WAVE + 1)) { // both hands at the post beside him, one above the other
    const n = k - WAVE;
    line(g, 6, S + 1, 11, S + 1, arm); line(g, 11, S + 1, 14, S - 1 + n, arm); P(15, S - 1 + n, sk); P(16, S - 1 + n, sk);
    limb(1, [[5, S], [3, S - 1], [2, S - 3 - n]], [1, S - 4 - n]);
  }
  else if (k === WAVE || k === WAVE + 1) { down(-1); wave(1, k - WAVE); }
  else if (k === UP) { wave(-1, 0); wave(1, 0); }
  else if (k === OUT) { down(-1); reach(1); }
  else if (k === HOLD) { front(-1, 5); front(1, 5); }
  else if (k === FAN || k === FAN + 1 || k === SITFAN || k === SITFAN + 1) {
    const up = k === FAN || k === SITFAN;
    down(-1); limb(1, [[5, S], [2, S + 2], [up ? 2 : 1, S - (up ? 1 : -1)]], [up ? 2 : 0, S - (up ? 4 : 1)]);
  } else if (k === CLAP || k === CLAP + 1) { const x = k === CLAP ? 7 : 1; for (const d of [-1, 1]) limb(d, [[5, S], [3, S + 2], [x - (k === CLAP ? 1 : 0), S]], [x, S - (k === CLAP ? 0 : 1)]); }
  else if (k === CHEST) { front(-1, 5); front(1, 5); }
  else if (k === CROWNHOLD) { down(-1); limb(1, [[5, S], [2, S - 1], [3, head + 1]], [4, head - 1]); }
  else if (k === LIFT) { reach(-1); limb(1, [[5, S], [4, S + 2], [3, S + 3]], [3, S + 4]); }
  else { down(-1); down(1); }
  drawHat(g, o.hat, hx, head, o);
  // a bunch of flowers on the arm
  if (o.bunch && !back) { const y = S + 2; for (const [x, yy, c] of [[2, y - 2, "I"], [4, y - 2, "n"], [3, y - 3, "E"], [3, y - 1, "D"], [5, y - 1, "Y"]]) { P(x, yy, c); P(x + 1, yy, c); } V(4, y, y + 2, "e"); }
  // the banda's instruments
  if (o.play === "tuba" && !back) {
    const y = t0;
    for (const [x0, x1, yy] of [[12, 15, 0], [11, 16, 1], [10, 17, 2], [10, 17, 3], [11, 16, 4], [13, 14, 5]]) H(x0, x1, yy, "M");
    H(12, 15, 1, "m"); H(11, 16, 2, "m"); H(12, 15, 2, "c"); H(11, 16, 3, "c"); H(12, 15, 4, "m");
    V(14, 6, y + 4, "M"); V(13, 6, y + 4, "M");
    { H(6, 13, y + 5, "M"); H(6, 13, y + 4, "M"); V(5, y + 2, y + 4, "M"); H(5, 8, y + 2, "M"); P(9, y + 2, "M"); P(9, head + 4, "M"); P(10, head + 5, "M"); H(11, 12, y + 1, "M"); }
  }
  if (o.play === "trumpet" && !back) {
    { H(9, 14, head + 4, "M"); V(15, head + 3, head + 5, "M"); V(16, head + 2, head + 6, "m"); H(11, 12, head + 5, "M"); P(10, head + 5, sk); P(13, head + 5, sk); }
  }
  if (o.play === "clarinet" && !back) { // black with a light edge, so that it shows on the shirt
    line(g, 9, head + 5, 13, t0 + 6, "k"); line(g, 10, head + 5, 14, t0 + 6, "j"); H(12, 15, t0 + 7, "M"); H(10, 11, t0 + 2, sk); H(11, 12, t0 + 4, sk);
  }
  if (o.play === "drum" && !back) {
    const x0 = 7, y = t0 + 1, beat = k % 2;
    for (let yy = 0; yy < 8; yy++) { const s = yy === 0 || yy === 7 ? 2 : yy === 1 || yy === 6 ? 1 : 0; H(x0 + s, x0 + 9 - s, y + yy, "D"); if (yy > 0 && yy < 7) H(x0 + 1 + (s ? 1 : 0), x0 + 8 - (s ? 1 : 0), y + yy, "W"); }
    H(x0 + 1, x0 + 8, y - 2, "M"); H(x0 + 3, x0 + 6, y - 3, "m"); V(x0 + 4, y - 1, y - 1, "z");
    line(g, 6, t0, 12, y, "k");
    { const hy2 = y + (beat ? 3 : 1); line(g, 15, t0 + 1, 17, hy2, arm); P(17, hy2, sk); P(16, hy2, sk); line(g, 16, hy2, 14, hy2 + (beat ? 2 : 0), "A"); H(13, 14, hy2 + (beat ? 2 : 0), "n"); }
  }
  // things in the hands
  const puffed = (y) => { // an empty cushion: four rows high, its corners out with a tassel each, light on top
    H(5, 12, y, "S"); H(4, 13, y + 1, "P"); H(5, 8, y + 1, "S"); H(4, 13, y + 2, "P"); H(5, 12, y + 3, "P");
    for (const x of [4, 13]) { P(x, y, "P"); P(x, y + 3, "P"); } for (const x of [3, 14]) { P(x, y, "Y"); P(x, y + 4, "Y"); }
  };
  if (o.cushion && (k === HOLD || k < 4 || k === STAND)) {
    puffed(S + 1);
    P(3, S + 3, sk); P(14, S + 3, sk); P(3, S + 4, sk); P(14, S + 4, sk);
  }
  if (o.tray) { // the cushion hangs on a ribbon round the neck, so both hands are free for the crown
    const y = S + 4;
    line(g, 7, t0, 4, y - 1, "P"); line(g, 10, t0, 13, y - 1, "P");
    if (o.empty) { puffed(S + 1); P(3, S + 3, sk); P(14, S + 3, sk); } // the crown is off: a cushion, held before him
    else { H(4, 13, y, "P"); H(4, 13, y + 1, "P"); P(4, y + 2, "Y"); P(13, y + 2, "Y"); }
    if (!o.noArms) for (const d of [3, 14]) { P(d, y - 1, sk); P(d, y, sk); }
  }
  if (o.held === "crown" && k === CHEST) { H(6, 11, S + 2, "G"); H(6, 11, S + 1, "Y"); for (const x of [6, 8, 9, 11]) P(x, S, "Y"); P(5, S + 2, sk); P(12, S + 2, sk); }
  if (o.broom && k !== BACK) { line(g, 7, t0 + 2, 16, HH - 3, "A"); H(13, 17, HH - 2, "Y"); H(12, 17, HH - 1, "c"); P(9, t0 + 3, sk); P(12, t0 + 5, sk); }
  if (o.jug && !back) { for (let y = t0 + 2; y < t0 + 8; y++) H(12, 16, y, y < t0 + 4 ? "j" : "J"); H(13, 15, t0 + 1, "U"); V(15, t0 + 3, t0 + 6, "n"); P(12, t0 + 4, sk); P(11, t0 + 4, sk); }
  return out(g);
}
const person = (o) => Array.from({ length: o.folk ? NFOLK : NF }, (_, k) => figure(o, k));
// The rider who crowns, on a wider grid (REACH cells more each side), as the
// other one stands BESIDE cells ahead: 0 to 3 walking and 4 standing with the
// crown on the cushion; 5 both hands on it; 6 lifted off; 7 over the other's
// head; 8 set down on it; 9 standing and 10, 11 walking with the cushion empty
const REACH = 14, BESIDE = 12, ROOF = 2, TAKE = 5, RAISE = 6, ABOVE = 7, SET = 8, DONE = 9;
function setterArt(hat) {
  return Array.from({ length: 12 }, (_, f) => {
    const g = grid(W + 2 * REACH, HH + ROOF), [P, , V] = pen(g), L = REACH, S = HH - 12 + 1 + ROOF, hands = f >= TAKE && f <= SET;
    paste(g, figure({ top: "e", bottom: "E", hair: "h", skin: "s", tray: true, noArms: hands, empty: f >= DONE }, f < 4 ? f : f === 10 ? 0 : f === 11 ? 2 : STAND), L, ROOF);
    const on = S + 3, head = HH - 18 + ROOF; // the cushion's top row; a head's top row
    const crown = (x, y, o) => { // with a dark edge where it lies before the shirt
      const c = grid(W + 2 * REACH, HH + ROOF);
      drawHat(c, hat, x, y, o);
      if (f <= RAISE) c.forEach((row, yy) => row.forEach((ch, xx) => { if (ch !== ".") for (const [i, j] of [[-1, 0], [1, 0], [0, -1]]) if (c[yy + j][xx + i] === "." && yy + j > head + 5) P(xx + i, yy + j, "k"); }));
      paste(g, c, 0, 0);
    };
    if (f < TAKE) crown(L + 6, on, { straight: true });
    if (!hands) return out(g);
    const [x, y] = f === TAKE ? [L + 6, on] : f === RAISE ? [L + 14, S - 1] : f === ABOVE ? [L + 6 + BESIDE, head - 3] : [L + 6 + BESIDE, head];
    if (f === TAKE) { line(g, L + 5, S, L + 3, S + 2, "e"); line(g, L + 12, S, L + 14, S + 2, "e"); }
    else { line(g, L + 11, S - 1, x - 1, y - 2, "V"); line(g, L + 11, S + 1, x - 2, y + 1, "e"); } // the far arm goes on behind the crown
    crown(x, y, { straight: f < SET, flip: true });
    V(x - 1, y - 1, y, "s"); V(x + 6, y - 1, y, "s"); P(x - 2, y, "s");
    return out(g);
  });
}

const man = (top, o = {}) => ({ top, bottom: "N", hair: "h", skin: "s", ...o });
const woman = (gown, o = {}) => ({ top: gown, gown, hair: "h", skin: "s", long: true, ...o });
const band = (play, o = {}) => man("B", { bottom: "N", hat: "straw", play, belt: "V", ...o });
const KING = man("R", { bottom: "R", sleeve: "Q", round: true, cape: "P", belt: "Y", hat: "king" });
const FLORAL = woman("F", { fold: "f", hat: "floral", bunch: true, skin: "t" });
const QUEEN = woman("G", { fold: "H", hat: "queen", cape: "D" });
const CHILD = woman("I", { fold: "i", hat: "child", kid: true, skin: "t" });
const kidO = (i) => ({ kid: true, top: ["e", "U", "E", "T"][i], bottom: "N", hair: "h", skin: i % 2 ? "t" : "s", cape: ["D", "U", "e", "D"][i], checks: true, hat: "paper", paper: ["H", "n", "p", "H"][i], long: i % 2 === 1 });
const PEOPLE = {
  king: KING, kingBare: { ...KING, hat: null }, kingStraight: { ...KING, straight: true, wind: true, crownHand: true }, kingHolds: { ...KING, hat: null, held: "crown" },
  floral: FLORAL, floralBare: { ...FLORAL, hat: null }, floralWind: { ...FLORAL, wind: true }, floralUp: { ...FLORAL, lift: true },
  queen: QUEEN, queenBare: { ...QUEEN, hat: null }, queenWind: { ...QUEEN, wind: true }, queenUp: { ...QUEEN, lift: true },
  child: CHILD, childUp: { ...CHILD, lift: true }, childBare: { ...CHILD, hat: null },
  tuba: band("tuba"), trumpet: band("trumpet", { skin: "t" }), clarinet: band("clarinet"), drum: band("drum", { skin: "t" }),
  riderA: man("E", { bottom: "e" }), riderB: man("e", { bottom: "E", skin: "t", long: true }),
  riderATie: man("E", { bottom: "e", tie: true }), riderBTie: man("e", { bottom: "E", skin: "t", long: true, tie: true }),
  bearer: man("E", { bottom: "e", cushion: true }),
  winner: man("z", { bottom: "z", belt: "k", skin: "t" }),
  folkA: man("w", { bottom: "l", folk: true }), folkB: woman("j", { folk: true, skin: "t", fold: "J" }), folkC: man("p", { folk: true, bottom: "a", skin: "t" }), folkD: woman("C", { folk: true, fold: "l", long: true }),
  boy: { kid: true, top: "n", bottom: "U", hair: "h", skin: "s", beat: true }, girl: { kid: true, top: "T", gown: "T", hair: "h", skin: "t", long: true },
  kid0: kidO(0), kid1: kidO(1), kid2: kidO(2), kid3: kidO(3),
  sweeperA: man("L", { bottom: "A", broom: true, hat: "straw" }), sweeperB: man("J", { bottom: "N", broom: true, skin: "t" }),
  seller: man("n", { bottom: "U", jug: true, skin: "t" }),
};
// overlays on a person's outlined grid (one pixel more each side)
const over = (o, f) => Array.from({ length: NF }, (_, k) => {
  const g = grid(W + 2, HH + 2), LL = o.kid ? 4 : 6, sit = k === SIT || k === SITFAN || k === SITFAN + 1 || k >= SITW;
  f(g, (sit ? SEAT - LL : HH - 2 * LL) + 1, k, LL);
  return out(g);
});
// A clear rain cape over the person o: only its edges, a hood round the head
// (closed over bare hair, open under a hat or a crown), the hem and a few
// streaks of light; the clothes, arms and instruments keep their colours.
const capeOf = (o) => over(o, (g, t, k, LL) => {
  const f = figure(o, k), t0 = t - 1, edge = (x, y, ch) => { if (((f[y] || "")[x] || ".") === ".") px(g, x + 1, y + 1, ch); }, both = (x, y) => { edge(x, y, "j"); edge(17 - x, y, "J"); };
  if (k === BOW || k === DEEP) {
    const on = (x, y) => ((f[y] || "")[x] || ".") !== "."; // round the back and the head, down to the hips
    for (let y = 0; y <= HH - LL + 1; y++) for (let x = -1; x <= W; x++) if (on(x - 1, y) || on(x + 1, y) || on(x, y + 1)) edge(x, y, x < 9 ? "j" : "J");
    return;
  }
  const left = [4, 3, 2, 2, 1, 1, 1, 0, 0];
  for (let i = 0; i < LL + 3; i++) both(left[i], t0 + i);
  for (let x = 1; x < 17; x++) if (x % 3) px(g, x + 1, t0 + LL + 3, "j");
  for (let y = t0 - 5; y < t0; y++) both(4, y);
  if (!o.hat) { for (let x = 6; x < 12; x++) edge(x, t0 - 7, "j"); both(5, t0 - 6); }
  for (const [x, y] of [[6, t0 + 2], [6, t0 + 3], [11, t0 + 4], [11, t0 + 5]]) if (y < t0 + LL) px(g, x + 1, y + 1, "j");
});
const shawlOf = (o) => over(o, (g, t0) => { hl(g, 5, 14, t0 + 1, "D"); hl(g, 6, 13, t0 + 2, "D"); hl(g, 7, 12, t0 + 3, "D"); hl(g, 9, 10, t0 + 4, "D"); hl(g, 5, 14, t0, "T"); });
const snowOf = (o) => over(o, (g, t0, k) => { // (bent forward: on the back)
  if (k === BOW || k === DEEP) { const b = bowHead(o, k === DEEP), x = k === DEEP ? 4 : 8; hl(g, x + 1, x + 3, b.back, "n"); hl(g, x + 1, x + 3, b.back + 1, "g"); return; }
  for (const x of [5, 6, 13, 14]) { px(g, x, t0, "n"); px(g, x, t0 - 1, "g"); } px(g, 7, t0, "n"); px(g, 12, t0, "n"); });

// the floats, 50 × 22: a skirt to the ground, a deck, a stepped stand at the
// back with its rail, the paper shape at the front
const DEER = [
  ".......C...C.C...C",
  ".......C.C.C.C.C.C",
  "........CC..C..CC.",
  ".........CCCCCC...",
  "..........aaaa....",
  "..........aaaaa...",
  "..........aakaaaa.",
  "..........aaaaaaak",
  "..........aaaLLL..",
  ".........aaaa.....",
  ".naaaaaaaaaaa.....",
  "naaaaaaaaaaaa.....",
  ".aaaaLLLLaaaa.....",
  ".aa.aa...aa.aa....",
  ".a...a...a...a....",
];
const SHELL = [
  ".....pp.pp.pp.....",
  "...ppppTppTpppp...",
  "..pTppTppppTppTp..",
  ".ppTppTppTppTppTp.",
  ".pppTpTppTppTpTpp.",
  "pppppTpTpTpTpTpppp",
  ".pppppTpTpTpTpppp.",
  "..ppppppTpTpppp...",
  "....pppppTppp.....",
  "......pppppp......",
  "....nnppppppnn....",
  "....nnnnnnnnnn....",
];
function floatArt(shape, wet, w = 50) {
  const g = grid(w, 22), S = shape === "deer" ? DEER : SHELL, FL = ["I", "n", "Y", "E", "U", "T"], big = w > 50;
  paste(g, S, w - (shape === "deer" ? 18 : 19), 15 - S.length);
  // the stand: two steps and the rail at the back
  const a = big ? 22 : 3, b = big ? 35 : 18, c = big ? 43 : 25;
  for (let y = 12; y <= 14; y++) hl(g, a, b, y, "e");
  hl(g, b + 1, c, 13, "U"); hl(g, b + 1, c, 14, "U");
  hl(g, a, b, 12, "H"); hl(g, b + 1, c, 13, "H");
  for (let y = 4; y <= 14; y++) px(g, 2, y, "M");
  px(g, 2, 3, "Y"); px(g, 1, 4, "Y"); px(g, 3, 4, "Y");
  // the deck and the skirt
  hl(g, 0, w - 1, 15, "H");
  for (let y = 16; y <= 21; y++) for (let x = 0; x < w; x++) px(g, x, y, Math.floor(x / 3) % 2 ? "D" : "T");
  for (let x = 0; x < w; x++) px(g, x, 21, x % 2 ? "D" : ".");
  // paper flowers and streamers; in rain they hang
  for (let i = 0; 1 + i * 4 < w - 4; i++) {
    const x = 1 + i * 4, y = (wet ? 18 : 16) + (i % 2), c = FL[i % FL.length];
    px(g, x, y, c); px(g, x + 1, y, c); px(g, x, y + 1, c); px(g, x + 1, y + 1, c);
    px(g, x + 3, 16 + (wet ? 2 : 0), FL[(i + 2) % 6]); px(g, x + 3, 17 + (wet ? 2 : 0), FL[(i + 2) % 6]);
    if (wet) { px(g, x, 16, c); px(g, x, 17, c); }
  }
    return out(g);
}
const FLOATS = { deer: floatArt("deer"), shell: floatArt("shell"), deerWet: floatArt("deer", true), shellWet: floatArt("shell", true), deer2: floatArt("deer", false, 62), shell2: floatArt("shell", false, 62), deer2Wet: floatArt("deer", true, 62), shell2Wet: floatArt("shell", true, 62) };
// a float under a tarpaulin
const TARP = (() => {
  const g = grid(50, 22);
  for (let y = 5; y <= 20; y++) { const s = y < 10 ? 10 - y : 0; hl(g, 2 + s * 2, 47 - s * 2, y, "z"); }
  for (const x of [10, 20, 31, 40]) line(g, x, 9, x - 3, 20, "N");
  hl(g, 2, 47, 15, "C"); hl(g, 12, 37, 5, "J");
  return out(g);
})();
// the shape carried on a board with a pole at each end (a storm)
const carried = (S) => { const g = grid(30, 24); paste(g, S, 6, 15 - S.length + 1); hl(g, 0, 29, 16, "A"); hl(g, 0, 29, 17, "a"); for (let y = 18; y < 24; y++) { px(g, 1, y, "A"); px(g, 28, y, "A"); } return out(g); };

// the stage, 52 × 32, and its arch: 0 bare, 1 its two ends still loose, 2 in flower, 3 wilted
function stageArt(f) {
  const g = grid(52, 32);
  for (let y = 27; y <= 31; y++) hl(g, 0, 43, y, "a");
  hl(g, 0, 43, 27, "L"); for (let x = 5; x < 43; x += 9) for (let y = 28; y <= 31; y++) px(g, x, y, "A");
  for (let y = 28; y <= 31; y++) hl(g, 44, 47, y, "l");
  hl(g, 44, 47, 28, "L"); hl(g, 48, 51, 30, "L"); hl(g, 48, 51, 31, "l");
  // the chair: a back wider and higher than a seated man's shoulders, a seat, two legs
  for (let y = 11; y <= 22; y++) { hl(g, 4, 5, y, "D"); hl(g, 18, 19, y, "D"); }
  for (let y = 10; y <= 12; y++) hl(g, 4, 19, y, y === 12 ? "Q" : "D");
  hl(g, 3, 20, 22, "D"); hl(g, 3, 20, 23, "Q");
  for (let y = 24; y <= 26; y++) { hl(g, 4, 5, y, "A"); hl(g, 18, 19, y, "A"); }
  if (f) {
    for (let y = 8; y <= 26; y++) { px(g, 1, y, "A"); px(g, 40, y, "A"); }
    {
      const C = f === 3 ? ["c", "l", "A", "c"] : ["I", "Y", "n", "E"], arc = (x) => Math.round(8 - 6 * Math.sin((Math.PI * (x - 1)) / 39));
      if (f === 1) for (let x = 1; x <= 40; x++) px(g, x, arc(x), "A"); // bare wood, dressed only in the middle
      for (let x = f === 1 ? 14 : 1; x <= (f === 1 ? 27 : 40); x++) { const y = arc(x), c = C[(x >> 1) % 4]; px(g, x, y, "e"); px(g, x, y + 1, c); if (x % 4 < 2) px(g, x, y - 1 < 0 ? 0 : y - 1, c); if (f === 3 && x % 5 === 0) { px(g, x, y + 2, "A"); px(g, x, y + 3, "c"); } }
      if (f === 1) for (const m of [0, 1]) { // the string's two ends sag from there and hang beside the posts until they are tied
        const at = (x, y, c) => { const X = m ? 41 - x : x; px(g, X, y, "e"); px(g, X + (y % 2 ? 1 : -1), y, c); };
        for (let x = 13; x > 4; x--) at(x, 3 + Math.round((13 - x) * 0.7), C[(x >> 1) % 4]);
        for (let y = 9; y <= 17; y++) at(4, y, C[(y >> 1) % 4]);
      }
      for (let y = f === 1 ? 20 : 10; y <= 24; y += 4) for (const x of [1, 40]) { const c = C[(y >> 2) % 4]; px(g, x - 1, y, c); px(g, x + 1, y, c); px(g, x, y + (f === 3 ? 2 : 0), c); }
    }
  }
  return out(g);
}
const STAGE = [0, 1, 2, 3].map(stageArt);
// the crown alone (set on a head, or left lying), a book on a ribbon, confetti, a paper coil, notes, a fan, a flower, a gull
const CROWN = [["Y....Y....Y", "Y....Y....Y", "YY..YYY..YY", "YYYYYYYYYYY", "GGGGGGGGGGG"]]; // wide gaps, for a gull to look through
const BOOK = [["..nnn.nnn..", ".nnnnqnnnn.", ".nnnnqnnnn.", "UnnnnqnnnnU", "UnnnnqnnnnU", "UUUUUDUUUUU", ".....D.....", "....DD.....", "....D.D....", ".....D....."]]; // open, its ribbon hanging below
// the stepped stand, 28 x 17, as on the floats: a rail's post, two steps, a skirt with paper flowers
const STEPS = (() => {
  const g = grid(28, 17), C = ["I", "n", "Y", "E", "U", "T"];
  for (let y = 1; y <= 16; y++) px(g, 2, y, "M");
  px(g, 2, 0, "Y"); px(g, 1, 1, "Y"); px(g, 3, 1, "Y");
  for (let x = 3; x <= 26; x++) for (let y = x < 18 ? 11 : 14; y <= 16; y++) px(g, x, y, y === (x < 18 ? 11 : 14) ? "H" : Math.floor(x / 3) % 2 ? "D" : "T");
  for (let i = 0; i < 4; i++) for (const [x, y] of [[4 + i * 4, 13 + (i % 2)], [5 + i * 4, 13 + (i % 2)]]) { px(g, x, y, C[i]); px(g, x, y + 1, C[i]); }
  return out(g);
})();
const PAPER = [["IY", "IY"], ["UU", "nn"], ["ee", "EE"]];
const COIL = [["..TT....", ".T..T...", ".T.TT...", "..T....."], ["TT......", "..T..T..", "...TT.T.", "......T."], ["........", "U..U..U.", ".UU.UU.U", "........"]];
const NOTE = [["...H.", "...HH", "...H.", ".HHH.", "HHHH.", ".HH.."]];
const FANART = [[".IYI.", "IYIYI", ".IYI.", "..A..", "..A.."]];
const FLOWER = [[".I.", "IYI", ".I."]];
const DUSTER = [["....c.C.", "..cCCqC.", "AAcCqCCC", "..cCCCq.", "....C.c."]];
// umbrellas: the cloth's outline, and a shaft one cell thin; the big one is
// held by two between them, the small one beside the head
function umbrellaArt(w, shaft, h) {
  const g = grid(w, h), m = (w - 1) / 2;
  for (let y = 0; y < 6; y++) {
    const s = y === 5 ? m : Math.round(m * Math.sqrt(1 - ((5 - y) / 5.6) ** 2));
    for (let x = Math.round(m - s); x <= Math.round(m + s); x++) px(g, x, y, Math.abs(Math.floor((x - m) / 5)) % 2 ? "J" : "U");
    px(g, Math.round(m - s), y, "N"); px(g, Math.round(m + s), y, "N");
    if (!y) hl(g, Math.round(m - s), Math.round(m + s), y, "N");
    if (y === 5) for (let x = 0; x < w; x++) px(g, x, y, x % 5 === 2 ? "." : "N");
  }
  for (let y = 5; y < h; y++) px(g, shaft, y, "a");
  return out(g);
}
// swept paper, f = 0 … 7 (a few pieces to a mound), its left end at the
// broom; 8: the whole heap. Loose scraps with a ragged edge, no two alike
function heapArt(f) {
  const big = f === 8, w = 24, g = grid(w, 10), C = ["I", "n", "U", "Y", "e", "n", "E", "T"], span = big ? 24 : 4 + Math.round(f * 1.2), tall = big ? 9 : 1 + f * 0.75;
  for (let i = 0, k = 0; i < (big ? 150 : 3 + f * 9); i++) {
    const u = (i * 0.61803 + 0.21) % 1, v = (i * 0.75488 + 0.13) % 1, x = Math.round(u * (span - 3)), top = tall * Math.sin(Math.PI * (0.12 + 0.76 * u)) * (0.72 + 0.28 * ((i * 7) % 5) / 4), y = 9 - Math.round(v * top), c = C[k++ % 8];
    if (i % 3 === 0) { px(g, x, y, c); px(g, x + 1, y, c); px(g, x + 2, y, c); }
    else if (i % 3 === 1) { px(g, x, y, c); px(g, x, y - 1, c); px(g, x + 1, y, c); }
    else { px(g, x, y, c); px(g, x + 1, y - 1, c); px(g, x + 1, y, c); }
  }
  for (let y = 0; y < 9; y++) for (let x = 0; x < w; x++) if (g[y][x] !== "." && g[y + 1][x] === ".") px(g, x, y + 1, C[(x * 3 + y) % 8]); // nothing floats
  return out(g);
}
const GULL = [
  ["......nnk...", "......nnEE..", ".....nnn....", "zznnnnnn....", ".zzzzznn....", "...nnnn.....", "....E.E....."],
  ["............", "............", "............", "zznnnnnnnn..", ".zzzzznnnnk.", "...nnnn.nnE.", "....E.E...E."],
  ["......nnk...", "......nnEE..", ".....nnn....", "zznnnnnn....", ".zzzzznn....", "...nnnn.....", "...E...E...."],
  ["............", "............", "zznnnnn.....", ".zzzznnnn...", "..nnnnnnnnn.", "....nnnnnkEE", "....E.E.nnn."], // its head down behind the crown
];
const ARCH = STAGE[2].slice(0, 27);

const A = (frames, o = {}) => ({ frames, pal: MZ_PAL, ...o });
// whose shape each clear cape is cut to
const CAPES = { capeQueen: "queen", capeFloral: "floral", capeChild: "child", capeTuba: "tuba", capeTrumpet: "trumpet", capeClarinet: "clarinet", capeDrum: "drum", capeRider: "riderB", capeBoy: "boy", capeGirl: "girl" };
const capeFor = (key) => Object.keys(CAPES).find((k) => key.startsWith(k.slice(4).toLowerCase()));
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, o]) => [k, A(person(o))])),
  ...Object.fromEntries(Object.entries(CAPES).map(([k, who]) => [k, A(capeOf(PEOPLE[who]), { ring: false })])),
  shawl: A(shawlOf({}), { ring: false }), snow: A(snowOf({}), { ring: false }), snowKid: A(snowOf({ kid: true }), { ring: false }),
  floatDeer: A([FLOATS.deer]), floatShell: A([FLOATS.shell]), floatDeerWet: A([FLOATS.deerWet]), floatShellWet: A([FLOATS.shellWet]),
  floatDeer2: A([FLOATS.deer2]), floatShell2: A([FLOATS.shell2]), floatDeer2Wet: A([FLOATS.deer2Wet]), floatShell2Wet: A([FLOATS.shell2Wet]),
  tarp: A([TARP]), steps: A([STEPS]), carryDeer: A([carried(DEER)]), carryShell: A([carried(SHELL)]), arch: A([ARCH]),
  stage: A(STAGE), crown: A(CROWN, { ring: false }), setKing: A(setterArt("king")), setFloral: A(setterArt("floral")), setQueen: A(setterArt("queen")), book: A(BOOK), duster: A(DUSTER),
  umbrella: A([umbrellaArt(29, 14, 18)], { ring: false }), umbrella1: A([umbrellaArt(19, 13, 13)], { ring: false }), heap: A(Array.from({ length: 9 }, (_, f) => heapArt(f))), paper: A(PAPER), coil: A(COIL), note: A(NOTE), fan: A(FANART), flower: A(FLOWER), gull: A(GULL),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// per day (Thursday … Shrove Tuesday) and cell (the small hours, dawn,
// morning, afternoon, dusk, night); a list: the first, then every later one
const E = "promenade-empty", SW = "sweepers", BU = "building", BW = "band-walk", FR = "floats-ready", PA = "parade", CH = "children";
const TABLE = [
  [E, E, BU, BW, BW, ["crown-king", BW]],
  [E, SW, BU, BW, BW, ["crown-flowers", BW]],
  [E, SW, BU, BW, BW, ["crown-queen", "bay-night"]],
  [E, SW, FR, PA, PA, BW],
  [E, SW, CH, CH, BW, BW],
  [E, SW, FR, PA, [PA, "last-tune"], E],
];
const dayOf = (ctx) => Math.max(0, Math.min(5, ctx.dayIndex | 0));
const sceneOf = (ctx) => [].concat(TABLE[dayOf(ctx)][cell(ctx)]);
// who has been crowned by now
function crowned(ctx) {
  const d = dayOf(ctx), night = cell(ctx) === 5;
  return { king: d > 0 || night, floral: d > 1 || (d === 1 && night), queen: d > 2 || (d === 2 && night), child: d >= 3 };
}
// paper on the road, by the part of the day alone: none on Thursday before
// the evening (there once the King is crowned); else there in the small
// hours, gone once swept, back with the day's first banda or parade (on
// Monday the banda comes at dusk)
function paperOn(ctx, st = {}) {
  const d = dayOf(ctx), c = cell(ctx);
  if (d === 0) return c === 5 && !!(st.paper || st["seen0-5"]);
  return c === 0 || (c === 1 && !st.swept) || c >= (d === 4 ? 4 : 3);
}
function planOf(ctx, st = {}) {
  const list = sceneOf(ctx), c = cell(ctx), d = dayOf(ctx), f = ctx.family;
  const key = `seen${d}-${c}`, now = list[st[key] ? list.length - 1 : 0];
  return {
    day: d, cell: c, key, now, shape: d === 5 ? "shell" : "deer", crowned: crowned(ctx), paper: paperOn(ctx, st),
    storm: f === "storm", rain: f === "rain", fog: f === "fog", wind: windOf(ctx) === 2, hot: ctx.band === "hot",
    cold: f === "snow" || ctx.band === "freezing" || ctx.band === "cold", snow: f === "snow",
    stage: d < 4 ? !(d === 0 && c < 2) : d === 4, lamps: c >= 4 || c === 0 || f === "fog",
    swept: c === 1 && !!st.swept,
    arch: now === BU ? (d === 0 ? 1 : 3) : 2,
  };
}

// ---- the scene's ground: the sea, its wall and the road, lamps, paper
const roadAt = (u) => Math.round(2 + 6 * Math.sin(Math.PI * u)); // the road's depth (px) along the card
function groundHtml(w, h, d) {
  const n = Math.max(20, Math.round(w / 2)), rows = h / 2, sea = grid(n, rows), wall = grid(n, rows), snow = grid(n, rows);
  const gone = (u) => d.swept > u || d.sweptR < u; // swept from the left and from the right
  for (let x = 0; x < n; x++) {
    const base = rows - 1 - Math.round(roadAt(x / n) / 2), top = base - 5;
    for (let y = base + 1; y < rows; y++) px(wall, x, y, y === base + 1 ? "c" : "L"); // the road
    for (let y = top; y <= base; y++) px(wall, x, y, y === top ? "w" : (x % 7 === 0 ? "z" : "q"));
    if (d.snow && !gone(x / n)) { px(snow, x, top - 2, "n"); px(snow, x, top - 1, "n"); if (x % 9 > 3) px(snow, x, top - 3, "n"); px(snow, x, top, "g"); } // on the wall's top, until it is swept
    if (!d.fog) for (let y = top - 7; y < top; y++) px(sea, x, y, y === top - 7 ? "J" : "U");
  }
  if (!d.fog) for (let i = 0; i * 13 < n; i++) for (const [k, off] of [[0, 2], [1, 6]]) {
    const x = i * 13 + off + (k ? 5 : 0), y = rows - 1 - Math.round(roadAt(x / n) / 2) - 5 - 5 + k * 3, len = d.storm ? 8 : 4;
    for (let j = 0; j < len; j++) px(sea, x + j, y - (d.storm && j > 1 && j < 6 ? 1 : 0), "n");
  }
  const pic = (g, op, extra = "") => { const p = paint([out(g)], 2, false, MZ_PAL); return `<img alt="" src="${p.url}" width="${p.w}" height="${p.h}" style="${PIXEL_IMG};opacity:${op}${extra}">`; };
  let html = pic(sea, d.night ? 0.6 : 0.38) + pic(wall, 0.55) + (d.snow ? pic(snow, 0.95) : "");
  // lamps along the wall, their light on the water at night
  for (const u of [0.18, 0.5, 0.82]) {
    const x = Math.round(w * u), foot = h - roadAt(u) - 6;
    html += `<div style="position:absolute;left:${x}px;top:${foot - 30}px;width:2px;height:30px;background:#3a4260;opacity:.6"></div><div data-lamp style="position:absolute;left:${x - 3}px;top:${foot - 36}px;width:8px;height:7px;border-radius:3px;background:${d.lamps ? "#ffe9a0" : "#9aa0ad"};box-shadow:0 0 0 1px #3a4260"></div>`;
    if (d.lamps) {
      html += steadyGlowHtml(34, x + 1, foot - 32, { opacity: 0.6 });
      if (!d.fog) for (let i = 0; i < 4; i++) html += `<div style="position:absolute;left:${x - 5 + (i % 2) * 5}px;top:${foot - 22 + i * 3}px;width:${9 - i}px;height:2px;background:#ffe9a0;opacity:.8"></div>`;
    }
  }
  if (d.arcade) { // a seafront building's arcade
    let svg = "";
    const step = 56, H2 = 58;
    for (let x = 0; x < w; x += step) svg += `<path d="M${x} ${h - 6}V${h - H2}h${step}v${H2 - 6}h-5V${h - 38}q-${(step - 10) / 2} -20 -${step - 10} 0V${h - 6}z" fill="#d9a77a" fill-opacity=".45" stroke="#7a4a30" stroke-width="1.5"/>`;
    html += `<svg data-arcade width="${w}" height="${h}" style="position:absolute;left:0;top:0">${svg}</svg>`;
  }
  if (d.tarps) for (const x of [150, 42]) html += frameHtml(sprites().tarp, 0, w - x - sprites().tarp.w / 2, h - sprites().tarp.h, { attrs: "data-tarp" }); // the empty floats, covered, at the promenade's end
  if (d.paper) {
    const C = ["#f39bbb", "#ffcf2e", "#4a7fd0", "#2faa6c", "#f28c28"], count = 18 + d.day * 8;
    for (let i = 0; i < count; i++) {
      const u = (d.margin + ((i * 0.61803 + 0.07) % 1) * (w - 2 * d.margin)) / w;
      if (gone(u)) continue;
      html += `<div data-paper style="position:absolute;left:${Math.round(u * (w - 4))}px;top:${h - 3 - ((i * 5) % Math.max(3, roadAt(u)))}px;width:3px;height:3px;background:${C[i % 5]}"></div>`;
    }
    // a few pieces lie on the wall's top, one where the gull pecks
    for (const [i, x] of [0.27 * w, PECK * w + 9, PECK * w + 14, 0.74 * w].entries()) if (!gone(x / w)) html += `<div data-paper="wall" style="position:absolute;left:${Math.round(x)}px;top:${h - 15 - roadAt(x / w)}px;width:3px;height:3px;background:${C[(i * 2) % 5]}"></div>`;
  }
  if (d.heap) html += frameHtml(sprites().heap, 8, d.heap * w - sprites().heap.w / 2, h - sprites().heap.h + 1, { attrs: "data-swept-heap" });
  return html;
}
const GROUND_H = 64, WALL = 9, PECK = 0.5, HEAP = 0.62; // parts of the road's length: where the gull pecks, where the heap ends up
function groundOn(X, c) {
  const { run, P } = X, old = X.W.ground;
  const data = { el: c.el, paper: P.paper, swept: 0, sweptR: 1, margin: P.now === SW ? 40 : 2, heap: P.now === SW && P.swept ? HEAP : 0, day: P.day, fog: P.fog, storm: P.storm, arcade: P.storm, tarps: P.storm && X.wide && (P.now === PA || P.now === BW), snow: P.snow, lamps: P.lamps, night: P.cell === 0 || P.cell === 5 };
  if (propLive(old) && old.data.el === c.el) { propSet(run, old, data, false); return old; }
  return (X.W.ground = run.decorate({
    id: "mz-promenade", zone: "top", h: GROUND_H, inset: 2, sink: 1, data,
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw: (box) => { box.el.innerHTML = groundHtml(box.w, box.h, box.data); },
    grow: (box) => fadeIn(box, 900),
  }));
}
function stageOn(X, c, f) {
  const { run, S } = X, old = X.W.stage;
  if (propLive(old) && old.data.el === c.el) { if (old.data.f !== f) fadeFrame(run, old, f, 900); return old; }
  return (X.W.stage = run.decorate({
    id: "mz-stage", zone: "top-left", w: S.stage.w, h: S.stage.h, inset: 4, sink: 0, slide: false, data: { el: c.el, f },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw: (box) => { box.el.innerHTML = frameHtml(S.stage, box.data.f, 0, 0, { attrs: "data-stage", style: "opacity:.82;" }); },
    grow: (box) => fadeIn(box, 900),
  }));
}

// ---- people and things as actors
function actor(X, C, key, name, o = {}) {
  const { run, S, P } = X, a = C.actor(S[key], name || key), who = PEOPLE[key];
  a.el.dataset.who = key;
  C.pose(a, o.frame != null ? o.frame : STAND, o.d || 1);
  if (who && !o.inside) {
    const court = /^(queen|floral|child|rider)/.test(key), isBand = !!who.play, sheet = (sp, cls) => C.wear(a, sp, cls);
    if (P.rain && (court || isBand || /^(boy|girl)$/.test(key))) sheet(S[capeFor(key)], "cape");
    if (P.cold && (key.startsWith("queen") || key.startsWith("floral") || key.startsWith("child"))) sheet(S.shawl, "shawl");
    if (P.snow) sheet(who.kid ? S.snowKid : S.snow, "snow");
    if (isBand && X.ctx.band === "freezing") follow(run, a.el, breather(run, [8, who.play === "tuba" ? 16 : 14], { every: 1100, puff: { n: 5, spread: 9, colour: "#cfe0f2" } }), 150);
  }
  return a;
}
const put = (C, a, x, y, d) => { C.place(a, x, y, d); a.el.style.opacity = "1"; };
// fade in where it stands (with the scene)
const show = (C, a, x, y, d = 1, ms = 500) => { C.place(a, x, y, d); return C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms); };
const hide = (C, list, ms = 700) => Promise.all(list.map((a) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms)));
// From x0 to x1 in ms, after delay, fading in and out at the two ends. The
// delay belongs to the animation, not to a wait of its own: those who set out
// in one call keep the distance between them to the last step.
async function along(C, a, x0, x1, y, ms, delay = 0) {
  C.place(a, x0, y);
  a.el.style.opacity = "0";
  const f = Math.min(0.3, 500 / ms);
  C.move(a.el, [{ opacity: 0 }, { opacity: 1, offset: f }, { opacity: 1, offset: 1 - f }, { opacity: 0 }], ms, "linear", delay);
  if (!(await C.move(a.el, [C.at(a, x0, y), C.at(a, x1, y)], ms, "linear", delay))) return false;
  C.place(a, x1, y);
  return true;
}
// the same on foot (with footprints in snow)
function cross(X, C, a, x0, x1, y, speed, delay = 0) {
  const d = x1 >= x0 ? 1 : -1, ms = (Math.abs(x1 - x0) / speed) * 1000;
  C.pose(a, -1, d);
  if (X.c) X.run.later(delay, () => { if (!C.halted && !C.done) footsteps(X.run, X.c, x0, x1, ms, a.cycle / 2, d, () => C.halted); });
  return along(C, a, x0, x1, y, ms, delay);
}
// walk to (x, y) from where it is (steps up a stage too)
async function go(C, a, x, y, ms, frame = STAND, d = x > a.x ? 1 : x < a.x ? -1 : a.d) {
  C.pose(a, -1, d);
  if (!(await C.move(a.el, [C.at(a, a.x, a.y), C.at(a, x, y)], ms))) return false;
  C.place(a, x, y, d);
  C.pose(a, frame, d);
  return true;
}
// the tune: notes rise from the banda while it plays
async function notes(X, C, list, ms = 900) {
  let i = 0;
  while (!C.halted && !C.done && !X.run.dead) {
    const a = list[i++ % list.length];
    if (a && shown(a.el)) rise(X.run, a.el, X.S.note, a.w / 2 + 8, 6, { up: 16, ms: 1300 });
    if (!(await C.wait(ms))) return;
  }
}
// paper thrown up from (x, y)
function shower(X, C, x, y, n = 8) {
  for (let i = 0; i < n; i++) {
    const dx = (Math.random() - 0.5) * 60 - (X.P.wind ? 40 : 0);
    C.toss(X.S.paper, i % 3, { x, y }, { x: x + dx, y: X.y - 2 }, 24 + Math.random() * 20, 900 + Math.random() * 700, { attrs: "data-confetti" });
  }
}

// ---- where it plays
function place(run, W) {
  const had = W.card && DECOR.forPass(run.owner).find((k) => k.el === W.card);
  if (had) return { c: had, wide: had.width >= 300 };
  const all = DECOR.forPass(run.owner).filter((c) => c.room >= 60 && c.width >= 180 && c.top > 0 && c.top < innerHeight * 0.9);
  const most = Math.max(0, ...all.map((k) => k.width)), wide = all.filter((k) => k.width >= most * 0.9);
  // the one with the least drawn above it (the road and its sea stand there)
  const c = blankFirst(wide.sort((p, q) => inkCost(p, p.left, p.width, 56) - inkCost(q, q.left, q.width, 56) || p.top - q.top), { w: Math.round(most * 0.9), up: 56 })[0];
  return c ? { c, wide: c.width >= 300 } : null;
}

// ---- the banda and the parades
const BAND = ["tuba", "trumpet", "clarinet", "drum"]; // the tambora last
const BANDA = { name: "band" };
function wallFolk(X, C, spots, pairs = [0.4, 0.86]) {
  if (X.P.rain) return [0, 2].flatMap((i) => pair(X, C, [spots[i][0], spots[i + 1][0]], pairs[i / 2]));
  return spots.map(([key, u]) => {
    const a = actor(X, C, key, "folk");
    show(C, a, X.l + u * X.w, X.y - roadAt(u) - WALL, 1, 800);
    return a;
  });
}
const PAIR = 18; // px from the shaft to each of them
// rain: two stand on the wall under one umbrella, a hand of each on its shaft
function pair(X, C, keys, u) {
  const x = X.l + u * X.w, y = X.y - roadAt(u) - WALL, um = actor(X, C, "umbrella", "umbrella", { frame: 0 });
  show(C, um, x, y - 20, 1, 800);
  return keys.map((key, i) => {
    const a = actor(X, C, key, "folk", { frame: PAIRTAP });
    a.under = um;
    show(C, a, x + (i ? PAIR : -PAIR), y, i ? -1 : 1, 800);
    return a;
  });
}
const folkGone = (C, folk) => hide(C, [...folk, ...new Set(folk.map((a) => a.under).filter(Boolean))]);
// people on the wall answer: clapping, waving, or (rain) tapping a foot
async function cheer(X, C, list, how) {
  let n = 0;
  while (!C.halted && !C.done && !X.run.dead) {
    n++;
    list.forEach((a, i) => {
      if (a.busy) return;
      const m = (n + i) % 2;
      C.pose(a, (a.under ? (how === "wave" ? PAIRWAVE : PAIRTAP) : how === "wave" ? WAVE : CLAP) + m, a.d);
    });
    if (!(await C.wait(420))) return;
  }
}
async function bandWalk(X, C) {
  const { P } = X, arcade = P.storm, speed = Math.max(34, (X.w + 220) / (arcade ? 11 : 13));
  const folk = X.wide ? wallFolk(X, C, [["folkA", 0.36], ["folkB", 0.55], ["folkC", 0.72], ["folkD", 0.9]]) : [];
  if (P.hot && X.wide) for (const u of [0.45, 0.8]) show(C, actor(X, C, "seller", "seller"), X.l + u * X.w, X.y - roadAt(u) - WALL);
  const M = BAND.map((k) => actor(X, C, k, BANDA.name)), boy = actor(X, C, "boy", "boy");
  cheer(X, C, folk, "clap");
  notes(X, C, M, 700);
  const gap = (34 / speed) * 1000;
  await Promise.all([...M, boy].map((a, i) => cross(X, C, a, X.x0, X.x1, X.y, speed, i * gap))); // the boy behind the drummer copies his arm
  await folkGone(C, folk);
}

// a float and those who ride it, as one thing crossing
const DECK = 14, STEP = 20;
const floatKey = (P, n = "") => `float${P.shape === "deer" ? "Deer" : "Shell"}${n}${P.rain ? "Wet" : ""}`;
function floatOn(X, C, who, n = "") {
  const { P, S } = X, f = actor(X, C, floatKey(P, n), "float", { frame: 0 });
  const riders = who.map(([key, dx, up]) => {
    const a = actor(X, C, key, key.replace(/Wind|Bare/, ""), { frame: /^rider/.test(key) ? WAVE : WAVE });
    if (P.hot) run_fan(X, a);
    return { a, dx, up };
  });
  if (P.snow) f.el.dataset.snow = "";
  return { f, riders, S };
}
// a paper fan in the hand, waved
const run_fan = (X, a) => {
  const f = wearFrame(a.el, X.S.fan, 0, 22, "fan");
  X.run.fx(f, [{ transform: "rotate(-28deg)" }, { transform: "rotate(28deg)" }], { duration: 420, direction: "alternate", iterations: Infinity });
};
// A float rolls in from outside: from the screen's edge where the card lies
// at it, else out from behind the card's own end, and off the same way.
// delay: when its middle would pass X.x0.
const edges = (X, half) => {
  const l = !X.c || X.c.left < 24 ? 0 : X.c.left, end = X.c ? X.c.left + X.c.width : innerWidth, r = end > innerWidth - 24 ? innerWidth : end;
  return { l, r, x0: l - half - 4, x1: r + half + 4 };
};
function slide(X, C, a, x0, x1, y, ms, delay, E) {
  C.place(a, x0, y);
  a.el.style.opacity = "1";
  if (E.l > 0 || E.r < innerWidth) { // what lies beyond the card's two ends is not seen: they move in a lane as wide as the card
    if (!X.lane) {
      const el = (X.lane = document.createElement("div"));
      el.dataset.lane = "";
      el.style.cssText = `position:absolute;left:0;top:0;width:100vw;height:100vh;pointer-events:none;clip-path:inset(0px ${Math.max(0, innerWidth - E.r)}px 0px ${E.l}px)`;
      X.run.stage.insertBefore(el, a.el);
    }
    if (a.el.parentNode !== X.lane) X.lane.appendChild(a.el);
  }
  return C.move(a.el, [C.at(a, x0, y), C.at(a, x1, y)], ms, "linear", delay);
}
async function roll(X, C, F, speed, delay) {
  const E = edges(X, F.f.w / 2), ms = ((E.x1 - E.x0) / speed) * 1000, d0 = Math.max(0, delay - ((X.x0 - E.x0) / speed) * 1000);
  const jobs = [slide(X, C, F.f, E.x0, E.x1, X.y, ms, d0, E)];
  for (const r of F.riders) {
    C.pose(r.a, WAVE, 1);
    const key = r.a.el.dataset.who;
    C.cycle(r.a, /^child/.test(key) ? CROWNHOLD : WAVE, /^child/.test(key) ? 1 : 2, 900);
    jobs.push(slide(X, C, r.a, E.x0 + r.dx, E.x1 + r.dx, X.y - r.up, ms, d0, E));
  }
  await Promise.all(jobs);
}
const withWind = (P, key) => (P.wind && /^(queen|floral)$/.test(key) ? `${key}Wind` : key);
async function coils(X, C, F, folk) {
  let i = 0;
  while (!C.halted && !C.done && !X.run.dead) {
    if (!(await C.wait(1100))) return;
    const pos = actorAt(F.f.el);
    if (!pos || !shown(F.f.el) || pos.x < X.l || pos.x > X.x1 - 20) continue;
    const near = folk.filter((a) => shown(a.el) && !a.busy && Math.abs(a.x - pos.x) < 130);
    if (!near.length) continue;
    const a = near[i++ % near.length], from = { x: a.x + 8, y: a.y - 22 };
    a.busy = true;
    if (a.under) C.pose(a, PAIRWAVE + 1); else C.pose(a, UP, pos.x < a.x ? -1 : 1);
    const to = X.P.wind ? { x: from.x - 70, y: X.y - 40 } : { x: pos.x + 30 + (Math.random() - 0.5) * 30, y: X.y - 4 };
    (async () => {
      if (!(await C.toss(X.S.coil, 0, from, { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - 8 }, 14, 450, { attrs: "data-coil" }))) return;
      await C.toss(X.S.coil, 1, { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - 8 }, to, 6, 600, { attrs: "data-coil" });
    })();
    if (!(await C.wait(500))) return;
    a.busy = false;
  }
}
// a card too narrow for two floats: the banda, the boy, and one float with the Queen
async function smallParade(X, C) {
  const { P } = X, speed = Math.max(34, (X.w + 380) / 17), ms = (p) => (p / speed) * 1000;
  const M = BAND.map((k) => actor(X, C, k, BANDA.name)), boy = actor(X, C, "boy", "boy"), F = floatOn(X, C, [[withWind(P, "queen"), -26, STEP]]);
  notes(X, C, M, 700);
  await Promise.all([...[...M, boy].map((a, i) => cross(X, C, a, X.x0, X.x1, X.y, speed, ms(34 * i))), roll(X, C, F, speed, ms(34 * 5 + 40))]);
}
async function parade(X, C) {
  const { P, S, run } = X, speed = Math.max(32, (X.w + 565) / 27), ms = (px0) => (px0 / speed) * 1000;
  if (!X.wide) return smallParade(X, C);
  const from = P.stage ? 130 : 20, along1 = (v) => (from + v * (X.w - from)) / X.w; // the people stand clear of the stage
  const folk = wallFolk(X, C, [["folkA", along1(0.13)], ["folkB", along1(0.31)], ["folkC", along1(0.66)], ["folkD", along1(0.91)]], [along1(0.2), along1(0.8)]);
  const kid = actor(X, C, "girl", "kid"), boy = actor(X, C, "boy", "boy");
  kid.d = -1; C.pose(kid, STAND, -1);
  const shakeX = X.l + along1(0.46) * X.w, shakeY = X.y - 8;
  show(C, kid, shakeX, shakeY, -1, 800);
  show(C, boy, X.l + from - 4, X.y - 7, 1, 800); // on the road, by the steps
  const seller = P.hot ? actor(X, C, "seller", "seller") : null;
  const F1 = floatOn(X, C, [[withWind(P, "queen"), -26, STEP]]);
  const F2 = floatOn(X, C, [["riderA", -50, DECK], ["riderB", -28, DECK], [withWind(P, "floral"), -4, STEP], ["child", 20, STEP - 2]], "2");
  const king = actor(X, C, P.wind ? "kingStraight" : "king", "king");
  if (P.hot) run_fan(X, king);
  const M = BAND.map((k) => actor(X, C, k, BANDA.name));
  cheer(X, C, folk, "wave");
  notes(X, C, M, 700);
  const jobs = M.map((a, i) => cross(X, C, a, X.x0, X.x1, X.y, speed, ms(34 * i)));
  if (seller) jobs.push(cross(X, C, seller, X.x0 + 44, X.x1, X.y - 2, speed)); // ahead of the banda, clear of the floats
  const lead1 = 34 * 4 + (P.rain ? 106 : 30), lead2 = lead1 + 275, d1 = ms(lead1), d2 = ms(lead2);
  jobs.push(roll(X, C, F1, speed, d1), roll(X, C, F2, speed, d2));
  coils(X, C, F1, folk);
  coils(X, C, F2, folk);
  // the King climbs down from the first float and walks behind it
  jobs.push((async () => {
    const E = edges(X, F1.f.w / 2), d0 = Math.max(0, d1 - ms(X.x0 - E.x0)), k0 = E.x0 - 44, x1 = X.x0 - 44 + speed * 1.6;
    if (!(await slide(X, C, king, k0, x1, X.y - DECK, ms(x1 - k0), d0, E))) return;
    C.place(king, x1, X.y - DECK);
    const x2 = x1 + speed * 0.9 - 26; // down in two steps, the float going on ahead
    if (!(await C.move(king.el, [C.at(king, x1, X.y - DECK), C.at(king, x1 + 2, X.y - 8), C.at(king, x2, X.y)], 900, "steps(6)"))) return;
    C.place(king, x2, X.y);
    const meet = shakeX - 31;
    C.pose(king, -1, 1);
    if (meet > x2 && !(await C.walk(king, { c: X.c, x0: x2, x1: meet, y: X.y }, meet, speed))) return;
    kid.busy = true;
    C.pose(king, OUT, 1);
    C.pose(kid, OUT, -1);
    bob(run, kid, [0, -3, 0, -3, 0], 1200);
    bob(run, king, [0, 3, 0, 3, 0], 1200);
    if (!(await C.wait(1700))) return;
    C.pose(kid, STAND, -1);
    // bowing left and right on the way out
    const mid = meet + (X.x1 - meet) * 0.5, g = { c: X.c, x0: meet, x1: X.x1, y: X.y };
    if (!(await C.walk(king, g, mid, speed * 1.2))) return;
    for (const d of [-1, 1]) { C.pose(king, P.wind ? STAND : BOW, d); if (!(await C.wait(350))) return; }
    X.run.later(Math.max(100, ((X.x1 - mid) / speed) * 800), () => { if (!C.halted && !C.done) C.move(king.el, [{ opacity: 1 }, { opacity: 0 }], 500); });
    if (!(await C.walk(king, g, X.x1, speed * 1.1))) return;
    await hide(C, [king], 200);
  })());
  if (P.rain) jobs.push(flowerBack(X, C, F1, speed, ms(lead1 - 106)));
  // the girl (from where she shook his hand), the boy (down from the wall) and
  // two more children fall in behind the last float as it has passed them
  const rear = lead2 + 64;
  const fallIn = async (a, lead) => {
    const delay = ms(lead + a.x - X.x0), t = ms(X.x1 - a.x);
    X.run.later(delay, () => {
      if (C.halted || C.done) return;
      a.busy = true;
      C.pose(a, -1, 1);
      C.move(a.el, [{ opacity: 1 }, { opacity: 1, offset: Math.max(0, 1 - 500 / t) }, { opacity: 0 }], t);
    });
    const down = Math.min(0.5, 400 / t);
    return C.move(a.el, [C.at(a, a.x, a.y), { ...C.at(a, a.x + (X.x1 - a.x) * down, X.y), offset: down }, C.at(a, X.x1, X.y)], t, "linear", delay);
  };
  jobs.push(fallIn(kid, rear + 30), fallIn(boy, rear + 62));
  ["kid2", "kid1"].forEach((k, i) => jobs.push(cross(X, C, actor(X, C, k, "follower"), X.x0, X.x1, X.y, speed, ms(rear + 94 + i * 32))));
  await Promise.all(jobs);
  await folkGone(C, folk);
}
// rain: a paper flower falls off the skirt's front; a rider who walks between
// the drummer and the float waits for it, picks it up and sticks it back on
// (the float's centre is 106 px behind him, its front 54)
async function flowerBack(X, C, F, speed, delay) {
  const { S, run } = X, r = actor(X, C, "riderA", "fixer"), stop = X.x0 + X.w * 0.4, t = ((stop - X.x0) / speed) * 1000;
  const on = () => wearFrame(F.f.el, S.flower, 90, 32, "flower");
  let fl = on();
  C.place(r, X.x0, X.y, 1);
  r.el.style.opacity = "0";
  C.pose(r, -1, 1);
  C.move(r.el, [{ opacity: 0 }, { opacity: 1 }], 500, "linear", delay);
  const walk = C.move(r.el, [C.at(r, X.x0, X.y), C.at(r, stop, X.y)], t, "linear", delay);
  if (!(await C.wait(delay + t - 650))) return;
  const pos = actorAt(F.f.el), lies = { x: stop - 7, y: X.y + 1 };
  if (!pos) return;
  fl.remove();
  const el = C.toss(S.flower, 0, { x: pos.left + 95, y: X.y - 2 }, lies, 3, 500, { keep: true });
  if (!(await walk)) return;
  C.place(r, stop, X.y);
  C.pose(r, DEEP, -1);
  const lying = await el;
  if (!lying || !(await C.wait(250))) return;
  lying.remove();
  fl = wearFrame(r.el, S.flower, 22, 42, "flower");
  if (!(await C.wait(250))) return;
  fl.remove();
  fl = wearFrame(r.el, S.flower, 33, 26, "flower");
  C.pose(r, OUT, -1);
  if (!(await C.wait(500))) return; // the float rolls up to his hand
  fl.remove();
  on();
  if (!(await C.wait(250))) return;
  const ms = ((X.x1 - stop) / (speed * 1.3)) * 1000;
  C.pose(r, -1, 1);
  run.later(Math.max(0, ms - 500), () => { if (!C.halted && !C.done) C.move(r.el, [{ opacity: 1 }, { opacity: 0 }], 500); });
  await C.move(r.el, [C.at(r, stop, X.y), C.at(r, X.x1, X.y)], ms);
}
// a storm: no float moves; all go on foot along the arcade
async function arcadeWalk(X, C) {
  const { P, S } = X, speed = Math.max(46, (X.w + 380) / 18), ms = (p) => (p / speed) * 1000;
  const carry = X.wide ? actor(X, C, P.shape === "deer" ? "carryDeer" : "carryShell", "carried", { frame: 0 }) : null;
  const court = X.wide ? ["riderA", "riderB", "king", "queenUp", "floralUp", "childUp"].map((k) => actor(X, C, k, k.replace("Up", ""))) : [];
  const M = BAND.map((k) => actor(X, C, k, BANDA.name));
  notes(X, C, M, 700);
  const jobs = M.map((a, i) => cross(X, C, a, X.x0, X.x1, X.y, speed, ms(34 * i)));
  if (X.wide) {
    let s = 34 * 4 + 20;
    const t = (ms(Math.abs(X.x1 - X.x0)));
    C.pose(court[0], HOLD, 1); C.pose(court[1], HOLD, 1);
    jobs.push(along(C, carry, X.x0, X.x1, X.y - 2, t, ms(s)));
    jobs.push(cross(X, C, court[0], X.x0 - 27, X.x1 - 27, X.y, speed, ms(s)), cross(X, C, court[1], X.x0 + 27, X.x1 + 27, X.y, speed, ms(s)));
    s += 60;
    court.slice(2).forEach((a, i) => jobs.push(cross(X, C, a, X.x0, X.x1, X.y, speed, ms(s + 34 * i))));
  }
  await Promise.all(jobs);
}

// ---- the stage
const stageAt = (X) => { const x = X.c.left + 4; return { x, y: X.y - 10, chair: x + 24, mid: x + 48, right: x + 70, foot: x + 116 }; };
// up the steps at the stage's right end, to x on its floor
async function climb(C, X, a, x, frame = STAND) {
  const s = stageAt(X);
  if (!(await go(C, a, s.foot - 6, X.y, 500))) return false;
  if (!(await go(C, a, s.x + 96, X.y - 4, 300))) return false;
  if (!(await go(C, a, s.x + 88, X.y - 8, 300))) return false;
  return go(C, a, x, s.y, Math.max(300, Math.abs(s.x + 88 - x) * 20), frame);
}
async function climbDown(C, X, a, frame = STAND) {
  const s = stageAt(X);
  if (!(await go(C, a, s.x + 88, X.y - 8, Math.max(300, Math.abs(s.x + 88 - a.x) * 18), frame))) return false;
  if (!(await go(C, a, s.x + 100, X.y - 4, 300, frame))) return false;
  return go(C, a, s.foot + 14, X.y, 400, frame);
}
// The rider with the crown on a cushion waits at the foot of the steps from
// the scene's start. Made after the one to be crowned: the hands that set the
// crown down are in front of that head.
async function bearerOn(X, C, key) {
  const r = actor(X, C, `set${key}`, "bearer", { d: -1 });
  await show(C, r, Math.min(X.x1, stageAt(X).foot + 38), X.y, -1, 400);
  return r;
}
// Up the steps, both hands on the crown, off the cushion, over the head and
// down on it: the crown is in the hands until it sits.
async function crownOn(X, C, r, a, key) {
  const beside = a.x + 2 * BESIDE;
  if (!(await climb(C, X, r, beside + 8))) return false;
  C.pose(r, STAND, -1);
  if (!(await C.wait(500))) return false;
  for (const [f, ms] of [[TAKE, 600], [RAISE, 500]]) { C.pose(r, f, -1); if (!(await C.wait(ms))) return false; }
  if (!(await C.move(r.el, [C.at(r, r.x, r.y), C.at(r, beside, r.y)], 350))) return false; // a step up to the other
  C.place(r, beside, r.y);
  C.pose(r, ABOVE, -1);
  if (!(await C.wait(700))) return false;
  C.pose(r, SET, -1);
  if (!(await C.wait(350))) return false;
  C.swap(a, X.S[key]);
  if (!(await C.wait(350))) return false;
  r.carry = DONE + 1;
  C.pose(r, DONE, -1);
  if (!(await C.wait(500))) return false;
  if (!(await climbDown(C, X, r, DONE))) return false;
  if (!(await go(C, r, Math.min(X.x1, stageAt(X).foot + 38), X.y, 600, DONE))) return false;
  C.pose(r, DONE, -1);
  return true;
}
function crownBand(X, C) {
  if (!X.wide) return [];
  const s = stageAt(X);
  return BAND.map((k, i) => { const a = actor(X, C, k, BANDA.name); show(C, a, Math.min(X.x1, s.foot + 80 + i * 32), X.y - 4, -1, 600); return a; });
}
async function crownKing(X, C) {
  const { run, P } = X, s = stageAt(X), M = crownBand(X, C), king = actor(X, C, "kingBare", "king", { inside: P.storm }), r = await bearerOn(X, C, "King");
  await show(C, king, Math.min(X.x1, s.foot + 6), X.y, -1, 400);
  if (!(await climb(C, X, king, s.mid - 8))) return;
  bob(run, king, [0, 2, 0, 2, 0, 2, 0], 1100); // out of breath
  if (!(await C.wait(1100))) return;
  C.pose(king, DEEP, 1);
  if (!(await C.wait(900))) return;
  C.pose(king, STAND, 1);
  if (!(await crownOn(X, C, r, king, "king"))) return;
  C.pose(king, STAND, 1);
  if (!(await C.wait(500))) return;
  C.pose(king, UP, 1);
  if (M.length) notes(X, C, M, 500);
  for (const u of [0.35, 0.6, 0.85]) shower(X, C, X.l + u * X.w, X.y - 24, 8);
  X.paper();
  if (!(await C.wait(1500))) return;
  for (const [x, f] of [[s.mid + 8, UP], [s.mid - 12, OUT], [s.mid + 4, UP], [s.mid - 16, OUT]]) { // four steps, the cape swinging
    const d = x > king.x ? 1 : -1;
    C.pose(king, f, d);
    if (!(await C.move(king.el, [C.at(king, king.x, s.y), C.at(king, (king.x + x) / 2, s.y - 4), C.at(king, x, s.y)], 550))) return;
    C.place(king, x, s.y);
  }
  if (!(await go(C, king, s.chair, s.y, 700))) return;
  C.pose(king, SIT, 1);
  bob(run, king, [-4, 1, 0], 350);
  if (!(await C.wait(500))) return;
  C.cycle(king, SITFAN, 2, 500, 1);
  if (!(await C.wait(3000))) return;
  await hide(C, [king, r, ...M]);
}
async function crownFlowers(X, C) {
  const s = stageAt(X);
  const q = actor(X, C, "floralBare", "floral", { inside: X.P.storm });
  const king = X.wide ? actor(X, C, "king", "king") : null;
  if (king) show(C, king, s.foot + 72, X.y, -1);
  const r = await bearerOn(X, C, "Floral"), win = actor(X, C, "winner", "winner", { d: -1 });
  show(C, win, s.foot + 6, X.y, -1);
  await show(C, q, s.chair + 12, s.y, 1, 600);
  if (!(await C.wait(600))) return;
  if (!(await crownOn(X, C, r, q, "floral"))) return;
  C.pose(q, STAND, 1);
    if (!(await climb(C, X, win, q.x + 36))) return;
  C.pose(win, STAND, -1);
  const b = wearFrame(q.el, X.S.book, 25, 24, "book"); // just between the two of them
  C.pose(q, OUT, 1);
  if (!(await C.wait(900))) return;
  C.pose(win, OUT, -1);
  if (!(await C.wait(800))) return;
  let held = wearFrame(win.el, X.S.book, 25, 24, "book");
  b.remove();
  const keep = (x, y) => { held.remove(); held = wearFrame(win.el, X.S.book, x, y, "book"); }; // in his hands as he moves
  if (!(await C.wait(600))) return;
  C.pose(q, STAND, 1);
  C.pose(win, BOW, -1);
  keep(20, 32);
  if (king) C.cycle(king, CLAP, 2, 300, -1);
  if (!(await C.wait(1900))) return;
  C.pose(win, HOLD, -1);
  keep(7, 28);
  if (!(await C.wait(2200))) return;
  await hide(C, [q, win, r, ...(king ? [king] : [])]);
}
async function crownQueen(X, C) {
  const s = stageAt(X), M = crownBand(X, C);
  const fl = X.wide ? actor(X, C, "floral", "floral") : null;
  if (fl) show(C, fl, s.x + 20, s.y, 1);
  const q = actor(X, C, "queenBare", "queen", { inside: X.P.storm }), r = await bearerOn(X, C, "Queen");
  await show(C, q, Math.min(X.x1, s.foot + 6), X.y, -1, 400);
  if (!(await climb(C, X, q, s.mid, LIFT))) return;
  C.pose(q, STAND, 1);
  if (!(await crownOn(X, C, r, q, "queen"))) return;
  const king = actor(X, C, "king", "king", { d: -1 });
  await show(C, king, Math.min(X.x1, s.foot + 10), X.y, -1, 300);
  if (!(await climb(C, X, king, s.mid + 30))) return;
  C.pose(king, STAND, -1);
  if (M.length) notes(X, C, M, 500);
  for (const d of [-1, -1, 1, 1]) { // slowly, one end of the sea wall to the other
    C.cycle(q, WAVE, 2, 1100, d);
    if (!(await C.wait(1300))) return;
  }
  await hide(C, [q, king, r, ...(fl ? [fl] : []), ...M]);
}
// the chair's back and seat dusted: the feathers sweep to and fro in the hand
async function dust(X, C, a) {
  const d = wearFrame(a.el, X.S.duster, 34, 23, "duster");
  C.pose(a, OUT, -1);
  d.style.transformOrigin = "2px 50%";
  X.run.fx(d, [{ transform: "rotate(-28deg)" }, { transform: "rotate(34deg)" }], { duration: 380, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
  while (await C.wait(760)) {
    if (C.done || !a.el.isConnected) return;
    const p = actorAt(a.el);
    if (p && shown(a.el)) puff(X.run, p.x - 26, p.y - 18, { n: 2, spread: 8, colour: "#d9cdb4", ms: 600 });
  }
}
async function building(X, C) {
  const { run, P, S } = X, s = stageAt(X), d = X.W.stage;
  const tie = P.day === 0 && d ? "Tie" : "", a = actor(X, C, `riderA${tie}`, "builder", { inside: false }), b = actor(X, C, `riderB${tie}`, "builder");
  const c = P.day === 0 ? actor(X, C, "bearer", "bearer", { frame: HOLD }) : actor(X, C, "riderA", "duster");
  const early = P.day === 0;
  show(C, a, s.x + (early ? 21 : 8), s.y, early ? -1 : 1);
  if (!early) { show(C, c, s.chair + 30, s.y, -1); dust(X, C, c); } // he dusts the chair while the others see to the arch
  await show(C, b, s.x + (early ? 62 : 84), s.y, early ? 1 : -1);
  C.cycle(a, WAVE, 2, 500, -1); C.cycle(b, WAVE, 2, 560, early ? 1 : -1);
  let up = null;
  if (early) { // the third is on his way with the cushion while they tie
    const x = Math.min(X.x1, s.foot + 120);
    show(C, c, x, X.y, -1);
    up = go(C, c, s.foot - 6, X.y, Math.max(3600, (x - s.foot) * 36), HOLD, -1);
  }
  if (!(await C.wait(early ? 1700 : 4400))) return;
  fadeFrame(run, d, 2, 1100); // its two ends tied to the posts, in their hands (or the wilted flowers replaced)
  if (early) {
    if (!(await C.wait(1300))) return;
    if (!(await go(C, b, s.x + 47, s.y, 600))) return; // room at the top of the steps
    C.pose(b, STAND, 1);
    // the third rehearses the cushion up the steps and trips on the top one
    if (!(await up)) return;
    if (!(await go(C, c, s.x + 96, X.y - 4, 500, HOLD))) return;
    if (!(await go(C, c, s.x + 88, X.y - 8, 500, HOLD))) return;
    C.pose(c, HOLD, -1);
    if (!(await C.move(c.el, [C.at(c, c.x, c.y), C.at(c, c.x - 7, c.y - 10), C.at(c, c.x - 12, s.y)], 300))) return;
    C.place(c, c.x - 12, s.y);
    run.fx(c.el.sq, [0, 28, -8, 12, 0].map((d) => ({ transform: `rotate(${d * -1}deg)` })), { duration: 900 });
    if (!(await C.wait(1400))) return;
  } else if (!(await C.wait(3200))) return;
  C.pose(a, STAND, 1); C.pose(b, STAND, -1);
  if (!(await C.wait(1800))) return;
  await hide(C, [a, b, c]);
}
async function children(X, C) {
  const { run, P } = X, s = stageAt(X), speed = Math.max(46, X.w / 6);
  const q = actor(X, C, "child", "child", { frame: SIT, inside: false });
  await show(C, q, s.chair, s.y - 4, 1, 600); // on the seat, her feet off the floor
  const list = X.wide ? ["trumpet", "drum", "kid0", "kid1", "kid2", "kid3"] : ["kid0", "kid1"];
  const M = list.map((k) => actor(X, C, k, PEOPLE[k].play ? "band" : "kid", { d: -1 }));
  const gap = X.wide ? Math.min(34, (X.x1 - s.foot - 8) / (M.length - 1)) : 28;
  const from = Math.max(X.x1, s.foot + 8 + gap);
  notes(X, C, M.slice(0, X.wide ? 2 : 0), 600);
  await Promise.all(M.map(async (a, i) => {
    C.place(a, from, X.y, -1);
    a.el.style.opacity = "0";
    if (!(await C.wait((i * gap * 1000) / speed))) return;
    C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 400);
    const x = Math.min(X.x1, s.foot + 6 + i * gap);
    await go(C, a, x, X.y, Math.max(300, ((from - x) / speed) * 1000));
  }));
  if (C.halted) return;
  C.cycle(q, SIT, 1, 1000);
  for (const [i, a] of M.filter((m) => !PEOPLE[m.el.dataset.who].play).entries()) {
    C.pose(a, i === 2 || (!X.wide && i === 1) ? DEEP : BOW, -1);
    if (!(await C.wait(1000))) return;
    C.pose(a, STAND, -1);
  }
  for (let i = 0; i < 6; i++) { C.pose(q, SITW + (i % 2), i < 3 ? -1 : 1); if (!(await C.wait(700))) return; }
  C.pose(q, SIT, 1);
  // on past her and off at the left, the trumpet first, while she waves after them
  C.cycle(q, SITW, 2, 1400, 1);
  if (!(await Promise.all(M.map(async (a, i) => {
    if (!(await C.wait(i * 120))) return false;
    const E = edges(X, a.w / 2);
    C.pose(a, -1, -1);
    return slide(X, C, a, a.x, E.x0, X.y, ((a.x - E.x0) / Math.max(40, speed * 0.8)) * 1000, 0, E);
  }))).every(Boolean)) return;
  C.pose(q, SIT, 1);
  await hide(C, [q]);
}

// ---- the other scenes
// too narrow for a stand: the banda warms up, one after the other, then together
async function warmUp(X, C) {
  const gap = Math.min(42, (X.x1 - X.x0) / 3), M = BAND.map((k) => actor(X, C, k, BANDA.name)), x0 = X.l + X.w / 2 - gap * 1.5;
  await Promise.all(M.map((a, i) => show(C, a, x0 + i * gap, X.y, 1)));
  const blow = (a) => { bob(X.run, a, [0, 2, 0, 2, 0], 900); rise(X.run, a.el, X.S.note, a.w / 2 + 8, 6, { up: 16, ms: 1300 }); };
  for (const a of M) { blow(a); if (!(await C.wait(1300))) return; }
  for (let i = 0; i < 4; i++) { M.forEach(blow); if (!(await C.wait(1300))) return; }
  await hide(C, M);
}
// a card with the stage but no room for the floats: the Queen is helped up
// the stepped stand beside it, a rider puts the last paper flowers on the arch
async function standReady(X, C) {
  const { run, P, S } = X, s = stageAt(X), xs = s.x + 108 + 32, top = xs - 5;
  const a = actor(X, C, "riderA", "builder"), b = actor(X, C, "riderB", "builder", { d: -1 }), stand = actor(X, C, "steps", "steps", { frame: 0 });
  const q = actor(X, C, withWind(P, "queen"), "queen", { d: -1 });
  show(C, a, s.x + 62, s.y, 1); show(C, b, xs + 27, X.y - 3, -1); show(C, stand, xs, X.y);
  const put1 = async (frame, x, y) => { // a flower in the hand, held to the post, and left there
    const f = wearFrame(a.el, S.flower, x, y, "flower");
    C.pose(a, STAND, 1);
    f.style.transform = `translate(${25 - x}px,${32 - y}px)`;
    if (!(await C.wait(900))) return false;
    C.pose(a, frame, 1);
    f.style.transform = "";
    if (!(await C.wait(900))) return false;
    const on = actor(X, C, "flower", "bloom", { frame: 0 });
    put(C, on, a.x - a.w / 2 + x + on.w / 2, a.y - a.h + 2 + y + on.h - 2, 1);
    f.remove();
    return C.wait(500);
  };
  const flowers = (async () => { if (await put1(OUT, 32, 24)) await put1(WAVE, 30, 12); if (!C.halted && !C.done) C.pose(a, STAND, 1); })();
  if (!(await C.wait(500))) return;
  await show(C, q, X.x1 + 8, X.y, -1, 400);
  C.pose(b, OUT, -1);
  if (!(await go(C, q, xs + 32, X.y, Math.max(700, (X.x1 + 8 - xs - 32) * 30), LIFT))) return;
  for (const [x, y] of [[xs + 15, X.y - 6], [top, X.y - 12]]) {
    C.pose(q, LIFT, -1);
    if (!(await C.move(q.el, [C.at(q, q.x, q.y), C.at(q, x, y)], 700, "ease-in-out"))) return;
    C.place(q, x, y);
    if (!(await C.wait(350))) return;
  }
  C.pose(b, STAND, -1);
  C.cycle(q, WAVE, 2, 600, 1);
  if (!(await C.wait(1800))) return;
  C.pose(q, UP, 1); // nearly loses her balance
  if (!(await C.move(q.el, [0, 5, -6, 4, -3, 0].map((v) => C.at(q, q.x + v, q.y)), 800))) return;
  C.pose(q, OUT, -1); // and holds the rail
  bob(run, q, [0, -3, 0, -3, 0, -2, 0], 900); // laughing
  C.cycle(a, CLAP, 2, 420, 1);
  await flowers;
  if (!(await C.wait(3000))) return;
  await hide(C, C.actors);
}
async function floatsReady(X, C) {
  const { run, P, S } = X;
  if (!X.wide) return X.c && X.c.width >= 220 ? standReady(X, C) : warmUp(X, C);
  const fx = (u) => X.l + Math.max(150, u * X.w), f1 = fx(0.46), f2 = f1 + 118;
  const key = floatKey(P);
  const floats = [actor(X, C, key, "float", { frame: 0 }), actor(X, C, key, "float", { frame: 0 })];
  show(C, floats[0], f1, X.y); await show(C, floats[1], Math.min(X.x1 - 26, f2), X.y);
  const a = actor(X, C, "riderA", "builder"), b = actor(X, C, "riderB", "builder");
  show(C, a, Math.min(X.x1, f1 + 118), X.y - 2, -1); show(C, b, f1 + 34, X.y - 2, -1);
  C.cycle(a, OUT, 1, 500, -1);
  wearFrame(a.el, S.flower, 30, 24, "flower");
  const bloom = wearFrame(b.el, S.flower, 30, 24, "flower");
  for (let i = 0; i < 5; i++) { C.pose(b, i % 2 ? OUT : UP, -1); bloom.style.marginTop = i % 2 ? "0" : "-10px"; if (!(await C.wait(500))) return; }
  const q = actor(X, C, withWind(P, "queen"), "queen"), helper = b;
  await show(C, q, X.x0, X.y, 1, 400);
  if (!(await go(C, helper, f1 - 66, X.y, 1800, OUT))) return;
  C.pose(helper, OUT, 1);
  const w = go(C, q, f1 - 40, X.y, Math.max(600, (f1 - 40 - X.x0) * 22), LIFT);
  if (!(await w)) return;
  for (const [x, y] of [[f1 - 36, X.y - 8], [f1 - 31, X.y - DECK], [f1 - 26, X.y - STEP]]) {
    C.pose(q, LIFT, 1);
    if (!(await C.move(q.el, [C.at(q, q.x, q.y), C.at(q, x, y)], 600, "ease-in-out"))) return;
    C.place(q, x, y);
    if (!(await C.wait(350))) return;
  }
  C.cycle(q, WAVE, 2, 600, 1);
  if (!(await C.wait(1500))) return;
  C.pose(q, UP, 1); // nearly loses her balance
  if (!(await C.move(q.el, [0, 5, -6, 4, -3, 0].map((v) => C.at(q, q.x + v, q.y)), 800))) return;
  C.pose(q, OUT, -1); // and holds the rail
  bob(run, q, [0, -3, 0, -3, 0, -2, 0], 900); // laughing
  if (!(await C.wait(2800))) return;
  await hide(C, [q, a, b, ...floats]);
}
async function emptyScene(X, C) {
  const { P, S, run, ctx } = X, wallY = (x) => (X.c ? X.y - roadAt((x - X.l) / X.w) - 10 : X.y); // no wall without a card: along the bottom edge
  const g = actor(X, C, "gull", "gull", { frame: 0 });
  let crown = null;
  if (P.day === 5 && P.cell === 5) { crown = actor(X, C, "crown", "lost-crown", { frame: 0 }); show(C, crown, X.l + 0.55 * X.w, wallY(X.l + 0.55 * X.w) + 2); }
  const from = X.l + 0.2 * X.w, peck = crown ? crown.x - 23 : X.l + PECK * X.w;
  await show(C, g, from, wallY(from), 1);
  C.cycle(g, 2, 1, 300);
  const walk = async (x) => { C.pose(g, { from: 0, n: 3, ms: 500 }, 1); if (!(await C.move(g.el, [C.at(g, g.x, g.y), C.at(g, (g.x + x) / 2, wallY((g.x + x) / 2)), C.at(g, x, wallY(x))], Math.abs(x - g.x) * 40))) return false; C.place(g, x, wallY(x)); C.pose(g, 0, 1); return true; };
  if (!(await walk(peck))) return;
  if (crown) { // head down behind it, the eye and the beak between two points
    C.pose(g, 3, 1);
    if (!(await C.move(g.el, [C.at(g, g.x, g.y), C.at(g, crown.x - 13, crown.y - 2)], 600))) return;
    C.place(g, crown.x - 13, crown.y - 2);
    if (!(await C.wait(2600))) return;
  }
  else if (P.paper) { for (let i = 0; i < 6; i++) { C.pose(g, i % 2 ? 0 : 1, 1); if (!(await C.wait(380))) return; } }
  else if (!(await C.wait(900))) return;
  if (!(await walk(X.l + 0.82 * X.w))) return;
  await hide(C, [g, ...(crown ? [crown] : [])]);
}
// loose paper along the bottom edge where there is no road for it
function litter(X) {
  const C = ["#f39bbb", "#ffcf2e", "#4a7fd0", "#2faa6c", "#f28c28"];
  X.loose = Array.from({ length: 18 }, (_, i) => {
    const el = document.createElement("div"), x = Math.round(X.w * (0.1 + 0.8 * ((i * 0.61803 + 0.07) % 1)));
    el.className = "pt";
    el.dataset.paper = "";
    el.dataset.sfFixed = "";
    el.style.cssText = `width:3px;height:3px;border-radius:0;background:${C[i % 5]};transform:translate(${x}px,${X.y - 1 - (i % 3)}px)`;
    X.run.stage.appendChild(el);
    X.run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
    return { el, x };
  });
}
// Two sweepers come from the two ends, each pushing the paper that lies there
// before the broom, until the two mounds are one heap between them. Played
// again the heap is there and they only tidy round it.
async function sweepers(X, C) {
  const { run, P, D } = X, ground = X.W.ground;
  const g = X.c ? actor(X, C, "gull", "gull", { frame: 0 }) : null, heap = actor(X, C, "heap", "heap", { frame: 8 });
  const mid = X.l + HEAP * X.w, REST = 44, AHEAD = 38, from = X.c ? 0 : 30; // px: a sweeper from the heap's middle, a mound's middle from its sweeper; without a card they set out on the screen
  const live = ground && propLive(ground) ? ground : null;
  if (g) show(C, g, X.l + 0.57 * X.w, X.y - roadAt(0.57) - 10, 1); // on the wall, if there is one
  C.place(heap, mid, X.y);
  heap.el.style.opacity = P.swept && !live ? "1" : "0"; // (on a card the ground draws it)
  const side = [["sweeperA", 1, X.x0 + from], ["sweeperB", -1, X.x1 - from]].map(([key, d, x]) => {
    const a = actor(X, C, key, "sweeper", { d }), m = P.swept ? null : actor(X, C, "heap", "mound", { frame: 0, d });
    show(C, a, x, X.y, d);
    if (m) show(C, m, x + d * AHEAD, X.y, d);
    return { a, m, d, x, to: mid - d * REST };
  });
  if (!(await C.wait(700))) return;
  const ms = P.swept ? 5200 : 8000, N = 16;
  if (!P.swept) (async () => {
    for (let k = 1; k <= N; k++) {
      if (!(await C.wait(ms / N))) return;
      side.forEach((s) => C.pose(s.m, Math.min(7, Math.floor((k * 8) / N)), s.d));
      const [l, r] = side.map((s) => s.x + ((s.to - s.x) * k) / N + s.d * 18);
      if (live && propLive(live)) { live.data.swept = (l - X.l) / X.w; live.data.sweptR = (r - X.l) / X.w; DECOR.redraw(live); }
      for (const p of X.loose || []) if (p.x < l || p.x > r) p.el.remove();
    }
  })();
  const ok = await Promise.all(side.flatMap((s) => [go(C, s.a, s.to, X.y, ms, STAND, s.d), ...(s.m ? [C.move(s.m.el, [C.at(s.m, s.x + s.d * AHEAD, X.y), C.at(s.m, s.to + s.d * AHEAD, X.y)], ms)] : [])]));
  if (ok.includes(false)) return;
  if (!P.swept) C.move(heap.el, [{ opacity: 0 }, { opacity: 1 }], 400);
  for (let i = 0; i < 4; i++) { side.forEach((s) => bob(run, s.a, [0, 4, 0], 500, "X")); if (!(await C.wait(600))) return; }
  diaryMark(D, "swept");
  if (live && propLive(live)) { Object.assign(live.data, { swept: 1, sweptR: 0, paper: false, heap: HEAP }); DECOR.redraw(live); }
  side.forEach((s) => s.m && (s.m.el.style.opacity = "0"));
  for (const p of X.loose || []) p.el.remove(); // (under the heap by now)
  if (!(await C.wait(900))) return;
  // and back the way they came
  await Promise.all([...side.map((s, i) => {
    const back = Math.abs(s.a.x - s.x) * 22 + 400;
    run.later(Math.max(0, back - 400), () => { if (!C.halted && !C.done) hide(C, [s.a], 400); });
    return go(C, s.a, s.x, X.y, back);
  })]);
  await hide(C, [...(g ? [g] : []), ...(live ? [] : [heap])]);
}
async function bayNight(X, C) {
  const keys = (X.wide ? ["folkA", "folkB", "boy", "folkC", "folkD"] : ["folkA", "folkB", "folkC"]);
  const step = Math.min(52, (X.x1 - X.x0) / keys.length);
  const M = keys.map((k) => {
    const wet = X.P.rain && k !== "boy", a = actor(X, C, k, "folk", { frame: wet ? BACKUP : BACK });
    if (wet) wearFrame(a.el, X.S.umbrella1, 4, 3, "umbrella"); // its shaft beside the head, in the hand
    return a;
  });
  await Promise.all(M.map((a, i) => show(C, a, X.l + X.w / 2 + (i - (keys.length - 1) / 2) * step, X.y - (i % 2) * 2, 1, 900)));
  for (let i = 0; i < 4; i++) {
    const a = M[(i * 2 + 1) % M.length];
    bob(X.run, a, [0, -2, 0], 900);
    if (!(await C.wait(2000))) return;
  }
  await hide(C, M);
}
async function lastTune(X, C) {
  const court = X.wide ? ["king", "queen", "floral", "child"] : [];
  const gap = 34, M = BAND.map((k) => actor(X, C, k, BANDA.name, { frame: BACK }));
  const start = X.l + Math.max(30, X.w / 2 - (M.length + court.length) * gap / 2);
  const Q = court.map((k) => actor(X, C, k));
  await Promise.all([...M.map((a, i) => show(C, a, start + i * gap, X.y - 8, 1, 900)), ...Q.map((a, i) => show(C, a, start + (M.length + i) * gap + 6, X.y, -1, 900))]);
  notes(X, C, M, 1500);
  if (!(await C.wait(2500))) return;
  if (Q.length) {
    const k = Q[0];
    C.pose(k, CROWNHOLD, -1);
    if (!(await C.wait(900))) return;
    C.swap(k, X.S.kingHolds);
    C.pose(k, CHEST, -1);
  }
  if (!(await C.wait(6000))) return;
  await hide(C, [...M, ...Q], 900);
}
// no card wide enough: the crownings under the arch at one end of the screen
async function bottomCourt(X, C, now) {
  const arch = actor(X, C, "arch", "arch", { frame: 0 }), x = 54;
  await show(C, arch, x, X.y, 1);
  const key = now === "crown-king" ? "king" : now === "crown-flowers" ? "floral" : now === CH ? "child" : "queen";
  const a = actor(X, C, key, key, { frame: now === CH ? SIT : STAND });
  if (now === CH) await show(C, a, x - 28, X.y - 4, 1); // in the chair, her feet off the floor
  else await show(C, a, x, X.y - 2, 1);
  const kids = now === CH ? [actor(X, C, "kid0", "kid", { d: -1 }), actor(X, C, "kid1", "kid", { d: -1 })] : [];
  await Promise.all(kids.map((k, i) => show(C, k, x + 44 + i * 32, X.y, -1)));
  if (now !== CH) C.cycle(a, WAVE, 2, 900, 1);
  for (const [i, k] of kids.entries()) { C.pose(k, i ? DEEP : BOW, -1); if (!(await C.wait(1200))) return; C.pose(k, STAND, -1); }
  if (!(await C.wait(5000))) return;
  await hide(C, [arch, a, ...kids]);
}
async function bottomParade(X, C) {
  const { P } = X, speed = Math.max(50, X.w / 9), ms = (p) => (p / speed) * 1000;
  const F = floatOn(X, C, [[withWind(P, "queen"), -26, STEP]]), M = BAND.map((k) => actor(X, C, k, BANDA.name));
  notes(X, C, M, 700);
  (async () => {
    for (let i = 0; i < 14; i++) {
      const x = (innerWidth * ((i * 0.37) % 1)) * 0.9 + 16;
      C.toss(X.S.paper, i % 3, { x, y: X.y - 74 }, { x: x - (P.wind ? 40 : 10), y: X.y }, 0, 1800, { attrs: "data-confetti" });
      if (!(await C.wait(800))) return;
    }
  })();
  await Promise.all([...M.map((a, i) => cross(X, C, a, X.x0, X.x1, X.y, speed, ms(34 * i))), roll(X, C, F, speed, ms(34 * 4 + 40))]);
}

const PLAY = { [E]: emptyScene, [SW]: sweepers, [BU]: building, [BW]: (X, C) => (X.P.storm && X.c ? arcadeWalk(X, C) : bandWalk(X, C)), "crown-king": crownKing, "crown-flowers": crownFlowers, "crown-queen": crownQueen, "bay-night": bayNight, [FR]: floatsReady, [PA]: (X, C) => (X.P.storm ? arcadeWalk(X, C) : parade(X, C)), [CH]: children, "last-tune": lastTune };
const BOTTOM = { "crown-king": 1, "crown-flowers": 1, "crown-queen": 1, [CH]: 1 };

async function play(run, ctx) {
  const S = sprites(), W = run.mz || (run.mz = {}), D = diaryOf(run, "mzDate");
  const P = planOf(ctx, D.st);
  if (!(await run.settle(1500))) return;
  const at = place(run, W), c = at && at.c;
  W.card = c && c.el;
  const X = { run, S, ctx, P, D, W, c, wide: at ? at.wide : false };
  if (c) { X.l = c.l; X.w = c.r - c.l; X.y = c.top - (c.cap ? 2 : 0); X.x0 = c.l + 22; X.x1 = c.r - 22; }
  else { X.l = 0; X.w = innerWidth; X.y = innerHeight - 4; X.x0 = -24; X.x1 = innerWidth + 24; }
  diaryMark(D, P.key);
  X.paper = () => { diaryMark(D, "paper"); if (propLive(W.ground)) { W.ground.data.paper = true; DECOR.redraw(W.ground); } };
  if (c) {
    groundOn(X, c);
    const up = P.arch === 1 && propLive(W.stage) && W.stage.data.f === 2; // tied up already: it stays so
    const arch = P.now === BU && !up ? P.arch : 2;
    if (P.stage && (c.width >= 220)) stageOn(X, c, arch);
    else if (propLive(W.stage)) { DECOR.retire(W.stage); W.stage = null; }
  }
  const staged = c && c.width >= 220 && propLive(W.stage);
  try { await castPass(run, { legs: c ? [{ c, x0: X.x0, x1: X.x1, y: X.y }] : null }, async (C) => {
    let fog = null;
    if (P.fog && c && (P.now === PA || P.now === BW)) { // out of the fog
      fog = document.createElement("div");
      fog.className = "pt";
      fog.dataset.fog = "";
      fog.dataset.sfTied = "";
      fog.style.cssText = `width:130px;height:66px;transform:translate(${Math.round(c.l)}px,${Math.round(X.y - 66)}px);background:radial-gradient(ellipse at 20% 60%,rgba(214,222,230,.95),rgba(214,222,230,.6) 45%,rgba(214,222,230,0) 72%);border-radius:0;z-index:3;opacity:1`;
      run.stage.appendChild(fog);
    }
    const now = P.now, play = async () => {
    if (BOTTOM[now] && !staged) return bottomCourt(X, C, now);
    if (!c && now === PA) return bottomParade(X, C);
    if (!c && now === BU) return Promise.all(["riderA", "riderB"].map((k, i) => cross(X, C, actor(X, C, k, "builder"), X.x0, X.x1, X.y, 60, i * 900)));
    return PLAY[now](X, C);
    };
    if (!c && P.paper && (now === E || now === SW)) litter(X);
    try { await play(); } finally { if (fog) fog.remove(); for (const p of X.loose || []) run.fx(p.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" }).finished.then(() => p.el.remove(), () => p.el.remove()); }
  }); } finally { if (X.lane) X.lane.remove(); }
  await run.sleep(900 + Math.random() * 600);
}

defineSeason({
  id: "carnaval-de-mazatlan-mx",
  name: "Carnaval de Mazatlán",
  aka: ["Carnaval Internacional de Mazatlán"],
  since: "0.3.7",
  cultures: ["mexico"],
  region: "Sinaloa",
  date: DATE.westernEaster(-52, 6), // Thursday to Shrove Tuesday
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the banda", select: '[data-sf-actor="band"]' },
    decor: { name: "the promenade", id: "mz-promenade", min: 1 },
  },
  internals: { ART, PEOPLE, TABLE, sceneOf, planOf, crowned, paperOn, sprites, figure, roadAt, setterArt, heapArt, drawHat },
});

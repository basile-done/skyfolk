// purim-ro: Purim, 14 Adar (a family in crowns and a lion suit puts on a little show in a plain hall on the evening before; next day the children carry covered plates of pastries to the neighbours' doors)
//
// The Jewish communities' festival, in the careful version: costumes, a hall,
// plates of filled pastries, sweets. No scroll, no prayer, no clergy, no
// drink, and the story's villain is not drawn. The lion, the cook, the
// evening's dressing up, the walk home, the plates set out and the cat are
// the show's own.

// ---- art
const PU_PAL = {
  ...PAL,
  T: "#3f6f6a", t: "#2f524e", P: "#f3e3b5", G: "#f0b93a", D: "#b9821f", F: "#dfe5ee", f: "#8f98a8",
  m: "#8a4f6e", M: "#663850", c: "#5f7f86", C: "#45626a", J: "#5a5f74", j: "#434759", q: "#a8503e",
  W: "#f6f3ea", x: "#b4c2d4", Y: "#f2c93c", z: "#c99418", R: "#7a4a22", E: "#8a6247", I: "#c99b72",
  i: "#f2cd86", B: "#3a5a9a", V: "#2c4677", N: "#6a7688", h: "#a06a38", Q: "#27304f",
  1: "#8fb0ae", 2: "#c08a62", 3: "#fbeec2", 9: "#ee9ab0",
};
const FW = 24, FH = 32, CX = 11;
const SIZES = { kid: { H: 18, leg: 4 }, adult: { H: 23, leg: 6 }, small: { H: 16, leg: 3 } };
const WHO = {
  king: { size: "kid", hair: "a", top: "T", sleeve: "t", legs: "j", crown: "G", cloak: true },
  princess: { size: "kid", hair: "h", top: "u", sleeve: "B", legs: "u", dress: true, crown: "F" },
  lion: { size: "small", hair: "b", top: "Y", sleeve: "z", legs: "Y", lion: true },
  child: { size: "small", hair: "b", top: "e", sleeve: "T", legs: "j" },
  cook: { size: "adult", hair: "a", top: "v", sleeve: "u", legs: "j", apron: true, hat: true },
  mother: { size: "adult", hair: "a", top: "m", sleeve: "M", legs: "m", dress: true, bun: true },
  woman: { size: "adult", hair: "b", top: "e", sleeve: "T", legs: "e", dress: true, bun: true },
  man: { size: "adult", hair: "k", top: "l", sleeve: "b", legs: "j" },
};
// The poses, by frame: arm, legs (0..3 a step, -1 standing), and what the head does.
const POSES = [
  { arm: "down", leg: 0 }, { arm: "down", leg: 1 }, { arm: "down", leg: 2 }, { arm: "down", leg: 3 },
  { arm: "down" }, { arm: "down" }, { arm: "down" },
  { arm: "hold", leg: 0 }, { arm: "hold", leg: 2 }, { arm: "hold" }, // 7 8 9
  { arm: "reach" }, { arm: "up", mouth: "open" }, { arm: "push" }, // 10 11 12
  { arm: "chest", lean: 2, drop: 4 }, { arm: "skirt", drop: 3 }, { arm: "low", lean: 5, drop: 5 }, // 13 14 15
  { arm: "cup" }, { arm: "tail", leg: 0 }, { arm: "tail", leg: 2 }, { arm: "tail" }, // 16 17 18 19
  { arm: "side" }, { arm: "reach", mouth: "open" }, { arm: "down", mouth: "smile" }, // 20 21 22
  { arm: "fan", fan: 0 }, { arm: "fan", fan: 1 }, { arm: "work" }, { arm: "down", slip: true }, // 23 24 25 26
  { arm: "eat", mouth: "open" }, { arm: "lift", drop: 1, mouth: "smile" }, { arm: "crowning" }, // 27 28 29
  { arm: "spoon" }, { arm: "knead", drop: 1 }, { arm: "give" }, { arm: "giveFull" }, // 30 31 32 33
];
const HF = { stand: 6, walk: 7, hold: 9, reach: 10, up: 11, push: 12, bow: 13, curtsy: 14, bend: 15, cup: 16, tail: 17, tailStand: 19, side: 20, talk: 21, smile: 22, fan: [23, 24], work: 25, slip: 26, eat: 27, peep: 28, crowning: 29, spoon: 30, knead: 31, give: 32, giveFull: 33 };
const STEPS = [[-2, 2], [0, 0], [2, -2], [0, 0]];
// Hands per arm pose, from the shoulder row sh: [left hand x, y], [right hand x, y] (x from the middle).
const handsOf = (arm, sh, A, legTop, headTop) => ({
  down: [[-5, sh + A], [4, sh + A]], hold: [[-2, sh + 5], [8, sh + 5]], reach: [[1, sh + 5], [11, sh + 5]],
  lift: [[-2, sh + 5], [2, sh + 1]], spoon: [[-5, sh + A], [7, sh - 1]], knead: [[4, sh + 9], [8, sh + 9]], give: [[-5, sh + A], [10, sh + 9]], giveFull: [[-8, sh + 10], [10, sh + 9]],
  up: [[-6, sh - 3], [6, sh - 3]], push: [[-5, sh + A], [5, headTop]], chest: [[-2, sh + 3], [2, sh + 3]],
  skirt: [[-7, legTop - 1], [6, legTop - 1]], low: [[4, 28], [7, 29]], cup: [[3, sh + 3], [6, sh + 3]],
  tail: [[-7, sh + 2], [4, sh + A]], side: [[-5, sh + A], [9, sh]], fan: [[-7, sh - 1], [4, sh + A]],
  work: [[4, sh + 5], [8, sh + 4]], crowning: [[4, sh - 1], [8, sh - 1]], eat: [[-5, sh + A], [3, headTop + 6]],
})[arm];
const crownOn = (P, H, cx, y, c, wide) => {
  const r = wide ? 4 : 3;
  H(cx - r, cx + r, y, c === "G" ? "D" : "f");
  H(cx - r, cx + r, y - 1, c);
  for (let x = -r; x <= r; x += 2) { P(cx + x, y - 2, c); if (wide) P(cx + x, y - 3, c); }
};
// One figure's frame. o: WHO's; v: { rain, coat, snow, wind, hot, bare (no crown / no hat), flop, carried }.
function figure(o, v, pose) {
  const g = grid(FW, FH), [P, H, V] = pen(g), S = SIZES[o.size];
  let arm = pose.arm, leg = pose.leg;
  const walking = leg != null && leg >= 0;
  if (v.wind && o.cloak && !v.rain && arm === "down") arm = "push"; // he holds his crown on
  const drop = (pose.drop || 0) + (v.wind && o.cloak ? 1 : 0), lean = pose.lean || 0;
  const top = FH - S.H, legTop = FH - S.leg, headTop = top + drop, sh = headTop + 7, cx = CX + lean;
  const A = o.size === "adult" ? 7 : o.size === "kid" ? 5 : 4;
  const cloak = o.cloak && !v.hot && !v.rain;
  const shift = (y) => CX + Math.round((lean * (legTop - y)) / Math.max(1, legTop - sh));
  // the cloak, behind him
  if (cloak) {
    for (let y = sh; y <= 29; y++) { const x = shift(y); H(x - 4 - Math.floor((y - sh) / 3), x + (y < sh + 2 ? 4 : -3), y, y > 27 ? "d" : "r"); }
    if (v.wind) for (let i = 0; i < 8; i++) H(CX - 4 - i, CX - 3, sh + 1 + Math.floor(i / 2), i % 3 ? "r" : "d"), P(CX - 4 - i, sh + 3 + Math.floor(i / 3), "r");
  }
  // the lion's tail, behind
  if (o.lion && arm !== "tail" && arm !== "fan") { P(CX - 4, legTop - 1, "z"); P(CX - 5, legTop - 2, "z"); P(CX - 6, legTop - 3, "z"); P(CX - 6, legTop - 4, "z"); H(CX - 8, CX - 6, legTop - 5, "R"); H(CX - 7, CX - 6, legTop - 6, "R"); }
  // legs and feet
  const [da, db] = walking ? STEPS[leg] : [0, 0];
  for (let y = legTop; y < FH; y++) {
    const k = (y - legTop + 1) / S.leg, xa = Math.round(CX - 2 + da * k), xb = Math.round(CX + 1 + db * k), foot = y === FH - 1;
    const ch = foot ? "k" : o.legs;
    H(xa, xa + 1 + (foot ? 1 : 0), y, ch); H(xb, xb + 1 + (foot ? 1 : 0), y, ch);
  }
  // the body
  for (let y = sh; y < legTop; y++) { const x = shift(y); H(x - 3, x + 3, y, o.top); }
  if (o.dress) for (let y = legTop - 2; y < FH - 1; y++) { const w = 3 + Math.min(3, Math.ceil((y - legTop + 3) / 2)) - (walking ? 0 : 0); H(CX - w + (da > 0 ? 1 : 0), CX + w - (da < 0 ? 1 : 0), y, o.top); if (y === FH - 2) H(CX - w + 1, CX + w - 1, y, o.sleeve); }
  if (o.apron) for (let y = sh + 3; y < legTop + 3; y++) { const x = y < legTop ? shift(y) : CX; H(x - 2, x + 2, y, "W"); P(x + 2, y, "x"); }
  if (o.apron) H(shift(sh + 3) - 3, shift(sh + 3) + 3, sh + 3, "W");
  if (cloak) { H(cx - 3, cx + 3, sh, "r"); P(cx, sh + 1, "G"); P(cx - 3, sh + 1, "r"); P(cx + 3, sh + 1, "r"); }
  if (v.coat && !v.rain) {
    for (let y = sh; y < legTop + (o.size === "adult" ? 2 : 1); y++) { const x = shift(Math.min(y, legTop)); H(x - 4, x - 2, y, "J"); H(x + 2, x + 4, y, "J"); P(x - 2, y, "j"); P(x + 2, y, "j"); }
  }
  if (v.rain) {
    for (let y = sh; y < Math.min(FH - 2, legTop + 2); y++) { const x = shift(Math.min(y, legTop)), w = 4 + Math.floor((y - sh) / 4); H(x - w, x - 1, y, "c"); H(x + 2, x + w + 1, y, "c"); P(x - 1, y, "C"); P(x + 2, y, "C"); P(x - w, y, "C"); }
  }
  // the head
  const hx = cx;
  H(hx - 2, hx + 2, headTop, o.hair); H(hx - 3, hx + 3, headTop + 1, o.hair);
  for (let y = headTop + 2; y <= headTop + 6; y++) { H(hx - 2, hx + 2, y, "s"); P(hx - 3, y, y < headTop + 6 ? o.hair : "."); P(hx + 3, y, y < headTop + 4 ? o.hair : "."); }
  if (o.dress) for (let y = headTop + 5; y <= headTop + 8; y++) { P(hx - 3, y, o.hair); P(hx - 4, y, o.hair); }
  if (o.bun) { P(hx - 4, headTop + 3, o.hair); H(hx - 5, hx - 4, headTop + 4, o.hair); H(hx - 5, hx - 4, headTop + 5, o.hair); } // at the nape, under the crown of the head
  const eye = headTop + 3;
  P(hx - 1, eye, "k"); P(hx + 1, eye, "k");
  if (pose.mouth === "open") { P(hx, headTop + 5, "q"); P(hx + 1, headTop + 5, "q"); P(hx, headTop + 6, "k"); P(hx + 1, headTop + 6, "k"); }
  else if (pose.mouth === "smile") { P(hx - 2, headTop + 5, "q"); H(hx - 1, hx + 1, headTop + 6, "q"); P(hx + 2, headTop + 5, "q"); }
  else { P(hx, headTop + 5, "q"); P(hx + 1, headTop + 5, "q"); }
  // what is on the head
  const hooded = o.lion && !v.hot && !v.rain;
  if (hooded) {
    H(hx - 2, hx + 2, headTop - 1, "R"); H(hx - 4, hx + 4, headTop, "R");
    for (const e of [-4, 3]) { H(hx + e, hx + e + 1, headTop - 2, "I"); H(hx + e, hx + e + 1, headTop - 1, "I"); } // two round ears
    for (let y = headTop + 1; y <= headTop + 7; y++) { H(hx - 5, hx - 3, y, "R"); H(hx + 3, hx + 5, y, "R"); P(hx - 5, y, y % 2 ? "E" : "."); P(hx + 5, y, y % 2 ? "E" : "."); }
    H(hx - 3, hx + 3, headTop + 1, "R"); H(hx - 3, hx + 3, headTop + 7, "R"); H(hx - 2, hx + 2, headTop + 8, "R");
    if (v.wind) for (let i = 0; i < 4; i++) H(hx - 9 + i, hx - 6, headTop + 2 + i, "R");
  }
  if (o.lion && (v.hot || v.rain)) { H(cx - 5, cx - 3, sh, "Y"); H(cx - 5, cx - 3, sh + 1, "Y"); H(cx - 3, cx + 3, sh, "R"); }
  const cap = v.coat && !v.rain && !o.lion;
  if (cap) { const c = o.cloak ? "e" : o.dress && o.crown ? "m" : "b"; H(hx - 3, hx + 3, headTop, c); H(hx - 3, hx + 3, headTop + 1, c); H(hx - 2, hx + 2, headTop - 1, c); }
  if (v.rain) {
    H(hx - 3, hx + 3, headTop - 1, "c"); H(hx - 4, hx + 4, headTop, "c");
    for (let y = headTop + 1; y <= headTop + 7; y++) { H(hx - 5, hx - 3, y, "c"); H(hx + 3, hx + 5, y, "c"); P(hx - 3, y, "C"); P(hx + 3, y, "C"); }
    H(hx - 3, hx + 3, headTop + 7, "C");
    if (o.crown === "G" && !v.bare) for (const x of [-3, 0, 3]) { P(hx + x, headTop - 3, "c"); H(hx + x - 1, hx + x + 1, headTop - 2, "c"); } // the crown under his hood
    if (o.hat) { H(hx - 3, hx + 3, headTop - 2, "W"); H(hx - 4, hx + 4, headTop - 4, "W"); H(hx - 4, hx + 4, headTop - 3, "W"); H(hx - 3, hx + 3, headTop - 1, "x"); }
  } else if (o.crown && !v.bare) {
    const y = headTop - (cap ? 1 : 0), wide = o.crown === "G";
    if (pose.slip) { // over one eye
      for (let x = -4; x <= 4; x++) { const d = Math.round((x + 4) * 0.6); P(hx + x, y + d, "D"); P(hx + x, y - 1 + d, "G"); if (x % 2 === 0) { P(hx + x, y - 2 + d, "G"); P(hx + x, y - 3 + d, "G"); } }
    } else crownOn(P, H, hx, y, o.crown, wide);
  } else if (o.hat && !v.bare) {
    H(hx - 3, hx + 3, headTop + 1, "x"); H(hx - 3, hx + 3, headTop, "W"); H(hx - 3, hx + 3, headTop - 1, "W");
    for (let i = 2; i <= 6; i++) { const d = v.flop ? (i - 1) : 0, dy = v.flop ? Math.floor((i - 1) / 2) : 0; H(hx - 4 + d, hx + 4 + d, headTop - i + dy, i === 6 ? "x" : "W"); P(hx + d, headTop - i + dy, "x"); }
  }
  if (v.snow) { if (!o.crown) H(hx - 2, hx + 1, headTop - (o.hat ? 7 : 2), "x"); H(cx - 5, cx - 3, sh, "n"); H(cx + 3, cx + 5, sh, "n"); H(cx - 5, cx - 4, sh + 1, "x"); H(cx + 4, cx + 5, sh + 1, "x"); }
  // the arms, one length, and two hands
  const hands = handsOf(arm, sh, A, legTop, headTop);
  if (o.cloak && v.hot) { // the cloak is folded over his forearm and hangs from it nearly to the ground, in long folds
    const out1 = arm === "down", at = out1 ? 0 : 3; // carrying, it hangs from the crook of the arm: no third arm
    if (out1) hands[0] = [-11, sh + 1];
    for (let y = sh + 1; y <= FH - 2; y++) {
      const l = CX - 9 + at - Math.floor((y - sh - 1) / 4);
      H(l, CX - 5 + at, y, "r"); P(CX - 7 + at, y, "d"); P(l, y, "d");
      if (y === FH - 2) for (let x = l; x <= CX - 5 + at; x += 2) P(x, y + 1, "d");
    }
    P(CX - 8 + at, sh + 3, "G"); if (out1) line(g, CX - 3, sh + 1, CX - 10, sh + 1, o.sleeve);
  }
  const sleeve = v.rain ? "C" : v.coat ? "j" : o.sleeve;
  hands.forEach(([hx0, hy], i) => {
    const masked = v.masked && i === 1, dx = masked ? 9 : hx0, y = masked ? sh + 1 : hy; // her half-mask's stick
    const hxx = CX + dx + (arm === "low" || arm === "skirt" ? 0 : lean), x0 = cx + (i ? 3 : -3);
    line(g, x0, sh + 1, hxx, y, sleeve);
    if (o.size === "adult") line(g, x0, sh + 2, hxx, y, sleeve);
    H(hxx, hxx + 1, y, "s"); H(hxx, hxx + 1, y + (arm === "down" ? 1 : 0), "s");
  });
  if (o.lion && arm === "tail") { const [dx, y] = hands[0]; line(g, CX - 3, legTop - 1, CX - 7, legTop - 2, "z"); line(g, CX - 7, legTop - 2, CX + dx, y + 1, "z"); H(CX + dx - 1, CX + dx + 1, y - 1, "R"); H(CX + dx - 1, CX + dx, y - 2, "R"); }
  if (o.lion && arm === "fan") { const [dx, y] = hands[0], f = pose.fan; line(g, CX - 3, legTop - 1, CX + dx, y, "z"); H(CX + dx - 3 + f * 2, CX + dx + f * 2, y - 2 - f * 2, "R"); H(CX + dx - 3 + f * 2, CX + dx + f * 2, y - 3 - f * 2, "R"); H(CX + dx - 2 + f * 2, CX + dx - 1 + f * 2, y - 4 - f * 2, "R"); }
  if (v.carried) { // the small lion asleep on his shoulder: the head on it, the body and tail hanging behind
    const x = CX - 7, y = sh - 3, c = CX - 6; // c: the middle of the sleeper's face
    for (let r = 8; r <= 12; r++) H(c - 3, c + 2, y + r, r === 8 ? "Y" : v.rain ? "c" : v.coat ? "J" : "Y"); // the suit shows under the chin in any weather
    H(x - 2, x - 1, y + 13, "z"); H(x + 1, x + 2, y + 13, "z"); H(x - 2, x - 1, y + 14, "z"); H(x + 1, x + 2, y + 14, "z");
    V(x - 3, y + 10, y + 13, "z"); H(x - 4, x - 3, y + 14, "R"); H(x - 4, x - 3, y + 15, "R");
    if (v.rain) for (let r = 1; r <= 6; r++) H(c - 5, c + 5, y + r, "c"); // his rain hood, pushed back behind the mane
    // the lion hood: two round ears, and the mane in golden tufts all round the face, none below the chin
    for (const e of [c - 3, c + 2]) { H(e, e + 1, y - 3, "z"); for (const r of [y - 2, y - 1]) { P(e - 1, r, "z"); H(e, e + 1, r, "I"); P(e + 2, r, "z"); } }
    H(c - 3, c + 3, y, "z"); P(c, y - 1, "G");
    H(c - 4, c + 4, y + 1, "z");
    for (let r = 2; r <= 7; r++) { H(c - 4, c - 3, y + r, "z"); H(c + 3, c + 4, y + r, "z"); if (r % 2) { P(c - 5, y + r, "G"); P(c + 5, y + r, "G"); P(c - 4, y + r, "G"); P(c + 4, y + r, "G"); } }
    // a child's small round face, asleep: two short thin lines for the shut eyes
    for (let r = 2; r <= 7; r++) { const w = r === 2 || r === 7 ? 2 : 3; H(c - w, c + w, y + r, "s"); }
    H(c - 2, c - 1, y + 4, "2"); H(c + 1, c + 2, y + 4, "2"); P(c, y + 6, "q");
    line(g, CX + 3, sh + 1, CX - 2, sh + 7, "u"); line(g, CX + 3, sh + 2, CX - 2, sh + 8, "u"); H(CX - 5, CX - 3, sh + 7, "s"); H(CX - 5, CX - 3, sh + 8, "s");
  }
  return out(g);
}
const sheet = (who, v) => POSES.map((p) => figure(WHO[who], v, p));
// The weathers the clothes know.
const WEARS = { "": {}, Wind: { wind: true }, Rain: { rain: true }, RainWind: { rain: true, wind: true }, Coat: { coat: true }, CoatWind: { coat: true, wind: true }, Snow: { coat: true, snow: true }, SnowWind: { coat: true, snow: true, wind: true }, Wet: { snow: true }, Hot: { hot: true } };
const FIGS = {};
for (const who of Object.keys(WHO)) for (const [w, v] of Object.entries(WEARS)) FIGS[who + w] = [who, v];
Object.assign(FIGS, { kingBare: ["king", { bare: true }], cookBare: ["cook", { bare: true }], cookFlop: ["cook", { flop: true }] });
for (const [w, v] of Object.entries(WEARS)) FIGS[`bearer${w}`] = ["cook", { ...v, carried: true }];
for (const [w, v] of Object.entries(WEARS)) FIGS[`masked${w}`] = ["mother", { ...v, masked: true }];

// ---- things
const rows = (a) => a;
// A covered plate: a white cloth tucked round, the rim under it. Open: one corner lifted on the pastries.
const PLATE = rows(["....WWW....", "..WWWWWWW..", ".WWWxWWWWW.", "WWWxWWWxWWW", "xWWWWWWWWWx", ".fFFFFFFFf.", "..fffffff.."]);
const PLATE_OPEN = rows(["..WW.......", ".WWWW...r..", "..WWW.G.rr.", "vvGGGGaGGG.", "xGaGGWWWWWx", ".fFFFFFFFf.", "..fffffff.."]);
const PASTRY = rows([".G.", "GaG", "GGG"]);
const BITTEN = rows(["..", "Ga", "GG"]);
const CROWN = rows(["G.G.G.G.G", "G.G.G.G.G", "GGGGGGGGG", "DDDDDDDDD"]);
const HAT = rows(["..WWWWW..", ".WWWxWWW.", "WWWWxWWWW", ".WWWxWWW.", "..WWWWW..", "..xxxxx.."]);
const SWEET = rows(["v.m.v", "vmmmv"]);
// unwrapped: the two ends of the paper spread wide, the sweet bare between them
const SWEET_OPEN = rows(["v.......v", "vv.rrr.vv", "vv.rrr.vv", "v.......v"]);
const SWEET2 = rows(["y.r.y", "yrrry"]);
// the handle at the top left (in the hand), the bowl with the filling low at the right
const SPOON = rows(["bb......", "..bb....", "....FMMF", ".....FF."]);
const BOWL = rows(["..PPPPP..", "lllllllll", ".lllllll.", "..bbbbb.."]);
const MASK = rows(["WWWWWWWWW", "WkkWWWkkW", "WWWW.WWWW", ".WW...WW.", "....b....", "....b....", "....b....", "....b...."]);
// two joined notes, dark with a light rim: seen on a white card and on the night
const NOTE_CORE = ["...QQQQQ", "...Q...Q", "...Q...Q", ".QQQ.QQQ", "QQQQQQQQ", ".QQ..QQ."];
const NOTES = (() => { const g = grid(10, 8), [P] = pen(g); NOTE_CORE.forEach((r, y) => [...r].forEach((c, x) => { if (c !== "Q") return; for (const dx of [-1, 0, 1]) for (const dy of [-1, 0, 1]) if (g[y + 1 + dy][x + 1 + dx] !== "Q") P(x + 1 + dx, y + 1 + dy, "W"); P(x + 1, y + 1, "Q"); })); return out(g); })();
const BREATH = rows([".xxx.", "xWWWx", ".xxx."]);
// The table with its dough rounds (d laid), dabs of filling (f) and the plate with n pale pastries.
function tableFrame(d, f, n, gone) {
  const g = grid(34, 12), [P, H, V] = pen(g);
  H(0, 33, 6, "E"); H(0, 33, 7, "b"); V(2, 8, 11, "E"); V(3, 8, 11, "b"); V(30, 8, 11, "E"); V(31, 8, 11, "b");
  for (let i = gone; i < d; i++) { const x = 8 + i * 3; H(x, x + 1, 4, "3"); H(x, x + 1, 5, "3"); if (i < f) P(x, 4, "a"); }
  H(24, 33, 5, "F");
  for (let i = 0; i < n; i++) { const x = 24 + (i % 3) * 3, y = i < 3 ? 2 : 1; H(x + 1, x + 1, y + 1, "3"); H(x, x + 2, y + 2, "3"); P(x + 1, y + 2, "a"); }
  return out(g);
}
const TABLE_KEYS = [];
for (let d = 0; d <= 6; d++) TABLE_KEYS.push([d, 0, 0, 0]);
for (let f = 1; f <= 6; f++) TABLE_KEYS.push([6, f, 0, 0]);
for (let n = 1; n <= 6; n++) { TABLE_KEYS.push([6, 6, n - 1, n]); TABLE_KEYS.push([6, 6, n, n]); }
const tableAt = (d, f, n, gone) => TABLE_KEYS.findIndex((k) => k[0] === d && k[1] === f && k[2] === n && k[3] === gone);
// The cat: 0 1 walk, 2 sit, 3 paw out, 4 head forward and down, seen from the side.
function catFrame(k) {
  const g = grid(16, 12), [P, H, V] = pen(g), c = "x", s = "f";
  const head = (x, y) => { P(x, y, c); P(x + 4, y, c); H(x, x + 1, y + 1, c); H(x + 3, x + 4, y + 1, c); for (let r = 2; r <= 4; r++) H(x, x + 4, y + r, c); P(x + 1, y + 2, "k"); P(x + 3, y + 2, "k"); P(x + 2, y + 3, "q"); };
  if (k < 2) { H(3, 10, 6, c); H(3, 10, 7, c); H(3, 10, 8, c); for (const x of k ? [4, 6, 8, 10] : [3, 7, 7, 11]) V(x, 9, 11, s); V(2, 3, 6, s); P(1, 2, s); head(10, 2); }
  else if (k === 4) { for (let r = 5; r <= 11; r++) H(2 - (r > 8 ? 1 : 0), 8, r, c); V(8, 9, 11, s); H(0, 2, 11, s); V(0, 7, 10, s); H(8, 10, 6, c); H(8, 10, 7, c); for (let r = 4; r <= 7; r++) H(9, 13, r, c); P(9, 2, c); H(9, 10, 3, c); P(12, 2, c); H(11, 12, 3, c); P(12, 5, "k"); H(14, 15, 6, c); H(14, 14, 7, c); P(15, 6, "q"); }
  else { for (let r = 5; r <= 11; r++) H(3 - (r > 8 ? 1 : 0), 9, r, c); V(8, 8, 11, s); H(0, 2, 11, s); P(0, 10, s); head(6, 1); if (k === 3) { H(10, 14, 8, c); P(15, 8, "W"); } }
  return out(g);
}
// The lion suit folded on the sill: the folded body with its two paws at the bottom, the mane hood
// lying on top of it (a shaggy ring round an empty face, two ears), and the long tail over the edge
// of the sill with its tuft (the last SUIT_HANG rows).
const SUIT_HANG = 8;
function suitFrame() {
  const g = grid(28, 24), [P, H, V] = pen(g);
  // the mane: a shaggy ring of long and short locks, darker inside, round the hood's empty face
  for (let y = 0; y < 16; y++) for (let x = 0; x < 17; x++) {
    const dx = x - 8, dy = y - 8, r = Math.hypot(dx, dy), at = ((((Math.atan2(dy, dx) + Math.PI) * 12) / (2 * Math.PI)) % 1), tip = 1 - Math.abs(2 * at - 1);
    if (r <= 6 + 2.8 * tip) P(x, y, r > 6 ? "h" : "R"); // pointed locks
    if (r <= 4.6) P(x, y, "Y");
    if (r <= 3.5) P(x, y, "o");
  }
  // two round ears on top, the suit's yellow
  for (const x of [1, 11]) { H(x + 1, x + 3, 0, "Y"); H(x, x + 4, 1, "Y"); H(x, x + 4, 2, "Y"); H(x + 1, x + 3, 3, "Y"); H(x + 2, x + 2, 1, "E"); H(x + 1, x + 3, 2, "E"); }
  // the folded body, its folds and two paws
  for (let y = 12; y <= 15; y++) H(1, 22, y, y === 14 ? "z" : "Y");
  for (const x of [2, 7]) { H(x, x + 3, 12, "Y"); H(x, x + 3, 11, "Y"); P(x + 1, 11, "z"); P(x + 3, 11, "z"); }
  // the tail, out of the body and over the edge
  H(23, 25, 13, "z"); V(25, 13, 19, "z"); V(24, 14, 19, "z"); for (let y = 20; y <= 23; y++) H(23 - (y === 21 || y === 22 ? 1 : 0), 26 + (y === 21 || y === 22 ? 1 : 0), y, "R");
  return out(g);
}
const SUIT = suitFrame();
// The home: a house wall with a wide open doorway. The room behind is see-through (homeSet lays
// a tint there), so the names of the cards under it can still be read.
function homeFrame() {
  const g = grid(70, 41), [, H, V] = pen(g);
  for (let y = 0; y < 5; y++) H(4 - y, 65 + y, y, y === 4 ? "a" : "d");
  for (let y = 5; y < 41; y++) { H(1, 3, y, "I"); H(66, 68, y, "I"); }
  H(3, 66, 5, "I"); H(3, 66, 6, "E"); V(3, 7, 40, "E"); V(66, 7, 40, "E"); H(4, 65, 7, "b"); // nothing else on the wall: no shelf behind a head
  return out(g);
}
// A neighbour's door: 0 shut, 1 ajar, 2 open.
function doorFrame(f, c) {
  const g = grid(28, 38), [P, H, V] = pen(g);
  for (let y = 0; y < 5; y++) H(4 - y, 23 + y, y, y === 4 ? "a" : c);
  for (let y = 5; y < 38; y++) H(1, 26, y, "I");
  H(3, 24, 5, "E"); V(3, 5, 37, "E"); V(24, 5, 37, "E");
  for (let y = 6; y < 38; y++) H(4, 23, y, f ? "i" : "E");
  if (f === 0) { for (const x of [9, 14, 19]) V(x, 7, 36, "b"); P(19, 22, "y"); }
  if (f === 1) { for (let y = 6; y < 38; y++) H(4, 14, y, "E"); V(9, 7, 36, "b"); P(12, 22, "y"); }
  if (f === 2) { V(4, 6, 37, "E"); V(5, 6, 37, "b"); }
  return out(g);
}
// A window in a wall, with a sill inside the pane.
function sillFrame(night) {
  const g = grid(44, 30), [P, H, V] = pen(g);
  for (let y = 0; y < 30; y++) H(0, 43, y, "I");
  for (let y = 3; y <= 25; y++) H(3, 40, y, night ? "Q" : "i");
  H(2, 41, 2, "E"); V(2, 2, 27, "E"); V(41, 2, 27, "E"); H(2, 41, 26, "W"); H(2, 41, 27, "E");
  V(4, 3, 20, "m"); V(39, 3, 20, "m"); V(5, 3, 14, "m"); V(38, 3, 14, "m");
  return out(g);
}
// The hall's things: the platform, the curtain rail, a window (weather frames), chairs, the curtain.
const platformFrame = () => { const g = grid(66, 5), [, H] = pen(g); H(0, 65, 0, "l"); H(0, 65, 1, "E"); H(0, 65, 2, "E"); H(0, 65, 3, "b"); H(0, 65, 4, "a"); return out(g); };
const WINDOWS = ["dawn", "morning", "afternoon", "dusk", "night"];
function windowFrame(sky, wx, t) {
  const g = grid(20, 12), [P, H, V] = pen(g);
  const c = sky === "night" ? "Q" : sky === "dusk" ? "m" : wx === "fog" ? "x" : wx === "rain" || wx === "snow" ? "N" : "v";
  for (let y = 0; y < 12; y++) H(0, 19, y, y === 0 || y === 11 ? "E" : wx === "fog" && y % 3 ? "x" : c);
  if (wx === "rain") for (let i = 0; i < 9; i++) { const x = 1 + ((i * 7) % 17), y = 1 + ((i * 5 + t * 3) % 8); P(x, y, "g"); P(x, y + 1, "g"); P(x, y + 2, "v"); }
  if (wx === "snow") for (let i = 0; i < 10; i++) P(1 + ((i * 7 + t) % 18), 1 + ((i * 5 + t * 3) % 10), "n");
  if (wx === "fog") for (const y of [3, 8]) H(1, 18, y + t, "F");
  V(0, 0, 11, "E"); V(19, 0, 11, "E"); V(10, 0, 11, "E"); H(0, 19, 5, "E");
  return out(g);
}
const railFrame = () => { const g = grid(68, 2), [P, H] = pen(g); H(0, 67, 0, "D"); P(0, 1, "D"); P(67, 1, "D"); return out(g); };
const chairsFrame = () => { const g = grid(46, 6), [, H, V] = pen(g); for (let i = 0; i < 4; i++) { const x = 1 + i * 11; H(x, x + 9, 0, "E"); H(x, x + 9, 1, "b"); V(x, 0, 5, "E"); V(x + 9, 0, 5, "E"); H(x, x + 9, 3, "E"); } return out(g); }; // low: under the heads
// The curtain, plain red, gathered toward its right end as it opens (k 0 shut … 4 open).
const CURTAIN_W = [64, 48, 32, 20, 9];
function curtainFrame(k) {
  const g = grid(64, 30), [, H, V] = pen(g), w = CURTAIN_W[k];
  for (let x = 64 - w; x < 64; x++) { const fold = Math.floor((x * 64) / w / 4) % 3; V(x, 0, 29, fold === 0 ? "d" : "r"); }
  H(64 - w, 63, 0, "d"); H(64 - w, 63, 29, "d");
  return out(g);
}
// Four of the audience from behind, on their chairs: 0 sitting, 1 2 clapping, 3 the mother's half-mask up, 4 5 clapping with it.
function audienceFrame(f) {
  const g = grid(48, 26), [P, H, V] = pen(g);
  const clap = f === 1 || f === 4 ? 1 : f === 2 || f === 5 ? 2 : 0;
  const cols = ["T", "J", "m", "m"];
  for (let i = 0; i < 4; i++) {
    const x = 1 + i * 11, cx = x + 4;
    for (let y = 18; y <= 25; y++) H(x + 1, x + 8, y, i === 3 ? "m" : cols[i]);
    H(x + 2, x + 7, 17, cols[i]);
    for (let y = 11; y <= 16; y++) H(cx - 2, cx + 3, y, i === 1 ? "b" : i === 2 ? "h" : "a");
    H(cx - 1, cx + 2, 10, i === 2 ? "h" : "a");
    if (i === 3) { H(cx - 1, cx + 2, 15, "a"); H(cx, cx + 1, 17, "s"); }
    if (i === 0) crownOn(P, H, cx, 10, "G", false);
    if (i === 1) crownOn(P, H, cx, 10, "F", false);
    if (i === 2) { H(cx - 2, cx + 3, 10, "W"); for (const x of [cx - 4, cx + 3]) { P(x + 1, 3, "W"); for (let r = 4; r <= 8; r++) H(x, x + 2, r, "W"); V(x + 1, 5, 8, "9"); H(x < cx ? x + 1 : x, x < cx ? x + 2 : x + 1, 9, "W"); } } // a bunny-ear band, the two ears well apart
    H(x, x + 9, 22, "E"); H(x, x + 9, 23, "b");
    if (clap && !(f >= 3 && i === 3)) { // two arms up, the hands meeting over the head
      const gap = clap === 1 ? 2 : 0;
      for (const [sx, hx] of [[x, cx - 2 - gap], [x + 9, cx + 1 + gap]]) {
        for (let d = 0; d < 2; d++) line(g, sx + (sx < cx ? d : -d), 18, hx + (sx < cx ? d : -d), 5, cols[i]);
        H(hx, hx + 1, 2, "s"); H(hx, hx + 1, 3, "s"); H(hx, hx + 1, 4, "s");
      }
    }
  }
  if (f >= 3) { // her mask, held up on its stick beside her head
    MASK.slice(0, 4).forEach((row, r) => [...row].forEach((ch, c) => { if (ch !== ".") P(37 + c, 1 + r, ch); }));
    V(41, 5, 15, "b"); line(g, 42, 19, 41, 15, "m"); H(40, 42, 14, "s"); H(40, 42, 15, "s");
  }
  return out(g);
}
const art = (frames, o) => ({ frames, pal: PU_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(FIGS).map(([n, [who, v]]) => [n, art(sheet(who, v))])),
  plate: art([PLATE]), plateOpen: art([PLATE_OPEN]), pastry: art([PASTRY]), bitten: art([BITTEN]), crown: art([CROWN]), hat: art([HAT]),
  sweet: art([SWEET]), sweet2: art([SWEET2]), sweetOpen: art([SWEET_OPEN]), spoon: art([SPOON]), bowl: art([BOWL]), mask: art([MASK]), notes: art([NOTES], { ring: false }),
  breath: art([BREATH], { ring: false }), table: art(TABLE_KEYS.map((k) => tableFrame(...k))), cat: art([0, 1, 2, 3, 4].map(catFrame)),
  suit: art([SUIT]), home: art([homeFrame()]), door: art([0, 1, 2].map((f) => doorFrame(f, "d"))), door2: art([0, 1, 2].map((f) => doorFrame(f, "T"))),
  sill: art([sillFrame(false), sillFrame(true)]), platform: art([platformFrame()]), rail: art([railFrame()], { ring: false }), chairs: art([chairsFrame()]),
  window: art(WINDOWS.flatMap((s) => ["clear", "rain", "snow", "fog"].flatMap((w) => [windowFrame(s, w, 0), windowFrame(s, w, 1)])), { ring: false }),
  curtain: art([0, 1, 2, 3, 4].map(curtainFrame)), audience: art([0, 1, 2, 3, 4, 5].map(audienceFrame)),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
// The scenes of this part of the day, in their order: the first opens.
function sceneOf(ctx) {
  const p = ctx.phase, small = p === "dawn" || (p === "night" && ctx.rising === true);
  if (small) return ["quiet"];
  if (ctx.part === "lead") return p === "dusk" ? ["dress-up", "walk"] : p === "night" ? ["hall", "walk-home"] : ["make"];
  return p === "night" ? ["quiet"] : p === "afternoon" ? ["gifts", "swap"] : ["gifts"];
}
// Which of them the n-th sequence of this part of the day plays (from 0): the dressing up once, then the walk; else in turn.
const pick = (list, n) => list[list[0] === "dress-up" ? Math.min(n, 1) : n % list.length];
// What the weather does to the clothes and the walk.
function planOf(ctx) {
  const f = ctx.family, storm = WILD(f), rain = f === "rain" || storm, snow = f === "snow";
  const coat = !rain && (snow || ctx.band === "freezing");
  const hot = !rain && !coat && Number.isFinite(ctx.temperature) && ctx.temperature >= 25;
  const wind = !hot && windOf(ctx) >= 2;
  const wear = rain ? (wind ? "RainWind" : "Rain") : coat ? (snow ? "Snow" : "Coat") + (wind ? "Wind" : "") : hot ? "Hot" : wind ? "Wind" : "";
  return { rain, storm, snow, coat, hot, wind, wear, glow: ctx.phase === "night" || f === "fog", breath: ctx.band === "freezing", hurry: storm };
}
// Which form a scene takes on a card w px wide (0: none): "full", "small", or "walk" (along the bottom, or across a card).
function formOf(scene, w) {
  if (scene === "hall") return w >= 260 ? "full" : w >= 170 ? "small" : "walk";
  if (scene === "gifts") return w >= 200 ? "full" : w >= 170 ? "small" : "walk";
  if (scene === "quiet") return w >= 100 ? "full" : "walk";
  if (scene === "walk" || scene === "walk-home") return w >= 170 ? "full" : "walk";
  return w >= 170 ? "full" : "walk";
}

// ---- the stage
const CARD_ROOM = { hall: 84, make: 84, "dress-up": 84, swap: 84, gifts: 80, quiet: 62, walk: 66, "walk-home": 66 };
const floorOf = (card) => card.top - (card.cap ? 2 : 0);
function chooseCard(run, scene, turn) {
  const need = CARD_ROOM[scene], cards = DECOR.forPass(run.owner).filter((c) => c.room >= need && c.top < innerHeight * 0.95);
  const want = scene === "hall" ? 260 : scene === "gifts" ? 200 : scene === "quiet" ? 100 : 170;
  let pool = cards.filter((c) => c.width >= want);
  if (!pool.length) pool = cards.filter((c) => c.width >= (scene === "quiet" ? 100 : 170));
  if (!pool.length) return null;
  const list = blankFirst(byTop(pool), { w: Math.min(want, 150), up: need });
  if (scene === "gifts") return list[turn % Math.min(2, list.length)];
  return scene === "walk" || scene === "walk-home" ? blankFirst(byTop(pool, (c) => c.width >= Math.max(...pool.map((k) => k.width)) - 20), { w: 150, up: need })[0] : list[0];
}
// A set that stands on the chosen card for one scene: the html, drawn anew after a scroll.
function setOn(run, card, id, w, h, paint, data = {}) {
  const d = run.decorate({
    id, zone: "top", h, inset: 0, sink: 2, slide: false, data: { ...data },
    pick: (cs) => cs.filter((c) => c.el === card.el),
    draw: (box) => { box.el.innerHTML = paint(box, box.data); },
    grow: (box) => fadeIn(box, 500), leave: fadeOut,
  });
  return d;
}
const retireSet = (run, d) => { if (d && !d.dead) DECOR.retire(d); };
// The left of a thing w px wide in a box, its middle at `mid` px from the card's left.
const leftIn = (box, mid, w) => Math.round(box.card.l + mid - w / 2 - box.x);

// ---- the people
// the king's name, written out for the self-test's conformance check
const LEADER = { name: "king" };
const MOUTH = { kid: [10, 46], adult: [10, 36], small: [10, 50] };
function person(X, who, o = {}) {
  const { C, S, P, run } = X, kind = o.sheet || who + (o.plain ? "" : P.wear);
  const sp = S[FIGS[kind] ? kind : who + (P.snow ? "Wet" : "")];
  const a = C.actor(sp, o.name || (who === "king" ? LEADER.name : who), { speed: X.speed, dress: (el) => {
    if (X.indoor) return;
    if (P.glow) run.glow(el, 44, 26, 44);
    if (P.breath) { // a walker's breath travels ahead with him, so that he does not walk into it
      let last = null, moving = false;
      follow(run, el, (pos) => { moving = last != null && Math.abs(pos.x - last) > 1; last = pos.x; }, 150);
      follow(run, el, breather(run, MOUTH[WHO[who].size], { every: 1500, fx: (r, x, y) => { const p = actorAt(el); rise(r, r.stage, S.breath, x, y + 4, { up: 6, dx: (p ? p.d : 1) * (10 + (moving ? Math.min(60, X.speed) : 0)), ms: 1000 }); } }), 120);
    }
  } });
  a.el.dataset.sheet = kind;
  if (X.card == null) a.el.dataset.sfFixed = "";
  C.place(a, -200, X.y, 1);
  a.el.style.opacity = "0";
  return a;
}
const fade = (X, a, to, ms = 300) => X.C.move(a.el, [{ opacity: +a.el.style.opacity }, { opacity: to }], ms);
// A picture held by actor a, its bottom middle at (ax, ay) of the figure's grid (unmirrored).
function hold(X, a, name, ax, ay, look = name) {
  const sp = X.S[name];
  return X.run.wear(a.el, sp, (ax + 1) * 2 - sp.w / 2, (ay + 1) * 2 - sp.h, look);
}
const spot = (a, ax, ay) => ({ x: a.x + a.d * ((ax + 1) * 2 - a.w / 2), y: a.y - a.h + (ay + 1) * 2 });
const topOf = (who) => FH - SIZES[WHO[who].size].H;
const shOf = (who) => topOf(who) + 7;
// a plate is carried at the belly: the mouth and the chin stay free (its art ends one row above ay)
const plateY = (who) => shOf(who) + (WHO[who].size === "adult" ? 10 : 8);
const holdPlate = (X, a, who, name = "plate") => hold(X, a, name, CX + 4, plateY(who) + (name === "plateOpen" ? 1 : 0), "plate");
const reachPlate = (X, a, who) => hold(X, a, "plate", CX + 6, plateY(who), "plate");
const unhold = (a, look) => { const el = a.el.querySelector(`[data-look="${look}"]`); if (el) el.remove(); };
// A little thing of its own on the stage, its bottom middle at (x, y).
function thing(X, name, x, y, o = {}) {
  const a = X.C.actor(X.S[name], o.name || name, { speed: X.speed });
  if (X.card == null) a.el.dataset.sfFixed = "";
  X.C.place(a, x, y, o.d || 1);
  if (o.fade) { a.el.style.opacity = "0"; fade(X, a, 1, o.fade); }
  return a;
}
const slide = (X, a, x, y, ms) => {
  const from = X.C.at(a, a.x, a.y);
  a.x = x; a.y = y;
  return X.C.move(a.el, [from, X.C.at(a, x, y)], ms, "ease-in-out");
};
// Walk to x laden (the frames f and f+1) or free, then stand in `stand`.
async function go(X, a, x, o = {}) {
  a.carry = o.carry != null ? o.carry : null;
  await $(X.C.walk(a, X.L, x));
  X.C.pose(a, o.stand != null ? o.stand : HF.stand, o.d || a.d);
  return true;
}
// In at the card's left end (standing on its edge, fading in), walking to x.
async function enter(X, a, delay, x, o = {}) {
  await $(X.C.wait(delay));
  X.C.place(a, X.x0, X.y, 1);
  fade(X, a, 1, 350);
  return go(X, a, x, o);
}
// On to the right end, fading out as it gets there.
async function goOff(X, a, o = {}) {
  const ms = (Math.abs(X.x1 - a.x) / a.speed) * 1000;
  X.run.later(Math.max(0, ms - 450), () => { if (!X.C.halted) fade(X, a, 0, 420); });
  return go(X, a, X.x1, o);
}
// The speed of a crossing of len px: never over secs seconds.
const speedFor = (len, secs, least = 40) => Math.max(least, Math.round(len / secs));
// a sound mark, beside the mouth on the side the person looks to
const marks = (X, a, who, at = 9) => {
  const m = spot(a, CX + 9, topOf(who) + at);
  rise(X.run, X.run.stage, X.S.notes, m.x, m.y, { up: 6, dx: a.d * 10, ms: 1100 });
};
// The plate from one pair of hands to the other: it crosses while both reach for it.
async function passPlate(X, from, fw, to, tw) {
  const a = spot(from, CX + 6, plateY(fw)), b = spot(to, CX + 6, plateY(tw));
  const p = thing(X, "plate", a.x, a.y, { name: "handover" });
  unhold(from, "plate");
  await $(slide(X, p, b.x, b.y, 450));
  reachPlate(X, to, tw);
  p.el.remove();
}
// The neighbour's two sweets, in the hand; each goes from it into the lion's cupped hands.
const offerSweets = (X, N, who) => { hold(X, N, "sweet", CX + 9, shOf(who) + 11); hold(X, N, "sweet2", CX + 13, shOf(who) + 11); };
async function giveSweets(X, N, who, Li) {
  for (const [name, at, to] of [["sweet", 9, 2], ["sweet2", 13, 7]]) {
    const a = spot(N, CX + at, shOf(who) + 11), b = spot(Li, CX + to, shOf("lion") + 5);
    unhold(N, name);
    const t = thing(X, name, a.x, a.y, { name: "sweet" });
    await $(slide(X, t, b.x, b.y, 600));
    hold(X, Li, name, CX + to, shOf("lion") + 5);
    t.el.remove();
    await $(X.C.wait(300));
  }
}
// the sweets go along in his hands as he walks
const carrySweets = (X, Li) => { for (const [name, at] of [["sweet", -1], ["sweet2", 8]]) { unhold(Li, name); hold(X, Li, name, CX + at, shOf("lion") + 7); } };

// ---- the file on the way: in at one end, across, out at the other
// list: [who, opts]; front first. Each follows one body and a half behind.
const GAP = 34;
async function file(X, list) {
  const { C, P } = X, speed = Math.round(speedFor(X.x1 - X.x0, 13, 34) * (P.hurry ? LOOKS.HURRY : 1));
  X.speed = speed;
  const M = list.map(([who, o = {}]) => ({ a: person(X, who, o), who, o }));
  if (X.after) X.after(M);
  await Promise.all(M.map(async ({ a, who, o }, i) => {
    let carry = o.carry != null ? o.carry : null, stand = o.stand;
    if (P.hot && who === "lion" && carry == null) { carry = HF.fan[0]; stand = HF.fan[1]; }
    else if (P.storm && i && carry == null) carry = HF.walk; // a hand to the cape in front
    await $(C.wait((i * GAP * 1000) / speed));
    C.place(a, X.x0, X.y, 1);
    fade(X, a, 1, 350);
    await goOff(X, a, { carry, stand });
  }));
}
// The family on the way to the hall (home: back from it, the lion asleep on his father's shoulder).
const family = (X, home) => (home
  ? [["king"], ["princess"], ["mother"], ["cook", { sheet: `bearer${X.P.wear}`, name: "cook" }]]
  : [["king"], ["princess"], ["lion", X.P.hot ? {} : { carry: HF.tail, stand: HF.tailStand }], ["mother", { sheet: `masked${X.P.wear}` }], ["cook"]]);
async function walking(X, home) {
  if (!home) X.after = (M) => hold(X, M[3].a, "mask", CX + 7, shOf("mother") + 2);
  await file(X, family(X, home));
}
// ---- along the bottom of the screen, or where no scene finds its card
async function alongBottom(X, ctx) {
  const { C, P } = X, day = ctx.part === "day";
  if (!day && (ctx.phase === "morning" || ctx.phase === "afternoon")) { // the mother and the small child with a bowl
    X.after = (M) => hold(X, M[0].a, "bowl", CX + 4, shOf("mother") + 6);
    return file(X, [["mother", { carry: HF.walk, stand: HF.hold }], ["child"]]);
  }
  if (!day) return walking(X, false);
  // they meet a neighbour: the king hands the plate over and steps back, the lion comes up and gets
  // two sweets from her hand; she goes on first, so that nobody passes behind her head
  X.speed = speedFor(X.x1 - X.x0, 12, 34) * (P.hurry ? LOOKS.HURRY : 1);
  const K = person(X, "king"), Li = person(X, "lion"), Pr = person(X, "princess"), N = person(X, "woman", { name: "neighbour" });
  const meet = Math.round(X.x0 + (X.x1 - X.x0) * 0.6);
  holdPlate(X, K, "king");
  C.place(N, meet, X.y, -1);
  fade(X, N, 1, 500);
  await Promise.all([
    enter(X, K, 0, meet - 34, { carry: HF.walk, stand: HF.hold }),
    enter(X, Li, (GAP * 1000) / X.speed, meet - 34 - GAP),
    enter(X, Pr, (2 * GAP * 1000) / X.speed, meet - 34 - 2 * GAP),
  ]);
  unhold(K, "plate"); C.pose(K, HF.reach, 1); reachPlate(X, K, "king");
  C.pose(N, HF.reach, -1);
  marks(X, K, "king");
  await $(C.wait(700));
  await passPlate(X, K, "king", N, "woman");
  await $(C.wait(400));
  unhold(N, "plate"); C.pose(N, HF.hold, -1); holdPlate(X, N, "woman");
  unhold(N, "plate"); C.pose(N, HF.giveFull, -1); hold(X, N, "plate", CX - 7, plateY("woman"));
  offerSweets(X, N, "woman");
  await Promise.all([go(X, K, meet - 34 - GAP, { d: 1 }), slide(X, Li, meet - 30, X.y, 600)]);
  C.pose(Li, HF.cup, 1);
  await $(C.wait(600));
  await giveSweets(X, N, "woman", Li);
  await $(C.wait(500));
  unhold(N, "plate"); C.pose(N, HF.hold, 1); holdPlate(X, N, "woman");
  C.pose(Li, HF.hold, 1); carrySweets(X, Li);
  C.pose(K, HF.stand, 1);
  const beat = (GAP * 1000) / X.speed;
  await Promise.all([
    goOff(X, N, { carry: HF.walk, stand: HF.hold }),
    C.wait(beat).then(() => goOff(X, Li, { carry: HF.walk, stand: HF.hold })),
    C.wait(2 * beat).then(() => goOff(X, K)),
    C.wait(3 * beat).then(() => goOff(X, Pr)),
  ]);
}
async function catCrosses(X) {
  const { C } = X, a = X.C.actor(X.S.cat, "cat", { speed: speedFor(X.x1 - X.x0, 9, 30), n: 2, cycle: 400 });
  if (X.card == null) a.el.dataset.sfFixed = "";
  C.place(a, X.x0, X.y, 1);
  a.el.style.opacity = "0";
  fade(X, a, 1, 400);
  X.run.later(Math.max(0, ((X.x1 - X.x0) / a.speed) * 1000 - 500), () => { if (!C.halted) fade(X, a, 0, 450); });
  await $(C.walk(a, X.L, X.x1));
}

// ---- the evening before: the baking, the dressing up, the show in the hall
function homeSet(X) {
  const { run, card, S, ctx } = X;
  const w = card.width, mid = Math.min(w / 2, Math.max(76, w * 0.5)), lit = ctx.phase === "dusk" || ctx.phase === "night" ? 1 : 0;
  X.mid = Math.round(card.l + mid);
  X.set = setOn(run, card, "pu-home", 142, 84, (box) => (lit ? steadyGlowHtml(90, leftIn(box, mid, 0), box.h - 36, { opacity: 0.7 }) : "")
    + `<div style="position:absolute;left:${leftIn(box, mid, 124)}px;top:${box.h - S.home.h + 14}px;width:124px;height:${S.home.h - 14}px;background:${lit ? "rgba(214,170,110,0.45)" : "rgba(120,160,165,0.5)"}"></div>`
    + frameHtml(S.home, 0, leftIn(box, mid, S.home.w), box.h - S.home.h, { foot: true, attrs: "data-home" }));
  return X.mid;
}
async function standing(X, a, x, d) { X.C.place(a, x, X.y, d); await $(fade(X, a, 1, 500)); return true; }
async function make(X) {
  const { C, y } = X;
  const mid = homeSet(X);
  const M = person(X, "mother", { plain: true }), K = person(X, "child", { plain: true });
  const T = C.actor(X.S.table, "table");
  C.place(T, mid, y, 1);
  T.el.style.opacity = "0";
  // the table's grid column c (art) on the screen
  const col = (c) => mid - 36 + (c + 1) * 2;
  const set = (d, f, n, gone) => { C.pose(T, tableAt(d, f, n, gone), 1); T.el.dataset.n = n; T.el.dataset.filled = f; };
  set(0, 0, 0, 0);
  fade(X, T, 1, 500);
  // the bowl of filling at the table's left end, where the spoon is laid down after
  const bowlX = mid - 27;
  const B = thing(X, "bowl", bowlX, y - 10, { name: "filling", fade: 500 });
  await Promise.all([standing(X, M, mid + 30, -1), standing(X, K, mid - 42, 1)]);
  T.el.parentNode.appendChild(T.el);
  B.el.parentNode.appendChild(B.el);
  C.pose(K, HF.spoon, 1);
  // the spoon's handle in the child's hand; its bowl reaches the dough
  const spoonAt = (dip) => { unhold(K, "spoon"); hold(X, K, "spoon", CX + 12, shOf("child") + 2 + dip); };
  spoonAt(0);
  for (let i = 1; i <= 6; i++) { // she lays out the rounds
    await $(slide(X, M, col(8 + (i - 1) * 3) + 14, y - 2, 180));
    C.pose(M, HF.knead, -1);
    await $(C.wait(220));
    set(i, 0, 0, 0);
    await $(C.wait(150));
    C.pose(M, HF.stand, -1);
  }
  await $(slide(X, M, mid + 34, y - 2, 300));
  for (let i = 1; i <= 6; i++) { // a dab of filling on each
    await $(slide(X, K, col(8 + (i - 1) * 3) - 26, y, 220));
    spoonAt(1); // dips to the round
    await $(C.wait(420));
    set(6, i, 0, 0);
    spoonAt(0);
    await $(C.wait(180));
  }
  // she lays the spoon in the bowl, its handle leaning on the rim, and only then lets go
  await $(slide(X, K, bowlX - 28, y, 450));
  spoonAt(-1);
  await $(C.wait(250));
  const laidSpoon = thing(X, "spoon", bowlX - 4, y - 14, { name: "laid-spoon" });
  B.el.parentNode.insertBefore(laidSpoon.el, B.el);
  unhold(K, "spoon");
  await $(C.wait(350));
  C.pose(K, HF.stand, 1); // and stays clear of the handle, which would else stand at his mouth
  for (let i = 1; i <= 6; i++) { // folded, one by one onto the plate
    await $(slide(X, M, col(8 + (i - 1) * 3) + 14, y - 2, 160));
    C.pose(M, HF.knead, -1);
    await $(C.wait(160));
    set(6, 6, i - 1, i);
    const from = { x: col(8 + (i - 1) * 3), y: y - 12 }, to = { x: col(25 + ((i - 1) % 3) * 3), y: y - 12 };
    const p = thing(X, "pastry", from.x, from.y, { name: "dough" });
    p.el.style.filter = "saturate(0.45) brightness(1.15)";
    await $(Promise.all([slide(X, p, to.x, to.y, 380), slide(X, M, to.x + 14, y - 2, 380)]).then((r) => r.every(Boolean)));
    set(6, 6, i, i);
    p.el.remove();
    await $(C.wait(150));
  }
  C.pose(M, HF.smile, -1);
  C.pose(K, HF.smile, 1);
  await $(C.wait(1600));
  await Promise.all([M, K, T, B, laidSpoon].map((a) => fade(X, a, 0, 500)));
}
async function dressUp(X) {
  const { C, P, y } = X;
  const mid = homeSet(X);
  const K = person(X, "king", { sheet: "kingBare", plain: true }), Pr = person(X, "princess", { plain: true }), F = person(X, "cook", { sheet: "cookBare", plain: true });
  const sk = shOf("princess"), top = topOf("king");
  await Promise.all([standing(X, Pr, mid - 42, 1), standing(X, K, mid - 18, -1), standing(X, F, mid + 38, -1)]);
  C.pose(Pr, HF.hold, 1);
  const inHands = () => hold(X, Pr, "crown", CX + 4, sk + 7), high = () => hold(X, Pr, "crown", CX + 9, sk);
  inHands();
  const hat = () => hold(X, F, "hat", CX + 5, shOf("cook") + 8);
  C.pose(F, HF.hold, -1);
  hat();
  await $(C.wait(1200));
  C.pose(K, HF.bow, -1); // he bends his head for it
  await $(C.wait(500));
  unhold(Pr, "crown");
  C.pose(Pr, HF.crowning, 1);
  high();
  await $(C.wait(700));
  C.swap(K, X.S.king);
  unhold(Pr, "crown");
  await $(C.wait(600));
  C.pose(K, HF.stand, -1);
  C.pose(Pr, HF.push, 1); // and straightens her own
  await $(C.wait(1200));
  C.pose(Pr, HF.smile, 1);
  C.pose(K, HF.smile, -1);
  await $(C.wait(500));
  // the cook's hat
  unhold(F, "hat");
  C.pose(F, HF.up, -1);
  const h = thing(X, "hat", spot(F, CX + 5, shOf("cook") + 8).x, spot(F, CX + 5, shOf("cook") + 8).y);
  await $(slide(X, h, F.x, F.y - F.h + (topOf("cook") + 3) * 2, 800));
  C.swap(F, X.S.cookFlop); await $(C.wait(250));
  h.el.remove();
  C.pose(F, HF.stand, -1);
  F.el.dataset.hat = "flop";
  await $(C.wait(1800));
  C.pose(F, HF.push, -1); // he props it up
  await $(C.wait(700));
  C.swap(F, X.S.cook); await $(C.wait(250));
  C.pose(F, HF.push, -1);
  F.el.dataset.hat = "up";
  await $(C.wait(700));
  C.pose(F, HF.smile, -1);
  await $(C.wait(1500));
  await Promise.all([K, Pr, F].map((a) => fade(X, a, 0, 500)));
}
const hallGeom = (w) => { const W = Math.min(w, 320), l = (w - W) / 2; return { w: W, l, plat: l + 70, cook: l + 150, aud: l + W - 48, win: l + W - 46 }; };
async function hall(X) {
  const { C, S, run, card, P, ctx } = X, G = hallGeom(card.width), y = X.y;
  const sky = ctx.phase === "dawn" ? 0 : WINDOWS.indexOf(ctx.phase) < 0 ? 4 : WINDOWS.indexOf(ctx.phase);
  const wx = P.rain ? 1 : P.snow ? 2 : ctx.family === "fog" ? 3 : 0;
  const d = setOn(run, card, "pu-hall", G.w, 84, (box, data) => {
    const at = (mid, sp, up = 0, f = 0, attrs = "") => frameHtml(sp, f, leftIn(box, mid, sp.w), box.h - sp.h - up, { foot: true, attrs });
    return `<div data-wall style="position:absolute;left:${leftIn(box, G.l + G.w / 2, G.w)}px;top:${box.h - 82}px;width:${G.w}px;height:82px;background:rgba(190,150,115,0.34);border-radius:3px"></div>`
      + (ctx.phase === "night" ? steadyGlowHtml(110, leftIn(box, G.plat, 0), box.h - 40, { opacity: 0.6 }) : "")
      + at(G.win, S.window, 54, (sky * 4 + wx) * 2 + (data.t || 0), `data-window="${["clear", "rain", "snow", "fog"][wx]}"`)
      + at(G.plat, S.platform, 0, 0, "data-platform") + at(G.plat, S.rail, 70, 0, "data-rail") + at(G.aud, S.chairs, 0, 0, "data-chairs");
  }, { t: 0 });
  if (wx) for (let i = 1; i < 60; i++) run.later(i * 420, () => { if (!d.dead && !d.leaving) setDecor(d, "t", i % 2); });
  X.set = d;
  const py = y - 8, at = (v) => card.l + v;
  const K = person(X, "king", { plain: true }), Li = person(X, "lion", { plain: true }), Pr = person(X, "princess", { plain: true }), F = person(X, "cook", { plain: true });
  for (const [a, dx, dir] of [[K, -34, 1], [Li, 0, 1], [Pr, 29, -1]]) { C.place(a, at(G.plat + dx), py, dir); C.pose(a, HF.stand, dir); a.el.style.opacity = "1"; a.el.style.visibility = "hidden"; }
  const cur = thing(X, "curtain", at(G.plat), py, { name: "curtain" });
  cur.el.style.opacity = "0";
  const A = thing(X, "audience", at(G.aud), y, { name: "audience", fade: 500 });
  C.place(F, at(G.cook), y, -1);
  const curtain = (k) => { C.pose(cur, k, 1); cur.el.dataset.open = k; };
  curtain(0);
  await Promise.all([fade(X, cur, 1, 500), fade(X, F, 1, 500)]);
  for (const a of [K, Li, Pr]) a.el.style.visibility = "";
  await $(C.wait(1800));
  // the cook pulls the curtain aside
  for (let k = 1; k <= 4; k++) { C.pose(F, k % 2 ? HF.side : HF.hold, -1); await $(C.wait(260)); curtain(k); await $(C.wait(260)); }
  C.pose(F, HF.smile, -1);
  await $(C.wait(1200));
  // the king steps forward and bows; the princess curtsies; the lion roars
  await $(slide(X, K, K.x - 4, y - 3, 500));
  C.pose(K, HF.bow, 1);
  await $(C.wait(1300));
  C.pose(K, HF.stand, 1);
  C.pose(Pr, HF.curtsy, -1);
  await $(C.wait(1300));
  C.pose(Pr, HF.stand, -1);
  C.pose(Li, HF.up, 1);
  for (let i = 0; i < 3; i++) { marks(X, Li, "lion", -4); await $(C.wait(400)); }
  C.pose(Li, HF.stand, 1);
  C.pose(K, HF.slip, 1);
  await $(C.wait(1500));
  C.pose(K, HF.push, 1);
  await $(C.wait(900));
  C.pose(K, HF.stand, 1);
  // the audience claps, the mother lifts her half-mask and lowers it
  for (let i = 0; i < 6; i++) { C.pose(A, 1 + (i % 2), 1); await $(C.wait(260)); }
  C.pose(A, 3, 1);
  await $(C.wait(700));
  for (let i = 0; i < 6; i++) { C.pose(A, 4 + (i % 2), 1); await $(C.wait(260)); }
  C.pose(A, 3, 1);
  await $(C.wait(800));
  C.pose(A, 0, 1);
  await $(slide(X, K, K.x + 4, py, 400));
  // the three bow together, and the cook draws the curtain shut
  for (const a of [K, Li, Pr]) C.pose(a, HF.bow, a.d);
  for (let i = 0; i < 4; i++) { C.pose(A, 1 + (i % 2), 1); await $(C.wait(320)); }
  C.pose(A, 0, 1);
  for (const a of [K, Li, Pr]) C.pose(a, HF.stand, a.d);
  await $(C.wait(500));
  for (let k = 3; k >= 0; k--) { C.pose(F, k % 2 ? HF.side : HF.hold, -1); await $(C.wait(260)); curtain(k); await $(C.wait(260)); }
  for (const a of [K, Li, Pr]) a.el.style.visibility = "hidden";
  C.pose(F, HF.smile, -1);
  await $(C.wait(1200));
  await Promise.all([cur, A, F].map((a) => fade(X, a, 0, 500)));
}
// A narrow card: the three children bow, no audience.
async function bows(X) {
  const { C } = X, mid = X.card.l + X.card.width / 2;
  X.speed = speedFor(X.card.width, 5, 45);
  const K = person(X, "king"), Li = person(X, "lion"), Pr = person(X, "princess");
  await Promise.all([
    enter(X, K, 0, mid + 38, { d: -1 }),
    enter(X, Li, (GAP * 1000) / X.speed, mid),
    enter(X, Pr, (2 * GAP * 1000) / X.speed, mid - 38),
  ]);
  C.pose(K, HF.bow, 1); await $(C.wait(1200)); C.pose(K, HF.stand, 1);
  C.pose(Pr, HF.curtsy, 1); await $(C.wait(1200)); C.pose(Pr, HF.stand, 1);
  C.pose(Li, HF.up, 1);
  for (let i = 0; i < 3; i++) { marks(X, Li, "lion", -4); await $(C.wait(400)); }
  C.pose(Li, HF.stand, 1);
  C.pose(K, HF.slip, 1); await $(C.wait(1200)); C.pose(K, HF.push, 1); await $(C.wait(800));
  for (const a of [K, Li, Pr]) C.pose(a, HF.bow, 1);
  await $(C.wait(1400));
  await Promise.all([goOff(X, K), goOff(X, Li), goOff(X, Pr)]);
}

// ---- Purim: the plates to the neighbours, the plates at home
// the plate leaves the hands at the waist and the bend goes down with it
async function puLower(X, a, thingEl, x, y) {
  await $(slide(X, thingEl, x - 2, y - 5, 250));
  X.C.pose(a, HF.bend, 1);
  await $(slide(X, thingEl, x, y, 300));
}
async function gifts(X, turn) {
  const { C, S, run, card, P, y } = X, small = formOf("gifts", card.width) === "small";
  const door = Math.round(small ? card.width - 52 : Math.max(116, Math.min(card.width - 88, card.width * 0.5))), dx = card.l + door;
  const who = turn % 2 ? "man" : "woman", sp = turn % 2 ? S.door2 : S.door;
  const d = setOn(run, card, "pu-door", sp.w, 78, (box, data) => (X.ctx.phase === "dusk" && data.f ? steadyGlowHtml(56, leftIn(box, door, 0), box.h - 34) : "")
    + frameHtml(sp, data.f, leftIn(box, door, sp.w), box.h - sp.h, { foot: true, attrs: `data-door="${data.f}" data-which="${turn % 2}"` }), { f: 0 });
  X.set = d;
  const open = (f) => { if (!d.dead) { d.data.f = f; DECOR.redraw(d); } };
  X.speed = Math.round(speedFor(door, 4.5, 40) * (P.hurry ? LOOKS.HURRY : 1));
  const K = person(X, "king"), Li = small ? null : person(X, "lion"), Pr = small ? null : person(X, "princess");
  const N = person(X, who, { name: "neighbour", plain: true });
  const sn = shOf(who);
  holdPlate(X, K, "king");
  // 1 the king walks up with the covered plate, the others behind
  await Promise.all([
    enter(X, K, 0, dx - 36, { carry: HF.walk, stand: HF.hold }),
    Li && enter(X, Li, (34 * 1000) / X.speed, dx - 68, P.hot ? { carry: HF.fan[0], stand: HF.fan[1] } : {}),
    Pr && enter(X, Pr, (68 * 1000) / X.speed, dx - 98),
  ]);
  await $(C.wait(300));
  // 2 the door opens; he holds the plate out
  open(1);
  await $(C.wait(300));
  open(2);
  C.place(N, dx + 2, y - 2, -1);
  await $(fade(X, N, 1, 400));
  unhold(K, "plate"); C.pose(K, HF.talk, 1); reachPlate(X, K, "king");
  for (let i = 0; i < 4; i++) { marks(X, K, "king"); await $(C.wait(550)); }
  // 3 taken into her hands, a corner lifted, a peep and a smile; she takes it in
  C.pose(N, HF.reach, -1);
  await $(C.wait(700));
  await passPlate(X, K, "king", N, who);
  await $(C.wait(400));
  C.pose(K, HF.stand, 1);
  unhold(N, "plate"); C.pose(N, HF.hold, -1); holdPlate(X, N, who);
  await $(C.wait(900));
  unhold(N, "plate"); C.pose(N, HF.peep, -1); holdPlate(X, N, who, "plateOpen");
  N.el.dataset.open = "1";
  await $(C.wait(2100));
  if (small) {
    await $(fade(X, N, 0, 400));
    open(0);
    await $(C.wait(500));
    await goOff(X, K);
    return;
  }
  // she goes in with it; the king walks past the empty doorway to its far side
  await $(fade(X, N, 0, 400));
  unhold(N, "plate");
  delete N.el.dataset.open;
  await go(X, K, dx + 62, { d: -1 });
  // 4 two sweets from her hand into the lion's cupped hands
  C.place(N, dx + 2, y - 2, -1);
  C.pose(N, HF.give, -1);
  offerSweets(X, N, who);
  await $(Promise.all([fade(X, N, 1, 400), slide(X, Li, dx - 30, y, 500)]).then((r) => r.every(Boolean)));
  C.pose(Li, HF.cup, 1);
  await $(C.wait(700));
  await giveSweets(X, N, who, Li);
  await $(C.wait(700));
  C.pose(N, HF.smile, -1);
  await $(C.wait(500));
  // she goes in for a plate of her own, and the lion joins the king
  await $(fade(X, N, 0, 400));
  C.pose(Li, HF.hold, 1); carrySweets(X, Li);
  await go(X, Li, dx + 30, { carry: HF.walk, stand: HF.hold, d: -1 });
  await $(slide(X, Pr, dx - 32, y, 500));
  // 5 the second covered plate, to the princess
  C.place(N, dx + 2, y - 2, -1);
  C.pose(N, HF.reach, -1);
  reachPlate(X, N, who);
  await $(fade(X, N, 1, 500));
  C.pose(Pr, HF.reach, 1);
  await $(C.wait(1200));
  await passPlate(X, N, who, Pr, "princess");
  await $(C.wait(600));
  C.pose(N, HF.smile, -1);
  unhold(Pr, "plate"); C.pose(Pr, HF.hold, 1); holdPlate(X, Pr, "princess");
  await $(C.wait(600));
  // 6 the door shuts and they walk on, the lion unwrapping a sweet
  await $(fade(X, N, 0, 400));
  open(0);
  C.pose(K, HF.stand, 1);
  run.later(1900, () => { if (!C.halted && !run.dead) { unhold(Li, "sweet"); hold(X, Li, "sweetOpen", CX - 1, shOf("lion") + 7, "sweet"); Li.el.dataset.unwrapped = "1"; } });
  await Promise.all([
    goOff(X, K),
    C.wait(400).then(() => goOff(X, Li, { carry: HF.walk, stand: HF.hold })),
    C.wait(1200).then(() => goOff(X, Pr, { carry: HF.walk, stand: HF.hold })),
  ]);
}
async function swapScene(X, plates) {
  const { C, S, P, y } = X;
  const mid = homeSet(X);
  X.speed = Math.round(speedFor(X.card.width, 7, 45) * (P.hurry ? LOOKS.HURRY : 1));
  const who = ["king", "princess", "lion"], M = who.map((w) => ({ w, a: person(X, w) }));
  const spots = [mid + 42, mid + 4, mid - 34], laid = [], carries = (i) => plates === 3 || i !== 1; // two plates: the king's and the lion's
  M.forEach(({ a, w }, i) => carries(i) && holdPlate(X, a, w));
  await Promise.all(M.map(async ({ a, w }, i) => {
    const full = carries(i);
    await enter(X, a, (i * 38 * 1000) / X.speed, spots[i] - 12, full ? { carry: HF.walk, stand: HF.hold } : {});
    if (!full) return;
    await $(C.wait(500));
    const h = spot(a, CX + 4, plateY(w));
    const p = thing(X, "plate", h.x, h.y);
    unhold(a, "plate");
    await puLower(X, a, p, spots[i] + 4, y + 1);
    laid[i] = p;
    await $(C.wait(400));
    C.pose(a, HF.stand, 1);
  }));
  await $(C.wait(1200));
  // the lion takes one pastry from his plate and eats it in two bites
  const Li = M[2].a, p = laid[2];
  C.pose(Li, HF.bend, 1);
  await $(C.wait(400));
  C.swap(p, S.plateOpen); await $(C.wait(250));
  await $(C.wait(500));
  const mouthY = topOf("lion") + 8;
  C.pose(Li, HF.eat, 1);
  hold(X, Li, "pastry", CX + 4, mouthY);
  Li.el.dataset.eats = "1";
  C.swap(p, S.plate); await $(C.wait(250));
  await $(C.wait(1300));
  unhold(Li, "pastry");
  hold(X, Li, "bitten", CX + 3, mouthY);
  C.pose(Li, HF.eat, 1);
  Li.el.dataset.eats = "2";
  await $(C.wait(1300));
  unhold(Li, "bitten");
  C.pose(Li, HF.smile, 1);
  await $(C.wait(1500));
  await Promise.all([...M.map((m) => m.a), ...laid.filter(Boolean)].map((a) => fade(X, a, 0, 500)));
}

// ---- the house at night and in the first light: a crown (or the folded lion suit) on the sill, and the cat
async function quiet(X) {
  const { C, S, card, run, ctx } = X, lead = ctx.part === "lead";
  const w = card.width, mid = Math.min(w / 2, 90), night = ctx.phase === "night" ? 1 : 0;
  const d = setOn(run, card, "pu-sill", S.sill.w, 64, (box) => frameHtml(S.sill, night, leftIn(box, mid, S.sill.w), box.h - S.sill.h, { foot: true, attrs: "data-sill" }));
  X.set = d;
  const cx = Math.round(card.l + mid), sill = X.y - 10;
  const on = lead ? thing(X, "suit", cx + 12, sill + SUIT_HANG * 2, { fade: 600, name: "suit" }) : thing(X, "crown", cx + 18, sill, { fade: 600 });
  await $(C.wait(1800));
  const cat = C.actor(S.cat, "cat", { speed: 22, n: 2, cycle: 500 });
  C.place(cat, cx - 24, sill, 1);
  cat.el.style.opacity = "0";
  fade(X, cat, 1, 600);
  await $(C.walk(cat, null, cx - (lead ? 24 : 8)));
  C.pose(cat, 2, 1);
  await $(C.wait(900));
  if (lead) { C.pose(cat, 4, 1); await $(slide(X, cat, cx - 15, sill, 500)); cat.el.dataset.look = "hood"; await $(C.wait(3500)); }
  else {
    C.pose(cat, 3, 1);
    await $(C.wait(800));
    const ear = spot(cat, 10, 3);
    const from = C.at(on, on.x, on.y);
    on.x = ear.x; on.y = ear.y + 4;
    await $(C.move(on.el, [{ ...from }, { transform: `${C.at(on, on.x, on.y).transform || ""}` }], 700));
    Object.assign(on.el.style, C.at(on, on.x, on.y));
    run.fx(on.el.sq, [{ transform: "rotate(0deg)" }, { transform: "rotate(28deg)" }], { duration: 300, fill: "forwards" });
    C.pose(cat, 2, 1);
    on.el.dataset.tipped = "1";
    await $(C.wait(3500));
  }
  await Promise.all([cat, on].map((a) => fade(X, a, 0, 600)));
}

const SCENES = {
  make, "dress-up": dressUp, walk: (X) => walking(X, false), "walk-home": (X) => walking(X, true), hall, quiet,
};
async function purim(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "purimDay", { n: {}, door: 0, swaps: 0 });
  const list = sceneOf(ctx), key = `${ctx.part}:${list.join()}`, n = D.n[key] || 0, scene = pick(list, n);
  D.n[key] = n + 1;
  const S = sprites(), P = planOf(ctx);
  let card = chooseCard(run, scene, D.door);
  let form = card ? formOf(scene, card.width) : "walk";
  if (form === "walk") card = scene === "quiet" ? null : chooseCard(run, "walk", 0);
  const L = card ? cardLeg(card, 1, 14) : edgeLeg(1, 30);
  const x0 = Math.min(L.x0, L.x1), x1 = Math.max(L.x0, L.x1);
  const y = card ? floorOf(card) : L.y;
  const X = { run, ctx, P, S, card, L: { ...L, x0, x1, y }, x0, x1, y, speed: 50, indoor: false };
  const turn = D.door;
  if (scene === "gifts" && form !== "walk") D.door = turn + 1;
  const plates = D.swaps ? 3 : 2;
  if (scene === "swap" && form !== "walk") D.swaps++;
  return castPass(run, { legs: card ? [X.L] : null, speed: 50, cycle: 440, stand: HF.stand }, async (C) => {
    X.C = C;
    try {
      if (form === "walk") {
        if (scene === "quiet") return await catCrosses(X);
        if (scene === "walk-home" && ctx.part === "lead") return await walking(X, true);
        return await alongBottom(X, ctx);
      }
      X.indoor = (scene === "hall" && form === "full") || scene === "make" || scene === "dress-up"; // no breath under a roof
      if (scene === "gifts") return await gifts(X, turn);
      if (scene === "swap") return await swapScene(X, plates);
      if (scene === "hall" && form === "small") return await bows(X);
      return await SCENES[scene](X);
    } finally { if (!run.dead) retireSet(run, X.set); }
  });
}

defineSeason({
  id: "purim-ro",
  name: "Purim",
  since: "0.3.7",
  cultures: ["romania"],
  region: ["București", "Transilvania"],
  date: DATE.hebrew(13, 14),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play: purim,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the king with his plate", select: '[data-sf-actor="king"]' },
  },
  internals: { ART, PU_PAL, HF, POSES, FIGS, WHO, sceneOf, pick, planOf, formOf, hallGeom, TABLE_KEYS, tableAt, figure, sprites },
});

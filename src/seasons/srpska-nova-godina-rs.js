// srpska-nova-godina-rs: 13 and 14 January (a grandfather saves up sleep for the welcome on the square and dozes standing, his granddaughter pulling his sleeve; at midnight he is wide awake and she sleeps on his shoulder and opens one eye; on the 14th the small breads, something new, a coin in a doughnut and the last of the oak)
//
// The research files a concert on a square with fireworks in Belgrade at
// midnight, the small breads called vasilica, a doughnut with a coin,
// something new bought that day and, in some regions, the last of the
// Christmas oak burned. The family, the stage and lamps, the instruments and
// the breads' look are the show's own. St Basil is named and never drawn; no
// gift-bringer, no presents, no tree; nothing flashes; nothing is written.
//
// One decoration holds the whole scene (or the bottom of the screen, where no
// card is wide enough). A scene is a pure function of its time: state() says
// who stands where and does what, layers() turns that into pictures.

// ---- art. All frames are in art px; scale 2.
const SN_PAL = {
  ...PAL, S: "#d99a74", G: "#c9ced8", h: "#9aa1ad", H: "#7a5230", j: "#5a3a20",
  C: "#8b909c", c: "#656a76", O: "#ea7a26", q: "#b85a14", P: "#7d56a8", p: "#5b3d80",
  M: "#3f6f4f", m: "#2c5138", B: "#3f6fc4", D: "#8c2f35", J: "#34374a", t: "#2b2d36",
  Y: "#f4c83a", y: "#ffd83c", A: "#d79a3f", E: "#f0c46a", F: "#f6e3b4", f: "#d9b77a",
  R: "#a8443a", T: "#7d2f29", W: "#a6713f", V: "#c99560", I: "#43474f", i: "#656b75",
  z: "#2a3150", Z: "#46507a", x: "#e5e9f2", 1: "#ffb03a", 2: "#ffe27a", 3: "#d8482a", 4: "#e98f86", 5: "#9fc4e8", 6: "#cfe0f5",
};
const CW = 36, CH = 44, CX = 18, FOOT = CH - 1; // a person's canvas: the feet on its last row
const FOLK = {
  gf: { L: 9, T: 15, W: 15, hw: 13, hh: 12, coat: "C", shade: "c", in: "M", inShade: "m", legs: "J", boot: "j", hair: "G" },
  gm: { L: 7, T: 12, W: 9, hw: 11, hh: 11, coat: "P", shade: "p", in: "D", inShade: "T", legs: "J", boot: "t", hair: "h" },
  girl: { L: 6, T: 9, W: 9, hw: 13, hh: 11, coat: "O", shade: "q", in: "B", inShade: "Z", legs: "J", boot: "j", hair: "k" },
  tall: { L: 13, T: 14, W: 9, hw: 11, hh: 11, coat: "B", shade: "Z", in: "B", inShade: "Z", legs: "B", boot: "j", hair: "a", jumper: "D" },
  short: { L: 7, T: 11, W: 13, hw: 11, hh: 11, coat: "B", shade: "Z", in: "B", inShade: "Z", legs: "B", boot: "j", hair: "a", jumper: "M" },
  acc: { L: 10, T: 12, W: 11, hw: 11, hh: 11, coat: "t", shade: "k", in: "t", inShade: "k", legs: "J", boot: "k", hair: "a" },
  gtr: { L: 10, T: 12, W: 11, hw: 11, hh: 11, coat: "H", shade: "j", in: "H", inShade: "j", legs: "J", boot: "k", hair: "k" },
};
const shoulderY = (s) => FOOT - s.L - s.T + 1;
const headY = (s) => shoulderY(s) - s.hh + 1;
// legs: "stand", "w1", "w2" (a step), "sit" (thighs forward, to the left), "step", "stamp" (one foot up on an edge to the left)
const bodyGrid = (who, outfit, legs) => {
  const s = FOLK[who], g = grid(CW, CH), [P, H] = pen(g), sy = shoulderY(s), lt = FOOT - s.L + 1;
  const inside = outfit === "in", coat = inside ? s.in : s.coat, shade = inside ? s.inShade : s.shade, half = s.W >> 1;
  const leg = (x, lift, dx) => {
    const lw = who === "girl" ? 2 : 3;
    for (let y = lt; y <= FOOT - lift; y++) H(x + dx, x + dx + lw - 1, y, y >= FOOT - lift - 1 ? s.boot : s.legs);
  };
  if (legs === "sit") {
    for (let y = lt - 1; y <= lt + 1; y++) H(CX - half - 4, CX + half - 2, y, s.legs);
    for (let y = lt; y <= FOOT; y++) { H(CX - half - 4, CX - half - 2, y, y >= FOOT - 1 ? s.boot : s.legs); H(CX - 1, CX + 1, y, y >= FOOT - 1 ? s.boot : s.legs); }
  } else if (legs === "step" || legs === "stamp") {
    leg(CX + 2, 0, 0);
  } else {
    const off = who === "girl" ? 3 : 4;
    leg(CX - off, legs === "w1" ? 2 : 0, legs === "w1" ? -1 : 0);
    leg(CX + off - (who === "girl" ? 1 : 2), legs === "w2" ? 2 : 0, legs === "w2" ? 1 : 0);
  }
  const skirt = (who === "gm" || who === "girl" || (who === "gf" && !inside)) && legs !== "sit" ? (who === "gf" ? 3 : 2) : 0;
  const end = lt - 1 + skirt;
  for (let y = sy; y <= end; y++) {
    const belly = who === "gf" && y > sy + 4 && y < end - 1 ? 1 : 0, narrow = y === sy ? 2 : y === sy + 1 ? 1 : 0, flare = y > lt - 2 ? 1 : 0;
    const a = CX - half + narrow - belly - flare, b = CX + half - narrow + belly + flare;
    H(a, b, y, coat); P(a, y, shade); P(b, y, shade);
  }
  if (outfit === "out") {
    if (who === "gf" || who === "gm") for (let y = sy + 2; y <= end; y += 3) P(CX, y, "k");
    if (who === "girl") { H(CX - half, CX + half, end - 1, shade); }
    if (who === "acc") { H(CX - 3, CX + 3, sy, "r"); H(CX - 2, CX + 2, sy + 1, "r"); for (let y = sy + 2; y < sy + 7; y++) P(CX + 2, y, "r"); }
    if (who === "gtr") for (let y = sy; y < sy + 6; y++) P(CX, y, "F");
    if (s.jumper) { // overalls: a bib and straps over the jumper
      for (let y = sy; y < lt - 4; y++) H(CX - half + 1, CX + half - 1, y, s.jumper);
      for (let y = sy; y < lt - 4; y++) { P(CX - 3, y, s.coat); P(CX + 3, y, s.coat); }
      H(CX - 3, CX + 3, lt - 6, s.coat); H(CX - 3, CX + 3, lt - 5, s.coat);
    }
  }
  if (outfit === "open") { // the coat hangs open over what is worn under it
    for (let y = sy + 1; y <= end; y++) H(CX - 2, CX + 2, y, s.in);
    for (let y = sy + 1; y <= end; y++) { P(CX - 3, y, shade); P(CX + 3, y, shade); }
  }
  if (legs === "step" || legs === "stamp") { // the left foot set up on the boards before him: its sole eight rows up
    const up = legs === "stamp" ? 3 : 0;
    // the coat's left skirt rides up over the thigh, and the leg comes out from under it
    for (let y = lt - 2; y <= FOOT; y++) for (let x = 0; x < CX - 4 + (y - lt + 2); x++) px(g, x, y, ".");
    const put = (x, y, ch) => { if (g[y][x] === ".") px(g, x, y, ch); }; // behind the coat
    const ky = FOOT - 15 - up; // the knee
    for (let i = 0; i <= 8; i++) for (let r = 0; r < 3; r++) put(CX - 2 - i, Math.round(lt - 1 + ((ky - lt + 1) * i) / 8) + r, s.legs);
    for (let y = ky; y <= FOOT - 11 - up; y++) for (let x = CX - 12; x <= CX - 10; x++) put(x, y, s.legs);
    for (let y = FOOT - 10 - up; y <= FOOT - 9 - up; y++) for (let x = CX - 14; x <= CX - 10; x++) put(x, y, s.boot);
  }
  if (inside && who === "gm") { for (let y = sy + 4; y <= end; y++) H(CX - 3, CX + 3, y, "w"); H(CX - 2, CX + 2, sy + 1, "w"); H(CX - 2, CX + 2, sy + 2, "w"); H(CX - 3, CX + 3, sy + 4, "G"); }
  if (inside && who === "gf") for (let y = sy; y <= end - 1; y += 1) { P(CX, y, "m"); if (y % 3 === 0) P(CX, y, "F"); }
  return g;
};
const body = (who, outfit, legs, wind) => {
  const g = bodyGrid(who, outfit, legs);
  if (wind) { // the hem blown to the right
    const s = FOLK[who], lt = FOOT - s.L + 1, half = s.W >> 1, c = outfit === "in" ? s.in : s.coat, [, H] = pen(g);
    for (let i = 0; i < 4; i++) H(CX + half, CX + half + 2 + i, lt - 4 + i, c);
  }
  return out(g);
};
// Faces: open, shut, wide (eyes like buttons), left, right, up, down, yawn, o (blowing), one (one eye open), talk.
const faceOn = (g, who, face, gear) => {
  const s = FOLK[who], [P, H] = pen(g), y = headY(s), x0 = CX - (s.hw >> 1), x1 = x0 + s.hw - 1;
  for (let r = 0; r < s.hh; r++) {
    const cut = r === 0 || r === s.hh - 1 ? 3 : r === 1 || r === s.hh - 2 ? 1 : 0;
    H(x0 + cut, x1 - cut, y + r, "s");
  }
  const lx = CX - 4, rx = CX + 2;
  const eye = (x, kind) => {
    if (kind === "shut") { H(x, x + 2, y + 5, "k"); return; }
    const top = kind === "wide" ? 3 : 4;
    for (let r = top; r <= 6; r++) H(x, x + 2, y + r, "n");
    const dx = kind === "left" ? -1 : kind === "right" ? 1 : 0, dy = kind === "up" ? -1 : kind === "down" ? 1 : 0;
    P(x + 1 + dx, y + 5 + dy, "k");
  };
  if (face === "yawn") { eye(lx, "shut"); eye(rx, "shut"); }
  else if (face === "one") { eye(lx, "shut"); eye(rx, "up"); }
  else if (face === "talk" || face === "o") { eye(lx, "open"); eye(rx, "open"); }
  else { eye(lx, face); eye(rx, face); }
  P(CX, y + 7, "S");
  if (who === "gf") {
    H(CX - 4, CX + 4, y + 8, "n"); H(CX - 5, CX + 5, y + 9, "n"); H(CX - 5, CX - 4, y + 10, "n"); H(CX + 4, CX + 5, y + 10, "n"); H(CX - 2, CX + 2, y + 10, "G");
    P(CX - 5, y + 7, "4"); P(CX + 5, y + 7, "4"); P(CX, y + 7, "S");
    if (face === "yawn") for (let r = 10; r <= 12; r++) H(CX - 4, CX + 4, y + r, r === 12 ? "d" : "k");
    else if (face === "o") { H(CX - 1, CX, y + 11, "k"); H(CX - 1, CX, y + 12, "k"); }
    else H(CX - 1, CX + 1, y + 11, "d");
  } else if (face === "yawn") { H(CX - 1, CX + 1, y + 8, "k"); H(CX - 1, CX + 1, y + 9, "d"); }
  else if (face === "o" || face === "talk") { H(CX - 1, CX, y + 8, "k"); H(CX - 1, CX, y + 9, "k"); }
  else H(CX - 1, CX + 1, y + 8, "d");
  if (who === "gm") { // thin glasses: a rim over and outside each eye, a bridge
    for (const [x, o] of [[lx, lx - 1], [rx, rx + 3]]) { H(x, x + 2, y + 3, "i"); for (let r = 4; r <= 6; r++) P(o, y + r, "i"); }
    H(CX - 1, CX + 1, y + 4, "i");
  }
};
// Headgear and hair. gear: "hat" (outdoors), "bare", "slid" (his hat over his eyes), "hood"; wind blows hair; snow caps it.
const gearOn = (g, who, gear, snow, wind) => {
  const s = FOLK[who], [P, H] = pen(g), y = headY(s), x0 = CX - (s.hw >> 1), x1 = x0 + s.hw - 1;
  let top = y;
  const hairCap = (c) => { H(x0 + 2, x1 - 2, y - 1, c); H(x0, x1, y, c); H(x0, x1, y + 1, c); H(x0, x0 + 2, y + 2, c); H(x1 - 2, x1, y + 2, c); };
  if (who === "girl") {
    if (gear !== "hood") { hairCap("k"); H(x0, x1, y + 2, "k"); top = y - 1; }
    for (const side of [-1, 1]) {
      const bx = side < 0 ? x0 - 2 : x1 + 1;
      for (let r = 4; r <= 12; r++) { const d = wind ? Math.max(0, (r - 5) >> 1) + (side > 0 ? 1 : 0) : (r > 9 ? side : 0); H(bx + d, bx + d + 1, y + r, r === 5 ? "r" : "k"); }
    }
  } else if (who === "gf") {
    if (gear === "bare") { H(x0 + 3, x1 - 3, y - 1, "s"); for (let r = 1; r <= 6; r++) { P(x0, y + r, "G"); P(x1, y + r, "G"); P(x0 - 1, y + r, "G"); P(x1 + 1, y + r, "G"); } top = y - 1; }
  } else if (who === "gm") {
    if (gear !== "hood") { hairCap("h"); for (let r = 2; r <= 6; r++) { H(x0 - 1, x0, y + r, "h"); H(x1, x1 + 1, y + r, "h"); } top = y - 1; }
  } else if (who === "acc") { hairCap("a"); for (let r = 2; r <= 12; r++) { H(x0 - 1, x0, y + r, "a"); H(x1, x1 + 1, y + r, "a"); } top = y - 1; }
  else if (who === "gtr") { hairCap("k"); top = y - 1; }
  else { H(x0 + 2, x1 - 2, y - 2, "y"); H(x0, x1, y - 1, "y"); H(x0, x1, y, "y"); H(x0 - 1, x1 + 3, y + 1, "Y"); if (gear === "slid") H(x0 - 1, x1 + 1, y + 2, "Y"); top = y - 2; }
  if (who === "gf" && (gear === "hat" || gear === "slid")) {
    const d = gear === "slid" ? 3 : 0;
    H(x0 + 2, x1 - 2, y - 3 + d, "H"); H(x0, x1, y - 2 + d, "H"); H(x0, x1, y - 1 + d, "H"); H(x0 - 1, x1 + 1, y + d, "H"); H(x0 - 1, x1 + 1, y + 1 + d, "j"); H(x0 - 1, x1 + 1, y + 2 + d, "H");
    for (let r = 3; r <= 7; r++) { H(x0 - 2, x0 - 1, y + r + d, r === 7 ? "j" : "H"); H(x1 + 1, x1 + 2, y + r + d, r === 7 ? "j" : "H"); }
    top = y - 3 + d;
  }
  if (gear === "hood") {
    const c = s.coat;
    H(x0 + 2, x1 - 2, y - 3, c); H(x0, x1, y - 2, c); H(x0 - 1, x1 + 1, y - 1, c); H(x0 - 1, x1 + 1, y, c); H(x0 - 1, x1 + 1, y + 1, s.shade);
    for (let r = 2; r <= s.hh - 1; r++) { H(x0 - 2, x0 - 1, y + r, c); H(x1 + 1, x1 + 2, y + r, c); }
    top = y - 3;
  }
  if (snow) { H(x0 + 2, x1 - 2, top - 1, "x"); H(x0, x1, top, "x"); P(x0, top + 1, "6"); P(x1, top + 1, "6"); }
};
const head = (who, face, gear, snow, wind) => {
  const g = grid(CW, CH);
  faceOn(g, who, face, gear);
  gearOn(g, who, gear, snow, wind);
  if (face === "back") { // turned away: only hood or hair to be seen
    const s = FOLK[who], [, H] = pen(g), y = headY(s), x0 = CX - (s.hw >> 1), x1 = x0 + s.hw - 1;
    for (let r = 1; r < s.hh; r++) { const cut = r === s.hh - 1 ? 3 : r === 1 || r === s.hh - 2 ? 1 : 0; H(x0 + cut, x1 - cut, y + r, gear === "hood" ? s.coat : s.hair); }
    if (gear === "hood") for (let r = 0; r < s.hh - 1; r++) H(CX, CX, y + r, s.shade);
  }
  return out(g);
};
// Arms: for each hand [x (from the middle), y (from the shoulders), elbow x, elbow y]; null: no arm on that side.
const eyesY = (s) => 6 - s.hh;
const POSES = {
  down: (s) => [[-(s.W >> 1) - 1, s.T - 4], [(s.W >> 1) + 1, s.T - 4]],
  belly: (s) => [[-2, s.T - 6, -(s.W >> 1) - 2, s.T - 8], [2, s.T - 6, (s.W >> 1) + 2, s.T - 8]],
  eyes: (s) => [[-7, eyesY(s), -(s.W >> 1) - 5, 1], [7, eyesY(s), (s.W >> 1) + 5, 1]],
  clapA: (s) => [[-12, 1, -10, 4], [12, 1, 10, 4]],
  clapB: (s) => [[-1, 3, -(s.W >> 1) - 3, 5], [1, 3, (s.W >> 1) + 3, 5]],
  stick: (s) => [[-2, s.T - 5, -(s.W >> 1) - 2, s.T - 8], [1, s.T - 5, (s.W >> 1) + 2, s.T - 8]],
  held: (s) => [[-(s.W >> 1) - 1, s.T - 4], [(s.W >> 1) + 4, 5, (s.W >> 1) + 2, 6]],
  lead: (s) => [[-(s.W >> 1) - 4, 6, -(s.W >> 1) - 2, 6], [(s.W >> 1) + 3, s.T - 5]],
  drawn: () => [[-10, 5, -9, 6], [13, 5, 10, 5]],
  pullBack: () => [[-5, 5], [9, 2, 7, 3]],
  sleeve: () => [[-10, -2, -8, 1], [5, 5]],
  sleeveR: () => [[-5, 5], [10, -2, 8, 1]],
  carry: (s) => [[2, 7, -(s.W >> 1) - 1, 8], [(s.W >> 1) + 2, s.T - 4]],
  hug: (s) => [[-(s.W >> 1) - 7, 1, -(s.W >> 1) - 3, 5], [(s.W >> 1) + 8, 1, (s.W >> 1) + 4, 6]],
  tray: (s) => [[-7, 7, -(s.W >> 1) - 2, 7], [7, 7, (s.W >> 1) + 2, 7]],
  front: (s) => [[-4, 4, -(s.W >> 1) - 3, 6], [4, 4, (s.W >> 1) + 3, 6]],
  rollA: (s) => [[-2, 5, -(s.W >> 1) - 3, 5], [3, 3, (s.W >> 1) + 3, 5]],
  rollB: (s) => [[-3, 3, -(s.W >> 1) - 3, 5], [2, 5, (s.W >> 1) + 3, 5]],
  point: () => [[-13, 7, -8, 5], [3, 6, 9, 5]],
  behind: (s) => [[-(s.W >> 1) - 1, s.T - 4], null],
  left: (s) => [[-(s.W >> 1) - 7, 4, -(s.W >> 1) - 3, 5], [(s.W >> 1) + 1, s.T - 4]],
  right: (s) => [[-(s.W >> 1) - 1, s.T - 4], [(s.W >> 1) + 7, 4, (s.W >> 1) + 3, 5]],
  leftLow: (s) => [[-(s.W >> 1) - 6, 9], [(s.W >> 1) + 1, s.T - 4]],
  reachL: (s) => [[-(s.W >> 1) - 9, 2, -(s.W >> 1) - 4, 4], [(s.W >> 1) + 1, s.T - 4]],
  mouth: (s) => [[-(s.W >> 1) - 1, s.T - 4], [4, -1, (s.W >> 1) + 4, 4]],
  high: (s) => [[-(s.W >> 1) - 1, s.T - 4], [(s.W >> 1) + 6, -s.hh - 2, (s.W >> 1) + 6, -2]],
  hat: (s) => [[-(s.W >> 1) - 1, s.T - 4], [8, -s.hh + 1, (s.W >> 1) + 6, -1]],
  table: (s) => [[-4, 7, -(s.W >> 1) - 1, 7], [4, 7, (s.W >> 1) + 1, 7]],
  nibble: (s) => [[-4, 7, -(s.W >> 1) - 1, 7], [2, 2, (s.W >> 1) + 3, 6]],
  pillow: () => [[-12, 8, -9, 9], [2, 8, 9, 9]],
  squeeze: () => [[-8, 3, -7, 7], [8, 5, 7, 7]],
  strum: () => [[-9, 3, -8, 7], [4, 6, 9, 6]],
  bow: () => [[-4, 6, -9, 5], [9, 8]],
  cloths: (s) => [[-(s.W >> 1) - 7, 7], [-(s.W >> 1) - 2, 9, 1, 8]],
  holdLeaf: (s) => [[-(s.W >> 1) - 1, s.T - 4], [7, 6]],
  place: (s) => [[-(s.W >> 1) - 1, s.T - 4], [23, 6, 12, 7]],
  placeG: (s) => [[-(s.W >> 1) - 1, s.T - 4], [12, 7, 9, 7]],
  offer: () => [[9, 3, 4, 7], [13, 3, 9, 7]],
  take: (s) => [[-13, 11, -11, 9], [(s.W >> 1) + 1, s.T - 4]],
  ends: (s) => [[-23, 7, -(s.W >> 1) - 7, 9], [23, 7, (s.W >> 1) + 7, 9]],
  hold1: (s) => [[-6, 1, -9, 5], [(s.W >> 1) + 1, s.T - 4]],
  hold2: (s) => [[-9, -2, -10, 3], [(s.W >> 1) + 1, s.T - 4]],
  grip: (s) => [[-12, -7, -10, 1], [(s.W >> 1) + 1, s.T - 4]],
  lift: (s) => [[-12, -9, -10, 0], [(s.W >> 1) + 1, s.T - 4]],
  aside: (s) => [null, [(s.W >> 1) + 1, s.T - 4]],
  log: () => [[-7, 12, -10, 9], [7, 12, 10, 9]],
  layLog: () => [[-12, 16, -10, 11], [-2, 17, 4, 12]],
  embrace: () => [[12, 5, 0, 2], [36, 0, 16, 3]],
  crook: (s) => [[-(s.W >> 1) - 1, s.T - 4], [(s.W >> 1) + 6, 2, (s.W >> 1) + 2, 2]],
};
// The two who carry a board: a hand so many art px above the ground, to the right or to the left.
const BOARD_AT = [7, 10, 13, 18, 23];
for (const h of BOARD_AT) {
  POSES[`boardR${h}`] = (s) => [[-(s.W >> 1) - 1, s.T - 4], [(s.W >> 1) + 5, s.L + s.T - 1 - h]];
  POSES[`boardL${h}`] = (s) => [[-(s.W >> 1) - 5, s.L + s.T - 1 - h], [(s.W >> 1) + 1, s.T - 4]];
}
const armGrid = (who, outfit, pose, bare) => {
  const s = FOLK[who], g = grid(CW, CH), [, H] = pen(g), sy = shoulderY(s), inside = outfit === "in";
  const c = inside ? (who === "gm" ? s.in : s.in) : s.coat, hand = who === "girl" && outfit === "out" ? "n" : "s";
  POSES[pose](s).forEach((a, i) => {
    if (!a) return;
    const side = i ? 1 : -1, sx = CX + side * ((s.W >> 1) - 1) - (i ? 1 : 0), y0 = sy + 1;
    const [hx, hy, ex = Math.round((hx0(a) + sx - CX) / 2) + side, ey = Math.round((a[1] + 1) / 2)] = a;
    const thick = (x0, ya, x1, yb, ch) => { line(g, x0, ya, x1, yb, ch); line(g, x0 + 1, ya, x1 + 1, yb, ch); };
    thick(sx, y0, CX + ex, sy + ey, c);
    thick(CX + ex, sy + ey, CX + hx - (i ? 1 : 0), sy + hy, bare ? "s" : c);
    H(CX + hx - 1, CX + hx, sy + hy, hand); H(CX + hx - 1, CX + hx, sy + hy + 1, hand);
  });
  return g;
};
const hx0 = (a) => a[0];
const arms = (who, outfit, pose, bare) => out(armGrid(who, outfit, pose, bare));
// Where the hands of a pose are, from the figure's middle and the ground: [[x, y], [x, y]] (null: no arm).
const handsAt = (who, pose) => {
  const s = FOLK[who];
  return POSES[pose](s).map((a) => a && [a[0], shoulderY(s) + a[1] - FOOT]);
};
// Where an elbow of a pose is, from the figure's middle and the ground (as the arms are drawn).
const elbowAt = (who, pose, i) => {
  const s = FOLK[who], a = POSES[pose](s)[i] || [0, 0], side = i ? 1 : -1, sx = CX + side * ((s.W >> 1) - 1) - (i ? 1 : 0);
  const ex = a.length > 2 ? a[2] : Math.round((a[0] + sx - CX) / 2) + side, ey = a.length > 3 ? a[3] : Math.round((a[1] + 1) / 2);
  return [ex, shoulderY(s) + ey - FOOT];
};
// The poses each figure takes.
const WEARS = {
  gf: ["down", "belly", "eyes", "clapA", "clapB", "stick", "held", "lead", "drawn", "carry", "tray", "point", "behind", "leftLow", "reachL", "left", "right", "mouth", "hat", "table", "nibble", "take", "front", "log", "layLog", "aside"],
  gm: ["down", "clapA", "clapB", "held", "hug", "tray", "rollA", "rollB", "table", "nibble", "left", "right", "leftLow", "reachL", "cloths", "mouth", "high", "front", "place", "ends", "embrace", "crook"],
  girl: ["down", "belly", "eyes", "clapA", "clapB", "pullBack", "sleeve", "sleeveR", "held", "tray", "front", "rollA", "rollB", "table", "nibble", "left", "right", "reachL", "leftLow", "mouth", "high", "holdLeaf", "placeG", "offer", "hold1", "hold2", "grip", "lift"],
  tall: ["down", "tray", "right", "left", ...BOARD_AT.map((h) => `boardR${h}`)],
  short: ["down", "tray", "right", "left", ...BOARD_AT.map((h) => `boardL${h}`)],
  acc: ["squeeze", "front", "bow"],
  gtr: ["strum", "front"],
};
const FACES = ["open", "shut", "wide", "left", "right", "up", "down", "yawn", "o", "one", "talk", "back"];
const GEARS = { gf: ["hat", "bare", "slid"], gm: ["hat", "hood", "bare"], girl: ["hat", "hood", "bare"], tall: ["hat", "slid"], short: ["hat", "slid"], acc: ["hat"], gtr: ["hat"] };
const LEGS = ["stand", "w1", "w2", "sit", "step", "stamp"];
const OUTFITS = { gf: ["out", "open", "in"], gm: ["out", "open", "in"], girl: ["out", "open", "in"], tall: ["out"], short: ["out"], acc: ["out", "open"], gtr: ["out", "open"] };
const PEOPLE_ART = {};
for (const who of Object.keys(FOLK)) {
  const bodies = [], armsets = [], heads = [];
  for (const o of OUTFITS[who]) for (const l of LEGS) for (const w of [0, 1]) bodies.push(body(who, o, l, w));
  for (const o of OUTFITS[who]) for (const p of WEARS[who]) for (const b of [0, 1]) armsets.push(arms(who, o, p, b));
  for (const g of GEARS[who]) for (const f of FACES) for (const n of [0, 1]) for (const w of [0, 1]) heads.push(head(who, f, g, n, w));
  PEOPLE_ART[`${who}Body`] = { frames: bodies, pal: SN_PAL };
  PEOPLE_ART[`${who}Arms`] = { frames: armsets, pal: SN_PAL };
  PEOPLE_ART[`${who}Head`] = { frames: heads, pal: SN_PAL };
}
const bodyF = (who, o, l, w) => (OUTFITS[who].indexOf(o) * LEGS.length + LEGS.indexOf(l)) * 2 + (w ? 1 : 0);
const armF = (who, o, p, b) => (OUTFITS[who].indexOf(o) * WEARS[who].length + WEARS[who].indexOf(p)) * 2 + (b ? 1 : 0);
const headF = (who, face, gear, n, w) => ((GEARS[who].indexOf(gear) * FACES.length + FACES.indexOf(face)) * 2 + (n ? 1 : 0)) * 2 + (w ? 1 : 0);

const rect = (g, x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };
// The girl asleep on his arm, her head on his shoulder. Drawn on the grandfather's canvas. eye: "shut" | "one";
// lift: the head raised; hood, snow; sock: one foot bare of its boot.
const heldGirl = (eye, lift, hood, snow, sock) => {
  const g = grid(CW, CH), [P, H] = pen(g), sy = shoulderY(FOLK.gf), x = CX - 18, y = sy - 9 - (lift ? 3 : 0);
  for (let r = sy; r <= sy + 8; r++) H(x + 3, x + 13, r, r > sy + 6 ? "q" : "O");
  for (let r = sy + 9; r <= sy + 13; r++) { H(x + 5, x + 7, r, r > sy + 11 ? "j" : "J"); H(x + 10, x + 12, r, r > sy + 11 ? "j" : "J"); }
  if (sock) { rect(g, x + 10, sy + 11, x + 12, sy + 13, "n"); H(x + 13, x + 14, sy + 13, "n"); }
  if (!lift) H(x + 9, x + 14, sy - 1, "O");
  for (let r = 0; r < 10; r++) { const cut = r === 0 || r === 9 ? 3 : r === 1 || r === 8 ? 1 : 0; H(x + 2 + cut, x + 12 - cut, y + r, "s"); }
  if (hood) { H(x + 3, x + 11, y - 2, "O"); H(x + 1, x + 13, y - 1, "O"); H(x + 1, x + 13, y, "O"); for (let r = 1; r <= 8; r++) { H(x + 1, x + 2, y + r, "O"); H(x + 13, x + 14, y + r, "O"); } }
  else {
    H(x + 3, x + 11, y - 1, "k"); H(x + 2, x + 12, y, "k"); H(x + 2, x + 12, y + 1, "k");
    for (let r = 3; r <= 11; r++) H(x, x + 1, y + r, r === 4 ? "r" : "k");
  }
  if (snow) { H(x + 4, x + 10, y - 3 + (hood ? 0 : 1), "x"); H(x + 3, x + 11, y - 2 + (hood ? 0 : 1), "x"); }
  H(x + 3, x + 5, y + 5, "k");
  if (eye !== "shut") { for (let r = 3; r <= 5; r++) H(x + 8, x + 10, y + r, "n"); P(x + (eye === "one" ? 8 : 10), y + 4, "k"); }
  else H(x + 8, x + 10, y + 5, "k");
  H(x + 6, x + 7, y + 7, "d");
  // her mitten on his coat
  H(x + 11, x + 12, sy + 3, hood ? "n" : "s"); H(x + 11, x + 12, sy + 4, hood ? "n" : "s");
  return out(g);
};
const HELD_F = (eye, lift, hood, snow, sock) => (((((["shut", "one", "oneR"].indexOf(eye)) * 2 + (lift ? 1 : 0)) * 2 + (hood ? 1 : 0)) * 2 + (snow ? 1 : 0)) * 2 + (sock ? 1 : 0));
const HELD = [];
for (const e of ["shut", "one", "oneR"]) for (const l of [0, 1]) for (const h of [0, 1]) for (const n of [0, 1]) for (const k of [0, 1]) HELD.push(heldGirl(e, l, h, n, k));
// The girl on her back on the rug, hands folded on her belly, eyes wide open; f: her foot.
const lying = (f, hot) => {
  const g = grid(34, 18), [P, H] = pen(g);
  for (let y = 9; y <= 16; y++) H(12, 24, y, y > 14 ? "Z" : "B");
  H(24, 30, 13, "J"); H(24, 30, 14, "J"); H(31, 32, 12, "j"); H(31, 32, 13, "j"); H(31, 32, 14, "j");
  const up = f ? 4 : 0;
  line(g, 24, 16, 29, 16 - up, "J"); line(g, 24, 15, 29, 15 - up, "J"); H(30, 31, 14 - up, "j"); H(30, 31, 15 - up, "j"); H(30, 31, 16 - up, "j");
  // her face, turned up to the ceiling and to us
  for (let r = 0; r < 11; r++) { const cut = r === 0 || r === 10 ? 3 : r === 1 || r === 9 ? 1 : 0; H(1 + cut, 12 - cut, 5 + r, "s"); }
  H(1, 9, 4, "k"); H(0, 2, 5, "k"); H(0, 1, 6, "k"); H(0, 1, 7, "k"); H(0, 1, 8, "k"); H(0, 1, 9, "k"); H(3, 11, 5, "k");
  H(1, 3, 16, "k"); H(0, 2, 17, "k"); P(1, 15, "r");
  for (const x of [3, 8]) { for (let r = 7; r <= 9; r++) H(x, x + 2, r, "n"); P(x + 1, 8, "k"); }
  H(6, 8, 12, "d");
  line(g, 13, 11, 15, 9, "B"); line(g, 22, 11, 20, 9, "B"); for (let r = 7; r <= 9; r++) { H(14, 16, r, "s"); H(19, 21, r, "s"); } H(17, 18, 8, "n"); H(17, 18, 9, "n");
  return out(g);
};
// ---- things
const art = (w, h, draw) => { const g = grid(w, h); draw(g, ...pen(g)); return out(g); };
const disc = (g, cx, cy, r, ch) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6) px(g, cx + x, cy + y, ch); };
const stick = art(5, 18, (g, P, H, V) => { H(1, 3, 0, "H"); P(4, 1, "H"); P(4, 2, "H"); V(1, 1, 17, "H"); V(2, 1, 17, "j"); });
const stickPoint = art(15, 10, (g) => { line(g, 14, 0, 0, 9, "H"); line(g, 13, 0, 0, 8, "j"); });
const plank = (w) => art(w, 4, (g, P, H) => { H(0, w - 1, 0, "F"); H(0, w - 1, 1, "f"); H(0, w - 1, 2, "f"); H(0, w - 1, 3, "W"); });
const platform = (w, shine, snow) => art(w, 9, (g, P, H, V) => {
  H(0, w - 1, 0, snow ? "x" : "V"); H(0, w - 1, 1, snow ? "6" : "W"); H(0, w - 1, 2, "H");
  for (let x = 1; x < w - 2; x += Math.max(8, (w - 4) >> 1)) rect(g, x, 3, x + 2, 8, "H");
  rect(g, w - 4, 3, w - 2, 8, "H");
  if (shine) for (let x = 3; x < w - 4; x += 7) { H(x, x + 2, 0, "n"); P(x, 1, "v"); }
});
const pole = art(3, 54, (g, P, H, V) => { V(0, 0, 53, "H"); V(1, 0, 53, "j"); V(2, 0, 53, "j"); });
// The cord of lamps between the poles: n lamps on a sag; every lamp alike and steady.
const lampString = (w, sag, fog, top = sag) => art(w, top + 9, (g, P, H) => {
  const at = (x) => Math.round(4 * sag * (x / (w - 1)) * (1 - x / (w - 1)));
  for (let x = 0; x < w; x++) P(x, at(x) + 1, "I");
  for (let x = 5; x < w - 3; x += 10) {
    const y = at(x) + 2;
    if (fog) for (const [dx, dy] of [[-4, 2], [4, 2], [-3, 0], [3, 0], [-3, 5], [3, 5], [0, 7], [-1, 6], [1, 6]]) P(x + dx, y + dy, "2");
    H(x - 1, x + 1, y + 1, "2"); H(x - 2, x + 2, y + 2, "y"); H(x - 2, x + 2, y + 3, "y"); H(x - 1, x + 1, y + 4, "1");
  }
});
const cloth = (w) => art(w, 7, (g, P, H) => { H(1, w - 2, 0, "Z"); H(0, w - 1, 1, "Z"); H(0, w - 1, 2, "Z"); H(0, w - 1, 3, "z"); for (let x = 1; x < w - 2; x += 6) H(x, x + 2, 4, "z"); });
const lampPost = (fog) => art(13, 50, (g, P, H, V) => {
  V(6, 9, 49, "I"); V(7, 9, 49, "i"); H(4, 9, 48, "I"); H(3, 10, 49, "I");
  H(4, 9, 1, "I"); H(3, 10, 2, "I"); for (let y = 3; y <= 8; y++) { H(4, 9, y, "2"); P(3, y, "I"); P(10, y, "I"); } H(5, 8, 5, "y"); H(4, 9, 9, "I"); H(6, 7, 0, "I");
  if (fog) for (const [x, y] of [[0, 3], [0, 6], [12, 3], [12, 6], [1, 1], [11, 1], [1, 9], [11, 9], [2, 11], [10, 11]]) P(x, y, "2");
});
const roofs = (w, snow) => art(w, 30, (g, P, H, V) => {
  for (let x = 0, i = 0; x < w; i++) {
    const bw = 18 + (i * 7) % 13, top = 8 + (i * 5) % 9, mid = x + (bw >> 1);
    for (let r = 0; r < 8; r++) H(mid - 2 - r * ((bw >> 1) - 1) / 7 | 0, mid + 1 + r * ((bw >> 1) - 1) / 7 | 0, top + r, snow && r < 3 ? "x" : "z");
    rect(g, x + 1, top + 8, x + bw - 2, 29, "Z");
    if (i % 2) { rect(g, x + 3, top + 1, x + 4, top + 6, "z"); if (snow) H(x + 3, x + 4, top, "x"); }
    rect(g, mid - 1, top + 12, mid + 1, top + 14, "2");
    x += bw;
  }
});
const crowd = (w, f, snow) => art(w, 12, (g, P, H) => {
  const hats = ["D", "M", "J", "H", "P", "I"], coats = ["Z", "c", "j", "m", "z", "T"];
  for (let x = 1, i = 0; x + 8 < w; x += 9, i++) {
    const dy = ((i + f) % 2), c = hats[i % hats.length];
    H(x + 2, x + 5, dy, snow ? "x" : c); H(x + 1, x + 6, 1 + dy, c); H(x + 1, x + 6, 2 + dy, c); H(x, x + 7, 3 + dy, c);
    rect(g, x + 1, 4 + dy, x + 6, 5 + dy, i % 2 ? "a" : "b");
    H(x, x + 7, 6 + dy, coats[i % coats.length]); rect(g, x - 1, 7 + dy, x + 8, 11, coats[i % coats.length]);
  }
});
const accordion = (f) => art(17, 11, (g, P, H, V) => {
  const a = f ? 1 : 3;
  rect(g, a, 1, a + 2, 9, "r"); rect(g, 14 - a, 1, 16 - a, 9, "r");
  for (let x = a + 3; x <= 13 - a; x++) V(x, 2, 8, (x % 2) ? "k" : "G");
  for (let y = 2; y <= 8; y += 2) P(a + 1, y, "n");
});
const guitar = art(20, 12, (g, P, H) => { disc(g, 5, 6, 5, "A"); disc(g, 10, 6, 3, "A"); disc(g, 7, 6, 1, "j"); H(10, 18, 5, "H"); H(10, 18, 6, "H"); rect(g, 17, 3, 19, 8, "j"); });
const mirrored = (rows) => rows.map((r) => (typeof r === "string" ? [...r].reverse().join("") : [...r].reverse()));
const catArt = (kind, f) => art(17, 13, (g, P, H, V) => {
  if (kind === "back") { // standing, the head turned back over its shoulder
    rect(g, 4, 6, 12, 9, "k"); rect(g, 7, 1, 12, 6, "k"); P(7, 0, "k"); P(12, 0, "k"); P(9, 2, "y"); P(11, 2, "y"); P(10, 4, "4");
    V(3, 2, 6, "k"); P(2, 2, "k"); for (const x of [4, 7, 9, 12]) { V(x, 10, 12, "k"); P(x, 12, "n"); }
    return;
  }
  if (kind === "curl") { disc(g, 8, 9, 3, "k"); H(4, 12, 11, "k"); H(3, 13, 10, "k"); H(3, 13, 9 - f, "k"); P(3, 6, "k"); P(6, 6, "k"); H(3, 6, 7, "k"); H(3, 6, 8, "k"); H(4, 5, 9, "k"); H(10, 13, 12, "n"); return; }
  if (kind === "walk") {
    rect(g, 4, 6, 12, 9, "k"); rect(g, 11, 2, 15, 6, "k"); P(11, 1, "k"); P(15, 1, "k"); P(12, 3, "y"); P(14, 3, "y"); P(13, 5, "4");
    V(4, 1, 6, "k"); P(3, 1, "k");
    const d = f ? 1 : 0;
    V(4 + d, 10, 12, "k"); V(7 - d, 10, 12, "k"); V(9 + d, 10, 12, "k"); V(12 - d, 10, 12, "k"); for (const x of [4 + d, 7 - d, 9 + d, 12 - d]) P(x, 12, "n");
    return;
  }
  rect(g, 5, 7, 11, 11, "k"); rect(g, 6, 5, 10, 7, "k"); rect(g, 5 + f, 1, 10 + f, 5, "k"); P(5 + f, 0, "k"); P(10 + f, 0, "k"); P(6 + f, 2, "y"); P(9 + f, 2, "y"); H(7 + f, 8 + f, 4, "4");
  H(6, 7, 12, "n"); H(9, 10, 12, "n"); V(12, 8, 11, "k"); P(13, 8, "k");
});
// the small breads: plain, round, golden (or pale dough); the seventh smaller and sunk on one side
const loaf = (g, x, y, lop, baked) => {
  const c = baked ? "A" : "F", l = baked ? "E" : "n", d = baked ? "H" : "f";
  if (lop) { hl(g, x, x + 1, y + 2, c); px(g, x, y + 2, l); rect(g, x, y + 3, x + 3, y + 4, c); hl(g, x, x + 3, y + 5, d); return; }
  hl(g, x + 1, x + 4, y, c); rect(g, x, y + 1, x + 5, y + 4, c); hl(g, x + 1, x + 4, y + 5, d); hl(g, x + 1, x + 2, y + 1, l);
};
const oneLoaf = (lop, baked) => art(6, 6, (g) => loaf(g, 0, 0, lop, baked));
// The tray: n breads in one row, each apart from the next, the seventh the lopsided one; gone: those taken from it (bits).
const tray = (n, baked, gone) => art(49, 9, (g, P, H) => {
  H(0, 48, 6, baked ? "t" : "h"); H(0, 48, 7, baked ? "k" : "I"); H(1, 47, 8, "I");
  for (let i = 0; i < n; i++) if (!(gone & (1 << i))) loaf(g, 1 + i * 7, 0, i === 6, baked);
});
// the baked tray as far as it is out of the oven: the first n breads
const partTray = (n) => art(49, 9, (g, P, H) => {
  H(0, n * 7 - 1, 6, "t"); H(0, n * 7 - 1, 7, "k"); H(0, n * 7 - 1, 8, "I");
  for (let i = 0; i < n; i++) loaf(g, 1 + i * 7 - (i === 6 ? 1 : 0), 0, i === 6, true);
});
const doughnut = (bite) => art(8, 7, (g, P, H) => { H(2, 5, 0, "A"); H(1, 6, 1, "A"); rect(g, 0, 2, 7, 4, "A"); H(1, 6, 5, "H"); H(2, 5, 6, "H"); H(2, 4, 1, "E"); if (bite) { rect(g, 5, 0, 7, 2, "."); P(4, 1, "F"); P(5, 3, "F"); P(6, 3, "F"); } });
const plate = (n) => art(30, 11, (g, P, H) => {
  H(1, 28, 8, "n"); H(0, 29, 9, "n"); H(3, 26, 10, "G");
  [[1, 3], [8, 3], [15, 3], [22, 3], [4, 0], [12, 0], [19, 0], [26, 3]].slice(0, n).forEach(([x, y]) => { const w = x > 24 ? 3 : 6; H(x + 1, x + w - 2, y, "A"); rect(g, x, y + 1, x + w - 1, y + 3, "A"); H(x + 1, x + w - 2, y + 4, "H"); H(x + 1, x + 2, y + 1, "E"); });
});
const coin = art(5, 5, (g, P, H) => { H(1, 3, 0, "y"); rect(g, 0, 1, 4, 3, "y"); H(1, 3, 4, "Y"); P(1, 1, "n"); });
const can = (pour) => art(19, 13, (g, P, H, V) => {
  if (pour) { rect(g, 6, 4, 13, 10, "y"); line(g, 6, 4, 1, 9, "y"); line(g, 6, 5, 1, 10, "y"); rect(g, 0, 10, 2, 12, "Y"); line(g, 8, 3, 14, 3, "Y"); line(g, 14, 3, 17, 8, "Y"); line(g, 13, 10, 17, 8, "Y"); return; }
  rect(g, 6, 4, 13, 12, "y"); V(13, 4, 12, "Y"); H(6, 13, 12, "Y"); line(g, 6, 9, 1, 3, "y"); line(g, 6, 10, 1, 4, "y"); rect(g, 0, 1, 2, 3, "Y");
  H(7, 12, 0, "Y"); P(6, 1, "Y"); P(13, 1, "Y"); V(6, 2, 3, "Y"); line(g, 13, 2, 17, 5, "Y"); V(17, 6, 9, "Y"); line(g, 13, 11, 17, 9, "Y"); H(8, 11, 6, "n");
});
// A short oak log with its sawn end, and dry leaves on a twig above it.
const oak = (n) => art(19, 14, (g, P, H) => {
  H(1, 14, 7, "H"); H(0, 14, 8, "W"); for (let y = 9; y < 13; y++) H(0, 14, y, "H"); H(1, 14, 13, "j");
  H(2, 6, 10, "j"); H(8, 12, 11, "j");
  H(15, 17, 7, "V"); for (let y = 8; y < 13; y++) H(14, 18, y, "V"); H(15, 17, 13, "V"); H(15, 17, 9, "H"); P(15, 10, "H"); P(17, 10, "H"); H(15, 17, 11, "H");
  for (const [x, c] of [[0, "A"], [6, "H"], [12, "A"]].slice(0, n)) { P(x + 2, 0, c); H(x + 1, x + 3, 1, c); H(x, x + 4, 2, c); H(x + 1, x + 3, 3, c); H(x, x + 4, 4, c); P(x + 2, 5, c); P(x + 2, 6, "j"); }
});
const leaf = art(5, 7, (g, P, H) => { P(2, 0, "A"); H(1, 3, 1, "A"); H(0, 4, 2, "A"); H(1, 3, 3, "A"); H(0, 4, 4, "A"); P(2, 5, "A"); P(2, 6, "j"); });
const fire = (f, big) => art(18, 20, (g, P, H) => {
  H(3, 14, 18, "j"); H(2, 15, 19, "H");
  const h = (big ? 15 : 10) + (f === 1 ? 1 : 0);
  for (let i = 0; i < h; i++) {
    const half = Math.max(0, Math.round((big ? 6 : 4) * (1 - i / h))), mid = 8 + (i > h / 2 ? (f === 2 ? 1 : -(f === 1)) : 0);
    H(mid - half, mid + half + 1, 17 - i, "3"); if (half > 1) H(mid - half + 1, mid + half, 17 - i, "1"); if (half > 2 && i < h / 2) H(mid - half + 3, mid + half - 2, 17 - i, "2");
  }
});
const leanTo = art(40, 44, (g, P, H, V) => { H(2, 37, 0, "z"); H(0, 39, 1, "H"); H(0, 39, 2, "j"); H(0, 39, 3, "H"); rect(g, 2, 4, 4, 43, "H"); rect(g, 35, 4, 37, 43, "H"); V(4, 4, 43, "j"); V(37, 4, 43, "j"); line(g, 5, 10, 10, 4, "j"); line(g, 34, 10, 29, 4, "j"); });
const puffArt = (big) => art(big ? 9 : 6, big ? 7 : 5, (g, P, H) => { const w = g[0].length, h = g.length; H(2, w - 3, 0, "5"); H(2, w - 3, h - 1, "5"); for (let y = 1; y < h - 1; y++) { H(1, w - 2, y, "n"); P(0, y, "5"); P(w - 1, y, "5"); } });
const burst = (f, soft, wet) => art(15, 15, (g, P) => {
  if (soft) { for (let y = 0; y < 15; y++) for (let x = 0; x < 15; x++) if ((x - 7) ** 2 + (y - 7) ** 2 <= 42) P(x, y, wet ? "5" : "4"); return; }
  const r = 3 + f * 2, c = ["2", "1", "3"];
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4;
    for (const q of [r, r - 1, ...(f ? [r - 3] : [])]) if (!wet || (k + q) % 2) {
      const x = 7 + Math.round(q * Math.cos(a)), y = 7 + Math.round(q * Math.sin(a)), ch = c[(f + (q < r ? 1 : 0)) % 3];
      P(x, y, ch); if (q === r && !wet) P(x + 1, y, ch);
    }
  }
});
const note = art(5, 7, (g, P, H, V) => { V(3, 0, 5, "y"); P(4, 1, "y"); H(1, 3, 5, "y"); H(1, 2, 6, "y"); });
// room
const stove = (open) => art(18, 34, (g, P, H, V) => {
  rect(g, 6, 0, 9, 9, "I"); V(9, 0, 9, "i"); H(0, 17, 10, "i"); H(0, 17, 11, "I"); rect(g, 1, 12, 16, 30, "I"); V(16, 12, 30, "i"); rect(g, 2, 31, 4, 33, "I"); rect(g, 13, 31, 15, 33, "I");
  if (open) { rect(g, 3, 17, 14, 25, "k"); rect(g, 0, 26, 17, 27, "i"); } else { rect(g, 3, 17, 14, 25, "i"); rect(g, 4, 18, 13, 24, "I"); H(10, 12, 20, "G"); }
});
const table = (w) => art(w, 15, (g, P, H) => { H(0, w - 1, 0, "V"); H(0, w - 1, 1, "W"); H(0, w - 1, 2, "H"); rect(g, 6, 3, w - 7, 10, "W"); H(6, w - 7, 10, "H"); rect(g, 3, 3, 5, 14, "H"); rect(g, w - 6, 3, w - 4, 14, "H"); H(6, w - 7, 4, "j"); });
const chair = art(13, 30, (g, P, H, V) => { rect(g, 1, 0, 2, 29, "H"); rect(g, 10, 0, 11, 29, "H"); H(1, 11, 2, "W"); H(1, 11, 3, "W"); H(1, 11, 8, "H"); rect(g, 0, 19, 12, 21, "W"); });
const chairBack = art(28, 34, (g) => { rect(g, 3, 2, 24, 30, "R"); rect(g, 5, 0, 22, 2, "R"); rect(g, 5, 4, 7, 28, "T"); });
const chairFront = (bl) => art(30, 17, (g, P, H) => {
  rect(g, 0, 0, 5, 12, "R"); rect(g, 24, 0, 29, 12, "R"); H(0, 5, 0, "4"); H(24, 29, 0, "4"); rect(g, 0, 11, 29, 14, "T"); rect(g, 2, 15, 4, 16, "j"); rect(g, 25, 15, 27, 16, "j");
  if (bl) { rect(g, 0, 0, 7, 8, "h"); H(0, 7, 2, "G"); H(0, 7, 5, "G"); }
});
// the blanket drawn over him: h art px up from its foot
const blanket = (h) => art(25, 25, (g, P, H) => { const t = 25 - h; rect(g, 1, t, 23, 24, "h"); H(0, 24, 24, "h"); H(1, 23, t, "x"); for (let y = 3; y < h; y += 4) H(1, 23, t + y, "G"); });
const rug = art(40, 4, (g, P, H) => { H(1, 38, 0, "D"); H(0, 39, 1, "R"); H(0, 39, 2, "R"); H(1, 38, 3, "D"); for (let x = 4; x < 37; x += 5) H(x, x + 1, 1, "E"); });
// the sky outside: 0 night, 1 day, 2 dusk, 3 a grey day
const SKY = ["z", "5", "4", "G"], SKY_OPEN = ["Z", "6", "1", "x"];
const windowArt = (open, drops, frost, snow, branch, sky) => art(26, 26, (g, P, H, V) => {
  rect(g, 1, 0, 24, 21, "W"); rect(g, 3, 2, 22, 19, SKY[sky]);
  if (branch) { line(g, 3, 12 - branch, 14, 7 + branch, "j"); line(g, 9, 9, 13, 14 - branch, "j"); line(g, 6, 11 - branch, 8, 5 + branch, "j"); }
  V(12, 2, 19, "W"); V(13, 2, 19, "W");
  if (open) { rect(g, 14, 2, 22, 19, SKY_OPEN[sky]); V(18, 0, 21, "V"); V(19, 0, 21, "W"); }
  if (drops) for (const [x, y] of [[5, 4], [9, 9], [6, 15], [17, 6], [20, 12], [16, 16], [10, 17], [19, 3]]) { P(x, y, "v"); P(x, y + 1, "u"); }
  if (frost) for (const [x, y, sx, sy] of [[3, 2, 1, 1], [22, 2, -1, 1], [3, 19, 1, -1], [22, 19, -1, -1]]) for (let i = 0; i < 6; i++) for (let j = 0; j < 6 - i; j++) if ((i + j) % 2 === 0) P(x + sx * i, y + sy * j, "x");
  H(0, 25, 22, "V"); H(0, 25, 23, "V"); H(0, 25, 24, "H"); H(1, 24, 25, "j");
  if (snow) { H(2, 23, 18, "x"); H(3, 22, 19, "x"); }
});
const doorArt = (open, sky = 0) => art(24, 46, (g, P, H, V) => {
  rect(g, 0, 0, 23, 45, "H"); rect(g, 2, 2, 21, 45, open ? SKY[sky] : "W");
  if (open) { rect(g, 18, 2, 23, 45, "W"); V(18, 2, 45, "j"); } else { rect(g, 5, 6, 18, 20, "V"); rect(g, 5, 25, 18, 40, "V"); P(18, 23, "y"); }
});
const lamp = (lit) => art(15, 12, (g, P, H, V) => { V(7, 0, 4, "I"); H(5, 9, 5, "M"); H(3, 11, 6, "M"); H(1, 13, 7, "M"); H(0, 14, 8, "m"); H(5, 9, 9, lit ? "2" : "h"); H(6, 8, 10, lit ? "y" : "h"); });
const wall = (w) => art(w, 50, (g) => rect(g, 0, 0, w - 1, 49, "f"));
const smoke = art(6, 5, (g, P, H) => { H(1, 4, 0, "G"); H(0, 5, 1, "G"); H(0, 5, 2, "h"); H(0, 5, 3, "G"); H(1, 4, 4, "h"); });
const snowHeap = art(9, 4, (g, P, H) => { H(3, 5, 0, "x"); H(1, 7, 1, "x"); H(0, 8, 2, "x"); H(1, 7, 3, "6"); });
const snowLine = (w) => art(w, 2, (g, P, H) => { H(0, w - 1, 0, "x"); for (let x = 1; x < w; x += 3) P(x, 1, "6"); });
const pocketHat = art(8, 8, (g, P, H) => { H(2, 5, 0, "H"); H(1, 6, 1, "H"); H(0, 7, 2, "H"); H(0, 7, 3, "j"); H(0, 1, 4, "H"); H(1, 6, 4, "H"); H(0, 1, 5, "H"); H(0, 1, 6, "j"); });
// a hand (skin or white mitten) laid over what it holds, an oven cloth, snow on a shoulder
const hand = (c) => art(2, 2, (g, P, H) => { H(0, 1, 0, c); H(0, 1, 1, c); });
const ovenCloth = art(4, 5, (g, P, H) => { H(0, 3, 0, "r"); H(0, 3, 1, "n"); H(0, 3, 2, "r"); H(0, 3, 3, "n"); H(1, 2, 4, "r"); });
const shoulderSnow = art(3, 2, (g, P, H) => { H(0, 2, 0, "x"); H(0, 2, 1, "6"); });
// the grandfather asleep at the table: his head tipped over, and the arm it lies on
const tipped = (rows) => rows.map((r, y) => { const d = Math.max(0, Math.min(5, (headY(FOLK.gf) + FOLK.gf.hh - y) >> 2)), e = typeof r === "string" ? "." : r[0] && "."; const a = [...r]; const b = a.slice(d).concat(Array(d).fill(e)); return typeof r === "string" ? b.join("") : b; });
const armRest = art(23, 6, (g, P, H) => { H(4, 21, 0, "M"); H(3, 22, 1, "M"); H(3, 22, 2, "M"); H(3, 22, 3, "M"); H(4, 21, 4, "m"); H(0, 3, 2, "s"); H(0, 3, 3, "s"); H(1, 2, 4, "s"); H(4, 4, 1, "F"); H(4, 4, 2, "F"); H(4, 4, 3, "F"); });
const chairLow = art(13, 22, (g, P, H) => { rect(g, 1, 0, 2, 21, "H"); rect(g, 10, 0, 11, 21, "H"); H(1, 11, 1, "W"); H(1, 11, 2, "W"); rect(g, 0, 11, 12, 13, "W"); });
const boot = art(5, 5, (g, P, H) => { rect(g, 1, 0, 3, 4, "j"); H(3, 4, 3, "j"); H(3, 4, 4, "j"); H(1, 3, 0, "H"); });
const dough = art(7, 6, (g) => { disc(g, 3, 3, 2, "F"); px(g, 2, 2, "n"); });

// widths of the things that are made to the scene's size
const TILE = 120, STAGE_FULL = 56, STAGE_SMALL = 30, FULL_MIN = 146, W_MAX = 250, W_MIN = 88;
const ONE = (rows) => ({ frames: [rows], pal: SN_PAL });
const BARE = (frames) => ({ frames, pal: SN_PAL, ring: false });
const THINGS = {
  stick: ONE(stick), stickPoint: ONE(stickPoint), pole: ONE(pole), leaf: ONE(leaf), coin: ONE(coin), note: ONE(note), leanTo: ONE(leanTo), rug: ONE(rug), chairBack: ONE(chairBack), snowHeap: ONE(snowHeap), pocketHat: ONE(pocketHat), boot: ONE(boot), dough: ONE(dough), guitar: ONE(guitar), chair: ONE(chair), smoke: ONE(smoke),
  plank: { frames: [plank(STAGE_FULL >> 1)], pal: SN_PAL }, plankSmall: { frames: [plank(16)], pal: SN_PAL },
  platform: { frames: [platform(STAGE_FULL, 0, 0), platform(STAGE_FULL, 1, 0), platform(STAGE_FULL, 0, 1)], pal: SN_PAL },
  platformSmall: { frames: [platform(STAGE_SMALL, 0, 0), platform(STAGE_SMALL, 1, 0), platform(STAGE_SMALL, 0, 1)], pal: SN_PAL },
  halfStage: { frames: [platform(STAGE_FULL >> 1, 0, 0), platform(STAGE_FULL >> 1, 1, 0), platform(STAGE_FULL >> 1, 0, 1)], pal: SN_PAL },
  halfSmall: { frames: [platform(STAGE_SMALL >> 1, 0, 0), platform(STAGE_SMALL >> 1, 1, 0), platform(STAGE_SMALL >> 1, 0, 1)], pal: SN_PAL },
  lamps: { frames: [lampString(STAGE_FULL, 5, 0), lampString(STAGE_FULL, 5, 1), lampString(STAGE_FULL, 0, 0, 5), lampString(STAGE_FULL, 0, 1, 5)], pal: SN_PAL },
  lampsSmall: { frames: [lampString(STAGE_SMALL, 4, 0), lampString(STAGE_SMALL, 4, 1), lampString(STAGE_SMALL, 0, 0, 4), lampString(STAGE_SMALL, 0, 1, 4)], pal: SN_PAL },
  cloth: ONE(cloth(STAGE_FULL + 4)), clothSmall: ONE(cloth(STAGE_SMALL + 4)),
  post: { frames: [lampPost(0), lampPost(1)], pal: SN_PAL },
  roofs: BARE([roofs(TILE, 0), roofs(TILE, 1)]),
  crowdL: { frames: [crowd(64, 0, 0), crowd(64, 1, 0), crowd(64, 0, 1), crowd(64, 1, 1)], pal: SN_PAL },
  crowdR: { frames: [crowd(20, 0, 0), crowd(20, 1, 0), crowd(20, 0, 1), crowd(20, 1, 1)], pal: SN_PAL },
  accordion: { frames: [accordion(0), accordion(1)], pal: SN_PAL },
  cat: { frames: [catArt("walk", 0), catArt("walk", 1), catArt("sit", 0), catArt("sit", 1), catArt("curl", 0), catArt("curl", 1), mirrored(catArt("walk", 0)), mirrored(catArt("walk", 1)), mirrored(catArt("back", 0))], pal: SN_PAL },
  lying: { frames: [lying(0), lying(1)], pal: SN_PAL, ring: false },
  held: { frames: HELD, pal: SN_PAL },
  loaf: { frames: [oneLoaf(false, true), oneLoaf(true, true), oneLoaf(true, false), oneLoaf(false, false)], pal: SN_PAL },
  doughTray: { frames: [5, 6, 7].map((n) => tray(n, false, 0)), pal: SN_PAL },
  bakedTray: { frames: [tray(7, true, 0), tray(7, true, 64), tray(7, true, 72)], pal: SN_PAL },
  doughnut: { frames: [doughnut(false), doughnut(true)], pal: SN_PAL },
  plate: { frames: [plate(8), plate(5), plate(3)], pal: SN_PAL },
  can: { frames: [can(false), can(true)], pal: SN_PAL },
  oak: { frames: [oak(3), oak(2)], pal: SN_PAL },
  fire: { frames: [fire(0), fire(1), fire(2), fire(0, true), fire(1, true), fire(2, true)], pal: SN_PAL },
  puff: { frames: [puffArt(false)], pal: SN_PAL, ring: false }, steam: { frames: [puffArt(true)], pal: SN_PAL, ring: false },
  burst: { frames: [burst(0), burst(1), burst(2), burst(0, false, true), burst(1, false, true), burst(2, false, true), burst(0, true), burst(0, true, true)], pal: SN_PAL },
  stove: { frames: [stove(false), stove(true)], pal: SN_PAL },
  table: { frames: [table(66)], pal: SN_PAL }, tableSmall: { frames: [table(50)], pal: SN_PAL },
  chairFront: { frames: [chairFront(true), chairFront(false)], pal: SN_PAL },
  blanket: { frames: [blanket(6), blanket(12), blanket(19), blanket(25)], pal: SN_PAL },
  hands: { frames: [hand("s"), hand("n")], pal: SN_PAL }, ovenCloth: ONE(ovenCloth), shoulderSnow: BARE([shoulderSnow]), armRest: ONE(armRest), chairLow: ONE(chairLow),
  sleeper: ONE(tipped(head("gf", "shut", "bare", 0, 0))),
  glow: BARE([burst(0, true), burst(0, true, true)]),
  partTray: { frames: [1, 2, 3, 4, 5, 6, 7].map((n) => partTray(n)), pal: SN_PAL },
  window: { frames: (() => { const a = []; for (const o of [0, 1]) for (const d of [0, 1]) for (const f of [0, 1]) for (const n of [0, 1]) for (const b of [0, 1, 2]) for (const k of [0, 1, 2, 3]) a.push(windowArt(o, d, f, n, b, k)); return a; })(), pal: SN_PAL },
  door: { frames: [doorArt(false), doorArt(true, 0), doorArt(true, 1), doorArt(true, 2), doorArt(true, 3)], pal: SN_PAL },
  lamp: { frames: [lamp(false), lamp(true)], pal: SN_PAL },
  wall: BARE([wall(TILE)]),
};
const winF = (o, d, f, n, b, sky) => ((((o * 2 + d) * 2 + f) * 2 + n) * 3 + b) * 4 + sky;
const ART = { ...PEOPLE_ART, ...THINGS };
const sprites = lazyArt(ART);

// ---- the story
const DUR = { square: 14000, planks: 26000, nap: 22000, gather: 26000, concert: 30000, nod: 28000, midnight: 36000, carry: 20000, dough: 22000, bake: 32000, newthing: 24000, coin: 28000, embers: 26000, early: 22000 };
const SCENES = Object.keys(DUR);
// The time of day as a column: 0 small hours, 1 dawn, 2 morning, 3 afternoon, 4 dusk, 5 night.
const TABLE = {
  lead: [[null, "square"], [null, "square"], [null, "planks"], [null, "nap", "planks"], [null, "gather"], [null, "concert", "nod"]],
  day: [["midnight", "carry"], [null, "dough"], [null, "bake"], [null, "newthing", "coin"], [null, "embers"], [null, "early"]],
};
// The sequences of this time of day: an opener played once, then a cycle in turn.
const planOf = (ctx) => {
  const part = ctx.part === "lead" ? "lead" : "day", c = cell(ctx), last = c === 4 && ctx.phase === ctx.lastPhase;
  if (last) return part === "lead" ? { key: "lead-last", opener: "gather", cycle: ["concert", "nod"] } : { key: "day-last", opener: "embers", cycle: ["early"] };
  const [opener, ...cycle] = TABLE[part][c];
  return { key: `${part}-${c}`, opener, cycle };
};
const sceneOf = (ctx) => { const p = planOf(ctx); return [...(p.opener ? [p.opener] : []), ...p.cycle]; };
// the k-th sequence of a plan
const sceneAt = (p, k) => (p.opener ? (k ? p.cycle[(k - 1) % p.cycle.length] : p.opener) : p.cycle[k % p.cycle.length]);
const wxOf = (ctx) => {
  const storm = ctx.family === "storm" || ctx.condition === "exceptional" || ctx.family === "exceptional";
  return {
    rain: ctx.family === "rain" || storm, storm, snow: ctx.family === "snow", fog: ctx.family === "fog",
    wind: storm || ctx.condition === "windy" || ctx.condition === "windy-variant",
    freezing: ctx.band === "freezing", hot: ctx.temperature >= 25,
    sky: [0, 0, 1, 1, 2, 0][cell(ctx)] === 1 && (ctx.family === "rain" || storm || ctx.family === "snow" || ctx.family === "fog") ? 3 : [0, 0, 1, 1, 2, 0][cell(ctx)] || 0,
  };
};

// ---- a moment. state(scene, t, env): env = { W, wx, gmCoin, amb }
const clamp = (v) => Math.max(0, Math.min(1, v));
const mix = (a, b, k) => Math.round(a + (b - a) * clamp(k));
const span = (t, a, b) => clamp((t - a) / (b - a));
const during = (t, a, b) => t >= a && t < b;
const GY = 55, H = GY + 1; // the ground line in the box, and the box's art height
const RUN = 24; // art px a second on a walk
// Where everything stands for a scene W art px wide.
const layoutOf = (W) => {
  const full = W >= FULL_MIN, SW = full ? STAGE_FULL : STAGE_SMALL, platL = full ? 16 : 10, platR = platL + SW;
  const fam = Math.round((platR + W - 10) / 2), room = full ? 66 : 50;
  return {
    W, full, SW, platL, platR, post: W - 8,
    gm: full ? fam - 20 : null, girl: full ? fam : W - 40, gf: full ? fam + 20 : W - 21,
    acc: platL + (full ? 14 : 15), gtr: full ? platL + 40 : null,
    stove: 2, table: full ? 22 : 24, tableW: room,
    seat: full ? { gm: 34, girl: 52, gf: 80 } : { gm: 34, girl: 60, gf: null },
    chair: W - 32, rug: Math.max(30, W - 68), win: full ? Math.max(82, Math.round(W / 2) + 6) : 36, door: W - 27,
  };
};
// One figure's defaults; walking() sets its place, legs and look on the way.
const fig = (who, x, o = {}) => ({ who, x, fy: GY, legs: "stand", arms: who === "acc" ? "squeeze" : who === "gtr" ? "strum" : "down", face: "open", gear: null, op: 1, hx: 0, hy: 0, outfit: null, ...o });
// A walk from a to b, starting at t0, fading in where it starts. → the moment it ends
const walking = (p, t, t0, a, b, amb) => {
  const ms = (Math.abs(b - a) / RUN) * 1000, k = span(t, t0, t0 + ms);
  p.x = mix(a, b, k);
  p.op = clamp((t - t0) / 500);
  if (t >= t0 && k < 1) { p.legs = Math.floor(t / 220) % 2 ? "w1" : "w2"; p.face = b < a ? "left" : "right"; p.walks = true; }
  return t0 + ms;
};
const blink = (amb, i) => (amb + i * 1300) % 4300 < 160;

const STATES = {
  square(t, L, E, S) {
    const mid = Math.round(L.W / 2), x = mix(L.W - 10, mid, span(t, 500, 7500));
    // it walks to the left, stops, looks back over its shoulder and ahead again, and sits
    const f = t < 7500 ? 6 + (Math.floor(t / 180) % 2) : t < 10800 ? (during(t, 8200, 9800) ? 8 : 6) : during(t, 12000, 13000) ? 3 : 2;
    S.cat = { x, f, op: clamp((t - 500) / 600), y: GY };
  },
  planks(t, L, E, S) {
    const short = !L.full, bw = short ? 16 : STAGE_FULL >> 1, bx = L.platL + (L.SW >> 1);
    const rest = bx + (bw >> 1) - (short ? 1 : 0), walk = span(t, 500, 6000), lift = during(t, 13500, 17000) ? Math.round(10 * Math.sin(Math.PI * span(t, 13500, 17000))) : 0;
    const center = mix(L.W - 8 - (bw >> 1), rest, walk), laid = span(t, 6000, 7500);
    const by = mix(GY - 15, GY - 9, laid) - lift;
    const off = (bw >> 1) + (short ? 6 : 3);
    const a = fig("tall", center - off, { gear: "hat" }), b = fig("short", center + off, { gear: "hat" });
    // their hands follow the board's height
    const up = GY - by - 2, h = BOARD_AT.reduce((n, v) => (Math.abs(v - up) < Math.abs(n - up) ? v : n));
    const holds = () => { a.arms = `boardR${h}`; b.arms = `boardL${h}`; };
    holds();
    for (const p of [a, b]) {
      p.op = clamp((t - 500) / 500);
      if (walk > 0 && walk < 1) { p.legs = Math.floor(t / 220) % 2 ? "w1" : "w2"; p.face = "left"; }
      else if (during(t, 9000, 13500)) p.face = p.who === "tall" ? "right" : "left";
    }
    if (t >= 7800 && !lift && !during(t, 13500, 17200)) { a.arms = "down"; b.arms = "down"; }
    if (during(t, 12800, 13500)) holds();
    S.items.push({ key: "board", sp: short ? "plankSmall" : "plank", x: center, y: by + 3, under: true });
    if (a.arms !== "down") S.grips = [["tall", 1], ["short", 0]];
    if (t >= 17300) { // they step along behind the planks, out of his way
      const k = span(t, 17300, 18500);
      a.x = mix(a.x, L.platL + 7, k); b.x = mix(b.x, L.platL + (L.SW >> 1) + 3, k);
      if (k < 1) { a.legs = b.legs = Math.floor(t / 220) % 2 ? "w1" : "w2"; }
    }
    S.people.push(a, b);
    const g = fig("gf", 0, { arms: "behind", gear: "hat", face: "left" });
    const spot = Math.min(L.W - 10, rest + (bw >> 1) + 22), edge = L.platR + 5;
    walking(g, t, 3500, L.W - 7, spot, E.amb);
    if (during(t, 9000, 13500)) { g.arms = "point"; g.face = "down"; }
    if (during(t, 17500, 18600) || during(t, 22500, 24000)) g.hy = Math.floor((t - 17500) / 300) % 2 ? 3 : 0;
    if (during(t, 18600, 20000)) { g.x = mix(spot, edge, span(t, 18600, 19600)); g.legs = Math.floor(t / 260) % 2 ? "w1" : "w2"; }
    if (t >= 20000) { g.x = edge; g.arms = "aside"; }
    if (during(t, 20000, 22200)) { g.legs = during(t, 20700, 21200) ? "stamp" : "step"; g.face = "down"; }
    S.people.push(g);
    S.stick = g.arms === "point" ? { of: g, mode: "point" } : { of: g, hand: t >= 20000 ? 1 : 0 };
  },
  nap(t, L, E, S) {
    const g = fig("gf", L.chair + 15, { legs: "sit", arms: "belly", face: "shut", gear: "bare" });
    g.hy = E.amb % 3200 < 1500 ? 0 : 1;
    g.seatY = 4;
    S.people.push(g);
    S.lying = { x: L.rug + 3, f: Math.floor(t / 450) % 2 };
    S.cat = { x: L.table + 26, f: 4 + Math.floor(E.amb / 1600) % 2, y: GY, op: L.full ? 1 : 0 };
    S.moustache = g.hy;
  },
  gather(t, L, E, S) {
    const end = L.W - 8;
    const acc = fig("acc", L.acc, { arms: "front" }), gtr = L.gtr ? fig("gtr", L.gtr, { arms: "front" }) : null;
    for (const [p, to, t0] of gtr ? [[acc, L.acc, 7600], [gtr, L.gtr, 6200]] : [[acc, L.acc, 6500]]) {
      const done = walking(p, t, t0, 7, to, E.amb);
      p.fy = GY - Math.round(8 * span(t, t0, t0 + 700));
      if (t > done + 400) p.arms = p.who === "acc" ? "squeeze" : "strum";
      S.people.push(p);
    }
    const g = fig("gf", 0, {}), girl = fig("girl", 0, {});
    let gm = null;
    if (L.full) {
      gm = fig("gm", 0, {});
      walking(gm, t, 300, end, L.gm, E.amb);
      S.people.push(gm);
      if (during(t, 10500, 14500)) { gm.legs = Math.floor(t / 320) % 2 ? "w1" : "w2"; }
    }
    // the girl leads the grandfather by the hand
    const t0 = L.full ? 1500 : 300, done = walking(girl, t, t0, end - 19, L.girl, E.amb);
    walking(g, t, t0, end - 0, L.gf, E.amb);
    g.op = girl.op = clamp((t - t0) / 500);
    if (t < done + 600) { girl.arms = "pullBack"; g.arms = "lead"; S.stick = { of: g, mode: "arm", hand: 1 }; }
    else { S.stick = { of: g, mode: "arm", hand: 1 }; g.arms = "held"; }
    if (t >= 15000) { girl.face = "right"; girl.hy = -1; }
    if (t >= 17000) { girl.arms = "eyes"; girl.face = "wide"; g.face = "left"; }
    if (t >= 20000) { g.arms = "eyes"; g.face = "wide"; }
    S.people.push(girl, g);
  },
  concert(t, L, E, S) {
    const beat = Math.floor(t / 500) % 2;
    S.people.push(fig("acc", L.acc, { fy: GY - 8, arms: "squeeze", face: beat ? "open" : "talk" }));
    if (L.gtr) S.people.push(fig("gtr", L.gtr, { fy: GY - 8, hx: beat ? 1 : 0 }));
    if (L.full) {
      const gm = fig("gm", L.gm, { arms: beat ? "clapA" : "clapB", face: beat ? "open" : "right" });
      if (E.wx.freezing) gm.legs = Math.floor(t / 320) % 2 ? "w1" : "stand";
      S.people.push(gm);
    }
    const jump = Math.floor(t / 380) % 2;
    S.people.push(fig("girl", L.girl, { fy: GY - (jump ? 4 : 0), arms: jump ? "clapA" : "down", face: jump ? "up" : "open" }));
    const k = span(t, 4000, 24000), g = fig("gf", L.gf, { arms: "stick" });
    const swing = t < 24000 ? Math.round(3 * (1 - k) * Math.sin(t / (320 + 500 * k))) : 0;
    g.hx = swing; g.x = L.gf + Math.round(swing / 2);
    g.face = t >= 19000 ? "shut" : t >= 12000 && (t % 2600) < 900 ? "shut" : "open";
    g.hy = t >= 26000 ? 4 : t >= 23000 ? 2 : 0;
    S.people.push(g);
    S.stick = { of: g, mode: "lean" };
    S.notes = L.gtr ? [L.acc, L.gtr] : [L.acc];
    S.sway = Math.floor(t / 600) % 2;
  },
  nod(t, L, E, S) {
    const plays = t < 16000, beat = Math.floor(t / 500) % 2;
    const acc = fig("acc", L.acc, { fy: GY - 8, arms: plays ? "squeeze" : "front" }), gtr = L.gtr ? fig("gtr", L.gtr, { fy: GY - 8, arms: plays ? "strum" : "front" }) : null;
    const g = fig("gf", L.gf, { arms: "stick", face: "shut", hy: 4 }), girl = fig("girl", L.girl);
    const gm = L.full ? fig("gm", L.gm, { arms: plays ? (beat ? "clapA" : "clapB") : "down" }) : null;
    g.gear = !E.wx.hot || E.wx.rain ? (t >= 3000 ? "slid" : "hat") : "bare";
    S.stick = { of: g, mode: "lean" };
    if (t >= 7000) { girl.face = "right"; girl.hy = -1; }
    if (during(t, 9500, 16000)) { girl.arms = "sleeveR"; girl.x = L.girl + (during(t, 11500, 15800) && Math.floor(t / 400) % 2 ? 1 : 0); }
    if (t >= 16000) {
      g.face = "wide"; g.hy = 0; g.gear = g.gear === "slid" && t < 17200 ? "slid" : E.wx.hot && !E.wx.rain ? "bare" : "hat";
      g.arms = t < 17200 ? "hat" : Math.floor(t / 420) % 2 ? "clapA" : "clapB";
      S.stick = { of: g, mode: t < 17200 ? "lean" : "arm", hand: 1 };
      girl.face = "right"; girl.arms = "down";
    }
    if (t >= 19500) { acc.face = "right"; if (gtr) gtr.face = "right"; if (gm) gm.face = "right"; girl.face = "up"; }
    if (during(t, 22000, 26000)) { acc.arms = "bow"; acc.hy = 5; acc.hx = 3; acc.face = "down"; }
    if (t >= 23000) { girl.x = L.gf - 7; girl.face = "back"; girl.hx = 4; girl.hy = 2; girl.arms = "sleeveR"; g.face = "right"; }
    if (during(t, 22000, 23000)) { girl.x = mix(L.girl, L.gf - 7, span(t, 22000, 23000)); girl.legs = "w1"; }
    S.people.push(acc, ...(gtr ? [gtr] : []), ...(gm ? [gm] : []), g, girl);
    if (plays) S.notes = L.gtr ? [L.acc, L.gtr] : [L.acc];
    S.sway = plays ? Math.floor(t / 600) % 2 : 0;
  },
  midnight(t, L, E, S) {
    if (L.full) S.people.push(fig("acc", L.acc, { fy: GY - 8, arms: "front", face: "up" }));
    if (L.gtr) S.people.push(fig("gtr", L.gtr, { fy: GY - 8, arms: "front", face: "up" }));
    const gm = L.full ? fig("gm", L.full ? L.gm : 0, { arms: "crook", face: "up" }) : null;
    const g = fig("gf", L.gf, { arms: "carry", face: "wide" });
    let eye = "shut", lift = false;
    if (t >= 8000) g.face = during(t, 9500, 11000) ? "left" : during(t, 11500, 12800) && gm ? "left" : during(t, 13000, 14800) ? "up" : "left";
    if (during(t, 11500, 12800)) { g.hx = -2; }
    if (during(t, 13000, 14800)) g.hy = -2;
    if (during(t, 17500, 20000)) { g.face = "o"; g.hx = -2; S.blow = span(t, 18000, 19500); }
    if (t >= 20000) g.face = "left";
    if (t >= 22500) { lift = t >= 23000; }
    if (t >= 23800) eye = L.full ? "oneR" : "one"; // toward the second burst
    if (t >= 30500) { eye = "shut"; lift = false; }
    if (gm) {
      if (during(t, 9500, 13000)) gm.face = "right";
      if (t >= 30000) { gm.x = mix(L.gm, L.gf - 28, span(t, 30000, 31500)); gm.arms = t >= 30800 ? "embrace" : "crook"; gm.face = t >= 31500 ? "shut" : "right"; if (t < 31500) gm.legs = "w1"; }
      if (t < 30000) S.people.push(gm);
      S.stick = { of: gm, mode: "arm", hand: t >= 30800 ? 0 : 1 };
    }
    if (!L.full && t >= 29500) { g.hx = -4; g.hy = 2; g.face = "shut"; }
    g.held = { eye, lift };
    if (!L.full) S.stick = { of: g, mode: "arm", hand: 1 };
    S.people.push(g);
    if (gm && t >= 30000) S.people.push(gm); // her arms in front of the two
    S.fire = [[15000, 0], [22000, 1], [28500, 2]].map(([at, i]) => ({ i, k: (t - at) / 6000 })).filter((b) => b.k > 0 && b.k < 1);
  },
  carry(t, L, E, S) {
    const g = fig("gf", 0, { arms: "carry" }), gm = L.full ? fig("gm", 0, { arms: "held" }) : null;
    const from = L.W - (L.full ? 30 : 9), to = L.full ? 30 : 24;
    const k = span(t, 400, 13000);
    g.x = mix(from, to, k); g.op = clamp((t - 400) / 600);
    if (k < 1) { g.legs = Math.floor(t / 260) % 2 ? "w1" : "w2"; g.face = "left"; }
    if (during(t, 14000, 18000)) { g.face = "yawn"; g.hy = -3; g.hx = 1; }
    if (t >= 19200) g.op = 1 - span(t, 19200, 20000);
    g.held = { eye: "shut", lift: false, sock: true };
    if (gm) {
      gm.x = g.x + 21; gm.op = g.op; gm.legs = k < 1 ? (Math.floor(t / 260) % 2 ? "w2" : "w1") : "stand"; gm.face = "left"; gm.arms = "held";
      S.people.push(gm);
      S.stick = { of: gm, hand: 0 };
      S.boot = { of: gm, hand: 1 };
    } else S.stick = { of: g, mode: "arm", hand: 1 };
    S.people.push(g);
  },
  dough(t, L, E, S) {
    const X = L.seat, tx = L.table - 6; // the tray's left end
    const gm = fig("gm", X.gm, { arms: Math.floor(t / 350) % 2 ? "rollA" : "rollB", face: "down", seatY: -8 });
    const girl = fig("girl", X.girl, { arms: "front", face: "down", seatY: -11 });
    let n = 5;
    if (during(t, 6000, 6400)) gm.arms = "right";
    if (during(t, 6400, 7400)) { gm.arms = "place"; gm.over = true; }
    if (t >= 7200) n = 6;
    if (t >= 7400) gm.arms = "front";
    if (during(t, 8000, 12000)) girl.arms = Math.floor(t / 400) % 2 ? "rollA" : "rollB";
    if (during(t, 12000, 17500)) { girl.face = during(t, 14500, 17500) ? "wide" : "down"; girl.hx = during(t, 14500, 16000) ? -2 : during(t, 16000, 17500) ? 2 : 0; }
    if (during(t, 17500, 18200)) girl.arms = "right";
    if (during(t, 18200, 19400)) { girl.arms = "placeG"; girl.over = true; }
    if (t >= 19000) n = 7;
    if (t >= 19600) girl.face = "open";
    S.people.push(gm);
    if (X.gf) S.people.push(fig("gf", X.gf, { face: "shut", hx: -2, hy: 6 + (E.amb % 3200 < 1500 ? 0 : 1), gear: "bare", slump: true }));
    S.people.push(girl);
    // the dough between her hands, then on to the row
    const at = (p, i) => { const h = handsAt(p.who, p.arms)[i]; return [p.x + h[0], p.fy + p.seatY + h[1]]; };
    const between_ = (p) => { const a = at(p, 0), b = at(p, 1); return [Math.round((a[0] + b[0]) / 2), Math.max(a[1], b[1])]; };
    S.items.push({ key: "tray", sp: "doughTray", f: n - 5, x: tx + 24, y: GY - 11, over: true });
    S.grips = [];
    if (t < 7200) {
      const one = gm.arms === "right" || gm.arms === "place", [x, y] = one ? at(gm, 1) : between_(gm);
      S.items.push({ key: "dough", sp: "dough", x, y: y + (one ? 4 : 2), over: true });
      S.grips = one ? [["gm", 1]] : [["gm", 0], ["gm", 1]];
    }
    if (during(t, 8000, 19000)) {
      const one = girl.arms === "right" || girl.arms === "placeG", [x, y] = one ? at(girl, 1) : between_(girl);
      S.items.push({ key: "own", sp: "loaf", f: t >= 12000 ? 2 : 3, x: one ? x + 1 : x, y: y + (one ? 4 : 2), over: true });
      S.grips.push(...(one ? [["girl", 1]] : [["girl", 0], ["girl", 1]]));
    }
  },
  bake(t, L, E, S) {
    const X = L.seat, tx = L.table + 3 + 23, x0 = L.stove + 3;
    const gm = fig("gm", x0 + 17, { arms: "cloths", face: "left", seatY: -2 });
    const girl = fig("girl", L.full ? 64 : 66, { seatY: -8, arms: "table" });
    const gf = fig("gf", L.full ? 80 : 0, { seatY: -1, arms: "table", gear: "bare" });
    // the tray comes out of the oven end first, and she carries it by both ends to the table
    const out_ = span(t, 1500, 4500), carried = span(t, 5500, 8500), n = 1 + Math.floor(out_ * 6.001);
    let tray = { x: x0 + 24, y: GY - 9, f: 0 };
    if (t >= 1500) gm.x = Math.round(x0 + 17 + 28 * out_);
    if (t >= 4500) { gm.x = mix(x0 + 45, x0 + 24, span(t, 4500, 5500)); gm.face = "right"; gm.arms = "down"; }
    if (t >= 5500) { tray = { x: mix(x0 + 24, tx, carried), y: GY - 11, f: 0 }; gm.x = tray.x; gm.arms = "ends"; gm.seatY = -5; }
    if (t >= 9000) { gm.x = mix(tx, 14, span(t, 9000, 10200)); gm.seatY = 0; gm.arms = "down"; gm.face = t < 10200 ? "left" : "right"; }
    if (during(t, 1500, 5500) || during(t, 9000, 10200)) gm.legs = Math.floor(t / 260) % 2 ? "w1" : "stand";
    if (during(t, 10200, 15000)) { // she counts: the hand goes along the row
      const j = Math.min(6, Math.floor(span(t, 10200, 15000) * 7));
      girl.arms = j < 4 ? "reachL" : j === 4 ? "leftLow" : j === 5 ? "front" : "right";
      girl.x = j < 4 ? 41 + 7 * j : 64; girl.face = "down"; girl.seatY = -11; girl.over = true;
      S.grips = [["girl", j < 6 ? 0 : 1]];
    }
    if (during(t, 15000, 20000)) girl.x = 56;
    if (L.full) {
      if (during(t, 15500, 19000)) { gf.arms = "reachL"; gf.face = "down"; }
      if (during(t, 17000, 19500)) gm.face = "right";
      if (during(t, 18000, 19500)) gf.face = "left";
    } else {
      gf.op = span(t, 14500, 15500); gf.x = mix(L.W - 8, L.W - 20, span(t, 14500, 17000)); gf.seatY = 0; gf.arms = "down"; if (t < 17000) gf.legs = Math.floor(t / 260) % 2 ? "w1" : "w2";
    }
    let lopAt = null;
    S.grips = S.grips || [];
    if (t >= 20000) {
      const hands = (p) => { const [a, b] = handsAt(p.who, p.arms); return { x: p.x + b[0], mid: p.x + Math.round((a[0] + b[0]) / 2), y: p.fy + p.seatY + b[1] }; };
      const endX = L.full ? gf.x - 18 : Math.max(76, gf.x - 17);
      girl.x = 59; girl.arms = t < 21000 ? "right" : t < 23500 ? "front" : "offer"; girl.face = during(t, 21500, 23500) ? "o" : t >= 23500 ? "right" : "down";
      if (t >= 23500) {
        const k = span(t, 23500, 24200);
        girl.x = mix(59, endX, k);
        if (!L.full) { girl.seatY = mix(-8, 0, k); if (k < 1) girl.legs = Math.floor(t / 220) % 2 ? "w1" : "w2"; }
      }
      const h = hands(girl);
      lopAt = { x: girl.arms === "front" ? h.mid : h.x, y: h.y + 3 };
      S.grips = girl.arms === "right" ? [["girl", 1]] : [["girl", 0], ["girl", 1]];
      if (t >= 24600) {
        gf.arms = L.full ? "front" : "take"; gf.face = "left";
        const [a] = handsAt("gf", gf.arms);
        lopAt = { x: gf.x + a[0] + 1, y: gf.fy + gf.seatY + a[1] + 3 };
        S.grips = [["gf", 0]];
      }
      if (t >= 25500) { gf.arms = "nibble"; lopAt = { x: gf.x + 2, y: GY + gf.seatY - 20 }; gf.face = "shut"; S.grips = [["gf", 1]]; }
      if (t >= 26500) gf.hy = Math.floor(t / 600) % 2 ? 3 : -1;
    }
    tray.f = t >= 20800 ? 1 : 0;
    S.people.push(gm, girl);
    if (L.full || t >= 14500) S.people.push(gf);
    S.open = t < 9000 && t >= 800;
    if (t >= 5500 || (t >= 4500)) S.items.push({ key: "tray", sp: "bakedTray", f: tray.f, x: tray.x, y: tray.y, over: true });
    else if (t >= 800) S.items.push({ key: "tray", sp: "partTray", f: n - 1, x: x0 + 24, y: tray.y, over: true });
    if (t >= 1500 && t < 4500) S.cloths = [["gm", 0], ["gm", 1]];
    if (t >= 5500 && t < 9000) S.cloths = [["gm", 0], ["gm", 1]];
    if (t >= 20800) S.items.push({ key: "lop", sp: "loaf", f: 1, x: lopAt.x, y: lopAt.y, over: true });
    if (during(t, 2500, 10200)) S.steam = { at: t < 8500 ? [tray.x - 4, tray.x + 12] : [tx - 6, tx + 10], y: tray.y - 8 };
  },
  newthing(t, L, E, S) {
    const sill = GY - 16, wx = L.win + 13;
    const post = L.full ? L.door - 6 : L.door + 4; // where he holds the door
    const g = fig("gf", post, { arms: "right", outfit: "out", gear: "hat" });
    const girl = fig("girl", 0, { arms: "front", outfit: "out", gear: "hat", face: "up" });
    const gm = L.full ? fig("gm", L.table + 18, { arms: "table", face: "right" }) : null;
    const at = wx + 18, back = wx + 24;
    walking(girl, t, 1800, L.door + 12, at, E.amb);
    let held = false, pour = 0;
    if (t >= 7000) { // she sets it on the sill, steps back, and looks
      girl.face = "left";
      girl.arms = t < 7350 ? "hold1" : t < 7700 ? "hold2" : "grip";
      held = true;
      if (t >= 8200) { held = false; girl.arms = "down"; girl.x = mix(at, back, span(t, 8200, 9000)); if (during(t, 8200, 9000)) girl.legs = "w2"; }
    }
    if (t >= 11500) { // again: she waters the sill with the empty can
      girl.x = mix(back, at, span(t, 11500, 12200)); girl.legs = t < 12200 ? "w1" : "stand";
      if (t >= 12200) { girl.arms = "grip"; held = true; girl.face = "left"; }
      if (during(t, 12700, 17000)) { girl.arms = "lift"; girl.x = mix(at, at - 6, span(t, 12700, 13200)); pour = t >= 13200 && t < 16500 ? 1 : 0; if (t >= 16500) girl.x = mix(at - 6, at, span(t, 16500, 17000)); }
      if (t >= 17800) { held = false; girl.arms = "down"; girl.x = mix(at, back, span(t, 17800, 18500)); }
    }
    const looker = L.full ? gm : g;
    if (t >= 18500) {
      if (L.full) { gm.x = mix(L.table + 18, wx - 19, span(t, 18500, 20500)); gm.arms = "down"; if (t < 20500) gm.legs = Math.floor(t / 260) % 2 ? "w1" : "w2"; }
      else { g.x = mix(post, wx - 23, span(t, 18500, 20500)); g.arms = "down"; if (t < 20500) g.legs = Math.floor(t / 260) % 2 ? "w1" : "w2"; }
      if (t >= 20500) { looker.face = "down"; looker.hy = 7; looker.hx = L.full ? 5 : 4; }
    }
    if (gm) S.people.push(gm);
    S.people.push(g, girl);
    S.door = t >= 1000 && t < 23000 ? 1 : 0;
    // the can: in front of her on the way, then wherever her hand takes it, else on the sill
    let cx = wx, cy = sill;
    if (t < 7000) { cx = girl.x - 1; cy = girl.fy - 5; S.grips = [["girl", 0], ["girl", 1]]; }
    else if (held) { const h = handsAt("girl", girl.arms)[0]; cx = girl.x + h[0] - 6; cy = girl.fy + h[1] + 5; S.grips = [["girl", 0]]; }
    S.items.push({ key: "can", sp: "can", f: pour, x: cx, y: cy, op: girl.op, over: true });
  },
  coin(t, L, E, S) {
    const X = L.seat, people = [fig("gm", X.gm, { seatY: -4, arms: "table" }), fig("girl", X.girl, { seatY: -9, arms: "table" })];
    const [gm, girl] = people, gf = X.gf ? fig("gf", X.gf, { seatY: 0, arms: "table", gear: "bare" }) : null;
    if (gf) people.push(gf);
    // the plate first: what is bitten and what is in the hands lies before it
    S.items.push({ key: "plate", sp: "plate", f: t < 3000 ? 0 : t < 9000 ? 1 : 2, x: L.full ? Math.round((X.gm + X.girl) / 2) : L.table + 37, y: GY - 11, over: true });
    if (t >= 8000) for (let i = 0; i < Math.min(3, Math.floor((t - 8000) / 2000) + 1); i++) S.items.push({ key: `bit-${i}`, sp: "doughnut", f: 1, x: X.gf ? X.gf - 17 + i * 9 : L.table + 4 + i * 7, y: GY - 13, over: true });
    S.grips = [];
    people.forEach((p, i) => {
      if (during(t, 2500 + i * 500, 14000) && Math.floor((t + i * 700) / 2200) % 2) { p.arms = "nibble"; p.face = "down"; S.items.push({ key: `nut-${p.who}`, sp: "doughnut", f: t > 5000 ? 1 : 0, x: p.x + 2, y: p.fy + p.seatY + shoulderY(FOLK[p.who]) - FOOT + 3, over: true }); S.grips.push([p.who, 1]); }
    });
    const found = E.gmCoin ? gm : girl;
    let cx = null, cy = GY - 19;
    if (t >= 15000) {
      found.arms = "mouth"; found.face = "wide";
      if (t >= 16500) { cx = found.x + 4; }
      if (E.gmCoin) {
        if (t >= 18000) { gm.arms = "right"; girl.arms = "left"; girl.face = "left"; gm.face = "right"; cx = mix(gm.x + 9, girl.x - 8, span(t, 18000, 19500)); cy = GY - 11; }
        if (t >= 20500) { gm.arms = "table"; }
      }
      const up = E.gmCoin ? 20800 : 17500;
      if (t >= up) {
        const h = handsAt("girl", "high")[1];
        girl.arms = "high"; girl.face = "up"; cx = girl.x + h[0]; cy = girl.fy + h[1] + 1;
        if (gf) { gf.face = "down"; gf.hy = 3; }
        S.coinUp = true;
      }
    }
    S.people.push(...people);
    if (cx != null) S.items.push({ key: "coin", sp: "coin", x: cx, y: cy, over: true, front: true });
  },
  embers(t, L, E, S) {
    const g = fig("gf", 0, { arms: "log" }), girl = fig("girl", 0);
    const spot = 52, gspot = 73;
    walking(g, t, 300, L.W - 8, spot, E.amb);
    walking(girl, t, 1400, L.W - 8, gspot - 2, E.amb);
    let ox = g.x, oy = GY - 9, leaves = 3, big = false;
    S.grips = [["gf", 0], ["gf", 1]];
    if (during(t, 8000, 16000)) { girl.x = mix(gspot - 2, spot + 16, span(t, 8000, 8800)); girl.arms = "reachL"; girl.face = "left"; g.face = "right"; }
    if (during(t, 8800, 12500)) S.grips.push(["girl", 0]);
    if (t >= 12500) leaves = 2;
    let lx = null, ly = 0;
    if (t >= 12500) { const h = handsAt("girl", t < 14500 ? "reachL" : "front")[0]; girl.arms = t < 14500 ? "reachL" : "front"; girl.x = spot + 16; lx = girl.x + h[0]; ly = GY + h[1] + (t < 14500 ? 2 : 4); girl.face = "down"; }
    if (during(t, 14000, 15800)) girl.hy = Math.floor(t / 450) % 2 ? 3 : 0;
    if (t >= 16000) { // he lays the oak on the fire
      girl.x = gspot - 4; girl.arms = "front"; lx = girl.x + handsAt("girl", "front")[0][0]; ly = GY + handsAt("girl", "front")[0][1] + 4;
      const k = span(t, 16000, 18500);
      g.x = mix(spot, 31, k); g.face = "left"; ox = g.x;
      if (k > 0.4) { g.arms = "layLog"; ox = g.x - Math.round(12 * Math.min(1, (k - 0.4) / 0.4)); oy = GY - 4; }
      if (k > 0 && k < 1) g.legs = "w1";
      if (t >= 18500) { g.arms = "down"; ox = 19; oy = GY - 3; S.grips = []; S.laid = true; }
      if (t >= 19500) { big = true; girl.face = "left"; }
    }
    if (t >= 21500) { // the leaf into her pocket
      girl.arms = "down"; const k = span(t, 21500, 23000); lx = mix(girl.x - 3, girl.x + 1, k); ly = mix(GY - 9, GY - 6, k);
      if (t >= 23000) lx = null;
    }
    S.people.push(g, girl);
    S.items.push({ key: "oak", sp: "oak", f: leaves === 3 ? 0 : 1, x: ox, y: oy, over: true, op: g.op });
    if (lx != null) S.items.push({ key: "leaf", sp: "leaf", x: lx, y: ly, over: true, front: true, op: t >= 22500 ? 1 - span(t, 22500, 23000) : 1 });
    S.big = big;
  },
  early(t, L, E, S) {
    const g = fig("gf", L.chair + 15, { legs: "sit", arms: "belly", face: "shut", gear: "bare" });
    g.hy = E.amb % 3200 < 1500 ? 0 : 1;
    const girl = fig("girl", 0, { face: "right" });
    const side = L.chair - 1;
    walking(girl, t, 1000, L.chair - 38, side, E.amb);
    girl.fy = GY - (girl.walks ? 1 + (Math.floor(t / 300) % 2) : 0);
    if (during(t, 4000, 9000)) girl.arms = "sleeveR";
    const full = E.wx.hot ? 1 : 3; // only to his knees in the heat
    let up = 0;
    if (t >= 10500) { const k = span(t, 10500, 14000); up = Math.round(k * full); girl.arms = k < 1 ? "sleeveR" : "down"; }
    if (t >= 15000) {
      girl.x = mix(side, L.chair - 9, span(t, 15000, 16000)); girl.legs = t >= 16000 ? "sit" : "w1"; girl.face = "open"; if (t >= 16000) girl.seatY = 1;
      if (t >= 17500) { girl.arms = "eyes"; girl.face = "wide"; }
    }
    S.people.push(g, girl);
    S.blanket = t >= 10500 ? { f: up, x: g.x } : null;
    S.cat = { x: L.table + 26, f: 4 + Math.floor(E.amb / 1600) % 2, y: GY, op: 0 };
  },
};
const SQUARE = ["square", "planks", "gather", "concert", "nod", "midnight", "carry"];
const ROOMS = ["nap", "dough", "bake", "newthing", "coin", "early"];
const state = (scene, t, E) => {
  const L = layoutOf(E.W), S = { people: [], items: [], cat: null, stick: null, fire: [], notes: null, sway: 0 };
  STATES[scene](Math.max(0, Math.min(DUR[scene], t)), L, E, S);
  return S;
};

// ---- what a figure wears in this weather, outdoors or in
const dress = (p, scene, E) => {
  const wx = E.wx, indoor = ROOMS.includes(scene) && p.outfit !== "out";
  const family = p.who === "gf" || p.who === "gm" || p.who === "girl";
  let outfit = p.outfit || (indoor ? "in" : wx.hot && OUTFITS[p.who].includes("open") ? "open" : "out");
  if (p.outfit === "out" && wx.hot) outfit = "open";
  if (ROOMS.includes(scene) && !family) outfit = "out";
  let gear = p.gear;
  if (indoor) gear = p.who === "gf" ? "bare" : p.who === "girl" ? "bare" : "bare";
  else if (family) {
    if (wx.rain) gear = p.who === "gf" ? (gear === "slid" ? "slid" : "hat") : "hood";
    else if (wx.hot) gear = "bare";
    else if (gear !== "slid") gear = p.who === "gf" ? "hat" : "hood";
  } else gear = (p.who === "tall" || p.who === "short") && wx.rain ? "slid" : "hat";
  return { outfit, gear, indoor, bare: outfit === "in" && wx.hot };
};

// ---- the pictures of a moment, back to front: [{ key, sp, f, x, y, op }]
// (x, y: art px of the frame's top left in the box).
function layers(E, scene, t) {
  const L = layoutOf(E.W), S = state(scene, t, E), wx = E.wx, amb = E.amb, out_ = [];
  const add = (key, sp, f, x, y, op = 1) => { if (op > 0) out_.push({ key, sp, f, x: Math.round(x), y: Math.round(y), op: Math.round(op * 100) / 100 }); };
  const size = (sp, f = 0) => [ART[sp].frames[f][0].length, ART[sp].frames[f].length];
  // a thing by the middle of its foot
  const foot = (key, sp, f, x, y, op = 1) => { const [w, h] = size(sp, f); add(key, sp, f, x - (w >> 1), y - h + 1, op); };
  const windK = wx.storm ? Math.round(2 * Math.sin(amb / 260)) : wx.wind ? 2 : 0;
  const square = SQUARE.includes(scene);
  for (const b of S.fire) {
    // the second is on the side the girl's eye looks to, clear of his head
    const i = b.i, x = (L.full ? [L.platR + 5, Math.min(L.W - 8, Math.max(L.W - 21, L.gf + 19)), L.platR + 16] : [L.W - 62, 17, L.W - 50])[i];
    const soft = wx.fog, rainy = wx.rain, op = Math.min(1, b.k * 4, (1 - b.k) * 2.5) * (rainy ? 0.6 : soft ? 0.5 : 1);
    const f = soft ? (rainy ? 1 : 0) : Math.min(2, Math.floor(b.k * 5)) + (rainy ? 3 : 0);
    foot(`burst-${i}`, soft ? "glow" : "burst", f, x, GY - (soft ? 18 : rainy ? 20 : 26) - (i === 2 ? 6 : 0) - (i === 1 && !soft ? 8 : 0), op);
  }
  // a wide picture in tiles, the last one cut off where the scene ends
  const strip = (key, sp, f, y, op) => {
    for (let x = 0; x < L.W; x += TILE) { add(x ? `${key}-${x}` : key, sp, f, x, y, op); out_[out_.length - 1].w = Math.min(TILE, L.W - x); }
  };
  if (square) {
    strip("roofs", "roofs", wx.snow ? 1 : 0, GY - 29, 0.65);
  }
  if (ROOMS.includes(scene)) {
    strip("wall", "wall", 0, GY - 49, 0.3);
    const lit = scene === "dough" || scene === "early";
    if (scene === "dough" || scene === "early" || scene === "bake" || scene === "coin") foot("lamp", "lamp", lit ? 1 : 0, L.table + 26, GY - 41);
    const hasStove = scene === "dough" || scene === "bake" || (L.full && scene !== "newthing");
    if (hasStove) foot("stove", "stove", S.open ? 1 : 0, L.stove + 9, GY);
    const hasWindow = L.full || scene === "early" || scene === "newthing";
    if (hasWindow) add("window", "window", winF(wx.hot ? 1 : 0, wx.rain ? 1 : 0, wx.freezing ? 1 : 0, wx.snow ? 1 : 0, wx.storm ? 1 + (Math.floor(amb / 500) % 2) : 0, wx.sky || 0), L.win, GY - 37);
    if (scene === "newthing") add("door", "door", S.door ? 1 + (wx.sky || 0) : 0, L.door, GY - 45);
    const chairs = (L.full && scene !== "newthing") || scene === "nap" || scene === "early";
    if (chairs && scene !== "newthing") { foot("chairBack", "chairBack", 0, L.chair + 15, GY - 1); if (scene !== "nap" && scene !== "early") foot("chairFront", "chairFront", 0, L.chair + 15, GY); foot("rug", "rug", 0, L.rug + 20, GY); }
  }
  // where the card is narrow, midnight has the two and the roofs, no stage
  const bare = scene === "midnight" && !L.full;
  if (square && scene !== "square" && scene !== "carry" && !bare) {
    const half = scene === "planks";
    const shine = wx.snow ? 2 : wx.rain ? 1 : 0;
    add("poleL", "pole", 0, L.platL - 1, GY - 53);
    add("poleR", "pole", 0, L.platR - 2, GY - 53);
    if (!half) {
      if (wx.rain) add("cloth", L.full ? "cloth" : "clothSmall", 0, L.platL - 2, GY - 54);
      add("lamps", L.full ? "lamps" : "lampsSmall", (wx.rain ? 2 : 0) + (wx.fog ? 1 : 0), L.platL + (wx.storm ? windK : wx.wind ? 2 : 0), GY - (wx.rain ? 50 : 52));
    }
  }
  if (square && scene !== "planks") {
    foot("post", "post", wx.fog ? 1 : 0, L.post, GY);
  } else if (scene === "planks") foot("post", "post", wx.fog ? 1 : 0, L.post, GY, wx.fog ? 1 : 0);
  // the platform (under whoever stands on it)
  const stage = square && !["square", "carry"].includes(scene) && !bare;
  const shine = wx.snow ? 2 : wx.rain ? 1 : 0;
  const addStage = () => {
    if (scene === "planks") add("platform", L.full ? "halfStage" : "halfSmall", shine, L.platL, GY - 8);
    else add("platform", L.full ? "platform" : "platformSmall", shine, L.platL, GY - 8);
  };
  if (stage && scene !== "planks") addStage();
  // figures
  const front = [], mouths = [];
  const person = (p, i) => {
    if (p.op <= 0) return;
    const d = dress(p, scene, E), s = FOLK[p.who], id = p.who;
    let { face, legs } = p;
    if (face === "open" && blink(amb, i)) face = "shut";
    let x = p.x, fy = p.fy + (p.seatY || 0);
    if (wx.storm && !ROOMS.includes(scene) && scene !== "planks" && (id === "gm" || id === "gf")) x += id === "gm" ? 2 : -2;
    const w = wx.wind && !d.indoor ? 1 : 0, snow = wx.snow && !d.indoor ? 1 : 0;
    const ax = x - CX, ay = fy - FOOT;
    add(`body-${id}`, `${id}Body`, bodyF(id, d.outfit, legs, w), ax, ay, p.op);
    const hx = ax + p.hx + (p.held ? 3 : 0) + (w && !p.walks && p.who !== "girl" ? 1 : 0), hy = ay + p.hy;
    if (p.slump) add(`head-${id}`, "sleeper", 0, hx, hy, p.op);
    else add(`head-${id}`, `${id}Head`, headF(id, face, d.gear, snow, w), hx, hy, p.op);
    const list = ROOMS.includes(scene) && p.seatY != null && scene !== "nap" && scene !== "early" ? front : null;
    const armed = () => {
      if (p.slump) return;
      add(`arms-${id}`, `${id}Arms`, armF(id, d.outfit, p.arms, d.bare), ax, ay, p.op);
      if (p.held) add("held", "held", HELD_F(p.held.eye, p.held.lift, wx.rain || !wx.hot, wx.snow, p.held.sock), ax, ay, p.op);
      if (p.held) add("arms-over", `${id}Arms`, armF(id, d.outfit, p.arms, d.bare), ax, ay, p.op);
      // snow in two thin lines on the shoulders; her head rests on his left one
      if (snow) for (const [side, dx] of [["l", -(s.W >> 1) - 1], ["r", (s.W >> 1) - 1]]) if (!(p.held && side === "l")) add(`snow-${id}-${side}`, "shoulderSnow", 0, ax + CX + dx, ay + shoulderY(s) + 2, p.op);
    };
    if (list) list.push(armed); else armed();
    if (id === "gf" && d.gear === "bare" && !d.indoor && wx.hot) add("pocket", "pocketHat", 0, ax + CX + 3, ay + FOOT - s.L - 7, p.op);
    if (wx.snow && id === "gf" && face === "shut" && p.arms === "stick") add("heap", "snowHeap", 0, hx + CX - 4, hy + headY(s) + (d.gear === "slid" ? -4 : -7), p.op);
    if (wx.freezing && !d.indoor) mouths.push({ i, id, x: ax + CX + p.hx + (p.held ? 3 : 0), y: ay + p.hy + headY(s) + (id === "gf" ? 11 : 8), dir: face === "left" && !p.held ? -1 : 1, op: p.op });
  };
  const posted = ["acc", "gtr"];
  if (scene === "embers") { add("leanTo", "leanTo", 0, 0, GY - 43); foot("leanStick", "stick", 0, 34, GY); }
  S.people.filter((p) => posted.includes(p.who)).forEach(person);
  if (stage && scene === "planks") { /* the workers stand behind the planks */
    S.people.filter((p) => p.who === "tall" || p.who === "short").forEach((p, i) => person(p, i + 2));
    addStage();
    // the board: before the two who hold it, behind the one who tries it with his foot
    for (const it of S.items) if (it.under) { foot(it.key, it.sp, 0, it.x, it.y); it.done = true; }
  }
  // the instruments in their arms
  for (const p of S.people) {
    if (p.who === "acc") foot("accordion", "accordion", p.arms === "squeeze" && scene !== "midnight" ? Math.floor(amb / 500) % 2 : 0, p.x + p.hx, p.fy + (p.arms === "bow" ? -7 : -9), p.op);
    if (p.who === "gtr") foot("guitar", "guitar", 0, p.x, p.fy - 9, p.op);
  }
  for (const p of S.people) if (posted.includes(p.who)) add(`hands-${p.who}`, `${p.who}Arms`, armF(p.who, wx.hot ? "open" : "out", p.arms, false), p.x - CX, p.fy - FOOT, p.op);
  // chairs behind the table
  if (ROOMS.includes(scene) && ["dough", "bake", "coin"].includes(scene)) for (const [k, x] of Object.entries(L.seat)) if (x) foot(`chair-${k}`, scene === "dough" && k === "gf" ? "chairLow" : "chair", 0, x, GY);
  if ((scene === "nap" || scene === "early") && L.full) for (const [k, x] of Object.entries(L.seat)) if (x) foot(`chair-${k}`, "chair", 0, x, GY);
  S.people.filter((p) => !posted.includes(p.who) && !(stage && scene === "planks" && (p.who === "tall" || p.who === "short"))).forEach((p, i) => person(p, i + 4));
  // the table in front of those who sit at it
  if (ROOMS.includes(scene)) {
    const has = scene === "dough" || scene === "bake" || scene === "coin" || (L.full && scene !== "newthing") || (L.full && scene === "newthing");
    if (has) add("table", L.full ? "table" : "tableSmall", 0, L.table, GY - 14);
  }
  for (const f of front) f();
  // an arm stretched past the others lies over them
  for (const p of S.people) if (p.over) add(`over-${p.who}`, `${p.who}Arms`, armF(p.who, dress(p, scene, E).outfit, p.arms, dress(p, scene, E).bare), p.x - CX, p.fy + (p.seatY || 0) - FOOT, p.op);
  for (const p of S.people) if (p.slump) add("armRest", "armRest", 0, p.x - 9, GY - 19, p.op);
  if (scene === "nap" || scene === "early") {
    const g = S.people.find((p) => p.who === "gf");
    foot("chairFront", "chairFront", scene === "early" && S.blanket ? 1 : 0, L.chair + 15, GY);
    if (S.blanket) foot("blanket", "blanket", S.blanket.f, S.blanket.x, GY - 1);
    if (S.blanket && S.blanket.f === 3 && g) add("head-over", "gfHead", headF("gf", "shut", "bare", 0, 0), g.x - CX, g.fy + (g.seatY || 0) - FOOT + g.hy);
    // her hand stays in sight on his sleeve, over the chair's arm
    const gl = S.people.find((p) => p.who === "girl");
    if (gl && gl.arms === "sleeveR") add("sleeve-hand", "girlArms", armF("girl", dress(gl, scene, E).outfit, gl.arms, false), gl.x - CX, gl.fy - FOOT);
  }
  if (S.lying) foot("lying", "lying", S.lying.f, S.lying.x + 17, GY - 1);
  if (scene === "embers") {
    // once it lies on the fire, the flames stand before the log
    if (S.laid) for (const it of S.items) if (it.key === "oak") { foot(it.key, it.sp, it.f, it.x, it.y); it.done = true; }
    foot("fire", "fire", (S.big ? 3 : 0) + (Math.floor(amb / 280) % 3), 19, GY);
    for (let j = 0; j < 3; j++) {
      const k = (amb / 3200 + j / 3) % 1;
      foot(`smoke-${j}`, "smoke", 0, 19 + Math.round(wx.wind ? k * 26 : Math.sin(k * 5 + j) * 3), GY - 17 - Math.round(k * (wx.wind ? 8 : 24)), (1 - k) * 0.5);
    }
  }
  // things
  // the can stays on the sill
  if ((scene === "coin" && L.full) || scene === "early") foot("sillCan", "can", 0, L.win + 13, GY - 16);
  for (const it of S.items) if (!it.done) foot(it.key, it.sp, it.f || 0, it.x, it.y, it.op == null ? 1 : it.op);
  // the hands (and the oven cloths) laid over what they hold
  for (const [list, cloth] of [[S.grips, false], [S.cloths, true]]) for (const [who, i] of list || []) {
    const p = S.people.find((q) => q.who === who), h = p && handsAt(who, p.arms)[i];
    if (!h) continue;
    const x = p.x + h[0], y = p.fy + (p.seatY || 0) + h[1];
    if (cloth) add(`cloth-${who}-${i}`, "ovenCloth", 0, x - 2, y, p.op);
    else add(`grip-${who}-${i}`, "hands", who === "girl" && dress(p, scene, E).outfit === "out" ? 1 : 0, x - 1, y, p.op);
  }
  if (S.stick) {
    const { of: p, mode, hand = 0 } = S.stick, h = handsAt(p.who, p.arms)[hand] || [p.who === "gf" ? 6 : 4, -12];
    const x = p.x + h[0], y = p.fy + h[1];
    if (mode === "point") add("stick", "stickPoint", 0, x - 13, y - 1, p.op);
    else if (mode === "lean") add("stick", "stick", 0, p.x - 2 + Math.round(p.hx / 2), p.fy - 17, p.op);
    else if (mode === "arm") { const [ex, ey] = elbowAt(p.who, p.arms, hand); add("stick", "stick", 0, p.x + ex - 2, p.fy + ey - 1, p.op); } // crooked over the forearm
    else add("stick", "stick", 0, x - 2, Math.min(y - 1, p.fy - 17), p.op);
    if (mode === "lean") add("stick-hands", `${p.who}Arms`, armF(p.who, dress(p, scene, E).outfit, p.arms, false), p.x - CX, p.fy - FOOT, p.op);
  }
  if (S.boot) { const { of: p, hand } = S.boot, h = handsAt(p.who, p.arms)[hand]; add("boot", "boot", 0, p.x + h[0] - 2, p.fy + h[1] - 1, p.op); }
  if (S.cat) foot("cat", "cat", S.cat.f, S.cat.x, S.cat.y, S.cat.op);
  // the crowd: along the ground, before the platform and by the lamp post
  if (L.full && ["concert", "nod", "midnight"].includes(scene)) {
    const snow = wx.snow ? 2 : 0;
    add("crowdL", "crowdL", S.sway + snow, L.platL - 12, GY - 10);
    add("crowdR", "crowdR", (1 - S.sway) * (scene === "midnight" ? 0 : 1) + snow, L.W - 19, GY - 10);
  }
  if (wx.snow && square) add("snowGround", "snowHeap", 0, L.post - 4, GY - 52);
  if (S.blow != null && S.blow > 0 && S.blow < 1) { const g = S.people.find((p) => p.who === "gf"); foot("blow", "puff", 0, g.x - 6 - S.blow * 3, g.fy - 24, 1 - S.blow * 0.5); }
  if (S.steam) S.steam.at.forEach((x, j) => { const k = (amb / 2200 + j / 2) % 1; foot(`steam-${j}`, "steam", 0, x + Math.round(2 * Math.sin(k * 6)), S.steam.y - 6 - k * 14, (1 - k) * 0.9); });
  // breath in the cold, beside the mouth and away from the face
  for (const m of mouths) {
    const k = ((amb + m.i * 700) % 2300) / 1100;
    if (k < 1) add(`breath-${m.id}`, "puff", 0, m.x + (m.dir > 0 ? 6 + k * 4 : -12 - k * 4), m.y - 2 - k * 3, (1 - k * 0.6) * m.op);
  }
  return out_;
}
// Where no card is wide enough: they walk along the bottom of the screen, all in outdoor clothes.
const ROAD = {
  lead: ["cat", "cat", "board", "asleep", "asleep", "asleep"],
  day: ["carried", "dough", "baked", "can", "oak", "cat"],
};
const roadOf = (ctx) => ROAD[ctx.part === "lead" ? "lead" : "day"][cell(ctx)];
const roadMs = (W) => ((W + 90) / 28) * 1000;
function roadLayers(E, add, foot, road) {
  const { wx, amb, t } = E, x = Math.round(-30 + ((E.W + 90) * t) / roadMs(E.W)), step = Math.floor(amb / 230) % 2 ? "w1" : "w2";
  const walker = (who, px, arms, o = {}) => {
    const p = fig(who, px, { arms, face: "right", legs: step, ...o }), d = dress(p, "carry", E), w = wx.wind ? 1 : 0, snow = wx.snow ? 1 : 0;
    add(`body-${who}`, `${who}Body`, bodyF(who, d.outfit, p.legs, w), px - CX, GY - FOOT);
    add(`head-${who}`, `${who}Head`, headF(who, p.face, d.gear, snow, w), px - CX + p.hx, GY - FOOT + p.hy);
    add(`arms-${who}`, `${who}Arms`, armF(who, d.outfit, arms, false), px - CX, GY - FOOT);
    if (p.held) { add("held", "held", HELD_F("shut", false, wx.rain || !wx.hot, wx.snow, true), px - CX, GY - FOOT); add("arms-over", `${who}Arms`, armF(who, d.outfit, arms, false), px - CX, GY - FOOT); }
    if (wx.freezing && (amb % 2300) < 1100) add(`breath-${who}`, "puff", 0, px + 7, GY - FOOT + headY(FOLK[who]) + 6);
    const h = handsAt(who, arms);
    return { x: px, hand: (i) => [px + h[i][0], GY + h[i][1]], grip: (i) => add(`grip-${who}-${i}`, "hands", who === "girl" && d.outfit === "out" ? 1 : 0, px + h[i][0] - 1, GY + h[i][1]) };
  };
  if (road === "cat") foot("cat", "cat", Math.floor(amb / 180) % 2, x, GY);
  if (road === "board") {
    const back = walker("tall", x, "boardR13"), ahead = walker("short", x + 34, "boardL13");
    foot("board", "plank", 0, x + 17, GY - 12);
    back.grip(1); ahead.grip(0);
  }
  if (road === "asleep") {
    const g = walker("gf", x, "drawn", { face: "shut", hy: 4 });
    const [hx, hy] = g.hand(0); add("stick", "stick", 0, hx - 2, hy - 1);
    walker("girl", x + 21, "sleeve"); // ahead of him, his sleeve in her hand
  }
  if (road === "carried") { const g = walker("gf", x, "carry", { held: true }); const [hx, hy] = g.hand(1); add("stick", "stick", 0, hx - 4, hy - 1); }
  if (road === "dough" || road === "baked") {
    walker("girl", x - 28, "down");
    const gm = walker("gm", x + 6, "tray");
    foot("tray", road === "dough" ? "doughTray" : "bakedTray", road === "dough" ? 2 : 0, gm.x, GY - 9);
    gm.grip(0); gm.grip(1);
  }
  if (road === "can") { const p = walker("girl", x, "front"); foot("can", "can", 0, x + 6, GY - 8); p.grip(0); p.grip(1); }
  if (road === "oak") { walker("girl", x - 22, "down"); const p = walker("gf", x, "log"); foot("oak", "oak", 0, x, GY - 9); p.grip(0); p.grip(1); }
}

// ---- the scene on its card (one decoration), or on the screen's bottom edge
const INSET = 1, SINK = 4, BOX_H = (H + 2) * 2, UP_PX = BOX_H - SINK;
// The pictures of a moment for the box, the road's included.
const picture = (E, scene, t) => {
  if (!E.road) return layers(E, scene, t);
  const list = [], add = (key, sp, f, x, y, op = 1) => { if (op > 0) list.push({ key, sp, f, x: Math.round(x), y: Math.round(y), op }); };
  const foot = (key, sp, f, x, y, op) => { const r = ART[sp].frames[f]; add(key, sp, f, x - (r[0].length >> 1), y - r.length + 1, op); };
  roadLayers({ ...E, t }, add, foot, E.road);
  return list;
};
function paintBox(S, el, data) {
  const list = picture(data.E, data.scene, data.t), old = new Map([...el.children].filter((n) => n.dataset.k).map((n) => [n.dataset.k, n]));
  let prev = null;
  for (const l of list) {
    const sp = S[l.sp], ring = ART[l.sp].ring === false ? 0 : 1;
    let n = old.get(l.key);
    if (n && n.dataset.sp !== l.sp) { n.remove(); old.delete(l.key); n = null; }
    if (!n) n = frameEl(sp, l.f, 0, 0, { attrs: `data-k="${l.key}" data-sp="${l.sp}" data-f="${l.f}"` });
    old.delete(l.key);
    const tf = `translate(${(l.x - ring) * 2 + 2}px,${(l.y - ring) * 2 + 2}px)`;
    if (n.style.transform !== tf) n.style.transform = tf;
    if (n.style.opacity !== String(l.op)) n.style.opacity = String(l.op);
    // a strip as wide as the scene: the rest of the wide picture is clipped
    if (l.w) n.firstElementChild.style.width = `${l.w * 2}px`;
    if (n.dataset.f !== String(l.f)) { setFrame(n, sp, l.f); n.dataset.f = String(l.f); }
    const after = prev ? prev.nextSibling : el.firstChild;
    if (n !== after) el.insertBefore(n, after);
    prev = n;
  }
  for (const n of old.values()) n.remove();
}
const artW = (px) => Math.min(W_MAX, Math.floor((px - 2 * INSET) / 2) - 2);
// The card for the scene: a wide one (300 px) where there is one, else one of 180 px at least. → { c, W } or null.
function placeFor(run) {
  const own = ownCard(run), cards = DECOR.forPass(run.owner);
  for (const need of [300, (W_MIN + 2) * 2]) {
    const fit = cards.filter((c) => c.width >= need && c.el !== own && c.top >= 0 && c.top < innerHeight * 0.75 && (c.room != null ? c.room : c.top - KEEP.y) >= UP_PX);
    if (!fit.length) continue;
    const spec = (w) => ({ zone: "centre-top", w: (w + 2) * 2, h: BOX_H, inset: INSET, sink: SINK });
    const c = pickCard(fit, need, { own, spot: spec(artW(need + 2 * INSET + 4)) });
    if (c) return { c, W: artW(c.width) };
  }
  return null;
}
function onScreen(run, data) {
  const floor = keepClear(run.owner).floor, el = document.createElement("div");
  el.dataset.sfFixed = "";
  el.dataset.snScene = "";
  el.style.cssText = `position:absolute;left:0;bottom:${Number.isFinite(floor) ? Math.max(0, innerHeight - floor) : 0}px;width:100%;height:${BOX_H}px;overflow:hidden`;
  run.stage.appendChild(el);
  paintBox(sprites(), el, data);
  run.atEnd(() => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 900, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove()));
  return { el, data, dead: false };
}
const kitEls = (kit) => (kit.el ? [kit.el] : boxesOf(kit).map((b) => b.el));
const kitOn = (kit) => !!kit && !kit.dead && kitEls(kit).length > 0;
function kitFor(run, H0, data) {
  if (kitOn(H0.kit)) return H0.kit;
  if (H0.kit && !H0.kit.dead && !H0.kit.el) DECOR.retire(H0.kit);
  const at = placeFor(run), S = sprites();
  if (at) {
    data.E.W = at.W; data.E.road = null;
    H0.kit = run.decorate({
      id: "nova", zone: "centre-top", w: (at.W + 2) * 2, h: BOX_H, inset: INSET, sink: SINK, pick: onCardEl(at.c.el), grow: fadeIn, leave: fadeOut,
      data, draw: (box) => paintBox(S, box.el, box.data),
    });
    if (H0.kit.dead) return null;
    if (kitOn(H0.kit)) return H0.kit;
    DECOR.retire(H0.kit);
  }
  data.E.W = Math.ceil(innerWidth / 2); data.E.road = data.road;
  H0.kit = onScreen(run, data);
  return H0.kit;
}
const STEP_MS = 90;
async function painter(run, H0) {
  const S = sprites();
  while (await run.sleep(STEP_MS)) {
    const kit = H0.kit;
    if (!kitOn(kit)) continue;
    const d = kit.data, now = performance.now();
    d.E.amb = now - H0.born;
    d.t = d.E.road ? now - H0.from : Math.min(DUR[d.scene], now - H0.from + (d.skip || 0));
    for (const el of kitEls(kit)) paintBox(S, el, d);
    if (d.E.road) continue;
    // the coin is marked the moment it is held up
    if (d.scene === "coin" && d.t >= 21000 && !H0.D.st.coined && (kit.el || DECOR.state === "shown")) diaryMark(H0.D, "coined");
    // notes from the instruments
    const st = state(d.scene, d.t, d.E);
    if (st.notes && now - (H0.noted || 0) > 900) {
      H0.noted = now; H0.beat = (H0.beat || 0) + 1;
      const x = st.notes[H0.beat % st.notes.length];
      for (const el of kitEls(kit)) rise(run, el, S.note, (x + 8) * 2, (GY - 32) * 2, { up: 22, ms: 1600, dx: (H0.beat % 3) * 6 - 4 });
    }
  }
}
// When a scene already stands as this one begins, its way in is not walked again.
const SKIP = { gather: 14000 };
async function play(run, ctx) {
  if (!(await run.settle(900))) return false;
  const H0 = run.sus || (run.sus = { born: performance.now(), D: diaryOf(run, "snDate", { turns: {} }) });
  const P = planOf(ctx), turn = H0.D.turns[P.key] || 0, scene = sceneAt(P, turn);
  const E = { W: H0.kit && H0.kit.data ? H0.kit.data.E.W : 150, wx: wxOf(ctx), gmCoin: !!H0.D.st.coined, amb: performance.now() - H0.born, road: null };
  const data = { E, scene, t: 0, road: roadOf(ctx), skip: 0 }, had = H0.kit;
  H0.from = performance.now();
  const kit = kitFor(run, H0, data);
  if (!kit) return run.sleep(1000);
  H0.D.turns[P.key] = turn + 1;
  if (kit === had) {
    E.W = kit.data.E.W; E.road = kit.data.E.road ? data.road : null;
    data.skip = H0.last === scene ? SKIP[scene] || 0 : 0;
    Object.assign(kit.data, data);
    if (!kit.el && !E.road) fadeFrame(run, kit, (kit.data.seq || 0) + 1, 900, "seq");
  }
  H0.last = scene;
  if (!H0.painting) { H0.painting = true; painter(run, H0).catch(() => {}); }
  const long = kit.data.E.road ? roadMs(kit.data.E.W) : DUR[scene] - kit.data.skip;
  for (;;) {
    if (!(await run.sleep(STEP_MS)) || kit.dead) return false;
    if (performance.now() - H0.from >= long) return true;
  }
}

defineSeason({
  id: "srpska-nova-godina-rs",
  name: "Srpska nova godina",
  aka: ["Српска нова година", "Mali Božić", "Vasiljevdan"],
  since: "0.3.4",
  version: 2,
  cultures: ["serbia"],
  region: "nationwide",
  date: DATE.fixed(1, 14),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "cloudy", phase: "morning" },
    decor: { name: "the scene", id: "nova", min: 1 },
  },
  internals: { ART, SN_PAL, FOLK, POSES, WEARS, FACES, DUR, SCENES, TABLE, ROAD, GY, H, planOf, sceneOf, sceneAt, wxOf, roadOf, layoutOf, state, layers: picture, dress, handsAt },
});

// desfile-de-primavera-mx: Desfile de Primavera, 21 March (the kindergarten walks the street in file behind a teacher who walks backwards clapping: a bee, a butterfly, a ladybird, a flower and last a chick in half an eggshell holding a mother's hand; a pause on the kerb, the chick carried home asleep, the costumes on their hooks)
//
// Preschool children dressed as the animals and plants of the season (bees,
// butterflies, flowers, chicks) parade around 21 March; each town picks its
// day, so the date is a stand-in. Mothers walking along and the school's drum
// and bugle are one source's. The dawn, the pause, the way home and the
// hooks are the show's own. No king or queen of spring, no story character,
// no regional dress, no flag.

// ---- art
const DP_PAL = {
  ...PAL,
  S: "#b87c56", T: "#9d6545", U: "#c8916b", M: "#7c4638", H: "#2d1f1a", Y: "#ffd22e", K: "#2b2a33", G: "#43a24c", F: "#2f7a39",
  P: "#f785b6", Q: "#d65c95", R: "#d93a30", W: "#fbfaf4", Z: "#c9ced8", E: "#6f93bd", L: "#9b76c9",
  X: "#2fb3c2", O: "#f08a24", A: "#b7bac3", N: "#30406e", B: "#8d5c3d", J: "#47678f", I: "#53704f", C: "#7b4b6e", V: "#2f6d6a",
  D: "#8a5a30", h: "#9b9ba4", q: "#d9a31f", m: "#a8395c",
};
const FH = 28, CW = 22, AW = 18; // every figure's grid is FH rows with its feet on the last one; a child's and a grown-up's width
const penAt = (g, cx) => {
  const P = (x, y, ch) => px(g, cx + x, y, ch);
  const H = (x0, x1, y, ch) => hl(g, cx + x0, cx + x1, y, ch);
  const R = (x0, x1, y0, y1, ch) => { for (let y = y0; y <= y1; y++) H(x0, x1, y, ch); };
  const Ln = (x0, y0, x1, y1, ch) => line(g, cx + x0, y0, cx + x1, y1, ch);
  return { P, H, R, Ln };
};
const STEP = [[-1, 1], [0, 0], [1, -1], [0, 0]]; // short steps
const shear = (rows, dx) => rows.map((r, y) => { const d = dx(y), w = r.length; return d > 0 ? (".".repeat(d) + r).slice(0, w) : d < 0 ? (r + ".".repeat(-d)).slice(-d, w - d) : r; });
// A paper flower on a stick: the stick's foot (the hand) at (x, y), the head leaning t px.
const paperFlower = (D, x, y, t = 0) => {
  D.Ln(x, y, x + t, y - 7, "F");
  const a = x + t, b = y - 10;
  D.R(a - 1, a + 1, b - 2, b + 2, "R"); D.R(a - 2, a + 2, b - 1, b + 1, "R"); D.R(a - 1, a, b - 1, b, "Y");
};
// A child's face: hair, a row of skin over two eyes, a small mouth.
const childHead = (D, sk, o = {}) => {
  D.H(-3, 2, 9, "H"); D.H(-4, 3, 10, "H");
  for (let y = 11; y <= 14; y++) { D.H(-3, 3, y, sk); D.P(-4, y, "H"); }
  D.H(-3, 2, 15, sk); D.H(-1, 1, 16, sk);
  if (o.down) { D.P(-2, 13, "K"); D.P(1, 13, "K"); D.P(-1, 15, "M"); return; }
  if (o.shut) { D.H(-2, -1, 12, "M"); D.H(2, 3, 12, "M"); } else { D.P(-1, 12, "K"); D.P(2, 12, "K"); }
  D.P(1, 14, "M");
};
const antennae = (D, y, bent) => {
  D.H(-3, 2, y, "K");
  const d = bent ? -2 : 0;
  D.Ln(-2, y - 1, -3 + d, y - 3 + (bent ? 1 : 0), "K"); D.Ln(1, y - 1, 2 + d, y - 3 + (bent ? 1 : 0), "K");
  for (const x of [-4 + d, 2 + d]) D.R(x, x + 1, y - 5 + (bent ? 1 : 0), y - 4 + (bent ? 1 : 0), "Y");
};
const childLegs = (D, f, ch, foot = "K") => {
  const [a, b] = STEP[f] || [0, 0];
  D.R(-2 + a, -1 + a, 23, 26, ch); D.R(1 + b, 2 + b, 23, 26, ch);
  D.H(-2 + a, a, 27, foot); D.H(1 + b, 3 + b, 27, foot);
};
// One arm from the shoulder at (x, 18) to a hand at (hx, hy).
const childArm = (D, x, hx, hy, ch, sk) => { D.Ln(x, 18, hx, hy, ch); D.R(hx, hx + 1, hy, hy + 1, sk); };
// o: kind of child; v the weather's look ("dry", "hot", "wind", "snow", "rain", "storm"); p: the pose.
//   p.f walk step (or null), p.arm: "down" | "up" | "wave0" | "wave1" | "point" (at the shell) | "tap" | "flap0" | "flap1",
//   p.flower (true, or "back": in the hand behind), p.view, p.askew, p.blow (the wind's second beat), p.held: no right arm, somebody has that hand, p.bare: no snow on the petals
const SKIN = { bee: "S", butterfly: "U", lady: "T", flower: "S", chick: "U" };
const childFrame = (kind, v, p = {}) => {
  const g = grid(CW, FH), D = penAt(g, 11), sk = SKIN[kind], f = p.f == null ? -1 : p.f, arm = p.arm || "down";
  const rain = v === "rain", storm = v === "storm", snow = v === "snow", cover = storm || snow, bent = v === "wind" || storm;
  const coat = { bee: "J", butterfly: "I", lady: "C", flower: "J", chick: "B" }[kind];
  if (kind === "butterfly" && !storm) { // the two wings, as wide as her arms spread (folded flat under the cape in rain)
    const wing = (s, up) => {
      const X2 = (a, b, y0, y1, ch) => D.R(s < 0 ? -b - 1 : a, s < 0 ? -a - 1 : b, y0 + up, y1 + up, ch);
      X2(3, 7, 13, 20, "X"); X2(5, 9, 11, 18, "X"); X2(8, 10, 12, 15, "X");
      X2(3, 7, 20, 23, "O"); X2(4, 6, 23, 24, "O");
      X2(6, 7, 14, 15, "W"); X2(4, 5, 21, 22, "W");
    };
    if (p.view === "side") { D.R(-9, -2, 12, 20, "X"); D.R(-8, -3, 20, 23, "O"); D.R(-6, -5, 14, 15, "W"); }
    else if (rain) { D.R(-6, -3, 16, 23, "X"); D.R(-5, -4, 22, 24, "O"); D.P(-5, 18, "W"); }
    else {
      const up = arm === "flap0" ? -4 : arm === "flap1" ? 2 : 0;
      wing(-1, up + (p.askew ? -3 : 0)); wing(1, up + (p.askew ? 3 : 0));
    }
  }
  if (p.sit) { D.R(-1, 6, 22, 23, "G"); D.R(-1, 6, 23, 23, "F"); D.R(7, 8, 21, 24, "K"); }
  else childLegs(D, f, { bee: "K", butterfly: sk, lady: "K", flower: "G", chick: sk }[kind], kind === "flower" ? "F" : "K");
  if (kind === "flower") { // five large petals round the face
    const petal = (x, y) => { D.R(x, x + 3, y + 1, y + 2, "P"); D.R(x + 1, x + 2, y, y + 3, "P"); D.P(x + 1, y + 1, "Q"); if (snow && !p.bare) { D.H(x + 1, x + 2, y, "W"); D.H(x, x + 3, y + 1, "Z"); } };
    if (v === "hot") { petal(-8, 6); petal(-3, 4); petal(3, 5); petal(-9, 12); petal(-8, 17); }
    else if (v === "wind") { // blown back from the face, now up, now down
      const k = p.blow ? 1 : 0;
      petal(-4 - k, 5 - k); petal(-7 - k, 9 - 2 * k); petal(3 - k, 7 + 2 * k); petal(-7, 14 + k); petal(3 - 2 * k, 15 + k);
    } else { const t = bent ? -1 : 0; petal(-2 + t, 5); petal(-8 + t, 9); petal(4 + t, 9); petal(-8, 15); petal(4, 15); }
  }
  // the body; in a storm all of it is under the closed coat, the bee's wings too
  if (storm) { /* drawn below */ } else if (kind === "bee") {
    D.H(-9, -7, 12, "g"); D.R(-10, -6, 13, 14, "g"); D.R(-8, -5, 15, 16, "g"); D.H(-6, -5, 17, "g"); D.R(-8, -7, 13, 14, "W"); D.H(-7, -5, 19, "g"); D.R(-9, -6, 20, 21, "g"); D.H(-8, -7, 20, "W");
    for (let y = 17; y <= 23; y++) D.H(-4 + (y === 17 || y === 23 ? 1 : 0), 3 - (y === 17 || y === 23 ? 1 : 0), y, (y - 17) % 4 < 2 ? "Y" : "K");
  } else if (kind === "butterfly") {
    D.R(-2, 1, 17, 19, "L"); D.R(-3, 2, 20, 21, "L"); D.R(-4, 3, 22, 23, "L");
    if (p.view !== "back" && p.view !== "side") { D.R(-2, -2, 17, 19, "W"); D.R(1, 1, 17, 19, "W"); } // the wings' two straps
  } else if (kind === "lady") {
    D.R(-6, 3, 18, 22, "R"); D.R(-5, 2, 17, 23, "R"); D.R(2, 3, 18, 22, "K");
    for (const [x, y] of [[-5, 18], [-2, 20], [-5, 21], [-1, 17], [0, 22]]) D.R(x, x + 1, y, y + 1, "K");
  } else if (kind === "flower") {
    D.R(-3, 2, 17, p.sit ? 23 : 23, "G"); D.R(-4, 3, 21, 22, "G"); D.H(-2, 1, 19, "F");
  } else {
    D.R(-5, 4, 17, 22, "Y"); D.R(-6, 5, 19, 20, "Y"); D.P(-6, 17, "Y"); D.P(5, 22, "Y"); D.P(-4, 19, "q"); D.P(2, 18, "q");
  }
  if (cover) { // a coat over the costume: open at the front in the snow, closed in a storm
    for (let y = 17; y <= (storm ? 23 : 22); y++) {
      const e = y > 20 || (storm && kind === "chick") ? 1 : 0;
      if (storm) D.H(-4 - e, 3 + e, y, coat);
      else { D.H(-4 - e, -3, y, coat); D.H(2, 3 + e, y, coat); }
    }
    if (storm) { D.P(0, 18, "y"); D.P(0, 21, "y"); }
  }
  childHead(D, sk, { shut: p.shut, down: arm === "point" || arm === "tap" });
  if (p.view === "back") D.R(-4, 3, 9, 15, "H");
  if (kind === "bee" || kind === "butterfly") antennae(D, 9, bent);
  if (kind === "lady") { D.H(-3, 2, 7, "K"); D.H(-4, 3, 8, "K"); D.H(-4, 4, 9, "K"); }
  if (kind === "chick") {
    if (v !== "hot") {
      D.H(-3, 2, 7, "Y"); D.H(-5, 3, 8, "Y"); D.H(-5, 4, 9, "Y"); D.H(-5, 4, 10, "Y");
      D.R(-5, -4, 11, 16, "Y"); D.R(3, 4, 11, 12, "Y"); D.P(4, 13, "Y"); D.H(-4, 2, 16, "Y");
      D.R(2, 5, 9, 10, "O"); D.P(6, 10, "O"); D.P(-2, 8, "K");
    }
    const s = p.slip ? 3 : 0; // the eggshell, round its middle, with a zigzag edge
    for (let y = 21 + s; y <= 25 + Math.min(s, 1); y++) D.H(-7 + (y > 23 + s ? 2 : 0), 6 - (y > 23 + s ? 2 : 0), y, "W");
    for (const x of [-7, -4, -1, 2, 5]) { D.H(x, x + 1, 20 + s, "W"); D.P(x, 19 + s, "W"); }
    D.H(-5, 4, 25 + Math.min(s, 1), "Z");
    if (p.used) { D.P(-3, 22, "h"); D.P(-2, 23, "h"); }
    if (v === "hot") { D.H(-6, -4, 15, "Y"); D.H(-9, -5, 16, "q"); D.R(-10, -6, 17, 19, "Y"); D.H(-9, -6, 20, "Y"); D.P(-7, 18, "q"); D.P(-7, 19, "q"); D.H(-9, -8, 21, "O"); D.P(-9, 22, "O"); } // the hood off, hanging limp down its back, its beak down
  }
  const sleeve = cover || rain ? (cover ? coat : "Z") : { bee: "K", butterfly: "L", lady: "K", flower: "F", chick: "Y" }[kind];
  const hand = cover ? "m" : sk;
  if (arm === "up") { childArm(D, -4, -7, 10, sleeve, hand); childArm(D, 3, 6, 10, sleeve, hand); }
  else if (arm === "wave0" || arm === "wave1") {
    const b = p.flower === "back", hx = b ? -9 : arm === "wave0" ? 7 : 8, hy = arm === "wave0" ? 16 : 14;
    D.Ln(b ? -5 : 3, 19, b ? -7 : 6, 20, sleeve); D.Ln(b ? -7 : 6, 20, b ? -8 : hx, hy + 1, sleeve); D.R(hx, hx + 1, hy, hy + 1, hand);
    if (p.flower) paperFlower(D, b ? -8 : hx, hy, b ? 0 : arm === "wave0" ? -1 : 2);
    if (b) childArm(D, 2, 4, 20, sleeve, hand);
  } else if (kind === "butterfly" && p.view !== "side" && (arm === "flap0" || arm === "flap1")) { // her arms go up and down with the wings
    const hy = arm === "flap0" ? 12 : 20;
    for (const q of p.held ? [-1] : [-1, 1]) { D.Ln(q < 0 ? -3 : 2, 17, q < 0 ? -8 : 7, hy + 1, sleeve); D.R(q < 0 ? -9 : 7, q < 0 ? -8 : 8, hy, hy + 1, hand); }
  } else if (p.flower === "back") { childArm(D, -5, -8, 20, sleeve, hand); paperFlower(D, -8, 21, 0); childArm(D, 2, 4 + (f === 0 ? 1 : f === 2 ? -1 : 0), 20, sleeve, hand); }
  else if (p.flower) { childArm(D, 2, 6, 20, sleeve, hand); paperFlower(D, 7, 21, 1); }
  else if (arm !== "point" && arm !== "tap" && !p.held) childArm(D, 2, 4 + (f === 0 ? 1 : f === 2 ? -1 : 0), 20, sleeve, hand);
  if (rain) { // a clear cape with its hood over everything: what is under it shows through
    const halfAt = (y) => [2, 4, 5][y - 6] || (y < 16 ? 5 : y === 16 ? 4 : y < 19 ? 5 : y < 22 ? 6 : 7); // a rounded hood, in at the neck, out to the hem
    for (let y = 6; y <= 24; y++) {
      const half = halfAt(y), up = y > 6 ? halfAt(y - 1) : 0, down = y < 24 ? halfAt(y + 1) : 0;
      for (let x = -half; x < half; x++) {
        if (y >= 10 && y <= 15 && x >= -4 && x <= 3) continue; // the face
        const edge = y === 6 || y === 24 || x === -half || x === half - 1 || x < -Math.min(up, down) || x >= Math.min(up, down);
        if (edge) D.P(x, y, "E");
      }
    }
    D.H(-4, 3, 9, "E"); D.P(-3, 19, "v"); D.P(-2, 20, "v");
    if (kind === "butterfly" && (arm === "flap0" || arm === "flap1")) { // she flaps the cape: its sides go up and down on her arms
      const t = arm === "flap0" ? 10 : 18;
      for (const q of [-1, 1]) {
        const X = (x) => (q < 0 ? -x - 1 : x);
        for (let x = 5; x < 10; x++) { const y0 = Math.round(16 + ((t - 16) * (x - 4)) / 5); for (let y = y0; y < t + 6 + (10 - x) * ((18 - t) / 4); y++) if (g[y] && g[y][11 + X(x)] === ".") D.P(X(x), y, "g"); }
        D.Ln(X(4), 16, X(9), t, "E"); D.Ln(X(10), t, X(10), t + 6, "E"); D.Ln(X(10), t + 6, X(6), 24, "E");
      }
    }
  }
  if (arm === "point" || arm === "tap") { // it looks down and taps its dry shell with the arm stretched out
    const low = arm === "tap", hy = low ? 21 : 16;
    D.Ln(-5, 17, -8, low ? 19 : 17, "q"); D.Ln(-5, 18, -8, low ? 20 : 18, "Y"); D.R(-10, -9, hy, hy + 1, hand);
    if (low) for (const [x, y] of [[-10, 17], [-9, 25], [-10, 26]]) D.P(x, y, "q");
  }
  let rows = out(g);
  if (p.sit) rows = ["", "", ""].map(() => ".".repeat(CW)).concat(rows.slice(0, FH - 3)); // three rows lower, her legs out before her
  if (bent && p.view !== "side") rows = shear(rows, (y) => (kind === "butterfly" && v === "wind" ? (y < 18 ? -2 : y < 23 ? -1 : 0) : 0));
  if (p.lean) rows = shear(rows, (y) => (y < 17 ? -p.lean : y < 22 ? -(p.lean >> 1) : 0));
  return rows;
};
const CLAPS = [[7, 9], [8, 8], [8, 12], [9, 12], [7, 16], [8, 17], [4, 8], [4, 7]]; // the marks at clapping hands
// A grown-up (or an older pupil): o { top, coat, legs, hair, skin, antennae, bag, pupil }, v the look, p the pose.
//   p.arm: "swing" | "clap0" | "clap1" | "reach" | "bag" | "give" | "hold" | "drum0" | "drum1" | "bugle" | "none"
const grownFrame = (o, v, p = {}) => {
  const g = grid(AW, FH), D = penAt(g, 8), f = p.f == null ? -1 : p.f, sk = o.skin, arm = p.arm || "swing";
  const wet = v === "rain" || v === "storm", cold = v === "snow", hot = v === "hot", bent = v === "wind" || v === "storm";
  const top = wet || cold ? o.coat : o.top, d = o.pupil ? 4 : 0; // a pupil stands four rows shorter
  const [a, b] = STEP[f] || [0, 0];
  D.R(-2 + a, -1 + a, 19 + d / 2, 26, o.skirt ? sk : o.legs); D.R(1 + b, 2 + b, 19 + d / 2, 26, o.skirt ? sk : o.legs);
  D.H(-2 + a, a, 27, "K"); D.H(1 + b, 3 + b, 27, "K");
  D.R(-3, 2, 9 + d, 18 + d / 2, top);
  if (o.skirt) { D.R(-3, 2, 18, 21, o.legs); D.R(-4, 3, 22, 23, o.legs); }
  if (cold) { D.H(-3, -1, 9 + d, "W"); D.H(-1, -1, 10 + d, "y"); }
  for (let y = 3 + d; y <= 7 + d; y++) D.H(-2, 2, y, sk);
  D.H(-1, 1, 8 + d, sk); D.H(-2, 2, 2 + d, o.hair); D.H(-3, 2, 3 + d, o.hair); D.R(-3, -3, 4 + d, 6 + d, o.hair);
  if (o.bun && !wet) D.R(-5, -4, 6, 8, o.hair);
  D.P(-1, 5 + d, "K"); D.P(1, 5 + d, "K"); D.P(1, 7 + d, "M");
  if (o.long && !wet) D.R(-4, -3, 3, 11, o.hair); // loose to the shoulders
  if (o.plait && !wet) { D.R(-4, -4, 4, 13, o.hair); D.R(-5, -5, 8, 12, o.hair); D.H(-5, -4, 14, "R"); D.H(-5, -4, 15, o.hair); }
  if (wet) { D.H(-3, 2, 1 + d, o.coat); D.H(-4, 2, 2 + d, o.coat); D.R(-4, -3, 3 + d, 9 + d, o.coat); D.H(3, 3, 2 + d, o.coat); if (o.long || o.plait) { D.R(2, 2, 8, 13, o.hair); D.P(2, 12, o.plait ? "R" : o.hair); } }
  if (o.antennae) { const t = bent ? -2 : 0; D.H(-3, 2, wet ? 1 : 2, "K"); D.Ln(-2, 1, -3 + t, 0, "K"); D.Ln(1, 1, 2 + t, 0, "K"); D.R(-4 + t, -3 + t, 0, 1, "Y"); D.R(2 + t, 3 + t, 0, 1, "Y"); }
  if (o.bag) { D.Ln(-1, 10, -4, 16, "D"); D.R(-6, -3, 16, 19, "D"); D.H(-6, -3, 16, "l"); }
  const sleeve = top, hand = cold ? "m" : sk;
  const to = (x0, y0, x1, y1) => { D.Ln(x0, y0, x1, y1, sleeve); if (hot) D.Ln(Math.round((x0 + x1) / 2), Math.round((y0 + y1) / 2), x1, y1, sk); D.R(x1, x1 + 1, y1, y1 + 1, hand); };
  const y0 = 10 + d;
  if (arm === "swing") to(0, y0, (f === 0 ? 2 : f === 2 ? -2 : 0), 17 + d / 2);
  else if (arm === "clap0") { to(1, y0 + 1, 6, 9); to(0, y0 + 2, 6, 15); }
  else if (arm === "clap1") {
    to(1, y0 + 1, 5, 11); to(0, y0 + 2, 5, 13);
    for (const [x, y] of CLAPS) D.P(x, y, "q");
  } else if (arm === "reach") { to(-2, y0 + 1, -7, 18); to(0, y0, 1, 17); }
  else if (arm === "drum0" || arm === "drum1") {
    // a drum on a strap: a white skin on a red barrel, two sticks, one up and one on the skin
    D.Ln(-3, 14, 2, 18, "R");
    D.H(3, 7, 17, "W"); D.H(2, 8, 18, "W"); D.R(2, 8, 19, 23, "R"); D.H(2, 8, 19, "q"); D.H(2, 8, 23, "q"); for (const x of [3, 5, 7]) D.P(x, 21, "W");
    const up = arm === "drum1";
    to(0, y0, up ? 3 : 2, up ? 12 : 15); D.Ln(up ? 5 : 4, up ? 11 : 16, up ? 7 : 6, up ? 8 : 17, "l");
    to(1, y0, 6, up ? 14 : 11); D.Ln(up ? 7 : 8, up ? 15 : 10, up ? 7 : 9, up ? 17 : 7, "l");
  } else if (arm === "bugle") { D.H(2, 6, 11, "q"); D.H(3, 5, 13, "q"); D.P(3, 12, "q"); D.R(6, 7, 10, 12, "q"); D.R(8, 9, 8, 14, "q"); to(0, y0, 4, 12); }
  else if (arm === "bag") to(0, y0, -4, 15);
  else if (arm === "down") to(0, y0, 1, 17);
  else if (arm === "brow") { to(0, y0, 5, 9); to(5, 9, 3, 4); }
  return out(g);
};
const TEACHER = { top: "W", coat: "I", legs: "N", skirt: true, hair: "H", skin: "S", bun: true };
const MUM = { top: "V", coat: "C", legs: "m", skirt: true, plait: true, hair: "H", skin: "T" };
const ANT = { top: "m", coat: "J", legs: "m", skirt: true, long: true, hair: "H", skin: "S", antennae: true, bag: true };
const DRUM = { top: "W", coat: "J", legs: "K", hair: "H", skin: "U", pupil: true };
const BUGLE = { top: "W", coat: "I", legs: "K", hair: "H", skin: "T", pupil: true };

// A picture of several: each figure's own rows stamped side by side on one grid.
const put = (g, rows, dx) => rows.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] !== ".") px(g, x + dx, y, r[x]); });
const together = (w, parts, draw) => {
  const g = grid(w, FH);
  for (const [rows, dx] of parts) put(g, rows, dx);
  if (draw) draw(penAt(g, 0), g);
  return out(g);
};
const walkOf = (fn) => [0, 1, 2, 3].map(fn);
// Sheets of the children. 0-3 walk, 4 stand, 5 6 a wave, 7 the bump, 8-11 walking turned round, 12-15 waving as it walks turned round.
const beeSheet = (v) => {
  const w = (p) => childFrame("bee", v, { flower: true, ...p });
  const fwd = [...walkOf((f) => w({ f })), w({}), w({ arm: "wave0" }), w({ arm: "wave1" }), w({ lean: 2 })];
  return [...fwd, ...walkOf((f) => mirror(w({ f }))), ...walkOf((f) => mirror(w({ f, arm: f % 2 ? "wave1" : "wave0" })))];
};
const ladySheet = (v) => { const w = (p) => childFrame("lady", v, { flower: "back", ...p }); return [...walkOf((f) => w({ f })), w({}), w({ arm: "wave0" }), w({ arm: "wave1" }), w({ lean: 3 }), w({ lean: -2 })]; };
// 0-3 walk, 4 stand, 5 wings up, 6 wings down, 7 bumped, 8 turned side-on, 9 from behind, 10 side-on the other way,
// 11-14 walking home with the wings askew and a paper flower waved.
const flySheet = (v, held = false) => {
  const w = (p) => childFrame("butterfly", v, { held, ...p });
  return [...walkOf((f) => w({ f })), w({}), w({ arm: "flap0" }), w({ arm: "flap1" }), w({ lean: -2 }),
    w({ view: "side" }), w({ view: "back" }), mirror(w({ view: "side" })),
    ...walkOf((f) => w({ f, askew: true, flower: true, arm: f % 2 ? "wave0" : "wave1" }))];
};
// 0-3 walk, 4 stand, 5 sitting on the kerb, 6 7 as 4 5 with the petals blown the other way (in the wind).
const flowerSheet = (v, bare = false) => { const w = (p) => childFrame("flower", v, { bare, ...p }); return [...walkOf((f) => w({ f, blow: f % 2 })), w({}), w({ sit: true }), w({ blow: true }), w({ sit: true, blow: true })]; };
const teacherSheet = (v) => { const w = (f, arm) => mirror(grownFrame(TEACHER, v, { f, arm })); return [w(0, "clap0"), w(1, "clap1"), w(2, "clap0"), w(3, "clap1"), w(null, "clap0"), w(null, "clap1"), w(null, "down"), w(null, "brow")]; }; // 4 5 clapping where she stands, 6 at rest, 7 a hand over her eyes
const drumSheet = (v) => [...walkOf((f) => grownFrame(DRUM, v, { f, arm: f % 2 ? "drum1" : "drum0" })), grownFrame(DRUM, v, { arm: "drum0" })];
const bugleSheet = (v) => [...walkOf((f) => grownFrame(BUGLE, v, { f, arm: "bugle" })), grownFrame(BUGLE, v, { arm: "bugle" })];
// The mother with the antennae ahead of the butterfly. In the wind she walks before her and holds her by the hand.
const TOW_W = 38, TOW_NEAR = 4; // in the wind she is so much closer: two arms' length and no more
const towSheet = (v) => {
  const wind = v === "wind", fly = flySheet(v, wind);
  const one = (f, k, mum, dx = 0) => together(TOW_W, [[fly[k], dx], [grownFrame(ANT, v, { f, arm: mum }), TOW_W - AW - (wind ? TOW_NEAR : 0)]], wind ? (D) => {
    const s = SKIN.butterfly;
    D.Ln(12 + dx, 18, 16, 19, "L"); D.Ln(12 + dx, 19, 16, 20, "L"); D.R(17, 18, 19, 20, s); // her hand in the mother's
    D.R(18, 19, 18, 19, ANT.skin);
  } : null);
  const m = wind ? "reach" : "swing";
  return [...walkOf((f) => one(f, f, m)), one(null, 4, m), one(null, 5, m), one(null, 6, m), one(null, 5, m, wind ? 1 : 3)];
};
// The chick (behind) holding a mother's hand. 0-3 walk, 4 stand, 5 6 walking with the shell slipped, 7 8 her hand on the
// slipped shell, 9 10 hitched up, 11 12 the chick taps its dry shell (all of these walking), 13 leaning on her leg.
const PAIR_W = 34, PAIR_MUM = PAIR_W - AW;
const pairSheet = (v) => {
  const one = (f, o = {}) => {
    const chick = childFrame("chick", v, { f, slip: o.slip, arm: o.tap || "down", lean: o.lean ? -2 : 0 });
    const mum = [grownFrame(MUM, v, { f, arm: "none" }), PAIR_MUM];
    return together(PAIR_W, o.lean ? [mum, [chick, 3]] : [[chick, 0], mum], (D) => {
      const sleeve = v === "rain" || v === "storm" || v === "snow" ? MUM.coat : MUM.top, hand = v === "snow" ? "m" : MUM.skin;
      const sx = PAIR_MUM + 7, kid = SKIN.chick;
      if (o.hitch) { D.Ln(sx, 10, 22, 14, sleeve); D.Ln(22, 14, 17, o.slip ? 23 : 20, sleeve); D.Ln(sx, 11, 22, 15, sleeve); D.Ln(23, 14, 18, o.slip ? 23 : 20, sleeve); D.R(15, 16, o.slip ? 23 : 20, o.slip ? 24 : 21, hand); }
      else if (o.lean) { D.Ln(sx + 1, 10, sx + 2, 17, sleeve); D.R(sx + 2, sx + 3, 17, 18, hand); }
      else { D.Ln(sx, 10, 21, 18, sleeve); D.R(19, 20, 18, 19, hand); D.Ln(15, 19, 17, 19, "Y"); D.R(18, 19, 19, 20, v === "snow" ? "m" : kid); }
    });
  };
  const two = (o) => [one(0, o), one(2, o)];
  return [...walkOf((f) => one(f)), one(null), ...two({ slip: true }), ...two({ slip: true, hitch: true }), ...two({ hitch: true }), one(0, { tap: "point" }), one(2, { tap: "tap" }), one(null, { lean: true })];
};
// The pause: the mother with the antennae gives the bee water. 0-3 walking (bee ahead), 4 the bee turned to her, her
// hand in the bag, 5 the bottle on its way, 6 7 the bottle at its mouth. `chick`: on a narrow card it is the
// chick's own mother, as in the parade, with the chick leaning on her other side.
// The bottle, its mouth at (x, y), its body up and to the left of it; its cap on until it is at a mouth.
const bottle = (D, x, y, cap) => { D.R(x - 6, x - 3, y - 3, y - 1, "v"); D.R(x - 5, x - 2, y - 2, y, "v"); D.H(x - 5, x - 4, y - 2, "W"); D.P(x - 1, y, "v"); D.P(x, y, cap ? "R" : "W"); };
const sipSheet = (v, chick) => {
  const dx = chick ? 15 : 0, W = dx + 35, who = chick ? { ...MUM, bag: true } : ANT;
  const kid = chick ? childFrame("chick", v, { lean: -2 }) : null, kidWalk = chick ? walkOf((f) => childFrame("chick", v, { f })) : null;
  const bee = (f, turned) => { const r = childFrame("bee", v, { f }); return turned ? mirror(r) : r; };
  const one = (f, k) => {
    const parts = [];
    if (chick && f != null) parts.push([kidWalk[f], 0]);
    parts.push([grownFrame(who, v, { f, arm: f == null ? "none" : "swing" }), dx], [bee(f, f == null), dx + (f == null ? 13 : 14)]);
    if (chick && f == null) parts.push([kid, -2]); // it leans against her side
    return together(W, parts, (D) => {
      if (f != null) return;
      const sleeve = v === "rain" || v === "storm" || v === "snow" ? who.coat : who.top, hand = v === "snow" ? "m" : who.skin;
      if (k === 0) { D.Ln(dx + 8, 10, dx + 4, 16, sleeve); D.R(dx + 3, dx + 4, 16, 17, hand); return; }
      const bx = dx + (k === 1 ? 15 : 19), by = k === 1 ? 17 : k === 2 ? 14 : 13; // the bottle's mouth; the bee's is beside (dx + 19, 14)
      bottle(D, bx, by, k === 1); D.Ln(dx + 9, 10, dx + 10, 14, sleeve); D.Ln(dx + 10, 14, bx - 5, by + 1, sleeve); D.R(bx - 5, bx - 4, by, by + 1, hand);
    });
  };
  return [...walkOf((f) => one(f)), one(null, 0), one(null, 1), one(null, 2), one(null, 3)];
};
// The watchers, facing right as drawn: a grandfather behind a pram with the baby in it. 0-3 walk pushing, 4 stand,
// 5 6 clapping, 7 the baby's fist up, 8 clapping with the fist.
const watchSheet = (v) => {
  const o = { top: "B", coat: "J", legs: "h", hair: "A", skin: "T" };
  const one = (f, clap, fist) => {
    const man = grownFrame(o, v, { f, arm: "none" }), W = 32;
    return together(W, [[man, 0]], (D) => {
      const sleeve = v === "rain" || v === "storm" || v === "snow" ? o.coat : o.top;
      // the pram: its body, two wheels, the hood at the far end, the baby sitting up
      D.R(18, 29, 19, 23, "V"); D.H(19, 28, 24, "V"); D.Ln(18, 19, 15, 15, "K");
      for (const x of [19, 26]) { D.R(x, x + 2, 25, 27, "K"); D.P(x + 1, 26, "Z"); }
      D.R(22, 25, 14, 18, "U"); D.H(22, 25, 13, "H"); D.P(22, 16, "K"); D.P(24, 16, "K"); D.P(23, 17, "M"); D.R(22, 25, 18, 19, "W");
      D.R(27, 30, 13, 19, "C"); D.R(25, 29, 11, 13, "C");
      if (v === "rain" || v === "storm") { D.R(20, 30, 9, 11, "C"); D.R(20, 21, 12, 13, "C"); D.R(27, 30, 12, 13, "C"); }
      if (fist) { D.Ln(21, 18, 20, 14, "U"); D.R(19, 20, 12, 13, "U"); } else { D.R(20, 21, 18, 19, "U"); }
      if (clap) {
        const gap = clap === 1 ? 3 : 0;
        D.Ln(9, 10, 13, 12 - gap, sleeve); D.Ln(9, 11, 13, 13 + gap, sleeve); D.R(13, 14, 11 - gap, 12 - gap, o.skin); D.R(13, 14, 13 + gap, 14 + gap, o.skin);
        if (!gap) for (const [x, y] of [[15, 9], [16, 8], [17, 12], [16, 16]]) D.P(x, y, "q");
      } else { D.Ln(9, 10, 12, 14, sleeve); D.Ln(12, 14, 15, 15, sleeve); D.R(15, 16, 15, 16, o.skin); }
    });
  };
  return [...walkOf((f) => one(f, 0, false)), one(null, 0, false), one(null, 1, false), one(null, 2, false), one(null, 0, true), one(null, 2, true)];
};
// Dawn: the mother and the chick at the door. 0-3 walking out (she carries the shell), 4 the shell over its head,
// 5 coming down over its face, 6 at its chest, 7 round its middle, 8 arms down and the hood in her hands, 9 the hood on,
// 10 her hand at the beak, 11 done, 12-15 walking off hand in hand.
const shellOn = (D, x, y) => {
  D.R(x - 7, x + 6, y + 2, y + 5, "W"); D.H(x - 5, x + 4, y + 6, "Z");
  for (const k of [-7, -4, -1, 2, 5]) { D.H(x + k, x + k + 1, y + 1, "W"); D.P(x + k, y, "W"); }
};
const DRESS_W = 32, KID = 21;
const dressSheet = (v) => {
  const storm = v === "storm", one = (f, step, o = {}) => {
    const mum = grownFrame(MUM, v, { f: step, arm: "none" });
    const g = grid(DRESS_W, FH), D = penAt(g, 0), K = penAt(g, KID), sk = SKIN.chick;
    put(g, mum, -2);
    // the child without its shell
    childLegs(K, step, sk);
    K.R(-5, 4, 17, 22, "Y"); K.R(-6, 5, 19, 20, "Y");
    if (storm) K.R(-4, 3, 17, 22, "B");
    childHead(K, sk);
    if (o.hood === "on") { K.H(-3, 2, 7, "Y"); K.H(-5, 3, 8, "Y"); K.H(-5, 4, 9, "Y"); K.H(-5, 4, 10, "Y"); K.R(-5, -4, 11, 16, "Y"); K.R(3, 4, 11, 12, "Y"); K.H(-4, 2, 16, "Y"); K.R(2, 5, 9, 10, "O"); K.P(-2, 8, "K"); }
    if (o.up) { childArm(K, -5, -8, 8, "Y", sk); childArm(K, 4, 7, 8, "Y", sk); } else { childArm(K, -5, -6, 20, "Y", sk); childArm(K, 3, 4, 20, "Y", sk); }
    if (o.shell != null) shellOn(D, o.held ? KID - 13 : KID, o.shell);
    const sleeve = v === "rain" || storm || v === "snow" ? MUM.coat : MUM.top;
    const arm = (x, y) => { D.Ln(6, 10, x, y, sleeve); D.R(x, x + 1, y, y + 1, MUM.skin); };
    if (o.hands) for (const [x, y] of o.hands) arm(x, y);
    if (o.hood === "held") { D.R(11, 15, 9, 12, "Y"); D.R(14, 16, 11, 12, "O"); arm(11, 12); }
    return out(g);
  };
  const h = (y) => [[KID - 9, y], [KID - 9, y + 3]];
  return [...walkOf((f) => one(f, f, { held: true, shell: 16, hands: [[5, 17], [7, 18]] })),
    one(4, null, { up: true, shell: 2, hands: h(4) }), one(5, null, { up: true, shell: 9, hands: h(11) }), one(6, null, { up: true, shell: 15, hands: h(16) }),
    one(7, null, { up: true, shell: 19, hands: h(19) }), one(8, null, { shell: 19, hood: "held" }), one(9, null, { shell: 19, hood: "on", hands: [[KID - 7, 11]] }),
    one(10, null, { shell: 19, hood: "on", hands: [[KID - 1, 7]] }), one(11, null, { shell: 19, hood: "on", hands: [[9, 17]] }),
    ...walkOf((f) => one(f, f, { shell: 19, hood: "on", hands: [[KID - 8, 18]] }))];
};
// The way home, 0-3 walking: the chick asleep on her front shoulder, its cheek at her neck, hood off; the eggshell under her other arm.
const HOME_W = 35;
const homeSheet = (v) => walkOf((f) => {
  const g = grid(HOME_W, FH), D = penAt(g, 0), sk = SKIN.chick, coat = v === "storm" ? "B" : "Y", k = f % 2;
  put(g, grownFrame({ ...ANT, bag: false }, v, { f, arm: "none" }), 9);
  const sleeve = v === "rain" || v === "storm" || v === "snow" ? ANT.coat : ANT.top, hand = v === "snow" ? "m" : ANT.skin;
  // the shell upright on her hip, her arm round it and her hand under its front
  shellOn(D, 8, 13); D.H(3, 12, 19, "W"); D.H(5, 10, 20, "Z");
  D.Ln(15, 10, 11, 14, sleeve); D.Ln(14, 10, 10, 14, sleeve); D.Ln(10, 15, 10, 17, sleeve); D.Ln(11, 15, 11, 17, sleeve); D.R(10, 11, 18, 19, hand);
  // the child: its body against her chest, short legs hanging, the hood down its back, its head on her shoulder
  D.R(26, 27, 12, 15, "Y"); D.R(26, 27, 16, 16, "O");
  D.R(20, 21, 18, 20 + k, sk); D.R(23, 24, 18, 21 - k, sk); D.H(20, 22, 21 + k, "K"); D.H(23, 25, 22 - k, "K");
  D.R(19, 25, 11, 17, coat); D.H(20, 24, 18, coat); D.P(21, 13, "q"); D.P(24, 15, "q");
  D.H(20, 24, 4, "H"); D.H(19, 25, 5, "H"); D.R(19, 20, 6, 10, "H"); D.R(21, 25, 6, 10, sk); D.P(25, 6, "H"); D.H(20, 24, 11, sk);
  D.H(21, 22, 8, "M"); D.H(24, 25, 8, "M"); D.P(23, 10, "M");
  if (v === "rain") { D.H(20, 25, 3, "E"); D.R(27, 27, 5, 17, "E"); D.P(26, 4, "E"); D.H(20, 26, 19, "E"); }
  // her arm under it
  D.Ln(16, 11, 18, 16, sleeve); D.H(18, 23, 17, sleeve); D.R(24, 25, 16, 17, hand);
  return out(g);
});
// The hooks: the wings, the hood and the eggshell beside a door (the wall behind them is a see-through tint).
const WALL_W = 78, WALL_H = 34;
const wallArt = (used) => {
  const g = grid(WALL_W, WALL_H), D = penAt(g, 0);
  D.H(0, WALL_W - 1, 1, "D"); D.H(0, WALL_W - 1, 2, "D");
  for (const x of [62, 75]) D.R(x, x, 8, 33, "D"); D.H(62, 75, 8, "D"); D.R(63, 74, 9, 33, "l"); D.R(69, 69, 10, 33, "D"); D.P(64, 22, "q");
  for (const x of [11, 31, 48]) D.R(x, x + 1, 5, 7, "K");
  // the wings, on their straps
  const lobes = [[10, 2, 4], [11, 1, 6], [12, 1, 8], [13, 1, 9], [14, 2, 9], [15, 3, 10], [16, 5, 10], [17, 7, 10], [18, 5, 10], [19, 4, 10], [20, 4, 9], [21, 4, 8], [22, 5, 7]];
  for (const [y, a, b] of lobes) { D.H(a, b, y, y < 18 ? "X" : "O"); D.H(23 - b, 23 - a, y, y < 18 ? "X" : "O"); }
  for (const x of [4, 18]) D.R(x, x + 1, 12, 13, "W");
  D.R(11, 12, 16, 19, "a"); D.Ln(11, 8, 9, 14, "K"); D.Ln(12, 8, 14, 14, "K");
  // the chick's hood, hanging slack: its beak on the crown, and under it the opening for the face, dark and open at the bottom
  const P = penAt(g, 5);
  P.H(25, 27, 7, "Y"); P.H(23, 29, 8, "Y"); P.R(22, 30, 9, 16, "Y"); P.R(21, 23, 17, 19, "Y"); P.R(29, 31, 17, 18, "Y"); P.R(30, 31, 19, 20, "Y"); P.H(21, 22, 20, "Y");
  P.P(24, 9, "K"); P.P(28, 9, "K"); P.H(25, 27, 10, "O"); P.P(26, 11, "O");
  P.H(25, 27, 13, "H"); P.R(24, 28, 14, 18, "H"); P.R(23, 23, 15, 19, "q"); P.R(29, 29, 15, 18, "q");
  // half an eggshell on its hook: a zigzag rim over a round bottom; used: a tooth gone, a crack
  const S = penAt(g, 40);
  S.R(8, 9, 8, 14, "K");
  for (let x = 0; x < 17; x++) { const up = used && x < 4 ? 0 : [0, 1, 3, 1][x % 4]; S.R(x, x, 14 - up, 19, "W"); }
  S.H(0, 16, 20, "W"); S.H(1, 15, 21, "W"); S.H(2, 14, 22, "W"); S.H(3, 13, 23, "W"); S.H(5, 11, 24, "Z"); S.P(13, 23, "Z"); S.P(14, 22, "Z"); S.P(15, 21, "Z");
  if (used) {
    S.H(1, 2, 14, "."); S.Ln(2, 16, 5, 17, "K"); S.Ln(5, 17, 4, 19, "K"); S.Ln(4, 19, 7, 20, "K"); // the dent
    S.Ln(13, 15, 16, 9, "F"); S.Ln(14, 15, 17, 9, "F"); S.R(15, 18, 4, 8, "R"); S.R(14, 19, 5, 7, "R"); S.R(16, 17, 5, 6, "Y");
  }
  return out(g);
};
// The door at dawn: 0 shut, 1 open.
const doorArt = (open) => {
  const g = grid(18, 29), D = penAt(g, 0);
  D.R(0, 17, 0, 28, "D"); D.R(2, 15, 2, 28, open ? "a" : "l");
  if (open) D.R(2, 4, 2, 28, "l"); else { D.P(13, 15, "q"); for (const x of [6, 11]) D.R(x, x, 3, 28, "D"); }
  return out(g);
};
const mothArt = (up) => {
  const g = grid(9, 6), D = penAt(g, 4);
  D.R(0, 0, 2, 4, "a"); D.P(-1, 1, "a"); D.P(1, 1, "a");
  for (const s of [-1, 1]) for (const [y, n] of up ? [[1, 3], [2, 3], [3, 2]] : [[3, 3], [4, 3], [5, 2]]) D.H(s < 0 ? -n : 1, s < 0 ? -1 : n, y, y === 3 ? "Z" : "W");
  return out(g);
};
// The fog the file comes out of is soft: an empty little actor with a ragged glow of its own.
const FOG = "radial-gradient(ellipse at 40% 70%, rgba(232,238,244,0.85), rgba(232,238,244,0.5) 45%, rgba(232,238,244,0) 70%)";
// her marks alone, on the teacher's own frame grid and in step with her, before she can be seen herself
const clapsArt = () => { const g = grid(AW, FH), D = penAt(g, 8); for (const [x, y] of CLAPS) D.P(x, y, "q"); return mirror(out(g)); };
const breathArt = () => { const g = grid(5, 3), D = penAt(g, 0); D.H(1, 3, 0, "E"); D.H(0, 4, 1, "g"); D.P(0, 1, "E"); D.P(4, 1, "E"); D.H(1, 3, 2, "E"); return [g.map((r) => r.join(""))]; };

const LOOKS_V = ["dry", "hot", "wind", "snow", "rain", "storm"];
const MAKE = {
  teacher: teacherSheet, bee: beeSheet, butterfly: flySheet, tow: towSheet, lady: ladySheet, flower: flowerSheet,
  pair: pairSheet, sip: (v) => sipSheet(v, false), trio: (v) => sipSheet(v, true), drum: drumSheet, bugle: bugleSheet, watch: watchSheet, dress: dressSheet, home: homeSheet,
};
const art = (frames, o) => ({ frames, pal: DP_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(MAKE).flatMap(([n, f]) => LOOKS_V.map((v) => [`${n}_${v}`, art(f(v))]))),
  flower_frost: art(flowerSheet("snow", true)), // cold under a sky without snow: the coat, and clean petals
  wall: art([wallArt(false), wallArt(true)]), door: art([doorArt(false), doorArt(true)]), moth: art([mothArt(false), mothArt(true)]),
  fog: art([["..", ".."]], { ring: false }), claps: art([0, 1, 0, 1].map((k) => (k ? clapsArt() : out(grid(AW, FH))))), breath: art(breathArt(), { ring: false }),
};
const sprites = lazyArt(ART);
// Frames by name.
const F = {
  stand: 4, wave: [5, 6], backWalk: 8, backWave: 12,
  flap: [5, 6], bump: 7, side: 8, back: 9, sideL: 10, askew: 11, stumble: 7, rock: 8, sit: 5, blown: 6, blownSit: 7,
  slip: 5, hitchLow: 7, hitch: 9, tap: 11, lean: 13, bag: 4, lift: 5, drink: [6, 7], rest: 6, brow: 7,
  clap: [5, 6], fist: 7, clapFist: 8, off: 12,
};
// How far a sheet's drawing reaches left and right of its middle, in px.
const reachOf = (frames) => {
  let l = 1e9, r = 0;
  for (const f of frames) for (const row of f) for (let x = 0; x < row.length; x++) if (row[x] !== ".") { l = Math.min(l, x); r = Math.max(r, x + 1); }
  const mid = frames[0][0].length / 2;
  return { l: (mid - l) * 2 + 2, r: (r - mid) * 2 + 2 };
};
const REACH = Object.fromEntries(Object.keys(MAKE).map((n) => [n, reachOf(LOOKS_V.flatMap((v) => ART[`${n}_${v}`].frames))]));
// In a storm's pause the wings are under the coats: only as far as the poses of that scene reach.
const HUDDLED = { teacher: [0, 1, 2, 3, 4, 5, 6, 7], sip: [0, 1, 2, 3, 4, 5, 6, 7], trio: [0, 1, 2, 3, 4, 5, 6, 7], butterfly: [0, 1, 2, 3, 4], lady: [0, 1, 2, 3, 4], flower: [0, 1, 2, 3, 4, 5], pair: [0, 1, 2, 3, 4, 13] };
const HUDDLE = Object.fromEntries(Object.entries(HUDDLED).map(([n, k]) => [n, reachOf(k.map((i) => ART[`${n}_storm`].frames[i]))]));

// ---- the story's choices (pure; the unit tests check it)
function sceneOf(ctx) {
  if (smallHours(ctx)) return ["hook"];
  if (ctx.phase === "dawn") return ["dress"];
  if (ctx.phase === "morning") return ["parade", "pause"];
  if (ctx.phase === "afternoon") return ["home"];
  return ["hook"];
}
function planOf(ctx) {
  const f = ctx.family, t = ctx.temperature;
  const cold = f === "snow" || ctx.band === "freezing" || (Number.isFinite(t) && t <= 3);
  const look = f === "storm" ? "storm" : f === "rain" ? "rain" : windOf(ctx) === 2 ? "wind" : cold ? "snow" : ctx.band === "hot" || (Number.isFinite(t) && t >= 28) ? "hot" : "dry";
  return { list: sceneOf(ctx), look, cold, snowing: f === "snow", fog: f === "fog", speed: f === "storm" ? 84 : 46, pace: f === "storm" ? 0.62 : 1, used: !smallHours(ctx) && (ctx.phase === "dusk" || ctx.phase === "night") };
}
// Who walks on a card w px wide, from the front (pure): on a narrow one three children and one mother.
const narrowCard = (w) => w <= 280;
function fileFor(scene, w, look, edge) {
  const narrow = !edge && narrowCard(w);
  if (scene === "pause") return narrow ? ["trio", "butterfly"] : ["teacher", "sip", "butterfly", "lady", "flower", "pair"];
  if (narrow) return ["bee", "butterfly", "pair"];
  return ["teacher", "bee", "tow", "lady", "flower", "pair"];
}
// Where each of them stands, as px behind the front one's middle, one clear body width of its own apart.
function spacing(list, gap = 0, R = REACH) {
  const at = [0];
  for (let i = 1; i < list.length; i++) at.push(at[i - 1] + R[list[i - 1]].l + R[list[i]].r + gap - 4 + (list[i - 1] === "lady" && R === REACH ? 6 : 0)); // her paper flower clear of the petals
  return at;
}
// In a storm's pause they move up to each other, shoulder to shoulder: the teacher right up to the bee, the rest a little.
const huddle = (list) => { let d = 0; return spacing(list, -2, HUDDLE).map((v, i) => v - (d += !i ? 0 : list[i - 1] === "teacher" ? 12 : 5)); };
// The parade on a card w px wide, in px from the card's left: where the front one stops while the butterfly flaps, where
// the watchers stand (beside the file, never where it stops), and the slow stretch after the stop, in which the chick's
// shell slips and the bee looks back.
function stageOn(w, look, edge, fog) {
  const list = fileFor("parade", w, look, edge), at = spacing(list, 3), last = list.length - 1, narrow = list[0] === "bee";
  const head = REACH[list[0]].r, len = head + at[last] + REACH[list[last]].l;
  const wide = !edge && w >= 320 && look !== "storm", band = wide && !fog, watch = wide;
  const meet = Math.min(w - head - (watch ? REACH.watch.l + REACH.watch.r + 4 : 0), len - head + 24);
  const stop = narrow ? Math.round(w * 0.62) : meet - 60;
  const beats = narrow ? { slip: 300, low: 1100, hitch: 1900, tap: 2700, bee: 800, wave: 1600, ms: 3800 } : { slip: 700, low: 1700, hitch: 2600, tap: 3500, bee: 2200, wave: 3400, ms: 5500 };
  const slow = Math.max(8, Math.min(22, ((w - REACH.bee.r - (stop - at[list.indexOf("bee")])) * 1000) / beats.ms));
  return { list, at, len, stop, band, watch, watchAt: watch ? meet + head + 4 + REACH.watch.r : null, slow, beats };
}

// ---- the show
const place = (run) => {
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 60), spot = { w: 160, up: 66 };
  let pool = blankFirst(upperCards(cards, 320, 0.92), spot);
  if (!pool.length) pool = blankFirst(upperCards(cards, 180, 0.92), spot);
  const st = run.dp || (run.dp = { els: new Set() });
  return keepChoice(pool, st.els, 1, (c) => pool.some((k) => k.el === c.el), spot)[0] || null;
};
// the self-test's actor, its name written out for the conformance check
const SELF = { name: "bee" };
// Breath in the cold: a puff beside each mouth, [its middle from the sheet's middle, from the top, the way the face looks],
// rising past the face, behind what the figure holds or wears. It is the figure's own, so it keeps ahead of a walker. cx: the figure's own middle on a sheet w wide.
const grownMouth = (cx, w) => [(cx + 4 - w / 2) * 2 + 7, 15, 1], childMouth = (cx, w) => [(cx + 5 - w / 2) * 2 + 7, 29, 1];
const MOUTHS = {
  teacher: [[-15, 15, -1]], bee: [childMouth(11, CW)], butterfly: [childMouth(11, CW)], lady: [childMouth(11, CW)], flower: [childMouth(11, CW)],
  pair: [childMouth(11, PAIR_W), grownMouth(PAIR_MUM + 8, PAIR_W)], drum: [], bugle: [], tow: [childMouth(11, TOW_W), grownMouth(TOW_W - AW + 8, TOW_W)],
  sip: [grownMouth(8, 35)], trio: [grownMouth(23, 50)], watch: [grownMouth(8, 32)], dress: [grownMouth(6, DRESS_W)], home: [[27, 19, 1]],
};
// Is there room for a puff that starts at x and drifts to the side `to` (-1 or 1)? Not where somebody stands close: it would lie on a neighbour.
// A grown-up's (`high`) rises over the children's heads, but not over a flower held up by one who has turned round.
const GROWN = ["teacher", "drum", "bugle", "watch"];
const puffFree = (x, to, others, { storm, high } = {}) => others.every((o) => {
  const R = (storm && HUDDLE[o.who]) || REACH[o.who], near = to > 0 ? o.x - R.l : o.x + R.r;
  return !R || (o.x - x) * to < 0 || (near - x) * to > (high && !GROWN.includes(o.who) ? (o.turned ? 14 : storm ? -14 : -8) : storm ? -6 : 3);
});
function breathe(X, a, name) {
  if (!X.P.cold || X.P.indoor) return;
  a.mouths = name === "tow" && X.P.look === "wind" ? [MOUTHS.tow[0], grownMouth(TOW_W - AW - TOW_NEAR + 8, TOW_W)] : MOUTHS[name];
  let n = 0, next = performance.now() + 500 + X.C.actors.length * 170;
  follow(X.run, a.el, (p) => {
    if (!p || performance.now() < next || !shown(a.el) || !a.mouths.length) return;
    next = performance.now() + 1300;
    const [mx, my, face] = a.mouths[n++ % a.mouths.length], k = p.d * (a.turned ? -1 : 1);
    if (!puffFree(p.x + k * mx, k * face, X.C.actors.filter((o) => o !== a && REACH[o.who]), { storm: X.P.look === "storm", high: my < 20 })) return;
    const sp = X.S.breath, el = frameEl(sp, 0, Math.round(a.w / 2 + k * mx - sp.w / 2), Math.round(my - sp.h / 2), { attrs: 'data-dp="breath"' });
    el.style.zIndex = "-1";
    a.el.appendChild(el);
    X.run.fx(el, [{ transform: "translate(0px,0px)", opacity: 1 }, { transform: `translate(${k * face * 3}px,-14px)`, opacity: 0 }], { duration: 900, fill: "forwards" });
    X.run.later(920, () => el.remove());
  });
}
// What of a figure is past the ends of the card is not drawn: they walk on at one end and off at the other. Everybody who
// walks is in a layer as wide as the card (from the door's opening on, at dawn).
function within(X, l, r) {
  const el = document.createElement("div");
  el.dataset.dp = "card";
  el.style.cssText = `position:absolute;inset:0;clip-path:inset(0 ${Math.max(0, innerWidth - r)}px 0 ${Math.max(0, l)}px)`;
  X.run.stage.appendChild(el);
  X.cut = { l, r, el };
  X.layers.push(el);
}
function add(X, name, x, y, d = 1, cycle = CYCLE[name] || 420) {
  const frost = name === "flower" && X.P.look === "snow" && !X.P.snowing;
  const a = X.C.actor(X.S[`${name}_${frost ? "frost" : X.P.look}`], name, { cycle, speed: X.P.speed, who: name, dress: (el) => LOOKS.dress(X.run, el, X.look, { umbrella: null, sweat: false }) });
  X.C.place(a, x, y, d);
  X.C.pose(a, name === "dress" || name === "home" ? 0 : F.stand, d);
  X.cut.el.appendChild(a.el);
  breathe(X, a, name);
  return a;
}
function prop(X, sp, name, x, y, o = 1) {
  const a = X.C.actor(sp, name);
  X.C.place(a, x, y, 1);
  a.el.style.opacity = String(o);
  return a;
}
const comeInto = (X, a, ms = 450, delay = 0) => { X.run.later(delay, () => { if (!X.C.halted) { a.el.style.opacity = "1"; X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: ms }); } }); };
const fadeNode = (X, el, ms = 400) => X.C.move(el, [{ opacity: 1 }, { opacity: 0 }], ms);
// Walk to x; steps: how long a step takes, against its own.
async function go(X, a, x, speed = X.P.speed, steps = 1) {
  const own = a.cycle;
  a.v = speed;
  a.cycle = own * steps;
  const walked = X.C.walk(a, X.L, x, speed);
  a.cycle = own;
  const ok = await walked;
  a.v = 0;
  return ok;
}
const offX = (X, name) => X.cut.r + REACH[name].l + 2; // out of sight past the end
const walkOff = (X, a) => go(X, a, offX(X, a.who), X.P.speed, X.P.pace);
// A part of a scene played beside the others; all: every one of them over.
const job = (f) => safe(async () => { await f(); return true; });
const all = async (jobs) => $((await Promise.all(jobs)).every(Boolean));
// Poses in turn for ms.
const play = (X, a, frames, ms, every = 350) => X.C.hold([[a, frames, a.d]], ms, every);
const CYCLE = { teacher: 460, bee: 380, butterfly: 420, tow: 420, lady: 360, flower: 450, pair: 400, watch: 500 };

// The street: the pavement with its kerb along the card's edge; in a storm the eaves of the card's house over it, and for
// the pause a closed door (at door px from the card's left). It comes with the scene and goes with it.
const KERB = (w) => `<div data-dp="kerb" style="position:absolute;left:0;bottom:0;width:${w}px;height:8px;background:repeating-linear-gradient(90deg,transparent 0 30px,#6f6c66 30px 32px) 0 4px/100% 4px no-repeat,linear-gradient(#c3bfb4 0 4px,#99958b 4px 8px)"></div>`;
function street(X, door = null) {
  const { run, S, P, edge, y } = X, storm = P.look === "storm" && !edge;
  if (edge) {
    const a = prop(X, S.fog, "kerb", Math.round(innerWidth / 2), y, 0);
    a.el.insertAdjacentHTML("beforeend", `<div style="position:absolute;left:${Math.round(a.w / 2 - innerWidth / 2)}px;bottom:0">${KERB(innerWidth)}</div>`);
    run.stage.insertBefore(a.el, X.cut.el); // they walk on it, not behind it
    comeInto(X, a, 500);
    return () => fadeNode(X, a.el);
  }
  const d = run.decorate({
    id: "dp-street", zone: "top", h: storm ? 68 : 8, inset: 0, sink: 2,
    data: { el: X.card.el },
    pick: (cards, me) => cards.filter((c) => c.el === me.data.el),
    draw: (box) => {
      const div = (t, h, c, more = "") => `<div ${more} style="position:absolute;left:0;top:${t}px;width:${box.w}px;height:${h}px;background:${c}"></div>`;
      box.el.innerHTML = (storm ? div(10, box.h - 10, "rgba(150,120,95,0.16)") + div(2, 5, "#8a4a32", "data-eaves") + div(7, 3, "#5d3020") : "") + KERB(box.w) +
        (storm && door != null ? frameHtml(S.door, 0, door, box.h - S.door.h, { attrs: "data-door" }) : "");
    },
    grow: (box) => fadeIn(box, 500), leave: fadeOut,
  });
  return () => { DECOR.remove(d, true); return X.C.wait(450); };
}

async function parade(X) {
  const { C, P, card, edge, y, cut } = X, w = card.width, S = stageOn(w, P.look, edge, P.fog), speed = P.speed;
  const lx = (v) => Math.round(card.l + v), names = S.list, storm = P.look === "storm", wind = P.look === "wind", B = S.beats;
  const gone = street(X), jobs = [], M = {};
  const x0 = cut.l - REACH[names[0]].r - 2, BUMP = 16, LAG = !storm && names.includes("lady") ? 24 : 0;
  // the grandfather pushes the pram to his place on the pavement, before anybody comes
  let watch = null;
  if (S.watch) {
    watch = add(X, "watch", cut.r + REACH.watch.r + 2, y - 6, -1);
    jobs.push(job(() => $(go(X, watch, lx(S.watchAt)))));
  }
  // the drum and the bugle go ahead, and on along the street without a stop
  let wait = 300;
  if (S.band) {
    const gap = REACH.drum.l + REACH.bugle.r, back = REACH.bugle.l + REACH.teacher.r + 14;
    const drum = add(X, "drum", cut.l - REACH.drum.r - 2, y), bugle = add(X, "bugle", drum.x - gap, y);
    for (const a of [drum, bugle]) jobs.push(job(async () => { await $(C.wait(300)); await $(walkOff(X, a)); }));
    wait += ((x0 + back - bugle.x) / speed) * 1000;
  }
  names.forEach((name, i) => {
    const a = add(X, name, x0 - S.at[i] - (LAG && i >= names.indexOf("lady") ? LAG : 0), y);
    M[name] = a;
    a.home = lx(S.stop - S.at[i]);
  });
  const fly = M.tow || M.butterfly, { bee, pair, lady, teacher, flower } = M;
  if (storm) { // at a run under the eaves, from one end to the other
    const run1 = (a) => job(async () => { await $(C.wait(700)); await $(walkOff(X, a)); });
    names.forEach((n) => jobs.push(run1(M[n])));
    const when = (a, x) => 700 + ((lx(x) - a.x) / speed) * 1000;
    jobs.push(job(async () => {
      await $(C.wait(when(pair, 50)));
      for (const f of [F.slip, F.hitchLow, F.hitch]) { C.cycle(pair, f, 2, 260, 1); await $(C.wait(560)); }
      C.cycle(pair, 0, 4, 260, 1);
    }), job(async () => {
      await $(C.wait(when(bee, w * 0.4)));
      bee.turned = true;
      C.cycle(bee, F.backWalk, 4, 260, 1); await $(C.wait(400));
      C.cycle(bee, F.backWave, 4, 520, 1); await $(C.wait(1000));
      bee.turned = false;
      C.cycle(bee, 0, 4, 260, 1);
    }));
    await all(jobs);
    return $(gone());
  }
  if (P.fog) { // her clapping marks come out of the fog first, then she does, then the others one by one
    const fog = prop(X, X.S.fog, "fog", lx(46), y + 4, 0);
    fog.el.insertAdjacentHTML("beforeend", `<div data-dp="fog" style="position:absolute;left:-50px;top:-58px;width:110px;height:64px;background:${FOG}"></div>`);
    comeInto(X, fog, 600);
    const claps = prop(X, X.S.claps, "claps", teacher.x, y);
    claps.cycle = CYCLE.teacher;
    jobs.push(job(async () => { await $(C.wait(wait)); await $(go(X, claps, teacher.home)); }));
    for (const n of names) {
      const a = M[n], out = lx(n === "teacher" ? 62 : 34);
      a.el.style.opacity = "0";
      follow(X.run, a.el, (p) => {
        if (a.seen || p.x < out) return;
        a.seen = true;
        comeInto(X, a, 800);
        if (a === teacher) X.run.later(850, () => { claps.el.style.opacity = "0"; }); // from here the same marks are at her own hands
      });
    }
    X.fog = fog;
  }
  // 1 to 3: the file comes; the butterfly stops and flaps at the watchers, the ladybird walks into her back
  let bumped;
  const hit = new Promise((ok) => { bumped = ok; });
  const come = async (a, x = a.home) => { await $(C.wait(wait)); await $(go(X, a, x)); };
  const first = [job(async () => {
    await come(fly);
    for (let i = 0; i < 3; i++) {
      for (const f of F.flap) { C.pose(fly, f, 1); await $(C.wait(380)); }
      if (i === 0 && lady) { await Promise.race([hit, C.wait(1500)]); C.pose(fly, F.bump, 1); await $(C.wait(700)); }
    }
    C.pose(fly, F.stand, 1);
  }), job(async () => { await come(bee); await $(play(X, bee, F.wave, 2800)); C.pose(bee, F.stand, 1); }), job(() => come(pair))];
  if (lady) first.push(job(async () => {
    await come(lady, lady.home + BUMP);
    bumped();
    C.pose(lady, F.stumble, 1); await $(C.wait(600));
    C.pose(lady, F.rock, 1); await $(C.wait(350));
    await $(play(X, lady, F.wave, 1700));
    C.pose(lady, F.stand, 1);
  }));
  if (teacher) first.push(job(async () => { await come(teacher); await $(play(X, teacher, [4, 5], 3200, 230)); }));
  if (flower) first.push(job(async () => { await come(flower); if (wind) await $(play(X, flower, [F.stand, F.blown], 3000, 300)); }));
  const greet = watch && job(async () => { // 6: he claps and the baby waves a fist, until the last one is past
    await $(C.wait(wait + ((teacher.home - teacher.x) / speed) * 1000 - 600));
    while (pair.x < watch.x + 64 || pair.v) {
      await $(play(X, watch, [F.clap[0], F.clap[1], F.clap[0], F.clapFist, F.fist, F.clapFist], 1920, 320));
      if (X.past) break;
    }
    C.pose(watch, F.stand, -1);
    await $(C.wait(300));
    await $(walkOff(X, watch)); // and he pushes the pram after them
  });
  await all(first);
  // 4 and 5, all walking on slowly: the shell slips and is hitched up; the bee turns round, walks backwards and waves it on
  const dx = (S.slow * B.ms) / 1000, steps = 1.5;
  const slow = names.map((n) => job(async () => {
    if (n === "lady") { await $(C.wait((BUMP / S.slow) * 1000)); return $(go(X, lady, lady.home + dx, S.slow, steps)); }
    return $(go(X, M[n], M[n].home + dx, S.slow, steps));
  }));
  const at = (a, list) => job(async () => { let t = 0; for (const [ms, f, n, cyc] of list) { await $(C.wait(ms - t)); t = ms; a.turned = a === bee; C.cycle(a, f, n, cyc, 1); } });
  slow.push(at(pair, [[B.slip, F.slip, 2, 560], [B.low, F.hitchLow, 2, 560], [B.hitch, F.hitch, 2, 560], P.look === "rain" ? [B.tap, F.tap, 2, 700] : [B.tap, 0, 4, 600]]));
  slow.push(at(bee, [[B.bee, F.backWalk, 4, 560], [B.wave, F.backWave, 4, 640]]));
  await all(slow);
  pair.turned = bee.turned = false;
  // and on, out at the other end
  if (watch) X.run.later(((watch.x + 30 - pair.x) / speed) * 1000, () => { X.past = true; });
  const end = names.map((n) => job(() => $(walkOff(X, M[n]))));
  if (greet) end.push(greet);
  await all([...jobs, ...end]);
  if (X.fog) await $(fadeNode(X, X.fog.el));
  return $(gone());
}

async function pause(X) {
  const { C, P, card, edge, y, cut } = X, storm = P.look === "storm", list = fileFor("pause", card.width, P.look, edge), R = storm ? HUDDLE : REACH, at = spacing(list, storm ? -2 : 0, R), near = storm ? huddle(list) : at, last = list.length - 1;
  const len = R[list[0]].r + near[last] + R[list[last]].l, doorW = X.S.door.w + 4, door = storm && !edge && card.width >= len + doorW;
  const lead = R[list[last]].l + near[last] + Math.max(0, (card.width - len - (door ? doorW : 0)) / 2);
  const gone = street(X, door ? Math.round(lead + R[list[0]].r + 4) : null);
  const M = {}, x0 = cut.l - REACH[list[0]].r - 2, wind = P.look === "wind";
  list.forEach((name, i) => { M[name] = add(X, name, x0 - at[i], y); });
  await $(C.wait(700));
  await all(list.map((n, i) => job(() => $(go(X, M[n], Math.round(card.l + lead - near[i]), P.speed, P.pace)))));
  const sip = M.sip || M.trio, { teacher, flower, pair } = M;
  if (teacher) C.pose(teacher, F.rest, 1);
  C.pose(sip, F.bag, 1);
  await $(C.wait(700));
  const sit = wind ? [F.sit, F.blownSit] : [F.sit];
  const rest = [job(async () => {
    await $(C.wait(800));
    C.pose(sip, F.lift, 1);
    await $(C.wait(700));
    await $(play(X, sip, F.drink, 5200, 520));
    C.pose(sip, F.lift, 1);
    await $(C.wait(700));
    C.pose(sip, F.bag, 1);
    await $(C.wait(900));
  })];
  if (pair) C.pose(pair, F.lean, 1);
  if (flower) rest.push(job(() => $(play(X, flower, sit, 7800, 300))));
  if (teacher) rest.push(job(() => $(play(X, teacher, [F.rest, F.brow, F.brow, F.rest, F.rest], 7800, 1560))));
  await all(rest);
  // up again; she claps them on
  if (flower) C.pose(flower, F.stand, 1);
  if (pair) C.pose(pair, F.stand, 1);
  if (teacher && storm) await $(go(X, teacher, teacher.x + 12)); // a step clear of the bee
  if (teacher) await $(play(X, teacher, [4, 5], 920, 230));
  await all(list.map((n) => job(() => $(walkOff(X, M[n])))));
  return $(gone());
}

async function dress(X) {
  const { C, P, card, y } = X;
  const span = 36 + (REACH.dress.l + REACH.dress.r) + (REACH.butterfly.l + REACH.butterfly.r);
  const x0 = Math.round(card.l + Math.max(0, Math.min(40, (card.width - span) / 2)));
  const door = prop(X, X.S.door, "door", x0 + 19, y, 0);
  C.pose(door, 0, 1);
  comeInto(X, door, 400);
  await $(C.wait(900));
  C.pose(door, 1, 1);
  await $(C.wait(300));
  // they come from behind the open leaf, through the opening
  within(X, x0 + 10, X.cut.r);
  const dx = x0 + 36 + REACH.dress.l, fx = Math.min(Math.round(card.r - REACH.butterfly.r), dx + REACH.dress.r + REACH.butterfly.l + 4);
  const fly = add(X, "butterfly", X.cut.l - REACH.butterfly.r - 2, y), pair = add(X, "dress", fly.x - (fx - dx), y);
  await all([job(() => $(go(X, fly, fx))), job(() => $(go(X, pair, dx)))]);
  C.pose(door, 0, 1);
  C.pose(pair, 4, 1);
  C.pose(fly, F.stand, 1);
  // she turns on the spot to see her own wings, and cannot
  const turns = play(X, fly, [F.stand, F.side, F.back, F.sideL], 7600, 620);
  for (const [f, ms] of [[4, 1200], [5, 700], [6, 700], [7, 1200], [8, 1000], [9, 900], [10, 1300]]) { C.pose(pair, f, 1); await $(C.wait(ms)); }
  C.pose(pair, 11, 1);
  await $(turns);
  C.pose(fly, F.stand, 1);
  await $(C.wait(900));
  // and off they go, hand in hand
  const off = job(() => $(walkOff(X, pair)));
  C.cycle(pair, F.off, 4, 420, 1);
  await all([job(() => $(walkOff(X, fly))), off]);
  return $(fadeNode(X, door.el));
}

async function home(X) {
  const { C, card, y, cut } = X;
  const gap = REACH.home.r + REACH.butterfly.l + 2, x0 = cut.l - REACH.butterfly.r - 2;
  const speed = Math.max(24, Math.min(46, (card.width + gap) / 11));
  // the butterfly walks a step ahead of them, her wings askew, still waving her flower
  const fly = add(X, "butterfly", x0, y, 1, 460), mum = add(X, "home", x0 - gap, y, 1, 520);
  const off = [fly, mum].map((a) => job(() => $(go(X, a, offX(X, a.who), speed))));
  C.cycle(fly, F.askew, 4, 900, 1);
  await all(off);
  return $(C.wait(500));
}

// The wall with the hooks stays between the sequences; a moth walks along it, up one wing and off again.
const WALL = (sp, left, top) => `<div data-tint style="position:absolute;left:${left}px;top:${top}px;width:${sp.w}px;height:${sp.h - 2}px;background:rgba(120,92,68,0.62)"></div>` + steadyGlowHtml(56, left + 137, 26, { opacity: 0.55 });
function wallOn(X) {
  const { run, P } = X, st = run.dp;
  if (st.wall && !st.wall.dead) return st.wall;
  st.wall = run.decorate({
    id: "dp-hooks", zone: "top", h: X.S.wall.h, inset: 0, sink: 2,
    data: { el: X.card.el, used: P.used },
    pick: (cards, d) => cards.filter((c) => c.el === d.data.el),
    draw: (box) => {
      const sp = X.S.wall, left = Math.max(0, Math.min(box.w - sp.w, 10));
      box.data.x = box.x + left;
      box.el.innerHTML = WALL(sp, left, box.h - sp.h + 2) + frameHtml(sp, box.data.used ? 1 : 0, left, box.h - sp.h, { attrs: `data-wall data-used="${box.data.used ? 1 : 0}"` });
    },
    grow: (box) => fadeIn(box, 500), leave: fadeOut,
  });
  return st.wall;
}
async function hook(X) {
  const { C, P, card, edge, y } = X, sp = X.S.wall;
  let left;
  if (edge) {
    left = Math.round(innerWidth / 2 - sp.w / 2);
    const wall = prop(X, sp, "hooks", left + sp.w / 2, y, 0);
    C.pose(wall, P.used ? 1 : 0, 1);
    wall.el.insertAdjacentHTML("afterbegin", `<div data-dp="wall" style="position:absolute;inset:0;z-index:-1">${WALL(sp, 0, 2)}</div>`);
    comeInto(X, wall, 500);
  } else {
    const d = wallOn(X);
    if (d.data.used !== P.used) { d.data.used = P.used; DECOR.redraw(d); }
    if (!(await C.wait(600)) || d.data.x == null) return false;
    left = d.data.x;
  }
  const moth = prop(X, X.S.moth, "moth", left + 46, y - 6, 0);
  comeInto(X, moth, 500);
  C.cycle(moth, 0, 2, 500, 1);
  const to = (x, up, ms) => { const p = C.move(moth.el, [C.at(moth, moth.x, moth.y), C.at(moth, x, y - up)], ms); moth.x = x; moth.y = y - up; return p; };
  await $(C.wait(600));
  await $(to(left + 30, 12, 1400));
  await $(to(left + 16, 24, 1300)); // up one wing
  await $(to(left + 13, 46, 1500));
  await $(C.wait(1200));
  await $(to(left + 46, 62, 1300));
  await $(C.move(moth.el, [{ opacity: 1 }, { opacity: 0 }], 400));
  await $(C.wait(900));
  if (edge) await $(fadeNode(X, X.C.actors[0].el));
  return true;
}
const SCENES = { hook, dress, parade, pause, home };
async function desfile(run, ctx) {
  const P = planOf(ctx);
  if (!(await run.settle(800))) return;
  const S = sprites();
  const D = diaryOf(run, "dpDate", { n: 0 });
  const name = P.list[D.n++ % P.list.length];
  const got = place(run);
  run.dp || (run.dp = { els: new Set() });
  const card = got ? { el: got.el, l: got.l, r: got.r, width: got.width, top: got.top, cap: got.cap } : { el: null, l: 0, r: innerWidth, width: innerWidth, top: innerHeight - 2 };
  const L = got ? cardLeg(got, 1, 0) : edgeLeg(1, 40), y = got ? L.y : edgeLeg(1, 40).y;
  let layers = [];
  const done = await castPass(run, { legs: got ? [L] : null, speed: P.speed, cycle: 420, stand: F.stand }, async (C) => {
    const X = { run, ctx, P, S, C, card, edge: !got, y, L: got ? L : null, layers: [], look: LOOKS.of(ctx) };
    within(X, card.l <= 16 ? 0 : card.l, innerWidth - card.r <= 16 ? innerWidth : card.r);
    layers = X.layers;
    await SCENES[name](X);
    return true;
  });
  layers.forEach((el) => el.remove());
  return done;
}

defineSeason({
  id: "desfile-de-primavera-mx",
  name: "Desfile de Primavera",
  since: "0.3.7",
  aka: ["Festival de primavera"],
  cultures: ["mexico"],
  date: DATE.fixed(3, 21),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: desfile,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the bee", select: `[data-sf-actor="${SELF.name}"]` },
  },
  internals: { puffFree, ART, DP_PAL, F, REACH, HUDDLE, sceneOf, planOf, fileFor, spacing, huddle, stageOn, childFrame, grownFrame, sprites },
});

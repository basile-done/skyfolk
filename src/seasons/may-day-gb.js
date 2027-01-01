// may-day-gb: May Day, 1 May in England (a wait under a stone tower, a choir on its top and morris dancers at dawn, a May Queen crowned on the green, children plaiting a maypole with their ribbons, a walking bush of leaves, the plait undone at dusk and a hedgehog at night)
//
// The pole and its plait, the May Queen, the choir on the tower and the
// Jack-in-the-Green are sourced; the children, the knot, the undoing, the
// tower's points, the dancers' clothes, the hedgehog and every weather are the
// show's own. The Jack is never touched. No umbrellas: hands hold ribbons and
// handkerchiefs, so rain brings hoods.

// ---- art
const MD_PAL = {
  ...PAL, S: "#8a5a3c", q: "#8e3b32", h: "#4a2f20", H: "#2a1c16", i: "#c9a05a", A: "#d8d5cf", Q: "#e9e5dc",
  T: "#e8b930", R: "#cf4038", G: "#4f9a58", U: "#3f6fc0", P: "#8a4fb0", L: "#b59ad0", N: "#2b2d36", M: "#8d2f48",
  C: "#c7a77a", W: "#f4f2ea", B: "#5a3d28", K: "#35333a", f: "#2f6e34", F: "#5aa843", j: "#8fce55", x: "#f0a6bd",
  z: "#b9cde0", m: "#8c8f98", t: "#7a5a3c",
};
const GW = 24, GH = 30, CX = 11, LAST = GH - 1;
const SIZES = { adult: { h: 23, torso: 8, legs: 9 }, kid: { h: 19, torso: 7, legs: 6 }, small: { h: 16, torso: 6, legs: 4 } };

// Who is who. top / low: clothes; hair; o.* the marks that tell them apart.
const CAST = {
  tall: { name: "tall", size: "kid", tall: 2, top: "T", low: "U", hair: "h", glasses: true, skirt: false },
  cowlick: { size: "kid", top: "R", low: "B", hair: "i", cowlick: true },
  scarf: { size: "kid", top: "G", low: "L", hair: "H", scarf: "P", skirt: true, skin: "S" },
  small: { size: "small", top: "U", low: "t", hair: "h" },
  queen: { size: "kid", tall: 1, top: "W", low: "W", hair: "H", skin: "S", curls: true, dress: true },
  teacher: { size: "adult", top: "Q", low: "G", hair: "h", skirt: true, straw: true, whistle: true },
  oldwoman: { size: "adult", top: "L", low: "K", hair: "A", skirt: true },
  ladyeve: { size: "adult", top: "C", low: "M", hair: "H", dress: true, long: true, coat: true },
  gent: { size: "adult", top: "N", low: "N", hair: "H", shirt: true },
  morris: { size: "adult", top: "W", low: "N", hair: "h", bells: true },
  morris2: { size: "adult", top: "W", low: "N", hair: "H", bells: true, skin: "S" },
};
const POSES = ["w0", "w1", "w2", "w3", "jump", "slip", "stand", "arms", "hold", "duck", "high", "lookup", "bow", "laugh", "reach", "tiptoe", "sit", "point", "lean", "two", "stoop", "eyes", "skip", "think", "ear", "fan", "fan2", "whistle", "grip", "grip2", "peek"];
const POSE = Object.fromEntries(POSES.map((p, i) => [p, i]));
// Where the front hand is in a pose [dx, dy] from the shoulder, and the back hand.
const ARMS = {
  stand: [[1, 6], [-2, 6]], w0: [[3, 5], [-3, 5]], w1: [[1, 6], [-2, 6]], w2: [[-1, 6], [1, 5]], w3: [[1, 6], [-2, 6]],
  jump: [[5, 1], [-6, 1]], slip: [[6, -2], [-6, -2]], arms: [[5, -9], [-5, -9]], hold: [[6, -2], [-2, 6]], duck: [[6, 0], [-4, 3]],
  high: [[5, -8], [-2, 6]], lookup: [[1, 6], [-2, 6]], bow: [[4, 5], [1, 6]], laugh: [[6, -2], [-3, 4]], reach: [[7, 1], [-2, 6]],
  tiptoe: [[5, -8], [-3, 4]], sit: [[3, 4], [1, 4]], point: [[8, 2], [-4, 3]], lean: [[7, -1], [5, 1]], two: [[7, -1], [5, 1]],
  stoop: [[6, 5], [2, 5]], eyes: [[1, 6], [-2, 6]], skip: [[6, -2], [-5, 2]], think: [[4, 1], [-2, 6]], ear: [[2, -4], [-2, 6]],
  fan: [[8, -3], [-2, 6]], fan2: [[4, -2], [-2, 6]], whistle: [[3, 0], [-2, 6]],
  grip: [[7, -2], [7, 2]], grip2: [[7, -2], [7, 2]], peek: [[6, -3], [-2, 6]],
};
const WALK = [[-3, 3], [0, 0], [3, -3], [0, 0]];
const sizeOf = (w) => { const c = CAST[w], s = SIZES[c.size]; return { ...s, h: s.h + (c.tall || 0), legs: s.legs + (c.tall || 0) }; };
// The body's points in a pose: how far the upper body leans, how far it has sunk.
function bodyOf(w, pose, seated = false) {
  const s = sizeOf(w);
  const drop = seated ? 4 : pose === "duck" ? Math.min(4, s.legs - 2) : pose === "stoop" ? Math.min(3, s.legs - 2) : pose === "sit" ? 4 : pose === "bow" ? 1 : pose === "tiptoe" || pose === "peek" ? -2 : pose === "skip" || pose === "jump" ? -1 : 0;
  const lean = pose === "bow" ? 4 : pose === "duck" ? 3 : pose === "stoop" ? 3 : pose === "lean" ? -3 : pose === "slip" ? -2 : pose === "lookup" ? -1 : pose === "peek" ? 2 : 0;
  const top = GH - s.h + drop, neck = top + 6;
  return { ...s, drop, lean, top, neck, sh: neck + 1, hx: lean + (pose === "lookup" ? -2 : 0) };
}
// The front hand, in art pixels of the grid.
function handOf(w, pose, back = false, seated = false) {
  const b = bodyOf(w, pose, seated), [fx, fy] = ARMS[pose][back ? 1 : 0];
  return [CX + (back ? -2 : 1) + Math.round(b.lean * 0.7) + fx, Math.min(LAST, b.sh + fy)];
}
// wx: "dry" | "rain" | "snow" | "hot"; o: shoes (held), roll (ribbons under the arm), chair,
// blow (the hem swings to that side of the picture: 1 or -1).
function personFrame(w, pose, wx = "dry", o = {}) {
  const c = CAST[w], g = grid(GW, GH), [P, H] = pen(g), seated = !!o.chair, b = bodyOf(w, pose, seated), skin = c.skin || "s";
  const { top, neck, sh, lean, hx } = b;
  const rain = wx === "rain", snow = wx === "snow", hot = wx === "hot";
  const coat = (rain && !c.bells) || (c.coat && !hot);
  const body = c.coat && hot ? c.low : c.top;
  const sleeve = c.shirt ? "N" : hot && c.coat ? skin : body;
  const hip = neck + b.torso, bare = hot || o.shoes;
  const foot = bare ? skin : "k";
  const leg = c.dress || c.skirt || c.bells ? (bare ? skin : "W") : c.low;
  const arm = (i) => {
    const sx = CX + (i ? -2 : 1) + Math.round(lean * 0.7), [ex, ey] = handOf(w, pose, !!i, seated);
    line(g, sx, sh, ex, ey, sleeve);
    line(g, sx, sh + 1, ex, Math.min(LAST, ey + 1), sleeve);
    H(ex, ex + 1, ey, skin); P(ex, ey + 1 > LAST ? ey : ey + 1, skin);
    if (pose === "point" && !i) P(ex + 2, ey, skin); // the finger
  };
  if (o.chair) { // the folding chair: a plain seat, a back and crossed legs
    for (let y = hip - 6; y <= hip; y++) P(CX - 5, y, "t");
    H(CX - 5, CX + 3, hip + 1, "t"); line(g, CX - 4, hip + 2, CX + 3, LAST, "t"); line(g, CX + 3, hip + 2, CX - 4, LAST, "t");
  }
  const grip = pose === "grip" || pose === "grip2"; // both hands in front, on the ribbon
  // how far a row of the skirt has swung in the wind
  const swung = (y, end) => (o.blow && y >= hip - 1 ? Math.round((4 * (y - hip + 2)) / Math.max(1, end - hip + 2)) * o.blow : 0);
  const lead = (v) => (o.blow > 0 ? v : Math.round(v / 2)), tail = (v) => (o.blow < 0 ? v : Math.round(v / 2));
  if (!o.noBack && !o.roll && !grip) arm(1);
  // legs
  if (pose === "sit" || seated) {
    H(CX - 1, CX + 5, hip, c.low); H(CX - 1, CX + 5, hip + 1, c.low);
    for (let y = hip + 2; y <= LAST; y++) H(CX + 4, CX + 5, y, leg);
    H(CX + 4, CX + 6, LAST, foot);
  } else {
    const [a, d] = pose[0] === "w" && pose.length === 2 ? WALK[+pose[1]] : grip ? WALK[pose === "grip" ? 0 : 1] : pose === "skip" ? [-1, 4] : pose === "jump" ? [-3, 3] : pose === "slip" || pose === "lean" ? [-2, 4] : [-1, 1];
    const n = LAST - hip + 1;
    [[CX - 2, a], [CX + 1, d]].forEach(([x0, dx], k) => {
      const up = (pose === "skip" && k) || pose === "jump" ? 2 : 0;
      for (let i = 0; i < n - up; i++) {
        const x = x0 + Math.round((dx * i) / Math.max(1, n - 1)), y = hip + i;
        const stocking = c.bells && i > n / 2 ? "W" : c.low === "N" || !(c.dress || c.skirt) ? (c.bells ? "N" : leg) : leg;
        H(x, x + 1, y, c.bells ? stocking : leg);
        if (i === n - up - 1) H(x, x + 2, y, foot);
      }
      if (c.bells) { const x = x0 + Math.round(dx / 2), y = hip + Math.floor(n / 2) - (up ? 1 : 0); H(x - 1, x + 2, y, "y"); P(x, y + 1, "y"); }
    });
  }
  // the body
  for (let y = neck; y < hip; y++) {
    const d = Math.round((lean * (hip - y)) / (hip - neck));
    H(CX - 3 + d, CX + 2 + d, y, body);
    if (c.shirt && y < neck + 4) { H(CX + d, CX + 1 + d, y, "W"); if (y === neck) P(CX + d, y, "k"); }
    if (c.coat && !hot) P(CX + 1 + d, y, c.low);
  }
  if ((c.skirt || c.dress) && pose !== "sit" && !seated) {
    const end = c.long || c.dress && w === "queen" ? LAST - 2 : Math.min(LAST - 2, hip + Math.floor((LAST - hip) * 0.6));
    for (let y = hip - 1; y <= end; y++) { const k = Math.min(3, (y - hip + 1) >> 1), v = swung(y, end); H(CX - 3 - k + tail(v), CX + 2 + k + lead(v), y, c.low); if (w === "queen") P(CX - 1 - (k >> 1) + Math.round(v / 2), y, "z"); }
  }
  if (coat) { // a coat, open over the dress, or a rain coat in the figure's own colour
    const col = rain ? (w === "queen" ? "z" : c.coat ? c.top : c.straw ? c.low : body) : c.top, end = Math.min(LAST - 3, hip + 4);
    for (let y = neck; y <= end && pose !== "sit"; y++) {
      const d = y < hip ? Math.round((lean * (hip - y)) / (hip - neck)) : 0, k = y >= hip ? 1 : 0;
      const v = y > hip && (c.skirt || c.dress) ? swung(y, end) : 0;
      H(CX - 4 - k + d + tail(v), CX - (rain ? 1 : 3) + d + tail(v), y, col); H(CX + (rain ? 2 : 3) + d + lead(v), CX + 3 + k + d + lead(v), y, col);
      if (rain) H(CX - 1 + d + tail(v), CX + 2 + d + lead(v), y, col);
    }
  }
  if (c.bells && rain) for (let y = neck; y < hip + 2; y++) { const d = y < hip ? Math.round((lean * (hip - y)) / (hip - neck)) : 0, k = (y - neck) >> 2; P(CX - 5 - k + d, y, "g"); P(CX - 4 - k + d, y, "z"); P(CX + 3 + k + d, y, "z"); P(CX + 4 + k + d, y, "g"); if (y === hip + 1) H(CX - 5 - k, CX + 4 + k, y, "g"); }
  if (pose === "sit" || seated) { // the rug over her knees
    for (let y = hip - 2; y <= hip + 4; y++) H(CX - 2, CX + 6, y, y % 2 ? "R" : "C");
    for (let x = CX - 1; x <= CX + 6; x += 3) for (let y = hip - 2; y <= hip + 4; y++) P(x, y, "q");
  }
  if (o.roll) { // the ribbons rolled up: a round coil at her side, the arm over it, the ends hanging
    const rx = CX - 5, ry = sh + 5;
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const r = Math.hypot(x, y); if (r <= 4.3) P(rx + x, ry + y, r > 3.4 ? "k" : r > 2.4 ? "R" : r > 1.4 ? "T" : r > 0.5 ? "U" : "P"); }
    for (let y = ry + 4; y <= ry + 8; y++) { P(rx - 2, y, "R"); P(rx - 1, y, "k"); P(rx + 1, y, "U"); P(rx + 2, y, "k"); }
    line(g, CX - 2, sh, rx - 1, sh + 2, sleeve); line(g, CX - 2, sh + 1, rx - 1, sh + 3, sleeve); H(rx - 2, rx - 1, sh + 3, skin); H(rx - 2, rx - 1, sh + 4, skin);
  }
  // the head
  const x0 = CX - 3 + hx, up = pose === "lookup", skew = (r) => (up ? -Math.round((5 - r) * 0.8) + 1 : 0);
  const R = (r, a, z, ch) => H(x0 + a + skew(r), x0 + z + skew(r), top + r, ch);
  for (let r = 0; r <= 5; r++) R(r, 1, 6, r === 0 ? c.hair : skin);
  R(0, 1, 5, c.hair); R(1, 0, 6, c.hair);
  for (let r = 2; r <= 4; r++) R(r, 0, 1, c.hair);
  if (c.curls) for (let r = 2; r <= 11; r++) { R(r, -1 + (r % 2), r < 6 ? 1 : 0, c.hair); if (r > 5) R(r, -1 - (r % 2), -1, c.hair); if (r < 5) R(r, 7 - (r % 2), 7 - (r % 2), c.hair); }
  if (c.long) for (let r = 3; r <= 7; r++) R(r, -1, 0, c.hair);
  if (c.cowlick) { R(-1, 4, 4, c.hair); R(-2, 5, 6, c.hair); }
  R(5, 1, 1, skin);
  if (c.scarf && !rain && !snow) { R(-1, 2, 5, c.scarf); R(0, 0, 6, c.scarf); R(1, 0, 3, c.scarf); for (let r = 2; r <= 6; r++) R(r, -1, 1, c.scarf); R(6, 0, 4, c.scarf); }
  if (c.straw && !snow && !rain && pose !== "fan" && pose !== "fan2") { R(-2, 2, 5, "i"); R(-1, 1, 6, "i"); R(0, -3, 9, "i"); R(-1, 1, 6, "t"); }
  if (c.bells) R(0, 1, 6, c.hair);
  if (rain && c.bells) { R(-1, 1, 5, "g"); R(0, -1, -1, "g"); R(1, -1, -1, "g"); R(2, -1, -1, "g"); R(3, -1, -1, "g"); R(4, -1, -1, "g"); R(5, -1, -1, "g"); R(6, -1, 1, "g"); }
  else if (rain) { const col = w === "queen" ? "z" : body === "W" ? "g" : body; R(-1, 1, 5, col); R(0, -1, 6, col); R(1, -1, 2, col); for (let r = 2; r <= 5; r++) R(r, -1, 1, col); R(6, -1, 3, col); }
  if (snow) {
    const hat = body === "U" || c.scarf ? "G" : "U", sc = w === "small" ? "T" : c.bells ? "U" : "M";
    R(-3, 2, 3, hat); R(-2, 1, 4, hat); R(-1, 1, 5, hat); R(0, 0, 6, hat); R(1, 0, 6, "A");
    R(-3, 2, 3, "n"); R(-1, 1, 2, "n");
    H(CX - 3 + lean, CX + 2 + lean, neck, sc); H(CX - 3 + lean, CX - 2 + lean, neck + 1, sc); H(CX - 4 + lean, CX - 3 + lean, neck + 2, sc);
  }
  // the face last: no hood and no hat covers it
  const eye = up ? (rain || snow ? 2 : 0) : pose === "bow" || pose === "stoop" || pose === "duck" ? 3 : 2;
  R(eye, 3, 3, "k"); R(eye, 5, 5, "k");
  if (w === "queen" && pose !== "eyes") { R(eye, 2, 2, "n"); R(eye, 4, 4, "n"); } // whites: dark eyes on brown skin are lost without them
  if (pose === "eyes") { R(2, 2, 2, "n"); R(3, 2, 3, "n"); } // the white shows under the eye: it looks up
  if (pose === "laugh") { R(4, 3, 5, "q"); R(5, 4, 4, "q"); } else R(eye === 0 ? 3 : eye === 3 ? 5 : 4, 4, 5, "q"); // lower when the head is down
  if (up) { R(6, 4, 6, skin); R(5, 6, 8, skin); }
  if (c.glasses) { R(eye - 1, 2, 6, "K"); R(eye, 2, 2, "K"); R(eye, 4, 4, "K"); R(eye, 6, 6, "K"); R(eye + 1, 2, 6, "m"); R(eye + 1, 3, 3, skin); R(eye + 1, 5, 5, skin); }
  if (c.whistle) { P(CX + lean, neck + 1, "t"); P(CX + 1 + lean, neck + 2, "t"); P(CX + 1 + lean, neck + 3, "m"); P(CX + 2 + lean, neck + 3, "m"); }
  arm(0);
  if (grip) arm(1);
  const [ax, ay] = handOf(w, pose, false, seated), [bx, by] = handOf(w, pose, true, seated);
  if (pose === "whistle") { H(x0 + 6, x0 + 8, top + 4, "m"); P(x0 + 7, top + 3, "m"); }
  if (pose === "fan" || pose === "fan2") for (const [dx, lo, hi] of [[-2, -7, -1], [-1, -6, -2], [0, -5, -3]]) for (let y = ay + lo; y <= ay + hi; y++) P(ax + dx, y, dx && y === ay - 4 ? "t" : "i"); // her straw hat on edge, before her face
  if (o.shoes) { H(bx - 1, bx + 1, by + 2, "K"); P(bx, by + 1, "K"); H(bx - 2, bx, by + 4, "q"); P(bx - 1, by + 3, "q"); }
  if (o.hanky) for (const [x, y] of [[ax, ay], [bx, by]]) { const d = y < sh ? -3 : 1; H(x - 1, x + 3, y + d - 1, "n"); H(x - 2, x + 3, y + d, "n"); H(x - 2, x + 2, y + d + 1, "n"); H(x - 1, x + 1, y + d + 2, "Q"); P(x + 3, y + d + 1, "Q"); }
  return out(g);
}
const sheet = (w, wx, o) => POSES.map((p) => personFrame(w, p, wx, o));
const WX = ["dry", "rain", "snow", "hot"];
// one art set per weather, each painted on first use
const figureDefs = (wx) => {
  const d = {};
  for (const w of Object.keys(CAST)) d[w] = { frames: sheet(w, wx, w === "morris" || w === "morris2" ? { hanky: true } : w === "oldwoman" ? {} : {}), pal: MD_PAL };
  d.sitter = { frames: sheet("oldwoman", wx, { chair: true }), pal: MD_PAL };
  d.ladyShoes = { frames: sheet("ladyeve", wx, { shoes: true }), pal: MD_PAL };
  d.gentShoes = { frames: sheet("gent", wx, { shoes: true }), pal: MD_PAL };
  d.teacherRoll = { frames: sheet("teacher", wx, { roll: true }), pal: MD_PAL };
  return d;
};
// In the wind the skirts swing: a sheet of their own, the poses twice (facing
// right, then facing left, so that the hem goes the same way on screen).
const SKIRTS = { scarf: "scarf", queen: "queen", teacher: "teacher", oldwoman: "oldwoman", ladyeve: "ladyeve", ladyShoes: "ladyeve", teacherRoll: "teacher" };
const blownDefs = (wx) => Object.fromEntries(Object.entries(SKIRTS).map(([k, w]) => [k, { frames: [1, -1].flatMap((blow) => sheet(w, wx, { blow, shoes: k === "ladyShoes", roll: k === "teacherRoll" })), pal: MD_PAL }]));
const BLOWN_DEFS = Object.fromEntries(WX.map((wx) => [wx, blownDefs(wx)]));
const BLOWN = Object.fromEntries(WX.map((wx) => [wx, lazyArt(BLOWN_DEFS[wx])]));
const FIG_DEFS = Object.fromEntries(WX.map((wx) => [wx, figureDefs(wx)]));
const FIGURES = Object.fromEntries(WX.map((wx) => [wx, lazyArt(FIG_DEFS[wx])]));

// The Jack-in-the-Green: a cone of leaves to the ground and two boots. No face, no flowers.
// Frames: 0 1 small steps, 2 3 turning, 4 half bowed, 5 bowed, 6 7 shaking, 8 leaning in the wind,
// 9 the leaves parted on the right side, where the boy looks in.
const JW = 40, JH = 40;
function jackFrame(f, snow) {
  const g = grid(JW, JH), [P, H] = pen(g), turn = f === 2 ? 3 : f === 3 ? 6 : 0;
  const shear = (y) => { const k = (36 - y) / 34; return f === 4 ? Math.round(k * 6) : f === 5 ? Math.round(k * k * 12) : f === 6 ? Math.round(k * 4) : f === 7 ? -Math.round(k * 4) : f === 8 ? Math.round(k * 5) : 0; };
  const sink = (y) => (f === 5 ? Math.round(((36 - y) / 34) * 7) : f === 4 ? Math.round(((36 - y) / 34) * 3) : 0);
  const halfAt = (y) => Math.round(Math.min(11, 2.6 * Math.sqrt(y - 1) * 0.72 + y * 0.12));
  for (let y = 2; y <= 36; y++) {
    const half = halfAt(y), yy = y + sink(y);
    H(19 - half + shear(y), 19 + half + shear(y), yy, "f");
  }
  // big separate leaves, sticking out at the sides
  for (let r = 0, y = 4; y <= 34; r++, y += 4) {
    const half = halfAt(y);
    for (let x = -half + ((r + (turn % 2)) % 2) * 3 - 1; x <= half; x += 6) {
      const at = 19 + x + shear(y), yy = y + sink(y), ch = (x + y + turn * 3 + 120) % 4 < 2 ? "F" : "j";
      H(at, at + 2, yy - 1, ch); H(at - 1, at + 3, yy, ch); H(at, at + 2, yy + 1, ch); P(at + 1, yy + 2, ch); P(at + 1, yy, "f"); P(at + 2, yy + 1, "f");
    }
  }
  if (snow) for (let y = 3; y <= 35; y += 8) { const half = halfAt(y); H(19 - half + shear(y), 19 - half + 4 + shear(y), y + sink(y), "n"); H(19 + half - 4 + shear(y), 19 + half + shear(y), y + sink(y), "n"); if (y === 3) H(17 + shear(y), 21 + shear(y), y - 1 + sink(y), "n"); }
  if (f === 9) for (const [y, x0] of [[21, 28], [22, 26], [23, 25], [24, 24], [25, 24], [26, 25], [27, 26], [28, 28]]) { H(x0, 31, y, "k"); P(x0 - 1, y, "j"); }
  const [a, b] = f === 0 ? [15, 21] : f === 1 ? [17, 20] : [15, 21];
  for (const [x, up] of [[a, f === 1 ? 1 : 0], [b, f === 0 ? 1 : 0]]) { H(x, x + 3, 37 - up, "B"); H(x, x + 4, 38 - up, "B"); H(x, x + 4, 39 - up, "k"); }
  return out(g);
}
const JACK_DEFS = { jack: { frames: Array.from({ length: 10 }, (_, i) => jackFrame(i, false)), pal: MD_PAL }, jackSnow: { frames: Array.from({ length: 10 }, (_, i) => jackFrame(i, true)), pal: MD_PAL } };

// The crown of fresh flowers (leaves with round blossoms), a sprig of blossom, the hedgehog.
// A thin ring of flowers: in the hands and in the grass.
const CROWN = ["..FnFxFF..", ".yf....fx.", "..FxFyFn.."];
// The same ring on the Queen's head, on her figure's own grid: 0 straight on
// the hair, 1 sliding, 2 slipped over the front eye (the other eye, the nose
// and the mouth stay free), 3 straight on a woolly hat. Each list: the ring's top row at each column.
const HEAD_CROWN = [[-1, -1, -1, -1, -1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, 0, 0, 1, 1, 1, 1], [-1, -1, -1, -1, -1, 0, 1, 2, 3, 3], [-2, -2, -2, -2, -2, -2, -2, -2, -2, -2]].map((tops) => {
  const g = grid(GW, GH), [P] = pen(g), top = GH - (SIZES.kid.h + CAST.queen.tall);
  tops.forEach((r, i) => { P(CX - 4 + i, top + r, "FnFxFyFnFx"[i]); P(CX - 4 + i, top + r + 1, "fFxFyFnFyf"[i]); });
  return out(g);
});
const TWIG = ["xnx.", "nxnx", ".xF.", "..t.", "...t"];
const SPRIG = ["xn.", "nxF", ".F."];
const HOG = [["...hththt....", "..hthththth..", ".hththththtCC", "hthththththCkC", "hhhhhhhhhhCCCk", "..k.k....k.k.."], ["...hththt....", "..hthththth..", ".hththththtCC", "hthththththCkC", "hhhhhhhhhhCCCCk", ".k...k..k...k."], ["...hththt", "..hthththth", ".hthththththh", "hthththththCC", "hhhhhhhhhhCCkC", "..k.k....k.kCCk"], ["...hththt...k", "..hthththth.CC", ".hthththththCC", "hthththththCkC", "hhhhhhhhhhCCC", "..k.k....k.k"]].map((f) => f.map((r) => r.padEnd(15, "."))); // 0 1 walking, 2 nose down, 3 nose up
const NOTE = ["...yy", "...y.y", "...y..", "...y..", "yyyy..", "yyyy..", ".yy..."].map((r) => r.padEnd(6, "."));
const RING_MARK = ["..yy..yy", ".yy..yy.", "yy..yy..", "yy..yy..", "yy..yy..", "yy..yy..", "yy..yy..", ".yy..yy.", "..yy..yy"];
const BREATH = [".zzz.", "znnnz", ".zzz."];
const DROP = ["..u.", ".ug.", "uggu", ".uu."];
const SMALL_DEFS = {
  crown: { frames: [CROWN], pal: MD_PAL }, headCrown: { frames: HEAD_CROWN, pal: MD_PAL, ring: false },
  twig: { frames: [TWIG], pal: MD_PAL }, sprig: { frames: [SPRIG], pal: MD_PAL, scale: 2 },
  hog: { frames: HOG, pal: MD_PAL }, note: { frames: [NOTE], pal: MD_PAL }, bell: { frames: [RING_MARK, mirror(RING_MARK)], pal: MD_PAL },
  breath: { frames: [BREATH], pal: MD_PAL, ring: false }, drop: { frames: [DROP], pal: MD_PAL, ring: false },
};
const SMALL = lazyArt({ ...SMALL_DEFS, ...JACK_DEFS });
const ART = { ...SMALL_DEFS, ...JACK_DEFS, ...Object.fromEntries(WX.flatMap((wx) => [...Object.entries(FIG_DEFS[wx]).map(([k, d]) => [`${k}_${wx}`, d]), ...Object.entries(BLOWN_DEFS[wx]).map(([k, d]) => [`${k}_${wx}_wind`, d])])) };

// ---- the story (pure)
const DANCERS = ["tall", "cowlick", "scarf", "small"];
const RIBBON = { tall: "#e8b930", cowlick: "#cf4038", scarf: "#8a4fb0", small: "#3f6fc0" };
const SCENES = [["waiting"], ["choir", "morris"], ["crown", "dance"], ["dance", "jack", "tangle"], ["undo", "green"], ["green"]];
const cellOf = (ctx) => cell(ctx);
const sceneOf = (ctx) => SCENES[cellOf(ctx)];
// n: how many sequences of this part of the day have begun.
function planOf(ctx, st = {}) {
  const k = cellOf(ctx), n = (st.n && st.n[k]) || 0, f = ctx.family;
  let scene = SCENES[k][0];
  if (k === 1 || k === 2) scene = SCENES[k][Math.min(n, 1)];
  if (k === 3) scene = n === 0 ? "dance" : n % 2 ? "jack" : "tangle";
  if (k === 4) scene = st.undone ? "green" : "undo";
  const storm = f === "storm" || f === "exceptional";
  const hot = Number.isFinite(ctx.temperature) && ctx.temperature >= 25;
  const snow = f === "snow", rain = f === "rain" || storm;
  return {
    cell: k, scene, storm, rain, snow, hot,
    wear: rain ? "rain" : snow ? "snow" : hot ? "hot" : "dry",
    wind: windOf(ctx) >= 2, fog: f === "fog", freezing: ctx.band === "freezing",
    crowned: !!st.crowned || k >= 3,
    flowers: !!st.undone || k === 5,
    plait: k === 4 && !st.undone ? PLAIT : 0,
    tower: k <= 1,
    night: k === 0 || k === 5,
  };
}
const PLAIT = 6; // levels of 12 px down the pole
// The stage on a card w px wide (pure): four children, or two, or nothing.
function greenOn(w) {
  if (w < 180) return null;
  if (w < 280) return { kids: ["tall", "small"], R: 50, H: 112, box: 150 };
  return { kids: DANCERS, R: 74, H: 140, box: 190 };
}
const towerOn = (w) => (w < 120 ? null : { dancers: w >= 280 ? 4 : 2, foot: w >= 280 });

// ---- pictures the show draws itself
const PIXEL = 'shape-rendering="crispEdges"';
const rect = (x, y, w, h, fill, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${more}/>`;
const svg = (w, h, body, attrs = "") => `<svg ${attrs} width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;left:0;top:0;overflow:visible" ${PIXEL}>${body}</svg>`;
const strand = (d, col, look = {}) => `<path d="${d}" fill="none" stroke="#33201f" stroke-width="${look.wet ? 6 : 5}" stroke-linecap="round"${look.pale ? ' opacity=".45"' : ""}/><path data-ribbon d="${d}" fill="none" stroke="${col}" stroke-width="${look.wet ? 4 : 3}" stroke-linecap="round"${look.pale ? ' opacity=".55"' : ""}${look.wet ? ' style="filter:brightness(.7)"' : ""}/>`;
const WREATH = 18; // px from the pole's middle to the crown laid in the grass
// The maypole in its box: the grass, the pole with its ring, the plait, loose ribbons and the flowers at the foot.
function poleHtml(box, d) {
  const { w, h } = box, cx = Math.round(w / 2), top = 6, gy = h - 2, v = d.data, look = v.look;
  let s = "";
  // the village green
  s += rect(2, gy - 9, w - 4, 11, "#77b255") + rect(6, gy - 11, w - 12, 2, "#77b255") + rect(2, gy, w - 4, 2, "#4d8a3a");
  for (let x = 9; x < w - 8; x += 17) s += rect(x, gy - 13, 2, 3, "#4d8a3a");
  if (look.snow) s += rect(6, gy - 11, w - 12, 3, "#eef4fa");
  // the pole: tall, smooth, a small ring at the top
  s += rect(cx - 5, top + 8, 10, gy - top - 8, "#33201f") + rect(cx - 3, top + 9, 6, gy - top - 10, look.pale ? "#d9cbb0" : "#c99a63") + rect(cx - 3, top + 9, 2, gy - top - 10, "#e6c596");
  s += `<circle cx="${cx}" cy="${top + 2}" r="6" fill="none" stroke="#33201f" stroke-width="5"/><circle cx="${cx}" cy="${top + 2}" r="6" fill="none" stroke="#e2b13c" stroke-width="2"/>`;
  if (look.snow) s += rect(cx - 8, top - 8, 16, 5, "#ffffff", ' stroke="#8fa6c4" stroke-width="1"');
  // the plait: the ribbons' own colours, over and under
  const cols = v.cols;
  for (let i = 0; i < v.plait * 3; i++) {
    const y = top + 9 + i * 4;
    for (let j = 0; j < 3; j++) {
      const c = cols.length < 3 ? cols[((i >> 0) + j) % cols.length] : cols[(i + j * (i % 6 < 3 ? 1 : cols.length - 1) + j) % cols.length];
      s += rect(cx - 6 + j * 4, y, 4, 4, c, look.pale ? ' opacity=".55"' : "");
    }
  }
  if (v.plait) s += rect(cx - 7, top + 9, 1, v.plait * 12, "#33201f") + rect(cx + 6, top + 9, 1, v.plait * 12, "#33201f");
  // ribbons nobody holds hang loose from under the plait
  if (!v.held) {
    s += "<g data-loose>";
    const from = top + 10 + v.plait * 12, len = Math.min(gy - 12 - from, h * 0.62);
    cols.forEach((c, i) => {
      const side = i % 2 ? 1 : -1, k = 1 + (i >> 1), b = look.wind ? 26 + i * 6 : look.wet ? 0 : 4;
      const x1 = cx + side * (6 + k * 7) + b;
      s += strand(`M${cx + side * 3},${from} Q${cx + side * (8 + k * 5) + b},${from + len * 0.4} ${x1},${from + len}`, c, look);
    });
    s += "</g>";
  }
  const sp = v.flowers ? SMALL().crown : null;
  return svg(w, h, s, `data-pole data-plait="${v.plait}" data-flowers="${v.flowers ? 1 : 0}" data-held="${v.held ? 1 : 0}"`) + (sp ? frameHtml(sp, 0, Math.round(cx + (v.side || -1) * WREATH - sp.w / 2), gy - sp.h + 1, { attrs: "data-wreath" }) : "");
}
// A square stone college tower with four small points and no cross; the choir's heads on its top.
function towerHtml(box, d) {
  const { w, h } = box, v = d.data, look = v.look, x = 4, tw = w - 8, top = 20, stone = look.night ? "#6f6a66" : "#b9ab90", shade = look.night ? "#57524f" : "#9b8d74";
  let s = "";
  if (h < 90) { // no card has a band for a tower: its foot only, the walls going up out of sight
    const arch = Math.round(w / 2) - 9, low = Math.max(4, h - 30);
    s += rect(x - 1, 0, tw + 2, h - 6, "#33201f") + rect(x + 1, 0, tw - 2, h - 8, stone) + rect(x + tw - 11, 0, 10, h - 8, shade);
    for (let y = 8; y < h - 10; y += 9) for (let i = x + 4 + (y % 2 ? 0 : 7); i < x + tw - 8; i += 16) s += rect(i, y, 8, 1, shade);
    s += rect(arch, low, 18, Math.max(0, h - low - 6), "#33201f") + rect(arch + 3, low - 4, 12, 4, "#33201f") + rect(arch + 3, low + 2, 12, Math.max(0, h - low - 8), "#6b4a32");
    s += rect(x - 4, h - 7, tw + 8, 7, shade, ' stroke="#33201f" stroke-width="1"');
    if (look.snow) s += rect(x - 4, h - 8, tw + 8, 3, "#ffffff");
    return `<div style="width:${w}px;height:${h}px;mask-image:linear-gradient(transparent,#000 45%);-webkit-mask-image:linear-gradient(transparent,#000 45%)">${svg(w, h, s, `data-tower data-foot data-choir="0" data-fog="${look.fog ? 1 : 0}"`)}</div>`;
  }
  s += rect(x - 1, top, tw + 2, h - top, "#33201f") + rect(x + 1, top + 2, tw - 2, h - top - 2, stone) + rect(x + tw - 11, top + 2, 10, h - top - 2, shade);
  for (let y = top + 12; y < h - 4; y += 9) for (let i = x + 4 + ((y / 9) % 2 ? 0 : 7); i < x + tw - 8; i += 16) s += rect(i, y, 8, 1, shade);
  s += rect(x - 3, top - 2, tw + 6, 5, shade, ' stroke="#33201f" stroke-width="1"');
  if (h > 90) { // belfry windows, one course above the foot
    for (const wx of [x + 10, x + tw - 20]) s += rect(wx, top + 16, 10, 22, "#33201f") + rect(wx + 2, top + 14, 6, 3, "#33201f") + rect(wx + 4, top + 20, 2, 18, shade) + rect(wx + 1, top + 28, 8, 1, shade);
    s += rect(x - 2, top + 46, tw + 4, 4, shade);
  }
  // the choir: a row of small heads and white collars behind the parapet
  // the parapet and its four small points
  s += rect(x - 1, top - 5, tw + 2, 4, stone, ' stroke="#33201f" stroke-width="1"');
  for (const [px0, t] of [[x - 2, 0], [x + 10, 5], [x + tw - 16, 5], [x + tw - 4, 0]]) s += `<path d="M${px0},${top - 5} l0,-${9 - t} l3,-${7 - t / 2} l3,${7 - t / 2} l0,${9 - t} z" fill="${stone}" stroke="#33201f" stroke-width="1"/>`;
  // the choir: a row of small heads and white collars over the parapet
  if (v.choir) for (let i = 0; i < 5; i++) {
    const hx = x + 5 + i * 11, hair = ["#4a2f20", "#c9a05a", "#2a1c16"][i % 3], sk = i === 1 || i === 3 ? "#8a5a3c" : "#f3c39c";
    s += rect(hx - 1, top - 19, 10, 11, "#33201f") + rect(hx, top - 18, 8, 3, hair) + rect(hx, top - 15, 8, 6, sk) + rect(hx + 1, top - 14, 2, 2, "#2e2a2a") + rect(hx + 5, top - 14, 2, 2, "#2e2a2a") + rect(hx + 3, top - 11, 2, 1, "#8e3b32") + rect(hx - 1, top - 9, 10, 4, "#ffffff", ' data-collar stroke="#33201f" stroke-width="1"');
  }
  if (look.snow) { s += rect(x - 3, top - 4, tw + 6, 3, "#ffffff", ' stroke="#8fa6c4" stroke-width="1"'); for (const px0 of [x - 2, x + tw - 4]) s += rect(px0, top - 17, 6, 4, "#ffffff", ' stroke="#8fa6c4" stroke-width="1"'); }
  if (v.breath) s += [[x + 14, top - 24, 7], [x + 24, top - 27, 9], [x + 35, top - 25, 8], [x + 45, top - 23, 6]].map(([a, b, r]) => `<circle data-breath cx="${a}" cy="${b}" r="${r}" fill="#eef3fb" stroke="#8fa6c4" stroke-width="1" opacity=".9"/>`).join("");
  if (v.light) s += `<rect x="${x - 4}" y="0" width="${tw + 8}" height="${top + 14}" fill="url(#mdDawn)"/>`;
  // the wrapper has the tower's size, or the mask of the fog would hide all of it
  const fade = look.fog ? ` style="width:${w}px;height:${h}px;mask-image:linear-gradient(transparent 26%,#000 62%);-webkit-mask-image:linear-gradient(transparent 26%,#000 62%)"` : "";
  return `<div${fade}>${svg(w, h, '<defs><linearGradient id="mdDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a" stop-opacity=".7"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></linearGradient></defs>' + s, `data-tower data-choir="${v.choir ? 1 : 0}" data-fog="${look.fog ? 1 : 0}"`)}</div>`;
}

// ---- the stage on the cards
const TOWER = { w: 70, H: 148, low: 62 };
function cardsFor(run) {
  return DECOR.forDecor(run.owner).filter((c) => c.width >= 120);
}
// → { pole, tower }: the cards the two places stand on (kept across sequences).
function places(run, p) {
  const all = cardsFor(run), md = run.md || (run.md = { poleEl: new Set(), towerEl: new Set() });
  const greens = blankFirst(upperCards(all.filter((c) => c.width >= 180), 180, 0.92), { w: 190, up: 140 });
  const wide = greens.filter((c) => c.width >= 280), from = wide.length ? wide : greens;
  const roomy = (list, need) => { const r = list.filter((c) => c.room >= need); return r.length ? r : [...list].sort((a, b) => b.room - a.room); };
  let pole = keepChoice(roomy(from, 120), md.poleEl, 1, undefined, { w: 190, up: 140 })[0] || null;
  let tower = null;
  if (p.tower) {
    const rest = all.filter((c) => !pole || c.el !== pole.el);
    const broad = rest.filter((c) => c.width >= 280); // room for four dancers
    const pool = roomy(blankFirst(upperCards(broad.length ? broad : rest, 120, 0.92), { w: 70, up: 140 }), 100);
    tower = keepChoice(pool, md.towerEl, 1, undefined, { w: 70, up: 140 })[0] || null;
    if (!tower && pole) { tower = pole; pole = null; } // one card only: the tower until dawn is over
  }
  return { pole, tower };
}
function poleDecor(run, card, p, look) {
  const md = run.md, at = greenOn(card.width), H = Math.max(84, Math.min(at.H, card.room - 8));
  const data = { plait: p.plait, held: false, flowers: p.flowers, look, cols: at.kids.map((k) => RIBBON[k]) };
  if (md.pole && !md.pole.dead && md.poleCard === card.el && md.poleH === H) {
    // a plait nobody holds does not snap to loose ribbons (nor back): it fades over
    const old = md.pole.data, svgWas = old.plait !== data.plait && !old.held && md.poleBox && md.poleBox.el.querySelector("svg[data-pole]");
    const ghost = svgWas ? svgWas.cloneNode(true) : null;
    Object.assign(old, data); DECOR.redraw(md.pole);
    if (ghost) fadeOver(run, md.poleBox.el, ghost);
    return md.pole;
  }
  if (md.pole) md.pole.remove && md.pole.remove();
  md.poleCard = card.el; md.poleH = H;
  md.pole = run.decorate({
    id: "md-maypole", zone: "centre-top", at: 0.5, w: at.box, h: H, sink: 2, reach: { t: 6, l: 0, r: 0 }, data,
    pick: onCardEl(card.el),
    draw: (box) => { box.el.innerHTML = poleHtml(box, md.pole || { data }); md.poleBox = box; },
    grow: fadeIn, leave: fadeOut,
  });
  return md.pole;
}
function fadeOver(run, el, ghost) {
  ghost.removeAttribute("data-pole");
  ghost.dataset.ghost = "";
  el.appendChild(ghost);
  const loose = el.querySelector("svg[data-pole] g[data-loose]");
  if (loose) run.fx(loose, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, fill: "both" });
  run.fx(ghost, [{ opacity: 1 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }], { duration: 1600, fill: "forwards" }).finished.then(() => ghost.remove(), () => ghost.remove());
}
function towerDecor(run, card, p, look, gone) {
  const md = run.md, H = card.room >= 100 ? Math.min(TOWER.H, card.room - 6) : Math.max(24, Math.min(TOWER.low, card.room - 4));
  const data = { choir: false, light: false, breath: false, look, gone };
  if (md.tower && !md.tower.dead && md.towerCard === card.el) { Object.assign(md.tower.data, data); DECOR.redraw(md.tower); return md.tower; }
  md.towerCard = card.el;
  md.tower = run.decorate({
    id: "md-tower", zone: "top-left", w: TOWER.w, h: H, inset: 8, sink: 2, data,
    pick: onCardEl(card.el),
    draw: (box) => { const d = md.tower || { data }; box.el.innerHTML = towerHtml(box, d); box.el.style.visibility = d.data.gone ? "hidden" : ""; md.towerBox = box; },
    grow: fadeIn, leave: fadeOut,
  });
  return md.tower;
}

// ---- figures
const EDGE = 14;
function actor(X, who, name = who, extra = {}) {
  const { C, run, F, P, look } = X;
  const kind = CAST[who] ? who : who.startsWith("sitter") ? "oldwoman" : who === "ladyShoes" ? "ladyeve" : who === "gentShoes" ? "gent" : "teacher";
  const a = C.actor(F[who], name, { stand: POSE.stand, speed: 62, ...extra, dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, brow: [2, 24], sweat: false }) });
  a.kind = kind; a.sheet = who;
  a.blown = P.wind && !!SKIRTS[who];
  a.el.style.opacity = "0";
  a.el.dataset.pose = "stand";
  if (P.freezing) follow(run, a.el, breather(run, [8, 2 * (bodyOf(kind, "stand").top + 5)], { fx: (r, x, y) => breathAt(X, x, y, a.d) }));
  return a;
}
function breathAt(X, x, y, d) {
  const el = frameEl(X.S.breath, 0, x - 5 + d * 3, y - 3, { cls: "md-breath" });
  el.dataset.sfFixed = "";
  X.run.stage.appendChild(el);
  X.run.fx(el, [{ transform: "translate(0,0) scale(.7)", opacity: 0 }, { transform: `translate(${d * 4}px,-2px) scale(1.1)`, opacity: 1, offset: 0.3 }, { transform: `translate(${d * 10}px,-7px) scale(1.3)`, opacity: 0 }], { duration: 900, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
// The frame of a pose: in the wind a figure facing left has its own.
const frameOf = (a, p, d) => POSE[p] + (a.blown && d < 0 ? POSES.length : 0);
const pose = (X, a, p, d) => { const to = d != null ? d : a.d; X.C.pose(a, frameOf(a, p, to), to); a.el.dataset.pose = p; };
const walk = (X, a, leg, x) => {
  const done = X.C.walk(a, leg, x);
  if (a.blown && a.d < 0) X.C.cycle(a, POSES.length, 4, a.cycle, a.d);
  return done;
};
const put = (X, a, x, y, d) => X.C.place(a, x, y, d != null ? d : a.d);
const fade = (X, a, to, ms = 500) => X.C.move(a.el, [{ opacity: +a.el.style.opacity }, { opacity: to }], ms);
// The screen point of a pose's front hand.
const handAt = (a, p, back) => { const [c, r] = handOf(a.kind, p, back, a.sheet === "sitter"); return { x: a.x + a.d * (2 * c - 2 * CX - 1), y: a.y - 2 * (LAST - r) - 1 }; };
const headAt = (a, p) => { const b = bodyOf(a.kind, p, a.sheet === "sitter"); return { x: a.x + a.d * (2 * b.hx + 1), y: a.y - 2 * (LAST - b.top) - 1 }; };
// Fade in standing on the card at `from`, then walk to x.
async function enter(X, a, from, x, y, wait = 0) {
  if (wait) await $(X.C.wait(wait));
  put(X, a, from, y, x > from ? 1 : -1);
  fade(X, a, 1, 500);
  a.el.dataset.pose = "walk";
  await $(walk(X, a, { ...X.L, y }, x));
  pose(X, a, "stand");
  return true;
}
async function walkOut(X, a, x, wait = 0) {
  if (wait) await $(X.C.wait(wait));
  const ms = (Math.abs(x - a.x) / a.speed) * 1000;
  X.run.later(Math.max(0, ms - 450), () => X.run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 450, fill: "forwards" }));
  a.el.dataset.pose = "walk";
  await $(walk(X, a, { ...X.L, y: a.y }, x));
  a.el.style.opacity = "0";
  return true;
}
// A little picture of the show's own as a thing on the stage.
function thing(X, sp, name, x, y, f = 0) {
  const a = X.C.actor(sp, name);
  X.C.place(a, x, y, 1);
  X.C.pose(a, f, 1);
  return a;
}
// A blossom or a crown pinned on a figure's head (it goes where the figure goes).
function onHead(X, a, sp, look, dy, p = "stand", dx = 0, f = 0) {
  const b = bodyOf(a.kind, p, a.sheet === "sitter");
  return wearFrame(a.el, sp, Math.round(a.w / 2 + 2 * b.hx + 1 - sp.w / 2 + dx), Math.round(2 * (b.top + 1) - sp.h / 2 + dy), look, f);
}

// ---- the ribbons in hands
// One picture over the pole's box; hands: [{ a, p, col, over }] → a path each.
function ribbonLayer(X, box) {
  const el = document.createElement("div");
  el.className = "md-ribbons";
  el.dataset.sfFixed = "";
  const x = Math.round(box.x - 40), y = Math.round(box.y - 4), w = Math.round(box.w + 80), h = Math.round(box.h + 12);
  el.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;pointer-events:none`;
  X.run.stage.insertBefore(el, X.run.stage.firstChild);
  X.run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
  const look = { wet: X.P.rain, pale: X.P.fog };
  return {
    el,
    draw(list, plait, knot) {
      const ox = Math.round(box.x + box.w / 2) - x, oy = Math.round(box.y) + 16 + plait * 12 - y;
      let s = "";
      list.forEach((r, i) => {
        const hx = r.x - x, hy = r.y - y, belly = X.P.storm ? 30 : X.P.wind ? 17 : 0;
        const mx = (ox + hx) / 2 + belly, my = (oy + hy) / 2 + (X.P.rain && !belly ? 5 : 0);
        const tied = knot && i < 3, on = r.x2 == null ? "" : ` L${r.x2 - x},${r.y2 - y}`; // through the second hand
        s += strand(tied ? `M${ox},${oy} Q${knot.x - x + (i - 1) * 24},${knot.y - y - 14} ${knot.x - x},${knot.y - y} Q${knot.x - x + (1 - i) * 18},${knot.y - y + 14} ${hx},${hy}${on}` : `M${ox},${oy} ${belly ? `Q${mx},${my} ` : ""}${hx},${hy}${on}`, r.col, look);
      });
      if (knot) { const kx = knot.x - x, ky = knot.y - y; list.slice(0, 3).forEach((r, i) => { s += strand(`M${kx - 9},${ky + (i - 1) * 6} Q${kx + 12},${ky - 9 + i * 7} ${kx - 5 + i * 5},${ky + 8}`, r.col, look); }); }
      el.innerHTML = svg(w, h, s, `data-ribbons="${list.length}"${knot ? " data-knot" : ""}`);
    },
    remove() { el.remove(); },
  };
}
const setPole = (d, o) => { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } };

// Where a child's ribbon ends: in the front hand; with both hands on it, on
// through the other; while pointing, in the hand that does not point.
function ribbonOf(a) {
  const p = a.el.dataset.pose in ARMS ? a.el.dataset.pose : "stand", end = { ...handAt(a, p, p === "point"), col: RIBBON[a.kind] };
  if (p === "grip" || p === "grip2") { const two = handAt(a, p, true); end.x2 = two.x; end.y2 = two.y; }
  return end;
}
// In a storm every child has both hands on the ribbon (the free hand only to point).
const held = (X, p) => (!X.P.storm || p === "point" ? p : /^(two|w1|w3|laugh|skip)$/.test(p) ? "grip2" : "grip");

// ---- the dance
// θ of dancer i after `turn` radians: two go one way, two the other.
const START = [{ a: Math.PI * 0.31, d: 1 }, { a: 0, d: -1 }, { a: Math.PI * 1.31, d: 1 }, { a: Math.PI, d: -1 }];
const startsFor = (n) => (n === 4 ? START : [{ a: Math.PI * 0.9, d: -1 }, { a: Math.PI * 0.1, d: 1 }]);
const near = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
// Where everybody is: → [{ x, y, d, p }], `tick` counts steps for the skip.
function ring(G, n, turn, R, tick, mode) {
  const s = startsFor(n), th = s.map((q) => q.a + q.d * turn);
  return th.map((t, i) => {
    const depth = Math.sin(t);
    let p = mode.walk || mode.both ? ["w0", "w1", "w2", "w3"][(tick >> 2) % 4] : (tick >> 2) % 2 ? "skip" : "hold";
    if (mode.both && !mode.still) p = (tick >> 2) % 2 ? "two" : "lean";
    // a meeting: the one going the other way is near; one ducks, one lifts
    let over = null;
    th.forEach((u, j) => { if (j !== i && s[j].d !== s[i].d && near(t, u) < 0.42) over = s[i].d > 0; });
    if (over != null && !mode.both) p = over ? "duck" : "high";
    const x = G.cx + Math.round(R * Math.cos(t)), y = G.gy - Math.round((1 - depth) * 4.5) + (p === "skip" ? -3 : 0);
    const vx = -Math.sin(t) * s[i].d;
    return { x, y, d: (mode.back ? -vx : vx) >= 0 ? 1 : -1, p, depth };
  });
}
function greenStage(X) {
  const b = X.poleBox, at = greenOn(X.card.width), cx = Math.round(b.x + b.w / 2);
  const side = b.x + b.w / 2 < X.card.l + X.card.width / 2 ? 1 : -1; // the side with more room
  setPole(X.pole, { side });
  return { cx, side, gy: Math.round(X.card.top - (X.card.cap ? 2 : 0)), R: Math.min(at.R, Math.floor(X.card.width / 2) - 40), kids: at.kids, four: at.kids.length === 4, box: b };
}
function dancers(X, G, names = G.kids) {
  return names.map((k) => { const a = actor(X, k); a.speed = 70; return a; });
}
function show(X, G, kids, L, spots, plait, knot) {
  spots.forEach((q, i) => {
    const a = kids[i], p = held(X, q.p), d = X.P.storm && p !== "point" ? (q.x <= G.cx ? 1 : -1) : q.d; // in a storm: facing the pole
    pose(X, a, p, d); put(X, a, q.x, q.y, d);
    a.el.style.zIndex = q.depth > 0 ? 3 : 1;
  });
  L.draw(kids.map(ribbonOf), plait, knot);
  if (X.P.rain && Math.random() < 0.12) { const a = kids[Math.floor(Math.random() * kids.length)], h = handAt(a, a.el.dataset.pose in ARMS ? a.el.dataset.pose : "stand"); dripAt(X, h.x, h.y); }
}
function dripAt(X, x, y) {
  const el = frameEl(X.S.drop, 0, x - 4, y, { cls: "md-drop" });
  el.dataset.sfFixed = "";
  X.run.stage.appendChild(el);
  X.run.fx(el, [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(14px)", opacity: 0 }], { duration: 600, easing: "ease-in", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
// ms of steps: f(t) every 70 ms.
async function steps(X, ms, f) {
  const n = Math.ceil(ms / 70);
  for (let i = 0; i <= n; i++) { f(i / n, i); await $(X.C.wait(70)); }
}
// The children come from both ends to the pole, take a ribbon each and walk out till it is taut.
async function gather(X, G, kids, L, plait, from) {
  const spots = ring(G, kids.length, 0, from, 0, { walk: true });
  // two from each end: the one for the inner place first, so nobody walks through another
  await $(Promise.all(kids.map((a, i) => {
    const side = spots[i].x < G.cx ? -1 : 1, edge = side < 0 ? X.card.l + EDGE : X.card.r - EDGE;
    const outer = spots.some((q, k) => k !== i && (q.x - G.cx) * side > 0 && Math.abs(q.x - G.cx) < Math.abs(spots[i].x - G.cx));
    return enter(X, a, edge, G.cx + side * (outer ? 46 : 16), G.gy, outer ? 800 : 0);
  })));
  const at = kids.map((a) => ({ x: a.x, y: a.y }));
  kids.forEach((a, i) => pose(X, a, held(X, "reach"), at[i].x < G.cx ? 1 : -1));
  L.draw(kids.map(ribbonOf), plait);
  setPole(X.pole, { held: true });
  await $(X.C.wait(600));
  await steps(X, 1800, (t, i) => {
    kids.forEach((a, k) => {
      const x = at[k].x + (spots[k].x - at[k].x) * t, y = at[k].y + (spots[k].y - at[k].y) * t;
      pose(X, a, held(X, ["w0", "w1", "w2", "w3"][(i >> 2) % 4]), x < G.cx ? 1 : -1); put(X, a, x, y); a.el.style.zIndex = spots[k].depth > 0 ? 3 : 1;
    });
    L.draw(kids.map(ribbonOf), plait);
  });
  kids.forEach((a) => pose(X, a, held(X, "hold"), a.x < G.cx ? 1 : -1));
  L.draw(kids.map(ribbonOf), plait);
}
function teacherBeside(X, G) {
  const t = actor(X, "teacher"), side = G.side;
  const x = Math.max(X.card.l + EDGE, Math.min(X.card.r - EDGE, G.cx + side * (G.R + 36)));
  return { a: t, x, side };
}
const idleTeacher = (X, t) => {
  if (!X.P.hot) return pose(X, t.a, "stand", -t.side);
  X.C.cycle(t.a, frameOf(t.a, "fan", -t.side), 2, 700, -t.side); // the hat goes to and fro
  t.a.el.dataset.pose = "fan";
};
async function letGo(X, G, kids, L, plait) {
  setPole(X.pole, { held: false, plait });
  X.run.fx(L.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" });
  await $(X.C.wait(400));
  L.remove();
}
async function dance(X, G, tangle) {
  const P = X.P;
  setPole(X.pole, { plait: 0, held: false });
  const kids = dancers(X, G), L = X.hold(ribbonLayer(X, G.box)), four = G.four;
  const tc = G.four ? teacherBeside(X, G) : null;
  if (tc) enter(X, tc.a, tc.side < 0 ? X.card.l + EDGE : X.card.r - EDGE, tc.x, G.gy, 3200).then(() => idleTeacher(X, tc), () => {});
  await gather(X, G, kids, L, 0, G.R);
  if (tc) { pose(X, tc.a, "whistle", -tc.side); X.run.later(300, () => rise(X.run, X.run.stage, X.S.note, tc.a.x - tc.side * 14, tc.a.y - 46, { up: 22, dx: -tc.side * 8 })); }
  await $(X.C.wait(1500));
  // over, under: the plait grows a hand's width every half round
  const walk = P.storm, mode = { both: walk }, turns = tangle ? 1.25 : 2.5, ms = tangle ? 6500 : walk ? 17000 : 13000;
  let level = 0, tick = 0;
  await steps(X, ms, (t, i) => {
    tick = i;
    const turn = t * turns * Math.PI * 2;
    if (!tangle) { const want = Math.min(PLAIT, Math.floor(turn / (Math.PI * 2) * 2.4)); if (want !== level) { level = want; setPole(X.pole, { plait: level }); } }
    const spots = ring(G, kids.length, turn, G.R, i, mode);
    if (tangle) spots.forEach((q, k) => { if (kids[k].kind === "cowlick" && q.p === "duck") q.p = "high"; });
    show(X, G, kids, L, spots, level);
  });
  if (tc) idleTeacher(X, tc);
  if (tangle) await knot(X, G, kids, L, turns * Math.PI * 2);
  else {
    // the ribbons get shorter, the children closer, shoulder to shoulder
    const from = ring(G, kids.length, turns * Math.PI * 2, G.R, 0, { walk: true });
    const order = from.map((q, i) => i).sort((a, b) => from[a].x - from[b].x || a - b);
    const to = []; order.forEach((i, k) => { to[i] = G.cx + Math.round((k - (kids.length - 1) / 2) * 25) + (k < kids.length / 2 ? -2 : 2); });
    await steps(X, 3000, (t, i) => {
      level = Math.min(PLAIT, level + (t > 0.5 && level < PLAIT ? 1 : 0));
      setPole(X.pole, level !== X.pole.data.plait ? { plait: level } : {});
      show(X, G, kids, L, from.map((q, k) => ({ x: q.x + (to[k] - q.x) * t, y: q.y + (G.gy - q.y) * t, d: to[k] < G.cx ? 1 : -1, p: ["w0", "w1", "w2", "w3"][(i >> 2) % 4], depth: 1 })), level);
    });
    setPole(X.pole, { plait: PLAIT });
    await steps(X, 3400, (t, i) => show(X, G, kids, L, to.map((x, k) => ({ x, y: G.gy, d: x < G.cx ? 1 : -1, p: (i >> 4) % 3 === 2 ? "hold" : "laugh", depth: 1 })), PLAIT));
  }
  await letGo(X, G, kids, L, tangle ? 0 : PLAIT);
  await $(Promise.all([
    ...kids.map((a, i) => walkOut(X, a, a.x < G.cx ? X.card.l + EDGE : X.card.r - EDGE, (i % 2) * 500)),
    ...(tc ? [walkOut(X, tc.a, tc.side < 0 ? X.card.l + EDGE : X.card.r - EDGE, 900)] : []),
  ]));
}
// Three ribbons in a knot; the girl with glasses points; three steps back and it opens.
async function knot(X, G, kids, L, turn) {
  const from = ring(G, kids.length, turn, G.R, 0, { walk: true });
  // in the order they stand: two on each side, a body apart
  const order = from.map((q, i) => i).sort((a, b) => from[a].x - from[b].x || a - b), to = [];
  // the girl with glasses stands inside, with somebody on each side of her
  const g = kids.findIndex((a) => a.kind === "tall"), gAt = order.indexOf(g);
  if (gAt === 0 || gAt === order.length - 1) { const k = gAt ? gAt - 1 : 1; [order[k], order[gAt]] = [order[gAt], order[k]]; }
  order.forEach((i, k) => { to[i] = { x: G.cx + [-G.R + 2, -32, 30, G.R][k], y: from[i].y }; });
  const at = { x: G.cx + 12, y: G.gy - 58 };
  const state = (p, xs, tie, dirs) => show(X, G, kids, L, xs.map((q, k) => ({ x: q.x, y: q.y, d: dirs ? dirs[k] : q.x < G.cx ? 1 : -1, p: p[k], depth: from[k].depth })), 1, tie);
  await steps(X, 700, (t, i) => state(kids.map(() => "w" + ((i >> 2) % 4)), from.map((q, k) => ({ x: q.x + (to[k].x - q.x) * t, y: q.y })), at));
  setPole(X.pole, { plait: 1 });
  state(kids.map(() => "lean"), to, at);
  await $(X.C.wait(3000));
  const P = kids.map((a, i) => (i === g ? "think" : "lean"));
  state(P, to, at);
  await $(X.C.wait(2000));
  for (const n of [-1, 1]) {
    // once to each side: "you there", "you there"
    const who = order[order.indexOf(g) + n];
    state(kids.map((a, i) => (i === g ? "point" : "lean")), to, at, to.map((q, i) => (i === g ? n : q.x < G.cx ? 1 : -1)));
    await $(X.C.wait(1500));
    state(kids.map((a, i) => (i === who ? "high" : i === g ? "think" : "lean")), to, at);
    await $(X.C.wait(800));
  }
  const back = to.map((q) => ({ x: q.x + (q.x < G.cx ? -15 : 15), y: q.y }));
  for (let n = 0; n < 3; n++) await steps(X, 700, (t, i) => state(kids.map(() => (t < 0.7 ? "w0" : "w1")), to.map((q, k) => ({ x: q.x + (back[k].x - q.x) * (n + t) / 3, y: q.y })), n < 2 ? at : null));
  setPole(X.pole, { plait: 0 });
  state(kids.map(() => "laugh"), back, null);
  await $(X.C.wait(1500));
}
async function undo(X, G, D) {
  setPole(X.pole, { plait: PLAIT, held: false, flowers: false });
  const kids = dancers(X, G), L = X.hold(ribbonLayer(X, G.box));
  const q = actor(X, "queen");
  const side = G.side;
  const qx = Math.max(X.card.l + EDGE, Math.min(X.card.r - EDGE, G.cx + side * (G.R + 36)));
  q.speed = 60;
  const crown = crownOn(X, q);
  enter(X, q, side < 0 ? X.card.l + EDGE : X.card.r - EDGE, qx, G.gy, 3000).then(() => pose(X, q, "stand", -side), () => {});
  await gather(X, G, kids, L, PLAIT, G.R);
  await $(X.C.wait(800));
  let level = PLAIT;
  await steps(X, 9000, (t, i) => {
    const want = Math.max(0, Math.ceil(PLAIT * (1 - t * 1.05)));
    if (want !== level) { level = want; setPole(X.pole, { plait: level }); }
    show(X, G, kids, L, ring(G, kids.length, -t * Math.PI * 2.5, G.R, i >> 1, { walk: true, back: true }), level);
  });
  setPole(X.pole, { plait: 0 });
  await letGo(X, G, kids, L, 0);
  await $(Promise.all(kids.map((a, i) => walkOut(X, a, a.x < G.cx ? X.card.l + EDGE : X.card.r - EDGE, (i % 2) * 500))));
  // the Queen lays her crown at the foot of the pole: always in her hands, then in the grass
  const lie = { x: G.cx + side * WREATH, y: Math.round(X.poleBox.y + X.poleBox.h - 1) };
  await $(enter2(X, q, lie.x + side * 17, G.gy));
  pose(X, q, "ear", -side); // both hands' work starts at her head
  await $(X.C.wait(500));
  // the crown is where her hand is: it moves only when the hand does
  const c = thing(X, X.S.crown, "crown", 0, 0);
  const inHandNow = (p) => { const h = handAt(q, p); X.C.place(c, h.x, h.y + 4, 1); };
  inHandNow("ear");
  crown.remove();
  await $(X.C.wait(700));
  for (const p of ["reach", "stoop"]) {
    pose(X, q, p, -side);
    inHandNow(p);
    await $(X.C.wait(800));
  }
  // down on the grass, at the one place where it stays
  await $(X.C.move(c.el, [X.C.at(c, c.x, c.y), X.C.at(c, lie.x, lie.y)], 300, "ease-in"));
  X.C.place(c, lie.x, lie.y, 1);
  await $(X.C.wait(600));
  diaryMark(D, "undone");
  setPole(X.pole, { flowers: true });
  fade(X, c, 0, 400);
  pose(X, q, "stand", -side);
  await $(X.C.wait(1400));
  await $(walkOut(X, q, side < 0 ? X.card.l + EDGE : X.card.r - EDGE));
}
async function enter2(X, a, x, y) { await $(walk(X, a, { ...X.L, y }, x)); pose(X, a, "stand"); return true; }

// ---- the other scenes on the green
// The crown on a head: a layer on the figure's own grid (in the snow, on the hat).
const straight = (X) => (X.P.snow ? 3 : 0);
const crownOn = (X, a, f = straight(X)) => wearFrame(a.el, X.S.headCrown, (a.w - X.S.headCrown.w) / 2, (a.h - X.S.headCrown.h) / 2, "crown", f);
async function crownScene(X, G, D) {
  setPole(X.pole, { plait: 0, held: false });
  const four = G.four, side = G.side;
  const lo = X.card.l + EDGE, hi = X.card.r - EDGE, from = side > 0 ? hi : lo;
  const qx = Math.max(lo + 40, Math.min(hi - 40, G.cx + side * 40));
  const q = actor(X, "queen"), small = actor(X, "small"), t = four ? actor(X, "teacher") : null;
  q.speed = 55; small.speed = 55;
  const crownEl = () => thing(X, X.S.crown, "crown", 0, 0);
  let worn = four ? null : crownOn(X, q);
  const tx = qx + side * 27, sx = qx - side * 26;
  const comes = [enter(X, q, from, qx, G.gy, 0), enter(X, small, side > 0 ? lo : hi, sx, G.gy)];
  let held = null;
  if (t) {
    t.speed = 55;
    const h = handOf("teacher", "point"), sp = X.S.crown;
    held = wearFrame(t.el, sp, Math.round(2 * h[0] + 3 - sp.w / 2), Math.round(2 * h[1] + 4 - sp.h / 2), "held");
    comes.push((async () => { await $(X.C.wait(900)); put(X, t, from, G.gy, -side); fade(X, t, 1); await $(walk(X, t, X.L, tx)); pose(X, t, "point", -side); return true; })());
  }
  await $(Promise.all(comes));
  pose(X, q, "stand", side); pose(X, small, "stand", side);
  await $(X.C.wait(1200));
  const head = () => { const h = headAt(q, "stand"); return { x: h.x, y: h.y + 3 - (X.P.snow ? 2 : 0) }; };
  if (t) {
    const h = handAt(t, "point");
    const crown = crownEl(); X.C.place(crown, h.x, h.y + 4, 1);
    held.remove();
    const to = head();
    await $(X.C.move(crown.el, [X.C.at(crown, h.x, h.y + 4), X.C.at(crown, (h.x + to.x) / 2, to.y - 5), X.C.at(crown, to.x, to.y)], 1400, "ease-in-out"));
    X.C.place(crown, to.x, to.y, 1);
    worn = crownOn(X, q);
    crown.el.remove();
    await $(X.C.wait(900));
    idleTeacher(X, { a: t, side });
  } else {
    await $(X.C.wait(1500));
  }
  diaryMark(D, "crowned");
  // it slips over one eye
  const turn = (f) => setFrame(worn, X.S.headCrown, f);
  turn(1);
  await $(X.C.wait(250));
  turn(2);
  q.el.dataset.slipped = "1";
  await $(X.C.wait(1500));
  pose(X, q, "eyes", side);
  await $(X.C.wait(2500));
  // the very small boy, on tiptoe, pushes it straight with one finger
  await $(enter2(X, small, qx - side * 24, G.gy));
  pose(X, small, "tiptoe", side);
  await $(X.C.wait(1800));
  turn(1);
  await $(X.C.wait(500));
  turn(straight(X));
  delete q.el.dataset.slipped;
  pose(X, q, "stand", side);
  await $(X.C.wait(900));
  pose(X, small, "stand", side);
  if (t) pose(X, t, "arms", -side);
  await $(X.C.wait(1500));
  if (t) pose(X, t, "stand", -side);
  await $(Promise.all([walkOut(X, q, from, t ? 900 : 0), walkOut(X, small, side > 0 ? lo : hi), ...(t ? [walkOut(X, t, from)] : [])]));
}
const jackSprite = (X) => (X.P.snow ? X.S.jackSnow : X.S.jack);
async function jackWalk(X, j, x, y) {
  const from = j.x, ms = (Math.abs(x - from) / 26) * 1000, d = x > from ? 1 : -1;
  await steps(X, ms, (t, i) => { X.C.pose(j, X.P.wind ? 8 : (i >> 2) % 2, X.P.wind ? 1 : d); j.el.dataset.pose = "walk"; X.C.place(j, from + (x - from) * t, y - (X.P.wind ? (i >> 2) % 2 : 0), X.P.wind ? 1 : d); });
}
async function shake(X, j) {
  j.el.dataset.pose = "shake";
  for (let i = 0; i < 10; i++) {
    X.C.pose(j, 6 + (i % 2), j.d);
    if (i % 3 === 0) [-20, 22].forEach((dx) => dripAt(X, j.x + dx, j.y - 30));
    await $(X.C.wait(110));
  }
  X.C.pose(j, 0, j.d);
}
async function jackScene(X, G) {
  setPole(X.pole, { plait: 0, held: false });
  const lo = X.card.l + EDGE + 8, hi = X.card.r - EDGE - 8;
  const side = G.side;
  const from = side > 0 ? hi : lo, away = side > 0 ? lo : hi;
  const stop = Math.max(lo + 36, Math.min(hi - 36, G.cx + side * 34));
  const j = X.C.actor(jackSprite(X), "jack");
  j.el.style.opacity = "0";
  X.C.place(j, from, G.gy, -side); X.C.pose(j, 0, -side);
  fade(X, j, 1, 600);
  const small = actor(X, "small");
  small.speed = 40;
  const smallFrom = side > 0 ? lo : hi;
  const entering = enter(X, small, smallFrom, stop - side * 70, G.gy, 1200);
  entering.catch(() => {});
  await jackWalk(X, j, stop, G.gy);
  if (X.P.wind) X.C.pose(j, 8, 1);
  j.el.dataset.pose = "turn";
  for (const f of [2, 3, 2, 3, 0]) { X.C.pose(j, f, -j.d); j.d = -j.d; await $(X.C.wait(420)); }
  X.C.pose(j, X.P.wind ? 8 : 0, X.P.wind ? 1 : -side);
  j.el.dataset.pose = "stand";
  if (X.P.rain) await shake(X, j);
  await entering;
  // he walks right up, on tiptoe, his face at the leaves, and parts them with a hand
  await $(enter2(X, small, stop - side * 29, G.gy));
  const to = -side;
  if (!X.P.wind) X.C.pose(j, 9, to);
  small.el.style.zIndex = 4; // his face and hand are in front of the leaves
  pose(X, small, "peek", side);
  await $(X.C.wait(2800));
  // he steps back; the cone bows to him, all in one piece; he bows too
  X.C.pose(j, X.P.wind ? 8 : 0, X.P.wind ? 1 : to);
  const near = small.x;
  await steps(X, 700, (t, i) => { pose(X, small, ["w0", "w1", "w2", "w3"][(i >> 2) % 4], side); put(X, small, near - side * 14 * t, G.gy, side); });
  pose(X, small, "stand", side);
  X.C.pose(j, 4, to); await $(X.C.wait(250));
  X.C.pose(j, 5, to); j.el.dataset.pose = "bow";
  await $(X.C.wait(900));
  pose(X, small, "bow", side);
  await $(X.C.wait(2200));
  X.C.pose(j, 4, to); pose(X, small, "stand", side); await $(X.C.wait(250));
  X.C.pose(j, 0, to); j.el.dataset.pose = "stand";
  await $(X.C.wait(700));
  if (X.P.rain) await shake(X, j);
  const gone = walkOut(X, small, smallFrom);
  gone.catch(() => {});
  await $(X.C.wait(1600));
  X.run.later((Math.abs(away - j.x) / 26) * 1000 - 600, () => X.run.fx(j.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }));
  await Promise.all([jackWalk(X, j, away, G.gy), gone]);
  j.el.style.opacity = "0";
}
async function greenScene(X, G) {
  setPole(X.pole, { plait: 0, held: false, flowers: true });
  const lo = X.card.l + EDGE, hi = X.card.r - EDGE, side = G.side, d = -side;
  const from = side > 0 ? hi : lo, away = side > 0 ? lo : hi, at = G.cx + side * (WREATH + 24), y = G.gy + 1;
  await $(X.C.wait(1200));
  const h = X.C.actor(X.S.hog, "hedgehog");
  h.el.style.opacity = "0";
  X.C.place(h, from, y, d);
  X.C.pose(h, 0, d);
  fade(X, h, 1, 700);
  const go = async (x, speed = 30) => {
    X.C.cycle(h, 0, 2, 320, d);
    h.el.dataset.pose = "walk";
    await $(X.C.move(h.el, [X.C.at(h, h.x, y), X.C.at(h, x, y)], (Math.abs(x - h.x) / speed) * 1000));
    X.C.place(h, x, y, d);
    X.C.pose(h, 0, d);
  };
  await go(at);
  h.el.dataset.pose = "sniff";
  for (let i = 0; i < 8; i++) { X.C.pose(h, i % 2 ? 3 : 2, d); await $(X.C.wait(450)); } // the nose goes down and up
  X.run.later((Math.abs(away - at) / 30) * 1000 - 700, () => X.run.fx(h.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" }));
  await go(away);
  h.el.style.opacity = "0";
}

// ---- under the tower
// Where the crowd stands: beside the tower, on the side with more room.
function towerStage(X) {
  const b = X.towerBox, c = X.card, gy = Math.round(c.top - (c.cap ? 2 : 0));
  const right = c.r - (b.x + b.w), left = b.x - c.l, d = right >= left ? 1 : -1;
  const near = d > 0 ? b.x + b.w : b.x, room = Math.max(right, left);
  const gap = Math.max(22, Math.min(36, (room - 20) / 3));
  return { b, gy, d, near, gap, spot: (i) => Math.max(c.l + EDGE, Math.min(c.r - EDGE, near + d * (12 + i * gap))), from: d > 0 ? c.r - EDGE : c.l + EDGE };
}
function crowd(X, S) {
  const old = actor(X, "sitter", "oldwoman"), lady = actor(X, "ladyShoes", "ladyeve"), gent = actor(X, "gentShoes", "gent");
  return { old, lady, gent, all: [old, lady, gent] };
}
function blossom(X, a, p = "stand") {
  return onHead(X, a, X.S.sprig, "blossom", X.P.snow || X.P.rain ? -2 : 2, p, -5);
}
// The crowd already at the tower (dawn): the old woman seated, the two in place.
async function atTower(X, S, c) {
  const to = -S.d;
  c.all.forEach((a) => blossom(X, a, a === c.old ? "sit" : "stand"));
  put(X, c.old, S.spot(0), S.gy, to); pose(X, c.old, "sit", to); fade(X, c.old, 1);
  await $(Promise.all([enter(X, c.lady, S.from, S.spot(1), S.gy), enter(X, c.gent, S.from, S.spot(2), S.gy, 700)]));
  pose(X, c.lady, "stand", to); pose(X, c.gent, "stand", to);
}
async function waiting(X, S) {
  const c = crowd(X), to = -S.d;
  blossom(X, c.old, "sit");
  put(X, c.old, S.spot(0), S.gy, S.d); pose(X, c.old, "sit", S.d); fade(X, c.old, 1);
  await $(X.C.wait(800));
  await $(Promise.all([enter(X, c.lady, S.from, S.spot(1), S.gy), enter(X, c.gent, S.from, S.spot(1) + S.d * 30, S.gy, 900)]));
  pose(X, c.lady, "stand", to); pose(X, c.gent, "stand", to);
  await $(X.C.wait(700));
  // a twig of blossom, broken in two
  const h = handAt(c.old, "sit");
  const twig = thing(X, X.S.twig, "twig", h.x + S.d * 2, h.y + 6);
  fade(X, twig, 1, 1);
  pose(X, c.old, "reach", S.d);
  const h2 = handAt(c.old, "reach");
  X.C.place(twig, h2.x + S.d * 4, h2.y + 6, 1);
  await $(X.C.wait(1200));
  twig.el.remove();
  const halves = [0, 1].map((i) => thing(X, X.S.sprig, "half", h2.x + S.d * (1 + i * 5), h2.y + 3 - i)); // both in her hand
  await $(X.C.wait(900));
  for (const [i, a] of [[0, c.lady], [1, c.gent]]) {
    const half = halves[i];
    // up to her hand, and bent to take it
    await $(enter2(X, a, half.x + S.d * 17, S.gy));
    pose(X, a, "duck", to);
    const t = handAt(a, "duck");
    await $(X.C.move(half.el, [X.C.at(half, half.x, half.y), X.C.at(half, t.x, t.y + 3)], 350, "ease-in-out"));
    X.C.place(half, t.x, t.y + 3, 1);
    await $(X.C.wait(600));
    pose(X, a, "ear", to); // the half goes up in the hand
    const e = handAt(a, "ear");
    X.C.place(half, e.x, e.y + 2, 1);
    await $(X.C.wait(800));
    blossom(X, a);
    half.el.remove();
    pose(X, a, "stand", to);
    if (!i) await $(enter2(X, a, S.spot(2) + S.d * 8, S.gy));
    pose(X, a, "stand", to);
  }
  pose(X, c.old, "sit", S.d);
  await $(X.C.wait(1000));
  // one after another they fade where they stand
  await $(fade(X, c.lady, 0, 600));
  await $(fade(X, c.gent, 0, 600));
  await $(fade(X, c.old, 0, 700));
}
function noteDown(X, x, y0, y1, ms, dx) {
  const el = frameEl(X.S.note, 0, x - 7, y0, { cls: "md-note" });
  el.dataset.sfFixed = "";
  X.run.stage.appendChild(el);
  const y = y1 - y0;
  X.run.fx(el, [{ transform: "translate(0,0)", opacity: 0 }, { transform: `translate(${dx * 0.3}px,${y * 0.2}px)`, opacity: 1, offset: 0.2 }, { transform: `translate(${dx * 0.8}px,${y * 0.8}px)`, opacity: 1, offset: 0.8 }, { transform: `translate(${dx}px,${y}px)`, opacity: 0 }], { duration: ms, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
function peal(X, x, y, side, n = 1) {
  const el = frameEl(X.S.bell, side > 0 ? 0 : 1, x - 8, y - 10, { cls: "md-bell" });
  el.dataset.sfFixed = "";
  X.run.stage.appendChild(el);
  X.run.fx(el, [{ transform: "translate(0,0) scale(.7)", opacity: 0 }, { transform: `translate(${side * 8 * n}px,-2px) scale(1.2)`, opacity: 1, offset: 0.3 }, { transform: `translate(${side * 24 * n}px,-6px) scale(1.5)`, opacity: 0 }], { duration: 800, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}
// No card has room for a figure under the strip: the tower's foot alone, and
// the notes come down from above the card's edge.
const BARE = 56; // px of band a figure needs
async function bare(X, S, sing) {
  const cx = S.b.x + S.b.w / 2, top = X.card.top - Math.max(0, Math.min(40, X.card.room)) - 6;
  for (let i = 0; i < 12; i++) {
    if (sing) noteDown(X, cx + ((i % 3) - 1) * 16, top, X.card.top + 26, 2600, S.d * (20 + (i % 4) * 16));
    await $(X.C.wait(1500));
  }
}
async function choir(X, S) {
  const c = crowd(X), to = -S.d, td = X.tower, low = S.b.h < 90;
  await atTower(X, S, c);
  setPole(td, { light: true, choir: !low });
  await $(X.C.wait(2500));
  c.all.forEach((a) => pose(X, a, "lookup", a === c.old ? S.d : to));
  pose(X, c.old, "lookup", to);
  if (X.P.freezing) setPole(td, { breath: true });
  await $(X.C.wait(1500));
  const top = S.b.y + (low ? -30 : 20), cx = S.b.x + S.b.w / 2;
  for (let i = 0; i < 9; i++) {
    noteDown(X, cx + ((i % 3) - 1) * 16, top, S.gy - 66, 4200, S.d * (20 + (i % 4) * 16));
    await $(X.C.wait(1500));
  }
  await $(X.C.wait(4500)); // the last note has gone; nobody moves
  setPole(td, { breath: false });
  X.tower.data.bells = true;
  for (let i = 0; i < 9; i++) {
    peal(X, cx + (i % 2 ? 26 : -26), Math.max(S.b.y + 22, S.gy - 120), i % 2 ? 1 : -1, 1.4);
    if (i === 1) c.all.forEach((a) => { if (a !== c.old) pose(X, a, "arms", to); else pose(X, a, "arms", to); });
    await $(X.C.wait(500));
  }
  await $(X.C.wait(2000));
  c.all.forEach((a) => pose(X, a, a === c.old ? "sit" : "stand", a === c.old ? S.d : to));
  await $(X.C.wait(800));
  await $(Promise.all([walkOut(X, c.lady, S.from), walkOut(X, c.gent, S.from, 300)]));
  await $(fade(X, c.old, 0, 700));
  setPole(td, { light: false, choir: false });
}
async function morris(X, S) {
  const c = X.card, n = towerOn(c.width).dancers, gent = actor(X, "gent");
  blossom(X, gent);
  const lo = c.l + EDGE, hi = c.r - EDGE, W = hi - lo;
  const edge = S.d > 0 ? hi - S.near : S.near - lo, span = Math.max(150, Math.min(edge - 40, 300)), mid = S.d > 0 ? Math.min(hi - span / 2 - 34, S.near + span / 2 + 4) : Math.max(lo + span / 2 + 34, S.near - span / 2 - 4);
  const step = n === 4 ? Math.min(62, span / 4) : 50;
  const xs = Array.from({ length: n }, (_, i) => Math.round(mid + (i - (n - 1) / 2) * step));
  const M = xs.map((_, i) => actor(X, i % 2 ? "morris2" : "morris", "morris"));
  M.forEach((a) => (a.speed = 80));
  const gx = S.d > 0 ? Math.min(hi, xs[n - 1] + 40) : Math.max(lo, xs[0] - 40);
  const face = (i) => (i % 2 ? -1 : 1);
  await $(Promise.all([
    ...M.map((a, i) => enter(X, a, S.from, xs[i], S.gy, (S.d > 0 ? i : n - 1 - i) * 600)),
    enter(X, gent, S.from, gx, S.gy, n * 600),
  ]));
  M.forEach((a, i) => pose(X, a, "stand", face(i)));
  pose(X, gent, "stand", gx > mid ? -1 : 1);
  await $(X.C.wait(700));
  const gd = gx > mid ? -1 : 1;
  const leap = async (a, x, d) => {
    pose(X, a, "stoop", d); await $(X.C.wait(220));
    pose(X, a, a.kind === "gent" ? "arms" : "arms", d);
    await steps(X, 770, (t) => put(X, a, x, S.gy - Math.round(14 * 4 * t * (1 - t)), d));
    pose(X, a, "stand", d);
    return true;
  };
  for (let k = 0; k < 6; k++) {
    const all = M.map((a, i) => leap(a, xs[i], face(i)));
    const late = (async () => { await $(X.C.wait(850)); return leap(gent, gx, gd); })();
    late.catch(() => {});
    X.run.later(950, () => xs.forEach((x, i) => { if (i % 2 === k % 2 || n === 2) peal(X, x + face(i) * -16, S.gy - 12, -face(i), 0.6); }));
    await $(Promise.all(all));
    await $(late);
    await $(X.C.wait(500));
  }
  await $(Promise.all([...M.map((a, i) => walkOut(X, a, S.from, (S.d > 0 ? n - 1 - i : i) * 500)), walkOut(X, gent, S.from)]));
}

// ---- no card for it: along the bottom of the screen
async function bottom(X) {
  const { C, P, L } = X, y = L.y, w = innerWidth;
  if (P.cell <= 1) { // the crowd's three walk home under no tower
    const c = [actor(X, "oldwoman"), actor(X, "ladyShoes", "ladyeve"), actor(X, "gentShoes", "gent")];
    c.forEach((a) => blossom(X, a));
    await $(Promise.all(c.map((a, i) => { a.speed = 40; put(X, a, -30 - i * 38, y, 1); a.el.style.opacity = "1"; a.el.dataset.pose = "walk"; return walk(X, a, L, w + 110 - i * 38); })));
  } else if (P.cell <= 3) { // two children skip round the walking Jack
    const j = C.actor(jackSprite(X), "jack"), kids = [actor(X, "tall"), actor(X, "small")];
    const layer = document.createElement("div");
    X.run.stage.insertBefore(layer, X.run.stage.firstChild);
    X.hold({ remove: () => layer.remove() });
    const from = -90, to = w + 90;
    await steps(X, ((to - from) / 28) * 1000, (t, i) => {
      const x = from + (to - from) * t;
      X.C.place(j, x, y, 1); X.C.pose(j, (i >> 2) % 2, 1); j.el.style.zIndex = 2;
      let s = "";
      kids.forEach((a, k) => {
        const th = i * 0.055 + k * Math.PI, front = Math.sin(th) > 0, d = -Math.sin(th) >= 0 ? 1 : -1;
        pose(X, a, held(X, (i >> 2) % 2 ? "skip" : "hold"), d); put(X, a, x + Math.round(52 * Math.cos(th)), y - ((i >> 2) % 2 ? 3 : 0), d);
        a.el.style.zIndex = front ? 3 : 1; a.el.style.opacity = "1";
        const h = ribbonOf(a);
        s += strand(`M${h.x2 == null ? "" : `${h.x2},${h.y2} L`}${h.x},${h.y} q${-d * 12},-10 ${-d * 22},6 t${-d * 18},12`, RIBBON[a.kind], { wet: P.rain, pale: P.fog });
      });
      layer.innerHTML = `<svg data-ribbons="2" width="${w}" height="70" viewBox="0 ${y - 70} ${w} 70" style="position:fixed;left:0;top:${y - 70}px" ${PIXEL}>${s}</svg>`;
    });
  } else { // the teacher takes two children home, the ribbons under her arm
    const c = [actor(X, "teacherRoll", "teacher"), actor(X, "tall"), actor(X, "small")];
    await $(Promise.all(c.map((a, i) => { a.speed = 40; put(X, a, w + 30 + i * 36, y, -1); a.el.style.opacity = "1"; a.el.dataset.pose = "walk"; return walk(X, a, L, -110 + i * 36); })));
  }
}

async function mayDay(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "mdDate", { st: {} });
  const P = planOf(ctx, D.st), look = LOOKS.of(ctx);
  const S = SMALL(), F = { ...FIGURES[P.wear](), ...(P.wind ? BLOWN[P.wear]() : {}) };
  const at = places(run, P);
  const drawn = { snow: P.snow, wind: P.wind, wet: P.rain, pale: P.fog, fog: P.fog, night: P.night };
  const scene = P.scene;
  const onTower = scene === "waiting" || scene === "choir" || scene === "morris";
  const pole = at.pole && greenOn(at.pole.width) ? poleDecor(run, at.pole, P, drawn) : null;
  const tower = at.tower && P.tower ? towerDecor(run, at.tower, P, drawn, scene === "morris" && !towerOn(at.tower.width).foot) : null;
  const card = onTower ? at.tower : pole ? at.pole : null;
  const stageDecor = onTower ? tower : pole;
  if (card && (!stageDecor || stageDecor.dead)) return;
  diaryMark(D, "n", { ...D.st.n, [P.cell]: ((D.st.n && D.st.n[P.cell]) || 0) + 1 });
  if (run.stage.dataset) { run.stage.dataset.mdScene = card ? scene : "bottom"; }
  // no card wide enough for the pole (the tower's card only, say): the figures along the bottom
  await run.sleep(card ? 700 : 0);
  if (card && !run.calm()) return; // a scroll or a dialog came meanwhile: no new pass now
  const L = card ? cardLeg(card, -1, EDGE) : edgeLeg(-1, 40);
  const own = [];
  const ok = await castPass(run, { legs: card ? [L] : null, speed: 62, cycle: 480, stand: POSE.stand, halt: () => { own.forEach((o) => o.remove()); setPole(pole, { held: false }); } }, async (C) => {
    const X = { run, ctx, P, S, F, C, L, card, look, pole, tower, hold: (o) => (own.push(o), o) };
    try {
      if (!card) await bottom(X);
      else {
        const box = firstBox(stageDecor);
        if (!box) return false;
        if (onTower) {
          X.towerBox = box;
          const St = towerStage(X);
          await (card.room < BARE ? bare(X, St, scene !== "waiting") : scene === "waiting" ? waiting(X, St) : scene === "choir" ? choir(X, St) : morris(X, St));
        } else {
          X.poleBox = box;
          const G = greenStage(X);
          if (scene === "crown") await crownScene(X, G, D);
          else if (scene === "dance") await dance(X, G, false);
          else if (scene === "tangle" && G.four) await dance(X, G, true);
          else if (scene === "tangle" || scene === "jack") await jackScene(X, G);
          else if (scene === "undo") await undo(X, G, D);
          else await greenScene(X, G);
        }
      }
    } catch (e) { if (e !== STOP) throw e; return false; }
    return true;
  });
  own.forEach((o) => o.remove());
  if (ok) await run.sleep(900);
  return ok;
}

defineSeason({
  id: "may-day-gb",
  name: "May Day",
  since: "0.3.4",
  version: 2,
  cultures: ["uk"],
  date: DATE.fixed(5, 1),
  region: "England",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: mayDay,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a child with a ribbon", select: '[data-sf-actor="tall"]' },
    decor: { name: "the maypole", id: "md-maypole", min: 1 },
  },
  internals: { ART, MD_PAL, CAST, POSE, POSES, PARTS: { lead: { days: 0 }, after: { days: 0 } }, planOf, sceneOf, greenOn, towerOn, ring, personFrame, handOf, bodyOf, poleHtml, towerHtml, held, ribbonOf, SKIRTS, WREATH },
});

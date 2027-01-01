// halloween-gb: Halloween in Scotland, 31 October (a father hollows a turnip, apples are dooked for and treacle scones bitten on their strings, and three home-made ghosts do a turn at a neighbour's door before they get anything)
//
// Guising, not trick-or-treating: a song, a juggle or a poem comes first. The
// lantern is a pale turnip with a purple crown, never an orange pumpkin. Masks
// are plain and come off, nobody has a painted face, and no child handles the
// knife or the candle. The nuts in the fire are history on one source. The
// family, the neighbour, the turns, the hours and the weather are the show's
// own. No umbrellas: a guiser performs with both hands.

// ---- art
const HG_PAL = {
  ...PAL,
  R: "#c4572a", C: "#2b1b17", W: "#e9e9f0", q: "#9a6440", Q: "#7a4a2e", J: "#8a5a34", j: "#6c4224", T: "#4a4658",
  G: "#c14d52", H: "#f0b9a2", B: "#3f6fb5", D: "#2c5290", M: "#4a9a55", N: "#347340", P: "#7d4c96", p: "#5d3672",
  K: "#8b7b63", z: "#5f513f", 1: "#3f857c", 2: "#2d645f", 3: "#cfba68", 4: "#9aa0a9", 5: "#747a85", 6: "#cdd4e3",
  Y: "#d99a2b", h: "#c8a46a", x: "#e2735c", m: "#8d3430", i: "#dbe9fb", S: "#c3d6f0",
  V: "#8e4a92", U: "#6c316f", L: "#f4df7e", c: "#d9c97f", E: "#d9480f", F: "#ffd23a", f: "#fff0a0",
  t: "#c9a06a", I: "#7c7f88", A: "#5b5e66", O: "#aeb1ba", X: "#5d3a1e",
};
const GW = 31, GH = 30, FLOOR = 29, MID = 15;
// each figure: legs, torso, half widths, hair and colours
const FIG = {
  father: { leg: 9, torso: 9, w: 6, hair: "R", skin: "s", top: "J", arm: "j", low: "T", shoe: "k", sleeveUp: true },
  girl: { leg: 7, torso: 7, w: 6, hair: "R", bun: true, skin: "s", top: "G", arm: "d", low: "T", shoe: "a", check: "H" },
  boy: { leg: 6, torso: 6, w: 6, hair: "C", curls: true, skin: "q", top: "B", arm: "D", low: "T", shoe: "k" },
  small: { leg: 4, torso: 5, w: 5, hair: "R", fringe: true, skin: "s", top: "M", arm: "N", low: "D", shoe: "a" },
  neigh: { leg: 6, torso: 8, w: 7, hair: "W", skin: "s", top: "P", arm: "p", low: "K", shoe: "a", skirt: true, brows: true },
};
// Poses. f, b: the front and back hand from their shoulder; e: the front elbow; lean: the head forward; drop:
// the upper body lower; head: [dx, dy]; eyes: o l r big shut; mouth: n o s; legs: stand, split, lift, sit.
const REST = { f: [1, 6], b: [-1, 6] };
const POSES = {
  w0: { legs: "split", f: [3, 5], b: [-3, 5] }, w1: { legs: "stand" }, w2: { legs: "split2", f: [-1, 6], b: [2, 5] }, w3: { legs: "lift" },
  stand: {},
  c0: { legs: "split", f: [7, 0] }, c1: { legs: "stand", f: [7, 0] },
  cb0: { legs: "split", b: [-7, -1] }, cb1: { legs: "stand", b: [-7, -1] },
  carry: { f: [7, 0] }, carryB: { b: [-7, -1] },
  // the smallest holds things high, so that they hang clear of the step
  l0: { legs: "split", f: [8, -5], b: [-7, -1] }, l1: { legs: "stand", f: [8, -5], b: [-7, -1] },
  lamp: { f: [8, -5], b: [-7, -1] }, offer: { f: [9, -3] },
  hold2: { f: [9, 0], b: [11, 2], lean: 1 },
  dig: { f: [8, 3], e: [5, -3], b: [10, 2], lean: 2, head: [0, 1], mouth: "o" }, dig2: { f: [9, 1], e: [4, -4], b: [10, 2], lean: 2, head: [0, 1] },
  look: { f: [6, -3], lean: 0, head: [1, 0] },
  behind: { f: [-5, 3], b: [-3, 3] },
  biteUp: { f: [-5, 3], b: [-3, 3], head: [2, -1], mouth: "o" },
  peer: { f: [-4, 3], b: [-3, 4], lean: 3, head: [1, 0], eyes: "big" },
  knock: { f: [10, -2], lean: 3, mouth: "s" }, knock2: { f: [8, -2], lean: 3 },
  reach: { f: [9, 1], lean: 2 }, reachHi: { f: [8, -5], lean: 1 }, reachLow: { f: [8, 5], b: [-7, -1], lean: 3, drop: 2, head: [1, 1] },
  give: { f: [10, 2], lean: 4, head: [0, 1] },
  // the hand coming down with the candle into the turnip
  tuck1: { f: [8, -3], lean: 1 }, tuck2: { f: [8, -1], lean: 1, head: [0, 1] }, tuck3: { f: [8, 1], lean: 1, head: [0, 1] }, take: { f: [-1, 3], b: [-1, 4], head: [-1, 1] },
  out: { f: [8, 1] },
  up: { f: [6, -7], b: [8, -6] },
  jug1: { f: [7, -1], b: [3, 4], head: [0, -1], eyes: "big" }, jug2: { f: [5, 4], b: [9, -2], head: [0, -1], eyes: "big" },
  nose: { f: [7, -2], b: [-1, 6], head: [0, -2], eyes: "big" },
  sing: { f: [-3, 2], e: [3, 4], head: [-1, -2], mouth: "o", eyes: "shut" }, sing2: { f: [-3, 1], e: [3, 3], head: [0, -2], mouth: "o", eyes: "shut" },
  talk: { mouth: "o", head: [1, 0] }, talk2: { mouth: "s", head: [1, 0] },
  push: { f: [9, 2], lean: 2 },
  show: { f: [9, -5], b: [-8, -5], eyes: "big", mouth: "o" },
  cling: { f: [9, -3], b: [-9, 1] },
  bow: { f: [3, 7], b: [-4, 5], lean: 6, drop: 2, head: [1, 3], eyes: "shut" },
  bend: { f: [5, 5], b: [-2, 6], lean: 5, drop: 1, head: [0, 1] },
  dive: { f: [-6, 3], b: [-4, 3], lean: 8, drop: 4, head: [1, 5], mouth: "o" },
  deep: { f: [-6, 2], b: [-4, 2], lean: 8, drop: 4, head: [1, 6], eyes: "shut" },
  chin: { f: [-5, 5], b: [-3, 5], eyes: "big", mouth: "o" },
  // the neighbour: the bowl in her back arm, the free arm hanging, folded, in the bowl or giving
  nStand: { b: [-6, 4] },
  fold: { f: [-3, 1], e: [2, 5], b: [-7, 4] },
  nod: { f: [-3, 1], e: [2, 5], b: [-7, 4], head: [0, 2], eyes: "shut" },
  shakeL: { b: [-6, 4], head: [-3, 0], eyes: "l" }, shakeR: { b: [-6, 4], head: [2, 0], eyes: "r" },
  nTake: { f: [-10, 3], b: [-6, 4], head: [-1, 1] }, nGive: { f: [10, 2], b: [-6, 4], lean: 4, head: [0, 1] },
  setB: { b: [-7, 7], lean: -3, drop: 3, head: [-1, 2] }, nLow: { f: [-8, 7], lean: -2, drop: 3, head: [-1, 2] },
  // the big girl's lips while the bag stays held up
  gTalk: { f: [7, 0], mouth: "o", head: [1, 0] }, gTalk2: { f: [7, 0], mouth: "s", head: [1, 0] },
  clap1: { f: [4, -4], b: [9, 4] }, clap2: { f: [3, 0], b: [8, 0], mouth: "o" },
  // the bucket held and tipped in two hands; a finger on an apple, and pushing it under; the cloth to a child's mouth
  pour: { f: [9, -3], b: [11, 2], lean: 2 },
  poke: { f: [8, -4], lean: 3, drop: 1, head: [0, 1] }, poke2: { f: [8, -1], lean: 3, drop: 1, head: [1, 1] },
  wipe: { f: [9, 5], lean: 4, drop: 1, head: [0, 2] },
  fly1: { f: [8, -7], b: [-8, -2], mouth: "o", head: [1, -1] }, fly2: { f: [9, 3], b: [-6, -7], mouth: "o", head: [-1, 0] },
  stamp: { legs: "lift", f: [3, 4], b: [-3, 4] },
  groan: { f: [10, 3], mouth: "o" }, grope: { f: [9, -8], b: [-8, -3] },
  gazeL: { gaze: -1, f: [1, 6] }, gazeR: { gaze: 1 },
  dip: { f: [8, 4], lean: 3, head: [1, 1] },
  sit: { legs: "sit", f: [4, 4], b: [-1, 5] }, sitLook: { legs: "sit", f: [4, 4], b: [-1, 5], head: [2, 1] }, sitAway: { legs: "sit", f: [4, 4], b: [-1, 5], head: [-2, -1], eyes: "l", mouth: "s" },
  sitReach: { legs: "sit", f: [9, 4], lean: 4, head: [1, 1] },
};
const NAMES = Object.keys(POSES);
const IDX = Object.fromEntries(NAMES.map((n, i) => [n, i]));

// one arm: two pixels thick, the sleeve short in the heat or pushed up, a hand of 2 × 2
const armOn = (g, sh, hand, elbow, sleeve, skin, short) => {
  const to = [sh[0] + hand[0], sh[1] + hand[1]];
  const mid = elbow ? [sh[0] + elbow[0], sh[1] + elbow[1]] : [Math.round((sh[0] + to[0]) / 2), Math.round((sh[1] + to[1]) / 2)];
  for (const [a, b, ch] of [[sh, mid, sleeve], [mid, to, short ? skin : sleeve]]) {
    line(g, a[0], a[1], b[0], b[1], ch); line(g, a[0], a[1] + 1, b[0], b[1] + 1, ch);
  }
  hl(g, to[0], to[0] + 1, to[1], skin); hl(g, to[0], to[0] + 1, to[1] + 1, skin);
  return to;
};
// the face and hair, the head's top left at (x, y), facing right
const headOn = (g, x, y, s, o, pose) => {
  const [P, H] = pen(g), skin = o.red ? "x" : s.skin, h = s.hair;
  H(x + 1, x + 5, y, h); H(x, x + 6, y + 1, h);
  H(x + 1, x + 6, y + 2, skin); P(x, y + 2, h); P(x + 1, y + 2, h);
  for (let r = 3; r <= 4; r++) { H(x + 1, x + 6, y + r, skin); P(x, y + r, h); }
  H(x + 1, x + 6, y + 5, skin); H(x + 2, x + 5, y + 6, skin);
  P(x + 7, y + 4, skin);
  if (s.bun) { H(x - 2, x, y - 1, h); H(x - 3, x, y, h); H(x - 2, x, y + 1, h); P(x, y + 5, h); }
  if (s.curls) { for (const [a, b] of [[1, -1], [3, -1], [5, -1], [-1, 1], [-1, 3], [6, 0]]) P(x + a, y + b, h); P(x + 1, y + 3, h); }
  if (s.fringe) { H(x + 1, x + 6, y + 1, h); H(x + 2, x + 6, y + 2, h); P(x + 6, y + 2, h); }
  if (s.brows) { if (pose.brows === "up") { H(x + 2, x + 3, y + 1, "A"); H(x + 5, x + 6, y + 1, "A"); } else { P(x + 2, y + 2, "A"); P(x + 3, y + 2, "A"); P(x + 5, y + 2, "A"); P(x + 6, y + 2, "A"); } }
  const e = pose.eyes || "o", ex = e === "l" ? -1 : e === "r" ? 1 : 0;
  if (e === "big") { for (const a of [2, 5]) { H(x + a, x + a + 1, y + 2, "n"); H(x + a, x + a + 1, y + 3, "n"); P(x + a + 1, y + 3, "k"); } }
  else if (e === "shut") { H(x + 2, x + 3, y + 3, "k"); H(x + 5, x + 6, y + 3, "k"); }
  else { P(x + 3 + ex, y + 3, "k"); P(x + 5 + ex, y + 3, "k"); }
  if (pose.mouth === "o") { H(x + 4, x + 5, y + 5, "m"); H(x + 4, x + 5, y + 6, "m"); } else if (pose.mouth === "s") H(x + 3, x + 5, y + 5, "m"); else H(x + 4, x + 5, y + 5, "m");
};
const legsOn = (g, s, kind, hipY, skirt, bare, shoe) => {
  const [P, H] = pen(g);
  if (kind === "sit") {
    for (let y = FLOOR - 2; y < FLOOR; y++) H(MID - 2, MID + 5, y, s.low);
    H(MID + 6, MID + 7, FLOOR - 1, shoe); H(MID + 6, MID + 7, FLOOR - 2, shoe); H(MID - 2, MID + 5, FLOOR, s.low);
    return;
  }
  const shift = { split: [-2, 2], split2: [1, -1], lift: [0, 1], stand: [0, 0] }[kind], n = FLOOR - hipY + 1;
  [MID - 3, MID + 1].forEach((x0, i) => {
    const end = FLOOR - (kind === "lift" && i === 1 ? 2 : 0);
    for (let y = hipY; y <= end; y++) {
      const x = x0 + Math.round((shift[i] * (y - hipY)) / n), foot = y >= end - 1;
      H(x, x + 1, y, foot ? (bare ? s.skin : shoe) : bare && y > end - 3 ? s.skin : s.low);
      if (y === end) P(x + 2, y, bare ? s.skin : shoe);
    }
  });
  if (skirt) for (let y = hipY; y <= hipY + 3; y++) { H(MID - 4, MID + 3, y, "K"); P(MID - 3 + ((y * 3) % 7), y, "z"); }
};
// One frame of one figure. o: kind, hot, snow, wet, blow (-1 or 1 in the sheet: the way cloth streams),
// arms (the arms and hands alone, to lay over a table or a tub), bag (the bag arm stays crooked, never down),
// costume ("girl" | "boy" | "sheet"), blind (the sheet on backwards), half (one eye round the side), red.
function figFrame(kind, name, o = {}) {
  const s = FIG[kind], pose = POSES[name], g = grid(GW, GH), [P, H] = pen(g);
  const sit = pose.legs === "sit", drop = (pose.drop || 0) + (sit ? s.leg - 2 : 0), lean = pose.lean || 0;
  const hip = FLOOR - s.leg + 1 + drop, top = hip - s.torso, half = s.w >> 1;
  const off = (y) => Math.round((lean * (hip - y)) / s.torso);
  const head = pose.head || [0, 0], hx = MID - 3 + lean + head[0], hy = top - 7 + head[1];
  const hot = o.hot && kind !== "neigh" ? true : o.hot, sheet = o.costume === "sheet";
  const top0 = o.hot && kind === "father" ? "w" : s.top, arm0 = o.costume === "girl" ? "1" : o.costume === "boy" ? "4" : o.hot && kind === "father" ? "6" : s.arm;
  const short = !o.costume && (o.hot || s.sleeveUp);
  const shF = [MID + half - 1 + lean, top + 1], shB = [MID - half + lean, top + 1];
  const f = pose.f || REST.f, b0 = pose.b || REST.b, b = o.bag && b0[1] >= 0 ? [-5, -1] : b0;
  const hands = {};
  if (o.arms) {
    // the back arm too when it reaches back to what is carried; then a front arm that only hangs stays behind
    const back = b[0] < -4;
    if (b[0] > 4 || back) hands.b = armOn(g, shB, b, null, arm0, s.skin, short);
    if ((f[0] >= 0 && !(back && f === REST.f)) || pose.e) hands.f = armOn(g, shF, f, pose.e || null, arm0, s.skin, short);
    return { rows: out(g), hands: { b: [shB[0] + b[0], shB[1] + b[1]], f: [shF[0] + f[0], shF[1] + f[1]] }, head: [hx, hy] };
  }
  if (!sheet) {
    hands.b = armOn(g, shB, b, null, arm0, s.skin, short);
    legsOn(g, s, pose.legs || "stand", hip, s.skirt, false, s.shoe);
    for (let y = top; y < hip; y++) {
      const d = off(y);
      H(MID - half + d, MID + half - (s.w % 2 ? 0 : 1) + d, y, top0);
      if (s.check && !o.hot && (y - top) % 3 === 1) for (let x = MID - half + 1; x < MID + half; x += 2) P(x + d, y, s.check);
    }
    if (kind === "neigh") for (let y = top; y < hip; y++) P(MID + 1 + off(y), y, "W");
    if (o.costume === "girl") { // an old long curtain for a cloak, its hem trailing
      for (let y = top; y <= FLOOR - 3; y++) {
        const k = (y - top) / (FLOOR - 3 - top), d = off(Math.min(y, hip)), wind = o.blow ? o.blow * Math.round(k * k * 6) : 0;
        const l = MID - half - 1 - Math.round(k * 2) + d + Math.min(0, wind), r = MID + (y < top + 2 ? half - 1 : half - 2) + d + Math.max(0, wind);
        H(l, r, y, "1");
        for (let x = l + 1; x < r; x += 3) P(x, y, y > FLOOR - 6 ? "3" : "2");
        if (y === FLOOR - 3) H(l, r, y, "3");
      }
    }
    if (o.costume === "boy") { // a grey sheet with a rope belt
      for (let y = top; y <= FLOOR - 3; y++) {
        const k = (y - top) / (FLOOR - 3 - top), d = off(Math.min(y, hip)), wind = o.blow ? o.blow * Math.round(k * k * 5) : 0;
        const l = MID - half - Math.round(k) + d + Math.min(0, wind), r = MID + half - 1 + Math.round(k) + d + Math.max(0, wind);
        H(l, r, y, "4"); P(l + 2, y, "5"); P(r - 2, y, "5");
        if (y === hip - 2) H(l, r, y, "h");
      }
      P(MID + 1 + off(hip), hip - 1, "h"); P(MID + 1 + off(hip), hip, "h"); P(MID + 1 + off(hip), hip + 1, "h");
    }
    if (o.wet && o.costume) capeOn(g, MID + lean, top, half);
    headOn(g, hx, hy, s, o, pose);
    if (o.costume === "girl") { // a plain white half mask over the eyes and nose
      H(hx + 1, hx + 7, hy + 2, "n"); H(hx + 1, hx + 7, hy + 3, "n"); H(hx + 3, hx + 7, hy + 4, "6");
      P(hx + 3, hy + 3, "k"); P(hx + 5, hy + 3, "k");
    }
    if (o.costume === "boy") { // a paper bird's beak on a string
      H(hx + 1, hx + 6, hy + 4, "h"); H(hx + 7, hx + 9, hy + 3, "Y"); H(hx + 6, hx + 11, hy + 4, "Y"); H(hx + 6, hx + 9, hy + 5, "Y");
    }
    hands.f = armOn(g, shF, f, pose.e || null, arm0, s.skin, short);
    if (o.costume === "girl" && !o.hot) H(shF[0] - 1, shF[0], top, "3");
  } else { // the smallest under a white sheet, rubber boots (bare feet in the heat) below
    const hem = FLOOR - 3, boot = o.hot ? "s" : "y";
    const lift = pose.legs === "lift";
    const sx = pose.legs === "split" ? 1 : 0;
    for (const [x0, dx, up] of [[MID - 3, -sx, 0], [MID + 1, sx, lift ? 1 : 0]]) {
      for (let y = FLOOR - 3; y <= FLOOR - up; y++) H(x0 + dx, x0 + dx + 1, y, boot);
      H(x0 + dx, x0 + dx + 2, FLOOR - up, boot);
    }
    const t0 = hy - 1;
    for (let y = t0; y <= hem; y++) {
      const k = (y - t0) / (hem - t0), d = Math.round(lean * (1 - k)) + (y < t0 + 7 ? head[0] : 0), wind = o.blow ? o.blow * Math.round(k * k * 6) : 0;
      const w = y === t0 ? 2 : y === t0 + 1 ? 3 : y < t0 + 8 ? 4 : 4 + Math.round(((y - t0 - 8) * 2.5) / Math.max(1, hem - t0 - 8));
      const l = MID - w + d + Math.min(0, wind), r = MID + w + d + Math.max(0, wind);
      H(l, r, y, "n"); P(l, y, "6"); P(l + 1, y, "6");
      if (y > t0 + 8) { P(MID - 1 + d, y, "6"); P(MID + 3 + d, y, "6"); }
      if (y === hem) for (let x = l + 2; x < r; x += 4) P(x, y, ".");
    }
    const hole = (x, y) => {
      if (pose.gaze != null) { for (let r = 0; r < 3; r++) H(x - 1, x + 1, y + r, "i"); const px0 = x - 1 + (pose.gaze > 0 ? 1 : 0); for (let r = 0; r < 3; r++) H(px0, px0 + 1, y + r, "k"); H(x - 1, x + 1, y - 1, "A"); }
      else for (let r = 0; r < 3; r++) H(x, x + 1, y + r, "k");
    };
    const ex = MID + lean + head[0], ey = hy + 2;
    if (o.half) hole(ex + 4, ey);
    else if (!o.blind) { hole(ex - (pose.gaze != null ? 1 : 0), ey); hole(ex + 3 + (pose.gaze != null ? 1 : 0), ey); }
    if (pose.mouth === "o" && !o.blind) { H(ex + 1, ex + 2, ey + 4, "5"); H(ex + 1, ex + 2, ey + 5, "5"); }
    // arms under the sheet, a small hand at the end of each
    const armS = (sh, hand) => {
      const to = [sh[0] + hand[0], sh[1] + hand[1]];
      if (Math.abs(hand[0]) <= 2 && hand[1] >= 5) return to;
      for (const d of [-1, 2]) line(g, sh[0], sh[1] + d, to[0], to[1] + d, "6");
      for (const d of [0, 1]) line(g, sh[0], sh[1] + d, to[0], to[1] + d, "n");
      hl(g, to[0], to[0] + 1, to[1], "s"); hl(g, to[0], to[0] + 1, to[1] + 1, "s");
      return to;
    };
    hands.b = armS([MID - 2 + lean, top + 1], b);
    hands.f = armS([MID + 2 + lean, top + 1], f);
    if (o.wet) capeOn(g, MID + lean, top, 4);
  }
  if (o.snow) { // a woolly hat over the costume, snow on it and on the shoulders
    const hc = kind === "girl" ? "r" : kind === "boy" ? "e" : kind === "small" ? "u" : "d", t = sheet ? hy - 2 : hy - 1;
    H(hx + 1, hx + 6, t - 1, hc); H(hx, hx + 7, t, hc); H(hx, hx + 7, t + 1, hc); H(hx, hx + 7, t + 2, "w");
    H(hx + 2, hx + 3, t - 3, "n"); H(hx + 2, hx + 3, t - 2, "n"); H(hx + 4, hx + 6, t - 1, "S");
    H(MID - half - 1 + lean, MID - half + 1 + lean, top, "S"); H(MID + half - 2 + lean, MID + half + lean, top, "S");
  }
  return { rows: out(g), hands, head: [hx, hy] };
}
// a short clear cape: pale edges and a few glints, the costume seen through it
function capeOn(g, cx, top, half) {
  for (let y = top; y <= top + 7 && y < FLOOR - 3; y++) {
    const w = half + 2 + Math.round((y - top) / 3);
    px(g, cx - w, y, "v"); px(g, cx - w + 1, y, "i"); px(g, cx + w - 1, y, "v");
    for (let x = cx - w + 2; x < cx + w - 1; x += 3) if ((x + y) % 2) px(g, x, y, "i");
    if (y === top + 7 || y === FLOOR - 4) hl(g, cx - w, cx + w - 1, y, "v");
  }
}
const SHEETS = {};
// every sheet, made while the file loads: its frames and, per pose, where the hands and the head are
const sheetOf = (id, kind, o) => {
  const all = NAMES.map((n) => figFrame(kind, n, o));
  SHEETS[id] = { frames: all.map((f) => f.rows), hands: all.map((f) => f.hands), head: all.map((f) => f.head) };
};
for (const kind of ["father", "girl", "boy", "small", "neigh"]) for (const [v, o] of [["", {}], ["Hot", { hot: true }]]) sheetOf(kind + v, kind, o);
sheetOf("fatherSnow", "father", { snow: true }); sheetOf("smallSnow", "small", { snow: true }); sheetOf("fatherRed", "father", { red: true });
sheetOf("neighBlow", "neigh", { blow: 1 });
const COSTUMES = { girlG: ["girl", "girl"], boyG: ["boy", "boy"], smallG: ["small", "sheet"] };
const DRESS = { "": {}, Hot: { hot: true }, Snow: { snow: true }, Blow: { blow: -1 }, Wet: { wet: true }, Storm: { wet: true, blow: -1 } };
for (const [id, [kind, costume]] of Object.entries(COSTUMES)) for (const [v, o] of Object.entries(DRESS)) sheetOf(id + v, kind, { ...o, costume });
for (const [v] of Object.entries(DRESS)) sheetOf("smallG" + v + "Bag", "small", { ...DRESS[v], costume: "sheet", bag: true });
for (const kind of ["father", "girl", "boy", "small"]) for (const [v, o] of [["", {}], ["Hot", { hot: true }]]) sheetOf(kind + v + "Arms", kind, { ...o, arms: true });
for (const [v, o] of [["", {}], ["Hot", { hot: true }]]) sheetOf("girlG" + v + "Arms", "girl", { ...o, costume: "girl", arms: true });
sheetOf("smallBlind", "small", { costume: "sheet", blind: true }); sheetOf("smallHalf", "small", { costume: "sheet", half: true });

// ---- things
const rowsOf = (w, h, draw) => { const g = grid(w, h); draw(g, ...pen(g)); return out(g); };
// The turnip, 11 × 11: pale below, purple above, a root tip. top: "whole", "open" (lid off, hollow), "lid" (lid on,
// a knob); face: 0 none, 1 one eye, 2 two eyes, 3 eyes, nose and mouth; lit; snow; string.
const neep = (o) => rowsOf(11, 11, (g, P, H) => {
  H(1, 9, 3, "V"); H(0, 10, 4, "V"); H(0, 10, 5, "L"); for (const x of [0, 5, 10]) P(x, 5, "V");
  H(0, 10, 6, "L"); H(0, 10, 7, "L"); H(1, 9, 8, "L"); H(2, 8, 9, "L"); H(4, 6, 10, "c"); P(9, 8, "c"); P(8, 9, "c");
  if (o.top === "whole") { H(3, 7, 2, "V"); H(4, 6, 1, "V"); P(5, 0, "e"); P(6, 0, "e"); }
  else if (o.top === "open") { H(1, 9, 3, "c"); H(2, 8, 3, "X"); H(3, 7, 4, "X"); }
  else { H(2, 8, 2, "U"); H(3, 7, 1, "V"); H(1, 9, 3, "c"); P(5, 0, "e"); }
  const lit = o.lit ? "E" : "k";
  const eye = (x) => { P(x + 1, 5, lit); H(x, x + 2, 6, lit); };
  if (o.face >= 1) eye(1);
  if (o.face >= 2) eye(7);
  if (o.face >= 3) { P(5, 7, lit); H(4, 6, 8, lit); }
  if (o.snow) { H(3, 7, 0, "n"); H(2, 8, 1, "S"); H(1, 2, 3, "n"); H(8, 9, 3, "n"); }
  if (o.string) { line(g, 0, 4, 2, 1, "X"); line(g, 2, 1, 4, 0, "X"); H(4, 6, 0, "X"); line(g, 6, 0, 8, 1, "X"); line(g, 8, 1, 10, 4, "X"); }
});
// the big one before anybody has touched it, its leaves still on
const BIG = rowsOf(13, 16, (g, P, H) => {
  H(3, 9, 6, "V"); H(1, 11, 7, "V"); H(0, 12, 8, "V"); H(0, 12, 9, "U"); H(0, 12, 10, "L"); P(0, 10, "V"); P(6, 10, "U"); P(12, 10, "V");
  H(0, 12, 11, "V"); H(1, 11, 12, "L"); H(2, 10, 13, "L"); H(4, 8, 14, "c"); P(6, 15, "c"); H(4, 8, 5, "V");
  for (const [x, y] of [[1, 0], [6, 0], [11, 1]]) { line(g, 6, 5, x, y + 1, "e"); line(g, 6, 5, x + 1, y + 1, "e"); H(x - 1, x + 1, y, "e"); H(x - 1, x + 1, y + 1, "e"); }
});
const NEEP = ["whole", "open", "eye1", "eye2", "face", "dark", "lit", "carryDark", "carryLit", "litSnow"];
const NEEPS = [{ top: "whole" }, { top: "open" }, { top: "open", face: 1 }, { top: "open", face: 2 }, { top: "open", face: 3 }, { top: "lid", face: 3 },
  { top: "lid", face: 3, lit: true }, { top: "lid", face: 3, string: true }, { top: "lid", face: 3, lit: true, string: true }, { top: "lid", face: 3, lit: true, snow: true, string: true }];
const APPLE = rowsOf(5, 5, (g, P, H) => { H(1, 3, 1, "r"); H(0, 4, 2, "r"); H(0, 4, 3, "r"); H(1, 3, 4, "d"); P(2, 0, "a"); P(3, 0, "e"); P(1, 2, "w"); });
const THINGS = {
  apple: [APPLE],
  nuts: [rowsOf(5, 4, (g, P, H) => { H(0, 1, 2, "t"); H(0, 1, 3, "a"); H(3, 4, 1, "t"); H(3, 4, 2, "a"); H(1, 3, 3, "t"); P(0, 1, "X"); })],
  nut: [rowsOf(3, 4, (g, P, H) => { P(1, 0, "l"); H(0, 2, 1, "t"); H(0, 2, 2, "b"); P(1, 3, "a"); })],
  sweet: [rowsOf(7, 3, (g, P, H) => { H(2, 4, 0, "r"); H(2, 4, 1, "w"); H(2, 4, 2, "r"); P(0, 0, "y"); P(1, 1, "y"); P(0, 2, "y"); P(6, 0, "y"); P(5, 1, "y"); P(6, 2, "y"); })],
  coin: [rowsOf(4, 4, (g, P, H) => { H(1, 2, 0, "F"); H(0, 3, 1, "F"); H(0, 3, 2, "y"); H(1, 2, 3, "y"); P(1, 1, "f"); })],
  bag: [rowsOf(8, 7, (g, P, H) => { P(2, 0, "X"); P(5, 0, "X"); H(3, 4, 0, "X"); H(2, 5, 1, "h"); H(2, 5, 2, "X"); H(1, 6, 3, "t"); H(0, 7, 4, "t"); H(0, 7, 5, "t"); H(1, 6, 6, "t"); P(2, 4, "h"); P(3, 5, "h"); })],
  bowl: [rowsOf(12, 6, (g, P, H) => { H(2, 3, 0, "r"); P(4, 0, "t"); H(6, 7, 0, "y"); H(1, 9, 1, "r"); P(5, 1, "b"); P(8, 1, "t"); H(0, 11, 2, "w"); H(0, 11, 3, "v"); H(0, 0, 4, "g"); H(1, 10, 4, "w"); H(11, 11, 4, "g"); H(2, 2, 5, "g"); H(3, 8, 5, "w"); H(9, 9, 5, "g"); })],
  knife: [rowsOf(8, 3, (g, P, H) => { H(0, 2, 1, "X"); H(3, 7, 0, "O"); H(3, 6, 1, "W"); })],
  spoon: [rowsOf(9, 5, (g, P, H) => { H(0, 4, 2, "O"); H(5, 7, 0, "O"); H(4, 8, 1, "O"); H(4, 8, 2, "O"); H(5, 7, 3, "O"); H(5, 7, 1, "W"); H(5, 7, 2, "I"); })],
  lid: [rowsOf(9, 4, (g, P, H) => { P(4, 0, "e"); H(3, 5, 1, "V"); H(1, 7, 2, "V"); H(0, 8, 3, "U"); })],
  candle: [rowsOf(3, 6, (g, P, H) => { P(1, 0, "k"); for (let y = 1; y < 6; y++) H(0, 2, y, "w"); })],
  match: [rowsOf(5, 6, (g, P, H) => { P(3, 0, "F"); H(2, 4, 1, "F"); H(2, 4, 2, "E"); P(3, 1, "f"); P(2, 3, "X"); P(1, 4, "X"); P(0, 5, "X"); })],
  // the father's arm from the card's edge, on a card with no room for him: sleeve, hand, match
  arm: [rowsOf(80, 6, (g, P, H) => { H(0, 70, 2, "J"); H(0, 70, 3, "J"); H(0, 70, 4, "j"); H(71, 74, 2, "s"); H(71, 75, 3, "s"); H(71, 73, 4, "s"); P(75, 2, "X"); P(76, 1, "X"); H(76, 78, 0, "F"); H(76, 78, 1, "E"); P(77, 0, "f"); })],
  cloth: [rowsOf(7, 8, (g, P, H) => { for (let y = 0; y < 7; y++) H(1, 5, y, y === 1 || y === 5 ? "r" : "w"); for (let y = 0; y < 7; y++) { P(0, y, "g"); P(6, y, "g"); } H(1, 5, 7, "g"); })],
  sheet: [rowsOf(15, 9, (g, P, H) => { H(3, 11, 0, "n"); H(1, 13, 1, "n"); for (let y = 2; y < 7; y++) H(0, 14, y, "n"); for (let x = 0; x < 15; x += 4) { H(x, x + 1, 7, "n"); P(x, 8, "n"); } line(g, 4, 2, 3, 6, "6"); line(g, 10, 1, 11, 6, "6"); })],
  drip: [rowsOf(4, 6, (g, P, H) => { P(1, 0, "v"); P(1, 1, "g"); P(1, 2, "v"); H(0, 2, 3, "v"); H(0, 2, 4, "u"); P(1, 5, "u"); })],
  crumb: [rowsOf(3, 3, (g, P, H) => { H(0, 2, 1, "L"); P(1, 0, "L"); H(0, 2, 2, "c"); })],
  // treacle round the mouth: a smear on each cheek and the chin, and one drop
  treacle: [rowsOf(5, 4, (g, P) => { for (const [x, y] of [[0, 0], [1, 1], [4, 0], [4, 1], [2, 2], [3, 2], [2, 3]]) P(x, y, "X"); })],
  note: [rowsOf(6, 8, (g, P, H) => { H(2, 5, 0, "F"); H(2, 5, 1, "y"); P(5, 2, "y"); for (let y = 2; y < 6; y++) P(2, y, "y"); H(0, 2, 5, "F"); H(0, 2, 6, "y"); H(0, 1, 7, "y"); })],
  breath: [rowsOf(6, 4, (g, P, H) => { H(2, 4, 0, "S"); H(1, 1, 1, "S"); H(2, 4, 1, "n"); P(5, 1, "S"); P(0, 2, "S"); H(1, 4, 2, "n"); P(5, 2, "S"); H(1, 4, 3, "S"); })],
  steam: [rowsOf(5, 6, (g, P, H) => { H(2, 3, 0, "S"); P(1, 1, "S"); P(2, 1, "i"); H(2, 3, 2, "i"); P(4, 2, "S"); H(3, 4, 3, "S"); H(1, 2, 4, "i"); P(0, 4, "S"); H(1, 2, 5, "S"); })],
  neep: NEEPS.map(neep),
  big: [BIG],
  table: [rowsOf(34, 8, (g, P, H) => { H(0, 33, 0, "t"); H(0, 33, 1, "b"); for (let y = 2; y < 8; y++) { H(2, 3, y, "b"); H(30, 31, y, "b"); } H(4, 29, 5, "a"); })],
  heap: [1, 2, 3, 4].map((n) => rowsOf(9, 5, (g, P, H) => { H(3, 5, 4, "L"); if (n > 1) { H(2, 7, 4, "L"); P(4, 3, "c"); } if (n > 2) { H(1, 8, 4, "L"); H(3, 6, 3, "L"); P(4, 3, "c"); } if (n > 3) { H(0, 8, 4, "L"); H(2, 7, 3, "L"); H(4, 5, 2, "L"); P(3, 3, "c"); P(6, 4, "c"); } })),
  // a wide wooden tub with two iron hoops; 0 empty, 1 full of water
  tub: [false, true].map((full) => rowsOf(24, 8, (g, P, H) => {
    H(0, 23, 0, "t"); H(1, 22, 1, full ? "v" : "X"); H(1, 22, 2, full ? "u" : "X"); if (full) { H(3, 6, 1, "i"); H(15, 17, 1, "i"); }
    for (let y = 3; y < 8; y++) { const c = y === 7 ? 1 : 0; H(1 + c, 22 - c, y, y === 3 || y === 6 ? "A" : "b"); if (y === 4 || y === 5) for (let x = 3; x < 22; x += 4) P(x, y, "a"); }
    P(0, 1, "t"); P(23, 1, "t");
  })),
  // the tub's front wall alone: it stands before the water, the apples and a head that ducks
  tubFront: [rowsOf(24, 8, (g, P, H) => {
    for (let y = 3; y < 8; y++) { const c = y === 7 ? 1 : 0; H(1 + c, 22 - c, y, y === 3 || y === 6 ? "A" : "b"); if (y === 4 || y === 5) for (let x = 3; x < 22; x += 4) P(x, y, "a"); }
  })],
  bucket: [rowsOf(9, 10, (g, P, H) => { line(g, 0, 3, 2, 0, "I"); H(2, 6, 0, "I"); line(g, 6, 0, 8, 3, "I"); H(0, 8, 3, "t"); H(1, 7, 4, "v"); for (let y = 5; y < 10; y++) H(1, 7, y, y === 7 ? "A" : "b"); })],
  water: [rowsOf(5, 9, (g, P, H) => { for (let y = 0; y < 9; y++) { H(1, 3, y, "v"); P(2, y, y % 3 ? "u" : "i"); } P(0, 7, "v"); P(4, 8, "v"); P(0, 8, "i"); })],
  // the washing line between two posts
  line: [rowsOf(50, 26, (g, P, H) => { for (let y = 0; y < 26; y++) { H(0, 1, y, "b"); H(48, 49, y, "b"); } H(2, 47, 2, "a"); H(12, 37, 3, "a"); H(2, 11, 2, "a"); })],
  // a round flat scone on its string, dark treacle running off it: at the small one's mouth, at the boy's, and bitten
  scone: [[8, 0], [6, 0], [8, 1]].map(([n, bitten]) => rowsOf(9, 20, (g, P, H) => {
    for (let y = 0; y < n; y++) P(4, y, "g");
    H(2, 6, n, "X"); H(1, 7, n + 1, "X"); H(0, 8, n + 2, "X"); P(3, n + 1, "t"); H(0, 8, n + 3, "t"); H(0, 8, n + 4, "l"); H(1, 7, n + 5, "t");
    for (const [x, y] of [[1, 3], [2, 3], [2, 4], [5, 3], [7, 3], [7, 4], [7, 5]]) P(x, n + y, "X"); P(7, n + 6, "X");
    if (bitten) { H(0, 2, n + 2, "."); H(0, 3, n + 3, "."); H(0, 2, n + 4, "."); P(1, n + 1, "."); }
  })),
  mouse: ["walk", "walk2", "sit"].map((k) => rowsOf(9, 7, (g, P, H) => {
    if (k === "sit") { H(4, 6, 1, "I"); P(4, 0, "O"); H(3, 6, 2, "I"); P(5, 2, "k"); P(7, 2, "H"); for (let y = 3; y < 7; y++) H(3, 5, y, "I"); P(6, 4, "H"); H(1, 2, 6, "H"); P(0, 5, "H"); }
    else { H(3, 6, 4, "I"); H(2, 7, 5, "I"); P(5, 3, "O"); P(7, 4, "k"); P(8, 5, "H"); H(0, 1, k === "walk" ? 5 : 3, "H"); P(1, 4, "H"); P(k === "walk" ? 3 : 4, 6, "H"); P(k === "walk" ? 6 : 5, 6, "H"); }
  })),
  // the neighbour's green front door in a grey stone wall with a step and a lamp: 0 shut, 1 ajar, 2 open; +3 lamp lit
  door: [0, 1].flatMap((lit) => [0, 1, 2].map((op) => rowsOf(30, 33, (g, P, H, V) => {
    for (let y = 0; y < 31; y++) { H(0, 29, y, "O"); if (y % 5 === 4) H(0, 29, y, "I"); else for (let x = (y / 5 | 0) % 2 ? 2 : 6; x < 30; x += 8) P(x, y, "I"); }
    H(6, 23, 5, "w"); for (let y = 6; y < 31; y++) { P(6, y, "w"); P(23, y, "w"); }
    for (let y = 6; y < 31; y++) {
      if (op === 2) { H(7, 22, y, y < 27 ? "X" : "a"); if (y < 27 && y > 8) H(11, 20, y, "a"); P(7, y, "M"); P(8, y, "N"); }
      else { H(7, 22, y, "M"); P(14, y, "N"); if (op === 1) { H(19, 20, y, "F"); H(21, 22, y, "X"); } }
    }
    if (op !== 2) { for (const [a, b] of [[9, 12], [16, 18]]) for (const y of [9, 19]) { H(a, b, y, "N"); H(a, b, y + 7, "N"); V(a, y, y + 7, "N"); V(b, y, y + 7, "N"); } P(17, 18, "F"); P(17, 19, "y"); }
    H(2, 27, 31, "6"); H(2, 27, 32, "A");
    H(13, 16, 0, "k"); H(13, 16, 1, lit ? "f" : "I"); H(13, 16, 2, lit ? "F" : "I"); H(13, 16, 3, lit ? "F" : "I"); H(14, 15, 4, "k"); P(12, 1, "k"); P(17, 1, "k"); P(12, 2, "k"); P(17, 2, "k");
  }))),
  // a small stone fireplace with a low open fire, two slow flames
  hearth: [0, 1].map((k) => rowsOf(24, 18, (g, P, H) => {
    H(0, 23, 0, "O"); H(0, 23, 1, "I"); for (let y = 2; y < 18; y++) { H(2, 21, y, y % 4 === 1 ? "I" : "O"); P(y % 4 < 2 ? 4 : 19, y, "I"); }
    for (let y = 5; y < 16; y++) H(y === 5 ? 7 : 5, y === 5 ? 16 : 18, y, "k");
    for (const [x, t] of k ? [[8, 11], [11, 8], [14, 10]] : [[8, 9], [11, 10], [14, 12]]) { for (let y = t; y < 15; y++) H(x - (y > t + 1 ? 1 : 0), x + (y > t ? 1 : 0), y, "E"); P(x, t + 2, "F"); P(x, t + 3, "F"); }
    H(6, 17, 15, "X"); H(7, 16, 14, "E"); P(9, 14, "F"); P(13, 14, "F"); H(1, 22, 16, "A"); H(0, 23, 17, "I");
  })),
  rug: [rowsOf(34, 3, (g, P, H) => { H(1, 32, 0, "r"); H(0, 33, 1, "d"); H(1, 32, 2, "r"); for (let x = 3; x < 32; x += 4) P(x, 1, "y"); })],
  // the kitchen window: the sky by the hour and the weather
  window: ["night", "dawn", "day", "rain", "snow", "fog"].map((k) => rowsOf(18, 15, (g, P, H, V) => {
    const sky = { night: "p", dawn: "H", day: "g", rain: "I", snow: "I", fog: "O" }[k];
    for (let y = 1; y < 13; y++) H(1, 16, y, sky);
    if (k === "night") { P(4, 3, "f"); P(13, 9, "f"); H(11, 13, 2, "f"); H(11, 12, 3, "f"); }
    if (k === "rain") for (let x = 2; x < 16; x += 3) for (let y = 2 + (x % 4); y < 12; y += 5) { P(x, y, "v"); P(x, y + 1, "i"); }
    if (k === "snow") for (let x = 2; x < 16; x += 3) for (let y = 2 + ((x * 2) % 5); y < 12; y += 4) P(x, y, "n");
    if (k === "fog") { H(2, 13, 4, "w"); H(5, 15, 7, "w"); H(3, 12, 10, "w"); }
    H(0, 17, 0, "b"); H(0, 17, 13, "b"); H(0, 17, 14, "a"); V(0, 0, 13, "b"); V(17, 0, 13, "b"); V(8, 1, 12, "b"); H(1, 16, 6, "b");
  })),
  fog: [rowsOf(60, 26, (g) => {
    for (const [cx, cy, rx, ry] of [[12, 17, 12, 8], [27, 13, 15, 11], [44, 16, 14, 9], [52, 20, 8, 6], [34, 20, 22, 6]])
      for (let y = 0; y < 26; y++) for (let x = 0; x < 60; x++) { const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d <= 0.6 || (d <= 1 && (x + y) % 2)) px(g, x, y, "6"); }
  })],
};
const art = (frames, o) => ({ frames, pal: HG_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(SHEETS).map(([k, s]) => [k, art(s.frames)])),
  ...Object.fromEntries(Object.entries(THINGS).map(([k, f]) => [k, art(f, k === "fog" || k === "treacle" ? { ring: false } : {})])),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check them)
function sceneOf(ctx) {
  if (ctx.phase === "night") return ctx.rising === true ? ["turnip"] : ["turn", "poem", "nuts"];
  if (ctx.phase === "dawn") return ["turnip"];
  if (ctx.phase === "morning") return ["hollow", "tub"];
  if (ctx.phase === "dusk") return ctx.lastPhase === "dusk" ? ["dress", "turn", "poem", "nuts"] : ["dress"];
  return ["face", "apples", "scones"];
}
// The n-th sequence (from 0) of this part of the day: the first of the list opens, the others follow in turn.
function pickScene(list, n) {
  if (n <= 0 || list.length === 1) return list[0];
  return list[1 + ((n - 1) % (list.length - 1))];
}
function planOf(ctx, n = 0) {
  const fam = ctx.family === "exceptional" ? "storm" : ctx.family, hot = Number.isFinite(ctx.temperature) ? ctx.temperature >= 25 : ctx.band === "hot";
  const wet = fam === "rain" || fam === "storm", snow = fam === "snow", wind = !wet && !snow && windOf(ctx) >= 2;
  const lit = ctx.phase === "dusk" || ctx.phase === "night";
  return {
    scene: pickScene(sceneOf(ctx), n), lit, wet, storm: fam === "storm", snow, wind, hot,
    freezing: ctx.band === "freezing", fog: fam === "fog",
    dress: fam === "storm" ? "Storm" : wet ? "Wet" : snow ? "Snow" : wind ? "Blow" : hot ? "Hot" : "",
    window: wet ? "rain" : snow ? "snow" : fam === "fog" ? "fog" : ctx.phase === "night" ? "night" : ctx.phase === "dawn" || ctx.phase === "dusk" ? "dawn" : "day",
  };
}
const NEED = { turnip: 170, hollow: 170, tub: 170, face: 170, apples: 170, scones: 170, dress: 170, turn: 170, poem: 170, nuts: 160 };

// ---- the stage
const $ = async (p) => { const v = await p; if (v === false || v == null) throw STOP; return v; };
const WINDOWS = ["night", "dawn", "day", "rain", "snow", "fog"];
// the youngest guiser, whose sheet the live self-test looks for
const SMALLEST = { name: "smallest" };
// The kitchen's layers, back to front. People have none and stand behind the table and the tub; then what
// stands on the table or floats in the tub, the tub's front wall, the hands with what they hold, what is thrown.
const LAYER = { table: 1, tub: 1, candle: 2, neep: 3, big: 3, heap: 3, lid: 3, knife: 3, spoon: 3, mouse: 3, water: 3, float: 3, tubFront: 4, arms: 5, arm: 5, scone: 5, thrown: 6, fogFront: 6 };
// A figure of the cast: its sheet, standing at x (card-tied), faded out until it is brought in. o.arms: its arms
// and hands again, over the table and the tub, where they hold what it holds.
function person(X, id, name, x, d = 1, dy = 0, o = {}) {
  const a = X.C.actor(X.S[id], name, { speed: X.speed });
  a.sheet = id; a.held = []; a.d = d;
  a.el.style.opacity = "0";
  X.C.place(a, x, X.y - dy, d);
  X.C.pose(a, IDX.stand, d);
  if (o.arms) { a.arms = person(X, id + "Arms", "hands", x, d, dy); a.arms.el.style.zIndex = `${LAYER.arms}`; }
  return a;
}
function thing(X, id, x, dy = 0, f = 0, name = id, show = true) {
  const a = X.C.actor(X.S[id], name);
  X.C.place(a, x, X.y - dy, 1);
  X.C.pose(a, f, 1);
  if (LAYER[name] != null || LAYER[id] != null) a.el.style.zIndex = `${LAYER[name] != null ? LAYER[name] : LAYER[id]}`;
  if (!show) a.el.style.opacity = "0";
  return a;
}
const frameTo = (X, a, f) => X.C.pose(a, f, 1);
const fade = (X, a, to, ms = 500) => {
  if (a.arms) fade(X, a.arms, to, ms);
  return X.C.move(a.el, [{ opacity: +(a.el.style.opacity === "" ? 1 : a.el.style.opacity) }, { opacity: to }], ms);
};
// where a hand (of the pose now) is, inside the actor's box and on the screen
const handPx = (a, h) => { const p = SHEETS[a.sheet].hands[a.f][h]; return [(p[0] + 2) * 2, (p[1] + 2) * 2]; };
const handAt = (a, h = "f") => { const [x, y] = handPx(a, h); return { x: a.x + a.d * (x - a.w / 2), y: a.y - a.h + 2 + y }; };
const headPx = (a) => { const p = SHEETS[a.sheet].head[a.f]; return [(p[0] + 1) * 2, (p[1] + 1) * 2]; };
const place = (a, it) => {
  if (it.head) { const [x, y] = headPx(a); it.el.style.left = `${x + it.at[0]}px`; it.el.style.top = `${y + it.at[1]}px`; return; }
  const [x, y] = handPx(a, it.hand);
  it.el.style.left = `${Math.round(x - it.sp.w / 2 + it.dx)}px`;
  it.el.style.top = `${Math.round(y - (it.hang ? 2 : it.sp.h / 2) + it.dy)}px`;
};
// the pose of a figure; what it holds goes with the hand
function pose(X, a, name, d = a.d) {
  a.f = IDX[name]; a.d = d;
  X.C.pose(a, a.f, d);
  a.held.forEach((it) => place(a, it));
  if (a.arms) pose(X, a.arms, name, d);
}
// a picture in a figure's hand (or pinned to its head: o.head, at [dx, dy] from the head's top left)
function hold(X, a, id, o = {}) {
  const who = a.arms && !o.head ? a.arms : a;
  const sp = X.S[id], it = { sp, who, hand: o.hand || "f", hang: !!o.hang, dx: o.dx || 0, dy: o.dy || 0, head: !!o.head, at: o.at };
  it.el = wearFrame(who.el, sp, 0, 0, o.look || id, o.f || 0);
  if (who.f == null) who.f = IDX.stand;
  who.held.push(it);
  place(who, it);
  return it;
}
function letGo(a, it) { const who = it.who || a; who.held = who.held.filter((k) => k !== it); it.el.remove(); }
const poses = async (X, list, ms) => { for (const [a, n, d] of list) pose(X, a, n, d); await $(X.C.wait(ms)); };
// alternate a figure's pose for ms
async function play2(X, a, names, every, ms, each) {
  for (let t = 0, i = 0; t < ms; t += every, i++) { pose(X, a, names[i % names.length]); if (each) each(i); await $(X.C.wait(every)); }
}
const restOf = (a, carry, held) => (carry === "cb" ? "carryB" : a.lampy ? "lamp" : held ? "carry" : "stand");
const holds = (a) => a.held.length + (a.arms ? a.arms.held.length : 0);
// a figure's body and, where it has them, its arms over the table: moved as one
const layers = (a) => (a.arms ? [a, a.arms] : [a]);
// walk along the card (carry: with both hands where they hold something, "cb": the back hand back)
async function walk(X, a, x, carry) {
  const c = carry === "cb" ? "cb0" : a.lampy ? "l0" : carry || holds(a) ? "c0" : null;
  const d = x >= a.x ? 1 : -1;
  await $(Promise.all(layers(a).map((b) => {
    b.carry = c ? IDX[c] : null;
    if (c) { b.d = d; b.f = IDX[c]; b.held.forEach((it) => place(b, it)); }
    return X.C.walk(b, b === a ? X.L : null, x, a.speed);
  })));
  layers(a).forEach((b) => { b.d = d; b.f = IDX.stand; });
  pose(X, a, restOf(a, carry, c));
}
// a step without turning round (backwards, or forwards with the arms as they are)
async function shift(X, a, x, ms = 700, name = null) {
  const then = name || NAMES[a.f];
  await $(Promise.all(layers(a).map((b) => {
    X.C.cycle(b, IDX.c0, 2, 360, a.d);
    return X.C.move(b.el, [X.C.at(b, b.x, b.y), X.C.at(b, x, b.y)], ms, "ease-in-out");
  })));
  layers(a).forEach((b) => X.C.place(b, x, b.y, a.d));
  pose(X, a, then);
}
// come in from the card's left end: fade in standing there, then walk
async function enter(X, a, x, delay = 0, carry) {
  if (delay) await $(X.C.wait(delay));
  const from = X.left + 16;
  layers(a).forEach((b) => { X.C.place(b, from, b.y, 1); b.d = 1; });
  pose(X, a, restOf(a, carry, holds(a) || carry), 1);
  await $(fade(X, a, 1, 300));
  if (x - from > 4) await walk(X, a, x, carry);
}
// leave by the card's right end
async function goOff(X, a, delay = 0, carry) {
  if (delay) await $(X.C.wait(delay));
  await walk(X, a, X.right - 16, carry);
  await $(fade(X, a, 0, 300));
}
const at = (X, a, x, y, ms, x0 = a.x, y0 = a.y, ease = "ease-in-out") => X.C.move(a.el, [X.C.at(a, x0, y0), X.C.at(a, x, y)], ms, ease).then((ok) => { if (ok) X.C.place(a, x, y, a.d); return ok; });
const tossId = (X, id, from, to, lift, ms, z = LAYER.thrown) => {
  const done = X.C.toss(X.S[id], 0, from, to, lift, ms, { mid: true }), el = X.run.stage.lastElementChild;
  if (el) el.style.zIndex = `${z}`;
  return done;
};
// a small picture rising from a figure's mouth (breath, a note)
function fromMouth(X, a, id, o) {
  const p = actorAt(a.el);
  if (!p || !shown(a.el) || X.C.halted) return;
  const [hx, hy] = headPx(a), q = onActor(p, [hx + 16, hy + 12]);
  rise(X.run, X.run.stage, X.S[id], q.x, q.y + 4, { dx: p.d * 8, up: id === "note" ? 34 : 14, ms: id === "note" ? 1700 : 1300, hold: 0.6, ...o });
}
// in the cold: a breath from every mouth, now and then
function breathe(X, list) {
  if (!X.P.freezing) return;
  list.forEach((a, i) => {
    const tick = () => { if (!a.el.isConnected || X.C.halted || X.run.dead) return; fromMouth(X, a, "breath"); X.run.later(1700 + i * 230, tick); };
    X.run.later(900 + i * 500, tick);
  });
}

// ---- the kitchen
// o.tub / o.line / o.turnip (a NEEP frame name): what stands there; offsets in px from the stage's left.
function kitchen(X, o) {
  const { P, x0 } = X, K = {}, all = [];
  if (o.window !== false && X.width >= 300) all.push(K.window = thing(X, "window", x0 + 52, 40, WINDOWS.indexOf(P.window), "window", false));
  all.push(K.table = thing(X, "table", x0 + 56, 0, 0, "table", false));
  if (o.turnip === "leaves") all.push(K.neep = thing(X, "big", x0 + 48, 14, 0, "neep", false));
  else if (o.turnip) all.push(K.neep = thing(X, "neep", x0 + 56, 14, NEEP.indexOf(o.turnip), "neep", false));
  if (o.line && X.line != null) all.push(K.line = thing(X, "line", x0 + X.line, 0, 0, "line", false));
  K.all = all;
  return K;
}
// the tub: its water behind, the apples afloat in it, its front wall before them
function tubOn(X, K, x, full, apples) {
  K.tub = thing(X, "tub", x, 0, full ? 1 : 0, "tub", false);
  K.all.push(K.tub);
  K.apples = Array.from({ length: apples }, (_, i) => { const a = thing(X, "apple", x - 16 + i * 15, 9 + (i % 2), 0, "float", false); K.all.push(a); return a; });
  K.all.push(thing(X, "tubFront", x, 0, 0, "tubFront", false));
}
const show = (X, list, ms = 600) => Promise.all(list.map((a) => fade(X, a, 1, ms)));
const hide = (X, list, ms = 600) => Promise.all(list.map((a) => fade(X, a, 0, ms)));
const bobbing = (X, a, i) => X.run.fx(a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(2px)" }, { transform: "translateY(0px)" }], { duration: 1500 + i * 260, iterations: Infinity, easing: "ease-in-out" });

async function turnipScene(X) {
  const { x0 } = X, K = kitchen(X, { turnip: "leaves" });
  await show(X, K.all);
  const m = thing(X, "mouse", x0 + 81, 14, 0, "mouse", false);
  m.el.fl.style.transform = "scaleX(-1)";
  await $(X.C.wait(1500));
  await $(fade(X, m, 1, 300));
  X.C.cycle(m, 0, 2, 240, -1);
  await $(at(X, m, x0 + 68, m.y, 2200));
  X.C.pose(m, 2, -1);
  await $(X.C.wait(4200));
  X.C.cycle(m, 0, 2, 240, 1);
  await $(at(X, m, x0 + 81, m.y, 2000));
  await $(fade(X, m, 0, 400));
  await $(X.C.wait(900));
  await $(hide(X, K.all));
}

// What a hand holds goes down flat on to the table at x, where it can be seen.
async function lay(X, a, it, x) {
  const h = handAt(it.who, it.hand), n = thing(X, it.sp === X.S.lid ? "lid" : it.sp === X.S.knife ? "knife" : "spoon", h.x, X.y - h.y - 6);
  letGo(a, it);
  await $(at(X, n, x, X.y - 14, 500));
  return n;
}

async function hollow(X) {
  const { x0, P } = X, hot = P.hot ? "Hot" : "", K = kitchen(X, { turnip: "whole" });
  const dad = person(X, "father" + hot, "father", x0 + 18, 1, 0, { arms: true }), girl = person(X, "girl" + hot, "girl", x0 + 84, -1, 0, { arms: true });
  const heap = thing(X, "heap", x0 + 40, 14, 0, "heap", false);
  show(X, K.all);
  const knife = hold(X, dad, "knife", { dx: 6 });
  await Promise.all([enter(X, dad, x0 + 24, 0), enter(X, girl, x0 + 84, 0).then(() => pose(X, girl, "stand", -1))]);
  // the top comes off
  await poses(X, [[dad, "reachHi"]], 800);
  for (let i = 0; i < 3; i++) { await poses(X, [[dad, "reach"]], 420); await poses(X, [[dad, "reachHi"]], 420); }
  // the knife down flat on the table; the hand takes the top off and lays it beyond the turnip
  const down = await lay(X, dad, knife, x0 + 30);
  const lid = hold(X, dad, "lid", { dy: -4 });
  frameTo(X, K.neep, NEEP.indexOf("open"));
  await $(X.C.wait(700));
  const lying = await lay(X, dad, lid, x0 + 82);
  // the big girl holds it with both arms, he digs, red in the face
  pose(X, girl, "hold2", -1);
  X.C.swap(dad, X.S[P.hot ? "fatherHot" : "fatherRed"]); dad.sheet = P.hot ? "fatherHot" : "fatherRed";
  const spoon = hold(X, dad, "spoon", { dx: 4 });
  const dig = (n) => play2(X, dad, ["dig", "dig2"], 320, n * 640);
  await dig(3);
  // a very small piece comes out; he looks at it
  const crumb = hold(X, dad, "crumb", { dx: 12, dy: -4 });
  pose(X, dad, "look");
  await $(X.C.wait(2200));
  letGo(dad, crumb);
  await $(fade(X, heap, 1, 200));
  for (let n = 1; n <= 3; n++) {
    await dig(4);
    await $(tossId(X, "crumb", handAt(dad), { x: x0 + 40, y: heap.y - 4 }, 12, 500));
    frameTo(X, heap, n);
  }
  await dig(3);
  const rest = await lay(X, dad, spoon, x0 + 72);
  await poses(X, [[dad, "stand"], [girl, "stand"]], 900);
  X.C.swap(dad, X.S["father" + hot]); dad.sheet = "father" + hot;
  await $(X.C.wait(500));
  await Promise.all([goOff(X, girl, 0), goOff(X, dad, 900), hide(X, [...K.all, heap, lying, down, rest])]);
}

async function tub(X) {
  const { x0, P, first } = X, hot = P.hot ? "Hot" : "", K = kitchen(X, { turnip: "open" });
  const boy = person(X, "boy" + hot, "boy", x0 + 40, 1, 0, { arms: true }), small = person(X, "small" + hot, SMALLEST.name, x0 + 90, 1, 0, { arms: true });
  const bx = x0 + 122;
  tubOn(X, K, bx, !first, first ? 0 : 1);
  show(X, K.all);
  // the smallest stands and walks behind the tub, arm and all: the arms are laid over it only to reach
  const over = (on) => { small.arms.el.style.visibility = on ? "" : "hidden"; };
  over(first);
  if (first) {
    // water, carried between them: the bucket before the table and the tub, their hands at its handle
    const pail = thing(X, "bucket", x0 + 42, 4, 0, "bucket", false);
    pail.el.style.zIndex = `${LAYER.tubFront}`;
    layers(small).forEach((a) => X.C.place(a, x0 + 70, a.y, 1)); layers(boy).forEach((a) => X.C.place(a, x0 + 16, a.y, 1));
    pose(X, small, "carryB", 1); pose(X, boy, "carry", 1);
    await $(show(X, [small, boy, pail], 400));
    await Promise.all([walk(X, small, x0 + 140, "cb"), walk(X, boy, x0 + 86, true), at(X, pail, x0 + 112, pail.y, (70 / boy.speed) * 1000, pail.x, pail.y, "linear")]);
    over(false);
    // the boy takes it in both hands over the tub and tips it
    const aside = walk(X, small, x0 + 160).then(() => pose(X, small, "stand", -1));
    pose(X, boy, "pour", 1);
    const h = handAt(boy);
    await $(at(X, pail, h.x + 10, h.y + 14, 600));
    const can = hold(X, boy, "bucket", { dx: 10, dy: 4 });
    await $(fade(X, pail, 0, 250));
    await $(X.C.wait(300));
    await $(X.C.move(can.el, [{ transform: "rotate(0deg)" }, { transform: "rotate(100deg)" }], 600));
    const water = thing(X, "water", h.x + 20, 7, 0, "water", false);
    await $(fade(X, water, 1, 250));
    await $(X.C.wait(900));
    frameTo(X, K.tub, 1);
    await $(X.C.wait(1100));
    await $(fade(X, water, 0, 300));
    await $(X.C.move(can.el, [{ transform: "rotate(100deg)" }, { transform: "rotate(0deg)" }], 500));
    await $(X.C.wait(400));
    letGo(boy, can);
    await poses(X, [[boy, "stand"]], 600);
    await $(aside);
  } else {
    await Promise.all([enter(X, small, x0 + 160, 0), enter(X, boy, x0 + 86, 900)]);
    pose(X, small, "stand", -1);
  }
  // the apples go in one by one, and the smallest pushes each under with a finger; each comes up again
  for (let i = 0; i < 3; i++) {
    const x = bx + 14 - i * 13;
    const ap = hold(X, boy, "apple", { dx: 2 });
    await poses(X, [[boy, "carry"]], 500);
    await poses(X, [[boy, "reach"]], 500);
    const from = handAt(boy);
    letGo(boy, ap);
    await $(tossId(X, "apple", from, { x, y: X.y - 14 }, 14, 600, LAYER.float));
    const float = thing(X, "apple", x, 9, 0, "float");
    K.all.push(float); K.apples.push(float);
    pose(X, boy, "stand");
    await shift(X, small, x + 27, 500, "stand");
    over(true);
    await poses(X, [[small, "poke"]], 500);
    pose(X, small, "poke2");
    await $(at(X, float, x, X.y, 350));
    await $(X.C.wait(450));
    pose(X, small, "poke");
    await $(at(X, float, x, X.y - 12, 300));
    await $(at(X, float, x, X.y - 9, 200));
    bobbing(X, float, i);
    await poses(X, [[small, "stand"]], 400);
    over(false);
  }
  await $(X.C.wait(1200));
  await Promise.all([goOff(X, small, 0), goOff(X, boy, 900), hide(X, K.all)]);
}

async function face(X) {
  const { x0, P } = X, hot = P.hot ? "Hot" : "", K = kitchen(X, { turnip: "open" });
  const dad = person(X, "father" + hot, "father", x0 + 24, 1, 0, { arms: true }), small = person(X, "small" + hot, SMALLEST.name, x0 + 100, -1);
  show(X, K.all);
  const knife = hold(X, dad, "knife", { dx: 6 });
  const tubX = X.width >= 320 ? x0 + 200 : null;
  if (tubX) { tubOn(X, K, tubX, true, 3); show(X, [K.tub, ...K.apples]); K.apples.forEach((a, i) => bobbing(X, a, i)); }
  await Promise.all([enter(X, dad, x0 + 24, 0), enter(X, small, x0 + 100, 0)]);
  pose(X, small, "stand", -1);
  const cut = async (to) => { await play2(X, dad, ["reach", "give"], 300, 1800); frameTo(X, K.neep, NEEP.indexOf(to)); await poses(X, [[dad, "reach"]], 900); };
  await cut("eye1");
  // she shows him how large the eyes must be
  await poses(X, [[small, "show", -1], [dad, "look"]], 2400);
  pose(X, small, "stand");
  await cut("eye2");
  await cut("face");
  const down = await lay(X, dad, knife, x0 + 30);
  // a little candle inside, not lit, and the lid on
  const candle = hold(X, dad, "candle", { dy: 4 });
  await poses(X, [[dad, "carry"]], 900);
  await shift(X, dad, x0 + 35, 500, "reachHi");
  await $(X.C.wait(600));
  // down through the opening, behind the turnip's wall, his hand on it all the way
  const from = handAt(dad), wick = thing(X, "candle", from.x, X.y - from.y - 10);
  letGo(dad, candle);
  for (const step of ["tuck1", "tuck2", "tuck3"]) {
    pose(X, dad, step);
    const to = handAt(dad);
    await $(at(X, wick, to.x, to.y + 10, 220, wick.x, wick.y, "linear"));
  }
  await $(X.C.wait(400));
  await $(fade(X, wick, 0, 200));
  await poses(X, [[dad, "stand"]], 300);
  const lid = hold(X, dad, "lid");
  await poses(X, [[dad, "carry"]], 800);
  await poses(X, [[dad, "reachHi"]], 800);
  letGo(dad, lid);
  frameTo(X, K.neep, NEEP.indexOf("dark"));
  await poses(X, [[dad, "stand"]], 200);
  await shift(X, dad, x0 + 24, 500, "stand");
  // nose to nose
  await shift(X, small, x0 + 86, 900);
  await poses(X, [[small, "peer", -1]], 3200);
  await poses(X, [[small, "stand"]], 600);
  await Promise.all([goOff(X, small, 0), goOff(X, dad, 900), hide(X, [...K.all, down])]);
}

async function apples(X) {
  const { x0, P } = X, hot = P.hot ? "Hot" : "", K = kitchen(X, { turnip: "dark" });
  const girl = person(X, "girl" + hot, "girl", x0 + 92), boy = person(X, "boy" + hot, "boy", x0 + 164, -1);
  const tx = x0 + 128;
  tubOn(X, K, tx, true, 3);
  show(X, K.all);
  K.apples.forEach((a, i) => bobbing(X, a, i));
  await Promise.all([enter(X, boy, x0 + 166, 0), enter(X, girl, x0 + 94, 900)]);
  pose(X, boy, "stand", -1);
  await poses(X, [[girl, "behind"]], 900);
  const ap = K.apples[0];
  for (let i = 0; i < 2; i++) {
    await poses(X, [[girl, "bend"]], 600);
    pose(X, girl, "dive");
    await $(at(X, ap, ap.x, X.y - 2, 350)); // the apple dives
    await $(X.C.wait(300));
    await $(at(X, ap, ap.x + (i ? -3 : 3), X.y - 12, 300)); // comes up
    ap.el.fr.style.transformOrigin = "50% 50%"; // it turns about its own middle
    X.run.fx(ap.el.fr, [{ transform: "rotate(0deg)" }, { transform: `rotate(${i ? -360 : 360}deg)` }], { duration: 700 });
    await $(X.C.wait(400));
    await $(at(X, ap, ap.x, X.y - 9, 300));
    await $(X.C.wait(300));
    await poses(X, [[girl, "bend"]], 600);
  }
  await poses(X, [[girl, "dive"]], 900);
  // she has it
  await $(fade(X, ap, 0, 120));
  const bite = hold(X, girl, "apple", { head: true, at: [9, 9], look: "bitten" });
  await poses(X, [[girl, "behind"]], 300);
  for (let i = 0; i < 6; i++) {
    const [hx, hy] = headPx(girl);
    await $(tossId(X, "drip", { x: girl.x + (hx + 14 - girl.w / 2), y: girl.y - girl.h + hy + 18 }, { x: girl.x + (hx + 14 - girl.w / 2) + (i % 2) * 6, y: X.y - 6 }, 0, 420));
    await $(X.C.wait(150));
  }
  // the boy puts his whole head in
  await poses(X, [[boy, "behind", -1]], 700);
  await poses(X, [[boy, "dive"]], 500);
  await poses(X, [[boy, "deep"]], 1700);
  const ap2 = K.apples[2];
  await $(fade(X, ap2, 0, 100));
  const mine = hold(X, boy, "apple", { head: true, at: [9, 9], look: "bitten" });
  await poses(X, [[boy, "chin"]], 2600);
  await $(tossId(X, "drip", { x: boy.x - 8, y: boy.y - 20 }, { x: boy.x - 8, y: X.y - 6 }, 0, 500));
  await $(X.C.wait(1200));
  await Promise.all([goOff(X, boy, 0), goOff(X, girl, 900), hide(X, K.all)]);
  letGo(girl, bite); letGo(boy, mine);
}

async function scones(X) {
  const { x0, P } = X, hot = P.hot ? "Hot" : "", wide = X.width >= 260, K = kitchen(X, { turnip: wide ? "dark" : null, line: true, window: wide });
  const base = x0 + X.line - 50;
  if (!wide) { fade(X, K.table, 0, 1); K.all.splice(K.all.indexOf(K.table), 1); }
  const boy = person(X, "boy" + hot, "boy", base + 62, 1), small = person(X, "small" + hot, SMALLEST.name, base + 26, 1);
  const s1 = thing(X, "scone", base + 44, 6, 0, "scone", false), s2 = thing(X, "scone", base + 82, 6, 1, "scone", false);
  [s1, s2].forEach((s) => { s.el.sq.style.transformOrigin = "50% 0"; s.el.dataset.sfReach = "4"; });
  let dad = null, down = null;
  show(X, K.all);
  await $(show(X, [s1, s2], 500));
  if (wide && X.width >= 320) { tubOn(X, K, x0 + 112, true, 3); show(X, [K.tub, ...K.apples]); }
  await Promise.all([enter(X, boy, base + 65, 0), enter(X, small, base + 27, 1000)]);
  await poses(X, [[boy, "behind", 1], [small, "behind", 1]], 800);
  const swing = (s, deg) => X.run.fx(s.el.sq, [0, -deg, deg * 0.6, -deg * 0.3, 0].map((v) => ({ transform: `rotate(${v}deg)` })), { duration: 1300, easing: "ease-in-out" });
  for (let i = 0; i < 3; i++) {
    await poses(X, [[small, "biteUp"], [boy, "stand"]], 350);
    swing(s1, 22);
    await poses(X, [[small, "behind"], [boy, "biteUp"]], 350);
    swing(s2, 20);
    await poses(X, [[boy, "behind"]], 900);
  }
  // she waits, mouth open, until it comes back by itself
  pose(X, small, "biteUp");
  X.run.fx(s1.el.sq, [{ transform: "rotate(0deg)" }, { transform: "rotate(-34deg)", offset: 0.4 }, { transform: "rotate(0deg)" }], { duration: 2600, easing: "ease-in-out" });
  await $(X.C.wait(2700));
  // she has it: a bite gone, treacle round her mouth
  await $(X.C.wait(700));
  frameTo(X, s1, 2);
  const goo = hold(X, small, "treacle", { head: true, at: [4, 8], look: "treacle" });
  await $(X.C.wait(700));
  pose(X, small, "behind");
  await shift(X, small, base + 22, 600, "behind");
  await $(X.C.wait(2000));
  if (wide) {
    dad = person(X, "father" + hot, "father", base - 10, 1, 0, { arms: true });
    const cloth = hold(X, dad, "cloth");
    pose(X, small, "stand", -1);
    await enter(X, dad, base - 10, 0);
    await poses(X, [[dad, "wipe"]], 500);
    // the smear turns with her face
    letGo(small, goo);
    const g2 = hold(X, small, "treacle", { head: true, at: [4, 8], look: "treacle" });
    await play2(X, dad, ["wipe", "reach"], 260, 1600);
    await poses(X, [[dad, "wipe"]], 300);
    // the cloth sticks
    letGo(dad, cloth);
    const stuck = hold(X, small, "cloth", { head: true, at: [6, 4], look: "cloth" });
    pose(X, small, "stand");
    await poses(X, [[dad, "stand"]], 500);
    await poses(X, [[dad, "look"]], 2600);
    await Promise.all([goOff(X, boy, 0), goOff(X, small, 800), goOff(X, dad, 1700), hide(X, [...K.all, s1, s2])]);
    letGo(small, stuck); letGo(small, g2);
  } else {
    await $(X.C.wait(2000));
    await Promise.all([goOff(X, boy, 0), goOff(X, small, 800), hide(X, [...K.all, s1, s2])]);
  }
}

async function dress(X) {
  const { x0, P } = X, hot = P.hot ? "Hot" : "", wide = X.width >= 260, K = kitchen(X, { turnip: "dark" });
  const dad = wide ? person(X, "father" + hot, "father", x0 + 22, 1, 0, { arms: true }) : null;
  const girl = person(X, "girlG" + hot, "girl", x0 + 92, 1, 0, { arms: true }), small = person(X, "small" + hot, SMALLEST.name, x0 + 128, -1);
  const boy = wide ? person(X, "boyG" + hot, "boy", x0 + 164, -1) : null;
  if (X.width >= 340) { tubOn(X, K, x0 + 236, true, 3); show(X, [K.tub, ...K.apples]); }
  show(X, K.all);
  await Promise.all([boy && enter(X, boy, x0 + 166, 0), enter(X, small, x0 + 128, 800), enter(X, girl, x0 + 96, 1700), dad && enter(X, dad, x0 + 20, 2000)]);
  pose(X, small, "stand", -1); if (boy) pose(X, boy, "stand", -1);
  // the sheet goes over the smallest, the wrong way round
  pose(X, girl, "out");
  const sheet = hold(X, girl, "sheet", { dy: 4 });
  await $(X.C.wait(900));
  await poses(X, [[girl, "up"], [small, "stand"]], 1000);
  await shift(X, small, x0 + 122, 500);
  const g = "smallG" + hot;
  X.C.swap(small, X.S.smallBlind); small.sheet = "smallBlind";
  letGo(girl, sheet);
  pose(X, small, "stand", -1); pose(X, girl, "stand");
  await $(X.C.wait(900));
  await play2(X, small, ["grope", "groan", "out"], 420, 3800); // a hand gropes about
  // she turns it round: two eyes appear
  pose(X, small, "stand");
  await poses(X, [[girl, "reach"]], 700);
  X.C.swap(small, X.S.smallHalf); small.sheet = "smallHalf";
  await poses(X, [[girl, "give"]], 800);
  X.C.swap(small, X.S[g]); small.sheet = g;
  await poses(X, [[small, "stand"]], 900);
  await poses(X, [[girl, "stand"]], 1200);
  // the father lights the candle
  let arm = null, reach = 0;
  if (!dad) {
    // the arm slides out of the card's left edge, and is cut there however far it reaches
    arm = thing(X, "arm", X.left + X.S.arm.w / 2, 26, 0, "arm", false);
    arm.el.sq.style.overflow = "hidden";
    reach = x0 + 50 - X.left - X.S.arm.w + 6;
    arm.el.fl.style.transform = `translateX(${-X.S.arm.w}px)`;
    arm.el.style.opacity = "1";
    await $(X.C.move(arm.el.fl, [{ transform: `translateX(${-X.S.arm.w}px)` }, { transform: `translateX(${reach}px)` }], 1100, "ease-out"));
    await $(X.C.wait(500));
  }
  else {
    const match = hold(X, dad, "match", { dx: 2, dy: -5 });
    await poses(X, [[dad, "carry"]], 800);
    await poses(X, [[dad, "reach"]], 1100);
    frameTo(X, K.neep, NEEP.indexOf("lit"));
    await $(X.C.wait(500));
    letGo(dad, match);
    await poses(X, [[dad, "stand"]], 400);
  }
  if (!dad) {
    frameTo(X, K.neep, NEEP.indexOf("lit"));
    await $(X.C.wait(600));
    await $(X.C.move(arm.el.fl, [{ transform: `translateX(${reach}px)` }, { transform: `translateX(${-X.S.arm.w}px)` }], 900, "ease-in"));
  }
  X.run.glow(K.neep.el, P.fog ? 74 : 46, K.neep.w / 2, K.neep.h / 2 + 2);
  await $(X.C.wait(700));
  // all three take one step back
  await Promise.all([girl, small, boy].filter(Boolean).map((a, i) => shift(X, a, a.x + 14 - (i === 0 ? 6 : 0), 700)));
  await $(X.C.wait(2400));
  await Promise.all([boy && goOff(X, boy, 0), goOff(X, small, 700), goOff(X, girl, 1500), dad && goOff(X, dad, 2600), hide(X, K.all)]);
}

// ---- the neighbour's door
const DOOR = { shut: 0, ajar: 1, open: 2 };
const doorTo = (X, D, k) => frameTo(X, D.door, DOOR[k] + (X.P.wet ? 3 : 0));
const carryNeep = (P) => (P.snow ? "litSnow" : P.lit ? "carryLit" : "carryDark");
// In fog a guiser is a grey shape first and takes its colours as it comes near.
const GREY = "grayscale(1) contrast(0.25) brightness(1.45)";
function outOfGrey(X, a, delay, x) {
  const walkMs = 300 + (Math.max(0, x - X.left - 16) / a.speed) * 1000;
  X.run.fx(a.el.sq, [{ filter: GREY }, { filter: GREY, offset: 0.5 }, { filter: "grayscale(0) contrast(1) brightness(1)" }], { duration: walkMs + 1200, delay, fill: "backwards" });
}
// The group comes in from the card's left end, the smallest leading with the lantern, and the door is made.
async function arrive(X, o) {
  const { P, width } = X, wide = width >= 260;
  const cx = X.left + Math.round(wide ? Math.max(170, Math.min(width - 66, width * 0.66)) : Math.max(100, width - 62));
  const D = { cx, wide };
  if (P.fog) { D.bank = thing(X, "fog", cx - 70, -2, 0, "fog", false); fade(X, D.bank, 0.85, 600); }
  D.door = thing(X, "door", cx, 0, (P.wet ? 3 : 0) + (P.hot ? 2 : 0), "door", false);
  const nid = P.hot ? "neighHot" : P.wind || P.storm ? "neighBlow" : "neigh";
  D.neigh = person(X, nid, "neighbour", cx + 2, -1, 4);
  const who = (id) => `${id}G${P.dress}`;
  D.girl = wide ? person(X, who("girl"), "girl", X.left + 16) : null;
  D.boy = wide ? person(X, who("boy"), "boy", X.left + 16) : null;
  D.small = person(X, who("small"), SMALLEST.name, X.left + 16);
  D.kids = [D.small, D.girl, D.boy].filter(Boolean);
  // where each stands at the door (close), and a step back once it is open
  D.near = [cx - 64, cx - 36, cx - 90]; // the big girl at the door itself, nobody between her hand and it
  D.back = [cx - 44, cx - 70, cx - 102];
  if (!wide) D.back = [Math.max(X.left + 18, cx - 46)];
  if (P.hot) pose(X, D.neigh, "nStand");
  await $(fade(X, D.door, 1, 500));
  D.lantern = lanternIn(X, D.small, carryNeep(P));
  if (P.lit) X.run.glow(D.lantern.el, P.fog ? 76 : 40, X.S.neep.w / 2, X.S.neep.h / 2 + 2);
  breathe(X, D.kids);
  // the smallest runs ahead and puts the lantern down beside the door; the others come up behind
  const first = async () => {
    await enter(X, D.small, cx + 24, 0);
    await setDown(X, D);
    await shift(X, D.small, o.near ? D.near[0] : D.back[0], 1100, "stand");
  };
  const stops = D.kids.map((a, i) => (o.near ? D.near : D.back)[i]);
  if (P.fog) D.kids.forEach((a, i) => outOfGrey(X, a, i ? 3600 + (i - 1) * 1100 : 0, i ? stops[i] : cx + 24));
  if (P.fog) { const veil = thing(X, "fog", X.left + 56, -2, 0, "fogFront", false); fade(X, veil, 0.7, 300).then(() => X.run.later(3500, () => fade(X, veil, 0, 5000))); }
  await Promise.all([first(), ...D.kids.slice(1).map((a, i) => enter(X, a, stops[i + 1], 3600 + i * 1100))]);
  if (D.bank) fade(X, D.bank, 0.25, 2500);
  if (P.wet) {
    const steam = () => {
      if (!D.small.el.isConnected || X.C.halted || X.run.dead) return;
      const n = D.set;
      if (n) { rise(X.run, X.run.stage, X.S.steam, n.x, n.y - 15, { dx: 2, up: 14, ms: 1600, hold: 0.6 }); X.run.stage.lastElementChild.style.zIndex = "4"; }
      X.run.later(1500, steam);
    };
    steam();
  }
  return D;
}
// the lantern by its string, the arm raised so that it hangs clear of the step
function lanternIn(X, a, f) { a.lampy = true; pose(X, a, "lamp"); return hold(X, a, "neep", { hang: true, f: NEEP.indexOf(f), look: "lantern", dx: 2 }); }
// The lantern goes from the smallest's hand down on to the step, beside the door.
async function setDown(X, D) {
  const h = handAt(D.small);
  letGo(D.small, D.lantern);
  D.small.lampy = false;
  D.set = thing(X, "neep", h.x + 2, X.y - h.y - 22, NEEP.indexOf(carryNeep(X.P)), "lantern");
  if (X.P.lit) X.run.glow(D.set.el, X.P.fog ? 76 : 44, D.set.w / 2, D.set.h / 2 + 2);
  pose(X, D.small, "reachLow", 1);
  await $(at(X, D.set, D.cx + 46, X.y, 600));
  await poses(X, [[D.small, "stand"]], 200);
}
async function open(X, D) {
  if (!X.P.hot) { doorTo(X, D, "ajar"); await $(X.C.wait(450)); doorTo(X, D, "open"); }
  pose(X, D.neigh, "nStand");
  await $(fade(X, D.neigh, 1, 500));
}
// The knock: the big girl's knuckles on the door (on the open one in the heat, and the neighbour steps into it).
async function knock(X, D) {
  if (X.P.freezing) { for (let i = 0; i < 4; i++) { D.kids.forEach((a) => pose(X, a, "stamp")); await $(X.C.wait(240)); D.kids.forEach((a) => pose(X, a, a === D.small ? "carryB" : "stand")); await $(X.C.wait(240)); } }
  for (let i = 0; i < 3; i++) { await poses(X, [[D.girl, "knock"]], 320); await poses(X, [[D.girl, "knock2"]], 260); }
  await poses(X, [[D.girl, "knock"]], 1400);
}
// The guisers go on: the lantern is taken up, and they walk off past the shut door.
async function goOn(X, D) {
  await $(fade(X, D.neigh, 0, 500));
  if (!X.P.hot) doorTo(X, D, "shut");
  // the smallest takes the lantern up again on the way past
  if (D.set) {
    await walk(X, D.small, D.cx + 24);
    pose(X, D.small, "reachLow", 1);
    await $(at(X, D.set, handAt(D.small).x, X.y - 6, 300));
    D.set.el.remove(); D.set = null;
    D.lantern = lanternIn(X, D.small, carryNeep(X.P));
  }
  await Promise.all([...D.kids.map((a, i) => goOff(X, a, i * 900)), fade(X, D.door, 0, 2500), D.bank && fade(X, D.bank, 0, 1500)]);
}
// From her bowl into the bag, by hand: she takes it, reaches, and it goes in.
async function gift(X, D, id, bowlAt, bag) {
  const n = D.neigh;
  await poses(X, [[n, "nod"]], 500);
  await poses(X, [[n, bowlAt]], 450);
  const it = hold(X, n, id, { dy: -2 });
  await $(X.C.wait(350));
  pose(X, n, "nGive");
  await $(X.C.wait(250));
  const who = bag.a, from = handAt(n), to = handAt(who, bag.hand);
  letGo(n, it);
  await $(tossId(X, id, from, { x: to.x, y: to.y + 2 }, 4, 500));
  await poses(X, [[n, "fold"]], 250);
}

// Another sheet of the same guiser: with the bag over its arm, or without.
function dressed(X, a, sheet) { X.C.swap(a, X.S[sheet]); a.sheet = sheet; }

async function turn(X) {
  const D = await arrive(X, { near: true }), { P } = X, { neigh, girl, boy, small } = D;
  const own = `smallG${P.dress}`;
  dressed(X, small, own + "Bag");
  const bag = hold(X, small, "bag", { hand: "b", hang: true });
  pose(X, small, "carryB");
  await knock(X, D);
  pose(X, girl, "stand");
  await open(X, D);
  const bowl = hold(X, neigh, "bowl", { hand: "b", dy: -4 });
  await Promise.all(D.kids.map((a, i) => shift(X, a, D.back[i], 800)));
  // she looks at them, eyebrows up; the smallest holds out the bag
  letGo(small, bag);
  dressed(X, small, own);
  pose(X, small, "offer");
  const bag2 = hold(X, small, "bag", { hang: true });
  await $(X.C.wait(1200));
  if (P.storm) { pose(X, small, "cling"); }
  for (let i = 0; i < 2; i++) { await poses(X, [[neigh, "shakeL"]], 550); await poses(X, [[neigh, "shakeR"]], 550); }
  await poses(X, [[neigh, "fold"]], 1400);
  if (P.storm) { await $(X.C.wait(1500)); pose(X, small, "offer"); }
  // the boy juggles three apples; one lands on his beak and stays there
  const balls = [0, 1, 2].map(() => thing(X, "apple", boy.x, 30, 0, "juggle", false));
  pose(X, boy, "jug1");
  const h1 = () => handAt(boy, "f"), h2 = () => handAt(boy, "b");
  await $(show(X, balls, 300));
  const throwOne = async (b, i) => {
    const a = { x: boy.x + 8, y: X.y - 30 }, c = { x: boy.x - 12, y: X.y - 30 }, [from, to] = i % 2 ? [a, c] : [c, a];
    await $(X.C.move(b.el, arcFrames(from, to, 36, (x, y) => X.C.at(b, x, y)), 960, "linear"));
  };
  await Promise.all([
    play2(X, boy, ["jug1", "jug2"], 320, 5120),
    ...balls.map(async (b, k) => { await $(X.C.wait(k * 320)); for (let i = 0; i < 5; i++) await throwOne(b, i + k); }),
  ]);
  const [hx, hy] = headPx(boy), beak = { x: boy.x + (hx + 20 - boy.w / 2), y: boy.y - boy.h + 2 + hy + 9 };
  await $(X.C.move(balls[0].el, arcFrames({ x: boy.x + 8, y: X.y - 30 }, { x: beak.x, y: beak.y }, 34, (x, y) => X.C.at(balls[0], x, y)), 800, "linear"));
  balls[0].el.remove();
  const stuck = hold(X, boy, "apple", { head: true, at: [16, 1], look: "beakapple" });
  const b1 = hold(X, boy, "apple", { dy: -3 }), b2 = hold(X, boy, "apple", { hand: "b", dy: -3 });
  balls[1].el.remove(); balls[2].el.remove();
  await poses(X, [[boy, "nose"]], 2400);
  letGo(boy, b1); letGo(boy, b2);
  pose(X, boy, "stand");
  // the big girl sings, a hand on her heart, longer than anyone needs
  const notes = P.storm ? 2 : 1;
  await play2(X, girl, ["sing", "sing", "sing2", "sing2"], 500, 6500, (i) => { for (let k = 0; k < notes; k++) fromMouth(X, girl, "note", { delay: k * 220 }); });
  pose(X, girl, "stand");
  await $(X.C.wait(500));
  // a nod at each, and apple, nuts, sweet and coin go into the bag
  for (const id of ["apple", "nuts", "sweet", "coin"]) await gift(X, D, id, "nTake", { a: small, hand: "f" });
  letGo(small, bag2);
  dressed(X, small, own + "Bag");
  await poses(X, [[small, "carryB"], [boy, "stand"]], 100);
  hold(X, small, "bag", { hand: "b", hang: true });
  letGo(neigh, bowl);
  letGo(boy, stuck);
  await goOn(X, D);
}

async function poem(X) {
  const D = await arrive(X, {}), { P, C } = X, { neigh, girl, boy, small, wide, cx } = D;
  // the bag: on the smallest's arm, or in the big girl's hand
  if (!wide) dressed(X, small, `smallG${P.dress}Bag`);
  const bag = wide ? { a: girl, hand: "f", it: hold(X, girl, "bag", { hang: true }) } : { a: small, hand: "b", it: hold(X, small, "bag", { hand: "b", hang: true }) };
  if (wide) pose(X, girl, "carry");
  else pose(X, small, "carryB");
  await open(X, D);
  // she sets her bowl on the step
  const bowl = hold(X, neigh, "bowl", { hand: "b", dy: -4 });
  await poses(X, [[neigh, "nStand"]], 900);
  await poses(X, [[neigh, "setB"]], 600);
  const h = handAt(neigh, "b");
  const step = thing(X, "bowl", h.x, X.y - h.y - 8, 0, "bowl");
  step.el.style.zIndex = "2";
  letGo(neigh, bowl);
  await $(at(X, step, cx + 22, X.y - 1, 500));
  await poses(X, [[neigh, "stand"]], 500);
  // the smallest is pushed forward, and nothing comes
  if (wide) pose(X, girl, "push");
  await shift(X, small, D.back[0] + 14, 450, P.storm && wide ? "cling" : "stand");
  if (wide) pose(X, girl, "carry");
  await poses(X, [[small, "talk"]], 1400);
  for (let i = 0; i < 2; i++) { await poses(X, [[small, "gazeL"]], 1100); await poses(X, [[small, "gazeR"]], 1100); }
  // silence; the big girl's lips move behind
  pose(X, small, "gazeL");
  if (wide) { await play2(X, girl, ["gTalk", "gTalk2", "carry"], 320, 3600); pose(X, girl, "carry"); }
  else await $(C.wait(1800));
  // the neighbour bends down and whispers the beginning
  await poses(X, [[neigh, "bend"], [small, "stand"]], 700);
  await play2(X, neigh, ["bend", "bend", "bend"], 300, 1800);
  for (let i = 0; i < 2; i++) { await poses(X, [[small, "bow"]], 260); await poses(X, [[small, "stand"]], 260); }
  pose(X, neigh, "stand");
  // and out it comes, very fast
  await play2(X, small, ["fly1", "fly2"], 280, 5600, (i) => { if (i % 2 === 0) fromMouth(X, small, "note"); });
  pose(X, small, "stand");
  await $(C.wait(300));
  // she claps, eyebrows down at last, and gives the coin and the sweet
  await play2(X, neigh, ["clap1", "clap2"], 300, 3000);
  pose(X, neigh, "stand");
  for (const id of ["coin", "sweet"]) {
    await shift(X, neigh, cx + 18, 300, "nLow");
    await $(C.wait(250));
    const it = hold(X, neigh, id, { dy: -2 });
    await shift(X, neigh, cx + 2, 450, "give");
    pose(X, small, "reach", 1);
    await $(C.wait(450));
    letGo(neigh, it);
    const mine = hold(X, small, id, { dy: -2 });
    pose(X, neigh, "stand");
    await $(C.wait(400));
    if (wide) { // into the bag the big girl holds behind her
      pose(X, small, "take", 1);
      pose(X, girl, "reach");
      await $(C.wait(500));
    }
    const from = handAt(small), to = handAt(bag.a, bag.hand);
    letGo(small, mine);
    await $(tossId(X, id, from, { x: to.x, y: to.y + 4 }, 4, 500));
    pose(X, small, "stand");
    if (wide) pose(X, girl, "carry");
    await $(C.wait(300));
  }
  // the sheet bows, and treads on itself
  await poses(X, [[small, "bow"]], 1200);
  small.el.sq.style.transformOrigin = "50% 100%";
  small.el.dataset.sfReach = "4";
  pose(X, small, "stamp");
  await $(C.move(small.el.sq, [0, 16, -12, 9, 0].map((v) => ({ transform: `rotate(${v}deg)` })), 900));
  await poses(X, [[small, "show"]], 700);
  await poses(X, [[small, "stand"]], 700);
  await $(fade(X, step, 0, 500));
  if (!wide) { letGo(small, bag.it); dressed(X, small, `smallG${P.dress}`); }
  await goOn(X, D);
  if (wide) letGo(girl, bag.it);
}

async function nuts(X) {
  const { x0, P, C } = X, hot = P.hot ? "Hot" : "";
  const hx = x0 + 122;
  const rug = thing(X, "rug", x0 + 88, -1, 0, "rug", false), fire = thing(X, "hearth", hx + 8, 0, 0, "hearth", false);
  fire.el.style.zIndex = "0";
  const small = person(X, "small" + hot, SMALLEST.name, x0 + 62), woman = person(X, P.hot ? "neighHot" : "neigh", "neighbour", x0 + 86);
  await $(show(X, [rug, fire]));
  X.run.glow(fire.el, 56, fire.w / 2, fire.h - 14);
  X.C.cycle(fire, 0, 2, 900, 1);
  await Promise.all([enter(X, woman, x0 + 86, 0), enter(X, small, x0 + 60, 900)]);
  await poses(X, [[woman, "bow"], [small, "bow"]], 450);
  await poses(X, [[woman, "sit"], [small, "sit"]], 1200);
  const spots = [x0 + 108, x0 + 116];
  for (let i = 0; i < 2; i++) {
    const it = hold(X, woman, "nut", { dy: -2 });
    await $(C.wait(800));
    await poses(X, [[woman, "sitReach"]], 700);
    const h = handAt(woman);
    letGo(woman, it);
    const n = thing(X, "nut", h.x, X.y - h.y - 4, 0, "nut");
    n.el.style.zIndex = "1";
    await $(at(X, n, spots[i], X.y - 1, 350));
    X.run.glow(n.el, 18, n.w / 2, n.h / 2);
    (X.nuts || (X.nuts = [])).push(n);
    await poses(X, [[woman, "sit"]], 600);
  }
  // they glow quietly side by side; she looks at them longer than the child does
  await poses(X, [[woman, "sitLook"], [small, "sitLook"]], 4200);
  await poses(X, [[small, "sitAway"]], 5200);
  await poses(X, [[woman, "sit"]], 800);
  await $(hide(X, [rug, fire, small, woman, ...X.nuts], 900));
}

const SCENES = { turnip: turnipScene, hollow, tub, face, apples, scones, dress, turn, poem, nuts };

// No card for it: along the bottom of the screen, the three guisers and the lantern; before dusk the father and
// the smallest with the turnip.
async function march(X) {
  const { P, L } = X, w = innerWidth, guise = P.lit;
  const cast = guise
    ? [["girlG", "girl"], ["boyG", "boy"], ["smallG", SMALLEST.name]].map(([id, n], i) => person(X, id + P.dress, n, -30 - i * 46))
    : [["father", "father"], ["small", SMALLEST.name]].map(([id, n], i) => person(X, id + (P.hot ? "Hot" : P.snow ? "Snow" : ""), n, -30 - i * 46));
  const it = hold(X, cast[0], "neep", { hang: true, f: NEEP.indexOf(guise ? carryNeep(P) : "whole"), look: guise ? "lantern" : "turnip", dy: guise ? 0 : -8 });
  if (guise) X.run.glow(it.el, P.fog ? 76 : 40, X.S.neep.w / 2, X.S.neep.h / 2 + 2);
  breathe(X, cast);
  const speed = Math.max(46, (w + 180) / 30);
  await Promise.all(cast.map(async (a, i) => {
    a.speed = speed;
    a.el.style.opacity = "1";
    a.carry = i === 0 ? IDX.c0 : null;
    pose(X, a, i === 0 ? "carry" : "stand", 1);
    await $(X.C.walk(a, L, w + 140 - i * 46));
  }));
}

async function halloweenGb(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "halloweenGb", { n: {} }), key = cell(ctx);
  const n = D.n[key] || 0, P = planOf(ctx, n);
  const S = sprites(), st = run.hgb || (run.hgb = {});
  const cards = DECOR.forPass(run.owner);
  let card = cards.find((c) => c.el === st.el && c.width >= NEED[P.scene]) || pickCard(cards, 260, { room: 66 }) || pickCard(cards, NEED[P.scene], { room: 66 });
  // a card too small for the hearth plays the poem again
  if (!card && P.scene === "nuts") { card = pickCard(cards, 170, { room: 66 }); if (card) P.scene = "poem"; }
  if (card) st.el = card.el;
  // the big two need room beside the door: a card under 260 px plays the poem in the turn's place
  if (card && P.scene === "turn" && card.width < 260) P.scene = "poem";
  D.n[key] = n + 1;
  const first = !D.st.tub && ctx.phase === "morning";
  if (P.scene === "tub") diaryMark(D, "tub");
  const L = card ? cardLeg(card, 1, 10) : edgeLeg(1, 40);
  return castPass(run, { legs: card ? [L] : null, speed: 52, cycle: 480, stand: IDX.stand }, async (C) => {
    const X = { run, ctx, P, S, C, L, y: L.y, first };
    if (!card) { X.speed = 52; X.left = 0; return march(X); }
    const w = card.width;
    X.width = w; X.left = card.l; X.right = card.r;
    X.speed = Math.max(52, w / 6);
    // the kitchen stands near the left end; on a narrow card only the thing of the scene and two people
    X.x0 = card.l + (w >= 260 ? 6 : Math.max(0, Math.round((w - 184) / 2)));
    X.line = P.scene === "scones" ? (w >= 260 ? 208 : 78) : null;
    if (P.scene === "scones" && w < 260) X.x0 = card.l + Math.round(w / 2) - 76;
    if (P.scene === "nuts" && w >= 260) X.x0 = card.l + 30;
    if (P.scene === "nuts" && w < 180) X.x0 = card.l - 8;
    await SCENES[P.scene](X);
    return true;
  });
}

defineSeason({
  id: "halloween-gb",
  name: "Halloween (United Kingdom)",
  since: "0.3.4",
  version: 3,
  aka: ["Hallowe'en"],
  cultures: ["uk"],
  region: ["Scotland"],
  date: DATE.fixed(10, 31),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: halloweenGb,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    actor: { name: "the smallest guiser", select: '[data-sf-actor="smallest"]' },
  },
  internals: { ART, HG_PAL, SHEETS, THINGS, NEEP, IDX, POSES, sceneOf, pickScene, planOf, figFrame, sprites },
});

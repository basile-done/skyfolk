// osmi-mart-rs: Osmi mart, 8 March in Serbia (a flower stall heaped with bouquets, women carrying flowers, one red carnation from a boy to his grandmother and one from her to the seller, a cat that lives in the carnation bucket)
//
// International Women's Day. Flowers only: no slogan, no banner, no heart,
// no letters. The seller, the boy with two coins, the grandmother, the cat,
// the hours, the lit window and the weather are the show's own. No umbrella
// in any weather: hands hold flowers, coins, a bag or the cart. The stall is
// a decoration; while a scene plays, its table is drawn once more in front of
// the seller, so that she stands behind it. All figures are drawn facing
// right and mirrored by the actor.

// ---- art
const OM_PAL = {
  ...PAL,
  R: "#c4383c", D: "#8e2226", P: "#e57f9d", Y: "#f2c443", C: "#f4ecd8", G: "#2f7a4d", H: "#5aa06c", T: "#b08050", t: "#85592f",
  M: "#8d929c", N: "#6b707a", K: "#d9c29a", J: "#4b76b3", j: "#38598a", F: "#8cc3ea", f: "#639cc6", L: "#f0c630", z: "#b8931f",
  U: "#7a3d6c", V: "#5a2a50", A: "#3f8f55", Q: "#e08a2e", q: "#a8601c", B: "#7a5232", I: "#5d3d25", E: "#2f5a3e", e: "#21432d",
  W: "#c9ccd4", X: "#53565f", Z: "#3a3d46", S: "#a8704a", h: "#d8d4cc", i: "#b9b4ac", m: "#9a3f38", x: "#ffdf96", O: "#8a96a8",
};
const GW = 26, GH = 32, CX = 13; // a figure's grid: feet on the last row, the body's middle at column 13
// Hands (dx forward of the middle, dy under the shoulder) and the body's stance.
const POSES = {
  stand: { r: [3, 7], f: [-5, 7] }, pocket: { r: [2, 6], f: [-4, 6], hide: 1 }, push: { r: [7, 6], f: [6, 6] }, carry: { r: [5, 2], f: [4, 3] },
  cradle: { r: [6, 6], f: [1, 5], elbow: [-2, 6] }, shoulder: { r: [-6, 3], f: [-5, 7] }, face: { r: [5, 1], f: [3, 2] }, give: { r: [6, 3], f: [-5, 7] },
  give2: { r: [6, 3], f: [5, 4] }, upR: { r: [6, -4], f: [-5, 7] }, upF: { r: [3, 7], f: [-8, -3] }, wide: { r: [9, 0], f: [-10, 0] },
  reach: { r: [4, -9], f: [-4, -9] }, pull: { r: [4, -2], f: [-4, -2] }, point: { r: [9, 2], f: [-5, 7] }, pointDown: { r: [9, 7], f: [-5, 7] },
  pointUp: { r: [6, -10], f: [-5, 7] }, pointHigh: { r: [9, -6], f: [-5, 7] }, palm: { r: [7, 4], f: [-5, 7] }, behind: { r: [-6, 6], f: [-5, 6] }, chest: { r: [0, 3], f: [-5, 7] },
  holdChest: { r: [2, 3], f: [-1, 3] }, nose: { r: [3, 5], f: [-1, 2], face: "down", head: [1, 1], cheek: 1 }, sniff: { r: [3, 2], f: [-1, 2], face: "down", head: [1, 2] },
  table: { r: [7, 7], f: [-5, 7] }, apron: { r: [2, 6], f: [-3, 6] }, bend: { r: [9, 6], f: [3, 7], lean: 4, head: [1, 3] }, bendBoth: { r: [8, 6], f: [6, 6], lean: 3, head: [1, 2] },
  set: { r: [5, 8], f: [3, 8], lean: 2, head: [0, 1] }, bag: { r: [6, 4], f: [4, 5] }, laugh: { r: [3, 6], f: [-5, 6], lean: -2, face: "laugh", head: [-1, 0] },
  leanB: { r: [1, 7], f: [-7, 6], lean: -5 }, leanF: { r: [7, 6], f: [-2, 7], lean: 5 }, peek: { r: [-6, 6], f: [-5, 6], lean: 5 },
  nod: { r: [3, 7], f: [-3, 7], lean: 5, head: [2, 3], face: "down" }, nodGive: { r: [11, 2], f: [-3, 7], lean: 2, head: [1, 2], face: "down" }, across: { r: [11, 2], f: [-3, 6], lean: 2 }, up: { r: [3, 7], f: [-5, 7], face: "up" }, down: { r: [2, 7], f: [-4, 7], face: "down", head: [1, 2] },
  lookB: { r: [3, 7], f: [-5, 7], face: "back", head: [-1, 0] }, lookF: { r: [3, 7], f: [-5, 7], face: "back", head: [2, 0] }, me: { r: [0, 3], f: [-5, 7], head: [0, 1] },
  sit: { r: [4, 6], f: [1, 6], sit: 1 }, sitHand: { r: [8, 3], f: [1, 6], sit: 1 }, sitNose: { r: [3, 5], f: [-1, 2], sit: 1, face: "down", head: [1, 1], cheek: 1 },
  keep: { r: [3, 6], f: [-1, 6], front: 1 }, pointOut: { r: [11, 4], f: [-5, 7] }, swapA: { r: [8, 0], f: [7, 6] }, swapB: { r: [8, 6], f: [7, 0] }, dip: { r: [5, 9], f: [-5, 7], lean: 1, head: [0, 1] }, dipF: { r: [3, 7], f: [-6, 9], head: [0, 1] },
  downB: { r: [-6, 6], f: [-5, 6], face: "down", head: [1, 2] }, lookBH: { r: [-6, 6], f: [-5, 6], face: "back", head: [-1, 0] },
  along: { r: [11, -2], f: [3, 7], lean: 5, head: [2, 4], under: 1 }, tie: { r: [6, 6], f: [4, 7] }, swap: { r: [8, 3], f: [6, 5] }, lift: { r: [8, 0], f: [5, 0], lean: 1 }, take: { r: [6, -2], f: [4, 0] }, grab: { r: [6, 0], f: [-5, 7] },
  offer: { r: [7, 1], f: [-5, 7], face: "away" }, carryUp: { r: [5, 2], f: [4, 3], face: "up" }, pushUp: { r: [7, 6], f: [6, 6], face: "up" }, shield: { r: [5, 2], f: [5, -3], face: "up" },
  hatUp: { r: [6, -5], f: [-5, 7] }, hand: { r: [3, 7], f: [-5, 6] }, lead: { r: [6, 3], f: [-5, 7] },
};
// The walks: the same hands over four leg frames.
const WALKS = { walk: "stand", wCradle: "cradle", wShoulder: "shoulder", wFace: "face", wCarry: "carry", wBag: "bag", wPush: "push", wBehind: "behind", wHeld: "give", wHand: "hand", wLead: "lead", wPocket: "pocket", wCarryUp: "carryUp", wPushUp: "pushUp", wShield: "shield" };
// the seller's name, written out for the self-test's conformance check
const SELLER = { name: "seller" };
const POSE_NAMES = [...Object.keys(WALKS).flatMap((w) => [0, 1, 2, 3].map((i) => `${w}${i}`)), ...Object.keys(POSES), "step0", "step1"];
const poseOf = (name) => {
  const m = /^(w[a-zA-Z]+)(\d)$/.exec(name);
  if (m) return { ...POSES[WALKS[m[1]]], legs: +m[2] };
  if (name === "step0" || name === "step1") return { ...POSES.stand, legs: name === "step0" ? "stand" : "step" };
  return POSES[name];
};
const at = (n) => POSE_NAMES.indexOf(n);
const CHARS = {
  seller: { leg: 8, torso: 9, hair: "I", style: "curls", c: "J", cd: "j", low: "X", shoe: "k", apron: "A", broad: 1 },
  sellerHome: { leg: 8, torso: 9, hair: "I", style: "curls", c: "M", cd: "N", low: "X", shoe: "k", broad: 1, skirt: 3, collar: 1, flower: 1, hotTop: "J", hotDark: "j" },
  boy: { leg: 5, torso: 6, hair: "o", style: "short", c: "L", cd: "z", low: "j", shoe: "R", boots: 1 },
  gran: { leg: 6, torso: 8, hair: "h", style: "bun", c: "U", cd: "V", low: "Z", shoe: "k", skirt: 3, glasses: 1 },
  tall: { leg: 9, torso: 9, hair: "k", style: "long", c: "R", cd: "D", low: "Z", shoe: "k", skirt: 4 },
  young: { leg: 8, torso: 8, hair: "Y", style: "plait", c: "F", cd: "f", low: "j", shoe: "I" },
  grey: { leg: 8, torso: 8, hair: "O", style: "short", c: "E", cd: "e", low: "X", shoe: "k", skirt: 3, skin: "S", bag: 1 },
  man: { leg: 11, torso: 8, hair: "k", style: "short", c: "B", cd: "I", low: "X", shoe: "k", skirt: 1, noHood: 1 },
};
const STEPS_OM = [[-2, 2], [0, 0], [2, -2], [0, 0]];
// One figure. v: hood, snow, hot, gloves, wind.
const person = (o, name, v) => {
  const p = poseOf(name), g = grid(GW, GH), [P, H] = pen(g), skin = o.skin || "s", hood = v.hood && !o.noHood;
  const c = v.hot && o.hotTop ? o.hotTop : o.c, cd = v.hot && o.hotTop ? o.hotDark : o.cd;
  const hip = GH - o.leg, sh = hip - o.torso, lean = p.lean || 0, skirt = v.hot ? 0 : o.skirt || 0;
  const leanAt = (y) => Math.round((lean * (hip - y)) / o.torso), hw = o.broad ? 4 : 3;
  const hand = v.gloves ? "X" : skin;
  const arm = (h, near) => {
    const sx = CX + (near ? 0 : -2) + leanAt(sh + 1), sy = sh + 1, hx = CX + h[0] + (p.lean && !near ? 1 : 0), hy = sh + h[1] + (p.lean ? 1 : 0);
    const col = near ? cd : c === "M" ? "X" : cd;
    if (near && p.elbow) {
      const ex = CX + p.elbow[0], ey = sh + p.elbow[1];
      line(g, sx, sy, ex, ey, col); line(g, sx, sy + 1, ex, ey + 1, col); line(g, ex, ey, hx, hy, col); line(g, ex, ey + 1, hx, hy + 1, col);
    } else { line(g, sx, sy, hx, hy, col); line(g, sx, sy + 1, hx, hy + 1, col); }
    if (v.hot) { const mx = Math.round((sx + hx) / 2), my = Math.round((sy + hy) / 2); line(g, mx, my, hx, hy, skin); line(g, mx, my + 1, hx, hy + 1, skin); }
    if (!p.hide) { H(hx, hx + 1, hy, hand); H(hx, hx + 1, hy + 1, hand); }
  };
  if (!p.front) arm(p.f, false);
  // legs
  const leg = (x0, x1, col) => { line(g, x0, hip, x1, GH - 2, col); line(g, x0 + 1, hip, x1 + 1, GH - 2, col); H(x1, x1 + 2, GH - 1, o.shoe); H(x1, x1 + 1, GH - 2, o.shoe); if (o.boots) H(x1, x1 + 1, GH - 3, o.shoe); };
  if (p.sit) {
    for (const [dx, col] of [[-1, o.low], [1, o.low]]) { H(CX - 1, CX + 5 + dx, hip, col); H(CX - 1, CX + 5 + dx, hip + 1, col); leg(CX + 4 + dx, CX + 4 + dx, col); }
  } else {
    const [a, b] = typeof p.legs === "number" ? STEPS_OM[p.legs] : p.legs === "step" ? [-1, 5] : [0, 0];
    leg(CX - 3, CX - 3 + a, o.low);
    if (p.legs === "step") { line(g, CX, hip, CX + 5, GH - 4, o.low); line(g, CX + 1, hip, CX + 6, GH - 4, o.low); H(CX + 5, CX + 8, GH - 3, o.shoe); } else leg(CX, CX + b, o.low);
  }
  // torso and coat
  for (let y = sh; y < hip; y++) { const d = leanAt(y); H(CX - hw + d, CX + hw - 1 + d, y, c); P(CX - hw + d, y, cd); }
  if (!p.sit) for (let i = 0; i < skirt; i++) { const s = v.wind && i ? Math.min(2, i) : 0; H(CX - hw - s, CX + hw - 1 - (s ? 1 : 0), hip + i, c); P(CX - hw - s, hip + i, cd); }
  if (o.apron && !v.noApron) for (let y = sh + 3; y < hip + 3; y++) { const d = y < hip ? leanAt(y) : 0; H(CX - 1 + d, CX + hw - 1 + d, y, o.apron); }
  if (o.collar && !v.hot) { const d = leanAt(sh); H(CX - 2 + d, CX + 3 + d, sh, "W"); H(CX + 1 + d, CX + 3 + d, sh + 1, "W"); }
  if (o.noHood && v.snow) { const d = leanAt(sh); H(CX - hw + d, CX - hw + 2 + d, sh, "n"); H(CX + hw - 3 + d, CX + hw - 1 + d, sh, "n"); P(CX - hw + d, sh + 1, "g"); P(CX + hw - 1 + d, sh + 1, "g"); }
  if (o.bag) { line(g, CX - 1, sh, CX - 4, hip - 2, "I"); H(CX - 6, CX - 3, hip - 1, "B"); H(CX - 6, CX - 3, hip, "B"); H(CX - 6, CX - 3, hip + 1, "I"); }
  if (o.flower) { const d = leanAt(sh + 2); H(CX + 1 + d, CX + 3 + d, sh + 1, "R"); H(CX + 1 + d, CX + 3 + d, sh + 2, "D"); P(CX + 2 + d, sh, "R"); P(CX + 2 + d, sh + 3, "G"); }
  if (p.front) arm(p.f, true);
  // an arm stretched past the face goes behind the head
  if (p.under) arm(p.r, true);
  // head
  const hx = CX - 3 + leanAt(sh) + (p.head ? p.head[0] : 0), hy = sh - 6 + (p.head ? p.head[1] : 0);
  const face = p.face || "side", back = face === "back";
  const X = (i) => hx + (back ? 5 - i : i);
  const row = (i0, i1, y, ch) => { for (let i = i0; i <= i1; i++) P(X(i), hy + y, ch); };
  row(1, 4, 0, o.hair); row(0, 5, 1, o.hair);
  row(0, 1, 2, o.hair); row(2, 5, 2, skin);
  row(0, 0, 3, o.hair); row(1, 5, 3, skin);
  row(0, 0, 4, o.hair); row(1, 5, 4, skin);
  row(1, 4, 5, skin);
  const ey = face === "down" ? 4 : face === "up" ? 2 : 3;
  if (face === "away") {
    // turned right away: mostly the back of the head, the face on the far side
    for (let y = 2; y < 5; y++) { row(0, 3, y, skin); row(4, 5, y, o.hair); }
    row(0, 3, 5, skin); P(X(1), hy + 3, "k"); P(X(3), hy + 3, "k");
  } else {
    // laughing: the mouth wide open, nothing under the eyes
    P(X(2), hy + ey, "k"); P(X(4), hy + ey, "k");
    if (face === "laugh") { row(2, 4, 5, "m"); P(X(3), hy + 4, "m"); } else P(X(3), hy + 5, "m");
  }
  if (o.glasses) { P(X(3), hy + ey, "O"); P(X(5), hy + ey, "O"); P(X(1), hy + ey, "O"); }
  const stream = v.wind ? 2 : 0;
  if (o.style === "long") for (let y = 2; y < 11; y++) { const s = y > 5 ? stream : 0; row(-s, 0, y, o.hair); if (y < 9) P(X(1) - (back ? -1 : 1) * (s + 2), hy + y, o.hair); }
  if (o.style === "plait") for (let y = 3; y < 13; y++) { const x = v.wind ? -1 - Math.floor((y - 3) / 2) : 0; P(X(x), hy + y, y % 2 ? "Y" : "z"); P(X(x - 1), hy + y, y % 2 ? "z" : "Y"); }
  if (o.style === "curls") { row(0, 1, 0, o.hair); P(X(2), hy - 1, o.hair); P(X(4), hy - 1, o.hair); P(X(0), hy - 1, o.hair); row(-1, -1, 2, o.hair); row(-1, 0, 4, o.hair); row(0, 0, 5, o.hair); row(5, 5, 0, o.hair); }
  if (o.style === "bun") { row(-1, 2, -1, o.hair); row(-1, 1, -2, o.hair); P(X(0), hy - 1, "i"); }
  if (v.wind && o.style === "curls") row(-2, -1, 3, o.hair);
  if (hood) {
    row(0, 5, -1, c); row(-1, 5, 0, c); row(-1, 6, 1, c);
    for (let y = 2; y < 6; y++) row(-1, 0, y, c);
    // the opening's darker rim round the face, and the collar shut under the chin: a hood, not hair
    row(1, 5, 1, cd); for (let y = 2; y < 6; y++) P(X(1), hy + y, cd); row(1, 4, 6, cd);
    if (o.style === "bun") row(-2, 0, -1, c);
    if (v.snow) { row(0, 5, -2, "n"); row(-2, -1, -1, "g"); row(0, 4, -1, "n"); row(5, 6, -1, "g"); }
  }
  if (!p.under) arm(p.r, true);
  // the other hand laid on the cheek, the sleeve coming up to it
  if (p.cheek) { line(g, CX - 2, sh + 2, CX - 6, sh + 4, cd); line(g, CX - 6, sh + 4, hx - 1, hy + 5, cd); line(g, CX - 6, sh + 3, hx - 1, hy + 4, cd); H(hx - 1, hx, hy + 3, hand); H(hx - 1, hx + 1, hy + 4, hand); }
  return out(g);
};
const VARIANTS_OM = { n: {}, w: { wind: true }, h: { hot: true }, hw: { hot: true, wind: true }, r: { hood: true }, rg: { hood: true, gloves: true }, s: { hood: true, snow: true }, sg: { hood: true, snow: true, gloves: true }, g: { gloves: true }, gw: { gloves: true, wind: true }, rw: { hood: true, wind: true } };
const art = (frames, o) => ({ frames, pal: OM_PAL, ...o });
const figures = {};
for (const [who, o] of Object.entries(CHARS)) for (const [k, v] of Object.entries(VARIANTS_OM)) {
  // the frames are painted only when a sheet is asked for
  Object.defineProperty(figures, `${who}_${k}`, { enumerable: true, get: () => art(POSE_NAMES.map((n) => person(o, n, v))) });
}
// The seller without her apron (from the middle of `last`).
const noApron = (v) => art(POSE_NAMES.map((n) => person(CHARS.seller, n, { ...v, noApron: true })));

// Flower heads: a heap of n colours with a little green.
const head = (g, x, y, ch) => { const [P] = pen(g); P(x, y, ch); P(x + 1, y, ch); P(x, y + 1, ch); P(x + 1, y + 1, ch === "R" ? "D" : ch === "C" ? "K" : ch === "Y" ? "z" : ch === "P" ? "m" : ch); };
const HEAPS = [["R", "D"], ["P", "R"], ["Y", "Y"], ["C", "C"], ["R", "Y"]];
// The table with its buckets. W: its length; n: buckets; state: k0..k5 (full buckets so far), full, one, empty.
const table = (W, n, state) => {
  const g = grid(W, 15), [P, H, V] = pen(g), cat = W - 6;
  H(0, W - 1, 10, "K"); H(0, W - 1, 11, "T"); H(0, W - 1, 12, "T"); H(0, W - 1, 13, "t"); H(0, W - 1, 14, "T");
  for (let x = 8; x < W - 2; x += 11) V(x, 11, 14, "t");
  const filled = state === "full" ? n : state[0] === "k" ? Math.min(n, +state[1]) : 0, empties = state === "one" || state === "empty" ? n : 0;
  for (let i = 0; i < Math.max(filled, empties); i++) {
    const x = 1 + 6 * i, [a, b] = HEAPS[i];
    if (i < filled) {
      H(x, x + 5, 6, "G"); V(x + 1, 4, 6, "G"); V(x + 4, 3, 6, "G");
      head(g, x, 4, a); head(g, x + 2, 5, b); head(g, x + 4, 4, a); head(g, x + 1, 3, b); head(g, x + 3, 2, a); head(g, x + 4, 5, b); head(g, x - 1, 5, a);
      P(x + 2, 3, "H"); P(x + 3, 4, "H");
    }
    H(x, x + 5, 7, "W"); for (let y = 8; y <= 9; y++) { H(x, x + 5, y, "M"); P(x, y, "N"); P(x + 5, y, "N"); }
  }
  if (state === "none") return out(g);
  // the cat's bucket, the smallest
  H(cat - 4, cat + 4, 6, "W"); for (let y = 7; y <= 9; y++) { H(cat - 3, cat + 3, y, "M"); P(cat + 3, y, "N"); }
  return out(g);
};
// The carnations round the cat's bucket, drawn in front of the cat: 0 the
// full ring, 1 the one that is left. Each a flat frilled head on a stem; the
// bucket's rim is the bottom row. The middle is left to the cat.
const flower = (g, x, y) => { const [P, H] = pen(g); P(x, y, "R"); P(x + 2, y, "R"); P(x + 4, y, "R"); H(x, x + 4, y + 1, "R"); P(x + 1, y + 1, "D"); P(x + 3, y + 1, "D"); H(x + 1, x + 3, y + 2, "D"); };
const ring = (f) => {
  const g = grid(21, 10), [P, H, V] = pen(g);
  line(g, 3, 3, 6, 9, "G"); flower(g, 1, 0); P(2, 4, "H");
  if (f === 0) {
    line(g, 17, 3, 14, 9, "G"); flower(g, 15, 0); P(18, 4, "H");
    line(g, 1, 8, 6, 9, "G"); line(g, 19, 8, 14, 9, "G");
    H(0, 2, 6, "R"); P(0, 5, "R"); P(2, 5, "R"); P(1, 7, "D");
    H(18, 20, 6, "R"); P(18, 5, "R"); P(20, 5, "R"); P(19, 7, "D");
  }
  return out(g);
};
const STATES = ["k0", "k1", "k2", "k3", "k4", "k5", "full", "one", "empty", "none"];
const TW = { full: 50, half: 35 }, TN = { full: 5, half: 3 };
// The awning on two posts, a lamp under it: rolled, open, open flapping; then the same with snow.
const awning = (W, kind, snow) => {
  const w = W + 4, g = grid(w, 32), [P, H, V] = pen(g), stripe = (x) => (Math.floor(x / 4) % 2 ? "C" : "A");
  V(1, 3, 31, "t"); V(w - 2, 3, 31, "t");
  if (kind === 0) for (let x = 0; x < w; x++) { V(x, 2, 4, stripe(x)); if (snow) { P(x, 1, "n"); if (x % 3 === 0) P(x, 0, "g"); } }
  else {
    for (let x = 0; x < w; x++) {
      V(x, 1, 5, stripe(x));
      const dip = kind === 2 ? (Math.floor(x / 3) % 2) * 2 : x % 4 === 1 || x % 4 === 2 ? 1 : 0;
      V(x, 6, 6 + dip, stripe(x));
      if (snow) { P(x, 0, "n"); P(x, 1, x % 5 ? "n" : "g"); }
    }
    V(Math.floor(w / 2), 6, 9, "Z"); H(Math.floor(w / 2) - 2, Math.floor(w / 2) + 2, 10, "X"); H(Math.floor(w / 2) - 1, Math.floor(w / 2) + 1, 11, "x");
  }
  return out(g);
};
const awnings = (W) => [awning(W, 0, false), awning(W, 1, false), awning(W, 2, false), awning(W, 0, true), awning(W, 1, true), awning(W, 2, true)];

// The cat, its rim line at row 14 of 20: 0 nothing, 1 two ears, 2 head and paws, 3 turned away, 4 only the tail hangs out,
// 5 head turned aside, 6 hanging in the heat, 7 lifted, very long, hind feet on the rim, 8 sitting.
const catHead = (g, x, y, side) => {
  const [P, H] = pen(g);
  P(x, y, "Q"); P(x + 1, y + 1, "Q"); P(x, y + 1, "Q"); P(x + 6, y, "Q"); P(x + 5, y + 1, "Q"); P(x + 6, y + 1, "Q");
  for (let i = 2; i <= 6; i++) H(x, x + 6, y + i, "Q");
  H(x + 2, x + 4, y + 2, "q");
  if (side === "back") { H(x + 2, x + 4, y + 4, "q"); return; }
  const d = side === "turn" ? 2 : 0;
  P(x + 1 + d, y + 3, "k"); P(x + 4 + d, y + 3, "k"); H(x + 2 + d, x + 4 + d, y + 5, "C"); P(x + 3 + d, y + 4, "m");
};
const catFrame = (f) => {
  const g = grid(15, 20), [P, H, V] = pen(g);
  if (f === 1) { for (const x of [4, 9]) { P(x, 11, "Q"); H(x, x + 1, 12, "Q"); H(x, x + 1, 13, "Q"); } H(4, 10, 13, "Q"); }
  if (f === 2 || f === 5 || f === 3) { catHead(g, f === 5 ? 6 : 4, 7, f === 3 ? "back" : f === 5 ? "turn" : "front"); H(3, 4, 14, "C"); H(10, 11, 14, "C"); H(3, 4, 13, "Q"); H(10, 11, 13, "Q"); }
  if (f === 4) { V(10, 13, 18, "Q"); V(11, 13, 18, "q"); H(8, 10, 19, "Q"); H(6, 11, 13, "Q"); }
  if (f === 6) { catHead(g, 4, 9, "front"); for (const x of [2, 11]) { V(x, 14, 18, "Q"); V(x + 1, 14, 18, "q"); H(x, x + 1, 19, "C"); } H(3, 4, 14, "Q"); H(10, 11, 14, "Q"); }
  if (f === 7) { catHead(g, 4, 0, "front"); for (let y = 7; y <= 12; y++) { H(5, 9, y, y % 3 ? "Q" : "q"); } H(3, 5, 7, "Q"); H(9, 11, 7, "Q"); V(5, 13, 13, "Q"); V(9, 13, 13, "Q"); H(4, 5, 14, "C"); H(9, 10, 14, "C"); V(11, 9, 13, "Q"); P(12, 9, "Q"); H(0, 3, 9, "j"); H(0, 3, 10, "j"); H(4, 5, 8, "s"); H(4, 5, 9, "s"); H(9, 10, 8, "s"); H(9, 10, 9, "s"); }
  if (f === 8) { catHead(g, 4, 2, "front"); for (let y = 9; y <= 14; y++) H(4, 10, y, y === 11 ? "q" : "Q"); H(4, 5, 14, "C"); H(9, 10, 14, "C"); H(11, 13, 14, "Q"); V(13, 11, 14, "Q"); }
  return out(g);
};
const CAT = Array.from({ length: 9 }, (_, f) => catFrame(f));
// The cat's bucket by itself, for the walk along the bottom of the screen.
const TUB = (() => { const g = grid(9, 6), [P, H] = pen(g); H(0, 8, 0, "W"); for (let y = 1; y < 6; y++) { H(1, 7, y, "M"); P(7, y, "N"); } return out(g); })();
// Bouquets, the grip at (6, 12): 0 roses, 1 tulips, 2 mixed (upright), 3 tulips lying in an arm, 4 roses over the shoulder.
const bouquet = (cols, shape = "up") => {
  const g = grid(14, 12), [P, H, V] = pen(g);
  // cradled: the flowers back over the elbow, the narrow end of the paper forward in the hand
  if (shape === "cradle") {
    for (let i = 0; i < 5; i++) H(5, 11 - (i > 2 ? 1 : 0), 6 + i, "K");
    for (let y = 7; y < 10; y++) H(4, 5, y, "G");
    for (const [x, y, c] of [[4, 4, 0], [2, 5, 1], [3, 7, 0], [1, 8, 1], [4, 9, 1], [1, 5, 0]]) head(g, x, y, cols[c]);
    return out(g);
  }
  if (shape === "lie") {
    for (let i = 0; i < 5; i++) H(2 + (i > 2 ? 1 : 0), 8, 6 + i, "K");
    for (let y = 7; y < 10; y++) H(8, 9, y, "G");
    for (const [x, y, c] of [[8, 4, 0], [10, 5, 1], [9, 7, 0], [11, 8, 1], [8, 9, 1], [11, 5, 0]]) head(g, x, y, cols[c]);
    return out(g);
  }
  const lean = shape === "back" ? -2 : 0;
  for (let y = 6; y < 12; y++) { const hw = Math.max(1, Math.round((11 - y) * 0.6)); H(5 - hw, 5 + hw, y, "K"); P(5 + hw, y, "T"); }
  for (const [x, y, c] of [[1, 4, 0], [4, 3, 1], [7, 4, 0], [2, 1, 1], [6, 1, 0], [4, 0, 0], [3, 5, 1], [6, 5, 1]]) head(g, x + lean, y, cols[c]);
  P(3 + lean, 3, "H"); P(8 + lean, 3, "H"); P(5 + lean, 6, "G");
  return out(g);
};
const BQ = [bouquet(["R", "P"]), bouquet(["Y", "Y"]), bouquet(["P", "C"]), bouquet(["Y", "Y"], "lie"), bouquet(["R", "P"], "back"), bouquet(["R", "R"]), bouquet(["Y", "Y"], "cradle")];
// A full bucket carried: the flowers of table slot i.
const PAIL = HEAPS.map(([a, b]) => { const g = grid(8, 9), [, H, V] = pen(g); V(2, 3, 4, "G"); V(5, 3, 4, "G"); head(g, 0, 2, a); head(g, 2, 1, b); head(g, 4, 2, a); head(g, 3, 0, a); head(g, 6, 3, b); H(1, 6, 5, "W"); for (let y = 6; y < 9; y++) H(1, 6, y, "M"); return out(g); });
// The one big bouquet, growing: three sizes in one grid, its bottom at the middle of the last row.
const big = (stage) => {
  const g = grid(22, 24), [, H] = pen(g), rx = [6, 8, 10][stage], top = [10, 5, 0][stage];
  for (let y = 15; y < 24; y++) { const hw = Math.max(2, Math.round(rx * (1 - (y - 15) / 12))); H(11 - hw, 10 + hw, y, "K"); H(10 + hw, 10 + hw, y, "T"); }
  const cols = ["R", "Y", "P", "C"], dark = { R: "D", Y: "z", P: "m", C: "K" };
  for (let y = top, row = 0; y < 15; y += 4, row++) for (let x = 11 - rx + (row % 2) * 2, k = row; x < 9 + rx; x += 4, k++) {
    const d = ((x + 1.5 - 11) / (rx + 1)) ** 2 + ((y + 1.5 - (top + 16) / 2) / ((16 - top) / 2 + 1)) ** 2;
    if (d > 1.1) continue;
    const c = cols[k % 4];
    H(x, x + 2, y, c); H(x - 0, x + 2, y + 1, c); H(x, x + 2, y + 2, c); H(x + 1, x + 1, y + 1, dark[c]); H(x, x + 3, y + 3, "G"); H(x + 3, x + 3, y + 1, "H");
  }
  return out(g);
};
// The red carnation: a flat frilled head on a long stem. The grip at (2, 8).
const CARN = (() => { const g = grid(6, 11), [P, H, V] = pen(g); P(0, 0, "R"); P(2, 0, "R"); P(4, 0, "R"); H(0, 4, 1, "R"); P(1, 1, "D"); P(3, 1, "D"); H(1, 3, 2, "D"); V(2, 3, 10, "G"); P(3, 6, "H"); P(4, 5, "H"); return out(g); })();
// A hand laid over what it carries: bare, the older woman's, or gloved.
const MITT = ["s", "S", "X"].map((c) => { const g = grid(4, 4), [, H] = pen(g); H(1, 2, 1, c); H(1, 2, 2, c); return out(g); });
const COINS = (() => { const g = grid(5, 2), [, H] = pen(g); H(0, 1, 0, "Y"); H(0, 1, 1, "z"); H(3, 4, 0, "Y"); H(3, 4, 1, "z"); return out(g); })();
const COIN = (() => { const g = grid(2, 2), [, H] = pen(g); H(0, 1, 0, "Y"); H(0, 1, 1, "z"); return out(g); })();
const HAT = (() => { const g = grid(10, 4), [, H] = pen(g); H(2, 7, 0, "B"); H(2, 7, 1, "B"); H(2, 7, 2, "I"); H(0, 9, 3, "B"); return out(g); })();
const HATS = (() => { const g = grid(10, 5), [, H] = pen(g); H(2, 7, 0, "n"); H(2, 7, 1, "g"); H(2, 7, 2, "B"); H(2, 7, 3, "I"); H(0, 1, 3, "n"); H(8, 9, 3, "n"); H(0, 9, 4, "B"); return out(g); })();
const BAG = (() => { const g = grid(6, 6), [P, H] = pen(g); H(2, 3, 0, "I"); P(1, 1, "I"); P(4, 1, "I"); for (let y = 2; y < 6; y++) H(0, 5, y, "B"); H(0, 5, 2, "I"); P(2, 3, "Y"); return out(g); })();
const APRON = (() => { const g = grid(9, 4), [, H] = pen(g); H(1, 8, 0, "A"); H(0, 7, 1, "A"); H(0, 8, 2, "H"); H(1, 3, 3, "A"); return out(g); })();
const PAPER = (() => { const g = grid(9, 8), [, H] = pen(g); for (let y = 0; y < 8; y++) H(Math.floor(y / 3), 8 - Math.floor(y / 4), y, y % 4 === 3 ? "T" : "K"); return out(g); })();
const PETAL = (() => { const g = grid(3, 2), [, H] = pen(g); H(0, 1, 0, "P"); H(1, 2, 1, "R"); return out(g); })();
const DROP = (() => { const g = grid(2, 4), [P, H] = pen(g); P(0, 0, "v"); H(0, 1, 1, "v"); H(0, 1, 2, "g"); H(0, 1, 3, "u"); return out(g); })();
const CAP = (() => { const g = grid(9, 3), [, H] = pen(g); H(2, 6, 0, "n"); H(1, 7, 1, "n"); H(0, 8, 2, "g"); return out(g); })();
// The handcart, its bar's end at the left: 0 heaped with flowers, 1 empty, 2 empty with the bar down, 3 stacked buckets.
const cart = (f, n, taken) => {
  const g = grid(30, 18), [P, H, V] = pen(g);
  H(9, 28, 13, "T"); H(9, 28, 14, "t");
  for (const x of [13, 24]) { H(x - 1, x + 1, 14, "Z"); V(x - 2, 15, 16, "Z"); V(x + 2, 15, 16, "Z"); H(x - 1, x + 1, 17, "Z"); P(x, 15, "W"); P(x, 16, "W"); }
  if (f === 2) H(3, 9, 14, "t"); else { line(g, 9, 13, 2, 8, "t"); H(0, 2, 8, "I"); }
  const pail = (x, y) => { H(x, x + 5, y, "W"); for (let i = 1; i < 4; i++) { H(x, x + 5, y + i, "M"); P(x + 5, y + i, "N"); } };
  // the load she unpacks: one bucket fewer for each she takes, five narrow ones or three
  if (f === 4) for (let j = taken; j < n; j++) {
    const w = n > 3 ? 4 : 6, x = (n > 3 ? 9 : 10) + w * j, [a, b] = HEAPS[j];
    H(x, x + w - 1, 9, "W"); for (let y = 10; y < 13; y++) { H(x, x + w - 1, y, "M"); P(x + w - 1, y, "N"); }
    V(x + 1, 7, 8, "G"); head(g, x, 6, a); head(g, x + w - 2, 6, b); head(g, x + 1, 3 + (j % 2) * 2, a);
  }
  if (f === 0) for (let i = 0; i < 3; i++) { const x = 10 + 6 * i; pail(x, 9); head(g, x, 6, HEAPS[i][0]); head(g, x + 3, 6, HEAPS[i][1]); head(g, x + 1, 3 + (i % 2), HEAPS[i + 1][0]); head(g, x + 4, 4, HEAPS[i + 2][1]); P(x + 2, 8, "G"); P(x + 4, 8, "G"); }
  if (f === 3) { pail(11, 9); pail(17, 9); pail(23, 9); pail(14, 5); pail(20, 5); pail(17, 1); }
  return out(g);
};
const CART = [...[0, 1, 2, 3].map((f) => cart(f)), ...[5, 3].flatMap((n) => Array.from({ length: n }, (_, taken) => cart(4, n, taken)))];
// The frame for a load of n buckets with so many taken off: bare after the last.
const loadFrame = (n, taken) => (taken >= n ? 1 : (n > 3 ? 4 : 9) + taken);
const BENCH = (() => { const g = grid(20, 13), [, H, V] = pen(g); V(1, 0, 12, "E"); V(18, 0, 12, "E"); H(0, 19, 1, "A"); H(0, 19, 3, "A"); H(0, 19, 7, "H"); H(0, 19, 8, "A"); V(3, 9, 12, "E"); V(16, 9, 12, "E"); return out(g); })();
// The lit window: 30 x 26, the sill on row 21. f: 0 the flower leans left, 1 upright, 2 leans right.
const windowArt = (f, pane) => {
  const g = grid(30, 26), [P, H, V] = pen(g);
  for (let y = 0; y < 23; y++) H(1, 28, y, y < 2 || y > 20 ? "I" : "x");
  V(1, 0, 22, "I"); V(2, 0, 22, "B"); V(28, 0, 22, "I"); V(27, 0, 22, "B"); H(1, 28, 0, "I"); H(1, 28, 1, "B");
  H(0, 29, 21, "T"); H(0, 29, 22, "t");
  // the glass, three stems wide, and the carnation in it
  const tip = [-5, 0, 5][f], bx = 9, stem = f === 1 ? bx : bx + Math.sign(tip);
  line(g, stem, 19, bx + tip, 8, "G"); line(g, stem + 1, 19, bx + tip + 1, 8, "G");
  const cx = bx + tip - 1;
  P(cx, 4, "R"); P(cx + 2, 4, "R"); P(cx + 4, 4, "R"); H(cx - 1, cx + 4, 5, "R"); H(cx - 1, cx + 4, 6, "D"); H(cx, cx + 3, 7, "R"); P(cx + 1, 6, "R");
  V(5, 13, 20, "f"); V(13, 13, 20, "f"); H(5, 13, 20, "f"); V(6, 14, 19, "g"); V(12, 14, 19, "g"); H(5, 13, 13, "g");
  if (pane === "rain") for (const [x, y] of [[4, 4], [23, 3], [17, 9], [25, 14], [20, 17], [3, 16]]) { V(x, y, y + 2, "v"); P(x, y + 3, "u"); }
  if (pane === "snow") { H(3, 9, 2, "n"); H(3, 5, 3, "n"); H(20, 26, 2, "n"); H(3, 26, 20, "n"); H(4, 7, 19, "n"); H(22, 26, 19, "n"); for (const [x, y] of [[5, 7], [23, 9], [17, 4]]) H(x, x + 1, y, "n"); }
  return out(g);
};
const WINDOWS = ["", "rain", "snow"].flatMap((p) => [0, 1, 2].map((f) => windowArt(f, p)));
// The grandmother's hand in its plum sleeve, and the boy's face with his chin on his fists.
const GHAND = (() => { const g = grid(14, 4), [, H] = pen(g); H(0, 9, 0, "U"); H(0, 9, 1, "U"); H(0, 9, 2, "V"); H(10, 13, 0, "s"); H(10, 13, 1, "s"); H(10, 12, 3, "s"); return out(g); })();
const BOYFACE = (() => {
  const g = grid(12, 12), [P, H] = pen(g);
  H(3, 8, 0, "o"); H(2, 9, 1, "o"); H(2, 9, 2, "o"); H(2, 2, 3, "o"); H(3, 8, 3, "s"); H(9, 9, 3, "o");
  for (let y = 4; y <= 8; y++) H(2, 9, y, "s");
  P(4, 5, "k"); P(7, 5, "k"); H(5, 6, 7, "m");
  H(1, 4, 9, "s"); H(7, 10, 9, "s"); H(1, 4, 10, "s"); H(7, 10, 10, "s"); H(1, 4, 11, "L"); H(7, 10, 11, "L"); H(5, 6, 9, "z");
  return out(g);
})();

const PROPS = {
  table_full: art(STATES.map((s) => table(TW.full, TN.full, s))), table_half: art(STATES.map((s) => table(TW.half, TN.half, s))),
  awning_full: art(awnings(TW.full)), awning_half: art(awnings(TW.half)),
  cat: art(CAT), ring: art([ring(0), ring(1)]), tub: art([TUB]), bq: art(BQ), big: art([0, 1, 2].map(big)), pail: art(PAIL), carn: art([CARN]), coins: art([COINS]), coin: art([COIN]), mitt: art(MITT), hat: art([HAT]), hatSnow: art([HATS]),
  bag: art([BAG]), apron: art([APRON]), petal: art([PETAL]), drop: art([DROP]), cap: art([CAP]), cart: art(CART), bench: art([BENCH]),
  window: art(WINDOWS), ghand: art([GHAND]), boyface: art([BOYFACE]),
};
for (const [k, v] of Object.entries(VARIANTS_OM)) Object.defineProperty(figures, `sellerBare_${k}`, { enumerable: true, get: () => noApron(v) });
const ART = { ...PROPS };
for (const k of Object.keys(figures)) Object.defineProperty(ART, k, { enumerable: true, get: () => figures[k] });
// every sheet painted on its own first use: a scene asks for few of them
const propArt = lazyArt(PROPS);
const SHEETS = Object.fromEntries(Object.keys(figures).map((k) => [k, lazyArt({ [k]: { get frames() { return figures[k].frames; }, pal: OM_PAL } })]));
const SPRITES = {};
for (const k of Object.keys(PROPS)) Object.defineProperty(SPRITES, k, { get: () => propArt()[k] });
for (const k of Object.keys(figures)) Object.defineProperty(SPRITES, k, { get: () => SHEETS[k]()[k] });
const sprites = () => SPRITES;

// ---- the story's choices (pure; the unit tests check it)
const SCENES = { small: ["bucket"], dawn: ["setup"], morning: ["choice", "friends"], afternoon: ["street", "coins", "grandmother"], dusk: ["last"], night: ["home", "window"] };
const whenOf = (ctx) => (ctx.phase === "night" ? (ctx.rising === true ? "small" : "night") : SCENES[ctx.phase] ? ctx.phase : "afternoon");
const sceneOf = (ctx) => SCENES[whenOf(ctx)];
// The n-th sequence (from 0) of this part of the day.
function sceneAt(ctx, n) {
  const list = sceneOf(ctx), when = whenOf(ctx);
  if (when === "morning") return list[n % list.length];
  if (when === "night") return list[Math.min(n, 1)];
  return n < list.length ? list[n] : list[1 + ((n - 1) % (list.length - 1))] || list[0];
}
function planOf(ctx) {
  const f = ctx.family, rain = f === "rain" || f === "storm" || f === "exceptional", snow = f === "snow", wind = windOf(ctx) >= 2 && !rain;
  const hot = Number.isFinite(ctx.temperature) ? ctx.temperature >= 25 : ctx.band === "hot";
  const gloves = ctx.band === "freezing", wet = rain || snow;
  const variant = wet ? (snow ? "s" : "r") + (gloves ? "g" : wind ? "w" : "") : hot ? (wind ? "hw" : "h") : gloves ? (wind ? "gw" : "g") : wind ? "w" : "n";
  return {
    when: whenOf(ctx), rain, snow, storm: f === "storm" || f === "exceptional", wind: windOf(ctx) >= 2, hot, gloves, fog: f === "fog",
    hood: wet, variant,
    // the seller keeps her head bare under her awning
    seller: wet ? (gloves ? "g" : "n") : variant,
  };
}
const stallKind = (w) => (w >= 300 ? "full" : w >= 180 ? "half" : null);

// ---- the stall
const STALL = "om-stall", WINDOW = "om-window";
const awFrame = (s) => (s.open ? (s.flap ? 2 : 1) : 0) + (s.snow ? 3 : 0);
function drawStall(box) {
  if (box.data.gone) { box.el.innerHTML = ""; return; } // taken down
  const S = sprites(), s = box.data, T = S[`table_${s.kind}`], A = S[`awning_${s.kind}`];
  const x = Math.round(box.x) - box.x, top = box.h - A.h, flip = box.x + box.w / 2 - box.card.l > (box.card.r - box.card.l) / 2;
  s.F = flip ? -1 : 1; // the free end lies on the side with the more room
  const tx = x + 4, ty = box.h - T.h;
  let html = frameHtml(A, awFrame(s), x, top, { flip: s.F < 0, attrs: 'data-om="awning"' });
  if (s.seller) html += frameHtml(S[`seller_${s.sv}`], at("stand"), tx + (s.F > 0 ? T.w - 2 - 32 - S.seller_n.w / 2 : 2 + 32 - S.seller_n.w / 2), box.h - S.seller_n.h, { flip: s.F < 0, attrs: 'data-om="seller"' });
  html += frameHtml(T, STATES.indexOf(s.state), tx, ty, { flip: s.F < 0, attrs: `data-om="table" data-state="${s.state}"` });
  const E = tx + (s.F > 0 ? T.w - 2 : 2);
  if (s.cat >= 0) html += frameHtml(S.cat, s.cat, E - s.F * 12 - S.cat.w / 2, box.h - 2 - 18 - 30, { flip: s.F < 0, attrs: `data-om="cat"` });
  if (s.state === "full" || s.state === "one") html += frameHtml(S.ring, s.state === "full" ? 0 : 1, E - s.F * 12 - S.ring.w / 2, box.h - 14 - S.ring.h, { flip: s.F < 0, attrs: 'data-om="ring"' });
  if (s.apron) html += frameHtml(S.apron, 0, E - s.F * 40 - S.apron.w / 2, box.h - 2 - 10 - S.apron.h + 4, { flip: s.F < 0, attrs: 'data-om="apron"' });
  if (s.coin) html += frameHtml(S.coin, 0, E - s.F * 4 - S.coin.w / 2, box.h - 2 - 10 - S.coin.h + 2, { attrs: 'data-om="coin"' });
  if (s.lamp && s.open) html += steadyGlowHtml(70, x + A.w / 2, top + 28, { opacity: 1, attrs: 'data-om="lamp"' }) + steadyGlowHtml(46, x + A.w / 2, box.h - 26, { opacity: 0.8 });
  if (s.rain && s.open) for (let i = 0; i < 5; i++) html += frameHtml(S.drop, 0, x + 6 + (i * (A.w - 18)) / 4, top + 13, { attrs: 'data-om="drip"' });
  if (s.wind && s.open) for (let i = 0; i < 3; i++) html += frameHtml(S.petal, 0, x + A.w / 2 - 10 + i * 9, box.h - 36, { attrs: 'data-om="petal"' });
  box.el.innerHTML = html;
  if (s.run && s.wind && s.open) s.run.loop(box.el.querySelector('[data-om="awning"] img'), A.w, s.storm ? 260 : 440, 2, s.snow ? 4 : 1);
  if (s.run) box.el.querySelectorAll('[data-om="drip"]').forEach((el, i) => s.run.fx(el, [{ transform: "translateY(0px)", opacity: 1 }, { transform: "translateY(34px)", opacity: 0.2 }], { duration: 900, delay: i * 210, iterations: Infinity }));
  if (s.run) box.el.querySelectorAll('[data-om="petal"]').forEach((el, i) => s.run.fx(el, [{ transform: "translate(0px,0px)", opacity: 1 }, { transform: `translate(${s.F * (50 + i * 14)}px,${14 + i * 5}px)`, opacity: 0 }], { duration: 2400, delay: i * 700, iterations: Infinity }));
  Object.assign(s, { gy: box.y + box.h - 2, E: Math.round(box.x) + E, x0: Math.round(box.x), tw: T.w, ax: Math.round(box.x) + x, aw: A.w, atop: box.y + top });
}
// The stall on a card: kept through a window, made anew when its card or size changes.
function stallOn(run, card, data) {
  const st = run.om || (run.om = {});
  const kind = stallKind(card.width);
  if (st.stall && !st.stall.dead && !st.stall.data.gone && st.el === card.el && st.stall.data.kind === kind) {
    Object.assign(st.stall.data, data);
    DECOR.redraw(st.stall);
    return st.stall;
  }
  if (st.stall && !st.stall.dead) { const old = st.stall; for (const box of old.boxes.values()) box.el.style.display = "none"; old.data.state = "none"; old.data.open = false; old.data.cat = -1; old.data.seller = false; }
  st.el = card.el;
  const S = sprites(), A = S[`awning_${kind}`];
  st.stall = run.decorate({
    id: STALL, zone: "top-right", w: A.w, h: A.h, inset: 4, sink: 2,
    data: { kind, F: -1, ...data }, pick: onCardEl(card.el), draw: drawStall,
    grow: (box) => fadeIn(box, 500), leave: fadeOut,
  });
  return st.stall;
}
const stallSet = (d, o) => { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } };
// The stall goes (the window has none, nor has a half card under the bench).
function dropStall(run) {
  const st = run.om, d = st && st.stall;
  if (!d || d.dead) return;
  st.stall = null;
  if (d.data.gone) return;
  d.data.gone = true;
  for (const box of d.boxes.values()) run.fx(box.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" });
  run.later(520, () => { Object.assign(d.data, { state: "none", open: false, cat: -1, seller: false, apron: false, coin: false, lamp: false }); if (!d.dead) DECOR.redraw(d); });
}
// Which card carries the show: a wide one first, else one of 180 px.
function cardOf(run, min, high) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= high), spot = { w: 110, up: high };
  let pool = blankFirst(upperCards(cards, 300, 0.92), spot);
  if (!pool.length || min < 300) pool = pool.length ? pool : blankFirst(upperCards(cards, min, 0.92), spot);
  return pool[0] || null;
}

// ---- the figures
// A figure with what it holds: show(pose) sets the pose and moves every held thing with its hand.
function figure(X, who, v, name) {
  const { C, S, run, P } = X, o = CHARS[who === "sellerBare" ? "seller" : who], sp = S[`${who}_${v}`];
  const a = C.actor(sp, name || who, { dress: (el) => {
    LOOKS.dress(run, el, X.look, { umbrella: null, mouth: null, sweat: false });
  } });
  Object.assign(a, { o, who, items: new Map(), cur: "stand", sh: GH - o.leg - o.torso });
  if (X.look.breath) breathOn(X, a);
  C.pose(a, at("stand"), 1);
  return a;
}
// A breath at the mouth, a child of the figure: it goes where the figure goes.
function breathOn(X, a) {
  const p = document.createElement("div");
  p.dataset.om = "breath";
  p.style.cssText = "position:absolute;width:10px;height:6px;border:1px solid #6f82a3;border-radius:4px;background:#f2f6fc;opacity:0";
  a.el.fl.appendChild(p);
  a.puffEl = p;
  X.run.fx(p, [{ transform: "translate(0px,0px)", opacity: 0 }, { transform: "translate(1px,0px)", opacity: 1, offset: 0.12 }, { transform: "translate(7px,-4px)", opacity: 0, offset: 0.6 }, { transform: "translate(7px,-4px)", opacity: 0 }], { duration: 1700, delay: Math.random() * 600, iterations: Infinity });
}
const breathAt = (a) => {
  if (!a.puffEl) return;
  const p = poseOf(a.cur), h = p.head || [0, 0];
  a.puffEl.style.left = `${34 + ((p.lean || 0) + h[0]) * 2}px`;
  a.puffEl.style.top = `${a.sh * 2 - 3 + h[1] * 2}px`;
};
// Where a hand is in the figure's unmirrored box: its middle.
function handOf(a, pose, far) {
  const p = poseOf(pose), h = far ? p.f : p.r, lean = p.lean ? 1 : 0;
  return { x: (CX + h[0] + (far && lean) + 2) * 2, y: (a.sh + h[1] + lean + 2) * 2 };
}
const settle = (a) => {
  breathAt(a);
  for (const it of a.items.values()) {
    const p = it.at(a);
    it.box.style.left = `${Math.round(p.x - it.grip[0])}px`;
    it.box.style.top = `${Math.round(p.y - it.grip[1])}px`;
  }
};
// Give a figure a thing. place: "r" | "f" (its hands) or a function (a) → point in its box. grip: the thing's own point there.
function give(X, a, key, sp, f, place, grip, o = {}) {
  omDrop(a, key);
  const atf = typeof place === "function" ? place : (k) => handOf(k, k.cur, place === "f");
  const p = atf(a);
  const box = wearFrame(a.el, sp, Math.round(p.x - grip[0]), Math.round(p.y - grip[1]), key, f);
  box.dataset.om = key;
  if (o.behind) a.el.fl.prepend(box);
  a.items.set(key, { box, at: atf, grip, sp, f });
  return box;
}
const omDrop = (a, key) => { const it = a.items.get(key); if (it) { it.box.remove(); a.items.delete(key); } };
const GRIP = { pail: [10, 16], bq: [13, 23], carn: [7, 18], coins: [7, 6], coin: [4, 6], hat: [12, 8], bag: [8, 10], big: [24, 36], apron: [10, 6], mitt: [4, 4] };
const hold = (X, a, key, kind, place, f = 0, o) => give(X, a, key, X.S[kind], f, place, GRIP[kind], o);
// In a storm those who walk lean into it, whichever way they go.
const leanInto = (X, a, d) => { if (X.P.storm) { a.el.sq.style.transformOrigin = "50% 100%"; a.el.sq.style.transform = d ? `rotate(${d * 7}deg)` : ""; } };
function show(X, a, pose, dir = a.d) { a.cur = pose; leanInto(X, a, 0); X.C.pose(a, at(pose), dir); settle(a); }
// Walk in one of the WALKS to x.
async function go(X, a, x, set = "walk", speed) {
  const { C, L } = X, d = Math.sign(x - a.x) || a.d, ms = (Math.abs(x - a.x) / (speed || a.speed)) * 1000, x0 = a.x;
  a.cur = `${set}0`;
  C.pose(a, { from: at(`${set}0`), n: 4, ms: a.cycle }, d);
  leanInto(X, a, d);
  settle(a);
  if (X.card) footsteps(X.run, X.card, x0, x, ms, a.cycle / 2, d, () => C.halted);
  a.x = x;
  const ok = await C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], Math.max(1, ms));
  if (ok) { a.cur = `${set}0`; show(X, a, WALKS[set], d); }
  return ok;
}
const fadeTo = (X, el, from, to, ms = 450) => X.C.move(el, [{ opacity: from }, { opacity: to }], ms);
// Enter at the card's end: fading in as the walk starts.
async function enter(X, a, from, to, set = "walk", lower = 0) {
  X.C.place(a, from, X.gy + lower, Math.sign(to - from) || 1);
  a.el.style.opacity = "0";
  X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: "forwards" });
  return go(X, a, to, set);
}
async function walkOut(X, a, to, set = "walk") {
  const ms = (Math.abs(to - a.x) / a.speed) * 1000;
  X.run.later(Math.max(0, ms - 500), () => { if (!X.C.halted) X.run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }); });
  return go(X, a, to, set);
}
const W$ = (X, ms) => $(X.C.wait(ms));
// The stall of a scene: the seller (behind), the table once more (in front), the cat.
function stage(X, o = {}) {
  const { C, S, d } = X, s = d.data, F = s.F;
  const parts = {};
  if (o.cart) parts.cart = C.actor(S.cart, "cart");
  if (o.seller !== false) {
    const k = figure(X, o.bare ? "sellerBare" : "seller", X.P.seller, SELLER.name);
    if (o.hooded) C.swap(k, S[`seller_${X.P.variant}`]);
    C.place(k, s.E - F * 32, X.gy, F);
    show(X, k, "stand", F);
    parts.seller = k;
  }
  const front = C.actor(S[`table_${s.kind}`], "table");
  C.place(front, s.x0 + 4 + s.tw / 2, X.gy, F);
  C.pose(front, STATES.indexOf(s.state), F);
  parts.front = front;
  const cat = C.actor(S.cat, "cat");
  C.place(cat, s.E - F * 12, X.gy - 6, F);
  C.pose(cat, s.cat < 0 ? 0 : s.cat, F);
  parts.cat = cat;
  const rg = C.actor(S.ring, "ring");
  C.place(rg, s.E - F * 12, X.gy - 16, F);
  C.pose(rg, s.state === "one" ? 1 : 0, F);
  rg.el.style.opacity = s.state === "full" || s.state === "one" ? "1" : "0";
  parts.ring = rg;
  stallSet(d, { seller: false, cat: -1 });
  return parts;
}
const tableTo = (X, T, state) => {
  const was = +T.ring.el.style.opacity, on = state === "full" || state === "one" ? 1 : 0;
  X.C.pose(T.front, STATES.indexOf(state), X.d.data.F);
  if (on) X.C.pose(T.ring, state === "one" ? 1 : 0, X.d.data.F);
  if (was !== on) { T.ring.el.style.opacity = String(on); X.run.fx(T.ring.el, [{ opacity: was }, { opacity: on }], { duration: 400 }); }
  stallSet(X.d, { state });
};
const catTo = (X, T, f, dir) => X.C.pose(T.cat, f, dir != null ? dir : X.d.data.F);
const restCat = (P) => (P.hot ? 6 : 2);
const U = (X, u) => X.d.data.E + X.d.data.F * u; // u px from the table's free end towards the card's free end

// ---- the scenes on the stall
const thing = (X, name, sp, f, x, y, d = 1) => { const a = X.C.actor(sp, name); X.C.place(a, x, y, d); X.C.pose(a, f, d); return a; };
const keep = (a, f, d) => { a.still = f; a.n = 1; if (d != null) a.d = d; };
const gone = async (X, ...list) => { await $(Promise.all(list.map((a) => fadeTo(X, a.el, 1, 0, 400)))); list.forEach((a) => a.el.remove()); return true; };
// Where the free end of the card is, and the other end.
const endX = (X) => X.freeX;
const otherX = (X) => X.stallX;
const uEnd = (X) => (endX(X) - X.d.data.E) * X.d.data.F;
const paceFor = (X, dist, secs) => Math.max(44, Math.abs(dist) / secs);
const person$ = (X, who, v) => { const a = figure(X, who, v || X.P.variant); a.el.style.opacity = "0"; return a; };
// Roses come out of the rose buckets, at the far end of the table from the cat: she goes there, dips, and brings them back to u.
async function fetchRoses(X, k, u) {
  const F = X.d.data.F;
  await $(go(X, k, U(X, 20 - X.d.data.tw)));
  show(X, k, "dip", -F);
  await W$(X, 450);
  hold(X, k, "roses", "bq", "r", 0);
  show(X, k, "take", -F);
  await W$(X, 400);
  await $(go(X, k, U(X, u), "wBag"));
  return true;
}
// A woman who only passes: in at the free end, along the front edge, out past the stall.
async function passer(X, who, load) {
  const a = person$(X, who), from = endX(X), to = otherX(X);
  const set = load === "cradle" ? "wCradle" : load === "face" ? "wFace" : load === "shoulder" ? "wShoulder" : "walk";
  a.speed = paceFor(X, to - from, 11);
  a.cur = `${set}0`;
  if (load === "cradle") { // the forearm under the flowers, the hand closed on the paper's end
    give(X, a, "flowers", X.S.bq, 6, "r", [22, 20]);
    hold(X, a, "grip", "mitt", "r", X.P.variant.includes("g") ? 2 : CHARS[who].skin === "S" ? 1 : 0);
  }
  if (load === "face") hold(X, a, "flowers", "bq", "r", 2);
  if (load === "shoulder") hold(X, a, "flowers", "bq", "r", 4);
  X.C.place(a, from, X.gy + 3, Math.sign(to - from));
  X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: "forwards" });
  X.run.later(Math.max(0, (Math.abs(to - from) / a.speed) * 1000 - 500), () => { if (!X.C.halted) X.run.fx(a.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }); });
  await $(go(X, a, to, set));
  a.el.remove();
  return true;
}
const SCENE = {
  async bucket(X) {
    const { C, P } = X, T = stage(X, { seller: false });
    const cap = P.snow ? thing(X, "bucketsnow", X.S.cap, 0, U(X, -12), X.gy - 15) : null;
    await W$(X, 2000);
    catTo(X, T, 1);
    await W$(X, 1600);
    catTo(X, T, restCat(P));
    if (cap) await $(C.move(cap.el, [C.at(cap, cap.x, cap.y), C.at(cap, cap.x + X.d.data.F * 18, X.gy)], 700, "ease-in"));
    if (P.rain) { await W$(X, 600); catTo(X, T, 1); await W$(X, 700); catTo(X, T, 0); await W$(X, 6000); }
    else {
      await W$(X, 2600);
      if (!P.hot) catTo(X, T, 5, -X.d.data.F);
      await W$(X, 1600);
      catTo(X, T, 3);
      await W$(X, 1100);
      catTo(X, T, 4);
      await W$(X, 3000);
    }
    if (cap) await $(gone(X, cap));
    catTo(X, T, 0);
    return true;
  },
  async setup(X) {
    const { C, S, P, d } = X, s = d.data, F = s.F, n = TN[s.kind], home = U(X, -32);
    const T = stage(X, { cart: true, seller: false });
    const k = person$(X, "seller"), cartAt = (xs, face) => xs + face * 46;
    if (P.hood) C.swap(k, S[`seller_${P.variant}`]);
    T.front.el.parentNode.insertBefore(k.el, T.front.el); // she works behind the table
    const from = endX(X), stop = U(X, Math.min(80, uEnd(X) - 16));
    k.speed = paceFor(X, stop - from, 5);
    keep(T.cart, loadFrame(n, 0));
    C.pose(T.cart, loadFrame(n, 0), -F);
    C.place(T.cart, cartAt(from, -F), X.gy, -F);
    T.cart.el.style.opacity = "0";
    X.run.fx(T.cart.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: "forwards" });
    const roll = (x, f) => C.walk(T.cart, null, x, k.speed).then((ok) => { if (ok) C.pose(T.cart, f, -F); return ok; });
    await $(Promise.all([enter(X, k, from, stop, "wPush"), roll(cartAt(stop, -F), loadFrame(n, 0))]));
    k.speed = 110;
    await $(go(X, k, U(X, -s.tw / 2)));
    show(X, k, "reach", F);
    await W$(X, 700);
    fadeFrame(X.run, d, true, 700, "open");
    show(X, k, "pull", F);
    await W$(X, 900);
    const cartX = cartAt(stop, -F);
    for (let i = 0; i < n; i++) {
      const slot = U(X, -(TW[s.kind] - 4 - 6 * i) * 2);
      await $(go(X, k, cartX + F * 8));
      show(X, k, "set", -F);
      hold(X, k, "pail", "pail", "r", i);
      keep(T.cart, loadFrame(n, i + 1));
      C.pose(T.cart, loadFrame(n, i + 1), -F);
      await W$(X, 150);
      await $(go(X, k, slot - F * 14, "wBag"));
      show(X, k, "set", F);
      await W$(X, 250);
      tableTo(X, T, `k${i + 1}`);
      omDrop(k, "pail");
      await W$(X, 100);
    }
    await $(go(X, k, stop));
    show(X, k, "push", -F);
    await W$(X, 300);
    const park = U(X, -s.tw / 2);
    await $(Promise.all([go(X, k, park + F * 46, "wPush"), roll(park, 1)]));
    keep(T.cart, 2);
    C.pose(T.cart, 2, -F);
    hold(X, k, "bunch", "bq", "f", 5);
    await $(go(X, k, U(X, -32)));
    show(X, k, "bend", F);
    await W$(X, 700);
    catTo(X, T, 2);
    await W$(X, 1100);
    await $(go(X, k, U(X, 8)));
    show(X, k, "pointOut", F);
    await W$(X, 1800);
    await $(go(X, k, U(X, -32)));
    show(X, k, "stand", F);
    catTo(X, T, 5);
    await W$(X, 1200);
    show(X, k, "bend", F);
    catTo(X, T, restCat(P));
    await W$(X, 500);
    tableTo(X, T, "full");
    omDrop(k, "bunch");
    await W$(X, 900);
    await $(go(X, k, home));
    show(X, k, "stand", F);
    await W$(X, 1500);
    return true;
  },
  async choice(X) {
    const { C, P, S } = X, F = X.d.data.F, T = stage(X), k = T.seller, m = person$(X, "man");
    const hatSp = P.snow ? "hatSnow" : "hat", head = (a) => { const p = poseOf(a.cur), l = p.lean || 0; return { x: 28 + l * 2, y: (a.sh - 5) * 2 + 2 }; };
    hold(X, m, "hat", hatSp, "r");
    m.speed = paceFor(X, U(X, 14) - endX(X), 4);
    await $(enter(X, m, endX(X), U(X, 14)));
    show(X, m, "stand", -F);
    await W$(X, 600);
    await $(fetchRoses(X, k, -32));
    show(X, k, "upR", F);
    await W$(X, 700);
    show(X, m, "leanB", -F);
    await W$(X, 1600);
    show(X, k, "dip", F);
    await W$(X, 300);
    omDrop(k, "roses");
    show(X, k, "dipF", F);
    hold(X, k, "tulips", "bq", "f", 1);
    await W$(X, 350);
    show(X, k, "upF", F);
    show(X, m, "leanF", -F);
    await W$(X, 1800);
    show(X, k, "dipF", F);
    await W$(X, 300);
    omDrop(k, "tulips");
    show(X, k, "stand", F);
    show(X, m, "hatUp", -F);
    await W$(X, 500);
    give(X, m, "hat", S[hatSp], 0, head, GRIP.hat);
    show(X, m, "wide", -F);
    await W$(X, 1800);
    const stages = [[-40, "bendBoth"], [-56, "bendBoth"], [-28, "bendBoth"]];
    for (let i = 0; i < 3; i++) {
      await $(go(X, k, U(X, Math.max(stages[i][0], -X.d.data.tw + 20)), i ? "wBag" : "walk"));
      show(X, k, "set", F);
      await W$(X, 300);
      hold(X, k, "big", "big", "r", i);
      show(X, k, "bag", F);
      await W$(X, 500);
    }
    await $(go(X, k, U(X, -16), "wBag"));
    show(X, k, "give2", F);
    show(X, m, "give2", -F);
    await W$(X, 900);
    omDrop(k, "big");
    give(X, m, "big", S.big, 2, () => ({ x: 33, y: 28 }), GRIP.big);
    show(X, m, "bag", -F);
    give(X, m, "hat", S[hatSp], 0, () => ({ x: 28, y: -10 }), GRIP.hat);
    show(X, k, "stand", F);
    await W$(X, 1500);
    m.speed = 34;
    const way = endX(X) - m.x, mid = m.x + way * 0.45;
    await $(go(X, m, mid, "wBag"));
    for (let i = 0; i < 4; i++) { show(X, m, i % 2 ? "step0" : "step1", F); await W$(X, 450); }
    m.speed = paceFor(X, endX(X) - mid, 5);
    await $(walkOut(X, m, endX(X), "wBag"));
    await W$(X, 400);
    return true;
  },
  async friends(X) {
    const { C, P } = X, s = X.d && X.d.data, F = X.F, stall = !!(s && s.kind === "full" && !X.d.data.gone);
    const T = stall ? stage(X) : null, x0 = X.freeX, x1 = X.stallX;
    const mid = stall ? U(X, Math.max(60, uEnd(X) / 2)) : (X.card.l + X.card.r) / 2;
    const y = person$(X, "young"), g = person$(X, "grey");
    for (const a of [y, g]) { a.cur = "wBehind0"; hold(X, a, "mine", "bq", "r", 1, { behind: true }); a.speed = paceFor(X, x0 - x1, 9); }
    await $(Promise.all([enter(X, y, x0, mid + F * 17, "wBehind"), enter(X, g, x1, mid - F * 17, "wBehind")]));
    const busy = async () => { if (!T) return; for (let i = 0; i < 6 && !C.halted; i++) { show(X, T.seller, i % 2 ? "stand" : "bendBoth", -F); if (!(await C.wait(1400))) return; } };
    const seller = safe(busy());
    show(X, y, "behind", -F); show(X, g, "behind", F);
    await W$(X, 600);
    show(X, g, "peek", F);
    await W$(X, 1100);
    show(X, g, "behind", F); show(X, y, "peek", -F);
    await W$(X, 1100);
    for (const a of [y, g]) { show(X, a, "give", a === y ? -F : F); hold(X, a, "mine", "bq", "r", 1); }
    await W$(X, 1500);
    show(X, y, "down", -F); show(X, g, "down", F);
    await W$(X, 900);
    show(X, y, "laugh", -F); show(X, g, "laugh", F);
    await W$(X, 1500);
    // each holds out her own with one hand, one high and one low, and takes hold of the other's with the other
    show(X, y, "swapA", -F); show(X, g, "swapB", F);
    await W$(X, 900);
    for (const a of [y, g]) hold(X, a, "theirs", "bq", "f", 1);
    omDrop(y, "mine"); omDrop(g, "mine");
    await W$(X, 1100);
    for (const a of [y, g]) { show(X, a, "cradle", a === y ? -F : F); omDrop(a, "theirs"); hold(X, a, "mine", "bq", "r", 1); a.speed = 46; }
    await W$(X, 300);
    const to = x0;
    for (const a of [y, g]) a.speed = paceFor(X, to - g.x, 7);
    g.speed = y.speed = Math.max(g.speed, y.speed);
    await $(Promise.all([walkOut(X, y, to, "wCradle"), walkOut(X, g, to - F * 26, "wCradle")]));
    await seller;
    if (T) show(X, T.seller, "stand", F);
    return true;
  },
  async street(X) {
    const { C, P } = X, s = X.d.data, F = s.F, wide = s.kind === "full", T = stage(X), k = T.seller;
    const boy = person$(X, "boy");
    boy.speed = 60;
    C.place(boy, U(X, 44), X.gy, -F);
    show(X, boy, "pocket", -F);
    X.run.fx(boy.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: "forwards" });
    let tying = true;
    const tie = async () => {
      hold(X, k, "tied", "bq", "r", 3);
      for (let i = 0; tying; i++) { show(X, k, i % 2 ? "holdChest" : "tie", F); if (!(await C.wait(800))) return; }
    };
    const tied = safe(tie());
    const glance = async (ms) => { await W$(X, ms); show(X, boy, "lookB", -F); await W$(X, 1600); show(X, boy, "pocket", -F); return true; };
    await W$(X, 1500);
    let others = Promise.resolve(true);
    if (wide) {
      const one = safe(passer(X, "grey", "cradle"));
      await $(glance(2000));
      const two = safe(passer(X, "young", "face"));
      await $(glance(1600));
      others = Promise.all([one, two]);
    }
    const t = person$(X, "tall");
    t.speed = paceFor(X, U(X, 14) - endX(X), 5);
    const eyes = safe(glance(Math.max(200, ((Math.abs(endX(X) - U(X, 44))) / t.speed) * 1000 - 900)));
    await $(enter(X, t, endX(X), U(X, 14), "walk", 0));
    await $(eyes);
    show(X, boy, "pocket", -F);
    show(X, t, "pointHigh", -F);
    await W$(X, 1600);
    tying = false;
    await tied;
    omDrop(k, "tied");
    await $(go(X, k, U(X, -18)));
    await $(fetchRoses(X, k, -18));
    show(X, k, "give", F);
    await W$(X, 800);
    show(X, t, "grab", -F);
    await W$(X, 1200);
    omDrop(k, "roses");
    hold(X, t, "roses", "bq", "r", 0);
    show(X, k, "stand", F);
    await W$(X, 500);
    show(X, t, "shoulder", -F);
    hold(X, t, "roses", "bq", "r", 4);
    await W$(X, 500);
    t.speed = paceFor(X, otherX(X) - t.x, 8);
    const back = safe(go(X, k, U(X, -32)).then(() => (show(X, k, "stand", F), true)));
    await $(walkOut(X, t, otherX(X), "wShoulder"));
    t.el.remove();
    await back;
    await $(others);
    await W$(X, 600);
    show(X, boy, "up", -F);
    await W$(X, 900);
    show(X, boy, "wide", -F);
    await W$(X, 2400);
    show(X, boy, "apron", -F);
    await W$(X, 900);
    hold(X, boy, "coins", "coins", "r");
    show(X, boy, "palm", -F);
    catTo(X, T, P.hot ? 6 : 5);
    await W$(X, 2000);
    show(X, boy, "up", -F);
    settle(boy);
    await W$(X, 1400);
    show(X, boy, "palm", -F);
    await W$(X, 1200);
    show(X, boy, "down", -F);
    await W$(X, 250);
    omDrop(boy, "coins");
    await W$(X, 2200);
    await $(gone(X, boy));
    catTo(X, T, restCat(P));
    return true;
  },
  async coins(X) {
    const { C, P, S } = X, s = X.d.data, F = s.F, T = stage(X), k = T.seller, boy = person$(X, "boy");
    boy.speed = paceFor(X, U(X, 12) - endX(X), 4);
    hold(X, boy, "coins", "coins", "r");
    await $(enter(X, boy, endX(X), U(X, 12)));
    show(X, boy, "palm", -F);
    await W$(X, 900);
    const coins = thing(X, "coins", S.coins, 0, U(X, -5), X.gy - 8);
    omDrop(boy, "coins");
    await W$(X, 500);
    show(X, boy, "pointUp", -F);
    await W$(X, 2000);
    k.speed = 40;
    const far = U(X, -s.tw + 24);
    await $(go(X, k, far));
    show(X, k, "along", F);
    await W$(X, 900);
    await $(C.move(k.el, [C.at(k, far, X.gy), C.at(k, U(X, -32), X.gy)], 2600, "ease-in-out"));
    k.x = U(X, -32);
    await W$(X, 900);
    show(X, boy, "stand", -F);
    show(X, k, "bendBoth", F);
    catTo(X, T, 2);
    await W$(X, 700);
    k.speed = 50;
    show(X, k, "lift", F);
    C.place(k, U(X, -30), X.gy, F);
    catTo(X, T, 7);
    await W$(X, 3200);
    catTo(X, T, 8);
    T.ring.el.after(T.cat.el); // set down on the table it is in front of the carnations: its head stays whole
    C.place(T.cat, U(X, -28), X.gy + 2, F);
    show(X, k, "bendBoth", F);
    C.place(k, U(X, -46), X.gy, F);
    await W$(X, 900);
    await $(go(X, k, U(X, -18)));
    show(X, k, "set", F);
    await W$(X, 400);
    hold(X, k, "carn", "carn", "r");
    show(X, k, "give", F);
    await W$(X, 700);
    show(X, boy, "take", -F);
    await W$(X, 1200);
    omDrop(k, "carn");
    hold(X, boy, "carn", "carn", "r");
    show(X, k, "stand", F);
    await W$(X, 500);
    show(X, boy, "carry", -F);
    await W$(X, 2200);
    const wind = P.wind && !P.rain;
    boy.speed = paceFor(X, endX(X) - boy.x, 8);
    boy.cycle = 300;
    show(X, boy, "carryUp", F);
    const off = safe(walkOut(X, boy, endX(X), wind ? "wShield" : "wCarryUp"));
    await W$(X, 1200);
    show(X, k, "table", F);
    await W$(X, 500);
    hold(X, k, "coins", "coins", "r");
    await $(gone(X, coins));
    await W$(X, 300);
    show(X, k, "apron", F);
    await W$(X, 900);
    omDrop(k, "coins");
    show(X, k, "stand", F);
    await W$(X, 600);
    catTo(X, T, 7);
    await $(C.move(T.cat.el, [C.at(T.cat, T.cat.x, T.cat.y), C.at(T.cat, U(X, -12), X.gy - 16)], 600, "ease-in-out"));
    catTo(X, T, 2);
    T.ring.el.before(T.cat.el); // back in its bucket, behind them again
    C.place(T.cat, U(X, -12), X.gy - 6, F);
    await $(off);
    await $(go(X, k, U(X, -32)));
    show(X, k, "stand", F);
    catTo(X, T, restCat(P));
    await W$(X, 800);
    return true;
  },
  async grandmother(X) {
    const { C, P, S } = X, F = X.F, stall = !!(X.d && X.d.data.kind === "full" && !X.d.data.gone), wide = stall;
    const T = stall ? stage(X) : null;
    const end = X.freeX, bx = end - F * 54, gx = bx - F * 6, bsx = gx - F * 34;
    const bench = thing(X, "bench", S.bench, 0, bx, X.gy);
    const bag = thing(X, "bag", S.bag, 0, bx + F * 13, X.gy - 10);
    const gran = person$(X, "gran"), boy = person$(X, "boy");
    C.place(gran, gx, X.gy, -F);
    C.place(boy, bsx, X.gy, F);
    boy.cur = "behind";
    hold(X, boy, "carn", "carn", "r", 0, { behind: true });
    show(X, gran, "sit", -F);
    show(X, boy, "behind", F);
    for (const el of [bench.el, bag.el, gran.el, boy.el]) X.run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, fill: "forwards" });
    await W$(X, 2600);
    const passing = [safe(passer(X, "tall", "shoulder"))];
    await W$(X, 1600);
    if (wide) passing.push(safe(passer(X, "grey", "cradle")));
    await W$(X, 2200);
    show(X, boy, "lookBH", F);
    await W$(X, 3000);
    show(X, boy, "downB", F);
    await W$(X, 900);
    const low = boy.items.get("carn");
    low.box.style.transformOrigin = "7px 18px";
    low.box.style.transform = "rotate(-78deg)";
    settle(boy);
    await $(Promise.all(passing));
    await W$(X, 900);
    show(X, gran, "sitHand", -F);
    await W$(X, 2400);
    omDrop(boy, "carn");
    hold(X, boy, "carn", "carn", "r");
    show(X, boy, "offer", F);
    await W$(X, 2500);
    omDrop(boy, "carn");
    hold(X, gran, "carn", "carn", "r");
    show(X, boy, "stand", F);
    await W$(X, 500);
    show(X, gran, "sitNose", -F);
    await W$(X, 1600);
    show(X, boy, "up", F);
    await W$(X, 4200);
    show(X, gran, "lead", F);
    X.run.fx(gran.el.sq, [{ transform: "translateY(5px)" }, { transform: "translateY(0px)" }], { duration: 450 });
    await W$(X, 700);
    gran.speed = 30;
    const gone1 = safe(walkOut(X, gran, end, "wLead"));
    boy.speed = 40;
    await $(go(X, boy, bx + F * 6));
    show(X, boy, "bendBoth", F);
    await W$(X, 300);
    hold(X, boy, "bag", "bag", "r");
    await $(gone(X, bag));
    show(X, boy, "bag", F);
    boy.speed = 34;
    await $(walkOut(X, boy, end, "wBag"));
    await $(gone1);
    gran.el.remove();
    boy.el.remove();
    await $(gone(X, bench));
    return true;
  },
  async last(X) {
    const { C, P, S } = X, s = X.d.data, F = s.F, T = stage(X), k = T.seller;
    await W$(X, 1500);
    show(X, k, "apron", F);
    await W$(X, 1200);
    C.swap(k, S[`sellerBare_${P.seller}`]);
    hold(X, k, "apron", "apron", "r");
    await W$(X, 900);
    show(X, k, "table", F);
    await $(go(X, k, U(X, -52), "walk"));
    show(X, k, "table", F);
    hold(X, k, "apron", "apron", "r");
    await W$(X, 600);
    const apron = thing(X, "apron", S.apron, 0, U(X, -58), X.gy - 8, F);
    omDrop(k, "apron");
    await $(go(X, k, U(X, -18)));
    show(X, k, "stand", F);
    const gran = person$(X, "gran"), boy = person$(X, "boy"), from = endX(X);
    hold(X, gran, "bag", "bag", (a) => ({ x: 17, y: (a.sh + 7) * 2 }));
    gran.speed = boy.speed = paceFor(X, U(X, 14) - from, 6);
    gran.cur = "wHand0"; boy.cur = "wHand0";
    await $(Promise.all([enter(X, gran, from - F * 24, U(X, 14), "wHand"), enter(X, boy, from, U(X, 38), "wLead")]));
    show(X, boy, "stand", -F);
    show(X, gran, "stand", -F);
    await $(go(X, boy, U(X, 46)));
    show(X, boy, "stand", -F);
    hold(X, gran, "coin", "coin", "r");
    show(X, gran, "table", -F);
    await W$(X, 900);
    const coin = thing(X, "coin", S.coin, 0, U(X, -4), X.gy - 9);
    omDrop(gran, "coin");
    await W$(X, 500);
    show(X, gran, "pointDown", -F);
    await W$(X, 1600);
    show(X, k, "set", F);
    await W$(X, 500);
    hold(X, k, "carn", "carn", "r");
    tableTo(X, T, "empty");
    show(X, k, "give", F);
    show(X, gran, "grab", -F);
    await W$(X, 700);
    show(X, gran, "take", -F);
    await W$(X, 1200);
    omDrop(k, "carn");
    hold(X, gran, "carn", "carn", "r");
    k.speed = 40;
    await $(go(X, k, U(X, -34)));
    show(X, k, "stand", F);
    await W$(X, 500);
    show(X, gran, "across", -F);
    await W$(X, 1800);
    show(X, k, "lookB", F);
    await W$(X, 1400);
    show(X, k, "lookB", -F);
    await W$(X, 1400);
    show(X, k, "me", F);
    await W$(X, 2400);
    for (let i = 0; i < 2; i++) {
      show(X, gran, "nodGive", -F); show(X, boy, "nod", -F);
      await W$(X, 600);
      show(X, gran, "across", -F); show(X, boy, "stand", -F);
      await W$(X, 500);
    }
    await $(go(X, k, U(X, -18)));
    show(X, k, "give2", F);
    await W$(X, 900);
    // one flower: from her fingers into the seller's in the same moment
    omDrop(gran, "carn");
    hold(X, k, "carn", "carn", "r");
    await W$(X, 700);
    show(X, gran, "stand", -F);
    show(X, k, "keep", F);
    await W$(X, 900);
    await $(go(X, k, U(X, -34), "wHeld"));
    show(X, k, "keep", F);
    await W$(X, 2600);
    stallSet(X.d, { apron: true, coin: true });
    await $(gone(X, gran, boy, apron, coin, k));
    return true;
  },
  async home(X) {
    const { C, P, S } = X, F = X.F;
    if (X.d) { stage(X, { seller: false }).cat.el.remove(); }
    const k = person$(X, "sellerHome"), from = X.stallX, dir = F, cartDx = 46;
    const to = X.freeX - dir * cartDx, mid = from + (to - from) * 0.5;
    const cartA = thing(X, "cart", S.cart, 3, from + dir * cartDx, X.gy, dir);
    k.el.parentNode.insertBefore(cartA.el, k.el);
    const cat = thing(X, "cat", S.cat, restCat(P), from + dir * (cartDx + 9), X.gy - 22, dir);
    keep(cartA, 3); keep(cat, restCat(P));
    k.speed = Math.max(28, Math.abs(to - from) / 13);
    for (const a of [cartA, cat]) X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: "forwards" });
    const along = (x, set, first) => Promise.all([first ? enter(X, k, from, x, set) : go(X, k, x, set), C.walk(cartA, null, x + dir * cartDx, k.speed).then((ok) => (C.pose(cartA, 3, dir), ok)), C.walk(cat, null, x + dir * (cartDx + 9), k.speed).then((ok) => (C.pose(cat, restCat(P), dir), ok))].map((p) => p));
    const rolling = (x, set, first) => { const p = along(x, set, first); C.pose(cartA, 3, dir); C.pose(cat, restCat(P), dir); return p; };
    await $(rolling(mid, "wPush", true));
    show(X, k, "push", dir);
    await W$(X, 1000);
    show(X, k, "sniff", dir);
    await W$(X, 3000);
    show(X, k, "pushUp", dir);
    await W$(X, 600);
    X.run.later(Math.max(0, (Math.abs(to - mid) / k.speed) * 1000 - 500), () => { if (!C.halted) for (const el of [k.el, cartA.el, cat.el]) X.run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }); });
    await $(rolling(to, "wPushUp", false));
    for (const a of [k, cartA, cat]) a.el.remove();
    await W$(X, 600);
    return true;
  },
};
// ---- the lit window
const WIN_W = 64, WIN_H = 56;
function drawWindow(box) {
  const S = sprites(), s = box.data, top = box.h - S.window.h, x = Math.round(box.x) - box.x;
  let inner = frameHtml(S.boyface, 0, 32, 18, { attrs: 'data-om="boyface"', style: `opacity:${s.face ? 1 : 0};` });
  inner += frameHtml(S.ghand, 0, -6, 24, { attrs: 'data-om="ghand"', style: `opacity:${s.hand ? 1 : 0};` });
  box.el.innerHTML = frameHtml(S.window, s.pane * 3 + s.f, x, top, { attrs: `data-om="pane" data-lean="${s.f}"` })
    + `<div style="position:absolute;left:${x + 4}px;top:${top + 4}px;width:${S.window.w - 8}px;height:40px;overflow:hidden"><div style="position:absolute;left:-4px;top:-4px">${inner}</div></div>`;
}
async function lit(X, card) {
  const { C, run, P } = X, S = sprites();
  dropStall(run);
  const d = run.decorate({ id: WINDOW, zone: "top-right", w: S.window.w, h: S.window.h, inset: 4, sink: 2, data: { f: 0, hand: false, face: false, pane: P.rain ? 1 : P.snow ? 2 : 0 }, pick: onCardEl(card.el), draw: drawWindow, grow: (box) => fadeIn(box, 800), leave: fadeOut });
  const part = (n) => firstBox(d) && firstBox(d).el.querySelector(`[data-om="${n}"]`);
  const slide = (n, from, ms) => { const el = part(n); if (el) run.fx(el, [{ transform: from, opacity: 1 }, { transform: "translate(0px,0px)", opacity: 1 }], { duration: ms, easing: "ease-out" }); };
  const away = (n, to, ms) => { const el = part(n); if (el) run.fx(el, [{ transform: "translate(0px,0px)", opacity: 1 }, { transform: to, opacity: 1 }], { duration: ms, fill: "forwards" }); };
  await W$(X, 3000);
  setDecor(d, "hand", true);
  slide("ghand", "translate(-30px,0px)", 900);
  await W$(X, 1100);
  await $(fadeFrame(run, d, 1, 700));
  await W$(X, 1600);
  away("ghand", "translate(-30px,0px)", 800);
  await W$(X, 900);
  setDecor(d, "hand", false);
  await $(fadeFrame(run, d, 2, 900));
  await W$(X, 900);
  setDecor(d, "face", true);
  slide("boyface", "translate(0px,28px)", 1400);
  await W$(X, 7000);
  if (firstBox(d)) await $(C.move(firstBox(d).el, [{ opacity: 1 }, { opacity: 0 }], 900));
  d.data.done = true;
  for (const box of d.boxes.values()) box.el.innerHTML = "";
  return true;
}
// ---- no card wide enough: along the bottom of the screen
async function strollBy(X, scene) {
  const { C, P, S } = X, y = X.gy, w = innerWidth, speed = Math.max(48, (w + 160) / 20);
  const list = [], add = (a, dx, set, dy = 0) => { list.push({ a, dx, set, dy }); return a; };
  const man$ = () => figure(X, "man", P.variant);
  const who = (n, v) => figure(X, n, v || P.variant);
  if (scene === "bucket") {
    const tub = thing(X, "tub", S.tub, 0, w / 2, y), cat = thing(X, "cat", S.cat, P.rain ? 1 : restCat(P), w / 2, y);
    const rg = thing(X, "ring", S.ring, 0, w / 2, y - 10);
    for (const a of [tub, cat, rg]) X.run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, fill: "forwards" });

    await W$(X, 3000);
    C.pose(cat, 1, 1); await W$(X, 1500); C.pose(cat, 5, 1); await W$(X, 2500); C.pose(cat, 4, 1); await W$(X, 2500);
    return gone(X, cat, tub, rg);
  }
  if (scene === "setup" || scene === "home") {
    const k = add(who(scene === "home" ? "sellerHome" : "seller", P.variant), 0, "wPush");
    const c = add(thing(X, "cart", S.cart, scene === "home" ? 3 : 0, -999, y, -1), -46, null);
    k.el.parentNode.insertBefore(c.el, k.el);
    keep(c, scene === "home" ? 3 : 0);
    if (scene === "setup") { const b = add(thing(X, "tub", S.tub, 0, -999, y - 22, -1), -55, null, -22); keep(b, 0); }
    const rider = add(thing(X, "cat", S.cat, restCat(P), -999, y - 22, -1), -55, null, -22);
    keep(rider, restCat(P));
  } else if (scene === "choice") {
    const m = add(man$(), 0, "wBag");
    give(X, m, "big", S.big, 2, () => ({ x: 33, y: 28 }), GRIP.big);
    give(X, m, "hat", S[P.snow ? "hatSnow" : "hat"], 0, () => ({ x: 28, y: -10 }), GRIP.hat);
  } else if (scene === "friends") {
    hold(X, add(who("young"), 0, "wLead"), "flowers", "bq", "r", 1);
    hold(X, add(who("grey"), 30, "wLead"), "flowers", "bq", "r", 1);
  } else if (scene === "last") {
    hold(X, add(who("young"), 0, "wLead"), "flowers", "bq", "r", 1);
    hold(X, add(who("grey"), 30, "wLead"), "flowers", "bq", "r", 1);
  } else {
    hold(X, add(who("gran"), 0, "wLead"), "carn", "carn", "r");
    hold(X, add(who("boy"), 34, "wBag"), "bag", "bag", "r");
    const t = add(who("tall"), 74, "wShoulder"); t.cur = "wShoulder0";
      hold(X, t, "flowers", "bq", "r", 4);
  }
  const x0 = w + 90, x1 = -150;
  await $(Promise.all(list.map(({ a, dx, set, dy }) => {
    a.speed = speed;
    a.y = y + dy;
    C.place(a, x0 + dx, y + dy, -1);
    if (set) { a.cur = `${set}0`; settle(a); return go(X, a, x1 + dx, set); }
    const p = C.walk(a, null, x1 + dx, speed);
    C.pose(a, a.still, -1);
    return p;
  })));
  return true;
}

// The table's state at the start of each scene.
const START = {
  bucket: { state: "k0", open: false, cat: 0 }, setup: { state: "k0", open: false, cat: 4 }, choice: { state: "full", open: true }, friends: { state: "full", open: true },
  street: { state: "full", open: true }, coins: { state: "full", open: true }, grandmother: { state: "full", open: true }, last: { state: "one", open: true }, home: { state: "none", open: false, cat: -1 },
};
async function osmiMart(run, ctx) {
  const P = planOf(ctx);
  if (!(await run.settle(800))) return;
  const S = sprites(), D = diaryOf(run, "omDate"), n = D.st[P.when] || 0, scene = sceneAt(ctx, n);
  diaryMark(D, P.when, n + 1);
  if (scene === "window") {
    const card = cardOf(run, 90, 56);
    if (card) return castPass(run, { legs: null }, (C) => lit({ run, ctx, P, S, C, look: LOOKS.of(ctx) }, card));
  }
  const card = cardOf(run, 180, 68), kind = card && stallKind(card.width);
  const X = { run, ctx, P, S, card, look: LOOKS.of(ctx) };
  // a half card has no room for the stall beside the friends or the bench
  const noStall = !card || (kind === "half" && (scene === "friends" || scene === "grandmother"));
  if (noStall) dropStall(run);
  else {
    const start = START[scene === "window" ? "home" : scene], rest = start.cat != null ? start.cat : restCat(P);
    X.d = stallOn(run, card, {
      ...start, cat: rest, run, apron: false, coin: false, gone: false, seller: !["bucket", "setup", "home"].includes(scene), sv: P.seller,
      lamp: scene === "last" || P.fog, snow: P.snow, rain: P.rain, wind: P.wind, storm: P.storm,
    });
  }
  return castPass(run, { legs: card ? [cardLeg(card, -1, 14)] : null, speed: 46, cycle: 520, stand: at("stand") }, async (C) => {
    X.C = C;
    if (!card) { X.gy = innerHeight - 2; return strollBy(X, scene === "window" ? "home" : scene); }
    if (!(await C.wait(650))) return false;
    if (X.d) {
      const s = X.d.data;
      if (s.gy == null) return false;
      X.gy = s.gy;
      X.F = s.F;
      X.freeX = s.F > 0 ? card.r - 14 : card.l + 14;
      X.stallX = s.F > 0 ? card.l + 14 : card.r - 14;
    } else {
      X.gy = card.top;
      X.F = 1;
      X.freeX = card.r - 14;
      X.stallX = card.l + 14;
    }
    await SCENE[scene === "window" ? "home" : scene](X);
    // the stall as the next sequence finds it
    if (X.d && !["home", "bucket", "setup"].includes(scene)) stallSet(X.d, { seller: scene !== "last", cat: restCat(P) });
    else if (X.d && scene === "setup") stallSet(X.d, { seller: true, cat: restCat(P) });
    else if (X.d && scene === "bucket") stallSet(X.d, { cat: 0 });
    return true;
  });
}

defineSeason({
  id: "osmi-mart-rs",
  name: "Osmi mart",
  since: "0.3.4",
  version: 3,
  aka: ["Dan žena"],
  cultures: ["serbia"],
  date: DATE.fixed(3, 8),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: osmiMart,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the flower seller", select: '[data-sf-actor="seller"]' },
    decor: { name: "the flower stall", id: "om-stall", min: 1 },
  },
  internals: { ART, OM_PAL, POSES, POSE_NAMES, CHARS, SCENES, STATES, ring, sceneOf, sceneAt, planOf, stallKind, table, person, sprites, loadFrame },
});

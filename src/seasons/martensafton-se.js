// martensafton-se: Mårtensafton, 10 November (four geese who cannot keep a secret give a hiding boy away by day; in the evening the family sits down to dark soup, roast goose and apple cake)
//
// The legend of the cackling geese is told by a game of hide and seek between a
// boy and his sister: no saint, beggar, cloak, rider or lantern is drawn. Live
// geese and the roast never share a scene, no knife comes near a live bird and
// the carving is not shown. The game, the geese in the yard and the weather's
// changes are the show's own. No umbrellas.

// ---- art
const MA_PAL = {
  ...PAL,
  n: "#ffffff", G: "#b4bdcc", O: "#f5881c", q: "#c56a10",
  C: "#2f66bd", c: "#234d92", Y: "#f0bd1c", y: "#ffd83a", V: "#3f8f3c", H: "#c6491c", h: "#e2682a",
  D: "#8b9099", E: "#6e737c", B: "#8a5328", b: "#a86b34", A: "#5c3718", a: "#6b4a2b", L: "#3b3f55", M: "#3a1a0c",
  F: "#d9a355", f: "#b9782f", R: "#b23a22", P: "#5b2b4d", T: "#f3efe2", t: "#d8d2bf", Z: "#c4d8f2", z: "#8ea9cf",
  w: "#f4f1e8", S: "#f0c8a0", x: "#e8b25a", j: "#c4875c",
};
// Thick line: a sleeve two pixels wide.
const limb = (g, x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); line(g, x0 + 1, y0, x1 + 1, y1, ch); };

// ---- the geese: 26 x 17, facing right, feet on the last row
const GW = 26, GH = 24, GT = 7; // GT empty rows on top, for the marks over its head
// Frames: 0-3 walk, 4 stand, 5 asleep, 6 head turned back, 7 stretched and cackling, 8 stretched and shut,
// 9 looking up, 10 neck low, 11 neck low and cackling, 12 13 tail shake, 14 jerked back, 15 head drooping.
const GF = { stand: 4, sleep: 5, back: 6, call: 7, shut: 8, up: 9, low: 10, lowCall: 11, shakeA: 12, shakeB: 13, bump: 14, droop: 15 };
const GOOSE_STEPS = [[-2, 2], [0, 0], [2, -2], [0, 0]];
const gooseFrame = (o, f) => {
  const g = grid(GW, GH - GT), [P, H, V] = pen(g), big = o.big ? 1 : 0;
  const wig = f === GF.shakeA ? -1 : f === GF.shakeB ? 1 : 0; // the tail up (-1) or down (1), shaking
  // legs and webbed feet
  const [a, b] = GOOSE_STEPS[f] || [0, 0];
  [[8, a], [12, b]].forEach(([x, d]) => { V(x + Math.round(d / 2), 13, 15, "q"); H(x + d, x + d + 2, 16, "O"); });
  // body
  const rows = big ? [[6, 13], [4, 15], [2, 16], [2, 16], [3, 16], [4, 15], [6, 13]] : [[7, 13], [5, 14], [4, 15], [4, 15], [5, 14], [7, 12]];
  const y0 = 8 - big; // the first goose: deeper in the body, longer in the neck
  rows.forEach(([l, r], i) => H(l, r, y0 + i, "n"));
  // tail, tipped up
  const tx = rows[1][0] - 1;
  if (!wig) { P(tx, 9, "n"); P(tx - 1, 8, "n"); P(tx, 8, "n"); }
  else {
    const t = wig < 0 ? [[0, 8], [-1, 7], [0, 7], [-1, 6], [-2, 5], [-1, 5]] : [[0, 10], [-1, 10], [-2, 11], [-1, 11], [-2, 12], [0, 11]];
    for (const [x, y] of t) P(tx + x, y, "n");
    for (const [x, y] of wig < 0 ? [[-2, 2], [1, 3], [-3, 9]] : [[-3, 7], [-1, 6], [1, 5]]) { P(tx + x, y, "v"); P(tx + x, y + 1, "u"); }
  }
  // wing
  H(7 - big, 12, 10, "G"); H(6 - big, 11, 11, "G"); H(7, 10, 12, "G");
  if (o.ruffle) { // feathers blown the wrong way: tufts standing out on the side the wind goes to
    const dx = o.ruffle === "b" ? -1 : 1;
    [[tx, 10], [tx + 1, 12], [8, 7], [11, 7]].forEach(([x, y]) => { P(x + dx, y, "n"); P(x + 2 * dx, y - 1, "G"); });
  }
  const head = (x, y, beak, open) => { // a head 4 x 3 with its eye and beak, facing right ('left': turned back)
    H(x, x + 2, y, "n"); H(x, x + 3, y + 1, "n"); H(x, x + 2, y + 2, "n");
    if (beak === "left") { P(x + 1, y + 1, "k"); H(x - 3, x - 1, y + 1, "O"); P(x - 1, y + 2, "O"); return; }
    if (beak === "up") { P(x + 1, y + 1, "k"); P(x + 3, y - 1, "O"); P(x + 4, y - 2, "O"); P(x + 4, y - 1, "O"); P(x + 5, y - 3, "O"); return; }
    P(x + 2, y + 1, "k");
    if (open) { P(x + 3, y + 1, "O"); H(x + 4, x + 5, y, "O"); P(x + 6, y - 1, "O"); P(x + 3, y + 2, "O"); H(x + 4, x + 5, y + 3, "O"); P(x + 6, y + 4, "q"); }
    else { H(x + 4, x + 5, y + 1, "O"); H(x + 4, x + 6, y + 2, "O"); }
  };
  const neck = (x0, y, x1, y1) => { line(g, x0, y, x1, y1, "n"); line(g, x0 + 1, y, x1 + 1, y1, "n"); line(g, x0 - 1, y, x1, y1 + 1, "n"); };
  const top = big ? 1 : 3;
  if (f === GF.sleep) { // head tucked back under the wing
    neck(13, 9, 12, 6); H(9, 12, 6, "n"); H(8, 11, 7, "n"); H(8, 10, 8, "n"); P(8, 9, "O"); P(9, 8, "G"); H(10, 11, 9, "G");
  } else if (f === GF.call || f === GF.shut) {
    neck(14, 10, 17, 7); head(17, 5, null, f === GF.call);
  } else if (f === GF.low || f === GF.lowCall) {
    neck(13, 9, 16, 8); neck(16, 8, 18, 11); head(18, 11, null, f === GF.lowCall);
  } else if (f === GF.up) {
    neck(13, 9, 14, top + 2); head(13, top + 1, "up");
  } else if (f === GF.back) {
    neck(13, 9, 14, top + 2); head(13, top, "left");
  } else if (f === GF.bump) {
    neck(13, 9, 11, top + 3); head(10, top + 1, null, true);
  } else if (f === GF.droop) {
    neck(14, 9, 17, 6); neck(17, 6, 18, 9); head(17, 9, null);
  } else {
    neck(13, 9, 15, top + 2); head(14, top, null);
  }
  return [...blank(GW, GT), ...out(g)];
};
const gooseSheet = (o) => Array.from({ length: 16 }, (_, f) => gooseFrame(o, f));
// Where each frame's head is (for the marks over it), in the grid.
const HEAD_AT = (f) => (f === GF.call ? [20, 5] : f === GF.lowCall ? [21, 9] : [18, 3]);
// The marks over an open beak: three strokes, on the cackling frames only.
const markStrip = () => Array.from({ length: 16 }, (_, f) => {
  const g = grid(GW, GH);
  if (f === GF.call || f === GF.lowCall) {
    const [x, y] = HEAD_AT(f), yy = y + GT - 4, [P] = pen(g);
    for (let i = 0; i < 3; i++) { P(x - 3 - (i > 1), yy - 2 - i, "y"); P(x + 1, yy - 3 - i, "y"); P(x + 4 + (i > 1), yy - 1 - i, "y"); }
  }
  return out(g);
});
// Snow along the back and on the head: pale blue on the top pixel of every column.
const snowStrip = (frames) => frames.map((rows) => {
  const g = grid(rows[0].length + 2, rows.length + 2);
  for (let x = 0; x < rows[0].length; x++) {
    const y = rows.findIndex((r) => r[x] !== "." && r[x] !== "o");
    if (y < 0 || "Oqy".includes(rows[y][x])) continue;
    px(g, x + 1, y + 1, "Z"); px(g, x + 1, y, "z");
  }
  return out(g);
});

// ---- the people
// A person faces right. kind: boy, sister, mother, grandpa. o: wet (raincoat with hood), light (no coat: jersey),
// wind ("b": cloth and plaits streaming behind, "f": to the front).
const KINDS = {
  boy: { H: 19, head: 1, torso: 8, legs: 14, coat: "C", trim: "c", hair: "H", leg: "L" },
  sister: { H: 22, head: 1, torso: 8, legs: 16, coat: "Y", trim: "f", hair: "H", leg: "L" },
  mother: { H: 28, head: 4, torso: 11, legs: 21, coat: "D", trim: "E", hair: "a", leg: "D" },
  grandpa: { H: 28, head: 4, torso: 11, legs: 21, coat: "w", trim: "t", hair: "n", leg: "L" },
};
const PW = 22, CX = 10;
const WALK = [[-3, 3], [-1, 1], [3, -3], [1, -1]];
const personFrame = (kind, o, p) => {
  const K = KINDS[kind], g = grid(PW, K.H), [P, H, V] = pen(g);
  const adult = K.H === 28, low = p.crouch ? 6 : 0;
  const hy = K.head + low + (p.bow || 0), ty = K.torso + low, ly = Math.min(K.H - 3, K.legs + low);
  const coat = o.wet ? K.coat : o.light ? K.coat : K.coat;
  // legs
  const dress = kind === "mother";
  if (p.crouch) { // knees bent forward, feet under him
    H(CX - 3, CX + 3, K.H - 3, K.leg); H(CX + 1, CX + 4, K.H - 2, K.leg); H(CX - 3, CX - 1, K.H - 2, K.leg); H(CX - 3, CX - 1, K.H - 1, "k"); H(CX + 2, CX + 4, K.H - 1, "k");
  } else {
    const [a, b] = p.legs != null ? WALK[p.legs] : [-1, 1];
    for (const d of [a, b]) {
      const n = K.H - 1 - ly;
      for (let i = 0; i < n; i++) { const x = CX - 1 + Math.round((d * i) / Math.max(1, n - 1)); H(x, x + 1, ly + i, K.leg); }
      if (p.toe) { P(CX + d, K.H - 1, "k"); P(CX + d, K.H - 2, "k"); } else H(CX - 1 + d, CX + 1 + d, K.H - 1, "k");
    }
  }
  // the body
  const long = kind === "sister" ? (o.light ? 0 : 2) : kind === "boy" ? (o.light ? 0 : 1) : 0;
  const bot = Math.min(K.H - 2, (p.crouch ? K.H - 3 : ly) + long);
  for (let y = ty; y <= bot; y++) {
    const k = y - ty, w = k === 0 ? 2 : 3;
    H(CX - w, CX + w - (k === 0 ? 0 : 0), y, coat);
  }
  if (o.wind && !o.light && !p.crouch) { // the hem of the coat blown wide to one side
    const d = o.wind === "b" ? -1 : 1;
    for (let i = 0; i < 3; i++) { const x = CX + d * (6 - i); H(Math.min(CX, x), Math.max(CX, x), bot - i, coat); P(x, bot - i, K.trim); }
  }
  if (dress) for (let y = ly; y <= K.H - 3; y++) { const w = 3 + Math.floor((y - ly) / 2); H(CX - w, CX + w, y, K.coat); if (y === K.H - 3) H(CX - w, CX + w, y, K.trim); }
  if (kind === "grandpa") { // a brown waistcoat open over the shirt
    for (let y = ty + 1; y < ly; y++) { H(CX - 3, CX - 1, y, "B"); H(CX + 2, CX + 3, y, "B"); }
    if (o.wet) for (let y = ty; y <= ly + 2; y++) H(CX - 3, CX + 3, y, "A");
  }
  if (kind === "mother" && o.wet) for (let y = ty; y <= ly + 2; y++) H(CX - 3, CX + 3, y, "P");
  if (!o.light && (kind === "boy" || kind === "sister")) { V(CX + 1, ty + 1, bot, K.trim); P(CX + 2, ty + 2, "n"); P(CX + 2, ty + 4, "n"); }
  if (o.light && (kind === "boy" || kind === "sister")) { H(CX - 3, CX + 3, bot, K.trim); H(CX - 2, CX + 2, ty, K.trim); }
  // the head: 7 wide, 7 high
  const hx = CX - 3 + (p.hx || 0), look = p.face || "side";
  const skin = (y, l, r) => H(hx + l, hx + r, hy + y, "s");
  H(hx + 1, hx + 5, hy, K.hair); H(hx, hx + 6, hy + 1, K.hair);
  if (look === "front") { skin(2, 1, 5); skin(3, 1, 5); skin(4, 1, 5); skin(5, 1, 5); skin(6, 2, 4); P(hx, hy + 2, K.hair); P(hx, hy + 3, K.hair); P(hx + 6, hy + 2, K.hair); P(hx + 6, hy + 3, K.hair); }
  else { skin(2, 2, 6); skin(3, 2, 6); skin(4, 2, 7); skin(5, 2, 6); skin(6, 3, 5); V(hx, hy + 2, hy + 4, K.hair); V(hx + 1, hy + 2, hy + 5, K.hair); }
  const eyes = p.eyes || "open", ex = look === "front" ? [hx + 2, hx + 4] : [hx + 5];
  for (const x of ex) {
    if (p.cross) P(x, hy + 4, "k");
    else if (eyes === "open") P(x, hy + 3, "k");
    else if (eyes === "up") P(x, hy + 2, "k");
    else if (eyes === "down") P(x, hy + 4, "k");
    else if (look === "front" && x > hx + 3) H(x, x + 1, hy + 3, "a");
    else H(x - 1, x, hy + 3, "a");
  }
  const mx = look === "front" ? hx + 2 : hx + 4, mouth = p.mouth || "small";
  if (mouth === "small") P(mx + 1, hy + 5, "d");
  else if (mouth === "smile" && look === "front") H(hx + 3, hx + 4, hy + 5, "d");
  else if (mouth === "smile") { H(mx, mx + 1, hy + 5, "d"); if (kind !== "grandpa") P(mx + 2, hy + 4, "d"); }
  else if (mouth === "open") { H(mx, mx + 1, hy + 5, "M"); P(mx, hy + 6, "M"); P(mx + 1, hy + 6, "d"); }
  else if (mouth === "frown") { const x = look === "front" ? hx + 3 : mx; H(x, x + 1, hy + 5, "R"); } // short, with skin below it
  if (p.sniff) { H(hx + 7, hx + 8, hy + 2, "s"); P(hx + 8, hy + 1, "s"); P(hx + 7, hy + 3, "s"); } // the nose in the air, after the smell
  if (p.cross) { // brows drawn down to the middle
    if (look === "front") { P(hx + 1, hy + 2, "a"); P(hx + 2, hy + 3, "a"); P(hx + 5, hy + 2, "a"); P(hx + 4, hy + 3, "a"); }
    else { P(hx + 4, hy + 2, "a"); P(hx + 5, hy + 3, "a"); }

  }
  if (kind === "grandpa") { // white beard round the chin, a small mouth of its own
    for (const [y, l, r] of [[4, 1, 2], [5, 1, look === "front" ? 5 : 6], [6, 2, 6], [7, 3, 5]]) H(hx + l, hx + r, hy + y, "n");
    if (look === "front") { P(hx + 5, hy + 4, "n"); H(hx + 1, hx + 5, hy + 5, "n"); }
    P(hx + 1, hy + 6, "G"); H(hx + 3, hx + 5, hy + 8, "G");
    P(mx + 1, hy + 5, mouth === "open" ? "M" : "d");
    if (mouth === "smile") P(mx, hy + 5, "d");
  }
  if (kind === "mother") { H(hx - 1, hx, hy + 2, K.hair); H(hx - 1, hx, hy + 3, K.hair); P(hx - 1, hy + 4, K.hair); }
  if (kind === "sister") { // two plaits, streaming in the wind
    const d = o.wind === "b" ? -1 : o.wind === "f" ? 1 : 0;
    for (let i = 0; i < 7; i++) {
      const x = d ? hx + (d < 0 ? -i : 6 + i) : hx - (i > 3 ? 1 : 0), y = hy + 3 + (d ? Math.floor(i / 2) : i);
      if (!o.wet || i > 3) { P(x, y, i % 2 ? "h" : "H"); P(x + 1, y, i % 2 ? "H" : "h"); }
    }
  }
  if (kind === "boy" && !o.indoor && !o.wet) { H(hx + 1, hx + 5, hy - 1, "V"); H(hx, hx + 6, hy, "V"); H(hx, hx + 6, hy + 1, "V"); H(hx + 7, hx + 8, hy + 1, "V"); }
  if (o.wet) { // the hood up round the face
    const c = kind === "grandpa" ? "A" : kind === "mother" ? "P" : K.coat;
    H(hx + 1, hx + 5, hy - 1, c); H(hx, hx + 6, hy, c); H(hx - 1, hx + 7, hy + 1, c);
    V(hx - 1, hy + 1, hy + 6, c); V(hx, hy + 2, hy + 6, c); H(hx, hx + 2, hy + 7, c);
  }
  // the arms: [elbow x, y, hand x, y] in grid coordinates relative to the shoulder row
  const sh = ty + 1, sleeve = o.wet && kind === "grandpa" ? "A" : o.wet && kind === "mother" ? "P" : K.trim;
  const arms = p.arms || [[CX - 3, sh + 3, CX - 3, sh + (adult ? 7 : 5)], [CX + 3, sh + 3, CX + 3, sh + (adult ? 7 : 5)]];
  for (const [ex0, ey, x1, y1] of arms) {
    const sx = x1 < CX ? CX - 3 : CX + 2;
    limb(g, sx, sh, ex0, ey, sleeve); limb(g, ex0, ey, x1, y1, sleeve);
    H(x1, x1 + 1, y1, "s"); H(x1, x1 + 1, y1 + 1, "s");
  }
  if (p.finger) { // the forefinger upright before the lips, the hand coming up from below in a shaded skin
    H(hx + 4, hx + 7, hy + 5, "R"); // the lips show on both sides of it
    V(hx + 6, hy + 4, hy + 7, "j"); H(hx + 5, hx + 7, hy + 8, "j"); H(hx + 5, hx + 7, hy + 9, "j"); H(hx + 4, hx + 5, hy + 7, "k"); P(hx + 7, hy + 7, "k");
  }
  if (p.spoon) { const [x0, y0, x1, y1] = p.spoon; line(g, x0, y0, x1, y1, "G"); H(x1, x1 + 1, y1, "M"); }
  if (p.ladle) { const [x0, y0, x1, y1] = p.ladle; line(g, x0, y0, x1, y1, "G"); H(x1 - 1, x1 + 1, y1, "G"); H(x1 - 1, x1 + 1, y1 + 1, "M"); }
  return out(g);
};
// Frames of a standing or walking figure.
const FR = { stand: 4, finger: 5, peek: 6, spread: 7, laugh: 8, blind: 9, carry: 13, high: 14, highFront: 15, low: 16, clapA: 17, clapB: 18,
  dip: 19, ladle: 20, taste: 21, bliss: 22, cer: 23, reach: 24, walkNose: 25, walkCarry: 27, walkHigh: 29, hold1: 31, hold2: 32, hold3: 33, lay: 34, pass: 35 };
const posesOf = (kind) => {
  const K = KINDS[kind], sh = K.torso + 1, adult = K.H === 28, c = sh + 6;
  const rest = [CX - 3, sh + 3, CX - 3, sh + (adult ? 7 : 5)];
  const toFace = [CX + 6, sh + 3, CX + 5, sh - 2], overEyes = [CX + 4, sh + 1, CX + 4, sh - 5];
  const walk = (i, more = {}) => ({ legs: i, ...more });
  return [
    walk(0, { toe: kind === "boy" }), walk(1, { toe: kind === "boy" }), walk(2, { toe: kind === "boy" }), walk(3, { toe: kind === "boy" }),
    {},
    { crouch: true, arms: [[CX - 2, sh + 9, CX + 1, sh + 9], [CX + 7, sh + 8, CX + 3, sh + 7]], finger: true }, // crouched, a finger at his lips
    { crouch: true, arms: [[CX - 4, sh + 8, CX - 5, sh + 9], [CX + 7, sh + 8, CX + 3, sh + 7]], finger: true }, // peeping out, the finger on his lips
    { cross: true, mouth: "frown", face: "front", arms: [[CX - 6, sh + 1, CX - 9, sh - 2], [CX + 6, sh + 1, CX + 8, sh - 2]] },
    { eyes: "closed", mouth: "open", face: "front", arms: [[CX - 6, sh + 4, CX - 2, sh + 5], [CX + 6, sh + 4, CX + 1, sh + 5]] }, // both hands on a shaking belly
    walk(0, { eyes: "closed", arms: [rest, overEyes] }), walk(1, { eyes: "closed", arms: [rest, overEyes] }), walk(2, { eyes: "closed", arms: [rest, overEyes] }), walk(3, { eyes: "closed", arms: [rest, overEyes] }),
    { arms: [[CX - 1, sh + 5, CX + 6, sh + 4], [CX + 4, sh + 5, CX + 8, sh + 4]] }, // carrying at the waist
    { face: "side", arms: [[CX - 6, sh - 2, CX - 6, 2], [CX + 6, sh - 2, CX + 6, 2]] }, // the dish held high
    { face: "front", mouth: "smile", arms: [[CX - 6, sh - 2, CX - 6, 2], [CX + 6, sh - 2, CX + 6, 2]] },
    { arms: [[CX - 1, sh + 3, CX + 7, sh + 4], [CX + 5, sh + 3, CX + 9, sh + 3]] }, // lowering it
    { face: "front", mouth: "smile", arms: [[CX - 6, sh + 2, CX - 8, sh - 3], [CX + 6, sh + 2, CX + 7, sh - 3]] }, // clap, apart
    { face: "front", mouth: "smile", arms: [[CX - 5, sh + 3, CX - 1, sh - 1], [CX + 5, sh + 3, CX, sh - 1]] }, // clap, together
    { arms: [rest, [CX + 6, sh + 2, CX + 9, sh - 1]], ladle: [CX + 9, sh, CX + 9, c] }, // the ladle down in the tureen
    { arms: [rest, [CX + 6, sh - 2, CX + 9, sh - 6]], ladle: [CX + 10, sh - 5, CX + 10, sh - 1] }, // the ladle lifted
    { arms: [rest, toFace], spoon: [CX + 6, sh - 2, CX + 4, sh - 4] }, // tasting
    { eyes: "closed", mouth: "smile", hx: -2, bow: -1, face: "front", arms: [[CX - 5, sh + 3, CX - 1, sh + 2], [CX + 5, sh + 3, CX + 1, sh + 3]] }, // eyes shut with pleasure
    { face: "front", mouth: "smile", arms: [[CX - 6, sh, CX - 7, sh - 3], [CX + 6, sh, CX + 7, sh - 3]] }, // fork and knife held up
    { arms: [rest, [CX + 6, sh + 2, CX + 9, sh + 2]] }, // reaching forward
    walk(0, { hx: 2, bow: -1, eyes: "closed", sniff: true }), walk(2, { hx: 2, bow: -1, eyes: "closed", sniff: true }),
    walk(0, { arms: [[CX - 1, sh + 5, CX + 6, sh + 4], [CX + 4, sh + 5, CX + 8, sh + 4]] }), walk(2, { arms: [[CX - 1, sh + 5, CX + 6, sh + 4], [CX + 4, sh + 5, CX + 8, sh + 4]] }),
    walk(0, { arms: [[CX - 6, sh - 2, CX - 6, 2], [CX + 6, sh - 2, CX + 6, 2]] }), walk(2, { arms: [[CX - 6, sh - 2, CX - 6, 2], [CX + 6, sh - 2, CX + 6, 2]] }),
    // the dish on its way down, a hand at each end of it
    ...[sh - 5, sh, sh + 3].map((y) => ({ face: "front", mouth: "smile", arms: [[CX - 8, sh + (y < sh ? 0 : 2), CX - 10, y], [CX + 7, sh + (y < sh ? 0 : 2), CX + 9, y]] })),
    { arms: [rest, [CX + 6, sh + 4, CX + 9, sh + 6]] }, // laying something on a plate
    { arms: [rest, [CX + 6, sh - 1, CX + 9, sh - 2]] }, // holding it out, clear of the things on the table
  ];
};
const personSheet = (kind, o) => posesOf(kind).map((p) => personFrame(kind, o, p));

// The boy at the table: seated on a chair, only what shows above the table; the last rows reach over it.
const BW = 26, BH = 21, BT = 15; // the table's far edge at row BT
const TF = { sit: 0, plate: 1, gp: 2, dip: 3, taste: 4, hold: 5, clapA: 6, clapB: 7, eat: 8, sleep: 9 };
const boyAtTable = (f) => {
  const g = grid(BW, BH), [P, H, V] = pen(g), cx = 10;
  V(cx - 6, 4, BT - 1, "A"); V(cx + 6, 4, BT - 1, "A"); H(cx - 6, cx + 6, 4, "B"); H(cx - 6, cx + 6, 6, "B"); // the chair's back
  const sleep = f === TF.sleep, down = f === TF.plate || f === TF.dip || f === TF.eat;
  for (let y = 9; y < BT; y++) H(cx - (y === 9 ? 2 : 4), cx + (y === 9 ? 2 : 4), y, "C");
  H(cx - 2, cx + 2, 9, "c");
  const hx = cx - 3 + (sleep ? 3 : f === TF.gp ? -1 : 0), hy = sleep ? 3 : down ? 3 : 2;
  H(hx + 1, hx + 5, hy, "H"); H(hx, hx + 6, hy + 1, "H");
  if (sleep) { // head fallen to one side, eyes shut
    for (let y = 2; y <= 5; y++) H(hx + 1, hx + 6, hy + y, "s");
    V(hx, hy + 2, hy + 4, "H"); H(hx + 2, hx + 3, hy + 3, "a"); H(hx + 5, hx + 6, hy + 4, "a"); P(hx + 4, hy + 5, "d");
  } else {
    for (let y = 2; y <= 6; y++) H(hx + 1, hx + 5, hy + y, "s");
    V(hx, hy + 2, hy + 4, "H"); V(hx + 6, hy + 2, hy + 3, "H");
    const dx = f === TF.gp ? -1 : f === TF.dip || f === TF.eat ? 1 : 0, ey = hy + (down ? 4 : 3);
    P(hx + 2 + dx, ey, "k"); P(hx + 4 + dx, ey, "k");
    if (f === TF.taste) { H(hx + 2, hx + 4, hy + 5, "M"); }
    else if (f === TF.hold || f === TF.clapA || f === TF.clapB) { H(hx + 2, hx + 4, hy + 5, "d"); P(hx + 3, hy + 6, "M"); }
    else P(hx + 3 + dx, hy + 5, "d");
  }
  const arm = (sx, ex, ey, x, y) => { limb(g, sx, 10, ex, ey, "c"); limb(g, ex, ey, x, y, "c"); H(x, x + 1, y, "s"); H(x, x + 1, y + 1, "s"); };
  const spoon = (x0, y0, x1, y1) => { line(g, x0, y0, x1, y1, "G"); H(x1, x1 + 1, y1, "G"); };
  if (f === TF.sit || f === TF.plate || f === TF.gp) { arm(cx - 4, cx - 6, 13, cx - 4, BT - 1); arm(cx + 3, cx + 6, 13, cx + 4, BT - 1); }
  else if (f === TF.dip) { arm(cx - 4, cx - 6, 13, cx - 4, BT - 1); arm(cx + 3, cx + 7, 13, cx + 7, 13); spoon(cx + 9, 14, cx + 11, BT + 2); }
  else if (f === TF.taste) { arm(cx - 4, cx - 6, 13, cx - 4, BT - 1); arm(cx + 3, cx + 8, 12, cx + 5, 10); spoon(cx + 5, 9, cx + 2, 8); }
  else if (f === TF.hold) { arm(cx - 4, cx - 3, 13, cx + 6, 9); arm(cx + 3, cx + 8, 12, cx + 12, 9); }
  else if (f === TF.clapA) { arm(cx - 4, cx - 7, 12, cx - 8, 7); arm(cx + 3, cx + 7, 12, cx + 8, 7); }
  else if (f === TF.clapB) { arm(cx - 4, cx - 5, 13, cx - 1, 9); arm(cx + 3, cx + 5, 13, cx, 9); }
  else if (f === TF.eat) { // one arm round the plate, the spoon at his mouth
    arm(cx - 4, cx - 7, 14, cx - 5, BT + 3); limb(g, cx - 4, BT + 4, cx + 9, BT + 4, "C"); limb(g, cx + 9, BT + 4, cx + 13, BT + 1, "C"); H(cx + 13, cx + 14, BT, "s"); H(cx + 13, cx + 14, BT + 1, "s");
    arm(cx + 3, cx + 8, 12, cx + 5, 10); spoon(cx + 5, 9, cx + 2, 8);
  } else { // asleep sitting up, the spoon still upright in his hand
    arm(cx - 4, cx - 6, 13, cx - 4, BT - 1); arm(cx + 3, cx + 8, 13, cx + 8, 12); V(cx + 9, 7, 12, "G"); P(cx + 9, 3, "G"); H(cx + 8, cx + 10, 4, "G"); H(cx + 8, cx + 10, 5, "G"); P(cx + 9, 6, "G");
  }
  return out(g);
};
const BOY_TABLE = Array.from({ length: 10 }, (_, f) => boyAtTable(f));

// Snow on heads: the top two rows of each figure's head in pale blue with a darker edge.
const headSnow = (frames) => frames.map((rows) => {
  const g = grid(rows[0].length + 2, rows.length + 2), top = rows.findIndex((r) => /[HVaYn]/.test(r));
  if (top >= 0) {
    const r = rows[top];
    for (let x = 0; x < r.length; x++) if ("HVan".includes(r[x])) { px(g, x + 1, top, "z"); px(g, x + 1, top + 1, "Z"); px(g, x + 1, top + 2, "Z"); }
  }
  return out(g);
});
// A breath at the mouth, on every frame: a puff 5 x 3 with a blue-grey edge.
const breathStrip = (kind, frames) => {
  const K = KINDS[kind], poses = posesOf(kind);
  return frames.map((rows, f) => {
    const p = poses[f], g = grid(rows[0].length + 8, rows.length), y = K.head + (p.crouch ? 6 : 0) + (p.bow || 0) + 4, x = CX + (p.hx || 0) + 5;
    const [, H] = pen(g);
    H(x + 1, x + 3, y, "z"); H(x, x + 4, y + 1, "z"); H(x + 1, x + 3, y + 1, "n"); H(x + 1, x + 3, y + 2, "z");
    return out(g);
  });
};

// ---- things
const barrel = (snow) => {
  const g = grid(14, 11), [P, H, V] = pen(g), inset = [2, 1, 1, 0, 0, 0, 0, 0, 1, 1, 2];
  inset.forEach((i, y) => { H(i, 13 - i, y, "b"); P(i, y, "A"); P(13 - i, y, "A"); });
  for (const x of [4, 7, 10]) V(x, 1, 10, "A");
  H(3, 10, 0, "l");
  for (const y of [2, 8]) H(inset[y], 13 - inset[y], y, "G");
  if (snow) { H(3, 10, 0, "Z"); H(2, 11, 1, "Z"); }
  return out(g);
};
const fence = (snow) => {
  const g = grid(92, 7), [P, H, V] = pen(g);
  H(0, 91, 2, "b"); H(0, 91, 5, "B");
  for (let x = 1; x < 92; x += 9) { V(x, 1, 6, "b"); V(x + 1, 1, 6, "B"); P(x, 0, "b"); if (snow) { H(x - 1, x + 2, 0, "Z"); } }
  if (snow) H(0, 91, 1, "Z");
  return out(g);
};
// The two coats taken off, hung over the fence.
const coatOn = (c, t) => { // thrown over the top rail: the shoulders up, a sleeve hanging on each side, the hem uneven
  const g = grid(15, 10), [P, H, V] = pen(g);
  H(5, 9, 0, c); P(7, 0, t); H(3, 11, 1, c); H(2, 12, 2, c);
  for (let y = 3; y < 9; y++) { H(4, 10, y, c); if (y > 6) P(7, y, "."); }
  H(4, 6, 9, c); V(7, 2, 6, t); P(8, 4, "n"); P(8, 6, "n");
  for (let i = 0; i < 6; i++) { H(2 - (i > 2 ? 2 : i > 0 ? 1 : 0), 3 - (i > 2 ? 2 : i > 0 ? 1 : 0), 3 + i, t); H(11 + (i > 2 ? 2 : i > 0 ? 1 : 0), 12 + (i > 2 ? 2 : i > 0 ? 1 : 0), 3 + i, t); }
  return out(g);
};
const prints = () => { const g = grid(5, 3), [P, H] = pen(g); P(0, 0, "u"); P(2, 0, "u"); P(4, 0, "u"); H(1, 3, 1, "u"); P(2, 2, "u"); return g.map((r) => r.join("")); };
// The dish with the roast: golden brown, apples and prunes round it; no head, no feet.
const roast = () => {
  const g = grid(19, 9), [P, H, V] = pen(g);
  H(7, 12, 0, "F"); H(5, 14, 1, "F"); H(4, 15, 2, "F"); H(3, 15, 3, "f"); H(3, 15, 4, "f"); H(4, 14, 5, "B");
  H(7, 9, 1, "x"); H(6, 7, 2, "x"); H(10, 13, 2, "f"); P(12, 3, "B"); P(8, 4, "B");
  for (const x of [1, 16]) { H(x, x + 1, 4, "R"); H(x - 1 < 0 ? 0 : x - 1, x + 2, 5, "R"); }
  H(3, 4, 5, "P"); H(14, 15, 5, "P"); H(8, 9, 5, "R"); P(6, 5, "P"); P(12, 5, "P");
  H(0, 18, 6, "n"); H(1, 17, 7, "T"); H(4, 14, 8, "G");
  return out(g);
};
// The tureen of dark brown soup, white; frame 0 with the ladle in it.
const tureen = (ladle) => {
  const g = grid(13, 12), [P, H, V] = pen(g);
  if (ladle) { line(g, 5, 4, 2, 0, "G"); P(1, 0, "G"); }
  H(2, 10, 4, "M"); H(3, 9, 3, "M"); H(1, 11, 5, "n"); H(0, 12, 6, "n"); H(1, 11, 7, "n"); H(1, 11, 8, "T"); H(2, 10, 9, "T"); H(4, 8, 10, "G"); H(3, 9, 11, "G");
  P(0, 7, "n"); P(12, 7, "n"); H(3, 9, 7, "u");
  return out(g);
};
const plate = (soup) => {
  const g = grid(12, 4), [, H] = pen(g);
  H(1, 10, 0, "G"); H(0, 11, 1, "n"); H(1, 10, 2, "n"); H(3, 8, 3, "G");
  if (soup) { H(2, 9, 0, "M"); H(1, 10, 1, "M"); H(3, 8, 2, "M"); H(4, 5, 1, "R"); } // full to the rim with the dark soup
  return out(g);
};
const cutlery = (knife) => {
  const g = grid(3, 11), [P, H, V] = pen(g);
  if (knife) { V(1, 0, 6, "G"); V(2, 1, 5, "n"); V(1, 7, 10, "A"); } else { V(0, 0, 3, "G"); V(2, 0, 3, "G"); H(0, 2, 3, "G"); V(1, 4, 6, "G"); V(1, 7, 10, "A"); }
  return out(g);
};
const cake = () => {
  const g = grid(12, 8), [P, H] = pen(g);
  H(3, 8, 0, "F"); H(1, 10, 1, "F"); H(1, 10, 2, "f"); H(1, 10, 3, "x"); H(1, 10, 4, "x"); H(1, 10, 5, "f");
  P(3, 1, "x"); P(6, 0, "B"); P(8, 1, "x"); P(4, 3, "F"); P(8, 4, "F"); H(0, 11, 6, "n"); H(2, 9, 7, "G");
  return out(g);
};
const jug = () => { const g = grid(8, 8), [P, H, V] = pen(g); H(2, 5, 0, "n"); P(6, 0, "n"); H(3, 4, 1, "n"); for (let y = 2; y < 7; y++) H(2, 5, y, "n"); H(2, 5, 2, "x"); P(1, 2, "G"); V(0, 3, 4, "G"); P(1, 5, "G"); H(3, 4, 7, "G"); return out(g); };
const stream = () => { const g = grid(2, 8), [, , V] = pen(g); V(0, 0, 7, "x"); V(1, 2, 7, "F"); return g.map((r) => r.join("")); };
const slice = () => { const g = grid(7, 4), [P, H] = pen(g); H(2, 4, 0, "x"); H(1, 5, 1, "F"); H(1, 5, 2, "f"); H(0, 6, 3, "n"); return out(g); };
// The laid table, TW wide: two candles with still flames at its ends, the white cloth.
const TABLE_H = 16, CLOTH = 7;
const table = (TW) => {
  const g = grid(TW, TABLE_H), [P, H, V] = pen(g);
  for (const x of [2, TW - 4]) { V(x, 3, 6, "T"); V(x + 1, 3, 6, "t"); P(x, 0, "y"); H(x, x + 1, 1, "y"); H(x, x + 1, 2, "O"); H(x - 1, x + 2, 7, "F"); }
  H(1, TW - 2, CLOTH, "n"); H(0, TW - 1, CLOTH + 1, "n"); H(0, TW - 1, CLOTH + 2, "T");
  for (let y = CLOTH + 3; y <= CLOTH + 6; y++) H(0, TW - 1, y, "T");
  for (let x = 6; x < TW - 3; x += 9) V(x, CLOTH + 4, CLOTH + 6, "t");
  H(0, TW - 1, CLOTH + 3, "t"); H(0, TW - 1, CLOTH + 6, "t");
  for (const x of [3, TW - 6]) for (let y = CLOTH + 7; y < TABLE_H; y++) H(x, x + 2, y, "A");
  return out(g);
};
// The window: frame, four panes of evening or night sky.
const windowArt = (night) => {
  const g = grid(16, 18), [P, H, V] = pen(g);
  for (let y = 0; y < 18; y++) H(0, 15, y, "a");
  for (let y = 1; y < 16; y++) H(1, 14, y, night ? "L" : y < 8 ? "u" : "v");
  V(7, 1, 15, "a"); V(8, 1, 15, "a"); H(1, 14, 8, "a"); H(0, 15, 17, "b");
  if (night) { P(3, 3, "y"); P(12, 5, "n"); }
  return out(g);
};
const doorway = () => {
  const g = grid(19, 36), [P, H, V] = pen(g);
  for (let y = 0; y < 36; y++) { H(0, 1, y, "A"); H(17, 18, y, "A"); H(2, 16, y, y < 2 ? "A" : "x"); }
  for (let y = 2; y < 36; y++) H(2, 3, y, "b");
  H(0, 18, 2, "B");
  return out(g);
};
const branchArt = () => { const g = grid(14, 8), [P] = pen(g); line(g, 13, 2, 0, 4, "A"); line(g, 8, 3, 5, 0, "A"); line(g, 6, 3, 3, 7, "A"); P(5, 0, "e"); P(3, 7, "e"); P(0, 5, "e"); P(1, 3, "e"); return g.map((r) => r.join("")); };

// The last goose's question: nobody is awake to tell.
const ASK = [".yyy.", "y...y", "...y.", "..y..", ".....", "..y.."];
const art = (frames, o) => ({ frames, pal: MA_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const LOOK_SHEETS = { "": {}, Wet: { wet: true }, Light: { light: true }, B: { wind: "b" }, F: { wind: "f" }, WetB: { wet: true, wind: "b" }, WetF: { wet: true, wind: "f" } };
const PEOPLE = {
  ...Object.fromEntries(["boy", "sister"].flatMap((k) => Object.entries(LOOK_SHEETS).map(([v, o]) => [k + v, personSheet(k, o)]))),
  sisterIn: personSheet("sister", { light: true, indoor: true }),
  mother: personSheet("mother", {}), grandpa: personSheet("grandpa", {}), grandpaWet: personSheet("grandpa", { wet: true }),
};
const GEESE = {
  lead: gooseSheet({ big: true }), goose: gooseSheet({}),
  leadB: gooseSheet({ big: true, ruffle: "b" }), leadF: gooseSheet({ big: true, ruffle: "f" }),
  gooseB: gooseSheet({ ruffle: "b" }), gooseF: gooseSheet({ ruffle: "f" }),
};
const ART = {
  ...Object.fromEntries(Object.entries(GEESE).map(([n, f]) => [n, art(f)])),
  ...Object.fromEntries(Object.entries(PEOPLE).map(([n, f]) => [n, art(f)])),
  atTable: art(BOY_TABLE),
  marks: art(markStrip()), ask: art([ASK]), leadSnow: over(snowStrip(GEESE.lead)), gooseSnow: over(snowStrip(GEESE.goose)),
  boySnow: over(headSnow(PEOPLE.boy)), sisterSnow: over(headSnow(PEOPLE.sister)), grandpaSnow: over(headSnow(PEOPLE.grandpa)),
  boyBreath: over(breathStrip("boy", PEOPLE.boy)), sisterBreath: over(breathStrip("sister", PEOPLE.sister)), grandpaBreath: over(breathStrip("grandpa", PEOPLE.grandpa)),
  barrel: art([barrel(false), barrel(true)]), fence: art([fence(false), fence(true)]),
  coatBoy: art([coatOn("C", "c")]), coatSister: art([coatOn("Y", "f")]), print: over([prints()]),
  roast: art([roast()]), tureen: art([tureen(true), tureen(false)]), plate: art([plate(false), plate(true)]),
  fork: art([cutlery(false)]), knife: art([cutlery(true)]), cake: art([cake()]), jug: art([jug()]), stream: over([stream()]), slice: art([slice()]),
  tableWide: art([table(82)]), tableNarrow: art([table(48)]), window: art([windowArt(false), windowArt(true)]), door: art([doorway()]), branch: over([branchArt()]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check them)
// The scenes of this time of day, the one that opens first.
function sceneOf(ctx) {
  if (smallHours(ctx)) return ["sleep"];
  if (ctx.phase === "dawn") return ["flock"];
  if (ctx.phase === "dusk") return ["soup"];
  if (ctx.phase === "night") return ["goose", "cake"];
  return ["hide", "flock"];
}
// The n-th sequence of this part (0, 1, …): the evening's first scene gives way to the second for good, the day's
// two take turns.
const sceneAt = (ctx, n) => { const s = sceneOf(ctx); return s[ctx.phase === "night" ? Math.min(n, s.length - 1) : n % s.length]; };
function planOf(ctx) {
  const f = ctx.family, hot = Number.isFinite(ctx.temperature) && ctx.temperature >= 25, wet = f === "rain" || f === "storm";
  const windy = windOf(ctx) >= 2;
  return {
    wet, hot: hot && !wet, storm: f === "storm", wind: windy, snow: f === "snow", freezing: ctx.band === "freezing", fog: f === "fog",
    night: ctx.phase === "night",
  };
}
// The stage on a card w px wide (pure), everything from the card's left; null: too narrow.
function stageOn(w) {
  if (w < 200) return null;
  const narrow = w < 260;
  const barrelX = w - (narrow ? 34 : 36);
  const gap = narrow || w < 320 ? 34 : 40;
  const geese = Array.from({ length: narrow ? 3 : 4 }, (_, i) => (narrow ? 22 : 28) + i * gap);
  const TW = narrow ? 48 : 82, width = narrow ? 170 : 240;
  const left = Math.max(2, Math.round((w - width) / 2));
  const tableX = left + (narrow ? 34 : 38), tableW = 2 * TW + 4;
  return {
    narrow, geese, barrelX, fenceX: 8, fenceVariant: w >= 300,
    window: left, tableX, tableW, door: tableX + tableW + (narrow ? 2 : 0),
  };
}

// ---- the decorations
const YARD = "ma-yard", ROOM = "ma-room";
const put = (sp, f, x, box, up, attrs) => frameHtml(sp, f, x - sp.w / 2, box.h - sp.h - (up || 0), { attrs });
function drawYard(box) {
  const S = sprites(), s = box.data.spots.find((k) => k.el === box.card.el), P = box.data.P, at = s.at;
  let html = "";
  const bx = at.barrelX;
  if (P.hot) html += `<div data-ma="shade" style="position:absolute;left:${Math.round(Math.max(0, bx - 220))}px;top:${box.h - 6}px;width:${Math.round(bx + 14 - Math.max(0, bx - 220))}px;height:5px;border-radius:50%;background:rgba(20,30,60,.3)"></div>`;
  if (!at.narrow) html += put(S.fence, P.snow ? 1 : 0, at.fenceX + S.fence.w / 2, box, 0, 'data-ma="fence"');
  if (P.hot && !at.narrow) html += put(S.coatBoy, 0, at.fenceX + 34, box, 0, 'data-ma="coat"') + put(S.coatSister, 0, at.fenceX + 72, box, 0, 'data-ma="coat"');
  html += put(S.barrel, P.snow ? 1 : 0, bx, box, 0, 'data-ma="barrel"');
  box.el.innerHTML = html;
  Object.assign(s, { x0: box.x, y: box.y + box.h - 2, w: box.w });
}
const plateAt = (at) => (at.narrow ? [26] : [14, 46, 80]);
function drawRoom(box) {
  const S = sprites(), s = box.data.spots.find((k) => k.el === box.card.el), P = box.data.P, at = s.at, run = box.data.run;
  const win = S.window, wx = at.window, wy = box.h - 66;
  let html = frameHtml(win, P.night ? 1 : 0, wx, wy, { attrs: 'data-ma="window"' });
  if (P.wet || P.snow || P.storm) {
    html += `<div data-ma="pane" style="position:absolute;left:${wx + 4}px;top:${wy + 4}px;width:${win.w - 8}px;height:${win.h - 10}px;overflow:hidden">`;
    if (P.storm) html += imgHtml(S.branch, 4, 6, { attrs: 'data-ma="branch"' });
    for (let i = 0; i < (P.wet || P.snow ? 9 : 0); i++) {
      const x = (i * 11) % (win.w - 10), y = (i * 17) % (win.h - 14);
      html += `<i data-ma="drop" style="position:absolute;left:${x}px;top:${y}px;width:2px;height:${P.snow ? 2 : 5}px;background:${P.snow ? "#fff" : "#cfe4ff"}"></i>`;
    }
    html += `</div>`;
  }
  html += frameHtml(S.door, 0, at.door, box.h - S.door.h, { attrs: 'data-ma="door"' });
  html += frameHtml(S[at.narrow ? "tableNarrow" : "tableWide"], 0, at.tableX, box.h - S.tableWide.h, { attrs: 'data-ma="table"' });
  for (const p of plateAt(at)) html += frameHtml(S.plate, 0, at.tableX + p - 2, box.h - 20, { attrs: 'data-ma="place"' });
  box.el.innerHTML = html;
  if (run) {
    const b = box.el.querySelector('[data-ma="branch"]');
    if (b) b.animate([{ transform: "rotate(-14deg) translateX(0px)" }, { transform: "rotate(12deg) translateX(-4px)" }], { duration: 520, iterations: Infinity, direction: "alternate" });
    box.el.querySelectorAll('[data-ma="drop"]').forEach((d, i) => d.animate([{ transform: "translateY(0px)" }, { transform: "translateY(12px)" }], { duration: P.snow ? 2600 : 700, delay: -i * 190, iterations: Infinity }));
  }
  Object.assign(s, { x0: box.x, y: box.y + box.h - 2, w: box.w });
}
// The yard or the room on one card: → { d, s (its spot), card }, or null without a card of 200 px.
function stageFor(run, id, P) {
  const key = id === YARD ? "maYard" : "maRoom", st = run[key] || (run[key] = { els: new Set() });
  if (!st.d || st.d.dead) {
    const cards = DECOR.forPass(run.owner).filter((c) => c.width >= 200 && c.room >= (id === ROOM ? 72 : 48)), spot = { w: 200, up: id === ROOM ? 72 : 44 };
    let pool = blankFirst(upperCards(cards, 260, 0.9), spot);
    if (!pool.length) pool = blankFirst(upperCards(cards, 200, 0.95), spot);
    const list = keepChoice(pool, st.els, 1, (c) => pool.some((k) => k.el === c.el), spot);
    if (!list.length) return null;
    st.d = run.decorate({
      id, zone: "top", h: 80, inset: 0, sink: 2,
      data: { P, run, spots: list.map((c) => ({ el: c.el, at: stageOn(c.width) })) },
      pick: (cs, d) => cs.filter((c) => d.data.spots.some((s) => s.el === c.el)),
      draw: id === YARD ? drawYard : drawRoom,
      grow: (box) => fadeIn(box, 500), leave: fadeOut,
    });
  } else if (JSON.stringify(st.d.data.P) !== JSON.stringify(P)) {
    st.d.data.P = P;
    DECOR.redraw(st.d);
  }
  const s = st.d.data.spots[0], card = DECOR.forPass(run.owner).find((c) => c.el === s.el);
  return card ? { d: st.d, s, card } : null;
}

// ---- actors
const fade = (X, el, from, to, ms = 450) => X.C.move(el, [{ opacity: from }, { opacity: to }], ms);
// A figure or thing put at (x, y), faded in.
function place(X, a, x, y, d = 1, f) {
  X.C.place(a, x, y, d);
  if (f != null) pose(X, a, f, d);
  a.el.style.opacity = "0";
  return fade(X, a.el, 0, 1);
}
const hide = (X, a, ms = 450) => fade(X, a.el, +(a.el.style.opacity || 1), 0, ms);
// The pose, with the sheet that keeps the wind to one side whichever way the figure looks.
function pose(X, a, f, d = a.d) {
  if (a.sheets) X.C.swap(a, a.sheets[d < 0 ? 1 : 0]);
  X.C.pose(a, f, d);
}
const walk = (X, a, x, f, speed) => {
  const d = Math.sign(x - a.x) || a.d;
  if (a.sheets) X.C.swap(a, a.sheets[d < 0 ? 1 : 0]);
  return X.C.walk(a, X.L, x, speed).then((ok) => { if (ok) pose(X, a, f != null ? f : a.stand, d); return ok; });
};
// Walking laden: two frames of the walk with the arms as they are.
const stride = (X, a, f, d) => { a.carry = f; pose(X, a, -1, d); };
const make = (X, name, sp, o) => { const a = X.C.actor(sp, name, o); a.stand = 4; return a; };
// A breath strip that comes and goes.
const breathe = (X, el, sp, delay) => {
  const img = X.run.wear(el, sp, null, null, "breath");
  X.run.fx(img, [{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.6 }, { opacity: 0, offset: 0.75 }, { opacity: 0 }], { duration: 1600, iterations: Infinity, delay });
};
function goose(X, i) {
  const { S, P, run } = X, base = i === 0 ? "lead" : "goose";
  const a = make(X, "goose", S[base + (P.wind ? "B" : "")], { name: "goose", speed: X.speed, cycle: 520, dress: (el) => {
    run.wear(el, S.marks, null, null, "marks");
    if (P.snow) run.wear(el, S[base + "Snow"], null, null, "snowcap");
  } });
  if (P.wind) a.sheets = [S[base + "B"], S[base + "F"]];
  a.el.dataset.n = i;
  a.stand = P.storm ? GF.low : GF.stand;
  return a;
}
function person(X, kind, name = kind) {
  const { S, P, run } = X, old = kind === "grandpa", v = P.wet ? "Wet" : P.hot && !old ? "Light" : "";
  const windy = P.wind && !P.hot && !old, sheet = kind + v + (windy ? "B" : "");
  const a = make(X, name, S[sheet], { speed: X.speed, cycle: 420, dress: (el) => {
    LOOKS.dress(run, el, X.look, { umbrella: null, brow: [3, 8] });
    if (P.snow && !P.wet) run.wear(el, S[kind + "Snow"], null, null, "snow");
    if (P.freezing) breathe(X, el, S[kind + "Breath"], kind === "boy" ? 0 : 700);
  } });
  if (windy) a.sheets = [S[kind + v + "B"], S[kind + v + "F"]];
  a.el.dataset.sheet = sheet; // which clothes, for the tests
  return a;
}
// Barrel or fence drawn again over the figures behind it: the same picture at the same place.
function cover(X, sp, x, f, name) {
  const a = make(X, name, sp);
  X.C.place(a, x, X.y, 1);
  X.C.pose(a, f, 1);
  return a;
}
// The marks alone (in fog they are seen before the geese).
async function marksFirst(X, G) {
  if (!X.P.fog) return;
  const { C, S } = X, list = G.map((a) => { const m = make(X, "mark", S.marks); C.place(m, a.x, a.y, a.d); C.pose(m, GF.call, a.d); return m; });
  await $(C.wait(1100));
  list.forEach((m) => hide(X, m, 700).then(() => m.el.remove(), () => {}));
}
const enter = (X, G) => Promise.all(G.map((a) => fade(X, a.el, 0, X.P.fog ? 0.85 : 1, X.P.fog ? 900 : 450)));
// One goose stretches and cackles; its frames are still open while it calls.
const call = (X, a, d = a.d) => { pose(X, a, X.P.storm ? GF.lowCall : GF.call, d); X.run.fx(a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0px)" }], { duration: 320, iterations: 2 }); };
const quiet = (X, a, d = a.d) => pose(X, a, a.stand, d);
// Rain makes them glad: tails wag.
async function shake(X, G) {
  if (!X.P.wet) return true;
  for (let i = 0; i < 6; i++) { G.forEach((a) => pose(X, a, i % 2 ? GF.shakeA : GF.shakeB)); await $(X.C.wait(190)); }
  G.forEach((a) => quiet(X, a));
  return true;
}
// Webbed prints in the snow, where a goose has walked.
function webbed(X, x0, x1, ms) {
  if (!X.P.snow) return;
  const d = Math.sign(x1 - x0) || 1, n = Math.floor(Math.abs(x1 - x0) / 14);
  for (let i = 1; i <= n; i++) {
    const p = make(X, "print", X.S.print);
    p.el.parentNode.insertBefore(p.el, p.el.parentNode.firstChild);
    X.C.place(p, x0 + d * i * 14, X.y + (i % 2 ? 5 : 7), d);
    p.el.style.opacity = "0";
    X.run.later((ms * i) / n, () => { if (!X.C.halted) X.run.fx(p.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: "forwards" }); });
  }
}
const gooseWalk = (X, a, x, f) => { webbed(X, a.x, x, (Math.abs(x - a.x) / X.speed) * 1000); return walk(X, a, x, f); };

// ---- the yard's scenes
// Geese in a row face right: each one's head is drawn over the tail of the next, never under it.
const leftOnTop = (G) => [...G].reverse().forEach((a) => a.el.parentNode.appendChild(a.el));
// The small hours: heads under wings; one after another a head comes up and goes back.
async function sleep(X) {
  const { C } = X, G = X.spots.map((x, i) => goose(X, i));
  leftOnTop(G);
  G.forEach((a, i) => { C.place(a, X.x(i), X.y, 1); pose(X, a, GF.sleep, 1); a.el.style.opacity = "0"; });
  await $(enter(X, G).then((r) => r.every(Boolean)));
  await $(C.wait(900));
  for (let i = 0; i < G.length - 1; i++) {
    const a = G[i];
    pose(X, a, a.stand, 1); await $(C.wait(800));
    pose(X, a, GF.back, 1); await $(C.wait(800));
    pose(X, a, a.stand, 1); await $(C.wait(500));
    pose(X, a, GF.sleep, 1); await $(C.wait(500));
  }
  await $(C.wait(500));
  const last = G[G.length - 1];
  for (const [f, ms] of [[last.stand, 1100], [GF.back, 1200], [last.stand, 700], [GF.back, 700]]) { pose(X, last, f, 1); await $(C.wait(ms)); }
  pose(X, last, last.stand, 1);
  const ask = make(X, "ask", X.S.ask);
  C.place(ask, last.x + 8, X.y - 34, 1);
  ask.el.style.opacity = "0";
  show(X, ask);
  await $(C.wait(1500));
  pose(X, last, GF.droop, 1);
  await $(C.wait(1500));
  await $(hide(X, ask, 500));
  await Promise.all(G.map((a) => hide(X, a, 700)));
  return true;
}
// Dawn and by turns in the day: in file, the stop, the last walks into the third, the cackling.
async function flock(X) {
  const { C } = X, n = X.spots.length, x0 = X.x0, x1 = X.ax(X.at.barrelX) - 42, gap = 44;
  const lead = Math.min(x1 - 20, Math.max(x0 + (n - 1) * gap + 30, Math.round(x0 + (x1 - x0) * 0.75))), G = [], walks = [];
  const lastAt = lead - (n - 1) * gap;
  for (let i = 0; i < n; i++) {
    const a = goose(X, i);
    G.push(a);
    C.place(a, x0, X.y, 1);
    a.el.style.opacity = "0";
  }
  await marksFirst(X, G.slice(0, 1));
  for (let i = 0; i < n; i++) {
    const a = G[i], stop = lead - i * gap;
    fade(X, a.el, 0, 1, X.P.fog ? 900 : 350);
    // the last one does not stop in time
    walks.push(gooseWalk(X, a, i === n - 1 ? stop + 20 : stop));
    if (i < n - 1) await $(C.wait((gap / X.speed) * 1000));
  }
  await $(Promise.all(walks).then((r) => r.every(Boolean)));
  const last = G[n - 1], third = G[n - 2];
  // the bump: the third is jolted forward, the last recoils
  pose(X, last, GF.bump, 1);
  pose(X, third, GF.bump, 1);
  C.move(third.el, [C.at(third, third.x, X.y), C.at(third, third.x + 6, X.y - 5), C.at(third, third.x + 4, X.y)], 420);
  third.x += 4;
  await $(C.move(last.el, [C.at(last, last.x, X.y), C.at(last, last.x - 10, X.y - 4), C.at(last, last.x - 12, X.y)], 420));
  last.x -= 12;
  await $(C.wait(900));
  pose(X, third, GF.back, 1); // it looks round
  await $(C.wait(800));
  quiet(X, third, 1); quiet(X, last, 1);
  await $(C.wait(600));
  call(X, G[0], 1);
  await $(C.wait(1500));
  for (let i = 1; i < n; i++) { call(X, G[i], 1); await $(C.wait(700)); }
  await $(C.wait(1200));
  G.forEach((a) => quiet(X, a, 1));
  await shake(X, G);
  if (X.P.freezing) slide(X, last);
  await $(C.wait(500));
  // on they go, each fading out at the far end
  const off = G.map((a, i) => safe(async () => {
    await $(C.wait(i * (gap / X.speed) * 200));
    const ms = ((x1 - a.x) / X.speed) * 1000;
    X.run.later(Math.max(0, ms - 400), () => { if (!C.halted) fade(X, a.el, 1, 0, 400); });
    await $(gooseWalk(X, a, x1));
    return hide(X, a, 200);
  }));
  await Promise.all(off);
  return true;
}
// On ice the last goose slides a little.
function slide(X, a) {
  pose(X, a, GF.bump);
  X.C.move(a.el, [X.C.at(a, a.x, a.y), X.C.at(a, a.x + 12, a.y)], 700, "ease-out").then((ok) => { if (ok) quiet(X, a); });
  X.run.fx(a.el.sq, [0, -9, 7, -4, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 800 });
  a.x += 12;
}
// The game by the barrel (second: behind the fence among the geese).
async function hiding(X, fenceSide) {
  const { C, S, P, at } = X, bx = X.ax(at.barrelX), n = at.geese.length;
  let G, boyX, gx;
  if (fenceSide) {
    gx = [30, 68, 154, 192].map((v) => X.ax(v)); boyX = X.ax(112);
  } else {
    gx = at.geese.map((v) => X.ax(v)); boyX = bx;
    if (P.hot) gx = gx.map((_, i) => bx - 112 - (n - 1 - i) * 30);
  }
  G = gx.map((x, i) => goose(X, i));
  leftOnTop(G);
  let fenceC = null;
  if (fenceSide) { fenceC = cover(X, S.fence, X.ax(at.fenceX) + S.fence.w / 2, P.snow ? 1 : 0, "fence"); fenceC.el.style.opacity = "1"; }
  const facing = fenceSide ? [1, 1, -1, -1] : G.map(() => 1);
  G.forEach((a, i) => { C.place(a, gx[i], X.y, facing[i]); quiet(X, a, facing[i]); a.el.style.opacity = "0"; });
  await marksFirst(X, fenceSide ? G.slice(0, 2) : G);
  await $(enter(X, fenceSide ? G.slice(0, 2) : G).then((r) => r.every(Boolean)));
  if (P.snow) G.forEach((a, i) => { if (!fenceSide || i < 2) webbed(X, a.x - 34, a.x + 2, 600); });
  if (P.freezing) slide(X, G[G.length - 1]);
  if (P.wet) await shake(X, fenceSide ? G.slice(0, 2) : G);
  // 1 the boy on tiptoe to his place
  const boy = person(X, "boy");
  const barrelC = fenceSide ? null : cover(X, S.barrel, bx, P.snow ? 1 : 0, "barrel");
  if (barrelC) barrelC.el.style.opacity = "1";
  const far = fenceSide ? X.x1 : bx - (P.hot ? 90 : at.narrow ? 80 : 140);
  place(X, boy, far, X.y, fenceSide ? -1 : 1);
  if (fenceSide) fenceC.el.parentNode.appendChild(fenceC.el); // he goes behind it, all the way
  await $(walk(X, boy, boyX, FR.stand, X.speed * 1.3));
  pose(X, boy, FR.finger, -1);
  if (fenceSide) {
    // two more geese gather round him from the far side of the yard
    const come = [G[2], G[3]];
    come.forEach((a, i) => { C.place(a, gx[i + 2] + 46, X.y, -1); fade(X, a.el, 0, 1, 500); });
    fenceC.el.parentNode.appendChild(fenceC.el);
    await $(Promise.all(come.map((a, i) => gooseWalk(X, a, gx[i + 2]))).then((r) => r.every(Boolean)));
    come.forEach((a) => quiet(X, a, -1));
  }
  await $(C.wait(1500));
  // he peeps out, a finger on his lips, and ducks again
  if (!fenceSide) {
    await $(C.move(boy.el, [C.at(boy, boyX, X.y), C.at(boy, boyX - 24, X.y)], 350));
    boy.x = boyX - 24;
  }
  pose(X, boy, FR.peek, -1);
  await $(C.wait(2200));
  if (!fenceSide) {
    pose(X, boy, FR.finger, -1);
    await $(C.move(boy.el, [C.at(boy, boy.x, X.y), C.at(boy, boyX, X.y)], 350));
    boy.x = boyX;
  }
  // 2 the geese look at each other
  const turned = [0, 2].filter((i) => i < G.length);
  turned.forEach((i) => pose(X, G[i], GF.back, facing[i]));
  await $(C.wait(1900));
  turned.forEach((i) => quiet(X, G[i], facing[i]));
  await $(C.wait(500));
  // 3 the sister, a hand over her eyes, walks past
  const sis = person(X, "sister");
  const stopAt = fenceSide ? Math.min(X.x1 - 4, X.ax(232)) : P.hot ? bx - 70 : bx - (at.narrow ? 62 : 72);
  place(X, sis, X.x1, X.y, -1, FR.blind);
  sis.carry = FR.blind;
  C.cycle(sis, FR.blind, 4, 620, -1);
  sis.cycle = 620;
  if (sis.sheets) C.swap(sis, sis.sheets[1]);
  await $(C.move(sis.el, [C.at(sis, sis.x, X.y), C.at(sis, stopAt, X.y)], (Math.abs(sis.x - stopAt) / (X.speed * 0.8)) * 1000));
  sis.x = stopAt;
  pose(X, sis, FR.blind, -1);
  await $(C.wait(900));
  // 4 four necks towards him, four beaks open
  G.forEach((a, i) => { pose(X, a, P.storm ? GF.lowCall : GF.call, fenceSide ? (a.x < boy.x ? 1 : -1) : 1); });
  G.forEach((a) => X.run.fx(a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0px)" }], { duration: 340, iterations: 4 }));
  await $(C.wait(1100));
  const turn = Math.sign(boy.x - sis.x) || 1;
  pose(X, sis, FR.stand, turn);
  await $(C.wait(2600));
  // 5 up he comes, very cross, and spreads his hands at them
  if (!fenceSide) {
    pose(X, boy, FR.stand, -1);
    await $(C.wait(500));
    await $(walk(X, boy, bx - (at.narrow ? 32 : 36), FR.spread));
  }
  pose(X, boy, FR.spread, -1);
  await $(C.wait(1200));
  G.forEach((a) => pose(X, a, GF.up, a.d));
  await $(C.wait(2800));
  // 6 she laughs, he laughs, and off he runs to hide better
  pose(X, sis, FR.laugh, turn);
  const jig = (a, ms) => X.run.fx(a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-4px)" }, { transform: "translateY(0px)" }], { duration: 300, iterations: ms / 300 });
  jig(sis, 2700);
  await $(C.wait(1000));
  pose(X, boy, FR.laugh, turn * -1);
  jig(boy, 1800);
  await $(C.wait(1900));
  G.forEach((a, i) => quiet(X, a, facing[i]));
  boy.speed = X.speed * 2.2;
  boy.cycle = 260;
  // away from her: past the barrel, or back along the fence behind the two geese there
  const to = fenceSide ? X.x0 : X.x1, ms = (Math.abs(to - boy.x) / boy.speed) * 1000;
  if (fenceSide) for (const a of [G[1], G[0], fenceC]) a.el.parentNode.appendChild(a.el);
  X.run.later(Math.max(0, ms - 350), () => { if (!C.halted) hide(X, boy, 350); });
  await $(walk(X, boy, to, FR.stand, boy.speed));
  await $(C.wait(700));
  await Promise.all([sis, ...G].map((a) => hide(X, a, 600)));
  return true;
}
// No card for the yard: in file along the bottom of the screen, stop, stretch, cackle, on.
async function file(X) {
  const { C, L, P } = X, y = L.y, w = innerWidth, gap = 44, G = [];
  for (let i = 0; i < 4; i++) { const a = goose(X, i); G.push(a); C.place(a, -30 - i * gap, y, 1); }
  const lead = Math.round(w * 0.62);
  const go = (to) => Promise.all(G.map((a, i) => walk(X, a, to - i * gap)));
  await $(go(lead).then((r) => r.every(Boolean)));
  await $(C.wait(500));
  call(X, G[0], 1);
  await $(C.wait(1200));
  for (let i = 1; i < 4; i++) { call(X, G[i], 1); await $(C.wait(600)); }
  await $(C.wait(1500));
  G.forEach((a) => quiet(X, a, 1));
  await shake(X, G);
  await $(go(w + 30 + 3 * gap).then((r) => r.every(Boolean)));
  return true;
}

// ---- the room's scenes
const onTable = (X, sp, name, u, f = 0, up = 0) => { // a thing standing on the table, its foot on the cloth
  const a = make(X, name, sp);
  X.C.place(a, X.tx(u), X.y - 14 - up, 1);
  X.C.pose(a, f, 1);
  a.el.style.opacity = "0";
  return a;
};
const show = (X, a, ms = 450) => fade(X, a.el, 0, 1, ms);
const move = (X, a, x, y, ms = 700) => { const p = X.C.move(a.el, [X.C.at(a, a.x, a.y), X.C.at(a, x, y)], ms, "ease-in-out"); a.x = x; a.y = y; return p; };
function grown(X, kind, name = kind) {
  const a = make(X, name, X.S[kind === "sister" ? "sisterIn" : kind], { speed: 46, cycle: 520, dress: (el) => LOOKS.dress(X.run, el, X.inside, { umbrella: null }) });
  return a;
}
// The boy on his chair, over the table's edge.
function seated(X, u, f = TF.sit) {
  const a = make(X, "boy", X.S.atTable);
  a.el.dataset.seat = "1";
  X.C.place(a, X.tx(u) + 6, X.y - 6, 1);
  X.C.pose(a, f, 1);
  a.el.style.opacity = "0";
  return a;
}
const tableCover = (X) => { const sp = X.S[X.at.narrow ? "tableNarrow" : "tableWide"], a = cover(X, sp, X.ax(X.at.tableX) + sp.w / 2, 0, "table"); return a; };
const platesOver = (X) => plateAt(X.at).map((p) => { const a = make(X, "plate", X.S.plate); X.C.place(a, X.tx(p) - 2 + a.w / 2, X.y - 8, 1); return a; });
// The people who sit at the table and the ladling: the soup of dusk.
async function soup(X) {
  const { C, S, at } = X, n = at.narrow;
  // slots from the table's left, px
  const gpU = n ? 74 : 46, boyU = n ? 26 : 80; // the table is laid for the sister, the grandfather and the boy
  const sis = n ? null : grown(X, "sister"), gp = grown(X, "grandpa"), mum = n ? null : grown(X, "mother");
  const table = tableCover(X), places = platesOver(X);
  const boy = seated(X, boyU);
  if (sis) place(X, sis, X.tx(14), X.y, 1, FR.stand);
  if (!n) place(X, gp, X.tx(gpU), X.y, 1, FR.stand);
  show(X, boy);
  await $(C.wait(700));
  // the one who ladles comes in at the door with the tureen
  const server = n ? gp : mum, doorX = X.ax(at.door) + 18, serveX = X.tx(n ? gpU : 134);
  const pot = make(X, "tureen", S.tureen);
  C.place(server, doorX, X.y, -1);
  C.place(pot, doorX - 14, X.y - 14, 1);
  server.el.parentNode.appendChild(table.el);
  for (const a of [...places, boy, pot]) a.el.parentNode.appendChild(a.el);
  pose(X, server, FR.carry, -1);
  show(X, server); show(X, pot);
  await $(C.wait(600));
  const ms = (Math.abs(doorX - serveX) / 40) * 1000;
  stride(X, server, FR.walkCarry, -1);
  await $(Promise.all([move(X, server, serveX, X.y, ms), move(X, pot, serveX - 14, X.y - 14, ms)]).then((r) => r.every(Boolean)));
  pose(X, server, FR.carry, -1);
  const potX = serveX - 24;
  await $(move(X, pot, potX, X.y - 14, 600));
  await $(C.wait(500));
  // ladled out: into each plate
  const soups = plateAt(at).map((p) => { const a = make(X, "soup", S.plate); C.place(a, X.tx(p) - 2 + a.w / 2, X.y - 8, 1); C.pose(a, 1, 1); a.el.style.opacity = "0"; return a; });
  C.pose(pot, 1, 1);
  const boySoup = soups[soups.length - 1], boyPlate = places[places.length - 1];
  for (const s of [boySoup, ...soups.slice(0, -1)]) {
    pose(X, server, FR.dip, -1); await $(C.wait(700));
    pose(X, server, FR.ladle, -1); await $(C.wait(500));
    await $(show(X, s, 500));
    await $(C.wait(300));
  }
  pose(X, server, FR.dip, -1);
  await $(C.wait(300));
  pose(X, server, FR.stand, -1);
  C.pose(pot, 0, 1);
  // he looks into his, then at his grandfather
  boy.el.parentNode.appendChild(boy.el);
  C.pose(boy, TF.plate, 1);
  await $(C.wait(2200));
  C.pose(boy, TF.gp, n ? -1 : 1);
  await $(C.wait(1500));
  // the grandfather tastes, waits, and shuts his eyes with pleasure
  const gd = n ? -1 : 1;
  pose(X, gp, FR.taste, gd);
  await $(C.wait(1300));
  pose(X, gp, FR.stand, gd);
  await $(C.wait(1200));
  pose(X, gp, FR.bliss, gd);
  C.move(gp.el, [C.at(gp, gp.x, X.y), C.at(gp, gp.x, X.y - 4), C.at(gp, gp.x, X.y)], 1100);
  await $(C.wait(2300));
  pose(X, gp, FR.stand, gd);
  // the very tip of the spoon, then a taste
  C.pose(boy, TF.dip, 1);
  await $(C.wait(2200));
  C.pose(boy, TF.taste, 1);
  await $(C.wait(1600));
  // and the plate held out for more
  boyPlate.el.style.opacity = "0"; // the plate, full, goes up in his hands
  C.pose(boy, TF.hold, 1);
  await $(move(X, boySoup, boy.x + 18, X.y - 24, 350));
  await $(C.wait(700));
  pose(X, server, FR.dip, -1); await $(C.wait(500));
  pose(X, server, FR.ladle, -1); await $(C.wait(900));
  await $(C.wait(1200));
  await Promise.all(C.actors.filter((a) => a !== table).map((a) => hide(X, a, 600)));
  return true;
}
// The roast is carried in, turned in the doorway, clapped, set down, and fork and knife held over it.
async function theRoast(X) {
  const { C, S, at } = X, n = at.narrow;
  const sis = n ? null : grown(X, "sister"), mum = n ? null : grown(X, "mother"), gp = grown(X, "grandpa");
  const table = tableCover(X), places = platesOver(X);
  const boy = seated(X, n ? 26 : 80);
  if (sis) { place(X, sis, X.tx(14), X.y, 1, FR.stand); place(X, mum, X.tx(46), X.y, 1, FR.stand); }
  show(X, boy);
  const midX = X.tx(n ? 68 : 122);
  const forkX = midX - 24, knifeX = midX + 24;
  const fork = onTable(X, S.fork, "fork", 0), knife = onTable(X, S.knife, "knife", 0);
  // they lie ready, flat, on the cloth
  for (const [t, x] of [[fork, forkX], [knife, knifeX]]) { C.place(t, x, X.y - 12 + 10, 1); t.el.sq.style.transformOrigin = "50% 50%"; t.el.sq.style.transform = "rotate(90deg)"; show(X, t); }
  await $(C.wait(800));
  const doorX = X.ax(at.door) + 18;
  const dish = make(X, "roast", S.roast);
  C.place(gp, doorX, X.y, -1);
  C.place(dish, doorX, X.y - 52, 1);
  for (const a of [table, ...places, boy, fork, knife, gp, dish]) a.el.parentNode.appendChild(a.el);
  // the grandfather stands in the doorway, in front of the frame, and turns with the dish held high
  pose(X, gp, FR.high, -1);
  show(X, gp); show(X, dish);
  await $(C.wait(1400));
  const people = [sis, mum].filter(Boolean);
  const clap = async (ms) => {
    for (let i = 0; i * 240 < ms; i++) {
      people.forEach((a) => pose(X, a, i % 2 ? FR.clapB : FR.clapA, 1));
      C.pose(boy, i % 2 ? TF.clapB : TF.clapA, 1);
      await $(C.wait(240));
    }
    return true;
  };
  const turning = (async () => {
    for (const [f, d] of [[FR.highFront, 1], [FR.high, 1], [FR.highFront, 1], [FR.high, -1], [FR.highFront, 1], [FR.high, -1]]) {
      pose(X, gp, f, d);
      if (!(await C.wait(700))) return;
    }
  })();
  await $(clap(4200));
  await turning;
  // behind the table's edge now: the cloth is drawn over his legs
  table.el.parentNode.appendChild(table.el);
  for (const a of [...places, boy, fork, knife, dish]) a.el.parentNode.appendChild(a.el);
  C.pose(boy, TF.sit, 1);
  people.forEach((a) => pose(X, a, FR.stand, 1));
  const ms = (Math.abs(doorX - midX) / 30) * 1000;
  stride(X, gp, FR.walkHigh, -1);
  await $(Promise.all([move(X, gp, midX, X.y, ms), move(X, dish, midX, X.y - 52, ms)]).then((r) => r.every(Boolean)));
  await $(C.wait(700));
  // set down in the middle
  pose(X, gp, FR.highFront, 1);
  await $(C.wait(400));
  for (const [f, up] of [[FR.hold1, 40], [FR.hold2, 28], [FR.hold3, 14]]) { // hands and dish come down together
    pose(X, gp, f, 1);
    C.place(dish, midX, X.y - up, 1);
    dish.x = midX; dish.y = X.y - up;
    await $(C.wait(260));
  }
  await $(C.wait(900)); // it stands, his hands still on it
  pose(X, gp, FR.stand, 1);
  await $(C.wait(800));
  // fork and knife taken up: they travel with the hands
  pose(X, gp, FR.reach, 1);
  await $(C.wait(400));
  pose(X, gp, FR.cer, 1);
  fork.el.sq.style.transform = ""; knife.el.sq.style.transform = "";
  await $(Promise.all([move(X, fork, midX - 14, X.y - 24, 600), move(X, knife, midX + 14, X.y - 24, 600)]).then((r) => r.every(Boolean)));
  await $(C.wait(1800));
  await $(Promise.all([move(X, fork, midX - 14, X.y - 30, 700), move(X, knife, midX + 14, X.y - 30, 700)]).then((r) => r.every(Boolean)));
  await $(C.wait(3800));
  await Promise.all(C.actors.filter((a) => a !== table).map((a) => hide(X, a, 600)));
  return true;
}
// The dish is gone: the apple cake comes, a little pale sauce, and the boy falls asleep over it.
async function theCake(X) {
  const { C, S, at } = X, n = at.narrow;
  const gp = grown(X, "grandpa"), mum = n ? null : grown(X, "mother"), sis = n ? null : grown(X, "sister");
  const table = tableCover(X), places = platesOver(X);
  const boyU = n ? 26 : 46, boy = seated(X, boyU);
  if (!n) { place(X, gp, X.tx(14), X.y, 1, FR.stand); place(X, mum, X.tx(82), X.y, 1, FR.stand); }
  show(X, boy);
  await $(C.wait(800));
  const doorX = X.ax(at.door) + 18, bearer = n ? gp : sis, pourer = n ? gp : mum, pd = n ? -1 : 1;
  const stopX = X.tx(n ? 82 : 146), cakeX = X.tx(n ? 60 : 118), jugX = X.tx(n ? 76 : 100);
  const tart = make(X, "cake", S.cake), sauce = make(X, "jug", S.jug);
  C.place(bearer, doorX, X.y, -1);
  C.place(tart, doorX - 14, X.y - 16, 1);
  C.place(sauce, n ? doorX + 4 : jugX, X.y - (n ? 16 : 12), pd);
  C.pose(sauce, 0, pd);
  pose(X, bearer, FR.carry, -1);
  show(X, bearer); show(X, tart); show(X, sauce);
  await $(C.wait(600));
  table.el.parentNode.appendChild(table.el);
  for (const a of [...places, boy, tart, sauce]) a.el.parentNode.appendChild(a.el);
  const ms = (Math.abs(doorX - stopX) / 36) * 1000;
  stride(X, bearer, FR.walkCarry, -1);
  await $(Promise.all([move(X, bearer, stopX, X.y, ms), move(X, tart, stopX - 14, X.y - 16, ms), n ? move(X, sauce, stopX + 4, X.y - 16, ms) : true]).then((r) => r.every(Boolean)));
  pose(X, bearer, FR.carry, -1);
  await $(move(X, tart, cakeX, X.y - 12, 700));
  if (n) await $(move(X, sauce, jugX, X.y - 12, 500));
  pose(X, bearer, FR.stand, -1);
  await $(C.wait(700));
  // the sauce: the jug comes up to the hand, is tipped over the cake and set down again
  pose(X, pourer, FR.reach, pd);
  await $(move(X, sauce, jugX, X.y - 26, 600));
  sauce.el.sq.style.transformOrigin = "50% 50%";
  const tip = `rotate(${60 * pd}deg)`;
  await $(C.move(sauce.el.sq, [{ transform: "rotate(0deg)" }, { transform: tip }], 500));
  sauce.el.sq.style.transform = tip;
  const pale = make(X, "sauce", S.stream);
  C.place(pale, jugX + 9 * pd, X.y - 18, 1);
  await $(show(X, pale, 250));
  await $(C.wait(1700));
  await $(hide(X, pale, 250));
  await $(C.move(sauce.el.sq, [{ transform: tip }, { transform: "rotate(0deg)" }], 400));
  sauce.el.sq.style.transform = "";
  await $(move(X, sauce, jugX, X.y - 12, 500));
  pose(X, pourer, FR.stand, pd);
  // a piece on his plate, taken from the cake and laid there by hand
  const piece = make(X, "slice", S.slice);
  const hold = (x, up) => { C.place(piece, x, X.y - up, 1); piece.x = x; piece.y = X.y - up; };
  pose(X, pourer, n ? FR.pass : FR.reach, pd);
  hold(n ? pourer.x - 22 : pourer.x + 26, n ? 32 : 24);
  piece.el.style.opacity = "0";
  piece.el.parentNode.appendChild(piece.el);
  await $(show(X, piece, 250));
  await $(C.wait(500));
  if (n) { // he steps up to the boy with it
    const at2 = X.tx(boyU) + 36, step = (Math.abs(pourer.x - at2) / 26) * 1000;
    pose(X, pourer, FR.pass, -1);
    await $(Promise.all([move(X, pourer, at2, X.y, step), move(X, piece, at2 - 22, X.y - 32, step)]).then((r) => r.every(Boolean)));
    await $(C.wait(300));
  } else { // she turns to him with it
    pose(X, pourer, FR.carry, -1);
    hold(pourer.x - 6, 24);
    await $(C.wait(400));
    pose(X, pourer, FR.reach, -1);
    hold(pourer.x - 24, 26);
    await $(C.wait(500));
  }
  pose(X, pourer, FR.lay, -1);
  hold(X.tx(boyU) + 12, 14);
  await $(C.wait(700));
  pose(X, pourer, FR.stand, -1);
  await $(C.wait(300));
  C.pose(boy, TF.eat, 1);
  boy.el.parentNode.appendChild(boy.el);
  for (let i = 0; i < 3; i++) {
    C.move(boy.el, [C.at(boy, boy.x, boy.y), C.at(boy, boy.x, boy.y + 3), C.at(boy, boy.x, boy.y)], 800);
    await $(C.wait(1100));
  }
  await $(C.wait(600));
  C.pose(boy, TF.sit, 1);
  await $(C.wait(700));
  C.pose(boy, TF.sleep, 1);
  X.run.fx(boy.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(2px)" }, { transform: "translateY(0px)" }], { duration: 2400, iterations: Infinity });
  await $(C.wait(5200));
  await Promise.all(C.actors.filter((a) => a !== table).map((a) => hide(X, a, 700)));
  return true;
}
// No card for the table: the grandfather carries the dish along the bottom, the boy behind him, nose first.
async function carried(X) {
  const { C, L, S } = X, y = L.y, w = innerWidth;
  const gp = person(X, "grandpa"), boy = person(X, "boy"), dish = make(X, "roast", S.roast);
  dish.el.parentNode.appendChild(dish.el);
  C.place(gp, -30, y, 1); C.place(dish, -30, y - 52, 1); C.place(boy, -66, y, 1);
  const ms = ((w + 120) / 44) * 1000;
  stride(X, boy, FR.walkNose, 1);
  stride(X, gp, FR.walkHigh, 1);
  await $(Promise.all([move(X, gp, w + 90, y, ms), move(X, dish, w + 90, y - 52, ms), move(X, boy, w + 54, y, ms)]).then((r) => r.every(Boolean)));
  return true;
}

// ---- one sequence
const YARD_SCENES = { sleep, flock, hide: hiding };
const ROOM_SCENES = { soup, goose: theRoast, cake: theCake };
async function martensafton(run, ctx) {
  const P = planOf(ctx);
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "maD", {}), k = smallHours(ctx) ? "small" : ctx.phase;
  const n = D.st[k] || 0, scene = sceneAt(ctx, n), indoor = !!ROOM_SCENES[scene], S = sprites();
  const stage = stageFor(run, indoor ? ROOM : YARD, P);
  const card = stage && stage.card;
  const L = card ? cardLeg(card, 1, 16) : edgeLeg(1, 40);
  return castPass(run, { legs: card ? [L] : null, cycle: 480 }, async (C) => {
    const look = LOOKS.of(ctx), X = { run, ctx, P, S, C, L, look, inside: LOOKS.of(ctx, { indoor: true }), at: stage && stage.s.at };
    if (card) {
      if (!(await C.wait(400))) return false;
      const s = stage.s;
      if (s.x0 == null) return false;
      const x0 = s.x0 + 16, x1 = s.x0 + s.w - 16;
      Object.assign(X, { x0, x1, y: s.y, ax: (v) => s.x0 + v, tx: (v) => s.x0 + s.at.tableX + v, spots: s.at.geese, x: (i) => s.x0 + s.at.geese[i] });
      X.speed = Math.max(42, Math.round((x1 - x0) / 9));
    } else Object.assign(X, { speed: Math.max(48, Math.round(innerWidth / 11)), y: L.y });
    diaryMark(D, k, n + 1);
    if (indoor) return card ? ROOM_SCENES[scene](X) : carried(X);
    if (!card) return file(X);
    if (scene === "hide") {
      const h = D.st["h" + k] || 0;
      diaryMark(D, "h" + k, h + 1);
      return hiding(X, h % 2 === 1 && X.at.fenceVariant);
    }
    return YARD_SCENES[scene](X);
  });
}

defineSeason({
  id: "martensafton-se",
  name: "Mårtensafton",
  since: "0.3.7",
  aka: ["Mårtensgås", "Mårten gås"],
  cultures: ["sweden"],
  region: "Skåne",
  date: DATE.fixed(11, 10),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: martensafton,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "a goose", select: '[data-sf-actor="goose"]' },
    decor: { name: "the barrel in the yard", id: "ma-yard", min: 1 },
  },
  internals: { ART, MA_PAL, GF, FR, TF, PEOPLE, GEESE, BOY_TABLE, sceneOf, sceneAt, planOf, stageOn, sprites },
});

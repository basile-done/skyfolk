// medeltidsveckan-se: Medeltidsveckan on Gotland, eight days from the Sunday on or after 2 August (two knights ride at each other with blunt lances before a stretch of town wall, an archer shoots at straw, a stall and visitors in medieval dress)
//
// Sport only: blunt lances, nobody falls, nobody wins; no device of any house,
// no torch, no umbrella. Dawn: the stall goes up. Morning: market and archery
// in turn. Afternoon: joust, market, archery. Dusk: joust and market. Night and
// small hours: an old man lays his hand on the wall. A storm pauses the joust;
// without a card wide enough the blue knight rides along the bottom edge.

// ---- art
const MV_PAL = {
  ...PAL,
  G: "#8b919a", H: "#5f656e", I: "#cdd2d8", // mail and helmets
  B: "#2f62b0", C: "#1f4478", E: "#3f8a4a", F: "#2a5e33", // the knights' blue and green
  h: "#8a5a34", i: "#5f3c22", j: "#b9bcc2", q: "#83868d", m: "#33241a", // horses, mane
  J: "#c6c0b2", K: "#9b958a", L: "#dcd7ca", // stone
  M: "#5f7a3a", N: "#43592a", O: "#8f4530", P: "#6b3222", // moss green, red-brown
  Q: "#c9912f", R: "#c2461f", T: "#4a78a0", U: "#2f8a86", V: "#4d5b3a", // ochre, plait, boy's tunic, boy's hood, hose
  W: "#e4d9bb", X: "#c2b48f", Y: "#9a6a3a", Z: "#6d4626", // undyed cloth, wood
  1: "#8d5a3b", 2: "#dfa63c", 3: "#7a2f2a", // brown skin, straw
  4: "#6e5a3c", 5: "#8a744c", // oiled cloth
  6: "#c8743c", 7: "#9c5328", 8: "#8fb8e0", // clay, water
  9: "#8595aa", // snow's edge
};
const grey = (rows) => rows.map((r) => (typeof r === "string" ? r : r.join("")));
const blit = (g, rows, ox, oy) => rows.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") px(g, ox + x, oy + y, c); }));
// an overlay drawn on a body's own grid, placed on its outlined grid
function over(w, h, draw) {
  const g = grid(w, h);
  draw(g);
  return grey(stamp(blank(w + 2, h + 2), grey(g), 1, 1));
}
// a filled polygon on grid g
function poly(g, pts, ch) {
  const ys = pts.map((p) => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys);
  for (let y = y0; y <= y1; y++) {
    const xs = [];
    pts.forEach(([ax, ay], i) => {
      const [bx, by] = pts[(i + 1) % pts.length];
      if (ay !== by && y >= Math.min(ay, by) && y < Math.max(ay, by)) xs.push(ax + ((y - ay) / (by - ay)) * (bx - ax));
      else if (ay === by && y === ay) hl(g, Math.min(ax, bx), Math.max(ax, bx), y, ch);
    });
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) hl(g, Math.round(xs[i]), Math.round(xs[i + 1]), y, ch);
  }
}
const thick = (g, x0, y0, x1, y1, ch) => { line(g, x0, y0, x1, y1, ch); if (Math.abs(x1 - x0) >= Math.abs(y1 - y0)) line(g, x0, y0 + 1, x1, y1 + 1, ch); else line(g, x0 + 1, y0, x1 + 1, y1, ch); };
const box = (g, x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); };

// ---- people: 26 × 21, facing right, feet on the last row
// Arm poses: [front hand, back hand] as [x, y] (adult rows), from the shoulders.
const ARMS = {
  down: [[16, 14], [9, 14]], fwd: [[20, 11], [9, 14]], clapA: [[21, 8], [19, 13]], clapB: [[19, 10], [19, 11]], up: [[21, 4], [9, 14]],
  drink: [[16, 7], [9, 14]], out: [[23, 10], [3, 10]], polishA: [[19, 12], [16, 11]], polishB: [[16, 13], [16, 11]], knight: [[21, 0], [9, 14]], both: [[23, 11], [21, 13]],
};
// frames: 0–3 walk, 4, 5 standing, 6 stand, 7 holding out, 8, 9 clapping, 10 arm up, 11 drinking, 12 arms out, 13, 14 polishing,
// 15 the knight's pose, 16, 17 walking blind, 18 both hands out
const POSES = [["down", 0], ["down", 1], ["down", 2], ["down", 1], ["down", -1], ["down", -1], ["down", -1], ["fwd", -1], ["clapA", -1], ["clapB", -1],
  ["up", -1], ["drink", -1], ["out", -1], ["polishA", -1], ["polishB", -1], ["knight", -1], ["out", 0], ["out", 2], ["both", -1]];
function figure(o, pose, legs) {
  const g = grid(26, 21), kid = !!o.kid, dy = kid ? 5 : 0, sk = o.skin || "s";
  const sy = kid ? 13 : 9, waist = kid ? 16 : 13, long = !!o.long;
  const stride = legs === 0 ? 2 : legs === 2 ? -2 : 0;
  if (o.cloak) { poly(g, [[11, sy - 1], [13, sy - 1], [11, 19], [6, 19]], o.cloak); line(g, 7, 18, 10, sy, o.cloak2); }
  // legs and feet
  if (!long) {
    const top = kid ? 17 : 15;
    for (const [x, s] of [[11, -stride], [14, stride]]) { thick(g, x, top, x + Math.round(s / 2), 19, o.legs); hl(g, x + Math.round(s / 2), x + Math.round(s / 2) + 2, 20, "a"); }
  } else {
    hl(g, 10 - stride, 12 - stride, 20, "a"); hl(g, 14 + stride, 16 + stride, 20, "a");
  }
  // the garment
  const hem = long ? 19 : kid ? 17 : 16;
  poly(g, [[11, sy], [15, sy], [16, waist], [long ? 17 : 16, hem], [long ? 9 : 10, hem], [10, waist]], o.top);
  line(g, long ? 9 : 10, hem, long ? 17 : 16, hem, o.shade || o.top);
  if (o.belly) { poly(g, [[14, 11], [17, 12], [18, 13], [17, 15], [14, 15]], o.top); }
  if (o.belt) hl(g, 10, o.belly ? 18 : 16, waist, o.belt);
  if (o.mail) { for (let y = sy; y <= hem; y++) for (let x = 9; x <= 17; x++) if (g[y][x] === o.top && (y > 14 || x < 11 || x > 14)) g[y][x] = (x + y) % 2 ? "G" : "H"; }
  // the head
  const fx = 0;
  box(g, 12 + fx, 3 + dy, 16 + fx, 7 + dy, sk); px(g, 17 + fx, 5 + dy, sk);
  if (o.hair) { box(g, 11, 1 + dy, 15, 2 + dy, o.hair); box(g, 10, 2 + dy, 11, 6 + dy, o.hair); hl(g, 12, 16, 2 + dy, o.hair); }
  if (o.plait) { thick(g, 10, 6, 8, 14, "R"); px(g, 8, 10, "O"); px(g, 9, 12, "O"); px(g, 8, 16, "R"); }
  if (o.coif) { box(g, 11, 1 + dy, 16, 2 + dy, "W"); box(g, 10, 2 + dy, 12, 6 + dy, "W"); line(g, 12, 7 + dy, 14, 8 + dy, "X"); hl(g, 11, 15, 1 + dy, "W"); }
  if (o.helmet) { hl(g, 12, 15, 0, "I"); box(g, 11, 1, 16, 2, "G"); hl(g, 10, 17, 3, "H"); px(g, 12, 1, "I"); px(g, 13, 1, "I"); box(g, 10, 4, 11, 8, "G"); hl(g, 11, 15, 8, "H"); px(g, 11, 5, "H"); px(g, 10, 7, "H"); }
  const hooded = o.hood && o.up;
  if (hooded && o.up !== "low") {
    poly(g, [[12, dy], [15, dy], [17, 2 + dy], [11, 2 + dy]], o.hood); box(g, 10, 2 + dy, 11, 7 + dy, o.hood); hl(g, 11, 17, 2 + dy, o.hood); px(g, 9, 2 + dy, o.hood); px(g, 8, 3 + dy, o.hood);
    px(g, 17, 3 + dy, o.hood); poly(g, [[10, 8 + dy], [16, 8 + dy], [17, 10 + dy], [9, 10 + dy]], o.hood); hl(g, 12, 16, 8 + dy, o.hood);
  }
  if (!(o.up === "low")) {
    px(g, 13 + fx, 4 + dy, "k"); px(g, 15 + fx, 4 + dy, "k"); px(g, 14 + fx, 6 + dy, "d"); px(g, 15 + fx, 6 + dy, "d");
    if (o.wink) { px(g, 13, 4 + dy, sk); px(g, 12, 3 + dy, "k"); px(g, 12, 4 + dy, "k"); hl(g, 14, 15, 4 + dy, "k"); px(g, 15, 7 + dy, "r"); px(g, 16, 7 + dy, "r"); }
  }
  // a flat cap
  if (o.cap) { hl(g, 12, 16, 1 + dy, o.cap); hl(g, 11, 17, 2 + dy, o.cap); px(g, 18, 2 + dy, o.cap); box(g, 10, 3 + dy, 11, 5 + dy, "j"); }
  if (o.beard) { hl(g, 12, 16, 7 + dy, "j"); hl(g, 12, 14, 8 + dy, "j"); px(g, 12, 6 + dy, "j"); px(g, 16, 6 + dy, "j"); }
  if (o.hood && !o.up) { poly(g, [[9, sy - 1], [12, sy - 1], [13, sy + 1], [8, sy + 1]], o.hood); hl(g, 10, 15, sy, o.hood); }
  // the hood pulled down to the chin: a whole hood, its tip behind, no face
  if (o.up === "low") {
    poly(g, [[12, 3], [16, 3], [18, 6], [18, 12], [19, 14], [8, 14], [9, 11], [9, 6]], o.hood);
    px(g, 8, 6, o.hood); px(g, 7, 7, o.hood); px(g, 6, 8, o.hood); line(g, 9, 13, 18, 13, o.hood2); line(g, 16, 5, 16, 11, o.hood2);
  }
  // arms: the back one first, then the front
  const [f, b] = ARMS[pose];
  const arm = (sx, hx, hy) => {
    const y0 = sy + (kid ? 0 : 1), y1 = kid ? Math.round(hy * 0.6 + 7) : hy;
    thick(g, sx, y0, hx, y1, o.sleeve || o.top);
    box(g, hx, y1, hx + 1, y1 + 1, sk);
  };
  if (!o.noBack && !(o.mitten && pose === "down")) arm(10, b[0], b[1]);
  if (!o.noFront) arm(14, f[0], f[1]);
  return grey(g);
}
const people = (o) => POSES.map(([p, l]) => figure(o, p, l));
const WHO = {
  woman: { long: true, top: "M", shade: "N", cloak: "N", cloak2: "M", hood: "N", hair: "a" },
  // the old man: a townsman in a short red-brown tunic, hose and a flat cap
  elder: { top: "O", shade: "P", belt: "a", legs: "V", beard: true, cap: "Z" },
  host: { skin: "1", top: "Q", shade: "Y", belt: "a", belly: true, legs: "Z", coif: true, hood: "Y" },
  boy: { kid: true, top: "T", shade: "u", belt: "a", legs: "V", hair: "l", hood: "U", hood2: "u" },
};
const sheets = {
  woman: people(WHO.woman), womanUp: people({ ...WHO.woman, up: true }),
  elder: people(WHO.elder), elderUp: people({ ...WHO.elder, cap: null, hood: "V", up: true }),
  host: people({ ...WHO.host, hood: null }), hostUp: people({ ...WHO.host, coif: false, up: true }),
  boy: people({ ...WHO.boy, hood: null }), boyHood: people({ ...WHO.boy, up: true }), boyLow: people({ ...WHO.boy, up: "low" }),
};

// ---- the archer: 30 × 23 (the bow is as tall as she is)
// frames 0–3 walk, 4, 5, 6 standing, 7 drawn, 8 loosed, 9 one eye shut and her tongue out (before she draws), 10 pulling, 11 a foot on the stand,
// 12 pulling high, 13 pulling low, 14 putting an arrow in the quiver at her hip
function archerFrame(kind, legs, up) {
  const o = { top: "E", shade: "F", belt: "a", legs: "Z", hood: "V", plait: !up, hair: "R", up, mitten: false, wink: kind === "face" };
  const base = figure(o, "down", legs);
  const g = grid(30, 23);
  blit(g, base, 0, 2);
  // the arms of figure() are painted over by the pose's own
  const Y = 2, sk = "s";
  const clearArms = () => { for (let y = 9 + Y; y < 18 + Y; y++) for (const x of [8, 9, 10, 16, 17]) if (g[y][x] === sk || g[y][x] === "E") g[y][x] = "."; poly(g, [[11, 9 + Y], [15, 9 + Y], [16, 13 + Y], [16, 16 + Y], [10, 16 + Y], [10, 13 + Y]], "E"); hl(g, 10, 16, 13 + Y, "a"); hl(g, 10, 16, 16 + Y, "F"); };
  clearArms();
  const bow = (x, mid) => { for (let y = 1; y <= 21; y++) { const k = Math.abs(y - mid) / 10; px(g, x + Math.round(2 - k * k * 3), y, "Y"); px(g, x + Math.round(1 - k * k * 3), y, "Z"); } };
  const hand = (x, y) => box(g, x, y, x + 1, y + 1, sk);
  const arm = (x0, y0, x1, y1) => { thick(g, x0, y0, x1, y1, "E"); hand(x1, y1); };
  if (kind === "draw" || kind === "loose") {
    const pull = kind === "loose" ? [6, 9] : [12, 10];
    bow(21, 11); line(g, 21, 2, kind === "loose" ? 21 : pull[0] + 1, kind === "loose" ? 11 : pull[1], "j"); line(g, 21, 20, kind === "loose" ? 21 : pull[0] + 1, kind === "loose" ? 12 : pull[1] + 1, "j");
    if (kind !== "loose") { line(g, pull[0], pull[1], 26, 10, "a"); box(g, 26, 9, 27, 10, "H"); px(g, pull[0] - 1, pull[1] - 1, "n"); }
    arm(14, 11, 22, 11); arm(11, 12, pull[0], pull[1]);
  } else if (kind === "pull" || kind === "high" || kind === "low" || kind === "foot") {
    bow(6, 13); hand(7, 13); arm(11, 11, 8, 13);
    if (kind === "foot") { thick(g, 14, 17, 19, 15, "Z"); thick(g, 19, 15, 24, 17, "Z"); box(g, 24, 16, 26, 18, "a"); }
    arm(14, 11, 23, kind === "high" ? 4 : kind === "low" ? 13 : 10);
  } else if (kind === "stow") {
    bow(6, 13); hand(7, 13); arm(11, 11, 8, 13); arm(15, 11, 13, 14);
  } else {
    bow(19, 12); arm(14, 11, 19, 13); arm(10, 11, 9, 16);
  }
  return grey(g);
}
const archerSheet = (up) => [["walk", 0], ["walk", 1], ["walk", 2], ["walk", 1], ["walk", -1], ["walk", -1], ["walk", -1],
  ["draw", 0], ["loose", 0], ["face", 0], ["pull", -1], ["foot", -1], ["high", -1], ["low", -1], ["stow", -1]].map(([k, l]) => archerFrame(k, l, up));

// ---- the horses and the riders: 64 × 54, facing right, hooves on the last row
// frames 0–3 walk, 4 stand, 5 seen from the front (turning), 6 stand, 7 lance dipped, 8–11 canter with the lance level,
// 12 lance level, 13, 14 lance swinging up, 15 lance lifted in greeting, 16 looking down, 17 drinking, 18 reaching for a hand
const HORSES = {
  // the brown one stout with thick legs, the grey one slim
  blue: { coat: "h", shade: "i", rx: 15, ry: 8, fat: 1, drop: 47, cloth: "B", hem: "C" },
  green: { coat: "j", shade: "q", rx: 13, ry: 5, fat: 0, drop: 45, cloth: "E", hem: "F" },
};
const LEGS = {
  stand: [[15, 0, 0], [19, 0, 0], [30, 0, 0], [34, 0, 0]],
  w0: [[15, -3, 0], [19, 3, 2], [30, 3, 2], [34, -2, 0]], w1: [[15, -1, 0], [19, 0, 0], [30, 0, 0], [34, 0, 0]],
  w2: [[15, 3, 2], [19, -3, 0], [30, -2, 0], [34, 3, 2]], w3: [[15, 0, 0], [19, -1, 0], [30, 0, 0], [34, 0, 0]],
  c0: [[15, -8, 3], [19, -5, 1], [30, 7, 2], [34, 10, 4]], c1: [[15, -3, 0], [19, 2, 2], [30, 4, 0], [34, 8, 3]],
  c2: [[15, 6, 4], [19, 8, 2], [30, -5, 3], [34, -3, 5]], c3: [[15, -2, 0], [19, -6, 0], [30, -3, 4], [34, 4, 5]],
};
const HEADS = {
  up: { neck: [[29, 37], [37, 28], [43, 30], [36, 44]], head: [[37, 27], [43, 27], [50, 34], [47, 37], [40, 33]], eye: [42, 30], nose: [48, 34], ear: [38, 24] },
  down: { neck: [[29, 37], [39, 34], [44, 40], [34, 45]], head: [[39, 33], [44, 33], [50, 42], [46, 45], [41, 40]], eye: [43, 37], nose: [48, 42], ear: [39, 30] },
  drink: { neck: [[29, 37], [40, 39], [46, 45], [34, 45]], head: [[40, 39], [45, 39], [50, 48], [46, 50], [42, 45]], eye: [44, 42], nose: [47, 47], ear: [40, 36] },
  // on foot: held high over his shoulder, and stretched out past him to a hand
  high: { neck: [[29, 37], [36, 23], [43, 25], [36, 44]], head: [[36, 20], [42, 20], [52, 29], [49, 32], [39, 27]], eye: [41, 23], nose: [50, 29], ear: [37, 17] },
  reach: { neck: [[29, 37], [53, 35], [55, 42], [35, 46]], head: [[52, 35], [57, 35], [63, 45], [59, 48], [52, 42]], eye: [56, 38], nose: [61, 44], ear: [52, 32] },
};
function horse(g, H, legs, head, bob) {
  const c = H.coat, s = H.shade, hd = HEADS[head];
  for (const [i, [x, d, lift]] of LEGS[legs].entries()) {
    const col = i === 0 || i === 2 ? s : c, kx = x + Math.round(d / 2), ky = 48 + bob;
    for (let k = 0; k <= H.fat; k++) { thick(g, x + k, 42 + bob, kx + k, ky, col); thick(g, kx + k, ky, x + d + k, 52 - lift, col); }
    hl(g, x + d, x + d + 2 + H.fat, 53 - lift, "m");
  }
  thick(g, 12, 37 + bob, 8, 41 + bob, "m"); thick(g, 8, 41 + bob, 8, 48 + bob, "m"); line(g, 10, 40 + bob, 10, 46 + bob, "m");
  for (let y = -H.ry; y <= H.ry; y++) { const w = Math.round(H.rx * Math.sqrt(Math.max(0, 1 - (y * y) / ((H.ry + 0.5) ** 2)))); hl(g, 24 - w, 24 + w, 41 + y + bob, c); }
  poly(g, hd.neck.map(([x, y]) => [x, y + bob]), c);
  if (H.fat) poly(g, hd.neck.map(([x, y], i) => [i > 1 ? x + 4 : x, y + bob + (i > 1 ? 1 : 0)]), c);
  line(g, hd.neck[0][0], hd.neck[0][1] + bob - 1, hd.neck[1][0], hd.neck[1][1] + bob - 1, "m"); line(g, hd.neck[0][0] + 1, hd.neck[0][1] + bob - 2, hd.neck[1][0], hd.neck[1][1] + bob - 2, "m");
  poly(g, hd.head.map(([x, y]) => [x, y + bob]), c);
  const [ex, ey] = hd.ear; thick(g, ex, ey + bob, ex + 1, ey + 2 + bob, c); line(g, ex + 4, ey + 1 + bob, ex + 4, ey + 2 + bob, s);
  px(g, hd.eye[0], hd.eye[1] + bob, "k"); px(g, hd.eye[0] - 1, hd.eye[1] + bob, "k"); px(g, hd.nose[0], hd.nose[1] + bob, "m");
  line(g, hd.head[4][0] + 1, hd.head[4][1] + bob, hd.head[2][0] - 1, hd.head[2][1] + bob + 1, s);
}
// the plain cloth: over the back and sides, hung to the knees
function cloth(g, H, bob, a = H.cloth, b = H.hem, hem = H.drop) {
  poly(g, [[14, 36 + bob], [31, 36 + bob], [35, 41 + bob], [34, hem + bob], [12, hem + bob], [11, 40 + bob]], a);
  hl(g, 12, 34, hem + bob, b); hl(g, 12, 34, hem - 1 + bob, b);
}
const LANCES = { up: [[32, 40], [32, 2], [32, 31]], slant: [[27, 35], [52, 11], [31, 31]], level: [[18, 31], [59, 31], [31, 31]], dip: [[24, 27], [56, 45], [30, 30]], swing1: [[22, 34], [55, 16], [30, 30]], swing2: [[26, 39], [46, 4], [32, 29]], hail: [[32, 36], [32, 3], [32, 27]] };
function lance(g, H, key) {
  const [[x0, y0], [x1, y1]] = LANCES[key], len = Math.hypot(x1 - x0, y1 - y0), n = Math.ceil(len);
  const flat = Math.abs(x1 - x0) >= Math.abs(y1 - y0);
  for (let i = 0; i <= n; i++) {
    const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n), ch = Math.floor(i / 4) % 2 ? "n" : H.cloth;
    px(g, x, y, ch); px(g, flat ? x : x + 1, flat ? y + 1 : y, ch);
  }
  // the round blunt end
  box(g, x1 - 1, y1 - 2, x1 + 2, y1 + 1, H.hem); px(g, x1 - 1, y1 - 2, "."); px(g, x1 + 2, y1 - 2, "."); px(g, x1 - 1, y1 + 1, "."); px(g, x1 + 2, y1 + 1, ".");
}
function shield(g, H, x, y) {
  poly(g, [[x - 1, y - 1], [x + 8, y - 1], [x + 8, y + 5], [x + 4, y + 10], [x + 3, y + 10], [x - 1, y + 5]], "k");
  poly(g, [[x, y], [x + 7, y], [x + 7, y + 4], [x + 4, y + 8], [x + 3, y + 8], [x, y + 4]], H.hem);
  box(g, x, y + 2, x + 7, y + 4, "n");
}
// a knight's head, the helmet open at the face
function helm(g, x, y) {
  hl(g, x + 2, x + 5, y, "I"); box(g, x + 1, y + 1, x + 6, y + 3, "G"); hl(g, x, x + 7, y + 4, "H"); px(g, x + 2, y + 1, "I"); px(g, x + 3, y + 1, "I"); px(g, x + 2, y + 2, "I");
  box(g, x + 2, y + 5, x + 6, y + 8, "s"); px(g, x + 7, y + 6, "s");
  box(g, x + 1, y + 5, x + 1, y + 10, "G"); px(g, x + 1, y + 7, "H"); px(g, x + 1, y + 9, "H"); hl(g, x + 2, x + 5, y + 9, "G"); hl(g, x + 2, x + 5, y + 10, "H");
  px(g, x + 3, y + 6, "k"); px(g, x + 5, y + 6, "k"); px(g, x + 4, y + 8, "d"); px(g, x + 5, y + 8, "d");
}
const KNIGHT_FRAMES = [["w0", "up", "up", 0], ["w1", "up", "up", 0], ["w2", "up", "up", 0], ["w3", "up", "up", 0], ["stand", "up", "up", 0], ["front", "up", "up", 0],
  ["stand", "up", "up", 0], ["stand", "up", "dip", 0], ["c0", "up", "level", 1], ["c1", "up", "level", 0], ["c2", "up", "level", -1], ["c3", "up", "level", 0],
  ["stand", "up", "level", 0], ["c1", "up", "swing1", 0], ["c3", "up", "swing2", 0], ["stand", "up", "hail", 0], ["stand", "down", "up", 0], ["stand", "drink", "up", 0], ["stand", "down", "up", 0],
  // 19, 20: the lance on its way up from the dip, standing
  ["stand", "up", "swing1", 0], ["stand", "up", "swing2", 0]];
function mounted(who, [legs, head, lk, bob], slant) {
  const H = HORSES[who], g = grid(64, 54), pose = slant && (lk === "up" || lk === "hail") ? "slant" : lk;
  if (legs === "front") {
    lance(g, H, pose);
    for (const x of [24, 28, 35, 39]) { for (let k = 0; k <= H.fat; k++) thick(g, x + k, 43, x + k, 51, x === 28 || x === 35 ? H.coat : H.shade); hl(g, x, x + 1 + H.fat, 53, "m"); hl(g, x, x + 1 + H.fat, 52, "m"); }
    const o = H.fat ? 2 : -1; // the stout one is wider from the front too
    poly(g, [[25 - o, 34], [38 + o, 34], [42 + o, 40], [40 + o, 47], [23 - o, 47], [21 - o, 40]], H.cloth); hl(g, 23 - o, 40 + o, 47, H.hem); hl(g, 23 - o, 40 + o, 46, H.hem);
    box(g, 26, 26, 37, 36, "G"); box(g, 28, 26, 35, 36, H.cloth); helm(g, 27, 15); shield(g, H, 20, 27);
    thick(g, 36, 28, 32 + 6, 31, "G"); box(g, 38, 31, 39, 32, "s");
    poly(g, [[28, 31], [35, 31], [36, 36], [33, 46], [30, 46], [27, 36]], H.coat); box(g, 30, 33, 33, 45, H.coat); hl(g, 30, 33, 45, H.shade); hl(g, 30, 33, 46, H.shade);
    thick(g, 28, 28, 29, 31, H.coat); thick(g, 34, 28, 33, 31, H.coat); box(g, 31, 30, 32, 35, "m"); px(g, 28, 35, "k"); px(g, 35, 35, "k"); px(g, 30, 44, "m"); px(g, 33, 44, "m");
    return grey(g);
  }
  horse(g, H, legs, head, bob);
  cloth(g, H, bob);
  lance(g, H, pose);
  const [, , grip] = LANCES[pose];
  // the rider: body, coat, leg, head, shield, and the lance hand in front
  poly(g, [[21, 26 + bob], [28, 26 + bob], [29, 37 + bob], [20, 37 + bob]], "G");
  poly(g, [[22, 27 + bob], [27, 27 + bob], [28, 36 + bob], [21, 36 + bob]], H.cloth); hl(g, 21, 28, 33 + bob, "a");
  thick(g, 23, 37 + bob, 29, 40 + bob, "H"); thick(g, 29, 40 + bob, 28, 47 + bob, "G"); box(g, 28, 48 + bob, 31, 48 + bob, "a");
  helm(g, 20, 16 + bob);
  thick(g, 24, 28 + bob, grip[0] - 1, grip[1] + bob, "G");
  shield(g, H, 21, 26 + bob);
  box(g, grip[0], grip[1] + bob, grip[0] + 1, grip[1] + 1 + bob, "s");
  return grey(g);
}
const knightSheet = (who, slant) => KNIGHT_FRAMES.map((f) => mounted(who, f, slant));
// The knight on foot beside his horse: 0–3 leading it (his lance upright in the other hand), 6 standing so,
// 7 the lance dipped, 12 an arm round its neck with the lance on the ground, 18 the same, the horse reaching for a hand
const FOOT_FRAMES = [["w0", "high", "lead"], ["w1", "high", "lead"], ["w2", "high", "lead"], ["w3", "high", "lead"], ["stand", "high", "lead"], ["stand", "high", "lead"], ["stand", "high", "lead"], ["stand", "high", "dip"],
  ...Array.from({ length: 4 }, () => ["stand", "high", "lead"]), ["stand", "high", "rest"], ...Array.from({ length: 5 }, () => ["stand", "high", "rest"]), ["stand", "reach", "rest"]];
const FOOT_AT = 34; // where the man stands on the frame
function onFoot(who, [legs, head, mode]) {
  const H = HORSES[who], g = grid(64, 54), at = FOOT_AT, sy = 43;
  horse(g, H, legs, head, 0);
  // the cloth ends behind him, so that he stands before the bare chest
  cloth(g, H, 0);
  for (let y = 34; y <= 48; y++) for (let x = 31; x < 48; x++) if (g[y][x] === H.cloth || g[y][x] === H.hem) g[y][x] = x < 39 && y > 36 && y < 46 ? H.coat : ".";
  const man = figure({ top: H.cloth, shade: H.hem, belt: "a", legs: "H", mail: true, helmet: true, sleeve: "G", noBack: true, noFront: mode !== "rest" }, "down", legs === "w0" ? 0 : legs === "w2" ? 2 : -1);
  // his shield is hung on the saddle while he is on foot
  shield(g, H, 19, 36);
  blit(g, man, at, 33);
  if (mode === "rest") {
    // the arm on the horse's side up from the shoulder and round its neck, clear of the head
    thick(g, at + 10, sy, at + 5, 40, H.hem); thick(g, at + 5, 40, at + 2, 34, H.hem); box(g, at, 32, at + 1, 33, "s");
  } else {
    thick(g, at + 10, sy, at + 6, 40, "G"); box(g, at + 4, 39, at + 5, 40, "s"); line(g, 48, 31, at + 4, 39, "a"); // the bridle
    const from = [at + 19, 52], to = mode === "dip" ? [63, 35] : [at + 19, 10], a = mode === "dip" ? [at + 17, 45] : from;
    thick(g, at + 14, sy, at + 18, 45, "G");
    for (let i = 0; i <= 40; i++) { const x = Math.round(a[0] + ((to[0] - a[0]) * i) / 40), y = Math.round(a[1] + ((to[1] - a[1]) * i) / 40), ch = Math.floor(i / 5) % 2 ? "n" : H.cloth; px(g, x, y, ch); px(g, x + 1, y, ch); }
    box(g, to[0] - 1, to[1] - 2, to[0] + 2, to[1], H.hem); box(g, at + 18, 45, at + 19, 46, "s");
  }
  return grey(g);
}
// snow on his helmet and the horse's ears and back
function footSnow([, head, mode]) {
  return over(64, 54, (g) => {
    const cap = (x0, x1, y) => { hl(g, x0, x1, y, "n"); hl(g, x0 - 1, x1 + 1, y + 1, "n"); hl(g, x0, x1, y - 1, "9"); px(g, x0 - 2, y + 1, "9"); px(g, x1 + 2, y + 1, "9"); };
    const at = FOOT_AT, [ex, ey] = HEADS[head].ear;
    cap(at + 12, at + 15, 32); cap(14, 17, 35); cap(ex + 1, ex + 3, ey + 3);
  });
}
// The lance on the ground, a picture of its own.
function lying(who) {
  const H = HORSES[who], g = grid(46, 5);
  for (let x = 0; x < 43; x++) box(g, x, 2, x, 3, Math.floor(x / 4) % 2 ? "n" : H.cloth);
  box(g, 42, 1, 45, 4, H.hem); px(g, 42, 1, "."); px(g, 45, 1, "."); px(g, 42, 4, "."); px(g, 45, 4, ".");
  return grey(g);
}
const footSheet = (who) => FOOT_FRAMES.map((f) => onFoot(who, f));

// ---- the weather's overlays on the riders (same grid, no outline)
// white with a blue-grey edge on helmet, mane and rump
function riderSnow(who, [legs, head, , bob]) {
  return over(64, 54, (g) => {
    const cap = (x0, x1, y) => { hl(g, x0, x1, y, "n"); hl(g, x0 - 1, x1 + 1, y + 1, "n"); hl(g, x0, x1, y - 1, "9"); px(g, x0 - 2, y + 1, "9"); px(g, x1 + 2, y + 1, "9"); };
    if (legs === "front") cap(30, 33, 15);
    else { cap(23, 26, 16 + bob); cap(14, 17, 35 + bob); const [ex, ey] = HEADS[head].ear; cap(ex + 1, ex + 3, ey + 3 + bob); }
  });
}
// oiled cloth over the horse's back, under the rider
function riderRain(who, [legs, , , bob]) {
  return over(64, 54, (g) => {
    if (legs === "front") return;
    const H = HORSES[who], base = mounted(who, [legs, "up", "up", bob], false), o = grid(64, 54);
    cloth(o, H, bob, "4", "5", 43);
    o.forEach((r, y) => r.forEach((c, x) => { if (c !== "." && (base[y][x] === H.cloth || base[y][x] === H.hem) && (x < 20 || x > 31 || y > 37 + bob)) g[y][x] = y % 4 === 0 && x % 3 ? "5" : c; }));
  });
}
// the cloth's hem and the coat blown to one side (back: to the left of a rider facing right)
function riderWind(who, [legs, , , bob], back) {
  const H = HORSES[who];
  return over(64, 54, (g) => {
    if (legs === "front") return;
    if (back) { poly(g, [[13, 42 + bob], [13, 48 + bob], [2, 43 + bob], [5, 41 + bob]], H.cloth); line(g, 3, 43 + bob, 13, 48 + bob, H.hem); poly(g, [[21, 34 + bob], [21, 38 + bob], [14, 33 + bob]], H.cloth); }
    else { poly(g, [[35, 42 + bob], [35, 48 + bob], [46, 43 + bob], [43, 41 + bob]], H.cloth); line(g, 45, 43 + bob, 35, 48 + bob, H.hem); }
  });
}

// ---- cloth blown, for the people: a fold of the garment's colour at one side
function flap(o, back) {
  return POSES.map(() => over(26, 21, (g) => {
    const y = o.kid ? 14 : 11;
    if (back) { poly(g, [[10, y], [10, 18], [2, y + 3], [4, y]], o.cloak || o.top); line(g, 3, y + 3, 10, 18, o.shade); }
    else { poly(g, [[16, y], [16, 18], [24, y + 3], [22, y]], o.cloak || o.top); line(g, 23, y + 3, 16, 18, o.shade); }
  }));
}

// ---- things
// The tower: 26 x 54, drawn half see-through (TOWER_TINT).
function towerRows(snow) {
  const g = grid(26, 54);
  for (let y = 5; y <= 53; y++) for (let x = 1; x <= 24; x++) { const row = Math.floor((y - 5) / 5), edge = (y - 5) % 5 === 4 || (x + row * 5) % 11 === 0; px(g, x, y, edge ? "K" : (x * 7 + row * 13) % 29 < 4 ? "L" : "J"); }
  for (const x of [1, 11, 20]) { box(g, x, 0, x + 4, 4, "J"); hl(g, x, x + 4, 0, "K"); }
  line(g, 0, 5, 0, 53, "K"); line(g, 25, 5, 25, 53, "K"); hl(g, 0, 25, 53, "K");
  box(g, 12, 14, 13, 22, "H"); // a narrow slit
  if (snow) {
    const cap = (x0, x1, y) => { hl(g, x0, x1, y, "n"); hl(g, x0, x1, y + 1, "9"); };
    for (const x of [1, 11, 20]) cap(x, x + 4, 0);
    cap(6, 10, 5); cap(16, 19, 5);
  }
  return grey(g);
}
// The long stretch: a faint tint and a thin battlement line, so that the cards behind stay readable.
const WALL_TINT = 0.3, TOWER_TINT = 0.5;
function wallLine(w) {
  let d = "M0 44";
  for (let x = 0; x < w; x += 20) d += `H${x + 2}V34H${Math.min(w, x + 14)}V44`;
  return `${d}H${w}`;
}
function wallHtml(S, w, h, f, side) {
  const d = wallLine(w);
  return `<div data-wall style="position:relative;width:${w}px;height:${h}px"><svg width="${w}" height="${h}" style="position:absolute;left:0;top:0;overflow:visible">`
    + `<path d="${d}V${h}H0Z" fill="rgba(150,140,118,${WALL_TINT})"/><path d="${d}" fill="none" stroke="rgba(92,96,106,0.8)" stroke-width="2"/>`
    + (f ? `<path d="${d}" fill="none" stroke="#fff" stroke-width="3" transform="translate(0,-2)"/>` : "")
    + `</svg>${frameHtml(S.wall, f, side === "left" ? 0 : w - S.wall.w, h - S.wall.h, { style: `opacity:${TOWER_TINT}`, attrs: "data-tower" })}</div>`;
}
// The tower stands at the end where less is covered above the card.
const towerSide = (costLeft, costRight) => (costLeft < costRight - 0.5 ? "left" : "right");

// the stall's parts: bare poles and the covered table, the roof cloth (still, blown to the left, blown to the right, under snow)
function stallBase() {
  const g = grid(34, 26);
  for (const x of [2, 30]) box(g, x, 3, x + 1, 25, "Z");
  hl(g, 2, 31, 3, "Y");
  box(g, 4, 17, 29, 18, "Y"); poly(g, [[4, 19], [29, 19], [28, 24], [5, 24]], "W"); line(g, 10, 19, 9, 24, "X"); line(g, 23, 19, 24, 24, "X"); hl(g, 5, 28, 24, "X");
  return grey(g);
}
// 42 wide: the stall's own 36 sit from x 6 (ROOF_X), the room at its sides is for the cloth in the wind
const ROOF_X = 6;
function roofRows(k) {
  const g = grid(42, 9), o = ROOF_X;
  if (k === 1 || k === 2) {
    // the whole windward side off its pole, streaming to one side
    poly(g, [[o + 12, 1], [o + 32, 1], [o + 34, 6], [o + 12, 6]], "W");
    poly(g, [[o + 12, 1], [o + 12, 6], [o + 3, 4], [0, 1], [1, 0], [o + 4, 0]], "W");
    line(g, 1, 1, o + 3, 4, "X"); line(g, o + 3, 4, o + 12, 6, "X"); line(g, o + 1, 1, o + 11, 3, "X");
    hl(g, o + 12, o + 34, 6, "X");
    for (let x = o + 12; x <= o + 34; x++) px(g, x, 7, x % 8 < 5 ? "X" : ".");
    return grey(k === 2 ? g.map((r) => [...r].reverse()) : g);
  }
  poly(g, [[o + 3, 1], [o + 32, 1], [o + 34, 6], [o + 1, 6]], "W");
  for (let x = 1; x <= 34; x++) px(g, o + x, 7, x % 8 < 5 ? "X" : ".");
  hl(g, o + 1, o + 34, 6, "X");
  if (k === 3) { hl(g, o + 3, o + 32, 0, "9"); hl(g, o + 3, o + 32, 1, "n"); hl(g, o + 4, o + 31, 2, "n"); }
  return grey(g);
}
const POT = [".9999.", ".6666.", "..66..", ".6666.", "666666", "667766", ".7777."].map((r, i) => (i ? r : "......"));
const BOWL = [".rr.ee..", "rrrrrrr.", "rerrrrr.", "ZZZZZZZZ", ".ZZZZZZ."].map((r) => r.slice(0, 8));
const HOODS = [".UUU....", "UUUUU.33", "UuuuU333", "uuuuu333"];
const FOLDS = ["XXXXXXX.", "WWWWWWWW", "XXXXXXXX", "WWWWWWWW"];
const APPLE = ["..e.", ".rr.", "rrrr", ".rr."];
const CUP = ["6666", "6887", "6677", ".77."].map((r, i) => (i === 1 ? "6667" : r));
function bucketRows() {
  const g = grid(12, 10);
  poly(g, [[0, 1], [11, 1], [10, 9], [1, 9]], "Y"); hl(g, 1, 10, 0, "Z"); hl(g, 1, 10, 1, "8"); hl(g, 1, 10, 2, "8"); hl(g, 1, 10, 4, "H"); hl(g, 1, 10, 8, "H"); line(g, 4, 3, 4, 9, "Z"); line(g, 8, 3, 8, 9, "Z");
  return grey(g);
}
const ARROW = [".n......", "nnaaaaak", ".n......"];
// the quiver at her hip, with 0 to 3 arrows standing in it, feathers up
function quiverRows(n) {
  const g = grid(5, 10);
  for (let i = 0; i < n; i++) { const x = [2, 1, 3][i]; line(g, x, 0, x, 4, "a"); px(g, x, 0, "n"); px(g, x, 1, "n"); }
  box(g, 1, 4, 3, 9, "Z"); hl(g, 0, 4, 4, "k"); hl(g, 1, 3, 6, "Y");
  return grey(g);
}
function targetRows() {
  const g = grid(18, 23);
  line(g, 4, 14, 1, 22, "Z"); line(g, 13, 14, 16, 22, "Z"); line(g, 9, 14, 9, 22, "Z"); line(g, 5, 14, 2, 22, "Y"); line(g, 12, 14, 15, 22, "Y");
  const disc = (r, ch) => { for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) if (x * x + y * y <= r * r) px(g, 9 + x, 9 + y, ch); };
  disc(8.6, "2"); disc(6.2, "3"); disc(4.2, "2"); disc(2.2, "r");
  return grey(g);
}
// the roof cloth fallen over the stallholder: his arms poke it out to both sides; 2: he has found the edge and looks out
function drapeRows(k) {
  const g = grid(32, 18), t = k === 1 ? 1 : 0;
  poly(g, [[12, 1], [18, 1], [22, 5], [23, 8 + t], [29, 8 + t], [29, 11 + t], [23, 11], [25, 14], [7, 14], [8, 11], [2, 11 - t], [2, 8 - t], [8, 8 - t], [9, 5]], "W");
  line(g, 13, 3, 11, 13, "X"); line(g, 18, 4, 20, 13, "X"); hl(g, 8, 24, 14, "X"); line(g, 3, 11 - t, 8, 11, "X"); line(g, 23, 11, 28, 11 + t, "X");
  box(g, 0, 9 - t, 1, 10 - t, "1"); box(g, 30, 9 + t, 31, 10 + t, "1");
  if (k === 2) { poly(g, [[17, 3], [24, 3], [24, 11], [17, 9]], "."); line(g, 17, 2, 25, 3, "X"); }
  return grey(g);
}
const BUNDLE = ["XWWWWWX.", "WWWWWWWW", "WXXXXWWW", "XWWWWWWX"];
// one length of the rail: lengths stand end to end, so that it is as long as the run between the knights
function railRows(w) {
  const g = grid(w, 11);
  hl(g, 0, w - 1, 0, "k"); hl(g, 0, w - 1, 1, "Y"); hl(g, 0, w - 1, 2, "Z"); hl(g, 0, w - 1, 3, "k");
  for (const x of [10, w - 12]) { box(g, x - 1, 3, x + 2, 10, "k"); box(g, x, 1, x + 1, 9, "Z"); }
  return grey(g);
}
const RAIL = 44;
const HOOF = ["..mmmm..", ".mm..mm.", "mm....mm", "mm....mm", "mm....mm", "mm....mm", "mmm..mmm"];
const one = (rows, o = {}) => ({ frames: [rows], pal: MV_PAL, ...o });
const many = (frames, o = {}) => ({ frames, pal: MV_PAL, ...o });
const strip = (frames) => ({ frames, pal: MV_PAL, ring: false });
const KNIGHTS = ["blue", "green"];
const ART = {
  ...Object.fromEntries(Object.entries(sheets).map(([k, f]) => [k, many(f)])),
  ...Object.fromEntries(Object.entries(sheets).map(([k, f]) => [`${k}Snow`, strip(snowTop(f, { rel: true, thick: 2 }))])),
  ...Object.fromEntries(Object.entries(WHO).flatMap(([k, o]) => [[`${k}WindB`, strip(flap(o, true))], [`${k}WindF`, strip(flap(o, false))]])),
  archer: many(archerSheet(false)), archerUp: many(archerSheet(true)), archerSnow: strip(snowTop(archerSheet(false), { rel: true, maxRow: 2, skip: "Y" })),
  ...Object.fromEntries(KNIGHTS.flatMap((w) => [
    [w, many(knightSheet(w, false))], [`${w}Slant`, many(knightSheet(w, true))], [`${w}Foot`, many(footSheet(w))], [`${w}Lying`, one(lying(w))],
    [`${w}Snow`, strip(KNIGHT_FRAMES.map((f) => riderSnow(w, f)))], [`${w}FootSnow`, strip(FOOT_FRAMES.map(footSnow))], [`${w}Rain`, strip(KNIGHT_FRAMES.map((f) => riderRain(w, f)))],
    [`${w}WindB`, strip(KNIGHT_FRAMES.map((f) => riderWind(w, f, true)))], [`${w}WindF`, strip(KNIGHT_FRAMES.map((f) => riderWind(w, f, false)))],
    [`${w}Lance`, one(lanceAlone(w))],
  ])),
  wall: many([towerRows(false), towerRows(true)]), upright: one([".n.", "nan", "nan", ".a.", ".a.", ".a.", ".a.", ".a.", ".k."]), quiver: many([0, 1, 2, 3].map(quiverRows)), stall: one(stallBase()), roof: many([0, 1, 2, 3].map(roofRows)),
  pot: one(POT), bowl: one(BOWL), hoods: one(HOODS), folds: one(FOLDS), apple: one(APPLE), cup: one(CUP), bucket: one(bucketRows()),
  arrow: one(ARROW), target: one(targetRows()), drape: many([0, 1, 2].map(drapeRows)), bundle: one(BUNDLE),
  hood: one(["..UUUU..", ".UUUUUU.", "UUUUUUUU", "UUUuuUUU", "UUu..uUU", ".uu..uu."]),
  hoof: one(HOOF, { ring: false }),
  breath: { frames: [[".qqq.", "qnnnq", "qnnnq", ".qqq."]], pal: { q: "#7d93ad", n: "#ffffff" }, ring: false },
  rail: one(railRows(RAIL), { ring: false }),
};
// a knight's lance on its own (for the fog: the lances come out of the grey first)
function lanceAlone(who) {
  const g = grid(64, 54);
  lance(g, HORSES[who], "up");
  return grey(g);
}
const sprites = lazyArt(ART);

// ---- the story (pure; unit-tested)
const SCENES = Object.freeze({
  small: ["wall"], dawn: ["set-up"], morning: ["market", "archery"], afternoon: ["joust", "market", "archery"], dusk: ["joust", "market"], night: ["wall"],
});
const phaseKey = (ctx) => (ctx.phase === "night" ? (ctx.rising === true ? "small" : "night") : SCENES[ctx.phase] ? ctx.phase : "afternoon");
const sceneOf = (ctx) => SCENES[phaseKey(ctx)];
function weatherOf(ctx) {
  const storm = ctx.family === "storm", wet = storm || ctx.family === "rain" || ctx.family === "exceptional";
  return {
    storm, wet, snow: ctx.family === "snow", fog: ctx.family === "fog", wind: !wet && windOf(ctx) >= 2, breath: ctx.band === "freezing",
    heat: ctx.temperature >= 25 && !wet && ctx.family !== "snow",
  };
}
// One sequence: n counts the sequences of this part of the day; st what the date has seen.
function planOf(ctx, st = {}, n = 0) {
  const list = sceneOf(ctx), phase = phaseKey(ctx), w = weatherOf(ctx);
  return { scene: list[n % list.length], phase, ...w, hood: !!st.hood || phase === "afternoon" || phase === "dusk" };
}
// Which sheet each visitor wears in this weather.
const dress = (P) => ({
  woman: P.wet ? "womanUp" : "woman", elder: P.wet ? "elderUp" : "elder", host: P.wet ? "hostUp" : "host", archer: P.wet ? "archerUp" : "archer",
  boy: P.wet ? "boyHood" : "boy",
});
// The stage a card can hold: the joust from 360 px, market and archery from 240 px.
const fitOf = (width) => (width >= 360 ? "wide" : width >= 240 ? "narrow" : "none");
const sceneOn = (scene, width) => (fitOf(width) === "none" ? "ride" : scene === "joust" && fitOf(width) === "narrow" ? "archery" : scene);

// ---- the pieces on the card
const WALL = { id: "mv-wall", h: 108, tower: 52 }, STALL = { id: "mv-stall", w: 74, h: 56 };
function stallHtml(S, d) {
  let s = imgHtml(S.stall, 0, STALL.h - S.stall.h);
  if (d.goods > 0) s += imgHtml(S.hoods, 10, 22);
  if (d.goods > 1) s += imgHtml(S.pot, 28, 16, { attrs: 'data-pot="1"' });
  if (d.goods > 2) s += imgHtml(S.pot, 38, 16, { attrs: 'data-pot="2"' });
  if (d.goods > 3) s += imgHtml(S.folds, 48, 22);
  if (d.goods > 1) s += imgHtml(S.bowl, 50, 14, { attrs: "data-apples" });
  if (d.roof != null) s += frameHtml(S.roof, d.roof, -ROOF_X * 2, 0, { attrs: "data-roof" });
  return s;
}
function wallPiece(run, S, el, P, side) {
  return run.decorate({
    id: WALL.id, zone: "top", h: WALL.h, inset: 4, sink: 2, data: { f: P.snow ? 1 : 0, side },
    pick: onCardEl(el.el),
    draw: (b) => { b.el.innerHTML = wallHtml(S, b.w, b.h, b.data.f, b.data.side); },
    grow: fadeIn, leave: fadeOut,
  });
}
function stallPiece(run, S, el, data, inset) {
  return run.decorate({
    id: STALL.id, zone: "top-left", slide: false, w: STALL.w, h: STALL.h, inset, sink: 2, data: { ...data },
    pick: onCardEl(el.el),
    draw: (b) => { b.el.innerHTML = stallHtml(S, b.data); },
    grow: fadeIn, leave: fadeOut,
  });
}
const roofOf = (P) => (P.snow ? 3 : P.wind ? 1 : 0);
function setPieces(run, S, W, c, P) {
  if (W.sideOf !== c.el) {
    const end = (x) => inkCost(c, x, WALL.tower, WALL.h - 2, []);
    W.side = towerSide(end(c.left + 4), end(c.left + c.width - 4 - WALL.tower));
    W.sideOf = c.el;
  }
  if (!propLive(W.wall)) W.wall = wallPiece(run, S, c, P, W.side);
  else propSet(run, W.wall, { f: P.snow ? 1 : 0, side: W.side }, false);
  if (P.phase === "small") { if (propLive(W.stall)) { fadeOut(W.stall.g); W.stall = null; } return; }
  const data = P.scene === "set-up" ? { roof: null, goods: 0 } : { roof: roofOf(P), goods: 4 };
  // by night, with the tower at the stall's end, there is no stall: the old man reaches the stones
  if (P.scene === "wall" && W.side === "left") { if (propLive(W.stall)) { fadeOut(W.stall.g); W.stall = null; } return; }
  if (!propLive(W.stall)) W.stall = stallPiece(run, S, c, data, 2);
  else propSet(run, W.stall, data, P.scene === "set-up");
}
// The card of the show: kept while it is there; else the best one the joust fits on, else the widest of 240 px.
function pickStage(run, W) {
  const all = DECOR.forPass(run.owner).filter((c) => fitOf(c.width) !== "none");
  const kept = all.find((c) => c.el === W.el);
  if (kept) return kept;
  const wide = all.filter((c) => c.width >= 360), list = (wide.length ? wide : all).slice().sort((a, b) => Math.min(120, b.room || 0) - Math.min(120, a.room || 0) || b.width - a.width || a.top - b.top);
  const c = blankFirst(list, { w: 192, up: 106 })[0] || null; // room for the tower and the people before the wall
  W.el = c && c.el;
  return c;
}

// ---- actors
function actor(X, key, name, o = {}) {
  const { C, S, P, run } = X;
  const a = C.actor(S[key], name, o);
  a.el.style.opacity = "0";
  a.kind = o.kind || key;
  if (P.snow && S[`${key}Snow`]) run.wear(a.el, S[`${key}Snow`], null, null, "snow");
  a.strips = a.el.querySelectorAll("img.st");
  return a;
}
function person(X, who, name = who) {
  const key = X.sheet[who], a = actor(X, key, name, { speed: 40, cycle: 520, kind: who });
  const { run, S, P } = X;
  if (P.wind && S[`${who}WindB`]) { run.wear(a.el, S[`${who}WindB`], null, null, "windb"); run.wear(a.el, S[`${who}WindF`], null, null, "windf"); a.strips = a.el.querySelectorAll("img.st"); }
  breathing(X, a, [12, who === "boy" ? 24 : 16]);
  LOOKS.dress(run, a.el, { ...X.look, breath: false }, { brow: [6, who === "boy" ? 18 : 10], sweat: who !== "boy" });
  return a;
}
function knight(X, who) {
  const { run, S, P } = X, key = X.slant ? `${who}Slant` : who;
  // the blue knight's name is written out: the self-test looks for him
  const a = actor(X, key, who, { speed: 45, cycle: 640, kind: who, ...(who === "blue" ? { name: "blue" } : {}) });
  if (P.wet) run.wear(a.el, S[`${who}Rain`], null, null, "rain");
  if (P.snow) run.wear(a.el, S[`${who}Snow`], null, null, "snow");
  if (P.wind) { run.wear(a.el, S[`${who}WindB`], null, null, "windb"); run.wear(a.el, S[`${who}WindF`], null, null, "windf"); }
  a.strips = a.el.querySelectorAll("img.st");
  return a;
}
// Breath in the cold: a white cloud with a blue-grey edge, so that it shows against a white card too.
const breathCloud = (run, x, y) => rise(run, run.stage, sprites().breath, x, y, { dx: 0, up: 12, ms: 1000, cls: "mv-breath" });
function breathing(X, a, mouth) {
  if (X.P.breath) follow(X.run, a.el, breather(X.run, mouth, { every: 900, fx: breathCloud }), 100).catch(() => {});
}
const horseBreath = (X, a) => breathing(X, a, [56, 68]);
async function fadeIn_(X, a, x, y, d, frame = a.sp.n > 6 ? 6 : 0, ms = 500) {
  const { C } = X;
  C.place(a, x, y, d);
  C.pose(a, frame, d);
  return C.move(a.el, [{ ...C.at(a, x, y), opacity: 0 }, { ...C.at(a, x, y), opacity: 1 }], ms);
}
const comeLances = (X, list) => Promise.all(list.map(([a, x, y, d]) => fadeIn_(X, a, x, y, d, 0, 900))).then((r) => r.every(Boolean));
const fadeAway = (X, a, ms = 500) => X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y), opacity: 0 }], ms);
const goOut = (X, list, ms) => Promise.all(list.map((a) => fadeAway(X, a, ms)));
const comeAll = (X, list) => Promise.all(list.map(([a, x, d]) => fadeIn_(X, a, x, X.y, d)));
// a thing held by an actor at (x, y) of its unmirrored box
const hold = (X, a, key, x, y, name = key) => wearFrame(a.el, X.S[key], x, y, name);
// Clapping: hands apart and together, ms long.
const clap = (X, list, ms = 2400) => X.C.hold(list.map((a) => [a, [8, 9]]), ms, 300).then((ok) => { if (ok) for (const a of list) X.C.pose(a, 6); return ok; });

// ---- the scenes
async function wallScene(X) {
  const { C, W } = X, b = propLive(W.wall) && firstBox(W.wall);
  const old = person(X, "elder", "elder");
  // he comes to the tower from the long side of the wall, and walks on past
  const d = W.side === "left" ? -1 : 1;
  const edge = !b ? (X.L + X.R) / 2 : d > 0 ? b.x + b.w - WALL.tower : b.x + WALL.tower;
  const inside = (x) => Math.max(X.L + 14, Math.min(X.R - 14, x));
  const stop = inside(edge - d * 16), from = inside(stop - d * 110), to = inside(stop + d * 100);
  await $(fadeIn_(X, old, from, X.y, d));
  await $(C.walk(old, X.leg, stop, 24));
  C.pose(old, 6, d);
  await $(C.wait(600));
  C.pose(old, 10, d);
  await $(C.wait(3600));
  C.pose(old, 6, d);
  await $(C.wait(700));
  await $(C.walk(old, X.leg, to, 24));
  await $(fadeAway(X, old, 700));
}
async function setUp(X) {
  const { C, S, W, P, run } = X, b = propLive(W.stall) && firstBox(W.stall);
  if (!b) return;
  const host = person(X, "host", "host"), sx = b.x, sy = b.y;
  await $(fadeIn_(X, host, sx + 66, X.y, -1));
  const bundle = hold(X, host, "bundle", 36, 20);
  C.pose(host, 7, -1);
  await $(C.wait(1400));
  // he throws the cloth up, and it comes down over him
  C.pose(host, 10, -1);
  const roof = frameEl(S.roof, roofOf(P), sx - ROOF_X * 2, sy);
  roof.dataset.cloth = "up";
  bundle.remove();
  run.stage.appendChild(roof);
  await $(C.move(roof, [{ transform: "translate(16px,20px)" }, { transform: `translate(${sx > 0 ? 30 : 16}px,-34px)` }], 600, "ease-out"));
  await $(C.move(roof, [{ transform: "translate(30px,-34px)", opacity: 1 }, { transform: "translate(32px,0px)", opacity: 0 }], 500, "ease-in"));
  roof.remove();
  const drape = wearFrame(host.el, S.drape, -6, 0, "drape");
  C.pose(host, 12, -1);
  for (const [x, d, f] of [[sx + 108, 1, 0], [sx + 74, -1, 1], [sx + 118, 1, 0], [sx + 84, -1, 1]]) {
    setFrame(drape, S.drape, f);
    C.pose(host, -1, d);
    const k = run.fx(host.el.sq, [{ transform: "rotate(-4deg)" }, { transform: "rotate(4deg)" }], { duration: 380, iterations: Infinity, direction: "alternate" });
    const ok = await C.move(host.el, [C.at(host, host.x, X.y), C.at(host, x, X.y)], 1700);
    k.cancel();
    if (!ok) throw STOP;
    host.x = x;
    C.pose(host, 12, d);
    await $(C.wait(300));
  }
  // the edge
  C.pose(host, 12, -1);
  setFrame(drape, S.drape, 2);
  await $(C.wait(1500));
  await $(C.walk(host, X.leg, sx + 66, 40));
  C.pose(host, 10, -1);
  drape.remove();
  const up = frameEl(S.roof, roofOf(P), sx - ROOF_X * 2, sy);
  up.dataset.cloth = "poles";
  run.stage.appendChild(up);
  await $(C.move(up, [{ transform: `translate(${48 - sx}px,26px)`, opacity: 0 }, { transform: `translate(20px,-22px)`, opacity: 1, offset: 0.5 }, { transform: "translate(0px,0px)", opacity: 1 }], 1100));
  propSet(run, W.stall, { roof: roofOf(P) }, false);
  up.remove();
  // the goods: hoods and folded cloth, then the pots, out of his hand
  propSet(run, W.stall, { goods: 1 }, false);
  await $(C.wait(500));
  for (const [n, x] of [[2, 31], [3, 41]]) {
    C.pose(host, 7, -1);
    const pot = hold(X, host, "pot", 34, 18);
    await $(C.wait(900));
    const from = { x: host.x - 12, y: X.y - 14 };
    pot.remove();
    await $(C.toss(S.pot, 0, from, { x: sx + x + 6, y: sy + 16 + S.pot.h }, 14, 800));
    propSet(run, W.stall, { goods: n }, false);
  }
  propSet(run, W.stall, { goods: 4 }, false);
  // one apple, polished on his sleeve
  C.pose(host, 13, -1);
  const apple = hold(X, host, "apple", 34, 20);
  for (let i = 0; i < 8; i++) {
    C.pose(host, i % 2 ? 14 : 13, -1);
    apple.style.left = i % 2 ? "28px" : "34px";
    await $(C.wait(380));
  }
  C.pose(host, 7, -1);
  await $(C.wait(900));
  apple.remove();
  await $(C.toss(S.apple, 0, { x: host.x - 12, y: X.y - 14 }, { x: sx + 57, y: sy + 20 }, 12, 700));
  C.pose(host, 6, -1);
  await $(C.wait(900));
  await $(fadeAway(X, host));
}
// In heat: the clay cup goes round, hand to hand.
async function cupRound(X, list) {
  const { C, S } = X;
  let holder = 0, cup = hold(X, list[0], "cup", 38, 18);
  for (let i = 0; i < 3; i++) {
    const a = list[holder];
    C.pose(a, 11, a.d);
    cup.style.left = "30px"; cup.style.top = a.kind === "boy" ? "24px" : "12px";
    await $(C.wait(1500));
    const j = i + 1 < list.length ? i + 1 : 0, b = list[j];
    if (b === a) break;
    const d = Math.sign(b.x - a.x);
    C.pose(a, 7, d); C.pose(b, 7, -d);
    cup.style.left = "38px"; cup.style.top = "18px";
    await $(C.wait(700));
    const from = onActor(a, [42, 26]), to = onActor(b, [42, 26]);
    cup.remove();
    await $(C.toss(S.cup, 0, from, to, 4, 600));
    cup = hold(X, b, "cup", 38, b.kind === "boy" ? 24 : 18);
    holder = j;
    C.pose(a, 6, a.d);
  }
  return true;
}
async function market(X) {
  const { C, S, D, P, run, L } = X, y = X.y;
  const host = person(X, "host", "host"), boy = person(X, "boy", "boy"), woman = person(X, "woman", "woman"), old = person(X, "elder", "elder");
  const had = !!D.st.hood || P.phase !== "morning";
  if (had) C.swap(boy, S.boyHood);
  const bx = L + 68, wx = L + 128, ox = L + 174;
  await $(comeAll(X, [[host, L + 24, 1], [boy, bx, -1], [woman, wx, 1], [old, ox, -1]]));
  const cup = P.heat ? safe(() => cupRound(X, [old, woman])) : null;
  await $(C.wait(1200));
  if (had) {
    // he hands it back
    C.pose(boy, 10, -1);
    await $(C.wait(700));
    C.swap(boy, S.boy);
    await $(C.toss(S.hood, 0, onActor(boy, [30, 22]), { x: host.x + 20, y: y - 14 }, 10, 700));
    const back = hold(X, host, "hood", 34, 16);
    C.pose(boy, 7, -1); C.pose(host, 7, 1);
    await $(C.wait(1200));
    back.remove();
  }
  C.pose(host, 7, 1);
  const offered = hold(X, host, "hood", 34, 16);
  C.pose(boy, 18, -1);
  await $(C.wait(1500));
  offered.remove();
  await $(C.toss(S.hood, 0, { x: host.x + 16, y: y - 14 }, { x: boy.x, y: y - 16 }, 30, 900));
  C.swap(boy, S.boyLow);
  C.pose(boy, 10, -1);
  diaryMark(D, "hood");
  C.pose(host, 6, 1);
  await $(C.wait(2400));
  // blind, into the woman's cloak
  C.pose(boy, -1, 1);
  boy.walk.forEach((w) => w.cancel()); boy.walk = [];
  C.cycle(boy, 16, 2, 520, 1);
  await $(C.move(boy.el, [C.at(boy, boy.x, y), C.at(boy, wx - 26, y)], 2600));
  boy.x = wx - 26;
  C.pose(boy, 12, 1);
  bob(run, woman, [0, 4, -2, 0], 400, "X");
  await $(C.wait(1200));
  C.pose(woman, 6, -1);
  await $(C.wait(700));
  C.pose(woman, 18, -1);
  await $(C.wait(1500));
  C.swap(boy, S.boyHood);
  C.pose(boy, 6, 1);
  await $(C.wait(900));
  C.pose(woman, 6, -1);
  // very serious: a knight
  C.pose(boy, 15, 1);
  C.pose(old, 8, -1);
  await $(C.wait(2600));
  await $(clap(X, [old, woman, host]));
  await $(C.wait(1200));
  if (cup) await cup;
  await goOut(X, [host, boy, woman, old]);
}
const HITS = [[-4, -12], [-2, 7], [0, 0]]; // from the target's middle: outer ring, middle ring, centre
const PULL = [12, 13, 10]; // her frame for each: the hand at that arrow's height
async function archery(X) {
  const { C, S, P, run, L, R } = X, y = X.y, wide = R - L >= 360;
  const ax = wide ? L + 136 : L + 26, tx = Math.min(R - 24, ax + 250), ty = y - 25;
  const fans = wide ? [person(X, "elder", "elder"), person(X, "woman", "woman"), person(X, "boy", "boy")] : [];
  if (fans.length && P.phase !== "morning") C.swap(fans[2], S.boyHood);
  else if (fans.length && X.D.st.hood) C.swap(fans[2], S.boyHood);
  const her = actor(X, X.sheet.archer === "archer" ? "archer" : "archerUp", "archer", { speed: 48, cycle: 520 });
  breathing(X, her, [14, 18]);
  const quiver = hold(X, her, "quiver", 18, 22), quivered = (n) => setFrame(quiver, S.quiver, n);
  quivered(3);
  if (P.snow) { run.wear(her.el, S.archerSnow, null, null, "snow"); her.strips = her.el.querySelectorAll("img.st"); }
  LOOKS.dress(run, her.el, X.look, { mouth: [6, 20], brow: [6, 14] });
  const target = actor(X, "target", "target");
  await $(comeAll(X, [...fans.map((a, i) => [a, L + [14, 50, 90][i], 1]), [her, ax, 1], [target, tx, 1]]));
  await $(C.wait(800));
  const arrows = [];
  for (let i = 0; i < 3; i++) {
    // one eye shut and the tip of her tongue out, before she draws
    if (i === 2) { C.pose(her, 9, 1); await $(C.wait(1800)); }
    C.pose(her, 7, 1);
    quivered(2 - i);
    await $(C.wait(i === 2 ? 1300 : 1600));
    C.pose(her, 8, 1);
    const [hx, hy] = HITS[i];
    const el = await $(C.toss(S.arrow, 0, { x: ax + 22, y: y - 21 }, { x: tx + hx - 8, y: ty + hy + 4 }, 16, 420, { keep: true }));
    el.dataset.arrow = String(i + 1);
    arrows.push(el);
    await $(C.wait(i === 2 ? 400 : 1100));
  }
  if (fans.length) await $(clap(X, fans, 2600));
  else await $(C.wait(1500));
  C.pose(her, 6, 1);
  await $(C.wait(500));
  // she pulls them out, one by one, her hand on the shaft; the last will not come
  const stand = (i) => tx + HITS[i][0] - 31;
  for (let i = 0; i < 3; i++) {
    const el = arrows[i], [hx, hy] = HITS[i], at = { x: tx + hx - 8, y: ty + hy + 4 }, grip = PULL[i];
    const place = (x, yy) => `translate(${Math.round(x - S.arrow.w / 2)}px,${Math.round(yy - S.arrow.h)}px)`;
    // the arrow and she move as one
    const both = (dx, ms) => {
      const x0 = her.x, x1 = stand(i) + dx;
      her.x = x1;
      return Promise.all([C.move(el, [{ transform: el.style.transform }, { transform: place(at.x + dx, at.y) }], ms), C.move(her.el, [C.at(her, x0, y), C.at(her, x1, y)], ms)]).then((r) => r.every(Boolean));
    };
    await $(C.walk(her, X.leg, stand(i), 40));
    C.pose(her, grip, 1);
    await $(C.wait(700));
    if (i === 2) {
      for (let k = 0; k < 2; k++) { await $(both(-2, 260)); await $(both(0, 260)); await $(C.wait(300)); }
      C.pose(her, 11, 1);
      await $(C.wait(1400));
      bob(run, her, [0, -3, 0], 500, "X");
      await $(C.wait(500));
    }
    await $(both(-18, 500));
    await $(C.wait(300));
    // the arrow stays in her hand: down to her hip, feathers up, and into the quiver
    el.sfOut = true; // gone at once: it is in her hand now, not fading where it was
    el.remove();
    C.pose(her, 14, 1);
    const held = hold(X, her, "upright", 24, 18);
    await $(C.wait(600));
    held.style.left = "20px";
    held.style.top = "20px";
    await $(C.wait(300));
    held.remove();
    quivered(i + 1);
    C.pose(her, 6, 1);
    await $(C.wait(400));
  }
  await $(C.walk(her, X.leg, ax));
  await goOut(X, [...fans, her, target]);
}
// A pair of riders' turn: seen from the front for a moment, then facing d.
async function turn(X, a, d) {
  X.C.pose(a, 5, a.d);
  if (!(await X.C.wait(280))) return false;
  X.C.pose(a, 6, d);
  return true;
}
async function canter(X, a, x, ms) {
  const { C } = X, d = Math.sign(x - a.x) || a.d, x0 = a.x;
  C.cycle(a, 8, 4, 440, d);
  if (!(await C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], ms))) return false;
  a.x = x;
  return true;
}
async function joust(X) {
  const { C, S, P, run, L, R } = X, y = X.y, far = y - 5;
  const old = person(X, "elder", "elder"), woman = person(X, "woman", "woman"), boy = person(X, "boy", "boy");
  C.swap(boy, P.phase !== "morning" || X.D.st.hood ? S.boyHood : S[X.sheet.boy]);
  const xb = L + 154, xg = Math.min(R - 50, xb + 300);
  // back to front: the grey horse, the rail, the brown horse, then the boy
  const green = knight(X, "green");
  const lengths = Math.max(1, Math.floor((xg - xb + 30) / (RAIL * 2)));
  const rails = Array.from({ length: lengths }, () => actor(X, "rail", "rail"));
  const blue = knight(X, "blue");
  C.actors.splice(C.actors.indexOf(boy), 1); C.actors.push(boy); run.stage.appendChild(boy.el);
  horseBreath(X, blue); horseBreath(X, green);
  await $(comeAll(X, [[old, L + 14, 1], [woman, L + 44, 1], [boy, L + 72, 1]]));
  await $(Promise.all(rails.map((r, i) => fadeIn_(X, r, (xb + xg) / 2 + (i - (lengths - 1) / 2) * RAIL * 2, y, 1, 0, 600))).then((r) => r.every(Boolean)));
  if (P.fog) {
    // the hooves first
    for (let i = 0; i < 7; i++) {
      for (const [x, d] of [[xb - 10, 1], [xg + 10, -1]]) rise(run, run.stage, S.hoof, x + d * (i % 3) * 9, y - 34, { dx: -d * 6, up: 14, ms: 800, cls: "mv-hoof" });
      await $(C.wait(360));
    }
    // then the lances, out of the grey, and the riders under them
    const lances = [actor(X, "blueLance", "lance-alone"), actor(X, "greenLance", "lance-alone")];
    await $(comeLances(X, [[lances[0], xb - 28, y, 1], [lances[1], xg + 28, far, -1]]));
    await $(C.wait(1500));
    await $(Promise.all([fadeIn_(X, blue, xb - 28, y, 1, 6, 900), fadeIn_(X, green, xg + 28, far, -1, 6, 900)]).then((r) => r.every(Boolean)));
    lances.forEach((a) => { a.el.style.opacity = "0"; });
  } else await $(Promise.all([fadeIn_(X, blue, xb - 28, y, 1), fadeIn_(X, green, xg + 28, far, -1)]).then((r) => r.every(Boolean)));
  // 1: in at a walk, a dip of the lance each
  await $(Promise.all([C.walk(blue, null, xb, 30), C.walk(green, null, xg, 30)]).then((r) => r.every(Boolean)));
  C.pose(blue, 7, 1); C.pose(green, 7, -1);
  await $(C.wait(1500));
  C.pose(blue, 6, 1); C.pose(green, 6, -1);
  await $(C.wait(600));
  // 2: the brown horse has seen the apples
  for (let i = 0; i < 2; i++) {
    await $(turn(X, blue, -1));
    await $(C.walk(blue, null, xb - 14, 20));
    C.pose(blue, 16, -1);
    await $(C.wait(1400));
    await $(turn(X, blue, 1));
    await $(C.walk(blue, null, xb, 20));
    C.pose(blue, 6, 1);
    await $(C.wait(i ? 500 : 900));
  }
  // 3 and 4: lances down, a canter, each touches the other's shield, both swing up
  C.pose(blue, 12, 1); C.pose(green, 12, -1);
  await $(C.wait(1100));
  const mid = (xb + xg) / 2, meet = 26, speed = 70;
  const t1 = ((mid - meet - xb) / speed) * 1000;
  await $(Promise.all([canter(X, blue, mid - meet, t1), canter(X, green, mid + meet, t1)]).then((r) => r.every(Boolean)));
  puff(run, mid + meet - 4, y - 45, { n: 5, spread: 14, colour: "#e8e2d0" });
  puff(run, mid - meet + 4, far - 45, { n: 5, spread: 14, colour: "#e8e2d0" });
  C.pose(blue, 12, 1); C.pose(green, 12, -1);
  await $(C.wait(550));
  C.pose(blue, 13, 1); C.pose(green, 13, -1);
  await $(C.wait(350));
  C.pose(blue, 14, 1); C.pose(green, 14, -1);
  await $(C.wait(700));
  // on to the far ends
  const ride = (a, x) => { const x0 = a.x; C.pose(a, -1, Math.sign(x - x0)); a.x = x; return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], (Math.abs(x - x0) / 60) * 1000).then((ok) => { if (ok) C.pose(a, 6, a.d); return ok; }); };
  await $(Promise.all([ride(blue, xg), ride(green, xb)]).then((r) => r.every(Boolean)));
  // 5: round, lances lifted to each other; both are clapped
  await $(Promise.all([turn(X, blue, -1), turn(X, green, 1)]).then((r) => r.every(Boolean)));
  // twice: down before them, and up again high
  const applause = safe(() => clap(X, [old, woman, boy], 3600));
  for (let i = 0; i < 2; i++) {
    for (const [f, ms] of [[7, 600], [19, 180], [20, 180], [15, 800]]) {
      C.pose(blue, f, -1); C.pose(green, f, 1);
      await $(C.wait(ms));
    }
  }
  await applause;
  C.pose(blue, 6, -1); C.pose(green, 6, 1);
  if (P.heat) {
    const buckets = [actor(X, "bucket", "bucket"), actor(X, "bucket", "bucket")];
    await $(Promise.all([fadeIn_(X, buckets[0], blue.x - 34, y, 1, 0), fadeIn_(X, buckets[1], green.x + 34, far, 1, 0)]).then((r) => r.every(Boolean)));
    C.pose(blue, 17, -1); C.pose(green, 17, 1);
    await $(C.wait(3200));
    C.pose(blue, 6, -1); C.pose(green, 6, 1);
    await $(C.wait(300));
    await $(goOut(X, buckets).then((r) => r.every(Boolean)));
  }
  // back past each other to their own ends; the brown horse stays turned to the apples
  await $(Promise.all([ride(blue, xb), ride(green, xg)]).then((r) => r.every(Boolean)));
  await $(Promise.all([turn(X, blue, -1), turn(X, green, -1)]).then((r) => r.every(Boolean)));
  // 6: an apple on a flat hand
  const hand = hold(X, boy, "apple", 38, 22);
  C.pose(boy, 7, 1);
  await $(C.wait(900));
  C.pose(blue, 18, -1);
  await $(C.walk(boy, X.leg, blue.x - 48, 24));
  C.pose(boy, 7, 1);
  await $(C.wait(2200));
  hand.remove();
  await $(C.toss(S.apple, 0, onActor(boy, [42, 30]), { x: blue.x - 34, y: y - 22 }, 3, 500));
  for (let i = 0; i < 3; i++) { bob(run, blue, [0, 3, 0], 320); await $(C.wait(420)); }
  C.pose(boy, 6, 1);
  await $(C.wait(600));
  await $(goOut(X, [blue, green, ...rails, old, woman, boy], 700).then((r) => r.every(Boolean)));
}
// A storm: the tournament pauses; the knights on foot by the wall.
async function pause(X) {
  const { C, S, L, R, W } = X, y = X.y, b = propLive(W.wall) && firstBox(W.wall);
  const mid = b ? b.x + b.w / 2 : (L + R) / 2;
  const xb = Math.max(L + 130, Math.min(mid - 80, R - 210)), xg = Math.min(R - 50, xb + 160);
  const pairs = [["blue", xb], ["green", xg]].map(([who]) => {
    const a = actor(X, `${who}Foot`, `${who}-foot`, { kind: who });
    if (X.P.snow) X.run.wear(a.el, S[`${who}FootSnow`], null, null, "snow");
    X.run.wear(a.el, S[`${who}Rain`], null, null, "rain");
    a.strips = a.el.querySelectorAll("img.st");
    return a;
  });
  const lances = [actor(X, "blueLying", "lance"), actor(X, "greenLying", "lance")];
  const boy = person(X, "boy", "boy");
  C.swap(boy, S.boyHood);
  pairs.forEach((a) => horseBreath(X, a));
  await $(Promise.all([...lances.map((a, i) => fadeIn_(X, a, [xb, xg][i] - 8, y + 2, 1, 0)), fadeIn_(X, pairs[0], xb, y, 1, 12), fadeIn_(X, pairs[1], xg, y, -1, 12), fadeIn_(X, boy, xb + 76, y, -1)]).then((r) => r.every(Boolean)));
  const first = hold(X, boy, "apple", 38, 22, "apple1"), second = hold(X, boy, "apple", 20, 28, "apple2");
  await $(C.wait(2000));
  // the two heads are turned to each other, and he stands between them: to one, then to the other
  for (const [i, a] of pairs.entries()) {
    const d = i ? -1 : 1; // the way the horse faces
    await $(C.walk(boy, X.leg, a.x + d * 76, 30));
    if (i) { second.remove(); }
    const give = i ? hold(X, boy, "apple", 38, 22, "apple1") : first;
    C.pose(boy, 7, -d);
    C.pose(a, 18, d);
    await $(C.wait(2400));
    give.remove();
    await $(C.toss(S.apple, 0, onActor(boy, [42, 30]), { x: a.x + d * 62, y: y - 20 }, 3, 500));
    for (let k = 0; k < 3; k++) { bob(X.run, a, [0, 3, 0], 320); await $(C.wait(420)); }
    C.pose(a, 12, d);
    C.pose(boy, 6, -d);
    await $(C.wait(600));
  }
  await $(C.wait(3000));
  await $(goOut(X, [...pairs, ...lances, boy], 700).then((r) => r.every(Boolean)));
}
// No card wide enough: the blue knight along the bottom of the screen, the boy behind him.
async function ride(X) {
  const { C, S, P, run } = X, vw = innerWidth, y = innerHeight - 2;
  const speed = Math.max(46, vw / 22);
  let a;
  const boy = person(X, "boy", "boy");
  if (X.D.st.hood || P.phase !== "morning") C.swap(boy, S.boyHood);
  if (P.storm) {
    a = actor(X, "blueFoot", "blue-foot", { kind: "blue" });
    run.wear(a.el, S.blueRain, null, null, "rain");
    if (P.snow) run.wear(a.el, S.blueFootSnow, null, null, "snow");
    a.strips = a.el.querySelectorAll("img.st");
  } else { X.slant = false; a = knight(X, "blue"); }
  horseBreath(X, a);
  const go = (who, x, v = speed) => { const x0 = who.x; C.pose(who, -1, Math.sign(x - x0) || 1); who.x = x; return C.move(who.el, [C.at(who, x0, y), C.at(who, x, y)], (Math.abs(x - x0) / v) * 1000).then((ok) => { if (ok) C.pose(who, 6, who.d); return ok; }); };
  const x0 = -60, stop = Math.max(150, vw * 0.5), end = vw + 70;
  C.place(a, x0, y, 1); C.place(boy, x0 - 90, y, 1);
  a.el.style.opacity = "1"; boy.el.style.opacity = "1";
  await $(Promise.all([go(a, stop), go(boy, stop - 80)]).then((r) => r.every(Boolean)));
  await $(C.wait(500));
  await $(turn(X, a, -1));
  C.pose(a, 7, -1);
  C.pose(boy, 15, 1);
  await $(C.wait(2600));
  C.pose(a, 6, -1);
  await $(turn(X, a, 1));
  await $(C.wait(300));
  await $(Promise.all([go(a, end), go(boy, end)]).then((r) => r.every(Boolean)));
  await $(goOut(X, [a, boy], 300).then((r) => r.every(Boolean)));
}
const ACTS = { wall: wallScene, "set-up": setUp, market, archery, joust, pause, ride };

async function play(run, ctx) {
  const S = sprites(), W = run.mv || (run.mv = {}), D = diaryOf(run, "mvDate", { n: {} });
  const key = phaseKey(ctx), n = D.n[key] || 0;
  D.n[key] = n + 1;
  const P = planOf(ctx, D.st, n);
  if (!(await run.settle(1500))) return;
  const c = pickStage(run, W);
  let scene = c ? sceneOn(P.scene, c.width) : "ride";
  if (scene === "joust" && P.storm) scene = "pause";
  if (c) setPieces(run, S, W, c, { ...P, scene });
  if (!(await run.sleep(c ? 700 : 100))) return;
  // a scroll or a dialog may have come while the pieces were put up: no pass then
  if (!(await run.settle(1500))) return;
  const top = c ? c.top - (c.cap ? 2 : 0) : innerHeight - 2;
  const leg = c ? { c, x0: c.l + 4, x1: c.r - 4, y: top } : null;
  const look = LOOKS.of(ctx);
  const X = { run, S, W, D, P, look, sheet: dress(P), y: top, L: c ? c.l : 0, R: c ? c.r : innerWidth, leg, slant: !!c && c.room < 110 };
  await castPass(run, { legs: leg ? [leg] : null, stand: 6 }, async (C) => {
    X.C = C;
    const pose = C.pose;
    // the cloth blows to the left of the screen, whichever way the figure faces
    C.pose = (a, f, d) => {
      pose(a, f, d);
      const b = a.el.querySelector('img[data-look="windb"]'), g = a.el.querySelector('img[data-look="windf"]');
      if (b) b.style.visibility = a.d > 0 ? "" : "hidden";
      if (g) g.style.visibility = a.d < 0 ? "" : "hidden";
    };
    await ACTS[scene](X);
  });
  await run.sleep(900);
}

defineSeason({
  id: "medeltidsveckan-se",
  name: "Medeltidsveckan",
  aka: ["Medeltidsveckan på Gotland"],
  since: "0.3.7",
  cultures: ["sweden"],
  region: "Gotland",
  date: DATE.weekdayOnOrAfter(8, 2, 0, 8), // eight days from the Sunday on or after 2 August
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the blue knight", select: '[data-sf-actor="blue"]' },
    decor: { name: "the wall", id: "mv-wall", min: 1 },
  },
  internals: { MV_PAL, towerSide, wallLine, WALL_TINT, PULL, ART, sprites, SCENES, sceneOf, planOf, weatherOf, dress, fitOf, sceneOn, phaseKey, HITS, WALL, STALL },
});

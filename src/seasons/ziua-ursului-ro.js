// ziua-ursului-ro: Ziua Ursului, 2 February (the bear Moș Martin looks out of his den for his shadow: on a sunny day he sees it, sighs and goes back in; on a grey day he knocks the den down, dances, drinks at the water and goes about the forest)
//
// The sky at that moment chooses the scene: clear or partly cloudy is the bad
// sign. A den once knocked down stays down for the date (the date's record).
// The watcher far off answers with his cap. In the dark there is no forecast.
// With no card of 170 px the bear walks along the bottom of the screen. The
// bear is a wild bear: nothing is worn and nothing is done to him.

// ---- art
const ZU_PAL = {
  ...PAL,
  B: "#8a5a34", D: "#5f3b22", M: "#cfa374", E: "#1d130c", N: "#25170f", R: "#b4574c",
  t: "#6b4a2c", T: "#96703f", f: "#4a3020", L: "#7d8a4a", j: "#a7894a", g: "#8c7a62", G: "#6d5c49", K: "#1b120c",
  x: "#20222e", i: "#6f86a3", w: "#f4f8fd", v: "#9cc8ea", V: "#4f86b8", I: "#e6f4ff",
  C: "#6b665e", c: "#4f4b45", H: "#3d2b20", h: "#6a4d38", S: "#e8b48c", s: "#e8b48c", A: "#d9d6cf", P: "#3a3640", q: "#a57b48",
};
const WET_PAL = { ...ZU_PAL, B: "#6a4327", D: "#462c1a", M: "#ad855e" };
const FOG_PAL = { ...ZU_PAL, B: "#3b3029", D: "#2b221d", M: "#584a40", R: "#4a3430" };
// The bear's grid, facing right. On four legs he needs 30 rows (ground on row GR); upright he stands a head
// taller than the man and takes all BH rows (ground on row UG).
const BW = 36, BH = 37, LOW = 30, GR = 29, UG = BH - 1;
const blob = (g, cx, cy, rx, ry, ch) => {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++)
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++)
      if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1.05) px(g, x, y, ch);
};
const thick = (g, x0, y0, x1, y1, ch, w = 3) => {
  for (let i = 0; i < w; i++) for (let j = 0; j < w; j++) line(g, x0 + i - 1, y0 + j - 1, x1 + i - 1, y1 + j - 1, ch);
};
// A side-view head at (cx, cy) facing d; o: eye "open" | "shut", mouth open.
const headOn = (g, cx, cy, d, o = {}) => {
  blob(g, cx - 3 * d, cy - 4, 1.8, 1.8, "B"); px(g, cx - 3 * d, cy - 4, "M");
  blob(g, cx + 1 * d, cy - 5, 1.8, 1.8, "B"); px(g, cx + 1 * d, cy - 5, "M");
  blob(g, cx, cy, 4.6, 4.4, "B");
  if (o.ring !== false) for (let y = -3; y <= 3; y++) px(g, cx - Math.round(Math.sqrt(20 - y * y)) * d, cy + y, "D");
  blob(g, cx + 4 * d, cy + 2, 3, 2.1, "M");
  px(g, cx + 6 * d, cy + 1, "N"); px(g, cx + 7 * d, cy + 1, "N"); px(g, cx + 7 * d, cy + 2, "N");
  if (o.shut) { px(g, cx + d, cy - 1, "E"); px(g, cx + 2 * d, cy - 1, "E"); }
  else { px(g, cx + 2 * d, cy - 1, "E"); px(g, cx + 2 * d, cy - 2, "E"); }
  if (o.open) { for (let i = 2; i <= 6; i++) { px(g, cx + i * d, cy + 3, "R"); px(g, cx + i * d, cy + 4, "M"); } px(g, cx + 3 * d, cy + 5, "M"); px(g, cx + 4 * d, cy + 5, "M"); }
  else { px(g, cx + 4 * d, cy + 3, "D"); px(g, cx + 5 * d, cy + 3, "D"); }
};
const legOn = (g, x, top, dx, ch, lift = 0) => {
  thick(g, x, top, x + dx, GR - 2 - lift, ch, 3);
  hl(g, x + dx - 1, x + dx + 2, GR - lift, ch); hl(g, x + dx - 1, x + dx + 2, GR - 1 - lift, ch);
};
// A bear on four legs. o: legs [far rear, near rear, far front, near front] (dx), lift (which legs are off the
// ground), head [cx, cy, d], rear (rump higher), paw: "high" | "scratch" | "forward" | "down", dy (the body lower).
const quad = (o = {}) => {
  const g = grid(BW, LOW), dy = o.dy || 0, r = o.rear || 0, [a, b, c, d] = o.legs || [0, 0, 0, 0], lift = o.lift || [];
  const [hx, hy, hd] = o.head || [26, 18, 1];
  legOn(g, 9, 21, a, "D", lift[0]); if (!o.paw) legOn(g, 21, 21, c, "D", lift[2]); else legOn(g, 21, 21, c, "D");
  blob(g, 3, 17 + dy - r, 1.6, 1.6, "B");
  blob(g, 11, 19 + dy - r, 8.5, 6.2, "B");
  blob(g, 18, 19 + dy, 7.5, 6, "B");
  legOn(g, 6, 21, b, "B", lift[1]);
  for (let y = 0; y < 5; y++) px(g, 12 - (y > 2 ? y - 2 : 0), 20 + y + dy - r, "D");
  if (!o.paw) { legOn(g, 18, 21, d, "B", lift[3]); for (let y = 0; y < 4; y++) px(g, 16, 22 + y + dy, "D"); }
  headOn(g, hx, hy + dy, hd, o);
  if (o.paw === "high") { thick(g, 20, 24, 31, 22, "D", 5); thick(g, 20, 24, 31, 22, "B"); blob(g, 32, 21, 2.9, 2.7, "D"); blob(g, 32, 21, 2.3, 2.1, "B"); px(g, 34, 20, "M"); px(g, 34, 22, "M"); }
  if (o.paw === "scratch") { // the head bowed into the raised paw, which rubs its top
    thick(g, 21, 23, 23, 14, "D", 5); thick(g, 23, 14, hx, hy - 7, "D", 5); thick(g, 21, 23, 23, 14, "B", 3); thick(g, 23, 14, hx, hy - 7, "B", 3);
    blob(g, hx + 1, hy - 5, 3.4, 2.4, "D"); blob(g, hx + 1, hy - 5, 2.6, 1.6, "M");
  }
  if (o.paw === "forward") { thick(g, 20, 23, 31, 23, "B"); blob(g, 33, 23, 2.4, 2.2, "B"); px(g, 34, 24, "M"); }
  if (o.paw === "down") { thick(g, 20, 22, 30, 27, "B"); blob(g, 32, 27, 2.6, 2, "B"); px(g, 34, 28, "M"); px(g, 32, 28, "M"); }
  return out(g);
};
// Lying down, the chin on the paws.
const lying = (o = {}) => {
  const g = grid(BW, LOW);
  blob(g, 3, 23, 1.6, 1.6, "B");
  blob(g, 12, 24, 10, 5.4, "B"); blob(g, 18, 25, 6, 4.4, "B");
  blob(g, 8, 25, 4.5, 3.6, "D"); blob(g, 8, 25, 3.5, 2.8, "B"); hl(g, 9, 13, GR, "D");
  hl(g, 22, 33, GR, "B"); hl(g, 22, 33, GR - 1, "B"); hl(g, 24, 31, GR - 2, "B"); px(g, 33, GR, "M"); px(g, 31, GR, "M");
  headOn(g, 25, 22 + (o.low || 0), 1, o);
  if (o.ear) { blob(g, 22, 16, 1.6, 2.2, "B"); px(g, 22, 16, "M"); }
  return out(g);
};
// A bear facing the viewer on four legs, or from behind.
const facing = (back) => {
  const g = grid(BW, LOW);
  for (const x of [11, 23]) legOn(g, x, 21, 0, "D");
  blob(g, 17.5, 19, 9, 7, "B");
  for (const x of [13, 21]) legOn(g, x, 22, 0, "B");
  if (back) { blob(g, 13, 11, 2.2, 2.2, "B"); blob(g, 22, 11, 2.2, 2.2, "B"); blob(g, 17.5, 15, 5, 3, "D"); blob(g, 17.5, 15, 4, 2.4, "B"); blob(g, 17.5, 21, 2, 2.4, "M"); }
  else {
    blob(g, 12, 12, 2.4, 2.4, "B"); px(g, 12, 12, "M"); blob(g, 23, 12, 2.4, 2.4, "B"); px(g, 23, 12, "M");
    blob(g, 17.5, 17, 6.4, 5.8, "B"); blob(g, 17.5, 20, 3.4, 2.6, "M"); hl(g, 17, 18, 19, "N"); hl(g, 17, 18, 21, "D");
    for (const x of [15, 20]) { px(g, x, 15, "E"); px(g, x, 16, "E"); }
  }
  return out(g);
};
// Upright, facing the viewer. o: arms "rest" | "up" | "shrug", foot (which hind foot is off the ground: -1, 1), back.
const upright = (o = {}) => {
  const g = grid(BW, BH), f = o.foot || 0, drop = o.arms === "shrug" ? 2 : 0;
  for (const s of [-1, 1]) {
    const x = 17.5 + s * 4.5, up = f === s ? 4 : 0;
    thick(g, Math.round(x), 28, Math.round(x + s * (up ? 3 : 0)), UG - 2 - up, "D", 4);
    hl(g, Math.round(x + s * (up ? 3 : 0) - 2), Math.round(x + s * (up ? 3 : 0) + 2), UG - up, "B");
    hl(g, Math.round(x + s * (up ? 3 : 0) - 2), Math.round(x + s * (up ? 3 : 0) + 2), UG - 1 - up, "B");
  }
  blob(g, 17.5, 22, 7.8, 10.5, "B");
  if (!o.back) blob(g, 17.5, 24, 4.4, 7, "M");
  for (const s of [-1, 1]) {
    const sx = Math.round(17.5 + s * 6);
    if (o.arms === "up") { thick(g, sx, 17, sx + s * 5, 9, "B", 4); blob(g, sx + s * 6, 6, 2.4, 2.4, "B"); px(g, sx + s * 6, 6, "M"); px(g, sx + s * 6 + 1, 6, "M"); }
    else if (o.arms === "shrug") { blob(g, sx, 13, 3.4, 3, "B"); thick(g, sx + s, 14, sx + s * 6, 22, "B", 3); thick(g, sx + s * 6, 22, sx + s * 9, 17, "B", 3); hl(g, sx + s * 9 - 2, sx + s * 9 + 2, 15, "M"); hl(g, sx + s * 9 - 2, sx + s * 9 + 2, 16, "B"); }
    else { thick(g, sx, 17, sx + s, 26, "D", 3); blob(g, sx + s, 27, 1.8, 1.8, "B"); }
  }
  const cy = 7 + drop;
  for (const s of [-1, 1]) { blob(g, 17.5 + s * 5, cy - 4, 2.2, 2.2, "B"); if (!o.back) px(g, Math.round(17.5 + s * 5), cy - 4, "M"); }
  blob(g, 17.5, cy, 6, 5.4, "B");
  if (!o.back) {
    hl(g, 13, 22, cy + 5, "D");
    blob(g, 17.5, cy + 2.4, 3.2, 2.4, "M"); hl(g, 17, 18, cy + 1, "N"); hl(g, 17, 18, cy + 3, "D");
    for (const x of [15, 20]) { px(g, x, cy - 2, "E"); px(g, x, cy - 1, "E"); }
  } else blob(g, 17.5, 29, 2, 2, "M");
  return out(g);
};
// Upright from the side, facing right (his back to the wind). foot: 1 the far one up, -1 the near one, 0 none.
const sideUp = (foot, arms) => {
  const g = grid(BW, BH);
  const leg = (x, ch, up) => { thick(g, x, 28, x + (up ? 3 : 0), UG - 2 - up, ch, 4); hl(g, x - 1 + (up ? 3 : 0), x + 3 + (up ? 3 : 0), UG - up, ch); hl(g, x - 1 + (up ? 3 : 0), x + 3 + (up ? 3 : 0), UG - 1 - up, ch); };
  leg(18, "D", foot === 1 ? 4 : 0);
  blob(g, 9, 28, 1.6, 1.6, "B"); blob(g, 15, 23, 6.2, 11, "B");
  leg(13, "B", foot === -1 ? 4 : 0);
  if (arms) { thick(g, 17, 18, 25, 13, "D", 3); blob(g, 27, 11, 2.2, 2.2, "D"); thick(g, 16, 20, 24, 20, "B", 3); blob(g, 26, 18, 2.4, 2.4, "B"); px(g, 28, 17, "M"); }
  else { thick(g, 17, 19, 20, 28, "D", 3); blob(g, 20, 29, 2, 2, "B"); }
  headOn(g, 18, 8, 1);
  return out(g);
};
const WALK = [{ legs: [-3, 3, 3, -3] }, { legs: [0, 0, 0, 0], lift: [2, 0, 0, 2] }, { legs: [3, -3, -3, 3] }, { legs: [0, 0, 0, 0], lift: [0, 2, 2, 0] }];
const BEAR = [
  ...WALK.map(quad), quad(WALK[0]), quad(WALK[2]), quad(), // 0-6
  quad({ head: [28, 23, 1] }), // 7 looking down
  quad({ paw: "scratch", head: [27, 23, 1], shut: true }), // 8 scratching
  quad({ paw: "high", head: [24, 15, 1] }), // 9 a paw raised
  quad({ head: [25, 23, 1], dy: 2, shut: true, legs: [-2, 2, -2, 2] }), // 10 the sigh
  quad({ head: [25, 13, 1], open: true, shut: true }), // 11 yawn
  quad({ head: [27, 22, 1], rear: 6, legs: [0, 0, 5, 7], shut: true }), // 12 stretch
  quad({ head: [26, 12, 1] }), // 13 nose up
  quad({ head: [20, 13, -1] }), // 14 looking behind
  quad({ head: [28, 23, 1], rear: 2 }), // 15 drinking
  quad({ head: [28, 17, 1] }), // 16 head lifted
  quad({ head: [25, 17, 1], shut: true, legs: [-2, 1, -1, 2] }), quad({ head: [27, 20, 1], shut: true, legs: [1, -2, 2, -1], dy: -1 }), // 17 18 shake
  lying(), // 19
  upright(), upright({ arms: "up", foot: -1 }), upright({ arms: "up", foot: 1 }), // 20 21 22
  facing(false), facing(true), // 23 24
  upright({ arms: "shrug" }), upright({ back: true, arms: "up" }), // 25 26
  sideUp(0, false), sideUp(1, true), sideUp(-1, true), // 27 28 29
  quad({ paw: "down", head: [25, 18, 1] }), // 30 the swipe
  quad({ paw: "forward", head: [25, 16, 1] }), // 31 a paw held out
  quad({ shut: true }), // 32 blink
  lying({ shut: true, low: 1 }), lying({ shut: true, low: 1, ear: true }), // 33 34 asleep
  quad({ head: [26, 18, -1] }), // 35 head turned the other way, where it is
].map((f) => (f.length < BH ? [...Array(BH - f.length).fill(".".repeat(BW)), ...f] : f));
const F = { stand: 6, down: 7, scratch: 8, paw: 9, sigh: 10, yawn: 11, stretch: 12, sniff: 13, back: 14, drink: 15, lift: 16, shake: [17, 18], lie: 19, up: 20, dance: [21, 22], front: 23, rear: 24, shrug: 25, upBack: 26, side: 27, sideDance: [28, 29], swipe: 30, hold: 31, blink: 32, asleep: 33, twitch: 34, turned: 35 };
// The shadow of a sheet: what stands h rows above the ground lies 0.4 h below it, 0.9 h along.
const castShadow = (rows, w, depth) => {
  const g = grid(w, depth), H = rows.length - 1;
  rows.forEach((r, y) => [...r].forEach((ch, x) => {
    if (ch === ".") return;
    const h = H - y, xx = x + Math.round(h * 0.85), yy = Math.round(h * 0.34);
    px(g, xx, yy, "x"); px(g, xx + 1, yy, "x");
  }));
  return g.map((r) => r.join(""));
};
const SW = BW + 34, SD = 14, SHADE = "0.42";
const SHADOW_A = BEAR.map((f) => castShadow(f.slice(0, BH + 1), SW, SD));
const SHADOW_B = BEAR.map((f) => castShadow(mirror(f.slice(0, BH + 1)), SW, SD));
// Snow lying on the bear's back and head.
const BEAR_SNOW = snowTop(BEAR, { rel: true, maxRow: 11, thick: 2 });

// ---- the den: a low dome of branches and leaves against a bank, its dark mouth on the right
const DEN_W = 40, DEN_N = 24, DEN_H = 20, MOUTH = { wide: 29, narrow: 13 };
const dome = (W, snow) => {
  const g = grid(W, DEN_H), [, H] = pen(g), rx = W / 2 - 1, cx = W / 2 - 0.5;
  // the bank behind, at the card's end
  for (let y = 4; y < DEN_H; y++) H(0, Math.round((y - 4) * 0.6) + 4, y, y < 6 ? "L" : "G");
  for (let y = 0; y < DEN_H; y++) for (let x = 0; x < W; x++) if (((x - cx) / rx) ** 2 + ((y - 19) / 18) ** 2 <= 1) px(g, x, y, (x * 3 + y * 7) % 11 < 4 ? "f" : "t");
  // branches lying over one another, and dry leaves
  for (let i = 0; i < W; i += 4) { line(g, i, 19, i + 9, 4 + (i % 7), "T"); line(g, i + 7, 19, i - 1, 7 + (i % 5), "f"); }
  for (let y = 2; y < DEN_H - 1; y++) for (let x = 2; x < W - 2; x++) if (((x - cx) / rx) ** 2 + ((y - 19) / 18) ** 2 <= 0.92 && (x * 5 + y * 11) % 23 < 2) { px(g, x, y, "j"); px(g, x + 1, y, "L"); }
  for (const [x0, y0, x1, y1] of [[W * 0.2, 7, W * 0.12, 1], [W * 0.55, 3, W * 0.66, 0], [W * 0.75, 6, W * 0.92, 3]]) line(g, Math.round(x0), y0, Math.round(x1), y1, "T");
  // the mouth
  const m = W === DEN_W ? MOUTH.wide : MOUTH.narrow, mr = 7.5;
  for (let y = 6; y < DEN_H; y++) for (let x = 0; x < W; x++) if (((x - m - 1) / mr) ** 2 + ((y - 19) / 12) ** 2 <= 1) px(g, x, y, "K");
  if (snow) for (let x = 0; x < W; x++) { const y = g.findIndex((r) => r[x] !== "."); if (y >= 0 && y < 16) { px(g, x, y, "n"); px(g, x, y + 1, "n"); px(g, x, y + 2, "I"); } }
  return out(g);
};
// The fall: half way down, then a flat heap of branches.
const heap = (W, high, snow) => {
  const g = grid(W, DEN_H), [, H] = pen(g), base = DEN_H - 1, h = high ? 11 : 5;
  for (let y = 0; y < h; y++) H(2 + (h - 1 - y), W - 3 - (h - 1 - y) * 2, base - h + 1 + y, y % 2 ? "t" : "f");
  for (let i = 0, x = 3; x < W - 6; x += 5, i++) { line(g, x, base - (i % 3), x + 8, base - h + (i % 4), "T"); line(g, x + 5, base, x - 1, base - h + 2 + (i % 2), "f"); }
  for (let x = 4; x < W - 4; x += 3) px(g, x, base - ((x * 7) % h), x % 2 ? "j" : "L");
  for (let y = base - 6; y <= base; y++) H(0, Math.round((y - base + 6) * 0.6) + 1, y, y < base - 4 ? "L" : "G");
  if (snow) for (let x = 0; x < W; x++) { const y = g.findIndex((r) => r[x] !== "."); if (y >= 0 && x % 7 < 4) { px(g, x, y, "n"); px(g, x, y + 1, "I"); } }
  return out(g);
};
const denSheet = (W, snow) => [dome(W, snow), heap(W, true, snow), heap(W, false, snow)];
const DEN_ART = { den: denSheet(DEN_W, false), denSnow: denSheet(DEN_W, true), small: denSheet(DEN_N, false), smallSnow: denSheet(DEN_N, true) };
const DEN_SHADOW = { den: DEN_ART.den.map((f) => castShadow(f, DEN_W + 20, 8)), small: DEN_ART.small.map((f) => castShadow(f, DEN_N + 20, 8)) };

// ---- the watcher: an old shepherd in a long plain coat and a fur cap, a walking stick. Faces right.
const WW = 18, WH = 26;
// cap: "on" | "hands" | "low" (pulled over his ears) | "lifted"; o: collar, open, arm (the coat carried over it).
const watcherFrame = (step, cap, o = {}) => {
  const g = grid(WW, WH), [P, H, V] = pen(g), coat = o.arm ? "A" : "C", shade = o.arm ? "g" : "c";
  // legs and boots
  const [a, b] = [[-2, 2], [0, 0], [2, -2], [0, 0]][step] || [0, 0];
  thick(g, 7, 19, 7 + a, 23, "P", 2); thick(g, 10, 19, 10 + b, 23, "P", 2);
  H(5 + a, 8 + a, 25, "H"); H(8 + b, 11 + b, 25, "H"); H(5 + a, 7 + a, 24, "H"); H(8 + b, 10 + b, 24, "H");
  // the coat, long
  const end = o.arm ? 16 : 21;
  for (let y = 10; y <= end; y++) H(y < 12 ? 6 : y < 18 ? 5 : 4, y < 12 ? 11 : y < 18 ? 12 : 13, y, coat);
  V(5, 13, end, shade);
  if (o.open && !o.arm) V(10, 11, end, "A"); else V(10, 12, end, shade);
  // head, grey hair and moustache
  H(7, 11, 5, "S"); H(7, 11, 6, "S"); H(7, 11, 7, "S"); H(7, 11, 8, "S"); H(8, 10, 9, "S");
  V(6, 5, 8, "A"); P(10, 6, "E"); H(9, 11, 8, "A"); P(10, 9, "R");
  if (o.collar) { H(5, 7, 9, shade); H(5, 7, 8, shade); H(11, 12, 9, shade); }
  const capAt = (y, x = 0, ears) => { H(7 + x, 11 + x, y, "h"); H(6 + x, 12 + x, y + 1, "H"); H(6 + x, 12 + x, y + 2, "H"); H(6 + x, 12 + x, y + 3, "h"); if (ears) { for (let i = 4; i <= 7; i++) { H(5 + x, 6 + x, y + i, i === 7 ? "h" : "H"); P(12 + x, y + i, "H"); } } };
  if (cap === "lifted") { H(7, 11, 4, "A"); H(8, 10, 3, "A"); } else if (cap === "low" || cap === "down") { capAt(2, 0, true); for (let y = 7; y <= 11; y++) { H(5, 6, y, y > 9 ? "h" : "H"); P(12, y, "h"); } } else capAt(1, 0, false);
  // the stick, in the far hand
  V(15, 13, 25, "q"); H(14, 15, 12, "q"); thick(g, 11, 12, 14, 15, coat, 2); P(15, 15, "S"); P(14, 15, "S"); P(15, 16, "S");
  // the near arm
  if (cap === "hands" || cap === "low") { const y = cap === "low" ? 5 : 3; thick(g, 7, 12, 3, 9, shade, 2); thick(g, 3, 9, 5, y, shade, 2); H(5, 6, y, "S"); H(5, 6, y - 1, "S"); }
  else if (cap === "lifted") { thick(g, 7, 12, 3, 7, shade, 2); thick(g, 3, 7, 3, 2, shade, 2); H(2, 3, 1, "S"); capAt(-1, -5, false); H(1, 7, 2, "h"); }
  else { thick(g, 7, 12, 6, 17, shade, 2); H(6, 7, 18, "S"); }
  if (o.arm) { for (let y = 15; y <= 21; y++) H(3, 7, y, y < 17 ? "C" : "c"); H(3, 8, 14, "C"); }
  return out(g);
};
// 0-3 walk, 6 stand, 7 a hand on the cap, 8 the cap pulled down, 9 the cap lifted, 10-11 walking with it down
const WF = { stand: 6, hands: 7, low: 8, lifted: 9, walkLow: 10 };
const watcherSheet = (o) => [0, 1, 2, 3, 1, 3].map((s) => watcherFrame(s, "on", o)).concat([watcherFrame(1, "on", o), watcherFrame(1, "hands", o), watcherFrame(1, "low", o), watcherFrame(1, "lifted", o), watcherFrame(0, "down", o), watcherFrame(2, "down", o)]);
const WATCH = { "": watcherSheet({}), Wet: watcherSheet({ collar: true }), Open: watcherSheet({ open: true }), Hot: watcherSheet({ arm: true }) };
const watchShadow = (rows) => castShadow(rows, WW + 24, 10);
const watcherSnow = WATCH[""].map((f, i) => { const g = grid(WW + 2, WH + 2), [, H] = pen(g), r = f.findIndex((x) => /[hH]/.test(x)); const y = Math.max(0, r), lifted = i === WF.lifted; H(lifted ? 2 : 8, lifted ? 8 : 12, lifted ? 1 : y, "n"); H(lifted ? 3 : 8, lifted ? 7 : 12, lifted ? 0 : Math.max(0, y - 1), "I"); H(6, 7, 11, "n"); H(12, 13, 11, "n"); return out(g); });

// ---- small things
const ZED = [["yyyy", "..y.", ".y..", "yyyy"]];
const PUFF = [["..ii..", ".iwwi.", "iwwwwi", ".iiii."]];
const DROP = [[".V.", "VvV", "VvV", ".V."]];
const TWIG = [["..T..", "TTTTT", ".t..t"]];
const PRINT = [[".i.i.", "iiiii", ".iii."]];
// The water strip: tiles 8 wide; frames 0-1 ripples, 2-3 with a rim of ice.
const water = (k, ice) => Array.from({ length: 6 }, (_, y) => Array.from({ length: 8 }, (_, x) =>
  y === 0 ? (ice && (x + k) % 8 < 5 ? "I" : "V") : ice && y === 1 && (x + k * 3) % 8 < 3 ? "w" : y === 5 ? "V" : (x + y * 3 + k * 4) % 8 < 2 ? "w" : "v").join(""));
const WATER = [water(0, false), water(1, false), water(0, true), water(1, true)];

const art = (frames, o) => ({ frames, pal: ZU_PAL, ...o });
const flat = (frames) => art(frames, { ring: false });
const ART = {
  bear: art(BEAR), bearWet: { frames: BEAR, pal: WET_PAL }, bearFog: { frames: BEAR, pal: FOG_PAL },
  shadow: flat(SHADOW_A), shadowB: flat(SHADOW_B), bearSnow: flat(BEAR_SNOW),
  ...Object.fromEntries(Object.entries(DEN_ART).map(([k, f]) => [k, art(f)])),
  denShadow: flat(DEN_SHADOW.den), smallShadow: flat(DEN_SHADOW.small),
  ...Object.fromEntries(Object.entries(WATCH).map(([k, f]) => [`watcher${k}`, art(f)])),
  watcherShadow: flat(WATCH[""].map(watchShadow)), watcherSnow: flat(watcherSnow),
  zed: art(ZED), breath: flat(PUFF), drop: flat(DROP), twig: art(TWIG), print: flat(PRINT), water: flat(WATER),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
const SCENES = ["snore", "peek", "shadow", "out", "dance", "drink", "roam", "shrug"];
const isClear = (ctx) => ctx.family === "clear" || ctx.family === "partly";
// The row of one time of day: list (the scenes that take turns) and opener (grey, while the den stands).
function rowOf(ctx, clear, down) {
  const c = cell(ctx);
  if (c === 0 || c === 5) return { list: [down ? "roam" : "snore"] };
  if (c === 1) return { list: ["peek"] };
  if (clear) return { list: c === 2 ? [down ? "shrug" : "shadow"] : c === 3 ? (down ? ["shrug", "roam"] : ["shadow", "snore"]) : [down ? "roam" : "snore"] };
  const list = c === 2 ? ["out"] : c === 3 ? ["out", "dance", "drink"] : ["drink", "roam"];
  return { list, opener: !down && c !== 2 ? "out" : undefined };
}
// The scenes of a time of day, for the dialog (no record given): every one that sky or another, a standing den or a
// fallen one, can bring. With a record: what this sky plays.
function sceneOf(ctx, st) {
  const of = (clear, down) => { const r = rowOf(ctx, clear, down); return [...(r.opener ? [r.opener] : []), ...r.list]; };
  const all = st ? of(isClear(ctx), !!st.down) : [...of(isClear(ctx), false), ...of(!isClear(ctx), false), ...of(true, true)];
  return [...new Set(all)];
}
// The next sequence: st = the date's record ({ down, grey }), turn = how many turns this row has had.
// → { scene, walk, next (the turns after it), shadow (the sun's: 1 to the right, -1 to the left, 0 none) … }
function planOf(ctx, st = {}, turn = 0) {
  const clear = isClear(ctx), c = cell(ctx), day = c === 2 || c === 3, row = rowOf(ctx, clear, !!st.down);
  let scene, next = turn + 1;
  if (row.opener) { scene = row.opener; next = row.list[0] === "out" ? 1 : 0; } else scene = row.list[turn % row.list.length];
  const t = ctx.temperature, hot = Number.isFinite(t) && t >= 25, mild = Number.isFinite(t) ? t >= 10 : ["mild", "warm", "hot"].includes(ctx.band);
  const f = ctx.family;
  return {
    scene, next, clear, down: !!st.down,
    walk: !day ? "plain" : !clear ? "grey" : st.grey ? "plain" : "sunny",
    shadow: clear && day ? (ctx.rising === false ? -1 : 1) : 0,
    wet: f === "rain" || f === "storm" || f === "exceptional",
    storm: f === "storm" || f === "exceptional",
    snow: f === "snow",
    fog: f === "fog",
    frost: ctx.band === "freezing",
    ice: ctx.band === "freezing" && !mild,
    hot, mild,
  };
}
// Where things stand on a card w px wide (pure): "wide" from 240 px, "narrow" from 170, else null.
function stageOn(w) {
  if (w < 170) return null;
  const form = w >= 240 ? "wide" : "narrow", W = form === "wide" ? DEN_W : DEN_N;
  const mouth = 2 + 2 * (MOUTH[form] + 1);
  return { form, den: 2, denW: 2 * W + 4, mouth: mouth + 4, water: w >= 360 ? w - 70 : null };
}

const WATER_ID = "zu-water";

// ---- on the cards
function drawDen(box) {
  const S = sprites(), o = box.data, small = o.form === "narrow", sp = S[(small ? "small" : "den") + (o.snow ? "Snow" : "")];
  let html = "";
  if (o.sun) {
    const sh = S[small ? "smallShadow" : "denShadow"];
    html += frameHtml(sh, o.state, 2, box.h - 16, { attrs: 'data-shadow="den"', style: `opacity:${SHADE}` });
  }
  html += frameHtml(sp, o.state, 2, box.h - 16 - sp.h + 2, { attrs: `data-spot data-state="${o.state}"` });
  box.el.innerHTML = html;
}
function denOn(run, P, card) {
  const W = run.zu;
  if (!W.den || W.den.dead || W.den.data.el !== card.el) {
    if (W.den && !W.den.dead) return W.den;
    W.den = run.decorate({
      id: "zu-den", zone: "top", h: 60, inset: 0, sink: 16, reach: 6,
      data: { el: card.el, form: stageOn(card.width).form, state: 0, snow: false, sun: false },
      pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
      draw: drawDen, grow: (box) => fadeIn(box, 500), leave: fadeOut,
    });
  }
  return W.den;
}
const setDen = (d, o) => { if (d && !d.dead && Object.entries(o).some(([k, v]) => d.data[k] !== v)) { Object.assign(d.data, o); DECOR.redraw(d); } };
function waterOn(run, P, card, x, w) {
  const W = run.zu;
  if (!W.water || W.water.dead) {
    W.water = run.decorate({
      id: WATER_ID, zone: "top", h: 12, inset: 0, sink: 10,
      data: { el: card.el, x, w, ice: P.ice },
      pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
      draw: (box) => {
        const sp = sprites().water, k = box.data.ice ? 2 : 0;
        box.el.innerHTML = tilesHtml(sp, k, box.data.w, box.data.x, 0, { attrs: `data-water data-ice="${box.data.ice ? 1 : 0}"` });
        cycleTiles(box.el.firstChild, sp, k, 2, 1400);
      },
      grow: (box) => fadeIn(box, 500), leave: fadeOut,
    });
  }
  setDen(W.water, { ice: P.ice });
  return W.water;
}

// ---- the figures
const fade = (X, a, from, to, ms = 500) => { a.el.style.opacity = String(from); return X.C.move(a.el, [{ opacity: from }, { opacity: to }], ms).then((ok) => { if (ok) a.el.style.opacity = String(to); return ok; }); };
// The shadow of a figure, lying on the side away from the sun; it goes where the figure goes and takes its pose.
const shadowAt = (X, o, x, y, facing) => {
  const s = o.sun, sw = s.w, dir = o.dir;
  return { x: dir > 0 ? x - o.a.w / 2 + 2 + sw / 2 : x + o.a.w / 2 - 2 - sw / 2, y: y - 2 + s.h };
};
function pose(X, o, f, d = o.a.d) {
  X.C.pose(o.a, f, d);
  if (!o.sun) return;
  const same = d === o.dir;
  if (o.sunB && o.sunSame !== same) { X.C.swap(o.sun, same ? X.S.shadow : X.S.shadowB); o.sunSame = same; }
  X.C.pose(o.sun, f, o.dir);
  const p = shadowAt(X, o, o.a.x, o.a.y, d);
  X.C.place(o.sun, p.x, p.y, o.dir);
}
function place(X, o, x, y, d) { X.C.place(o.a, x, y, d); pose(X, o, F.stand, d); }
// Out of the mouth and into it: what lies left of the mouth line (screen px) is not seen.
const clipAt = (a, line, x) => `inset(-60px -60px -60px ${Math.max(0, Math.round(line - (x - a.w / 2)))}px)`;
function hideAt(o, line) {
  for (const a of [o.a, o.sun]) if (a) a.el.sq.style.clipPath = line == null ? "" : clipAt(a, line, a.x);
  o.line = line;
}
async function walk(X, o, x) {
  const { C, L, run } = X, a = o.a, x0 = a.x, d = x > x0 ? 1 : -1, ms = (Math.abs(x - x0) / a.speed) * 1000, step = [];
  if (Math.abs(x - x0) < 1) return true;
  if (o.sun) pose(X, o, F.stand, d);
  const cut = o.line == null ? [] : [a, o.sun].filter(Boolean).map((k) => [k, k.x - x0]);
  if (o.sun) {
    const to = shadowAt(X, o, x, a.y, d);
    o.sun.speed = a.speed;
    step.push(C.walk(o.sun, null, to.x));
    o.sun.el.fl.style.transform = o.dir < 0 ? "scaleX(-1)" : ""; // the walk turns the figure, never the way a shadow falls
  }
  for (const [k, off] of cut) { // no fill: once walked, the style holds, and hideAt can take it off
    run.fx(k.el.sq, Array.from({ length: 9 }, (_, i) => ({ clipPath: clipAt(k, o.line, x0 + off + ((x - x0) * i) / 8) })), { duration: ms });
    k.el.sq.style.clipPath = clipAt(k, o.line, x + off);
  }
  step.push(C.walk(a, L, x));
  const ok = (await Promise.all(step)).every(Boolean);
  if (ok) pose(X, o, F.stand, d);
  return ok;
}
// A breath in the frost: a small cloud from the mouth, away from the face.
const puffOut = (X, x, y, d, ahead = 0) => rise(X.run, X.run.stage, X.S.breath, x + d * 6, y + 4, { dx: d * (12 + ahead), up: 8, ms: 1100, clear: true });
const mouthOf = (a, up) => ({ x: a.x + a.d * (up ? 4 : 32), y: a.y - (up ? a.h - 24 : 22) });
function breathes(X, a, at) {
  if (!X.P.frost) return;
  let next = 0, last = null;
  follow(X.run, a.el, (pos) => {
    const now = performance.now(), was = last;
    last = { x: pos.x, now };
    if (now < next || !shown(a.el)) return;
    next = now + 1500;
    const m = at(a, pos);
    // walking, he would catch up with it: it travels ahead at his own pace
    const pace = was && now > was.now ? Math.min(60, Math.abs(pos.x - was.x) / (now - was.now) * 1100) : 0;
    if (m) puffOut(X, m.x, m.y, pos.d, pace);
  }, 200);
}
const HERO = { name: "bear" }; // written out for the self-test's conformance check
function bear(X, sun) {
  const { C, S, P, run, look } = X, skin = P.fog ? S.bearFog : P.wet ? S.bearWet : S.bear;
  const dir = sun || 0;
  const shade = dir ? C.actor(S.shadow, "shadow", { speed: X.speed }) : null;
  const a = C.actor(skin, HERO.name, { speed: X.speed, cycle: 620, dress: (el) => LOOKS.dress(run, el, look, { umbrella: null, glow: 90 }) });
  const o = { a, sun: shade, sunB: true, sunSame: true, dir, line: null };
  if (shade) { shade.el.style.opacity = "0"; shade.el.sq.style.opacity = SHADE; }
  a.el.style.opacity = "0";
  X.bear = o;
  breathes(X, a, (a, pos) => { const f = a.el.dataset.pose; return f === "up" ? { x: pos.x + pos.d * 16, y: pos.top + 24 } : f === "away" ? null : { x: pos.x + pos.d * 30, y: pos.top + a.h - 22 }; });
  if (P.snow) prints(X, a);
  return o;
}
const show = (X, o, to = 1, ms = 500) => Promise.all([o.a, o.sun].filter(Boolean).map((a) => fade(X, a, 1 - to, to, ms)));
// Paw prints in the snow behind him.
function prints(X, a) {
  let last = null;
  follow(X.run, a.el, (pos) => {
    if (!shown(a.el) || (last != null && Math.abs(pos.x - last) < 14)) return;
    last = pos.x;
    const el = frameEl(X.S.print, 0, pos.x - pos.d * 20, pos.y - 1);
    X.run.stage.appendChild(el);
    X.run.fx(el, [{ opacity: 0.9 }, { opacity: 0.9, offset: 0.7 }, { opacity: 0 }], { duration: 5000, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
  }, 120);
}
// The watcher on a neighbouring card, far from the bear.
function watcher(X) {
  const { C, S, P, run, look, watch } = X;
  if (!watch) return null;
  const sheet = S[`watcher${P.hot ? "Hot" : P.wet ? "Wet" : P.mild ? "Open" : ""}`];
  const shade = P.shadow ? C.actor(S.watcherShadow, "watchershadow") : null;
  const a = C.actor(sheet, "watcher", { speed: 34, cycle: 640, dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: null, glow: 70 });
    if (P.snow) run.wear(el, S.watcherSnow, null, null, "snow");
  } });
  const y = watch.y, x = watch.x, d = -1;
  C.place(a, x, y, d);
  C.pose(a, WF.stand, d);
  const w = { a, shade, y, x };
  if (shade) { shade.el.sq.style.opacity = SHADE; shadeWatcher(X, w); shade.el.style.opacity = "0"; fade(X, shade, 0, 1); }
  a.el.style.opacity = "0";
  fade(X, a, 0, 1);
  if (P.frost) {
    let next = 0;
    follow(run, a.el, (pos) => { const now = performance.now(); if (now < next || !shown(a.el)) return; next = now + 1900; puffOut(X, pos.x + pos.d * 8, pos.top + 16, pos.d); }, 300);
  }
  return w;
}
function shadeWatcher(X, w) {
  const s = w.shade, dir = X.P.shadow, a = w.a;
  X.C.pose(s, X.C.halted ? 6 : WF.stand, dir);
  X.C.place(s, dir > 0 ? a.x - a.w / 2 + 2 + s.w / 2 : a.x + a.w / 2 - 2 - s.w / 2, a.y - 2 + s.h, dir);
}
const wpose = (X, w, f) => { if (w) X.C.pose(w.a, f, w.a.d); };
// Off the card's end and gone. capDown: pulled over his ears, and it stays so as he walks.
async function watcherGoes(X, w, capDown) {
  if (!w) return true;
  const { C } = X, to = w.x + 30;
  if (capDown) { w.a.carry = WF.walkLow; w.a.cycle = 1280; }
  const steps = [C.walk(w.a, null, to)];
  if (w.shade) { w.shade.speed = w.a.speed; steps.push(C.walk(w.shade, null, w.shade.x + 30)); }
  X.run.later(400, () => { if (!C.halted) { fade(X, w.a, 1, 0, 450); if (w.shade) fade(X, w.shade, 1, 0, 450); } });
  const ok = (await Promise.all(steps)).every(Boolean);
  return ok && C.wait(300);
}
const zeds = (X, x, y, n) => {
  for (let i = 0; i < n; i++) rise(X.run, X.run.stage, X.S.zed, x + i * 5, y - i * 3, { dx: 14, up: 26, ms: 2200, delay: i * 700, clear: true });
};

// ---- the scenes
// Where the den is: → { x(u) from its card end, line (the mouth), y }.
function yard(X) {
  const c = X.card, s = stageOn(c.width), y = c.top - (c.cap ? 2 : 0);
  return { ...s, c, y, l: c.l, line: c.l + s.mouth, end: c.r - 36, hidden: c.l + s.mouth - 36, out: c.l + s.mouth + (s.form === "wide" ? 44 : 4) };
}
// His nose at the mouth, then as much of him as `d` px past it.
async function peekOut(X, o, Y, d, ms) {
  const x = Y.line - 36 + d;
  o.a.speed = Math.max(8, (Math.abs(x - o.a.x) / ms) * 1000);
  if (o.sun) o.sun.speed = o.a.speed;
  return walk(X, o, x);
}
function enterDen(X, sun) {
  const Y = yard(X), o = bear(X, sun);
  place(X, o, Y.hidden, Y.y, 1);
  hideAt(o, Y.line);
  return { Y, o };
}
// Off along the card to its far end, and gone.
async function goAway(X, o, x) {
  o.a.speed = X.speed * 1.2;
  hideAt(o, null);
  X.run.later(Math.max(0, (Math.abs(x - o.a.x) / o.a.speed) * 1000 - 500), () => { if (!X.C.halted) show(X, o, 0); });
  return walk(X, o, x);
}

async function snore(X) {
  const { C, run, S } = X, Y = yard(X), o = bear(X, 0), d = X.den;
  place(X, o, Y.line - 36 + 30, Y.y, 1);
  pose(X, o, F.asleep, 1);
  hideAt(o, Y.line);
  o.a.el.dataset.pose = "away";
  await $(show(X, o, 1, 800).then(() => !C.halted));
  const dome = d.boxes.get(X.card.el);
  if (dome) for (const el of dome.el.querySelectorAll("[data-spot]")) run.fx(el, [{ transform: "scaleY(1)" }, { transform: "scaleY(1.08)" }, { transform: "scaleY(1)" }], { duration: 2800, iterations: 4, easing: "ease-in-out" });
  for (let i = 0; i < 4; i++) {
    zeds(X, Y.line + 22, Y.y - 24, 2);
    await $(C.wait(1500));
    if (i % 2) { pose(X, o, F.twitch, 1); await $(C.wait(350)); pose(X, o, F.asleep, 1); }
    await $(C.wait(1200));
  }
  await $(show(X, o, 0, 700).then(() => !C.halted));
}
async function peek(X) {
  const { C } = X, { Y, o } = enterDen(X, 0);
  show(X, o, 1, 200);
  o.a.el.dataset.pose = "away";
  await $(C.wait(900));
  await $(peekOut(X, o, Y, 7, 1200)); // the nose
  for (let i = 0; i < 2; i++) { // sniffs twice
    X.run.fx(o.a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-5px)" }, { transform: "translateY(0px)" }, { transform: "translateY(-5px)" }, { transform: "translateY(0px)" }], { duration: 800 });
    await $(C.wait(1200));
  }
  await $(peekOut(X, o, Y, 30, 1400)); // the head
  const at = async (f, ms) => { pose(X, o, f, 1); return C.wait(ms); };
  await $(at(F.blink, 250)); await $(at(F.stand, 500)); await $(at(F.blink, 250)); await $(at(F.stand, 700));
  await $(at(F.turned, 1300)); // left
  await $(at(F.stand, 1000)); // right
  await $(at(F.sniff, 1800)); // up at the sky
  await $(at(F.stand, 700));
  await $(at(F.blink, 250)); await $(at(F.stand, 600));
  await $(peekOut(X, o, Y, 0, 1500));
}
async function shadow(X) {
  const { C, P, S } = X, narrow = X.form === "narrow";
  const Y = yard(X);
  const dir = P.shadow || 1;
  const o = bear(X, dir);
  place(X, o, Y.hidden, Y.y, 1);
  hideAt(o, Y.line);
  const w = watcher(X);
  show(X, o, 1, 900);
  const at = async (f, ms, d = o.a.d) => { pose(X, o, f, d); return C.wait(ms); };
  await $(C.wait(700));
  if (!narrow) {
    o.a.speed = 26;
    await $(walk(X, o, Y.out - 16));
    hideAt(o, null);
    await $(at(F.stretch, 1700));
    await $(at(F.yawn, 1700));
    await $(walk(X, o, Y.out + 6)); // two steps
    if (dir !== o.a.d) await $(at(F.stand, 300, dir));
    await $(at(F.down, 1800, dir)); // and sees it
  } else {
    await $(peekOut(X, o, Y, 34, 2200));
    await $(at(F.yawn, 1700, 1));
    await $(at(F.down, 1800, 1));
  }
  // he lifts a paw: the shadow lifts a paw
  const d = narrow ? 1 : dir;
  await $(at(F.paw, 1600, d));
  await $(at(F.down, 700, d));
  await $(at(F.paw, 900, d));
  await $(at(F.down, 500, d));
  // he scratches his head
  for (let i = 0; i < 3; i++) { await $(at(F.scratch, 450, d)); await $(C.move(o.a.el.fr, [{ transform: "translateX(0px)" }, { transform: "translateX(-3px)" }, { transform: "translateX(0px)" }], 300)); }
  // the sigh: one breath, shoulders down
  pose(X, o, F.sigh, d);
  const m = mouthOf(o.a);
  puffOut(X, m.x, m.y + 8, d);
  await $(C.wait(1900));
  // round, and in, rump last
  await $(at(F.front, 350, d));
  pose(X, o, F.stand, -1);
  if (!narrow) { hideAt(o, Y.line); }
  o.a.speed = 30;
  if (o.sun) o.sun.speed = 30;
  X.run.later(Math.max(0, ((o.a.x - Y.hidden) / 30) * 1000 - 900), () => { if (!C.halted) show(X, o, 0, 900); });
  if (narrow) await $(peekOut(X, o, Y, -4, 2000));
  else await $(walk(X, o, Y.hidden));
  zeds(X, Y.line + 8, Y.y - 26, 3);
  if (w) {
    await $(C.wait(500));
    wpose(X, w, WF.hands);
    await $(C.wait(700));
    wpose(X, w, WF.low);
    await $(C.wait(1500));
    await $(watcherGoes(X, w, true));
  } else await $(C.wait(2600));
}
// The dome goes, in two swipes of a paw: down is remembered as it starts to fall.
async function swipes(X, o) {
  const { C, S, run } = X, c = X.card;
  for (let i = 0; i < 2; i++) {
    pose(X, o, F.paw, -1);
    await $(C.wait(600));
    pose(X, o, F.swipe, -1);
    if (!X.P.down) { diaryMark(X.D, "down"); setDen(X.den, { state: i ? 2 : 1 }); }
    puff(run, o.a.x - 34, o.a.y - 14, { n: 8, spread: 34, colour: X.P.snow ? "#eef4fa" : "#96703f" });
    await $(C.wait(600));
  }
  return true;
}
async function out_(X) {
  const { C, P } = X, Y = yard(X), o = bear(X, 0);
  const down = P.down;
  setDen(X.den, { state: down ? 2 : 0 });
  if (!down) { place(X, o, Y.hidden, Y.y, 1); hideAt(o, Y.line); }
  const w = watcher(X);
  if (!down) show(X, o, 1, 900);
  o.a.speed = P.fog ? 18 : 26;
  const at = async (f, ms, d = o.a.d) => { pose(X, o, f, d); return C.wait(ms); };
  if (down) await $(fromHeap(X, o, Y));
  else {
    await $(C.wait(600));
    await $(walk(X, o, Y.out + 8));
    hideAt(o, null);
  }
  o.a.speed = P.fog ? 18 : 26;
  if (P.fog) { await $(at(F.sniff, 900)); C.swap(o.a, P.wet ? X.S.bearWet : X.S.bear); }
  await $(at(F.down, 1600, 1)); // at his feet
  // once round on the spot
  await $(at(F.front, 450, 1)); await $(at(F.stand, 450, -1)); await $(at(F.rear, 450, -1)); await $(at(F.stand, 450, 1));
  await $(at(F.back, 1700, 1)); // behind him: nothing
  await $(at(F.front, 300, 1));
  await $(at(F.stand, 400, -1));
  // to the den, within a paw's reach
  if (X.form === "wide") await $(walk(X, o, Y.line + 30));
  pose(X, o, F.stand, -1);
  await $(swipes(X, o));
  // up on his hind legs; the watcher lifts his cap
  await $(at(F.stand, 400, 1));
  if (X.form === "wide") { o.a.speed = 26; await $(walk(X, o, Y.out + 26)); }
  o.a.el.dataset.pose = "up";
  await $(at(F.up, 500, 1));
  wpose(X, w, WF.lifted);
  await $(at(F.dance[0], 700, 1)); await $(at(F.dance[1], 700, 1)); await $(at(F.up, 900, 1));
  wpose(X, w, WF.stand);
  delete o.a.el.dataset.pose;
  await $(at(F.stand, 400, 1));
  const away = [goAway(X, o, Y.end), C.wait(600).then((ok) => ok && watcherGoes(X, w))];
  if ((await Promise.all(away)).some((r) => !r)) throw STOP;
}
// From behind the fallen heap: he fades in there, a copy of the heap drawn before him, and walks out. The copy
// lies exactly on the den's and goes once he is clear of it, so that a paw can reach over the heap afterwards.
async function fromHeap(X, o, Y) {
  const { C, S, P } = X, sheet = S[(X.form === "narrow" ? "small" : "den") + (P.snow ? "Snow" : "")];
  setDen(X.den, { state: 2 });
  const front = C.actor(sheet, "heap");
  C.place(front, Y.l + 2 + front.w / 2, Y.y, 1);
  C.pose(front, 2, 1);
  front.el.style.opacity = "0";
  fade(X, front, 0, 1);
  place(X, o, Y.l + 2 + front.w / 2, Y.y, 1);
  show(X, o, 1, 900);
  o.a.speed = 28;
  const clear = Y.l + 2 + front.w + o.a.w / 2;
  if (!(await C.wait(700)) || !(await walk(X, o, Math.min(Math.max(Y.out + 24, clear), Y.end)))) return false;
  front.el.remove();
  return true;
}
async function shake(X, o) {
  const { C, run } = X;
  for (let i = 0; i < 7; i++) {
    pose(X, o, F.shake[i % 2], o.a.d);
    run.fx(o.a.el.fr, [{ transform: "rotate(0deg)" }, { transform: `rotate(${i % 2 ? 9 : -9}deg)` }, { transform: "rotate(0deg)" }], { duration: 190 });
    if (i === 2) {
      for (const k of o.a.el.querySelectorAll('[data-look="backsnow"]')) k.remove();
    }
    if (X.P.wet || X.P.snow) puff(run, o.a.x + (i % 2 ? 14 : -14), o.a.y - 30, { n: 6, spread: 40, colour: X.P.snow ? "#e3eefb" : "#6fa8dc" });
    await $(C.wait(190));
  }
  pose(X, o, F.stand, o.a.d);
  return true;
}
const snowOn = (X, o, ms) => { if (X.P.snow) X.run.later(ms, () => { if (!X.C.halted && !X.run.dead) X.C.wear(o.a, X.S.bearSnow, "backsnow"); }); };
// The wind in a storm rolls the twigs of the heap, all one way.
function twigs(X, Y, n) {
  if (!X.P.storm) return;
  for (let i = 0; i < n; i++) {
    const el = frameEl(X.S.twig, 0, 0, 0), x = Y.l + 30 + i * 12, at = (u, h, r) => ({ transform: `translate(${Math.round(x + u)}px,${Y.y - 7 - h}px) rotate(${r}deg)`, opacity: u > 120 ? 0 : 1 });
    X.run.stage.appendChild(el);
    X.run.fx(el, [at(0, 0, 0), at(35, 10, 180), at(70, 0, 360), at(105, 6, 540), at(140, 0, 720)], { duration: 2400, delay: i * 1900, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
  }
}
async function dance(X) {
  const { C, P } = X, Y = yard(X), o = bear(X, 0);
  snowOn(X, o, 300);
  twigs(X, Y, 6);
  await $(C.wait(300));
  await $(fromHeap(X, o, Y));
  hideAt(o, null);
  const at = async (f, ms, d = o.a.d) => { pose(X, o, f, d); return C.wait(ms); };
  const pair = P.storm ? F.sideDance : F.dance;
  o.a.el.dataset.pose = "up";
  await $(at(P.storm ? F.side : F.up, 500, 1));
  const steps = async (n) => { for (let i = 0; i < n; i++) if (!(await at(pair[i % 2], 650, 1))) return false; return true; };
  await $(steps(3));
  if (X.form === "wide") { // once round, and three more (a narrow card: three steps on the spot)
    if (!P.storm) { await $(at(F.side, 450, 1)); await $(at(F.upBack, 550, 1)); await $(at(F.side, 450, -1)); await $(at(F.up, 400, 1)); }
    await $(steps(3));
  }
  delete o.a.el.dataset.pose;
  await $(at(F.stand, 600, 1));
  await $(shake(X, o));
  await $(C.wait(800));
  await $(goAway(X, o, Y.end));
}
async function shrug(X) {
  const { C } = X, Y = yard(X);
  const dir = X.P.shadow || 1;
  const o = bear(X, dir);
  await $(C.wait(300));
  await $(fromHeap(X, o, Y));
  hideAt(o, null);
  const at = async (f, ms, d = o.a.d) => { pose(X, o, f, d); return C.wait(ms); };
  await $(at(F.down, 1800, dir)); // at his shadow
  await $(at(F.stand, 300, -1));
  await $(at(F.down, 1500, -1)); // at the heap
  await $(at(F.front, 350, 1));
  o.a.el.dataset.pose = "up";
  await $(at(F.up, 450, 1));
  await $(at(F.shrug, 2100, 1)); // both shoulders
  await $(at(F.up, 400, 1));
  delete o.a.el.dataset.pose;
  await $(at(F.stand, 500, 1));
  o.a.el.dataset.pose = "away";
  await $(at(F.lie, 2000, 1)); // down in the sun, his chin on his paws
  await $(at(F.asleep, 2000, 1));
  await $(at(F.lie, 500, 1));
  delete o.a.el.dataset.pose;
  await $(at(F.stand, 500, 1));
  await $(goAway(X, o, Y.end));
}
// At the water: he walks to the strip from the card's end, drinks, looks along it and goes on.
async function drink(X) {
  const { C, S, P, run } = X, { card, x, w } = X.water, y = card.top - (card.cap ? 2 : 0);
  const o = bear(X, 0), sameCard = card.el === (X.card && X.card.el);
  if (X.den) setDen(X.den, { state: 2 });
  const stand = card.l + x + 2, start = sameCard ? yard(X).line + 24 : card.l + 34;
  place(X, o, start, y, 1);
  show(X, o, 1, 500);
  o.a.speed = X.speed;
  await $(walk(X, o, Math.max(start, stand)));
  const tip = () => o.a.x + 30, n = P.hot ? 7 : 4;
  const rings = () => {
    const el = document.createElement("div");
    el.dataset.zu = "ring";
    Object.assign(el.style, { position: "absolute", left: "0", top: "0", width: "22px", height: "8px", border: "2px solid #2f6894", borderRadius: "50%", boxShadow: "0 0 0 1px #e6f4ff" });
    run.stage.appendChild(el);
    const at = (s, op) => ({ transform: `translate(${Math.round(tip() - 13)}px,${y + 1}px) scale(${s})`, opacity: op });
    run.fx(el, [at(0.4, 1), at(2, 0)], { duration: 1200, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
  };
  for (let i = 0; i < n; i++) {
    pose(X, o, F.drink, 1);
    o.a.el.dataset.pose = "away";
    rings();
    await $(C.wait(500));
    X.run.fx(o.a.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(2px)" }, { transform: "translateY(0px)" }], { duration: 400 });
    await $(C.wait(550));
  }
  delete o.a.el.dataset.pose;
  pose(X, o, F.lift, 1);
  for (let i = 0; i < 6; i++) rise(run, run.stage, S.drop, tip() - 2 + (i % 2) * 6, y - 8, { dx: 0, up: -14, ms: 600, delay: i * 250, clear: true });
  await $(C.wait(1700));
  pose(X, o, F.sniff, 1); // along the river
  await $(C.wait(1200));
  pose(X, o, F.turned, 1);
  await $(C.wait(900));
  if (P.wet) await $(shake(X, o));
  await $(goAway(X, o, Math.max(o.a.x + 30, card.r - 30)));
}
// About the forest: along one card from end to end, a stop to sniff the air.
async function roam(X) {
  const { C, P } = X, c = X.roamCard, y = c.top - (c.cap ? 2 : 0), o = bear(X, P.shadow);
  if (X.den) setDen(X.den, { state: 2 });
  place(X, o, c.l + 36, y, 1);
  show(X, o, 1, 500);
  o.a.speed = Math.max(34, (c.width - 72) / 24);
  snowOn(X, o, 300);
  await $(walk(X, o, c.l + Math.round(c.width * 0.5)));
  for (let i = 0; i < 2; i++) { pose(X, o, F.sniff, 1); await $(C.wait(700)); pose(X, o, F.stand, 1); await $(C.wait(300)); }
  o.a.speed = Math.max(34, (c.width - 72) / 24);
  await $(goAway(X, o, c.r - 36));
}
// No card wide enough: along the bottom of the screen.
async function along(X, kind) {
  const { C, L, P } = X, y = L.y, w = innerWidth;
  const o = bear(X, P.shadow);
  const mid = Math.round(w / 2);
  X.speed = Math.max(45, w / 20);
  o.a.speed = X.speed;
  place(X, o, -40, y, 1);
  o.a.el.style.opacity = "1";
  if (o.sun) o.sun.el.style.opacity = "1";
  const at = async (f, ms, d = o.a.d) => { pose(X, o, f, d); return C.wait(ms); };
  await $(walk(X, o, mid));
  if (kind === "sunny") {
    await $(at(F.down, 2200, o.dir));
    await $(at(F.front, 500, 1));
    for (let i = 0; i < 2; i++) { await $(at(F.front, 100, 1)); await $(C.move(o.a.el.fr, [{ transform: "translateX(0px)" }, { transform: "translateX(-5px)" }, { transform: "translateX(5px)" }, { transform: "translateX(0px)" }], 600)); }
    await $(at(F.stand, 300, -1));
    await $(walk(X, o, -40));
  } else if (kind === "grey") {
    diaryMark(X.D, "grey");
    o.a.el.dataset.pose = "up";
    await $(at(F.up, 700, 1));
    for (let i = 0; i < 3; i++) await $(at(F.dance[i % 2], 700, 1));
    await $(at(F.up, 500, 1));
    delete o.a.el.dataset.pose;
    await $(at(F.stand, 500, 1));
    await $(walk(X, o, w + 40));
  } else {
    for (let i = 0; i < 2; i++) { await $(at(F.sniff, 700, 1)); await $(at(F.stand, 300, 1)); }
    await $(walk(X, o, w + 40));
  }
}

// ---- the cards of a sequence
const roomy = (run) => DECOR.forPass(run.owner).filter((c) => c.room >= 66);
function cardsFor(run, scene) {
  const all = roomy(run), W = run.zu;
  const spot = { w: 100, up: 50 };
  let home = all.find((c) => c.el === W.el);
  if (!home) {
    let pool = blankFirst(upperCards(all, 240, 0.9), spot);
    if (!pool.length) pool = blankFirst(upperCards(all, 170, 0.9), spot);
    home = pool[0] || null;
    W.el = home && home.el;
  }
  if (!home) return null;
  // the watcher: a neighbouring card, else the far end of a long one
  const near = all.filter((c) => c.el !== home.el && c.width >= 80).sort((a, b) => Math.abs(a.top - home.top) + Math.abs(a.l - home.l) - Math.abs(b.top - home.top) - Math.abs(b.l - home.l));
  const by = near[0];
  const yOf = (c) => c.top - (c.cap ? 2 : 0);
  const watch = by ? { x: by.r - 46, y: yOf(by) } : home.width >= 360 ? { x: home.r - 46, y: yOf(home) } : null;
  const stage = stageOn(home.width);
  const other = near.filter((c) => c.width >= 140 && c.el !== (by && by.el))[0] || near.find((c) => c.width >= 140);
  // clear of the man where it has to share his card
  const water = stage.water != null ? { card: home, x: stage.water, w: 68 } : other ? { card: other, x: Math.round(other.width * (other === by ? 0.3 : 0.55)), w: Math.min(68, Math.round(other.width * 0.3)) } : null;
  if (scene === "drink" && !water) return null;
  return { card: home, form: stage.form, watch, water, roamCard: scene === "roam" ? (blankFirst(upperCards(all, 170, 0.9), spot)[0] || home) : null };
}

async function bearsDay(run, ctx) {
  if (!(await run.settle(800))) return;
  const W = run.zu || (run.zu = {}), D = diaryOf(run, "zuDate", { turn: {} });
  const key = `${cell(ctx)}:${isClear(ctx)}`, P = planOf(ctx, D.st, D.turn[key] || 0);
  const S = sprites(), scene = P.scene;
  const on = cardsFor(run, scene);
  // The den stands at its card's left end, so its shadow can only fall to the right; one sun: all of them do.
  if (on && P.shadow) P.shadow = 1;
  const speed = 30 * (P.storm ? LOOKS.HURRY : 1);
  if (on) {
    D.turn[key] = P.next;
    if (!P.clear && scene === "out") diaryMark(D, "grey");
  }
  if (W.den && !W.den.dead) setDen(W.den, { snow: P.snow, sun: !!P.shadow, state: D.st.down ? 2 : 0 });
  let den = null;
  if (on && scene !== "drink" && scene !== "roam") den = denOn(run, P, on.card);
  else if (on && D.st.down) den = denOn(run, P, on.card);
  setDen(den, { snow: P.snow, sun: !!P.shadow, state: D.st.down ? 2 : 0 });
  if (on && on.water) waterOn(run, P, on.water.card, on.water.x, on.water.w); // the river stands
  const L = !on ? { ...edgeLeg(1, 40), y: innerHeight - (P.shadow ? 24 : 6) } : cardLeg(on.card, 1, 8);
  return castPass(run, { legs: on ? [L] : null, speed, cycle: 620, stand: F.stand }, async (C) => {
    const X = { run, ctx, P, S, C, L, D, look: LOOKS.of(ctx), speed, den, ...(on || {}) };
    if (!on) return along(X, P.walk);
    if (!(await C.wait(250))) return false;
    const play = { snore, peek, shadow, out: out_, dance, drink, roam, shrug }[scene];
    run.stage.dataset.zuScene = scene;
    await play(X);
    return true;
  });
}

defineSeason({
  id: "ziua-ursului-ro",
  name: "Ziua Ursului",
  since: "0.3.7",
  aka: ["Stretenia", "Martinul cel Mare", "Întâmpinarea Domnului"],
  cultures: ["romania"],
  date: DATE.fixed(2, 2),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: bearsDay,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "cloudy", phase: "morning" },
    actor: { name: "the bear", select: '[data-sf-actor="bear"]' },
    decor: { name: "the den", id: "zu-den", min: 1 },
  },
  internals: { ART, ZU_PAL, BEAR, F, WF, WATCH, DEN_ART, SCENES, rowOf, sceneOf, planOf, stageOn, sprites },
});

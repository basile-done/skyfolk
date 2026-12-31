// Skyfolk 0.3.6, show file "patriots-day-us": built from src/seasons/patriots-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "patriots-day-us";
export const helpers = ["diary","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, NAMES, PAL, actorAt, blankFirst, breath, byTop, cardLeg, castPass, defineSeason, diaryMark, diaryOf, edgeLeg, fadeFrame, fadeIn, fadeOut, footsteps, frameHtml, grid, hl, imgHtml, keepChoice, lazyArt, line, nod, out, paint, pen, puddlesOn, puff, px, rise, shown, smallHours, snowTop, stamp, steadyGlowHtml, sweat, windOf } = K;
{ // the show's own code
// patriots-day-us: Patriots' Day, the third Monday of April in Massachusetts and Maine (a town up before the sun on
// its green, a rider who calls the sleepers out, pancakes, runners, lanterns over an old wooden bridge; on the Sunday
// a white church, a fife and a drum, and two lanterns hung in the steeple)
//
//           small hours  dawn    morning              afternoon  dusk, night
//   Sunday  church       church  church               fifes      signal
//   Monday  green        green   rider and breakfast  runners    walk
//
// Sober at dawn and after dark: nobody holds a weapon, nothing is fired, no side is shown as the other's enemy, the
// run has no finish. The church scene, the coats and nightcaps, most hours and the weather are the show's own. No
// umbrellas: rain coats and hoods. With no card of 200 px the rider, three runners or two walkers go along the bottom
// of the screen.

// ---- art
const PD_PAL = {
  ...PAL,
  S: "#c98e62", T: "#8a5536", U: "#dda97c", m: "#9e3b33", x: "#b9bdc6", X: "#8d929c",
  G: "#4d4f57", B: "#6a4a33", N: "#2f4468", J: "#33343c", q: "#22232a", P: "#7a4a86", M: "#c9962c", E: "#3f7d4a", R: "#b8402f",
  C: "#2f8f93", O: "#d9742f", W: "#f4f1e8", Z: "#d9d4c4", L: "#c7b7e0", I: "#8fb0d8", V: "#7c8a46", K: "#a9b7c9",
  Y: "#f1d36a", Q: "#e3b64a", F: "#aab0ba", H: "#80879a", h: "#b98a58", c: "#d9ac6a", p: "#8a5d32",
  1: "#ffd66b", 2: "#2b3550", 3: "#38466a", 4: "#41603f", 5: "#2f4a33", 6: "#f2a65a", 7: "#e8f0fb", 8: "#6e8fc4", 9: "#c5704b",
};
const pdArt = (frames, o) => ({ frames, pal: PD_PAL, ...o });
const PW = 24; // a person's grid, the middle at column 11; facing right
const SIZE = { adult: { H: 20, torso: 6, legs: 13 }, teen: { H: 18, torso: 6, legs: 12 }, child: { H: 15, torso: 6, legs: 10 } };
// Arms from the shoulder: [elbow dx, dy, hand dx, dy].
const REST = [0, 3, 1, 5], REST_FAR = [-1, 3, -2, 5];
const WALK = [[3, -3], [1, -1], [-3, 3], [-1, 1]];
const ARMS = [[[1, 3, 3, 4], [-1, 3, -3, 4]], [REST, REST_FAR], [[-1, 3, -3, 4], [1, 3, 3, 4]], [REST, REST_FAR]];
const walks = (over, extra = {}) => WALK.map((w, i) => ({ legs: w, near: ARMS[i][0], far: ARMS[i][1], ...extra, ...over }));
// The things a pose holds, drawn from the hands h (near) and f (far).
const HELD = {
  broom(g, h, f, o) { const s = o.sweep || 0; line(g, h[0] - 1, h[1] - 4, h[0] + 3 + s, g.length - 3, "b"); for (let y = g.length - 3; y < g.length; y++) hl(g, h[0] + 2 + s, h[0] + 5 + s, y, "y"); },
  broomUp(g, h) { line(g, h[0], h[1] - 6, h[0], g.length - 4, "b"); for (let y = g.length - 3; y < g.length; y++) hl(g, h[0] - 1, h[0] + 2, y, "y"); },
  // the lantern stands low before her: one hand on its ring, the other moving a red cloth over its glass
  polish(g, h, f, o) {
    HELD_LANTERN_ROWS().forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") px(g, 15 + x, 5 + y, c); }));
    hl(g, h[0], h[0] + 1, h[1], o.skin);
    for (let y = f[1] - 1; y <= f[1] + 1; y++) hl(g, f[0], f[0] + 2, y, y === f[1] ? "R" : "u");
    hl(g, f[0] - 2, f[0] - 1, f[1], o.skin);
  },
  fife(g, h, f, o, m) { hl(g, m[0] - 1, m[0] + 8, m[1], "c"); px(g, m[0] + 3, m[1], "p"); px(g, m[0] + 6, m[1], "p"); px(g, h[0], h[1], o.skin); px(g, f[0], f[1], o.skin); },
  drum(g, h, f, o, m, S) {
    const y = S.legs - 2;
    line(g, 9, S.torso, 14, y, "W");
    for (let r = y; r <= y + 4; r++) hl(g, 12, 18, r, r === y ? "W" : r === y + 4 ? "p" : "R");
    for (const x of [13, 15, 17]) px(g, x, y + 2, "Y");
    // two sticks apart: the near one up from the hand, the far one down to the drum's head
    line(g, h[0], h[1], h[0] + 4, h[1] - 2, "c"); px(g, h[0] + 5, h[1] - 3, "n"); line(g, f[0] + 1, f[1] + 1, f[0] + 3, y - 1, "p");
  },
  // the plate level between her two hands, the pancakes one on another
  plate(g, h, f, o) {
    hl(g, f[0], h[0], h[1], "K"); hl(g, f[0] + 2, h[0] - 2, h[1] + 1, "X");
    for (let i = 0; i < (o.cakes || 0); i++) { hl(g, 14, 21, h[1] - 2 - 2 * i, "c"); hl(g, 15, 20, h[1] - 1 - 2 * i, "p"); }
    for (let y = h[1]; y <= h[1] + 1; y++) hl(g, f[0] - 1, f[0], y, o.skin); px(g, h[0], h[1], o.skin); px(g, h[0] + 1, h[1], o.skin); px(g, h[0], h[1] + 1, o.skin);
  },
  turner(g, h, f, o) { const dy = o.tip || 0; line(g, h[0] + 1, h[1], h[0] + 4, h[1] + dy, "X"); hl(g, h[0] + 4, h[0] + 7, h[1] + dy, "x"); },
  fork(g, h) { line(g, h[0], h[1] - 4, h[0], h[1] - 1, "x"); px(g, h[0] - 1, h[1] - 5, "x"); px(g, h[0] + 1, h[1] - 5, "x"); px(g, h[0], h[1] - 4, "x"); },
  candle(g, h) { line(g, h[0] + 1, h[1] - 2, h[0] + 1, h[1], "W"); px(g, h[0] + 1, h[1] - 3, "O"); px(g, h[0] + 1, h[1] - 4, "1"); hl(g, h[0], h[0] + 2, h[1] + 1, "Q"); },
  // the candle lantern: a ring in the hand, a roof (a lid in the rain), a glass box with one candle
  lantern(g, h, f, o) {
    const x = h[0], y = h[1], s = o.swing || 0, wet = o.lid;
    px(g, x, y + 1, "q"); hl(g, x - (wet ? 4 : 2), x + (wet ? 4 : 2), y + 2, "q"); if (wet) hl(g, x - 2, x + 2, y + 1, "q");
    for (let i = 3; i <= 6; i++) { const d = i > 4 ? s : 0; hl(g, x - 2 + d, x + 2 + d, y + i, "1"); px(g, x - 2 + d, y + i, "q"); px(g, x + 2 + d, y + i, "q"); if (i > 3) px(g, x + d, y + i, i === 4 ? "O" : "W"); }
    hl(g, x - 2 + s, x + 2 + s, y + 7, "q");
  },
  // flat against the chest, the crown to be seen
  hat(g, h, f, o) { hl(g, h[0] - 2, h[0] + 2, h[1], "q"); hl(g, h[0] - 1, h[0] + 1, h[1] - 1, "h"); hl(g, h[0] - 1, h[0] + 1, h[1] - 2, "q"); px(g, h[0], h[1] - 3, "q"); px(g, h[0] + 2, h[1] + 1, o.skin); },
  cup() {},
};
// One person. o: the look (skin, hair, woman, size, outfit, coat, top, cap, wet, hot, lean, wind: -1 its back, 1 its front);
// q: the pose.
function personFrame(o, q) {
  const S = SIZE[o.size || "adult"], H = S.H, g = grid(PW, H), [P, R] = pen(g);
  const lean = (q.lean || 0) + (o.lean && q.run ? o.lean : 0), dx = (y) => (y >= S.legs ? 0 : Math.round((lean * (S.legs - y)) / (S.legs - 1)));
  const skin = o.skin || "s", night = o.outfit === "night", off = o.hot && !o.wet && !!o.top; // the neighbours leave their coats off in the heat
  const coated = !off && (o.outfit === "coat" || o.outfit === "blanket"), coat = o.wet ? o.rain : coated ? o.coat : night ? o.shirt : o.top;
  const long = o.wet || coated, short = o.hot && !o.wet;
  const legTop = S.legs, foot = H - 1, w = q.legs || "stand";
  // legs and feet; a boot, a bare foot or a shoe
  const shoe = (x, y, i) => {
    if (night && !(o.boot && i === 0)) { R(x, x + 2, y, skin); return; }
    if (night) for (let k = y - 3; k < y; k++) R(x, x + 1, k, "k");
    R(x, x + 2, y, o.shoe || "k");
  };
  const cloth = night || o.shorts ? skin : o.wet ? "3" : o.trouser || "2";
  const leg = (x, ex, ey, i) => { line(g, x, legTop, ex, ey - 1, cloth); line(g, x + 1, legTop, ex + 1, ey - 1, cloth); if (o.shorts) R(x, x + 1, legTop, o.shorts); shoe(ex, ey, i); };
  if (Array.isArray(w)) { // walking or running: [front foot dx, rear foot dx]
    const lift = (d) => (q.run && d < 0 ? 2 : 0);
    leg(10, 10 + w[1], foot - lift(w[1]), 1); leg(11, 11 + w[0], foot - lift(w[0]), 0);
  } else if (w === "stamp") { leg(9, 9, foot, 1); leg(12, 14, foot - 2, 0); }
  else { leg(9, 8, foot, 1); leg(12, 12, foot, 0); }
  // the body
  const hem = night ? legTop + Math.floor((foot - legTop) / 2) : long ? legTop + Math.floor((foot - legTop) / 2) - (o.wet ? 0 : 1) : legTop - 1;
  for (let y = S.torso; y <= hem; y++) {
    const flare = y >= legTop ? 1 : 0;
    R(8 + dx(y) - flare, 13 + dx(y) + flare, y, coat);
    if (night && o.stripe && y % 2) R(9 + dx(y), 12 + dx(y), y, o.stripe);
    if (long && !night && y > S.torso) P(12 + dx(y), y, o.wet ? "q" : "Z");
    if (o.wind) { const n = Math.max(0, y - S.torso - 2); for (let k = 1; k <= Math.min(4, n); k++) P((o.wind < 0 ? 8 - flare - k : 13 + flare + k) + dx(y), y - 1, coat); }
  }
  // the head
  const [hx0, hy] = q.head || [0, 0], hx = hx0 + dx(1), top = 1 + hy;
  for (let y = top; y < top + 5; y++) R(8 + hx, 13 + hx, y, skin);
  R(8 + hx, 12 + hx, top - 1, o.hair); R(8 + hx, 13 + hx, top, o.hair);
  for (let y = top; y < top + 4; y++) P(8 + hx, y, o.hair);
  if (o.woman) for (let y = top; y <= top + 6; y++) { const d = o.wind && y > top + 2 ? o.wind * (y - top - 2) : 0; P(7 + hx + d, y, o.hair); P(8 + hx + d, y, o.hair); }
  if (o.bun) { R(6 + hx, 7 + hx, top, o.hair); R(6 + hx, 7 + hx, top + 1, o.hair); }
  const up = q.up ? 1 : 0, down = q.down ? 1 : 0;
  const ey = top + 2 - up + down;
  if (q.eyes === "shut") { R(9 + hx, 10 + hx, ey, "k"); R(12 + hx, 13 + hx, ey, "k"); } else { P(10 + hx, ey, "k"); P(12 + hx, ey, "k"); }
  const my = top + 4 - up, mouth = [13 + hx, my];
  if (q.mouth === "yawn") { R(11 + hx, 12 + hx, my, "m"); R(11 + hx, 12 + hx, my + 1, "q"); }
  else if (q.mouth === "open") { R(11 + hx, 12 + hx, my, "q"); }
  else R(11 + hx, 12 + hx, my, "m");
  // what is on the head
  if (o.wet) { R(7 + hx, 12 + hx, top - 1, o.rain); R(7 + hx, 13 + hx, top, o.rain); for (let y = top + 1; y < top + 6; y++) { P(7 + hx, y, o.rain); P(8 + hx, y, o.rain); } }
  else if (night && o.cap) {
    R(8 + hx, 13 + hx, top, "W"); R(8 + hx, 12 + hx, top - 1, o.cap);
    R(6 + hx, 9 + hx, top, o.cap); R(5 + hx, 7 + hx, top + 1, o.cap); R(4 + hx, 6 + hx, top + 2, o.cap); R(4 + hx, 5 + hx, top + 3, o.cap);
    R(3 + hx, 5 + hx, top + 4, "W"); R(3 + hx, 5 + hx, top + 5, "W");
  }
  if (o.scarf && o.outfit === "coat" && !o.wet && !o.hot) { R(8 + dx(S.torso), 13 + dx(S.torso), S.torso, o.scarf); const t = o.wind < 0 ? 7 : 13; R(t - 1, t, S.torso + 1, o.scarf); if (o.wind) R(t - 3 * (o.wind < 0 ? 1 : -1) - 1, t - 3 * (o.wind < 0 ? 1 : -1), S.torso, o.scarf); }
  if (o.outfit === "blanket" && !o.hot) for (let y = S.torso; y <= S.torso + 3; y++) { R(7 + dx(y) - (y > S.torso ? 1 : 0), 14 + dx(y) + (y > S.torso + 1 ? 1 : 0), y, o.wrap); if (y === S.torso + 3) for (let x = 7; x <= 14; x += 2) P(x + dx(y), y + 1, o.wrap); }
  if (o.hat && !q.bare) { R(9 + hx, 12 + hx, top - 1, "q"); R(6 + hx, 15 + hx, top, "q"); }
  // the arms: the far one darker behind, the near one, each with its hand
  const sx = 11 + dx(S.torso + 1), sy = S.torso + 1, sleeve = coat === "W" ? "Z" : coat;
  const arm = (a, back) => {
    const x0 = back ? sx - 1 : sx, ex = x0 + a[0], ay = sy + a[1], tx = x0 + a[2], ty = sy + a[3];
    line(g, x0, sy, ex, ay, sleeve); line(g, x0 - (back ? 1 : 0), sy + 1, ex, ay + 1, sleeve);
    line(g, ex, ay, tx, ty, short ? skin : sleeve);
    P(tx, ty, skin); P(tx + 1, ty, skin);
    return [tx, ty];
  };
  const far = arm(q.far || REST_FAR, true);
  const near = arm(q.near || REST, false);
  if (o.outfit === "blanket" && o.hot) for (let y = near[1] - 2; y <= near[1] + 3; y++) R(near[0] - 3, near[0], y, o.wrap);
  if (q.held) HELD[q.held](g, near, far, { skin, sweep: q.sweep, swing: q.swing, lid: o.wet, tip: q.tip, cakes: q.cakes }, mouth, S);
  if (q.finger === 1) for (let k = 1; k <= 3; k++) P(near[0] + 1, near[1] - k, skin);
  if (q.finger === 2) for (let k = 1; k <= 3; k++) { P(near[0] - (k > 1 ? 1 : 0), near[1] - k, skin); P(near[0] + 2 + (k > 1 ? 1 : 0), near[1] - k, skin); }
  return out(g);
}

// The poses of each kind of figure, in the order of its sheet; the first four are its walk.
const UP_ARM = [3, -1, 4, -5];
const NEIGHBOUR = () => {
  const list = {};
  walks().forEach((q, i) => (list[`w${i}`] = q));
  Object.assign(list, {
    stand: {}, stamp: { legs: "stamp" }, lookup: { up: 1, head: [-2, 0] }, down: { down: 1, head: [2, 1], lean: 1 },
    yawn: { up: 1, head: [-2, 0], mouth: "yawn", eyes: "shut", near: [3, -1, 3, -6], far: [-3, -1, -4, -6] },
    wave1: { lean: 4, near: [3, -2, 5, -8] }, wave2: { lean: 4, near: [4, -1, 8, -5] }, lean: { lean: 4 },
    salute: { near: [5, 0, 2, -3] },
    one: { near: [3, -1, 4, -5], finger: 1, up: 1 }, two: { near: [3, -1, 4, -5], finger: 2, up: 1 },
    clap1: { near: [2, 2, 5, 0], far: [3, 2, 5, -1] }, clap2: { near: [2, 3, 5, 2], far: [2, 0, 4, -3] },
    offer: { near: [3, 1, 7, 0] }, asleep: { eyes: "shut", head: [1, 1], near: [2, 3, 4, 3], held: "fork" }, awake: { up: 1, mouth: "open", near: [3, 1, 5, -1], held: "fork" },
  });
  return list;
};
const POSES = {
  father: {
    ...NEIGHBOUR(),
    pan: { near: [2, 2, 5, 2], held: "turner", down: 1 }, scoop: { near: [3, 2, 6, 3], held: "turner", tip: 0, lean: 1 },
    carry: { near: [2, 1, 5, -1], held: "turner" }, lay: { near: [4, 1, 8, 0], held: "turner", lean: 3 }, watch: { near: [2, 2, 5, 2], held: "turner", up: 1, head: [-1, 0] },
  },
  girl: {
    ...NEIGHBOUR(),
    ...Object.fromEntries(walks().map((q, i) => [`o${i}`, { ...q, legs: WALK[(i + 2) % 4] }])),
    ...Object.fromEntries(walks({ down: 1, head: [2, 1], lean: 1 }).map((q, i) => [`d${i}`, { ...q, legs: WALK[(i + 2) % 4] }])),
    polish1: { near: [2, 1, 6, -2], far: [3, 3, 8, 2], held: "polish", down: 1 }, polish2: { near: [2, 1, 6, -2], far: [3, 4, 9, 4], held: "polish", down: 1 },
    peer: { near: [3, 1, 5, 0], far: [3, 3, 7, 1] },
    ...Object.fromEntries([0, 1, 2, 3].map((n) => [`plate${n || ""}`, { near: [5, 2, 10, 2], far: [1, 2, 2, 2], held: "plate", cakes: n }])),
  },
  old: {
    ...NEIGHBOUR(),
    sweep1: { near: [2, 2, 4, 2], far: [2, 1, 4, -1], held: "broom", down: 1, lean: 2 }, sweep2: { near: [2, 2, 5, 3], far: [2, 1, 5, 0], held: "broom", sweep: 3, down: 1, lean: 2 },
    broom: { near: [-2, 2, -4, 2], held: "broomUp" }, peer: { near: [-2, 2, -4, 2], held: "broomUp", lean: 4, head: [0, 3] },
    // she waves with the arm behind her, so that it does not cross her face
    candle: { lean: 4, near: [2, 2, 5, 1], held: "candle" }, candlewave: { lean: 4, near: [2, 2, 5, 1], far: [-5, -1, -6, -8], held: "candle" },
    candlewave2: { lean: 4, near: [2, 2, 5, 1], far: [-5, 0, -9, -5], held: "candle" },
  },
  young: NEIGHBOUR(),
};
// every neighbour carries a lantern over the bridge: at arm's length, or close to the coat in a storm
for (const who of Object.keys(POSES)) {
  const held = (arm, legs, extra) => ({ legs, near: arm, held: "lantern", ...extra });
  WALK.forEach((w, i) => { POSES[who][`L${i}`] = held([2, 2, 5, 0], w, { swing: 0 }); POSES[who][`C${i}`] = held([1, 3, 2, 2], w, { lean: 1 }); POSES[who][`S${i}`] = held([2, 2, 5, 0], w, { swing: i < 2 ? 1 : -1 }); });
  Object.assign(POSES[who], { Lst: held([2, 2, 5, 0]), Cst: held([1, 3, 2, 2]), Sst: held([2, 2, 5, 0], "stand", { swing: 1 }) });
}
POSES.girl.resthead = { head: [3, -1], eyes: "shut", near: [2, 2, 5, 0], held: "lantern" };
const PLAY = (held) => walks({ held }).map((q) => (held === "fife" ? { ...q, near: [3, 1, 6, -2], far: [2, 2, 3, -2] } : { ...q, near: [1, 3, 3, q.legs[0] > 0 ? 2 : 4], far: [-1, 3, 1, q.legs[0] > 0 ? 4 : 2] }));
POSES.fifer = Object.fromEntries(PLAY("fife").map((q, i) => [`w${i}`, q]));
POSES.drummer = Object.fromEntries(PLAY("drum").map((q, i) => [`w${i}`, q]));
const RUN = [[4, -4], [1, -2], [-4, 4], [-2, 1]];
const PUMP = [[[1, 2, 4, 0], [-2, 1, -4, 3]], [[0, 2, 2, 2], [-1, 2, 0, 3]], [[-2, 1, -3, 3], [2, 2, 4, 0]], [[0, 2, 2, 2], [-1, 2, 0, 3]]];
const runs = (near, extra) => RUN.map((w, i) => ({ legs: w, run: true, lean: 1, near: near || PUMP[i][0], far: PUMP[i][1], ...extra }));
POSES.runner = {};
runs().forEach((q, i) => (POSES.runner[`w${i}`] = q));
runs([3, 1, 7, 0]).forEach((q, i) => (POSES.runner[`c${i}`] = q)); // a cup in the near hand
runs([4, 0, 3, -3], { up: 1 }).forEach((q, i) => (POSES.runner[`d${i}`] = q)); // drinking
runs([2, -3, 1, -7]).forEach((q, i) => (POSES.runner[`p${i}`] = q)); // poured over the head
WALK.forEach((w, i) => (POSES.runner[`s${i}`] = { legs: w })); // walking
WALK.forEach((w, i) => (POSES.runner[`n${i}`] = { legs: w, down: 1, head: [2, 2] })); // the nod
POSES.far = { on: { legs: "stand" }, touch: { near: [3, 0, 2, -5] }, off: { bare: true, near: [-1, 3, 0, 2], held: "hat", down: 1, head: [2, 1], lean: 1 } };
const NAMES = Object.fromEntries(Object.entries(POSES).map(([k, v]) => [k, Object.keys(v)]));

// Who there is, in which clothes.
const n = (o) => ({ skin: "s", hair: "a", ...o });
const WHO = {
  father: n({ kind: "father", skin: "S", hair: "k", coat: "N", top: "E", shirt: "W", stripe: "I", cap: "u", rain: "V", wrap: "9", scarf: "R" }),
  girl: n({ kind: "girl", size: "child", skin: "S", hair: "k", woman: true, coat: "R", top: "O", shirt: "L", cap: "R", rain: "Y", wrap: "C", scarf: "W" }),
  old: n({ kind: "old", hair: "x", bun: true, woman: false, coat: "B", top: "P", shirt: "L", cap: "W", rain: "C", wrap: "M", scarf: "E", trouser: "q" }),
  young: n({ kind: "young", skin: "U", hair: "b", coat: "G", top: "M", shirt: "W", stripe: "K", cap: "E", rain: "R", wrap: "E", scarf: "u", boot: true }),
  fifer: n({ kind: "fifer", hair: "b", coat: "J", rain: "N", outfit: "coat" }),
  drummer: n({ kind: "drummer", size: "teen", skin: "T", hair: "k", woman: true, coat: "J", rain: "N", outfit: "coat" }),
  fG: n({ kind: "far", size: "child", coat: "G", rain: "G", hat: true, outfit: "coat", trouser: "q" }),
  fB: n({ kind: "far", size: "child", skin: "S", coat: "B", rain: "B", hat: true, outfit: "coat", trouser: "q" }),
  fN: n({ kind: "far", size: "child", skin: "T", hair: "k", coat: "N", rain: "N", hat: true, outfit: "coat", trouser: "q" }),
};
const RUNNER = [["s", "a", "R"], ["T", "k", "u"], ["S", "k", "e", true], ["U", "x", "O"], ["s", "y", "P", true], ["T", "a", "C"]];
RUNNER.forEach(([skin, hair, top, woman], i) => (WHO[`run${i}`] = n({ kind: "runner", skin, hair, top, woman, rain: ["V", "N", "Y", "R", "C", "E"][i], shorts: "q", shoe: "W", outfit: "jumper", size: i === 2 ? "teen" : "adult" })));
const OUTFITS = { father: ["jumper", "coat", "blanket", "night"], girl: ["jumper", "coat", "blanket", "night"], old: ["jumper", "coat", "blanket", "night"], young: ["jumper", "coat", "blanket", "night"] };
const WEATHERS = { dry: {}, wet: { wet: true }, storm: { wet: true, lean: 2 }, hot: { hot: true } };
const WINDS = { still: 0, back: -1, front: 1 };
// One sheet per figure, clothes, weather and wind side; its frames drawn only when somebody wears it.
const DEFS = {}, SHEETS = {};
const define = (key, make) => {
  let frames = null;
  DEFS[key] = { get frames() { return frames || (frames = make()); }, pal: PD_PAL };
  SHEETS[key] = lazyArt({ s: DEFS[key] });
};
for (const [who, o] of Object.entries(WHO)) {
  for (const outfit of OUTFITS[who] || [o.outfit]) for (const [wx, more] of Object.entries(WEATHERS)) for (const [wind, w] of Object.entries(WINDS)) {
    const look = { ...o, ...more, outfit, wind: w };
    define(`${who}_${outfit}_${wx}_${wind}`, () => Object.values(POSES[o.kind]).map((q) => personFrame(look, q)));
  }
}
// The father with the girl on his shoulders: 0 both stand, 1 he stamps, 2 he yawns, 3 she yawns, 4 both look up.
function shoulders(wx, wind) {
  const dad = { ...WHO.father, ...WEATHERS[wx], outfit: "blanket", wind }, kid = { ...WHO.girl, ...WEATHERS[wx], outfit: "coat", wind };
  const hold = { near: [3, 1, 3, -1], far: [-1, 2, 2, -1] }, yawn = { mouth: "yawn", eyes: "shut", up: 1, head: [-2, 0] };
  return [[hold, {}], [{ ...hold, legs: "stamp" }, {}], [{ ...hold, mouth: "yawn", eyes: "shut", up: 1, far: [3, 0, 4, -3] }, {}], [hold, { ...yawn, near: [3, -1, 4, -5], far: [-3, -1, -4, -5] }], [{ ...hold, up: 1 }, { up: 1 }]].map(([d, k], i) => {
    const g = grid(PW, 32);
    const put = (rows, y0, max) => rows.forEach((row, y) => { if (y < max) [...row].forEach((c, x) => { if (c !== ".") px(g, x, y + y0, c); }); });
    put(personFrame(kid, { ...k, legs: "stand" }), 2, 12);
    put(personFrame(dad, d), 12, 20);
    // her legs, in red stockings, astride his neck and down beside his face; her shoes held in his hands
    for (const x of [6, 14]) { hl(g, x, x + 2 - (x > 10 ? 1 : 0), 13, "R"); for (let y = 14; y <= 19; y++) hl(g, x, x + 1, y, "R"); hl(g, x, x + 1, 21, "k"); hl(g, x, x + 1, 22, "k"); if (!(i === 2 && x === 6)) hl(g, x, x + 1, 20, dad.skin); } // (yawning, one hand is at his mouth)
    return out(g);
  });
}
for (const wx of Object.keys(WEATHERS)) for (const [wind, w] of Object.entries(WINDS)) define(`pair_${wx}_${wind}`, () => shoulders(wx, w));
// fog: the figures at the far end are grey shapes
for (const who of ["fG", "fB", "fN"]) define(`${who}_fog`, () => Object.values(POSES.far).map((q) => personFrame({ ...WHO[who], outfit: "coat" }, q).map((r) => r.replace(/[^.]/g, "F"))));

// ---- the rider on her brown horse (44 × 36, facing right)
// 0-3 trot, a hand at her mouth; 4 stand, reins; 5 stand, calling; 6 7 waving back; 8 9 patting; 10-13 trot, both hands.
const RIDE = [[0, "trot", "mouth"], [1, "trot", "mouth"], [2, "trot", "mouth"], [3, "trot", "mouth"], [null, "stand", "reins"], [null, "stand", "mouth"],
  [null, "stand", "wave"], [null, "stand", "wave2"], [null, "stand", "pat"], [null, "stand", "pat2"], [0, "trot", "reins"], [1, "trot", "reins"], [2, "trot", "reins"], [3, "trot", "reins"]];
function riderFrame(i, o) {
  const [t, gait, arms] = RIDE[i], g = grid(44, 36), [P, H] = pen(g), coat = o.wet ? "N" : "J", sleeve = coat, lean = (o.lean && gait === "trot" ? 3 : 0) + (arms.startsWith("pat") ? 3 : 0);
  const LEGS = [[[3, 0], [-3, 2], [-3, 2], [3, 0]], [[1, 0], [-1, 0], [-1, 0], [1, 0]], [[-3, 2], [3, 0], [3, 0], [-3, 2]], [[-1, 0], [1, 0], [1, 0], [-1, 0]]];
  const at = t === null ? [[0, 0], [0, 0], [0, 0], [0, 0]] : LEGS[t];
  const leg = (x, [dx, lift], ch) => { for (let y = 25; y <= 34 - lift; y++) { const k = Math.round((dx * (y - 25)) / 9); H(x + k, x + 1 + k, y, ch); } H(x + dx, x + 2 + dx, 35 - lift, "k"); };
  leg(11, at[1], "p"); leg(28, at[3], "p");
  // tail
  for (let y = 19; y <= 29; y++) H(y < 22 ? 5 - (y - 19) : o.wind ? 1 : 3, y < 22 ? 8 : o.wind ? 3 : 5, y, "q");
  for (const [y, x0, x1] of [[18, 9, 30], [19, 7, 32], [20, 7, 32], [21, 7, 32], [22, 7, 32], [23, 8, 31], [24, 9, 30], [25, 10, 29]]) H(x0, x1, y, "b");
  leg(8, at[0], "b"); leg(25, at[2], "b");
  // neck, head, mane
  for (let k = 0; k <= 9; k++) H(27 + Math.floor(k * 0.6), 33 + Math.floor(k * 0.5), 19 - k, "b");
  for (const [y, x0, x1] of [[8, 33, 37], [9, 33, 39], [10, 33, 40], [11, 34, 42], [12, 36, 42], [13, 38, 42]]) H(x0, x1, y, "b");
  P(33, 6, "b"); P(33, 7, "b"); P(36, 6, "b"); P(36, 7, "b"); P(37, 10, "k"); P(41, 12, "q"); H(39, 42, 13, "p");
  for (let k = 0; k <= 10; k++) { const x = 27 + Math.floor(k * 0.6), y = 18 - k, far = o.wind ? 4 : 2; H(x - far, x, y, "q"); }
  H(32, 34, 7, "q");
  // the saddle
  H(15, 24, 17, "R"); H(16, 22, 18, "R");
  // the rider: body, leg and boot
  const dx = (y) => Math.round((lean * Math.max(0, 16 - y)) / 9);
  for (let y = 7; y <= 17; y++) H(16 + dx(y) - (y > 14 ? 1 : 0), 21 + dx(y) + (y > 14 ? 1 : 0), y, coat);
  if (o.wind) for (let y = 12; y <= 17; y++) H(16 - (y - 10), 16, y, coat);
  for (let k = 0; k <= 4; k++) H(18 + k, 21 + k, 17 + k, coat);
  for (let y = 22; y <= 26; y++) H(22, 24, y, "q"); H(22, 26, 27, "q");
  // the reins, held in one hand
  line(g, 26, 14, 39, 12, "k");
  const reinX = arms.startsWith("pat") ? 25 : 30; // ahead of the calling arm's elbow
  line(g, 19 + dx(10), 10, 25, 14, sleeve);
  const back = arms.startsWith("wave"), hx = dx(2);
  // head: eyes and mouth; turned to look back while she waves
  const h = grid(8, 8);
  for (let y = 1; y <= 5; y++) hl(h, 1, 6, y, "s");
  hl(h, 1, 5, 0, "k"); hl(h, 1, 6, 1, "k"); for (let y = 1; y <= 4; y++) px(h, 1, y, "k");
  px(h, 3, 3, "k"); px(h, 5, 3, "k"); hl(h, 4, 5, 5, arms === "mouth" ? "q" : "m");
  out(h).forEach((row, y) => [...(back ? [...row].reverse().join("") : row)].forEach((c, x) => { if (c !== ".") P(15 + x + hx, y + 1, c); }));
  // the dark plait
  const side = back && !o.wind ? 1 : -1, root = side < 0 ? 16 + hx : 22 + hx;
  for (let k = 0; k < 7; k++) { const x = root + side * (o.wind ? k : Math.floor(k / 3)), y = 4 + (o.wind ? Math.floor(k / 2) : k); P(x, y, "k"); P(x + side, y, k % 2 ? "a" : "k"); }
  if (o.wet) { H(15 + hx, 21 + hx, 1, coat); H(15 + hx, 22 + hx, 2, coat); for (let y = 3; y <= 7; y++) { P(15 + hx, y, coat); P(16 + hx, y, coat); } }
  if (o.snow) { H(16 + hx, 21 + hx, 1, "n"); H(9, 14, 18, "n"); H(25, 27, 18, "n"); H(33, 36, 8, "n"); }
  // the other hand
  const arm = (pts, hand, ch = sleeve) => { let [x, y] = [19 + dx(9), 9]; for (const [x1, y1] of pts) { line(g, x, y, x1, y1, ch); line(g, x, y + 1, x1, y1 + 1, ch); x = x1; y = y1; } if (hand) { P(hand[0], hand[1], "s"); P(hand[0] + 1, hand[1], "s"); } };
  if (arms === "mouth") {
    // a cupped hand beside her cheek, a finger's width off her face; a white cuff, the sleeve lighter than the coat
    line(g, 19 + dx(9), 11, 26 + hx, 14, "q"); line(g, 27 + hx, 14, 28 + hx, 10, "q");
    arm([[27 + hx, 12], [26 + hx, 10]], null, "G");
    H(24 + hx, 26 + hx, 9, "W");
    for (const [x, y] of [[24, 4], [25, 4], [25, 5], [26, 5], [25, 6], [26, 6], [25, 7], [26, 7], [24, 8], [25, 8]]) P(x + hx, y, "s");
  }
  else if (back) arm(arms === "wave" ? [[14, 6], [12, 2]] : [[14, 7], [9, 4]], arms === "wave" ? [11, 0] : [7, 3]);
  else if (arms === "pat") arm([[27, 10]], [30, 11]);
  else if (arms === "pat2") arm([[27, 12]], [30, 14]);
  // the hand on the reins, drawn last so that the other arm never hides it
  if (reinX > 25) { line(g, 25, 14, reinX - 1, 14, sleeve); line(g, 25, 15, reinX - 1, 15, sleeve); }
  H(reinX, reinX + 1, 13, "s"); H(reinX, reinX + 1, 14, "s");
  return out(g);
}
for (const [wx, more] of Object.entries({ dry: {}, wet: { wet: true }, storm: { wet: true, lean: true }, snow: { snow: true } })) for (const wind of [false, true]) {
  define(`rider_${wx}${wind ? "_wind" : ""}`, () => RIDE.map((_, i) => riderFrame(i, { ...more, wind })));
}

// ---- things
const rowsOf = (w, h, draw) => { const g = grid(w, h); draw(g, ...pen(g)); return out(g); };
// a white, yellow or grey clapboard house front; its door shut or open (a warm hall)
const house = (wall, board, open, snow) => rowsOf(24, 36, (g, P, H, V) => {
  for (let y = 0; y < 8; y++) H(Math.max(0, 7 - y), Math.min(23, 16 + y), y, snow && y < 3 ? "n" : y % 3 === 2 ? "q" : "G");
  for (let y = 8; y < 36; y++) H(1, 22, y, y % 3 === 0 ? board : wall);
  H(1, 22, 8, "q");
  V(2, 11, 35, "q"); V(13, 11, 35, "q"); H(2, 13, 11, "q");
  for (let y = 12; y < 36; y++) H(3, 12, y, open ? "6" : "4");
  if (open) for (let y = 12; y < 36; y++) H(3, 4, y, "4");
  else { P(10, 24, "Q"); for (const y of [14, 25]) { H(5, 10, y, "5"); H(5, 10, y + 8, "5"); } }
  for (let y = 16; y <= 24; y++) H(15, 21, y, "3");
  H(15, 21, 15, "q"); H(15, 21, 25, "q"); V(14, 15, 25, "q"); V(22, 15, 25, "q"); V(18, 16, 24, "W"); H(15, 21, 20, "W");
  if (snow) H(14, 22, 26, "n");
});
// the white church: cross, spire, the steeple's open window, door and nave; spire: its rows (18, or 8 under a low line)
const church = (spire, snow) => {
  const top = spire + 5;
  return rowsOf(44, top + 56, (g, P, H, V) => {
    V(12, 0, 4, "x"); H(10, 14, 1, "x");
    for (let k = 0; k < spire; k++) { const half = Math.round((k * 10) / spire); H(12 - half, 12 + half, 5 + k, snow && k % 5 === 0 ? "n" : "G"); }
    for (let y = top; y < top + 56; y++) H(3, 21, y, "W");
    for (const y of [top, top + 19, top + 20]) H(1, 23, y, snow ? "n" : "Z");
    V(3, top, top + 55, "Z"); V(21, top, top + 55, "Z");
    // the window in the belfry
    for (let y = top + 4; y <= top + 16; y++) H(5, 19, y, "2");
    H(6, 18, top + 3, "2"); H(5, 19, top + 17, "K"); H(4, 20, top + 18, "Z");
    // the nave
    for (let k = 0; k < 10; k++) H(22, 33 + k, top + 22 + k, snow && k < 3 ? "n" : "G");
    for (let y = top + 32; y < top + 56; y++) H(22, 42, y, "W");
    H(22, 42, top + 32, "Z"); V(42, top + 32, top + 55, "Z");
    for (const x of [26, 34]) { for (let y = top + 38; y <= top + 47; y++) H(x, x + 3, y, "3"); H(x + 1, x + 2, top + 37, "3"); }
    for (let y = top + 38; y < top + 54; y++) H(8, 16, y, "p");
    V(12, top + 38, top + 53, "q"); H(9, 15, top + 37, "p");
    H(5, 19, top + 54, "x"); H(4, 20, top + 55, "X");
  });
};
// the green: a tile of grass (bare, frosted or snowed), a tile of low rail fence, the far trees, the line of light
const grass = (k) => rowsOf(20, 5, (g, P, H) => {
  for (let y = 1; y < 5; y++) H(0, 19, y, k === "snow" ? (y > 3 ? "K" : "n") : y > 2 ? "5" : "4");
  for (const x of [1, 6, 9, 14, 17]) P(x, 0, k === "snow" ? "n" : k === "frost" ? "7" : "4");
  if (k === "frost") for (let x = 0; x < 20; x++) { P(x, 1, x % 4 ? "7" : "n"); if (x % 3 === 0) P(x, 3, "7"); }
});
const fence = (snow) => rowsOf(20, 9, (g, P, H, V) => {
  V(2, 0, 8, "p"); V(3, 0, 8, "p"); H(0, 19, 2, "h"); H(0, 19, 5, "h");
  if (snow) { H(0, 19, 1, "n"); H(2, 3, 0, "n"); }
});
const TREES = rowsOf(62, 30, (g, P, H, V) => {
  // four trees apart from each other, the light seen between their trunks
  for (const [x, y, r] of [[6, 10, 6], [22, 7, 7], [39, 11, 6], [54, 8, 7]]) {
    for (let k = -r; k <= r; k++) { const w = Math.round(Math.sqrt(r * r - k * k) * 0.85); H(x - w, x + w, y + k, "5"); }
    for (let k = y + r; k < 30; k++) H(x - 1, x, k, "q");
  }
});
const dawnLine = (bright) => rowsOf(110, 10, (g, P, H) => {
  if (!bright) { H(0, 109, 8, "2"); H(0, 109, 9, "2"); return; }
  H(14, 109, 0, "9"); H(8, 109, 1, "9"); H(6, 109, 2, "6"); H(4, 109, 3, "6"); H(3, 109, 4, "1"); H(2, 109, 5, "1"); H(1, 109, 6, "Y"); H(0, 109, 7, "Y"); H(0, 109, 8, "1"); H(0, 109, 9, "6");
});
// lanterns in the steeple, and the hand that hangs one
// a square lantern: a ring to hold it by, a flat cap, glass between two posts, one candle
const lantern = (glass) => rowsOf(7, 10, (g, P, H) => {
  H(2, 4, 0, "x"); P(2, 1, "x"); P(4, 1, "x"); H(0, 6, 2, "X");
  for (let y = 3; y <= 8; y++) { H(1, 5, y, glass); P(0, y, "X"); P(6, y, "X"); }
  P(3, 5, "O"); P(3, 6, "W"); P(3, 7, "W"); P(3, 8, "W"); H(0, 6, 9, "X");
});
const HELD_LANTERN = lantern("7"), HELD_LANTERN_ROWS = () => HELD_LANTERN;
// The steeple's window from inside (15 × 14, the opening itself, so that it cuts the arm off at its frame): frames
// 0-3 a hand comes out of the dark and sets the lantern down on the sill, 4 draws back, 5 the lantern alone.
const WINDOW_AT = [4, 11]; // the column of each lantern's middle
const HANG = [[1, "hold"], [2, "hold"], [3, "hold"], [4, "hold"], [4, "back"], [4, ""]];
const hanging = (side) => HANG.map(([top, hand]) => rowsOf(15, 14, (g, P, H) => {
  // the arm comes from the far side of the window, so that it is seen against the dark
  const c = WINDOW_AT[side], edge = side ? 0 : 14, d = side ? -1 : 1;
  lantern("1").forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== ".") P(c - 3 + x, top + y, ch); }));
  if (!hand) return;
  const hx = hand === "back" ? edge - 4 * d : c + d, hy = hand === "back" ? top - 1 : top;
  for (let k = 0; k < 2; k++) line(g, edge, Math.max(0, top - 3) + k, hx + d, hy + k, "M");
  for (let k = 0; k < 2; k++) H(hx - 1, hx + 1, hy + k, "s"); if (hand === "hold") P(c - d, top + 1, "s");
}));
// breakfast
const table = (w) => rowsOf(w, 12, (g, P, H, V) => {
  H(0, w - 1, 0, "W"); H(0, w - 1, 1, "Z");
  for (let y = 2; y <= 7; y++) for (let x = 1; x < w - 1; x++) P(x, y, (x >> 2) % 2 ? "R" : "W");
  for (const x of [3, w - 4]) { V(x, 8, 11, "p"); V(x + 1, 8, 11, "p"); }
});
const GRIDDLE = rowsOf(14, 3, (g, P, H) => { H(0, 9, 0, "X"); H(0, 9, 1, "q"); H(10, 13, 0, "q"); H(2, 7, 2, "q"); });
const CAKE = rowsOf(8, 2, (g, P, H) => { H(0, 7, 0, "c"); H(1, 6, 1, "p"); });
// a glass jug of dark syrup: a pointed spout, a thin neck, a handle
const JUG = rowsOf(9, 10, (g, P, H) => {
  P(0, 0, "x"); P(1, 1, "x"); H(2, 5, 1, "x");
  for (let y = 2; y <= 3; y++) { P(2, y, "x"); H(3, 4, y, "K"); P(5, y, "x"); }
  for (let y = 4; y <= 8; y++) { H(2, 5, y, "B"); P(1, y, "x"); P(6, y, "x"); }
  P(2, 5, "h"); P(7, 2, "x"); P(8, 3, "x"); P(8, 4, "x"); P(8, 5, "x"); P(7, 6, "x"); H(2, 5, 9, "x");
});
const ROOF = rowsOf(80, 6, (g, P, H) => { for (let x = 0; x < 80; x++) { const ch = (x >> 3) % 2 ? "W" : "u"; for (let y = 0; y < 4; y++) P(x, y, ch); if ((x % 8) > 1 && (x % 8) < 6) P(x, 4, ch); } H(0, 79, 0, "q"); });
// runners
const CUP = rowsOf(3, 4, (g, P, H) => { H(0, 2, 0, "u"); H(0, 2, 1, "n"); H(0, 2, 2, "n"); P(1, 3, "n"); });
const basket = (cups) => rowsOf(13, 9, (g, P, H) => {
  for (const x of [2, 8, 5].slice(0, cups)) { H(x, x + 2, 1, "n"); H(x, x + 2, 2, "n"); P(x + 1, 0, "v"); }
  H(0, 12, 3, "h"); for (let y = 4; y <= 8; y++) for (let x = y > 6 ? 2 : 1; x <= (y > 6 ? 10 : 11); x++) P(x, y, (x + y) % 2 ? "p" : "h");
});
// marks that rise
const NOTE = rowsOf(5, 7, (g, P, H, V) => { V(3, 0, 5, "g"); P(4, 1, "g"); H(1, 2, 4, "g"); H(1, 3, 5, "g"); H(1, 2, 6, "g"); });
const CALL = rowsOf(8, 9, (g, P) => { for (const [x, y] of [[0, 2], [1, 3], [1, 4], [1, 5], [0, 6], [3, 0], [4, 1], [5, 2], [5, 3], [5, 4], [5, 5], [5, 6], [4, 7], [3, 8]]) { P(x, y, "g"); P(x + 1, y, "g"); } });
const BREATH = rowsOf(6, 4, (g, P, H) => { H(1, 4, 0, "H"); H(0, 5, 1, "H"); H(1, 4, 1, "n"); H(1, 4, 2, "7"); P(0, 2, "H"); P(5, 2, "H"); H(1, 4, 3, "H"); });
const WAFT = rowsOf(5, 9, (g, P) => { for (const [x, y] of [[2, 0], [3, 1], [3, 2], [2, 3], [1, 4], [1, 5], [2, 6], [3, 7], [2, 8]]) { P(x, y, "M"); P(x + 1, y, "c"); } });
// drops thrown up beside the foot that lands
const FOOT_SPLASH = rowsOf(7, 3, (g, P) => { for (const [x, y] of [[0, 1], [1, 0], [2, 2], [4, 2], [5, 0], [6, 1]]) P(x, y, "8"); });
const SPLASH = rowsOf(3, 4, (g, P) => { P(1, 0, "g"); P(1, 1, "v"); P(0, 2, "v"); P(1, 2, "g"); P(2, 2, "v"); P(1, 3, "u"); });

const THINGS = {
  white: [house("W", "Z", false), house("W", "Z", true)], yellow: [house("Y", "Q", false), house("Y", "Q", true)], grey: [house("x", "X", false), house("x", "X", true)],
  whiteSnow: [house("W", "Z", false, true), house("W", "Z", true, true)], yellowSnow: [house("Y", "Q", false, true), house("Y", "Q", true, true)], greySnow: [house("x", "X", false, true), house("x", "X", true, true)],
  church: [church(18)], churchSnow: [church(18, true)], churchLow: [church(8)], churchLowSnow: [church(8, true)],
  grass: [grass("")], frost: [grass("frost")], snowGrass: [grass("snow")], fence: [fence()], snowFence: [fence(true)], trees: [TREES], dawnDim: [dawnLine(false)], dawnBright: [dawnLine(true)],
  lamp: [HELD_LANTERN], table: [table(84)], tableSmall: [table(56)], griddle: [GRIDDLE], cake: [CAKE], jug: [JUG], roof: [ROOF],
  cup: [CUP], basket: [basket(0)], basketOne: [basket(1)], basketFull: [basket(3)], footSplash: [FOOT_SPLASH], winLeft: hanging(0), winRight: hanging(1),
  note: [NOTE], call: [CALL], breath: [BREATH], waft: [WAFT], splash: [SPLASH],
};
const NO_RING = ["footSplash", "breath", "splash", "dawnDim", "dawnBright", "grass", "frost", "snowGrass", "waft"];
const THING_ART = Object.fromEntries(Object.entries(THINGS).map(([k, f]) => [k, pdArt(f, NO_RING.includes(k) ? { ring: false } : {})]));
const things = lazyArt(THING_ART);
const ART = { ...THING_ART, ...DEFS };
const sheetOf = (key) => SHEETS[key]().s;

// ---- the story's choices (pure; the unit tests check it)
const MORNING = ["rider", "breakfast"];
function planOf(ctx, turn = 0) {
  const f = ctx.family, small = smallHours(ctx), late = ctx.phase === "dusk" || (ctx.phase === "night" && !small);
  const early = small || ctx.phase === "dawn";
  const scene = ctx.part === "lead"
    ? (early || ctx.phase === "morning" ? "church" : late ? "signal" : "fifes")
    : early ? "green" : ctx.phase === "morning" ? MORNING[turn % 2] : late ? "walk" : "runners";
  const wet = f === "rain" || f === "storm", cold = ctx.band === "freezing" || f === "snow";
  const hot = !wet && (Number.isFinite(ctx.temperature) ? ctx.temperature >= 25 : ctx.band === "hot");
  return {
    scene, wet, cold, hot, storm: f === "storm", snow: f === "snow", frost: ctx.band === "freezing" && f !== "snow", freezing: ctx.band === "freezing",
    fog: f === "fog", wind: windOf(ctx) >= 2, dawnGrows: !small, lit: late || small,
  };
}
// The scenes of an hour in their order, the one that opens first: the morning's two take turns.
const sceneOf = (ctx) => [...new Set(MORNING.map((_, turn) => planOf(ctx, turn).scene))];
// The clothes' weather of a sheet, and the neighbours' clothes by scene.
const wxOf = (P) => (P.storm ? "storm" : P.wet ? "wet" : P.hot ? "hot" : "dry");
const outfitOf = (P, o) => (o === "jumper" && P.cold ? "coat" : o);
const keyOf = (P, who, outfit, d = 1) => `${who}_${OUTFITS[who] ? outfitOf(P, outfit) : WHO[who].outfit}_${wxOf(P)}_${!P.wind ? "still" : d > 0 ? "back" : "front"}`;
// Where the doors stand on a card w px wide (pure): [which, the house's left edge]; the rider halts before the grey one.
function doorsOn(w) {
  if (w < 260) return [["grey", Math.round(w - 66)]];
  const grey = Math.round(Math.min(w - 70, w * 0.74)), white = Math.round(Math.max(4, w * 0.04));
  return [["white", white], ["yellow", Math.round(Math.max(white + 52, Math.min(w * 0.27, grey - 122)))], ["grey", grey]];
}
const DOOR_AT = 16; // px from a house's left edge to the middle of its door
const NOSE = 41; // px from the rider's middle to the horse's nose
// Where she halts (pure): the man in the grey door half a horse's length past its nose, the one before it behind the tail.
function haltOn(w) {
  const doors = doorsOn(w), grey = doors[doors.length - 1][1], before = doors.length > 1 ? doors[1][1] + DOOR_AT + 52 : 0;
  return Math.min(grey - 46, Math.max(46, grey - 88, before));
}
// The speed of a crossing over w px that is over in s seconds at the latest.
const paceFor = (base, w, s) => Math.max(base, Math.round(w / s));

// ---- the stage
const PAVE = 6; // the strip the girl marches on, beside the players
const KERB = 10; // the pavement the onlookers stand on, back from the road
const STAGE_H = { church: 164, signal: 164, green: 72, rider: 76, breakfast: 74, walk: 40, fifes: 8, runners: 20 };
function drawStage(box) {
  const S = things(), d = box.data, W = box.w, H = box.h, y = H - 2;
  let html = "";
  const put = (sp, x, bottom = y, f = 0, attrs = "") => { html += frameHtml(sp, f, x, bottom - sp.h + 2, { attrs }); };
  if (d.kind === "church" || d.kind === "signal") {
    const low = box.card.room < 166, sp = S[`church${low ? "Low" : ""}${d.snow ? "Snow" : ""}`];
    put(sp, d.at, y, 0, `data-pd="church"`);
    // lanterns once hung stay in the window as long as the church stands
    for (const i of [0, 1]) if (d.kind === "signal" && (d.lamps >> i) & 1) {
      const win = i ? S.winRight : S.winLeft, foot = y - d.sill;
      put(win, d.at + 10, foot, HANG.length - 1, `data-pd="hung"`);
      html += steadyGlowHtml(d.fog ? 60 : 34, d.at + 13 + 2 * WINDOW_AT[i], foot - 10, { opacity: 0.85 });
    }
  } else if (d.kind === "green") {
    const far = W - 124;
    put(S[d.light ? "dawnBright" : "dawnDim"], W - 220, y - 10, 0, `data-pd="dawn" data-light="${d.light}"`);
    put(S.trees, far, y - 4, 0, `data-pd="trees"`);
    for (let x = 0; x < W; x += 40) put(S[d.snow ? "snowGrass" : d.frost ? "frost" : "grass"], Math.min(x, W - 40), y, 0, `data-pd="grass" data-grass="${d.snow ? "snow" : d.frost ? "frost" : "green"}"`);
    for (let x = 0; x + 40 <= d.fence; x += 40) put(S[d.snow ? "snowFence" : "fence"], x, y - 4, 0, `data-pd="fence"`);
  } else if (d.kind === "rider") {
    for (const [i, [which, left]] of d.doors.entries()) put(S[which + (d.snow ? "Snow" : "")], left, y, (d.open >> i) & 1, `data-pd="door" data-door="${which}" data-open="${(d.open >> i) & 1}"`);
  } else if (d.kind === "breakfast" && d.wet) {
    const x0 = d.at, w = d.wide;
    for (const x of [x0 + 2, x0 + w - 6]) html += `<div style="position:absolute;left:${x}px;top:${y - 66}px;width:4px;height:68px;background:#8a5d32"></div>`;
    html += `<div data-pd="roof" style="position:absolute;left:${x0 - 2}px;top:${y - 72}px;width:${w + 4}px;height:14px;overflow:hidden">${imgHtml(S.roof, 0, 0)}</div>`;
  } else if (d.kind === "fifes") {
    html += `<div data-pd="pavement" style="position:absolute;left:0;top:${y - PAVE}px;width:${W}px;height:${PAVE + 1}px;background:#9aa0ab;border-top:2px solid #c3c8d0;box-sizing:border-box"></div>`;
  } else if (d.kind === "runners") {
    html += `<div data-pd="kerb" style="position:absolute;left:${d.at}px;top:${y - KERB}px;width:${d.wide}px;height:${KERB + 1}px;background:#9aa0ab;border-top:3px solid ${d.snow ? "#ffffff" : "#c3c8d0"};box-sizing:border-box"></div>`;
    for (const at of d.puddles) html += `<div data-pd="puddle" style="position:absolute;left:${at - 17}px;top:${y - 2}px;width:34px;height:5px;border-radius:50%;background:#6e8fc4;border-top:1px solid #e8f0fb;box-sizing:border-box"></div>`;
  } else if (d.kind === "walk") {
    const x0 = d.x0, x1 = d.x1, div = (x, top, w, h, c, a = "") => `<div ${a} style="position:absolute;left:${x}px;top:${top}px;width:${w}px;height:${h}px;background:${c}"></div>`;
    for (let x = x0; x < x1; x += 6) {
      const l = liftAt(x + 3, x0, x1), w = Math.min(6, x1 - x);
      html += div(x, y - l + 3, w, l + 1, "#2b3550", 'data-pd="water"') + div(x, y - l, w, 4, "#8a5d32", 'data-pd="deck"') + div(x, y - l - 16, w, 3, "#b98a58", 'data-pd="rail"');
      if ((x - x0) % 30 === 0) html += div(x, y - l - 16, 4, 18, "#8a5d32") + (l > 6 ? div(x, y - l + 3, 3, l + 1, "#6a4a2a") : "");
      if ((x - x0) % 42 === 6) html += div(x, y - 1, 10, 2, "#6e8fc4");
      if (d.snow) html += div(x, y - l - 18, w, 2, "#ffffff");
    }
    html += div(x1 - 4, y - 16, 4, 18, "#8a5d32");
  }
  box.el.innerHTML = html;
  // in the wind the hung lanterns swing from their rings
  if (d.kind === "signal" && d.wind) box.el.querySelectorAll('[data-pd="hung"]').forEach((el, i) => swing(d.run, el, i));
}
function swing(run, el, i) {
  el.style.transformOrigin = `${4 + 2 * WINDOW_AT[i]}px 10px`;
  run.fx(el, [{ transform: "rotate(-5deg)" }, { transform: "rotate(5deg)" }], { duration: 1100 + i * 90, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
}
// How high the bridge's deck lies at x (px above the card's edge).
const liftAt = (x, x0, x1) => (x <= x0 || x >= x1 ? 0 : Math.round(13 * Math.sin((Math.PI * (x - x0)) / (x1 - x0))));
// Where the puddles lie on the runners' road, from the card's left edge.
const puddlesOn = (w) => [0.12, 0.34, 0.66, 0.88].map((k) => Math.round(w * k));
// The card of the story and the decoration on it: one for the window, redrawn as the scene changes.
function stageFor(run, P) {
  const st = run.pd || (run.pd = { els: new Set() });
  const room = STAGE_H[P.scene], cards = DECOR.forPass(run.owner).filter((c) => c.width >= 200 && c.room >= Math.min(room, 130) && c.top < innerHeight * 0.92);
  const wide = cards.filter((c) => c.width >= 260), tall = (wide.length ? wide : cards).filter((c) => c.room >= room + 4);
  const from = byTop(tall.length ? tall : wide.length ? wide : cards);
  if (!from.length) return null;
  const spot = { w: 110, up: Math.max(44, Math.min(room, 90)) };
  const [card] = keepChoice(blankFirst(from, spot), st.els, 1, (c) => from.some((k) => k.el === c.el), spot);
  return card || null;
}
function decorFor(run, card, data) {
  const st = run.pd;
  if (st.d && !st.d.dead && st.d.data.el === card.el && st.d.data.kind === data.kind) { Object.assign(st.d.data, data); DECOR.redraw(st.d); return st.d; }
  if (st.d && !st.d.dead) DECOR.retire(st.d);
  st.d = run.decorate({
    id: "pd-stage", zone: "top", h: STAGE_H[data.kind], inset: 0, sink: 2,
    data: { el: card.el, ...data },
    pick: (cs, d) => cs.filter((c) => c.el === d.data.el),
    draw: drawStage,
    grow: (box) => fadeIn(box, 600), leave: fadeOut,
  });
  return st.d;
}

// ---- the figures
const fade = (X, el, from, to, ms = 450) => X.C.move(el, [{ opacity: from }, { opacity: to }], ms);
const enter = (X, a, ms) => fade(X, a.el, 0, 1, ms);
const vanish = (X, list, ms = 500) => Promise.all(list.map((a) => fade(X, a.el, 1, 0, ms)));
const idx = (a, name) => a.names.indexOf(name);
const pose = (X, a, name, d = a.d) => { a.el.dataset.pose = name; X.C.pose(a, idx(a, name), d); };
const cycle = (X, a, first, ms, d = a.d, count = 4) => X.C.cycle(a, idx(a, first), count, ms, d);
// A thing (its middle, or its foot, at a point).
function thing(X, name, x, y, o = {}) {
  const sp = X.S[name], a = X.C.actor(sp, o.name || name);
  X.C.place(a, x, o.mid ? y + sp.h / 2 : y, o.d || 1);
  if (o.hidden) a.el.style.opacity = "0";
  return a;
}
const glow = (a, size, x, y, o) => a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(size, x, y, o));
// A figure: who, in which clothes, facing d, its feet at (x, y). o.seen: not faded in.
function person(X, who, outfit, x, y, d = 1, o = {}) {
  const { C, P, run, look } = X, key = o.key || (who.startsWith("f") && who.length === 2 && P.fog ? `${who}_fog` : keyOf(P, who, outfit, d));
  const sp = sheetOf(key), kind = who === "pair" ? null : WHO[who].kind;
  const a = C.actor(sp, o.name || who, { cycle: o.cycle || 560, speed: o.speed, dress: (el) => {
    el.dataset.sheet = key;
    LOOKS.dress(run, el, look, { umbrella: null, sweat: false });
    if (P.snow && !P.wet) run.wear(el, snowOf(key)().s, null, null, "snow");
  } });
  a.names = kind ? NAMES[kind] : ["stand", "stamp", "yawn", "yawnUp", "lookup"];
  a.who = who;
  C.place(a, x, y, d);
  pose(X, a, o.pose || (kind === "far" ? "on" : kind ? (NAMES[kind].includes("stand") ? "stand" : "w0") : "stand"), d);
  if (!o.seen) a.el.style.opacity = "0";
  if ((P.freezing || o.breath) && !P.hot) breathe(X, a, () => (who === "pair" ? PAIR_MOUTHS : [mouthOf(a)]));
  return a;
}
// snow on the hats and the shoulders: an overlay for a sheet, made when it first snows on it
const SNOW_OF = {};
const snowOf = (key) => SNOW_OF[key] || (SNOW_OF[key] = (() => { let done = null; return () => done || (done = { s: paint(snowTop(DEFS[key].frames, { rel: true, maxRow: 7 }), 2, false, PD_PAL) }); })());
// Where a figure's mouth is in its pose: [px ahead of its middle, px from its feet, negative upward].
function mouthOf(a) {
  const { size, kind } = WHO[a.who], S = SIZE[size || "adult"], q = POSES[kind][a.el.dataset.pose] || {};
  const hx = ((q.head || [])[0] || 0) + (q.lean || 0), my = 5 + ((q.head || [])[1] || 0) - (q.up ? 1 : 0);
  return [4 + 2 * hx, 2 * (my - S.H) + 1];
}
// the father's mouth and the girl's, on his shoulders
const PAIR_MOUTHS = [[4, -29], [4, -49]];
// A puff of breath that starts at each mouth and goes forward, ahead of somebody who is on the move.
function breathe(X, a, mouths) {
  const { run, C, S } = X;
  const one = () => {
    if (C.halted || run.dead || !a.el.isConnected) return;
    const p = actorAt(a.el);
    if (p && +getComputedStyle(a.el).opacity > 0.6) for (const [mx, my] of mouths()) rise(run, run.stage, S.breath, p.x + p.d * (mx + 8), p.y + my + 6, { up: 7, dx: p.d * (a.moving ? a.speed + 20 : 7), ms: 1100 });
    run.later(1500, one);
  };
  run.later(300 + Math.random() * 600, one);
}
// Where the near hand of a pose is, on the screen (the person standing at x, feet y, facing d).
function handOf(a, name, x = a.x, y = a.y, d = a.d) {
  const q = POSES[WHO[a.who].kind][name], S = SIZE[WHO[a.who].size || "adult"], arm = q.near || REST;
  const lean = q.lean || 0, sx = 11 + Math.round((lean * (S.legs - S.torso - 1)) / (S.legs - 1));
  const col = sx + arm[2] + 0.5, row = S.torso + 1 + arm[3];
  return { x: x + d * (2 * col - 23), y: y - 2 * S.H + 2 * row + 1 };
}
const later = (X, ms, f) => X.run.later(ms, () => { if (!X.C.halted) f(); });
const quiet = (p) => { Promise.resolve(p).catch(() => {}); };
// Walk along the card to x1, the four frames from `first` stepping, then stand in `then`.
async function walkTo(X, a, x1, o = {}) {
  const d = Math.sign(x1 - a.x) || a.d, ms = (Math.abs(x1 - a.x) / (o.speed || a.speed)) * 1000;
  cycle(X, a, o.first || "w0", o.ms || a.cycle, d);
  if (X.card) footsteps(X.run, X.card, a.x, x1, ms, (o.ms || a.cycle) / 2, d, () => X.C.halted);
  const x0 = a.x;
  a.x = x1;
  await $(X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x1, a.y)], ms));
  if (o.then) pose(X, a, o.then, o.dir || d);
}
// Across the whole edge from x0 to x1: fading in standing at its end, walking, fading out at the other.
async function across(X, a, x0, x1, o = {}) {
  const ms = (Math.abs(x1 - x0) / a.speed) * 1000, d = Math.sign(x1 - x0);
  X.C.place(a, x0, a.y, d);
  await $(enter(X, a, 350));
  later(X, Math.max(0, ms - 450), () => quiet(fade(X, a.el, 1, 0, 450)));
  await walkTo(X, a, x1, o);
}

// ---- the Sunday
async function churchScene(X) {
  const { C, P, W, y, at, run } = X, x = (v) => X.left + v;
  const cx = W - 96;
  decorFor(run, X.card, { kind: "church", at: cx, snow: P.snow });
  const old = person(X, "old", "jumper", x(cx + 26), y, 1, { pose: "sweep1" });
  // made before her, so that her hands lie on it when she lifts it
  const lamp = thing(X, "lamp", x(cx - 40) + 13, y, { hidden: true });
  const girl = person(X, "girl", "jumper", x(cx - 40), y, 1, { pose: "polish1" });

  const second = thing(X, "lamp", x(cx - 66), y, { name: "lamp2", hidden: true });
  await $(Promise.all([old, girl, second].map((a) => enter(X, a, 600))));
  for (let i = 0; i < 9; i++) {
    pose(X, old, i % 2 ? "sweep2" : "sweep1");
    pose(X, girl, i % 2 ? "polish2" : "polish1");
    await $(C.wait(550));
  }
  // she lifts it to her eyes and looks through its glass
  lamp.el.style.opacity = "1";
  pose(X, girl, "peer", 1);
  const up = { x: lamp.x + 1, y: y - 13 };
  await $(C.move(lamp.el, [C.at(lamp, lamp.x, y), C.at(lamp, up.x, up.y)], 700));
  C.place(lamp, up.x, up.y);
  await $(C.wait(900));
  // the old woman comes and looks in at the other side
  pose(X, old, "broom", -1);
  await $(C.wait(500));
  const face = up.x + 22;
  const bx = old.x;
  old.x = face;
  await $(C.move(old.el, [C.at(old, bx, y), C.at(old, face, y)], (Math.abs(bx - face) / 26) * 1000));
  pose(X, old, "peer", -1);
  await $(C.wait(3600));
  pose(X, old, "broom", -1);
  await $(C.wait(900));
  await $(vanish(X, [old, girl, lamp, second]));
  return true;
}
async function fifesScene(X) {
  const { C, P, W, y, run, S } = X;
  decorFor(run, X.card, { kind: "fifes" });
  const speed = paceFor(30, W, 17), gap = Math.min(46, W / 6), x0 = X.left + 14, x1 = X.left + W - 14;
  const fifer = person(X, "fifer", null, x0, y, 1, { speed, cycle: 640 });
  const drummer = person(X, "drummer", null, x0, y, 1, { speed, cycle: 640 });
  const girl = person(X, "girl", "jumper", x0, y - PAVE, 1, { speed, cycle: 640, pose: "o0" });
  const lead = (a, wait) => (async () => { await $(C.wait(wait)); await across(X, a, x0, x1, {}); })();
  const all = Promise.all([lead(fifer, 0), lead(drummer, (gap / speed) * 1000), (async () => {
    await $(C.wait(((2 * gap) / speed) * 1000));
    const ms = ((x1 - x0) / speed) * 1000;
    C.place(girl, x0, girl.y, 1);
    await $(enter(X, girl, 350));
    cycle(X, girl, "o0", 640, 1);
    later(X, Math.max(0, ms - 450), () => quiet(fade(X, girl.el, 1, 0, 450)));
    later(X, ms * 0.3, () => cycle(X, girl, "d0", 640, 1));
    later(X, ms * 0.5, () => {
      run.fx(girl.el.sq, [{ transform: "translateY(0px)" }, { transform: "translateY(-10px)" }, { transform: "translateY(0px)" }], { duration: 420 });
      // in step with the other two from the same moment
      later(X, 420, () => { for (const a of [fifer, drummer, girl]) cycle(X, a, "w0", 640, 1); girl.el.dataset.step = "in"; });
    });
    girl.x = x1;
    await $(C.move(girl.el, [C.at(girl, x0, girl.y), C.at(girl, x1, girl.y)], ms));
  })()]);
  const note = () => {
    if (C.halted || run.dead || !fifer.el.isConnected) return;
    const p = actorAt(fifer.el);
    if (p && +getComputedStyle(fifer.el).opacity > 0.6) rise(run, run.stage, S.note, p.x + 18, p.y - 36, { up: 30, dx: 8, ms: 1600 });
    run.later(700, note);
  };
  later(X, 600, note);
  await all;
  await $(C.wait(600));
  return true;
}
async function signalScene(X) {
  const { C, P, W, y, run } = X, x = (v) => X.left + v, D = diaryOf(run, "pdDate");
  const cx = W - 96;
  decorFor(run, X.card, { kind: "signal", at: cx, snow: P.snow });
  const sill = (56 - 17) * 2; // the window's foot above the card's edge
  const seen = !!D.st.hung;
  const d = decorFor(run, X.card, { kind: "signal", at: cx, snow: P.snow, fog: P.fog, wind: P.wind, sill, run, lamps: seen ? 3 : 0 });
  const father = person(X, "father", "jumper", x(cx - 22), y, 1);
  const girl = person(X, "girl", "jumper", x(cx - 54), y, 1);
  await $(Promise.all([father, girl].map((a) => enter(X, a, 600))));
  if (!seen) {
    await $(C.wait(1800));
    for (const i of [0, 1]) {
      // a hand from inside sets the lantern down in the window and draws back into the dark
      const w = thing(X, i ? "winRight" : "winLeft", x(cx + 27), y - sill, { name: "signal", hidden: true });
      glow(w, P.fog ? 60 : 34, w.w / 2 + 2 * (WINDOW_AT[i] - 7), w.h - 12, { opacity: 0.85 });
      await $(enter(X, w, 600));
      for (let f = 1; f < HANG.length; f++) { await $(C.wait(f === 4 ? 700 : 300)); C.pose(w, f, 1); }
      if (d && !d.dead) { d.data.lamps |= 1 << i; DECOR.redraw(d); }
      w.el.remove();
      if (i) diaryMark(D, "hung");
      await $(C.wait(700));
      pose(X, i ? girl : father, i ? "two" : "one");
      await $(C.wait(2600));
    }
  } else await $(C.wait(1500));
  if (!seen) await $(C.wait(1200));
  pose(X, father, "lookup");
  pose(X, girl, "lookup");
  await $(C.wait(seen ? 9000 : 4500));
  await $(vanish(X, [father, girl]));
  return true;
}

// ---- the Monday
async function greenScene(X) {
  const { C, P, W, y, run } = X, x = (v) => X.left + v;
  const gap = W < 260 ? 30 : 40, x0 = Math.max(24, Math.round(Math.min(W * 0.1, W - 124 - 2 * gap - 44)));
  const d = decorFor(run, X.card, { kind: "green", light: 0, snow: P.snow, frost: P.frost, fence: Math.max(40, x0 + 2 * gap + 30) });
  const young = person(X, "young", "blanket", x(x0), y, 1, { breath: true });
  const old = person(X, "old", "blanket", x(x0 + gap), y, 1, { breath: true });
  const pair = person(X, "pair", null, x(x0 + 2 * gap), y, 1, { key: `pair_${wxOf(P)}_${P.wind ? "back" : "still"}`, name: "pair", breath: true, mouth: [8, 30] });
  // the four at the far end, two and two, facing each other, a little up the green
  const far = [["fG", -128, 1], ["fB", -96, 1], ["fN", -50, -1], ["fG", -18, -1]].map(([who, dx, dir], i) => person(X, who, null, x(W + dx), y - 6, dir, { name: "reenactor", breath: false }));
  const all = [young, old, pair, ...far];
  await $(Promise.all(all.map((a) => enter(X, a, 900))));
  for (let i = 0; i < 12; i++) {
    pose(X, young, i % 4 === 1 ? "stamp" : "stand");
    pose(X, old, i % 4 === 3 ? "stamp" : "stand");
    pose(X, pair, i % 4 === 2 ? "stamp" : "stand");
    await $(C.wait(450));
  }
  // one yawn goes down the row
  for (const [a, name, rest] of [[young, "yawn", "stand"], [old, "yawn", "stand"], [pair, "yawn", "stand"], [pair, "yawnUp", "stand"]]) {
    pose(X, a, name);
    await $(C.wait(1500));
    pose(X, a, rest);
    await $(C.wait(250));
  }
  if (P.dawnGrows) quiet(fadeFrame(run, d, 1, 2500, "light"));
  await $(C.wait(2600));
  for (const name of ["touch", "off"]) { far.forEach((a) => pose(X, a, name)); await $(C.wait(name === "off" ? 3600 : 500)); }
  far.forEach((a) => pose(X, a, "touch"));
  await $(C.wait(500));
  far.forEach((a) => pose(X, a, "on"));
  await $(C.wait(1500));
  await $(vanish(X, all, 900));
  if (d && !d.dead) d.data.light = 0;
  return true;
}

// The calls: curved marks before her mouth.
function call(X, a, times) {
  for (let i = 0; i < times; i++) later(X, i * 650, () => {
    const p = actorAt(a.el);
    if (p && +getComputedStyle(a.el).opacity > 0.6) rise(X.run, X.run.stage, X.S.call, p.x + p.d * 24, p.y - a.h + 24, { up: 8, dx: p.d * (22 + (a.moving ? a.speed : 0)), ms: 900 });
  });
}
const RIDER = { name: "rider" };
function riderActor(X, x, y) {
  const { C, P, run } = X, key = `rider_${P.storm ? "storm" : P.wet ? "wet" : P.snow ? "snow" : "dry"}${P.wind ? "_wind" : ""}`;
  const a = C.actor(sheetOf(key), RIDER.name, { speed: paceFor(62, X.W, 9), cycle: 420, dress: (el) => { el.dataset.sheet = key; LOOKS.dress(run, el, X.look, { umbrella: null, sweat: false }); } });
  C.place(a, x, y, 1);
  a.el.style.opacity = "0";
  // hers and the horse's
  if (P.freezing) breathe(X, a, () => [[32, -44], [10, -59]]);
  return a;
}
const ride = async (X, a, x1, from) => {
  C_cycle(X, a, from);
  const x0 = a.x, ms = (Math.abs(x1 - x0) / a.speed) * 1000;
  if (X.card) footsteps(X.run, X.card, x0, x1, ms, a.cycle / 4, 1, () => X.C.halted);
  a.x = x1;
  a.moving = true;
  await $(X.C.move(a.el, [X.C.at(a, x0, a.y), X.C.at(a, x1, a.y)], ms));
  a.moving = false;
};
const C_cycle = (X, a, from) => X.C.cycle(a, from, 4, a.cycle, 1);
async function riderScene(X) {
  const { C, P, W, y, run } = X, x = (v) => X.left + v;
  const doors = doorsOn(W), d = decorFor(run, X.card, { kind: "rider", doors, open: 0, snow: P.snow });
  const n = doors.length, halt = x(haltOn(W));
  // those behind the doors (drawn under the rider)
  const at = (i) => x(doors[i][1] + DOOR_AT);
  const father = n > 1 ? person(X, "father", "night", at(0), y, 1, { pose: "lean" }) : null;
  const old = n > 1 ? person(X, "old", "night", at(1), y, 1, { pose: "candle" }) : null;
  const young = person(X, "young", "night", at(n - 1), y, 1, { pose: "stand" });
  const rider = riderActor(X, x(34), y);
  await $(enter(X, rider, 450));
  call(X, rider, 4);
  await $(C.wait(500));
  const woken = (a, i, delay) => later(X, delay, () => {
    quiet(fadeFrame(run, d, d.data.open | (1 << i), 350, "open"));
    later(X, 250, () => quiet(enter(X, a, 500)));
  });
  if (n > 1) {
    const speed = rider.speed;
    woken(father, 0, ((at(0) + 40 - rider.x) / speed) * 1000);
    woken(old, 1, ((at(1) + 40 - rider.x) / speed) * 1000);
  }
  const trot = ride(X, rider, halt, 0);
  for (let t = 900; t < ((halt - rider.x) / rider.speed) * 1000; t += 1500) later(X, t, () => call(X, rider, 1));
  await trot;
  C.pose(rider, 4, 1);
  await $(C.wait(600));
  if (n > 1) {
    // they wave, she looks back and waves to them
    for (let i = 0; i < 8; i++) {
      pose(X, father, i % 2 ? "wave2" : "wave1");
      pose(X, old, i % 2 ? "candlewave2" : "candlewave");
      C.pose(rider, i % 2 ? 7 : 6, 1);
      await $(C.wait(420));
    }
    pose(X, father, "lean");
    pose(X, old, "candle");
  }
  // once more at the grey door
  C.pose(rider, 5, 1);
  call(X, rider, 3);
  await $(C.wait(2200));
  quiet(fadeFrame(run, d, d.data.open | (1 << (n - 1)), 400, "open"));
  await $(C.wait(350));
  C.pose(rider, 4, 1);
  await $(enter(X, young, 600));
  await $(C.wait(1400));
  pose(X, young, "salute");
  await $(C.wait(2200));
  pose(X, young, "yawn");
  await $(C.wait(2200));
  pose(X, young, "stand");
  await $(C.wait(300));
  await $(vanish(X, [young]));
  quiet(fadeFrame(run, d, d.data.open & ~(1 << (n - 1)), 350, "open"));
  await $(C.wait(450));
  for (let i = 0; i < 6; i++) { C.pose(rider, i % 2 ? 9 : 8, 1); await $(C.wait(380)); }
  C.pose(rider, 4, 1);
  await $(C.wait(300));
  const end = x(W - 34), ms = ((end - rider.x) / rider.speed) * 1000;
  later(X, Math.max(0, ms - 450), () => quiet(fade(X, rider.el, 1, 0, 450)));
  await ride(X, rider, end, 10);
  const open = [father, old].filter(Boolean);
  await $(vanish(X, open));
  quiet(fadeFrame(run, d, 0, 500, "open"));
  await $(C.wait(700));
  return true;
}

async function breakfastScene(X) {
  const { C, P, W, y, run, S } = X, x = (v) => X.left + v;
  const small = W < 260, wide = small ? 112 : 168, x0 = Math.round((W - wide) / 2);
  decorFor(run, X.card, { kind: "breakfast", at: x0, wide, wet: P.wet });
  const back = y - 8; // behind the table, their feet hidden by its cloth; the girl stands higher, her plate above it
  const father = person(X, "father", "jumper", x(x0 + 20), back, 1, { pose: "pan" });
  const girl = person(X, "girl", "jumper", x(x0 + 72), y - 20, -1, { pose: "plate" });
  const old = small ? null : person(X, "old", "jumper", x(x0 + 140), back, -1, { pose: "asleep" });
  // the table stands before them
  const table = thing(X, small ? "tableSmall" : "table", x(x0 + wide / 2), y, { name: "table", hidden: true });
  const top = y - 22;
  const pan = { x: x(x0 + 42), y: top + 1 };
  const griddle = thing(X, "griddle", pan.x + 2, pan.y, { hidden: true });
  const jug = thing(X, "jug", x(x0 + (small ? 102 : 116)), top + 1, { hidden: true });
  const cake = thing(X, "cake", pan.x, pan.y - 5, { hidden: true });
  const all = [father, girl, old, table, griddle, jug, cake].filter(Boolean);
  await $(Promise.all(all.map((a) => enter(X, a, 600))));
  if (old) later(X, 500, () => quiet(C.move(old.el.sq, [{ transform: "rotate(0deg)" }, { transform: "rotate(-4deg)" }, { transform: "rotate(0deg)" }], 1600)));
  await $(C.wait(900));
  // one flies up, turns over and lands on the pan
  pose(X, father, "scoop");
  await $(C.wait(500));
  pose(X, father, "watch");
  run.fx(cake.el.sq, [{ transform: "scaleY(1)" }, { transform: "scaleY(-1)" }, { transform: "scaleY(1)" }, { transform: "scaleY(-1)" }], { duration: 1300 });
  await $(C.move(cake.el, [C.at(cake, cake.x, cake.y), C.at(cake, cake.x, cake.y - 34), C.at(cake, cake.x, cake.y - 46), C.at(cake, cake.x, cake.y - 34), C.at(cake, cake.x, cake.y)], 1300));
  pose(X, father, "pan");
  await $(C.wait(800));
  // three onto her plate, each on the turner
  const cakes = [];
  for (let i = 0; i < 3; i++) {
    const c = i === 0 ? cake : thing(X, "cake", pan.x, pan.y - 5, { name: "cake", hidden: true });
    if (i) await $(enter(X, c, 350));
    const tip = (name) => { const h = handOf(father, name); return { x: h.x + 11, y: h.y + 1 }; };
    const goTo = async (p, ms) => { const from = { x: c.x, y: c.y }; c.x = p.x; c.y = p.y; await $(C.move(c.el, [C.at(c, from.x, from.y), C.at(c, p.x, p.y)], ms)); };
    pose(X, father, "scoop");
    await goTo(tip("scoop"), 250);
    pose(X, father, "carry");
    await goTo(tip("carry"), 300);
    pose(X, father, "lay");
    await goTo(tip("lay"), 350);
    await goTo({ x: girl.x - 12, y: girl.y - 12 - 4 * i }, 250);
    // from here it lies on the plate in her hands
    pose(X, girl, `plate${i + 1}`);
    c.el.style.opacity = "0";
    cakes.push(c);
    await $(C.wait(350));
    pose(X, father, "pan");
    await $(C.wait(500));
  }
  if (old) {
    // the smell of the syrup reaches her nose
    for (let i = 0; i < 4; i++) later(X, i * 450, () => rise(run, run.stage, S.waft, jug.x + 6 + i * 4, top - 16, { up: 24, dx: 14, ms: 1300 }));
    await $(C.wait(2000));
    pose(X, old, "awake");
    await $(C.wait(3200));
  } else await $(C.wait(1800));
  await $(vanish(X, [...all, ...cakes.slice(1)]));
  return true;
}

// Water thrown up by the feet in a puddle.
function splashes(X, a) {
  const at = puddlesOn(X.W).map((v) => X.left + v);
  const one = () => {
    if (X.C.halted || X.run.dead || !a.el.isConnected) return;
    const p = actorAt(a.el);
    if (p && +getComputedStyle(a.el).opacity > 0.6 && at.some((v) => Math.abs(p.x - v) < 20)) rise(X.run, X.run.stage, X.S.footSplash, p.x + 2, p.y + 2, { up: 4, dx: -4, ms: 380 });
    X.run.later(130, one);
  };
  X.run.later(100, one);
}
async function runnersScene(X) {
  const { C, P, W, y, run, S } = X, x = (v) => X.left + v;
  const small = W < 260, speed = paceFor(64, W, 9), x0 = x(14), x1 = x(W - 14), bend = P.storm;
  const base = Math.round(Math.max(56, Math.min(W * 0.36, W - 180)));
  decorFor(run, X.card, { kind: "runners", at: base - 18, wide: Math.min(W - base + 18, small ? 120 : 236), snow: P.snow, puddles: P.wet ? puddlesOn(W) : [] });
  const girl = person(X, "girl", "jumper", x(base), y - KERB, -1, { pose: "offer" });
  const father = person(X, "father", "jumper", x(base + 40), y - KERB, -1, { pose: "offer" });
  const old = person(X, "old", "jumper", x(base + (small ? 74 : 112)), y - KERB, -1);
  const cupAt = (a) => { const h = handOf(a, "offer"); return { x: h.x, y: h.y }; };
  const cups = [girl, father].map((a) => { const h = cupAt(a); return thing(X, "cup", h.x, h.y, { mid: true, hidden: true }); });
  const basketAt = [x(base + (small ? 104 : 78))].concat(P.hot ? [x(small ? base + 130 : Math.min(base + 186, W - 16))] : []);
  const baskets = basketAt.map((bx) => thing(X, "basket", bx, y - KERB, { name: "basket", hidden: true }));
  const onlook = [girl, father, old, ...cups, ...baskets];
  await $(Promise.all(onlook.map((a) => enter(X, a, 600))));
  const order = small ? [1, 0, 3] : [0, 1, 2, 4, 5, 3];
  const wait = small ? [0, 2200, 4600] : [0, 1700, 2200, 4400, 4900, 7000];
  const handDx = 2 * (11 + 7 + 1.5) - 23; // the hand held out ahead, from a runner's middle
  // A runner: fades in at the near end, runs the edge; job: what it does on the way.
  const runner = async (i, k) => {
    const who = `run${i}`;
    await $(C.wait(wait[k]));
    const a = person(X, who, null, x0, y, 1, { speed, cycle: 380, name: i === 3 ? "greyrunner" : "runner", pose: "w0" });
    await $(enter(X, a, 350));
    if (P.wet) splashes(X, a);
    const go = async (to, first, ms = 380, v = speed) => {
      const from = a.x, t = (Math.abs(to - from) / v) * 1000;
      if (t < 20) return;
      cycle(X, a, first, ms, 1);
      footsteps(run, X.card, from, to, t, ms / 2, 1, () => C.halted);
      a.x = to;
      a.moving = v === speed;
      await $(C.move(a.el, [C.at(a, from, y), C.at(a, to, y)], t));
      a.moving = false;
    };
    const leave = async (first) => {
      later(X, Math.max(0, ((x1 - a.x) / speed) * 1000 - 450), () => quiet(fade(X, a.el, 1, 0, 450)));
      await go(x1, first);
    };
    const takeFrom = i === 1 ? 0 : P.hot && i === 4 ? 1 : -1;
    if (takeFrom >= 0) {
      const cup = cups[takeFrom], giver = takeFrom ? father : girl, hy = handOf(a, "c0").y;
      const carry = async (to, first, v = speed) => {
        const from = a.x, t = (Math.abs(to - from) / v) * 1000, dx = cup.x - a.x;
        const moving = C.move(cup.el, [C.at(cup, cup.x, cup.y), C.at(cup, to + dx, cup.y)], t);
        cup.x = to + dx;
        await Promise.all([go(to, first, 380, v), $(moving)]);
      };
      await go(cup.x - handDx - 18, "w0");
      await go(cup.x - handDx, "c0");
      // the cup is in both hands for a moment, then goes with the runner
      cup.el.parentNode.appendChild(cup.el);
      C.place(cup, a.x + handDx, hy + cup.h / 2);
      pose(X, giver, "stand", -1);
      a.el.dataset.cup = "taken";
      await carry(a.x + 22, "c0");
      const move = (name) => { const p = handOf(a, name); C.place(cup, p.x, p.y + cup.h / 2); };
      if (i === 4) {
        move("p0");
        run.fx(cup.el.sq, [{ transform: "rotate(0deg)" }, { transform: "rotate(125deg)" }], { duration: 300, fill: "forwards" });
        a.el.dataset.pour = "1";
        for (let t = 0; t < 900; t += 90) later(X, t, () => { const p = actorAt(a.el); if (p) rise(run, run.stage, S.splash, p.x + 2 + (t % 270) / 30, p.y - 30 + (t % 180) / 12, { up: 2, dx: -6, ms: 500 }); });
        await carry(a.x + 30, "p0");
      } else {
        move("d0");
        run.fx(cup.el.sq, [{ transform: "rotate(0deg)" }, { transform: "rotate(-50deg)" }], { duration: 250, fill: "forwards" });
        await carry(a.x + 26, "d0");
        run.fx(cup.el.sq, [{ transform: "rotate(-50deg)" }, { transform: "rotate(0deg)" }], { duration: 200, fill: "forwards" });
      }
      if (i === 4) run.fx(cup.el.sq, [{ transform: "rotate(125deg)" }, { transform: "rotate(0deg)" }], { duration: 200, fill: "forwards" });
      move("c0");
      // and dropped in the basket as the hand passes it
      const to = basketAt[P.hot && i === 4 ? basketAt.length - 1 : 0];
      await carry(Math.max(a.x, to - handDx - 6), "c0");
      const b = baskets[P.hot && i === 4 ? baskets.length - 1 : 0];
      quiet(C.move(cup.el, [C.at(cup, cup.x, cup.y), C.at(cup, to, y - KERB - 8)], 300, "ease-in").then((ok) => ok && fade(X, cup.el, 1, 0, 250)));
      later(X, 450, () => { b.el.dataset.got = "1"; C.swap(b, X.S.basketOne); });
      await leave("w0");
    } else if (i === 3) {
      // the grey-haired one slows to a walk before the old woman, who claps and walks beside him
      // she claps to him while he is still short of her, her hands free before her
      const at = old.x;
      await go(at - 64, "w0");
      a.el.dataset.walk = "1";
      const nearer = go(at - 30, "s0", 640, 30);
      for (let t = 0; t < 4; t++) { pose(X, old, t % 2 ? "clap2" : "clap1", -1); await $(C.wait(260)); }
      await nearer;
      pose(X, old, "stand", 1);
      await go(at + 14, "s0", 640, 30);
      const vw = 30, far = Math.min(44, x1 - a.x - 50), ox = old.x, t = (far / vw) * 1000;
      cycle(X, old, "w0", 560, 1);
      old.x = ox + far;
      old.el.dataset.beside = "1";
      await Promise.all([go(a.x + far, "s0", 640, vw), $(C.move(old.el, [C.at(old, ox, old.y), C.at(old, ox + far, old.y)], t))]);
      pose(X, old, "stand", 1);
      pose(X, a, "n0", 1);
      await $(C.wait(800));
      await leave("w0");
    } else await leave("w0");
  };
  await Promise.all(order.map((i, k) => runner(i, k)));
  await $(C.wait(500));
  await $(vanish(X, [girl, father, old, ...baskets, cups[1]].filter((a) => a.el.style.opacity !== "0")));
  return true;
}

async function walkScene(X) {
  const { C, P, W, y, run } = X, x = (v) => X.left + v;
  const x0 = 24, x1 = W - 24;
  decorFor(run, X.card, { kind: "walk", x0, x1, snow: P.snow });
  const small = W < 260, who = small ? ["father", "girl"] : ["young", "old", "father", "girl"];
  const mid = W / 2, stops = small ? [mid + 12, mid - 8] : [mid + 58, mid + 18, mid - 24, mid - 44];
  const gap = 40, speed = paceFor(24, W, 17);
  const first = P.storm ? "C0" : P.wind ? "S0" : "L0", still = P.storm ? "Cst" : P.wind ? "Sst" : "Lst";
  // the path up over the arch, from px a to px b
  const path = (a, from, to) => Array.from({ length: 17 }, (_, i) => { const v = from + ((to - from) * i) / 16; return C.at(a, x(v), y - liftAt(v, x0, x1)); });
  const walkers = who.map((w) => {
    const a = person(X, w, "jumper", x(x0 - 10), y, 1, { speed, cycle: 700, pose: still });
    const lamp = handOf(a, "Lst", a.w / 2, a.h - 2, 1);
    const gx = P.storm ? lamp.x - 6 : lamp.x, gy = lamp.y + 10;
    a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(P.fog ? 58 : 28, gx, gy, { opacity: P.fog ? 1 : 0.8, attrs: 'data-pd="flame"' }));
    a.lamp = { dx: gx - a.w / 2 };
    return a;
  });
  const go = async (a, from, to) => {
    const ms = (Math.abs(to - from) / speed) * 1000;
    cycle(X, a, first, 700, 1);
    if (X.card) footsteps(run, X.card, x(from), x(to), ms, 350, 1, () => C.halted, P.snow);
    await $(C.move(a.el, path(a, from, to), ms));
    pose(X, a, still, 1);
  };
  await Promise.all(walkers.map((a, i) => (async () => {
    await $(C.wait(i * (gap / speed) * 1000));
    await $(enter(X, a, 500));
    await go(a, x0 - 10, stops[i]);
  })()));
  // along the rail; the lights lie still on the water
  const shine = stops.map((s, i) => {
    const d = document.createElement("div");
    d.dataset.pd = "shine";
    d.innerHTML = [[0, -1, 14], [3, 2, 8], [5, 5, 4]].map(([dx, dy, w]) => `<div style="position:absolute;left:${dx}px;top:${dy}px;width:${w}px;height:2px;background:#ffd66b"></div>`).join("");
    d.style.cssText = `position:absolute;left:0;top:0;transform:translate(${Math.round(x(s) + walkers[i].lamp.dx - 7)}px,${Math.round(y - 6)}px);opacity:0`;
    run.stage.appendChild(d);
    return d;
  });
  try {
    await $(Promise.all(shine.map((d) => fade(X, d, 0, 1, 700))));
    await $(C.wait(1500));
    const girl = walkers[walkers.length - 1];
    pose(X, girl, "resthead", 1);
    await $(C.wait(4000));
    pose(X, girl, still, 1);
    await $(C.wait(400));
    await $(Promise.all(shine.map((d) => fade(X, d, 1, 0, 500))));
  } finally { shine.forEach((d) => d.remove()); }
  await Promise.all(walkers.map((a, i) => (async () => {
    const end = x1 + 10, ms = (Math.abs(end - stops[i]) / speed) * 1000;
    later(X, Math.max(0, ms - 500), () => quiet(fade(X, a.el, 1, 0, 500)));
    await go(a, stops[i], end);
  })()));
  await $(C.wait(500));
  return true;
}

// No card for it: along the bottom of the screen.
async function bottomScene(X) {
  const { C, P, run } = X, w = innerWidth, y = edgeLeg(1, 40).y;
  X.W = w;
  const off = 30;
  const cross = async (a, delay, between) => {
    await $(C.wait(delay));
    C.place(a, off, y, 1);
    await $(enter(X, a, 350));
    const ms = ((w - 2 * off) / a.speed) * 1000;
    later(X, Math.max(0, ms - 450), () => quiet(fade(X, a.el, 1, 0, 450)));
    if (between) between(a, ms);
    cycle(X, a, between === null ? "w0" : a.first || "w0", a.cycle, 1);
    a.x = w - off;
    a.moving = true;
    await $(C.move(a.el, [C.at(a, off, y), C.at(a, w - off, y)], ms));
  };
  if (P.scene === "rider" || P.scene === "breakfast") {
    const a = riderActor(X, off, y);
    a.names = ["w0"];
    for (let t = 700; t < ((w - 60) / a.speed) * 1000 - 600; t += 1300) later(X, t, () => call(X, a, 1));
    await cross(a, 0, null);
  } else if (P.scene === "runners") {
    const speed = paceFor(64, w, 9);
    await Promise.all([1, 0, 3].map((i, k) => cross(person(X, `run${i}`, null, off, y, 1, { speed, cycle: 380, name: "runner", pose: "w0" }), k * 1100)));
  } else {
    const speed = paceFor(26, w, 17), first = P.storm ? "C0" : P.wind ? "S0" : "L0";
    await Promise.all(["father", "girl"].map((who, k) => {
      const a = person(X, who, "jumper", off, y, 1, { speed, cycle: 700, pose: "Lst" });
      const lamp = handOf(a, "Lst", a.w / 2, a.h - 2, 1);
      glow(a, P.fog ? 58 : 28, lamp.x, lamp.y + 10, { opacity: 0.8 });
      a.first = first;
      return cross(a, k * 1500);
    }));
  }
  await $(C.wait(600));
  return true;
}

const SCENES = { church: churchScene, fifes: fifesScene, signal: signalScene, green: greenScene, rider: riderScene, breakfast: breakfastScene, runners: runnersScene, walk: walkScene };
async function patriotsDay(run, ctx) {
  if (!(await run.settle(800))) return;
  const D = diaryOf(run, "pdDate"), P = planOf(ctx, D.st.turn || 0);
  const card = stageFor(run, P);
  if (!card && !["rider", "breakfast", "runners", "walk"].includes(P.scene)) return run.sleep(3000);
  if (ctx.part !== "lead" && ctx.phase === "morning") diaryMark(D, "turn", (D.st.turn || 0) + 1);
  const leg = card ? cardLeg(card, 1, 14) : null;
  return castPass(run, { legs: card ? [leg] : null, speed: 40, cycle: 560 }, async (C) => {
    const X = { run, ctx, P, C, S: things(), look: LOOKS.of(ctx), card };
    if (!card) return bottomScene(X);
    Object.assign(X, { left: card.l, W: card.width, y: card.top - (card.cap ? 2 : 0) });
    await SCENES[P.scene](X);
  });
}

defineSeason({
  id: "patriots-day-us",
  name: "Patriots' Day",
  aka: ["Patriot's Day", "Marathon Monday"],
  since: "0.3.4",
  version: 2,
  cultures: ["usa"],
  region: ["Massachusetts", "Maine"],
  date: DATE.nthWeekday(4, 1, 3),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: patriotsDay,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the rider on her horse", select: '[data-sf-actor="rider"]' },
    decor: { name: "the row of doors", id: "pd-stage", min: 1 },
  },
  internals: { ART, THINGS, POSES, NAMES, WHO, RIDE, planOf, sceneOf, puddlesOn, mouthOf, doorsOn, haltOn, NOSE, DOOR_AT, keyOf, wxOf, liftAt, paceFor, personFrame, riderFrame, sheetOf },
});
} // end of the show's own code
}

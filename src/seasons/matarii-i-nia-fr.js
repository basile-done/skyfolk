// matarii-i-nia-fr: Matari'i i ni'a (French Polynesia, 20 November, from the afternoon: a float heaped with flowers and dancers behind it, a flower crown woven at a table; at dusk people on the shore watch a small tight cluster of stars rise low over the sea; at night it stands higher and blossoms lie on the sand)
//
// One sequence by the time of day. The afternoon is a passing parade on one
// card and, when another card has room, a craft table with a weaver. Dusk,
// night and the small hours are one picture on a card: a patch of sky, the
// sea, a strip of sand and the people watching. It stands for the whole
// window, so nobody comes and goes between sequences. The cluster is the only
// sky object added: small, steady, no twinkle. Cloud hides it and the people
// still look. Rain is welcome: no umbrellas, no hurry, nothing spoiled.

// ---- colours
const MT_PAL = {
  ...PAL, N: "#24170f", s: "#b97c50", q: "#8d5a38", T: "#d9465e", J: "#3a3f66", L: "#f7c835", M: "#e0383a",
  W: "#9a6a3c", X: "#6e4526", G: "#3f8a3a", H: "#2f6b30", h: "#66ad4a", P: "#f27aa8", R: "#e23d3d",
  Y: "#f8ce3a", O: "#f58a2a", F: "#fff6e6", K: "#4a3426",
};
const pal = (o) => ({ ...MT_PAL, ...o });
// the people: plain bright clothes, a crown of flowers for the dancers
const LOOK = {
  watcher: { T: "#e8e2d2", J: "#3a3f66", s: "#b97c50", N: "#24170f", L: "#f7c835", M: "#f27aa8" },
  child: { T: "#f2a93c", J: "#2f7f8a", s: "#c68a5e", N: "#24170f", L: "#fff6e6", M: "#e23d3d" },
  other: { T: "#4fb0b8", J: "#4a3a58", s: "#a86e48", N: "#1a120c", L: "#fff6e6", M: "#f7c835" },
  dancer0: { T: "#e23d5e", J: "#e23d5e", s: "#b97c50", N: "#1a120c", L: "#fff6e6", M: "#f7c835" },
  dancer1: { T: "#f7c835", J: "#f7c835", s: "#a86e48", N: "#1a120c", L: "#e23d3d", M: "#fff6e6" },
  dancer2: { T: "#2f8fd0", J: "#2f8fd0", s: "#c68a5e", N: "#24170f", L: "#f27aa8", M: "#fff6e6" },
  weaver: { T: "#8a4fb0", J: "#8a4fb0", s: "#b97c50", N: "#24170f", L: "#f7c835", M: "#e23d3d" },
};

// ---- one person, facing right, on a 14 × 20 grid (child: 11 × 15).
// o: kid, dress (a long plain skirt), long (hair down the back), crown, legs
// [a, b] | "tuck", arm: "side" | "out" | "up" | "wave" | "point" | "lap" |
// "weave1" | "weave2" | "hold", up (the head tipped back, looking), sit.
const ARMS = {
  side: [[0, 1], [0, 2], [0, 3], [0, 4]], out: [[1, 0], [2, 0], [3, 0], [3, -1]], up: [[1, -1], [1, -2], [2, -3], [2, -4]],
  wave: [[1, 0], [2, -1], [3, -1], [3, -2]], point: [[1, 0], [2, -1], [3, -2], [4, -3], [5, -4]], lap: [[1, 1], [1, 2], [2, 3]],
  weave1: [[1, 1], [2, 2], [3, 1]], weave2: [[1, 1], [2, 2], [3, 3]], hold: [[1, -1], [2, -2], [3, -3]],
};
function person(o = {}) {
  const kid = !!o.kid, W = kid ? 11 : 14, Ht = kid ? 15 : 20, g = grid(W, Ht), [P, H, V] = pen(g);
  const x0 = kid ? 2 : 3, sit = !!o.sit, drop = sit ? (kid ? 3 : 4) : 0, up = o.up ? 1 : 0;
  const X = (x) => x + x0, top = 1 + drop;
  // hair and face (tipped back one pixel when looking up)
  H(X(1), X(4), top - up, "N"); H(X(0), X(5), top + 1 - up, "N");
  for (let y = 2; y <= 4; y++) H(X(1), X(5), top + y - up, "s");
  for (let y = 2; y <= (o.long ? 7 : 3); y++) P(X(0), top + y - up, "N");
  P(X(4), top + 2 - up, "k");
  if (up) H(X(1), X(4), top + 4, "s");
  if (o.crown) { H(X(0), X(5), top - up, "L"); for (const x of [1, 3, 5]) P(X(x), top - up, "M"); P(X(2), top - 1 - up, "L"); P(X(4), top - 1 - up, "M"); }
  // the shirt, then the skirt or the legs
  const body = top + 5, hip = top + 6 + (kid ? 3 : 5);
  for (let y = body; y <= hip; y++) H(X(1), X(4), y, "T");
  const foot = Ht - 1, lg = o.legs || [0, 0];
  if (sit) {
    for (let y = hip + 1; y <= foot - 1; y++) H(X(1), X(6), y, o.dress ? "T" : "J");
    H(X(6), X(7), foot - 1, "q"); H(X(1), X(7), foot, o.dress ? "T" : "J"); P(X(8), foot, "q");
  } else if (lg === "tuck") {
    for (let y = hip + 1; y <= hip + 2; y++) H(X(1), X(4), y, "J");
    H(X(0), X(2), hip + 3, "q"); H(X(3), X(5), hip + 3, "q");
  } else if (o.dress) {
    const n = foot - hip - 1;
    for (let y = hip + 1; y < foot; y++) { const t = (y - hip) / Math.max(1, n), w = Math.round(t * 1.5); H(X(1) - w, X(4) + w, y, "T"); }
    P(X(2), hip + 2, "L"); P(X(4), hip + 4, "L"); P(X(1), hip + 5, "M");
    const [a, b] = lg; H(X(1 + a), X(2 + a), foot, "q"); H(X(3 + b), X(4 + b), foot, "q");
  } else {
    const [a, b] = lg, n = foot - hip - 1;
    for (let y = hip + 1; y < foot; y++) { const t = (y - hip - 1) / Math.max(1, n - 1), A = Math.round(a * t), B = Math.round(b * t); P(X(1 + A), y, "J"); P(X(2 + A), y, "J"); P(X(3 + B), y, "J"); P(X(4 + B), y, "J"); }
    H(X(1 + a), X(2 + a), foot, "q"); H(X(3 + b), X(4 + b), foot, "q");
  }
  // the near arm
  const path = ARMS[o.arm || "side"], sx = X(3), sy = body + 1;
  path.forEach(([ax, ay], i) => P(sx + ax, sy + ay, i === 0 ? "T" : "s"));
  return out(g);
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
// a sheet: walk 0-3, jump 4, slip 5, stand 6, then the extra frames
const sheet = (base, walkArms, extra) => [
  ...W4.map((legs, i) => ({ ...base, legs, ...(walkArms ? { arm: walkArms[i] } : {}) })),
  { ...base, legs: "tuck" }, { ...base, legs: [-2, 2] }, base, ...extra.map((e) => ({ ...base, ...e })),
].map(person);
// the watchers: 7 looking up, 8 pointing, 9 sitting, 10 sitting looking up
const WATCH_EXTRA = [{ up: 1 }, { up: 1, arm: "point" }, { sit: 1, arm: "lap" }, { sit: 1, up: 1, arm: "lap" }];
const WATCHER = sheet({ dress: 1, long: 1 }, null, WATCH_EXTRA);
const OTHER = sheet({}, null, WATCH_EXTRA);
const CHILD = sheet({ kid: 1 }, null, WATCH_EXTRA);
// the dancers: their walk is a dance step; 7 and 8 the arms in the dance
const DANCE_WALK = ["out", "wave", "up", "wave"];
const DANCER = sheet({ dress: 1, long: 1, crown: 1 }, DANCE_WALK, [{ arm: "up" }, { arm: "point" }]);
const DANCER_M = sheet({ crown: 1 }, DANCE_WALK, [{ arm: "up" }, { arm: "point" }]);
// the weaver at the table: 0 and 1 the hands at work, 2 the finished crown held up
const WEAVER = [person({ crown: 1, long: 1, dress: 1, arm: "weave1" }), person({ crown: 1, long: 1, dress: 1, arm: "weave2" }), person({ crown: 1, long: 1, dress: 1, arm: "hold" })];

// ---- the float: a low cart heaped with flowers over a skirt of leaves
const BLOOMS = ["R", "P", "Y", "F", "O"];
// a bloom: four petals and a heart
function bloom(P, x, y, c) {
  P(x, y - 1, c); P(x - 1, y, c); P(x + 1, y, c); P(x, y + 1, c);
  P(x, y, c === "Y" ? "R" : "Y");
}
function floatArt(f) {
  const g = grid(48, 30), [P, H, V] = pen(g);
  const disc = (cx, cy, r, c) => { for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r + r * 0.6) P(x, y, c); };
  // an arch of blooms over the cart, leaves between them
  for (let i = 0; i <= 12; i++) {
    const a = Math.PI * (i / 12), x = Math.round(24 - 19 * Math.cos(a)), y = Math.round(19 - 16 * Math.sin(a));
    P(x - 2, y + 1, "G"); P(x + 2, y - 1, "h"); P(x + 1, y + 2, "G");
    bloom(P, x, y, BLOOMS[(i * 2) % 5]);
  }
  // one great hibiscus standing in the arch: five round petals and its stamen
  V(23, 17, 20, "G"); V(24, 17, 20, "G"); P(20, 18, "h"); P(21, 19, "h"); P(27, 18, "h"); P(26, 19, "h");
  for (const [x, y] of [[24, 8], [29, 11], [27, 16], [21, 16], [19, 11]]) disc(x, y, 3, "P");
  for (const [x, y] of [[24, 8], [29, 11], [27, 16], [21, 16], [19, 11]]) P(x, y, "F");
  disc(24, 12, 2, "R"); P(24, 12, "Y"); P(25, 11, "Y"); P(26, 10, "Y"); P(27, 9, "Y");
  // the cart's side, covered in flowers
  H(2, 45, 20, "G");
  for (let y = 21; y <= 25; y++) H(1, 46, y, y % 2 ? "H" : "G");
  for (let i = 0; i < 12; i++) bloom(P, 3 + i * 4, i % 2 ? 23 : 21, BLOOMS[(i + 1) % 5]);
  for (const x of [8, 40]) bloom(P, x, 19, x === 8 ? "Y" : "F");
  bloom(P, 14, 19, "R"); bloom(P, 34, 19, "O");
  // two wheels, turning
  for (const wx of [10, 37]) {
    H(wx - 1, wx + 2, 26, "k"); H(wx - 2, wx + 3, 27, "k"); H(wx - 2, wx + 3, 28, "k"); H(wx - 1, wx + 2, 29, "k");
    const spoke = [[0, 27], [1, 28], [0, 28], [-1, 27]][f % 4];
    P(wx + spoke[0], spoke[1], "l"); P(wx + 1 - spoke[0], 55 - spoke[1], "l");
  }
  return out(g);
}
const FLOAT = [0, 1, 2, 3, 0, 0, 0].map(floatArt);

// ---- the weaver's table (34 × 11), the crown on it (by stage) and finished crowns
function tableArt() {
  const g = grid(34, 11), [P, H, V] = pen(g);
  H(0, 33, 2, "W"); H(0, 33, 3, "X");
  V(2, 4, 10, "X"); V(3, 4, 10, "W"); V(30, 4, 10, "X"); V(31, 4, 10, "W");
  // loose flowers waiting on the left end
  bloom(P, 3, 1, "F"); bloom(P, 7, 1, "R"); bloom(P, 11, 1, "Y"); P(5, 1, "G"); P(9, 1, "G");
  return out(g);
}
const TABLE = [tableArt()];
// a flower crown as it grows: 0 the bare stem, 1-3 flowers added
function crownArt(n) {
  const g = grid(11, 5), [P, H] = pen(g);
  H(3, 7, 1, "G"); H(3, 7, 3, "G"); P(2, 2, "G"); P(8, 2, "G");
  const at = [[2, 2, "P"], [4, 3, "F"], [6, 3, "R"], [8, 2, "Y"], [6, 1, "F"], [4, 1, "O"]];
  for (const [x, y, c] of at.slice(0, n * 2)) { P(x, y, c); P(x + 1, y, c); P(x, y - 1, c); }
  return out(g);
}
const CROWN = [0, 1, 2, 3].map(crownArt);

// ---- the shore picture, 96 px of art wide
const SHORE_W = 96, SKY_H = 24, SEA_H = 8, SAND_H = 6;
const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
// is (x, y) kept: its edges fade away in a dither (sides over `side` px, the top over `top`)
const soft = (x, y, side, top) => {
  const k = Math.min(1, (Math.min(x, SHORE_W - 1 - x) + 1) / side, top ? (y + 1) / top : 1);
  return k * 16 > BAYER[y % 4][x % 4] + 0.5;
};
// the sky by bands, from the top down to the horizon: [rows, colour key]
const SKY_BANDS = [[5, "a"], [5, "b"], [6, "c"], [4, "d"], [2, "e"], [2, "f"]];
const SKY_PAL = {
  dusk: { a: "#232858", b: "#2e356c", c: "#46447e", d: "#72527e", e: "#b2656c", f: "#e8955c" },
  night: { a: "#0b1030", b: "#0f163b", c: "#141d49", d: "#1a2656", e: "#223064", f: "#2c3c72" },
  grey: { a: "#4a5266", b: "#555d70", c: "#626a7c", d: "#727888", e: "#868a96", f: "#9a9ca4" },
  greynight: { a: "#1c2030", b: "#222738", c: "#282e40", d: "#2f3548", e: "#373e52", f: "#40475a" },
};
function skyArt() {
  const g = grid(SHORE_W, SKY_H), [P] = pen(g);
  let y = 0;
  for (const [n, c] of SKY_BANDS) for (let i = 0; i < n; i++, y++) {
    // the first row of a band is mixed with the one above, so no hard stripes
    for (let x = 0; x < SHORE_W; x++) if (soft(x, y, 5, 4)) P(x, y, i === 0 && c !== "a" && (x + y) % 2 ? String.fromCharCode(c.charCodeAt(0) - 1) : c);
  }
  return out(g);
}
const SKY = [skyArt()];
// the sea: 0 and 1 the glints moved on
function seaArt(f, rough) {
  const g = grid(SHORE_W, SEA_H), [P, H] = pen(g);
  for (let y = 0; y < SEA_H; y++) for (let x = 0; x < SHORE_W; x++) if (soft(x, y, 5)) P(x, y, y === 0 ? "h" : y < 3 ? "m" : "d");
  for (const [x, y, n] of [[12, 2, 3], [29, 4, 4], [45, 2, 3], [60, 5, 5], [77, 3, 3], [20, 6, 5], [40, 6, 4], [82, 6, 4], [53, 4, 3]]) {
    const at = x + (f ? 3 : 0);
    for (let i = 0; i < n; i++) if (soft(at + i, y, 5)) P(at + i, y, "w");
    if (rough) for (let i = 0; i < n + 2; i++) if (soft(at + i + 8, y - 1, 5)) P(at + i + 8, y - 1, "w");
  }
  return out(g);
}
const SEA = [seaArt(0), seaArt(1)], SEA_ROUGH = [seaArt(0, true), seaArt(1, true)];
const SEA_PAL = {
  dusk: { h: "#f0a268", m: "#34508a", d: "#24386a", w: "#8fb0dc" },
  night: { h: "#3d5590", m: "#172a58", d: "#101f46", w: "#5a78b0" },
  grey: { h: "#aeb4bc", m: "#56687c", d: "#425366", w: "#aab8c6" },
  greynight: { h: "#56607a", m: "#263246", d: "#1b2536", w: "#5c6a84" },
};
// the sand: a ragged, soft-edged strip
function sandArt() {
  const g = grid(SHORE_W, SAND_H), [P] = pen(g);
  for (let y = 0; y < SAND_H; y++) for (let x = 0; x < SHORE_W; x++) {
    if (!soft(x, y, 5) || (y === 0 && (x * 7) % 11 < 5)) continue;
    P(x, y, (x * 5 + y * 3) % 13 === 0 ? "d" : y < 2 ? "l" : "m");
  }
  return out(g);
}
const SAND = [sandArt()];
const SAND_PAL = {
  dusk: { l: "#e8c089", m: "#cfa06c", d: "#a87c54" },
  night: { l: "#8a86a0", m: "#6e6a88", d: "#56536e" },
  snow: { l: "#ffffff", m: "#e6ecf6", d: "#bfcade" },
};
// the cluster (16 × 12): seven stars close together, steady
function starsArt() {
  const g = grid(16, 12), [P] = pen(g);
  // the three brightest, each with four short rays
  for (const [x, y] of [[4, 4], [9, 6], [12, 3]]) { P(x, y - 1, "v"); P(x - 1, y, "v"); P(x + 1, y, "v"); P(x, y + 1, "v"); P(x, y, "n"); }
  for (const [x, y] of [[2, 7], [7, 3], [7, 8], [12, 8]]) { P(x, y, "n"); P(x + 1, y, "v"); }
  return out(g);
}
const STARS = [starsArt()];
// the overcast: heaped clouds right across the sky, thickest where the stars
// would be, and a lower strip of mist
function cloudArt() {
  const g = grid(SHORE_W, 20), [P] = pen(g);
  // puffs [x, y, r]: a heap is many round tops over a level underside
  const heaps = [
    [[8, 8, 4], [14, 6, 5], [21, 9, 4]],
    [[30, 5, 4], [36, 4, 4], [42, 6, 3]],
    [[52, 12, 5], [59, 8, 6], [68, 6, 6], [76, 9, 6], [84, 12, 5], [63, 13, 6], [73, 14, 6]],
    [[20, 15, 3], [26, 14, 4], [33, 16, 3]],
  ];
  for (const heap of heaps) {
    const floor = Math.max(...heap.map(([, y]) => y)) + 2;
    const inside = (x, y) => y <= floor && heap.some(([cx, cy, r]) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r + r * 0.5);
    for (let y = 0; y < 20; y++) for (let x = 0; x < SHORE_W; x++) if (inside(x, y) && soft(x, y, 5)) P(x, y, !inside(x, y - 2) ? "l" : y >= floor - 1 ? "d" : "m");
  }
  return out(g);
}
const CLOUD = [cloudArt()];
const CLOUD_PAL = {
  dusk: { l: "#d3d5dc", m: "#a7abb8", d: "#8a8ea0" }, night: { l: "#5a6078", m: "#444b63", d: "#363c52" }, storm: { l: "#777d91", m: "#4e5468", d: "#3a3f52" },
};
function mistArt() {
  const g = grid(SHORE_W, 4), [, H] = pen(g);
  for (const [x0, x1, y] of [[14, 40, 0], [6, 62, 1], [2, 74, 2], [30, 58, 3], [56, 90, 0], [68, 93, 1], [80, 88, 2]]) H(x0, x1, y, "m");
  return out(g);
}
const MIST = [mistArt()];
// loose blossoms lying on the sand (one each, five colours)
const LOOSE = BLOOMS.map((c) => {
  const g = grid(5, 3), [P, H] = pen(g);
  P(1, 0, c); P(3, 0, c); H(0, 4, 1, c); P(2, 1, c === "Y" ? "R" : "Y"); P(1, 2, c); P(3, 2, "G");
  return out(g);
});
const DROP = [["..g..", ".gvg.", ".vvv.", "..v.."]];
const RING = [["..www..", ".w...w.", "..www.."]];

const art = (frames, p, o) => ({ frames, pal: pal(p), ...o });
const flat = (frames, p, o) => art(frames, p, { ring: false, ...o });
const snowOf = (frames) => ({ frames: snowTop(frames, { rel: true }), pal: MT_PAL, ring: false });
const PEOPLE = {
  watcher: [WATCHER, LOOK.watcher], other: [OTHER, LOOK.other], child: [CHILD, LOOK.child],
  dancer0: [DANCER, LOOK.dancer0], dancer1: [DANCER_M, LOOK.dancer1], dancer2: [DANCER, LOOK.dancer2],
};
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, [f, p]]) => [k, art(f, p)])),
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, [f]]) => [k + "Snow", snowOf(f)])),
  // dark glasses on the dancers in the heat
  ...Object.fromEntries(["dancer0", "dancer1", "dancer2"].map((k) => [k + "Shades", { frames: PEOPLE[k][0].map((f) => {
    const g = grid(f[0].length + 2, f.length + 2), [, H] = pen(g), y = f.findIndex((r, i) => i < 8 && r.includes("k"));
    if (y >= 0) { const x = f[y].indexOf("k") + 1; H(x - 2, x + 1, y + 1, "k"); H(x, x + 1, y + 2, "k"); }
    return out(g);
  }), pal: MT_PAL, ring: false }])),
  weaver: art(WEAVER, LOOK.weaver), weaverSnow: snowOf(WEAVER),
  float: art(FLOAT, {}), floatSnow: snowOf(FLOAT),
  table: art(TABLE, {}), crown: art(CROWN, {}),
  ...Object.fromEntries(Object.entries(SKY_PAL).map(([k, p]) => ["sky_" + k, flat(SKY, p)])),
  ...Object.fromEntries(Object.entries(SEA_PAL).map(([k, p]) => ["sea_" + k, flat(SEA, p)])),
  ...Object.fromEntries(Object.entries(SEA_PAL).map(([k, p]) => ["rough_" + k, flat(SEA_ROUGH, p)])),
  ...Object.fromEntries(Object.entries(SAND_PAL).map(([k, p]) => ["sand_" + k, flat(SAND, p)])),
  ...Object.fromEntries(Object.entries(CLOUD_PAL).map(([k, p]) => ["cloud_" + k, flat(CLOUD, p)])),
  stars: flat(STARS, { n: "#ffffff", v: "#a9c6ff" }),
  mist: flat(MIST, { m: "#d6dce6" }),
  ...Object.fromEntries(LOOSE.map((f, i) => ["loose" + i, art([f], {})])),
  drop: flat(DROP, { g: "#d6efff", v: "#5aa8e8" }), ring: flat(RING, { w: "#c4d6ee" }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// One scene per time of day (cell: the small hours, dawn, morning, afternoon,
// dusk, the evening). Dawn and morning are outside the show's hours: a forced
// preview there plays the parade.
const SCENE_OF = ["watch", "parade", "parade", "parade", "rising", "shore"];
const sceneOf = (ctx) => SCENE_OF[cell(ctx)];
// the weathers that cover the sky: the cluster is not drawn
const OVERCAST = new Set(["cloudy", "rain", "storm", "snow", "fog", "exceptional"]);
// the cluster's top above the horizon, px of art, per scene (the higher the later)
const LIFT = { rising: 12, shore: 15, watch: 18 };
// the people of each shore scene: [sheet, x of the middle (art px), frame at rest]
const WATCHERS = {
  rising: [["watcher", 15, 6], ["child", 28, 6], ["other", 41, 6]],
  shore: [["watcher", 15, 9], ["child", 29, 9], ["other", 43, 6]],
  watch: [["other", 30, 9]],
};
// the blossoms on the sand: [x of the middle, px above the bottom, colour]
const PETALS = [[8, 1, 1], [22, 0, 3], [36, 2, 0], [51, 1, 2], [59, 3, 3], [68, 0, 4], [79, 2, 1], [88, 0, 2]];
const STARS_X = 62;
function plan(ctx) {
  const f = ctx.family, scene = sceneOf(ctx), overcast = OVERCAST.has(f), shore = scene !== "parade";
  const night = scene === "shore" || scene === "watch";
  const sky = overcast ? (night ? "greynight" : "grey") : night ? "night" : "dusk";
  const wind = windOf(ctx);
  return {
    scene, shore, night, sky,
    cluster: shore && !overcast,
    cloud: shore && overcast ? (f === "storm" || f === "exceptional" ? "storm" : night ? "night" : "dusk") : null,
    lift: shore ? LIFT[scene] : 0,
    blossoms: night,
    rough: wind >= 3, waves: wind >= 3 ? 700 : wind >= 2 ? 1100 : 1900,
    rings: f === "rain" || f === "storm", mist: f === "fog", snow: f === "snow",
    freezing: ctx.band === "freezing", hot: ctx.band === "hot" && f !== "rain" && f !== "storm" && f !== "snow",
  };
}
// the look of the dancers and the weaver: rain is welcome (no umbrella), nobody hurries or slips
const lookOf = (ctx) => {
  const look = LOOKS.of(ctx);
  return { ...look, acc: look.acc === "umbrella" ? (ctx.band === "hot" ? "shades" : null) : look.acc, hurry: false, slip: false };
};

// ---- the shore picture
// its sand reaches SINK px into the card's top padding, so it stands less far up
const PANEL_W = SHORE_W * 2, PANEL_H = (SKY_H + SEA_H + SAND_H) * 2, SINK = 10;
const HORIZON = SKY_H * 2;
// an endless cycle kept in step through redraws
function inStep(an, ms) { if (an) an.currentTime = document.timeline.currentTime % ms; return an; }
const at = (sp, f, cx, bottom, o) => frameHtml(sp, f, cx - sp.w / 2, bottom - sp.h, o);
function shoreHtml(S, D) {
  const P = D.P;
  let h = at(S["sky_" + P.sky], 0, PANEL_W / 2, HORIZON);
  // the cluster, clipped at the horizon so it comes up out of the sea
  if (P.cluster) h += `<div style="position:absolute;left:0;top:0;width:${PANEL_W}px;height:${HORIZON}px;overflow:hidden"><div class="mt-stars" style="position:absolute;left:${STARS_X * 2}px;top:${HORIZON - P.lift * 2 - S.stars.h / 2}px">${frameHtml(S.stars, 0, 0, 0)}</div></div>`;
  if (P.cloud) h += at(S["cloud_" + P.cloud], 0, PANEL_W / 2, HORIZON - 2, { cls: "mt-cloud" });
  const sea = S[(P.rough ? "rough_" : "sea_") + P.sky];
  h += frameHtml(sea, 0, 0, HORIZON, { cls: "mt-sea" });
  // its light on the water
  if (P.cluster) for (const [x, y, w] of [[STARS_X * 2 + 10, 3, 6], [STARS_X * 2 + 18, 7, 4], [STARS_X * 2 + 6, 10, 4]]) h += `<div class="mt-glint" style="position:absolute;left:${x}px;top:${HORIZON + y}px;width:${w}px;height:2px;background:#a9c6ff;opacity:.6"></div>`;
  if (P.rings) for (const [x, y] of [[26, 7], [74, 11], [124, 5], [166, 10], [100, 3]]) h += frameHtml(S.ring, 0, x, HORIZON + y, { cls: "mt-ring" });
  if (P.mist) for (const [y, o] of [[HORIZON - 9, 0.55], [HORIZON + 6, 0.45]]) h += frameHtml(S.mist, 0, 0, y, { cls: "mt-mist", style: `opacity:${o}` });
  h += frameHtml(S[P.snow ? "sand_snow" : P.night || P.sky === "greynight" ? "sand_night" : "sand_dusk"], 0, 0, HORIZON + SEA_H * 2);
  if (P.blossoms) for (const [x, y, c] of PETALS) h += at(S["loose" + c], 0, x * 2, PANEL_H - y * 2, { cls: "mt-blossom" });
  WATCHERS[P.scene].forEach(([kind, x], i) => {
    const f = D.frames[i], bottom = PANEL_H - 4, sp = S[kind];
    h += `<div class="mt-p" data-k="${i}" data-who="${kind}" style="position:absolute;left:${x * 2 - sp.w / 2}px;top:${bottom - sp.h}px;width:${sp.w}px;height:${sp.h}px">${frameHtml(sp, f, 0, 0, { cls: "mt-body" })}${P.snow ? frameHtml(S[kind + "Snow"], f, -(S[kind + "Snow"].w - sp.w) / 2, -(S[kind + "Snow"].h - sp.h) / 2, { cls: "mt-cap" }) : ""}</div>`;
  });
  return `<div class="mt-shore" data-scene="${P.scene}" style="position:absolute;left:0;top:0;width:${PANEL_W}px;height:${PANEL_H}px">${h}</div>`;
}
// the moving parts of a freshly drawn picture: the waves and the rain's rings
function stir(run, S, root, D) {
  const P = D.P, sea = root.querySelector(".mt-sea img");
  if (sea) { const sp = S[(P.rough ? "rough_" : "sea_") + P.sky]; inStep(run.loop(sea, sp.w, P.waves, 2), P.waves); }
  root.querySelectorAll(".mt-ring").forEach((el, i) => {
    const an = run.fx(el, [{ transform: "scale(.4)", opacity: 0 }, { opacity: 0.9, offset: 0.3 }, { transform: "scale(1.3)", opacity: 0 }], { duration: 1500, iterations: Infinity });
    inStep(an, 1500 * 7);
    if (an) an.currentTime += i * 310;
  });
}
function setPose(S, root, D, i, f) {
  D.frames[i] = f;
  const el = root && root.querySelector(`.mt-p[data-k="${i}"]`);
  if (!el) return;
  setFrame(el.querySelector(".mt-body"), S[el.dataset.who], f);
  const cap = el.querySelector(".mt-cap");
  if (cap) setFrame(cap, S[el.dataset.who + "Snow"], f);
}
const rootOf = (M) => {
  const el = M.fixed || (firstBox(M.shore) && firstBox(M.shore).el);
  return el ? el.querySelector(".mt-shore") : null;
};
const rest = (scene) => WATCHERS[scene].map((w) => w[2]);
const looking = (f) => (f === 9 ? 10 : 7);
// draw (again) and set going whatever is standing
function draw(run, S, el, D) {
  el.innerHTML = shoreHtml(S, D);
  stir(run, S, el, D);
}
// the card for the shore, kept while it is measured: among the wide ones with
// the picture's height free under the strip, the one whose band above is
// emptiest (0: blank), the highest of equals
function shorePick() {
  let kept = null;
  return (cards) => {
    const wide = cards.filter((c) => c.width >= PANEL_W + 2 && c.top < innerHeight);
    let c = wide.find((k) => k.el === kept);
    if (!c) {
      const need = { w: PANEL_W, up: PANEL_H - SINK, l: 0, r: 0 };
      const cost = (k) => (k.room < PANEL_H ? 1e9 : 0) + blankCost(k, need);
      c = byTop(wide).reduce((best, k) => (!best || cost(k) < cost(best) ? k : best), null);
    }
    kept = c ? c.el : null;
    return c ? [c] : [];
  };
}
function ensureShore(run, S, M, P) {
  const key = JSON.stringify(P);
  if (M.shore && M.shore.dead) M.shore = null;
  if (M.data && (M.shore || M.fixed)) {
    if (M.key === key) return;
    const was = M.data.P;
    M.key = key;
    M.data.P = P;
    if (was.scene !== P.scene) M.data.frames = rest(P.scene);
    if (M.shore) DECOR.redraw(M.shore);
    else draw(run, S, M.fixed, M.data);
    // the stars move on up, or come out from the cloud, never a jump
    const stars = rootOf(M) && rootOf(M).querySelector(".mt-stars");
    if (stars && !was.cluster) run.fx(stars, [{ opacity: 0 }, { opacity: 1 }], { duration: 2000 });
    else if (stars && was.lift !== P.lift) run.fx(stars, [{ transform: `translateY(${(P.lift - was.lift) * 2}px)` }, { transform: "translateY(0)" }], { duration: 3000, easing: "ease-in-out" });
    return;
  }
  M.key = key;
  M.data = { P, frames: rest(P.scene) };
  const wide = (c) => c.width >= PANEL_W + 2;
  if (DECOR.forDecor(run.owner).some(wide)) {
    M.shore = run.decorate({
      id: "matarii-shore", zone: "centre-top", w: PANEL_W, h: PANEL_H, sink: SINK, data: M.data,
      pick: shorePick(),
      draw: (box) => draw(run, S, box.el, box.data),
      grow: (box) => fadeIn(box, 1500), leave: fadeOut,
    });
    return;
  }
  // no card wide enough: the shore along the bottom of the screen
  const el = M.fixed = document.createElement("div");
  el.dataset.sfFixed = "";
  el.dataset.sfActor = "shore";
  el.style.cssText = `position:absolute;left:max(0px, calc(50% - ${PANEL_W / 2}px));bottom:0;width:${PANEL_W}px;height:${PANEL_H}px`;
  run.stage.appendChild(el);
  draw(run, S, el, M.data);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 1500 });
  run.atEnd(() => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 900, fill: "forwards" }).finished.catch(() => {}));
}
function dropShore(M) {
  if (M.shore && !M.shore.dead) DECOR.retire(M.shore);
  if (M.fixed) M.fixed.remove();
  M.shore = M.fixed = M.data = M.key = null;
}

// ---- the dusk, night and small-hours sequence
async function watchSea(run, S, M, P, ctx) {
  const D0 = diaryOf(run, "matariiDate");
  const fresh = P.scene === "rising" && P.cluster && !D0.st.risen;
  ensureShore(run, S, M, P);
  const D = M.data;
  if (fresh) {
    // marked as it starts: a scroll or a new window draws it risen
    diaryMark(D0, "risen");
    D.frames = rest(P.scene);
    // under the horizon from the first frame: it is never seen up and then down again
    const stars = rootOf(M) && rootOf(M).querySelector(".mt-stars");
    if (stars) run.fx(stars, [{ transform: `translateY(${P.lift * 2 + 14}px)` }, { transform: "translateY(0)" }], { duration: 7000, delay: 1500, easing: "ease-out", fill: "backwards" });
  }
  const pose = (i, f) => setPose(S, rootOf(M), D, i, f);
  const people = WATCHERS[P.scene];
  // heads tip back one after another; then one points, another after
  const beats = [];
  for (let i = 0; i < people.length; i++) beats.push(fresh ? 1600 : 700, () => pose(i, looking(people[i][2])));
  const pointer = people.findIndex((w) => w[2] === 6);
  if (pointer >= 0) {
    const who = P.scene === "rising" ? people.length - 1 : pointer;
    beats.push(fresh ? 3000 : 1500, () => pose(who, 8), 3500, () => pose(who, 7));
    if (people.length > 2 && P.scene === "rising") beats.push(1200, () => pose(1, 8), 2500, () => pose(1, 7));
  }
  beats.push(3000, () => people.forEach((w, i) => pose(i, w[2])), 1500);
  // breath in the cold, a drop of sweat in the heat
  if (P.freezing || P.hot) {
    for (let k = 0; k < 5; k++) beats.push(() => {
      const root = rootOf(M), el = root && root.querySelector(`.mt-p[data-k="${k % people.length}"]`);
      if (!el) return;
      if (P.freezing) breath(run, el.offsetLeft + el.offsetWidth - 2, el.offsetTop + 12, { parent: root });
      else rise(run, root, S.drop, el.offsetLeft + el.offsetWidth - 2, el.offsetTop + 22, { up: 8, dx: 3, ms: 1200 });
    }, 900);
  }
  await run.beats(...beats);
}

// ---- the afternoon: the weaver's table
const TABLE_W = 68, TABLE_H = 48;
function tableHtml(S, D) {
  const cap = D.snow ? frameHtml(S.weaverSnow, D.hands, 4, TABLE_H - 4 - S.weaver.h, { cls: "mt-cap" }) : "";
  let h = frameHtml(S.weaver, D.hands, 4, TABLE_H - 4 - S.weaver.h, { cls: "mt-weaver" }) + cap
    + frameHtml(S.table, 0, TABLE_W - S.table.w + 2, TABLE_H - S.table.h);
  // finished crowns lie at the far end; the one being woven by the hands
  for (let i = 0; i < D.done; i++) h += frameHtml(S.crown, 3, 46, TABLE_H - S.table.h - 4 - i * 4, { cls: "mt-done" });
  h += D.hands === 2 ? frameHtml(S.crown, 3, 20, TABLE_H - 4 - S.weaver.h + 8, { cls: "mt-crown" })
    : frameHtml(S.crown, D.stage, 24, TABLE_H - S.table.h - 2, { cls: "mt-crown" });
  return h;
}
function ensureTable(run, S, M, snow, avoid) {
  if (M.table && !M.table.dead) { setDecor(M.table, "snow", snow); return M.table; }
  const chosen = new Set();
  // a card of its own with a blank spot above it, so it covers no text or
  // button; else no table at all
  const need = { w: TABLE_W, up: TABLE_H - 2, l: 0, r: 0, inset: 12 };
  const ok = (c) => c.el !== avoid && c.width >= TABLE_W + 24 && !(c.room < TABLE_H + 4) && !blankCost(c, need);
  if (!DECOR.forDecor(run.owner).some(ok)) return null;
  M.table = run.decorate({
    id: "matarii-table", zone: "top-right", w: TABLE_W, h: TABLE_H, inset: 12, sink: 2,
    data: { hands: 0, stage: 0, done: Math.min(2, diaryOf(run, "matariiDate").st.crowns || 0), snow },
    pick: (cards) => keepChoice(cards.filter((c) => c.el !== avoid), chosen, 1, ok),
    draw: (box) => { box.el.innerHTML = tableHtml(S, box.data); },
    grow: (box) => fadeIn(box, 1200), leave: fadeOut,
  });
  return M.table;
}
function dropTable(M) {
  if (M.table && !M.table.dead) DECOR.retire(M.table);
  M.table = null;
}
// the weaving: the crown grows, is held up, and joins the others
async function weave(run, M) {
  const d = M.table;
  if (!d || d.dead) return;
  const set = (k, v) => setDecor(d, k, v);
  const work = async (n) => { for (let i = 0; i < n; i++) { set("hands", i % 2); if (!(await run.sleep(420))) return false; } return true; };
  set("stage", 0);
  for (let s = 1; s <= 3; s++) {
    if (!(await work(6))) return;
    set("stage", s);
  }
  if (!(await work(4))) return;
  set("hands", 2);
  if (!(await run.sleep(1800))) return;
  const D0 = diaryOf(run, "matariiDate"), n = (D0.st.crowns || 0) + 1;
  diaryMark(D0, "crowns", n);
  set("stage", 0);
  set("done", Math.min(2, n));
  set("hands", 0);
}

// ---- the afternoon: the float and the dancers behind it
function actor(C, run, S, kind, who, look) {
  return C.actor(S[kind], who, {
    speed: 34, cycle: 640,
    dress: (el) => LOOKS.dress(run, el, who === "float" ? { ...look, acc: look.acc === "snow" ? "snow" : null, sweat: false, breath: false, glow: false } : look,
      { strips: { snow: S[kind + "Snow"], shades: S[kind + "Shades"] }, glow: 50, mouth: [4, 12], brow: [4, 8] }),
  });
}
const DANCERS = ["dancer0", "dancer1", "dancer2"];
// how many dancers follow on a card w px wide
const dancersFor = (w) => (w >= 290 ? 3 : 2);
async function paradeScene(C, run, S, L, side, look) {
  const float = actor(C, run, S, "float", "float", look);
  const list = DANCERS.slice(0, dancersFor(Math.abs(L.x1 - L.x0) + 100)).map((k) => actor(C, run, S, k, "dancer", look));
  const all = [float, ...list], end = L.x1;
  // each comes into view where the card begins, the float first
  const gapMs = (i) => (i ? 1700 + (i - 1) * 800 : 0);
  const mid = L.x0 + (end - L.x0) * 0.66;
  await Promise.all(all.map(async (a, i) => {
    await $(C.wait(gapMs(i)));
    C.place(a, L.x0, L.y, side);
    await $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 0 }, { ...C.at(a, a.x, a.y), opacity: 1 }], 500));
    // a halt on the way for a round of the dance, the float ahead
    await $(C.walk(a, L, mid - side * (i ? 26 + i * 30 : 0)));
    if (i) await $(C.hold([[a, [7, 8, 6, 7, 8], side]], 2400 - (i - 1) * 300, 420));
    else { C.pose(a, 6, side); await $(C.wait(1800)); }
    await $(C.walk(a, L, end));
    await $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], 600));
    a.el.style.display = "none";
  }));
}
// no card wide enough: the same along the bottom of the screen
function strollParade(run, S, side, look) {
  return castPass(run, { side, legs: null }, async (C) => {
    const float = actor(C, run, S, "float", "float", look), list = DANCERS.slice(0, 2).map((k) => actor(C, run, S, k, "dancer", look));
    await Promise.all([float, ...list].map((a, i) => C.wait(i ? 1200 + i * 800 : 0).then((ok) => ok && C.stroll(a, side, 14000))));
  });
}
// the float's card: wide, with room for it; never the table's
const FLOAT_NEED = [260, 200];
async function afternoon(run, S, M, ctx) {
  const look = lookOf(ctx), side = (M.seq++) % 2 ? -1 : 1, snow = ctx.family === "snow";
  const pass = DECOR.forPass(run.owner), own = ownCard(run);
  const taken = () => { const b = M.table && !M.table.dead && firstBox(M.table); return b ? [b.card.el] : []; };
  const pick = () => FLOAT_NEED.reduce((c, w) => c || pickCard(pass, w, { own, avoid: taken(), room: 56 }), null);
  ensureTable(run, S, M, snow, null);
  let card = pick();
  // only one card has room: the float has it, and the table stays away
  if (!card && M.table) { dropTable(M); card = pick(); }
  if (!card) { await Promise.all([strollParade(run, S, side, look), weave(run, M)]); return; }
  const L = cardLeg(card, side, 50);
  await Promise.all([
    castPass(run, { side, legs: [L], stand: 6 }, (C) => paradeScene(C, run, S, L, side, look)),
    weave(run, M),
  ]);
}

// ---- one sequence
async function show(run, ctx) {
  const S = sprites(), M = run.mt || (run.mt = { seq: 0 }), P = plan(ctx);
  if (!(await run.settle(1500))) return;
  if (P.shore) {
    dropTable(M);
    await watchSea(run, S, M, P, ctx);
  } else {
    dropShore(M);
    await afternoon(run, S, M, ctx);
  }
  await run.sleep(600);
}

defineSeason({
  id: "matarii-i-nia-fr",
  name: "Matari'i i ni'a",
  aka: ["Te Tau 'Auhune", "la fête de l'Abondance"],
  since: "0.3.4",
  cultures: ["france"],
  date: DATE.fixed(11, 20),
  region: "Polynésie française",
  parts: { lead: { days: 0 }, day: { phases: ["afternoon", "dusk", "night"] }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "dusk" },
    caps: true,
    decor: { name: "the shore", id: "matarii-shore", min: 1 },
  },
  internals: {
    ART, sprites, sceneOf, SCENE_OF, plan, lookOf, OVERCAST, LIFT, WATCHERS, PETALS, STARS_X, PANEL_W, PANEL_H, HORIZON, TABLE_W, TABLE_H, FLOAT_NEED, DANCERS, dancersFor,
    person, WATCHER, OTHER, CHILD, DANCER, WEAVER, FLOAT, CROWN, STARS,
  },
});

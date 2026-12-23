// epiphany-us: Epiphany in Tarpon Springs, 6 Jan (sponge boats at the dock in the morning; in the afternoon the white dove rises, the boys dive from their small boats and the cross is held high, then food and music on the docks; quiet water and lamps otherwise)
//
// The Greek Orthodox community of Tarpon Springs, Florida, keeps Epiphany by
// the water: a white dove is released, a wooden cross goes into Spring Bayou
// and teenage boys dive for it. This is a church rite, so it is drawn
// quietly: no clergy, no church, no blessing, no crowd, no flag. The cross is
// seen only falling through the air (nobody is shown throwing it) and then
// held high by the boy who found it. It never floats or lies anywhere, it
// decorates nothing, and nothing around it is a joke, a slip or a race. The
// boys are small, in plain shirts and shorts.
//
// Everything stands on one ribbon of water along the bottom of the screen
// (fixed to it: scrolling changes nothing, unless the weather strip is so low
// that the water stands above it), with a dock and boats on it. The water
// stays for the whole window; only the figures on it change.

// ---- art
const EP_PAL = {
  ...PAL,
  R: "#34303f", q: "#54506a", // the bearer's plain dark robe and its fold
  B: "#93abc8", // the blue-grey shade of the dove, and the edge of snow
  T: "#f1e6c4", t: "#cdbb8a", // the cross: small, pale, plain
  D: "#b48a55", E: "#8a6438", F: "#60442a", // dock planks, shade, posts
  h: "#4a2c1a", j: "#a86a38", // hair: the boys and the people on the dock, the dove bearer
  M: "#f3d9a0", // lamp light
  C: "#c4cbd4", // grey shade on white
};

// a water tile 32 px wide: a wavy crest, then darker rows, a few glints
function waterTile(rows, cols, phase = 0, rough = 1) {
  const [c0, c1, c2, c3] = cols, W = 32, g = grid(W, rows), [P] = pen(g);
  for (let x = 0; x < W; x++) {
    const y0 = Math.round(rough * (1 + Math.sin(((x + phase) / W) * Math.PI * 4)));
    for (let y = y0; y < rows; y++) P(x, y, y === y0 ? c0 : y < y0 + 3 ? c1 : y < rows * 0.66 ? c2 : c3);
  }
  for (const [x, y] of [[3, 6], [4, 6], [5, 6], [19, 8], [20, 8], [11, 11], [12, 11], [27, 5], [28, 5]]) if (y < rows) P((x + phase) % W, y, c1);
  return g.map((r) => r.join(""));
}
const WATER_DAY = ["1", "2", "3", "4"], WATER_NIGHT = ["5", "6", "7", "8"], WATER_FOG = ["9", "0", "I", "J"];
const WATER_PAL = {
  ...PAL, 1: "#d6f3e8", 2: "#4fb3a0", 3: "#2f928a", 4: "#247572", 5: "#7fa9c4", 6: "#2a5878", 7: "#1f4666", 8: "#183752",
  9: "#eef2f0", 0: "#a9c2bd", I: "#8aa8a5", J: "#77938f",
};

// a sponge boat, 48 × 30: a long white hull with a blue band, a
// wheelhouse, and one bare mast aft of the bow whose boom runs one way only,
// low over the deck (a mast with a bar to both sides would read as a cross);
// no flag, no pennant
function spongeBoat() {
  const g = grid(48, 30), [P, H, V] = pen(g);
  V(14, 6, 20, "a"); V(15, 6, 20, "a");
  // the boom and the furled sail on it, rising towards the stern
  line(g, 16, 18, 29, 15, "a");
  line(g, 16, 17, 28, 14, "n");
  line(g, 17, 16, 26, 14, "C");
  for (let y = 12; y <= 20; y++) H(31, 40, y, "n");
  H(30, 41, 11, "u");
  for (let y = 14; y <= 16; y++) { H(33, 34, y, "v"); H(37, 38, y, "v"); }
  for (let y = 20; y <= 28; y++) {
    const k = y - 20, l = 1 + Math.max(0, k - 2) * 1.4, r = 46 - Math.max(0, k - 1) * 1.2;
    H(Math.round(l), Math.round(r), y, y === 20 ? "a" : y === 22 || y === 23 ? "u" : y >= 26 ? "v" : "n");
  }
  H(1, 4, 19, "u"); H(1, 2, 18, "u"); H(43, 46, 19, "u"); H(45, 46, 18, "u");
  return out(g);
}
// a small rowing boat, 32 × 9
function rowBoat() {
  const g = grid(32, 9), [P, H] = pen(g);
  H(0, 31, 0, "n"); H(0, 31, 1, "n"); H(1, 30, 2, "u"); H(1, 30, 3, "u"); H(2, 29, 4, "u"); H(3, 28, 5, "n"); H(4, 27, 6, "u"); H(6, 25, 7, "u"); H(9, 22, 8, "a");
  P(0, 0, "a"); P(31, 0, "a");
  return out(g);
}
// the dock: one tile, 16 × 18 (planks, then a post and the water under it)
function dockTile() {
  const g = grid(16, 18), [P, H, V] = pen(g);
  H(0, 15, 0, "D"); H(0, 15, 1, "D"); H(0, 15, 2, "D"); H(0, 15, 3, "E"); H(0, 15, 4, "F");
  P(7, 0, "E"); P(7, 1, "E"); P(7, 2, "E"); P(15, 0, "E"); P(15, 1, "E"); P(15, 2, "E");
  for (let y = 5; y < 18; y++) { H(2, 4, y, "F"); P(3, y, "E"); }
  return g.map((r) => r.join(""));
}

// a boy, 16 × 18: 0 standing in his boat, 1 arms up, 2 leaping (slanting
// down to the right), 3 head first. Shirt and shorts in capitals S and U.
function boy(f) {
  const g = grid(16, 18), [P, H, V] = pen(g);
  if (f <= 1) {
    const up = f === 1;
    H(6, 9, 3, "h"); H(5, 10, 4, "h"); H(6, 9, 5, "s"); H(6, 9, 6, "s"); P(7, 5, "k"); P(9, 5, "k"); H(7, 8, 7, "s");
    H(5, 10, 8, "S"); H(5, 10, 9, "S"); H(5, 10, 10, "S"); H(5, 10, 11, "S");
    H(5, 10, 12, "U"); H(5, 10, 13, "U"); P(7, 13, "."); P(8, 13, ".");
    V(6, 14, 17, "s"); V(9, 14, 17, "s");
    if (up) { V(4, 1, 8, "s"); V(11, 1, 8, "s"); P(5, 8, "s"); P(10, 8, "s"); }
    else { V(4, 9, 12, "s"); V(11, 9, 12, "s"); P(4, 8, "S"); P(11, 8, "S"); }
  } else if (f === 2) {
    // legs up behind, on the left; arms and head low on the right
    line(g, 0, 3, 3, 6, "s"); line(g, 0, 4, 3, 7, "s");
    for (let k = 0; k < 3; k++) { H(3 + k, 5 + k, 6 + k, "U"); }
    for (let k = 0; k < 4; k++) { H(6 + k, 9 + k, 8 + k, "S"); }
    H(10, 12, 12, "h"); H(11, 13, 13, "s"); H(10, 12, 13, "s"); P(13, 12, "h");
    line(g, 11, 14, 14, 17, "s"); line(g, 13, 14, 15, 16, "s");
  } else {
    V(6, 0, 3, "s"); V(9, 0, 3, "s");
    H(5, 10, 4, "U"); H(5, 10, 5, "U");
    H(5, 10, 6, "S"); H(5, 10, 7, "S"); H(5, 10, 8, "S"); H(5, 10, 9, "S");
    H(7, 8, 10, "s"); H(6, 9, 11, "s"); H(6, 9, 12, "s"); H(5, 10, 13, "h"); H(6, 9, 14, "h");
    V(4, 9, 16, "s"); V(11, 9, 16, "s"); P(5, 17, "s"); P(10, 17, "s");
  }
  return out(g);
}
const BOYS = [0, 1, 2, 3].map(boy);
const SHIRTS = [{ S: "n", U: "u" }, { S: "v", U: "a" }, { S: "g", U: "k" }];
// a boy's head and shoulders above the water, 14 × 10
function swimHead() {
  const g = grid(14, 10), [P, H] = pen(g);
  H(5, 8, 0, "h"); H(4, 9, 1, "h"); H(5, 8, 2, "s"); H(5, 8, 3, "s"); P(6, 2, "k"); P(8, 2, "k"); H(6, 7, 4, "s");
  H(3, 10, 5, "S"); H(3, 10, 6, "S"); H(2, 11, 7, "S");
  H(0, 3, 8, "g"); H(10, 13, 8, "g"); H(2, 11, 9, "g");
  return out(g);
}
// the finder, 18 × 26: up out of the water to the chest, one arm straight up,
// the small plain cross in his hand well above his head
function finderArt() {
  const g = grid(18, 26), [P, H, V] = pen(g);
  V(13, 0, 9, "T"); V(14, 0, 9, "t"); H(10, 17, 3, "T"); H(10, 17, 4, "t");
  H(12, 15, 9, "s"); H(12, 15, 10, "s");
  V(13, 11, 17, "s"); V(14, 11, 16, "s");
  H(5, 9, 11, "h"); H(4, 10, 12, "h"); H(5, 9, 13, "s"); H(5, 9, 14, "s"); H(5, 9, 15, "s"); P(6, 13, "k"); P(8, 13, "k"); H(6, 8, 16, "s");
  H(4, 12, 17, "n"); H(3, 14, 18, "n"); H(3, 13, 19, "n"); H(3, 11, 20, "n"); H(3, 11, 21, "n"); H(3, 11, 22, "n");
  V(2, 19, 22, "s"); V(12, 19, 22, "s");
  H(0, 4, 23, "g"); H(11, 17, 23, "g"); H(3, 14, 24, "g"); H(5, 12, 25, "g");
  return out(g);
}
// the cross in flight, 8 × 11: the same plain shape, no detail
function crossArt() {
  const g = grid(8, 11), [, H, V] = pen(g);
  V(3, 0, 10, "T"); V(4, 0, 10, "t"); H(0, 7, 3, "T"); H(0, 7, 4, "t");
  return out(g);
}
// a white dove flying to the right, 26 × 22, both wings clear of the body in
// every frame: 0 up, 1 spread wide, 2 down; blue-grey along its underside, so
// that it holds on a white card
function dove(f) {
  const g = grid(26, 22), [P, H] = pen(g);
  // a wing: root (x0 … x1, on row y0) to tip, w wide at the root, w1 at the tip
  const wing = (x0, y0, tx, ty, w, w1, ch, under) => {
    const n = Math.max(Math.abs(ty - y0), 1);
    for (let k = 0; k <= n; k++) {
      const u = k / n, x = Math.round(x0 + (tx - x0) * u), y = y0 + Math.round((ty - y0) * u), ww = Math.round(w + (w1 - w) * u);
      H(x, x + ww - 1, y, ch);
      P(under < 0 ? x : x + ww - 1, y, "B");
    }
  };
  // the far wing first, behind the body
  if (f === 0) wing(13, 10, 17, 2, 5, 2, "n", 1);
  else if (f === 1) { for (let k = 0; k < 4; k++) H(15 + k * 2, 18 + k * 2, 9 - k, "n"); H(20, 24, 5, "n"); H(20, 23, 6, "B"); }
  else wing(13, 13, 16, 19, 5, 2, "B", 1);
  // tail, body, head
  H(0, 5, 11, "n"); H(1, 6, 12, "n"); H(0, 5, 13, "B");
  H(7, 17, 10, "n"); H(5, 18, 11, "n"); H(5, 18, 12, "n"); H(7, 17, 13, "n"); H(9, 15, 14, "B");
  H(17, 20, 8, "n"); H(16, 21, 9, "n"); H(17, 21, 10, "n"); H(18, 20, 11, "n"); P(19, 9, "k"); P(22, 10, "y"); P(22, 9, "y");
  // the near wing over it
  if (f === 0) wing(9, 11, 3, 0, 7, 3, "n", -1);
  else if (f === 1) { for (let k = 0; k < 5; k++) H(9 - k * 2, 14 - k * 2, 10 - k, "n"); H(1, 5, 6, "B"); H(3, 6, 8, "B"); H(5, 8, 9, "B"); H(9, 13, 11, "B"); }
  else { wing(8, 11, 4, 20, 7, 3, "n", -1); H(8, 13, 10, "n"); }
  return out(g);
}
// the dove bearer, 18 × 22, small, a young woman in a plain dark robe, her
// brown hair tied back, facing right: 0 the dove held in her hands, 1 her
// hands lifted, 2 her hands lowered
function bearer(f) {
  const g = grid(18, 22), [P, H, V] = pen(g);
  // hair tied back at the neck; face, neck, a light collar
  H(5, 8, 1, "j"); H(4, 9, 2, "j"); H(4, 6, 3, "j"); H(4, 5, 4, "j"); P(4, 5, "j"); P(3, 5, "j"); H(2, 3, 6, "j"); P(2, 7, "j"); P(2, 8, "j");
  H(7, 9, 3, "s"); H(6, 9, 4, "s"); H(5, 9, 5, "s"); H(5, 9, 6, "s"); P(8, 4, "k"); H(6, 7, 7, "s"); H(5, 8, 8, "w");
  for (let y = 9; y <= 13; y++) H(4, 8, y, "R");
  for (let y = 14; y <= 19; y++) H(y < 17 ? 4 : 3, y < 17 ? 9 : 10, y, "R");
  V(6, 14, 19, "q"); H(4, 5, 20, "s"); H(8, 9, 20, "s"); H(4, 6, 21, "k"); H(8, 10, 21, "k");
  if (f === 0) {
    H(8, 10, 11, "R"); H(9, 10, 12, "R"); H(11, 13, 12, "s"); // sleeves and hands
    H(10, 15, 10, "n"); H(11, 14, 11, "n"); H(9, 11, 9, "n"); H(13, 15, 9, "n"); H(14, 15, 8, "n"); P(16, 9, "y"); P(15, 8, "k"); H(11, 12, 11, "B");
  } else if (f === 1) {
    line(g, 8, 10, 12, 6, "R"); line(g, 8, 11, 13, 6, "R"); H(13, 14, 5, "s"); H(13, 14, 4, "s");
    line(g, 9, 9, 11, 4, "R"); H(11, 12, 3, "s"); H(11, 12, 2, "s");
  } else { V(9, 9, 14, "R"); V(8, 9, 13, "q"); H(9, 10, 15, "s"); }
  return out(g);
}
// people on the dock, 12 × 17, plain clothes, facing right: 0 and 1 walking,
// 2 standing, 3 sitting, 4 and 5 playing (seated, a small stringed instrument)
function folk(f) {
  const g = grid(12, 17), [P, H, V] = pen(g), sit = f >= 3, d = sit ? 3 : 0;
  H(4, 7, d, "h"); H(3, 7, d + 1, "h"); H(4, 7, d + 2, "s"); H(4, 7, d + 3, "s"); P(6, d + 2, "k"); H(5, 6, d + 4, "s");
  for (let y = d + 5; y <= d + 9; y++) H(3, 8, y, "S");
  if (!sit) {
    H(3, 8, 10, "U"); H(3, 8, 11, "U");
    const legs = f === 0 ? [2, 8] : f === 1 ? [4, 6] : [4, 7];
    for (let y = 12; y <= 15; y++) { const k = (y - 12) / 3; P(Math.round(4 + (legs[0] - 4) * k), y, "U"); P(Math.round(7 + (legs[1] - 7) * k), y, "U"); }
    H(legs[0], legs[0] + 1, 16, "k"); H(legs[1], legs[1] + 1, 16, "k");
    V(9, 6, 9, "S"); P(9, 10, "s"); V(2, 6, 9, "S"); P(2, 10, "s");
  } else {
    H(3, 10, 13, "U"); H(3, 10, 14, "U"); V(10, 15, 16, "U"); V(9, 15, 16, "U"); H(9, 11, 16, "k");
    if (f === 3) { line(g, 9, 9, 10, 11, "S"); P(10, 12, "s"); }
    else {
      line(g, 5, 12, 11, 8, "a"); H(4, 6, 11, "l"); H(4, 7, 12, "l"); H(4, 6, 13, "l");
      P(9, f === 4 ? 9 : 10, "s"); P(6, f === 4 ? 12 : 11, "s"); H(8, 8, 10, "S");
    }
  }
  return out(g);
}
const FOLK = [0, 1, 2, 3, 4, 5].map(folk);
const CLOTHES = [{ S: "u", U: "k" }, { S: "w", U: "a" }, { S: "e", U: "k" }, { S: "d", U: "u" }];
function tableArt() {
  const g = grid(20, 12), [P, H, V] = pen(g);
  H(0, 19, 4, "n"); H(0, 19, 5, "C");
  V(2, 6, 11, "F"); V(17, 6, 11, "F");
  H(3, 6, 3, "w"); H(4, 5, 2, "l"); H(8, 11, 3, "w"); H(9, 10, 2, "e"); P(9, 1, "r"); H(14, 16, 3, "w"); H(14, 16, 2, "y");
  return out(g);
}
function lampArt() {
  const g = grid(5, 17), [P, H, V] = pen(g);
  H(1, 3, 0, "k"); H(0, 4, 1, "k");
  for (let y = 2; y <= 5; y++) { H(1, 3, y, "M"); P(0, y, "k"); P(4, y, "k"); }
  H(0, 4, 6, "k"); V(2, 7, 16, "k");
  return out(g);
}
// snow lying on a boat: two white pixels on the top of every column down to
// row maxRow, under a blue-grey edge that shows on a white card; on the
// boat's outlined grid (one pixel more each side), as snowTop's
function snowOn(rows, maxRow) {
  const g = grid(rows[0].length + 2, rows.length + 2), [P] = pen(g);
  for (let x = 0; x < rows[0].length; x++) {
    const y = rows.findIndex((r) => r[x] !== ".");
    if (y < 0 || y > maxRow) continue;
    P(x + 1, y - 1, "B"); P(x + 1, y, "n"); P(x + 1, y + 1, "n"); P(x + 1, y + 2, "n");
  }
  return out(g);
}
// the splash, 16 × 10, three frames
function splashArt(f) {
  const g = grid(16, 10), [P, H, V] = pen(g);
  if (f === 0) { H(3, 12, 9, "g"); V(5, 6, 8, "n"); V(10, 6, 8, "n"); H(7, 8, 7, "n"); H(7, 8, 8, "n"); }
  else if (f === 1) { H(2, 13, 9, "g"); V(7, 1, 8, "n"); V(8, 2, 8, "g"); P(4, 4, "n"); P(3, 6, "n"); P(11, 3, "n"); P(12, 6, "n"); P(5, 7, "g"); P(10, 7, "g"); }
  else { H(0, 15, 9, "g"); P(2, 6, "n"); P(13, 5, "n"); P(6, 4, "g"); P(10, 4, "g"); }
  return out(g);
}
const NOTE = ["...nn", "...n.", "...n.", "...n.", ".nnn.", "nnnn.", ".nn.."];

const art = (frames, o) => ({ frames, pal: EP_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const SPONGE = spongeBoat(), ROW = [...blank(32, 2), ...rowBoat()]; // two clear rows for the snow on it
const ART = {
  sponge: art([SPONGE]), spongeSnow: over([snowOn(SPONGE, 22)]),
  row: art([ROW]), rowSnow: over([snowOn(ROW, 3)]),
  dock: over([dockTile()]),
  ...Object.fromEntries(SHIRTS.flatMap((c, i) => [[`boy${i}`, art(tint(BOYS, c))], [`head${i}`, art(tint([swimHead()], c))]])),
  finder: art([finderArt()]), cross: art([crossArt()]),
  dove: art([0, 1, 2].map(dove)), bearer: art([0, 1, 2].map(bearer)),
  ...Object.fromEntries(CLOTHES.flatMap((c, i) => {
    const f = tint(FOLK, c);
    return [[`folk${i}`, art(f)], [`folkSnow${i}`, over(snowTop(f, { rel: true }))]];
  })),
  table: art([tableArt()]), lamp: art([lampArt()]), splash: art([0, 1, 2].map(splashArt)), note: art([NOTE]),
  water: { frames: [waterTile(18, WATER_DAY)], pal: WATER_PAL, ring: false }, waterFront: { frames: [waterTile(9, WATER_DAY, 7)], pal: WATER_PAL, ring: false },
  waterNight: { frames: [waterTile(18, WATER_NIGHT)], pal: WATER_PAL, ring: false }, waterNightFront: { frames: [waterTile(9, WATER_NIGHT, 7)], pal: WATER_PAL, ring: false },
  waterFog: { frames: [waterTile(18, WATER_FOG)], pal: WATER_PAL, ring: false }, waterFogFront: { frames: [waterTile(9, WATER_FOG, 7)], pal: WATER_PAL, ring: false },
};
const sprites = lazyArt(ART);

// the names of what stands on the water (data-sf-actor)
const WHO = {
  diver: { name: "diver" }, finder: { name: "finder" }, cross: { name: "cross" }, splash: { name: "splash" },
  bearer: { name: "bearer" }, dove: { name: "dove" }, folk: { name: "folk" },
  sponge: { name: "sponge" }, row: { name: "row" }, lamp: { name: "lamp" }, table: { name: "table" },
};

// ---- the story's choices (pure; unit-tested)
// The scenes of each time of day: the small hours, dawn, morning, afternoon,
// dusk, the evening. The afternoon tells the day in its order: the dove, the
// dive, then food and music on the docks.
const BY_CELL = [["night"], ["daybreak"], ["boats"], ["dove", "dive", "docks"], ["lamps"], ["lamps"]];
// In the hour after solar noon (ctx.noon): the dove, then the dive.
const sceneOf = (ctx) => (ctx.noon === true ? ["dove", "dive"] : BY_CELL[cell(ctx)]).slice();
function stateOf(ctx, seq = 0) {
  const list = sceneOf(ctx), f = ctx.family, last = list.length - 1;
  return {
    // the docks come last and stay for the rest of the window
    scene: list[list[last] === "docks" ? Math.min(seq, last) : seq % list.length],
    water: ctx.phase === "night" || ctx.phase === "dusk" ? "waterNight" : f === "fog" ? "waterFog" : "water",
    lit: lampsLit(ctx),
    snow: f === "snow",
    rough: windOf(ctx) >= 2,
    storm: windOf(ctx) === 3,
  };
}
// Where the water lies: along the bottom of the screen (lift 0), or lift px
// above it, over a weather strip so low that it would be covered. top: the
// highest a thing may reach. → null when there is no room at all.
const NEED_H = 120;
function frameOfScreen(vh, strip) {
  if (!strip) return { lift: 0, top: 4 };
  if (vh - strip.bottom >= NEED_H + 4) return { lift: 0, top: strip.bottom + 4 };
  if (strip.top - 60 >= NEED_H) return { lift: vh - Math.floor(strip.top) + 2, top: 58 };
  return null;
}
// The cross's way through the air, u 0 … 1: px to the right of where it goes
// in, and up from the water: a low arc from the side, falling as things fall.
// → { x, up }; it ends under the front waves.
const CROSS_FROM = 84, CROSS_END = -30, CROSS_APEX = 0.22;
function crossAt(u, high) {
  const g = (high - CROSS_END) / (1 - CROSS_APEX) ** 2;
  return { x: CROSS_FROM * (1 - u), up: high - g * (u - CROSS_APEX) ** 2 };
}
// Two boats, three boys in each, either side of the place where the cross
// goes in (0): every boy leaps inwards, towards it, and the nearest lands
// nearest, so nobody lands on another. → [{ x (standing), to, wait }]
const BOAT_X = 122;
const BOYS_AT = [-1, 1].flatMap((side) => [-18, 0, 18].map((dx) => {
  const far = (dx * side) / 18 + 1; // 0 the inner boy … 2 the outer one
  return { side, x: side * BOAT_X + dx, to: side * (28 + far * 23), wait: far * 150 };
}));

// ---- the water: one for the window, hung from the bottom and the middle of
// the screen, so a resize or a turned phone carries all of it along
const WIDE = 320; // px: what every scene fits in
function waterOf(run) {
  const S = sprites(), root = document.createElement("div");
  root.className = "ep-bayou";
  root.dataset.sfFixed = "";
  root.style.cssText = "position:absolute;left:0;right:0;top:0;bottom:0;overflow:hidden;isolation:isolate;opacity:0";
  // where the figures stand: x from the middle, y from the water's base
  const mid = document.createElement("div");
  mid.dataset.sfFixed = "";
  mid.style.cssText = "position:absolute;left:50%;bottom:0;width:0;height:0";
  root.appendChild(mid);
  run.stage.appendChild(root);
  const W = { run, S, root, mid, F: null, seq: 0, scene: null, hidden: true, waves: [], kind: "" };
  const veil = (to, ms) => run.fx(root, [{ opacity: +getComputedStyle(root).opacity }, { opacity: to }], { duration: ms, fill: "forwards" }).finished.then(() => true, () => false);
  const hide = () => { if (!W.hidden) { W.hidden = true; veil(0, 150); } };
  const measure = () => frameOfScreen(innerHeight, keepClear(run.owner).strip);
  const room = (F) => innerHeight - F.lift - F.top;
  // Lay the water where the screen has room for it and show it. → false: none
  W.lay = () => {
    const F = measure();
    if (!F) { hide(); return false; }
    if (W.F && W.F.lift !== F.lift && !W.hidden) return false; // the watch below takes it away first
    W.F = F;
    root.style.bottom = `${F.lift}px`;
    if (W.hidden) { W.hidden = false; veil(1, 700); }
    return true;
  };
  W.room = () => room(W.F);
  // The weather strip scrolls, the water does not: while the strip moves
  // where the water stands clear of it, the water goes at once and comes
  // back at its new place when the page is quiet; the scene plays on. Where
  // the screen no longer holds the scene, that scene fades and the next one
  // starts fresh.
  (async () => {
    let seen = run.quietAt;
    while (await run.sleep(100)) {
      if (run.quietAt === seen && !W.hidden) continue;
      seen = run.quietAt;
      const F = measure(), T = W.scene;
      if (!F || !W.F || Math.abs(F.lift - W.F.lift) > 2) hide();
      if (F && T && !T.dead && (room(F) < T.tall || innerWidth < Math.min(WIDE, T.width))) T.end(200);
      if (W.hidden && F && run.calm()) W.lay();
    }
  })();
  // The two ribbons of waves; others for another time of day or wind fade in
  // over the ones there, which then go.
  W.water = (P) => {
    const ms = P.storm ? 1300 : P.rough ? 2000 : 3600, kind = `${P.water} ${ms}`;
    if (kind === W.kind) return;
    W.kind = kind;
    const old = W.waves;
    W.waves = [[S[P.water], 1, 1], [S[`${P.water}Front`], 4, -1]].map(([sp, z, dir]) => {
      const el = document.createElement("div");
      el.className = "ep-water";
      el.dataset.sfFixed = "";
      el.style.cssText = `position:absolute;left:0;bottom:0;width:100%;height:${sp.h}px;z-index:${z};overflow:hidden`;
      el.innerHTML = `<div style="position:absolute;left:${-sp.w}px;top:0;width:calc(100% + ${sp.w * 2}px);height:${sp.h}px;background:url(${sp.url}) repeat-x 0 0/${sp.w}px ${sp.h}px;image-rendering:pixelated"></div>`;
      root.appendChild(el);
      run.fx(el.firstChild, [{ transform: "translateX(0)" }, { transform: `translateX(${dir * sp.w}px)` }], { duration: ms, iterations: Infinity });
      if (old.length) run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900 });
      return el;
    });
    if (old.length) run.later(950, () => old.forEach((el) => el.remove()));
  };
  run.atEnd(() => veil(0, 900));
  return W;
}

// ---- one scene's figures on the water (x from the middle of the screen, y
// from the water's base: up is negative)
function sceneOn(W, key, P, look) {
  const { run, S, mid } = W, els = [];
  const T = { key, dead: false, tall: 60, width: innerWidth, gone: null };
  T.over = new Promise((res) => { T.gone = res; });
  const alive = (ok) => ok && !T.dead;
  T.sleep = async (ms) => alive(!T.dead && (await run.sleep(ms)));
  // the line boats float on, and the deck of the dock
  const Y = -S.waterFront.h + 1, deck = Y - 20;
  const at = (sp, x, y) => `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - sp.h)}px)`;
  const add = (el) => { el.dataset.sfFixed = ""; mid.appendChild(el); els.push(el); return el; };
  // a figure: its bottom centre at (x, y)
  const put = (sp, who, x, y, o = {}) => {
    const el = add(run.actor(sp, who.name));
    el.style.zIndex = o.z || 3;
    el.style.transform = at(sp, x, y);
    if (o.d < 0) el.fl.style.transform = "scaleX(-1)";
    el.sp = sp;
    el.px = x;
    el.py = y;
    frame(el, o.f || 0);
    if (o.hidden) el.style.opacity = "0";
    return el;
  };
  const frame = (el, f) => { for (const img of el.fr.querySelectorAll("img.st")) img.style.transform = `translateX(${-f * el.sp.w}px)`; };
  // along the points [{ x, y, o (opacity) }]
  const go = async (el, pts, dur, easing = "linear") => {
    if (T.dead) return false;
    const last = pts[pts.length - 1];
    el.px = last.x;
    el.py = last.y;
    return alive(await run.move(el, pts.map((p) => ({ transform: at(el.sp, p.x, p.y), opacity: p.o == null ? 1 : p.o })), dur, easing));
  };
  // up and down on the waves: a boat and whoever stands in it alike
  const rock = P.storm ? 4 : P.rough ? 3 : 2;
  const ride = (el, delay = 0) => run.fx(el.sq, [{ transform: "translateY(0)" }, { transform: `translateY(${rock}px)` }, { transform: "translateY(0)" }], { duration: P.storm ? 1100 : 2600, delay, iterations: Infinity, easing: "ease-in-out" });
  const boat = (kind, x, o = {}) => {
    const el = put(S[kind], WHO[kind], x, Y + (kind === "row" ? 4 : 6), o);
    if (P.snow) run.wear(el, S[`${kind}Snow`], null, null, "snow");
    ride(el, o.delay);
    return el;
  };
  const dock = (l, r) => {
    const sp = S.dock, el = add(document.createElement("div"));
    el.className = "ep-dock";
    el.style.cssText = `position:absolute;left:${l}px;top:${deck}px;width:${r - l}px;height:${sp.h}px;z-index:2;background:url(${sp.url}) repeat-x 0 0/${sp.w}px ${sp.h}px;image-rendering:pixelated`;
    // the snow's blue-grey edge keeps it apart from a white card behind
    if (P.snow) el.innerHTML = `<div data-look="snow" style="position:absolute;left:0;right:0;top:-2px;height:4px;background:#fff;border-top:2px solid ${EP_PAL.B}"></div>`;
    return el;
  };
  // breath in the frost, drops of sweat in the heat: the toolkit's ticks ask
  // where on the screen the figure is, and ours stand from the middle
  const puffs = (el, tick) => follow(run, el, (p, e) => T.dead || W.hidden || tick({ ...p, x: p.x + W.root.clientWidth / 2, top: p.top + W.root.clientHeight }, e), 150);
  const breathe = (el, mouth) => { if (look.breath) puffs(el, breather(run, mouth, { every: 1300 })); };
  // someone on the dock: its feet on the planks, dressed for the weather
  const person = (kind, x, o = {}) => {
    const el = put(S[`folk${kind}`], WHO.folk, x, deck + 2 + (o.drop || 0), { z: 3, ...o });
    LOOKS.dress(run, el, { ...look, breath: false, sweat: false }, { umbrella: [o.d < 0 ? -10 : -6, -16], strips: { snow: S[`folkSnow${kind}`] } });
    breathe(el, [8, 10]);
    if (look.sweat) puffs(el, breather(run, [4, 7], { every: 1400, fx: sweat }));
    return el;
  };
  const lamp = (x) => {
    const el = put(S.lamp, WHO.lamp, x, deck + 2, { z: 2 });
    if (P.lit) run.glow(el, 56, S.lamp.w / 2, 9);
    return el;
  };
  const splash = (x) => {
    if (T.dead) return;
    const el = put(S.splash, WHO.splash, x, Y + 4, { z: 5 });
    run.loop(el.fr.querySelector("img"), S.splash.w, 540, 3);
    run.move(el, [{ opacity: 1 }, { opacity: 0.9, offset: 0.8 }, { opacity: 0 }], 520).then(() => el.remove());
  };
  const show = () => { for (const el of els) if (el.style.opacity !== "0") run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 }); };
  // The figures fade, each on its own (the waves pass before and behind
  // them), and the scene is over for whoever still plays it.
  const end = (ms) => {
    if (T.dead) return;
    T.dead = true;
    T.gone(false);
    for (const el of els) if (el.isConnected) run.fx(el, [{ opacity: +getComputedStyle(el).opacity }, { opacity: 0 }], { duration: ms, fill: "forwards" }).finished.then(() => el.remove(), () => {});
  };
  return Object.assign(T, { run, S, Y, deck, room: W.room(), put, frame, go, ride, boat, dock, breathe, person, lamp, splash, show, end });
}

// ---- the scenes: set(T) puts the figures there, → what play needs; play(T,
// c) is one sequence. stays: a sequence of the same scene goes on with the
// same figures, nothing fades.
const still = async (T) => T.sleep(12000);
const SCENES = {
  // the morning: the sponge boats at the dock, a man walking the planks
  boats: {
    stays: true,
    set(T) {
      T.dock(-65, 65);
      T.boat("sponge", -105);
      T.boat("sponge", 105, { delay: 700, d: -1 });
      return T.person(0, -48);
    },
    async play(T, man) {
      const stride = async (to) => {
        man.fl.style.transform = to < man.px ? "scaleX(-1)" : "";
        const an = T.run.loop(man.fr.querySelector("img"), man.sp.w, 760, 2);
        const ok = await T.go(man, [{ x: man.px, y: man.py }, { x: to, y: man.py }], Math.abs(to - man.px) * 40);
        an.cancel();
        T.frame(man, 2);
        return ok;
      };
      return (await T.sleep(1500)) && (await stride(46)) && (await T.sleep(2600)) && (await stride(-8)) && T.sleep(3200);
    },
  },
  // the young woman lifts her hands and the white dove flies up over the water
  dove: {
    set(T) {
      T.dock(-152, -20);
      T.boat("row", 118, { delay: 500 });
      const her = T.put(T.S.bearer, WHO.bearer, -40, T.deck + 2);
      T.breathe(her, [8, 10]);
      // as high as the screen has room for
      her.up = Math.max(20, Math.min(200, T.room + T.deck - 26 - T.S.dove.h - 4));
      T.tall = her.up + 26 - T.deck + T.S.dove.h;
      return her;
    },
    async play(T, her) {
      if (!(await T.sleep(2600))) return false;
      const x = her.px + 14, y = T.deck - 26, bird = T.put(T.S.dove, WHO.dove, x, y, { z: 6 });
      T.frame(her, 1);
      T.run.fx(bird.fr.querySelector("img"), [0, 1, 2, 1].map((f) => ({ transform: `translateX(${-f * bird.sp.w}px)`, easing: "steps(1, end)" })).concat({ transform: "translateX(0px)" }), { duration: 640, iterations: Infinity });
      // out over the water, climbing all the way, and gone in the air
      const n = 14, path = Array.from({ length: n + 1 }, (_, i) => {
        const u = i / n;
        return { x: x + 150 * u ** 1.4, y: y - her.up * (1 - (1 - u) ** 1.6), o: u < 0.8 ? 1 : (1 - u) / 0.2 };
      });
      if (!(await T.go(bird, path, 6000))) return false;
      bird.remove();
      T.frame(her, 2);
      return T.sleep(2000);
    },
  },
  // the boys wait in their small boats; the cross is seen falling; they all
  // dive towards the place where it went in; one comes up with it held high
  dive: {
    set(T) {
      const boys = BOYS_AT.map((b, n) => {
        // feet down inside the hull, which is drawn over them
        const el = T.put(T.S[`boy${n % 3}`], WHO.diver, b.x, T.Y - 8, { z: 2, d: -b.side });
        T.ride(el, b.side > 0 ? 400 : 0);
        return Object.assign(el, { b });
      });
      for (const side of [-1, 1]) T.boat("row", side * BOAT_X, { delay: side > 0 ? 400 : 0 });
      boys.high = Math.max(60, Math.min(108, T.room + T.Y - T.S.cross.h - 4));
      T.tall = boys.high - T.Y + T.S.cross.h;
      return boys;
    },
    async play(T, boys) {
      const { S, Y } = T;
      if (!(await T.sleep(2600))) return false;
      // the cross, already in the air, upright; between the back and the
      // front waves, so that the water closes over it
      const n = 24, ms = 1700, pts = Array.from({ length: n + 1 }, (_, i) => { const p = crossAt(i / n, boys.high); return { x: p.x, y: Y - p.up, o: Math.min(1, i / 3) }; });
      const cross = T.put(S.cross, WHO.cross, pts[0].x, pts[0].y, { z: 2, hidden: true });
      T.run.later((pts.findIndex((p) => p.y >= Y) / n) * ms, () => T.splash(crossAt(0.9, 0).x));
      if (!(await T.go(cross, pts, ms))) return false;
      cross.remove();
      // each on one arc: hands up, over, head first
      const leap = async (el) => {
        const { x, to, wait } = el.b, y0 = el.py, arc = (u) => ({ x: x + (to - x) * u, y: y0 - 38 * 4 * u * (1 - u) * 1.05 + 22 * u * u });
        const part = (a, b) => T.go(el, [0, 1, 2, 3, 4].map((i) => arc(a + ((b - a) * i) / 4)), (b - a) * 1050);
        if (!(await T.sleep(wait))) return false;
        T.frame(el, 1);
        if (!(await T.sleep(350))) return false;
        el.style.zIndex = 3;
        if (!(await part(0, 0.36))) return false;
        T.frame(el, 2);
        if (!(await part(0.36, 0.74))) return false;
        T.frame(el, 3);
        if (!(await part(0.74, 1))) return false;
        T.splash(to);
        if (!(await T.go(el, [arc(1), { x: to, y: Y + 44, o: 0 }], 240))) return false;
        el.remove();
        return true;
      };
      if ((await Promise.all(boys.map(leap))).includes(false) || !(await T.sleep(1300))) return false;
      // the others come up quietly, and one with the cross above his head
      const up = async (el, y, wait, dur) => (await T.sleep(wait)) && T.go(el, [{ x: el.px, y: el.py, o: 0 }, { x: el.px, y: el.py - 8 }, { x: el.px, y }], dur, "ease-out");
      const heads = [[-42, 8], [44, 8], [-76, 8], [78, 8], [60, 2]].map(([x, y], i) => ({ y: Y + y, el: T.put(S[`head${(i + 1) % 3}`], WHO.diver, x, Y + 26, { z: y < 8 ? 2 : 3, hidden: true, d: -Math.sign(x) }) }));
      const risen = heads.map((h, i) => up(h.el, h.y, i * 220, 700));
      // his head first; then he is up with the cross raised, head and hand in
      // view from the first moment (the cross is never seen without him)
      const own = T.put(S.head0, WHO.diver, 0, Y + 26, { hidden: true });
      if (!(await up(own, Y + 8, 500, 700)) || !(await T.sleep(400))) return false;
      own.remove();
      const finder = T.put(S.finder, WHO.finder, 0, Y + 20);
      if (!(await T.go(finder, [{ x: 0, y: Y + 20 }, { x: 0, y: Y + 8 }], 500, "ease-out")) || (await Promise.all(risen)).includes(false)) return false;
      for (const el of [finder, ...heads.map((h) => h.el)]) T.ride(el);
      return T.sleep(5000);
    },
  },
  // later: food and music on the docks
  docks: {
    stays: true,
    set(T) {
      T.dock(-88, 88);
      T.boat("row", -124);
      T.boat("row", 124, { delay: 900 });
      T.lamp(-80);
      T.lamp(80);
      const player = T.person(0, -54, { f: 4, drop: 2 });
      T.put(T.S.table, WHO.table, 8, T.deck + 2, { z: 4 });
      T.person(1, -21, { f: 3, drop: 2 });
      T.person(2, 36, { f: 3, drop: 2, d: -1 });
      T.person(3, 60, { f: 2, d: -1 });
      return player;
    },
    async play(T, player) {
      for (let i = 0; i < 12; i++) {
        T.frame(player, 4 + (i % 2));
        if (i % 2 === 0) rise(T.run, player, T.S.note, player.sp.w - 2 + (i % 4) * 2, 10, { up: 16, dx: 4, ms: 2200 });
        if (!(await T.sleep(800))) return false;
      }
      return T.sleep(1500);
    },
  },
  // the show's own quiet scenes
  daybreak: {
    stays: true,
    set(T) {
      T.dock(-60, 40);
      T.boat("sponge", -106);
      T.boat("row", 110, { delay: 800 });
      T.person(1, 22, { f: 2 });
    },
    play: still,
  },
  lamps: {
    stays: true,
    set(T) {
      T.dock(-65, 65);
      T.boat("sponge", -105);
      T.boat("sponge", 105, { delay: 700, d: -1 });
      T.lamp(-57);
      T.lamp(57);
      T.person(2, -14, { f: 2 });
      T.person(3, 16, { f: 2, d: -1 });
    },
    play: still,
  },
  night: {
    stays: true,
    set(T) {
      T.dock(-50, 50);
      T.boat("sponge", -96);
      T.lamp(-34);
      T.person(0, 36, { f: 3, drop: 4 });
    },
    play: still,
  },
};

// ---- one sequence: one scene on the water; what is there already stays
async function play(run, ctx) {
  const W = run.ep || (run.ep = waterOf(run));
  if (!W.lay()) return;
  const P = stateOf(ctx, W.seq), look = LOOKS.of(ctx), key = JSON.stringify([P, look]), scene = SCENES[P.scene];
  let T = W.scene;
  W.water(P);
  if (!T || T.dead || T.key !== key || !scene.stays) {
    if (T && !T.dead) {
      T.end(450);
      if (!(await run.sleep(300))) return;
    }
    T = W.scene = sceneOn(W, key, P, look);
    T.cast = scene.set(T);
    T.show();
  }
  W.seq++; // it is on view: whatever cuts it short, the next one follows
  await Promise.race([scene.play(T, T.cast), T.over]);
}

defineSeason({
  id: "epiphany-us",
  name: "Epiphany in Tarpon Springs",
  aka: ["Greek Orthodox Epiphany cross dive"],
  since: "0.3.4",
  cultures: ["usa"],
  region: "Florida",
  date: DATE.fixed(1, 6),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    flyby: { name: "the white dove", select: '[data-sf-actor="dove"]' },
  },
  internals: { ART, sprites, BY_CELL, SCENES, sceneOf, stateOf, frameOfScreen, crossAt, BOYS_AT, BOAT_X, BOYS, finderArt, crossArt, dove, bearer },
});

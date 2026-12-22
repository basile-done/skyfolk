// epiphany-us: Epiphany in Tarpon Springs, 6 Jan (sponge boats at the dock in the morning, the white dove from solar noon, the boys' dive from their small boats and the cross held high in the afternoon, food and music on the docks; quiet water and lamps otherwise)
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
// (fixed to it: scrolling changes nothing), with a dock and boats on it.

// ---- art
const EP_PAL = {
  ...PAL,
  R: "#34303f", q: "#4a4458", // the bearer's plain dark robe and its fold
  T: "#f1e6c4", t: "#cdbb8a", // the cross: small, pale, plain
  D: "#b48a55", E: "#8a6438", F: "#60442a", // dock planks, shade, posts
  H: "#3c2416", // hair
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
  V(14, 0, 20, "a"); V(15, 0, 20, "a");
  // the boom and the furled sail on it, rising towards the stern
  line(g, 16, 16, 29, 13, "a");
  line(g, 16, 15, 28, 12, "n");
  line(g, 17, 14, 26, 12, "C");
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
    H(6, 9, 3, "H"); H(5, 10, 4, "H"); H(6, 9, 5, "s"); H(6, 9, 6, "s"); P(7, 5, "k"); P(9, 5, "k"); H(7, 8, 7, "s");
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
    H(10, 12, 12, "H"); H(11, 13, 13, "s"); H(10, 12, 13, "s"); P(13, 12, "H");
    line(g, 11, 14, 14, 17, "s"); line(g, 13, 14, 15, 16, "s");
  } else {
    V(6, 0, 3, "s"); V(9, 0, 3, "s");
    H(5, 10, 4, "U"); H(5, 10, 5, "U");
    H(5, 10, 6, "S"); H(5, 10, 7, "S"); H(5, 10, 8, "S"); H(5, 10, 9, "S");
    H(7, 8, 10, "s"); H(6, 9, 11, "s"); H(6, 9, 12, "s"); H(5, 10, 13, "H"); H(6, 9, 14, "H");
    V(4, 9, 16, "s"); V(11, 9, 16, "s"); P(5, 17, "s"); P(10, 17, "s");
  }
  return out(g);
}
const BOYS = [0, 1, 2, 3].map(boy);
const SHIRTS = [{ S: "n", U: "u" }, { S: "v", U: "a" }, { S: "g", U: "k" }];
// a boy's head and shoulders above the water, 14 × 10
function swimHead() {
  const g = grid(14, 10), [P, H] = pen(g);
  H(5, 8, 0, "H"); H(4, 9, 1, "H"); H(5, 8, 2, "s"); H(5, 8, 3, "s"); P(6, 2, "k"); P(8, 2, "k"); H(6, 7, 4, "s");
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
  H(5, 9, 11, "H"); H(4, 10, 12, "H"); H(5, 9, 13, "s"); H(5, 9, 14, "s"); H(5, 9, 15, "s"); P(6, 13, "k"); P(8, 13, "k"); H(6, 8, 16, "s");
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
// a white dove, 16 × 12: wings 0 up, 1 level, 2 down
function dove(f) {
  const g = grid(16, 12), [P, H] = pen(g);
  H(3, 10, 6, "n"); H(3, 11, 7, "n"); H(4, 9, 8, "C");
  H(11, 13, 4, "n"); H(11, 13, 5, "n"); P(12, 4, "k"); P(14, 5, "y"); H(10, 12, 6, "n");
  H(0, 3, 5, "n"); H(1, 3, 6, "n"); H(0, 2, 8, "n");
  if (f === 0) { for (let k = 0; k < 6; k++) H(4 + Math.floor(k / 2), 6 + Math.floor(k / 2) + (k > 2 ? 1 : 0), k, k < 5 ? "n" : "C"); }
  else if (f === 1) { H(2, 8, 4, "n"); H(3, 9, 5, "n"); H(3, 7, 6, "C"); }
  else { for (let k = 0; k < 4; k++) H(5 - Math.floor(k / 2), 8 - Math.floor(k / 2), 8 + k, k < 2 ? "C" : "n"); }
  return out(g);
}
// the dove bearer, 14 × 20, small, in a plain dark robe, facing right:
// 0 the dove held in her hands, 1 her hands lifted, 2 her hands lowered
function bearer(f) {
  const g = grid(14, 20), [P, H, V] = pen(g);
  H(4, 7, 3, "H"); H(3, 8, 4, "H"); V(3, 5, 9, "H"); V(4, 5, 8, "H"); H(5, 7, 5, "s"); H(5, 7, 6, "s"); H(5, 7, 7, "s"); P(7, 6, "k");
  H(5, 6, 8, "s");
  H(4, 8, 9, "R"); H(4, 8, 10, "R"); H(4, 8, 11, "R"); H(4, 8, 12, "R");
  for (let y = 13; y <= 19; y++) H(y < 16 ? 4 : 3, y < 16 ? 8 : 9, y, "R");
  V(6, 12, 19, "q");
  if (f === 0) { H(8, 9, 11, "R"); P(10, 11, "s"); H(9, 12, 10, "n"); H(10, 11, 9, "n"); P(12, 9, "n"); P(13, 9, "y"); P(8, 10, "n"); }
  else if (f === 1) { line(g, 8, 10, 11, 5, "R"); P(11, 4, "s"); P(12, 3, "s"); line(g, 4, 10, 2, 5, "R"); P(2, 4, "s"); }
  else { V(9, 10, 13, "R"); P(9, 14, "s"); }
  return out(g);
}
// people on the dock, 12 × 17, plain clothes, facing right: 0 and 1 walking,
// 2 standing, 3 sitting, 4 and 5 playing (seated, a small stringed instrument)
function folk(f) {
  const g = grid(12, 17), [P, H, V] = pen(g), sit = f >= 3, d = sit ? 3 : 0;
  H(4, 7, d, "H"); H(3, 7, d + 1, "H"); H(4, 7, d + 2, "s"); H(4, 7, d + 3, "s"); P(6, d + 2, "k"); H(5, 6, d + 4, "s");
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
const CLOTHES = [{ S: "u", U: "k" }, { S: "w", U: "a" }, { S: "e", U: "k" }, { S: "l", U: "u" }];
function tableArt() {
  const g = grid(20, 12), [P, H, V] = pen(g);
  H(0, 19, 4, "n"); H(0, 19, 5, "C");
  V(2, 6, 11, "F"); V(17, 6, 11, "F");
  H(3, 6, 3, "w"); H(4, 5, 2, "l"); H(8, 11, 3, "w"); H(9, 10, 2, "e"); P(9, 1, "r"); H(14, 16, 3, "w"); H(14, 16, 2, "y");
  return out(g);
}
function lampArt() {
  const g = grid(5, 22), [P, H, V] = pen(g);
  H(1, 3, 0, "k"); H(0, 4, 1, "k");
  for (let y = 2; y <= 5; y++) { H(1, 3, y, "M"); P(0, y, "k"); P(4, y, "k"); }
  H(0, 4, 6, "k"); V(2, 7, 21, "k");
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
const SPONGE = spongeBoat(), ROW = rowBoat();
const ART = {
  sponge: art([SPONGE]), spongeSnow: over(snowTop([SPONGE], { maxRow: 29 })),
  row: art([ROW]), rowSnow: over(snowTop([ROW], { maxRow: 8 })),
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

// ---- the story's choices (pure; unit-tested)
// The scenes of each time of day, in turns: the small hours, dawn, morning,
// afternoon, dusk, the evening.
const BY_CELL = [["night"], ["daybreak"], ["boats"], ["dive", "docks", "dove"], ["lamps"], ["lamps"]];
// In the hour after solar noon (ctx.noon): the dove, then the dive.
const sceneOf = (ctx) => (ctx.noon === true ? ["dove", "dive"] : BY_CELL[cell(ctx)]).slice();
function stateOf(ctx, seq = 0) {
  const list = sceneOf(ctx), f = ctx.family;
  return {
    scene: list[seq % list.length],
    water: f === "fog" ? "waterFog" : ctx.phase === "night" || ctx.phase === "dusk" ? "waterNight" : "water",
    lit: lampsLit(ctx),
    snow: f === "snow",
    rough: windOf(ctx) >= 2,
    storm: windOf(ctx) === 3,
  };
}
// Where the water lies: along the bottom of the screen; above the weather
// strip when the strip is so low that it would be covered. top: the highest
// a thing may reach. → null when there is no room at all.
const NEED_H = 120;
function frameOfScreen(vh, strip) {
  if (!strip) return { base: vh, top: 4 };
  if (vh - strip.bottom >= NEED_H + 4) return { base: vh, top: strip.bottom + 4 };
  if (strip.top - 60 >= NEED_H) return { base: Math.floor(strip.top) - 2, top: 58 };
  return null;
}

// ---- the stage of one scene: the water, and figures on it
function stageOf(run, S, P, F) {
  const vw = innerWidth, base = F.base;
  const layer = document.createElement("div");
  layer.className = "ep-bayou";
  layer.dataset.sfFixed = "";
  layer.style.cssText = `position:absolute;left:0;top:0;width:100%;height:${base}px;overflow:hidden;opacity:0`;
  run.stage.appendChild(layer);
  const ms = P.storm ? 1300 : P.rough ? 2000 : 3600;
  const water = (sp, z, dir) => {
    const el = document.createElement("div");
    el.className = "ep-water";
    el.dataset.sfFixed = "";
    el.style.cssText = `position:absolute;left:0;top:${base - sp.h}px;width:100%;height:${sp.h}px;z-index:${z};overflow:hidden`;
    el.innerHTML = `<div style="position:absolute;left:${-sp.w}px;top:0;width:calc(100% + ${sp.w * 2}px);height:${sp.h}px;background:url(${sp.url}) repeat-x 0 0/${sp.w}px ${sp.h}px;image-rendering:pixelated"></div>`;
    layer.appendChild(el);
    run.fx(el.firstChild, [{ transform: "translateX(0)" }, { transform: `translateX(${dir * sp.w}px)` }], { duration: ms, iterations: Infinity });
    return el;
  };
  const back = S[P.water], front = S[`${P.water}Front`];
  water(back, 1, 1);
  water(front, 4, -1);
  // the line boats float on, and the deck of the dock
  const Y = base - front.h + 1, deck = Y - 20;
  const at = (sp, x, y) => `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - sp.h)}px)`;
  // a figure: its bottom centre at (x, y)
  const put = (sp, name, x, y, o = {}) => {
    const el = run.actor(sp, name);
    el.dataset.sfFixed = "";
    el.style.zIndex = o.z || 3;
    el.style.transform = at(sp, x, y);
    if (o.d < 0) el.fl.style.transform = "scaleX(-1)";
    layer.appendChild(el);
    el.sp = sp;
    el.px = x;
    el.py = y;
    frame(el, o.f || 0);
    if (o.hidden) el.style.opacity = "0";
    return el;
  };
  const frame = (el, f) => { for (const img of el.fr.querySelectorAll("img.st")) img.style.transform = `translateX(${-f * el.sp.w}px)`; };
  // along the points [{ x, y, o (opacity) }]
  const go = (el, pts, dur, easing = "linear") => {
    const last = pts[pts.length - 1];
    el.px = last.x;
    el.py = last.y;
    return run.move(el, pts.map((p) => ({ transform: at(el.sp, p.x, p.y), opacity: p.o == null ? 1 : p.o })), dur, easing);
  };
  const fade = (el, from, to, dur) => run.move(el, [{ opacity: from, transform: el.style.transform }, { opacity: to, transform: el.style.transform }], dur);
  const bob = (els, px, dur, delay = 0) => {
    for (const el of els) run.fx(el.sq, [{ transform: "translateY(0)" }, { transform: `translateY(${px}px)` }, { transform: "translateY(0)" }], { duration: dur, delay, iterations: Infinity, easing: "ease-in-out" });
  };
  const rock = P.storm ? 4 : P.rough ? 3 : 2;
  const boat = (kind, x, o = {}) => {
    const sp = S[kind], el = put(sp, kind, x, Y + (kind === "row" ? 4 : 6), o);
    if (P.snow) run.wear(el, S[`${kind}Snow`], null, null, "snow");
    bob([el], rock, P.storm ? 1100 : 2600, o.delay || 0);
    return el;
  };
  const dock = (l, r) => {
    const sp = S.dock, el = document.createElement("div");
    el.className = "ep-dock";
    el.dataset.sfFixed = "";
    el.style.cssText = `position:absolute;left:${Math.round(l)}px;top:${deck}px;width:${Math.round(r - l)}px;height:${sp.h}px;z-index:2;background:url(${sp.url}) repeat-x 0 0/${sp.w}px ${sp.h}px;image-rendering:pixelated`;
    if (P.snow) el.innerHTML = `<div style="height:4px;background:#fff;box-shadow:0 1px 0 #c4cbd4"></div>`;
    layer.appendChild(el);
    return el;
  };
  // someone on the dock: its feet on the planks, dressed for the weather
  const person = (look, kind, x, o = {}) => {
    const sp = S[`folk${kind}`], el = put(sp, "folk", x, deck + 2 + (o.drop || 0), { z: 3, ...o });
    LOOKS.dress(run, el, look, { umbrella: [o.d < 0 ? -10 : -6, -16], strips: { snow: S[`folkSnow${kind}`] }, mouth: [8, 10] });
    return el;
  };
  const lamp = (x) => {
    const el = put(S.lamp, "lamp", x, deck + 2, { z: 2 });
    if (P.lit) run.glow(el, 64, S.lamp.w / 2, 9);
    return el;
  };
  const splash = (x) => {
    const el = put(S.splash, "splash", x, Y + 4, { z: 5 });
    run.loop(el.fr.querySelector("img"), S.splash.w, 540, 3);
    return run.move(el, [{ transform: el.style.transform, opacity: 1 }, { transform: el.style.transform, opacity: 0.9, offset: 0.8 }, { transform: el.style.transform, opacity: 0 }], 520).then(() => el.remove());
  };
  const show = () => run.fx(layer, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, fill: "forwards" });
  const end = async () => {
    await run.move(layer, [{ opacity: 1 }, { opacity: 0 }], 900);
    layer.remove();
  };
  return { layer, vw, base, Y, deck, top: F.top, put, frame, go, fade, bob, boat, dock, person, lamp, splash, show, end };
}

// ---- the scenes
const SCENES = {
  // the morning: the sponge boats at the dock, a man walking the planks
  boats: async (run, T, S, look) => {
    const c = T.vw / 2, half = Math.min(70, T.vw / 6);
    T.dock(c - half, c + half);
    T.boat("sponge", c - half - 40);
    T.boat("sponge", c + half + 40, { delay: 700, d: -1 });
    const man = T.person(look, 0, c - half + 10);
    T.show();
    if (!(await run.sleep(1500))) return false;
    const stride = async (to, d) => {
      man.fl.style.transform = d < 0 ? "scaleX(-1)" : "";
      const an = run.loop(man.fr.querySelector("img"), man.sp.w, 760, 2);
      for (const s of man.fr.querySelectorAll('img[data-look="snow"]')) s.style.visibility = "";
      const ok = await T.go(man, [{ x: man.px, y: man.py }, { x: to, y: man.py }], Math.abs(to - man.px) * 40);
      an.cancel();
      T.frame(man, 2);
      return ok;
    };
    if (!(await stride(c + half - 16, 1))) return false;
    if (!(await run.sleep(2600))) return false;
    if (!(await stride(c - 8, -1))) return false;
    return run.sleep(3200);
  },
  // from solar noon: the young woman lifts her hands and the white dove flies up over the water
  dove: async (run, T, S, look) => {
    const c = T.vw / 2, w = Math.min(160, T.vw * 0.4), edge = c - Math.min(40, T.vw * 0.08);
    T.dock(edge - w, edge);
    T.boat("row", edge + Math.min(190, T.vw * 0.3), { delay: 500 });
    const her = T.put(S.bearer, "bearer", edge - 18, T.deck + 2, { z: 3 });
    if (look.breath) follow(run, her, breather(run, [8, 12], { every: 1500 }), 150);
    T.show();
    if (!(await run.sleep(2600))) return false;
    const hand = { x: her.px + 8, y: T.deck - 20 };
    const bird = T.put(S.dove, "dove", hand.x, hand.y, { z: 6, f: 1, hidden: true });
    T.frame(her, 1);
    bird.style.opacity = "1";
    const flap = run.loop(bird.fr.querySelector("img"), S.dove.w, 520, 3);
    // as high as the screen has room for, and over the water
    const rise = Math.max(30, Math.min(190, hand.y - T.top - S.dove.h - 6)), reach = Math.min(300, T.vw * 0.45);
    const path = [[0, 0], [0.08, 0.22], [0.2, 0.45], [0.36, 0.64], [0.55, 0.8], [0.76, 0.92], [1, 1]].map(([u, v], i, a) => ({ x: hand.x + reach * u, y: hand.y - rise * v, o: i === a.length - 1 ? 0 : i > a.length - 3 ? 0.85 : 1 }));
    if (!(await T.go(bird, path, 5600))) return false;
    flap.cancel();
    bird.remove();
    T.frame(her, 2);
    return run.sleep(2400);
  },
  // the afternoon: the boys wait in their small boats; the cross is seen
  // falling; they dive together; one comes up with it held high
  dive: async (run, T, S, look) => {
    const c = T.vw / 2, g = Math.min(150, Math.max(108, (T.vw - 60) / 3));
    const boats = [-1, 0, 1].map((k) => c + k * g);
    const boys = [];
    boats.forEach((bx, i) => {
      for (const [j, dx] of [-13, 13].entries()) {
        const n = i * 2 + j;
        // feet down inside the hull, which is drawn over them
        const a = T.put(S[`boy${n % 3}`], "diver", bx + dx, T.Y - 8, { z: 2, d: dx > 0 ? -1 : 1 });
        a.n = n;
        a.boat = i;
        T.bob([a], 2, 2600, i * 400);
        boys.push(a);
      }
      T.boat("row", bx, { delay: i * 400 });
    });
    T.show();
    if (!(await run.sleep(3000))) return false;
    // the cross, already in the air over the water between two boats
    const xc = c - g / 2, high = Math.max(T.top + S.cross.h, T.Y - 165);
    const cross = T.put(S.cross, "cross", xc + 12, high, { z: 5, hidden: true });
    if (!(await T.fade(cross, 0, 1, 500))) return false;
    if (!(await T.go(cross, [{ x: xc + 12, y: high }, { x: xc + 6, y: high + (T.Y - high) * 0.3 }, { x: xc, y: T.Y + 16 }], 2000, "ease-in"))) return false;
    cross.remove();
    T.splash(xc);
    // all together, head first, into the gaps beside their boats
    const into = boys.map((a) => boats[a.boat] + (a.n % 2 ? 1 : -1) * (g / 2 - 12) * (a.boat === 2 && a.n % 2 ? 0.8 : 1));
    const dived = await Promise.all(boys.map(async (a) => {
      const x0 = a.px, x1 = into[a.n], d = x1 > x0 ? 1 : -1, y0 = a.py, mid = x0 + (x1 - x0) * 0.45;
      if (!(await run.sleep((a.n % 3) * 90))) return false;
      a.fl.style.transform = d < 0 ? "scaleX(-1)" : "";
      T.frame(a, 1);
      if (!(await run.sleep(350))) return false;
      a.style.zIndex = 3;
      if (!(await T.go(a, [{ x: x0, y: y0 }, { x: x0 + (x1 - x0) * 0.2, y: y0 - 24 }, { x: mid, y: y0 - 38 }], 420, "ease-out"))) return false;
      T.frame(a, 2);
      if (!(await T.go(a, [{ x: mid, y: y0 - 38 }, { x: x0 + (x1 - x0) * 0.8, y: y0 - 24 }], 300))) return false;
      T.frame(a, 3);
      if (!(await T.go(a, [{ x: x0 + (x1 - x0) * 0.8, y: y0 - 24 }, { x: x1, y: T.Y + 12 }], 320, "ease-in"))) return false;
      T.splash(x1);
      if (!(await T.go(a, [{ x: x1, y: T.Y + 12 }, { x: x1, y: T.Y + 42, o: 0 }], 260))) return false;
      a.remove();
      return true;
    }));
    if (dived.includes(false)) return false;
    if (!(await run.sleep(1400))) return false;
    // the others surface quietly, and one with the cross above his head
    const heads = [c - g - g * 0.5 + 10, c - g / 2 - 36, c + g / 2 - 8, c + g / 2 + 22, c + g * 1.5 - 14].map((x, i) => T.put(S[`head${i % 3}`], "diver", x, T.Y + 26, { z: 3, hidden: true, d: x > xc ? -1 : 1 }));
    const up = async (el, y, wait, dur) => (await run.sleep(wait)) && T.go(el, [{ x: el.px, y: el.py, o: 0 }, { x: el.px, y: el.py - 8, o: 1 }, { x: el.px, y, o: 1 }], dur, "ease-out");
    const risen = heads.map((h, i) => up(h, T.Y + 8, i * 220, 700));
    // his head first; then he is up with the cross raised, head and hand in
    // view from the first moment (the cross is never seen without him)
    const own = T.put(S.head0, "diver", xc, T.Y + 26, { z: 3, hidden: true });
    if (!(await up(own, T.Y + 8, 500, 700)) || !(await run.sleep(400))) return false;
    own.remove();
    const finder = T.put(S.finder, "finder", xc, T.Y + 20, { z: 3 });
    if (!(await T.go(finder, [{ x: xc, y: T.Y + 20 }, { x: xc, y: T.Y + 8 }], 500, "ease-out"))) return false;
    await Promise.all(risen);
    T.bob([finder, ...heads], 2, 2400);
    return run.sleep(6000);
  },
  // later: food and music on the docks
  docks: async (run, T, S, look, P) => {
    const c = T.vw / 2, half = Math.min(150, T.vw / 2 - 70);
    T.dock(c - half, c + half);
    T.boat("row", c - half - 36);
    T.boat("row", c + half + 36, { delay: 900 });
    T.lamp(c - half + 8);
    T.lamp(c + half - 8);
    const player = T.person(look, 0, c - half + 40, { f: 4, drop: 2 });
    T.put(S.table, "table", c + 16, T.deck + 2, { z: 4 });
    T.person(look, 1, c - 14, { f: 3, drop: 2 });
    T.person(look, 2, c + 46, { f: 3, drop: 2, d: -1 });
    const guest = T.person(look, 3, c + half - 36, { f: 2, d: -1 });
    T.show();
    for (let i = 0; i < 12; i++) {
      T.frame(player, 4 + (i % 2));
      if (i % 2 === 0) rise(run, player, S.note, player.sp.w - 2 + (i % 4) * 2, 8, { up: 26, ms: 2200 });
      if (i === 4) run.fx(guest.sq, [{ transform: "translateY(0)" }, { transform: "translateY(2px)" }, { transform: "translateY(0)" }], { duration: 500 });
      if (!(await run.sleep(800))) return false;
    }
    return run.sleep(1500);
  },
  // the show's own quiet scenes
  daybreak: async (run, T, S, look) => {
    const c = T.vw / 2;
    T.dock(c - 60, c + 40);
    T.boat("sponge", c - 106);
    T.boat("row", c + 110, { delay: 800 });
    T.person(look, 1, c + 22, { f: 2 });
    T.show();
    return run.sleep(12000);
  },
  lamps: async (run, T, S, look) => {
    const c = T.vw / 2, half = Math.min(70, T.vw / 6);
    T.dock(c - half, c + half);
    T.boat("sponge", c - half - 40);
    T.boat("sponge", c + half + 40, { delay: 700, d: -1 });
    T.lamp(c - half + 8);
    T.lamp(c + half - 8);
    T.person(look, 2, c - 12, { f: 2 });
    T.person(look, 3, c + 14, { f: 2, d: -1 });
    T.show();
    return run.sleep(12000);
  },
  night: async (run, T, S, look) => {
    const c = T.vw / 2;
    T.dock(c - 50, c + 50);
    T.boat("sponge", c - 96);
    T.lamp(c - 34);
    T.person(look, 0, c + 36, { f: 3, drop: 4 });
    T.show();
    return run.sleep(12000);
  },
};

// ---- one sequence: one scene on the water
async function play(run, ctx) {
  const S = sprites(), seq = run.ep || 0;
  run.ep = seq + 1;
  if (!(await run.settle(1500))) return;
  const P = stateOf(ctx, seq), F = frameOfScreen(innerHeight, keepClear(run.owner).strip);
  if (!F) return void (await run.sleep(3000));
  const T = stageOf(run, S, P, F);
  try {
    if ((await SCENES[P.scene](run, T, S, LOOKS.of(ctx), P)) !== false) await T.end();
  } finally {
    T.layer.remove();
  }
}

defineSeason({
  id: "epiphany-us",
  name: "Epiphany in Tarpon Springs",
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
    flyby: { name: "a boy in a boat", select: '[data-sf-actor="diver"]' },
  },
  internals: { ART, sprites, BY_CELL, SCENES, sceneOf, stateOf, frameOfScreen, BOYS, finderArt, crossArt, dove, bearer },
});

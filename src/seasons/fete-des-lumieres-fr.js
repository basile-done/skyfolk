// fete-des-lumieres-fr: Le 8 décembre, Lyon (lead: 7 Dec the candles are brought home and the glasses lined up unlit; day, 8 Dec at dusk and night: small candles in glasses lit along the window ledges, window after window, and a family strolling and looking up)
//
// Stretches of street stand on the card tops: two or three house fronts,
// each a tall window with a stone ledge. Three lumignons (a short fluted
// candle in a thick glass, clear or coloured) stand on each ledge. The
// windows stand for the whole window of the show, so a lit glass stays lit.
// The founding story is a clearing sky, so rain and storm keep the glasses
// behind the panes and the street empty; once the cards are dry again but
// still wet, one candle comes out first and the rest follow. Nothing
// flickers: a light comes up or dies away over two seconds.

// ---- art
const LY_PAL = {
  ...PAL,
  // the three house fronts (wall, its shade), the roof, the stone, the frames
  A: "#8b6a4c", B: "#6c513c", C: "#8a5a5c", D: "#6b4448", E: "#646b80", G: "#4b5166",
  Z: "#3b3f4e", z: "#565b6c", T: "#c2b59c", t: "#8d826d", F: "#d9d2c2",
  P: "#1b2138", Q: "#2d3859", H: "#6e4a32", h: "#86603c",
  // glass walls: clear, red, green, blue, amber
  1: "#b8d6e6", 2: "#c8403c", 3: "#3a9456", 4: "#4574c4", 5: "#d08a28",
  // their insides unlit, then lit
  6: "#4a1f26", 7: "#1c3f2c", 8: "#1f3058", 9: "#4e3416",
  V: "#ffd57a", M: "#ff8a5c", N: "#b6e27c", J: "#a8d4ff", L: "#ffbe45",
  K: "#f4e9ca", c: "#cdb78b", f: "#ffb52e", I: "#fff8d8",
  // the reflections and the rain on the pane in front of glasses behind it
  m: "#8e9fc4", j: "#a9c8f2",
};

// ---- the lumignon (7 × 9): a thick glass, the fluted candle in it
const GLASS_COLOURS = [["1", null, "V"], ["2", "6", "M"], ["3", "7", "N"], ["4", "8", "J"], ["5", "9", "L"]];
function glassRows(colour, lit) {
  const [wall, dim, glow] = GLASS_COLOURS[colour], g = grid(7, 9), [P, H, V] = pen(g);
  const fill = lit ? glow : dim;
  if (fill) for (let y = 1; y <= 6; y++) H(1, 5, y, fill);
  P(0, 0, wall); P(6, 0, wall);
  V(0, 1, 7, wall); V(6, 1, 7, wall);
  H(1, 5, 7, wall); H(1, 5, 8, wall);
  // the candle: a fluted cake, its ridges light and shaded
  for (let y = 5; y <= 6; y++) for (let x = 1; x <= 5; x++) P(x, y, x % 2 ? "K" : "c");
  P(1, 4, "K"); P(3, 4, "K"); P(5, 4, "K");
  P(3, 3, "k");
  if (lit) { P(3, 1, "f"); P(2, 2, "f"); P(3, 2, "I"); P(4, 2, "f"); P(2, 3, "f"); P(3, 3, "I"); P(4, 3, "f"); }
  P(0, 3, "n"); P(0, 4, "n");
  return out(g);
}
const GLASSES = GLASS_COLOURS.flatMap((_, c) => [glassRows(c, false), glassRows(c, true)]);

// ---- a house front (32 × 30): a tall window, its stone ledge
const WALLS = [["A", "B", 0], ["C", "D", 2], ["E", "G", 1]]; // wall, shade, how much lower its roof sits
const FACES = { dark: 0, warm: 1, open: 2 };
function houseRows(tint, face, snow) {
  const [wall, shade, low] = WALLS[tint], g = grid(32, 30), [P, H, V] = pen(g);
  for (let y = low + 2; y < 30; y++) H(0, 31, y, wall);
  V(0, low + 2, 29, shade); V(31, low + 2, 29, shade);
  H(0, 31, low, "Z"); H(0, 31, low + 1, "z");
  if (snow) { H(0, 31, low, "n"); H(2, 8, low + 1, "n"); H(17, 27, low + 1, "n"); }
  // a few stones, the plinth
  for (const [x, y] of [[1, 8], [28, 12], [2, 17], [29, 6], [6, 26], [19, 25], [25, 27]]) H(x, x + 1, y, shade);
  H(0, 31, 28, shade); H(0, 31, 29, "Z");
  // the surround and the opening
  for (let y = 3; y <= 20; y++) H(2, 29, y, "T");
  const inside = face === FACES.dark ? "P" : "H";
  for (let y = 4; y <= 20; y++) H(3, 28, y, inside);
  if (face === FACES.open) {
    H(3, 28, 4, "Z");
    // the two casements swung in, seen at an angle
    for (const x of [3, 26]) { for (let y = 4; y <= 20; y++) H(x, x + 2, y, "F"); for (let y = 5; y <= 19; y++) if (y !== 11) P(x + 1, y, "Q"); }
  } else {
    if (face === FACES.warm) for (let y = 4; y <= 9; y++) H(3, 28, y, "h");
    else for (const [x, y] of [[8, 8], [9, 7], [10, 6], [19, 9], [20, 8], [21, 7], [22, 6]]) P(x, y, "Q");
    V(3, 4, 20, "F"); V(28, 4, 20, "F"); V(15, 4, 20, "F"); V(16, 4, 20, "t"); H(3, 28, 4, "F"); H(3, 28, 10, "F");
  }
  // the ledge
  H(1, 30, 21, "T"); H(1, 30, 22, "t"); H(2, 29, 23, shade);
  return out(g);
}
const HOUSES = WALLS.flatMap((_, t) => [0, 1, 2].flatMap((face) => [houseRows(t, face, false), houseRows(t, face, true)]));
const houseFrame = (tint, face, snow) => tint * 6 + face * 2 + (snow ? 1 : 0);

// ---- the pane over glasses that stand behind it (26 × 17): 0 dry, 1 rained on
function paneRows(rain) {
  const g = grid(26, 17), [P, H, V] = pen(g);
  V(12, 0, 16, "F"); H(0, 25, 6, "F"); V(0, 0, 16, "F"); V(25, 0, 16, "F"); H(0, 25, 0, "F"); H(0, 25, 16, "F");
  for (const [x, y] of [[3, 5], [4, 4], [5, 3], [17, 13], [18, 12], [19, 11], [20, 10]]) P(x, y, "m");
  if (rain) for (const [x, y] of [[2, 1], [8, 8], [15, 2], [22, 4], [4, 11], [10, 3], [20, 13], [14, 9], [7, 14], [23, 9]]) V(x, y, y + 1, "j");
  return out(g);
}
const PANE = [paneRows(false), paneRows(true)];
const SILL_SNOW = [["..nnnnnn....nnnnnnn...nnnnn.", "nnnnnnnnnnnnnnnnnnnnnnnnnnnn"]];
// two cupped hands round a flame (13 × 6)
const HANDS = [[
  "s...........s",
  "ss.........ss",
  "ss.........ss",
  ".ss.......ss.",
  "..ss.....ss..",
  "..uu.....uu..",
]];

// ---- the resident at the window: head and shoulders behind the ledge (22 × 17)
const SLOT_X = [2, 11, 20]; // the three glasses, in the window opening's columns
const R_FRAME = { stand: 0, look: 1, place: 2, light: 5, brush: 8 };
function residentRows(o) {
  const g = grid(22, 17), [P, H, V] = pen(g), up = o.look ? 1 : 0;
  H(9, 13, 1 - up, "a"); H(8, 14, 2 - up, "a"); // the hair
  for (let y = 3; y <= 7; y++) H(8, 14, y - up, "s");
  V(8, 3 - up, 6 - up, "a"); V(14, 3 - up, 5 - up, "a");
  P(10, 4 - up, "k"); P(12, 4 - up, "k");
  P(11, 6 - up, "d");
  H(9, 13, 8, "y"); // the scarf or collar
  for (let y = 9; y <= 16; y++) H(7, 15, y, "u");
  H(8, 14, 9, "v");
  if (o.hand != null) {
    const x = SLOT_X[o.hand], from = [7, 11, 15][o.hand], hy = o.taper ? 5 : 7, hx = o.taper ? x + (o.hand === 2 ? -2 : 2) : x;
    line(g, from, 10, hx, hy + 1, "u"); line(g, from, 11, hx, hy + 2, "u");
    H(hx, hx + 1, hy, "s"); H(hx, hx + 1, hy + 1, "s");
    if (o.taper) { line(g, hx, hy, x, 7, "l"); P(x, 7, "f"); P(x, 6, "I"); }
  } else if (o.brush != null) {
    const x = o.brush ? 16 : 6;
    line(g, o.brush ? 15 : 7, 11, x, 14, "u");
    H(x - 1, x + 1, 14, "s"); H(x - 2, x + 2, 15, "l"); H(x - 2, x + 2, 16, "b");
  } else { V(6, 11, 16, "u"); V(16, 11, 16, "u"); }
  return out(g);
}
const RESIDENT = [
  {}, { look: 1 }, ...[0, 1, 2].map((hand) => ({ hand })), ...[0, 1, 2].map((hand) => ({ hand, taper: 1 })), { brush: 0 }, { brush: 1 },
].map(residentRows);

// ---- the people in the street, facing right
// Frames: walk 0-3, jump 4, slip 5, stand 6, look up 7, point 8. H hat, R coat, X its shade, S scarf, J legs.
const LEG = [[-2, 2], [-1, 1], [0, 0], [-1, 1]];
function walkerRows(o) {
  const kid = !!o.kid, W = kid ? 13 : 15, g = grid(W, kid ? 17 : 22), [P, H, V] = pen(g);
  const up = o.up ? 1 : 0, head = kid ? 6 : 7, top = head + 1, hem = top + (kid ? 4 : 7), foot = kid ? 16 : 21;
  H(3, 7, 1, "H"); H(2, 8, 2, "H"); if (kid) P(5, 0, "H"); else if (o.long) V(2, 3, 7, "H");
  for (let y = 3; y <= head; y++) H(3, 8, y, "s");
  V(3, 3, head - 1, o.long ? "H" : "a");
  P(7, 4 - up, "k");
  P(9, 4 - up, "s");
  H(3, 8, top, "S"); if (o.long || kid) V(2, top + 1, top + 2, "S");
  for (let y = top + 1; y <= hem; y++) H(3, 8, y, "R");
  V(3, top + 1, hem, "X");
  if (o.long) { H(2, 9, hem, "R"); H(2, 9, hem - 1, "R"); P(2, hem, "X"); }
  // the near arm: hanging, raised to point, or holding the bag
  if (o.point) { line(g, 7, top + 2, 11, top - 2, "X"); P(11, top - 2, "s"); P(12, top - 3, "s"); }
  else if (o.bag) {
    line(g, 6, top + 2, 9, top + 3, "X"); P(9, top + 3, "s");
    for (let y = top + 3; y <= top + 9; y++) H(9, 13, y, "l");
    V(9, top + 3, top + 9, "b");
    for (const x of [10, 12]) { P(x, top + 2, "K"); P(x, top + 1, "c"); }
  } else if (o.slip) { line(g, 6, top + 2, 11, top + 1, "X"); P(12, top + 1, "s"); line(g, 4, top + 2, 0, top + 1, "X"); }
  else { V(6, top + 2, top + (kid ? 3 : 5), "X"); P(6, top + (kid ? 4 : 6), "s"); }
  const [a, b] = o.legs || [0, 0], n = foot - hem - 1;
  for (let y = hem + 1; y < foot; y++) {
    const t = (y - hem) / Math.max(1, n);
    const A = Math.round(a * t), B = Math.round(b * t);
    H(3 + A, 4 + A, y, "J"); H(6 + B, 7 + B, y, "J");
  }
  H(3 + a, 5 + a, foot, "k"); H(6 + b, 8 + b, foot, "k");
  return out(g);
}
const walkerFrames = (o) => [...LEG.map((legs) => walkerRows({ ...o, legs })), walkerRows({ ...o, legs: [-1, 1] }), walkerRows({ ...o, legs: [-3, 3], slip: 1 }),
  walkerRows(o), walkerRows({ ...o, up: 1 }), walkerRows({ ...o, up: 1, point: 1 })];
const W_FRAME = { jump: 4, slip: 5, stand: 6, up: 7, point: 8 };
const WALKERS = {
  mother: [walkerFrames({ long: 1 }), { H: "#6b3a22", R: "#b8483c", X: "#8c332c", S: "#e8c75a", J: "#46405a" }],
  father: [walkerFrames({}), { H: "#2f3a52", R: "#3f6a62", X: "#2e4e48", S: "#c8564a", J: "#4a4038" }],
  child: [walkerFrames({ kid: 1 }), { H: "#d0503c", R: "#d9992e", X: "#ab7420", S: "#3d6aa8", J: "#3a4668" }],
  carrier: [walkerFrames({ long: 1, bag: 1 }), { H: "#4a3226", R: "#5a4a86", X: "#433668", S: "#d9d2c2", J: "#4a4650" }],
  passer: [walkerFrames({}), { H: "#3a3a44", R: "#6a5a48", X: "#4e4234", S: "#7f9ac0", J: "#33384a" }],
};

const art = (frames, o) => ({ frames, pal: LY_PAL, ...o });
const ART = {
  house: art(HOUSES), glass: art(GLASSES), pane: art(PANE, { ring: false }), sillSnow: art(SILL_SNOW, { ring: false }),
  hands: art(HANDS), resident: art(RESIDENT, { ring: false }),
  ...Object.fromEntries(Object.entries(WALKERS).flatMap(([k, [frames, pal]]) => [
    [k, { frames, pal: { ...LY_PAL, ...pal } }],
    [`${k}Snow`, art(snowTop(frames, { rel: true }), { ring: false })],
  ])),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// scene: ready (the lead-up), waiting (the small hours of the 8th: the
// glasses stand unlit), lighting (dusk), evening (night), none (the phases
// of the 8th in which the show is not due).
function sceneOf(ctx) {
  if (ctx.part === "lead") return "ready";
  if (smallHours(ctx)) return "waiting";
  return ctx.phase === "dusk" ? "lighting" : ctx.phase === "night" ? "evening" : "none";
}
function plan(ctx) {
  const scene = sceneOf(ctx), f = ctx.family, inside = f === "rain" || WILD(f);
  const lit = scene === "evening" || (scene === "lighting" && !inside);
  return {
    scene, inside, lit,
    // dry again, the cards still wet: the sky has just cleared
    clearing: lit && !inside && (ctx.wet || 0) > 0,
    wind: !inside && windOf(ctx) >= 2 && lit,
    snow: f === "snow",
    fog: f === "fog",
    // who is out in the street: the neighbour with the bag, the late passer, the family
    street: inside ? (scene === "ready" ? "carrier" : null)
      : scene === "ready" ? "carrier" : scene === "waiting" ? "passer" : scene === "evening" ? "family" : null,
  };
}

// ---- the street: house fronts on the cards
const UNIT = 66, BOX_H = 64, SINK = 2, LIGHT_MS = 2000; // a light takes 2 s at least to come or go
const unitsFor = (w) => Math.max(1, Math.min(3, Math.floor((w - 12) / UNIT)));
const streetW = (n) => n * UNIT + 2;
// the colour of each glass, window by window: clear and coloured mixed
const colourOf = (row, k, j) => [0, 1, 0, 4, 0, 2, 3, 0, 1, 0, 4, 2][(row * 5 + k * 3 + j) % 12];
const GLASS_X = [7, 16, 25]; // art columns of a house front
const gx = (j) => (GLASS_X[j] + 1) * 2 + 1 - 9;
const gy = (inside) => (inside ? 20 : 24);
// in fog the light spreads over its glass into a soft disc; else a warm glow behind it
function litHtml(S, P, c) {
  const sp = S.glass, pic = frameHtml(sp, c * 2 + 1, 0, 0);
  const disc = () => steadyGlowHtml(26, sp.w / 2, sp.h * 0.45, { bg: "radial-gradient(circle,rgba(255,228,160,.82) 0 30%,rgba(255,205,115,.5) 48%,rgba(255,200,110,0) 71%)" });
  return `<div class="ly-l" style="position:absolute;inset:0">${P.fog ? pic + disc() : steadyGlowHtml(36, sp.w / 2, sp.h * 0.45) + pic}</div>`;
}
function glassHtml(S, P, u, j) {
  const s = u.glass[j], c = u.colours[j];
  return `<div class="ly-g" data-g="${j}" data-s="${s}" style="position:absolute;z-index:2;left:${gx(j)}px;top:${gy(u.inside)}px;width:${S.glass.w}px;height:${S.glass.h}px">`
    + `${frameHtml(S.glass, c * 2, 0, 0, { style: P.fog ? "opacity:.7" : "" })}${s === 2 ? litHtml(S, P, c) : ""}</div>`;
}
const at = (sp, f, x, y, z, cls) => frameHtml(sp, f, x, y, { cls, style: `z-index:${z}` });
const faceOf = (u) => (u.open ? FACES.open : u.inside && u.glass.includes(2) ? FACES.warm : FACES.dark);
function unitHtml(S, P, u, k) {
  let h = at(S.house, houseFrame(u.tint, faceOf(u), P.snow), 0, 0, 0, "ly-h");
  if (u.res != null) h += at(S.resident, u.res, 12, 10, 1, "ly-r");
  u.glass.forEach((s, j) => { if (s) h += glassHtml(S, P, u, j); });
  if (u.inside) h += at(S.pane, P.inside ? 1 : 0, 8, 10, 3, "ly-p").replace("z-index:3", "z-index:3;background:rgba(150,180,225,.16)");
  if (u.sill) h += at(S.sillSnow, 0, 6, 40, 3, "ly-s");
  return `<div class="ly-u" data-u="${k}" style="position:absolute;left:${k * UNIT}px;top:0;width:${S.house.w}px;height:${S.house.h}px">${h}</div>`;
}
const boxOf = (row) => (propLive(row.d) ? firstBox(row.d) : null);
const unitEl = (w) => { const b = boxOf(w.row); return b && b.el.querySelector(`[data-u="${w.k}"]`); };

// ---- one window of the street: its changes, on view and kept for redraws
// w: { row, k, u }. Each changes the unit's state and then what is on view.
function redraw(X, w) {
  const el = unitEl(w);
  if (el) el.outerHTML = unitHtml(X.S, X.P, w.u, w.k);
}
function setResident(X, w, f) {
  w.u.res = f;
  const el = unitEl(w);
  if (!el) return;
  const r = el.querySelector(".ly-r");
  if (f == null) { if (r) r.remove(); return; }
  if (r) setFrame(r, X.S.resident, f);
  else {
    el.insertAdjacentHTML("beforeend", at(X.S.resident, f, 12, 10, 1, "ly-r"));
    X.run.fx(el.lastElementChild, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
  }
}
function setOpen(X, w, open) {
  w.u.open = open;
  const el = unitEl(w);
  if (el) setFrame(el.querySelector(".ly-h"), X.S.house, houseFrame(w.u.tint, faceOf(w.u), X.P.snow));
}
// a glass set down (it comes down the last few px) on the ledge, unlit
function setGlass(X, w, j) {
  w.u.glass[j] = w.u.glass[j] || 1;
  const el = unitEl(w);
  if (!el || el.querySelector(`[data-g="${j}"]`)) return;
  el.insertAdjacentHTML("beforeend", glassHtml(X.S, X.P, w.u, j));
  X.run.fx(el.lastElementChild, [{ transform: "translateY(-5px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 500, easing: "ease-in" });
}
function lightGlass(X, w, j) {
  if (w.u.glass[j] === 2) return;
  setGlass(X, w, j);
  w.u.glass[j] = 2;
  const el = unitEl(w), g = el && el.querySelector(`[data-g="${j}"]`);
  if (!g) return;
  g.dataset.s = 2;
  g.insertAdjacentHTML("beforeend", litHtml(X.S, X.P, w.u.colours[j]));
  X.run.fx(g.lastElementChild, [{ opacity: 0 }, { opacity: 1 }], { duration: LIGHT_MS, easing: "ease-in-out" });
  if (w.u.inside) setFrame(el.querySelector(".ly-h"), X.S.house, houseFrame(w.u.tint, faceOf(w.u), X.P.snow));
}

// ---- the scenes
const z = (X, ms) => $(X.run.sleep(ms));
// The resident at one window: (the ledge brushed in snow,) each glass set
// down and, to light, touched with the taper. from, to: which glasses.
async function atWindow(X, w, light, from = 0, to = 3) {
  const behind = w.u.inside;
  if (!behind) setOpen(X, w, true);
  setResident(X, w, R_FRAME.stand);
  await z(X, 600);
  if (w.u.sill) {
    for (let i = 0; i < 4; i++) {
      setResident(X, w, R_FRAME.brush + (i % 2));
      const b = boxOf(w.row);
      if (b) puff(X.run, b.x + w.k * UNIT + (i % 2 ? 46 : 22), b.y + 40, { n: 5, spread: 12, colour: "#eef3fb", ms: 600 });
      await z(X, 420);
    }
    w.u.sill = false;
    const el = unitEl(w), s = el && el.querySelector(".ly-s");
    if (s) s.remove();
  }
  for (let j = from; j < to; j++) {
    if (w.u.glass[j] === 2 || (!light && w.u.glass[j])) continue;
    setResident(X, w, R_FRAME.place + j);
    await z(X, 250);
    setGlass(X, w, j);
    await z(X, 550);
    if (!light) continue;
    setResident(X, w, R_FRAME.light + j);
    await z(X, 500);
    lightGlass(X, w, j);
    await z(X, 900);
  }
  setResident(X, w, R_FRAME.stand);
  await z(X, 500);
}
function leaveWindow(X, w) {
  setResident(X, w, null);
  setOpen(X, w, false);
}
// someone looks out, up at the sky or along the street
async function lookOut(X, w, ms) {
  if (!w.u.inside) setOpen(X, w, true);
  setResident(X, w, R_FRAME.stand);
  await z(X, ms * 0.3);
  setResident(X, w, R_FRAME.look);
  await z(X, ms * 0.5);
  setResident(X, w, R_FRAME.stand);
  await z(X, ms * 0.2);
  leaveWindow(X, w);
}
// window after window lights up along the street (its neighbours' hands unseen)
async function lightOthers(X, list) {
  for (const w of list) {
    for (let j = 0; j < 3; j++) {
      lightGlass(X, w, j);
      await z(X, 220);
    }
    await z(X, 450);
  }
}
// the wind takes one flame: it dies down, a hand shields the glass, it is lit again
async function relight(X, w) {
  const j = 1, el = unitEl(w), g = el && el.querySelector(`[data-g="${j}"]`), l = g && g.querySelector(".ly-l");
  if (!l) return;
  X.run.fx(l, [{ opacity: 1 }, { opacity: 0 }], { duration: LIGHT_MS, easing: "ease-in-out", fill: "forwards" });
  await z(X, LIGHT_MS + 200);
  w.u.glass[j] = 1;
  l.remove();
  g.dataset.s = 1;
  setOpen(X, w, true);
  setResident(X, w, R_FRAME.place + j);
  await z(X, 500);
  const now = unitEl(w);
  let hands = null;
  if (now) {
    now.insertAdjacentHTML("beforeend", at(X.S.hands, 0, gx(j) - 6, 28, 4, "ly-c"));
    hands = now.lastElementChild;
    X.run.fx(hands, [{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
  }
  await z(X, 700);
  setResident(X, w, R_FRAME.light + j);
  await z(X, 500);
  lightGlass(X, w, j);
  await z(X, LIGHT_MS + 300);
  if (hands) hands.remove();
  leaveWindow(X, w);
}
// The sky has cleared: the glasses still behind the panes, one comes out to
// its ledge alone and is lit; then the rest, and window after window.
async function clearing(X) {
  const [first, ...rest] = X.windows, out = (w) => {
    w.u.inside = false;
    redraw(X, w);
  };
  await lookOut(X, first, 2400);
  first.u.glass = [0, 0, 0];
  out(first);
  await atWindow(X, first, true, 1, 2);
  setResident(X, first, R_FRAME.look);
  await z(X, 1800);
  await atWindow(X, first, true);
  leaveWindow(X, first);
  for (const w of rest) {
    out(w);
    await lightOthers(X, [w]);
  }
}

// ---- the people in the street
// the first of the family's name, written out for the self-test's conformance check
const LEADER = { name: "mother" };
const PEOPLE = { family: [LEADER.name, "child", "father"], carrier: ["carrier"], passer: ["passer"] };
function walker(X, C, kind, speed) {
  const { run, S, look } = X, k = look.hurry ? LOOKS.HURRY : 1, kid = kind === "child";
  return C.actor(S[kind], kind, {
    speed: speed * k, cycle: (kid ? 440 : 560) / k,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: kid ? [2, -12] : [3, -16], strips: { snow: S[`${kind}Snow`] }, mouth: kid ? [6, 9] : [8, 12] }),
  });
}
// The route over the cards, stopping once by the lit houses to look up.
function stroll(X) {
  const { run, P, side } = X, names = PEOPLE[P.street];
  return castPass(run, { side, stand: W_FRAME.stand }, async (C, legs) => {
    const speed = P.street === "family" ? 62 : 52;
    const M = names.map((kind) => ({ kind, a: walker(X, C, kind, speed) }));
    const lookUp = async () => {
      const who = M.filter((m) => m.a.el.isConnected);
      await $(C.hold(who.map((m) => [m.a, W_FRAME.up, m.a.d]), 900));
      await $(C.hold(who.map((m) => [m.a, m.kind === "child" ? W_FRAME.point : W_FRAME.up, m.a.d]), 2000));
    };
    // by the main street's card when the route goes there, else halfway
    const main = X.windows[0] && X.windows[0].row.el, i = legs ? legOnCard(legs, main) : 0;
    const leg = legs ? (i >= 0 ? i : Math.floor((legs.length - 1) / 2)) : 0;
    const x = legs ? onLeg(legs[leg], (legs[leg].x0 + legs[leg].x1) / 2 + legDir(legs[leg]) * 30) : innerWidth / 2;
    return groupPass(C, legs, M, {
      side, gap: 30, stand: W_FRAME.stand, stops: [{ leg, x, action: lookUp }],
      slip: X.look.slip && { leg: 0, frame: W_FRAME.slip },
    });
  });
}
// the neighbour home with a bag of candles: along the card to the door under the window
function bringHome(X) {
  const { run, side, windows } = X, w = windows[0];
  return castPass(run, { side, legs: w && boxOf(w.row) ? [cardLeg(w.row.card, side, 16)] : null, stand: W_FRAME.stand }, async (C, legs) => {
    const a = walker(X, C, "carrier", 60);
    if (!legs) return C.stroll(a, side, 9000);
    const L = legs[0], b = boxOf(w.row);
    if (!(await C.drop(a, L, L.x0, side))) return;
    await $(C.walk(a, L, onLeg(L, b.x + w.k * UNIT + 34)));
    await $(C.hold([[a, W_FRAME.up, side]], 900));
    return C.exit(a, side);
  });
}

// ---- the streets of this window of the show
const unitAt = (P, tint, row, k, main) => {
  // what stands on the ledge when the street appears
  const set = !main && P.scene !== "none", lit = set && P.lit && !P.clearing && P.scene === "evening";
  return {
    tint, res: null, open: false, inside: P.inside || P.clearing,
    colours: [0, 1, 2].map((j) => colourOf(row, k, j)),
    glass: P.clearing ? [1, 1, 1] : set ? [0, 0, 0].map(() => (lit ? 2 : 1)) : [0, 0, 0],
    sill: P.snow && main && !P.inside,
  };
};
function layStreets(run, S, P, st) {
  if (st.rows.length) return;
  const cards = DECOR.forDecor(run.owner), own = ownCard(run), max = innerWidth < 600 ? 2 : 3;
  const chosen = [], sizes = [];
  const fits = (c, n) => !blankCost(c, { w: streetW(n), up: BOX_H - SINK });
  while (chosen.length < max) {
    const rest = cards.filter((c) => !chosen.includes(c) && c.el !== own);
    let card = null, n = 0;
    if (!chosen.length) {
      // the resident's own stretch is always there, at the least bad place
      n = rest.length ? unitsFor(rest[0].width) : 0;
      card = n ? pickCard(rest, streetW(n), { own, room: BOX_H - SINK, spot: { w: streetW(n), up: BOX_H - SINK } }) || rest[0] : null;
      if (card) n = unitsFor(card.width);
    } else {
      // further stretches, shorter if need be, only where nothing is drawn above them
      for (let k = 3; k && !card; k--) {
        card = upperCards(rest.filter((c) => unitsFor(c.width) >= k && fits(c, k)), streetW(k))[0] || null;
        n = k;
      }
    }
    if (!card) break;
    chosen.push(card);
    sizes.push(n);
  }
  chosen.forEach((card, i) => {
    const n = sizes[i], mid = i ? -1 : Math.floor(n / 2);
    const row = { card, el: card.el, P, units: Array.from({ length: n }, (_, k) => unitAt(P, (i + k) % 3, i, k, k === mid)), mid };
    st.rows.push(row);
    row.d = run.decorate({
      id: "lyon-street", zone: "centre-top", at: [0.5, 0.3, 0.7][i], w: streetW(n), h: BOX_H, sink: SINK, inset: 6, data: { row },
      pick: onCardEl(card.el),
      grow: (box) => fadeIn(box, LIGHT_MS), leave: fadeOut,
      draw: (box) => { const r = box.data.row; box.el.innerHTML = r.units.map((u, k) => unitHtml(sprites(), r.P, u, k)).join(""); },
    });
  });
}
// The windows: the resident's own first (the middle of the first street),
// then the rest, the first street outwards.
function windowsOf(st) {
  const all = st.rows.flatMap((row) => row.units.map((u, k) => ({ row, k, u })));
  const i = all.findIndex((w) => w.row === st.rows[0] && w.k === w.row.mid);
  return i > 0 ? [all[i], ...all.slice(0, i), ...all.slice(i + 1)] : all;
}
// A change of the sky or of the time since the last sequence: the glasses
// taken in or put out again, unlit ones at a wet dusk.
function weatherIn(X, st, fresh) {
  const { P, S } = X;
  const wet = P.clearing && !st.cleared, key = [P.scene, P.inside, P.lit, wet, P.snow, P.fog].join(",");
  if (fresh || st.key === key) {
    st.key = key;
    for (const row of st.rows) row.P = P;
    return;
  }
  for (const row of st.rows) {
    row.P = P;
    for (const u of row.units) {
      u.inside = P.inside || wet;
      u.open = false;
      u.res = null;
      if (!P.snow || P.inside) u.sill = false;
      if (!P.lit || wet) u.glass = u.glass.map((s) => (s ? 1 : 0));
    }
    const b = boxOf(row);
    if (b) {
      b.el.innerHTML = row.units.map((u, k) => unitHtml(S, P, u, k)).join("");
      X.run.fx(b.el, [{ opacity: 0 }, { opacity: 1 }], { duration: LIGHT_MS, easing: "ease-in-out" });
    }
  }
  st.key = key;
}

async function show(run, ctx) {
  const S = sprites(), P = plan(ctx), look = LOOKS.of(ctx);
  if (P.scene === "none") return;
  const st = run.ly || (run.ly = { rows: [], seq: 0 });
  const side = st.seq % 2 ? -1 : 1, seq = st.seq++;
  if (!(await run.settle(1500))) return;
  if (st.rows.some((row) => !propLive(row.d))) st.rows = [];
  const fresh = !st.rows.length;
  layStreets(run, S, P, st);
  const X = { run, S, P, look, side, windows: windowsOf(st) };
  weatherIn(X, st, fresh);
  X.windows = windowsOf(st);
  const people = P.street && (() => (P.street === "carrier" ? bringHome(X) : stroll(X)));
  if (!X.windows.length) {
    // no card for a street: someone passes along the bottom of the screen
    await castPass(run, { side, legs: null }, (C) => C.stroll(walker(X, C, P.street === "family" ? "mother" : "passer", 50), side, 9000));
    return;
  }
  const [main, ...others] = X.windows, next = X.windows[seq % X.windows.length];
  const scene = safe(async () => {
    if (P.scene === "ready") {
      if (people) await people();
      const todo = X.windows.find((w) => w.u.glass.includes(0));
      if (todo) { await atWindow(X, todo, false); leaveWindow(X, todo); } else await lookOut(X, next, 4000);
    } else if (P.scene === "waiting") {
      if (main.u.glass.includes(0)) { await atWindow(X, main, false); leaveWindow(X, main); }
      if (people) await people(); else await lookOut(X, next, 6000);
    } else if (!P.lit) {
      // rain or storm at dusk: the glasses wait, unlit, behind the panes
      if (main.u.glass.includes(0)) { await atWindow(X, main, false); leaveWindow(X, main); }
      await lookOut(X, next, 7000);
    } else {
      const walk = people ? safe(people) : null;
      if (P.clearing && !st.cleared) {
        await clearing(X);
        st.cleared = true;
      } else {
        const dark = main.u.glass.some((s) => s !== 2);
        if (dark) { await atWindow(X, main, true); leaveWindow(X, main); }
        const rest = others.filter((w) => w.u.glass.some((s) => s !== 2));
        await lightOthers(X, rest);
        if (P.wind) await relight(X, main);
        else if (!dark && !rest.length) await lookOut(X, next, 5000);
      }
      await walk;
    }
    await z(X, 2500);
  });
  await scene;
}

defineSeason({
  id: "fete-des-lumieres-fr",
  name: "Le 8 décembre",
  aka: ["Fête des Lumières", "Les Illuminations", "lumignons"],
  since: "0.3.4",
  cultures: ["france"],
  region: ["Auvergne-Rhône-Alpes"],
  date: DATE.fixed(12, 8),
  parts: { lead: { days: 1 }, day: { phases: ["dusk", "night"] }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night", rising: false },
    actor: { name: "the mother of the strolling family", select: '[data-sf-actor="mother"]' },
    decor: { name: "the house fronts and their candles", id: "lyon-street", min: 1 },
  },
  internals: {
    ART, sprites, GLASSES, HOUSES, PANE, RESIDENT, WALKERS, R_FRAME, W_FRAME, sceneOf, plan, unitsFor, streetW, houseFrame,
  },
});

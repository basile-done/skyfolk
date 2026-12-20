// funkenfeuer-de: Funkenfeuer (Baden-Württemberg and Bavaria, the first Sunday of Lent; Saturday: wood waits by the bare fir, two builders raise the crossed-beam tower and a guard sits by it from dusk; Sunday: the guard before dawn, a sweet bread ring in the morning, a small children's fire in the afternoon, a torch walk at dusk, then the tower is lit in the evening and burns with its beams and bare fir top visible)
//
// The calendar decides what stands when a window opens. Before Saturday's
// first stacking there are only materials and the fir trunk; from Saturday
// dusk the tower is finished, whether or not any building was seen. Sunday
// before the evening has the same finished, unlit tower. Diary marks retain
// growth and lighting only within a sitting, so a later sequence never goes
// back. The children's fire belongs to Sunday afternoon alone and is retired
// at dusk. Fire states cross-fade slowly, with a steady bounded glow.

// ---- art
const FF_PAL = {
  ...PAL, ...EMBER,
  C: "#30261f", c: "#5b412b", q: "#a07b4b", p: "#69543b", m: "#91724b", j: "#b84735", z: "#365a78", x: "#727b46", i: "#403f68",
};
const A_TOP = [
  "....CCCC....", "...CCCCCC...", "..CCCCCCCC..", "...sssss....", "...sssks....", "....ssss....",
  "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJs..", "..sJJJJJJ...", "...JJJJJJ...", "...LLLLLL...",
];
const A_STAND = ["...LL..LL...", "...LL..LL...", "..LL....LL..", "..BB....BB..", ".BBB....BBB.", "............"];
const A_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BB.", ".BBB....BBB.", "............"],
  ["....LLLL....", "....LLL.....", "....LL......", "....BB......", "...BBB......", "............"],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BB.", "..BBB...BBB.", "............"],
  ["....LLLL....", ".....LL.....", ".....LL.....", ".....BB.....", "....BBB.....", "............"],
  ["..LL...LL...", ".LL.....LL..", ".BB.....BB..", "BBB......BBB", "............", "............"],
  [".LL......LL.", "LL........LL", "BB........BB", "............", "............", "............"],
];
const A_REACH = { 7: "..JJJJJJJJss", 8: "..JJJJJJJ...", 9: "...JJJJJJ..." };
const A_CARRY = { 7: "..JJJJJJJJJ.", 8: "..sJJJJJJJJs", 9: "...JJJJJJ..." };
const A_WARM = { 7: "...JJJJJJ...", 8: "...JJJJJJss.", 9: "..sJJJJJJ..." };
const A_JUMP = { 6: ".s.JJJJJJ.s.", 7: "..JJJJJJJJ..", 8: "...JJJJJJ..." };
const A_SLIP = { 7: "sJJJJJJJJJJs", 8: "...JJJJJJ...", 9: "...JJJJJJ..." };
const A_LOOK = { 3: "....ssss....", 4: "....ssks...." };
const frame = (top, legs, arms) => [...fr(top, arms || {}), ...legs];
const A_SIT = ["............", "............", "............", ...A_TOP.slice(0, 9), "..JJJJJJJJ..", "...LLLLLL...", "..LLL..LLL..", ".LLL....LLL.", ".BB......BB.", "BBB......BBB"];
const ADULT = [
  ...[0, 1, 2, 3].map((i) => frame(A_TOP, A_LEGS[i])), frame(A_TOP, A_LEGS[4], A_JUMP), frame(A_TOP, A_LEGS[5], A_SLIP),
  frame(A_TOP, A_STAND), frame(A_TOP, A_STAND, A_REACH), frame(A_TOP, A_LEGS[0], A_CARRY), frame(A_TOP, A_LEGS[2], A_CARRY),
  frame(A_TOP, A_STAND, A_WARM), A_SIT, frame(A_TOP, A_STAND, A_LOOK),
];
const K_TOP = ["...CCCC...", "..CCCCCC..", "..sssss...", "..sssks...", "...ssss...", "..JJJJJJ..", "..JJJJJJ..", "..JJJJJJs.", "..sJJJJ...", "...LLLL..."];
const K_STAND = ["..LL..LL..", "..LL..LL..", ".BB....BB.", ".BBB..BBB.", ".........."];
const K_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".BB....BB.", "BBB....BBB", ".........."], ["...LLL....", "...LL.....", "...BB.....", "..BBB.....", ".........."],
  ["..LL..LL..", "..LL...LL.", "..BB..BB..", ".BBB..BBB.", ".........."], ["...LLL....", "....LL....", "....BB....", "...BBB....", ".........."],
  [".LL...LL..", ".BB...BB..", "BBB....BBB", "..........", ".........."], ["LL......LL", "BB......BB", "..........", "..........", ".........."],
];
const K_REACH = { 7: "..JJJJJJss", 8: "..JJJJJ..." };
const K_CARRY = { 7: "..JJJJJJJ.", 8: "..sJJJJJJs" };
const K_WARM = { 7: "..JJJJJ...", 8: "..JJJJJJss" };
const K_JUMP = { 6: "s.JJJJJJ.s", 7: "..JJJJJJ.." };
const K_SLIP = { 7: "sJJJJJJJJs", 8: "..JJJJJJ.." };
const K_LOOK = { 2: "...ssss...", 3: "....sks..." };
const K_SIT = ["..........", "..........", ...K_TOP.slice(0, 7), "..JJJJJJJ.", "...LLLLL..", "..LLL.LLL.", ".LLL...LLL", ".BB.....BB", "BBB.....BB"];
const CHILD = [
  ...[0, 1, 2, 3].map((i) => frame(K_TOP, K_LEGS[i])), frame(K_TOP, K_LEGS[4], K_JUMP), frame(K_TOP, K_LEGS[5], K_SLIP),
  frame(K_TOP, K_STAND), frame(K_TOP, K_STAND, K_REACH), frame(K_TOP, K_LEGS[0], K_CARRY), frame(K_TOP, K_LEGS[2], K_CARRY),
  frame(K_TOP, K_STAND, K_WARM), K_SIT, frame(K_TOP, K_STAND, K_LOOK),
];
const STAND = 6, REACH = 7, CARRY = 8, WARM = 10, SIT = 11, LOOK = 12;
const PEOPLE = {
  builderA: ["adult", "a", "z", "z"], builderB: ["adult", "b", "x", "x"], guard: ["adult", "k", "i", "k"],
  villager: ["adult", "b", "j", "k"], parent: ["adult", "a", "u", "k"], torch: ["adult", "k", "e", "k"], child: ["child", "a", "y", "u"],
};
const GRIDS = { adult: ADULT, child: CHILD };
const personArt = (who) => { const [kind, H, J, L] = PEOPLE[who]; return tint(GRIDS[kind], { H, J, L, B: "k", C: H }); };
const WOOD = ["llllllllll", "laaaaaaaal", "llllllllll"];
const DRY_TREE = ["....p....", "...ppp...", "..ppppp..", "...ppp...", "..ppppp..", ".ppppppp.", "...ccc...", "...ccc..."];
const BREAD = ["...llllll...", ".llyyyyyyll.", ".lyy....yyl.", "lyy......yyl", "lyy......yyl", ".lyy....yyl.", ".llyyyyyyll.", "...llllll..."];
const TORCH = ["...F...", "..EFE..", "..EEE..", "...a...", "...a...", "...a...", "...a...", "...a...", "...a...", "...a...", "...a...", "...l..."];
const HOLD = { wood: [10, 20], tree: [12, 8], bread: [14, 16], torch: [12, -4] };
const SPARK = [["EE", "FE"]];

// The tower is 30 × 42 art px. Its flat, two-pixel-wide fir tip stays bare.
// Open X-braced bays, horizontal beams and dry trees keep it a lattice, not a
// solid pile. In the lit frames the same bays remain drawn in dark timber.
const TW = 30, TH = 42, FIR_X = 14, BODY_TOP = 9;
const edges = (y, top) => { const t = Math.max(0, Math.min(1, (y - top) / (TH - 1 - top))), h = 6 + 7 * t; return [Math.round(14.5 - h), Math.round(14.5 + h)]; };
function fir(g) { for (let y = 1; y < TH; y++) { px(g, FIR_X, y, "a"); px(g, FIR_X + 1, y, "a"); } }
function dryTree(g, cx, y, char) {
  const ch = char ? "C" : "p", shade = char ? "c" : "m";
  for (const [dy, half] of [[0, 1], [1, 2], [2, 1], [3, 3], [4, 2]]) for (let x = cx - half; x <= cx + half; x++) px(g, x, y + dy, (x + dy) % 2 ? ch : shade);
  px(g, cx, y + 5, char ? "C" : "c");
}
function lattice(g, top, char = false) {
  for (const [x, y] of [[9, 35], [20, 31], [9, 24], [20, 18], [12, 12]]) if (y >= top + 2) dryTree(g, x, y, char);
  for (let y = top; y < TH; y += 6) {
    const y2 = Math.min(TH - 1, y + 6), [l0, r0] = edges(y, top), [l1, r1] = edges(y2, top);
    hl(g, l0, r0, y, char ? "C" : "b");
    line(g, l0, y, r1, y2, char ? "c" : "l");
    line(g, r0, y, l1, y2, char ? "C" : "q");
    line(g, l0, y, l1, y2, char ? "C" : "b");
    line(g, r0, y, r1, y2, char ? "C" : "b");
  }
  hl(g, edges(TH - 1, top)[0], edges(TH - 1, top)[1], TH - 1, char ? "C" : "b");
}
function materials() {
  const g = grid(TW, TH); fir(g);
  for (let y = 34; y <= 40; y += 3) { hl(g, 1, 11, y, "l"); hl(g, 18, 27, y + 1, "b"); }
  for (const x of [2, 6, 10, 19, 24]) { line(g, x, 33, x, 41, "c"); }
  dryTree(g, 23, 25, false); dryTree(g, 6, 27, false);
  line(g, 2, 30, 12, 34, "q"); line(g, 18, 32, 28, 29, "l");
  return out(g);
}
function built(top) { const g = grid(TW, TH); fir(g); lattice(g, top); return out(g); }
const TONGUES = [[13, 13, 0], [7, 18, -1], [22, 20, 1], [5, 27, -1], [24, 29, 1], [3, 37, -1], [26, 37, 1], [9, 40, 0], [19, 40, 0]];
const EMBER_POINTS = [[10, 35], [17, 34], [12, 28], [20, 25], [8, 21], [16, 18], [13, 11], [6, 38], [23, 38]];
function flames(v) {
  const g = grid(TW, TH); fir(g); lattice(g, BODY_TOP, true);
  for (let y = BODY_TOP + 3; y < TH; y++) {
    const [l, r] = edges(y, BODY_TOP);
    for (let x = l; x <= r; x++) if (g[y][x] === ".") px(g, x, y, (x + 2 * y) % 7 === 0 ? "F" : "E");
  }
  for (const [x, y] of EMBER_POINTS) px(g, x, y, "E");
  for (const [x, y, side] of TONGUES) {
    for (let j = 0; j < 5; j++) {
      const dx = j < 2 ? 0 : side, ch = j === 4 ? "F" : "E";
      px(g, x + dx, y - j, ch);
      if (j < 2) px(g, x + dx + (side || 1), y - j, "E");
    }
  }
  for (const [x, y] of [[10, 14], [17, 25], [6, 34]]) {
    for (let i = 0; i < 3; i++) px(g, x + i, y, "E");
    px(g, x + v, y, "F");
  }
  for (let y = 1; y <= 7; y++) { px(g, FIR_X, y, "a"); px(g, FIR_X + 1, y, "a"); }
  return out(g);
}
function catching() {
  const g = built(BODY_TOP).map((r) => r.split(""));
  for (const [x, y, ch] of [[11, 40, "E"], [12, 39, "E"], [13, 40, "F"], [14, 39, "E"], [16, 40, "E"], [17, 39, "F"], [18, 40, "E"]]) px(g, x, y, ch);
  return g.map((r) => r.join(""));
}
function smouldering() {
  const g = grid(TW, TH); fir(g); lattice(g, BODY_TOP, true);
  for (const [x, y] of [[8, 39], [12, 36], [16, 40], [21, 37], [10, 29], [18, 25], [13, 19]]) px(g, x, y, "E");
  return out(g);
}
const BASE_TOWER = [materials(), built(25), built(17), built(BODY_TOP), catching(), flames(0), flames(1), flames(2), smouldering()];
function snowCap(rows) {
  const g = rows.map((r) => r.split(""));
  for (let y = 6; y < TH; y++) for (let x = 0; x < TW; x++) if (["b", "l", "q", "c"].indexOf(g[y][x]) >= 0 && g[y - 1][x] === ".") g[y][x] = "n";
  return g.map((r) => r.join(""));
}
const TOWER = [...BASE_TOWER, ...BASE_TOWER.slice(0, 4).map(snowCap)];
const STATES = { materials: 0, build1: 1, build2: 2, unlit: 3, catch: 4, flames: [5, 3], smoulder: 8, materialsSnow: 9, build1Snow: 10, build2Snow: 11, unlitSnow: 12 };
const SNOW_STATE = { materials: "materialsSnow", build1: "build1Snow", build2: "build2Snow", unlit: "unlitSnow" };
const withSnow = (state, family) => family === "snow" && SNOW_STATE[state] ? SNOW_STATE[state] : state;
const CHILD_FIRE = (() => {
  const unlit = [".......cc.......", "......c..c......", "...c..c..c..c...", "....cccccccc....", "..c.c..c..c.c...", "....cccccccc....", ".....c....c.....", "................"];
  const burn = (v) => {
    const g = unlit.map((r) => r.split(""));
    for (const [x, y, h] of [[4, 5, 3], [8, 4, 4], [11, 5, 3]]) for (let j = 0; j < h; j++) px(g, x + (j > 1 ? (v === 1 || (v === 2 && j === 2) ? 1 : 0) : 0), y - j, j === h - 1 ? "F" : "E");
    return g.map((r) => r.join(""));
  };
  const low = unlit.map((r) => r.split(""));
  for (const [x, y] of [[4, 5], [7, 3], [10, 5], [8, 6]]) px(low, x, y, "E");
  return [unlit, burn(0), burn(1), burn(2), low.map((r) => r.join(""))];
})();
const CHILD_STATES = { unlit: 0, flames: [1, 3], smoulder: 4 };
const FF = (frames, o = {}) => ({ frames, pal: FF_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).map((who) => [who, FF(personArt(who))])),
  ...Object.fromEntries(Object.entries(GRIDS).flatMap(([kind, rows]) => [[`${kind}Snow`, FF(snowTop(rows, { rel: true }), { ring: false })], [`${kind}Shades`, FF(shadesOn(rows, shadesAt([], true)), { ring: false })]])),
  tower: FF(TOWER), childFire: FF(CHILD_FIRE), wood: FF([WOOD]), tree: FF([DRY_TREE]), bread: FF([BREAD]), torch: FF([TORCH]), spark: FF(SPARK, { scale: 1 }),
};
const sprites = lazyArt(ART);

// ---- pure story choices
const BACK = { freezing: 0, cold: 4, cool: 8, mild: 10, warm: 18, hot: 26 };
const GLOW_MAX = 100;
const dryWet = (ctx) => (ctx.wet || 0) > 0 && !["rain", "storm", "snow", "exceptional"].includes(ctx.family);
const glowOf = (ctx) => ctx.family === "fog" ? GLOW_MAX : ctx.family === "rain" || WILD(ctx.family) ? 46 : ctx.band === "hot" ? 70 : lampsLit(ctx) ? 88 : 64;
function plan(ctx, st = {}) {
  st = st || {};
  const c = cell(ctx), f = ctx.family, wild = WILD(f), end = f === "rain" || wild ? "smoulder" : "flames";
  const lit = ctx.part === "day" && !!st.lit, cold = ["freezing", "cold", "cool"].includes(ctx.band);
  const p = {
    scene: "waiting", opener: null, tower: "materials", grow: null, end, child: null,
    glow: glowOf(ctx), scale: ctx.band === "hot" ? 0.8 : ctx.band === "warm" ? 0.9 : 1,
    back: (BACK[ctx.band] == null ? 10 : BACK[ctx.band]) + (windOf(ctx) >= 2 ? 14 : 0),
    upwind: windOf(ctx) >= 2 ? -1 : 0, wild, catchMs: f === "rain" || dryWet(ctx) ? 4500 : 2200,
    look: skyLook(ctx, { warm: cold && lit }), loads: wild ? 1 : 2,
  };
  if (lit) return { ...p, scene: "burning", tower: end };
  if (ctx.part === "lead") {
    const built = Math.min(3, st.built || 0);
    if (c === 0) return built ? { ...p, tower: ["materials", "build1", "build2", "unlit"][built] } : p;
    if (c >= 4) return { ...p, scene: "guard", tower: "unlit" };
    const limit = c === 1 ? 1 : c === 2 ? 2 : 3;
    return { ...p, scene: "stack", tower: ["materials", "build1", "build2", "unlit"][built], grow: built < limit ? built + 1 : null };
  }
  if (c === 0) return { ...p, scene: "guard", tower: "unlit" };
  if (c === 1) return { ...p, scene: "dawn", tower: "unlit" };
  if (c === 2) return { ...p, scene: "bread", tower: "unlit" };
  if (c === 3) return { ...p, scene: "children", tower: "unlit", child: st.childLit ? end : "unlit", look: skyLook(ctx, { warm: cold && !!st.childLit }) };
  if (c === 4) return { ...p, scene: "torches", tower: "unlit" };
  return { ...p, scene: "burning", opener: "lighting", tower: "unlit" };
}
function ringN(width, ctx, phone = false) {
  if (phone || WILD(ctx.family)) return 2;
  return Math.min(5, (width < 260 ? 2 : width < 360 ? 3 : 4) + (ctx.band === "freezing" ? 1 : 0));
}
// Smoke leans right. In strong wind every watching place is on the left,
// farther back; if the card has no safe place, the cast strolls elsewhere.
function watchSpots(cx, lo, hi, n, back = 0, first = 1, upwind = 0) {
  const out = [];
  for (const dist of [58, 84, 110, 136, 162, 188]) for (const side of upwind ? [upwind] : [first, -first]) {
    const x = cx + side * (dist + back);
    if (x >= lo && x <= hi) out.push(x);
  }
  return out.slice(0, n);
}

// ---- decorations
const BOX_W = 112;
const phoneOf = () => innerWidth < 600;
function steady(box) { const g = box.el.querySelector(".ember-g .glow"); if (g) { g.style.animation = "none"; g.style.opacity = "0.84"; } }
function towerCard(run, D) {
  const all = DECOR.forDecor(run.owner), kept = D.el && all.find((c) => c.el === D.el);
  if (kept) return kept;
  const cards = upperCards(all, 150), own = ownCard(run);
  const card = pickCard(cards.filter((c) => c.width >= 220), 220, { room: 96, tall: 84, own }) || pickCard(cards, 150, { room: 96, tall: 84, own });
  if (card) D.el = card.el;
  return card;
}
function layStage(X) {
  const { run, ctx, p, W, S, D } = X;
  if (!W.el) { const card = towerCard(run, D); if (!card) return; W.el = card.el; W.small = card.width < 260; }
  const card = DECOR.forDecor(run.owner).find((c) => c.el === W.el);
  if (!card) return;
  const scale = p.scale * (W.small ? 0.8 : 1), state = withSnow(p.tower, ctx.family);
  if (!propLive(W.tower)) {
    W.tower = emberFire(run, card, {
      id: "funken", sprite: S.tower, frames: STATES, lit: TOWER, state, at: 0.6, w: BOX_W, scale, step: 1100,
      glow: p.glow, glowMax: GLOW_MAX, glowAt: [31, 55], smokeAt: [31, 21], grow: (b) => fadeIn(b, 1200), leave: fadeOut, drawn: steady,
    });
  } else {
    const d = W.tower;
    if (d.data.scale !== scale || d.data.glow !== p.glow) { d.data.scale = scale; d.data.glow = p.glow; DECOR.redraw(d); }
    emberSet(run, d, state, 1800);
  }
  layChild(X, card);
}
function layChild(X, card) {
  const { run, W, S, p } = X;
  if (p.child == null) { if (W.child) DECOR.retire(W.child); W.child = null; return; }
  const state = p.child, scale = p.scale * 0.85;
  if (!propLive(W.child)) {
    W.child = emberFire(run, card, {
      id: "kinder", sprite: S.childFire, frames: CHILD_STATES, lit: CHILD_FIRE, state, at: 0.15, w: 52, scale, step: 900,
      glow: Math.round(p.glow * 0.48), glowMax: 48, glowAt: [17, 11], smokeAt: [17, 7], smoke: true, grow: fadeIn, leave: (g) => fadeOut(g, 700), drawn: steady,
    });
  } else {
    W.child.data.scale = scale; W.child.data.glow = Math.round(p.glow * 0.48); DECOR.redraw(W.child);
    emberSet(run, W.child, state, 1600);
  }
}
const towerOf = (W) => propLive(W.tower);
const childOf = (W) => propLive(W.child);
function growTower(X) {
  if (X.p.grow == null) return true;
  diaryMark(X.D, "built", X.p.grow);
  const d = towerOf(X.W);
  return d ? emberSet(X.run, d, withSnow(["materials", "build1", "build2", "unlit"][X.p.grow], X.ctx.family), 1600) : true;
}
async function lightTower(X) {
  const { run, p, D, W } = X, d = towerOf(W);
  diaryMark(D, "lit");
  if (!d) return true;
  await emberSet(run, d, "catch", p.catchMs);
  return emberSet(run, d, p.end, 3400);
}
function lightChild(X) {
  diaryMark(X.D, "childLit");
  const d = childOf(X.W);
  return d ? emberSet(X.run, d, X.p.end, X.p.catchMs / 2) : true;
}
function driftEmbers(X, child = false) {
  const d = child ? childOf(X.W) : towerOf(X.W), b = d && firstBox(d);
  if (!b || windOf(X.ctx) < 2) return;
  const lean = EMBER_LEAN[windOf(X.ctx)];
  rise(X.run, d.g, X.S.spark, b.x + b.w / 2, b.y + b.h - 18, { up: 9, dx: lean + 5, ms: 2400, op: 0.65, clear: true });
}

// ---- cast and routes
const NAMES = { builderA: "builder", builderB: "builder", guard: "guard", villager: "villager", parent: "parent", torch: "torch", child: "child" };
function member(X, spec) {
  const { C, S, run, look } = X, kind = PEOPLE[spec.who][0], kid = kind === "child", carried = spec.carry || [];
  const lk = carried.length && look.acc === "umbrella" ? { ...look, acc: null } : look;
  const a = C.actor(S[spec.who], NAMES[spec.who], {
    dress: (el) => LOOKS.dress(run, el, lk, {
      umbrella: kid ? [3, -16] : [4, -17], strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] }, glow: spec.who === "torch" ? 35 : 80,
      mouth: kid ? [4, 8] : [6, 10], brow: kid ? [4, 7] : [6, 8],
    }),
  });
  const m = { ...spec, a, props: {} };
  for (const k of carried) m.props[k] = run.wear(a.el, S[k], HOLD[k][0], HOLD[k][1], k);
  if (carried.includes("torch")) a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(26, 18, 3, { opacity: 0.48, attrs: 'data-look="torch-glow"' }));
  if (carried.length) a.carry = CARRY;
  return m;
}
const hold = (C, m, f, ms, d = m.a.d) => $(C.hold([[m.a, f, d]], ms));
const toward = (X, m) => Math.sign(X.cx - m.a.x) || 1;
const away = (X, m) => Math.sign(m.a.x - X.cx) || -X.dir;
const walkTo = (X, m, x) => $(X.C.walk(m.a, X.L, onLeg(X.L, x)));
const leaveAll = (X, M) => Promise.all(M.map((m, i) => !m.gone && X.C.wait(i * 250).then((ok) => ok && X.C.exit(m.a, away(X, m)))));
const pace = (X) => { const k = X.look.hurry ? LOOKS.HURRY : 1; return { speed: 58 * k, cycle: 500 / k }; };
async function skyBeat(X, M, ms = 1300) {
  const { C, p, run } = X;
  if (!M.length) return true;
  if (p.look === "warm") return $(C.hold(M.map((m) => [m.a, WARM, toward(X, m)]), ms));
  if (p.look === "palm") return $(C.hold(M.map((m) => [m.a, REACH, toward(X, m)]), ms));
  M.forEach((m) => nod(run, m.a));
  return $(C.wait(ms));
}
async function atTower(X, specs, act, quick) {
  const { run, W } = X, d = towerOf(W), b = d && firstBox(d), r = b && routeToCard(run, b.card.el, X.side, { room: 50 });
  if (!r) { if (quick) await quick(X); return stroll(X, specs); }
  const cx = b.x + b.w / 2;
  return castPass(run, { side: X.side, legs: r.legs, stand: STAND, ...pace(X) }, async (C, legs) => {
    const L = legs[r.k], dir = legDir(L);
    stretchLeg(L, cx - dir * 220, cx + dir * 200);
    const Y = { ...X, C, legs, L, dir, cx, half: 30 * d.data.scale };
    const M = specs.filter(Boolean).map((s) => member(Y, s));
    M.forEach((m) => { m.x = onLeg(L, m.x != null ? m.x : cx + dir * m.at); m.far = (m.x - cx) * dir > 0; });
    const go = async (m, i) => {
      if (!(await C.wait(m.lag == null ? i * 850 : m.lag))) return false;
      if (m.far) { if (!(await C.drop(m.a, L, m.x, -dir))) return false; }
      else if (!(await walkRoute(C, legs, m, r.k, m.x, { slip: () => X.look.slip && !m.carry && !Y.slipped && (Y.slipped = true) }))) return false;
      C.pose(m.a, STAND, toward(Y, m));
      return true;
    };
    if (!(await Promise.all(M.map(go))).every(Boolean)) return;
    if ((await act(Y, M)) === false) return;
    await leaveAll(Y, M);
  });
}
function stroll(X, specs) {
  const list = specs.filter(Boolean).slice(0, 3);
  return castPass(X.run, { side: X.side, legs: null }, async (C) => {
    const Y = { ...X, C }, M = (list.length ? list : [{ who: "villager" }]).map((s) => member(Y, s));
    await Promise.all(M.map((m, i) => C.wait(i * 800).then((ok) => ok && C.stroll(m.a, X.side, 10000))));
  });
}
function ringSpecs(X, child = false) {
  const { run, W, p, ctx } = X, d = child ? childOf(W) : towerOf(W), b = d && firstBox(d), card = b && DECOR.forPass(run.owner).find((c) => c.el === b.card.el), ph = phoneOf();
  const n = ringN(card ? card.width : 0, ctx, ph), folk = ["villager", "parent", "builderA", "builderB"].slice(0, Math.max(1, n - 1)).map((who) => ({ who })).concat([{ who: "child" }]);
  if (!b || !card) return folk.slice(0, 2).map((s, i) => ({ ...s, at: -70 - i * 30 }));
  const cx = b.x + b.w / 2, spots = watchSpots(cx, card.l + 12, card.r - 12, folk.length, p.back, X.side > 0 ? -1 : 1, p.upwind);
  return folk.map((s, i) => spots[i] == null ? null : { ...s, x: spots[i], lag: i * 650 }).filter(Boolean);
}

// ---- scenes
const B_A = (o = {}) => ({ who: "builderA", ...o });
const B_B = (o = {}) => ({ who: "builderB", carry: ["wood"], ...o });
const SCENES = {
  waiting: (X) => atTower(X, [B_A({ at: -82 })], async (Y, [m]) => {
    await hold(Y.C, m, LOOK, 1800, toward(Y, m));
    return skyBeat(Y, [m], 700);
  }),
  stack: (X) => atTower(X, [B_A({ at: -46, carry: ["tree"] }), B_B({ at: -112, lag: 700 })], async (Y, M) => {
    const { C, p } = Y;
    for (let i = 0; i < p.loads; i++) for (const m of M) {
      if (i > 0) {
        const k = m.who === "builderA" ? "tree" : "wood";
        m.props[k] = Y.run.wear(m.a.el, Y.S[k], HOLD[k][0], HOLD[k][1], k);
        m.a.carry = CARRY;
      }
      const side = Math.sign(m.a.x - Y.cx) || -Y.dir, out = Y.half + 12 + i * 12 + (m === M[1] ? 20 : 0);
      await walkTo(Y, m, Y.cx + side * out);
      await hold(C, m, REACH, p.wild ? 350 : 650, toward(Y, m));
      if (m.props.wood) { propDrop(m.a, "wood"); m.props.wood = null; m.a.carry = null; }
      if (m.props.tree) { propDrop(m.a, "tree"); m.props.tree = null; m.a.carry = null; }
      C.pose(m.a, STAND, toward(Y, m));
      await $(C.wait(250));
    }
    await growTower(Y);
    return skyBeat(Y, M, 900);
  }, growTower),
  guard: (X) => atTower(X, [{ who: "guard", at: -62 }], async (Y, [m]) => {
    await hold(Y.C, m, SIT, 5200, toward(Y, m));
    await hold(Y.C, m, STAND, 500, toward(Y, m));
    return skyBeat(Y, [m], 700);
  }),
  dawn: (X) => atTower(X, [{ who: "guard", at: -62 }], async (Y, [m]) => {
    await hold(Y.C, m, SIT, 700, toward(Y, m));
    await hold(Y.C, m, STAND, 400, toward(Y, m));
    await hold(Y.C, m, LOOK, 800, -Y.dir);
    return true;
  }),
  bread: (X) => atTower(X, [{ who: "parent", at: -66, carry: ["bread"] }, { who: "child", at: -102, lag: 800 }], async (Y, M) => {
    await $(Y.C.hold(M.map((m) => [m.a, m.carry ? REACH : STAND, toward(Y, m)]), 2300));
    return skyBeat(Y, M, 900);
  }),
  children: (X) => {
    const specs = ringSpecs(X, true);
    return atTower(X, specs, async (Y, M) => {
      if (!Y.D.st.childLit) {
        await $(Y.C.wait(500));
        await lightChild(Y);
        Y.p = { ...Y.p, look: skyLook(Y.ctx, { warm: ["freezing", "cold", "cool"].includes(Y.ctx.band) }) };
      }
      driftEmbers(Y, true);
      await skyBeat(Y, M, 2200);
      return $(Y.C.wait(1600));
    }, lightChild);
  },
  torches: (X) => procession(X, false),
  lighting: (X) => procession(X, true),
  burning: (X) => atTower(X, ringSpecs(X), async (Y, M) => {
    driftEmbers(Y);
    await skyBeat(Y, M, 2300);
    await $(Y.C.hold(M.map((m) => [m.a, STAND, toward(Y, m)]), 1400));
    return skyBeat(Y, M.slice(0, 2), 1000);
  }),
};
function procession(X, lighting) {
  const { run, W, side, p } = X, d = towerOf(W), b = d && firstBox(d), ph = phoneOf();
  const specs = [{ who: "torch", carry: ["torch"] }, { who: "torch", carry: ["torch"] }, !ph && { who: "parent" }, { who: "child" }].filter(Boolean);
  const r = b && routeToCard(run, b.card.el, side, { room: 50 });
  if (!r) { if (lighting) return Promise.all([lightTower(X), stroll(X, specs)]).then(() => undefined); return stroll(X, specs); }
  const cx = b.x + b.w / 2;
  return castPass(run, { side, legs: r.legs, stand: STAND, ...pace(X) }, async (C, legs) => {
    const L = legs[r.k], dir = legDir(L), half = 30 * d.data.scale;
    stretchLeg(L, cx - dir * 240, cx + dir * 210);
    const Y = { ...X, C, legs, L, dir, cx, half }, M = specs.map((s) => member(Y, s));
    const stop = { ...lineAt(legs, r.k, cx, half + 62, M.length, 26), end: true, action: () => true };
    const slip = X.look.slip && { leg: 0, min: 90, frame: 5, who: (m) => !m.carry };
    if (!(await groupPass(C, legs, M, { side, gap: 26, stops: [stop], stand: STAND, slip }))) return;
    if (!lighting) {
      await $(C.hold(M.map((m) => [m.a, STAND, toward(Y, m)]), 2600));
      await skyBeat(Y, M.slice(0, 2), 900);
      await leaveAll(Y, M);
      return;
    }
    const light = M[0], rest = M.slice(1), lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1);
    const spots = watchSpots(cx, lo, hi, M.length, p.back, -dir, p.upwind);
    await Promise.all(rest.map((m, i) => {
      const x = spots[i + 1];
      if (x != null) return C.walk(m.a, L, x).then((ok) => ok && (C.pose(m.a, STAND, toward(Y, m)), true));
      return C.exit(m.a, -dir).then((ok) => { m.gone = true; return ok; });
    }));
    const lightingSide = p.upwind || dir;
    await walkTo(Y, light, cx - lightingSide * (half + 5));
    await hold(C, light, REACH, 900, lightingSide);
    const lit = lightTower(Y);
    Y.p = { ...p, look: skyLook(Y.ctx, { warm: ["freezing", "cold", "cool"].includes(Y.ctx.band) }) };
    C.pose(light.a, STAND, lightingSide);
    if (spots[0] != null) await walkTo(Y, light, spots[0]);
    else { await C.exit(light.a, -1); light.gone = true; }
    await lit;
    driftEmbers(Y);
    const watching = M.filter((m) => !m.gone);
    await skyBeat(Y, watching, 2400);
    await $(C.wait(900));
    await leaveAll(Y, M);
  });
}

// ---- one sequence
async function play(run, ctx) {
  const W = run.ff || (run.ff = { side: -1 });
  W.side = -W.side;
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "ffDate", { el: null }), p = plan(ctx, D.st);
  if (ctx.part === "lead" && cell(ctx) >= 4 && (D.st.built || 0) < 3) diaryMark(D, "built", 3);
  const X = { run, ctx, p, D, W, S: sprites(), side: W.side, look: LOOKS.of(ctx) };
  layStage(X);
  await SCENES[p.opener || p.scene](X);
  await run.sleep(1200);
}

defineSeason({
  id: "funkenfeuer-de",
  name: "Funkenfeuer",
  aka: ["Funkensonntag", "Funken"],
  since: "0.3.3",
  cultures: ["germany"],
  region: ["Baden-Württemberg", "Bavaria"],
  date: DATE.westernEaster(-42),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    decor: { name: "the Funken tower", id: "funken", min: 1 },
  },
  internals: {
    ART, FF_PAL, sprites, ADULT, CHILD, PEOPLE, TOWER, BASE_TOWER, STATES, CHILD_FIRE, CHILD_STATES, STAND, REACH, CARRY, WARM, SIT, LOOK,
    GLOW_MAX, TONGUES, EMBER_POINTS, plan, ringN, watchSpots, glowOf, withSnow, dryWet, growTower, lightTower, lightChild,
  },
});

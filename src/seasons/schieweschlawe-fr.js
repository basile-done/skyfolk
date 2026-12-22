// schieweschlawe-fr: Le Schieweschlawe (Alsace, the first Sunday of Lent; at dusk a bonfire burns above the village and discs are heated in its embers, in the evening one glowing disc at a time is struck off a sloping stone and glides over the valley)
//
// The card top is the clearing: the fire in the middle of its own box, the
// sloping stone at the box's valley end, the village small on a lower card.
// The valley lies on the side of the box with more screen beyond it, so
// every place is measured from the box. In the small hours the wood stands
// unlit and one villager makes a rod ready. Once the date has seen six
// discs the fire sinks to embers and stays so. The fire changes by slow
// fades only. Never more than one disc is in the air; it dims all the way
// and is gone before it comes down. Without a clearing card (one row, no
// cards) the same scene stands along the bottom of the screen.

// ---- art
const SW_PAL = {
  ...PAL, ...EMBER,
  C: "#30261f", c: "#5b412b", p: "#7a5a3c", j: "#4f6282", J: "#6f4a30", q: "#9a7048",
  S: "#c9c5bb", t: "#a19d94", T: "#77736b", R: "#93402f", W: "#e8dcc0", Y: "#ffc861", z: "#c0392b",
};
// Adults 12 × 18, facing right. K coat, P its patch, H hat.
const TOP_THROWER = ["....HHHH....", "...HHHHHH...", ".HHHHHHHHHH.", "...sssss....", "...sssks....", "....ssss...."];
const TOP_HEATER = ["............", "....HHHH....", "...HHHHHH...", "...sssssHH..", "...sssks....", "....ssss...."];
const BODY = ["...KKKKKK...", "..KKKKKKKK..", "..KKKKKKKs..", "..sKPPKKK...", "...KPPKKK...", "...KKKKKK..."];
const LEGS = [
  ["...aa..aa...", "..aa....aa..", "..aa....aa..", "..aa....aa..", ".kk......kk.", ".kkk.....kkk"],
  ["....aaaa....", "....aaa.....", "....aa......", "....aa......", "....kk......", "...kkk......"],
  ["...aa..aa...", "...aa...aa..", "..aa.....aa.", "..aa.....aa.", "..kk.....kk.", "..kkk...kkk."],
  ["....aaaa....", ".....aa.....", ".....aa.....", ".....aa.....", ".....kk.....", "....kkk....."],
];
const STANDING = ["...aa..aa...", "...aa..aa...", "...aa..aa...", "...aa..aa...", "...kk..kk...", "..kkk..kkk.."];
const ARM_REACH = { 1: "..KKKKKKKKKs", 2: "..KKKKKKK...", 3: "..KKPPKKK..." };
const ARM_UP = { 0: "...KKKKKK.s.", 1: "..KKKKKKKK..", 2: "..KKKKKKK...", 3: "..KKPPKKK..." };
const ARM_WARM = { 1: "..KKKKKKKK..", 2: "..KKKKKKKss.", 3: "..KKPPKKK..." };
const adult = (top) => {
  const f = (legs, arms) => [...top, ...fr(BODY, arms || {}), ...legs];
  const look = [...top.slice(0, 3), top[3], "...ssssk....", top[5]];
  return [
    f(LEGS[0]), f(LEGS[1]), f(LEGS[2]), f(LEGS[3]), f(LEGS[0], ARM_UP), // 0-3 walk, 4 jump
    f(STANDING, ARM_REACH), f(STANDING), f(STANDING, ARM_UP), // 5 reach, 6 stand, 7 arm up
    [...look, ...BODY, ...STANDING], // 8 look out
    ["............", "............", "............", ...top.slice(0, 6), ...fr(BODY, ARM_WARM).slice(0, 5), "...aaaaaa...", "..aaa..aaa..", ".kk......kk.", "kkk......kkk"], // 9 sit
    f(STANDING, ARM_WARM), // 10 hands together
  ];
};
// The child, 10 × 14, a bright scarf.
const K_TOP = ["...HHHH...", "..HHHHHH..", "..sssss...", "..sssks...", "...ssss...", "..zzzzzz..", "..KKKKzz..", "..KKKKKs..", "..sKKKK...", "...KKKK..."];
const K_STAND = ["..aa..aa..", "..aa..aa..", "..kk..kk..", ".kkk..kkk."];
const K_WALK = [["..aa..aa..", ".aa....aa.", ".kk....kk.", "kkk....kkk"], ["...aaa....", "...aa.....", "...kk.....", "..kkk....."], ["..aa..aa..", "..aa...aa.", "..kk...kk.", ".kkk..kkk."], ["...aaa....", "....aa....", "....kk....", "...kkk...."]];
const K_REACH = { 6: "..KKKKzzss", 7: "..KKKKK..." };
const CHILD = (() => {
  const f = (legs, arms) => [...fr(K_TOP, arms || {}), ...legs];
  return [f(K_WALK[0]), f(K_WALK[1]), f(K_WALK[2]), f(K_WALK[3]), f(K_WALK[0]), f(K_STAND, K_REACH), f(K_STAND), f(K_STAND, K_REACH), f(K_STAND), f(K_STAND), f(K_STAND)];
})();
const REACH = 5, STAND = 6, UP = 7, LOOK = 8, SIT = 9, WARM = 10;
const PEOPLE = {
  thrower: { kind: "adult", rows: adult(TOP_THROWER), colours: { H: "C", K: "J", P: "q" } },
  heater: { kind: "adult", rows: adult(TOP_HEATER), colours: { H: "k", K: "j", P: "j" } },
  child: { kind: "child", rows: CHILD, colours: { H: "d", K: "e" } },
};

// The disc: a ring of beech with a hole; glowing, or cold wood.
const DISC = ["..dddd..", ".dEEEEd.", "dEFFFFEd", "dEF..FEd", "dEF..FEd", "dEFFFFEd", ".dEEEEd.", "..dddd.."];
const SMALL_HOT = [".dEEd.", "dEFFEd", "EF..FE", "EF..FE", "dEFFEd", ".dEEd."];
const SMALL_COLD = [".allq.", "alllla", "ll..ll", "ll..ll", "alllla", ".allq."];
// A rod from the hand to a disc: the line, then the disc's top left.
function rod(w, h, x1, y1, disc, dx, dy, y0 = 0) {
  const g = grid(w, h);
  line(g, 0, y0, x1, y1, "p");
  disc.forEach((r, j) => r.split("").forEach((ch, i) => { if (ch !== ".") px(g, dx + i, dy + j, ch); }));
  return out(g);
}
// Each rod picture and where the hand is in it (art px).
const RODS = {
  cold: { rows: rod(24, 10, 19, 6, SMALL_COLD, 17, 3), hand: [0, 0] },
  hot: { rows: rod(24, 10, 19, 6, SMALL_HOT, 17, 3), hand: [0, 0] },
  carry: { rows: rod(16, 13, 11, 2, SMALL_HOT, 9, 0, 12), hand: [0, 12] },
  whirl: { rows: rod(6, 16, 2, 0, SMALL_HOT, 0, 0, 15), hand: [2, 15] },
  strike: { rows: rod(14, 8, 11, 5, SMALL_HOT, 8, 2), hand: [0, 0] },
  spent: { rows: rod(14, 8, 11, 5, [], 0, 0), hand: [0, 0] },
  lean: { rows: rod(9, 22, 6, 3, SMALL_COLD, 3, 0, 21), hand: [0, 21] },
};

// The stone: a slab, high on the thrower's side, sloping down to the valley.
const SLAB = [
  "................", "SSS.............", "tttSSSS.........", "TttttttSSSS.....", "TTTtttttttSSSS..", ".TTTTTtttttttSSS",
  "..TT..TTTTTtttTT", "..TT......TTTTTT", ".TTTT.....TTTT..", ".TTTT....TTTTTT.",
];
const flip = (rows) => rows.map((r) => r.split("").reverse().join(""));
const capped = (rows) => rows.map((r, y) => r.split("").map((ch, x) => (ch !== "." && (y === 0 || rows[y - 1][x] === ".") ? "n" : ch)).join(""));
const STONE = [SLAB, flip(SLAB), capped(SLAB), capped(flip(SLAB))];

// The bonfire, 30 × 24: the wood laid, burning, low, sunk to embers.
const FW = 30, FH = 24;
function logs(g, dark) {
  const a = dark ? "C" : "c", b = dark ? "c" : "p";
  for (const [x0, y0, x1, y1] of [[2, 23, 14, 12], [27, 23, 16, 12], [7, 23, 17, 10], [22, 23, 13, 11], [1, 22, 28, 22], [4, 20, 25, 23]]) {
    line(g, x0, y0, x1, y1, a);
    line(g, x0, y0 - 1, x1, y1 - 1, b);
  }
}
function tongue(g, cx, base, height, width, lean) {
  for (let j = 0; j < height; j++) {
    const t = j / Math.max(1, height - 1), half = Math.max(0, Math.round((width / 2) * (1 - t * 0.85))), mid = Math.round(cx + lean * t);
    for (let dx = -half; dx <= half; dx++) px(g, mid + dx, base - j, Math.abs(dx) >= half || t > 0.8 ? "E" : t < 0.6 ? "F" : "E");
  }
}
function fireFrame(tongues, dark, bed) {
  const g = grid(FW, FH);
  for (const t of tongues) tongue(g, ...t);
  logs(g, dark);
  if (bed) for (let x = 4; x < 26; x++) { px(g, x, 23, x % 3 ? "E" : "F"); if (x > 6 && x < 23) px(g, x, 22, x % 4 ? "E" : "C"); if (x > 10 && x < 20 && x % 2) px(g, x, 21, "F"); }
  return out(g);
}
function embersFrame() {
  const g = grid(FW, FH);
  for (const [y, x0, x1] of [[20, 11, 19], [21, 7, 23], [22, 4, 25], [23, 2, 27]]) for (let x = x0; x <= x1; x++) px(g, x, y, (x * 3 + y) % 7 === 0 ? "F" : (x + y * 2) % 5 < 2 ? "C" : "E");
  line(g, 3, 21, 9, 19, "C"); line(g, 26, 21, 20, 19, "C");
  return out(g);
}
const LAID = fireFrame([], false, false);
const FIRE = [
  LAID,
  fireFrame([[15, 22, 22, 13, -1], [9, 22, 15, 9, -2], [21, 22, 17, 9, 2], [5, 22, 8, 5, -2], [25, 22, 9, 5, 2]], true, true),
  fireFrame([[15, 22, 10, 9, 0], [9, 22, 7, 6, -1], [21, 22, 8, 6, 1]], true, true),
  embersFrame(),
  capped(LAID),
];
const FIRE_STATES = { laid: 0, flames: 1, low: 2, embers: 3, snowy: 4 };

// The village far below: three steep roofs, half-timbered, lamplit windows.
function village(lit) {
  const g = grid(34, 14);
  for (const [x0, w, top] of [[0, 11, 3], [12, 10, 0], [23, 11, 4]]) {
    const mid = x0 + (w - 1) / 2, eave = top + 6;
    for (let y = top; y < eave; y++) { const half = ((y - top + 1) / 6) * (w / 2); for (let x = x0; x < x0 + w; x++) if (Math.abs(x - mid) < half) px(g, x, y, "R"); }
    for (let y = eave; y < 14; y++) for (let x = x0 + 1; x < x0 + w - 1; x++) px(g, x, y, x === x0 + 1 || x === x0 + w - 2 || y === eave ? "c" : "W");
    line(g, x0 + 2, 13, x0 + 4, eave + 1, "c");
  }
  for (const [x, y, on] of [[6, 10, lit > 0], [17, 8, true], [28, 11, lit > 0]]) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) px(g, x + i, y + j, on && lit >= 0 ? "Y" : "a");
  return out(g);
}
const VILLAGE = [village(1), village(0)];

const SW = (frames, o = {}) => ({ frames, pal: SW_PAL, ...o });
const person = (who) => { const P = PEOPLE[who]; return tint(P.rows, P.colours); };
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).map((who) => [who, SW(person(who))])),
  ...Object.fromEntries(["thrower", "heater", "child"].flatMap((who) => [
    [`${who}Snow`, SW(snowTop(PEOPLE[who].rows, { rel: true }), { ring: false })],
    [`${who}Shades`, SW(shadesOn(PEOPLE[who].rows, shadesAt([], true)), { ring: false })],
  ])),
  ...Object.fromEntries(Object.entries(RODS).map(([k, r]) => [`rod_${k}`, SW([r.rows])])),
  disc: SW([DISC]), stone: SW(STONE), fire: SW(FIRE), village: SW(VILLAGE),
};
const sprites = lazyArt(ART);

// ---- pure story choices
// The scene of each time of day (cell: the small hours, dawn, morning,
// afternoon, dusk, the evening). The show is due at dusk and at night only;
// the three hours by day are for a forced preview.
const SCENE_OF = ["waiting", "heating", "heating", "heating", "heating", "throwing"];
const SCENES = ["waiting", "heating", "throwing"];
const EMBERS_AFTER = 6; // discs the date has seen before the fire sinks
function plan(ctx, st = {}) {
  st = st || {};
  const c = cell(ctx), f = ctx.family, scene = SCENE_OF[c], wind = windOf(ctx);
  const rain = f === "rain" || f === "storm" || WILD(f), snow = f === "snow";
  const sunk = (st.thrown || 0) >= EMBERS_AFTER;
  const fire = scene === "waiting" ? (snow ? "snowy" : "laid") : sunk ? "embers" : rain ? "low" : "flames";
  return {
    scene, fire, rain, snow,
    every: rain ? 2 : 1, // a disc in every sequence, or in every other one
    reach: rain || f === "fog" ? 0.7 : 1,
    bend: (WILD(f) || wind >= 2 ? EMBER_LEAN[Math.max(2, wind)] : 0) * 6,
    scale: ctx.band === "hot" ? 0.8 : ctx.band === "warm" ? 0.9 : 1,
    glow: f === "fog" ? 92 : rain ? 52 : 72,
    warm: ["freezing", "cold", "cool"].includes(ctx.band),
  };
}

// The places, px from the fire's middle towards the valley (inland: minus).
// A figure is 28 px wide (the child 24), the fire 64.
const PLACE = { start: -118, child: -114, heater: -72, take: 72, strike: 80, launch: 112 };
const BOX_W = 260, STONE_AT = 94;
// The valley: the side of the fire's box with more screen beyond it.
const valleyOf = (x, w, vw) => (vw - (x + w) >= x ? 1 : -1);
// A disc's flight from p0 towards v: len px along, apex about 0.89 × high
// above, bent by bend px to the right (never so far that it turns back past
// where it left). Points { x, y, op, k }; op only falls.
function flight(p0, v, len, high, bend, n = 24) {
  const out = [], b = Math.min(bend, len * 0.6);
  for (let i = 0; i <= n; i++) {
    const t = i / n, fade = Math.max(0, (t - 0.2) / 0.8);
    out.push({ x: p0.x + v * len * t + b * t * t, y: p0.y - high * (2.6 * t - 1.9 * t * t), op: Math.round((1 - fade) * 1000) / 1000, k: 1 - 0.45 * t });
  }
  return out;
}
// How much of the rects the disc (half px to each side) would pass over.
function covered(path, rects, half = 12) {
  let s = 0;
  for (const p of path) {
    if (p.op < 0.15) continue;
    for (const q of rects) {
      const ox = Math.min(p.x + half, q.r) - Math.max(p.x - half, q.l), oy = Math.min(p.y + half, q.b) - Math.max(p.y - half, q.t);
      if (ox > 0 && oy > 0) s += ox * oy * (q.k || 1) * p.op;
    }
  }
  return s;
}
// The flight that passes over the least: the widest and highest that the
// screen and the strip allow, then lower and shorter ones.
function chooseFlight(p0, v, o) {
  const edge = v > 0 ? o.vw - 14 - p0.x : p0.x - 14;
  const len = Math.max(60, Math.min(420, edge) * (o.reach || 1));
  const high = Math.max(12, Math.min(78, p0.y - o.line - 16));
  let best = null;
  for (const h of [1, 0.7, 0.45, 0.28]) for (const l of [1, 0.75, 0.55]) {
    const path = flight(p0, v, len * l, high * h, o.bend || 0);
    path.forEach((p) => { p.x = Math.max(14, Math.min(o.vw - 14, p.x)); p.y = Math.max(o.line + 16, p.y); });
    const cost = covered(path, o.rects || []);
    if (!best || cost < best.cost - 1) best = { path, cost };
  }
  return best.path;
}

// ---- the stage
function steady(box) { const g = box.el.querySelector(".ember-g .glow"); if (g) { g.style.animation = "none"; g.style.opacity = "0.82"; } }
// The stone at the valley end of the fire's box, the rod left leaning there.
function stoneHtml(S, D, v, w, h) {
  const x = v > 0 ? w / 2 + STONE_AT : w / 2 - STONE_AT - S.stone.w;
  let html = frameHtml(S.stone, (v > 0 ? 0 : 1) + (D.snow ? 2 : 0), x, h - S.stone.h - 1, { attrs: 'data-sw="stone"' });
  if (D.rod) html += frameHtml(S.rod_lean, 0, v > 0 ? x - 4 : x + S.stone.w - S.rod_lean.w + 4, h - S.rod_lean.h - 1, { flip: v < 0, attrs: 'data-sw="rod"' });
  return html;
}
function clearingCard(run, D) {
  const all = DECOR.forPass(run.owner).filter((c) => c.width >= BOX_W + 8 && c.room >= 92);
  const kept = D.el && all.find((c) => c.el === D.el);
  if (kept) return kept;
  const card = pickCard(upperCards(all, BOX_W + 8), BOX_W + 8, { room: 96, tall: 80, own: ownCard(run) }) || pickCard(all, BOX_W + 8, { own: ownCard(run) }) || all[0] || null;
  if (card) D.el = card.el;
  return card;
}
function layStage(X) {
  const { run, p, S, D, W } = X, card = clearingCard(run, D);
  if (!card) return false;
  const data = { snow: p.snow, rod: p.scene === "waiting" && !!D.st.rod };
  if (!propLive(W.fire)) {
    W.fire = emberFire(run, card, {
      id: "fire", sprite: S.fire, frames: FIRE_STATES, lit: FIRE, state: p.fire, w: BOX_W, h: 72, at: 0.2, scale: p.scale,
      glow: p.glow, glowMax: 92, glowAt: [S.fire.w / 2, S.fire.h - 14], smokeAt: [S.fire.w / 2, 8], data,
      more: (box) => stoneHtml(S, box.data, valleyOf(box.x, box.w, innerWidth), box.w, box.h),
      grow: (b) => fadeIn(b, 1200), leave: fadeOut, drawn: steady,
    });
  } else {
    const d = W.fire;
    if (d.data.scale !== p.scale || d.data.glow !== p.glow || d.data.snow !== data.snow || d.data.rod !== data.rod) { Object.assign(d.data, data, { scale: p.scale, glow: p.glow }); DECOR.redraw(d); }
    emberSet(run, d, p.fire, 2500);
  }
  const box = firstBox(W.fire);
  if (box) layVillage(X, box);
  return !!box;
}
function layVillage(X, box) {
  const { run, p, S, W } = X, f = p.scene === "waiting" ? 1 : 0, v = valleyOf(box.x, box.w, innerWidth);
  if (!propLive(W.village)) {
    const top = box.card.top;
    W.village = run.decorate({
      id: "village", zone: v > 0 ? "top-right" : "top-left", w: S.village.w, h: S.village.h, inset: 10, sink: 2, data: { f },
      pick: (cards) => cards.filter((c) => c.el !== box.card.el && c.top > top + 20).slice(0, 1),
      draw: (b) => { b.el.innerHTML = frameHtml(S.village, b.data.f, 0, 0); },
      grow: fadeIn, leave: fadeOut,
    });
  } else setDecor(W.village, "f", f);
}
// Without a clearing card: the same things along the bottom of the screen.
function layFixed(X) {
  const { run, p, S, D, W } = X, vw = innerWidth, floor = keepClear(run.owner).floor;
  const ground = Math.round(Math.min(innerHeight - 6, floor));
  const x = Math.round(vw < 600 ? Math.max(0, Math.min(8, vw - BOX_W)) : vw * 0.25), v = valleyOf(x, BOX_W, vw);
  const rodUp = p.scene === "waiting" && !!D.st.rod, key = [p.fire, p.snow, rodUp, x, ground, v].join();
  if (!W.fixed || !W.fixed.isConnected || W.fixedKey !== key) {
    const h = 72, el = document.createElement("div");
    el.dataset.sfFixed = "";
    el.dataset.sw = "clearing";
    el.style.cssText = `position:absolute;left:0;top:0;width:${BOX_W}px;height:${h}px;transform:translate(${x}px,${ground - h}px)`;
    const lit = p.fire !== "laid" && p.fire !== "snowy";
    el.innerHTML = (lit ? steadyGlowHtml(p.glow, BOX_W / 2, h - 14, { opacity: 0.8 }) : "")
      + frameHtml(S.fire, FIRE_STATES[p.fire], BOX_W / 2 - S.fire.w / 2, h - S.fire.h, { attrs: `data-sw="fire" data-state="${p.fire}"` })
      + stoneHtml(S, { snow: p.snow, rod: rodUp }, v, BOX_W, h);
    run.stage.appendChild(el);
    const old = W.fixed;
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 1200, fill: "both" });
    if (old && old.isConnected) run.fx(old, [{ opacity: 1 }, { opacity: 0 }], { duration: 1200, fill: "forwards" }).finished.then(() => old.remove(), () => old.remove());
    W.fixed = el;
    W.fixedKey = key;
  }
  return { x, w: BOX_W, y: ground, v };
}

// ---- the disc
// The boxes of the show's own decorations and what is drawn above the cards.
function obstacles(X) {
  const rects = [];
  for (const c of DECOR.forDecor(X.run.owner)) if (Array.isArray(c.ink)) rects.push(...c.ink);
  const b = propLive(X.W.village) && firstBox(X.W.village);
  if (b) rects.push({ l: b.x, t: b.y, r: b.x + b.w, b: b.y + b.h, k: 4 });
  return rects;
}
const discUp = (run) => !!run.stage.querySelector('[data-sw="disc"]');
// One disc off the stone, dimming all the way, gone in mid-air.
async function launch(X) {
  const { C, run, S, p, at } = X;
  if (discUp(run)) return false;
  const p0 = { x: at(PLACE.launch), y: X.y - 16 };
  const path = chooseFlight(p0, X.v, { vw: innerWidth, line: keepClear(run.owner).y, reach: p.reach, bend: p.bend, rects: X.box ? obstacles(X) : [] });
  const el = document.createElement("div"), size = S.disc.w;
  el.dataset.sw = "disc";
  el.dataset[X.box ? "sfTied" : "sfFixed"] = "";
  el.style.cssText = `position:absolute;left:0;top:0;width:${size}px;height:${size}px`;
  el.innerHTML = `<div style="position:absolute;left:${size / 2 - 18}px;top:${size / 2 - 18}px;width:36px;height:36px;border-radius:50%;background:radial-gradient(circle,rgba(255,190,80,.75) 0,rgba(255,140,40,.4) 40%,rgba(60,30,10,.16) 58%,rgba(60,30,10,0) 72%)"></div>${frameHtml(S.disc, 0, 0, 0)}`;
  const kf = path.map((q) => ({ transform: `translate(${Math.round(q.x - size / 2)}px,${Math.round(q.y - size / 2)}px) scale(${q.k.toFixed(3)})`, opacity: q.op }));
  Object.assign(el.style, kf[0]);
  run.stage.appendChild(el);
  // counted once it has been in the air long enough to be seen
  run.later(1500, () => { if (el.isConnected) diaryMark(X.D, "thrown", (X.D.st.thrown || 0) + 1); });
  try { return await C.move(el, kf, 6000); } finally { el.remove(); }
}

// ---- the people
function figure(X, who, name = who) {
  const { C, S, run, look } = X, kid = PEOPLE[who].kind === "child";
  const lk = who === "thrower" && look.acc === "umbrella" ? { ...look, acc: null } : look;
  const a = C.actor(S[who], name, {
    dress: (el) => LOOKS.dress(run, el, lk, {
      umbrella: kid ? [2, -18] : [2, -19], strips: { snow: S[`${who}Snow`], shades: S[`${who}Shades`] }, glow: 60,
      mouth: kid ? [5, 10] : [7, 11], brow: kid ? [4, 7] : [5, 8],
    }),
  });
  a.who = who;
  return a;
}
// Put a rod into the hand of actor a (its art frames face right).
const HAND_AT = [24, 20];
function hold(X, a, kind) {
  const r = RODS[kind], sp = X.S[`rod_${kind}`];
  propDrop(a, "rod");
  return X.run.wear(a.el, sp, HAND_AT[0] - (r.hand[0] + 1) * 2, HAND_AT[1] - (r.hand[1] + 1) * 2, "rod");
}
// The rod circling the hand: one rig turned through the run.
function whirl(X, a) {
  const { run, C, S } = X, r = RODS.whirl, rig = document.createElement("div");
  propDrop(a, "rod");
  rig.dataset.look = "whirl";
  rig.style.cssText = `position:absolute;left:${HAND_AT[0]}px;top:${HAND_AT[1]}px;width:0;height:0`;
  rig.innerHTML = `<img alt="" src="${S.rod_whirl.url}" width="${S.rod_whirl.w}" height="${S.rod_whirl.h}" style="position:absolute;left:${-(r.hand[0] + 1) * 2}px;top:${-(r.hand[1] + 1) * 2}px">`;
  a.el.fl.appendChild(rig);
  return C.move(rig, [{ transform: "rotate(0deg)" }, { transform: "rotate(1080deg)" }], 2700, "ease-in").then((ok) => { rig.remove(); return ok; });
}
// A figure comes: dropped onto the card, or faded in along the bottom.
async function arrive(X, a, x, d) {
  const { C, L } = X;
  if (L) return C.drop(a, L, x, d);
  C.place(a, x, X.y, d);
  C.pose(a, STAND, d);
  return C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 500);
}
// And goes: a little hop where it stands, fading.
const hopAway = (X, a) => X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y - 12), opacity: 0 }], 600, "ease-out");
const walk = (X, a, x) => X.C.walk(a, X.L, x);
// One comes in from the inland end and stops at its place.
async function comeIn(X, a, place) {
  if (!(await arrive(X, a, X.at(PLACE.start), X.v))) return false;
  if (!(await walk(X, a, X.at(place)))) return false;
  X.C.pose(a, STAND, X.v);
  return true;
}

// ---- scenes
async function waiting(X) {
  const { C, D, v, at } = X, a = figure(X, "thrower", "watcher");
  if (!D.st.rod) hold(X, a, "cold");
  await $(arrive(X, a, at(PLACE.take), v));
  await $(C.wait(900));
  if (!D.st.rod) {
    await $(C.hold([[a, REACH, v]], 900));
    propDrop(a, "rod");
    diaryMark(D, "rod");
    if (X.box) setDecor(X.W.fire, "rod", true);
    else layFixed(X);
  }
  await $(C.hold([[a, LOOK, v]], 2600));
  await $(C.hold([[a, SIT, v]], 6000));
  await $(hopAway(X, a));
}
// Both push their discs into the embers, then the thrower takes his to the
// stone. In the evening the heater readies the next while it flies.
async function throwing(X) {
  const { C, p, v, at, W } = X, late = p.scene === "throwing";
  W.n = (W.n || 0) + 1;
  const flies = (W.n - 1) % p.every === 0;
  const t = figure(X, "thrower"), h = figure(X, "heater"), k = figure(X, "child");
  hold(X, t, "cold");
  hold(X, h, "cold");
  const rest = p.warm ? WARM : STAND;
  // the child comes once the heater has moved on from where both come in
  const come = await Promise.all([
    arrive(X, t, at(PLACE.take), -v),
    comeIn(X, h, PLACE.heater).then((ok) => ok && comeIn(X, k, PLACE.child)),
  ]);
  if (!come.every(Boolean)) return;
  C.pose(t, REACH, -v);
  C.pose(h, REACH, v);
  C.pose(k, rest, v);
  await $(C.wait(1600));
  hold(X, t, "hot");
  hold(X, h, "hot");
  await $(C.wait(late ? 1400 : 2800));
  if (flies) {
    hold(X, t, "carry");
    await $(walk(X, t, at(PLACE.strike)));
    C.pose(t, UP, v);
    await $(whirl(X, t));
    hold(X, t, "strike");
    C.pose(t, REACH, v);
    await $(C.wait(300));
    hold(X, t, "spent");
    C.pose(h, p.warm && !late ? WARM : STAND, v);
    if (!late) propDrop(h, "rod");
    const gone = launch(X);
    await $(C.wait(1200));
    propDrop(t, "rod");
    C.pose(t, LOOK, v);
    if (late) { C.pose(h, REACH, v); hold(X, h, "cold"); }
    C.pose(k, REACH, v);
    await gone;
    await $(C.wait(600));
  } else {
    await $(C.hold([[t, REACH, -v], [h, REACH, v], [k, rest, v]], 6000));
  }
  await $(hopAway(X, k));
  await $(Promise.all([hopAway(X, h), hopAway(X, t)]));
}

// ---- one sequence
async function play(run, ctx) {
  const W = run.sw || (run.sw = {});
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "swDate", { el: null }), p = plan(ctx, D.st);
  const X = { run, ctx, p, D, W, S: sprites(), look: LOOKS.of(ctx) };
  if (layStage(X)) {
    if (W.fixed) { W.fixed.remove(); W.fixed = null; }
    const b = firstBox(W.fire), c = b.card;
    X.box = { x: b.x, w: b.w };
    X.mid = b.x + b.w / 2;
    X.v = valleyOf(b.x, b.w, innerWidth);
    X.L = { c, x0: c.l + 14, x1: c.r - 14, y: c.top - (c.cap ? 2 : 0) };
    X.y = X.L.y;
  } else {
    const f = layFixed(X);
    X.box = null;
    X.v = f.v;
    X.mid = f.x + BOX_W / 2;
    X.L = null;
    X.y = f.y;
  }
  X.at = (dx) => Math.round(X.mid + X.v * dx);
  const k = X.look.hurry ? LOOKS.HURRY : 1;
  await castPass(run, { side: X.v > 0 ? -1 : 1, legs: X.L ? [X.L] : null, stand: STAND, speed: 56 * k, cycle: 500 / k }, async (C) => {
    const Y = { ...X, C };
    await (p.scene === "waiting" ? waiting(Y) : throwing(Y));
  });
  await run.sleep(1500);
}

defineSeason({
  id: "schieweschlawe-fr",
  name: "Le Schieweschlawe",
  aka: ["Schiewackefier", "Schieweschlauje", "Schiebeschlàga"],
  since: "0.3.4",
  cultures: ["france"],
  region: "Alsace",
  date: DATE.westernEaster(-42),
  parts: { lead: { days: 0 }, day: { phases: ["dusk", "night"] }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    decor: { name: "the bonfire", id: "fire", min: 1 },
  },
  internals: {
    ART, PEOPLE, RODS, STONE, FIRE, FIRE_STATES, SCENES, SCENE_OF, PLACE, BOX_W, STONE_AT, EMBERS_AFTER,
    REACH, STAND, UP, LOOK, SIT, WARM, plan, flight, chooseFlight, covered, valleyOf,
  },
});

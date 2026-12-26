// Skyfolk 0.3.4, show file "schieweschlawe-fr": built from src/seasons/schieweschlawe-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "schieweschlawe-fr";
export const helpers = ["diary","embers","props"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, EMBER_LEAN, LOOKS, PAL, WILD, castPass, cell, defineSeason, diaryMark, diaryOf, emberFire, emberSet, evening, fadeFrame, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, inkCost, keepClear, lazyArt, line, mirror, out, ownCard, perches, pickCard, propLive, px, shadesAt, shadesOn, shown, snowTop, steadyGlowHtml, tint, upperCards, westernEaster, windOf } = K;
{ // the show's own code
// schieweschlawe-fr: Le Schieweschlawe (Alsace, the first Sunday of Lent; at dusk a bonfire burns above the village and discs are heated in its embers, in the evening one glowing disc at a time is struck off a sloping stone and glides over the valley)
//
// The card top is the clearing: the fire in the middle of its own box, the
// sloping stone at the box's valley end, the village small on a lower card.
// The valley lies on the side of the box with more screen beyond it, so
// every place is measured from the box. In the small hours the wood stands
// unlit and one villager makes a rod ready. Dusk always has the big fire;
// late in the evening (an hour after the date first saw the evening) it
// sinks to embers and stays so. Everything in the fire changes by slow
// fades only, a glowing disc too. Never more than one disc is in the air; it
// takes the flight that passes over least (open air where there is any;
// never over a figure or the strip), dims all the way and is gone before it
// comes down. The clearing is a card with open air above it, else the bottom
// of the screen when the air is open there, else the best wide card.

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
const K_WARM = { 7: "..KKKss..." };
const CHILD = (() => {
  const f = (legs, arms) => [...fr(K_TOP, arms || {}), ...legs];
  return [f(K_WALK[0]), f(K_WALK[1]), f(K_WALK[2]), f(K_WALK[3]), f(K_WALK[0]), f(K_STAND, K_REACH), f(K_STAND), f(K_STAND, K_REACH), f(K_STAND), f(K_STAND), f(K_STAND, K_WARM)];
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
const capped = (rows) => rows.map((r, y) => r.split("").map((ch, x) => (ch !== "." && (y === 0 || rows[y - 1][x] === ".") ? "n" : ch)).join(""));
const STONE = [SLAB, mirror(SLAB), capped(SLAB), capped(mirror(SLAB))];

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
  for (const [x, y, on] of [[6, 10, lit > 0], [17, 8, true], [28, 11, lit > 0]]) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) px(g, x + i, y + j, on ? "Y" : "a");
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
// Late: minutes after the date first saw the evening (st.eve, ms) before
// the fire sinks; only in the evening, never at dusk.
const EMBERS_AFTER = 60;
function plan(ctx, st = {}, now = 0) {
  st = st || {};
  const c = cell(ctx), f = ctx.family, scene = SCENE_OF[c], wind = windOf(ctx);
  const rain = f === "rain" || f === "storm" || WILD(f), snow = f === "snow";
  const late = scene === "throwing" && st.eve != null && now - st.eve >= EMBERS_AFTER * 60000;
  const fire = scene === "waiting" ? (snow ? "snowy" : "laid") : late ? "embers" : rain ? "low" : "flames";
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
// The disc's visible half (its halo), px, and how far above the card top
// it leaves the stone (where the disc on the struck rod is).
const HALF = 14, LIFT = 8;
// How much of the rects the disc (half px to each side) would pass over
// while it can be seen at all; hard: only the rects marked hard (figures).
function covered(path, rects, half = HALF, hard = false) {
  let s = 0;
  for (const p of path) {
    if (p.op < 0.02) continue;
    for (const q of rects) {
      if (hard && !q.hard) continue;
      const ox = Math.min(p.x + half, q.r) - Math.max(p.x - half, q.l), oy = Math.min(p.y + half, q.b) - Math.max(p.y - half, q.t);
      if (ox > 0 && oy > 0) s += ox * oy * (q.k || 1) * p.op;
    }
  }
  return s;
}
// The flight: the widest and highest that the screen and the strip (o.line)
// allow, then lower and shorter ones; the first that passes over none of
// o.rects, else the one that passes over least of them (path.cost), never one
// over a hard rect (a figure). o.strict: open air or null. null too when no
// flight fits under the strip and on the screen. A wind towards the valley
// shortens the glide so that it ends on the screen.
function chooseFlight(p0, v, o) {
  const edge = v > 0 ? o.vw - 14 - p0.x : p0.x - 14, bend = o.bend || 0;
  const len = Math.min(420, edge) * (o.reach || 1);
  const high = Math.min(78, (p0.y - o.line - HALF) / 0.9);
  const rects = o.rects || [];
  let best = null;
  for (const h of [1, 0.75, 0.55, 0.4]) for (const l of [1, 0.75, 0.55]) {
    let L = len * l;
    if (v > 0 && L + Math.min(bend, L * 0.6) > edge) L = Math.max(edge - bend, edge / 1.6);
    if (high * h < 18 || L < 70) continue;
    const path = flight(p0, v, L, high * h, bend);
    path.forEach((p) => { p.x = Math.max(14, Math.min(o.vw - 14, p.x)); });
    if (covered(path, rects, HALF, true) > 0) continue;
    path.cost = covered(path, rects);
    if (path.cost === 0) return path;
    if (!best || path.cost < best.cost) best = path;
  }
  return o.strict ? null : best;
}

// ---- the stage
const FADE = 2000;
function steady(box) { for (const g of box.el.querySelectorAll(".ember-g .glow")) { g.style.animation = "none"; g.style.opacity = "0.82"; } }
// The stone at the valley end of the fire's box, the rod left leaning there.
function stoneHtml(S, D, v, w, h) {
  const x = v > 0 ? w / 2 + STONE_AT : w / 2 - STONE_AT - S.stone.w;
  let html = frameHtml(S.stone, (v > 0 ? 0 : 1) + (D.snow ? 2 : 0), x, h - S.stone.h - 1, { attrs: 'data-sw="stone"' });
  if (D.rod) html += frameHtml(S.rod_lean, 0, v > 0 ? x - 4 : x + S.stone.w - S.rod_lean.w + 4, h - S.rod_lean.h - 1, { flip: v < 0, attrs: 'data-sw="rod"' });
  return html;
}
// The stone and the rod as one layer of the fire's box.
const moreHtml = (S, D, v, w, h) => `<div data-sw="more" style="position:absolute;inset:0">${stoneHtml(S, D, v, w, h)}</div>`;
const lastOf = (el, sel) => { const all = el ? el.querySelectorAll(sel) : []; return all.length ? all[all.length - 1] : null; };
// A layer to new html by fades, never a cut. together: the old one fades
// out while the new one comes in (a glow: never brighter in between); else
// the new one comes in over the old first (what both show stays whole).
function fadeTo(run, old, html, together = false, op = 1) {
  old.insertAdjacentHTML("afterend", html);
  const nu = old.nextElementSibling, o = { duration: FADE, easing: "ease-in-out", fill: "forwards" };
  const out = () => run.fx(old, [{ opacity: op }, { opacity: 0 }], o).finished;
  const inn = run.fx(nu, [{ opacity: 0 }, { opacity: op }], o).finished;
  const gone = () => old.remove();
  return (together ? Promise.all([inn, out()]) : inn.then(out)).then(gone, gone);
}
// The card fire's size, glow, snow on the stone and the rod to the plan's,
// by fades (the frame itself goes by emberSet). A redraw shows the new.
function fireData(X, d, patch) {
  const { run, S } = X, was = { ...d.data }, b = firstBox(d), e = d.ember;
  Object.assign(d.data, patch);
  const same = (k) => !(k in patch) || was[k] === patch[k];
  if (!b || DECOR.state !== "shown") { if (!["scale", "glow", "snow", "rod"].every(same)) DECOR.redraw(d); return; }
  const fades = [], w = b.el.querySelector(".ember-w"), g = lastOf(b.el, ".ember-g .glow"), m = lastOf(b.el, '[data-sw="more"]');
  if (!same("scale") && w) fades.push(run.fx(w, [{ transform: `scale(${was.scale})` }, { transform: `scale(${d.data.scale})` }], { duration: FADE, easing: "ease-in-out", fill: "forwards" }).finished);
  if (!same("glow") && g) {
    const [gx, gy] = [S.fire.w / 2, S.fire.h - 14];
    fades.push(fadeTo(run, g, steadyGlowHtml(d.data.glow, gx, gy, { opacity: 0.82 }), true, 0.82));
  }
  if ((!same("snow") || !same("rod")) && m) fades.push(fadeTo(run, m, moreHtml(S, d.data, valleyOf(b.x, b.w, innerWidth), b.w, b.h)));
  if (fades.length && !e.fading) { const end = () => { e.fading = null; }; e.fading = Promise.all(fades).then(end, end); }
}
function layStage(X, card) {
  const { run, p, S, D, W } = X;
  const data = { snow: p.snow, rod: p.scene === "waiting" && !!D.st.rod };
  if (!propLive(W.fire)) {
    W.fire = emberFire(run, card, {
      id: "fire", sprite: S.fire, frames: FIRE_STATES, lit: FIRE, state: p.fire, w: BOX_W, h: 72, at: AT, scale: p.scale,
      glow: p.glow, glowMax: 92, glowAt: [S.fire.w / 2, S.fire.h - 14], smokeAt: [S.fire.w / 2, 8], data,
      more: (box) => moreHtml(S, box.data, valleyOf(box.x, box.w, innerWidth), box.w, box.h),
      grow: (b) => fadeIn(b, 1200), leave: fadeOut, drawn: steady,
    });
  } else {
    fireData(X, W.fire, { ...data, scale: p.scale, glow: p.glow });
    emberSet(run, W.fire, p.fire, 2500);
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
      // well below the clearing's top, out of the disc's way
      pick: (cards) => cards.filter((c) => c.el !== box.card.el && c.top > top + 40).slice(0, 1),
      draw: (b) => { b.el.innerHTML = frameHtml(S.village, b.data.f, 0, 0); },
      grow: fadeIn, leave: fadeOut,
    });
  } else fadeFrame(run, W.village, f, FADE);
}
// Without a clearing card: the same things along the bottom of the screen.
function fixedAt(run) {
  const vw = innerWidth, floor = keepClear(run.owner).floor;
  const ground = Math.round(Math.min(innerHeight - 6, floor));
  const x = Math.round(vw < 600 ? Math.max(0, Math.min(8, vw - BOX_W)) : vw * 0.25);
  return { x, w: BOX_W, y: ground, v: valleyOf(x, BOX_W, vw) };
}
// Its glow and its picture (fire, stone, rod) are layers that change by
// fades; a new place (a resize) fades the whole stage over.
function layFixed(X) {
  const { run, p, S, D, W } = X, f = fixedAt(run), { x, v } = f, ground = f.y, h = 72;
  const rodUp = p.scene === "waiting" && !!D.st.rod, lit = p.fire !== "laid" && p.fire !== "snowy", glow = lit ? p.glow : 0;
  const place = [x, ground, v].join(), gk = [glow, p.scale].join(), pk = [p.fire, p.snow, rodUp, p.scale].join();
  const glowL = () => `<div data-sw="glow" style="position:absolute;inset:0">${glow ? steadyGlowHtml(Math.round(glow * p.scale), BOX_W / 2, h - 14 * p.scale, { opacity: 0.8 }) : ""}</div>`;
  const picL = () => `<div data-sw="pic" style="position:absolute;inset:0"><div style="position:absolute;left:${BOX_W / 2 - S.fire.w / 2}px;top:${h - S.fire.h}px;width:${S.fire.w}px;height:${S.fire.h}px;transform-origin:50% 100%;transform:scale(${p.scale})">`
    + `${frameHtml(S.fire, FIRE_STATES[p.fire], 0, 0, { attrs: `data-sw="fire" data-state="${p.fire}"` })}</div>${stoneHtml(S, { snow: p.snow, rod: rodUp }, v, BOX_W, h)}</div>`;
  if (!W.fixed || !W.fixed.isConnected || W.fixedAt !== place) {
    const el = document.createElement("div");
    el.dataset.sfFixed = "";
    el.dataset.sw = "clearing";
    el.style.cssText = `position:absolute;left:0;top:0;width:${BOX_W}px;height:${h}px;transform:translate(${x}px,${ground - h}px)`;
    el.innerHTML = glowL() + picL();
    run.stage.appendChild(el);
    const old = W.fixed;
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 1200, fill: "both" });
    if (old && old.isConnected) run.fx(old, [{ opacity: 1 }, { opacity: 0 }], { duration: 1200, fill: "forwards" }).finished.then(() => old.remove(), () => old.remove());
    Object.assign(W, { fixed: el, fixedAt: place, fixedG: gk, fixedP: pk });
  } else {
    if (W.fixedG !== gk) fadeTo(run, lastOf(W.fixed, '[data-sw="glow"]'), glowL(), true);
    if (W.fixedP !== pk) fadeTo(run, lastOf(W.fixed, '[data-sw="pic"]'), picL());
    Object.assign(W, { fixedG: gk, fixedP: pk });
  }
  return f;
}

// ---- open air
// What the disc must never pass over, viewport px: every card but the
// clearing's own (own: its card, from the side and above it), what is drawn
// above each card (text, icons, controls, pictures, card edges; a band not
// measured counts whole), the other decorations, the figures and the strip.
function airRects(run, cards, own, skip) {
  const out = [];
  for (const c of cards) {
    if (!own || c.el !== own.el) out.push({ l: c.left, t: c.top, r: c.left + c.width, b: c.top + c.height });
    if (!Array.isArray(c.ink)) { out.push({ l: c.left - 48, t: c.top - 128, r: c.left + c.width + 48, b: c.top }); continue; }
    for (const q of c.ink) if (!(own && q.t >= own.top - 4 && q.b <= own.top + 4 && q.r > own.left && q.l < own.left + own.width)) out.push(q);
  }
  for (const d of DECOR.list || []) if (!d.dead && !d.weather && !d.under && !d.all && d !== skip) for (const b of d.boxes.values()) out.push({ l: b.x, t: b.y, r: b.x + b.w, b: b.y + b.h, k: 4 });
  for (const a of run.stage.querySelectorAll("[data-sf-actor]")) { const r = a.getBoundingClientRect(); if (r.width) out.push({ l: r.left, t: r.top, r: r.right, b: r.bottom, hard: true }); }
  return out;
}
// The flight from a stone whose fire's box stands at x on a card top (or
// the ground) at y: through open air only when strict, else the least bad.
function airFrom(run, p, x, y, rects, strict = false) {
  const v = valleyOf(x, BOX_W, innerWidth);
  return chooseFlight({ x: x + BOX_W / 2 + v * PLACE.launch, y: y - LIFT }, v, { vw: innerWidth, line: keepClear(run.owner).y, reach: p.reach, bend: p.bend, rects, strict });
}
// Where the fire's box asks to stand on card c (as the core places a box
// that covers nothing: it does not slide then).
const AT = 0.2;
const boxX = (c) => Math.min(c.left + c.width - 6 - BOX_W, Math.max(c.left + 6, c.left + c.width * AT - BOX_W / 2));
// The clearing, kept for the date (D.el: a card, or "ground" for the bottom
// of the screen): a wide card where the box covers nothing and the disc has
// open air (pickCard's order); else the bottom of the screen when it is
// open there; else the best wide card, where the disc takes the flight that
// passes over least. → a card, or null for the bottom of the screen.
function clearing(run, D, p) {
  const all = DECOR.forPass(run.owner).filter((c) => c.width >= BOX_W + 8 && c.room >= 92);
  if (D.el === "ground") return null;
  const kept = D.el && all.find((c) => c.el === D.el);
  if (kept) return kept;
  const cards = perches(run.owner, true);
  const air = all.filter((c) => inkCost(c, boxX(c), BOX_W, 69) === 0 && airFrom(run, p, boxX(c), c.top, airRects(run, cards, c), true));
  const pick = (list) => pickCard(upperCards(list, BOX_W + 8), BOX_W + 8, { room: 96, tall: 80, own: ownCard(run) }) || pickCard(list, BOX_W + 8, { own: ownCard(run) }) || list[0] || null;
  let card = pick(air);
  if (!card) {
    const f = fixedAt(run), rects = airRects(run, cards, null);
    const stage = { l: f.x - 8, t: f.y - 72, r: f.x + BOX_W + 8, b: f.y }, free = rects.every((q) => !(q.l < stage.r && q.r > stage.l && q.t < stage.b && q.b > stage.t));
    const open = !cards.length || (free && !!airFrom(run, p, f.x, f.y, rects, true));
    card = open ? null : pick(all);
  }
  D.el = card ? card.el : "ground";
  return card;
}

// ---- the disc
const discUp = (run) => !!run.stage.querySelector('[data-sw="disc"]');
// The flight from this clearing now, the least bad, or null (no room).
function flightFor(X) {
  const { run, p, W } = X, cards = perches(run.owner, true), own = X.box ? cards.find((c) => c.el === X.box.card.el) || X.box.card : null;
  return airFrom(run, p, X.mid - BOX_W / 2, X.y, airRects(run, cards, own, W.fire));
}
// The disc on the struck rod, as drawn now: its middle on screen, or null.
// (art: the small disc's 6 px at 8, 2 of the 14 × 8 rod, 2 px to an art px)
function rodDisc(a) {
  const img = a && a.el.querySelector('img[data-look="rod"]');
  if (!img) return null;
  const r = img.getBoundingClientRect(), right = !/scaleX\(-1\)/.test(a.el.fl.style.transform);
  if (!r.width) return null;
  return { x: right ? r.left + 22 : r.right - 22, y: r.top + 10 };
}
// The flying disc starts as the disc on the rod (12 of its 16 px), and its
// halo comes up over the first moments of the glide; nothing is lit at once.
const DISC_K = 0.75, HALO_IN = 1500;
// One disc off the stone along path, dimming all the way, gone in mid-air;
// on a halt it fades out where it is. from: the disc on the rod it takes
// over from (the path is moved to start there).
async function launch(X, path, from) {
  const { C, run, S } = X;
  if (discUp(run)) return false;
  if (from) { const dx = from.x - path[0].x, dy = from.y - path[0].y; path = path.map((q) => ({ ...q, x: q.x + dx, y: q.y + dy })); }
  const el = document.createElement("div"), size = S.disc.w;
  el.dataset.sw = "disc";
  el.dataset[X.box ? "sfTied" : "sfFixed"] = "";
  el.style.cssText = `position:absolute;left:0;top:0;width:${size}px;height:${size}px`;
  el.innerHTML = `<div data-sw="halo" style="position:absolute;left:${size / 2 - 18}px;top:${size / 2 - 18}px;width:36px;height:36px;border-radius:50%;opacity:0;background:radial-gradient(circle,rgba(255,190,80,.75) 0,rgba(255,140,40,.4) 40%,rgba(60,30,10,.16) 58%,rgba(60,30,10,0) 72%)"></div>${frameHtml(S.disc, 0, 0, 0)}`;
  const kf = path.map((q) => ({ transform: `translate(${Math.round(q.x - size / 2)}px,${Math.round(q.y - size / 2)}px) scale(${(q.k * DISC_K).toFixed(3)})`, opacity: q.op }));
  Object.assign(el.style, kf[0]);
  run.stage.appendChild(el);
  run.fx(el.firstElementChild, [{ opacity: 0 }, { opacity: 1 }], { duration: HALO_IN, easing: "ease-in", fill: "forwards" });
  let ok = false;
  try { return (ok = await C.move(el, kf, 6000)); } finally {
    const op = ok ? 0 : +getComputedStyle(el).opacity || 0;
    if (op > 0.01) await run.fx(el, [{ opacity: op }, { opacity: 0 }], { duration: 400, fill: "forwards" }).finished.catch(() => {});
    el.remove();
  }
}

// ---- the people
function figure(X, who, name = who) {
  const { C, S, run, look } = X, kid = PEOPLE[who].kind === "child";
  // the thrower's hand is for the rod; the watcher keeps his umbrella
  const lk = who === "thrower" && name !== "watcher" && look.acc === "umbrella" ? { ...look, acc: null } : look;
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
const dropRods = (a) => { for (const img of a.el.querySelectorAll('img[data-look="rod"]')) img.remove(); };
const wearRod = (X, a, kind) => { const r = RODS[kind]; return X.run.wear(a.el, X.S[`rod_${kind}`], HAND_AT[0] - (r.hand[0] + 1) * 2, HAND_AT[1] - (r.hand[1] + 1) * 2, "rod"); };
function hold(X, a, kind) {
  dropRods(a);
  return wearRod(X, a, kind);
}
// The disc on the rod takes its glow, or is cold wood again: the other rod
// (the same outline at the same place) comes up over the one in the hand,
// which goes only then.
const HEAT = 2400;
function heat(X, a, kind = "hot") {
  const old = [...a.el.querySelectorAll('img[data-look="rod"]')], img = wearRod(X, a, kind);
  if (kind === "hot") img.dataset.sw = "hot";
  img.style.opacity = "0";
  const gone = () => old.forEach((o) => o.remove());
  return X.run.fx(img, [{ opacity: 0 }, { opacity: 1 }], { duration: HEAT, easing: "ease-in-out", fill: "forwards" }).finished.then(() => { gone(); return true; }, () => { gone(); return false; });
}
// A rod put away by a fade, never a glowing disc taken away at once.
function putAway(X, a) {
  for (const img of a.el.querySelectorAll('img[data-look="rod"]')) {
    img.dataset.look = "away";
    delete img.dataset.sw;
    const gone = () => img.remove();
    X.run.fx(img, [{ opacity: +getComputedStyle(img).opacity || 1 }, { opacity: 0 }], { duration: 1200, fill: "forwards" }).finished.then(gone, gone);
  }
}
// The rod circling the hand: one rig turned through the run.
function whirl(X, a) {
  const { run, C, S } = X, r = RODS.whirl, rig = document.createElement("div");
  dropRods(a);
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
    putAway(X, a);
    diaryMark(D, "rod");
    if (X.box) fireData(X, X.W.fire, { rod: true });
    else layFixed(X);
    // the hand stays at the stone while its rod fades into the leaning one
    await $(C.hold([[a, REACH, v]], 1200));
  }
  await $(C.hold([[a, LOOK, v]], 2600));
  await $(C.hold([[a, SIT, v]], 6000));
  await $(hopAway(X, a));
}
// Both push their discs into the embers, then the thrower takes his to the
// stone. In the evening the heater readies the next while it flies.
async function throwing(X) {
  const { C, p, v, at, W } = X, evening = p.scene === "throwing";
  W.n = (W.n || 0) + 1;
  const turn = (W.n - 1) % p.every === 0;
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
  heat(X, t);
  await $(heat(X, h));
  await $(C.wait(evening ? 600 : 1600));
  // a disc flies only through open air from this clearing
  const path = turn ? flightFor(X) : null;
  if (path) {
    hold(X, t, "carry");
    await $(walk(X, t, at(PLACE.strike)));
    C.pose(t, UP, v);
    await $(whirl(X, t));
    hold(X, t, "strike");
    C.pose(t, REACH, v);
    await $(C.wait(300));
    const from = rodDisc(t);
    hold(X, t, "spent");
    C.pose(h, p.warm && !evening ? WARM : STAND, v);
    if (!evening) putAway(X, h);
    const gone = launch(X, path, from);
    await $(C.wait(1200));
    putAway(X, t);
    C.pose(t, LOOK, v);
    if (evening) { C.pose(h, REACH, v); heat(X, h, "cold"); }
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
  const D = diaryOf(run, "swDate", { el: null }), now = Date.now(), p = plan(ctx, D.st, now);
  if (p.scene === "throwing" && D.st.eve == null) diaryMark(D, "eve", now); // the evening, seen as it starts
  const X = { run, ctx, p, D, W, S: sprites(), look: LOOKS.of(ctx) };
  const card = clearing(run, D, p);
  if (card && layStage(X, card)) {
    if (W.fixed) { const old = W.fixed; W.fixed = null; run.fx(old, [{ opacity: 1 }, { opacity: 0 }], { duration: 1200, fill: "forwards" }).finished.then(() => old.remove(), () => old.remove()); }
    const b = firstBox(W.fire), c = b.card;
    X.box = { x: b.x, w: b.w, card: c };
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
  version: 2,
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
    ART, PEOPLE, RODS, STONE, FIRE, FIRE_STATES, SCENES, SCENE_OF, PLACE, BOX_W, STONE_AT, EMBERS_AFTER, HALF, LIFT,
    REACH, STAND, UP, LOOK, SIT, WARM, plan, flight, chooseFlight, covered, valleyOf,
  },
});
} // end of the show's own code
}

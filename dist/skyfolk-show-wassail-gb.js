// Skyfolk 0.3.4, show file "wassail-gb": built from src/seasons/wassail-gb.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "wassail-gb";
export const helpers = ["diary","props","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, blankFirst, cast, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, firstBox, frameHtml, grid, hopOut, keepChoice, lazyArt, out, ownCard, pen, pickCard, propLive, px, snowTop, sway, windOf } = K;
{ // the show's own code
// wassail-gb: Wassailing (Somerset and Devon, 17 January, Old Twelfth Night; one day: villagers walk into the orchard at dusk, and in the evening gather round the biggest bare apple tree, sing, bang pots and pans and hang toast in its branches)
//
// One big apple tree stands on a card for the window, with a robin on a low
// limb, and up to two small bare trees on other cards. Each sequence is one
// scene for the time of day: the villagers come onto the tree's card from
// its two ends, stand beside the tree (never in front of it), and leave the
// way they came. A slice of toast hung in the evening stays on the tree for
// that date (the date's diary). Without a card to stand on, the whole scene
// is along the bottom of the screen. The research says nothing about the
// weather: what each weather changes is the show's own.

// ---- the parts: the one place for their lengths and phases
const WA_PARTS = { lead: { days: 0 }, day: { phases: ["dusk", "night"] }, after: { days: 0 } };

// ---- art
const WA_PAL = {
  ...PAL,
  B: "#8a5a34", L: "#c0905e", D: "#62402a", f: "#dbeaf8", // bark, its lit edge, its shade, rime
  R: "#b5452e", T: "#2f7f78", M: "#c99a2e", P: "#7a4f8c", J: "#4a5570", H: "#3d6aa8", G: "#c8463a", // coats, legs, knit hats
  S: "#c9d1d8", Q: "#9aa4b0", m: "#8a93a8", // steel, its shade, the sound mark
  C: "#8b4a1e", g: "#e8a94c", O: "#e8672c", // crust, toast, the robin's breast
};

// A person facing right on a 16 × 19 grid (the child: 12 × 14).
// o: coat, hat; item ("pan" | "lids" | "toast" | "none" | "song" | "kid"); pose
// ("stand" | "jump" | "raise" | "strike" | "reach" | "rub"); legs [a, b].
// Only free hands are rubbed: whoever carries something keeps it in that
// frame and simply stands.
const FREE_HANDS = ["song", "none"];
function person(o) {
  const kid = o.item === "kid", g = grid(kid ? 12 : 16, kid ? 14 : 19), [p, h, v] = pen(g);
  const pose = o.pose === "rub" && !FREE_HANDS.includes(o.item) ? "stand" : o.pose || "stand";
  const top = kid ? 1 : 2, face = kid ? 3 : 4, coat = top + face + 1, hem = coat + (kid ? 3 : 5), foot = kid ? 13 : 18;
  h(3, 6, top - 1, o.hat); h(2, 7, top, o.hat); p(4, top - 2 < 0 ? 0 : top - 2, "n");
  for (let y = top + 1; y <= top + face; y++) h(2, 7, y, "s");
  v(2, top + 1, top + 2, "a");
  const eye = top + (kid ? 1 : 2);
  p(6, eye, "k");
  if (pose === "reach" && o.item === "song") p(7, eye + 1, "k");
  if ((pose === "strike" || pose === "raise") && o.item === "song") p(7, eye + 2, "k");
  for (let y = coat; y <= hem; y++) { h(2, 7, y, o.coat); p(2, y, "k"); }
  h(2, 7, coat, "w"); p(2, coat + 1, "w"); // the scarf
  const [a, b] = o.legs || [0, 0];
  if (pose === "jump") { h(3, 6, hem + 1, "J"); h(2, 3, hem + 2, "J"); h(6, 7, hem + 2, "J"); h(1, 3, hem + 3, "k"); h(6, 8, hem + 3, "k"); }
  else {
    for (let y = hem + 1; y < foot; y++) { const t = (y - hem - 1) / Math.max(1, foot - hem - 2); h(3 + Math.round(a * t), 4 + Math.round(a * t), y, "J"); h(5 + Math.round(b * t), 6 + Math.round(b * t), y, "J"); }
    h(3 + a, 4 + a, foot, "k"); h(5 + b, 7 + b, foot, "k");
  }
  const y = coat + 1; // the shoulder
  const arm = (pts) => pts.forEach(([x, yy], i) => p(x, yy, i === pts.length - 1 ? "s" : o.coat));
  if (kid) {
    const up = pose === "raise" ? -2 : pose === "strike" ? 1 : 0;
    arm([[6, y], [7, y + 1], [8, y + 1]]);
    h(8, 10, y + 2, "Q"); h(8, 10, y + 3, "S"); p(7, y + 2, "k");
    v(9, y + up - 1, y + up + 1, "l");
    if (pose === "strike") { p(11, y, "m"); p(11, y + 3, "m"); }
    return g.map((r) => r.join(""));
  }
  if (pose === "rub") { arm([[7, y], [8, y + 1], [9, y + 1], [10, y]]); p(11, y, "s"); return g.map((r) => r.join("")); }
  if (o.item === "pan") {
    arm([[6, y + 1], [8, y + 3], [9, y + 3]]);
    h(8, 9, y + 3, "k"); h(10, 13, y + 2, "Q"); h(10, 13, y + 3, "S"); h(10, 13, y + 4, "Q");
    const [hx, hy] = pose === "raise" || pose === "reach" ? [10, y - 3] : pose === "strike" ? [11, y] : [10, y - 1];
    arm([[7, y], [8, y], [hx - 1, hy + 1], [hx, hy + 1]]);
    v(hx + 1, hy - 1, hy + 1, "l"); h(hx, hx + 2, hy - 2, "l");
    if (pose === "strike") { p(14, y - 1, "m"); p(15, y - 2, "m"); p(15, y + 1, "m"); }
  } else if (o.item === "lids") {
    const lid = (cy) => { h(10, 13, cy, "S"); h(9, 14, cy + 1, "Q"); p(11, cy - 1, "k"); };
    const apart = pose === "raise" || pose === "reach", hit = pose === "strike";
    arm([[7, y], [8, y], [9, apart ? y - 2 : y]]);
    arm([[6, y + 1], [8, y + 3], [9, apart ? y + 4 : y + 2]]);
    if (apart) { lid(y - 3); lid(y + 4); } else if (hit) { lid(y); h(9, 14, y + 2, "Q"); h(10, 13, y + 3, "S"); p(11, y + 4, "k"); p(15, y - 2, "m"); p(15, y + 4, "m"); } else { lid(y - 1); lid(y + 3); }
  } else if (o.item === "toast" || o.item === "none") {
    const [hx, hy] = pose === "reach" ? [13, y - 3] : [11, y + 1];
    if (pose === "reach") arm([[7, y], [9, y - 1], [11, y - 2], [hx, hy]]); else arm([[7, y], [8, y + 1], [9, y + 1], [10, hy]]);
    if (o.item === "toast") { h(hx, hx + 2, hy - 2, "C"); h(hx, hx + 2, hy - 1, "g"); h(hx, hx + 2, hy, "g"); h(hx, hx + 2, hy + 1, "C"); p(hx, hy, "s"); }
  } else { // the singer: hands together, a small note when the head goes back
    arm([[7, y], [8, y + 1], [9, y + 2]]);
    if (pose === "reach") { v(13, y - 5, y - 3, "H"); p(12, y - 3, "H"); p(14, y - 5, "H"); }
  }
  return g.map((r) => r.join(""));
}
// frames: 0–3 walk, 4 jump, 5 stand, 6 raise, 7 strike, 8 reach, 9 rub
const POSE = { jump: 4, stand: 5, raise: 6, strike: 7, reach: 8, rub: 9 };
const walkers = (o) => [[-1, 1], [0, 0], [1, -1], [0, 0]].map((legs) => person({ ...o, legs }))
  .concat(["jump", "stand", "raise", "strike", "reach", "rub"].map((pose) => person({ ...o, pose })));
const PEOPLE = {
  bearer: walkers({ item: "toast", coat: "R", hat: "H" }),
  bearerBare: walkers({ item: "none", coat: "R", hat: "H" }),
  panner: walkers({ item: "pan", coat: "T", hat: "G" }),
  lidder: walkers({ item: "lids", coat: "M", hat: "P" }),
  singer: walkers({ item: "song", coat: "P", hat: "M" }),
  child: walkers({ item: "kid", coat: "G", hat: "T" }),
};

// A bare apple tree: short thick trunk, a low wide crown of crooked limbs.
// Limbs are [thickness, points…] on a w × h grid.
function treeRows(w, h, limbs) {
  const g = grid(w, h), [p] = pen(g);
  for (const [t, ...pts] of limbs) for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let k = 0; k <= n; k++) {
      const x = Math.round(x0 + ((x1 - x0) * k) / n), y = Math.round(y0 + ((y1 - y0) * k) / n);
      for (let j = 0; j < t; j++) {
        if (t > 3) p(x + j - (t >> 1), y, j === 0 ? "L" : j === t - 1 ? "D" : "B");
        else p(x, y + j, j === 0 ? (t > 1 ? "L" : "B") : j === t - 1 ? "D" : "B");
      }
    }
  }
  return g.map((r) => r.join(""));
}
const BIG = treeRows(38, 29, [
  [6, [19, 28], [19, 21], [18, 17]],
  [2, [16, 20], [9, 15], [5, 14], [0, 13]], [2, [21, 20], [28, 15], [32, 14], [37, 13]],
  [2, [17, 18], [13, 13], [10, 8], [5, 5]], [2, [19, 17], [18, 11], [20, 6], [18, 1]], [2, [20, 18], [25, 13], [28, 7], [33, 4]],
  [1, [10, 8], [11, 3]], [1, [13, 13], [6, 10], [1, 7]], [1, [9, 15], [4, 18]], [1, [18, 11], [14, 6], [15, 2]],
  [1, [20, 6], [24, 2]], [1, [28, 7], [27, 2]], [1, [25, 13], [32, 9], [36, 8]], [1, [28, 15], [33, 19]], [1, [5, 5], [2, 2]], [1, [33, 4], [36, 1]],
]).map((r, y) => (y === 28 ? r.slice(0, 14) + "DBBLBBBBDD" + r.slice(24) : r));
const SMALL = treeRows(20, 18, [
  [4, [10, 17], [10, 12]], [2, [9, 12], [4, 9], [0, 8]], [2, [11, 12], [15, 9], [19, 8]],
  [1, [9, 11], [6, 5], [3, 2]], [1, [10, 11], [10, 5], [11, 0]], [1, [11, 11], [14, 5], [17, 2]], [1, [6, 5], [7, 1]], [1, [14, 5], [13, 2]],
]);
// 0 bare, 1 rimed, 2 snowed: the top pixel of every run turns pale
const coated = (rows, ch, every) => rows.map((r, y) => [...r].map((c, x) => (c !== "." && (!y || rows[y - 1][x] === ".") && (x + y) % every === 0 ? ch : c)).join(""));
const TREE_FRAMES = [BIG, coated(BIG, "f", 2), coated(BIG, "n", 1)];
const SMALL_FRAMES = [SMALL, coated(SMALL, "f", 2), coated(SMALL, "n", 1)];
// the robin facing left: 0 awake, 1 asleep and fluffed, 2 flat to the limb, 3 head turned
const ROBIN = [
  [".aa....", "akaa...", "yOOaaa.", ".OOaaaa", "..k.k.."],
  [".......", "..aaa..", ".akaaa.", "aOOaaaa", ".OOOaa."],
  [".......", ".......", "akaaa..", "yOOaaaa", ".OOaaa."],
  ["..aa...", "..aaky.", ".OOaaa.", ".OOaaaa", "..k.k.."],
];
const TOAST = [["..G..", "..G..", ".CCC.", "CgggC", "CgggC", "CCCCC"]];

const art = (frames, o) => ({ frames, pal: WA_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, f]) => [k, art(f)])),
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, f]) => [k + "Snow", art(snowTop(f, { rel: true }), { ring: false })])),
  tree: art(TREE_FRAMES), small: art(SMALL_FRAMES), robin: art(ROBIN), toast: art(TOAST),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scene of each time of day (cell: the small hours, dawn, morning,
// afternoon, dusk, the evening). The part plays at dusk and night only, so
// dawn, morning and afternoon have none.
const SCENE_OF = ["quiet", null, null, null, "arrive", "sing"];
// who comes, the one who matters most first (a narrow card keeps the first)
const CAST = {
  quiet: ["bearerBare"],
  arrive: ["bearer", "panner", "lidder", "singer", "child"], sing: ["bearer", "panner", "lidder", "singer", "child"],
};
const SLICES = 3;
const sceneOf = (ctx) => SCENE_OF[cell(ctx)];
// st: what the date has seen ({ toast: [slot, …] })
function plan(ctx, st = {}) {
  const f = ctx.family, scene = sceneOf(ctx), toast = st.toast || [], tie = scene === "sing" && toast.length < SLICES;
  return {
    // with every slice hung, the bearer comes empty-handed and only touches the limb
    scene, cast: !scene ? [] : scene === "sing" && !tie ? CAST.sing.map((k) => (k === "bearer" ? "bearerBare" : k)) : CAST[scene], toast, tie,
    frame: f === "snow" ? 2 : ctx.band === "freezing" ? 1 : 0,
    robin: f === "rain" || WILD(f) ? 2 : scene === "quiet" ? 1 : 0,
    wind: windOf(ctx), rub: ctx.band === "freezing",
  };
}
// The standing places beside a tree box [tx, tx + tw] on a ground from l to
// r: their centres, the nearest first, `TREE_GAP` out from the box and then
// every `STEP`, none reaching past an end.
const HALF = 18, TREE_GAP = 18, STEP = 38, TREE_W = 80, TREE_H = (BIG.length + 2) * 2;
// the narrowest card with a place beside the tree wherever it slides: a side
// shorter than TREE_GAP + HALF means the other is longer
const MIN_W = TREE_W + 2 * (TREE_GAP + HALF);
function spots(l, r, tx, tw = TREE_W) {
  const out = { "-1": [], 1: [] };
  for (let x = tx - TREE_GAP; x - HALF >= l - 0.5 && out[-1].length < 5; x -= STEP) out[-1].push(x);
  for (let x = tx + tw + TREE_GAP; x + HALF <= r + 0.5 && out[1].length < 5; x += STEP) out[1].push(x);
  return out;
}
// Who stands where: side by side in turn, the roomier side first; k counts
// outward from the tree on its side; prefer (-1, 1): the side the first
// one stands on when it has a place there. → [{ kind, side, k, x }]
function places(kinds, sp, prefer = 0) {
  const big = prefer && sp[prefer].length ? prefer : sp[1].length >= sp[-1].length ? 1 : -1;
  const n = { "-1": 0, 1: 0 }, out = [];
  let turn = big;
  for (const kind of kinds) {
    const side = n[turn] < sp[turn].length ? turn : -turn;
    if (n[side] >= sp[side].length) break;
    out.push({ kind, side, k: n[side], x: sp[side][n[side]] });
    n[side]++;
    turn = -turn;
  }
  return out;
}
// The slices' places on the tree box (their top-left): 0 to 2 on the left
// limbs, 3 to 5 the same on the right, each within the reach of the bearer's
// raised hand on that side (the low limb's tip, the limb above it, the one
// further in), none on the trunk.
const SLOT = [[4, 29], [4, 18], [14, 18], [62, 29], [62, 18], [52, 22]];
const sideOf = (s) => (s < 3 ? -1 : 1);
// the next slice: on the bearer's side, the nearest free place first
const slotFor = (side, hung) => [0, 1, 2].map((i) => i + (side < 0 ? 0 : 3)).find((s) => !hung.includes(s));
// the side the slices hang on (the latest one's), 0 with none
const hungSide = (hung) => (hung.length ? sideOf(hung[hung.length - 1]) : 0);
// The robin's limb: across the tree from the bearer, never one with a slice
// on it (0: no robin, both sides have slices).
const robinSide = (side, hung) => (hung.some((s) => sideOf(s) === -side) ? 0 : -side);

// ---- the tree, its robin and its toast
// d: { frame, robin, rside (the robin's limb: -1 left, 1 right, 0 none), toast, wind }
const toastHtml = (S, s) => frameHtml(S.toast, 0, SLOT[s][0], SLOT[s][1], { cls: "wa-toast", attrs: `data-slot="${s}"` });
function treeHtml(S, d) {
  let h = frameHtml(S.tree, d.frame, 0, 0, { cls: "wa-tree" });
  for (const s of d.toast) h += toastHtml(S, s);
  return h + robinHtml(S, d);
}
function drawTree(S, el, d) {
  el.innerHTML = treeHtml(S, d);
  el.dataset.waKey = `${d.frame} ${d.wind}`;
  for (const t of el.querySelectorAll(".wa-toast")) if (d.wind) sway(t, d.wind, { origin: "50% 0" });
}
const robinHtml = (S, d) => (d.rside ? frameHtml(S.robin, d.robin, d.rside < 0 ? 18 : TREE_W - 18 - S.robin.w, 22, { cls: "wa-robin", flip: d.rside < 0 }) : "");
// The same tree with another robin or one more slice: only those change, so
// the hung toast keeps swinging (a new frame or wind draws it all again).
function patchTree(S, el, d) {
  const have = [...el.querySelectorAll(".wa-toast")].map((t) => +t.dataset.slot);
  if (!el.querySelector(".wa-tree") || el.dataset.waKey !== `${d.frame} ${d.wind}` || have.some((s) => !d.toast.includes(s))) return drawTree(S, el, d);
  const robin = el.querySelector(".wa-robin");
  if (robin) robin.remove();
  for (const s of d.toast) if (!have.includes(s)) {
    el.insertAdjacentHTML("beforeend", toastHtml(S, s));
    if (d.wind) sway(el.lastElementChild, d.wind, { origin: "50% 0" });
  }
  el.insertAdjacentHTML("beforeend", robinHtml(S, d));
}
// unit and browser tests place the tree: at (0 left … 1 right), kept there;
// toast: the slices a date starts with (a later evening)
const FORCE = { at: null, toast: null };
function layTree(run, st, S) {
  return run.decorate({
    id: "tree", zone: "centre-top", at: FORCE.at != null ? FORCE.at : 0.5, slide: FORCE.at == null, w: TREE_W, h: S.tree.h, sink: 2, inset: 4, data: { ...st.data },
    pick: (cards) => (st.bottom ? [] : cards.filter((c) => c.el === st.cardEl)),
    draw: (box) => drawTree(S, box.el, box.data), grow: fadeIn, leave: fadeOut,
  });
}
function layOrchard(run, st, S, ctx) {
  const chosen = new Set();
  return run.decorate({
    id: "orchard", zone: "top-right", w: S.small.w, h: S.small.h, sink: 2, inset: 14, data: { frame: plan(ctx).frame },
    pick: (cards) => (st.bottom ? [] : keepChoice(cards.filter((c) => c.el !== st.cardEl && c.width >= 90), chosen, 2)),
    draw: (box) => { box.el.innerHTML = frameHtml(S.small, box.data.frame, 0, 0); }, grow: fadeIn, leave: fadeOut,
  });
}
const treeEl = (st) => st.bottomEl || (propLive(st.tree) && firstBox(st.tree) ? firstBox(st.tree).el : null);
// the tree's picture changes, in place (never a dip: nothing blinks); the
// decoration's data follows, so a redraw after a scroll draws the same
function setTree(run, st, S, change) {
  Object.assign(st.data, change);
  if (propLive(st.tree)) Object.assign(st.tree.data, change);
  const el = treeEl(st);
  if (el) patchTree(S, el, st.data);
}
// No card to stand on: the tree along the bottom of the screen, fixed.
function bottomTree(run, S, st) {
  if (!st.bottomEl) {
    const el = document.createElement("div");
    el.className = "wa-ground";
    el.dataset.sfFixed = "";
    el.style.cssText = `position:absolute;left:calc(50vw - ${TREE_W / 2}px);top:calc(100vh - ${S.tree.h}px);width:${TREE_W}px;height:${S.tree.h}px`;
    run.stage.appendChild(el);
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900 });
    run.atEnd(() => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 900, fill: "forwards" }).finished.catch(() => {}));
    st.bottomEl = el;
  }
  patchTree(S, st.bottomEl, st.data);
}

// ---- the people
// the actors' names (data-sf-actor)
const WHO = {
  bearer: { name: "bearer" }, bearerBare: { name: "villager" }, panner: { name: "panner" },
  lidder: { name: "lidder" }, singer: { name: "singer" }, child: { name: "child" },
};
const PANS = ["panner", "lidder", "child"];
function villager(C, S, run, look, kind, speed) {
  // a free hand holds the umbrella: the bearer's other hand, the empty-handed villager's, the singer's
  const holds = kind === "bearer" || kind === "bearerBare" || kind === "singer";
  return C.actor(S[kind], WHO[kind].name, {
    speed, cycle: look.hurry ? 340 : 480,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: holds ? [1, -20] : null, strips: { snow: S[kind + "Snow"] }, mouth: [5, 13] }),
  });
}
const every = (C, list, ms, ms1 = 420) => $(C.hold(list.map((m) => [m.a, m.frames, -m.side]), ms, ms1));
const posed = (M, f) => M.map((m) => ({ a: m.a, side: m.side, frames: f(m) }));
// cold hands: only free ones are rubbed (the others hold their things and stand)
const RUBS = ["singer", "bearerBare"];
const rubbed = (m) => (RUBS.includes(m.kind) ? [POSE.rub, POSE.stand] : [POSE.stand]);

// The beat of each scene, everyone in place.
const SCENES = {
  quiet: async (X) => { const { C, M } = X; await every(C, posed(M, () => [POSE.stand]), 1400); await every(C, posed(M, rubbed), 2800, 500); return every(C, posed(M, () => [POSE.stand]), 1200); },
  arrive: async (X) => { await song(X, 3500); return bang(X, 1800, 2400); },
  sing: async (X) => {
    const { M } = X;
    await song(X, 3600);
    await bang(X, 2200, 1800);
    const b = M.find((m) => m.kind === "bearer" || m.kind === "bearerBare");
    // the others sing on and hold their pans up while the bearer reaches
    const others = b ? M.filter((m) => m !== b) : [];
    if (b) await Promise.all([reach(X, b), others.length ? song({ ...X, M: others }, 2200) : null]);
    return bang(X, 0, 2600);
  },
};
// the bearer reaches to the limb on its side and, while slices are wanted,
// ties one there
async function reach(X, b) {
  const { C, run, S, st, P } = X;
  const slot = slotFor(b.side, st.data.toast);
  C.pose(b.a, POSE.reach, -b.side);
  setTree(run, st, S, { robin: st.data.robin === 2 ? 2 : 3 });
  await $(C.wait(900));
  if (P.tie && b.kind === "bearer" && slot != null) {
    const toast = [...st.data.toast, slot];
    setTree(run, st, S, { toast });
    diaryMark(st.diary, "toast", toast); // seen: it stays for the date
    C.swap(b.a, S.bearerBare);
    const snow = b.a.el.querySelector('img.st[data-look="snow"]');
    if (snow) snow.src = S.bearerBareSnow.url; // no snow over the empty hand
    const el = treeEl(st), t = el && el.querySelector(`.wa-toast[data-slot="${slot}"]`);
    if (t) run.fx(t, [{ opacity: 0 }, { opacity: 1 }], { duration: 350 });
  }
  await $(C.wait(1300));
  setTree(run, st, S, { robin: P.robin });
  C.pose(b.a, POSE.stand, -b.side);
}
// the singer sings, the others hold their pans up
const song = (X, ms) => every(X.C, posed(X.M, (m) => (m.kind === "singer" ? [POSE.reach, POSE.raise] : PANS.includes(m.kind) ? [POSE.raise] : [POSE.stand])), ms, 600);
// everyone with a pan bangs: in turn for a ms, then together for b
async function bang(X, a, b) {
  const sing = (m) => (m.kind === "singer" ? [POSE.reach, POSE.raise] : [POSE.stand]);
  let i = 0;
  if (a) await every(X.C, posed(X.M, (m) => (PANS.includes(m.kind) ? (i++ % 2 ? [POSE.strike, POSE.raise] : [POSE.raise, POSE.strike]) : sing(m))), a, 360);
  return every(X.C, posed(X.M, (m) => (PANS.includes(m.kind) ? [POSE.raise, POSE.strike] : sing(m))), b, 360);
}

// The tree's card: the one it stands on, else one with room for people
// beside it (MIN_W at the least), or null.
function cardFor(pass, kept, own) {
  const ok = pass.filter((c) => c.r - c.l >= MIN_W);
  const k = ok.find((c) => c.el === kept);
  if (k || !ok.length) return k || null;
  const wide = blankFirst([...ok].sort((a, b) => b.r - b.l - (a.r - a.l)), { w: TREE_W, up: TREE_H - 2 });
  return pickCard(ok, 236, { own, room: 60 }) || pickCard(ok, MIN_W, { own, room: 60 }) || wide[0];
}
// Walks keep one speed at every size (px/s; faster in a hurry): a walker
// comes in from at most IN px out from its place, the card's end or the
// screen's side when that is nearer, and leaves the same way.
const SPEED = 70, IN = 210;
const outFrom = (x, side, end) => x + side * Math.min(Math.abs(end - x), IN);

// ---- one sequence: the villagers come, the scene's beat, they leave
async function show(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx);
  const st = run.wa || (run.wa = { cardEl: null, tree: null, orchard: null, bottom: false, bottomEl: null, data: null, diary: null });
  if (!(await run.settle(1500))) return;
  st.diary = diaryOf(run, "waDate");
  if (FORCE.toast && !st.diary.st.toast) diaryMark(st.diary, "toast", FORCE.toast);
  const P = plan(ctx, st.diary.st);
  if (!P.scene) return run.sleep(1500);
  const pass = DECOR.forPass(run.owner);
  const card = cardFor(pass, st.cardEl, ownCard(run));
  const standing = !!(propLive(st.tree) && firstBox(st.tree));
  st.bottom = !card && !standing;
  if (card) st.cardEl = card.el;
  if (st.bottomEl && !st.bottom) { st.bottomEl.remove(); st.bottomEl = null; }
  const rside = st.data ? st.data.rside : -1;
  st.data = { frame: P.frame, robin: P.robin, rside, toast: P.toast, wind: P.wind };
  if (st.bottom) bottomTree(run, S, st);
  if (!propLive(st.tree)) st.tree = layTree(run, st, S);
  else if (st.bottom || !firstBox(st.tree) || firstBox(st.tree).card.el !== st.cardEl) { Object.assign(st.tree.data, st.data); DECOR.redraw(st.tree); }
  else setTree(run, st, S, st.data);
  if (!propLive(st.orchard)) st.orchard = layOrchard(run, st, S, ctx);
  else { st.orchard.data.frame = P.frame; DECOR.redraw(st.orchard); }
  // where people stand: beside the tree's real box, on the whole card or the
  // whole screen (every card given has a place: MIN_W); the bearer on the
  // side the slices hang on when there is room there
  const box = st.bottom ? { x: innerWidth / 2 - TREE_W / 2, w: TREE_W } : firstBox(st.tree);
  const M = box && (st.bottom || card) ? places(P.cast, spots(st.bottom ? 0 : card.l, st.bottom ? innerWidth : card.r, box.x, box.w), hungSide(P.toast)) : null;
  if (!M || !M.length) return run.sleep(1500);
  // the robin across the tree from the bearer, never beside a slice
  setTree(run, st, S, { rside: robinSide(M[0].side, P.toast) });
  const leg = st.bottom ? { c: null, y: innerHeight - 2 } : { c: card, x0: card.l + HALF, x1: card.r - HALF, y: card.top - (card.cap ? 2 : 0) };
  const g = st.bottom ? null : leg;
  const end = (s) => (st.bottom ? (s < 0 ? -HALF - 2 : innerWidth + HALF + 2) : s < 0 ? leg.x0 : leg.x1);
  for (const m of M) m.out = outFrom(m.x, m.side, end(m.side));
  const speed = SPEED * (look.hurry ? LOOKS.HURRY : 1), FADE = 500;
  const maxK = Math.max(...M.map((m) => m.k));
  await castPass(run, { legs: st.bottom ? null : [leg], stand: POSE.stand }, async (C) => {
    for (const m of M) m.a = villager(C, S, run, look, m.kind, speed);
    // in from the two ends, the one who stands nearest the tree first
    await Promise.all(M.map(async (m) => {
      if (m.k) await $(C.wait(m.k * 850));
      if (!st.bottom) { await $(C.drop(m.a, leg, m.out, -m.side)); return $(C.walk(m.a, g, m.x)); }
      // along the bottom: faded in as it starts, where it starts
      m.a.el.style.opacity = "0";
      C.place(m.a, m.out, leg.y, -m.side);
      return $(Promise.all([C.walk(m.a, g, m.x), C.move(m.a.el, [{ opacity: 0 }, { opacity: 1 }], FADE)]).then((r) => r.every(Boolean)));
    }));
    for (const m of M) C.pose(m.a, POSE.stand, -m.side);
    if (P.rub && P.scene !== "quiet") await every(C, posed(M, rubbed), 1200, 400);
    await SCENES[P.scene]({ run, S, st, P, C, M });
    // out the way they came, the outermost first: off the card's end, or a
    // hop out where the walk ends on the card; faded out along the bottom
    await Promise.all(M.map(async (m) => {
      if (maxK > m.k) await $(C.wait((maxK - m.k) * 850));
      if (st.bottom) {
        const ms = (Math.abs(m.out - m.a.x) / speed) * 1000;
        return $(Promise.all([C.walk(m.a, g, m.out), C.move(m.a.el, [{ opacity: 1 }, { opacity: 0 }], FADE, "linear", Math.max(0, ms - FADE))]).then((r) => r.every(Boolean)));
      }
      await $(C.walk(m.a, g, m.out));
      if (Math.abs(m.out - end(m.side)) < 1) return $(C.exit(m.a, m.side));
      return $(C.move(m.a.el, hopOut(m.a.el), 350, "ease-out"));
    }));
  });
  await run.sleep(1800);
}

defineSeason({
  id: "wassail-gb",
  name: "Wassailing",
  aka: ["Old Twelfth Night", "Orchard wassail"],
  since: "0.3.4",
  cultures: ["uk"],
  date: DATE.fixed(1, 17),
  region: ["Somerset", "Devon"],
  parts: WA_PARTS,
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "dusk" },
    caps: true,
    actor: { name: "the one with the toast", select: '[data-sf-actor="bearer"]' },
    decor: { name: "the apple tree", id: "tree", min: 1 },
  },
  internals: {
    WA_PARTS, PEOPLE, POSE, TREE_FRAMES, SCENE_OF, SCENES, CAST, sceneOf, plan,
    spots, places, slotFor, sideOf, hungSide, robinSide, cardFor, outFrom, HALF, TREE_W, TREE_GAP, MIN_W, IN, SLOT, FORCE,
  },
});
} // end of the show's own code
}

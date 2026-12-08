// Skyfolk 0.3.0, show file "driekoningen-nl": built from src/seasons/driekoningen-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "driekoningen-nl";
export const helpers = ["doors","route","spots"];
export default function (K) {
"use strict";
const { $, DATE, DAY, DECOR, DOOR_PAL, LOOKS, PAL, STOP, WILD, byTop, cardSpots, castPass, cell, defineSeason, doorStop, doorWaves, evening, firstBox, follow, frameHtml, glowHtml, grid, groupPass, houseFront, keepChoice, lampsLit, lazyArt, legDir, legOnCard, line, lineAt, onActor, onCardEl, out, pen, rise, route, routeVia, safe, setDecor, setFrame, snowTop, spotFrame, upperCards, wearFrame } = K;
{ // the show's own code
// driekoningen-nl: Driekoningen zingen, 6 Jan in Noord-Brabant (before dawn and at dawn a child tries on a paper crown at the table where the crowns lie ready; in the morning the three children take the star on its pole, the rommelpot and the collecting tin; from the end of the afternoon, at dusk and in the evening they sing from door to door behind the star and are given a sweet or a coin; in the evening they also sing before a jury, get an egg cake each and one bites on the bean and wins)
//
// On 6 January, in and around Tilburg, small groups of children dress up
// as the three kings in paper crowns and cloaks and go from door to door
// singing for sweets or a little money, with a collecting tin. A star on a
// pole goes in front and one child rubs a stick through a rommelpot, a
// friction drum. In the evening groups sing before a jury in community
// centres, where egg cakes are handed out; whoever bites on the bean baked
// into one wins an extra prize.
//
// The show: three children in home-made paper crowns and plain cloaks over
// their winter coats, their faces drawn like every other figure. The
// morning's getting ready is the show's own. The rounds use the shared
// house fronts (cardSpots, houseFront, doorStop) and a route through them
// (groupPass); the hall is a jury table on a card with a plate of egg
// cakes. The song is drawn as notes, the rommelpot's growl as small wavy
// marks, the bean and the prize as small pictures. No text.

// ---- art
const DK_PAL = {
  ...PAL,
  h: "#a95a3f", H: "#86432f", // brick and its shade
  X: "#3b3f48", x: "#575c66", // dark roof tiles
  t: "#9a9ea6", // the stone step
  c: "#2f2a3a", // the coats under the cloaks
  j: "#d69b2a", // the crown's fold
  m: "#c9852f", M: "#9a5f22", // egg cake and its rim
  p: "#d8c9a0", // the bean
  z: "#c9ccd1", // tin
  i: "#7c4a2c", I: "#ab6c46", // the pot's fired clay
  f: "#2f6b3a", F: "#4f8f4a", // the green cloak
  q: "#6a3d8a", // the prize's paper
  J: "#ffe2a0", // the lit pane
};
const DOORS = Object.keys(DOOR_PAL);

// The children, 12 × 15, facing right: rows 0-2 are left free for the
// crown (worn), hair, the face (skin and one eye, the project's one face),
// a short cloak over a dark coat, boots: 12 rows from hair to boots, a head
// shorter than the grown-up in a doorway (13 rows, on the step). Frames: walk 0-3, jump 4, slip 5,
// stand 6, sing 7, cheer 8, reach 9, bite 10.
const FR = { stand: 6, sing: 7, cheer: 8, reach: 9, bite: 10 };
const ARMS = {
  hold: [[8, 9], [9, 10], [10, 10, "s"]],
  cheer: [[9, 8], [10, 7], [10, 6, "s"], [2, 8], [1, 7], [1, 6, "s"]],
  reach: [[9, 9], [10, 8], [11, 7, "s"]],
  bite: [[9, 9], [9, 8], [8, 7, "s"]],
  slip: [[9, 9], [10, 9], [11, 9, "s"], [2, 9], [1, 9], [0, 9, "s"]],
};
const LEGS = [
  ["...LL..LL...", "..LL....LL..", ".BBB....BBB."], ["....LLLL....", "....LLLL....", "....BBBBB..."],
  ["...LL..LL...", "...LL...LL..", "..BBB...BBB."], ["....LLLL....", "....LL.LL...", "....BBBBB..."],
  ["...LL.LL....", "..LL....LL..", "..BB.....BB."], [".LL......LL.", "LL........LL", "BB........BB"],
  ["...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
];
// Each child: hair (A), cloak (C, its fold K); the face is the same for all.
const KIDS = {
  ster: { A: "a", C: "r", K: "d", long: false },
  rommel: { A: "l", C: "u", K: "v", long: true },
  bus: { A: "k", C: "f", K: "F", long: false },
};
function kidFrame(k, arm, legs, o = {}) {
  const g = grid(12, 15), [P, H] = pen(g);
  H(3, 8, 3, k.A);
  for (let y = 4; y <= 6; y++) { H(4, 8, y, "s"); P(3, y, k.A); }
  P(4, 4, k.A); H(5, 7, 7, "s");
  if (k.long) for (let y = 4; y <= 8; y++) P(2, y, k.A);
  P(7, 5, "k");
  if (o.mouth) P(8, 6, "k");
  H(3, 8, 8, k.C);
  for (let y = 9; y <= 11; y++) { H(y < 11 ? 2 : 1, y < 11 ? 8 : 9, y, k.C); P(y < 11 ? 2 : 1, y, k.K); }
  H(7, 8, 9, "c"); H(7, 8, 10, "c");
  for (const [x, y, c] of ARMS[arm] || []) P(x, y, c || "c");
  LEGS[legs].forEach((row, i) => [...row].forEach((c, x) => { if (c !== ".") P(x, 12 + i, c === "L" ? "c" : "k"); }));
  return out(g);
}
const kidFrames = (k) => [
  ...[0, 1, 2, 3, 4].map((l) => kidFrame(k, "hold", l)), kidFrame(k, "slip", 5), kidFrame(k, "hold", 6),
  kidFrame(k, "hold", 6, { mouth: true }), kidFrame(k, "cheer", 6, { mouth: true }), kidFrame(k, "reach", 6), kidFrame(k, "bite", 6, { mouth: true }),
];
const BODY = Object.fromEntries(Object.entries(KIDS).map(([n, k]) => [n, kidFrames(k)]));

// The paper crown, 6 × 3: a zigzag top, a fold, one paper dot; 1 with snow on it.
const CROWN = [["y.yy.y", "yyyyyy", "jjrjjj"], ["n.nn.n", "yyyyyy", "jjrjjj"]];
// The star on its pole, 7 × 20 (the hand at the pole's foot): 0, 1 a turn.
const STAR_TOP = [["...y...", "..yyy..", "yyyyyyy", ".yyjyy.", "..yyy..", ".yy.yy.", "y.....y"],
  ["...y...", "...y...", ".yyyyy.", "..yjy..", "..yyy..", ".y...y.", "......."]];
const STAR = STAR_TOP.map((top) => [...top, ...Array(13).fill("...b...")]);
// The rommelpot, 8 × 8: a clay pot with a skin tied over it, the stick through it; 0 up, 1 down.
const POT_BODY = ["wwwwwwww", ".iiiiii.", "iIiiiiIi", "iIiiiiii", ".iiiiii.", "..iiii.."];
const POT = [["...b....", "...b....", ...POT_BODY], ["........", "...b....", ...POT_BODY]];
// The collecting tin, 5 × 6: 0, 1 a coin in the slot.
const TIN = [[".zkz.", "zzzzz", "zuuuz", "zuuuz", "zzzzz", "zzzzz"], [".yyy.", "zzkzz", "zuuuz", "zuuuz", "zzzzz", "zzzzz"]];
// An egg cake, 5 × 2: whole, bitten.
const KOEK = [[".mmm.", "MmmmM"], [".mm..", "Mmm.."]];
// The pictures: two notes, the growl, a sweet, a coin, the bean, the prize.
const NOTE = [
  ["..k..", "..kk.", "..k.k", "..k..", "kkk..", "kkk..", "....."],
  [".kkkk", ".k..k", ".k..k", ".k..k", "kk.kk", "kk.kk", "....."],
];
const GROWL = ["k.k..", ".k.k.", "..k.k", ".k.k.", "k.k.."];
const GIFT = [["r.....r", "rrrnrrr", "r.....r"], [".yyy...", "yyjyy..", ".yyy..."]];
const BEAN = ["..pp.", ".pppp", "ppbpp", ".ppp."];
const PRIZE = ["..r..", "rrrrr", "qqrqq", "qqrqq", "qqrqq"];
const PANE = ["JJ", "JJ"];

// The table where the things lie ready, 30 × 14: 0-2 three, two, one
// paper crown; 3 the star, the pot and the tin; 4 the pot and the tin; 5 the tin; 6 bare.
function table(f) {
  const g = grid(30, 14), [P, H] = pen(g), crown = (x0) => CROWN[0].forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") P(x0 + x, 3 + y, c); }));
  if (f <= 2) [3, 12, 21].slice(0, 3 - f).forEach(crown);
  if (f === 3) { STAR_TOP[0].slice(0, 6).forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") P(1 + x, y, c); })); H(7, 13, 4, "b"); }
  if (f >= 3 && f <= 4) POT_BODY.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") P(15 + x, y, c); }));
  if (f >= 3 && f <= 5) TIN[0].forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") P(24 + x, y, c); }));
  H(0, 29, 6, "l"); H(0, 29, 7, "b");
  for (let y = 8; y <= 13; y++) { P(2, y, "b"); P(27, y, "b"); }
  return out(g);
}
const TABLE = [0, 1, 2, 3, 4, 5, 6].map(table);
// The jury table in the hall, 36 × 20: two jury members behind a long
// cloth with a plate of egg cakes. 0 three cakes, 1 three and the jury
// clapping, 2 two cakes, 3 one, 4 the plate empty.
function hall(f) {
  const g = grid(36, 20), [P, H] = pen(g), cakes = [3, 3, 2, 1, 0][f];
  for (const [x0, hair, coat] of [[3, "a", "u"], [25, "y", "d"]]) {
    H(x0 + 1, x0 + 6, 0, hair); H(x0, x0 + 7, 1, hair);
    for (let y = 2; y <= 4; y++) { H(x0 + 1, x0 + 6, y, "s"); P(x0, y, hair); P(x0 + 7, y, hair); }
    P(x0 + 2, 3, "k"); P(x0 + 5, 3, "k");
    for (let y = 5; y <= 10; y++) H(x0, x0 + 7, y, coat);
    if (f === 1) { P(x0 + 2, 6, "s"); P(x0 + 5, 6, "s"); P(x0 + 3, 5, "s"); P(x0 + 4, 5, "s"); }
  }
  H(13, 22, 10, "w");
  for (let i = 0; i < cakes; i++) { const x = 14 + i * 3; H(x, x + 2, 9, "m"); P(x, 9, "M"); }
  H(0, 35, 11, "b");
  for (let y = 12; y <= 16; y++) { H(0, 35, y, "n"); for (const x of [6, 17, 29]) P(x, y, "w"); }
  for (let y = 17; y <= 19; y++) { P(2, y, "b"); P(33, y, "b"); }
  return out(g);
}
const HALL = [0, 1, 2, 3, 4].map(hall);
const DOOR = [0, 1, 2, 3, 4].map((f) => houseFront(f));
const DOORM = DOOR.slice(2).map((rows) => rows.map((r, y) => (y < 2 ? r : r.slice(0, 3) + [...r.slice(3, 15)].reverse().join("") + r.slice(15))));
const PORTA = [...DOOR, ...DOORM];

const art = (frames, o) => ({ frames, pal: DK_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.entries(BODY).map(([n, f]) => [n, art(f)])),
  kidSnow: over(snowTop(BODY.ster, { rel: true, maxRow: 2 })),
  crown: art(CROWN), star: art(STAR), pot: art(POT), tin: art(TIN), koek: art(KOEK),
  note0: art([NOTE[0]]), note1: art([NOTE[1]]), growl: art([GROWL]), gift: art(GIFT), bean: art([BEAN]), prize: art([PRIZE]), pane: over([PANE]),
  ...Object.fromEntries(DOORS.map((n) => [n, art(PORTA, { pal: { ...DK_PAL, ...DOOR_PAL[n] } })])),
  doorSnow: over(snowTop([PORTA[0]], { maxRow: 1 })),
  table: art(TABLE), hall: art(HALL),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const CELLS = ["small", "dawn", "morning", "afternoon", "dusk", "night"];
// Per cell: [scene, opener (the first sequence of a window), doors on the round].
const DAY = {
  small: ["crowns", null, 0], dawn: ["crowns", null, 0], morning: ["ready", null, 0],
  afternoon: ["round", "ready", 1], dusk: ["round", null, 2], night: ["hall", "round", 2],
};
const CAST = ["ster", "rommel", "bus"];
function plan(ctx) {
  const f = ctx.family, wild = WILD(f), wet = f === "rain" || wild, c = CELLS[cell(ctx)], [scene, opener, doors] = DAY[c];
  return {
    scene, opener, cell: c,
    stops: wild ? 1 : doors || 2,
    gifts: wild ? 1 : 2,
    lit: lampsLit(ctx) || f === "storm",
    lamp: f === "fog",
    short: wet || ctx.band === "freezing", hurry: wild,
    ajar: ctx.band === "hot", gap: f === "rain" ? 18 : 24,
  };
}
// The gift at a door: a coin three times in five, else a sweet.
const giftOf = (rnd = Math.random) => (rnd() < 0.6 ? 1 : 0);
const finderOf = (rnd = Math.random) => CAST[Math.min(2, Math.floor(rnd() * 3))];
// Test switches (the browser tests set them before the card starts).
const FORCE = { finder: null, gift: null };

// ---- small helpers
const dist = (a, b) => Math.abs(a.left + a.width / 2 - b.left - b.width / 2) + 2 * Math.abs(a.top - b.top);
const faceTo = (a, x) => Math.sign(x - a.x) || a.d;
const who = (X, kind) => X.M.find((m) => m.kind === kind);
const lift = (X, sp, x, y, o) => rise(X.run, X.run.stage, sp, x, y, { clear: true, up: 22, ms: 1700, dx: (Math.random() - 0.5) * 8, ...o });
const note = (X, m, f) => lift(X, X.S[`note${f}`], m.a.x, m.a.y - m.a.h - 4, { cls: "dk-note" });
const growl = (X, m) => lift(X, X.S.growl, m.a.x + m.a.d * 8, m.a.y - m.a.h / 2, { cls: "dk-growl", up: 14, ms: 1200 });
const hop = (X, list) => Promise.all(list.map((m) => X.C.jump(m.a, m.a.x, m.a.y, 6, FR.stand, 320)));
// the decoration and the leader, written out for the self-test's conformance check
const DOOR_DECOR = { id: "deuren" }, LEADER = { name: "ster" };

// ---- the children
const PROP = { ster: ["star", 14, -18], rommel: ["pot", 10, 14], bus: ["tin", 16, 14] };
function child(X, kind, o = {}) {
  const { C, S, run, look } = X;
  const a = C.actor(S[kind], kind, { dress: (el) => LOOKS.dress(run, el, look, {
    umbrella: kind === "bus" ? [6, -14] : null, strips: { snow: S.kidSnow }, glow: kind === "ster" ? 70 : 0, mouth: [6, 11],
  }) });
  const m = { kind, a };
  if (o.crown !== false) m.crown = wearFrame(a.el, S.crown, 6, 0, "crown", X.ctx.family === "snow" ? 1 : 0);
  if (o.props) prop(X, m);
  return m;
}
function prop(X, m) {
  const [sp, x, y] = PROP[m.kind];
  m.prop = wearFrame(m.a.el, X.S[sp], x, y, sp, 0);
}
// The song for ms: notes rise, the pot's stick goes up and down with a
// growl now and then, the star turns.
async function sing(X, ms) {
  const { C, M, S } = X, n = Math.max(2, Math.round(ms / 400));
  for (let k = 0; k < n; k++) {
    for (const m of M) {
      C.pose(m.a, k % 2 ? FR.stand : FR.sing);
      if (m.prop && m.kind === "rommel") setFrame(m.prop, S.pot, k % 2);
      if (m.prop && m.kind === "ster") setFrame(m.prop, S.star, (k >> 1) % 2);
    }
    if (k % 3 !== 2) note(X, M[k % M.length], (k >> 1) % 2);
    const pot = who(X, "rommel");
    if (pot && pot.prop && k % 2 === 0) growl(X, pot);
    await $(C.wait(400));
  }
  M.forEach((m) => C.pose(m.a, FR.stand));
  return true;
}

// ---- the doors
const spotOf = (box) => box.data.spots.find((k) => k.el === box.card.el) || {};
function doorsFor(X) {
  const { run, S, st, P } = X, sp = S.portaAzul;
  if (!st.doors || st.doors.dead) {
    st.doorEls = st.doorEls || new Set();
    const cand = upperCards(DECOR.forDecor(run.owner), 120), max = innerWidth < 600 ? 2 : 3;
    const near = new Set(cand.slice().sort((p, q) => dist(p, cand[0]) - dist(q, cand[0])).slice(0, max).map((c) => c.el));
    const list = keepChoice(cand, st.doorEls, max, (c) => near.has(c.el));
    if (!list.length) return (st.doors = null);
    const v0 = Math.floor(Math.random() * 3);
    st.doors = cardSpots(run, DOOR_DECOR.id, list.map((c, i) => ({ el: c.el, frac: 0.72, frame: 0, v: (v0 + i) % 3, i })), {
      h: sp.h, sink: 2, sprite: (box) => S[DOORS[spotOf(box).v || 0]],
      drawn: (box, s) => {
        const c = box.ctx || X.ctx, left = s.x0 - box.x, top = box.h - sp.h;
        if (s.lamp) box.el.insertAdjacentHTML("afterbegin", glowHtml(40, left + sp.w / 2, top + sp.h * 0.45));
        if (s.lit) box.el.insertAdjacentHTML("beforeend", frameHtml(S.pane, 0, left + 16, top + 12, { attrs: "data-pane", style: s.frame ? "opacity:0" : "" }));
        if (c.family === "snow") box.el.insertAdjacentHTML("beforeend", frameHtml(S.doorSnow, 0, left, top, { attrs: "data-snow" }));
      },
    });
  }
  for (const s of st.doors.data.spots) Object.assign(s, { frame: P.ajar ? 1 : 0, flip: false, lit: P.lit, lamp: P.lamp });
  DECOR.redraw(st.doors);
  return st.doors;
}
function door(X, s, f) {
  const el = spotFrame(X.st.doors, s, f >= 2 && s.flip ? f + 3 : f), pane = el && el.parentElement.querySelector("[data-pane]");
  if (pane) pane.style.opacity = f ? "0" : "";
  return el;
}
// A sweet or a coin from the host's hand to the child with the tin.
async function hand(X, s, g, face) {
  const { C, S } = X, bus = who(X, "bus") || X.M[0];
  const from = { x: s.cx - face * 11, y: s.y0 + 26 }, to = onActor(bus.a, [g ? 21 : 24, g ? 20 : 14]);
  if (!(await C.toss(S.gift, g, from, to, 14, 600, { attrs: `data-dk-gift="${g}"` }))) return false;
  if (g && bus.prop && bus.kind === "bus") { setFrame(bus.prop, S.tin, 1); X.run.later(700, () => bus.prop && setFrame(bus.prop, S.tin, 0)); }
  if (!g) await $(C.hold([[bus.a, FR.cheer]], 400));
  C.pose(bus.a, FR.stand);
  return true;
}
async function giving(X, s) {
  const { C, M, P } = X, face = faceTo(M[0].a, s.cx), ms = P.hurry ? 800 : P.short ? 1600 : 2800, k = ms / 2800;
  M.forEach((m) => C.pose(m.a, FR.stand, face));
  await $(C.wait(200));
  s.flip = face > 0;
  const gifts = Array.from({ length: P.gifts }, () => (FORCE.gift != null ? FORCE.gift : giftOf()));
  const ok = await doorStop(C, (f) => door(X, s, f), {
    at: P.hurry ? { open: 200 } : { ajar: 200 + 1600 * k, open: 200 + 2200 * k },
    hold: () => sing(X, ms),
    gifts: gifts.length, gap: P.hurry ? 100 : 300,
    give: (C2, i) => hand(X, s, gifts[i], face),
    after: async () => { if (!P.hurry) await hop(X, M); return C.wait(P.hurry ? 200 : 400); },
    close: 1000, rest: P.ajar ? 1 : 0,
  });
  if (!ok) throw STOP;
  return true;
}

// ---- the table and the hall
function tableFor(X, f) {
  const { run, S, st } = X;
  if (!st.table || st.table.dead) {
    const cards = DECOR.forDecor(run.owner), doorCard = (el) => st.doors && !st.doors.dead && st.doors.data.spots.some((s) => s.el === el);
    const c = byTop(cards, (q) => q.width >= 140 && !doorCard(q.el) && !(q.room < 44))[0] || byTop(cards, (q) => !doorCard(q.el))[0] || byTop(cards)[0];
    if (!c) return null;
    st.tableEl = c.el;
    st.table = run.decorate({
      id: "tafel", zone: "centre-top", at: 0.5, w: S.table.w, h: S.table.h, inset: 6, sink: 2, pick: onCardEl(c.el), data: { f },
      draw: (box) => { box.el.innerHTML = frameHtml(S.table, box.data.f, 0, 0, { attrs: "data-tafel" }); },
    });
  }
  setDecor(st.table, "f", f);
  return st.table;
}
function hallFor(X) {
  const { run, S, st } = X;
  if (!st.hall || st.hall.dead) {
    const cards = DECOR.forDecor(run.owner), doorCard = (el) => st.doors && !st.doors.dead && st.doors.data.spots.some((s) => s.el === el);
    const c = byTop(cards, (q) => q.width >= 160 && !doorCard(q.el) && !(q.room < 50))[0] || byTop(cards, (q) => q.width >= 120)[0] || byTop(cards)[0];
    if (!c) return null;
    st.hallEl = c.el;
    st.hall = run.decorate({
      id: "zaal", zone: "centre-top", at: 0.5, w: S.hall.w, h: S.hall.h, inset: 6, sink: 2, pick: onCardEl(c.el), data: { f: 0 },
      draw: (box) => { box.el.innerHTML = frameHtml(S.hall, box.data.f, 0, 0, { attrs: "data-zaal" }); },
    });
  }
  setDecor(st.hall, "f", 0);
  return st.hall;
}
const centreOf = (d, X) => { const b = firstBox(d); return b ? b.x + b.w / 2 : X.M[0].a.x; };
const lineOf = (X, g, cx, off) => lineAt(X.legs, g, cx, off, X.M.length, X.P.gap);
const stopAt = (X, el, cx, off, act) => {
  const g = legOnCard(X.legs, el);
  return g < 0 || cx == null ? null : { ...lineOf(X, g, cx, off), action: () => safe(act) };
};

// ---- the scenes: each gives the stops of its pass
const SCENES = {
  // One child, bare-headed, takes a crown from the table and puts it on.
  crowns(X) {
    const d = X.st.table;
    return [d && stopAt(X, X.st.tableEl, centreOf(d, X), 30, async () => {
      const { C, M, S, st } = X, m = M[0], cx = centreOf(d, X);
      await $(C.hold([[m.a, FR.reach, faceTo(m.a, cx)]], 600));
      const left = (st.crowns || 0) + 1; // crowns taken: the table bare after the third
      setDecor(d, "f", left >= 3 ? 6 : left);
      m.crown = wearFrame(m.a.el, S.crown, 6, 0, "crown", X.ctx.family === "snow" ? 1 : 0);
      await $(C.hold([[m.a, FR.stand]], 500));
      await hop(X, [m]);
      await $(C.hold([[m.a, FR.cheer]], 700));
      C.pose(m.a, FR.stand);
      return $(C.wait(300));
    })];
  },
  // The three take the star, the pot and the tin; one growl, a shake of the tin.
  ready(X) {
    const d = X.st.table;
    return [d && stopAt(X, X.st.tableEl, centreOf(d, X), 30, async () => {
      const { C, M, S } = X, cx = centreOf(d, X);
      for (const [i, kind] of CAST.entries()) {
        const m = who(X, kind);
        if (!m) continue;
        await $(C.hold([[m.a, FR.reach, faceTo(m.a, cx)]], 500));
        setDecor(d, "f", 4 + i);
        prop(X, m);
        C.pose(m.a, FR.stand);
        await $(C.wait(200));
      }
      const pot = who(X, "rommel");
      if (pot) for (let k = 0; k < 3; k++) { setFrame(pot.prop, S.pot, k % 2); if (k === 1) growl(X, pot); await $(C.wait(350)); }
      const bus = who(X, "bus");
      if (bus) await $(C.hold([[bus.a, FR.sing]], 400));
      await hop(X, M);
      return $(C.wait(300));
    })];
  },
  // Door to door: each stop a door that opens; a coin or a sweet.
  round(X) {
    const sp = X.st.doors ? X.st.doors.data.spots : [];
    const list = X.legs.flatMap((L) => sp.filter((s) => L.c && s.el === L.c.el && s.cx != null).sort((p, q) => (p.cx - q.cx) * legDir(L)));
    return list.slice(0, X.P.stops).map((s) => stopAt(X, s.el, s.cx, 34 + X.P.gap, () => giving(X, s)));
  },
  // The jury table: the song, the jury claps, an egg cake each, the bean.
  hall(X) {
    const d = X.st.hall;
    return [d && stopAt(X, X.st.hallEl, centreOf(d, X), 34, async () => {
      const { C, M, S, P } = X, cx = centreOf(d, X), b = firstBox(d);
      M.forEach((m) => C.pose(m.a, FR.stand, faceTo(m.a, cx)));
      await sing(X, P.hurry ? 1200 : P.short ? 2000 : 2800);
      if (!P.hurry) { setDecor(d, "f", 1); await $(C.wait(900)); setDecor(d, "f", 0); }
      for (const [i, m] of M.entries()) {
        const from = b ? { x: b.x + b.w / 2, y: b.y + 10 } : onActor(m.a, [12, 0]);
        if (!(await C.toss(S.koek, 0, from, onActor(m.a, [21, 14]), 12, 500, { attrs: "data-dk-koek" }))) throw STOP;
        setDecor(d, "f", 2 + i);
        m.koek = wearFrame(m.a.el, S.koek, 16, 12, "koek", 0);
      }
      await $(C.hold(M.map((m) => [m.a, FR.bite]), 600));
      M.forEach((m) => { setFrame(m.koek, S.koek, 1); C.pose(m.a, FR.stand); });
      const f = M.find((m) => m.kind === X.finder) || M[0], rest = M.filter((m) => m !== f);
      await $(C.hold([[f.a, FR.bite]], 600));
      lift(X, S.bean, f.a.x, f.a.y - f.a.h - 2, { cls: "dk-bean", up: 26, ms: 2000 });
      await $(C.hold(rest.map((m) => [m.a, FR.reach, faceTo(m.a, f.a.x)]), 700));
      await hop(X, rest);
      lift(X, S.prize, f.a.x, f.a.y - f.a.h - 2, { cls: "dk-prize", up: 26, ms: 2000 });
      await $(C.hold([[f.a, FR.cheer], ...rest.map((m) => [m.a, FR.stand])], 900));
      M.forEach((m) => { if (m.koek) { m.koek.remove(); m.koek = null; } C.pose(m.a, FR.stand); });
      return true;
    })];
  },
};
// No cards: along the bottom edge; one song in the middle of the screen.
const edgeStops = (X) => [{ leg: 0, x: innerWidth / 2, action: () => safe(async () => {
  const { C, M } = X;
  if (X.scene === "round" || X.scene === "hall") await sing(X, 2000);
  else await $(C.wait(800));
  await $(C.hold(M.map((m) => [m.a, FR.cheer]), 700));
  if (X.scene === "hall") { const f = M.find((m) => m.kind === X.finder) || M[0]; lift(X, X.S.bean, f.a.x, f.a.y - f.a.h - 2, { cls: "dk-bean", up: 26 }); }
  M.forEach((m) => C.pose(m.a, FR.stand));
  return true;
}) }];

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.dk || (run.dk = {}), P = plan(ctx);
  if (!(await run.settle(1500))) return;
  // the opener once a date and cell, kept on the card for the windows that follow
  const D = run.owner.dkDate && run.owner.dkDate.day === run.day ? run.owner.dkDate : (run.owner.dkDate = { day: run.day, opened: new Set() });
  const scene = P.opener && !D.opened.has(P.cell) ? P.opener : P.scene;
  D.opened.add(P.cell);
  const X = { run, ctx, P, S, st, scene, look: LOOKS.of(ctx), finder: FORCE.finder || finderOf() };
  // the doors stand in the street all day; the table and the hall only for their scenes
  const doors = doorsFor(X), spots = doors ? doors.data.spots : [];
  if (scene === "crowns") { st.crowns = (st.crowns || 0) % 3; tableFor(X, st.crowns); }
  if (scene === "ready") tableFor(X, 3);
  if (scene === "hall") hallFor(X);
  // a table or a hall left from another scene goes
  if (scene !== "crowns" && scene !== "ready" && st.table && !st.table.dead) { DECOR.retire(st.table); st.table = null; }
  if (scene !== "hall" && st.hall && !st.hall.dead) { DECOR.retire(st.hall); st.hall = null; }
  const kinds = scene === "crowns" ? [CAST[st.crowns]] : CAST;
  const side = (st.side = -(st.side || 1)), k = X.look.hurry ? LOOKS.HURRY : 1;
  const want = scene === "round" ? new Set(spots.map((s) => s.el)) : new Set([scene === "hall" ? st.hallEl : st.tableEl].filter(Boolean));
  const legs = routeVia(run, { side, want, start: scene === "round" ? undefined : [...want][0], room: 58, max: 4 });
  await castPass(run, { side, legs, pad: 26, speed: (scene === "crowns" ? 44 : 58) * k, cycle: 480 / k, stand: FR.stand }, async (C, legs) => {
    Object.assign(X, { C, legs });
    X.M = kinds.map((kind) => child(X, kind, { crown: scene !== "crowns", props: scene === "round" || scene === "hall" }));
    let stops;
    if (!legs) { stops = edgeStops(X); if (doors && scene === "round") doorWaves(run, doors, (q, f) => door(X, q, f), P.ajar ? 1 : 0); }
    else stops = SCENES[scene](X).filter(Boolean);
    await groupPass(C, legs, X.M, {
      side, gap: P.gap, formation: "line", beat: "all", stops, stand: FR.stand,
      slip: X.look.slip && { min: 90, frame: 5 },
    });
  });
  if (scene === "crowns") st.crowns = (st.crowns + 1) % 3;
  await run.sleep(1200);
}

defineSeason({
  id: "driekoningen-nl",
  name: "Driekoningen zingen",
  since: "0.3.0",
  cultures: ["netherlands"],
  date: DATE.fixed(1, 6),
  region: "Noord-Brabant",
  // the day only: the rounds and the hall are on the 6th itself
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dusk" },
    actor: { name: "the child with the star", select: '[data-sf-actor="ster"]' },
    decor: { name: "the doors", id: "deuren", min: 1 },
  },
  internals: { ART, sprites, BODY, FR, CROWN, STAR, POT, TIN, TABLE, HALL, PORTA, DOORS, DAY, CAST, FORCE, LEADER, DOOR_DECOR, plan, giftOf, finderOf, sceneOf: (ctx) => plan(ctx).scene },
});
} // end of the show's own code
}

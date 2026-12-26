// Skyfolk 0.3.4, show file "sao-pedro-pt": built from src/seasons/sao-pedro-pt.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "sao-pedro-pt";
export const helpers = ["diary","embers","props","route","tiles","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, LIT, LOOKS, PAL, bob, byTop, cardLeg, cast, castPass, cell, cycleTiles, defineSeason, diaryMark, diaryOf, edgeLeg, emberFire, emberSet, evening, fadeFrame, fadeIn, fadeOut, firstBox, frameHtml, grid, groupPass, lampsLit, lazyArt, legDir, legHop, onCardEl, onLeg, out, ownCard, pen, pickCard, propLive, px, route, routeVia, safe, shadesAt, shadesOn, shown, snowTop, steadyGlowHtml, sway, tilesHtml, windOf } = K;
{ // the show's own code
// sao-pedro-pt: São Pedro (Póvoa de Varzim, 28–29 Jun; the 28th: wire and swags of lights hung over the cards, a table and a grill set at a door, sardines handed to passers, then the dancers in file with lit arches and a small ember fire jumped; the 29th: the same night going on, a last pair going home at dawn, the street swept, a walk past the lit stand, a smaller round of dancers in the evening)
//
// The night the fishing town stays up for Saint Peter. Couples dance down the
// street in file, the women in lace blouses and worked aprons, the young men
// beside them with lit arches, a crowd in scarves behind; a table at a door
// hands grilled sardines to passers and one grown-up at a time jumps a small
// bed of embers. The two colours are the show's own.

// ---- art
// The ember colours (E, F, A, H) and LIT are the embers family's.
const SP_PAL = {
  ...PAL, ...EMBER,
  T: "#1f8f86", t: "#13625c", // the show's teal
  G: "#e8b43a", // gold
  Q: "#b8623a", // terracotta
  M: "#4a4a52", // iron
  S: "#b9c4cf", D: "#5f7186", // sardine, its back
  z: "#2b2f49", // dark skirt, doorway
  c: "#efe6d0", p: "#f08fb0", // cream, pink flower
};
// Figures, facing right: 14 × 22 (a child 12 × 17). N hair, P shirt, J skirt or trousers, L legs, Z shoes.
const QA = { w: 14, h: 22, hx: 4, fx: 5, fy: 2, ey: 3, bx: 4, bw: 5, by: 7, ly: 15, ll: 5, sx: 10 };
const QK = { w: 12, h: 17, hx: 3, fx: 4, fy: 2, ey: 3, bx: 3, bw: 5, by: 6, ly: 12, ll: 3, sx: 9, kid: 1 };
function figure(Q, o = {}) {
  const g = grid(Q.w, Q.h), [P, H] = pen(g), F = Q.h - 1, lo = o.low || 0;
  const { fx, hx, bx, by, ly } = Q, top = by + lo;
  for (let y = top; y < ly; y++) H(bx, bx + Q.bw, y, "P");
  // head
  H(fx, fx + 4, lo, "N"); H(hx, fx + 5, 1 + lo, "N"); P(hx, 2 + lo, "N"); P(hx, 3 + lo, "N");
  if (o.bun) { H(hx - 2, hx - 1, 1 + lo, "N"); H(hx - 2, hx - 1, 2 + lo, "N"); P(hx - 1, lo, "G"); }
  for (let y = Q.fy; y < by; y++) H(fx, fx + 5, y + lo, "s");
  P(fx + 2, Q.ey + lo, "k"); P(fx + 4, Q.ey + lo, "k");
  if (o.earring) P(fx, Q.ey + 2 + lo, "G");
  // legs
  if (o.legs === "tuck") {
    H(bx + 1, bx + 5, ly, "J"); H(bx + 1, bx + 2, ly + 1, "L"); H(bx + 4, bx + 5, ly + 1, "L");
    H(bx + 1, bx + 3, ly + 2, "Z"); H(bx + 4, bx + 6, ly + 2, "Z");
  } else {
    const [a, b] = o.legs || [0, 0];
    H(bx, bx + Q.bw, ly, "J");
    for (let y = ly + 1; y < F; y++) {
      const k = (y - ly) / Q.ll, c = y === ly + 1 ? "J" : "L", l = bx + 1 + Math.round(a * k), r = bx + 4 + Math.round(b * k);
      H(l, l + 1, y, c); H(r, r + 1, y, c);
      if (o.stripes && y > ly + 1) { P(l + 1, y, "k"); P(r + 1, y, "k"); }
    }
    H(bx + 1 + a, bx + 3 + a, F, "Z"); H(bx + 4 + b, bx + 6 + b, F, "Z");
  }
  if (o.skirt) for (let y = ly; y <= ly + (o.apron ? 2 : 3); y++) H(bx - 1, bx + Q.bw + 1, y, "J");
  if (o.apron) {
    // the lace hem of the blouse, the worked apron flaring over the skirt
    for (let x = bx; x <= bx + Q.bw; x++) P(x, ly - 1, x % 2 ? "g" : "n");
    for (let y = ly; y <= ly + 3; y++) {
      const w = y < ly + 2 ? 0 : 1;
      H(bx + 1 - w, bx + Q.bw + w, y, y === ly + 3 ? "G" : "T");
    }
    for (const [x, y] of [[2, 0], [4, 1], [1, 2], [5, 2], [3, 2]]) P(bx + x, ly + y, "G");
  }
  if (o.scarf) {
    for (let x = bx; x <= bx + Q.bw; x++) P(x, top, x % 2 ? "T" : "G");
    for (let y = top + 1; y <= top + 4; y++) { P(bx + Q.bw - 1, y, y % 2 ? "T" : "G"); P(bx + Q.bw, y, y % 2 ? "G" : "T"); }
  }
  // arms: the hand's place is kept for what it holds
  const sx = Q.sx, k = !!Q.kid;
  let hand;
  switch (o.arm) {
    case "up": H(sx, sx + 1, top, "P"); for (let y = top - 1; y >= 0; y--) P(sx + 2, y, "s"); hand = [sx + 2, 0]; break; // clear of the face
    case "fwd": P(sx, top + 1, "P"); H(sx + 1, sx + (k ? 2 : 3), top + 2, "s"); hand = [sx + (k ? 2 : 3), top + 2]; break;
    case "out": H(sx, sx + 2, top + 1, "s"); H(bx - 2, bx - 1, top + 1, "s"); hand = [sx + 2, top + 1]; break;
    case "low": for (let y = top + 1; y <= top + 7; y++) P(sx + (y > top + 3 ? 1 : 0), y, "s"); hand = [sx + 1, top + 7]; break;
    default: P(sx, top + 1, "P"); for (let y = top + 2; y <= top + (k ? 4 : 6); y++) P(sx, y, "s"); hand = [sx, top + (k ? 4 : 6)];
  }
  return { rows: out(g), hand };
}
// Frames: 0-3 walk, 4 jump, then F.
const POSES = [{ legs: [-1, 1] }, {}, { legs: [1, -1] }, {}, { legs: "tuck" }, { arm: "out" }, {}, { arm: "up" }, { arm: "fwd" }, { low: 2, arm: "low" }];
// carry: two more steps of the neighbour's, the arm held forward, so that what she carries stays at her hand as she walks.
const CARRY_POSES = [{ legs: [-1, 1], arm: "fwd" }, { arm: "fwd" }];
const F = { jump: 4, out: 5, stand: 6, up: 7, fwd: 8, bend: 9, carry: 10 };
function sheet(Q, more = {}, poses = POSES) {
  const r = poses.map((o, i) => figure(Q, { ...o, ...more, ...(more.walk && i < F.jump + 3 && i !== F.out ? { arm: more.walk } : {}) }));
  return { frames: r.map((f) => f.rows), hand: r.map((f) => f.hand) };
}
const BODIES = {
  tricana: sheet(QA, { skirt: 1, bun: 1, apron: 1, stripes: 1, earring: 1 }),
  rapaz: sheet(QA, { walk: "up" }),
  adepta: sheet(QA, { skirt: 1, bun: 1, scarf: 1 }),
  adepto: sheet(QA, { scarf: 1 }),
  vizinha: sheet(QA, { skirt: 1, bun: 1 }, [...POSES, ...CARRY_POSES]),
  miudo: sheet(QK),
};
const person = (N, P, J, L, Z = PAL.k) => ({ ...SP_PAL, N, P, J, L, Z });
const PALS = {
  tricana: person(PAL.a, PAL.n, SP_PAL.z, PAL.n),
  rapaz: person(PAL.k, PAL.n, "#3a3a44", "#3a3a44"),
  adepta: person(PAL.b, "#d9e4ee", PAL.u, PAL.s),
  adepto: person(PAL.k, "#e4dfd2", PAL.b, PAL.b),
  vizinha: person("#8d8a86", PAL.v, "#6b4b63", PAL.s, PAL.a),
  miudo: person(PAL.a, PAL.y, PAL.u, PAL.s),
};

// The arch: a plain half-hoop with five steady lights and, in column GRIP, a
// thin grip down to the raised hand: the last row is the fist round it.
const GRIP = 14;
const LIGHTS = [[1, 7], [4, 3], [9, 1], [15, 3], [18, 7]];
function arch() {
  const g = grid(20, 11), [P, H, V] = pen(g);
  V(GRIP, 3, 9, "M");
  P(GRIP, 10, "s");
  for (let i = 0; i <= 60; i++) {
    const a = (Math.PI * i) / 60;
    P(Math.round(9.5 - 9.5 * Math.cos(a)), Math.round(9 - 8 * Math.sin(a)), "M");
  }
  for (const [x, y] of LIGHTS) { H(x, x + 1, y, "y"); H(x, x + 1, y + 1, "F"); }
  return out(g);
}
// The door (the house's), the table with its jug, the grill (0 cold, 1 embers and sardines), the awning.
function door() {
  const g = grid(16, 27), [P, H] = pen(g);
  for (let y = 0; y < 27; y++) H(1, 14, y, y < 3 ? "a" : "z");
  for (let y = 0; y < 27; y++) { H(1, 2, y, "a"); H(13, 14, y, "a"); }
  H(0, 15, 0, "b"); P(11, 14, "G"); H(1, 14, 26, "M");
  return out(g);
}
function table() {
  const g = grid(22, 13), [P, H, V] = pen(g);
  H(0, 21, 5, "n"); H(0, 21, 6, "n"); for (let x = 0; x < 22; x++) P(x, 7, x % 2 ? "T" : "n");
  V(2, 8, 12, "a"); V(19, 8, 12, "a");
  ["..Q..", ".QQQ.", "QQQQQ", "QQQQQ", ".QQQ."].forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && P(4 + x, y, ch)));
  P(9, 1, "Q"); P(9, 2, "Q");
  H(13, 18, 4, "l"); H(14, 17, 3, "b");
  return out(g);
}
function grill(k) {
  const g = grid(14, 10), [P, H, V] = pen(g);
  H(1, 12, 4, "M"); H(2, 11, 6, "M"); P(1, 5, "M"); P(12, 5, "M");
  V(3, 7, 9, "M"); V(10, 7, 9, "M");
  for (let x = 2; x <= 11; x++) P(x, 5, k ? (x % 3 ? "E" : "F") : "A");
  if (k) for (const x of [1, 5, 9]) { H(x, x + 3, 2, "S"); H(x + 1, x + 2, 3, "S"); H(x + 1, x + 2, 1, "D"); P(x + 3, 2, "k"); P(x, 1, "D"); }
  return out(g);
}
function awning() {
  const g = grid(40, 6), [P] = pen(g);
  for (let x = 0; x < 40; x++) for (let y = 0; y < 5; y++) if (y < 4 || x % 4 < 2) P(x, y, Math.floor(x / 4) % 2 ? "c" : "T");
  return out(g);
}
// The embers, low on their bed: 0 glowing, 1 dying, 2 grey ash.
function embers(k) {
  const g = grid(20, 8), [P, H] = pen(g);
  H(6, 13, 4, "A"); H(3, 16, 5, "A"); H(2, 17, 6, "M"); H(1, 18, 7, "M");
  const at = [[7, 4], [10, 4], [12, 4], [5, 5], [8, 5], [11, 5], [14, 5], [4, 6], [9, 6], [13, 6], [15, 6]];
  at.forEach(([x, y], i) => { if (k === 0) { P(x, y, i % 3 ? "E" : "F"); P(x + 1, y, "E"); } else if (k === 1 && i % 4 === 0) P(x, y, "E"); });
  return out(g);
}
// The stand (throne): three wooden steps draped in cloth, a cloth runner down the middle, flowers and candles.
function stand(lit) {
  const g = grid(18, 25), [P, H, V] = pen(g);
  for (const [y0, x0, x1] of [[20, 0, 17], [15, 2, 15], [10, 4, 13]]) {
    H(x0, x1, y0, "l"); H(x0, x1, y0 + 1, "b");
    for (let y = y0 + 2; y <= y0 + 4; y++) H(x0 + 1, x1 - 1, y, "Q");
    for (const x of [x0 + 1, x1 - 1]) V(x, y0 + 2, y0 + 4, "a");
  }
  for (let y = 10; y < 25; y++) H(7, 10, y, (y - 10) % 5 === 0 ? "G" : "n");
  for (const [x, y] of [[1, 17], [14, 17], [3, 12], [12, 12]]) { H(x, x + 2, y + 2, "e"); P(x, y + 1, "p"); P(x + 1, y, "r"); P(x + 2, y + 1, "p"); P(x + 1, y + 1, "y"); }
  for (const x of [5, 9, 12]) {
    const y = x === 9 ? 9 : 14;
    V(x, y - 4, y, "c"); P(x, y - 5, lit ? "F" : "k");
  }
  H(7, 9, 9, "Q"); P(7, 7, "p"); P(8, 6, "r"); P(8, 8, "e"); P(7, 8, "e");
  return out(g);
}
// A swag of lights, 16 × 7: unlit (0, 1) and lit (2, 3); the second of each pair leans in the wind.
function swag(k) {
  const g = grid(16, 7), [P] = pen(g), lit = k > 1, lean = k % 2;
  for (let x = 0; x < 16; x++) P(x, x < 3 || x > 12 ? 0 : x < 6 || x > 9 ? 1 : 2, "M");
  [[2, "y", "A"], [6, "n", "w"], [9, "T", "t"], [13, "y", "A"]].forEach(([x, on, off]) => {
    const y = x < 3 || x > 12 ? 1 : 3, ch = lit ? on : off;
    P(x + lean, y, ch); P(x + lean, y + 1, ch); P(x + 1 + lean, y, ch); P(x + 1 + lean, y + 1, lit ? "F" : off);
  });
  return out(g);
}
const COIL = [["..MMMM........", ".M.yy.M.......", "M.M..M.M......", "M.M..M.n......", "M.M..M.M......", ".M.MM.M.......", "..TMMMyMM....."],
  ["..MMMM..MMMM..", ".M.yy.MM.nn.M.", "M.M..M.M.M..M.", "M.M..M.nM.M..y", "M.M..M.MM.M..M", ".M.MM.M..M.M.M", "..TMMMyMMMTMM."]];
const BROOM = ["...a..", "...a..", "...a..", "...a..", "..a...", "..a...", "..a...", "..a...", ".rrr..", ".lll..", "lllll.", "l.l.l."];
const BREAD = [".SSSSS.D", "DkSSSSSD", "lllllll."];
const JUG = [".QQ.", "QQQ.", ".QQQQ", "QQQQQ", ".QQQ."].map((r) => r.padEnd(5, "."));

const art = (frames, o) => ({ frames, pal: SP_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.entries(BODIES).map(([k, b]) => [k, art(b.frames, { pal: PALS[k] })])),
  ...Object.fromEntries(Object.entries(BODIES).flatMap(([k, b]) => [[`${k}Snow`, over(snowTop(b.frames, { rel: true }))], [`${k}Shades`, over(shadesOn(b.frames, shadesAt([F.bend])))]])),
  arco: art([arch()]), porta: art([door()]), mesa: art([table()]), grelha: art([grill(0), grill(1)]), toldo: art([awning()]),
  brasas: art([0, 1, 2].map(embers)), trono: art([stand(false), stand(true)]), fio: over([0, 1, 2, 3].map(swag)),
  rolo: art(COIL), vassoura: art([BROOM]), sardinha: art([BREAD]), jarro: art([JUG]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const TABLE = [["fios", "fios", "enfeitar", "mesa", "acender", "noitada"], ["noitada", "amanhecer", "varrer", "tarde", "roda", "roda"]];
const dayOf = (ctx) => (ctx.part === "day" && ctx.dayIndex === 1 ? 1 : 0);
const sceneOf = (ctx) => TABLE[dayOf(ctx)][cell(ctx)];
const WET = (f) => f === "rain" || f === "storm" || f === "exceptional";
const LIT_SCENES = ["acender", "noitada", "roda"], DANCES = ["noitada", "amanhecer", "roda"];
const FIRE_STATES = { embers: 0, dying: 1, ash: 2 };
// What stands for a scene, with what the date has seen (st): swags (how many
// cards; st.hung: how many are up, 3 once the round is done), lit, table (null, "door" or "set"), grill (null, 0 cold, 1 sardines),
// fire (null or a state), throne, coil, pairs and followers of the file.
function plan(ctx, st = {}, narrow = false) {
  const scene = sceneOf(ctx), day = dayOf(ctx), night = scene === "noitada";
  const early = scene === "fios", swags = early ? 0 : scene === "enfeitar" ? Math.min(3, Math.max(1, +st.hung || 0)) : 3;
  const table = early || scene === "enfeitar" ? null : scene === "mesa" && !st.set ? "door" : "set";
  const grill = table !== "set" ? null : scene === "mesa" ? 0 : scene === "acender" || night ? 1 : scene === "amanhecer" && !st.grillIn ? 0 : null;
  const fire = night ? "embers" : scene === "amanhecer" ? (st.ash ? "ash" : "dying") : scene === "varrer" && day === 1 && !st.swept ? "ash" : null;
  return {
    scene, swags, table, grill, fire,
    lit: LIT_SCENES.includes(scene) || ctx.family === "fog",
    throne: !["fios", "enfeitar", "mesa"].includes(scene),
    coil: early ? (st.coil ? 1 : 0) : null,
    pairs: night ? (narrow ? 2 : 3) : scene === "roda" ? (narrow ? 1 : 2) : scene === "amanhecer" ? 1 : 0,
    fans: night ? (narrow ? 2 : 3) : scene === "roda" ? 1 : 0,
    jump: night, child: ["enfeitar", "mesa", "tarde"].includes(scene),
    wet: WET(ctx.family), wind: windOf(ctx),
    glow: ctx.family === "fog" ? 40 : WET(ctx.family) || ctx.band === "hot" ? 22 : 32,
    arcGlow: lampsLit(ctx) || ctx.phase === "dawn",
  };
}

// ---- decorations
const TW = 180, TH = 56, FW = 120, FH = 40, RW = 40, RH = 52, SWEEP = 380;
const SPOT = { mesa: { zone: "centre-top", w: TW, h: TH, inset: 4, sink: 2 }, fogo: { zone: "centre-top", w: FW, h: FH, inset: 4, sink: 3 }, trono: { zone: "centre-top", w: RW, h: RH, inset: 6, sink: 2 } };
const cardsNow = (run) => DECOR.forDecor(run.owner).filter((c) => c.el !== ownCard(run));
// Each thing its own card, kept from one sequence to the next; the fire only
// when another card is left for the street.
function chooseCards(run, st) {
  const all = cardsNow(run), has = (el) => el && all.some((c) => c.el === el);
  for (const k of ["mesa", "fogo", "trono"]) if (!has(st[k])) st[k] = null;
  const free = (w) => all.filter((c) => c.width >= w + 8 && ![st.mesa, st.fogo, st.trono].includes(c.el));
  const pick = (k, w, room, min = w) => { if (!st[k]) { const c = pickCard(free(min), w, { room, spot: SPOT[k] }) || byTop(free(min))[0]; if (c) st[k] = c.el; } };
  pick("mesa", TW, 60);
  // the fire's card is wide enough for a run-up from outside the glow on one side
  if (all.length > 1) pick("fogo", FW, 84, FIRE_CARD);
  pick("trono", RW, 56);
  if (!st.trono && st.mesa && all.find((c) => c.el === st.mesa).width >= TW + RW + 24) st.trono = st.mesa;
  if (!st.swags || !st.swags.every(has)) {
    const rest = byTop(all, (c) => c.width >= 110);
    st.swags = rest.slice(0, 3).map((c) => c.el);
  }
}
// The figures' places at the table: toward the middle of its card.
function tableSpots(box) {
  const flip = box.x + box.w / 2 > box.card.left + box.card.width / 2, at = (v) => (flip ? box.x + box.w - v : box.x + v);
  return { flip, d: flip ? -1 : 1, server: at(126), guest: at(162) };
}
function tableHtml(box) {
  const S = sprites(), d = box.data, flip = box.x + box.w / 2 > box.card.left + box.card.width / 2;
  const put = (sp, f, x, attrs, y = TH - sp.h) => frameHtml(sp, f, flip ? TW - x - sp.w : x, y, { attrs, flip });
  let h = put(S.porta, 0, 0, "data-door");
  if (d.set) {
    h += put(S.mesa, 0, 34, "data-table");
    if (d.grill != null) {
      if (d.grill === 1) h += steadyGlowHtml(26, flip ? TW - 96 : 96, TH - 10);
      h += put(S.grelha, d.grill, 80, `data-grill="${d.grill}"`);
    }
    if (d.wet) h += put(S.toldo, 0, 30, "data-awning", 0);
  }
  return h;
}
function deco(run, st, key, spec, data, draw) {
  const d = st.d[key];
  if (propLive(d)) return d;
  const card = cardsNow(run).find((c) => c.el === st[key]);
  if (!card) return null;
  return (st.d[key] = run.decorate({ ...spec, id: key, pick: onCardEl(card.el), data, draw, grow: fadeIn, leave: fadeOut }));
}
const drop1 = (st, key) => { if (propLive(st.d[key])) DECOR.retire(st.d[key]); st.d[key] = null; };
// The decoration d to data by a cross-fade of ms (fadeFrame on the last field
// that changes, the others set with it): what it showed fades out over what
// it shows now, and a box on a card it did not stand on fades in. Never a cut.
function fadeData(run, d, data, ms = 2000) {
  if (!propLive(d)) return Promise.resolve(true);
  if (d.fading) return d.fading.then(() => fadeData(run, d, data, ms));
  const ks = Object.keys(data).filter((k) => d.data[k] !== data[k]);
  if (!ks.length) return Promise.resolve(true);
  const had = new Set(d.boxes.keys()), last = ks.pop();
  for (const k of ks) d.data[k] = data[k];
  const p = fadeFrame(run, d, data[last], ms, last);
  if (DECOR.state === "shown") for (const [c, b] of d.boxes) if (!had.has(c)) run.fx(b.el, [{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: "ease-in-out", fill: "backwards" });
  return p;
}
function setup(run, st, P) {
  const S = sprites();
  chooseCards(run, st);
  // swags of lights, hung from the card's top edge downward
  if (P.swags) {
    if (!propLive(st.d.fio)) {
      st.d.fio = run.decorate({
        id: "fio", zone: "top", h: 14, inset: 8, sink: 14, data: { n: P.swags, lit: P.lit ? 1 : 0, sway: P.wind >= 2 && !P.wet },
        pick: (cards, d) => cards.filter((c) => st.swags.slice(0, d.data.n).includes(c.el)),
        draw: (box) => {
          const f = box.data.lit * 2;
          box.el.innerHTML = tilesHtml(S.fio, f, box.w, 0, 0) + (box.data.lit ? Array.from({ length: Math.floor(box.w / 32) }, (_, i) => steadyGlowHtml(18, i * 32 + 16, 7)).join("") : "");
          if (box.data.sway) cycleTiles(box.el.firstChild, S.fio, f, 2, 1400);
        },
        grow: fadeIn, leave: fadeOut,
      });
    } else fadeData(run, st.d.fio, { n: P.swags, sway: P.wind >= 2 && !P.wet, lit: P.lit ? 1 : 0 });
  } else drop1(st, "fio");
  if (P.table) {
    const data = { set: P.table === "set", grill: P.grill, wet: P.wet };
    // a change of the table (set out, the grill lit or taken in, the awning) cross-fades; a grill coming alight over longer
    const d = deco(run, st, "mesa", SPOT.mesa, data, (box) => { box.el.innerHTML = tableHtml(box); });
    if (d) fadeData(run, d, data, data.grill === 1 && d.data.grill !== 1 ? 2600 : 2000);
  } else drop1(st, "mesa");
  if (P.fire) {
    const card = cardsNow(run).find((c) => c.el === st.fogo);
    if (card && !propLive(st.d.fogo)) {
      st.d.fogo = emberFire(run, card, { id: "fogo", sprite: S.brasas, frames: FIRE_STATES, lit: [embers(0), embers(1), embers(2)], state: P.fire, glow: P.glow, w: FW, h: FH, inset: 4, sink: 3, grow: fadeIn, leave: fadeOut });
    } else if (propLive(st.d.fogo)) { const f = st.d.fogo; fadeData(run, f, { glow: P.glow }).then(() => emberSet(run, f, P.fire)); }
  } else drop1(st, "fogo");
  if (P.throne) {
    const f = P.lit ? 1 : 0;
    const d = deco(run, st, "trono", SPOT.trono, { f }, (box) => {
      box.el.innerHTML = (box.data.f ? [[8, 14], [20, 4], [32, 14]].map(([x, y]) => steadyGlowHtml(14, x, y)).join("") : "") + frameHtml(S.trono, box.data.f, 0, RH - S.trono.h);
    });
    if (d && d.data.f !== f) fadeFrame(run, d, f);
  } else drop1(st, "trono");
  if (P.coil != null) {
    if (!st.coil) st.coil = st.swags[0];
    deco(run, st, "coil", { zone: "centre-top", at: 0.35, w: S.rolo.w, h: S.rolo.h, inset: 8, sink: 2 }, { f: P.coil }, (box) => { box.el.innerHTML = frameHtml(S.rolo, box.data.f, 0, 0); });
  } else drop1(st, "coil");
}

// ---- the cast
const UMB = { A: [4, -12], K: [3, -17] };
function member(X, kind, o = {}) {
  const { C, S, run, look } = X, kid = kind === "miudo", k = look.hurry ? LOOKS.HURRY : 1;
  const dancer = kind === "tricana" || kind === "rapaz";
  const a = C.actor(S[kind], o.name || kind, {
    speed: (o.speed || 62) * k, cycle: 480 / k,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: !dancer && !o.jumps && UMB[kid ? "K" : "A"], strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] }, mouth: kid ? [6, 10] : [8, 12] }),
  });
  return { a, kind, held: null };
}
// What a figure holds, at its hand in the frame f (standing, reaching, bent
// or the jump's). Held forward by the neighbour, it stays there as she walks.
// The broom is gripped lower on its handle bent over, its bristles on the
// ground; the grill by the end of its rim, so bent over it stands on it.
function give(m, S, what, f = F.fwd) {
  put(m);
  const sp = S[what], [hx, hy] = BODIES[m.kind].hand[f], grip = what === "vassoura" ? (f === F.bend ? [7, 15] : [8, 8]) : what === "sardinha" ? [6, 6] : what === "grelha" ? [5, 11] : [sp.w / 2, 4];
  m.a.el.fl.insertAdjacentHTML("beforeend", frameHtml(sp, 0, hx * 2 + 3 - grip[0], hy * 2 + 3 - grip[1], { attrs: `data-look="${what}"` }));
  m.held = m.a.el.fl.lastElementChild;
  if (m.kind === "vizinha" && f === F.fwd) m.a.carry = F.carry;
}
const put = (m) => { if (m.held) { m.held.remove(); m.held = null; m.a.carry = null; } };
// Put down: the held picture fades out in ms, while the one set down fades in.
function layDown(X, m, ms) {
  const el = m.held;
  if (!el) return;
  m.held = m.a.carry = null;
  const gone = () => el.remove();
  X.run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: "ease-in-out", fill: "forwards" }).finished.then(gone, gone);
}
// The young man's arch, held by its grip in the raised hand.
function arch1(X, m) {
  const [hx] = BODIES[m.kind].hand[F.stand], x = hx * 2 + 3 - (GRIP * 2 + 3);
  m.a.el.fl.insertAdjacentHTML("beforeend", `<div data-look="arco" style="position:absolute;left:${x}px;top:-20px">${X.P.arcGlow ? LIGHTS.map(([x, y]) => steadyGlowHtml(12, x * 2 + 4, y * 2 + 4)).join("") : ""}${frameHtml(X.S.arco, 0, 0, 0)}</div>`);
  m.a.el.dataset.sfReach = "22";
  // it sways about the hand
  if (X.P.wind >= 2 && !X.P.wet) sway(m.a.el.fl.lastElementChild, 2, { k: 0.3, origin: `${GRIP * 2 + 3}px 22px` });
}
const pose = (X, m, f, d = m.a.d) => X.C.pose(m.a, f, d);
const wait = (X, ms) => $(X.C.wait(ms));
const passCard = (run, el) => DECOR.forPass(run.owner).find((c) => c.el === el);
async function dropIn(X, m, L, x, d, f = F.stand) {
  await $(X.C.drop(m.a, L, onLeg(L, x), d));
  pose(X, m, f, d);
  return m;
}
async function walkTo(X, m, L, x, f = F.stand) {
  await $(X.C.walk(m.a, L, L ? onLeg(L, x) : x));
  pose(X, m, f);
  return true;
}
const goOff = (X, m, d) => X.C.exit(m.a, d);

// The route of the street: the cards without the fire; without the table
// while two or more others are left, and without the stand (far down the
// street) while any other is; the longest of a few routes over up to four
// cards, so that the whole file has room to stand for its step.
function streetLegs(run, st, side) {
  let cards = DECOR.forPass(run.owner).filter((c) => c.el !== ownCard(run) && c.room >= 72);
  if (st.d.fogo) cards = cards.filter((c) => c.el !== st.fogo);
  for (const [el, keep] of [[st.d.mesa && st.mesa, 1], [st.d.trono && st.trono, 0]]) if (el && cards.filter((c) => c.el !== el).length > keep) cards = cards.filter((c) => c.el !== el);
  if (!cards.length) return null;
  const legs = (cards.length > 1 && routeVia(run, { side, cards, max: 4, score: (g) => g.reduce((n, L) => n + Math.abs(L.x1 - L.x0), 0), enough: Infinity })) || [cardLeg(cards[0], side)];
  return besideThings(st, legs);
}
// A leg on a card that holds the stand or the table keeps to the longer side
// of it; one with no room left beside it is left out.
function besideThings(st, legs) {
  const out2 = legs.map((L) => {
    let lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1);
    for (const k of ["trono", "mesa"]) {
      const b = propLive(st.d[k]) && firstBox(st.d[k]);
      if (!b || !L.c || b.card.el !== L.c.el || b.x > hi + 20 || b.x + b.w < lo - 20) continue;
      if (b.x - lo > hi - b.x - b.w) hi = Math.min(hi, b.x - 20); else lo = Math.max(lo, b.x + b.w + 20);
    }
    return hi - lo < 90 ? null : { ...L, x0: L.x0 < L.x1 ? lo : hi, x1: L.x0 < L.x1 ? hi : lo };
  }).filter(Boolean);
  return out2.length ? out2 : null;
}

// ---- the table: the server, and a guest given a sardine on bread
async function atTable(X, guests) {
  const b = propLive(X.st.d.mesa) && firstBox(X.st.d.mesa), c = b && passCard(X.run, X.st.mesa);
  if (!c) return false;
  const L = cardLeg(c, 1, 16), T = tableSpots(b), server = member(X, "vizinha", { name: "server" });
  await dropIn(X, server, L, T.server, T.d);
  if (X.ctx.family === "cloudy") { pose(X, server, F.out); await wait(X, 700); pose(X, server, F.stand); }
  for (const kind of guests) {
    const g = member(X, kind, { name: "guest" }), far = onLeg(L, T.d > 0 ? Math.max(L.x0, L.x1) : Math.min(L.x0, L.x1));
    const from = T.d > 0 ? Math.max(T.guest, Math.min(far, T.guest + 110)) : Math.min(T.guest, Math.max(far, T.guest - 110));
    await dropIn(X, g, L, from, -T.d);
    await walkTo(X, g, L, T.guest);
    // she turns to the grill, takes a sardine there and turns back
    pose(X, server, F.bend, -T.d);
    await wait(X, 250);
    give(server, X.S, "sardinha", F.bend);
    X.run.fx(server.held, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: "ease-in", fill: "backwards" });
    await wait(X, 600);
    give(server, X.S, "sardinha");
    pose(X, server, F.fwd, T.d);
    pose(X, g, F.fwd, -T.d);
    await wait(X, 900);
    put(server);
    pose(X, server, F.stand);
    give(g, X.S, "sardinha");
    await wait(X, 1100);
    give(g, X.S, "sardinha", F.stand); // at the hand of the standing frame as it turns away
    pose(X, g, F.stand, T.d);
    await $(X.C.exit(g.a, T.d));
  }
  await wait(X, 600);
  return goOff(X, server, T.d);
}
// ---- the fire: one grown-up, over it at a run from well outside the glow
// It comes in FROM px from the fire's centre (CLEAR at the least, else no
// jump), waits there, runs in at 1.6 times its pace and takes off RUN_UP px
// out without stopping, lands as far beyond and runs on out of the glow.
const RUN_UP = 44, CLEAR = 80, FROM = 100, FIRE_CARD = 200;
async function jumpFire(X) {
  const b = propLive(X.st.d.fogo) && firstBox(X.st.d.fogo), c = b && passCard(X.run, X.st.fogo);
  if (!c) return false;
  const cx = b.x + b.w / 2, y = c.top - (c.cap ? 2 : 0), room = (d) => (d > 0 ? cx - (c.l + 16) : c.r - 16 - cx);
  let d = X.seq % 2 ? -1 : 1;
  if (room(d) < CLEAR) d = -d;
  if (room(d) < CLEAR) return false;
  const L = { c, x0: cx - d * Math.min(FROM, room(d)), x1: cx + d * Math.max(RUN_UP, Math.min(FROM, room(-d))), y };
  const m = member(X, X.seq % 3 === 2 ? "adepta" : "adepto", { name: "jumper", jumps: true });
  await dropIn(X, m, L, L.x0, d);
  await wait(X, 1500);
  await $(X.C.walk(m.a, L, cx - d * RUN_UP, m.a.speed * 1.6));
  await $(X.C.jump(m.a, cx + d * RUN_UP, y, Math.max(24, Math.min(40, c.room - 50)), F.jump));
  X.C.land(m.a, L);
  await $(X.C.walk(m.a, L, L.x1, m.a.speed * 1.6));
  pose(X, m, F.stand, d);
  if (Math.abs(L.x1 - cx) >= CLEAR) await wait(X, 500);
  return goOff(X, m, d);
}
// ---- the file: couples with lit arches, then the crowd in scarves
async function figureOf(X, M) {
  const pairs = M.filter((m) => m.pair);
  for (const m of pairs) pose(X, m, m.kind === "rapaz" ? m.walkFrame : F.stand, m.kind === "rapaz" ? m.d : -m.d);
  for (let i = 0; i < 2; i++) {
    for (const m of pairs) bob(X.run, m.a, [0, -4, 0], 700);
    await wait(X, 900);
  }
  for (const m of pairs) pose(X, m, m.kind === "rapaz" ? m.walkFrame : F.stand, m.d);
  await wait(X, 500);
  return true;
}
async function file(X, legs) {
  const { C, P, side } = X, speed = P.scene === "amanhecer" ? 44 : 62, M = [], offs = [];
  const add = (kind, off, more = {}) => { const m = Object.assign(member(X, kind, kind === "tricana" ? { speed, name: "tricana" } : { speed }), more); M.push(m); offs.push(off); return m; };
  for (let j = 0; j < P.pairs; j++) {
    add("tricana", j * 80, { pair: true });
    arch1(X, add("rapaz", j * 80 + 34, { pair: true, walkFrame: F.stand }));
  }
  for (let j = 0; j < P.fans; j++) add(j % 2 ? "adepto" : "adepta", P.pairs * 80 + j * 36);
  const LL = legs || [edgeLeg(side, 24)];
  M.forEach((m) => { m.d = legDir(LL[0]); });
  // the file halts once for its step: at the end of the first card leg with
  // room behind it for the whole file standing (closer when it must), each
  // couple on one leg; without cards in the middle of the screen
  let stop = null;
  if (P.scene !== "amanhecer") {
    const at = legs ? LL.map((L, k) => [k, L.x1]) : [[0, onLeg(LL[0], innerWidth / 2 + (legDir(LL[0]) * offs[offs.length - 1]) / 2)]];
    for (const tight of [false, true]) {
      for (const [k, x] of at) { const spots = fileSpots(LL, k, x, M, tight); if (spots) { stop = { leg: k, x, spots }; break; } }
      if (stop) break;
    }
  }
  // each couple turns to each other along the leg it stands on
  if (stop) M.forEach((m, i) => { m.d = legDir(LL[stop.spots[i].leg]); });
  const stops = stop ? [{ ...stop, action: () => figureOf(X, M) }] : [];
  return groupPass(C, LL, M, { side, edge: 24, stops, beat: "all", stand: F.stand, lag: (i) => (offs[i] / speed) * 1000 });
}
// Where the file stands for its step, the leader at x on leg k and the others
// behind along the route: a couple 34 px apart on one leg, 46 px (30 tight)
// to the next, the crowd 36 px (30 tight) apart. → { leg, x } each, or null
// when the route behind is too short.
function fileSpots(LL, k, x, M, tight) {
  const out = [];
  let g = k, pos = onLeg(LL[k], x);
  const back = (n) => {
    for (;;) {
      const L = LL[g], room = Math.abs(pos - L.x0);
      if (n <= room) { pos -= legDir(L) * n; return true; }
      if (!g) return false;
      n -= room; g--; pos = LL[g].x1;
    }
  };
  for (let i = 0; i < M.length; i++) {
    const m = M[i], p = M[i - 1];
    if (i && !back(m.kind === "rapaz" ? 34 : p.kind === "rapaz" ? (tight ? 30 : 46) : tight ? 30 : 36)) return null;
    // a young man stands on his partner's leg: she steps back to the leg before when there is no room
    if (m.kind === "tricana" && M[i + 1] && Math.abs(pos - LL[g].x0) < 34) { if (!g) return null; g--; pos = LL[g].x1; }
    out.push({ leg: g, x: pos });
  }
  return out;
}

// ---- the daytime scenes: a neighbour, and on some a child
const SCENES = {
  async fios(X) {
    const b = propLive(X.st.d.coil) && firstBox(X.st.d.coil), c = b && passCard(X.run, X.st.coil);
    if (!c) return false;
    const L = cardLeg(c, 1, 16), m = member(X, "vizinha"), d = b.x + b.w / 2 > c.left + c.width / 2 ? 1 : -1;
    const near = d > 0 ? b.x - 22 : b.x + b.w + 22;
    const coil = !X.D.st.coil;
    if (coil) give(m, X.S, "rolo", F.jump);
    await dropIn(X, m, L, near - d * 70, d, F.fwd);
    if (coil) give(m, X.S, "rolo");
    await walkTo(X, m, L, near, F.fwd);
    await wait(X, 600);
    pose(X, m, F.bend, d);
    if (coil) give(m, X.S, "rolo", F.bend);
    await wait(X, 900);
    layDown(X, m, 900);
    diaryMark(X.D, "coil");
    fadeFrame(X.run, X.st.d.coil, 1, 900);
    pose(X, m, F.stand, d);
    await wait(X, 800);
    pose(X, m, F.stand, -d);
    await wait(X, 1500);
    return goOff(X, m, -d);
  },
  async enfeitar(X) {
    const cards = X.st.swags.map((el) => passCard(X.run, el)).filter(Boolean);
    if (!cards.length) return false;
    // the swags already up (st.hung) stay; the round goes on from there
    const m = member(X, "vizinha"), kid = X.P.child ? member(X, "miudo") : null, legs = cards.map((c) => cardLeg(c, 1, 16)), d = legDir(legs[0]);
    await Promise.all([dropIn(X, m, legs[0], legs[0].x0 + 40, d), kid && X.C.wait(700).then(() => dropIn(X, kid, legs[0], legs[0].x0, d))]);
    for (let i = 0; i < legs.length; i++) {
      const L = legs[i], mid = (L.x0 + L.x1) / 2;
      // on to the next card she goes first; the child hops after her once she
      // is a figure's width and more ahead, and walks on behind her
      if (i) await $(legHop(X.C, m.a, L, F.jump));
      await Promise.all([walkTo(X, m, L, mid + 20), kid && (i ? X.C.wait(900).then(async () => { await $(legHop(X.C, kid.a, L, F.jump)); return walkTo(X, kid, L, mid - 20); }) : walkTo(X, kid, L, mid - 20))]);
      if (i && i + 1 > (+X.D.st.hung || 0)) {
        pose(X, m, F.up, d);
        await wait(X, 800);
        diaryMark(X.D, "hung", i + 1);
        fadeData(X.run, X.st.d.fio, { n: i + 1 });
        await wait(X, 900);
        pose(X, m, F.stand, d);
      } else await wait(X, 500);
    }
    diaryMark(X.D, "hung", 3);
    return Promise.all([goOff(X, m, d), kid && goOff(X, kid, d)]);
  },
  async mesa(X) {
    const b = propLive(X.st.d.mesa) && firstBox(X.st.d.mesa), c = b && passCard(X.run, X.st.mesa);
    if (!c) return false;
    // the first time she carries the grill out and the table is set (a
    // cross-fade); later she comes back to look at the cold grill
    const L = cardLeg(c, 1, 16), T = tableSpots(b), m = member(X, "vizinha"), kid = X.P.child ? member(X, "miudo") : null, far = T.guest + T.d * 90, first = !X.D.st.set;
    if (first) give(m, X.S, "grelha", F.jump);
    await dropIn(X, m, L, far, -T.d, first ? F.fwd : F.stand);
    if (first) give(m, X.S, "grelha");
    await walkTo(X, m, L, T.server, first ? F.fwd : F.stand);
    pose(X, m, F.bend, -T.d);
    if (first) give(m, X.S, "grelha", F.bend);
    await wait(X, 900);
    if (first) {
      diaryMark(X.D, "set");
      layDown(X, m, 2000);
      await $(fadeData(X.run, X.st.d.mesa, { set: true, grill: 0 }));
    } else await wait(X, 600);
    pose(X, m, F.stand, T.d);
    if (kid) {
      await dropIn(X, kid, L, far, -T.d);
      await walkTo(X, kid, L, T.guest);
      await wait(X, 1800);
      pose(X, kid, F.stand, T.d);
      await $(goOff(X, kid, T.d));
    } else await wait(X, 1200);
    return goOff(X, m, T.d);
  },
  acender: (X) => atTable(X, X.seq % 2 ? ["adepta", "adepto"] : ["adepto", "adepta"]),
  async amanhecer(X) {
    const b = propLive(X.st.d.mesa) && firstBox(X.st.d.mesa), c = b && passCard(X.run, X.st.mesa);
    if (!c) return false;
    const L = cardLeg(c, 1, 16), T = tableSpots(b), m = member(X, "vizinha", { name: "server" });
    await dropIn(X, m, L, T.server, -T.d);
    await wait(X, 1200);
    pose(X, m, F.bend, -T.d);
    await wait(X, 1200);
    diaryMark(X.D, "grillIn");
    fadeData(X.run, X.st.d.mesa, { grill: null });
    pose(X, m, F.stand, T.d);
    await wait(X, 2500);
    if (propLive(X.st.d.fogo)) { await emberSet(X.run, X.st.d.fogo, "ash"); diaryMark(X.D, "ash"); }
    await wait(X, 1000);
    return goOff(X, m, T.d);
  },
  // One card a sequence (about 20 s): the ash's card first, then the swags'
  // cards in turn from the one after the last swept (st.brushed).
  async varrer(X) {
    const ash = propLive(X.st.d.fogo) && passCard(X.run, X.st.fogo);
    const rest = [...new Set(X.st.swags.filter((el) => ![X.st.trono, X.st.mesa, X.st.fogo].includes(el)))].map((el) => passCard(X.run, el)).filter(Boolean).slice(0, 3);
    const n = +X.D.st.brushed || 0, c = ash || rest[n % rest.length];
    if (!c) return false;
    const m = member(X, "vizinha", { speed: 40 }), L = cardLeg(c, 1, 16), box = ash && firstBox(X.st.d.fogo);
    // beside the ash, never on it; else a stretch of the card
    const stop = box ? box.x + box.w / 2 - 36 : Math.min(L.x1, L.x0 + SWEEP);
    give(m, X.S, "vassoura", F.jump);
    await dropIn(X, m, L, L.x0, 1);
    give(m, X.S, "vassoura");
    while (m.a.x < stop - 4) {
      await walkTo(X, m, L, Math.min(stop, m.a.x + 56), F.fwd);
      pose(X, m, F.bend, 1);
      give(m, X.S, "vassoura", F.bend);
      await wait(X, 450);
      give(m, X.S, "vassoura");
      pose(X, m, F.fwd, 1);
      await wait(X, 300);
    }
    if (box) {
      pose(X, m, F.bend, 1);
      give(m, X.S, "vassoura", F.bend);
      await wait(X, 900);
      diaryMark(X.D, "swept");
      drop1(X.st, "fogo");
      await wait(X, 1200);
    } else diaryMark(X.D, "brushed", n + 1);
    // off with the broom
    give(m, X.S, "vassoura", F.jump);
    return X.C.exit(m.a, 1);
  },
  async tarde(X) {
    const b = propLive(X.st.d.trono) && firstBox(X.st.d.trono), c = b && passCard(X.run, X.st.trono);
    if (!c) return false;
    // side: the side of the stand with more card
    const L = cardLeg(c, 1, 16), side = b.x + b.w / 2 > c.left + c.width / 2 ? -1 : 1, near = (side < 0 ? b.x : b.x + b.w) + side * 32;
    // as far as the card (or the table on it) leaves room: the neighbour 32 px
    // out from the stand's box, the child 36 px beyond her, or no child
    const t = X.st.mesa === X.st.trono && propLive(X.st.d.mesa) && firstBox(X.st.d.mesa);
    let lim = side > 0 ? Math.max(L.x0, L.x1) : Math.min(L.x0, L.x1);
    if (t && (t.x + t.w / 2 - near) * side > 0) lim = side > 0 ? Math.min(lim, t.x - 16) : Math.max(lim, t.x + t.w + 16);
    if ((lim - near) * side < 0) return false;
    const m = member(X, "vizinha"), kid = X.P.child && (lim - near - side * 36) * side >= 0 ? member(X, "miudo") : null;
    const upTo = (v) => (side > 0 ? Math.min(lim, v) : Math.max(lim, v));
    await dropIn(X, m, L, upTo(near + side * 60), -side);
    await walkTo(X, m, L, near);
    if (kid) {
      await dropIn(X, kid, L, upTo(near + side * 80), -side);
      await walkTo(X, kid, L, near + side * 36);
    }
    await wait(X, 1800);
    pose(X, m, F.stand, side);
    if (kid) pose(X, kid, F.stand, side);
    await wait(X, 300);
    await Promise.all([kid && goOff(X, kid, side), X.C.wait(250).then(() => goOff(X, m, side))]);
    return true;
  },
};
// Without cards: the neighbour walks along the bottom of the screen with what
// the scene carries, the child beside her on the child's scenes.
const CARRIES = { fios: "rolo", enfeitar: "rolo", mesa: "jarro", acender: "sardinha", amanhecer: null, varrer: "vassoura", tarde: null };
async function stroll(X) {
  const L = edgeLeg(X.side, 24), m = member(X, "vizinha"), kid = X.P.child && member(X, "miudo"), d = X.side;
  X.C.place(m.a, L.x0, L.y, d);
  if (CARRIES[X.P.scene]) give(m, X.S, CARRIES[X.P.scene]);
  if (kid) X.C.place(kid.a, L.x0 - d * 48, L.y, d);
  return Promise.all([walkTo(X, m, null, L.x1), kid && walkTo(X, kid, null, L.x1 - d * 48)]);
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.sp || (run.sp = { seq: 0, d: {} });
  const seq = st.seq++, D = diaryOf(run, "spDate", {}), P = plan(ctx, D.st, innerWidth < 600), look = LOOKS.of(ctx);
  if (!(await run.settle(1500))) return;
  setup(run, st, P);
  const side = seq % 2 ? -1 : 1, X0 = { run, S, ctx, P, st, D, seq, side, look };
  const k = look.hurry ? LOOKS.HURRY : 1, legs = DANCES.includes(P.scene) ? streetLegs(run, st, side) : null;
  const cards = DECOR.forPass(run.owner).filter((c) => c.el !== ownCard(run));
  const tied = DANCES.includes(P.scene) ? !!legs : cards.length > 0;
  await castPass(run, { side, legs: tied ? legs || [cardLeg(cards[0], 1, 16)] : null, stand: F.stand, speed: 62 * k, cycle: 480 / k }, async (C) => {
    const X = { ...X0, C };
    if (DANCES.includes(P.scene)) {
      const beside = [];
      if (tied && P.scene === "noitada") beside.push(safe(() => atTable(X, ["adepto"])));
      if (tied && P.jump) beside.push(safe(() => jumpFire(X)));
      if (tied && P.scene === "amanhecer") beside.push(safe(() => SCENES.amanhecer(X)));
      await Promise.all([file(X, tied ? legs : null), ...beside]);
    } else if (!tied || (await SCENES[P.scene](X)) === false) await stroll(X);
  });
  await run.sleep(1200);
}

defineSeason({
  id: "sao-pedro-pt",
  name: "São Pedro",
  since: "0.3.4",
  version: 2,
  aka: ["Noitada de São Pedro", "Festas de São Pedro"],
  cultures: ["portugal"],
  date: DATE.fixed(6, 28, 6, 29),
  region: "Porto",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    actor: { name: "a dancer in her apron", select: '[data-sf-actor="tricana"]' },
    decor: { name: "the table at the door", id: "mesa", min: 1 },
  },
  internals: { ART, LIT, FIRE_STATES, F, BODIES, LIGHTS, RUN_UP, CLEAR, FROM, FIRE_CARD, SWEEP, TW, FW, embers, grill, sceneOf, plan, tableSpots },
});
} // end of the show's own code
}

// lambertusfest-de: Lambertusfest in Münster and the Münsterland (17 Sep, dusk and night: a lantern pyramid of green branches, children in a ring round it, a farmer in a blue smock who shares apples)
//
// One evening, dusk and night only.
//   dusk       the ring stands round the pyramid with four lanterns lit; a child
//              runs along another card calling the others out; two children of
//              the ring hang the last two lanterns; the ring steps round.
//   evening    all six lanterns lit; the farmer walks inside the ring and
//              beckons, one child follows him a few steps and comes back; then
//              he sets his basket down and every child gets an apple.
//   small hours (after solar midnight: the next date already) the dressed
//              pyramid unlit and the farmer alone, seeing that all is in order;
//              no children (the show's own scene).
// The ring, the pyramid, the farmer and the apples are one decoration, so they
// keep their places wherever on a card it stands; without a card that can hold
// it the same group stands at the bottom of the screen.
// Weather (the show's own): hoods in rain and storms (the caller takes an
// umbrella), branches and lanterns sway in wind, wider halos in fog, snow on
// heads and branches, scarves in the cold, sweat in the heat. Every lantern is
// a steady glow: it is lit or not, and nothing flickers.

// ---- art
const LF_PAL = { ...PAL, E: "#2f6b34", p: "#b068c8", O: "#ff9a2e", t: "#1f9a96", m: "#e0a81f", c: "#e2c48f", z: "#a8988a", q: "#4a78c4" };

// The pyramid: a narrow pointed frame, two poles crossing at the top, dressed
// with green branches and late flowers. 24 px wide.
function pyramidRows(h) {
  const rows = [];
  for (let y = 0; y < h; y++) {
    const r = Array(24).fill(".");
    if (y < 3) { r[11 - (2 - y)] = "l"; r[12 + (2 - y)] = "l"; if (y === 2) r[11] = r[12] = "b"; }
    else {
      const half = Math.min(12, 1 + Math.floor(((y - 3) * 11) / (h - 4)) + (y % 4 === 2 ? 1 : 0));
      for (let x = 12 - half; x < 12 + half; x++) {
        const n = (x * 7 + y * 13) % 29;
        r[x] = x === 12 - half || x === 11 + half ? "E" : n === 3 ? "y" : n === 17 ? "p" : (x + 2 * y) % 5 < 2 ? "E" : "e";
      }
      if (y >= h - 2) { r[12 - half] = "b"; r[11 + half] = "b"; }
    }
    rows.push(r.join(""));
  }
  return rows;
}
const PYRAMID = pyramidRows(37), PYRAMID_S = pyramidRows(29);

// A lantern, 6 × 8: frames 0 orange, 1 yellow, 2 red, 3 unlit; 4–7 the same
// under a little rain cap.
const lanternRows = (c, core) => ["..kk..", ".kkkk.", `.${c}${c}${c}${c}.`, `${c}${c}${core}${core}${c}${c}`, `${c}${c}${core}${core}${c}${c}`, `${c}${c}${c}${c}${c}${c}`, `.${c}${c}${c}${c}.`, "..kk.."];
const LANTERN_TINTS = [["O", "y"], ["y", "n"], ["r", "O"], ["z", "z"]];
const LANTERN = [...LANTERN_TINTS.map(([c, k]) => lanternRows(c, k)), ...LANTERN_TINTS.map(([c, k]) => fr(lanternRows(c, k), { 0: "aaaaaa" }))];

// A child, 11 × 16, arms out to the neighbours. Frames: 0 standing in the
// ring, 1 a step, 2 a hop, 3 both arms up, 4 walking with arms down, 5 an
// apple held up.
const C_HEAD = ["...aaaaa...", "..aaaaaaa..", "..asssssa..", "..ssksksa..", "...sssss..."];
const C_ARMS = ["...QQQQQ...", "sQQQQQQQQQs", "...QQQQQ...", "...QQQQQ...", "..QQQQQQQ.."];
const C_DOWN = ["...QQQQQ...", "..QQQQQQQ..", ".Q.QQQQQ.Q.", ".s.QQQQQ.s.", "..QQQQQQQ.."];
const C_LEGS = {
  stand: ["...kk.kk...", "...kk.kk...", "...kk.kk...", "...kk.kk...", "..aaa.aaa..", "..........."],
  stride: ["...kk.kk...", "..kk...kk..", "..kk...kk..", ".kk.....kk.", ".aaa...aaa.", "..........."],
  tuck: ["..kkk.kkk..", "..kk...kk..", "..aaa.aaa..", "...........", "...........", "..........."],
};
const child = (head, body, legs) => [...head, ...body, ...C_LEGS[legs]];
const C_UP = [".s.aaaaa.s.", ".Qaaaaaaaq.", ".Qasssssaq.", ".Qssksksaq.", "..QsssssQ.."].map((r) => r.replace(/q/g, "Q"));
const CHILD = [
  child(C_HEAD, C_ARMS, "stand"),
  child(C_HEAD, C_ARMS, "stride"),
  child(C_HEAD, C_ARMS, "tuck"),
  child(C_UP, C_DOWN.map((r, i) => (i === 2 || i === 3 ? "...QQQQQ..." : r)), "stand"),
  child(C_HEAD, C_DOWN, "stride"),
  child(fr(C_HEAD, { 2: "..asssssas.", 3: "..ssksksaQ.", 4: "...sssss.Q." }), fr(C_DOWN, { 0: "...QQQQQQQ.", 2: ".Q.QQQQQ...", 3: ".s.QQQQQ..." }), "stand"),
];
const CHILD_FR = { stand: 0, step: 1, hop: 2, up: 3, walk: 4, apple: 5 };
// The child who calls the others out: 0–3 running, 4 a hop, 5 calling up with
// a hand by the mouth, 6 standing.
const RUN_STAND = child(C_HEAD, C_DOWN, "stand"), RUN_STRIDE = child(C_HEAD, C_DOWN, "stride");
const RUNNER = [
  RUN_STRIDE, RUN_STAND, RUN_STRIDE, RUN_STAND, child(C_HEAD, C_DOWN, "tuck"),
  child(fr(C_HEAD, { 2: "..assssss..", 3: "..ssksksss.", 4: "...sssskQQ." }), fr(C_DOWN, { 0: "...QQQQQQ..", 2: ".Q.QQQQQ...", 3: ".s.QQQQQ..." }), "stand"),
  RUN_STAND,
];
const KID_PALS = [{ ...LF_PAL, Q: LF_PAL.r }, { ...LF_PAL, Q: LF_PAL.t }, { ...LF_PAL, Q: LF_PAL.m }];

// The farmer, 14 × 22, facing right: a dark flat cap, a red neckerchief, a
// broad blue smock, pale wooden clogs with turned-up toes, a tall wicker
// basket of apples on his back. Frames: 0 standing, 1–2 walking, 3 beckoning,
// 4 reaching up, 5 standing without the basket.
const F_TOP = [
  "..............", ".rr.r.........", "rrrrrr........", "bbbbbb.kkkk...", "lblblb.kkkkkk.", "blblbl.ssss...", "lblblb.ssks...", "blblbl.ssss...",
];
const F_MID = ["lblblbqrrrq...", "blblblqqrrqq..", "lblblqqqqqqq..", "blblbqqqqqqqq.", ".bbbbqqqqqqsq.", "....qqqqqqqss.", "....qqqqqqq...", "....qqqqqqq..."];
const F_LEGS = {
  stand: [".....kk.kk....", ".....kk.kk....", ".....kk.kk....", "..........c...", ".....cc.ccc...", "....ccc.cccc.."].filter((r) => r !== "..........c..."),
  walk: [".....kk.kk....", "....kk...kk...", "...kk.....kk..", "...cc.....ccc.", "..ccc.....cccc"],
};
const farmer = (mid, legs, top = F_TOP) => [...top, ...mid, ...F_LEGS[legs], ".............."];
const F_BARE = F_TOP.map((r, i) => (i < 3 ? ".............." : "......." + r.slice(7)));
const FARMER = [
  farmer(F_MID, "stand"), farmer(F_MID, "walk"), farmer(F_MID, "stand"),
  farmer(fr(F_MID, { 0: "lblblbqrrrq..s", 1: "blblblqqrrqqqq", 2: "lblblqqqqqqqq.", 4: ".bbbbqqqqqq...", 5: "....qqqqqqq..." }), "stand"),
  farmer(fr(F_MID, { 0: "lblblbqrrrqqq.", 1: "blblblqqrrqq..", 4: ".bbbbqqqqqq...", 5: "....qqqqqqq..." }), "stand", fr(F_TOP, { 3: "bbbbbb.kkkk.s.", 4: "lblblb.kkkkkkq", 5: "blblbl.ssss.q.", 6: "lblblb.ssks.q.", 7: "blblbl.ssssqq." })),
  farmer(F_MID.map((r) => "....." + r.slice(5)), "stand", F_BARE),
];
const F_FR = { stand: 0, walk: 1, beckon: 3, reach: 4, bare: 5 };
const BASKET = [".rr.r.", "rrrrrr", "bbbbbb", "lblblb", "blblbl", "lblblb", "blblbl", ".bbbb."];
const APPLE = ["..e.", ".rr.", "rnrr", "rrrr", ".rr."];
const NOTE = ["...kk", "...k.k", "...k..", ".kkk..", "kkkk..", ".kk..."].map((r) => r.padEnd(6, "."));
const NOTE_LIGHT = NOTE.map((r) => r.replace(/k/g, "n"));

// Overlays on the outlined grids (ring: false).
const onGrid = (frames, pick) => frames.map((f) => {
  const W = f[0].length, row = ".".repeat(W + 2);
  return [row, ...f.map((r, y) => `.${[...r].map((c, x) => pick(c, x, y, f) || ".").join("")}.`), row];
});
const headTop = (f) => f.findIndex((r) => /[^.]/.test(r.slice(3, 8)));
const hood = (frames) => onGrid(frames, (c, x, y, f) => {
  const t = headTop(f), r = y - t;
  return c !== "." && r >= 0 && x >= 2 && x <= 8 && (r < 2 || (r < 5 && (x <= 2 || x >= 8))) ? "u" : null;
});
const farmerHood = (frames) => onGrid(frames, (c, x, y) => (c !== "." && x >= 7 && (y === 3 || y === 4 || (y > 4 && y < 8 && x === 7)) ? "E" : null));
const scarf = (frames) => onGrid(frames, (c, x, y, f) => { const r = y - headTop(f); return c !== "." && x >= 3 && x <= 7 && (r === 5 || (r === 6 && x === 3)) ? (x % 2 ? "n" : "e") : null; });
const shades = (frames) => onGrid(frames, (c, x, y, f) => (y - headTop(f) === 3 && x >= 3 && x <= 8 && c !== "." ? "k" : null));

const ART = {
  pyramid: { frames: [PYRAMID], pal: LF_PAL },
  pyramidSnow: { frames: snowTop([PYRAMID], { maxRow: 99, thick: 2 }), ring: false, pal: LF_PAL },
  pyramidSmall: { frames: [PYRAMID_S], pal: LF_PAL },
  pyramidSmallSnow: { frames: snowTop([PYRAMID_S], { maxRow: 99, thick: 2 }), ring: false, pal: LF_PAL },
  lantern: { frames: LANTERN, pal: LF_PAL },
  child0: { frames: CHILD, pal: KID_PALS[0] },
  child1: { frames: CHILD, pal: KID_PALS[1] },
  child2: { frames: CHILD, pal: KID_PALS[2] },
  childHood: { frames: hood(CHILD), ring: false, pal: LF_PAL },
  childSnow: { frames: snowTop(CHILD, { maxRow: 2, rel: true }), ring: false, pal: LF_PAL },
  childScarf: { frames: scarf(CHILD), ring: false, pal: LF_PAL },
  runner: { frames: RUNNER, pal: KID_PALS[2] },
  runnerSnow: { frames: snowTop(RUNNER, { maxRow: 2, rel: true }), ring: false, pal: LF_PAL },
  runnerShades: { frames: shades(RUNNER), ring: false, pal: LF_PAL },
  runnerScarf: { frames: scarf(RUNNER), ring: false, pal: LF_PAL },
  farmer: { frames: FARMER, pal: LF_PAL },
  farmerHood: { frames: farmerHood(FARMER), ring: false, pal: LF_PAL },
  farmerSnow: { frames: snowTop(FARMER, { maxRow: 3 }), ring: false, pal: LF_PAL },
  basket: { frames: [BASKET], pal: LF_PAL },
  apple: { frames: [APPLE], pal: LF_PAL },
  note: { frames: [NOTE], ring: false, pal: LF_PAL },
  noteLight: { frames: [NOTE_LIGHT], ring: false, pal: LF_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scene of a sequence; null by dawn, morning and afternoon (the part does
// not play then).
function sceneOf(ctx) {
  const ph = ctx.phase;
  if (ph === "dusk") return "dusk";
  if (ph === "night") return ctx.rising === true ? "small" : "evening";
  return ph ? null : "evening";
}
// st: what the date has seen (hung: the last two lanterns are up).
function plan(ctx, st = {}) {
  const scene = sceneOf(ctx) || "evening", look = LOOKS.of(ctx), f = ctx.family, wind = windOf(ctx);
  const storm = f === "storm", quick = look.hurry;
  return {
    scene,
    kids: scene !== "small",
    farmer: scene !== "dusk",
    lit: scene === "small" ? 0 : scene === "evening" || st.hung ? 6 : 4,
    hoods: look.acc === "umbrella",
    snow: look.acc === "snow",
    scarves: ctx.band === "cold" || ctx.band === "freezing",
    stepMs: quick ? 420 : ctx.band === "hot" ? 800 : 620,
    stepPx: storm ? 2 : 4,
    stamp: ctx.band === "freezing",
    splash: f === "rain" || storm,
    sway: wind >= 2 ? wind : 0,
    halo: f === "fog" ? 46 : ctx.phase === "night" && (f === "clear" || f === "partly") ? 26 : 32,
    caps: f === "rain",
    tuck: storm ? 2 : 0,
    beckonMs: f === "exceptional" ? 900 : 1600,
  };
}

// ---- where everything stands (px in the group's box)
const KW = 26, FW = 32, PW = 52, EDGE = 4, LANE = 40;
const KID_H = 36, FARMER_H = 48;
// The three sizes: children on each side of the pyramid.
const TIERS = [3, 2, 1];
const widthOf = (n) => 2 * (n * KW + LANE + EDGE) + PW;
const TALL = 80, LOW = 64; // the box's height, with the tall pyramid and the low one
function layout(n) {
  const W = widthOf(n), C = W / 2, inner = PW / 2 + LANE;
  const kids = [];
  for (const side of [-1, 1]) for (let i = 0; i < n; i++) kids.push({ side, i, x: side < 0 ? C - inner - KW * (i + 1) : C + inner + KW * i });
  return { W, C, kids, farmerX: (lane) => (lane < 0 ? C - inner + (LANE - FW) / 2 : C + PW / 2 + (LANE - FW) / 2) };
}
// Where the lanterns hang: [x from the pyramid's middle, y from the box's foot].
const HANG = {
  tall: [[0, 62], [-7, 44], [7, 44], [-15, 24], [0, 24], [15, 24]],
  low: [[0, 52], [-7, 37], [7, 37], [-15, 21], [0, 21], [15, 21]],
};
const LAST = [1, 2]; // the two lanterns hung at dusk

// ---- the group's picture, built from its data alone (a redraw keeps it)
function fresh(n, h, p, lane = 1) {
  const L = layout(n);
  return {
    n, h, p, lane, lit: p.lit, apples: false, basket: false, farmerFrame: F_FR.stand, face: -lane,
    x: { farmer: L.farmerX(lane), ...Object.fromEntries(L.kids.map((k, j) => [`k${j}`, k.x])) },
    frame: {}, faces: {}, arms: [true, true],
  };
}
const flip = (d) => `position:absolute;inset:0;transform:scaleX(${d < 0 ? -1 : 1})`;
function html(S, data) {
  const { n, h, p } = data, L = layout(n), tall = h === TALL, C = L.C;
  const pyr = tall ? S.pyramid : S.pyramidSmall, snow = tall ? S.pyramidSnow : S.pyramidSmallSnow;
  let out = "";
  // the joined hands running on behind the pyramid's foot
  if (p.kids) for (const [j, side] of [-1, 1].entries()) {
    out += `<div data-lf="arm" data-i="${j}" style="position:absolute;left:${side < 0 ? C - PW / 2 - LANE : C + 12}px;top:${h - KID_H + 14}px;width:${LANE + PW / 2 - 12}px;height:0;border-top:2px dashed ${PAL.a};opacity:.75;visibility:${data.arms[j] ? "" : "hidden"}"></div>`;
  }
  out += `<div data-lf="pyramid" style="position:absolute;left:${C - pyr.w / 2}px;top:${h - pyr.h + 2}px;width:${pyr.w}px;height:${pyr.h}px;transform-origin:50% 100%;z-index:2">`
    + frameHtml(pyr, 0, 0, 0) + (p.snow ? frameHtml(snow, 0, 0, 0, { attrs: 'data-look="snow"' }) : "") + "</div>";
  const lamp = S.lantern;
  HANG[tall ? "tall" : "low"].forEach(([dx, up], i) => {
    // by dusk the two in LAST are not up yet
    if (data.lit === 4 && LAST.includes(i)) return;
    const lit = data.lit > 0, tint = i % 3;
    const x = C + dx * (p.tuck ? 0.7 : 1) - lamp.w / 2, y = h - up - lamp.h / 2;
    out += `<div data-lf="lantern" data-i="${i}" data-lit="${lit ? 1 : 0}" style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${lamp.w}px;height:${lamp.h}px;transform-origin:50% 0;z-index:3">`
      + (lit ? steadyGlowHtml(p.halo, lamp.w / 2, lamp.h / 2, { opacity: 0.85 }) : "") + frameHtml(lamp, (lit ? tint : 3) + (p.caps ? 4 : 0), 0, 0) + "</div>";
  });
  const figure = (key, sp, x, y, f, face, overlays, kind, extra = "") => `<div data-lf="${kind}" data-key="${key}" style="position:absolute;left:0;top:${y}px;width:${sp.w}px;height:${sp.h}px;transform:translate(${Math.round(x)}px,0px);z-index:4">`
    + `<div class="face" style="${flip(face)}">${frameHtml(sp, f, 0, 0)}${overlays.map(([look, s]) => frameHtml(s, f, 0, 0, { attrs: `data-look="${look}"` })).join("")}</div>${extra}</div>`;
  if (p.kids) L.kids.forEach((k, j) => {
    const key = `k${j}`, sp = S[`child${j % 3}`];
    const over = [p.hoods && ["hood", S.childHood], p.snow && ["snow", S.childSnow], p.scarves && ["scarf", S.childScarf]].filter(Boolean);
    const apple = `<div data-lf="apple" style="position:absolute;left:${data.faces[key] < 0 ? 0 : 18}px;top:-2px;width:${S.apple.w}px;height:${S.apple.h}px;opacity:${data.apples ? 1 : 0}">${frameHtml(S.apple, 0, 0, 0)}</div>`;
    out += figure(key, sp, data.x[key], h - KID_H + 2, data.frame[key] != null ? data.frame[key] : data.apples ? CHILD_FR.apple : CHILD_FR.stand, data.faces[key] || 1, over, "kid", apple);
  });
  if (p.farmer) {
    const over = [p.hoods && ["hood", S.farmerHood], p.snow && ["snow", S.farmerSnow]].filter(Boolean);
    out += figure("farmer", S.farmer, data.x.farmer, h - FARMER_H + 2, data.farmerFrame, data.face, over, "farmer");
    if (data.basket) out += `<div data-lf="basket" style="position:absolute;left:${Math.round(data.x.farmer + (data.face > 0 ? 0 : FW - S.basket.w))}px;top:${h - S.basket.h + 2}px;width:${S.basket.w}px;height:${S.basket.h}px;z-index:5">${frameHtml(S.basket, 0, 0, 0)}</div>`;
  }
  return `<div data-lf="group" data-scene="${p.scene}" data-n="${n}" style="position:absolute;left:0;top:0;width:${L.W}px;height:${h}px">${out}</div>`;
}

// ---- cards
// The card for the group: the widest tier some card has room for, the tall
// pyramid before the low one; empty spots above come first.
function cardFor(cards, vh) {
  for (const n of TIERS) for (const h of [TALL, LOW]) {
    const fit = cards.filter((c) => c.width >= widthOf(n) + 12 && c.top > 0 && c.top < vh * 0.9 && (c.room == null || c.room >= h - 2));
    if (fit.length) return { card: blankFirst(byTop(fit), { w: widthOf(n), up: h - 2 })[0], n, h };
  }
  return null;
}
// A card for the child who calls: not the group's, and nowhere near the group.
function callCard(cards, own, box) {
  const clear = (c) => !box || c.left >= box.x + box.w || c.left + c.width <= box.x || Math.abs(c.top - (box.y + box.h)) >= TALL + 8;
  return blankFirst(byTop(cards.filter((c) => c.el !== own && c.width >= 120 && c.top > 0 && c.top < innerHeight - 8 && clear(c))), { w: 40, up: 60 })[0] || null;
}

// ---- the group on screen: a decoration, or at the bottom of the screen
function groupOn(run, S, p) {
  let d = run.lfGroup;
  if (d && !d.dead && d.boxes.size) return d;
  if (d && !d.dead) DECOR.retire(d);
  const found = cardFor(DECOR.forDecor(run.owner), innerHeight);
  if (!found) return (run.lfGroup = null);
  const { card, n, h } = found;
  d = run.decorate({
    id: "ring", zone: "centre-top", at: 0.5, w: widthOf(n), h, inset: 6, sink: 2,
    data: { ...fresh(n, h, p), card: card.el },
    pick: (cards, me) => cards.filter((c) => c.el === me.data.card).slice(0, 1),
    draw: (box) => { box.el.innerHTML = html(S, box.data); sway_(run, box.el, box.data.p); },
    grow: (box) => settleIn(run, box, { ms: 500 }),
  });
  return (run.lfGroup = d);
}
// Branches and lanterns in the wind (the glow moves with its lantern, steady).
function sway_(run, root, p) {
  if (!p.sway) return;
  const s = WIND_SWAY[p.sway];
  root.querySelectorAll('[data-lf="lantern"]').forEach((el, i) => run.fx(el, [{ transform: "rotate(-3deg)" }, { transform: "rotate(3deg)" }], { duration: s.ms, iterations: Infinity, direction: "alternate", delay: -i * 170, easing: "ease-in-out" }));
}
// The same group without a card: fixed at the bottom middle of the screen.
function stageGroup(run, S, p) {
  const n = TIERS.find((k) => widthOf(k) + 16 <= innerWidth) || 1, data = fresh(n, TALL, p);
  const el = run.actor(S.pyramid, "ring-stage");
  el.dataset.sfFixed = "";
  el.style.width = `${widthOf(n)}px`;
  el.style.height = `${TALL}px`;
  const x = Math.round((innerWidth - widthOf(n)) / 2), y = innerHeight - TALL - 2;
  el.style.transform = `translate(${x}px,${y}px)`;
  el.fl.innerHTML = html(S, data);
  sway_(run, el, p);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
  return { data, el, root: () => el, origin: () => ({ x, y, card: null }), redraw: () => { el.fl.innerHTML = html(S, data); sway_(run, el, p); } };
}
// One handle on the group wherever it stands: its data, its element now, its
// place now.
function handle(run, d) {
  const box = () => firstBox(d);
  return { data: d.data, root: () => (box() ? box().el : null), origin: () => box(), redraw: () => DECOR.redraw(d), d };
}

// ---- moving the figures of the group
const q = (G, sel) => { const r = G.root(); return r && r.querySelector(sel); };
const fig = (G, key) => q(G, `[data-key="${key}"]`);
function pose(G, key, f, face) {
  if (key === "farmer") { G.data.farmerFrame = f; if (face) G.data.face = face; } else { G.data.frame[key] = f; if (face) G.data.faces[key] = face; }
  const el = fig(G, key);
  if (!el) return;
  const fc = el.querySelector(".face");
  if (face) fc.style.transform = `scaleX(${face < 0 ? -1 : 1})`;
  for (const box of fc.children) box.querySelector("img").style.transform = `translateX(${-f * box.offsetWidth}px)`;
}
// Figure key to x in ms, walking (frames cycle) or in one hop.
async function go(run, G, key, x, ms, o = {}) {
  const from = G.data.x[key], el = fig(G, key);
  let an = null, loops = [];
  if (el) {
    const mid = o.hop ? [{ transform: `translate(${Math.round((from + x) / 2)}px,${-o.hop}px)`, offset: 0.5 }] : [];
    an = run.fx(el, [{ transform: `translate(${Math.round(from)}px,0px)` }, ...mid, { transform: `translate(${Math.round(x)}px,0px)` }], { duration: ms, fill: "forwards" });
    if (o.walk) loops = [...el.querySelector(".face").children].map((b) => run.loop(b.querySelector("img"), b.offsetWidth, o.cycle || 420, 2, o.walk));
  }
  const ok = await run.sleep(ms);
  loops.forEach((l) => l.cancel());
  G.data.x[key] = x;
  const now = fig(G, key);
  if (now) now.style.transform = `translate(${Math.round(x)}px,0px)`;
  if (an) an.cancel();
  return ok;
}
const kidKeys = (G) => layout(G.data.n).kids.map((k, j) => ({ ...k, key: `k${j}` }));
// The ring steps: all together one way and back, hands joined.
async function ringSteps(run, G, p, steps) {
  const kids = kidKeys(G), seq = [1, 0, -1, 0];
  for (let s = 0; s < steps; s++) {
    const k = seq[s % 4], d = seq[s % 4] - seq[(s + 3) % 4] < 0 ? -1 : 1;
    kids.forEach((c) => pose(G, c.key, s % 2 ? CHILD_FR.hop : CHILD_FR.step, d));
    if (p.splash && s % 2 === 0) { const b = G.origin(); if (b) for (const c of kids) puff(run, b.x + G.data.x[c.key] + KW / 2, b.y + G.data.h - 2, { n: 2, spread: 8, colour: "#bcd8f5", fixed: !G.d }); }
    const hop = p.stamp && s === 2 ? 7 : 3;
    const moves = kids.map((c) => go(run, G, c.key, c.x + k * p.stepPx, p.stepMs, { hop }));
    if ((await Promise.all(moves)).includes(false)) return false;
  }
  for (const c of kids) { pose(G, c.key, CHILD_FR.stand, 1); }
  const back = await Promise.all(kids.map((c) => go(run, G, c.key, c.x, 200)));
  return !back.includes(false);
}
function notes(run, S, ctx, G) {
  const b = G.origin();
  if (!b) return;
  const sp = ctx.dark ? S.noteLight : S.note;
  for (const [i, dx] of [-34, 30].entries()) rise(run, run.stage, sp, b.x + layout(G.data.n).C + dx, b.y + G.data.h - KID_H - 2, { delay: i * 700, up: 26, clear: true });
}
function breathe(run, G, ctx) {
  const b = G.origin();
  if (!b) return;
  const at = [...(G.data.p.kids ? kidKeys(G).map((c) => [G.data.x[c.key] + KW / 2, KID_H - 14]) : []), ...(G.data.p.farmer ? [[G.data.x.farmer + 22, FARMER_H - 16]] : [])];
  const some = at.filter((_, i) => i % 2 === 0);
  for (const [x, up] of some) {
    if (ctx.band === "freezing") breath(run, b.x + x, b.y + G.data.h - up, { fixed: !G.d });
    else if (LOOKS.of(ctx).sweat) sweat(run, b.x + x, b.y + G.data.h - up - 6, { fixed: !G.d });
  }
}

// The hands behind the pyramid: side 0 (left), 1 (right) or both.
function joinArms(G, on, side = null) {
  for (const j of side === null ? [0, 1] : [side]) {
    G.data.arms[j] = on;
    const arm = q(G, `[data-lf="arm"][data-i="${j}"]`);
    if (arm) arm.style.visibility = on ? "" : "hidden";
  }
}
// The two children beside the pyramid let go, lift the last lanterns into
// place and join the ring again in their own places.
async function hangLanterns(run, S, G, D) {
  const C = layout(G.data.n).C, inner = kidKeys(G).filter((c) => c.i === 0), tall = G.data.h === TALL;
  joinArms(G, false);
  inner.forEach((c) => pose(G, c.key, CHILD_FR.walk, -c.side));
  const near = (c) => (c.side < 0 ? C - PW / 2 - KW : C + PW / 2);
  if ((await Promise.all(inner.map((c) => go(run, G, c.key, near(c), 900, { walk: CHILD_FR.step })))).includes(false)) return false;
  inner.forEach((c) => pose(G, c.key, CHILD_FR.up, -c.side));
  // each lantern goes from the child's hands to its own place, lit all the way
  const lamp = S.lantern, moving = [];
  for (const [j, c] of inner.entries()) {
    const i = LAST[c.side < 0 ? 0 : 1], [dx, up] = HANG[tall ? "tall" : "low"][i];
    const to = { x: C + dx - lamp.w / 2, y: G.data.h - up - lamp.h / 2 }, from = { x: near(c) + KW / 2 - lamp.w / 2 - c.side * 6, y: G.data.h - KID_H - 8 };
    const root = q(G, '[data-lf="group"]');
    if (!root) continue;
    root.insertAdjacentHTML("beforeend", `<div data-lf="carried" data-lit="1" style="position:absolute;left:0;top:0;width:${lamp.w}px;height:${lamp.h}px;z-index:6;transform:translate(${Math.round(from.x)}px,${Math.round(from.y)}px)">${steadyGlowHtml(G.data.p.halo, lamp.w / 2, lamp.h / 2, { opacity: 0.85 })}${frameHtml(lamp, (i % 3) + (G.data.p.caps ? 4 : 0), 0, 0)}</div>`);
    const el = root.lastElementChild;
    run.fx(el, [{ transform: `translate(${Math.round(from.x)}px,${Math.round(from.y)}px)` }, { transform: `translate(${Math.round(from.x)}px,${Math.round(from.y)}px)`, offset: 0.45 }, { transform: `translate(${Math.round(to.x)}px,${Math.round(to.y)}px)` }], { duration: 1600, delay: j * 200, fill: "forwards", easing: "ease-in-out" });
    moving.push(el);
  }
  if (!(await run.sleep(2000))) return false;
  G.data.lit = 6;
  diaryMark(D, "hung");
  G.redraw();
  inner.forEach((c) => pose(G, c.key, CHILD_FR.walk, c.side));
  if ((await Promise.all(inner.map((c) => go(run, G, c.key, c.x, 900, { walk: CHILD_FR.step })))).includes(false)) return false;
  inner.forEach((c) => pose(G, c.key, CHILD_FR.stand, 1));
  joinArms(G, true);
  return true;
}

// The farmer walks behind the pyramid to the other lane.
async function crossOver(run, G, ms) {
  const L = layout(G.data.n), to = -G.data.lane;
  pose(G, "farmer", F_FR.stand, to);
  const el = fig(G, "farmer");
  if (el) el.style.zIndex = "1";
  if (!(await go(run, G, "farmer", L.farmerX(to), ms, { walk: F_FR.walk }))) return false;
  G.data.lane = to;
  const now = fig(G, "farmer");
  if (now) now.style.zIndex = "4";
  pose(G, "farmer", F_FR.stand, -to);
  return true;
}
// He beckons; the child beside him follows him a few steps and comes back.
async function beckon(run, G, p) {
  const side = G.data.lane, c = kidKeys(G).find((k) => k.side === side && k.i === 0);
  pose(G, "farmer", F_FR.beckon, side);
  pose(G, c.key, CHILD_FR.stand, -side);
  if (!(await run.sleep(p.beckonMs))) return false;
  joinArms(G, false, side < 0 ? 0 : 1);
  if (!(await crossOver(run, G, 1800))) return false;
  pose(G, c.key, CHILD_FR.walk, -side);
  if (!(await go(run, G, c.key, c.x - side * (LANE - p.stepPx - 4), 1200, { walk: CHILD_FR.step }))) return false;
  pose(G, c.key, CHILD_FR.hop, -side);
  if (!(await run.sleep(700))) return false;
  pose(G, c.key, CHILD_FR.walk, side);
  if (!(await go(run, G, c.key, c.x, 1200, { walk: CHILD_FR.step }))) return false;
  pose(G, c.key, CHILD_FR.stand, 1);
  joinArms(G, true);
  return true;
}
// The basket set down, an apple to every child.
async function apples(run, S, G) {
  G.data.basket = true;
  G.data.farmerFrame = F_FR.bare;
  G.redraw();
  if (!(await run.sleep(700))) return false;
  pose(G, "farmer", F_FR.reach);
  const root = q(G, '[data-lf="group"]'), from = { x: G.data.x.farmer + (G.data.face > 0 ? 0 : FW - 16), y: G.data.h - 20 };
  if (root) kidKeys(G).forEach((c, j) => {
    const to = { x: G.data.x[c.key] + 18, y: G.data.h - KID_H };
    const el = frameEl(S.apple, 0, 0, 0, { attrs: 'data-lf="toss"' });
    root.appendChild(el);
    el.style.zIndex = "6";
    run.fx(el, arcFrames(from, to, 18, (x, y) => ({ transform: `translate(${Math.round(x)}px,${Math.round(y)}px)` }), 8), { duration: 700, delay: j * 220, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
  });
  if (!(await run.sleep(800 + 220 * 2 * G.data.n))) return false;
  G.data.apples = true;
  for (const c of kidKeys(G)) pose(G, c.key, CHILD_FR.apple, 1);
  if (G.root()) G.root().querySelectorAll('[data-lf="apple"]').forEach((a) => { a.style.opacity = "1"; });
  if (!(await run.sleep(2800))) return false;
  G.data.basket = false;
  G.data.farmerFrame = F_FR.stand;
  G.redraw();
  return run.sleep(600);
}
// The apples of the last song go into the pockets.
function pocket(G) {
  if (!G.data.apples) return;
  G.data.apples = false;
  G.data.frame = {};
  G.redraw();
}

// ---- the child who calls the others out
const CALLER = { name: "caller" };
async function call(run, S, ctx, legs, side) {
  const look = LOOKS.of(ctx), sp = S.runner;
  await castPass(run, { legs, speed: 80 * (look.hurry ? LOOKS.HURRY : 1), cycle: 420, jump: 4, stand: 6 }, async (C, ls) => {
    const L = ls ? ls[0] : legs.edge, x0 = L.x0, mid = x0 + (L.x1 - x0) * 0.5;
    const a = C.actor(sp, CALLER.name, {
      dress: (el) => {
        LOOKS.dress(run, el, look, { umbrella: [3, -19], strips: { snow: S.runnerSnow, shades: S.runnerShades }, mouth: [6, 10] });
        if (ctx.band === "cold" || ctx.band === "freezing") run.wear(el, S.runnerScarf, null, null, "scarf");
      },
    });
    const at = (x) => C.at(a, x, L.y);
    C.place(a, x0, L.y, side);
    C.pose(a, 6, side);
    if (!(await C.move(a.el, [{ ...at(x0), opacity: 0 }, { ...at(x0), opacity: 1 }], 500))) return;
    if (!(await C.walk(a, L, mid))) return;
    if (look.slip && Math.abs(L.x1 - x0) > 160) { C.pose(a, 4, side); if (!(await C.wait(600))) return; }
    for (let k = 0; k < 2; k++) {
      C.pose(a, 5, side);
      rise(run, run.stage, ctx.dark ? S.noteLight : S.note, a.x + side * 12, L.y - KID_H, { clear: true, up: 24, dx: side * 10 });
      if (!(await C.wait(900))) return;
      C.pose(a, 6, side);
      if (!(await C.move(a.el, [at(a.x), { ...at(a.x), transform: C.at(a, a.x, L.y - 8).transform }, at(a.x)], 420))) return;
    }
    if (!(await C.walk(a, L, L.x1))) return;
    await C.move(a.el, [{ ...at(L.x1), opacity: 1 }, { ...at(L.x1), opacity: 0 }], 500);
  });
}
// The stretch the caller runs: a card of its own, or (without any card) the
// bottom edge up to short of the group.
function callLegs(run, G, side) {
  const cards = DECOR.forPass(run.owner), b = G.origin();
  if (G.d) {
    const c = callCard(cards, G.data.card, b);
    if (!c) return null;
    const x0 = side > 0 ? c.l + 20 : c.r - 20, x1 = side > 0 ? c.r - 20 : c.l + 20;
    return [{ c, x0, x1, y: c.top - (c.cap ? 2 : 0) }];
  }
  if (innerWidth < 400 || !b) return null;
  const end = side > 0 ? b.x - 24 - KW / 2 : b.x + widthOf(G.data.n) + 24 + KW / 2;
  const x0 = side > 0 ? 20 : innerWidth - 20;
  return (end - x0) * side > 30 ? [{ c: null, x0, x1: end, y: innerHeight - 2 }] : null;
}

// ---- the sequence
async function play(run, ctx) {
  const S = sprites(), D = diaryOf(run, "lambertusDate"), p = plan(ctx, D.st);
  if (!(await run.settle(1500))) return;
  run.lfPass = (run.lfPass || 0) + 1;
  const side = run.lfPass % 2 ? 1 : -1;
  const d = groupOn(run, S, p);
  const G = d ? handle(run, d) : stageGroup(run, S, p);
  try {
    // the hour and the weather move on; what has been seen stays
    const lane = G.data.lane, was = G.data.p;
    if (was.scene !== p.scene) Object.assign(G.data, fresh(G.data.n, G.data.h, p, lane), { card: G.data.card });
    else { pocket(G); G.data.p = p; G.data.lit = Math.max(G.data.lit, p.lit); }
    G.redraw();
    if (!(await run.sleep(600))) return;
    breathe(run, G, ctx);
    if (p.scene === "small") await night(run, G);
    else if (p.scene === "dusk") await dusk(run, S, ctx, G, D, side);
    else await evening(run, S, ctx, G);
  } finally {
    if (!d) G.el.remove();
  }
}
async function dusk(run, S, ctx, G, D, side) {
  const p = G.data.p, legs = callLegs(run, G, side);
  const caller = legs ? call(run, S, ctx, legs, side) : Promise.resolve();
  const ring = (async () => {
    notes(run, S, ctx, G);
    if (!(await ringSteps(run, G, p, 8))) return;
    if (G.data.lit < 6 && !(await hangLanterns(run, S, G, D))) return;
    breathe(run, G, ctx);
    notes(run, S, ctx, G);
    await ringSteps(run, G, p, 12);
  })();
  await Promise.all([caller, ring]);
}
async function evening(run, S, ctx, G) {
  const p = G.data.p;
  notes(run, S, ctx, G);
  if (!(await ringSteps(run, G, p, 8))) return;
  breathe(run, G, ctx);
  if (!(await beckon(run, G, p))) return;
  if (!(await apples(run, S, G))) return;
  breathe(run, G, ctx);
  notes(run, S, ctx, G);
  await ringSteps(run, G, p, 4);
}
// The small hours: the farmer alone sees that all is in order.
async function night(run, G) {
  if (!(await run.sleep(2000))) return;
  if (!(await crossOver(run, G, 2600))) return;
  pose(G, "farmer", F_FR.reach);
  const pyr = q(G, '[data-lf="pyramid"]');
  if (pyr) run.fx(pyr, [{ transform: "rotate(0deg)" }, { transform: "rotate(1.5deg)" }, { transform: "rotate(-1deg)" }, { transform: "rotate(0deg)" }], { duration: 1200, delay: 500 });
  if (!(await run.sleep(2200))) return;
  G.data.basket = true;
  G.data.farmerFrame = F_FR.bare;
  G.redraw();
  if (!(await run.sleep(2400))) return;
  pose(G, "farmer", F_FR.reach);
  if (!(await run.sleep(2000))) return;
  G.data.basket = false;
  G.data.farmerFrame = F_FR.stand;
  G.redraw();
  if (!(await run.sleep(1500))) return;
  await crossOver(run, G, 2600);
}

defineSeason({
  id: "lambertusfest-de",
  name: "Lambertusfest",
  since: "0.3.3",
  aka: ["Lambertussingen", "Käskenspiel"],
  cultures: ["germany"],
  date: DATE.fixed(9, 17),
  region: ["North Rhine-Westphalia"],
  parts: { lead: { days: 0 }, day: { phases: ["dusk", "night"] }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dusk" },
    actor: { name: "the child who calls", select: '[data-sf-actor="caller"]' },
    decor: { name: "the ring round the lantern pyramid", id: "ring", min: 1 },
  },
  internals: { LAST, ART, LF_PAL, CHILD, CHILD_FR, FARMER, F_FR, RUNNER, PYRAMID, PYRAMID_S, LANTERN, BASKET, APPLE, HANG, TIERS, TALL, LOW, KW, FW, PW, LANE, widthOf, layout, fresh, sceneOf, plan, cardFor, callCard, sprites },
});

// Skyfolk 0.3.4, show file "korindjanje-rs": built from src/seasons/korindjanje-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "korindjanje-rs";
export const helpers = ["diary","doors","route","spots"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, PAL, STOP, WILD, actorAt, blankFirst, bob, cardSpots, castPass, cell, defineSeason, diaryMark, diaryOf, evening, frameHtml, grid, inHand, lampsLit, lazyArt, onActor, out, pen, px, rise, routeStepOut, setFrame, shadesOn, shown, snowTop, spotFrame, steadyGlowHtml, throughDoor, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// korindjanje-rs: Korinđanje, 6 Jan in Vojvodina (from the afternoon: children go from gate to gate with a cloth bag, sing and are given walnuts, dried plums, fruit and sweets; at dusk the song at the lit gate, in the evening one more gate and home with a full bag; in the small hours a shut gate and a householder with a lantern)
//
// Korinđanje is the Christmas Eve round of Vojvodina, best kept in Banat:
// from about four in the afternoon until supper children go from house to
// house in small groups, sing short comic verses, wish the household a happy
// Christmas and are given walnuts, dried plums, fruit and sweets. They went
// whatever the weather.
//
// The show: up to four children in winter clothes (bobble hats, thick coats,
// scarves), the first with a cloth bag, and a gate of the show's own (a plank
// gate under a small tiled roof beside a house wall with one window) on up to
// two cards, with the householder and a bowl drawn in the open gate. The song
// is shown as music notes.
//
// The story, by time of day (plan(); the unit tests pin it down):
//   ready   the small hours: the gate shut, the householder with a lantern
//           puts walnuts into a bowl until it is full (the show's own); once
//           the date has seen it full it stays full; every other gate shut
//           and empty; no children;
//   setout  the afternoon: the children walk along the card (the street)
//           to a gate, a short song, a few walnuts, and on they go;
//   gate    dusk: the gate opens, the song, the bag held out, walnuts, plums,
//           an apple and a sweet go in;
//   next    the evening: one more gate, then home to the other gate, which
//           opens on the yard; the full bag is held up and they go in at the
//           opening, the bag with them; with one gate only, they sing there
//           and walk on.
// Dawn and morning play nothing (the part's phases). The bag and the bowl
// only fill: what the date has seen is kept on its diary (fill, bowl).
//
// Where they stand (standing()): on the side of the gate with more card, the
// nearest OFF0 px from it, facing it; the gate's picture is mirrored so that
// its opening is on that side. They come and go on that side only, so nobody
// crosses the gate. A card under MIN_W has no gate (MIN_W: two children fit
// beside a gate wherever on the card it slides); without one the gate stands
// on the bottom edge of the screen.
//
// Weather: umbrellas and a shorter song in rain and storm (wider places); a
// storm and exceptional weather hurry them; snow on hats and roofs; fog and
// the dark light the window; scarf ends and notes go with the wind; hands
// rubbed in the cold; the gate left open on the empty yard when warm (from
// the afternoon on); sunglasses in the heat; in the small hours a shawl over
// the householder's head in rain, storm and snow.

// ---- art
const KJ_PAL = {
  ...PAL,
  c: "#3a3346", // trousers and sleeves
  X: "#8a3f2f", x: "#a9553f", // roof tiles
  h: "#efe6d2", H: "#cbbd9d", // the house wall and its shade
  m: "#4a3524", // the yard behind the gate
  P: "#a9773f", Q: "#875a2c", // gate planks and posts
  W: "#46566f", J: "#ffe2a0", // the window, dark and lit
  t: "#c9a46a", T: "#a98248", // the cloth bag
  f: "#5b2a5e", F: "#8c5a8f", // dried plum
};
// Children, 12 wide, facing right: a bobble hat, the face, a scarf, a coat,
// boots. Frames: walk 0-3, jump 4, stand 5, sing 6, cheer 7, rub 8, give 9
// (the arm forward and up, the bag held out on it).
const FR = { stand: 5, sing: 6, cheer: 7, rub: 8, give: 9 };
const ARMS = {
  hold: [[8, 9], [9, 10], [10, 10, "s"]],
  give: [[8, 9], [9, 8], [10, 8], [11, 7, "s"]],
  cheer: [[9, 8], [10, 7], [10, 6, "s"], [2, 8], [1, 7], [1, 6, "s"]],
  rub: [[8, 9], [9, 9], [9, 10, "s"], [8, 10, "s"]],
};
const LEGS = [
  ["...cc..cc...", "..cc....cc..", ".kkk....kkk."], ["....cccc....", "....cccc....", "....kkkkk..."],
  ["...cc..cc...", "...cc...cc..", "..kkk...kkk."], ["....cccc....", "....cc.cc...", "....kkkkk..."],
  [".cc......cc.", "cc........cc", "kk........kk"], ["...cc..cc...", "...cc..cc...", "..kkk..kkk.."],
];
// Hat H, coat C (its shade K), scarf S, hair A; every face the project's one face.
const KIDS = {
  bearer: { H: "r", C: "u", K: "v", S: "y", A: "a" },
  singerA: { H: "u", C: "r", K: "d", S: "w", A: "l" },
  singerB: { H: "e", C: "b", K: "a", S: "r", A: "k" },
  singerC: { H: "y", C: "e", K: "a", S: "u", A: "a" },
};
function bodyFrame(k, arm, legs, mouth) {
  const g = grid(12, 15), [P, H] = pen(g);
  H(5, 6, 0, "w");
  H(4, 7, 1, k.H); H(3, 8, 2, k.H); H(3, 8, 3, "w");
  for (let y = 4; y <= 6; y++) { H(4, 8, y, "s"); P(3, y, k.A); }
  P(7, 5, "k");
  if (mouth) P(8, 6, "k");
  H(3, 8, 7, k.S); P(3, 8, k.S);
  for (let y = 8; y <= 11; y++) { H(y < 10 ? 3 : 2, y < 10 ? 8 : 9, y, k.C); P(y < 10 ? 3 : 2, y, k.K); }
  for (const [x, y, c] of ARMS[arm]) P(x, y, c || "c");
  LEGS[legs].forEach((row, i) => [...row].forEach((c, x) => { if (c !== ".") P(x, 12 + i, c); }));
  return out(g);
}
const bodyFrames = (k) => [
  ...[0, 1, 2, 3, 4].map((l) => bodyFrame(k, "hold", l)), bodyFrame(k, "hold", 5),
  bodyFrame(k, "hold", 5, true), bodyFrame(k, "cheer", 5, true), bodyFrame(k, "rub", 5), bodyFrame(k, "give", 5, true),
];
const BODY = Object.fromEntries(Object.entries(KIDS).map(([n, k]) => [n, bodyFrames(k)]));

// The cloth bag, 9 x 8, its neck at the top: 0 flat, 1 a little, 2 fuller,
// 3 full to the brim; 4-7 the same held open (the mouth spread, what is in it
// showing).
function bagFrame(f) {
  const g = grid(9, 8), [P, H] = pen(g), open = f >= 4, n = f % 4, half = [1, 2, 3, 4][n];
  if (open) {
    P(1, 0, "T"); P(7, 0, "T"); H(1, 7, 1, "T"); H(2, 6, 1, "o");
    if (n >= 1) P(4, 1, "b");
    if (n >= 2) { P(3, 1, "f"); P(5, 1, "b"); }
    if (n === 3) { P(2, 1, "b"); P(6, 1, "r"); }
  } else {
    P(3, 0, "T"); P(5, 0, "T"); H(3, 5, 1, "T");
    if (n >= 2) P(4, 0, "b");
    if (n === 3) { P(2, 0, "b"); P(6, 0, "r"); }
  }
  for (let y = 2; y <= 7; y++) { const w = y === 2 || y === 7 ? Math.max(open ? 2 : 1, half - 1) : half; H(4 - w, 4 + w, y, "t"); P(4 - w, y, "T"); }
  return out(g);
}
const BAG = [0, 1, 2, 3, 4, 5, 6, 7].map(bagFrame);
// Where the bag hangs on the bearer (css px in the ringed figure, facing
// right): its neck in the hand, its foot at the boots; held out, the arm's
// hand raised and forward (FR.give).
const BAG_AT = { hold: [12, 14], give: [16, 12] };
// The gifts, 5 x 5: a walnut, a dried plum, an apple, a sweet in its paper.
const GIFTS = [
  [".bbb.", "bbabb", "bbabb", "bbabb", ".bbb."], ["..a..", ".fff.", "fFfff", "fffff", ".fff."],
  ["..e..", ".rrr.", "rwrrr", "rrrrr", ".r.r."], [".....", "y.r.y", "yrwry", "y.r.y", "....."],
];
const SCARF = [[".S.", ".S.", ".S.", "..."], ["SSS", "...", "...", "..."]].map((f) => f.map((r) => r.padEnd(3, ".")));
const NOTE = [
  ["..k..", "..kk.", "..k.k", "..k..", "kkk..", "kkk..", "....."],
  [".kkkk", ".k..k", ".k..k", ".k..k", "kk.kk", "kk.kk", "....."],
];
const LANTERN = [".k.", "yyy", "yJy", "yyy"];

// The gate, 56 x 26, its opening on the left: 0 shut, 1 open (the
// householder with the bowl), 2 singing is heard (she smiles down at the
// bowl), 3 her hand out, 4 a wave; 5-11 the small hours, shut, the
// householder by a bench before the wall with a lantern, the bowl filling:
// a fresh walnut in the hand (4, 5, 6 in the bowl), put in (5, 6, 7), and
// 11 looking up at the full bowl (10: her hand at it, FULL); 12 open on the
// empty yard.
const READY = [5, 6, 7, 8, 9, 10], FULL = 10, LOOK_UP = 11, YARD = 12;
const GW = 56, GH = 26;
// The middle of the gate's opening (css px in the ringed picture, unmirrored).
const OPENING = 30;
function gateFrame(f) {
  const g = grid(GW, GH), [P, H, V] = pen(g), night = f >= 5 && f !== YARD;
  // the house wall, its roof and one window
  for (let y = 5; y < GH; y++) H(27, 54, y, y >= 23 ? "H" : "h");
  H(27, 55, 2, "X"); H(26, 55, 3, "x"); H(26, 55, 4, "X");
  H(39, 50, 8, "Q"); for (let y = 9; y <= 15; y++) { H(40, 49, y, "W"); P(39, y, "Q"); P(50, y, "Q"); } H(38, 51, 16, "Q");
  // the gate: two posts and a little tiled roof
  H(6, 21, 3, "X"); H(3, 24, 4, "x"); H(1, 26, 5, "X");
  for (const x of [2, 24]) { V(x, 6, 25, "Q"); V(x + 1, 6, 25, "P"); }
  if (f === 0 || night) {
    for (let y = 7; y <= 24; y++) for (let x = 4; x <= 23; x++) P(x, y, x % 5 === 3 || x === 13 ? "Q" : "P");
    H(4, 23, 10, "a"); H(4, 23, 21, "a"); P(11, 16, "y"); P(15, 16, "y");
  } else {
    for (let y = 6; y <= 25; y++) H(4, 23, y, "m");
    V(22, 7, 24, "P"); V(23, 7, 24, "Q");
  }
  const person = (x, look) => { // an adult, 8 wide from x: hair, face, neck, red cardigan, pale apron
    H(x + 2, x + 5, 9, "a"); H(x + 1, x + 6, 10, "a");
    for (let y = 11; y <= 13; y++) { H(x + 2, x + 5, y, "s"); P(x + 1, y, "a"); P(x + 6, y, "a"); }
    P(x + 2, look ? 11 : 12, "k"); P(x + 5, look ? 11 : 12, "k");
    H(x + 3, x + 4, 14, "s"); H(x + 1, x + 2, 14, "d"); H(x + 5, x + 6, 14, "d");
    for (let y = 15; y <= 20; y++) H(x + 1, x + 6, y, "d");
    for (let y = 16; y <= 22; y++) H(x + 2, x + 5, y, "w");
    H(x + 2, x + 3, 23, "c"); H(x + 4, x + 5, 23, "c"); H(x + 2, x + 3, 24, "k"); H(x + 4, x + 5, 24, "k");
  };
  const bowl = (x, y, n) => { H(x, x + 7, y, "l"); H(x + 1, x + 6, y + 1, "l"); H(x + 2, x + 5, y + 2, "a"); for (let i = 0; i < n; i++) P(x + 1 + i, y - 1, i % 3 === 2 ? "f" : "b"); };
  if (f >= 1 && f <= 4) {
    person(10, false);
    if (f === 3) { H(6, 10, 16, "d"); H(4, 5, 16, "s"); bowl(12, 18, 5); P(17, 17, "s"); }
    else if (f === 4) { bowl(10, 18, 6); P(10, 17, "s"); P(17, 15, "d"); P(17, 14, "d"); P(18, 13, "d"); P(18, 12, "s"); P(18, 11, "s"); }
    else { bowl(10, f === 2 ? 17 : 18, 6); P(9, f === 2 ? 17 : 18, "s"); P(18, f === 2 ? 17 : 18, "s"); }
  }
  if (night) {
    const k = f - 5, inHand = f < LOOK_UP && k % 2 === 0;
    person(29, f === LOOK_UP);
    H(40, 53, 21, "a"); V(41, 22, 25, "a"); V(52, 22, 25, "a");
    bowl(43, 18, f === LOOK_UP ? 7 : 4 + (k >> 1) + (inHand ? 0 : 1));
    if (inHand) { H(36, 40, 16, "d"); P(41, 16, "s"); P(41, 15, "b"); } else if (f !== LOOK_UP) { H(36, 42, 17, "d"); P(43, 17, "s"); } else { P(36, 17, "d"); P(36, 18, "s"); }
    P(29, 16, "d"); P(28, 17, "s"); P(28, 18, "k"); H(27, 29, 19, "y"); H(27, 29, 20, "J"); H(27, 29, 21, "y");
  }
  return out(g);
}
const GATE = Array.from({ length: YARD + 1 }, (_, f) => gateFrame(f));
const PANE = Array(7).fill("JJJJJJJJJJ");
// A shawl over the householder's head in the small hours, in rain, storm and
// snow (over her picture in frames 5-11, from art pixel 29, 8).
const SHAWL = ["..FFFF..", ".FFFFFF.", "FFffffFF", ".F....F.", ".F....F.", ".FF..FF.", "FFF..FFF"];
const SHAWL_X = 2 + 2 * 29, SHAWL_Y = 2 + 2 * 8;

const art = (frames, o) => ({ frames, pal: KJ_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.entries(BODY).map(([n, f]) => [n, art(f)])),
  kidSnow: over(snowTop(BODY.bearer, { rel: true, maxRow: 2 })),
  kidShades: over(shadesOn(BODY.bearer, (f) => [5, 6, 9])),
  bag: art(BAG), gifts: art(GIFTS), lantern: art([LANTERN]),
  ...Object.fromEntries(Object.entries(KIDS).map(([n, k]) => [`${n}Scarf`, art(SCARF, { pal: { ...KJ_PAL, S: KJ_PAL[k.S] } })])),
  note0: art([NOTE[0].map((r) => r.replace(/k/g, "y"))]), note1: art([NOTE[1].map((r) => r.replace(/k/g, "v"))]),
  gate: art(GATE), gateSnow: over(snowTop([GATE[0]], { maxRow: 6 })), pane: over([PANE]), shawl: over([SHAWL]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// by cell(ctx): small hours, dawn, morning, afternoon, dusk, evening
const SCENE = ["ready", null, null, "setout", "gate", "next"];
// The bag when each scene begins and the most it holds after it (never less than the date has seen).
const FILL = { setout: [0, 1], gate: [1, 2], next: [2, 3] };
function plan(ctx, st = {}) {
  const f = ctx.family, wild = WILD(f), ci = cell(ctx), scene = SCENE[ci];
  const wet = f === "rain" || f === "storm", [a, b] = FILL[scene] || [0, 0], from = Math.max(a, st.fill || 0);
  return {
    ci, scene, kids: scene && scene !== "ready" ? 4 : 0, from, to: Math.max(from, b),
    gates: f === "exceptional" ? 1 : 2,
    song: wild ? 2000 : wet ? 3000 : scene === "gate" ? 5000 : 3200,
    gifts: scene === "gate" ? [0, 1, 2, 3] : scene === "next" ? [0, 2] : [0, 0],
    gap: wet ? 38 : 30, hurry: wild, wet, drift: wild ? 18 : windOf(ctx) >= 2 ? 12 : 0, wind: windOf(ctx),
    // the window lit by fog, dusk, the evening and the storm; not in the small hours, where the householder stands before it
    lit: ci !== 0 && (f === "fog" || lampsLit(ctx) || f === "storm"), lantern: scene === "next",
    open: ctx.band === "warm" || ctx.band === "hot", cold: ctx.band === "freezing" || ctx.band === "cold",
    shawl: wet || f === "snow", bowl: !!st.bowl,
  };
}
// The frame gate i rests in for the scene: in the small hours only the first
// shows the householder (shut, the bowl as the date has last seen it), every
// other one is shut and empty; from the afternoon on the gates stand open on
// the empty yard when warm, else shut.
const gateRest = (P, i) => (P.scene === "ready" ? (i === 0 ? (P.bowl ? FULL : READY[0]) : 0) : P.open ? YARD : 0);
// The evening's way (holds: how many children each gate holds, the one they
// sing at first): with a second gate that holds any, they sing at the first
// and go home to the second, as many as the home holds; else they sing at
// the one gate and walk on, and no homecoming is drawn there.
// → { home: 1 or null, n }.
function eveningRoute(holds) {
  const home = holds.length > 1 && holds[1] > 0 ? 1 : null;
  return { home, n: home ? Math.min(holds[0], holds[1]) : holds[0] };
}
// The nearest child's distance from the gate's box, the room kept at the far
// end (a child drops in STEP px behind its place), the longest walk along
// the street in the afternoon, and the narrowest card a gate stands on.
// The core slides a gate along its card (its frac is a wish), so MIN_W holds
// two children on the roomier side wherever the gate ends up, in the rain's
// wider places too: the roomier side has at least (MIN_W - 116) / 2 = 124 px,
// and two need OFF0 + STEP + END + 38 = 118.
const OFF0 = 36, STEP = 30, END = 14, STREET = 160, MIN_W = 364;
// Where up to `want` children stand beside a gate (gx its left edge, gw its
// width) on a stretch from l to r: on the roomier side, nearest first, gap px
// apart, facing the gate. → { side (-1 left of it, 1 right), dir, xs }.
function standing(l, r, gx, gw, gap, want = 4) {
  const left = gx - l, right = r - (gx + gw), side = left >= right ? -1 : 1, room = side < 0 ? left : right;
  const n = Math.max(0, Math.min(want, Math.floor((room - OFF0 - STEP - END) / gap) + 1));
  return { side, dir: -side, xs: Array.from({ length: n }, (_, i) => (side < 0 ? gx - OFF0 - i * gap : gx + gw + OFF0 + i * gap)) };
}

// ---- the gates
const GATES = "gates"; // data-sf-decor
const SPOT = { w: 116, up: 52 };
const BAND = 96; // a gate's height and a child's, with room between
const PANE_X = 2 + 2 * 40, PANE_Y = 2 + 2 * 9; // css px in the ringed gate picture
// What a gate shows besides its picture: the lit window, the lantern's glow, snow on the roofs.
function gateExtras(S, P, ctx, i, left, top, flip) {
  const w = S.gate.w, mx = (x, wide) => left + (flip ? w - x - wide : x);
  let html = "";
  if (P.lit) html += frameHtml(S.pane, 0, mx(PANE_X, S.pane.w), top + PANE_Y, { attrs: "data-pane" });
  if (P.scene === "ready" && i === 0) {
    html += steadyGlowHtml(44, mx(58, 0), top + 42, { opacity: 0.45, attrs: "data-lamp" });
    if (P.shawl) html += frameHtml(S.shawl, 0, mx(SHAWL_X, S.shawl.w), top + SHAWL_Y, { attrs: "data-shawl", flip });
  }
  if (ctx.family === "snow") html += frameHtml(S.gateSnow, 0, left, top, { attrs: "data-snow", flip });
  return html;
}
const walkable = (run, el) => DECOR.forPass(run.owner).find((c) => c.el === el);
// The gates on the cards, made once a window and redrawn for each sequence. → the decoration or null.
function gatesFor(run, k, S, P, ctx) {
  k.P = P; k.ctx = ctx;
  if (k.d && !k.d.dead) { DECOR.redraw(k.d); return k.d; }
  const all = blankFirst(upperCards(DECOR.forDecor(run.owner), MIN_W).filter((c) => walkable(run, c.el)), SPOT);
  // a second gate only where neither gate, nor the children at it, can reach the other's card
  const second = all.find((c) => c !== all[0] && (Math.abs(c.top - all[0].top) >= BAND || c.l >= all[0].r || c.r <= all[0].l));
  const list = [all[0], P.gates > 1 ? second : null].filter(Boolean);
  if (!list.length) return null;
  k.d = cardSpots(run, GATES, list.map((c, i) => ({ el: c.el, frac: i ? 0 : 1, frame: 0, flip: false, i })), {
    h: S.gate.h, sink: 2, sprite: () => S.gate,
    drawn: (box, s) => {
      s.w = S.gate.w;
      s.flip = standing(box.card.l, box.card.r, s.x0, s.w, 30).side > 0;
      const win = box.el.querySelector("[data-spot]").firstChild;
      win.style.transform = s.flip ? "scaleX(-1)" : "";
      box.el.insertAdjacentHTML("beforeend", gateExtras(S, k.P, box.ctx || k.ctx, s.i, s.x0 - box.x, box.h - S.gate.h, s.flip));
    },
  });
  return k.d;
}
// The bottom edge the stage gate and its children stand on: the screen's,
// or the floor over a weather strip low on the dashboard.
const groundY = () => Math.min(innerHeight, KEEP.floor);
// A gate on the screen's bottom edge (no card for one), kept for the window.
function stageGate(run, k, S, P, ctx) {
  const W = innerWidth, x0 = Math.round(W < 600 ? W - S.gate.w - 8 : W / 2), y0 = groundY() - S.gate.h + 2;
  let el = k.stage;
  if (!el || !el.isConnected) {
    el = k.stage = document.createElement("div");
    el.dataset.sfStageGate = "";
    run.stage.appendChild(el);
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
    run.atEnd(() => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }).finished.catch(() => {}));
  }
  el.style.cssText = `position:absolute;left:${x0}px;top:${y0}px;width:${S.gate.w}px;height:${S.gate.h}px`;
  const flip = standing(0, W, x0, S.gate.w, 30).side > 0;
  el.innerHTML = frameHtml(S.gate, 0, 0, 0, { attrs: "data-spot", flip }) + gateExtras(S, P, ctx, 0, 0, 0, flip);
  return { x0, y0, w: S.gate.w, flip, stage: el, i: 0 };
}

// ---- the children
const ACTORS = [{ name: "bearer" }, { name: "singerA" }, { name: "singerB" }, { name: "singerC" }]; // data-sf-actor, and the figure it draws
function child(X, i) {
  const { C, S, run, look, P } = X, kind = ACTORS[i].name;
  const a = C.actor(S[kind], kind, { dress: (el) => LOOKS.dress(run, el, look, { umbrella: [6, -14], strips: { snow: S.kidSnow, shades: S.kidShades }, mouth: [6, 11] }) });
  const m = { a, i };
  wearFrame(a.el, S[`${kind}Scarf`], 0, 17, "scarf", P.wind >= 2 ? 1 : 0);
  if (i === 1 && P.lantern) {
    wearFrame(a.el, S.lantern, 18, 18, "lantern", 0);
    a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(40, 23, 22, { opacity: 0.45, attrs: 'data-look="lamp"' }));
  }
  if (i === 0) m.bag = wearFrame(a.el, S.bag, ...BAG_AT.hold, "bag", P.from);
  return m;
}
const pose = (X, m, f) => X.C.pose(m.a, f, X.dir);
// The children come in at their places, the nearest first, each a few steps
// behind it; along the street (the afternoon) they all come in at the far
// end of the card (of the screen's bottom edge, END px in), at most STREET
// px past the last place, and walk to the gate one after another.
async function arrive(X, street) {
  const { C } = X, last = X.xs[X.xs.length - 1] + X.side * (STEP + STREET), end = X.leg.x0 - (X.leg.c ? 0 : X.side * END);
  const far = street ? (X.side < 0 ? Math.max(end, last) : Math.min(end, last)) : null;
  await Promise.all(X.M.map(async (m, i) => {
    await $(C.wait(i * (far != null ? 800 : 380)));
    const x = far != null ? far : X.xs[i] + X.side * STEP;
    if (X.leg.c) await $(C.drop(m.a, X.leg, x, X.dir));
    else { // on the bottom edge: it fades in where it stands, nothing drops from above
      C.place(m.a, x, X.leg.y, X.dir);
      await $(C.move(m.a.el, [{ opacity: 0 }, { opacity: 1 }], 400));
    }
    await $(C.walk(m.a, X.leg, X.xs[i]));
    pose(X, m, FR.stand);
  }));
}
// They leave the way they came, the farthest first.
async function depart(X) {
  const { C } = X, n = X.M.length;
  await Promise.all(X.M.map(async (m, i) => {
    await $(C.wait((n - 1 - i) * 380));
    if (X.leg.c) return $(routeStepOut({ C, L: X.leg }, m.a, X.side, STEP - 4));
    // on the bottom edge (or the floor over a low strip): a few steps away, fading where it is, no hop down
    await $(C.walk(m.a, X.leg, m.a.x + X.side * (STEP - 4)));
    await $(C.move(m.a.el, [{ opacity: 1 }, { opacity: 0 }], 520));
  }));
}
// A note rising over a singer, every one the same size; in the wind it
// drifts to the singer's back, the way its scarf ends stream.
function note(X, m, f) {
  const a = m.a, sp = X.S[`note${f}`], at = actorAt(a.el), y = -2;
  const up = Math.max(4, Math.min(22, at ? at.top + y - sp.h - KEEP.y - 2 : 22));
  return rise(X.run, a.el, sp, a.w / 2, y, { cls: "sf-note", up, ms: 1700, dx: X.P.drift ? -X.dir * X.P.drift : (Math.random() - 0.5) * 8 });
}
async function sing(X, ms) {
  const { C } = X, n = Math.round(ms / 400);
  for (let k = 0; k < n; k++) {
    X.M.forEach((m, i) => pose(X, m, (k + i) % 2 ? FR.stand : FR.sing));
    note(X, X.M[k % X.M.length], k % 2);
    await $(C.wait(400));
  }
  X.M.forEach((m) => pose(X, m, FR.stand));
}
// A point of the gate's picture (unmirrored css px) on screen.
const atGate = (X, x, y) => ({ x: X.gate.x0 + (X.gate.flip ? X.gate.w - x : x), y: X.gate.y0 + y });
// The visit: hands rubbed in the cold, the gate opens, the song, the bag held out, the gifts, a wave.
async function visit(X) {
  const { C, P, S, D } = X, bearer = X.M[0];
  if (P.cold && !P.hurry) await $(C.hold(X.M.map((m) => [m.a, FR.rub, X.dir]), 700));
  X.frame(1);
  await $(C.wait(350));
  X.frame(2);
  await sing(X, P.song);
  await $(C.walk(bearer.a, X.leg, X.xs[0] + X.dir * 6, 40));
  // the bag held out open toward the bowl, on the raised hand
  let f = P.from;
  const hold = (out) => {
    pose(X, bearer, out ? FR.give : FR.stand);
    bearer.bag.style.transform = out ? `translate(${BAG_AT.give[0] - BAG_AT.hold[0]}px,${BAG_AT.give[1] - BAG_AT.hold[1]}px)` : "";
    setFrame(bearer.bag, S.bag, f + (out ? 4 : 0));
  };
  hold(true);
  await $(C.wait(250));
  for (let k = 0; k < P.gifts.length; k++) {
    X.frame(3);
    if (!(await C.toss(S.gifts, P.gifts[k], atGate(X, 12, 36), onActor(bearer.a, [BAG_AT.give[0] + 10, BAG_AT.give[1] + 2]), 18, P.hurry ? 380 : 560, { attrs: "data-sf-gift" }))) throw STOP;
    f = Math.round(P.from + ((P.to - P.from) * (k + 1)) / P.gifts.length);
    setFrame(bearer.bag, S.bag, f + 4);
    if (f > (D.st.fill || 0)) diaryMark(D, "fill", f);
    X.frame(1);
    await $(C.wait(120));
  }
  f = P.to;
  if (P.to > (D.st.fill || 0)) diaryMark(D, "fill", P.to);
  X.frame(4);
  X.M.forEach((m) => m !== bearer && pose(X, m, FR.cheer));
  await $(C.wait(P.hurry ? 400 : 900));
  hold(false);
  X.M.forEach((m) => pose(X, m, FR.stand));
  await $(C.walk(bearer.a, X.leg, X.xs[0], 40));
  pose(X, bearer, FR.stand);
}
// Home: their own gate opens on the yard, the full bag is held up open, the
// others cheer and hop, and they go in at the gate's opening one after
// another, the nearest first, the bag on the bearer's hand; the gate shuts
// after them.
async function athome(X) {
  const { C, S, run, D } = X, bearer = X.M[0];
  X.frame(YARD);
  await $(C.wait(350));
  pose(X, bearer, FR.give);
  bearer.bag.style.transform = `translate(${BAG_AT.give[0] - BAG_AT.hold[0]}px,${BAG_AT.give[1] - BAG_AT.hold[1]}px)`;
  setFrame(bearer.bag, S.bag, 7);
  diaryMark(D, "fill", 3);
  for (let k = 0; k < 2; k++) {
    X.M.forEach((m) => { if (m !== bearer) pose(X, m, FR.cheer); bob(run, m.a, [0, -7, 0]); });
    await $(C.wait(600));
    X.M.forEach((m) => m !== bearer && pose(X, m, FR.stand));
    await $(C.wait(500));
  }
  pose(X, bearer, FR.stand);
  bearer.bag.style.transform = "";
  setFrame(bearer.bag, S.bag, 3);
  await $(C.wait(400));
  const door = atGate(X, OPENING, 0).x;
  await Promise.all(X.M.map(async (m, i) => {
    await $(C.wait(i * 450));
    await $(throughDoor(C, m.a, door, false, { L: X.leg, stand: FR.stand }));
  }));
  await $(C.wait(500));
  X.frame(X.rest);
}

// ---- one sequence
// The small hours: walnuts go into the bowl one by one, each a fresh one, and
// a look at the sky over the full bowl. Once the date has seen the bowl
// full (marked as the last walnut goes in), it stays full: her hand at the
// bowl and a look at the sky. No children.
async function ready(run, frame, D) {
  if (D.st.bowl) {
    for (const [f, ms] of [[FULL, 2200], [LOOK_UP, 2600], [FULL, 2200]]) { frame(f); if (!(await run.sleep(ms))) return; }
    return;
  }
  for (const f of READY) {
    frame(f);
    if (f === READY[READY.length - 1]) diaryMark(D, "bowl");
    if (!(await run.sleep(900))) return;
  }
  frame(LOOK_UP);
  await run.sleep(2600);
}
async function play(run, ctx) {
  const S = sprites(), k = run.kj || (run.kj = { pass: 0 });
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "kjDate", {}), P = plan(ctx, D.st);
  if (!P.scene) { await run.sleep(2000); return; }
  k.pass++;
  const d = gatesFor(run, k, S, P, ctx);
  if (d && k.stage) { k.stage.remove(); k.stage = null; }
  const spots = d ? d.data.spots.filter((s) => s.x0 != null && walkable(run, s.el)) : [];
  const staged = spots.length ? null : stageGate(run, k, S, P, ctx);
  const gates = staged ? [staged] : spots;
  const frameOf = (g) => (f) => (g.stage ? (setFrame(g.stage.querySelector("[data-spot]"), S.gate, f), g.stage) : spotFrame(d, g, f));
  gates.forEach((g, i) => frameOf(g)(gateRest(P, i)));
  if (P.scene === "ready") { await ready(run, frameOf(gates[0]), D); return run.sleep(1200); }
  const place = (g) => {
    const c = g.stage ? null : walkable(run, g.el), l = c ? c.l : 0, r = c ? c.r : innerWidth;
    const at = standing(l, r, g.x0, g.w, P.gap, P.kids);
    const leg = c ? { c, x0: c.l + END, x1: c.r - END, y: c.top - (c.cap ? 2 : 0) } : { c: null, x0: 0, x1: innerWidth, y: groundY() - 2 };
    return { ...at, leg: at.side < 0 ? leg : { ...leg, x0: leg.x1, x1: leg.x0 }, gate: g, frame: frameOf(g), rest: gateRest(P, gates.indexOf(g)) };
  };
  // only a gate with room for a group beside it plays (MIN_W makes that every gate; this keeps it so)
  const playable = gates.filter((g) => place(g).xs.length >= 2);
  if (!playable.length) return run.sleep(1500);
  // the gate of this scene: the afternoon takes them in turn; the evening sings at the first
  const first = P.scene === "setout" ? playable[(k.pass - 1) % playable.length] : playable[0];
  // the evening: home is the other gate (eveningRoute), and the same children go on to it
  const at = place(first);
  let home = null;
  if (P.scene === "next") {
    const other = playable.find((g) => g !== first);
    const way = eveningRoute([at.xs.length, ...(other ? [place(other).xs.length] : [])]);
    home = way.home ? other : null;
    at.xs = at.xs.slice(0, way.n);
  }
  const X = { run, ctx, S, P, D, look: LOOKS.of(ctx), M: [], ...at };
  await castPass(run, { legs: staged ? null : [at.leg], speed: P.hurry ? 84 : ctx.band === "hot" ? 44 : 56, cycle: P.hurry ? 320 : 480, stand: FR.stand, jump: 4 }, async (C) => {
    X.C = C;
    X.M = X.xs.map((x, i) => child(X, i));
    await arrive(X, P.scene === "setout");
    await visit(X);
    await depart(X);
    X.frame(X.rest);
    if (!home) return;
    // on to their own gate, the other one
    const to = place(home);
    Object.assign(X, to, { xs: to.xs.slice(0, X.M.length) });
    await arrive(X);
    await athome(X);
  });
  await run.sleep(1200);
}

defineSeason({
  id: "korindjanje-rs",
  name: "Korinđanje",
  aka: ["korinđaši"],
  since: "0.3.4",
  cultures: ["serbia"],
  date: DATE.fixed(1, 6),
  region: "Vojvodina",
  parts: { lead: { days: 0 }, day: { phases: ["afternoon", "dusk", "night"] }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dusk" },
    actor: { name: "the child with the bag", select: '[data-sf-actor="bearer"]' },
    decor: { name: "the gates", id: "gates", min: 1 },
  },
  internals: { ART, sprites, BODY, FR, ARMS, KIDS, BAG, BAG_AT, GATE, READY, LOOK_UP, YARD, FULL, SCENE, FILL, plan, gateRest, eveningRoute, standing, OFF0, STEP, END, STREET, MIN_W },
});
} // end of the show's own code
}

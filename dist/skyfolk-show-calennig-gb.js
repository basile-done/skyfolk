// Skyfolk 0.3.5, show file "calennig-gb": built from src/seasons/calennig-gb.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "calennig-gb";
export const helpers = ["diary","doors","route","spots","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, NAMES, PAL, STOP, WILD, actorAt, blank, blankCost, blankFirst, breath, cardLeg, cardSpots, castPass, defineSeason, diaryMark, diaryOf, edgeLeg, frameHtml, grid, inHand, lazyArt, line, mirror, onLeg, out, pen, px, rise, routeStepOut, safe, setFrame, snowTop, spotFrame, steadyGlowHtml, sway, throughDoor, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// calennig-gb: Calennig (the apple on three sticks at the door), 1 Jan only, at dawn and in the morning (dawn: three children come out of their door, one holding the apple on its three sticks, and set out; morning: at a door they sing and hold the apple up, the householder hands over a copper coin or bread and cheese, and after two doors they walk home; after midday nothing plays)
//
// A Welsh New Year's custom: on the morning of 1 January children go from
// door to door singing a short rhyme (no words here: notes and open mouths),
// carrying the calennig, an apple standing on three sticks, studded with
// hazelnuts and topped with a green sprig. They are given coins, or bread
// and cheese. The round is over by midday, so the show's one day is limited
// to dawn and morning.
//
// The story, by time of day (sceneOf(); the unit tests pin it down):
//   setout  dawn: their own door opens, the three come out one by one, a
//           grown-up waves from the doorway, and they walk off along the card;
//           she goes in and the door shuts while they are still on their way
//   round   morning: a call at a door (song, door, gift, wave, on they go);
//           after two calls the next sequence is the walk home and in at
//           their own door (stepOf(), from what the date has seen); then the
//           round starts again. The card cannot tell late morning from early.
// The house stands only while there is something to do at it: it goes as the
// children walk away from it, and with them when a scroll ends the scene.
//
// Weather (plan()), all of it the show's own: rain and storm bring umbrellas
// and a shorter song, a storm or wild weather a quicker step; wind stirs the
// sprig; snow lies on the roof and the woollen hats; dawn and fog light the
// window and the lamp over it; freezing shows breath.

// ---- art
const CG_PAL = {
  ...PAL,
  r: "#cf2f2b", d: "#8c1f22", p: "#f08a80", // the apple, its shade, its shine
  e: "#2c6e34", g: "#62b84c", // the sprig
  j: "#b9783a", N: "#7a4822", f: "#f0d3a0", // a hazelnut, its shade, its pale top
  h: "#f1ece0", H: "#cfc8b4", // whitewash and its shade
  X: "#4a5260", x: "#687284", // slate
  t: "#9a9ea6", // the step
  W: "#44546e", J: "#ffdf96", // a window pane, dark and lit
  m: "#3a2a22", // the room behind the door
  M: "#7d2430", // an open mouth
  O: "#2b2f3a", // the lamp's iron
  c: "#c26b32", C: "#eca764", // copper
  q: "#3b3f55", // trousers
  i: "#e6e0d2", // an apron
  z: "#b9b6ae", // grey hair
};

// The calennig, 11 x 16, its apple about the size of a child's head: round
// and red, wider than it is tall, with a dip at the top, a brown stalk in it
// and one light green leaf off the stalk, a shine, three hazelnuts (two past
// its outline), a small dark evergreen sprig standing beside the stalk, and
// three wooden sticks splayed like a tripod. Frame 1: the sprig leans.
const APPLE = [
  "..rrr.rrr..", ".rpprrrrrd.", ".rprrrrrrfj", ".rprrrrrrjN", "fjrrrrrrrd.", "jNrrfjrrdd.", "..rrjNrdd..", "..rrddddd..",
  "..l..l..l..", ".l...l...l.", "l....l....l",
];
const SPRIGS = [
  ["..e........", ".eee...gg..", "..e...ggg..", ".eee.agg...", "..e..a....."],
  ["...e.......", "..eee..gg..", "..e...ggg..", ".eee.agg...", "..e..a....."],
];
const CALENNIG = SPRIGS.map((s) => [...s, ...APPLE]);

// The children, 14 x 16, facing right: a woolly hat (A, its brim B), hair (K),
// the project's one face, a scarf (S), a coat (C). Frames: walk 0-3, stand 4,
// sing 5, reach 6 (the hand out), jump 7, walking with the hand out 8 and 9,
// singing with it out 10. The bearer's arm is always forward under the apple;
// 5 lifts it.
const FR = { stand: 4, sing: 5, reach: 6, jump: 7, carry: 8, singLaden: 10 };
const LEGS = [
  ["....qq.qq.....", "...qq...qq....", "..kkk...kkk..."], [".....qqqq.....", ".....qqqq.....", ".....kkkkk...."],
  ["....qq..qq....", "....qq...qq...", "...kkk...kkk.."], [".....qqqq.....", ".....qq.qq....", ".....kkkkk...."],
  [".....qq.qq....", ".....qq.qq....", ".....kkk.kkk.."], [".....qq.qq....", ".....qq.qq....", ".....kkk.kkk.."],
  [".....qq.qq....", ".....qq.qq....", ".....kkk.kkk.."], ["...qq.....qq..", "..qq.......qq.", "..kk.......kk."],
];
LEGS.push(LEGS[0], LEGS[1], LEGS[4]);
const REACHES = [FR.reach, FR.carry, FR.carry + 1, FR.singLaden];
const KIDS = {
  taker: { A: "e", B: "g", K: "a", S: "r", C: "y" }, // takes the gift
  bearer: { A: "u", B: "v", K: "b", S: "y", C: "u" }, // carries the calennig
  singer: { A: "r", B: "p", K: "k", S: "g", C: "e" },
};
function kidFrame(k, name, f) {
  const g = grid(14, 16), [P, H] = pen(g);
  H(6, 7, 0, k.B); H(5, 8, 1, k.A); H(4, 9, 2, k.A); H(4, 9, 3, k.B);
  for (let y = 4; y <= 6; y++) { P(4, y, k.K); H(5, 9, y, "s"); }
  H(6, 8, 7, "s"); P(8, 5, "k");
  if (f === FR.sing || f === FR.singLaden) { P(7, 6, "M"); P(8, 6, "M"); }
  H(5, 9, 8, k.S); P(4, 9, k.S);
  for (let y = 9; y <= 12; y++) H(y < 11 ? 4 : 3, y < 11 ? 9 : 10, y, k.C);
  const arm = name === "bearer" ? (f === FR.sing ? [[8, 9], [9, 9], [10, 8], [11, 7], [12, 6, "s"], [13, 6, "s"]] : [[8, 10], [9, 10], [10, 10], [11, 10], [12, 10, "s"], [13, 10, "s"]])
    : REACHES.includes(f) ? [[8, 10], [9, 11], [10, 11], [11, 12], [12, 12, "s"], [13, 12, "s"]]
      : [[7, 10, "k"], [7, 11, "k"], [7, 12, "s"]];
  for (const [x, y, c] of arm) P(x, y, c || k.C);
  if (name === "bearer" || REACHES.includes(f)) for (const [x, y] of arm) if (x < 12 && g[y + 1][x] === k.C) P(x, y + 1, "k");
  LEGS[f].forEach((row, i) => [...row].forEach((c, x) => { if (c !== ".") P(x, 13 + i, c); }));
  return out(g);
}
const BODY = Object.fromEntries(Object.entries(KIDS).map(([n, k]) => [n, Array.from({ length: LEGS.length }, (_, f) => kidFrame(k, n, f))]));
// The back hand up beside the head, round the umbrella's shaft (worn over it).
const HOLD_COL = 3;
const holdFrame = (k) => { const g = grid(14, 16), [P] = pen(g); P(HOLD_COL, 7, "s"); P(HOLD_COL, 8, "s"); P(HOLD_COL, 9, k.C); P(HOLD_COL, 10, k.C); P(4, 10, k.C); return out(g); };

// The grown-ups, 13 x 20, facing right: hair (K), a jumper (C), an apron or
// trousers (L). 0 stand, 1 the hand out and low, to a child, 2 and 3 a wave.
const FOLK = {
  nain: { K: "z", C: "d", L: "i", bun: true }, // at a neighbour's door
  taid: { K: "a", C: "e", L: "q" }, // at another
  mam: { K: "b", C: "v", L: "i", bun: true }, // at home
};
function adultFrame(k, f) {
  const g = grid(13, 20), [P, H] = pen(g);
  H(4, 8, 2, k.K); H(3, 8, 3, k.K);
  for (let y = 4; y <= 7; y++) { H(3, 4, y, k.K); H(5, 8, y, "s"); }
  if (k.bun) { P(2, 4, k.K); P(2, 5, k.K); }
  P(7, 5, "k"); H(5, 7, 8, "s");
  for (let y = 9; y <= 13; y++) H(3, 9, y, k.C);
  for (let y = 14; y <= 17; y++) { H(3, 9, y, k.L === "q" ? "q" : k.C); if (k.L === "i") H(6, 9, y, "i"); }
  H(4, 5, 18, "q"); H(7, 8, 18, "q"); H(4, 5, 19, "k"); H(7, 9, 19, "k");
  const arm = f === 1 ? [[7, 11], [8, 13], [9, 14], [10, 15], [11, 16, "s"], [12, 16, "s"]] : f === 2 ? [[9, 10], [10, 9], [11, 8], [11, 7, "s"], [11, 6, "s"]]
    : f === 3 ? [[9, 10], [10, 10], [11, 9], [12, 8, "s"], [12, 7, "s"]] : [[6, 11, "k"], [6, 12, "k"], [6, 13, "k"], [6, 14, "s"]];
  for (const [x, y, c] of arm) P(x, y, c || k.C);
  if (f === 1) for (const [x, y] of arm) if (x < 11 && g[y + 1][x] === k.C) P(x, y + 1, "k");
  return out(g);
}
const ADULT = Object.fromEntries(Object.entries(FOLK).map(([n, k]) => [n, [0, 1, 2, 3].map((f) => adultFrame(k, f))]));

// A loaf with a cut end beside a wedge of cheese. Frame 1 is the mirror image: in
// the hands of whoever faces left it shows the loaf on the same side as before.
const LOAF = [".jjjj........", "jfjfjj.....yy", "jjfjfj...yyyy", "jjjjjb.yyycyy", "bbbbbb.yyyyyy"];
const BREAD = [LOAF, LOAF.map((r) => [...r].reverse().join(""))];
const COIN = [[".cc.", "cCcc", "cccc", ".cc."]];
const NOTE = [["..yy.", "..y.y", "..y..", "..y..", "yyy..", "yyy.."]];

// The house, 25 x 29: a slate roof, a whitewashed front, a door as tall as the
// grown-ups on the side the children come to, a window behind it and a lamp on
// the wall over that. Small, to stand on the blank end of a
// tile without touching its text. 0 shut, 1 open (the
// leaf swung in).
const HW = 25, HH = 29, DOOR = { x0: 3, x1: 14, y0: 7, y1: 27 };
const DOOR_DX = HW - (DOOR.x0 + DOOR.x1 + 1); // px from the picture's middle back to the door's
const WINDOW = { x: 17, y: 13 }, LAMP = { x: 19, y: 9 };
function houseFrame(f) {
  const g = grid(HW, HH), [P, H, V] = pen(g);
  V(19, 0, 2, "t"); V(20, 0, 2, "t"); H(18, 21, 0, "X");
  for (let y = 1; y <= 4; y++) H(Math.max(0, 4 - y), Math.min(HW - 1, HW - 5 + y), y, y % 2 ? "X" : "x");
  H(0, HW - 1, 5, "X");
  for (let y = 6; y < HH - 1; y++) { H(1, HW - 2, y, "h"); P(HW - 2, y, "H"); }
  H(1, HW - 2, 6, "H");
  V(DOOR.x0 - 1, DOOR.y0 - 1, DOOR.y1, "G"); V(DOOR.x1 + 1, DOOR.y0 - 1, DOOR.y1, "G"); H(DOOR.x0 - 1, DOOR.x1 + 1, DOOR.y0 - 1, "G");
  for (let y = DOOR.y0; y <= DOOR.y1; y++) H(DOOR.x0, DOOR.x1, y, f ? "m" : "D");
  if (f) V(DOOR.x1, DOOR.y0, DOOR.y1, "D");
  else { P(DOOR.x0 + 1, 18, "y"); P(DOOR.x0 + 1, 19, "y"); H(6, 11, 10, "G"); H(6, 11, 15, "G"); }
  const { x, y } = WINDOW;
  H(x, x + 4, y - 1, "t"); for (let r = 0; r < 6; r++) H(x, x + 4, y + r, "W"); V(x + 2, y, y + 5, "t"); H(x, x + 4, y + 6, "t");
  H(LAMP.x - 1, LAMP.x + 1, LAMP.y - 1, "O"); for (let r = 0; r < 2; r++) H(LAMP.x - 1, LAMP.x + 1, LAMP.y + r, "W"); P(LAMP.x, LAMP.y + 2, "O");
  H(0, HW - 1, HH - 1, "t");
  return out(g);
}
const HOUSE = [0, 1].map(houseFrame);
const PANE = [Array(6).fill("JJ.JJ")];
const FLAME = [["JJJ", "JJJ"]];
// Door colours: a neighbour's red, another's blue, and the children's own green.
const DOORS = { red: { D: "#9c2f2a", G: "#c25a4e" }, blue: { D: "#2f5288", G: "#5479b4" }, home: { D: "#35683f", G: "#5b9466" } };

const art = (frames, o) => ({ frames, pal: CG_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.entries(BODY).flatMap(([n, f]) => [[n, art(f)], [`${n}Snow`, over(snowTop(f, { maxRow: 2, rel: true }))]])),
  ...Object.fromEntries(Object.entries(KIDS).map(([n, k]) => [`${n}Hold`, art([holdFrame(k)])])),
  ...Object.fromEntries(Object.entries(ADULT).map(([n, f]) => [n, art(f)])),
  calennig: art(CALENNIG), bread: art(BREAD), coin: art(COIN), note: art(NOTE),
  ...Object.fromEntries(Object.entries(DOORS).map(([n, c]) => [`house_${n}`, art(HOUSE, { pal: { ...CG_PAL, ...c } })])),
  houseSnow: over(snowTop([HOUSE[0]], { maxRow: 8 })), pane: over(PANE), flame: over(FLAME),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SCENES = { dawn: "setout", morning: "round" };
const sceneOf = (ctx) => SCENES[ctx.phase] || null;
const CALLS_A_ROUND = 2;
// The morning's next sequence: a call at a door, or home after CALLS_A_ROUND calls.
const stepOf = (st = {}) => ((st.since || 0) >= CALLS_A_ROUND ? "home" : "call");
const giftOf = (calls) => (calls % 2 ? "coin" : "bread");
// The gaps between the children, centre to centre (px): taker-bearer (the
// calennig is held into it) and bearer-singer; an umbrella needs more, and so
// does the second gap when something is held into it (wide: the calennig as
// they look back at dawn, the bread and cheese the singer carries on).
const gapsOf = (wet, wide) => { const g = wet ? 62 : 50; return [g, wide ? g : wet ? 44 : 38]; };
function plan(ctx, st = {}) {
  const f = ctx.family, wild = WILD(f), wet = f === "rain" || f === "storm", scene = sceneOf(ctx), laden = scene === "round" && (st.since || 0) > 0;
  return {
    scene, step: scene === "round" ? stepOf(st) : scene, gift: giftOf(st.calls || 0), laden,
    song: wild ? 1600 : wet ? 2400 : 3600, hurry: wild, wet, gaps: gapsOf(wet, laden || scene === "setout"),
    sway: windOf(ctx) >= 2, snow: f === "snow", lit: ctx.phase === "dawn" || f === "fog",
  };
}

// ---- the places
const NAMES = { taker: { name: "calennig-taker" }, bearer: { name: "calennig-bearer" }, singer: { name: "calennig-singer" }, nain: { name: "calennig-folk" }, taid: { name: "calennig-folk" }, mam: { name: "calennig-home" } }; // data-sf-actor
const DOOR_ID = "calennig-door"; // data-sf-decor
// The narrowest card a house stands on: with the house at one end there is room for the three beside it.
const MIN_W = 240, INSET = 10, SINK = 2; // SINK: the house's foot below the card's top edge
const HAND_GAP = 36; // the taker's centre to the grown-up's: what is handed over is between their hands
const AT_HOME = 42; // the nearest child to the middle of their own door
// The calennig's box on the bearer: walking, held up singing. Held up it
// rises only 4 px, so that on a short card above the sprig stays off most of
// the card's name, and the stick feet still rest on the standing hand.
const CALENNIG_AT = [24, -8], CALENNIG_UP = [24, -12];

// What lies on the house: the lit window and lamp, the snow. In the house's own box, so it settles and is mirrored with it.
function dressHouse(S, P, spot, flip) {
  let html = "";
  if (P.lit) {
    html += frameHtml(S.pane, 0, (WINDOW.x + 1) * 2, (WINDOW.y + 1) * 2, { attrs: "data-pane" })
      + steadyGlowHtml(30, (LAMP.x + 1) * 2 + 1, (LAMP.y + 2) * 2, { opacity: 0.5, attrs: "data-lamp" }) + frameHtml(S.flame, 0, LAMP.x * 2, (LAMP.y + 1) * 2);
  }
  if (P.snow) html += frameHtml(S.houseSnow, 0, 0, 0, { attrs: "data-snow" });
  spot.firstChild.style.transform = flip ? "scaleX(-1)" : "";
  if (html) spot.insertAdjacentHTML("beforeend", `<div style="position:absolute;inset:0${flip ? ";transform:scaleX(-1)" : ""}">${html}</div>`);
}
// The cards for a door, best first: where the house covers least of what is
// drawn above it (cards with a blank spot first); for a neighbour's, another
// than the last one first, only when that covers no more and is in the same row
// of cards (further down there may be a slider under the house, whose bare
// track does not count as drawn).
function doorCards(cards, sp, last) {
  const need = { w: sp.w, up: sp.h - SINK, inset: 6 }, cost = (c) => blankCost(c, need);
  const list = blankFirst(upperCards(cards, MIN_W, 0.85).sort((a, b) => cost(a) - cost(b)), need);
  const other = list.find((c) => c.el !== last && Math.abs(c.top - list[0].top) < 8 && cost(c) <= cost(list[0]) + 0.5);
  return other ? [other, ...list.filter((c) => c !== other)] : list;
}
// The house for one sequence: on a card (a decoration), or, with no card
// wide enough, on the screen's bottom edge. → { hc (the door's middle), d
// (the way the children come), L (their leg), door(f), leave(), drop() (at a halt) }.
function siteFor(run, st, S, P, look, behind) {
  const sp = S[`house_${look}`], plats = DECOR.forPass(run.owner);
  st.side = -(st.side || -1);
  for (const card of doorCards(DECOR.forDecor(run.owner), sp, look === "home" ? null : st.last).slice(0, 4)) {
    const plat = plats.find((c) => c.el === card.el);
    if (!plat) continue;
    const deco = cardSpots(run, DOOR_ID, [{ el: card.el, frac: st.side > 0 ? 0.96 : 0.04, frame: 0 }], {
      h: sp.h, sink: SINK, sprite: () => sp,
      drawn: (box, s) => { s.flip = s.cx < box.card.left + box.card.width / 2; dressHouse(S, P, box.el.querySelector("[data-spot]"), s.flip); },
    });
    const s = deco.data.spots[0];
    if (s.cx != null) {
      const d = s.flip ? -1 : 1, hc = s.cx - d * DOOR_DX;
      // slid towards the middle, there may be no room for the three: the next card
      if ((d > 0 ? hc - plat.l : plat.r - hc) - INSET >= behind) {
        st.last = card.el;
        return { hc, d, L: cardLeg(plat, d, INSET), door: (f) => spotFrame(deco, s, f), leave: () => DECOR.retire(deco), drop: () => DECOR.remove(deco, true) };
      }
    }
    DECOR.remove(deco, false);
  }
  const d = st.side, hc = Math.round(innerWidth / 2 + d * 70), x0 = hc + d * DOOR_DX - sp.w / 2, y0 = innerHeight - sp.h + 2;
  const el = document.createElement("div");
  el.dataset.sfStageDoor = "";
  el.style.cssText = `position:absolute;left:${x0}px;top:${y0}px;width:${sp.w}px;height:${sp.h}px`;
  el.innerHTML = frameHtml(sp, 0, 0, 0, { attrs: "data-spot" });
  dressHouse(S, P, el.firstChild, d < 0);
  run.stage.appendChild(el);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
  let left = false;
  const leave = () => {
    if (left) return;
    left = true;
    if (run.dead) return el.remove();
    run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
  };
  return { hc, d, L: edgeLeg(d), door: (f) => setFrame(el.querySelector("[data-spot]"), sp, f), leave, drop: leave, stage: el };
}

// ---- the figures
function kid(X, kind) {
  const { C, S, run, look, P } = X;
  const a = C.actor(S[kind], NAMES[kind].name, { dress: (el) => LOOKS.dress(run, el, look, {
    umbrella: [(HOLD_COL + 1) * 2 - 18, -15], strips: { snow: S[`${kind}Snow`] }, mouth: [5, 14],
  }) });
  if (P.wet) wearFrame(a.el, S[`${kind}Hold`], 0, 0, "hold");
  if (kind === "bearer") {
    const box = wearFrame(a.el, S.calennig, CALENNIG_AT[0], CALENNIG_AT[1], "calennig");
    if (P.sway) run.loop(box.querySelector("img"), S.calennig.w, 700, 2);
    a.calennig = box;
  }
  return a;
}
// The calennig held up (singing) or carried.
const holdUp = (a, up) => { a.calennig.style.top = `${(up ? CALENNIG_UP : CALENNIG_AT)[1]}px`; };
const folk = (X, kind) => X.C.actor(X.S[kind], NAMES[kind].name);
// Standing, with the hands out under what they carry.
const stand = (X, a, d) => X.C.pose(a, a.gift ? FR.reach : FR.stand, d);
// A grown-up comes to the open door from the room behind it, or goes back in.
async function fromDoor(X, a) {
  const { C, L, hc, d } = X;
  C.place(a, hc, L.y, -d);
  C.pose(a, 0, -d);
  a.el.style.opacity = "0";
  return $(C.move(a.el, [{ ...C.at(a, hc + d * 6, L.y), opacity: 0 }, { ...C.at(a, hc, L.y), opacity: 1 }], 400));
}
const intoDoor = (X, a) => $(X.C.move(a.el, [{ ...X.C.at(a, X.hc, X.L.y), opacity: 1 }, { ...X.C.at(a, X.hc + X.d * 6, X.L.y), opacity: 0 }], 400));
// Each drops in a few steps short of the last one's place and walks to its own, one behind another.
async function arrive(X, spots) {
  const { C, L, d } = X;
  const from = X.site.stage ? L.x0 : onLeg(L, spots.at(-1)[1] - d * 40);
  let lag = 0;
  const all = spots.map(([a, x], i) => {
    lag += i ? ((X.P.gaps[i - 1] + 14) / a.speed) * 1000 : 0;
    const wait = lag;
    return safe(async () => {
      await $(C.wait(wait));
      if (!X.site.stage) await $(C.drop(a, L, from, d));
      else { C.place(a, L.x0, L.y, d); a.el.style.opacity = ""; }
      await $(C.walk(a, L, x));
      stand(X, a, d);
      return true;
    });
  });
  if (!(await Promise.all(all)).every(Boolean)) throw STOP;
}
// They go off the way of dir, the foremost first: along to the card's end and a hop down.
async function depart(X, list, dir, end) {
  const { C, L } = X;
  const all = list.map((a, i) => safe(async () => {
    await $(C.wait(i * 350));
    if (a.gift) setFrame(a.gift.box, a.gift.sp, dir > 0 ? 0 : 1);
    await $(C.walk(a, L, end));
    if (!X.site.stage) await $(routeStepOut(X, a, dir, 0));
    return true;
  }));
  if (!(await Promise.all(all)).every(Boolean)) throw STOP;
}
// A walk and something else at once. A halt of either stops the scene.
async function both(walk, f) {
  const ok = await Promise.all([safe(async () => { await walk; return true; }), safe(async () => { await f(); return true; })]);
  if (!ok.every(Boolean)) throw STOP;
}
// A note of the song, from just above the singer's hat.
function note(X, a) {
  const sp = X.S.note, at = actorAt(a.el), y = 0;
  const up = Math.max(4, Math.min(20, at ? at.top + y - sp.h - KEEP.y - 2 : 20));
  return rise(X.run, a.el, sp, 10, y, { cls: "sf-note", up, ms: 1500, dx: (Math.random() - 0.5) * 8 });
}
// The song for ms: mouths open in turn, notes rise, the calennig is held up.
async function sing(X, kids, ms) {
  const { C, d } = X, n = Math.max(2, Math.round(ms / 400));
  holdUp(kids[1], true);
  for (let k = 0; k < n; k++) {
    kids.forEach((a, i) => ((k + i) % 2 ? stand(X, a, d) : C.pose(a, a.gift ? FR.singLaden : FR.sing, d)));
    if (k % 3 !== 2) note(X, kids[k % kids.length]);
    await $(C.wait(400));
  }
  kids.forEach((a) => stand(X, a, d));
}
// What is handed over, in a grown-up's hand or the taker's (row: the hand's art row): the same
// point when they stand HAND_GAP apart, the coin between their fingers, the food resting on
// their hands, and the same way round whichever way the one who holds it faces.
const inHand = (a, sp, row, kind) => [Math.round(a.w / 2 + HAND_GAP / 2 - sp.w / 2), (row + 1) * 2 - (kind === "coin" ? 5 : sp.h - 2)];
function give(a, S, kind, row) {
  const sp = S[kind], box = wearFrame(a.el, sp, ...inHand(a, sp, row, kind), kind, kind === "bread" && a.d < 0 ? 1 : 0);
  if (kind === "bread") Object.assign(a, { gift: { box, sp }, carry: FR.carry });
  return box;
}
// The food from the last door, in the singer's hands for the rest of the round.
const carryOn = (X, a) => { a.d = X.d; give(a, X.S, "bread", 12); };
// A wave: the hand moves for ms.
const wave = (X, a, ms) => $(X.C.hold([[a, [2, 3], -X.d]], ms, 260));

// ---- the scenes
// Morning: a call at a door.
async function call(X) {
  const { C, S, P, hc, d, D } = X;
  const [taker, bearer, singer] = ["taker", "bearer", "singer"].map((k) => kid(X, k));
  const kids = [taker, bearer, singer], host = folk(X, (D.st.calls || 0) % 2 ? "taid" : "nain");
  const [g1, g2] = P.gaps, x = hc - d * HAND_GAP;
  if (P.laden) carryOn(X, singer);
  await arrive(X, [[taker, x], [bearer, x - d * g1], [singer, x - d * (g1 + g2)]]);
  // the song at the shut door; it opens while they sing
  await sing(X, kids, P.song / 2);
  X.site.door(1);
  await fromDoor(X, host);
  await sing(X, kids, P.song / 2);
  holdUp(bearer, false);
  // the gift, from hand to hand
  C.pose(host, 1, -d);
  C.pose(taker, FR.reach, d);
  const held = give(host, S, P.gift, 16);
  await $(C.wait(1200));
  held.remove();
  const got = give(taker, S, P.gift, 12);
  diaryMark(D, "calls", (D.st.calls || 0) + 1);
  diaryMark(D, "since", (D.st.since || 0) + 1);
  C.pose(host, 0, -d);
  await $(C.wait(800));
  if (P.gift === "coin") { got.remove(); C.pose(taker, FR.stand, d); } // into the pocket
  holdUp(bearer, true);
  await wave(X, host, P.hurry ? 600 : 1100);
  holdUp(bearer, false);
  await intoDoor(X, host);
  X.site.door(0);
  await $(C.wait(200));
  // back the way they came, the last in the line first; the house goes once the last has turned from it
  await both(depart(X, [singer, bearer, taker], -d, X.L.x0), async () => { await $(C.wait(1000)); X.site.leave(); });
}
// Dawn: out of their own door, a wave, and off.
async function setOut(X) {
  const { C, L, hc, d, P } = X;
  const kids = ["taker", "bearer", "singer"].map((k) => kid(X, k)), [taker, bearer, singer] = kids;
  const mam = folk(X, "mam"), [g1, g2] = P.gaps, last = hc - d * AT_HOME;
  const spots = [last - d * (g1 + g2), last - d * g2, last];
  await $(C.wait(600));
  X.site.door(1);
  await $(C.wait(300));
  const walks = [];
  for (let i = 0; i < 3; i++) {
    const a = kids[i];
    await $(throughDoor(C, a, hc, true, { d: -d, stand: FR.stand, step: 6 }));
    a.y = L.y;
    walks.push(C.walk(a, L, spots[i]).then((ok) => { if (ok) C.pose(a, FR.stand, d); return ok; })); // looking back at the door
    if (i < 2) await $(C.wait(((P.gaps[i] + 8) / a.speed) * 1000));
  }
  if (!(await Promise.all(walks)).every(Boolean)) throw STOP;
  await fromDoor(X, mam);
  holdUp(bearer, true);
  await wave(X, mam, 1300);
  holdUp(bearer, false);
  // she waves them off, goes in and shuts the door while they are still on their way
  await both(depart(X, [taker, bearer, singer], -d, L.x0), async () => {
    await wave(X, mam, 800);
    C.pose(mam, 0, -d);
    await intoDoor(X, mam);
    X.site.door(0);
    await $(C.wait(300));
    X.site.leave();
  });
}
// The end of a round: home with what they were given, and in at their own door.
async function home(X) {
  const { C, L, hc, d, P, D } = X;
  const kids = ["taker", "bearer", "singer"].map((k) => kid(X, k)), [taker, bearer, singer] = kids;
  const mam = folk(X, "mam"), [g1, g2] = P.gaps, x = hc - d * AT_HOME;
  carryOn(X, singer);
  await arrive(X, [[taker, x], [bearer, x - d * g1], [singer, x - d * (g1 + g2)]]);
  X.site.door(1);
  await fromDoor(X, mam);
  holdUp(bearer, true);
  await wave(X, mam, 1200);
  holdUp(bearer, false);
  C.pose(mam, 0, -d);
  await intoDoor(X, mam);
  diaryMark(D, "since", 0);
  const all = kids.map((a) => safe(async () => {
    await $(C.walk(a, L, hc - d * 6));
    return $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, hc + d * 2, a.y), opacity: 0 }], 350));
  }));
  if (!(await Promise.all(all)).every(Boolean)) throw STOP;
  X.site.door(0);
  await $(C.wait(500));
}
const PLAYS = { call, setout: setOut, home };

// ---- one sequence
async function play(run, ctx) {
  if (!sceneOf(ctx)) return;
  const S = sprites(), st = run.sf || (run.sf = {});
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "cgDate", {}), P = plan(ctx, D.st), look = LOOKS.of(ctx);
  const own = P.step !== "call";
  const site = siteFor(run, st, S, P, own ? "home" : (D.st.calls || 0) % 2 ? "blue" : "red", (own ? AT_HOME : HAND_GAP) + P.gaps[0] + P.gaps[1]);
  let done = false;
  try {
    done = await castPass(run, { legs: [site.L], speed: P.hurry ? 87 : 58, cycle: P.hurry ? 320 : 480, stand: FR.stand, jump: FR.jump }, async (C) => {
      run.onHalt.add(site.drop); // a scroll or a dialog: the house goes with its figures
      await PLAYS[P.step]({ C, run, S, P, D, look, site, L: site.L, hc: site.hc, d: site.d });
    });
  } finally {
    run.onHalt.delete(site.drop);
    if (done) site.leave(); else site.drop();
  }
  await run.sleep(done ? 3500 : 1500);
}

defineSeason({
  id: "calennig-gb",
  name: "Calennig",
  aka: ["Hel Calennig"],
  since: "0.3.4",
  cultures: ["uk"],
  date: DATE.fixed(1, 1),
  region: "Wales",
  parts: { lead: { days: 0 }, day: { phases: ["dawn", "morning"] }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child with the calennig", select: '[data-sf-actor="calennig-bearer"]' },
    decor: { name: "the door", id: "calennig-door", min: 1 },
  },
  internals: { ART, sprites, BODY, ADULT, FR, KIDS, CALENNIG, HOUSE, DOOR, SCENES, plan, sceneOf, stepOf, giftOf, gapsOf, CALLS_A_ROUND, MIN_W, INSET, HAND_GAP, AT_HOME, BREAD, WINDOW, LAMP },
});
} // end of the show's own code
}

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
//           grown-up waves from the doorway, and they walk off along the card
//   round   morning: a call at a door (song, door, gift, wave, on they go);
//           after two calls the next sequence is the walk home and in at
//           their own door (stepOf(), from what the date has seen)
// The house stands only while its sequence plays: it covers a card for as
// short a time as the scene allows.
//
// Weather (plan()), all of it the show's own: rain and storm bring umbrellas
// and a shorter song, a storm or wild weather a quicker step; wind stirs the
// sprig; snow lies on the roofs and the woollen hats; dawn and fog light the
// window and the lamp; freezing shows breath.

// ---- art
const CG_PAL = {
  ...PAL,
  r: "#cf2f2b", d: "#8c1f22", p: "#f08a80", // the apple, its shade, its shine
  e: "#2c6e34", g: "#62b84c", // the sprig
  h: "#f1ece0", H: "#cfc8b4", // whitewash and its shade
  X: "#4a5260", x: "#687284", // slate
  t: "#9a9ea6", // the step
  W: "#44546e", J: "#ffdf96", // a window pane, dark and lit
  m: "#3a2a22", // the room behind the door
  c: "#c26b32", C: "#eca764", // copper
  q: "#3b3f55", // trousers
  i: "#e6e0d2", // an apron
  z: "#b9b6ae", // grey hair
};

// The calennig, 13 x 18: a green sprig, the red apple studded with hazelnuts
// (a brown cup over a light nut), and three wooden sticks splayed like a
// tripod. Frame 1: the sprig leans.
const APPLE = [
  "...rrr.rrr...", "..rpprrbbrr..", ".rprrrrllrrr.", ".rbbrrrrrrrr.", ".rllrrbbrrrd.", ".rrrrrllrbbd.", "..drrrrrrlld.", "...ddrrrdd...",
  "....l.l.l....", "...ll.l.ll...", "...l..l..l...", "..l...l...l..", ".ll...l...ll.", ".l....l....l.",
];
const SPRIGS = [
  ["......g......", "..gg..e..gg..", "...ggeeegg...", ".....eee....."],
  [".......g.....", "...gg..e..gg.", "....ggeeegg..", ".....eee....."],
];
const CALENNIG = SPRIGS.map((s) => [...s, ...APPLE]);

// The children, 14 x 16, facing right: a woolly hat (A, its brim B), hair (K),
// the project's one face, a scarf (S), a coat (C). Frames: walk 0-3, stand 4,
// sing 5, reach 6 (the hand out), jump 7. The bearer's arm is always forward
// under the apple; 5 lifts it.
const FR = { stand: 4, sing: 5, reach: 6, jump: 7 };
const LEGS = [
  ["....qq.qq.....", "...qq...qq....", "..kkk...kkk..."], [".....qqqq.....", ".....qqqq.....", ".....kkkkk...."],
  ["....qq..qq....", "....qq...qq...", "...kkk...kkk.."], [".....qqqq.....", ".....qq.qq....", ".....kkkkk...."],
  [".....qq.qq....", ".....qq.qq....", ".....kkk.kkk.."], [".....qq.qq....", ".....qq.qq....", ".....kkk.kkk.."],
  [".....qq.qq....", ".....qq.qq....", ".....kkk.kkk.."], ["...qq.....qq..", "..qq.......qq.", "..kk.......kk."],
];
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
  if (f === FR.sing) { P(8, 6, "k"); P(9, 6, "k"); }
  H(5, 9, 8, k.S); P(4, 9, k.S);
  for (let y = 9; y <= 12; y++) H(y < 11 ? 4 : 3, y < 11 ? 9 : 10, y, k.C);
  const arm = name === "bearer" ? (f === FR.sing ? [[8, 9], [9, 9], [10, 9], [11, 8], [12, 8, "s"], [13, 8, "s"]] : [[8, 10], [9, 10], [10, 10], [11, 10], [12, 10, "s"], [13, 10, "s"]])
    : f === FR.reach ? [[8, 10], [9, 10], [10, 10], [11, 10], [12, 10, "s"], [13, 10, "s"]]
      : [[7, 10, "k"], [7, 11, "k"], [7, 12, "s"]];
  for (const [x, y, c] of arm) P(x, y, c || k.C);
  if (name === "bearer" || f === FR.reach) for (const [x, y] of arm) if (x < 12 && g[y + 1][x] === k.C) P(x, y + 1, "k");
  LEGS[f].forEach((row, i) => [...row].forEach((c, x) => { if (c !== ".") P(x, 13 + i, c); }));
  return out(g);
}
const BODY = Object.fromEntries(Object.entries(KIDS).map(([n, k]) => [n, Array.from({ length: 8 }, (_, f) => kidFrame(k, n, f))]));

// The grown-ups, 13 x 20, facing right: hair (K), a jumper (C), an apron or
// trousers (L). 0 stand, 1 the hand out and low, to a child, 2 a wave.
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
  const arm = f === 1 ? [[7, 11], [8, 12], [9, 13], [10, 13], [11, 14, "s"], [12, 14, "s"]] : f === 2 ? [[9, 10], [10, 9], [11, 8], [11, 7, "s"], [11, 6, "s"]] : [[6, 11, "k"], [6, 12, "k"], [6, 13, "k"], [6, 14, "s"]];
  for (const [x, y, c] of arm) P(x, y, c || k.C);
  if (f === 1) for (const [x, y] of arm) if (x < 11 && g[y + 1][x] === k.C) P(x, y + 1, "k");
  return out(g);
}
const ADULT = Object.fromEntries(Object.entries(FOLK).map(([n, k]) => [n, [0, 1, 2].map((f) => adultFrame(k, f))]));

const BREAD = [["..llll....", ".lblblb.y.", "lllllllyyy", "bbbbbbbycy", ".bbbbb.yyy"]];
const COIN = [[".cc.", "cCcc", "cccc", ".cc."]];
const NOTE = [["..yy.", "..y.y", "..y..", "..y..", "yyy..", "yyy.."]];

// The house, 34 x 32: a slate roof, a whitewashed front, a window each side
// and a door as tall as the grown-ups. 0 shut, 1 open (the leaf swung in).
const HW = 34, HH = 32, DOOR = { x0: 10, x1: 23, y0: 8, y1: 29 };
function houseFrame(f) {
  const g = grid(HW, HH), [P, H, V] = pen(g);
  V(27, 0, 3, "t"); V(28, 0, 3, "t"); H(26, 29, 0, "X");
  for (let y = 1; y <= 5; y++) H(Math.max(0, 5 - y), Math.min(33, 28 + y), y, y % 2 ? "X" : "x");
  H(0, 33, 6, "X");
  for (let y = 7; y < 30; y++) { H(1, 32, y, "h"); P(32, y, "H"); }
  H(1, 32, 7, "H");
  V(DOOR.x0 - 1, DOOR.y0 - 1, DOOR.y1, "G"); V(DOOR.x1 + 1, DOOR.y0 - 1, DOOR.y1, "G"); H(DOOR.x0 - 1, DOOR.x1 + 1, DOOR.y0 - 1, "G");
  for (let y = DOOR.y0; y <= DOOR.y1; y++) H(DOOR.x0, DOOR.x1, y, f ? "m" : "D");
  if (f) { V(DOOR.x0, DOOR.y0, DOOR.y1, "D"); V(DOOR.x0 + 1, DOOR.y0 + 1, DOOR.y1 - 1, "D"); }
  else { P(21, 20, "y"); P(21, 21, "y"); H(13, 20, 11, "G"); H(13, 20, 16, "G"); }
  for (const x of [2, 27]) { H(x, x + 4, 12, "t"); for (let y = 13; y <= 18; y++) H(x, x + 4, y, "W"); V(x + 2, 13, 18, "t"); H(x, x + 4, 19, "t"); }
  H(0, 33, 30, "t"); H(0, 33, 31, "t");
  return out(g);
}
const HOUSE = [0, 1].map(houseFrame);
const PANE = [["JJ.JJ", "JJ.JJ", "JJ.JJ", "JJ.JJ", "JJ.JJ", "JJ.JJ"]];
// Door colours: a neighbour's red, another's blue, and the children's own green.
const DOORS = { red: { D: "#9c2f2a", G: "#c25a4e" }, blue: { D: "#2f5288", G: "#5479b4" }, home: { D: "#35683f", G: "#5b9466" } };

const art = (frames, o) => ({ frames, pal: CG_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.entries(BODY).flatMap(([n, f]) => [[n, art(f)], [`${n}Snow`, over(snowTop(f, { maxRow: 2, rel: true }))]])),
  ...Object.fromEntries(Object.entries(ADULT).map(([n, f]) => [n, art(f)])),
  calennig: art(CALENNIG), bread: art(BREAD), coin: art(COIN), note: art(NOTE),
  ...Object.fromEntries(Object.entries(DOORS).map(([n, c]) => [`house_${n}`, art(HOUSE, { pal: { ...CG_PAL, ...c } })])),
  houseSnow: over(snowTop([HOUSE[0]], { maxRow: 8 })), pane: over(PANE),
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
// calennig is held into it) and bearer-singer; an umbrella needs more.
const gapsOf = (wet) => (wet ? [62, 44] : [54, 38]);
function plan(ctx, st = {}) {
  const f = ctx.family, wild = WILD(f), wet = f === "rain" || f === "storm", scene = sceneOf(ctx);
  return {
    scene, step: scene === "round" ? stepOf(st) : scene, gift: giftOf(st.calls || 0),
    song: wild ? 1600 : wet ? 2400 : 3600, hurry: wild, wet, gaps: gapsOf(wet),
    sway: windOf(ctx) >= 2, snow: f === "snow", lit: ctx.phase === "dawn" || f === "fog",
  };
}

// ---- the places
const NAMES = { taker: { name: "calennig-taker" }, bearer: { name: "calennig-bearer" }, singer: { name: "calennig-singer" }, nain: { name: "calennig-folk" }, taid: { name: "calennig-folk" }, mam: { name: "calennig-home" } }; // data-sf-actor
const DOOR_ID = "calennig-door"; // data-sf-decor
// The narrowest card a house stands on: with the house at one end there is room for the three beside it.
const MIN_W = 240, INSET = 10;
const HAND_GAP = 26; // the taker's centre to the grown-up's: their hands meet
const AT_HOME = 42; // the nearest child to the middle of their own door
const CALENNIG_AT = [20, -12], CALENNIG_UP = [20, -16]; // the calennig's box on the bearer: walking, held up singing

function extras(S, P, left, top) {
  let html = "";
  if (P.lit) {
    html += frameHtml(S.pane, 0, left + 6, top + 28, { attrs: "data-pane" }) + frameHtml(S.pane, 0, left + 56, top + 28, { attrs: "data-pane" })
      + steadyGlowHtml(36, left + 36, top + 14, { opacity: 0.5 });
  }
  if (P.snow) html += frameHtml(S.houseSnow, 0, left, top, { attrs: "data-snow" });
  return html;
}
// The cards for a door, best first: where the house covers least of what is
// drawn above it (cards with a blank spot first); for a neighbour's, another
// than the last one first when that is as good.
const SPARE = 60; // px² of weighted cover two doors may differ by and still take turns
function doorCards(cards, sp, last) {
  const need = { w: sp.w, up: sp.h }, cost = (c) => blankCost(c, need);
  const list = blankFirst(upperCards(cards, MIN_W, 0.85).sort((a, b) => cost(a) - cost(b)), need);
  const other = list.find((c) => c.el !== last && cost(c) <= cost(list[0]) + SPARE);
  return other ? [other, ...list.filter((c) => c !== other)] : list;
}
// The house for one sequence: on a card (a decoration), or, with no card
// wide enough, on the screen's bottom edge. → { hc (the door's middle), d
// (the way the children come), L (their leg), door(f), leave() }.
function siteFor(run, st, S, P, look, behind) {
  const sp = S[`house_${look}`], plats = DECOR.forPass(run.owner);
  st.side = -(st.side || -1);
  for (const card of doorCards(DECOR.forDecor(run.owner), sp, look === "home" ? null : st.last).slice(0, 4)) {
    const plat = plats.find((c) => c.el === card.el);
    if (!plat) continue;
    const deco = cardSpots(run, DOOR_ID, [{ el: card.el, frac: st.side > 0 ? 0.96 : 0.04, frame: 0 }], {
      h: sp.h, sink: 2, sprite: () => sp,
      drawn: (box, s) => box.el.insertAdjacentHTML("beforeend", extras(S, P, s.x0 - box.x, box.h - sp.h)),
    });
    const s = deco.data.spots[0];
    if (s.cx != null) {
      const hc = s.cx, d = hc - plat.l >= plat.r - hc ? 1 : -1;
      // slid towards the middle, there may be no room for the three: the next card
      if ((d > 0 ? hc - plat.l : plat.r - hc) - INSET >= behind) {
        st.house = deco;
        st.last = card.el;
        return { hc, d, L: cardLeg(plat, d, INSET), door: (f) => spotFrame(deco, s, f), leave: () => DECOR.retire(deco) };
      }
    }
    DECOR.remove(deco, false);
  }
  const d = st.side, hc = Math.round(innerWidth / 2 + d * 70), x0 = hc - sp.w / 2, y0 = innerHeight - sp.h + 2;
  const el = document.createElement("div");
  el.dataset.sfStageDoor = "";
  el.style.cssText = `position:absolute;left:${x0}px;top:${y0}px;width:${sp.w}px;height:${sp.h}px`;
  el.innerHTML = frameHtml(sp, 0, 0, 0, { attrs: "data-spot" }) + extras(S, P, 0, 0);
  run.stage.appendChild(el);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
  const leave = () => {
    if (run.dead) return el.remove();
    run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
  };
  return { hc, d, L: edgeLeg(d), door: (f) => setFrame(el.querySelector("[data-spot]"), sp, f), leave, stage: el };
}

// ---- the figures
function kid(X, kind) {
  const { C, S, run, look, P } = X;
  const a = C.actor(S[kind], NAMES[kind].name, { dress: (el) => LOOKS.dress(run, el, look, {
    umbrella: [-13, -16], strips: { snow: S[`${kind}Snow`] }, mouth: [5, 14],
  }) });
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
// A grown-up comes to the open door from the room behind it, or goes back in.
async function fromDoor(X, a) {
  const { C, L, hc, d } = X;
  C.place(a, hc, L.y, -d);
  C.pose(a, 0, -d);
  a.el.style.opacity = "0";
  return $(C.move(a.el, [{ ...C.at(a, hc + d * 6, L.y), opacity: 0 }, { ...C.at(a, hc, L.y), opacity: 1 }], 400));
}
const intoDoor = (X, a) => $(X.C.move(a.el, [{ ...X.C.at(a, X.hc, X.L.y), opacity: 1 }, { ...X.C.at(a, X.hc + X.d * 6, X.L.y), opacity: 0 }], 400));
// Each drops in at the card's end and walks to its place, one behind another.
async function arrive(X, spots) {
  const { C, L, d } = X;
  let lag = 0;
  const all = spots.map(([a, x], i) => {
    lag += i ? ((X.P.gaps[i - 1] + 14) / a.speed) * 1000 : 0;
    const wait = lag;
    return safe(async () => {
      await $(C.wait(wait));
      if (!X.site.stage) await $(C.drop(a, L, L.x0, d));
      else { C.place(a, L.x0, L.y, d); a.el.style.opacity = ""; }
      await $(C.walk(a, L, x));
      C.pose(a, FR.stand, d);
      return true;
    });
  });
  if (!(await Promise.all(all)).every(Boolean)) throw STOP;
}
// They go off the way of dir, the foremost first: along to the card's end and a hop down.
async function depart(X, list, dir, end) {
  const { C, L } = X;
  const all = list.map((a, i) => safe(async () => {
    await $(C.wait(i * 700));
    await $(C.walk(a, L, end));
    if (!X.site.stage) await $(routeStepOut(X, a, dir, 0));
    return true;
  }));
  if (!(await Promise.all(all)).every(Boolean)) throw STOP;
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
    kids.forEach((a, i) => C.pose(a, (k + i) % 2 ? FR.stand : FR.sing, d));
    if (k % 3 !== 2) note(X, kids[k % kids.length]);
    await $(C.wait(400));
  }
  kids.forEach((a) => C.pose(a, FR.stand, d));
}
// Where a gift sits in a grown-up's hand, or in the taker's (row: the hand's art row): the same
// point when they stand HAND_GAP apart, its top just above the hand, under the chin.
const inHand = (a, sp, row) => [Math.round(a.w / 2 + HAND_GAP / 2 - sp.w / 2), (row + 1) * 2 - 5];

// ---- the scenes
// Morning: a call at a door.
async function call(X) {
  const { C, S, run, P, hc, d, D } = X;
  const [taker, bearer, singer] = ["taker", "bearer", "singer"].map((k) => kid(X, k));
  const kids = [taker, bearer, singer], host = folk(X, (D.st.calls || 0) % 2 ? "taid" : "nain");
  const [g1, g2] = P.gaps, x = hc - d * HAND_GAP;
  await arrive(X, [[taker, x], [bearer, x - d * g1], [singer, x - d * (g1 + g2)]]);
  // the song at the shut door; it opens while they sing
  await sing(X, kids, P.song / 2);
  X.site.door(1);
  await fromDoor(X, host);
  await sing(X, kids, P.song / 2);
  holdUp(bearer, false);
  // the gift, from hand to hand
  const sp = S[P.gift];
  const held = wearFrame(host.el, sp, ...inHand(host, sp, 14), P.gift);
  C.pose(host, 1, -d);
  C.pose(taker, FR.reach, d);
  await $(C.wait(1200));
  held.remove();
  wearFrame(taker.el, sp, ...inHand(taker, sp, 10), P.gift);
  diaryMark(D, "calls", (D.st.calls || 0) + 1);
  diaryMark(D, "since", (D.st.since || 0) + 1);
  C.pose(host, 0, -d);
  await $(C.wait(900));
  if (P.gift === "coin") { taker.el.querySelector('[data-look="coin"]').remove(); C.pose(taker, FR.stand, d); } // into the pocket
  C.pose(host, 2, -d);
  holdUp(bearer, true);
  await $(C.wait(P.hurry ? 600 : 1200));
  holdUp(bearer, false);
  await intoDoor(X, host);
  X.site.door(0);
  await $(C.wait(300));
  // back the way they came, the last in the line first
  await depart(X, [singer, bearer, taker], -d, X.L.x0);
}
// Dawn: out of their own door, a wave, and off.
async function setOut(X) {
  const { C, L, hc, d, P, D } = X;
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
    walks.push(C.walk(a, L, spots[i]).then((ok) => { if (ok) C.pose(a, FR.stand, -d); return ok; }));
    if (i < 2) await $(C.wait(((P.gaps[i] + 8) / a.speed) * 1000));
  }
  if (!(await Promise.all(walks)).every(Boolean)) throw STOP;
  await fromDoor(X, mam);
  C.pose(mam, 2, -d);
  holdUp(bearer, true);
  await $(C.wait(1500));
  holdUp(bearer, false);
  await depart(X, [taker, bearer, singer], -d, L.x0);
  C.pose(mam, 0, -d);
  await intoDoor(X, mam);
  X.site.door(0);
}
// The end of a round: home with what they were given, and in at their own door.
async function home(X) {
  const { C, S, L, hc, d, P, D } = X;
  const kids = ["taker", "bearer", "singer"].map((k) => kid(X, k)), [taker, bearer, singer] = kids;
  const mam = folk(X, "mam"), [g1, g2] = P.gaps, x = hc - d * AT_HOME;
  wearFrame(taker.el, S.bread, ...inHand(taker, S.bread, 10), "bread");
  await arrive(X, [[taker, x], [bearer, x - d * g1], [singer, x - d * (g1 + g2)]]);
  X.site.door(1);
  await fromDoor(X, mam);
  C.pose(mam, 2, -d);
  holdUp(bearer, true);
  await $(C.wait(1500));
  holdUp(bearer, false);
  await intoDoor(X, mam);
  diaryMark(D, "since", 0);
  for (const a of kids) {
    await $(C.walk(a, L, hc - d * 6));
    await $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, hc + d * 2, a.y), opacity: 0 }], 350));
  }
  X.site.door(0);
  await $(C.wait(700));
}
const PLAYS = { call, setout: setOut, home };

// ---- one sequence
async function play(run, ctx) {
  if (!sceneOf(ctx)) return;
  const S = sprites(), st = run.sf || (run.sf = {});
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "cgDate", {}), P = plan(ctx, D.st), look = LOOKS.of(ctx);
  if (st.house && !st.house.dead) DECOR.retire(st.house); // one a halt left standing
  const own = P.step !== "call";
  const site = siteFor(run, st, S, P, own ? "home" : (D.st.calls || 0) % 2 ? "blue" : "red", (own ? AT_HOME : HAND_GAP) + P.gaps[0] + P.gaps[1]);
  let done = false;
  try {
    done = await castPass(run, { legs: [site.L], speed: P.hurry ? 87 : 58, cycle: P.hurry ? 320 : 480, stand: FR.stand, jump: FR.jump }, async (C) => {
      await PLAYS[P.step]({ C, run, S, P, D, look, ctx, site, L: site.L, hc: site.hc, d: site.d });
    });
  } finally {
    // the house goes as soon as its scene is over (after a halt it stays until the next one)
    if (done || site.stage) site.leave();
  }
  await run.sleep(1500);
}

defineSeason({
  id: "calennig-gb",
  name: "Calennig",
  aka: ["Hel Calennig", "Calennig (Welsh New Year's gift)"],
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
  internals: { ART, sprites, BODY, ADULT, FR, KIDS, CALENNIG, HOUSE, DOOR, SCENES, plan, sceneOf, stepOf, giftOf, gapsOf, CALLS_A_ROUND, MIN_W, INSET, HAND_GAP, AT_HOME },
});

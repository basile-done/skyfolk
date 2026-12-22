// saint-medard-fr: La Saint-Médard, 8 June and the three days after: someone steps out of a house door, turns their face up to the sky and holds out a hand (rain: the umbrella goes up, forty days, the saying says; dry: it stays shut); 9 and 10 June the umbrella is stood by the door; 11 June the same look again (fine: the umbrella goes back indoors; wet: it stays out)
//
// A weather saying, not a feast: the saint is not drawn, the watcher is an
// ordinary bareheaded person, and nothing says the saying works. The card
// remembers nothing from another day, so every day is judged by its own sky:
// the plan is read again at the moment of the verdict, so a sky that changes
// while the show plays is followed.
//
//   look  (8 June)      out of the door, face up, a hand held out. Wet: drops
//         on the palm, and the umbrella goes up. Dry: the hand stays dry, a
//         hop, a stroll without the umbrella. Hot and dry: a fan, and the
//         umbrella as a sunshade. Fog: nothing can be told, a shrug.
//   keep  (9, 10 June)  one small beat: the folded umbrella stood by the door
//         (in rain opened first; in the cold a coat hung up too), then only
//         a glance from the doorway.
//   again (11 June)     the same look. Fine: the umbrella is carried indoors.
//         Wet: it goes up and stays by the door. Grey: a shrug, it stays.
// A storm (every day): the watcher stays at the doorway. Without cards the
// same is played along the bottom edge of the screen, the umbrella carried.

const SM_PAL = {
  ...PAL,
  J: "#c4503e", j: "#8f3429", T: "#3d4a68", h: "#5b3a22", B: "#332a28", // jacket, sleeve, trousers, hair, shoes
  W: "#e4d8bf", M: "#c3b498", R: "#a5523c", C: "#7f3d2e", // wall, stone joints, tiles
  D: "#4f7a5c", E: "#3a5c45", F: "#f4f1e8", P: "#9fc4dc", L: "#ffd98a", Q: "#382e2a", S: "#a49d92", // door, its panels, frames, pane, lit, dark inside, step
};

// ---- the watcher, 20 × 22, facing right: head (rows 0–6), jacket (7–14),
// trousers and shoes (15–21). The body stands left of the middle so that the
// outstretched hand stays in the frame.
const HEAD_LEVEL = [
  "..hhh..",
  ".hhhhh.",
  "hhhhss.",
  "hhssks.",
  "hhsssss",
  ".hssss.",
  "...ss..",
];
// Head tipped back: the eye high, the nose pointing up, the chin forward.
const HEAD_UP = [
  ".....s.",
  "..hhsss",
  ".hhskss",
  "hhssss.",
  "hhsss..",
  "hhss...",
  "..ss...",
];
// Arms: pixels from the shoulder (9, 9); the pixels marked "s" are the hand.
const ARMS = {
  side: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5, "s"]],
  out: [[0, 0, "J"], [1, 0, "J"], [2, 0, "J"], [3, 0, "J"], [4, 0, "J"], [5, 0, "J"], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 0, "s"], [7, 0, "s"], [8, 0, "s"], [9, 0, "s"], [9, -1, "s"], [6, 1, "s"], [7, 1, "s"], [8, 1, "s"]],
  check: [[0, 0], [0, 1], [1, 2], [2, 2], [3, 1], [4, 1, "s"], [5, 1, "s"], [5, 0, "s"]],
  hold: [[0, 0], [0, 1], [1, 2], [2, 1], [3, 0], [4, 0, "s"], [4, -1, "s"]],
  shrug: [[0, 0], [0, 1], [1, 2], [2, 2], [3, 2], [4, 1, "s"], [5, 1, "s"], [5, 0, "s"]],
  fan: [[0, 0], [1, 1], [2, 1], [3, 0], [3, -1], [3, -2, "s"]],
  reach: [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4], [5, 5, "s"], [6, 5, "s"]],
};
function body(o = {}) {
  const g = grid(20, 22), [P, H, V] = pen(g), lg = o.legs || [0, 0];
  if (lg === "tuck") { H(5, 9, 15, "T"); H(5, 6, 16, "T"); H(9, 10, 16, "T"); H(4, 6, 17, "B"); H(9, 11, 17, "B"); }
  else {
    const [a, b] = lg;
    for (let y = 15; y <= 20; y++) { const t = (y - 15) / 5, A = Math.round(a * t), Bx = Math.round(b * t); H(5 + A, 6 + A, y, "T"); H(8 + Bx, 9 + Bx, y, "T"); }
    H(5 + a, 7 + a, 21, "B"); H(8 + b, 10 + b, 21, "B");
  }
  H(6, 9, 7, "J");
  for (let y = 8; y <= 14; y++) H(4, 10, y, "J");
  V(4, 9, 14, "j"); P(9, 7, "F"); P(8, 8, "F");
  (o.up ? HEAD_UP : HEAD_LEVEL).forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") P(x + 4, y, ch); }));
  if (o.arm === "shrug") { for (const [x, y, c] of [[5, 9], [4, 10], [3, 11], [2, 11], [1, 10, "s"], [0, 10, "s"], [0, 9, "s"]]) P(x, y, c || "j"); }
  for (const [x, y, c] of ARMS[o.arm || "side"]) P(9 + x, 9 + y, c || "j");
  return out(g);
}
const WALK = [[-2, 2], [0, 0], [1, -1], [0, 0]];
const WATCHER = [
  ...WALK.map((legs) => body({ legs })), body({ legs: "tuck" }), body(),
  body({ up: true }), body({ up: true, arm: "out" }), body({ arm: "out" }),
  body({ arm: "hold" }), body({ up: true, arm: "hold" }), body({ arm: "shrug" }),
  body({ arm: "fan" }), body({ arm: "reach" }),
  body({ arm: "hold", legs: [-2, 2] }), body({ arm: "hold" }), body({ arm: "check" }),
];
// UP the face to the sky; OUT the same with the hand held out; PALM looking
// along the arm at the hand; CARRY (2 frames) walking under the umbrella.
const F = { STAND: 5, UP: 6, OUT: 7, PALM: 8, HOLD: 9, HOLDUP: 10, SHRUG: 11, FAN: 12, REACH: 13, CARRY: 14, CHECK: 16 };

// Drops falling on the open palm, two steps; the bottom row the splash.
const DROPS = [
  [".g.....", ".u.....", "....g..", "....u..", "......g", "......u", "..g....", "..u....", "v.v.v.v"],
  ["....g..", "....u..", "......g", "g.....u", "u.g....", "..u....", ".....g.", ".....u.", ".v.v.v."],
];
// The folded umbrella, leaning: the crooked handle up, the cloth narrowing
// to the tip.
const FOLDED = [
  "..llll.", ".l....l", ".l....l", "......l", ".....l.", "....uv.", "...uvvu", "...uvvu", "..uvvu.",
  "..uvu..", "..uvu..", ".uvu...", ".uu....", ".uu....", ".u.....", "k......", "k......",
];
// A coat hung on a peg.
const COAT = [
  "....k....", "...yky...", "..ynany..", ".yyyayyy.", "yyyyayyyy", "yy.yay.yy", "yy.yay.yy", "yy.yay.yy", "yy.yay.yy",
  "aa.yay.aa", "..yyayy..", "..yyayy..", ".yyyayyy.", ".yyyayyy.",
];
// A folding hand fan, two steps of the wrist.
const FAN = [["y.y.y.y", "ybyyyby", ".ybyby.", "..yby..", "...a..."], [".y.y.y.", "ybybyby", "yybybyy", "..bbb..", "...a..."]];

// ---- the house, 38 × 30: a tiled eave, a stone wall, a door (shut or
// open) and a window. Frame = open + 2 × lit + 4 × snow.
const HW = 38, HH = 30;
function house(f) {
  const open = f % 2, lit = Math.floor(f / 2) % 2, snow = f >= 4;
  const g = grid(HW, HH), [P, H, V] = pen(g);
  H(2, 35, 0, "C"); H(1, 36, 1, "R"); H(0, 37, 2, "R"); H(0, 37, 3, "R"); H(0, 37, 4, "C");
  for (let x = 2; x < 37; x += 4) { V(x, 1, 2, "C"); P(x + 2, 3, "C"); }
  for (let y = 5; y < HH; y++) H(1, 36, y, "W");
  for (const [x, y] of [[20, 7], [30, 7], [2, 12], [25, 24], [31, 23], [33, 9], [1, 24], [33, 27], [22, 11]]) H(x, x + 2, y, "M");
  H(3, 18, 6, "F"); V(3, 7, 28, "F"); V(18, 7, 28, "F"); V(4, 7, 28, "M"); V(17, 7, 28, "M");
  for (let y = 7; y <= 28; y++) H(5, 16, y, open ? (lit ? "L" : "Q") : "D");
  if (open) { V(5, 7, 28, "D"); V(6, 8, 27, "E"); }
  else { H(7, 14, 9, "E"); H(7, 14, 15, "E"); V(7, 9, 15, "E"); V(14, 9, 15, "E"); H(7, 14, 19, "E"); H(7, 14, 26, "E"); V(7, 19, 26, "E"); V(14, 19, 26, "E"); P(15, 17, "y"); }
  H(2, 19, 29, "S");
  H(30, 36, 13, "F"); H(30, 36, 21, "F"); V(30, 13, 21, "F"); V(36, 13, 21, "F");
  for (let y = 14; y <= 20; y++) H(31, 35, y, lit ? "L" : "P");
  V(33, 14, 20, "F"); H(31, 35, 17, "F"); H(29, 37, 22, "S");
  if (snow) { H(2, 35, 0, "n"); H(1, 7, 1, "n"); H(13, 22, 1, "n"); H(28, 36, 1, "n"); H(29, 37, 21, "n"); H(3, 18, 5, "n"); }
  return out(g);
}
const HOUSE = Array.from({ length: 8 }, (_, f) => house(f));
const houseFrame = (D) => (D.door ? 1 : 0) + 2 * (D.lit ? 1 : 0) + 4 * (D.snow ? 1 : 0);

const over = (frames, o) => ({ frames, ring: false, pal: SM_PAL, ...o });
const art = (frames) => ({ frames, pal: SM_PAL });
const ART = {
  watcher: art(WATCHER), watcherSnow: over(snowTop(WATCHER, { rel: true })),
  house: art(HOUSE), folded: art([FOLDED]), coat: art([COAT]), drops: over(DROPS), fan: art(FAN),
  umbrellaSnow: over(snowTop([UMBRELLA], { maxRow: 4 })),
};
const sprites = lazyArt(ART);

// ---- the plan of a sequence (pure): which of the three days, and the sky
// sky: "wet" (rain, a storm, snow), "blind" (fog, exceptional), "fine"
// (sun or partly cloudy, wind with it), "grey" (cloudy).
const SKY = { rain: "wet", storm: "wet", snow: "wet", fog: "blind", exceptional: "blind", clear: "fine", partly: "fine", cloudy: "grey" };
function plan(ctx) {
  const scene = ctx.part !== "after" ? "look" : (ctx.daysFromDay || 0) >= 3 ? "again" : "keep";
  const sky = SKY[ctx.family] || "grey";
  return {
    scene, sky,
    doorway: ctx.family === "storm", // the watcher stays at the door
    hot: ctx.band === "hot" && sky !== "wet", // a fan; on 8 June the umbrella as a sunshade
    cold: ctx.band === "freezing" || ctx.band === "cold" || ctx.family === "snow", // the coat hung up (keep)
    snow: ctx.family === "snow",
    lit: lampsLit(ctx),
  };
}

// ---- places, px in the house's box (the door's end of it on the left;
// mirrored when the house stands in the right half of its card)
const BOX_W = (HW + 2) * 2, BOX_H = (HH + 2) * 2;
const AT = { door: 24, lean: 44, spot: BOX_W + 14, sill: 30 };
const LEAN_X = 38, COAT_X = 58;
const sideOf = (box) => (box.x + box.w / 2 <= box.card.left + box.card.width / 2 ? 1 : -1);
const boxX = (box, dir, x) => box.x + (dir > 0 ? x : box.w - x);

function drawHouse(box) {
  const S = sprites(), D = box.data, flip = sideOf(box) < 0, f = houseFrame(D);
  const put = (sp, x, y, attrs) => frameHtml(sp, 0, flip ? BOX_W - x - sp.w : x, y, { attrs, flip });
  let h = frameHtml(S.house, f, 0, 0, { attrs: `data-house="${f}"`, flip });
  if (D.coat) h += put(S.coat, COAT_X, 18, "data-coat");
  if (D.umb) h += put(S.folded, LEAN_X, BOX_H - S.folded.h - 2, "data-lean");
  if (D.lit) h += steadyGlowHtml(34, flip ? BOX_W - 68 : 68, 36, { opacity: 0.4, attrs: "data-lamp" });
  box.el.innerHTML = h;
}
const setHouse = (run, st, data) => propSet(run, propLive(st.house), data, false);
function houseOn(run, st, data) {
  if (propLive(st.house)) return propSet(run, st.house, data); // what the last pass moved comes back softly
  const all = DECOR.forDecor(run.owner), own = ownCard(run);
  const card = pickCard(all, 190, { room: 72, tall: 68, own })
    || blankFirst(all.filter((c) => c.width >= 150 && c.el !== own).sort((a, b) => b.width - a.width), { w: BOX_W, up: BOX_H })[0];
  if (!card) return;
  st.cardEl = card.el;
  st.house = run.decorate({
    id: "maison", zone: "centre-top", at: 0.22, w: BOX_W, h: BOX_H, inset: 8, sink: 2,
    pick: onCardEl(card.el), data, draw: drawHouse, grow: fadeIn, leave: fadeOut,
  });
}

// ---- the watcher
const WHO = { name: "watcher" }; // data-sf-actor (the self-test looks for it)
const HAND = [(1 + 13) * 2, (1 + 8) * 2]; // the holding hand in the body's box, px
function watcher(C, X) {
  const { S, run, look } = X;
  const a = C.actor(S.watcher, WHO.name, {
    speed: X.speed, cycle: X.cycle,
    dress: (el) => LOOKS.dress(run, el, look, { glow: 60, mouth: [6, 10], sweat: false, strips: { snow: S.watcherSnow } }),
  });
  a.el.style.opacity = "0";
  return a;
}
const hold = (X, f, ms, d = X.a.d) => $(X.C.hold([[X.a, f, d]], ms, 200));
const walk = (X, x) => $(X.C.walk(X.a, X.g, x));
const fade = (X, to, ms = 350) => $(X.C.move(X.a.el, [{ opacity: to ? 0 : 1 }, { opacity: to ? 1 : 0 }], ms));
const off = (el) => { if (el) el.remove(); };
// The umbrella in the hand: folded, or up.
function takeFolded(X) {
  const sp = X.S.folded;
  X.a.folded = wearFrame(X.a.el, sp, HAND[0] - 10, HAND[1] - 8, "prop", 0);
}
function umbrellaUp(X, snow) {
  const { a, run, S } = X, sp = sharedArt().umbrella, x = HAND[0] - 18, y = HAND[1] - 34;
  off(a.folded);
  a.open = [run.wear(a.el, sp, x, y, "umbrella")];
  if (snow) a.open.push(run.wear(a.el, S.umbrellaSnow, x + 2, y + 2, "umbrella"));
  for (const el of a.el.querySelectorAll('[data-look="snow"]')) el.style.visibility = "hidden"; // under it now
  for (const el of a.open) {
    el.style.transformOrigin = `${19}px ${34}px`;
    run.fx(el, [{ transform: "scale(.25, 1.1)" }, { transform: "scale(1)" }], { duration: 420, easing: "ease-out" });
  }
  a.carry = F.CARRY;
}
function umbrellaDown(X) {
  for (const el of X.a.open || []) el.remove();
  X.a.open = null;
  X.a.carry = 0;
}
// The palm: drops falling on it while the sky is wet.
function drops(X, on) {
  const { a, run, S } = X;
  off(a.drops);
  a.drops = null;
  if (!on) return;
  a.drops = wearFrame(a.el, S.drops, 29, -2, "drops", 0);
  run.loop(a.drops.querySelector("img"), S.drops.w, 520, 2);
}
// The heart: the face turned up, then the hand held out. The sky is read
// again as the hand goes out: → the plan of that moment.
async function lookUp(X, ms = 2600) {
  await hold(X, F.UP, 700);
  const P = plan(X.run.ctx());
  X.a.el.dataset.sky = P.sky;
  X.C.pose(X.a, F.OUT);
  drops(X, P.sky === "wet");
  await $(X.C.wait(ms));
  return P;
}
// A fan in the heat.
async function fanSelf(X, ms) {
  const sp = X.S.fan;
  X.C.pose(X.a, F.FAN);
  const fan = wearFrame(X.a.el, sp, (1 + 12) * 2 - sp.w / 2 + 2, (1 + 7) * 2 - sp.h + 2, "fan", 0);
  X.run.loop(fan.querySelector("img"), sp.w, 340, 2);
  const ok = await X.C.wait(ms);
  fan.remove();
  if (!ok) throw STOP;
}

// ---- at the house
// Out of the door: it opens, the watcher comes into it.
async function outOfDoor(X) {
  setHouse(X.run, X.st, { door: 1 });
  await $(X.C.wait(300));
  X.C.place(X.a, X.x(AT.door), X.y, X.dir);
  X.C.pose(X.a, F.STAND);
  await fade(X, true);
}
async function indoors(X) {
  await walk(X, X.x(AT.door));
  X.C.pose(X.a, F.STAND);
  await fade(X, false);
  setHouse(X.run, X.st, { door: 0 });
  await $(X.C.wait(300));
}
// Reach for the umbrella by the door and take it, or stand it back there.
async function takeOut(X) {
  if (!X.P.doorway) await walk(X, X.x(AT.lean - 20));
  await hold(X, F.REACH, 350, X.dir);
  setHouse(X.run, X.st, { umb: 0 });
  takeFolded(X);
  await hold(X, F.STAND, 250);
}
async function stand(X) {
  umbrellaDown(X);
  off(X.a.folded);
  takeFolded(X);
  if (!X.P.doorway) await walk(X, X.x(AT.lean - 20));
  await hold(X, F.REACH, 350, X.dir);
  off(X.a.folded);
  setHouse(X.run, X.st, { umb: 1 });
  await hold(X, F.STAND, 250);
}
// Out with the umbrella up: at the doorway, or back at the spot, the face turned up under it.
async function underIt(X, ms) {
  umbrellaUp(X, X.P.snow);
  X.C.pose(X.a, F.HOLD);
  await $(X.C.wait(500));
  if (!X.P.doorway) await walk(X, X.spot);
  await hold(X, F.HOLDUP, ms, X.dir);
}

async function lookDay(X) {
  await outOfDoor(X);
  if (!X.P.doorway) await walk(X, X.spot);
  X.C.pose(X.a, F.STAND, X.dir);
  const P = await lookUp(X, X.P.sky === "blind" ? 3000 : 2600);
  X.P = { ...P, doorway: X.P.doorway };
  if (P.sky === "wet") {
    await hold(X, F.PALM, 900); // the verdict on the palm
    drops(X, false);
    await takeOut(X);
    await underIt(X, 3600);
    await stand(X);
    return indoors(X);
  }
  if (P.sky === "blind") {
    await hold(X, F.CHECK, 1100);
    await hold(X, F.OUT, 1400);
    await hold(X, F.SHRUG, 1500);
    return indoors(X);
  }
  await hold(X, F.PALM, 1200); // dry
  if (P.hot) {
    await fanSelf(X, 1800);
    await takeOut(X);
    await underIt(X, 2600); // a sunshade
    await stand(X);
    return indoors(X);
  }
  X.C.pose(X.a, F.STAND);
  await $(X.C.jump(X.a, X.a.x, X.y, 9, 4, 420)); // no rain today
  if (!X.P.doorway) {
    await walk(X, X.spot + X.dir * 34);
    await hold(X, F.STAND, 500);
    await walk(X, X.spot);
  }
  await hold(X, F.UP, 900);
  return indoors(X);
}
async function keepDay(X) {
  const first = !X.st.kept;
  setHouse(X.run, X.st, { door: 1 });
  await $(X.C.wait(300));
  X.C.place(X.a, X.x(AT.door), X.y, X.dir);
  X.C.pose(X.a, F.STAND);
  if (first) takeFolded(X);
  await fade(X, true);
  if (first) {
    if (!X.P.doorway) await walk(X, X.spot);
    X.C.pose(X.a, F.STAND, X.dir);
    if (X.P.sky === "wet") umbrellaUp(X, X.P.snow);
  }
  if (X.P.hot) await fanSelf(X, 1200);
  // one glance at the sky
  await hold(X, X.a.open ? F.HOLDUP : F.UP, first ? 2200 : 1800, X.dir);
  if (first) {
    await stand(X);
    X.st.kept = true;
    if (X.P.cold) setHouse(X.run, X.st, { coat: 1 });
    await $(X.C.wait(300));
  }
  await indoors(X);
}
async function againDay(X) {
  await outOfDoor(X);
  if (!X.P.doorway) await walk(X, X.spot);
  X.C.pose(X.a, F.STAND, X.dir);
  const P = await lookUp(X); // the same look, three days on
  X.P = { ...P, doorway: X.P.doorway };
  if (P.sky === "wet") {
    await hold(X, F.PALM, 600);
    drops(X, false);
    await hold(X, F.SHRUG, 1100);
    await takeOut(X);
    await underIt(X, 2400);
    await stand(X);
    return indoors(X);
  }
  await hold(X, F.PALM, 900);
  if (P.sky !== "fine") {
    await hold(X, F.SHRUG, 1700);
    return indoors(X);
  }
  if (P.hot) await fanSelf(X, 1500);
  X.C.pose(X.a, F.STAND);
  await $(X.C.jump(X.a, X.a.x, X.y, 12, 4, 450));
  await $(X.C.jump(X.a, X.a.x, X.y, 8, 4, 360));
  await takeOut(X); // and the umbrella goes indoors
  await hold(X, F.STAND, 500, X.dir);
  await indoors(X);
}
const SCENES = { look: lookDay, keep: keepDay, again: againDay };

// ---- without cards: along the bottom edge, the umbrella carried
async function edgeDay(X, side) {
  const E = edgeLeg(side, 30), mid = innerWidth * 0.45, { C, a } = X;
  C.place(a, E.x0, E.y, side);
  a.el.style.opacity = "1";
  takeFolded(X);
  await walk(X, side > 0 ? mid : innerWidth - mid);
  if (X.P.scene === "keep") {
    if (X.P.sky === "wet") umbrellaUp(X, X.P.snow);
    await hold(X, X.P.sky === "wet" ? F.HOLDUP : F.UP, 1800);
    return walk(X, E.x1);
  }
  off(a.folded);
  X.C.pose(a, F.STAND);
  const P = await lookUp(X);
  await hold(X, F.PALM, 900);
  drops(X, false);
  if (P.sky === "blind" || (P.sky !== "fine" && X.P.scene === "again" && P.sky !== "wet")) await hold(X, F.SHRUG, 1500);
  if (P.hot) await fanSelf(X, 1500);
  if (P.sky === "wet" || (P.hot && X.P.scene === "look")) {
    umbrellaUp(X, P.snow);
    await hold(X, F.HOLDUP, 2600);
  } else {
    takeFolded(X);
    await $(C.jump(a, a.x, a.y, 10, 4, 420));
  }
  return walk(X, E.x1);
}

// One sequence.
async function play(run, ctx) {
  const st = run.st || (run.st = { n: 0, kept: false });
  const S = sprites(), P = plan(ctx), look = LOOKS.of(ctx), side = st.n++ % 2 ? -1 : 1;
  if (!(await run.settle(1500))) return;
  // the house as this day finds it: the umbrella by the door (9, 10 June: once
  // it has been brought out), the coat hung up there on a cold day
  houseOn(run, st, { door: 0, lit: P.lit, snow: P.snow, umb: P.scene !== "keep" || st.kept ? 1 : 0, coat: P.scene === "keep" && st.kept && P.cold ? 1 : 0 });
  const cards = DECOR.forPass(run.owner), box = firstBox(st.house);
  const c = box && cards.find((k) => k.el === st.cardEl);
  const L = c ? cardLeg(c, 1, 14) : null;
  const speed = 55 * (look.hurry ? LOOKS.HURRY : 1) * (ctx.band === "hot" ? 0.8 : 1);
  await castPass(run, { side, legs: L ? [L] : null, speed, cycle: 520 }, async (C) => {
    const X = { C, run, st, S, look, P, speed, cycle: 520 };
    X.a = watcher(C, X);
    if (!L) return edgeDay(X, side);
    const dir = sideOf(box);
    Object.assign(X, {
      dir, g: L, y: L.y,
      x: (px0) => boxX(box, dir, px0),
    });
    const lo = Math.min(c.l, c.r) + 16, hi = Math.max(c.l, c.r) - 16;
    X.spot = P.doorway ? X.x(AT.sill) : Math.min(hi, Math.max(lo, X.x(AT.spot)));
    if (P.doorway) X.spot = X.x(AT.door);
    if (look.slip && !st.slipped) {
      st.slipped = true;
      run.later(1100, () => run.fx(X.a.el.sq, [0, -7, 6, -3, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 600 }));
    }
    return SCENES[P.scene](X);
  });
}

defineSeason({
  id: "saint-medard-fr",
  name: "La Saint-Médard",
  since: "0.3.4",
  aka: ["Saint-Barnabé"],
  cultures: ["france"],
  date: DATE.fixed(6, 8),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 3 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the watcher", select: '[data-sf-actor="watcher"]' },
    decor: { name: "the house door", id: "maison", min: 1 },
  },
  internals: { plan, ART, F, AT, BOX_W, WATCHER, HOUSE, DROPS, FOLDED, COAT, FAN, houseFrame },
});

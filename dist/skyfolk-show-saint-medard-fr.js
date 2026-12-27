// Skyfolk 0.3.4, show file "saint-medard-fr": built from src/seasons/saint-medard-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "saint-medard-fr";
export const helpers = ["diary","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, UMBRELLA, blankFirst, cardLeg, castPass, defineSeason, diaryMark, diaryOf, edgeLeg, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, lampsLit, lazyArt, onCardEl, out, ownCard, pen, pickCard, propLive, propSet, px, sharedArt, snowTop, steadyGlowHtml, sweat, wearFrame } = K;
{ // the show's own code
// saint-medard-fr: La Saint-Médard, 8 June and the three days after: someone steps out of a house door, turns their face up to the sky and holds out a hand (rain: the umbrella goes up, forty days, the saying says; dry: it stays shut); 9 and 10 June the umbrella is stood by the door; 11 June the same look again (fine: the umbrella goes back indoors; wet: it stays out)
//
// A weather saying, not a feast: the saint is not drawn, the watcher is an
// ordinary bareheaded person, and nothing says the saying works. Every day is
// judged by its own sky, never by another day's; the sky is read again at each
// look up and once more after the hand's verdict; a change later than that
// waits for the next pass. The diary keeps only what became of the umbrella
// on this date.
//
//   look  (8 June)      out of the door, face up, a hand held out. Wet: drops
//         on the palm, and the umbrella goes up. Dry: the hand stays dry, a
//         hop, a stroll without the umbrella. Hot and dry: a fan, and in
//         sunshine the umbrella as a sunshade. Fog: the hand held out twice, a shrug.
//   keep  (9, 10 June)  one small beat: the folded umbrella stood by the door
//         (in rain opened first). Later passes: a look at the sky, a few
//         steps, a hand on the umbrella; in rain it goes up again.
//   again (11 June)     the same look. Fine: the umbrella is carried indoors
//         and stays there. Wet: it goes up and stays by the door. Grey: a
//         shrug, it stays.
// A storm (every day): the watcher stays at the doorway. Without cards the
// same is played along the bottom edge of the screen, the umbrella carried; on
// a fine 11 June it is taken back the way it came.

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
  fan: [[0, 0], [1, 1], [2, 1], [3, 1], [4, 0], [5, -1, "s"], [5, -2, "s"]],
  reach: [[0, 0], [1, 1], [2, 1], [3, 2], [4, 2], [5, 2, "s"], [6, 2, "s"], [5, 3, "s"], [6, 3, "s"]],
  lug: [[0, 0], [1, 1], [2, 2], [3, 1, "s"], [4, 1, "s"], [3, 2, "s"], [4, 2, "s"]],
};
// The folded umbrella: the crook, a hand's width of handle, the cloth
// narrowing to the tip. GRIP: where a hand holds it, from its top left.
const FOLDED = [
  "..lll..", ".l...l.", ".l.....", ".ll....", ".uvu...", ".uvvu..", "..uvu..", "..uvvu.", "...uvu.", "...uvu.", "....uu.", "....uu.", ".....k.",
];
const GRIP = [1, 2];
// o.brolly: the folded umbrella in the hand, one picture with the arm.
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
  const arm = ARMS[o.arm || "side"];
  if (o.brolly) {
    const hand = arm.find((p) => p[2] === "s");
    FOLDED.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") P(9 + hand[0] - GRIP[0] + x, 9 + hand[1] - GRIP[1] + y, ch); }));
  }
  for (const [x, y, c] of arm) P(9 + x, 9 + y, c || "j");
  return out(g);
}
const WALK = [[-2, 2], [0, 0], [1, -1], [0, 0]];
const WATCHER = [
  ...WALK.map((legs) => body({ legs })), body({ legs: "tuck" }), body(),
  body({ up: true }), body({ up: true, arm: "out" }), body({ arm: "out" }),
  body({ arm: "hold" }), body({ up: true, arm: "hold" }), body({ arm: "shrug" }),
  body({ arm: "fan" }), body({ arm: "reach" }),
  body({ arm: "hold", legs: [-2, 2] }), body({ arm: "hold" }), body({ arm: "check" }),
  body({ arm: "lug", brolly: true, legs: [-2, 2] }), body({ arm: "lug", brolly: true }), body({ up: true, arm: "lug", brolly: true }), body({ arm: "reach", brolly: true }),
];
// UP the face to the sky; OUT the same with the hand held out; PALM looking
// along the arm at the hand; CARRY (2 frames) walking under the umbrella; LUG
// (2 frames, the second standing) with it folded in the hand, LUGUP the same
// with the face up, SET standing it by the door.
const F = { STAND: 5, UP: 6, OUT: 7, PALM: 8, HOLD: 9, HOLDUP: 10, SHRUG: 11, FAN: 12, REACH: 13, CARRY: 14, CHECK: 16, LUG: 17, LUGSTAND: 18, LUGUP: 19, SET: 20 };

// Drops falling on the open palm, two steps; the bottom row the splash.
const DROPS = [
  [".g.....", ".u.....", "....g..", "....u..", "......g", "......u", "..g....", "..u....", "v.v.v.v"],
  ["....g..", "....u..", "......g", "g.....u", "u.g....", "..u....", ".....g.", ".....u.", ".v.v.v."],
];
// Snow instead of rain: flakes, and what has settled on the palm.
const FLAKES = [
  ["..n....", "..P....", ".......", "....n..", "....P..", ".......", ".n.....", ".P.....", ".......", ".......", "..nnn.."],
  ["....n..", "....P..", ".n.....", ".P.....", ".......", ".......", "...n...", "...P...", ".......", ".......", "..nnn.."],
];
// The folded umbrella held under the arm (no cards: it leaves the hand free),
// the sleeve across it.
const TUCKED = [
  ".....jj......", "..uuujjuull..", "kuvvvjjvu..l.", "..uuujju...l.", "........l..l.", ".........ll..",
];
// A folding hand fan, open: the leaf's rim, the ribs, the hand's end; two
// steps of the wrist.
const FAN = [
  ["...RRRRR...", ".RRFFlFFRR.", "RFlFFlFFlFR", "RFFlFlFlFFR", ".RFFlllFFR.", "..RFFlFFR..", "....bbb....", ".....b....."],
  ["..RRRRR....", "RRFFlFFRR..", "RlFFlFFlFR.", "RFFlFlFlFFR", ".RFFlllFFR.", "..RFFlFFR..", "....bbb....", ".....b....."],
];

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
  house: art(HOUSE), folded: art([FOLDED]), tucked: art([TUCKED]), drops: over(DROPS), flakes: over(FLAKES), fan: art(FAN),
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
    hot: ctx.band === "hot" && sky !== "wet", // a fan
    shade: ctx.band === "hot" && sky === "fine" && !lampsLit(ctx), // sunshine: on 8 June the umbrella as a sunshade
    snow: ctx.family === "snow",
    lit: lampsLit(ctx),
  };
}

// ---- places, px in the house's box (the door's end of it on the left;
// mirrored when the house stands in the right half of its card)
const BOX_W = (HW + 2) * 2, BOX_H = (HH + 2) * 2;
// The door, where the watcher takes the umbrella or stands it (the hand of
// REACH and SET then on its handle), and where they look up.
const AT = { door: 24, take: 42, spot: BOX_W + 14 };
const LEAN_X = AT.take - 22 + (9 + 5 - GRIP[0]) * 2;
const sideOf = (box) => (box.x + box.w / 2 <= box.card.left + box.card.width / 2 ? 1 : -1);
const boxX = (box, dir, x) => box.x + (dir > 0 ? x : box.w - x);

function drawHouse(box) {
  const S = sprites(), D = box.data, flip = sideOf(box) < 0, f = houseFrame(D);
  const put = (sp, x, y, attrs) => frameHtml(sp, 0, flip ? BOX_W - x - sp.w : x, y, { attrs, flip });
  let h = frameHtml(S.house, f, 0, 0, { attrs: `data-house="${f}"`, flip });
  if (D.umb) h += put(S.folded, LEAN_X, BOX_H - S.folded.h, "data-lean");
  if (D.lit) h += steadyGlowHtml(34, flip ? BOX_W - 68 : 68, 36, { opacity: 0.4, attrs: "data-lamp" });
  box.el.innerHTML = h;
}
const setHouse = (run, st, data) => propSet(run, propLive(st.house), data, false);
const HOUSE_IN = 600; // the house fading in, with its door shut
function houseOn(run, st, data) {
  if (propLive(st.house)) return propSet(run, st.house, data); // what the last pass moved comes back softly
  const all = DECOR.forDecor(run.owner), own = ownCard(run);
  const card = pickCard(all, 190, { room: 72, tall: 68, own })
    || blankFirst(all.filter((c) => c.width >= 150 && c.el !== own).sort((a, b) => b.width - a.width), { w: BOX_W, up: BOX_H })[0];
  if (!card) return;
  st.cardEl = card.el;
  st.house = run.decorate({
    id: "maison", zone: "centre-top", at: 0.22, w: BOX_W, h: BOX_H, inset: 8, sink: 2,
    pick: onCardEl(card.el), data, draw: drawHouse, grow: (box) => fadeIn(box, HOUSE_IN), leave: fadeOut,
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
const walk = (X, x, slow = 1) => $(X.C.walk(X.a, X.g, x, X.a.speed * slow));
const fade = (X, to, ms = 350) => $(X.C.move(X.a.el, [{ opacity: to ? 0 : 1 }, { opacity: to ? 1 : 0 }], ms));
const off = (el) => { if (el) el.remove(); };
// Snow on the head: only out in it, not in the doorway or under the umbrella.
const headSnow = (X, on) => { for (const el of X.a.el.querySelectorAll('[data-look="snow"]')) el.style.visibility = on ? "" : "hidden"; };
// The sky read again, now (the doorway stays: where they stand is settled).
const reread = (X) => (X.P = { ...plan(X.run.ctx()), doorway: X.P.doorway });
// The umbrella with the watcher: folded in the hand (the body's own frames),
// under the arm (the hands free), or up.
function lug(X, on) { X.a.lug = on; X.a.carry = on ? F.LUG : 0; }
const rest = (X) => (X.a.lug ? F.LUGSTAND : F.STAND);
function tuck(X, on) {
  off(X.a.tucked);
  X.a.tucked = on ? wearFrame(X.a.el, X.S.tucked, -2, 20, "tucked", 0) : null;
  lug(X, !on);
}
function umbrellaUp(X, snow) {
  const { a, run, S } = X, sp = sharedArt().umbrella, x = HAND[0] - 18, y = HAND[1] - 34;
  off(a.tucked);
  a.tucked = null;
  a.lug = false;
  a.open = [run.wear(a.el, sp, x, y, "umbrella")];
  if (snow) a.open.push(run.wear(a.el, S.umbrellaSnow, x + 2, y + 2, "umbrella"));
  headSnow(X, false);
  for (const el of a.open) {
    el.style.transformOrigin = `${19}px ${34}px`;
    run.fx(el, [{ transform: "scale(.25, 1.1)" }, { transform: "scale(1)" }], { duration: 420, easing: "ease-out" });
  }
  a.carry = F.CARRY;
}
// Closing where it can be seen: the spreading played backwards, the face the way they look.
const FOLD_MS = 300;
async function umbrellaDown(X) {
  X.C.pose(X.a, F.HOLD, X.dir);
  for (const el of X.a.open || []) X.run.fx(el, [{ transform: "scale(1)" }, { transform: "scale(.25, 1.1)" }], { duration: FOLD_MS, easing: "ease-in", fill: "forwards" });
  await $(X.C.wait(FOLD_MS));
  for (const el of X.a.open || []) el.remove();
  X.a.open = null;
  lug(X, true);
}
// The palm: drops (in snow flakes) falling on it while the sky is wet.
function drops(X, on) {
  const { a, run, S } = X, snow = X.P.snow;
  off(a.drops);
  a.drops = null;
  if (!on) return;
  a.drops = snow ? wearFrame(a.el, S.flakes, 28, -2, "flakes", 0) : wearFrame(a.el, S.drops, 29, -2, "drops", 0);
  run.loop(a.drops.querySelector("img"), S.drops.w, snow ? 1000 : 520, 2);
}
// The heart: the face turned up, then the hand held out. The sky is read
// again as the hand goes out: → the plan of that moment.
async function lookUp(X, ms = 2600) {
  await hold(X, F.UP, 700, X.dir);
  const P = reread(X);
  X.a.el.dataset.sky = P.sky;
  X.C.pose(X.a, F.OUT);
  drops(X, P.sky === "wet");
  await $(X.C.wait(ms));
  return P;
}
// The look and its verdict: then a glance at the palm. A sky that has turned
// wet meanwhile is felt at once: the look again. → the plan it ends with.
async function verdict(X, ms) {
  let P = await lookUp(X, ms);
  await hold(X, F.PALM, 1000);
  if (P.sky !== "wet" && plan(X.run.ctx()).sky === "wet") {
    P = await lookUp(X, 1600);
    await hold(X, F.PALM, 900);
  }
  drops(X, false);
  if (P.sky === "blind" && P.scene === "look") { // a closer look, and the hand out once more
    await hold(X, F.CHECK, 900);
    await hold(X, F.OUT, 1400);
  }
  return P;
}
// A fan in the heat.
const FAN_FADE = 250;
async function fanSelf(X, ms) {
  const sp = X.S.fan;
  X.C.pose(X.a, F.FAN);
  const fan = wearFrame(X.a.el, sp, (1 + 15) * 2 + 1 - sp.w / 2, (1 + 7) * 2 - sp.h + 4, "fan", 0);
  X.run.loop(fan.querySelector("img"), sp.w, 340, 2);
  // it fades in, and fades out with the arm still raised; a stopped pass takes it away at once
  X.run.fx(fan, [{ opacity: 0 }, { opacity: 1 }], { duration: FAN_FADE, easing: "ease-in-out" });
  let ok = await X.C.wait(ms);
  if (ok) {
    X.run.fx(fan, [{ opacity: 1 }, { opacity: 0 }], { duration: FAN_FADE, easing: "ease-in-out", fill: "forwards" });
    ok = await X.C.wait(FAN_FADE);
  }
  fan.remove();
  if (!ok) throw STOP;
}

// ---- at the house
const SLOW = 0.7; // an unhurried look round
// Out of the door: it opens, the watcher comes into it (o: with the umbrella).
async function outOfDoor(X, umbrella = false) {
  if (X.fresh) { // a house only just made is let fade in before its door opens
    X.fresh = false;
    await $(X.C.wait(HOUSE_IN + 100));
  }
  setHouse(X.run, X.st, { door: 1 });
  headSnow(X, false);
  await $(X.C.wait(300));
  lug(X, umbrella);
  X.C.place(X.a, X.x(AT.door), X.y, X.dir);
  X.C.pose(X.a, rest(X));
  await fade(X, true);
}
function toSpot(X, slow) {
  if (X.P.doorway) return true;
  if (!X.a.open) headSnow(X, true);
  return walk(X, X.spot, slow);
}
async function indoors(X) {
  await walk(X, X.x(AT.door));
  X.C.pose(X.a, rest(X));
  await fade(X, false);
  setHouse(X.run, X.st, { door: 0 });
  await $(X.C.wait(300));
}
// Reach for the umbrella by the door and take it, or stand it back there;
// mark(): what the date remembers of it, the moment it is seen.
async function takeOut(X, mark) {
  await walk(X, X.x(AT.take));
  await hold(X, F.REACH, 350, X.dir);
  setHouse(X.run, X.st, { umb: 0 });
  if (mark) mark();
  lug(X, true);
  await hold(X, F.SET, 200);
  await hold(X, F.LUGSTAND, 300);
}
async function stand(X, mark) {
  await walk(X, X.x(AT.take));
  if (X.a.open) { await umbrellaDown(X); await hold(X, F.LUGSTAND, 400, X.dir); }
  await hold(X, F.SET, 350, X.dir);
  setHouse(X.run, X.st, { umb: 1 });
  if (mark) mark();
  lug(X, false);
  await hold(X, F.REACH, 200);
  await hold(X, F.STAND, 300);
}
// Out with the umbrella up: at the doorway, or back at the spot, the face turned up under it.
async function underIt(X, ms) {
  umbrellaUp(X, X.P.snow);
  X.C.pose(X.a, F.HOLD);
  await $(X.C.wait(500));
  await toSpot(X);
  await hold(X, F.HOLDUP, ms, X.dir);
}
// The umbrella by the door taken, put up for ms, stood back, and in again.
async function useIt(X, ms) {
  await takeOut(X);
  await underIt(X, ms);
  await stand(X);
  return indoors(X);
}
// A few steps along the card and a look round.
async function stroll(X, ms, slow) {
  if (X.P.doorway) return;
  await walk(X, X.far, slow);
  await hold(X, F.STAND, ms);
}

async function lookDay(X) {
  await outOfDoor(X);
  await toSpot(X);
  const P = await verdict(X);
  if (P.sky === "wet") return useIt(X, 3600);
  if (P.sky === "blind") {
    await hold(X, F.SHRUG, 1500);
    if (P.hot) await fanSelf(X, 1500);
    return indoors(X);
  }
  if (P.hot) await fanSelf(X, 1800);
  if (P.shade) return useIt(X, 2600); // a sunshade
  if (!P.hot) {
    X.C.pose(X.a, F.STAND);
    await $(X.C.jump(X.a, X.a.x, X.y, 9, 4, 420)); // no rain today
    await stroll(X, 500);
    await toSpot(X);
  }
  await hold(X, F.UP, 900);
  return indoors(X);
}
async function keepDay(X) {
  if (X.D.st.kept) return keepLater(X);
  await outOfDoor(X, true);
  await toSpot(X);
  await hold(X, F.LUGUP, 700, X.dir); // one glance at the sky
  if (reread(X).sky === "wet") {
    umbrellaUp(X, X.P.snow);
    await hold(X, F.HOLDUP, 2400);
  } else await hold(X, F.LUGUP, 1500);
  await stand(X, () => diaryMark(X.D, "kept"));
  if (X.P.hot) await fanSelf(X, 1500);
  return indoors(X);
}
// The umbrella is by the door already: a slow look out, a few steps, a hand
// on it; in rain it goes up again.
async function keepLater(X) {
  await outOfDoor(X);
  if (X.P.sky !== "wet") await toSpot(X, SLOW);
  await hold(X, F.UP, 700, X.dir);
  if (reread(X).sky === "wet") return useIt(X, 2600);
  await hold(X, F.UP, 1700);
  if (X.P.hot) await fanSelf(X, 1500);
  await stroll(X, 1000, SLOW);
  await walk(X, X.x(AT.take), SLOW);
  await hold(X, F.REACH, 900, X.dir);
  await hold(X, F.STAND, 600);
  return indoors(X);
}
async function againDay(X) {
  if (X.D.st.in) return againLater(X);
  await outOfDoor(X);
  await toSpot(X);
  const P = await verdict(X); // the same look, three days on
  if (P.sky !== "fine") await hold(X, F.SHRUG, P.sky === "wet" ? 1100 : 1700);
  if (P.sky === "wet") return useIt(X, 2400);
  if (P.hot) await fanSelf(X, 1500);
  if (P.sky !== "fine") return indoors(X);
  X.C.pose(X.a, F.STAND);
  await $(X.C.jump(X.a, X.a.x, X.y, 12, 4, 450));
  await $(X.C.jump(X.a, X.a.x, X.y, 8, 4, 360));
  await takeOut(X, () => diaryMark(X.D, "in")); // and the umbrella goes indoors
  return indoors(X);
}
// The umbrella was put away: a contented look and a few steps without it; a
// sky that has turned wet since brings it out again.
async function againLater(X) {
  if (X.P.sky === "wet") {
    await outOfDoor(X, true);
    await underIt(X, 2600);
    await stand(X, () => diaryMark(X.D, "in", false));
    return indoors(X);
  }
  await outOfDoor(X);
  await toSpot(X, SLOW);
  const P = await verdict(X, 1600);
  if (P.sky !== "fine") { await hold(X, F.SHRUG, 1500); return indoors(X); }
  if (P.hot) await fanSelf(X, 1500);
  await stroll(X, 600, SLOW);
  await hold(X, F.UP, 1500);
  return indoors(X);
}
const SCENES = { look: lookDay, keep: keepDay, again: againDay };

// ---- without cards: along the bottom edge, the umbrella carried
async function edgeDay(X, side) {
  const E = edgeLeg(side, 30), { C, a, D } = X, again = X.P.scene === "again";
  const put = again && D.st.in && X.P.sky !== "wet"; // put away earlier today
  if (again && D.st.in && !put) diaryMark(D, "in", false);
  X.dir = side;
  C.place(a, E.x0, E.y, side);
  a.el.style.opacity = "1";
  lug(X, !put);
  const in0 = Math.min(240, innerWidth * 0.3); // near the edge: the look comes within a few seconds
  await walk(X, side > 0 ? in0 : innerWidth - in0);
  const on = () => { if (a.tucked) tuck(X, false); return walk(X, E.x1, 1.3); };
  const up = async (ms) => { umbrellaUp(X, X.P.snow); await hold(X, F.HOLDUP, ms); return on(); };
  if (X.P.scene === "keep") {
    await hold(X, F.LUGUP, 700);
    if (reread(X).sky === "wet") return up(2400);
    await hold(X, F.LUGUP, 1500);
    if (X.P.hot) { tuck(X, true); await fanSelf(X, 1500); }
    return on();
  }
  if (!put) tuck(X, true); // a hand free
  const P = await verdict(X);
  if (P.sky === "blind" || (again && P.sky !== "fine")) await hold(X, F.SHRUG, 1500);
  if (P.hot) await fanSelf(X, 1500);
  if (!put && (P.sky === "wet" || (P.shade && !again))) return up(2600);
  if (P.sky === "fine" || (P.sky === "grey" && !again)) {
    await $(C.jump(a, a.x, a.y, 10, 4, 420)); // no rain
    if (again && !put) {
      await $(C.jump(a, a.x, a.y, 8, 4, 360));
      diaryMark(D, "in");
      return walk(X, E.x0); // the umbrella is taken home, under the arm
    }
  }
  return on();
}

// One sequence.
async function play(run, ctx) {
  const st = run.st || (run.st = { n: 0 }), D = diaryOf(run, "smDate"); // D.st: kept (stood by the door, 9 and 10 June), in (put away, 11 June)
  const S = sprites(), P = plan(ctx), look = LOOKS.of(ctx), side = st.n++ % 2 ? -1 : 1;
  if (!(await run.settle(1500))) return;
  // the house at rest, as this date left it: the door shut, the umbrella by
  // it, but on 9 and 10 June only once it has been brought out, on 11 June
  // until it is put away
  const rested = () => ({ door: 0, umb: (P.scene === "keep" ? D.st.kept : !(P.scene === "again" && D.st.in)) ? 1 : 0 });
  const fresh = !propLive(st.house); // none standing yet: this pass makes it
  houseOn(run, st, { ...rested(), lit: P.lit, snow: P.snow });
  const cards = DECOR.forPass(run.owner), box = firstBox(st.house);
  const c = box && cards.find((k) => k.el === st.cardEl);
  const L = c ? cardLeg(c, 1, 14) : null;
  const speed = 55 * (look.hurry ? LOOKS.HURRY : 1) * (ctx.band === "hot" ? 0.8 : 1);
  await castPass(run, { side, legs: L ? [L] : null, speed, cycle: 520 }, async (C) => {
    const X = { C, run, st, D, S, look, P, speed, fresh, cycle: 520 };
    X.a = watcher(C, X);
    if (!L) return edgeDay(X, side);
    const dir = sideOf(box), lo = Math.min(c.l, c.r) + 16, hi = Math.max(c.l, c.r) - 16;
    const onCard = (x) => Math.min(hi, Math.max(lo, x));
    Object.assign(X, { dir, g: L, y: L.y, x: (px0) => boxX(box, dir, px0) });
    X.spot = P.doorway ? X.x(AT.door) : onCard(X.x(AT.spot));
    X.far = onCard(X.spot + dir * 34);
    if (look.slip && !st.slipped) {
      st.slipped = true;
      run.later(1100, () => run.fx(X.a.el.sq, [0, -7, 6, -3, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 600 }));
    }
    try { await SCENES[P.scene](X); } finally { if (C.halted) setHouse(run, st, rested()); } // cut short: at rest at once
  });
}

defineSeason({
  id: "saint-medard-fr",
  name: "La Saint-Médard",
  since: "0.3.4",
  version: 2,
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
  internals: { plan, ART, F, AT, BOX_W, WATCHER, HOUSE, DROPS, FLAKES, FOLDED, TUCKED, FAN, houseFrame },
});
} // end of the show's own code
}

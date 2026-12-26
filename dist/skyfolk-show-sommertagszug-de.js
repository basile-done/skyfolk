// Skyfolk 0.3.4, show file "sommertagszug-de": built from src/seasons/sommertagszug-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "sommertagszug-de";
export const helpers = ["diary","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, better, blank, blankFirst, byTop, cardLeg, castPass, defineSeason, diaryMark, diaryOf, dots, edgeLeg, evening, fadeIn, fadeOut, firstBox, follow, fr, frameEl, frameHtml, grid, imgHtml, keepClear, lampsLit, lazyArt, legDir, line, onActor, onCardEl, out, propLive, propSet, puff, px, route, setFrame, shown, snowTop, stamp, steadyGlowHtml, walkOff, walkRoute, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// sommertagszug-de: Sommertagszug (Laetare Sunday, Western Easter −21; Kurpfalz): a band, children with pretzel sticks and the walking straw and fir cones, whose dance Summer wins
//
// One day. The afternoon is the parade, whole in every sequence: trumpet and
// drum, children with their sticks, then the green cone and the straw cone.
// At the widest card the cones dance, Summer has the better of it and Winter
// walks off on foot. The other hours are the show's own, quiet and plain:
//   small hours  a grown-up winds a stick and puts a pretzel on it
//   dawn         a child winds paper round a stick by the door
//   morning      two children set pretzels on their sticks and try a march
//   dusk         a child stands a bitten stick by the door
//   evening      a last bite, and good night to the green cone
// The two cones stand still on a card from the small hours to the morning;
// from dusk only the green one stands. No children in the small hours.
// Weather: cold, snow and wet make the straw cone hold out longer; in sun the
// green one wins at once; ribbons follow the wind.

// ---- art
const SZ_PAL = {
  ...PAL, S: "#e8c45c", T: "#b8902e", H: "#f8e6a0", E: "#3d9a48", F: "#2c7438", L: "#9ad678",
  P: "#d8902f", Q: "#f0b85c", C: "#c9473f", D: "#3f6fb0", G: "#4c8a57", M: "#6f5a7c", N: "#44506a",
};
const SZ_WET = { ...SZ_PAL, S: "#bd9c3e", T: "#8a6a20", H: "#d3be6e", E: "#2f7c3a", F: "#215a2b", L: "#6fae58" };

// People, 14 wide: the near arm reaches forward to column 12, where a stick is held.
const HEAD = ["....hhhh......", "...hhhhhh.....", "...hsssss.....", "...hsksks.....", "...hsssss.....", "....ssss......"];
const CHILD_BODY = ["...CCCCCC.....", "..CCCCCCCCCCs.", "..CCCCCCC.....", "..CCCCCCC.....", "...CCCCCC....."];
const ADULT_BODY = ["...CCCCCC.....", "..CCCCCCCCCCs.", "..CCCCCCC.....", "..CCCCCCC.....", "..CCCCCCC.....", "..CCCCCCC.....", "...CCCCCC.....", "...CCCCCC....."];
const LEGS = {
  stand: ["...NN..NN.....", "...NN..NN.....", "...kk..kkk...."],
  a: ["..NN....NN....", ".NN......NN...", ".kk......kkk.."],
  b: ["....NNNN......", "....NN.NN.....", "....kk.kkk...."],
  tuck: ["...NNNNNN.....", "...kk..kk.....", ".............."],
  slip: [".NN......NN...", "NN........NN..", "kk........kk.."],
};
// frames: 0–3 walk, 4 jump, 5 slip, 6 stand, 7 wave, 8 reach
function person(body, gear) {
  const make = (legs, arm, i) => {
    let f = [...HEAD, ...body, ...LEGS[legs]];
    if (arm === "wave") f = dots(fr(f, { 7: "..CCCCCCC....." }), [[9, 6, "C"], [10, 5, "C"], [11, 4, "C"], [11, 3, "s"]]);
    if (arm === "reach") f = dots(fr(f, { 7: "..CCCCCCC....." }), [[9, 8, "C"], [10, 8, "C"], [11, 9, "C"], [12, 9, "s"]]);
    return gear ? gear(f, i) : f;
  };
  return [["a"], ["stand"], ["b"], ["stand"], ["tuck", "wave"], ["slip", "wave"], ["stand"], ["stand", "wave"], ["stand", "reach"]].map(([l, a], i) => make(l, a, i));
}
const tintFrames = (frames, C, h) => frames.map((f) => f.map((r) => r.replace(/C/g, C).replace(/h/g, h)));
const CHILD = person(CHILD_BODY);
const KIDS = [tintFrames(CHILD, "C", "a"), tintFrames(CHILD, "D", "b"), tintFrames(CHILD, "G", "k")];
const GROWN = tintFrames(person(ADULT_BODY), "M", "a");
const TRUMPET = tintFrames(person(ADULT_BODY, (f) => dots(f, [[7, 4, "y"], [8, 4, "y"], [9, 4, "y"], [10, 4, "y"], [11, 4, "y"], [12, 3, "y"], [12, 4, "y"], [12, 5, "y"], [13, 2, "y"], [13, 3, "y"], [13, 4, "y"], [13, 5, "y"], [13, 6, "y"], [8, 5, "y"], [9, 5, "y"]])), "N", "a");
const DRUM = [".CCCCC.", "CwwwwwC", "CwwwwwC", "CwwwwwC", "CwwwwwC", "CwwwwwC", ".CCCCC."];
const DRUMMER = tintFrames(person(ADULT_BODY), "N", "k").map((f) => stamp(f, DRUM, 6, 7));
const BAND_PEAK = ["....kkkk......", "...NNNNNNk...."];
const cap = (frames) => frames.map((f) => fr(f, { 0: BAND_PEAK[0], 1: BAND_PEAK[1] }));

// The pretzel stick, 15 wide: states bare, half wound, wound, topped (pretzel
// and egg), bitten, eaten (egg only), half a pretzel; × 4 ribbon winds. The
// pretzel is thin strands: the crossed ends on top, two open loops below.
// The ribbons fly on the side away from the holder (columns 9-14; the hand
// holds the pole at columns 7-8 and the face is behind it); limp in no wind.
const PRETZEL = ["....PP...PP....", ".....PQ.QP.....", "......PQP......", ".....PQ.QP.....", "..PPPP...PPPP..", ".PQ..P...P..QP.", "PQ....P.P....QP", "PQ.....P.....QP", ".PQ...P.P...QP.", "..PPPP...PPPP.."];
const STATE = { bare: 0, half: 1, wound: 2, topped: 3, bitten: 4, eaten: 5, halfP: 6 };
function stick(state, wind) {
  let f = blank(15, 28);
  const d = [];
  for (let y = 8; y < 28; y++) {
    const wound = state >= 2 || (state === 1 && y >= 18), c = wound ? "ryu"[Math.floor(y / 2) % 3] : "b";
    d.push([7, y, c], [8, y, wound ? "ryu"[Math.floor((y + 1) / 2) % 3] : "a"]);
  }
  f = dots(f, d);
  if (state >= 2) {
    const r = { 0: [[6, 16], [6, 17], [6, 18], [6, 19], [6, 20]], 1: [[9, 15], [10, 16], [10, 17], [11, 18], [12, 19]], 2: [[9, 15], [10, 15], [11, 16], [12, 16], [13, 15], [14, 16]], 3: [[9, 15], [10, 14], [11, 14], [12, 13], [13, 12], [14, 13]] }[wind];
    f = dots(f, [...r.map(([x, y]) => [x, y, "C"]), ...r.map(([x, y]) => [x + (wind ? 0 : 3), y + (wind ? 2 : 0), "v"])]);
  }
  if (state >= 3) f = stamp(f, [".www.", "wwwww", "wwwww", ".www."], 5, 11);
  if (state === 3) f = stamp(f, PRETZEL, 0, 0);
  if (state === 4) f = stamp(f, PRETZEL.map((r, y) => (y > 4 ? r.slice(0, 11) + "...." : r)), 0, 0);
  if (state === 6) f = stamp(f, PRETZEL.map((r) => r.slice(0, 8) + "......."), 0, 0);
  return f;
}
const STICK = [];
for (let s = 0; s < 7; s++) for (let w = 0; w < 4; w++) STICK.push(stick(s, w));
const stickFrame = (name, wind) => STATE[name] * 4 + wind;

// The cones, 20 wide: 0 standing still (no feet), 1–2 walking, 3 leaning back,
// 4 on its feet, 5 leaning forward. No face, arms or eyes. Both are the same
// frame tied at the top: straw strands for Winter, fir sprigs at random with
// a ragged edge for Summer.
function coneBody(kind) {
  const H = 28, g = [];
  for (let y = 0; y < H; y++) {
    const half = y < 3 ? [2.5, 2, 1][y] : 1.5 + (y / H) * 7;
    let row = "";
    for (let x = 0; x < 20; x++) {
      const dx = Math.abs(x - 9.5), h = (x * 7 + y * 13 + ((x * y) % 5)) % 17;
      if (dx > half || (kind === "summer" && y > 3 && dx > half - 1 && h % 3 === 0)) { row += "."; continue; }
      if (kind === "winter") row += y === 3 ? "a" : (x + Math.floor(y / 6)) % 3 === 0 ? "T" : (x + Math.floor(y / 4)) % 5 === 1 ? "H" : "S";
      else row += y === 3 ? "a" : h < 2 ? "L" : h < 7 ? "F" : "E";
    }
    g.push(row);
  }
  g[H - 1] = g[H - 1].split("").map((c, x) => (x % 3 === 2 ? "." : c)).join("");
  return g;
}
function cone(kind) {
  const body = coneBody(kind), none = ".".repeat(20);
  const lean = (dir) => body.map((r, y) => {
    const s = Math.round((1 - y / body.length) * 2) * dir;
    return s > 0 ? ".".repeat(s) + r.slice(0, 20 - s) : s < 0 ? r.slice(-s) + ".".repeat(-s) : r;
  });
  const feet = { still: [".....kk......kk.....", "....kkk......kkk...."], a: ["....kk........kk....", "...kk..........kk..."], b: [".......kk..kk.......", ".......kkk.kkk......"] };
  return [[none, none, ...body], [...body, ...feet.a], [...body, ...feet.b], [...lean(-1), ...feet.still], [...body, ...feet.still], [...lean(1), ...feet.still]];
}
const WINTER = cone("winter"), SUMMER = cone("summer");
const CF = { still: 0, back: 3, stand: 4, fore: 5 }; // 4 is also the pose of a drop-in

// The door (frame 1: its window lit), the basket of pretzels, the paper rolls,
// a small umbrella for hands that hold a stick, a note and a bit of pretzel.
function door(lit) {
  const g = blank(18, 29), d = [];
  for (let y = 0; y < 7; y++) for (let x = 7 - y; x <= 10 + y; x++) if (x >= 0 && x < 18) d.push([x, y, y % 2 ? "d" : "r"]);
  for (let y = 7; y < 29; y++) for (let x = 1; x < 17; x++) d.push([x, y, "w"]);
  for (let y = 13; y < 29; y++) for (let x = 8; x < 15; x++) d.push([x, y, x === 8 || x === 14 || y === 13 ? "a" : "b"]);
  for (let y = 12; y < 18; y++) for (let x = 2; x < 7; x++) d.push([x, y, x === 4 || y === 15 ? "a" : lit ? "y" : "g"]);
  d.push([13, 21, "y"]);
  return dots(g, d);
}
const BASKET = [".PP..PP..", "P..PP..P.", "PPPPPPPPP", "lblblblbl", ".blblblb.", "..bbbbb.."];
const ROLLS = [".rr.yy.uu.", "rwwryyyuuu", "rrrryyyuuu", "rrrryyyuuu", ".rr..y..u."];
const SMALL_UMB = ["...uuuuu...", ".uuvvvvvuu.", "uvvvvvvvvvu", "uuuuuuuuuuu", "u.u..k..u.u", ...Array(8).fill(".....k.....")];
const NOTE = ["..kk.", "..k.k", "..k..", "..k..", "kkk..", "kkk.."];
const BIT = [".PP.", "PQPP", "PP.P", ".PP."];

const SHADES = (frames) => frames.map((f) => dots(blank(16, f.length + 2), [[6, 4, "k"], [7, 4, "k"], [8, 4, "k"], [9, 4, "k"]])); // the outlined grid
const art = (frames, o) => ({ frames, pal: SZ_PAL, ...o });
const ART = {
  kid0: art(KIDS[0]), kid1: art(KIDS[1]), kid2: art(KIDS[2]), grown: art(GROWN), trumpet: art(cap(TRUMPET)), drum: art(cap(DRUMMER)),
  winter: art(WINTER), summer: art(SUMMER), winterWet: art(WINTER, { pal: SZ_WET }), summerWet: art(SUMMER, { pal: SZ_WET }),
  winterSnow: art(snowTop(WINTER, { rel: true, maxRow: 5, thick: 2 }), { ring: false }),
  summerSnow: art(snowTop(SUMMER, { rel: true, maxRow: 5, thick: 2 }), { ring: false }),
  kidSnow: art(snowTop(CHILD, { rel: true, maxRow: 2 }), { ring: false }),
  grownSnow: art(snowTop(GROWN, { rel: true, maxRow: 2 }), { ring: false }),
  kidShades: art(SHADES(CHILD), { ring: false }), grownShades: art(SHADES(GROWN), { ring: false }),
  stick: art(STICK), door: art([door(false), door(true)]), basket: art([BASKET]), rolls: art([ROLLS]),
  umb: art([SMALL_UMB]), note: art([NOTE]), bit: art([BIT]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SCENES = { small: "pretzel", dawn: "winding", morning: "topping", afternoon: "parade", dusk: "home", night: "doorstep" };
function sceneOf(ctx) {
  if (ctx.phase === "night") return ctx.rising === true ? SCENES.small : SCENES.night;
  return SCENES[ctx.phase] || SCENES.afternoon;
}
// The contest: a cold, snowy or wet day makes Winter give ground later (three
// bouts, and once it pushes Summer back); in sun or heat Summer wins at once.
function contest(ctx) {
  const f = ctx.family, b = ctx.band;
  if (f === "rain" || f === "storm" || f === "snow" || b === "cold" || b === "freezing") return { bouts: 3, push: true };
  if (f === "clear" || b === "warm" || b === "hot") return { bouts: 1, push: false };
  return { bouts: 2, push: false };
}
// → { scene, bouts, push, speed, wind (ribbons, 0–3), wet, snow, lit, wisps, pause }
function plan(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm";
  return {
    scene: sceneOf(ctx), ...contest(ctx),
    speed: f === "storm" || f === "exceptional" ? 105 : 70,
    wind: windOf(ctx), wet, snow: f === "snow",
    lit: lampsLit(ctx),
    wisps: f === "storm", pause: ctx.band === "hot",
  };
}

// The parade from front to back, with each one's gap to the one before (px).
const SPACE = { trumpet: 0, drum: 38, kid: 42, kidFirst: 46, summer: 46, winter: 54 };
const ROSTERS = [["trumpet", "drum", "kid", "kid", "kid"], ["trumpet", "drum", "kid", "kid"], ["drum", "kid", "kid"], ["drum", "kid"], ["kid"]];
function lineOf(walkers) {
  const kinds = [...walkers, "summer", "winter"];
  let off = 0;
  return kinds.map((kind, i) => {
    if (i) off += kind === "drum" ? SPACE.drum : kind === "kid" && kinds[i - 1] !== "kid" ? SPACE.kidFirst : SPACE[kind];
    return { kind, off };
  });
}
const EDGE = 26; // px kept at a card's ends
const STAGE_MIN = 240; // the narrowest card the dance is played on
// The line for a stage `w` px wide, on a screen `vw` wide.
function rosterFor(w, vw) {
  const list = vw < 600 ? ROSTERS.slice(2) : ROSTERS;
  return lineOf(list.find((r) => { const l = lineOf(r); return l[l.length - 1].off + 2 * EDGE <= w; }) || ["kid"]);
}

// Where one or two figures stand on a card from l to r beside the boxes
// ({ x, w }) on it: in the widest free stretch, next to the box, coming in
// from the stretch's other end. → { from, d, xs } (xs[0] nearest the box).
const HW = 28, APART = 48;
function spotsFor(l, r, boxes, n = 1) {
  const gaps = [];
  let a = l + 2;
  for (const b of boxes.slice().sort((m, k) => m.x - k.x)) {
    if (b.x - 4 > a) gaps.push({ a, b: b.x - 4, left: a > l + 2, right: true });
    a = Math.max(a, b.x + b.w + 4);
  }
  if (r - 2 > a) gaps.push({ a, b: r - 2, left: a > l + 2, right: false });
  const g = gaps.sort((m, k) => k.b - k.a - (m.b - m.a))[0];
  if (!g || g.b - g.a < 2 * HW) return null;
  let d, from, first;
  if (g.right) { d = 1; first = g.b - HW; from = g.left ? null : g.a + HW; } else if (g.left) { d = -1; first = g.a + HW; from = g.b - HW; } else { d = 1; first = (g.a + g.b) / 2; from = g.a + HW; }
  const xs = [first];
  if (n > 1 && first - d * APART >= g.a + HW && first - d * APART <= g.b - HW) xs.push(first - d * APART);
  return { from: from == null ? xs[xs.length - 1] : from, d, xs };
}

// ---- the figures
const LEADER = { name: "sommertag" }; // the leading figure of every scene (the self-test)
const HAND = { stick: [10, -29], umb: [-7, -10] };
function dress(run, a, look, kind) {
  const S = sprites(), adult = kind !== "kid";
  LOOKS.dress(run, a.el, look, { strips: { snow: adult ? S.grownSnow : S.kidSnow, shades: adult ? S.grownShades : S.kidShades }, glow: 64, mouth: [5, 10] });
}
// A child or a grown-up who carries a stick: the stick at the hand, and an
// umbrella of its own size behind it in the rain.
function holder(C, look, P, key, name, state) {
  const S = sprites(), kind = key === "grown" ? "grown" : "kid";
  const a = C.actor(S[key], name, { n: 4, cycle: 480, speed: P.speed });
  dress(C.run, a, look, kind);
  if (look.acc === "umbrella") wearFrame(a.el, S.umb, HAND.umb[0], HAND.umb[1], "umbrella", 0);
  if (state) a.stick = wearFrame(a.el, S.stick, HAND.stick[0], HAND.stick[1], "stick", stickFrame(state, P.wind));
  return a;
}
const hold = (a, state, wind) => setFrame(a.stick, sprites().stick, stickFrame(state, wind));
const bite = (a) => wearFrame(a.el, sprites().bit, 16, 8, "bite", 0);
function unbite(a) { const e = a.el.querySelector('[data-look="bite"]'); if (e) e.remove(); }
const fade = (C, a) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 500);

// ---- what stands on the cards: the door with its sticks, the resting cones
// Slot i of the rack is STICK_AT[i] px out from the house's side (the
// pretzels, 32 px with their outline, apart): slot 0 by the house, slot 2 the
// outermost, next to whoever stands beside the rack. On a card the house
// stands at the box's right end and the rack runs left of it, towards the
// card's open stretch (the door is placed top-right); along the bottom edge
// the house is at the left and the rack runs right.
const DOOR_W = 136, DOOR_H = 62, STICK_AT = [34, 68, 102];
const CONES_W = { both: 92, summer: 44 }, CONE_H = 62;
const slotX = (i) => DOOR_W - STICK_AT[i] - sprites().stick.w; // in the card's box
function drawDoor(box) {
  const S = sprites(), D = box.data, hx = DOOR_W - S.door.w;
  box.el.innerHTML = (D.lit ? steadyGlowHtml(40, hx + 10, 34, { opacity: 0.8 }) : "")
    + frameHtml(S.door, D.lit ? 1 : 0, hx, box.h - S.door.h)
    + D.sticks.map((s, i) => (s ? frameHtml(S.stick, stickFrame(s, D.wind), slotX(i), box.h - S.stick.h, { attrs: `data-stick="${s}"` }) : "")).join("")
    + (D.basket ? imgHtml(S.basket, hx + 2, box.h - S.basket.h) : "") + (D.rolls ? imgHtml(S.rolls, hx + 2, box.h - S.rolls.h) : "");
}
function drawCones(box) {
  const S = sprites(), D = box.data;
  box.el.innerHTML = D.kinds.map((k, i) => {
    const sp = S[D.wet ? `${k}Wet` : k], x = i * 46, y = box.h - sp.h;
    return frameHtml(sp, CF.still, x, y, { attrs: `data-cone="${k}"` }) + (D.snow ? frameHtml(S[`${k}Snow`], CF.still, x, y) : "");
  }).join("");
}
// The rack per scene, slot by slot (null: an empty slot). At dusk the child
// stands its stick in the outermost slot, the one next to it.
const RACKS = {
  pretzel: { sticks: ["topped", "bare", "bare"] },
  winding: { sticks: ["topped", "wound", "bare"], rolls: true },
  topping: { sticks: ["topped", "topped", "wound"], basket: true },
  home: { sticks: [null, "bitten"] },
  doorstep: { sticks: [null, "eaten", "halfP"] },
};
const HOME_SLOT = 2;
const coneKinds = (scene) => (scene === "home" || scene === "doorstep" ? ["summer"] : ["winter", "summer"]);
function rackOf(scene, st) {
  const R = RACKS[scene];
  return scene === "home" && st.stood ? [null, "bitten", "bitten"] : R.sticks;
}
// The cards the two stand on (kept by element), and the decorations made once
// per scene; an older scene's go.
function scenery(run, P, st) {
  const z = run.sz || (run.sz = {});
  const data = { sticks: rackOf(P.scene, st), wind: P.wind, lit: P.lit, basket: !!RACKS[P.scene].basket, rolls: !!RACKS[P.scene].rolls };
  const cones = { kinds: coneKinds(P.scene), wet: P.wet, snow: P.snow };
  if (z.scene === P.scene && propLive(z.door)) {
    propSet(run, z.door, data, false);
    propSet(run, z.cones, { wet: cones.wet, snow: cones.snow }, false);
    return z;
  }
  for (const d of [z.door, z.cones]) if (propLive(d)) DECOR.remove(d);
  z.scene = P.scene;
  const cards = DECOR.forDecor(run.owner);
  const list = blankFirst(byTop(cards, (c) => c.r - c.l >= 230), { w: DOOR_W, up: DOOR_H });
  const at = list[0] || byTop(cards, (c) => c.r - c.l >= DOOR_W + 8)[0];
  if (!at) return z;
  const w = CONES_W[cones.kinds.length > 1 ? "both" : "summer"];
  const other = blankFirst(byTop(cards, (c) => c.el !== at.el && c.r - c.l >= w + 8), { w, up: CONE_H })[0];
  const coneCard = (other || at).el;
  z.door = run.decorate({ id: "door", zone: "top-right", w: DOOR_W, h: DOOR_H, inset: 4, sink: 2, data, pick: onCardEl(at.el), draw: drawDoor, grow: fadeIn, leave: fadeOut, keep: () => sceneOf(run.ctx()) === P.scene });
  z.cones = run.decorate({ id: "butzen", zone: "top-left", w, h: CONE_H, inset: 4, sink: 2, data: cones, follow: z.door, pick: (cs) => cs.filter((c) => c.el === coneCard), draw: drawCones, grow: fadeIn, leave: fadeOut, keep: () => sceneOf(run.ctx()) === P.scene });
  return z;
}

// Without cards: the door with its sticks and the cones stand along the
// bottom edge, fixed to the screen, and fade in and out with the visit. The
// figures stand between the rack and the cones; when the screen has no room
// for both, the cones stay away. → { kinds (the cones drawn), spot }
const EDGE_DOOR = 24; // the house's centre
function edgeLayout(P, n) {
  const S = sprites(), rackL = EDGE_DOOR - S.door.w / 2, rack = { x: rackL, w: STICK_AT[2] + 2 + S.stick.w };
  const kinds = coneKinds(P.scene), conesL = innerWidth - 30 - (kinds.length - 1) * 46 - S.winter.w / 2;
  const spot = spotsFor(0, conesL - 2, [rack], n);
  if (spot) return { kinds, spot };
  const bare = spotsFor(0, innerWidth, [rack], n);
  return { kinds: [], spot: bare || { from: innerWidth / 2, d: -1, xs: [innerWidth / 2] } };
}
function edgeScenery(C, P, st, kinds) {
  const S = sprites(), y = innerHeight - 2, shown = [];
  const show = (a, x) => {
    C.place(a, x, y);
    shown.push(a);
    C.move(a.el, [{ ...C.at(a, x, y), opacity: 0 }, { ...C.at(a, x, y), opacity: 1 }], 500);
  };
  const dr = C.actor(S.door, "doorstep");
  const slot = (i, s) => wearFrame(dr.el, S.stick, STICK_AT[i] + 2, dr.h - S.stick.h, "rack", stickFrame(s, P.wind));
  const rack = rackOf(P.scene, st).map((s, i) => (s ? slot(i, s) : null));
  show(dr, EDGE_DOOR);
  C.pose(dr, P.lit ? 1 : 0, 1);
  kinds.forEach((k, i) => {
    const a = C.actor(S[P.wet ? `${k}Wet` : k], "butz");
    if (P.snow) C.wear(a, S[`${k}Snow`], "snow");
    show(a, innerWidth - 30 - i * 46);
    C.pose(a, CF.still, 1);
  });
  return { dr, rack, slot, shown };
}

// ---- the quiet hours: one visit to the door
async function visit(run, ctx, P, look) {
  const S = sprites(), D = diaryOf(run, "szDate", {}), st = D.st;
  if (!(await run.settle(1500))) return;
  const cards = DECOR.forPass(run.owner);
  let z = null;
  if (cards.length) z = scenery(run, P, st);
  else if (run.sz && run.sz.door) { DECOR.remove(run.sz.door); DECOR.remove(run.sz.cones); run.sz = null; }
  const two = P.scene === "topping";
  let leg = null, spot = null;
  const door = z && propLive(z.door), box = door && firstBox(door);
  if (box) {
    const card = cards.find((c) => c.el === box.card.el && c.room >= 64);
    if (card) {
      const cbox = propLive(z.cones) && firstBox(z.cones);
      const others = cbox && cbox.card.el === card.el ? [cbox] : [];
      // at dusk the child stands on the rack's side, next to its free slot
      if (P.scene === "home") spot = spotsFor(card.l, box.x + box.w, [box, ...others.filter((b) => b.x + b.w <= box.x)], 1);
      if (!spot) spot = spotsFor(card.l, card.r, [box, ...others], two ? 2 : 1);
      if (spot) leg = { c: card, x0: card.l, x1: card.r, y: card.top - (card.cap ? 2 : 0) };
    }
  }
  const E = leg ? null : edgeLayout(P, two ? 2 : 1);
  if (!leg) { // the bottom edge of the screen, beside the door
    leg = { c: null, x0: 0, x1: innerWidth, y: innerHeight - 2 };
    spot = E.spot;
  }
  await castPass(run, { legs: leg.c ? [leg] : null, cards, speed: P.speed }, async (C) => {
    const $ = async (p) => { if ((await p) === false) throw STOP; };
    const edge = !door ? edgeScenery(C, P, st, E.kinds) : null;
    const setRack = (sticks) => {
      if (edge) sticks.forEach((s, i) => { if (s && edge.rack[i]) setFrame(edge.rack[i], S.stick, stickFrame(s, P.wind)); else if (s) edge.rack[i] = edge.slot(i, s); });
      else propSet(run, door, { sticks }, false);
    };
    // the foot of rack slot i on the stage (none for a door on a card away from the figure)
    const slotAt = (i) => (edge ? { x: edge.dr.x - edge.dr.w / 2 + STICK_AT[i] + 2 + S.stick.w / 2, y: leg.y } : leg.c ? { x: box.x + slotX(i) + S.stick.w / 2, y: leg.y } : null);
    // the figures fade, and with them the door and the cones along the bottom edge
    const leave = (...as) => $(Promise.all([...as, ...(edge ? edge.shown : [])].map((a) => fade(C, a))).then((r) => r.every(Boolean)));
    const enter = async (a, x) => {
      // along the bottom edge nobody falls through the screen: it fades in there
      if (leg.c) await $(C.drop(a, leg, spot.from, spot.d));
      else {
        C.place(a, spot.from, leg.y, spot.d);
        await $(C.move(a.el, [{ ...C.at(a, spot.from, leg.y), opacity: 0 }, { ...C.at(a, spot.from, leg.y), opacity: 1 }], 500));
      }
      if (Math.abs(x - spot.from) > 2) await $(C.walk(a, leg, x));
      C.pose(a, 6, spot.d);
    };
    const wave = (a, ms) => C.hold([[a, [7, 6]]], ms, 380);
    const work = (a, ms) => C.hold([[a, [8, 6]]], ms, 320);
    if (P.scene === "pretzel" || P.scene === "winding") {
      const made = st[P.scene], grown = P.scene === "pretzel";
      const a = holder(C, look, P, grown ? "grown" : "kid0", LEADER.name, made ? "topped" : "bare");
      await enter(a, spot.xs[0]);
      if (!made) {
        for (const s of ["half", "wound", "topped"]) { await $(work(a, 2200)); hold(a, s, P.wind); }
        diaryMark(D, P.scene);
      }
      await $(wave(a, 2000));
      await $(C.hold([[a, 6]], made ? 6000 : 2500));
      await leave(a);
    } else if (P.scene === "topping") {
      const made = st.topping;
      const kids = spot.xs.map((x, i) => holder(C, look, P, `kid${i}`, i ? "kid" : LEADER.name, made ? "topped" : "wound"));
      for (let i = 0; i < kids.length; i++) await enter(kids[i], spot.xs[i]);
      if (!made) {
        for (const a of kids) { await $(work(a, 1500)); hold(a, "topped", P.wind); }
        diaryMark(D, "topping");
      }
      // a few steps to try it, back from the door and to it again, together
      for (const dx of [-spot.d * 14, 0]) await $(Promise.all(kids.map((a, i) => C.walk(a, leg, spot.xs[i] + dx, 30))).then((r) => r.every(Boolean)));
      await $(C.hold(kids.map((a) => [a, [7, 6], spot.d]), made ? 6000 : 3500, 420));
      await leave(...kids);
    } else if (P.scene === "home") {
      const stood = st.stood;
      const a = holder(C, look, P, "kid1", LEADER.name, stood ? null : "bitten");
      await enter(a, spot.xs[0]);
      if (!stood) {
        await $(C.hold([[a, 6]], 1500));
        await $(work(a, 1300));
        // the stick goes from the hand down into the slot beside the child
        const from = onActor(a, [HAND.stick[0] + S.stick.w / 2, HAND.stick[1] + S.stick.h]), to = slotAt(HOME_SLOT);
        a.stick.remove();
        if (to) await $(C.toss(S.stick, stickFrame("bitten", P.wind), from, to, 6, 450));
        setRack(rackOf("home", { stood: true }));
        diaryMark(D, "stood");
        await $(wave(a, 2600));
      }
      for (let i = 0; i < (stood ? 3 : 1); i++) { bite(a); await $(C.hold([[a, 6]], 1200)); unbite(a); await $(C.hold([[a, 6]], 900)); }
      await leave(a);
    } else {
      const a = holder(C, look, P, "kid2", LEADER.name, null);
      await enter(a, spot.xs[0]);
      if (!st.eaten) { bite(a); diaryMark(D, "eaten"); await $(C.hold([[a, 6]], 2500)); unbite(a); }
      const cone = z && propLive(z.cones) && firstBox(z.cones);
      C.pose(a, 6, cone && cone.x < a.x ? -1 : 1);
      await $(C.hold([[a, 6]], 2000));
      await $(wave(a, 2600));
      await $(C.hold([[a, 6]], 2500));
      await leave(a);
    }
  });
}

// ---- the parade
// Winter gives up, all at a walk: it walks back past nobody to the card's end
// and fades off it (off: the others wait for this only), then walks along the
// bottom edge to the nearer side of the screen and off it (away: alongside
// the others' walk off). With no card it walks back along the bottom edge,
// behind everyone, so the others need not wait. → { off, away }
function retreat(C, m, leg, d, slow, speed) {
  const a = m.a;
  if (!leg.c) return { off: Promise.resolve(true), away: C.walk(a, leg, d > 0 ? -a.w : innerWidth + a.w, speed) };
  const end = d > 0 ? leg.c.l + 22 : leg.c.r - 22, x = end - d * 34;
  const off = (async () => {
    if (!(await C.walk(a, leg, end, slow))) return false;
    C.pose(a, -1, -d);
    return C.move(a.el, [{ ...C.at(a, end, a.y), opacity: 1 }, { ...C.at(a, x, a.y), opacity: 0 }], (34 / slow) * 1000);
  })();
  const away = off.then(async (ok) => {
    if (!ok || keepClear(C.run.owner).floor < Infinity) return ok;
    const low = innerHeight - 2, to = x < innerWidth / 2 ? -1 : 1;
    C.place(a, x, low, to);
    a.el.style.opacity = "0";
    C.pose(a, -1, to);
    if (!(await C.move(a.el, [{ ...C.at(a, x, low), opacity: 0 }, { ...C.at(a, x, low), opacity: 1 }], 400))) return false;
    a.el.style.opacity = "1";
    return C.walk(a, null, to < 0 ? -a.w : innerWidth + a.w, speed);
  });
  return { off, away };
}
async function parade(run, ctx, P, look) {
  const S = sprites();
  if (run.sz) { for (const d of [run.sz.door, run.sz.cones]) if (propLive(d)) DECOR.remove(d); run.sz = null; }
  if (!(await run.settle(1500))) return;
  run.pass = (run.pass || 0) + 1;
  const side = run.pass % 2 ? 1 : -1, cards = DECOR.forPass(run.owner);
  // the route starts on the widest card, the stage; when that card is too
  // narrow for the line and the dance, the parade takes the bottom edge
  const widest = Math.max(0, ...cards.map((c) => c.r - c.l)), k = 0;
  let legs = widest >= STAGE_MIN ? route(cards, EDGE, innerWidth, innerHeight, side, Math.random, (c) => c.r - c.l >= widest - 2) : null;
  if (legs && legs[0].c.r - legs[0].c.l < STAGE_MIN) legs = null;
  if (legs) legs[0] = cardLeg(legs[0].c, legDir(legs[0]), EDGE);
  const line = rosterFor(legs ? widest : innerWidth, innerWidth);
  await castPass(run, { legs, cards, side, speed: P.speed }, async (C) => {
    const $ = async (p) => { if ((await p) === false) throw STOP; };
    const road = legs || [edgeLeg(side)], stage = road[k], d = legDir(stage), speed = P.speed;
    let kids = 0;
    // data-sprite: the picture each walker is drawn from (the browser tests read it)
    const M = line.map((s, i) => {
      let a, key = s.kind;
      if (s.kind === "kid") { key = `kid${kids % 3}`; a = holder(C, look, P, key, i ? "kid" : LEADER.name, "topped"); kids++; }
      else if (s.kind === "winter" || s.kind === "summer") {
        key = P.wet ? `${s.kind}Wet` : s.kind;
        a = C.actor(S[key], s.kind, { n: 2, cycle: 520, speed });
        if (P.snow) C.wear(a, S[`${s.kind}Snow`], "snow");
        // walking is frames 1–2
        a.still = null;
        a.carry = 1;
      } else {
        a = C.actor(S[s.kind], i ? s.kind : LEADER.name, { n: 4, speed });
        LOOKS.dress(run, a.el, look, { strips: { snow: S.grownSnow, shades: S.grownShades }, glow: 64, mouth: [5, 10] });
      }
      a.el.dataset.sprite = key;
      return { ...s, a };
    });
    const by = (kind) => M.find((m) => m.kind === kind);
    const winter = by("winter"), summer = by("summer"), watchers = M.filter((m) => m !== winter && m !== summer);
    // where the leader halts: the line centred on the stage, or mid screen
    const length = M[M.length - 1].off;
    const head = stage.c ? (d > 0 ? stage.c.r - EDGE : stage.c.l + EDGE) : innerWidth / 2 + (d * length) / 2;
    const room = stage.c ? Math.max(0, stage.c.r - stage.c.l - 2 * EDGE - length) : 0;
    const spot = (m) => head - d * (room / 2 + m.off);
    const stand = (m) => (m === winter || m === summer ? CF.stand : 6);
    let slipped = false;
    // a note rises from the player where it is now (a.x is already its goal)
    const note = (m) => {
      if (!m.a.el.isConnected || C.halted) return;
      const r = m.a.el.getBoundingClientRect(), x = r.left + r.width / 2 + d * 8;
      if (r.top < 0 || x < 0 || x > innerWidth) return;
      const el = frameEl(S.note, 0, 0, 0, { attrs: 'data-note=""' }), at = (dy) => `translate(${Math.round(x - S.note.w / 2)}px,${Math.round(r.top - S.note.h - dy)}px)`;
      run.stage.appendChild(el);
      run.fx(el, [{ transform: at(0), opacity: 0 }, { transform: at(8), opacity: 1, offset: 0.25 }, { transform: at(26), opacity: 0 }], { duration: 1400, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
    };
    const walk = async (m, i) => {
      if (!(await C.wait((m.off / speed) * 1000))) return false;
      // along the bottom edge: placed beyond the screen's side, never dropped
      if (!legs) { C.place(m.a, stage.x0 - d * m.a.w, stage.y, d); m.g = 0; }
      const ok = await walkRoute(C, road, m, k, spot(m), {
        speed, frame: m === winter || m === summer ? CF.stand : 4,
        slip: (mm) => { if (mm.kind !== "drum" || !look.slip || slipped) return false; slipped = true; return true; },
      });
      if (ok) C.pose(m.a, stand(m), d);
      return ok;
    };
    let playing = true;
    const music = (async () => { // the band's notes while it walks and plays
      const band = M.filter((m) => m.kind === "trumpet" || m.kind === "drum");
      for (let i = 0; playing && band.length && (await C.wait(900)); i++) note(band[i % band.length]);
    })();
    try {
      await $(Promise.all(M.map(walk)).then((r) => r.every(Boolean)));
      for (const m of watchers) C.pose(m.a, 6, -d);
      // the dance: apart, together, a step forward and back; they never meet
      const sx = summer.a.x, wx = winter.a.x, y = summer.a.y;
      const step = async (s, w, fs, fw, ms = 600) => {
        C.pose(summer.a, fs, d);
        C.pose(winter.a, fw, d);
        const move = (a, to) => { const from = a.x; a.x = to; return C.move(a.el, [C.at(a, from, y), C.at(a, to, y)], ms, "ease-in-out"); };
        await $(Promise.all([move(summer.a, sx + d * s), move(winter.a, wx + d * w)]).then((r) => r.every(Boolean)));
      };
      for (let b = 0; b < P.bouts; b++) {
        await step(4, -5, CF.fore, CF.back);
        await step(-4, 4, CF.back, CF.fore);
        await step(4, 4, CF.fore, CF.fore);
        await step(-3, -5, CF.back, CF.back);
        if (P.pause) await $(C.hold([[summer.a, CF.fore], [winter.a, CF.back]], 700));
        if (P.push && b === 1) { // Winter will not yield yet
          await step(-6, 6, CF.back, CF.fore, 700);
          await $(C.hold([[summer.a, CF.back], [winter.a, CF.fore]], 600));
        }
        if (P.snow && b < P.bouts - 1) { puff(run, winter.a.x, winter.a.y - 40, { n: 8, colour: "#fff" }); }
        if (P.wisps) puff(run, winter.a.x, winter.a.y - 30, { n: 5, spread: 24, colour: "#e8c45c" });
      }
      await step(-6, -8, CF.fore, CF.back);
      const gone = retreat(C, winter, stage, d, speed * 0.7, speed);
      C.pose(summer.a, CF.stand, d);
      await $(C.wait(1200));
      // the children lift their sticks; the drummer tosses one a pretzel
      const kidM = M.filter((m) => m.kind === "kid"), drum = by("drum");
      if (drum && kidM.length) {
        const to = kidM[0].a;
        await $(C.toss(S.bit, 0, { x: drum.a.x - d * 8, y: drum.a.y - 20 }, { x: to.x, y: to.y - 20 }, 22, 600));
        bite(to);
      }
      await $(C.hold([...kidM.map((m) => [m.a, [7, 6]]), [summer.a, [CF.fore, CF.stand]]], 1600, 400));
      if (drum && kidM.length) unbite(kidM[0].a); // eaten
      // Winter is off the card before the others move on, so nobody meets it;
      // its walk along the bottom edge goes on while they walk off
      await $(gone.off);
      await $(Promise.all([gone.away, ...M.filter((m) => m !== winter).map(async (m) => {
        if (!(await C.wait(((m.off - M[0].off) / speed) * 250))) return false;
        return walkOff(C, road, m, { speed, frame: m === summer ? CF.stand : 4 });
      })]).then((r) => r.every(Boolean)));
    } finally { playing = false; await music; }
  });
}

// ---- one sequence
async function play(run, ctx) {
  const P = plan(ctx), look = LOOKS.of(ctx);
  if (P.scene === "parade") await parade(run, ctx, P, look);
  else await visit(run, ctx, P, look);
  await run.sleep(300);
}

defineSeason({
  id: "sommertagszug-de",
  name: "Sommertagszug",
  since: "0.3.3",
  aka: ["Sommertag", "Stabaus"],
  cultures: ["germany"],
  date: DATE.westernEaster(-21), // Laetare Sunday
  region: ["Baden-Württemberg", "Rhineland-Palatinate", "Hesse"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: { part: "day", actor: { name: "the leading figure", select: '[data-sf-actor="sommertag"]' } },
  internals: { ART, STICK, STATE, WINTER, SUMMER, CHILD, SZ_PAL, SZ_WET, sprites, sceneOf, plan, contest, lineOf, rosterFor, spotsFor, rackOf, coneKinds, HAND, HW, APART, EDGE, STAGE_MIN, DOOR_W, STICK_AT, HOME_SLOT },
});
} // end of the show's own code
}

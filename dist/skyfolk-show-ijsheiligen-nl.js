// Skyfolk 0.3.1, show file "ijsheiligen-nl": built from src/seasons/ijsheiligen-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.1";
export const id = "ijsheiligen-nl";
export const helpers = ["doors","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, SF, STOP, WILD, blank, blankFirst, breath, cardLeg, cast, castPass, cell, defineSeason, evening, eyesOf, fadeFrame, fadeIn, fadeOut, firstBox, follow, frameHtml, grid, hl, lampsLit, lazyArt, legHop, line, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, propLeg, propLive, propSet, puff, px, rule, setFrame, skyLook, snowTop, steadyGlowHtml, throughDoor, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// ijsheiligen-nl: IJsheiligen, the Ice Saints, 11–14 May (every main day the same: a gardener steps out of the back door, reads the thermometer and answers the real temperature: a white cover over three flower pots when it freezes or snows, the cover laid ready when it is cold, watering otherwise; rime on the cover at dawn after frost; a tray of seedlings waits on the windowsill indoors all the while. The day after: the seedlings planted out in a bed with a trowel, or, when it freezes that day too, the tray carried back in)
//
// The saying: once the four days are over, the danger of night frost to
// plants has passed. What the gardener does is the show's reading of it.
// Every main day plays the same rule and the real temperature decides it;
// nothing is counted and nothing is remembered from one day to the next, so
// the story holds for any number of main days. Within a window the pots and
// the bed carry on from one sequence to the next (the cover spread at the
// start of a frosty dusk is found in place by the next pass).
//
// The story, by time of day (plan() decides; the unit tests pin it down):
//   main days: small hours "watch" (one check, a tuck or a nod), dawn
//     "rime" (frost: rime on the cover, a corner lifted; cold: the unused
//     cover carried in), morning and afternoon "tend" (the pots watered,
//     the thermometer, a look at the waiting tray), dusk and evening
//     "watch" (the reading, then the cover spread, laid ready or the pots
//     watered; the window lit).
//   the day after: small hours "watch"; every other time "plant" (the tray
//     at the end of a bed, seedlings set in one by one with a trowel, then
//     the row watered; frost: no planting, the tray carried back in).
// Weather: the shared looks (umbrella, snow on the cap, a glow at night and
// in fog, a hurry in storms, one slip on ice, breath in a frost,
// sunglasses in the heat); no watering in rain or after it (a palm held
// out); snow counts as frost and lies on the gutter, the sill, the pots and
// the bed; in the heat the leaves hang until watered, twice; the window is
// lit from dusk and in fog with a steady glow; the thermometer's red column
// stands at the feel band, under its blue tick when it freezes.

// ---- art
const IJ_PAL = {
  ...PAL,
  B: "#a5523c", C: "#7f3d2e", M: "#c9c1b4", D: "#2e5e4a", F: "#f2efe6", P: "#9fc4dc", L: "#ffd98a", Q: "#3a2e28", // wall, mortar, sill, door, frame, pane, lit pane, dark inside
  T: "#c8703f", t: "#9c5330", E: "#4c9a4a", G: "#7cc46a", Z: "#eef1ea", z: "#c3ccc6", R: "#a9d4ff", Y: "#b5a447", // pots, leaves, the cover, rime, wilted leaves
  S: "#5a3d2a", q: "#7a5638", H: "#f7f7f2", m: "#d23b2e", I: "#3b6fd0", W: "#9aa7ad", x: "#6f7d84", // soil, thermometer, zinc
  J: "#3f6aa0", j: "#335a8a", N: "#3d6b4f", K: "#4a4038", // smock, sleeve, boots, tray
};

// The gardener, 14 × 21, facing right: a tan cap, a blue smock, brown
// trousers, green boots. legs: [a, b] | "tuck" | "bend" | "kneel"; arm: a
// path from the shoulder (10, 8), the last pixel the hand; dx, dy: the head
// and smock leant forward or lowered; up: the head raised; back: turned.
const ARM = {
  carry: [[0, 1], [1, 2], [1, 3], [2, 4], [2, 5]], side: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5]],
  read: [[1, 0], [2, -1], [3, -2]], pour: [[1, 0], [2, 1], [3, 1]], rub: [[0, 1], [1, 2], [1, 3]],
};
function body(o = {}) {
  const g = grid(14, 21), [P, H, V] = pen(g), dx = o.dx || 0, dy = o.dy || 0, lg = o.legs || [0, 0];
  const p = (x, y, c) => P(x + dx, y + dy, c), h = (a, b, y, c) => H(a + dx, b + dx, y + dy, c);
  if (lg === "tuck") { H(4, 9, 15, "b"); H(4, 5, 16, "b"); H(8, 9, 16, "b"); H(3, 5, 17, "N"); H(8, 10, 17, "N"); }
  else if (lg === "kneel") { H(4, 9, 16, "b"); H(4, 9, 17, "b"); V(8, 18, 19, "b"); V(9, 18, 19, "b"); H(8, 10, 20, "N"); H(2, 5, 18, "b"); H(1, 3, 19, "b"); H(0, 2, 20, "N"); }
  else {
    const [a, b] = lg === "bend" ? [1, 2] : lg;
    for (let y = 15; y <= 19; y++) { const t = (y - 15) / 4, A = Math.round(a * t), B = Math.round(b * t); H(4 + A, 5 + A, y, "b"); H(7 + B, 8 + B, y, "b"); }
    H(4 + a, 6 + a, 20, "N"); H(7 + b, 9 + b, 20, "N");
  }
  for (let y = 7; y <= 14 - dy; y++) h(y === 7 ? 4 : 3, 10, y, "J");
  h(5, 9, 0, "l"); h(4, 10, 1, "l");
  if (o.back) h(2, 10, 2, "l"); else h(4, o.up ? 10 : 12, 2, "l");
  for (let y = 3; y <= 5; y++) h(5, 10, y, "s");
  h(6, 9, 6, "s");
  p(o.back ? 10 : 4, 3, "a"); p(o.back ? 10 : 4, 4, "a");
  if (o.back) p(6, 4, "k"); else p(9, o.up ? 3 : 4, "k");
  const path = ARM[o.arm || "carry"];
  path.forEach(([ax, ay], i) => p(10 + ax, 8 + ay, i === path.length - 1 ? "s" : "j"));
  if (o.arm === "rub") p(10, 11, "s");
  if (o.tool) { p(13, 14, "W"); p(13, 15, "x"); }
  return out(g);
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
const TUINIER = [
  ...W4.map((legs) => body({ legs })), body({ legs: "tuck" }), body({ legs: [-2, 2], arm: "read" }), body(),
  body({ arm: "read" }), body({ legs: "bend", dx: 1, dy: 3 }), body({ legs: "kneel", dy: 5, tool: true }),
  body({ arm: "pour" }), body({ arm: "rub" }), body({ arm: "side", up: true }), body({ arm: "side", back: true }),
];
const F = { STAND: 6, READ: 7, STOOP: 8, KNEEL: 9, POUR: 10, RUB: 11, UP: 12, BACK: 13 };

// What the gardener carries, 12 × 12, pinned on the body's grid at LAST_AT
// (the hand of the carry arm is its (2, 6); the hand of the pouring arm its
// (3, 2)): 0 the watering can, 1 the can tipped, 2 the cover bundled, 3 the
// tray with seedlings, 4 the trowel.
const LAST_AT = [10, 7];
const pad = (rows) => [...rows, ...blank(12, 12 - rows.length)].map((r) => r.padEnd(12, "."));
const LAST = [
  pad(["", "", "", "", "", "..WWW.......", ".W...W....x.", ".W...W...Wx.", "WWWWWWW.W.x.", "WxxxxWWW....", "WWWWWWW.....", "xxxxxxx....."]),
  pad(["", "", "", "...WWW......", "..W...WW....", "..W..WWWW...", "...WWWWWWW..", "....WxxxWWW.", ".....WWWW.Wx", "...........x", "..........xx"]),
  pad(["", "", "", "", "", "..ZZZZZZ....", ".ZZzZZZzZ...", ".ZZZZZZZZ...", ".ZzZZZZZz...", "..ZZZZZZ...."]),
  pad(["", "", "", "", ".G.G.G.G.G..", ".E.E.E.E.E..", "qEqEqEqEqEq.", "KKKKKKKKKKK.", ".K.......K.."]),
  pad(["", "", "", "", "", "", "..bb........", "...bb.......", "....xW......", ".....WW.....", "......W....."]),
];
const LS = { CAN: 0, TIPPED: 1, BUNDLE: 2, TRAY: 3, TROWEL: 4 };

// The back of the house, 34 × 26: a gutter, a brick wall, the green back
// door (shut, ajar, open) with a small pane, a window with the tray of
// seedlings on the sill behind its lower pane. Frame = door + 3 × sill
// (1: the tray there) + 6 × lit + 12 × snow (on the gutter and the sill).
const GW = 34, GH = 26, DOOR_X = 7, WIN_X = 24.5, MX = 13, MY = 9; // the door's and the window's middle, the thermometer's place (art px)
const SEEDS = [20, 23, 26, 29];
function gevel(f) {
  const door = f % 3, sill = Math.floor(f / 3) % 2, lit = Math.floor(f / 6) % 2, snow = f >= 12;
  const g = grid(GW, GH), [P, H, V] = pen(g), pane = lit ? "L" : "P", inside = lit ? "L" : "Q";
  H(0, 33, 1, "W"); H(0, 33, 2, "x");
  for (let y = 3; y < GH; y++) {
    if ((y - 3) % 3 === 2) { H(0, 33, y, "C"); continue; }
    H(0, 33, y, "B");
    for (let x = Math.floor((y - 3) / 3) % 2 ? 3 : 0; x < GW; x += 6) P(x, y, "C");
  }
  V(3, 4, 25, "F"); V(11, 4, 25, "F"); H(3, 11, 4, "F");
  for (let y = 5; y <= 25; y++) H(4, 10, y, "D");
  if (door === 0) { for (let y = 7; y <= 9; y++) H(6, 8, y, pane); P(9, 16, "y"); }
  if (door === 1) for (let y = 5; y <= 25; y++) { H(4, 6, y, inside); P(7, y, "x"); }
  if (door === 2) for (let y = 5; y <= 25; y++) H(4, 9, y, inside);
  H(18, 31, 5, "F"); H(18, 31, 19, "F"); V(18, 5, 19, "F"); V(31, 5, 19, "F"); H(19, 30, 11, "F"); V(24, 6, 10, "F"); V(25, 6, 10, "F");
  for (let y = 6; y <= 10; y++) { H(19, 23, y, pane); H(26, 30, y, pane); }
  for (let y = 12; y <= 18; y++) H(19, 30, y, pane);
  if (sill) { H(19, 30, 18, "K"); for (const x of SEEDS) { P(x, 17, "E"); P(x, 16, "E"); P(x - 1, 15, "G"); P(x + 1, 15, "G"); } }
  H(17, 32, 20, "M");
  if (snow) { H(0, 33, 0, "n"); P(17, 19, "n"); P(32, 19, "n"); H(3, 11, 3, "n"); }
  return out(g);
}
const GEVEL = Array.from({ length: 24 }, (_, f) => gevel(f));
const gevelFrame = (D) => D.door + 3 * D.sill + 6 * (D.lit ? 1 : 0) + 12 * (D.snow ? 1 : 0);

// The thermometer, 3 × 12: glass, plain ticks, one blue tick at the
// freezing line (row 8), the red column at the feel band's place in the
// order freezing … hot (frame 0, freezing, ends under the blue tick).
const METER_TOP = [9, 7, 6, 4, 3, 1], ICE_ROW = 8;
function meter(f) {
  const g = grid(3, 12), [P, H, V] = pen(g);
  V(1, 0, 9, "H");
  for (const y of [2, 4, 6]) P(0, y, "x");
  for (const y of [3, 5, 7]) P(2, y, "x");
  P(0, ICE_ROW, "I"); P(2, ICE_ROW, "I");
  V(1, METER_TOP[f], 9, "m"); H(0, 2, 10, "m"); P(1, 11, "m");
  return out(g);
}
const METER = METER_TOP.map((_, f) => meter(f));

// Three terracotta pots with young plants, 24 × 11: 0 bare, 1 the cover
// folded beside them, 2 covered, 3 covered with rime, 4 covered under snow,
// 5 a corner lifted (a leaf shows), 6 the leaves hanging (heat), 7 bare
// with snow on the rims.
const POT_X = [0, 6, 12];
const PT = { BARE: 0, READY: 1, COVER: 2, RIME: 3, SNOW: 4, PEEK: 5, HANG: 6, SNOWY: 7 };
function pots(f) {
  const g = grid(24, 11), [P, H] = pen(g);
  for (const x0 of POT_X) {
    const c = x0 + 2;
    H(x0, x0 + 4, 6, "T");
    for (let y = 7; y <= 9; y++) { H(x0 + 1, x0 + 2, y, "T"); P(x0 + 3, y, "t"); }
    H(x0 + 1, x0 + 3, 10, "t");
    if (f === PT.HANG) { P(c, 4, "E"); P(c - 1, 4, "Y"); P(c + 1, 4, "Y"); P(c - 2, 5, "Y"); P(c, 5, "E"); P(c + 2, 5, "Y"); P(c - 3, 6, "Y"); P(c + 3, 6, "Y"); }
    else { P(c, 2, "G"); P(c - 1, 3, "G"); P(c, 3, "E"); P(c + 1, 3, "G"); P(c - 2, 4, "G"); P(c, 4, "E"); P(c + 2, 4, "G"); P(c, 5, "E"); }
    if (f === PT.SNOWY) { P(c, 1, "n"); H(x0, x0 + 4, 5, "n"); P(c, 5, "E"); }
  }
  if (f === PT.READY) { H(18, 23, 8, "Z"); H(18, 23, 9, "z"); H(18, 23, 10, "Z"); }
  if (f >= PT.COVER && f <= PT.PEEK) {
    const from = f === PT.PEEK ? 5 : 0;
    for (let y = 1; y <= 8; y++) {
      const a = Math.max(from, y === 1 ? 3 : y === 2 ? 1 : 0), b = y === 1 ? 13 : y === 2 ? 15 : 16;
      H(a, b, y, y === 8 ? "z" : "Z");
    }
    for (let y = 3; y <= 7; y++) { P(5, y, "z"); P(11, y, "z"); }
    if (f === PT.RIME) { for (let x = 4; x <= 12; x += 2) P(x, 1, "R"); for (let x = 2; x <= 15; x += 3) P(x, 2, "R"); for (let y = 3; y <= 7; y += 2) { P(5, y, "R"); P(11, y, "R"); P(0, y + 1, "R"); P(16, y, "R"); } }
    if (f === PT.SNOW) { H(5, 11, 0, "n"); H(3, 13, 1, "n"); H(1, 15, 2, "n"); }
    if (f === PT.PEEK) { P(0, 0, "Z"); P(1, 0, "Z"); P(2, 1, "Z"); P(3, 1, "z"); P(4, 2, "Z"); P(4, 3, "z"); }
  }
  return out(g);
}
const POTS = Array.from({ length: 8 }, (_, f) => pots(f));
const covered = (f) => f >= PT.COVER && f <= PT.PEEK;

// The bed, 50 × 8: a plank edge round dark soil, six places for seedlings,
// and the tray at its end. Frames 0–6: that many planted (the tray full,
// half, empty to match); 7 bare soil with rime; 8 bare soil under snow
// (no tray: it stayed indoors).
const SEED_X = [3, 9, 15, 21, 27, 33], BD = { RIME: 7, SNOW: 8 };
const traySeeds = (n) => Math.ceil(((6 - n) * 4) / 6);
function bed(f) {
  const g = grid(50, 8), [P, H, V] = pen(g);
  H(0, 37, 7, "b"); V(0, 3, 7, "b"); V(37, 3, 7, "b");
  for (let y = 4; y <= 6; y++) H(1, 36, y, "S");
  for (let x = 2; x <= 35; x += 4) P(x, 5, "q");
  for (let x = 4; x <= 35; x += 5) P(x, 6, "q");
  if (f <= 6) {
    for (let i = 0; i < f; i++) { const x = SEED_X[i]; P(x, 3, "E"); P(x, 2, "E"); P(x - 1, 1, "G"); P(x + 1, 1, "G"); P(x, 0, "G"); P(x, 4, "q"); }
    H(41, 48, 5, "q"); H(40, 49, 6, "K"); P(40, 7, "K"); P(49, 7, "K");
    for (let k = 0; k < traySeeds(f); k++) { const x = 41 + 2 * k; P(x, 4, "E"); P(x, 3, "G"); P(x + 1, 3, "G"); }
  }
  if (f === BD.RIME) for (let x = 1; x <= 36; x += 3) { P(x, 4, "R"); P(x + 1, 5, "R"); }
  if (f === BD.SNOW) { H(1, 36, 3, "n"); H(1, 36, 4, "n"); }
  return out(g);
}
const BED = Array.from({ length: 9 }, (_, f) => bed(f));

// Dark glasses that read at card size (the hot look): an overlay on the
// outlined grid, per frame the eye row dark across the face (the lens and
// the arm back to the hair) and a lens row under it on the front half; none
// on the frames in skip.
const bigShades = (frames, skip = []) => frames.map((f, i) => {
  const g = grid(f[0].length + 2, f.length + 2), e = skip.includes(i) ? null : eyesOf(f, true);
  if (e) {
    const [y, x] = e, row = f[y], face = (c) => c === "s" || c === "k";
    let l = x, r = x;
    while (l > 0 && face(row[l - 1])) l--;
    while (r < row.length - 1 && face(row[r + 1])) r++;
    hl(g, l + 1, r + 1, y + 1, "k");
    const [a, b] = r - x <= x - l ? [x - 1, r] : [l, x + 1];
    for (let k = a; k <= b; k++) if (f[y + 1] && face(f[y + 1][k])) px(g, k + 1, y + 2, "k");
  }
  return out(g);
});
const art = (frames, o) => ({ frames, pal: IJ_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  tuinier: art(TUINIER), tuinierSnow: over(snowTop(TUINIER, { rel: true })), tuinierShades: over(bigShades(TUINIER, [F.STOOP, F.KNEEL])),
  last: art(LAST), gevel: art(GEVEL), meter: art(METER), potten: art(POTS), bed: art(BED),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The weather's answer: 2 frost (the freezing band, or snow), 1 cold, 0 none.
const frostOf = (ctx) => (ctx.band === "freezing" || ctx.family === "snow" ? 2 : ctx.band === "cold" ? 1 : 0);
// The scene of each time of day (cell: the small hours, dawn, morning,
// afternoon, dusk, the evening), on a main day and on the day after.
const DAY_SCENES = ["watch", "rime", "tend", "tend", "watch", "watch"];
const AFTER_SCENES = ["watch", "plant", "plant", "plant", "plant", "plant"];
// The day after: seedlings in the bed when a window opens, and the most
// planted by the end of it, per cell.
const BED_SPAN = [null, [0, 2], [2, 4], [4, 6], [4, 6], [5, 6]];
// plan(ctx) → what one sequence plays, from the part, the time of day and
// the weather only.
function plan(ctx) {
  const c = cell(ctx), after = ctx.part === "after", scene = (after ? AFTER_SCENES : DAY_SCENES)[c];
  const fam = ctx.family, frost = frostOf(ctx), snow = fam === "snow", wild = WILD(fam), hot = ctx.band === "hot";
  const band = SF.ORDER.indexOf(ctx.band), wet = fam === "rain" || fam === "storm" || (ctx.wet || 0) > 0;
  const cover = snow ? PT.SNOW : c === 1 || c === 2 ? PT.RIME : PT.COVER; // rime at dawn and in the morning
  const bare = snow ? PT.SNOWY : hot && c >= 2 && c <= 4 ? PT.HANG : PT.BARE;
  let pots, sill = [1, 1], bed = null, action, carry = -1;
  if (scene === "watch" && c >= 4) {
    pots = frost === 2 ? [bare, cover] : frost === 1 ? [PT.BARE, PT.READY] : [bare, PT.BARE];
    action = frost === 2 ? "spread" : frost === 1 ? "ready" : "nod";
  } else if (scene === "watch") {
    pots = frost === 2 ? [cover, cover] : frost === 1 ? [PT.READY, PT.READY] : [PT.BARE, PT.BARE];
    action = frost === 2 ? "tuck" : "nod";
  } else if (scene === "rime") {
    pots = frost === 2 ? [cover, cover] : [frost === 1 ? PT.READY : PT.BARE, PT.BARE];
    action = frost === 2 ? "peek" : frost === 1 ? "fetch" : "touch";
  } else if (scene === "tend") {
    pots = frost === 2 ? [cover, cover] : [bare, PT.BARE];
    action = frost === 2 ? "shake" : "water";
  } else if (frost === 2) {
    pots = [cover, cover]; sill = [0, 1]; bed = snow ? [BD.SNOW, BD.SNOW] : [BD.RIME, BD.RIME];
    action = "back"; carry = LS.TRAY;
  } else {
    pots = [PT.BARE, PT.BARE]; sill = [0, 0]; bed = BED_SPAN[c].slice();
    action = "plant"; carry = LS.TROWEL;
  }
  const water = !wild && !wet && !snow && frost < 2 && ((scene === "watch" && c === 4) || scene === "tend" || scene === "plant");
  if (water && action !== "plant") carry = LS.CAN;
  if (fam === "exceptional") carry = -1;
  return {
    scene, action, frost, pots, sill, bed, carry, water, snow,
    lit: lampsLit(ctx), meter: band < 0 ? 3 : band,
    palm: !water && wet && action !== "back", // a hand out to the rain instead of the can
    rounds: hot ? 2 : 1, pours: windOf(ctx) === 2 ? 1 : 3, tucks: windOf(ctx) === 2 ? 2 : 1,
    seeds: fam === "storm" ? 1 : 2, // seedlings set in per sequence
    step: fam === "exceptional", // read from the step and in again
    window: !wild, // a look at the tray on the sill
    sky: c === 3 || (action === "ready") || (after && frost === 1) ? skyLook(ctx, { warm: true, grey: true }) : null,
    stroll: frost === 2 ? LS.BUNDLE : after && frost < 2 ? LS.TRAY : LS.CAN, // carried along the bottom edge (no cards)
  };
}

// ---- the places on the cards
const SC = 2, GAP = 8;
// The asked places (fractions along the card) of the house and what stands
// beside it, so that the group stands centred: the pots (or the bed in
// their place) on one side, the bed on the other when both are there.
function layout(width, S, right, left) {
  const gw = S.gevel.w, rw = right ? right.w + GAP : 0, lw = left ? left.w + GAP : 0, x0 = (width - (gw + rw + lw)) / 2 + lw;
  return { gevel: (x0 + gw / 2) / width, right: right && (x0 + gw + GAP + right.w / 2) / width, left: left && (x0 - GAP - left.w / 2) / width };
}
// The window's scenery: the house made once, on one card, with what stands
// beside it fitted to each sequence's plan: the pots, and the bed from the
// first plan that has one (beside the house on a wide card, on a card near
// it, or else in the pots' place while it is not freezing). after: the
// window opened on the day after, so the house leaves room for the bed.
// W keeps it all and the state of the pots, the sill and the bed.
function bedPlace(run, W, S, house) {
  const card = W.cardInfo, own = ownCard(run);
  if (house && card.width >= 320) return "house";
  const need = S.tuinier.h + 22, near = (c) => Math.abs(c.left + c.width / 2 - (card.left + card.width / 2));
  const ok = DECOR.forPass(run.owner).filter((c) => c.el !== card.el && c.el !== own && c.width >= 120 && c.room >= need && c.top > 0 && c.top < innerHeight * 0.85);
  const row = ok.filter((c) => Math.abs(c.top - card.top) < 8).sort((a, b) => near(a) - near(b));
  const below = ok.filter((c) => c.top > card.top + 8).sort((a, b) => a.top - b.top || near(a) - near(b));
  const other = row[0] || below[0];
  W.bedEl = other ? other.el : null;
  return other ? "other" : "swap";
}
function scenery(run, W, P, S, after) {
  if (!W.made) {
    W.made = true;
    const all = DECOR.forDecor(run.owner), own = ownCard(run);
    const card = pickCard(all, 190, { room: 60, tall: 56, own }) || blankFirst(all.filter((c) => c.width >= 150 && c.el !== own).sort((a, b) => b.width - a.width), { w: 190, up: 56 })[0];
    if (!card) return;
    W.card = card.el; W.cardInfo = card;
    if (after) W.bedPlace = bedPlace(run, W, S, true);
    const swap = W.bedPlace === "swap";
    W.at = layout(card.width, S, swap ? S.bed : S.potten, W.bedPlace === "house" ? S.bed : null);
    const G = S.gevel, M = S.meter;
    W.gevel = run.decorate({
      id: "ijs-gevel", zone: "centre-top", at: W.at.gevel, w: G.w, h: G.h, inset: 14, sink: 2, pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut,
      data: { door: 0, sill: W.sill, lit: P.lit, snow: P.snow, meter: P.meter },
      draw(box) {
        const D = box.data, wx = (WIN_X + 1) * SC;
        box.el.innerHTML = frameHtml(G, gevelFrame(D), 0, 0, { attrs: `data-gevel="${gevelFrame(D)}"` })
          + frameHtml(M, D.meter, MX * SC, MY * SC, { attrs: `data-meter="${D.meter}"` })
          + (D.lit ? steadyGlowHtml(46, wx, 14 * SC, { opacity: 0.45, attrs: "data-lamp" }) : "");
      },
    });
  }
  if (!W.card || !propLive(W.gevel)) return;
  if (P.bed && !W.bedPlace) W.bedPlace = bedPlace(run, W, S, false);
  const place = W.bedPlace, frosty = P.action === "back", el = W.card;
  const showPots = place !== "swap" || !P.bed || frosty, bedHere = !!P.bed && (place !== "swap" || !frosty);
  const beside = (id, sp, f, at2) => run.decorate({
    id, zone: "centre-top", at: at2, w: sp.w, h: sp.h, inset: 14, sink: 2, follow: W.gevel, pick: (cards) => cards.filter((k) => k.el === el),
    grow: fadeIn, leave: fadeOut, data: { f }, draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { attrs: `data-${id}="${box.data.f}"` }); },
  });
  // in the pots' place: the one this plan needs, the other let go
  if (place === "swap" && !showPots && propLive(W.potten)) { DECOR.retire(W.potten); W.potten = null; }
  if (place === "swap" && !bedHere && propLive(W.bed)) { DECOR.retire(W.bed); W.bed = null; }
  if (showPots && !propLive(W.potten)) W.potten = beside("potten", S.potten, W.pots, W.at.right);
  if (!bedHere || propLive(W.bed)) return;
  if (place === "other") {
    const sp = S.bed;
    W.bed = run.decorate({
      id: "bed", zone: "centre-top", at: 0.5, w: sp.w, h: sp.h, inset: 14, sink: 2, pick: onCardEl(W.bedEl), grow: fadeIn, leave: fadeOut,
      data: { f: W.beds }, draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { attrs: `data-bed="${box.data.f}"` }); },
    });
  } else W.bed = beside("bed", S.bed, W.beds, place === "house" ? W.at.left : W.at.right);
}
// The state of the pots, the sill and the bed as a sequence starts: the
// first of a window from the plan; later ones carry on, unless the weather
// has moved them to another kind (bare, ready, covered).
const kind = (f) => (covered(f) ? 2 : f === PT.READY ? 1 : 0);
function carryOn(W, P) {
  if (!W.started) { W.started = true; W.pots = P.pots[0]; W.sill = P.sill[0]; W.beds = P.bed ? P.bed[0] : 0; return; }
  if (P.pots[0] === PT.HANG && W.pots === PT.BARE) W.pots = PT.HANG; // the heat wilts them again between windows
  else if (kind(W.pots) !== kind(P.pots[0]) && kind(W.pots) !== kind(P.pots[1])) W.pots = P.pots[0];
  else if (kind(W.pots) === 2 && kind(P.pots[0]) === 2) W.pots = P.pots[0];
  if (P.bed && P.action === "plant") W.beds = W.beds > 6 ? P.bed[0] : Math.max(W.beds, P.bed[0]);
  if (P.bed && P.action === "back") W.beds = P.bed[0];
  if (P.action === "plant") W.sill = 0; // the tray out at the bed
  else if (P.action !== "back") W.sill = 1;
}

// ---- the gardener
const WHO = { name: "tuinier" }; // data-sf-actor (the self-test finds it by this name)
const LOOK_FIT = { umbrella: [-8, -12], glow: 64, mouth: [5, 10] };
function gardener(C, X, f) {
  const { S, run, look } = X;
  const a = C.actor(S.tuinier, WHO.name, { speed: X.speed, cycle: X.cycle, dress: (el) => LOOKS.dress(run, el, look, { ...LOOK_FIT, strips: { snow: S.tuinierSnow, shades: S.tuinierShades } }) });
  a.pf = -1;
  carry(X, a, f);
  return a;
}
// What it carries: frame f of the "last" sprite at the hand, or nothing (f < 0).
function carry(X, a, f) {
  if (f < 0) { if (a.prop) a.prop.remove(); a.prop = null; a.pf = -1; return; }
  if (a.prop) setFrame(a.prop, X.S.last, f);
  else a.prop = wearFrame(a.el, X.S.last, LAST_AT[0] * SC, LAST_AT[1] * SC, "prop", f);
  a.pf = f;
}
const hold = (X, f, ms, d) => $(X.C.hold([[X.a, f, d != null ? d : X.a.d]], ms, 300));
// along the house's leg (one slip on ice, on a walk of 90 px or more)
const go = (X, x) => $(walkRoute(X.C, [X.L], X.m, 0, x, { slip: () => X.slip && !(X.slip = false) }));
const setG = (X, data) => propSet(X.run, propLive(X.W.gevel), data);
function setPots(X, f, fade) {
  X.W.pots = f;
  const d = propLive(X.W.potten);
  if (!d) return true;
  return fade ? fadeFrame(X.run, d, f, 900) : (propSet(X.run, d, f), true);
}
function setBed(X, f) { X.W.beds = f; propSet(X.run, propLive(X.W.bed), f); }
// the places on the house's leg, from where the boxes stand now
function places(X) {
  const g = firstBox(X.W.gevel), p = firstBox(propLive(X.W.potten)), dx = (v) => g.x + (v + 1) * SC;
  const pt = p ? p.x + p.w / 2 : null;
  return { door: dx(DOOR_X), meter: dx(MX + 1), win: dx(WIN_X), pots: pt, potsBox: p, out: pt != null ? Math.sign(pt - dx(DOOR_X)) || 1 : 1 };
}
async function outDoor(X) {
  const { C, a, L, Q } = X, d = Q.out;
  setG(X, { door: 1 });
  await $(C.wait(300));
  setG(X, { door: 2 });
  a.el.style.opacity = "0";
  C.place(a, onLeg(L, Q.door), L.y, d);
  C.pose(a, F.STAND, d);
  await $(throughDoor(C, a, onLeg(L, Q.door + d * 12), true, { d, step: 10, stand: F.STAND, ms: 420 }));
  setG(X, { door: 1 });
  await $(C.wait(250));
  setG(X, { door: 0 });
}
async function inDoor(X) {
  const { C, a, Q } = X, s = Math.sign(a.x - Q.door) || Q.out;
  await go(X, onLeg(X.L, Q.door + s * 12));
  setG(X, { door: 2 });
  await $(C.wait(300));
  await $(throughDoor(X.C, a, onLeg(X.L, Q.door), false, { stand: F.STAND, step: 10, ms: 420 }));
  setG(X, { door: 1 });
  await $(C.wait(250));
  setG(X, { door: 0 });
}
// to the thermometer, and a long look at it (from the step only: exceptional weather)
async function read(X, stay) {
  const { a, Q } = X, s = Math.sign(Q.meter - a.x) || Q.out;
  if (!stay) await go(X, onLeg(X.L, Q.meter - s * 12));
  await hold(X, F.READ, 1800, s);
  X.C.pose(a, F.STAND, s);
}
// to the pots' near side, facing them → false when there are none
async function toPots(X) {
  const { a, Q } = X;
  if (Q.pots == null) return false;
  const s = Math.sign(Q.pots - a.x) || Q.out;
  await go(X, onLeg(X.L, Q.pots - s * (Q.potsBox.w / 2 + 14)));
  X.C.pose(a, F.STAND, s);
  return true;
}
async function toWindow(X, frames, ms = 1500) {
  const { a, Q } = X, s = Math.sign(Q.win - a.x) || -Q.out;
  await go(X, onLeg(X.L, Q.win));
  await hold(X, frames, ms, -s);
}
const drops = (X, at, n = 4) => { const p = onActor(X.a, at); puff(X.run, p.x, p.y, { n, spread: 10, colour: "#7fb4e6", dy: 10, ms: 520 }); };
const ROSE = [(LAST_AT[0] + 12) * SC, (LAST_AT[1] + 11) * SC];
async function waterPots(X) {
  const { P, a } = X;
  if (!(await toPots(X))) return;
  for (let r = 0; r < P.rounds; r++) {
    for (let i = 0; i < P.pours; i++) {
      X.C.pose(a, F.POUR); carry(X, a, LS.TIPPED);
      drops(X, ROSE); X.run.later(350, () => !X.C.halted && drops(X, ROSE, 3));
      await $(X.C.wait(800));
    }
    X.C.pose(a, F.STAND); carry(X, a, LS.CAN);
    if (r === 0) setPots(X, P.pots[1]);
    await $(X.C.wait(500));
  }
}
async function palm(X) {
  const f = X.a.pf;
  carry(X, X.a, -1);
  await hold(X, F.POUR, 1300);
  carry(X, X.a, f);
}
async function sky(X) {
  const k = X.P.sky;
  if (!k) return;
  if (k === "warm") return hold(X, F.RUB, 1000);
  if (k === "palm") return palm(X);
  await hold(X, F.UP, 1000);
  if (k === "shrug") return hold(X, [F.STAND, F.BACK], 900);
  nod(X.run, X.a);
  return $(X.C.wait(500));
}
// The cover fetched from indoors, then spread over the pots (or laid folded beside them).
async function fetchCover(X, to) {
  await inDoor(X);
  await $(X.C.wait(900));
  carry(X, X.a, LS.BUNDLE);
  await outDoor(X);
  if (!(await toPots(X))) { carry(X, X.a, -1); setPots(X, to); return; }
  await hold(X, F.STOOP, 700);
  carry(X, X.a, -1);
  await setPots(X, to, true);
  await hold(X, F.STOOP, 600);
}

// ---- the scenes (X: the cast, the leg, the places, the plan)
const SCENES = {
  // the reading, then the answer: the cover spread, laid ready, a tuck, or the pots watered
  async watch(X) {
    const { P, W, a } = X;
    await outDoor(X);
    await read(X, P.step);
    if (P.step) { setPots(X, P.pots[1]); return inDoor(X); }
    if (P.action === "spread" && !covered(W.pots)) {
      await hold(X, F.RUB, 900);
      await fetchCover(X, P.pots[1]);
    } else if (P.action === "ready" && W.pots !== PT.READY) {
      await hold(X, F.UP, 1000);
      await fetchCover(X, PT.READY);
    } else if (P.frost === 2) {
      if (await toPots(X)) for (let i = 0; i < P.tucks; i++) { await hold(X, F.STOOP, 800); X.C.pose(a, F.STAND); await $(X.C.wait(300)); }
      setPots(X, P.pots[1]);
    } else if (P.frost === 1) {
      await hold(X, F.UP, 900);
      nod(X.run, a);
    } else {
      nod(X.run, a);
      await $(X.C.wait(500));
      if (P.water) await waterPots(X);
      else if (P.palm) await palm(X);
      setPots(X, P.pots[1]);
    }
    if (P.window) await toWindow(X, F.UP);
    return inDoor(X);
  },
  // dawn: rime on the cover and a corner lifted; the unused cover carried in; a leaf touched
  async rime(X) {
    const { P, W, a } = X;
    await outDoor(X);
    await read(X, P.step);
    if (P.step) { setPots(X, P.pots[1]); return inDoor(X); }
    if (await toPots(X)) {
      await hold(X, F.STOOP, 700);
      if (P.action === "peek") { setPots(X, PT.PEEK); await $(X.C.wait(1500)); setPots(X, P.pots[1]); }
      else await $(X.C.wait(500));
      X.C.pose(a, F.STAND);
      if (P.action === "peek") await hold(X, F.RUB, 900);
      else { nod(X.run, a); await $(X.C.wait(600)); }
      if (P.action === "fetch" && W.pots === PT.READY) { await hold(X, F.STOOP, 600); setPots(X, PT.BARE); carry(X, a, LS.BUNDLE); X.C.pose(a, F.STAND); }
    }
    setPots(X, P.pots[1]);
    return inDoor(X);
  },
  // by day: the pots watered, the thermometer, the tray waiting on the sill
  async tend(X) {
    const { P } = X;
    await outDoor(X);
    if (P.step) { await read(X, true); return inDoor(X); }
    if (P.water) await waterPots(X);
    else if (P.palm && (await toPots(X))) await palm(X);
    setPots(X, P.pots[1]);
    await read(X);
    if (P.window) await toWindow(X, P.frost === 2 ? [F.UP, F.STAND, F.BACK, F.STAND] : F.UP, P.frost === 2 ? 2000 : 1500);
    await sky(X);
    return inDoor(X);
  },
  // the day after: the seedlings set in the bed one by one, then the row watered; frost: the tray carried back in
  async plant(X) {
    const { P, W, a } = X;
    if (P.action === "back") {
      if (W.sill || P.step) carry(X, a, -1);
      await outDoor(X);
      await read(X, P.step);
      if (!P.step) await hold(X, [F.STAND, F.BACK], 1600);
      if (W.sill && P.window) await toWindow(X, F.UP);
      await inDoor(X);
      W.sill = 1; setG(X, { sill: 1 });
      return;
    }
    const top = P.bed[1], done = W.beds >= top;
    if (done || P.step) carry(X, a, done && P.water ? LS.CAN : -1);
    await outDoor(X);
    await read(X, P.step);
    if (P.step) return inDoor(X);
    nod(X.run, a);
    await sky(X);
    const B = await toBed(X);
    if (B) {
      if (!done) {
        for (let k = 0; k < P.seeds && W.beds < top; k++) {
          const sx = B.seed(W.beds), d = B.face(sx, 14);
          await B.go(sx - d * 14);
          X.C.pose(a, F.STAND, d);
          carry(X, a, -1);
          await hold(X, F.KNEEL, 600, d);
          puff(X.run, sx, B.L.y - 4, { n: 4, spread: 10, colour: "#7a5638", dy: -4, ms: 500 });
          setBed(X, W.beds + 1);
          await hold(X, F.KNEEL, 700, d);
          X.C.pose(a, F.STAND, d);
          carry(X, a, LS.TROWEL);
          await $(X.C.wait(300));
        }
      } else if (P.water) {
        for (let i = 0; i < 3; i++) {
          const sx = B.seed(i * 2 + 1), d = B.face(sx, 16);
          await B.go(sx - d * 16);
          X.C.pose(a, F.POUR, d); carry(X, a, LS.TIPPED);
          drops(X, ROSE); X.run.later(350, () => !X.C.halted && drops(X, ROSE, 3));
          await $(X.C.wait(900));
          X.C.pose(a, F.STAND, d); carry(X, a, LS.CAN);
        }
      } else if (P.palm) await palm(X);
      if (done && !X.phone) await hold(X, F.STAND, 1400, -1);
      await B.back();
    }
    return inDoor(X);
  },
};
// The way to the bed and back: along the house's leg when it stands there,
// else a hop to its card and back. → { L, seed(i) (its x), face(x, off) (the
// way to face something at x from off px before it on the leg: right, or
// left from beyond it when the near side is off the leg), go(x), back() } or null.
async function toBed(X) {
  const { C, a, L, W } = X, b = firstBox(propLive(W.bed));
  if (!b) return null;
  const seed = (i) => b.x + (SEED_X[Math.min(i, 5)] + 1) * SC, faceOn = (G) => (x, off) => (onLeg(G, x - off) === x - off ? 1 : -1);
  if (W.bedPlace !== "other") return { L, seed, face: faceOn(L), go: (x) => go(X, onLeg(L, x)), back: async () => true };
  const c = DECOR.forPass(X.run.owner).find((k) => k.el === b.card.el), cx = b.x + b.w / 2;
  if (!c) return null;
  const s = Math.sign(cx - a.x) || 1, B = cardLeg(c, s, 12);
  const end = s > 0 ? Math.max(L.x0, L.x1) : Math.min(L.x0, L.x1);
  await go(X, end);
  if (!(await legHop(C, a, B, 4))) throw STOP;
  const walkB = (x) => $(C.walk(a, B, onLeg(B, x)));
  return {
    L: B, seed, face: faceOn(B), go: walkB,
    back: async () => {
      await walkB(B.x0);
      const H = { c: L.c, x0: end, x1: end === L.x0 ? L.x1 : L.x0, y: L.y };
      if (!(await legHop(C, a, H, 4))) throw STOP;
      return true;
    },
  };
}

// No card to stand on: the gardener walks along the bottom of the screen
// with what the weather calls for; the scenery, if any, stands in its state.
function stroll(run, X0) {
  return castPass(run, { side: X0.side, legs: null }, async (C) => {
    const a = gardener(C, X0, X0.P.stroll);
    await C.stroll(a, X0.side, 11000);
  });
}

// ---- one sequence
async function show(run, ctx) {
  const S = sprites(), P = plan(ctx), look = LOOKS.of(ctx), W = run.ij || (run.ij = { seq: 0 });
  const side = W.seq++ % 2 ? -1 : 1, k = look.hurry ? LOOKS.HURRY : 1;
  const X0 = { run, S, P, W, look, side, speed: 48 * k, cycle: 520 / k, slip: !!look.slip, phone: innerWidth < 600 };
  if (!(await run.settle(1500))) return;
  carryOn(W, P);
  scenery(run, W, P, S, ctx.part === "after");
  const g = propLive(W.gevel);
  if (g) propSet(run, g, { lit: P.lit, snow: P.snow, meter: P.meter, sill: W.sill, door: 0 }, false);
  const on = g && propLeg(run, g, S.tuinier.h + (look.acc === "umbrella" ? 18 : 4));
  if (!on || !on.box) {
    // the scenery stands as the weather leaves it; the gardener strolls below
    setPots({ run, W }, P.pots[1]);
    if (P.bed) setBed({ run, W }, P.action === "plant" ? P.bed[1] : P.bed[0]);
    if (g) propSet(run, g, { sill: P.sill[1] }, false);
    await stroll(run, X0);
    return run.sleep(1200);
  }
  propSet(run, propLive(W.potten), W.pots, false);
  propSet(run, propLive(W.bed), W.beds, false);
  const L = on.leg;
  try {
    await castPass(run, { side, legs: [L], stand: F.STAND, speed: X0.speed, cycle: X0.cycle, halt: (C) => C.actors.forEach((a) => C.pose(a, F.STAND)) }, async (C) => {
      const X = { ...X0, C, L, Q: null };
      X.Q = places(X);
      X.a = gardener(C, X, P.carry);
      X.m = { a: X.a, g: 0 };
      await SCENES[P.scene](X);
    });
  } finally {
    if (!run.dead) setG({ run, W }, { door: 0 });
  }
  await run.sleep(1200);
}

defineSeason({
  id: "ijsheiligen-nl",
  name: "IJsheiligen",
  since: "0.3.1",
  cultures: ["netherlands"],
  date: DATE.fixed(5, 11, 5, 14),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 1 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dusk" },
    actor: { name: "the gardener", select: '[data-sf-actor="tuinier"]' },
    decor: { name: "the back of the house", id: "ijs-gevel", min: 1 },
  },
  internals: {
    ART, IJ_PAL, sprites, TUINIER, F, LAST, LS, GEVEL, gevelFrame, METER, METER_TOP, ICE_ROW, POTS, PT, BED, BD, SEED_X, traySeeds,
    DAY_SCENES, AFTER_SCENES, BED_SPAN, SCENES, frostOf, plan, layout, covered,
  },
});
} // end of the show's own code
}

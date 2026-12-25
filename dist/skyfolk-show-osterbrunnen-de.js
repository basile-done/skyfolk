// Skyfolk 0.3.3, show file "osterbrunnen-de": built from src/seasons/osterbrunnen-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "osterbrunnen-de";
export const helpers = ["eggs","props","route","wind"];
export default function (K) {
"use strict";
const { $, CSS, DATE, DECOR, LOOKS, PAL, blank, cast, castPass, cell, defineSeason, eggSpots, firstBox, fr, frameHtml, grid, hl, lazyArt, line, onCardEl, onLeg, out, ownCard, pickCard, propLeg, propLive, propSet, px, routeStepOut, safe, setFrame, settleIn, shadesAt, shadesOn, snowTop, stretchLeg, sway, tint, westernEaster, windOf } = K;
{ // the show's own code
// osterbrunnen-de: Easter wells (Good Friday to the Sunday after Easter; the dressed well stands all window, its crown of green arches hung with painted eggs over running water, and a short visit plays: a couple, a family, a lone visitor on their own, or two neighbours, by the day; the keeper looks after it, tidying on Saturday and coming by with a lantern at night)
//
// The well is a decoration that stands dressed from the first frame to the
// last: four green arches with daylight between them, egg strings along every
// arch and round the ring at the crown's foot, water running from a spout
// into the basin. The keeper is invented (a plain villager in everyday
// clothes); who visits on a given day, and all weather behaviour, are the
// show's own. Good Friday stays quiet: the keeper and the water only.

const OB_PAL = {
  ...PAL,
  G: "#35703a", // garland green
  D: "#1f4d2a", // garland green, wet
  L: "#8fce7a", // pale fresh tips on the crown
  z: "#8b9299", // basin stone, shade
  Z: "#c4c9cc", // basin stone, light
  i: "#3a3f44", // the iron spout, the keeper's cap
  t: "#2a7f7a", // teal (the keeper's jacket)
  p: "#8a5a44", // plum-brown (a visitor's coat)
  O: "#e07a2e", // orange egg
  m: "#d94f8e", // pink egg
};
const LOOK_DRY = 0, LOOK_WET = 1, LOOK_SNOW = 2;
const EGG_COLS = ["r", "y", "u", "m", "O"];

// An egg on grid g, 4 by 5 px, centred near (cx, cy): narrower at the top,
// fuller below, with a pale highlight (0), a pale band (1), or a pale dot (2).
function eggStamp(g, cx, cy, ch, pat) {
  const rows = [".cc.", "cccc", "cccc", "cccc", "cccc"];
  rows.forEach((row, dy) => {
    for (let k = 0; k < 4; k++) if (row[k] === "c") px(g, cx - 2 + k, cy - 2 + dy, ch);
  });
  if (pat === 1) hl(g, cx - 2, cx + 1, cy, "n");
  else if (pat === 2) px(g, cx, cy, "n");
  else px(g, cx - 2, cy - 1, "n");
}

// ---- the well: crown of arches (52 x 34) over a basin (52 x 12). Three
// looks (dry, wet, snow) by two water frames each (glints and the stream
// shift). The hanging egg strings are separate pictures that sway.
const WELL_W = 52, CROWN_H = 34, BASIN_H = 12, CX = 26;
const ARCH_BANDS = [[23, 30], [18, 28], [13, 26], [8, 24]];
const RING_Y = 31;
function crownFrame(kind, alt) {
  const g = grid(WELL_W, CROWN_H), green = kind === LOOK_WET ? "D" : "G";
  let egg = 0;
  // No egg covers the spout post, its lip or the falling stream.
  const clearsSpout = (cx, cy) => {
    for (let x = cx - 2; x <= cx + 1; x++) for (let y = cy - 2; y <= cy + 2; y++) {
      if (y === 24 && x >= CX - 4 && x <= CX + 3) return false;
      if ((x === CX - 2 || x === CX + 1) && y >= 24 && y <= 31) return false;
      if (x >= CX - 1 && x <= CX + 1 && y >= 25 && y <= 33) return false;
    }
    return true;
  };
  const eggSpots = [];
  ARCH_BANDS.forEach(([rx, ry], bi) => {
    const steps = Math.round(rx * 2.4), pts = [];
    for (let i = 0; i <= steps; i++) {
      const a = Math.PI - (i / steps) * Math.PI;
      pts.push([Math.round(CX + rx * Math.cos(a)), Math.round(RING_Y - ry * Math.sin(a))]);
    }
    const dot = (x, y) => {
      px(g, x, y, green); px(g, x + 1, y, green); px(g, x, y + 1, green); px(g, x + 1, y + 1, green);
      if (bi === 0 && y <= 8 && x > CX - 12 && x < CX + 12) px(g, x, y, kind === LOOK_SNOW ? "n" : "L");
      if (kind === LOOK_WET && (x + y) % 11 === 0) px(g, x + 1, y + 2, "v");
    };
    // The garland is drawn point to point, so no arch has a gap in it.
    pts.forEach(([x, y], i) => {
      dot(x, y);
      const p = pts[i - 1];
      if (p) {
        const n = Math.max(Math.abs(x - p[0]), Math.abs(y - p[1]));
        for (let s = 1; s < n; s++) dot(Math.round(p[0] + ((x - p[0]) * s) / n), Math.round(p[1] + ((y - p[1]) * s) / n));
      }
    });
    // Eggs strung along every arch, clear of the feet and of the centre top.
    const stride = bi === ARCH_BANDS.length - 1 ? 4 : Math.max(6, Math.round(steps / 4));
    pts.forEach(([x, y], i) => {
      if (i % stride === 2 && y < RING_Y - 4 && !(Math.abs(x - CX) <= 4 && y < 9)) {
        const ox = x + (x < CX - 3 ? -2 : x > CX + 3 ? 2 : 0), oy = y + 1 + (Math.abs(x - CX) <= 3 ? -2 : 0);
        eggSpots.push([ox, oy]);
      }
    });
  });
  // The ring at the foot of the crown, with eggs round it (clear of the spout).
  hl(g, 2, 49, RING_Y, green); hl(g, 2, 49, RING_Y + 1, green);
  if (kind === LOOK_SNOW) hl(g, 3, 48, RING_Y - 1, "n");
  for (const x of [4, 11, 18, 32, 39, 46]) eggSpots.push([x, RING_Y]);
  // Eggs last, sitting proud of the garland, each clear of the others.
  const placedEggs = [];
  for (const [x, y] of eggSpots) {
    if (!clearsSpout(x, y)) continue;
    if (placedEggs.some(([px2, py2]) => Math.abs(px2 - x) < 5 && Math.abs(py2 - y) < 6)) continue;
    placedEggs.push([x, y]);
    eggStamp(g, x, y, EGG_COLS[egg % EGG_COLS.length], egg % 3); egg++;
  }
  // The spout over the ring: iron post and lip, then the stream down to the
  // water, so neither the green row nor an egg cuts it.
  for (let y = 24; y <= RING_Y; y++) { px(g, CX - 2, y, "i"); px(g, CX + 1, y, "i"); }
  hl(g, CX - 4, CX + 3, 24, "i");
  const sw = kind === LOOK_WET ? [CX - 1, CX, CX + 1] : [CX - 1, CX];
  for (let y = 25; y < CROWN_H; y++) for (const x of sw) px(g, x, y, (y + alt) % 4 ? "g" : "n");
  return out(g);
}
function basinFrame(kind, alt) {
  const g = grid(WELL_W, BASIN_H), stone = kind === LOOK_WET ? "z" : "Z", shade = kind === LOOK_WET ? "i" : "z";
  // Rim, water band with moving glints, stone front tapering down.
  hl(g, 4, 47, 2, kind === LOOK_SNOW ? "n" : stone);
  hl(g, 4, 47, 3, shade);
  hl(g, 6, 45, 4, "g");
  for (const gx of (alt ? [17, 31, 43] : [11, 25, 37])) { px(g, gx, 4, "n"); px(g, gx + 1, 4, "n"); }
  for (let y = 5; y < BASIN_H; y++) {
    const inset = y < 8 ? 5 : y < 11 ? 6 : 8;
    hl(g, inset, 51 - inset, y, y === 5 ? stone : shade);
    for (let x = inset + 6; x < 51 - inset; x += 9) px(g, x, y, y === 5 ? shade : stone);
  }
  if (kind === LOOK_WET) for (const x of [10, 19, 30, 41]) { px(g, x, 6, "v"); px(g, x, 7, "v"); }
  // The stream over the rim, down into the water (rows 0-4 local).
  const sw = kind === LOOK_WET ? [CX - 1, CX, CX + 1] : [CX - 1, CX];
  for (let y = 0; y <= 4; y++) for (const x of sw) px(g, x, y, (y + alt) % 4 ? "g" : "n");
  return out(g);
}
const CROWN = [0, 1, 2].flatMap((k) => [crownFrame(k, 0), crownFrame(k, 1)]);
const BASIN = [0, 1, 2].flatMap((k) => [basinFrame(k, 0), basinFrame(k, 1)]);
// Hanging strings (5 x 19): a knot, a line, three eggs with even gaps.
// Loose garland tails (5 x 9): a sprig, a short line, one egg. Each takes
// the crown's look: wet green with a bead in rain, a white top in snow.
function stringFrame(cols, kind) {
  const g = grid(5, 19), green = kind === LOOK_WET ? "D" : "G";
  for (let y = 0; y < 19; y++) {
    if (y < 2) { px(g, 1, y, green); px(g, 2, y, green); px(g, 3, y, green); }
    else px(g, 2, y, "k");
  }
  if (kind === LOOK_SNOW) hl(g, 1, 3, 0, "n");
  if (kind === LOOK_WET) px(g, 3, 1, "v");
  let e = 0;
  for (const cy of [4, 10, 16]) eggStamp(g, 2, cy, cols[e++ % cols.length], (e - 1) % 3);
  return out(g);
}
function tailFrame(ch, pat, kind) {
  const g = grid(5, 9), green = kind === LOOK_WET ? "D" : "G";
  for (let y = 0; y < 3; y++) px(g, 2, y, green);
  px(g, 1, 0, green); px(g, 3, 0, green);
  if (kind === LOOK_SNOW) hl(g, 1, 3, 0, "n");
  if (kind === LOOK_WET) px(g, 2, 1, "v");
  px(g, 2, 3, "k");
  eggStamp(g, 2, 6, ch, pat);
  return out(g);
}
const STRING_A = [0, 1, 2].map((k) => stringFrame(["r", "y", "u"], k)), STRING_B = [0, 1, 2].map((k) => stringFrame(["O", "m", "r"], k));
const TAIL_A = [0, 1, 2].map((k) => tailFrame("y", 1, k)), TAIL_B = [0, 1, 2].map((k) => tailFrame("m", 2, k));

// ---- people: adults 14 x 18 facing right, each with a head of their own
// (all turned towards the well they face), tinted per person. Capitals are
// what changes: H hair or cap, J coat, P trousers, W shirt. Frames: walk
// 0-3, jump 4, slip 5, stand 6, reach 7, look up 8, bend 9. The child
// (11 x 14) points instead of looking up (its frame 7).
const TORSO_MEN = [
  "..JJWWWWJJ....", ".JJJJJJJJJJ...", ".sJJJJJJJJs...", ".sJJJJJJJJs...", "..JJJJJJJJ....", "..JJJJJJJJ....",
  "..PPPPPPPP....", "..PPPP..PP....", "..PPPP..PP....", "..PPPP..PP....",
];
const KE_UP = [
  ".....HHHH.....", "..HHHHHHHHHHH.", "..HHHssssssH..", "..HHsssskss...", "..HHssssssss..", "....ssss......",
  ...TORSO_MEN,
];
const MA_UP = [
  ".....HHHHH....", "...HHHHHHHH...", "...Hsssssss...", "...Hsssskss...", "...HsssssHHs..", "....ssHHHH....",
  ...TORSO_MEN,
];
const WO_UP = [
  "....HHHHHH....", "...HHHHHHHH...", "..HHssssssHH..", "..HHsssskssH..", "..HHssssssss..", "..HHHssss.....",
  "..JJWWWWJJ....", ".JJJJJJJJJJ...", ".sJJJJJJJJs...",
  "..JJJJJJJJJJ..", ".JJJJJJJJJJJJ.", ".JJJJJJJJJJJJ.", ".JJJJJJJJJJJJ.", "..JJJJJJJJJJ..",
  "..PPPP..PP....", "..PPPP..PP....",
];
const ADULT_LEGS = [
  ["..PP......PP..", ".kkk......kkk."], ["....PPPP......", "....kkkk......"], ["...PP....PP...", "..kkk....kkk.."], ["....PPPP......", "....kkkk......"],
  ["..PP......PP..", "..kk......kk.."], [".PP........PP.", "kk..........kk"], ["...PP....PP...", "...kk....kk..."],
];
const ARM_WIDE = "s.JJJJJJJJJJ.s", ARM_UP6 = "..JJJJJJJ..s..", ARM_UP7 = ".JJJJJJJJJss..";
const adultSet = (up, pose) => [
  [...fr(up, {}), ...ADULT_LEGS[0]], [...fr(up, {}), ...ADULT_LEGS[1]], [...fr(up, {}), ...ADULT_LEGS[2]], [...fr(up, {}), ...ADULT_LEGS[3]],
  [...fr(up, { 0: `${up[0].slice(0, 13)}s`, 7: ARM_WIDE, 8: ARM_WIDE }), ...ADULT_LEGS[4]],
  [...fr(up, { 8: ARM_WIDE, 9: ARM_WIDE }), ...ADULT_LEGS[5]],
  [...fr(up, {}), ...ADULT_LEGS[6]],
  [...fr(up, pose.reach), ...ADULT_LEGS[6]],
  [...fr(up, pose.look), ...ADULT_LEGS[6]],
  [...fr(up, pose.bend), ...ADULT_LEGS[6]],
];
const ADULT_SETS = {
  keeper: adultSet(KE_UP, {
    reach: { 3: "..HHsssskss..s", 4: "..HHsssssssss.", 5: "....ssss....s.", 6: ARM_UP6, 7: ARM_UP7 },
    look: { 2: "..HHHssskssH..", 3: "..HHsssssss..s", 4: "..HHsssssssss.", 5: "....ssss....s.", 6: ARM_UP6, 7: ARM_UP7 },
    bend: { 3: "...HHsssskss..", 4: "...HHssssssss.", 5: "....ssssss....", 9: ".sJJJJJJJJ..s.", 10: "..JJJJJJJJ..s.", 11: "..JJJJJJJJ..s." },
  }),
  visitorA: adultSet(WO_UP, {
    reach: { 3: "..HHsssskssH.s", 4: "..HHsssssssss.", 5: "..HHHsss....s.", 6: ARM_UP6, 7: ARM_UP7 },
    look: { 2: "..HHssskssHH..", 3: "..HHsssssssHs.", 4: "..HHsssssssss.", 5: "..HHHsss....s.", 6: ARM_UP6, 7: ARM_UP7 },
    bend: { 3: "...HHsssskssH.", 4: "...HHssssssss.", 5: "..HHHssssss...", 9: "..JJJJJJJJ..s.", 10: ".JJJJJJJJJ..s.", 11: ".JJJJJJJJJ..s." },
  }),
  visitorB: adultSet(MA_UP, {
    reach: { 3: "...Hsssskss..s", 4: "...HsssssHHss.", 5: "....ssHHHH..s.", 6: ARM_UP6, 7: ARM_UP7 },
    look: { 2: "...Hsssksss...", 3: "...Hsssssss..s", 4: "...HsssssHHss.", 5: "....ssHHHH..s.", 6: ARM_UP6, 7: ARM_UP7 },
    bend: { 3: "....Hsssskss..", 4: "....HsssssHHs.", 5: ".....ssHHHH...", 9: ".sJJJJJJJJ..s.", 10: "..JJJJJJJJ..s.", 11: "..JJJJJJJJ..s." },
  }),
};
const ADULT = ADULT_SETS.keeper;
const PEOPLE = {
  keeper: { H: "i", J: "t", P: "k", W: "w" },
  visitorA: { H: "r", J: "u", P: "a", W: "w" },
  visitorB: { H: "k", J: "p", P: "b", W: "w" },
};
const person = (who) => tint(ADULT_SETS[who], PEOPLE[who], "s");
const KID_UP = [
  "....HHH....", "HHHHHHHH...", "..HHssss...", "..HHsskss..", "..HHsssss..", "...ssss....",
  "..JJJJJJ...", ".JJJJJJJJ..", ".sJJJJJJ..s", "...JJJJ....", "..PPPPPP...",
];
const KID_LEGS = [
  ["...PP..PP..", "..PP....PP.", ".kkk....kkk"], ["....PPPP...", "....PPPP...", "....kkkk..."],
  ["....PP..PP.", "...PP....PP", "..kkk....kk"], ["....PPPP...", "....PPPP...", "....kkkk..."],
  ["..PP....PP.", ".PP......PP", ".kk......kk"], [".PP......PP", "PP......PP.", "kk.......kk"],
];
const kidFrame = (f, up = KID_UP) => [...fr(up, f === 4 ? { 7: "sJJJJJJJJ.s", 8: "sJJJJJJJJ.." } : f === 5 ? { 7: "sJJJJJJJJ.s", 8: "sJJJJJJJJ.." } : {}), ...KID_LEGS[f]];
const KID = [
  kidFrame(0), kidFrame(1), kidFrame(2), kidFrame(3), kidFrame(4), kidFrame(5),
  kidFrame(1, KID_UP),
  kidFrame(1, fr(KID_UP, { 3: "..HHssksss.", 4: "..HHssssss.", 5: "...ssss..s.", 6: "..JJJJJJss.", 7: ".JJJJJJJ..s", 8: ".sJJJJJJ..." })),
];
const CHILD = tint(KID, { H: "u", J: "y", P: "u", W: "w" }, "s");
// A lantern (5 x 7): a loop, a warm glass, a base.
const LANTERN = [".aaa.", ".aya.", "aynya", "ayyya", ".aaa.", "..a..", "....."];
const snowOf = (frames) => snowTop(frames, { rel: true });
// Sunglasses on every frame, at that frame's eyes (profile faces included).
const shadesOf = (frames) => shadesOn(frames, shadesAt([], true));
const ART = {
  crown: { frames: CROWN, pal: OB_PAL }, basin: { frames: BASIN, pal: OB_PAL },
  stringA: { frames: STRING_A, pal: OB_PAL, ring: false }, stringB: { frames: STRING_B, pal: OB_PAL, ring: false },
  tailA: { frames: TAIL_A, pal: OB_PAL, ring: false }, tailB: { frames: TAIL_B, pal: OB_PAL, ring: false },
  keeper: { frames: person("keeper"), pal: OB_PAL }, visitorA: { frames: person("visitorA"), pal: OB_PAL }, visitorB: { frames: person("visitorB"), pal: OB_PAL },
  child: { frames: CHILD, pal: OB_PAL }, lantern: { frames: [LANTERN], pal: OB_PAL, ring: false },
  keeperSnow: { frames: snowOf(person("keeper")), pal: OB_PAL, ring: false }, visitorASnow: { frames: snowOf(person("visitorA")), pal: OB_PAL, ring: false },
  visitorBSnow: { frames: snowOf(person("visitorB")), pal: OB_PAL, ring: false }, childSnow: { frames: snowOf(CHILD), pal: OB_PAL, ring: false },
  keeperShades: { frames: shadesOf(person("keeper")), pal: OB_PAL, ring: false },
  visitorAShades: { frames: shadesOf(person("visitorA")), pal: OB_PAL, ring: false },
  visitorBShades: { frames: shadesOf(person("visitorB")), pal: OB_PAL, ring: false },
  childShades: { frames: shadesOf(CHILD), pal: OB_PAL, ring: false },
};
const sprites = lazyArt(ART);
// Hands and mouths, in px on the outlined grid, facing right.
const UMBRELLA_AT = { keeper: [8, -16], visitorA: [8, -16], visitorB: [8, -16], child: [4, -13] };
const LANTERN_AT = [24, 18], MOUTH_AT = { keeper: [5, 9], visitorA: [5, 9], visitorB: [5, 9], child: [4, 8] };
const FRAME_STAND = 6, FRAME_REACH = 7, FRAME_LOOK = 8, FRAME_BEND = 9, FRAME_POINT = 7;
// ---- pure choices (the unit tests check them)
function weatherOf(ctx) {
  return {
    wind: windOf(ctx),
    look: ctx.family === "snow" ? LOOK_SNOW : (ctx.family === "rain" || ctx.family === "storm") ? LOOK_WET : LOOK_DRY,
  };
}
// The visit of the day, by the day's number: afterglow days cycle a couple,
// a family, a lone visitor and two neighbours; Easter Sunday is the family.
// All are the show's own.
const AFTER_VISITS = ["couple", "family", "solo", "neighbours"];
function visitOf(ctx) {
  if (ctx.part === "day") return "family";
  const from = Math.max(1, ctx.daysFromDay ?? (ctx.dayIndex || 0) + 1);
  return AFTER_VISITS[(from - 1) % 4];
}
function plan(ctx) {
  const c = cell(ctx);
  const base = { child: false, visit: "none", keeper: "visit" };
  if (c === 0 || c === 5) return { ...base, scene: "lantern", keeper: "lantern" };
  if (ctx.part === "lead" && (ctx.dayIndex || 0) === 0) return { ...base, scene: "quiet", keeper: "alone" };
  if (ctx.part === "lead") {
    return (c === 2 || c === 3)
      ? { ...base, scene: "tidyvisit", visit: "single", keeper: "tidy" }
      : { ...base, scene: "tidy", keeper: "tidy" };
  }
  const v = visitOf(ctx);
  return { ...base, scene: v, visit: v, child: v === "family" && (c === 2 || c === 3) };
}
// Stand points beside the well, from its real box and the whole card leg.
// Centres on a side step out from the box every SLOT px; a side is used only
// while its slots fit on the leg, and whoever has no room is left out (null).
// Every slot faces the well (dir is -side: left of the well faces right).
const STAND_OFF = 26, SLOT = 34;
const HALF = { keeper: 17, visitorA: 17, visitorB: 17, child: 14 };
const VISITORS_OF = { single: ["visitorA"], couple: ["visitorA", "visitorB"], family: ["visitorA", "visitorB", "child"], solo: ["visitorA"], neighbours: ["visitorA", "visitorB"] };
function sideSlots(box, leg, sgn, kinds) {
  const got = [], edge = sgn < 0 ? box.x - STAND_OFF : box.x + box.w + STAND_OFF;
  kinds.forEach((kind, i) => {
    const x = edge + sgn * i * SLOT, h = HALF[kind] || 17;
    if (x - h >= leg.x0 && x + h <= leg.x1) got.push({ kind, x, dir: -sgn, side: sgn });
  });
  return got;
}
const depthOf = (box, slot) => Math.max(0, Math.round(Math.abs(slot.x - (slot.side < 0 ? box.x - STAND_OFF : box.x + box.w + STAND_OFF)) / SLOT));
function layoutNeighbours(box, leg) {
  const one = (sgn, kind) => sideSlots(box, leg, sgn, [kind])[0] || null;
  const aL = one(-1, "visitorA"), bR = one(1, "visitorB");
  if (aL && bR) {
    const behind = (sgn, kind) => { const s = sideSlots(box, leg, sgn, [kind, "keeper"]); return s.length > 1 ? s[1] : null; };
    return { keeper: behind(-1, "visitorA") || behind(1, "visitorB"), visitors: [aL, bR] };
  }
  // The well at a card's end: both neighbours stand on the side with room.
  for (const sgn of [-1, 1]) {
    const s = sideSlots(box, leg, sgn, ["visitorA", "visitorB"]);
    if (s.length < 2) continue;
    const k = sideSlots(box, leg, sgn, ["visitorA", "visitorB", "keeper"]);
    return { keeper: k.length > 2 ? k[2] : null, visitors: s };
  }
  return { keeper: null, visitors: [] };
}
function layout(box, leg, p, pref) {
  if (p.visit === "none") {
    const only = (sgn) => { const s = sideSlots(box, leg, sgn, ["keeper"]); return s.length ? { keeper: s[0], visitors: [] } : null; };
    return only(pref) || only(-pref) || { keeper: null, visitors: [] };
  }
  if (p.visit === "neighbours") return layoutNeighbours(box, leg);
  const want = (VISITORS_OF[p.visit] || []).filter((k) => p.child || k !== "child");
  const centres = (sgn) => {
    const edge = sgn < 0 ? box.x - STAND_OFF : box.x + box.w + STAND_OFF, a = [];
    for (let i = 0; i < 4; i++) { const x = edge + sgn * i * SLOT; if (x - 17 >= leg.x0 && x + 17 <= leg.x1) a.push(x); }
    return a;
  };
  const bySide = { [-1]: centres(-1), 1: centres(1) }, opp = -pref;
  const slotAt = (sgn, i, kind) => {
    const x = bySide[sgn][i];
    if (x == null) return null;
    const h = HALF[kind] || 17;
    return x - h >= leg.x0 && x + h <= leg.x1 ? { kind, x, dir: -sgn, side: sgn } : null;
  };
  // The keeper takes the inner place opposite the visitors when it fits,
  // else the inner place on their side; the visitors fill their side from
  // the well outwards, then the places behind the keeper on the far side.
  let keeper = slotAt(opp, 0, "keeper"), usedPref = 0, usedOpp = 0;
  if (keeper) usedOpp = 1; else { keeper = slotAt(pref, 0, "keeper"); if (keeper) usedPref = 1; }
  const visitors = [];
  for (const kind of want) {
    let s = slotAt(pref, usedPref, kind);
    if (s) usedPref++; else { s = slotAt(opp, usedOpp, kind); if (s) usedOpp++; }
    if (s) visitors.push(s);
  }
  return { keeper, visitors };
}
// The lone visitor's second look, from the far side given the keeper's final
// place there: behind him when he stands on that side (never through him),
// at the inner place when he does not. Null visitor: no room on the far
// side; the caller then steps him back for a second look from his own
// side, unless the step itself would be invisible (see cardScene).
function layoutFar(box, leg, fromSide, keeperPos) {
  const sgn = -fromSide;
  const slot = (i) => { const s = sideSlots(box, leg, sgn, ["visitorA", "visitorB", "keeper"])[i]; return s ? { ...s, kind: "visitorA" } : null; };
  if (keeperPos && keeperPos.side === sgn) return { visitor: slot((keeperPos.depth || 0) + 1), side: sgn };
  return { visitor: slot(0), side: sgn };
}

// ---- the well standing on its card
const WELL_PX_W = (WELL_W + 2) * 2, BASIN_PX_H = (BASIN_H + 2) * 2;
const BASIN_AT_Y = (32 + 1) * 2 - 2, WELL_PX_H = BASIN_AT_Y + BASIN_PX_H;
// Where the swaying strings and tails hang in the well's box (CSS px).
// The right string stands far enough right that its lowest egg, swung a
// storm's 12 degrees about its top, still clears the spout post and lip.
const SWAY_SPECS = [
  { key: "stringA", x: 34, y: 24, cls: "well-string", k: 1 },
  { key: "stringB", x: 70, y: 24, cls: "well-string", k: 1 },
  { key: "tailA", x: 10, y: 64, cls: "well-tail", k: 1.25 },
  { key: "tailB", x: 86, y: 64, cls: "well-tail", k: 1.25 },
];
// Sway an element at the core's wind level without a jump on a redraw: the
// element (and its animation) survives redraws, and a change of wind level
// restarts the sway at the same point of its swing. The old animation's
// own currentTime (less its delay) gives that point: getComputedTiming()
// carries no currentTime.
function restSway(el, wind, o, seed) {
  const prev = el._swayAnim;
  let frac = (seed * 0.37) % 1;
  if (prev && prev.effect && prev.playState !== "idle") {
    const ct = prev.effect.getComputedTiming(), dur = ct.duration || 1000;
    if (prev.currentTime != null && dur > 0) {
      const local = prev.currentTime - (ct.delay || 0);
      frac = (((local % (2 * dur)) + 2 * dur) % (2 * dur)) / (2 * dur);
    }
    prev.cancel();
  }
  const a = sway(el, wind, o), t = a.effect.getTiming();
  if (t.duration > 0 && a.playState !== "idle") {
    // A negative currentTime (small phase, long negative delay) is left
    // unapplied until it climbs back to 0, so carry the phase a whole
    // swing cycle (2 durations, alternate) later instead: same angle.
    let ct = frac * 2 * t.duration + (t.delay || 0);
    while (ct < 0) ct += 2 * t.duration;
    a.currentTime = ct;
  }
  el._swayAnim = a;
}
function wellFor(run, ctx, st) {
  const live = propLive(st.well);
  if (live) {
    const lk = weatherOf(ctx).look;
    if (lk !== st.look) { st.look = lk; propSet(run, live, { look: lk }, false); }
    return live;
  }
  const cards = DECOR.forDecor(run.owner);
  if (!cards.length) return null;
  const spot = { w: WELL_PX_W, up: WELL_PX_H };
  // A card wide enough for people on both sides first; on such a card the
  // well stands near the middle instead of sliding to a blank corner.
  const c = pickCard(cards, WELL_PX_W + 220, { room: WELL_PX_H, tall: WELL_PX_H, own: ownCard(run), spot })
    || pickCard(cards, WELL_PX_W + 90, { room: WELL_PX_H, tall: WELL_PX_H, own: ownCard(run), spot });
  if (!c) return null;
  st.look = weatherOf(ctx).look;
  st.well = run.decorate({
    id: "easter-well", zone: "centre-top", at: 0.5, w: WELL_PX_W, h: WELL_PX_H, inset: 12, sink: 3,
    slide: c.width < WELL_PX_W + 220,
    data: { el: c.el, look: st.look },
    pick: onCardEl(c.el),
    draw(box) {
      const lk = box.data.look ?? LOOK_DRY, base = lk * 2, SS = sprites();
      box.el.innerHTML = frameHtml(SS.crown, base, 0, 0, { cls: "well-crown", foot: true }) + frameHtml(SS.basin, base, 0, BASIN_AT_Y, { cls: "well-basin" });
      const imgs = box.el.querySelectorAll("img");
      run.loop(imgs[0], SS.crown.w, 560, 2, base);
      run.loop(imgs[1], SS.basin.w, 560, 2, base);
      // The hanging strings and garland tails sway about their tops; the
      // arches stand still. Their elements survive a redraw (see restSway)
      // and take the crown's look with it.
      if (!st.swayEls) {
        const mkEl = (html) => { const t = document.createElement("div"); t.innerHTML = html; return t.firstElementChild; };
        st.swayEls = SWAY_SPECS.map(({ key, x, y, cls }) => mkEl(frameHtml(SS[key], lk, x, y, { cls })));
      } else {
        st.swayEls.forEach((el, i) => setFrame(el, SS[SWAY_SPECS[i].key], lk));
      }
      for (const el of st.swayEls) box.el.appendChild(el);
      const wind = windOf(box.ctx || run.ctx());
      st.swayEls.forEach((el, i) => restSway(el, wind, { origin: "50% 0%", k: SWAY_SPECS[i].k }, i + 1));
    },
    grow: (box) => settleIn(run, box, { ms: 800 }),
  });
  return propLive(st.well) ? st.well : null;
}
// A change of weather while the page is open redraws the well at once, with
// no dip: the look is set on the standing decoration, nothing else moves.
function watchWell(run, st) {
  if (st.watching || !st.well) return;
  st.watching = true;
  const tick = () => {
    if (run.dead) return;
    const d = propLive(st.well);
    if (d) {
      const lk = weatherOf(run.ctx()).look;
      if (lk !== st.look) { st.look = lk; propSet(run, d, { look: lk }, false); }
    }
    run.later(2000, tick);
  };
  run.later(2000, tick);
}
async function obBox(C, d) {
  for (let i = 0; i < 10; i++) { const b = propLive(d) && firstBox(d); if (b) return b; if (!(await C.wait(60))) return null; }
  return null;
}
function dressActor(run, el, look, kind, S, lantern) {
  LOOKS.dress(run, el, look, { umbrella: UMBRELLA_AT[kind], strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] }, glow: 90, mouth: MOUTH_AT[kind] });
  if (lantern) run.wear(el, S.lantern, LANTERN_AT[0], LANTERN_AT[1], "lantern");
}
const NAME_OF = { keeper: "keeper", visitorA: "visitor", visitorB: "visitor2", child: "child" };
// ---- the visits on the well's card
async function cardScene(run, ctx, P, side, well, seq) {
  const pl = propLive(well) && propLeg(run, well, 42);
  if (!pl || !pl.box) return strollScene(run, ctx, P, side);
  const L = { c: pl.leg.c, x0: Math.min(pl.leg.x0, pl.leg.x1), x1: Math.max(pl.leg.x0, pl.leg.x1), y: pl.leg.y };
  stretchLeg(L, L.x0 - 2000, L.x1 + 2000, 10); // the whole card, 10 px in from its ends
  const look = LOOKS.of(ctx), S = sprites(), pref = side > 0 ? -1 : 1;
  let fellBack = false;
  const ok = await castPass(run, { side, legs: [L], stand: FRAME_STAND, speed: look.hurry ? 105 : 70, cycle: look.hurry ? 320 : 480 }, async (C) => {
    const b = await obBox(C, well);
    if (!b) return false;
    const box = { x: b.x, w: b.w }, Q = { C, L };
    const lay = layout(box, L, P, pref);
    // No keeper, or an adult visitor with no place beside the well: the
    // whole visit walks along the bottom edge instead of dropping somebody.
    const wantAdults = (VISITORS_OF[P.visit] || []).filter((k) => k !== "child").length;
    if (!lay.keeper || lay.visitors.length < wantAdults) { fellBack = true; return true; }
    const endX = (sgn) => (sgn < 0 ? L.x0 + 20 : L.x1 - 20);
    const sideOf = (x) => (x < box.x + box.w / 2 ? -1 : 1);
    const mk = (kind, o = {}) => C.actor(S[kind], o.name || NAME_OF[kind], { dress: (el) => dressActor(run, el, look, kind, S, o.lantern || false) });
    const enter = async (a, slot) => {
      await $(C.drop(a, L, onLeg(L, endX(sideOf(slot.x))), Math.sign(slot.x - endX(sideOf(slot.x))) || slot.dir));
      if (Math.abs(slot.x - a.x) > 2) await $(C.walk(a, L, onLeg(L, slot.x)));
      C.pose(a, FRAME_STAND, slot.dir);
      return true;
    };
    const leave = async (a, sgn) => { await $(C.walk(a, L, onLeg(L, endX(sgn)))); await safe(routeStepOut(Q, a, sgn)); };
    const ents = [
      { kind: "keeper", a: mk("keeper", { lantern: P.keeper === "lantern", name: "keeper" }), slot: lay.keeper },
      ...lay.visitors.map((slot) => ({ kind: slot.kind, a: mk(slot.kind), slot })),
    ].map((e) => ({ ...e, depth: depthOf(box, e.slot), sgn: sideOf(e.slot.x) }));
    const kEnt = ents.find((e) => e.kind === "keeper"), vEnts = ents.filter((e) => e.kind !== "keeper");
    // In one after another, inner place first, each stopping behind the one
    // before: nobody is dropped on a walker or walks through anybody. Out
    // again outer place first, one after another.
    const inOrder = [...ents].sort((p, q) => p.depth - q.depth || (p.sgn === pref ? -1 : p.sgn === q.sgn ? 0 : 1));
    for (const e of inOrder) await enter(e.a, e.slot);
    const lookPose = (e) => [e.a, e.kind === "child" ? [FRAME_POINT, FRAME_STAND] : FRAME_LOOK, e.slot.dir];
    if (!vEnts.length) {
      const k = kEnt.a, d = kEnt.slot.dir;
      if (P.keeper === "tidy") await $(C.hold([[k, [FRAME_REACH, FRAME_STAND], d]], 3400, 650));
      else if (P.keeper === "lantern") {
        await $(C.hold([[k, FRAME_STAND, d]], 2000));
        if (seq % 2) { C.pose(k, FRAME_BEND, d); await $(C.hold([[k, FRAME_BEND, d]], 2600)); C.pose(k, FRAME_STAND, d); }
        else await $(C.hold([[k, FRAME_LOOK, d]], 1400));
      } else {
        await $(C.hold([[k, FRAME_STAND, d]], 1300));
        await $(C.hold([[k, FRAME_LOOK, d]], 1800));
        await $(C.hold([[k, FRAME_STAND, d]], 1000));
      }
      await leave(k, kEnt.sgn);
      return true;
    }
    const folksHold = (keeperFrame, ms) => (keeperFrame === "tidy"
      ? $(C.hold([[kEnt.a, [FRAME_REACH, FRAME_STAND], kEnt.slot.dir], ...vEnts.map((e) => [e.a, FRAME_STAND, e.slot.dir])], ms, 650))
      : $(C.hold([[kEnt.a, keeperFrame, kEnt.slot.dir], ...vEnts.map(lookPose)], ms, 420)));
    if (P.visit === "solo") {
      await folksHold(FRAME_REACH, 1300);
      await folksHold(FRAME_STAND, 1500);
      const v = vEnts[0];
      const far = layoutFar(box, L, v.slot.side, { side: kEnt.sgn, depth: kEnt.depth });
      const withKeeper = (row) => [row, [kEnt.a, FRAME_STAND, kEnt.slot.dir]];
      if (far.visitor) {
        // The keeper stays by the well while the visitor walks out and back
        // in from the far side, behind the keeper where he stands there.
        await leave(v.a, v.sgn);
        await enter(v.a, far.visitor);
        await $(C.hold(withKeeper([v.a, FRAME_LOOK, far.visitor.dir]), 2200, 420));
        await leave(v.a, far.side);
      } else if (Math.abs(endX(v.sgn) - v.slot.x) >= 12) {
        // No room on the far side: the visitor steps back to the edge of the
        // card and walks in again to look from where there is room.
        await $(C.walk(v.a, L, onLeg(L, endX(v.sgn))));
        C.pose(v.a, FRAME_STAND, v.slot.dir);
        await $(C.hold(withKeeper([v.a, FRAME_LOOK, v.slot.dir]), 1200, 420));
        await $(C.walk(v.a, L, onLeg(L, v.slot.x)));
        C.pose(v.a, FRAME_LOOK, v.slot.dir);
        await $(C.hold(withKeeper([v.a, FRAME_LOOK, v.slot.dir]), 1800, 420));
        await leave(v.a, v.sgn);
      } else {
        // On a card that just fits two on a side the step back would be
        // 0-3 px, no visible step at all: no second look there.
        await leave(v.a, v.sgn);
      }
      await leave(kEnt.a, kEnt.sgn);
      return true;
    }
    if (P.keeper === "tidy") await folksHold("tidy", 3400);
    else { await folksHold(FRAME_REACH, 1400); await folksHold(FRAME_STAND, 2100); }
    const outOrder = [...ents].sort((p, q) => q.depth - p.depth);
    for (const e of outOrder) await leave(e.a, e.sgn);
    return true;
  });
  if (fellBack) return strollScene(run, ctx, P, side);
  return ok;
}
// No usable leg on the well's card (one row, or no cards): the visit walks
// along the bottom edge, figures apart behind the keeper.
async function strollScene(run, ctx, P, side) {
  const look = LOOKS.of(ctx), S = sprites();
  const kinds = (P.keeper === "visit" || (P.keeper === "tidy" && P.visit !== "none"))
    ? ["keeper", ...(VISITORS_OF[P.visit] || []).filter((k) => P.child || k !== "child")]
    : ["keeper"];
  return castPass(run, { side, legs: null, stand: FRAME_STAND, speed: look.hurry ? 105 : 70, cycle: look.hurry ? 320 : 480 }, async (C) => {
    const cast = kinds.map((kind) => ({ kind, a: C.actor(S[kind], NAME_OF[kind], { dress: (el) => dressActor(run, el, look, kind, S, P.keeper === "lantern" && kind === "keeper") }) }));
    await Promise.all(cast.map(({ a }, i) => C.wait(i * 1400).then((go) => go && C.stroll(a, side, 12000))));
    return true;
  });
}

// ---- one sequence
async function play(run, ctx) {
  const st = run.fl || (run.fl = { seq: 0, well: null, look: null, watching: false });
  st.seq++;
  const P = plan(ctx), side = st.seq % 2 ? 1 : -1;
  if (!(await run.settle(1500))) return;
  const well = wellFor(run, ctx, st);
  watchWell(run, st);
  if (well) await cardScene(run, ctx, P, side, well, st.seq);
  else await strollScene(run, ctx, P, side);
  await run.sleep(1200);
}

defineSeason({
  id: "osterbrunnen-de",
  name: "Osterbrunnen",
  since: "0.3.3",
  aka: ["Osterkrone"],
  cultures: ["germany"],
  date: DATE.westernEaster(0),
  region: ["Bavaria"],
  parts: { lead: { days: 2 }, after: { days: 7 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the keeper", select: '[data-sf-actor="keeper"]' },
    decor: { name: "the dressed well", id: "easter-well", min: 1 },
  },
  internals: {
    ART, OB_PAL, PEOPLE, ADULT, ADULT_SETS, CHILD, CROWN, BASIN, ARCH_BANDS, EGG_COLS, LANTERN,
    LOOK_DRY, LOOK_WET, LOOK_SNOW, SWAY_SPECS, WELL_PX_W,
    FRAME_STAND, FRAME_REACH, FRAME_LOOK, FRAME_BEND, FRAME_POINT,
    weatherOf, cell, visitOf, plan, sideSlots, layout, layoutFar, depthOf, sprites,
  },
});
} // end of the show's own code
}

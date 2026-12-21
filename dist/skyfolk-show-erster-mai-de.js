// Skyfolk 0.3.2, show file "erster-mai-de": built from src/seasons/erster-mai-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "erster-mai-de";
export const helpers = ["diary","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, bob, breath, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, dots, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, lampsLit, lazyArt, legDir, line, nod, onActor, onCardEl, onLeg, out, ownCard, pickCard, propDrop, propLeg, propLive, propSet, px, shadesAt, shadesOn, snowTop, steadyGlowHtml, sway, tint, turnReach, upperCards, walkRoute, windOf } = K;
{ // the show's own code
// erster-mai-de: Erster Mai, the maypole raised by hand on the eve, the dance round the standing pole on 1 May, and a quiet square the day after
// Lying on trestles at dawn, pushed up through the day, standing for the dance; what has been reached stays reached. A birch set by a house door on 1 May.

const EM_PAL = {
  ...PAL, c: "#e6c98a", t: "#b0824a", m: "#3f7f3a", p: "#24522c", q: "#7aa95c", h: "#a8506a",
}; // c cream trunk/wall, t tan shading, m/p/q greens, h plum top

// ---- the people: adults 14 x 20, child 10 x 13 (scale 2). Frames: walk 0-3, jump 4, slip 5, stand 6, push, carry 8-9, look-up, hand-hold steps.
const MAN_TOP = [
  ".....HHHH.....", "....HHHHHH....", "....Hssssss...", "....Hssskss...", ".....sssss....", "....ssssss....",
  "....JJJJJJ....", "...JJJJJJJJ...", "..JJJJJJJJJJ..", "..JJJJJJJJJJ..", "..JJJJJJJJJJ..", "...JJJJJJJJ...",
  "...JJJJJJJJ...", "...JJJJJJJJ...", "...JJJJJJJJ...", "...JJJJJJJJ...",
];
const WALK_LEGS = [
  ["...LL....LL...", "..LL......LL..", "..LL.......LL.", ".BB........BBB"],
  ["....LLLLL.....", "....LLLL......", "....LL........", "....BBB......."],
  ["...LL....LL...", "...LL.....LL..", "..LL.......LL.", "..BB.......BBB"],
  ["....LLLLL.....", ".....LLLL.....", ".....LL.......", ".....BBB......"],
];
const JUMP_LEGS = ["..LL.....LL...", ".LL.......LL..", ".BB.......BB..", ".............."];
const SLIP_LEGS = [".LL........LL.", "LL........LL..", "BB........BB..", ".............."];
const STAND_LEGS = ["...LL....LL...", "...LL....LL...", "...LL....LL...", "..BBB....BBB.."];
const PUSH_ARMS = {
  1: ".s..HHHHHH.s..", 2: ".s..Hsssss.s..", 3: ".s..Hsssks.s..", 4: "..s.sssss..s..", 5: "..s.JJJJJJ.s..",
};
const CARRY_ARMS = { 9: "..JJJJJJJJJJss", 10: "..JJJJJJJJJ..." };
const LOOK_ARMS = {
  0: "....HHHHHH....", 1: "...Hssssss....", 2: "...Hssskss....", 3: "...Hsssss.....", 4: "....ssssss....", 5: ".....ssss.....",
};
const HOLD_ARMS = { 7: "sJJJJJJJJJJJJs", 8: ".sJJJJJJJJJJ.s" };
const MAN_ARMS = [
  {}, { 8: "..JJJJJJJJJJs.", 9: "..sJJJJJJJJ..." }, {}, { 8: "..JJJJJJJJJJs.", 9: "..sJJJJJJJJ..." },
  { 4: ".s..ssss..s...", 5: ".s.JJJJJJ.s...", 6: "..JJJJJJJJJJ.." },
  { 7: "sJJJJJJJJJJJJs", 8: "...JJJJJJJJ..." },
  {}, PUSH_ARMS, CARRY_ARMS, CARRY_ARMS, LOOK_ARMS, HOLD_ARMS, HOLD_ARMS,
];
const MAN = MAN_ARMS.map((a, i) => [...fr(MAN_TOP, a), ...(i === 9 ? WALK_LEGS[0] : i === 10 ? STAND_LEGS : i === 11 ? WALK_LEGS[1] : i === 12 ? WALK_LEGS[3] : WALK_LEGS[i] || (i === 4 ? JUMP_LEGS : i === 5 ? SLIP_LEGS : STAND_LEGS))]);
const LONG_TOP = dots(MAN_TOP, [[3, 3, "H"], [3, 4, "H"], [3, 5, "H"], [3, 6, "H"], [3, 7, "H"], [3, 8, "H"], [3, 9, "H"], [3, 10, "H"], [11, 5, "H"], [11, 6, "H"], [11, 7, "H"], [11, 8, "H"]]);
const SKIRT0 = "..JJJJJJJJJJ..", SKIRT1 = ".JJJJJJJJJJJJ.";
const skirtLegs = (legs) => [SKIRT0, SKIRT1, legs[2], legs[3]];
const WOMAN_LEGS = [
  skirtLegs(WALK_LEGS[0]), skirtLegs(WALK_LEGS[1]), skirtLegs(WALK_LEGS[2]), skirtLegs(WALK_LEGS[3]),
  [SKIRT0, ...JUMP_LEGS.slice(1)], [SKIRT0, ...SLIP_LEGS.slice(1)], [SKIRT0, SKIRT1, "...LL....LL...", "..BBB....BBB.."],
  [SKIRT0, SKIRT1, "..LLL....LL...", ".BBB.....BB..."], [SKIRT0, SKIRT1, "...LL....LL...", "...BB....BBB.."],
  [SKIRT0, SKIRT1, "...LL....LL...", "..BBB....BBB.."], skirtLegs(WALK_LEGS[1]), skirtLegs(WALK_LEGS[3]),
];
const WOMAN_ARMS = [...MAN_ARMS.slice(0, 7), {}, {}, PUSH_ARMS, HOLD_ARMS, HOLD_ARMS];
const WOMAN = WOMAN_ARMS.map((a, i) => [...fr(LONG_TOP, a), ...WOMAN_LEGS[i]]);
// The child, with a cap brim at the front.
const KID_TOP = [
  "...HHHH...", "..HHHHHH..", "..HsssssBB", "..Hsssks..", "...ssss...", "..JJJJJJ..",
  "..JJJJJJ..", "..JJJJJJs.", "..sJJJJ...", "...LLLL...",
];
const KID_WALK = [
  ["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."],
  ["..LL..LL..", "..LL...LL.", "..BB...BBB"], ["....LLL...", "....LL....", "....BBB..."],
];
const KID_JUMP = [".LL...LL..", ".BB....BB.", ".........."];
const KID_SLIP = ["LL......LL", "LL......LL", "BB......BB"];
const KID_STAND = ["..LL..LL..", "..LL..LL..", ".BBB..BBB."];
const KID_HOLD = { 6: "sJJJJJJJJs", 7: ".sJJJJJJ.s" };
const KID_ARMS = [
  {}, {}, {}, {},
  { 5: "s.JJJJJJ.s", 6: ".JJJJJJJJ." }, { 7: "sJJJJJJJJs" }, {},
  { 0: "..HHHHHH..", 1: ".sHHHHHHs.", 2: ".JHsssssJ.", 3: ".JHsssksJ.", 4: "..Jssss.J.", 5: "..JJJJJJ.." },
  { 6: "..JJJJJJss", 7: "..JJJJJJ.." }, { 6: "..JJJJJJss", 7: "..JJJJJJ.." },
  { 0: "..HHHHHH..", 1: "..HsssssBB", 2: "..Hsssks..", 3: "...ssss..." },
  KID_HOLD, KID_HOLD,
];
const KID = KID_ARMS.map((a, i) => [...fr(KID_TOP, a), ...(i === 9 ? KID_WALK[0] : i === 10 ? KID_STAND : i === 11 ? KID_WALK[1] : i === 12 ? KID_WALK[3] : KID_WALK[i] || (i === 4 ? KID_JUMP : i === 5 ? KID_SLIP : KID_STAND))]);
const STAND = 6, SLIP = 5, CARRY = 8;
const FRAME_OF = {
  man: { push: 7, look: 10, dance: [1, 3], clap: [7, 6], hold: [11, 12] },
  woman: { push: 9, look: 6, dance: [7, 8], clap: [9, 6], hold: [10, 11] },
  child: { push: 7, look: 10, dance: [1, 3], clap: [7, 6], hold: [11, 12] },
};
// Who wears what: [grid, hair, top, trousers]; everyday clothes.
const PEOPLE = {
  manA: ["adult", "a", "u", "k"], manB: ["adult", "l", "e", "a"], manC: ["adult", "k", "d", "k"],
  womanA: ["long", "a", "h", "k"], womanB: ["long", "l", "y", "u"], child: ["kind", "a", "y", "u"],
};
const GRIDS = { adult: MAN, long: WOMAN, kind: KID };
const people = (who) => { const [g, H, J, L] = PEOPLE[who]; return tint(GRIDS[g], { H, J, L, B: "k" }); };

// ---- carried things: the bottom-edge hand pole and the setter's birch.
const HANDPOLE = (() => {
  const g = grid(6, 34);
  for (let y = 6; y < 34; y++) { px(g, 2, y, "c"); px(g, 3, y, "t"); }
  for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) if ((x - 2.5) ** 2 / 9 + (y - 2.5) ** 2 / 6.5 <= 1) px(g, x, y, (x + y) % 3 ? "m" : "p");
  for (let x = 0; x < 6; x++) { px(g, x, 8, "m"); px(g, x, 11, "m"); }
  px(g, 2, 8, "r"); px(g, 4, 11, "y"); px(g, 3, 11, "r");
  for (const [x, y, ch] of [[0, 9, "r"], [5, 10, "y"], [0, 12, "u"], [5, 13, "e"]]) px(g, x, y, ch);
  return out(g);
})();
const BIRCHPROP = (() => {
  const g = grid(12, 20);
  line(g, 6, 19, 5, 7, "n"); line(g, 7, 19, 6, 7, "n");
  for (const y of [9, 13, 17]) { px(g, 6, y, "k"); px(g, 7, y, "k"); }
  for (let y = 0; y < 7; y++) for (let x = 0; x < 12; x++) {
    if ((x - 5.5) ** 2 / 20 + (y - 3) ** 2 / 9 <= 1 && (x * 3 + y * 5) % 3) px(g, x, y, (x + y) % 2 ? "m" : "q");
  }
  for (const [x, y, ch] of [[3, 5, "e"], [8, 4, "p"], [4, 2, "q"]]) px(g, x, y, ch);
  const heart = ["rr.rr", "rrrrr", "drrrr", ".rrr.", "..r.."];
  heart.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, 3 + x, 10 + y, ch); }));
  px(g, 3, 16, "r"); px(g, 9, 17, "y"); px(g, 4, 18, "u");
  return out(g);
})();
const HOLD = { birchprop: [15, 6] };

// ---- the pole: 64 x 54 art, foot at (16,50); angles x wind x hot frames.
const PW2 = 64, PH2 = 54, FX = 16, FY = 50, PLEN = 42;
const ANGLES = [0, 10, 20, 30, 45, 60, 75, 90];
const HALF = 4, UP = 7;
const RIBBON_C = ["r", "y", "u", "e", "n"];
function poleFrameAt(ctx, angleIdx) {
  const wind = Math.max(0, Math.min(3, windOf(ctx) || 0)), hot = ctx.band === "hot" ? 1 : 0;
  return angleIdx + wind * 8 + hot * 32;
}
function poleArt(angleIdx, wind, hot) {
  const g = grid(PW2, PH2), a = (ANGLES[angleIdx] * Math.PI) / 180;
  const dx = Math.cos(a), dy = -Math.sin(a);
  const at = (t) => [FX + t * dx, FY + t * dy];
  const sx = Math.round(Math.sin(a)), sy = Math.round(Math.cos(a)), wide = angleIdx <= 3;
  for (let t = 0; t <= PLEN; t++) {
    const [x, y] = at(t), X = Math.round(x), Y = Math.round(y);
    px(g, X, Y, "c");
    if (wide) { px(g, X + sx, Y + sy, "c"); px(g, X + 2 * sx, Y + 2 * sy, "t"); }
    else px(g, X + sx, Y + sy, "t");
    if (t === 12 || t === 24) px(g, X, Y, "a");
  }
  for (let y = FY; y <= FY + 2; y++) for (let x = FX - 1; x <= FX + 2; x++) px(g, x, y, "a");
  if (angleIdx <= 2) {
    for (const t of [18, 34]) {
      const [gx, gy] = at(t), cx = Math.round(gx);
      for (let y = Math.round(gy) + 1; y <= FY + 2; y++) for (let x = cx - 2; x <= cx + 2; x++) px(g, x, y, y === Math.round(gy) + 1 ? "a" : "b");
    }
  } else if (angleIdx < UP) {
    for (const t of [16, 30]) {
      const [gx0, gy0] = at(t), gx = Math.round(gx0), topY = Math.round(gy0) + 2;
      if (topY > FY - 5) continue;
      for (const dy of [0, 1]) {
        line(g, gx - 5, FY + 1 + dy, gx + 5, topY + dy, "b");
        line(g, gx - 5, topY + dy, gx + 5, FY + 1 + dy, "b");
      }
      const cy = Math.round((topY + FY) / 2);
      px(g, gx, cy, "a"); px(g, gx + 1, cy, "a"); px(g, gx, cy + 1, "a"); px(g, gx + 1, cy + 1, "a");
    }
  }
  const [tx0, ty0] = at(PLEN + 1);
  for (let oy = -5; oy <= 4; oy++) for (let ox = -6; ox <= 6; ox++) {
    if ((ox / 6) ** 2 + (oy / 5) ** 2 > 1) continue;
    if (angleIdx < UP && ox > 3) continue;
    const wilt = hot && oy >= 2 && Math.abs(ox) >= 4;
    px(g, Math.round(tx0) + ox, Math.round(ty0) + oy, wilt ? "q" : hot ? ((ox + oy) % 3 ? "q" : "y") : (ox + oy) % 3 ? "m" : (ox - oy) % 4 ? "p" : "q");
  }
  if (hot) for (const s of [-5, 5]) for (let j = 0; j < 3; j++) px(g, Math.round(tx0) + s, Math.round(ty0) + 4 + j, "q");
  const [wx, wy] = at(PLEN - 9), WXX = Math.round(wx), WYY = Math.round(wy);
  for (let oy = -6; oy <= 6; oy++) for (let ox = -6; ox <= 6; ox++) {
    const d2 = ox * ox + oy * oy;
    if (d2 < 16 || d2 > 40) continue;
    const ch = (ox + oy) % 5 === 0 ? "r" : (ox - oy) % 7 === 0 ? "y" : (ox * oy) % 2 ? "m" : "p";
    px(g, WXX + ox, WYY + oy, ch);
    if (ch === "r" || ch === "y") px(g, WXX + ox, WYY + oy + 1, ch);
  }
  RIBBON_C.forEach((ch, i) => {
    const spread = i - 2;
    let vx, vy, len;
    if (wind === 0) { vx = spread * 0.35; vy = 1.6; len = 10 + (i % 3) * 2; }
    else if (wind === 1) { vx = spread * 1.15; vy = 0.9; len = 11 + (i % 3) * 2; }
    else if (wind === 2) { vx = 1.5 + (i % 2) * 0.7; vy = spread * 0.45 - 0.2; len = 12 + (i % 3) * 2; }
    else { vx = spread * 0.9 + 0.8; vy = -1.1 + Math.abs(spread) * 0.3; len = 13 + (i % 3) * 2; }
    for (let t = 1; t <= len; t++) {
      const bend = wind >= 2 ? Math.sin(t * 0.7 + i) * 0.8 : 0;
      const X = WXX + Math.round(vx * t * 0.55 + bend), Y = WYY + Math.round(vy * t * 0.55);
      px(g, X, Y, ch);
      if (wind >= 1) px(g, X, Y + 1, ch);
    }
  });
  return out(g);
}
const POLE_FRAMES = [];
for (let hot = 0; hot < 2; hot++) for (let wind = 0; wind < 4; wind++) for (let a = 0; a < 8; a++) POLE_FRAMES.push(poleArt(a, wind, hot));
// Snow/frost overlays: treetop, wreath and foot only.
function poleCap(angleIdx, ch, dense) {
  const g = grid(PW2, PH2), a = (ANGLES[angleIdx] * Math.PI) / 180;
  const dx = Math.cos(a), dy = -Math.sin(a), at = (t) => [FX + t * dx, FY + t * dy];
  for (let x = FX - 1; x <= FX + 2; x++) px(g, x, FY - 1, ch);
  const [tx0, ty0] = at(PLEN + 1);
  for (let ox = -5; ox <= 5; ox++) {
    const top = Math.round(ty0 - 5 * Math.sqrt(Math.max(0, 1 - (ox / 6) ** 2)));
    px(g, Math.round(tx0) + ox, top, ch);
    if (dense) px(g, Math.round(tx0) + ox, top + 1, ch);
  }
  const [wx, wy] = at(PLEN - 9), WXX = Math.round(wx), WYY = Math.round(wy);
  for (let ox = -5; ox <= 5; ox++) {
    const top = WYY - Math.round(Math.sqrt(Math.max(0, 36 - ox * ox)));
    px(g, WXX + ox, top, ch);
    if (dense) px(g, WXX + ox, top + 1, ch);
  }
  return out(g);
}
const POLE_SNOW = ANGLES.map((_, i) => poleCap(i, "n", true));
const POLE_FROST = ANGLES.map((_, i) => poleCap(i, "g", false));

// ---- the birch at a house: 34 x 30; frames 0-2 house, 3-5 with birch.
const BW2 = 34, BH2 = 30;
function birchArt(withBirch, variant) {
  const g = grid(BW2, BH2);
  const roof = [[10, 14], [9, 15], [8, 16], [6, 18], [4, 20], [2, 22]];
  roof.forEach(([lo, hi], i) => { for (let x = lo; x <= hi; x++) px(g, x, 3 + i, variant === 1 && i === 0 ? "g" : "a"); });
  for (let x = 1; x <= 23; x++) px(g, x, 9, "a");
  for (let y = 10; y <= 27; y++) for (let x = 2; x <= 22; x++) px(g, x, y, variant === 1 && (x * 7 + y * 3) % 11 === 0 ? "g" : "c");
  for (let y = 10; y <= 27; y++) { px(g, 2, y, "t"); px(g, 22, y, "t"); }
  for (let y = 13; y <= 17; y++) for (let x = 5; x <= 9; x++) px(g, x, y, x === 7 || y === 15 ? "a" : "v");
  for (let y = 19; y <= 27; y++) for (let x = 16; x <= 20; x++) px(g, x, y, x === 16 || x === 20 || y === 19 ? "a" : "b");
  px(g, 19, 23, "y");
  for (let x = 1; x <= 23; x++) px(g, x, 28, "t");
  if (withBirch) {
    line(g, 27, 28, 24, 7, "n"); line(g, 28, 28, 25, 7, "n");
    for (const y of [11, 15, 19, 23]) { px(g, 27, y, "k"); px(g, 26, y + 1, "k"); }
    line(g, 25, 12, 22, 8, "n"); line(g, 26, 16, 31, 12, "n"); line(g, 25, 9, 28, 5, "n");
    const leaf = variant === 2 ? "q" : "m";
    for (let y = 3; y <= 10; y++) for (let x = 22; x <= 32; x++) {
      if ((x - 26.5) ** 2 / 30 + (y - 6.5) ** 2 / 16 <= 1 && (x * 5 + y * 7) % (variant === 2 ? 3 : 2)) px(g, x, y, variant === 2 && (x + y) % 3 ? "y" : (x + y) % 2 ? leaf : "p");
    }
    if (variant === 2) { px(g, 23, 10, "y"); px(g, 31, 9, "y"); px(g, 26, 11, "q"); }
    for (const [x, y, ch] of [[30, 13, "y"], [31, 18, "u"], [30, 23, "r"]]) { px(g, x, y, ch); px(g, x + 1, y, ch); }
    const heart = [".rr.rr.", "rrrrrrr", "rrrrrrr", ".rrrrr.", "..rrr..", "...r..."];
    heart.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, 23 + x, 15 + y, y === 5 ? "d" : "r"); }));
  }
  return out(g);
}
const BIRCH_FRAMES = [0, 1, 2, 3, 4, 5].map((i) => birchArt(i >= 3, i % 3));
const birchFrameAt = (ctx, withBirch) => (withBirch ? 3 : 0) + (ctx.band === "freezing" ? 1 : ctx.band === "hot" ? 2 : 0);
const FOOT_PX = (FX + 2) * 2;

const PV = (frames, o = {}) => ({ frames, pal: EM_PAL, ...o });
const over = (frames) => PV(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).map((who) => [who, PV(people(who))])),
  ...Object.fromEntries(Object.entries(GRIDS).flatMap(([g, f]) => [[`${g}Snow`, over(snowTop(f, { rel: true }))], [`${g}Shades`, over(shadesOn(f, shadesAt([], true)))]])),
  pole: PV(POLE_FRAMES), poleSnow: over(POLE_SNOW), poleFrost: over(POLE_FROST),
  birch: PV(BIRCH_FRAMES), birchSnow: over(snowTop(BIRCH_FRAMES, { rel: true, maxRow: BH2 })),
  handpole: PV([HANDPOLE]), birchprop: PV([BIRCHPROP]),
};
const sprites = lazyArt(ART);

// ---- the plan (pure). st: pole/poleIdx reached, birch set.
const SCENE_TABLE = {
  lead: ["guard", "ready", "raiseHalf", "raiseUp", "gatherFoot", "danceEve"],
  day: ["setBirch", "lookBirch", "danceDay", "danceDayChild", "danceDayThin", "quietRing"],
  after: ["lanternWalk", "walkBy", "walkByChild", "pointWreath", "pairDusk", "lanternWalkEve"],
};
const CHILD_AT = {
  lead: [false, false, "side", "side", false, "side"],
  day: [false, false, "side", "dancer", "side", false],
  after: [false, false, "walker", "walker", false, false],
};
const DANCERS_WISH = { danceEve: 4, danceDay: 4, danceDayChild: 4, danceDayThin: 3 };
function poleStages(ctx, st = {}, cell) {
  if (ctx.part !== "lead") return { start: UP, target: UP };
  if (cell <= 1) return { start: 0, target: 0 };
  const reached = Math.max(st.poleIdx || 0, st.pole >= 2 ? UP : st.pole >= 1 ? HALF : 0);
  if (cell === 2) return { start: Math.min(Math.max(0, reached), HALF), target: HALF };
  if (cell === 3) return { start: Math.max(HALF, Math.min(reached, UP)), target: UP };
  return { start: UP, target: UP };
}
function stepsBetween(start, target, small) {
  if (target <= start) return [start];
  const seg = target === HALF ? [0, 1, 2, 3, 4] : [4, 5, 6, 7];
  const from = seg.indexOf(start), part = seg.slice(from);
  return small ? part : part.filter((_, i) => i % 2 === 0 || i === part.length - 1);
}
function plan(ctx, st = {}) {
  const cl = cell(ctx), f = ctx.family, band = ctx.band;
  const scene = SCENE_TABLE[ctx.part] ? SCENE_TABLE[ctx.part][cl] : "danceDay";
  const { start, target } = poleStages(ctx, st, cl);
  const slow = f === "rain" || f === "storm" || f === "exceptional" || windOf(ctx) >= 2;
  const birch = ctx.part === "lead" ? 0 : ctx.part === "after" || cl > 0 || st.birch ? 2 : 1;
  const birchNow = ctx.part === "day" && cl === 0 && !st.birch ? 1 : birch === 1 ? 2 : birch;
  return {
    cell: cl, scene, poleStart: start, poleTarget: target,
    steps: stepsBetween(start, target, slow),
    holdMs: f === "storm" || f === "exceptional" ? 2400 : slow ? 2000 : 1300,
    markPole: ctx.part === "lead" && cl === 2 && target === HALF ? 1 : ctx.part === "lead" && cl === 3 && target === UP ? 2 : 0,
    birch: birchNow, wind: windOf(ctx), attend: f === "exceptional",
    child: (CHILD_AT[ctx.part] || [])[cl] || false,
    dancersWish: DANCERS_WISH[scene] || 0, clappersWish: 3,
    snow: f === "snow", frost: band === "freezing",
    glowFoot: f === "fog" || lampsLit(ctx),
  };
}

// ---- spots from the decoration's real box on the whole card leg.
function zoneList(box, leg, sideSign, figW = 28) {
  const x0 = box.x0 != null ? box.x0 : box.x, x1 = box.x1 != null ? box.x1 : box.x + box.w;
  const lo = Math.min(leg.x0, leg.x1), hi = Math.max(leg.x0, leg.x1), gap = 10, step = figW + 8;
  const outp = [];
  if (sideSign < 0) {
    for (let x = x0 - gap - figW / 2; x >= lo + figW / 2 - 0.5; x -= step) outp.push(Math.round(x));
  } else {
    for (let x = x1 + gap + figW / 2; x <= hi - figW / 2 + 0.5; x += step) outp.push(Math.round(x));
  }
  return outp;
}
// Wide enough for its scene on the card; narrower plays along the bottom edge.
const stageOnCard = (which, w) => w >= (which === "pole" ? 292 : 200);
// ---- the two decorations, each on its own card; wider cards first.
function poleCard(run, W) {
  const all = DECOR.forDecor(run.owner), kept = W.poleEl && all.find((c) => c.el === W.poleEl);
  if (kept) return kept;
  const up = upperCards(all, 130), own = ownCard(run);
  const c = pickCard(up.filter((q) => q.width >= 390), 170, { room: 112, own, tall: 116 })
    || pickCard(up.filter((q) => q.width >= 300), 170, { room: 112, own, tall: 116 })
    || pickCard(up.filter((q) => q.width >= 230), 170, { room: 112, own, tall: 116 })
    || pickCard(up, 132, { room: 72, own, tall: 116 });
  if (c) W.poleEl = c.el;
  return c;
}
function birchCard(run, W) {
  const all = DECOR.forDecor(run.owner), kept = W.birchEl && all.find((c) => c.el === W.birchEl && c.el !== W.poleEl);
  if (kept) return kept;
  const up = upperCards(all, 120).filter((q) => q.el !== W.poleEl), own = ownCard(run);
  const c = pickCard(up.filter((q) => q.width >= 260), 80, { room: 60, own, tall: 68 })
    || pickCard(up.filter((q) => q.width >= 200), 72, { room: 40, own })
    || pickCard(up, 72, { room: 40, own });
  if (c) W.birchEl = c.el;
  return c;
}
function poleDraw(X) {
  return (box) => {
    const S = X.S, W = X.W, b = box.data;
    let h = `<div class="em-pole-in" style="position:absolute;left:0;top:0;width:${S.pole.w}px;height:${S.pole.h}px;transform-origin:${FOOT_PX}px 100%">`;
    h += frameHtml(S.pole, b.f, 0, 0);
    if (b.snow) h += frameHtml(S.poleSnow, b.angle, 2, 2);
    if (b.frost) h += frameHtml(S.poleFrost, b.angle, 2, 2);
    h += "</div>";
    if (b.glow) h += steadyGlowHtml(54, FOOT_PX, box.h - 24, { opacity: 0.4 });
    box.el.innerHTML = h;
    if (b.wind >= 2 && b.angle >= HALF) {
      const el = box.el.querySelector(".em-pole-in");
      if (el) {
        // carry the sway phase over a redraw
        const an = sway(el, b.wind, { k: 0.35, origin: `${FOOT_PX}px 100%` });
        if (W.swayT0 == null) W.swayT0 = performance.now();
        try { an.currentTime = (performance.now() - W.swayT0) % (an.effect.getTiming().duration * 2); } catch (e) { /* not rendered */ }
      }
    }
  };
}
function layPole(X) {
  const { run, ctx, p, W, S } = X;
  const data = { f: poleFrameAt(ctx, p.poleStart), angle: p.poleStart, snow: p.snow, frost: p.frost && !p.snow, glow: p.glowFoot, wind: p.wind };
  const d = propLive(W.pole);
  if (d) {
    if (Object.keys(data).some((k) => d.data[k] !== data[k])) Object.assign(d.data, data), DECOR.redraw(d);
    return;
  }
  const c = poleCard(run, W);
  if (!c) return;
  const inset = c.width >= 292 ? 80 : Math.max(8, Math.floor((c.width - S.pole.w) / 2));
  W.pole = run.decorate({
    id: "pole", zone: "centre-top", at: 0.5, w: S.pole.w, h: S.pole.h, inset, sink: 2,
    pick: onCardEl(c.el), reach: turnReach(S.pole.w, S.pole.h, [14], { origin: [FOOT_PX, S.pole.h] }),
    draw: poleDraw(X), grow: fadeIn, leave: fadeOut, data,
  });
}
function layBirch(X) {
  const { run, ctx, p, W, S } = X;
  const data = { f: birchFrameAt(ctx, p.birch >= 2), snow: p.snow };
  const d = propLive(W.birch);
  if (d) {
    if (Object.keys(data).some((k) => d.data[k] !== data[k])) Object.assign(d.data, data), DECOR.redraw(d);
    return;
  }
  const c = birchCard(run, W);
  if (!c) return;
  W.birch = run.decorate({
    id: "birchHouse", zone: "centre-top", at: 0.5, w: S.birch.w, h: S.birch.h, inset: 10, sink: 2,
    pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut, data,
    draw: (box) => {
      let h = frameHtml(S.birch, box.data.f, 0, 0);
      if (box.data.snow) h += frameHtml(S.birchSnow, box.data.f, 0, 0);
      box.el.innerHTML = h;
    },
  });
}
const poleOf = (X) => propLive(X.W.pole);
const birchOf = (X) => propLive(X.W.birch);

// ---- the people in a scene
function member(Y, s) {
  const { C, run, look, S } = Y, g = PEOPLE[s.who][0], kid = g === "kind";
  const busy = (s.carry && s.carry.length) || s.noUmbrella;
  const lk = busy && look.acc === "umbrella" ? { ...look, acc: null } : look;
  const a = C.actor(S[s.who], s.name || "villager", {
    speed: s.speed, dress: (el) => { el.style.opacity = "0"; LOOKS.dress(run, el, lk, {
      umbrella: kid ? [1, -20] : [3, -17], strips: { snow: S[`${g}Snow`], shades: S[`${g}Shades`] }, glow: 90, mouth: kid ? [5, 10] : [7, 13],
    }); },
  });
  const m = { ...s, a, kind: kid ? "child" : g === "long" ? "woman" : "man", props: {} };
  for (const k of s.carry || []) m.props[k] = run.wear(a.el, S[k], HOLD[k][0], HOLD[k][1], k);
  if (s.laden) a.carry = CARRY;
  return m;
}
const toward = (Y, m) => Math.sign(Y.tx - m.a.x) || 1;
const poseF = (Y, m, what, dir) => Y.C.pose(m.a, what === "stand" ? STAND : FRAME_OF[m.kind][what], dir != null ? dir : m.a.d);
function holdPoses(Y, list, ms, every) { return $(Y.C.hold(list.map(([m, what, dir]) => [m.a, what === "stand" ? STAND : FRAME_OF[m.kind][what], dir != null ? dir : m.a.d]), ms, every)); }
const walkTo = (Y, m, x) => $(Y.C.walk(m.a, Y.L, onLeg(Y.L, x)));
const pace = (X) => {
  const k = X.look.hurry ? 1.5 : 1;
  return { speed: 70 * k * (X.ctx.family === "rain" ? 0.8 : 1), cycle: (X.ctx.family === "rain" ? 560 : 480) / k };
};
// Entry: dropped past the centre, walked in from the entry side, or faded in at an edge.
async function enter(Y, m) {
  const { C, run, L } = Y;
  const dir = legDir(L), past = (m.x - Y.tx) * dir > 0;
  const fadeInAt = (ex, d) => {
    C.place(m.a, ex, L.y, d);
    const kf = [{ opacity: 0, transform: C.at(m.a, ex, L.y).transform }, { opacity: 1, transform: C.at(m.a, ex, L.y).transform }];
    run.fx(m.a.el, kf, { duration: 500, fill: "backwards" });
  };
  const slipOnce = () => { if (Y.look.slip && !Y.slipped) { Y.slipped = true; return true; } return false; };
  if (Y.bottom && !m.creep) {
    // bottom edge: the lag becomes distance, spaced from the first step
    m.a.el.style.opacity = "";
    const ex = dir > 0 ? L.x0 - 30 : L.x1 + 30;
    const back = ((m.lag || 0) / 1000) * (m.a.speed || 70);
    fadeInAt(ex - dir * back, dir);
    m.g = 0;
    if (!(await walkRoute(C, [L], m, 0, m.x, { slip: slipOnce }))) return false;
    C.pose(m.a, STAND, toward(Y, m));
    return true;
  }
  if (!(await C.wait(m.lag || 0))) return false;
  m.a.el.style.opacity = ""; // hidden until placed: no breath puffs at -999
  if (m.creep) {
    const cs = m.creepSide || 1;
    fadeInAt(cs > 0 ? legHi(Y) + 26 : legLo(Y) - 26, -cs);
    if (!(await walkTo(Y, m, m.x))) return false;
    C.pose(m.a, STAND, toward(Y, m));
    return true;
  }
  if (past) {
    if (!(await C.drop(m.a, L, m.x, toward(Y, m)))) return false;
  } else if (!(await walkRoute(C, [L], m, 0, m.x, { slip: () => { if (Y.look.slip && !Y.slipped) { Y.slipped = true; return true; } return false; } }))) return false;
  C.pose(m.a, STAND, toward(Y, m));
  return true;
}
async function enterAll(Y, M) {
  return (await Promise.all(M.map((m) => enter(Y, m)))).every(Boolean);
}
function leaveAll(Y, M, dirOf) {
  // all leave together
  return Promise.all(M.map((m) => !m.gone && Y.C.exit(m.a, dirOf ? dirOf(m) : Math.sign(m.a.x - Y.tx) || -legDir(Y.L))));
}
// One scene at a decoration, on its card or along the bottom edge.
async function atStage(X, which, makeSpecs, act) {
  const { run, W } = X, d = which === "pole" ? poleOf(X) : birchOf(X), box0 = d && firstBox(d);
  const h = which === "pole" ? 88 : 56;
  const pl = d && DECOR.forPass(run.owner).length >= 2 ? propLeg(run, d, h) : null;
  const cw = box0 && box0.card ? (box0.card.r != null ? box0.card.r - box0.card.l : box0.card.width) : 0;
  const onCard = !!(pl && pl.leg && pl.box && box0 && pl.box.card.el === box0.card.el && stageOnCard(which, cw));
  const Y0 = {
    ...X, bottom: !onCard,
    L: onCard ? cardLeg(pl.box.card, X.side) : { c: null, x0: 24, x1: innerWidth - 24, y: innerHeight - 4 },
    box: onCard ? boxOf(box0) : { x0: innerWidth / 2 - 58, x1: innerWidth / 2 + 58 },
    tx: onCard && which === "pole" ? box0.x + FOOT_PX : onCard ? box0.x + box0.w / 2 : innerWidth / 2,
  };
  return castPass(run, { side: X.side, legs: onCard ? [Y0.L] : null, stand: STAND, ...pace(X) }, async (C) => {
    const Y = { ...Y0, C };
    let specs = makeSpecs(Y).filter(Boolean);
    if (!specs.length) {
      // never play a scene without a person
      const zones = trunkZones(Y);
      const fb = which === "pole" ? [...zones.left, ...zones.right][0] : doorSpot(Y);
      if (fb != null) specs = [{ who: "womanA", name: "villager", role: "flank", x: fb }];
    }
    if (specs[0]) specs[0].lag = 0; // the first figure enters at once
    const M = specs.map((s) => member(Y, s));
    if (!(await enterAll(Y, M))) return;
    const ok = await act(Y, M);
    await leaveAll(Y, M); // always walk off
    if (ok === false) return;
  });
}
const boxOf = (b) => ({ x: b.x, y: b.y, w: b.w, h: b.h, x0: b.x, x1: b.x + b.w, card: b.card });
const legLo = (Y) => Math.min(Y.L.x0, Y.L.x1), legHi = (Y) => Math.max(Y.L.x0, Y.L.x1);
const entrySign = (Y) => (legDir(Y.L) > 0 ? -1 : 1);
function flankPair(Y) {
  const L = zoneList(Y.box, Y.L, -1), R = zoneList(Y.box, Y.L, 1);
  const a = L[0] ?? R[0];
  const b = (R[0] !== a ? R[0] : R[1]) ?? L[1] ?? L[0];
  return [a, b].filter((x) => x != null);
}
const clampX = (Y, x, pad = 18) => Math.max(legLo(Y) + pad, Math.min(legHi(Y) - pad, Math.round(x)));
const farEdge = (Y, sign) => (sign > 0 ? legHi(Y) + 50 : legLo(Y) - 50);
async function exitWalk(Y, m, sign) {
  if (!(await walkTo(Y, m, farEdge(Y, sign)))) return false;
  m.gone = true;
  return Y.C.exit(m.a, sign);
}

// ---- guards in the small hours, and the dawn change-over
function guardSpecs(Y) {
  const [g1, g2] = flankPair(Y);
  const outp = [
    { who: "manA", name: "guard", role: "guard", x: g1 },
    { who: "manB", name: "guard", role: "guard", x: g2, lag: 400 },
  ].filter((s) => s.x != null);
  if (!Y.p.attend && outp.length) {
    // sneaks stop beyond their guard, so neither way passes through him
    const beyond = (guardX, sign) => {
      const cs = [];
      if (guardX == null) return cs;
      for (let x = Math.round(guardX + sign * 60); sign > 0 ? x <= legHi(Y) - 14 : x >= legLo(Y) + 14; x += sign * 36) {
        if (sign > 0 && x <= Y.tx + 110) continue; // clear of the lying trunk
        if (outp.every((s) => Math.abs(x - s.x) >= 36)) cs.push(x);
        if (cs.length >= 2) break;
      }
      return cs;
    };
    const LZ = zoneList(Y.box, Y.L, -1), RZ = zoneList(Y.box, Y.L, 1);
    let side = 1, cs = beyond(RZ[0], 1);
    if (cs.length < 2) {
      const lc = beyond(LZ[0], -1);
      if (lc.length > cs.length) { side = -1; cs = lc; }
    }
    ["manC", "womanB"].forEach((who, i) => {
      if (cs[i] != null) outp.push({ who, name: "sneak", role: "sneak", creep: true, creepSide: side, speed: 36, x: cs[i], lag: 900 + outp.length * 300 });
    });
  }
  return outp;
}
async function actGuard(Y, M) {
  const { run } = Y, guards = M.filter((m) => m.role === "guard"), sneaks = M.filter((m) => m.role === "sneak");
  if (Y.p.snow || Y.p.frost) guards.forEach((m) => bob(run, m.a, [0, -2, 0], { duration: 520, iterations: 3 }));
  if (!(await holdPoses(Y, guards.map((m) => [m, "stand", toward(Y, m)]), 900))) return false;
  if (sneaks.length && guards.length) {
    const sn = sneaks.reduce((a, b) => (Math.abs(b.a.x - Y.tx) < Math.abs(a.a.x - Y.tx) ? b : a));
    const gr = guards.reduce((a, b) => (Math.abs(b.a.x - sn.a.x) < Math.abs(a.a.x - sn.a.x) ? b : a));
    const gd = Math.sign(sn.a.x - gr.a.x) || 1;
    sneaks.forEach((m) => poseF(Y, m, "stand", Math.sign(gr.a.x - m.a.x) || -gd));
    if (!(await walkTo(Y, gr, sn.a.x - gd * 36))) return false;
    if (!(await holdPoses(Y, [[gr, "stand", gd], ...sneaks.map((m) => [m, "stand", -gd])], 1200))) return false;
    await Promise.all(sneaks.map((m) => exitWalk(Y, m, m.creepSide || Math.sign(m.a.x - gr.a.x) || 1)));
    if (!(await walkTo(Y, gr, gr.x))) return false;
    poseF(Y, gr, "stand", toward(Y, gr));
  }
  if (!(await holdPoses(Y, guards.map((m) => [m, "look", toward(Y, m)]), 1300))) return false;
  guards.forEach((m) => nod(run, m.a));
  return $(Y.C.wait(400));
}
async function actReady(Y, M) {
  const { run, C } = Y, guards = M.filter((m) => m.role === "guard"), raisers = M.filter((m) => m.role === "raiser");
  if (!(await holdPoses(Y, guards.map((m) => [m, "push", toward(Y, m)]), 1000))) return false;
  if (!(await holdPoses(Y, guards.map((m) => [m, "look", toward(Y, m)]), 800))) return false;
  const home = -legDir(Y.L);
  await Promise.all(guards.map(async (m) => { if (await walkTo(Y, m, farEdge(Y, home))) { m.gone = true; await C.exit(m.a, home); } }));
  if (!(await holdPoses(Y, raisers.map((m) => [m, "stand", toward(Y, m)]), 700))) return false;
  raisers.forEach((m) => nod(run, m.a));
  return $(C.wait(500));
}
function readySpecs(Y) {
  const [g1, g2] = flankPair(Y);
  const used = new Set([g1, g2].filter((x) => x != null));
  const L = zoneList(Y.box, Y.L, -1), R = zoneList(Y.box, Y.L, 1), pool = [];
  for (let i = 0; i < Math.max(L.length, R.length); i++) {
    if (R[i] != null && !used.has(R[i]) && !pool.includes(R[i])) pool.push(R[i]);
    if (L[i] != null && !used.has(L[i]) && !pool.includes(L[i])) pool.push(L[i]);
  }
  return [
    { who: "manA", name: "guard", role: "guard", x: g1 },
    { who: "manB", name: "guard", role: "guard", x: g2, lag: 400 },
    { who: "manC", name: "raiser", role: "raiser", noUmbrella: true, x: pool[0], lag: 500 },
    { who: "womanA", name: "raiser", role: "raiser", noUmbrella: true, x: pool[1], lag: 900 },
  ].filter((s) => s.x != null);
}

// ---- the raising: pushes round the foot, crew in lanes beside the poles.
async function handPoleStart(Y) {
  const { C, S } = Y, cx = Math.round(innerWidth / 2), gy = innerHeight - 4, sp = S.handpole;
  const el = await C.toss(sp, 0, { x: cx, y: 150 }, { x: cx, y: gy }, 0, 700, { keep: true });
  if (!el) return null;
  el.style.transformOrigin = "50% 100%";
  const tr = `translate(${Math.round(cx - sp.w / 2)}px,${Math.round(gy - sp.h)}px)`, rot = (i) => 90 - ANGLES[i];
  let cur = rot(Y.p.poleStart);
  el.style.transform = `${tr} rotate(${cur}deg)`;
  return { el, tr, rot, async to(i) { const n = rot(i); const ok = await C.move(el, [{ transform: `${tr} rotate(${cur}deg)` }, { transform: `${tr} rotate(${n}deg)` }], 750, "ease-in-out"); cur = n; return ok; } };
}
function raiseSpecs(Y) {
  const zones = trunkZones(Y);
  const ang = (ANGLES[Y.p.poleStart] * Math.PI) / 180;
  const tipX = Y.tx + (PLEN + 6) * 2 * Math.cos(ang);
  const left = zones.left, right = zones.right.filter((x) => x > tipX + 16);
  const pool = [];
  for (let i = 0; i < Math.max(left.length, right.length); i++) {
    if (left[i] != null) pool.push(left[i]);
    if (right[i] != null) pool.push(right[i]);
  }
  const entries = [];
  const nRaiser = Math.min(Y.p.attend ? 2 : 4, pool.length);
  for (let i = 0; i < nRaiser; i++) entries.push({ role: "raiser", x: pool[i], lag: i * 450, name: "raiser", noUmbrella: true });
  const wet = Y.ctx.family === "rain" || Y.ctx.family === "storm";
  const onN = Y.p.attend ? 1 : wet ? 2 : Y.p.scene === "raiseUp" ? 3 : 2;
  for (let i = 0; i < onN; i++) {
    const x = pool[nRaiser + i];
    if (x != null) entries.push({ role: "onlooker", x, lag: 500 + (nRaiser + i) * 500, name: "villager" });
  }
  if (!Y.p.attend && Y.p.child) {
    const x = pool[nRaiser + onN];
    if (x != null && entries.length < 8) entries.push({ role: "onlooker", x, lag: 1600, name: "child", who: "child" });
  }
  if (!nRaiser && pool.length) entries.push({ role: "onlooker", x: pool[pool.length - 1], lag: 500, name: "villager" });
  const cyc = ["manA", "womanA", "manB", "womanB", "manC"];
  let ci = 0;
  for (const e of [...entries].sort((a, b) => a.x - b.x)) {
    if (e.who !== "child") e.who = cyc[ci++ % cyc.length];
  }
  return entries;
}
async function actRaise(Y, M) {
  const { run, C, p } = Y;
  const raisers = M.filter((m) => m.role === "raiser"), watchers = M.filter((m) => m.role === "onlooker");
  const hand = Y.bottom ? await handPoleStart(Y) : null;
  if (Y.bottom && !hand) return false;
  const pushList = () => [...raisers.map((m) => [m, "push", toward(Y, m)]), ...watchers.map((m) => [m, m.kind === "woman" ? "stand" : "look", toward(Y, m)])];
  for (const sideSign of [-1, 1]) {
    const lane = raisers.filter((m) => Math.sign(m.x - Y.tx) === sideSign).sort((a, b) => Math.abs(a.x - Y.tx) - Math.abs(b.x - Y.tx));
    lane.forEach((m, i) => { m.laneTo = Y.tx + sideSign * (24 + i * 36); });
  }
  for (const idx of p.steps.slice(1)) {
    const d = poleOf(Y);
    if (d) propSet(run, d, { f: poleFrameAt(Y.ctx, idx), angle: idx }, false);
    if (hand) await hand.to(idx);
    diaryMark(Y.D, "poleIdx", idx);
    if (idx === p.poleTarget && p.markPole) diaryMark(Y.D, "pole", p.markPole);
    if (!(await holdPoses(Y, pushList(), p.holdMs))) { if (hand) hand.el.remove(); return false; }
    await Promise.all(raisers.map(async (m) => {
      const sideSign = Math.sign(m.x - Y.tx) || 1, lim = m.laneTo ?? (Y.tx + sideSign * 24);
      let to = sideSign < 0 ? Math.min(m.a.x + 12, lim) : Math.max(m.a.x - 12, lim);
      for (const w of watchers) if (Math.abs(to - w.x) < 32) to = w.x - sideSign * 32;
      to = clampX(Y, to, 14);
      if (Math.abs(to - m.a.x) > 4 && await walkTo(Y, m, to)) poseF(Y, m, "push", toward(Y, m));
      return true;
    }));
  }
  if (p.steps.length < 2 && !(await holdPoses(Y, pushList(), 1800))) { if (hand) hand.el.remove(); return false; }
  if (hand) hand.el.remove();
  if (!(await holdPoses(Y, pushList(), 900))) return false;
  watchers.forEach((m) => nod(run, m.a));
  return $(C.wait(400));
}

// ---- the dance: a hand-in-hand chain crossing together and back.
function trunkZones(Y) {
  const left = [], right = [];
  for (let x = Math.round(Y.tx - 22); x >= legLo(Y) + 15; x -= 30) left.push(x);
  for (let x = Math.round(Y.tx + 22); x <= legHi(Y) - 15; x += 30) right.push(x);
  return { left, right };
}
function danceSpecs(Y) {
  const zones = trunkZones(Y);
  const startSign = zones.left.length >= zones.right.length ? -1 : 1, farSign = -startSign;
  const startList = startSign < 0 ? zones.left : zones.right, farList = farSign < 0 ? zones.left : zones.right;
  let N = Math.min(Y.p.dancersWish || 0, startList.length, farList.length);
  const spotsLeft = () => [...farList.slice(N), ...startList.slice(N)];
  while (N > 2 && spotsLeft().length < 1) N--;
  const leftSpots = spotsLeft();
  const clapN = Y.p.child === "side" ? Math.min(Y.p.clappersWish || 0, Math.max(0, leftSpots.length - 1)) : Math.min(Y.p.clappersWish || 0, leftSpots.length);
  const clapList = leftSpots.slice(0, clapN);
  const childAt = Y.p.child === "dancer" && N >= 2 ? N - 1 : -1;
  const kinds = ["womanA", "manA", "womanB", "manB", "manC"];
  const outp = [];
  for (let i = 0; i < N; i++) {
    const isChild = childAt === i;
    outp.push({ who: isChild ? "child" : kinds[i % kinds.length], name: isChild ? "child" : "villager", role: "dancer", noUmbrella: true, x: startList[i], far: farList[N - 1 - i], home: startList[i], lag: i * 450 });
  }
  const edgeKinds = new Set([outp[0]?.who, outp[N - 1]?.who]);
  const ck = ["womanB", "manA", "manC", "manB", "womanA"].filter((k) => !edgeKinds.has(k));
  clapList.forEach((x, i) => outp.push({ who: ck[i % ck.length], name: "villager", role: "clapper", x, lag: 300 + i * 500 }));
  if (Y.p.child === "side") {
    const used = new Set(outp.flatMap((s) => [s.x, s.far]));
    const cx2 = [...zones.left, ...zones.right].find((x) => !used.has(x));
    if (cx2 != null) outp.push({ who: "child", name: "child", role: "clapper", x: cx2, lag: 1400 });
  }
  return outp;
}
async function crossMove(Y, m, toX, ms) {
  const { C } = Y, a = m.a, x0 = a.x, d = Math.sign(toX - x0) || a.d;
  C.cycle(a, FRAME_OF[m.kind].hold[0], 2, 520, d);
  a.x = toX;
  const ok = await C.move(a.el, [C.at(a, x0, a.y), C.at(a, toX, a.y)], ms, "linear");
  if (ok) C.pose(a, FRAME_OF[m.kind].hold[0], d);
  return ok;
}
const crossAll = (Y, dancers, key) => {
  const far = Math.max(...dancers.map((m) => Math.abs(m[key] - m.a.x)), 1);
  const ms = (far / (Y.ctx.family === "storm" ? 42 : 62)) * 1000;
  return Promise.all(dancers.map((m) => crossMove(Y, m, m[key], ms)));
};
async function actDance(Y, M) {
  const dancers = M.filter((m) => m.role === "dancer"), clappers = M.filter((m) => m.role === "clapper");
  let danceDone = false;
  const clapLoop = (async () => {
    try {
      for (let i = 0; i < 60 && !danceDone; i++) {
        if (!(await holdPoses(Y, clappers.map((m) => [m, "clap", toward(Y, m)]), 520, 260))) break;
      }
    } catch (e) { if (e !== STOP) throw e; }
    return true;
  })();
  const seq = (async () => {
    try {
      if (!dancers.length) return true; // the clappers still walk off with the rest
      if (!(await holdPoses(Y, dancers.map((m) => [m, "hold", toward(Y, m)]), 1100, 280))) return false;
      await crossAll(Y, dancers, "far");
      const turn = Y.ctx.family === "storm" ? "stand" : "dance";
      if (!(await holdPoses(Y, dancers.map((m) => [m, turn, toward(Y, m)]), Y.ctx.family === "storm" ? 900 : 900, 300))) return false;
      await crossAll(Y, dancers, "home");
      if (!(await holdPoses(Y, dancers.map((m) => [m, turn, toward(Y, m)]), 900, 300))) return false;
      return true;
    } catch (e) { if (e !== STOP) throw e; return false; } finally { danceDone = true; }
  })();
  const [ok] = await Promise.all([seq, clapLoop]);
  if (!ok) return false;
  return holdPoses(Y, M.map((m) => [m, "stand", toward(Y, m)]), 800);
}
// Exceptional weather: two people stay with the pole and look up at it.
function attendSpecs(Y) {
  let pair;
  if (Y.p.poleStart >= UP) {
    const zones = trunkZones(Y);
    pair = [zones.left[0] ?? zones.right[1], zones.right[0] ?? zones.left[1]];
  } else {
    pair = flankPair(Y);
  }
  return [
    { who: "manA", name: "villager", role: "attend", x: pair[0], noUmbrella: true },
    { who: "womanA", name: "villager", role: "attend", x: pair[1], lag: 500, noUmbrella: true },
  ].filter((s) => s.x != null && s.x !== pair[1 - (s.x === pair[0] ? 0 : 1)]);
}
async function actAttend(Y, M) {
  if (!M.length) return false;
  if (!(await holdPoses(Y, M.map((m) => [m, m.kind === "woman" ? "stand" : "look", toward(Y, m)]), 1100))) return false;
  if (Y.p.poleStart >= UP) {
    await Promise.all(M.map(async (m) => {
      const to = clampX(Y, Y.tx + Math.sign(m.x - Y.tx) * 30);
      if (Math.abs(to - m.a.x) > 6 && await walkTo(Y, m, to)) poseF(Y, m, m.kind === "woman" ? "stand" : "look", toward(Y, m));
    }));
  }
  if (!(await holdPoses(Y, M.map((m, i) => [m, i ? "stand" : "push", toward(Y, m)]), 1000))) return false;
  await Promise.all(M.map((m) => walkTo(Y, m, m.x)));
  return holdPoses(Y, M.map((m) => [m, "stand", toward(Y, m)]), 600);
}
// Standing round the standing pole, looking up. Spots from the thin trunk
// (trunkZones), so even a short card has room for people.
function flankSpecs(kinds, wish) {
  return (Y) => {
    const zones = trunkZones(Y);
    const entry = entrySign(Y) < 0 ? zones.left : zones.right, far = entrySign(Y) < 0 ? zones.right : zones.left;
    const all = [];
    for (let i = 0; all.length < wish && (i < entry.length || i < far.length); i++) {
      if (entry[i] != null) all.push(entry[i]);
      if (far[i] != null && all.length < wish) all.push(far[i]);
    }
    return all.map((x, i) => ({ who: kinds[i % kinds.length], name: kinds[i % kinds.length] === "child" ? "child" : "villager", role: "flank", x, lag: i * 550 }));
  };
}
async function actFlank(Y, M, ms = 1700) {
  if (!(await holdPoses(Y, M.map((m) => [m, m.kind === "woman" ? "stand" : "look", toward(Y, m)]), ms))) return false;
  const first = M[0];
  if (first) nod(Y.run, first.a);
  return $(Y.C.wait(400));
}
async function actQuiet(Y, M) {
  if (!M.length) return false;
  if (!(await holdPoses(Y, M.map((m) => [m, m.kind === "woman" ? "stand" : "look", toward(Y, m)]), 1400))) return false;
  const near = M.reduce((a, b) => (Math.abs(b.a.x - Y.tx) < Math.abs(a.a.x - Y.tx) ? b : a));
  if (!(await holdPoses(Y, [[near, "push", toward(Y, near)]], 1000))) return false;
  return actFlank(Y, M, 700);
}
// Walking by the standing pole: in at one flank, a look up, across the
// front to the other flank, out. The child walks with the adult.
function walkBySpecs(kinds) {
  return (Y) => {
    const zones = trunkZones(Y);
    const entry = entrySign(Y) < 0 ? zones.left : zones.right, farList = entrySign(Y) < 0 ? zones.right : zones.left;
    return kinds.map((who, i) => ({
      who, name: who === "child" ? "child" : "villager", role: "walkby", x: entry[i] ?? farList[i], farX: farList[i] ?? entry[i], lag: i * 650, point: Y.p.scene === "pointWreath" && who === "child",
    })).filter((s) => s.x != null && s.farX != null && s.x !== s.farX);
  };
}
async function actWalkBy(Y, M) {
  const es = entrySign(Y);
  if (!(await holdPoses(Y, M.map((m) => [m, m.point ? "push" : m.kind === "woman" ? "push" : "look", toward(Y, m)]), 1200))) return false;
  if (!(await Promise.all(M.map((m, i) => Y.C.wait(i * 500).then((ok) => ok && m.farX != null && walkTo(Y, m, m.farX)).then((ok) => { if (ok) poseF(Y, m, m.point ? "push" : m.kind === "woman" ? "stand" : "look", toward(Y, m)); return ok; }))))) return false;
  if (!(await holdPoses(Y, M.map((m) => [m, m.point ? "push" : "stand", toward(Y, m)]), 1100))) return false;
  await Promise.all(M.map((m) => exitWalk(Y, m, -es)));
  return true;
}
// The birch by the house door, on its own card. The door spot is the
// first clear spot beside the house box, on the door side if it fits.
function doorSpot(Y) {
  // clear of the house, or null (bottom edge); never clamped into the birch
  const R = zoneList(Y.box, Y.L, 1), L = zoneList(Y.box, Y.L, -1);
  return R[0] ?? L[0] ?? null;
}
const otherSideSpot = (Y, x) => {
  const list = x > Y.tx ? zoneList(Y.box, Y.L, -1) : zoneList(Y.box, Y.L, 1);
  return list[0];
};
function doorSpecs(Y) {
  const x = doorSpot(Y);
  if (x == null) return [];
  const outp = [{ who: "womanA", name: "villager", role: "door", x }];
  if (Y.p.attend) { const lx = otherSideSpot(Y, x); if (lx != null && Math.abs(lx - x) >= 36) outp.push({ who: "manB", name: "villager", role: "door", x: lx, lag: 500 }); }
  return outp;
}
async function actDoor(Y, M) {
  if (!(await holdPoses(Y, M.map((m) => [m, "stand", toward(Y, m)]), 1500))) return false;
  M.forEach((m) => nod(Y.run, m.a));
  return $(Y.C.wait(400));
}
function setSpecs(Y) {
  const x = doorSpot(Y);
  if (x == null) return [];
  const outp = [Y.p.birch >= 2
    ? { who: "manA", name: "setter", role: "setter", x }
    : { who: "manA", name: "setter", role: "setter", carry: ["birchprop"], laden: true, x }];
  if (Y.p.attend) { const lx = otherSideSpot(Y, x); if (lx != null && Math.abs(lx - x) >= 36) outp.push({ who: "womanA", name: "villager", role: "door", x: lx, lag: 500 }); }
  return outp;
}
async function actSetBirch(Y, M) {
  const { run, C, p, S } = Y, setter = M.find((m) => m.role === "setter"), rest = M.filter((m) => m !== setter);
  if (!setter) return false;
  if (p.birch >= 2) {
    if (!(await holdPoses(Y, [[setter, "look", toward(Y, setter)], ...rest.map((m) => [m, "stand", toward(Y, m)])], 1400))) return false;
    nod(run, setter.a);
    return $(C.wait(400));
  }
  if (!(await holdPoses(Y, [[setter, "stand", toward(Y, setter)], ...rest.map((m) => [m, "stand", toward(Y, m)])], 500))) return false;
  propDrop(setter.a, "birchprop");
  setter.a.carry = null;
  const leanX = Math.round(Y.box.x0 + 52);
  const tossed = await C.toss(S.birchprop, 0, onActor(setter.a, [30, 20]), { x: leanX, y: Y.L.y }, 16, 650, { keep: true });
  if (!tossed) return false;
  tossed.style.transformOrigin = "50% 100%";
  tossed.style.transform = `${tossed.style.transform} rotate(-9deg)`;
  poseF(Y, setter, "stand", toward(Y, setter));
  if (!(await holdPoses(Y, [[setter, "stand", toward(Y, setter)]], 600))) return false;
  diaryMark(Y.D, "birch", true);
  if (!Y.bottom && birchOf(Y)) {
    // the house takes the birch over; without its card the tossed birch
    // stays where it was set to the end of the scene
    propSet(run, birchOf(Y), { f: birchFrameAt(Y.ctx, true) }, false);
    tossed.remove();
  }
  const sideS = Math.sign(setter.a.x - leanX) || 1;
  let backX = clampX(Y, setter.a.x + sideS * 42);
  if (backX > Y.box.x0 - 14 && backX < Y.box.x1 + 14) {
    backX = zoneList(Y.box, Y.L, sideS > 0 ? 1 : -1).find((x) => Math.abs(x - setter.a.x) >= 36) ?? backX;
  }
  if (Math.abs(backX - setter.a.x) > 8 && !(await walkTo(Y, setter, backX))) return false;
  poseF(Y, setter, "look", toward(Y, setter));
  if (!(await holdPoses(Y, [[setter, "look", toward(Y, setter)], ...rest.map((m) => [m, "stand", toward(Y, m)])], 1300))) return false;
  nod(run, setter.a);
  return $(C.wait(400));
}

// ---- one sequence
const atPole = (X, specs, act) => atStage(X, "pole", specs, act);
const SCENES = {
  guard: (X) => atPole(X, guardSpecs, actGuard),
  ready: (X) => atPole(X, readySpecs, actReady),
  raiseHalf: (X) => atPole(X, raiseSpecs, actRaise),
  raiseUp: (X) => atPole(X, raiseSpecs, actRaise),
  gatherFoot: (X) => atPole(X, X.p.attend ? attendSpecs : flankSpecs(["manA", "womanA", "manB", "womanB"], 4), X.p.attend ? actAttend : (Y, M) => actFlank(Y, M, 3000)),
  danceEve: (X) => atPole(X, X.p.attend ? attendSpecs : danceSpecs, X.p.attend ? actAttend : actDance),
  danceDay: (X) => atPole(X, X.p.attend ? attendSpecs : danceSpecs, X.p.attend ? actAttend : actDance),
  danceDayChild: (X) => atPole(X, X.p.attend ? attendSpecs : danceSpecs, X.p.attend ? actAttend : actDance),
  danceDayThin: (X) => atPole(X, X.p.attend ? attendSpecs : danceSpecs, X.p.attend ? actAttend : actDance),
  quietRing: (X) => atPole(X, X.p.attend ? attendSpecs : flankSpecs(["manA", "womanA", "manB"], 3), X.p.attend ? actAttend : actQuiet),
  lanternWalk: (X) => atPole(X, X.p.attend ? attendSpecs : walkBySpecs(["manA"]), X.p.attend ? actAttend : actWalkBy),
  lanternWalkEve: (X) => atPole(X, X.p.attend ? attendSpecs : walkBySpecs(["manB"]), X.p.attend ? actAttend : actWalkBy),
  walkBy: (X) => atPole(X, X.p.attend ? attendSpecs : walkBySpecs(["womanA"]), X.p.attend ? actAttend : actWalkBy),
  walkByChild: (X) => atPole(X, X.p.attend ? attendSpecs : walkBySpecs(["manA", "child"]), X.p.attend ? actAttend : actWalkBy),
  pointWreath: (X) => atPole(X, X.p.attend ? attendSpecs : walkBySpecs(["womanA", "child"]), X.p.attend ? actAttend : actWalkBy),
  pairDusk: (X) => atPole(X, X.p.attend ? attendSpecs : flankSpecs(["manA", "womanA"], 2), X.p.attend ? actAttend : (Y, M) => actFlank(Y, M, 1600)),
  setBirch: (X) => atStage(X, "birch", setSpecs, actSetBirch),
  lookBirch: async (X) => {
    const ok = await atStage(X, "birch", doorSpecs, actDoor);
    if (ok === false) return;
    await atPole(X, flankSpecs(["manA", "womanB"], 2), (Y, M) => actFlank(Y, M, 1500));
  },
};
async function play(run, ctx) {
  // one play, one scene; the scheduler calls again for the next
  const W = run.pv || (run.pv = { side: -1 });
  W.side = -W.side;
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "emDate", {});
  const p = plan(ctx, D.st);
  const X = { run, ctx, p, D, W, S: sprites(), side: W.side, look: LOOKS.of(ctx) };
  layPole(X);
  if (p.birch > 0) layBirch(X);
  await SCENES[p.scene](X);
}

defineSeason({
  id: "erster-mai-de",
  name: "Erster Mai",
  since: "0.3.3",
  aka: ["Tanz in den Mai", "Maibaum", "Tag der Arbeit"],
  cultures: ["germany"],
  date: DATE.fixed(5, 1),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 1 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a villager", select: '[data-sf-actor="villager"]' },
    decor: { name: "the maypole", id: "pole", min: 1 },
  },
  internals: {
    ART, EM_PAL, MAN, WOMAN, KID, PEOPLE, people, FRAME_OF, POLE_FRAMES, POLE_SNOW, POLE_FROST, BIRCH_FRAMES, HANDPOLE, BIRCHPROP,
    ANGLES, HALF, UP, PW2, PH2, FX, FY, PLEN, FOOT_PX,
    plan, poleStages, stepsBetween, stageOnCard, zoneList, poleFrameAt, birchFrameAt,
    trunkZones, guardSpecs, readySpecs, raiseSpecs, danceSpecs, attendSpecs, flankSpecs, walkBySpecs, doorSpot, doorSpecs, setSpecs,
  },
});
} // end of the show's own code
}

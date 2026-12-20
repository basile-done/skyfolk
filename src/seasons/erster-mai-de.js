// erster-mai-de: Erster Mai, the maypole raising on the eve (poles pushed up step by step through the day), the dance round the standing pole on 1 May, and a quiet square the day after
//
// The pole lies on trestles in the small hours and at dawn, is pushed to
// half-way in the morning and upright in the afternoon, and stands for the
// evening dance. What has been reached stays reached (the date's record);
// a fresh page begins with its hour's stage. On 1 May a ribboned birch
// with a blank heart stands by a house door on its own card, set there in
// the small hours. Weather changes pace, hands and framing only: smaller
// pushes in rain and wind, a steadier crew in a storm, caps in snow, and
// at least two people attending even in exceptional weather.

const EM_PAL = {
  ...PAL, c: "#e6c98a", t: "#b0824a", m: "#3f7f3a", p: "#24522c", q: "#7aa95c", h: "#a8506a",
}; // c cream trunk/wall, t tan shading, m/p/q greens, h plum top

// ---- the people: adults 14 x 20 art, the child 10 x 13 (scale 2). H hair
// (a cap on the child), J top, L trousers, B boots. Frames: walk 0-3, jump
// 4, slip 5, stand 6, push 7 (both arms up), carry 8 and the same arms in
// mid-stride 9 (the laden walk), look-up 10. The woman's sheet has ten
// frames: step-dance 7-8 and hands-up 9 in place of push/carry/look-up.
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
const MAN_ARMS = [
  {}, { 8: "..JJJJJJJJJJs.", 9: "..sJJJJJJJJ..." }, {}, { 8: "..JJJJJJJJJJs.", 9: "..sJJJJJJJJ..." },
  { 4: ".s..ssss..s...", 5: ".s.JJJJJJ.s...", 6: "..JJJJJJJJJJ.." },
  { 7: "sJJJJJJJJJJJJs", 8: "...JJJJJJJJ..." },
  {}, PUSH_ARMS, CARRY_ARMS, CARRY_ARMS, LOOK_ARMS,
];
const MAN = MAN_ARMS.map((a, i) => [...fr(MAN_TOP, a), ...(i === 9 ? WALK_LEGS[0] : i === 10 ? STAND_LEGS : WALK_LEGS[i] || (i === 4 ? JUMP_LEGS : i === 5 ? SLIP_LEGS : STAND_LEGS))]);
// The woman: long hair down the back, a skirt over the legs, step-dance feet.
const LONG_TOP = dots(MAN_TOP, [[3, 3, "H"], [3, 4, "H"], [3, 5, "H"], [3, 6, "H"], [3, 7, "H"], [3, 8, "H"], [3, 9, "H"], [3, 10, "H"], [11, 5, "H"], [11, 6, "H"], [11, 7, "H"], [11, 8, "H"]]);
const SKIRT0 = "..JJJJJJJJJJ..", SKIRT1 = ".JJJJJJJJJJJJ.";
const skirtLegs = (legs) => [SKIRT0, SKIRT1, legs[2], legs[3]];
const WOMAN_LEGS = [
  skirtLegs(WALK_LEGS[0]), skirtLegs(WALK_LEGS[1]), skirtLegs(WALK_LEGS[2]), skirtLegs(WALK_LEGS[3]),
  [SKIRT0, ...JUMP_LEGS.slice(1)], [SKIRT0, ...SLIP_LEGS.slice(1)], [SKIRT0, SKIRT1, "...LL....LL...", "..BBB....BBB.."],
  [SKIRT0, SKIRT1, "..LLL....LL...", ".BBB.....BB..."], [SKIRT0, SKIRT1, "...LL....LL...", "...BB....BBB.."],
  [SKIRT0, SKIRT1, "...LL....LL...", "..BBB....BBB.."],
];
const WOMAN_ARMS = [...MAN_ARMS.slice(0, 7), {}, {}, PUSH_ARMS];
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
const KID_ARMS = [
  {}, {}, {}, {},
  { 5: "s.JJJJJJ.s", 6: ".JJJJJJJJ." }, { 7: "sJJJJJJJJs" }, {},
  { 0: "..HHHHHH..", 1: ".sHHHHHHs.", 2: ".JHsssssJ.", 3: ".JHsssksJ.", 4: "..Jssss.J.", 5: "..JJJJJJ.." },
  { 6: "..JJJJJJss", 7: "..JJJJJJ.." }, { 6: "..JJJJJJss", 7: "..JJJJJJ.." },
  { 0: "..HHHHHH..", 1: "..HsssssBB", 2: "..Hsssks..", 3: "...ssss..." },
];
const KID = KID_ARMS.map((a, i) => [...fr(KID_TOP, a), ...(i === 9 ? KID_WALK[0] : i === 10 ? KID_STAND : KID_WALK[i] || (i === 4 ? KID_JUMP : i === 5 ? KID_SLIP : KID_STAND))]);
const STAND = 6, SLIP = 5, CARRY = 8;
const FRAME_OF = {
  man: { push: 7, look: 10, dance: [1, 3], clap: [7, 6] },
  woman: { push: 9, look: 6, dance: [7, 8], clap: [9, 6] },
  child: { push: 7, look: 10, dance: [1, 3], clap: [7, 6] },
};
// Who wears what: [grid, hair, top, trousers]; everyday clothes.
const PEOPLE = {
  manA: ["adult", "a", "u", "k"], manB: ["adult", "l", "e", "a"], manC: ["adult", "k", "d", "k"],
  womanA: ["long", "a", "h", "k"], womanB: ["long", "l", "y", "u"], child: ["kind", "a", "y", "u"],
};
const GRIDS = { adult: MAN, long: WOMAN, kind: KID };
const people = (who) => { const [g, H, J, L] = PEOPLE[who]; return tint(GRIDS[g], { H, J, L, B: "k" }); };

// ---- carried things: a pair of crossed poles 20 x 12, the hand pole for
// the bottom edge 6 x 34, and the setter's birch 12 x 20 with its heart.
const XPOLE = (() => {
  const g = grid(20, 12);
  line(g, 1, 1, 18, 10, "b"); line(g, 1, 10, 18, 1, "b");
  line(g, 2, 1, 18, 9, "t"); line(g, 2, 10, 18, 2, "t");
  px(g, 9, 5, "a"); px(g, 10, 5, "a"); px(g, 9, 6, "a"); px(g, 10, 6, "a");
  return out(g);
})();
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
// Where each sits on an adult (px on its painted grid, before mirroring).
const HOLD = { xpole: [13, -3], birchprop: [15, 6] };

// ---- the pole: one canvas 64 x 54 art, the foot planted at (16, 50) in
// every frame. Angles 0,10,20,30,45,60,75,90 degrees from the ground:
// lying frames rest on trestles, the middle frames stand on crossed-pole
// supports under the trunk. Frames run angle x wind (ribbons: limp, slight,
// streaming, flying) x hot (the treetop droops). Treetop greens, a wreath
// ring with red and yellow dots below it, five ribbon tails.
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
  const dx = Math.cos(a), dy = -Math.sin(a), tipX = FX + PLEN * dx, tipY = FY + PLEN * dy;
  const at = (t) => [FX + t * dx, FY + t * dy];
  // the trunk: cream with a tan shading line along its underside, sparse knots
  const sx = Math.round(Math.sin(a)), sy = Math.round(Math.cos(a)), wide = angleIdx <= 3;
  for (let t = 0; t <= PLEN; t++) {
    const [x, y] = at(t), X = Math.round(x), Y = Math.round(y);
    px(g, X, Y, "c");
    if (wide) { px(g, X + sx, Y + sy, "c"); px(g, X + 2 * sx, Y + 2 * sy, "t"); }
    else px(g, X + sx, Y + sy, "t");
    if (t === 12 || t === 24) px(g, X, Y, "a");
  }
  // the planted foot block
  for (let y = FY; y <= FY + 2; y++) for (let x = FX - 1; x <= FX + 2; x++) px(g, x, y, "a");
  // trestles under a near-lying trunk, crossed supports under a rising one
  // (drawn over the trunk's shading line, so they read under it)
  if (angleIdx <= 2) {
    for (const t of [18, 34]) {
      const [gx, gy] = at(t), cx = Math.round(gx);
      for (let y = Math.round(gy) + 1; y <= FY + 2; y++) for (let x = cx - 2; x <= cx + 2; x++) px(g, x, y, y === Math.round(gy) + 1 ? "a" : "b");
    }
  } else if (angleIdx < UP) {
    for (const off of [10, 24]) {
      const gx = FX + off;
      if (gx >= tipX - 3) continue;
      const topY = Math.round(FY - off * Math.tan(a)) + 2;
      if (topY > FY - 7) continue;
      line(g, gx - 5, FY + 1, gx + 5, topY, "b"); line(g, gx - 5, topY, gx + 5, FY + 1, "b");
      px(g, gx, Math.round((topY + FY) / 2), "a"); px(g, gx + 1, Math.round((topY + FY) / 2), "a");
    }
  }
  // the treetop blob past the tip, drooping when hot
  const [tx0, ty0] = at(PLEN + 1);
  for (let oy = -5; oy <= 4; oy++) for (let ox = -6; ox <= 6; ox++) {
    if ((ox / 6) ** 2 + (oy / 5) ** 2 > 1) continue;
    if (angleIdx < UP && ox > 3) continue;
    const wilt = hot && oy >= 2 && Math.abs(ox) >= 4;
    px(g, Math.round(tx0) + ox, Math.round(ty0) + oy, wilt ? "q" : hot ? ((ox + oy) % 3 ? "q" : "y") : (ox + oy) % 3 ? "m" : (ox - oy) % 4 ? "p" : "q");
  }
  if (hot) for (const s of [-5, 5]) for (let j = 0; j < 3; j++) px(g, Math.round(tx0) + s, Math.round(ty0) + 4 + j, "q");
  // the wreath ring below the top: greens with red and yellow dots
  const [wx, wy] = at(PLEN - 9), WXX = Math.round(wx), WYY = Math.round(wy);
  for (let oy = -6; oy <= 6; oy++) for (let ox = -6; ox <= 6; ox++) {
    const d2 = ox * ox + oy * oy;
    if (d2 < 16 || d2 > 40) continue;
    const ch = (ox + oy) % 5 === 0 ? "r" : (ox - oy) % 7 === 0 ? "y" : (ox * oy) % 2 ? "m" : "p";
    px(g, WXX + ox, WYY + oy, ch);
    if (ch === "r" || ch === "y") px(g, WXX + ox, WYY + oy + 1, ch);
  }
  // five ribbon tails from the wreath, by wind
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
// Snow and frost lying where it settles on the trunk and the treetop, per
// angle (overlays on the pole's own grid, painted without an outline).
function poleCap(angleIdx, ch, dense) {
  const g = grid(PW2, PH2), a = (ANGLES[angleIdx] * Math.PI) / 180;
  const dx = Math.cos(a), dy = -Math.sin(a);
  for (let t = 2; t <= PLEN + 2; t += dense ? 1 : 2) {
    const X = Math.round(FX + t * dx), Y = Math.round(FY + t * dy);
    px(g, X, Y - 1, ch);
    if (angleIdx === UP) px(g, X - 1, Y, ch);
  }
  const [tx0, ty0] = at2(angleIdx);
  for (let ox = -5; ox <= 5; ox++) {
    const top = Math.round(ty0 - 5 * Math.sqrt(Math.max(0, 1 - (ox / 6) ** 2)));
    px(g, Math.round(tx0) + ox, top, ch);
    if (dense) px(g, Math.round(tx0) + ox, top + 1, ch);
  }
  return out(g);
}
const at2 = (angleIdx) => { const a = (ANGLES[angleIdx] * Math.PI) / 180; return [FX + (PLEN + 2) * Math.cos(a), FY - (PLEN + 2) * Math.sin(a)]; };
const POLE_SNOW = ANGLES.map((_, i) => poleCap(i, "n", true));
const POLE_FROST = ANGLES.map((_, i) => poleCap(i, "g", false));

// ---- the birch at a house: 34 x 30 art on its own card. Frames 0-2 the
// house alone, 3-5 the birch leaning by the door; each in plain, frost and
// wilted (hot) looks. White trunk, black bark dashes, coloured bows, one
// solid red heart with nothing written on it.
const BW2 = 34, BH2 = 30;
function birchArt(withBirch, variant) {
  const g = grid(BW2, BH2);
  for (let y = 3; y <= 8; y++) for (let x = 1 + y; x <= 23 - y; x++) px(g, x, y, variant === 1 && y === 3 ? "g" : "a");
  for (let x = 0; x <= 24; x++) px(g, x, 8, "a");
  for (let y = 9; y <= 27; y++) for (let x = 2; x <= 22; x++) px(g, x, y, variant === 1 && (x * 7 + y * 3) % 11 === 0 ? "g" : "c");
  for (let y = 9; y <= 27; y++) { px(g, 2, y, "t"); px(g, 22, y, "t"); }
  for (let y = 13; y <= 17; y++) for (let x = 5; x <= 9; x++) px(g, x, y, x === 7 || y === 15 ? "a" : "v");
  for (let y = 19; y <= 27; y++) for (let x = 16; x <= 20; x++) px(g, x, y, x === 16 || x === 20 || y === 19 ? "a" : "b");
  px(g, 19, 23, "y");
  for (let x = 1; x <= 23; x++) px(g, x, 28, "t");
  if (withBirch) {
    line(g, 28, 28, 25, 7, "n"); line(g, 29, 28, 26, 7, "n");
    for (const y of [11, 15, 19, 23]) { px(g, 28, y, "k"); px(g, 27, y + 1, "k"); }
    line(g, 26, 12, 22, 8, "n"); line(g, 27, 16, 31, 12, "n"); line(g, 26, 9, 29, 5, "n");
    const leaf = variant === 2 ? "q" : "m";
    for (let y = 3; y <= 10; y++) for (let x = 21; x <= 32; x++) {
      if ((x - 26.5) ** 2 / 30 + (y - 6.5) ** 2 / 16 <= 1 && (x * 5 + y * 7) % (variant === 2 ? 3 : 2)) px(g, x, y, variant === 2 && (x + y) % 3 ? "y" : (x + y) % 2 ? leaf : "p");
    }
    if (variant === 2) { px(g, 22, 10, "y"); px(g, 31, 9, "y"); px(g, 26, 11, "q"); }
    for (const [x, y, ch] of [[24, 13, "r"], [30, 15, "y"], [24, 20, "u"], [30, 22, "r"]]) { px(g, x, y, ch); px(g, x + 1, y, ch); }
    const heart = [".rr.rr.", "rrrrrrr", "rrrrrrr", ".rrrrr.", "..rrr..", "...r..."];
    heart.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, 23 + x, 16 + y, y === 5 ? "d" : "r"); }));
  }
  return out(g);
}
const BIRCH_FRAMES = [0, 1, 2, 3, 4, 5].map((i) => birchArt(i >= 3, i % 3));
const birchFrameAt = (ctx, withBirch) => (withBirch ? 3 : 0) + (ctx.band === "freezing" ? 1 : ctx.band === "hot" ? 2 : 0);
// The pole's foot in painted px from the decoration box's left (the trunk
// stands there in the upright frame; the box is the sprite's painted size).
const FOOT_PX = (FX + 2) * 2;

const PV = (frames, o = {}) => ({ frames, pal: EM_PAL, ...o });
const over = (frames) => PV(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).map((who) => [who, PV(people(who))])),
  ...Object.fromEntries(Object.entries(GRIDS).flatMap(([g, f]) => [[`${g}Snow`, over(snowTop(f, { rel: true }))], [`${g}Shades`, over(shadesOn(f, shadesAt([], true)))]])),
  pole: PV(POLE_FRAMES), poleSnow: over(POLE_SNOW), poleFrost: over(POLE_FROST),
  birch: PV(BIRCH_FRAMES), birchSnow: over(snowTop(BIRCH_FRAMES, { rel: true, maxRow: BH2 })),
  xpole: PV([XPOLE]), handpole: PV([HANDPOLE]), birchprop: PV([BIRCHPROP]),
};
const sprites = lazyArt(ART);

// ---- the plan (pure). st is what the date has seen: pole (1 reached
// half-way, 2 reached upright), birch (set). A fresh record starts each
// hour at the stage its hour starts with: lying in the small hours and at
// dawn, half-way on a fresh afternoon, upright from dusk.
function cellOf(ctx) {
  if (ctx.phase === "night") return smallHours(ctx) ? 0 : 5;
  return { dawn: 1, morning: 2, afternoon: 3, dusk: 4 }[ctx.phase] ?? 2;
}
const SCENE_TABLE = {
  lead: ["guard", "ready", "raiseHalf", "raiseUp", "gatherFoot", "danceEve"],
  day: ["setBirch", "lookBirch", "danceDay", "danceDayChild", "danceDayThin", "quietRing"],
  after: ["lanternWalk", "walkBy", "walkByChild", "pointWreath", "pairDusk", "lanternWalkEve"],
};
// Where the child is, by part and cell: never in the small hours.
const CHILD_AT = {
  lead: [false, false, "side", "side", false, "side"],
  day: [false, false, "side", "dancer", "side", false],
  after: [false, false, "walker", "walker", false, false],
};
const DANCERS_WISH = { danceEve: 5, danceDay: 5, danceDayChild: 5, danceDayThin: 4 };
function poleStages(ctx, st, cell) {
  if (ctx.part !== "lead") return { start: UP, target: UP };
  if (cell <= 1) return { start: 0, target: 0 };
  if (cell === 2) return st.pole >= 1 ? { start: HALF, target: HALF } : { start: 0, target: HALF };
  if (cell === 3) return st.pole >= 2 ? { start: UP, target: UP } : { start: HALF, target: UP };
  return { start: UP, target: UP };
}
function stepsBetween(start, target, small) {
  if (target <= start) return [start];
  const seg = target === HALF ? [0, 1, 2, 3, 4] : [4, 5, 6, 7];
  const from = seg.indexOf(start), part = seg.slice(from);
  return small ? part : part.filter((_, i) => i % 2 === 0 || i === part.length - 1);
}
function plan(ctx, st = {}) {
  const cell = cellOf(ctx), f = ctx.family, band = ctx.band;
  const scene = SCENE_TABLE[ctx.part] ? SCENE_TABLE[ctx.part][cell] : "danceDay";
  const { start, target } = poleStages(ctx, st, cell);
  const slow = f === "rain" || f === "storm" || windOf(ctx) >= 2;
  const birch = ctx.part === "lead" ? 0 : ctx.part === "after" || cell > 0 || st.birch ? 2 : 1;
  // today's birch story: being set (1) only in the day's small hours
  const birchNow = ctx.part === "day" && cell === 0 && !st.birch ? 1 : birch === 1 ? 2 : birch;
  return {
    cell, scene, poleStart: start, poleTarget: target,
    steps: stepsBetween(start, target, slow && cell === 2),
    holdMs: f === "storm" ? 2400 : slow ? 2000 : 1300,
    markPole: ctx.part === "lead" && cell === 2 && target === HALF ? 1 : ctx.part === "lead" && cell === 3 && target === UP ? 2 : 0,
    birch: birchNow, wind: windOf(ctx), slow, attend: f === "exceptional",
    child: (CHILD_AT[ctx.part] || [])[cell] || false,
    dancersWish: DANCERS_WISH[scene] || 0, clappersWish: 2,
    snow: f === "snow", frost: band === "freezing", hot: band === "hot",
    back: band === "hot" ? 16 : band === "warm" ? 8 : 0,
    glowFoot: f === "fog" || lampsLit(ctx),
    minFigures: f === "exceptional" ? 2 : 1,
  };
}
// How many dancers the leg holds in a chain, centres 36 px apart.
const danceN = (legLen, wish) => Math.max(0, Math.min(wish, Math.floor(Math.max(0, legLen - 28) / 36) + 1));

// ---- where figures stand: from the decoration's real box and the whole
// card leg, never from a short leg. Spots keep 10 px clear beyond both box
// edges and stand at least figW+8 px apart, so nobody stands on the
// decoration or on another figure, wherever on its card the decoration
// slid. Fill order: entry-side zone nearest the box, far zone nearest,
// then outward in turn; side -1 reverses the order only.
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
function spotsFor(box, leg, n, side = 1, figW = 28) {
  const entry = zoneList(box, leg, side > 0 ? -1 : 1, figW), far = zoneList(box, leg, side > 0 ? 1 : -1, figW), outp = [];
  for (let i = 0; outp.length < n && (i < entry.length || i < far.length); i++) {
    if (i < entry.length) outp.push(entry[i]);
    if (i < far.length && outp.length < n) outp.push(far[i]);
  }
  return outp;
}
const figN = (box, leg, max, figW = 28) => Math.min(max, zoneList(box, leg, -1, figW).length + zoneList(box, leg, 1, figW).length);

// ---- the two decorations, each on its own card. The pole card is chosen
// for a blank stretch above it (blankFirst inside pickCard) with room for
// the full height; the birch's house takes another card. Choices are kept
// by card element for the window, as DECOR redraws at every scroll.
function poleCard(run, W) {
  const all = DECOR.forDecor(run.owner), kept = W.poleEl && all.find((c) => c.el === W.poleEl);
  if (kept) return kept;
  const up = upperCards(all, 130), own = ownCard(run);
  const c = pickCard(up.filter((q) => q.width >= 230), 170, { room: 112, own, tall: 116 }) || pickCard(up, 132, { room: 72, own, tall: 116 });
  if (c) W.poleEl = c.el;
  return c;
}
function birchCard(run, W) {
  const all = DECOR.forDecor(run.owner), kept = W.birchEl && all.find((c) => c.el === W.birchEl && c.el !== W.poleEl);
  if (kept) return kept;
  const up = upperCards(all, 120).filter((q) => q.el !== W.poleEl), own = ownCard(run);
  const c = pickCard(up.filter((q) => q.width >= 160), 80, { room: 60, own, tall: 68 }) || pickCard(up, 72, { room: 40, own });
  if (c) W.birchEl = c.el;
  return c;
}
function poleDraw(X) {
  return (box) => {
    const S = X.S, b = box.data;
    let h = `<div class="em-pole-in" style="position:absolute;left:0;top:0;width:${S.pole.w}px;height:${S.pole.h}px;transform-origin:${FOOT_PX}px 100%">`;
    h += frameHtml(S.pole, b.f, 0, 0);
    if (b.snow) h += frameHtml(S.poleSnow, b.angle, 2, 2);
    if (b.frost) h += frameHtml(S.poleFrost, b.angle, 2, 2);
    h += "</div>";
    if (b.glow) h += steadyGlowHtml(72, FOOT_PX, box.h - 10, { opacity: 0.45 });
    box.el.innerHTML = h;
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
  W.pole = run.decorate({
    id: "pole", zone: "centre-top", at: 0.5, w: S.pole.w, h: S.pole.h, inset: 8, sink: 2,
    pick: onCardEl(c.el), reach: turnReach(S.pole.w, S.pole.h, [14], { origin: [FOOT_PX, S.pole.h] }),
    draw: poleDraw(X), grow: fadeIn, leave: fadeOut, data,
    drawn: (box) => { if (box.data.wind >= 2 && box.data.angle >= HALF) { const el = box.el.querySelector(".em-pole-in"); if (el) sway(el, box.data.wind, { k: 0.35, origin: `${FOOT_PX}px 100%` }); } },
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
      if (box.data.snow) h += frameHtml(S.birchSnow, box.data.f, 2, 2);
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
    speed: s.speed, dress: (el) => LOOKS.dress(run, el, lk, {
      umbrella: kid ? [1, -20] : [3, -17], strips: { snow: S[`${g}Snow`], shades: S[`${g}Shades`] }, glow: 90, mouth: kid ? [5, 10] : [7, 13],
    }),
  });
  const m = { ...s, a, kind: kid ? "child" : g === "long" ? "woman" : "man", props: {} };
  for (const k of s.carry || []) m.props[k] = run.wear(a.el, S[k], HOLD[k][0], HOLD[k][1], k);
  if (s.laden) a.carry = CARRY;
  return m;
}
const toward = (Y, m) => Math.sign(Y.tx - m.a.x) || 1;
const poseF = (Y, m, what, dir) => Y.C.pose(m.a, what === "stand" ? STAND : FRAME_OF[m.kind][what], dir != null ? dir : m.a.d);
function holdPoses(Y, list, ms, every) { return $(Y.C.hold(list.map(([m, what, dir]) => [m.a, what === "stand" ? STAND : Array.isArray(FRAME_OF[m.kind][what]) ? FRAME_OF[m.kind][what] : FRAME_OF[m.kind][what], dir != null ? dir : m.a.d]), ms, every)); }
const walkTo = (Y, m, x) => $(Y.C.walk(m.a, Y.L, onLeg(Y.L, x)));
const pace = (X) => {
  const k = X.look.hurry ? 1.5 : 1;
  return { speed: 70 * k * (X.ctx.family === "rain" ? 0.8 : 1), cycle: (X.ctx.family === "rain" ? 560 : 480) / k };
};
// A figure comes to its spot: dropped in past the centre, walked in from
// the entry side (one slip on ice on a long way), or, along the bottom,
// faded in at the edge and walked in.
async function enter(Y, m) {
  const { C, run, L } = Y;
  if (!(await C.wait(m.lag || 0))) return false;
  const dir = legDir(L), past = (m.x - Y.tx) * dir > 0;
  if (m.creep) {
    C.place(m.a, legHi(Y) + 34, L.y, -1);
    if (!(await walkTo(Y, m, m.x))) return false;
    C.pose(m.a, STAND, toward(Y, m));
    return true;
  }
  if (Y.bottom) {
    const ex = dir > 0 ? L.x0 - 30 : L.x1 + 30;
    C.place(m.a, ex, L.y, dir);
    const kf = [{ opacity: 0, transform: C.at(m.a, ex, L.y).transform }, { opacity: 1, transform: C.at(m.a, ex, L.y).transform }];
    run.fx(m.a.el, kf, { duration: 500, fill: "backwards" });
    if (!(await walkSlip(Y, m, m.x))) return false;
  } else if (past) {
    if (!(await C.drop(m.a, L, m.x, toward(Y, m)))) return false;
  } else if (!(await walkRoute(C, [L], m, 0, m.x, { slip: (mm) => { if (Y.look.slip && !Y.slipped) { Y.slipped = true; return true; } return false; } }))) return false;
  C.pose(m.a, STAND, toward(Y, m));
  return true;
}
async function walkSlip(Y, m, x1) {
  const { C, L } = Y, a = m.a, d = Math.sign(x1 - a.x) || a.d;
  if (Y.look.slip && !Y.slipped && Math.abs(x1 - a.x) > 120) {
    Y.slipped = true;
    if (!(await walkTo(Y, m, a.x + d * 40))) return false;
    C.pose(a, SLIP, d);
    const x0 = a.x; a.x += d * 30;
    if (!(await C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], 650, "ease-out")) || !(await C.wait(200))) return false;
  }
  return walkTo(Y, m, x1);
}
async function enterAll(Y, M) {
  return (await Promise.all(M.map((m) => enter(Y, m)))).every(Boolean);
}
function leaveAll(Y, M, dirOf) {
  return Promise.all(M.map((m, i) => !m.gone && Y.C.wait(i * 280).then((ok) => ok && Y.C.exit(m.a, dirOf ? dirOf(m) : Math.sign(m.a.x - Y.tx) || -legDir(Y.L)))));
}
// One scene at a decoration: a castPass on the card the decoration stands
// on (its real box and the whole card leg), or along the bottom edge
// with a virtual box at the screen's middle when the cards leave no room
// for figures (one row, no cards). makeSpecs(Y) returns the cast with
// its spot in m.x; act(Y, M) plays it.
async function atStage(X, which, makeSpecs, act) {
  const { run, W } = X, d = which === "pole" ? poleOf(X) : birchOf(X), box0 = d && firstBox(d);
  const h = which === "pole" ? 88 : 56;
  const pl = d && DECOR.forPass(run.owner).length >= 2 ? propLeg(run, d, h) : null;
  const onCard = !!(pl && pl.leg && pl.box && box0 && pl.box.card.el === box0.card.el);
  const leg0 = cardLegRaw(pl, X.side);
  const Y0 = {
    ...X, bottom: !onCard,
    L: onCard ? leg0 : { c: null, x0: 24, x1: innerWidth - 24, y: innerHeight - 4 },
    box: onCard ? boxOf(box0) : { x0: innerWidth / 2 - 58, x1: innerWidth / 2 + 58 },
    tx: onCard && which === "pole" ? box0.x + FOOT_PX : onCard ? box0.x + box0.w / 2 : innerWidth / 2,
    decor: d,
  };
  return castPass(run, { side: X.side, legs: onCard ? [Y0.L] : null, stand: STAND, ...pace(X) }, async (C) => {
    const Y = { ...Y0, C };
    const M = makeSpecs(Y).filter(Boolean).map((s) => member(Y, s));
    if (!(await enterAll(Y, M))) return;
    if ((await act(Y, M)) === false) return;
    await leaveAll(Y, M);
  });
}
const boxOf = (b) => ({ x: b.x, y: b.y, w: b.w, h: b.h, x0: b.x, x1: b.x + b.w, card: b.card });
function cardLegRaw(pl, side) {
  if (!pl) return null;
  const L = pl.leg, dir = side > 0 ? 1 : -1;
  return { c: L.c, y: L.y, x0: dir > 0 ? Math.min(L.x0, L.x1) : Math.max(L.x0, L.x1), x1: dir > 0 ? Math.max(L.x0, L.x1) : Math.min(L.x0, L.x1) };
}
const legLo = (Y) => Math.min(Y.L.x0, Y.L.x1), legHi = (Y) => Math.max(Y.L.x0, Y.L.x1);
const entrySign = (Y) => (legDir(Y.L) > 0 ? -1 : 1);
const spotsSide = (Y, sign, n) => zoneList(Y.box, Y.L, sign).slice(0, n);
const expBox = (Y) => ({ ...Y.box, x0: Y.box.x0 - Y.p.back, x1: Y.box.x1 + Y.p.back });
const spotsStd = (Y, n) => spotsFor(expBox(Y), Y.L, n, Y.side);
const clampX = (Y, x, pad = 18) => Math.max(legLo(Y) + pad, Math.min(legHi(Y) - pad, Math.round(x)));
const farEdge = (Y, sign) => (sign > 0 ? legHi(Y) + 50 : legLo(Y) - 50);
async function exitWalk(Y, m, sign) {
  if (!(await walkTo(Y, m, farEdge(Y, sign)))) return false;
  m.gone = true;
  return Y.C.exit(m.a, sign);
}

// ---- guards in the small hours, and the dawn change-over
function guardSpecs(Y) {
  const flank = spotsFor(Y.box, Y.L, 2, Y.side);
  const g1 = spotsSide(Y, -1, 1)[0] ?? flank[0], g2 = spotsSide(Y, 1, 1)[0] ?? flank[1] ?? flank[0];
  const outp = [
    { who: "manA", name: "guard", role: "guard", x: g1 },
    { who: "manB", name: "guard", role: "guard", x: g2, lag: 400 },
  ];
  if (!Y.p.attend) {
    const hi = legHi(Y);
    for (const [who, x] of [["manC", hi - 24], ["manB", hi - 62]]) {
      if (x != null && Math.abs(x - g2) >= 36 && outp.every((s) => s.role !== "sneak" || Math.abs(x - s.x) >= 36)) outp.push({ who, name: "sneak", role: "sneak", creep: true, speed: 36, x, lag: 900 + outp.length * 300 });
    }
  }
  return outp.filter((s) => s.x != null);
}
async function actGuard(Y, M) {
  const { run } = Y, guards = M.filter((m) => m.role === "guard"), sneaks = M.filter((m) => m.role === "sneak");
  if (Y.p.snow || Y.p.frost) guards.forEach((m) => bob(run, m.a, [0, -2, 0], { duration: 520, iterations: 3 }));
  if (!(await holdPoses(Y, guards.map((m) => [m, "stand", toward(Y, m)]), 900))) return false;
  if (sneaks.length) {
    sneaks.forEach((m) => poseF(Y, m, "stand", toward(Y, m)));
    const gr = guards.reduce((a, b) => (b.a.x > a.a.x ? b : a)), sn = sneaks[0];
    if (!(await walkTo(Y, gr, (gr.a.x + sn.a.x) / 2))) return false;
    const gd = Math.sign(sn.a.x - gr.a.x) || 1;
    if (!(await holdPoses(Y, [[gr, "stand", gd], ...sneaks.map((m) => [m, "stand", -gd])], 1200))) return false;
    await Promise.all(sneaks.map(async (m) => { if (await walkTo(Y, m, legHi(Y) + 40)) { m.gone = true; await Y.C.exit(m.a, 1); } }));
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
  const flank = spotsFor(Y.box, Y.L, 2, Y.side);
  const g1 = spotsSide(Y, -1, 1)[0] ?? flank[0], g2 = spotsSide(Y, 1, 1)[0] ?? flank[1] ?? flank[0];
  const right = spotsSide(Y, 1, 3);
  return [
    { who: "manA", name: "guard", role: "guard", x: g1 },
    { who: "manB", name: "guard", role: "guard", x: g2, lag: 400 },
    { who: "manA", name: "raiser", role: "raiser", carry: ["xpole"], x: right[0], lag: 500 },
    { who: "manB", name: "raiser", role: "raiser", x: right[1], lag: 900 },
  ].filter((s) => s.x != null);
}

// ---- the raising: the trunk turns round its foot in clear pushes, the
// crossed poles under it, the crews below them with arms up. Each push
// sets the next frame (no dip), holds, then the crews step in a little.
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
  const zones = trunkZones(Y), right = zones.right, left = zones.left;
  const onN = Y.p.attend ? 1 : Y.p.scene === "raiseUp" ? 3 : 2, kinds = ["manB", "womanA", "manA"];
  const outp = [], used = new Set();
  const takeOn = (x, who) => { if (x != null && !used.has(x)) { used.add(x); outp.push({ who, name: "villager", role: "onlooker", x, lag: 500 + used.size * 500 }); } };
  if (Y.p.attend) takeOn(left[0] ?? right[0], "womanA");
  else for (let i = 0; i < onN; i++) takeOn(left[i] ?? right[right.length - 1 - i], kinds[i]);
  // the crew takes the spots nearest the box that are left, on whichever
  // side has them: at a card's end the whole crew stands on one side.
  const pool = [];
  {
    const restL = left.filter((x) => !used.has(x));
    for (let i = 0; i < Math.max(right.length, restL.length); i++) {
      if (right[i] != null && !used.has(right[i])) pool.push(right[i]);
      if (restL[i] != null && !used.has(restL[i])) pool.push(restL[i]);
    }
  }
  const nRaiser = Y.p.attend ? 2 : 4;
  ["manA", "manB", "manC", "manB"].slice(0, nRaiser).forEach((who, i) => {
    const x = pool[i];
    if (x != null) { used.add(x); outp.push({ who, name: "raiser", role: "raiser", carry: i % 2 ? [] : ["xpole"], x, lag: i * 450 }); }
  });
  if (!Y.p.attend && Y.p.child) {
    const x = pool[nRaiser] ?? left.find((v) => !used.has(v));
    if (x != null) outp.push({ who: "child", name: "child", role: "onlooker", x, lag: 1600 });
  }
  return outp;
}
async function actRaise(Y, M) {
  const { run, C, p } = Y;
  const raisers = M.filter((m) => m.role === "raiser"), watchers = M.filter((m) => m.role === "onlooker");
  const hand = Y.bottom ? await handPoleStart(Y) : null;
  if (Y.bottom && !hand) return false;
  const pushList = () => [...raisers.map((m) => [m, "push", toward(Y, m)]), ...watchers.map((m) => [m, m.kind === "woman" ? "stand" : "look", toward(Y, m)])];
  if (p.attend) {
    const both = Promise.all([hand ? hand.to(p.poleStart) : Promise.resolve(true), holdPoses(Y, pushList(), 2400)]);
    if ((await both) === false) { if (hand) hand.el.remove(); return false; }
    if (hand) hand.el.remove();
    watchers.forEach((m) => nod(run, m.a));
    return $(C.wait(400));
  }
  for (const idx of p.steps.slice(1)) {
    const d = poleOf(Y);
    if (d) propSet(run, d, { f: poleFrameAt(Y.ctx, idx), angle: idx }, false);
    if (idx === p.poleTarget && p.markPole) diaryMark(Y.D, "pole", p.markPole);
    const both = await Promise.all([hand ? hand.to(idx) : Promise.resolve(true), holdPoses(Y, pushList(), p.holdMs)]);
    if (both === false) { if (hand) hand.el.remove(); return false; }
    const stepIn = await Promise.all(raisers.map(async (m) => {
      const was = m.a.x, to = m.x < Y.tx ? Math.min(m.a.x + 14, Y.tx - 20) : Math.max(m.a.x - 14, Y.tx + 20);
      if (Math.abs(to - was) > 4 && await walkTo(Y, m, clampX(Y, to, 14))) poseF(Y, m, "push", toward(Y, m));
      return true;
    }));
    if (stepIn === false) { if (hand) hand.el.remove(); return false; }
  }
  if (p.steps.length < 2 && !(await holdPoses(Y, pushList(), 1800))) { if (hand) hand.el.remove(); return false; }
  if (hand) hand.el.remove();
  if (!(await holdPoses(Y, pushList(), 900))) return false;
  watchers.forEach((m) => nod(run, m.a));
  return $(C.wait(400));
}

// ---- the dance: a chain hand in hand crosses in front of the pole, turns
// at the far flank and comes back, while the clappers stand to the side.
// Crossing the thin trunk while moving is the dance; nobody stands still
// on it, and the flank spots keep the figures clear of each other.
// Spots measured from the trunk itself, 26 px clear of it and 36 px
// apart: the upright trunk is thin, so the chain can gather along the
// whole leg on either side of it and still stand clear of it and of
// each other, wherever on its card the pole slid.
function trunkZones(Y) {
  const left = [], right = [];
  for (let x = Math.round(Y.tx - 26); x >= legLo(Y) + 14; x -= 36) left.push(x);
  for (let x = Math.round(Y.tx + 26); x <= legHi(Y) - 14; x += 36) right.push(x);
  return { left, right };
}
function danceSpecs(Y) {
  const len = legHi(Y) - legLo(Y), zones = trunkZones(Y);
  const startSign = zones.left.length >= zones.right.length ? -1 : 1, farSign = -startSign;
  const startList = startSign < 0 ? zones.left : zones.right, farList = farSign < 0 ? zones.left : zones.right;
  const N = Math.min(danceN(len, Y.p.dancersWish), startList.length, farList.length);
  let clapList = farList.slice(N, N + Y.p.clappersWish), clapSideList = farList;
  if (clapList.length < Y.p.clappersWish) {
    const alt = startList.slice(N, N + Y.p.clappersWish);
    if (alt.length > clapList.length) { clapList = alt; clapSideList = startList; }
  }
  const childAt = Y.p.child === "dancer" && N >= 2 ? N - 1 : -1;
  const kinds = ["womanA", "manA", "womanB", "manB", "manC", "womanA"];
  const outp = [];
  for (let i = 0; i < N; i++) {
    outp.push({ who: childAt === i ? "child" : kinds[i % kinds.length], name: childAt === i ? "child" : "villager", role: "dancer", noUmbrella: true, speed: Y.ctx.family === "storm" ? 42 : undefined, x: startList[i], far: farList[i], home: startList[i], lag: i * 450 });
  }
  clapList.forEach((x, i) => outp.push({ who: i % 2 ? "womanB" : "manB", name: "villager", role: "clapper", x, lag: 300 + i * 500 }));
  if (Y.p.child === "side") {
    const used = new Set(outp.map((s) => s.x));
    const cx2 = clapSideList.find((x) => !used.has(x)) ?? [...zones.left, ...zones.right].find((x) => !used.has(x));
    if (cx2 != null) outp.push({ who: "child", name: "child", role: "clapper", x: cx2, lag: 1400 });
  }
  return outp;
}
async function actDance(Y, M) {
  const { C } = Y;
  const dancers = M.filter((m) => m.role === "dancer"), clappers = M.filter((m) => m.role === "clapper");
  let danceDone = false;
  const clapLoop = (async () => {
    for (let i = 0; i < 44 && !danceDone; i++) {
      if (!(await holdPoses(Y, clappers.map((m) => [m, "clap", toward(Y, m)]), 520, 260))) break;
    }
    return true;
  })();
  const cross = (key) => Promise.all(dancers.map((m, i) => C.wait(i * 480).then((ok) => ok && walkTo(Y, m, m[key])).then((ok) => { if (ok) poseF(Y, m, "stand", toward(Y, m)); return ok; })));
  if ((await cross("far")) === false) { danceDone = true; await clapLoop; return false; }
  const turn = Y.ctx.family === "storm" ? "stand" : "dance";
  if (!(await holdPoses(Y, dancers.map((m) => [m, turn, toward(Y, m)]), Y.ctx.family === "storm" ? 900 : 800, 300))) { danceDone = true; await clapLoop; return false; }
  if ((await cross("home")) === false) { danceDone = true; await clapLoop; return false; }
  if (!(await holdPoses(Y, dancers.map((m) => [m, turn, toward(Y, m)]), 700, 300))) { danceDone = true; await clapLoop; return false; }
  danceDone = true;
  await clapLoop;
  return holdPoses(Y, M.map((m) => [m, "stand", toward(Y, m)]), 800);
}
// Exceptional weather, and the quiet hours after: two people attend to
// the pole, flank to flank, looking up as they go.
function attendSpecs(Y) {
  const zones = trunkZones(Y);
  const l = zones.left[0] ?? zones.right[1], r = zones.right[0] ?? zones.left[1];
  return [
    { who: "manA", name: "villager", role: "attend", x: l, other: r },
    { who: "womanA", name: "villager", role: "attend", x: r, other: l, lag: 500 },
  ].filter((s) => s.x != null && s.other != null && s.x !== s.other);
}
async function actAttend(Y, M) {
  const [a, b] = M;
  if (!(await holdPoses(Y, M.map((m) => [m, m.kind === "woman" ? "stand" : "look", toward(Y, m)]), 1100))) return false;
  if (!(await Promise.all([walkTo(Y, a, a.other), Y.C.wait(450).then((ok) => ok && walkTo(Y, b, b.other))]))) return false;
  M.forEach((m) => poseF(Y, m, m.kind === "woman" ? "stand" : "look", toward(Y, m)));
  if (!(await holdPoses(Y, [[a, "push", toward(Y, a)], [b, "stand", toward(Y, b)]], 1000))) return false;
  return holdPoses(Y, M.map((m) => [m, "stand", toward(Y, m)]), 600);
}
// Standing round the pole, looking up: the gathering at dusk, the quiet
// ring on the evening of the day, the pair in the afterglow.
function flankSpecs(kinds, wish) {
  return (Y) => {
    const n = Math.min(wish, figN(expBox(Y), Y.L, wish));
    return spotsStd(Y, n).map((x, i) => ({ who: kinds[i % kinds.length], name: kinds[i % kinds.length] === "child" ? "child" : "villager", role: "flank", x, lag: i * 550 }));
  };
}
async function actFlank(Y, M, ms = 1700) {
  if (!(await holdPoses(Y, M.map((m) => [m, m.kind === "woman" ? "stand" : "look", toward(Y, m)]), ms))) return false;
  const first = M[0];
  if (first) nod(Y.run, first.a);
  return $(Y.C.wait(400));
}
async function actQuiet(Y, M) {
  if (!(await holdPoses(Y, M.map((m) => [m, m.kind === "woman" ? "stand" : "look", toward(Y, m)]), 1400))) return false;
  const near = M.reduce((a, b) => (Math.abs(b.a.x - Y.tx) < Math.abs(a.a.x - Y.tx) ? b : a));
  if (!(await holdPoses(Y, [[near, "push", toward(Y, near)]], 1000))) return false;
  return actFlank(Y, M, 700);
}
// Walking by the standing pole: in at one flank, a look up, across the
// front to the other flank, out. The child walks with the adult.
function walkBySpecs(kinds) {
  return (Y) => {
    const es = entrySign(Y), near = spotsSide(Y, es, kinds.length), far = spotsSide(Y, -es, kinds.length);
    return kinds.map((who, i) => ({
      who, name: who === "child" ? "child" : "villager", role: "walkby", x: near[i] ?? spotsStd(Y, 1)[0], farX: far[i] ?? near[i], lag: i * 650, point: Y.p.scene === "pointWreath" && who === "child",
    })).filter((s) => s.x != null);
  };
}
async function actWalkBy(Y, M) {
  const es = entrySign(Y);
  if (!(await holdPoses(Y, M.map((m) => [m, m.point ? "push" : m.kind === "woman" ? "push" : "look", toward(Y, m)]), 1000))) return false;
  if (!(await Promise.all(M.map((m, i) => Y.C.wait(i * 500).then((ok) => ok && m.farX != null && walkTo(Y, m, m.farX)).then((ok) => { if (ok) poseF(Y, m, m.point ? "push" : m.kind === "woman" ? "stand" : "look", toward(Y, m)); return ok; }))))) return false;
  if (!(await holdPoses(Y, M.map((m) => [m, m.point ? "push" : "stand", toward(Y, m)]), 900))) return false;
  await Promise.all(M.map((m) => exitWalk(Y, m, -es)));
  return true;
}
// The birch by the house door, on its own card. The door spot is clear
// of the house box on the door side, or on the other side when the house
// slid to its card's end and there is no room there.
function doorSpot(Y) {
  const rx = Y.box.x1 + 38;
  return rx <= legHi(Y) - 18 ? rx : Math.max(legLo(Y) + 18, Y.box.x0 - 38);
}
const otherSideSpot = (Y, x) => {
  const list = x > Y.tx ? zoneList(Y.box, Y.L, -1) : zoneList(Y.box, Y.L, 1);
  return list[0];
};
function doorSpecs(Y) {
  const x = doorSpot(Y);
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
  const outp = [{ who: "manA", name: "setter", role: "setter", carry: ["birchprop"], laden: true, x }];
  if (Y.p.attend) { const lx = otherSideSpot(Y, x); if (lx != null && Math.abs(lx - x) >= 36) outp.push({ who: "womanA", name: "villager", role: "door", x: lx, lag: 500 }); }
  return outp;
}
async function actSetBirch(Y, M) {
  const { run, C, p, S } = Y, setter = M.find((m) => m.role === "setter"), rest = M.filter((m) => m !== setter);
  if (p.birch >= 2) {
    if (!(await holdPoses(Y, [[setter, "look", toward(Y, setter)], ...rest.map((m) => [m, "stand", toward(Y, m)])], 1400))) return false;
    nod(run, setter.a);
    return $(C.wait(400));
  }
  if (!(await holdPoses(Y, [[setter, "stand", toward(Y, setter)], ...rest.map((m) => [m, "stand", toward(Y, m)])], 500))) return false;
  propDrop(setter.a, "birchprop");
  setter.a.carry = null;
  const leanX = Math.round(Y.box.x0 + 56);
  const tossed = await C.toss(S.birchprop, 0, onActor(setter.a, [30, 20]), { x: leanX, y: Y.L.y }, 16, 650, { keep: true });
  if (!tossed) return false;
  tossed.style.transformOrigin = "50% 100%";
  tossed.style.transform = `${tossed.style.transform} rotate(-9deg)`;
  poseF(Y, setter, "stand", toward(Y, setter));
  if (!(await holdPoses(Y, [[setter, "stand", toward(Y, setter)]], 600))) { tossed.remove(); return false; }
  const d = birchOf(Y);
  if (d) propSet(run, d, { f: birchFrameAt(Y.ctx, true) }, false);
  diaryMark(Y.D, "birch", true);
  tossed.remove();
  const sideS = Math.sign(setter.a.x - leanX) || 1;
  const backX = clampX(Y, setter.a.x + sideS * 42);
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
  gatherFoot: (X) => atPole(X, X.p.attend ? attendSpecs : flankSpecs(["manA", "womanA", "manB", "womanB"], 4), X.p.attend ? actAttend : (Y, M) => actFlank(Y, M, 1800)),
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
  const W = run.pv || (run.pv = { seq: 0, side: -1 });
  W.side = -W.side;
  W.seq++;
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "emDate", {});
  const p = plan(ctx, D.st);
  const X = { run, ctx, p, D, W, S: sprites(), side: W.side, look: LOOKS.of(ctx) };
  layPole(X);
  if (p.birch > 0) layBirch(X);
  await SCENES[p.scene](X);
  await run.sleep(1200);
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
    ART, EM_PAL, MAN, WOMAN, KID, PEOPLE, people, FRAME_OF, POLE_FRAMES, BIRCH_FRAMES, XPOLE, HANDPOLE, BIRCHPROP,
    ANGLES, HALF, UP, PW2, PH2, FX, FY, PLEN, FOOT_PX,
    plan, cellOf, poleStages, stepsBetween, danceN, spotsFor, zoneList, figN, poleFrameAt, birchFrameAt,
  },
});


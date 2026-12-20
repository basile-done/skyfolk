// osterbrunnen-de: Easter wells (Good Friday to the Sunday after Easter; the dressed well stands all window, its crown of green arches hung with painted eggs over running water, and a short visit plays: a couple, a family, a lone visitor who walks round, or two neighbours, by the day; the keeper looks after it, tidying on Saturday and coming by with a lantern at night)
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
  i: "#3a3f44", // the iron spout
  t: "#2a7f7a", // teal (the keeper's jacket)
  p: "#8a5a44", // plum-brown (a visitor's coat)
  O: "#e07a2e", // orange egg
};
const LOOK_DRY = 0, LOOK_WET = 1, LOOK_SNOW = 2;
const EGG_COLS = ["r", "y", "u", "n", "p", "O"];

// An egg on grid g, 3 by 4 px, centred near (cx, cy): plain with a white
// highlight (0), a white stripe (1), or a dark dot (2).
function eggStamp(g, cx, cy, ch, pat) {
  const top = ".c.", mid1 = "ccc", mid2 = "ccc", bot = ".c.";
  const put = (row, dy) => { for (let k = 0; k < 3; k++) { const c = row[k] === "c" ? ch : "."; if (c !== ".") px(g, cx - 1 + k, cy - 2 + dy, c); } };
  put(top, 0); put(mid1, 1); put(mid2, 2); put(bot, 3);
  if (pat === 1) for (let k = -1; k <= 1; k++) px(g, cx + k, cy, "n");
  if (pat === 2) px(g, cx, cy, "k");
  if (pat === 0 && ch !== "n") px(g, cx - 1, cy - 1, "n");
}

// ---- the well: crown of arches (52 x 34) over a basin (52 x 12). Three
// looks (dry, wet, snow) by two water frames each (glints and the stream
// shift, the hanging strings shift a pixel).
const WELL_W = 52, CROWN_H = 34, BASIN_H = 12, CX = 26;
// Four arch bands, outer to inner: [radius x, rise]. Daylight between them.
const ARCH_BANDS = [[23, 30], [18, 28], [13, 26], [8, 24]];
const RING_Y = 31;
function crownFrame(kind, alt) {
  const g = grid(WELL_W, CROWN_H), green = kind === LOOK_WET ? "D" : "G";
  let egg = 0;
  const putEgg = (x, y) => eggStamp(g, x, y, EGG_COLS[egg % EGG_COLS.length], egg % 3), eggNext = () => egg++;
  ARCH_BANDS.forEach(([rx, ry], bi) => {
    const steps = Math.round(rx * 2.4), pts = [];
    for (let i = 0; i <= steps; i++) {
      const a = Math.PI - (i / steps) * Math.PI;
      pts.push([Math.round(CX + rx * Math.cos(a)), Math.round(RING_Y - ry * Math.sin(a))]);
    }
    for (const [x, y] of pts) {
      px(g, x, y, green); px(g, x + 1, y, green); px(g, x, y + 1, green); px(g, x + 1, y + 1, green);
      if (bi === 0 && y <= 8 && x > CX - 12 && x < CX + 12) px(g, x, y, kind === LOOK_SNOW ? "n" : "L");
      if (kind === LOOK_WET && (x + y) % 11 === 0) px(g, x + 1, y + 2, "v");
    }
    // Eggs strung along every arch, sitting proud of the garland, clear of the feet.
    const stride = Math.max(4, Math.round(steps / 6));
    pts.forEach(([x, y], i) => {
      if (i % stride === 2 && y < RING_Y - 4 && !(Math.abs(x - CX) <= 4 && y < 9)) {
        const ox = x + (x < CX - 3 ? -2 : x > CX + 3 ? 2 : 0), oy = y + 1 + (Math.abs(x - CX) <= 3 ? -2 : 0);
        putEgg(ox, oy); eggNext();
      }
    });
  });
  // Hanging strings inside the innermost arch, flanking the spout.
  for (const sx of [20, 32]) {
    const dx = (sx - CX) / 8, top = Math.round(RING_Y - 24 * Math.sqrt(Math.max(0, 1 - dx * dx)));
    for (let y = top + 2; y < RING_Y - 1; y++) {
      const x = sx + (alt && y > top + 8 ? 1 : 0);
      if ((y - top) % 6 === 3) { putEgg(x, y); eggNext(); } else px(g, x, y, "k");
    }
  }
  // The spout at the centre: iron post and lip, the stream falling from it.
  for (let y = 24; y <= RING_Y; y++) { px(g, CX - 2, y, "i"); px(g, CX + 1, y, "i"); }
  hl(g, CX - 4, CX + 3, 24, "i");
  const sw = kind === LOOK_WET ? [CX - 1, CX, CX + 1] : [CX - 1, CX];
  for (let y = 25; y <= RING_Y; y++) for (const x of sw) px(g, x, y, (y + alt) % 4 ? "g" : "n");
  // The ring at the foot of the crown, with eggs round it.
  hl(g, 2, 49, RING_Y, green); hl(g, 2, 49, RING_Y + 1, green);
  if (kind === LOOK_SNOW) hl(g, 3, 48, RING_Y - 1, "n");
  for (let x = 5; x <= 47; x += 6) { putEgg(x, RING_Y); eggNext(); }
  void putEgg;
  return out(g);
}
function basinFrame(kind, alt) {
  const g = grid(WELL_W, BASIN_H), stone = kind === LOOK_WET ? "z" : "Z", shade = kind === LOOK_WET ? "i" : "z";
  // Stream ends in the water (rows 0-4 local).
  const sw = kind === LOOK_WET ? [CX - 1, CX, CX + 1] : [CX - 1, CX];
  for (let y = 0; y <= 4; y++) for (const x of sw) px(g, x, y, (y + alt) % 4 ? "g" : "n");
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
  return out(g);
}
const CROWN = [0, 1, 2].flatMap((k) => [crownFrame(k, 0), crownFrame(k, 1)]);
const BASIN = [0, 1, 2].flatMap((k) => [basinFrame(k, 0), basinFrame(k, 1)]);

// ---- people: one adult body (14 x 18, facing right) tinted per person, and
// a child (11 x 14). Capitals are what changes: H hair or cap, J jacket,
// P trousers, W shirt. Frames: walk 0-3, jump 4, slip 5, stand 6, reach or
// point 7, look up 8, sit 9 (the child has no sit).
const ADULT_UP = [
  "....HHHH......", ".HHHHHHHHHH...", ".HHHsksksHH...", ".HHHsssssHH...", "..HssssssH....", "...sssss......",
  "..JJWWWWJJ....", ".JJJJJJJJJJ...", ".sJJJJJJJJs...", ".sJJJJJJJJs...", "..JJJJJJJJ....", "..JJJJJJJJ....",
  "..PPPPPPPP....", "..PPPP..PP....", "..PPPP..PP....", "..PPPP..PP....",
];
const ADULT_LEGS = [
  ["..PP......PP..", ".kkk......kkk."], ["....PPPP......", "....kkkk......"], ["...PP....PP...", "..kkk....kkk.."], ["....PPPP......", "....kkkk......"],
  ["..PP......PP..", "..kk......kk.."], [".PP........PP.", "kk..........kk"], ["...PP....PP...", "...kk....kk..."],
];
const adultFrame = (f, up = ADULT_UP, legs = null) => [...fr(up, f === 4 ? { 7: "s.JJJJJJJJJJ.s", 8: "s.JJJJJJJJJJ.s", 0: "....HHHH....s." } : f === 5 ? { 8: "s.JJJJJJJJJJ.s", 9: "s.JJJJJJJJJJ.s" } : {}), ...(legs || ADULT_LEGS[f])];
const ADULT = [
  adultFrame(0), adultFrame(1), adultFrame(2), adultFrame(3), adultFrame(4), adultFrame(5),
  adultFrame(6, ADULT_UP, ADULT_LEGS[6]),
  adultFrame(6, fr(ADULT_UP, { 5: "...sssss....s.", 6: "..JJJJJJJ..s..", 7: ".JJJJJJJJJss..", 8: ".sJJJJJJJJJs.." }), ADULT_LEGS[6]),
  adultFrame(6, fr(ADULT_UP, { 2: ".HHskskssHHs..", 10: "..sJJJJJJJJ...", 11: "..JJJJJJJJ...." }), ADULT_LEGS[6]),
  [...ADULT_UP.slice(0, 14), ".PPPPPPPPPPPP.", ".PP..PPPP..PP.", ".kk..PPPP..kk.", "kkk..PPP..kkk."],
];
const PEOPLE = {
  keeper: { H: "b", J: "t", P: "k", W: "w" },
  visitorA: { H: "a", J: "u", P: "a", W: "w" },
  visitorB: { H: "k", J: "p", P: "b", W: "w" },
};
const person = (who) => tint(ADULT, PEOPLE[who], "s");
const KID_UP = [
  "...HHHH....", "..HHHHHH...", ".HHsksksHH.", ".HHsssssHH.", "..Hsssss...", "...ssss....",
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
  kidFrame(1, fr(KID_UP, { 5: "...ssss..s.", 6: "..JJJJJJss.", 7: ".JJJJJJJ..s", 8: ".sJJJJJJ..." })),
];
const CHILD = tint(KID, { H: "l", J: "y", P: "u", W: "w" }, "s");
// A lantern (5 x 7): a loop, a warm glass, a base.
const LANTERN = [".aaa.", ".aya.", "aynya", "ayyya", ".aaa.", "..a..", "....."];
const snowOf = (frames) => snowTop(frames, { rel: true });
const shadesOf = (frames, skip) => shadesOn(frames, shadesAt(skip));
const ART = {
  crown: { frames: CROWN, pal: OB_PAL }, basin: { frames: BASIN, pal: OB_PAL },
  keeper: { frames: person("keeper"), pal: OB_PAL }, visitorA: { frames: person("visitorA"), pal: OB_PAL }, visitorB: { frames: person("visitorB"), pal: OB_PAL },
  child: { frames: CHILD, pal: OB_PAL }, lantern: { frames: [LANTERN], pal: OB_PAL, ring: false },
  keeperSnow: { frames: snowOf(person("keeper")), pal: OB_PAL, ring: false }, visitorASnow: { frames: snowOf(person("visitorA")), pal: OB_PAL, ring: false },
  visitorBSnow: { frames: snowOf(person("visitorB")), pal: OB_PAL, ring: false }, childSnow: { frames: snowOf(CHILD), pal: OB_PAL, ring: false },
  keeperShades: { frames: shadesOf(person("keeper"), [4, 5, 7, 8, 9]), pal: OB_PAL, ring: false },
  visitorAShades: { frames: shadesOf(person("visitorA"), [4, 5, 7, 8, 9]), pal: OB_PAL, ring: false },
  visitorBShades: { frames: shadesOf(person("visitorB"), [4, 5, 7, 8, 9]), pal: OB_PAL, ring: false },
  childShades: { frames: shadesOf(CHILD, [4, 5, 7]), pal: OB_PAL, ring: false },
};
const sprites = lazyArt(ART);
// Hands and mouths, in px on the outlined grid, facing right.
const UMBRELLA_AT = { keeper: [8, -16], visitorA: [8, -16], visitorB: [8, -16], child: [4, -13] };
const LANTERN_AT = [24, 18], MOUTH_AT = { keeper: [5, 9], visitorA: [5, 9], visitorB: [5, 9], child: [4, 8] };
const FRAME_STAND = 6, FRAME_REACH = 7, FRAME_LOOK = 8, FRAME_SIT = 9, FRAME_POINT = 7;

// ---- pure choices (the unit tests check them)
function weatherOf(ctx) {
  const wet = ctx.family === "rain" || ctx.family === "storm";
  return {
    wet, snow: ctx.family === "snow", night: ctx.phase === "night",
    wind: ctx.family === "storm" ? 3 : wet ? 0 : ctx.condition === "windy" || ctx.condition === "windy-variant" ? 2 : 1,
    look: ctx.family === "snow" ? LOOK_SNOW : wet ? LOOK_WET : LOOK_DRY,
  };
}
// Six cells of the day: 0 small hours, 1 dawn, 2 morning, 3 afternoon, 4 dusk, 5 night.
function cellOf(ctx) {
  if (ctx.phase === "night") return ctx.rising ? 0 : 5;
  return { dawn: 1, morning: 2, afternoon: 3, dusk: 4 }[ctx.phase] ?? 3;
}
// The visit of the day, by the day's number: afterglow days cycle a couple,
// a family, a lone visitor and two neighbours; Easter Sunday is the family;
// Holy Saturday one visitor watching the keeper tidy. All are the show's own.
const AFTER_VISITS = ["couple", "family", "solo", "neighbours"];
function visitOf(ctx) {
  if (ctx.part === "lead") return (ctx.dayIndex || 0) === 0 ? "none" : "single";
  if (ctx.part === "day") return "family";
  const from = Math.max(1, ctx.daysFromDay ?? (ctx.dayIndex || 0) + 1);
  return AFTER_VISITS[(from - 1) % 4];
}
function plan(ctx) {
  const w = weatherOf(ctx), c = cellOf(ctx), visitPhase = c >= 1 && c <= 4;
  const base = { cell: c, w, child: false, visit: "none", keeper: "visit" };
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
// Centres on a side step out from the box every SLOT px; nobody is clamped
// onto the box or a neighbour: a side is used only while its slots fit on
// the leg, and whoever has no room is left out (null).
const STAND_OFF = 28, SLOT = 38, RESERVE = 10;
const HALF = { keeper: 17, visitorA: 17, visitorB: 17, child: 14 };
const VISITORS_OF = { single: ["visitorA"], couple: ["visitorA", "visitorB"], family: ["visitorA", "visitorB", "child"], solo: ["visitorA"], neighbours: [] };
function sideSlots(box, leg, sgn, kinds) {
  const got = [], edge = sgn < 0 ? box.x - STAND_OFF : box.x + box.w + STAND_OFF;
  kinds.forEach((kind, i) => {
    const x = edge + sgn * i * SLOT, h = HALF[kind] || 17;
    if (x - h >= leg.x0 && x + h <= leg.x1 && (sgn < 0 ? x + h <= box.x - RESERVE + h : x - h >= box.x + box.w + RESERVE - h)) got.push({ kind, x, dir: -sgn });
  });
  return got;
}
const dirTo = (from, to) => (to >= from ? 1 : -1);
function layout(box, leg, p, pref) {
  // pref: the side the visitors come from (-1 left, 1 right).
  if (p.visit === "none") {
    const only = (sgn) => { const s = sideSlots(box, leg, sgn, ["keeper"]); return s.length ? { keeper: { ...s[0], dir: -sgn }, visitors: [], side: sgn } : null; };
    return only(pref) || only(-pref) || { keeper: null, visitors: [], side: pref };
  }
  if (p.visit === "neighbours") {
    const left = sideSlots(box, leg, -1, ["visitorA"]), right = sideSlots(box, leg, 1, ["visitorB"]);
    const kLeft = sideSlots(box, leg, -1, ["visitorA", "keeper"]), kRight = sideSlots(box, leg, 1, ["visitorB", "keeper"]);
    const keeper = kLeft.length > 1 ? { kind: "keeper", x: kLeft[1].x, dir: 1 } : kRight.length > 1 ? { kind: "keeper", x: kRight[1].x, dir: -1 } : null;
    return { keeper, visitors: [...left.slice(0, 1), ...right.slice(0, 1)] };
  }
  const want = VISITORS_OF[p.visit] || [];
  const kinds = p.child ? want : want.filter((k) => k !== "child");
  const prefSlots = sideSlots(box, leg, pref, kinds), otherSlots = sideSlots(box, leg, -pref, kinds);
  const place = (sgn, slots) => {
    const kOpp = sideSlots(box, leg, -sgn, ["keeper"]);
    if (kOpp.length) return { keeper: { ...kOpp[0], dir: sgn }, visitors: slots, side: sgn };
    const all = sideSlots(box, leg, sgn, ["keeper", ...kinds]);
    return { keeper: all[0] ? { ...all[0], dir: dirTo(all[0].x, (all[1] || slots[0] || { x: all[0].x }).x) } : null, visitors: all.slice(1), side: sgn };
  };
  if (prefSlots.length === kinds.length) return place(pref, prefSlots);
  if (otherSlots.length === kinds.length) return place(-pref, otherSlots);
  const sgn = prefSlots.length >= otherSlots.length ? pref : -pref;
  return place(sgn, sgn === pref ? prefSlots : otherSlots);
}
// The lone visitor's second look, from the other side: the visitor stands
// nearest the well there, the keeper behind (outward) if that side fits two.
function layoutFar(box, leg, pref) {
  const sgn = -pref;
  const solo = sideSlots(box, leg, sgn, ["visitorA"]);
  if (!solo.length) return { keeper: null, visitor: null, side: sgn };
  const two = sideSlots(box, leg, sgn, ["visitorA", "keeper"]);
  const keeper = two.length > 1 ? { kind: "keeper", x: two[1].x, dir: -sgn } : null;
  return { keeper, visitor: solo[0], side: sgn };
}

// ---- the well standing on its card
const WELL_PX_W = (WELL_W + 2) * 2, CROWN_PX_H = (CROWN_H + 2) * 2, BASIN_PX_H = (BASIN_H + 2) * 2;
const BASIN_AT_Y = (32 + 1) * 2 - 2, WELL_PX_H = BASIN_AT_Y + BASIN_PX_H;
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
  const c = pickCard(cards, WELL_PX_W + 170, { room: WELL_PX_H, tall: WELL_PX_H, own: ownCard(run), spot })
    || pickCard(cards, WELL_PX_W + 90, { room: WELL_PX_H, tall: WELL_PX_H, own: ownCard(run), spot });
  if (!c) return null;
  const S = sprites(), reach = turnReach(WELL_PX_W, CROWN_PX_H, [6, -6]);
  st.look = weatherOf(ctx).look;
  st.well = run.decorate({
    id: "easter-well", zone: "centre-top", at: 0.5, w: WELL_PX_W, h: WELL_PX_H, inset: 12, sink: 3,
    reach: { t: reach.t, l: reach.l, r: reach.r }, data: { el: c.el, look: st.look },
    pick: onCardEl(c.el),
    draw(box) {
      const lk = box.data.look ?? LOOK_DRY, base = lk * 2, SS = sprites();
      box.el.innerHTML = frameHtml(SS.crown, base, 0, 0, { cls: "well-crown", foot: true }) + frameHtml(SS.basin, base, 0, BASIN_AT_Y, { cls: "well-basin" });
      const imgs = box.el.querySelectorAll("img");
      run.loop(imgs[0], SS.crown.w, 560, 2, base);
      run.loop(imgs[1], SS.basin.w, 560, 2, base);
      const wind = weatherOf(box.ctx || run.ctx()).wind, deg = [0, 1.5, 4, 6][wind];
      if (deg) {
        const cel = box.el.querySelector(".well-crown");
        run.fx(cel, [{ transform: `rotate(${-deg}deg)` }, { transform: `rotate(${deg}deg)` }], { duration: 2800 - wind * 450, direction: "alternate", iterations: Infinity, easing: "ease-in-out", delay: -Math.random() * 2000 });
      }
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
  return castPass(run, { side, legs: [L], stand: FRAME_STAND, speed: look.hurry ? 105 : 70, cycle: look.hurry ? 320 : 480 }, async (C) => {
    const b = await obBox(C, well);
    if (!b) return false;
    const box = { x: b.x, w: b.w }, Q = { C, L };
    const lay = layout(box, L, P, pref);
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
    const lookPose = (a, slot) => [a, slot.kind === "child" ? [FRAME_POINT, FRAME_STAND] : FRAME_LOOK, slot.dir];
    if (!lay.keeper && !lay.visitors.length) return true;
    if (P.keeper === "lantern" || P.keeper === "alone" || (P.keeper === "tidy" && !lay.visitors.length)) {
      if (!lay.keeper) return true;
      const k = mk("keeper", { lantern: P.keeper === "lantern", name: "keeper" }), d = lay.keeper.dir;
      await enter(k, lay.keeper);
      if (P.keeper === "tidy") await $(C.hold([[k, [FRAME_REACH, FRAME_STAND], d]], 3400, 650));
      else if (P.keeper === "lantern") {
        await $(C.hold([[k, FRAME_STAND, d]], 2000));
        if (seq % 2) { C.pose(k, FRAME_SIT, d); await $(C.hold([[k, FRAME_SIT, d]], 2600)); C.pose(k, FRAME_STAND, d); }
        else await $(C.hold([[k, FRAME_LOOK, d]], 1400));
      } else {
        await $(C.hold([[k, FRAME_STAND, d]], 1300));
        await $(C.hold([[k, FRAME_LOOK, d]], 1800));
        await $(C.hold([[k, FRAME_STAND, d]], 1000));
      }
      await leave(k, sideOf(lay.keeper.x));
      return true;
    }
    const keeperA = lay.keeper ? mk("keeper", { name: "keeper" }) : null;
    const folks = lay.visitors.map((slot) => ({ slot, a: mk(slot.kind) }));
    await Promise.all([
      keeperA ? enter(keeperA, lay.keeper) : null,
      ...folks.map((f, i) => C.wait(i * 650).then((go) => go && enter(f.a, f.slot))),
    ]);
    const kPose = (f, ms) => keeperA ? $(C.hold([[keeperA, f, lay.keeper.dir], ...folks.map((x) => lookPose(x.a, x.slot))], ms, 420)) : $(C.hold(folks.map((x) => lookPose(x.a, x.slot)), ms, 420));
    if (P.visit === "solo") {
      await kPose(FRAME_REACH, 1300);
      await kPose(FRAME_STAND, 1500);
      const solo = folks[0];
      if (solo) { await leave(solo.a, lay.side); folks.length = 0; }
      const far = layoutFar(box, L, lay.side);
      const keeperFar = keeperA && far.keeper && sideOf(lay.keeper.x) === far.side;
      if (far.visitor) {
        if (keeperFar) { await $(C.walk(keeperA, L, onLeg(L, far.keeper.x))); C.pose(keeperA, FRAME_STAND, far.keeper.dir); }
        else if (keeperA) await leave(keeperA, sideOf(lay.keeper.x));
        const back = mk("visitorA");
        await enter(back, far.visitor);
        await $(C.hold([[back, FRAME_LOOK, far.visitor.dir], ...(keeperFar ? [[keeperA, FRAME_STAND, far.keeper.dir]] : [])], 2200, 420));
        await leave(back, far.side);
      }
      if (keeperFar) await leave(keeperA, far.side);
      return true;
    }
    if (P.keeper === "tidy") {
      await $(C.hold([...(keeperA ? [[keeperA, [FRAME_REACH, FRAME_STAND], lay.keeper.dir]] : []), ...folks.map((x) => [x.a, FRAME_STAND, x.slot.dir])], 3400, 650));
    } else {
      await kPose(FRAME_REACH, 1400);
      await kPose(FRAME_STAND, 2100);
    }
    await Promise.all(folks.map((f, i) => C.wait(i * 300).then((go) => go && leave(f.a, sideOf(f.slot.x)))));
    if (keeperA && lay.keeper) await leave(keeperA, sideOf(lay.keeper.x));
    return true;
  });
}
// No usable leg on the well's card (one row, or no cards): the visit walks
// along the bottom edge, figures apart behind the keeper.
async function strollScene(run, ctx, P, side) {
  const look = LOOKS.of(ctx), S = sprites();
  const kinds = P.keeper === "visit" || P.keeper === "tidy" && P.visit !== "none"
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
    ART, OB_PAL, PEOPLE, ADULT, KID, CHILD, CROWN, BASIN, ARCH_BANDS, EGG_COLS, LANTERN,
    LOOK_DRY, LOOK_WET, LOOK_SNOW, WELL_W, WELL_PX_W, WELL_PX_H, STAND_OFF, SLOT, RESERVE, HALF,
    FRAME_STAND, FRAME_REACH, FRAME_LOOK, FRAME_SIT, FRAME_POINT,
    weatherOf, cellOf, visitOf, plan, sideSlots, layout, layoutFar, sprites,
  },
});

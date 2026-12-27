// Skyfolk 0.3.4, show file "siebenschlaefer-de": built from src/seasons/siebenschlaefer-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "siebenschlaefer-de";
export const helpers = ["route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, ICONS, LOOKS, PAL, boxesOf, breath, cardLeg, castPass, defineSeason, dots, edgeLeg, evening, eyesOf, firstBox, fr, frameEl, frameHtml, grid, lazyArt, legDir, legOnCard, line, nod, onLeg, out, pickCard, puff, px, rise, route, routeVia, setFrame, shadesOn, shown, snowTop, stamp, sway, trailing, wearFrame, windOf } = K;
{ // the show's own code
// siebenschlaefer-de: Siebenschläfertag, 27 June (one day): a dormouse reads the real sky as a seven-week forecast, lays today's weather out seven times along a card and reacts; asleep in its nest by day, out on the cards at night
//
// The saying of the day: as the weather is on 27 June, so it stays for seven
// weeks. The day is named after a legend, not after the dormouse, which only
// shares its German name; the legend is not shown (no cave, no sleepers, only
// ever one dormouse: the seven things on screen are weather pictures).
//
// One sequence, in every phase of the day (plan(ctx) picks it):
//   woken  (morning, afternoon, dusk)  the dormouse sleeps in its nest on a
//          card (Zs rise), stirs, climbs out yawning (and stretches at dusk),
//          sits up and reads the sky: today's weather in a thought bubble,
//          then counted out seven times along the card, one picture a week.
//          It reacts, then climbs back in (or, at dusk, goes off for the night).
//   rounds (night, dawn)  out on its night: it drops onto the cards and walks
//          them to its nest on the last card (lively and off again in the
//          evening; slow, with a yawn, and home to sleep in the small hours;
//          home at dawn), reads the sky by the nest, reacts. The nest keeps
//          its card for the window; when the dormouse is in it, the next
//          sequence starts there instead (as woken).
// The reactions (the weather now, nothing assumed from the date): a happy
// sprawl in sun (watching the moon at night), a shrug and a nod-off under
// broken cloud, pressed flat in wind, an enormous yawn under grey (and back
// to bed), a paw out in rain and a droop (a leaf roof on the nest), a dash
// for the nest in a storm, squinting at fog it cannot read, the calm minimum
// in exceptional weather; in snow it simply sleeps through it (later
// sequences: an ear and an eye peek out of the snowed-over nest).
// Looks: the shared umbrella, snow on its head, shades in the heat, breath in
// a frost, the slip on ice; no lantern at night: its eyes shine; a soft glow
// in fog only. Nothing blinks.

// ---- art: one string per pixel row ("." = clear); extra colours on top of PAL
const SS_PAL = {
  ...PAL,
  G: "#8d8984", H: "#ddd7ce", J: "#4f4b47", P: "#e6a3a0", E: "#ffcf6b", // fur grey, pale fur, dark grey, pink, night eye
  M: "#6e9a48", T: "#7a5631", L: "#c9a25a", C: "#c3ccd6", D: "#6c7785", F: "#ffffff", // moss, twig, dry leaf, cloud, storm cloud, flake
};
// Night: the eyes shine (amber), nothing else changes.
const NIGHT_PAL = { ...SS_PAL, k: "#ffcf6b" };
// Inside the white thought bubble: the white and pale parts a shade darker, so they read.
const BUBBLE_PAL = { ...SS_PAL, F: "#6fa6dc", g: "#7f9fbd", C: "#aab6c3" };

// The dormouse, 18 × 14, facing right. Frames: 0–3 walk, 4 jump, 5 slip,
// 6 sit up looking up, 7 paw out (palm up), 8 curled up asleep, 9 yawn,
// 10 stretch, 11 on its back, 12 flat on its belly, 13 droop, 14 peer.
const WALK_TOP = [
  ".GGGG.............",
  "GGGGGG............",
  "GGJJGGG...........",
  "GJ...GG...........",
  "HH....G......HH...",
  "H.....GG....HPPH..",
  ".....GHHHHHHGGGG..",
  "....GGGGGGGGGJJGG.",
  "....GGGGGGGGJkkJG.",
  "....GGGGGGGGGJJGGP",
  "....HGGGGGGGGGGGH.",
  ".....HHHHHHHHHHH..",
];
const LEGS = [
  ["....GG.......GG...", "...JJ.........JJ.."],
  [".....GG.....GG....", ".....JJ.....JJ...."],
  ["......GG...GG.....", "......JJ...JJ....."],
  [".....GG.....GG....", ".....JJ.....JJ...."],
];
const JUMP = [...WALK_TOP, "...GG.........GG..", "..JJ...........JJ."];
const SLIP = [...fr(WALK_TOP, {
  0: "..HH..............", 1: "..GGG.............", 2: "..GJGG............", 3: "...JGG............",
  4: "...JGG.......HH...", 5: "....GGG.....HPPH..",
}), "....GG.....GGGG...", "...JJ.......JJJJ.."];
const SIT = [
  "..........HH......",
  ".........HPPH.....",
  "..GG.....GGGGG....",
  ".GGGG...GGGJJGG...",
  "GGJGG...GGJkkJGG..",
  "GJ.GG...GGGJJGGGP.",
  "H..GG...HGGGGGGG..",
  "H...GG.GGHHHHGG...",
  ".....GGGGHHHHHG...",
  ".....GGGGHHHHHG...",
  "....GGGGGHHHHHG...",
  "....GGGGGHHHHHG...",
  "....GGGGGGHHHGG...",
  "......JJJ...JJJ...",
];
const LOOK_UP = fr(SIT, { 2: "..GG.....GGJJGG...", 3: ".GGGG...GGJkkJGGP.", 4: "GGJGG...GGGJJGGG..", 5: "GJ.GG...GGGGGGG..." });
const PAW = fr(SIT, { 7: "H...GG.GGHHHHGG.P.", 8: ".....GGGGHHHHHGGGP" });
const BALL = [
  ...Array(6).fill(".".repeat(18)),
  "......HPH.........",
  ".....GGGGGHHH.....",
  "...GGGGGGGGGGGH...",
  "..GGGGGGGJJJGGGH..",
  "..GGGGGGGGGGGGGH..",
  "..GGGGGGGGGGGGGG..",
  "...GHHHHHHHHHHG...",
  "....GGGGGGGGGG....",
];
const YAWN = fr(SIT, { 3: ".GGGG...GGGGGGG...", 4: "GGJGG...GGJJJJGG..", 5: "GJ.GG...GGGGGPPGP.", 6: "H..GG...HGGGGPPG.." });
const STRETCH = [
  "..HH..............",
  "..GG..............",
  "..GJ..............",
  "..GJ..............",
  "..GJG.............",
  "..GGGGG...........",
  "..GHHHHGGG........",
  "..GGGGGGGGGG......",
  "..GGGGGGGGGGGG.HH.",
  "...HHGGGGGGGGGHPPH",
  "...GG.HHHGGGGJJGG.",
  "...GG...HHGGJkkJGG",
  "...JJ....HHGGJJGGP",
  "..........JJJJ....",
];
const BACK = [
  ...Array(6).fill(".".repeat(18)),
  "......J...J...J...",
  "......G...G...J...",
  "......G...G...G...",
  ".....HHHHHHHH.....",
  "....HHHHHHHHHHGGG.",
  "HGGGGGGGGGGGGGGJJP",
  "HGGGGGGGGGGGGGGGG.",
  ".JJJ.GGGGGGGGGHPH.",
];
const FLAT = [
  ...Array(9).fill(".".repeat(18)),
  "............HP....",
  ".....GHHHHHHHHJJH.",
  "HGGGGGGGGGGGGJkkJG",
  "HGGGGGGGGGGGGGJJGP",
  ".JJJGG.GGGG.GG.GG.",
];
const DROOP = [
  ...Array(3).fill(".".repeat(18)),
  "..........HPH.....",
  ".......GGGGGGGG...",
  "......GGGGGGJJGG..",
  ".....GGGGGGJkkJGG.",
  ".....GGGGGGGJJGGGP",
  ".....GGGGHHHHHGG..",
  ".....GGGGHHHHHG...",
  "....GGGGGHHHHHG...",
  "HGGGGGGGGHHHHHG...",
  "HGGGGGGGGGHHHGG...",
  ".JJJJ.JJJ...JJJ...",
];
const PEER = fr(SIT, {
  0: "...........HH.....", 1: "..........HPPH....", 2: "..GG......GGGGPPGG",
  3: ".GGGG....GGGJJGGG.", 4: "GGJGG....GGJkkJGGG", 5: "GJ.GG....GGGJJGGGP",
});
const DORMOUSE = [...LEGS.map((l) => [...WALK_TOP, ...l]), JUMP, SLIP, LOOK_UP, PAW, BALL, YAWN, STRETCH, BACK, FLAT, DROOP, PEER];
const F = { jump: 4, slip: 5, up: 6, paw: 7, ball: 8, yawn: 9, stretch: 10, back: 11, flat: 12, droop: 13, peer: 14 };

// In wind the tail streams flat out behind, two pale hairs lifted at its tip.
const WALK_WIND = { 0: ".".repeat(18), 1: ".".repeat(18), 2: ".".repeat(18), 3: ".".repeat(18), 4: "H.H..........HH...", 5: "GGGGGGGG....HPPH..", 6: "JJJJJGHHHHHHGGGG.." };
const SIT_WIND = { 2: ".......", 3: ".......", 4: "H.H....", 5: ".......", 6: "GGGGG..", 7: "JJJJJGG" };
const windTail = (f, i) => {
  if (i <= F.slip) return fr(f, WALK_WIND);
  if ([F.up, F.paw, F.yawn, F.peer].includes(i)) return f.map((r, y) => (SIT_WIND[y] ? SIT_WIND[y] + r.slice(SIT_WIND[y].length) : r));
  if (i === F.stretch) return fr(f, { 0: ".".repeat(18), 1: ".".repeat(18), 2: ".".repeat(18), 3: ".".repeat(18), 4: "H.H...............", 5: "GGGGGGG...........", 6: "JJGHHHHGGG........" });
  if (i === F.back || i === F.droop) return dots(f, [[0, 10, "H"], [2, 10, "H"]]);
  if (i === F.flat) return dots(f, [[0, 10, "H"], [2, 9, "H"]]);
  return f;
};
const DORMOUSE_WIND = DORMOUSE.map(windTail);
// Snow on its head and dark glasses (overlays on the outlined grid). No
// glasses where the eyes are hidden, shut or the wrong way up.
const eyesOf = (f) => { const y = f.findIndex((r) => r.includes("k")); return y < 0 ? null : [y, f[y].indexOf("k") - 1, f[y].lastIndexOf("k") + 1]; };
const DORMOUSE_SNOW = snowTop(DORMOUSE, { rel: true });
const DORMOUSE_SHADES = shadesOn(DORMOUSE, (f, i) => ([F.ball, F.yawn, F.back, F.flat].includes(i) ? null : eyesOf(f)));

// The nest, 16 × 8: 0 empty, 1 occupied, 2 under a leaf roof, 3 snowed over,
// 4 an ear and an eye peeking out of the snow, 5 empty with snow.
const RIM = [".TaTMMLMMMLMTaT.", "..TaTaTaTaTaTaT.", "...aTaTaTaTaTa.."];
const E16 = ".".repeat(16);
const NEST = [
  [E16, E16, E16, ".T............a.", "TaMMLMMMLMMMLMaT", ...RIM],
  [E16, "......HP........", "....GGGGGGH.....", ".T.GGGGGGGGGG.a.", "TaMGGGGGGGGGGMaT", ...RIM],
  [E16, "...MMMMMMMMMM...", "..MMeMMMMeMMMM..", ".TGGGGGGGGGGGHa.", "TaMGGGGGGGGGGMaH", ".TaTMMLMMMLMTaTH", ...RIM.slice(1)],
  [E16, ".....nnnnnn.....", "...nnnnnnnnnn...", ".Tnnnnnnnnnnnna.", "TannnnnnnnnnnnaT", ...RIM],
  [E16, ".....nnHPnn.....", "...nnnGJkJnnn...", ".TnnnnGGGGnnnna.", "TannnnnnnnnnnnaT", ...RIM],
  [E16, E16, E16, ".T.nnnnnnnnnn.a.", "TannnnnnnnnnnnaT", ...RIM],
];
const NF = { empty: 0, home: 1, roof: 2, snowed: 3, peek: 4, emptySnow: 5 };

// The weather pictures, 7 × 6: 0 sun, 1 moon, 2 sun behind cloud, 3 cloud,
// 4 rain, 5 storm, 6 snowflake, 7 fog, 8 wind, 9 exceptional (a spiral).
const ICONS = [
  [".y.y.y.", "..yyy..", "yyyyyyy", "..yyy..", ".y.y.y.", "......."],
  ["..yyy.F", ".yy....", "yy.....", "yy.....", ".yy....", "..yyy.."],
  [".y.y...", "..yyy..", "yyyCCC.", ".CCCCCC", "CCCCCCC", ".ggggg."],
  [".......", "..CCC..", ".CCCCC.", "CCCCCCC", "CCCCCCC", ".ggggg."],
  ["..CCC..", ".CCCCC.", "CCCCCCC", ".ggggg.", ".u.u.u.", "u.u.u.."],
  ["..DDD..", ".DDDDD.", "DDDDDDD", ".DDyDD.", "...yy..", "....y.."],
  [".F...F.", "..F.F..", "FFFgFFF", "..F.F..", ".F...F.", "......."],
  [".......", "gggggg.", ".......", ".gggggg", ".......", "ggggg.."],
  ["CCCCC..", ".....C.", "CCCCCC.", ".......", "CCCC...", "....C.."],
  [".CCCC..", "C....C.", "C.CC.C.", "C.C..C.", "C..CC..", ".C....."],
];
const ICON = { sun: 0, moon: 1, partly: 2, cloud: 3, rain: 4, storm: 5, snow: 6, fog: 7, wind: 8, odd: 9 };
// One week's picture, 7 × 7.
const WEEK = ICONS.map((ic) => [".......", ...ic]);
// The thought bubble, 13 × 11: a white cloud with the picture inside and two trailing dots.
const BUBBLE_BASE = [
  "..nnnn.nnnn..",
  ".nnnnnnnnnnn.",
  "nnnnnnnnnnnnn",
  "nnnnnnnnnnnnn",
  "nnnnnnnnnnnnn",
  "nnnnnnnnnnnnn",
  "nnnnnnnnnnnnn",
  ".nnnnnnnnnnn.",
  "....nnn.nnn..",
  "..n..........",
  "n............",
];
const BUBBLE = ICONS.map((ic) => stamp(BUBBLE_BASE, ic, 3, 1));
// A Z of sleep, 4 × 4.
const ZED = ["gggg", "..g.", ".g..", "gggg"];

const ART = {
  dormouse: { frames: DORMOUSE, pal: SS_PAL },
  dormouseWind: { frames: DORMOUSE_WIND, pal: SS_PAL },
  dormouseNight: { frames: DORMOUSE, pal: NIGHT_PAL },
  dormouseNightWind: { frames: DORMOUSE_WIND, pal: NIGHT_PAL },
  dormouseSnow: { frames: DORMOUSE_SNOW, ring: false, pal: SS_PAL },
  dormouseShades: { frames: DORMOUSE_SHADES, ring: false, pal: SS_PAL },
  nest: { frames: NEST, pal: SS_PAL },
  bubble: { frames: BUBBLE, pal: BUBBLE_PAL },
  weekIcon: { frames: WEEK, pal: SS_PAL },
  zed: { frames: [ZED], pal: SS_PAL },
};
const sprites = lazyArt(ART);

// ---- the plan of a sequence (pure): the scene, the picture, the reaction, the end
// The body's sheet: shining eyes at night, the tail streaming in wind.
function sheetOf(ctx) {
  const night = ctx.phase === "night", wind = windOf(ctx) >= 2;
  return night ? (wind ? "dormouseNightWind" : "dormouseNight") : wind ? "dormouseWind" : "dormouse";
}
const REACTION = { clear: "bliss", partly: "shrug", cloudy: "yawn", rain: "wet", storm: "dash", snow: "sleep", fog: "peer", exceptional: "calm" };
const ICON_OF = { clear: ICON.sun, partly: ICON.partly, cloudy: ICON.cloud, rain: ICON.rain, storm: ICON.storm, snow: ICON.snow, fog: ICON.fog, exceptional: ICON.odd };
// later: a later sequence of the window (faster counting, the second
// variant of a reaction, the short snow sequence).
function plan(ctx, later = false) {
  const f = REACTION[ctx.family] ? ctx.family : "cloudy", ph = ctx.phase;
  const night = ph === "night", small = night && ctx.rising === true, evening = night && !small;
  const windy = f === "partly" && (ctx.condition === "windy" || ctx.condition === "windy-variant");
  const scene = night || ph === "dawn" ? "rounds" : "woken";
  const icon = windy ? ICON.wind : f === "clear" && night ? ICON.moon : ICON_OF[f];
  const reaction = windy ? "hold" : REACTION[f];
  // the end the phase gives: home to sleep, except off for the night at dusk and in the evening
  let end = ph === "dusk" || evening ? "walk" : "nest";
  if (f === "storm" || f === "snow" || f === "exceptional") end = "nest";
  else if (f === "cloudy" && !night) end = "nest";
  else if (f === "rain") end = evening ? "walk" : "nest";
  const hot = ctx.band === "hot", warm = ctx.band === "warm", hurry = f === "storm" || f === "exceptional";
  const speed = (scene === "rounds" ? (evening ? 80 : 55) : 60) * (hurry ? LOOKS.HURRY : 1);
  return {
    scene, icon, reaction, end, sheet: sheetOf(ctx),
    later: !!later,
    short: !!later && f === "snow", // the short snow sequence: it sleeps through it
    roof: f === "snow" ? NF.snowed : f === "rain" || f === "storm" ? NF.roof : NF.home, // the nest at the end
    sprawl: hot ? F.flat : F.back,
    sprawlMs: hot ? 3000 : warm ? 3500 : 2500,
    pop: later ? 200 : 350, // ms between the weeks
    weeks: f === "exceptional" ? 1 : 7,
    speed, hop: evening, sleepy: small, droop: f === "rain" && end === "walk",
    yawnMs: (ph === "afternoon" && (warm || hot) ? 2 : 1) * 1200,
    stretch: ph === "dusk",
    wrap: ctx.band === "freezing", shiver: ctx.band === "cold",
    slip: ctx.band === "freezing" && f !== "snow",
    fog: f === "fog",
    zEvery: f === "snow" ? 2600 : warm || hot ? 2000 : 1600,
  };
}

// ---- the nest (one decoration for the window, on one card; it moves only when that card is gone)
const NEST_ID = "siebenschlaefer-nest", WEEKS_ID = "siebenschlaefer-weeks";
const atOn = (c, x) => Math.min(0.9, Math.max(0.1, (x - c.left) / (c.width || 1)));
function nestOn(run, st, c, at, frame) {
  const sp = sprites().nest, d = st.nest;
  if (d && !d.dead) {
    d.at = at;
    d.data.card = c.el;
    d.data.frame = frame;
    DECOR.redraw(d);
    return d;
  }
  return (st.nest = run.decorate({
    id: NEST_ID, zone: "centre-top", at, w: sp.w, h: sp.h, inset: 6, sink: 2,
    data: { card: c.el, frame },
    // the Zs rise over the nest: its reach, as far as its card has room under the line
    pick: (cards, d) => { const on = cards.filter((k) => k.el === d.data.card); if (on[0]) d.reach = zedReach(on[0]); return on; },
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.frame, 0, 0, { attrs: "data-nest" }); box.el.dataset.frame = box.data.frame; },
    grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: "ease-out" }),
  }));
}
function setNest(st, f) {
  const d = st.nest;
  if (!d || d.dead || d.data.frame === f) return;
  d.data.frame = f;
  for (const b of boxesOf(d)) { setFrame(b.el, sprites().nest, f); b.el.dataset.frame = f; }
}
const nestShiver = (run, st) => { for (const b of boxesOf(st.nest)) run.fx(b.el, [0, 1, -1, 1, -1, 1, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 600 }); };
// The nest's centre (viewport px) on card c, as drawn (else as it would be).
function nestX(st, c) {
  const b = firstBox(st.nest);
  if (b && b.card.el === c.el) return b.x + b.w / 2;
  const w = sprites().nest.w, at = st.nest ? st.nest.at : 0.5;
  return Math.min(c.left + c.width - 6 - w / 2, Math.max(c.left + 6 + w / 2, c.left + c.width * at));
}
// How far the Zs rise over the nest's box on card c (the nest's reach): ZED_UP
// px, less where the card has less room under the keep-clear line, so the
// nest is never lowered into its card for them (no rise under 8 px: no Zs).
// A Z starts with its foot ZED_Y px under the box's top, ZED_X px right of
// its middle, and drifts up to ZED_DX px to either side as it rises.
// → { t, l, r, up (the rise) }
const ZED_UP = 26, ZED_Y = 6, ZED_X = 6, ZED_DX = 7;
function zedReach(c) {
  const n = sprites().nest, z = sprites().zed, room = c && c.room != null ? c.room : Infinity;
  const over = z.h - ZED_Y, up = Math.max(0, Math.min(ZED_UP, room - (n.h - 2) - over - 2)); // 2: the nest's sink, then a margin
  return up < 8 ? { t: 0, l: 0, r: 0, up: 0 } : { t: up + over, l: 0, r: Math.max(0, ZED_X + ZED_DX + z.w / 2 - n.w / 2), up };
}
// Zs rise from an occupied nest, one every zEvery ms, for the whole window.
function zzz(run, st) {
  if (st.zzz) return;
  st.zzz = true;
  (async () => {
    while (await run.sleep(st.zEvery || 1600)) {
      if (!asleep(st)) continue;
      const up = st.nest.reach ? st.nest.reach.up : 0;
      if (up) for (const b of boxesOf(st.nest)) rise(run, b.el, sprites().zed, b.w / 2 + ZED_X, ZED_Y, { up, dx: (Math.random() - 0.5) * 2 * ZED_DX, ms: 2000, cls: "zed" });
    }
  })();
}

// ---- the seven weeks along a card (one decoration per sequence)
const GAP = 2;
function weeksOn(run, st, c, at, icon) {
  const sp = sprites().weekIcon, step = sp.w + GAP, wk = { gone: false };
  const d = run.decorate({
    id: WEEKS_ID, zone: "centre-top", at, w: 7 * step - GAP, h: sp.h, inset: STRIP_INSET, sink: 1,
    data: { card: c.el, icon, n: 0, alpha: 1, faded: 0, sway: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    keep: () => !wk.gone,
    draw(box) {
      const D = box.data;
      let html = "";
      for (let i = 0; i < D.n; i++) html += frameHtml(sp, D.icon, i * step, 0, { attrs: `data-week="${i}"`, foot: true, style: `opacity:${i < D.faded ? 0 : D.alpha}` });
      box.el.innerHTML = html;
      if (D.sway) for (const e of box.el.querySelectorAll("[data-week]")) sway(e, D.sway, { origin: "50% 100%" });
    },
    leave: (g) => run.fx(g, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }).finished,
  });
  d.wk = wk;
  st.weeks = d;
  return d;
}
// One more week pops in (in every box; kept in data for redraws).
function popWeek(run, d) {
  if (!d || d.dead) return;
  const sp = sprites().weekIcon, i = d.data.n++, step = sp.w + GAP;
  for (const b of boxesOf(d)) {
    const e = frameEl(sp, d.data.icon, i * step, 0, { attrs: `data-week="${i}"`, foot: true, style: `opacity:${d.data.alpha}` });
    b.el.appendChild(e);
    run.fx(e, [{ transform: "translateY(6px) scale(.4)", opacity: 0 }, { transform: "none", opacity: d.data.alpha }], { duration: 240, easing: "ease-out" });
    if (d.data.sway) sway(e, d.data.sway, { origin: "50% 100%" });
  }
}
// The weeks fade one by one, left to right (fog: it cannot read them).
async function fadeWeeks(run, C, d, ms) {
  for (let i = 0; d && !d.dead && i < d.data.n; i++) {
    d.data.faded = i + 1;
    for (const b of boxesOf(d)) { const e = b.el.querySelector(`[data-week="${i}"]`); if (e) run.fx(e, [{ opacity: d.data.alpha }, { opacity: 0 }], { duration: ms, fill: "forwards" }); }
    if (!(await C.wait(ms))) return false;
  }
  return true;
}
function retireWeeks(st) {
  const d = st.weeks;
  st.weeks = null;
  if (d && !d.dead) { d.wk.gone = true; DECOR.retire(d); }
}

// ---- the dormouse
const ACTOR = { name: "dormouse" }; // data-sf-actor: the one character of the show
const BUBBLE_AT = [16, -24], BUBBLE_UMBRELLA = [38, -22];
function dressOf(run, S, look, P) {
  return (el) => {
    LOOKS.dress(run, el, look, { umbrella: [6, -16], strips: { snow: S.dormouseSnow, shades: S.dormouseShades }, mouth: [15, 16] });
    if (P.fog) run.glow(el, 44, parseFloat(el.style.width) / 2, parseFloat(el.style.height) / 2);
    const [x, y] = look.acc === "umbrella" ? BUBBLE_UMBRELLA : BUBBLE_AT;
    const b = wearFrame(el, S.bubble, x, y, "bubble", P.icon);
    b.style.opacity = "0";
  };
}
const bubbleOf = (a) => a.el.querySelector('[data-look="bubble"]');
// Shown above its head on the side it faces; the picture itself is never
// mirrored (its inner layer turns back when the body faces left).
const showBubble = (run, a, on, ms = 400) => {
  const b = bubbleOf(a);
  if (!b) return;
  if (on && b.firstElementChild) b.firstElementChild.style.transform = a.d < 0 ? "scaleX(-1)" : "";
  run.fx(b, [{ opacity: on ? 0 : 1 }, { opacity: on ? 1 : 0 }], { duration: ms, fill: "forwards" });
};
const fade = (C, a, to, ms = 300) => C.move(a.el, [{ opacity: to ? 0 : 1 }, { opacity: to ? 1 : 0 }], ms);
const sq = (run, a, kf, ms) => run.fx(a.el.sq, kf, { duration: ms, easing: "ease-in-out" });
// A hop on the spot, turning round.
async function hop(C, a) {
  const d = -a.d;
  if (!(await C.jump(a, a.x, a.y, 14, F.jump, 380))) return false;
  C.land(a);
  C.pose(a, F.up, d);
  return C.wait(150);
}
// A walk on leg L to x: the slip on ice once, on the first walk on a card
// of 60 px or more (frame 5, a 30 px slide), a droop between steps in the rain.
const SLIP_MIN = 60;
async function walkTo(C, st, P, a, L, x, speed = P.speed) {
  const dist = Math.abs(x - a.x), d = Math.sign(x - a.x) || a.d;
  if (P.slip && !st.slipped && L && L.c && dist >= SLIP_MIN) {
    st.slipped = true;
    if (!(await C.walk(a, L, a.x + (x - a.x) * 0.35, speed))) return false;
    C.pose(a, F.slip, d);
    C.run.fx(a.el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 620, easing: "ease-in-out" });
    const x1 = a.x + d * 30;
    if (!(await C.move(a.el, [C.at(a, a.x, a.y), C.at(a, x1, a.y)], 600, "ease-out"))) return false;
    a.x = x1;
    if (!(await C.wait(200))) return false;
    return C.walk(a, L, x, speed);
  }
  if (P.droop) {
    while (Math.abs(x - a.x) > 1) {
      const nx = Math.abs(x - a.x) > 40 ? a.x + d * 40 : x;
      if (!(await C.walk(a, L, nx, speed))) return false;
      if (!(await C.hold([[a, F.droop, d]], 300))) return false;
    }
    return true;
  }
  return C.walk(a, L, x, speed);
}

// The reading: frame 6 facing the strip, the bubble, held. Before it: the
// tail wrapped round in a frost, a shiver in the cold.
async function reading(run, C, a, P, dir) {
  if (P.wrap && !(await C.hold([[a, F.ball, dir]], 800))) return false;
  if (P.shiver) sq(run, a, [0, 1, -1, 1, 0].map((x) => ({ transform: `translateX(${x}px)` })), 300);
  C.pose(a, F.up, dir);
  showBubble(run, a, true);
  return C.wait(1900);
}
// Seven weeks pop in along the strip while it counts (paw and sit); the
// bubble fades with the last. Without a strip the bubble's picture pulses.
async function counting(run, C, a, P, d) {
  const n = P.weeks;
  if (!d || d.dead || !firstBox(d)) return pulse(run, C, a, n);
  if (P.fog) d.data.alpha = 0.45;
  for (let i = 0; i < n; i++) {
    popWeek(run, d);
    C.pose(a, i % 2 ? F.up : F.paw);
    if (i === n - 1) showBubble(run, a, false);
    if (i === n - 1 && P.reaction === "dash") { sq(run, a, [{ transform: "scaleY(1)" }, { transform: "scaleY(.85)" }, { transform: "scaleY(1)" }], 240); C.pose(a, F.droop); }
    if (!(await C.wait(P.pop))) return false;
  }
  return C.wait(300);
}
// No strip: the picture in the bubble pulses n times.
async function pulse(run, C, a, n) {
  const b = bubbleOf(a);
  for (let i = 0; i < n; i++) {
    if (b) run.fx(b, [{ transform: "scale(1)" }, { transform: "scale(1.15)" }, { transform: "scale(1)" }], { duration: 300 });
    C.pose(a, i % 2 ? F.up : F.paw);
    if (!(await C.wait(300))) return false;
  }
  showBubble(run, a, false);
  return C.wait(300);
}
// The reaction (bare: no strip, no nest: the poses only).
async function react(run, C, a, P, d, ctx, bare) {
  const dir = a.d;
  switch (P.reaction) {
    case "bliss": {
      // two hops on the spot (a later sequence by day: a stretch instead), then
      // the sprawl; at night it sits and watches the sky
      const night = ctx.phase === "night";
      if (P.later && !night) { if (!(await C.hold([[a, F.stretch, dir]], 800))) return false; }
      else for (let k = 0; k < 2; k++) if (!(await hop(C, a))) return false;
      if (night) return C.hold([[a, F.up]], 2000);
      C.pose(a, P.sprawl);
      run.later(P.sprawlMs / 2, () => sq(run, a, [{ transform: "scaleX(1)" }, { transform: "scaleX(1.06)" }, { transform: "scaleX(1)" }], 300));
      return C.wait(P.sprawlMs);
    }
    case "shrug":
      if (!(await C.hold([[a, [F.paw, F.droop, F.paw]]], 1800, 600))) return false;
      return C.hold([[a, [F.up, F.yawn]]], 1600, 400);
    case "hold":
      if (d && !d.dead) { d.data.sway = windOf(ctx); DECOR.redraw(d); }
      if (!(await C.hold([[a, F.flat]], 2000))) return false;
      return C.hold([[a, F.up]], 600);
    case "yawn":
      C.pose(a, F.yawn);
      sq(run, a, [{ transform: "scaleY(1)" }, { transform: "scaleY(1.12)" }, { transform: "scaleY(1)" }], 1500);
      if (!(await C.wait(1500))) return false;
      C.pose(a, F.up);
      sq(run, a, [0, 2, 0, 2, 0].map((y) => ({ transform: `translateY(${y}px)` })), 800);
      return C.wait(900);
    case "wet": {
      C.pose(a, F.paw);
      if (!(await C.wait(400))) return false;
      puff(run, a.x + a.d * 16, a.y - 30, { n: 2, spread: 3, colour: SS_PAL.v, dy: 12, fixed: !C.tied });
      if (!(await C.wait(900))) return false;
      return C.hold([[a, F.droop]], 2000);
    }
    case "dash":
      return C.hold([[a, F.droop]], 600);
    case "sleep":
      if (!(await C.hold([[a, F.up]], 800))) return false;
      sq(run, a, [0, 2, 0].map((y) => ({ transform: `translateY(${y}px)` })), 900);
      if (!(await C.wait(900))) return false;
      return C.hold([[a, F.ball]], 1000);
    case "peer":
      C.pose(a, F.peer);
      if (!bare && !(await fadeWeeks(run, C, d, 300))) return false;
      if (!(await C.wait(bare ? 1200 : 400))) return false;
      return C.hold([[a, F.paw]], 800);
    default: // calm
      return C.hold([[a, F.droop]], 1000);
  }
}
// Home to the nest: walk there, curl up, fade as the nest takes it in.
async function goHome(run, C, st, P, a, L, c, speed) {
  const x = nestX(st, c);
  if (L && !(await walkTo(C, st, P, a, L, x, speed))) return false;
  if (P.reaction === "dash") nestShiver(run, st);
  C.pose(a, F.ball);
  if (!(await fade(C, a, false))) return false;
  setNest(st, P.roof);
  return true;
}

// ---- the scenes
async function woken(run, st, ctx, P, look, side) {
  const S = sprites(), cards = DECOR.forPass(run.owner);
  let c = st.home && cards.find((k) => k.el === st.home);
  if (!c) { c = pickCard(cards, 220, { room: 60 }) || pickCard(cards, 120, { room: 60 }); st.home = c && c.el; }
  if (!c) return noCards(run, st, ctx, P, look, side);
  const snow = ctx.family === "snow", nestAt = side > 0 ? 0.25 : 0.75;
  if (!st.nest || st.nest.dead || st.nest.data.card !== c.el) nestOn(run, st, c, nestAt, snow ? NF.snowed : NF.home);
  else if (![NF.home, NF.roof, NF.snowed].includes(st.nest.data.frame)) setNest(st, snow ? NF.snowed : NF.home);
  if (P.short) return snooze(run, st, ctx, P, look, c);
  const L = cardLeg(c, side);
  return castPass(run, { side, legs: [L] }, async (C) => {
    const a = C.actor(S[P.sheet], ACTOR.name, { speed: P.speed, dress: dressOf(run, S, look, P) });
    a.el.style.opacity = "0";
    if (!(await C.wait(P.later ? 1600 : 3000))) return;
    // it stirs, climbs out, yawns (and stretches at dusk)
    nestShiver(run, st);
    if (!(await C.wait(600))) return;
    const nx = nestX(st, c), toward = nx < c.left + c.width / 2 ? 1 : -1;
    setNest(st, snow ? NF.emptySnow : NF.empty);
    C.place(a, nx + toward * 6, L.y, toward);
    C.pose(a, F.yawn);
    if (!(await fade(C, a, true))) return;
    if (!(await C.wait(P.yawnMs))) return;
    if (P.stretch && !(await C.hold([[a, F.stretch]], 800))) return;
    if (!(await walkTo(C, st, P, a, L, nx + toward * 26))) return;
    const d = stripFor(run, st, c, a, toward, P.icon);
    if (!(await reading(run, C, a, P, toward)) || !(await counting(run, C, a, P, d)) || !(await react(run, C, a, P, d, ctx))) return;
    if (P.end === "nest") { await goHome(run, C, st, P, a, L, c); return; }
    retireWeeks(st); // read: it goes off the way the weeks lay, so they go first
    const end = toward > 0 ? c.r - 26 : c.l + 26;
    if (!(await walkTo(C, st, P, a, L, end))) return;
    await C.exit(a, toward);
  });
}
// The strip: on the nest's card, beside the dormouse a (standing at a.x)
// on the side it faces (dir; the nest is behind it), when it fits there
// clear of it; else on another card it fits on; else none (the bubble pulses).
const STRIP_INSET = 6, STRIP_GAP = 4;
const stripW = () => 7 * (sprites().weekIcon.w + GAP) - GAP;
function stripFor(run, st, c, a, dir, icon) {
  retireWeeks(st);
  const W = stripW(), near = a.x + dir * (a.w / 2 + STRIP_GAP), lo = dir > 0 ? near : near - W;
  if (lo >= c.left + STRIP_INSET && lo + W <= c.left + c.width - STRIP_INSET) return weeksOn(run, st, c, (lo + W / 2 - c.left) / c.width, icon);
  const o = pickCard(DECOR.forPass(run.owner), W + 2 * STRIP_INSET, { avoid: [c.el] });
  return o ? weeksOn(run, st, o, 0.5, icon) : null;
}
const asleep = (st) => !!st.nest && !st.nest.dead && [NF.home, NF.roof, NF.snowed].includes(st.nest.data.frame);
// A route that ends on the nest's card el (cut after it), or null.
function routeHome(run, side, el) {
  const legs = routeVia(run, { side, score: (L) => legOnCard(L, el), enough: 1, tries: 12 });
  const k = legs ? legOnCard(legs, el) : -1;
  return k >= 0 ? legs.slice(0, k + 1) : null;
}

// The nest stays on its card for the window: the route is cut at that card;
// from an occupied nest the dormouse wakes there (woken) instead.
async function rounds(run, st, ctx, P, look, side) {
  const S = sprites(), snow = ctx.family === "snow";
  const home = st.nest && !st.nest.dead && st.home === st.nest.data.card && DECOR.forPass(run.owner).find((k) => k.el === st.home);
  if (home && P.short && firstBox(st.nest)) return snooze(run, st, ctx, P, look, home);
  if (home && asleep(st)) return woken(run, st, ctx, P, look, side);
  // no route found to the nest's card: it drops straight onto that card, so the nest never moves
  const toHome = home && (routeHome(run, side, home.el) || [cardLeg(home, side)]);
  return castPass(run, { side, pad: 26, ...(toHome ? { legs: toHome } : {}) }, async (C, legs) => {
    const a = C.actor(S[P.sheet], ACTOR.name, { speed: P.speed, dress: dressOf(run, S, look, P) });
    if (!legs) return bare(run, C, a, st, P, ctx, side);
    const last = legs[legs.length - 1], c = last.c;
    if (st.nest && !st.nest.dead && st.nest.data.card === c.el) setNest(st, snow ? NF.emptySnow : NF.empty);
    else nestOn(run, st, c, atOn(c, last.x1), snow ? NF.emptySnow : NF.empty);
    st.home = c.el;
    if (!(await C.drop(a, legs[0], legs[0].x0, side))) return;
    for (let i = 0; i < legs.length; i++) {
      const L = legs[i], dl = legDir(L);
      if (i > 0) {
        const gap = Math.hypot(L.x0 - a.x, L.y - a.y);
        if (!(await C.jump(a, L.x0, L.y, 30 + 0.15 * gap))) return;
        C.land(a, L);
      }
      if (i === 0 && (P.hop || P.sleepy)) {
        // the evening's extra hop, the small hours' yawn, halfway along the first card
        if (!(await walkTo(C, st, P, a, L, (L.x0 + L.x1) / 2))) return;
        if (P.hop) { if (!(await C.jump(a, a.x + dl * 24, L.y, 22))) return; C.land(a, L); }
        else if (!(await C.hold([[a, F.yawn, dl]], 1000))) return;
      }
      if (i < legs.length - 1 && !(await walkTo(C, st, P, a, L, L.x1))) return;
    }
    // on the nest's card: stop 40 px short of the nest, on the side it came from
    const nx = nestX(st, c), dn = Math.sign(nx - a.x) || legDir(last);
    if (!(await walkTo(C, st, P, a, last, onLeg(cardLeg(c), nx - dn * 40)))) return;
    const d = stripFor(run, st, c, a, -dn, P.icon);
    if (!(await reading(run, C, a, P, -dn)) || !(await counting(run, C, a, P, d)) || !(await react(run, C, a, P, d, ctx))) return;
    if (P.end === "nest") { await goHome(run, C, st, P, a, last, c); return; }
    retireWeeks(st); // read: the weeks go first, so its way off never crosses them (they may lie on another card)
    if (!(await walkTo(C, st, P, a, last, dn > 0 ? c.r - 26 : c.l + 26))) return; // on past the nest
    await C.exit(a, dn);
  });
}
// No cards: along the bottom edge (edgeLeg) to the middle, the bubble and
// the reaction's poses only, then curled up with two Zs, or off the far side.
function noCards(run, st, ctx, P, look, side) {
  const S = sprites();
  return castPass(run, { side, legs: null }, (C) => bare(run, C, C.actor(S[P.sheet], ACTOR.name, { speed: P.speed, dress: dressOf(run, S, look, P) }), st, P, ctx, side));
}
async function bare(run, C, a, st, P, ctx, side) {
  const E = edgeLeg(side, Math.ceil(a.w / 2)), mid = innerWidth / 2;
  const speed = Math.max(P.speed, Math.abs(mid - E.x0) / 4); // to the middle in 4 s at most
  C.place(a, E.x0, E.y, side);
  a.el.style.opacity = "";
  if (!(await C.walk(a, E, mid, speed))) return;
  if (!(await reading(run, C, a, P, side)) || !(await pulse(run, C, a, P.weeks)) || !(await react(run, C, a, P, null, ctx, true))) return;
  if (P.end === "nest") {
    C.pose(a, F.ball);
    for (const t of [0, 900]) run.later(t, () => { if (a.el.isConnected) rise(run, a.el, sprites().zed, a.w / 2, 4, { up: 22, ms: 1800, cls: "zed" }); });
    if (!(await C.wait(1600))) return;
    await fade(C, a, false, 600);
    return;
  }
  await C.walk(a, E, E.x1, speed);
}
// A later sequence in snow: it sleeps through it. Slow Zs; once an ear and
// an eye peek out, it pops up for a look at seven snowflakes and drops back in.
async function snooze(run, st, ctx, P, look, c) {
  const S = sprites();
  setNest(st, NF.snowed);
  const L = cardLeg(c, 1);
  return castPass(run, { side: 1, legs: [L] }, async (C) => {
    const a = C.actor(S[P.sheet], ACTOR.name, { speed: P.speed, dress: dressOf(run, S, look, P) });
    a.el.style.opacity = "0";
    if (!(await C.wait(3000))) return;
    setNest(st, NF.peek);
    if (!(await C.wait(1200))) return;
    const nx = nestX(st, c), toward = nx < c.left + c.width / 2 ? 1 : -1;
    setNest(st, NF.emptySnow);
    C.place(a, nx, L.y, toward);
    C.pose(a, F.up);
    if (!(await fade(C, a, true, 200))) return;
    showBubble(run, a, true, 200);
    const d = stripFor(run, st, c, toward, P.icon);
    if (!(await C.wait(500)) || !(await counting(run, C, a, P, d))) return;
    C.pose(a, F.ball);
    if (!(await fade(C, a, false, 300))) return;
    setNest(st, NF.snowed);
    if (!(await C.wait(2500))) return;
    retireWeeks(st);
  });
}

// ---- the story: one sequence per call
async function play(run, ctx) {
  const st = run.ss || (run.ss = { n: 0, side: Math.random() < 0.5 ? 1 : -1, nest: null, home: null });
  st.n++;
  st.side = -st.side;
  st.slipped = false;
  const P = plan(ctx, st.n > 1), look = LOOKS.of(ctx);
  st.zEvery = P.zEvery;
  zzz(run, st);
  if (!(await run.settle(1500))) return;
  if (P.scene === "woken") await woken(run, st, ctx, P, look, st.side);
  else await rounds(run, st, ctx, P, look, st.side);
  retireWeeks(st);
}

defineSeason({
  id: "siebenschlaefer-de",
  name: "Siebenschläfertag",
  since: "0.2.6",
  cultures: ["germany"],
  date: DATE.fixed(6, 27),
  region: "nationwide",
  // One day: the saying is about the day itself; nothing is done before or after it.
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true, // nothing of the show covers the card tops; snow on 27 June is read as seven weeks of snow
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the dormouse", select: '[data-sf-actor="dormouse"]' },
    decor: { name: "the nest", id: "siebenschlaefer-nest", min: 1 },
  },
  internals: { SS_PAL, NIGHT_PAL, BUBBLE_PAL, DORMOUSE, DORMOUSE_WIND, DORMOUSE_SNOW, DORMOUSE_SHADES, NEST, ICONS, WEEK, BUBBLE, ZED, F, NF, ICON, ART, sprites, sheetOf, plan },
});
} // end of the show's own code
}

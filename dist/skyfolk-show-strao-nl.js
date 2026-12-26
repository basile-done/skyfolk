// Skyfolk 0.3.3, show file "strao-nl": built from src/seasons/strao-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "strao-nl";
export const helpers = ["diary","props","route","sea"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, UMBRELLA, blank, blankFirst, boxesOf, breath, breather, cardLeg, castPass, defineSeason, diaryMark, diaryOf, fadeIn, fadeOut, follow, fr, frameEl, frameHtml, grid, groupPass, hl, keepChoice, lazyArt, legDir, nod, out, propLive, px, seaOn, setFrame, shadesOn, shown, snowTop, stamp, sweat, windOf } = K;
{ // the show's own code
// strao-nl: Straô, the beach ride of Renesse on Schouwen (the second Saturday of February, morning and afternoon, no lead-up or afterglow; in the morning villagers look over a row of decorated heavy horses, then the riders sit their horses in the shallow surf and the rider at the head blows a copper horn; in the afternoon the band leads the horses back and a plate of flat spice cakes goes round)
//
// One day, two parts of it. plan:
//   morning     the judging once (keuring): horses in a row, two jurors in
//               the gaps; then the surf (zee) for the rest of the morning.
//   noon hour   the surf.
//   afternoon   the surf once, then the ride home behind the band (thuis) and
//               the cakes (koek) in turn.
// What the date has seen is kept on the card, so nothing goes back. The
// standing scenes are one decoration each, horses, people and water inside
// it. Weather: ribbons hang in rain and stream in wind; umbrellas for the
// jurors and guests out of doors, snow on caps and backs, breath in the
// cold, shades for the people on foot in the heat; the cakes go round
// indoors (only sweat in the heat). The ride home walks one card, faded in
// and out at its ends. Without cards everyone walks along the bottom of the
// screen at the horses' walk, the surf with them; the jurors stop once to
// look the horses over.

// ---- art
const ST_PAL = {
  ...PAL, c: "#8a4b2a", h: "#b0662e", j: "#73432a", i: "#5a3420", m: "#3d2618", z: "#6b4a38", F: "#f0e2c0",
  K: "#2f3d5c", G: "#3d6b4a", D: "#7a3a3a", q: "#4a4640",
  C: "#c8743a", Q: "#f2ae6c", B: "#d9a832", P: "#efe4c8", t: "#a5672a", L: "#c58a45", T: "#3f9bb5", U: "#2b7590", V: "#8fd0dc",
};
const g2 = (rows) => rows.map((r) => [...r]);
// A heavy horse (24 × 22, facing right): X its coat, i the far legs, m mane
// and tail, F the feathering, k the eye and hooves, z the muzzle.
const HORSE_BODY = [
  "...................X.X..",
  "..................mXXX..",
  ".................mmXXXX.",
  "................mmXXXkX.",
  "...............mmXXXXXXX",
  "..............mmXXXXXXXX",
  ".............mmXXXX.XXzz",
  "............mmXXXXX..zz.",
  "...........mmXXXXX......",
  "...........mXXXXXX......",
  "....XXXXXXXXXXXXXX......",
  "..XXXXXXXXXXXXXXXX......",
  ".XXXXXXXXXXXXXXXXX......",
  "mXXXXXXXXXXXXXXXXX......",
  "mXXXXXXXXXXXXXXXX.......",
  "mm.XXXXXXXXXXXXX........",
];
const HORSE_LEGS = {
  s: ["...XXXXii....iXXX.......", "...XXX.ii....iXXX.......", "...XXX.ii....iXXX.......", "..FFFFFii....iFFFF......", "..FFFFFFF....FFFFFF.....", "..kkkk.kk....kk.kkkk...."],
  a: ["...XXXXii....iXXX.......", "..XXX..ii....ii.XXX.....", ".XXX....ii..ii...XXX....", ".FFFF...ii..ii...FFFF...", "FFFFF...FF..FF...FFFFF..", "kkkk....kk..kk....kkkk.."],
  b: ["...XXXXii....iXXX.......", "....XXXii....iXXX.......", "....iiXXX....XXXii......", "...ii..FFF..FFF..ii.....", "..FF..FFFF..FFFF..FF....", "..kk..kkkk..kkkk..kk...."],
};
// The ribbons, greenery and paper flowers: [x, y, colour] by the wind (0 limp,
// 1 a breeze, 2 streaming).
const MANE = [[17, 2], [16, 3], [15, 4], [14, 5], [13, 6], [12, 7], [11, 8], [11, 9]];
const TRIM = [0, 1, 2].map((w) => [
  [19, 1, "e"], [20, 2, "e"], [18, 0, "e"],
  ...MANE.map(([x, y], i) => [x - (w === 2 && i % 2 ? 1 : 0), y + (w === 0 && i % 2 ? 1 : 0), i % 2 ? "y" : "r"]),
  ...(w === 2 ? [[10, 6, "y"], [9, 7, "r"], [9, 8, "y"]] : []),
  [1, 12, "y"], [0, 13, "r"], [0, 14, "y"],
]);
// The head bowed towards the water: it comes down 3 rows on the neck.
function lowerHead(g) {
  const was = g.map((r) => r.slice());
  for (let y = 0; y <= 8; y++) for (let x = 15; x < 24; x++) g[y][x] = ".";
  for (let y = 0; y <= 8; y++) for (let x = 15; x < 24; x++) if (was[y][x] !== ".") g[y + 3][x] = was[y][x];
}
// o: legs (s, a, b), coat, wind, low (head down), swish (the tail).
function horseRows(o) {
  const g = g2([...HORSE_BODY, ...HORSE_LEGS[o.legs || "s"]]);
  if (o.low) lowerHead(g);
  for (const [x, y] of [[0, 16], [0, 17], [1, 16], [0, 18]]) px(g, x, y, "m");
  for (const [x, y, ch] of TRIM[o.wind]) px(g, x, y + (o.low && x > 14 && y < 9 ? 3 : 0), ch);
  if (o.swish) { for (const [x, y] of [[0, 16], [0, 17], [0, 18], [1, 16]]) px(g, x, y, "."); for (const [x, y] of [[0, 12], [0, 11], [1, 11], [0, 10]]) px(g, x, y, "m"); }
  return out(g).map((r) => r.replace(/X/g, o.coat));
}
// Frames of a horse: 0–3 walk, 4 stand, 5 head low, 6 tail swish, 7 (the
// lead's) the horn raised.
const H_FR = { stand: 4, low: 5, swish: 6, horn: 7 };
const HORSE_POSES = [{ legs: "a" }, { legs: "s" }, { legs: "b" }, { legs: "s" }, { legs: "s" }, { low: true }, { swish: true }, { legs: "s" }];
const horseFrames = (coat, wind) => HORSE_POSES.map((p) => horseRows({ ...p, coat, wind }));
// A rider in the saddle (the grid 24 × 27: the horse 5 rows down), in plain
// winter clothes; lead: with the copper horn, held low or (up) at the mouth.
function riddenRows(horse, coatCh, lead, up, low = false) {
  const g = g2(stamp(blank(24, 27), horse, 0, 5));
  hl(g, 7, 10, 1, "k"); hl(g, 7, 11, 2, "k"); hl(g, 8, 10, 3, "s"); px(g, 10, 3, "k"); hl(g, 8, 10, 4, "s"); hl(g, 8, 9, 5, "s");
  for (let y = 6; y <= 14; y++) hl(g, y < 8 ? 7 : 6, y < 8 ? 10 : 11, y, coatCh);
  hl(g, 8, 11, 15, "q"); hl(g, 9, 12, 16, "q"); hl(g, 11, 12, 17, "q"); hl(g, 11, 12, 18, "q"); hl(g, 11, 12, 19, "q"); hl(g, 11, 13, 20, "k");
  if (up) {
    hl(g, 11, 13, 8, coatCh); hl(g, 12, 13, 7, coatCh); px(g, 13, 6, "s");
    for (const [x, y] of [[11, 4], [12, 4], [13, 4], [14, 3], [15, 3], [16, 3], [17, 2], [18, 2], [19, 2]]) px(g, x, y, "C");
    px(g, 14, 2, "Q"); px(g, 17, 1, "Q"); hl(g, 20, 21, 1, "C"); hl(g, 20, 21, 2, "Q"); hl(g, 20, 21, 3, "C"); px(g, 22, 0, "C"); px(g, 22, 1, "Q"); px(g, 22, 2, "Q"); px(g, 22, 3, "C"); px(g, 22, 4, "C");
  } else {
    hl(g, 10, 12, 10, coatCh); hl(g, 12, 13, 11, "s");
    if (!low) for (const [x, y] of [[14, 11], [16, 11], [18, 11]]) px(g, x, y, "l");
    if (lead) { hl(g, 6, 10, 12, "C"); px(g, 8, 11, "Q"); hl(g, 11, 13, 12, "C"); px(g, 5, 11, "C"); px(g, 5, 12, "Q"); px(g, 5, 13, "C"); }
  }
  return out(g);
}
const riddenFrames = (coat, wind, cloth, lead) => HORSE_POSES.map((p, i) => riddenRows(horseRows({ ...p, coat, wind }), cloth, lead, lead && i === H_FR.horn, p.low));
const COATS = ["c", "h", "j"], CLOTH = ["K", "G", "K"];
// People (facing right): a dark coat, a cap. o: coat, legs, arm ("down",
// "out", "nod"), wide (the grid), more (drawn on the grid).
const LEG = { a: ["...qq..qq...", "..qq....qq..", "..qq....qq..", "..kk....kk.."], s: ["...qq..qq...", "...qq..qq...", "...qq..qq...", "...kkk.kkk.."] };
function personRows(o) {
  const g = blank(o.wide || 12, 18);
  const body = g2(g), c = o.coat || "K", hat = o.hat || "k", d = o.arm === "nod" ? 1 : 0, x0 = o.x || 0;
  const H = (a, b, y, ch) => hl(body, a + x0, b + x0, y, ch);
  H(4, 7, d, hat); H(3, 8, 1 + d, hat); H(4, 7, 2 + d, "s"); H(4, 7, 3 + d, "s"); px(body, 7 + x0, 3 + d, "k"); H(5, 6, 4 + d, "s");
  for (let y = 5; y <= 13; y++) H(y === 5 ? 4 : 3, y === 5 ? 7 : 8, y, c);
  H(4, 4, 6, hat === "k" ? "D" : hat);
  if (o.arm === "out") { H(7, 10, 8, c); H(11, 11, 8, "s"); }
  else { for (let y = 7; y <= 10; y++) H(5, 5, y, "k"); H(5, 5, 11, "s"); }
  LEG[o.legs || "s"].forEach((r, i) => [...r].forEach((ch, x) => ch !== "." && px(body, x + x0, 14 + i, ch)));
  if (o.more) o.more(body);
  return out(body);
}
// The people on foot: 0–3 walk, 4 stand, 5 a hand out, 6 a nod, 7
// (villagers) a cake in hand.
const P_FR = { stand: 4, out: 5, nod: 6, cake: 7 };
const walkOf = (o) => ["a", "s", "a", "s"].map((legs) => personRows({ ...o, legs }));
const cake = (g) => { hl(g, 10, 11, 7, "t"); px(g, 11, 8, "L"); };
const standing = (coat, hat) => [...walkOf({ coat, hat }), personRows({ coat, hat }), personRows({ coat, hat, arm: "out" }), personRows({ coat, hat, arm: "nod" }), personRows({ coat, hat, arm: "out", more: cake })];
// The bearer of the plate: a wide white plate of flat brown cakes held out
// (the frames as P_FR: the plate is always held out, so 5 is 4).
const plate = (g) => {
  hl(g, 8, 17, 10, "P"); hl(g, 9, 16, 11, "n"); hl(g, 10, 15, 12, "q"); hl(g, 9, 11, 9, "t"); hl(g, 13, 15, 9, "t"); hl(g, 11, 13, 8, "L"); px(g, 7, 10, "s");
};
const BEARER_O = { coat: "D", hat: "a", wide: 18, more: plate };
const BEARER = [...walkOf(BEARER_O), personRows(BEARER_O), personRows(BEARER_O), personRows({ ...BEARER_O, arm: "nod" })];
// The band (16 wide): 0–3 walk, 4 jump.
const BAND_MORE = {
  drum: (g) => {
    for (let y = 6; y <= 14; y++) for (let x = 7; x <= 15; x++) { const r = Math.hypot(x - 11, y - 10); if (r <= 4.3) px(g, x, y, r > 2.9 ? "r" : "P"); }
    px(g, 7, 6, "l"); px(g, 6, 5, "l");
  },
  horn: (g) => { hl(g, 8, 13, 4, "B"); hl(g, 10, 12, 6, "B"); px(g, 9, 5, "B"); px(g, 13, 5, "B"); for (let y = 2; y <= 6; y++) px(g, 15, y, "B"); hl(g, 14, 14, 3, "B"); px(g, 14, 4, "y"); px(g, 14, 5, "B"); px(g, 9, 6, "s"); },
  tuba: (g) => {
    hl(g, 0, 5, 0, "B"); hl(g, 1, 4, 1, "y"); hl(g, 2, 3, 2, "B"); for (let y = 3; y <= 12; y++) hl(g, 1, 2, y, "B");
    hl(g, 2, 9, 13, "B"); hl(g, 3, 9, 12, "B"); for (let y = 8; y <= 12; y++) px(g, 9, y, "B"); hl(g, 7, 9, 8, "B"); px(g, 10, 9, "s");
  },
};
const BAND = ["drum", "horn", "tuba"];
const bandFrames = (k) => ["a", "s", "a", "s", "a"].map((legs) => personRows({ coat: "K", wide: 16, legs, more: BAND_MORE[k] }));
// The water: a tile 16 × 4 that runs along the horses' feet (hooves and the
// lower feathering, no higher); rough: more foam.
const tile = (rows) => [rows];
const WATER = tile(["..nn.......nn...", "nnVVnnn..nnVVnnn", "TTTTVTTnnTTTTVTT", "UUUUUUUUUUUUUUUU"]);
const ROUGH = tile(["nnnn..nn.nnnn.nn", "VnnVnnnnVVnnnnnn", "TTnTVTTnnTTnTVTT", "UUUUUUUUUUUUUUUU"]);
// Two soft sound arcs.
const ARCS = [["...C..", "C...C.", ".C..C.", ".C..C.", "C...C.", "...C.."]];
const FOLK = { juror: ["K", "k"], juror2: ["G", "q"], guest: ["G", "D"], guest2: ["K", "a"] };
// the shades on the eye row, across the face (columns 5–7), a row lower on the nod
const eyes = (f) => [f[0][5] === "." ? 4 : 3, 5, 7];
const A = (frames, o) => ({ frames, pal: ST_PAL, ...o });
const bare = (frames) => A(frames, { ring: false });
const snowOf = (frames, maxRow = 3) => bare(snowTop(frames, { rel: true, maxRow, skip: "CQl" }));
const ART = {
  water: bare(WATER), rough: bare(ROUGH), waves: bare(WATER), wavesNight: bare(WATER), wavesFog: bare(WATER),
  arcs: A(ARCS), umbrella: A([UMBRELLA]), bearer: A(BEARER), bearerSnow: snowOf(BEARER), bearerShades: bare(shadesOn(BEARER, eyes)),
};
for (const [k, [coat, hat]] of Object.entries(FOLK)) {
  const f = standing(coat, hat);
  ART[k] = A(f); ART[`${k}Snow`] = snowOf(f); ART[`${k}Shades`] = bare(shadesOn(f, eyes));
}
for (const k of BAND) {
  const f = bandFrames(k);
  ART[k] = A(f); ART[`${k}Snow`] = snowOf(f); ART[`${k}Shades`] = bare(shadesOn(f, eyes));
}
for (let w = 0; w < 3; w++) COATS.forEach((coat, i) => {
  const horse = horseFrames(coat, w), ridden = riddenFrames(coat, w, CLOTH[i], false), lead = riddenFrames(coat, w, CLOTH[i], true);
  ART[`horse_${coat}${w}`] = A(horse); ART[`rider_${coat}${w}`] = A(ridden);
  if (!i) ART[`lead${w}`] = A(lead);
  if (!w) { ART[`horse_${coat}Snow`] = snowOf(horse, 14); ART[`rider_${coat}Snow`] = snowOf(ridden, 16); if (!i) ART.leadSnow = snowOf(lead, 16); }
});
const sprites = lazyArt(ART);

// ---- the story (pure; unit-tested)
const early = (ctx) => ctx.phase === "morning" || ctx.phase === "dawn" || (ctx.phase === "night" && ctx.rising);
// The scenes of the hour, in the order they come.
function sceneOf(ctx) {
  if (early(ctx)) return ["keuring", "zee"];
  if (ctx.phase === "afternoon") return ctx.noon ? ["zee"] : ["zee", "thuis", "koek"];
  return ["thuis"];
}
// The next sequence's scene from what the date has seen (st: keuring, zee,
// thuis: seen; last: thuis or koek, the one before).
function nextScene(ctx, st) {
  st = st || {};
  const list = sceneOf(ctx);
  if (early(ctx)) return st.keuring || st.zee || st.thuis ? "zee" : "keuring";
  if (list.length === 1) return list[0];
  if (!st.zee && !st.thuis) return "zee";
  return st.last === "thuis" ? "koek" : "thuis";
}
function weatherOf(ctx) {
  const wind = windOf(ctx), look = LOOKS.of(ctx), cold = ctx.band === "freezing" || ctx.band === "cold";
  return {
    ribbons: wind === 0 ? 0 : wind >= 2 ? 2 : 1, water: wind >= 3 || ctx.family === "exceptional" ? "rough" : "water",
    roll: wind >= 2 ? 1100 : 2200, breath: cold, fog: ctx.family === "fog", umbrella: look.acc === "umbrella",
    snow: look.acc === "snow", shades: look.acc === "shades", walk: look.hurry ? 1.2 : 1, sweat: false,
  };
}
// What the people of a standing scene wear: the cakes go round indoors
// (docs/DECISIONS.md, "Indoors"), so there nothing for the weather outside,
// only sweat in the hot band; the judging is out of doors.
function dressOf(ctx, kind, P) {
  if (kind !== "koek") return P;
  const look = LOOKS.of(ctx, { indoor: true });
  return { ...P, umbrella: false, snow: false, shades: false, breath: false, walk: 1, sweat: look.sweat };
}
// One speed for a whole group (px/s): a group with horses keeps the horses'
// walk; only people walking on their own step faster in a hurry.
const paceOf = (kind, P) => (kind === "koek" ? 40 * P.walk : 40);
// The bottom edge reaches EDGE px past each side, so the widest figure (a
// horse, 52 px, placed by its middle) is wholly off the screen at both ends;
// the longest a walk along it may take at a speed, so that groupPass keeps it.
const EDGE = 30, edgeMs = (width, speed) => Math.ceil(((width + 2 * EDGE) * 1000) / speed);
// The standing scenes' layouts, facing right: n horses (1–3). → { w, horses:
// [x…] (the last leads), people: [x…] }
function layout(kind, n) {
  if (kind === "zee") return { w: [68, 130, 192][n - 1], horses: [4, 66, 128].slice(0, n), people: [] };
  if (kind === "keuring") return { w: [84, 136, 220][n - 1], horses: [0, 84, 168].slice(0, n), people: [54, 138].slice(0, Math.max(1, n - 1)) };
  return { w: 112, horses: [], people: [0, 34, 82] };
}
const fits = (kind, width) => (kind === "koek" ? (width >= 120 ? 1 : 0) : [3, 2, 1].find((n) => width >= layout(kind, n).w + 8) || 0);
const BOX_H = 60;
// The shortest card the ride home walks (px): room to be seen at a walk.
const RIDE_MIN = 160;

// ---- the standing scenes (one decoration each)
// What a box holds: [key, sprite, x, y, flipped] for a scene facing right.
function parts(S, kind, n, P) {
  const L = layout(kind, n), list = [], hy = (sp) => BOX_H - sp.h;
  const person = (key, k, x, flip) => {
    list.push({ key, sp: S[k], x, flip });
    if (P.snow) list.push({ key: `${key}~snow`, of: key, sp: S[`${k}Snow`], x, flip, over: true });
    if (P.shades) list.push({ key: `${key}~shades`, of: key, sp: S[`${k}Shades`], x, flip, over: true });
    if (P.umbrella && k !== "bearer") list.push({ key: `${key}~um`, of: key, sp: S.umbrella, x, y: 3, over: true });
  };
  L.horses.forEach((x, i) => {
    const lead = kind === "zee" && i === n - 1, coat = COATS[i], name = kind === "zee" ? (lead ? "lead" : `rider_${coat}`) : `horse_${coat}`;
    const sp = S[`${name}${P.ribbons}`];
    list.push({ key: `h${i}`, sp, x, flip: false });
    if (P.snow) list.push({ key: `h${i}~snow`, of: `h${i}`, sp: S[`${name}Snow`], x, flip: false, over: true });
  });
  if (kind === "keuring") L.people.forEach((x, i) => person(`p${i}`, i ? "juror2" : "juror", x, i > 0));
  if (kind === "koek") { person("p0", "guest", 0, false); person("p1", "bearer", 34, false); person("p2", "guest2", 82, true); }
  return { w: L.w, list: list.map((q) => ({ ...q, y: q.y != null ? q.y : hy(q.sp) })) };
}
function paintBox(run, box, kind, P) {
  const D = box.data, S = sprites(), { list } = parts(S, kind, D.n, P);
  const room = box.card.r - (box.x + box.w) - (box.x - box.card.l), right = kind === "koek" || (room > 8 ? true : room < -8 ? false : D.right);
  const html = list.map((q) => {
    const um = q.key.endsWith("~um"), flip = !!(D.fl[q.key.split("~")[0]] ?? q.flip) !== !right;
    // the umbrella's shaft before the face, whichever way the person looks
    const at = um ? q.x + (flip === !right ? 5 : -15) : q.x, x = right ? at : box.w - at - q.sp.w;
    return frameHtml(q.sp, um ? 0 : D.fr[q.of || q.key] ?? (q.key[0] === "h" ? H_FR.stand : P_FR.stand), x, q.y, { attrs: `data-p="${q.key}"`, flip });
  });
  if (kind === "zee") {
    const w = S[P.water];
    html.push(`<div data-water style="position:absolute;left:0;top:${BOX_H - w.h}px;width:${box.w}px;height:${w.h}px;overflow:hidden"><div style="position:absolute;left:0;top:0;width:${box.w + w.w}px;height:${w.h}px;background:url(${w.url}) repeat-x 0 0/${w.w}px ${w.h}px;image-rendering:pixelated"></div></div>`);
    html.push(`<div data-arcs style="position:absolute;left:${right ? box.w - S.arcs.w : 0}px;top:0;width:${S.arcs.w}px;height:${S.arcs.h}px;opacity:0${right ? "" : ";transform:scaleX(-1)"}">${frameHtml(S.arcs)}</div>`);
  }
  box.el.innerHTML = html.join("");
  const sea = box.el.querySelector("[data-water]");
  if (sea) run.fx(sea.firstChild, [{ transform: "translateX(0)" }, { transform: `translateX(${-S[P.water].w}px)` }], { duration: P.roll, iterations: Infinity });
  D.sp = Object.fromEntries(list.map((q) => [q.key, q.sp]));
  D.drawn = Object.fromEntries(list.filter((q) => !q.of).map((q) => [q.key, q.flip]));
}
function sceneDecor(run, X, kind, n) {
  const { w } = layout(kind, n);
  return run.decorate({
    id: "st-scene", zone: "centre-top", at: 0.5, w, h: BOX_H, inset: 4, sink: 2,
    data: { cards: new Set(), kind, n, fr: {}, fl: {}, right: X.side > 0, sp: {}, drawn: {} },
    pick: (cards, d) => keepChoice(cards, d.data.cards, 1, (c) => c.width >= w + 8),
    draw: (box) => paintBox(run, box, kind, dressOf(run.ctx(), kind, X.W.P)),
    grow: (box) => fadeIn(box, 800),
    leave: (g) => fadeOut(g, 600),
  });
}
// Frame f of the part `key` (and what lies over it) in every box.
function pose(d, key, f) {
  if (!propLive(d)) return;
  d.data.fr[key] = f;
  for (const b of boxesOf(d)) for (const k of [key, `${key}~snow`, `${key}~shades`]) {
    const el = b.el.querySelector(`[data-p="${k}"]`);
    if (el && d.data.sp[k]) setFrame(el, d.data.sp[k], f);
  }
}
// A person turns round, from the way it faces now (at first: as drawn).
function turn(d, key) {
  if (!propLive(d)) return;
  d.data.fl[key] = !(d.data.fl[key] ?? !!d.data.drawn[key]);
  DECOR.redraw(d);
}
// The two arcs come and go, softly.
function arcs(run, d) {
  for (const b of propLive(d) ? boxesOf(d) : []) {
    const el = b.el.querySelector("[data-arcs]");
    if (el) run.fx(el, [{ opacity: 0 }, { opacity: 1, offset: 0.35 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], { duration: 1800, easing: "ease-in-out" });
  }
}
// Breath at the horses' muzzles while the scene lasts.
async function decorBreath(run, d, until) {
  while (!until.done && !run.dead && propLive(d)) {
    for (const b of boxesOf(d)) for (const el of b.el.querySelectorAll('[data-p^="h"]')) {
      if (el.dataset.p.includes("~") || DECOR.state !== "shown" || d.data.fr[el.dataset.p] === H_FR.low) continue;
      const r = el.getBoundingClientRect(), flip = /scaleX\(-1\)/.test(el.firstChild.style.transform);
      breath(run, flip ? r.left + 2 : r.right - 2, r.bottom - 32, { dx: flip ? -2 : 2 });
    }
    if (!(await run.sleep(2200))) return;
  }
}
// Sweat from the brows of the people at the cakes in the hot band (indoors).
async function decorSweat(run, d, until) {
  while (!until.done && !run.dead && propLive(d)) {
    for (const b of boxesOf(d)) for (const el of b.el.querySelectorAll('[data-p^="p"]')) {
      if (el.dataset.p.includes("~") || DECOR.state !== "shown") continue;
      const r = el.getBoundingClientRect(), flip = /scaleX\(-1\)/.test(el.firstChild.style.transform);
      sweat(run, flip ? r.right - 14 : r.left + 14, r.top + 6);
    }
    if (!(await run.sleep(1600))) return;
  }
}
// The beats of each standing scene: [ms to wait, what then].
const BEATS = {
  keuring: (run, d, D) => [
    [1600, () => pose(d, "p0", P_FR.out)], [1400, () => pose(d, "h0", H_FR.swish)], [900, () => pose(d, "h0", H_FR.stand)],
    [600, () => { pose(d, "p0", P_FR.nod); pose(d, "p1", P_FR.out); diaryMark(D, "keuring"); }], [1600, () => pose(d, "h1", H_FR.low)],
    [1400, () => { pose(d, "p0", P_FR.stand); turn(d, "p0"); pose(d, "p1", P_FR.nod); }], [1400, () => { pose(d, "h1", H_FR.stand); pose(d, "p0", P_FR.out); }],
    [1600, () => { turn(d, "p1"); pose(d, "p1", P_FR.out); pose(d, "p0", P_FR.nod); }], [1600, () => pose(d, "h2", H_FR.swish)],
    [1000, () => { pose(d, "h2", H_FR.stand); pose(d, "p0", P_FR.stand); pose(d, "p1", P_FR.stand); }],
  ],
  zee: (run, d, D) => {
    const lead = `h${d.data.n - 1}`, other = d.data.n > 1 ? "h0" : lead;
    const blow = () => { pose(d, lead, H_FR.horn); arcs(run, d); };
    return [
      [2400, blow], [2200, () => { pose(d, lead, H_FR.stand); diaryMark(D, "zee"); }], [1200, () => pose(d, other, H_FR.low)],
      [1600, () => pose(d, "h1", H_FR.swish)], [900, () => pose(d, "h1", H_FR.stand)], [1400, () => pose(d, other, H_FR.stand)],
      [1200, blow], [2200, () => pose(d, lead, H_FR.stand)], [1500, () => pose(d, "h1", H_FR.swish)], [900, () => pose(d, "h1", H_FR.stand)],
    ];
  },
  // the bearer faces p2 first, turns to p0, then back to p2
  koek: (run, d, D) => [
    [1800, () => pose(d, "p2", P_FR.out)], [1500, () => { pose(d, "p2", P_FR.cake); pose(d, "p1", P_FR.nod); diaryMark(D, "last", "koek"); }],
    [1600, () => { pose(d, "p1", P_FR.stand); pose(d, "p2", P_FR.nod); }], [1200, () => { turn(d, "p1"); pose(d, "p2", P_FR.cake); }],
    [1400, () => pose(d, "p0", P_FR.out)], [1500, () => { pose(d, "p0", P_FR.cake); pose(d, "p1", P_FR.nod); }], [1600, () => { pose(d, "p1", P_FR.stand); pose(d, "p0", P_FR.nod); }],
    [1600, () => { turn(d, "p1"); pose(d, "p0", P_FR.cake); }], [1500, () => pose(d, "p2", P_FR.nod)],
  ],
};
async function standScene(run, X, kind, n) {
  const { W, D } = X;
  let d = propLive(W.box);
  if (d && (d.data.kind !== kind || d.data.n !== n)) d = null;
  if (!d) {
    if (!(await clearBox(run, W))) return false;
    d = W.box = sceneDecor(run, X, kind, n);
    if (!(await run.sleep(900))) return false;
  }
  const until = { done: false };
  if (W.P.breath) decorBreath(run, d, until);
  if (dressOf(run.ctx(), kind, W.P).sweat) decorSweat(run, d, until);
  for (const [ms, act] of BEATS[kind](run, d, D)) {
    if (!(await run.sleep(ms)) || !propLive(d)) { until.done = true; return false; }
    act();
  }
  until.done = true;
  return true;
}
// The standing scene gone before anything else comes on.
async function clearBox(run, W) {
  if (!propLive(W.box)) return true;
  DECOR.retire(W.box);
  W.box = null;
  return run.sleep(800);
}

// ---- the walkers
function dressPerson(run, el, k, look, w) {
  const S = sprites();
  LOOKS.dress(run, el, look, {
    umbrella: w ? [4, -12] : null,
    strips: { snow: S[`${k}Snow`], shades: S[`${k}Shades`] },
    mouth: [6, 10],
  });
}
// Who walks, in order: [kind, sprite key, the data-sf-actor name].
function walkers(kind, P) {
  const w = P.ribbons, horse = (k) => ({ key: k, name: "horse", horse: true });
  if (kind === "thuis") return [...BAND.map((k) => ({ key: k, name: "band", band: true })), horse(`lead${w}`), horse(`rider_h${w}`)];
  if (kind === "zee") return [horse(`lead${w}`), horse(`rider_h${w}`), horse(`rider_j${w}`)];
  if (kind === "keuring") return [{ key: "juror", name: "villager", umbrella: true }, horse(`horse_c${w}`), horse(`horse_h${w}`), { key: "juror2", name: "villager", umbrella: true }];
  return [{ key: "guest", name: "villager", umbrella: true }, { key: "bearer", name: "bearer" }, { key: "guest2", name: "villager", umbrella: true }];
}
// Clear space between two figures' middles, and so the start of each (ms) at
// speed px/s.
function lags(widths, speed) {
  let t = 0;
  return widths.map((w, i) => (i ? (t += ((widths[i - 1] + w) / 2 + 10) / speed * 1000) : 0));
}
// On a card the ride home keeps its walk: each figure fades in at the card's
// start as it walks on, along it, and fades out at its end, never in the air
// (the brief: the horses are calm, no leaping).
const FADE_PX = 24;
async function calmLeg(C, L, a, speed) {
  const d = legDir(L), xa = L.x0 + d * FADE_PX, xb = L.x1 - d * FADE_PX, ms = (FADE_PX * 1000) / speed;
  C.place(a, L.x0, L.y, d);
  C.pose(a, -1, d);
  if (!(await C.move(a.el, [{ ...C.at(a, L.x0, L.y), opacity: 0 }, { ...C.at(a, xa, L.y), opacity: 1 }], ms))) return false;
  a.x = xa;
  if (!(await C.walk(a, L, xb, speed))) return false;
  C.pose(a, -1, d);
  a.x = L.x1;
  return C.move(a.el, [{ ...C.at(a, xb, L.y), opacity: 1 }, { ...C.at(a, L.x1, L.y), opacity: 0 }], ms);
}
async function walkScene(run, X, kind, legs) {
  const { S, D, W, side } = X, P = W.P, look = LOOKS.of(run.ctx()), speed = paceOf(kind, P);
  if (!(await clearBox(run, W))) return false;
  // fog: the horn is heard before anyone is seen
  if (kind === "thuis" && P.fog) {
    const x = legs ? (legDir(legs[0]) > 0 ? legs[0].c.l + 20 : legs[0].c.r - 32) : side > 0 ? 24 : innerWidth - 36;
    const el = frameEl(S.arcs, 0, 0, 0), at = `translate(${Math.round(x)}px,${Math.round((legs ? legs[0].y : innerHeight) - 56)}px)`;
    if (!legs) el.dataset.sfFixed = "";
    el.style.transform = at;
    run.stage.appendChild(el);
    run.fx(el, [{ transform: at, opacity: 0 }, { transform: at, opacity: 1, offset: 0.5 }, { transform: at, opacity: 0 }], { duration: 1600, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
    if (!(await run.sleep(1500))) return false;
  }
  let sea = null;
  const done = await castPass(run, { side, legs, speed }, async (C) => {
    const list = walkers(kind, P), M = list.map((m) => {
      const horse = !!m.horse;
      const a = C.actor(S[m.key], m.name, {
        speed, cycle: horse ? 800 : 560,
        dress: (el) => {
          if (!horse) return dressPerson(run, el, m.key, look, m.umbrella);
          if (P.snow) run.wear(el, S[`${m.key.replace(/\d$/, "")}Snow`], null, null, "snow");
          if (P.breath) follow(run, el, breather(run, [24, el.style.height === "58px" ? 26 : 16], { every: 2000 }), 200);
        },
      });
      a.el.style.opacity = "0"; // not there until its turn comes
      return { a, ...m };
    });
    if (!legs && kind === "zee") {
      // no cards: the surf along the bottom, over the horses' feet
      sea = seaOn(run, run.ctx(), { waves: S[P.water], wavesNight: S.wavesNight, wavesFog: S.wavesFog }, { ms: P.roll * 0.7, cls: "st-sea" });
    }
    const blow = async () => {
      const lead = M.find((m) => m.key.startsWith("lead"));
      if (!lead) return true;
      C.pose(lead.a, H_FR.horn);
      const fixed = !legs, el = frameEl(S.arcs, 0, 0, 0), r = lead.a.el.getBoundingClientRect(), d = lead.a.d;
      const at = `translate(${Math.round(d > 0 ? r.right - 2 : r.left - 10)}px,${Math.round(r.top)}px) scaleX(${d})`;
      if (fixed) el.dataset.sfFixed = "";
      el.style.transform = at;
      run.stage.appendChild(el);
      run.fx(el, [{ transform: at, opacity: 0 }, { transform: at, opacity: 1, offset: 0.4 }, { transform: at, opacity: 0 }], { duration: 1800, fill: "both" }).finished.then(() => el.remove(), () => el.remove());
      const ok = await C.wait(2400);
      if (ok) C.pose(lead.a, H_FR.stand);
      return ok;
    };
    const mark = C.wait(6000).then((ok) => {
      if (!ok) return;
      if (kind === "thuis") { diaryMark(D, "thuis"); diaryMark(D, "last", "thuis"); } else if (kind === "koek") diaryMark(D, "last", "koek"); else diaryMark(D, kind);
    });
    const starts = lags(M.map((m) => m.a.w), speed);
    // no cards: the lead halts in the surf and blows the horn; in the
    // judging the juror ahead turns to the horses behind him and nods
    const judge = async () => {
      const j = M[0].a;
      C.pose(j, P_FR.out, -side);
      if (!(await C.wait(1400))) return false;
      C.pose(j, P_FR.nod, -side);
      if (!(await C.wait(1600))) return false;
      C.pose(j, P_FR.out, -side);
      if (!(await C.wait(1400))) return false;
      C.pose(j, P_FR.stand, side);
      return true;
    };
    const at = innerWidth * (side > 0 ? 0.75 : 0.25);
    const stops = legs ? [] : kind === "zee" ? [{ leg: 0, x: at, action: () => blow() }] : kind === "keuring" ? [{ leg: 0, x: at, action: judge }] : [];
    if (legs) await Promise.all(M.map((m, i) => C.wait(starts[i]).then((go) => go && calmLeg(C, legs[0], m.a, speed))));
    else await groupPass(C, null, M, { side, lag: (i) => starts[i], gap: 62, stops, maxMs: edgeMs(innerWidth, speed), edge: EDGE, stand: (m) => (m.horse ? H_FR.stand : m.band ? 1 : P_FR.stand) });
    await mark;
  });
  if (sea) await sea.remove();
  return done;
}

// ---- one sequence
async function play(run, ctx) {
  const W = run.st || (run.st = { seq: 0, box: null });
  W.seq++;
  W.P = weatherOf(ctx);
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "stDate"), scene = nextScene(ctx, D.st), side = W.seq % 2 ? 1 : -1, S = sprites();
  const X = { W, D, S, side };
  // a change of weather redraws the scene that stands
  const sig = JSON.stringify(W.P);
  if (propLive(W.box) && W.sig !== sig) DECOR.redraw(W.box);
  W.sig = sig;
  const widest = Math.max(0, ...DECOR.forDecor(run.owner).map((c) => c.width));
  if (scene !== "thuis") {
    const n = fits(scene, widest);
    if (n) await standScene(run, X, scene, n);
    else await walkScene(run, X, scene, null);
  } else {
    // along the widest card with room above it (a blank one first); else
    // along the bottom of the screen
    const c = blankFirst(DECOR.forPass(run.owner).filter((k) => k.room >= 56 && k.r - k.l >= RIDE_MIN).sort((p, q) => q.r - q.l - (p.r - p.l)), { w: RIDE_MIN, up: 56 })[0];
    await walkScene(run, X, "thuis", c ? [cardLeg(c, side)] : null);
  }
  await run.sleep(1200);
}

defineSeason({
  id: "strao-nl",
  name: "Straô",
  aka: ["strao rijden", "straô-rieën", "strarijden"],
  since: "0.3.4",
  cultures: ["netherlands"],
  region: "Zeeland",
  date: DATE.nthWeekday(2, 6, 2), // the second Saturday of February: the Renesse ride
  parts: { lead: { days: 0 }, after: { days: 0 }, day: { phases: ["morning", "afternoon"] } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    decor: { name: "the horses", id: "st-scene", min: 1 },
  },
  internals: { ART, P_FR, RIDE_MIN, ST_PAL, sprites, sceneOf, nextScene, weatherOf, dressOf, paceOf, edgeMs, EDGE, layout, fits, lags, walkers, horseRows, riddenRows, H_FR, BOX_H },
});
} // end of the show's own code
}

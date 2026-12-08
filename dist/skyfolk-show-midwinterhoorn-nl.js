// Skyfolk 0.3.0, show file "midwinterhoorn-nl": built from src/seasons/midwinterhoorn-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "midwinterhoorn-nl";
export const helpers = ["route"];
export default function (K) {
"use strict";
const { $, ARC, DATE, DECOR, LOOKS, PAL, WILD, breath, cardLeg, castPass, cell, defineSeason, evening, fadeFrame, fadeIn, fadeOut, firstBox, frameEl, frameHtml, grid, lampsLit, lazyArt, legDir, legOnCard, line, nod, onCardEl, onLeg, out, ownCard, pen, pickCard, puff, px, route, routeVia, setFrame, shadesOn, shown, snowTop, steadyGlowHtml, stretchLeg, walkRoute, wearFrame } = K;
{ // the show's own code
// midwinterhoorn-nl: Midwinterhoornblazen (Overijssel and Gelderland, the first Sunday of Advent; one day: in the small hours and at dawn water is poured through the long horn at a stone well and it is laid on the rim to stay wet; by day a maker hollows half of a split trunk at a bench, and now and then in the afternoon the horn is blown; at dusk the blower takes the horn up, pours water through it and blows it out over the well, and far off a second blower answers from another farm; in the evening the blower goes home with the horn on the shoulder, and every other time blows once and is answered)
//
// The midwinter horn: a long, slightly bent wooden horn, over a metre, made
// from a split and hollowed trunk; kept wet so that the wood swells shut;
// blown alone at dusk from the first Sunday of Advent, often over a well,
// and answered from the next farm. The call is slow and plaintive: on the
// cards it is a few pale arcs drifting slowly away from the horn's bell and
// fading, never text or notes, never a flash. Nothing sacred is shown.
//
// The story, by time of day (plan() decides; the unit tests pin it down):
//   small hours, dawn: "nat": the blower comes to the well with the horn on
//     the shoulder and a bucket, pours the water through it and lays it
//     across the rim, the bucket at its foot.
//   morning, afternoon: "maken": at a bench a maker hollows one half of a
//     split, curved trunk with a gouge (the afternoon carries on from the
//     morning's groove). In the afternoon the maker opens and every third
//     pass is "blazen" instead, with one call and answer.
//   dusk: "blazen": the horn and the bucket wait by the well; the blower
//     takes them up, pours the water through the horn, sets the bucket
//     down and blows out over the well; far off on another card a second
//     blower by a farmhouse answers (twice; once in wild weather).
//   evening: "thuis": the blower comes past the well with the horn on the
//     shoulder; every other pass sets the bucket down and blows once, and
//     the far blower answers; stands a while towards the far farm and its
//     lit window, and goes home.
// Dusk is the horn's own time (the sources: "usually at twilight"); off dusk
// it sounds less often and once, so a day with no dusk (a polar night, a
// polar day) still hears it.
// Weather: the shared looks (umbrella, snow on the cap, a glow at night and
// in fog, a hurry in storms, one slip on ice, breath in a frost, sunglasses
// in the heat); snow on the well, the bench and the farm in snowfall; in fog
// the far farm is faint; its window is lit at dusk, at night and in fog.

// ---- art
const MH_PAL = {
  ...PAL,
  C: "#3d4858", S: "#2e3744", c: "#2a2a31", N: "#5a4030", L: "#3b3732", // coat, sleeve, cap, hair, trousers
  H: "#8a5a2c", h: "#c38d50", m: "#e2cc92", q: "#1d2024", // the horn: wood, its light, the elder mouthpiece; dark (the bell, the well)
  I: "#a5aeb6", i: "#d5dce2", W: "#8cc2ea", // the bucket, its rim; water
  X: "#9aa0a7", x: "#6c7279", Y: "#c9ced4", // the well's stones, their joints, the rim
  R: "#8f4f3a", T: "#43352b", Q: "#6b5f52", F: "#ffd98a", f: "#2c3240", // the farm: brick, timber, roof, a lit and a dark window
  J: "#a8784a", j: "#6e4c2c", K: "#b8925e", G: "#4a3422", // the bench, its legs; the split trunk, its hollow
  A: "#efe3c2", // the call
};
const pal = (o) => ({ ...MH_PAL, ...o });
const MAKER_P = pal({ C: "#6a5242", S: "#57412f", c: "#55585e", N: "#8a7a66" });

// A grown-up in a flat cap and a long coat, facing right, 16 × 24. legs:
// [a, b] | "tuck"; arm: a path from the shoulder (9, 8), the last pixel the
// hand; tool: the gouge in the hand (work).
const ARMS = {
  carry: [[0, 1], [1, 2], [1, 3], [1, 4], [2, 5]], side: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5]],
  blow: [[1, -1], [2, -2], [3, -3]], pour: [[1, -1], [2, -2], [3, -4], [3, -5], [3, -6]],
  work: [[1, 0], [2, 1], [3, 2], [4, 3]], work2: [[1, 1], [2, 2], [3, 3], [4, 4]], reach: [[1, 0], [2, 1], [3, 2], [4, 3], [5, 4], [6, 5]],
};
function body(o = {}) {
  const g = grid(16, 24), [P, H, V] = pen(g), lg = o.legs || [0, 0];
  H(5, 8, 0, "c"); H(4, 9, 1, "c"); H(4, 11, 2, "c");
  for (let y = 3; y <= 6; y++) H(5, 10, y, "s");
  V(4, 3, 5, "N"); P(9, 4, "k");
  for (let y = 7; y <= 17; y++) H(y === 7 ? 4 : 3, 10, y, "C");
  if (lg === "tuck") { H(4, 9, 18, "L"); H(4, 5, 19, "L"); H(8, 9, 19, "L"); H(3, 5, 20, "k"); H(8, 10, 20, "k"); }
  else {
    const [a, b] = lg;
    for (let y = 18; y <= 22; y++) { const t = (y - 18) / 4, A = Math.round(a * t), B = Math.round(b * t); H(4 + A, 5 + A, y, "L"); H(7 + B, 8 + B, y, "L"); }
    H(4 + a, 6 + a, 23, "k"); H(7 + b, 9 + b, 23, "k");
  }
  const path = ARMS[o.arm || "carry"];
  path.forEach(([dx, dy], i) => P(9 + dx, 8 + dy, i === path.length - 1 ? "s" : "S"));
  if (o.tool === 1) { P(14, 12, "b"); P(15, 13, "i"); }
  if (o.tool === 2) { P(14, 13, "b"); P(15, 13, "i"); }
  return out(g);
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
const sheet = (arm, more) => [...W4.map((legs) => body({ legs, arm })), body({ legs: "tuck", arm }), body({ legs: [-2, 2], arm: "reach" }), body({ arm }), ...more.map(body)];
// the blower: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 pour, 8 blow, 9 reach, 10 rest (arms down)
const BLAZER = sheet("carry", [{ arm: "pour" }, { arm: "blow" }, { arm: "reach" }, { arm: "side" }]);
const BF = { stand: 6, pour: 7, blow: 8, reach: 9, rest: 10 };
// the maker: 0-3 walk, 4 jump, 5 slip, 6 stand, 7-8 the gouge at work
const MAKER = sheet("side", [{ arm: "work", tool: 1 }, { arm: "work2", tool: 2 }]);
const MF = { stand: 6, work: [7, 8] };
const EYE = [4, 8, 10]; // the row of the eye and the span the sunglasses cover (every frame: the head never bends)

// The horn: a curve from the narrow end (x0, y0, the elder mouthpiece) to
// the bell (x1, y1), sagging by sag, thickening towards the bell, its top
// edge light, the bell's mouth dark. On grid g, offset (ox, oy).
function horn(g, ox, oy, x0, y0, x1, y1, sag) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + sag, n = 90;
  let last = null;
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t, x = Math.round(u * u * x0 + 2 * u * t * mx + t * t * x1), y = Math.round(u * u * y0 + 2 * u * t * my + t * t * y1);
    const th = t < 0.12 ? 1 : t < 0.55 ? 2 : t < 0.85 ? 3 : 4, top = y - Math.floor((th - 1) / 2);
    for (let k = 0; k < th; k++) px(g, ox + x, oy + top + k, t < 0.1 ? "m" : k === 0 ? "h" : "H");
    last = [x, top];
  }
  px(g, ox + last[0], oy + last[1] + 1, "q"); px(g, ox + last[0], oy + last[1] + 2, "q");
}
const HORN = {
  shoulder: [12, 9, -14, 4, 2], blow: [11, 5, 34, 6, 2], pour: [30, 10, 12, -1, 2], // [x0, y0, x1, y1, sag] in the body's pixels
};
const BUCKET = ["i.ii.i", ".iiii.", ".IIII.", ".IkkI.", ".IIII.", "..II.."]; // the handle over the pail
const TIPPED = ["...II.", "..IIIi", ".IIIIi", "IIIIi.", ".IIi..", "..WW..", "...W..", "...W.."];
// What the blower carries, pinned over the body: 0 the horn on the shoulder
// and the bucket in hand, 1 the horn alone, 2 pouring (the bucket tipped
// into the bell, the horn's narrow end down over the well), 3 blowing (the
// horn held out level from the mouth), 4 nothing. The grid's origin is the
// body's (LOAD_OX, LOAD_OY).
const LOAD_OX = 18, LOAD_OY = 8, LD = { carry: 0, horn: 1, pour: 2, blow: 3, none: 4 };
function load(f) {
  const g = grid(LOAD_OX + 40, LOAD_OY + 24), put = (rows, x, y) => rows.forEach((r, j) => [...r].forEach((ch, i) => ch !== "." && px(g, LOAD_OX + x + i, LOAD_OY + y + j, ch)));
  const hn = (k) => horn(g, LOAD_OX, LOAD_OY, ...HORN[k]);
  if (f === 0 || f === 1) hn("shoulder");
  if (f === 0) put(BUCKET, 9, 13);
  if (f === 2) { hn("pour"); put(TIPPED, 8, -8); }
  if (f === 3) hn("blow");
  return out(g);
}
const LOAD = [0, 1, 2, 3, 4].map(load);

// The stone well, 36 × 28 (the well 20 wide in the middle): item 0 bare, 1
// the bucket at its foot, 2 the bucket and the horn laid across the rim;
// +3 the same in snow.
const WELL_ROWS = 28;
function snowOn(rows, keep = "") {
  const g = rows.map((r) => [...r]);
  for (let x = 0; x < g[0].length; x++) {
    const y = g.findIndex((r) => r[x] !== ".");
    if (y < 0 || keep.includes(g[y][x])) continue;
    g[y][x] = "n";
    if (y > 0) g[y - 1][x] = "n";
  }
  return g.map((r) => r.join(""));
}
function well(f) {
  const g = grid(36, WELL_ROWS), [P, H] = pen(g), item = f % 3;
  H(9, 26, 14, "Y"); H(8, 9, 15, "Y"); H(10, 25, 15, "q"); H(26, 27, 15, "Y"); H(8, 27, 16, "Y");
  for (let y = 17; y <= 27; y++) {
    H(8, 27, y, "X"); P(27, y, "x");
    if (y === 20 || y === 24) H(8, 27, y, "x");
    else for (let x = 8 + ((Math.floor((y - 17) / 4) % 2) ? 2 : 5); x < 27; x += 6) P(x, y, "x");
  }
  if (item >= 1) BUCKET.forEach((r, j) => [...r].forEach((ch, i) => ch !== "." && P(i, 22 + j, ch)));
  if (item === 2) horn(g, 0, 0, 4, 12, 33, 11, -1);
  const rows = out(g);
  return f >= 3 ? snowOn(rows) : rows;
}
const WELL = [0, 1, 2, 3, 4, 5].map(well);
const WELL_MOUTH = 15; // the row of the dark opening

// The far farm, 38 × 20: a farmhouse under a big roof, a window, and beside
// it the second blower, small with distance. who: 0 nobody, 1 standing with
// the horn down, 2 blowing; +3 the window lit; +6 snow.
const FAR_BELL = [37, 10]; // the far horn's bell while it blows
function farm(f) {
  const g = grid(38, 20), [P, H, V] = pen(g), who = f % 3, lit = Math.floor(f / 3) % 2, snow = f >= 6;
  for (let y = 1; y <= 9; y++) H(11 - y, 10 + y, y, y === 9 ? "T" : "Q");
  H(9, 12, 1, "T");
  for (let y = 10; y <= 19; y++) H(3, 18, y, "R");
  V(3, 10, 19, "T"); V(18, 10, 19, "T"); H(3, 18, 10, "T");
  for (let y = 13; y <= 19; y++) H(6, 10, y, "T");
  H(7, 9, 12, "T");
  for (let y = 13; y <= 15; y++) H(13, 15, y, lit ? "F" : "f");
  H(12, 16, 16, "T");
  if (who) {
    H(27, 29, 9, "c"); H(27, 30, 10, "c"); H(28, 30, 11, "s"); H(28, 30, 12, "s"); P(30, 11, "k");
    for (let y = 13; y <= 17; y++) H(26, 30, y, "C");
    P(27, 18, "L"); P(29, 18, "L"); H(26, 27, 19, "k"); H(29, 30, 19, "k");
    if (who === 1) { P(31, 14, "m"); line(g, 32, 15, 36, 19, "H"); P(37, 19, "q"); }
    else { P(31, 12, "m"); line(g, 32, 12, 36, 10, "H"); V(37, 9, 11, "H"); }
  }
  const rows = out(g);
  return snow ? snowOn(rows, "skLCmHhq") : rows;
}
const FARM = Array.from({ length: 12 }, (_, f) => farm(f));
const FARM_WIN = [14, 14];

// The bench, 36 × 20, at hip height, with one half of a split, curved
// trunk on it (bark below, the split face on top): stage 0 the face rough,
// 1 the hollow begun, 2 hollowed nearly to the end; +3 snow.
function bench(f) {
  const g = grid(36, 20), [P, H] = pen(g), stage = f % 3, hollow = [0, 10, 20][stage];
  H(1, 34, 11, "J"); H(1, 34, 12, "j");
  for (let y = 13; y <= 19; y++) { P(4 - Math.floor((y - 13) / 3), y, "j"); P(31 + Math.floor((y - 13) / 3), y, "j"); }
  for (let x = 4; x <= 31; x++) {
    const y = 10 - Math.round(3 * Math.sin((Math.PI * (x - 4)) / 27));
    P(x, y, "b"); P(x, y - 1, "K"); P(x, y - 2, "K"); P(x, y - 3, "l");
    if (x >= 7 && x < 7 + hollow) { P(x, y - 3, "G"); P(x, y - 2, "G"); }
  }
  const rows = out(g);
  return f >= 3 ? snowOn(rows) : rows;
}
const BENCH = Array.from({ length: 6 }, (_, f) => bench(f));

// The call: a pale arc, growing (three frames), drawn over the cards.
function arcFrame(r) {
  const g = grid(9, 17);
  for (let k = -55; k <= 55; k += 5) { const t = (k * Math.PI) / 180; px(g, 1 + Math.round(r * Math.cos(t)), 8 + Math.round(r * Math.sin(t)), "A"); }
  return out(g);
}
const ARC = [3, 5, 7].map(arcFrame);
const DROP = [[".W", "WW", ".W"].map((r) => r)];

const art = (frames, o) => ({ frames, pal: MH_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  blazer: art(BLAZER), maker: art(MAKER, { pal: MAKER_P }),
  blazerSnow: over(snowTop(BLAZER, { on: "c" })), makerSnow: over(snowTop(MAKER, { on: "c" })),
  blazerShades: over(shadesOn(BLAZER, () => EYE)), makerShades: over(shadesOn(MAKER, () => EYE)),
  load: art(LOAD), well: art(WELL), farm: art(FARM), bench: art(BENCH), arc: art(ARC), drop: art(DROP),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// One scene per time of day (cell: the small hours, dawn, morning,
// afternoon, dusk, the evening). Dusk is the horn's own time: every pass
// there is the call and its answer, twice. Off dusk it sounds less often,
// once, so that a day without a dusk still hears it: in the afternoon the
// maker opens and every third pass is the call (opener "maken", scene
// "blazen"); in the evening every other pass the blower, on the way home,
// blows once and is answered. n: the pass in this time of day, from 0.
const SCENE_OF = ["nat", "nat", "maken", "blazen", "blazen", "thuis"];
const OPENER_OF = [null, null, null, "maken", null, null];
const AFTERNOON_CALL = 3, EVENING_CALL = 2; // a call every 3rd pass of the afternoon, every 2nd of the evening
const sceneOf = (ctx) => [OPENER_OF[cell(ctx)], SCENE_OF[cell(ctx)]].filter(Boolean);
// the scene that plays on pass n of this time of day
function playOf(ctx, n = 0) {
  const c = cell(ctx);
  return OPENER_OF[c] && n % AFTERNOON_CALL !== AFTERNOON_CALL - 1 ? OPENER_OF[c] : SCENE_OF[c];
}
function plan(ctx, n = 0) {
  const c = cell(ctx), scene = SCENE_OF[c], play = playOf(ctx, n), f = ctx.family;
  const call = play === "blazen" || (play === "thuis" && n % EVENING_CALL === 0);
  return {
    scene, opener: OPENER_OF[c], play,
    call, // the horn sounds on this pass, and is answered
    snow: f === "snow",
    lit: lampsLit(ctx), // the far farm's window
    faint: f === "fog", // the far farm half lost in it
    rounds: c === 4 && !WILD(f) ? 2 : 1, // call and answer, and again at dusk; once off dusk and in wild weather
    farm: play === "blazen" || play === "thuis",
    who: call ? 1 : 0, // the second blower out by the farm when the horn sounds
    well: play === "blazen" ? 2 : 0, // the horn and the bucket wait on the well, from the morning's wetting
    bench: c === 3 ? 1 : 0, // the afternoon carries on from the morning's groove
    slip: !!LOOKS.of(ctx).slip,
  };
}
const farmFrame = (P, who) => who + (P.lit ? 3 : 0) + (P.snow ? 6 : 0);

// ---- the places on the cards
// The well's box: the well at its foot in the middle, room around it for
// the call drifting away from the horn's bell (box px).
const SC = 2, CALL = 56, CALL_UP = 66, FAR_CALL = 44;
const BELL_DX = 48; // the blower stands this far (px) from the well's middle: the bell over it
const NEED = { nat: 200, maken: 180, blazen: 200, thuis: 200 };
const deco = (run, spec, el) => run.decorate({ zone: "centre-top", inset: 4, sink: 2, pick: onCardEl(el), grow: fadeIn, leave: fadeOut, ...spec });
function setPlace(run, S, P, card, d, cards) {
  const h = {};
  if (P.play === "maken") {
    const sp = S.bench;
    h.bench = deco(run, { id: "bank", at: 0.5 + d * 0.12, w: sp.w, h: sp.h, data: { f: P.bench + (P.snow ? 3 : 0) }, draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0); } }, card.el);
    return h;
  }
  const W = S.well, w = 2 * CALL + 24, hh = Math.max(W.h, CALL_UP);
  h.well = deco(run, {
    id: "put", at: 0.5 + d * 0.14, w, h: hh, data: { f: P.well + (P.snow ? 3 : 0) },
    draw: (box) => { box.el.innerHTML = frameHtml(W, box.data.f, (w - W.w) / 2, hh - W.h); },
  }, card.el);
  if (P.farm) {
    const fc = farCard(cards, card, S);
    if (fc) {
      const F = S.farm, flip = fc.left + fc.width / 2 > card.left + card.width / 2, fw = F.w + FAR_CALL, fh = F.h + 20;
      h.farm = deco(run, {
        id: "hoeve", at: 0.5, w: fw, h: fh, data: { f: farmFrame(P, P.who), flip },
        draw: (box) => {
          const D = box.data, x = D.flip ? FAR_CALL : 0, y = fh - F.h, style = P.faint ? "opacity:.5" : "";
          const wx = x + (D.flip ? F.w - (FARM_WIN[0] + 1) * SC : (FARM_WIN[0] + 1) * SC), lit = Math.floor(D.f / 3) % 2;
          box.el.innerHTML = (lit ? steadyGlowHtml(34, wx, y + (FARM_WIN[1] + 1) * SC, { opacity: P.faint ? 0.3 : 0.5 }) : "") + frameHtml(F, D.f, x, y, { flip: D.flip, style });
        },
      }, fc.el);
    }
  }
  return h;
}
// The far farm's card: another card, as far from the well's as the screen
// allows, wide enough and with room above it.
function farCard(cards, near, S) {
  const need = S.farm.w + FAR_CALL + 12, mid = (c) => [c.left + c.width / 2, c.top];
  const [x0, y0] = mid(near), vh = typeof innerHeight === "number" ? innerHeight : 800;
  const ok = cards.filter((c) => c.el !== near.el && c.width >= need && c.top > 0 && c.top < vh * 0.85 && !(c.room < S.farm.h + 24));
  const dist = (c) => { const [x, y] = mid(c); return Math.hypot(x - x0, y - y0); };
  return ok.sort((a, b) => dist(b) - dist(a))[0] || null;
}
// Viewport points of a decoration's box.
const wellMid = (d) => { const b = firstBox(d); return b && { x: b.x + b.w / 2, y: b.y + b.h }; };

// ---- the call: pale arcs drifting slowly away from a bell and fading
// (opacity and transform only; inside the decoration's box, so they go
// with it on scroll). at(box) → the bell in box px; dir: the way it goes.
function arc(run, S, d, at, dir) {
  const b = firstBox(d);
  if (!b) return;
  const A = S.arc, p = at(b), el = frameEl(A, 0, p.x - A.w / 2, p.y - A.h / 2, { flip: dir < 0, attrs: 'data-call=""' });
  b.el.appendChild(el);
  run.fx(el, [{ transform: "translate(0px,0px)", opacity: 0 }, { transform: `translate(${dir * 10}px,-2px)`, opacity: 0.6, offset: 0.3 }, { transform: `translate(${dir * 34}px,-6px)`, opacity: 0 }], { duration: 3600, easing: "ease-out", fill: "forwards" });
  run.later(1200, () => setFrame(el, A, 1));
  run.later(2400, () => setFrame(el, A, 2));
  run.later(3700, () => el.remove());
}
async function call(X, d, at, dir, n) {
  for (let i = 0; i < n; i++) { arc(X.run, X.S, d, at, dir); await $(X.C.wait(1300)); }
  return $(X.C.wait(2300));
}
// the main horn's bell, over the well (box px)
const wellBell = (dir) => (b) => ({ x: b.w / 2 + dir * 4, y: b.h - 36 });
// the far horn's bell (box px), facing away from the house
const farBell = (F) => (b) => {
  const flip = b.data.flip, x = flip ? FAR_CALL : 0, y = b.h - F.h;
  const bx = (FAR_BELL[0] + 1) * SC, by = (FAR_BELL[1] + 1) * SC;
  return { x: x + (flip ? F.w - bx : bx), y: y + by };
};

// ---- the people
const WHO = { blazer: { name: "blazer" }, maker: { name: "maker" } }; // data-sf-actor
const hold = (X, a, f, ms, d = X.d) => $(X.C.hold([[a, f, d]], ms, 260));
function blower(X, f) {
  const { C, S, run, look } = X, k = look.hurry ? LOOKS.HURRY : 1, m = {};
  const a = C.actor(S.blazer, WHO.blazer.name, { speed: 50 * k, cycle: 520 / k, dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: [-10, -14], strips: { snow: S.blazerSnow, shades: S.blazerShades }, glow: 64, mouth: [4, 12] });
    m.load = wearFrame(el, S.load, -LOAD_OX * SC, -LOAD_OY * SC, "load", f);
  } });
  a.load = m.load;
  return a;
}
const setLoad = (X, a, f) => setFrame(a.load, X.S.load, f);
function maker(X) {
  const { C, S, run, look } = X, k = look.hurry ? LOOKS.HURRY : 1;
  return C.actor(S.maker, WHO.maker.name, { speed: 50 * k, cycle: 520 / k, dress: (el) => LOOKS.dress(run, el, look, { umbrella: [-10, -14], strips: { snow: S.makerSnow, shades: S.makerShades }, glow: 64, mouth: [4, 12] }) });
}
// a few steps back the way they came, a hop down, faded
async function leave(X, a, dir) {
  const { C, L } = X, x = onLeg(L, a.x + dir * 26);
  if (Math.abs(x - a.x) > 4 && !(await C.walk(a, L, x))) return false;
  return C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + dir * 22, a.y + 30), opacity: 0 }], 520, "ease-in");
}
const setWell = (X, f, ms = 600) => fadeFrame(X.run, X.h.well, f + (X.P.snow ? 3 : 0), ms);
// the water poured through the horn: drops from its narrow end into the well
function drops(X, a) {
  const { C, S, L, h } = X, w = wellMid(h.well), from = { x: a.x + X.d * 44, y: L.y - 30 };
  if (!w) return;
  for (let i = 0; i < 7; i++) C.wait(i * 260).then((ok) => ok && C.toss(S.drop, 0, from, { x: w.x + X.d * (i % 3 - 1), y: L.y - 26 }, 0, 380));
}

// One scene on its card: the route there, then act(X).
function routeTo(run, el, side) {
  const cards = DECOR.forPass(run.owner), card = cards.find((c) => c.el === el);
  if (!card) return null;
  const legs = routeVia(run, { cards, side, want: new Set([el]), max: 3, room: 64 }), k = legOnCard(legs, el);
  if (k < 0) return { legs: [cardLeg(card, side, 12)], k: 0 };
  return { legs: legs.slice(0, k + 1), k };
}
async function atPlace(X0, act) {
  const { run, side, P, r } = X0, look = X0.look, k0 = look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side, legs: r.legs, stand: 6, speed: 50 * k0, cycle: 520 / k0 }, async (C, legs) => {
    const L = legs[r.k], d = legDir(L), X = { ...X0, C, legs, k: r.k, L, d, slip: P.slip };
    stretchLeg(L, L.x0 - d * 200, L.x1 + d * 200, 8);
    await act(X);
  });
}
// on ice one slip on the way, on any leg the walk is long enough for (walkRoute asks only past 90 px)
const walkIn = (X, a, x) => walkRoute(X.C, X.legs, { a }, X.k, x, { slip: () => X.slip && !(X.slip = false) });
// where the blower stands to pour and to blow: the bell over the well
const blowAt = (X) => { const w = wellMid(X.h.well); return w && onLeg(X.L, w.x - X.d * BELL_DX); };
const farDir = (X, a) => { const b = firstBox(X.h.farm); return b ? Math.sign(b.x + b.w / 2 - a.x) || X.d : X.d; };

// The horn blown over the well, P.rounds times, each answered from the far
// farm; with no far farm on the screen, no turn towards it and no wait.
async function callAndAnswer(X, a) {
  const { C, h, P, S } = X;
  for (let i = 0; i < P.rounds; i++) {
    C.pose(a, BF.blow, X.d); setLoad(X, a, LD.blow);
    await call(X, h.well, wellBell(X.d), X.d, i ? 2 : 3);
    C.pose(a, BF.stand, X.d); setLoad(X, a, LD.horn);
    if (!h.farm || h.farm.dead) { await hold(X, a, BF.stand, 900); continue; }
    await hold(X, a, BF.stand, 900, farDir(X, a));
    await fadeFrame(X.run, h.farm, farmFrame(P, 2), 500);
    await call(X, h.farm, farBell(S.farm), h.farm.data.flip ? -1 : 1, i ? 2 : 3);
    await fadeFrame(X.run, h.farm, farmFrame(P, 1), 500);
    await hold(X, a, BF.stand, 900, X.d);
  }
}

// ---- the scenes
const SCENES = {
  // the small hours and dawn: water through the horn, then the horn laid across the rim to stay wet
  nat: (X0) => atPlace(X0, async (X) => {
    const { C } = X, x = blowAt(X);
    if (x == null) return;
    const a = blower(X, LD.carry);
    await $(walkIn(X, a, x));
    C.pose(a, BF.stand, X.d);
    await $(C.wait(600));
    C.pose(a, BF.pour, X.d); setLoad(X, a, LD.pour);
    drops(X, a);
    await $(C.wait(2400));
    C.pose(a, BF.reach, X.d); setLoad(X, a, LD.none);
    await setWell(X, 2);
    await hold(X, a, BF.rest, 2800);
    return $(leave(X, a, -X.d));
  }),
  // morning and afternoon: the maker hollows the split trunk with a gouge
  maken: (X0) => atPlace(X0, async (X) => {
    const { C, h, run, P } = X, b = firstBox(h.bench);
    if (!b) return;
    const mid = b.x + b.w / 2, x = onLeg(X.L, mid - X.d * (b.w / 2 + 4)), a = maker(X);
    await $(walkIn(X, a, x));
    C.pose(a, MF.stand, X.d);
    await $(C.wait(700));
    const end = P.bench + 1 + (P.snow ? 3 : 0), chips = () => puff(run, a.x + X.d * 26, X.L.y - 20, { n: 3, spread: 8, colour: MH_PAL.K, dx: X.d * 6, dy: -4, ms: 600 });
    for (let i = 0; i < 6; i++) {
      chips();
      await hold(X, a, MF.work, 1000);
    }
    fadeFrame(run, h.bench, end, 900);
    for (let i = 0; i < 3; i++) { chips(); await hold(X, a, MF.work, 1000); }
    await hold(X, a, MF.stand, 2200);
    nod(run, a);
    await $(C.wait(600));
    return $(leave(X, a, -X.d));
  }),
  // dusk (and a turn in the afternoon): the horn taken up, the water poured through it, the call over the well, the answer from far off
  blazen: (X0) => atPlace(X0, async (X) => {
    const { C } = X, x = blowAt(X);
    if (x == null) return;
    const a = blower(X, LD.none);
    await $(walkIn(X, a, x));
    C.pose(a, BF.stand, X.d);
    await $(C.wait(500));
    C.pose(a, BF.reach, X.d);
    await setWell(X, 0);
    setLoad(X, a, LD.carry);
    await hold(X, a, BF.stand, 700);
    C.pose(a, BF.pour, X.d); setLoad(X, a, LD.pour);
    drops(X, a);
    await $(C.wait(2400));
    C.pose(a, BF.reach, X.d); setLoad(X, a, LD.horn);
    await setWell(X, 1, 500);
    await hold(X, a, BF.stand, 600);
    await callAndAnswer(X, a);
    await hold(X, a, BF.stand, 1500);
    C.pose(a, BF.reach, X.d);
    await setWell(X, 0, 500);
    setLoad(X, a, LD.carry);
    await hold(X, a, BF.stand, 600);
    return $(leave(X, a, -X.d));
  }),
  // the evening: home past the well, the horn on the shoulder; every other
  // pass the bucket set down and one call over the well, answered from far
  // off; a while still towards the far farm's lit window
  thuis: (X0) => atPlace(X0, async (X) => {
    const { C, P } = X, w = wellMid(X.h.well);
    if (!w) return;
    const a = blower(X, LD.carry);
    await $(walkIn(X, a, blowAt(X)));
    if (P.call) {
      C.pose(a, BF.stand, X.d);
      await $(C.wait(500));
      C.pose(a, BF.reach, X.d); setLoad(X, a, LD.horn);
      await setWell(X, 1, 500);
      await hold(X, a, BF.stand, 600);
      await callAndAnswer(X, a);
      C.pose(a, BF.reach, X.d);
      await setWell(X, 0, 500);
      setLoad(X, a, LD.carry);
      await hold(X, a, BF.stand, 600);
    }
    await hold(X, a, BF.stand, P.call ? 2000 : 3600, farDir(X, a));
    nod(X.run, a);
    await hold(X, a, BF.stand, 1500, farDir(X, a));
    return $(leave(X, a, -X.d));
  }),
};
// No card to stand on: the blower (or by day the maker) walks along the bottom of the screen.
function stroll(X0) {
  const { run, side, P } = X0;
  return castPass(run, { side, legs: null }, async (C) => {
    const X = { ...X0, C }, a = P.play === "maken" ? maker(X) : blower(X, LD.carry);
    await C.stroll(a, side, 11000);
  });
}

// ---- one sequence: one place
async function show(run, ctx) {
  const S = sprites(), st = run.mh || (run.mh = { seq: 0, last: null });
  const c = cell(ctx), n = st.cell === c ? ++st.n : ((st.cell = c), (st.n = 0));
  const seq = st.seq++, P = plan(ctx, n), side = seq % 2 ? -1 : 1, look = LOOKS.of(ctx), X0 = { run, S, ctx, P, st, side, look };
  if (!(await run.settle(1500))) return;
  const cards = DECOR.forDecor(run.owner), o = { room: 70, own: ownCard(run) };
  const card = pickCard(cards, NEED[P.play], { ...o, avoid: st.last ? [st.last] : [] }) || pickCard(cards, NEED[P.play], o);
  if (!card) { await stroll(X0); return run.sleep(1200); }
  st.last = card.el;
  const r = routeTo(run, card.el, side), d = r ? legDir(r.legs[r.k]) : side;
  // a stand-in card (no route to it): the blower strolls with the horn, so the well stands bare and nobody is out by the far farm
  const h = setPlace(run, S, r ? P : { ...P, well: 0, who: 0 }, card, d, cards);
  try {
    await (r ? SCENES[P.play]({ ...X0, card, h, r }) : stroll(X0));
    await run.sleep(1200);
  } finally {
    for (const x of Object.values(h)) if (x && !x.dead) DECOR.retire(x);
  }
}

defineSeason({
  id: "midwinterhoorn-nl",
  name: "Midwinterhoornblazen",
  since: "0.3.0",
  cultures: ["netherlands"],
  date: DATE.weekdayOnOrAfter(11, 27, 0),
  region: ["Overijssel", "Gelderland"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dusk" },
    actor: { name: "the horn blower", select: '[data-sf-actor="blazer"]' },
    decor: { name: "the well", id: "put", min: 1 },
  },
  internals: {
    ART, sprites, BLAZER, MAKER, BF, MF, LOAD, LD, LOAD_OX, LOAD_OY, HORN, WELL, FARM, BENCH, ARC, SCENE_OF, OPENER_OF, AFTERNOON_CALL, EVENING_CALL, SCENES, sceneOf, playOf, plan, farmFrame, NEED, BELL_DX,
  },
});
} // end of the show's own code
}

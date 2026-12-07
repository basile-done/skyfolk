// Skyfolk 0.2.8, show file "sretenje-rs": built from src/seasons/sretenje-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.8";
export const id = "sretenje-rs";
export const helpers = ["route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, PAL, SEASONS, blank, boxesOf, breath, cardLeg, castPass, defineSeason, edgeLeg, evening, firstBox, frameHtml, glowHtml, grid, hl, lazyArt, legDir, line, mirror, onLeg, out, ownCard, pickCard, puff, px, rise, routeVia, setFrame, snowTop, stamp, sway, sweat, walkOff, wearFrame, windOf } = K;
{ // the show's own code
// sretenje-rs: Sretenje (Serbia, 15–16 February), the bear and its shadow: a brown bear wakes in its den on a card and looks for its shadow; the real sky decides: in sunshine it sees it, takes fright and goes back to sleep (winter goes on), under a grey sky it finds none and ambles off over the cards past a first green shoot (winter is ending); at night it only looks out at the dark; a candle burns in a cottage window on another card
//
// The folk half of the day only: no flag, no uprising, no church. The bear
// is a plain brown bear (no clothes, no umbrella, no lantern); the household
// candle is the only light, and nothing flashes.
//
// Every sequence is a fresh look at the sky (plan(ctx)): the card remembers
// nothing, so if the sun comes out between two sequences, the next bear
// sees its shadow. The verdict comes from the condition family and the
// phase of the day only: night gives none (no sun, no shadow), a clear sky
// gives the shadow (it grows in as the sun comes up at dawn), a partly
// cloudy sky gives it late (the cloud moves off the sun), any other sky
// none. Where the sun is comes from the card's `rising` (left while it
// rises, right while it sets), so the shadow points the other way.
//
// The den and the cottage are card decorations for the whole window (they
// fade on scroll and come back re-measured); the bear is a castPass actor
// that comes out of the den's mouth. The den goes at the end of its card on
// the sun's side, so the bear walks out the way its shadow points (either
// end at night). Without two usable cards there is no
// den and no cottage: the bear strolls along the bottom of the screen and
// tells the story by the way it leaves.

// ---- palette: PAL plus the show's own colours
const ST_PAL = { ...PAL, q: "#1d1a24", h: "#ffe2a0", L: "#ffd27a", m: "#6b5a48", x: "#8d8a84", t: "#9b3b2c" };
const SUN_PAL = { ...ST_PAL, n: "#ffe2a0" }; // the sunlit strip: snowTop's white made sunlight

// ---- the bear, 20 × 18, facing right (44 × 40 px with its outline)
// Built from parts: the torso (rows 5–13), a head, four legs (rows 14–17;
// the far pair in the darker brown). A shoulder hump higher than the rump
// and a long pale snout carry the likeness.
const BW = 20, BH = 18;
const TORSO = [
  ".........bbb...",
  ".....bbbbbbbbb.",
  "...bbbbbbbbbbbb",
  "..bbbbbbbbbbbbb",
  ".bbbbbbbbbbbbbb",
  ".bbbbbbbbbbbbbb",
  ".bbbbbbbbbbbbbb",
  ".abbbbbbbbbbbba",
  "..aaaaaaaaaaaa.",
];
const HEADS = {
  base: ["..a....", ".bbbb..", "bbkbbb.", "bbbblll", "bbbbllk", "bbbb..."],
  sniff: ["..a....", ".bbbb.k", "bbkbbll", "bbbbll.", "bbbb...", "bbbb..."],
  yawn: ["..a....", ".bbbbl.", "bbkbbll", "bbbkk..", "bbbbll.", "bbbb..."],
  pant: ["..a....", ".bbbb..", "bbkbbb.", "bbbbllk", "bbbbkr.", "bbbbll."],
  back: ["....a..", "..bbbb.", ".bbbkbb", "lllbbbb", "kllbbbb", "...bbbb"], // turned back over the shoulder
};
const LEG_X = [2, 5, 10, 13]; // hind near, hind far, front near, front far
// o: head, hx, hy, dx (the body shifted), dy (the torso lowered), feet [4 offsets of the paws], lift (a front paw up), spikes, legs (false: none)
function bearOf(o = {}) {
  const g = grid(BW, BH), dx = o.dx || 0, dy = o.dy || 0, feet = o.feet || [0, 0, 0, 0];
  const leg = (i, near) => {
    const x = LEG_X[i] + dx, top = 14 + dy, ch = near ? "b" : "a";
    for (let y = top; y <= 17; y++) {
      if (o.lift && i === 2 && y > 15) continue;
      const xx = y >= 16 ? x + feet[i] : x;
      hl(g, xx, xx + 1, y, y === 17 && near ? "a" : ch);
    }
  };
  if (o.legs !== false) { leg(1, false); leg(3, false); }
  TORSO.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x + dx, y + 5 + dy, ch); }));
  (o.head || HEADS.base).forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, x + (o.hx != null ? o.hx : 13) + dx, y + (o.hy != null ? o.hy : 6) + dy, ch); }));
  if (o.spikes) for (const x of [7, 9, 11]) px(g, x + dx, 4 + dy, "a");
  if (o.ragged) for (const x of o.ragged) px(g, x + dx, 4, "b");
  if (o.legs !== false) { leg(0, true); leg(2, true); }
  return out(g);
}
const UPRIGHT = [
  "..........a.........",
  ".........bbbbl......",
  "........bbkbbllk....",
  "........bbbbbl......",
  ".........bbbb.......",
  "........bbbbbb......",
  ".......bbbbbbbb.....",
  ".......bbbbbbabb....",
  "......bbbbbbbbab....",
  "......bbbbbbbb.a....",
  "......bbbbbbbb......",
  "......bbbbbbbb......",
  "......bbbbbbbb......",
  "......abbbbbba......",
  ".......bbbbbb.......",
  ".......bb..bb.......",
  ".......bb..bb.......",
  "......aaa..aaa......",
];
const STRETCH = [
  "....................",
  "....................",
  "....................",
  "....................",
  "....................",
  ".bbb................",
  "bbbbbbb.............",
  "bbbbbbbbbb..........",
  "abbbbbbbbbbbb.......",
  ".bbbbbbbbbbbbbb.....",
  ".bbaaabbbbbbbbbb....",
  ".bb...aabbbbbbbbb...",
  ".bb.....aabbbbbb.a..",
  ".bb.......bbbbbbbb..",
  ".bb.......bbkbbbbll.",
  ".bb.......bbbbbbbllk",
  ".bb.....bbbbbbbbbbb.",
  ".aa.....aaaaaaaaaaa.",
];
const SIT = [
  "....................",
  "....................",
  "....................",
  "..........a.........",
  ".........bbbb.......",
  "........bbkbbll.....",
  "........bbbbbllk....",
  ".......bbbbbb.......",
  "......bbbbbbb.......",
  ".....bbbbbbbbb......",
  "....bbbbbbbbbb......",
  "...bbbbbbbbbbb......",
  "...bbbbbbbbbbb......",
  "..bbbbbbbbbbab......",
  "..bbbbbbbbb.ab......",
  "..bbbbbbbbb.ab......",
  "..abbbbbbbb.ab......",
  "...aaaaaaa..aa......",
];
const LIE = [
  ...blank(BW, 11),
  "........bbb.........",
  "....bbbbbbbbb..a....",
  "..bbbbbbbbbbbbbbb...",
  ".bbbbbbbbbbbbbkbb...",
  ".bbbbbbbbbbbbbbbbll.",
  ".abbbbbbbbbbbbbbbllk",
  "..aaaaaaaaaaaaaaaaa.",
];
// Frames: 0–3 walk, 4 jump, 5 slip, then the poses below.
const F = { STAND: 6, SNIFF: 7, UP: 8, YAWN: 9, STRETCH: 10, LOOK: 11, STARTLE: 12, SIT: 13, SHAKE: 14, PANT: 16, LIE: 17 };
const BEAR = [
  bearOf({ feet: [-1, 1, 1, -1] }),
  bearOf({ hy: 7 }),
  bearOf({ feet: [1, -1, -1, 1] }),
  bearOf({ hy: 7 }),
  bearOf({ dy: -1, feet: [-1, -1, 2, 2] }), // jump: stretched, front paws reaching
  bearOf({ dy: 1, feet: [-2, -1, 2, 2] }), // slip: legs splayed, belly lower
  bearOf(), // stand
  bearOf({ head: HEADS.sniff, hy: 4 }), // sniff: nose up
  UPRIGHT,
  bearOf({ head: HEADS.yawn, hy: 4 }),
  STRETCH,
  bearOf({ head: HEADS.back, hx: 12, hy: 7 }), // looking down and back over the shoulder
  bearOf({ dx: -1, spikes: true, lift: true }), // startle: pulled back, hackles up, a front paw lifted
  SIT,
  bearOf({ dx: -1, ragged: [8, 12] }), // shake one way
  bearOf({ dx: 1, ragged: [9, 11] }), // and the other
  bearOf({ head: HEADS.pant }),
  LIE,
];
const BEAR_SNOW = snowTop(BEAR, { rel: true });

// ---- the shadow, 40 × 4 (80 × 8 px, no outline): a flat silhouette lying
// on the card from the bear's feet; long (a low sun) or mid, standing or
// upright; frames 4–7 the same pointing the other way. The only "q" of the show.
const SH_LONG = [
  "..............qq.....................q..",
  "qq.......qqqqqqqqqq...............qqqq..",
  "qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq.",
  ".qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq..",
];
const SH_MID = [
  ".........qq.........q...................",
  "qq....qqqqqqqq....qqqq..................",
  "qqqqqqqqqqqqqqqqqqqqqqqqq...............",
  ".qqqqqqqqqqqqqqqqqqqqqqq................",
];
const SH_LONG_UP = [
  "..................................qqq...",
  "...........qq...................qqqqqq..",
  "qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq.",
  ".qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq..",
];
const SH_MID_UP = [
  "...................qqq..................",
  "..........q......qqqqqq.................",
  "qqqqqqqqqqqqqqqqqqqqqqqqq...............",
  ".qqqqqqqqqqqqqqqqqqqqqqq................",
];
const SH4 = [SH_LONG, SH_MID, SH_LONG_UP, SH_MID_UP], SHADOW = [...SH4, ...SH4.map(mirror)];

// ---- the den, 32 × 18 (68 × 40 px): a low mound of earth with stones and
// dry stalks, an arched mouth (12 × 11) on the right, dark inside.
const DW = 32, DH = 18, MOUTH = { x0: 17, x1: 28, y0: 7 };
const inMouth = (x, y) => y >= MOUTH.y0 && y <= 17 && x >= MOUTH.x0 && x <= MOUTH.x1 && !(y === 7 && (x < 19 || x > 26)) && !(y === 8 && (x < 18 || x > 27));
function denBase() {
  const g = grid(DW, DH);
  for (let y = 0; y < DH; y++) {
    const dy = 18 - (y + 0.5);
    if (dy > 15.5) continue;
    const half = 16 * Math.sqrt(1 - (dy / 15.5) ** 2);
    for (let x = 0; x < DW; x++) if (Math.abs(x + 0.5 - 16) <= half) g[y][x] = "m";
  }
  for (let y = 0; y < DH; y++) for (let x = 0; x < DW; x++) if (inMouth(x, y)) g[y][x] = "k";
  for (let y = 0; y < DH; y++) for (let x = 0; x < DW; x++) {
    if (g[y][x] !== "m") continue;
    if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => inMouth(x + a, y + b))) g[y][x] = "a";
  }
  for (const [x, y] of [[2, 15], [3, 15], [3, 14], [7, 10], [8, 10], [11, 14], [12, 14], [12, 13], [14, 5], [15, 5], [6, 6]]) px(g, x, y, "x");
  for (const [x, y] of [[12, 2], [12, 1], [14, 2], [14, 1], [14, 0], [17, 2], [17, 1], [19, 2]]) px(g, x, y, "l");
  return out(g);
}
const DEN0 = denBase();
const IN_DEN = {
  asleep: [19, 13, ["...bbbb...", "..bbbbbbb.", ".bbbbbbbbb", ".bbbbbbbbb", ".aaaaaaaaa"]],
  stir: [19, 11, ["....w.w...", "..........", "....bbbb..", "...bbbbbbb", "..bbbbbbbb", "..bbbbbbbb", "..aaaaaaaa"]],
  head: [23, 11, ["...a.....", "..bbbb...", ".bbkbbb..", ".bbbblll.", ".bbbbbllk", "bbbbbb..."]],
  nose: [23, 11, ["...a...k.", "..bbbbll.", ".bbkbbl..", ".bbbbb...", ".bbbbb...", "bbbbbb..."]],
  down: [23, 11, ["...a.....", "..bbbb...", ".bbkbbb..", ".bbbbbb..", ".bbbbbll.", "bbbbbbllk"]],
};
const BODY_IN = [19, 16, ["bbbbbbbb", "aaaaaaaa"]]; // the rest of the bear, inside, behind a head that is out
const DEN = [
  DEN0,
  stamp(DEN0, IN_DEN.asleep[2], IN_DEN.asleep[0], IN_DEN.asleep[1]),
  stamp(DEN0, IN_DEN.stir[2], IN_DEN.stir[0], IN_DEN.stir[1]),
  ...["head", "nose", "down"].map((k) => stamp(stamp(DEN0, BODY_IN[2], BODY_IN[0], BODY_IN[1]), IN_DEN[k][2], IN_DEN[k][0], IN_DEN[k][1])),
];
const D = { EMPTY: 0, ASLEEP: 1, STIR: 2, HEAD: 3, NOSE: 4, DOWN: 5 };
const DEN_SNOW = snowTop([DEN0], { rel: true, maxRow: 12, skip: "l" });
const ICICLES = ["nn.nng.nn.nn", ".g..g...g..g", ".g......g..."]; // 12 × 3, under the arch (freezing)
// The first shoot (5 × 7): a tip, two leaves, a white bud hanging, the bud with frost.
const SPROUT = [
  [".....", ".....", ".....", ".....", ".....", "..e..", "..e.."],
  [".....", ".....", "e....", "ee.ee", ".eee.", "..e..", "..e.."],
  ["..ee.", "..e.n", "e...n", "ee.ee", ".eee.", "..e..", "..e.."],
  ["..ee.", "..e.n", "g...n", "eg.ge", ".eee.", "..e..", "..e.."],
];
const SPROUT_SNOW = snowTop(SPROUT, { rel: true, maxRow: 6 });
// Old tracks (24 × 5): four paw prints leading from the mouth (day 2), each a pad and two toes.
const TRACKS = [
  "a.a.........a.a.........",
  "aaa.........aaa.........",
  "aaa...a.a...aaa...a.a...",
  "......aaa.........aaa...",
  "......aaa.........aaa...",
];

// ---- the cottage, 24 × 22 (52 × 48 px): whitewashed walls, a tiled roof,
// a chimney, a door, a window with a wooden frame and a candle on the sill.
// Nothing blue anywhere (the unit test checks it). 0 dark, 1 lit, 2 lit, the candle lower.
function cottageOf(f) {
  const g = grid(24, 22);
  for (let y = 2; y <= 11; y++) for (let x = 12 - (y - 1); x <= 11 + (y - 1); x++) px(g, x, y, y === 2 || (y % 3 === 0 && x % 2) ? "d" : "t");
  for (let y = 0; y <= 5; y++) { px(g, 16, y, "l"); px(g, 17, y, "a"); }
  for (let y = 12; y <= 21; y++) { hl(g, 3, 10, y, "n"); hl(g, 11, 20, y, "w"); }
  for (let y = 15; y <= 21; y++) hl(g, 5, 8, y, "a");
  px(g, 7, 18, "k");
  for (let y = 13; y <= 20; y++) hl(g, 12, 18, y, "b");
  for (let y = 14; y <= 19; y++) hl(g, 13, 17, y, f ? "L" : "a");
  px(g, 15, 14, "b");
  hl(g, 13, 17, 15, "b");
  hl(g, 14, 16, 19, "k"); // the holder
  if (f === 2) { px(g, 15, 18, "w"); px(g, 15, 17, "y"); } else { px(g, 15, 17, "w"); px(g, 15, 18, "w"); if (f) px(g, 15, 16, "y"); }
  return out(g);
}
const COTTAGE = [0, 1, 2].map(cottageOf);
const COTTAGE_SNOW = snowTop([COTTAGE[0]], { maxRow: 11, thick: 2 });
const ZED = ["kkkk", "..k.", ".k..", "kkkk"]; // dark with a pale rim: it reads on a white card and on a dark one

const ART = {
  bear: { frames: BEAR, pal: ST_PAL },
  bearSnow: { frames: BEAR_SNOW, ring: false },
  sunlit: { frames: BEAR_SNOW, ring: false, pal: SUN_PAL },
  shadow: { frames: SHADOW, ring: false, pal: ST_PAL },
  den: { frames: DEN, pal: ST_PAL },
  denSnow: { frames: DEN_SNOW, ring: false },
  icicles: { frames: [ICICLES], ring: false },
  sprout: { frames: SPROUT },
  sproutSnow: { frames: SPROUT_SNOW, ring: false },
  tracks: { frames: [TRACKS], ring: false },
  cottage: { frames: COTTAGE, pal: ST_PAL },
  cottageSnow: { frames: COTTAGE_SNOW, ring: false },
  zed: { frames: [ZED], pal: { ...PAL, o: PAL.w } },
};
const sprites = lazyArt(ART);

// ---- the plan of one sequence: pure, from the context alone
const COLD = ["freezing", "cold", "cool"];
// The bear's dress: only the shared snow on its back and breath in a frost;
// no umbrella, no shades, no glow, its own look for the heat (it pants).
const DRESS = { mouth: [18, 22], sweat: false };
function plan(ctx) {
  const c = ctx || {}, ph = c.phase, fam = c.family, band = c.band, second = (c.dayIndex || 0) >= 1;
  const verdict = ph === "night" ? "none" : fam === "clear" || fam === "partly" ? "winter" : "spring";
  const shadow = verdict !== "winter" ? "none" : fam === "partly" ? "late" : ph === "dawn" ? "grow" : "now";
  const sunSide = c.rising === true ? -1 : c.rising === false ? 1 : ph === "dawn" || ph === "morning" ? -1 : 1;
  const rough = fam === "storm" || fam === "exceptional";
  const max = rough ? 1 : fam === "fog" ? (second ? 2 : 1) + 1 : second ? 4 : 2; // legs of the walk off (the den's card counts)
  return {
    verdict, shadow,
    len: ph === "dawn" || ph === "dusk" ? "long" : "mid",
    sunSide, shadowWorld: -sunSide,
    denLeft: ph === "night" ? null : sunSide < 0, // the den's end of its card: the bear walks out the way its shadow points (null: either)
    entry: second ? "second" : "first",
    end: verdict === "spring" ? "off" : "den",
    flakes: verdict === "winter" && COLD.includes(band),
    smoke: COLD.includes(band),
    sprout: verdict === "spring" ? { from: second ? 1 : 0, to: band === "freezing" ? 3 : second ? 2 : 1 } : null,
    sproutSnow: fam === "snow",
    tracks: second && fam !== "snow",
    candle: second ? 2 : 1,
    glow: ph === "night" || fam === "fog" || rough ? 60 : ph === "dusk" ? 52 : 44,
    icicles: band === "freezing",
    snow: fam === "snow",
    speed: (fam === "fog" ? 45 : second ? 70 : 40) * (band === "warm" ? 0.9 : 1), // the walk out of the den
    walk: (fam === "fog" ? 45 : second ? 70 : 60) * (band === "warm" ? 0.9 : 1), // the walk off over the cards
    back: band === "hot" ? 50 : 130,
    stand: band === "hot" ? F.PANT : F.STAND,
    breath: band === "freezing" || band === "cold",
    shake: fam === "rain" || fam === "storm",
    sit: rough ? 2500 : 0,
    sniffFirst: ph === "dawn" || fam === "fog",
    snowLook: fam === "snow",
    max,
    rise: ph === "afternoon",
    visit: ph === "dusk" && verdict === "spring",
    lie: band === "hot" && verdict === "spring",
    fogStops: fam === "fog",
    slip: band === "freezing" && fam !== "snow",
  };
}

// ---- the den: box geometry (px in its 120 × 40 box). The den sits at the
// box's outer end, its mouth towards the card's middle: drawn facing right
// on a card's left end (left: true), mirrored on its right end.
const PAD = 26, DEN_W = 120, DEN_H = 40, DEN_PX = (DW + 2) * 2, ROOM = 64, OUT = 56;
const atDen = (left, artX, w) => (left ? (artX + 1) * 2 : DEN_W - (artX + 1) * 2 - w);
const mouthX = (left) => (left ? 47 : DEN_W - 47);
const SPROUT_AT = (left) => (left ? 70 : DEN_W - 70 - 14);
function drawDen(box) {
  const S = sprites(), d = box.data, L = d.left, flip = !L;
  let h = frameHtml(S.den, d.frame, L ? 0 : DEN_W - DEN_PX, 0, { attrs: "data-den", flip });
  if (d.snow) h += frameHtml(S.denSnow, 0, L ? 0 : DEN_W - DEN_PX, 0, { flip });
  if (d.ice) h += frameHtml(S.icicles, 0, atDen(L, MOUTH.x0, S.icicles.w), (MOUTH.y0 + 1) * 2, { attrs: "data-ice", flip });
  if (d.tracks) h += frameHtml(S.tracks, 0, L ? 64 : DEN_W - 64 - S.tracks.w, DEN_H - S.tracks.h - 1, { attrs: "data-tracks", flip, style: "opacity:.75" });
  if (d.sprout != null) {
    const sp = S.sprout;
    h += `<div data-sprout style="position:absolute;left:${SPROUT_AT(L)}px;top:${DEN_H - sp.h}px;width:${sp.w}px;height:${sp.h}px;transform-origin:50% 100%"><div data-sway style="position:absolute;inset:0">`
      + frameHtml(sp, d.sprout, 0, 0, { attrs: "data-sp", flip }) + (d.sproutSnow ? frameHtml(S.sproutSnow, d.sprout, 0, 0, { attrs: "data-sp", flip }) : "") + "</div></div>";
  }
  box.el.innerHTML = h;
  const s = box.el.querySelector("[data-sway]");
  if (s) sway(s, d.wind, { k: 0.5, origin: "50% 100%" });
}
function denFrame(st, f) {
  const d = st.den;
  if (!d || d.dead) return true;
  d.data.frame = f;
  for (const b of boxesOf(d)) setFrame(b.el.querySelector("[data-den]"), sprites().den, f);
  return true;
}
// A "Z" rising from the mouth, kept under the keep-clear line.
function zed(run, st) {
  for (const b of boxesOf(st.den)) {
    const up = Math.min(22, b.y + 18 - sprites().zed.h - KEEP.y - 4);
    if (up >= 6) rise(run, b.el, sprites().zed, mouthX(st.left), 18, { up, ms: 1800, cls: "zed" });
  }
  return true;
}
const zeds = (run, st, n) => { for (let i = 0; i < n; i++) run.later(i * 600, () => zed(run, st)); };
// Six flakes drifting down over the den (winter goes on, in the cold bands).
function flakes(run, st) {
  for (const b of boxesOf(st.den)) puff(run, b.x + mouthX(st.left), b.y + 8, { parent: st.den.g, n: 6, spread: 56, colour: "#ffffff", ms: 1700, dy: 16 });
}
// The shoot comes up beside the mouth (from: its first frame), then grows to `to`.
async function growSprout(run, st, P) {
  const d = st.den;
  if (!d || d.dead || !P.sprout) return true;
  const fresh = d.data.sprout == null;
  d.data.sprout = P.sprout.from;
  DECOR.redraw(d);
  if (fresh) for (const b of boxesOf(d)) { const s = b.el.querySelector("[data-sprout]"); if (s) run.fx(s, [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 600, easing: "ease-out" }); }
  if (!(await run.sleep(fresh ? 700 : 400))) return false;
  if (d.dead) return true;
  d.data.sprout = P.sprout.to;
  for (const b of boxesOf(d)) for (const s of b.el.querySelectorAll("[data-sp]")) setFrame(s, sprites().sprout, P.sprout.to);
  if (d.data.wet) for (const b of boxesOf(d)) puff(run, b.x + SPROUT_AT(st.left) + 7, b.y + DEN_H - 14, { parent: d.g, n: 1, spread: 4, colour: PAL.v, dy: 6 });
  return true;
}

// ---- the cottage: the window's candle and its glow (centred on the window)
const COT_W = 52, COT_H = 48, WIN = [33, 35], CHIMNEY = [35, 4];
function drawCottage(box) {
  const S = sprites(), d = box.data;
  box.el.innerHTML = frameHtml(S.cottage, d.frame, 0, 0, { attrs: "data-cottage" }) + (d.snow ? frameHtml(S.cottageSnow, 0, 0, 0) : "")
    + (d.frame ? `<div data-glow style="position:absolute;inset:0;opacity:${d.lit}">${glowHtml(d.glow, WIN[0], WIN[1])}</div>` : "");
}
// The candle is lit: the window turns warm and the glow fades in over 2.5 s
// (in place: a redraw would cut the cottage's own fade-in short).
function lightCandle(run, st, f) {
  const d = st.cottage;
  if (!d || d.dead) return;
  Object.assign(d.data, { frame: f, lit: 0 });
  for (const b of boxesOf(d)) {
    setFrame(b.el.querySelector("[data-cottage]"), sprites().cottage, f);
    if (b.el.querySelector("[data-glow]")) continue;
    b.el.insertAdjacentHTML("beforeend", `<div data-glow style="position:absolute;inset:0;opacity:0">${glowHtml(d.data.glow, WIN[0], WIN[1])}</div>`);
    run.fx(b.el.lastElementChild, [{ opacity: 0 }, { opacity: 1 }], { duration: 2500, easing: "ease-in-out", fill: "forwards" });
  }
  d.data.lit = 1;
}
// Chimney smoke in the cool, cold and freezing bands: a slow grey puff every 2.5 s.
async function smoke(run, st) {
  while (await run.sleep(2500)) {
    const d = st.cottage;
    if (!d || d.dead) return;
    if (!plan(run.ctx()).smoke) continue;
    for (const b of boxesOf(d)) puff(run, b.x + CHIMNEY[0], b.y + CHIMNEY[1], { parent: d.g, n: 3, spread: 8, colour: "#b9b4ac", ms: 1500, dy: -6 });
  }
}

// ---- the decorations of a window: the den on one card, the cottage on another
function setup(run, st, ctx, P) {
  if (st.den && !st.den.dead) return true;
  const cards = DECOR.forPass(run.owner);
  if (cards.length < 2) return false;
  const own = ownCard(run), o = { own, room: ROOM, tall: 44 };
  const c = pickCard(cards, 200, o) || pickCard(cards, 150, o);
  if (!c) return false;
  st.denEl = c.el;
  st.left = P.denLeft != null ? P.denLeft : Math.random() < 0.5;
  st.den = run.decorate({
    id: "den", zone: st.left ? "top-left" : "top-right", w: DEN_W, h: DEN_H, inset: 8, sink: 2,
    pick: (cs) => cs.filter((k) => k.el === st.denEl),
    data: { left: st.left, ...denData(st, ctx, P) }, // complete, so dressDecor finds nothing to redraw and the grow fade shows
    draw: drawDen,
    grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: "ease-out" }),
  });
  if (st.den.dead) return false;
  // the cottage on the card the bear's walk off goes to next, if it fits (the dusk visit), else on any other
  const rest = DECOR.forDecor(run.owner).filter((k) => k.el !== st.denEl), co = { own, room: COT_H + 8 };
  const r = routeVia(run, { side: st.left ? 1 : -1, start: st.denEl, max: 2 }), next = r && r[0].c.el === st.denEl && r[1] && r[1].c.el;
  const h = pickCard(rest.filter((k) => k.el === next), COT_W + 20, co) || pickCard(rest, COT_W + 20, co);
  if (h) {
    st.cottageEl = h.el;
    st.cottage = run.decorate({
      id: "cottage", zone: st.left ? "top-right" : "top-left", w: COT_W, h: COT_H, inset: 10, sink: 2,
      pick: (cs) => cs.filter((k) => k.el === st.cottageEl),
      data: cotData(st, P),
      draw: drawCottage,
      grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: "ease-out" }),
    });
    smoke(run, st);
  }
  return true;
}
// This sequence's weather and day on the decorations.
const denData = (st, ctx, P) => ({ frame: D.ASLEEP, snow: P.snow, ice: P.icicles, tracks: P.tracks, wind: windOf(ctx), wet: ctx.family === "rain" || ctx.family === "storm",
  sprout: P.sprout && P.entry === "second" ? P.sprout.from : null, sproutSnow: P.sproutSnow });
const firstLook = (st, P) => st.n === 0 && P.entry === "first"; // the candle is lit on the window's first day-1 sequence
const cotData = (st, P) => ({ frame: firstLook(st, P) ? 0 : P.candle, lit: 1, glow: P.glow, snow: P.snow });
// A decoration whose data changed between sequences: out and back in softly
// (the empty den, a shoot of the last sequence, snow starting), no pop.
function soften(run, d, want) {
  if (!d || d.dead || !Object.keys(want).some((k) => d.data[k] !== want[k])) return false;
  Object.assign(d.data, want);
  const out = run.fx(d.g, [{ opacity: 1 }, { opacity: 0 }], { duration: 350, easing: "ease-in", fill: "forwards" });
  const back = () => {
    if (d.dead || run.dead) return;
    DECOR.redraw(d);
    out.cancel();
    run.fx(d.g, [{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease-out" });
  };
  out.finished.then(back, back);
  return true;
}
// → true when a decoration is changing (the scene waits for it).
function dressDecor(run, st, ctx, P) {
  const a = soften(run, st.den, denData(st, ctx, P)), b = soften(run, st.cottage, cotData(st, P));
  if (st.cottage && !st.cottage.dead && firstLook(st, P)) run.later(900, () => lightCandle(run, st, P.candle));
  return a || b;
}

// ---- the bear: dress, poses and the shadow that keeps its direction in the world
const BEAR_NAME = { name: "bear" }; // data-sf-actor of the bear (the self-test and the tests look for it)
const SH_AHEAD = 14, SH_Y = (BH + 2) * 2 - 8; // the shadow's box in the bear's frame (px)
function dressBear(run, look, a0) {
  const S = sprites();
  return (el, a) => {
    LOOKS.dress(run, el, look, { ...DRESS, strips: { snow: S.bearSnow } });
    const lit = run.wear(el, S.sunlit, null, null, "sunlit");
    lit.style.opacity = "0";
    const sh = wearFrame(el, S.shadow, SH_AHEAD, SH_Y, "shadow", 0);
    el.fl.insertBefore(sh, el.fl.firstChild); // under the bear
    sh.style.opacity = "0";
    a.sh = { el: sh, lit, world: a0.world, len: a0.len, up: false, on: false };
  };
}
// The shadow frame for the way the bear faces now: "ahead" when the shadow's
// world direction is the facing, else "behind" (the mirrored frames).
function aim(a) {
  if (!a.sh) return;
  const ahead = a.sh.world === a.d;
  setFrame(a.sh.el, sprites().shadow, (a.sh.len === "long" ? 0 : 1) + (a.sh.up ? 2 : 0) + (ahead ? 0 : 4));
  a.sh.el.style.left = `${ahead ? SH_AHEAD : a.w - SH_AHEAD - sprites().shadow.w}px`;
}
const face = (C, a, f, d = a.d) => { C.pose(a, f, d); aim(a); return true; };
const walk = (C, a, g, x, speed) => { const p = C.walk(a, g, x, speed); aim(a); return p; };
// The shadow (and the sunlight on the back) comes: at once, or over ms.
function shadowOn(run, a, ms, dark) {
  const level = dark ? 0.65 : 0.5;
  a.sh.on = true;
  for (const [el, to] of [[a.sh.el, level], [a.sh.lit, 1]]) {
    if (!ms) { el.style.opacity = String(to); continue; }
    run.fx(el, [{ opacity: 0 }, { opacity: to }], { duration: ms, easing: "ease-in-out", fill: "forwards" });
  }
}
const fadeTo = (C, a, from, to, ms = 300) => { const tr = a.el.style.transform; return C.move(a.el, [{ transform: tr, opacity: from }, { transform: tr, opacity: to }], ms); };
const huff = (run, C, a, P) => { if (P.breath) breath(run, a.x + a.d * 18, a.y - a.h + 24, C.tied ? undefined : { fixed: true }); };
const hold = (C, a, f, ms, d) => face(C, a, f, d) && C.wait(ms);
// The startle: a jump back on the spot, a little grey dust at the feet.
function startle(run, C, a) {
  face(C, a, F.STARTLE);
  run.fx(a.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-6px)" }, { transform: "translateY(0)" }], { duration: 260, easing: "ease-out" });
  puff(run, a.x, a.y, { n: 3, spread: 14, colour: "#9a9a9a", fixed: !C.tied });
  return C.wait(600);
}
// A shake of the wet fur, drops flung to the sides.
async function shake(run, C, a, P, ms = 600) {
  if (P.shake) puff(run, a.x, a.y - 20, { n: 6, spread: 26, colour: PAL.v, dx: a.d * -10, fixed: !C.tied });
  return C.hold([[a, [F.SHAKE, F.SHAKE + 1]]], ms, 120);
}
// The look for the shadow: back over one shoulder, then the other.
async function lookAbout(C, a, d) {
  const first = Math.random() < 0.5 ? d : -d;
  return (await hold(C, a, F.LOOK, 700, first)) && (await hold(C, a, F.LOOK, 700, -first)) && face(C, a, a.stand, d);
}
// The late shadow (partly cloudy): up on the hind legs, and the cloud moves off the sun.
async function lateShadow(run, C, a, ctx) {
  a.sh.up = true;
  face(C, a, F.UP);
  if (!(await C.wait(500))) return false;
  shadowOn(run, a, 2000, ctx.dark);
  if (!(await C.wait(2200))) return false;
  a.sh.up = false;
  return true;
}

// ---- the den scene: the bear comes out of the den on its card
async function denScene(run, st, ctx, P, look) {
  const S = sprites(), cards = DECOR.forPass(run.owner);
  const b = firstBox(st.den), c = b && cards.find((k) => k.el === st.denEl);
  if (!b || !c) return edgeScene(run, ctx, P, look);
  const dir = st.left ? 1 : -1, mx = b.x + mouthX(st.left);
  const L0 = cardLeg(c, dir, PAD);
  L0.x0 = mx;
  const outX = onLeg(L0, mx + dir * OUT);
  L0.x1 = onLeg(L0, mx + dir * (OUT + 130));
  let legs = [L0];
  if (P.verdict === "spring" && P.max > 1) {
    const r = routeVia(run, { side: dir, start: st.denEl, max: P.max, want: P.visit && st.cottageEl ? new Set([st.cottageEl]) : undefined });
    if (r && r[0].c.el === st.denEl && legDir(r[0]) === dir) {
      if ((r[0].x1 - outX) * dir > 30) L0.x1 = r[0].x1;
      legs = [L0, ...r.slice(1)];
    }
  }
  const k = look.hurry ? LOOKS.HURRY : 1;
  let home = true; // the bear is in the den (a halt leaves it there)
  const ok = await castPass(run, { side: dir, legs, speed: P.speed * k, cycle: 560 / k }, async (C) => {
    const a = C.actor(S.bear, BEAR_NAME.name, { dress: dressBear(run, look, { world: P.shadowWorld, len: P.len }) });
    a.stand = P.stand;
    a.el.style.opacity = "0";
    // waking in the den
    const wake = P.entry === "first"
      ? [500, () => denFrame(st, D.STIR), 800, () => denFrame(st, D.HEAD), 1200, ...(P.sniffFirst ? [() => denFrame(st, D.NOSE), 900] : [])]
      : [500, () => denFrame(st, D.HEAD), 600];
    for (const s of wake) if (!(typeof s === "number" ? await C.wait(s) : s())) return;
    // out of the mouth
    C.place(a, mx, L0.y, dir);
    face(C, a, P.stand, dir);
    if (P.shadow === "now") shadowOn(run, a, 0, ctx.dark);
    denFrame(st, D.EMPTY);
    home = false;
    if (!(await fadeTo(C, a, 0, 1))) return;
    if (!(await walk(C, a, L0, outX, P.speed * k))) return;
    face(C, a, P.stand, dir);
    if (P.shadow === "grow") shadowOn(run, a, 2500, ctx.dark);
    // waking up properly: day 1 a stretch and a long yawn, day 2 one shake (or a sniff first)
    if (P.entry === "first") {
      if (!(await hold(C, a, F.STRETCH, 1200))) return;
      face(C, a, P.stand === F.PANT ? F.PANT : F.YAWN);
      huff(run, C, a, P);
      if (!(await C.wait(1000))) return;
    } else if (Math.random() < 0.5) {
      if (!(await shake(run, C, a, P, 500)) || !(await hold(C, a, F.SNIFF, 800))) return;
    } else if (!(await hold(C, a, F.SNIFF, 800)) || !(await shake(run, C, a, P, 500))) return;
    if (P.shake && P.entry === "first" && !(await shake(run, C, a, P))) return;
    if (P.sniffFirst && P.entry === "first") { huff(run, C, a, P); if (!(await hold(C, a, F.SNIFF, 700))) return; }
    face(C, a, P.stand, dir);
    if (!(await lookAbout(C, a, dir))) return;
    if (P.verdict === "winter") {
      if (P.shadow === "late" && !(await lateShadow(run, C, a, ctx))) return;
      if (!(await startle(run, C, a))) return;
      // back to the den, hurried (unhurried in the heat: the den is shade)
      if (!(await walk(C, a, L0, mx, P.back * k))) return;
      denFrame(st, D.HEAD);
      home = true;
      if (!(await fadeTo(C, a, 1, 0))) return;
      a.gone = true;
      denFrame(st, D.ASLEEP);
      if (P.entry === "second") {
        if (!(await C.wait(700))) return;
        denFrame(st, D.DOWN); // one more look at where the shadow was: still there
        if (!(await C.wait(1200))) return;
        denFrame(st, D.ASLEEP);
      }
      return;
    }
    // spring: no shadow. Up on the hind legs to sniff the air, and the shoot comes up.
    if (P.snowLook && !((await hold(C, a, F.SIT, 600)) && (await hold(C, a, F.SNIFF, 1000)))) return;
    if (P.sit) {
      growSprout(run, st, P);
      if (!(await hold(C, a, F.SIT, P.sit))) return;
    } else {
      if (!(await hold(C, a, F.UP, 1200))) return;
      huff(run, C, a, P);
      if (!(await hold(C, a, F.SNIFF, 600))) return;
      face(C, a, P.stand);
      if (P.shake && !(await shake(run, C, a, P))) return;
      if (!(await growSprout(run, st, P))) return;
      if (!(await hold(C, a, F.LOOK, 800, dir))) return; // the nose lowered to the shoot behind it
    }
    await walkOff(run, C, a, st, legs, P, k);
  });
  // after a halt or the window's end: the bear is home or gone; the den follows
  if (!ok && home) denFrame(st, D.ASLEEP);
  if (ok && P.verdict === "winter") {
    zeds(run, st, 2 + (Math.random() < 0.5 ? 1 : 0));
    if (P.flakes) run.later(900, () => flakes(run, st));
    await run.sleep(2200);
  }
  if (P.verdict === "spring") denFrame(st, D.EMPTY);
}
// The walk off over the cards, with the day's stops, then off the screen.
async function walkOff(run, C, a, st, legs, P, k) {
  const speed = P.walk * k, last = legs.length - 1, cot = firstBox(st.cottage);
  for (let g = 0; g <= last; g++) {
    const L = legs[g], d = legDir(L), span = (x) => (x - L.x0) * d;
    if (g) {
      if (!(await C.jump(a, L.x0, L.y, 30 + Math.abs(L.x0 - a.x) * 0.15))) return false;
      C.land(a, L);
      aim(a);
    }
    const stops = [];
    const at = (f) => L.x0 + (L.x1 - L.x0) * f;
    if (P.lie && g === 0) stops.push({ x: at(0.75), act: async () => (await hold(C, a, F.LIE, 2000)) && face(C, a, F.PANT) && C.wait(400) });
    if ((P.rise && g === 1) || (P.entry === "second" && g === last && g > 0)) stops.push({ x: at(0.5), act: async () => { huff(run, C, a, P); return hold(C, a, F.UP, 1000); } });
    if (P.fogStops && (g === 0 || g === last)) stops.push({ x: at(g ? 0.4 : 0.8), act: () => hold(C, a, F.SNIFF, 800) });
    if (P.visit && cot && L.c && cot.card.el === L.c.el) {
      const cx = cot.x + cot.w / 2, x = onLeg(L, cx - Math.sign(cx - L.x0 || d) * (cot.w / 2 + 40));
      stops.push({ x, act: async () => hold(C, a, F.SIT, 2000, Math.sign(cx - x) || d) });
    }
    if (P.slip && g === Math.min(1, last) && Math.abs(L.x1 - a.x) > 80) stops.push({ x: a.x + (L.x1 - a.x) * 0.35, act: () => slip(run, C, a, L, d) });
    stops.sort((p, q) => span(p.x) - span(q.x));
    for (const s of stops) {
      if (span(s.x) < span(a.x)) continue;
      if (!(await walk(C, a, L, s.x, speed)) || !(await s.act())) return false;
    }
    if (!(await walk(C, a, L, L.x1, speed))) return false;
  }
  return C.exit(a, legDir(legs[last]));
}
// One slip on the ice: a slide with a wobble, a short rest.
async function slip(run, C, a, L, d) {
  face(C, a, 5, d);
  run.fx(a.el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
  const x0 = a.x;
  a.x = onLeg(L, x0 + d * 30);
  return (await C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], 650, "cubic-bezier(.2,.7,.3,1)")) && C.wait(250);
}

// ---- without cards: along the bottom edge of the screen
async function edgeScene(run, ctx, P, look) {
  const S = sprites(), side = Math.random() < 0.5 ? 1 : -1, E = edgeLeg(side, 30);
  const k = look.hurry ? LOOKS.HURRY : 1, night = P.verdict === "none";
  const speed = Math.max(night ? 40 : P.walk, innerWidth / (night ? 16 : 11)) * k;
  return castPass(run, { side, legs: null, speed }, async (C) => {
    const a = C.actor(S.bear, BEAR_NAME.name, { dress: dressBear(run, look, { world: P.shadowWorld, len: P.len }) });
    a.stand = P.stand;
    const mid = innerWidth * (0.5 + side * 0.04 * Math.random());
    C.place(a, E.x0, E.y, side);
    if (P.shadow === "now") shadowOn(run, a, 0, ctx.dark);
    if (!(await walk(C, a, null, mid, speed))) return;
    if (night) {
      // no sun, no test: a nose up at the dark, a rest, and on
      if (!(await hold(C, a, F.SNIFF, 1000)) || !(await hold(C, a, F.LIE, 2000))) return;
      return walk(C, a, null, E.x1, speed);
    }
    face(C, a, P.stand, side);
    if (P.shadow === "grow") shadowOn(run, a, 2500, ctx.dark);
    if (P.shake && !(await shake(run, C, a, P))) return;
    if (!(await lookAbout(C, a, side))) return;
    if (P.verdict === "winter") {
      if (P.shadow === "late" && !(await lateShadow(run, C, a, ctx))) return;
      if (!(await startle(run, C, a))) return;
      return walk(C, a, null, E.x0, Math.max(P.back * k, speed)); // back the way it came
    }
    if (!(await hold(C, a, F.UP, 1200))) return;
    huff(run, C, a, P);
    if (!(await hold(C, a, F.SNIFF, 600))) return;
    return walk(C, a, null, E.x1, speed); // on, out of the far side
  });
}

// ---- the night with a den: the bear stays in; the candle is the only light
async function nightDen(run, st, ctx) {
  const evening = ctx.rising !== true;
  denFrame(st, D.ASLEEP);
  const steps = evening
    ? [800, () => zed(run, st), 2400, () => denFrame(st, D.NOSE), 1500, () => denFrame(st, D.ASLEEP), 1200, () => zed(run, st), 2800, () => denFrame(st, D.NOSE), 1500, () => denFrame(st, D.ASLEEP), 1200, () => zed(run, st), 1600]
    : [1000, () => zed(run, st), 2500, () => denFrame(st, D.STIR), 1500, () => denFrame(st, D.HEAD), 2000, () => denFrame(st, D.STIR), 1500, () => denFrame(st, D.ASLEEP), 1500, () => zed(run, st), 2800];
  return run.beats(...steps);
}

// One sequence.
async function sretenje(run, ctx) {
  const st = run.st || (run.st = { n: 0 });
  const P = plan(ctx), look = LOOKS.of(ctx);
  if (P.verdict !== "none" && !(await run.settle(1500))) return;
  const den = setup(run, st, ctx, P);
  if (dressDecor(run, st, ctx, P) && !(await run.sleep(850))) return;
  if (!den) await edgeScene(run, ctx, P, look);
  else if (P.verdict === "none") await nightDen(run, st, ctx);
  else await denScene(run, st, ctx, P, look);
  st.n++;
}

defineSeason({
  id: "sretenje-rs",
  name: "Sretenje",
  since: "0.2.6",
  about: "Sretenje, on 15 February, is Serbia's Statehood Day and an old weather day. Folk belief says a bear that sees its shadow goes back to sleep, and winter lasts longer.",
  aka: ["Dan državnosti", "Сретење", "Дан државности"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["serbia"],
  date: DATE.fixed(2, 15, 2, 16),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true, // the den covers only part of one card top; the bear leaves footprints in the caps
  play: sretenje,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the bear", select: '[data-sf-actor="bear"]' },
    decor: { name: "the den", id: "den", min: 1 },
  },
  internals: { plan, ART, F, D, DRESS, BEAR, BEAR_SNOW, SHADOW, DEN, SPROUT, COTTAGE, TRACKS, ICICLES, ZED, ST_PAL, SUN_PAL, MOUTH, mouthX, atDen, sprites },
});
} // end of the show's own code
}

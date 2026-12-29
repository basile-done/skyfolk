// Skyfolk 0.3.4, show file "advent-de": built from src/seasons/advent-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "advent-de";
export const helpers = ["diary"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, PAL, SF, blankFirst, boxesOf, defineSeason, diaryMark, diaryOf, fadeIn, grid, lazyArt, line, out, pen, px, shown, smallHours, upperCards } = K;
{ // the show's own code
// advent-de: Advent in Germany, the four Sundays before Christmas (a grown-up lights one more red candle on a ring of fir with a long match while a child watches, chin on the table; on December mornings the child opens the day's door of the Advent calendar and eats the chocolate; later the two sit by the steady flames, reading and drawing)
//
// An indoor scene on one card: a table at a window, the calendar on a stand.
// Weather shows only through the pane. The whole room is one small canvas,
// painted from a state; the sequences are pure lists of steps (lightSteps,
// doorSteps, watchSteps, quietSteps), which the unit tests walk. The match's
// own flame hands over to the wick (it dwindles to an ember as it is drawn
// back), so there are never more flames than Sundays passed. With no card of
// 240 px the calendar is left out; with none of 170 px the table stands on the
// bottom of the screen and the grown-up is alone. The order of the candles and
// that an older one is shorter are the show's own.

// ---- art (art px, painted at 2)
const AV_PAL = {
  ...PAL,
  J: "#3d7577", L: "#3a3c4c", H: "#6b4a2e", C: "#d79a2b", D: "#44506a", Y: "#5a2f12",
  f: "#2f5d38", F: "#41784a", R: "#c32f2c", Q: "#8d201f", y: "#ffd23a", x: "#f08a2c",
  T: "#a8713f", t: "#7c4f2b", W: "#efe6d2", p: "#ffffff", h: "#c6433d", j: "#3f8a54",
};
const H = 36, TOP = 27; // the stage's height; the table's top row
const HEIGHTS = [10, 8, 6, 4]; // a candle's height when new, after one, two and three earlier Sundays (the fir hides its foot)
// Where everything stands, by the width of the card: wide (240 px and more),
// mid (170 to 240), narrow (the bottom of the screen).
const PLACES = {
  wide: { W: 112, cal: 1, chair: 26, kid: 29, table: [30, 90], candles: [50, 56, 62, 68], win: [36, 80], seat: 84, enter: 106, stand: 11, hand: 38 },
  mid: { W: 84, cal: null, chair: 0, kid: 4, table: [8, 68], candles: [24, 30, 36, 42], win: [14, 56], seat: 61, enter: 78, stand: null, hand: 12 },
  narrow: { W: 62, cal: null, chair: null, kid: null, table: [2, 52], candles: [12, 18, 24, 30], win: [5, 44], seat: 45, enter: 55, stand: null, hand: 12 },
};

// A grown-up, 12 × 26, facing left: H hair, J jumper, L trousers. Frames: stand, two steps, seated.
const AV_HEAD = [
  "....HHHH....", "...HHHHHH...", "..HHHHHHHH..", "..ssssssHH..", "..sksssHHH..", "..ssssssHH..", "...ssssss...", ".....sss....",
];
const AV_TORSO = [
  "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "...JJJJJJ...", "...LLLLLL...",
];
const AV_LEGS = [
  ["...LL..LL...", "...LL..LL...", "...LL..LL...", "...LL..LL...", "...LL..LL...", "...LL..LL...", "..kkk..LL...", ".......kkk.."],
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", "..LL....LL..", ".LL......LL.", ".LL......LL.", "kkk......LL.", "........kkk."],
  ["....LLLL....", "....LLLL....", ".....LL.....", ".....LL.....", ".....LL.....", ".....LL.....", "....kLL.....", "....kkk....."],
];
const AV_ADULT = [
  ...AV_LEGS.map((legs) => [...AV_HEAD, ...AV_TORSO, legs[0], ...legs]),
  [".".repeat(12), ".".repeat(12), ".".repeat(12), ...AV_HEAD, ...AV_TORSO, ".LLLLLLL....", ".LL...LL....", ".LL...LL....", ".LL...LL....", ".LL...LL....", "kkk..kkk...."],
];
// A child, 10 × 19, facing right: a plain jumper C. Frames: stand, step, step; then the face pleased.
const AV_KHEAD = ["...HHHH...", "..HHHHHH..", ".HHHHHHHH.", ".HHsssss..", ".HHsssks..", ".HHsssss..", "..sssss..."];
const AV_KTORSO = ["..CCCCCC..", "..CCCCCC..", "..CCCCCC..", "..CCCCCC..", "..CCCCCC..", "..DDDDDD.."];
const AV_KID = [
  [...AV_KHEAD, ...AV_KTORSO, "..DD..DD..", "..DD..DD..", "..DD..DD..", "..DD..DD..", "..DD..DD..", "..kkk.kkk."],
  [...AV_KHEAD, ...AV_KTORSO, "..DD..DD..", ".DD....DD.", ".DD....DD.", "DD......DD", "DD......DD", "kk......kk"],
  [...AV_KHEAD, ...AV_KTORSO, "...DDDD...", "...DDDD...", "....DD....", "....DD....", "....DD....", "....kkk..."],
];
// The same child kneeling on a chair, chin forward, 10 × 13: chin down, or the face raised to the flames.
const AV_KNEEL = [
  [...AV_KHEAD, "..CCCCC...", ".CCCCCC...", ".CCCCCC...", ".CCCCCC...", "DDDDDDD...", "kDDDDDD..."],
  ["..HHHH....", ".HHHHHH...", "HHHsssss..", "HHssssks..", "HHssssss..", ".Hsssss...", "..ssss....", "..CCCCC...", ".CCCCCC...", ".CCCCCC...", ".CCCCCC...", "DDDDDDD...", "kDDDDDD..."],
];
// The same child from the front, 12 × 19, for the shrug: arms down; shoulders up to the chin, elbows bent, both palms turned up.
const AV_LEGS_F = [...Array(6).fill("...DD..DD..."), "..kkk..kkk.."];
const AV_SHRUG = [
  ["....HHHH....", "...HHHHHH...", "..HHHHHHHH..", "..HssssssH..", "..HskssksH..", "..HssssssH..", "...ssssss...", "...CCCCCC...", "..CCCCCCCC..", "..CCCCCCCC..", "..CCCCCCCC..", "..sDDDDDDs..", ...AV_LEGS_F],
  ["............", "....HHHH....", "...HHHHHH...", "..HHHHHHHH..", "..HssssssH..", "..HskssksH..", "..CssssssC..", "ss.CCCCCC.ss", "CC.CCCCCC.CC", ".CC.CCCC.CC.", "..CCCCCCCC..", "...DDDDDD...", ...AV_LEGS_F],
];
// The ring of fir, 26 × 4, with its red bow at the front.
const AV_WREATH = [["...fFffFffFffFffFffFff....", ".fFffFffFfffFffFffFfffFfF.", "fFfffFffFffRRfRRfFffFffFff", ".fffFffFffFfRRRffFffFfffF."]];
const AV_ART = {
  adult: { frames: AV_ADULT, pal: AV_PAL }, kid: { frames: AV_KID, pal: AV_PAL }, kneel: { frames: AV_KNEEL, pal: AV_PAL }, shrug: { frames: AV_SHRUG, pal: AV_PAL }, wreath: { frames: AV_WREATH, pal: AV_PAL },
};
lazyArt(AV_ART);

// ---- the story (pure; the unit tests pin it down)
// → { n: the Sunday (1–4), dom: the day of December (0 in November), early: dawn or morning, small, wx }
function plan(ctx, st = {}, mode = "wide") {
  const n = [1, 2, 3, 4].includes(ctx.which) ? 5 - ctx.which : 2;
  const date = ctx.date || null, dom = date && date.getMonth() === 11 ? date.getDate() : 0;
  const small = smallHours(ctx), early = ctx.phase === "dawn" || ctx.phase === "morning";
  const scene = small ? "quiet" : !st.lit ? "light" : mode === "narrow" ? "watch" : mode === "wide" && early && !st.door ? "door" : "watch";
  // the calendar's open doors as the sequence starts
  const open = !dom ? 0 : (early || small) && !st.door ? dom - 1 : dom;
  return { n, dom, open, early, small, scene, mode, wx: weatherOf(ctx) };
}
function weatherOf(ctx) {
  const f = ctx.family, storm = f === "storm" || f === "exceptional", rain = f === "rain" || storm, snow = f === "snow", fog = f === "fog";
  return { rain, storm, snow, fog, frost: ctx.band === "freezing", ajar: !(rain || snow || fog) && ctx.temperature >= 15, phase: ctx.phase };
}
const fresh = (p) => ({
  scene: p.scene, lit: p.small ? 0 : p.scene === "light" ? p.n - 1 : p.n, grow: 3, dark: p.small ? 1 : 0, open: p.open, leaf: 0, choc: null, paper: 0, tick: 0,
  adult: { a: 0, x: PLACES[p.mode].seat, f: 3, match: null, hand: null, cup: null, book: 0, up: 0 },
  kid: { a: 0, x: PLACES[p.mode].kid, f: 0, stand: 0, face: 1, look: 0, hand: null, hand2: null, fingers: 0 },
});
// A step: [ms, patch]; adult and kid are merged one level down; mark: a diary mark.
function apply(S, patch) {
  const { adult, kid, mark, ...rest } = patch;
  Object.assign(S, rest);
  if (adult) Object.assign(S.adult, adult);
  if (kid) Object.assign(S.kid, kid);
  return S;
}
const flames = (S) => S.lit + (S.adult.match && S.adult.match.flame === 1 && !S.adult.match.touch ? 1 : 0); // a match touching a wick shares the wick's flame once it has caught
// A walk in steps of one art px.
function walkSteps(who, from, to, ms, extra = () => ({})) {
  const n = Math.max(1, Math.round(Math.abs(to - from))), out = [];
  for (let i = 1; i <= n; i++) {
    const x = Math.round(from + ((to - from) * i) / n);
    out.push([ms, { [who]: { x, f: i === n ? 0 : 1 + (Math.floor(i / 3) % 2), ...extra(x, i, n) } }]);
  }
  return out;
}
const wickOf = (mode, i, n) => ({ x: PLACES[mode].candles[i - 1], y: TOP - 3 - HEIGHTS[n - i] });
// The candle of the day: the child at the table, the grown-up with the match from the right, the wick, the shake, the fingers.
function lightSteps(p) {
  const P = PLACES[p.mode], n = p.n, wick = wickOf(p.mode, n, n), at = wick.x + 11;
  const kid = p.mode !== "narrow", carried = (x, k = 0) => ({ tip: [x - 10, 15 + k], flame: 1 });
  const lit = [n - 1, n];
  const steps = [
    [1200, { lit: lit[0], dark: 0, paper: 0, adult: { a: 0, x: P.enter, f: 0, book: 0, match: null, cup: null }, kid: { a: kid ? 1 : 0, x: P.kid, stand: 0, face: 1, look: 0, hand: null, hand2: null, fingers: 0 } }],
    [200, { adult: { a: 0.3, match: carried(P.enter), cup: true } }], [200, { adult: { a: 0.65 } }], [200, { adult: { a: 1 } }],
    ...walkSteps("adult", P.enter, at, Math.min(150, Math.round(3600 / Math.max(1, P.enter - at))), (x) => ({ match: carried(x), cup: true })),
    [700, {}],
  ];
  // the match to the wick: from where it is carried, down to the wick
  const from = carried(at).tip;
  for (let i = 1; i <= 6; i++) steps.push([220, { adult: { match: { tip: [Math.round(from[0] + ((wick.x - from[0]) * i) / 6), Math.round(from[1] + ((wick.y - from[1]) * i) / 6) - (i < 6 ? 1 : 0)], flame: 1, touch: i === 6 } } }]);
  steps.push([900, {}]); // the match's flame on the wick
  steps.push([350, { lit: lit[1], grow: 2, mark: "lit", adult: { match: { tip: [wick.x, wick.y], flame: 0, touch: true }, cup: null } }]);
  steps.push([400, { adult: { match: { tip: [wick.x + 3, wick.y - 2], flame: 2 } } }]);
  steps.push([400, { grow: 3 }]);
  steps.push([500, { adult: { match: { tip: [wick.x + 6, wick.y - 3], flame: 2 } } }]);
  // shaken out
  for (let i = 0; i < 8; i++) steps.push([150, { adult: { match: { tip: [wick.x + 6 + (i % 2 ? 2 : -1), wick.y - 3 + (i % 2 ? -2 : 1)], flame: i < 3 ? 2 : 0, smoke: i >= 3 } } }]);
  steps.push([600, { adult: { match: { tip: [wick.x + 6, wick.y - 1], flame: 0 } } }]);
  // into the trouser pocket
  steps.push([300, { adult: { match: { tip: [at - 1, 23], flame: 0 } } }]);
  steps.push([200, { adult: { match: { tip: [at, 26], flame: 0, a: 0.5 } } }]);
  steps.push([300, { adult: { match: null, up: 1 }, kid: { look: kid ? 1 : 0 } }]);
  steps.push([1300, {}]);
  if (kid) {
    for (let i = 1; i <= n; i++) steps.push([600, { kid: { fingers: i, look: i === n ? 1 : 0 } }]);
    steps.push([2200, { kid: { look: 1 } }]);
    steps.push([200, { kid: { fingers: 0, look: 0 }, adult: { up: 0 } }]);
  } else steps.push([1800, {}]);
  steps.push([600, {}]);
  return steps;
}
// The grown-up goes to the chair at the table's right end and sits (from wherever the last sequence left them).
function seatSteps(p, S) {
  const P = PLACES[p.mode], A = S.adult;
  if (A.a === 0) return [[300, { adult: { a: 0.4, x: P.seat, f: 3 } }], [300, { adult: { a: 1 } }]];
  if (A.f === 3 && A.x === P.seat) return [];
  return [...walkSteps("adult", A.x, P.seat, 100), [300, { adult: { f: 3, up: 0 } }]];
}
const doorAt = (k) => [3 + 2 * ((k - 1) % 4), 14 + 2 * Math.floor((k - 1) / 4)];
// The child at the calendar: a finger along the doors to the day's, the door, the chocolate; in November a shrug.
function doorSteps(p, S) {
  const P = PLACES.wide, dom = p.dom, at = P.stand, mouth = [at + 1, 22];
  const steps = [...seatSteps(p, S), [200, { kid: { a: 1, stand: 0.35, fingers: 0, look: 0, hand: null } }], [200, { kid: { stand: 0.7 } }], [200, { kid: { stand: 1, f: 0, face: -1 } }],
    ...walkSteps("kid", P.kid, at, 70), [200, {}]];
  const last = dom ? Math.min(24, dom) : 24;
  for (let k = 1; k <= last; k++) steps.push([dom ? Math.min(400, Math.round(2000 / last)) : 130, { kid: { hand: [doorAt(k)[0], doorAt(k)[1]] } }]);
  if (dom) {
    const [dx, dy] = doorAt(last);
    steps.push([200, {}], [300, { leaf: 1 }], [700, { leaf: 2, open: dom, choc: [dx, dy], mark: "door" }]);
    steps.push([500, { kid: { hand: [dx + 3, dy + 2] } }]); // the door seen open
    steps.push([300, { choc: [dx + 1, dy + 1], kid: { hand: [dx + 1, dy + 1], pinch: true } }]);
    steps.push([300, { choc: [dx + 4, 20], kid: { hand: [dx + 4, 20] } }]);
    steps.push([1100, { choc: [at - 4, 19], kid: { hand: [at - 4, 19] } }]); // held up between two fingers
    steps.push([400, { choc: [at - 1, 21], kid: { hand: [at - 1, 21] } }]);
    steps.push([500, { choc: mouth, kid: { hand: mouth } }]);
    steps.push([400, { choc: null }], [500, { kid: { hand: null, pinch: false } }]);
    steps.push([500, { kid: { face: 1, joy: true } }], [300, { kid: { hop: 1 } }], [300, { kid: { hop: 0 } }], [300, {}]);
  } else {
    // a step back from the calendar, round to the front, two shrugs
    steps.push([600, {}], [300, { mark: "door", kid: { hand: null, face: 1 } }], ...walkSteps("kid", at, at + 4, 140));
    steps.push([400, { kid: { shrug: 1 } }], [900, { kid: { shrug: 2 } }], [300, { kid: { shrug: 1 } }], [900, { kid: { shrug: 2 } }], [500, { kid: { shrug: 1 } }], [300, { kid: { shrug: 0 } }]);
  }
  steps.push([200, { kid: { joy: false, face: 1 } }], ...walkSteps("kid", dom ? at : at + 4, P.kid, 70), [200, { kid: { stand: 0.6, f: 0 } }], [200, { kid: { stand: 0.3 } }], [300, { kid: { stand: 0 } }]);
  return steps;
}
// Both at the table: the grown-up reads, the child draws (in a frost warms its hands), once looks up at the flames.
function watchSteps(p, S) {
  const P = PLACES[p.mode], kid = p.mode !== "narrow", cold = p.wx.frost;
  const steps = [...seatSteps(p, S)];
  steps.push([300, { lit: p.n, grow: 3, dark: 0, adult: { match: null }, kid: { a: kid ? 1 : 0, x: P.kid, stand: 0, face: 1, fingers: 0, look: 0 } }]);
  // the shut book from the table: a hand to it, lifted, opened
  if (S.adult.book !== 1) steps.push([400, { adult: { book: 0.2 } }], [400, { adult: { book: 0.5 } }], [300, { adult: { book: 1 } }]);
  for (let i = 0; i < 26; i++) {
    const up = i >= 13 && i < 20;
    const hand = !kid || up ? null : cold ? [P.kid + 6 + (Math.floor(i / 2) % 2), 29] : [P.kid + 12 + (i % 4 < 2 ? i % 4 : 4 - (i % 4)), 25];
    const patch = { kid: { look: up ? 1 : 0, hand, hand2: kid && cold && !up ? [P.kid + 6 - (Math.floor(i / 2) % 2), 30] : null }, adult: { page: i >= 17 } };
    if (kid && !cold && !S.paper && (i === 2 || i === 8)) patch.paper = i === 2 ? 0.5 : 1; // the drawing grows under the crayon
    else if (kid && !cold && S.paper && !i) patch.paper = 1;
    steps.push([330, patch]);
  }
  return steps;
}
// The small hours: the room dark, every candle out.
function quietSteps() {
  return [[500, { lit: 0, dark: 1, paper: 0, choc: null, adult: { a: 0, book: 0, match: null }, kid: { a: 0, hand: null, hand2: null, fingers: 0 } }], [9500, {}]];
}
const SCRIPTS = { light: lightSteps, door: doorSteps, watch: watchSteps, quiet: quietSteps };

// ---- painting
const SKY = { night: "#1c2744", dawn: "#e9ab8c", morning: "#a5d4f6", afternoon: "#bfe0f6", dusk: "#8a6c9e" };
// A layer of the stage: cells of palette letters; put() paints it with the outline round it.
const cells = (w) => grid(w, H);
// (o.open: no outline under it, for a flame that stands on its candle)
function put(g, layer, o = {}) {
  const w = layer[0].length, shade = o.shade || 0;
  g.globalAlpha = o.a == null ? 1 : o.a;
  const at = (x, y) => (layer[y] && layer[y][x]) || ".";
  for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) {
    let ch = at(x, y);
    if (ch === "." && o.ring !== false && (at(x - 1, y) + at(x + 1, y) + (o.open ? "." : at(x, y - 1)) + at(x, y + 1)) !== "....") ch = "o";
    if (ch === ".") continue;
    const c = SF.hex2rgb(AV_PAL[ch]);
    g.fillStyle = `rgb(${c.map((v, i) => Math.round(v * (1 - shade) + [16, 20, 44][i] * shade)).join()})`;
    g.fillRect(x, y, 1, 1);
  }
  g.globalAlpha = 1;
}
const place = (layer, rows, x0, y0, flip) => {
  const w = rows[0].length;
  rows.forEach((row, y) => { for (let i = 0; i < w; i++) { const ch = row[flip ? w - 1 - i : i]; if (ch !== "." && layer[y0 + y] && x0 + i >= 0 && x0 + i < layer[0].length) layer[y0 + y][x0 + i] = ch; } });
};
function flame(layer, x, y, size) {
  const [fp] = pen(layer);
  if (size >= 3) { fp(x, y - 3, "y"); fp(x, y - 2, "y"); fp(x + 1, y - 2, "y"); }
  fp(x, y - 1, "y"); fp(x + 1, y - 1, "x"); fp(x, y, "x"); fp(x + 1, y, "x");
}
// An arm: a sleeve from the shoulder, a hand of 2 × 2 at its end.
function arm(layer, x0, y0, x1, y1, sleeve) {
  const mx = Math.round((x0 + x1) / 2), my = Math.round((y0 + y1) / 2);
  for (const d of [0, 1]) { line(layer, x0, y0 + d, mx, my + d, sleeve); line(layer, mx, my + d, x1, y1 + d, sleeve); }
  const [, hl2] = pen(layer);
  hl2(x1 - 1, x1, y1, "s"); hl2(x1 - 1, x1, y1 + 1, "s");
}
function paintPane(g, P, S, wx) {
  const [a, b] = P.win, x0 = a + 2, x1 = b - 2, y0 = 3, y1 = 20, w = x1 - x0, t = S.tick;
  const fill = (x, y, cw, ch, c) => { g.fillStyle = c; g.fillRect(x, y, cw, ch); };
  const sky = wx.fog ? (wx.phase === "night" ? "#565d6e" : "#c3c8ce") : wx.storm ? "#3c4256" : wx.phase === "night" ? SKY.night : wx.rain ? "#7d8a9c" : wx.snow ? "#7f8fac" : SKY[wx.phase] || SKY.afternoon;
  fill(x0, y0, w, y1 - y0, sky);
  if (wx.phase === "night" && !wx.fog && !wx.rain && !wx.snow) for (const [sx, sy] of [[4, 3], [13, 7], [26, 2], [33, 9]]) if (sx < w - 1) fill(x0 + sx, y0 + sy, 1, 1, "#e8ecff");
  if (wx.storm) { // a bare twig bending in the wind
    const bend = Math.floor(t / 4) % 2;
    for (const [ax, ay, bx, by] of [[0, 14, 7, 9], [7, 9, 13, 7 + bend], [13, 7 + bend, 18, 8 + bend * 2], [7, 9, 9, 3 + bend], [12, 7 + bend, 15, 3 + bend * 2]]) {
      const n = Math.max(Math.abs(bx - ax), Math.abs(by - ay));
      for (let i = 0; i <= n; i++) fill(x0 + Math.round(ax + ((bx - ax) * i) / n), y0 + Math.round(ay + ((by - ay) * i) / n), 1, 2, "#171210");
    }
  }
  if (wx.rain) for (let i = 0; i < 14; i++) { const x = x0 + ((i * 17 + 3) % w), y = y0 + ((i * 7 + t * (i % 3 ? 1 : 2)) % (y1 - y0 - 2)); fill(x, y, 1, 3, "#d6ebff"); fill(x, y + 2, 1, 1, "#ffffff"); }
  if (wx.snow) {
    for (let i = 0; i < 18; i++) fill(x0 + ((i * 13 + 2 + Math.floor((t + i) / 6) % 2) % w), y0 + ((i * 5 + Math.floor(t / 2)) % (y1 - y0 - 3)), 1, 1, "#ffffff");
    fill(x0, y1 - 4, w, 4, "#ffffff"); // snow lying on the sill outside, in soft heaps
    for (let x = 1; x < w - 5; x += 9) { fill(x0 + x, y1 - 5, 5, 1, "#ffffff"); fill(x0 + x + 1, y1 - 6, 3, 1, "#ffffff"); }
    fill(x0, y1 - 1, w, 1, "#c3d0e6");
  }
  if (wx.frost) for (let i = 0; i < 7; i++) for (let j = 0; j < 7 - i; j++) {
    const c = (i + j) % 3 === 2 ? "#cfe6f4" : "#f4fbff";
    fill(x0 + j, y0 + i, 1, 1, c); fill(x1 - 1 - j, y0 + i, 1, 1, c); fill(x0 + j, y1 - 1 - i, 1, 1, c); fill(x1 - 1 - j, y1 - 1 - i, 1, 1, c);
  }
  if (wx.ajar) { // the left leaf swung in a hand's width: open air at the jamb, the leaf's edge nearer than the frame
    fill(x0, y0, 4, y1 - y0, wx.phase === "night" ? "#0b1020" : "#eaf7ff");
    fill(x0, y1 - 4, 4, 4, "#4f7a4a");
    fill(x0 + 4, y0 - 1, 1, y1 - y0 + 2, "#3a2a20"); fill(x0 + 5, y0 - 1, 2, y1 - y0 + 3, "#f4ecdc"); fill(x0 + 7, y0 - 1, 1, y1 - y0 + 3, "#3a2a20");
    const mid = x0 + (w >> 1);
    fill(x0 + 7, y0 - 1, mid - x0 - 7, 1, "#f4ecdc"); fill(x0 + 7, y1 + 1, mid - x0 - 7, 1, "#f4ecdc"); fill(mid, y0, 2, y1 - y0, "#f4ecdc");
  }
}
function paint2(cv, S, mode, wx) {
  const P = PLACES[mode], g = cv.getContext("2d"), W = P.W, shade = S.dark ? 0.62 : 0, A = S.adult, K = S.kid;
  g.clearRect(0, 0, W, H);
  // the window
  const win = cells(W), [, wh, wv] = pen(win), [a, b] = P.win;
  wh(a, b - 1, 1, "t"); wh(a, b - 1, 2, "W"); wh(a, b - 1, 20, "W"); wh(a - 1, b, 21, "t");
  for (const x of [a, b - 1]) wv(x, 1, 20, "t");
  for (const x of [a + 1, b - 2]) wv(x, 2, 20, "W");
  put(g, win, { shade });
  paintPane(g, P, S, wx);
  const bars = cells(W), [, , bv] = pen(bars);
  if (!wx.ajar) bv((a + b) >> 1, 3, 19, "W");
  put(g, bars, { shade, ring: false });
  // the calendar on its stand
  if (P.cal != null) {
    const cal = cells(W), [cp, ch, cv2] = pen(cal), x = P.cal;
    for (let y = 12; y <= 26; y++) ch(x, x + 10, y, S.dark ? "g" : "W");
    ch(x, x + 10, 12, S.dark ? "g" : "h"); cv2(x + 5, 27, 34, "t"); ch(x + 2, x + 8, 35, "t"); cp(x + 5, 11, "y");
    if (!S.dark) for (let k = 1; k <= 24; k++) {
      const [dx, dy] = doorAt(k), day = k === S.open && S.leaf;
      if (k <= S.open && !day) { cp(dx, dy, "k"); cp(dx - 1, dy, "l"); }
      else if (!day) cp(dx, dy, k === S.open + 1 && S.leaf === 1 ? "a" : k % 2 ? "R" : "j");
      if (day === 2) for (const y of [dy, dy + 1]) { cp(dx - 1, y, "l"); cp(dx, y, "k"); cp(dx + 1, y, "k"); }
    }
    put(g, cal, { shade: S.dark ? 0.35 : 0 });
  }
  // chairs
  const back = cells(W), [, bh, bvv] = pen(back);
  if (P.chair != null) { bvv(P.chair, 22, 35, "t"); bvv(P.chair + 1, 22, 35, "T"); bh(P.chair, P.chair + 9, 33, "T"); bh(P.chair, P.chair + 9, 34, "t"); }
  const sx = P.seat + 5;
  bvv(sx, 18, 35, "t"); bvv(sx + 1, 18, 35, "T");
  put(g, back, { shade });
  // the grown-up, behind the table
  const man = cells(W), seated = A.f === 3, hy = A.up ? -1 : 0;
  if (A.a > 0) {
    place(man, AV_ADULT[A.f], A.x - 6, 7 + hy, false);
    put(g, man, { a: A.a, shade });
  }
  // the table
  const table = cells(W), [, th, tv] = pen(table), [t0, t1] = P.table;
  th(t0, t1 - 1, TOP, "T"); th(t0, t1 - 1, TOP + 1, "t");
  for (const x of [t0 + 7, t1 - 4]) { tv(x, TOP + 2, 35, "t"); tv(x + 1, TOP + 2, 35, "T"); }
  put(g, table, { shade });
  // the wreath and its candles
  const n = S.n, ring = cells(W), [rp, rh] = pen(ring), c0 = P.candles[0] - 3;
  for (let i = 1; i <= 4; i++) { // each new candle stands nearer the grown-up
    const x = P.candles[i - 1], h = HEIGHTS[Math.max(0, n - i)], top = TOP - 2 - h;
    for (let y = top; y <= TOP - 2; y++) { rp(x, y, "R"); rp(x + 1, y, "Q"); }
  }
  const wreath = cells(W);
  place(wreath, AV_WREATH[0], c0, TOP - 3, false);
  put(g, ring, { shade }); put(g, wreath, { shade });
  const fire = cells(W), own = cells(W), wicks = cells(W), [kp] = pen(wicks);
  for (let i = 1; i <= 4; i++) {
    const { x, y } = wickOf(mode, i, Math.max(n, i));
    kp(x, y, "k");
    if (i > S.lit) continue;
    const size = i === S.lit ? S.grow : 3;
    flame(fire, x, y, size);
    if (i === n) flame(own, x, y, size); // the day's flame, painted again over a match drawn back from it
    g.fillStyle = `rgba(255,200,90,${wx.phase === "night" || wx.phase === "dusk" ? 0.16 : 0.08})`;
    for (const r of [5, 3]) for (let dy = -r; dy <= r; dy++) { const w = Math.round(Math.sqrt(r * r - dy * dy)); g.fillRect(x - w, y - 2 + dy, w * 2 + 1, 1); }
  }
  put(g, wicks, { ring: false, shade }); put(g, fire, { open: true });
  // the shut book, and the sheet and crayon, lying on the table until taken up
  const things = cells(W), [, th2] = pen(things), bx = P.seat - 9;
  if (!(A.book >= 0.5)) { th2(bx, bx + 6, 25, "D"); th2(bx + 1, bx + 6, 26, "p"); }
  if (P.kid != null) {
    const x = P.kid + 9;
    th2(x, x + 8, 26, "p"); th2(x + 1, x + 7, 25, "p");
    if (S.paper >= 0.5) th2(x + 2, x + 4, 25, "j");
    if (S.paper >= 1) th2(x + 5, x + 6, 26, "R");
    if (!K.hand || wx.frost) th2(x + 6, x + 8, 25, "u");
  }
  put(g, things, { shade });
  // the child: kneeling on the chair, or on its feet
  const kx = K.x, hop = K.hop ? 1 : 0;
  if (K.a > 0 && K.stand < 1) {
    const kn = cells(W);
    place(kn, AV_KNEEL[K.look ? 1 : 0], kx, 20, false);
    if (K.joy) pen(kn)[0](kx + 5, 25, "d");
    put(g, kn, { a: K.a * (1 - K.stand), shade });
  }
  if (K.a > 0 && K.stand > 0) {
    const st = cells(W);
    if (K.shrug) place(st, AV_SHRUG[K.shrug - 1], kx - 2, 17, false);
    else place(st, AV_KID[K.f], kx - 1, 17 - hop, K.face < 0);
    if (K.joy) { pen(st)[0](K.face < 0 ? kx + 1 : kx + 5, 22 - hop, "d"); }
    put(g, st, { a: K.a * K.stand, shade });
  }
  // hands and what they hold
  const hands = cells(W), [p1, h1, v1] = pen(hands);
  if (K.a > 0) {
    const stand = K.stand > 0.5, sy = stand ? 25 - hop : 28, sxk = stand ? kx + (K.face < 0 ? 2 : 5) : kx + 4;
    if (K.shrug) {
      // the arms are part of the front view
    } else if (K.fingers) {
      const fx = P.hand, fy = 20;
      arm(hands, kx + (P.hand > kx + 6 ? 5 : 2), 28, fx + 3, 25, "C");
      h1(fx, fx + 6, 24, "s"); h1(fx, fx + 6, 25, "s");
      for (let i = 0; i < K.fingers; i++) v1(fx + 2 * i, fy, 23, "s");
    } else if (K.hand) {
      const [x, y] = K.hand;
      arm(hands, sxk, sy, stand ? x + 1 : x, stand ? y + 1 : y, "C");
      if (K.pinch) { /* the two fingers are drawn with the chocolate */ }
      else if (stand) p1(x, y, "s"); // the finger on the door
      else if (!wx.frost) line(hands, x, y + 1, x + 2, y - 2, "u"); // the crayon
      if (K.hand2) arm(hands, kx + 2, 28, K.hand2[0], K.hand2[1], "C");
    } else if (stand) arm(hands, sxk, sy, sxk + (K.face < 0 ? -1 : 1), 29 - hop, "C");
  }
    if (A.a > 0) {
    const shx = A.x - 3, shy = (seated ? 19 : 16) + hy;
    if (A.match) {
      const [tx, ty] = A.match.tip, hx = tx + 6, hyy = ty - (ty > 20 ? 0 : 1);
      arm(hands, shx + 5, shy, hx + 1, hyy, "J");
      line(hands, tx, ty + 1, hx, hyy, "l");
      p1(tx, ty + 1, "k");
      if (A.match.flame === 1 && !(A.match.touch && S.lit >= n)) { p1(tx, ty, "x"); p1(tx, ty - 1, "y"); p1(tx + 1, ty, "y"); }
      else if (A.match.flame === 2) p1(tx, ty, "h"); // the ember left on the match
      if (A.match.smoke) { p1(tx, ty - 2, "g"); p1(tx - 1, ty - 4, "g"); }
      if (A.cup) { arm(hands, shx, shy + 1, tx - 1, ty + 3, "J"); v1(tx - 2, ty, ty + 3, "s"); }
      else arm(hands, shx, shy, shx - 1, shy + 7, "J");
    } else if (A.book >= 0.5) {
      // drawn below
    } else if (A.book > 0) { arm(hands, shx, shy, P.seat - 2, 24, "J"); } else if (seated) { arm(hands, shx, shy, shx - 4, 25, "J"); }
    else { arm(hands, shx, shy, shx - 1, shy + 7, "J"); arm(hands, shx + 6, shy, shx + 7, shy + 7, "J"); }
  }
  put(g, hands, { shade, a: K.a || A.a || 1 });
  if (A.book === 0.5 && A.a > 0) { // lifted off the table, still shut
    const bk = cells(W), [, kh] = pen(bk), x = A.x - 11;
    kh(x, x + 6, 21, "D"); kh(x + 1, x + 6, 22, "p"); kh(x, x + 6, 23, "D");
    arm(bk, A.x - 2, 22, x + 6, 22, "J");
    put(g, bk, { shade });
  }
  if (A.book === 1 && A.a > 0) {
    const bk = cells(W), [, kh, kv] = pen(bk), x = A.x - 12;
    for (let y = 20; y <= 24; y++) kh(x, x + 8, y, "p");
    kv(x + 4, 20, 25, "a"); kh(x, x + 8, 25, "u");
    for (const y of A.page ? [22] : [21, 23]) { kh(x + 1, x + 2, y, "D"); kh(x + 6, x + 7, y, "D"); }
    arm(bk, A.x - 2, 22, x + 8, 23, "J");
    h1(x, x, 23, "s"); kh(x - 1, x, 23, "s"); kh(x - 1, x, 24, "s");
    put(g, bk, { shade });
  }
  if (A.match && S.lit >= n) put(g, own, { open: true });
  if (S.choc) { // the chocolate between two fingers
    const ch = cells(W), [cp1, ch1] = pen(ch), [x, y] = S.choc;
    ch1(x, x + 1, y - 1, "s"); ch1(x, x + 1, y, "Y"); ch1(x, x + 1, y + 1, "s"); cp1(x + 2, y + 1, "s");
    put(g, ch, {});
  }
}

// ---- the stage on a card, or along the bottom of the screen
function pickMode(run) {
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 2 * H + 4);
  for (const [mode, w] of [["wide", 240], ["mid", 170]]) {
    const list = blankFirst(upperCards(cards, w, 0.9), { w: 2 * PLACES[mode].W, up: 2 * H });
    if (list.length) return { mode, el: list[0].el };
  }
  return { mode: "narrow", el: null };
}
const canvasIn = (parent, mode) => {
  let cv = parent.querySelector("canvas");
  if (!cv || cv.width !== PLACES[mode].W) {
    parent.innerHTML = `<canvas width="${PLACES[mode].W}" height="${H}" style="display:block;width:${2 * PLACES[mode].W}px;height:${2 * H}px;image-rendering:pixelated"></canvas>`;
    cv = parent.firstChild;
  }
  return cv;
};
// Paint the room's state into its canvas and say on it what is shown.
function show(run) {
  const R = run.av, S = R.S;
  if (!S) return;
  const targets = R.d ? boxesOf(R.d).map((b) => b.el) : R.fixed ? [R.fixed] : [];
  for (const el of targets) {
    const cv = canvasIn(el, R.mode);
    paint2(cv, S, R.mode, R.wx);
    Object.assign(cv.dataset, {
      av: "room", mode: R.mode, scene: S.scene, n: S.n, lit: S.lit, flames: flames(S), grow: S.grow, dark: S.dark, open: S.open, leaf: S.leaf, choc: S.choc ? 1 : 0,
      match: S.adult.match ? `${S.adult.match.flame}${S.adult.match.touch ? "t" : ""}` : "", adult: S.adult.a > 0 ? (S.adult.f === 3 ? "sit" : "stand") : "", book: S.adult.book,
      kid: S.kid.a > 0 ? (S.kid.stand > 0.5 ? "stand" : "kneel") : "", fingers: S.kid.fingers, hand: S.kid.hand ? S.kid.hand.join() : "", shrug: S.kid.shrug ? 1 : 0, look: S.kid.look, paper: S.paper,
      wx: Object.keys(R.wx).filter((k) => R.wx[k] === true).join(" "),
    });
  }
}
function setStage(run, p, at) {
  const R = run.av;
  if (at.mode === "narrow") {
    if (R.fixed && R.fixed.isConnected) return;
    const el = document.createElement("div");
    el.dataset.sfActor = "advent-table";
    el.dataset.sfFixed = "1";
    const w = 2 * PLACES.narrow.W;
    el.style.cssText = `position:fixed;left:${Math.round((innerWidth - w) / 2)}px;bottom:0;width:${w}px;height:${2 * H}px;pointer-events:none`;
    run.stage.appendChild(el);
    R.fixed = el;
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 });
    return;
  }
  if (R.d && !R.d.dead) return;
  R.d = run.decorate({
    id: "av-room", zone: "centre-top", at: 0.5, w: 2 * PLACES[at.mode].W, h: 2 * H, inset: 0, sink: 2, data: { el: at.el },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const cv = canvasIn(box.el, R.mode);
      if (R.S) paint2(cv, R.S, R.mode, R.wx);
      cv.dataset.av = "room";
    },
    grow: (box) => fadeIn(box, 700),
  });
}

// ---- one sequence
async function adventDe(run, ctx) {
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "adventDe");
  const at = run.av ? { mode: run.av.mode, el: null } : pickMode(run);
  const R = run.av || (run.av = { mode: at.mode, S: null, d: null, fixed: null });
  const p = plan(ctx, D.st, R.mode);
  R.wx = p.wx;
  if (!R.S) R.S = { ...fresh(p), n: p.n };
  const S = R.S;
  Object.assign(S, { n: p.n, scene: p.scene, open: p.open, leaf: 0, dark: p.small ? 1 : 0, choc: null });
  if (p.scene === "watch" || p.scene === "door") Object.assign(S, { lit: p.n, grow: 3 });
  if (p.scene === "light") Object.assign(S, { lit: p.n - 1 });
  if (p.scene !== "light") Object.assign(S.kid, { a: p.mode === "narrow" || p.small ? 0 : 1 });
  setStage(run, p, at);
  const steps = SCRIPTS[p.scene](p, S);
  for (const [ms, patch] of steps) {
    apply(S, patch);
    if (patch.mark) diaryMark(D, patch.mark);
    show(run);
    for (let left = ms; left > 0; left -= 125) {
      if (!(await run.sleep(Math.min(125, left)))) return;
      S.tick += 1;
      if (R.wx.rain || R.wx.snow || R.wx.storm || (left <= 125)) show(run);
    }
  }
  await run.sleep(600);
}

defineSeason({
  id: "advent-de",
  name: "Advent",
  since: "0.3.3",
  version: 2,
  aka: ["Adventszeit", "Adventssonntag"],
  cultures: ["germany"],
  date: DATE.weekdaysBefore(12, 25, 0, [4, 3, 2, 1]),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: adventDe,
  art: AV_ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    decor: { name: "the table with the wreath", id: "av-room", min: 1 },
  },
  internals: {
    AV_ART, AV_PAL, AV_ADULT, AV_KID, AV_KNEEL, AV_SHRUG, AV_WREATH, PLACES, HEIGHTS, plan, weatherOf, fresh, apply, flames, lightSteps, doorSteps, watchSteps, quietSteps, wickOf, doorAt,
  },
});
} // end of the show's own code
}

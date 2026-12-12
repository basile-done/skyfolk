// Skyfolk 0.3.1, show file "bloemencorso-bollenstreek-nl": built from src/seasons/bloemencorso-bollenstreek-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.1";
export const id = "bloemencorso-bollenstreek-nl";
export const helpers = ["diary","props","route","spots","tiles"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KF, LOOKS, PAL, SF, WILD, actorAt, blankFirst, byTop, cardLeg, cardSpots, castPass, cell, defineSeason, diaryMark, diaryOf, dots, edgeStrip, evening, fadeFrame, fadeIn, fadeOut, firstBox, follow, frameEl, frameHtml, glowHtml, grid, groupPass, imgHtml, lampsLit, lazyArt, legOnCard, line, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, propLive, px, route, routeStepIn, routeStepOut, routeToCard, routeVia, rule, setDecor, shadesAt, shadesOn, sharedArt, shown, snowTop, spotFrame, steadyGlowHtml, sweat, walkOff, walkRoute, wearFrame, windOf, zoneBox } = K;
{ // the show's own code
// bloemencorso-bollenstreek-nl: Bloemencorso Bollenstreek (Zuid-Holland, Noord-Holland; the first Saturday on or after 17 April, a week earlier when that is Holy Saturday: on Thursday and Friday volunteers pin spring flowers onto a float in a hall, from Friday's dusk the finished floats roll past under small steady lamps, on Saturday floats and flower cars crawl along one card past watchers and park at night, on Sunday the floats stand on show and roll away from dusk)
//
// The spring flower parade of the bulb district, as one journey from left
// to right over four days.
//   Thu   a hall on one card: a bare float under a truss, a step platform at
//         its high end; a volunteer climbs it with an armful and pins, a
//         child pins low, the next colour fades in (the colours stay as far
//         as they got: dawn 0, morning 1, afternoon 2, dusk and evening 3,
//         each phase adds one); a visitor walks in over the cards and looks.
//   Fri   the last colours (the sixth in the afternoon: they step back, the
//         child claps); from dusk the finished floats roll along the widest
//         card under small lamps that fade in once and stay, watchers on the
//         other cards turn to follow them.
//   Sat   small hours: two floats wait, a volunteer tucks a flower back in;
//         dawn: watchers bring folding chairs; morning to dusk: the convoy of
//         floats with flower cars between them, busiest in the afternoon;
//         evening: a float rolls in and parks, its driver steps out.
//   Sun   the floats stand on paving; visitors walk round and look up; from
//         dusk they roll away one by one, then someone picks up a flower.
// Weather: umbrellas in rain (the parade goes on), snow on the floats, fog
// brings the floats slowly out of the mist, a storm hurries everything and
// takes a vehicle and the chairs away, wind blows petals off the floats.

// ---- art
const BC_PAL = {
  ...PAL,
  H: "#8e6bd6", h: "#6a4bb0", B: "#5b7fe0", P: "#f08fc0", q: "#f7c3dc", W: "#fbf7ee", Y: "#ffd23f", R: "#e8423f", G: "#4f9a4a", // flowers, leaf
  F: "#d9cfae", f: "#b8ac86", T: "#8a6a4a", t: "#5e4630", M: "#8d97a3", K: "#2b2b33", L: "#ffb02e", m: "#7a4a12", // bare frame, timber, metal, tyre, lamp and its rim
  C: "#e9e4d8", J: "#3f6ea8", A: "#cfd8dc", S: "#b9b2a6", z: "#8f887c", // car, dungarees, apron, paving
};
// the people: 1 hair, 2 shirt or scarf, 3 dungarees, sweater or coat, 4 trousers
const WHO = {
  stekerA: { 1: "#6a4a36", 2: "#e9e4d8", 3: "#3f6ea8", 4: "#3f6ea8" },
  stekerB: { 1: "#c9a063", 2: "#3f8a7a", 3: "#3f8a7a", 4: "#45444e" },
  kijkerA: { 1: "#3a2a20", 2: "#ffd23f", 3: "#2f4a7a", 4: "#3a3a44" },
  kijkerB: { 1: "#8a5a2a", 2: "#e8423f", 3: "#4f7a4a", 4: "#5a4a6a" },
  kijkerC: { 1: "#c9a063", 2: "#f7c3dc", 3: "#9a6a3a", 4: "#45444e" },
  kind: { 1: "#6a4a36", 2: "#ffd23f", 3: "#d0502e", 4: "#3a3a44" },
};
const palOf = (k) => ({ ...BC_PAL, ...WHO[k] });
const ORDER = "HBPWYR"; // the colours in the order they are pinned on

// A grown-up, 16 × 22, facing right. o: cloth (bib | apron | coat), legs
// ([a, b] a stride, tuck, sit), arm (a path from the shoulder), up (the eyes
// raised), dy (the body lowered), hold (armful | chair).
const ARMS = {
  side: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]], swing: [[0, 0], [1, 1], [1, 2], [2, 3]], up: [[0, 0], [1, -1], [1, -2], [1, -3], [1, -4], [1, -5]],
  low: [[0, 0], [1, 1], [2, 2], [3, 3], [3, 4], [3, 5]], fwd: [[0, 0], [1, 0], [2, 0], [3, 0]], wave: [[0, 0], [1, -1], [1, -2], [2, -3], [2, -4]],
  point: [[0, 0], [1, -1], [2, -2], [3, -3], [4, -4]], carry: [[0, 0], [1, 1], [2, 2], [2, 3]],
};
function adult(o = {}) {
  const g = grid(16, 22), [P, H, V] = pen(g), dy = o.dy || 0, Y = (r) => r + dy, sit = o.legs === "sit";
  H(6, 10, Y(0), "1"); H(5, 11, Y(1), "1"); V(5, Y(2), Y(4), "1");
  for (let r = 2; r <= 6; r++) H(6, 11, Y(r), "s");
  P(8, Y(o.up ? 2 : 3), "k"); P(10, Y(o.up ? 2 : 3), "k");
  H(o.cloth === "coat" ? 6 : 7, 10, Y(7), "2");
  const last = sit ? 13 : 14;
  for (let r = 8; r <= last; r++) H(5, 10, Y(r), o.cloth === "bib" && r < 10 ? "2" : "3");
  if (o.cloth === "bib") { H(7, 9, Y(8), "3"); H(7, 9, Y(9), "3"); }
  if (o.cloth === "apron") for (let r = 9; r <= last; r++) H(8, 10, Y(r), "A");
  const lg = o.legs || [0, 0];
  if (sit) { // on a folding chair: thighs forward, shins down
    for (let r = 11; r <= 17; r++) P(4, r, r % 2 ? "u" : "W");
    H(5, 12, 18, "4"); H(5, 12, 19, "4"); V(12, 20, 20, "4"); V(13, 20, 20, "4"); H(12, 14, 21, "a");
    line(g, 5, 20, 10, 21, "M"); line(g, 10, 20, 5, 21, "M");
  } else if (lg === "tuck") { H(6, 10, Y(15), "4"); H(6, 7, Y(16), "4"); H(9, 10, Y(16), "4"); H(5, 7, Y(17), "a"); H(9, 11, Y(17), "a"); }
  else {
    const [a, b] = lg;
    for (let r = 15; r <= 20 - dy; r++) { const t = (r - 15) / 5, A = Math.round(a * t), B = Math.round(b * t); H(6 + A, 7 + A, Y(r), "4"); H(8 + B, 9 + B, Y(r), "4"); }
    if (!dy) { H(6 + a, 8 + a, 21, "a"); H(8 + b, 10 + b, 21, "a"); } else { H(5, 7, 21, "a"); H(8, 10, 21, "a"); }
  }
  const path = ARMS[o.arm || "side"], [lx, ly] = path[path.length - 1];
  path.forEach(([x, y], i) => P(11 + x, Y(8 + y), i === path.length - 1 ? "s" : o.cloth === "bib" ? "2" : "3"));
  const hx = 11 + lx, hy = Y(8 + ly);
  if (o.arm === "up" && o.flower) { P(hx, hy - 1, "P"); P(hx + 1, hy - 1, "H"); }
  if (o.hold === "armful") { [[0, -1, "H"], [1, -2, "P"], [2, -1, "Y"], [1, -1, "W"], [2, -3, "B"], [0, -3, "P"], [3, -2, "H"]].forEach(([x, y, c]) => P(hx + x - 1, hy + y, c)); P(hx, hy + 1, "G"); P(hx + 1, hy + 1, "G"); }
  if (o.hold === "chair") { for (let r = 0; r <= 9; r++) { P(hx + 1, hy - 2 + r, "M"); P(hx + 2, hy - 2 + r, r % 2 ? "u" : "W"); } P(hx + 3, hy - 2, "M"); P(hx + 3, hy + 7, "M"); }
  return out(g);
}
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
// the volunteers (steker): 0-3 walk, 4 jump, 5 slip, 6 stand, 7 reach high
// (a flower in the hand), 8 reach low, 9-10 walk with an armful, 11 step
// back and look up, 12 wave, 13 stretch (empty hand up)
const SF = { stand: 6, high: 7, low: 8, carry: 9, look: 11, wave: 12, stretch: 13 };
const steker = (cloth) => [
  ...W4.map((legs) => ({ legs, arm: "swing" })), { legs: "tuck", arm: "up" }, { legs: [-2, 2], arm: "up" }, {},
  { arm: "up", flower: 1, up: 1 }, { arm: "low", dy: 1 }, { legs: [-1, 1], arm: "carry", hold: "armful" }, { legs: [1, -1], arm: "carry", hold: "armful" },
  { legs: [-1, 1], up: 1 }, { arm: "wave" }, { arm: "up", up: 1 },
].map((p) => adult({ cloth, ...p }));
const STEKER = { stekerA: steker("bib"), stekerB: steker("apron") };
// the watchers and visitors (kijker): 0-3 walk, 4 jump, 5 slip, 6 stand, 7
// wave, 8 look up and point, 9 seated on a folding chair, 10 seated wave,
// 11-12 walk with the folded chair, 13 stoop
const WF = { stand: 6, wave: 7, look: 8, seat: 9, seatWave: 10, chair: 11, stoop: 13 };
const KIJKER = [
  ...W4.map((legs) => ({ legs, arm: "swing" })), { legs: "tuck", arm: "up" }, { legs: [-2, 2], arm: "up" }, {},
  { arm: "wave" }, { arm: "point", up: 1 }, { legs: "sit", dy: 4, arm: "fwd" }, { legs: "sit", dy: 4, arm: "wave" },
  { legs: [-1, 1], arm: "side", hold: "chair" }, { legs: [1, -1], arm: "side", hold: "chair" }, { dy: 3, arm: "low" },
].map((p) => adult({ cloth: "coat", ...p }));

// The child, 12 × 16: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 reach, 8 clap, 9 point.
const KARMS = { side: [[0, 0], [0, 1], [0, 2]], up: [[0, 0], [1, -1], [1, -2], [1, -3]], reach: [[0, 0], [1, -1], [2, -1], [2, -2]], clap: [[0, 0], [1, 0], [2, 0]], point: [[0, 0], [1, -1], [2, -2], [2, -3]] };
function child(o = {}) {
  const g = grid(12, 16), [P, H, V] = pen(g);
  H(4, 8, 0, "1"); H(3, 9, 1, "1"); V(3, 2, 3, "1");
  for (let r = 2; r <= 5; r++) H(4, 9, r, "s");
  P(6, o.up ? 2 : 3, "k"); P(8, o.up ? 2 : 3, "k");
  H(4, 8, 6, "2");
  for (let r = 7; r <= 10; r++) H(3, 8, r, "3");
  const lg = o.legs || [0, 0];
  if (lg === "tuck") { H(4, 7, 11, "4"); H(3, 4, 12, "a"); H(7, 8, 12, "a"); }
  else {
    const [a, b] = lg;
    for (let r = 11; r <= 14; r++) { const t = (r - 11) / 3; P(4 + Math.round(a * t), r, "4"); P(7 + Math.round(b * t), r, "4"); }
    H(3 + a, 4 + a, 15, "a"); H(7 + b, 8 + b, 15, "a");
  }
  const path = KARMS[o.arm || "side"];
  path.forEach(([x, y], i) => P(9 + x, 7 + y, i === path.length - 1 ? "s" : "3"));
  if (o.arm === "clap") P(10, 8, "s");
  return out(g);
}
const KF = { stand: 6, reach: 7, clap: 8, point: 9 };
const KIND = [...W4.map((legs) => ({ legs })), { legs: "tuck", arm: "up" }, { legs: [-2, 2], arm: "up" }, {}, { arm: "reach", up: 1 }, { arm: "clap" }, { arm: "point", up: 1 }].map(child);

// The floats, 44 × 26, facing right: a figure of spring flowers (rows 0 to
// 15) on a shared base: a skirt of 2 × 2 flower blocks, a timber edge,
// three wheels (0-1: the hubs turn) and a slot with the driver's head.
function floatBase(g, f, driver) {
  const [P, H] = pen(g);
  for (let y = 16; y <= 21; y++) for (let x = 1; x <= 42; x++) { const by = (y - 16) >> 1, bx = (x - 1 + (by % 2)) >> 1; P(x, y, ORDER[(bx + by * 4) % 6]); }
  H(1, 42, 22, "t");
  for (let y = 16; y <= 19; y++) H(36, 40, y, "k");
  if (driver) { P(37, 16, "a"); P(38, 16, "a"); H(37, 38, 17, "s"); H(37, 38, 18, "s"); }
  for (const c of [6, 21, 36]) {
    H(c - 1, c + 1, 22, "K"); H(c - 2, c + 2, 23, "K"); H(c - 2, c + 2, 24, "K"); H(c - 1, c + 1, 25, "K");
    P(c + (f ? 1 : -1), 23, "M"); P(c - (f ? 1 : -1), 24, "M");
  }
}
const SHAPES = {
  // a snail: a spiral shell of hyacinth colours on a long daffodil foot, its head and two feelers raised at the front
  slak(g) {
    const [P, H, V] = pen(g);
    for (let y = 13; y <= 15; y++) H(3, 41, y, "Y");
    for (let y = 5; y <= 12; y++) H(33, 39, y, "Y");
    H(34, 38, 4, "Y"); V(34, 0, 3, "Y"); V(38, 0, 3, "Y"); P(34, 0, "B"); P(38, 0, "B"); P(39, 8, "R");
    for (let y = 0; y <= 15; y++) for (let x = 6; x <= 29; x++) {
      const dx = x - 17.5, dy = (y - 8) * 1.2, d = Math.hypot(dx, dy);
      if (d > 9.6) continue;
      if (d > 8.4) { P(x, y, "B"); continue; }
      const k = Math.floor((d + 2.6 * (Math.atan2(dy, dx) / (2 * Math.PI) + 0.5)) / 2.6);
      P(x, y, "HPW"[((k % 3) + 3) % 3]);
    }
  },
  // a teapot: a round blue body with a white band, a lid with a yellow knob, a spout at the front and a handle behind
  theepot(g) {
    const [P, H] = pen(g);
    H(20, 22, 0, "Y"); H(15, 27, 1, "H"); H(14, 28, 2, "H");
    for (let y = 3; y <= 15; y++) for (let x = 7; x <= 35; x++) if (((x - 21) / 14) ** 2 + ((y - 9.5) / 6.8) ** 2 <= 1) P(x, y, y === 8 || y === 9 ? "W" : (x + y) % 7 === 0 && y > 10 ? "P" : "B");
    for (let k = 0; k <= 8; k++) { P(34 + k, 11 - k, "B"); P(34 + k, 12 - k, "B"); }
    P(42, 2, "W"); P(43, 2, "W");
    for (const [x, y] of [[6, 5], [5, 5], [4, 6], [3, 7], [3, 8], [3, 9], [4, 10], [5, 11], [6, 11]]) P(x, y, "H");
    for (const x of [12, 17, 22, 27, 31]) P(x, 9, "R");
  },
  // a swan: a white body, a pink and purple wing, its tail raised behind and its neck curved up at the front
  zwaan(g) {
    const [P, H] = pen(g);
    for (let y = 6; y <= 15; y++) for (let x = 2; x <= 34; x++) if (((x - 18) / 16) ** 2 + ((y - 11.5) / 4.6) ** 2 <= 1) P(x, y, "W");
    for (let y = 4; y <= 9; y++) H(2, 2 + (9 - y), y, "W");
    for (let y = 9; y <= 12; y++) for (let x = 9 + (12 - y); x <= 26 - (12 - y); x++) P(x, y, (x + y) % 4 < 2 ? "P" : "H");
    for (const [x, y] of [[30, 11], [31, 10], [32, 9], [32, 8], [33, 7], [33, 6], [33, 5], [34, 4], [34, 3], [35, 2]]) { P(x, y, "W"); P(x + 1, y, "W"); }
    H(35, 38, 1, "W"); H(35, 38, 0, "W"); P(37, 0, "k"); H(39, 40, 1, "Y"); P(41, 1, "R");
  },
};
const FLOAT_KINDS = Object.keys(SHAPES);
function floatFrame(kind, f, driver = true) {
  const g = grid(44, 26);
  floatBase(g, f, driver);
  SHAPES[kind](g);
  return out(g);
}
// 0-1 rolling with the driver in the slot, 2 parked with the slot empty
const FLOATS = Object.fromEntries(FLOAT_KINDS.map((k) => [k, [floatFrame(k, 0), floatFrame(k, 1), floatFrame(k, 0, false)]]));
const PARKED = 2;
// The hall's float: the snail, wheels still, no driver; step k shows the
// first k colours, the rest is the bare frame with its mesh.
const bare = (rows, k) => rows.map((r, y) => [...r].map((c, x) => (ORDER.includes(c) && ORDER.indexOf(c) >= k ? ((x + y) % 3 ? "F" : "f") : c)).join(""));
const FILL = [0, 1, 2, 3, 4, 5, 6].map((k) => bare(floatFrame("slak", 0, false), k));
// the lamps of the lit parade: steady amber dots on each float's upper edges, on its outlined grid, each with a dark rim above so it reads on a white card too
function lampjes(kind) {
  const rows = FLOATS[kind][0], g = grid(46, 28);
  for (let x = 0; x < 44; x += 2) { const y = rows.findIndex((r) => r[x] !== "."); if (y >= 0 && y < 16) { px(g, x + 1, y + 1, "L"); px(g, x + 1, y, "m"); } }
  for (let x = 2; x < 36; x += 3) px(g, x + 1, 17, "L");
  return [out(g)];
}
const LAMPS = Object.fromEntries(FLOAT_KINDS.map((k) => [k, lampjes(k)]));

// A small flower car, 22 × 12: flower blocks on the roof and the bonnet, the driver's head in the window; 0-1 the hubs turn.
const CAR = [0, 1].map((f) => {
  const g = grid(22, 12), [P, H] = pen(g);
  for (let y = 0; y <= 1; y++) for (let x = 6; x <= 15; x++) P(x, y, ORDER[((x - 6) >> 1) % 6]);
  H(6, 15, 2, "C");
  for (let y = 3; y <= 4; y++) { P(5, y, "C"); H(6, 9, y, "g"); P(10, y, "C"); H(11, 15, y, "g"); P(16, y, "C"); }
  P(13, 3, "a"); P(14, 3, "a"); H(13, 14, 4, "s");
  H(1, 20, 5, "C"); for (let x = 16; x <= 20; x++) { P(x, 4, ORDER[(x + 3) % 6]); P(x, 5, ORDER[(x + 1) % 6]); }
  H(1, 20, 6, "C"); H(1, 20, 7, "R"); H(1, 20, 8, "C");
  for (const c of [5, 16]) { H(c - 1, c + 1, 9, "K"); H(c - 1, c + 1, 10, "K"); H(c - 1, c + 1, 11, "K"); P(c + (f ? 1 : -1), 10, "M"); P(c, 10, "M"); }
  return out(g);
});

// The hall, 60 × 36: two posts and a truss, a hanging lamp (0 off, 1 on),
// a step platform on the left at the snail's high end; the float stands at x 13.
const HALL_FLOAT = [13, 10], STEPS = [[3, 30], [6, 27], [9, 24]]; // art: where the float sits; each step's middle and top
const HAL = [0, 1].map((on) => {
  const g = grid(60, 36), [P, H, V] = pen(g);
  H(0, 59, 0, "t"); H(0, 59, 4, "t");
  for (let x = 0; x < 59; x += 6) { V(x, 1, 3, "T"); line(g, x + 1, 1, x + 5, 3, "T"); }
  for (let y = 5; y <= 35; y++) { H(0, 1, y, "T"); H(58, 59, y, "T"); }
  V(34, 5, 6, "k"); H(32, 36, 7, "M"); H(33, 35, 8, on ? "L" : "a");
  for (const [cx, top] of STEPS) { H(cx - 1, cx + 1, top, "t"); for (let y = top + 1; y <= 35; y++) H(cx - 1, cx + 1, y, "T"); }
  return out(g);
});
const KLINKERS = [["SSSzSSSSSSSzSSSS", "zzzzzzzzzzzzzzzz", "SSSSSSSzSSSSSSSz"]];
const STOEL = [["M......M", ".uWuWuW.", ".uWuWuW.", "..M..M..", "..M..M..", "...MM...", "..M..M..", ".M....M.", "M......M"]];
const BLOEM = [[".P.", "PYP", ".P.", ".G.", ".G."]];
// a loose petal blowing off in the wind, one frame per flower colour
const BLAD = [..."HPWY"].map((c) => [`.${c}${c}`, `${c}${c}${c}`]);

const art = (frames, o) => ({ frames, pal: BC_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.entries(STEKER).map(([k, f]) => [k, art(f, { pal: palOf(k) })])),
  stekerSnow: over(snowTop(STEKER.stekerA, { rel: true })), stekerShades: over(shadesOn(STEKER.stekerA, shadesAt())),
  ...Object.fromEntries(["kijkerA", "kijkerB", "kijkerC"].map((k) => [k, art(KIJKER, { pal: palOf(k) })])),
  kijkerSnow: over(snowTop(KIJKER, { rel: true })), kijkerShades: over(shadesOn(KIJKER, shadesAt())),
  kind: art(KIND, { pal: palOf("kind") }), kindSnow: over(snowTop(KIND, { rel: true })), kindShades: over(shadesOn(KIND, shadesAt())),
  ...Object.fromEntries(FLOAT_KINDS.flatMap((k) => [[k, art(FLOATS[k], { pal: palOf("stekerA") })], [k + "Snow", over(snowTop(FLOATS[k], { maxRow: 13 }))], [k + "Lamps", over(LAMPS[k])]])),
  slakFill: art(FILL), bloemenauto: art(CAR), bloemenautoSnow: over(snowTop(CAR, { maxRow: 3 })),
  hal: art(HAL), klinkers: art(KLINKERS, { ring: false }), stoel: art(STOEL), bloem: art(BLOEM), blad: art(BLAD),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The vehicles of each rolling scene, in the order they come; the floats that stand.
const PARADE = { morning: ["slak", "bloemenauto", "theepot"], afternoon: ["theepot", "bloemenauto", "zwaan", "bloemenauto"], dusk: ["zwaan", "bloemenauto"] };
const CROWD = { morning: 3, afternoon: 5, dusk: 2 };
// The road cards of a parade: in the busiest stretch the convoy rolls on two
// cards at once (the list cut in two), so up to four are under way.
const ROADS = { afternoon: 2 };
const LIT = ["slak", "zwaan"], PARK = ["theepot", "zwaan"], WAIT = ["slak", "theepot"];
const STEP0 = [0, 0, 1, 2, 3, 3]; // Thursday's fill step at the start of each cell (small hours … evening)
const SAT = ["wait", "chairs", "parade", "parade", "parade", "arrive"];
const SUN = ["parked", "parked", "show", "show", "leave", "leave"];
// One sequence's plan: { scene, step0, cap, vehicles, floats, crowd, roads, lamps,
// speed, chairs, fade, petals, stop, side }. Only the date's marks (how far
// the pinning got, the floats parked and gone) are read in play.
function plan(ctx) {
  const c = cell(ctx), wild = WILD(ctx.family), wind = windOf(ctx);
  let scene, step0 = 0, cap = 0, vehicles = [], floats = [], crowd = 0, roads = 1;
  if (ctx.part === "lead") {
    if (!(ctx.daysToDay <= 1)) { scene = "pin"; step0 = STEP0[c]; cap = step0 + 1; }
    else if (c === 0) { scene = "pin"; step0 = 4; cap = 5; }
    else if (c >= 4) { scene = "lit"; vehicles = LIT; crowd = 3; }
    else { scene = "finish"; step0 = c === 3 ? 5 : 4; cap = step0 + 1; }
  } else if (ctx.part === "after") {
    scene = SUN[c]; floats = PARK;
    if (scene === "leave") vehicles = PARK;
  } else {
    scene = SAT[c];
    if (scene === "parade") { const ph = ctx.phase; vehicles = PARADE[ph] || PARADE.morning; crowd = CROWD[ph] || 3; roads = ROADS[ph] || 1; }
    if (scene === "wait") floats = WAIT;
    if (scene === "arrive") { vehicles = PARK; crowd = 2; }
    if (scene === "chairs") crowd = 2;
  }
  if (wild && scene === "parade" && vehicles.length > 1) vehicles = vehicles.slice(0, -1);
  return {
    scene, step0, cap, vehicles, floats, crowd, roads, lamps: scene === "lit",
    speed: wild ? 50 : 35, chairs: !wild, fade: ctx.family === "fog" ? 1200 : 500,
    petals: wind >= 2 ? (wind === 3 ? 4 : 2) : 0, stop: !wild, side: 1,
  };
}
// How many vehicles a road card of width w carries (never under 1).
const fits = (list, w) => list.slice(0, Math.max(1, Math.min(list.length, Math.floor(w / 130))));
// The vehicles of each road card when the convoy rolls on n of them: the
// list cut in n runs in its order (a car among the floats on each), each
// card's share closer together (one per 90 px).
const shares = (list, widths) => widths.length < 2 ? [fits(list, widths[0])] : widths.map((w, j) => {
  const k = Math.ceil(list.length / widths.length), mine = list.slice(j * k, (j + 1) * k);
  return mine.slice(0, Math.max(1, Math.min(mine.length, Math.floor(w / 90))));
});
// The fill step shown at the start and whether this sequence adds one: the date's step never goes down.
const fillOf = (P, had = 0) => { const at = Math.max(had, P.step0); return { at, next: at < P.cap ? at + 1 : at }; };

// ---- cards
const phone = () => innerWidth < 600;
const upper = (c) => c.top >= 0 && c.top < innerHeight * 0.75;
// what a float needs above its card, for the empty-spot rule (blankFirst)
const FLOAT_SPOT = { w: 96, up: 58 };
// the road: the widest card with room in the upper three quarters, kept for the window
function roadCard(run, st, cards) {
  const ok = cards.filter((c) => c.room >= 64 && c.width >= 200 && upper(c));
  const kept = st.road && ok.find((c) => c.el === st.road);
  if (kept) return kept;
  const c = blankFirst(ok.sort((a, b) => b.width - a.width), FLOAT_SPOT)[0] || null;
  st.road = c && c.el;
  return c;
}
// a second road for the busiest stretch: the widest other card with room, kept for the window
function secondRoad(run, st, cards, road) {
  const ok = cards.filter((c) => c.el !== road.el && c.room >= 64 && c.width >= 180 && upper(c));
  const kept = st.road2 && ok.find((c) => c.el === st.road2);
  const c = kept || blankFirst(ok.sort((a, b) => b.width - a.width), FLOAT_SPOT)[0] || null;
  st.road2 = c && c.el;
  return c;
}
// where floats stand: the road first, then the widest other card with room (n of them), kept for the window
function parkCards(run, st, cards, n) {
  const road = roadCard(run, st, cards);
  if (!road) return [];
  const rest = cards.filter((c) => c.el !== road.el && c.room >= 64 && c.width >= 130 && upper(c));
  const kept = st.park && rest.find((c) => c.el === st.park);
  const two = kept || blankFirst(rest.sort((a, b) => b.width - a.width), FLOAT_SPOT)[0];
  if (two) st.park = two.el;
  return [road, two].filter(Boolean).slice(0, n);
}
const centre = (d) => { const b = firstBox(d); return b ? b.x + b.w / 2 : null; };
const legOn = (c) => cardLeg(c, 1, 14);

// ---- the people
const UMB = { steker: [-6, -12], kijker: [-6, -12], kind: [-12, -14] };
function person(C, run, S, look, kind, name, o = {}) {
  const fam = kind.startsWith("steker") ? "steker" : kind.startsWith("kijker") ? "kijker" : "kind", k = look.hurry ? LOOKS.HURRY : 1;
  return C.actor(S[kind], name || fam, {
    speed: (fam === "kind" ? 54 : 60) * k, cycle: 480 / k,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: UMB[fam], strips: { snow: S[fam + "Snow"], shades: S[fam + "Shades"] }, glow: fam === "kind" ? 50 : 60, mouth: fam === "kind" ? [6, 9] : [8, 11] }),
  });
}
const hold = (C, a, f, ms, d) => $(C.hold([[a, f, d]], ms, 420));
const slipper = (look) => { let once = !!look.slip; return () => once && !(once = false); };

// ---- the watchers on the other cards (cardSpots): they turn to follow what rolls past and wave when it is near
const KIJK = ["kijkerA", "kijkerB", "kijkerC"];
function watchers(run, S, ctx, avoid, n, seated) {
  const look = LOOKS.of(ctx), acc = look.acc === "snow" ? S.kijkerSnow : look.acc === "shades" ? S.kijkerShades : null;
  const up = look.acc === "umbrella" ? 26 : 16; // what stands above the figure's head: an umbrella, or a little room
  const cards = DECOR.forPass(run.owner).filter((c) => !avoid.includes(c.el) && c.room >= 50 + up && c.top >= 0 && c.top < innerHeight - 30);
  const list = blankFirst(byTop(cards), { w: 40, up: 60 }).slice(0, n).map((c, i) => {
    const seat = i < seated;
    return { el: c.el, frac: 0.2 + Math.random() * 0.6, frame: seat ? WF.seat : WF.stand, kind: KIJK[i % 3], seat };
  });
  if (!list.length) return null;
  return cardSpots(run, "kijkers", list, {
    h: S.kijkerA.h + up, sprite: (box) => S[(box.data.spots.find((s) => s.el === box.card.el) || list[0]).kind],
    drawn: (box, s) => {
      if (acc) box.el.querySelector("[data-spot] > div").insertAdjacentHTML("beforeend", imgHtml(acc, 0, 0, { style: `transform:translateX(${-(s.frame || 0) * acc.w}px)` }));
      if (look.acc === "umbrella") box.el.insertAdjacentHTML("beforeend", imgHtml(sharedArt().umbrella, s.x0 - box.x, s.y0 - box.y - 24 + (s.seat ? 8 : 0)));
      if (look.glow) box.el.insertAdjacentHTML("afterbegin", glowHtml(40, s.cx - box.x, s.y0 - box.y + 20));
    },
  });
}
// a watcher's frame and facing (the overlays step with it)
function face(d, s, f, flip) {
  if (s.frame === f && s.flip === flip) return;
  const el = spotFrame(d, s, f, flip);
  if (el) el.firstChild.querySelectorAll("img").forEach((img) => { img.style.transform = `translateX(${-f * parseFloat(el.style.width)}px)`; });
}
// every 150 ms: each watcher faces the nearest thing rolling past, and waves while it is within 60 px
function followers(run, d, on) {
  const tick = () => {
    if (!on.go || run.dead || d.dead) return;
    const xs = on.list.map((a) => a.el.isConnected && actorAt(a.el)).filter(Boolean).map((p) => p.x);
    for (const s of d.data.spots) {
      if (s.cx == null || !xs.length) continue;
      const x = xs.reduce((m, v) => (Math.abs(v - s.cx) < Math.abs(m - s.cx) ? v : m)), near = Math.abs(x - s.cx) < 60;
      face(d, s, s.seat ? (near ? WF.seatWave : WF.seat) : near ? WF.wave : WF.stand, x < s.cx);
    }
    run.later(150, tick);
  };
  tick();
}
// in the wind, petals blow off what rolls or stands, downwind, every 2 s
// (sprites big enough to read at card size, each drifting for about 2 s)
function petals(run, P, on, boxes = () => []) {
  if (!P.petals) return;
  const tick = () => {
    if (!on.go || run.dead) return;
    const pts = [...on.list.map((a) => a.el.isConnected && a.sp.h > 30 && actorAt(a.el)).filter(Boolean).map((p) => ({ x: p.x, y: p.top + 8 })), ...boxes()];
    const sp = sprites().blad, tr = (u, v) => ({ transform: `translate(${Math.round(u)}px,${Math.round(v)}px)` });
    if (run.calm()) for (const p of pts) for (let i = 0, n = P.petals + 1; i < n; i++) {
      const el = frameEl(sp, Math.floor(Math.random() * BLAD.length), 0, 0), x = p.x + (Math.random() - 0.5) * 40, y = p.y + Math.random() * 16, dx = 60 + Math.random() * 50;
      run.stage.appendChild(el);
      run.fx(el, [{ ...tr(x, y), opacity: 0 }, { ...tr(x + 10, y + 2), opacity: 1, offset: 0.12 }, { ...tr(x + dx * 0.7, y + 8), opacity: 1, offset: 0.7 }, { ...tr(x + dx, y + 14 + Math.random() * 12), opacity: 0 }], { duration: 2200, delay: i * 200, easing: "ease-out", fill: "both" });
      run.later(2700 + i * 200, () => el.remove());
    }
    run.later(2000, tick);
  };
  run.later(800, tick);
}

// ---- the vehicles
// The fallback of a vehicle rolling along one card (Promote: routeRoll): it
// fades in at x0, rolls at o.speed to o.to (stops there) or to the end of
// the leg and fades out.
async function roll(C, a, L, o) {
  C.place(a, L.x0, L.y, 1);
  C.pose(a, 0, 1);
  if (!(await C.move(a.el, [{ ...C.at(a, L.x0, L.y), opacity: 0 }, { ...C.at(a, L.x0, L.y), opacity: 1 }], o.fade))) return false;
  if (!(await C.walk(a, L, o.to != null ? o.to : L.x1, o.speed))) return false;
  C.pose(a, 0);
  if (o.to != null) return true;
  return C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], o.fade);
}
const ACTOR = { float: { name: "praalwagen" }, car: { name: "bloemenauto" } }; // data-sf-actor
function vehicle(C, run, S, ctx, kind, lamps) {
  const look = LOOKS.of(ctx);
  return C.actor(S[kind], ACTOR[kind === "bloemenauto" ? "car" : "float"].name, {
    n: 2, cycle: 700,
    dress: (el) => {
      LOOKS.dress(run, el, { ...look, acc: look.acc === "snow" ? "snow" : null }, { strips: { snow: S[kind + "Snow"] }, glow: 0, sweat: false });
      if (!lamps) return;
      // the lamps fade in once with the float and stay on; a still warm light behind it, so they read on a white card too
      const sp = S[kind];
      el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(Math.round(sp.w * 0.9), sp.w / 2, sp.h * 0.42, { opacity: 0.6, attrs: 'data-look="lampglow"' }));
      for (const [g, op] of [[el.fl.firstElementChild, 0.6], [wearFrame(el, S[kind + "Lamps"], 0, 0, "lampjes"), 1]]) run.fx(g, [{ opacity: 0 }, { opacity: op }], { duration: 2500, fill: "forwards" });
    },
  });
}
const rollLeg = (c, a) => cardLeg(c, 1, a.w / 2 + 6);
const PARK_AT = 0.6; // where along its card a float parks, rolled in or set down
// a float standing on a card (a decoration); at: where along the card (the place it rolled to), else the core picks the emptiest
function parked(run, S, ctx, card, kind, at) {
  const sp = S[kind], snow = ctx.family === "snow";
  return run.decorate({
    id: "praalwagens", zone: "centre-top", w: sp.w, h: sp.h, inset: 6, sink: 2, ...(at != null ? { at, slide: false } : { at: PARK_AT }),
    pick: onCardEl(card.el), data: { kind, hide: false }, grow: at != null ? () => {} : fadeIn, leave: fadeOut,
    draw: (box) => { box.el.innerHTML = box.data.hide ? "" : frameHtml(sp, PARKED, 0, 0) + (snow ? frameHtml(S[kind + "Snow"], 0, 0, 0) : ""); },
  });
}

// ---- the scenes
// The no-cards stand-in: one figure, or one float, along the bottom edge.
function stroll(run, S, ctx, P) {
  const look = LOOKS.of(ctx), sc = P.scene;
  return castPass(run, { side: 1, legs: null }, async (C) => {
    let a;
    if (["lit", "parade", "arrive"].includes(sc) || (sc === "leave" && P.vehicles.length)) a = vehicle(C, run, S, ctx, P.vehicles[0] || "slak", P.lamps);
    else if (["pin", "finish", "wait"].includes(sc)) { a = person(C, run, S, look, "stekerA"); a.carry = SF.carry; }
    else a = person(C, run, S, look, KIJK[0], "kijker");
    if (a.sp.w > 60) a.speed = P.speed;
    await C.stroll(a, 1, 12000);
  });
}

// Thursday and Friday: the hall. A volunteer climbs the platform with an
// armful and pins high, the child pins low, the next colour fades in; a
// visitor walks in over the cards, stops at the hall and looks up.
async function hall(run, S, ctx, P, st, D, cards) {
  const own = ownCard(run), need = S.hal.w + 40;
  const card = (st.hall && !st.hall.dead && cards.find((c) => c.el === st.hallCard)) || pickCard(cards, need, { room: 84, own }) || pickCard(cards, need, { room: 64, own });
  if (!card) return stroll(run, S, ctx, P);
  const { at, next } = fillOf(P, D.st.step || 0), lamp = lampsLit(ctx) ? 1 : 0, Hs = S.hal, Fs = S.slakFill;
  if (!st.hall || st.hall.dead || st.hallCard !== card.el) {
    if (st.hall && !st.hall.dead) DECOR.retire(st.hall);
    st.hallCard = card.el;
    st.hall = run.decorate({
      id: "hal", zone: "centre-top", w: Hs.w, h: Hs.h, inset: 8, sink: 2, at: 0.5, pick: onCardEl(card.el), data: { f: at, lamp }, grow: fadeIn, leave: fadeOut,
      draw: (box) => {
        box.el.innerHTML = (box.data.lamp ? steadyGlowHtml(56, 35 * 2, 9 * 2, { opacity: 0.55 }) : "") + frameHtml(Hs, box.data.lamp, 0, 0) + frameHtml(Fs, box.data.f, HALL_FLOAT[0] * 2, Hs.h - Fs.h);
      },
    });
  } else { setDecor(st.hall, "lamp", lamp); if (st.hall.data.f < at) await fadeFrame(run, st.hall, at, 900); }
  const box = firstBox(st.hall);
  if (!box) return stroll(run, S, ctx, P);
  const L = legOn(card), inLook = LOOKS.of(ctx, { indoor: true }), look = LOOKS.of(ctx), kid = !phone();
  const step = (i) => ({ x: box.x + (STEPS[i][0] + 1) * 2 + 1, y: box.y + (STEPS[i][1] + 1) * 2 });
  const route = routeToCard(run, card.el, 1, { whole: true, room: 64 });
  return castPass(run, { side: 1, legs: route ? route.legs : [L], stand: 6 }, async (C) => {
    const V = person(C, run, S, inLook, "stekerA"), X = { C, L };
    V.carry = SF.carry;
    const visit = route && route.legs.length > 1 && C.wait(1200).then((go) => go && visitor(C, run, S, look, P, route, box.x + box.w + 14 < card.r - 10 ? box.x + box.w + 14 : box.x + box.w - 18));
    const x0 = Math.max(L.x0, box.x - 70);
    await $(C.drop(V, L, x0, 1));
    if (step(0).x - 8 - V.x > 8) await $(C.walk(V, L, step(0).x - 8));
    for (let i = 0; i < 3; i++) await $(C.jump(V, step(i).x, step(i).y, 6, 4, 420));
    V.carry = null;
    let K = null;
    if (kid) {
      K = person(C, run, S, inLook, "kind");
      await $(C.drop(K, L, box.x + box.w * 0.55, 1));
    }
    const pin = Promise.all([hold(C, V, [SF.high, SF.stand], next > at ? 2600 : 1800, 1), K ? hold(C, K, [KF.reach, KF.stand], 2400, 1) : true]);
    await pin;
    if (next > at) {
      diaryMark(D, "step", next);
      await fadeFrame(run, st.hall, next, 2000);
    }
    C.pose(V, SF.look, 1);
    if (K) C.pose(K, next === 6 ? KF.clap : KF.stand, 1);
    await $(C.hold([[V, SF.look, 1], ...(K ? [[K, next === 6 ? [KF.clap, KF.stand] : KF.stand, 1]] : [])], 1600, 300));
    await $(C.jump(V, step(0).x - 12, L.y, 10, 4, 600));
    C.land(V, L);
    await $(Promise.all([routeStepOut(X, V, -1, 26), K ? C.wait(300).then((go) => go && routeStepOut(X, K, 1, 26)) : true]));
    if (visit) await visit;
  });
}
// the visitor of the hall: over the cards to it, steps in, looks up (waves at the last colour), walks on
async function visitor(C, run, S, look, P, route, x) {
  const m = { a: person(C, run, S, look, "kijkerB", "kijker") }, slip = slipper(look);
  if (!(await walkRoute(C, route.legs, m, route.k, x, { slip }))) return false;
  if (P.stop) {
    const ok = await LOOKS.within([m.a.el], () => C.hold([[m.a, P.cap === 6 ? [WF.look, WF.wave] : WF.look, -1]], 2200, 500));
    if (!ok) return false;
  }
  return walkOff(C, route.legs, m);
}

// Friday from dusk (lit) and Saturday by day (parade): the vehicles roll
// along the road card, the watchers on the other cards follow them.
async function rolling(run, S, ctx, P, st, D, cards) {
  const road = roadCard(run, st, cards);
  if (!road) return stroll(run, S, ctx, P);
  const two = P.roads > 1 && !phone() ? secondRoad(run, st, cards, road) : null, roads = two ? [road, two] : [road];
  if (!two) st.road2 = null;
  const lists = P.lamps && phone() ? [P.vehicles.slice(0, 1)] : shares(P.vehicles, roads.map((c) => c.width));
  const n = phone() ? Math.min(P.crowd, 3) : P.crowd, d = watchers(run, S, ctx, roads.map((c) => c.el), n, P.scene === "parade" && P.chairs ? (phone() ? 1 : 2) : 0);
  const on = { go: true, list: [] };
  const ok = await castPass(run, { side: 1, legs: roads.map(legOn) }, async (C) => {
    if (d) followers(run, d, on);
    petals(run, P, on);
    const rolls = [];
    await Promise.all(roads.map(async (rd, j) => {
      const list = lists[j];
      if (j && !(await C.wait(1200))) return;
      for (let i = 0; i < list.length; i++) {
        if (i && !(await C.wait(P.fade + ((S[list[i]].w + 28) / P.speed) * 1000))) return;
        const a = vehicle(C, run, S, ctx, list[i], P.lamps);
        on.list.push(a);
        rolls.push(roll(C, a, rollLeg(rd, a), P));
      }
    }));
    await Promise.all(rolls);
    await C.wait(600);
  });
  on.go = false;
  if (d) await DECOR.retire(d);
  return ok;
}

// Saturday's small hours: two finished floats wait unlit; a volunteer walks to each and tucks a flower back in.
async function waiting(run, S, ctx, P, st, D, cards) {
  const spots = parkCards(run, st, cards, phone() ? 1 : 2), look = LOOKS.of(ctx);
  if (!spots.length) return stroll(run, S, ctx, P);
  const ds = spots.map((c, i) => propLive(st["wait" + i]) || (st["wait" + i] = parked(run, S, ctx, c, P.floats[i])));
  const legs = routeVia(run, { side: 1, room: 56, max: 4, want: new Set(spots.map((c) => c.el)) });
  if (!legs) return stroll(run, S, ctx, P);
  const on = { go: true, list: [] };
  petals(run, P, on, () => ds.map((d) => { const b = firstBox(d); return b && { x: b.x + b.w / 2, y: b.y + 10 }; }).filter(Boolean));
  const ok = await castPass(run, { side: 1, legs, stand: 6 }, async (C) => {
    const m = { a: person(C, run, S, look, "stekerB") }, slip = slipper(look);
    for (const [i, c] of spots.entries()) {
      const k = legOnCard(legs, c.el), x = centre(ds[i]);
      if (k < 0 || x == null || (m.g != null && k < m.g)) continue;
      await $(walkRoute(C, legs, m, k, x - 20, { slip }));
      await hold(C, m.a, [SF.high, SF.stand, SF.high], 1600, 1);
      await hold(C, m.a, SF.look, 700, 1);
    }
    return walkOff(C, legs, m);
  });
  on.go = false;
  return ok;
}

// Saturday's dawn: two watchers carry folding chairs over the cards to beside the road, set them down and sit.
async function chairs(run, S, ctx, P, st, D, cards) {
  const road = roadCard(run, st, cards), look = LOOKS.of(ctx);
  const seats = road && blankFirst(byTop(cards.filter((c) => c.el !== road.el && c.room >= 58 && upper(c))), { w: 40, up: 60 }).slice(0, phone() ? 1 : P.crowd);
  if (!seats || !seats.length) return stroll(run, S, ctx, P);
  const routes = seats.map((c) => routeToCard(run, c.el, 1, { room: 56 }));
  return castPass(run, { side: 1, legs: routes[0].legs, stand: 6 }, async (C) => {
    const slip = slipper(look);
    await $(Promise.all(seats.map((c, i) => C.wait(i * 1600).then(async (go) => {
      if (!go) return false;
      const r = routes[i], m = { a: person(C, run, S, look, KIJK[i], "kijker") }, x = c.l + c.width * (0.3 + 0.4 * i);
      if (P.chairs) m.a.carry = WF.chair;
      if (!(await walkRoute(C, r.legs, m, r.k, x, { slip }))) return false;
      if (!P.chairs) return C.hold([[m.a, [WF.stand, WF.wave], 1]], 3600, 600);
      const set = await C.toss(S.stoel, 0, onActor(m.a, [m.a.w / 2 + 8, 24]), { x: m.a.x + 2, y: r.legs[r.k].y }, 4, 400);
      if (!set) return false;
      return C.hold([[m.a, [WF.seat, WF.seat, WF.seatWave, WF.seat], 1]], 4400, 600);
    }))));
    await $(C.wait(800));
  });
}

// Saturday's evening: a float rolls in and parks, its driver steps out and waves, watchers wave back.
async function arrive(run, S, ctx, P, st, D, cards) {
  const spots = parkCards(run, st, cards, phone() ? 1 : 2), had = D.st.parked || 0, look = LOOKS.of(ctx);
  if (!spots.length) return stroll(run, S, ctx, P);
  const ds = spots.slice(0, had).map((c, i) => propLive(st["park" + i]) || (st["park" + i] = parked(run, S, ctx, c, P.vehicles[i])));
  if (had >= spots.length) return passer(run, S, ctx, P, spots, ds);
  const card = spots[had], kind = P.vehicles[had], sp = S[kind];
  const z = zoneBox({ zone: "centre-top", w: sp.w, h: sp.h, inset: 6, sink: 2, at: PARK_AT }, card);
  if (!z) return stroll(run, S, ctx, P);
  const to = z.x + sp.w / 2, d = watchers(run, S, ctx, spots.map((c) => c.el), phone() ? 1 : P.crowd, 0);
  const on = { go: true, list: [] };
  const ok = await castPass(run, { side: 1, legs: [legOn(card)], stand: 6 }, async (C) => {
    const f = vehicle(C, run, S, ctx, kind, false), L = rollLeg(card, f);
    on.list.push(f);
    if (d) followers(run, d, on);
    petals(run, P, on);
    await $(roll(C, f, L, { ...P, to: Math.max(L.x0, to) }));
    st["park" + had] = parked(run, S, ctx, card, kind, (f.x - card.left) / card.width);
    diaryMark(D, "parked", had + 1);
    f.el.style.opacity = "0";
    const X = { C, L: legOn(card) }, drv = person(C, run, S, look, "stekerA");
    await routeStepIn(X, drv, onLeg(X.L, f.x + f.w / 2 + 10), -1, 700);
    await hold(C, drv, SF.stretch, 900, -1);
    await hold(C, drv, [SF.wave, SF.stand], 1800, -1);
    await $(C.wait(600));
    return routeStepOut(X, drv, 1, 26);
  });
  on.go = false;
  if (d) await DECOR.retire(d);
  return ok;
}
// once the floats are parked: a watcher strolls past them and looks up at each
async function passer(run, S, ctx, P, spots, ds) {
  const look = LOOKS.of(ctx), legs = routeVia(run, { side: 1, room: 56, max: 4, want: new Set(spots.map((c) => c.el)) });
  if (!legs) return stroll(run, S, ctx, P);
  return castPass(run, { side: 1, legs, stand: 6 }, async (C) => {
    const m = { a: person(C, run, S, look, "kijkerC", "kijker") };
    for (const [i, c] of spots.entries()) {
      const k = legOnCard(legs, c.el), x = ds[i] && centre(ds[i]);
      if (k < 0 || x == null || (m.g != null && k < m.g)) continue;
      await $(walkRoute(C, legs, m, k, x + 28, { slip: slipper(look) }));
      await hold(C, m.a, WF.look, 1500, -1);
    }
    return walkOff(C, legs, m);
  });
}

// Sunday: the floats stand on paving. Small hours and dawn: a passer-by,
// then the first visitor; morning and afternoon: a family stops at each;
// from dusk: one rolls away per sequence, then a flower is picked up.
async function sunday(run, S, ctx, P, st, D, cards) {
  const spots = parkCards(run, st, cards, phone() ? 1 : 2), gone = P.scene === "leave" ? D.st.gone || 0 : 0, look = LOOKS.of(ctx);
  if (!spots.length) return stroll(run, S, ctx, { ...P, vehicles: P.vehicles.slice(gone) });
  const ds = spots.map((c, i) => (i < gone ? null : propLive(st["sun" + i]) || (st["sun" + i] = parked(run, S, ctx, c, P.floats[i]))));
  if (!propLive(st.paving)) {
    const els = new Set(spots.map((c) => c.el));
    st.paving = edgeStrip(run, "klinkers", { h: S.klinkers.h, sprite: () => S.klinkers, frames: () => 0, sink: 3, pick: (cs) => cs.filter((c) => els.has(c.el)) });
  }
  const on = { go: true, list: [] };
  petals(run, P, on, () => ds.map((d) => { const b = d && !d.data.hide && firstBox(d); return b && { x: b.x + b.w / 2, y: b.y + 10 }; }).filter(Boolean));
  try {
    if (P.scene === "leave" && gone < spots.length) return await leaving(run, S, ctx, P, D, spots[gone], ds[gone], on);
    const legs = routeVia(run, { side: 1, room: 56, max: 4, want: new Set(spots.map((c) => c.el)) });
    if (!legs) return await stroll(run, S, ctx, P);
    return await castPass(run, { side: 1, legs, stand: 6 }, async (C) => {
      const stops = spots.map((c, i) => ({ c, i, k: legOnCard(legs, c.el), x: ds[i] ? centre(ds[i]) : c.l + c.width / 2 })).filter((s) => s.k >= 0 && s.x != null);
      if (P.scene === "show") { // a grown-up and a child (and another grown-up on a wide screen) stop at each float
        const M = [{ a: person(C, run, S, look, "kijkerA", "kijker") }, { a: person(C, run, S, look, "kind") }];
        if (innerWidth >= 1200) M.push({ a: person(C, run, S, look, "kijkerC", "kijker") });
        const act = (s) => C.hold([[M[0].a, WF.look, 1], [M[1].a, [KF.point, KF.stand], 1], ...(M[2] ? [[M[2].a, WF.stand, 1]] : [])], 2000, 500);
        return groupPass(C, legs, M, { side: 1, gap: 24, stand: (m) => (m.a.sp.h < 40 ? KF.stand : WF.stand), stops: P.stop ? stops.map((s) => ({ leg: s.k, x: s.x + 20, action: () => act(s) })) : [], slip: look.slip && { leg: 0, frame: 5, who: (m) => m === M[0] } });
      }
      // one passer-by (small hours: walks on; dawn: the first visitor stays a while; dusk: picks up a fallen flower)
      const m = { a: person(C, run, S, look, P.scene === "leave" ? "kijkerB" : "kijkerC", "kijker") }, s0 = stops[0];
      if (s0) {
        await $(walkRoute(C, legs, m, s0.k, s0.x + (P.scene === "leave" ? 0 : 24), { slip: slipper(look) }));
        if (P.scene === "leave") {
          await hold(C, m.a, WF.stoop, 500, 1);
          const hand = onActor(m.a, [m.a.w / 2 + 10, 30]);
          await $(C.toss(S.bloem, 0, { x: m.a.x + 10, y: m.a.y }, hand, 6, 500));
          await hold(C, m.a, WF.look, 1200, 1);
        } else await hold(C, m.a, [WF.look, WF.stand, WF.look], ctx.phase === "dawn" ? 3600 : 1500, -1);
      }
      return walkOff(C, legs, m);
    });
  } finally { on.go = false; }
}
// one float rolls away to the end of its card and fades; the last visitor waves it off
async function leaving(run, S, ctx, P, D, card, d, on) {
  const b = firstBox(d), look = LOOKS.of(ctx), kind = d.data.kind;
  if (!b) return stroll(run, S, ctx, P);
  return castPass(run, { side: 1, legs: [legOn(card)], stand: 6 }, async (C) => {
    const f = vehicle(C, run, S, ctx, kind, false), L = rollLeg(card, f), X = { C, L: legOn(card) };
    C.place(f, b.x + b.w / 2, L.y, 1);
    C.pose(f, 0, 1);
    on.list.push(f);
    diaryMark(D, "gone", (D.st.gone || 0) + 1);
    setDecor(d, "hide", true);
    const w = person(C, run, S, look, "kijkerA", "kijker");
    await routeStepIn(X, w, onLeg(X.L, b.x - 14), 1, 700);
    const go = (async () => (await C.walk(f, L, Math.max(f.x, L.x1), P.speed)) && C.move(f.el, [{ ...C.at(f, f.x, f.y), opacity: 1 }, { ...C.at(f, f.x, f.y), opacity: 0 }], P.fade))();
    await hold(C, w, [WF.wave, WF.stand], 2600, 1);
    await $(go);
    return routeStepOut(X, w, -1, 26);
  });
}

const SCENES = { pin: hall, finish: hall, lit: rolling, parade: rolling, wait: waiting, chairs, arrive, parked: sunday, show: sunday, leave: sunday };

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), P = plan(ctx), st = run.bcb || (run.bcb = {}), D = diaryOf(run, "bcb");
  if (!(await run.settle(1500))) return;
  const cards = DECOR.forPass(run.owner);
  if (cards.length < 2) await stroll(run, S, ctx, P);
  else await SCENES[P.scene](run, S, ctx, P, st, D, cards);
  await run.sleep(1200 + Math.random() * 600);
}

defineSeason({
  id: "bloemencorso-bollenstreek-nl",
  name: "Bloemencorso Bollenstreek",
  since: "0.3.1",
  cultures: ["netherlands"],
  date: DATE.weekdayOnOrAfter(4, 17, 6, 1, 0, [-1, -7]), // the first Saturday on or after 17 April; a week earlier when that is Holy Saturday
  region: ["Zuid-Holland", "Noord-Holland"],
  // Thursday and Friday the flowers are pinned on (the lit parade from Friday's dusk); Sunday the floats are on show
  parts: { lead: { days: 2 }, after: { days: 1 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the floats", select: '[data-sf-actor="praalwagen"]' },
    decor: { name: "the watchers", id: "kijkers", min: 1 },
  },
  internals: {
    BC_PAL, ART, BLAD, sprites, STEKER, SF, KIJKER, WF, KIND, KF, FLOATS, PARKED, FLOAT_KINDS, FILL, LAMPS, CAR, HAL, STEPS, KLINKERS, STOEL, BLOEM, ORDER,
    PARADE, CROWD, ROADS, LIT, PARK, WAIT, SCENES, plan, fits, shares, fillOf,
  },
});
} // end of the show's own code
}

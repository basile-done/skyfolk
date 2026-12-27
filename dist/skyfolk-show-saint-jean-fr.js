// Skyfolk 0.3.4, show file "saint-jean-fr": built from src/seasons/saint-jean-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "saint-jean-fr";
export const helpers = ["diary","embers","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, LOOKS, PAL, WILD, breath, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeFrame, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, hl, inkCost, lampsLit, lazyArt, line, nod, onCardEl, onLeg, out, ownCard, pen, pickCard, puff, px, rise, routeStepIn, routeStepOut, setFrame, shadesAt, shadesOn, shown, snowTop, steadyGlowHtml, tint, trailing, wearFrame, windOf } = K;
{ // the show's own code
// saint-jean-fr: Feux de la Saint-Jean, 23–24 Jun (lead-up 22 Jun: villagers carry bundles of sticks to a growing pile on the green; 23 Jun: the last bundle goes on top, at dusk a villager lights the pile, in the evening a ring of dancers hand in hand circles the fire and, once it is low, a couple jumps the embers; 24 Jun: herbs picked in the dew and tied at dawn, cold ashes scattered on the garden in the morning, then the bunch hung at a door beside the grey ring)
//
// One villager carries the whole story: a young woman in a coral dress and a
// straw hat. The green is one decoration on a card: the pile, the fire, the
// ring of dancers, the ash ring, the garden and the door. Everyone who walks
// (bundles, the lighting, the jump, herbs, ashes) is an actor on that card's
// top, or on the green at the fire's own level for the jump. The ring is
// drawn inside the decoration, seen from a little above and deep enough that
// the dancers at the back stand clear above the flames and those in front
// clear below them: nobody ever overlaps the fire. No saint, priest or
// blessing is drawn; nobody is ever on the fire, and the jump is over low
// embers only. What the date has seen (how high the pile is, the fire lit or
// burned down, the bunch hung) is kept from one window to the next.

// ---- art
const SJ = {
  ...PAL, ...EMBER,
  C: "#e8735c", R: "#c84b32", S: "#e3c06a", // coral dress, deep red (flames, hat band), straw
  T: "#2f9c8f", V: "#8d6fc0", h: "#cfc9bf", // teal, lavender, grey hair
  t: "#a87c48", q: "#7a5630", c: "#8f9c74", p: "#6d7a58", // stick tones, canvas
  m: "#6fae45", z: "#d9ccb0", Z: "#b7a98c", // leaves, wall stone and its shade
  x: "#8c8880", X: "#b9b4ab", // ash
};
const W0 = 14, H0 = 17;
// One villager, facing right: H hair, J top, L skirt or trousers, Y hat,
// B its band. o: skirt, hat, plait, arm, legs.
function person(o) {
  const g = grid(W0, H0), [P, H] = pen(g), top = o.low || 0;
  // head (rows 2-6, sunk when bent)
  const y = 2 + top;
  H(5, 8, y - 1, "H"); H(4, 9, y, "H");
  for (let k = 1; k <= 3; k++) { P(4, y + k, "H"); H(5, 9, y + k, "s"); }
  P(8, y + 2, "k"); H(6, 8, y + 4, "s");
  if (o.plait) for (let k = 2; k <= 6; k++) P(3, y + k, "H");
  if (o.hat) { H(5, 8, y - 2, "Y"); H(4, 9, y - 1, "B"); H(2, 11, y, "Y"); }
  // body
  const t = 7 + top;
  for (let k = 0; k < 4; k++) H(4, 9, t + k, "J");
  const hem = t + 4;
  H(4, 9, hem, "L");
  if (o.skirt && !top) { H(3, 10, hem + 1, "L"); H(2, 11, hem + 2, "L"); }
  const ly = o.skirt ? 14 : 12, F = H0 - 1;
  const leg = (a, b, sh) => { for (let k = ly; k < F; k++) { const f = (k - ly + 1) / (F - ly + 1); H(5 + Math.round(a * f), 6 + Math.round(a * f), k, o.skirt ? "s" : "L"); H(8 + Math.round(b * f), 8 + Math.round(b * f), k, o.skirt ? "s" : "L"); } if (sh) { H(5 + a, 7 + a, F, "k"); H(8 + b, 9 + b, F, "k"); } };
  if (o.legs === "tuck") { // a leap: one leg reaching forward, one trailing
    const c = o.skirt ? "s" : "L", y0 = o.skirt ? 14 : 12, y1 = o.skirt ? 14 : 13;
    if (!o.skirt) { H(4, 5, 12, c); H(8, 9, 12, c); P(3, 13, c); P(10, 13, c); }
    P(4, y0, c); P(3, y0 + 1, c); H(1, 2, y0 + 1, "k"); H(9, 11, y1, c); H(12, 13, y1, "k");
  } else if (o.legs === "crouch") { H(3, 11, F - 1, "L"); H(3, 5, F, "k"); H(9, 11, F, "k"); }
  else { const [a, b] = o.legs || [0, 0]; leg(a, b, true); }
  // arms
  const s = t + 1;
  switch (o.arm) {
    case "up": P(10, s, "J"); P(3, s, "J"); for (let k = s - 1; k >= s - 5; k--) { P(11, k, "s"); P(2, k, "s"); } break;
    case "carry": P(10, s + 1, "J"); H(10, 12, s + 2, "s"); break;
    case "fwd": P(10, s, "J"); H(11, 12, s, "s"); P(13, s - 1, "s"); break;
    case "hang": P(10, s, "J"); P(11, s - 1, "s"); P(12, s - 2, "s"); P(13, s - 3, "s"); P(3, s, "J"); P(3, s + 2, "s"); break;
    // hand in hand: the one in front gives the hand back, the one behind reaches forward
    case "lead": P(3, s, "J"); H(0, 2, s + 1, "s"); P(10, s, "J"); for (let k = 1; k <= 3; k++) P(11, s - k, "s"); break;
    case "led": P(10, s, "J"); H(11, 13, s + 1, "s"); P(3, s, "J"); for (let k = 1; k <= 3; k++) P(2, s - k, "s"); break;
    case "low": P(10, s + 1, "J"); P(11, s + 2, "s"); P(12, s + 3, "s"); P(12, s + 4, "s"); break;
    case "swing": P(10, s, "J"); P(11, s + 1, "s"); P(11, s + 2, "s"); P(3, s, "J"); P(2, s + 2, "s"); break;
    default: P(10, s, "J"); P(10, s + 1, "s"); P(10, s + 2, "s"); P(3, s, "J"); P(3, s + 2, "s");
  }
  return out(g);
}
// Frames: walk 0-3, jump 4, stand 5, arms up 6, carry 7-8, crouch 9, reach 10,
// an armful held 11, a hand up to hang something 12; the couple, one in front
// (lead) and one behind (led): running 13-14 and 15-16, leaping 17 and 18,
// standing 19 and 20.
const F = { jump: 4, stand: 5, up: 6, carry: 7, crouch: 9, reach: 10, hold: 11, hang: 12, run: { lead: 13, led: 15 }, leap: { lead: 17, led: 18 }, pair: { lead: 19, led: 20 } };
function framesOf(o) {
  const a = [-2, 2], b = [2, -2];
  const w = [{ legs: a, arm: "swing" }, {}, { legs: b, arm: "swing" }, {}, { legs: "tuck", arm: "up" }, {}, { arm: "up" }, { legs: a, arm: "carry" }, { legs: b, arm: "carry" }, { low: 3, legs: "crouch", arm: "low" }, { arm: "fwd" }, { arm: "carry" }, { arm: "hang" },
    { legs: a, arm: "lead" }, { legs: b, arm: "lead" }, { legs: a, arm: "led" }, { legs: b, arm: "led" }, { legs: "tuck", arm: "lead" }, { legs: "tuck", arm: "led" }, { arm: "lead" }, { arm: "led" }];
  return w.map((p) => person({ ...o, ...p }));
}
// A ring dancer, 16 × 17, seen from the front (face) or the back (hair),
// arms down and out to the two hands at x 0 and 15; two steps.
function dancer(o, back, step) {
  const g = grid(16, H0), [P, H] = pen(g);
  H(6, 9, 1, "H"); H(5, 10, 2, "H");
  for (let y = 3; y <= 5; y++) { P(5, y, "H"); P(10, y, "H"); H(6, 9, y, back ? "H" : "s"); }
  if (!back) { P(6, 4, "k"); P(9, 4, "k"); H(7, 8, 6, "s"); } else H(7, 8, 6, "H");
  if (o.plait) { if (back) for (let y = 7; y <= 10; y++) P(8, y, "H"); else { P(5, 6, "H"); P(5, 7, "H"); } }
  if (o.hat) { H(6, 9, 0, "Y"); H(5, 10, 1, "B"); H(3, 12, 2, "Y"); }
  for (let y = 7; y <= 10; y++) H(5, 10, y, "J");
  for (const [x, y] of [[4, 8], [3, 9], [2, 10]]) { P(x, y, "J"); P(15 - x, y, "J"); }
  P(1, 11, "s"); P(14, 11, "s"); P(0, 11, "s"); P(15, 11, "s");
  H(5, 10, 11, "L");
  if (o.skirt) { H(4, 11, 12, "L"); H(3, 12, 13, "L"); } else H(5, 10, 12, "L");
  const top = o.skirt ? 14 : 13, leg = (x, up) => { for (let y = top; y < H0 - 1 - up; y++) H(x, x + 1, y, o.skirt ? "s" : "L"); H(x, x + 1, H0 - 1 - up, "k"); };
  leg(5, step ? 1 : 0); leg(9, step ? 0 : 1);
  return out(g);
}
// Who is who. The first is the villager of the story, the second her partner.
const CAST = [
  { id: "me", H: "a", J: "C", L: "C", Y: "S", B: "R", skirt: true, hat: true, plait: true },
  { id: "him", H: "k", J: "u", L: "l" },
  { id: "p2", H: "b", J: "y", L: "y", skirt: true },
  { id: "p3", H: "h", J: "w", L: "a" },
  { id: "p4", H: "k", J: "T", L: "u", skirt: true },
  { id: "p5", H: "l", J: "e", L: "k" },
  { id: "p6", H: "a", J: "V", L: "V", skirt: true },
  { id: "p7", H: "b", J: "d", L: "u" },
];
const tinted = (p, frames) => tint(frames, { H: p.H, J: p.J, L: p.L, Y: p.Y, B: p.B });
// Hoods (rain and storm): a canvas hood over the hair, for walkers and dancers.
const HOOD = (frames) => frames.map((f) => {
  const g = grid(f[0].length + 2, f.length + 2), top = f.findIndex((r) => /[HYB]/.test(r));
  for (let y = top; y < top + 5 && y < f.length; y++) for (let x = 0; x < f[y].length; x++) if ("HYB".includes(f[y][x]) || (y === top + 1 && f[y][x] === "s")) px(g, x + 1, y + 1, "c");
  return out(g);
});
const WALK = Object.fromEntries(CAST.map((p) => [p.id, tinted(p, framesOf(p))]));
const RAW = Object.fromEntries(CAST.map((p) => [p.id, [dancer(p, false, 0), dancer(p, false, 1), dancer(p, true, 0), dancer(p, true, 1)]]));
const DANCE = Object.fromEntries(CAST.map((p) => [p.id, tinted(p, RAW[p.id])]));
const ALL_WALK = framesOf({ hat: true, skirt: true });

// A fagot: a tied bundle of sticks, 13 × 5.
const BUNDLE = ["..ttqtttqtt..", "tqtttqttttqtt", "qqtqrqqqtrqqq", "tttqrtttqrttq", ".qtt..qtt.qt."];
// The pile, 30 × 32: rows of fagots and long poles leaning to the middle. It
// grows with every bundle (levels 1-8); 9: the last bundle on top.
const PW = 30, PHG = 32, PILE_ROWS = [8, 11, 13, 16, 18, 21, 23, 26, 26], CROWNED = 9;
function pileArt(level) {
  const g = grid(PW, PHG), h = PILE_ROWS[level - 1];
  for (let y = PHG - 1; y >= PHG - h; y--) {
    const half = Math.round(3 + 11 * (y - (PHG - 27)) / 26);
    for (let x = 15 - half; x <= 14 + half; x++) {
      const band = (PHG - 1 - y) % 5;
      px(g, x, y, band === 4 ? "q" : (x + Math.floor((PHG - 1 - y) / 5) * 3) % 7 === 0 ? "r" : (x * 3 + y) % 5 === 0 ? "q" : "t");
    }
  }
  if (level >= 4) for (const [x0, x1] of [[2, 14], [27, 15], [8, 16]]) line(g, x0, PHG - 1, x1, PHG - h - 2, "a");
  if (level === CROWNED) {
    const y0 = PHG - h - 5;
    BUNDLE.forEach((r, i) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, 8 + x, y0 + i, ch); }));
  }
  return out(g);
}
const PILE = PILE_ROWS.map((_, i) => pileArt(i + 1));
// One tongue of flame on grid g: its foot at (cx, base), its tip on row top,
// w cells to each side at the widest; lean: how far the wind carries the tip.
function tongue(g, cx, base, top, w, lean) {
  for (let y = top; y <= base; y++) {
    const t = (y - top) / (base - top || 1), half = Math.max(0, Math.round(w * Math.sin(Math.PI * Math.min(1, t * 0.8 + 0.05)))), mid = cx + Math.round(lean * (1 - t));
    for (let x = mid - half; x <= mid + half; x++) px(g, x, y, t > 0.55 && Math.abs(x - mid) < half - 0.4 ? "F" : t > 0.8 ? "R" : "E");
  }
}
// The fire of the ring, 15 × 12: small flames over crossed logs, in two
// mirrored shapes, so that the light holds steady as they take turns.
// Frames 0-4 and 5-9: upright, blown to the right, low (rain, or burning
// down), small (heat), low in wind.
const TONGUES = [[3, 5, 2], [7, 0, 2], [11, 3, 2]], LOOK = { up: 0, wind: 1, low: 2, small: 3, lowWind: 4 };
function flame(mirrored, lean, size) {
  const g = grid(15, 12), base = 10;
  for (const [cx, top, w] of TONGUES) tongue(g, mirrored ? 14 - cx : cx, base, base - Math.round((base - top) * size), w, lean);
  line(g, 1, 9, 13, 11, "q"); line(g, 1, 11, 13, 9, "a"); hl(g, 1, 13, 11, "q");
  return out(g);
}
const FIRE = [false, true].flatMap((m) => [flame(m, 0, 1), flame(m, 3, 1), flame(m, 0, 0.45), flame(m, 0, 0.8), flame(m, 2, 0.45)]);
// The pile alight, the wood still in the picture: 1 the first small flame at
// the foot she lit (on the left; mirrored when she comes from the right),
// 2 along the foot, 3 all over. Two shapes, for each lean of the wind.
const BURNS = [
  [[[4, 25, 2]], [[5, 25, 2]]],
  [[[5, 19, 3], [13, 23, 2], [22, 25, 2]], [[5, 21, 3], [13, 21, 2], [22, 24, 2]]],
  [[[5, 15, 3], [11, 7, 2], [18, 3, 3], [24, 17, 2]], [[24, 15, 3], [18, 7, 2], [11, 3, 3], [5, 17, 2]]],
];
const LEANS = [0, 4, -4];
const BURN = [0, 1].flatMap((k) => BURNS.flatMap((shapes) => LEANS.map((lean) => {
  const g = pileArt(CROWNED).map((r) => [...r]);
  for (const [cx, top, w] of shapes[k]) tongue(g, cx, PHG - 1, top, w, lean);
  return out(g);
})));
const burnFrame = (stage, lean) => (stage - 1) * 3 + LEANS.indexOf(lean);
// Low embers, 14 × 4, and the grey ring they leave, 20 × 7: soft ash inside a
// thin scorched rim with gaps.
const EMBERS = (() => {
  const g = grid(14, 4);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 14; x++) if (Math.abs(x - 6.5) <= 4 + y) px(g, x, y, (x * 7 + y * 5) % 9 === 0 ? "F" : (x * 3 + y * 7) % 4 === 0 ? "E" : (x + y) % 3 ? "q" : "R");
  return out(g);
})();
const ASH = (() => {
  const g = grid(22, 8);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 22; x++) {
    const d = ((x - 10.5) / 10.8) ** 2 + ((y - 3.5) / 3.8) ** 2;
    if (d <= 1) px(g, x, y, d > 0.72 ? ((x * 5 + y * 3) % 7 < 4 ? "q" : "x") : (x * 3 + y * 5) % 7 < 2 ? "x" : "X");
  }
  for (const [x, y] of [[6, 3], [7, 3], [13, 5], [14, 4], [10, 2]]) px(g, x, y, "k");
  return out(g);
})();
// A small wooden bowl heaped with ash (0) that empties (3), and a pinch of it.
const BOWL = [["..xXXx..", ".XxXXxX."], ["........", ".XxXXxX."], ["........", "..xXXx.."], ["........", "........"]].map((top) => [...top, "tttttttt", ".qqqqqq.", "..qqqq.."]);
const PINCH = ["Xx.", "xXx", ".X."];
// Canvas over the pile (dusk, rain), and a low strip of it on two posts over
// the low fire (night, rain).
const TARP = (() => {
  const g = grid(34, 33);
  for (let y = 0; y < 33; y++) { const half = Math.round(4 + 13 * Math.sqrt(y / 32)); for (let x = 17 - half; x < 17 + half; x++) px(g, x, y, (x + y * 2) % 9 === 0 || y > 30 ? "p" : "c"); }
  return out(g);
})();
const ROOF = (() => {
  const g = grid(24, 14);
  for (let y = 0; y < 4; y++) hl(g, 3 - y, 20 + y, y, y === 3 ? "p" : "c");
  for (const x of [1, 22]) for (let y = 4; y < 14; y++) px(g, x, y, "a");
  return out(g);
})();
// Herbs in the grass (yellow and white flowers; 1-3: after one, two and three
// pickings, each of which takes some of the flowers), the bunch as it grows
// in the hand (0-2, loose stems) and tied (3), the garden bed (a row of
// greens in soil, wide and narrow; 1-3: grey with ash, a third at a time)
// and a house door in a stone front.
const TUFT = [[".y.....n..", "yey...nen.", ".y..y..n..", ".e.yey.e..", "..e.y..e.y", "m.e.e.meye", "mm.eeem.e.", ".mmeeemem.", "..mmmmmm.."],
  [".......n..", "......nen.", "....y..n..", "...yey.e..", "....y..e.y", "m...e.meye", "mm.eeem.e.", ".mmeeemem.", "..mmmmmm.."],
  ["..........", "..........", "....y.....", "...yey....", "....y....y", "m...e.m.ye", "mm.eeem.e.", ".mmeeemem.", "..mmmmmm.."],
  ["..........", "..........", "..........", "..........", "..........", "m...e.m...", "mm.eeem.m.", ".mmeeemem.", "..mmmmmm.."]];
const BUNCH = [
  [".........", "....y....", "...yey...", "....e....", "....e....", "....ee...", "....e....", "....e...."],
  ["..y......", ".yey..n..", "..e..nyn.", "..e...e..", "...e.e...", "...eee...", "....e....", "...e.e..."],
  ["..y...n..", ".yey.nyn.", "..e.y.e.y", "n.eyeyeye", "nye.y.ey.", ".ee.eee..", "..eeee...", ".e..e..e."],
  ["..y..n...", ".yeynyny.", "nyeyeeyey", ".eeyeyee.", "..eeeee..", "...rrr...", "...eee...", "..e.e.e.."],
];
const bedArt = (w) => [0, 1, 2, 3].map((ashed) => {
  const g = grid(w, 11), grey = (ashed * w) / 3;
  for (let y = 6; y < 11; y++) for (let x = 0; x < w; x++) px(g, x, y, x < grey && (x * 7 + y * y * 3) % 5 < 3 ? (x + y) % 2 ? "X" : "x" : y % 2 ? "a" : "q");
  for (let k = 0; k < (w - 1) / 5; k++) { const x = 1 + k * 5; [".mm.", "mmem", "emme"].forEach((r, i) => [...r].forEach((ch, d) => { if (ch !== ".") px(g, x + d, 4 + i - (k % 2), grey > x + 3 && ch === "m" && (d + i) % 3 === 0 ? "X" : ch); })); }
  return out(g);
});
const DOOR = (() => {
  const g = grid(26, 34);
  for (let y = 7; y < 34; y++) for (let x = 2; x < 24; x++) px(g, x, y, (y % 4 === 0 || (x + (y >> 2) * 3) % 7 === 0) ? "Z" : "z");
  for (let y = 0; y < 8; y++) for (let x = 12 - y - 4; x <= 13 + y + 4; x++) px(g, x, y, y === 7 ? "d" : (x + y) % 3 ? "r" : "d");
  for (let y = 14; y < 34; y++) for (let x = 7; x < 19; x++) px(g, x, y, x === 7 || x === 18 || y === 14 ? "q" : (x % 4 === 0 ? "q" : "a"));
  px(g, 16, 25, "y");
  return out(g);
})();
const NOTE = ["..kk.", "..k.k", "..k..", "kkk..", "kkk.."];
const SPILL = [".......F.", ".......EF", "..qqqqqRE", "qq......."];
const LANTERN = [".k.", "kkk", "yFy", "yyy", "kkk"];

const sj = (frames, o = {}) => ({ frames, pal: SJ, ...o });
const over = (frames) => sj(frames, { ring: false });
const ART = {
  ...Object.fromEntries(CAST.map((p) => [p.id, sj(WALK[p.id])])),
  ...Object.fromEntries(CAST.map((p) => [`${p.id}Ring`, sj(DANCE[p.id])])),
  snow: over(snowTop(ALL_WALK, { rel: true })), shades: over(shadesOn(ALL_WALK, shadesAt([9], true))), hood: over(HOOD(ALL_WALK)),
  ...Object.fromEntries(CAST.map((p) => [`${p.id}Hood`, over(HOOD(RAW[p.id]))])),
  ...Object.fromEntries(CAST.map((p) => [`${p.id}Snow`, over(snowTop(DANCE[p.id], { rel: true }))])),
  bundle: sj([BUNDLE]), pile: sj(PILE), pileSnow: over(snowTop(PILE, { rel: true, maxRow: 12 })), fire: sj(FIRE), burn: sj(BURN), embers: sj([EMBERS]), ash: over([ASH]),
  tarp: sj([TARP]), roof: sj([ROOF]), tuft: sj(TUFT), bunch: sj(BUNCH), bowl: sj(BOWL), pinch: over([PINCH]), lantern: sj([LANTERN]), bed: sj(bedArt(21)), bedNarrow: sj(bedArt(11)), door: sj([DOOR]), note: sj([NOTE], { scale: 2 }), spill: sj([SPILL]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// Which scene plays: 22 June (lead), 23 June (day 0), 24 June (day 1), by the
// phase (cell: 0 small hours, 1 dawn … 5 evening).
function sceneOf(ctx) {
  const c = cell(ctx);
  if (ctx.part === "lead") return c === 0 || c === 5 ? "watch" : "gather";
  if (!ctx.dayIndex) return ["stands", "crown", "crown", "crown", "light", "dance"][c];
  return ["embers", "herbs", "ashes", "door", "door", "door"][c];
}
// How high the pile stands as this part of the day begins and how far it
// grows in it: [from, to], never lower than the part of the day before.
function pileAt(ctx) {
  const c = cell(ctx);
  if (ctx.part === "lead") return [[1, 1], [1, 3], [3, 5], [5, 7], [7, 8], [8, 8]][c];
  return ctx.dayIndex || c > 3 ? [CROWNED, CROWNED] : c ? [8, CROWNED] : [8, 8];
}
// The story's choices for one sequence.
function plan(ctx) {
  const scene = sceneOf(ctx), wet = ctx.family === "rain" || ctx.family === "storm", wind = windOf(ctx) >= 2;
  const hot = ctx.band === "hot", fog = ctx.family === "fog";
  return {
    scene, wet, storm: WILD(ctx.family), snow: ctx.family === "snow", hot, cold: ctx.band === "freezing" || ctx.band === "cold", wind, fog,
    // the pile is kept under canvas until the evening; in the night the fire burns low under a strip of canvas
    cover: wet && scene === "light", roof: wet && scene === "dance", fire: wet ? "low" : wind ? "wind" : hot ? "small" : "up",
    lamps: lampsLit(ctx), glow: wet ? 52 : fog ? 92 : hot ? 56 : 72, revMs: hot ? 24000 : ctx.family === "storm" ? 11000 : 17000,
    water: ctx.family === "snow" || ctx.band === "freezing" ? "frost" : wet ? "rain" : "dew",
    pile: pileAt(ctx),
  };
}

// ---- the green: one decoration
const H = 116, SINK = 4, GROUND = H - SINK; // GROUND: the card's top edge in the box
// The ring's middle, how deep it is, and the line the fire stands on: a
// dancer is 38 px tall, so at the back the feet stay above the flames' tips
// and in front the head stays below the fire's foot.
const RY = 36, CY = GROUND - RY, HEARTH = CY - 4;
const UP = GROUND - HEARTH; // how far the fire's line lies above the card's top
// The fire is in the middle of the green in every weather, where the grey
// ring lies the next day.
const ringRx = (w, p) => (p && p.wind ? w / 2 - 20 : Math.min(70, (w - 44) / 2));
const dancersOf = (w, p) => (!p.wind ? 8 : w > 170 ? 3 : 2);

// ---- the ring (pure)
// Where dancer i of n stands at angle turn: around an ellipse rx × ry, the
// front half (y > 0) nearer the viewer. Without wind a closed ring; with wind
// an open curve on the windward side (dir: the way the flames lean), swaying,
// its few dancers far enough apart to be told from each other.
// The hop is still where a dancer passes behind or in front of the fire.
function ringSpot(i, n, turn, rx, ry, dir = 0) {
  const a = dir ? (dir > 0 ? Math.PI : 0) + ((i - (n - 1) / 2) * (n > 2 ? 48 : 66) * Math.PI) / 180 + 0.1 * Math.sin(turn) : turn + (2 * Math.PI * i) / n;
  const s = Math.sin(a), c = Math.cos(a);
  return { x: rx * c, y: ry * s, front: s >= 0, hop: -2 * Math.abs(Math.sin(4 * turn + i)) * c * c };
}
const HANDS = { x: 14, y: -11 }; // a dancer's hands from the feet (px)
// The link between the hands of two neighbours: from a to b → { x, y, len, deg }.
function handLink(a, b) {
  const s = Math.max(-1, Math.min(1, (b.x - a.x) / (2 * HANDS.x)));
  const x0 = a.x + s * HANDS.x, y0 = a.y + HANDS.y + a.hop, x1 = b.x - s * HANDS.x, y1 = b.y + HANDS.y + b.hop;
  return { x: x0, y: y0, len: Math.hypot(x1 - x0, y1 - y0), deg: (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI, front: a.y + b.y >= 0 };
}

// A dancer x px from the fire's middle comes and goes on its own side of the
// fire (in wind the windward one), straight out to the green's edge, half px
// from the middle: { to: how far, solid: the part of the way before it fades
// at the edge }. Straight out from a place in the ring never nears the fire.
function stepAside(x, half, wind) {
  const to = (wind || x < 0 ? -half : half) - x;
  return { to, solid: Math.max(0, 1 - EDGE / Math.max(1, Math.abs(to))) };
}
const EDGE = 20;

const pos = (x, y, inner, cls = "", style = "") => `<div${cls ? ` class="${cls}"` : ""} style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;${style}">${inner}</div>`;
const at = (sp, cx, foot, f = 0, o) => frameHtml(sp, f, cx - sp.w / 2, foot - sp.h, o);
const grass = (w, top, height) => `<div style="position:absolute;left:4px;width:${w - 8}px;top:${top}px;height:${height}px;border-radius:50%;background:radial-gradient(ellipse,rgba(112,168,72,.92) 0%,rgba(96,150,62,.85) 62%,rgba(96,150,62,0) 72%)"></div>`;
// The ring's dancers: two copies each, the far half of the ring and the near
// half (the near ones over the far ones); only the one on its half is shown.
// joined: they hold hands (not while they come and go).
function ringHtml(S, p, cx, w, layer, joined) {
  const n = dancersOf(w, p);
  let h = `<div class="sj-hands" style="position:absolute;left:0;top:0;opacity:${joined ? 1 : 0}">`;
  for (let i = 0; i < n - (p.wind ? 1 : 0); i++) h += `<div data-link="${i}" data-layer="${layer}" style="position:absolute;left:0;top:0;width:100px;height:4px;transform-origin:0 50%;background:linear-gradient(#33201f 0 1px,#f3c39c 1px 3px,#33201f 3px 4px)"></div>`;
  h += "</div>";
  for (let i = 0; i < n; i++) {
    const c = CAST[i], sp = S[`${c.id}Ring`], f = layer === "front" ? 2 : 0;
    let inner = frameHtml(sp, f, 0, 0, { cls: "sj-step" });
    if (p.wet) inner += frameHtml(S[`${c.id}Hood`], f, 0, 0, { cls: "sj-hood" });
    else if (p.snow) inner += frameHtml(S[`${c.id}Snow`], f, 0, 0, { cls: "sj-hood" });
    h += `<div data-dancer="${i}" data-layer="${layer}" data-sf-who="${c.id}" style="position:absolute;left:0;top:0;width:${sp.w}px;height:${sp.h}px"><div class="sj-walk" style="position:absolute;inset:0">${inner}</div></div>`;
  }
  return `<div class="sj-ring sj-${layer}" style="position:absolute;left:${Math.round(cx)}px;top:${CY}px;width:0;height:0">${h}</div>`;
}
// Animate the ring: translate and opacity only, one turn per revMs. A dancer
// changes copy in one step, never half see-through. since: when it began to
// turn (null: it stands still, still forming). → the animations that turn it.
function ringMove(run, box, p, w, since) {
  const rx = ringRx(w, p), n = dancersOf(w, p), K = 48, dir = p.wind ? 1 : 0, ms = p.revMs;
  const steps = Array.from({ length: K + 1 }, (_, k) => Array.from({ length: n }, (_, i) => ringSpot(i, n, (2 * Math.PI * k) / K, rx, RY, dir)));
  const o = { duration: ms, iterations: Infinity, delay: since == null ? 0 : -((performance.now() - since) % ms) }, turn = [];
  const go = (el, kf, on) => { turn.push(run.fx(el, kf, o), run.fx(el, steps.map((s, k) => ({ opacity: on(s, k) ? 1 : 0, easing: "steps(1,end)" })), o)); };
  for (const el of box.el.querySelectorAll("[data-dancer]")) {
    const i = +el.dataset.dancer, front = el.dataset.layer === "front", spH = parseFloat(el.style.height), spW = parseFloat(el.style.width);
    go(el, steps.map((s) => ({ transform: `translate(${Math.round(s[i].x - spW / 2)}px,${Math.round(s[i].y + s[i].hop - spH + 2)}px)` })), (s) => s[i].front === front);
    for (const img of el.querySelectorAll("img")) {
      const base = front ? 2 : 0;
      run.fx(img, [{ transform: `translateX(${-base * spW}px)` }, { transform: `translateX(${-(base + 2) * spW}px)` }], { duration: p.hot ? 1100 : 760, easing: "steps(2)", iterations: Infinity, delay: -i * 170 });
    }
  }
  for (const el of box.el.querySelectorAll("[data-link]")) {
    const i = +el.dataset.link, front = el.dataset.layer === "front", links = steps.map((s) => handLink(s[i], s[(i + 1) % n]));
    // unwrap the angle, so a link never spins the long way round between two keys
    let prev = null;
    for (const l of links) {
      if (prev != null) while (l.deg - prev > 180) l.deg -= 360;
      if (prev != null) while (l.deg - prev < -180) l.deg += 360;
      prev = l.deg;
    }
    go(el, links.map((l) => ({ transform: `translate(${l.x.toFixed(1)}px,${(l.y - 2).toFixed(1)}px) rotate(${l.deg.toFixed(1)}deg) scaleX(${(l.len / 100).toFixed(3)})` })), (_, k) => links[k].front === front);
  }
  if (since == null) turn.forEach((a) => a.pause());
  return turn;
}
// The dancers walk from the green's edge to their places in the ring (from),
// or from their places off the green (to), each on its own side of the fire.
function ringWalk(run, box, p, way) {
  const half = box.w / 2, speed = p.storm ? 90 : p.hot ? 48 : 62;
  return Promise.all([...box.el.querySelectorAll("[data-dancer]")].map((el) => {
    const x = new DOMMatrixReadOnly(getComputedStyle(el).transform).e + parseFloat(el.style.width) / 2, { to, solid } = stepAside(x, half, p.wind);
    const kf = [[0, 1, 0], [to * solid, 1, solid], [to, 0, 1]].map(([d, opacity, offset]) => ({ transform: `translateX(${Math.round(d)}px)`, opacity, offset }));
    return run.fx(el.querySelector(".sj-walk"), kf, { duration: (Math.abs(to) / speed) * 1000, direction: way === "to" ? "normal" : "reverse", fill: "both" }).finished;
  })).then(() => true, () => !run.dead);
}
// The ring's fire, or its embers, with a glow that never changes.
// v.low: the flames have burned down, not yet to embers.
function fireHtml(S, v, p, cx) {
  const glow = (y, size) => steadyGlowHtml(size, cx, y, { opacity: 0.85 });
  if (v.fire === "embers") return glow(HEARTH - 6, 44) + at(S.embers, cx, HEARTH, 0, { cls: "sj-embers" });
  const k = LOOK[!v.low ? p.fire : p.wind ? "lowWind" : "low"];
  return glow(HEARTH - 12, v.low ? Math.min(p.glow, 56) : p.glow) + at(S.fire, cx, HEARTH, k, { cls: "sj-fire", attrs: `data-from="${k}"` });
}
// Two shapes of the same flames take turns (frame k and k + half the sheet).
function flicker(run, el, sp) {
  const from = +el.dataset.from, x = (f) => ({ transform: `translateX(${-f * sp.w}px)`, easing: "steps(1,end)" });
  run.fx(el.querySelector("img"), [x(from), { ...x(from + sp.n / 2), offset: 0.5 }, x(from)], { duration: 900, iterations: Infinity });
}
// Where things stand on the 24th, all day long: the grey ring where the fire
// was, and on side s of it the herbs, the garden bed or the house.
function layout(w, s) {
  const half = w / 2;
  return { ash: half, bed: half + s * (half - 2 - (w > 170 ? 23 : 13)), door: half + s * (half - 27), tufts: [0, 1, 2].map((k) => half + s * (half - 14 - (k * (half - 50)) / 2)) };
}
// The side of the green with more of the card beside it.
const roomier = (box) => (box.x - box.card.left > box.card.left + box.card.width - box.x - box.w ? -1 : 1);
// What stands on the green in scene data v.
function drawGreen(run, box) {
  const v = box.data.v, p = v.p, D = v.D, S = sprites(), w = box.w, cx = w / 2;
  if (!D.side) D.side = roomier(box);
  const s = D.side, G = layout(w, s);
  let h = v.fire ? grass(w, CY - RY - 8, GROUND - (CY - RY - 8)) : grass(w, GROUND - 17, 20);
  if (v.ash) h += at(S.ash, G.ash, GROUND, 0, { cls: "sj-ash" });
  if (v.ring) h += ringHtml(S, p, cx, w, "back", box.data.since != null);
  if (v.fire) h += fireHtml(S, v, p, cx);
  // the canvas is only over the flames: once they are embers it is gone
  if (p.roof && v.fire === "fire") h += at(S.roof, cx, CY - 1, 0, { cls: "sj-roof" });
  if (v.ring) h += ringHtml(S, p, cx, w, "front", box.data.since != null);
  if (v.burn) {
    // from the foot she lit: on her side (v.from), the flames leaning with the wind
    const flip = v.burn < 3 && v.from < 0, f = burnFrame(v.burn, p.wind ? (flip ? -4 : 4) : 0);
    h += steadyGlowHtml([28, 56, 92][v.burn - 1], v.burn === 1 ? cx - v.from * 20 : cx, GROUND - [10, 18, 28][v.burn - 1], { opacity: 0.85 }) + at(S.burn, cx, GROUND - 3, f, { cls: "sj-burn", flip, attrs: `data-from="${f}" data-burn="${v.burn}"` });
  } else if (v.level) {
    h += at(S.pile, cx, GROUND - 3, v.level - 1, { cls: "sj-pile", attrs: `data-level="${v.level}"` });
    if (p.snow) h += at(S.pileSnow, cx, GROUND - 3, v.level - 1);
  }
  if (v.tarp) h += at(S.tarp, cx, GROUND - 3, 0, { cls: "sj-tarp" });
  for (let i = 0; i < (v.spare || 0); i++) h += at(S.bundle, cx + (i % 2 ? 1 : -1) * 46, GROUND - 1 - 10 * (i >> 1), 0, { cls: "sj-spare" });
  if (v.bed) h += at(w > 170 ? S.bed : S.bedNarrow, G.bed, GROUND - 4, D.ashed, { cls: "sj-bed", flip: s < 0, attrs: `data-ashed="${D.ashed}"` });
  if (v.door) {
    h += at(S.door, G.door, GROUND, 0, { cls: "sj-door" });
    if (D.st.hung) h += at(S.bunch, G.door, GROUND - HUNG, 3, { cls: "sj-hung" });
    if (p.lamps) h += steadyGlowHtml(30, G.door + 17, GROUND - 34, { opacity: 0.8 }) + pos(G.door + 14, GROUND - 37, "", "", "width:6px;height:6px;border-radius:2px;background:#ffd98a;box-shadow:0 0 0 1px #33201f");
  }
  if (v.tufts) G.tufts.forEach((x, i) => {
    const cut = D.cut[i] || 0; // how often it was picked from
    h += at(S.tuft, x, GROUND, cut, { cls: `sj-tuft${cut ? " sj-cut" : ""}`, attrs: `data-cut="${cut}"` });
    const c = p.water === "frost" ? "#ffffff" : "#d6efff";
    for (const [dx, dy] of [[-6, -13], [5, -15], [1, -9]].slice(cut)) h += pos(x + dx, GROUND + dy, "", "sj-dew", `width:3px;height:3px;border-radius:50%;background:${c};box-shadow:0 0 0 1px rgba(60,110,160,.55)`);
  });
  // the picture before, held under the new one while that fades in (growOver)
  const under = box.data.under;
  box.data.under = null;
  box.el.innerHTML = under ? `<div class="sj-under">${under.replace(/class="sj-[^"]*"/g, "")}</div><div class="sj-now">${h}</div>` : h;
  for (const [cls, sp] of [[".sj-fire", S.fire], [".sj-burn", S.burn]]) { const el = box.el.querySelector(cls); if (el) flicker(run, el, sp); }
  box.turn = v.ring ? ringMove(run, box, p, w, box.data.since) : null;
}
const keyOf = (v) => [v.p.scene, v.level, v.burn, v.fire, !!v.low, !!v.tarp, v.p.wet, v.p.snow, v.p.wind, v.p.hot, v.p.lamps, v.p.fog].join();
// The card for the green: of the cards wide enough, the one where it would
// cover least of what is drawn above (#81), the top-most of equals. The
// narrow green (148) where it covers less than half of what the wide one would.
function greenCard(cards, own) {
  const best = (w) => {
    const need = w + 8, fit = cards.filter((c) => c.width >= need && c.el !== own);
    const cost = (c) => Math.min(...[0, 0.25, 0.5, 0.75, 1].map((k) => inkCost(c, c.left + 4 + k * (c.width - need), w, H - SINK)));
    const costs = new Map(fit.map((c) => [c, cost(c)])), least = Math.min(...costs.values());
    const card = pickCard(fit.filter((c) => costs.get(c) <= least * 1.25 + 1), need, { own, room: H - SINK, rnd: () => 0 });
    return card && { card, w, cost: costs.get(card) };
  };
  const wide = best(188), narrow = best(148);
  return wide && !(narrow && narrow.cost < wide.cost / 2) ? wide : narrow;
}
// The pile grows or takes fire: the new picture fades in over the old one,
// which stays whole beneath it, so the wood never goes see-through.
function growOver(run, d, v, ms) {
  const was = firstBox(d);
  if (was && DECOR.state === "shown" && !was.el.querySelector(".sj-under")) d.data.under = was.el.innerHTML;
  d.data.v = v;
  DECOR.redraw(d);
  const el = firstBox(d) && firstBox(d).el, now = el && el.querySelector(".sj-now");
  if (!now) return Promise.resolve(true);
  return run.fx(now, [{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: "ease-in-out" }).finished.then(() => { const u = el.querySelector(".sj-under"); if (u) u.remove(); return !run.dead; }, () => !run.dead);
}
// The ring forms round the fire that is already there: the dancers walk in
// from the green's edges, join hands and begin to turn.
async function ringOn(run, d, v) {
  if (!d || d.dead) return false;
  d.data.since = null;
  d.data.v = v;
  DECOR.redraw(d);
  let box = firstBox(d);
  if (box && box.turn && DECOR.state === "shown") await ringWalk(run, box, v.p, "from");
  if (run.dead || d.dead) return false;
  d.data.since = performance.now();
  box = firstBox(d); // another one after a scroll
  if (!box || !box.turn) return true;
  for (const el of box.el.querySelectorAll(".sj-walk")) el.getAnimations().forEach((a) => a.cancel());
  for (const el of box.el.querySelectorAll(".sj-hands")) { el.style.opacity = 1; run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 250 }); }
  box.turn.forEach((a) => a.play());
  return true;
}
// The ring breaks up: they let go of each other's hands and walk off the
// green, each on its own side; the fire holds still meanwhile.
async function ringOff(run, d) {
  const box = firstBox(d), { p } = d.data.v;
  d.data.v = { ...d.data.v, ring: false }; // drawn anew meanwhile (a scroll): without the ring
  if (box && box.turn && DECOR.state === "shown") {
    box.turn.forEach((a) => a.pause());
    for (const el of box.el.querySelectorAll(".sj-hands")) el.style.opacity = 0;
    await ringWalk(run, box, p, "to");
  }
  if (box) for (const el of box.el.querySelectorAll(".sj-ring")) el.remove();
  return !run.dead && !d.dead;
}
// The decoration on its card, set to scene data v: made once, then a
// cross-fade when the scene changes (never a cut), a redraw otherwise. A
// cross-fade shows the old picture and the new one over each other, so the
// ring is never in one: whatever changes (the scene, the part of the day, the
// date, the weather), the dancers are off the green first, then the pile or
// the fire changes alone, then a ring forms round what burns now.
async function setGreen(run, st, v, ms = 1600) {
  const d = st.green, still = { ...v, ring: false };
  if (d && !d.dead) {
    if (d.fading) await d.fading;
    if (d.data.v.ring) {
      if (v.ring && keyOf(d.data.v) === keyOf(v)) { d.data.v = v; return true; }
      if (!(await ringOff(run, d))) return false;
    }
    let was = d.data.v;
    // flames go down before they are embers
    if (was.fire === "fire" && v.fire === "embers" && !was.low && was.p.fire !== "low") {
      was = { ...was, low: true };
      if (!(await fadeFrame(run, d, was, 1000, "v"))) return false;
    }
    if (was.p.scene === v.p.scene && (was.level || was.burn) && (v.level || v.burn) && (was.level !== v.level || was.burn !== v.burn) && !v.tarp) {
      if (!(await growOver(run, d, still, ms))) return false;
    } else if (keyOf(was) !== keyOf(v)) {
      if (!(await fadeFrame(run, d, still, ms, "v"))) return false;
    } else if (!v.ring) {
      d.data.v = still;
      DECOR.redraw(d);
    }
    return v.ring ? ringOn(run, d, v) : true;
  }
  const own = ownCard(run), cards = DECOR.forDecor(run.owner).filter((c) => c.room >= H - SINK);
  const spot = greenCard(cards, own);
  if (!spot) return true;
  const { card } = spot;
  st.green = run.decorate({
    id: "feu", zone: "centre-top", w: spot.w, h: H, inset: 4, sink: SINK, data: { v: still, el: card.el },
    pick: onCardEl(card.el), grow: fadeIn, leave: fadeOut, draw: (box) => drawGreen(run, box),
  });
  return v.ring ? $(run.sleep(900)).then(() => ringOn(run, st.green, v), () => false) : true;
}
const redraw = (st) => { if (st.green && !st.green.dead) DECOR.redraw(st.green); };
const boxOf = (st) => firstBox(st.green);

// ---- the villagers on the card
const NAMES_OF = { me: { name: "villager" }, other: { name: "neighbour" } };
// Each actor: its own look for the weather (hood, snow, shades), lantern, breath.
function villager(X, id) {
  const { C, S, run, look, p } = X;
  const a = C.actor(S[id], (id === "me" ? NAMES_OF.me : NAMES_OF.other).name, {
    speed: 58 * (p.storm ? 1.5 : p.hot ? 0.8 : 1), cycle: p.storm ? 340 : 480,
    dress: (el) => {
      LOOKS.dress(run, el, { ...look, acc: p.wet ? null : look.acc, slip: false }, { strips: { snow: S.snow, shades: S.shades }, glow: 56, mouth: [6, 10] });
      if (p.wet) run.wear(el, S.hood, null, null, "hood");
    },
  });
  a.id = id;
  return a;
}
const hand = (a, sp, x, y, look = "held", f = 0) => wearFrame(a.el, sp, x, y, look, f);
const HELD = [18, 8]; // where the bunch is held (px in the figure's box, as below)
const RAISED = 0, HUNG = 16; // its top with the hand up, and its foot above the ground there: where it hangs at the door
const hold = async (X, a, f, ms, d = a.d) => { X.C.pose(a, f, d); return $(X.C.wait(ms)); };
const holdAll = async (X, list, ms) => { list.forEach(([a, f, d]) => X.C.pose(a, f, d)); return $(X.C.wait(ms)); };
const walkTo = (X, a, x, speed) => $(X.C.walk(a, X.L, onLeg(X.L, x), speed || a.speed));
const enter = async (X, a, x, d, y = X.L.y) => routeStepIn(X, a, onLeg(X.L, x), d, 500, y, F.stand);
const goOff = (X, a, d) => routeStepOut({ C: X.C, L: X.L }, a, d, 20);
// A walk that also goes up or down the green (to the fire's own line and back).
async function cross(X, a, x, y, speed = a.speed) {
  const { C } = X, x0 = a.x, y0 = a.y, d = Math.sign(x - x0) || a.d;
  C.pose(a, -1, d);
  a.x = x; a.y = y;
  await $(C.move(a.el, [C.at(a, x0, y0), C.at(a, x, y)], (Math.hypot(x - x0, y - y0) / speed) * 1000));
  C.pose(a, F.stand, d);
}
// How far the card reaches from the middle of the scene (o) towards d.
const roomOn = (X, d, o = X.cx) => (d > 0 ? X.L.x1 - o : o - X.L.x0);
// Watchers on side d of the pile, facing it: as many of the places (px from
// the middle) as the card has room for. The first always finds one.
async function watchers(X, ids, d, places) {
  const list = ids.filter((_, i) => !i || places[i] <= roomOn(X, d)).map((id) => villager(X, id));
  await Promise.all(list.map((a, i) => enter(X, a, X.cx + d * places[i], -d)));
  return list;
}
// A bundle in the arms (the carry pose).
function load(a, S) { a.load = hand(a, S.bundle, 10, 17, "bundle"); a.carry = F.carry; }
const unload = (a) => { if (a.load) a.load.remove(); a.load = null; a.carry = null; };
const stale = (X) => X.run.ctx() && key(X.run.ctx()) !== X.key;
const key = (ctx) => [ctx.part, ctx.dayIndex, ctx.phase, ctx.rising, ctx.condition, ctx.band].join();

// ---- the scenes (each: what the green shows, and what the villagers do)
const dataOf = (X, extra) => ({ p: X.p, D: X.D, level: 0, spare: 0, burn: 0, fire: null, ring: false, ...extra });
const pile = (X) => ({ level: X.D.level, spare: X.D.spare });
const show = (X, extra, ms) => setGreen(X.run, X.st, dataOf(X, extra), ms);
// The green as each scene starts, from what the date has seen.
const OPENING = {
  gather: pile, watch: pile, stands: pile, crown: pile,
  light: (X) => (X.D.st.lit ? { burn: 3 } : { level: CROWNED, tarp: !!(X.p.cover && X.D.st.covered) }),
  dance: (X) => (X.D.st.low ? { fire: "embers" } : { fire: "fire", ring: true }),
  embers: () => ({ fire: "embers" }),
  herbs: () => ({ ash: true, tufts: true }), ashes: () => ({ ash: true, bed: true }), door: () => ({ ash: true, door: true }),
};
// A bundle tossed up onto the pile, which is the bigger for it.
async function toss(X, a, level) {
  const { C, S, D } = X, from = { x: a.x + a.d * 8, y: a.y - 30 };
  C.pose(a, F.up, a.d);
  unload(a);
  await $(C.toss(S.bundle, 0, from, { x: X.cx, y: X.L.y - 3 - 2 * PILE_ROWS[D.level - 1] }, 22, 800));
  D.level = Math.max(D.level, level);
  show(X, pile(X), 700);
  return hold(X, a, F.stand, 500);
}
const SCENES = {
  // 22 June: neighbours bring their bundles one by one, from both sides, each
  // gone before the next comes on that side. A bundle goes on the pile until
  // it is as high as this part of the day has it, then beside it (four at the
  // most); after that they come and look, with empty hands.
  async gather(X) {
    const { D, p, C } = X, [, cap] = p.pile, d0 = X.side;
    const bring = async (id, d) => {
      const a = villager(X, id), up = D.level < cap, down = !up && D.spare < 4;
      if (up || down) load(a, X.S);
      await enter(X, a, X.cx - d * 110, d);
      if (up) {
        await walkTo(X, a, X.cx - d * 50);
        await toss(X, a, D.level + 1);
      } else if (down) {
        // laid at the foot by hand, on the side it is drawn
        await walkTo(X, a, X.cx - d * 64);
        await hold(X, a, F.crouch, 700, d);
        unload(a);
        D.spare++;
        await show(X, pile(X), 300);
      } else {
        await walkTo(X, a, X.cx - d * 50);
        await hold(X, a, F.reach, 1200, d);
      }
      await walkTo(X, a, X.cx - d * 72);
      await hold(X, a, F.stand, 1800, d);
      await goOff(X, a, -d);
    };
    // the spare bundles lie left, right, left, right
    const left = D.spare % 2 ? -1 : 1, d = D.level >= cap && D.spare < 4 ? left : d0;
    const other = (async () => { await $(C.wait(3000)); if (!stale(X)) await bring("p3", -d); })();
    await Promise.all([bring("me", d), other]);
    if (!stale(X)) await bring("p2", d);
  },
  // The evening and the small hours of the 22nd: she looks the pile over.
  async watch(X) {
    const d = X.side, a = villager(X, "me");
    if (X.p.lamps) hand(a, X.S.lantern, 19, 22, "lantern");
    await enter(X, a, X.cx - d * 84, d);
    await walkTo(X, a, X.cx - d * 48);
    await hold(X, a, F.reach, 2600, d);
    await walkTo(X, a, X.cx - d * 64);
    await hold(X, a, F.stand, 3500, d);
    await goOff(X, a, -d);
  },
  // The small hours of the 23rd: the pile stands ready; she goes by with her lantern.
  async stands(X) {
    const d = X.side, a = villager(X, "me");
    if (X.p.lamps) hand(a, X.S.lantern, 19, 22, "lantern");
    await enter(X, a, X.cx - d * 90, d);
    await walkTo(X, a, X.cx - d * 48, 34);
    await hold(X, a, F.stand, 4000, d);
    await walkTo(X, a, X.cx + d * 70, 34);
    await goOff(X, a, d);
  },
  // 23 June by day: the last bundle goes on top; later they only come and look.
  async crown(X) {
    const d = X.side, first = !X.D.st.crowned, a = villager(X, "me");
    const two = await watchers(X, ["him", "p4"], d, [54, 82]);
    if (first) load(a, X.S);
    await enter(X, a, X.cx - d * 92, d);
    await walkTo(X, a, X.cx - d * 50);
    if (first) {
      await toss(X, a, CROWNED);
      diaryMark(X.D, "crowned");
      await holdAll(X, [[a, F.up, d], ...two.map((b) => [b, F.up, -d])], 1800);
    } else await hold(X, a, F.reach, 1500, d);
    await holdAll(X, [[a, F.stand, d], ...two.map((b) => [b, F.stand, -d])], 3000);
    await Promise.all([goOff(X, a, -d), ...two.map((b) => goOff(X, b, d))]);
  },
  // 23 June at dusk: she holds a burning spill to the foot of the pile; a
  // small flame there, then along the foot, then all over the wood.
  async light(X) {
    const d = X.side, a = villager(X, "me"), two = await watchers(X, ["him", "p6"], d, [62, 88]);
    const all = (f, ms) => holdAll(X, [[a, f, d], ...two.map((b) => [b, f, -d])], ms);
    await enter(X, a, X.cx - d * 90, d);
    if (X.p.cover && !X.D.st.lit) { // the rain: the pile goes under canvas; it is lit late
      if (!X.D.st.covered) {
        await walkTo(X, a, X.cx - d * 52);
        await hold(X, a, F.reach, 900, d);
        diaryMark(X.D, "covered");
        await show(X, { level: CROWNED, tarp: true });
      }
      await walkTo(X, a, X.cx - d * 62);
      await all(F.stand, 6000);
    } else if (!X.D.st.lit) {
      await walkTo(X, a, X.cx - d * 56);
      X.C.pose(a, F.crouch, d);
      const spill = hand(a, X.S.spill, 24, 24, "spill");
      await $(X.C.wait(1300));
      diaryMark(X.D, "lit");
      await $(show(X, { burn: 1, from: d }, 900));
      await $(X.C.wait(700));
      spill.remove();
      await walkTo(X, a, X.cx - d * 70);
      X.C.pose(a, F.stand, d);
      await $(show(X, { burn: 2, from: d }));
      await $(show(X, { burn: 3 }));
      await all(F.up, 2200);
      await all(F.stand, 2500);
    } else {
      await walkTo(X, a, X.cx - d * 68);
      await all(F.stand, 6000);
    }
    await Promise.all([goOff(X, a, -d), ...two.map((b) => goOff(X, b, d))]);
  },
  // 23 June in the evening: the ring round the fire; it burns down and two of
  // them jump the embers. When the date has seen that, a neighbour lays a
  // bundle on the embers first, and the ring goes round the new flames.
  async dance(X) {
    const { run, st, p, S, D } = X;
    if (D.st.low) {
      await feed(X);
      diaryMark(D, "low", false);
      await $(show(X, { fire: "fire", ring: true }));
    }
    for (let t = 0; t < 24; t++) { // about 12 s of dancing, singing
      if (stale(X)) return;
      await $(run.sleep(500));
      const box = boxOf(st);
      if (!box) continue;
      if (t % 5 === 1 && !p.wet) rise(run, box.el, S.note, box.w / 2 + (t % 2 ? 62 : -62), 34, { up: 14, dx: 8, ms: 1800 });
      if (p.cold && t % 6 === 3) puff(run, X.cx + (t % 4 ? 56 : -56), box.y + CY - 30, { n: 2, spread: 6, colour: "#eef3fb", parent: st.green.g });
    }
    diaryMark(D, "low");
    await $(show(X, { fire: "embers" }));
    await jumpPair(X);
  },
  // The small hours of the 24th: what is left of the fire; one more jump, then they stand by.
  async embers(X) {
    if (!X.D.st.jumped) return jumpPair(X);
    const d = X.side, me = villager(X, "me"), him = villager(X, "him");
    const x = Math.min(roomOn(X, -d, X.cx), 84);
    await Promise.all([enter(X, him, X.cx - d * x, d), enter(X, me, X.cx - d * (x - LEAP.gap), d)]);
    await holdAll(X, [[me, F.pair.lead, d], [him, F.pair.led, d]], 7000);
    return Promise.all([goOff(X, him, -d), goOff(X, me, -d)]);
  },
  // 24 June at dawn: herbs picked in the dew, a few stems from each tuft, then
  // tied in a bunch. Two neighbours come for theirs after her; when nothing
  // is left to pick, one after another passes by with the bunch they have.
  async herbs(X) {
    const { D, S, C } = X, s = D.side, d = -s, G = layout(X.w, s), at0 = X.cx - X.w / 2, left = [0, 1, 2].every((i) => (D.cut[i] || 0) < 3);
    const a = villager(X, ["me", "p4", "p6"][D.pass++ % 3]);
    await enter(X, a, at0 + G.tufts[0] + s * 40, d);
    a.carry = F.carry;
    let bunch = null;
    if (!left) {
      bunch = hand(a, S.bunch, ...HELD, "bunch", 3);
      await walkTo(X, a, at0 + G.tufts[1]);
      bunch.style.top = `${RAISED}px`;
      await hold(X, a, F.hang, 1800, d);
      bunch.style.top = `${HELD[1]}px`;
      await hold(X, a, F.hold, 3500, d);
      await walkTo(X, a, at0 + G.tufts[0] + s * 30);
      return goOff(X, a, s);
    }
    for (let i = 0; i < 3; i++) {
      if (stale(X)) return;
      const x = at0 + G.tufts[i];
      await walkTo(X, a, x + s * 16);
      if (bunch) bunch.style.top = `${HELD[1] + 6}px`;
      await hold(X, a, F.crouch, 900, d);
      puff(X.run, x, X.L.y - 10, { n: 3, spread: 10, colour: X.p.water === "frost" ? "#ffffff" : "#cfe6ff" });
      D.cut[i] = (D.cut[i] || 0) + 1;
      redraw(X.st);
      if (bunch) { setFrame(bunch, S.bunch, i); bunch.style.top = `${HELD[1]}px`; } else bunch = hand(a, S.bunch, ...HELD, "bunch", 0);
      await hold(X, a, F.hold, 500, d);
    }
    await hold(X, a, F.hold, 700, d);
    nod(X.run, a);
    setFrame(bunch, S.bunch, 3); // tied
    await $(C.wait(1200));
    bunch.style.top = `${RAISED}px`;
    await hold(X, a, F.hang, 1800, d);
    bunch.style.top = `${HELD[1]}px`;
    await hold(X, a, F.hold, 900, d);
    await walkTo(X, a, at0 + G.tufts[0] + s * 30);
    await goOff(X, a, s);
  },
  // 24 June in the morning: cold ash gathered from the ring, then thrown over
  // the garden handful by handful, each farther than the last. She stands
  // between the ring and the bed, on neither.
  async ashes(X) {
    const { D, S, C } = X, s = D.side, a = villager(X, "me"), half = X.w / 2, bed = X.w > 170 ? 46 : 26;
    await enter(X, a, X.cx + s * (half + 14), -s);
    await walkTo(X, a, X.cx + s * STAND_AT);
    await hold(X, a, F.crouch, 900, -s);
    puff(X.run, X.cx + s * 14, X.L.y - 6, { n: 4, spread: 12, colour: "#b9b4ab" });
    await hold(X, a, F.crouch, 700, -s);
    const bowl = hand(a, S.bowl, 19, 14, "ash");
    a.carry = F.carry;
    for (let i = 0; i < 3; i++) {
      await hold(X, a, F.hold, 500, s);
      C.pose(a, F.reach, s);
      setFrame(bowl, S.bowl, i + 1);
      const near = half - 2 - bed + (i * bed) / 3, from = { x: a.x + s * 14, y: a.y - 20 };
      const falls = [0, 1, 2, 3, 4, 5, 6].map((k) => C.toss(S.pinch, 0, from, { x: X.cx + s * (near + 2 + (k * bed) / 24), y: X.L.y - 6 - (k % 3) * 3 }, 12 + (k % 3) * 4 + i * 4, 650 + k * 70));
      await Promise.all(falls.map((f) => $(f)));
      if (D.ashed <= i) { D.ashed = i + 1; redraw(X.st); }
    }
    await hold(X, a, F.hold, 2000, s);
    a.carry = null;
    bowl.style.top = "20px";
    await walkTo(X, a, X.cx + s * (half + 14));
    await goOff(X, a, s);
  },
  // Later on the 24th: she reaches up and hangs the bunch at the door; the
  // grey ring stays. Once it hangs she comes to set it straight.
  async door(X) {
    const { D, S } = X, s = D.side, x = X.cx - X.w / 2 + layout(X.w, s).door, a = villager(X, "me");
    const bunch = D.st.hung ? null : hand(a, S.bunch, ...HELD, "bunch", 3);
    if (bunch) a.carry = F.carry;
    await enter(X, a, x + s * 60, -s);
    await walkTo(X, a, x - s * 13);
    if (bunch) {
      await hold(X, a, F.hold, 500, s);
      bunch.style.top = `${RAISED}px`;
      await hold(X, a, F.hang, 1200, s);
      bunch.remove();
      a.carry = null;
      diaryMark(D, "hung");
      redraw(X.st);
    }
    await hold(X, a, F.hang, 1200, s);
    await hold(X, a, F.stand, 6000, s);
    await walkTo(X, a, x + s * 50);
    await goOff(X, a, s);
  },
};
// Where she scatters the ash from, px from the middle: between the ring and the bed.
const STAND_AT = 32;
// The jump, px from the middle of the embers: the one behind lands and the
// one in front takes off at a, clear of them; gap: between the two, their
// inner hands joined; lift: at the highest. The feet leave the ground
// steeply, so they are above the embers before they are over them.
const LEAP = { a: 44, gap: 26, lift: 36, ms: 1000, n: 16 };
const leapPath = (x0, d) => Array.from({ length: LEAP.n + 1 }, (_, i) => {
  const t = i / LEAP.n;
  return { x: x0 + d * t * (2 * LEAP.a + LEAP.gap), up: LEAP.lift * (1 - Math.abs(2 * t - 1) ** 3) };
});
// She and her partner take a run up the green, hand in hand, and clear the
// embers well above them, from the side with more room for the run; a
// neighbour or two watch from beyond, where there is room for them.
async function jumpPair(X) {
  const { C, L, p } = X, d = roomOn(X, -1, X.cx) >= roomOn(X, 1, X.cx) ? 1 : -1, y = L.y - UP;
  const look = [["p4", 88], ["p6", 114]].filter(([, x]) => x <= roomOn(X, d, X.cx)).map(([id, x]) => ({ a: villager(X, id), x }));
  await Promise.all(look.map((w) => enter(X, w.a, X.cx + d * w.x, -d)));
  const back = Math.min(140, roomOn(X, -d, X.cx)), two = [["me", "lead", 0], ["him", "led", LEAP.gap]].map(([id, how, k]) => ({ a: villager(X, id), how, k }));
  const pose = (what, dir = d) => two.forEach((q) => C.pose(q.a, F[what][q.how], dir));
  await Promise.all(two.map((q) => enter(X, q.a, X.cx - d * (back - LEAP.gap + q.k), d)));
  pose("pair");
  await $(C.wait(900));
  if (stale(X)) return;
  two.forEach((q) => { q.a.carry = F.run[q.how]; });
  await Promise.all(two.map((q) => cross(X, q.a, X.cx - d * (LEAP.a + q.k), y, p.storm ? 140 : 110)));
  pose("leap");
  if (p.scene === "embers") diaryMark(X.D, "jumped");
  await Promise.all(two.map((q) => {
    const path = leapPath(q.a.x, d);
    q.a.x = path[LEAP.n].x;
    return $(C.move(q.a.el, path.map((k) => C.at(q.a, k.x, y - k.up)), LEAP.ms));
  }));
  two.forEach((q) => { q.a.carry = null; C.land(q.a, null); });
  pose("pair");
  look.forEach((w) => C.pose(w.a, F.up, -d));
  await $(C.wait(1400));
  look.forEach((w) => C.pose(w.a, F.stand, -d));
  await $(C.wait(2600));
  await Promise.all(look.map((w) => goOff(X, w.a, d)));
  await Promise.all(two.map((q) => goOff(X, q.a, d)));
}
// The embers of the evening get a new bundle, tossed from beside them; the
// flames come up again and the neighbour is gone before the ring forms.
async function feed(X) {
  const { C, S, L } = X, d = roomOn(X, -1, X.cx) >= roomOn(X, 1, X.cx) ? 1 : -1, y = L.y - UP, a = villager(X, "p5");
  load(a, S);
  await enter(X, a, X.cx - d * 110, d);
  await cross(X, a, X.cx - d * 54, y);
  await hold(X, a, F.hold, 500, d);
  C.pose(a, F.reach, d);
  unload(a);
  await $(C.toss(S.bundle, 0, { x: a.x + d * 24, y: a.y - 14 }, { x: X.cx, y: y - 2 }, 12, 600));
  await $(show(X, { fire: "fire" }));
  await hold(X, a, F.stand, 800, d);
  await cross(X, a, onLeg(L, X.cx - d * 90), L.y);
  await goOff(X, a, -d);
}
// Without a card for the green: she strolls along the bottom of the screen
// with what the day calls for.
async function stroll(run, p, side) {
  const S = sprites(), look = LOOKS.of(run.ctx());
  await castPass(run, { side, legs: null }, async (C) => {
    const a = villager({ C, S, run, look, p }, "me");
    if (p.scene === "gather" || p.scene === "crown") load(a, S);
    else if (p.scene === "herbs" || p.scene === "door") { hand(a, S.bunch, ...HELD, "bunch", 3); a.carry = F.carry; }
    await $(C.stroll(a, side, Math.min(16000, ((innerWidth + 2 * a.w) / 55) * 1000)));
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.sjf || (run.sjf = { seq: 0, dir: Math.random() < 0.5 ? 1 : -1 });
  const p = plan(ctx), side = (st.seq++ % 2 ? -1 : 1) * st.dir;
  if (!(await run.settle(1500))) return;
  // what this date has seen: the pile's level and the bundles at its foot,
  // the herbs cut, the ash on the garden, the side things stand on; and the
  // marks: crowned, covered, lit, low (the evening's fire burned down),
  // jumped (after midnight), hung
  const D = diaryOf(run, `sjf-${ctx.part}-${ctx.dayIndex}`, { level: 0, spare: 0, cut: [], ashed: 0, side: 0, pass: 0 });
  D.level = Math.max(D.level, p.pile[0]);
  const X0 = { run, S, p, st, D };
  await setGreen(run, st, dataOf(X0, OPENING[p.scene](X0)));
  const box = boxOf(st);
  if (!box) { await stroll(run, p, side); await run.sleep(1000); return; }
  const card = box.card, y = card.top - (card.cap ? 2 : 0);
  const L = { c: card, x0: card.left + 8, x1: card.left + card.width - 8, y };
  const X = { ...X0, side, look: LOOKS.of(ctx), key: key(ctx), w: box.w, cx: box.x + box.w / 2 };
  await castPass(run, { side, legs: [L], stand: F.stand }, async (C, legs) => SCENES[p.scene]({ ...X, C, L: legs[0] }));
  await run.sleep(1200);
}

defineSeason({
  id: "saint-jean-fr",
  name: "Feux de la Saint-Jean",
  since: "0.3.4",
  aka: ["la Saint-Jean", "feu de la Saint-Jean"],
  cultures: ["france"],
  date: DATE.fixed(6, 23, 6, 24),
  region: "nationwide",
  // the wood is brought the day before; nothing after the 24th
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    decor: { name: "the bonfire and the ring of dancers", id: "feu", min: 1 },
  },
  internals: { ART, CAST, FIRE, BURN, PILE, LOOK, F, sprites, sceneOf, plan, pileAt, ringSpot, handLink, HANDS, ringRx, dancersOf, stepAside, EDGE, layout, STAND_AT, LEAP, leapPath, RY, CY, HEARTH, UP, H, GROUND },
});
} // end of the show's own code
}

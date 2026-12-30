// Skyfolk 0.3.5, show file "georgiritt-de": built from src/seasons/georgiritt-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "georgiritt-de";
export const helpers = ["church","diary","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, blank, blankCost, blankFirst, breath, breather, byTop, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, fadeIn, fadeOut, firstBox, follow, frameEl, frameHtml, grid, hl, inkCost, lampsLit, lazyArt, line, out, plainCross, propLive, propSet, puff, px, quietX, shadesAt, shadesOn, snowTop, spotNeed, steadyGlowHtml, sway, tint, westernEaster, windOf } = K;
{ // the show's own code
// georgiritt-de: Georgiritt, Traunstein's ride on Easter Monday (no lead-up or afterglow; a horse asleep in the small hours, two grooms plait and flower two horses at dawn, a led horse, riders and a team with a wagon climb past the little church on its hill in the morning, six dancers step through the sword dance in the afternoon, horses led home at dusk, one last horse with a lantern at night)
//
// One day, told by the sun (the cell of the day):
//   small hours  one horse stands asleep, its mane loose.
//   dawn         two horses are led in; two grooms plait the manes section by
//                section, set five flowers into each from the basket, plait
//                the tails; the pair is led off (the next sequence leads in
//                the next pair).
//   morning      up the path to the church, where a priest stands still at the
//                door: a man leading a horse, two riders, a team and a plain
//                wagon with three passengers.
//   afternoon    six dancers walk in joined hilt to point, close the ring,
//                turn once round, step in and back together, open and go.
//   dusk         two horses are led home; a man pats a neck.
//   night        the last horse is led home with a lantern, then the church
//                stands alone.
// Saint George is not drawn; the blessing is not acted; the swords stay low.

// ---- art
const GG_PAL = {
  ...PAL,
  J: "#30333c", H: "#25242a", t: "#4b4843", // the plain dark jacket, hat, trousers
  G: "#68704a", i: "#8a6238", // a groom's work jacket and hat
  q: "#d8b36c", // the braid's light strand
  U: "#f4f1e8", R: "#a0472f", K: "#38313a", C: "#4b4a52", // church walls, roof, openings, the cross
  F: "#6f9a48", f: "#5b8540", P: "#cdae7c", // the hill and its path
  Q: "#b9ac98", T: "#968b7b", // paving
  w: "#f2a92e", // a lit window
  p: "#c6d3e2", // the path under snow
  M: "#a9b0ba", // a sword's blade
  S: "#c8c0b0", // stone of the arcade
  N: "#40614c", E: "#2c4436", // a blanket
  Y: "#fff0a8",
};
const A = (frames, o = {}) => ({ frames, pal: GG_PAL, ...o });
const strip = (frames) => A(frames, { ring: false });
const copy = (rows) => rows.map((r) => [...r]);

// A person (12 × 18, facing right). Frames: 0–3 walk, 4 stand, 5 at work
// (the front arm is a picture of its own), 6 bent forward, 7 wiping the brow,
// 8–9 walking with the hands out at the hips (a dancer), 10 standing so,
// 11 the right hand out and the left arm reaching (a picture of its own).
const HEAD = ["....HHHH....", "...HHHHHH...", "..HHHHHHHH..", "....ssks....", "....ssss....", ".....ss....."];
const BODY = ["...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJs..", "...JJJJJJ...", "...JJJJJJ..."];
const BODY_WORK = ["...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJ...", "..JJJJJJJ...", "..sJJJJJJ...", "...JJJJJJ...", "...JJJJJJ..."];
const BODY_BROW = ["...JJJJJJJJ.", "..JJJJJJ.JJ.", "..JJJJJJJJ..", "..JJJJJJ....", "..sJJJJJ....", "...JJJJJJ...", "...JJJJJJ..."];
const BODY_BARE = ["...JJJJJJ...", "..JJJJJJJJ..", "...JJJJJJ...", "...JJJJJJ...", "...JJJJJJ...", "...JJJJJJ...", "...JJJJJJ..."]; // no arms: the dancers' are drawn apart, to their swords
const LEGS_STEP = ["...tt..tt...", "..tt....tt..", "..tt....tt..", ".tt......tt.", ".kk......kk."];
const LEGS_PASS = ["...tt..tt...", "...tt..tt...", "...tt..tt...", "...tt..tt...", "..kkk..kkk.."];
const whole = (body, legs) => [...HEAD, ...body, ...legs];
const BROW = (() => { const g = copy(whole(BODY_BROW, LEGS_PASS)); px(g, 9, 3, "s"); px(g, 10, 3, "s"); px(g, 10, 4, "J"); px(g, 10, 5, "J"); return out(g); })();
const BENT = (() => {
  const g = grid(12, 18), put = (rows, x, y) => rows.forEach((r, j) => [...r].forEach((c, k) => c !== "." && px(g, x + k, y + j, c)));
  put(LEGS_PASS, -1, 13); put(BODY_WORK.slice(3), 0, 11); put(BODY_WORK.slice(0, 3), 1, 8); put(HEAD, 2, 3);
  return out(g);
})();
const PERSON = [
  whole(BODY, LEGS_STEP), whole(BODY, LEGS_PASS), whole(BODY, LEGS_STEP), whole(BODY, LEGS_PASS), whole(BODY, LEGS_PASS),
  whole(BODY_WORK, LEGS_PASS), BENT, BROW, whole(BODY_BARE, LEGS_STEP), whole(BODY_BARE, LEGS_PASS),
];
const FR = { stand: 4, work: 5, bent: 6, brow: 7, bare: 8 };
// Walking with a hand at the hat (wind).
const HELD = PERSON.map((f, i) => (i > 4 ? f : (() => { const g = copy(f); px(g, 9, 2, "s"); px(g, 9, 3, "J"); px(g, 9, 4, "J"); px(g, 9, 5, "J"); px(g, 8, 6, "J"); px(g, 9, 10, "J"); return out(g); })()));
const groomed = (frames) => frames.map((f) => tint([f], { J: "G", H: "i" }, true)[0]);
const GROOM = groomed(PERSON);

// The horse (22 × 24, facing right; the top 6 rows are the rider's). X its
// coat, m mane and tail. Frames: 0–3 walk (1 and 3 stand), 4 asleep (head
// low, a hind hoof tipped), 5 head down to the basket.
const HG = { w: 22, h: 24, dy: 6 };
const UP_BODY = [
  ".................X.X..",
  "................XXXX..",
  "...............XXXXXX.",
  "..............XXXXXkX.",
  ".............XXXXXXXXX",
  "............XXXXXX.XXa",
  "...........XXXXXX.....",
  "...XXXXXXXXXXXXXX.....",
  "...XXXXXXXXXXXXXX.....",
  "...XXXXXXXXXXXXXX.....",
  "...XXXXXXXXXXXXX......",
  "....XXXXXXXXXXXX......",
  "....XXX......XXX......",
];
const LEGS = {
  stand: ["....XX.X.....XX.X.....", "....XX.X.....XX.X.....", "....XX.X.....XX.X.....", "....XX.X.....XX.X.....", "....kk.k.....kk.k....."],
  a: ["....XX.X.....XX.X.....", "...XX..X....XX..X.....", "...X....X...X....X....", "..XX....X..XX....X....", "..kk....kk.kk....kk..."],
  b: ["....XX.X.....XX.X.....", ".....XXX......XXX.....", ".....XX........XX.....", ".....XXX......XXX.....", ".....kkk......kkk....."],
  doze: ["....XX.X.....XX.X.....", "....XX.X.....XX.X.....", "...XX..X.....XX.X.....", "...Xk..X.....XX.X.....", "....k..k.....kk.k....."],
};
const BACK = UP_BODY.slice(7);
const headRows = (y, x0 = 11) => ({ y, x0 });
const DOZE_BODY = (() => {
  const g = grid(22, 13);
  BACK.forEach((r, j) => [...r].forEach((c, k) => c !== "." && px(g, k, 7 + j, c)));
  // the neck forward and the head hanging lower, the eye shut
  UP_BODY.slice(0, 7).forEach((r, j) => [...r].forEach((c, k) => c !== "." && px(g, k, j + 4, c === "k" ? "a" : c)));
  return out(g);
})();
const LOW_BODY = [
  "......................",
  "......................",
  "......................",
  "......................",
  "......................",
  "......................",
  "......................",
  "...XXXXXXXXXXXXX......",
  "...XXXXXXXXXXXXXXX....",
  "...XXXXXXXXXXXXXXXXX..",
  "...XXXXXXXXXXXXX.XXX..",
  "....XXXXXXXXXXXX..XXXX",
  "....XXX......XXX..XkXX",
];
const LOW_LEGS = ["....XX.X.....XX.X..XXX", "....XX.X.....XX.X..XXa", ...LEGS.stand.slice(2)];
const horseFrame = (body, legs) => out(copy([...blank(22, HG.dy), ...body, ...legs]));
const HORSE = [
  horseFrame(UP_BODY, LEGS.a), horseFrame(UP_BODY, LEGS.stand), horseFrame(UP_BODY, LEGS.b), horseFrame(UP_BODY, LEGS.stand),
  horseFrame(DOZE_BODY, LEGS.doze), horseFrame(LOW_BODY, LOW_LEGS),
];
const HF = { stand: 1, doze: 4, low: 5 };
// The crest of the neck per frame, four sections from the ears down.
const CREST = [[[16, 1], [15, 1], [15, 2]], [[14, 2], [14, 3]], [[13, 3], [13, 4], [12, 4]], [[12, 5], [11, 5], [11, 6]]];
const crestOf = (f) => CREST.map((s) => s.map(([x, y]) => (f === HF.doze ? [x, y + 4] : f === HF.low ? [x + 3 + Math.round((y - 1) / 3), Math.round(7 + (y - 1) * 0.6)] : [x, y])));
// Where the five flowers sit along the braid (art cells of the standing horse).
const FLOWERS = [[16, 1, "r"], [15, 2, "n"], [13, 3, "y"], [12, 4, "r"], [11, 5, "n"]];
// An overlay on the horse's outlined grid (one pixel more each side), one
// frame per horse frame: draw(P, f) with P(x, y, ch) in the horse's cells
// (y counted from its own top row).
const over = (draw) => HORSE.map((_, f) => { const g = grid(HG.w + 2, HG.h + 2); draw((x, y, ch) => px(g, x + 1, y + HG.dy + 1, ch), f); return out(g); });
// the loose mane: shaggy, hanging off the crest; blow: swept back by wind
const looseMane = (from, blow) => over((P, f) => crestOf(f).forEach((sec, s) => { if (s < from) return; sec.forEach(([x, y], k) => { P(x, y, "m"); P(x - 1, y, "m"); if ((k + s) % 2 === 0) P(x - 2, y + (blow ? -1 : 1), "m"); if (blow && k === 0) P(x - 3, y - 1, "m"); if (!blow && k === 1) P(x - 1, y + 2, "m"); }); }));
const braid = (n) => over((P, f) => crestOf(f).forEach((sec, s) => { if (s >= n) return; sec.forEach(([x, y]) => { P(x, y, (x + y) % 2 ? "q" : "m"); P(x - 1, y, (x + y) % 2 ? "m" : "q"); }); }));
const flowers = (n) => over((P, f) => { const c = crestOf(f).flat(); FLOWERS.slice(0, n).forEach(([x, y, ch]) => { const i = CREST.flat().findIndex((p) => p[0] === x && p[1] === y); P(c[i][0], c[i][1], ch); }); });
const tail = (kind) => over((P) => {
  if (kind === "plait") { for (let y = 7; y <= 15; y++) P(2 - (y > 8 ? 1 : 0), y, y % 2 ? "q" : "m"); P(3, 7, "m"); P(1, 16, "m"); P(0, 16, "m"); return; }
  for (let y = 7; y <= 17; y++) { P(2, y, "m"); if (y > 8) P(1, y, "m"); if (y > 10 && (kind !== "half" || y > 13)) { P(0, y, "m"); if (y % 2) P(3, y, "m"); } if (kind === "half" && y <= 12) P(2, y, y % 2 ? "q" : "m"); }
  P(3, 7, "m");
});
const BLANKET = over((P) => { for (let y = 7; y <= 11; y++) for (let x = 6; x <= 13; x++) P(x, y, y === 11 || x === 6 || x === 13 ? "E" : "N"); });
const SNOW = over((P, f) => { for (let x = 3; x <= 13; x++) P(x, 7, "n"); if (f < 4) { P(17, 0, "n"); P(19, 0, "n"); } });
// A rider seated, his leg down the near side; held: a hand at his hat.
const rider = (held) => over((P) => {
  const at = (x, y, ch) => P(x, y - HG.dy, ch);
  [".HHHH.", "HHHHHH", "..ssk.", "..sss."].forEach((r, j) => [...r].forEach((c, k) => c !== "." && at(6 + k, 1 + j, c)));
  for (let y = 5; y <= 12; y++) for (let x = 7; x <= 11; x++) at(x, y, "J");
  for (const [x, y] of held ? [[12, 6], [13, 5], [13, 4], [12, 3]] : [[12, 8], [13, 9], [14, 10]]) at(x, y, "J");
  if (held) at(11, 3, "s"); else at(15, 10, "s");
  for (const [x, y] of [[10, 13], [11, 13], [11, 14], [11, 15], [12, 16], [12, 17]]) at(x, y, "t");
  for (const [x, y] of [[11, 18], [12, 18], [13, 18]]) at(x, y, "k");
});
// the same with snow on the rider's hat
const RIDER_SNOW = SNOW.map((f, n) => { const g = copy(f); for (let x = 7; x <= 10; x++) px(g, x + 1, 2, "n"); return g; });
const COATS = [
  { X: "#8a4b2a", m: "#221a17" }, // bay
  { X: "#b56f33", m: "#6b3612" }, // chestnut
  { X: "#4d3c36", m: "#17110f", q: "#c99a63" }, // black-brown
  { X: "#cbc6bc", m: "#6f6a66", q: "#f1ece0" }, // grey
];
const coatArt = (c, i) => [[`horse${i}`, A(HORSE, { pal: { ...GG_PAL, ...c } })], [`loose${i}`, A(looseMane(0, false), { pal: { ...GG_PAL, ...c }, ring: false })],
  ...[1, 2, 3].map((n) => [`loose${i}_${n}`, A(looseMane(n, false), { pal: { ...GG_PAL, ...c }, ring: false })]),
  [`blow${i}`, A(looseMane(0, true), { pal: { ...GG_PAL, ...c }, ring: false })],
  ...[1, 2, 3, 4].map((n) => [`braid${i}_${n}`, A(braid(n), { pal: { ...GG_PAL, ...c }, ring: false })]),
  ...["loose", "half", "plait"].map((k) => [`tail${i}_${k}`, A(tail(k), { pal: { ...GG_PAL, ...c }, ring: false })])];

// The plain wagon (30 × 20, facing right) with a bench and three passengers
// in plain best clothes and hats, the pole forward. Frames 0–3 rolling (the
// spokes turn, the passengers sway together), 4 one wipes his brow.
function wagonRows(f) {
  const g = grid(30, 20), sway = f === 1 || f === 2 ? 1 : 0;
  [4, 11, 18].forEach((x0, n) => {
    const x = x0 + sway;
    hl(g, x + 1, x + 3, 0, "H"); hl(g, x, x + 4, 1, "H"); hl(g, x + 1, x + 3, 2, "s"); px(g, x + 3, 2, "k"); hl(g, x + 1, x + 3, 3, "s");
    for (let y = 4; y < 10; y++) hl(g, x, x + 4, y, n === 1 ? "K" : "J");
    if (f === 4 && n === 2) { hl(g, x + 1, x + 4, 2, "n"); px(g, x + 5, 2, "s"); for (const [dx, y] of [[6, 3], [6, 4], [5, 5]]) px(g, x + dx, y, "J"); }
  });
  hl(g, 1, 25, 8, "a"); // the bench rail
  for (let y = 10; y <= 13; y++) hl(g, 1, 25, y, y === 11 ? "l" : "b");
  hl(g, 1, 25, 14, "a"); hl(g, 26, 29, 12, "a"); hl(g, 25, 27, 13, "a");
  for (const cx of [6, 20]) for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) {
    const d = Math.hypot(x, y), spoke = f % 2 ? Math.abs(x) === Math.abs(y) : !x || !y;
    if (d > 4.4) continue;
    if (d >= 3.2) px(g, cx + x, 15 + y, "k"); else if (d < 1) px(g, cx + x, 15 + y, "l"); else if (spoke) px(g, cx + x, 15 + y, "a");
  }
  return out(g);
}
const WAGON = [0, 1, 2, 3, 4].map(wagonRows);

// The little church (24 × 22): a short tower with a pointed roof and the
// plain cross, a low nave, a dark doorway. lit: its windows.
const CHURCH = { w: 24, h: 19, door: [13, 11] };
function churchArt(lit) {
  const g = grid(CHURCH.w, CHURCH.h);
  plainCross(g, 4, 0, "C");
  [1, 1, 2, 2, 3, 4].forEach((hw, i) => hl(g, 4 - hw, 4 + hw, 3 + i, "R"));
  for (let y = 9; y < 19; y++) hl(g, 1, 7, y, "U");
  [23, 22, 22].forEach((x1, i) => hl(g, 8, x1 - (2 - i), 7 + i, "R"));
  for (let y = 10; y < 19; y++) hl(g, 8, 22, y, "U");
  const win = lit ? "w" : "K";
  for (const [x, y] of [[3, 11], [5, 11], [10, 12], [20, 12]]) { px(g, x, y, win); px(g, x, y + 1, win); }
  for (let y = CHURCH.door[1]; y < 19; y++) hl(g, CHURCH.door[0] - (y > CHURCH.door[1] ? 1 : 0), CHURCH.door[0] + 4 + (y > CHURCH.door[1] ? 1 : 0), y, "K");
  return out(g);
}
// The priest at the door: a plain long white robe, his hands together.
const PRIEST = [["..ss..", "..ss..", ".nnnn.", "nnssnn", ".nnnn.", ".nnnn.", "nnnnnn", "nnnnnn"]];

// The hill (120 × 41): the church on its crest, the track the column walks
// on climbing from the left, a path winding up to the door. Frames: green,
// green with lit windows, white, white with lit windows.
const HILL = { w: 120, h: 41, church: 66, crest: 21 };
const along = (pts, x) => { let i = 1; while (i < pts.length - 1 && x > pts[i][0]) i++; const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return y0 + (y1 - y0) * Math.max(0, Math.min(1, (x - x0) / (x1 - x0))); };
const hillTop = (x) => along([[0, 1], [12, 4], [34, 12], [56, 20], [64, 21], [94, 21], [107, 17], [119, 11]], x);
const trackAt = (x) => along([[0, 0], [18, 0], [52, 5], [78, 8], [119, 9]], x); // art px over the card top
function hillArt(snow, lit) {
  const g = grid(HILL.w, HILL.h), H = HILL.h;
  for (let x = 0; x < HILL.w; x++) {
    const top = H - Math.round(hillTop(x));
    for (let y = Math.max(0, top); y < H; y++) px(g, x, y, snow ? (y === top || (x * 3 + y * 5) % 23 === 0 ? "g" : "n") : y === top || (x * 7 + y * 3) % 17 === 0 ? "f" : "F");
  }
  const ink = snow ? "p" : "P"; // under snow a pale track
  // the winding path up to the door
  const door = HILL.church + CHURCH.door[0] + 2;
  [[45, 4, 68, 9], [68, 9, 60, 14], [60, 14, door, HILL.crest - 1]].forEach(([x0, y0, x1, y1]) => { line(g, x0, H - y0, x1, H - y1, ink); line(g, x0 + 1, H - y0, x1 + 1, H - y1, ink); });
  for (let x = 0; x < HILL.w; x++) { const y = H - 1 - Math.round(trackAt(x)); px(g, x, y, ink); px(g, x, y + 1, ink); }
  churchArt(lit).forEach((r, y) => [...r].forEach((c, x) => c !== "." && px(g, HILL.church + x, H - HILL.crest - CHURCH.h + 1 + y, c)));
  if (snow) for (let x = HILL.church; x < HILL.church + CHURCH.w; x++) for (let y = 0; y < H; y++) { if (g[y][x] === ".") continue; if (g[y][x] === "R") px(g, x, y, "n"); if (g[y][x] !== "C") break; }
  return out(g);
}
// The church alone on a little mound, for a dashboard without a wide card.
function moundArt(snow, lit) {
  const g = grid(36, 28);
  for (let x = 0; x < 36; x++) { const top = 28 - Math.round(along([[0, 1], [8, 6], [28, 6], [35, 1]], x)); for (let y = top; y < 28; y++) px(g, x, y, snow ? (y === top ? "g" : "n") : y === top ? "f" : "F"); }
  churchArt(lit).forEach((r, y) => [...r].forEach((c, x) => c !== "." && px(g, 6 + x, 1 + y, c)));
  return out(g);
}
// an arm's angle, -90° to 270°: it never swings the long way between two poses
const aim = (dx, dy) => { const a = Math.atan2(dy, dx); return a < -Math.PI / 2 ? a + 2 * Math.PI : a; };
const LEAD = { name: "lead" }; // the man who leads: the actor the self-test looks for
const SKY4 = [[false, false], [false, true], [true, false], [true, true]];

// Paving (100 × 27, dry and under snow), the arcade in front of the dance in
// rain (102 × 47), and small things.
const paving = (w) => [false, true].map((snow) => {
  const g = grid(w, 27);
  for (let y = 0; y < 27; y++) for (let x = 0; x < w; x++) {
    if (((x - (w - 1) / 2) / (w / 2)) ** 2 + ((y - 13) / 13.6) ** 2 > 1) continue;
    const joint = y % 4 === 3 || (x + (Math.floor(y / 4) % 2) * 3) % 7 === 0;
    px(g, x, y, snow ? (joint && (x + y) % 3 === 0 ? "g" : "n") : joint ? "T" : "Q");
  }
  return out(g);
});
const PAVE = paving(100), PAVE_SMALL = paving(72);
const ARCADE = (() => {
  const g = grid(102, 47);
  [[6, 95], [4, 97], [2, 99], [0, 101]].forEach(([x0, x1], y) => hl(g, x0, x1, y, "R"));
  hl(g, 1, 100, 4, "S"); hl(g, 1, 100, 5, "T");
  for (const x of [2, 17, 83, 97]) { for (let y = 6; y < 47; y++) hl(g, x, x + 2, y, "S"); for (let y = 6; y < 47; y++) px(g, x + 2, y, "T"); hl(g, x - 1, x + 3, 46, "T"); }
  for (const [x, x1] of [[5, 16], [20, 82], [86, 96]]) for (let k = 0; k < 5; k++) { hl(g, x, x + 4 - k, 6 + k, "S"); hl(g, x1 - 4 + k, x1, 6 + k, "S"); }
  return out(g);
})();
const SWORD = [["aaaMMMMMMMMM", "k..........."]];
const ARM = [["JJJJJJJJJJ", "JJJJJJJJJJ"]];
const HAND = [["ss", "ss"]];
const BASKET = [["...aaa...", "..a...a..", "rnyryrnyr", "bbbbbbbbb", ".blblblb.", "..bbbbb.."]];
const BLOOM = [["rr", "rr"]];
const ROPE = [["l......", ".l.....", "..l....", "...l...", "....l..", ".....ll"]];
const LANTERN = [["..kkk..", "..k.k..", ".kkkkk.", "kYYYYYk", "kYYyYYk", "kYYYYYk", "kYYYYYk", ".kkkkk."]];

const ART = {
  ...Object.fromEntries(COATS.flatMap(coatArt)),
  person: A(PERSON), held: A(HELD), groom: A(GROOM), groomHeld: A(groomed(HELD)), groomArm: A(groomed(ARM)),
  personSnow: strip(snowTop(PERSON, { rel: true })), personShades: strip(shadesOn(PERSON, shadesAt())),
  blanket: strip(BLANKET), hsnow: strip(SNOW), hsnowRider: strip(RIDER_SNOW), rider: strip(rider(false)), riderHeld: strip(rider(true)),
  ...Object.fromEntries([1, 2, 3, 4, 5].map((n) => [`flowers${n}`, strip(flowers(n))])),
  wagon: A(WAGON), wagonSnow: strip(snowTop(WAGON, { maxRow: 12 })),
  hill: A(SKY4.map(([s, l]) => hillArt(s, l))), mound: A(SKY4.map(([s, l]) => moundArt(s, l))), priest: A(PRIEST),
  pave: A(PAVE), paveSmall: A(PAVE_SMALL), arcade: A([ARCADE]), sword: A([SWORD[0]]), arm: A(ARM), hand: strip(HAND),
  basket: A(BASKET), bloomr: strip(BLOOM), bloomn: strip([["nn", "nn"]]), bloomy: strip([["yy", "yy"]]), rope: strip(ROPE), lantern: A(LANTERN),
};
const sprites = lazyArt(ART);

// ---- the story (pure; unit-tested)
const SCENES = Object.freeze(["doze", "plait", "ride", "dance", "home", "late"]);
const WET = ["rain", "storm", "snow", "exceptional"];
function plan(ctx) {
  const c = cell(ctx), fam = ctx.family, band = ctx.band, wild = fam === "storm" || fam === "exceptional", snow = fam === "snow";
  const hot = band === "hot" && !snow;
  return {
    cell: c, scene: SCENES[c],
    blanket: WET.includes(fam), snow: snow || (band === "freezing" && fam === "exceptional"), white: snow,
    lantern: ctx.phase === "night" || fam === "fog",
    lit: lampsLit(ctx), arcade: WET.includes(fam) && !snow,
    speed: 24 * (snow ? 0.75 : hot ? 0.85 : 1), gap: wild ? 0.88 : 1,
    stopAtFoot: hot, breath: snow || band === "freezing",
  };
}
const sceneOf = (ctx) => plan(ctx).scene;
// The column of the ride: how far behind the man who leads each piece walks
// (px); d leaves a horse's length free between the led horse and each rider;
// gap scales the spaces, not the team to its wagon.
const column = (gap = 1) => { const d = Math.round(100 * gap), rider2 = 38 + 2 * d, team = rider2 + Math.round(66 * gap); return { lead: 0, horse: 38, rider1: 38 + d, rider2, team, wagon: team + 52 }; };
// The dance's way: a straight line in along the front of the ring, round the
// ellipse twice (closing it, then a full turn), and straight off. s: px along
// it from where the ring begins. → { x, y (from the ring's centre) }
const ringLen = (rx, ry) => Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));
function dancePath(s, rx, ry) {
  const L = ringLen(rx, ry);
  if (s <= 0) return { x: s, y: ry };
  if (s >= 2 * L) return { x: s - 2 * L, y: ry };
  // equal steps along the ellipse, from the front, going right and round the back
  const N = 120, pts = [{ x: 0, y: ry, d: 0 }];
  for (let i = 1; i <= N; i++) { const a = (i / N) * 2 * Math.PI, p = { x: rx * Math.sin(a), y: ry * Math.cos(a) }; p.d = pts[i - 1].d + Math.hypot(p.x - pts[i - 1].x, p.y - pts[i - 1].y); pts.push(p); }
  const d = ((s % L) / L) * pts[N].d;
  let i = 1;
  while (i < N && pts[i].d < d) i++;
  const p = pts[i - 1], q = pts[i], k = (d - p.d) / (q.d - p.d || 1);
  return { x: p.x + (q.x - p.x) * k, y: p.y + (q.y - p.y) * k };
}
// The dance's beats (s): in and the ring closed, a full turn, stand, half a
// step in (in), held, back, then the ring opens and walks off.
const BEATS = { closed: 5.2, turned: 10.2, in: 11.4, held: 12.4, open: 13.6, off: 19.1 };
const ease = (k) => { const u = Math.max(0, Math.min(1, k)); return u * u * (3 - 2 * u); };
// At time t: where dancer i stands, how far the ring has stepped in (step,
// 0..1), and how closed it is. o: n, rx, ry, way (px walked in), off (walked off).
function danceAt(t, o) {
  const L = ringLen(o.rx, o.ry), gap = L / o.n, B = BEATS;
  // it stops half a space short of the front, so no dancer hides another
  // (four: a quarter short, the ring stands askew for the same reason)
  const short = gap * (o.n === 4 ? 0.25 : 0.5), C0 = L - short, C1 = 2 * L - short;
  const s = t < B.closed ? -o.way + (o.way + C0) * (t / B.closed) : t < B.turned ? C0 + L * ((t - B.closed) / (B.turned - B.closed)) : t < B.open ? C1 : C1 + (2 * L - C1 + o.off + gap * (o.n - 1)) * ((t - B.open) / (B.off - B.open));
  const step = t < B.turned ? 0 : t < B.in ? ease((t - B.turned) / (B.in - B.turned)) : t < B.held ? 1 : 1 - ease((t - B.held) / (B.open - B.held));
  const closed = t < B.open ? ease((s - (C0 - gap)) / gap) : 1 - ease((s - C1) / gap);
  const spot = (i) => { const u = s - i * gap, p = dancePath(u, o.rx, o.ry), k = 1 - 0.12 * step; return { x: p.x * k, y: p.y * k, s: u }; };
  return { s, step, closed, gap, L, spot };
}

// ---- decorations: the church on its hill, the paving
const liveScene = (run) => sceneOf(run.ctx());
const skyFrame = (P) => (P.white ? 2 : 0) + (P.lit ? 1 : 0);
function hillDecor(run, X) {
  const hill = X.S.hill, mound = X.S.mound;
  const wide = DECOR.forDecor(run.owner).some((c) => c.width >= hill.w);
  const sp = wide ? hill : mound;
  return run.decorate({
    id: "gg-hill", zone: "top-right", w: sp.w, h: sp.h, inset: 0, sink: 2,
    data: { cards: new Set(), f: skyFrame(X.P), priest: false, wide },
    pick: (cards, d) => {
      const ok = (c) => c.width >= (d.data.wide ? sp.w : sp.w + 40);
      const had = cards.filter((c) => d.data.cards.has(c.el) && ok(c));
      if (had.length) return had.slice(0, 1);
      // where the least is drawn above: the hill is tall
      const need = spotNeed(d), best = blankFirst(byTop(cards, ok).sort((a, b) => blankCost(a, need) - blankCost(b, need)), d)[0];
      if (!best) return [];
      d.data.cards.add(best.el);
      return [best];
    },
    draw: (box) => {
      const dx = box.data.wide ? HILL.church : 6, dy = box.data.wide ? HILL.h - HILL.crest - CHURCH.h + 1 : 1, pr = X.S.priest;
      const px0 = (dx + CHURCH.door[0] + 2.5) * 2 + 2 - pr.w / 2, py0 = (dy + CHURCH.h) * 2 + 2 - pr.h;
      box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { attrs: "data-hill" })
        + (box.data.priest ? frameHtml(pr, 0, px0, py0, { attrs: "data-priest" }) : "");
    },
    grow: fadeIn,
    leave: fadeOut,
    keep: () => liveScene(run) !== "dance",
  });
}
const paveFor = (X, width) => (width >= X.S.pave.w + 4 ? X.S.pave : X.S.paveSmall);
const pavingDecor = (run, X, card) => {
  const sp = paveFor(X, card.width);
  return run.decorate({
    id: "gg-paving", zone: "centre-top", at: 0.5, slide: false, w: sp.w, h: sp.h, inset: 0, sink: 2,
    data: { f: X.P.white ? 1 : 0 },
    pick: (cards) => cards.filter((c) => c.el === card.el),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { attrs: "data-paving" }); },
    grow: fadeIn,
    leave: fadeOut,
    keep: () => liveScene(run) === "dance",
  });
};
// The sleeping horse: a decoration, so that it stays from one sequence to the next.
function sleepDecor(run, X) {
  const sp = X.S.horse0, taken = () => { const b = firstBox(X.W.hill); return b && b.card.el; };
  return run.decorate({
    id: "gg-sleep", zone: "centre-top", at: 0.2, w: sp.w, h: sp.h, inset: 8, sink: 2,
    data: { cards: new Set(), wet: X.P.blanket },
    pick: (cards, d) => {
      const had = cards.filter((c) => d.data.cards.has(c.el));
      if (had.length) return had.slice(0, 1);
      // it stands a while: where the least is drawn above
      const need = spotNeed(d), rank = (c) => (c.el === taken() ? 1e9 : 0) + blankCost(c, need) * 1000 - c.width;
      const best = blankFirst(byTop(cards, (c) => c.width >= 90).sort((a, b) => rank(a) - rank(b)), d)[0];
      if (!best) return [];
      d.data.cards.add(best.el);
      return [best];
    },
    draw: (box) => {
      const S = X.S, layer = (s, a = "") => frameHtml(s, HF.doze, 0, 0, { attrs: a });
      box.el.innerHTML = layer(S.horse0, "data-horse") + layer(S[X.wind >= 2 ? "blow0" : "loose0"], "data-mane") + layer(S.tail0_loose) + (box.data.wet ? layer(S.blanket, "data-blanket") : "");
    },
    grow: fadeIn,
    leave: fadeOut,
    keep: () => liveScene(run) === "doze",
  });
}

// ---- cards and figures
const hillCard = (X) => { const b = firstBox(X.W.hill); return b && b.card.el; };
// Where on card c a scene w wide standing up px above it covers no name,
// value or control (else the least): the nearest such centre to x0. text:
// what it covers of those; all: of everything drawn there.
function spotOn(c, w, up, x0) {
  if (!c) return { x: x0, text: 0, all: 0 };
  const ink = Array.isArray(c.ink) ? c.ink.filter((q) => q.k >= 1 && q.b - q.t > 8) : c.ink;
  const lo = c.left + 4, hi = Math.max(lo, c.left + c.width - 4 - w);
  const best = quietX({ top: c.top, left: c.left, width: c.width, ink, free: c.free, room: c.room }, Math.min(hi, Math.max(lo, x0 - w / 2)), w, up, lo, hi);
  return { x: Math.round(best.x + w / 2), text: best.cost, all: inkCost(c, best.x, w, up) };
}
// A card with room px above it and minW wide: not the hill's while there is
// another, then where a w × up scene covers the least text, then the least
// of anything, then the widest.
function cardFor(X, minW, room = 56, w = minW, up = room) {
  const hill = hillCard(X);
  const rank = (c) => { const s = spotOn(c, w, up, (c.l + c.r) / 2); return (c.el === hill ? 1e12 : 0) + s.text * 100 + s.all - (c.r - c.l) / 1000; };
  const all = DECOR.forPass(X.run.owner).filter((c) => c.r - c.l >= minW && c.room >= room);
  return all.map((c) => [rank(c), c]).sort((a, b) => a[0] - b[0]).map((x) => x[1])[0] || null;
}
const scene = (X, c, script) => {
  const extra = [];
  const clear = () => extra.splice(0).forEach((e) => e.remove());
  X.extra = (el, z) => { if (c) el.dataset.sfTied = ""; else el.dataset.sfFixed = ""; if (z != null) el.style.zIndex = z; X.run.stage.appendChild(el); extra.push(el); return el; };
  return castPass(X.run, { side: 1, legs: c ? [cardLeg(c, 1, 2)] : null, halt: clear }, async (C) => { try { await script(C); } finally { clear(); } });
};
const ground = (c) => (c ? c.top - (c.cap ? 2 : 0) : innerHeight - 2);
// A person with what the weather puts on him. o: walker (an umbrella in his
// front hand).
function person(X, C, name, sp, o = {}) {
  const look = X.look;
  const a = C.actor(sp, name, { dress: (el) => LOOKS.dress(X.run, el, look, { umbrella: o.walker ? [4, -16] : null, strips: { snow: X.S.personSnow, shades: X.S.personShades }, mouth: [5, 12] }) });
  a.el.style.opacity = "0";
  return a;
}
// The rope from a leader's rear hand back to the muzzle, and his lantern (in
// the front hand; in the rope hand when the front one holds the umbrella).
function leads(X, a) {
  const run = X.run;
  run.wear(a.el, X.S.rope, -8, 9, "rope");
  if (!X.P.lantern) return;
  const x = X.look.acc === "umbrella" ? -2 : 18, img = run.wear(a.el, X.S.lantern, x, 19, "lantern");
  img.insertAdjacentHTML("beforebegin", steadyGlowHtml(40, x + 7, 30, { opacity: 0.5, attrs: "data-lantern-glow" }));
}
const unlead = (a) => a.el.querySelectorAll('[data-look="rope"], [data-look="lantern"], [data-lantern-glow]').forEach((e) => e.remove());
// A horse actor with its mane, tail and flowers as given. o: coat, plait
// (0–4), flowers (0–5), tail ("loose", "half", "plait"), rider, name.
function horse(X, C, o) {
  const i = o.coat % COATS.length, S = X.S;
  const a = C.actor(S[`horse${i}`], o.name || "horse", { n: 4, cycle: 640 });
  a.coat = i;
  a.el.style.opacity = "0";
  dressHorse(X, C, a, { plait: 4, flowers: 5, tail: "plait", ...o });
  if (X.P.breath) follow(X.run, a.el, breather(X.run, [27, 23], { every: 900, puff: { n: 5, spread: 12, ms: 900 } }), 200);
  return a;
}
function setLayer(C, a, name, sp) {
  const old = a.el.querySelector(`img[data-look="${name}"]`);
  if (old) { if (sp && old.src === sp.url) return; old.remove(); }
  if (sp) C.wear(a, sp, name); else a.strips = a.el.querySelectorAll("img.st");
}
function dressHorse(X, C, a, o) {
  const S = X.S, i = a.coat;
  if ("plait" in o) {
    a.plait = o.plait;
    setLayer(C, a, "loose", o.plait >= 4 ? null : S[o.plait ? `loose${i}_${o.plait}` : X.wind >= 2 ? `blow${i}` : `loose${i}`]);
    setLayer(C, a, "braid", o.plait ? S[`braid${i}_${o.plait}`] : null);
  }
  if ("flowers" in o) setLayer(C, a, "flowers", o.flowers ? S[`flowers${o.flowers}`] : null);
  if ("tail" in o) setLayer(C, a, "tail", S[`tail${i}_${o.tail}`]);
  if (o.rider) setLayer(C, a, "rider", X.wind >= 2 ? S.riderHeld : S.rider);
  if ("plait" in o && X.P.blanket && !o.rider) setLayer(C, a, "blanket", S.blanket);
  if (o.rider && X.P.blanket) { setLayer(C, a, "rider", null); setLayer(C, a, "blanket", S.blanket); setLayer(C, a, "rider", X.wind >= 2 ? S.riderHeld : S.rider); }
  if (X.P.snow) setLayer(C, a, "snow", o.rider ? S.hsnowRider : S.hsnow);
}
const clamp01 = (v) => Math.max(0, Math.min(1, v));
// Keyframes of actor a from a function of the time: at(t) → { x, y, o }.
function moveBy(C, a, secs, at, step = 0.1) {
  const n = Math.ceil(secs / step), kf = [];
  for (let k = 0; k <= n; k++) { const q = at((secs * k) / n); kf.push({ ...C.at(a, q.x, q.y), opacity: Math.round(clamp01(q.o) * 100) / 100, offset: k / n }); }
  const last = at(secs);
  a.x = last.x; a.y = last.y;
  return C.move(a.el, kf, secs * 1000);
}

// ---- the small hours
async function dozeScene(X) {
  if (!propLive(X.W.sleep)) X.W.sleep = sleepDecor(X.run, X);
  await X.run.sleep(10000);
}

// ---- dawn: the plaiting
async function plaitScene(X) {
  const { run, S, W } = X, c = cardFor(X, 150, 50, 196);
  const turn = W.pairs = (W.pairs | 0) + 1;
  return scene(X, c, async (C) => {
    const l = c ? c.l : 0, r = c ? c.r : innerWidth, cx = spotOn(c, 196, 50, Math.round((l + r) / 2)).x, y = ground(c);
    const basket = X.extra(frameEl(S.basket, 0, 0, 0, { attrs: "data-basket" }), 3);
    const atBasket = (x) => `translate(${Math.round(x - S.basket.w / 2)}px,${Math.round(y - S.basket.h + 2)}px)`;
    let bx = cx + 14; // between the horses, where the second one reaches it
    basket.style.transform = atBasket(bx);
    run.fx(basket, [{ transform: atBasket(bx), opacity: 0 }, { transform: atBasket(bx), opacity: 1 }], { duration: 700 });
    const team = [0, 1].map((n) => {
      const d = n ? -1 : 1, hx = cx - d * 48;
      const h = horse(X, C, { coat: turn * 2 + n, plait: 0, flowers: 0, tail: "loose" });
      const g = person(X, C, "groom", S.groom);
      return { n, d, hx, h, g, at: hx - d * 11 };
    });
    // led in from the two sides, the groom ahead of his horse
    const hats = (g, held) => { if (X.wind >= 2) C.swap(g, held ? S.groomHeld : S.groom); };
    await Promise.all(team.map(async ({ d, hx, h, g }) => {
      hats(g, true);
      const x0 = hx - d * Math.max(0, Math.min(90, (d > 0 ? cx - l : r - cx) - 56)), gx = 36;
      C.place(h, x0, y, d); C.place(g, x0 + d * gx, y, d);
      leads(X, g);
      C.pose(h, -1, d); C.pose(g, -1, d);
      const secs = Math.abs(hx - x0) / 60;
      await Promise.all([[h, 0], [g, d * gx]].map(([a, off]) => moveBy(C, a, secs, (t) => ({ x: x0 + off + d * 60 * t, y, o: t / 0.5 }))));
      C.pose(h, HF.stand, d); C.pose(g, FR.stand, d);
      hats(g, false);
    }));
    if (C.halted) return;
    // the basket is taken up and set down by a groom who is at it: on the
    // ground and in his hand in the same place (worn at x + 11 to his front)
    const walkTo = async (g, x) => {
      const face = x < g.x ? -1 : 1;
      C.pose(g, -1, face);
      await $(C.move(g.el, [C.at(g, g.x, y), C.at(g, x, y)], Math.max(250, Math.abs(x - g.x) * 14)));
      g.x = x;
      return face;
    };
    const collect = async (g) => {
      const face = await walkTo(g, bx - (bx < g.x ? -11 : 11));
      C.pose(g, FR.bent, face);
      await $(C.wait(300));
      basket.style.opacity = "0";
      run.wear(g.el, S.basket, 14, 22, "basket");
      C.pose(g, FR.stand, face);
    };
    const setDown = async (g, to) => {
      const face = await walkTo(g, to - (to < g.x ? -11 : 11));
      C.pose(g, FR.bent, face);
      await $(C.wait(300));
      bx = to;
      basket.style.transform = atBasket(bx);
      basket.style.opacity = "1";
      g.el.querySelector('[data-look="basket"]').remove();
    };
    // the groom's working arm: from his shoulder to (x, y), with its hand
    const work = team.map(async ({ n, d, h, g, at }) => {
      await $(C.wait(n * 1700));
      unlead(g);
      await $(C.wait(80));
      C.pose(g, -1, -d);
      await $(C.move(g.el, [C.at(g, g.x, y), C.at(g, at, y)], 500));
      g.x = at;
      C.pose(g, FR.work, d);
      const arm = X.extra(frameEl(S.groomArm, 0, 0, 0, { attrs: "data-arm" }), 4), hand = X.extra(frameEl(S.hand, 0, 0, 0, { attrs: "data-arm" }), 5);
      arm.style.transformOrigin = "0 50%";
      let tip = { x: at + d * 6, y: y - 18 }, sh = { x: at + d * 3, y: y - 22 };
      const reach = async (to, ms, from = sh) => {
        const pose = (s, p) => [{ transform: `translate(${s.x}px,${s.y - 2}px) rotate(${aim(p.x - s.x, p.y - s.y)}rad) scaleX(${Math.max(0.2, Math.hypot(p.x - s.x, p.y - s.y) / S.arm.w)})` }, { transform: `translate(${Math.round(p.x - S.hand.w / 2)}px,${Math.round(p.y - S.hand.h / 2)}px)` }];
        const a0 = pose(sh, tip), a1 = pose(from, to);
        const ok = await Promise.all([C.move(arm, [a0[0], a1[0]], ms), C.move(hand, [a0[1], a1[1]], ms)]);
        tip = to; sh = from;
        if (!ok.every(Boolean)) throw STOP;
      };
      // a cell of the horse on the screen (its art is mirrored with it)
      const cellAt = ([x, yy]) => ({ x: h.x + d * ((x + 1.5) * 2 - h.w / 2), y: y - h.h + 2 + (yy + HG.dy + 1.5) * 2 });
      for (let k = 0; k < 4; k++) {
        const s = CREST[k];
        await reach(cellAt(s[0]), 250);
        await reach(cellAt(s[s.length - 1]), 250);
        await reach(cellAt(s[0]), 250);
        dressHorse(X, C, h, { plait: k + 1 });
      }
      for (let k = 0; k < 5; k++) {
        // over to the basket, a flower, back to the mane
        const near = bx - d * 18;
        C.pose(g, -1, d);
        const step = C.move(g.el, [C.at(g, g.x, y), C.at(g, near, y)], 420);
        await reach({ x: near + d * 8, y: y - 14 }, 420, { x: near + d * 3, y: y - 22 });
        await $(step);
        g.x = near;
        C.pose(g, FR.bent, d);
        await reach({ x: bx - d * 4, y: y - 10 }, 220, { x: near + d * 6, y: y - 18 });
        const bloom = X.extra(frameEl(S[`bloom${FLOWERS[k][2]}`], 0, 0, 0, { attrs: "data-bloom" }), 6);
        const spot = cellAt(FLOWERS[k]);
        const carry = C.move(bloom, [{ transform: `translate(${Math.round(bx - d * 4)}px,${Math.round(y - 14)}px)` }, { transform: `translate(${Math.round(spot.x - 1)}px,${Math.round(spot.y - 2)}px)` }], 520);
        C.pose(g, -1, d);
        const back = C.move(g.el, [C.at(g, near, y), C.at(g, at, y)], 520);
        await reach(spot, 520, { x: at + d * 3, y: y - 22 });
        await $(back); await $(carry);
        C.pose(g, FR.work, d);
        g.x = at;
        bloom.remove();
        dressHorse(X, C, h, { flowers: k + 1 });
        await $(C.wait(120));
      }
      arm.remove(); hand.remove();
      if (n === 1) {
        // the second horse noses at the basket; the groom picks it up and
        // sets it down behind the horse, out of reach
        C.pose(h, HF.low, d);
        await $(C.wait(800));
        await collect(g, d);
        C.pose(h, HF.stand, d);
        await setDown(g, h.x - d * 44, d);
      }
      // the tail: round to the hind end
      const tx = h.x - d * 27;
      C.pose(g, -1, -d);
      await $(C.move(g.el, [C.at(g, g.x, y), C.at(g, tx, y)], 600));
      g.x = tx;
      C.pose(g, FR.work, d);
      const hands = X.extra(frameEl(S.hand, 0, 0, 0, { attrs: "data-arm" }), 5);
      for (const [k, stage] of [[0, "half"], [1, "plait"]]) {
        await $(C.move(hands, [0, 1, 2].map((j) => ({ transform: `translate(${Math.round(h.x - d * 21 + (j % 2) * 2 - 2)}px,${Math.round(y - 30 + k * 10 + j * 3)}px)` })), 700));
        dressHorse(X, C, h, { tail: stage });
      }
      hands.remove();
      C.pose(g, FR.stand, d);
    });
    work.forEach((p) => p.catch(() => {}));
    await Promise.all(work);
    await $(C.wait(500));
    // the groom beside the basket takes it; each leads his horse out his own side
    await collect(team[1].g);
    await Promise.all(team.map(async ({ d, h, g }) => {
      const gx = h.x - d * 36;
      hats(g, true);
      C.pose(g, -1, -d);
      await $(C.move(g.el, [C.at(g, g.x, y), C.at(g, gx, y)], 500));
      g.x = gx;
      leads(X, g);
      C.pose(h, -1, -d);
      const x0 = h.x, secs = 1.7;
      await Promise.all([[h, x0], [g, gx]].map(([a, from]) => moveBy(C, a, secs, (t) => ({ x: from - d * 55 * t, y, o: (secs - t) / 0.6 }))));
    }));
  });
}

// ---- the morning: the ride
function rideColumn(X, C, T) {
  const S = X.S, windy = X.wind >= 2, P = X.P;
  const lead = person(X, C, LEAD.name, windy ? S.held : S.person, { walker: true });
  leads(X, lead);
  const led = horse(X, C, { coat: 0 });
  const riders = [1, 2].map((n) => horse(X, C, { coat: n, rider: true, name: "rider" }));
  const col = column(P.gap), units = [[lead, col.lead], [led, col.horse], [riders[0], col.rider1], [riders[1], col.rider2]];
  if (!T) return { lead, led, riders, units };
  const far = horse(X, C, { coat: 3, name: "team" }), near = horse(X, C, { coat: 1, name: "team" });
  const wagon = C.actor(S.wagon, "wagon", { n: 4, cycle: 700, dress: (el) => { if (P.snow) X.run.wear(el, S.wagonSnow, null, null, "snow"); } });
  wagon.el.style.opacity = "0";
  near.el.style.zIndex = 2;
  return { lead, led, riders, units, team: { far, near, wagon, col } };
}
// How fast the column goes over len px, px a second: on a card at the horses'
// slow walk; along the bottom of a screen without cards across in about
// FLAT_SECS, however wide it is, but never faster than a brisk walk.
const FLAT_SECS = 45, BRISK = 70;
const rideSpeed = (slow, len, onCard) => (onCard ? slow : Math.max(slow, Math.min(BRISK, len / FLAT_SECS)));
async function ridePass(X) {
  const { run, S, P, W } = X;
  const box = firstBox(W.hill), wide = box && box.data.wide, cards = DECOR.forPass(run.owner);
  const c = (wide && cards.find((k) => k.el === box.card.el)) || cardFor(X, 170);
  const onHill = !!(c && wide && c.el === box.card.el);
  if (propLive(W.hill)) propSet(run, W.hill, { priest: true }, false);
  return scene(X, c, async (C) => {
    const parts = rideColumn(X, C, !!c), y0 = ground(c);
    const hb = onHill ? box.x : 0;
    const x0 = c ? c.l + 14 : 16, edge = onHill ? hb + HILL.w * 2 : c ? c.r : innerWidth;
    // where the card ends at the screen's side the column walks off it whole
    const x1 = innerWidth - edge < 60 ? innerWidth + 62 : edge - 30;
    // a figure's feet at x: up the track on the hill
    const feet = (x) => y0 - (onHill && x > hb ? Math.round(trackAt((Math.min(x, edge) - hb) / 2) * 2) : 0);
    const vin = (x) => (x - x0) / 18, vout = (x) => (x1 - x) / 22;
    const col = column(P.gap), last = parts.team ? col.wagon : col.rider2;
    const end = x1 - x0 + last, v = rideSpeed(P.speed, end, !!c);
    // the hot day: the wagon and its team stand a moment at the foot of the hill
    const stopT = parts.team && onHill && P.stopAtFoot ? (hb + 30 - x0 + col.wagon) / v : null, rest = 3;
    const secs = end / v + (stopT != null ? rest : 0);
    const walk = (a, x, o) => moveBy(C, a, secs, (t) => { const px0 = x(t); return { x: px0, y: feet(px0), o: o(px0, t) }; }, 0.2);
    const moves = [];
    // (the man who leads comes into view with his horse: no rope ends in the air)
    for (const [a, off] of parts.units) { C.pose(a, -1, 1); const back = a === parts.lead ? col.horse : 0; moves.push(walk(a, (t) => x0 + v * t - off, (x) => Math.min(vin(x - back), vout(x - back)))); } // man and horse go together
    if (parts.team) {
      const { far, near, wagon } = parts.team;
      const clock = (t) => (stopT == null || t < stopT ? t : t < stopT + rest ? stopT : t - rest);
      const teamX = (t) => x0 + v * clock(t) - col.team, wx = (t) => x0 + v * clock(t) - col.wagon;
      // one team, one wagon: it is seen only with its horses before it
      for (const [a, dx] of [[far, 18], [near, 0]]) { C.pose(a, -1, 1); moves.push(moveBy(C, a, secs, (t) => { const x = teamX(t) + dx; return { x, y: feet(teamX(t)), o: Math.min(vin(x), vout(wx(t))) }; }, 0.2)); }
      C.pose(wagon, -1, 1);
      moves.push(walk(wagon, wx, (x) => Math.min(vin(x), vout(x))));
      if (stopT != null) {
        C.wait(stopT * 1000).then((ok) => { if (!ok) return; [far, near].forEach((a) => C.pose(a, HF.stand, 1)); C.pose(wagon, 4, 1); });
        C.wait((stopT + rest) * 1000).then((ok) => ok && [far, near, wagon].forEach((a) => C.pose(a, -1, 1)));
      }
    }
    await Promise.all(moves);
  });
}

// ---- the afternoon: the sword dance
// Every dancer faces the way he goes: his own hilt in his leading hand, the
// point of the man behind in the other. Every sword has one short length and
// lies at hip height between the two who hold it; arms and hands reach to it.
const SWORD_LEN = 20, HIP = 15, SHOULDER = { x: 6, y: 23 };
async function danceScene(X) {
  const { run, S, P } = X, big = cardFor(X, 240, 96, 208, 94), c = big || cardFor(X, 170, 80, 150, 80), n = big || !c ? 6 : 4;
  if (c && !propLive(X.W.pave)) X.W.pave = pavingDecor(run, X, c);
  return scene(X, c, async (C) => {
    const rx = n === 6 ? 58 : 42, ry = n === 6 ? 18 : 20, wide = P.arcade ? S.arcade.w + 4 : 2 * rx + 24;
    const cx = c ? spotOn(c, Math.min(wide, c.width - 8), P.arcade ? S.arcade.h : 80, Math.round((c.l + c.r) / 2)).x : Math.round(innerWidth / 2);
    const cy = ground(c) - (n === 6 ? 20 : 22);
    const l = c ? c.l + 10 : 0, r = c ? c.r - 10 : innerWidth;
    const o = { n, rx, ry, way: cx - l, off: r - cx };
    // on a card the paving is a decoration; without one it lies under them here
    const lay = (el, t) => { el.style.transform = t; run.fx(el, [{ transform: t, opacity: 0 }, { transform: t, opacity: 1 }], { duration: 900 }); return el; };
    const pave = paveFor(X, innerWidth);
    const floor = c ? null : lay(X.extra(frameEl(pave, P.white ? 1 : 0, 0, 0, { attrs: "data-paving" }), 1), `translate(${Math.round(cx - pave.w / 2)}px,${Math.round(ground(c) - pave.h + 2)}px)`);
    const D = Array.from({ length: n }, () => person(X, C, "dancer", S.person));
    const piece = (sp, attrs, origin = "0 50%") => { const e = X.extra(frameEl(sp, 0, 0, 0, { attrs })); e.style.transformOrigin = origin; e.style.opacity = "0"; return e; };
    const swords = D.map(() => piece(S.sword, "data-sword"));
    const arms = D.map(() => [piece(S.arm, "data-arm"), piece(S.arm, "data-arm")]);
    const hands = D.map(() => [piece(S.hand, "data-arm", "50% 50%"), piece(S.hand, "data-arm", "50% 50%")]);
    const arc = P.arcade && c ? lay(X.extra(frameEl(S.arcade, 0, 0, 0, { attrs: "data-arcade" }), 2000), `translate(${Math.round(cx - S.arcade.w / 2)}px,${Math.round(ground(c) - S.arcade.h + 2)}px)`) : null;
    const vis = (x) => clamp01(Math.min(x - (l - cx), r - cx - x) / 16);
    const secs = BEATS.off, step = 0.1, N = Math.ceil(secs / step), frames = Array.from({ length: N + 1 }, (_, k) => danceAt((secs * k) / N, o));
    const spots = frames.map((f) => D.map((_, i) => f.spot(i)));
    // the way each faces: right along the front, left round the back
    const face = spots.map((row) => row.map((p) => (p.y > -1 ? 1 : -1)));
    const moves = D.map((a, i) => moveBy(C, a, secs, (t) => { const p = spots[Math.round((t / secs) * N)][i]; return { x: cx + p.x, y: cy + p.y, o: vis(p.x) }; }, step));
    const lerp = (a, b, k) => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k });
    const unit = (v) => { const h = Math.hypot(v.x, v.y) || 1; return { x: v.x / h, y: v.y / h }; };
    // sword i at frame k: hilt (dancer i) and point. With the man ahead there
    // (the leader: once the ring is closed) it lies between the two; else its
    // point is free ahead of its owner.
    const blade = frames.map((f, k) => D.map((_, i) => {
      const j = (i + n - 1) % n, p = spots[k][i], q = spots[k][j], d = face[k][i];
      const held = i ? vis(q.x) : f.closed * vis(q.x);
      const free = { x: p.x + d * (11 + SWORD_LEN / 2), y: p.y - HIP + 1 };
      const mid = lerp(free, { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 - HIP }, held);
      const u = unit(lerp({ x: d, y: 0.1 }, unit({ x: q.x - p.x, y: q.y - p.y }), held));
      const half = { x: (u.x * SWORD_LEN) / 2, y: (u.y * SWORD_LEN) / 2 };
      return [{ x: mid.x - half.x, y: mid.y - half.y }, { x: mid.x + half.x, y: mid.y + half.y }];
    }));
    // dancer i's two hands: 0 the leading one (his hilt), 1 the other (the
    // point of the man behind, or hanging while nobody's sword is in it)
    const hand = (k, i, a) => {
      if (!a) return blade[k][i][0];
      const j = (i + 1) % n, p = spots[k][i], held = j ? vis(spots[k][j].x) : frames[k].closed;
      return lerp({ x: p.x - face[k][i] * 9, y: p.y - HIP - 1 }, blade[k][j][1], held);
    };
    const play = (e, kf) => moves.push(C.move(e, kf.map((k, i) => ({ ...k, offset: i / N })), secs * 1000));
    // a stick (sword or arm) from a to b on the screen, turning on unwound
    const stick = (e, sp, pts) => {
      let turn = null;
      play(e, pts.map(([a, b, op]) => {
        const at = Math.atan2(b.y - a.y, b.x - a.x), len = Math.hypot(b.x - a.x, b.y - a.y);
        turn = turn === null ? at : at - 2 * Math.PI * Math.round((at - turn) / (2 * Math.PI));
        return { transform: `translate(${Math.round(cx + a.x)}px,${Math.round(cy + a.y - sp.h / 2)}px) rotate(${turn.toFixed(3)}rad) scaleX(${(Math.max(2, len) / sp.w).toFixed(2)})`, opacity: Math.round(op * 100) / 100 };
      }));
    };
    const shoulder = (k, i, a) => ({ x: spots[k][i].x + (a ? -1 : 1) * face[k][i] * SHOULDER.x, y: spots[k][i].y - SHOULDER.y });
    D.forEach((_, i) => {
      const on = (k) => vis(spots[k][i].x);
      stick(swords[i], S.sword, frames.map((f, k) => [...blade[k][i], on(k)]));
      [0, 1].forEach((a) => {
        stick(arms[i][a], S.arm, frames.map((f, k) => [shoulder(k, i, a), hand(k, i, a), on(k)]));
        play(hands[i][a], frames.map((f, k) => { const h = hand(k, i, a); return { transform: `translate(${Math.round(cx + h.x - S.hand.w / 2)}px,${Math.round(cy + h.y - S.hand.h / 2)}px)`, opacity: on(k) }; }));
      });
    });
    // feet, frames, facing and depth, as they go
    const tick = async () => {
      const t0 = performance.now(), poses = D.map(() => "");
      for (;;) {
        const k = Math.min(N, Math.round((performance.now() - t0) / 1000 / step)), m = frames[k].step;
        const still = (m > 0.98 || m < 0.02) && frames[k].s === frames[Math.max(0, k - 1)].s;
        const z = (i) => 100 + Math.round(spots[k][i].y) * 2;
        D.forEach((a, i) => {
          const pose = `${still} ${face[k][i]}`;
          if (poses[i] !== pose) {
            poses[i] = pose;
            if (still) C.pose(a, FR.bare + 1, face[k][i]); else C.cycle(a, FR.bare, 2, 480, face[k][i]);
          }
          a.el.style.zIndex = z(i);
          // arms and hands come from behind his own coat: none lies on a chest
          [...arms[i], ...hands[i]].forEach((e) => { e.style.zIndex = z(i) - 1; });
        });
        swords.forEach((e, i) => { e.style.zIndex = Math.min(z(i), z((i + n - 1) % n)) - 1; });
        if (k >= N || !(await C.wait(100))) return;
      }
    };
    await Promise.all([...moves, tick()]);
    await Promise.all([arc, floor].filter(Boolean).map((e) => C.move(e, [{ transform: e.style.transform, opacity: 1 }, { transform: e.style.transform, opacity: 0 }], 900)));
  });
}

// ---- dusk and night: horses led home
async function homeScene(X, late) {
  const { run, S, W } = X, up = X.P.blanket ? 62 : 46, c = cardFor(X, 200, up, 204);
  const turn = W.homes = (W.homes | 0) + 1;
  return scene(X, c, async (C) => {
    const y = ground(c), x0 = c ? c.l + 12 : -30, x1 = c ? c.r - 12 : innerWidth + 30, v = 44;
    const pairs = (late ? [0] : [0, 1]).map((n) => {
      const h = horse(X, C, { coat: turn + n * 2 });
      const g = person(X, C, LEAD.name, X.wind >= 2 ? S.held : S.person, { walker: true });
      leads(X, g);
      return { g, h, off: n * 92 };
    });
    const pat = late ? null : person(X, C, "friend", X.wind >= 2 ? S.held : S.person, { walker: true });
    const all = pairs.flatMap((p) => [[p.g, p.off], [p.h, p.off + 38]]);
    if (pat) all.push([pat, 172]);
    const vis = (x) => Math.min((x - x0) / 18, (x1 - x) / 18);
    const led = new Set(pairs.map((p) => p.g));
    const go = (from, to) => Promise.all(all.map(([a, off]) => { C.pose(a, -1, 1); return moveBy(C, a, (to - from) / v, (t) => ({ x: from + v * t - off, y, o: vis(from + v * t - off - (led.has(a) ? 38 : 0)) }), 0.15); }));
    if (late) { await go(x0, x1 + 40); return; }
    // half way they halt; the man behind comes up and pats the second horse's neck
    const mid = Math.max(x0 + Math.min(x1 - x0 - 8, 190), Math.min(x1 - 12, spotOn(c, 204, up, x0 + 130).x + 88));
    await go(x0, mid);
    if (C.halted) return;
    all.forEach(([a]) => C.pose(a, a.sp === S.person || a.sp === S.held ? FR.stand : HF.stand, 1));
    const h = pairs[1].h, back = pat.x, near = h.x - 3;
    C.pose(pat, -1, 1);
    await $(C.move(pat.el, [C.at(pat, back, y), C.at(pat, near, y)], 800));
    pat.x = near;
    C.pose(pat, FR.work, 1);
    const arm = X.extra(frameEl(S.arm, 0, 0, 0, { attrs: "data-arm" }), 4), hand = X.extra(frameEl(S.hand, 0, 0, 0, { attrs: "data-arm" }), 5);
    arm.style.transformOrigin = "0 50%";
    const sh = { x: near + 3, y: y - 22 };
    const at = (dy) => { const p = { x: h.x + 10, y: y - 30 + dy }; return [{ transform: `translate(${sh.x}px,${sh.y - 2}px) rotate(${aim(p.x - sh.x, p.y - sh.y)}rad) scaleX(${Math.hypot(p.x - sh.x, p.y - sh.y) / S.arm.w})` }, { transform: `translate(${Math.round(p.x - 2)}px,${Math.round(p.y - 2)}px)` }]; };
    const kf = [-3, 3, -3, 3, -3, 3].map(at);
    await Promise.all([C.move(arm, kf.map((k) => k[0]), 1900), C.move(hand, kf.map((k) => k[1]), 1900)]);
    arm.remove(); hand.remove();
    C.pose(pat, -1, -1);
    await $(C.move(pat.el, [C.at(pat, near, y), C.at(pat, back, y)], 700));
    pat.x = back;
    await go(mid, x1 + 140);
  });
}
async function lateScene(X) {
  const D = diaryOf(X.run, "ggDate", {});
  if (!D.st.last) {
    diaryMark(D, "last");
    await homeScene(X, true);
  }
  await X.run.sleep(6000);
}

// ---- one sequence
const SCENE_FN = { doze: dozeScene, plait: plaitScene, ride: ridePass, dance: danceScene, home: homeScene, late: lateScene };
async function play(run, ctx) {
  const P = plan(ctx), S = sprites(), W = run.gg || (run.gg = {});
  const X = { run, S, P, W, look: LOOKS.of(ctx), wind: windOf(ctx) };
  if (P.scene !== "dance") {
    if (!propLive(W.hill)) W.hill = hillDecor(run, X);
    else propSet(run, W.hill, { f: skyFrame(P), priest: W.hill.data.priest && P.scene === "ride" }, false);
  }
  if (!(await run.settle(1500))) return;
  await SCENE_FN[P.scene](X);
  if (P.scene !== "doze") await run.sleep(800);
}

defineSeason({
  id: "georgiritt-de",
  name: "Georgiritt",
  aka: ["Traunsteiner Georgiritt"],
  since: "0.3.4",
  version: 4,
  cultures: ["germany"],
  region: ["Bavaria"],
  date: DATE.westernEaster(1), // Easter Monday
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the man who leads", select: '[data-sf-actor="lead"]' },
    decor: { name: "the church on its hill", id: "gg-hill", min: 1 },
  },
  internals: { GG_PAL, ART, sprites, SCENES, HILL, HG, HF, FR, CREST, FLOWERS, BEATS, plan, sceneOf, column, rideSpeed, dancePath, danceAt, ringLen, trackAt, hillTop, crestOf },
});
} // end of the show's own code
}

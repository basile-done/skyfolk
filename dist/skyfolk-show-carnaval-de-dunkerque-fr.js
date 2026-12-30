// Skyfolk 0.3.5, show file "carnaval-de-dunkerque-fr": built from src/seasons/carnaval-de-dunkerque-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "carnaval-de-dunkerque-fr";
export const helpers = ["diary"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, actorAt, arcFrames, breath, castPass, defineSeason, diaryMark, diaryOf, fr, frameEl, grid, lampsLit, lazyArt, line, mirror, out, padTo, paint, pen, pickCard, pinOn, puff, px, rise, setFrame, shown, stamp, steadyGlowHtml, sweat, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// carnaval-de-dunkerque-fr: Carnaval de Dunkerque, the Sunday to Shrove Tuesday (a drum major, drums and fifes, rows of costumed people arm in arm who push and hold, herrings from a balcony, the round at the bandstand, the balls)
//
// Plain faces only, no drink, no weapon (the drum major's staff is his only
// thing), no statue and no face on the balcony. The bande, its push (chahut),
// the herrings, the round, the kneeling and the ball are recorded; the
// trunk, the hat on its stand, the door, the colours of the uniforms and the
// weather are the show's own. The long umbrellas (berguenaere) are part of the
// costume and are drawn here with the hand on them; there are no others.

// ---- art
const DK_PAL = {
  ...PAL,
  p: "#f08ab0", P: "#8a4fb5", O: "#f08a30", G: "#9aa0aa", H: "#5b6070", N: "#2c3a66", F: "#8a6242", f: "#b8936b",
  Y: "#e2b136", T: "#2fa39a", D: "#cfc6b4", E: "#a59b88", W: "#8b5a2b", Q: "#cc4450", L: "#f6d98a", C: "#bfe0f2", M: "#5f779c",
};
const RW = 22, RH = 31; // a reveller's grid, facing right; the feet on row 30
// Frames of a reveller's sheet.
const FR = { walk: 0, link: 4, st: 8, back: 9, push: 10, up: 11, one: 12, fish: 13, kneel: 14, raise: 15, free: 16, call: 17, laugh: 18, point: 19, hath: 20, danceA: 21, danceB: 22, stoop: 23, pin: 24, back2: 25, push2: 26, fan: 27, hug: 29, lead: 30, tail: 34, catch: 38, show: 39, reach: 40, give: 41, pinF: 42, pinP: 45 };
// Where the pinning hand goes, step by step, from the body to the spot on the held hat (a feather, then a flower).
const PINS = [[[16, 15], [18, 13], [20, 11]], [[16, 16], [19, 15], [21, 14]]];
// Who they are: two grand ladies, a woman in a tail coat, a man in a flowered dress, a woman in patchwork, a young man with a boa.
const CAST = {
  grande: { coat: "F", trim: "f", skirt: "P", legs: "s", shoe: "r", wig: "y", beads: "n", lips: true, fur: true, hat: "grande" },
  dame: { coat: "G", trim: "D", skirt: "r", legs: "s", shoe: "k", wig: "O", beads: "p", lips: true, fur: true, hat: "dame" },
  frac: { coat: "k", trim: "n", legs: "H", shoe: "k", wig: "W", long: true, lips: true, tails: true, hat: "frac" },
  fleurs: { coat: "y", trim: "y", skirt: "y", legs: "s", shoe: "a", hair: "b", flowers: ["r", "u", "n"], hat: "fleurs" },
  patch: { coat: "T", trim: "T", skirt: "u", legs: "s", shoe: "a", hair: "l", patch: ["r", "y", "P", "e"], hat: "patch" },
  boa: { coat: "w", trim: "w", legs: "u", shoe: "k", hair: "a", boa: "p", hat: "boa" },
};
const KINDS = ["grande", "dame", "frac", "fleurs", "patch", "boa"];
// Six hats of six outlines (13 × 9, the brim on the last row): a bear between tall feathers, a long-eared rabbit among
// flowers, a tall hat with a duck, a straw hat of flowers with a long plume, a frog, a spray of plumes and a little bird.
const HATS = {
  grande: ["....FF.FF....", "ee..FFFFF..pp", "eee.FkFkF.ppp", ".ee.FfffF.pp.", "..ee.FkF.pp..", "...euFFFup...", ".rr.aaaaa.yy.", "raaaaaaaaaaay", "WWWWWWWWWWWWW"],
  dame: ["TT.nn...nn...", "TT.np...pn...", ".TTnn...nn...", "..T.nnnnn....", ".pp.nknkn.yy.", "pyppnnQnnyyny", ".pprrnnnrryy.", "..aaaaaaaaa..", ".aaaaaaaaaaa."],
  frac: [".nn..yyy.....", "nnn.yykyOO...", ".nnyyyyyy....", "..nnyyyyy.pp.", ".rr.kkkkkpyyp", "ryyrpkkknnpp.", ".rrpyypnyynr.", "..kppkkknnkk.", "kkkkkkkkkkkkk"],
  fleurs: ["TT...........", ".TT......pp..", "..TT....pkpp.", "...TT...ppp..", ".rr..pp...nn.", "ryyrpyypnnyyn", ".rr...pp..nn.", "lllllllllllll", ".bbbbbbbbbbb."],
  patch: ["..ee.....ee..", "n.ekeeeeeke..", "nneeeeeeeee..", ".nerrrrrrre..", ".nneeeeeee.pp", ".pp..OOOO.pyy", "pyypOyOOOp.pp", ".ppnnOyOyyuu.", "yyyyyyyyyyyyy"],
  boa: ["..P..P..P..rr", ".PP.PP.PP.rr.", ".PPePPPePPr..", "..eePPPee.OO.", "...eePee.OOkO", ".pp.eee..OOOO", "pyypaaaaaOO..", ".ppaaaaaaaa..", ".WWWWWWWWWWW."],
};
// The hat at (x, y): its map from (x - 1, y - 2). o: wind, wet, snow, extra (one more feather, then one more flower).
function hatOn(g, who, x, y, o = {}) {
  const [P] = pen(g), top = new Map();
  const put = (i, j, ch) => {
    const lean = o.wind && j < 8 ? -Math.floor((8 - j) / 3) : 0, hang = o.wet && j < 7 && Math.abs(i - 6) >= 4 ? 1 : 0;
    const gx = x - 1 + i + lean, gy = y - 2 + j + hang;
    P(gx, gy, ch);
    if (!top.has(gx) || top.get(gx) > gy) top.set(gx, gy);
  };
  HATS[who].forEach((r, j) => [...r].forEach((ch, i) => ch !== "." && put(i, j, ch)));
  // what is pinned on: the white feather and the pink flower, the very pictures her hand brings
  const pinOn = (map, x0, y0) => map.forEach((r, j) => [...r].forEach((ch, i) => ch !== "." && put(x0 + i, y0 + j, ch)));
  if (o.extra) pinOn(FEATHER[1], 9, 0);
  if (o.extra === true || o.extra > 1) pinOn(PETAL[0], 8, 4);
  if (o.snow) top.forEach((gy, gx) => P(gx, gy, "n"));
}
const HAT_W = 15, HAT_H = 9;
const hatFrame = (who, o = {}) => { const g = grid(HAT_W, HAT_H); hatOn(g, CAST[who].hat, 2, 2, o); return out(g); };
// A golden-brown smoked herring in its clear shiny wrap (10 × 5), head to the right: the forked tail sticks out, the
// wrap is twisted shut behind it and before the head.
const FISH = ["a...nCCC..", "Wa.CWWWWCn", ".WGYYYYkYG", "Wa.CYYYYCn", "a...CCCn.."];
// One reveller. o: hat (default true), wig, beads, fur (each default true where the figure has them), arm (the coat over
// the arm, hot), cape (rain), wind, wet, snow.
function reveller(who, f, o = {}) {
  const C = CAST[who], g = grid(RW, RH), [P, H, V] = pen(g);
  const hop = f === FR.back2 ? 1 : f === FR.push2 ? -2 : 0; // the hats jog in the push
  if (f === FR.back2) f = FR.back;
  if (f === FR.push2) f = FR.push;
  const kneel = f === FR.kneel || f === FR.raise, lean = f === FR.back ? -1 : f === FR.stoop ? 1 : 0;
  const dy = kneel ? 5 : f === FR.push ? 2 : f === FR.stoop ? 3 : f === FR.laugh ? 1 : f === FR.danceB ? -1 : 0;
  const sx = (y) => (f === FR.push ? (y < 14 ? 4 : y < 17 ? 3 : y < 19 ? 2 : 1) : f === FR.hug ? (y < 14 ? 2 : y < 19 ? 1 : 0) : !lean ? 0 : lean * (y < 14 ? 3 : y < 19 ? 1 : 0));
  const U = (x, y, ch) => P(x + sx(y), y + dy, ch), UH = (a, b, y, ch) => H(a + sx(y), b + sx(y), y + dy, ch);
  const fur = C.fur && o.fur !== false && !o.arm, wig = C.wig && o.wig !== false;
  const coat = C.fur && !fur ? (o.shirt || "n") : C.coat;
  // legs
  const walking = f < 8 || (f >= FR.lead && f < FR.tail + 4), beat = f >= FR.lead ? (f - FR.lead) % 4 : f % 4;
  const step = walking ? [-2, -1, 0, 1][beat] : f === FR.danceA ? 2 : f === FR.danceB ? -2 : 0;
  const leg = (x0, x1, y0) => { line(g, x0, y0, x1, RH - 2, C.legs); line(g, x0 + 1, y0, x1 + 1, RH - 2, C.legs); H(x1, x1 + 2, RH - 1, C.shoe); };
  if (kneel) { // one knee down, the other foot planted
    H(6, 11, RH - 3, C.legs); H(5, 8, RH - 2, C.legs); H(4, 6, RH - 1, C.shoe); H(11, 15, RH - 4, C.legs); V(14, RH - 4, RH - 2, C.legs); V(15, RH - 4, RH - 2, C.legs); H(14, 16, RH - 1, C.shoe);
  } else if (f === FR.back) { leg(9, 12, 22); leg(11, 16, 22); } // heels dug in ahead
  else if (f === FR.push) { line(g, 9, 23, 11, 26, C.legs); leg(11, 6, 26); line(g, 12, 23, 15, 26, C.legs); leg(15, 12, 26); } // knees bent
  else { leg(8, 8 - Math.abs(step) * (beat % 2 ? 0 : 1), 22 + Math.min(0, dy)); leg(12, 12 + (walking ? step : f === FR.danceA ? 3 : 0), 22 + Math.min(0, dy)); }
  // skirt / coat tails
  if (C.skirt) for (let y = 20; y <= (kneel ? 24 : 25); y++) { const w = Math.min(5, 3 + (y - 20 >> 1)); H(10 - w + (beat % 2 && walking ? 1 : 0), 11 + w, y + (kneel ? 1 : f === FR.push ? 1 : 0), C.skirt); }
  if (C.tails) { for (let y = 20; y <= 26; y++) { UH(6, 7, y - (kneel ? 2 : 0), "k"); if (y < 24) UH(14, 14, y, "k"); } }
  // torso
  for (let y = 14; y <= 21; y++) UH(7, 14, y, coat);
  if (C.skirt && !C.fur) for (let y = 20; y <= 21; y++) UH(7, 14, y, C.skirt);
  if (fur) { for (let y = 14; y <= 23; y++) { U(6, y, C.coat); U(7, y, C.coat); U(14, y, C.coat); U(15, y, C.coat); if (y % 2) { U(7, y, C.trim); U(14, y, C.trim); } } UH(7, 14, 14, C.trim); for (let y = 15; y <= 21; y++) UH(10, 11, y, C.skirt); }
  if (C.tails) { UH(10, 11, 14, "n"); UH(10, 11, 15, "n"); U(10, 16, "n"); U(10, 15, "r"); U(11, 15, "r"); UH(7, 14, 21, "k"); }
  if (C.flowers) for (let y = 15; y <= 25; y += 2) for (let x = 7; x <= 14; x += 3) { const xx = x + ((y >> 1) % 2); U(xx, y, C.flowers[(x + y) % 3]); U(xx + 1, y, C.flowers[(x + y) % 3]); }
  if (C.patch) for (let y = 14; y <= 24; y++) for (let x = 7; x <= 14; x++) { const q = ((x - 7) >> 2) + ((y - 14) >> 2) * 2; if (y < 22 || x % 2) U(x, y, C.patch[q % 4]); }
  if (C.beads && o.beads !== false) { U(8, 14, C.beads); U(9, 16, C.beads); U(10, 17, C.beads); U(11, 17, C.beads); U(12, 16, C.beads); U(13, 14, C.beads); U(9, 15, C.beads); U(12, 15, C.beads); }
  // head (bent when kneeling, thrown back with the laugh)
  const hd = kneel ? 1 : 0, hx = f === FR.stoop ? 1 : 0;
  for (let y = 8; y <= 13; y++) UH(y === 8 || y === 13 ? 9 + hx : 8 + hx, y === 8 || y === 13 ? 13 + hx : 14 + hx, y + hd, "s");
  if (wig) { for (let y = 8; y <= 15; y++) { U(7, y + hd, C.wig); if (y < 14) U(8, y + hd, C.wig); if (y < 13) U(15, y + hd, C.wig); if (y > 9) U(6, y + hd, C.wig); } UH(8, 14, 8 + hd, C.wig); UH(9, 13, 7 + hd, C.wig); }
  if (C.long) for (let y = 13; y <= 18; y++) { U(6, y, C.wig); U(7, y, C.wig); U(15, y, C.wig); if (y < 17) U(8, y, C.wig); }
  if (!wig) { const h = C.hair || "a"; UH(8 + hx, 14 + hx, 8 + hd, h); for (let y = 9; y <= 11; y++) U(8 + hx, y + hd, h); if (C.lips) { for (let y = 9; y <= 14; y++) U(7, y + hd, h); } }
  if (kneel) { U(11, 11 + hd, "a"); U(13, 11 + hd, "a"); } else { U(11 + hx, 10, "k"); U(13 + hx, 10, "k"); }
  if (C.lips) { U(11, 12 + hd, "Q"); U(12, 12 + hd, "Q"); U(13, 11 + hd, "p"); }
  if (f === FR.laugh) { U(12 + hx, 12 + hd, "d"); U(11, 12 + hd, "d"); }
  if (C.boa) { for (let x = 7; x <= 15; x++) { U(x, 15 - (x % 2), C.boa); U(x, 14 + (x % 2) * 2, x % 3 ? C.boa : "Q"); } V(8, 15 + dy, 22 + dy, C.boa); V(14, 15 + dy, 20 + dy, C.boa); if (o.wind) line(g, 8, 14 + dy, 1, 12 + dy, C.boa); }
  // arms
  const arm = (x0, y0, x1, y1) => { line(g, x0 + sx(y0), y0 + dy, x1 + sx(y1), y1 + dy, C.fur && !fur ? coat : C.coat); line(g, x0 + sx(y0), y0 + 1 + dy, x1 + sx(y1), y1 + 1 + dy, C.fur && !fur ? coat : C.coat); P(x1 + sx(y1), y1 + dy, "s"); P(x1 + sx(y1), y1 + 1 + dy, "s"); };
  const L = () => arm(7, 15, 6, 20), R = () => arm(14, 15, 15, 20);
  const linked = (f >= 4 && f <= 7) || f === FR.st || f === FR.back || f === FR.kneel;
  if (f < 4 || f === FR.free || f === FR.laugh) { L(); R(); }
  if (f >= FR.lead && f < FR.lead + 4) { arm(7, 15, 0, 15); R(); } // the ring's first: the leading arm free
  if (f >= FR.tail && f < FR.tail + 4) { L(); arm(14, 15, 21, 15); } // and its last
  if (f === FR.push) { // one arm along the row behind (the other is drawn over the one in front)
    line(g, 7 + sx(15), 15 + dy, 0, 16, C.fur && !fur ? coat : C.coat); line(g, 7 + sx(15), 16 + dy, 0, 17, C.fur && !fur ? coat : C.coat); P(0, 16, "s"); P(0, 17, "s");
  }
  if (f === FR.catch) { arm(7, 15, 3, 19); arm(14, 15, 19, 19); } // elbows out, the fish to go across the chest
  if (f === FR.show) { L(); arm(14, 15, 21, 10); }
  if (f === FR.reach) { L(); arm(14, 15, 20, 8); }
  if (f === FR.give) { L(); arm(14, 15, 21, 10); }
  if (linked) { const at = f === FR.kneel ? 17 : f >= 4 && f <= 7 ? 15 : 16; arm(7, 15, 0, at); arm(14, 15, 21, at); }
  if (f === FR.up) { arm(7, 15, 4, 7); arm(14, 15, 18, 7); }
  if (f === FR.raise) { arm(7, 14, 1, 7); arm(14, 14, 20, 7); }
  if (f === FR.one) { L(); arm(14, 15, 18, 6); }
  if (f === FR.fish) { L(); }
  if (f === FR.point) { L(); arm(14, 15, 21, 13); }
  if (f === FR.pin) { arm(14, 15, 21, 16); arm(7, 14, 17, 11); }
  if (f >= FR.pinF) { const t = f - FR.pinF, [x, y] = PINS[t < 3 ? 0 : 1][t % 3]; arm(7, 16, 21, 16); arm(14, 15, x, y); } // one hand holds the brim, the other brings it
  if (f === FR.hath) { L(); arm(14, 15, 17, 7); }
  if (f === FR.danceA) { arm(7, 15, 3, 9); arm(14, 15, 19, 17); }
  if (f === FR.danceB) { arm(7, 15, 2, 17); arm(14, 15, 18, 9); }
  if (f === FR.stoop) { arm(7, 16, 12, 22); arm(14, 16, 18, 22); }
  if (o.wind && o.hold && (f < 8 || f === FR.st || f === FR.free)) { arm(14, 15, 17, 7); }
  if (o.arm && C.fur) { // the fur coat folded over the arm, its hem uneven
    [[13, 24], [14, 26], [15, 23], [16, 26], [17, 24], [18, 22]].forEach(([x, y1]) => { for (let y = 18; y <= y1; y++) U(x, y, x === 15 ? (C.coat === "F" ? "a" : "H") : C.coat); U(x, y1, C.trim); });
    UH(13, 18, 17, C.trim); UH(13, 18, 18, C.trim);
  }
  // the hat
  if (o.hat !== false) hatOn(g, C.hat, 6 + sx(6) + hx, 2 + dy + hd + hop, o);
  // a clear cape over the costume: its edges and a few glints
  if (o.cape) { for (let y = 14; y <= 24; y++) { const w = 4 + ((y - 14) >> 2); U(10 - w, y + (kneel ? -2 : 0), "C"); U(11 + w, y + (kneel ? -2 : 0), "C"); U(9 - w, y + (kneel ? -2 : 0), "g"); U(12 + w, y + (kneel ? -2 : 0), "g"); if (y % 3 === 0) { U(10 - w + 2, y, "g"); U(11 + w - 3, y + 1, "g"); } } UH(5, 16, kneel ? 23 : 25, "C"); UH(8, 13, 14, "C"); }
  const hand = (x, y) => { H(x, x + 2, y, "s"); H(x, x + 2, y + 1, "s"); };
  if (f === FR.call) { // both hands cupped before the open mouth, elbows out
    const c = C.fur && !fur ? coat : C.coat;
    for (const t of [0, 1]) { line(g, 14, 16 + t, 18, 19 + t, c); line(g, 18, 19 + t, 16, 14 + t, c); line(g, 8, 17 + t, 13, 20 + t, c); line(g, 13, 20 + t, 14, 15 + t, c); }
    H(12, 13, 11, "d"); H(12, 13, 12, "d"); H(12, 13, 13, "d");
    hand(14, 9); H(17, 18, 10, "s"); hand(14, 14); H(17, 18, 14, "s");
  }
  if (f === FR.fan || f === FR.fan + 1) { // a paper fan held in the hand, waved
    const t = f - FR.fan;
    arm(14, 16, 17, 17);
    V(17, 14, 16, "W");
    [[9, "n.n.n.n"], [10, "nrnrnrn"], [11, "rnrnrnr"], [12, ".nrnrn."], [13, "..nrn.."]].forEach(([y, r]) => [...r].forEach((ch, i) => ch !== "." && P(14 + i + (t && y < 12 ? 1 : 0) - (!t && y < 11 ? 1 : 0), y, ch)));
    P(17, 16, "s"); P(18, 16, "s"); P(17, 17, "s");
  }
  const fish = (x, y) => FISH.forEach((r, j) => [...r].forEach((ch, i) => ch !== "." && P(x + i, y + j, ch)));
  if (f === FR.catch) { fish(6, 16); for (let y = 18; y <= 20; y++) { H(3, 6, y, "s"); H(16, 19, y, "s"); } }
  if (f === FR.fish) { fish(7, 17); arm(14, 15, 15, 20); }
  return out(g);
}
const revellerFrames = (who, o) => Array.from({ length: 48 }, (_, f) => reveller(who, f, o));
// Two embracing (35 × 31): a in the left one's place, b in the right's facing him, each with an arm round the other's back.
function hugPair(a, b, o = {}) {
  const left = padTo(reveller(a, FR.hug, o), 35), g = stamp(left, mirror(reveller(b, FR.hug, o)), 13, 0).map((r) => [...r]), [, H] = pen(g);
  const reach = (who, x0, y0, x1, y1) => {
    const c = o.arm && CAST[who].fur ? "n" : CAST[who].coat;
    line(g, x0, y0, x1, y1, c); line(g, x0, y0 + 1, x1, y1 + 1, c); line(g, x0, y0 + 2, x1, y1 + 2, "k");
    for (let y = y1 - 1; y <= y1 + 2; y++) H(x1 - 1, x1 + 1, y, "s");
  };
  reach(a, 10, 15, 25, 17);
  reach(b, 24, 19, 9, 21);
  return out(g);
}

// The drum major (20 × 40, feet on row 39): frames 0-3 walk with the staff moving, 4 stand, 5 the staff raised.
function major(f, o = {}) {
  const g = grid(22, 40), [P, H, V] = pen(g), s = f < 4 ? [0, 1, 0, -1][f] : 0;
  const leg = (x, dx) => { line(g, x, 31, x + dx, 37, "w"); line(g, x + 1, 31, x + 1 + dx, 37, "w"); H(x + dx, x + 2 + dx, 38, "k"); H(x + dx, x + 3 + dx, 39, "k"); };
  leg(7, f < 4 ? -s * 2 : 0); leg(11, f < 4 ? s * 2 : 0);
  for (let y = 21; y <= 30; y++) H(6, 13, y, "N");
  for (let i = 0; i < 8; i++) { P(6 + i, 22 + i, "n"); P(13 - i, 22 + i, "n"); }
  H(6, 13, 30, "n"); H(6, 13, 21, "r"); P(5, 21, "Y"); P(14, 21, "Y");
  for (let y = 15; y <= 20; y++) H(7, 13, y, "s");
  H(7, 13, 14, "a"); V(7, 15, 17, "a"); P(10, 17, "k"); P(12, 17, "k"); H(10, 12, 19, "a");
  for (let y = 6; y <= 13; y++) H(7, 13, y, "k");
  H(6, 14, 14, "k"); H(7, 13, 12, "Y"); V(10, 2, 6, "r"); V(11, 3, 5, "r");
  if (o.snow) { H(7, 13, 6, "n"); H(5, 6, 21, "n"); }
  // near arm and the staff with its knob
  if (f === 5) { line(g, 13, 23, 17, 14, "N"); line(g, 14, 23, 18, 14, "N"); P(17, 13, "s"); P(18, 13, "s"); V(18, 2, 24, "W"); H(17, 19, 0, "Y"); H(17, 19, 1, "Y"); }
  else { const x = 17 + s, top = 9 + Math.abs(s) * 2; line(g, 13, 23, x - 1, 25, "N"); line(g, 13, 24, x - 1, 26, "N"); V(x, top, top + 24, "W"); P(x, 25, "s"); P(x - 1, 25, "s"); H(x - 1, x + 1, top - 1, "Y"); H(x - 1, x + 1, top - 2, "Y"); }
  line(g, 6, 22, 5, 28, "N"); P(5, 29, "s");
  return out(g);
}
const majorFrames = (o) => Array.from({ length: 6 }, (_, f) => major(f, o));
// The musicians in yellow oilskins (20 × 28, feet on row 27): frames 0-3 walk and play, 4 stand and play, 5 stand silent.
function player(kind, f, o = {}) {
  const g = grid(20, 28), [P, H, V] = pen(g), s = f < 4 ? [0, 1, 0, -1][f] : 0, silent = f === 5;
  const leg = (x, dx) => { line(g, x, 22, x + dx, 26, "H"); line(g, x + 1, 22, x + 1 + dx, 26, "H"); H(x + dx, x + 2 + dx, 27, "k"); };
  leg(6, -s * 2); leg(10, s * 2);
  for (let y = 12; y <= 22; y++) H(5, 13, y, "y");
  V(9, 13, 22, "Y"); P(10, 14, "Y"); P(10, 17, "Y"); P(10, 20, "Y");
  for (let y = 5; y <= 11; y++) H(6, 12, y, "s");
  P(9, 7, "k"); P(11, 7, "k"); V(6, 5, 8, "a");
  H(6, 12, 2, "y"); H(5, 13, 3, "y"); H(5, 14, 4, "Y"); H(5, 6, 5, "y"); V(5, 5, 8, "y");
  if (o.snow) { H(6, 12, 2, "n"); P(5, 12, "n"); }
  const arm = (x0, y0, x1, y1) => { line(g, x0, y0, x1, y1, "Y"); line(g, x0, y0 + 1, x1, y1 + 1, "y"); P(x1, y1, "s"); P(x1 + 1, y1, "s"); };
  if (kind === "drum") {
    for (let y = 18; y <= 23; y++) H(9, 17, y, y === 18 || y === 23 ? "d" : "n");
    for (let x = 10; x < 17; x += 3) line(g, x, 19, x + 1, 22, "r");
    H(9, 17, 17, "D");
    const up = f % 2 === 0 && !silent;
    arm(6, 14, 9, up ? 13 : 15); arm(12, 14, 14, up ? 16 : 13);
    if (!silent) { line(g, 10, up ? 12 : 14, 13, up ? 16 : 17, "W"); line(g, 15, up ? 15 : 12, 12, up ? 17 : 16, "W"); } else { H(10, 12, 16, "W"); H(14, 16, 16, "W"); }
  } else if (kind === "fife") {
    if (silent) { V(14, 15, 22, "D"); arm(12, 14, 14, 17); arm(6, 14, 7, 19); }
    else { H(10, 18, 9, "D"); P(12, 9, "k"); P(14, 9, "k"); arm(6, 14, 11, 10); arm(12, 14, 14, 10); }
  } else {
    if (silent) { for (let y = 16; y <= 20; y++) H(13, 15, y, "Y"); H(12, 16, 21, "y"); arm(12, 14, 13, 17); arm(6, 14, 7, 19); }
    else { H(11, 15, 9, "Y"); H(11, 15, 10, "Y"); V(16, 7, 12, "y"); V(17, 6, 13, "Y"); H(12, 14, 12, "Y"); V(12, 10, 12, "Y"); arm(6, 14, 11, 11); arm(12, 14, 14, 11); }
  }
  return out(g);
}
const playerFrames = (kind, o) => Array.from({ length: 6 }, (_, f) => player(kind, f, o));
// The long umbrella (21 × 46), the pole in column 10, the hand on it at row 40; 1: closed, carried upright.
function umbrellaFrame(who, closed, o = {}) {
  const g = grid(21, 46), [P, H, V] = pen(g), cols = who % 2 ? ["r", "y", "u", "e", "P"] : ["P", "O", "T", "p", "y"];
  V(10, 3, 45, "a");
  if (closed) {
    for (let y = 4; y <= 26; y++) { const w = y < 8 ? 1 : y < 22 ? 2 : 1; for (let x = 10 - w; x <= 10 + w; x++) P(x, y, cols[(x + 20) % 5]); }
    P(10, 2, "Y");
  } else {
    [[9, 11], [7, 13], [4, 16], [2, 18], [1, 19], [0, 20], [0, 20], [0, 20]].forEach(([a, b], i) => { for (let x = a; x <= b; x++) P(x, i + 2, cols[Math.floor((x * 5) / 21)]); });
    for (let x = 0; x <= 20; x += 4) P(x, 10, cols[Math.floor((x * 5) / 21)]);
    P(10, 0, "Y"); P(10, 1, "Y");
  }
  if (o.snow) { if (closed) P(10, 3, "n"); else { H(9, 11, 2, "n"); H(7, 13, 3, "n"); H(4, 6, 4, "n"); H(14, 16, 4, "n"); } }
  if (!o.bare) { H(9, 11, 40, "s"); H(9, 11, 41, "s"); P(10, 40, "a"); }
  return out(g);
}
const umbrellaFrames = (o) => [umbrellaFrame(0, false, o), umbrellaFrame(1, false, o), umbrellaFrame(0, true, o), umbrellaFrame(1, true, o)];
// The closed umbrella propped against a wall, ferrule down and the crook of its handle up (no hand on it).
function propped(snow) {
  const g = grid(21, 46), [P, H, V] = pen(g);
  V(10, 3, 45, "a"); H(11, 13, 2, "a"); P(13, 3, "a"); P(13, 4, "a");
  for (let y = 16; y <= 40; y++) { const w = y < 20 ? 1 : y < 36 ? 2 : 1; for (let x = 10 - w; x <= 10 + w; x++) P(x, y, ["P", "O", "T", "p", "y"][(x + 20) % 5]); }
  if (snow) P(10, 15, "n");
  return out(g);
}
const HERRING = [FISH];
const NOTE = [[".kk", ".k.", ".k.", "kk.", "kk."]];
// A gull's call: three curved strokes leaving the mouth.
const CALL = [["......N...", "...N...N..", "....N...N.", ".N..N...N.", ".N..N...N.", ".N..N...N.", "....N...N.", "...N...N..", "......N..."]];
const DROP = [["v.", "uv", "u."]];
const PUFF = [[".MMM..", "MCnnMM", "MCnnnM", ".MMMM."]];
// The trunk (18 × 14): 0 closed, 1 open with old clothes over the rim, 2 the fur coat gone, 3 the wig too.
function trunkFrame(v) {
  const g = grid(20, 16), [P, H, V] = pen(g);
  for (let y = 8; y <= 15; y++) H(2, 17, y, y === 8 || y === 15 ? "a" : "W");
  V(5, 8, 15, "a"); V(14, 8, 15, "a"); P(9, 11, "Y"); P(10, 11, "Y");
  if (!v) { H(3, 16, 5, "a"); H(2, 17, 6, "W"); H(2, 17, 7, "W"); V(5, 5, 7, "a"); V(14, 5, 7, "a"); return out(g); }
  for (let y = 0; y <= 5; y++) H(3, 16, y, y === 0 || y === 5 ? "a" : "b");
  V(5, 0, 7, "a"); V(14, 0, 7, "a");
  H(3, 16, 7, "k");
  H(3, 7, 6, "r"); V(3, 7, 12, "r"); V(4, 7, 11, "r"); H(8, 10, 6, "T"); V(17, 7, 10, "P"); V(18, 8, 11, "P"); H(14, 16, 6, "P");
  if (v < 2) { H(9, 14, 5, "F"); H(8, 15, 6, "F"); V(12, 7, 11, "F"); V(13, 7, 12, "f"); }
  if (v < 3) { H(6, 9, 4, "y"); H(6, 7, 5, "y"); }
  return out(g);
}
const TRUNK = [0, 1, 2, 3].map(trunkFrame);
// The fur coat and the wig held in the hands, the beads.
const COAT = [["..ffff..", ".FFFFFF.", "FFFffFFF", "FF.ff.FF", "FF.FF.FF", "F..FF..F", "...FF...", "..FFFF.."]];
const WIG = [["..yyy..", ".yyyyy.", "yy...yy", "yy...yy", "y.....y"]];
const BEADS = [["n...n", "n...n", ".n.n.", "..n.."]];
// Last year's hat on its wooden stand: 0 as it was, 1 with one more feather and flower; the loose feather is its own picture.
const standFrame = (extra, o) => { const g = grid(17, 22), [P, H, V] = pen(g); hatOn(g, CAST.grande.hat, 3, 2, { ...o, extra }); V(8, 9, 20, "W"); H(5, 11, 20, "a"); H(4, 12, 21, "a"); return out(g); };
// The loose feather (red), the one pinned on (white), and one hanging from a brim.
const FEATHER = [["..rr", ".rr.", ".r..", "rr..", "r..."], ["..nn", ".nn.", ".n..", "nn..", "n..."], [".r..", "rrr.", "rrr.", ".rr.", ".r.."]];
const PETAL = [[".pp.", "pyyp", "pyyp", ".pp."]];
// The red feather hanging from the hat on its stand (5 × 9).
const DANGLE = [["a....", ".a...", ".rn..", "rrnr.", ".rnr.", ".rnrr", "..nrr", "..rnr", "...r."]];
// A lamp on a post (8 × 34).
const LAMP = [(() => { const g = grid(9, 34), [P, H, V] = pen(g); H(2, 6, 0, "k"); H(1, 7, 1, "k"); for (let y = 2; y <= 6; y++) { H(2, 6, y, "L"); P(2, y, "k"); P(6, y, "k"); } H(2, 6, 7, "k"); V(4, 8, 32, "H"); H(2, 6, 33, "H"); return out(g); })()];
// A cat (14 × 9), facing right: 0, 1 walking, 2 sniffing (nose up).
const CAT = [
  ["..........k.k.", "..........kkk.", "k.........kekk", "k.........kkk.", ".k..kkkkkkkk..", "..kkkkkkkkkk..", "...kkkkkkkkk..", "...k.k...k.k..", "...k.k...k.k.."],
  ["..........k.k.", "..........kkk.", ".k........kekk", "k.........kkk.", "k...kkkkkkkk..", ".kkkkkkkkkkk..", "...kkkkkkkkk..", "....kk....kk..", "...k...k.k...k"],
  ["..........k.kk", "..........kkkk", "k.........kkek", "k........kkkk.", ".k..kkkkkkk...", "..kkkkkkkkk...", "...kkkkkkkk...", "...k.k...k.k..", "...k.k...k.k.."],
];
// Up on its hind legs, the nose to what hangs above (the last frame); the others stand on the same floor.
const CAT_UP = ["..........k.k.", "..........kkk.", "..........kekk", "..........kkk.", ".........kkk..", "........kkkk.k", ".......kkkkkk.", "......kkkkk...", ".....kkkkk....", ".....kkkk.....", "....kkkk......", ".k..kkkk......", "k...kk.kk.....", ".kkkk..kk....."];
const CATS = [...CAT.map((f) => [...Array(5).fill(".".repeat(14)), ...f]), CAT_UP];
// A gull (16 × 12), facing right: 0, 1 flying, 2 standing, 3 head tilted, 4 stepping.
const GULL = (() => {
  const make = (f) => {
    const g = grid(16, 12), [P, H, V] = pen(g);
    H(3, 10, 6, "n"); H(3, 11, 7, "n"); H(4, 10, 8, "n"); H(1, 4, 7, "G"); P(0, 7, "k");
    const hx = f === 3 ? 1 : 0;
    H(10, 12, 3 + hx, "n"); H(10, 13, 4 + hx, "n"); H(10, 12, 5, "n"); P(12, 3 + hx * 2, "k"); H(13 + hx, 15, 4 + hx * 2, "O");
    if (f === 0) { line(g, 6, 6, 3, 1, "G"); line(g, 8, 6, 5, 1, "G"); } else if (f === 1) { line(g, 6, 8, 3, 11, "G"); line(g, 8, 8, 5, 11, "G"); } else { H(4, 9, 6, "G"); H(3, 8, 7, "G"); V(6, 9, 11, "O"); V(f === 4 ? 10 : 8, 9, 11, "O"); H(6, 7, 11, "O"); H(f === 4 ? 10 : 8, f === 4 ? 11 : 9, 11, "O"); }
    return out(g);
  };
  return [0, 1, 2, 3, 4].map(make);
})();
// A house door with its lamp (26 × 38).
const DOORWAY = [(() => {
  const g = grid(26, 38), [P, H, V] = pen(g);
  for (let y = 4; y <= 37; y++) H(0, 25, y, y % 5 === 0 ? "d" : "r");
  H(0, 25, 3, "H");
  for (let y = 11; y <= 37; y++) H(5, 18, y, "N");
  H(5, 18, 10, "D"); V(4, 10, 37, "D"); V(19, 10, 37, "D"); P(16, 25, "Y"); H(8, 10, 15, "u"); H(13, 15, 15, "u"); H(8, 10, 16, "u"); H(13, 15, 16, "u");
  H(21, 24, 12, "k"); for (let y = 13; y <= 16; y++) H(21, 24, y, "L"); H(21, 24, 17, "k");
  return out(g);
})()];
// The balcony: a plain wall with a tall window above the floor (rows 0 to 25; the floor's top at row 26) and a shuttered
// one below, and the stone balcony's railing and floor (the front).
const wallFrame = (rows) => {
  const g = grid(44, rows), [P, H, V] = pen(g);
  for (let y = 0; y < rows; y++) H(1, 42, y, y === 0 ? "E" : "D");
  for (let y = 4; y <= 25; y++) H(12, 31, y, "N");
  V(21, 4, 25, "E"); V(22, 4, 25, "E"); H(12, 31, 12, "E"); H(11, 32, 3, "E"); V(11, 3, 25, "E"); V(32, 3, 25, "E"); H(13, 19, 5, "u"); V(14, 5, 18, "u");
  for (let y = 38; y <= rows - 8; y++) H(16, 27, y, y % 3 ? "W" : "a");
  H(15, 28, 37, "E"); H(15, 28, rows - 7, "E");
  return out(g);
};
const WALL = [wallFrame(80)];
const rail = (snow) => [(() => {
  const g = grid(50, 16), [P, H, V] = pen(g);
  H(0, 49, 0, snow ? "n" : "E"); H(0, 49, 1, "E");
  for (let x = 1; x < 49; x += 4) { V(x, 2, 10, "D"); V(x + 1, 2, 10, "E"); }
  H(0, 49, 11, "D"); H(0, 49, 12, "D"); H(0, 49, 13, "E"); H(5, 8, 14, "E"); H(41, 44, 14, "E"); P(6, 15, "E"); P(43, 15, "E");
  return out(g);
})()];
// A pair of sleeved hands over the railing (17 × 14): 0 holding a herring, 1 thrown out toward those below, 2 empty.
const HANDS = [0, 1, 2].map((f) => {
  const g = grid(17, 14), [, H] = pen(g);
  for (const [x0, x1] of f === 1 ? [[4, 0], [13, 8]] : [[3, 3], [13, 13]]) {
    const y1 = f === 1 ? 4 : 8;
    for (const t of [-1, 0, 1]) line(g, x0 + t, 13, x1 + t, y1 + 1, "H");
    H(x1 - 1, x1 + 1, y1, "n"); for (let y = y1 - 3; y < y1; y++) H(x1 - 1, x1 + 1, y, "s");
  }
  return f ? out(g) : stamp(out(g), FISH, 4, 1);
});
// The bandstand (58 × 50): a round platform with a railing and a pointed roof on thin posts; the floor's top is row 42.
const bandstand = (snow) => [(() => {
  const g = grid(62, 56), [P, H, V] = pen(g);
  for (let y = 2; y <= 12; y++) { const w = (y - 2) * 3; H(30 - w, 31 + w, y, y % 3 ? "T" : "e"); if (snow && y < 9) { P(30 - w, y, "n"); P(31 + w, y, "n"); P(29 - w + 2, y, "n"); P(29 + w, y, "n"); } }
  P(30, 0, "Y"); P(31, 0, "Y"); P(30, 1, "Y"); P(31, 1, "Y"); H(0, 61, 13, snow ? "n" : "D");
  for (const x of [3, 19, 42, 58]) V(x, 14, 47, "H");
  H(2, 59, 38, "D");
  for (let x = 4; x <= 58; x += 5) V(x, 39, 47, "H");
  H(1, 60, 48, "D"); H(1, 60, 49, "W"); for (let y = 50; y <= 55; y++) H(3, 58, y, y % 3 ? "W" : "a");
  return out(g);
})()];
// The house of the ball (108 × 60): a tall door with warm light, lamps on a string, a hatch with two shelves of hats on a
// pale wall: three on the upper one, the lower one's two places (left and right of the woman) for those handed in.
const ballHouse = (snow) => [(() => {
  const g = grid(108, 60), [P, H, V] = pen(g);
  for (let y = 3; y <= 59; y++) H(0, 107, y, "H");
  H(0, 107, 2, snow ? "n" : "k"); if (snow) H(0, 107, 1, "n");
  for (let y = 12; y <= 59; y++) H(3, 59, y, y > 55 ? "l" : "L");
  V(2, 11, 59, "D"); V(60, 11, 59, "D"); H(2, 60, 11, "D");
  for (let y = 11; y <= 47; y++) H(63, 103, y, "D");
  H(62, 104, 10, "W"); V(62, 10, 47, "W"); V(104, 10, 47, "W"); H(61, 105, 46, "W"); H(61, 105, 47, "W");
  H(63, 103, 22, "W"); H(63, 76, 36, "W"); H(90, 103, 36, "W");
  ["dame", "boa", "fleurs"].forEach((who, i) => hatOn(g, who, 65 + i * 13, 15, {}));
  for (let x = 1; x <= 107; x += 8) { P(x, 6, "k"); P(x + 4, 7, "k"); P(x, 7, "y"); P(x, 8, "y"); H(x + 1, x + 3, 6, "k"); H(x + 5, x + 7, 6, "k"); }
  return out(g);
})()];
// The woman at the hatch (28 × 18, down to the counter): 0 waiting, 1 hands out to the right, 2 before her, 3 up to the
// shelf on the right, 4 to the one on the left.
const HATCH = [0, 1, 2, 3, 4].map((f) => {
  const g = grid(28, 18), [P, H, V] = pen(g);
  H(11, 16, 1, "a"); H(10, 17, 2, "a"); for (let y = 3; y <= 8; y++) H(11, 16, y, "s"); V(10, 3, 7, "a"); V(17, 3, 7, "a"); P(12, 5, "k"); P(15, 5, "k"); H(13, 14, 7, "Q");
  for (let y = 9; y <= 17; y++) H(10, 17, y, "v"); H(12, 15, 9, "n");
  const arm = (x0, x1, y1) => { line(g, x0, 11, x1, y1, "u"); line(g, x0, 12, x1, y1 + 1, "v"); H(x1 - 1, x1, y1, "s"); H(x1 - 1, x1, y1 + 1, "s"); };
  const down = (x) => { V(x, 11, 16, "v"); P(x, 17, "s"); };
  if (!f) { down(9); down(18); }
  if (f === 1) { arm(17, 22, 10); arm(11, 21, 12); }
  if (f === 2) { arm(17, 16, 11); arm(11, 13, 11); }
  if (f === 3) { down(9); arm(17, 21, 6); }
  if (f === 4) { down(18); arm(11, 7, 6); }
  return out(g);
});
const CAPES = { cape: true, wet: true };
const ART = {
  ...Object.fromEntries(KINDS.map((k) => [k, { frames: revellerFrames(k, {}), pal: DK_PAL }])),
  major: { frames: majorFrames({}), pal: DK_PAL }, drum: { frames: playerFrames("drum", {}), pal: DK_PAL }, fife: { frames: playerFrames("fife", {}), pal: DK_PAL }, horn: { frames: playerFrames("horn", {}), pal: DK_PAL },
  umbrella: { frames: umbrellaFrames({}), pal: DK_PAL }, herring: { frames: HERRING, pal: DK_PAL }, note: { frames: NOTE, pal: DK_PAL, ring: false }, cry: { frames: CALL, pal: DK_PAL, ring: false }, drop: { frames: DROP, pal: DK_PAL, ring: false }, puff: { frames: PUFF, pal: DK_PAL, ring: false },
  trunk: { frames: TRUNK, pal: DK_PAL }, coat: { frames: COAT, pal: DK_PAL }, wig: { frames: WIG, pal: DK_PAL }, beads: { frames: BEADS, pal: DK_PAL }, stand: { frames: [standFrame(false, {}), standFrame(true, {})], pal: DK_PAL }, feather: { frames: FEATHER, pal: DK_PAL }, dangle: { frames: DANGLE, pal: DK_PAL }, petal: { frames: PETAL, pal: DK_PAL }, lamp: { frames: LAMP, pal: DK_PAL }, cat: { frames: CATS, pal: DK_PAL }, gull: { frames: GULL, pal: DK_PAL }, doorway: { frames: DOORWAY, pal: DK_PAL },
  wall: { frames: WALL, pal: DK_PAL }, rail: { frames: rail(false), pal: DK_PAL }, hands: { frames: HANDS, pal: DK_PAL }, bandstand: { frames: bandstand(false), pal: DK_PAL }, ball: { frames: ballHouse(false), pal: DK_PAL }, hatch: { frames: HATCH, pal: DK_PAL },
};
const sprites = lazyArt(ART);
// Pictures for a weather or a moment of the story, painted when first needed.
const MADE = new Map();
const made = (key, frames) => { let s = MADE.get(key); if (!s) MADE.set(key, (s = paint(frames(), 2, true, DK_PAL))); return s; };
const bodyOf = (who, o) => made(`${who}|${JSON.stringify(o)}`, () => revellerFrames(who, o));
const hatSprite = (who, o = {}) => made(`hat-${who}|${JSON.stringify(o)}`, () => [hatFrame(who, o)]);

// ---- the story
// Which scene plays: a pure function of the context and of what the date has seen.
function plan(ctx, st = {}) {
  const p = ctx.phase, early = p === "dawn" || (p === "night" && ctx.rising === true);
  let scene;
  if (ctx.part === "lead") scene = p === "morning" || p === "afternoon" || p === "dusk" ? "trunk" : "stand";
  else if (early) scene = "door";
  else if (p === "morning") scene = "gather";
  else if (p === "dusk") scene = "rigodon";
  else if (p === "night") scene = "ball";
  else scene = ctx.dayIndex === 0 && st.last === "band" ? "herrings" : "band";
  const f = ctx.family, c = ctx.condition || "";
  const storm = f === "storm", rain = f === "rain" || storm;
  const W = {
    rain, storm, wind: windOf(ctx) === 2 || c.startsWith("windy"), snow: f === "snow", freezing: ctx.band === "freezing", fog: f === "fog", hot: ctx.band === "hot",
    lamps: lampsLit(ctx),
  };
  // In a storm nobody stands at the balcony: the band plays again in its place, quicker.
  const quick = scene === "herrings" && storm;
  return { scene: quick ? "band" : scene, slot: scene, quick, extra: ctx.part === "lead" && p === "night" && !early, ...W };
}
// The scenes a context may play (the Sunday afternoon has two, in turn).
const sceneOf = (ctx) => [...new Set([plan(ctx).scene, plan(ctx, { last: "band" }).scene])];
// What the weather does to a reveller's picture.
const lookOf = (W) => ({ ...(W.rain ? CAPES : {}), ...(W.hot ? { arm: true } : {}), ...(W.wind ? { wind: true } : {}), ...(W.snow ? { snow: true } : {}) });
// The formation: how far behind the head each one walks (px), and which row. full: a card of 260 px; small: 200 px.
function formation(full) {
  const F = [{ k: "major", off: 0 }, { k: "drum", off: 34 }];
  if (full) F.push({ k: "fife", off: 62 }, { k: "horn", off: 90 });
  const back = [["boa", 148], ["dame", 182], ["fleurs", 216]], front = [["grande", 126], ["patch", 160], ["frac", 194]];
  if (full) F.push(...back.map(([who, off]) => ({ k: who, off, row: 1 })), ...front.map(([who, off]) => ({ k: who, off, row: 0 })));
  else F.push({ k: "grande", off: 70, row: 0 }, { k: "patch", off: 98, row: 0 }, { k: "frac", off: 126, row: 0 });
  // the umbrellas: the outer one of each row (the front row's first, the back row's last)
  for (const m of F) if (m.k === "grande" || (full && m.k === "fleurs")) m.umb = m.k === "grande" ? 1 : -1;
  return F;
}

// ---- the stage
const MAJOR = { name: "drummajor" }; // the actor the live self-test looks for
const NEED = { band: 260, herrings: 200, rigodon: 200, ball: 200, trunk: 200, gather: 170, stand: 140, door: 140 };
const ROOM = { band: 100, herrings: 130, rigodon: 110, ball: 100, trunk: 100, gather: 90, stand: 70, door: 80 };
// The card a scene plays on (the leg along its top), or the bottom of the screen.
function stage(run, scene) {
  const cards = DECOR.forPass(run.owner), need = NEED[scene];
  const pick = (w) => pickCard(cards, w, { room: ROOM[scene], rnd: () => 0.3 });
  const c = pick(need) || (scene === "band" ? pick(200) : null); // a band of fewer on a card of 200 to 260 px
  if (!c) return { card: null, l: 0, r: innerWidth, y: innerHeight - 3, width: innerWidth };
  return { card: c, l: c.l, r: c.r, y: c.top - (c.cap ? 2 : 0), width: c.r - c.l };
}
// An actor of the scene, fixed to the screen or tied to its card; dressed for the weather (no umbrella place: the show's own).
function figure(X, sp, name, o = {}) {
  const a = X.C.actor(sp, name, { speed: o.speed || X.speed, cycle: 520 });
  if (o.z) a.el.style.zIndex = o.z;
  if (o.person) LOOKS.dress(X.run, a.el, LOOKS.of(X.ctx), { umbrella: null, sweat: false }); // the breath is the show's own
  if (o.person && X.W.freezing) dkBreath(X, a, o.puff || [10, 28], !o.puff);
  return a;
}
// Breath in the frost: a puff with a blue-grey edge, beside the mouth and a little below it (at [ahead of the middle,
// down from the top] in the figure's box, so it walks and turns with the figure; never up over the eyes).
// How far a reveller's mouth moves with its pose: [ahead, down].
const MOUTH = { [FR.kneel]: [0, 12], [FR.raise]: [0, 12], [FR.stoop]: [6, 6], [FR.push]: [8, 4], [FR.push2]: [8, 4], [FR.back]: [-6, 0], [FR.back2]: [-6, 0], [FR.laugh]: [0, 2], [FR.danceB]: [0, -2], [FR.hug]: [4, 0] };
function dkBreath(X, a, [mx, my], posed) {
  const tick = () => {
    if (X.C.halted || X.run.dead || X.over || !a.el.isConnected) return;
    if (shown(a.el)) {
      const img = a.el.querySelector("img.st"), f = posed && img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.w) : -1;
      const [px, py] = MOUTH[f] || [0, 0];
      const el = frameEl(X.S.puff, 0, a.w / 2 + mx + px, my + py, { attrs: 'data-dk="breath"', style: "z-index:6;" });
      a.el.fl.appendChild(el);
      X.extra.push(el);
      X.run.fx(el, [{ transform: "translate(0px,0px)", opacity: 0 }, { transform: "translate(1px,0px)", opacity: 1, offset: 0.2 }, { transform: "translate(5px,2px)", opacity: 0 }], { duration: 1300, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
    }
    X.run.later(1500, tick);
  };
  X.run.later(300 + Math.random() * 900, tick);
}
const person = (X, who, o = {}) => { const a = figure(X, bodyOf(who, { ...lookOf(X.W), ...(o.look || {}) }), who, { ...o, person: true }); a.who = who; return a; };
const musician = (X, kind, o = {}) => figure(X, X.W.snow ? made(`${kind}-snow`, () => playerFrames(kind, { snow: true })) : X.S[kind], kind === "drum" || kind === "fife" || kind === "horn" ? kind : "player", { ...o, person: true, puff: [8, 22] });
// Fade an actor or a thing in or out.
const fadeTo = (X, el, a, b, ms = 500) => { el.style.opacity = String(b); return X.run.fx(el, [{ opacity: a }, { opacity: b }], { duration: ms }); };
// Put a thing of the scene down where it is from the start (its bottom centre at x, y).
function thing(X, sp, name, x, y, o = {}) {
  const a = X.C.actor(sp, name);
  if (o.z) a.el.style.zIndex = o.z;
  X.C.place(a, x, y, o.d || 1);
  if (o.f) X.C.pose(a, o.f);
  if (o.hidden) a.el.style.opacity = "0"; // no fade running that would show it
  else fadeTo(X, a.el, 0, 1, o.ms || 400);
  return a;
}
// A soft wide disc (fog) or a warm glow round a lamp, at (x, y) of its picture.
function lampGlow(X, a, x, y) {
  if (!X.W.lamps) return;
  a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(X.W.fog ? 70 : 34, x, y, X.W.fog ? { opacity: 0.75, attrs: 'data-dk="disc"' } : { opacity: 0.8 }));
}
// The long umbrella in a figure's hand; side 1: to its front, -1: behind it.
function umbrella(X, a, side, n = 0) {
  const f = n + (X.W.storm ? 2 : 0), sp = X.W.snow ? made("umbrella-snow", () => umbrellaFrames({ snow: true })) : X.S.umbrella;
  const hand = side > 0 ? a.w - 3 : 3;
  const el = wearFrame(a.el, sp, hand - sp.w / 2, a.h - 22 - 90, "long-umbrella", f);
  a.umb = { el, hand };
  if (X.W.rain) drops(X, a, hand);
  return el;
}
function drops(X, a, hand) {
  const tick = () => {
    if (X.C.halted || X.run.dead || !a.el.isConnected) return;
    const p = actorAt(a.el);
    if (p && shown(a.el)) rise(X.run, X.run.stage, X.S.drop, p.left + (p.d < 0 ? a.w - hand : hand) + (Math.random() - 0.5) * 34, p.top + a.h - 76, { up: -26, ms: 700, dx: -4 });
    X.run.later(260, tick);
  };
  X.run.later(200, tick);
}
// A sound mark rising by a figure.
function looseFeather(X, a) {
  const p = actorAt(a.el);
  if (!p || !shown(a.el) || X.C.halted) return;
  const el = frameEl(X.S.feather, 0, p.x - X.S.feather.w / 2, p.top - 4, { attrs: 'data-dk="loose"' });
  X.run.stage.appendChild(el);
  X.extra.push(el);
  X.run.fx(el, [{ transform: "translate(0px,0px) rotate(0deg)", opacity: 1 }, { transform: "translate(-60px,-18px) rotate(-120deg)", opacity: 1, offset: 0.6 }, { transform: "translate(-120px,-6px) rotate(-260deg)", opacity: 0 }], { duration: 2400, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
}
function note(X, a, sp, dx, dy) {
  const p = actorAt(a.el);
  if (p && shown(a.el) && !X.C.halted) rise(X.run, X.run.stage, sp || X.S.note, p.x + dx * p.d, p.top + dy, { up: 22, ms: 1300, dx: p.d * 8 });
}
// Somebody comes onto the card at its end, standing on its top edge, fading in, and walks to x; `pose` while walking.
async function enter(X, a, x, o = {}) {
  const { C } = X, d = X.dir, x0 = o.from != null ? o.from : X.end(-d);
  C.place(a, x0, o.y != null ? o.y : X.y, d);
  C.pose(a, o.stand != null ? o.stand : FR.free, d);
  if (X.W.fog) {
    a.el.fr.style.opacity = "0";
    fadeTo(X, a.el, 0, 1, 500); // the umbrella first, then whoever holds it
    if (!(await C.wait(600))) return false;
    fadeTo(X, a.el.fr, 0, 1, 600);
  } else fadeTo(X, a.el, 0, 1, 450);
  return walk(X, a, x, o);
}
function walk(X, a, x, o = {}) {
  const { C } = X, g = X.st.card ? { c: X.st.card, y: a.y } : null;
  const p = C.walk(a, g, x);
  if (o.cycle) C.cycle(a, o.cycle[0], o.cycle[1], 520);
  return p.then((ok) => { if (ok) C.pose(a, o.stand != null ? o.stand : FR.free, o.face || a.d); return ok; });
}
// On to the other end and gone, fading.
async function goOn(X, a, o = {}) {
  const to = o.to != null ? o.to : X.end(X.dir);
  if (!(await walk(X, a, to, o))) return false;
  fadeTo(X, a.el, 1, 0, 450);
  return X.C.wait(470);
}
const LINK = { cycle: [FR.link, 4], stand: FR.st };

// The band: the drum major, drums and fifes, two rows arm in arm; the push; on behind the fifes.
async function band(X) {
  const { C, run, W } = X, full = !!X.st.card && X.st.width >= 260, F = formation(full), dir = X.dir;
  const tail0 = Math.max(...F.map((m) => m.off));
  const x0 = X.end(-dir);
  // where the head halts: the whole band on the card, about its middle on a wide one
  const span = Math.abs(X.end(dir) - x0);
  const k = Math.max(1, Math.min(1.25, (span - 10) / tail0)); // a wider card gives everybody more room
  F.forEach((m) => (m.off *= k));
  const tail = tail0 * k, H = x0 + dir * Math.max(tail + 4, Math.min(span - 6, span / 2 + tail / 2));
  const ord = [...F].sort((a, b) => (b.row || 0) - (a.row || 0)); // the back row drawn first
  for (const m of ord) {
    const z = m.row === 1 ? 1 : 3;
    if (m.k === "major") m.a = figure(X, W.snow ? made("major-snow", () => majorFrames({ snow: true })) : X.S.major, MAJOR.name, { z, person: true, puff: [8, 40] });
    else if (X.S[m.k] && !CAST[m.k]) m.a = musician(X, m.k, { z });
    else {
      // the free hand of the row's other end holds the hat in the wind
      const hold = W.wind && (m.k === "frac" || m.k === "boa" || !full);
      m.a = person(X, m.k, { z, look: hold ? { hold: true } : undefined });
      if (m.umb) umbrella(X, m.a, m.umb, m.row || 0);
    }
    m.y = X.y - (m.row === 1 ? 30 : 0);
    m.a.el.style.opacity = "0";
  }
  const head = F[0];
  const walkOf = (m) => (m.row != null ? LINK : { stand: 4, cycle: [0, 4] });
  const playing = [];
  const sound = () => {
    if (C.halted || run.dead || X.over) return;
    for (const m of F) if (playing.includes(m.k) && Math.random() < 0.7) note(X, m.a, null, 8, 4);
    run.later(520, sound);
  };
  playing.push("drum", "fife", "horn");
  run.later(900, sound);
  await $(Promise.all(F.map(async (m) => {
    if (!(await C.wait((m.off / X.speed) * 1000))) return false;
    return enter(X, m.a, H - dir * m.off, { y: m.y, from: x0, ...walkOf(m), stand: m.row != null ? FR.st : 4 });
  })));
  // the push: the staff goes up, the horn plays, the second row pushes, the first holds
  if (W.wind) looseFeather(X, F.find((m) => m.k === "grande").a);
  playing.length = 0;
  playing.push("horn");
  C.pose(head.a, 5);
  for (const m of F) if (m.k !== "major" && m.row == null) C.pose(m.a, m.k === "horn" ? 4 : 5);
  await $(C.wait(700));
  X.beat = "push";
  const rows = F.filter((m) => m.row != null), arms = [];
  for (const m of rows) if (m.row === 1) C.pose(m.a, FR.push); else C.pose(m.a, FR.back);
  // the second row draws back and up as it leans in, so that no head in front hides a face
  const lean = (dx, dy) => Promise.all(rows.filter((m) => m.row === 1).map((m) => { const a = m.a, from = C.at(a, a.x, a.y); a.x += dx; a.y += dy; return C.move(a.el, [from, C.at(a, a.x, a.y)], 250); }));
  await $(lean(-dir * 14, -4));
  // each one behind reaches down over the one in front of him: a hand on that back
  rows.filter((m) => m.row === 1).forEach((m, i) => {
    const front = rows.filter((n) => n.row === 0)[i];
    // a short arm bent at the elbow, from the shoulder (below the chin) to the shoulder of the one in front
    // (where they are drawn: the one with the umbrella may be held lower, under the weather strip)
    const b = actorAt(m.a.el) || m.a, f = actorAt(front.a.el) || front.a;
    const from = [b.x + dir * 11, b.y - 23], to = [f.x - dir * 12, f.y - 36];
    const pts = [from, [(from[0] + to[0]) / 2 - dir * 4, (from[1] + to[1]) / 2 + 5], to];
    const left = Math.min(...pts.map((q) => q[0])), top = Math.min(...pts.map((q) => q[1])), coat = CAST[m.k].coat;
    const [sh, el, ha] = pts.map(([x, y]) => [Math.round((x - left) / 2) + 1, Math.round((y - top) / 2) + 1]);
    const sp = made(`push-${coat}-${sh}-${el}-${ha}`, () => {
      const g = grid(Math.max(sh[0], el[0], ha[0]) + 3, Math.max(sh[1], el[1], ha[1]) + 3), [, Hz] = pen(g);
      for (const t of [0, 1]) { line(g, sh[0], sh[1] + t, el[0], el[1] + t, coat); line(g, el[0], el[1] + t, ha[0], ha[1] + t, coat); }
      for (let y = ha[1] - 1; y <= ha[1] + 1; y++) Hz(ha[0] - 1, ha[0] + 1, y, "s");
      return [out(g)];
    });
    const arm = C.actor(sp, "pusharm");
    arm.el.style.zIndex = 4;
    C.place(arm, left - 4 + sp.w / 2, top - 4 + sp.h - 2, 1);
    arms.push(arm);
  });
  let jog = 0;
  const shake = () => {
    if (C.halted || run.dead || X.pushing !== "push") return;
    jog++;
    for (const m of rows) C.pose(m.a, m.row === 1 ? (jog % 2 ? FR.push2 : FR.push) : jog % 2 ? FR.back2 : FR.back);
    run.later(300, shake);
  };
  X.pushing = "push";
  run.later(300, shake);
  await $(C.wait(W.storm || X.P.quick ? 2600 : 4200));
  X.pushing = "";
  arms.forEach((a) => fadeTo(X, a.el, 1, 0, 200));
  await $(C.wait(200));
  await $(lean(dir * 14, 4));
  // the staff goes down: everybody straightens up, laughs, and walks on behind the fifes
  X.beat = "on";
  playing.push("drum", "fife");
  C.pose(head.a, 4);
  for (const m of rows) C.pose(m.a, FR.laugh);
  await $(C.wait(1100));
  for (const m of F) C.pose(m.a, m.row != null ? FR.st : 4);
  const x1 = X.end(dir);
  await $(Promise.all(F.map((m) => goOn(X, m.a, { to: x1 - 0 * m.off, ...walkOf(m), stand: m.row != null ? FR.st : 4 }))));
  X.over = true;
  return true;
}

// The herrings: four look up at the balcony; sleeved hands; one, two, and the third lands on a hat.
async function herrings(X) {
  const { C, run, W, S } = X, side = X.dir; // the balcony stands at the end away from where they come in
  const bx = side > 0 ? X.st.r - 48 : X.st.l + 48, room = X.st.card && X.st.card.room != null ? X.st.card.room : 200;
  const floor = 2 * Math.round(Math.max(64, Math.min(108, room - 62)) / 2); // its floor two persons up, lower where the card has less room
  const wall = thing(X, made(`wall-${floor}`, () => [wallFrame(floor / 2 + 26)]), "balcony", bx, X.y, { z: 1 });
  const railing = thing(X, W.snow ? made("rail-snow", () => rail(true)) : S.rail, "balcony-rail", bx, X.y - floor + 10, { z: 3 });
  const hands = [-22, 22].map((dx) => { const h = thing(X, S.hands, "hands", bx + dx, X.y - floor - 14, { z: 4, hidden: true }); return h; });
  if (W.snow) wall.el.fl.insertAdjacentHTML("beforeend", '<div style="position:absolute;left:0;top:0;width:100%;height:3px;background:#fff"></div>');
  const names = ["frac", "patch", "grande", "boa"], A = names.map((who) => person(X, who, { z: 4 }));
  const gap = Math.min(50, (X.st.width - 122) / 3), xs = [0, 1, 2, 3].map((i) => bx - side * (68 + i * gap));
  A.forEach((a) => (a.el.style.opacity = "0"));
  await $(Promise.all(A.map(async (a, i) => (await C.wait(i * 800)) && enter(X, a, xs[i], { cycle: [0, 4] }))));
  A.forEach((a) => C.pose(a, FR.up, side));
  await $(C.wait(700));
  X.beat = "hands";
  hands.forEach((h) => { fadeTo(X, h.el, 0, 1, 500); run.fx(h.el.sq, [{ transform: "translateY(10px)" }, { transform: "translateY(0px)" }], { duration: 600 }); });
  await $(C.wait(1500));
  // down behind the railing, and up again with the next one
  const slide = (h, a, b) => run.fx(h.el.sq, [{ transform: `translateY(${a}px)` }, { transform: `translateY(${b}px)` }], { duration: 450, fill: "forwards" });
  const load = async (h) => { h.el.style.zIndex = 2; slide(h, 0, 20); fadeTo(X, h.el, 1, 0, 450); await $(C.wait(470)); C.pose(h, 0); slide(h, 20, 0); fadeTo(X, h.el, 0, 1, 450); await $(C.wait(500)); h.el.style.zIndex = 4; };
  // out of the hands over the railing, in an arc, to the raised hands (or onto a hat)
  const throwTo = async (k, i, hat) => {
    const a = A[i], h = hands[k];
    C.pose(h, 1);
    const from = { x: h.x - side * 10, y: h.y - 20 }, to = { x: a.x, y: a.y - (hat ? 63 : 25) };
    X.beat = "flying";
    const flight = C.toss(S.herring, 0, from, to, 58, 1300, { mid: true, spin: side * -14, keep: true, attrs: 'data-dk="herring"' });
    run.stage.lastElementChild.style.zIndex = 8;
    await $(C.wait(350));
    C.pose(h, 2);
    const el = await $(flight);
    if (hat) wearFrame(a.el, S.herring, 12, -6, "fish-hat");
    else C.pose(a, FR.catch, side);
    el.remove();
  };
  await throwTo(0, 2);
  await $(C.wait(1100));
  await load(hands[1]);
  await throwTo(1, 3);
  await $(C.wait(1100));
  await load(hands[0]);
  await throwTo(0, 0, true);
  await $(C.wait(800));
  // the catchers hold their fish up; the one with the fish on the hat has not noticed, the neighbour points
  X.beat = "held";
  const up = [2, 3].map((i) => { C.pose(A[i], FR.show, side); return wearFrame(A[i].el, S.herring, 29, 6, "fish"); });
  C.pose(A[0], FR.st, side);
  C.pose(A[1], FR.point, side);
  await $(C.wait(3600));
  up.forEach((w) => w.remove());
  [2, 3].forEach((i) => C.pose(A[i], FR.fish, side));
  C.pose(A[1], FR.laugh, side);
  hands.forEach((h) => fadeTo(X, h.el, 1, 0, 700));
  await $(C.wait(1400));
  A.forEach((a) => C.pose(a, a === A[2] || a === A[3] ? FR.fish : FR.free, -side));
  // they go back the way they came, the fish under their arms
  await $(Promise.all(A.map(async (a, i) => (await C.wait((3 - i) * 500)) && goOn(X, a, { to: X.end(-side), stand: a === A[2] || a === A[3] ? FR.fish : FR.free, cycle: a === A[2] || a === A[3] ? [FR.fish, 1] : [0, 4] }))));
  [wall, railing].forEach((t) => fadeTo(X, t.el, 1, 0, 700));
  await $(C.wait(800));
  return true;
}

// The round: the musicians on the bandstand, the revellers round it, the last song on one knee.
async function rigodon(X) {
  const { C, run, W, S } = X, st = X.st, full = st.width >= 260, card = !!st.card;
  const cx = (st.l + st.r) / 2, y = X.y;
  let stand = null;
  const players = [];
  if (card) {
    stand = thing(X, W.snow ? made("bandstand-snow", () => bandstand(true)) : S.bandstand, "bandstand", cx, y, { z: 2 });
    (full ? ["drum", "fife", "horn"] : ["drum", "fife", "horn"]).forEach((k, i) => {
      const a = musician(X, k, { z: 2 });
      C.place(a, cx + (i - 1) * 32, y - 18, 1);
      C.pose(a, 4);
      fadeTo(X, a.el, 0, 1, 500);
      players.push(a);
    });
    // the front rail of the platform, before the players' feet
    const front = thing(X, made("stand-front", () => [bandstand(W.snow)[0].slice(46)]), "bandstand-front", cx, y, { z: 2 });
    front.el.dataset.dk = "front";
  }
  const names = full && card ? KINDS : card ? ["grande", "patch", "frac", "boa"] : ["grande", "patch", "frac"];
  if (!card) // along the bottom: the drum and the drum major play in the middle of the small ring
    [["drum", -20], ["major", 20]].forEach(([k, dx]) => {
      const a = k === "drum" ? musician(X, k, { z: 2 }) : figure(X, X.S.major, MAJOR.name, { z: 2, person: true, puff: [8, 40] });
      C.place(a, cx + dx, y - 8, 1);
      C.pose(a, 4);
      fadeTo(X, a.el, 0, 1, 500);
      players.push(a);
    });
  const n = names.length, rx = card ? Math.min(76, st.width / 2 - 26) : 70, ry = card ? 9 : 6;
  // the ring is walked close together: a chain, GAP px of the way apart, each arm on the next one's shoulder
  const GAP = 30, way = [0];
  for (let i = 1; i <= 360; i++) way.push(way[i - 1] + Math.hypot(rx * (Math.cos((i * Math.PI) / 180) - Math.cos(((i - 1) * Math.PI) / 180)), ry * (Math.sin((i * Math.PI) / 180) - Math.sin(((i - 1) * Math.PI) / 180))));
  const angle = (d) => { const L = way[360], m = ((d % L) + L) % L; return (way.findIndex((v) => v >= m) * Math.PI) / 180; };
  const spot = (t) => ({ x: cx + rx * Math.cos(t), y: y - ry + ry * Math.sin(t) });
  const A = names.map((who) => person(X, who, { z: 3 }));
  let gone = way[90] - (GAP * (n - 1)) / 2;
  const set = (a, i) => { const t = angle(gone + i * GAP), p = spot(t); a.el.style.zIndex = Math.sin(t) < -0.2 ? 1 : 3; return { p, dir: -Math.sin(t) >= 0 ? 1 : -1 }; };
  const gait = (i) => (i === n - 1 ? FR.lead : i === 0 ? FR.tail : FR.link);
  A.forEach((a, i) => { const { p, dir } = set(a, i); C.place(a, p.x, p.y, dir); C.cycle(a, gait(i), 4, 520, dir); fadeTo(X, a.el, 0, 1, 700); });
  players.forEach((a) => C.cycle(a, 0, 1, 520));
  const playing = { on: true };
  const sound = () => {
    if (!playing.on || C.halted || run.dead) return;
    players.forEach((a, i) => { C.pose(a, a.el.dataset.sfActor === MAJOR.name ? 4 : a.tick ? 4 : 0); a.tick = !a.tick; if (Math.random() < 0.5) note(X, a, null, 6, 2); });
    run.later(420, sound);
  };
  sound();
  if (W.freezing) steam(X, cx, y - 66, rx);
  X.beat = "round";
  // whole laps at about 9 px a step: the round ends where it began, everybody before the bandstand
  const STEP = 250, laps = W.storm ? 1 : 2, steps = Math.ceil((laps * way[360]) / 9);
  for (let s = 0; s < steps; s++) {
    gone += (laps * way[360]) / steps;
    const moves = A.map((a, i) => { const { p, dir } = set(a, i); if (dir !== a.d) C.cycle(a, gait(i), 4, 520, dir); const from = C.at(a, a.x, a.y); a.x = p.x; a.y = p.y; return C.move(a.el, [from, C.at(a, p.x, p.y)], STEP); });
    await $(Promise.all(moves));
  }
  // the music stops; they stand, take each other by the hand and kneel on one knee, heads bent
  playing.on = false;
  players.forEach((a) => C.pose(a, a.el.dataset.sfActor === MAJOR.name ? 4 : 5));
  // side by side along the front, in the order they stand in: nobody crosses the bandstand
  const gap = n === 6 ? 38 : 42, order = A.map((a, i) => i).sort((i, j) => A[i].x - A[j].x);
  await $(Promise.all(order.map((i, k) => { const a = A[i], e = { x: cx + (k - (n - 1) / 2) * gap, y }; a.el.style.zIndex = 3; C.cycle(a, FR.link, 4, 520, e.x >= a.x ? 1 : -1); const from = C.at(a, a.x, a.y); a.x = e.x; a.y = e.y; return C.move(a.el, [from, C.at(a, e.x, e.y)], 900); })));
  A.forEach((a) => C.pose(a, FR.st, 1));
  await $(C.wait(900));
  X.beat = "kneel";
  A.forEach((a) => C.pose(a, FR.kneel, 1));
  await $(C.wait(3200));
  X.beat = "raised";
  A.forEach((a) => C.pose(a, FR.raise, 1));
  await $(C.wait(4200));
  X.beat = "up";
  A.forEach((a) => C.pose(a, FR.st, 1));
  await $(C.wait(700));
  [...A, ...players, ...C.actors.filter((a) => a.el.dataset.sfActor.startsWith("bandstand"))].forEach((a) => fadeTo(X, a.el, 1, 0, 900));
  await $(C.wait(950));
  return true;
}
// One soft cloud of steam over the ring (freezing).
function steam(X, x, y, rx) {
  const el = document.createElement("div");
  el.dataset.dk = "steam";
  const cloud = (px, py) => `radial-gradient(ellipse 22% 48% at ${px}% ${py}%,rgba(196,210,230,.95),rgba(240,246,255,.75) 60%,rgba(240,246,255,0))`;
  el.style.cssText = `position:absolute;left:${Math.round(x - rx * 1.5)}px;top:${Math.round(y - 6)}px;width:${Math.round(rx * 3)}px;height:44px;background:${cloud(20, 55)},${cloud(50, 45)},${cloud(80, 58)};z-index:4;opacity:0`;
  X.run.stage.appendChild(el);
  X.extra.push(el);
  el.style.opacity = "0.9";
  X.run.fx(el, [{ opacity: 0 }, { opacity: 0.9 }], { duration: 2500 });
  X.run.fx(el, [{ transform: "translateY(4px)" }, { transform: "translateY(-18px)" }], { duration: 9000, fill: "forwards" });
}

// The morning: they meet, embrace, call like gulls, and go off as a row.
async function gather(X) {
  const { C, W, run } = X, mid = (X.st.l + X.st.r) / 2, d = X.dir, look = lookOf(W);
  const names = ["dame", "fleurs", "boa"];
  const A = names.map((who, i) => person(X, who, { z: 3 - i + 1 }));
  A.forEach((a) => (a.el.style.opacity = "0"));
  const x = [mid + d * 34, mid - d * 2, mid - d * 38];
  await $(enter(X, A[0], x[0], { cycle: [0, 4], face: -d }));
  await $(C.wait(700));
  for (const i of [1, 2]) {
    // up to the one who waits, the two turned to each other, arms round each other's backs
    await $(enter(X, A[i], x[i - 1] - d * 26, { cycle: [0, 4] }));
    X.beat = "embrace";
    const sp = made(`hug-${names[i]}-${names[i - 1]}-${JSON.stringify(look)}`, () => [hugPair(names[i], names[i - 1], look)]);
    const pair = C.actor(sp, "embrace");
    pair.el.style.zIndex = 4;
    C.place(pair, x[i - 1] - d * 13, X.y, 1);
    [A[i], A[i - 1]].forEach((a) => (a.el.style.opacity = "0"));
    run.fx(pair.el.sq, [{ transform: "translateX(0px)" }, { transform: "translateX(2px)" }, { transform: "translateX(-2px)" }, { transform: "translateX(0px)" }], { duration: 800, iterations: 2 });
    await $(C.wait(1700));
    C.pose(A[i], FR.free, d); C.pose(A[i - 1], FR.free, -d);
    [A[i], A[i - 1]].forEach((a) => (a.el.style.opacity = "1"));
    pair.el.remove();
    await $(walk(X, A[i], x[i], { face: d, stand: FR.free }));
    C.pose(A[i], FR.free, d);
  }
  C.pose(A[1], FR.free, d);
  if (W.hot) C.cycle(A[1], FR.fan, 2, 560, d);
  await $(C.wait(500));
  X.beat = "call";
  if (W.wind) looseFeather(X, A[0]);
  // the two outer ones call, away from each other; the middle one laughs
  const callers = [[A[0], d], [A[2], -d]];
  const calls = callers.map(([a, f]) => {
    C.pose(a, FR.call, f);
    const c = C.actor(X.S.cry, "call");
    c.el.style.zIndex = 5;
    C.place(c, a.x + f * 30, X.y - 27, f);
    run.fx(c.el.sq, [{ transform: "translateX(-4px)", opacity: 0.2 }, { transform: "translateX(0px)", opacity: 1, offset: 0.3 }, { transform: "translateX(7px)", opacity: 0.3 }], { duration: 850, iterations: 4 });
    return c;
  });
  for (let i = 0; i < 4; i++) { if (!W.hot) C.pose(A[1], i % 2 ? FR.free : FR.laugh, d); await $(C.wait(850)); }
  calls.forEach((c) => fadeTo(X, c.el, 1, 0, 300));
  // arm in arm, an umbrella high at one end
  X.beat = "row";
  C.pose(A[2], FR.free, d);
  umbrella(X, A[2], -1, 1);
  await $(Promise.all(A.map((a, i) => walk(X, a, mid + d * (28 - i * 28), { cycle: [FR.link, 4], stand: FR.st }))));
  A.forEach((a) => C.pose(a, FR.st, d));
  await $(C.wait(1500));
  await $(Promise.all(A.map((a) => goOn(X, a, LINK))));
  return true;
}

// Saturday: dressing from the trunk; the friend finishes the hat; off arm in arm under the long umbrella.
async function trunk(X) {
  const { C, W, S, run } = X, mid = (X.st.l + X.st.r) / 2, d = X.dir, look = lookOf(W);
  const bare = { ...look, arm: false, hat: false, wig: false, beads: false, fur: false };
  const box = thing(X, S.trunk, "trunk", mid, X.y, { z: 1, f: 1 });
  const folded = thing(X, made(`bare-${W.snow}`, () => [umbrellaFrame(0, true, { snow: W.snow, bare: true })]), "trunk-umbrella", mid - d * 13, X.y, { z: 1 });
  const man = person(X, "grande", { z: 1, look: { hat: false, wig: false, beads: false, fur: false } });
  C.swap(man, bodyOf("grande", bare));
  const friend = person(X, "patch", { z: 3 });
  C.place(man, mid - d * 34, X.y, d); C.pose(man, FR.free, d);
  C.place(friend, mid + d * 58, X.y, -d); C.pose(friend, FR.st, -d);
  [man, friend].forEach((a) => fadeTo(X, a.el, 0, 1, 600));
  // the friend stands by with the hat in her hands: a hand's place on a figure's grid, and the hat (its brim's middle)
  const at = (a, col, row) => ({ x: a.x + a.d * ((col + 1) * 2 + 1 - a.w / 2), y: a.y - 62 + row * 2 + 1 });
  const hat = C.actor(made(`pin-hat|${JSON.stringify(look)}`, () => [0, 1, 2].map((extra) => hatFrame("grande", { ...look, extra }))), "held-hat");
  hat.el.style.zIndex = 2; // under her hand, over his head
  const hatTo = (cx, brim, ms) => { const from = C.at(hat, hat.x, hat.y); hat.x = cx; hat.y = brim + 2; return C.move(hat.el, [from, C.at(hat, hat.x, hat.y)], ms); };
  C.pose(friend, FR.point, -d);
  C.place(hat, at(friend, 21, 13).x - d * 10, at(friend, 21, 13).y, 1);
  fadeTo(X, hat.el, 0, 1, 600);
  await $(C.wait(1200));
  // the fur coat out of the trunk, and on over the shirt
  X.beat = "coat";
  C.pose(man, FR.stoop, d);
  await $(C.wait(800));
  C.pose(box, 2);
  let w = wearFrame(man.el, S.coat, man.w - 14, man.h - 30, "held-coat");
  await $(C.wait(300));
  C.pose(man, FR.one, d);
  w.style.top = `${man.h - 52}px`; w.style.left = `${man.w - 12}px`;
  await $(C.wait(1300));
  w.remove();
  if (!W.hot) C.swap(man, bodyOf("grande", { ...look, hat: false, wig: false, beads: false }));
  else C.swap(man, bodyOf("grande", { ...look, hat: false, wig: false, beads: false, arm: true }));
  C.pose(man, FR.free, d);
  await $(C.wait(1400));
  // a wig, then a string of beads
  C.pose(man, FR.stoop, d);
  await $(C.wait(800));
  C.pose(box, 3);
  w = wearFrame(man.el, S.wig, man.w - 12, man.h - 24, "held-wig");
  await $(C.wait(300));
  C.pose(man, FR.one, d);
  w.style.top = `${man.h - 52}px`; w.style.left = `${man.w - 10}px`;
  await $(C.wait(900));
  X.beat = "wig";
  w.remove();
  C.swap(man, bodyOf("grande", { ...look, hat: false, beads: false, arm: W.hot }));
  C.pose(man, FR.free, d);
  await $(C.wait(1200));
  C.pose(man, FR.stoop, d);
  await $(C.wait(700));
  w = wearFrame(man.el, S.beads, man.w - 10, man.h - 24, "held-beads");
  C.pose(man, FR.one, d);
  w.style.left = `${man.w / 2 - 7}px`; // round his neck
  w.style.top = "28px";
  await $(C.wait(900));
  w.remove();
  C.swap(man, bodyOf("grande", { ...look, hat: false, arm: W.hot }));
  C.pose(man, FR.free, d);
  await $(C.wait(900));
  // one more feather, one more cloth flower, pinned in sight
  X.beat = "pin";
  C.pose(friend, FR.pinF, -d); // the hat in one hand, the other brings each thing to it
  await $(hatTo(friend.x - d * 29, friend.y - 33, 300));
  for (const [sp, f, first, look2] of [[S.feather, 1, FR.pinF, "pin-feather"], [S.petal, 0, FR.pinP, "pin-flower"]]) {
    const bit = C.actor(sp, look2);
    bit.el.dataset.look = look2;
    bit.el.style.zIndex = 6;
    C.pose(bit, f);
    // held just above the fingers, hand and thing moving together to the hat
    const hold = (k) => { const [col, row] = PINS[first === FR.pinF ? 0 : 1][k], h = at(friend, col, row); C.pose(friend, first + k, -d); C.place(bit, h.x, h.y, 1); };
    hold(0);
    fadeTo(X, bit.el, 0, 1, 300);
    await $(C.wait(600));
    for (const k of [1, 2]) { hold(k); await $(C.wait(350)); }
    await $(C.wait(450));
    C.pose(hat, sp === S.feather ? 1 : 2);
    bit.el.remove();
    await $(C.wait(700));
  }
  // and onto his head: her hand on the brim all the way, until it sits
  const near = man.x + d * 29, pace = (Math.abs(near - friend.x) / friend.speed) * 1000; // before the walk takes the new place
  await $(Promise.all([walk(X, friend, near, { cycle: [FR.point, 1], stand: FR.point, face: -d }), hatTo(near - d * 31, at(friend, 21, 13).y - 2, pace)]));
  await $(C.wait(300));
  C.pose(friend, FR.reach, -d);
  await $(hatTo(man.x, man.y - 48, 350));
  await $(C.wait(300));
  await $(hatTo(man.x, man.y - 46, 450));
  C.swap(man, bodyOf("grande", { ...look, arm: W.hot, extra: true }));
  await $(C.wait(600)); // his picture with the hat on is up before the one in her hand goes
  hat.el.remove();
  await $(C.wait(300));
  C.pose(friend, FR.free, -d);
  X.beat = "dressed";
  await $(C.wait(1500));
  // the long umbrella: his hand out to where it stands, he lifts it, opens it high over both
  C.pose(friend, FR.free, -d);
  man.el.style.zIndex = 4; // his hand and the pole before her
  folded.el.style.zIndex = 4;
  C.pose(man, FR.tail + 2, d);
  await $(C.wait(600));
  const lifted = C.at(folded, folded.x, X.y - 16);
  await $(C.move(folded.el, [C.at(folded, folded.x, folded.y), lifted], 500));
  umbrella(X, man, 1, 0);
  setFrame(man.umb.el, W.snow ? made("umbrella-snow", () => umbrellaFrames({ snow: true })) : S.umbrella, 2); // still closed
  await $(C.wait(600)); // the one in his hand is up before the standing one goes
  folded.el.remove();
  await $(C.wait(700));
  if (!W.storm) {
    setFrame(man.umb.el, W.snow ? made("umbrella-snow", () => umbrellaFrames({ snow: true })) : S.umbrella, 0);
    run.fx(man.umb.el, [{ transform: "scaleX(.25)" }, { transform: "scaleX(1)" }], { duration: 600 });
  }
  await $(C.wait(1200));
  C.pose(friend, FR.lead + 2, d);
  await $(walk(X, friend, man.x + d * 30, { cycle: [FR.lead, 4], stand: FR.lead + 2 }));
  await $(Promise.all([goOn(X, man, { to: X.end(d) - d * 28, cycle: [FR.tail, 4], stand: FR.tail + 2 }), goOn(X, friend, { cycle: [FR.lead, 4], stand: FR.lead + 2 })]));
  fadeTo(X, box.el, 1, 0, 700);
  await $(C.wait(750));
  return true;
}

// Last year's hat on its stand, the closed trunk, a lamp; a cat.
async function hatStand(X) {
  const { C, W, S, run, P } = X, mid = (X.st.l + X.st.r) / 2, d = X.dir;
  const lamp = thing(X, S.lamp, "lamp", mid - 46, X.y, { z: 1 });
  lampGlow(X, lamp, 11, 10);
  const sp = W.snow || W.wind || W.rain ? made(`stand|${JSON.stringify(lookOf(W))}`, () => [standFrame(false, lookOf(W)), standFrame(true, lookOf(W))]) : S.stand;
  const stand = thing(X, sp, "hatstand", mid - 8, X.y, { z: 3, f: P.extra ? 1 : 0 });
  stand.el.dataset.dk = P.extra ? "extra" : "plain";
  thing(X, S.trunk, "trunk", mid + 34, X.y, { z: 3 });
  const feather = thing(X, S.dangle, "feather", mid - 19, X.y - 10, { z: 3 });
  feather.el.sq.style.transformOrigin = "50% 0"; // it swings from the brim
  const cat = figure(X, S.cat, "cat", { speed: 24, z: 4 });
  C.place(cat, mid - 62, X.y, 1); fadeTo(X, cat.el, 0, 1, 600);
  const g = null, stroll = async (to, z) => { cat.el.style.zIndex = z; const p = C.walk(cat, g, to); C.cycle(cat, 0, 2, 380); const ok = await p; C.pose(cat, 0); return ok; };
  await $(stroll(mid + 60, 4));
  await $(stroll(mid - 52, 2));
  await $(stroll(mid - 42, 4));
  C.pose(cat, 3, 1);
  X.beat = "sniff";
  run.fx(feather.el.sq, [0, 40, -35, 30, -25, 0].map((v) => ({ transform: `rotate(${v}deg)` })), { duration: 1500, iterations: 2, easing: "ease-in-out" });
  await $(C.wait(3000));
  C.pose(cat, 0, -1);
  await $(stroll(mid - 62, 4));
  [...C.actors].forEach((a) => fadeTo(X, a.el, 1, 0, 700));
  await $(C.wait(750));
  return true;
}

// The door in the small hours: the umbrella propped, the hat on its handle, a gull.
async function door(X) {
  const { C, W, S, run } = X, mid = (X.st.l + X.st.r) / 2, d = X.dir;
  const house = thing(X, S.doorway, "house-door", mid - 34, X.y, { z: 1 });
  lampGlow(X, house, 46, 30);
  // closed and propped against the wall (no hand on it)
  const prop = thing(X, made(`prop-${W.snow}`, () => [propped(W.snow)]), "propped", mid + 6, X.y, { z: 2 });
  prop.el.sq.style.transform = "rotate(-9deg)";
  thing(X, hatSprite("grande", lookOf(W)), "hung-hat", mid - 6, X.y - 78, { z: 3 });
  const gull = figure(X, S.gull, "gull", { speed: 18, z: 4 });
  const air = (x, y) => C.at(gull, x, y);
  C.place(gull, mid + 120, X.y - 50, -1);
  await $(C.wait(1200));
  C.cycle(gull, 0, 2, 240, -1);
  fadeTo(X, gull.el, 0, 1, 500);
  await $(C.move(gull.el, arcFrames({ x: mid + 120, y: X.y - 50 }, { x: mid + 44, y: X.y }, 10, air), 1800));
  C.place(gull, mid + 44, X.y, -1);
  C.pose(gull, 2);
  await $(C.wait(800));
  X.beat = "tilt";
  C.pose(gull, 3);
  await $(C.wait(1600));
  C.pose(gull, 2);
  await $(C.wait(400));
  const p = C.walk(gull, null, mid + 84);
  C.cycle(gull, 2, 3, 500, 1);
  await $(p);
  C.cycle(gull, 0, 2, 240, 1);
  run.later(1000, () => { if (!C.halted) fadeTo(X, gull.el, 1, 0, 600); });
  await $(C.move(gull.el, arcFrames({ x: mid + 84, y: X.y }, { x: mid + 180, y: X.y - 60 }, 14, air), 1700));
  await $(C.wait(1500));
  [...C.actors].filter((a) => a !== gull).forEach((a) => fadeTo(X, a.el, 1, 0, 700));
  await $(C.wait(750));
  return true;
}

// The ball: hats handed in at the hatch, and in they go dancing.
async function ball(X) {
  const { C, W, S, run } = X, d = 1;
  const l = Math.min(Math.max(X.st.l + 2, (X.st.l + X.st.r) / 2 - 125), X.st.r - 246), y = X.y;
  const house = thing(X, W.snow ? made("ball-snow", () => ballHouse(true)) : S.ball, "ballhouse", l + 108, y, { z: 1 });
  for (const x of [3, 35, 67, 99, 131, 163, 195]) lampGlow(X, house, x, 16);
  // two couples turn inside the door: each pair changes places as it goes round (they are not the two who come in)
  const inside = { ...lookOf(W), cape: false, hat: false };
  const pairs = [["dame", "boa"], ["fleurs", "patch"]].map((who, i) => who.map((k) => thing(X, bodyOf(k, inside), "couple", l + 28 + i * 42, y - 2 - i * 8, { z: i ? 2 : 3 })));
  let beat = 0;
  const turn = () => {
    if (C.halted || run.dead || X.over) return;
    pairs.forEach((pair, i) => pair.forEach((a, k) => {
      const side = (((beat >> 1) + k) % 2 ? 1 : -1), x = l + 28 + i * 42 + side * (beat % 2 ? 4 : 11);
      C.place(a, x, a.y, -side);
      C.pose(a, beat % 2 ? FR.danceB : FR.danceA, -side);
    }));
    beat++;
    run.later(480, turn);
  };
  turn();
  const wx = l + 166, wy = y - 26, woman = thing(X, S.hatch, "hatchwoman", wx, wy, { z: 2 });
  X.beat = "dance";
  const sx = wx + 58, edge = X.st.r - 14;
  // her hand's place in frame f, and where the hat is then (beside the hand, its brim on it)
  const HAND = { out: [1, 22, 10, 10], before: [2, 14, 10, 0], right: [3, 21, 6, 10], left: [4, 7, 6, -10] };
  for (const [who, place] of [["grande", "right"], ["frac", "left"]]) {
    const a = person(X, who, { z: 4 });
    a.el.style.opacity = "0";
    C.place(a, edge, y, -1);
    fadeTo(X, a.el, 0, 1, 450);
    await $(walk(X, a, sx, { cycle: [0, 4], face: -1 }));
    C.pose(a, FR.free, -1);
    await $(C.wait(400));
    // the hat off, out to her, into her hands, and on the shelf beside her
    X.beat = "hat";
    const hat = C.actor(hatSprite(who, lookOf(W)), "held-hat");
    hat.el.style.zIndex = 5;
    const hatTo = (cx, brim, ms) => { const from = C.at(hat, hat.x, hat.y); hat.x = cx; hat.y = brim + 2; return C.move(hat.el, [from, C.at(hat, hat.x, hat.y)], ms); };
    C.pose(a, FR.hath, -1);
    await $(C.wait(300));
    C.place(hat, sx, y - 46, 1);
    C.swap(a, bodyOf(who, { ...lookOf(W), hat: false }));
    await $(C.wait(300));
    C.pose(a, FR.give, -1);
    await $(hatTo(sx - 31, y - 41, 500));
    C.pose(woman, 1);
    await $(C.wait(700));
    C.pose(a, FR.free, -1);
    for (const step of place === "left" ? ["before", "left"] : ["right"]) {
      const [f, col, row, side] = HAND[step];
      C.pose(woman, f);
      if (place === "left") hat.el.style.zIndex = 1; // behind her head on its way across
      await $(hatTo(wx + (col + 1) * 2 + 1 - woman.w / 2 + side, wy - 36 + row * 2 - 1, 350));
      await $(C.wait(250));
    }
    X.beat = "shelf";
    X.kept.push(hat.el);
    await $(C.wait(600));
    C.pose(woman, 0);
    const p = C.walk(a, null, l + 108);
    C.cycle(a, FR.danceA, 2, 600, -1);
    await $(p);
    fadeTo(X, a.el, 1, 0, 600);
    await $(C.wait(650));
    a.el.remove();
  }
  await $(C.wait(2500));
  X.over = true;
  C.actors.forEach((a) => a.el.isConnected && fadeTo(X, a.el, 1, 0, 900));
  await $(C.wait(950));
  return true;
}

const SCENES = { band, herrings, rigodon, gather, trunk, stand: hatStand, door, ball };
async function dunkirk(run, ctx) {
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "dkDate");
  const P = plan(ctx, D.st);
  if (P.slot === "band" || P.slot === "herrings") diaryMark(D, "last", P.slot);
  const st = stage(run, P.scene);
  const dir = 1;
  const X = { run, ctx, P, W: P, S: sprites(), st, y: st.y, dir, extra: [], kept: [] };
  // the moment the scene is at, readable on the stage (data-dk-beat)
  Object.defineProperty(X, "beat", { set: (b) => { run.stage.dataset.dkBeat = b; } });
  // where someone comes in (-dir) and goes (dir): at the card's ends
  X.end = (s) => (s > 0 ? st.r - 14 : st.l + 14);
  X.speed = Math.max(P.quick || P.storm ? 62 : 44, (st.r - st.l) / (P.quick || P.storm ? 9 : 12));
  const legs = st.card ? [{ c: st.card, x0: st.l, x1: st.r, y: st.y }] : null;
  try {
    await castPass(run, { legs, halt: () => X.extra.forEach((el) => el.remove()) }, async (C) => {
      X.C = C;
      run.stage.dataset.dkScene = P.scene;
      run.stage.dataset.dkBeat = "start";
      await SCENES[P.scene](X);
    });
  } finally {
    X.over = true;
    X.extra.forEach((el) => el.remove());
    X.kept.forEach((el) => el.remove());
  }
}

defineSeason({
  id: "carnaval-de-dunkerque-fr",
  name: "Carnaval de Dunkerque",
  since: "0.3.4",
  version: 2,
  aka: ["Les Trois Joyeuses", "Bande des Pêcheurs", "Visschersbende"],
  cultures: ["france"],
  date: DATE.westernEaster(-49, 3),
  region: ["Hauts-de-France"],
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: dunkirk,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the drum major", select: '[data-sf-actor="drummajor"]' },
  },
  internals: { ART, DK_PAL, CAST, KINDS, FR, hugPair, scenePlan: plan, sceneOf, formation, lookOf, reveller, sprites },
});
} // end of the show's own code
}

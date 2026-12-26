// Skyfolk 0.3.4, show file "labor-day-carnival-us": built from src/seasons/labor-day-carnival-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "labor-day-carnival-us";
export const helpers = ["diary","props","route","spots","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, WIND_SWAY, blank, blankFirst, bob, breath, byTop, cardLeg, cardSpots, castPass, cell, defineSeason, diaryMark, diaryOf, edgeLeg, evening, fadeIn, firstBox, fr, frameEl, frameHtml, glowHtml, grid, groupPass, hl, imgHtml, lampsLit, lazyArt, legDir, line, nod, onActor, onLeg, out, paint, pickCard, propLive, puff, px, rise, route, routeStepIn, routeStepOut, routeToCard, routeVia, shadesAt, shadesOn, shown, snowTop, spotFrame, stamp, steadyGlowHtml, stretchLeg, sway, sweat, tint, walkOff, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// labor-day-carnival-us: Labor Day Carnival (Brooklyn's Caribbean carnival on the first Monday of September: J'Ouvert's steelband and paint before dawn, the mas bands, speaker trucks and the flags of home countries by day, the walk home and one pan in the evening)
//
// One main day, nothing before or after.
//   small hours, dawn  J'Ouvert: a steelband rolls along a card on its rack,
//                      two players walking behind it; revellers dance over
//                      the cards, their shirts, trousers and arms splashed
//                      with paint, and stop by the band to throw a cloud of
//                      powder (on every second sequence one taps the iron).
//   morning            the parade: a speaker truck rolls along the widest
//                      card, the band behind it over the cards (a flag
//                      bearer, then three masqueraders in feathered costumes
//                      of one colour theme), the crowd on the cards waving
//                      hand flags; at one stop the band dances.
//   afternoon          the parade, in turn with the flags: walkers and the
//                      standing crowd hold their flags up side by side.
//   dusk               the walk home, feathers left on the card tops.
//   evening            one pan on its stand, its player, and a listener
//                      with a hand flag who stops to listen.
// The flags are the seven nations the sources name, all one size, drawn
// flat and whole, each in its own colours; which flag leads and which
// stand in the crowd turn with every sequence, so each leads in turn.
// Paint and powder go on clothes and arms only; faces stay clean.
// Weather: in rain no powder, and the flags stay up (no umbrella in a
// hand that holds a flag); a hurried band
// without its stop in a storm; snow on heads, the truck and the rack;
// lamps by day in fog; truck and rack stay out in exceptional weather;
// breath, stamping and one slip when freezing; dark glasses in the heat
// (the masqueraders sweat); in the wind the sticks and the fan sway
// harder (the flags stay flat) and a feather drifts off a card.

// ---- art
const LC_PAL = {
  ...PAL,
  x: "#c68a5e", z: "#8a5a3c", // the skins (with s)
  // clothes
  A: "#2a9d8f", R: "#b5532b", C: "#efe3c2", O: "#7a8a3a", V: "#b49ad8", N: "#2b3a5c", E: "#8f96a0", W: "#f4f4f0",
  Y: "#fff0a0", U: "#cfe4fa", K: "#3a3a42", M: "#3d5a80", Q: "#a08a5a",
  // the costumes: sun (gold, orange, magenta), sea (turquoise, deep blue, teal), bloom (pink, violet, lime); gems
  f: "#ffc23a", h: "#ff7a1a", m: "#d2338f", t: "#2ec4c4", j: "#1f3fa8", q: "#138a8a", p: "#ff6fb5", c: "#8a4fd8", X: "#93cf3a", i: "#fff6c8",
  // paint and powder: pink, cyan, lime, orange, gold
  P: "#ff4fa3", Z: "#37c8f0", L: "#7ddc4a", G: "#ff8a2a", D: "#ffd23a",
  // steel, its shade, chrome; speaker grey, cone; lamp
  I: "#9aa3ad", T: "#6b7480", B: "#dfe6ec", F: "#3a3f47", H: "#8a9099", J: "#ffe9a8",
};
const SKINS = ["s", "x", "z"]; // one small set shared by every role

// The flags, 11 × 6, hoist on the left (the front of the flag), as the
// letters below; each is then given its own colours (FLAG_INK).
// Each layout was checked against its nation's own reference:
//   Barbados: the National Emblems and National Anthem of Barbados
//     (Regulation) Act, 1969 (its colours too: ultramarine, gold, black);
//   Grenada: the Government of Grenada's national symbols;
//   Haiti: the Constitution of Haiti, 1987, article 3;
//   Jamaica: the Jamaica Information Service, the National Flag;
//   Panama: Law 34 of 1949 on the national symbols, and Executive Decree
//     337 of 2017 (its colours);
//   St. Vincent and the Grenadines: the Government of St. Vincent and the
//     Grenadines, the National Flag (1985);
//   Trinidad and Tobago: the Government of Trinidad and Tobago, the
//     National Flag.
// Where a reference names no colour values, the hexes are the ones
// commonly published for that flag.
// Order: 0 Barbados, 1 Grenada, 2 Haiti, 3 Jamaica, 4 Panama, 5 St. Vincent
// and the Grenadines, 6 Trinidad and Tobago.
const FLAG_NAMES = ["Barbados", "Grenada", "Haiti", "Jamaica", "Panama", "St. Vincent and the Grenadines", "Trinidad and Tobago"];
const FLAGS = Object.freeze([
  // three upright bands, blue, gold, blue; the black trident head on the gold,
  // clear of the edges (three prongs, the broken shaft below)
  ["UUUYYYYYUUU", "UUUKYKYKUUU", "UUUYKKKYUUU", "UUUYYKYYUUU", "UUUYYKYYUUU", "UUUYYYYYUUU"],
  // a red border with three gold stars above and three below; gold triangles
  // top and bottom, green at hoist and fly; the red disc with its star; the nutmeg
  ["RRYRRYRRYRR", "REYYYYYYYER", "REYERYREEER", "REEERRREEER", "REYYYYYYYER", "RRYRRYRRYRR"],
  // blue over red; the white panel with the arms (the green palm)
  ["UUUUUUUUUUU", "UUUUUUUUUUU", "UUUUWEWUUUU", "RRRRWWWRRRR", "RRRRRRRRRRR", "RRRRRRRRRRR"],
  // a gold saltire; green above and below, black at hoist and fly
  ["YYEEEEEEEYY", "KKYYEEEYYKK", "KKKKYYYKKKK", "KKKKYYYKKKK", "KKYYEEEYYKK", "YYEEEEEEEYY"],
  // quartered: white with a blue star, red; blue, white with a red star (10 wide: equal quarters)
  ["WWWWWRRRRR.", "WWUWWRRRRR.", "WWWWWRRRRR.", "UUUUUWWWWW.", "UUUUUWWRWW.", "UUUUUWWWWW."],
  // upright bands blue, gold (double width), green; three green diamonds in a V
  ["VVVYYYYYEEE", "VVVYYYYYEEE", "VVVYEYEYEEE", "VVVYYEYYEEE", "VVVYYYYYEEE", "VVVYYYYYEEE"],
  // red; a black band from the upper hoist to the lower fly, edged white
  ["KKWRRRRRRRR", "RWKKWRRRRRR", "RRRWKKWRRRR", "RRRRWKKWRRR", "RRRRRRWKKWR", "RRRRRRRRWKK"],
]);
// Each flag's colours (FLAG_PAL's letters), as the references above give them.
const FLAG_INK = [
  { U: "1", Y: "2", K: "0" }, { R: "3", Y: "4", E: "5" }, { U: "6", R: "7", W: "W", E: "8" }, { Y: "9", E: "A", K: "0" },
  { W: "W", R: "B", U: "C" }, { V: "D", Y: "4", E: "E" }, { R: "F", W: "W", K: "0" },
];
const FLAG_PAL = {
  ...PAL, a: "#6a4a2a", b: "#8b5a2e", I: "#9aa3ad", W: "#ffffff", 0: "#000000",
  1: "#1f367c", 2: "#f3b100", // Barbados: ultramarine, gold
  3: "#ce1126", 4: "#fcd116", 5: "#007a5e", // Grenada: red, gold, green (gold shared with St. Vincent)
  6: "#00209f", 7: "#d21034", 8: "#016a16", // Haiti: blue, red, the palm's green
  9: "#fed100", A: "#009b3a", // Jamaica: gold, green
  B: "#da121a", C: "#072357", // Panama: red, blue
  D: "#0072c6", E: "#009e60", // St. Vincent and the Grenadines: blue, green
  F: "#da1a35", // Trinidad and Tobago: red
};
const flagRows = (i) => tint([FLAGS[i]], FLAG_INK[i])[0];
// A flag on its stick, hoist at the stick: the stick in column 0, `len`
// rows, the flag on its top six rows (`ch` the stick's colour).
const onStick = (len, ch) => FLAGS.map((f, i) => stamp(Array.from({ length: len }, () => ch + ".".repeat(11)), flagRows(i), 1, 0));
const HAND_FLAG = onStick(12, "b"), POLE_FLAG = onStick(18, "I"), STUB_SHEET = onStick(10, "a");
// A flag on a short stub at one masquerader's shoulder: off, so flags are
// waved by hand and carried on the bearer's pole only; true pins it there.
const STUB_FLAG = false;

// The adult, 12 × 18, drawn once with capitals: H hair, J shirt, T
// trousers, S shoes; s skin (swapped per figure). Frames: 0–3 walk, 4 jump,
// 5 slip, 6 stand, 7 both arms up, 8 one arm up holding a stick, 9 dance A
// (arms to the left), 10 dance B (arms to the right), 11 toss (one arm flung
// up), 12–13 walk and play, 14–15 stand and play (a stick in each hand).
const UPPER = ["....HHHH....", "...HHHHHH...", "...HsssssH..", "...Hsksks...", "....sssss...", ".....sss....",
  "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJs..", "...JJJJJJ...", "...TTTTTT..."];
const LEGS = {
  a: ["...TT..TT...", "..TT....TT..", "..TT....TT..", ".TT......TT.", ".SS......SS."],
  b: ["...TT..TT...", "...TT..TT...", "...TT..TT...", "...TT..TT...", "..SSS..SSS.."],
  tuck: ["...TT..TT...", "..TT....TT..", "..SS....SS..", "............", "............"],
  splay: ["...TT..TT...", "..TT....TT..", ".TT......TT.", "TT........TT", "SS........SS"],
  bendL: ["...TT..TT...", "..TT...TT...", ".TT....TT...", ".TT.....TT..", ".SS.....SS.."],
  bendR: ["...TT..TT...", "...TT...TT..", "...TT....TT.", "..TT.....TT.", "..SS.....SS."],
};
const ARMS = {
  down: {},
  up: { 1: ".s.HHHHHH.s.", 2: "..JHsssssHJ.", 3: "..JHsksks.J.", 4: "..J.sssss.J.", 5: "..J..sss..J.", 6: "..JJJJJJJJJ.", 7: "...JJJJJJ...", 8: "...JJJJJJ...", 9: "...JJJJJJ...", 10: "...JJJJJJ..." },
  stick: { 1: ".s.HHHHHH...", 2: "..JHsssssH..", 3: "..JHsksks...", 4: "..J.sssss...", 5: "..J..sss....", 6: "..JJJJJJJ...", 7: "...JJJJJJJ..", 8: "...JJJJJJJ..", 9: "...JJJJJJJ..", 10: "...JJJJJJs.." },
  danceA: { 3: "s..Hsksks...", 4: ".J..sssss...", 5: "..J..sss....", 6: "..JJJJJJJ...", 7: "sJJJJJJJJ...", 8: "...JJJJJJ...", 9: "...JJJJJJ...", 10: "...JJJJJJ..." },
  danceB: { 3: "...Hsksks..s", 4: "....sssss.J.", 5: ".....sss.J..", 6: "...JJJJJJJ..", 7: "...JJJJJJJJs", 8: "...JJJJJJ...", 9: "...JJJJJJ...", 10: "...JJJJJJ..." },
  toss: { 1: "...HHHHHH.ss", 2: "...HsssssHJ.", 3: "...Hsksks.J.", 4: "....sssss.J.", 5: ".....sss..J.", 6: "...JJJJJJJJ.", 7: "..JJJJJJJ...", 8: "..JJJJJJJ...", 9: "..JJJJJJJ...", 10: "..sJJJJJJ..." },
  playA: { 8: "..JJJJJJJJ.b", 9: "..JJJJJJJJss", 10: "...JJJJJJ.b." },
  playB: { 8: "..JJJJJJJJb.", 9: "..JJJJJJJJss", 10: "...JJJJJJ..b" },
  jump: { 5: "s....sss...s", 6: ".J.JJJJJJ.J.", 8: "...JJJJJJ...", 9: "...JJJJJJ...", 10: "...JJJJJJ..." },
  slip: { 7: "sJJJJJJJJJJs", 8: "...JJJJJJ...", 9: "...JJJJJJ...", 10: "...JJJJJJ..." },
};
const POSES = [["down", "a"], ["down", "b"], ["down", "a"], ["down", "b"], ["jump", "tuck"], ["slip", "splay"], ["down", "b"], ["up", "b"], ["stick", "b"],
  ["danceA", "bendL"], ["danceB", "bendR"], ["toss", "b"], ["playA", "a"], ["playB", "b"], ["playA", "b"], ["playB", "b"]];
const ADULT = POSES.map(([a, l]) => [...fr(UPPER, ARMS[a]), ...LEGS[l]]);
const WALK = 0, JUMP = 4, SLIP = 5, STAND = 6, UP = 7, HOLD = 8, DANCE_A = 9, DANCE_B = 10, TOSS = 11, PLAY_WALK = 12, PLAY = 14;
// Who wears what (each in any of the three skins).
const PEOPLE = {
  crowdA: { H: "k", J: "A", T: "N", S: "k" }, crowdB: { H: "a", J: "R", T: "K", S: "a" }, crowdC: { H: "k", J: "C", T: "M", S: "k" },
  crowdD: { H: "b", J: "O", T: "Q", S: "a" }, crowdE: { H: "k", J: "V", T: "K", S: "k" },
  bearer: { H: "k", J: "W", T: "N", S: "k" }, panA: { H: "k", J: "E", T: "K", S: "k" }, panB: { H: "a", J: "E", T: "N", S: "a" },
  revA: { H: "k", J: "W", T: "U", S: "k" }, revB: { H: "a", J: "Y", T: "W", S: "a" }, revC: { H: "k", J: "U", T: "C", S: "k" },
  listener: { H: "a", J: "M", T: "Q", S: "a" },
};
const CROWD = ["crowdA", "crowdB", "crowdC", "crowdD", "crowdE"];
const dressAs = (frames, map, skin) => tint(frames, { ...map, s: skin }, "s");

// Paint and powder on a reveller: an overlay on the outlined grid, `level`
// × 4 single pixels in the paint colours, on shirt and trouser pixels from
// row 8 down and on at most two skin pixels from row 9 down (hands and
// forearms); never on rows 0–7 (hair, face, neck). The pixels are chosen
// once (from the standing frame, by `seed`) and kept wherever the same
// garment is in each frame.
const PAINTS = ["P", "Z", "L", "G", "D"];
function splashSpots(seed) {
  const f = ADULT[STAND], cand = [];
  f.forEach((r, y) => [...r].forEach((ch, x) => { if (y >= 8 && (ch === "J" || ch === "T" || (ch === "s" && y >= 9))) cand.push([x, y, ch]); }));
  let s = seed * 9301 + 49297;
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const order = cand.map((c) => [rnd(), c]).sort((p, q) => p[0] - q[0]).map((p) => p[1]), picked = [];
  let skin = 0;
  for (const c of order) { if (c[2] === "s") { if (skin >= 2) continue; skin++; } picked.push(c); }
  return picked;
}
function splashOn(frames, level, seed) {
  const spots = splashSpots(seed).slice(0, level * 4);
  return frames.map((f) => {
    const g = grid(f[0].length + 2, f.length + 2);
    spots.forEach(([x, y, ch], i) => { const now = f[y] && f[y][x]; if (now === ch || (ch !== "s" && (now === "J" || now === "T"))) px(g, x + 1, y + 1, PAINTS[(i + seed) % PAINTS.length]); });
    return out(g);
  });
}

// The masquerader, 14 × 22: a headpiece of five plumes (F feathers, G tips)
// rising 5 px above the face, a back piece of plumes out past each
// shoulder, a covered suit (B) from neck to ankle, a gem line (D) at the
// brow, the collar and the belt. Frames: 0–3 walk, 4 jump, 5 slip, 6 stand,
// 7 dance A (arms up, a step left), 8 dance B (arms out, a step right), 9
// arms wide.
const M_UP = ["...G.G.G.G.G..", "...F.F.F.F.F..", "...FFFFFFFFF..", "....FFFFFFF...", "....DDDDDD....", "....FsssssF...", "....Fsksks....", ".....sssss....", "......sss.....",
  "....DDDDDD....", "...BBBBBBBB...", "...BBBBBBBB...", "...BBBBBBBB...", "...sBBBBBBs...", "....DDDDDD....", "....BBBBBB....", "....BBBBBB...."];
const M_ARMS = {
  down: {},
  up: { 4: "..s.DDDDDD.s..", 5: "..B.FsssssFB..", 6: "..B.Fsksks.B..", 7: "..B..sssss.B..", 8: "..B...sss..B..", 9: "..BBDDDDDDBB..", 10: "....BBBBBB....", 11: "....BBBBBB....", 12: "....BBBBBB....", 13: "....BBBBBB...." },
  out: { 10: ".sBBBBBBBBBBs.", 11: "....BBBBBB....", 12: "....BBBBBB....", 13: "....BBBBBB...." },
  wide: { 8: ".s....sss...s.", 9: "..BBDDDDDDBB..", 10: "....BBBBBB....", 11: "....BBBBBB....", 12: "....BBBBBB....", 13: "....BBBBBB...." },
  jump: { 8: "s.....sss....s", 9: ".BBBDDDDDDBBB.", 13: "....BBBBBB...." },
  slip: { 11: "sBBBBBBBBBBBBs", 12: "....BBBBBB....", 13: "....BBBBBB...." },
};
const mLegs = (k) => LEGS[k].map((r) => ("." + r + ".").replace(/T/g, "B"));
function backPiece(rows) { // plumes behind the shoulders, where the body leaves room
  const g = rows.map((r) => [...r]);
  for (const [x, y0] of [[1, 8], [2, 7], [11, 7], [12, 8]]) for (let y = y0; y <= 14; y++) if (g[y][x] === ".") g[y][x] = y === y0 ? "G" : "F";
  return g.map((r) => r.join(""));
}
const MAS = [["down", "a"], ["down", "b"], ["down", "a"], ["down", "b"], ["jump", "tuck"], ["slip", "splay"], ["down", "b"], ["up", "bendL"], ["out", "bendR"], ["wide", "b"]]
  .map(([a, l]) => backPiece([...fr(M_UP, M_ARMS[a]), ...mLegs(l)]));
const M_DANCE_A = 7, M_DANCE_B = 8, M_WIDE = 9;
const THEMES = { sun: { F: "f", G: "h", B: "m", D: "i", S: "k" }, sea: { F: "t", G: "j", B: "q", D: "i", S: "k" }, bloom: { F: "p", G: "c", B: "X", D: "i", S: "k" } };
const THEME_NAMES = ["sun", "sea", "bloom"];
// The fan, 24 × 14: an arch of long plumes behind the band's first
// masquerader, its middle clear for the head.
const FAN = (() => {
  const g = grid(24, 14);
  for (let k = 0; k < 9; k++) {
    const a = Math.PI * (0.06 + (0.88 * k) / 8), cs = Math.cos(a), sn = Math.sin(a);
    for (let r = 8; r <= 13.6; r += 0.5) { const x = Math.round(11.5 - cs * r), y = Math.round(13 - sn * r); if (y >= 0) px(g, x, y, r > 12.5 ? (k % 2 ? "G" : "D") : k % 2 ? "F" : "G"); }
  }
  return out(g);
})();
const fanFor = (theme) => tint([FAN], { F: THEMES[theme].F, G: THEMES[theme].G, D: THEMES[theme].F });

// The speaker truck, 48 × 24, facing right: a flatbed with eight speaker
// boxes in two rows (grey boxes, a round cone each), a plain navy cab with
// one window, the driver's head as a plain shape, two lamps; six wheels.
// 0–1 rolling; 2–3 the same with the cones pushed out.
const WHEEL = [[".kkk.", "kkIkk", "k.I.k", ".kkk."], [".kkk.", "k.I.k", "kkIkk", ".kkk."]];
function truck(f) {
  const g = grid(48, 24), big = f >= 2;
  const put = (rows, dx, dy) => rows.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, dx + x, dy + y, ch)));
  for (let row = 0; row < 2; row++) for (let col = 0; col < 4; col++) {
    const x0 = 1 + col * 9, y0 = 1 + row * 8;
    for (let y = y0; y < y0 + 8; y++) hl(g, x0, x0 + 7, y, "F");
    const cone = big ? [".HHHH.", "HHkkHH", "HkkkkH", "HkkkkH", "HHkkHH", ".HHHH."] : ["......", ".HHHH.", ".HkkH.", ".HkkH.", ".HHHH.", "......"];
    put(cone, x0 + 1, y0 + 1);
  }
  for (let y = 17; y <= 18; y++) hl(g, 0, 37, y, "N");
  put([".NNNNNNNN.", "NNNNNNNNNN", "NNUUUUUNNN", "NNUUaaUNNN", "NNUUaaUNNN", "NNNNNNNNNN", "NNNNNNNNNN", "NNNNNNNNNJ", "NNNNNNNNNJ", "NNNNNNNNNN", "NNNNNNNNNN"], 38, 8);
  hl(g, 0, 47, 19, "k");
  for (const cx of [5, 11, 17, 25, 31, 43]) put(WHEEL[f % 2], cx - 2, 20);
  return out(g);
}
const TRUCK = [0, 1, 2, 3].map(truck);
// The pan rack, 24 × 13: a low steel frame on four small wheels carrying
// three pans (shallow bowls tilted to the viewer: a light rim, two note
// dents). 0–1 the wheels.
const PAN = [".BBBBBB.", "BIITITIB", ".IIIIII.", "..IIII.."];
function rack(f) {
  const g = grid(24, 13);
  for (const x0 of [0, 8, 16]) { PAN.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x0 + x, 1 + y, ch))); }
  for (const x of [2, 5, 10, 13, 18, 21]) for (let y = 5; y <= 8; y++) px(g, x, y, "T");
  hl(g, 0, 23, 9, "T"); hl(g, 1, 22, 8, "I");
  for (const cx of [2, 8, 15, 21]) [[".k.", "kIk", ".k."], ["k.k", ".I.", "k.k"]][f].forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, cx - 1 + x, 10 + y, ch)));
  return out(g);
}
const RACK = [0, 1].map(rack);
// One pan on its stand (9 × 12) for the evening; one pan hung at the waist (8 × 4).
const PAN_STAND = [".BBBBBBB.", "BIITIITIB", ".IIIIIII.", "..IIIII..", "....T....", "....T....", "....T....", "...T.T...", "...T.T...", "..T...T..", "..T...T..", ".TT...TT."];
const PAN_WAIST = [PAN];
// The iron: a plain steel disc (5 × 5), held at the waist and tapped.
const IRON = [[".III.", "IIBII", "IBTBI", "IIBII", ".III."]];
// A note, and a feather on a card top (gold, turquoise, pink, orange; 4 blank).
const NOTE = ["...Y.", "...YY", "...Y.", ".YYY.", "YYYY.", ".YY.."];
const FEATHER = ["f", "t", "p", "h", "."].map((ch) => ["...XX", ".XXXX", "aXXX."].map((r) => (ch === "." ? "....." : r.replace(/X/g, ch))));

const A = (frames, o = {}) => ({ frames, pal: LC_PAL, ...o });
const strip = (frames) => A(frames, { ring: false });
const ART = {
  handFlag: { frames: HAND_FLAG, pal: FLAG_PAL }, poleFlag: { frames: POLE_FLAG, pal: FLAG_PAL }, stubFlag: { frames: STUB_SHEET, pal: FLAG_PAL },
  adultSnow: strip(snowTop(ADULT, { rel: true })), adultShades: strip(shadesOn(ADULT, shadesAt([]))), masSnow: strip(snowTop(MAS, { rel: true })),
  truck: A(TRUCK), truckSnow: strip(snowTop(TRUCK, { maxRow: 12 })), rack: A(RACK), rackSnow: strip(snowTop(RACK, { maxRow: 3 })),
  panStand: A([PAN_STAND]), panWaist: A(PAN_WAIST), iron: A(IRON), note: A([NOTE]), feather: A(FEATHER),
  fanSun: A(fanFor("sun")), fanSea: A(fanFor("sea")), fanBloom: A(fanFor("bloom")),
};
for (const who of ["revA", "revB", "revC"]) [1, 2, 3].forEach((lv) => { ART[`paint${who}${lv}`] = strip(splashOn(ADULT, lv, { revA: 1, revB: 2, revC: 3 }[who])); });
for (const [who, map] of Object.entries(PEOPLE)) SKINS.forEach((s, i) => { ART[who + i] = A(dressAs(ADULT, map, s)); });
for (const [th, map] of Object.entries(THEMES)) SKINS.forEach((s, i) => { ART[`mas${th}${i}`] = A(dressAs(MAS, map, s)); });
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scene per cell (the small hours, dawn, morning, afternoon, dusk, the
// evening); a list takes turns by the sequences the date has seen.
const SCENES = Object.freeze(["jouvert", "jouvert", "parade", Object.freeze(["parade", "flags"]), "homeward", "pan"]);
// Which flag stands where: n the sequences the date has seen, k the place
// (0 the bearer, 1–5 the crowd from the left, 6 a walker's hand flag in
// the flags, or the costume's stub when STUB_FLAG is on). Over
// seven sequences each flag takes every place once.
const flagAt = (year, n, k) => (((year | 0) + (n | 0) + (k | 0)) % 7 + 7) % 7;
// The paint a reveller starts with: 1 in the small hours, 2 from dawn.
const paintStart = (ctx) => (cell(ctx) === 0 ? 1 : 2);
// The standing crowd: four on a desktop, two on a phone or in a storm.
const crowdSize = (width, family) => (width < 600 || family === "storm" ? 2 : 4);
// Everyone who stands still faces right, so the flag shows its front.
const FACE_STILL = 1;
// The facing at each stand-still: every flag holder faces right (the crowd
// is drawn facing right); the pan player, who holds no flag, faces his pan.
const STILL = Object.freeze({ crowd: FACE_STILL, judging: FACE_STILL, together: FACE_STILL, homeward: FACE_STILL, listener: FACE_STILL, player: -1 });
const yearOf = (ctx) => (ctx && ctx.date && ctx.date.getFullYear ? ctx.date.getFullYear() : 0);
// One sequence's plan; st: what the date has seen ({ n: sequences begun }).
function plan(ctx, st) {
  st = st || {};
  const c = cell(ctx), v = SCENES[c], list = Array.isArray(v), n = st.n | 0, f = ctx.family, wild = WILD(f), wet = f === "rain" || f === "storm";
  const opener = list ? v[0] : null, scene = list ? v[1] : v, now = list && !(n % 2) ? opener : scene, year = yearOf(ctx);
  return {
    cell: c, scene, opener, now, n, year, theme: THEME_NAMES[n % 3], flags: [0, 1, 2, 3, 4, 5, 6].map((k) => flagAt(year, n, k)),
    wind: windOf(ctx), level: paintStart(ctx), powder: now === "jouvert" && !wet && !wild, iron: now === "jouvert" && n % 2 === 1 && !wild,
    vehicle: wild && f === "exceptional" ? null : now === "parade" ? "truck" : now === "jouvert" ? "rack" : null,
    stop: !wild, fan: !wet, speed: f === "storm" ? 45 : 30, lamps: lampsLit(ctx), stamp: ctx.band === "freezing", listen: !wild,
  };
}
const sceneOf = (ctx, st) => plan(ctx, st).now;
// Who walks in a scene (pure): { walkers: [kind…], vehicle, crowd (standing), feathers }.
function castOf(p, phone, family) {
  const crowd = crowdSize(phone ? 390 : 1280, family);
  if (p.now === "jouvert") return { walkers: ["revA", "revB", "revC"].slice(0, phone ? 2 : 3), players: ["panA", "panB"], vehicle: p.vehicle, crowd: 0, feathers: 0 };
  if (p.now === "parade") return { walkers: ["bearer", "mas", "mas", "mas"].slice(0, phone ? 3 : 4), players: [], vehicle: p.vehicle, crowd, feathers: 0, stub: STUB_FLAG && !phone };
  if (p.now === "flags") return { walkers: phone ? ["crowdA"] : ["crowdA", "crowdB"], players: [], vehicle: null, crowd: family === "storm" || phone ? 2 : 5, feathers: 0 };
  if (p.now === "homeward") return { walkers: ["mas", "bearer", "crowdC"], players: [], vehicle: null, crowd: 0, feathers: phone ? 3 : 5 };
  return { walkers: ["listener"], players: ["panA"], vehicle: null, crowd: 0, feathers: phone ? 3 : 5 };
}

// ---- the people
const ROOM = 64;
const speeds = (look, v) => { const k = look.hurry ? LOOKS.HURRY : 1; return { speed: v * k, cycle: 480 / k }; };
// A stick or pole swaying in the wind through the run (its reach declared;
// the flag on it turns with it and stays flat).
function swayRun(run, el, wind, k, origin) {
  const w = WIND_SWAY[Math.max(0, Math.min(3, wind))], deg = w.deg * k;
  el.style.transformOrigin = origin;
  return run.fx(el, [{ transform: `rotate(${-deg}deg)` }, { transform: `rotate(${deg}deg)` }],
    { duration: w.ms * (0.85 + Math.random() * 0.3), iterations: Infinity, direction: "alternate", easing: "ease-in-out", delay: -Math.random() * w.ms });
}
// Where things are held, in screen px on the adult's box (art px + 1 for the outline, × 2).
// [x, y] of the flag's sprite, [x, y] of the hand on it (the pivot); the stub at the masquerader's front shoulder.
const HELD = { hand: [2, -16, 3, 20], pole: [2, -22, 3, 26], stub: [22, 0, 3, 20] };
const UMB = [2, -14]; // the umbrella in the free (front) hand; a flag holder has none (hands full)
// One figure: { kind, a }. o: name, flag (the flag's index), pole, paint
// (level), iron, fan, stub (a flag's index), look, umbrella (false: none).
function person(X, C, kind, o = {}) {
  const { run, S, ctx, P } = X, look = o.look || X.look, mas = kind === "mas", skin = X.skin();
  const sp = mas ? S[`mas${P.theme}${skin}`] : S[kind + skin];
  const a = C.actor(sp, o.name || kind, {
    dress: (el) => {
      const umb = o.umbrella === false || o.flag != null || mas || kind === "bearer" || kind.startsWith("pan") || kind.startsWith("rev") ? null : UMB;
      LOOKS.dress(run, el, look, { umbrella: umb, strips: { snow: mas ? S.masSnow : S.adultSnow, shades: mas ? null : S.adultShades }, glow: 60, mouth: mas ? [4, 16] : [4, 10] });
      if (o.paint) run.wear(el, S[`paint${kind}${o.paint}`], null, null, "paint");
      if (o.flag != null) heldFlag(run, el, o.pole ? S.poleFlag : S.handFlag, o.pole ? HELD.pole : HELD.hand, o.flag, P.wind, o.pole ? 0.5 : 0.8);
      if (o.stub != null) heldFlag(run, el, S.stubFlag, HELD.stub, o.stub, P.wind, 0.3);
      if (o.fan) { const fan = run.wear(el, S[`fan${P.theme[0].toUpperCase()}${P.theme.slice(1)}`], -10, -10, "fan"); el.fl.insertBefore(fan, el.fl.firstChild); swayRun(run, fan, P.wind, 0.4, "50% 100%"); }
      if (o.pan) wearFrame(el, S.panWaist, 12, 18, "pan");
    },
  });
  return { kind, a };
}
// A flag on its stick pinned to a hand: the stick sways with the wind,
// pivoting in the hand; the flag is drawn flat and whole on it.
function heldFlag(run, el, sp, at, f, wind, k) {
  const box = wearFrame(el, sp, at[0], at[1], "flag", f);
  box.dataset.flag = String(f);
  swayRun(run, box, wind, k, `${at[2]}px ${at[3]}px`);
  return box;
}

// ---- the standing crowd: up to two figures a card on the route's cards
// after the first, each holding up a hand flag (frame 8, facing right).
// → the decorations ([] without a route).
function crowdOn(X, legs, n, k0, id) {
  const { run, S, ctx, P } = X, look = LOOKS.of(ctx), acc = look.acc === "snow" ? S.adultSnow : look.acc === "shades" ? S.adultShades : null;
  if (!legs || n <= 0) return [];
  const lists = [[], []];
  let placed = 0;
  for (const half of [0, 1]) for (let g = 1; g < legs.length && placed < n; g++) {
    const L = legs[g], c = L.c;
    if (!c || c.room < ROOM || (half && c.width < 180)) continue;
    const len = Math.abs(L.x1 - L.x0), frac = half ? 0.12 : 0.88, x = L.x0 + legDir(L) * Math.max(20, Math.min(len - 10, len * frac));
    lists[half].push({ el: c.el, g, x, k: k0 + placed, kind: CROWD[(k0 + placed) % 5], skin: X.skin(), frame: HOLD, flip: false, frac: Math.min(1, Math.max(0, (x - 14 - (c.left + 6)) / Math.max(1, c.width - 40))) });
    placed++;
  }
  return lists.filter((l) => l.length).map((list, i) => {
    const d = cardSpots(run, i ? `${id}-2` : id, list, {
      h: 58, sprite: (box) => { const s = box.data.spots.find((q) => q.el === box.card.el) || list[0]; return S[s.kind + s.skin]; },
      drawn: (box, s) => {
        const win = box.el.querySelector("[data-spot] > div"), pic = box.el.querySelector("[data-spot]"), sp = S[s.kind + s.skin];
        if (acc) win.insertAdjacentHTML("beforeend", imgHtml(acc, 0, 0, { style: `transform:translateX(${-HOLD * sp.w}px)` }));
        const x = s.x0 - box.x, y = s.y0 - box.y;
        if (look.glow) box.el.insertAdjacentHTML("afterbegin", glowHtml(40, s.cx - box.x, y + 20));
        box.el.insertAdjacentHTML("beforeend", frameHtml(S.handFlag, P.flags[s.k], x + HELD.hand[0], y + HELD.hand[1], { attrs: `data-flag="${P.flags[s.k]}" data-crowd-flag` }));
        const flag = box.el.lastElementChild;
        s.pic = pic; s.flag = flag;
        sway(flag, P.wind, { k: 0.8, origin: `${HELD.hand[2]}px ${HELD.hand[3]}px` });
      },
    });
    if (P.stamp) { // in a frost the waiting crowd stamps
      const tick = () => { if (d.dead || run.dead) return; for (const s of d.data.spots) if (s.pic && s.pic.isConnected && !s.busy) bob(run, s.pic, [0, -2, 0], 300); run.later(900 + Math.random() * 300, tick); };
      run.later(600, tick);
    }
    return d;
  });
}
// The crowd on one card raises its flags: a hop of figure and flag together.
function raiseFlags(run, crowds, el) {
  for (const d of crowds) for (const s of d.data.spots) if ((!el || s.el === el) && s.pic && s.pic.isConnected) {
    s.busy = true;
    [s.pic, s.flag].forEach((e) => e && run.fx(e, [{ translate: "0 0" }, { translate: "0 -6px" }, { translate: "0 0" }], { duration: 520, iterations: 2 }));
    run.later(1100, () => { s.busy = false; });
  }
}

// ---- notes rising from a thing that plays
// (while(): false ends them, as when the player lowers the sticks)
function notesFrom(X, C, el, at, every, op, on = () => true) {
  const { run, S } = X;
  (async () => {
    while (!C.done && !C.halted && !run.dead && el.isConnected && on()) {
      if (shown(el)) rise(run, el, S.note, at[0], at[1], { up: 14, ms: 1300, op });
      if (!(await run.sleep(every))) return;
    }
  })();
}
// A vehicle (the truck, the rack) that fades in at its card's end, rolls
// along it and fades out at the other end; no card: along the bottom edge.
async function rollOn(X, C, v, fc, speed, ms) {
  const { side } = X;
  if (!fc) return C.stroll(v, side, ms);
  const L = cardLeg(fc, side, v.w / 2 + 6), d = legDir(L);
  C.place(v, L.x0, L.y, d);
  C.pose(v, -1, d);
  if (!(await C.move(v.el, [{ ...C.at(v, L.x0, L.y), opacity: 0 }, { ...C.at(v, L.x0, L.y), opacity: 1 }], 500))) return false;
  v.x = L.x0;
  if (!(await C.walk(v, null, L.x1, speed))) return false; // no footprints for wheels
  return C.move(v.el, [{ ...C.at(v, v.x, v.y), opacity: 1 }, { ...C.at(v, v.x, v.y), opacity: 0 }], 600);
}
// The vehicle's card: the widest, those with a blank spot above them for it (w × up) first.
const wideCard = (run, w, up) => blankFirst(DECOR.forPass(run.owner).filter((c) => c.room >= ROOM && c.width >= w && c.top >= 0 && c.top < innerHeight * 0.8).sort((p, q) => q.width - p.width), { w, up })[0] || null;
function walkOpts(X, legs, stops, who) {
  const slipLeg = X.look.slip && legs ? legs.findIndex((L, g) => Math.abs(L.x1 - L.x0) >= 70 && !stops.some((s) => s.leg === g)) : -1;
  return { side: X.side, gap: 28, stops, stand: (m) => (m.stand != null ? m.stand : STAND), slip: slipLeg >= 0 && { leg: slipLeg, frame: (m) => (m.kind === "mas" ? 5 : SLIP), who: (m) => who.includes(m.kind) } };
}

// ---- J'Ouvert: the steelband on its rack, the revellers with paint and powder
async function jouvert(X) {
  const { run, S, ctx, P, side, phone } = X, K = castOf(P, phone);
  let fc = P.vehicle ? wideCard(run, 170, S.rack.h - 2) : null, legs = null, k = 0;
  if (fc) { const r = routeToCard(run, fc.el, side, { room: ROOM, whole: true }); if (r && r.legs.length >= 2) { legs = r.legs; k = r.k; } else fc = null; }
  if (!legs) legs = routeVia(run, { side, room: ROOM, max: 3 });
  const level = P.level;
  return castPass(run, { side, legs, ...speeds(X.look, 55) }, async (C) => {
    const M = K.walkers.map((kd) => ({ ...person(X, C, kd, { name: "reveller", paint: level }), lv: level }));
    M.forEach((m) => { m.stand = STAND; });
    let band = null, arrived = !fc, revelled = false, parkAt = null;
    if (fc) { // the rack rolls to the middle of its card, the players behind it, and plays there
      const L = legs[k], d = legDir(L), rk = C.actor(S.rack, "rack", { n: 2, cycle: 500, dress: (el) => LOOKS.dress(run, el, X.look, { strips: { snow: S.rackSnow }, sweat: false }) });
      const pl = K.players.map((kd) => person(X, C, kd, { name: "player" }).a);
      pl.forEach((a) => { a.carry = PLAY_WALK; a.cycle = 900; });
      const x0 = onLeg(L, L.x0 + d * 10), x1 = onLeg(L, Math.max((L.x0 + L.x1) / 2 * d, (x0 + d * 50) * d) * d), speed = 25 * (X.look.hurry ? LOOKS.HURRY : 1);
      parkAt = onLeg(L, x1 + d * (44 + 28 * (K.walkers.length - 1))); // the revellers' stop: the last of them just ahead of the parked rack
      band = (async () => {
        C.place(rk, x0 + d * 40, L.y, d); C.pose(rk, -1, d);
        pl.forEach((a, i) => { C.place(a, x0 + d * (12 - i * 22), L.y, d); C.pose(a, -1, d); a.el.style.opacity = "0"; });
        const fade = (el, o0, o1) => C.move(el, [{ opacity: o0 }, { opacity: o1 }], 600);
        if (!(await Promise.all([fade(rk.el, 0, 1), ...pl.map((a) => fade(a.el, 0, 1))])).every(Boolean)) return false;
        rk.x = x0 + d * 40; Object.assign(rk.el.style, C.at(rk, rk.x, L.y));
        pl.forEach((a, i) => { a.x = x0 + d * (12 - i * 22); Object.assign(a.el.style, C.at(a, a.x, L.y)); });
        notesFrom(X, C, rk.el, [rk.w / 2, 6], 900, 1);
        const span = Math.abs(x1 - (x0 + d * 40));
        const go = await Promise.all([C.walk(rk, null, x1, speed), ...pl.map((a, i) => C.walk(a, L, a.x + d * span, speed).then((ok) => { if (ok) C.pose(a, PLAY, d); return ok; }))]);
        if (!go.every(Boolean)) return false;
        pl.forEach((a) => C.cycle(a, PLAY, 2, 600, d));
        C.pose(rk, 0, d); // parked: the wheels stand still
        arrived = true;
        for (let t = 0; t < 9000 && !revelled; t += 200) if (!(await C.wait(200))) return false; // the revellers come and dance by it
        if (!(await C.wait(1200))) return false;
        return (await Promise.all([fade(rk.el, 1, 0), ...pl.map((a) => fade(a.el, 1, 0))])).every(Boolean);
      })();
    } else { // no card for the rack: the players walk with the revellers, a pan at the waist
      for (const kd of K.players) { const m = { ...person(X, C, kd, { name: "player", pan: true }), stand: PLAY }; m.a.carry = PLAY_WALK; M.push(m); }
      M.filter((m) => m.kind.startsWith("pan")).forEach((m) => notesFrom(X, C, m.a.el, [m.a.w / 2 + 8, 12], 1200, 1));
    }
    // the revellers dance as they walk
    M.filter((m) => m.kind.startsWith("rev")).forEach((m) => { m.a.carry = DANCE_A; });
    const stops = [];
    if (P.stop) {
      const g = fc ? k : legs ? Math.min(1, legs.length - 1) : 0, L = legs ? legs[g] : edgeLeg(side);
      const x = parkAt != null ? parkAt : legs ? onLeg(L, L.x0 + legDir(L) * Math.abs(L.x1 - L.x0) * 0.5) : innerWidth / 2;
      // by the rack they turn to face the band (they hold no flag)
      stops.push({ leg: g, x, who: (m) => m.kind.startsWith("rev"), action: async () => {
        for (let t = 0; t < 8000 && !arrived; t += 200) if (!(await C.wait(200))) return false;
        const ok = await revel(X, C, M.filter((m) => m.kind.startsWith("rev")), fc ? -legDir(L) : FACE_STILL);
        revelled = true;
        return ok;
      } });
    }
    const walk = groupPass(C, legs, M, { ...walkOpts(X, legs, stops, ["revA"]), lag: (i) => (fc ? 2200 : 0) + i * 500 });
    await Promise.all([walk, band]);
  });
}
// At the band: one throws powder (or, on every second sequence, taps the
// iron), the others raise their arms; as the cloud thins each wears more paint.
async function revel(X, C, R, face) {
  const { run, S, P } = X, [a, b, c] = R.map((m) => m.a);
  R.forEach((m) => C.pose(m.a, STAND, face));
  if (P.iron && b) {
    const iron = wearFrame(b.el, S.iron, 20, 20, "iron");
    C.cycle(b, PLAY, 2, 500, face);
    const beat = bob(run, b, [0, -2, 0], { duration: 500, iterations: 6 });
    if (!(await C.hold([a, c].filter(Boolean).map((x) => [x, [DANCE_A, DANCE_B]]), 3000, 500))) return false;
    if (beat) beat.cancel();
    iron.remove();
    R.forEach((m) => C.pose(m.a, STAND, face));
    return true;
  }
  if (!P.powder) return C.hold(R.map((m) => [m.a, [UP, STAND, UP]]), 2400, 800); // rain or wild weather: arms up instead
  C.pose(a, TOSS, face);
  R.slice(1).forEach((m) => C.pose(m.a, UP, face));
  const at = onActor(a, [23, 4]), colour = LC_PAL[PAINTS[(P.n + R.length) % PAINTS.length]];
  puff(run, at.x, at.y, { n: 10, spread: 24, colour, dy: -14, dx: P.wind >= 2 ? X.side * 18 : 0, ms: 900 });
  if (!(await C.wait(900))) return false;
  R.forEach((m) => { if (m.lv < 3) { m.lv++; C.wear(m.a, S[`paint${m.kind}${m.lv}`], "paint"); } });
  if (!(await C.hold(R.map((m) => [m.a, [DANCE_A, DANCE_B]]), 1800, 450))) return false;
  R.forEach((m) => C.pose(m.a, STAND, face));
  return true;
}

// ---- the parade: the truck on the widest card, the band over the others,
// the crowd with its flags on the route's cards
async function parade(X) {
  const { run, S, ctx, P, side, phone } = X, K = castOf(P, phone, ctx.family);
  let fc = P.vehicle ? wideCard(run, 220, S.truck.h - 2) : null;
  let legs = routeVia(run, { side, room: ROOM, max: 4, ...(fc ? { cards: DECOR.forPass(run.owner).filter((c) => c.el !== fc.el) } : {}) });
  if (!legs && fc) { fc = null; legs = routeVia(run, { side, room: ROOM, max: 4 }); }
  const crowds = crowdOn(X, legs, K.crowd, 1, "lc-crowd");
  const ok = await castPass(run, { side, legs, ...speeds(X.look, 50) }, async (C) => {
    let i = 0;
    const M = K.walkers.map((kd) => {
      const mas = kd === "mas", j = mas ? i++ : -1;
      const m = person(X, C, kd, mas ? { name: "masquerader", fan: j === 0 && P.fan, stub: j === 1 && K.stub ? P.flags[6] : null } : { name: "bearer", flag: P.flags[0], pole: true });
      if (!mas) { m.a.still = HOLD; m.stand = HOLD; }
      return m;
    });
    let truck = null;
    if (P.vehicle && (fc || !legs)) { // no card wide enough for it: the truck stays out
      // the walk cycle turns the wheels every 200 ms and pushes the cones out every 400 ms
      const v = C.actor(S.truck, "truck", {
        n: 4, cycle: 800,
        dress: (el) => {
          LOOKS.dress(run, el, X.look, { strips: { snow: S.truckSnow }, sweat: false });
          if (P.lamps) [15, 16].forEach((y) => el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(18, 97, (y + 1) * 2 + 1, { opacity: 0.3, attrs: "data-lamp" })));
        },
      });
      truck = (async () => {
        notesFrom(X, C, v.el, [30, 4], 1000, 1);
        return rollOn(X, C, v, fc, P.speed * (X.look.hurry ? LOOKS.HURRY : 1), 12000);
      })();
    }
    const stops = [];
    if (P.stop && legs) { // the dance at one stop, on the widest leg after the first
      let g = 1;
      legs.forEach((L, q) => { if (q && Math.abs(L.x1 - L.x0) > Math.abs(legs[g].x1 - legs[g].x0)) g = q; });
      const L = legs[g];
      stops.push({ leg: g, x: onLeg(L, L.x0 + legDir(L) * Math.max(M.length * 34, Math.abs(L.x1 - L.x0) * 0.55)), action: () => judging(X, C, M, crowds, L.c && L.c.el) });
    } else if (P.stop) stops.push({ leg: 0, x: innerWidth / 2, action: () => judging(X, C, M, [], null) });
    const band = (truck ? C.wait(legs ? 2000 : 3000) : Promise.resolve(true)).then((go) => go && groupPass(C, legs, M, { ...walkOpts(X, legs, stops, []), gap: 34, lag: (q) => q * 800 }));
    await Promise.all([band, truck]);
  });
  for (const d of crowds) await DECOR.retire(d);
  return ok;
}
// The stop: the bearer stands with the flag; the masqueraders dance A, B,
// A, B and open their arms wide; the crowd on that card raises its flags.
async function judging(X, C, M, crowds, el) {
  const { run } = X, mas = M.filter((m) => m.kind === "mas").map((m) => m.a), bearer = M.find((m) => m.kind === "bearer");
  if (bearer) C.pose(bearer.a, HOLD, STILL.judging);
  raiseFlags(run, crowds, el);
  if (!(await C.hold(mas.map((a) => [a, [M_DANCE_A, M_DANCE_B]]), 2000, 500))) return false;
  if (!(await C.hold(mas.map((a) => [a, M_WIDE]), 3000))) return false;
  raiseFlags(run, crowds, el);
  if (bearer) bob(run, bearer.a, [0, -4, 0], 500);
  mas.forEach((a) => C.pose(a, STAND, a.d));
  return C.wait(300);
}

// ---- the flags: the standing crowd and two walkers hold their flags up
// side by side, a masquerader dancing through behind them
async function flagsScene(X) {
  const { run, ctx, P, side, phone } = X, K = castOf(P, phone, ctx.family);
  const legs = routeVia(run, { side, room: ROOM, max: 4 });
  const crowds = crowdOn(X, legs, K.crowd, 1, "lc-crowd");
  const ok = await castPass(run, { side, legs, ...speeds(X.look, 50) }, async (C) => {
    // the walkers carry the flags the crowd does not: the bearer's and the stub's places
    const walkFlags = [0, 6];
    const M = K.walkers.map((kd, i) => { const m = person(X, C, kd, { name: "walker", flag: P.flags[walkFlags[i]] }); m.a.still = HOLD; m.stand = HOLD; return m; });
    const mas = person(X, C, "mas", { name: "masquerader" });
    mas.a.carry = M_DANCE_A; mas.a.cycle = 900;
    const stops = [];
    const spots = crowds.flatMap((d) => d.data.spots).sort((p, q) => p.g - q.g || (p.x - q.x) * legDir(legs[p.g]));
    for (const s of spots) {
      if (!P.stop || stops.some((t) => t.leg === s.g)) continue;
      const L = legs[s.g];
      stops.push({ leg: s.g, x: onLeg(L, (s.cx != null ? s.cx : s.x) - legDir(L) * 26), who: (m) => m.kind !== "mas", action: () => together(X, C, M, crowds, s.el) });
    }
    if (!legs && P.stop) stops.push({ leg: 0, x: innerWidth / 2, who: (m) => m.kind !== "mas", action: () => together(X, C, M, [], null) });
    await groupPass(C, legs, [...M, mas], { ...walkOpts(X, legs, stops, ["crowdA"]), lag: (q) => (q < M.length ? q * 700 : 3200) });
  });
  for (const d of crowds) await DECOR.retire(d);
  return ok;
}
async function together(X, C, M, crowds, el) {
  const { run } = X;
  M.forEach((m) => C.pose(m.a, HOLD, STILL.together));
  if (!(await C.wait(400))) return false;
  raiseFlags(run, crowds, el);
  M.forEach((m) => bob(run, m.a, [0, -6, 0], 520));
  return C.wait(1300);
}

// ---- feathers left on the card tops (dusk and evening), kept for the window
function feathersOn(X, n) {
  const { run, W } = X;
  if (W.feathers && !W.feathers.dead) return W.feathers;
  const cards = byTop(DECOR.forDecor(run.owner), (c) => c.width >= 90).slice(0, n);
  if (!cards.length) return null;
  const list = cards.map((c, i) => ({ el: c.el, frac: 0.15 + ((i * 0.37) % 0.7), frame: i % 4 }));
  const d = (W.feathers = cardSpots(run, "lc-feathers", list, { h: 10, sprite: () => X.S.feather }));
  if (X.P.wind >= 2) { // in the wind a feather lifts and drifts off now and then
    const drift = () => {
      if (d.dead || run.dead) return;
      const s = d.data.spots.find((q) => q.frame < 4 && q.cx != null);
      if (s) {
        const el = frameEl(X.S.feather, s.frame, 0, 0, { attrs: 'data-sf-tied=""' }), dx = X.side * (60 + Math.random() * 40);
        run.stage.appendChild(el);
        spotFrame(d, s, 4);
        run.fx(el, [{ transform: `translate(${s.x0}px,${s.y0}px) rotate(0deg)`, opacity: 1 }, { transform: `translate(${s.x0 + dx}px,${s.y0 - 18}px) rotate(${X.side * 180}deg)`, opacity: 0 }], { duration: 2200, easing: "ease-out", fill: "forwards" })
          .finished.then(() => el.remove(), () => el.remove());
      }
      run.later(4000, drift);
    };
    run.later(2500, drift);
  }
  return d;
}

// ---- the walk home: a masquerader, the bearer and one of the crowd
async function homeward(X) {
  const { run, P, side, phone } = X, K = castOf(P, phone);
  feathersOn(X, K.feathers);
  const legs = routeVia(run, { side, room: ROOM, max: 3 });
  return castPass(run, { side, legs, ...speeds(X.look, 50) }, async (C) => {
    const M = K.walkers.map((kd) => {
      if (kd === "mas") return person(X, C, kd, { name: "masquerader" });
      const m = person(X, C, kd, { name: kd === "bearer" ? "bearer" : "walker", flag: P.flags[kd === "bearer" ? 0 : 1], pole: kd === "bearer" });
      m.a.still = HOLD; m.stand = HOLD;
      return m;
    });
    const k = legs ? Math.min(1, legs.length - 1) : 0, L = legs ? legs[k] : edgeLeg(side);
    const stops = P.stop ? [{ leg: k, x: legs ? onLeg(L, (L.x0 + L.x1) / 2) : innerWidth / 2, action: async () => {
      const [m, ...rest] = M;
      rest.forEach((q) => { C.pose(q.a, HOLD, STILL.homeward); bob(run, q.a, [0, -4, 0], 520); });
      return C.hold([[m.a, [M_DANCE_A, M_DANCE_B, STAND]]], 1500, 500);
    } }] : [];
    await groupPass(C, legs, M, walkOpts(X, legs, stops, ["crowdC"]));
  });
}

// ---- the evening: one pan on its stand, its player, a listener
function panOn(X) {
  const { run, S, W } = X;
  if (propLive(W.pan)) return W.pan;
  const c = pickCard(DECOR.forPass(run.owner).filter((k) => k.room >= ROOM && k.width >= 150), S.panStand.w + 90, { room: ROOM });
  if (!c) return null;
  const w = S.panStand.w + 20, h = S.panStand.h + 4;
  return (W.pan = run.decorate({
    id: "lc-pan", zone: "centre-top", at: 0.5, w, h, inset: 10, sink: 2, data: { el: c.el },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw: (box) => { box.el.innerHTML = frameHtml(S.panStand, 0, (w - S.panStand.w) / 2, h - S.panStand.h, { attrs: "data-pan" }); },
    grow: (box) => fadeIn(box, 700),
  }));
}
async function panScene(X) {
  const { run, S, ctx, P, side, phone } = X, K = castOf(P, phone);
  feathersOn(X, K.feathers);
  const d = panOn(X), box = firstBox(d), r = box && routeToCard(run, box.card.el, side, { room: ROOM, whole: true });
  if (!r) return castPass(run, { side, legs: null }, async (C) => { // no card: the player strolls with the pan at the waist
    const a = person(X, C, "panA", { name: "player", pan: true }).a;
    a.carry = PLAY_WALK;
    notesFrom(X, C, a.el, [a.w / 2 + 8, 12], 1600, 0.8);
    return C.stroll(a, side, 12000);
  });
  return castPass(run, { side, legs: r.legs, ...speeds(X.look, 46) }, async (C, legs) => {
    const L = legs[r.k], b = firstBox(d);
    if (!b) return;
    stretchLeg(L, b.x - 70, b.x + b.w + 70, 8);
    // the player stands on the pan's right facing it (no flag); the listener
    // stops on its left facing right, so the flag shows its front
    const V = { C, L }, dirPan = STILL.player, px0 = b.x + b.w + 4;
    const player = person(X, C, "panA", { name: "player", umbrella: false }).a;
    let playing = true;
    await routeStepIn(V, player, onLeg(L, px0), dirPan, 900);
    C.cycle(player, PLAY, 2, 600, dirPan);
    notesFrom(X, C, b.el, [b.w / 2, 4], 1600, 0.8, () => playing);
    const lis = { ...person(X, C, "listener", { name: "listener", flag: P.flags[1] }) };
    lis.a.still = HOLD;
    if (P.listen) {
      await $(C.wait(1200));
      await $(walkRoute(C, legs, lis, r.k, onLeg(L, b.x - 40), {}));
      C.pose(lis.a, HOLD, STILL.listener);
      await $(C.wait(500));
      nod(run, lis.a); await $(C.wait(600)); nod(run, lis.a); await $(C.wait(600));
      bob(run, lis.a, [0, -6, 0], 520);
      await $(C.wait(1200));
    } else await $(C.wait(800));
    await Promise.all([walkOff(C, legs, lis, {}), C.wait(1500).then((go) => { playing = false; if (go) C.pose(player, STAND, dirPan); return go && C.wait(2500); })]);
    await routeStepOut(V, player, 1);
  });
}

// ---- one sequence
const PLAY_OF = { jouvert, parade, flags: flagsScene, homeward, pan: panScene };
async function play(run, ctx) {
  const S = sprites(), W = run.lc || (run.lc = { step: 0 }), D = diaryOf(run, "lcDate");
  const side = W.step++ % 2 ? -1 : 1, P = plan(ctx, D.st), phone = innerWidth < 600;
  let sk = Math.floor(Math.random() * 3);
  const X = { run, S, ctx, P, D, W, side, phone, look: LOOKS.of(ctx), skin: () => sk++ % 3 };
  if (!(await run.settle(1500))) return;
  diaryMark(D, "n", (D.st.n | 0) + 1); // the beat begins: the date has seen one more
  await PLAY_OF[P.now](X);
  await run.sleep(1200 + Math.random() * 800);
}

defineSeason({
  id: "labor-day-carnival-us",
  name: "Labor Day Carnival",
  aka: ["West Indian Day Parade", "West Indian American Day Carnival"],
  since: "0.3.2",
  cultures: ["usa"],
  region: ["New York", "Caribbean American communities"],
  date: DATE.nthWeekday(9, 1, 1), // the first Monday of September
  // One main day: J'Ouvert before dawn and the parade by day are both on it.
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the flag bearer", select: '[data-sf-actor="bearer"]' },
    decor: { name: "the crowd", id: "lc-crowd", min: 1 },
  },
  internals: {
    ART, LC_PAL, FLAG_PAL, FLAGS, FLAG_INK, FLAG_NAMES, HAND_FLAG, POLE_FLAG, ADULT, MAS, TRUCK, RACK, PEOPLE, THEMES, SCENES, FACE_STILL, STILL, STUB_FLAG, STUB_SHEET, HELD,
    WALK, JUMP, SLIP, STAND, UP, HOLD, DANCE_A, DANCE_B, TOSS, PLAY_WALK, PLAY,
    sprites, flagAt, plan, sceneOf, castOf, splashOn, splashSpots, paintStart, crowdSize, flagRows,
  },
});
} // end of the show's own code
}

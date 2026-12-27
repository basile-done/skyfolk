// Skyfolk 0.3.4, show file "fet-kaf-fr": built from src/seasons/fet-kaf-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "fet-kaf-fr";
export const helpers = ["props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, blank, blankCost, blankFirst, boxesOf, breath, cast, castPass, cell, defineSeason, edgeLeg, fadeIn, follow, fr, frameHtml, grid, groupPass, imgHtml, lazyArt, legDir, line, mirror, nod, onLeg, out, pen, propLive, px, route, routeVia, setFrame, sharedArt, snowTop, spotNeed, stamp, steadyGlowHtml, sway, sweat, tint, windOf } = K;
{ // the show's own code
// fet-kaf-fr: Fèt Kaf (La Réunion, 20 December), the feast of freedom: at dusk and at night a kabar, a ring of people round one singer whom everyone answers, the barrel drum, the flat rattle and dancers inside; a parade in the morning, food stalls in the afternoon, one quiet walker before and after sunrise
//
// One main day, nothing before or after.
//   small hours, dawn  one person walks over the cards, stops and walks on
//                      (the show's own; no custom is given for these hours).
//   morning            a parade over the cards: two drummers lead, players
//                      of the flat rattle and a few people follow.
//   afternoon          food stalls with dishes on a card, people tasting.
//   dusk, night        the kabar, on one card: people stand and sit round a
//                      lit floor (the far side faces us, the sides look in,
//                      the near side sits with its back to us); inside it
//                      the barrel drum on its side on a low stand, its
//                      seated player's hands on the skin, the flat rattle
//                      shaken from side to side in both hands, and dancers.
//                      The singer sings with one arm open, then the whole
//                      ring answers, clapping in front of the chest.
//                      Fewer people on a narrow card, fewer still on a
//                      small one (136 to 171 px).
// The day is a memorial and a feast: nothing is played for laughs, nothing
// of the history is drawn, only the public gathering of today. No flag, no
// drink, no rite. People are drawn one by one in ordinary summer dress, of
// several skin tones and ages; nobody is twice in one scene.
// Weather: in rain and storms umbrellas at the back of the ring, over the
// tasters and the walkers with free hands (the others go without); snow on
// heads and on the drum; hand fans in the heat; breath in a frost; a steady
// glow at night and in fog; in the wind skirts, long hair and the stalls'
// awnings blow to one side.

// ---- palette
const KF_PAL = {
  ...PAL,
  x: "#c98d62", z: "#b0744f", m: "#965f41", q: "#7e4f36", // skins (with s)
  j: "#120b0b", // eyes: darker than hair, to be read on every skin
  M: "#8a1414", // an open mouth
  R: "#c0503f", T: "#2a8c82", Y: "#e8b23c", C: "#efe3c2", B: "#3f6ea8", G: "#5d8a4a", V: "#9a6aa8", O: "#d9783a", N: "#33415f", K: "#45424a", W: "#f4f4f0", P: "#d77f8f",
  H: "#2e2a2a", h: "#a9a49e", // hair: dark, grey
  c: "#f0d795", i: "#b8904c", // dry stems and straw: light and shade
  E: "#f0dc9c", F: "#8a3b2e", // a straw hat, lighter than any skin, and its band
  D: "#deb274", Q: "#78522a", // the dancing floor and its edge
  f: "#eadcbc", // ox skin
  p: "#e58a34", // food
};
const SKINS = ["s", "x", "z", "m", "q"];

// ---- the people: drawn one by one, 11 × 19 on a sheet 15 wide (x the skin,
// j the eyes, H hair, J top, T skirt or trousers, L legs, S shoes)
const HEAD = {
  short: ["....HHH....", "...HHHHH...", "...HxxxH...", "...xjxjx...", "...xxxxx...", "....xxx...."],
  long: ["....HHH....", "...HHHHH...", "..HHxxxHH..", "..HxjxjxH..", "..HxxxxxH..", "..H.xxx.H.."],
  bun: ["....HH.....", "...HHHHH...", "...HxxxH...", "...xjxjx...", "...xxxxx...", "....xxx...."],
  curls: ["...HHHHH...", "..HHHHHHH..", "..HHxxxHH..", "..HxjxjxH..", "...xxxxx...", "....xxx...."],
  hat: ["...EEEEE...", "...FFFFF...", ".EEEEEEEEE.", "...xjxjx...", "...xxxxx...", "....xxx...."],
};
const BACKHEAD = {
  short: ["....HHH....", "...HHHHH...", "...HHHHH...", "...HHHHH...", "...xHHHx...", "....xxx...."],
  long: ["....HHH....", "...HHHHH...", "..HHHHHHH..", "..HHHHHHH..", "..HHHHHHH..", "..H.HHH.H.."],
  bun: ["....HH.....", "...HHHHH...", "...HHHHH...", "...HHHHH...", "...xxxxx...", "....xxx...."],
  curls: ["...HHHHH...", "..HHHHHHH..", "..HHHHHHH..", "..HHHHHHH..", "...xHHHx...", "....xxx...."],
  hat: ["...EEEEE...", "...FFFFF...", ".EEEEEEEEE.", "...HHHHH...", "...xHHHx...", "....xxx...."],
};
// In profile, looking right.
const SIDEHEAD = {
  short: ["....HHH....", "...HHHHH...", "...HHxxx...", "...HHxjx...", "...HHxxx...", ".....xx...."],
  long: ["....HHH....", "...HHHHH...", "..HHHxxx...", "..HHHxjx...", "..HHHxxx...", "..HH.xx...."],
  bun: ["...HHHH....", ".HHHHHHH...", ".HHHHxxx...", "...HHxjx...", "...HHxxx...", ".....xx...."],
  curls: ["...HHHHH...", "..HHHHHH...", "..HHHxxx...", "..HHHxjx...", "...HHxxx...", ".....xx...."],
  hat: ["...EEEEE...", "...FFFFF...", ".EEEEEEEEE.", "...HHxjx...", "...HHxxx...", ".....xx...."],
};
// torso rows 6–10 by arms
const ARMS = {
  down: ["..JJJJJJJ..", ".JJJJJJJJJ.", ".J.JJJJJ.J.", ".x.JJJJJ.x.", ".x.JJJJJ.x."],
  clap: ["..JJJJJJJ..", ".JJJJJJJJJ.", ".JJJJxJJJJ.", "..xxxxxxx..", "...JJJJJ..."],
  out: ["..JJJJJJJ..", "JJJJJJJJJJJ", "x..JJJJJ..x", "...JJJJJ...", "...JJJJJ..."],
  swayL: ["xJJJJJJJJ..", ".JJJJJJJJJ.", "...JJJJJ.J.", "...JJJJJ..x", "...JJJJJ..."],
  swayR: ["..JJJJJJJJx", ".JJJJJJJJJ.", ".J.JJJJJ...", "x..JJJJJ...", "...JJJJJ..."],
  fan: ["..JJJJJJJxx", ".JJJJJJJJJ.", ".J.JJJJJ...", ".x.JJJJJ...", ".x.JJJJJ..."], // one hand up beside the head
  hold: ["..JJJJJJJ..", ".JJJJJJJJJ.", ".J.JJJJJ.xx", ".x.JJJJJ..x", ".x.JJJJJ..."], // one hand out at the side: an umbrella
};
// The answer: clapping in front of the chest, the elbows out: hands together,
// then a little apart, never higher than the shoulders. The call: one arm open to
// the side. Rows 6–10 of a sheet 15 wide.
const CLAP = [
  ["....JJJJJJJ....", "..JJJJxxxJJJJ..", "..JJxxxxxxxJJ..", ".....JJJJJ.....", ".....JJJJJ....."],
  ["....JJJJJJJ....", "..JJJxJJJxJJJ..", "..JJxxJJJxxJJ..", ".....JJJJJ.....", ".....JJJJJ....."],
];
const CALLING = ["....JJJJJJJ..xx", "...JJJJJJJJJJx.", "...J.JJJJJ.JJ..", "...x.JJJJJ.....", "...x.JJJJJ....."];
const LOWER = {
  trousers: ["...TTTTT...", "...TTTTT...", "...TT.TT...", "...TT.TT...", "...TT.TT...", "...TT.TT...", "...TT.TT...", "..SSS.SSS.."],
  shorts: ["...TTTTT...", "...TTTTT...", "...TT.TT...", "...TT.TT...", "...xx.xx...", "...xx.xx...", "...xx.xx...", "..SSS.SSS.."],
  dress: ["...TTTTT...", "...TTTTT...", "..TTTTTTT..", "..TTTTTTT..", "..TTTTTTT..", "...xx.xx...", "...xx.xx...", "..SS...SS.."],
};
// The legs of a walker, rows 13–18, in trousers or shorts and in a skirt.
const STEPS = {
  a: ["...TT.TT...", "...TT.TT...", "..TT...TT..", "..LL...LL..", ".LL.....LL.", ".SS.....SS."],
  b: ["...TT.TT...", "...TT.TT...", "...LL.LL...", "...LL.LL...", "...LL.LL...", "..SSS.SSS.."],
  tuck: ["...TT.TT...", "..TT...TT..", "..LL...LL..", "..SS...SS..", "...........", "..........."],
  splay: ["...TT.TT...", "...TT.TT...", "..TT...TT..", ".LL.....LL.", "LL.......LL", "SS.......SS"],
};
const SKIRT_STEPS = {
  a: ["..TTTTTTT..", "..TTTTTTT..", "..TTTTTTT..", "...xx.xx...", "..xx...xx..", "..SS...SS.."],
  b: ["..TTTTTTT..", "..TTTTTTT..", "..TTTTTTT..", "...xx.xx...", "...xx.xx...", "..SSS.SSS.."],
  tuck: ["..TTTTTTT..", "..TTTTTTT..", "..TTTTTTT..", "..SS...SS..", "...........", "..........."],
  splay: ["..TTTTTTT..", ".TTTTTTTTT.", ".TTTTTTTTT.", "..xx...xx..", ".xx.....xx.", ".SS.....SS."],
};
// A dancer's skirt, rows 11–18: swung to one side, belled out, to the other.
const SWING = {
  L: ["...TTTTT...", "..TTTTTT...", ".TTTTTTTT..", "TTTTTTTTT..", "TTTTTTTT...", "..xx.xx....", ".xx...xx...", ".SS....SS.."],
  M: ["...TTTTT...", "...TTTTT...", "..TTTTTTT..", ".TTTTTTTTT.", ".TTTTTTTTT.", "...xx.xx...", "...xx.xx...", "..SS...SS.."],
};
SWING.R = mirror(SWING.L);
const over = (f, at, rows) => f.map((r, y) => (y < at || y >= at + rows.length ? r : rows[y - at]));
const wide = (f) => f.map((r) => `..${r}..`);
// A round straw hand fan on its short handle, tilted one way and the other.
const FANS = [[".cic.", "cicic", "cicic", ".ccc.", "..a..", ".xx.."], [".cic.", "cicic", "cicic", ".ccc."]];
const fanned = (f, k) => stamp(f, FANS[k], 10, k ? 2 : 0);
const body = (who, heads = HEAD) => [...heads[who.hair], ...ARMS.down, ...LOWER[who.lower]];
// Everyone of the ring, whichever way they stand or sit, has the same eleven
// frames: 0 at rest, 1 the answer with the hands together, 2 with the hands
// apart (mouth open in both), 3 swaying to one side, 4 the call (one arm
// open), 5–6 a hand fan, 7–8 one hand at an umbrella (8 singing), 9–10 the
// hand fan with the mouth open (the answer of those who keep fanning).
const RING_FRAMES = 11;
const swayed = (f) => f.map((r, y) => (y < 13 ? `.${r}`.slice(0, r.length) : r));
function frontFrames(who) {
  const f = body(who), w = wide(f), mouth = (g) => over(g, 4, [`${g[4].slice(0, 7)}M${g[4].slice(8)}`]);
  const fan = wide(over(f, 6, ARMS.fan)), hold = wide(over(f, 6, ARMS.hold));
  return [w, mouth(over(w, 6, CLAP[0])), mouth(over(w, 6, CLAP[1])), swayed(w), mouth(over(w, 6, CALLING)), fanned(fan, 0), fanned(fan, 1), hold, mouth(hold), mouth(fanned(fan, 0)), mouth(fanned(fan, 1))];
}
// The sides of the ring, in profile, looking in (to the right).
const SIDEARMS = {
  down: ["....JJJJ...", "...JJJJJ...", "...JJJJJ...", "...JJJJxx..", "...JJJJJ..."],
  clap: ["....JJJJ...", "...JJJJJJ..", "...JJJJJxxx", "...JJJJJxx.", "...JJJJJ..."],
  apart: ["....JJJJ...", "...JJJJJJxx", "...JJJJJ..x", "...JJJJJ...", "...JJJJJxxx"],
  fan: ["....JJJJ.x.", "...JJJJJJx.", "...JJJJJ...", "...JJJJJ...", "...JJJJJ..."],
};
const SIDELOWER = {
  trousers: ["...TTTTT...", "...TTTTT...", "...TTTT....", "....TTT....", "....TTT....", "....TTT....", "....TTT....", "....SSSS..."],
  shorts: ["...TTTTT...", "...TTTTT...", "...TTTTT...", "...TTTT....", "....xx.....", "....xx.....", "....xx.....", "....SSSS..."],
  dress: ["...TTTTT...", "...TTTTT...", "..TTTTTTT..", "..TTTTTTT..", "..TTTTTTT..", "....xxx....", "....xx.....", "....SSSS..."],
};
function sideFrames(who) {
  const f = [...SIDEHEAD[who.hair], ...SIDEARMS.down, ...SIDELOWER[who.lower]], arms = (k) => wide(over(f, 6, SIDEARMS[k]));
  const w = wide(f), mouth = (g) => over(g, 4, [`${g[4].slice(0, 9)}M${g[4].slice(10)}`]), apart = mouth(arms("apart"));
  return [w, mouth(arms("clap")), apart, swayed(w), apart, fanned(arms("fan"), 0), fanned(arms("fan"), 1), w, mouth(w), mouth(fanned(arms("fan"), 0)), mouth(fanned(arms("fan"), 1))];
}
// The near side of the ring: sitting on the ground, seen from behind, 15 × 12:
// at rest the arms hang; in the answer the elbows come out.
function backFrames(who) {
  const head = BACKHEAD[who.hair].map((r) => `..${r}..`), sit = (arms) => [...head, ...arms, "..TTTTTTTTTTT..", ".SSTTTTTTTTTSS."];
  const f = sit(["....JJJJJJJ....", "...JJJJJJJJJ...", "...J.JJJJJ.J...", "...x.JJJJJ.x..."]);
  const clap = sit(["....JJJJJJJ....", "..JJJJJJJJJJJ..", ".JJJJJJJJJJJJJ.", ".....JJJJJ....."]), apart = sit(["....JJJJJJJ....", "..JJJJJJJJJJJ..", "..JJ.JJJJJ.JJ..", ".....JJJJJ....."]);
  const sway = f.map((r, y) => (y < 10 ? `.${r}`.slice(0, r.length) : r));
  return [f, clap, apart, sway, apart, f, f, f, f, f, f];
}
// A dancer's four steps: hips and arms to one side, up, to the other, up.
function danceFrames(who) {
  const f = body(who), step = (arms, legs) => wide(over(over(f, 6, ARMS[arms]), 11, legs));
  return [step("swayL", SWING.L), step("out", SWING.M), step("swayR", SWING.R), step("out", SWING.M)];
}
const DANCE_FRAMES = 4;
// In a strong wind (the frames after a sheet's own): the skirt's hem and long
// hair stream to one side, up to three pixels; dir -1: a sheet that is drawn
// mirrored, so that the wind comes from one side for everybody.
const streamed = (r, ch, from, to) => {
  const g = [...r], a = g.indexOf(ch), b = g.lastIndexOf(ch);
  for (let x = a; x < a + from; x++) g[x] = ".";
  for (let x = b + 1; x <= b + to && x < g.length; x++) if (g[x] === ".") g[x] = ch;
  return g.join("");
};
function blown(f, dir) {
  if (dir < 0) return mirror(blown(mirror(f), 1));
  const long = f[5].includes("H");
  return f.map((r, y) => (y >= 13 && y < 16 && /T{6}/.test(r) ? streamed(r, "T", y - 13, y - 12) : long && (y === 4 || y === 5) ? streamed(r, "H", y - 4, y - 2) : r));
}
const withWind = (frames, dir = 1) => [...frames, ...frames.map((f) => blown(f, dir))];
// Who is always drawn mirrored in the ring.
const MIRRORED = new Set(["ring3", "ring4", "side2"]);
// Walkers: 0–3 walk, 4 jump, 5 slip, 6 stand, 7–8 clapping on the spot.
// hand: "fan" (the heat) or "hold" (an umbrella): one hand is busy all along.
function walkFrames(who, hand) {
  const f = body(who), skirt = who.lower === "dress";
  const legs = (k) => (skirt ? over(f, 13, SKIRT_STEPS[k]) : over(f, 13, STEPS[k].map((r) => r.replace(/L/g, who.lower === "trousers" ? "T" : "x"))));
  const list = [legs("a"), legs("b"), legs("a"), legs("b"), legs("tuck"), legs("splay"), f, over(f, 6, ARMS.clap), f];
  if (!hand) return list.map(wide);
  return list.map((g, i) => { const w = wide(over(g, 6, ARMS[hand])); return hand === "fan" ? fanned(w, i % 2) : w; });
}
// A child is shorter: four rows of the figure left out, the feet on the same line.
const child = (f) => [...blank(f[0].length, 4), ...f.filter((r, y) => ![8, 11, 14, 16].includes(y))];
const dress = (frames, p) => tint(frames, { H: p.grey ? "h" : "H", J: p.top, T: p.bottom, L: p.bottom, S: "a" }, true).map((f) => f.map((r) => r.replace(/x/g, p.skin)));

// The people of the day: hair, clothes, skin, age. Each one a different
// person; the skin tones are spread over every role, the darker ones in the
// leading places.
const PEOPLE = {
  // the kabar
  singer: { hair: "curls", lower: "dress", top: "R", bottom: "R", skin: "m" },
  drummer: { hair: "short", lower: "trousers", top: "C", bottom: "N", skin: "q" },
  dancer1: { hair: "bun", lower: "dress", top: "W", bottom: "Y", skin: "q" },
  dancer2: { hair: "long", lower: "dress", top: "T", bottom: "T", skin: "z" },
  shaker: { hair: "short", lower: "trousers", top: "O", bottom: "K", skin: "m" },
  ring1: { hair: "hat", lower: "shorts", top: "B", bottom: "C", skin: "x" },
  ring2: { hair: "long", lower: "trousers", top: "G", bottom: "N", skin: "q" },
  ring3: { hair: "short", lower: "trousers", top: "V", bottom: "K", skin: "z", grey: true },
  ring4: { hair: "bun", lower: "dress", top: "P", bottom: "P", skin: "z" },
  side1: { hair: "curls", lower: "trousers", top: "Y", bottom: "K", skin: "m" },
  side2: { hair: "long", lower: "dress", top: "B", bottom: "C", skin: "s" },
  back1: { hair: "short", lower: "trousers", top: "G", bottom: "K", skin: "x" },
  back2: { hair: "bun", lower: "trousers", top: "C", bottom: "R", skin: "z", grey: true },
  back3: { hair: "curls", lower: "trousers", top: "T", bottom: "N", skin: "q" },
  // the parade
  drumA: { hair: "short", lower: "trousers", top: "R", bottom: "N", skin: "q" },
  drumB: { hair: "curls", lower: "trousers", top: "Y", bottom: "K", skin: "m" },
  shakeA: { hair: "long", lower: "dress", top: "G", bottom: "G", skin: "z" },
  shakeB: { hair: "hat", lower: "trousers", top: "C", bottom: "B", skin: "m" },
  walkB: { hair: "bun", lower: "dress", top: "V", bottom: "V", skin: "x", grey: true },
  walkC: { hair: "short", lower: "shorts", top: "T", bottom: "C", skin: "s" },
  // the quiet hours
  walkA: { hair: "short", lower: "trousers", top: "C", bottom: "N", skin: "m" },
  // the stalls
  cook1: { hair: "bun", lower: "dress", top: "Y", bottom: "Y", skin: "q", grey: true },
  cook2: { hair: "hat", lower: "trousers", top: "W", bottom: "N", skin: "x" },
  taste1: { hair: "short", lower: "trousers", top: "R", bottom: "N", skin: "m" },
  taste2: { hair: "curls", lower: "dress", top: "W", bottom: "P", skin: "z", child: true },
  taste3: { hair: "long", lower: "dress", top: "V", bottom: "V", skin: "q" },
};

// ---- the barrel drum on its side on a low stand, 20 × 13: the skin end on
// the left, nailed round; staves and hoops. Frames: still, then the skin
// giving under the lower hand and under the upper one.
function drumFrame(hit) {
  const g = grid(20, 13), [P, H, V] = pen(g), inset = (y) => (y === 0 || y === 9 ? 2 : y === 1 || y === 8 ? 1 : 0);
  for (let y = 0; y <= 9; y++) H(3, 19 - inset(y), y, y % 3 === 0 ? "l" : "b");
  for (const x of [10, 16]) V(x, 0, 9, "k");
  // the skin end: an upright oval, its rim nailed
  for (let y = 0; y <= 9; y++) { H(inset(y), 6 - inset(y), y, "f"); P(inset(y), y, y % 2 ? "a" : "i"); P(6 - inset(y), y, y % 2 ? "a" : "i"); }
  H(3, 3, 0, "i"); H(3, 3, 9, "i");
  if (hit) { const y = hit === 1 ? 7 : 3; P(4, y, "i"); P(5, y, "i"); }
  // the stand: two low trestles
  for (const x of [5, 15]) { H(x - 1, x + 2, 10, "a"); P(x - 1, 11, "a"); P(x + 2, 11, "a"); P(x - 2, 12, "a"); P(x + 3, 12, "a"); }
  return out(g);
}
const DRUM = [drumFrame(0), drumFrame(1), drumFrame(2)];
// Its player, seated on a low seat facing the skin, 19 × 17, drawn over the
// drum: the hands (the skin colour, u here) lie on the ox skin. Frames: 0
// both hands on it, 1 the upper hand lifted high, 2 the lower hand lifted.
const SEATED = ["....HHH............", "...HHHHH...........", "...HHxxx...........", "...HHxjx...........", "...HHxxx...........", ".....xx............", "....JJJJ...........", "...JJJJJ...........", "...JJJJJ...........", "...JJJJ............", "...JJJJ............", "...TTTTTTT.........", "...TTTTTTTT........", "..aaaa..TT.........", "..a..a..TT.........", "..a..a..TT.........", "..a..a..SSS........"];
const REACH = {
  upper: ["......xx", "JJJxxxxx", "JJ......"], upperUp: ["......xx", ".....xxx", "...xxx..", "JJJx....", "JJ......"],
  lower: ["JJJ.....", ".JJxxxxx", "......xx"], lowerUp: [".......xx", "....xxxxx", "JJJxxx...", "JJ......."],
};
const DRUMMER = [
  stamp(stamp(SEATED, REACH.upper, 6, 6), REACH.lower, 6, 9),
  stamp(stamp(SEATED, REACH.upperUp, 6, 3), REACH.lower, 6, 9),
  stamp(stamp(SEATED, REACH.upper, 6, 6), REACH.lowerUp, 6, 8),
];

// ---- the flat rattle, 15 × 5: a thin raft of dry stems side by side, tied
// across; held level at the waist.
const RATTLE = ["cccacccccccaccc", ".iiaiiiiiiiaii.", "cccacccccccaccc", ".iiaiiiiiiiaii.", "cccacccccccaccc"];
// A player holding it lengthwise in both hands, 25 × 19: k -1 to the left, 0
// in the middle, 1 to the right. Both forearms run down from the shoulders
// and both hands grip it, near its two ends.
function rattleHold(f, k) {
  const at = 5 + k * 2, l = at + 1, e = at + 13, pad = (r) => `.......${r}.......`;
  const g = stamp(over(f, 6, ["..JJJJJJJ..", ".JJJJJJJJJ.", "...JJJJJ...", "...JJJJJ...", "...JJJJJ..."]).map(pad), RATTLE, at, 10).map((r) => [...r]), [Q] = pen(g);
  line(g, 8, 8, l, 9, "x"); line(g, 16, 8, e, 9, "x");
  Q(8, 8, "J"); Q(16, 8, "J");
  for (const x of [l, e]) { Q(x, 9, "x"); Q(x, 10, "x"); Q(x, 11, "x"); Q(x + (x === l ? -1 : 1), 10, "x"); Q(x + (x === l ? -1 : 1), 11, "x"); }
  return out(g);
}
const rattleFrames = (who) => { const f = body(who); return [-1, 0, 1].map((k) => rattleHold(f, k)); };
const narrowed = (f) => f.map((r) => r.slice(2, -2));
// The same, walking: 0–3 walk, 4 jump, 5 slip, 6–8 standing (left, right, middle).
const rattleWalk = (who) => walkFrames(who).map((f, i) => rattleHold(narrowed(f), [-1, 0, 1, 0, 0, 0, 0, -1, 1][i]));
// A drummer of the parade: a small plain drum at the waist on a strap across
// the chest, its round skin on top, struck with both hands. Same frames as a
// walker; the hands take turns.
const STRAP = ["..fffff..", ".fffffff.", ".lllllll.", "..bbbbb..", "..blblb..", "...lll..."];
function drumWalk(who) {
  return walkFrames(who).map((f, i) => {
    const hand = [1, 0, 2, 0, 1, 2, 0, 1, 2][i];
    let g = over(narrowed(f), 6, ["..JJJJJJJ..", ".JJJaJJJJJ.", ".J.JJaJJ.J.", "...JJJaJ...", "...JJJJJ..."]);
    g = stamp(g, STRAP, 1, 10);
    g = stamp(g, hand === 1 ? ["x..", "xx.", ".xx"] : ["x..", ".xx", "..."], 1, 9);
    g = stamp(g, hand === 2 ? ["..x", ".xx", "xx."] : ["..x", "xx.", "..."], 7, 9);
    return wide(g);
  });
}

// ---- the stall, 26 × 30: two posts and a striped awning (two frames: still,
// its edge blown down and along by the wind); its table with three dishes is drawn in front of the
// cook. 26 × 11.
function awning(f) {
  const g = grid(26, 30), [P, H, V] = pen(g);
  for (const x of [1, 24]) V(x, 5, 29, "a");
  for (let x = 0; x < 26; x++) { const ch = (x >> 2) % 2 ? "C" : "T"; V(x, x < 2 || x > 23 ? 2 : 0, 4, ch); if (f || x % 4 < 2) P(x, 5, ch); if (f && x > 4 && (x + 2) % 4 < 2) { P(x, 6, ch); if (x > 14) P(x, 7, ch); } }
  return out(g);
}
const AWNING = [awning(0), awning(1)];
const TABLE = (() => {
  const g = grid(26, 11), [, H, V] = pen(g);
  for (const [x, ch] of [[2, "n"], [10, "R"], [18, "G"]]) { H(x + 1, x + 4, 0, ch); H(x, x + 5, 1, ch); H(x, x + 5, 2, "K"); H(x + 1, x + 4, 3, "K"); }
  H(0, 25, 4, "l"); H(0, 25, 5, "b");
  for (let x = 1; x <= 24; x++) V(x, 6, 8, x % 6 < 3 ? "Y" : "O");
  V(2, 9, 10, "a"); V(23, 9, 10, "a");
  return out(g);
})();
// People who taste, turned to the stall (in profile, looking right): a blue
// bowl of food held out at the chest, a light spoon. Frames: 0 holding it, 1
// a spoonful to the mouth, 2 a nod, 3 one hand at an umbrella behind them.
// While the spoon is not at the mouth it stands in the bowl.
const BOWL = [".ppp.", "vvvvv", ".vvv."];
function tasterFrames(who) {
  const f = over([...SIDEHEAD[who.hair], ...SIDEARMS.down, ...SIDELOWER[who.lower]], 6, ["....JJJJ...", "...JJJJJ...", "...JJJJJ...", "...JJJJxx..", "...JJJJJ..."]);
  const bowl = (g) => stamp(wide(g), BOWL, 10, 7), rest = (g) => stamp(bowl(g), [".n", "n."], 13, 5);
  const spoon = bowl(over(f, 6, ["....JJJJ.xx", "...JJJJJxx.", "...JJJJJ...", "...JJJJxx..", "...JJJJJ..."]));
  const nod = ["...........", ...f.slice(0, 5), ...f.slice(6)];
  const held = bowl(over(f, 7, [".xJJJJJJ...", "xx.JJJJJ..."]));
  return [rest(f), stamp(spoon, ["n..", ".n."], 10, 4), rest(nod), stamp(held, [".n", "n."], 13, 5)];
}

// ---- the art: one sheet per person and role, and the snow it may wear
const A = (frames, o = {}) => ({ frames, pal: KF_PAL, ...o });
const strip = (frames) => A(frames, { ring: false });
const ART = {};
// Snow on the hair or the hat only (not on a lifted hand): a cap over its top.
const HAIR = "HhE";
const snowCap = (frames) => snowTop(frames, { on: HAIR });
function add(kind, id, make, o = {}) {
  const p = PEOPLE[id], f = dress(make(p), p), frames = p.child ? f.map(child) : f, name = `${kind}_${id}${o.as || ""}`;
  ART[name] = A(frames);
  if (!o.as) ART[`${name}Snow`] = strip(snowCap(frames));
}
for (const id of ["singer", "ring1", "ring2", "ring3", "ring4", "cook1", "cook2"]) add("front", id, (p) => withWind(frontFrames(p), MIRRORED.has(id) ? -1 : 1));
for (const id of ["side1", "side2"]) add("side", id, (p) => withWind(sideFrames(p), MIRRORED.has(id) ? -1 : 1));
for (const id of ["back1", "back2", "back3"]) add("back", id, (p) => withWind(backFrames(p)));
for (const id of ["dancer1", "dancer2"]) add("dance", id, (p) => withWind(danceFrames(p)));
add("play", "shaker", rattleFrames);
add("play", "drummer", () => DRUMMER);
for (const id of ["walkA", "walkB", "walkC"]) {
  add("walk", id, (p) => walkFrames(p));
  add("walk", id, (p) => walkFrames(p, "fan"), { as: "Fan" });
  add("walk", id, (p) => walkFrames(p, "hold"), { as: "Hold" });
}
for (const id of ["drumA", "drumB"]) add("walk", id, drumWalk);
for (const id of ["shakeA", "shakeB"]) add("walk", id, rattleWalk);
for (const id of ["taste1", "taste2", "taste3"]) add("taste", id, tasterFrames);
ART.drum = A(DRUM);
ART.drumSnow = strip(snowTop(DRUM, { maxRow: 1 }));
ART.awning = A(AWNING);
ART.awningSnow = strip(snowTop(AWNING, { maxRow: 3 }));
ART.table = A([TABLE]);
// The dancing floor of each layout: an oval of light ground with a dark edge.
function oval(w, h) {
  const inside = (x, y) => ((x + 0.5 - w / 2) / (w / 2)) ** 2 + ((y + 0.5 - h / 2) / (h / 2)) ** 2 <= 1;
  return Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => (!inside(x, y) ? "." : [[1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => inside(x + a, y + b)) ? "D" : "Q")).join(""));
}
for (const size of ["wide", "narrow", "small"]) { const F = kabarLayout(size).floor; ART[`floor_${size}`] = strip([oval(F.w / 2, F.h / 2)]); }
const sprites = lazyArt(ART);

// ---- the story (pure; unit-tested)
// The scene per cell (small hours, dawn, morning, afternoon, dusk, night).
const SCENES = Object.freeze(["quiet", "quiet", "parade", "stalls", "kabar", "kabar"]);
function plan(ctx) {
  const c = ctx || {}, f = c.family, wild = WILD(f), wet = f === "rain" || f === "storm";
  return {
    scene: SCENES[cell(c)],
    wind: windOf(c),
    stop: !wild,
    umbrella: wet,
    fan: !wet && f !== "snow" && c.band === "hot",
    speed: wild ? 60 : 38,
  };
}
const sceneOf = (ctx) => plan(ctx).scene;
// The parade's order (the drummers first): [kind, sprite].
const paradeCast = (narrow) => (narrow
  ? [["drummer", "walk_drumA"], ["rattle", "walk_shakeB"], ["walker", "walk_walkB"]]
  : [["drummer", "walk_drumA"], ["drummer", "walk_drumB"], ["rattle", "walk_shakeA"], ["rattle", "walk_shakeB"], ["walker", "walk_walkB"], ["walker", "walk_walkC"]]);
// How much fits: "wide", "narrow" (a phone, a card under 242 px) or "small"
// (a card under 172 px); null under 136 px.
const MIN_CARD = 136;
const sizeFor = (screen, cardWidth) => (cardWidth < MIN_CARD ? null : cardWidth < 172 ? "small" : screen < 600 || cardWidth < 242 ? "narrow" : "wide");
// The kabar's box and who is where: x the centre (px), d the height of the
// feet above the box's floor (the far side of the ring is higher), drawn from
// the far side to the near. The people of the ring stand on the rim of the
// floor's oval (rx, ry round cx, cy); umbrella: they hold one in the rain.
function kabarLayout(size) {
  const at = (role, sp, x, d, o = {}) => ({ role, sp, x, d, ...o }), U = { umbrella: true };
  const players = (x, d) => [at("drum", "drum", x + 23, d), at("drummer", "play_drummer", x, d)];
  const L = {
    wide: { w: 236, h: 80, list: [
      at("ring", "front_ring1", 36, 27, U), at("ring", "front_ring2", 68, 33, U), at("singer", "front_singer", 101, 36), at("ring", "front_ring3", 138, 35, { ...U, flip: true }), at("ring", "front_ring4", 196, 28, { ...U, flip: true }),
      at("ring", "side_side1", 15, 14), at("ring", "side_side2", 221, 14, { flip: true }),
      ...players(52, 13),
      at("dancer", "dance_dancer1", 124, 9), at("dancer", "dance_dancer2", 153, 14), at("rattle", "play_shaker", 190, 11),
      at("front", "back_back1", 40, 1), at("front", "back_back2", 97, 0), at("front", "back_back3", 164, 0),
    ] },
    narrow: { w: 166, h: 78, list: [
      at("ring", "front_ring2", 33, 29, U), at("singer", "front_singer", 69, 34), at("ring", "front_ring3", 103, 33, { ...U, flip: true }), at("ring", "front_ring4", 134, 29, { ...U, flip: true }),
      at("ring", "side_side2", 151, 11, { flip: true }),
      ...players(25, 14),
      at("dancer", "dance_dancer1", 86, 8), at("rattle", "play_shaker", 119, 11),
      at("front", "back_back1", 16, 0), at("front", "back_back3", 64, 0),
    ] },
    small: { w: 130, h: 74, list: [
      at("ring", "front_ring2", 24, 26, U), at("singer", "front_singer", 57, 30), at("ring", "front_ring3", 108, 27, { ...U, flip: true }),
      ...players(20, 13),
      at("dancer", "dance_dancer1", 74, 5), at("rattle", "play_shaker", 104, 7),
      at("front", "back_back1", 15, 0),
    ] },
  }[size];
  return { ...L, size, floor: { l: 12, w: L.w - 24, h: 2 * Math.ceil(Math.max(...L.list.map((it) => it.d)) / 2) + 2 }, list: L.list.sort((a, b) => b.d - a.d) };
}
// The stalls: the box, the stalls' centres and who tastes where.
function stallLayout(size) {
  return { size, h: 66, ...{
    wide: { w: 236, stalls: [{ x: 71, cook: "front_cook1" }, { x: 164, cook: "front_cook2" }], tasters: [{ sp: "taste_taste1", x: 27 }, { sp: "taste_taste2", x: 119, child: true }, { sp: "taste_taste3", x: 209, flip: true }] },
    narrow: { w: 154, stalls: [{ x: 77, cook: "front_cook1" }], tasters: [{ sp: "taste_taste1", x: 30 }, { sp: "taste_taste3", x: 124, flip: true }] },
    small: { w: 130, stalls: [{ x: 32, cook: "front_cook1" }], tasters: [{ sp: "taste_taste3", x: 74, flip: true }, { sp: "taste_taste2", x: 102, flip: true, child: true }] },
  }[size] };
}

// ---- the decorations: one card, one box, every figure its own picture
// Frame f of a figure: its body and the strips it wears.
function pose(el, f) {
  if (!el) return;
  const w = parseFloat(el.style.width);
  for (const img of el.firstChild.children) img.style.transform = `translateX(${-f * w}px)`;
}
const figEl = (box, k) => box.el.querySelector(`[data-k="${k}"]`);
// One figure in a box: its picture at centre x, feet on floor - d, with what
// the weather puts on it; an umbrella behind it, its shaft in the hand at
// column hand of the sheet.
function figHtml(S, k, it, look, floor, o = {}) {
  const sp = S[it.sp], x = it.x - sp.w / 2, y = floor - it.d - sp.h;
  let h = frameHtml(sp, o.frame || 0, x, y, { attrs: `data-k="${k}" data-role="${it.role}"`, flip: it.flip });
  const extra = look.acc === "snow" && !o.bare ? S[`${it.sp}Snow`] : null;
  if (extra) h = h.replace(/<\/div><\/div>$/, `${imgHtml(extra, 0, 0, { attrs: 'data-look="snow"', style: `transform:translateX(${-(o.frame || 0) * sp.w}px)` })}</div></div>`);
  if (o.hand == null) return h;
  const u = sharedArt().umbrella, dx = (o.hand + 1) * 2 - 18;
  return imgHtml(u, it.flip ? x + sp.w - dx - u.w : x + dx, y - (it.child ? 8 : 16), { attrs: 'data-look="umbrella"' }) + h;
}
// The frame each figure rests in between sequences.
const REST = { rattle: 1 };
function drawKabar(box) {
  const S = sprites(), d = box.data, L = d.layout, look = LOOKS.of(box.ctx), floor = box.h, left = Math.round((box.w - L.w) / 2);
  let h = "";
  // the dancing floor the people stand and sit round
  h += imgHtml(S[`floor_${L.size}`], left + L.floor.l, floor - L.floor.h - 1, { attrs: "data-floor", style: "opacity:.7" });
  if (look.glow) h += [0.3, 0.7].map((q) => steadyGlowHtml(64, left + L.w * q, floor - 30, { opacity: 0.75, attrs: "data-glow" })).join("");
  L.list.forEach((it, k) => { h += figHtml(S, k, { ...it, x: left + it.x }, look, floor, { frame: d.frames[k] || 0, hand: look.acc === "umbrella" && it.umbrella ? 12 : null }); });
  box.el.innerHTML = h;
}
function drawStalls(box) {
  const S = sprites(), d = box.data, L = d.layout, look = LOOKS.of(box.ctx), floor = box.h, left = Math.round((box.w - L.w) / 2);
  let h = "";
  if (look.glow) h += L.stalls.map((s) => steadyGlowHtml(56, left + s.x, floor - 36, { opacity: 0.75, attrs: "data-glow" })).join("");
  L.stalls.forEach((s, i) => {
    const aw = S.awning, x = left + s.x - aw.w / 2;
    h += frameHtml(aw, d.flap, x, floor - aw.h, { attrs: "data-awning" });
    if (look.acc === "snow") h += frameHtml(S.awningSnow, 0, x, floor - aw.h, {});
    h += figHtml(S, `c${i}`, { role: "cook", sp: s.cook, x: left + s.x, d: 4 }, look, floor, { bare: true, frame: d.cook || 0 });
    h += frameHtml(S.table, 0, left + s.x - S.table.w / 2, floor - S.table.h, { attrs: "data-table" });
  });
  L.tasters.forEach((t, i) => { h += figHtml(S, i, { role: "taster", d: 0, ...t, x: left + t.x }, look, floor, { frame: d.frames[i] || 0, hand: look.acc === "umbrella" ? 3 : null }); });
  box.el.innerHTML = h;
}
// How far a scene reaches above its box: umbrellas, or a small hop.
const reachOf = (ctx) => (LOOKS.of(ctx).acc === "umbrella" ? 14 : 3);
// The card for a scene (layoutOf(size): its box): of those with room for it
// under the keep-clear line (else it would not be drawn), the one where the
// least is drawn over above it (a wide card first when that is equal).
function sceneCard(run, layoutOf, reach) {
  const need = (c) => { const L = layoutOf(sizeFor(innerWidth, c.width)); return { w: L.w, up: L.h - 3 }; };
  const all = DECOR.forDecor(run.owner), cards = all.filter((c) => sizeFor(innerWidth, c.width) && c.top < innerHeight * 0.8 && (all.standIn || c.room >= need(c).up + reach));
  const cost = new Map(cards.map((c) => [c, blankCost(c, spotNeed(need(c)))]));
  // each card measured for its own box, a blank one (cost 0) first: no spot of one size for all
  return blankFirst(cards.sort((p, q) => cost.get(p) - cost.get(q) || q.width - p.width), null)[0] || null;
}
// The decoration of a scene (one a window, made again when the weather's look
// changes or its card has left the view: after a scroll the scene goes on on
// a card that can be seen) → it, or null without a card.
function sceneDecor(X, name, layoutOf, draw) {
  const { run, ctx, W } = X, key = `${name}:${LOOKS.of(ctx).acc}:${LOOKS.of(ctx).glow}`;
  if (onView(W.decor) && W.key === key) return W.decor;
  const old = W.decor;
  W.decor = null;
  if (propLive(old)) DECOR.retire(old);
  const reach = reachOf(ctx), card = sceneCard(run, layoutOf, reach);
  if (!card) return null;
  const layout = layoutOf(sizeFor(innerWidth, card.width));
  W.key = key;
  return (W.decor = run.decorate({
    id: `kf-${name}`, zone: "centre-top", at: 0.5, w: layout.w, h: layout.h, inset: 3, sink: 3, reach,
    data: { el: card.el, layout, frames: layout.list ? layout.list.map((it) => REST[it.role] || 0) : [], flap: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw, grow: (box) => fadeIn(box, 800),
  }));
}
// Standing on a card that can be seen (while a scroll has it faded out it
// still has its box; once its card is out of view it has none).
const onView = (d) => !!(propLive(d) && boxesOf(d).length);
// Set figure k of the decoration (kept for redraws).
function setFig(d, k, f) {
  if (!d || d.dead || d.data.frames[k] === f) return;
  d.data.frames[k] = f;
  for (const box of boxesOf(d)) pose(figEl(box, k), f);
}
function breaths(X, d, keys) {
  for (const box of boxesOf(d)) for (const k of keys) {
    const el = figEl(box, k);
    if (el) breath(X.run, box.x + parseFloat(el.style.left) + parseFloat(el.style.width) / 2 + 6, box.y + parseFloat(el.style.top) + 12, { parent: d.g });
  }
}

// ---- the kabar: the singer's line, then everyone's answer
const TICK = 420;
// What the drummer and the drum show on beat t: both hands on the skin, then
// one lifted, both, the other.
const beatOf = (t) => [1, 0, 2, 0][t % 4];
// What somebody of the ring does on beat t (i: which one). While the singer
// calls: sways, fans themselves (every second one, in the heat) or holds an
// umbrella. Then all answer: they clap together, or sing under the umbrella,
// or, with a fan in the hand, sing and go on fanning.
function ringFrame(t, i, o = {}) {
  const call = t % 8 < 4;
  if (o.umbrella) return call ? 7 : 8;
  if (o.fan && i % 2 === 0) return (call ? 5 : 9) + (t % 2);
  return call ? ((t + i) % 2 ? 3 : 0) : 1 + (t % 2);
}
async function kabar(X) {
  const { run, ctx, P } = X, d = sceneDecor(X, "kabar", kabarLayout, drawKabar);
  if (!d) return quiet(X);
  const list = d.data.layout.list, keys = (role) => list.map((it, k) => (it.role === role ? k : -1)).filter((k) => k >= 0);
  const singer = keys("singer")[0], ring = keys("ring"), front = keys("front"), dancers = keys("dancer"), drummer = keys("drummer")[0], drum = keys("drum")[0], rattle = keys("rattle")[0];
  const look = LOOKS.of(ctx), slow = !P.stop;
  for (let t = 0; t < 40; t++) {
    // a gust: skirts and long hair blow for three beats of five
    const g = P.wind >= 2 && t % 5 < 3, gust = (f, n) => f + (g ? n : 0), phrase = t % 8, call = phrase < 4;
    setFig(d, drummer, beatOf(t));
    setFig(d, drum, beatOf(t));
    setFig(d, rattle, t % 2 ? 2 : 0);
    dancers.forEach((k, i) => setFig(d, k, gust((Math.floor(t / (slow ? 2 : 1)) + i * 2) % 4, DANCE_FRAMES)));
    setFig(d, singer, gust(call ? 4 : 0, RING_FRAMES));
    ring.forEach((k, i) => setFig(d, k, gust(ringFrame(t, i, { umbrella: P.umbrella && list[k].umbrella, fan: P.fan }), RING_FRAMES)));
    front.forEach((k, i) => setFig(d, k, gust(ringFrame(t, i), RING_FRAMES)));
    if (phrase === 5) for (const box of boxesOf(d)) for (const k of [...ring, ...front]) { const el = figEl(box, k); if (el && !(P.umbrella && list[k].umbrella)) run.fx(el, [{ transform: "translateY(0)" }, { transform: "translateY(-3px)" }, { transform: "translateY(0)" }], { duration: 420 }); }
    if (look.breath && phrase === 4) breaths(X, d, [singer, ...ring]);
    if (!(await run.sleep(TICK))) return false;
    if (!onView(d)) return true; // its card was scrolled away: the next sequence finds another
  }
  return true;
}

// ---- the stalls
async function stalls(X) {
  const { run, P } = X, d = sceneDecor(X, "stalls", stallLayout, drawStalls);
  if (!d) return quiet(X);
  const n = d.data.layout.tasters.length, flutter = P.wind >= 2 ? 1 : 0;
  for (let t = 0; t < 28; t++) {
    d.data.layout.tasters.forEach((it, i) => setFig(d, i, P.umbrella ? 3 : [0, 1, 1, 0, 2, 0, 0][(t + i * 2) % 7]));
    if (P.fan) { d.data.cook = 5 + (t % 2); for (const box of boxesOf(d)) box.el.querySelectorAll('[data-role="cook"]').forEach((el) => pose(el, d.data.cook)); }
    if (flutter || t % 6 === 0) {
      d.data.flap = flutter ? t % 2 : 0;
      for (const box of boxesOf(d)) box.el.querySelectorAll("[data-awning]").forEach((el) => setFrame(el, sprites().awning, d.data.flap));
    }
    if (LOOKS.of(X.ctx).breath && t % 5 === 2) breaths(X, d, ["c0", "c1", ...Array(n).keys()]);
    if (!(await run.sleep(550))) return false;
    if (!onView(d)) return true;
  }
  return true;
}

// ---- the walkers
// kind "walker": free hands, so an umbrella in the rain and a fan in the heat.
function walker(X, C, kind, name) {
  const { run, S, P, look } = X, free = kind === "walker", hold = free && P.umbrella;
  return C.actor(S[name + (hold ? "Hold" : free && P.fan ? "Fan" : "")], kind, {
    dress: (el) => {
      if (free && P.fan) el.dataset.kfFan = "";
      LOOKS.dress(run, el, look, { umbrella: hold ? [8, -16] : null, strips: { snow: S[`${name}Snow`] }, sweat: false, glow: 60, mouth: [4, 10] });
    },
  });
}
const ROOM = 60; // a figure and its umbrella
const speeds = (look, v) => ({ speed: v * (look.hurry ? LOOKS.HURRY : 1), cycle: look.hurry ? 340 : 520 });
// The parade walks SPACING seconds apart, at any speed (a hop off the last
// card is over before the next one comes). Its stop needs that much route
// behind the leader for everybody else, or they would stand on one spot.
const SPACING = 1.25;
// Where the whole parade can stand spread out: the first place, from 80 % of
// the second leg on, with (n - 1) × gap px of route before it → { leg, x } or
// null: this route is too short for n people.
function paradeStop(legs, n, gap) {
  const need = (n - 1) * gap, len = (L) => Math.abs(L.x1 - L.x0);
  let before = 0;
  for (let g = 0; g < legs.length; g++) {
    const L = legs[g], at = Math.max(len(L) * 0.8, need - before);
    if (g >= Math.min(1, legs.length - 1) && at <= len(L)) return { leg: g, x: L.x0 + legDir(L) * at };
    before += len(L);
  }
  return null;
}
// Who walks, and where they stop: all six; three on a phone or where only
// three have room to stand; no stop where not even they have.
function paradePlan(legs, phone, stop, gap) {
  const [few, all] = [paradeCast(true), paradeCast(false)];
  if (!stop) return { cast: phone ? few : all, stop: null };
  const spot = phone ? null : paradeStop(legs, all.length, gap);
  return spot ? { cast: all, stop: spot } : { cast: few, stop: paradeStop(legs, few.length, gap) };
}
async function parade(X) {
  X.walked = true;
  const { run, P, side, phone, look } = X, V = speeds(look, P.speed), gap = V.speed * SPACING;
  const legs = routeVia(run, { side, room: ROOM, max: 3 }), { cast, stop } = paradePlan(legs || [edgeLeg(side)], phone, P.stop, gap);
  return castPass(run, { side, legs, ...V }, async (C) => {
    const M = cast.map(([kind, name]) => ({ kind, a: walker(X, C, kind, name) }));
    // they stop, strike and shake on the spot, then move off
    const stops = stop ? [{ ...stop, action: () => C.hold(M.map((m) => [m.a, m.kind === "walker" ? (look.acc === "umbrella" ? 6 : [7, 8]) : [7, 8]]), 2600, 380) }] : [];
    await groupPass(C, legs, M, {
      side, gap, stops, stand: 6,
      slip: look.slip && { leg: 0, frame: 5, who: (m) => m.kind === "walker" },
    });
  });
}
// One person, unhurried: across the cards with one pause.
async function quiet(X) {
  X.walked = true;
  const { run, P, side, look } = X;
  const legs = routeVia(run, { side, room: ROOM, max: 3 });
  return castPass(run, { side, legs, ...speeds(look, P.speed) }, async (C) => {
    const M = [{ a: walker(X, C, "walker", "walk_walkA") }];
    const g = legs ? Math.min(1, legs.length - 1) : 0, L = legs && legs[g];
    const stops = P.stop ? [{ leg: g, x: L ? onLeg(L, (L.x0 + L.x1) / 2) : innerWidth / 2, action: () => C.wait(2600) }] : [];
    await groupPass(C, legs, M, { side, stops, stand: 6, slip: look.slip && { leg: 0, frame: 5 } });
  });
}

// ---- one sequence
const PLAY_OF = { quiet, parade, stalls, kabar };
async function play(run, ctx) {
  const S = sprites(), W = run.kf || (run.kf = { step: 0 });
  const side = W.step++ % 2 ? -1 : 1, P = plan(ctx);
  const X = { run, S, ctx, P, W, side, phone: innerWidth < 600, look: LOOKS.of(ctx) };
  if (!(await run.settle(1500))) return;
  // a scene left from another time of day goes
  if (propLive(W.decor) && !W.key.startsWith(`${P.scene}:`)) { DECOR.retire(W.decor); W.decor = null; }
  await PLAY_OF[P.scene](X);
  await run.sleep(!X.walked ? 200 : 1200 + Math.random() * 800);
}

defineSeason({
  id: "fet-kaf-fr",
  name: "Fèt Kaf",
  aka: ["20 désanm", "Fête réunionnaise de la liberté"],
  since: "0.3.4",
  version: 2,
  cultures: ["france"],
  region: "La Réunion",
  date: DATE.fixed(12, 20),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    decor: { name: "the kabar", id: "kf-kabar", min: 1 },
  },
  internals: { ART, KF_PAL, SKINS, PEOPLE, SCENES, DRUM, RATTLE, TABLE, AWNING, RING_FRAMES, DANCE_FRAMES, sprites, plan, sceneOf, paradeCast, paradeStop, paradePlan, SPACING, MIRRORED, kabarLayout, stallLayout, sizeFor, beatOf, ringFrame, onView },
});
} // end of the show's own code
}

// Skyfolk 0.3.3, show file "mardi-gras-us": built from src/seasons/mardi-gras-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "mardi-gras-us";
export const helpers = ["diary","props","route","spots","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, actorAt, blankFirst, bob, breath, breather, cardLeg, cardSpots, castPass, cell, defineSeason, diaryMark, diaryOf, edgeLeg, evening, fadeIn, firstBox, follow, fr, frameHtml, glowHtml, grid, groupPass, hl, imgHtml, keepChoice, lampsLit, lazyArt, legDir, line, nod, onActor, onLeg, out, pickCard, propDrop, propLive, propSet, puff, px, rise, route, routeStepIn, routeStepOut, routeToCard, routeVia, shadesAt, shadesOn, sharedArt, shown, snowTop, spotFrame, stamp, steadyGlowHtml, stretchLeg, sway, sweat, tint, walkOff, walkRoute, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// mardi-gras-us: Mardi Gras (Shrove Tuesday, Western Easter − 47; the Sunday and Monday before: the king cake at home, small parades by day and by torchlight; Tuesday the maskers, the great parade, the trucks, and from dusk the mask hung up)
//
// The Gulf Coast's Carnival, two lead-up days and the day itself; nothing
// after (Lent begins the next morning). Purple, green and gold swags hang
// from the cards' corners all three days.
//   Sun   the king cake cut at a table in the small hours and at dawn, the
//         tiny baby found in a slice; by day drum and horn, the small float
//         with one masked rider throwing strings of beads to raised hands;
//         from dusk the night parade: torch carriers with steady flames, the
//         drum, the float's lamps, a coin tossed to a carrier.
//   Mon   a parade-goer walks home with the beads in the small hours; the
//         cake at dawn and in the morning; a home-made costume finished on
//         its stand in the afternoon; the night parade from dusk.
//   Tue   maskers in purple, green and gold walk and bow at dawn; the great
//         parade in the morning (band with a sousaphone, the float with two
//         masked riders: beads, doubloons, a small ball); the walking club,
//         the band and a decorated truck in the afternoon; from dusk the
//         maskers' last dance with the drum, in turn with the show's own
//         ending: a masker comes home, takes the mask off and hangs it up
//         with the beads, and the lamp stays on.
// Riders and maskers are anonymous: plain half-masks, satin tunics. Nobody
// drinks; the throws are beads, plain coins and a soft ball. Torches burn
// steadily (one fixed flame per sequence, leaning with the wind).
// Weather: umbrellas and low, steaming torches in rain, fewer throws; no
// torches and a short, hurried parade in a storm; a miss dug out of the
// snow; lamps lit in fog; the float stays out in exceptional weather;
// breath, stamping and one slip when freezing; dark glasses in the heat
// (the masked ones sweat).

// ---- art
const MG_PAL = {
  ...PAL,
  P: "#7b3fa0", Q: "#56287a", E: "#2f9e5b", G: "#e3b53c", H: "#f6dc8a", O: "#f08a2c", F: "#ffd98a", C: "#f3e6c8",
  N: "#2b3a5c", I: "#6b7078", M: "#caa23a", T: "#2f8f8a", R: "#b0532c", D: "#3b3f48", x: "#c68a5e", z: "#8a5a3c",
  i: "#f4b6c2", c: "#d9a05b", h: "#9a6a36", m: "#3f2b5a", j: "#236b45", q: "#a8892f",
};
const SKINS = ["s", "x", "z"]; // one small set shared by every role
// The adult, 12 × 18, drawn once with capitals: A cap (or hair), B hair, J
// jacket or tunic, L trousers, K the half-mask (skin where none) and V its
// edges over the hair (hair where none); s skin.
// 0–3 walk, 4 jump, 5 slip, 6 stand, 7 arms up, 8 catch (one hand high),
// 9 cheer hop, 10 hand forward, 11 bow.
const HEAD = ["....AAAA....", "...AAAAAA...", "...BsssssB..", "...VKkKkKV..", "....sssss...", ".....sss...."];
const BODY = ["...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJs..", "...JJJJJJ...", "...LLLLLL..."];
const LEGS = {
  a: ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".LL......LL.", ".kk......kk."],
  b: ["...LL..LL...", "...LL..LL...", "...LL..LL...", "...LL..LL...", "..kkk..kkk.."],
  tuck: ["...LL..LL...", "..LL....LL..", "..kk....kk..", "............", "............"],
  splay: ["...LL..LL...", "..LL....LL..", ".LL......LL.", "LL........LL", "kk........kk"],
};
const UPPER = [...HEAD, ...BODY];
const ARMS = {
  down: {},
  up: { 1: ".s.AAAAAA.s.", 2: "..JBsssssBJ.", 3: "..JVKkKkKVJ.", 4: "..J.sssss.J.", 5: "..J..sss..J.", 6: "..JJJJJJJJJ.", 7: "...JJJJJJ...", 8: "...JJJJJJ...", 9: "...JJJJJJ...", 10: "...JJJJJJ..." },
  catch: { 1: "...AAAAAA.s.", 2: "...BsssssBJ.", 3: "...VKkKkKVJ.", 4: "....sssss.J.", 5: ".....sss..J.", 6: "...JJJJJJJJ.", 7: "..JJJJJJJ...", 8: "..JJJJJJJ...", 9: "..JJJJJJJ...", 10: "..sJJJJJJ..." },
  jump: { 5: "s....sss...s", 6: ".J.JJJJJJ.J.", 8: "...JJJJJJ...", 9: "...JJJJJJ...", 10: "...JJJJJJ..." },
  slip: { 7: "sJJJJJJJJJJs", 8: "...JJJJJJ...", 9: "...JJJJJJ...", 10: "...JJJJJJ..." },
  forward: { 8: "..JJJJJJJJJs", 9: "..JJJJJJJ...", 10: "..sJJJJJJ..." },
  // the torch carrier: the near hand up holding the pole; 8 the free hand out for a coin
  torch: { 1: "...AAAAAA.s.", 2: "...BsssssBJ.", 3: "...VKkKkKVJ.", 4: "....sssss.J.", 5: ".....sss..J.", 6: "...JJJJJJJJ.", 7: "..JJJJJJJ...", 8: "..JJJJJJJ...", 9: "..JJJJJJJ...", 10: "..sJJJJJJ..." },
  torchOut: { 1: "...AAAAAA.s.", 2: "...BsssssBJ.", 3: "...VKkKkKVJ.", 4: "....sssss.J.", 5: ".....sss..J.", 6: "...JJJJJJJJ.", 7: "..JJJJJJJ...", 8: "..JJJJJJJJJs", 9: "..JJJJJJJ...", 10: "..sJJJJJJ..." },
};
const BOW = ["............", "............", "............", ".....AAAA...", "....AAAAAA..", "....BsssssB.", "....VKkKkKV.", ".....sssss..", "..JJJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJs..", "...LLLLLL..."];
const body = (arms, legs) => [...fr(UPPER, ARMS[arms]), ...LEGS[legs]];
const POSES = [["down", "a"], ["down", "b"], ["down", "a"], ["down", "b"], ["jump", "tuck"], ["slip", "splay"], ["down", "b"], ["up", "b"], ["catch", "b"], ["up", "tuck"], ["forward", "b"]];
const ADULT = [...POSES.map(([a, l]) => body(a, l)), [...BOW, ...LEGS.b]];
const CARRIER = ADULT.map((f, i) => (i <= 3 || i === 6 ? body("torch", POSES[i][1]) : i === 8 ? body("torchOut", "b") : f));
const WALK = 0, JUMP = 4, SLIP = 5, STAND = 6, UP = 7, CATCH = 8, HOP = 9, FWD = 10, BOW_F = 11;
// The child, 10 × 14: 0–3 walk, 4 jump, 5 slip, 6 stand, 7 arms up, 8 catch, 9 hop.
const K_UP = ["...BBBB...", "..BBBBBB..", "..sksksB..", "..sssss...", "...sss....", "..JJJJJJ..", ".JJJJJJJJ.", ".JJJJJJJJ.", ".sJJJJJJs.", "..LLLLLL.."];
const K_LEGS = {
  a: ["..LL..LL..", ".LL....LL.", ".LL....LL.", ".kk....kk."], b: ["..LL..LL..", "..LL..LL..", "..LL..LL..", ".kkk.kkk.."],
  tuck: ["..LL..LL..", ".kk....kk.", "..........", ".........."], splay: ["..LL..LL..", ".LL....LL.", "LL......LL", "kk......kk"],
};
const K_ARMS = {
  down: {}, up: { 1: "s.BBBBBB.s", 2: "J.sksksB.J", 3: "J.sssss..J", 4: "J..sss...J", 5: "JJJJJJJJJJ", 6: "..JJJJJJ..", 7: "..JJJJJJ..", 8: "..JJJJJJ.." },
  catch: { 1: "..BBBBBB.s", 2: "..sksksB.J", 3: "..sssss..J", 4: "...sss...J", 5: "..JJJJJJJJ", 6: ".JJJJJJJ..", 7: ".JJJJJJJ..", 8: ".sJJJJJJ.." },
  jump: { 4: "s..sss...s", 5: ".JJJJJJJJ.", 6: "..JJJJJJ..", 7: "..JJJJJJ..", 8: "..JJJJJJ.." }, slip: { 6: "sJJJJJJJJs", 7: "..JJJJJJ..", 8: "..JJJJJJ.." },
};
const KID = [["down", "a"], ["down", "b"], ["down", "a"], ["down", "b"], ["jump", "tuck"], ["slip", "splay"], ["down", "b"], ["up", "b"], ["catch", "b"], ["up", "tuck"]].map(([a, l]) => [...fr(K_UP, K_ARMS[a]), ...K_LEGS[l]]);
// Who wears what (each in any of the three skins).
const PEOPLE = {
  goerA: { A: "a", B: "a", J: "T", L: "N" }, goerB: { A: "k", B: "k", J: "R", L: "a" }, goerBmask: { A: "k", B: "k", J: "R", L: "a", K: "G" },
  host: { A: "l", B: "l", J: "u", L: "k" }, guest: { A: "b", B: "b", J: "r", L: "N" }, carrier: { A: "k", B: "a", J: "D", L: "k" },
  maskP: { A: "E", B: "a", J: "P", L: "Q", K: "G" }, maskE: { A: "G", B: "k", J: "E", L: "j", K: "P" }, maskG: { A: "P", B: "b", J: "G", L: "q", K: "E" },
  maskPbare: { A: "E", B: "a", J: "P", L: "Q" },
  drum: { A: "N", B: "a", J: "N", L: "C" }, horn: { A: "N", B: "k", J: "N", L: "C" }, sousa: { A: "N", B: "b", J: "N", L: "C" },
};
const KID_WEARS = { B: "a", J: "y", L: "N" };
const dressAs = (frames, map, skin) => tint(frames, { ...map, K: map.K || skin, V: map.K || map.B, s: skin }, "s");
// Overlays on the outlined grids: snow, dark glasses, 1–3 strings of beads at the neck.
const PLAIN = tint(ADULT, { K: "s", V: "B" }, true), KID_PLAIN = KID;
function beadsOn(frames, n) {
  return frames.map((f) => {
    const g = grid(f[0].length + 2, f.length + 2), y = f.findIndex((r) => r.includes("JJJJJJ")), chin = f[y - 1] || "", x0 = chin.indexOf("s"), cx = x0 + ((chin.lastIndexOf("s") - x0) >> 1) + 1;
    if (y < 0 || x0 < 0) return out(g);
    ["P", "E", "G"].slice(0, n).forEach((ch, k) => { px(g, cx - 2 - k, y + 1 + k, ch); px(g, cx + 2 + k, y + 1 + k, ch); hl(g, cx - 1 - k, cx + 1 + k, y + 2 + k, ch); });
    return out(g);
  });
}
// The float, 46 × 26: four wheels (spokes in two positions), a satin skirt in
// three bands, a low brass rail, two masked riders (one on the small float),
// and at the front a big plain half-mask; the truck has a plain cab there.
// 0–1 rolling, 2 the near rider's arm up, 3 the arm out (the throw).
const WHEEL = [[".kkk.", "kkIkk", "k.I.k", ".kkk."], [".kkk.", "k.I.k", "kkIkk", ".kkk."]];
const BIG_MASK = ["GG......GG", "GGGG..GGGG", "G..GGGG..G", "GGGGGGGGGG", ".GGGGGGGG.", "..GG..GG.."];
const CAB = [".NNNNNNN.", "NNNNNNNNN", "NggggggNN", "NggggggNN", "NggggggNN", "NNNNNNNNN", "NNNNNNNNN", "NNNNNNNHN", "NNNNNNNNN", ".kkk.kkk."];
function vehicle(f, o) {
  const g = grid(46, 26), near = dressAs([ADULT[[STAND, STAND, UP, FWD][f]]], PEOPLE.maskP, "s")[0], far = dressAs([ADULT[STAND]], PEOPLE.maskE, "x")[0];
  const put = (rows, dx, dy) => rows.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, dx + x, dy + y, ch)));
  if (o.two) put(far.slice(0, 13), 5, 0);
  put(near.slice(0, 13), 20, 0);
  for (const cx of [6, 15, 30, 39]) put(WHEEL[f % 2], cx - 2, 22);
  hl(g, 2, 43, 21, "a");
  o.bands.forEach((ch, k) => { for (let y = 14 + k * 2 + (k === 2 ? 0 : 0); y <= (k === 2 ? 20 : 15 + k * 2); y++) hl(g, 1, 44, y, ch); });
  hl(g, 1, 44, 13, "M");
  if (o.cab) put(CAB, 36, 11);
  else { put(BIG_MASK, 34, 5); px(g, 38, 11, "a"); px(g, 39, 12, "a"); }
  return out(g);
}
const FLOAT = [0, 1, 2, 3].map((f) => vehicle(f, { two: true, bands: ["P", "E", "G"] }));
const FLOAT_SMALL = [0, 1, 2, 3].map((f) => vehicle(f, { two: false, bands: ["P", "E", "G"] }));
const TRUCK = [0, 1, 2, 3].map((f) => vehicle(f, { two: true, bands: ["G", "P", "E"], cab: true }));
// The torch, 5 × 14: an iron pole and burner; the flame 0 low (wet), 1
// upright, 2 leaning, 3 leaning hard, 4 unlit. One frame per sequence.
const POLE = [".III.", "IIIII", "..I..", "..I..", "..I..", "..I..", "..I..", "..I..", "..I..", "..I.."];
const TORCH = [
  [".....", ".....", "..F..", ".OFO."], ["..F..", ".FOF.", ".OFO.", "..O.."], ["...F.", "..FO.", ".OFO.", "..O.."], ["....F", "...FO", "..OF.", ".OO.."], [".....", ".....", ".....", ".kkk."],
].map((fl) => [...fl, ...POLE]);
// Things thrown: a string of beads (purple, green, gold), a plain coin, a soft ball.
const BEADS = ["P", "E", "G"].map((ch) => [".XXXXX.", "X.....X", "X.....X", ".X...X.", "..XXX.."].map((r) => r.replace(/X/g, ch)));
const COIN = [[".G.", "GHG", ".G."], [".G.", ".H.", ".G."], ["G..", ".H.", "..G"]];
const BALL = [[".PP.", "PPPP", "GGGG", ".GG."]];
const NOTE = ["...k.", "...kk", "...k.", ".kkk.", "kkkk.", ".kk.."];
// The instruments, pinned on the band: a snare with its two sticks (two
// frames), a trumpet at the mouth, a sousaphone's bell over the shoulder.
const SNARE = [["a.......", ".a......", "..CCCC..", ".RRRRRR.", ".RHRHRH.", ".RRRRRR."], ["......a.", ".....a..", "..CCCC..", ".RRRRRR.", ".RHRHRH.", ".RRRRRR."]];
const TRUMPET = [["....MM", "MMMMMM", "....MM"]];
const SOUSA = [["..MMMMMM..", ".MHHHHHHM.", ".MMMMMMMM.", "...MMMM...", "....MM....", "...MM.....", "..MM......", ".MM.......", "MM........", "MM........", "MM........", ".MMM......"]];
// The king cake table, 26 × 14: a cloth, the ring cake iced in three bands.
// 0 whole, 1 a slice out, 2 the slice on a plate, the tiny baby beside it.
function table(f) {
  const g = grid(26, 14), ring = ["..PPEEGGPPEE..", ".PPEEhhhhGGPP.", "PPEEGGPPEEGGPP", "cccccccccccccc", "hhhhhhhhhhhhhh"];
  ring.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== "." && !(f && x >= 11)) px(g, 3 + x, 2 + y, ch); }));
  if (f) for (let y = 3; y <= 6; y++) px(g, 13, y, y === 6 ? "h" : "H"); // the cut face
  hl(g, 2, 17, 7, "n");
  if (f === 2) { hl(g, 19, 23, 7, "n"); hl(g, 20, 22, 5, "G"); hl(g, 20, 22, 6, "c"); hl(g, 24, 25, 5, "i"); hl(g, 24, 25, 6, "i"); px(g, 24, 4, "i"); }
  hl(g, 0, 25, 8, "C"); hl(g, 0, 25, 9, "C"); px(g, 0, 10, "C"); px(g, 25, 10, "C");
  for (let y = 10; y <= 13; y++) { px(g, 3, y, "a"); px(g, 22, y, "a"); }
  return out(g);
}
const TABLE = [0, 1, 2].map(table);
const SLICE = [[".PEG.", "ccccc", "nnnnn"]];
// The costume stand, 12 × 22: 0 tunic and mask, 1 tunic only, 2 bare, 3–5
// the mask and one to three strings of beads, 6 the mask alone, 7 the tunic
// and mask before its last gold trim.
function stand(f) {
  const g = grid(12, 22), tunic = f <= 1 || f === 7, mask = f === 0 || f >= 3;
  for (let y = 3; y <= 19; y++) hl(g, 5, 6, y, "b");
  hl(g, 1, 10, 4, "b"); hl(g, 2, 9, 20, "a"); hl(g, 1, 10, 21, "a");
  if (tunic) { for (let y = 5; y <= 14; y++) hl(g, y < 7 ? 2 : 3, y < 7 ? 9 : 8, y, "P"); hl(g, 1, 10, 5, "P"); if (f !== 7) hl(g, 3, 8, 14, "G"); }
  if (mask) { hl(g, 3, 8, 1, "G"); hl(g, 3, 8, 2, "G"); px(g, 4, 1, "k"); px(g, 7, 1, "k"); px(g, 2, 1, "G"); px(g, 9, 1, "G"); }
  if (f >= 3 && f <= 5) [[1, 4, 9, "P"], [7, 10, 9, "E"], [2, 9, 12, "G"]].slice(0, f - 2).forEach(([a, b, y, ch]) => { line(g, a, 5, a + 1, y - 1, ch); line(g, b, 5, b - 1, y - 1, ch); hl(g, a + 1, b - 1, y, ch); });
  return out(g);
}
const STAND_F = [0, 1, 2, 3, 4, 5, 6, 7].map(stand);
const MASK_HELD = [["G....G", "GkGGkG", ".GGGG."]];
// The swags, 16 × 10: a knot of cloth at a card's corner with three tails;
// 0 limp and dark (wet), 1 hanging, 2 lifted, 3 streaming (windOf).
const TAILS = [[[0, 9], [2, 9], [4, 9]], [[0, 9], [3, 8], [6, 7]], [[4, 9], [8, 7], [12, 5]], [[9, 6], [12, 4], [14, 2]]];
const SWAG = TAILS.map((ends, f) => {
  const g = grid(16, 10), cols = f ? ["P", "E", "G"] : ["Q", "j", "q"];
  ends.forEach(([x, y], k) => { for (const w of [0, 1]) line(g, 2 * k + w, 2, Math.min(15, x + w), y, cols[k]); });
  hl(g, 0, 1, 0, cols[2]); hl(g, 4, 5, 0, cols[2]); hl(g, 0, 5, 1, cols[2]); px(g, 2, 1, f ? "H" : "q"); px(g, 3, 1, f ? "H" : "q");
  return out(g);
});

const A = (frames, o = {}) => ({ frames, pal: MG_PAL, ...o });
const strip = (frames) => A(frames, { ring: false });
const ART = {
  kid0: A(dressAs(KID, KID_WEARS, "s")), kid1: A(dressAs(KID, KID_WEARS, "x")), kid2: A(dressAs(KID, KID_WEARS, "z")),
  adultSnow: strip(snowTop(ADULT, { rel: true })), kidSnow: strip(snowTop(KID, { rel: true })),
  adultShades: strip(shadesOn(PLAIN, shadesAt([BOW_F]))), carrierShades: strip(shadesOn(tint(CARRIER, { K: "s", V: "B" }, true), shadesAt([]))), kidShades: strip(shadesOn(KID_PLAIN, shadesAt([]))),
  carrierSnow: strip(snowTop(CARRIER, { rel: true })),
  beads1: strip(beadsOn(ADULT, 1)), beads2: strip(beadsOn(ADULT, 2)), beads3: strip(beadsOn(ADULT, 3)),
  kbeads1: strip(beadsOn(KID, 1)), kbeads2: strip(beadsOn(KID, 2)), kbeads3: strip(beadsOn(KID, 3)),
  float: A(FLOAT), floatSmall: A(FLOAT_SMALL), truck: A(TRUCK),
  floatSnow: strip(snowTop(FLOAT, { maxRow: 13 })), floatSmallSnow: strip(snowTop(FLOAT_SMALL, { maxRow: 13 })), truckSnow: strip(snowTop(TRUCK, { maxRow: 13 })),
  torch: A(TORCH), beads: A(BEADS), coin: A(COIN), ball: A(BALL), note: A([NOTE], { ring: false }),
  snare: A(SNARE), trumpet: A(TRUMPET), sousaphone: A(SOUSA),
  table: A(TABLE), slice: A(SLICE), stand: A(STAND_F), maskHeld: A(MASK_HELD), swag: A(SWAG),
};
for (const [who, map] of Object.entries(PEOPLE)) SKINS.forEach((s, i) => { ART[who + i] = A(dressAs(who === "carrier" ? CARRIER : ADULT, map, s)); });
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scene per part row and cell (the small hours, dawn, morning,
// afternoon, dusk, the evening); a list takes turns, the first opening.
const SCENES = Object.freeze({
  sun: ["cake", "cake", "parade", "parade", "night-parade", "night-parade"],
  mon: ["home", "cake", "cake", "costume", "night-parade", "night-parade"],
  tue: ["home", "maskers", "parade", "trucks", ["maskers", "close"], ["maskers", "close"]],
});
const INDOOR = new Set(["cake", "costume", "close"]);
const rowOf = (ctx) => (ctx.part !== "lead" ? "tue" : (ctx.daysToDay ? ctx.daysToDay === 1 : (ctx.dayIndex | 0) >= 1) ? "mon" : "sun");
// The torch's flame by the wind (0 low in the wet … 3 leaning hard); the swags' frame.
const torchFrame = (ctx) => windOf(ctx);
const swagFrame = (ctx) => windOf(ctx);
// What a parade throws in one sequence: { n, items } (never a cup: nothing in
// a hand that could read as a drink). rnd: the great parade's 6–8, the
// truck's 5–6, the night's 3–4.
function throwsOf(ctx, scene, rnd = Math.random) {
  if (typeof rnd !== "function") rnd = Math.random;
  const f = ctx.family, great = scene === "parade" && rowOf(ctx) === "tue";
  if (f === "exceptional" || !["parade", "trucks", "night-parade"].includes(scene)) return { n: 0, items: [] };
  let n = scene === "trucks" ? 5 + Math.floor(rnd() * 2) : scene === "night-parade" ? 3 + Math.floor(rnd() * 2) : great ? 6 + Math.floor(rnd() * 3) : 3;
  if (f === "storm") n = 3; else if (f === "rain") n = Math.min(n, 4);
  const pattern = great ? ["beads", "coin", "beads", "ball", "beads", "coin", "beads", "beads"] : scene === "trucks" ? ["beads", "coin", "beads", "beads", "coin", "beads"] : ["beads", "beads", "beads", "beads"];
  return { n, items: pattern.slice(0, n).map((k) => (k === "ball" && f === "storm" ? "beads" : k)) };
}
// One sequence's plan; st: what the date has seen ({ n: sequences begun, caught: 0–3 }).
// → { row, cell, scene, opener (a list's first scene: it plays on even
// sequences, scene on odd ones), now (the scene of this sequence), ... }
function plan(ctx, st) {
  st = st || {};
  const row = rowOf(ctx), c = cell(ctx), v = SCENES[row][c], list = Array.isArray(v), f = ctx.family, wind = windOf(ctx);
  const opener = list ? v[0] : null, scene = list ? v[1] : v, now = list && !((st.n | 0) % 2) ? opener : scene;
  return {
    row, cell: c, scene, opener, now, indoor: INDOOR.has(now), wind, torch: torchFrame(ctx), swag: swagFrame(ctx),
    great: row === "tue" && now === "parade", carriers: f === "storm" || now !== "night-parade" ? 0 : 2,
    vehicle: f === "exceptional" ? null : now === "parade" ? (row === "tue" ? "float" : "floatSmall") : now === "trucks" ? "truck" : now === "night-parade" ? "floatSmall" : null,
    speed: f === "storm" ? 50 : 35, drum: now === "maskers" && c >= 4, bow: now === "maskers" && f !== "storm",
    maskers: now === "maskers" ? (c === 1 ? 2 : 3) : 0, kid: row === "tue" && now === "home", guests: 1,
    caught: Math.max(1, Math.min(3, st.caught | 0)), steam: wind === 0, stamp: ctx.band === "freezing", lamps: lampsLit(ctx),
  };
}
// The scene this sequence plays (a list's turn by the sequences the date has seen).
const sceneOf = (ctx, st) => plan(ctx, st).now;

// ---- the people
const ROOM = 64;
// Per kind: its sprite family, its strips, whether it may take an umbrella
// (none with an instrument or a torch), slip, and its pinned instrument.
const KIND = {
  goerA: {}, goerB: {}, host: {}, guest: {}, maskP: { masked: true }, maskE: { masked: true }, maskG: { masked: true },
  drum: { held: "snare", noUmb: true }, horn: { held: "trumpet", noUmb: true }, sousa: { held: "sousaphone", noUmb: true, noSlip: true },
  carrier: { torch: true, noUmb: true, noSlip: true },
};
const NOTE_OF = { drum: 1, horn: 2, sousa: 2 };
const speeds = (look, v) => { const k = look.hurry ? LOOKS.HURRY : 1; return { speed: v * k, cycle: 480 / k }; };
// One figure of a scene: { kind, K, a, slip }. o: name, beads (strings worn), look, skin.
function person(X, C, kind, o = {}) {
  const { run, S, ctx, P } = X, K = KIND[kind] || {}, look = o.look || X.look, skin = o.skin != null ? o.skin : X.skin(), kid = kind === "kid";
  const sp = kid ? S["kid" + skin] : S[kind + skin];
  const a = C.actor(sp, o.name || kind, {
    dress: (el) => {
      LOOKS.dress(run, el, look, {
        umbrella: K.noUmb ? null : kid ? [-13, -16] : [-11, -14],
        strips: { snow: S[kid ? "kidSnow" : K.torch ? "carrierSnow" : "adultSnow"], shades: K.masked ? null : S[kid ? "kidShades" : K.torch ? "carrierShades" : "adultShades"] },
        glow: K.torch ? 0 : 60, mouth: kid ? [3, 9] : [4, 10],
      });
      if (o.beads) run.wear(el, S[(kid ? "kbeads" : "beads") + Math.min(3, o.beads)], null, null, "beads");
      if (K.held === "snare") { const d = wearFrame(el, S.snare, 10, 12, "snare", 0); run.loop(d.querySelector("img"), S.snare.w, 600, 2); }
      if (K.held === "trumpet") wearFrame(el, S.trumpet, 16, 6, "trumpet");
      if (K.held === "sousaphone") wearFrame(el, S.sousaphone, -2, -16, "sousaphone");
      if (K.torch) torchOn(run, el, S, P);
    },
  });
  return { kind, K, a, slip: !K.noSlip && !K.held, note: NOTE_OF[kind] || 0 };
}
// A torch held up in the carrier's raised hand: one fixed flame (by the wind)
// with its steady glow; in the wet a pale wisp of steam now and then.
function torchOn(run, el, S, P) {
  wearFrame(el, S.torch, 16, -18, "torch", P.torch);
  el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(40, 23, -9, { opacity: 0.38, attrs: "data-torch-glow" }));
  if (P.steam) follow(run, el, breather(run, [9, -12], { every: 3000, puff: { n: 2, spread: 4, colour: "#d9dde3", dy: -8 } }), 200);
}

// ---- things thrown, caught and missed
// The standing crowd: one decoration of goers on the route's cards (one a
// card, never on the first leg), each with its strings of beads, the weather's
// strip, an umbrella, a glow. → the decoration (data.spots: { el, k, kind,
// x, frame, beads, cx, top, x0, y0 }) or null.
function crowdOn(X, legs, kinds) {
  const { run, S, ctx, D } = X, list = [], look = LOOKS.of(ctx), acc = look.acc === "snow" ? "Snow" : look.acc === "shades" ? "Shades" : null;
  for (let k = 1; k < legs.length && list.length < kinds.length; k++) {
    const L = legs[k], c = L.c;
    if (!c || c.room < 58) continue;
    const kind = kinds[list.length], len = Math.abs(L.x1 - L.x0), x = L.x0 + legDir(L) * Math.max(20, Math.min(len - 10, len * 0.7));
    stretchLeg(L, x - legDir(L) * 90, x + legDir(L) * 30);
    list.push({ el: c.el, k, kind, x, frame: STAND, skin: X.skin(), beads: list.length ? 0 : (D.st.caught | 0), frac: Math.min(1, Math.max(0, (x - 14 - (c.left + 6)) / Math.max(1, c.width - 40))) });
  }
  if (!list.length) return null;
  const spOf = (s) => S[(s.kind === "kid" ? "kid" : s.kind) + s.skin];
  const d = cardSpots(run, "mg-crowd", list, {
    h: 58, sprite: (box) => spOf(box.data.spots.find((s) => s.el === box.card.el) || list[0]),
    drawn: (box, s) => {
      const win = box.el.querySelector("[data-spot] > div"), kid = s.kind === "kid", f = s.frame || 0;
      const add = (sp) => sp && win.insertAdjacentHTML("beforeend", imgHtml(sp, 0, 0, { style: `transform:translateX(${-f * sp.w}px)` }));
      if (acc) add(S[(kid ? "kid" : "adult") + acc]);
      if (s.beads) add(S[(kid ? "kbeads" : "beads") + Math.min(3, s.beads)]);
      if (look.acc === "umbrella") box.el.insertAdjacentHTML("beforeend", imgHtml(sharedArt().umbrella, s.x0 - box.x + (kid ? -13 : -11), s.y0 - box.y + (kid ? -16 : -14), { attrs: `data-umb="${s.k}"` })); // the shaft in the free hand, as the walkers hold it
      if (look.glow) box.el.insertAdjacentHTML("afterbegin", glowHtml(40, s.cx - box.x, s.y0 - box.y + 16));
    },
  });
  d.data.raise = look.acc === "umbrella" ? CATCH : UP; // under an umbrella one hand goes up
  if (X.P.stamp) { // in a frost the waiting goers stamp their feet
    const tick = () => { if (d.dead || run.dead) return; for (const s of d.data.spots) if (!s.busy) spotSet(d, s, s.frame === STAND ? 1 : STAND); run.later(520, tick); };
    run.later(520, tick);
  }
  return d;
}
// In the wet a goer tips the umbrella aside while a torch passes, so no
// flame is ever seen under an umbrella.
function tipAside(X, M, crowd) {
  const { run } = X, torches = M.filter((m) => m.K.torch);
  if (!torches.length) return;
  const tick = () => {
    if (crowd.dead || run.dead) return;
    for (const s of crowd.data.spots) {
      const box = crowd.boxes && crowd.boxes.get(s.el), u = box && box.el.querySelector(`[data-umb="${s.k}"]`);
      if (!u) continue;
      const near = torches.some((m) => { const at = actorAt(m.a.el); return at && Math.abs(at.x - s.cx) < 40 && Math.abs(at.y - s.top) < 30; });
      u.style.visibility = near ? "hidden" : "";
    }
    run.later(100, tick);
  };
  tick();
}
// A goer's frame, the overlays stepping with the body.
const spotSet = (d, s, f) => { const el = spotFrame(d, s, f); if (el) el.querySelectorAll("img").forEach((i) => { i.style.transform = `translateX(${-f * parseFloat(el.style.width)}px)`; }); };
const spotPose = (d, s, f, ms) => { s.busy = true; spotSet(d, s, f); if (ms) d.run.later(ms, () => { s.busy = false; spotSet(d, s, STAND); }); };
// Where a goer's raised hand is (viewport px).
const handOf = (s) => ({ x: s.x0 + (s.kind === "kid" ? 20 : 23), y: s.y0 + 8 });
const TOSS = { beads: (i) => ["beads", i % 3], coin: () => ["coin", 0], ball: () => ["ball", 0] };
// kind thrown from `from` to goer s (a catch), or onto the card at `to` (a
// miss: it lies 6 s and fades; snow swallows it and the nearest goer digs it
// out; in the wet a coin splashes). Every catch of beads adds a string.
async function pitch(X, C, kind, i, from, s, crowd, to, o = {}) {
  const { run, S, ctx, D } = X, [key, f] = TOSS[kind](i), sp = S[key], tied = o.fixed ? 'data-sf-fixed=""' : 'data-sf-tied=""';
  if (o.fixed) return C.toss(sp, f, from, { x: from.x + (o.dir || 1) * 120, y: innerHeight + 30 }, 80, 1200, { attrs: tied, spin: 180 });
  if (!s) {
    const drift = X.P.wind >= 2 ? (o.dir || 1) * 26 : 0, at = { x: to.x + drift, y: to.y };
    const el = await C.toss(sp, f, from, at, 40, 750, { keep: true, attrs: tied, spin: key === "coin" ? 360 : 90 });
    if (!el) return false;
    const gone = () => el.remove(), g = { el, card: null, x: at.x, top: at.y };
    run.gifts.add(g); // a scroll fades it for good, as things landed on cards do
    if (ctx.family === "snow") {
      run.gifts.delete(g);
      puff(run, at.x, at.y - 2, { n: 4, spread: 12 });
      run.fx(el, [{ opacity: 1 }, { opacity: 0, transform: `${el.style.transform} translateY(4px)` }], { duration: 450, fill: "forwards" }).finished.then(gone, gone);
      const near = crowd && crowd.data.spots.filter((p) => p.cx != null && !p.busy).sort((p, q) => Math.abs(p.cx - at.x) - Math.abs(q.cx - at.x))[0];
      if (near && near.kind !== "kid") { spotPose(crowd, near, BOW_F); run.later(900, () => spotPose(crowd, near, CATCH, 1000)); }
      return true;
    }
    if (ctx.wet > 0 || ctx.family === "rain" || ctx.family === "storm") puff(run, at.x, at.y - 1, { n: 3, spread: 10, colour: "#b9d4ea", dy: -4 });
    run.later(6000, () => run.vanish(g, 600));
    return true;
  }
  spotPose(crowd, s, crowd.data.raise);
  if (!(await C.toss(sp, f, from, handOf(s), 50, 700, { attrs: tied, spin: 90 }))) return false;
  spotPose(crowd, s, CATCH);
  run.later(500, () => spotPose(crowd, s, HOP));
  run.later(900, () => {
    if (key === "beads" && s.beads < 3) {
      s.beads++;
      if (crowd.data.spots[0] === s && s.beads > (D.st.caught | 0)) diaryMark(D, "caught", s.beads); // the first goer's catch: the date keeps it
      DECOR.redraw(crowd);
    }
    spotPose(crowd, s, key === "beads" ? STAND : CATCH, 900);
  });
  return true;
}

// ---- the float and the truck
// It fades in at its card's end, rolls along it, throws every 1.6 s (to a
// raised hand, or onto its card ahead; in the wind every second falls short),
// then fades out at the other end (a float does not jump). No cards: along
// the bottom edge, its throws falling away.
async function rollOn(X, C, fc, side, crowd, T) {
  const { run, S, ctx, P } = X, key = P.vehicle, sp = S[key], two = key !== "floatSmall";
  const v = C.actor(sp, (key === "truck" ? { name: "truck" } : { name: "float" }).name, {
    n: 2, cycle: 600,
    dress: (el) => {
      LOOKS.dress(run, el, X.look, { strips: { snow: S[key + "Snow"] }, glow: 0, sweat: false });
      if (P.lamps) { run.glow(el, 48, 10, sp.h - 18); run.glow(el, 48, sp.w - 10, sp.h - 18); }
      if (X.look.sweat) follow(run, el, breather(run, two ? [[8, 6], [-22, 6]] : [[8, 6]], { every: 1400, fx: sweat }), 150);
    },
  });
  let n = 0;
  const throwOne = async (pos, d, ahead) => {
    if (n >= T.n) return;
    const kind = T.items[n], i = n++, spots = crowd ? crowd.data.spots.filter((s) => s.cx != null && !s.busy) : [];
    let s = null;
    if (ctx.family === "fog") s = spots.sort((p, q) => Math.abs(p.cx - pos.x) - Math.abs(q.cx - pos.x))[0] || null; // only the nearest
    else if (!(P.wind >= 2 && i % 2) && i % 3 !== 2 && spots.length) s = spots[i % spots.length];
    C.cycle(v, 2, 2, 300);
    pitch(X, C, kind, i, { x: pos.x + d * 10, y: pos.top + 14 }, s, crowd, ahead, { dir: d });
    if (!(await C.wait(600))) return;
    C.cycle(v, 0, 2, 600);
  };
  if (!fc) {
    const go = C.stroll(v, side, 9000);
    while (n < T.n) {
      if (!(await C.wait(1600))) return false;
      const pos = actorAt(v.el);
      if (!pos) break;
      C.cycle(v, 2, 2, 300);
      pitch(X, C, T.items[n], n++, { x: pos.x + side * 20, y: pos.top + 14 }, null, null, null, { fixed: true, dir: side });
    }
    return go;
  }
  const L = cardLeg(fc, side, sp.w / 2 + 6), d = legDir(L);
  C.place(v, L.x0, L.y, d);
  if (!(await C.move(v.el, [{ ...C.at(v, L.x0, L.y), opacity: 0 }, { ...C.at(v, L.x0, L.y), opacity: 1 }], 500))) return false;
  let rolling = true;
  const roll = C.walk(v, L, L.x1, P.speed).then((ok) => { rolling = false; return ok; });
  while (rolling && n < T.n) {
    if (!(await C.wait(1600))) return false;
    const pos = actorAt(v.el);
    if (!pos || !rolling) break;
    const short = P.wind >= 2 && n % 2 ? 30 : 70 + Math.random() * 40;
    await throwOne(pos, d, { x: Math.max(fc.l + 8, Math.min(fc.r - 8, pos.x + d * short)), y: fc.top - (fc.cap ? 2 : 0) });
  }
  if (!(await roll)) return false;
  C.pose(v, 0);
  return C.move(v.el, [{ ...C.at(v, v.x, v.y), opacity: 1 }, { ...C.at(v, v.x, v.y), opacity: 0 }], 600);
}

// ---- the parades: a band (or carriers, or a walking club) over the cards,
// goers on the route's cards, the float or the truck on the widest card
function walkOpts(X, C, legs, M, stops) {
  const slipLeg = X.look.slip && legs ? legs.findIndex((L, g) => Math.abs(L.x1 - L.x0) >= 70 && !stops.some((s) => s.leg === g)) : -1;
  return { side: X.side, gap: 30, stops, stand: STAND, slip: slipLeg >= 0 && { leg: slipLeg, frame: SLIP, who: (m) => m.slip } };
}
// Notes rise from the band while it walks (the drum every beat, the brass every second).
function notes(X, C, M) {
  const { run, S } = X;
  let t = 0;
  (async () => {
    while (!C.done && !C.halted && !run.dead) {
      t++;
      for (const m of M) if (m.note && m.moving && t % m.note === 0 && shown(m.a.el)) rise(run, m.a.el, S.note, m.a.w / 2 + 6, 10, { up: 14, ms: 1300 });
      if (!(await run.sleep(900))) return;
    }
  })();
}
// Goers raise their hands (or clap, when no float comes) as the leader nears.
function cheer(X, C, lead, crowd, clap) {
  const { run } = X;
  (async () => {
    while (!C.done && !C.halted && !run.dead && crowd && !crowd.dead) {
      const at = actorAt(lead.el);
      if (at) for (const s of crowd.data.spots) {
        if (s.busy || s.cx == null || s.cheered || Math.abs(at.x - s.cx) > 90 || Math.abs(at.y - s.top) > 8) continue;
        s.cheered = true;
        if (clap) { const cf = s.kind === "kid" ? UP : FWD; spotPose(crowd, s, cf); [300, 600, 900].forEach((t, j) => run.later(t, () => spotSet(crowd, s, j % 2 ? cf : STAND))); run.later(1200, () => spotPose(crowd, s, STAND, 1)); }
        else spotPose(crowd, s, crowd.data.raise, 1500);
      }
      if (!(await run.sleep(250))) return;
    }
  })();
}
async function paradePass(X) {
  const { run, ctx, P, side, phone, S } = X;
  const all = DECOR.forPass(run.owner), T = throwsOf(ctx, P.now);
  if (phone) T.n = Math.min(T.n, 3), T.items = T.items.slice(0, T.n);
  let fc = P.vehicle ? blankFirst(all.filter((c) => c.room >= ROOM && c.width >= 200 && c.top >= 0 && c.top < innerHeight * 0.8).sort((p, q) => q.width - p.width), { w: S[P.vehicle].w, up: S[P.vehicle].h - 2 })[0] || null : null;
  let legs = routeVia(run, { side, room: ROOM, max: 4, ...(fc ? { cards: all.filter((c) => c.el !== fc.el) } : {}) });
  if (!legs && fc) { fc = null; legs = routeVia(run, { side, room: ROOM, max: 4 }); }
  let kinds = P.now === "night-parade" ? [...Array(phone ? Math.min(1, P.carriers) : P.carriers).fill("carrier"), "drum"]
    : P.now === "trucks" ? ["maskE", "maskG", "drum", "horn", ...(phone ? [] : ["sousa"])] : ["drum", "horn", ...(P.great && !phone ? ["sousa"] : [])];
  if (P.vehicle && legs && !fc) kinds = [...kinds, P.now === "trucks" ? "maskP" : "maskG"]; // no card for it: one more walks
  const crowdKinds = legs ? (P.great && !phone ? ["goerA", "goerB", "kid"] : ["goerA", "goerB"]) : [];
  const crowd = crowdKinds.length ? crowdOn(X, legs, crowdKinds) : null;
  const ok = await castPass(run, { side, legs, ...speeds(X.look, 58) }, async (C) => {
    const M = kinds.map((k, i) => person(X, C, k, { name: k === "carrier" ? "carrier" : k.startsWith("mask") ? "masker" : "band" }));
    const stops = [], first = crowd && crowd.data.spots[0];
    if (P.now === "night-parade" && legs && first && M[0].kind === "carrier") { // a goer tosses a coin to the nearest carrier
      const L = legs[first.k];
      stops.push({ leg: first.k, x: onLeg(L, (first.cx ?? first.x) - legDir(L) * 30), action: () => coinToCarrier(X, C, M[0], crowd, first) });
    }
    notes(X, C, M);
    if (crowd && X.look.acc === "umbrella") tipAside(X, M, crowd);
    cheer(X, C, M[0].a, crowd, !P.vehicle || !fc); // no float on the cards: they clap for the band
    const band = groupPass(C, legs, M, walkOpts(X, C, legs, M, stops));
    const veh = P.vehicle ? (legs ? (fc ? C.wait(7000).then((go) => go && rollOn(X, C, fc, side, crowd, T)) : null) : band.then((go) => go && rollOn(X, C, null, side, null, T))) : null;
    await Promise.all([band, veh]);
    if (crowd && !C.halted && P.great) { crowd.data.spots.forEach((s, i) => run.later(i * 260, () => spotPose(crowd, s, HOP, 450))); await C.wait(1200); }
  });
  if (crowd) await DECOR.retire(crowd);
  return ok;
}
async function coinToCarrier(X, C, m, crowd, s) {
  const a = m.a, d = Math.sign(s.cx - a.x) || a.d;
  C.pose(a, STAND, d);
  spotPose(crowd, s, FWD);
  if (!(await C.wait(400))) return false;
  const ok = await C.toss(X.S.coin, 0, { x: s.cx, y: s.y0 + 20 }, onActor(a, [24, 20]), 26, 650, { attrs: 'data-sf-tied=""', spin: 360 });
  if (!ok) return false;
  C.pose(a, CATCH, d);
  nod(X.run, a);
  spotPose(crowd, s, STAND, 1);
  if (!(await C.wait(700))) return false;
  C.pose(a, STAND, a.d);
  return true;
}

// ---- the maskers: a walking group in satin and half-masks; they bow to each
// other at one stop and turn once, a goer there claps; from dusk the drum
// walks with them
async function maskersPass(X) {
  const { run, P, side, phone } = X;
  const legs = routeVia(run, { side, room: ROOM, max: 3 });
  const kinds = ["maskP", "maskE", "maskG"].slice(0, phone ? 2 : P.maskers);
  if (P.drum) kinds.push("drum");
  const k = legs ? Math.min(1, legs.length - 1) : 0, crowd = legs && P.bow && legs[k] && k > 0 ? crowdOn(X, legs, ["goerB"]) : null;
  const ok = await castPass(run, { side, legs, ...speeds(X.look, 52) }, async (C) => {
    const M = kinds.map((kd) => person(X, C, kd, { name: kd === "drum" ? "band" : "masker" }));
    const stops = [];
    if (P.bow) {
      const L = legs ? legs[k] : edgeLeg(side), x = legs ? onLeg(L, (crowd && crowd.data.spots[0] ? crowd.data.spots[0].cx ?? crowd.data.spots[0].x : (L.x0 + L.x1) / 2) - legDir(L) * 40) : innerWidth / 2;
      stops.push({ leg: k, x, action: () => bow(C, M.filter((m) => m.kind !== "drum"), crowd) });
    }
    notes(X, C, M);
    await groupPass(C, legs, M, { ...walkOpts(X, C, legs, M, stops), formation: "line", gap: 26 });
  });
  if (crowd) await DECOR.retire(crowd);
  return ok;
  async function bow(C, list, d) {
    const s = d && d.data.spots[0];
    if (s) { spotPose(d, s, FWD); [350, 700, 1050, 1400].forEach((t, j) => run.later(t, () => spotSet(d, s, j % 2 ? FWD : STAND))); run.later(1700, () => spotPose(d, s, STAND, 1)); }
    if (!(await C.hold(list.map((m, i) => [m.a, BOW_F, i % 2 ? -1 : 1]), 900))) return false;
    if (!(await C.hold(list.map((m, i) => [m.a, STAND, i % 2 ? -1 : 1]), 400))) return false;
    if (!(await C.hold(list.map((m, i) => [m.a, STAND, i % 2 ? 1 : -1]), 500))) return false;
    if (!(await C.hold(list.map((m) => [m.a, HOP]), 400))) return false;
    list.forEach((m) => C.pose(m.a, STAND, m.a.d));
    return true;
  }
}

// ---- the walk home: a goer with the day's beads (the child behind on
// Tuesday); at one stop the caught coin held up and looked at
async function homePass(X) {
  const { run, S, P, side } = X;
  const legs = routeVia(run, { side, room: 56, max: 3 });
  return castPass(run, { side, legs, ...speeds(X.look, 50) }, async (C) => {
    const M = [person(X, C, "goerA", { name: "goer", beads: P.caught }), ...(P.kid ? [person(X, C, "kid", { name: "kid", beads: 1 })] : [])];
    const k = legs ? Math.min(1, legs.length - 1) : 0, L = legs ? legs[k] : edgeLeg(side);
    const stops = [{ leg: k, x: legs ? onLeg(L, (L.x0 + L.x1) / 2) : innerWidth / 2, action: async () => {
      const a = M[0].a, coin = wearFrame(a.el, S.coin, 20, -4, "coin", 0);
      C.pose(a, CATCH, a.d);
      if (!(await C.wait(900))) return false;
      nod(run, a);
      if (!(await C.wait(900))) return false;
      coin.remove();
      C.pose(a, STAND, a.d);
      return true;
    } }];
    await groupPass(C, legs, M, walkOpts(X, C, legs, M, stops));
  });
}

// ---- indoors: the cake table, the costume stand (a decoration on one card,
// kept for the window), and a figure that steps in beside it
function propOn(X, key, sp, o = {}) {
  const { run } = X, st = X.W;
  if (propLive(st[key])) return st[key];
  const c = pickCard(DECOR.forPass(run.owner).filter((k) => k.room >= 56 && k.width >= 150), sp.w + 80, { room: 56 });
  if (!c) return null;
  const W = sp.w + 24, Hh = sp.h + 12;
  return (st[key] = run.decorate({
    id: key, zone: "centre-top", at: 0.5, w: W, h: Hh, inset: 10, sink: 2, slide: false, data: { el: c.el, f: o.f || 0, lamp: false },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw: (box) => {
      box.el.innerHTML = (box.data.lamp ? steadyGlowHtml(Math.round(W * 1.1), W / 2, Hh - sp.h / 2, { opacity: 0.5 }) : "") + frameHtml(sp, box.data.f, (W - sp.w) / 2, Hh - sp.h, { attrs: "data-prop" });
    },
    grow: (box) => fadeIn(box, 700),
  }));
}
// A visit to a prop: castPass on the route to its card; script(V) with V = { C, L, legs, k, box }.
async function visit(X, d, script, stroll) {
  const { run, side } = X, box = firstBox(d), r = box && routeToCard(run, box.card.el, side, { room: 56 });
  if (!r) return castPass(run, { side, legs: null }, (C) => stroll(C));
  return castPass(run, { side, legs: r.legs, ...speeds(X.look, 50) }, async (C, legs) => {
    const L = legs[r.k], b = firstBox(d);
    if (!b) return;
    stretchLeg(L, b.x - 60, b.x + b.w + 60, 8);
    await script({ C, L, legs, k: r.k, box: b, X: { C, L } });
  });
}
async function cakeScene(X) {
  const { run, S, ctx } = X, d = propOn(X, "mg-table", S.table);
  const second = X.W.cakes++ > 0;
  if (d) { propSet(run, d, { f: second ? 1 : 0, lamp: ctx.phase === "night" }); }
  return visit(X, d, async (V) => {
    const { C, L, box } = V, left = box.x + box.w / 2 - S.table.w / 2 - 10, right = box.x + box.w / 2 + S.table.w / 2 + 10;
    const host = person(X, C, "host", { name: "host", look: X.inLook }).a, guests = [person(X, C, "guest", { name: "guest" }).a, ...(second ? [person(X, C, "goerA", { name: "guest" }).a] : [])];
    await routeStepIn(V.X, host, onLeg(L, left), 1, 900);
    // the guests walk over the cards in the weather and step in on arriving at the table
    await Promise.all(guests.map((g, i) => C.wait(i * 900).then((go) => go && walkRoute(C, V.legs, { a: g }, V.k, onLeg(L, right + i * 22), {})).then((go) => go && LOOKS.inside(g.el))));
    guests.forEach((g) => C.pose(g, STAND, -1));
    await $(C.hold([[host, [FWD, STAND]]], 1200, 300)); // the knife
    propSet(run, d, { f: 1 }); // a slice cut
    await $(C.wait(500));
    C.pose(host, FWD, 1);
    await $(C.wait(500));
    propSet(run, d, { f: 2 }); // the slice on its plate: the tiny baby beside it
    await $(C.wait(800));
    const g = guests[0], held = wearFrame(g.el, S.slice, -2, 2, "slice");
    C.pose(g, HOP, -1);
    bob(run, g, [0, -6, 0], 420);
    await $(C.wait(450));
    C.pose(g, CATCH, -1);
    if (guests[1]) C.pose(guests[1], UP, -1);
    await $(C.hold([[host, [FWD, STAND]]], 1400, 280)); // the host claps
    held.remove();
    C.pose(g, STAND, -1);
    await $(C.wait(600));
    guests.forEach((x) => LOOKS.inside(x.el, false));
    await Promise.all([...guests.map((x) => walkOff(C, V.legs, { a: x, g: V.k }, {})), C.wait(400).then((go) => go && routeStepOut(V.X, host, -1))]);
  }, (C) => { // no card for the table: the host carries the cake along the bottom edge
    const host = person(X, C, "host", { name: "host" }).a;
    wearFrame(host.el, S.slice, 16, 14, "slice");
    return C.stroll(host, X.side, 10000);
  });
}
async function costumeScene(X) {
  const { run, S, ctx } = X, d = propOn(X, "mg-stand", S.stand, { f: 7 });
  if (d) propSet(run, d, { f: 7, lamp: ctx.phase === "night" }, false);
  return visit(X, d, async (V) => {
    const { C, L, box } = V, x = box.x + box.w / 2 - S.stand.w / 2 - 12, skin = X.skin();
    const n = person(X, C, "goerB", { name: "neighbour", skin, look: X.inLook }).a;
    await routeStepIn(V.X, n, onLeg(L, x), 1, 900);
    for (let i = 0; i < 4; i++) { // the last gold trim stitched on
      C.pose(n, i % 2 ? STAND : FWD, 1);
      if (i % 2) puff(run, box.x + box.w / 2, box.y + box.h - 16, { n: 1, spread: 4, colour: MG_PAL.G, ms: 500 });
      await $(C.wait(450));
    }
    propSet(run, d, { f: 0 });
    await $(C.wait(500));
    C.pose(n, CATCH, 1);
    propSet(run, d, { f: 1 }); // the mask lifted off
    await $(C.wait(600));
    C.swap(n, S["goerBmask" + skin]); // held to the face
    C.pose(n, STAND, 1);
    await $(C.wait(700));
    await $(C.hold([[n, STAND, -1]], 600));
    await $(C.hold([[n, STAND, 1]], 600));
    C.swap(n, S["goerB" + skin]);
    C.pose(n, FWD, 1);
    await $(C.wait(400));
    propSet(run, d, { f: 0 }); // both hung back
    await $(C.wait(800));
    await routeStepOut(V.X, n, -1);
  }, (C) => {
    const n = person(X, C, "goerB", { name: "neighbour" }).a;
    wearFrame(n.el, S.maskHeld, 18, 14, "mask");
    return C.stroll(n, X.side, 10000);
  });
}
// The show's own ending: a masker comes home, takes the mask off, hangs it on
// the stand with the day's beads, stands a moment and goes; the lamp stays on.
async function closeScene(X) {
  const { run, S, P } = X, d = propOn(X, "mg-stand", S.stand, { f: 2 });
  if (d) propSet(run, d, { f: 2, lamp: true }, false);
  const n = P.caught;
  return visit(X, d, async (V) => {
    // the masker stops on the near side of the stand, never walking past it
    const { C, L, box } = V, dir = legDir(L), x = box.x + box.w / 2 - dir * (S.stand.w / 2 + 14), skin = X.skin();
    const m = person(X, C, "maskP", { name: "masker", skin, beads: n });
    await $(walkRoute(C, V.legs, m, V.k, onLeg(L, x), {}));
    LOOKS.inside(m.a.el); // home: in at the stand
    C.pose(m.a, STAND, dir);
    await $(C.wait(500));
    C.swap(m.a, S["maskPbare" + skin]); // the mask comes off
    const held = wearFrame(m.a.el, S.maskHeld, 18, 14, "mask");
    C.pose(m.a, FWD, dir);
    await $(C.wait(700));
    held.remove();
    propSet(run, d, { f: 6 });
    await $(C.wait(600));
    C.pose(m.a, UP, dir); // the beads lifted over the head
    await $(C.wait(600));
    propDrop(m.a, "beads");
    C.pose(m.a, FWD, dir);
    await $(C.wait(500));
    propSet(run, d, { f: 2 + n });
    C.pose(m.a, STAND, dir);
    await $(C.wait(1600));
    await routeStepOut(V.X, m.a, -dir);
  }, (C) => {
    const m = person(X, C, "maskP", { name: "masker", beads: n }).a;
    wearFrame(m.el, S.maskHeld, 18, 14, "mask");
    return C.stroll(m, X.side, 10000);
  });
}

// ---- the swags: a knot of purple, green and gold cloth at the top corner of
// up to three cards (one on a phone), its tails by the wind
function swagsOn(X) {
  const { run, S, P, phone } = X, sp = S.swag;
  return run.decorate({
    id: "mg-swags", zone: "top-left", w: sp.w, h: sp.h, inset: 4, sink: sp.h - 8, slide: false,
    pick: (cards) => keepChoice(cards, X.W.swagAt, phone ? 1 : 3, (c) => c.width >= 110),
    draw: (box) => {
      box.el.innerHTML = frameHtml(sp, P.swag, 0, 0, { attrs: "data-swag" });
      sway(box.el.firstElementChild, P.wind, { origin: "0 0", k: 0.4 });
    },
    grow: (box) => fadeIn(box, 800),
  });
}

// ---- one sequence
const PLAY = { cake: cakeScene, costume: costumeScene, close: closeScene, parade: paradePass, trucks: paradePass, "night-parade": paradePass, maskers: maskersPass, home: homePass };
async function play(run, ctx) {
  const S = sprites(), W = run.mg || (run.mg = { step: 0, cakes: 0, swagAt: new Set() }), D = diaryOf(run, "mgDate");
  const side = W.step++ % 2 ? -1 : 1, P = plan(ctx, D.st), phone = innerWidth < 600;
  let sk = Math.floor(Math.random() * 3);
  // the weather's look for every walk; the indoor look only for the one who steps in beside the table or the stand
  const X = { run, S, ctx, P, D, W, side, phone, look: LOOKS.of(ctx), inLook: LOOKS.of(ctx, { indoor: true }), skin: () => sk++ % 3 };
  if (!propLive(W.swags)) W.swags = swagsOn(X);
  if (!(await run.settle(1500))) return;
  diaryMark(D, "n", (D.st.n | 0) + 1); // the beat begins: the date has seen one more
  await PLAY[P.now](X);
  await run.sleep(1200 + Math.random() * 800);
}

defineSeason({
  id: "mardi-gras-us",
  name: "Mardi Gras",
  aka: ["Fat Tuesday"],
  since: "0.3.2",
  cultures: ["usa"],
  region: "Gulf Coast",
  date: DATE.westernEaster(-47), // Shrove Tuesday
  // The Sunday and the Monday before; nothing after: Lent begins on Ash Wednesday.
  parts: { lead: { days: 2 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the float", select: '[data-sf-actor="float"]' },
    decor: { name: "the swags", id: "mg-swags", min: 1 },
  },
  internals: {
    ART, MG_PAL, SCENES, PEOPLE, ADULT, CARRIER, KID, FLOAT, FLOAT_SMALL, TRUCK, TORCH, BEADS, COIN, BALL, TABLE, STAND_F, SWAG,
    WALK, JUMP, SLIP, STAND, UP, CATCH, HOP, FWD, BOW_F, sprites, plan, sceneOf, throwsOf, torchFrame, swagFrame, rowOf, beadsOn,
  },
});
} // end of the show's own code
}

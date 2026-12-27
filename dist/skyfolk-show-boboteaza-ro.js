// Skyfolk 0.3.4, show file "boboteaza-ro": built from src/seasons/boboteaza-ro.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "boboteaza-ro";
export const helpers = ["doors","route","spots"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, SEASONS, blank, blankFirst, boxesOf, breath, cardPass, cardSpots, cast, castPass, defineSeason, doorStop, dots, edgeLeg, evening, fr, frameEl, frameHtml, glowHtml, grid, groupPass, hl, houseFront, keepChoice, keepClear, lazyArt, legDir, line, lineAt, out, ownCard, pen, pickCard, puff, px, rise, route, routeVia, setFrame, settleIn, sharedArt, smallHours, snowTop, spotFrame, stamp, sweat, upperCards } = K;
{ // the show's own code
// boboteaza-ro: Boboteaza and Sf. Ion, 4–9 Jan (4 Jan: the frost comes, icicles grow under the cards, a villager knocks on the ice and a horse is groomed; 5 Jan, the eve: three children go from house to house and call at the doors; its night: a girl puts basil under her pillow and dreams; 6 Jan: three swimmers race over the cards, dive into the icy river for the wooden cross (the winner holds it up, the others clap) and climb out in blankets, riders race their horses; 7 Jan, Sf. Ion: Ion and Ioana wish each other a happy name day, the horses trot; afterglow 8–9: the icicles drip, a swimmer in a blanket sips something hot)
//
// The Romanian Epiphany as a folk feast: "gerul Bobotezei" (the hardest frost
// of the year), the cold-water dive that young men make in many towns, the
// horse blessing and race (Încuratul cailor), the children who call
// "Chiraleisa" from house to house on the eve (drawn as open mouths and music
// notes, no writing), the basil (busuioc) a girl puts under her pillow in the
// night of Boboteaza (the evening of the 5th into the small hours of the 6th),
// the name day of every Ion and Ioana on 7 January. The people of the custom
// are drawn: swimmers, riders and horses, villagers, children. The swimmers race for the small plain
// wooden cross floating in the river, as they do in towns all over the
// country: the first one there holds it up, the others clap, and he carries
// it home wrapped in his blanket. The cross is never dropped, thrown about or
// made a joke of; nothing is done to it. The priest and the blessing of the
// waters stay out, on the eve too (the rite is not acted out): the cross is already floating
// when the swimmers dive.
//
// Card-tied things: the characters on the card tops (a small cast of several
// actors at once, castPass, card-tied like cardPass) and the decorations
// (icicles and frost, the grooming, the house doors, the bed, the swimmer
// with the mug).
// Fixed to the screen: the river along the bottom of the viewport on the day
// (it carries no data-sf-* tag: it is scenery for the dive, removed with it);
// under a weather strip low on the screen it comes only where the swimmers
// and the lanterns fit under the strip (riverFit), else not at all.
// Weather: freezing (thicker ice, breath puffs, more shivering, the splash
// freezes into ice crystals, an icy river), snow (caps, footprints, snow on the
// hats), a mild winter (no ice; the swimmers come out relieved and sunbathe
// in the afterglow), rain (umbrella for the villagers; the swimmers do not
// mind), night and dusk (lanterns), fog (the horses come out of it as
// silhouettes first).

// ---- art
const BB_PAL = {
  ...PAL,
  f: "#2b2422", t: "#e8d9bb", c: "#efe0b9", m: "#b5403a", h: "#a35a2a", j: "#3a2416", x: "#dfe2e6", X: "#9ea6b0",
  i: "#eef9ff", z: "#a9daf6", q: "#5d9fd0", Q: "#3d78ad", p: "#2c6b35", S: "#5b636e", T: "#c48a4c", L: "#d9c4ef",
}; // f căciulă (black lamb), t sheepskin, c/m blanket, h chestnut, j mane, x/X grey horse, i/z/q/Q ice and water, p basil stem, S fog silhouette, T wood
const BLK = (w) => ".".repeat(w);
// Set single pixels: list of [x, y, ch] (outside the grid ignored).
function dots(rows, list) {
  const g = rows.map((r) => [...r]);
  for (const [x, y, ch] of list) if (g[y] && x >= 0 && x < g[y].length) g[y][x] = ch;
  return g.map((r) => r.join(""));
}
// Replace characters (all rows, or only some): pairs [from, to].
const recolour = (rows, pairs, only) => rows.map((r, i) => (only && !only.includes(i) ? r : pairs.reduce((s, [a, b]) => s.split(a).join(b), r)));
const padR = (rows, n) => rows.map((r) => r + BLK(n));

// The villager, 16 × 18: tall black căciulă, big moustache, sheepskin
// cojoc over a white shirt, red sash, white wool trousers, opinci. Facing
// right; the front hand at column 12, the back hand at column 1.
const V_TOP = [
  ".....ffff.......", "....ffffff......", "....ffffff......", "...ffffffff.....", "....sssssss.....", "....ssssskss....",
  "....sskkkkk.....", ".....sssss......", "...ttwwwwtt.....", "..tttwwwwttt....", ".stttwwwwttts...", "..rrrrrrrrrr....",
  "..tttttttttt....",
];
const V_LEGS = {
  a: ["..www....www....", ".www......www...", ".aaa......aaaa.."],
  p: [".....www........", ".....www........", ".....www........", ".....aaaa......."],
  b: ["...www..www.....", "..www....www....", "..aaa....aaaa..."],
  tuck: ["..www...www.....", "..aaa...aaa.....", BLK(16)],
  splay: ["www.......www...", "ww.........ww...", "aa.........aaa.."],
  stand: ["....www.www.....", "....www.www.....", "....aaa.aaaa...."],
};
const V_JUMP = { 8: "s..ttwwwwtt..s..", 9: ".stttwwwwttts...", 10: "..tttwwwwttt...." };
const V_SLIP = { 9: "stttwwwwwttts...", 10: "s.tttwwwwttt.s.." };
const V_LAUGH = { 5: "....ssssskks....", 6: "....sskkkkks....", 7: ".....srrrs......", 9: "s.tttwwwwttt.s..", 10: ".stttwwwwttts..." };
const V_GREET = { 8: "...ttwwwwttsss..", 9: "..tttwwwwttt..s.", 10: ".stttwwwwttt...." };
const V_BRUSH_UP = { 7: ".....sssss..s...", 8: "...ttwwwwttts...", 9: "..tttwwwwttt....", 10: ".stttwwwwttt...." };
const V_BRUSH_DN = { 9: "..tttwwwwtttt...", 10: ".stttwwwwttt.s..", 11: "..rrrrrrrrrr.s.." };
const V_CROUCH = [
  BLK(16), BLK(16), BLK(16), ".....ffff.......", "....ffffff......", "....ffffff......", "...ffffffff.....", "....sssssss.....",
  "....ssssskss....", "....sskkkkk.....", "...ttwwwwtt.....", "..tttwwwwtttt...", "..rrrrrrrrrrt...", ".tttttttttt..s..",
  ".www..wwww...s..", ".www...www..ss..", "aaaa...aaaa.....",
];
// 0–3 walk (1 and 3 ride 1 px higher), 4 jump, 5 slip, 6 crouch (knocking on the ice), 7 laugh, 8 greet (the arm out), 9 stand, 10 brush up, 11 brush down
const villagerFrames = (top) => [
  [BLK(16), ...top, ...V_LEGS.a], [...top, ...V_LEGS.p], [BLK(16), ...fr(top, { 10: "..tttwwwwttts..." }), ...V_LEGS.b], [...top, ...V_LEGS.p],
  [BLK(16), ...fr(top, V_JUMP), ...V_LEGS.tuck], [BLK(16), ...fr(top, V_SLIP), ...V_LEGS.splay],
  null, [BLK(16), ...fr(top, V_LAUGH), ...V_LEGS.stand], [BLK(16), ...fr(top, V_GREET), ...V_LEGS.stand], [BLK(16), ...top, ...V_LEGS.stand],
  [BLK(16), ...fr(top, V_BRUSH_UP), ...V_LEGS.stand], [BLK(16), ...fr(top, V_BRUSH_DN), ...V_LEGS.stand],
];
const VILLAGER = villagerFrames(V_TOP).map((f) => f || V_CROUCH).map((f, i) => (i === 10 ? dots(f, [[13, 6, "b"], [13, 7, "a"], [14, 7, "a"]]) : i === 11 ? dots(f, [[14, 11, "b"], [14, 12, "a"], [15, 12, "a"]]) : f));
const VF = { walk: 4, jump: 4, slip: 5, crouch: 6, laugh: 7, greet: 8, stand: 9, brushUp: 10, brushDn: 11 };
// Ion on his name day: a sprig of basil in his căciulă.
const ION = VILLAGER.map((f) => { const top = f.findIndex((r) => r.includes("f")); return dots(f, [[9, top, "e"], [10, top - 1 < 0 ? 0 : top - 1, "e"], [9, top + 1, "p"]]); });
// Ioana, whose name day it is too: a red headscarf (basma) and a long skirt.
const W_TOP = recolour(fr(V_TOP, { 0: "................", 1: ".....rrrr.......", 2: "....rrrrrr......", 3: "...rrrrrrrr.....", 6: "....ssssss......", 7: ".....sssss......" }), [["t", "u"]], [8, 9, 10, 12]);
const W_SKIRT = {
  a: ["..rrrrrrrrr.....", "..rrrrrrrrrr....", ".aaa......aaa..."], p: ["..rrrrrrrrr.....", "..rrrrrrrrr.....", "..rrrrrrrrrr....", ".....aaaa......."],
  b: ["..rrrrrrrrr.....", "..rrrrrrrrrr....", "..aaa....aaa...."], stand: ["..rrrrrrrrr.....", "..rrrrrrrrrr....", "....aaa.aaa....."],
};
const W_SKIRT_ROWS = (rows) => fr(rows, { 11: "..yyyyyyyyyy....", 12: "..rrrrrrrrrr...." });
const IOANA = [
  [BLK(16), ...W_SKIRT_ROWS(W_TOP), ...W_SKIRT.a], [...W_SKIRT_ROWS(W_TOP), ...W_SKIRT.p], [BLK(16), ...W_SKIRT_ROWS(W_TOP), ...W_SKIRT.b], [...W_SKIRT_ROWS(W_TOP), ...W_SKIRT.p],
  [BLK(16), ...W_SKIRT_ROWS(fr(W_TOP, V_JUMP)), ...W_SKIRT.stand], [BLK(16), ...W_SKIRT_ROWS(fr(W_TOP, V_SLIP)), ...W_SKIRT.a],
  [BLK(16), ...W_SKIRT_ROWS(W_TOP), ...W_SKIRT.stand], [BLK(16), ...W_SKIRT_ROWS(fr(W_TOP, { 7: ".....srrs.......", 9: "s.uuuwwwwuuu.s..", 10: ".suuuwwwwuuus..." })), ...W_SKIRT.stand],
  [BLK(16), ...W_SKIRT_ROWS(fr(W_TOP, { 8: "...uuwwwwuusss..", 9: "..uuuwwwwuuu..s.", 10: ".suuuwwwwuuu...." })), ...W_SKIRT.stand], [BLK(16), ...W_SKIRT_ROWS(W_TOP), ...W_SKIRT.stand],
].map((f) => recolour(f, [["t", "u"]]));
// A small lantern (5 × 7) on a short handle.
const LANTERN = ["..k..", ".kkk.", ".kyk.", "kyyyk", "kyyyk", ".kyk.", ".kkk."];

// The children of the eve, 12 × 15, facing right: a black lambskin cap, a red
// headscarf or a knitted hat; a fir twig in the hand, or a little bell.
// 0–3 walk (1 and 3 ride 1 px higher), 4 jump, 5 slip, 6–7 call (the mouth
// open, the hand up; 7 the bell swung), 8 stand.
const CHILDREN = [
  { coat: "t", sash: "r", item: "twig", hat: (P, H, y) => { H(3, 7, y, "f"); H(2, 8, y + 1, "f"); H(2, 8, y + 2, "f"); } },
  { coat: "e", sash: "y", item: "bell", hat: (P, H, y) => { H(3, 7, y, "r"); H(2, 8, y + 1, "r"); H(2, 4, y + 2, "r"); H(5, 8, y + 2, "s"); P(2, y + 3, "r"); P(2, y + 4, "r"); H(3, 5, y + 6, "r"); } },
  { coat: "u", sash: "k", item: "twig", hat: (P, H, y) => { P(5, y - 1, "n"); H(3, 7, y, "m"); H(2, 8, y + 1, "m"); H(2, 8, y + 2, "n"); } },
];
const CH_LEGS = {
  a: [[[3, 4], [7, 8]], [[2, 3], [8, 9]], [[1, 3], [8, 10]]], p: [[[4, 6]], [[4, 6]], [[4, 7]]], b: [[[3, 4], [6, 7]], [[3, 4], [7, 8]], [[2, 4], [7, 9]]],
  stand: [[[3, 4], [6, 7]], [[3, 4], [6, 7]], [[3, 4], [6, 8]]], tuck: [[[3, 4], [7, 8]], [], [[3, 4], [7, 8]]], splay: [[[2, 3], [8, 9]], [[1, 2], [9, 10]], [[0, 1], [10, 11]]],
};
function childFrame(k, legs, call = 0) {
  const g = grid(12, 15), [P, H] = pen(g), y = legs === "p" ? 0 : 1, up = call ? 2 : 0;
  k.hat(P, H, y);
  for (let j = 3; j <= 5; j++) H(k.item === "bell" ? 3 : 2, 8, y + j, "s");
  if (k.item !== "bell") P(2, y + 3, "a");
  P(7, y + 3, "k");
  if (call) H(6, 7, y + 5, "d");
  for (let j = 6; j <= 10; j++) H(j > 6 ? 2 : 3, 8, y + j, j === 9 ? k.sash : k.coat);
  if (k.item === "bell") H(3, 5, y + 6, "r"); // the headscarf's knot
  P(1, y + 7, k.coat); P(1, y + 8, k.coat); P(1, y + 9, "s");
  P(9, y + 7 - (up ? 1 : 0), k.coat); P(10, y + 8 - up, "s");
  const hy = y + 8 - up;
  if (k.item === "twig") { for (let j = 1; j <= 5; j++) if (hy - j >= 0) { P(10, hy - j, j === 5 ? "e" : "p"); if (j % 2 === 0) { P(9, hy - j, "e"); P(11, hy - j, "e"); } } }
  else { const dx = call === 2 ? -1 : 0; P(10, hy + 1, "y"); H(9 + dx, 11 + dx, hy + 2, "y"); P(10 + dx, hy + 3, "l"); }
  if (legs === "p") H(4, 6, 11, "w");
  CH_LEGS[legs].forEach((row, j) => row.forEach(([a, b]) => H(a, b, 12 + j - (legs === "tuck" && j === 2 ? 1 : 0), j === 2 ? "a" : "w")));
  return out(g);
}
const CHILD = CHILDREN.map((k) => [...["a", "p", "b", "p", "tuck", "splay"].map((l) => childFrame(k, l)), childFrame(k, "stand", 1), childFrame(k, "stand", 2), childFrame(k, "stand")]);
const CF = { walk: 4, jump: 4, slip: 5, call: 6, ring: 7, stand: 8 };
// Their call, as a music note.
const CALL_NOTE = ["..uuu", "..u.u", "..u.u", "..u..", "uuu..", "uuu.."];
// The house doors, 18 × 20 (houseFront): 0 shut, 1 ajar, 2 open (the woman of
// the house in a headscarf, empty-handed), 3 she waves.
const DOOR = [0, 1, 2, 4].map((f) => houseFront(f, { more: (g) => { // no bowl
  if (f === 2) { hl(g, 9, 11, 12, "Q"); px(g, 12, 12, "k"); px(g, 13, 12, "G"); hl(g, 10, 11, 13, "Q"); px(g, 12, 13, "k"); }
  if (f === 4) for (const y of [12, 13]) { px(g, 4, y, "G"); px(g, 5, y, "D"); px(g, 6, y, "k"); px(g, 7, y, "Q"); }
} }));
const DOOR_PAINT = { ...BB_PAL, X: "#6e5a4a", x: "#8a7562", h: "#f4f0e6", H: "#d6cfbf", B: "#8b9099", G: "#8a5a34", D: "#3d6f8e", Q: "#5b4a7a", q: "#b5403a", v: "#f2d98a", t: "#8b9099", l: "#c99a63" };

// The swimmers, 12 × 17: a knitted hat with a pom-pom (it comes off before the
// dive), an old-fashioned striped swimsuit (A = their colour), bare arms and
// feet. Three colourways.
const SW_HAT = ["....nn......", "...AAAA.....", "..AAAAAA....", "..nnnnnn...."];
const SW_HAIR = [BLK(12), BLK(12), "..aaaaa.....", "..aaaaaa...."];
const SW_BODY = [
  "..ssssss....", "..sssskss...", "..ssssss....", "...ssrs.....", "..AAAAAA....", ".snnnnnns...", ".sAAAAAAs...", ".snnnnnns...", "..AAAAAA....", "..nnnnnn....",
];
const SW_LEGS = {
  a: [".ss....ss...", "ss......ss.."], p: ["....ss......", "....ss......", "....sss....."], b: ["..ss..ss....", ".ss....ss..."],
  stand: ["...ss.ss....", "...ss.ss...."], tuck: ["..ss..ss....", BLK(12)],
};
// Body overrides by row of the whole frame (head 4 rows + body 10 rows).
const SW_JUMP = { 6: "s.ssssss.s..", 7: "s..ssrs..s..", 8: ".sAAAAAAs...", 9: "..nnnnnn....", 10: "..AAAAAA....", 11: "..nnnnnn...." };
const SW_SLIP = { 9: "ssnnnnnnss..", 10: "..AAAAAA....", 11: "..nnnnnn...." };
const SW_HAPPY = { 7: "...srrrs....", 9: "snnnnnnnns..", 10: "s.AAAAAA.s..", 11: "..nnnnnn...." };
const SW_DIVE = [
  BLK(12), "...ss.......", "...ss.......", "..aaaaa.....", "..aaaaaa....", "..ssssss....", "..sssskss...", "..ssssss....", "...ssrs.....",
  "..AAAAAA....", "..nnnnnn....", "..AAAAAA....", "..nnnnnn....", "..AAAAAA....", "..nnnnnn....", "...ss.ss....", "...ss.ss....",
];
// 0–3 run, 4 jump, 5 slip, 6 dive (arms over the head), 7 happy (arms out), 8 stand
function swimmerFrames(head) {
  const top = [...head, ...SW_BODY];
  return [
    [BLK(12), ...top, ...SW_LEGS.a], [...top, ...SW_LEGS.p], [BLK(12), ...fr(top, { 13: ".nnnnnnns..." }), ...SW_LEGS.b], [...top, ...SW_LEGS.p],
    [BLK(12), ...fr(top, SW_JUMP), ...SW_LEGS.tuck], [BLK(12), ...fr(top, SW_SLIP), ...SW_LEGS.a],
    SW_DIVE, [BLK(12), ...fr(top, SW_HAPPY), ...SW_LEGS.stand], [BLK(12), ...top, ...SW_LEGS.stand],
  ];
}
const SWF = { walk: 4, jump: 4, slip: 5, dive: 6, happy: 7, stand: 8 };
const SUITS = ["r", "u", "e"]; // red, blue, green stripes
const suit = (frames, k) => frames.map((f) => recolour(f, [["A", k]]));
const SWIMMER_HAT = swimmerFrames(SW_HAT), SWIMMER = swimmerFrames(SW_HAIR);
// Swimming, 18 × 20: waist-deep in the river, head, shoulders and the top of
// the suit above the water (the river is drawn over rows 17–19; the rows
// above the head are clear but for raised arms). 0–1 the stroke (the back
// arm up behind, then the front arm up ahead); 2 the winner, the wooden
// cross held up high in one hand, his arm straight up so it stands clear
// above his head; 3–4 the others clap, hands up (open, together).
const SWIM_BASE = [
  ...Array(8).fill(BLK(18)), ".......aaaaa......", ".......aaaaaa.....", ".......ssssss.....", ".......sssskss....", ".......ssssss.....", "........ssrs......",
  ".......AAAAAA.....", "......snnnnnns....", "......sAAAAAAs....", "......snnnnnns....", ".......AAAAAA.....", ".......nnnnnn.....",
];
const SWIM_ARMS_UP = {
  7: "......s......s....", 8: ".....s.aaaaa..s...", 9: ".....s.aaaaaa.s...", 10: ".....s.ssssss.s...", 11: ".....s.sssskssss..", 12: ".....s.ssssss.s...",
  13: ".....s..ssrs..s...", 14: "......sAAAAAAs....", 15: ".......nnnnnn.....", 16: ".......AAAAAA.....", 17: ".......nnnnnn.....",
};
const SWIM = [
  fr(SWIM_BASE, { 12: "...ss..ssssss.....", 13: "....ss..ssrs......", 14: ".....ssAAAAAA.....", 15: ".......nnnnnnss...", 16: ".......AAAAAA.ss..", 17: ".......nnnnnn....." }),
  fr(SWIM_BASE, {
    7: "..............ss..", 8: ".......aaaaa..ss..", 9: ".......aaaaaa.s...", 10: ".......ssssss.s...", 11: ".......ssssksss...", 12: ".......ssssss.s...",
    13: "........ssrs..s...", 14: ".......AAAAAAs....", 15: "......snnnnnn.....", 16: "......sAAAAAA.....", 17: "......snnnnnn.....",
  }),
  fr(SWIM_BASE, {
    0: ".............TTa..", 1: ".............TTa..", 2: "..........TTTTTaTT", 3: "..........aaaTTaaa", 4: ".............TTa..", 5: "............sTTas.",
    6: ".............sss..", 7: "..............ss..", 8: ".......aaaaa..ss..", 9: ".......aaaaaa.ss..", 10: ".......ssssss.ss..", 11: ".......sssskssss..",
    12: ".......ssssss.ss..", 13: "........ssrs..ss..", 14: ".......AAAAAAss...", 15: "......snnnnnn.....", 16: "......sAAAAAA.....", 17: "......snnnnnn.....",
  }),
  fr(SWIM_BASE, { ...SWIM_ARMS_UP, 6: "......s......s...." }),
  fr(SWIM_BASE, { ...SWIM_ARMS_UP, 5: "........ssss......", 6: ".......s....s....." }),
];
// The rows of a swim frame under the water line (the river covers them).
const SWIM_WET = 17;
const SWIM_FR = { won: 2, clap: 3 };
// Out of the water, 12 × 17: wrapped in a checked blanket, wet hair, bare
// feet; frames 0–1 shiver (teeth chattering), 2 still.
const BL_BODY = [".mmmmmmmm...", "mmcmmcmmmm..", "mmmmmmmmmm..", "mcmmcmmcmm..", "mmmmmmmmmm..", "mmcmmcmmcm..", ".mmmmmmmm...", "..ss..ss....", ".sss..sss..."];
const BL_HEAD = [BLK(12), BLK(12), "...aaaaa....", "..aaaaaa....", "..ssssss....", "..sssskss...", "..ssssss....", "...ssss....."];
const BLANKET = [
  [...BL_HEAD, ...BL_BODY],
  [...fr(BL_HEAD, { 7: "...srrs....." }), ...BL_BODY.slice(0, 7).map((r) => "." + r.slice(0, 11)), ...BL_BODY.slice(7)],
  [...BL_HEAD, ...BL_BODY],
];
// The cross they race for, 8 × 10: a small plain wooden cross (two bars,
// nothing on it), floating upright; the winner holds it up in the water and
// carries it home wrapped in his blanket (CROSS_WRAP, 8 × 5: its top above a
// fold of the blanket, pinned on the blanket's front).
const CROSS = ["...TTa..", "...TTa..", "TTTTTaTT", "aaaTTaaa", "...TTa..", "...TTa..", "...TTa..", "...TTa..", "...TTa..", "...aaa.."];
const CROSS_WRAP = ["...TTa..", "TTTTTaTT", "aaaTTaaa", "mcmTTamm", "mmmmmcmm"];

// Horse and rider, 24 × 21, facing right; the horse trots (0–3), leaps (4),
// skids (5). Ribbons (R) in the mane on the feast days.
const HR_TOP = [
  "..........ffff..........", ".........ffffff.........", ".........ffffff.........", "..........ssssss........", "..........ssssks....j.j.",
  "..........skkkk....jjhj.", ".........ttwwtt...jjhhhh", "........tttwwttss.Rhhhkh", "........tttwwtt..jjhhhhh", "........rrrrrrr.jRhhhhhh",
  "........ttttttt.jhhh..hn", ".jj....hhhhaahhhhhh.....", "jjj..hhhhhhaahhhhhh.....", "jj..hhhhhhhaahhhhh......", "j...hhhhhhhhhhhhhh......",
  "j...hhhhhhhhhhhhhh......", "....hhhhhhhhhhhhhh......",
];
const HR_LEGS = [
  [".....hh..hh...hh..hh....", "....hh....hh..hh...hh...", "....jj....jj..jj...jj..."],
  [".....hh.hh.....hhhh.....", "......hhh.......hh......", "......jj........jj......"],
  [".....hh..hh...hh..hh....", "......hh.hh....hh.hh....", "......jj.jj....jj.jj...."],
  [".....hhhh.....hh.hh.....", "......hh.......hhh......", "......jj........jj......"],
  ["...hhh..........hhhh....", "..jj...............jj...", "........................"],
  ["..hh..............hh....", ".hh................hh...", "jj..................jj.."],
];
const HORSE = HR_LEGS.map((l) => [...HR_TOP, ...l]);
const greyHorse = (frames) => frames.map((f) => recolour(f, [["h", "x"], ["j", "X"]]).map((r, y) => (y >= 11 && y <= 15 ? [...r].map((c, x) => (c === "x" && (x * 7 + y * 3) % 11 === 0 ? "X" : c)).join("") : r)));
const ribbons = (frames, on) => frames.map((f) => recolour(f, [["R", on ? "r" : "j"]]));
const silhouette = (frames) => frames.map((f) => f.map((r) => r.replace(/[^.]/g, "S")));
// The horse alone (no rider, no saddle), 24 × 21, standing for the grooming:
// frames: ribbons 0, 1, 2, 3 (red, yellow, red on the mane), each with the tail still / swishing.
const H_ALONE = fr(HR_TOP, {
  0: BLK(24), 1: BLK(24), 2: BLK(24), 3: BLK(24), 4: "....................j.j.", 5: "...................jjhj.", 6: "..................jjhhhh",
  7: ".................jjhhhkh", 8: ".................jjhhhhh", 9: "................jjhhhhhh", 10: "...............jjhhh..hn", 11: ".jj....hhhhhhhhhhhh.....",
  12: "jjj..hhhhhhhhhhhhhh.....", 13: "jj..hhhhhhhhhhhhhh......",
});
const H_STAND = [".....hh..hh....hh.hh....", ".....hh..hh....hh.hh....", ".....jj..jj....jj.jj...."];
// The ribbons, one after the other: red at the top of the mane, yellow lower down, red on the forelock.
const RIBBON_AT = [[[16, 7, "r"], [17, 7, "r"], [16, 8, "r"]], [[15, 9, "y"], [16, 9, "y"], [14, 10, "y"]], [[21, 4, "r"], [21, 3, "r"], [22, 3, "r"]]];
const GROOM_HORSE = [0, 1, 2, 3].flatMap((n) => {
  const base = dots([...H_ALONE, ...H_STAND], RIBBON_AT.slice(0, n).flat());
  const swish = fr(base, { 11: "..j....hhhhhhhhhhhh.....", 12: ".jjj.hhhhhhhhhhhhhh.....", 13: "..jj.hhhhhhhhhhhhh......", 14: "...jhhhhhhhhhhhhhh......", 15: "...jhhhhhhhhhhhhhh......" });
  return [base, swish];
});
// Snow on the groomed horse's back (on the outlined 26 × 23 grid).
const SNOW_BACK = [dots(Array(23).fill(BLK(26)), [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map((x) => [x, 12, "n"]).concat([[10, 11, "n"], [11, 11, "n"], [14, 11, "n"], [17, 11, "n"]]))];

// Ice and frost (no outline): icicles of three lengths, a frost crystal.
const ICICLES = [["izq", "izq", ".z."], ["izq", "izq", "izq", ".z.", ".q."], ["iizqq", ".izq.", ".izq.", ".izq.", ".izq.", "..z..", "..z..", "..q.."]];
const FROST = ["..i..", ".izi.", "izqzi", ".izi.", "..i.."];
// A strip tile per frost level: one crystal and a gap that narrows as the frost thickens (scale 1).
const frostTile = (w) => FROST.map((r) => r + BLK(w - 5));
// The river along the bottom of the screen (no outline), a 16 × 22 tile
// (44 px: the dive's stage, waist-deep for the swimmers); the icy one has floes.
const WAVES = [
  "....ii..........", "..izzzi.....ii..", "izqqqqzi..izzzi.", "qqqqqqqqzzqqqqqz", "qqzzqqqqqqqqqzqq", "qqqqqqqqqqqqqqqq",
  "qqQqqqqqzzqqQqqq", "QqqqqQqqqqqqqqqQ", "QQQQqqQQQQQQQQQQ", "QQQQQQQQQQQqqQQQ", "QQqQQQQQQQQQQQQQ", "QQQQQQQQQQQQQQQQ",
  "QQQQQQQQqqQQQQQQ", "QQQQQQQQQQQQQQQQ", "QQQQqQQQQQQQQQqQ", "QQQQQQQQQQQQQQQQ", "QQQQQQQQQQQQQQQQ", "QQQQQQQQQQqQQQQQ",
  "QQQQQQQQQQQQQQQQ", "QQQQQQQQQQQQQQQQ", "QQQQQQQQQQQQQQQQ", "QQQQQQQQQQQQQQQQ",
];
const WAVES_ICE = fr(WAVES, { 1: "..izzzi.nnnn....", 2: "izqqqqzinnnnnni.", 3: "qqqqqqqqzzqqqqqz", 5: "qqnnnqqqqqqqqqqq", 6: "qqQqqqqqzzqqQnnq", 9: "QQQQQQnnQQQqqQQQ" });
// The splash where a swimmer goes in (no outline), 12 × 12: a low crown, the
// column, then drops falling back; drawn in the river's blues (icy: paler).
const SPLASH = [
  [...Array(8).fill(BLK(12)), "...i....i...", "..iz.ii.zi..", ".izzqzzqzzi.", "izqqqqqqqqzi"],
  [".....ii.....", "....izzi....", "...i.zz.i...", ".....zz.....", "..i..zq..i..", ".....zq.....", "....izqi....", "...i.zq.i...", "..i.izqi.i..", ".iz.zqqz.zi.", ".izzqqqqzzi.", "izqqqqqqqqzi"],
  [BLK(12), "..i......i..", BLK(12), ".i...ii...i.", BLK(12), "i...i..i...i", BLK(12), "..i..zz..i..", "....izzi....", "..iz.zz.zi..", ".izzqzzqzzi.", "izqqqqqqqqzi"],
];
// Basil (busuioc) tied with red thread, 9 × 12.
const BASIL = [
  "..L...L..", "..e.L.e..", ".ee.e.ee.", "..pe.ep..", ".eepeeee.", "ee.ppp.ee", "...ppp...", "...rrr...", "...ppp.r.", "...ppp.r.", "..p.p.p..", "..p.p.p..",
];
// The girl and her bed, 32 × 20 (a headboard on the left, a checked quilt):
// 0 sitting up with the basil in her hand, a red thread on her finger, 1 the
// pillow lifted and the basil under it, 2 sitting, 3–4 asleep, breathing, the
// basil's tips showing under the pillow.
const BASIL_LYING = [".ee.ee..rr", "epepppppp.", ".e.ee..r.."];
function bedFrame(f) {
  const g = grid(32, 20), [P, H, V] = pen(g), asleep = f >= 3, up = f === 1 ? 3 : 0;
  for (const x of [0, 1]) V(x, 8, 19, "b");
  H(2, 29, 15, "w"); H(2, 29, 16, "x"); H(2, 29, 17, "b");
  if (f) BASIL_LYING.forEach((row, j) => [...row].forEach((c, x) => { if (c !== ".") P(1 + x, 14 + j - (f === 1 ? 1 : 0), c); }));
  H(2, 8, 12 - up, "n"); H(2, 9, 13 - up, "n"); H(2, 9, 14 - up, "x");
  const quilt = (x0, x1, y) => { for (let x = x0; x <= x1; x++) P(x, y, (x + 2 * y) % 5 === 0 ? "c" : "m"); };
  for (let y = 13; y <= 16; y++) quilt(asleep ? 10 : 12, 29, y);
  if (asleep) {
    const b = f === 4 ? 1 : 0;
    quilt(14, 24, 11 - b); if (b) quilt(12, 27, 11); quilt(11, 29, 12);
    H(3, 7, 7, "a"); H(2, 8, 8, "a");
    for (let y = 9; y <= 11; y++) { H(3, 8, y, "s"); P(2, y, "a"); }
    H(3, 4, 10, "a"); H(6, 7, 10, "a"); // her eyes shut
    H(9, 10, 11, "a"); P(11, 11, "r"); // the braid
  } else {
    quilt(18, 28, 12);
    for (let y = 9; y <= 12; y++) { H(14, 19, y, "w"); P(19, y, "x"); }
    H(14, 18, 2, "a"); H(13, 19, 3, "a");
    for (let y = 4; y <= 7; y++) { H(13, 17, y, "s"); H(18, 19, y, "a"); }
    P(14, f === 1 ? 6 : 5, "k"); H(15, 17, 8, "s"); V(20, 7, 10, "a"); P(20, 11, "r");
    if (f === 0) { P(13, 10, "w"); P(12, 10, "w"); P(11, 9, "w"); P(10, 9, "w"); P(9, 9, "s"); P(8, 9, "s"); }
    if (f === 1) { P(13, 10, "w"); P(12, 11, "w"); P(11, 11, "w"); P(10, 11, "s"); }
    if (f === 2) { P(13, 10, "w"); P(12, 11, "w"); P(12, 12, "s"); }
  }
  for (const x of [30, 31]) V(x, 11, 19, "b");
  const rows = f === 0 ? stamp(out(g), BASIL, 4, -1) : out(g);
  return f === 0 ? dots(rows, [[8, 9, "s"], [9, 9, "s"], [9, 10, "r"]]) : rows;
}
const BED = [0, 1, 2, 3, 4].map(bedFrame);
// What she dreams of, 16 × 15: a young man in his cap, in a cloud.
const DREAM = [
  ".....nnnnnn.....", "...nnnnnnnnnn...", "..nnnnffffnnnnn.", ".nnnnffffffnnnn.", ".nnnnffffffnnnnn", "nnnnnssssssnnnnn", "nnnnnssksksnnnnn", "nnnnnssssssnnnnn",
  ".nnnnnssdsnnnnn.", ".nnnttttttttnnn.", "..nnnnnnnnnnnn..", "....nnnnnnnn....", "..nn............", "..nn............", "n...............",
];
// The swimmer sitting on a card in the blanket with a hot mug, 16 × 15
// (rows 13–14 hang over the front of the card): 0 holding the mug (white
// enamel, a blue rim, the tea dark, a handle), 1 sipping from it.
const SIT_BASE = [
  BLK(16), "...aaaaa........", "..aaaaaa........", "..ssssss........", "..sssskss.......", "..ssssss........", "...ssss.........", ".mmmmmmmm.uhhu..",
  "mmcmmcmmsswwwwww", "mmmmmmmmsswwww.w", "mcmmcmmmm.wwwwww", "mmmmmmmmmmmmm...", ".mmcmmcmmmmmm...", "..........ss....", ".........sss....",
];
const SIT = [SIT_BASE, fr(SIT_BASE, {
  5: "..ssssssuhhu....", 6: "...ssssswwwww...", 7: ".mmmmmmswwww.w..", 8: "mmcmmcmmswwwww..", 9: "mmmmmmmmm.......", 10: "mcmmcmmmm.......",
})];
// A mild winter: sunbathing on a towel with sunglasses, 22 × 6 (A: the suit).
const SUNBATHE = [[
  "..aaa.................", ".asssss...............", ".skkgss.AAnnAAnnssss..", ".sssss.snnAAnnAAsssss.", "rrrrrrrrrrrrrrrrrrrrrr", "nrnrnrnrnrnrnrnrnrnrnr",
]];

const ART = {
  villager: { frames: VILLAGER, pal: BB_PAL }, villagerSnow: { frames: snowTop(VILLAGER, { on: "f" }), ring: false, pal: BB_PAL },
  ion: { frames: ION, pal: BB_PAL }, ionSnow: { frames: snowTop(ION, { on: "f" }), ring: false, pal: BB_PAL },
  ioana: { frames: IOANA, pal: BB_PAL }, ioanaSnow: { frames: snowTop(IOANA, { on: "r" }), ring: false, pal: BB_PAL },
  ...Object.fromEntries(CHILD.flatMap((f, i) => [[`child${i}`, { frames: f, pal: BB_PAL }], [`childSnow${i}`, { frames: snowTop(f, { maxRow: 2, rel: true }), ring: false, pal: BB_PAL }]])),
  callNote: { frames: [CALL_NOTE], pal: BB_PAL }, door: { frames: DOOR, pal: DOOR_PAINT }, doorSnow: { frames: snowTop([DOOR[0]], { maxRow: 1, thick: 2 }), ring: false, pal: BB_PAL },
  bed: { frames: BED, pal: BB_PAL }, dream: { frames: [DREAM], pal: BB_PAL },
  lantern: { frames: [LANTERN], pal: BB_PAL },
  ...Object.fromEntries(SUITS.flatMap((k, i) => [
    [`swimHat${i}`, { frames: suit(SWIMMER_HAT, k), pal: BB_PAL }], [`swimBare${i}`, { frames: suit(SWIMMER, k), pal: BB_PAL }],
    [`swim${i}`, { frames: suit(SWIM, k), pal: BB_PAL }], [`hat${i}`, { frames: [suit([SW_HAT], k)[0]], pal: BB_PAL }],
  ])),
  blanket: { frames: BLANKET, pal: BB_PAL }, cross: { frames: [CROSS], pal: BB_PAL }, crossWrap: { frames: [CROSS_WRAP], pal: BB_PAL },
  horse: { frames: ribbons(HORSE, true), pal: BB_PAL }, horseGrey: { frames: greyHorse(ribbons(HORSE, true)), pal: BB_PAL },
  horseFog: { frames: silhouette(HORSE), pal: BB_PAL }, horseSnow: { frames: snowTop(HORSE, { on: "f" }), ring: false, pal: BB_PAL },
  groomHorse: { frames: GROOM_HORSE, pal: BB_PAL }, groomSnow: { frames: SNOW_BACK, ring: false, pal: BB_PAL },
  icicle0: { frames: [ICICLES[0]], ring: false, pal: BB_PAL }, icicle1: { frames: [ICICLES[1]], ring: false, pal: BB_PAL }, icicle2: { frames: [ICICLES[2]], ring: false, pal: BB_PAL },
  ...Object.fromEntries([40, 28, 20, 14].map((w, i) => [`frost${i}`, { frames: [frostTile(w)], ring: false, scale: 1, pal: BB_PAL }])),
  waves: { frames: [WAVES], ring: false, pal: BB_PAL }, wavesIce: { frames: [WAVES_ICE], ring: false, pal: BB_PAL },
  splash: { frames: SPLASH.map((f) => recolour(f, [["q", "Q"], ["z", "q"], ["i", "z"]])), ring: false, pal: BB_PAL }, splashIce: { frames: SPLASH, ring: false, pal: BB_PAL },
  sit: { frames: SIT, pal: BB_PAL },
  sunbathe: { frames: SUNBATHE.map((f) => recolour(f, [["A", "r"]])), pal: BB_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure: the unit tests check them)
// How cold the story is: 2 freezing (thick ice, shivering, frozen splashes),
// 1 cold (ice, blankets), 0 cool (no ice), -1 a mild winter (relieved
// swimmers who sunbathe afterwards).
const chill = (ctx) => ({ freezing: 2, cold: 1, cool: 0 })[ctx.band] ?? -1;
// Which scenes play when (the scenes of a list take turns, pass counts from
// 1): the eve by day and in its evening, and the night of Boboteaza, which
// runs from that evening into the small hours of the 6th.
const SCENES = { frost: ["check", "groom"], eve: ["call"], basil: ["basil"], day0: ["dive", "race"], day1: ["wish", "trot"], after: ["tea", "stroll"] };
function sceneFor(ctx, pass) {
  let key = "after";
  if (ctx.part === "lead") key = ctx.dayIndex < 1 || smallHours(ctx) ? "frost" : ctx.phase === "night" ? "basil" : "eve";
  else if (ctx.part === "day") key = ctx.dayIndex >= 1 ? "day1" : smallHours(ctx) ? "basil" : "day0";
  return SCENES[key][(pass - 1) % SCENES[key].length];
}
// How much ice (0 = none … 4): it grows over the lead-up, holds on the day,
// shrinks in the afterglow; thicker when freezing; none in a mild winter.
function iceLevel(ctx) {
  const c = chill(ctx);
  if (c <= 0) return 0;
  const f = c === 2 ? 1 : 0;
  if (ctx.part === "lead") return Math.min(4, 1 + Math.min(1, ctx.dayIndex) + f);
  if (ctx.part === "after") return f ? 3 : ctx.daysFromDay <= 1 ? 2 : 1;
  return 2 + f;
}
// How far a villager's knock may tighten the frost: one level over the day's,
// none on the first lead-up day, so 4 Jan never reaches 5 Jan's thicker ice.
const iceTop = (ctx) => Math.min(4, iceLevel(ctx) + (ctx.part === "lead" && ctx.dayIndex === 0 ? 0 : 1));
// Ribbons in the groomed horse's mane at the start: none on 4 Jan, one in the small hours of the 5th.
const ribbonsAt = (ctx) => (ctx.daysToDay <= 1 ? 1 : 0);
// Icicles along a card's bottom edge of width W at a level: [{ x, k (0–2: length) }], the same for the same card.
function icicleRow(W, seed, level) {
  if (level <= 0) return [];
  let s = seed >>> 0;
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const gap = [0, 34, 24, 17, 12][Math.min(4, level)], out = [];
  for (let x = 6 + rnd() * gap; x < W - 10; x += gap * (0.6 + rnd() * 0.8)) {
    const r = rnd(), k = level >= 3 ? (r < 0.4 ? 2 : r < 0.8 ? 1 : 0) : level === 2 ? (r < 0.15 ? 2 : r < 0.6 ? 1 : 0) : r < 0.3 ? 1 : 0;
    out.push({ x: Math.round(x), k });
  }
  return out;
}
// The card the swimmers climb out onto: a low card in view (not under the
// river), preferably one over the cross, else the nearest of the lowest two;
// among those, one with a blank spot above it for spot ({ w, up }) first.
function climbCard(cards, x, vh, spot) {
  const ok = cards.filter((c) => c.r - c.l >= 90 && c.top < vh - 70).sort((a, b) => b.top - a.top);
  if (!ok.length) return null;
  const low = ok.filter((c) => c.top >= ok[0].top - 140);
  const over = blankFirst(low.filter((c) => x >= c.l + 20 && x <= c.r - 20), spot)[0];
  if (over) return over;
  const near = (c) => Math.min(Math.abs(x - c.l), Math.abs(x - c.r));
  return blankFirst(ok.slice(0, 2).sort((a, b) => near(a) - near(b)), spot)[0];
}

// ---- the cast: several characters on the card tops at once (castPass)
const PAD = 26; // px from a card's ends
// The actor names (data-sf-actor) the tests and the self-test look for.
const ACT = { swimmer: { name: "swimmer" }, rider: { name: "rider" }, villager: { name: "villager" }, ion: { name: "ion" }, ioana: { name: "ioana" }, child: { name: "child" } };
const DOORS = { id: "doors" };

// ---- little effects
// Particles flying from (x0, y0) to (x1, y1) on an arc (a
// splash); frozen: white crystals that twinkle and sink slowly.
function spray(run, parent, x0, y0, x1, y1, o = {}) {
  const n = o.n || 10, frozen = !!o.frozen;
  for (let i = 0; i < n; i++) {
    const p = document.createElement("div");
    p.className = "pt";
    p.style.background = frozen ? (i % 3 ? "#ffffff" : "#bfe6ff") : i % 3 ? "#9ad0ff" : "#5a8fd6";
    if (o.z) p.style.zIndex = o.z;
    if (o.size) p.style.width = p.style.height = `${o.size}px`;
    parent.appendChild(p);
    const jx = (Math.random() - 0.5) * (o.spread || 14), jy = (Math.random() - 0.5) * 8, lift = o.lift != null ? o.lift : 18 + Math.random() * 12;
    const kf = [0, 0.5, 1].map((t) => ({
      transform: `translate(${(x0 + (x1 + jx - x0) * t).toFixed(1)}px,${(y0 + (y1 + jy - y0) * t - lift * 4 * t * (1 - t)).toFixed(1)}px) scale(${frozen && t === 1 ? 1.3 : 1})`, opacity: 1,
    }));
    if (frozen) kf.push({ transform: `${kf[2].transform} translateY(${10 + Math.random() * 10}px) scale(.8)`, opacity: 0.9 }, { transform: `${kf[2].transform} translateY(${18 + Math.random() * 10}px) scale(.5)`, opacity: 0 });
    else kf.push({ transform: `${kf[2].transform} translateY(6px)`, opacity: 0 });
    run.fx(p, kf, { duration: (frozen ? 1500 : 650) + Math.random() * 250, delay: (o.delay || 0) + i * (o.every || 25), easing: "ease-out", fill: "both" })
      .finished.then(() => p.remove(), () => p.remove());
  }
}
// The splash where a swimmer goes in: the column of water rising and
// falling back at (x, y) on the water line (frozen: icy white), with drops
// thrown out to both sides. parent: the river's layer, fixed to the screen.
function splashAt(run, parent, sp, x, y, frozen) {
  const el = frameEl(sp, 0, x - sp.w / 2, y - sp.h + 4);
  parent.appendChild(el);
  run.fx(el.querySelector("img"), [{ transform: "translateX(0)" }, { transform: `translateX(${-2 * sp.w}px)` }], { duration: 720, easing: "steps(3, jump-none)", fill: "forwards" });
  run.fx(el, [{ opacity: 1 }, { opacity: 1, offset: 0.75 }, { opacity: 0 }], { duration: 900, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
  for (const s of [-1, 1]) spray(run, parent, x, y, x + s * 26, y - 4, { n: 9, lift: 36, spread: 20, frozen, every: 12, size: 4 });
}
// Steam rising (from a hot mug, from swimmers out of the icy water).
function steam(run, parent, x, y, n = 3) {
  for (let i = 0; i < n; i++) {
    const p = document.createElement("div");
    p.className = "pt";
    p.style.cssText = "width:5px;height:5px;border-radius:3px;background:rgba(255,255,255,.95);box-shadow:0 0 0 1px rgba(110,130,155,.35)";
    parent.appendChild(p);
    const dx = (Math.random() - 0.5) * 8;
    run.fx(p, [{ transform: `translate(${x + dx}px,${y}px) scale(.6)`, opacity: 0 }, { transform: `translate(${x + dx * 1.5}px,${y - 8}px) scale(1)`, opacity: 0.9, offset: 0.3 },
      { transform: `translate(${x + dx * 2 + (Math.random() - 0.5) * 6}px,${y - 24}px) scale(1.6)`, opacity: 0 }], { duration: 1300, delay: i * 260, easing: "ease-out", fill: "both" })
      .finished.then(() => p.remove(), () => p.remove());
  }
}
const lampOn = (ctx) => ctx.phase === "night" || ctx.phase === "dusk" || ctx.family === "fog";
// The look of a walking villager: umbrella in rain, snow on the hat, a lantern after dark.
function dressVillager(run, el, look, ctx, snowSp) {
  if (look.acc === "umbrella") run.wear(el, sharedArt().umbrella, 9, -14, "umbrella");
  else if (look.acc === "snow" && snowSp) run.wear(el, snowSp, null, null, "snow");
  if (lampOn(ctx)) { run.glow(el, 100, 30, 26); run.wear(el, sprites().lantern, 22, 22, "lantern"); }
  LOOKS.dress(run, el, look, {}); // sweat in a heatwave
}

// ---- decorations
// Icicles under the card bottoms and frost on the card tops; level 0–4,
// length factor k (they shrink while melting).
function iceOn(run, level) {
  const S = sprites(), sp = [S.icicle0, S.icicle1, S.icicle2];
  // One wrapper per card (it scales; cheap on phones), the icicles inside it.
  const wrap = (box) => box.el.firstChild;
  const ice = run.decorate({
    id: "ice", zone: "bottom", h: 20, inset: 5, sink: 1, data: { level, k: 1 },
    draw(box) {
      const c = box.card, row = icicleRow(box.w, Math.round(c.left) * 7919 + Math.round(c.width) * 104729, box.data.level);
      box.el.innerHTML = `<div class="bb-ice" style="position:absolute;inset:0;transform-origin:50% 0;transform:scaleY(${box.data.k})">`
        + row.map((ic) => frameHtml(sp[ic.k], 0, ic.x, 0)).join("") + "</div>";
    },
    grow: (box) => wrap(box).animate([{ transform: "scaleY(0)", opacity: 0.4 }, { transform: `scaleY(${box.data.k})`, opacity: 1 }], { duration: 2200, delay: 150 + (box.i % 6) * 160, easing: "ease-out", fill: "backwards" }),
    leave: (g) => Promise.all([...g.querySelectorAll(".bb-ice")].map((el) => run.fx(el, [{ opacity: 1 }, { transform: "scaleY(.2)", opacity: 0 }], { duration: 1200, easing: "ease-in", fill: "forwards" }).finished)),
  });
  const frost = run.decorate({
    id: "frost", zone: "top", h: 5, inset: 6, sink: 3, data: { level },
    keep: () => run.ctx().family !== "snow", // the snow caps cover the tops in snow
    draw(box) {
      const t = S[`frost${Math.min(3, Math.max(0, box.data.level - 1))}`]; // one strip of repeated crystals per card
      box.el.innerHTML = `<div style="position:absolute;inset:0;background:url(${t.url}) repeat-x ${(box.card.left * 3) % t.w}px 0/${t.w}px ${t.h}px;image-rendering:pixelated;opacity:.95"></div>`;
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 2200 }),
  });
  return { ice, frost };
}
// More ice (the frost tightens) or less (it melts): k = length factor.
function setIce(run, st, level, k) {
  const { ice, frost } = st;
  if (ice && !ice.dead) {
    const grow = level > ice.data.level, k0 = ice.data.k;
    Object.assign(ice.data, { level, k });
    DECOR.redraw(ice);
    for (const box of boxesOf(ice)) run.fx(box.el.firstChild, [{ transform: `scaleY(${grow ? 0.4 : k0})` }, { transform: `scaleY(${k})` }], { duration: grow ? 1400 : 1000, delay: (box.i % 6) * 90, easing: "ease-out", fill: "backwards" });
  }
  if (frost && !frost.dead && level !== frost.data.level) { frost.data.level = level; DECOR.redraw(frost); }
}
// Drops falling from a few icicle tips (melting).
function drips(run, ice, n = 4) {
  for (const box of boxesOf(ice)) {
    const imgs = [...box.el.querySelectorAll("img")];
    for (let i = 0; i < Math.min(n, imgs.length); i++) {
      const img = imgs[Math.floor(Math.random() * imgs.length)], x = img.offsetLeft + img.width / 2 - 1, y = img.offsetTop + img.height * ice.data.k;
      const p = document.createElement("div");
      p.className = "pt";
      p.style.cssText = "width:2px;height:3px;background:#5d9fd0";
      box.el.appendChild(p);
      run.fx(p, [{ transform: `translate(${x}px,${y - 2}px)`, opacity: 0 }, { transform: `translate(${x}px,${y}px)`, opacity: 1, offset: 0.3 }, { transform: `translate(${x}px,${y + 26}px)`, opacity: 0 }],
        { duration: 900, delay: i * 380 + Math.random() * 300, easing: "ease-in", fill: "both" }).finished.then(() => p.remove(), () => p.remove());
    }
  }
}
// The grooming on a card: the horse (no rider) and a villager with a brush,
// ribbons going into the mane; a lantern after dark, snow on the back in snow.
function groomSpot(run, c, at, ribbons) {
  const S = sprites(), hw = S.groomHorse.w, vw = S.villager.w, W = hw + vw - 6, H = S.groomHorse.h + 4;
  return run.decorate({
    id: "groom", zone: "centre-top", at, w: W, h: H, inset: 10, sink: 2,
    data: { card: c.el, ribbons, swish: 0, vf: VF.stand },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      const ctx = run.dead ? box.ctx || {} : run.ctx(), dt = box.data, snow = ctx.family === "snow";
      let h = "";
      if (lampOn(ctx)) h += glowHtml(90, -10, H - 18) + frameHtml(S.lantern, 0, -18, H - S.lantern.h);
      h += frameHtml(S.groomHorse, dt.ribbons * 2 + dt.swish, 0, H - S.groomHorse.h, { cls: "bb-horse" });
      if (snow) h += frameHtml(S.groomSnow, 0, -2, H - S.groomHorse.h - 2);
      h += frameHtml(S.villager, dt.vf, hw - 6, H - S.villager.h, { cls: "bb-groom", flip: true });
      if (snow) h += frameHtml(S.villagerSnow, dt.vf, hw - 8, H - S.villager.h - 2, { flip: true });
      box.el.innerHTML = h;
    },
    grow: (box) => settleIn(run, box, { ms: 800 }),
  });
}
const setData = (d, o) => { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } return true; };
const hop = (run, d, sel, px = 6, ms = 380) => { for (const b of boxesOf(d)) { const el = b.el.querySelector(sel); if (el) run.fx(el, [{ transform: "translateY(0)" }, { transform: `translateY(${-px}px)`, offset: 0.4 }, { transform: "translateY(0)" }], { duration: ms, easing: "ease-out" }); } return true; };
// The doors of the houses the children call at, on two cards.
function doorsOn(run, S, st) {
  if (st.doors && !st.doors.dead) return st.doors;
  st.doorEls = st.doorEls || new Set();
  const list = keepChoice(upperCards(DECOR.forDecor(run.owner), 150), st.doorEls, 2);
  if (!list.length) return null;
  st.doors = cardSpots(run, DOORS.id, list.map((c) => ({ el: c.el, frac: 0.7, frame: 0 })), {
    h: S.door.h, sprite: () => S.door,
    drawn: (box, s) => {
      const c = run.dead ? box.ctx || {} : run.ctx(), left = s.x0 - box.x, top = box.h - S.door.h;
      if (lampOn(c)) box.el.insertAdjacentHTML("afterbegin", glowHtml(60, left + S.door.w / 2, top + S.door.h * 0.45));
      if (c.family === "snow") box.el.insertAdjacentHTML("beforeend", frameHtml(S.doorSnow, 0, left, top));
    },
  });
  return st.doors;
}
// The girl's bed on a card, a lantern beside it, and room above the quilt for her dream.
function bedSpot(run, c) {
  const S = sprites(), W = S.bed.w + S.lantern.w + 2, H = S.bed.h + 12;
  return run.decorate({
    id: "bed", zone: "centre-top", at: 0.5, w: W, h: H, inset: 10, sink: 2, data: { card: c.el, f: 0, dream: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      const x = S.bed.w + 2, dt = box.data;
      box.el.innerHTML = glowHtml(90, x + S.lantern.w / 2, H - S.lantern.h / 2) + frameHtml(S.lantern, 0, x, H - S.lantern.h)
        + frameHtml(S.bed, dt.f, 0, H - S.bed.h, { cls: "bb-bed" })
        + `<div class="bb-dream" style="position:absolute;inset:0;opacity:${dt.dream}">${frameHtml(S.dream, 0, 24, 0)}</div>`;
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900 }),
  });
}
// The swimmer of the day, still in the blanket, with a hot mug on a card
// (a mild winter: sunbathing on a towel instead).
function teaSpot(run, c, at, sun) {
  const S = sprites(), sp = sun ? S.sunbathe : S.sit, lamp = lampOn(run.ctx()), W = sp.w + (lamp ? 16 : 0), H = sp.h;
  return run.decorate({
    id: "warm-up", zone: "centre-top", at, w: W, h: H, inset: 10, sink: sun ? 3 : 8,
    data: { card: c.el, f: 0, sun, lamp },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      const dt = box.data;
      let h = "";
      if (dt.lamp) h += glowHtml(80, W - 8, H - 18) + frameHtml(S.lantern, 0, W - 14, H - S.lantern.h - (dt.sun ? 3 : 8));
      h += frameHtml(sp, dt.f, 0, 0, { cls: "bb-sit" });
      box.el.innerHTML = h;
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900 }),
  });
}

// ---- the river (the day): fixed to the bottom of the screen
// (data-sf-fixed, with its splashes and lanterns), scenery for the dive,
// up to 44 px tall, drawn over the swimmers from the waist down so they are
// in the water; lanterns on the banks after dark. Never over a weather strip
// that sits low on the screen: under one the river is only as tall as
// leaves a swimmer's head and shoulders clear of the strip (none under 30 px:
// then there is no river and no swim), and the lanterns come only where
// they and their glow are clear of it too.
const SWIM_OVER = 2 * (SWIM_WET + 1), STRIP_GAP = 6, LAMP_GLOW = 110;
// What fits under the strip (no drawing): { sp, H (the river's height), swim, lamps }.
function riverFit(run, ctx) {
  const S = sprites(), sp = chill(ctx) === 2 ? S.wavesIce : S.waves, k = keepClear(run.owner);
  const room = k.strip ? Math.floor(innerHeight - k.strip.bottom) : Infinity;
  const H = Math.max(0, Math.min(sp.h, room - SWIM_OVER - STRIP_GAP));
  // the lantern stands on the bank (its foot 4 px into the river), its glow round its middle
  const lamps = lampOn(ctx) && room - (H - 4) - S.lantern.h / 2 - LAMP_GLOW / 2 >= STRIP_GAP;
  return { sp, H, swim: H >= 30, lamps };
}
function riverOn(run, ctx, fit = riverFit(run, ctx)) {
  const S = sprites(), { sp, H } = fit;
  const el = document.createElement("div");
  el.className = "bb-river";
  el.style.cssText = `position:absolute;left:0;bottom:0;width:100%;height:${H}px;z-index:2;overflow:hidden;opacity:0`;
  el.innerHTML = `<div style="position:absolute;left:0;top:0;width:calc(100% + ${sp.w}px);height:${sp.h}px;background:url(${sp.url}) repeat-x 0 0/${sp.w}px ${sp.h}px;image-rendering:pixelated"></div>`;
  const fxl = document.createElement("div"); // splashes and the cross, over the water
  fxl.style.cssText = "position:absolute;inset:0;z-index:3";
  el.dataset.sfFixed = fxl.dataset.sfFixed = "";
  run.stage.append(el, fxl);
  if (fit.lamps) for (const u of [0.06, 0.94]) {
    const L = document.createElement("div");
    L.style.cssText = `position:absolute;left:calc(${u * 100}vw - ${S.lantern.w / 2}px);bottom:${H - 4}px;width:${S.lantern.w}px;height:${S.lantern.h}px`;
    L.dataset.sfFixed = "";
    L.innerHTML = frameHtml(S.lantern);
    run.glow(L, 110, S.lantern.w / 2, S.lantern.h / 2);
    el.after(L);
    run.fx(L, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, fill: "both" });
    (fxl.lamps || (fxl.lamps = [])).push(L);
  }
  run.fx(el.firstChild, [{ transform: "translateX(0)" }, { transform: `translateX(${-sp.w}px)` }], { duration: 1500, iterations: Infinity });
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, fill: "forwards" });
  return {
    el, fxl, H, surface: () => innerHeight - H + 2, // the water line, among the crests
    async remove() {
      const all = [el, fxl, ...(fxl.lamps || [])];
      if (!run.dead) await Promise.all(all.map((e) => run.fx(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" }).finished.catch(() => {})));
      all.forEach((e) => e.remove());
    },
  };
}

// ---- the lead-up: the frost comes
// A villager drops onto a card, crouches and knocks on the ice (chips fly;
// the frost tightens), then goes on; in a mild winter there is only water,
// and he looks round, puzzled. Freezing: his breath shows, and he slips.
async function checkIce(run, ctx, S, look, side, st) {
  const c = chill(ctx), k = look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side }, async (C, legs) => {
    const v = C.actor(S.villager, ACT.villager.name, { speed: 62 * k, cycle: 480 / k, dress: (el) => dressVillager(run, el, look, ctx, S.villagerSnow) });
    if (!legs) { await C.stroll(v, side, 9000); return; }
    const g = legs[0], d = Math.sign(g.x1 - g.x0) || side;
    if (!(await C.drop(v, g, g.x0, d)) || !(await C.walk(v, g, g.x0 + (g.x1 - g.x0) * 0.5))) return;
    C.pose(v, VF.crouch);
    if (!(await C.wait(350))) return;
    for (let i = 0; i < 3; i++) {
      run.fx(v.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.04,.95)" }, { transform: "scale(1,1)" }], { duration: 180 });
      puff(run, v.x + d * 12, v.y - 1, { n: 4, spread: 12, colour: c >= 1 ? "#eef9ff" : "#5d9fd0", ms: 380 });
      if (c === 2 && i === 1) breath(run, v.x + d * 14, v.y - 22);
      if (!(await C.wait(420))) return;
    }
    C.pose(v, VF.stand);
    if (c >= 1) {
      // the frost tightens (up to iceTop)
      if (st.ice && st.ice.ice && !st.ice.ice.dead && st.ice.ice.data.level < iceTop(ctx)) setIce(run, st.ice, st.ice.ice.data.level + 1, 1);
      if (c === 2) breath(run, v.x + d * 14, v.y - 26);
      if (!(await C.jump(v, v.x, v.y, 10, VF.jump, 300))) return; // a satisfied little hop: it holds
    } else {
      for (const dir of [-d, d]) { C.pose(v, VF.stand, dir); if (!(await C.wait(500))) return; }
    }
    if (!(await C.wait(300))) return;
    // on along the route; on ice without snow he slips once
    if (look.slip) {
      if (!(await C.walk(v, g, v.x + (g.x1 - v.x) * 0.4))) return;
      C.pose(v, VF.slip);
      run.fx(v.el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
      const x1 = v.x + d * 34;
      if (!(await C.move(v.el, [C.at(v, v.x, v.y), C.at(v, x1, v.y)], 650, "cubic-bezier(.2,.7,.3,1)"))) return;
      v.x = x1;
    }
    if (!(await C.walk(v, g, g.x1))) return;
    for (let i = 1; i < Math.min(3, legs.length); i++) {
      if (!(await C.jump(v, legs[i].x0, legs[i].y, 30 + Math.abs(legs[i].x0 - v.x) * 0.15))) return;
      C.land(v, legs[i]);
      if (c === 2) breath(run, v.x + v.d * 14, v.y - 26);
      if (!(await C.walk(v, legs[i], legs[i].x1))) return;
    }
    await C.exit(v);
  });
}
// The horses are groomed and get ribbons in their manes (a card decoration).
async function groomBeat(run, ctx, S, st) {
  if (!st.groom || st.groom.dead) {
    if (!(await run.settle(1500))) return;
    const cards = DECOR.forDecor(run.owner), need = S.groomHorse.w + S.villager.w + 8;
    const c = cards.length >= 2 ? pickCard(cards, need, { own: ownCard(run), tall: 50 }) : null;
    if (!c) { await run.sleep(2000); return; }
    st.groom = groomSpot(run, c, 0.5, ribbonsAt(ctx));
    if (st.groom.dead || !(await run.sleep(1000))) return;
  }
  const d = st.groom, c = chill(ctx);
  const brush = async (n) => {
    for (let i = 0; i < n; i++) {
      setData(d, { vf: VF.brushUp });
      if (!(await run.sleep(260))) return false;
      setData(d, { vf: VF.brushDn });
      if (!(await run.sleep(260))) return false;
    }
    return setData(d, { vf: VF.stand });
  };
  const swish = async () => { setData(d, { swish: 1 }); if (!(await run.sleep(300))) return false; return setData(d, { swish: 0 }); };
  const puffs = () => {
    for (const b of boxesOf(d)) {
      if (c === 2) { breath(run, b.x + S.groomHorse.w + 2, b.y + 18, { parent: d.g }); breath(run, b.x + S.groomHorse.w - 6, b.y + 22, { parent: d.g }); }
      else puff(run, b.x + S.groomHorse.w * 0.5, b.y + b.h - 18, { n: 4, spread: 26, colour: "#c99a63", ms: 500, parent: d.g }); // dust from the coat
    }
    return true;
  };
  const ribbon = async () => {
    if (d.dead || d.data.ribbons >= 3) return hop(run, d, ".bb-horse", 5);
    setData(d, { vf: VF.brushUp });
    if (!(await run.sleep(500))) return false;
    setData(d, { ribbons: d.data.ribbons + 1, vf: VF.stand });
    for (const b of boxesOf(d)) puff(run, b.x + S.groomHorse.w * 0.68, b.y + 10, { n: 5, spread: 14, colour: d.data.ribbons === 2 ? "#f2c443" : "#d63a33", parent: d.g });
    return hop(run, d, ".bb-horse", 7, 420);
  };
  await run.beats(() => brush(4), puffs, 600, swish, 700, () => brush(3), 400, ribbon, 1400, swish, 900, () => hop(run, d, ".bb-groom", 5), 1600);
}

// ---- the day: the cold-water dive
// Three swimmers race over the card tops, throw their hats off and dive
// from the last card into the river; they swim for the wooden cross (who
// gets there first?): the winner holds it up and the others clap as they
// come; then they climb out onto a low card, wrapped in blankets, shivering
// and steaming, the cross wrapped in the winner's blanket; in a mild winter
// they come out relieved, the winner holding it. When the
// weather card sits lower down (the shows play above it), the river at the
// bottom of the screen is beyond the strip: they only swim across, and only
// where the river and their heads above it fit under the strip (riverFit);
// with no room there is no river and no swim.
async function dive(run, ctx, S, look, side) {
  // under a low strip with no room for the swim: no river either (it would only fade in empty)
  const fit = riverFit(run, ctx);
  if (!fit.swim) return void (await run.sleep(1500));
  const c = chill(ctx), k = look.hurry ? LOOKS.HURRY : 1, R = riverOn(run, ctx, fit), first = run.pass % 3;
  try {
    let cross = null; // on a halt it goes quietly with the rest (no hop of its own)
    await castPass(run, { side, legs: keepClear(run.owner).floor < Infinity ? null : undefined, halt: () => { if (cross) cross.el.style.opacity = "0"; } }, async (C, legs, cards) => {
      const vh = C.vh, vw = C.vw, surf = R.surface(), ids = [0, 1, 2].map((i) => (first + i) % 3);
      const glow = (el) => { if (look.glow) run.glow(el, 70, 14, 20); };
      const runners = ids.map((id) => C.actor(S[`swimHat${id}`], ACT.swimmer.name, { speed: (105 + Math.random() * 35) * k, cycle: 300 / k, dress: glow }));
      runners.forEach((a, i) => { a.id = ids[i]; });
      const swimY = surf - 2 * (SWIM_WET + 1) + S.swim0.h - 2; // feet line of the swim sprite: its rows from SWIM_WET on under the water line
      if (!legs) { // no cards: they just swim across (riverFit made room for it under a low strip)
        const sw = runners.map((a) => C.actor(S[`swim${a.id}`], ACT.swimmer.name, { n: 2, cycle: 520 }));
        runners.forEach((a) => { a.el.style.opacity = "0"; });
        await Promise.all(sw.map(async (a, i) => {
          if (!(await C.wait(i * 600))) return;
          C.place(a, side > 0 ? -a.w : vw + a.w, swimY, side);
          C.pose(a, -1, side);
          a.x = side > 0 ? vw + a.w : -a.w;
          return C.move(a.el, [C.at(a, side > 0 ? -a.w : vw + a.w, swimY), C.at(a, a.x, swimY)], 7000 + i * 500);
        }));
        return;
      }
      const L = legs.slice(0, 3), last = L[L.length - 1], dEnd = Math.sign(last.x1 - last.x0) || side;
      const xDive = Math.min(vw - 40, Math.max(40, last.x1 + dEnd * 70));
      let xt = xDive + dEnd * 170;
      if (xt < 50 || xt > vw - 50) xt = Math.min(vw - 50, Math.max(50, xDive - dEnd * 170));
      const tDir = Math.sign(xt - xDive) || dEnd;
      cross = C.actor(S.cross, "cross");
      cross.el.style.zIndex = "3";
      cross.el.style.opacity = "0";
      C.place(cross, xt, surf + 6); // floating upright, its foot in the water
      const out = []; // in the order they reach the cross: the first one takes it
      // one swimmer, start to finish
      const swimmer = async (a, i) => {
        if (!(await C.wait(i * 420)) || !(await C.drop(a, L[0], L[0].x0, Math.sign(L[0].x1 - L[0].x0) || side))) return false;
        for (let j = 0; j < L.length; j++) {
          if (!(await C.walk(a, L[j], L[j].x1))) return false;
          if (j + 1 < L.length) { if (!(await C.jump(a, L[j + 1].x0, L[j + 1].y, 26 + Math.abs(L[j + 1].x0 - a.x) * 0.15, 4, Math.min(900, 380 + Math.abs(L[j + 1].x0 - a.x) * 0.6)))) return false; C.land(a, L[j + 1]); }
        }
        // hats off!
        const hat = C.actor(S[`hat${a.id}`], "hat");
        C.place(hat, a.x, a.y - a.h + 14);
        C.swap(a, S[`swimBare${a.id}`]);
        C.move(hat.el, [C.at(hat, a.x, a.y - a.h + 14), { ...C.at(hat, a.x - a.d * 30, a.y - a.h - 30), opacity: 1 }, { ...C.at(hat, a.x - a.d * 50, a.y - a.h + 10), opacity: 0 }], 900, "ease-out");
        if (c === 2) breath(run, a.x + a.d * 12, a.y - 26);
        if (!(await C.wait(250))) return false;
        // the dive: a leap off the card, head first, into the river
        const xw = Math.min(vw - 20, Math.max(20, xDive + (i - 1) * 26));
        run.fx(a.el.sq, [{ transform: "rotate(0deg)" }, { transform: `rotate(${dEnd * -20}deg)`, offset: 0.25 }, { transform: `rotate(${dEnd * 150}deg)` }], { duration: 900, easing: "ease-in", fill: "forwards" });
        if (!(await C.jump(a, xw, surf + a.h + 6, 46, SWF.dive, Math.min(1300, 600 + (surf - a.y) * 0.5)))) return false;
        a.el.style.opacity = "0";
        if (i === 0) run.fx(cross.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: "forwards" });
        splashAt(run, R.fxl, c === 2 ? S.splashIce : S.splash, xw, surf, c === 2);
        // swimming for the cross
        const s = C.actor(S[`swim${a.id}`], ACT.swimmer.name, { n: 2, cycle: 560, speed: 50 + Math.random() * 40 });
        s.el.style.zIndex = "1";
        C.place(s, xw, swimY + 14, tDir);
        C.pose(s, -1, tDir);
        if (!(await C.move(s.el, [C.at(s, xw, swimY + 14), C.at(s, xw, swimY)], 350, "ease-out"))) return false;
        s.y = swimY;
        const stopAt = xt - tDir * 4;
        if (!(await C.walk(s, null, stopAt))) return false;
        if (!cross.taken) { // first there: he takes the cross and holds it up (it is in his hand now)
          cross.taken = true;
          run.fx(cross.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: "forwards" });
          s.won = true;
          C.pose(s, SWIM_FR.won);
          run.fx(s.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-6px)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 500, easing: "ease-out" });
          if (!(await C.wait(900))) return false;
        } else { // the others clap for him
          if (!(await C.hold([[s, [SWIM_FR.clap, SWIM_FR.clap + 1, SWIM_FR.clap, SWIM_FR.clap + 1]]], 1200, 300))) return false;
          C.pose(s, 0);
        }
        out.push({ s, a, i });
        return true;
      };
      const ok = await Promise.all(runners.map((a, i) => swimmer(a, i)));
      if (!ok.every(Boolean)) return;
      // out of the water, onto a low card
      const cc = climbCard(DECOR.forPass(run.owner), xt, vh, { w: out.length * S.blanket.w, up: S.blanket.h - 2 }) || null;
      const blanket = c >= 0;
      const outers = [];
      await Promise.all(out.map(async ({ s, a }, rank) => {
        if (!(await C.wait(rank * 260))) return false;
        const o = C.actor(blanket ? S.blanket : S[`swimBare${a.id}`], ACT.swimmer.name, { n: 2, cycle: c === 2 ? 160 : 260 });
        outers.push(o);
        o.won = s.won;
        // the winner's cross goes with him out of the water: wrapped in his
        // blanket (or held, without one) before the swimmer is hidden, so it
        // is never out of sight between the water and the bank
        if (o.won) {
          if (blanket) run.wear(o.el, S.crossWrap, 4, 14, "cross");
          else run.wear(o.el, S.cross, (o.w - S.cross.w) / 2 + 6, 6, "cross");
        }
        const sx = s.x;
        s.el.style.opacity = "0";
        C.place(o, sx, surf + o.h, tDir);
        if (!cc) { C.pose(o, blanket ? 2 : SWF.stand, tDir); return C.jump(o, sx, surf + 12, 26, blanket ? 2 : SWF.stand, 500); } // no card: they stand in the shallows
        const cx = Math.min(cc.r - PAD - 34, Math.max(cc.l + PAD + 34, xt)), x = Math.min(cc.r - PAD, Math.max(cc.l + PAD, cx + (rank - 1) * 34 * tDir));
        if (!(await C.jump(o, x, cc.top - (cc.cap ? 2 : 0), 50, blanket ? 2 : SWF.jump, 750))) return false;
        C.land(o, { c: cc });
        return true;
      }));
      if (C.halted || run.dead) return;
      // shivering and steaming (or relieved, in a mild winter); the winner
      // has the cross wrapped in his blanket (or holds it, without one)
      for (const o of outers) {
        if (blanket) C.pose(o, -1); else C.pose(o, SWF.happy);
      }
      for (let t = 0; t < 6; t++) {
        for (const o of outers) {
          if (blanket) steam(run, run.stage, o.x - 2, o.y - o.h + 10, 2);
          if (c === 2 && t % 2 === 0) breath(run, o.x + o.d * 10, o.y - o.h + 22);
          if (!blanket && t % 2 === 0) run.fx(o.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-7px)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 420, easing: "ease-out" });
        }
        if (!(await C.wait(450))) return;
      }
      await Promise.all(outers.map(async (o, i) => (await C.wait(i * 220)) && C.exit(o, i % 2 ? -tDir : tDir)));
    });
  } finally {
    await R.remove();
  }
}
// The horse race: two riders gallop over the cards, the winner rears up.
// Fog: they come out of it as silhouettes first; night: lanterns; freezing:
// the horses' breath shows.
function horseLook(run, el, look, ctx, S) {
  if (look.acc === "snow") run.wear(el, S.horseSnow, null, null, "snow");
  if (ctx.family === "fog") {
    const sil = run.wear(el, S.horseFog, null, null, "fog");
    run.fx(sil, [{ opacity: 1 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }], { duration: 3200, fill: "forwards" });
  }
  if (look.glow) run.glow(el, 120, 26, 24);
}
async function race(run, ctx, S, look, side) {
  const k = look.hurry ? LOOKS.HURRY : 1, c = chill(ctx);
  return castPass(run, { side }, async (C, legs) => {
    const pair = [S.horse, S.horseGrey].map((sp) => C.actor(sp, ACT.rider.name, { speed: (150 + Math.random() * 30) * k, cycle: 300 / k, dress: (el) => horseLook(run, el, look, ctx, S) }));
    if (!legs) { await Promise.all(pair.map(async (a, i) => (await C.wait(i * 500)) && C.stroll(a, side, 4200 - i * 300))); return; }
    let done = 0;
    await Promise.all(pair.map(async (a, i) => {
      if (!(await C.wait(i * 380)) || !(await C.drop(a, legs[0], legs[0].x0, Math.sign(legs[0].x1 - legs[0].x0) || side))) return;
      for (let j = 0; j < legs.length; j++) {
        if (c === 2 && j % 2 === 0) breath(run, a.x + a.d * 30, a.y - 26);
        if (!(await C.walk(a, legs[j], legs[j].x1))) return;
        if (j + 1 < legs.length) { if (!(await C.jump(a, legs[j + 1].x0, legs[j + 1].y, 30 + Math.abs(legs[j + 1].x0 - a.x) * 0.15))) return; C.land(a, legs[j + 1]); }
      }
      if (done++ === 0) { // the winner rears up
        C.pose(a, 4);
        if (!(await C.move(a.el.sq, [{ transform: "rotate(0)" }, { transform: `rotate(${-24 * a.d}deg)`, offset: 0.4 }, { transform: `rotate(${-24 * a.d}deg)`, offset: 0.7 }, { transform: "rotate(0)" }], 900, "ease-in-out"))) return;
      }
      await C.exit(a);
    }));
  });
}

// ---- the eve (5 Jan): the children from house to house
// Three children go over the cards; at each door they call, twice (the mouth
// open, a note rising), the woman of the house opens and waves, they hop and
// go on. No priest is seen. A storm: they hurry on after one call. Without
// cards they call in the middle of the bottom edge.
async function call(run, ctx, S, look, side, st) {
  const doors = doorsOn(run, S, st), want = new Set(doors ? doors.data.spots.map((s) => s.el) : []), wet = look.acc === "umbrella";
  const legs = routeVia(run, { side, want, room: 44, max: want.size ? 4 : 3 }), k = look.hurry ? LOOKS.HURRY : 1, gap = wet ? 30 : 24;
  return castPass(run, { side, legs }, async (C) => {
    const M = [0, 1, 2].map((i) => {
      const n = (run.pass + i) % 3, a = C.actor(S[`child${n}`], ACT.child.name, {
        speed: 72 * k, cycle: 380 / k,
        dress: (el) => {
          LOOKS.dress(run, el, look, { umbrella: i % 2 ? null : [-15, -17], strips: { snow: S[`childSnow${n}`] }, mouth: [8, 12] });
          if (i === 1 && lampOn(ctx)) { run.wear(el, S.lantern, -9, 14, "lantern"); run.glow(el, 90, -3, 23); } // in the hand without an umbrella
        },
      });
      return { a, n };
    });
    const shout = async (face) => {
      for (let t = 0; t < (look.hurry ? 1 : 2); t++) {
        const m = M[(run.pass + t) % 3];
        rise(run, run.stage, S.callNote, m.a.x + face * 8, m.a.y - m.a.h - 2, { clear: true, up: 18, ms: 1500 });
        if (!(await C.hold(M.map((q) => [q.a, [CF.call, CF.ring, CF.call, CF.ring], face]), 900, 225))) return false;
        M.forEach((q) => C.pose(q.a, CF.stand, face));
        if (!(await C.wait(300))) return false;
      }
      return true;
    };
    const visit = (s) => {
      const face = Math.sign(s.cx - M[0].a.x) || 1;
      M.forEach((m) => C.pose(m.a, CF.stand, face));
      return doorStop(C, (f) => spotFrame(doors, s, Math.min(3, f)), {
        hold: async () => (await C.wait(300)) && (await shout(face)) && spotFrame(doors, s, 1) !== undefined && C.wait(250),
        after: async () => {
          if (!(await C.wait(500))) return false;
          const hops = await Promise.all(M.map((m) => C.jump(m.a, m.a.x, m.a.y, 7, CF.jump, 340)));
          if (!hops.every(Boolean)) return false;
          M.forEach((m) => { C.land(m.a); C.pose(m.a, CF.stand, face); });
          return C.wait(look.hurry ? 200 : 500);
        },
        close: 1400,
      });
    };
    let stops = [];
    if (legs) legs.forEach((L, g) => {
      const s = doors && doors.data.spots.find((q) => q.el === L.c.el && q.cx != null);
      if (s) stops.push({ ...lineAt(legs, g, s.cx, 34, 3, gap), action: () => visit(s) });
    });
    if (!stops.length) {
      const L = legs ? legs[0] : edgeLeg(side);
      stops = [{ leg: 0, x: (L.x0 + L.x1) / 2, action: () => shout(legDir(L)) }];
    }
    await groupPass(C, legs, M, { side, gap, formation: "line", beat: "all", stops, stand: CF.stand, slip: look.slip && { who: (m) => m === M[2], min: 90, frame: CF.slip } });
  });
}
// ---- the night of Boboteaza (5 Jan's evening, 6 Jan's small hours): a girl
// sits up in bed with a sprig of basil, puts it under her pillow, sleeps and
// dreams of a young man; later on she wakes, looks if it is still there and
// sleeps again.
async function basilNight(run, S, st) {
  const again = !!(st.bed && !st.bed.dead);
  if (!again) {
    if (!(await run.settle(1500))) return;
    const cards = DECOR.forDecor(run.owner), need = S.bed.w + S.lantern.w + 14;
    const c = pickCard(cards, need, { own: ownCard(run), tall: S.bed.h + 14 });
    if (!c) { await run.sleep(3000); return; }
    st.bed = bedSpot(run, c);
    if (st.bed.dead || !(await run.sleep(1000))) return;
  }
  const d = st.bed;
  const pose = (f) => { d.data.f = f; for (const b of boxesOf(d)) setFrame(b.el.querySelector(".bb-bed"), S.bed, f); return true; };
  const dream = (v) => {
    const from = d.data.dream;
    d.data.dream = v;
    for (const b of boxesOf(d)) { const el = b.el.querySelector(".bb-dream"); if (el) { el.style.opacity = v; run.fx(el, [{ opacity: from }, { opacity: v }], { duration: 900, easing: "ease-in-out" }); } }
    return true;
  };
  const sleep = async (n) => { for (let i = 0; i < n; i++) { pose(3 + (i % 2)); if (!(await run.sleep(1000))) return false; } return pose(3); };
  if (again) await run.beats(() => sleep(3), () => pose(2), 900, () => pose(1), 1300, () => pose(2), 800);
  else await run.beats(1200, () => pose(1), 1500, () => pose(2), 900);
  await run.beats(() => sleep(2), () => dream(1), () => sleep(6), () => dream(0), () => sleep(2));
}

// ---- Sf. Ion (7 Jan): the name day, then the horses again, relaxed. Ion and
// Ioana meet on a card, give each other a hand, laugh and hop, and go home.
async function wish(run, ctx, S, look, side) {
  const c = chill(ctx);
  return castPass(run, { side }, async (C, legs, cards) => {
    const ion = C.actor(S.ion, ACT.ion.name, { speed: 60, cycle: 480, dress: (el) => dressVillager(run, el, look, ctx, S.ionSnow) });
    // the lantern is Ion's; in rain she has an umbrella of her own
    const ioana = C.actor(S.ioana, ACT.ioana.name, { speed: 60, cycle: 480, dress: (el) => { if (look.acc === "umbrella") run.wear(el, sharedArt().umbrella, 9, -14, "umbrella"); else if (look.acc === "snow") run.wear(el, S.ioanaSnow, null, null, "snow"); LOOKS.dress(run, el, look, {}); } });
    if (!legs) { await Promise.all([C.stroll(ion, side, 8000), C.wait(1200).then((ok) => ok && C.stroll(ioana, side, 8000))]); return; }
    // a card of its own for the scene (not the weather card, not right under it), else the longest leg
    const pc = pickCard(cards, 150, { own: ownCard(run), tall: 44 });
    const g = pc ? { c: pc, x0: side > 0 ? pc.l + PAD : pc.r - PAD, x1: side > 0 ? Math.min(pc.r - PAD, pc.l + PAD + 190) : Math.max(pc.l + PAD, pc.r - PAD - 190), y: pc.top - (pc.cap ? 2 : 0) }
      : legs.reduce((b, l) => (Math.abs(l.x1 - l.x0) > Math.abs(b.x1 - b.x0) ? l : b), legs[0]);
    const d = Math.sign(g.x1 - g.x0) || side, mid = (g.x0 + g.x1) / 2, near = look.acc === "umbrella" ? 27 : 16;
    if (!(await C.drop(ioana, g, g.x1, -d))) return;
    C.pose(ioana, VF.stand, -d);
    if (!(await C.wait(400)) || !(await C.drop(ion, g, g.x0, d))) return;
    const met = await Promise.all([C.walk(ion, g, mid - d * near), C.walk(ioana, g, mid + d * near)]);
    if (!met.every(Boolean)) return;
    const both = (f) => { C.pose(ion, f, d); C.pose(ioana, f, -d); };
    both(VF.stand);
    if (!(await C.wait(300))) return;
    both(VF.greet); // a hand for each other
    for (let i = 0; i < 3; i++) {
      for (const a of [ion, ioana]) run.fx(a.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-1px)" }, { transform: "translateY(0)" }], { duration: 300 });
      if (c === 2 && i === 1) { breath(run, ion.x + d * 10, ion.y - 26); breath(run, ioana.x - d * 10, ioana.y - 26); }
      if (!(await C.wait(380))) return;
    }
    both(VF.laugh);
    for (let i = 0; i < 4; i++) {
      for (const a of [ion, ioana]) run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.04,.94) translateY(1px)" }, { transform: "scale(1,1)" }], { duration: 320, delay: a === ioana ? 80 : 0 });
      if (!(await C.wait(360))) return;
    }
    for (const a of [ion, ioana]) { // a hop for each
      if (!(await C.jump(a, a.x, a.y, 10, VF.jump, 340))) return;
      C.land(a, g);
      C.pose(a, VF.stand, a === ion ? d : -d);
    }
    if (!(await C.wait(500))) return;
    // home, each the way they came
    await Promise.all([C.walk(ion, g, g.x0).then((ok) => ok && C.exit(ion, -d)), C.walk(ioana, g, g.x1).then((ok) => ok && C.exit(ioana, d))]);
  });
}
async function trot(run, ctx, S, look, side) {
  return cardPass(run, {
    sprite: run.pass % 4 === 2 ? S.horseGrey : S.horse, name: "rider", side, look: { ...look, slip: false }, speed: 58, cycle: 560,
    dress: (el) => horseLook(run, el, look, ctx, S),
  });
}

// ---- the afterglow (8–9 Jan)
async function tea(run, ctx, S, st) {
  const d = st.tea;
  if (!d || d.dead) { await run.sleep(3000); return; }
  const c = chill(ctx), sun = d.data.sun;
  const sip = async () => {
    if (sun) return hop(run, d, ".bb-sit", 2, 600);
    setData(d, { f: 1 });
    if (!(await run.sleep(900))) return false;
    return setData(d, { f: 0 });
  };
  const steamUp = () => { if (!sun) for (const b of boxesOf(d)) steam(run, d.g, b.x + 26, b.y + 12, 3); return true; };
  const shiver = () => { if (!sun && c >= 1 && ctx.daysFromDay <= 1) for (const b of boxesOf(d)) { const el = b.el.querySelector(".bb-sit"); if (el) run.fx(el, [0, 1, -1, 1, -1, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 500 }); } return true; };
  const melt = () => {
    if (st.ice && st.ice.ice && !st.ice.ice.dead && c < 2) drips(run, st.ice.ice, 3);
    return true;
  };
  await run.beats(steamUp, melt, 900, shiver, 700, sip, 900, steamUp, 1200, melt, 800, shiver, 600, sip, 900, steamUp, 1500, melt, 1200);
  // the icicles shrink a little with every sequence (unless it is still freezing)
  if (st.ice && st.ice.ice && !st.ice.ice.dead && c < 2) {
    const k = Math.max(0.25, st.ice.ice.data.k - 0.2);
    if (k <= 0.3) DECOR.retire(st.ice.ice); else setIce(run, st.ice, st.ice.ice.data.level, k);
  }
}
async function strollAfter(run, ctx, S, look, side, st) {
  if (st.ice && st.ice.ice && !st.ice.ice.dead && chill(ctx) < 2) drips(run, st.ice.ice, 2);
  if (await run.settle(1500)) {
    await cardPass(run, { sprite: S.ion, name: "ion", side, look, speed: 46, cycle: 560, dress: (el) => dressVillager(run, el, look, ctx, S.ionSnow) });
  }
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx);
  run.pass = (run.pass || 0) + 1;
  const side = run.pass % 2 ? 1 : -1, st = run.bb || (run.bb = {});
  // the window's decorations, made once: the ice (all parts) and the warm-up (afterglow)
  if (!st.made) {
    st.made = true;
    if (!(await run.settle(1500))) return;
    const lvl = iceLevel(ctx);
    if (lvl > 0) st.ice = iceOn(run, lvl);
    if (ctx.part === "after") {
      const cards = DECOR.forDecor(run.owner), sun = chill(ctx) < 0;
      const cc = cards.length >= 2 ? pickCard(cards, (sun ? S.sunbathe.w : S.sit.w) + 60, { own: ownCard(run), tall: 50 }) : null;
      if (cc) st.tea = teaSpot(run, cc, 0.6, sun);
      if (!(await run.sleep(1200))) return;
    }
  }
  const scene = sceneFor(ctx, run.pass);
  if (scene === "groom") return groomBeat(run, ctx, S, st);
  if (scene === "basil") return basilNight(run, S, st);
  if (scene === "tea") return tea(run, ctx, S, st);
  if (scene === "stroll") return strollAfter(run, ctx, S, look, side, st);
  if (!(await run.settle(1500))) return;
  if (scene === "check") return checkIce(run, ctx, S, look, side, st);
  if (scene === "dive") return dive(run, ctx, S, look, side);
  if (scene === "race") return race(run, ctx, S, look, side);
  if (scene === "call") return call(run, ctx, S, look, side, st);
  if (scene === "wish") return wish(run, ctx, S, look, side);
  return trot(run, ctx, S, look, side);
}

defineSeason({
  id: "boboteaza-ro",
  name: "Boboteaza",
  since: "0.1.0",
  version: 2,
  aka: ["Botezul Domnului"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["romania"],
  date: DATE.fixed(1, 6, 1, 7),
  region: "nationwide",
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" }, // by day: the small hours of the 6th are the girl's
    caps: true,
    actor: { name: "the swimmers", select: '[data-sf-actor="swimmer"]' },
  },
  internals: {
    ART, BB_PAL, VILLAGER, VF, ION, IOANA, CHILD, CF, DOOR, BED, DREAM, SWIMMER, SWIMMER_HAT, SWF, SWIM, SWIM_FR, SWIM_WET, WAVES, SPLASH, CROSS, CROSS_WRAP, BLANKET, HORSE, GROOM_HORSE, ICICLES, BASIL, SIT,
    chill, sceneFor, SCENES, iceLevel, iceTop, ribbonsAt, icicleRow, climbCard, recolour, sprites,
  },
});
} // end of the show's own code
}

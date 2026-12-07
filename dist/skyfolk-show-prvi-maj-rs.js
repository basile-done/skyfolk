// Skyfolk 0.2.8, show file "prvi-maj-rs": built from src/seasons/prvi-maj-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.8";
export const id = "prvi-maj-rs";
export const helpers = ["route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, SEASONS, cardLeg, castPass, defineSeason, dots, evening, firstBox, fr, frameEl, frameHtml, glowHtml, grid, groupPass, lazyArt, legDir, legOnCard, line, onLeg, out, platforms, px, rise, route, setFrame, shadesOn, shown, snowTop, stamp, sway, wetOf, windOf } = K;
{ // the show's own code
// prvi-maj-rs: Prvi maj, the May Day outing (Serbia, 1–2 May; lead-up 30 April: friends carry a tent onto a card and pitch it to hold their spot, at dusk they crawl in; 1 May: at first light the grill master crawls out, lights the grill and wakes the camp, then skewers on the coals, a checked blanket with a basket, a flask and two cups, everyone sitting down, by the embers at dusk; 2 May: a slower second day, and at dusk the grill goes out, the blanket is rolled, the tent comes down and they walk home)
//
// The uranak, the May Day "early rising": on 1 and 2 May (both days off)
// families and friends go out to the woods, lakes and hills; many come the
// evening before and sleep in tents to hold a good spot; the grills are lit
// from early morning. The outing only: nothing of the day's politics (no
// flags, banners, slogans or marches), no lettering anywhere, the drinks as
// plain vessels and nobody drunk, no whole animal on a spit. Three original
// characters in today's clothes tell it: the grill master (navy cap, white
// T-shirt, dark apron), a friend (teal hoodie, ponytail) and, by chance, a
// kid (yellow cap). The story, by part (plan() decides, the unit tests pin
// it down):
//   lead  (30 Apr)  pitch: he carries the rolled tent, she a sleeping bag;
//                   on the camp card he lays it down and pegs it, the dome
//                   goes up, the bag goes in; by day they sit by it and
//                   leave, at dusk and night they crawl in (a soft glow
//                   inside, at night a Z now and then). Later sequences:
//                   other campers (strangers) pass by and he comes out to
//                   re-peg.
//   day   (1 May)   wake: at dawn (or in the small hours, and now and then
//                   in the morning) he crawls out, stretches, fans the cold
//                   grill alight and wakes the camp. Feast (by day): skewers
//                   on the coals, he turns them; she shakes the blanket out
//                   (a basket, a plain flask, two tin cups), they sit, he
//                   brings a plate, she raises her cup once. Dusk: by the
//                   embers, then into the tent. Night: the quiet camp; he
//                   comes out to warm his hands at the embers.
//   day   (2 May)   slower: she comes out first, he relights the grill; the
//                   feast again at an easier pace; at dusk they put the grill
//                   out, roll the blanket and strike the tent, then walk home
//                   with their rolls (later at dusk and in the evening).
// Weather: rain is the punchline: the blanket stays folded, the friend and
// the kid watch from the tent doorway, he grills on under his umbrella (the
// lid on between turns, steam instead of smoke) and carries the plate to the
// tent. A storm: the grill's lid stays on, the tent shakes, he dashes out
// to check it and back. Snow: nobody sits, they warm their hands at the
// grill. Wind: the smoke drifts, the tent leans. Fog: the grill glows all
// day. Smoke and embers are steady: wisps rise and fade slowly, at most four
// at a time, and the glows only breathe. Nobody sits in the rain. The ice
// slip comes only on the eve (one per sequence); it is off on both main
// days, so a slip never follows a cup.

// ---- art: palette (on top of the shared PAL)
const PM_PAL = {
  ...PAL,
  O: "#e8742a", // the tent's fly (orange)
  P: "#f59a52", // the fly's light side
  R: "#a84e17", // the fly's seams and zip (dark orange)
  W: "#c25d1e", // the fly wet
  T: "#2a9d8f", // the friend's hoodie (teal)
  D: "#3d5a80", // denim, cap, the blanket's checks
  c: "#4a4a4a", // charcoal: the grill
  m: "#9aa3ab", // metal: grate, tongs, cups, pegs, skewers
  E: "#ff9a3c", // ember
  M: "#8a4b2a", // meat on the skewers
  z: "#c9c9c9", // smoke
  Z: "#e6eef2", // steam, drips
  q: "#b9dce6", // glass
  V: "#6b7d3a", // a passing camper's jacket (olive)
  H: "#b98a55", // her hair (light brown)
  G: "#7d8590", // the other camper's jacket (grey)
};
const B14 = ".".repeat(14), B10 = ".".repeat(10);
const rows = (w, n) => Array(n).fill(".".repeat(w));

// ---- the grill master, 14 × 20, facing right. Frames: 0–3 walk, 4 jump,
// 5 slip, 6 tongs up (turning the skewers), 7 fan out, 8 fan in (a paper
// plate), 9 stretch (just woken, calling the others), 10 sit, 11 kneel.
const G_HEAD = ["....DDDDD.....", "....DDDDDDDD..", "...assssks....", "....ssssss....", "....ssssss....", ".....ssss....."];
const G_BODY = ["....nkkkkn....", "...nnkkkknn...", "..snnkkkknns..", "..s.wkkkkw.s..", "....kkkkkk....", "....kkkkkk...."];
const G_LEGS = {
  stand: ["....DkkkkD....", "....DD..DD....", "....DD..DD....", "....DD..DD....", "....DD..DD....", "....DD..DD....", "....aa..aa....", "...aaa..aaa..."],
  stride: ["....DkkkkD....", "....DDDDDD....", "...DD....DD...", "...DD....DD...", "..DD......DD..", "..DD......DD..", "..aa......aa..", ".aaa......aaa."],
};
const G_STAND = [...G_HEAD, ...G_BODY, ...G_LEGS.stand];
const G_WALK = [...G_HEAD, ...G_BODY, ...G_LEGS.stride];
const GRILLER = [
  G_STAND, G_WALK, G_STAND, G_WALK,
  ["....DDDDD.....", "....DDDDDDDD..", ".s.assssks..s.", ".n..ssssss..n.", ".n..ssssss..n.", ".nn..ssss..nn.", "..nnnkkkknnn..", "....nkkkkn....", "....nkkkkn....", "....wkkkkw....", "....kkkkkk....", "....kkkkkk....",
    "....DkkkkD....", "...DD....DD...", "..DD......DD..", "..aa......aa..", B14, B14, B14, B14],
  [...G_HEAD, "....nkkkkn....", "snnnnkkkknnnns", "....nkkkkn....", "....wkkkkw....", "....kkkkkk....", "....kkkkkk....",
    "....DkkkkD....", "...DD....DD...", "..DD......DD..", ".DD........DD.", ".DD........DD.", "aa..........aa", "a............a", B14],
  fr(G_STAND, { 2: "...assssks..m.", 3: "....ssssss..m.", 4: "....ssssss.m..", 5: ".....ssss..m..", 6: "....nkkkknns..", 7: "..snnkkkkn....", 8: "..s.nkkkkn...." }),
  fr(G_STAND, { 6: "....nkkkkn.nnn", 7: "...nnkkkknsnnn", 8: "..snnkkkkn.nnn", 9: "..s.wkkkkw...." }),
  fr(G_STAND, { 7: "...nnkkkknn...", 8: "..snnkkkkns...", 9: "..s.wkkkkwnnn.", 10: "....kkkkkknnn.", 11: "....kkkkkknnn." }),
  ["..s.DDDDD...s.", "..n.DDDDDDDDn.", "..nassssks..n.", "..n.ssssss..n.", "..nnssssks.nn.", "...n.ssss.n...", "....nkkkkn....", "....nkkkkn....", "....nkkkkn....", "....wkkkkw....", "....kkkkkk....", "....kkkkkk....", ...G_LEGS.stand],
  [...rows(14, 6), ...G_HEAD, "....nkkkkn....", "...nnkkkknn...", "..snnkkkknns..", "....wkkkkw....", "....kkkkkkDDa.", "....DDDDDDDDaa", "....DDDDDDDDaa", "....DDDDDDDDaa"].slice(0, 20),
  [...rows(14, 3), ...G_HEAD, "....nkkkkn....", "...nnkkkknn...", "...nnkkkkns...", "....wkkkkw.s..", "....kkkkkk....", "....DkkkkDD...", "....DD...DD...", "...aDDDDDDD...", "..aaaDDDDaa...", B14, B14].slice(0, 20),
];
// ---- the friend, 14 × 20: a dark ponytail, teal hoodie with a pocket line,
// jeans, white sneakers. Frames: 0–3 walk, 4 jump, 5 slip, 6 carry (arms
// forward), 7 shake out (arms flung forward and down), 8 sit, 9 sit with a
// tin cup raised, 10 warm hands (palms forward, a little crouched).
const F_HEAD = [".....aaaa.....", "....aaaaaa....", "...aaasssss...", "..aa.ssssks...", "..a..ssssss...", "......ssss...."];
const F_BODY = [".....TTTT.....", "....TTTTTT....", "...TTTTTTTT...", "...TTkkkkTT...", "...sTTTTTTs...", "....TTTTTT...."];
const F_LEGS = {
  stand: ["....DDDDDD....", "....DD..DD....", "....DD..DD....", "....DD..DD....", "....DD..DD....", "....DD..DD....", "....nn..nn....", "...nnn..nnn..."],
  stride: ["....DDDDDD....", "....DD..DD....", "...DD....DD...", "...DD....DD...", "..DD......DD..", "..DD......DD..", "..nn......nn..", ".nnn......nnn."],
};
const F_STAND = [...F_HEAD, ...F_BODY, ...F_LEGS.stand];
const F_SIT = [...rows(14, 6), ...F_HEAD, ".....TTTT.....", "....TTTTTT....", "...TTkkkkTT...", "...sTTTTTTs...", "....DDDDDDDD..", "....DDDDDDDDDn", ".....DDDDDDDnn", B14];
const FRIEND = [
  F_STAND, [...F_HEAD, ...F_BODY, ...F_LEGS.stride], F_STAND, [...F_HEAD, ...F_BODY, ...F_LEGS.stride],
  [".....aaaa.....", "....aaaaaa....", "...aaasssss...", ".saa.ssssks.s.", ".Ta..ssssss.T.", ".T....ssss..T.", ".TT..TTTT..TT.", "..TTTTTTTTTT..", "....TTTTTT....", "....TkkkkT....", "....TTTTTT....",
    "....DDDDDD....", "...DD....DD...", "..DD......DD..", "..nn......nn..", B14, B14, B14, B14, B14],
  [...F_HEAD, ".....TTTT.....", "sTTTTTTTTTTTTs", "....TTTTTT....", "....TkkkkT....", "....TTTTTT....", "....TTTTTT....",
    "....DDDDDD....", "...DD....DD...", "..DD......DD..", ".DD........DD.", ".DD........DD.", "nn..........nn", "n............n", B14],
  fr(F_STAND, { 8: "...TTTTTTTTTs.", 9: "...TTkkkkTTTs.", 10: "....TTTTTT...." }),
  fr(F_STAND, { 9: "...TTkkkkTTT..", 10: "....TTTTTT.TT.", 11: "....TTTTTT..ss" }),
  F_SIT,
  fr(F_SIT, { 9: "..aa.ssssksmm.", 10: "..a..ssssssmm.", 11: "......ssss.s..", 12: ".....TTTT.T...", 13: "....TTTTTTT...", 15: "...sTTTTTT...." }),
  [B14, ...F_HEAD, ".....TTTT.....", "....TTTTTT....", "...TTTTTTTTss.", "...TTkkkkTTss.", "....TTTTTT....",
    "....DDDDDD....", "...DD...DD....", "...DD....DD...", "...DD....DD...", "...DD....DD...", "...DD....DD...", "...nn....nn...", "..nnn....nnn.."].slice(0, 20),
];
// Other campers passing on the eve: her frames in other colours (an olive
// jacket and light hair; a grey jacket, dark hair and brown trousers).
const recolour = (frames, map) => frames.map((f) => f.map((r) => r.replace(/./g, (ch) => map[ch] || ch)));
const CAMPER = recolour(FRIEND, { T: "V", a: "H" }), CAMPER2 = recolour(FRIEND, { T: "G", a: "k", D: "b" });
// ---- the kid, 10 × 14: a yellow cap with a red stripe, green T-shirt, dark
// shorts, white socks. Frames: 0–3 walk, 4 jump, 5 slip, 6 sit, 7 hop (arms up).
const K_HEAD = ["...yyyy...", "..rrrrrr..", "..yyyyyyyy", "..asssks..", "...sssss..", "....sss..."];
const K_BODY = ["...eeeee..", "..eeeeeee.", "..seeeees.", "...kkkkk.."];
const K_UP = [...K_HEAD.slice(0, 3), ".sasssks.s", ".e.sssss.e", ".e..sss..e", ".eeeeeeee.", "...eeeee..", "...eeeee..", "...kkkkk.."];
const K_LEGS = { stand: ["...ss.ss..", "...ss.ss..", "...nn.nn..", "..kkk.kkk."], stride: ["..ss...ss.", "..ss...ss.", "..nn...nn.", ".kkk...kkk"] };
const KID = [
  [...K_HEAD, ...K_BODY, ...K_LEGS.stand], [...K_HEAD, ...K_BODY, ...K_LEGS.stride], [...K_HEAD, ...K_BODY, ...K_LEGS.stand], [...K_HEAD, ...K_BODY, ...K_LEGS.stride],
  [...K_UP, "..ss...ss.", "..kk...kk.", B10, B10],
  [...K_HEAD, "...eeeee..", "seeeeeeees", "...eeeee..", "...kkkkk..", "..ss...ss.", ".ss.....ss", "kk......kk", B10],
  [...rows(10, 4), ...K_HEAD, "...eeeee..", "..seeeees.", "...kkkkss.", "...kkkknnk"],
  [...K_UP, ...K_LEGS.stand],
];
const FR = {
  jump: 4, tongs: 6, fanA: 7, fanB: 8, stretch: 9, gSit: 10, kneel: 11,
  carry: 6, shake: 7, fSit: 8, cup: 9, warm: 10,
  kSit: 6, hop: 7,
};
// Overlays on the outlined grid (ring: false): snow on the head, dark glasses
// across the eye row (the row with an eye pixel "k" right after the face).
const snowOf = (frames) => snowTop(frames, { rel: true, maxRow: 2 });
const shadesOf = (frames) => shadesOn(frames, (f) => {
  const y = f.findIndex((r) => /s{3}k/.test(r) && !/[nTe]/.test(r.slice(0, r.indexOf("k"))));
  if (y < 0) return null;
  const x = f[y].search(/s{3}k/) + 3;
  return [y, x - 2, x + 1];
});

// ---- props (worn): the rolled tent, a sleeping bag, the blanket rolled, a
// plate with two skewers.
const TENT_ROLL = [".OOkOOOOOOkOO.", "OOOkOOOOOOkOOO", "OPPkPPPPPPkPPO", ".OOkOOOOOOkOO."];
const BEDROLL = [".DDkDDkDD.", "DDDkDDkDDD", "DgDkDgkDgD", ".DDkDDkDD."];
const BLANKET_ROLL = [".DnDnDnDn.", "DnDnDnDnDn", "nDnDnDnDnD", ".nDnDnDnD."];
const PLATE = [".MM.MM..", "mMMmMMmm", "nnnnnnnn"];

// ---- the tent, 30 × 18: a low orange dome with a door seam and zip, a dark
// groundsheet, two metal pegs. Frames: 0 the bag on the ground, 1 half up
// (the poles crossed, the fly sagging), 2 pitched, door closed, 3 door open,
// 4 wet, 5 snow, 6 wind (the fly bellied to the right), 7 wet, door open,
// her face in the doorway (the ponytail), 8 wet, door open, nobody in it,
// 9 wet, her face and the kid's (the yellow cap) in the doorway.
const DOME = [
  B14 + "................", B14 + "................", B14 + "................",
  "...........OOOOOOOO...........", "........OOPPPPPPPPOO..........", "......OOPPOOOOOOOOOOOO........",
  ".....OOPOOOOOOOOOOOOOOOO......", "....OOPOOOOOOOOOOOOOOOOOO.....", "...OOPOOOOOOOOOOOOOOOOOOOO....",
  "...OPOOOOOOOOOOOOOOOOOOOOOOO..", "..OOPOOOOOOOOOOOOOOOOOOOOOOO..", "..OPOOOOOOOOOOOOOOOOOOOOOOOOO.",
  ".OOPOOOOOOOOOOOOOOOOOOOOOOOOO.", ".OPOOOOOOOOOOOOOOOOOOOOOOOOOO.", "OOPOOOOOOOOOOOOOOOOOOOOOOOOOOO",
  "OPOOOOOOOOOOOOOOOOOOOOOOOOOOOO", "OOOOOOOOOOOOOOOOOOOOOOOOOOOOOO", "mkkkkkkkkkkkkkkkkkkkkkkkkkkkkm",
];
// The door: an arch from row 8 to row 16, columns 12–17.
const DOOR = [[14, 8], [15, 8], [13, 9], [16, 9], [12, 10], [17, 10], ...[11, 12, 13, 14, 15, 16].flatMap((y) => [[12, y], [17, y]])];
const doorClosed = (g, s = "R") => dots(g, [...DOOR.map(([x, y]) => [x, y, s]), ...[9, 10, 11, 12, 13, 14, 15, 16].map((y) => [14, y, s])]);
const doorOpen = (g, s = "R") => dots(doorClosed(g, s), [[14, 9, "k"], [15, 9, "k"], ...[10, 11, 12, 13, 14, 15, 16].flatMap((y) => [13, 14, 15, 16].map((x) => [x, y, "k"]))]);
const wet = (g) => g.map((r) => r.replace(/[OP]/g, "W"));
const TENT_UP = doorClosed(DOME);
// the wet tent's door open, widened to columns 12–17 so that faces read
const WET_OPEN = dots(wet(doorOpen(DOME, "R")), [10, 11, 12, 13, 14, 15, 16].flatMap((y) => [[12, y, "k"], [17, y, "k"]]));
const TENT_BAG = stamp(rows(30, 18), TENT_ROLL, 8, 13);
const TENT_HALF = dots(stamp(rows(30, 18), [
  "..........OOOOOOOOOO..........", ".......OOOOOOOOOOOOOOOO.......", ".....OOOOOOOOOOOOOOOOOOOO.....", "...OOOOOOOOOOOOOOOOOOOOOOOO...",
  ".OOOOOOOOOOOOOOOOOOOOOOOOOOOO.", "OOOOOOOOOOOOOOOOOOOOOOOOOOOOOO", "OOOOOOOOOOOOOOOOOOOOOOOOOOOOOO", "OOOOOOOOOOOOOOOOOOOOOOOOOOOOOO", "mkkkkkkkkkkkkkkkkkkkkkkkkkkkkm",
], 0, 9), [...Array(26)].flatMap((_, i) => [[i + 2, Math.round(3 + 5 * ((i - 12.5) / 12.5) ** 2), "k"]]).concat([9, 10, 11].flatMap((y) => [[2, y, "k"], [27, y, "k"]]), [[1, 12, "k"], [28, 12, "k"]]));
const TENT = [
  TENT_BAG,
  TENT_HALF,
  TENT_UP,
  doorOpen(DOME),
  dots(wet(doorClosed(DOME, "R")), [[5, 17, "Z"], [15, 17, "Z"], [24, 17, "Z"]]),
  fr(TENT_UP, { 3: "...........nnnnnnnn...........", 4: "........nnnnnnnnnnnn..........", 5: "......nnPPOOOOOOOOnnnn........", 6: ".....nOPOOOOOOOOOOOOOOnn......" }),
  fr(TENT_UP, { 3: ".............OOOOOOOO.........", 4: "..........OOPPPPPPPPOO........", 5: "........OOPPOOOOOOOOOOOO......", 6: "......OOPOOOOOOOOOOOOOOOO.....", 7: ".....OOPOOOOOOOOOOOOOOOOOO....", 8: "....OOPOOOOOOOORROOOOOOOOOO..." }),
  stamp(WET_OPEN, ["kaaaak", "kaaaaa", "kskska", "kssssa", "kTTTTk", "TTTTTT"], 12, 10),
  WET_OPEN,
  stamp(WET_OPEN, ["aaa...", "sksyyy", "sssyyy", "TTTsks", "TTTsss", "TTTeee", "TTTeee"], 12, 10),
];
const TF = { bag: 0, half: 1, closed: 2, open: 3, wet: 4, snow: 5, wind: 6, faces: 7, wetOpen: 8, faces2: 9 };

// ---- the grill, 16 × 14: a charcoal box grill on splayed legs with a
// metal grate and a small wooden side shelf. Frames: 0 cold (grey coals),
// 1 lit (ember pixels), 2 skewers on, 3 the skewers turned, 4 the lid on,
// 5 embers only, 6 lit with snow on its edges.
const GRILL0 = [
  "................", "................", "................", "................", "................", "................",
  ".mmmmmmmmmmmm...", ".cwwwwwwwwwwc...", ".ccccccccccccllI", "..cccccccccc..k.", "...cccccccc...k.", "....c....c......", "...c......c.....", "..c........c....",
].map((r) => r.replace("I", "l"));
const LIT = { 7: ".cwEwkEwwEkwEc.." };
const SKEWERS = [".mMmMmMmMmMmMm..", ".MmMmMmMmMmMmMm."];
const GRILL = [
  GRILL0,
  fr(GRILL0, LIT),
  fr(GRILL0, { ...LIT, 5: SKEWERS[0] }),
  fr(GRILL0, { ...LIT, 5: SKEWERS[1] }),
  fr(GRILL0, { 2: "......kk........", 3: "....cccccc......", 4: "..cccccccccc....", 5: ".cccccccccccc...", 6: ".cccccccccccc..." }),
  fr(GRILL0, { 7: ".ckwEkkwkEkwkc.." }),
  fr(GRILL0, { ...LIT, 6: "nmmmmmmmmmmmmn..", 8: ".ccccccccccccnnn", 11: "....n....n......" }),
];
const GF = { cold: 0, lit: 1, skewers: 2, turn: 3, lid: 4, embers: 5, snow: 6 };

// ---- the blanket, 28 × 10: blue and white checks (never red). Frames:
// 0 spread, 1 rolled at its left end, 2 spread with a wicker basket, a
// plain glass flask with a cap and two tin cups, 3 spread with snow (nothing
// on it), 4 folded wet with the basket on it.
const CHECKS = ["DnDnDnDnDnDnDnDnDnDnDnDnDnDn", "nDnDnDnDnDnDnDnDnDnDnDnDnDnD"];
const BL0 = [...rows(28, 8), ...CHECKS];
const BASKET = ["..bbbb..", ".b....b.", "llllllll", "lblblblb", "blblblbl", "llllllll"];
const FLASK = [".k.", ".q.", "qqq", "qnq", "qqq", "qqq", ".q."];
const BLANKET = [
  BL0,
  stamp(rows(28, 10), BLANKET_ROLL, 0, 6),
  stamp(stamp(dots(BL0, [[19, 7, "m"], [20, 7, "m"], [19, 6, "m"], [20, 6, "m"], [23, 7, "m"], [24, 7, "m"], [23, 6, "m"], [24, 6, "m"]]), BASKET, 3, 2), FLASK, 13, 1),
  fr(BL0, { 8: "nnnnnnnnnnnnnnnnnnnnnnnnnnnn" }),
  stamp(stamp(rows(28, 10), ["DDDDDDDDDD", "DnDnDnDnDk", "DDDDDDDDDk", "kkkkkkkkkk"], 9, 6), BASKET, 10, 0),
];
const BF = { spread: 0, rolled: 1, laid: 2, snow: 3, wet: 4 };

// ---- small things: a smoke wisp (and steam in the rain), an ember, a Z.
const SMOKE = [[".zz.", "zzzz", "zmmz", ".mm."], [".ZZ.", "ZZZZ", "ZmmZ", ".mm."]];
const EMBER = ["Ey", "EE"];
const ZED = ["kkkk", "..k.", ".k..", "kkkk"];

const ART = {
  griller: { frames: GRILLER, pal: PM_PAL },
  grillerSnow: { frames: snowOf(GRILLER), ring: false, pal: PM_PAL },
  grillerShades: { frames: shadesOf(GRILLER), ring: false, pal: PM_PAL },
  friend: { frames: FRIEND, pal: PM_PAL },
  friendSnow: { frames: snowOf(FRIEND), ring: false, pal: PM_PAL },
  friendShades: { frames: shadesOf(FRIEND), ring: false, pal: PM_PAL },
  camper: { frames: CAMPER, pal: PM_PAL },
  camper2: { frames: CAMPER2, pal: PM_PAL },
  kid: { frames: KID, pal: PM_PAL },
  kidSnow: { frames: snowOf(KID), ring: false, pal: PM_PAL },
  kidShades: { frames: shadesOf(KID), ring: false, pal: PM_PAL },
  tentRoll: { frames: [TENT_ROLL], pal: PM_PAL },
  bedroll: { frames: [BEDROLL], pal: PM_PAL },
  blanketRoll: { frames: [BLANKET_ROLL], pal: PM_PAL },
  plate: { frames: [PLATE], pal: PM_PAL },
  tent: { frames: TENT, pal: PM_PAL },
  grill: { frames: GRILL, pal: PM_PAL },
  blanket: { frames: BLANKET, pal: PM_PAL },
  smoke: { frames: SMOKE, ring: false, pal: PM_PAL },
  ember: { frames: [EMBER], ring: false, pal: PM_PAL },
  zedDark: { frames: [ZED], ring: false, pal: PM_PAL },
  zedLight: { frames: [ZED.map((r) => r.replace(/k/g, "n"))], pal: PM_PAL }, // outlined: it reads on a white card too
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The shared looks, but never the ice slip on the two main days.
const lookOf = (ctx) => ({ ...LOOKS.of(ctx), ...(ctx.part === "day" ? { slip: false } : {}) });
const wetOf = (ctx) => ctx.family === "rain" || ctx.family === "storm";
// Nobody sits in rain, snow, a freeze or a storm (in the rain they stand
// under their umbrellas or watch from the tent's doorway).
const noSit = (ctx) => ctx.family === "rain" || ctx.family === "snow" || ctx.family === "storm" || ctx.band === "freezing";
// The tent's frame for its state (none, bag, half, closed, open, faces: her
// face in the doorway, faces2: hers and the kid's): snow > storm > rain >
// wind > the door. Faces show only in the rain; an open door is empty.
function tentFrame(ctx, state) {
  if (state === "bag" || state === "half") return TF[state];
  const w = windOf(ctx), faces = state === "faces" || state === "faces2", open = faces || state === "open";
  if (ctx.family === "snow") return TF.snow;
  if (w === 3) return TF.wind;
  if (w === 0) return faces ? TF[state] : open ? TF.wetOpen : TF.wet;
  if (w === 2) return TF.wind;
  return open ? TF.open : TF.closed;
}
// The grill's frame for its state (cold, lit, skewers, turn, embers): a storm
// keeps the lid on; in the rain the lid comes off only to turn the skewers;
// snow lies on its edges while it burns; else the state.
function grillFrame(ctx, state) {
  if (ctx.family === "storm") return GF.lid;
  if (ctx.family === "rain") return state === "turn" ? GF.skewers : GF.lid;
  if (ctx.family === "snow" && state !== "cold") return GF.snow;
  return GF[state] != null ? GF[state] : GF.cold;
}
// The blanket's frame for its state (rolled, spread, laid): folded wet in
// the rain (whatever its state); else rolled stays rolled; snow over it in snow.
function blanketFrame(ctx, state) {
  if (wetOf(ctx)) return BF.wet;
  if (state === "rolled") return BF.rolled;
  if (ctx.family === "snow") return BF.snow;
  return BF[state] != null ? BF[state] : BF.spread;
}
const lit = (state) => state === "lit" || state === "skewers" || state === "turn" || state === "embers";
// The smoke above the grill: none from cold coals or under a storm's lid;
// steam (frame 1, straight up) in the rain; thinner from the embers; it
// drifts with the wind, rises slower in the heat and is fainter in fog.
function smokeOf(ctx, state) {
  const w = windOf(ctx);
  const on = lit(state) && ctx.family !== "storm";
  return { on, sprite: w === 0 ? 1 : 0, every: state === "embers" ? 1100 : 750, drift: [0, 4, 14, 0][w], ms: ctx.band === "hot" ? 3600 : 3000, op: ctx.family === "fog" ? 0.5 : 0.85, max: 4 };
}
// The grill glows at dusk, at night and in fog while it burns (never in a storm).
const grillGlow = (ctx, state) => lit(state) && ctx.family !== "storm" && (ctx.phase === "dusk" || ctx.phase === "night" || ctx.family === "fog");
// The tent glows softly from inside while someone is in it, at dusk, at night and in fog.
const tentGlow = (ctx, inside) => inside > 0 && (ctx.phase === "dusk" || ctx.phase === "night" || ctx.family === "fog");
// How long they sit: a cold sit is short, a warm one longer, the second day longer still.
const sitMs = (ctx, slow) => (ctx.band === "cold" ? 3000 : ctx.band === "warm" || ctx.band === "hot" ? 5000 : 3000) + (slow ? 3000 : 0);

// One sequence. s: { step (the sequence in the window), pitched (the tent is
// up), packed (the camp is gone), feasts (feasts so far), r, r2 (chances) } → {
//   scene: pitch | neighbours | wake | feast | embers | quiet | slow | pack |
//          home | check,
//   who: the people, tent / grill / blanket: their state at the start (null:
//   not there), inside: how many sleep in the tent when a window opens there,
//   speed, sitMs, sit (sitting allowed), fan (the grill is fanned alight
//   first), cup (she raises her cup), goIn (they end in the tent), quick
//   (a storm: each step half as long), crowd (other campers pass after) }
function plan(ctx, s = {}) {
  if (!s || typeof s !== "object") s = {};
  const r = s.r != null ? +s.r : 0.5, r2 = s.r2 != null ? +s.r2 : 0.5, step = s.step || 0;
  const fam = ctx.family, wild = fam === "exceptional", storm = fam === "storm", ph = ctx.phase;
  const night = ph === "night", small = night && ctx.rising === true, evening = night && !small, dark = night || ph === "dusk";
  const kid = r < 0.5, slow = ctx.part === "day" && ctx.dayIndex >= 1;
  const P = { scene: "check", who: ["griller"], tent: "closed", grill: null, blanket: null, inside: 0, speed: slow ? 55 : 70, sitMs: sitMs(ctx, slow), sit: !noSit(ctx), fan: false, cup: false, goIn: false, quick: storm, crowd: false };
  const people = (...k) => [...k, ...(kid ? ["kid"] : [])];
  if (ctx.part !== "day") {
    if (wild || (storm && s.pitched)) return Object.assign(P, { goIn: true });
    if (!s.pitched) return Object.assign(P, { scene: "pitch", who: people("griller", "friend"), tent: "none", goIn: dark, sitMs: 3000 });
    return Object.assign(P, { scene: "neighbours", who: ["griller", "camper", ...(kid ? ["camper2"] : [])], goIn: dark, inside: dark ? 2 : 0 });
  }
  if (slow && (s.packed || evening)) return Object.assign(P, { scene: "home", who: people("griller", "friend"), tent: null, inside: 0 });
  P.grill = "embers";
  P.blanket = slow ? "laid" : null;
  if (slow && ph === "dusk") return Object.assign(P, { scene: "pack", who: people("griller", "friend"), grill: storm ? "cold" : wild ? "embers" : "skewers", blanket: "laid", quick: storm || wild });
  if (wild || storm) return Object.assign(P, { goIn: true, grill: storm ? "cold" : "embers", inside: dark ? 1 : 0 });
  if (step === 0 && (ph === "dawn" || small || (!slow && ph === "morning" && r2 < 1 / 3))) {
    const who = slow ? people("friend", "griller") : people("griller", "friend");
    return Object.assign(P, { scene: slow ? "slow" : "wake", who, grill: "cold", inside: who.length });
  }
  if (ph === "dusk") return Object.assign(P, { scene: "embers", who: people("griller", "friend"), blanket: "laid", cup: true, goIn: true });
  if (night) return Object.assign(P, { scene: "quiet", blanket: slow ? "laid" : "rolled", inside: 3 });
  return Object.assign(P, {
    scene: "feast", who: people("griller", "friend"), grill: slow ? "lit" : "skewers", fan: slow,
    blanket: slow || (s.feasts || 0) >= 2 ? "laid" : "rolled", cup: true, crowd: slow && r2 < 1 / 3,
  });
}

// ---- the camp on the cards
// The camp card is the widest platform (at least TENT_MIN wide): the tent
// on it; the grill and the blanket beside it when the card is wide enough,
// else on the nearest cards. Kept by card element for the window.
const TENT_W = 64, TENT_H = 56, TENT_Y = 16, GRILL_W = 40, GRILL_H = 60, BLANKET_W = 60, BLANKET_H = 24;
const TENT_MIN = 90, GRILL_MIN = 70, BLANKET_MIN = 90, PAD = 26;
function layout(st, cards) {
  const L0 = st.lay, has = (el) => !el || cards.some((c) => c.el === el);
  if (L0 && L0.tent && has(L0.tent) && has(L0.grill) && has(L0.blanket)) return L0;
  const ok = cards.filter((c) => c.top < innerHeight * 0.85);
  const tent = ok.filter((c) => c.width >= TENT_MIN).sort((a, b) => b.width - a.width || a.top - b.top)[0];
  const L = { tent: null, grill: null, blanket: null, at: { tent: 0.5, grill: 0.5, blanket: 0.5 } };
  if (!tent) return (st.lay = L);
  const mid = (c) => [c.left + c.width / 2, c.top];
  const dist = (c) => { const [x, y] = mid(c), [x0, y0] = mid(tent); return Math.hypot(x - x0, (y - y0) * 1.5); };
  const near = (w, not) => ok.filter((c) => c.width >= w && !not.includes(c.el)).sort((a, b) => dist(a) - dist(b))[0] || null;
  L.tent = tent.el;
  if (tent.width >= 330) return (st.lay = Object.assign(L, { grill: tent.el, blanket: tent.el, at: { tent: 0.18, blanket: 0.52, grill: 0.84 } }));
  if (tent.width >= 230) {
    Object.assign(L, { grill: tent.el, at: { tent: 0.28, grill: 0.76, blanket: 0.5 } });
    const b = near(BLANKET_MIN, [tent.el]);
    if (b) L.blanket = b.el;
    return (st.lay = L);
  }
  const g = near(GRILL_MIN, [tent.el]);
  if (g) {
    L.grill = g.el;
    if (g.width >= 170) Object.assign(L, { blanket: g.el, at: { tent: 0.5, grill: 0.24, blanket: 0.68 } });
    else { const b = near(BLANKET_MIN, [tent.el, g.el]); if (b) L.blanket = b.el; }
  }
  return (st.lay = L);
}
// One part of the camp as a decoration on its card (centre-top, at its place).
function campDecor(run, st, kind, o) {
  return run.decorate({
    id: o.id, zone: "centre-top", w: o.w, h: o.h, inset: 6, sink: 2, at: 0.5,
    data: o.data,
    pick: (cards, d) => {
      const L = layout(st, cards), c = L[kind] && cards.find((k) => k.el === L[kind]);
      d.at = L.at[kind];
      return c ? [c] : [];
    },
    draw: o.draw,
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
}
// A breathing glow (a lantern's: 0.35 to 0.6 over 3 s each way), faded in
// over 1.2 s when it has just come on; behind the picture, or over it (top).
function glowIn(box, size, x, y, fresh, top = false) {
  box.el.insertAdjacentHTML(top ? "beforeend" : "afterbegin", `<div class="gw" style="position:absolute;inset:0">${glowHtml(size, x, y)}</div>`);
  const gw = top ? box.el.lastChild : box.el.firstChild;
  gw.firstChild.animate([{ opacity: 0.35 }, { opacity: 0.6 }], { duration: 3000, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
  if (fresh) gw.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1200, easing: "ease-out" });
}
function tentDecor(run, st, S, state) {
  return campDecor(run, st, "tent", {
    id: "prvi-maj-tent", w: TENT_W, h: TENT_H, data: { state, inside: 0 },
    draw: (box) => {
      const ctx = box.ctx || {}, dt = box.data;
      box.el.innerHTML = "";
      if (dt.state === "none") return;
      const pitched = dt.state !== "bag" && dt.state !== "half";
      box.el.innerHTML = `<div class="rig" style="position:absolute;left:0;top:${TENT_Y}px;width:${TENT_W}px;height:${TENT_H - TENT_Y}px;transform-origin:50% 100%">${frameHtml(S.tent, tentFrame(ctx, dt.state), 0, 0, { cls: "pic" })}</div>`;
      // a soft halo around the dome and a light over the door (through the fly)
      if (pitched && tentGlow(ctx, dt.inside)) { glowIn(box, 80, TENT_W / 2, TENT_H - 18, dt.glowNew); glowIn(box, 48, TENT_W / 2, TENT_H - 14, dt.glowNew, true); }
      dt.glowNew = false;
      box.el.dataset.k = `${pitched ? 1 : 0}${tentGlow(ctx, dt.inside) ? 1 : 0}`;
      const w = windOf(ctx);
      if (pitched && w >= 2) sway(box.el.querySelector(".rig"), w, { k: 0.25, origin: "50% 100%" });
    },
  });
}
// The grill sits at the bottom of its box; the rest is room for its smoke.
const GRILL_X = 2, GRILL_Y = GRILL_H - 32, COALS = { x: GRILL_X + 15, y: GRILL_Y + 16 };
function grillDecor(run, st, S, state) {
  return campDecor(run, st, "grill", {
    id: "prvi-maj-grill", w: GRILL_W, h: GRILL_H, data: { state },
    draw: (box) => {
      const ctx = box.ctx || {}, dt = box.data;
      box.el.innerHTML = `${frameHtml(S.grill, grillFrame(ctx, dt.state), GRILL_X, GRILL_Y, { cls: "pic" })}<div class="smk" style="position:absolute;inset:0;opacity:${smokeOf(ctx, dt.state).op}"></div>`;
      if (grillGlow(ctx, dt.state)) glowIn(box, 36, COALS.x, COALS.y, dt.glowNew);
      dt.glowNew = false;
    },
  });
}
function blanketDecor(run, st, S, state) {
  return campDecor(run, st, "blanket", {
    id: "prvi-maj-blanket", w: BLANKET_W, h: BLANKET_H, data: { state },
    draw: (box) => { box.el.innerHTML = frameHtml(S.blanket, blanketFrame(box.ctx || {}, box.data.state), 0, 0, { cls: "pic", style: "transform-origin:0 100%" }); },
  });
}
const pic = (d) => { const b = firstBox(d); return b && b.el.querySelector(".pic"); };
// Change the state of a part of the camp: the frame in place, or a redraw
// when a glow comes or goes.
function setTent(run, st, S, state) {
  const d = st.tent;
  if (!d || d.dead) return;
  const ctx = run.ctx(), was = d.data.state, p = pic(d), b = firstBox(d);
  d.data.state = state;
  if (d.data.inside !== st.inside) { d.data.glowNew = !tentGlow(ctx, d.data.inside) && tentGlow(ctx, st.inside); d.data.inside = st.inside; }
  const pitched = state !== "bag" && state !== "half" && state !== "none";
  const key = `${pitched ? 1 : 0}${tentGlow(ctx, st.inside) ? 1 : 0}`;
  if (p && b && b.el.dataset.k === key && was !== "none") setFrame(p, S.tent, tentFrame(ctx, state));
  else DECOR.redraw(d);
}
function setGrill(run, st, S, state) {
  const d = st.grill;
  if (!d || d.dead) return;
  const ctx = run.ctx(), had = grillGlow(ctx, d.data.state), p = pic(d);
  d.data.state = state;
  if (p && had === grillGlow(ctx, state)) setFrame(p, S.grill, grillFrame(ctx, state));
  else { d.data.glowNew = !had; DECOR.redraw(d); }
}
function setBlanket(run, st, S, state) {
  const d = st.blanket;
  if (!d || d.dead) return;
  d.data.state = state;
  const p = pic(d);
  if (p) setFrame(p, S.blanket, blanketFrame(run.ctx(), state));
}
// Steady smoke: every 750 ms (1100 from the embers) a wisp rises 24 px and
// fades over 3 s inside the grill's box, at most four alive; every third
// tick an ember instead, rising 8 px. Nothing blinks.
function smokeLoop(run, st, S) {
  let n = 0;
  const tick = () => {
    if (run.dead) return;
    const d = st.grill, b = firstBox(d), ctx = run.ctx(), sm = smokeOf(ctx, d && !d.dead ? d.data.state : "cold");
    const pool = b && !d.leaving && DECOR.state === "shown" && sm.on ? b.el.querySelector(".smk") : null;
    if (pool && pool.childElementCount < sm.max) {
      if (++n % 3 === 0 && sm.sprite === 0) rise(run, pool, S.ember, COALS.x + ((n * 7) % 9) - 4, COALS.y - 1, { up: 8, ms: 1600, dx: 0 });
      else rise(run, pool, S.smoke, COALS.x + ((n * 5) % 7) - 3, COALS.y - 2, { up: 24, ms: sm.ms, dx: sm.drift + ((n * 3) % 5) - 2, cls: sm.sprite ? "steam" : "wisp" });
      if (sm.sprite) { const el = pool.lastElementChild; if (el) setFrame(el, S.smoke, 1); }
    }
    run.later(sm.every, tick);
  };
  run.later(400, tick);
}
// A Z from the tent now and then while someone sleeps in it at night.
function zedLoop(run, st, S) {
  const tick = () => {
    if (run.dead) return;
    const d = st.tent, b = firstBox(d), ctx = run.ctx();
    if (b && !d.leaving && DECOR.state === "shown" && st.inside > 0 && ctx.phase === "night" && /closed|open|faces/.test(d.data.state)) {
      rise(run, b.el, ctx.dark ? S.zedLight : S.zedDark, TENT_W / 2 + 10, TENT_Y + 14, { up: 12, ms: 2200, dx: 4, cls: "zed" });
    }
    run.later(2500, tick);
  };
  run.later(1200, tick);
}

// ---- the people
const KINDS = {
  griller: { name: "griller", umbrella: [6, -12], mouth: [6, 12], snow: "grillerSnow", shades: "grillerShades" },
  friend: { name: "friend", umbrella: [6, -14], mouth: [6, 12], snow: "friendSnow", shades: "friendShades" },
  kid: { name: "kid", umbrella: [0, -18], mouth: [4, 10], snow: "kidSnow", shades: "kidShades" },
  camper: { name: "camper", umbrella: [6, -14], mouth: [6, 12], snow: "friendSnow", shades: "friendShades" },
  camper2: { name: "camper2", umbrella: [6, -14], mouth: [6, 12], snow: "friendSnow", shades: "friendShades" },
};
// What each carries (a picture pinned at x, y on its frame).
const PROPS = { tentRoll: [-10, 12], bedroll: [14, 14], blanketRoll: [14, 14], plate: [18, 16] };
function dressAs(run, S, kind, look, prop) {
  return (el) => {
    const k = KINDS[kind];
    if (prop) run.wear(el, S[prop], PROPS[prop][0], PROPS[prop][1], prop);
    LOOKS.dress(run, el, look, { umbrella: k.umbrella, strips: { snow: S[k.snow], shades: S[k.shades] }, glow: 80, mouth: k.mouth });
  };
}
// The camp's cards as a route: one leg across each (tent, grill, blanket),
// in the order they lie from `side`. undefined: the toolkit's own route
// (no tent on a platform); null without two platforms.
function campLegs(st, cards, side) {
  if (cards.length < 2) return null;
  const els = [...new Set([st.tent, st.grill, st.blanket].map((d) => { const b = firstBox(d); return b ? b.card.el : null; }).filter(Boolean))];
  const tb = firstBox(st.tent), cs = els.map((el) => cards.find((c) => c.el === el)).filter(Boolean);
  if (!tb || !cs.some((c) => c.el === tb.card.el)) return undefined;
  cs.sort((a, b) => side * (a.left + a.width / 2 - (b.left + b.width / 2)));
  return cs.map((c) => cardLeg(c, side, PAD));
}
// A scene on the camp's cards: script(C, A, W) with the actors by kind and
// W, the camp stage (marks and moves); without cards they walk along the
// bottom of the screen with what they carry; without the tent on a card
// they walk the cards. A scroll, resize or dialog hops everyone out.
async function scene(run, st, S, ctx, side, P, who, script, o = {}) {
  const look = lookOf(ctx), k = look.hurry ? LOOKS.HURRY : 1, speed = P.speed * k;
  const legs = o.free ? undefined : campLegs(st, DECOR.forPass(run.owner), side);
  return castPass(run, { side, legs, speed, cycle: 480 / k, stand: 0, halt: (C) => C.actors.forEach((a) => C.pose(a, FR.jump)) }, async (C, route) => {
    const A = {};
    for (const m of who) A[m.kind] = C.actor(S[m.kind], KINDS[m.kind].name, { dress: dressAs(run, S, m.kind, look, m.prop), speed: m.kind === "kid" ? speed * 1.1 : speed });
    const list = who.map((m) => A[m.kind]);
    if (!route) return Promise.all(list.map((a, i) => C.wait(i * 900).then((ok) => ok && C.stroll(a, side, Math.min(16000, ((C.vw + 80) / speed) * 1000)))));
    const W = camp(run, st, S, C, route, list, look);
    if (!W.T || o.free) return W.through(list);
    return script(C, A, W);
  });
}
// The camp stage: marks { g (leg), x } of the tent's door (T), the place
// beside the grill (G) and the blanket's middle (B); moves along the legs.
// With the ice look (only on the eve) the first walk of 120 px or more in
// the sequence has the slip: a third of the way the steps stop, arms out, a
// slide with a wobble, then on.
function camp(run, st, S, C, legs, list, look = {}) {
  const mark = (d) => {
    const b = firstBox(d);
    if (!b || d.dead || d.leaving) return null;
    const g = legOnCard(legs, b.card.el);
    return g < 0 ? null : { g, x: b.x + (d === st.grill ? GRILL_X + 18 : b.w / 2), w: b.w };
  };
  const W = { legs, T: mark(st.tent), G: mark(st.grill), B: mark(st.blanket) };
  const clamp = (g, x) => { const c = legs[g].c; return c ? Math.min(c.r - 14, Math.max(c.l + 14, x)) : x; };
  // a spot dx px from a mark, the way its leg is walked
  W.at = (p, dx = 0) => ({ g: p.g, x: clamp(p.g, p.x + legDir(legs[p.g]) * dx) });
  W.dir = (p) => legDir(legs[p.g]);
  W.face = (a, p) => Math.sign(p.x - a.x) || a.d;
  let slipped = !look.slip;
  const walk = async (a, L, x) => {
    if (!slipped && Math.abs(x - a.x) >= 120) {
      slipped = true;
      const d = Math.sign(x - a.x), x0 = a.x + (x - a.x) * 0.35;
      if (!(await C.walk(a, L, x0))) return false;
      C.pose(a, 5, d);
      run.fx(a.el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
      a.x = x0 + d * 34;
      if (!(await C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], 650, "cubic-bezier(.2,.7,.3,1)")) || !(await C.wait(200))) return false;
    }
    return C.walk(a, L, x);
  };
  // walk to a spot, along the legs (jumping from card to card)
  W.go = async (a, p) => {
    while (a.g !== p.g) {
      const up = p.g > a.g, L = legs[a.g], N = legs[a.g + (up ? 1 : -1)];
      if (!(await walk(a, L, up ? L.x1 : L.x0))) return false;
      const x = up ? N.x0 : N.x1;
      if (!(await C.jump(a, x, N.y, 30 + Math.abs(x - a.x) * 0.15))) return false;
      C.land(a, N);
      a.g += up ? 1 : -1;
    }
    return walk(a, legs[a.g], p.x);
  };
  // drop in at the route's start, beside anyone standing there (the grill
  // master at a grill by the card's end), never onto them
  W.enter = async (a, lag = 0) => {
    if (lag && !(await C.wait(lag))) return false;
    const L = legs[0], d = legDir(L);
    let x = L.x0;
    for (const b of list) if (b !== a && !b.gone && b.g === 0 && Number.isFinite(b.x) && Math.abs(b.x - x) < 30) x = b.x + d * 34;
    a.g = 0;
    return C.drop(a, L, onLeg(L, x), d);
  };
  // to the end of the route and off the screen
  W.leave = async (a, lag = 0) => {
    if (a.gone) return true;
    a.gone = true;
    if (lag && !(await C.wait(lag))) return false;
    const n = legs.length - 1;
    return (await W.go(a, { g: n, x: legs[n].x1 })) && C.exit(a, legDir(legs[n]));
  };
  // out of the tent: the door opens, the actor fades in at it
  W.emerge = async (a) => {
    a.g = W.T.g;
    a.el.style.opacity = "0";
    C.place(a, W.T.x, legs[a.g].y, -legDir(legs[a.g]));
    C.pose(a, 0);
    setTent(run, st, S, "open");
    const ok = await C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], 600, "ease-out");
    st.inside = Math.max(0, st.inside - 1);
    setTent(run, st, S, "closed");
    return ok;
  };
  // into the tent: to the door, which opens; the actor fades out there
  W.goIn = async (a, after = "closed") => {
    if (!(await W.go(a, { g: W.T.g, x: W.T.x }))) return false;
    if (!/^faces/.test(st.tent.data.state)) setTent(run, st, S, "open");
    const ok = await C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 600, "ease-in");
    a.gone = true;
    st.inside++;
    setTent(run, st, S, after);
    return ok;
  };
  // arrive: out of the tent if someone sleeps in it, else dropping in
  W.arrive = (a, lag = 0) => (st.inside > 0 ? C.wait(lag).then((ok) => ok && W.emerge(a)) : W.enter(a, lag));
  // wait until fn() holds (at most ms)
  W.until = async (fn, ms = 15000) => {
    const t0 = performance.now();
    while (!fn() && performance.now() - t0 < ms) if (!(await C.wait(60))) return false;
    return true;
  };
  // the plain walk: every one across the cards and off (the first may slip)
  W.through = (as) => groupPass(C, legs, as.map((a) => ({ a })), { lag: 700, slip: look.slip && { frame: 5, min: 120, who: (m) => m.a === as[0] } });
  // take off what one carries (it fades)
  W.drop = (a, prop) => { const img = a.el.querySelector(`[data-look="${prop}"]`); if (img) run.fx(img, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" }); };
  W.sit = (a) => C.pose(a, a.sp === S.griller ? FR.gSit : a.sp === S.friend ? FR.fSit : FR.kSit);
  return W;
}

// ---- the scenes
const half = (P, ms) => (P.quick ? ms / 2 : ms);
// The eve: he carries the rolled tent, she a sleeping bag; he lays it down
// and pegs it, the dome goes up, the bag goes in. By day they sit by it and
// leave; at dusk and night they crawl in.
function pitch(run, st, S, ctx, side, P) {
  const who = P.who.map((kind) => ({ kind, prop: { griller: "tentRoll", friend: "bedroll" }[kind] }));
  return scene(run, st, S, ctx, side, P, who, async (C, A, W) => {
    const g = A.griller, f = A.friend, kid = A.kid, T = W.T, dl = W.dir(T);
    let up = false, stowed = false;
    const he = (async () => {
      if (!(await W.enter(g)) || !(await W.go(g, W.at(T, -24)))) return false;
      C.pose(g, FR.kneel, dl);
      W.drop(g, "tentRoll");
      setTent(run, st, S, "bag");
      if (!(await C.wait(half(P, 900)))) return false;
      setTent(run, st, S, "half");
      if (!(await C.wait(half(P, 900)))) return false;
      setTent(run, st, S, "closed");
      st.pitched = up = true;
      const rig = firstBox(st.tent) && firstBox(st.tent).el.querySelector(".rig");
      if (rig) run.fx(rig.firstChild, [{ transform: "scaleY(.9)" }, { transform: "scaleY(1)" }], { duration: 400, easing: "ease-out" });
      if (!(await W.go(g, W.at(T, 26)))) return false;
      C.pose(g, FR.kneel, -dl);
      return C.wait(half(P, 900));
    })();
    const she = (async () => {
      if (!(await W.enter(f, 900)) || !(await W.go(f, W.at(T, -52)))) return false;
      C.pose(f, FR.carry, dl);
      if (!(await W.until(() => up)) || !(await W.go(f, W.at(T, 0)))) return false;
      C.pose(f, FR.carry, dl);
      setTent(run, st, S, "open");
      W.drop(f, "bedroll");
      if (!(await C.wait(half(P, 1000)))) return false;
      setTent(run, st, S, "closed");
      stowed = true;
      return W.go(f, W.at(T, -46));
    })();
    const small = kid ? (async () => (await W.enter(kid, 1800)) && W.go(kid, W.at(T, -70)))() : Promise.resolve(true);
    if (!(await Promise.all([he, she, small])).every(Boolean) || !(await W.until(() => stowed))) return false;
    if (P.goIn) {
      for (const a of [f, kid, g]) if (a && !(await W.goIn(a))) return false;
      return true;
    }
    // they sit by the tent a while, then go (back with the food tomorrow)
    const all = [g, f, kid].filter(Boolean);
    all.forEach((a) => { if (P.sit) W.sit(a); else C.pose(a, 0); });
    if (!(await C.wait(P.sitMs))) return false;
    return (await Promise.all(all.map((a, i) => W.leave(a, i * 500)))).every(Boolean);
  });
}
// The eve, later: other campers (not our friends: other colours) pass with
// their bags; he comes out (or along) to re-peg a corner, then crawls back
// in (dusk, night) or goes along.
function neighbours(run, st, S, ctx, side, P) {
  const who = P.who.map((kind) => ({ kind, prop: kind === "griller" ? null : "bedroll" }));
  return scene(run, st, S, ctx, side, P, who, async (C, A, W) => {
    const g = A.griller, T = W.T, dl = W.dir(T), corner = Math.random() < 0.5 ? -26 : 26;
    const campers = [A.camper, A.camper2].filter(Boolean).map((a, i) => W.enter(a, i * 800).then((ok) => ok && W.leave(a, 600)));
    const he = (async () => {
      if (!(await W.arrive(g, 1600)) || !(await W.go(g, W.at(T, corner)))) return false;
      C.pose(g, FR.kneel, corner < 0 ? dl : -dl);
      if (!(await C.wait(1200))) return false;
      return P.goIn ? W.goIn(g) : W.leave(g);
    })();
    return (await Promise.all([he, ...campers])).every(Boolean);
  });
}
// Fan the grill alight: the plate out and in, then the coals glow.
async function fan(run, st, S, C, a, d, ms = 2000) {
  if (!(await C.hold([[a, [FR.fanA, FR.fanB], d]], ms, 300))) return false;
  setGrill(run, st, S, "lit");
  return true;
}
// 1 May at first light: he crawls out, stretches, fans the cold grill alight
// and goes back to wake the camp; they come out and go to fetch the food.
function wake(run, st, S, ctx, side, P) {
  return scene(run, st, S, ctx, side, P, P.who.map((kind) => ({ kind })), async (C, A, W) => {
    const g = A.griller, f = A.friend, kid = A.kid, T = W.T, G = W.G;
    if (!(await W.emerge(g))) return false;
    if (!(await C.hold([[g, FR.stretch]], 1200))) return false;
    if (G) {
      if (!(await W.go(g, W.at(G, -24)))) return false;
      if (!(await fan(run, st, S, C, g, W.face(g, G)))) return false;
    }
    if (!(await W.go(g, W.at(T, 30)))) return false;
    if (!(await C.hold([[g, FR.stretch, -W.dir(T)]], 900))) return false; // calling into the tent
    C.pose(g, 0);
    if (!(await W.emerge(f)) || !(await C.hold([[f, FR.shake]], 800))) return false;
    C.pose(f, 0);
    if (kid && (!(await W.emerge(kid)) || !(await C.hold([[kid, [FR.hop, 0]]], 900)))) return false;
    st.inside = 0;
    setTent(run, st, S, "closed");
    return (await Promise.all([g, f, kid].filter(Boolean).map((a, i) => W.leave(a, i * 500)))).every(Boolean);
  });
}
// Turning the skewers: tongs up for 500 ms every 1.6 s, the skewers turned
// each time; in the rain the lid comes off only to turn them (every time).
async function turning(run, st, S, C, a, d, busy) {
  for (let k = 0; busy(); k++) {
    const wet = wetOf(run.ctx());
    C.pose(a, FR.tongs, d);
    setGrill(run, st, S, wet || k % 2 === 0 ? "turn" : "skewers");
    if (!(await C.wait(500))) return false;
    C.pose(a, 0, d);
    if (wet) setGrill(run, st, S, "skewers");
    if (!(await C.wait(1100))) return false;
  }
  setGrill(run, st, S, "skewers");
  return true;
}
// The feast: he turns the skewers (the second day he fans the coals first);
// she shakes the blanket out and sits; he brings a plate and sits; she
// raises her cup once; then they go. Rain: they watch from the tent doorway
// and he brings the plate there. Snow, a freeze: they stand at the grill
// warming their hands.
function feast(run, st, S, ctx, side, P) {
  const rain = ctx.family === "rain";
  const inTent = rain && st.tent && /^faces/.test(st.tent.data.state);
  const rolled = !rain && st.blanket && !st.blanket.dead && st.blanket.data.state === "rolled";
  const who = P.who.filter((k) => !(inTent && k !== "griller")).map((kind) => ({ kind, prop: kind === "friend" && rolled ? "blanketRoll" : null }));
  return scene(run, st, S, ctx, side, P, who, async (C, A, W) => {
    const g = A.griller, f = A.friend, kid = A.kid, T = W.T, G = W.G, B = rain ? null : W.B;
    let cooking = true, seated = !f;
    const others = [f, kid].filter(Boolean);
    const cook = (async () => {
      if (G) {
        const at = W.at(G, -22);
        g.g = at.g;
        if (!(await C.drop(g, W.legs[at.g], at.x, W.face({ x: at.x }, G)))) return false;
        const d = W.face(g, G);
        if (P.fan && !(await fan(run, st, S, C, g, d))) return false;
        if (!(await turning(run, st, S, C, g, d, () => cooking))) return false;
      } else if (!(await W.enter(g)) || !(await W.until(() => !cooking))) return false;
      if (!(await W.until(() => seated))) return false;
      const plate = run.wear(g.el, S.plate, PROPS.plate[0], PROPS.plate[1], "plate");
      if (rain || !B || !P.sit) {
        // to the tent door (rain) or to the others by the grill
        if (rain && !(await W.go(g, W.at(T, -18)))) return false;
        plate.remove();
        if (rain) setTent(run, st, S, A.kid || st.tent.data.state === "faces2" ? "faces2" : "faces");
        if (!(await C.hold([[g, 0, rain ? W.face(g, T) : g.d]], 2000))) return false;
        return W.leave(g);
      }
      if (!(await W.go(g, W.at(B, 42)))) return false;
      plate.remove();
      C.pose(g, FR.gSit, -W.dir(B));
      return true;
    })();
    const guests = (async () => {
      if (!f) return true;
      if (!(await W.enter(f))) return false;
      const kp = kid ? W.enter(kid, 700) : Promise.resolve(true);
      if (rain) {
        // into the tent; they watch from the doorway
        const ok = (await W.goIn(f, "faces")) && (await kp) && (!kid || (await W.goIn(kid, "faces2")));
        seated = true;
        return ok;
      }
      if (!B || !P.sit) {
        // by the grill, warming their hands
        const spot = G || T, ok = (await W.go(f, W.at(spot, G ? 26 : 40))) && (await kp) && (!kid || (await W.go(kid, W.at(spot, G ? 48 : 62))));
        if (!ok) return false;
        C.pose(f, FR.warm, W.face(f, spot));
        if (kid) C.pose(kid, 0, W.face(kid, spot));
        seated = true;
        return C.wait(3000);
      }
      if (!(await W.go(f, W.at(B, -42)))) return false;
      if (st.blanket.data.state === "rolled") {
        C.pose(f, FR.shake, W.dir(B));
        W.drop(f, "blanketRoll");
        await shakeOut(run, st, S, C);
      }
      W.sit(f);
      if (kid) {
        if (!(await kp) || !(await W.go(kid, W.at(B, -64)))) return false;
        if (!(await C.hold([[kid, [FR.hop, 0]]], ctx.band === "warm" || ctx.band === "hot" ? 2500 : 1700))) return false;
        W.sit(kid);
      }
      seated = true;
      return true;
    })();
    // she sits; he cooks a while, then the plate
    if (!(await W.until(() => seated, 20000)) || !(await C.wait(P.fan ? 1500 : 3200))) return false;
    cooking = false;
    if (!(await Promise.all([cook, guests])).every(Boolean)) return false;
    if (rain || !f) return true;
    if (B && P.sit) {
      if (!(await C.wait(1000))) return false;
      if (P.cup) { C.pose(f, FR.cup); if (!(await C.wait(1200))) return false; C.pose(f, FR.fSit); }
      if (kid && P.fan && !(await C.hold([[kid, [FR.hop, FR.kSit]]], 1700, 420))) return false;
      if (kid) W.sit(kid);
      if (!(await C.wait(P.sitMs))) return false;
    }
    return (await Promise.all([g, f, kid].filter(Boolean).map((a, i) => W.leave(a, i * 500)))).every(Boolean);
  });
}
// The blanket shaken out from its roll: it grows from its left edge, then
// the basket, the flask and the cups fade in.
async function shakeOut(run, st, S, C) {
  const d = st.blanket;
  setBlanket(run, st, S, "spread");
  const p = pic(d);
  if (p) run.fx(p, [{ transform: "scaleX(.2)" }, { transform: "scaleX(1)" }], { duration: 600, easing: "ease-out" });
  if (!(await C.wait(650))) return false;
  const b = firstBox(d);
  if (b && blanketFrame(run.ctx(), "laid") === BF.laid) {
    const top = frameEl(S.blanket, BF.laid, 0, 0);
    b.el.appendChild(top);
    await run.fx(top, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: "ease-out" }).finished.catch(() => {});
    top.remove();
  }
  setBlanket(run, st, S, "laid");
  return C.wait(300);
}
// Dusk on 1 May: by the embers on the blanket, then into the tent one by one.
function embers(run, st, S, ctx, side, P) {
  return scene(run, st, S, ctx, side, P, P.who.map((kind) => ({ kind })), async (C, A, W) => {
    const g = A.griller, f = A.friend, kid = A.kid, G = W.G, B = wetOf(ctx) ? null : W.B;
    const all = [f, g, kid].filter(Boolean), sit = !!(B && P.sit), by = sit ? B : G || W.T;
    // on the blanket: she at the near end, he at the far end, the kid beyond her;
    // else standing at the grill warming their hands
    const near = (a) => (sit ? (a === f ? -42 : a === g ? 42 : -64) : a === g ? -24 : a === f ? 26 : 48);
    if (!(await Promise.all(all.map((a, i) => W.arrive(a, i * 700).then((ok) => ok && W.go(a, W.at(by, near(a))))))).every(Boolean)) return false;
    for (const a of all) {
      if (!sit) C.pose(a, a === f ? FR.warm : 0, W.face(a, by));
      else if (a === g) C.pose(g, FR.gSit, -W.dir(B));
      else W.sit(a);
    }
    if (!(await C.wait(3500))) return false;
    if (P.cup && sit) { C.pose(f, FR.cup); if (!(await C.wait(1200))) return false; C.pose(f, FR.fSit); }
    if (!(await C.wait(3300))) return false;
    for (const a of all) if (!(await W.goIn(a))) return false;
    return true;
  });
}
// Night on 1 May (and the small hours later on): the quiet camp; he comes
// out, warms his hands over the embers and crawls back in.
function quiet(run, st, S, ctx, side, P) {
  return scene(run, st, S, ctx, side, P, [{ kind: "griller" }], async (C, A, W) => {
    const g = A.griller, at = W.G || W.T;
    if (!(await W.arrive(g)) || !(await W.go(g, W.at(at, W.G ? -24 : 30)))) return false;
    if (!(await C.hold([[g, W.G ? FR.tongs : 0, W.face(g, at)]], 2000))) return false;
    C.pose(g, 0);
    return W.goIn(g);
  });
}
// 2 May at first light: she comes out first and stretches; he follows and
// fans the grill alight; they sit at the blanket a while, then go.
function slowMorning(run, st, S, ctx, side, P) {
  return scene(run, st, S, ctx, side, P, P.who.map((kind) => ({ kind })), async (C, A, W) => {
    const g = A.griller, f = A.friend, kid = A.kid, G = W.G, B = wetOf(ctx) || !P.sit ? null : W.B;
    if (!(await W.emerge(f)) || !(await C.hold([[f, FR.shake]], 1000))) return false;
    C.pose(f, 0);
    if (!(await W.emerge(g))) return false;
    const her = B ? W.go(f, W.at(B, -42)).then((ok) => { if (ok) W.sit(f); return ok; }) : W.go(f, W.at(G || W.T, G ? 26 : -40));
    const small = kid ? (async () => (await W.emerge(kid)) && (await W.go(kid, B ? W.at(B, -64) : W.at(G || W.T, 48))))() : Promise.resolve(true);
    if (G && (!(await W.go(g, W.at(G, -24))) || !(await fan(run, st, S, C, g, W.face(g, G))))) return false;
    if (!(await Promise.all([her, small])).every(Boolean)) return false;
    st.inside = 0;
    if (B && (await W.go(g, W.at(B, 42)))) C.pose(g, FR.gSit, -W.dir(B));
    if (kid && B) W.sit(kid);
    if (!B) C.pose(f, FR.warm, W.face(f, G || W.T));
    if (!(await C.wait(3000))) return false;
    return (await Promise.all([g, f, kid].filter(Boolean).map((a, i) => W.leave(a, i * 500)))).every(Boolean);
  });
}
// Dusk on 2 May: the grill goes out (its glow fades), the blanket is rolled,
// the tent comes down; he takes the tent roll, she the blanket; they go.
function pack(run, st, S, ctx, side, P) {
  // a pack halted after the tent came down: nobody is left inside it
  if (st.tent && /bag|half/.test(st.tent.data.state)) st.inside = 0;
  return scene(run, st, S, ctx, side, P, P.who.map((kind) => ({ kind })), async (C, A, W) => {
    const g = A.griller, f = A.friend, kid = A.kid, T = W.T, G = W.G, B = W.B;
    const he = (async () => {
      if (!(await W.arrive(g))) return false;
      if (G) {
        if (!(await W.go(g, W.at(G, -24)))) return false;
        C.pose(g, FR.tongs, W.face(g, G));
        setGrill(run, st, S, "embers");
        const gw = firstBox(st.grill) && firstBox(st.grill).el.querySelector(".gw");
        if (gw) run.fx(gw, [{ opacity: 1 }, { opacity: 0 }], { duration: half(P, 2500), fill: "forwards" });
        if (!(await C.wait(half(P, 3000)))) return false;
        setGrill(run, st, S, "cold");
        C.pose(g, 0);
        st.done.grill = true;
        DECOR.retire(st.grill);
      }
      if (!(await W.go(g, W.at(T, -24)))) return false;
      C.pose(g, FR.kneel, W.dir(T));
      for (const s of ["half", "bag"]) { if (!(await C.wait(half(P, 900)))) return false; setTent(run, st, S, s); }
      if (!(await C.wait(half(P, 600)))) return false;
      st.done.tent = st.packed = true;
      await DECOR.retire(st.tent);
      run.wear(g.el, S.tentRoll, PROPS.tentRoll[0], PROPS.tentRoll[1], "tentRoll");
      return true;
    })();
    const she = (async () => {
      if (!(await W.arrive(f, 900))) return false;
      if (B) {
        if (!(await W.go(f, W.at(B, -40)))) return false;
        C.pose(f, FR.shake, W.dir(B));
        setBlanket(run, st, S, "spread");
        const p = pic(st.blanket);
        if (p) run.fx(p, [{ transform: "scaleX(1)" }, { transform: "scaleX(.2)" }], { duration: half(P, 900), easing: "ease-in", fill: "forwards" });
        if (!(await C.wait(half(P, 950)))) return false;
        st.done.blanket = true;
        DECOR.retire(st.blanket);
      }
      run.wear(f.el, S.blanketRoll, PROPS.blanketRoll[0], PROPS.blanketRoll[1], "blanketRoll");
      return W.go(f, W.at(T, -52));
    })();
    const small = kid ? (async () => (await W.arrive(kid, 1500)) && W.go(kid, W.at(T, -76)))() : Promise.resolve(true);
    if (!(await Promise.all([he, she, small])).every(Boolean)) return false;
    st.inside = 0;
    return (await Promise.all([g, f, kid].filter(Boolean).map((a, i) => W.leave(a, i * 500)))).every(Boolean);
  });
}
// The walk home with the rolls (and other campers' walks, strangers: no props).
function walkHome(run, st, S, ctx, side, P, props = true) {
  const prop = { griller: "tentRoll", friend: "blanketRoll" };
  return scene(run, st, S, ctx, side, P, P.who.map((kind) => ({ kind, prop: props ? prop[kind] : null })), null, { free: true });
}
// A storm, or exceptional weather: he dashes out to check the grill (tongs
// up) or, without one (the eve), the tent's pegs, and back in (the calm
// minimum).
function check(run, st, S, ctx, side, P) {
  return scene(run, st, S, ctx, side, P, [{ kind: "griller" }], async (C, A, W) => {
    const g = A.griller, at = W.G || W.T;
    if (!(await W.arrive(g)) || !(await W.go(g, W.at(at, W.G ? -24 : 30)))) return false;
    if (!(await C.hold([[g, W.G ? FR.tongs : FR.kneel, W.face(g, at)]], 3000))) return false;
    C.pose(g, 0);
    return P.goIn ? W.goIn(g) : W.leave(g);
  });
}
const SCENES = { pitch, neighbours, wake, feast, embers, quiet, slow: slowMorning, pack, home: walkHome, check };

// ---- one sequence
// A test switch: r and r2 force the sequence's chances (the kid, the morning
// wake-up, the crowd), so a test does not wait on them.
const FORCE = { r: null, r2: null };
async function play(run, ctx) {
  const S = sprites();
  // done: the pieces already packed away (a pack halted by a scroll goes on from there)
  const st = run.pm || (run.pm = { step: 0, pitched: false, packed: false, done: {}, feasts: 0, inside: null, lay: null });
  const step = st.step++, side = step % 2 ? -1 : 1;
  const r = FORCE.r != null ? FORCE.r : Math.random(), r2 = FORCE.r2 != null ? FORCE.r2 : Math.random();
  const P = plan(ctx, { step, pitched: st.pitched || (ctx.part !== "day" && (ctx.family === "exceptional" || (ctx.family === "storm" && step > 0))), packed: st.packed, feasts: st.feasts, r, r2 });
  if (st.inside == null) st.inside = P.inside;
  if (P.scene === "feast") st.feasts++;
  if (P.tent && !st.tent && !st.packed) {
    st.tent = tentDecor(run, st, S, P.tent === "none" ? "none" : "closed");
    if (P.tent !== "none") st.pitched = true;
    zedLoop(run, st, S);
  }
  if (P.grill && !st.grill && !st.packed && !st.done.grill) { st.grill = grillDecor(run, st, S, P.grill); smokeLoop(run, st, S); }
  else if (P.grill && st.grill && !st.grill.dead && !st.done.grill && P.scene !== "pack") setGrill(run, st, S, P.grill);
  if (P.blanket && !st.packed && !st.done.blanket && (!st.blanket || st.blanket.dead)) st.blanket = blanketDecor(run, st, S, P.blanket);
  else if (P.blanket === "laid" && st.blanket && !st.blanket.dead && !st.done.blanket && st.blanket.data.state !== "laid") setBlanket(run, st, S, "laid");
  // the doorway empties when the rain has stopped
  if (st.tent && !st.tent.dead && /^faces/.test(st.tent.data.state) && ctx.family !== "rain") { st.inside = 0; setTent(run, st, S, "closed"); }
  // going home: whatever of the camp still stands is packed away first
  if (P.scene === "home") {
    for (const k of ["grill", "blanket", "tent"]) if (st[k] && !st[k].dead && !st.done[k]) { st.done[k] = true; DECOR.retire(st[k]); }
    st.packed = true;
    st.inside = 0;
  }
  if (!(await run.settle(1500))) return;
  // no tent on a card (the stroll along the bottom, or no room): it stands pitched
  if (st.tent && !st.tent.dead && st.tent.data.state === "none" && !firstBox(st.tent)) { st.tent.data.state = "closed"; st.pitched = true; }
  if (!DECOR.forPass(run.owner).length && st.tent && st.tent.data.state === "none") { st.pitched = true; setTent(run, st, S, "closed"); }
  await SCENES[P.scene](run, st, S, ctx, side, P);
  if (P.crowd && (await run.settle(1500))) await walkHome(run, st, S, ctx, -side, { ...P, who: ["camper", "camper2"] }, false);
  await run.sleep(1400);
}

defineSeason({
  id: "prvi-maj-rs",
  name: "Prvi maj",
  since: "0.2.6",
  about: "On 1 May Serbians go out early to the parks, woods and lakes for the May Day outing. Families set up tents, spread blankets and light the grill.",
  aka: ["Praznik rada", "Први мај", "Празник рада"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["serbia"],
  date: DATE.fixed(5, 1, 5, 2),
  region: "nationwide",
  // The tents go up the evening before (one lead-up day); both 1 and 2 May
  // are days off and the outing goes on; nothing is kept after.
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the grill master", select: '[data-sf-actor="griller"]' },
    decor: { name: "the tent", id: "prvi-maj-tent", min: 1 },
  },
  internals: {
    PM_PAL, GRILLER, FRIEND, KID, TENT, GRILL, BLANKET, TENT_ROLL, BEDROLL, BLANKET_ROLL, PLATE, SMOKE, EMBER, ZED, ART, FR, TF, GF, BF, sprites,
    lookOf, noSit, tentFrame, grillFrame, blanketFrame, smokeOf, grillGlow, tentGlow, sitMs, plan, layout, FORCE,
  },
});
} // end of the show's own code
}

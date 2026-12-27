// unu-mai-ro: 1 Mai in Romania, the first outing of the year on the grass (1 May only): at first light a family carries in a charcoal grill, a folding table and a blanket, mici brown on the coals, after the meal a ball and a board game, at dusk music, in the evening they pack up and walk home; in between, a second picture at the Black Sea, along the bottom of the screen
//
// Labour Day, a day off: families and friends go out to a forest edge, a
// meadow or a river bank, spread blankets and grill mici; after the meal
// there is music, a ball, a board game. Many go to the Black Sea coast, where
// the day opens the summer season. The outing only: nothing of the day's
// politics, no lettering, no brand, the bottle stands on the table and nobody
// drinks. Three original characters: a man in a straw bucket hat and green
// shirt who tends the grill, a woman in a coral top who sets the table, a
// child in a striped shirt with a ball; two young people at the coast.
// What is not dated for a part of the day (the small hours, dawn, the
// evening) is the show's own.
//
// plan() decides the scene by the time of day: early (the small hours: he
// keeps the spot with the blanket and dozes), arrive (dawn: they set up and he
// lights the coals), grill (morning), feast (afternoon: the plate to the
// table, then the ball and the board game), music (dusk), home (evening).
// By day and at dusk the coast takes turns with the camp (never in rain, a
// storm, snow, a freeze or the exceptional), in the heat the coast first. The
// camp keeps its state through a window: a scene takes over what the last one
// left, and nobody leaves the grill open behind him. Rain: umbrellas, the
// blanket stays rolled, the lid on between turns. A storm or the exceptional:
// until the evening he only dashes out to the lidded grill and back. Snow and
// a freeze: nobody sits.

// ---- art: palette (on top of the shared PAL; "o" is the outline)
const UM_PAL = {
  ...PAL,
  H: "#d8b36a", // the straw bucket hat
  G: "#4f8a4a", // his shirt
  D: "#3a4a5c", // his shorts
  C: "#e2735a", // her coral top
  J: "#3d5a80", // jeans
  A: "#9a4a2a", // her auburn hair
  c: "#3b3b3b", // the charcoal grill
  m: "#9aa3ab", // metal
  E: "#ff9a3c", // ember
  P: "#e3a08c", // mici, raw
  M: "#c47c4a", // mici, browning
  Q: "#8f4f2b", // mici, brown
  B: "#2f7a4a", // the bottle
  T: "#c9a36b", // the table's wood
  S: "#d99b2b", // the blanket's ochre stripe
  V: "#8c3b4a", // the blanket's plum stripe
  z: "#d3d7da", // smoke
  Y: "#a3abb1", // smoke, its shade
  F: "#64a24a", // grass
  I: "#467f38", // grass, its shade
  L: "#8fc862", // grass, the tips
  Z: "#e6eef2", // steam
  O: "#e8742a", // the beach umbrella
  X: "#e6c98f", // sand
  x: "#c9a767", // sand, darker
  q: "#5aa9c4", // the sea
  R: "#3d86a6", // the sea, deeper
};
const rows = (w, n) => Array(n).fill(".".repeat(w));
const B14 = ".".repeat(14), B10 = ".".repeat(10);

// ---- the man at the grill, 14 × 20, facing right. Frames: 0–3 walk, 4 jump,
// 5 slip, 6 tongs, 7 fan out, 8 fan in, 9 sit on the ground, 10 kneel, 11
// arms up (a stretch, a cheer), 12 reach forward (holding a plate, a ball), 13
// a mic in the hand, 14 a bite of it.
const M_HEAD = ["....HHHHH.....", "...HHHHHHHH...", "....asssks....", "....ssssss....", "....saaaas....", ".....ssss....."];
const M_BODY = ["....GGnGGG....", "...GGGnGGGG...", "..sGGGnGGGGs..", "..s.GGnGGG.s..", "....GGnGGG....", "....aaaaaa...."];
const M_LEGS = {
  stand: ["....DDDDDD....", "....DD..DD....", "....DD..DD....", "....ss..ss....", "....ss..ss....", "....ss..ss....", "....aa..aa....", "...aaa..aaa..."],
  stride: ["....DDDDDD....", "....DDDDDD....", "...DD....DD...", "...ss....ss...", "..ss......ss..", "..ss......ss..", "..aa......aa..", ".aaa......aaa."],
};
const M_STAND = [...M_HEAD, ...M_BODY, ...M_LEGS.stand];
const M_WALK = [...M_HEAD, ...M_BODY, ...M_LEGS.stride];
const M_UP = ["....HHHHH.....", "...HHHHHHHH...", ".s..asssks..s.", ".G..ssssss..G.", ".G..saaaas..G.", ".GG..ssss..GG.", "..GGGGnGGGGG..", "....GGnGGG....", "....GGnGGG....", "....GGnGGG....", "....GGnGGG....", "....aaaaaa....", ...M_LEGS.stand];
const MAN = [
  M_STAND, M_WALK, M_STAND, M_WALK,
  [...M_UP.slice(0, 12), "....DDDDDD....", "...DD....DD...", "..ss......ss..", "..aa......aa..", B14, B14, B14, B14],
  [...M_HEAD, "....GGnGGG....", "sGGGGGnGGGGGGs", "....GGnGGG....", "....GGnGGG....", "....GGnGGG....", "....aaaaaa....",
    "....DDDDDD....", "...DD....DD...", "..ss......ss..", ".ss........ss.", ".ss........ss.", "aa..........aa", "a............a", B14],
  fr(M_STAND, { 6: "....GGnGGGGs..", 7: "...GGGnGGGssmm", 8: "..sGGGnGGG..mm", 9: "..s.GGnGGG...." }),
  fr(M_STAND, { 6: "....GGnGGG.nnn", 7: "...GGGnGGGGsnn", 8: "..sGGGnGGG.nnn", 9: "..s.GGnGGG...." }),
  fr(M_STAND, { 7: "...GGGnGGGG...", 8: "..sGGGnGGGGs..", 9: "..s.GGnGGGGnnn", 10: "....GGnGGG.nnn" }),
  [...rows(14, 5), ...M_HEAD, "....GGnGGG....", "...GGGnGGGG...", "..sGGGnGGGGs..", "....GGnGGG....", "....aaaaaaDDs.", "....DDDDDDDDss", "....DDDDDDDDaa", "....DDDDD...aa", B14],
  [...rows(14, 3), ...M_HEAD, "....GGnGGG....", "...GGGnGGGG...", "...GGGnGGGGs..", "....GGnGGG.s..", "....aaaaaa....", "....DDDDDDD...", "....DD...DD...", "...sDDDDDss...", "..aaassssaa...", B14, B14],
  M_UP,
  fr(M_STAND, { 7: "...GGGnGGGG...", 8: "..sGGGnGGGGGss", 9: "..s.GGnGGG...." }),
  fr(M_STAND, { 7: "...GGGnGGGG.MM", 8: "..sGGGnGGGGsMM", 9: "..s.GGnGGG...." }),
  fr(M_STAND, { 4: "....saaaasMMM.", 5: ".....ssssssMM.", 6: "....GGnGGGGss.", 7: "...GGGnGGGGG..", 8: "..sGGGnGGG....", 9: "..s.GGnGGG...." }),
];
// ---- the woman, 14 × 20: auburn hair in a bun, coral top, jeans, white
// sneakers. Frames: 0–3 walk, 4 jump, 5 slip, 6 carry (arms forward), 7 lay
// (bent over the table or blanket), 8 sit, 9 sit with a hand out (a tile), 10
// arms up (dancing), 11 a mic in the hand, 12 a bite of it.
const W_HEAD = ["..AA..........", "..AAAAAAAA....", "...AAAsssss...", "...AAssssks...", "....Asssss....", "......ssss...."];
const W_BODY = [".....CCCC.....", "....CCCCCC....", "...CCCCCCCC...", "...sCCCCCCs...", "...s.CCCC.s...", "....JJJJJJ...."];
const W_LEGS = {
  stand: ["....JJJJJJ....", "....JJ..JJ....", "....JJ..JJ....", "....JJ..JJ....", "....JJ..JJ....", "....JJ..JJ....", "....nn..nn....", "...nnn..nnn..."],
  stride: ["....JJJJJJ....", "....JJ..JJ....", "...JJ....JJ...", "...JJ....JJ...", "..JJ......JJ..", "..JJ......JJ..", "..nn......nn..", ".nnn......nnn."],
};
const W_STAND = [...W_HEAD, ...W_BODY, ...W_LEGS.stand];
const W_SIT = [...rows(14, 5), ...W_HEAD, ".....CCCC.....", "....CCCCCC....", "...CCCCCCCC...", "...sCCCCCCs...", "....JJJJJJJJ..", "....JJJJJJJJJn", ".....JJJJJJJnn", B14, B14];
const W_UP = ["..AA..........", "..AAAAAAAA....", ".s.AAAsssss.s.", ".C.AAssssks.C.", ".C..Asssss..C.", ".CC...ssss.CC.", "..CCCCCCCCCC..", "....CCCCCC....", "....CCCCCC....", "....CCCCCC....", ".....CCCC.....", "....JJJJJJ....", ...W_LEGS.stand];
const WOMAN = [
  W_STAND, [...W_HEAD, ...W_BODY, ...W_LEGS.stride], W_STAND, [...W_HEAD, ...W_BODY, ...W_LEGS.stride],
  [...W_UP.slice(0, 12), "....JJJJJJ....", "...JJ....JJ...", "..JJ......JJ..", "..nn......nn..", B14, B14, B14, B14],
  [...W_HEAD, ".....CCCC.....", "sCCCCCCCCCCCCs", "....CCCCCC....", "....CCCCCC....", ".....CCCC.....", "....JJJJJJ....",
    "....JJJJJJ....", "...JJ....JJ...", "..JJ......JJ..", ".JJ........JJ.", ".JJ........JJ.", "nn..........nn", "n............n", B14],
  fr(W_STAND, { 8: "...CCCCCCCCCs.", 9: "...sCCCCCCCCs.", 10: "....CCCC......" }),
  [B14, B14, B14, "..AA..........", "..AAAAAAAA....", "...AAAsssss...", "....AAsssks...", ".....Asssss...", "....CCCsss....", "...CCCCCC.....", "..CCCCCCCss...", "..JJJJJC..ss..",
    "..JJJJJJ......", "..JJ..JJ......", "..JJ..JJ......", "..JJ..JJ......", "..JJ..JJ......", "..JJ..JJ......", "..nn..nn......", ".nnn..nnn....."],
  W_SIT,
  fr(W_SIT, { 13: "...CCCCCCCCss.", 14: "...sCCCCCC...." }),
  W_UP,
  fr(W_STAND, { 7: "....CCCCCC..MM", 8: "...CCCCCCCCsMM", 9: "...sCCCCCC....", 10: "...s.CCCC....." }),
  fr(W_STAND, { 4: "....AsssssMMM.", 5: "......sssssMM.", 6: ".....CCCCCss..", 7: "....CCCCCCC...", 9: "...sCCCCCC....", 10: "...s.CCCC....." }),
];
// ---- the child, 10 × 14: dark hair, a blue-and-white striped shirt, shorts.
// Frames: 0–3 walk, 4 jump, 5 slip, 6 arms up, 7 kick, 8 a mic in the
// hand, 9 a bite of it.
const K_HEAD = ["...aaaa...", "..aaaaaa..", "..asssks..", "..assssss.", "...sssss..", "....sss..."];
const K_BODY = ["..uuuuuu..", ".snnnnnns.", ".suuuuuus.", "...DDDD..."];
const K_UP = ["...aaaa...", "..aaaaaa..", "..asssks..", ".sassssss.", ".u.sssss.u", ".u..sss..u", ".uuuuuuuu.", "...nnnn...", "...uuuu...", "...DDDD..."];
const K_LEGS = { stand: ["...ss.ss..", "...ss.ss..", "...nn.nn..", "..kkk.kkk."], stride: ["..ss...ss.", "..ss...ss.", "..nn...nn.", ".kkk...kkk"] };
const K_STAND = [...K_HEAD, ...K_BODY, ...K_LEGS.stand], K_WALK = [...K_HEAD, ...K_BODY, ...K_LEGS.stride];
const KID = [
  K_STAND, K_WALK, K_STAND, K_WALK,
  [...K_UP, "..ss...ss.", "..kk...kk.", B10, B10],
  [...K_HEAD, "..uuuuuu..", "snnnnnnnns", "..uuuuuu..", "...DDDD...", "..ss...ss.", ".ss.....ss", "kk......kk", B10],
  [...K_UP, ...K_LEGS.stand],
  [...K_HEAD, ...K_BODY, "...ss.ss..", "...ss..ss.", "...nn...nk", "..kkk....k"],
  fr(K_STAND, { 6: "..uuuuuuMM", 7: ".snnnnnsMM", 8: ".suuuuuu.." }),
  fr(K_STAND, { 4: "...ssssMMM", 5: "....ssssMM", 6: "..uuuuuus.", 7: ".snnnnnn..", 8: ".suuuuuu.." }),
];
const FR = {
  jump: 4, tongs: 6, fanA: 7, fanB: 8, mSit: 9, kneel: 10, up: 11, give: 12,
  carry: 6, lay: 7, wSit: 8, tile: 9, dance: 10,
  hop: 6, kick: 7,
};
// the meal: a mic in the hand, then a bite of it
const EAT = { griller: [13, 14], mother: [11, 12], child: [8, 9] };
const recolour = (frames, map) => frames.map((f) => f.map((r) => r.replace(/./g, (ch) => map[ch] || ch)));
// the two at the coast: her frames in yellow with dark hair, his in blue, bare-headed
const SHE = recolour(WOMAN, { C: "y", A: "a", J: "D" }), HE = recolour(MAN, { H: "a", G: "u", D: "O" });
const snowOf = (frames) => snowTop(frames, { rel: true, maxRow: 2 });
const shadesOf = (frames) => shadesOn(frames, shadesAt([], true));

// ---- what is carried
const ROLL = [".SSVSSVSS.", "SSVVSSVVSS", "SVVSSVVSSV", ".VSSVSSVS."];
const KIT = ["..mmmmmm..", ".cccccccc.", ".cccccccc.", ".cccccccc.", "..m....m.."];
const BOARD = ["TTTTTTTTTTTT", "aaaaaaaaaaaa", "..m......m.."];
const PLATE = [".MM.MM.MM.", "MMQMMQMMQ.", "nnnnnnnnnn"];
const BALL = [".yyu.", "yyuuy", "yuuyy", "uuyyy", ".yyy."];
const NOTE = ["...k.", "...kk", "...k.", ".kkk.", ".kk.."];
const NAPKIN = ["nnn", "ngn", "nnn"];
// frames: 0 a wisp, 1 a puff, 2 steam
const SMOKE = [
  [".........", "...zz....", "..zzzzz..", "..zzzYz..", "...zYYY..", "....YY...", "........."],
  ["...zzz...", ".zzzzzzz.", "zzzzzzzzz", "zzzzzYzzz", ".zzYzYYzY", "..YYYYYY.", "....YY..."],
  [".........", "...ZZ....", "..ZZZZ...", ".ZZZZZZ..", ".ZZZZZZ..", "..ZZZZ...", "...ZZ...."],
];
const ZED = ["kkkk", "..k.", ".k..", "kkkk"];

// ---- the grill, 22 × 16: a small charcoal box on four straight legs, a metal
// grate, the mici in a row on it. Frames: 0 cold and bare, 1 lit and bare, 2
// raw mici, 3 browning, 4 brown, 5 the lid on, 6 cold under snow, 7 lit under
// snow. A mic: a lighter back, a darker belly.
const G0 = [...rows(22, 6), ".mmmmmmmmmmmmmmmmmmmm.", "..cccccccccccccccccc..", "..cccccccccccccccccc..", "...cccccccccccccccc...",
  "....m............m....", "....m............m....", "....m............m....", "....m............m....", "...mm............mm...", "......................"];
const G1 = fr(G0, { 7: "..cEcyEccEcyccEccEyc..", 8: "..ccEccccycEccccEccc.." });
const mici = (g, back, belly) => [2, 7, 12, 17].reduce((out, x) => stamp(out, [back.repeat(3), belly.repeat(3)], x, 4), g);
const LID = { 2: ".........kkkk.........", 3: "......cccccccccc......", 4: "...cccccccccccccccc...", 5: "..cccccccccccccccccc.." };
const snowRim = (g) => fr(g, { 6: ".nnnnnnnnnnnnnnnnnnnn." });
const GRILL = [G0, G1, mici(G1, "P", "C"), mici(G1, "M", "Q"), mici(G1, "Q", "a"), fr(G0, LID), snowRim(G0), snowRim(G1)];
const GF = { cold: 0, lit: 1, raw: 2, brown: 3, done: 4, lid: 5, snowCold: 6, snow: 7 };

// ---- the folding table, 26 × 16, crossed legs. Frames: 0 bare, 1 laid (the
// bread and the bottle), 2 with a plate of mici, 3 the plate empty, 4–7 the
// same with snow lying between the things.
const TB = [...rows(26, 6), "TTTTTTTTTTTTTTTTTTTTTTTTTT", "aaaaaaaaaaaaaaaaaaaaaaaaaa",
  ".....m..............m.....", "......mm..........mm......", "........mm......mm........", "..........mm..mm..........", "............mm............",
  ".........mmm..mmm.........", "......mmm........mmm......", ".....mm............mm....."];
const BOTTLE = [".B.", ".B.", "BBB", "BnB", "BBB", "BBB"];
const BREAD = [".llll.", "llylly", "bbbbbb"];
const TABLE1 = stamp(stamp(TB, BOTTLE, 21, 0), BREAD, 2, 3);
const TABLES = [TB, TABLE1, stamp(TABLE1, PLATE, 9, 3), stamp(TABLE1, PLATE.slice(2), 9, 5)];
const TABLE = [...TABLES, ...TABLES.map((t) => fr(t, { 5: t[5].replace(/\./g, "n") }))];
const TF = { bare: 0, laid: 1, full: 2, empty: 3, snow: 4 };

// ---- the blanket, 36 × 10: ochre and plum stripes, seen a little from above
// (wider towards the front). Frames: 0 spread, 1 rolled, 2 with a little
// speaker and two racks of tiles (the board game), 3 the same with one more
// tile down, 4 snow on it, 5 rolled and wet, under a plain sheet.
const BL = [...rows(36, 5), ...Array.from({ length: 5 }, (_, y) => {
  const n = 4 - y, w = 36 - 2 * n;
  return ".".repeat(n) + Array.from({ length: w }, (_, x) => ((((x + 0.5) / w) * 6) % 1 < 0.64 ? "S" : "V")).join("") + ".".repeat(n);
})];
const SPEAKER = [".mmmm.", "mccccm", "mcmmcm", "mcmmcm", "mccccm"];
const RACK = ["nkrn", "aaaa"];
const GAME = stamp(stamp(stamp(stamp(BL, SPEAKER, 15, 1), RACK, 12, 6), RACK, 20, 6), ["nrn"], 14, 9);
const BLANKET = [
  BL,
  stamp(rows(36, 10), ROLL, 13, 5),
  GAME,
  stamp(GAME, ["nkn"], 18, 9),
  fr(BL, { 5: "....nnnnnnnnnnnnnnnnnnnnnnnnnnnn....", 6: "...nnnnnnnVnnnnnnnnnnnnnnnnSSnnnn...", 7: "..nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn.." }),
  stamp(rows(36, 10), ["..gggggggg..", ".gSSVSSVSSg.", "gSVVSSVVSSVg", "gggggggggggg"], 12, 5),
];
const BF = { spread: 0, rolled: 1, game: 2, move: 3, snow: 4, wet: 5 };

// ---- the grass under the camp, a tile of 24 × 6 along the card's top edge:
// uneven tips, then the lawn; white tips in snow; darker from dusk to dawn.
const GRASS = ["..L......L.....L........", ".LF..L..LF..L..FL...L..L", "FLFLFFLFFLFLFFLFLFLFFLFF", "FFFFIFFFFFFIFFFFFFIFFFFF", "FIFFFFFFIFFFFFIFFFFFFFIF", "IIFIIIFIIIIFIIIIFIIIFIII"];
const GRASS_SNOW = fr(GRASS, { 0: "..n......n.....n........", 1: ".nn..n..nn..n..nn...n..n", 2: "nnnnnnnnnnnnnnnnnnnnnnnn", 3: "nnnnFnnnnnnFnnnnnnFnnnnn", 4: "nInnnnFnnnnnnnInnnnnFnnn" });

// ---- the coast: a ribbon of sea, a strip of sand, a striped beach umbrella,
// a towel, a gull.
const WAVES = ["................", "....nn..........", "..qqqqnn....qq..", "qqqqqqqqqqqqqqqq", "qqqRqqqqqqqRqqqq", "RqqqqqqRqqqqqqRq", "qRqqqqqqqRqqqqqq", "qqqqRqqqqqqqRqqq"];
const SAND = ["XXXXXXXXXXXXXXXX", "XXXXXxXXXXXXXXXX", "XXXXXXXXXXXXxXXX", "XxXXXXXXXXXXXXXX", "XXXXXXXXxXXXXXXX", "XXXXXXXXXXXXXXXx"];
const PARASOL = [
  "..........aa..........", ".......OOnnnnOO.......", "....OOOOnnnnnnOOOO....", "..nOOOOnnnnnnnnOOOOn..", ".nnOOOnnnnOOnnnnOOOnn.", "nnOOOOnnnOOOOnnnOOOOnn", "nnOOOnnnnOOOOnnnnOOOnn",
  ...Array(13).fill("..........aa.........."),
];
const TOWEL = ["uununuununuununuununuun", "nnununnununnununnununnu"];
const GULL = [["n.....n", ".n...n.", "..nnny.", "......."], [".......", "..nnny.", ".n...n.", "n.....n"]];
const NIGHT = { ...UM_PAL, X: "#8d7c5c", x: "#776747", q: "#2d5f7d", R: "#1f4560", n: "#c8d2dc", F: "#47763f", I: "#325a34", L: "#679455" };
const FOG = { ...UM_PAL, q: "#a9c3cc", R: "#8fabb6" };

const ART = {
  man: { frames: MAN, pal: UM_PAL }, manSnow: { frames: snowOf(MAN), ring: false, pal: UM_PAL }, manShades: { frames: shadesOf(MAN), ring: false, pal: UM_PAL },
  woman: { frames: WOMAN, pal: UM_PAL }, womanSnow: { frames: snowOf(WOMAN), ring: false, pal: UM_PAL }, womanShades: { frames: shadesOf(WOMAN), ring: false, pal: UM_PAL },
  kid: { frames: KID, pal: UM_PAL }, kidSnow: { frames: snowOf(KID), ring: false, pal: UM_PAL }, kidShades: { frames: shadesOf(KID), ring: false, pal: UM_PAL },
  she: { frames: SHE, pal: UM_PAL }, sheShades: { frames: shadesOf(SHE), ring: false, pal: UM_PAL },
  he: { frames: HE, pal: UM_PAL }, heShades: { frames: shadesOf(HE), ring: false, pal: UM_PAL },
  roll: { frames: [ROLL], pal: UM_PAL }, kit: { frames: [KIT], pal: UM_PAL }, board: { frames: [BOARD], pal: UM_PAL },
  plate: { frames: [PLATE], pal: UM_PAL }, ball: { frames: [BALL], pal: UM_PAL },
  grill: { frames: GRILL, pal: UM_PAL }, table: { frames: TABLE, pal: UM_PAL }, blanket: { frames: BLANKET, pal: UM_PAL },
  smoke: { frames: SMOKE, ring: false, pal: UM_PAL }, napkin: { frames: [NAPKIN], pal: UM_PAL },
  note: { frames: [NOTE], ring: false, pal: UM_PAL }, noteLight: { frames: [NOTE.map((r) => r.replace(/k/g, "n"))], pal: UM_PAL },
  zed: { frames: [ZED], ring: false, pal: UM_PAL }, zedLight: { frames: [ZED.map((r) => r.replace(/k/g, "n"))], pal: UM_PAL },
  waves: { frames: [WAVES], ring: false, pal: UM_PAL }, wavesNight: { frames: [WAVES], ring: false, pal: NIGHT }, wavesFog: { frames: [WAVES], ring: false, pal: FOG },
  sand: { frames: [SAND], ring: false, pal: UM_PAL }, sandNight: { frames: [SAND], ring: false, pal: NIGHT },
  grass: { frames: [GRASS], ring: false, pal: UM_PAL }, grassNight: { frames: [GRASS], ring: false, pal: NIGHT }, grassSnow: { frames: [GRASS_SNOW], ring: false, pal: UM_PAL },
  parasol: { frames: [PARASOL], pal: UM_PAL }, towel: { frames: [TOWEL], pal: UM_PAL }, speaker: { frames: [SPEAKER], pal: UM_PAL },
  gull: { frames: GULL, pal: UM_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const wetOf = (ctx) => ctx.family === "rain" || ctx.family === "storm";
const wildOf = (ctx) => WILD(ctx.family);
// Nobody sits down in rain, a storm, snow or a freeze.
const noSit = (ctx) => wetOf(ctx) || ctx.family === "snow" || ctx.band === "freezing";
// The coast takes turns by day and at dusk, in weather a beach can stand.
const noCoast = (ctx) => wetOf(ctx) || wildOf(ctx) || ctx.family === "snow" || ctx.band === "freezing";
// The grill's frame for its state (cold, lit, raw, brown, done, shut: the lid
// on): a storm and the exceptional keep the lid on, rain too except while he
// turns (turn: true); snow on its rim.
function grillFrame(ctx, state, turn = false) {
  if (state === "shut" || wildOf(ctx) || (ctx.family === "rain" && !turn)) return GF.lid;
  if (ctx.family === "snow") return state === "cold" ? GF.snowCold : state === "lit" ? GF.snow : GF[state];
  return GF[state] != null ? GF[state] : GF.cold;
}
const tableFrame = (ctx, state) => (TF[state] || 0) + (ctx.family === "snow" ? TF.snow : 0);
// Wet: rolled up under a sheet; else rolled stays rolled; snow covers it.
function blanketFrame(ctx, state) {
  if (wetOf(ctx)) return BF.wet;
  if (state === "rolled") return BF.rolled;
  if (ctx.family === "snow") return BF.snow;
  return BF[state] != null ? BF[state] : BF.spread;
}
const burning = (state) => state !== "cold";
// Smoke: none from cold coals or in a storm, a thin one from under the lid;
// steam in the rain; it drifts with the wind and hangs fainter in fog.
function smokeOf(ctx, state) {
  const w = windOf(ctx);
  return { on: burning(state) && !wildOf(ctx), steam: w === 0, every: state === "shut" ? 1300 : state === "lit" ? 800 : 600, drift: [0, 5, 18, 0][w], ms: ctx.band === "hot" ? 3600 : 3000, op: ctx.family === "fog" ? 0.6 : 0.95, max: 5 };
}
const grillGlow = (ctx, state) => burning(state) && !wildOf(ctx) && lampsLit(ctx);
const sitMs = (ctx) => (ctx.band === "cold" ? 2000 : ctx.band === "warm" || ctx.band === "hot" ? 4500 : 3200);

// The scene of the time of day (the sun's, never the clock's).
function sceneAt(ctx) {
  if (smallHours(ctx)) return "early";
  if (ctx.phase === "dawn") return "arrive";
  if (ctx.phase === "morning") return "grill";
  if (ctx.phase === "dusk") return "music";
  if (ctx.phase === "night") return "home";
  return "feast";
}
// → { scene, opener?, grill, table, blanket }: the camp's scene and the coast
// in turns (opener plays first: the camp, in the heat the coast, the
// lid on the grill meanwhile), and each thing's state when the camp is first seen (null: not there yet, "none":
// carried in). A storm finds the grill standing, its lid on.
const START = {
  early: { grill: null, table: null, blanket: "none" },
  arrive: { grill: "none", table: "none", blanket: "none" },
  grill: { grill: "raw", table: "bare", blanket: "spread" },
  feast: { grill: "done", table: "laid", blanket: "spread" },
  music: { grill: "lit", table: "full", blanket: "game" },
  home: { grill: "shut", table: "bare", blanket: "spread" },
};
function plan(ctx) {
  const at = sceneAt(ctx), s = START[at], here = (v) => (v == null || v === "none" ? null : v);
  const things = wildOf(ctx) && at !== "home" ? { grill: "shut", table: here(s.table) && "bare", blanket: here(s.blanket) } : s;
  if (!(at === "grill" || at === "feast" || at === "music") || noCoast(ctx)) return { ...things, scene: at };
  return { ...things, ...(ctx.band === "hot" ? { grill: "shut", opener: "coast", scene: at } : { opener: at, scene: "coast" }) };
}
// What he does at the grill, from the state he finds it in: the mici on it go
// on browning, an empty or closed one gets raw ones.
const batchOf = (state) => ({ done: ["done"], brown: ["brown", "done"] })[state] || ["raw", "raw", "brown", "done"];
// What sequence `step` of a window plays: its opener first, then in turns.
const turnOf = (P, step) => (P.opener && step % 2 === 0 ? P.opener : P.scene);

// ---- the camp on the cards
const GRILL_W = 52, GRILL_H = 66, TABLE_W = 56, TABLE_H = 36, BLANKET_W = 76, BLANKET_H = 24;
const PAD = 26, THINGS = ["grill", "table", "blanket"];
// How far (px) a playing or dancing figure's middle keeps from the grill's
// edge, and how far two figures stand apart.
const FIRE_GAP = 40, APART = 34;
// The camp card is the widest platform; all three on it when it is wide
// enough, else on the nearest cards. Kept by card element for the window.
function layout(st, cards) {
  const L0 = st.lay, has = (el) => !el || cards.some((c) => c.el === el);
  if (L0 && L0.grill && has(L0.grill) && has(L0.table) && has(L0.blanket)) return L0;
  const ok = cards.filter((c) => c.top < innerHeight * 0.85);
  const main = blankFirst(ok.filter((c) => c.width >= 90).sort((a, b) => b.width - a.width || a.top - b.top), { w: GRILL_W, up: GRILL_H - 2 })[0];
  const L = { grill: null, table: null, blanket: null, at: { grill: 0.5, table: 0.5, blanket: 0.5 } };
  if (!main) return (st.lay = L);
  const mid = (c) => [c.left + c.width / 2, c.top];
  const dist = (c) => { const [x, y] = mid(c), [x0, y0] = mid(main); return Math.hypot(x - x0, (y - y0) * 1.5); };
  const near = (w, not) => ok.filter((c) => c.width >= w && !not.includes(c.el)).sort((a, b) => dist(a) - dist(b))[0] || null;
  L.grill = main.el;
  if (main.width >= 330) return (st.lay = Object.assign(L, { table: main.el, blanket: main.el, at: { blanket: 0.86, table: 0.1, grill: 0.5 } }));
  if (main.width >= 220) {
    Object.assign(L, { table: main.el, at: { grill: 0.8, table: 0.2, blanket: 0.5 } });
    const b = near(110, [main.el]);
    if (b) L.blanket = b.el;
    return (st.lay = L);
  }
  const t = near(90, [main.el]);
  if (t) L.table = t.el;
  const b = near(110, [main.el, L.table]);
  if (b) L.blanket = b.el;
  return (st.lay = L);
}
function glowIn(box, size, x, y) {
  box.el.insertAdjacentHTML("afterbegin", `<div class="gw" style="position:absolute;inset:0">${glowHtml(size, x, y)}</div>`);
  box.el.firstChild.firstChild.animate([{ opacity: 0.35 }, { opacity: 0.6 }], { duration: 3000, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
}
const GX = 2, GY = GRILL_H - 32, COALS = { x: GX + 22, y: GY + 12 };
const DRAW = {
  grill: (S, box) => {
    const ctx = box.ctx || {}, state = box.data.state;
    box.el.innerHTML = state === "none" ? "" : `${frameHtml(S.grill, grillFrame(ctx, state, box.data.turn), GX, GY, { cls: "pic" })}<div class="smk" style="position:absolute;inset:0;opacity:${smokeOf(ctx, state).op}"></div>`;
    if (state !== "none" && grillGlow(ctx, state)) glowIn(box, 40, COALS.x, COALS.y + 4);
  },
  table: (S, box) => { box.el.innerHTML = box.data.state === "none" ? "" : frameHtml(S.table, tableFrame(box.ctx || {}, box.data.state), 0, TABLE_H - 34, { cls: "pic" }); },
  blanket: (S, box) => { box.el.innerHTML = box.data.state === "none" ? "" : frameHtml(S.blanket, blanketFrame(box.ctx || {}, box.data.state), 0, 0, { cls: "pic" }); },
};
// (the blanket lies further into the grass than the things on legs stand)
const SIZE = { grill: [GRILL_W, GRILL_H, 2], table: [TABLE_W, TABLE_H, 2], blanket: [BLANKET_W, BLANKET_H, 7] };
function campDecor(run, st, S, kind, state) {
  return run.decorate({
    id: `unu-mai-${kind}`, zone: "centre-top", w: SIZE[kind][0], h: SIZE[kind][1], inset: 6, sink: SIZE[kind][2], at: 0.5, data: { state },
    // the smoke drifts, and the others keep off the fire
    ...(kind === "grill" ? { reach: { t: 0, l: 20, r: 20 } } : {}),
    pick: (cards, d) => {
      const L = layout(st, cards), c = L[kind] && cards.find((k) => k.el === L[kind]);
      d.at = L.at[kind];
      return c ? [c] : [];
    },
    draw: (box) => { box.el.dataset.state = box.data.state; DRAW[kind](S, box); },
    grow: fadeIn,
  });
}
// The grass along the top of the camp's cards, under everything else.
function lawn(run, st, S) {
  return edgeStrip(run, "unu-mai-grass", {
    h: S.grass.h, inset: 5, sink: 7,
    pick: (cards) => { const L = layout(st, cards); return cards.filter((c) => THINGS.some((k) => L[k] === c.el)); },
    sprite: (box) => { const ctx = box.ctx || {}; return ctx.family === "snow" ? S.grassSnow : ctx.dark || ctx.phase === "dusk" || ctx.phase === "night" ? S.grassNight : S.grass; },
  });
}
// A thing of the camp to another state (and, for the grill, the lid off while
// he turns): the frame in place, or a redraw when it appears or a glow does.
function setThing(run, st, S, kind, state, turn = false) {
  const d = st[kind];
  if (!d || d.dead) return;
  const ctx = run.ctx(), was = d.data.state, b = firstBox(d), pic = b && b.el.querySelector(".pic");
  d.data.state = state;
  if (kind === "grill") d.data.turn = turn;
  if (pic && was !== "none" && state !== "none" && (kind !== "grill" || grillGlow(ctx, was) === grillGlow(ctx, state))) {
    const f = kind === "grill" ? grillFrame(ctx, state, turn) : kind === "table" ? tableFrame(ctx, state) : blanketFrame(ctx, state);
    b.el.dataset.state = state;
    setFrame(pic, S[kind], f);
  } else {
    DECOR.redraw(d);
    const nb = was === "none" && firstBox(d);
    if (nb) run.fx(nb.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: "ease-out" });
  }
}
// The state a thing of the camp is in ("none": to be carried in), or null.
const stateOf = (st, kind) => (st[kind] && !st[kind].dead && !st[kind].leaving ? st[kind].data.state : null);
// Steady smoke over the grill: wisps and puffs rise and fade, a few at a time.
function smokeLoop(run, st, S) {
  let n = 0;
  const tick = () => {
    if (run.dead) return;
    const d = st.grill, b = firstBox(d), ctx = run.ctx(), s = stateOf(st, "grill"), sm = smokeOf(ctx, s && s !== "none" ? s : "cold");
    const pool = b && DECOR.state === "shown" && sm.on ? b.el.querySelector(".smk") : null;
    if (pool && pool.childElementCount < sm.max) {
      n++;
      rise(run, pool, S.smoke, COALS.x + ((n * 7) % 17) - 8, COALS.y - 4, { up: 34, ms: sm.ms, dx: sm.drift + ((n * 3) % 5) - 2, frame: sm.steam ? 2 : s === "shut" ? 0 : n % 2, cls: sm.steam ? "steam" : "wisp" });
    }
    run.later(sm.every, tick);
  };
  run.later(400, tick);
}

// ---- the people
const KINDS = {
  griller: { name: "griller", sprite: "man", umbrella: [6, -12], mouth: [6, 12], snow: "manSnow", shades: "manShades" },
  mother: { sprite: "woman", umbrella: [6, -14], mouth: [6, 12], snow: "womanSnow", shades: "womanShades" },
  child: { sprite: "kid", umbrella: [0, -18], mouth: [4, 10], snow: "kidSnow", shades: "kidShades" },
  "young-woman": { sprite: "she", umbrella: [6, -14], mouth: [6, 12], shades: "sheShades" },
  "young-man": { sprite: "he", umbrella: [6, -12], mouth: [6, 12], shades: "heShades" },
};
// What each carries: a picture pinned at x, y on its frame (the child's lower).
const PROPS = { roll: [14, 16], kit: [14, 20], board: [8, 14], plate: [16, 14], ball: [8, 8] };
const propAt = (who, prop) => (who !== "child" ? PROPS[prop] : { roll: [6, 12], plate: [10, 10] }[prop] || PROPS[prop]);
const give = (run, S, a, prop, small = false) => run.wear(a.el, S[prop], ...propAt(small ? "child" : "", prop), prop);
function dressAs(run, S, kind, look, prop) {
  return (el) => {
    const k = KINDS[kind];
    if (prop) run.wear(el, S[prop], ...propAt(kind, prop), prop);
    LOOKS.dress(run, el, look, { umbrella: k.umbrella, strips: { snow: k.snow && S[k.snow], shades: S[k.shades] }, glow: 80, mouth: k.mouth });
  };
}
// The place for a figure's middle nearest to `want` between l and r: off the
// spans `off` ([from, to]) and `gap` px from everybody in `taken`; without
// one, the least bad (the spans count more than the people).
function placeFor(want, { l, r, off = [], taken = [], gap = APART }) {
  let best = want, top = -Infinity;
  for (let x = Math.ceil(l); x <= r; x++) {
    const deep = off.reduce((m, [a, b]) => m + Math.max(0, Math.min(x - a, b - x)), 0), close = taken.reduce((m, t) => m + Math.max(0, gap - Math.abs(x - t)), 0);
    const score = -(deep * 3 + close) * 1000 - Math.abs(x - want);
    if (score > top) { top = score; best = x; }
  }
  return best;
}
// The longest stretch of l…r free of the spans `off`: [from, to] or null.
function openIn(l, r, off) {
  let best = null, a = l;
  for (const [f, t] of [...off, [r, r]].sort((p, q) => p[0] - q[0])) {
    if (Math.min(f, r) - a > (best ? best[1] - best[0] : 0)) best = [a, Math.min(f, r)];
    a = Math.max(a, t);
  }
  return best;
}
// The camp's cards as a route, one leg across each, in the order they lie
// from `side`; nobody drops in on, or by, the grill or on the table.
// undefined: the toolkit's own route; null: no cards.
function campLegs(st, cards, side) {
  if (cards.length < 2) return null;
  const boxes = THINGS.map((k) => (stateOf(st, k) ? firstBox(st[k]) : null)).filter(Boolean);
  const cs = [...new Set(boxes.map((b) => b.card.el))].map((el) => cards.find((c) => c.el === el)).filter(Boolean);
  if (!cs.length) return undefined;
  cs.sort((a, b) => side * (a.left + a.width / 2 - (b.left + b.width / 2)));
  return cs.map((c) => {
    const L = cardLeg(c, side, PAD);
    const off = ["grill", "table"].map((k) => stateOf(st, k) && firstBox(st[k])).filter((b) => b && b.card.el === c.el).map((b) => { const by = b.w === GRILL_W ? FIRE_GAP : 14; return [b.x - by, b.x + b.w + by]; });
    const at = (x) => placeFor(x, { l: c.l + 14, r: c.r - 14, off });
    return Object.assign(L, { x0: at(L.x0), x1: at(L.x1) });
  });
}
// The stage: a mark { g (leg), x, l, r } for each thing on the cards, the
// places beside them, and the moves between them along the legs.
function camp(st, C, legs, list) {
  const n = legs.length - 1;
  const mark = (k) => {
    const b = stateOf(st, k) && firstBox(st[k]), g = b ? legOnCard(legs, b.card.el) : -1;
    return g < 0 ? null : { g, x: b.x + b.w / 2, l: b.x, r: b.x + b.w };
  };
  const W = { legs, G: mark("grill"), T: mark("table"), B: mark("blanket") };
  const ends = (g) => { const L = legs[g], c = L.c; return c ? { l: c.l + 14, r: c.r - 14 } : { l: Math.min(L.x0, L.x1), r: Math.max(L.x0, L.x1) }; };
  W.ends = ends;
  const span = (p, g, by) => (p && p.g === g ? [[p.l - by, p.r + by]] : []);
  const on = (list, g) => list.filter((p) => p && p.g === g).map((p) => p.x);
  // near p, clear of the fire and the table, and of the places given away
  W.place = (p, taken = [], fire = FIRE_GAP) => ({ g: p.g, x: placeFor(p.x, { ...ends(p.g), off: [...span(W.G, p.g, fire), ...span(W.T, p.g, 8)], taken: on(taken, p.g) }) });
  // right beside the thing p, gap px from its edge, on the side with more
  // room (at the table for all three: well off the fire, the blanket is no bar)
  W.by = (p, gap) => {
    const { l, r } = ends(p.g), off = [W.G, W.T, p !== W.T && W.B].filter((q) => q && q !== p && q.g === p.g).map((q) => (p === W.T ? { x: q.x, l: q.l - FIRE_GAP, r: q.r + FIRE_GAP } : q));
    const room = (d) => { let e = d > 0 ? r - p.r : p.l - l; for (const q of off) if ((q.x - p.x) * d > 0) e = Math.min(e, d > 0 ? q.l - p.r : p.l - q.r); return e; };
    const d = room(1) > room(-1) ? 1 : -1;
    return { g: p.g, x: Math.min(r, Math.max(l, d > 0 ? p.r + gap : p.l - gap)) };
  };
  // an end of the blanket: s 1 its right one, -1 its left one
  W.seat = (p, s) => { const { l, r } = ends(p.g); return { g: p.g, x: Math.min(r, Math.max(l, p.x + s * 25)) }; };
  // the longest stretch for a ball game: { g, l, r } or null
  W.open = () => legs.reduce((best, L, g) => {
    const { l, r } = ends(g), s = openIn(l, r, [...span(W.G, g, FIRE_GAP), ...span(W.T, g, 10), ...span(W.B, g, 14)]);
    return s && s[1] - s[0] > (best ? best.r - best.l : 0) ? { g, l: s[0], r: s[1] } : best;
  }, null);
  // how far along the route a place is
  W.far = (p) => p.g * 1e5 + (p.x - legs[p.g].x0) * legDir(legs[p.g]);
  // who comes first: the one who goes furthest, so nobody walks through
  // another → a Map actor → ms to wait
  W.lags = (pairs) => new Map(pairs.slice().sort((a, b) => W.far(b[1]) - W.far(a[1])).map(([a], i) => [a, i * 900]));
  W.face = (a, p) => Math.sign(p.x - a.x) || a.d;
  W.go = async (a, p) => {
    while (a.g !== p.g) {
      const up = p.g > a.g, L = legs[a.g], N = legs[a.g + (up ? 1 : -1)];
      if (!(await C.walk(a, L, up ? L.x1 : L.x0))) return false;
      const x = up ? N.x0 : N.x1;
      if (!(await C.jump(a, x, N.y, 30 + Math.abs(x - a.x) * 0.15))) return false;
      C.land(a, N);
      a.g += up ? 1 : -1;
    }
    if (!(await C.walk(a, legs[a.g], p.x))) return false;
    C.pose(a, 0);
    return true;
  };
  // drop in at the route's start (back: at its end), `lag` ms later, and to p
  W.come = async (a, p, lag = 0, back = false) => {
    if (lag && !(await C.wait(lag))) return false;
    const g = back ? n : 0, L = legs[g];
    a.g = g;
    return (await C.drop(a, L, back ? L.x1 : L.x0, legDir(L) * (back ? -1 : 1))) && W.go(a, p);
  };
  // The way out: on at the route's end, or back at its start when the grill
  // stands in the way there, so nobody leaps over it.
  const on1 = !(W.G && W.G.g === n && (W.G.x - legs[n].x1) * legDir(legs[n]) > 0), L1 = legs[on1 ? n : 0], out = legDir(L1) * (on1 ? 1 : -1);
  const { l: l1, r: r1 } = ends(on1 ? n : 0), end = { g: on1 ? n : 0, x: out > 0 ? r1 - PAD / 2 : l1 + PAD / 2 };
  W.out = out;
  W.leave = async (a) => (await W.go(a, end)) && C.exit(a, out);
  // off they go, the one nearest the way out first
  W.leaveAll = async () => (await Promise.all(list.slice().sort((a, b) => (W.far(b) - W.far(a)) * (on1 ? 1 : -1)).map((a, i) => C.wait(i * 300).then((ok) => ok && W.leave(a))))).every(Boolean);
  // along the cards and off again, one behind the other
  W.pass = async () => (await Promise.all(list.map((a, i) => W.come(a, { g: n, x: legs[n].x1 }, i * 900).then((ok) => ok && C.exit(a, legDir(legs[n])))))).every(Boolean);
  return W;
}
// A scene on the camp's cards: script(C, A, W) with the actors by name;
// without cards they walk along the bottom edge with what they carry.
function scene(run, st, S, ctx, side, who, script) {
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, speed = 70 * k;
  const legs = campLegs(st, DECOR.forPass(run.owner), side);
  return castPass(run, { side, legs, speed, cycle: 480 / k, halt: (C) => C.actors.forEach((a) => C.pose(a, FR.jump)) }, async (C, route) => {
    const A = {};
    for (const [name, prop] of who) A[name] = C.actor(S[KINDS[name].sprite], KINDS[name].name || name, { dress: dressAs(run, S, name, look, prop), cycle: name === "child" ? 400 / k : 480 / k });
    const list = who.map(([name]) => A[name]);
    if (!route) return Promise.all(list.map((a, i) => C.wait(i * 900).then((ok) => ok && C.stroll(a, side, Math.min(16000, ((C.vw + 80) / speed) * 1000)))));
    const W = camp(st, C, route, list);
    return W.G || W.T || W.B ? script(C, A, W) : W.pass();
  });
}

// ---- the scenes of the camp
const family = (ball) => [["griller"], ["mother"], ["child", ball && "ball"]];
const all = async (...ps) => (await Promise.all(ps)).every(Boolean);
// At the grill: tongs down with the lid off, then a step back, once for each
// of `states`, the mici a shade browner each time.
async function turning(run, st, S, C, a, d, states) {
  for (const s of states) {
    C.pose(a, FR.tongs, d);
    setThing(run, st, S, "grill", s, true);
    if (!(await C.wait(700))) return false;
    C.pose(a, 0, d);
    setThing(run, st, S, "grill", s, false);
    if (!(await C.wait(700))) return false;
  }
  return true;
}
// He puts the lid on: nobody walks away from an open fire.
async function shut(run, st, S, C, a, d) {
  C.pose(a, FR.give, d);
  setThing(run, st, S, "grill", "shut");
  if (!(await C.wait(500))) return false;
  C.pose(a, 0, d);
  return true;
}
// A napkin the wind takes off the table.
function napkin(run, st, S) {
  const b = firstBox(st.table);
  if (b && windOf(run.ctx()) === 2) rise(run, b.el, S.napkin, TABLE_W / 2, TABLE_H - 20, { dx: 34, up: 14, ms: 2200, cls: "napkin" });
}
const BALL_MARK = { attrs: 'data-um="ball"' };
// The child throws the ball up and catches it, `n` times; in the wet, the
// snow or a freeze it only hops.
async function ballUp(run, S, C, ctx, kid, n) {
  if (noSit(ctx)) return C.hold([[kid, [FR.hop, 0]]], n * 900);
  propDrop(kid, "ball");
  for (let i = 0; i < n; i++) {
    C.pose(kid, FR.hop);
    const from = { x: kid.x + 4 * kid.d, y: kid.y - 22 };
    if (!(await C.toss(S.ball, 0, from, { x: from.x + 1, y: from.y }, 30, 900, BALL_MARK))) return false;
  }
  C.pose(kid, 0);
  give(run, S, kid, "ball");
  return true;
}
// The small hours: he comes first to keep the spot, rolls the blanket out,
// sits and dozes, then goes back for the rest; the blanket stays.
function early(run, st, S, ctx, side) {
  const carries = stateOf(st, "blanket") === "none";
  return scene(run, st, S, ctx, side, [["griller", carries && "roll"]], async (C, A, W) => {
    const g = A.griller, B = W.B;
    if (!B) return W.pass();
    if (carries) {
      const by = W.by(B, 4);
      if (!(await W.come(g, by))) return false;
      C.pose(g, FR.kneel, W.face(g, B));
      if (!(await C.wait(700))) return false;
      propDrop(g, "roll");
      setThing(run, st, S, "blanket", "rolled");
      if (!(await C.wait(700))) return false;
      if (!noSit(ctx)) setThing(run, st, S, "blanket", "spread");
    } else if (!(await W.come(g, W.place(B)))) return false;
    if (noSit(ctx)) { C.pose(g, 0); return (await C.wait(2200)) && W.leave(g); }
    if (!(await W.go(g, { g: B.g, x: B.x }))) return false;
    C.pose(g, FR.mSit);
    for (let i = 0; i < 3; i++) {
      rise(run, run.stage, ctx.dark ? S.zedLight : S.zed, g.x + 14 * g.d, g.y - 28, { dx: 6, up: 20, ms: 1800, clear: true, cls: "zed" });
      if (!(await C.wait(1500))) return false;
    }
    C.pose(g, FR.up);
    return (await C.wait(900)) && W.leave(g);
  });
}
// Dawn: he carries the grill in, she the table, the child the blanket; he
// fans the coals until they smoke. What stands already is only looked after.
function arrive(run, st, S, ctx, side) {
  const none = (k) => stateOf(st, k) === "none", kit = none("grill"), board = none("table"), roll = none("blanket");
  return scene(run, st, S, ctx, side, [["griller", kit && "kit"], ["mother", board && "board"], ["child", roll ? "roll" : !noSit(ctx) && "ball"]], async (C, A, W) => {
    const g = A.griller, f = A.mother, kid = A.child, { G, T, B } = W;
    if (!G) return W.pass();
    const at = W.by(G, 6), lay = T ? W.by(T, 10) : W.place(G, [at]), play = W.place(B || T || G, [at, lay]), lag = W.lags([[g, at], [f, lay], [kid, play]]);
    const he = async () => {
      if (!(await W.come(g, at, lag.get(g)))) return false;
      const d = W.face(g, G), fan = [[g, [FR.fanA, FR.fanB], d]];
      if (kit) {
        C.pose(g, FR.kneel, d);
        if (!(await C.wait(700))) return false;
        propDrop(g, "kit");
        setThing(run, st, S, "grill", "cold");
        if (!(await C.wait(500)) || !(await C.hold(fan, 1800, 280))) return false;
      }
      setThing(run, st, S, "grill", "lit");
      return (await C.hold(fan, 2200, 280)) && (await turning(run, st, S, C, g, d, ["lit"])) && shut(run, st, S, C, g, d);
    };
    const she = async () => {
      if (!(await W.come(f, lay, lag.get(f)))) return false;
      if (!T) return true;
      C.pose(f, FR.lay, W.face(f, T));
      if (board) {
        if (!(await C.wait(400))) return false;
        propDrop(f, "board");
        setThing(run, st, S, "table", "bare");
      }
      if (!(await C.wait(900))) return false;
      setThing(run, st, S, "table", "laid");
      C.pose(f, 0);
      return true;
    };
    const small = async () => {
      if (!(await W.come(kid, play, lag.get(kid)))) return false;
      if (!roll) return ballUp(run, S, C, ctx, kid, 4);
      if (!(await C.wait(300))) return false;
      propDrop(kid, "roll");
      setThing(run, st, S, "blanket", "rolled");
      if (!(await C.wait(800))) return false;
      if (!noSit(ctx)) setThing(run, st, S, "blanket", "spread");
      return C.hold([[kid, [FR.hop, 0]]], 1400);
    };
    return (await all(he(), she(), small())) && W.leaveAll();
  });
}
// Morning: the mici go brown, she lays the table, the child plays with the
// ball by the blanket. He puts the lid on and hands the plate to the one who is
// nearer (from the child it goes on to her, and she sets it on the table), or,
// with the fire between them, carries it over himself.
function grill(run, st, S, ctx, side) {
  return scene(run, st, S, ctx, side, family(!noSit(ctx)), async (C, A, W) => {
    const g = A.griller, f = A.mother, kid = A.child, { G, T, B } = W;
    if (!G) return W.pass();
    const at = W.by(G, 6), lay = T ? W.by(T, 10) : W.place(G, [at]), play = W.place(B || T || G, [at, lay]), lag = W.lags([[g, at], [f, lay], [kid, play]]);
    const he = async () => (await W.come(g, at, lag.get(g))) && turning(run, st, S, C, g, W.face(g, G), batchOf(stateOf(st, "grill")));
    const she = async () => {
      if (!(await W.come(f, lay, lag.get(f)))) return false;
      if (!T) return true;
      C.pose(f, FR.lay, W.face(f, T));
      if (!(await C.wait(1100))) return false;
      setThing(run, st, S, "table", "laid");
      C.pose(f, 0);
      napkin(run, st, S);
      return true;
    };
    const small = async () => (await W.come(kid, play, lag.get(kid))) && ballUp(run, S, C, ctx, kid, 5);
    if (!(await all(he(), she(), small()))) return false;
    const d = W.face(g, G);
    if (!T) return (await shut(run, st, S, C, g, d)) && W.leaveAll();
    const who = Math.sign(W.far(play) - W.far(lay)) === Math.sign(W.far(at) - W.far(play)) ? kid : f, direct = who.g === g.g && (who.x - G.x) * d < 0;
    const pass = async (a, b) => {
      C.pose(a, a === g ? FR.give : a === f ? FR.carry : 0, W.face(a, b));
      C.pose(b, b === f ? FR.carry : 0, W.face(b, a));
      if (!(await C.wait(500))) return false;
      propDrop(a, "plate");
      give(run, S, b, "plate", b === kid);
      C.pose(a, 0);
      return C.wait(200);
    };
    const near = (p, dx, x) => ({ g: p.g, x: placeFor(p.x + dx, { ...W.ends(p.g), off: [[x.l, x.r]], taken: [p.x], gap: 28 }) });
    if (direct && !(await W.go(who, near(at, -30 * d, G)))) return false;
    if (!(await shut(run, st, S, C, g, d))) return false;
    if (direct) propDrop(who, "ball");
    give(run, S, g, "plate");
    let last = f;
    if (direct) {
      if (!(await pass(g, who))) return false;
      C.pose(g, 0, d);
      if (!(who === kid ? (await W.go(kid, near(lay, -32 * W.face(f, T), T))) && (await pass(kid, f)) : await W.go(f, lay))) return false;
    } else {
      // to the side of the table he comes to first; she takes it when she is there
      const s = T.g === at.g ? Math.sign(at.x - T.x) : Math.sign(at.g - T.g) * legDir(W.legs[T.g]), there = (lay.x - T.x) * s > 0;
      const { l, r } = W.ends(T.g);
      if (!(await W.go(g, there ? near(lay, 32 * s, T) : { g: T.g, x: Math.min(r, Math.max(l, s < 0 ? T.l - 10 : T.r + 10)) }))) return false;
      if (there && !(await pass(g, f))) return false;
      if (!there) last = g;
    }
    C.pose(last, last === f ? FR.carry : FR.give, W.face(last, T));
    if (!(await C.wait(400))) return false;
    propDrop(last, "plate");
    setThing(run, st, S, "table", "full");
    return (await C.wait(900)) && W.leaveAll();
  });
}
// He carries the plate to the table, the others come from the open side of it,
// a mic each; after the meal the ball between him and the child, and she lays
// out the board game on the blanket. Without room for the two and the ball he
// sits down with her and the child throws it up alone. Rain, snow, a freeze: they eat standing and go.
function feast(run, st, S, ctx, side) {
  return scene(run, st, S, ctx, side, family(), async (C, A, W) => {
    const g = A.griller, f = A.mother, kid = A.child, { G, T, B } = W;
    if (!G) return W.pass();
    const at = W.by(G, 6), meal = T || G, serve = T ? W.by(T, 10) : W.place(G, [at]), away = Math.sign(serve.x - meal.x) || 1;
    // she takes the place on the blanket's side
    const next = B && B.g === serve.g && (B.x - serve.x) * away > 0 ? [kid, f] : [f, kid];
    const one = W.place({ g: serve.g, x: serve.x + APART * away }, [serve]), two = W.place({ g: serve.g, x: one.x + APART * away }, [serve, one]);
    if (!(await W.come(g, at)) || !(await turning(run, st, S, C, g, W.face(g, G), batchOf(stateOf(st, "grill"))))) return false;
    if (!(await shut(run, st, S, C, g, W.face(g, G)))) return false;
    give(run, S, g, "plate");
    const back = away * legDir(W.legs[serve.g]) > 0;
    const guests = all(...next.map((a, i) => C.wait(1100).then((ok) => ok && W.come(a, i ? two : one, i * 900, back))));
    if (!(await W.go(g, serve))) return false;
    C.pose(g, FR.give, W.face(g, meal));
    if (!(await C.wait(500))) return false;
    propDrop(g, "plate");
    setThing(run, st, S, "table", "full");
    C.pose(g, 0);
    if (!(await guests)) return false;
    napkin(run, st, S);
    const bite = (a, k, flip) => [a, flip ? [EAT[k][1], EAT[k][0]] : EAT[k], W.face(a, meal)];
    if (!(await C.hold([bite(g, "griller"), bite(f, "mother", true), bite(kid, "child")], sitMs(ctx), 550))) return false;
    setThing(run, st, S, "table", "empty");
    for (const a of [g, f, kid]) C.pose(a, 0);
    if (noSit(ctx)) return (await C.hold([[g, [FR.up, 0]], [f, [0, FR.dance]], [kid, [FR.hop, 0]]], 1600)) && W.leaveAll();
    // the ball and the game
    const field = W.open(), pair = field && field.r - field.l >= 84, s = W.G.g === (B || W.G).g && B && W.G.x > B.x ? -1 : 1, hers = B && W.seat(B, s), his = B && W.seat(B, -s);
    const goes = [B ? W.go(f, hers) : true];
    if (pair) {
      const half = Math.min(52, (field.r - field.l) / 2), d = g.g !== field.g ? 1 : Math.sign(kid.x - g.x) || 1;
      const x = Math.min(field.r - half, Math.max(field.l + half, g.g === field.g ? g.x + d * half : 0));
      goes.push(W.go(g, { g: field.g, x: x - d * half }), W.go(kid, { g: field.g, x: x + d * half }));
    } else if (B) goes.push(W.go(g, his), W.go(kid, W.place({ g: B.g, x: B.x - s * 72 }, [hers, his])));
    if (!(await all(...goes))) return false;
    if (B) {
      C.pose(f, FR.lay, W.face(f, B));
      if (!(await C.wait(600))) return false;
      setThing(run, st, S, "blanket", "game");
      C.pose(f, FR.wSit, W.face(f, B));
      if (!pair) C.pose(g, FR.mSit, W.face(g, B));
    }
    const tile = () => { if (B) { C.pose(f, FR.tile); setThing(run, st, S, "blanket", "move"); } return true; };
    if (!pair) return (await all(ballUp(run, S, C, ctx, kid, 4), C.wait(1800).then((ok) => ok && tile()))) && W.leaveAll();
    for (let i = 0; i < 4; i++) {
      const [from, to] = i % 2 ? [kid, g] : [g, kid];
      C.pose(from, from === kid ? FR.kick : FR.give, W.face(from, to));
      C.pose(to, to === kid ? FR.hop : FR.up, W.face(to, from));
      if (!(await C.toss(S.ball, 0, { x: from.x + 8 * from.d, y: from.y - (from === kid ? 4 : 16) }, { x: to.x + 6 * to.d, y: to.y - 18 }, 34, 850, BALL_MARK))) return false;
      if (i === 1) tile();
    }
    C.pose(g, 0);
    C.pose(kid, 0);
    return (await C.wait(600)) && W.leaveAll();
  });
}
// Notes rising from the speaker on the blanket.
function notes(run, st, S, ctx) {
  const b = firstBox(st.blanket);
  if (b) rise(run, run.stage, ctx.dark || ctx.phase === "dusk" ? S.noteLight : S.note, b.x + b.w / 2, b.y + 4, { dx: 8, up: 26, ms: 1800, clear: true, cls: "note" });
}
// Dusk: music; the two sit on the blanket over the board game, he on the side
// of the open coals, and the child dances on the other. When nobody can sit, they stay by the grill and the table.
function music(run, st, S, ctx, side) {
  if (noSit(ctx)) return grill(run, st, S, ctx, side);
  return scene(run, st, S, ctx, side, family(), async (C, A, W) => {
    const g = A.griller, f = A.mother, kid = A.child, B = W.B;
    if (!B) return W.pass();
    const s = W.G && (W.G.g === B.g ? W.G.x < B.x : W.far(W.G) < W.far(B)) ? -1 : 1, his = W.seat(B, s), hers = W.seat(B, -s), dance = W.place({ g: B.g, x: B.x - s * 72 }, [his, hers]);
    const at = W.G && W.by(W.G, 6), lag = W.lags([[g, his], [f, hers], [kid, dance]]);
    const he = async () => {
      if (stateOf(st, "grill") !== "shut" || !at) return W.come(g, his, lag.get(g));
      return (await W.come(g, at, lag.get(g))) && (await turning(run, st, S, C, g, W.face(g, W.G), ["lit"])) && W.go(g, his);
    };
    if (!(await all(he(), W.come(f, hers, lag.get(f)), W.come(kid, dance, lag.get(kid))))) return false;
    C.pose(f, FR.wSit, s);
    C.pose(g, FR.mSit, -s);
    if (stateOf(st, "blanket") === "spread") setThing(run, st, S, "blanket", "game");
    for (let i = 0; i < 8; i++) {
      notes(run, st, S, ctx);
      C.pose(kid, i % 2 ? FR.hop : 0, i % 4 < 2 ? 1 : -1);
      if (i % 3 === 1) { C.pose(f, FR.tile); setThing(run, st, S, "blanket", "move"); }
      if (i % 3 === 2) { C.pose(f, FR.wSit); setThing(run, st, S, "blanket", "game"); }
      if (!(await C.wait(850))) return false;
    }
    C.pose(kid, 0);
    C.pose(f, 0);
    if (at && (!(await W.go(g, at)) || !(await shut(run, st, S, C, g, W.face(g, W.G))))) return false;
    return W.leaveAll();
  });
}
// Evening: he puts the coals out and takes the grill, she folds the table, the
// child takes the rolled blanket; home. Once all is packed they only walk by.
const LOAD = { grill: "kit", table: "board", blanket: "roll" };
function home(run, st, S, ctx, side) {
  const got = (k) => st.done[k] && LOAD[k];
  return scene(run, st, S, ctx, st.homeward || side, [["griller", got("grill")], ["mother", got("table")], ["child", got("blanket")]], async (C, A, W) => {
    const g = A.griller, f = A.mother, kid = A.child, { G, T, B } = W, any = G || T || B;
    const at = G ? W.by(G, 6) : W.place(any), lay = T ? W.by(T, 10) : W.place(any, [at]), roll = W.place(B || any, [at, lay]), lag = W.lags([[g, at], [f, lay], [kid, roll]]);
    const pack = async (a, p, to, kind, frame) => {
      if (!(await W.come(a, to, lag.get(a)))) return false;
      if (!p) return true;
      C.pose(a, frame, W.face(a, p));
      if (kind === "grill") setThing(run, st, S, "grill", "cold");
      if (kind === "table") setThing(run, st, S, "table", "bare");
      if (kind === "blanket") setThing(run, st, S, "blanket", "rolled");
      if (!(await C.wait(1100))) return false;
      st.done[kind] = true;
      DECOR.retire(st[kind]);
      run.wear(a.el, S[LOAD[kind]], ...propAt(kind === "blanket" ? "child" : "", LOAD[kind]), LOAD[kind]);
      C.pose(a, 0);
      return C.wait(500);
    };
    if (!(await all(pack(g, G, at, "grill", FR.kneel), pack(f, T, lay, "table", FR.lay), pack(kid, B, roll, "blanket", 0)))) return false;
    st.homeward = W.out; // they walk on the same way when they pass again
    return W.leaveAll();
  });
}
// A storm, or the exceptional: he dashes out to the grill, holds the lid down
// and runs back.
function dash(run, st, S, ctx, side) {
  return scene(run, st, S, ctx, side, [["griller"]], async (C, A, W) => {
    const g = A.griller;
    if (!W.G) return W.pass();
    return (await W.come(g, W.by(W.G, 6))) && (await C.hold([[g, FR.give, W.face(g, W.G)]], 2800)) && W.leave(g);
  });
}

// ---- the coast: along the bottom of the screen, fixed to it
// One thing of the beach at x (its centre), its foot `up` px above the bottom.
function onSand(run, sp, x, up, cls) {
  const el = frameEl(sp, 0, x - sp.w / 2, 0, { cls });
  el.dataset.sfFixed = "";
  el.style.top = "auto";
  el.style.bottom = `${up}px`;
  run.stage.appendChild(el);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, fill: "forwards" });
  return el;
}
const SAND_H = 12;
function beach(run, S, ctx) {
  const sea = seaOn(run, ctx, S, { ms: windOf(ctx) >= 2 ? 900 : 2200, cls: "um-sea" });
  sea.el.style.bottom = `${SAND_H}px`;
  sea.el.style.zIndex = 0; // behind the people on the sand
  const sp = ctx.phase === "dusk" ? S.sandNight : S.sand;
  const sand = document.createElement("div");
  sand.className = "um-sand";
  sand.dataset.sfFixed = "";
  sand.style.cssText = `position:absolute;left:0;bottom:0;width:100%;height:${SAND_H}px;z-index:0;background:url(${sp.url}) repeat-x 0 0/${sp.w}px ${sp.h}px;image-rendering:pixelated`;
  run.stage.appendChild(sand);
  run.fx(sand, [{ opacity: 0 }, { opacity: 1 }], { duration: 800, fill: "forwards" });
  return { sea, sand };
}
async function coast(run, st, S, ctx, side) {
  const { sea, sand } = beach(run, S, ctx);
  const vw = innerWidth, x = Math.round(vw * (side > 0 ? 0.32 : 0.68)), things = [];
  const gull = run.actor(S.gull, "gull");
  gull.dataset.sfFixed = "";
  run.loop(gull.querySelector("img.st"), S.gull.w, 500, 2);
  const flown = cruise(run, gull, S.gull.w, S.gull.h, -side, 11000, { lift: SAND_H + 40, bob: 6 });
  try {
    const look = LOOKS.of(ctx);
    await castPass(run, { side, legs: null, speed: 70 }, async (C) => {
      const a = C.actor(S.she, "young-woman", { dress: dressAs(run, S, "young-woman", look) });
      const b = C.actor(S.he, "young-man", { dress: dressAs(run, S, "young-man", look) });
      const y = innerHeight - 4, start = side > 0 ? -30 : C.vw + 30;
      C.place(a, start, y, side);
      C.place(b, start, y, side);
      const walkTo = async (p, to, lag) => (await C.wait(lag)) && C.walk(p, null, to);
      // the one with the longer way first, coming and going
      const [la, lb] = side > 0 ? [300, 1100] : [1100, 300];
      if (!(await all(walkTo(a, x + 26, la), walkTo(b, x - 30, lb)))) return false;
      things.push(onSand(run, S.parasol, x, 4, "um-parasol"));
      C.pose(a, FR.lay, -1);
      C.pose(b, FR.give, 1);
      if (!(await C.wait(900))) return false;
      things.push(onSand(run, S.towel, x + 30, 2, "um-towel"), onSand(run, S.towel, x - 32, 2, "um-towel"), onSand(run, S.speaker, x + 58, 4, "um-speaker"));
      C.pose(a, FR.wSit, 1);
      C.pose(b, FR.mSit, -1);
      for (let i = 0; i < 6; i++) {
        rise(run, run.stage, ctx.dark || ctx.phase === "dusk" ? S.noteLight : S.note, x + 58, innerHeight - 16, { dx: 8, up: 26, ms: 1800, clear: true, cls: "note" });
        if (i === 3) C.pose(a, FR.dance, 1);
        if (i === 5) C.pose(a, FR.wSit, 1);
        if (!(await C.wait(900))) return false;
      }
      C.pose(a, 0, -side);
      C.pose(b, 0, -side);
      for (const el of things) run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" });
      if (!(await C.wait(600))) return false;
      const end = side > 0 ? -30 : C.vw + 30;
      return all(walkTo(a, end, lb - 300), walkTo(b, end, la - 300));
    });
  } finally {
    for (const el of things) el.remove();
    await flown;
    gull.remove();
    if (!run.dead) run.fx(sand, [{ opacity: 1 }, { opacity: 0 }], { duration: 800, fill: "forwards" }).finished.then(() => sand.remove(), () => sand.remove());
    await sea.remove();
  }
}
const SCENES = { early, arrive, grill, feast, music, home, coast };

// ---- one sequence
async function play(run, ctx) {
  const S = sprites();
  const st = run.um || (run.um = { step: 0, lay: null, done: {}, smoke: false });
  const step = st.step++, side = step % 2 ? -1 : 1;
  const P = plan(ctx), what = turnOf(P, step), live = (kind) => stateOf(st, kind) != null;
  // The camp stands as its first scene finds it, and keeps its state from
  // then on (drawn anew for the weather now).
  if (!st.grass) st.grass = lawn(run, st, S);
  for (const kind of THINGS) {
    if (live(kind)) setThing(run, st, S, kind, stateOf(st, kind));
    else if (P[kind] != null && !st.done[kind]) st[kind] = campDecor(run, st, S, kind, P[kind]);
  }
  if (st.grill && !st.smoke) { st.smoke = true; smokeLoop(run, st, S); }
  if (!(await run.settle(1500))) return;
  // no cards to stand on: the things are simply there
  if (what !== "coast" && !DECOR.forPass(run.owner).length) for (const kind of THINGS) if (stateOf(st, kind) === "none") setThing(run, st, S, kind, START.grill[kind]);
  if (what !== "coast" && what !== "home" && wildOf(ctx)) await dash(run, st, S, ctx, side);
  else await SCENES[what](run, st, S, ctx, side);
  await run.sleep(1200);
}

defineSeason({
  id: "unu-mai-ro",
  name: "1 Mai",
  since: "0.3.5",
  aka: ["Ziua Muncii"],
  cultures: ["romania"],
  date: DATE.fixed(5, 1),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the man at the grill", select: '[data-sf-actor="griller"]' },
    decor: { name: "the grill", id: "unu-mai-grill", min: 1 },
  },
  internals: {
    ART, MAN, WOMAN, KID, GRILL, TABLE, BLANKET, FR, GF, TF, BF, sprites,
    noSit, noCoast, grillFrame, tableFrame, blanketFrame, smokeOf, grillGlow, sitMs, sceneAt, plan, turnOf, batchOf, layout, placeFor, openIn,
  },
});

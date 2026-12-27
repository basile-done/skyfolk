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
// storm, snow, a freeze or the exceptional). Rain: umbrellas, the blanket
// stays rolled, the grill's lid on between turns. A storm or the exceptional:
// he only dashes out to the grill and back. Snow and a freeze: nobody sits.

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
  M: "#b5683c", // mici, browning
  Q: "#6b3720", // mici, brown
  B: "#2f7a4a", // the bottle
  T: "#c9a36b", // the table's wood
  S: "#d99b2b", // the blanket's ochre stripe
  V: "#8c3b4a", // the blanket's plum stripe
  z: "#c9c9c9", // smoke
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
// arms up (a stretch, a cheer), 12 reach forward (holding a plate, a ball).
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
];
// ---- the woman, 14 × 20: auburn hair in a bun, coral top, jeans, white
// sneakers. Frames: 0–3 walk, 4 jump, 5 slip, 6 carry (arms forward), 7 lay
// (bent over the table or blanket), 8 sit, 9 sit with a hand out (a tile), 10
// arms up (dancing).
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
];
// ---- the child, 10 × 14: dark hair, a blue-and-white striped shirt, shorts.
// Frames: 0–3 walk, 4 jump, 5 slip, 6 sit, 7 arms up, 8 kick.
const K_HEAD = ["...aaaa...", "..aaaaaa..", "..asssks..", "..assssss.", "...sssss..", "....sss..."];
const K_BODY = ["..uuuuuu..", ".snnnnnns.", ".suuuuuus.", "...DDDD..."];
const K_UP = ["...aaaa...", "..aaaaaa..", "..asssks..", ".sassssss.", ".u.sssss.u", ".u..sss..u", ".uuuuuuuu.", "...nnnn...", "...uuuu...", "...DDDD..."];
const K_LEGS = { stand: ["...ss.ss..", "...ss.ss..", "...nn.nn..", "..kkk.kkk."], stride: ["..ss...ss.", "..ss...ss.", "..nn...nn.", ".kkk...kkk"] };
const K_STAND = [...K_HEAD, ...K_BODY, ...K_LEGS.stand], K_WALK = [...K_HEAD, ...K_BODY, ...K_LEGS.stride];
const KID = [
  K_STAND, K_WALK, K_STAND, K_WALK,
  [...K_UP, "..ss...ss.", "..kk...kk.", B10, B10],
  [...K_HEAD, "..uuuuuu..", "snnnnnnnns", "..uuuuuu..", "...DDDD...", "..ss...ss.", ".ss.....ss", "kk......kk", B10],
  [...rows(10, 4), ...K_HEAD, "..uuuuuu..", ".snnnnnns.", "...DDDDss.", "...DDDDnkk"].slice(0, 14),
  [...K_UP, ...K_LEGS.stand],
  [...K_HEAD, ...K_BODY, "...ss.ss..", "...ss..ss.", "...nn...nk", "..kkk....k"],
];
const FR = {
  jump: 4, tongs: 6, fanA: 7, fanB: 8, mSit: 9, kneel: 10, up: 11, give: 12,
  carry: 6, lay: 7, wSit: 8, tile: 9, dance: 10,
  kSit: 6, hop: 7, kick: 8,
};
const recolour = (frames, map) => frames.map((f) => f.map((r) => r.replace(/./g, (ch) => map[ch] || ch)));
// the two at the coast: her frames in yellow with dark hair, his in blue, bare-headed
const SHE = recolour(WOMAN, { C: "y", A: "a", J: "D" }), HE = recolour(MAN, { H: "a", G: "u", D: "O" });
const snowOf = (frames) => snowTop(frames, { rel: true, maxRow: 2 });
const shadesOf = (frames) => shadesOn(frames, shadesAt([], true));

// ---- what is carried
const ROLL = [".SSVSSVSS.", "SSVVSSVVSS", "SVVSSVVSSV", ".VSSVSSVS."];
const KIT = ["..mmmmmm..", ".cccccccc.", ".cccccccc.", ".cccccccc.", "..m....m.."];
const BOARD = ["TTTTTTTTTTTT", "aaaaaaaaaaaa", "..m......m.."];
const PLATE = [".QQ.QQ.QQ.", "QQ.QQ.QQ..", "nnnnnnnnnn"];
const MIC = ["QQ.", ".QQ"];
const BALL = [".yyu.", "yyuuy", "yuuyy", "uuyyy", ".yyy."];
const NOTE = ["...k.", "...kk", "...k.", ".kkk.", ".kk.."];
const NAPKIN = ["nnn", "ngn", "nnn"];
const SMOKE = [[".zz.", "zzzz", "zmmz", ".mm."], [".ZZ.", "ZZZZ", "ZmmZ", ".mm."]];
const ZED = ["kkkk", "..k.", ".k..", "kkkk"];

// ---- the grill, 22 × 16: a small charcoal box on four straight legs, a metal
// grate, the mici in a row on it. Frames: 0 cold and bare, 1 lit and bare, 2
// raw mici, 3 browning, 4 brown, 5 the lid on, 6 cold under snow, 7 lit under
// snow.
const G0 = [...rows(22, 6), ".mmmmmmmmmmmmmmmmmmmm.", "..cccccccccccccccccc..", "..cccccccccccccccccc..", "...cccccccccccccccc...",
  "....m............m....", "....m............m....", "....m............m....", "....m............m....", "...mm............mm...", "......................"];
const G1 = fr(G0, { 7: "..cEcyEccEcyccEccEyc..", 8: "..ccEccccycEccccEccc.." });
const mici = (g, ch) => [3, 7, 11, 15].reduce((out, x) => stamp(out, [`${ch}${ch}${ch}`, `${ch}${ch}${ch}`], x, 4), g);
const LID = { 2: ".........kkkk.........", 3: "......cccccccccc......", 4: "...cccccccccccccccc...", 5: "..cccccccccccccccccc.." };
const snowRim = (g) => fr(g, { 6: ".nnnnnnnnnnnnnnnnnnnn." });
const GRILL = [G0, G1, mici(G1, "P"), mici(G1, "M"), mici(G1, "Q"), fr(G0, LID), snowRim(G0), snowRim(G1)];
const GF = { cold: 0, lit: 1, raw: 2, brown: 3, done: 4, lid: 5, snowCold: 6, snow: 7 };

// ---- the folding table, 26 × 16, crossed legs. Frames: 0 bare, 1 laid (the
// bread and the bottle), 2 with a plate of mici, 3 snow on it.
const TB = [...rows(26, 6), "TTTTTTTTTTTTTTTTTTTTTTTTTT", "aaaaaaaaaaaaaaaaaaaaaaaaaa",
  ".....m..............m.....", "......mm..........mm......", "........mm......mm........", "..........mm..mm..........", "............mm............",
  ".........mmm..mmm.........", "......mmm........mmm......", ".....mm............mm....."];
const BOTTLE = [".B.", ".B.", "BBB", "BnB", "BBB", "BBB"];
const BREAD = [".llll.", "llylly", "bbbbbb"];
const FOOD = [".QQ.QQ.QQ.", "QQ.QQ.QQ..", "nnnnnnnnnn"];
const TABLE1 = stamp(stamp(TB, BOTTLE, 21, 0), BREAD, 2, 3);
const TABLE = [TB, TABLE1, stamp(TABLE1, FOOD, 9, 3), fr(TB, { 5: "nnnnnnnnnnnnnnnnnnnnnnnnnn" })];
const TF = { bare: 0, laid: 1, full: 2, snow: 3 };

// ---- the blanket, 30 × 10: ochre and plum stripes. Frames: 0 spread, 1
// rolled, 2 with a little speaker and two racks of tiles (the board game), 3
// the same with one more tile down, 4 snow on it, 5 rolled and wet, under a
// plain sheet.
const BL = [...rows(30, 8), "SSSSVVSSSSVVSSSSVVSSSSVVSSSSVV", "VVSSSSVVSSSSVVSSSSVVSSSSVVSSSS"];
const SPEAKER = [".mmmm.", "mccccm", "mcmmcm", "mcmmcm", "mccccm"];
const RACK = ["nknrnknun", "aaaaaaaaa"];
const GAME = stamp(stamp(stamp(BL, SPEAKER, 1, 3), RACK, 8, 6), RACK, 20, 6);
const BLANKET = [
  BL,
  stamp(rows(30, 10), ROLL, 4, 6),
  GAME,
  stamp(GAME, ["nrn"], 17, 7),
  fr(BL, { 7: "..nnnnnnnn....nnnnnnnnnn..nnn.", 8: "nnnnnnnnnnnnnnnnnnnnnnnnnnnnnn" }),
  stamp(rows(30, 10), ["..gggggggg..", ".gSSVSSVSSg.", "gSVVSSVVSSVg", "gggggggggggg"], 4, 6),
];
const BF = { spread: 0, rolled: 1, game: 2, move: 3, snow: 4, wet: 5 };

// ---- the coast: a ribbon of sea, a strip of sand, a striped beach umbrella,
// a towel, a gull.
const WAVES = ["................", "....nn..........", "..qqqqnn....qq..", "qqqqqqqqqqqqqqqq", "qqqRqqqqqqqRqqqq", "RqqqqqqRqqqqqqRq", "qRqqqqqqqRqqqqqq", "qqqqRqqqqqqqRqqq"];
const SAND = ["XXXXXXXXXXXXXXXX", "XXXXXxXXXXXXXXXX", "XXXXXXXXXXXXxXXX", "XxXXXXXXXXXXXXXX", "XXXXXXXXxXXXXXXX", "XXXXXXXXXXXXXXXx"];
const SAND_SNOW = fr(SAND, { 0: "nnnnnnnnnnnnnnnn", 1: "nnnnnXnnnnnnnXnn" });
const PARASOL = [
  "..........aa..........", ".......OOnnnnOO.......", "....OOOOnnnnnnOOOO....", "..nOOOOnnnnnnnnOOOOn..", ".nnOOOnnnnOOnnnnOOOnn.", "nnOOOOnnnOOOOnnnOOOOnn", "nnOOOnnnnOOOOnnnnOOOnn",
  ...Array(13).fill("..........aa.........."),
];
const TOWEL = ["uununuununuununuununuun", "nnununnununnununnununnu"];
const GULL = [["n.....n", ".n...n.", "..nnny.", "......."], [".......", "..nnny.", ".n...n.", "n.....n"]];
const NIGHT = { ...UM_PAL, X: "#8d7c5c", x: "#776747", q: "#2d5f7d", R: "#1f4560", n: "#c8d2dc" };
const FOG = { ...UM_PAL, q: "#a9c3cc", R: "#8fabb6" };

const ART = {
  man: { frames: MAN, pal: UM_PAL }, manSnow: { frames: snowOf(MAN), ring: false, pal: UM_PAL }, manShades: { frames: shadesOf(MAN), ring: false, pal: UM_PAL },
  woman: { frames: WOMAN, pal: UM_PAL }, womanSnow: { frames: snowOf(WOMAN), ring: false, pal: UM_PAL }, womanShades: { frames: shadesOf(WOMAN), ring: false, pal: UM_PAL },
  kid: { frames: KID, pal: UM_PAL }, kidSnow: { frames: snowOf(KID), ring: false, pal: UM_PAL }, kidShades: { frames: shadesOf(KID), ring: false, pal: UM_PAL },
  she: { frames: SHE, pal: UM_PAL }, sheShades: { frames: shadesOf(SHE), ring: false, pal: UM_PAL },
  he: { frames: HE, pal: UM_PAL }, heShades: { frames: shadesOf(HE), ring: false, pal: UM_PAL },
  roll: { frames: [ROLL], pal: UM_PAL }, kit: { frames: [KIT], pal: UM_PAL }, board: { frames: [BOARD], pal: UM_PAL },
  plate: { frames: [PLATE], pal: UM_PAL }, mic: { frames: [MIC], pal: UM_PAL }, ball: { frames: [BALL], pal: UM_PAL },
  grill: { frames: GRILL, pal: UM_PAL }, table: { frames: TABLE, pal: UM_PAL }, blanket: { frames: BLANKET, pal: UM_PAL },
  smoke: { frames: SMOKE, ring: false, pal: UM_PAL }, napkin: { frames: [NAPKIN], pal: UM_PAL },
  note: { frames: [NOTE], ring: false, pal: UM_PAL }, noteLight: { frames: [NOTE.map((r) => r.replace(/k/g, "n"))], pal: UM_PAL },
  zed: { frames: [ZED], ring: false, pal: UM_PAL }, zedLight: { frames: [ZED.map((r) => r.replace(/k/g, "n"))], pal: UM_PAL },
  waves: { frames: [WAVES], ring: false, pal: UM_PAL }, wavesNight: { frames: [WAVES], ring: false, pal: NIGHT }, wavesFog: { frames: [WAVES], ring: false, pal: FOG },
  sand: { frames: [SAND], ring: false, pal: UM_PAL }, sandNight: { frames: [SAND], ring: false, pal: NIGHT }, sandSnow: { frames: [SAND_SNOW], ring: false, pal: UM_PAL },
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
// The grill's frame for its state (cold, lit, raw, brown, done): a storm keeps
// the lid on, rain too except while he turns (turn: true); snow on its rim.
function grillFrame(ctx, state, turn = false) {
  if (ctx.family === "storm" || (ctx.family === "rain" && !turn)) return GF.lid;
  if (ctx.family === "snow") return state === "cold" ? GF.snowCold : state === "lit" ? GF.snow : GF[state];
  return GF[state] != null ? GF[state] : GF.cold;
}
const tableFrame = (ctx, state) => (ctx.family === "snow" && state === "bare" ? TF.snow : TF[state] != null ? TF[state] : TF.bare);
// Wet: rolled up under a sheet; else rolled stays rolled; snow covers it.
function blanketFrame(ctx, state) {
  if (wetOf(ctx)) return BF.wet;
  if (state === "rolled") return BF.rolled;
  if (ctx.family === "snow") return BF.snow;
  return BF[state] != null ? BF[state] : BF.spread;
}
const burning = (state) => state !== "cold";
// Smoke: none from cold coals or under a storm's lid; steam in the rain; it
// drifts with the wind and hangs fainter in fog.
function smokeOf(ctx, state) {
  const w = windOf(ctx);
  return { on: burning(state) && ctx.family !== "storm", sprite: w === 0 ? 1 : 0, every: state === "lit" ? 950 : 650, drift: [0, 5, 16, 0][w], ms: ctx.band === "hot" ? 3600 : 2900, op: ctx.family === "fog" ? 0.5 : 0.85, max: 4 };
}
const grillGlow = (ctx, state) => burning(state) && ctx.family !== "storm" && lampsLit(ctx);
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
// → { scene, opener?, grill, table, blanket }: the camp's scene (opener, when
// the coast takes turns with it, then scene is "coast"), and each thing's
// state as the camp scene starts (null: not there).
const START = {
  early: { grill: null, table: null, blanket: "none" },
  arrive: { grill: "none", table: "none", blanket: "none" },
  grill: { grill: "raw", table: "bare", blanket: "spread" },
  feast: { grill: "done", table: "laid", blanket: "spread" },
  music: { grill: "lit", table: "full", blanket: "game" },
  home: { grill: "cold", table: "bare", blanket: "spread" },
};
function plan(ctx) {
  const at = sceneAt(ctx);
  const coast = (at === "grill" || at === "feast" || at === "music") && !noCoast(ctx);
  return { ...START[at], scene: coast ? "coast" : at, ...(coast ? { opener: at } : {}) };
}
// What sequence `step` of a window plays: the camp first, then in turns.
const turnOf = (P, step) => (P.opener && step % 2 === 0 ? P.opener : P.scene);

// ---- the camp on the cards
const GRILL_W = 48, GRILL_H = 66, TABLE_W = 52, TABLE_H = 36, BLANKET_W = 60, BLANKET_H = 24;
const PAD = 26;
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
  if (main.width >= 330) return (st.lay = Object.assign(L, { table: main.el, blanket: main.el, at: { blanket: 0.14, table: 0.52, grill: 0.86 } }));
  if (main.width >= 220) {
    Object.assign(L, { table: main.el, at: { grill: 0.8, table: 0.28, blanket: 0.5 } });
    const b = near(90, [main.el]);
    if (b) L.blanket = b.el;
    return (st.lay = L);
  }
  const t = near(90, [main.el]);
  if (t) L.table = t.el;
  const b = near(90, [main.el, L.table]);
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
const SIZE = { grill: [GRILL_W, GRILL_H], table: [TABLE_W, TABLE_H], blanket: [BLANKET_W, BLANKET_H] };
function campDecor(run, st, S, kind, state) {
  return run.decorate({
    id: `unu-mai-${kind}`, zone: "centre-top", w: SIZE[kind][0], h: SIZE[kind][1], inset: 6, sink: 2, at: 0.5, data: { state },
    pick: (cards, d) => {
      const L = layout(st, cards), c = L[kind] && cards.find((k) => k.el === L[kind]);
      d.at = L.at[kind];
      return c ? [c] : [];
    },
    draw: (box) => DRAW[kind](S, box),
    grow: fadeIn,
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
    setFrame(pic, S[kind], f);
  } else {
    DECOR.redraw(d);
    const nb = was === "none" && firstBox(d);
    if (nb) run.fx(nb.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: "ease-out" });
  }
}
// Steady smoke over the grill: a wisp rises and fades, at most four at a time.
function smokeLoop(run, st, S) {
  let n = 0;
  const tick = () => {
    if (run.dead) return;
    const d = st.grill, b = firstBox(d), ctx = run.ctx(), sm = smokeOf(ctx, d && !d.dead && d.data.state !== "none" ? d.data.state : "cold");
    const pool = b && !d.leaving && DECOR.state === "shown" && sm.on ? b.el.querySelector(".smk") : null;
    if (pool && pool.childElementCount < sm.max) {
      n++;
      rise(run, pool, S.smoke, COALS.x + ((n * 7) % 17) - 8, COALS.y - 2, { up: 30, ms: sm.ms, dx: sm.drift + ((n * 3) % 5) - 2, frame: sm.sprite, cls: sm.sprite ? "steam" : "wisp" });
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
// What each carries: a picture pinned at x, y on its frame.
const PROPS = { roll: [14, 16], kit: [14, 20], board: [8, 14], plate: [16, 14], mic: [22, 16], ball: [14, 14] };
const give = (run, S, a, prop, at = PROPS[prop]) => run.wear(a.el, S[prop], at[0], at[1], prop);
const take = (a, prop) => { for (const e of a.el.querySelectorAll(`[data-look="${prop}"]`)) e.remove(); };
function dressAs(run, S, kind, look, prop) {
  return (el) => {
    const k = KINDS[kind];
    if (prop) run.wear(el, S[prop], PROPS[prop][0], PROPS[prop][1], prop);
    LOOKS.dress(run, el, look, { umbrella: k.umbrella, strips: { snow: k.snow && S[k.snow], shades: S[k.shades] }, glow: 80, mouth: k.mouth });
  };
}
// The camp's cards as a route, one leg across each, in the order they lie
// from `side`. undefined: the toolkit's own route; null: no cards.
function campLegs(st, cards, side) {
  if (cards.length < 2) return null;
  const els = [...new Set(["blanket", "table", "grill"].map((k) => { const b = firstBox(st[k]); return b ? b.card.el : null; }).filter(Boolean))];
  const cs = els.map((el) => cards.find((c) => c.el === el)).filter(Boolean);
  if (!cs.length) return undefined;
  cs.sort((a, b) => side * (a.left + a.width / 2 - (b.left + b.width / 2)));
  return cs.map((c) => cardLeg(c, side, PAD));
}
// The stage: a mark { g (leg), x } for each thing on the cards, and moves
// between them along the legs.
function camp(st, C, legs, list) {
  const clamp = (g, x) => { const c = legs[g].c; return c ? Math.min(c.r - 14, Math.max(c.l + 14, x)) : x; };
  const mark = (k) => {
    const d = st[k], b = firstBox(d);
    if (!b || d.dead || d.leaving) return null;
    const g = legOnCard(legs, b.card.el);
    return g < 0 ? null : { g, x: b.x + b.w / 2 };
  };
  const W = { legs, G: mark("grill"), T: mark("table"), B: mark("blanket") };
  // dx px from a mark towards the middle of its card (never squeezed against
  // the card's end), whichever way the leg is walked
  W.in = (p, dx) => { const c = legs[p.g].c, s = !c || p.x < (c.l + c.r) / 2 ? 1 : -1; return { g: p.g, x: clamp(p.g, p.x + s * dx) }; };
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
    return C.walk(a, legs[a.g], p.x);
  };
  // drop in at the route's start, `lag` ms later
  W.enter = async (a, lag = 0) => {
    if (lag && !(await C.wait(lag))) return false;
    const L = legs[0];
    a.g = 0;
    return C.drop(a, L, L.x0, legDir(L));
  };
  W.leave = async (a, lag = 0) => {
    if (a.gone) return true;
    if (lag && !(await C.wait(lag))) return false;
    a.gone = true;
    const n = legs.length - 1;
    return (await W.go(a, { g: n, x: legs[n].x1 })) && C.exit(a, legDir(legs[n]));
  };
  W.leaveAll = async () => (await Promise.all(list.map((a, i) => W.leave(a, i * 500)))).every(Boolean);
  return W;
}
// A scene on the camp's cards: script(C, A, W) with the actors by name;
// without cards they walk along the bottom edge with what they carry.
function scene(run, st, S, ctx, side, who, script) {
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, speed = 70 * k;
  const legs = campLegs(st, DECOR.forPass(run.owner), side);
  return castPass(run, { side, legs, speed, cycle: 480 / k, halt: (C) => C.actors.forEach((a) => C.pose(a, FR.jump)) }, async (C, route) => {
    const A = {};
    for (const [name, prop] of who) A[name] = C.actor(S[KINDS[name].sprite], KINDS[name].name || name, { dress: dressAs(run, S, name, look, prop), speed: name === "child" ? speed * 1.1 : speed });
    const list = who.map(([name]) => A[name]);
    const stroll = () => Promise.all(list.map((a, i) => C.wait(i * 900).then((ok) => ok && C.stroll(a, side, Math.min(16000, ((C.vw + 80) / speed) * 1000)))));
    if (!route) return stroll();
    const W = camp(st, C, route, list);
    if (!W.G && !W.B) return (await Promise.all(list.map((a, i) => W.enter(a, i * 900).then((ok) => ok && W.leave(a))))).every(Boolean);
    return script(C, A, W);
  });
}

// ---- the scenes of the camp
const family = () => [["griller"], ["mother"], ["child"]];
// Turning the mici: tongs down with the lid off, then a step back; `n` times,
// the mici a shade browner each time.
async function turning(run, st, S, C, a, d, states) {
  for (const s of states) {
    C.pose(a, FR.tongs, d);
    setThing(run, st, S, "grill", s, true);
    if (!(await C.wait(700))) return false;
    C.pose(a, 0, d);
    setThing(run, st, S, "grill", s, false);
    if (!(await C.wait(800))) return false;
  }
  return true;
}
// A napkin the wind takes off the table.
function napkin(run, st, S) {
  const b = firstBox(st.table);
  if (b && windOf(run.ctx()) === 2) rise(run, b.el, S.napkin, TABLE_W / 2, TABLE_H - 20, { dx: 34, up: 14, ms: 2200, cls: "napkin" });
}
// The small hours: he comes first to keep the spot, rolls the blanket out,
// sits and dozes, then goes back for the rest.
function early(run, st, S, ctx, side) {
  return scene(run, st, S, ctx, side, [["griller", "roll"]], async (C, A, W) => {
    const g = A.griller, B = W.B;
    if (!B) return (await W.enter(g)) && W.leave(g);
    if (!(await W.enter(g)) || !(await W.go(g, W.in(B, 30)))) return false;
    C.pose(g, FR.kneel, W.face(g, B));
    if (!(await C.wait(700))) return false;
    take(g, "roll");
    setThing(run, st, S, "blanket", "rolled");
    if (!(await C.wait(700))) return false;
    if (noSit(ctx)) { C.pose(g, 0); if (!(await C.wait(2200))) return false; return W.leave(g); }
    setThing(run, st, S, "blanket", "spread");
    if (!(await W.go(g, W.in(B, 0)))) return false;
    C.pose(g, FR.mSit, W.face(g, B));
    for (let i = 0; i < 3; i++) {
      rise(run, run.stage, ctx.dark ? S.zedLight : S.zed, g.x + 14 * g.d, g.y - 28, { dx: 6, up: 20, ms: 1800, clear: true, cls: "zed" });
      if (!(await C.wait(1500))) return false;
    }
    C.pose(g, FR.up);
    if (!(await C.wait(900))) return false;
    return W.leave(g);
  });
}
// Dawn: they carry everything in, he lights the coals and fans them.
function arrive(run, st, S, ctx, side) {
  return scene(run, st, S, ctx, side, [["griller", "kit"], ["mother", "roll"], ["child", "ball"]], async (C, A, W) => {
    const g = A.griller, f = A.mother, kid = A.child, { G, T, B } = W;
    const he = (async () => {
      if (!(await W.enter(g)) || !G) return !G;
      if (!(await W.go(g, W.in(G, 32)))) return false;
      C.pose(g, FR.kneel, W.face(g, G));
      if (!(await C.wait(700))) return false;
      take(g, "kit");
      setThing(run, st, S, "grill", "cold");
      if (!(await C.wait(500)) || !(await C.hold([[g, [FR.fanA, FR.fanB], W.face(g, G)]], 1800, 280))) return false;
      setThing(run, st, S, "grill", "lit");
      return C.hold([[g, [FR.fanA, FR.fanB], W.face(g, G)]], 1400, 280);
    })();
    const she = (async () => {
      if (!(await W.enter(f, 900))) return false;
      if (T) {
        if (!(await W.go(f, W.in(T, 34)))) return false;
        C.pose(f, FR.lay, W.face(f, T));
        setThing(run, st, S, "table", "bare");
        if (!(await C.wait(900))) return false;
        setThing(run, st, S, "table", "laid");
      }
      if (B) {
        if (!(await W.go(f, W.in(B, 30)))) return false;
        C.pose(f, FR.lay, W.face(f, B));
        take(f, "roll");
        setThing(run, st, S, "blanket", noSit(ctx) ? "rolled" : "spread");
        if (!(await C.wait(900))) return false;
      }
      C.pose(f, 0);
      return true;
    })();
    const small = (async () => {
      if (!(await W.enter(kid, 1800)) || !(await W.go(kid, W.in(B || T || G, 4)))) return false;
      return C.hold([[kid, [FR.hop, 0]]], 1400);
    })();
    if (!(await Promise.all([he, she, small])).every(Boolean)) return false;
    return W.leaveAll();
  });
}
// The child throws the ball up and catches it, `n` times.
async function ballUp(run, st, S, C, kid, n) {
  take(kid, "ball");
  for (let i = 0; i < n; i++) {
    C.pose(kid, FR.hop);
    const from = { x: kid.x + 4 * kid.d, y: kid.y - 22 };
    if (!(await C.toss(S.ball, 0, from, { x: from.x + 1, y: from.y }, 30, 900))) return false;
  }
  C.pose(kid, 0);
  give(run, S, kid, "ball", [8, 8]);
  return true;
}
// Morning: the mici go brown, she sets the table, the child plays with the ball.
function grill(run, st, S, ctx, side) {
  return scene(run, st, S, ctx, side, family(), async (C, A, W) => {
    const g = A.griller, f = A.mother, kid = A.child, { G, T, B } = W;
    const he = (async () => {
      if (!(await W.enter(g))) return false;
      if (!G) return true;
      if (!(await W.go(g, W.in(G, 30)))) return false;
      return turning(run, st, S, C, g, W.face(g, G), ["raw", "raw", "brown", "brown", "done"]);
    })();
    const she = (async () => {
      if (!(await W.enter(f, 800))) return false;
      if (!T) return true;
      if (!(await W.go(f, W.in(T, 34)))) return false;
      C.pose(f, FR.lay, W.face(f, T));
      if (!(await C.wait(1100))) return false;
      setThing(run, st, S, "table", "laid");
      C.pose(f, 0);
      napkin(run, st, S);
      return true;
    })();
    const small = (async () => {
      if (!(await W.enter(kid, 1600))) return false;
      give(run, S, kid, "ball", [8, 8]);
      if (!(await W.go(kid, W.in(B || G || T, 4)))) return false;
      return wetOf(ctx) || noSit(ctx) ? C.hold([[kid, [FR.hop, 0]]], 1500) : ballUp(run, st, S, C, kid, 3);
    })();
    if (!(await Promise.all([he, she, small])).every(Boolean) || !(await C.wait(600))) return false;
    return W.leaveAll();
  });
}
// The plate to the table, a mic each; after the meal the ball between him and
// the child, and she lays out the board game on the blanket. Rain, snow, a
// freeze: they eat standing and go.
function feast(run, st, S, ctx, side) {
  return scene(run, st, S, ctx, side, family(), async (C, A, W) => {
    const g = A.griller, f = A.mother, kid = A.child, { G, T, B } = W, at = T || G || B;
    const he = (async () => {
      if (!(await W.enter(g))) return false;
      if (G) {
        if (!(await W.go(g, W.in(G, 30))) || !(await turning(run, st, S, C, g, W.face(g, G), ["done"]))) return false;
      }
      give(run, S, g, "plate");
      setThing(run, st, S, "grill", "lit");
      if (!(await W.go(g, W.in(at, 92)))) return false;
      C.pose(g, FR.give, W.face(g, at));
      if (!(await C.wait(600))) return false;
      take(g, "plate");
      setThing(run, st, S, "table", "full");
      C.pose(g, 0, W.face(g, at));
      return true;
    })();
    const guests = Promise.all([[f, 34, 700], [kid, 62, 1400]].map(async ([a, dx, lag]) => (await W.enter(a, lag)) && W.go(a, W.in(at, dx))));
    if (!(await he) || !(await guests).every(Boolean)) return false;
    napkin(run, st, S);
    for (const a of [g, f, kid]) { C.pose(a, a === f ? FR.carry : 0, W.face(a, at)); give(run, S, a, "mic", a === kid ? [14, 14] : [20, 16]); }
    if (!(await C.wait(sitMs(ctx)))) return false;
    for (const a of [g, f, kid]) take(a, "mic");
    if (noSit(ctx)) {
      if (G && !(await W.go(g, W.in(G, 30)))) return false;
      if (!(await C.hold([[g, FR.give, G ? W.face(g, G) : g.d], [f, FR.carry]], 2000))) return false;
      return W.leaveAll();
    }
    // the ball and the game
    const play = B || at;
    if (!(await Promise.all([W.go(f, W.in(play, 8)), W.go(g, W.in(play, 116)), W.go(kid, W.in(play, 52))])).every(Boolean)) return false;
    C.pose(f, FR.lay, W.face(f, play));
    if (!(await C.wait(600))) return false;
    setThing(run, st, S, "blanket", "game");
    C.pose(f, FR.wSit, W.face(f, play));
    C.pose(g, FR.give, W.face(g, kid));
    for (let i = 0; i < 4; i++) {
      const [from, to] = i % 2 ? [kid, g] : [g, kid];
      C.pose(from, from === kid ? FR.kick : FR.give, Math.sign(to.x - from.x) || from.d);
      C.pose(to, to === kid ? FR.hop : FR.up, Math.sign(from.x - to.x) || to.d);
      if (!(await C.toss(S.ball, 0, { x: from.x + 8 * from.d, y: from.y - (from === kid ? 4 : 16) }, { x: to.x + 6 * to.d, y: to.y - 18 }, 34, 850))) return false;
      if (i === 1) { C.pose(f, FR.tile); setThing(run, st, S, "blanket", "move"); }
    }
    C.pose(g, 0);
    C.pose(kid, 0);
    if (!(await C.wait(600))) return false;
    return W.leaveAll();
  });
}
// Notes rising from the speaker on the blanket.
function notes(run, st, S, ctx) {
  const b = firstBox(st.blanket);
  if (!b || wetOf(ctx)) return;
  rise(run, run.stage, ctx.dark || ctx.phase === "dusk" ? S.noteLight : S.note, b.x + 8, b.y + 8, { dx: 8, up: 26, ms: 1800, clear: true, cls: "note" });
}
// Dusk: music; the two sit over the board game, the child dances.
function music(run, st, S, ctx, side) {
  return scene(run, st, S, ctx, side, family(), async (C, A, W) => {
    const g = A.griller, f = A.mother, kid = A.child, B = W.B || W.T || W.G, sit = !noSit(ctx);
    const spots = sit ? [[f, -12], [g, 30], [kid, 62]] : [[f, 0], [g, 34], [kid, 64]];
    if (!(await Promise.all(spots.map(async ([a, dx], i) => (await W.enter(a, i * 700)) && W.go(a, W.in(B, dx))))).every(Boolean)) return false;
    C.pose(f, sit ? FR.wSit : 0, W.face(f, B));
    C.pose(g, sit ? FR.mSit : FR.give, W.face(g, B));
    for (let i = 0; i < 8; i++) {
      notes(run, st, S, ctx);
      C.pose(kid, i % 2 ? FR.hop : 0, i % 4 < 2 ? 1 : -1);
      if (sit && i % 3 === 1) { C.pose(f, FR.tile); setThing(run, st, S, "blanket", "move"); }
      if (sit && i % 3 === 2) { C.pose(f, FR.wSit); setThing(run, st, S, "blanket", "game"); }
      if (!(await C.wait(850))) return false;
    }
    C.pose(kid, 0);
    return W.leaveAll();
  });
}
// Evening: the coals out, the blanket rolled, the table folded; home.
function home(run, st, S, ctx, side) {
  return scene(run, st, S, ctx, side, family(), async (C, A, W) => {
    const g = A.griller, f = A.mother, kid = A.child, { G, T, B } = W;
    const he = (async () => {
      if (!(await W.enter(g))) return false;
      if (G) {
        if (!(await W.go(g, W.in(G, 30)))) return false;
        C.pose(g, FR.kneel, W.face(g, G));
        if (!(await C.wait(1000))) return false;
        st.done.grill = true;
        DECOR.retire(st.grill);
      }
      if (T) {
        if (!(await W.go(g, W.in(T, 34)))) return false;
        C.pose(g, FR.give, W.face(g, T));
        if (!(await C.wait(900))) return false;
        st.done.table = true;
        await DECOR.retire(st.table);
      }
      give(run, S, g, "board");
      return true;
    })();
    const she = (async () => {
      if (!(await W.enter(f, 800))) return false;
      if (B) {
        if (!(await W.go(f, W.in(B, 34)))) return false;
        C.pose(f, FR.lay, W.face(f, B));
        setThing(run, st, S, "blanket", "rolled");
        if (!(await C.wait(1000))) return false;
        st.done.blanket = true;
        DECOR.retire(st.blanket);
      }
      give(run, S, f, "roll");
      C.pose(f, 0);
      return true;
    })();
    const small = (async () => (await W.enter(kid, 1600)) && (give(run, S, kid, "ball", [8, 8]), W.go(kid, W.in(T || B || G, 62))))();
    if (!(await Promise.all([he, she, small])).every(Boolean)) return false;
    st.packed = true;
    return W.leaveAll();
  });
}
// The walk home once the camp is packed: along the cards with their things.
function walkHome(run, st, S, ctx, side) {
  return scene(run, st, S, ctx, side, [["griller", "board"], ["mother", "roll"], ["child", "ball"]], async (C, A, W) => (await Promise.all(C.actors.map((a, i) => W.enter(a, i * 900).then((ok) => ok && W.leave(a))))).every(Boolean));
}
// A storm, or the exceptional: he dashes out to the grill and back.
function dash(run, st, S, ctx, side) {
  return scene(run, st, S, ctx, side, [["griller"]], async (C, A, W) => {
    const g = A.griller, at = W.G || W.B || W.T;
    if (!(await W.enter(g)) || !(await W.go(g, W.in(at, 32)))) return false;
    if (!(await C.hold([[g, FR.tongs, W.face(g, at)]], 2500))) return false;
    return W.leave(g);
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
  const sp = ctx.family === "snow" ? S.sandSnow : ctx.phase === "night" || ctx.phase === "dusk" ? S.sandNight : S.sand;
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
      if (!(await Promise.all([walkTo(a, x + 26, 300), walkTo(b, x - 30, 1100)])).every(Boolean)) return false;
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
      return (await Promise.all([walkTo(a, end, 0), walkTo(b, end, 500)])).every(Boolean);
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
  const st = run.um || (run.um = { step: 0, lay: null, done: {}, packed: false, smoke: false });
  const step = st.step++, side = step % 2 ? -1 : 1;
  const P = plan(ctx), what = turnOf(P, step);
  // the camp stands as the scene finds it
  for (const kind of ["blanket", "table", "grill"]) {
    const state = P[kind];
    if (state == null || st.done[kind] || st.packed) continue;
    if (!st[kind] || st[kind].dead) st[kind] = campDecor(run, st, S, kind, state);
    else if (what !== "coast") setThing(run, st, S, kind, state);
  }
  if (st.grill && !st.smoke) { st.smoke = true; smokeLoop(run, st, S); }
  if (!(await run.settle(1500))) return;
  if (what !== "coast") {
    // no cards to stand on: the things are simply there
    for (const kind of ["blanket", "table", "grill"]) if (st[kind] && !st[kind].dead && st[kind].data.state === "none" && !firstBox(st[kind])) st[kind].data.state = START.grill[kind];
    if (!DECOR.forPass(run.owner).length) for (const kind of ["blanket", "table", "grill"]) if (st[kind] && !st[kind].dead && st[kind].data.state === "none") setThing(run, st, S, kind, START.grill[kind]);
  }
  if (what !== "coast" && what !== "home" && wildOf(ctx)) await dash(run, st, S, ctx, side);
  else if (what === "home" && st.packed) await walkHome(run, st, S, ctx, side);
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
    noSit, noCoast, grillFrame, tableFrame, blanketFrame, smokeOf, grillGlow, sitMs, sceneAt, plan, turnOf, layout,
  },
});

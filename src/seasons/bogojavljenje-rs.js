// bogojavljenje-rs: Bogojavljenje, the winter swim to the cross, 18–19 Jan (18, Krstovdan: four winds wrestle over a bare hill and a person carries water home; 19: a child at a window at night, the cold river bank at dawn, swimmers racing to a small plain cross in the morning, bottles of water carried home, then an empty, trodden bank)
//
// One show, one picture at a time: a strip along the top of one card, drawn
// by compose(kind, t, W, look), a pure function of the time in the scene, so
// a redraw after a scroll shows the same moment. The cross is small and
// plain, stands on the water, and once a swimmer reaches it he lifts it with
// both hands, holds it still, and keeps it in his hands to the bank.
// No priest, blessing, procession, officials or flags are drawn.
//
// Weather: snow or a freezing feel: the cross is ice and the bank white
// (ice bits on the river); else the cross is wood and the bank earth. Rain
// and storm: umbrellas for the clothed. Snow on heads and roof, shades in
// the heat, a lantern at night and in fog, steaming breath in freezing,
// cold and cool weather, one careful wobble on ice. The eve's winds: in
// windy weather or a storm one wind wins and the trees stay leaning the way
// the card's clouds drift; otherwise the winds die and the trees stand.

// ---- art
const BG_PAL = {
  ...PAL,
  C: "#b9874f", D: "#7d5530", // the cross (wood; recoloured to ice)
  I: "#eefaff", J: "#8fc6ea", // ice
  M: "#b5403a", Q: "#e8c872", // a blanket and its check
  H: "#a33b52", R: "#c2453d", U: "#2c3f66", // headscarf, women's suit, trunks
  q: "#5b97c4", p: "#3d709e", z: "#a9d3ec", // river
  t: "#b79a5c", h: "#8a6a45", j: "#5f4830", // dry grass, earth, dark earth
  x: "#cfe0f0", // snow shade, breath
  W: "#e8dcc4", V: "#c9b99a", T: "#9a3d2f", S: "#6d2a22", // house
  F: "#ffd878", // lamp light
};
const NIGHT_WATER = { ...BG_PAL, q: "#2f567e", p: "#22415f", z: "#8fb0d0" };
const DUSK_WATER = { ...BG_PAL, q: "#6b7fa8", p: "#4a5e85", z: "#f0c6a0" };

const col = (rows, ch, to) => rows.map((r) => r.split(ch).join(to));
const icy = (rows) => col(col(rows, "C", "I"), "D", "J");

// The small plain cross, 8 × 9: an upright and one crossbar, nothing on it.
const CROSS = ["...CC...", "...CD...", "CCCCCCCC", "CDDDDDDD", "...CD...", "...CD...", "...CD...", "...CD...", "...CD..."];

// Swimmers on their feet, 12 × 18, facing right: 0 stand, 1 and 2 wading.
const MAN_TOP = [
  "...aaaa.....", "..aaaaaa....", "..aassss....", "..asssks....", "...sssss....", "...ssss.....", "....ss......",
  "..ssssss....", ".ssssssss...", ".s.ssss.s...", ".s.ssss.s...", ".s.ssss..s..", "...UUUUU....", "...UUUUU....",
];
const WOMAN_TOP = [
  "...aaaa.....", "aaaaaaaa....", "aaaasssss...", ".aaasssks...", "..aasssss...", "...assss....", "....ss......",
  "..sRssRs....", ".ssRRRRss...", ".s.RRRR.s...", ".s.RRRR.s...", ".s.RRRR..s..", "...RRRRR....", "...ss.ss....",
];
const BARE_LEGS = [
  ["...ss.ss....", "...ss.ss....", "...ss.ss....", "...sss.sss.."],
  ["...ss.ss....", "..ss...ss...", ".ss.....ss..", ".sss....sss."],
  [".....ss.....", "....ssss....", "....ss.ss...", "....sss.sss."],
];
const swimLand = (top) => BARE_LEGS.map((l) => [...top, ...l]);
const MAN = swimLand(MAN_TOP), WOMAN = swimLand(col(WOMAN_TOP, "a", "l")); // (lighter hair)
// Swimming, 16 × 9: head and shoulders over the water (the river covers the
// rest); frames: the arm reaching ahead, the arm coming over behind.
const SWIM_A = [
  "......aaaa......", ".....aaaaaa.....", ".....aassss.....", ".....asssks.....", "......sssss.....", "...ssssss.......",
  "..ssssssssssss..", "..ssssss....ss..", "..UUUUUU........",
];
const SWIM_B = [
  "......aaaa......", ".....aaaaaa.....", "..ss.aassss.....", ".ss..asssks.....", ".s....sssss.....", ".sssssssss......",
  "..sssssssss.....", "..ssssss........", "..UUUUUU........",
];
// a woman: her hair gathered in a bun, and a one-piece suit
const BUN = [[3, 1, "l"], [4, 1, "l"], [2, 2, "l"], [3, 2, "l"], [4, 2, "l"], [5, 2, "l"], [3, 3, "l"], [4, 3, "l"]];
const womanSwim = (f) => col(col(dots(f, BUN), "a", "l"), "U", "R");
const SWIM_MAN = [SWIM_A, SWIM_B], SWIM_WOMAN = SWIM_MAN.map(womanSwim);
// The one who got there first, 16 × 24, facing us: the cross held up over
// his head, one hand on each side of the upright, his face clear between his arms.
const HOLD = [
  ".......CC.......", ".......CD.......", "....CCCCCCCC....", "....CDDDDDDD....", ".......CD.......", ".....ssCDss.....",
  "...sss.CD.sss...", "..ss........ss..", ".ss...aaaa...ss.", ".ss..aaaaaa..ss.", ".ss..assssa..ss.", ".ss..skssks..ss.",
  ".ss..ssssss..ss.", ".sss..srrs..sss.", "..sss..ss..sss..", "...ssssssssss...", "....ssssssss....", "....ssssssss....",
  ".....ssssss.....", ".....UUUUUU.....", ".....UUUUUU.....", ".....ss..ss.....", ".....ss..ss.....", "....sss..sss....",
];
// Out of the water, a blanket round the shoulders, the cross still in both hands, 14 × 18.
const HOLD_WRAP = [
  "....aaaaaa....", "...aaaaaaaa...", "...assssssa...", "....skssks....", "..MMMssssMMM..", ".MMMMMCCMMMMM.", ".MMMMMCDMMMMM.",
  ".MMCCCCCCCCMM.", ".MQCDDDDDDDQM.", "MMMMssCDssMMMM", "MMMMMsCDsMMMMM", "MQMMMMCDMMMMQM", "MMMMQMMMMQMMMM", "MQMMMMMQMMMMQM",
  ".MMMMMMMMMMMM.", "....ss..ss....", "....ss..ss....", "...sss..sss...",
];
const WRAP = [
  "...aaaa.....", "..aaaaaa....", "..aassss....", "..asssks....", "...sssss....", "..MMsssMM...", ".MMMMMMMMM..",
  "MMQMMMQMMM..", "MMMMMMMMMMM.", "MQMMMQMMMQM.", "MMMMMMMMMMM.", "MMQMMMQMMMM.", "MMMMMMMMMMM.", ".MMMMMMMMM..",
  "...ss.ss....", "...ss.ss....", "...ss.ss....", "...sss.sss..",
];
const WRAP_WOMAN = fr(WRAP, { 1: "aaaaaaaa....", 2: "aaaassss....", 3: ".aaasssks..." });

// Clothed people, 13 × 18, facing right. Frames: 0–3 walk, 4 stand.
const COAT_MAN = [
  "...kkkkk.....", "..kkkkkkk....", "..kkkkkkkk...", "..aassss.....", "..aasssks....", "...sssssss...", "...ssaaaa....", "....ssss.....",
  "..BBrrrBB....", ".BBBBrBBBB...", ".BBBBBBBBBB..", ".BBBBBBBBs...", "..BBBBBBB....", "..BBBBBBB....",
];
const COAT_WOMAN = [
  "...HHHHH.....", "..HHHHHHH....", ".HHHHHssHH...", ".HHHssssss...", ".HHHssskss...", ".HHHssssss...", "..HHHssrs....", "...HHsss.....",
  "..BBBHHBB....", ".BBBBBBBBB...", ".BBBBBBBBBB..", ".BBBBBBBBs...", "..BBBBBBB....", ".BBBBBBBBB...",
];
const TROUSERS = [
  ["...aa.aa.....", "..aa...aa....", "..aa....aa...", ".kkk....kkk.."], [".....aa......", ".....aa......", ".....aa......", ".....kkk....."],
  ["....aaaa.....", "...aa..aa....", "...aa..aa....", "..kkk..kkk..."], [".....aa......", ".....aa......", ".....aa......", ".....kkk....."],
  ["...aa.aa.....", "...aa.aa.....", "...aa.aa.....", "...kkk.kkk..."],
];
const SKIRT = [
  [".BBBBBBBBB...", "BBBBBBBBBBB..", "..aa....aa...", ".kkk....kkk.."], [".BBBBBBBBB...", ".BBBBBBBBB...", ".....aa......", ".....kkk....."],
  [".BBBBBBBBB...", "BBBBBBBBBBB..", "...aa..aa....", "..kkk..kkk..."], [".BBBBBBBBB...", ".BBBBBBBBB...", ".....aa......", ".....kkk....."],
  [".BBBBBBBBB...", ".BBBBBBBBB...", "...aa.aa.....", "...kkk.kkk..."],
];
const person = (top, legs) => legs.map((l) => [...top, ...l]);
// A clear bottle of water held before the chest, the hand round its middle.
const BOTTLE = [".w.", "ggg", "gng", "gvg", "vvv"];
const withBottle = (frames) => frames.map((f) => dots(stamp(f, BOTTLE, 10, 7), [[9, 11, "s"], [10, 11, "s"], [11, 11, "s"], [9, 10, "s"], [8, 11, "B"]]));
// A folded blanket carried in the arms.
const FOLDED = [".MMMMMMM", "MQQQQQQM", "MMMMMMMM", "MQQQQQQM", ".M.M.M.M"];
const withBlanket = (frames) => frames.map((f) => dots(stamp(f, FOLDED, 5, 8), [[5, 12, "s"], [6, 12, "s"], [11, 12, "s"]]));
const dress = (frames, coat) => frames.map((f) => col(f, "B", coat));
const MAN_COAT = person(COAT_MAN, TROUSERS), WOMAN_COAT = person(COAT_WOMAN, SKIRT);
const CARRY_MAN = dress(withBottle(MAN_COAT), "u"), CARRY_WOMAN = dress(withBottle(WOMAN_COAT), "e");
const HELP_MAN = dress(MAN_COAT, "b"), HELP_WOMAN = dress(WOMAN_COAT, "u");
const HELP_MAN_B = dress(withBlanket(MAN_COAT), "b"), HELP_WOMAN_B = dress(withBlanket(WOMAN_COAT), "u");
const WAIT_MAN = dress(MAN_COAT, "a");
// A child carrying a small bottle, 9 × 13: 0 and 1 walking.
const CHILD_TOP = ["..rrrr...", ".rrrrrr..", ".aasss...", ".aasks...", "..ssss...", ".eeeeee.w", ".eeeeeesg", ".eeeee.gv", ".eeeee.vv", "..eeee..."];
const CHILD = [["..a..a...", "..a...a..", ".kk...kk."], ["...aa....", "...aa....", "...kk...."]].map((l) => [...CHILD_TOP, ...l]);
// A child at a window, chin up, 8 × 8.
const LOOKER = ["..aaaa..", ".aaaaaa.", "askssksa", "assssssa", "..ssrs..", ".rrssrr.", "rrrrrrrr", "srrrrrrs"];

// A snowy or earthy river bank, 68 × 11: flat to column 54, then down into the water.
function bankRows(snow, trodden) {
  const g = grid(68, 11), [P, H] = pen(g);
  for (let y = 0; y < 11; y++) {
    const end = 55 + Math.min(12, Math.round(y * 1.5));
    H(0, end, y, y < 2 ? (snow ? "n" : "t") : y < (snow ? 5 : 2) ? (y < 4 ? "n" : "x") : y < 6 ? "h" : "j");
    if (y >= 2) P(end, y, snow && y < 5 ? "x" : "j");
  }
  for (const [x, y] of [[3, 4], [14, 7], [27, 5], [36, 8], [9, 9], [45, 6], [57, 8]]) { P(x, y, "j"); P(x + 1, y, "t"); }
  if (!snow) for (const x of [1, 8, 19, 33, 42, 52]) P(x, 0, "h");
  if (trodden) for (const [x, y] of [[4, 0], [9, 1], [15, 0], [20, 1], [25, 0], [29, 1], [34, 0], [38, 1], [43, 0], [47, 1], [52, 0], [59, 2]]) { H(x, x + 1, y, snow ? "J" : "j"); P(x + 2, y, snow ? "x" : "h"); }
  return out(g);
}
// A river tile, 24 × 10, two frames of its ripples; frost: bits of ice.
function waterRows(shift, ice) {
  const g = grid(24, 10), [P, H] = pen(g);
  for (let y = 1; y < 10; y++) H(0, 23, y, y < 4 ? "q" : "p");
  const at = (x) => (x + shift * 3) % 24;
  for (const [x, y, n] of [[1, 0, 4], [13, 0, 3], [6, 2, 4], [18, 3, 3], [2, 5, 3], [12, 6, 4], [20, 8, 3], [8, 8, 2]]) for (let i = 0; i < n; i++) P(at(x + i), y, y ? (y < 4 ? "z" : "q") : "z");
  if (ice) for (const [x, y, n] of [[8, 1, 4], [19, 5, 3], [3, 7, 2]]) for (let i = 0; i < n; i++) { P(at(x + i), y, "I"); if (i && i < n - 1) P(at(x + i), y + 1, "J"); }
  return out(g);
}
// A bare hill, 76 × 11.
function hillRows(snow) {
  const g = grid(76, 11), [P] = pen(g);
  for (let x = 0; x < 76; x++) {
    const top = 10 - Math.round(10 * Math.pow(Math.sin((Math.PI * (x + 0.5)) / 76), 0.75));
    for (let y = top; y < 11; y++) P(x, y, y - top < 2 ? (snow ? "n" : "t") : y - top < 3 ? (snow ? "x" : "h") : "h");
    if (x % 9 === 4 && top < 8) { P(x, top + 4, "j"); P(x + 1, top + 4, "j"); }
    if (x % 13 === 6 && !snow && top > 0) P(x, top - 1, "t");
  }
  return out(g);
}
const TREE = [
  "..b.........b..", "..b...b.....b..", "...b..b....b...", ".b..b.b...b..b.", "..b..bb..b..b..", "...b..b..b.b...", "....b.ba.bb....",
  ".bb..bbabb.....", "...bb.baa...bb.", ".....bbaa.bb...", "......baabb....", ".......aa......", ".......ba......", ".......ba......",
  ".......ba......", ".......ba......", "......bbaa.....", ".....bbbaaa....",
];
// A wind: a long curl blowing to the right, 17 × 7.
const CURL = [
  "............WWW..", "...........W...W.", "WWWWW......W.WW..", "...........W.....", "..WWWWWWWWWW.....", ".................", "WWWWWWWW.........",
];
const WINDS = ["n", "z", "x", "I"].map((c) => col(CURL, "W", c));
const WIND_PAL = { ...BG_PAL, o: "#4f6784" };
const LEAF = [".ll", "ll.", "a.."];
// A small house, 34 × 29: a pitched roof, a window with light inside and a door.
function houseRows(snow, lit) {
  const g = grid(34, 29), [P, H, V] = pen(g);
  for (let y = 0; y < 11; y++) { H(16 - Math.round(y * 1.6), 17 + Math.round(y * 1.6), y, y % 3 === 2 ? "S" : "T"); }
  if (snow) for (let y = 0; y < 11; y++) { const l = 16 - Math.round(y * 1.6), r = 17 + Math.round(y * 1.6); H(l, l + 1, y, "n"); H(r - 1, r, y, "n"); if (y < 3) H(l, r, y, "n"); }
  for (let y = 11; y < 29; y++) H(2, 31, y, y > 26 ? "a" : "W");
  H(2, 31, 11, "V");
  V(31, 12, 26, "V");
  // the window: a wooden frame round a lit (or dark) opening
  for (let y = 13; y < 25; y++) H(5, 17, y, "a");
  for (let y = 14; y < 24; y++) H(6, 16, y, lit ? "F" : "U");
  H(4, 18, 24, "b"); H(4, 18, 25, "a");
  // the door
  for (let y = 15; y < 29; y++) H(21, 29, y, "a");
  for (let y = 16; y < 29; y++) H(22, 28, y, "b");
  V(25, 16, 28, "a"); P(27, 22, "y");
  return out(g);
}
const STAR = [".y.", "yny", ".y."];
const BREATH = [
  ["......", ".nn...", ".nnx..", "......"], [".nn...", "nnnnx.", ".nnnnx", "..xx.."], ["......", ".x.nx.", "..xx..", "......"],
];
const WAKE = [["..n....n.n..", "nn.nnn.n..nn"], [".n..n....n..", "n.nn..nnn.n."]];
const SPLASH = [["..n....n..", "n..z..z..n", ".z.n..n.z.", "..nnzznn..", ".nnnnnnnn."]];
const LAMP = ["..k..", ".kkk.", "kFFFk", "kFyFk", "kFFFk", ".kkk."];

const PEOPLE = { carryMan: CARRY_MAN, carryWoman: CARRY_WOMAN, helpMan: HELP_MAN, helpWoman: HELP_WOMAN, helpManB: HELP_MAN_B, helpWomanB: HELP_WOMAN_B, waitMan: WAIT_MAN };
const art = (frames, o = {}) => ({ frames, pal: BG_PAL, ...o });
const ART = {
  crossWood: art([CROSS]), crossIce: art([icy(CROSS)]),
  man: art(MAN), woman: art(WOMAN), man2: art(MAN.map((f) => col(col(f, "a", "k"), "U", "d"))),
  swimMan: art(SWIM_MAN), swimWoman: art(SWIM_WOMAN), swimMan2: art(SWIM_MAN.map((f) => col(col(f, "a", "k"), "U", "d"))),
  holdWood: art([HOLD]), holdIce: art([icy(HOLD)]), holdWrapWood: art([HOLD_WRAP]), holdWrapIce: art([icy(HOLD_WRAP)]),
  wrapWoman: art([col(col(col(WRAP_WOMAN, "a", "l"), "M", "e"), "Q", "y")]), wrapMan: art([col(col(WRAP, "M", "u"), "Q", "g")]),
  ...Object.fromEntries(Object.entries(PEOPLE).flatMap(([k, f]) => [
    [k, art(f)],
    [`${k}Snow`, art(snowTop(f, { rel: true }), { ring: false })],
    [`${k}Shades`, art(shadesOn(f, shadesAt([], true)), { ring: false })],
  ])),
  child: art(CHILD), looker: art([LOOKER]),
  bankEarth: art([bankRows(false, false)]), bankSnow: art([bankRows(true, false)]),
  bankEarthTrod: art([bankRows(false, true)]), bankSnowTrod: art([bankRows(true, true)]),
  water: art([waterRows(0), waterRows(1)], { ring: false }), waterDusk: art([waterRows(0), waterRows(1)], { ring: false, pal: DUSK_WATER }),
  waterNight: art([waterRows(0), waterRows(1)], { ring: false, pal: NIGHT_WATER }),
  waterIce: art([waterRows(0, true), waterRows(1, true)], { ring: false }),
  waterIceDusk: art([waterRows(0, true), waterRows(1, true)], { ring: false, pal: DUSK_WATER }),
  waterIceNight: art([waterRows(0, true), waterRows(1, true)], { ring: false, pal: NIGHT_WATER }),
  reeds: art([["..b.....", "..b...b.", ".t.t..b.", ".t.t.t.t", "..tt.t.t", "t..t.tt.", "t..ttt..", ".t.tt...", ".tttt...", "..tt...."]]),
  hillEarth: art([hillRows(false)]), hillSnow: art([hillRows(true)]), tree: art([TREE], { ring: false }),
  ...Object.fromEntries(WINDS.map((w, i) => [`wind${i}`, art([w], { pal: WIND_PAL })])),
  leaf: art([LEAF]),
  house: art([houseRows(false, false)]), houseSnow: art([houseRows(true, false)]),
  houseLit: art([houseRows(false, true)]), houseLitSnow: art([houseRows(true, true)]),
  star: art([STAR]), breath: art(BREATH, { ring: false }), wake: art(WAKE, { ring: false }), splash: art(SPLASH, { ring: false }),
  lamp: art([LAMP]),
};
const sprites = lazyArt(ART);

// ---- the plan (pure)
// The scene of a phase: the eve's winds, or the day's beats.
function sceneOf(ctx) {
  const ph = ctx.phase, small = ph === "night" && ctx.rising === true;
  if (ctx.part === "lead") return small || ph === "dawn" ? "gather" : ph === "dusk" || ph === "night" ? "settle" : "wrestle";
  if (small) return "window";
  return { dawn: "bank", morning: "swim", afternoon: "water" }[ph] || (ph ? "empty" : "swim");
}
function plan(ctx) {
  const f = ctx.family, look = LOOKS.of(ctx), ice = f === "snow" || ctx.band === "freezing";
  return {
    scene: sceneOf(ctx),
    ice, // the cross is ice and the bank white
    cross: ice ? "ice" : "wood",
    breath: ["freezing", "cold", "cool"].includes(ctx.band),
    wind: windOf(ctx),
    verdict: windOf(ctx) >= 2 ? "wind" : "still", // the eve: one wind wins, or the wrestle ends in stillness
    umbrella: look.acc === "umbrella", snow: look.acc === "snow", shades: look.acc === "shades",
    lamp: look.glow, hurry: look.hurry ? LOOKS.HURRY : 1, slip: look.slip,
    light: ctx.phase === "night" ? "Night" : ctx.phase === "dusk" ? "Dusk" : "",
  };
}

// ---- the scenes (pure): what is where at second t of a strip W art px wide
const H = 32; // art rows of the strip
const WL = 24; // the water line
const FEET = 24; // where feet stand on the bank
const DUR = { swim: 24, bank: 14, window: 16, water: 18, empty: 14, gather: 18, wrestle: 20, settle: 16 };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const span = (t, a, b) => clamp((t - a) / (b - a));
const mix = (a, b, u) => a + (b - a) * u;
const step = (t, ms) => Math.floor((t * 1000) / ms);

const it = (k, s, x, y, o = {}) => ({ k, s, x: Math.round(x), y: Math.round(y), f: 0, z: 2, ...o });
// A breath at a mouth at (x, y), facing d; every 2.6 s, out of step by n.
function puffAt(list, P, k, t, x, y, d, n = 0) {
  if (!P.breath) return;
  const u = (t + n * 0.9) % 2.6;
  if (u < 1.2) list.push(it(`b-${k}`, "breath", x + (d > 0 ? 0 : -6) + d * u * 2, y - 2 - u * 2, { f: Math.min(2, Math.floor(u * 2.6)), flip: d < 0, z: 8, op: 0.95 }));
}
// A clothed person at x (feet on the bank or at `feet`), with what the weather puts on them.
function folk(list, P, k, who, x, o = {}) {
  const f = o.f == null ? 4 : o.f, d = o.d || 1, y = (o.feet || FEET) - 18, z = o.z || 4;
  list.push(it(k, who, x, y, { f, flip: d < 0, z, op: o.op, rot: o.rot }));
  const wear = (kind, on) => { if (on) list.push(it(`${k}-${kind}`, who + kind, x, y, { f, flip: d < 0, z, op: o.op, rot: o.rot, over: true })); };
  wear("Snow", P.snow);
  wear("Shades", P.shades);
  // the shaft just ahead of the face, in the front hand
  if (P.umbrella) list.push(it(`${k}-u`, "umbrella", x + (d > 0 ? 3 : -7), y - 6, { z: z + 0.5, op: o.op }));
}
const mouthX = (x, d) => x + (d > 0 ? 9 : 4);
// The river: the bank, the reeds and the water drawn over whatever is in it.
function river(list, P, t, W, o = {}) {
  list.push(it("bank", `bank${P.ice ? "Snow" : "Earth"}${o.trod ? "Trod" : ""}`, 0, FEET - 2, { z: 1 }));
  const sway = Math.sin(t * (P.wind >= 2 ? 5 : 1.6)) * [1, 3, 9, 13][P.wind];
  list.push(it("reeds", "reeds", W - 8, WL - 9, { z: 6, rot: sway }));
  for (let x = 56, i = 0; x < W; x += 24, i++) list.push(it(`river${i}`, `water${P.ice ? "Ice" : ""}${P.light}`, x, WL - 1, { f: step(t, 700) % 2, z: 5 }));
  if (P.lamp) {
    list.push({ k: "glow", glow: 30, x: 6, y: FEET - 4, z: 3, op: 1 });
    list.push(it("lamp", "lamp", 4, FEET - 6, { z: 6 }));
  }
}
const crossAt = (W) => W - 22; // the cross's left edge: far out from the bank
const onWater = (list, P, t, W) => {
  const x = crossAt(W);
  list.push(it("cross", P.cross === "ice" ? "crossIce" : "crossWood", x, WL - 8, { z: 3 }));
  list.push(it("ripple", "wake", x - 2, WL - 1, { f: step(t, 900) % 2, z: 7, op: 0.7 }));
};

// The swim: three wait, wade in, swim; the first lifts the cross and holds it
// still; all wade back to the blankets, the cross still in his hands.
const SWIMMERS = [
  { k: "s0", land: "man", swim: "swimMan", wrap: null, from: 46, arrive: 10, stop: -4, back: 44 },
  { k: "s1", land: "woman", swim: "swimWoman", wrap: "wrapWoman", from: 35, arrive: 11.6, stop: -22, back: 32 },
  { k: "s2", land: "man2", swim: "swimMan2", wrap: "wrapMan", from: 24, arrive: 12.4, stop: -37, back: 21 },
];
const SWIM = { go: 1.4, wet: 3.4, reach: 10, still: [11, 16.5], back: 20.5 };
const EDGE = 60; // where the bank meets the water
function swim(t, W, P) {
  const L = [], cx = crossAt(W), ashore = t >= SWIM.back;
  river(L, P, t, W);
  if (t < SWIM.reach) onWater(L, P, t, W);
  SWIMMERS.forEach((s, i) => {
    const winner = i === 0, atX = cx + (winner ? -3 : s.stop - 2), wet = SWIM.wet + i * 0.8, start = wet - 2;
    if (t < wet) { // on the bank, then down into the river
      const u = span(t, start, wet), x = mix(s.from, EDGE - 4 + i * 2, u);
      L.push(it(s.k, s.land, x, FEET - 18 + u * 3, { f: u > 0 && u < 1 ? 1 + (step(t, 160) % 2) : 0, z: 4 }));
      if (u === 0) puffAt(L, P, s.k, t, mouthX(x, 1), FEET - 13, 1, i);
    } else if (t < SWIM.back - 4) { // swimming
      const u = span(t, wet, s.arrive), x = mix(EDGE - 4, atX - 3, u);
      if (winner && t >= SWIM.reach) { // the cross in both hands, lifted, then still
        const lift = span(t, SWIM.reach, SWIM.still[0]);
        L.push(it(s.k, P.cross === "ice" ? "holdIce" : "holdWood", cx - 4, mix(WL - 12, WL - 17, lift), { z: 3, held: true }));
        puffAt(L, P, s.k, t, cx + 7, WL - 4, 1, i);
      } else {
        L.push(it(s.k, s.swim, x, WL - 8 + (u < 1 ? step(t, 400 + i * 30) % 2 : 0), { f: u < 1 ? step(t, 380 + i * 40) % 2 : 0, z: 3 }));
        if (u < 1) L.push(it(`${s.k}-wake`, "wake", x - 3, WL - 1, { f: step(t, 300) % 2, z: 6 }));
        puffAt(L, P, s.k, t, x + 11, WL - 3, 1, i);
      }
      if (t < wet + 0.5) L.push(it(`${s.k}-sp`, "splash", EDGE, WL - 4, { z: 7 }));
    } else if (!ashore) { // wading back
      const u = span(t, SWIM.back - 4, SWIM.back), x0 = winner ? cx - 4 : atX - 3, x = mix(x0, s.back, u);
      const rise = span(x, EDGE + 8, EDGE - 8); // 1: on the bank
      if (winner) L.push(it(s.k, P.cross === "ice" ? "holdIce" : "holdWood", x, mix(WL - 17, FEET - 24, x < EDGE + 8 ? 1 - span(x, EDGE - 8, EDGE + 8) : 0), { z: x < EDGE - 2 ? 4 : 3, held: true }));
      else if (rise === 0 && x > EDGE + 6) L.push(it(s.k, s.swim, x, WL - 8, { f: step(t, 420) % 2, flip: true, z: 3 }));
      else L.push(it(s.k, s.land, x, FEET - 18 + (x > EDGE - 4 ? 3 : 0), { f: 1 + (step(t, 200) % 2), flip: true, z: x < EDGE - 2 ? 4 : 3 }));
    } else if (winner) { // on the bank: a blanket over his shoulders, the cross in his hands
      L.push(it(s.k, P.cross === "ice" ? "holdWrapIce" : "holdWrapWood", s.back, FEET - 18, { z: 4.6, held: true }));
      puffAt(L, P, s.k, t, s.back + 9, FEET - 13, 1, i);
    } else {
      L.push(it(s.k, s.wrap, s.back, FEET - 18, { z: 4, flip: i === 1 }));
      puffAt(L, P, s.k, t, mouthX(s.back, i === 1 ? -1 : 1), FEET - 13, i === 1 ? -1 : 1, i);
    }
  });
  folk(L, P, "h0", ashore ? "helpMan" : "helpManB", 0, { z: 3.5 });
  folk(L, P, "h1", ashore ? "helpWoman" : "helpWomanB", 10, { z: 3.5 });
  puffAt(L, P, "h0", t, mouthX(0, 1), FEET - 13, 1, 3);
  return L;
}
// Dawn: people wait on the cold bank, the cross already stands far out.
function bank(t, W, P) {
  const L = [];
  river(L, P, t, W);
  onWater(L, P, t, W);
  [["helpMan", 3, 1], ["helpWomanB", 17, 1], ["waitMan", 34, 1]].forEach(([who, x, d], i) => {
    const hop = i === 2 && step(t, 500) % 6 === 0 ? 1 : 0; // a stamp of the feet against the cold
    folk(L, P, `p${i}`, who, x, { d, feet: FEET - hop, f: 4 });
    puffAt(L, P, `p${i}`, t, mouthX(x, d), FEET - 13, d, i);
  });
  return L;
}
// The river empty, the bank trodden; one late walker takes a bottle home.
function empty(t, W, P) {
  const L = [];
  river(L, P, t, W, { trod: true });
  const u = span(t, 1, 11), x = mix(36, -2, u);
  if (u < 1) {
    folk(L, P, "w0", "carryMan", x, { d: -1, f: u > 0 ? step(t, 220 / P.hurry) % 4 : 4, op: 1 - span(u, 0.85, 1) });
    puffAt(L, P, "w0", t, mouthX(x, -1), FEET - 13, -1);
  }
  return L;
}
// Bottles of water carried home to the door.
function water(t, W, P) {
  const L = [], door = 26;
  L.push(it("house", P.ice ? "houseSnow" : "house", 1, H - 29, { z: 1 }));
  [["carryWoman", 0], ["child", 2.2], ["carryMan", 4.6]].forEach(([who, wait], i) => {
    const u = span(t * P.hurry, wait, wait + 10), x = mix(W - 14 - i, door - 4, u), op = Math.min(span(t * P.hurry, wait, wait + 0.6), 1 - span(u, 0.94, 1));
    if (op <= 0) return;
    const rot = P.slip && i === 0 && u > 0.35 && u < 0.43 ? [0, -9, 8, -6, 4, 0][step(t, 130) % 6] : 0;
    if (who === "child") L.push(it(`w${i}`, "child", x, H - 14, { f: step(t, 240) % 2, flip: true, z: 4, op }));
    else folk(L, P, `w${i}`, who, x, { d: -1, f: step(t, 220 / P.hurry) % 4, feet: H, op, rot });
    puffAt(L, P, `w${i}`, t, mouthX(x, -1), who === "child" ? H - 9 : H - 13, -1, i);
  });
  if (P.lamp) L.push({ k: "glow", glow: 30, x: 26, y: H - 10, z: 3, op: 1 });
  return L;
}
// The night before: a child at a lit window looks up; the sky is said to open, a wish rises.
function windowScene(t, W, P) {
  const L = [], hx = Math.max(1, Math.round(W * 0.12));
  L.push(it("house", P.ice ? "houseLitSnow" : "houseLit", hx, H - 29, { z: 1 }));
  L.push(it("child", "looker", hx + 7, H - 29 + 16, { z: 2 }));
  L.push({ k: "warm", glow: 36, x: hx + 11, y: H - 10, z: 3, op: 0.7 });
  L.push({ k: "sky", glow: 62, x: hx + 58, y: 7, z: 0, op: 0.85 * span(t, 2, 8), sky: true });
  [[40, 3], [52, 12], [63, 2], [76, 9], [88, 4], [70, 18], [100, 13], [47, 21]].forEach(([x, y], i) => {
    if (hx + x > W - 4) return;
    L.push(it(`st${i}`, "star", hx + x, y, { z: 1, op: 0.55 + 0.45 * Math.sin(t * 0.7 + i * 1.7) ** 2 }));
  });
  const u = span(t, 5, 13);
  if (u > 0 && u < 1) L.push(it("wish", "star", hx + 14 + u * 36, H - 16 - u * 20, { z: 4, op: Math.min(1, u * 5, (1 - u) * 4) }));
  return L;
}

// The eve: four winds over a bare hill, the trees leaning with them; then the
// winner (in a real wind) or stillness.
const EVE = { gather: { w: 1.3, meet: 6 }, wrestle: { w: 2.6, meet: 3 }, settle: { w: 2.2, meet: 2.5 } };
const verdictAt = (kind) => DUR[kind] - 6;
// The trees' lean in degrees: to and fro while the winds wrestle; after the
// verdict it stays (a real wind) or goes upright (stillness).
function lean(kind, t, P) {
  const o = EVE[kind], end = verdictAt(kind);
  const bout = (s) => Math.sin(s * o.w * 0.9) * 13 * span(s, 1, o.meet + 1);
  if (t < end) return bout(t);
  return mix(bout(end), P.verdict === "wind" ? 23 + Math.sin(t * 6) * 3 : 0, span(t, end, end + 1.6));
}
function eve(kind, t, W, P) {
  const L = [], o = EVE[kind], end = verdictAt(kind), cx = clamp(Math.round(W * 0.46), 38, W - 38);
  L.push(it("hill", P.ice ? "hillSnow" : "hillEarth", cx - 38, H - 11, { z: 1 }));
  const a = lean(kind, t, P);
  [[-19, H - 8 - 17, 0], [9, H - 9 - 17, 1]].forEach(([dx, y, i]) => L.push(it(`tree${i}`, "tree", cx + dx, y, { z: 2, rot: a * (i ? 0.85 : 1), flip: !!i })));
  // the winds come from four sides, cross and circle
  const FROM = [[-18, 9], [W + 2, 5], [cx - 50, -7], [cx + 36, -7]];
  for (let i = 0; i < 4; i++) {
    const come = span(t, i * (kind === "gather" ? 1.3 : 0.4), o.meet + i * 0.3);
    const ang = t * o.w + i * (Math.PI / 2), rx = 22 + (i % 2) * 8, ry = 4 + (i % 2) * 3;
    let x = mix(FROM[i][0], cx - 8 + Math.cos(ang) * rx, come), y = mix(FROM[i][1], 7 + Math.sin(ang) * ry, come);
    let flip = come < 1 ? FROM[i][0] > cx - 8 : Math.sin(ang) > 0, op = span(t, i * 0.3, i * 0.3 + 0.8);
    if (t >= end) {
      const u = span(t, end, end + 1.6);
      if (P.verdict === "wind" && i === 0) { // it has won: it blows on across, to the right
        const v = ((t - end) / 2.4) % 1;
        x = cx - 38 + v * 60; y = 5 + Math.sin(t * 3) * 1.5; flip = false; op = clamp(Math.sin(v * Math.PI) * 2.5);
      } else op *= 1 - u;
    }
    if (op > 0.02) L.push(it(`wind${i}`, `wind${i}`, x, Math.max(0, y), { flip, z: 3, op }));
  }
  // dry leaves: whirled, then blown away or settling
  for (let i = 0; i < 3; i++) {
    const ang = t * o.w * 1.2 + i * 2.1, u = span(t, end, end + 2.5);
    let x = cx + Math.cos(ang) * (14 + i * 6), y = 17 + Math.sin(ang * 1.3) * 6, rot = ang * 90;
    if (t >= end) {
      if (P.verdict === "wind") x = mix(x, W + 6, u);
      else { x = mix(x, cx - 8 + i * 11, u); y = mix(y, H - 8, u); rot = mix(rot, 0, u); }
    }
    if (t > o.meet - 1) L.push(it(`leaf${i}`, "leaf", x, y, { z: 4, rot: Math.round(rot) }));
  }
  // a bottle of water carried home past the hill (not while the winds only gather)
  if (kind !== "gather") {
    const u = span(t * P.hurry, 1, 15), x = mix(W - 13, -4, u), op = Math.min(span(t, 1, 1.6), 1 - span(u, 0.93, 1));
    if (op > 0) {
      const rot = P.slip && u > 0.45 && u < 0.53 ? [0, -9, 8, -6, 4, 0][step(t, 130) % 6] : 0;
      folk(L, P, "w0", "carryWoman", x, { d: -1, f: u < 1 ? step(t, 220 / P.hurry) % 4 : 4, feet: H, op, rot, z: 5 });
      puffAt(L, P, "w0", t, mouthX(x, -1), H - 13, -1);
      if (P.lamp) L.push({ k: "glow", glow: 30, x: x + 6, y: H - 9, z: 4, op });
    }
  }
  return L;
}
function compose(t, W, P) {
  const kind = P.scene;
  if (kind === "gather" || kind === "wrestle" || kind === "settle") return eve(kind, t, W, P);
  return { swim, bank, empty, water, window: windowScene }[kind](t, W, P);
}

// ---- drawing
const MAX_W = 200; // art px
const spriteOf = (name) => (name === "umbrella" ? sharedArt().umbrella : sprites()[name]);
// Put the items into a box's root, keeping the elements there are (transform and opacity only move them).
function paintItems(root, items) {
  const have = root.items || (root.items = new Map()), seen = new Set();
  for (const d of items) {
    seen.add(d.k);
    let e = have.get(d.k);
    const sig = d.glow ? `glow${d.glow}${d.sky ? "s" : ""}` : d.s;
    if (e && e.sig !== sig) { e.el.remove(); e = null; }
    if (!e) {
      let el;
      if (d.glow) {
        const t = document.createElement("template");
        t.innerHTML = d.sky ? glowHtml(d.glow * 2, 0, 0, "radial-gradient(ellipse, rgba(255,248,214,.95) 0%, rgba(255,240,190,.55) 30%, rgba(255,240,190,0) 70%)")
          : steadyGlowHtml(d.glow * 2, 0, 0);
        el = t.content.firstChild;
        el.style.animation = "none";
        el.style.left = el.style.top = `${-d.glow}px`;
        const w = document.createElement("div");
        w.style.cssText = "position:absolute;left:0;top:0";
        w.appendChild(el);
        el = w;
      } else el = frameEl(spriteOf(d.s), 0, 0, 0, {});
      el.dataset.k = d.k;
      root.appendChild(el);
      have.set(d.k, (e = { el, sig }));
    }
    e.el.dataset.s = d.s || "glow";
    e.el.style.zIndex = String(Math.round(d.z * 10));
    e.el.style.opacity = String(d.op == null ? 1 : Math.round(d.op * 100) / 100);
    if (d.glow) { e.el.style.transform = `translate(${d.x * 2}px,${d.y * 2}px)`; continue; }
    const sp = spriteOf(d.s);
    // a sprite with an outline, and an overlay on an outlined grid, start a pixel out
    const pad = d.over || !ART[d.s] || ART[d.s].ring !== false ? 1 : 0;
    e.el.style.transformOrigin = "50% 100%";
    e.el.style.transform = `translate(${(d.x - pad) * 2}px,${(d.y - pad) * 2}px)${d.rot ? ` rotate(${Math.round(d.rot)}deg)` : ""}`;
    e.el.firstChild.style.transform = d.flip ? "scaleX(-1)" : "";
    setFrame(e.el, sp, d.f);
  }
  for (const [k, e] of have) if (!seen.has(k)) { e.el.remove(); have.delete(k); }
}
const widthFor = (boxW) => Math.min(MAX_W, Math.floor(boxW / 2));
function paintBox(box) {
  const d = box.data, root = box.el.firstChild;
  if (!root || !d.P) return;
  const W = widthFor(box.w);
  root.style.left = `${Math.floor((box.w - W * 2) / 2)}px`;
  root.style.width = `${W * 2}px`;
  root.dataset.scene = d.P.scene;
  root.dataset.t = d.t.toFixed(1);
  paintItems(root, compose(d.t, W, d.P));
}
// The card the scene stands on: a wide one (not the weather card) whose band
// above covers the least of what is drawn there (a blank one when there is one).
function sceneCard(run, cards) {
  const own = ownCard(run), others = cards.filter((c) => c.el !== own), list = others.length ? others : cards;
  const wide = byTop(list, (c) => c.width >= 250 && c.top < innerHeight - 8);
  const of = wide.length ? wide : list.filter((c) => c.width >= Math.max(...list.map((k) => k.width)) - 8);
  const cost = (c) => inkCost(c, c.left + 4, c.width - 8, H * 2 - 3);
  const least = of.length ? Math.min(...of.map(cost)) : 0;
  return of.find((c) => cost(c) <= least);
}
function scene(run, data) {
  return run.decorate({
    id: "bg-scene", zone: "top", h: H * 2, inset: 4, sink: 3, data,
    pick: (cards, d) => {
      let on = cards.filter((c) => c.el === d.data.card);
      if (!on.length) { const c = sceneCard(run, cards); d.data.card = c && c.el; on = c ? [c] : []; }
      return on;
    },
    draw(box) {
      box.el.innerHTML = '<div class="bg-scene" style="position:absolute;top:0;height:100%;overflow:hidden"></div>';
      paintBox(box);
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: "ease-out" }),
  });
}

// ---- one sequence: one scene from its first second to its last
async function play(run, ctx) {
  if (!(await run.settle(1500))) return;
  const P = plan(ctx);
  let d = run.bg;
  if (!d || d.dead) d = run.bg = scene(run, { P, t: 0, card: null });
  else {
    // the last picture fades, the new one comes: nothing jumps
    for (const b of boxesOf(d)) run.fx(b.el, [{ opacity: 1 }, { opacity: 0 }, { opacity: 1 }], { duration: 700 });
    if (!(await run.sleep(350))) return;
    Object.assign(d.data, { P, t: 0 });
  }
  const t0 = performance.now(), end = DUR[P.scene];
  for (;;) {
    d.data.t = Math.min(end, (performance.now() - t0) / 1000);
    for (const b of boxesOf(d)) paintBox(b);
    if (d.data.t >= end) return;
    if (!(await run.sleep(80))) return;
  }
}

defineSeason({
  id: "bogojavljenje-rs",
  name: "Bogojavljenje",
  since: "0.3.4",
  aka: ["Богојављење", "Krstovdan"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["serbia"],
  date: DATE.fixed(1, 19),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy" },
    caps: true,
    decor: { name: "the river, the window or the walk home", id: "bg-scene", min: 1 },
  },
  internals: {
    ART, BG_PAL, CROSS, HOLD, HOLD_WRAP, MAN, WOMAN, SWIM_MAN, SWIM_WOMAN, CARRY_MAN, CARRY_WOMAN, TREE,
    plan, sceneOf, compose, lean, verdictAt, DUR, SWIM, H, WL, FEET, widthFor, crossAt, sprites,
  },
});

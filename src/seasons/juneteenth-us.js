// juneteenth-us: Juneteenth, 19 June (one day: a family's quiet visit to the graves in the morning, the cookout and the red table in the afternoon, a reading from a sheet of paper at dusk, lamps and a festival far off at night)
//
// A family of today, in ordinary good summer clothes, and its neighbours.
// Nothing of the past is drawn: no people of 1865, no soldiers, no chains,
// no flag of any kind, no watermelon, no text. The red is strawberries, a
// red velvet cake and a jug of red hibiscus tea. The church service, the
// parade and the speeches' words are not acted.
//
// The day, by phase (plan() decides; the unit tests pin it down):
//   small hours  the grill stands cold; a parent walks by with a lantern
//                (the show's own quiet scene).
//   dawn         a parent sets the table: the cloth goes on (the show's own).
//   morning      grandmother, parent and child come to two plain stones,
//                stand quietly while she tells, and go.
//   afternoon    the red table with the family round it, the grill beside it
//                with its lid closed; a neighbour brings a covered dish; a
//                child bats a ball a parent pitches.
//   dusk         one reads aloud from a sheet of paper to the others; the
//                red table stands by.
//   night        lamps over the table; a park festival far off.
// Weather: in rain and storm the cake and the strawberries go under clear
// covers, the jug gets a lid, everyone outdoors holds an umbrella in a hand
// and the ball game is left out; in snow the food is covered, snow settles
// on everything and there is no game; in heat people sweat (walkers wear
// dark glasses); when freezing there is breath; lamps at dusk, at night and
// in fog; in wind the tablecloth and the paper flutter and the smoke drifts.
// No figure is at an open fire: the grill's lid is closed, there is no flame.
// A scene that finds no card wide enough puts its main prop on the bottom
// edge of the screen.

// ---- art
const JT_PAL = {
  ...PAL,
  x: "#b57c55", z: "#996142", q: "#7e4d32", // three skins
  i: "#c9c7c2", // grey hair, grey stone's light
  h: "#b59a6a", // khaki
  f: "#f0b33c", p: "#2f8c86", j: "#8d7cc0", m: "#4f8a5b", // summer clothes: yellow, teal, lavender, green
  t: "#a80f2e", c: "#b31b32", // the tea, the cake
  S: "#99a0a8", T: "#6f7780", // stones
};
const SKINS = ["x", "z", "q"];

// Adults, 12 × 17, facing right. H hair, S skin, C top, A sleeve, L skirt or
// trousers, K legs, B shoes. Front hand at (10, 8), back hand (2, 9).
const AD_TOP = [
  "....HHHH....", "...HHHHHH...", "...HHSSSSS..", "...HSSSkSS..", "...HHSSSSS..", "....SSSS....",
  "...CCCCCC...", "..CCCCCCCC..", "..ACCCCCCAS.", "..SCCCCCC...", "...CCCCCC...", "...LLLLLL...",
];
const AD_HAIR = {
  short: { 2: "...HHSSSSS.." },
  round: { 0: "...HHHHHH...", 1: "..HHHHHHHH..", 2: "..HHHSSSSS..", 3: "..HHSSSkSS..", 4: "...HHSSSSS.." },
  bun: { 0: "..HH.HHH....", 1: ".HHHHHHHH...", 2: "..HHHSSSSS.." },
  tied: { 0: "....HHHH....", 1: "...HHHHHH...", 2: ".HHHHSSSSS..", 3: ".HHHSSSkSS.." },
};
const AD_ARMS = {
  swing: { 8: "..CCCCCCCAS.", 9: "..SACCCCC..." },
  up: { 6: ".S.CCCCCC.S.", 7: ".ACCCCCCCCA.", 8: "...CCCCCC...", 9: "...CCCCCC..." },
  // one hand lifted a little, telling
  tell: { 5: "....SSSS..S.", 6: "...CCCCCC.A.", 7: "..CCCCCCCA..", 8: "..ACCCCCC...", 9: "..SCCCCCC..." },
  out: { 8: "SACCCCCCCCAS", 9: "...CCCCCC..." },
};
// Legs: trousers (K the trousers) or a dress (a skirt, bare legs).
const AD_LEGS = {
  trousers: {
    a: ["...LL..LL...", "..KK....KK..", "..KK....KK..", ".KK......KK.", ".BB......BBB"],
    pass: ["....LLLL....", "....KKK.....", "....KKK.....", "....KK......", "....BBB....."],
    b: ["...LL..LL...", "...KK...KK..", "...KK....KK.", "..KK.....KK.", "..BB.....BBB"],
    stand: ["...LL..LL...", "...KK..KK...", "...KK..KK...", "...KK..KK...", "..BBB..BBB.."],
    jump: ["..LL...LL...", ".KK.....KK..", ".BB......BB.", "............", "............"],
    slip: [".LL......LL.", "KK........KK", "KK........KK", "BB........BB", "............"],
  },
  dress: {
    a: ["..LLLLLLLL..", "..LLLLLLLL..", "..SS....SS..", ".SS......SS.", ".BB......BBB"],
    pass: ["..LLLLLLLL..", "..LLLLLLLL..", "....SSS.....", "....SS......", "....BBB....."],
    b: ["..LLLLLLLL..", "..LLLLLLLL..", "...SS....SS.", "..SS.....SS.", "..BB.....BBB"],
    stand: ["..LLLLLLLL..", "..LLLLLLLL..", "...SS..SS...", "...SS..SS...", "..BBB..BBB.."],
    jump: ["..LLLLLLLL..", ".LLLLLLLLLL.", ".BB......BB.", "............", "............"],
    slip: ["..LLLLLLLL..", "SS........SS", "SS........SS", "BB........BB", "............"],
  },
};
// Kids, 10 × 14. Front hand at (8, 7), back hand (2, 8).
const KD_TOP = [
  "...HHHH...", "..HHHHHH..", "..HHSSSS..", "..HSSSkSS.", "..HHSSSS..",
  "...CCCC...", "..CCCCCC..", "..ACCCCAS.", "..SCCCC...", "...LLLL...",
];
const KD_PUFFS = { 0: ".HH...HH..", 1: ".HHHHHHH.." };
const KD_ARMS = {
  swing: { 7: "..CCCCCAS.", 8: "..SACCC..." },
  up: { 5: ".S.CCCC.S.", 6: ".ACCCCCCA.", 7: "...CCCC...", 8: "...CCCC..." },
  out: { 7: "SACCCCCCAS", 8: "...CCCC..." },
};
const KD_LEGS = {
  trousers: {
    a: ["..LL..LL..", ".KK....KK.", ".KK....KK.", ".BB....BBB"],
    pass: ["...LLL....", "...KKK....", "...KK.....", "...BBB...."],
    b: ["..LL..LL..", "..KK...KK.", "..KK...KK.", "..BB...BBB"],
    stand: ["..LL..LL..", "..KK..KK..", "..KK..KK..", ".BBB..BBB."],
    jump: [".LL...LL..", ".BB....BB.", "..........", ".........."],
    slip: ["LL......LL", "KK......KK", "BB......BB", ".........."],
  },
  dress: {
    a: [".LLLLLLLL.", "..SS..SS..", ".SS....SS.", ".BB....BBB"],
    pass: [".LLLLLLLL.", "...SSS....", "...SS.....", "...BBB...."],
    b: [".LLLLLLLL.", "...SS.SS..", "..SS...SS.", "..BB...BBB"],
    stand: [".LLLLLLLL.", "..SS..SS..", "..SS..SS..", ".BBB..BBB."],
    jump: ["LLLLLLLLLL", ".BB....BB.", "..........", ".........."],
    slip: [".LLLLLLLL.", "SS......SS", "BB......BB", ".........."],
  },
};
// Frames: walk 0–3, jump 4, slip 5, stand 6, both arms up 7, telling 8.
const WALK = 0, JUMP = 4, SLIP = 5, STAND = 6, UP = 7, TELL = 8, BAT_HIGH = 9, BAT_SWUNG = 10;
function body(top, legs, arms) {
  const up = (a) => fr(top, a || {});
  return [
    [...up(), ...legs.a], [...up(arms.swing), ...legs.pass], [...up(), ...legs.b], [...up(arms.swing), ...legs.pass],
    [...up(arms.up), ...legs.jump], [...up(arms.out), ...legs.slip], [...up(), ...legs.stand], [...up(arms.up), ...legs.stand],
    [...up(arms.tell || arms.up), ...legs.stand],
  ];
}
// Who is who: build, hair, dress or trousers, colours, skin.
const PEOPLE = {
  gran: { hair: "bun", legs: "dress", skin: "z", map: { H: "i", C: "j", A: "j", L: "j", B: "a" } },
  mother: { hair: "round", legs: "dress", skin: "q", map: { H: "k", C: "f", A: "f", L: "f", B: "a" } },
  father: { hair: "short", legs: "trousers", skin: "z", map: { H: "k", C: "w", A: "w", L: "h", K: "h", B: "a" } },
  neighbour: { hair: "tied", legs: "dress", skin: "x", map: { H: "k", C: "p", A: "p", L: "p", B: "a" } },
  uncle: { hair: "short", legs: "trousers", skin: "q", map: { H: "k", C: "m", A: "m", L: "a", K: "a", B: "k" } },
  girl: { kid: true, legs: "dress", skin: "z", map: { H: "k", C: "p", A: "p", L: "p", B: "w" } },
  boy: { kid: true, legs: "trousers", skin: "x", map: { H: "k", C: "v", A: "v", L: "h", K: "S", B: "w" } },
};
function frames(who) {
  const P = PEOPLE[who];
  const top = P.kid ? fr(KD_TOP, who === "girl" ? KD_PUFFS : {}) : fr(AD_TOP, AD_HAIR[P.hair]);
  const list = body(top, (P.kid ? KD_LEGS : AD_LEGS)[P.legs], P.kid ? KD_ARMS : AD_ARMS);
  // S is the skin; a map whose K is "S" has bare legs (shorts).
  return tint(list, colours(P));
}
// A figure's map with its skin in it (tint leaves a capital without a colour clear).
const colours = (P) => ({ ...P.map, S: P.skin, ...(P.map.K === "S" ? { K: P.skin } : {}) });
// The boy's two batting frames: the bat over the shoulder, and swung through.
function batting(list) {
  const stand = padTo(list[STAND], 16).map((r) => "..." + r.slice(0, 13));
  const k = PEOPLE.boy.skin;
  const high = dots(stand, [[4, 7, "v"], [3, 7, k], [3, 6, "b"], [2, 5, "b"], [2, 4, "b"], [1, 3, "b"], [1, 2, "b"], [0, 1, "b"], [0, 0, "b"], [1, 0, "b"]]);
  const swung = dots(stand, [[11, 7, k], [12, 7, "b"], [13, 7, "b"], [14, 7, "b"], [15, 7, "b"], [15, 6, "b"]]);
  return [high, swung];
}
// All frames of a figure on one width (the batting ones are wider).
const sheet = (who) => {
  const list = frames(who);
  if (who !== "boy") return list;
  return [...list.map((f) => padTo(f, 16).map((r) => "..." + r.slice(0, 13))), ...batting(list)];
};

// ---- the grid helpers of the scenes
const put = (g, rows, x, y) => stamp(g, rows, x, y);
// Flip a figure to face left.
const left = (f) => mirror(f);
// An open umbrella held in a hand: a canopy 13 wide with its top at (cx − 6,
// y), the stick down to the hand at (cx, hy).
const BROLLY = ["....uuuuu....", "..uuvvvvvuu..", ".uvvvvvvvvvu.", "uuuuuuuuuuuuu", "u..u..k..u..u"];
function brolly(g, cx, y, hy, skin) {
  g = put(g, BROLLY, cx - 6, y);
  const list = [];
  for (let k = y + 5; k <= hy; k++) list.push([cx, k, "k"]);
  list.push([cx + 1, hy, skin], [cx, hy + 1, skin]);
  return dots(g, list);
}

// The red table, 46 wide, base at the bottom. The people at its ends, the
// jug of red tea, the red velvet cake, the bowl of strawberries.
const TABLE_H = 32, TABLE_DRY = 21;
const BUSTS = {
  gran: ["...HHH...", "..HHHHH..", ".HHHHHHH.", ".HSSSSSH.", ".SSkSkSS.", "..SSSSS..", "...SSS...", ".CCCCCCC.", "CCCCCCCCC", "CCCCCCCCC"],
  uncle: [".........", "..HHHHH..", ".HHHHHHH.", ".HSSSSSH.", "..SkSkS..", "..SSSSS..", "...SSS...", ".CCCCCCC.", "CCCCCCCCC", "CCCCCCCCC"],
};
const bust = (who) => {
  const P = PEOPLE[who];
  return tint([BUSTS[who]], colours(P))[0];
};
const JUG = [ // red hibiscus tea in a glass jug
  "ggggggg.", ".gtttggg", ".ttttt.g", ".tntttg.", ".tnttttg", ".ttttggg", ".ttttt..", ".ttttt..", "..ggg...",
];
const CAKE = [ // red velvet: white frosting, two red layers, a stand
  "....r.....", "..nnnrnn..", ".nnnnnnnn.", ".cccccccc.", ".cccccccc.", ".nnnnnnnn.", ".cccccccc.", ".cccccccc.", "gggggggggg", "....gg....", "..gggggg..",
];
const BERRIES = [ // strawberries heaped in a white bowl
  "..e...e...", ".rrr.rrr..", ".ryr.ryre.", "..r.e.rrrr", ".rrrrr.ry.", "nrnrrnrnrn", "nnnnnnnnnn", ".nnnnnnnn.", "..iiiiii..",
];
const GLASS = ["g.g", "ttt", "ttt", "ggg"];
// Clear covers over the food (rain, snow): a pale outline, the red seen through.
function dome(g, x, y, w, h) {
  const list = [];
  for (let k = 2; k < w - 2; k++) list.push([x + k, y, "g"]);
  list.push([x + 1, y + 1, "g"], [x + w - 2, y + 1, "g"], [x + Math.floor(w / 2), y - 1, "u"]);
  for (let k = 2; k < h; k++) list.push([x, y + k, "g"], [x + w - 1, y + k, "g"]);
  return dots(g, list);
}
const LAMPS_X = [7, 15, 23, 31, 39];
// o: people, cloth, food, covered, flutter, umbrella, lamps
function table(o) {
  let g = blank(46, TABLE_H);
  const top = 22; // the table top's row
  if (o.people) {
    g = put(g, bust("gran"), 0, top - 10);
    g = put(g, bust("uncle"), 37, top - 10);
  }
  if (o.food) {
    g = put(g, JUG, 10, top - 9);
    g = put(g, CAKE, 19, top - 11);
    g = put(g, BERRIES, 29, top - 9);
    if (o.covered) {
      g = dome(g, 18, top - 12, 12, 12);
      g = dome(g, 28, top - 10, 12, 10);
      g = dots(g, [[10, top - 10, "a"], [11, top - 10, "a"], [12, top - 10, "a"], [13, top - 10, "a"], [14, top - 10, "a"], [15, top - 10, "a"], [16, top - 10, "a"], [13, top - 11, "a"]]);
    }
    if (o.people) {
      g = put(g, GLASS, 6, top - 4);
      g = put(g, GLASS, 37, top - 4);
    }
  }
  const boards = ["l".repeat(46), "b".repeat(46)];
  if (o.cloth) {
    const hem = o.flutter ? ["nnnnnnwwwwnnnnnnwwwwnnnnnnwwwwnnnnnnwwwwnnnnnn", "w..www....www....www....www....www....www...ww"] : ["w".repeat(46), "ww.".repeat(16).slice(0, 46)];
    g = put(g, ["n".repeat(46), "n".repeat(46), "w".repeat(46), ...hem], 0, top);
  } else g = put(g, boards, 0, top);
  const legs = [];
  for (let y = o.cloth ? top + 5 : top + 2; y < TABLE_H; y++) for (const x of [3, 4, 41, 42]) legs.push([x, y, "a"]);
  g = dots(g, legs);
  if (o.umbrella && o.people) {
    g = brolly(g, 6, top - 17, top - 3, PEOPLE.gran.skin);
    g = brolly(g, 39, top - 17, top - 3, PEOPLE.uncle.skin);
  }
  if (o.lamps) {
    const list = [];
    for (let y = 1; y < top; y++) for (const x of [0, 45]) if (g[y][x] === ".") list.push([x, y, "a"]);
    for (let x = 1; x < 45; x++) list.push([x, Math.round(1 + 2 * Math.sin((Math.PI * x) / 45)), "k"]);
    for (const x of LAMPS_X) {
      const y = Math.round(1 + 2 * Math.sin((Math.PI * x) / 45));
      list.push([x, y + 1, "y"], [x - 1, y + 2, "y"], [x, y + 2, "n"], [x + 1, y + 2, "y"], [x, y + 3, "y"]);
    }
    g = dots(g, list);
  }
  return g;
}
const dry = (rows) => rows.slice(TABLE_H - TABLE_DRY);
const LAID = { people: true, cloth: true, food: true };
// The short table's frames (no umbrellas, no lamps).
const T_WOOD = 0, T_CLOTH = 1, T_LAID = 2, T_FLUTTER = 3, T_COVERED = 4, T_ALONE = 5, T_ALONE_COVERED = 6;
const TABLE = [
  table({}), table({ cloth: true }), table(LAID), table({ ...LAID, flutter: true }), table({ ...LAID, covered: true }),
  table({ cloth: true, food: true }), table({ cloth: true, food: true, covered: true }),
].map(dry);
// The tall table's frames (umbrellas or lamps).
const TT_WET = 0, TT_LAMPS = 1, TT_WET_LAMPS = 2, TT_SNOW_LAMPS = 3, TT_ALONE_COVERED = 4, TT_ALONE = 5;
const TABLE_TALL = [
  table({ ...LAID, covered: true, umbrella: true }), table({ ...LAID, lamps: true }), table({ ...LAID, covered: true, umbrella: true, lamps: true }),
  table({ ...LAID, covered: true, lamps: true }), table({ cloth: true, food: true, covered: true, lamps: true }), table({ cloth: true, food: true, lamps: true }),
];

// The grill, 30 wide: a barrel smoker with its lid closed, and an uncle
// beside it with his tongs (frames: tongs low, tongs up; no one by it).
const SMOKER = [
  ".TT...........", ".TT...........", ".TTkkkkkkkk...", "..kkTTTTTTkk..", ".kkkkkkkkkkkk.", "kkkkkkkkkkkkkk",
  "TTTTTTaaTTTTTT", "kkkkkkkkkkkkkk", ".kkkkkkkkkkkk.", "..kk......kk..", "..k........k..", "..k........k..", ".TTT......TTT.",
];
const GRILL_H = 30, GRILL_DRY = 19;
function grill(o) {
  let g = blank(30, GRILL_H);
  g = put(g, SMOKER, 0, GRILL_H - SMOKER.length);
  if (o.cook) {
    const f = left(sheet("uncle")[STAND]);
    g = put(g, f, 17, GRILL_H - f.length);
    const y = GRILL_H - f.length + 8, x = 17;
    g = dots(g, o.up ? [[x, y - 1, PEOPLE.uncle.skin], [x - 1, y - 2, "S"], [x - 1, y - 3, "S"], [x - 2, y - 4, "S"]] : [[x, y + 1, PEOPLE.uncle.skin], [x - 1, y + 2, "S"], [x - 1, y + 3, "S"], [x - 2, y + 4, "S"]]);
    if (o.umbrella) g = brolly(g, 25, GRILL_H - f.length - 6, GRILL_H - f.length + 9, PEOPLE.uncle.skin);
  }
  return g;
}
const GR_LOW = 0, GR_UP = 1, GR_ALONE = 2;
const GRILL = [grill({ cook: true }), grill({ cook: true, up: true }), grill({})].map((r) => r.slice(GRILL_H - GRILL_DRY));
const GRILL_WET = [grill({ cook: true, umbrella: true }), grill({ cook: true, up: true, umbrella: true }), grill({})];

// Two plain rounded stones in a tuft of grass, 22 × 11.
const STONES = [
  "..iiii................", ".iSSSSi.......iiii....", "iSSSSSSi.....iSSSSi...", "iSSSSSSi....iSSSSSSi..", "iSSSSSSi....iSSSSSSi..",
  "iSSSSSSi....iSSSSSSi..", "TSSSSSST....iSSSSSSi..", "TSSSSSST....TSSSSSST..", "TTTTTTTT....TTTTTTTT..", "e.eeeeee.e..eeeeeeee.e", "eeeeeeeeeeeeeeeeeeeeee",
];

// The reading, 42 wide: grandmother and a child seated, facing the reader,
// who holds a sheet of paper up.
const SEAT_AD = [
  "....HHHH....", "...HHHHHH...", "...HHSSSS...", "...HSSSkSS..", "...HHSSSS...", "....SSSS....",
  "...CCCCC....", "..CCCCCCC...", "..CCCCCCS...", "a.CCCCSS....", "a.LLLLLLLL..", "aaaLLLLLLL..", "a.a....SS...", "a.a....SS...", "a.a....BBB..",
];
const SEAT_KID = [
  "...HHHH...", "..HHHHHH..", "..HHSSSS..", "..HSSSkS..", "..HHSSS...", "..CCCC....", ".CCCCCC...", "a.CCCCS...", "a.LLLLLL..", "aaaaaLSS..", "a.a...SS..", "a.a...BB..",
];
const painted = (rows, who) => tint([rows], colours(PEOPLE[who]))[0];
const paper = (flutter) => [
  "nnnnnnnn", "nTTTTTTn", "nnnnnnnn", "nTTTTTnn", "nnnnnnnn", "nTTTTTTn", "nnnnnnnn", "nTTTTnnn", flutter ? "nnnnnnn." : "nnnnnnnn",
];
const READ_H = 30, READ_DRY = 20;
// frames: 0 reading, 1 the free hand lifted, 2 the paper lowered a little (and fluttering)
function reading(o) {
  let g = blank(42, READ_H);
  const base = READ_H;
  const granny = painted(SEAT_AD, "gran"), kid = painted(SEAT_KID, "girl");
  g = put(g, granny, 0, base - granny.length);
  g = put(g, kid, 12, base - kid.length);
  const P = PEOPLE.mother, sh = sheet("mother");
  const reader = left(sh[o.hand ? TELL : STAND]);
  const rx = 29, ry = base - reader.length;
  g = put(g, reader, rx, ry);
  const py = ry + (o.low ? 6 : 4);
  g = put(g, paper(o.flutter), 23, py);
  g = dots(g, [[30, py + 7, P.skin], [31, py + 7, P.skin], [31, py + 6, P.skin]]);
  if (o.umbrella) {
    g = brolly(g, 6, base - granny.length - 7, base - granny.length + 9, PEOPLE.gran.skin);
    g = brolly(g, 17, base - kid.length - 7, base - kid.length + 8, PEOPLE.girl.skin);
    g = brolly(g, 37, ry - 7, ry + 10, P.skin);
  }
  return g;
}
const READING = [reading({}), reading({ hand: true }), reading({ low: true, flutter: true })].map((r) => r.slice(READ_H - READ_DRY));
const READING_WET = [reading({ umbrella: true }), reading({ hand: true, umbrella: true }), reading({ low: true, flutter: true, umbrella: true })];

// A park festival far off, 34 × 17: trees, a small bandstand with a red and
// white roof, tiny players and people, small lamps; notes rise (2 frames).
function park(f) {
  let g = blank(34, 17);
  const tree = [".eee.", "eeeee", "eeeee", ".eee.", "..a..", "..a.."];
  g = put(g, tree, 0, 11);
  g = put(g, tree, 29, 11);
  g = put(g, ["......rr......", "....rrnnrr....", "..rrnnrrnnrr..", "rrnnrrnnrrnnrr"], 10, 3);
  const list = [];
  for (let y = 7; y < 15; y++) list.push([11, y, "n"], [22, y, "n"]);
  for (let x = 10; x < 24; x++) list.push([x, 15, "b"], [x, 16, "a"]);
  // the band on the stage and a few people before it, small
  [[13, "f"], [17, "v"], [20, "j"]].forEach(([x, c], i) => list.push([x, 11, SKINS[i]], [x, 12, c], [x, 13, c], [x, 14, "k"], [x + 1, 12, "y"]));
  [[6, "p"], [8, "w"], [26, "f"], [28, "m"]].forEach(([x, c], i) => list.push([x, 13, SKINS[i % 3]], [x, 14, c], [x, 15, c], [x, 16, "k"]));
  for (let x = 3; x < 31; x += 3) list.push([x, 9 + ((x / 3) % 2), "y"]);
  const notes = f ? [[5, 3], [28, 1]] : [[3, 5], [26, 3]];
  for (const [x, y] of notes) list.push([x + 1, y, "u"], [x + 2, y + 1, "u"], [x + 1, y + 1, "u"], [x + 1, y + 2, "u"], [x, y + 3, "u"], [x + 1, y + 3, "u"]);
  return dots(g, list);
}
const PARK = [park(0), park(1)];

// What walkers carry.
const DISH = ["....aa....", "..rrrrrr..", ".rrrrrrrr.", "nnnnnnnnnn", ".iiiiiiii."]; // a covered dish
const CLOTH_ROLL = ["nnnnnnnn", "nwwwwwwn", "nnnnnnnn"];
const LANTERN = [".kk.", "k..k", "kkkk", "kyyk", "kyyk", "kkkk"];
const MITT = [".aa.", "abba", "abba", ".aa."];
const BALL = [".nn.", "nrnn", "nnrn", ".nn."];

const A = (frames, o = {}) => ({ frames, pal: JT_PAL, ...o });
const snowOf = (frames) => snowTop(frames, { maxRow: 40 });
const headSnow = (frames) => snowTop(frames, { rel: true, maxRow: 2 });
const ART = {};
for (const who of Object.keys(PEOPLE)) {
  const list = sheet(who);
  ART[who] = A(list);
  ART[`${who}Snow`] = A(headSnow(list), { ring: false });
}
const PROPS = { table: TABLE, tableTall: TABLE_TALL, grill: GRILL, grillWet: GRILL_WET, stones: [STONES], reading: READING, readingWet: READING_WET, park: PARK };
for (const [k, list] of Object.entries(PROPS)) {
  ART[k] = A(list);
  ART[`${k}Snow`] = A(snowOf(list), { ring: false });
}
Object.assign(ART, { dish: A([DISH]), clothRoll: A([CLOTH_ROLL]), lantern: A([LANTERN]), mitt: A([MITT]), ball: A([BALL]) });
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
function plan(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm", snow = f === "snow", ph = ctx.phase;
  const w = { wet, snow, covered: wet || snow, umbrella: wet, lamps: lampsLit(ctx), wind: windOf(ctx) };
  if (smallHours(ctx)) return { ...w, scene: "rest", decor: ["grill"] };
  if (ph === "dawn") return { ...w, scene: "setup", decor: ["table", "grill"] };
  if (ph === "morning") return { ...w, scene: "graves", decor: ["stones"] };
  if (ph === "afternoon") return { ...w, scene: "cookout", decor: ["table", "grill"], game: !wet && !snow };
  if (ph === "dusk") return { ...w, scene: "reading", decor: ["table", "reading"] };
  return { ...w, scene: "lamps", decor: ["table", "park"] };
}
// The picture and frame of each decoration for a plan.
function lookOf(id, p) {
  if (id === "table") {
    const alone = p.scene === "reading";
    if (p.scene === "setup") return { sprite: "table", frame: T_WOOD };
    if (p.umbrella && !alone) return { sprite: "tableTall", frame: p.lamps ? TT_WET_LAMPS : TT_WET };
    if (p.lamps) {
      if (alone) return { sprite: "tableTall", frame: p.covered ? TT_ALONE_COVERED : TT_ALONE };
      return { sprite: "tableTall", frame: p.snow ? TT_SNOW_LAMPS : TT_LAMPS };
    }
    if (alone) return { sprite: "table", frame: p.covered ? T_ALONE_COVERED : T_ALONE };
    return { sprite: "table", frame: p.covered ? T_COVERED : T_LAID };
  }
  if (id === "grill") {
    const alone = p.scene === "rest" || p.scene === "setup";
    return { sprite: p.umbrella && !alone ? "grillWet" : "grill", frame: alone ? GR_ALONE : GR_LOW };
  }
  if (id === "reading") return { sprite: p.umbrella ? "readingWet" : "reading", frame: 0 };
  return { sprite: id, frame: 0 };
}
const AT = { table: 0.4, grill: 0.8, stones: 0.85, reading: 0.8, park: 0.7 };
// The blank spot a card is chosen for: the thing and the people who come to it.
const SPOT = { stones: { w: 150, up: 42 } };

// ---- decorations, and the bottom edge when no card is wide enough
const fitsOn = (sp) => (c) => c.width >= sp.w + 12 && c.room >= sp.h - 2;
const standingDecor = (d) => d && !d.dead && !d.leaving;
function retire(run, id) {
  const st = run.jt, d = st.D[id], e = st.edge[id];
  delete st.D[id];
  delete st.edge[id];
  if (e) e.remove();
  if (standingDecor(d)) DECOR.retire(d);
}
// A scene's prop fixed on the bottom edge of the screen.
function onEdge(run, id, sp, frame, frac) {
  const el = run.actor(sp, id);
  el.dataset.sfFixed = "";
  el.style.transform = `translate(${Math.round(Math.min(innerWidth - sp.w, Math.max(0, innerWidth * frac - sp.w / 2)))}px,${Math.round(innerHeight - sp.h - 1)}px)`;
  el.querySelectorAll("img.st").forEach((img) => { img.style.transform = `translateX(${-frame * sp.w}px)`; });
  return el;
}
const EDGE_AT = { table: 0.32, grill: 0.74, stones: 0.6, reading: 0.62, park: 0.8 };
function stand(run, id, p) {
  const st = run.jt, S = sprites(), L = lookOf(id, p), sp = S[L.sprite], snow = p.snow ? S[`${L.sprite}Snow`] : null;
  const key = `${L.sprite}:${p.snow}:${p.lamps}`;
  const old = st.D[id];
  if (standingDecor(old) && old.data.key === key) {
    if (old.data.frame !== L.frame) { old.data.frame = L.frame; DECOR.redraw(old); }
    return old;
  }
  if (st.edge[id] && st.edge[id].dataset.key === `${key}:${L.frame}`) return null;
  retire(run, id);
  const cards = DECOR.forDecor(run.owner);
  if (!cards.some(fitsOn(sp))) {
    // the park is only the far view: without room for it, it is left out
    if (id !== "park") {
      const el = (st.edge[id] = onEdge(run, id, sp, L.frame, EDGE_AT[id]));
      el.dataset.key = `${key}:${L.frame}`;
    }
    return null;
  }
  // the grill and the reader stand by the red table where its card has room
  const leader = (id === "grill" || id === "reading") && standingDecor(st.D.table) ? st.D.table : null;
  const beside = leader && [...leader.data.cards].some((el) => cards.some((c) => c.el === el && c.width >= leader.w + sp.w + 30));
  const taken = () => new Set(Object.entries(st.D).filter(([k, d]) => k !== id && !(beside && k === "table") && standingDecor(d)).flatMap(([, d]) => [...d.data.cards]));
  return (st.D[id] = run.decorate({
    id, zone: "centre-top", at: AT[id], w: sp.w, h: sp.h, inset: 6, sink: 2,
    ...(beside ? { follow: leader } : {}),
    data: { cards: new Set(), frame: L.frame, key },
    pick: (list, d) => {
      if (beside) return list.filter((c) => leader.data.cards.has(c.el) && fitsOn(sp)(c)).map((c) => (d.data.cards.add(c.el), c));
      const t = taken(), ok = fitsOn(sp);
      const free = keepChoice(list, d.data.cards, 1, (c) => ok(c) && !t.has(c.el), SPOT[id]);
      // with every fitting card taken, share one rather than leave the scene out
      return free.length ? free : keepChoice(list, d.data.cards, 1, ok, SPOT[id]);
    },
    draw: (box) => {
      const f = box.data.frame;
      let html = frameHtml(sp, f, 0, 0);
      if (snow) html += frameHtml(snow, f, 0, 0);
      if (id === "table" && L.sprite === "tableTall" && p.lamps) html += LAMPS_X.map((x) => steadyGlowHtml(24, (x + 1) * 2, (Math.round(1 + 2 * Math.sin((Math.PI * x) / 45)) + 3) * 2, { opacity: 0.9 })).join("");
      if (id === "park" && p.lamps) html += steadyGlowHtml(56, sp.w / 2, sp.h - 14, { opacity: 0.8 });
      box.el.innerHTML = html;
    },
    grow: (box) => settleIn(run, box, { ms: 450 }),
    leave: fadeOut,
  }));
}
// The scene's decorations: the others leave.
function dressScene(run, p) {
  const st = run.jt;
  for (const id of new Set([...Object.keys(st.D), ...Object.keys(st.edge)])) if (!p.decor.includes(id)) retire(run, id);
  for (const id of p.decor) stand(run, id, p);
}
function frameOf(run, id, f) {
  const d = run.jt.D[id], e = run.jt.edge[id];
  if (e) { e.querySelectorAll("img.st").forEach((img) => { img.style.transform = `translateX(${-f * parseFloat(e.style.width)}px)`; }); return; }
  if (!standingDecor(d) || d.data.frame === f) return;
  d.data.frame = f;
  DECOR.redraw(d);
}
// Where the faces and mouths of a decoration's people are, px from its box's
// top-left, for the heat and the frost.
const MOUTHS = {
  table: [[10, -16], [86, -16]], // from the table top's line (see life)
  grill: [[44, -24]], reading: [[14, -18], [38, -12], [62, -24]],
};
// One tick of life while a scene is shown: the tongs, the smoke, the reader,
// the far band; breath in a frost and sweat in the heat.
function life(run, p, n) {
  const st = run.jt, look = LOOKS.of(run.ctx());
  if (p.scene === "cookout" || p.scene === "lamps") {
    if (p.scene === "cookout" && standingDecor(st.D.table) && !p.covered && !p.lamps) frameOf(run, "table", p.wind >= 2 && n % 2 ? T_FLUTTER : T_LAID);
  }
  if (p.decor.includes("grill") && p.scene === "cookout") frameOf(run, "grill", n % 3 === 2 ? GR_UP : GR_LOW);
  if (p.decor.includes("reading")) frameOf(run, "reading", [0, 0, 1, 0, p.wind >= 2 ? 2 : 0, p.wind >= 2 ? 0 : 2][n % 6]);
  if (p.decor.includes("park") && n % 2 === 0) frameOf(run, "park", (n / 2) % 2);
  if (DECOR.state !== "shown") return;
  for (const id of p.decor) {
    const d = st.D[id];
    if (!standingDecor(d)) continue;
    for (const box of d.boxes.values()) {
      if (id === "grill" && p.scene === "cookout") puff(run, box.x + 4, box.y + box.h - 30, { parent: d.g, n: 2, spread: 6, colour: "#c4c4c4", ms: 1100, dx: p.wind >= 2 ? 14 : 0 });
      const peopled = !(id === "table" && (p.scene === "reading" || p.scene === "setup")) && !(id === "grill" && p.scene !== "cookout");
      const m = MOUTHS[id] && MOUTHS[id][n % MOUTHS[id].length];
      if (!m || !peopled) continue;
      const x = box.x + m[0], y = box.y + box.h + m[1];
      if (look.breath && n % 2 === 0) breath(run, x, y, { parent: d.g });
      if (look.sweat && n % 3 === 0) sweat(run, x, y - 8, { parent: d.g, n: 1 });
    }
  }
}
// Plays a scene's life for `ms`, a tick every 900 ms.
async function linger(run, p, ms) {
  for (let t = 0; t < ms; t += 900) {
    life(run, p, run.jt.tick++);
    if (!(await run.sleep(900))) return false;
  }
  return true;
}

// ---- walkers: they come and go on one card, by short ways
function dress(run, el, look, who, o = {}) {
  const S = sprites(), kid = PEOPLE[who].kid;
  LOOKS.dress(run, el, look, {
    umbrella: o.umbrella || (kid ? [1, -17] : [5, -15]), strips: { snow: S[`${who}Snow`] },
    glow: o.glow === false ? null : 70, mouth: [6, 10],
  });
  for (const [sp, x, y] of o.wear || []) run.wear(el, S[sp], x, y, sp);
}
// The card a decoration stands on and its box, or null.
function boxOf(run, id) {
  const d = run.jt.D[id];
  return standingDecor(d) ? [...d.boxes.values()][0] || null : null;
}
// Card-tied scene on one card: script(C, X) with X = { C, L: the leg }.
async function onCard(run, card, script) {
  // each pass waits for a calm screen: none starts while a dialog is open
  if (!(await run.settle(8000))) return;
  if (!card) return castPass(run, { legs: null, stand: STAND }, (C) => script(C, null));
  const L = cardLeg(card, 1, 12);
  return castPass(run, { legs: [L], stand: STAND, speed: 45, cycle: 560 }, (C) => script(C, { C, L }));
}
const actorOf = (run, C, who, o) => C.actor(sprites()[who], who, { dress: (el) => dress(run, el, LOOKS.of(run.ctx()), who, o) });
const clamp = (L, x) => onLeg(L, x);
// The places beside a box for `n` walkers: on the side with more room.
function beside(L, box, n) {
  const lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1);
  const before = box.x - lo, after = hi - (box.x + box.w), side = before >= after ? -1 : 1;
  const edge = side < 0 ? box.x - 14 : box.x + box.w + 14;
  const room = Math.max(before, after), count = Math.max(1, Math.min(n, Math.floor((room + 6) / 26)));
  return { side, xs: Array.from({ length: count }, (_, i) => clamp(L, edge + side * i * 26)) };
}

// The morning: grandmother, parent and child come to the stones, stand while
// she tells, and go. Quiet: nothing bounces, nothing is thrown.
async function graves(run, ctx, p) {
  const box = boxOf(run, "stones");
  await onCard(run, box && box.card, async (C, X) => {
    if (!X) {
      const a = actorOf(run, C, "gran", { glow: false });
      await C.stroll(a, run.jt.side, 14000);
      return;
    }
    const { side, xs } = beside(X.L, box, 3);
    const whos = xs.length >= 3 ? ["gran", "mother", "girl"] : xs.length === 2 ? ["gran", "girl"] : ["gran"];
    const list = whos.map((who) => actorOf(run, C, who));
    await Promise.all(list.map(async (a, i) => {
      if (!(await C.wait(i * 500))) return;
      const to = xs[i], from = clamp(X.L, to + side * 30);
      await routeStepIn(X, a, from, -side, 900);
      await C.walk(a, X.L, to);
      C.pose(a, STAND, -side);
    }));
    const gran = list[0];
    for (let i = 0; i < 4; i++) {
      if (!(await C.wait(1500))) return;
      C.pose(gran, i % 2 ? STAND : TELL, -side);
    }
    if (!(await C.wait(1500))) return;
    await Promise.all(list.map(async (a, i) => {
      if (!(await C.wait((list.length - 1 - i) * 400))) return;
      await routeStepOut(X, a, side, 24);
      a.el.style.opacity = "0";
    }));
  });
}
// What the live self-test looks for by name.
const VISITOR = { name: "neighbour" }, RED_TABLE = { id: "table" };
// The neighbour comes with a covered dish to the table, stands a moment and goes.
async function neighbour(run) {
  const box = boxOf(run, RED_TABLE.id);
  await onCard(run, box && box.card, async (C, X) => {
    const look = LOOKS.of(run.ctx());
    const a = actorOf(run, C, VISITOR.name, { umbrella: look.acc === "umbrella" ? [-11, -13] : null, wear: [["dish", 14, 18]] });
    if (!X) return void (await C.stroll(a, run.jt.side, 11000));
    const { side, xs } = beside(X.L, box, 1);
    await routeStepIn(X, a, clamp(X.L, xs[0] + side * 40), -side, 700);
    await C.walk(a, X.L, xs[0]);
    C.pose(a, STAND, -side);
    if (!(await C.wait(800))) return;
    propDrop(a, "dish"); // set down at the table
    C.pose(a, TELL, -side);
    if (!(await C.wait(1400))) return;
    C.pose(a, STAND, -side);
    if (!(await C.wait(500))) return;
    await routeStepOut(X, a, side, 30);
    a.el.style.opacity = "0";
  });
}
// The ball game on another card: the parent pitches, the child bats.
async function ballGame(run) {
  const used = new Set(["table", "grill"].map((id) => boxOf(run, id)).filter(Boolean).map((b) => b.card.el));
  const cards = DECOR.forPass(run.owner).filter((c) => c.width >= 100 && c.room >= 52);
  const yard = blankFirst(byTop(cards, (c) => !used.has(c.el)), { w: 170, up: 38 })[0] || cards[0] || null;
  await onCard(run, yard, async (C, X) => {
    const bat = C.actor(sprites().boy, "boy", { dress: (el) => dress(run, el, LOOKS.of(run.ctx()), "boy", { glow: false }) });
    const arm = actorOf(run, C, "father", { wear: [["mitt", 18, 15]], glow: false });
    if (!X) {
      await Promise.all([C.stroll(bat, run.jt.side, 9000), C.wait(900).then((go) => go && C.stroll(arm, run.jt.side, 9000))]);
      return;
    }
    const lo = Math.min(X.L.x0, X.L.x1) + 4, hi = Math.min(Math.max(X.L.x0, X.L.x1) - 4, lo + 190);
    await Promise.all([routeStepIn(X, bat, lo + 8, 1, 700, X.L.y, BAT_HIGH), routeStepIn(X, arm, hi, -1, 700)]);
    const ball = C.actor(sprites().ball, "ball");
    for (let i = 0; i < 3; i++) {
      C.pose(bat, BAT_HIGH, 1);
      C.pose(arm, UP, -1);
      C.place(ball, arm.x - 10, arm.y - 24);
      if (!(await C.wait(500))) return;
      C.pose(arm, STAND, -1);
      if (!(await C.lob(ball, bat.x + 14, bat.y - 16, 10, { up: 340 }))) return;
      C.pose(bat, BAT_SWUNG, 1);
      if (!(await C.lob(ball, arm.x - 8, arm.y - 24, 24, { up: 460 }))) return;
      C.pose(arm, UP, -1);
      if (!(await C.wait(700))) return;
    }
    ball.el.style.opacity = "0";
    C.pose(bat, UP, 1);
    if (!(await C.wait(600))) return;
    await Promise.all([routeStepOut(X, bat, -1, 16), routeStepOut(X, arm, 1, 16)]);
    bat.el.style.opacity = arm.el.style.opacity = "0";
  });
}
// A walker on a decoration's card for a short errand: the parent with a
// cloth at dawn, with a lantern in the small hours.
async function errand(run, p, id, who, o, after) {
  const box = boxOf(run, id);
  await onCard(run, box && box.card, async (C, X) => {
    const a = actorOf(run, C, who, o);
    if (!X) return void (await C.stroll(a, run.jt.side, 12000));
    const { side, xs } = beside(X.L, box, 1);
    await routeStepIn(X, a, clamp(X.L, xs[0] + side * 60), -side, 800);
    await C.walk(a, X.L, xs[0], 35);
    C.pose(a, STAND, -side);
    if (!(await C.wait(1200))) return;
    if (after) after(a, C);
    if (!(await C.wait(2000))) return;
    await routeStepOut(X, a, side, 40);
    a.el.style.opacity = "0";
  });
}
const SCENES = {
  rest: async (run, ctx, p) => {
    await errand(run, p, "grill", "father", { wear: [["lantern", 20, 18]] });
    await linger(run, p, 3000);
  },
  setup: async (run, ctx, p) => {
    await errand(run, p, "table", "mother", { wear: [["clothRoll", 14, 16]] }, (a) => {
      propDrop(a, "clothRoll");
      frameOf(run, "table", T_CLOTH);
    });
    await linger(run, p, 3000);
  },
  graves: async (run, ctx, p) => {
    await graves(run, ctx, p);
    await run.sleep(1200);
  },
  cookout: async (run, ctx, p) => {
    const tick = linger(run, p, 17000);
    await neighbour(run);
    if (p.game && (await run.sleep(400))) await ballGame(run);
    await tick;
  },
  reading: async (run, ctx, p) => { await linger(run, p, 14000); },
  lamps: async (run, ctx, p) => { await linger(run, p, 13000); },
};

// ---- one sequence
async function juneteenth(run, ctx) {
  if (!run.jt) run.jt = { D: {}, edge: {}, tick: 0, side: -1 };
  run.jt.side = -run.jt.side;
  const p = plan(ctx);
  if (!(await run.settle(1500))) return;
  dressScene(run, p);
  if (!(await run.sleep(600))) return;
  await SCENES[p.scene](run, ctx, p);
}

defineSeason({
  id: "juneteenth-us",
  name: "Juneteenth",
  since: "0.3.4",
  aka: ["Juneteenth National Independence Day", "Jubilee Day", "Emancipation Day"],
  cultures: ["usa"],
  date: DATE.fixed(6, 19),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: juneteenth,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the neighbour", select: '[data-sf-actor="neighbour"]' },
    decor: { name: "the red table", id: "table", min: 1 },
  },
  internals: {
    ART, JT_PAL, PEOPLE, SKINS, TABLE, TABLE_TALL, GRILL, GRILL_WET, STONES, READING, READING_WET, PARK, CAKE, JUG, BERRIES, plan, lookOf, sheet,
    T_WOOD, T_CLOTH, T_LAID, T_FLUTTER, T_COVERED, T_ALONE, T_ALONE_COVERED, TT_WET, TT_LAMPS, TT_WET_LAMPS, TT_SNOW_LAMPS, TT_ALONE_COVERED, TT_ALONE, GR_LOW, GR_UP, GR_ALONE, STAND, TELL, BAT_HIGH, BAT_SWUNG,
  },
});

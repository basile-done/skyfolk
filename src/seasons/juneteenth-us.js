// juneteenth-us: Juneteenth, 19 June (one day: a family's quiet visit to the graves in the morning, the cookout and the red table in the afternoon, a reading from a sheet of paper at dusk, lamps and a festival far off at night)
//
// A family of today, in ordinary good summer clothes, and its neighbours.
// Nothing of the past is drawn: no people of 1865, no soldiers, no chains,
// no flag of any kind, no watermelon, no text. The red is strawberries, a
// red velvet cake and a jug of red hibiscus tea. The church service, the
// parade and the speeches' words are not acted.
//
// The day, by phase (plan() decides; the unit tests pin it down):
//   small hours  the grill stands cold; a parent comes by with a lantern
//                (the show's own quiet scene).
//   dawn         a parent sets the table: the cloth first, then glasses and a
//                bowl; what is set stays (the show's own).
//   morning      grandmother, parent and child come up beside two plain
//                stones, stand quietly while she tells, and go back the way
//                they came; nobody crosses the stones.
//   afternoon    the red table with two elders at it, the grill beside it
//                (a kettle with its lid closed, a platter of barbecued meat
//                on its shelf); a neighbour brings a covered dish; a child
//                bats a ball a parent pitches.
//   dusk         one reads aloud from a sheet of paper to the others; the
//                red table stands by.
//   night        lamps over the table, a neighbour comes by to say good
//                night; a park festival far off.
// Weather: in rain and storm the food goes under clear covers, the jug gets
// a lid, everyone outdoors is under an umbrella and the ball game is left
// out; in snow the food is covered, snow settles on everything and there is
// no game; in heat people sweat; when freezing there is breath; lamps at
// dusk, at night and in fog; in wind and storm the tablecloth and the paper
// flutter and the smoke drifts.
// No figure is at an open fire: the grill's lid is closed, there is no flame.
// A scene that finds no card wide enough for its picture and the people who
// come to it plays on the bottom edge of the screen instead, whole: the same
// people come, stop and go, in the same weather (edgeSpots).

// ---- art
const JT_PAL = {
  ...PAL,
  x: "#b57c55", z: "#996142", q: "#7e4d32", // three skins
  i: "#c9c7c2", // grey hair, grey stone's light
  h: "#b59a6a", // khaki
  f: "#f0b33c", p: "#2f8c86", j: "#8d7cc0", m: "#4f8a5b", // summer clothes: yellow, teal, lavender, green
  t: "#a80f2e", c: "#b31b32", // the tea, the cake
  R: "#b0302b", D: "#4a5058", E: "#959da6", // the grill's enamel lid, its bowl, its smoke
  M: "#a5521f", N: "#6b3015", // glazed barbecued meat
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
  // one hand held out in front, telling (well clear of the face)
  tell: { 6: "...CCCCCC..S", 7: "..CCCCCCCAA.", 8: "..ACCCCCC...", 9: "..SCCCCCC..." },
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
  up: { 5: "S..CCCC..S", 6: ".ACCCCCCA.", 7: "...CCCC...", 8: "...CCCC..." },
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
const STAND = 6, UP = 7, TELL = 8, BAT_HIGH = 9, BAT_SWUNG = 10;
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
  elder: { hair: "short", legs: "trousers", skin: "q", map: { H: "i", C: "u", A: "u", L: "h", K: "h", B: "a" } },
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
// The pitcher: the father with a glove on his front hand, on a frame 18 wide
// (three more columns each side). His frames past the usual ones: the ball
// held out at the glove, and the glove lifted to catch, clear of his face.
const HOLD = 9, CATCH = 10, GLOVED = 11;
const GLOVE = ["aba", "bba", "aba"];
function pitching(list) {
  const wide = list.map((f) => padTo(f, 15).map((r) => "..." + r)), stand = wide[STAND], arm = PEOPLE.father.map.A;
  const bare = fr(stand, { 8: stand[8].slice(0, 12) + "......" });
  return [
    ...wide,
    stamp(dots(bare, [[12, 8, arm], [13, 8, arm]]), GLOVE, 14, 7),
    stamp(dots(bare, [[12, 7, arm], [13, 6, arm]]), GLOVE, 14, 4),
    stamp(stand, GLOVE, 13, 8),
  ];
}
// The middle of the ball at the glove, px in front of his centre and above his
// feet: held, caught.
const BALL_AT = { [HOLD]: [21, 17], [CATCH]: [19, 23] };
// All frames of a figure on one width (the batting ones are wider).
const sheet = (who) => {
  if (who === "pitcher") return pitching(frames("father"));
  const list = frames(who);
  if (who !== "boy") return list;
  return [...list.map((f) => padTo(f, 16).map((r) => "..." + r.slice(0, 13))), ...batting(list)];
};

// ---- the grid helpers of the scenes
const put = (g, rows, x, y) => stamp(g, rows, x, y);
// Flip a figure to face left.
const left = (f) => mirror(f);
// An open umbrella: a canopy with its top left corner at (x, y) and its stick
// from under it down column cx to the hand at (cx, hy); the arm that holds it
// is the caller's. Drawn before the people, so it never lies over a face.
const BROLLY = ["....uuuuu....", "..uuvvvvvuu..", ".uvvvvvvvvvu.", "uuuuuuuuuuuuu"];
const BROLLY_WIDE = ["........uuuuu........", "....uuuuvvvvvuuuu....", "..uuvvvvvvvvvvvvvuu..", ".uvvvvvvvvvvvvvvvvvu.", "uuuuuuuuuuuuuuuuuuuuu"];
function brolly(g, canopy, x, y, cx, hy) {
  const list = [];
  for (let k = y + canopy.length; k <= hy; k++) list.push([cx, k, "T"]);
  return put(dots(g, list), canopy, x, y);
}

// The red table, 50 wide, base at the bottom. The two elders at its ends, the
// jug of red tea, the red velvet cake, the bowl of strawberries.
const TABLE_W = 50, TABLE_H = 32, TABLE_DRY = 21;
// They look ahead, or lean their heads a little towards each other.
const BUSTS = {
  gran: ["...HHH...", "..HHHHH..", ".HHHHHHH.", ".HSSSSSH.", ".SSkSkSS.", "..SSSSS..", "...SSS...", ".CCCCCCC.", "CCCCCCCCC", "CCCCCCCCC"],
  elder: [".........", "..HHHHH..", ".HHHHHHH.", ".HSSSSSH.", ".SSkSkSS.", "..SSSSS..", "...SSS...", ".CCCCCCC.", "CCCCCCCCC", "CCCCCCCCC"],
};
const GLANCE = { gran: ".SSSkSkS.", elder: ".SkSkSSS." };
const leaning = (who) => fr(BUSTS[who], { 4: GLANCE[who] }).map((r, i) => (i > 5 ? r : who === "gran" ? "." + r.slice(0, -1) : r.slice(1) + "."));
const bust = (who, turn) => tint([turn ? leaning(who) : BUSTS[who]], colours(PEOPLE[who]))[0];
const JUG = [ // red hibiscus tea in a glass jug
  "ggggggg.", ".gtttggg", ".ttttt.g", ".tntttg.", ".tnttttg", ".ttttggg", ".ttttt..", ".ttttt..", "..ggg...",
];
const CAKE = [ // red velvet: white frosting, two red layers, a stand
  "....r.....", "..nnnrnn..", ".nnnnnnnn.", ".cccccccc.", ".cccccccc.", ".nnnnnnnn.", ".cccccccc.", ".cccccccc.", "gggggggggg", "....gg....", "..gggggg..",
];
const BERRIES = [ // strawberries heaped in a white bowl
  "..e...e...", ".rrr.rrr..", ".ryr.ryre.", "..r.e.rrrr", ".rrrrr.ry.", "nrnrrnrnrn", "nnnnnnnnnn", ".nnnnnnnn.", "..iiiiii..",
];
const GLASS = ["g.g", "ttt", "ttt", "ggg"], GLASS_EMPTY = ["g.g", "g.g", "g.g", "ggg"];
// Clear covers over the food (rain, snow): a pale outline, the red seen through.
function dome(g, x, y, w, h) {
  const list = [];
  for (let k = 2; k < w - 2; k++) list.push([x + k, y, "g"]);
  list.push([x + 1, y + 1, "g"], [x + w - 2, y + 1, "g"], [x + Math.floor(w / 2), y - 1, "u"]);
  for (let k = 2; k < h; k++) list.push([x, y + k, "g"], [x + w - 1, y + k, "g"]);
  return dots(g, list);
}
const LAMPS_X = [9, 17, 25, 33, 41];
const sag = (x) => Math.round(1 + 2 * Math.sin((Math.PI * x) / (TABLE_W - 1)));
// o: set (what the dawn has put on it: 1 the cloth, 2 glasses, 3 a bowl; the
// day's table has everything), people, food, covered, flutter, umbrella,
// lamps, turn (the elders lean towards each other).
function table(o) {
  let g = blank(TABLE_W, TABLE_H);
  const top = 22, cloth = o.food || o.set >= 1; // the table top's row
  if (o.people) {
    if (o.umbrella) {
      g = brolly(g, BROLLY, 0, top - 15, 9, top - 3);
      g = brolly(g, BROLLY, 37, top - 15, 40, top - 3);
      g = dots(g, [[8, top - 3, PEOPLE.gran.skin], [41, top - 3, PEOPLE.elder.skin]]);
    }
    g = put(g, bust("gran", o.turn), 0, top - 10);
    g = put(g, bust("elder", o.turn), 41, top - 10);
  }
  if (o.food) {
    g = put(g, JUG, 10, top - 9);
    g = put(g, CAKE, 19, top - 11);
    g = put(g, BERRIES, 30, top - 9);
    if (o.covered) {
      g = dome(g, 18, top - 12, 12, 12);
      g = dome(g, 29, top - 10, 11, 10);
      g = dots(g, [[10, top - 10, "a"], [11, top - 10, "a"], [12, top - 10, "a"], [13, top - 10, "a"], [14, top - 10, "a"], [15, top - 10, "a"], [16, top - 10, "a"], [13, top - 11, "a"]]);
    } else if (o.people) {
      g = put(g, GLASS, 7, top - 4);
      g = put(g, GLASS, 40, top - 4);
    }
  } else {
    if (o.set >= 2) for (const x of [4, 10, 37, 43]) g = put(g, GLASS_EMPTY, x, top - 4);
    if (o.set >= 3) g = put(g, ["nnnnnnnnnn", "nnnnnnnnnn", ".nnnnnnnn.", "..iiiiii.."], 20, top - 4);
  }
  if (cloth) {
    const hem = o.flutter ? ["nnnnnnwwww".repeat(5), "w..www....".repeat(5)] : ["w".repeat(TABLE_W), "ww.".repeat(17).slice(0, TABLE_W)];
    g = put(g, ["n".repeat(TABLE_W), "n".repeat(TABLE_W), "w".repeat(TABLE_W), ...hem], 0, top);
  } else g = put(g, ["l".repeat(TABLE_W), "b".repeat(TABLE_W)], 0, top);
  const legs = [];
  for (let y = cloth ? top + 5 : top + 2; y < TABLE_H; y++) for (const x of [3, 4, TABLE_W - 5, TABLE_W - 4]) legs.push([x, y, "a"]);
  g = dots(g, legs);
  if (o.lamps) {
    const list = [];
    for (let y = 1; y < top; y++) for (const x of [0, TABLE_W - 1]) if (g[y][x] === ".") list.push([x, y, "a"]);
    for (let x = 1; x < TABLE_W - 1; x++) list.push([x, sag(x), "k"]);
    for (const x of LAMPS_X) list.push([x, sag(x) + 1, "y"], [x - 1, sag(x) + 2, "y"], [x, sag(x) + 2, "n"], [x + 1, sag(x) + 2, "y"], [x, sag(x) + 3, "y"]);
    g = dots(g, list);
  }
  return g;
}
// Every look of the table: the short picture (no umbrellas, no lamps) and the
// tall one. tableLook finds the frame of the look asked for.
const both = (list, k) => list.flatMap((o) => [o, { ...o, [k]: true }]);
const LAID = { people: true, food: true };
const SHORT_LOOKS = [{ set: 0 }, { set: 1 }, { set: 2 }, { set: 3 }, ...both(both(both([LAID], "covered"), "flutter"), "turn")];
const TALL_LOOKS = [
  ...both(both([{ ...LAID, covered: true, umbrella: true }, { ...LAID, covered: true, umbrella: true, lamps: true }, { ...LAID, lamps: true }, { ...LAID, covered: true, lamps: true }], "flutter"), "turn"),
  ...both(both([{ food: true, lamps: true }], "covered"), "flutter"),
];
const TABLE = SHORT_LOOKS.map((o) => table(o).slice(TABLE_H - TABLE_DRY)), TABLE_TALL = TALL_LOOKS.map(table);
const lookKey = (o) => ["people", "food", "covered", "umbrella", "lamps", "flutter", "turn"].map((k) => +!!o[k]).join("") + (o.set || 0);
function tableLook(o) {
  const tall = !!(o.umbrella || o.lamps);
  return { sprite: tall ? "tableTall" : "table", frame: (tall ? TALL_LOOKS : SHORT_LOOKS).findIndex((k) => lookKey(k) === lookKey(o)) };
}

// The grill, 36 wide: a round kettle on thin splayed legs with a wheel, its
// domed lid closed (a handle on top, a pale rim), a shelf at its side with a
// platter of barbecued meat, and an uncle beside it who lays a piece on the
// platter with his tongs (frames: tongs low, a piece lifted). Before the day
// it stands alone, its shelf bare.
const KETTLE = [
  ".....aaaaa.....", ".....T...T.....", "....RRRRRRR....", "..RRnRRRRRRRR..", ".RRnRRRRRRRRRR.", ".RRRRRRRRRRRRR.", "iiiiiiiiiiiiiii",
  ".DDDDDDDDDDDDD.", "..DDDDDDDDDDD..", "....DDDDDDD....", "....T..T..T....", "...T...T...T...", "..T....T..kkk..", "..T....T..kik..", ".T.....T..kkk..",
];
const MEAT = ["n.n.n.n.", "MNMNMNMN", "NMNMNMNM"];
const GRILL_W = 36, GRILL_H = 23, GRILL_DRY = 20, COOK_X = 24;
function grill(o) {
  let g = blank(GRILL_W, GRILL_H);
  const base = GRILL_H, shelf = base - 9, skin = PEOPLE.uncle.skin;
  const wood = [];
  for (let x = 14; x < 23; x++) wood.push([x, shelf, "l"]);
  for (let y = shelf + 1; y < base; y++) wood.push([21, y, "T"]);
  g = put(dots(g, wood), KETTLE, 0, base - KETTLE.length);
  if (!o.cook) return g;
  const f = left(sheet("uncle")[STAND]), head = base - f.length;
  if (o.umbrella) {
    g = brolly(g, BROLLY, COOK_X - 1, head - 6, COOK_X + 10, head + 8);
    g = dots(g, [[COOK_X + 10, head + 8, skin]]);
  }
  g = put(g, MEAT, 15, shelf - MEAT.length);
  if (o.covered) g = dome(g, 14, shelf - 5, 10, 5);
  g = put(g, f, COOK_X, head);
  // his front hand over the shelf, low enough to leave his face clear, and the tongs from it
  const hx = COOK_X, hy = shelf - 2;
  g = dots(g, [[COOK_X + 1, hy + 1, "m"], [COOK_X + 1, hy + 2, "."], [COOK_X + 1, hy + 3, "."], [hx, hy, skin]]);
  return dots(g, o.up
    ? [[hx - 1, hy - 1, "T"], [hx - 2, hy - 2, "T"], [hx - 2, hy - 3, "T"], [hx - 4, hy - 4, "M"], [hx - 3, hy - 4, "N"], [hx - 2, hy - 4, "M"], [hx - 4, hy - 5, "N"], [hx - 3, hy - 5, "M"], [hx - 2, hy - 5, "N"], [hx - 3, hy - 6, "n"]]
    : [[hx - 1, hy - 1, "T"], [hx - 2, hy - 2, "T"], [hx - 3, hy - 1, "T"]]);
}
const GRILL_LOOKS = [{}, ...both(both([{ cook: true }], "covered"), "up")], WET_LOOKS = both([{ cook: true, covered: true, umbrella: true }], "up");
const GRILL = GRILL_LOOKS.map((o) => grill(o).slice(GRILL_H - GRILL_DRY)), GRILL_WET = WET_LOOKS.map(grill);
function grillLook(o) {
  const list = o.umbrella ? WET_LOOKS : GRILL_LOOKS;
  return { sprite: o.umbrella ? "grillWet" : "grill", frame: list.findIndex((k) => ["cook", "covered", "up"].every((q) => !k[q] === !o[q])) };
}
// The smoke from the lid's vent: a curl that climbs (3 frames; no outline).
const SMOKE = [
  [".......", ".......", "..EE...", ".EE....", ".EE....", "..EE...", "...EE..", "...EE..", "..EE...", "..E...."],
  ["...EE..", "..EE...", "..EE...", "...EE..", "....EE.", "....EE.", "...EE..", "..EE...", "..EE...", "..EE..."],
  ["...EE..", "....EE.", ".......", "...EE..", "..EE...", "..EE...", "...EE..", "...EE..", "..EE...", "..E...."],
];

// Two plain rounded stones in a tuft of grass, 22 × 11.
const STONES = [
  "..iiii................", ".iSSSSi.......iiii....", "iSSSSSSi.....iSSSSi...", "iSSSSSSi....iSSSSSSi..", "iSSSSSSi....iSSSSSSi..",
  "iSSSSSSi....iSSSSSSi..", "TSSSSSST....iSSSSSSi..", "TSSSSSST....TSSSSSST..", "TTTTTTTT....TTTTTTTT..", "e.eeeeee.e..eeeeeeee.e", "eeeeeeeeeeeeeeeeeeeeee",
];

// The reading, 44 wide: grandmother and a child seated, facing the reader,
// who holds a sheet of paper up.
const SEAT_AD = [
  "..HH.HHH....", ".HHHHHHHH...", "..HHHSSSS...", "...HSSSkSS..", "...HHSSSS...", "....SSSS....",
  "...CCCCC....", "..CCCCCCC...", "..CCCCCCS...", "a.CCCCSS....", "a.LLLLLLLL..", "aaaLLLLLLL..", "a.a....SS...", "a.a....SS...", "a.a....BBB..",
];
const SEAT_KID = [
  ".HH...HH..", ".HHHHHHH..", "..HHSSSS..", "..HSSSkSS.", "..HHSSSS..", "..CCCC....", ".CCCCCC...", "a.CCCCS...", "a.LLLLLL..", "aaaaaLSS..", "a.a...SS..", "a.a...BB..",
];
const painted = (rows, who) => tint([rows], colours(PEOPLE[who]))[0];
const paper = (flutter) => [
  "nnnnnnnn", "nTTTTTTn", "nnnnnnnn", "nTTTTTnn", "nnnnnnnn", "nTTTTTTn", "nnnnnnnn", flutter ? "nTTTTnn." : "nTTTTnnn", flutter ? "nnnnn..." : "nnnnnnnn",
];
const READ_W = 44, READ_H = 23, READ_DRY = 19, KID_X = 13, READER_X = 31;
// A nod: the head (its first `n` rows) one row lower. A turned head: mirrored.
const nodding = (rows, n) => [".".repeat(rows[0].length), ...rows.slice(0, n), ...rows.slice(n + 1)];
const turned = (rows, n) => rows.map((r, i) => (i < n ? mirror([r])[0] : r));
// o: tell (the reader's free arm lifted wide, grandmother nods), low (the
// paper lowered, the child turns to grandmother), flutter, umbrella (one wide
// one over the two who listen, one over the reader)
function reading(o) {
  let g = blank(READ_W, READ_H);
  const base = READ_H, P = PEOPLE.mother, gran = PEOPLE.gran.skin;
  const reader = left(sheet("mother")[STAND]), ry = base - reader.length;
  if (o.umbrella) {
    g = brolly(g, BROLLY_WIDE, 1, base - 21, 11, base - 7);
    g = dots(g, [[9, base - 7, gran], [10, base - 7, gran], [11, base - 7, gran]]);
    g = brolly(g, BROLLY, READER_X, ry - 6, READER_X + 11, ry + 8);
    g = dots(g, [[READER_X + 10, ry + 8, P.skin], [READER_X + 11, ry + 8, P.skin]]);
  }
  g = put(g, painted(o.tell ? nodding(SEAT_AD, 5) : SEAT_AD, "gran"), 0, base - SEAT_AD.length);
  g = put(g, painted(o.low ? turned(SEAT_KID, 5) : SEAT_KID, "girl"), KID_X, base - SEAT_KID.length);
  g = put(g, reader, READER_X, ry);
  if (o.tell && !o.umbrella) {
    g = dots(g, [[READER_X + 9, ry + 8, "."], [READER_X + 9, ry + 9, "."], [READER_X + 9, ry + 7, "f"], [READER_X + 10, ry + 6, "f"], [READER_X + 11, ry + 5, P.skin], [READER_X + 11, ry + 4, P.skin]]);
  }
  const py = ry + (o.low ? 7 : 4);
  g = put(g, paper(o.flutter), READER_X - 6, py);
  return dots(g, [[READER_X + 1, py + 5, P.skin], [READER_X + 1, py + 6, P.skin], [READER_X + 2, py + 5, P.skin]]);
}
// frames: 0 reading, 1 the free arm lifted, 2 the paper lowered, 3 reading, the paper's edge fluttering
const READ_LOOKS = [{}, { tell: true }, { low: true }, { flutter: true }];
const READING = READ_LOOKS.map((o) => reading(o).slice(READ_H - READ_DRY));
const READING_WET = READ_LOOKS.map((o) => reading({ ...o, umbrella: true }));

// A park festival far off, 34 × 17: trees, a small bandstand with a red and
// white roof, tiny players and people, small lamps; the players sway to the
// music and the people before the stand shift (2 frames).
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
  [[13, "f"], [17, "v"], [20, "j"]].forEach(([x, c], i) => { const s = (i + f) % 2; list.push([x + s, 11, SKINS[i]], [x, 12, c], [x, 13, c], [x, 14, "k"], [x + 1, 12 + s, "y"]); });
  [[6, "p"], [8, "w"], [26, "f"], [28, "m"]].forEach(([x, c], i) => { const y = 13 - ((i + f) % 2); list.push([x, y, SKINS[i % 3]], [x, y + 1, c], [x, y + 2, c], [x, 15, c], [x, 16, "k"]); });
  for (let x = 3; x < 31; x += 3) list.push([x, 9 + ((x / 3) % 2), "y"]);
  return dots(g, list);
}
const PARK = [park(0), park(1)];

// What walkers carry.
const DISH = ["....aa....", "..rrrrrr..", ".rrrrrrrr.", "nnnnnnnnnn", ".iiiiiiii."]; // a covered dish
const CLOTH_ROLL = ["nnnnnnnn", "nwwwwwwn", "nnnnnnnn"];
const LANTERN = [".kk.", "k..k", "kkkk", "kyyk", "kyyk", "kkkk"];
const GLASSES = ["g.g.g.g", "g.g.g.g", "ggggggg", "aaaaaaa"]; // a tray of glasses
const BOWL = ["nnnnnnn", ".nnnnn.", "..iii.."];
const BALL = [".nn.", "nrnn", "nnrn", ".nn."];

const A = (frames, o = {}) => ({ frames, pal: JT_PAL, ...o });
const snowOf = (frames) => snowTop(frames, { maxRow: 40 });
const headSnow = (frames) => snowTop(frames, { rel: true, maxRow: 2 });
const ART = {};
for (const who of [...Object.keys(PEOPLE), "pitcher"]) {
  const list = sheet(who);
  ART[who] = A(list);
  ART[`${who}Snow`] = A(headSnow(list), { ring: false });
}
const PROPS = { table: TABLE, tableTall: TABLE_TALL, grill: GRILL, grillWet: GRILL_WET, stones: [STONES], reading: READING, readingWet: READING_WET, park: PARK };
for (const [k, list] of Object.entries(PROPS)) {
  ART[k] = A(list);
  ART[`${k}Snow`] = A(snowOf(list), { ring: false });
}
Object.assign(ART, { dish: A([DISH]), clothRoll: A([CLOTH_ROLL]), lantern: A([LANTERN]), glasses: A([GLASSES]), bowl: A([BOWL]), ball: A([BALL]), smoke: A(SMOKE, { ring: false }) });
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// What the dawn sets on the table, one thing a visit; later visits smooth the cloth.
const SET_STEPS = ["clothRoll", "glasses", "bowl"];
// Who is in each scene: at the table, at the grill, in the reading, and those
// who come and go. Nobody is in two places at once (the unit tests check it).
const CAST = {
  rest: { come: ["father"] },
  setup: { come: ["mother"] },
  graves: { come: ["gran", "mother", "girl"] },
  cookout: { table: ["gran", "elder"], grill: ["uncle"], come: ["neighbour", "father", "boy"] },
  reading: { reading: ["gran", "girl", "mother"], come: [] },
  lamps: { table: ["gran", "elder"], come: ["neighbour"] },
};
// seen: the marks of the date (diary): seen.set, how much the dawn has set.
function plan(ctx, seen = {}) {
  const f = ctx.family, wet = f === "rain" || f === "storm", snow = f === "snow", ph = ctx.phase;
  const w = { wet, snow, covered: wet || snow, umbrella: wet, lamps: lampsLit(ctx), wind: windOf(ctx) };
  if (smallHours(ctx)) return { ...w, scene: "rest", decor: ["grill"] };
  if (ph === "dawn") return { ...w, scene: "setup", decor: ["table", "grill"], set: (seen && seen.set) || 0 };
  if (ph === "morning") return { ...w, scene: "graves", decor: ["stones"] };
  if (ph === "afternoon") return { ...w, scene: "cookout", decor: ["table", "grill"], game: !wet && !snow };
  if (ph === "dusk") return { ...w, scene: "reading", decor: ["table", "reading"] };
  return { ...w, scene: "lamps", decor: ["table", "park"] };
}
// The picture and frame of each decoration for a plan, at tick n of its life
// (none: as it is first drawn): the elders look at each other, the tongs
// lift a piece, the reader and the listeners move, cloth and paper flutter.
function lookOf(id, p, n = 0) {
  const flutter = p.wind >= 2 && n % 2 === 1;
  if (id === "table") {
    if (p.scene === "setup") return tableLook({ set: p.set });
    const people = p.scene !== "reading";
    return tableLook({ food: true, people, covered: p.covered, umbrella: p.umbrella && people, lamps: p.lamps, flutter, turn: people && n % 6 >= 3 });
  }
  if (id === "grill") {
    const cook = p.scene === "cookout";
    return grillLook({ cook, covered: cook && p.covered, umbrella: cook && p.umbrella, up: cook && n % 4 >= 2 });
  }
  if (id === "reading") return { sprite: p.umbrella ? "readingWet" : "reading", frame: [0, 1, 1, 0, 2, 2][n % 6] || (flutter ? 3 : 0) };
  return { sprite: id, frame: id === "park" ? Math.floor(n / 2) % 2 : 0 };
}
const AT = { table: 0.4, grill: 0.8, stones: 0.85, reading: 0.8, park: 0.7 };
// The blank spot a card is chosen for: the thing and the people who come to it.
const SPOT = { stones: { w: 150, up: 42 } };

// ---- places for those who come
// Room beside a picture for n who come (px): a first place, then one each.
const FIRST = 17, EACH = 25, HALF = 14;
const AWAY = { stones: 24 }; // a little further from the stones
const besideW = (n, first = FIRST) => (n ? first + (n - 1) * EACH + HALF + 12 : 0);
// The places beside a box for n people on leg L, clear of the box and of the
// others there (gap: how far the first stands from it): on its side with more room, the nearest first. → { side, xs,
// away (px each may step back from its place) }, or null without room for one.
function places(L, box, others, n, gap = FIRST) {
  const lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1), r = box.x + box.w;
  const from = Math.max(lo, ...others.filter((o) => o.x < box.x).map((o) => o.x + o.w + HALF));
  const to = Math.min(hi, ...others.filter((o) => o.x >= box.x).map((o) => o.x - HALF));
  const before = box.x - gap - from, after = to - (r + gap), room = Math.max(before, after);
  if (room < 0) return null;
  const side = before >= after ? -1 : 1, first = side < 0 ? box.x - gap : r + gap;
  const count = Math.min(n, 1 + Math.floor(room / EACH));
  return { side, xs: Array.from({ length: count }, (_, i) => first + side * i * EACH), away: room - (count - 1) * EACH };
}
// The widest stretch of leg L that none of the boxes stands on: [from, to].
function freeSpan(L, boxes) {
  const lo = Math.min(L.x0, L.x1), hi = Math.max(L.x0, L.x1);
  let best = [lo, lo], x = lo;
  for (const b of [...boxes].sort((p, q) => p.x - q.x)) {
    if (b.x - x > best[1] - best[0]) best = [x, b.x];
    x = Math.max(x, b.x + b.w);
  }
  return hi - x > best[1] - best[0] ? [x, hi] : best;
}

// ---- decorations, and the bottom edge when no card is wide enough
// The width a card needs for a picture: itself and those who come to it.
const comes = (id, p) => ((id === "table" && p.scene !== "reading") || (id === "grill" && p.scene === "rest") ? 1 : id === "stones" ? CAST.graves.come.length : 0);
const needs = (id, p, sp) => sp.w + 12 + besideW(comes(id, p), AWAY[id]);
const fitsOn = (id, p, sp) => (c) => c.width >= needs(id, p, sp) && c.room >= sp.h - 2;
const standingDecor = (d) => d && !d.dead && !d.leaving;
// Where a scene's pictures stand on the bottom edge of a screen vw px wide
// (w: their widths by id): side by side, never over each other, with room
// beside them for those who come. → { id: x } (pure)
function edgeSpots(scene, vw, w) {
  const x0 = Math.max(4, Math.round((vw - 390) * 0.25)), fit = (id, x) => Math.max(0, Math.min(vw - w[id], Math.round(x)));
  if (scene === "graves") return { stones: fit("stones", vw * 0.7 - w.stones / 2) };
  if (scene === "rest") return { grill: fit("grill", vw * 0.6 - w.grill / 2) };
  if (scene === "reading") { const x = Math.max(4, (vw - w.table - w.reading - 10) / 2); return { table: fit("table", x), reading: fit("reading", x + w.table + 10) }; }
  if (scene === "lamps") return { table: fit("table", x0), park: fit("park", x0 + w.table + 90) };
  return { grill: fit("grill", x0), table: fit("table", x0 + w.grill + 6) };
}
// A picture as html: the frame, the snow on it, its lamps' glow, the smoke.
function pictureHtml(id, p, look, smoke) {
  const S = sprites(), sp = S[look.sprite], f = look.frame;
  let html = frameHtml(sp, f, 0, 0);
  if (p.snow) html += frameHtml(S[`${look.sprite}Snow`], f, 0, 0);
  if (id === "grill" && p.scene === "cookout") html += frameHtml(S.smoke, smoke % 3, 17, sp.h - 53);
  if (id === "table" && p.lamps && look.sprite === "tableTall") html += LAMPS_X.map((x) => steadyGlowHtml(24, (x + 1) * 2, (sag(x) + 3) * 2, { opacity: 0.9 })).join("");
  if (id === "park" && p.lamps) html += steadyGlowHtml(56, sp.w / 2, sp.h - 14, { opacity: 0.8 });
  return html;
}
// Take a picture off the bottom edge (faded out).
function clearEdge(run, id) {
  const e = run.jt.edge[id];
  if (!e) return null;
  delete run.jt.edge[id];
  return run.fx(e.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).finished.then(() => e.el.remove(), () => e.el.remove());
}
function retire(run, id) {
  const d = run.jt.D[id];
  delete run.jt.D[id];
  clearEdge(run, id);
  if (standingDecor(d)) DECOR.retire(d);
}
// A scene's picture fixed on the bottom edge of the screen: an entry of
// run.jt.edge, { el, x, y, w, h, edge: true, … }, a box like a decoration's.
function onEdge(run, id, p, look, key) {
  const S = sprites(), sp = S[look.sprite], el = run.actor(sp, id), w = {};
  for (const k of p.decor) w[k] = S[lookOf(k, p).sprite].w;
  const x = edgeSpots(p.scene, innerWidth, w)[id], y = innerHeight - sp.h;
  el.dataset.sfFixed = "";
  el.style.transform = `translate(${x}px,${y}px)`;
  el.fl.innerHTML = pictureHtml(id, p, look, 0);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease-out" });
  return { el, x, y, w: sp.w, h: sp.h, edge: true, card: null, p, frame: look.frame, smoke: 0, key };
}
const sizeKey = () => `${innerWidth}x${innerHeight}`;
function stand(run, id, p) {
  const st = run.jt, S = sprites(), look = lookOf(id, p), sp = S[look.sprite], key = `${look.sprite}:${p.scene}:${p.snow}:${p.lamps}`;
  const old = st.D[id], cards = DECOR.forDecor(run.owner), fits = cards.some(fitsOn(id, p, sp));
  if (standingDecor(old) && old.data.key === key && (firstBox(old) || fits)) {
    if (old.data.frame !== look.frame) { old.data.frame = look.frame; DECOR.redraw(old); }
    return old;
  }
  if (st.edge[id] && !fits && st.edge[id].key === `${key}:${sizeKey()}`) { showFrame(run, id, look, 0); return null; }
  retire(run, id);
  if (!fits) {
    st.edge[id] = onEdge(run, id, p, look, `${key}:${sizeKey()}`);
    return null;
  }
  // the grill and the reader stand by the red table where its card has room
  const come = besideW(p.scene === "reading" ? 0 : 1);
  const leader = (id === "grill" || id === "reading") && standingDecor(st.D.table) ? st.D.table : null;
  const beside = leader && cards.find((c) => leader.data.cards.has(c.el) && c.width >= leader.w + sp.w + 30 + come);
  // the reading keeps close to the table, 10 px off
  const at = beside && id === "reading" ? AT.table + ((leader.w + sp.w) / 2 + 10) / beside.width : AT[id];
  const taken = () => new Set(Object.entries(st.D).filter(([k, d]) => k !== id && !(beside && k === "table") && standingDecor(d)).flatMap(([, d]) => [...d.data.cards]));
  // where every card is only just wide enough, the picture keeps to one end,
  // so that those who come have the other
  const n = comes(id, p), tight = n > 0 && !cards.some((c) => fitsOn(id, p, sp)(c) && c.width >= needs(id, p, sp) + besideW(n, AWAY[id]));
  return (st.D[id] = run.decorate({
    id, zone: "centre-top", at: tight ? (id === "table" ? 0 : 1) : at, w: sp.w, h: sp.h, inset: 6, sink: 2,
    ...(look.sprite === "grill" && p.scene === "cookout" ? { reach: 10 } : {}), // the smoke, higher than the cook
    ...(tight ? { slide: false } : {}),
    ...(beside ? { follow: leader } : {}),
    data: { cards: new Set(), frame: look.frame, smoke: 0, key },
    pick: (list, d) => {
      const ok = fitsOn(id, p, sp);
      if (beside) return list.filter((c) => leader.data.cards.has(c.el) && ok(c)).map((c) => (d.data.cards.add(c.el), c));
      const t = taken();
      const free = keepChoice(list, d.data.cards, 1, (c) => ok(c) && !t.has(c.el), SPOT[id]);
      // with every fitting card taken, share one rather than leave the scene out
      return free.length ? free : keepChoice(list, d.data.cards, 1, ok, SPOT[id]);
    },
    draw: (box) => { box.el.innerHTML = pictureHtml(id, p, { sprite: look.sprite, frame: box.data.frame }, box.data.smoke); },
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
// Show another frame of a picture (and of its smoke), on a card or on the edge.
function showFrame(run, id, look, smoke) {
  const d = run.jt.D[id], e = run.jt.edge[id];
  if (e) {
    if (e.frame === look.frame && e.smoke === smoke) return;
    Object.assign(e, { frame: look.frame, smoke });
    e.el.fl.innerHTML = pictureHtml(id, e.p, look, smoke);
    return;
  }
  if (!standingDecor(d) || (d.data.frame === look.frame && d.data.smoke === smoke)) return;
  Object.assign(d.data, { frame: look.frame, smoke });
  DECOR.redraw(d);
}
// The box a picture stands in: on its card, on the bottom edge, or null.
function boxOf(run, id) {
  const d = run.jt.D[id];
  return run.jt.edge[id] || (standingDecor(d) && firstBox(d)) || null;
}
// The other pictures that share a box's card, or the bottom edge with it.
const othersBy = (run, id, box) => Object.keys({ ...run.jt.D, ...run.jt.edge }).filter((k) => k !== id).map((k) => boxOf(run, k))
  .filter((b) => b && !!b.edge === !!box.edge && (b.edge || b.card.el === box.card.el));

// Where the people of a picture breathe and sweat: art columns, and rows
// counted up from the foot of the picture. The brow's drop starts beside the
// face, so that it never runs over an eye.
const MOUTHS = {
  table: { mouth: [[4, 15], [45, 15]], brow: [[0, 18], [49, 18]] },
  grill: { mouth: [[COOK_X + 1, 13]], brow: [[COOK_X + 1, 16]] },
  reading: { mouth: [[10, 11], [KID_X + 9, 8], [READER_X + 1, 13]], brow: [[11, 13], [KID_X + 9, 10], [READER_X + 10, 15]] },
};
// One tick of life while a scene is shown: each picture's next frame, the
// smoke; breath in a frost and sweat in the heat.
function life(run, p, n) {
  const st = run.jt, look = LOOKS.of(run.ctx());
  for (const id of p.decor) if (p.scene !== "setup") showFrame(run, id, lookOf(id, p, n), id === "grill" && p.scene === "cookout" ? n % 3 : 0);
  for (const id of p.decor) {
    const box = boxOf(run, id);
    if (!box || (!box.edge && DECOR.state !== "shown")) continue;
    const o = box.edge ? { fixed: true } : { parent: st.D[id].g };
    if (id === "grill" && p.scene === "cookout") puff(run, box.x + 24, box.y + box.h - 44, { ...o, n: 3, spread: 8, colour: "#959da6", ms: 1300, dx: p.wind >= 2 ? 18 : 0 });
    const M = (id !== "grill" || p.scene === "cookout") && (id !== "table" || p.scene === "cookout" || p.scene === "lamps") && MOUTHS[id];
    if (!M) continue;
    const at = ([col, up]) => [box.x + (col + 1) * 2, box.y + box.h - (up + 1) * 2];
    if (look.breath && n % 2 === 0) breath(run, ...at(M.mouth[(n / 2) % M.mouth.length]), o);
    if (look.sweat && n % 2 === 0) sweat(run, ...at(M.brow[(n / 2) % M.brow.length]), { ...o, n: 1 });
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

// ---- those who come: by short ways, on the picture's card or on the bottom edge
function dress(run, el, look, who, o = {}) {
  const S = sprites(), kid = PEOPLE[who].kid;
  LOOKS.dress(run, el, look, {
    umbrella: o.umbrella || (kid ? [1, -17] : [5, -15]), strips: { snow: S[`${o.sheet || who}Snow`] },
    glow: o.glow === false ? null : 70, mouth: kid ? [8, 10] : [6, 10], brow: kid ? [12, 4] : [13, 6],
  });
  for (const [sp, x, y] of o.wear || []) run.wear(el, S[sp], x, y, sp);
}
const actorOf = (run, C, who, o = {}) => C.actor(sprites()[o.sheet || who], who, { dress: (el) => dress(run, el, LOOKS.of(run.ctx()), who, o) });
// The bottom edge as a leg to stand on.
const edgeLine = () => ({ c: null, x0: 14, x1: innerWidth - 14, y: innerHeight - 2 });
// A scene on one card, or on the bottom edge (card: null): script(C, X) with
// X = { C, L: the leg }. Each waits for a calm screen: none starts while a
// dialog is open.
async function onLine(run, card, script) {
  if (!(await run.settle(8000))) return;
  const L = card ? cardLeg(card, 1, 12) : edgeLine();
  await castPass(run, { legs: card ? [L] : null, stand: STAND, speed: 45, cycle: 560 }, (C) => script(C, { C, L }));
}
// `whos` come up beside picture `id`, stop there, do(list, side, C) and go
// back the way they came; nobody walks over a picture. o: what they wear (dress),
// slow (px/s), step (px they walk up). → false when there is no place for them.
async function visit(run, id, whos, o, act) {
  const box = boxOf(run, id);
  if (!box || !places((box.card ? cardLeg(box.card, 1, 12) : edgeLine()), box, othersBy(run, id, box), 1, AWAY[id])) return false;
  await onLine(run, box.card, async (C, X) => {
    const P = places(X.L, box, othersBy(run, id, box), whos.length, AWAY[id]);
    if (!P) return;
    const { side, xs } = P, step = Math.min(o.step || 34, P.away), list = whos.slice(0, xs.length).map((who) => actorOf(run, C, who, o));
    await Promise.all(list.map(async (a, i) => {
      if (!(await C.wait(i * 400))) return;
      await routeStepIn(X, a, xs[i] + side * step, -side, 700);
      await $(C.walk(a, X.L, xs[i], o.slow || 45));
      C.pose(a, STAND, -side);
    }));
    if (!(await act(list, -side, C))) return;
    await Promise.all(list.map(async (a, i) => {
      if (!(await C.wait((list.length - 1 - i) * 400))) return;
      await routeStepOut(X, a, side, step);
      a.el.style.opacity = "0";
    }));
  });
  return true;
}
// The poses of one figure in turn, `ms` each.
async function poses(C, a, dir, list, ms) {
  for (const f of list) {
    C.pose(a, f, dir);
    if (!(await C.wait(ms))) return false;
  }
  return true;
}
// The ball game: the parent pitches, the child bats. On a card of its own,
// or on the free stretch of the bottom edge.
async function ballGame(run) {
  const used = new Set(["table", "grill"].map((id) => boxOf(run, id)).filter((b) => b && b.card).map((b) => b.card.el));
  const cards = DECOR.forPass(run.owner).filter((c) => c.width >= 150 && c.room >= 52 && !used.has(c.el));
  const yard = blankFirst(byTop(cards), { w: 170, up: 38 })[0] || null;
  await onLine(run, yard, async (C, X) => {
    const [from, to] = freeSpan(X.L, yard ? [] : Object.values(run.jt.edge));
    if (to - from < 116) return; // no room to play without standing before the table
    const mid = yard ? 0 : Math.max(0, (to - from - 200) / 2), lo = from + mid + 22, hi = Math.min(to - 22, lo + 170);
    const bat = actorOf(run, C, "boy", { glow: false }), arm = actorOf(run, C, "father", { sheet: "pitcher", glow: false });
    await Promise.all([routeStepIn(X, bat, lo, 1, 700, X.L.y, BAT_HIGH), routeStepIn(X, arm, hi, -1, 700, X.L.y, GLOVED)]);
    const ball = C.actor(sprites().ball, "ball");
    const glove = (f) => [arm.x - BALL_AT[f][0], arm.y - BALL_AT[f][1] + 4];
    for (let i = 0; i < 3; i++) {
      C.pose(bat, BAT_HIGH, 1);
      C.pose(arm, HOLD, -1);
      C.place(ball, ...glove(HOLD));
      if (!(await C.wait(500))) return;
      if (!(await C.lob(ball, bat.x + 20, bat.y - 9, 10, { up: 340, top: () => { C.pose(arm, GLOVED, -1); return true; } }))) return;
      C.pose(bat, BAT_SWUNG, 1);
      if (!(await C.lob(ball, ...glove(CATCH), 24, { up: 460, top: () => { C.pose(arm, CATCH, -1); return true; } }))) return;
      if (!(await C.wait(600))) return;
    }
    ball.el.style.opacity = "0";
    C.pose(bat, UP, 1);
    C.pose(arm, GLOVED, -1);
    if (!(await C.wait(600))) return;
    await Promise.all([routeStepOut(X, bat, yard ? -1 : 1, 0), routeStepOut(X, arm, 1, 0)]); // on the edge, away from the table
    bat.el.style.opacity = arm.el.style.opacity = "0";
  });
}
// What the live self-test looks for by name.
const VISITOR = { name: "neighbour" }, RED_TABLE = { id: "table" };
// What this date has seen: how much of the table the dawn has set.
const seenToday = (run) => diaryOf(run, "jtDate", {});

const SCENES = {
  rest: async (run, p) => {
    const tick = linger(run, p, 6000);
    await visit(run, "grill", CAST.rest.come, { wear: [["lantern", 20, 18]], slow: 35 }, (list, dir, C) => poses(C, list[0], dir, [STAND, TELL, STAND], 1100));
    await tick;
  },
  // The cloth, the glasses, the bowl: one a visit, and each stays; then the cloth is smoothed.
  setup: async (run, p) => {
    const thing = SET_STEPS[p.set];
    const came = await visit(run, RED_TABLE.id, CAST.setup.come, { wear: thing ? [[thing, 15, thing === "glasses" ? 12 : 15]] : [], slow: 35 }, async ([a], dir, C) => {
      if (!(await C.wait(700))) return false;
      if (thing) {
        propDrop(a, thing);
        diaryMark(seenToday(run), "set", p.set + 1);
        showFrame(run, RED_TABLE.id, tableLook({ set: p.set + 1 }), 0);
      }
      return poses(C, a, dir, [TELL, STAND, TELL, STAND], 550);
    });
    if (!came) await linger(run, p, 5000);
  },
  // Quiet: she tells, the others stand with her. Nothing bounces.
  graves: async (run, p) => {
    const came = await visit(run, "stones", CAST.graves.come, {}, (list, dir, C) => poses(C, list[0], dir, [STAND, TELL, TELL, STAND, TELL, TELL, STAND], 1100));
    if (!came) await linger(run, p, 5000);
  },
  cookout: async (run, p) => {
    const tick = linger(run, p, p.game ? 17000 : 9000);
    const wet = LOOKS.of(run.ctx()).acc === "umbrella";
    // the neighbour comes with a covered dish and sets it down at the table
    await visit(run, RED_TABLE.id, [VISITOR.name], { umbrella: wet ? [-11, -13] : null, wear: [["dish", 14, 18]] }, async ([a], dir, C) => {
      if (!(await C.wait(700))) return false;
      propDrop(a, "dish");
      return poses(C, a, dir, [TELL, TELL, STAND], 700);
    });
    if (p.game && (await run.sleep(300))) await ballGame(run);
    await tick;
  },
  reading: async (run, p) => { await linger(run, p, 14400); },
  // The neighbour comes by the table to say good night.
  lamps: async (run, p) => {
    const tick = linger(run, p, 9000);
    await visit(run, RED_TABLE.id, [VISITOR.name], {}, ([a], dir, C) => poses(C, a, dir, [STAND, TELL, STAND, TELL, STAND], 650));
    await tick;
  },
};

// ---- one sequence
async function juneteenth(run, ctx) {
  if (!run.jt) {
    run.jt = { D: {}, edge: {}, tick: 0 };
    run.atEnd(() => Promise.all(Object.keys(run.jt.edge).map((id) => clearEdge(run, id))));
  }
  const p = plan(ctx, seenToday(run).st);
  if (!(await run.settle(1500))) return;
  dressScene(run, p);
  if (!(await run.sleep(600))) return;
  await SCENES[p.scene](run, p);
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
    ART, JT_PAL, PEOPLE, CAST, SKINS, TABLE, TABLE_TALL, GRILL, GRILL_WET, STONES, READING, READING_WET, PARK, CAKE, JUG, BERRIES, plan, lookOf, sheet,
    tableLook, grillLook, edgeSpots, places, freeSpan, BALL_AT, SET_STEPS, STAND, TELL, BAT_HIGH, BAT_SWUNG, HOLD, CATCH, GLOVED,
  },
});
